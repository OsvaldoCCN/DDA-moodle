"""Sincroniza un curso completo haciendo las menos llamadas posibles a Moodle.

Solo se consulta a quienes entraron al curso desde la última vez: Moodle informa el último acceso de todos en
una sola llamada. Con `completo` se consulta a todos, por si algo se escapó.
"""
from __future__ import annotations

import logging
import time
import uuid
from typing import Any, Dict, Optional

from core.db import conexion_directa
from sync import comun
from sync.moodle_client import MoodleNoDisponible, call_moodle_api

logger = logging.getLogger(__name__)

# Si Moodle falla con varios estudiantes seguidos está caído: insistir con el resto solo lo recarga
FALLOS_SEGUIDOS = 3


def _registrar_estudiante(cur, usuario: Dict[str, Any], curso_local_id: int) -> None:
    moodle_userid = usuario["id"]
    email = (usuario.get("email") or f"sin_correo_{moodle_userid}@local").strip().lower()
    nombre = (usuario.get("fullname") or " ".join(
        x for x in (usuario.get("firstname"), usuario.get("lastname")) if x)).strip() or None
    cur.execute(
        """INSERT INTO estudiantes (moodle_userid, nombre, email, anon_id) VALUES (%s, %s, %s, %s)
           ON DUPLICATE KEY UPDATE email = VALUES(email), nombre = COALESCE(VALUES(nombre), nombre)""",
        (moodle_userid, nombre, email, f"usr-{uuid.uuid4().hex[:8]}"),
    )
    roles = usuario.get("roles") or []
    rol = roles[0].get("shortname", "student") if roles and isinstance(roles[0], dict) else "student"
    cur.execute(
        """INSERT INTO curso_estudiantes (estudiante_id, curso_id, rol)
           SELECT id, %s, %s FROM estudiantes WHERE moodle_userid = %s
           ON DUPLICATE KEY UPDATE rol = VALUES(rol)""",
        (curso_local_id, rol, moodle_userid),
    )


def _estudiante(cur, moodle_userid: int, curso_local_id: int) -> Optional[Dict[str, Any]]:
    cur.execute(
        """SELECT e.id, e.moodle_userid, e.anon_id, ce.sincronizado_ts
           FROM estudiantes e JOIN curso_estudiantes ce ON ce.estudiante_id = e.id
           WHERE e.moodle_userid = %s AND ce.curso_id = %s""",
        (moodle_userid, curso_local_id),
    )
    return cur.fetchone()


def sincronizar_curso(course_id: int, completo: bool = False, registrar: bool = True) -> None:
    """registrar: agrega también a los matriculados que aún no están en la base."""
    logger.info("--- Curso %s (%s) ---", course_id, "completo" if completo else "solo con actividad nueva")
    con = conexion_directa()
    cur = con.cursor(dictionary=True)
    al_dia = sincronizados = fallos = seguidos = 0
    try:
        usuarios = [u for u in call_moodle_api("core_enrol_get_enrolled_users", courseid=course_id) or [] if u.get("id")]
        if not usuarios:
            logger.error("No se pudo obtener la lista de matriculados; se aborta.")
            return
        curso_local_id = comun.registrar_curso(cur, course_id, comun.nombre_del_curso(course_id, usuarios))
        quizzes, scorms = comun.obtener_actividades(course_id)
        comun.guardar_catalogo(cur, course_id, quizzes, scorms, comun.sincronizar_secciones(cur, course_id))
        con.commit()

        if not completo and all(u.get("lastcourseaccess") is None for u in usuarios):
            logger.warning("Moodle no informa el último acceso al curso: hay que consultar a todos cada vez.")

        for usuario in usuarios:
            est = None
            try:
                if registrar:
                    _registrar_estudiante(cur, usuario, curso_local_id)
                    con.commit()
                est = _estudiante(cur, usuario["id"], curso_local_id)
                if est is None:
                    continue
                if not completo and not comun.hay_novedades(usuario.get("lastcourseaccess"), est["sincronizado_ts"]):
                    al_dia += 1
                    continue
                with comun.bloqueo(con, cur, est["id"], course_id):
                    inicio = int(time.time())
                    comun.sincronizar_estudiante(cur, est, course_id, quizzes, scorms, completo)
                    comun.marcar_sincronizado(cur, est["id"], course_id, inicio)
                    con.commit()
                sincronizados += 1
                seguidos = 0
            except MoodleNoDisponible as e:
                con.rollback()
                fallos += 1
                seguidos += 1
                logger.error("  ! Moodle no respondió (%s); se reintenta en la próxima vuelta", e)
                if seguidos >= FALLOS_SEGUIDOS:
                    logger.error("Moodle no está disponible; se detiene esta vuelta.")
                    break
            except Exception:
                con.rollback()
                fallos += 1
                logger.exception("  ! Falló %s", est["anon_id"] if est else "el registro de un estudiante")
    except MoodleNoDisponible as e:
        logger.error("Moodle no está disponible (%s); no se cambia nada.", e)
        return
    finally:
        cur.close()
        con.close()
    logger.info("--- Curso %s: %s actualizados, %s sin actividad nueva, %s con error ---",
                course_id, sincronizados, al_dia, fallos)
