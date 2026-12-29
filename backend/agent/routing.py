from agent.caminos import GENERAL, RECHAZO


def al_camino(state: dict) -> str:
    return state.get("camino", GENERAL)


def tras_enrutador(state: dict) -> str:
    """Fin si se rechazó, herramientas si hay datos que consultar, o directo al camino."""
    if state.get("camino") == RECHAZO:
        return "__end__"
    mensajes = state.get("messages", [])
    return "tools" if mensajes and getattr(mensajes[-1], "tool_calls", None) else al_camino(state)
