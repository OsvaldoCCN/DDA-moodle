"""Sincronización periódica (cron) de catálogo e intentos de los estudiantes ya registrados.

Uso (desde backend/):
    python -m sync.sincronizador              # cursos de CURSOS_ACTIVOS
    python -m sync.sincronizador --curso 5

Cada estudiante se confirma (commit) por separado: si falla uno, los demás se conservan.
"""
from __future__ import annotations

import argparse
import logging

from core.config import settings
from core.db import conexion_directa
from sync import comun

logging.basicConfig(level=logging.INFO, format="%(asctime)s - %(levelname)s - %(message)s")
logger = logging.getLogger(__name__)


def sincronizar_actividades_cron(course_id: int) -> None:
    logger.info("--- [CRON] Sincronizando curso %s ---", course_id)
    con = conexion_directa()
    cur = con.cursor(dictionary=True)
    try:
        comun.registrar_curso(cur, course_id)
        quizzes, scorms = comun.obtener_actividades(course_id)
        mapa = comun.sincronizar_secciones(cur, course_id)
        comun.guardar_catalogo(cur, course_id, quizzes, scorms, mapa)
        con.commit()

        cur.execute(
            """SELECT e.id, e.moodle_userid, e.anon_id
               FROM estudiantes e
               JOIN curso_estudiantes ce ON e.id = ce.estudiante_id
               JOIN cursos c ON ce.curso_id = c.id
               WHERE c.moodle_courseid = %s""",
            (course_id,),
        )
        estudiantes = cur.fetchall()
        if not estudiantes:
            logger.warning("Curso %s sin estudiantes registrados. Ejecuta primero: python -m sync.sinc_manual", course_id)
            return

        for est in estudiantes:
            try:
                comun.sincronizar_estudiante(cur, est, course_id, quizzes, scorms)
                con.commit()
                logger.info("  + %s sincronizado", est["anon_id"])
            except Exception:
                con.rollback()
                logger.exception("  ! Falló la sincronización de %s", est["anon_id"])
    finally:
        cur.close()
        con.close()
    logger.info("--- [CRON] Curso %s finalizado ---", course_id)


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--curso", type=int, action="append", help="ID de curso Moodle (repetible)")
    args = parser.parse_args()
    for cid in args.curso or settings.cursos_activos:
        sincronizar_actividades_cron(cid)


if __name__ == "__main__":
    main()
