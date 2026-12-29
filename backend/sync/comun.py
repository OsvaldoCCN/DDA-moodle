"""Lógica de sincronización compartida entre `sincronizador` (periódico) y `sinc_manual`
(registro inicial). Antes estaba duplicada en ambos archivos.

El esquema (tablas y columnas) se crea con los scripts de backend/sql/; aquí ya no se
ejecutan ALTER TABLE en tiempo de ejecución.
"""
from __future__ import annotations

import logging
from datetime import date, datetime
from typing import Any, Dict, List, Optional, Tuple

from sync.moodle_client import call_moodle_api
from sync.moodle_parser import MoodleSRLParser

logger = logging.getLogger(__name__)

MapaSecciones = Dict[Tuple[str, int], Tuple[int, Optional[str]]]


def _ts_a_fecha(ts) -> Optional[datetime]:
    return datetime.fromtimestamp(ts) if ts and ts > 0 else None


def repartir_actividad(previo: Optional[Dict[str, Any]], segundos: int, inicio: Optional[datetime],
                       ultima: datetime) -> List[Tuple[date, int]]:
    """Qué sumar a cada día: [(fecha, segundos)]. `previo` es el intento guardado en la sincronización
    anterior ({segundos, ultima}) o None si es nuevo.

    Lo avanzado desde la vez anterior se anota en el día de la última actividad. Un intento nuevo que
    empezó otro día deja ese día con 0 segundos: hubo actividad, pero no se sabe cuánta.
    """
    if previo is None:
        dias = [(ultima.date(), segundos)]
        if inicio and inicio.date() < ultima.date():
            dias.insert(0, (inicio.date(), 0))
        return dias
    nuevos = max(0, segundos - int(previo["segundos"] or 0))
    if nuevos or (previo["ultima"] and ultima > previo["ultima"]):
        return [(ultima.date(), nuevos)]
    return []


def _registrar_actividad(cursor, estudiante_id: int, course_id: int, tipo: str, instancia_id: int, intento: int,
                         segundos: int, inicio: Optional[datetime], ultima: Optional[datetime]) -> None:
    """Anota la actividad del día. Se llama ANTES de actualizar el histórico, que guarda el estado anterior."""
    if tipo == "scorm":
        cursor.execute(
            """SELECT tiempo_invertido_segundos AS segundos, fecha_registro AS ultima FROM historico_scorm
               WHERE estudiante_id = %s AND moodle_courseid = %s AND moodle_scormid = %s AND numero_intento = %s""",
            (estudiante_id, course_id, instancia_id, intento))
    else:
        cursor.execute(
            """SELECT ROUND(minutos_usados * 60) AS segundos, fecha_registro AS ultima FROM historico_cuestionarios
               WHERE estudiante_id = %s AND moodle_quizid = %s AND numero_intento = %s""",
            (estudiante_id, instancia_id, intento))
    previo = cursor.fetchone()
    ultima = ultima or (previo["ultima"] if previo else None) or datetime.now()
    for dia, seg in repartir_actividad(previo, segundos, inicio, ultima):
        momento = ultima if dia == ultima.date() else inicio
        cursor.execute(
            """INSERT INTO actividad_diaria
               (estudiante_id, moodle_courseid, fecha, tipo, instancia_id, numero_intento, segundos, ultima_actividad)
               VALUES (%s, %s, %s, %s, %s, %s, %s, %s)
               ON DUPLICATE KEY UPDATE segundos = segundos + VALUES(segundos),
                 ultima_actividad = GREATEST(ultima_actividad, VALUES(ultima_actividad))""",
            (estudiante_id, course_id, dia, tipo, instancia_id, intento, seg, momento))


def obtener_actividades(course_id: int) -> Tuple[List[Dict[str, Any]], List[Dict[str, Any]]]:
    raw_quizzes = call_moodle_api("mod_quiz_get_quizzes_by_courses", courseids=[course_id])
    raw_scorms = call_moodle_api("mod_scorm_get_scorms_by_courses", courseids=[course_id])
    quizzes = MoodleSRLParser.limpiar_quizzes(raw_quizzes) if raw_quizzes else []
    scorms = MoodleSRLParser.limpiar_scorms(raw_scorms) if raw_scorms else []
    return quizzes, scorms


