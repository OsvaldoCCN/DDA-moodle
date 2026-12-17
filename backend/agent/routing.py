from typing import Literal


def route_entrada(state: dict) -> Literal["data_orchestrator", "__end__"]:
    """Si la entrada rechazó la consulta, termina con el mensaje de rechazo pedagógico."""
    return "__end__" if state.get("es_valido") is False else "data_orchestrator"


def route_orchestrator(state: dict) -> Literal["tools", "generator"]:
    """Si el orquestador pidió herramientas, las ejecuta; si no, pasa directo al generador."""
    mensajes = state.get("messages", [])
    return "tools" if mensajes and getattr(mensajes[-1], "tool_calls", None) else "generator"
