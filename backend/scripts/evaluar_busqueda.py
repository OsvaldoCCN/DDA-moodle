"""Compara formas de buscar en el material del curso: por palabras y con varios modelos de embeddings.

Uso (desde backend/; llama a OpenRouter, con un costo menor a US$0,01):
    python -m scripts.evaluar_busqueda
    python -m scripts.evaluar_busqueda --detalle      # muestra los casos fallidos

Usa Qdrant en memoria: no toca el servidor. El umbral de cada modelo se elige con las preguntas de
"ajuste" y las cifras se miden con las de "prueba", que no participan en esa elección. Cada pregunta se
evalúa bien escrita y sin tildes ni signos, como escriben muchos estudiantes.

Acierto@1 y @3: la pantalla correcta está primera o entre las 3 primeras. MRR: promedio de 1/posición.
Rechazo: temas que no están en el curso y para los que no se muestra nada.
"""
from __future__ import annotations

import argparse
import json
import time
import unicodedata
import warnings
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from typing import Any, Dict, List

from qdrant_client import QdrantClient

from core.embeddings import identificador, vector_consulta, vectores_documentos
from core.vectorial import Vectorial
from material.vectorizar import vectorizar
from services.busqueda import AMBITOS, CANDIDATOS, Puntajes, agrupar, fragmentos_buscables, por_palabras

MODELOS = ("openai/text-embedding-3-small", "baai/bge-m3", "qwen/qwen3-embedding-8b")
CASOS = Path(__file__).with_name("casos_busqueda.json")


def ambito(caso: dict) -> str:
    """En el tutor lo elige el modelo; aquí se da por sabido para medir solo la búsqueda."""
    return "curso" if "Información del curso" in caso["esperado"] else "tema"


def descuidada(caso: dict) -> dict:
    """La misma pregunta sin tildes, signos ni mayúsculas."""
    plano = "".join(c for c in unicodedata.normalize("NFD", caso["pregunta"].lower())
                    if unicodedata.category(c) != "Mn" and c not in "¿?¡!,")
    return {**caso, "pregunta": plano}


def posicion(resultados: List[Dict[str, Any]], esperado: Dict[str, List[int]]) -> int:
    """1, 2 o 3 según dónde aparece la primera pantalla correcta; 0 si no aparece."""
    for n, r in enumerate(resultados, 1):
        if r["orden"] + 1 in esperado.get(r["scorm"] or r["paquete"], []):
            return n
    return 0


def medir(casos: List[dict], puntajes: List[Puntajes], fragmentos, umbral: float) -> Dict[str, float]:
    pos, rechazos = [], []
    for c, p in zip(casos, puntajes, strict=True):
        r = agrupar(p[:CANDIDATOS], fragmentos, umbral)
        if c["esperado"]:
            pos.append(posicion(r, c["esperado"]))
        else:
            rechazos.append(not r)
    return {"a1": sum(p == 1 for p in pos) / len(pos), "a3": sum(p > 0 for p in pos) / len(pos),
            "mrr": sum(1 / p for p in pos if p) / len(pos), "rechazo": sum(rechazos) / len(rechazos)}


def elegir_umbral(casos, puntajes, fragmentos) -> float:
    """El que mejor equilibra encontrar lo que está y rechazar lo que no. En empate, el más bajo: es peor
    decir que un tema no está en el curso cuando sí está."""
    opciones = [n / 100 for n in range(0, 100)]
    notas = [(m["a3"] + m["rechazo"], u) for u in opciones for m in [medir(casos, puntajes, fragmentos, u)]]
    mejor = max(n for n, _ in notas)
    return min(u for n, u in notas if n == mejor)


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--detalle", action="store_true")
    args = ap.parse_args()
    warnings.filterwarnings("ignore", message="Payload indexes have no effect")  # Qdrant en memoria
    datos = json.loads(CASOS.read_text(encoding="utf-8"))
    curso, ajuste, prueba = datos["curso"], datos["ajuste"], datos["prueba"]
    fragmentos = fragmentos_buscables(curso)
    grupos = (ajuste + [descuidada(c) for c in ajuste], prueba, [descuidada(c) for c in prueba])

    existentes = {(f["scorm"] or f["paquete"], f["orden"] + 1) for f in fragmentos}
    malos = [(s, p) for c in ajuste + prueba for s, ps in c["esperado"].items() for p in ps if (s, p) not in existentes]
    if malos:
        raise SystemExit(f"Pantallas esperadas que no existen en el curso: {malos}")

    def con_modelo(modelo: str):
        base = Vectorial(QdrantClient(":memory:"), identificador(modelo))
        vectorizar(curso, base, lambda t: vectores_documentos(t, modelo))
        tiempos = []

        def uno(c):
            t = time.perf_counter()
            v = vector_consulta(c["pregunta"], modelo)
            tiempos.append(time.perf_counter() - t)
            return base.buscar(curso, v, CANDIDATOS, AMBITOS[ambito(c)])
        with ThreadPoolExecutor(5) as hilos:
            res = [list(hilos.map(uno, grupo)) for grupo in grupos]
        return modelo, res, sorted(tiempos)[len(tiempos) // 2]

    def palabras(c):
        return por_palabras(c["pregunta"], [f for f in fragmentos if f["tipo"] in AMBITOS[ambito(c)]])

    filas = [("palabras", [[palabras(c) for c in g] for g in grupos], 0.0)]
    with ThreadPoolExecutor(len(MODELOS)) as ex:
        filas += list(ex.map(con_modelo, MODELOS))

    n_si, n_no = sum(bool(c["esperado"]) for c in prueba), sum(not c["esperado"] for c in prueba)
    print(f"Prueba: {n_si} preguntas del curso y {n_no} de otros temas ({len(fragmentos)} fragmentos)\n")
    print(f"{'Búsqueda':32} {'Umbral':>6} {'Acierto@1':>10} {'Acierto@3':>10} {'MRR':>6} {'Rechazo':>8} {'Espera':>7}")
    for nombre, (p_ajuste, *p_pruebas), espera in filas:
        u = elegir_umbral(grupos[0], p_ajuste, fragmentos)
        for casos, puntajes, etiqueta in zip(grupos[1:], p_pruebas, (nombre, "   sin tildes"), strict=True):
            m = medir(casos, puntajes, fragmentos, u)
            print(f"{etiqueta:32} {u:6.2f} {m['a1']:10.0%} {m['a3']:10.0%} {m['mrr']:6.2f} {m['rechazo']:8.0%} "
                  f"{espera:6.2f}s")
            if not args.detalle:
                continue
            for c, p in zip(casos, puntajes, strict=True):
                r = agrupar(p[:CANDIDATOS], fragmentos, u)
                if (posicion(r, c["esperado"]) != 1) if c["esperado"] else r:
                    vio = "; ".join(f"{x['scorm'] or x['paquete']} p{x['orden'] + 1} ({x['puntaje']:.2f})" for x in r)
                    print(f"    «{c['pregunta']}» → {vio or 'nada'}  [mejor {p[0][1] if p else 0:.2f}]")


if __name__ == "__main__":
    main()
