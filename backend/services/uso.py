"""Trazas de uso para el estudio posterior: ingresos, panel, filtros, metas y errores del tutor.

Registrar nunca interrumpe al estudiante: si la base falla, se anota en el log y se sigue.
Las conversaciones se guardan aparte, en interacciones_bot (ver services/tutor.py).
"""
from __future__ import annotations

import json
import logging
from datetime import datetime, timedelta
from typing import Any, Dict, List, Optional, Sequence

from core.db import execute_many

logger = logging.getLogger(__name__)

# Eventos que puede enviar el navegador. Los del servidor no están aquí, para que no se puedan inventar.
EVENTOS_PANEL = {
    "panel_abierto", "tiempo_visible", "seccion_vista", "filtro", "guia_elegida", "bitacora_ordenada",
    "meta_abierta", "chat_iniciado", "sugerencia_usada", "sesion_cerrada",
}
MAX_EVENTOS = 50
MAX_DETALLE = 500
MAX_ANTIGUEDAD_S = 3600

_SQL = """INSERT INTO eventos_uso (estudiante_id, moodle_courseid, visita_id, tipo, detalle, creado_en)
          VALUES (%s, %s, %s, %s, %s, %s)"""


def _guardar(filas: List[Sequence[Any]]) -> bool:
    if not filas:
        return True
    try:
        execute_many(_SQL, filas)
        return True
    except Exception:
        logger.exception("No se pudieron guardar %s eventos de uso", len(filas))
        return False


def registrar(estudiante_id: int, tipo: str, course_id: Optional[int] = None,
              detalle: Optional[Dict[str, Any]] = None) -> bool:
    """Evento generado por el servidor."""
    texto = json.dumps(detalle, ensure_ascii=False) if detalle else None
    return _guardar([(estudiante_id, course_id, None, tipo, texto, datetime.now())])


def filas_del_panel(estudiante_id: int, course_id: int, visita_id: str, eventos: Sequence[Dict[str, Any]],
                    ahora: datetime) -> List[Sequence[Any]]:
    """Convierte los eventos del navegador en filas (pura). Descarta los tipos desconocidos y los detalles
    demasiado largos. La hora la pone el servidor: el navegador solo dice hace cuánto ocurrió."""
    filas = []
    for e in list(eventos)[:MAX_EVENTOS]:
        if e["tipo"] not in EVENTOS_PANEL:
            continue
        texto = json.dumps(e.get("detalle"), ensure_ascii=False) if e.get("detalle") else None
        if texto and len(texto) > MAX_DETALLE:
            continue
        hace = min(max(int(e.get("hace_ms") or 0), 0), MAX_ANTIGUEDAD_S * 1000)
        filas.append((estudiante_id, course_id, visita_id, e["tipo"], texto, ahora - timedelta(milliseconds=hace)))
    return filas


def registrar_panel(estudiante_id: int, course_id: int, visita_id: str, eventos: Sequence[Dict[str, Any]]) -> bool:
    return _guardar(filas_del_panel(estudiante_id, course_id, visita_id, eventos, datetime.now()))


def registrar_cambio_meta(estudiante_id: int, course_id: int, antes: Sequence[float], despues: Sequence[float],
                          origen: str) -> None:
    """La tabla de metas guarda solo la vigente; aquí queda el historial. antes/despues: (logro %, minutos)."""
    if tuple(map(float, antes)) == tuple(map(float, despues)):
        return
    registrar(estudiante_id, "meta_cambiada", course_id, {
        "origen": origen,
        "antes": {"logro_pct": float(antes[0]), "minutos": int(antes[1])},
        "despues": {"logro_pct": float(despues[0]), "minutos": int(despues[1])},
    })
