"""Textos del curso (fuera de los SCORM) que el tutor puede usar: presentación, tiempos y evaluación.

La lista se elige a mano por curso. Quedan fuera los datos de docentes, las tutorías y los textos
repetidos en cada unidad. Para agregar un curso, suma sus actividades a TEXTOS.
"""
from __future__ import annotations

import re
from dataclasses import dataclass
from typing import Callable, Dict, List, Optional, Tuple

from material.lector import Fragmento, Material, a_texto

SCORMID_TEXTOS = 0  # material_paquetes identifica con 0 los textos del curso; Moodle numera desde 1

_CORREO = re.compile(r"\S+@\S+")


@dataclass(frozen=True)
class Texto:
    cmid: int                        # id de la actividad en Moodle
    titulo: str
    cortes: Tuple[str, ...] = ()     # líneas que empiezan un fragmento nuevo
    omitir: Tuple[str, ...] = ()     # cortes cuyo contenido no se guarda
    aclarar: Optional[Callable[[str], str]] = None  # reescribe un texto que el modelo podría leer mal


def desglosar_tiempos(texto: str) -> str:
    """«A | B» + «Materiales: 60 + 40 min · Formativas 4 a 5: 15 + 15 min» → una línea por material.

    Con las sumas originales el tutor atribuía minutos de un material a las formativas.
    """
    lineas = texto.split("\n")
    salida: List[str] = []
    for linea in lineas:
        m = re.fullmatch(r"Material(?:es)?: ([\d +]+) min · Formativas? (\d+)(?: a \d+)?: ([\d +]+) min", linea)
        if not m:
            salida.append(linea)
            continue
        nombres = [x.strip() for x in salida.pop().split("|")]
        estudio, formativas = ([x.strip() for x in m[g].split("+")] for g in (1, 3))
        if not len(nombres) == len(estudio) == len(formativas):
            raise ValueError(f"los tiempos no calzan con los materiales: {linea}")
        for n, (nombre, e, f) in enumerate(zip(nombres, estudio, formativas, strict=True)):
            salida.append(f"- {nombre}: SCORM {e} min, Formativa {int(m[2]) + n} {f} min")
    return "\n".join(salida)


TEXTOS: Dict[int, List[Texto]] = {
    7: [
        Texto(266, "Presentación del curso",
              cortes=("¿Qué serás capaz de hacer al finalizar?", "¿Cómo se organiza el curso?")),
        # "Contenidos" numera los temas distinto que las unidades de Moodle (1 = Unidad 2): confundiría al tutor
        Texto(271, "Detalle del curso",
              cortes=("Resultado de aprendizaje", "Contenidos", "Evaluación de la unidad"), omitir=("Contenidos",)),
        Texto(273, "Tiempo de estudio por unidad y por material", aclarar=desglosar_tiempos),
        Texto(324, "Evaluación sumativa"),
    ],
}


def dividir(texto: str, t: Texto) -> List[Tuple[str, str]]:
    """[(título, contenido)] separando en las líneas indicadas. ValueError si falta alguna."""
    lineas = texto.split("\n")
    faltan = [c for c in t.cortes if c not in lineas]
    if faltan:  # el texto cambió en Moodle: es mejor revisarlo que guardar algo que se quería omitir
        raise ValueError(f"«{t.titulo}» ya no contiene: {', '.join(faltan)}. Revisa material/textos.py")
    partes: List[Tuple[str, List[str]]] = [("", [])]
    for linea in lineas:
        if linea in t.cortes:
            partes.append((linea, []))
        else:
            partes[-1][1].append(linea)
    return [(f"{t.titulo}: {corte}" if corte else t.titulo, "\n".join(cuerpo))
            for corte, cuerpo in partes if cuerpo and corte not in t.omitir]


def leer_textos(secciones: List[dict], textos: List[Texto], pedir: Callable[[str], bytes]) -> Material:
    """Arma los fragmentos a partir de core_course_get_contents. `pedir` descarga las páginas."""
    modulos = {m["id"]: m for s in secciones for m in s.get("modules", [])}
    frags: List[Fragmento] = []
    for t in textos:
        m = modulos.get(t.cmid)
        if m is None:
            raise ValueError(f"no se encontró «{t.titulo}» (actividad {t.cmid}) en el curso")
        if m["modname"] == "page":
            url = next((c["fileurl"] for c in m.get("contents") or [] if c.get("filename") == "index.html"), "")
            html = pedir(url).decode("utf-8", errors="replace")
        else:
            html = m.get("description") or ""
        texto = "\n".join(x.strip() for x in _CORREO.sub("", a_texto(html)).split("\n"))
        if t.aclarar:
            texto = t.aclarar(texto)
        for titulo, cuerpo in dividir(texto, t):
            frags.append(Fragmento(clave=f"cm{t.cmid}-{len(frags)}", orden=len(frags), tipo="informacion",
                                   titulo=titulo, texto=cuerpo, grupo_id=f"cm{t.cmid}", grupo_titulo=t.titulo))
    return Material("textos", "Información del curso", frags)
