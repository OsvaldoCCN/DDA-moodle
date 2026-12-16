"""Registro inicial de un curso: metadatos, catálogo, estudiantes matriculados e intentos.

Uso (desde backend/):
    python -m sync.sinc_manual --curso 5

Los estudiantes se identifican por `moodle_userid`; el correo que entrega Moodle es el que
usan para iniciar sesión en el Diario de Aprendizaje.
"""
from __future__ import annotations

import argparse
import logging
import uuid

from core.config import settings
from core.db import conexion_directa
from sync import comun
from sync.moodle_client import call_moodle_api

logging.basicConfig(level=logging.INFO, format="%(asctime)s - %(levelname)s - %(message)s")
logger = logging.getLogger(__name__)


def _registrar_curso(cur, course_id: int) -> int:
    raw = call_moodle_api("core_course_get_courses_by_field", field="id", value=course_id)
    info = (raw or {}).get("courses", [{}])[0] if raw and raw.get("courses") else {}
    cur.execute(
        """INSERT INTO cursos (moodle_courseid, nombre_corto, nombre_completo)
           VALUES (%s, %s, %s)
           ON DUPLICATE KEY UPDATE nombre_corto = COALESCE(VALUES(nombre_corto), nombre_corto),
             nombre_completo = COALESCE(VALUES(nombre_completo), nombre_completo)""",
        (course_id, info.get("shortname"), info.get("fullname")),
    )
    cur.execute("SELECT id FROM cursos WHERE moodle_courseid = %s", (course_id,))
    return cur.fetchone()["id"]


def _registrar_estudiante(cur, usuario: dict, curso_local_id: int):
    moodle_userid = usuario["id"]
    email = (usuario.get("email") or f"sin_correo_{moodle_userid}@local").strip().lower()
    cur.execute(
        """INSERT INTO estudiantes (moodle_userid, email, anon_id) VALUES (%s, %s, %s)
           ON DUPLICATE KEY UPDATE email = VALUES(email)""",
        (moodle_userid, email, f"usr-{uuid.uuid4().hex[:8]}"),
    )
    cur.execute("SELECT id, moodle_userid, anon_id FROM estudiantes WHERE moodle_userid = %s", (moodle_userid,))
    est = cur.fetchone()
    roles = usuario.get("roles") or []
    rol = roles[0].get("shortname", "student") if roles and isinstance(roles[0], dict) else "student"
    cur.execute(
        """INSERT INTO curso_estudiantes (estudiante_id, curso_id, rol) VALUES (%s, %s, %s)
           ON DUPLICATE KEY UPDATE rol = VALUES(rol)""",
        (est["id"], curso_local_id, rol),
    )
    return est


def registrar_y_sincronizar_curso(course_id: int) -> None:
    logger.info("--- [MANUAL] Registro del curso %s ---", course_id)
    con = conexion_directa()
    cur = con.cursor(dictionary=True)
    try:
        curso_local_id = _registrar_curso(cur, course_id)
        quizzes, scorms = comun.obtener_actividades(course_id)
        mapa = comun.sincronizar_secciones(cur, course_id)
        comun.guardar_catalogo(cur, course_id, quizzes, scorms, mapa)
        con.commit()
        logger.info("Catálogo: %s SCORM, %s cuestionarios", len(scorms), len(quizzes))

        usuarios = call_moodle_api("core_enrol_get_enrolled_users", courseid=course_id)
        if not usuarios:
            logger.error("No se pudo obtener la lista de matriculados; se aborta.")
            return

        for usuario in (u for u in usuarios if u.get("id")):
            try:
                est = _registrar_estudiante(cur, usuario, curso_local_id)
                comun.sincronizar_estudiante(cur, est, course_id, quizzes, scorms)
                con.commit()
                logger.info("  + %s registrado y sincronizado", est["anon_id"])
            except Exception:
                con.rollback()
                logger.exception("  ! Falló el registro del usuario Moodle %s", usuario.get("id"))
    finally:
        cur.close()
        con.close()
    logger.info("--- [MANUAL] Curso %s completado ---", course_id)


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--curso", type=int, action="append", help="ID de curso Moodle (repetible)")
    args = parser.parse_args()
    for cid in args.curso or settings.cursos_activos:
        registrar_y_sincronizar_curso(cid)


if __name__ == "__main__":
    main()
