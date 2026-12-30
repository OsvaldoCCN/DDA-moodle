"""Herramientas de consulta del tutor.

Seguridad: `estudiante_id` y `moodle_courseid` se inyectan desde el estado del grafo
(InjectedState), que la API llena a partir del token verificado. El LLM no ve ni puede
elegir esos parámetros, así que un mensaje manipulado no permite leer datos de otro
estudiante.
"""
from __future__ import annotations

import logging
from datetime import date, datetime
from typing import Annotated, Literal, Optional

from langchain_core.tools import tool
from langgraph.prebuilt import InjectedState

from agent.contexto import con_dia, hoy_texto
from core.db import fetch_all
from services import actualizacion as actualizacion_service
from services import busqueda as busqueda_service
from services import lad as lad_service
from services import progreso as progreso_service
from services import repaso as repaso_service
from services import tutor as tutor_service
from services.fechas import resolver
from services.tutor import DatoInvalido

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
def actualizar_desde_moodle(estudiante_id: EstudianteId, moodle_courseid: CursoId, actividad: str = "") -> str:
    """Trae de Moodle lo último que hizo el estudiante. Úsala SOLO si dice que acaba de hacer o terminar algo, o que
    le falta algo en sus datos. En `actividad` pon el nombre del SCORM o cuestionario solo si
    el estudiante lo dijo para esto. Si no lo nombra ("hice un SCORM", "hice otro nuevo"), déjala vacía: no la
    completes con una actividad de la que se habló antes."""
    try:
        return actualizacion_service.texto(actualizacion_service.actualizar(estudiante_id, moodle_courseid, actividad))
    except Exception:
        logger.exception("Error en actualizar_desde_moodle")
        return ERROR_GENERICO


@tool
def consultar_lad_estudiante(estudiante_id: EstudianteId, moodle_courseid: CursoId) -> str:
    """Resumen general del panel: avance total, SCORMs y cuestionarios completados, promedio,
    meta de logro, tiempo total y de los últimos 7 días y avance por sección. Úsala para
    "¿cómo voy en el curso?" o una visión general. Para el detalle por actividad usa
    consultar_esfuerzo_scorm o consultar_rendimiento_cuestionarios."""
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
    """Revisa los SCORMs del estudiante: intentos, tiempo y en qué
    preguntas acertó o se equivocó en cada intento. Útil para Monitoreo y Reflexión SRL."""
    try:
        intentos = _lad(estudiante_id, moodle_courseid)["intentos_scorm"]
        if not intentos:
            return "El estudiante aún no registra actividad en los SCORMs de este curso."
        lineas = ["Progreso en SCORMs:"]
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
            elif a.get("avance"):
                av = a["avance"]
                lineas.append(f"  Resolución guiada (sin preguntas): vio {av['vistos']} de {av['total']} pasos.")
            else:
                lineas.append("  Sin respuestas registradas en este intento.")
        return "\n".join(lineas)
    except Exception:
        logger.exception("Error en consultar_esfuerzo_scorm")
        return ERROR_GENERICO


@tool
def consultar_repaso(estudiante_id: EstudianteId, moodle_courseid: CursoId) -> str:
    """Indica qué pantallas de los SCORMs conviene repasar según las preguntas que el estudiante
    tiene incorrectas. Úsala para "¿qué debería repasar?", "¿en qué fallé?" o antes de reintentar.
    No busca temas: si el estudiante nombra uno, usa buscar_material."""
    try:
        intentos = _lad(estudiante_id, moodle_courseid)["intentos_scorm"]
        material = repaso_service.pantallas_del_curso(moodle_courseid)
        return repaso_service.texto(repaso_service.errores_vigentes(intentos, material))
    except Exception:
        logger.exception("Error en consultar_repaso")
        return ERROR_GENERICO


@tool
def buscar_material(consulta: str, sobre: Literal["tema", "curso"], moodle_courseid: CursoId) -> str:
    """Busca en el material del curso.
    `sobre`="tema": en qué SCORM y pantalla está un tema de materia ("¿dónde sale X?", "no entiendo X").
    `sobre`="curso": duración de las unidades o del curso, cómo se organiza, qué se aprende, cómo se evalúa.
    `consulta`: con las palabras del estudiante, pero con tildes y ortografía corregidas, y completa
    aunque el tema lo haya dicho antes."""
    try:
        return busqueda_service.texto(busqueda_service.buscar(moodle_courseid, consulta, sobre))
    except Exception:
        logger.exception("Error en buscar_material")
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


def _fmt_min(m: float) -> str:
    m = round(m or 0)
    return f"{m // 60} h {m % 60} min" if m >= 60 else f"{m} min"


