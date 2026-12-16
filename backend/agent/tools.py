"""Herramientas de consulta del tutor.

Seguridad: `estudiante_id` y `moodle_courseid` se inyectan desde el estado del grafo
(InjectedState), que la API llena a partir del token verificado. El LLM no ve ni puede
elegir esos parámetros, así que un mensaje manipulado no permite leer datos de otro
estudiante.
"""
from __future__ import annotations

import logging
from typing import Annotated

from langchain_core.tools import tool
from langgraph.prebuilt import InjectedState

from core.db import fetch_all
from services import lad as lad_service

logger = logging.getLogger(__name__)

ERROR_GENERICO = "No fue posible consultar los datos en este momento. Indícale al estudiante que lo intente más tarde."

EstudianteId = Annotated[int, InjectedState("estudiante_id")]
CursoId = Annotated[int, InjectedState("moodle_courseid")]


def _lad(estudiante_id: int, moodle_courseid: int):
    lad = lad_service.obtener_lad(estudiante_id, moodle_courseid)
    if lad is None:
        raise LookupError("estudiante inexistente")
    return lad


@tool
def consultar_lad_estudiante(estudiante_id: EstudianteId, moodle_courseid: CursoId) -> str:
    """Consulta el Panel de Aprendizaje completo del estudiante: actividades completadas,
    promedio de notas, tiempo de estudio, progreso, nivel de riesgo SRL, metas y el resumen
    de cada actividad. Úsala cuando pregunte por su panel, resumen, avance general, metas
    o cómo va en el curso."""
    try:
        return lad_service.resumen_texto(_lad(estudiante_id, moodle_courseid))
    except Exception:
        logger.exception("Error en consultar_lad_estudiante")
        return ERROR_GENERICO


@tool
def consultar_rendimiento_cuestionarios(estudiante_id: EstudianteId, moodle_courseid: CursoId) -> str:
    """Detalle intento por intento de los cuestionarios del estudiante en el curso.
    Úsala cuando pregunte por notas específicas, intentos previos o tiempo usado en cuestionarios."""
    try:
        intentos = _lad(estudiante_id, moodle_courseid)["intentos_quiz"]
        if not intentos:
            return "El estudiante aún no ha rendido cuestionarios en este curso."
        lineas = ["Historial de cuestionarios (más reciente primero):"]
        for a in sorted(intentos, key=lambda x: x["fecha"], reverse=True):
            lineas.append(
                f"- {a['nombre']} | intento {a['intento']} | estado {a['estado'] or 'N/A'} | "
                f"nota {a['nota']:.1f}/{a['nota_maxima']:.1f} | {a['minutos']:.1f} min | {a['fecha'] or 'N/A'}"
            )
        return "\n".join(lineas)
    except Exception:
        logger.exception("Error en consultar_rendimiento_cuestionarios")
        return ERROR_GENERICO


@tool
def consultar_esfuerzo_scorm(estudiante_id: EstudianteId, moodle_courseid: CursoId) -> str:
    """Revisa el material interactivo (SCORM) del estudiante: intentos, tiempo y en qué
    preguntas acertó o se equivocó en cada intento. Útil para Monitoreo y Reflexión SRL."""
    try:
        intentos = _lad(estudiante_id, moodle_courseid)["intentos_scorm"]
        if not intentos:
            return "El estudiante aún no registra actividad en el material interactivo de este curso."
        lineas = ["Progreso en material interactivo (SCORM):"]
        for a in intentos:
            lineas.append(
                f"\n- {a['nombre']} (intento {a['intento']}) | estado {a['estado'] or 'N/A'} | "
                f"{round(a['segundos'] / 60, 1)} min | {a['fecha'] or 'N/A'}"
            )
            if a["results"]:
                lineas.append("  Resultado por pregunta:")
                for pid, ok in a["results"].items():
                    resp = a["answers"].get(pid)
                    extra = f" (marcó: {resp})" if resp is not None else ""
                    lineas.append(f"    * {pid}: {'correcta' if ok else 'incorrecta'}{extra}")
            else:
                lineas.append("  Sin respuestas registradas en este intento.")
        return "\n".join(lineas)
    except Exception:
        logger.exception("Error en consultar_esfuerzo_scorm")
        return ERROR_GENERICO


@tool
def consultar_historial_conversaciones(
    estudiante_id: EstudianteId,
    moodle_courseid: CursoId,
    limite: int = 10,
    palabra_clave: str = "",
) -> str:
    """Revisa conversaciones de sesiones anteriores con el estudiante en este curso.
    Úsala cuando mencione algo hablado antes (una meta previa, un plan, "como te dije").
    Puedes filtrar con palabra_clave."""
    try:
        limite_seguro = max(1, min(int(limite or 10), 25))
        kw = (palabra_clave or "").strip()[:80]
        sql = """SELECT mensaje_usuario, respuesta_agente, contexto_srl_inyectado, fecha_hora
                 FROM interacciones_bot
                 WHERE estudiante_id = %s AND moodle_courseid = %s"""
        params: list = [estudiante_id, moodle_courseid]
        if kw:
            sql += " AND (mensaje_usuario LIKE %s OR respuesta_agente LIKE %s)"
            like = f"%{kw}%"
            params += [like, like]
        sql += " ORDER BY id DESC LIMIT %s"
        params.append(limite_seguro)
        filas = fetch_all(sql, params)
        if not filas:
            return "No hay conversaciones previas" + (f" que mencionen '{kw}'." if kw else ".")
        lineas = ["Sesiones anteriores (de la más antigua a la más reciente):"]
        for f in reversed(filas):
            fecha = f["fecha_hora"].strftime("%Y-%m-%d %H:%M") if f["fecha_hora"] else "N/A"
            lineas.append(f"[{fecha} | fase: {f['contexto_srl_inyectado'] or 'indefinida'}]")
            lineas.append(f"  Estudiante: {f['mensaje_usuario']}")
            lineas.append(f"  Tutor: {f['respuesta_agente']}")
        return "\n".join(lineas)
    except Exception:
        logger.exception("Error en consultar_historial_conversaciones")
        return ERROR_GENERICO


tools = [
    consultar_lad_estudiante,
    consultar_rendimiento_cuestionarios,
    consultar_esfuerzo_scorm,
    consultar_historial_conversaciones,
]
