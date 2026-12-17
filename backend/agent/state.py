from typing import Any, Annotated, Dict, TypedDict

from langgraph.graph.message import add_messages


class AgentState(TypedDict, total=False):
    messages: Annotated[list, add_messages]
    user_message: str

    # Se llenan desde el token verificado; las herramientas los reciben por InjectedState
    estudiante_id: int
    moodle_courseid: int

    es_valido: bool
    plan_orquestador: Any  # respuesta del orquestador (con tool_calls) o None
    fase_srl_actual: str
    evaluacion_juez: Dict[str, Any]