def _comparar(ahora: float, antes: float) -> str:
    """La diferencia ya resuelta: el modelo se equivoca al deducir si va mejor o peor."""
    dif = round(ahora) - round(antes)
    if not dif:
        return "Va igual que la semana pasada."
    return f"Va {'MEJOR' if dif > 0 else 'más abajo'}: {_fmt_min(abs(dif))} {'más' if dif > 0 else 'menos'} que la semana pasada."


@tool
def consultar_progreso(estudiante_id: EstudianteId, moodle_courseid: CursoId) -> str:
    """Constancia y progreso que el estudiante ve en su panel: racha diaria, minutos de esta
    semana frente a su meta, semana anterior, secciones del curso completadas y comparación
    anónima con el curso. Úsala para "¿cómo voy esta semana?", rachas, metas, constancia,
    secciones o cómo va respecto del curso."""
    try:
        _, meta = lad_service.metas(estudiante_id, moodle_courseid)
        p = progreso_service.obtener_progreso(estudiante_id, moodle_courseid, meta)
        r, s, sec, c = p["rachas"], p["semana"], p["secciones"], p["cohorte"]
        lineas = [
            f"Hoy: {hoy_texto()}",
            f"Racha: {r['actual']} días seguidos con actividad (máxima {r['maxima']}); sábado y domingo suman, pero no la cortan. "
            + ("Hoy ya tiene actividad." if r["hoy_activo"]
               else "Hoy aún no aparece actividad (Moodle se sincroniza cada cierto rato: puede haber estudiado recién)" + (" (si no estudia hoy, la pierde)." if r["en_riesgo"] else ".")),
            f"Esta semana: {_fmt_min(s['actual']['minutos'])} de una meta de {_fmt_min(s['meta_minutos'])} "
            f"({s['avance_meta_pct']} %), {s['actual']['dias_activos']} días activos, {s['actual']['intentos']} intentos.",
            f"Semana anterior: {_fmt_min(s['anterior']['minutos'])} ({s['anterior']['dias_activos']} días activos); "
            f"a esta misma altura llevaba {_fmt_min(s['anterior_a_la_fecha']['minutos'])}. "
            + _comparar(s["actual"]["minutos"], s["anterior_a_la_fecha"]["minutos"]),
            "Minutos por semana (últimas 8, de la más antigua a la actual): "
            + ", ".join(str(round(w["minutos"])) for w in s["historial"]),
            f"Secciones completadas: {sec['completadas']} de {sec['total']}.",
        ]
        for x in sec["secciones"]:
            estado = f"completada el {x['fecha_completada']}" if x["completada"] else f"{x['completadas']}/{x['actividades']} actividades"
            lineas.append(f"  - {x['nombre']}: {estado}")
        if c.get("disponible"):
            lineas.append(
                f"Comparación anónima: su avance es {c['mi_progreso']} % y el promedio de sus compañeros "
                f"{c['promedio_companeros']} % (tramo {c['tramo']}). El {c['pct_companeros_activos_semana']} % "
                "del curso estudió esta semana. Úsalo solo en tono constructivo."
            )
        else:
            lineas.append("Comparación con el curso: no disponible (curso pequeño, por privacidad).")
        return "\n".join(lineas)
    except Exception:
        logger.exception("Error en consultar_progreso")
        return ERROR_GENERICO


@tool
def consultar_plazos(estudiante_id: EstudianteId, moodle_courseid: CursoId) -> str:
    """Próximos cierres de cuestionarios no completados (3 semanas) y los SCORMs pendientes de
    la siguiente sección por trabajar. Úsala para planificar la semana o priorizar."""
    try:
        pl = tutor_service.plazos(_lad(estudiante_id, moodle_courseid), datetime.now())
        lineas = [f"Hoy: {hoy_texto()}"]
        if pl["cierres"]:
            lineas.append("Cuestionarios por cerrar:")
            lineas += [f"  - {c['nombre']}: cierra el {con_dia(c['cierre'])} {c['cierre']:%H:%M} (en {c['dias']} días)" for c in pl["cierres"]]
        else:
            lineas.append("No hay cuestionarios pendientes que cierren en las próximas 3 semanas.")
        sig = pl["siguiente_seccion"]
        if sig:
            lineas.append(f"Siguiente sección con SCORMs pendientes: {sig['seccion']}: " + "; ".join(sig["pendientes"][:6]))
        else:
            lineas.append("No quedan SCORMs pendientes.")
        return "\n".join(lineas)
    except Exception:
        logger.exception("Error en consultar_plazos")
        return ERROR_GENERICO


