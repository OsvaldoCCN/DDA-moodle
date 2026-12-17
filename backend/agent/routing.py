from typing import Literal


def route_unir(state: dict) -> Literal["tools", "generator", "__end__"]:
    """Tras unir las ramas: fin si se rechazó, herramientas si el orquestador las pidió, o generador."""
    if state.get("es_valido") is False:
        return "__end__"
    mensajes = state.get("messages", [])
    return "tools" if mensajes and getattr(mensajes[-1], "tool_calls", None) else "generator"
