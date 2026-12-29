"""Busca en el material del curso la parte que trata lo que pregunta el estudiante.

Primero por significado (Qdrant); si no está configurado o falla, por palabras en MySQL. De la materia
solo se entrega dónde está (SCORM, pantalla y título), nunca su contenido: el tutor orienta, no explica.
"""
from __future__ import annotations

import logging
import math
import re
import unicodedata
from collections import Counter
from typing import Any, Callable, Dict, List, Optional, Sequence, Tuple

from core.config import settings
from core.db import fetch_all
from core.vectorial import Vectorial, conectar

logger = logging.getLogger(__name__)

# Qué se busca en cada ámbito. Van separados porque la presentación del curso se parece un poco a
# cualquier tema de matemática, aunque no se enseñe. Las preguntas de los SCORM no se buscan.
AMBITOS = {"tema": ("introduccion", "teoria", "ejemplo", "cierre", "enunciado", "apartado"),
           "curso": ("informacion",)}
TIPOS = AMBITOS["tema"] + AMBITOS["curso"]
CANDIDATOS = 12
MAX_RESULTADOS = 3
MAX_CONSULTA = 500
# Similitud mínima por modelo: bajo ese valor el tema no está en el curso (ver scripts/evaluar_busqueda.py)
UMBRALES = {"qwen/qwen3-embedding-8b": 0.53, "baai/bge-m3": 0.53, "openai/text-embedding-3-small": 0.48}
UMBRAL_PALABRAS = 0.33
# Al preguntar por el curso ya se sabe que la respuesta está entre pocos textos: basta un filtro suave
UMBRAL_CURSO = 0.35

Puntajes = List[Tuple[int, float]]


# --------------------------------------------------------------------------- por palabras
_VACIAS = set("""a al algo ahi aca ante asi aun aunque ay cada como con cual cuales cuando cuanto cuanta cuantos
cuantas de del desde donde dos e el ella en encuentro encontrar entiendo entender entre era es esa ese eso esta
estan estar este esto explica explicame fue ha hablan hace hacer hasta hay hola la las le lo los me mi mis muy
nada ni no nos o otra otro para parte pero poco por porque puedo que quiero repasar repaso saber sale salen se
ser si sin sobre son su sus tambien te tema tengo tiene todo trata tu tus un una uno unos ver vi y ya yo curso
pantalla scorm material necesito aprender estudiar buscar busco dime""".split())


def palabras(texto: str) -> List[str]:
    """Raíces aproximadas: sin tildes, sin palabras vacías y cortadas a 6 letras (función = funciones)."""
    plano = "".join(c for c in unicodedata.normalize("NFD", texto.lower()) if unicodedata.category(c) != "Mn")
    return [p[:6] for p in re.findall(r"[a-z]{2,}", plano) if p not in _VACIAS]


def por_palabras(consulta: str, fragmentos: Sequence[Dict[str, Any]]) -> Puntajes:
    """Puntaje de 0 a 1: qué parte de la consulta, según lo distintivo de cada palabra, está en el fragmento.
    El título cuenta el doble que el texto."""
    buscadas = set(palabras(consulta))
    if not buscadas or not fragmentos:
        return []
    indices = [(f["id"], set(palabras(f"{f['scorm'] or ''} {f['paquete']} {f['grupo_titulo']} {f['titulo']}")), set(palabras(f["texto"])))
               for f in fragmentos]
    en = Counter(p for _, t, c in indices for p in buscadas & (t | c))
    peso = {p: math.log(1 + len(indices) / (1 + en[p])) for p in buscadas}
    total = sum(peso.values())
    puntajes = [(i, sum(peso[p] * (1.0 if p in t else 0.5 if p in c else 0.0) for p in buscadas) / total)
                for i, t, c in indices]
    return sorted((x for x in puntajes if x[1] > 0), key=lambda x: -x[1])


