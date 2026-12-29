"""Sincronización continua para el servidor.

Uso (desde backend/):
    python -m sync.servicio

Cada MINUTOS_SYNC trae a los estudiantes con actividad nueva. Una vez por noche revisa a todos y el material.
"""
from __future__ import annotations

import logging
import time
from datetime import date, datetime, timedelta

from core.config import settings
from material import actualizar, vectorizar
from sync.curso import sincronizar_curso

logger = logging.getLogger(__name__)

HORA_COMPLETA = 3


def toca_completa(ahora: datetime, ultima: date) -> bool:
    return ahora.date() > ultima and ahora.hour >= HORA_COMPLETA


def _intentar(nombre: str, accion) -> None:
    try:
        accion()
    except Exception:
        logger.exception("Falló %s; se sigue en la próxima vuelta", nombre)


def _material() -> None:
    for cid in settings.cursos_activos:
        _intentar("el material", lambda: actualizar.actualizar_curso(cid))
        _intentar("la vectorización", lambda: vectorizar.vectorizar_curso(cid))


def main() -> None:
    logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s")
    logging.getLogger("httpx").setLevel(logging.WARNING)
    ahora = datetime.now()
    ultima = ahora.date() if ahora.hour >= HORA_COMPLETA else ahora.date() - timedelta(days=1)
    primera = True
    while True:
        completa = toca_completa(datetime.now(), ultima)
        for cid in settings.cursos_activos:
            _intentar(f"el curso {cid}", lambda: sincronizar_curso(cid, completo=completa))
        if completa:
            ultima = date.today()
        if completa or primera:
            _material()
        primera = False
        time.sleep(settings.minutos_sync * 60)


if __name__ == "__main__":
    main()
