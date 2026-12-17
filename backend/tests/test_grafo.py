"""Ruteo del grafo con un LLM simulado (sin red ni costo)."""
import importlib

import pytest
from langchain_core.messages import AIMessage, HumanMessage


class FakeLLM:
    """Imita lo mínimo de ChatOpenAI que usan los nodos."""

    def __init__(self, entrada_valida=True, pedir_tool=True):
        self.entrada_valida, self.pedir_tool = entrada_valida, pedir_tool

    def bind_tools(self, tools):
        return self

    def with_structured_output(self, schema, method=None):
        llm = self

        class _S:
            def invoke(self, _):
                if schema.__name__ == "Entrada":
                    return schema(valido=llm.entrada_valida, fase="monitoreo")
                return schema(aprobado=True)
        return _S()

    def invoke(self, mensajes):
        sistema = mensajes[0].content
        if "orquestador" in sistema and self.pedir_tool:
            return AIMessage(content="", tool_calls=[{"name": "consultar_progreso", "args": {}, "id": "t1"}])
        if "orquestador" in sistema:
            return AIMessage(content="")
        return AIMessage(content="Vas bien esta semana.")


@pytest.fixture
def grafo(monkeypatch):
    def construir(**kw):
        import agent.llm
        fake = FakeLLM(**kw)
        monkeypatch.setattr(agent.llm, "llm", fake)
        monkeypatch.setattr(agent.llm, "llm_rapido", fake)
        import agent.tools
        monkeypatch.setattr(agent.tools.consultar_progreso, "func",
                            lambda estudiante_id, moodle_courseid: "Racha semanal: 3")
        import agent.nodes, agent.graph
        importlib.reload(agent.nodes)
        importlib.reload(agent.graph)
        return agent.graph.app
    yield construir
    import agent.nodes, agent.graph
    importlib.reload(agent.nodes)
    importlib.reload(agent.graph)


def _invocar(app):
    return app.invoke({"messages": [HumanMessage(content="¿Cómo voy?")], "estudiante_id": 1,
                       "moodle_courseid": 5, "user_message": "¿Cómo voy?"})


def test_flujo_con_herramienta(grafo):
    e = _invocar(grafo(pedir_tool=True))
    assert [m.type for m in e["messages"]] == ["human", "ai", "tool", "ai"]
    assert e["messages"][2].content == "Racha semanal: 3"
    assert e["evaluacion_juez"]["estado"] == "aprobado"


def test_flujo_sin_herramienta(grafo):
    e = _invocar(grafo(pedir_tool=False))
    assert [m.type for m in e["messages"]] == ["human", "ai"]


def test_rechazo_descarta_plan_del_orquestador(grafo):
    e = _invocar(grafo(entrada_valida=False, pedir_tool=True))
    assert [m.type for m in e["messages"]] == ["human", "ai"]
    assert e["messages"][-1].name == "gatekeeper_rejected"
