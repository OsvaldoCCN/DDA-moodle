"""Sincronización de los estudiantes ya registrados que tienen actividad nueva.

Uso (desde backend/):
    python -m sync.sincronizador              # cursos de CURSOS_ACTIVOS
    python -m sync.sincronizador --curso 5
    python -m sync.sincronizador --completo   # revisa a todos, aunque no hayan entrado

En el servidor lo hace solo sync.servicio.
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
    parser.add_argument("--completo", action="store_true", help="consulta a todos los estudiantes")
    args = parser.parse_args()
    for cid in args.curso or settings.cursos_activos:
        sincronizar_curso(cid, completo=args.completo, registrar=False)


if __name__ == "__main__":
    main()