@tool
def consultar_compromisos(estudiante_id: EstudianteId, moodle_courseid: CursoId) -> str:
    """Compromisos de estudio que el estudiante acordó contigo (pendientes y recientes), con su
    id, fecha límite y estado. Úsala al planificar, al hacer seguimiento o al reflexionar."""
    try:
        filas = tutor_service.compromisos(estudiante_id, moodle_courseid)
        if not filas:
            return "El estudiante no tiene compromisos registrados."
        hoy = date.today()
        lineas = [f"Hoy: {con_dia(hoy)}. Compromisos (más reciente primero):"]
        for f in filas:
            limite = con_dia(f["fecha_limite"]) if f["fecha_limite"] else "sin fecha"
            vencido = " (VENCIDO)" if f["estado"] == "pendiente" and f["fecha_limite"] and f["fecha_limite"] < hoy else ""
            extra = f" · reflexión: {f['reflexion']}" if f["reflexion"] else ""
            lineas.append(f"  - id {f['id']} | {f['descripcion']} | límite {limite} | {f['estado']}{vencido}{extra}")
        return "\n".join(lineas)
    except Exception:
        logger.exception("Error en consultar_compromisos")
        return ERROR_GENERICO


@tool
def registrar_compromiso(
    estudiante_id: EstudianteId,
    moodle_courseid: CursoId,
    descripcion: str,
    cuando: str = "",
) -> str:
    """Guarda un compromiso de estudio concreto (qué hará y para cuándo). En `cuando` copia el día con
    las palabras de la conversación ("mañana", "el lunes", "2 de enero"); no calcules la fecha.
    Úsala SOLO cuando el estudiante acepte el compromiso que el tutor le propuso, o pida
    expresamente guardarlo; nunca por iniciativa propia."""
    try:
        cid = tutor_service.registrar_compromiso(estudiante_id, moodle_courseid, descripcion, cuando)
        limite = resolver(cuando, date.today())
        fecha = f" con fecha {con_dia(limite)}" if limite else ""
        return f"Compromiso guardado (id {cid}){fecha}. Aparecerá en el seguimiento de las próximas conversaciones."
    except DatoInvalido as e:
        return f"No se guardó: {e}"
    except Exception:
        logger.exception("Error en registrar_compromiso")
        return ERROR_GENERICO


@tool
def actualizar_compromiso(
    estudiante_id: EstudianteId,
    moodle_courseid: CursoId,
    compromiso_id: int,
    estado: str,
    reflexion: str = "",
) -> str:
    """Marca un compromiso como 'cumplido', 'no_cumplido' o 'cancelado', con una breve
    reflexión del estudiante (qué funcionó o qué lo impidió). Úsala solo cuando el estudiante
    te cuente explícitamente cómo le fue. Obtén el id con consultar_compromisos."""
    try:
        ok = tutor_service.actualizar_compromiso(estudiante_id, moodle_courseid, int(compromiso_id), estado, reflexion)
        return "Compromiso actualizado." if ok else "No se encontró ese compromiso."
    except DatoInvalido as e:
        return f"No se actualizó: {e}"
    except Exception:
        logger.exception("Error en actualizar_compromiso")
        return ERROR_GENERICO


@tool
def guardar_meta_semanal(
    estudiante_id: EstudianteId,
    moodle_courseid: CursoId,
    minutos_semanales: int,
    nota_porcentaje: Optional[int] = None,
) -> str:
    """Actualiza la meta de minutos de estudio por semana (10 a 1200) y, opcionalmente, la meta
    de logro en cuestionarios (%). Úsala SOLO si el estudiante pidió o aceptó explícitamente
    ese valor. El panel la mostrará al recargar."""
    try:
        tutor_service.guardar_meta(estudiante_id, moodle_courseid, minutos_semanales, nota_porcentaje)
        return f"Meta guardada: {minutos_semanales} minutos por semana."
    except DatoInvalido as e:
        return f"No se guardó: {e}"
    except Exception:
        logger.exception("Error en guardar_meta_semanal")
        return ERROR_GENERICO


HERRAMIENTAS_ESCRITURA = {"registrar_compromiso", "actualizar_compromiso", "guardar_meta_semanal"}

tools = [
    actualizar_desde_moodle,
    consultar_lad_estudiante,
    consultar_progreso,
    consultar_plazos,
    consultar_rendimiento_cuestionarios,
    consultar_esfuerzo_scorm,
    consultar_repaso,
    buscar_material,
    consultar_historial_conversaciones,
    consultar_compromisos,
    registrar_compromiso,
    actualizar_compromiso,
    guardar_meta_semanal,
]
