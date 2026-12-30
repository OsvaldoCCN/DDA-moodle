"""Punto de entrada único al tutor (lo usan la API y la consola)."""
from __future__ import annotations

import hashlib
import time
from pathlib import Path
from typing import Any, Dict, List

from langchain_core.callbacks import get_usage_metadata_callback
from langchain_core.messages import AIMessage, HumanMessage, ToolMessage

from agent.caminos import fase_anterior
from agent.contexto import texto
from agent.graph import app as grafo
from agent.llm import plazo
from core.config import settings

MAX_RESULTADO_TRAZA = 6000


def _version() -> str:
    """Huella del código del tutor (instrucciones, herramientas y reglas): permite separar las conversaciones
    de antes y después de un cambio. Ignora el fin de línea, que difiere entre Windows y Linux."""
    h = hashlib.sha1()
    for f in sorted(Path(__file__).parent.glob("*.py")):
        h.update(f.name.encode() + f.read_bytes().replace(b"\r\n", b"\n"))
    return h.hexdigest()[:12]


VERSION = _version()


def _traza_herramientas(mensajes: list) -> List[Dict[str, Any]]:
    """Qué pidió el tutor y qué datos recibió."""
    resultados = {m.tool_call_id: texto(m) for m in mensajes if isinstance(m, ToolMessage)}
    return [{"nombre": c["name"], "argumentos": c.get("args") or {},
             "resultado": resultados.get(c["id"], "")[:MAX_RESULTADO_TRAZA]}
            for m in mensajes for c in getattr(m, "tool_calls", None) or []]


def _mensajes(turnos: List[Dict[str, str]], mensaje: str) -> list:
    salida: list = []
    for t in turnos:
        salida += [HumanMessage(content=t["usuario"]), AIMessage(content=t["tutor"])]
    return salida + [HumanMessage(content=mensaje)]


def responder(estudiante_id: int, course_id: int, mensaje: str, turnos: List[Dict[str, str]]) -> Dict[str, Any]:
    """Ejecuta el grafo con los turnos previos de la sesión y devuelve la respuesta con métricas."""
    inicio = time.perf_counter()
    previa = fase_anterior(turnos)
    with get_usage_metadata_callback() as uso, plazo(settings.chat_plazo_s):
        estado = grafo.invoke({
            "messages": _mensajes(turnos, mensaje),
            "estudiante_id": estudiante_id,
            "moodle_courseid": course_id,
            "user_message": mensaje,
            "fase_anterior": previa,
        })
    latencia_ms = int((time.perf_counter() - inicio) * 1000)

    n_previos = 2 * len(turnos) + 1
    herramientas = _traza_herramientas(estado["messages"][n_previos:])

    juez = estado.get("evaluacion_juez", {})
    totales = uso.usage_metadata.values()
    return {
        "respuesta": estado["messages"][-1].content,
        "fase": estado.get("fase_srl_actual", "indefinida"),
        "juez": "rechazado" if estado.get("es_valido") is False else juez.get("estado", "aprobado"),
        "original": juez.get("original"),
        "herramientas": [h["nombre"] for h in herramientas],
        "version": VERSION,
        "camino": estado["camino"],
        "traza": {
            "camino": estado["camino"],
            "animo": estado.get("animo", "neutral"),
            "fase_anterior": previa,
            "herramientas": herramientas,
            "verificador": juez.get("verificador", []),
            "juez": juez.get("problemas", []),
            "modelos": {modelo: {"entrada": u.get("input_tokens", 0), "salida": u.get("output_tokens", 0)}
                        for modelo, u in uso.usage_metadata.items()},
        },
        "latencia_ms": latencia_ms,
        "tokens_entrada": sum(u.get("input_tokens", 0) for u in totales),
        "tokens_salida": sum(u.get("output_tokens", 0) for u in totales),
    }
