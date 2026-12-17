"""Grafo del tutor.

    START ─┬─► entrada ──────┐
           └─► orquestador ──┴─► unir ─┬─► herramientas ─► generador ─► verificación/juez ─► END
                                       ├─► generador ─► …
                                       └─► END (rechazo pedagógico)

La entrada y el orquestador corren en paralelo para ahorrar una llamada en serie al LLM.
No usa checkpointer: el contexto de la sesión lo arma `agent.servicio` desde interacciones_bot.
"""
from langgraph.graph import END, START, StateGraph

from agent.nodes import (data_orchestrator_node, entrada_node, generator_node, llm_judge_node,
                         tool_node, unir_node)
from agent.routing import route_unir
from agent.state import AgentState

workflow = StateGraph(AgentState)
workflow.add_node("entrada", entrada_node)
workflow.add_node("data_orchestrator", data_orchestrator_node)
workflow.add_node("unir", unir_node)
workflow.add_node("tools", tool_node)
workflow.add_node("generator", generator_node)
workflow.add_node("llm_judge", llm_judge_node)

workflow.add_edge(START, "entrada")
workflow.add_edge(START, "data_orchestrator")
workflow.add_edge(["entrada", "data_orchestrator"], "unir")
workflow.add_conditional_edges("unir", route_unir, {"tools": "tools", "generator": "generator", "__end__": END})
workflow.add_edge("tools", "generator")
workflow.add_edge("generator", "llm_judge")
workflow.add_edge("llm_judge", END)

app = workflow.compile()
