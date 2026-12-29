"""Registro inicial de un curso: metadatos, catálogo, estudiantes matriculados y todos sus intentos.

Uso (desde backend/):
    python -m sync.sinc_manual --curso 5

Los estudiantes se identifican por `moodle_userid`; el correo que entrega Moodle es el que
usan para iniciar sesión en el Diario de Aprendizaje.
"""
from __future__ import annotations

import argparse
import logging

from core.config import settings
from sync.curso import sincronizar_curso


def main() -> None:
    logging.basicConfig(level=logging.INFO, format="%(asctime)s - %(levelname)s - %(message)s")
    parser = argparse.ArgumentParser()
    parser.add_argument("--curso", type=int, action="append", help="ID de curso Moodle (repetible)")
    args = parser.parse_args()
    for cid in args.curso or settings.cursos_activos:
        sincronizar_curso(cid, completo=True)


if __name__ == "__main__":
    main()
