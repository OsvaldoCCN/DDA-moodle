"""Ruteo del grafo con un LLM simulado (sin red ni costo)."""
import importlib

import pytest
from langchain_core.messages import AIMessage, HumanMessage


class FakeLLM:
    """Imita lo mínimo de ChatOpenAI que usan los nodos."""
    instrucciones = ""  # últimas que recibió el nodo que redacta

    def __init__(self, entrada_valida=True, pedir_tool=True, fase="monitoreo", animo="neutral"):
        self.entrada_valida, self.pedir_tool, self.fase, self.animo = entrada_valida, pedir_tool, fase, animo

    def bind_tools(self, tools):
        return self

    def with_structured_output(self, schema, method=None):
        llm = self

        class _S:
            def invoke(self, _, **kw):
                if schema.__name__ == "Entrada":
                    return schema(valido=llm.entrada_valida, fase=llm.fase, animo=llm.animo)
                return schema(aprobado=True)
        return _S()

    def invoke(self, mensajes, **kw):
        sistema = mensajes[0].content
        if "orquestador" in sistema and self.pedir_tool:
            return AIMessage(content="", tool_calls=[{"name": "consultar_progreso", "args": {}, "id": "t1"}])
        if "orquestador" in sistema:
            return AIMessage(content="")
        FakeLLM.instrucciones = sistema
        return AIMessage(content="Vas bien esta semana.")


@pytest.fixture
def grafo(monkeypatch):
    def construir(encontrados=(), **kw):
        import agent.llm
        fake = FakeLLM(**kw)
        monkeypatch.setattr(agent.llm, "llm", fake)
        monkeypatch.setattr(agent.llm, "llm_rapido", fake)
        import agent.tools
        monkeypatch.setattr(agent.tools.consultar_progreso, "func",
                            lambda estudiante_id, moodle_courseid: "Racha semanal: 3")
        monkeypatch.setattr("services.busqueda.buscar", lambda curso, consulta: encontrados)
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


def test_traza_guarda_argumentos_datos_y_version(grafo, monkeypatch):
    app = grafo(pedir_tool=True)
    import agent.servicio as servicio
    monkeypatch.setattr(servicio, "grafo", app)
    r = servicio.responder(1, 5, "¿Cómo voy?", [{"usuario": "Hola", "tutor": "Hola"}])
    assert r["herramientas"] == ["consultar_progreso"]
    assert r["traza"]["herramientas"] == [
        {"nombre": "consultar_progreso", "argumentos": {}, "resultado": "Racha semanal: 3"}]
    assert (r["camino"], r["traza"]["camino"], r["traza"]["animo"]) == ("monitoreo", "monitoreo", "neutral")
    assert r["traza"]["verificador"] == [] and len(r["version"]) == 12


def test_flujo_sin_herramienta(grafo):
    e = _invocar(grafo(pedir_tool=False, fase="indefinida"))
    assert [m.type for m in e["messages"]] == ["human", "ai"] and e["camino"] == "general"


def test_el_camino_trae_sus_datos_aunque_no_se_pidan(grafo):
    e = _invocar(grafo(pedir_tool=False))
    assert e["camino"] == "monitoreo" and e["messages"][2].name == "consultar_progreso"
    assert "CAMINO: MONITOREO" in FakeLLM.instrucciones


def test_la_frustracion_tiene_prioridad_sobre_la_fase(grafo):
    e = _invocar(grafo(pedir_tool=False, fase="planificacion", animo="frustrado"))
    assert e["camino"] == "contencion" and [m.type for m in e["messages"]] == ["human", "ai"]
    assert "CAMINO: CONTENCIÓN" in FakeLLM.instrucciones


def test_rechazo_reconoce_la_frustracion(grafo):
    e = _invocar(grafo(entrada_valida=False, animo="frustrado"))
    assert e["camino"] == "rechazo" and e["messages"][-1].content.startswith("Entiendo que esto puede ser frustrante.")


def test_rechazo_descarta_plan_del_orquestador(grafo):
    e = _invocar(grafo(entrada_valida=False, pedir_tool=True))
    assert [m.type for m in e["messages"]] == ["human", "ai"]
    assert e["messages"][-1].name == "gatekeeper_rejected"


def test_rechazo_dice_donde_esta_el_tema_sin_usar_el_modelo(grafo):
    tema = {"tipo": "teoria", "scorm": "Inecuaciones", "paquete": "X", "orden": 18, "total": 31, "titulo": "Distancia"}
    e = _invocar(grafo(encontrados=[tema], entrada_valida=False))
    ultimo = e["messages"][-1]
    assert ultimo.name == "gatekeeper_rejected"
    assert "«Inecuaciones», pantalla 19 de 31 (Distancia)" in ultimo.content


def test_actualizar_desde_moodle_va_antes_que_las_demas(grafo, monkeypatch):
    app = grafo()
    import agent.nodes
    orden = []
    import agent.tools
    monkeypatch.setattr(agent.tools.actualizar_desde_moodle, "func",
                        lambda estudiante_id, moodle_courseid, actividad="": orden.append("actualizar") or "al día")
    monkeypatch.setattr(agent.tools.consultar_progreso, "func",
                        lambda estudiante_id, moodle_courseid: orden.append("progreso") or "45 min")
    monkeypatch.setattr(agent.nodes, "llm_with_tools", type("L", (), {"invoke": lambda s, m, **kw: AIMessage(content="", tool_calls=[
        {"name": "consultar_progreso", "args": {}, "id": "a"}, {"name": "actualizar_desde_moodle", "args": {}, "id": "b"}])})())
    e = _invocar(app)
    assert orden == ["actualizar", "progreso"]
    assert [m.tool_call_id for m in e["messages"] if m.type == "tool"] == ["b", "a"]
