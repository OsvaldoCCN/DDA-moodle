"""Cliente mínimo del Web Service REST de Moodle."""
from __future__ import annotations

import logging
from typing import Any, Optional

import requests

from core.config import settings

logger = logging.getLogger(__name__)

_session = requests.Session()


def call_moodle_api(wsfunction: str, **kwargs) -> Optional[Any]:
    """Llama a una función del WS de Moodle. Devuelve el JSON o None si hubo error.

    Las listas se expanden al formato de Moodle: ids=[1, 2] -> ids[0]=1&ids[1]=2.
    """
    if not settings.moodle_token or not settings.moodle_url:
        logger.error("Faltan MOODLE_TOKEN o MOODLE_URL en el entorno.")
        return None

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
            timeout=settings.moodle_timeout_s,
        )
        response.raise_for_status()
        data = response.json()
    except ValueError:
        logger.error("Moodle devolvió una respuesta no JSON para %s", wsfunction)
        return None
    except requests.exceptions.RequestException as e:
        # No se registra la URL completa para no filtrar el token en los logs
        logger.error("Error de red al llamar %s: %s", wsfunction, type(e).__name__)
        return None

    if isinstance(data, dict) and data.get("exception"):
        logger.error("Moodle [%s] en %s: %s", data.get("errorcode"), wsfunction, data.get("message"))
        return None
    return data


def obtener_id_por_correo_en_curso(correo: str, course_id: int) -> Optional[int]:
    usuarios = call_moodle_api("core_enrol_get_enrolled_users", courseid=course_id) or []
    for usuario in usuarios:
        if (usuario.get("email") or "").lower() == (correo or "").lower():
            return usuario.get("id")
    return None
