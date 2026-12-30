from datetime import date, datetime, timedelta

import pytest
from langchain_core.messages import AIMessage, HumanMessage, ToolMessage

from agent.contexto import herramientas_del_turno, transcripcion_reciente
from services.auth import LimitadorIntentos
from services.tutor import DatoInvalido, construir_saludo, plazos, validar_compromiso, validar_meta

HOY = date(2026, 12, 16)


def test_validar_compromiso():
    texto, limite = validar_compromiso("  Terminar   el SCORM de la cadena ", "2026-12-18", HOY)
    assert texto == "Terminar el SCORM de la cadena" and limite == date(2026, 12, 18)
    assert validar_compromiso("Repasar derivadas", "", HOY)[1] is None
    assert validar_compromiso("Repasar derivadas", "18/12/2026", HOY)[1] == date(2026, 12, 18)
    for desc, fecha in [("x", ""), ("Repasar derivadas", "2026-12-01"), ("Repasar derivadas", "cuando pueda"),
                        ("Repasar derivadas", "2027-06-01")]:
        with pytest.raises(DatoInvalido):
            validar_compromiso(desc, fecha, HOY)


def test_validar_meta():
    assert validar_meta(90, None) == (90, None)
    assert validar_meta(120, 80) == (120, 80)
    with pytest.raises(DatoInvalido):
        validar_meta(5, None)
    with pytest.raises(DatoInvalido):
        validar_meta(90, 150)


def _lad():
    ahora = datetime(2026, 12, 16, 10)
    ts = lambda d: int((ahora + timedelta(days=d)).timestamp())
    return {
        "quizzes": [
            {"nombre": "Q pronto", "fecha_cierre": ts(3), "completado": False},
            {"nombre": "Q lejano", "fecha_cierre": ts(40), "completado": False},
            {"nombre": "Q hecho", "fecha_cierre": ts(2), "completado": True},
            {"nombre": "Q sin cierre", "fecha_cierre": 0, "completado": False},
        ],
        "scorm_por_unidad": [
            {"unidad": "Unidad 1", "scorms": [{"nombre": "A", "estado": "completado"}]},
            {"unidad": "Unidad 2", "scorms": [{"nombre": "B", "estado": "en_progreso"}, {"nombre": "C", "estado": "completado"}]},
        ],
    }, ahora


def test_plazos():
    lad, ahora = _lad()
    p = plazos(lad, ahora)
    assert [c["nombre"] for c in p["cierres"]] == ["Q pronto"] and p["cierres"][0]["dias"] == 3
    assert p["siguiente_seccion"] == {"seccion": "Unidad 2", "pendientes": ["B"]}


def _progreso(en_riesgo=False, actual=3, avance=40):
    return {"rachas": {"en_riesgo": en_riesgo, "actual": actual}, "semana": {"avance_meta_pct": avance}}


def test_saludo_prioridades():
    vacio = {"cierres": [], "siguiente_seccion": None}
    vencido = [{"descripcion": "Terminar guía 2", "fecha_limite": HOY - timedelta(days=2)}]
    s = construir_saludo("Camila Rojas", _progreso(en_riesgo=True), vacio, vencido, HOY)
    assert s["mensaje"].startswith("Hola, Camila.") and "Terminar guía 2" in s["mensaje"]

    cierre = {"cierres": [{"nombre": "Q1", "dias": 1}], "siguiente_seccion": None}
    assert "cierra mañana" in construir_saludo(None, _progreso(en_riesgo=True), cierre, [], HOY)["mensaje"]
    assert "racha" in construir_saludo(None, _progreso(en_riesgo=True), vacio, [], HOY)["mensaje"]
    assert "cumpliste tu meta" in construir_saludo(None, _progreso(avance=100), vacio, [], HOY)["mensaje"]
    neutro = construir_saludo(None, _progreso(), vacio, [], HOY)
    assert neutro["mensaje"].startswith("Hola. Soy tu tutor") and len(neutro["sugerencias"]) == 3


def test_transcripcion_y_herramientas():
    m = [
        HumanMessage(content="¿Cómo voy?"), AIMessage(content="Vas bien."),
        HumanMessage(content="¿Y la racha?"),
        AIMessage(content="", tool_calls=[{"name": "consultar_progreso", "args": {}, "id": "1"}]),
        ToolMessage(content="Racha semanal: 3", name="consultar_progreso", tool_call_id="1"),
        AIMessage(content="Llevas 3 semanas."),
    ]
    # La transcripción excluye el último mensaje, las llamadas a herramientas y sus resultados
    t = transcripcion_reciente(m[:3], turnos=3)
    assert t == "Estudiante: ¿Cómo voy?\nTutor: Vas bien."
    assert herramientas_del_turno(m) == ["[consultar_progreso]\nRacha semanal: 3"]


def test_limitador_chat():
    lim = LimitadorIntentos(maximo=2, ventana_s=3600)
    for _ in range(2):
        assert not lim.bloqueado("chat:1")
        lim.registrar_fallo("chat:1")
    assert lim.bloqueado("chat:1") and not lim.bloqueado("chat:2")


def test_las_fechas_van_con_su_dia_de_la_semana(monkeypatch):
    """Con la fecha sola el modelo adivina el día y se equivoca."""
    from datetime import date, datetime
    from agent import tools
    monkeypatch.setattr(tools, "_lad", lambda *a: {})
    monkeypatch.setattr(tools.tutor_service, "plazos", lambda *a: {
        "cierres": [{"nombre": "Formativa 2", "cierre": datetime(2027, 1, 7, 23, 59), "dias": 9}], "siguiente_seccion": None})
    monkeypatch.setattr(tools.tutor_service, "compromisos", lambda *a, **k: [
        {"id": 1, "descripcion": "x", "fecha_limite": date(2027, 1, 9), "estado": "pendiente", "reflexion": None}])
    assert "cierra el jueves 2027-01-07 23:59" in tools.consultar_plazos.func(1, 7)
    assert "límite sábado 2027-01-09" in tools.consultar_compromisos.func(1, 7)
