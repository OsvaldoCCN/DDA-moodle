"""Grafo del tutor: entrada → orquestador → [herramientas] → generador → juez.

No usa checkpointer: el contexto de la sesión lo arma `agent.servicio` desde la tabla
interacciones_bot, así sobrevive a reinicios y no crece sin límite.
"""
from langgraph.graph import END, StateGraph

from agent.nodes import data_orchestrator_node, entrada_node, generator_node, llm_judge_node, tool_node
from agent.routing import route_entrada, route_orchestrator
from agent.state import AgentState

workflow = StateGraph(AgentState)
workflow.add_node("entrada", entrada_node)
workflow.add_node("data_orchestrator", data_orchestrator_node)
workflow.add_node("tools", tool_node)
workflow.add_node("generator", generator_node)
workflow.add_node("llm_judge", llm_judge_node)

workflow.set_entry_point("entrada")
workflow.add_conditional_edges("entrada", route_entrada, {"data_orchestrator": "data_orchestrator", "__end__": END})
workflow.add_conditional_edges("data_orchestrator", route_orchestrator, {"tools": "tools", "generator": "generator"})
workflow.add_edge("tools", "generator")
workflow.add_edge("generator", "llm_judge")
workflow.add_edge("llm_judge", END)

app = workflow.compile()
