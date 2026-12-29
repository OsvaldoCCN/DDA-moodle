from typing import Any, Annotated, Dict, Optional, TypedDict

from langgraph.graph.message import add_messages


class AgentState(TypedDict, total=False):
    messages: Annotated[list, add_messages]
    user_message: str

    # Se llenan desde el token verificado; las herramientas los reciben por InjectedState
    estudiante_id: int
    moodle_courseid: int

    es_valido: bool
    plan_orquestador: Any  # respuesta del orquestador (con tool_calls) o None
    fase_anterior: Optional[str]  # última fase clara de la sesión
    fase_srl_actual: str
    animo: str  # neutral | frustrado
    camino: str  # ver agent/caminos.py
    evaluacion_juez: Dict[str, Any]