# --------------------------------------------------------------------------- resultados
def fragmentos_buscables(course_id: int, ids: Optional[List[int]] = None) -> List[Dict[str, Any]]:
    """Fragmentos buscables del curso (todos o los indicados) con el nombre que el SCORM tiene en Moodle."""
    if ids is not None and not ids:
        return []
    marcas = ", ".join(["%s"] * len(TIPOS))
    sql = f"""SELECT f.id, f.paquete_id, f.orden, f.tipo, f.grupo_id, f.grupo_titulo, f.titulo, f.texto,
                     p.titulo AS paquete, p.moodle_scormid, a.nombre AS scorm, a.seccion_nombre AS seccion,
                     (SELECT MAX(x.orden) + 1 FROM material_fragmentos x WHERE x.paquete_id = p.id) AS total
              FROM material_fragmentos f
              JOIN material_paquetes p ON p.id = f.paquete_id
              LEFT JOIN actividades_curso a ON a.moodle_courseid = p.moodle_courseid AND a.tipo = 'scorm'
                                           AND a.instancia_id = p.moodle_scormid
              WHERE p.moodle_courseid = %s AND f.tipo IN ({marcas}) AND f.texto <> ''"""
    params: List[Any] = [course_id, *TIPOS]
    if ids is not None:
        sql += f" AND f.id IN ({', '.join(['%s'] * len(ids))})"
        params += ids
    return fetch_all(sql, params)


def agrupar(puntajes: Puntajes, fragmentos: Sequence[Dict[str, Any]], minimo: float) -> List[Dict[str, Any]]:
    """Un resultado por tema, del más al menos parecido. Si en el tema hay teoría, se parte por ella."""
    por_id = {f["id"]: f for f in fragmentos}
    grupos: Dict[tuple, List[Tuple[float, Dict[str, Any]]]] = {}
    for i, puntaje in sorted(puntajes, key=lambda x: -x[1]):
        f = por_id.get(i)
        if f is None or puntaje < minimo:
            continue
        grupos.setdefault((f["paquete_id"], f["grupo_id"] or f["id"]), []).append((puntaje, f))
    salida = []
    for lista in list(grupos.values())[:MAX_RESULTADOS]:
        elegido = next((f for _, f in lista if f["tipo"] == "teoria"), lista[0][1])
        salida.append({**elegido, "puntaje": lista[0][0]})
    return salida


def buscar(course_id: int, consulta: str, ambito: str = "tema", base: Optional[Vectorial] = None,
           embeber: Optional[Callable[[str], List[float]]] = None) -> List[Dict[str, Any]]:
    """Hasta 3 partes del curso que tratan la consulta; lista vacía si no hay ninguna parecida.
    ambito: "tema" (materia, en los SCORM) o "curso" (duración, organización, evaluación)."""
    tipos = AMBITOS[ambito]
    consulta = " ".join((consulta or "").split())[:MAX_CONSULTA]
    if not consulta:
        return []
    try:
        base = base or conectar()
        if base is not None:
            if embeber is None:
                from core.embeddings import vector_consulta as embeber
            puntajes = base.buscar(course_id, embeber(consulta), CANDIDATOS, tipos)
            return agrupar(puntajes, fragmentos_buscables(course_id, [i for i, _ in puntajes]),
                           UMBRAL_CURSO if ambito == "curso" else UMBRALES.get(settings.embeddings_model, 0.0))
    except Exception as e:
        # Sin la traza completa: con la base apagada se repetiría en cada pregunta
        logger.error("Falló la búsqueda por significado (%s: %.200s); se busca por palabras", type(e).__name__, e)
    fragmentos = [f for f in fragmentos_buscables(course_id) if f["tipo"] in tipos]
    if ambito == "curso":  # son pocos y cortos: sin vectores conviene ordenarlos y no descartar
        orden = {i: p for i, p in por_palabras(consulta, fragmentos)}
        return agrupar([(f["id"], orden.get(f["id"], 0.0)) for f in fragmentos], fragmentos, 0.0)
    return agrupar(por_palabras(consulta, fragmentos)[:CANDIDATOS], fragmentos, UMBRAL_PALABRAS)


def ubicacion(r: Dict[str, Any]) -> str:
    return (f"SCORM «{r['scorm'] or r['paquete']}» (sección {r['seccion'] or 'General'}), "
            f"pantalla {r['orden'] + 1} de {r['total']}: {r['titulo']}")


def texto(resultados: List[Dict[str, Any]]) -> str:
    """Resumen para el tutor. La información del curso va completa; de la materia, solo la ubicación."""
    if not resultados:
        return ("No se encontró en el material del curso. Díselo al estudiante tal cual: no sugieras otro tema ni "
                "otro SCORM en su lugar.")
    materia = [r for r in resultados if r["tipo"] != "informacion"]
    lineas = []
    if materia:
        lineas.append("Dónde está el tema en el material (del más al menos relacionado):")
        lineas += [f"- {ubicacion(r)}" for r in materia]
    for r in resultados:
        if r["tipo"] == "informacion":
            lineas.append(f"\nInformación del curso — {r['titulo']}:\n{r['texto']}")
    return "\n".join(lineas).strip()
