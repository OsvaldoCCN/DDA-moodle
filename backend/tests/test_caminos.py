from agent.caminos import CAMINOS, INSTRUCCIONES, completar_llamadas, elegir_camino, fase_anterior

ESCRITURA = {"registrar_compromiso"}


def _nombres(llamadas):
    return [c["name"] for c in llamadas]


def test_orden_del_enrutador():
    assert elegir_camino(False, "monitoreo", "frustrado") == "rechazo"
    assert elegir_camino(True, "planificacion", "frustrado") == "contencion"
    assert elegir_camino(True, "reflexion", "neutral") == "reflexion"
    assert elegir_camino(True, "indefinida", "neutral") == "general"


def test_datos_minimos_sin_repetir_lo_pedido():
    pedidas = [{"name": "consultar_plazos", "args": {}, "id": "a"}]
    assert _nombres(completar_llamadas("planificacion", pedidas, ESCRITURA)) == ["consultar_plazos", "consultar_compromisos"]
    assert _nombres(completar_llamadas("monitoreo", pedidas, ESCRITURA)) == ["consultar_plazos"]
    assert _nombres(completar_llamadas("monitoreo", [], ESCRITURA)) == ["consultar_progreso"]
    assert completar_llamadas("contencion", [], ESCRITURA) == []


def test_reflexion_en_curso_no_repite_datos():
    assert len(completar_llamadas("reflexion", [], ESCRITURA)) == 2
    assert completar_llamadas("reflexion", [], ESCRITURA, "reflexion") == []


def test_al_guardar_no_se_agregan_lecturas():
    pedidas = [{"name": "registrar_compromiso", "args": {}, "id": "a"}]
    assert completar_llamadas("planificacion", pedidas, ESCRITURA) == pedidas


def test_fase_anterior_ignora_las_indefinidas():
    assert fase_anterior([{"fase": "planificacion"}, {"fase": "indefinida"}]) == "planificacion"
    assert fase_anterior([{"usuario": "Hola", "tutor": "Hola"}]) is None


def test_cada_camino_tiene_instrucciones():
    assert set(INSTRUCCIONES) == set(CAMINOS)
