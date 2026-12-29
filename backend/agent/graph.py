"""Grafo del tutor.

    START ─┬─► entrada ──────┐
           └─► orquestador ──┴─► enrutador ─┬─► herramientas ─► camino ─► verificación/juez ─► END
                                            ├─► camino ─► …
                                            └─► END (rechazo pedagógico)

    camino: planificacion | monitoreo | reflexion | contencion | general (agent/caminos.py)

La entrada y el orquestador corren en paralelo para ahorrar una llamada en serie al LLM, y cada mensaje pasa
por un solo camino: agregar caminos no agrega llamadas.
No usa checkpointer: el contexto de la sesión lo arma `agent.servicio` desde interacciones_bot.
"""
from langgraph.graph import END, START, StateGraph

from agent.caminos import CAMINOS
from agent.nodes import (data_orchestrator_node, enrutador_node, entrada_node, llm_judge_node,
                         nodo_de_camino, tool_node)
from agent.routing import al_camino, tras_enrutador
from agent.state import AgentState

workflow = StateGraph(AgentState)
workflow.add_node("entrada", entrada_node)
workflow.add_node("data_orchestrator", data_orchestrator_node)
workflow.add_node("enrutador", enrutador_node)
workflow.add_node("tools", tool_node)
workflow.add_node("llm_judge", llm_judge_node)

workflow.add_edge(START, "entrada")
workflow.add_edge(START, "data_orchestrator")
workflow.add_edge(["entrada", "data_orchestrator"], "enrutador")
destinos = {c: c for c in CAMINOS}
workflow.add_conditional_edges("enrutador", tras_enrutador, {"tools": "tools", "__end__": END, **destinos})
workflow.add_conditional_edges("tools", al_camino, destinos)
for nombre in CAMINOS:
    workflow.add_node(nombre, nodo_de_camino(nombre))
    workflow.add_edge(nombre, "llm_judge")
workflow.add_edge("llm_judge", END)

app = workflow.compile()