def sincronizar_secciones(cursor, course_id: int) -> MapaSecciones:
    """Guarda las secciones del curso y devuelve {(tipo|cmid, id): (num, nombre)}."""
    contenidos = call_moodle_api("core_course_get_contents", courseid=course_id)
    if not isinstance(contenidos, list):
        logger.warning("No se pudieron obtener las secciones del curso %s", course_id)
        return {}

    mapa: MapaSecciones = {}
    for sec in contenidos:
        num = sec.get("section", 0)
        nombre = sec.get("name") or f"Unidad {num}"
        cursor.execute(
            """INSERT INTO secciones_curso (moodle_courseid, seccion_numero, nombre, visible)
               VALUES (%s, %s, %s, %s)
               ON DUPLICATE KEY UPDATE nombre = VALUES(nombre), visible = VALUES(visible)""",
            (course_id, num, nombre, 1 if sec.get("visible", 1) else 0),
        )
        for mod in sec.get("modules", []):
            if mod.get("modname") in ("quiz", "scorm"):
                if mod.get("instance"):
                    mapa[(mod["modname"], int(mod["instance"]))] = (num, nombre)
                if mod.get("id"):
                    mapa[("cmid", int(mod["id"]))] = (num, nombre)
    return mapa


def _seccion_de(mapa: MapaSecciones, tipo: str, instancia: int, cmid) -> Tuple[int, Optional[str]]:
    return mapa.get((tipo, int(instancia))) or (mapa.get(("cmid", int(cmid))) if cmid else None) or (0, None)


def guardar_catalogo(cursor, course_id: int, quizzes, scorms, mapa: MapaSecciones) -> None:
    for quiz in quizzes:
        num, nom = _seccion_de(mapa, "quiz", quiz["quiz_id"], quiz.get("cmid"))
        cursor.execute(
            """INSERT INTO actividades_curso
               (moodle_courseid, tipo, instancia_id, nombre, seccion_numero, seccion_nombre, fecha_cierre)
               VALUES (%s, 'quiz', %s, %s, %s, %s, %s)
               ON DUPLICATE KEY UPDATE nombre = VALUES(nombre), seccion_numero = VALUES(seccion_numero),
                 seccion_nombre = VALUES(seccion_nombre), fecha_cierre = VALUES(fecha_cierre)""",
            (course_id, quiz["quiz_id"], quiz["nombre"], num, nom, quiz.get("fecha_cierre") or 0),
        )
    for scorm in scorms:
        num, nom = _seccion_de(mapa, "scorm", scorm["scorm_id"], scorm.get("cmid"))
        cursor.execute(
            """INSERT INTO actividades_curso
               (moodle_courseid, tipo, instancia_id, nombre, seccion_numero, seccion_nombre)
               VALUES (%s, 'scorm', %s, %s, %s, %s)
               ON DUPLICATE KEY UPDATE nombre = VALUES(nombre), seccion_numero = VALUES(seccion_numero),
                 seccion_nombre = VALUES(seccion_nombre)""",
            (course_id, scorm["scorm_id"], scorm["nombre"], num, nom),
        )


def sincronizar_intentos_quiz(cursor, moodle_userid, estudiante_id, course_id, quiz_id, puntaje_maximo=None) -> int:
    raw = call_moodle_api("mod_quiz_get_user_attempts", quizid=quiz_id, userid=moodle_userid)
    if not raw:
        return 0
    intentos = MoodleSRLParser.limpiar_intentos_cuestionario(raw, puntaje_maximo)
    for it in intentos:
        fecha = _ts_a_fecha(it.get("fecha_fin") or it.get("fecha_inicio"))
        _registrar_actividad(cursor, estudiante_id, course_id, "quiz", quiz_id, it["numero_intento"],
                             round(it["minutos_usados"] * 60), _ts_a_fecha(it.get("fecha_inicio")), fecha)
        cursor.execute(
            """INSERT INTO historico_cuestionarios
               (estudiante_id, moodle_courseid, moodle_quizid, numero_intento, estado, nota, nota_maxima,
                minutos_usados, fecha_registro)
               VALUES (%s, %s, %s, %s, %s, %s, %s, %s, COALESCE(%s, CURRENT_TIMESTAMP))
               ON DUPLICATE KEY UPDATE estado = VALUES(estado), nota = VALUES(nota),
                 nota_maxima = VALUES(nota_maxima), minutos_usados = VALUES(minutos_usados),
                 fecha_registro = COALESCE(%s, fecha_registro)""",
            (estudiante_id, course_id, quiz_id, it["numero_intento"], it["estado"], it["nota"],
             it["nota_maxima"], it["minutos_usados"], fecha, fecha),
        )
    return len(intentos)


