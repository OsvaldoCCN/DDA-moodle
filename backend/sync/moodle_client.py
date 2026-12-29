"""Cliente mínimo del Web Service REST de Moodle."""
from __future__ import annotations

import logging
import time
from contextlib import contextmanager
from contextvars import ContextVar
from typing import Any, Iterator, Optional

import requests

from core.config import settings

logger = logging.getLogger(__name__)

_session = requests.Session()


# Momento (time.monotonic) en que se deja de esperar a Moodle; None: solo rige MOODLE_TIMEOUT_S
_limite: ContextVar[Optional[float]] = ContextVar("limite_moodle", default=None)


class MoodleNoDisponible(RuntimeError):
    """Moodle no respondió o rechazó el token: no se sabe si hay datos nuevos."""


@contextmanager
def plazo(segundos: float) -> Iterator[None]:
    """Límite para TODAS las llamadas del bloque juntas, cuando hay alguien esperando."""
    ficha = _limite.set(time.monotonic() + segundos)
    try:
        yield
    finally:
        _limite.reset(ficha)


def _espera() -> float:
    if _limite.get() is None:
        return settings.moodle_timeout_s
    queda = _limite.get() - time.monotonic()
    if queda <= 0:
        raise MoodleNoDisponible("se agotó el tiempo")
    return min(settings.moodle_timeout_s, queda)


def consultar(wsfunction: str, **kwargs) -> Optional[Any]:
    """Llama a una función del WS de Moodle. Devuelve el JSON, o None si Moodle rechaza esa consulta.
    Lanza MoodleNoDisponible si no hubo respuesta: no es lo mismo que "no hay datos".

    Las listas se expanden al formato de Moodle: ids=[1, 2] -> ids[0]=1&ids[1]=2.
    """
    if not settings.moodle_token or not settings.moodle_url:
        raise MoodleNoDisponible("faltan MOODLE_TOKEN o MOODLE_URL")

    payload = {"wstoken": settings.moodle_token, "wsfunction": wsfunction, "moodlewsrestformat": "json"}
    for key, value in kwargs.items():
        if isinstance(value, (list, tuple)):
            for i, item in enumerate(value):
                payload[f"{key}[{i}]"] = item
        else:
            payload[key] = value

    try:
        response = _session.post(
            f"{settings.moodle_url}/webservice/rest/server.php",
            data=payload,
            timeout=_espera(),
        )
        response.raise_for_status()
        data = response.json()
    except ValueError:
        raise MoodleNoDisponible(f"respuesta no JSON en {wsfunction}") from None
    except requests.exceptions.RequestException as e:
        # Sin la URL completa ni el error original, para no filtrar el token en los logs
        raise MoodleNoDisponible(f"{type(e).__name__} en {wsfunction}") from None

    if isinstance(data, dict) and data.get("exception"):
        if data.get("errorcode") == "invalidtoken":
            raise MoodleNoDisponible("token inválido")
        logger.error("Moodle [%s] en %s: %s", data.get("errorcode"), wsfunction, data.get("message"))
        return None
    return data


def call_moodle_api(wsfunction: str, **kwargs) -> Optional[Any]:
    """Como consultar(), pero devuelve None también si Moodle no responde."""
    try:
        return consultar(wsfunction, **kwargs)
    except MoodleNoDisponible as e:
        logger.error("Moodle no disponible: %s", e)
        return None


def obtener_id_por_correo_en_curso(correo: str, course_id: int) -> Optional[int]:
    usuarios = call_moodle_api("core_enrol_get_enrolled_users", courseid=course_id) or []
    for usuario in usuarios:
        if (usuario.get("email") or "").lower() == (correo or "").lower():
            return usuario.get("id")
    return None
