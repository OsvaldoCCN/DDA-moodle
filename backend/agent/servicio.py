"""Punto de entrada único al tutor (lo usan la API y la consola)."""
from __future__ import annotations

import time
from typing import Any, Dict, List

from langchain_core.callbacks import get_usage_metadata_callback
from langchain_core.messages import AIMessage, HumanMessage

from agent.graph import app as grafo


def _mensajes(turnos: List[Dict[str, str]], mensaje: str) -> list:
    salida: list = []
    for t in turnos:
        salida += [HumanMessage(content=t["usuario"]), AIMessage(content=t["tutor"])]
    return salida + [HumanMessage(content=mensaje)]


def responder(estudiante_id: int, course_id: int, mensaje: str, turnos: List[Dict[str, str]]) -> Dict[str, Any]:
    """Ejecuta el grafo con los turnos previos de la sesión y devuelve la respuesta con métricas."""
    inicio = time.perf_counter()
    with get_usage_metadata_callback() as uso:
        estado = grafo.invoke({
            "messages": _mensajes(turnos, mensaje),
            "estudiante_id": estudiante_id,
            "moodle_courseid": course_id,
            "user_message": mensaje,
        })
    latencia_ms = int((time.perf_counter() - inicio) * 1000)

    n_previos = 2 * len(turnos) + 1
    herramientas: List[str] = []
    for m in estado["messages"][n_previos:]:
        for llamada in getattr(m, "tool_calls", None) or []:
            herramientas.append(llamada["name"])

    juez = estado.get("evaluacion_juez", {})
    totales = uso.usage_metadata.values()
    return {
        "respuesta": estado["messages"][-1].content,
        "fase": estado.get("fase_srl_actual", "indefinida"),
        "juez": "rechazado" if estado.get("es_valido") is False else juez.get("estado", "aprobado"),
        "original": juez.get("original"),
        "verificador": juez.get("verificador", []),
        "herramientas": herramientas,
        "latencia_ms": latencia_ms,
        "tokens_entrada": sum(u.get("input_tokens", 0) for u in totales),
        "tokens_salida": sum(u.get("output_tokens", 0) for u in totales),
    }