def sincronizar_tracking_scorm(cursor, moodle_userid, estudiante_id, course_id, scorm_id, max_intentos: int = 50) -> int:
    """Guarda todos los intentos (1, 2, 3...) de un SCORM. Devuelve cuántos se guardaron."""
    res_scoes = call_moodle_api("mod_scorm_get_scorm_scoes", scormid=scorm_id)
    if not res_scoes or "scoes" not in res_scoes:
        return 0

    guardados = 0
    for intento in range(1, max_intentos + 1):
        estado, tiempo, puntaje, suspend, fecha_ts = "incomplete", 0, 0.0, None, 0
        inicio_ts = 0
        hubo_interaccion = hay_tracks = False

        for sco in res_scoes["scoes"]:
            tracks = call_moodle_api(
                "mod_scorm_get_scorm_sco_tracks", userid=moodle_userid, scoid=sco.get("id"), attempt=intento
            )
            if not (tracks and "data" in tracks and "tracks" in tracks["data"]):
                continue
            if tracks["data"]["tracks"]:
                hay_tracks = True
            d = MoodleSRLParser.limpiar_tracking_scorm(tracks)
            if d["estado"] not in ("incomplete", "desconocido") or d["suspend_data"] or d["tiempo_segundos"] > 0:
                hubo_interaccion = True
            if d["estado"] in ("completed", "passed"):
                estado = "completed"
            tiempo += d["tiempo_segundos"]
            puntaje = max(puntaje, d["puntaje_raw"])
            suspend = d["suspend_data"] or suspend
            fecha_ts = max(fecha_ts, d.get("fecha_actividad") or 0)
            if d["fecha_inicio"]:
                inicio_ts = min(inicio_ts or d["fecha_inicio"], d["fecha_inicio"])

        if not hay_tracks:
            break  # no hay más intentos
        if hubo_interaccion:
            fecha = _ts_a_fecha(fecha_ts)
            _registrar_actividad(cursor, estudiante_id, course_id, "scorm", scorm_id, intento, tiempo,
                                 _ts_a_fecha(inicio_ts), fecha)
            cursor.execute(
                """INSERT INTO historico_scorm
                   (estudiante_id, moodle_courseid, moodle_scormid, numero_intento, estado,
                    tiempo_invertido_segundos, puntaje, suspend_data, fecha_registro)
                   VALUES (%s, %s, %s, %s, %s, %s, %s, %s, COALESCE(%s, CURRENT_TIMESTAMP))
                   ON DUPLICATE KEY UPDATE estado = VALUES(estado),
                     tiempo_invertido_segundos = VALUES(tiempo_invertido_segundos),
                     puntaje = VALUES(puntaje), suspend_data = VALUES(suspend_data),
                     fecha_registro = COALESCE(%s, fecha_registro)""",
                (estudiante_id, course_id, scorm_id, intento, estado, tiempo, puntaje, suspend, fecha, fecha),
            )
            guardados += 1
    return guardados


def sincronizar_estudiante(cursor, est: Dict[str, Any], course_id: int, quizzes, scorms) -> None:
    for quiz in quizzes:
        sincronizar_intentos_quiz(cursor, est["moodle_userid"], est["id"], course_id, quiz["quiz_id"],
                                  quiz.get("puntaje_maximo"))
    for scorm in scorms:
        sincronizar_tracking_scorm(cursor, est["moodle_userid"], est["id"], course_id, scorm["scorm_id"])


def registrar_curso(cur, course_id: int) -> int:
    """Crea o actualiza el curso con su nombre en Moodle y devuelve su id local."""
    raw = call_moodle_api("core_course_get_courses_by_field", field="id", value=course_id)
    cursos = (raw or {}).get("courses") or []
    info = cursos[0] if cursos else {}
    if not info:
        info = _curso_desde_matriculados(cur, course_id)
    if not info:
        logger.warning("Moodle no devolvió el nombre del curso %s", course_id)
    cur.execute(
        """INSERT INTO cursos (moodle_courseid, nombre_corto, nombre_completo)
           VALUES (%s, %s, %s)
           ON DUPLICATE KEY UPDATE nombre_corto = COALESCE(VALUES(nombre_corto), nombre_corto),
             nombre_completo = COALESCE(VALUES(nombre_completo), nombre_completo)""",
        (course_id, info.get("shortname"), info.get("fullname")),
    )
    cur.execute("SELECT id FROM cursos WHERE moodle_courseid = %s", (course_id,))
    return cur.fetchone()["id"]


def _curso_desde_matriculados(cur, course_id: int) -> Dict[str, Any]:
    """Respaldo si el token no permite core_course_get_courses_by_field: busca el curso
    entre los cursos de un estudiante ya matriculado (core_enrol_get_users_courses)."""
    cur.execute(
        """SELECT e.moodle_userid FROM estudiantes e
           JOIN curso_estudiantes ce ON ce.estudiante_id = e.id
           JOIN cursos c ON c.id = ce.curso_id
           WHERE c.moodle_courseid = %s LIMIT 1""",
        (course_id,),
    )
    fila = cur.fetchone()
    if not fila:
        return {}
    cursos = call_moodle_api("core_enrol_get_users_courses", userid=fila["moodle_userid"])
    if not isinstance(cursos, list):
        return {}
    return next((c for c in cursos if isinstance(c, dict) and c.get("id") == course_id), {})
