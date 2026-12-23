"""Relaciona los errores del estudiante en los SCORM con las pantallas que conviene repasar.

No usa vectores: en las lecciones, cada pantalla de preguntas evalúa la teoría y los ejemplos que
vienen justo antes. Solo se leen títulos y posiciones; nunca el texto de las preguntas ni la tabla
`material_reservado`, así el tutor puede orientar sin tener las respuestas a la vista.
"""
from __future__ import annotations

from collections import defaultdict
from typing import Any, Dict, List

from core.db import fetch_all

ESTUDIO = ("teoria", "ejemplo")


def pantallas_del_curso(course_id: int) -> Dict[int, List[Dict[str, Any]]]:
    """{scorm_id: fragmentos en orden}. Solo lecciones: los exámenes guiados no tienen preguntas."""
    por_scorm: Dict[int, List[Dict[str, Any]]] = defaultdict(list)
    for f in fetch_all(
        """SELECT p.moodle_scormid, f.clave, f.orden, f.tipo, f.grupo_id, f.grupo_titulo, f.titulo
           FROM material_fragmentos f JOIN material_paquetes p ON p.id = f.paquete_id
           WHERE p.moodle_courseid = %s AND p.formato = 'leccion'
           ORDER BY p.moodle_scormid, f.orden, f.id""",
        (course_id,),
    ):
        por_scorm[f["moodle_scormid"]].append(f)
    return dict(por_scorm)


def que_repasar(clave: str, fragmentos: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
    """Pantallas de teoría y ejemplos que evalúa una pregunta, en orden.

    Son las que están entre esa pantalla de preguntas y la anterior. Lista vacía si la pregunta no
    está en el material o si es un repaso final que no viene después de un contenido propio.
    """
    pregunta = next((f for f in fragmentos if f["clave"] == clave and f["tipo"] == "pregunta"), None)
    if pregunta is None:
        return []
    previas = [f for f in fragmentos if f["orden"] < pregunta["orden"]]
    # Dos pantallas de preguntas seguidas del mismo tema evalúan el mismo contenido
    while previas and previas[-1]["tipo"] == "pregunta" and previas[-1]["grupo_id"] == pregunta["grupo_id"] != "":
        previas.pop()

    bloque: List[Dict[str, Any]] = []
    while previas and previas[-1]["tipo"] in ESTUDIO:
        bloque.insert(0, previas.pop())
    if bloque and not any(f["tipo"] == "teoria" for f in bloque):
        # Solo ejemplos: se agrega la teoría del mismo tema, si se vio antes
        teoria = [f for f in previas if f["tipo"] == "teoria" and f["grupo_id"] == bloque[-1]["grupo_id"]]
        bloque = teoria[-1:] + bloque
    return bloque


def errores_vigentes(intentos: List[Dict[str, Any]], material: Dict[int, List[Dict[str, Any]]]) -> List[Dict[str, Any]]:
    """Por SCORM, las preguntas cuyo último resultado es incorrecto y qué pantallas repasar.

    intentos: `intentos_scorm` del panel. Una pregunta que luego respondió bien cuenta como superada.
    """
    por_scorm: Dict[int, List[Dict[str, Any]]] = defaultdict(list)
    for a in intentos:
        if a["results"]:
            por_scorm[a["scorm_id"]].append(a)

    salida = []
    for scorm_id, lista in por_scorm.items():
        lista.sort(key=lambda a: a["intento"])
        historial: Dict[str, List[bool]] = {}   # conserva el orden: así numera el panel las preguntas
        for a in lista:
            for clave, ok in a["results"].items():
                historial.setdefault(clave, []).append(ok is True)
        fragmentos = material.get(scorm_id, [])
        errores = [
            {"numero": n, "clave": clave, "veces": h.count(False), "pantallas": que_repasar(clave, fragmentos)}
            for n, (clave, h) in enumerate(historial.items(), 1) if not h[-1]
        ]
        salida.append({
            "scorm_id": scorm_id, "nombre": lista[-1]["nombre"], "seccion": lista[-1]["seccion"],
            "respondidas": len(historial), "errores": errores,
            "superadas": sum(1 for h in historial.values() if h[-1] and False in h),
            "total_pantallas": max((f["orden"] for f in fragmentos), default=-1) + 1,
            "fecha": max(a["fecha"] for a in lista),
        })
    return sorted(salida, key=lambda s: s["fecha"], reverse=True)


def texto(resumen: List[Dict[str, Any]]) -> str:
    """Resumen para el tutor. Los errores que apuntan a las mismas pantallas van juntos."""
    if not resumen:
        return "El estudiante aún no ha respondido preguntas en los SCORMs de este curso."
    con_errores = [s for s in resumen if s["errores"]]
    lineas = ["Qué repasar según el último resultado de cada pregunta (SCORM más reciente primero):"]
    if not con_errores:
        lineas.append("No tiene errores pendientes en las preguntas que ha respondido.")
    for s in con_errores:
        lineas.append(f"\n- SCORM \"{s['nombre']}\" (sección {s['seccion']}): {len(s['errores'])} incorrectas "
                      f"de {s['respondidas']} respondidas")
        grupos: Dict[tuple, List[Dict[str, Any]]] = {}
        for e in s["errores"]:
            grupos.setdefault(tuple(p["orden"] for p in e["pantallas"]), []).append(e)
        for errores in grupos.values():
            quienes = ", ".join(
                f"Pregunta {e['numero']}" + (f" (falló en {e['veces']} intentos)" if e["veces"] > 1 else "")
                for e in errores)
            pantallas = errores[0]["pantallas"]
            if not pantallas:
                lineas.append(f"  * {quienes}: sin pantalla específica; conviene revisar la síntesis del SCORM.")
                continue
            primera, resto = pantallas[0], pantallas[1:]
            linea = (f"  * {quienes}. Empezar por la pantalla {primera['orden'] + 1} de {s['total_pantallas']}, "
                     f"tema \"{primera['grupo_titulo']}\": {primera['titulo']}")
            if resto:
                linea += " | si aún tiene dudas: pantallas " + ", ".join(str(p["orden"] + 1) for p in resto)
            lineas.append(linea)
    superadas = sum(s["superadas"] for s in resumen)
    if superadas:
        lineas.append(f"\nPreguntas que antes falló y ya respondió bien: {superadas}.")
    return "\n".join(lineas)
