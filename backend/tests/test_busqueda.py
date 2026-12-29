"""Búsqueda en el material: vectorización incremental, aislamiento por curso y qué se entrega al tutor."""
import pytest
from qdrant_client import QdrantClient

from core.vectorial import Vectorial
from material import vectorizar as mv
from services import busqueda

pytestmark = pytest.mark.filterwarnings("ignore:Payload indexes have no effect")


def _f(i, titulo, texto, tipo="teoria", grupo="g", orden=0, paquete_id=1, scorm="Inecuaciones"):
    return {"id": i, "paquete_id": paquete_id, "orden": orden, "tipo": tipo, "grupo_id": grupo, "grupo_titulo": "",
            "titulo": titulo, "texto": texto, "paquete": "Paquete", "moodle_scormid": 88, "scorm": scorm,
            "seccion": "Unidad 1", "total": 31}


def _vector(texto):
    """Vector simulado: cuántas veces aparece cada tema."""
    t = texto.lower()
    return [t.count("valor absoluto") + 0.01, t.count("logaritmo") + 0.01, t.count("límite") + 0.01]


@pytest.fixture
def base():
    return Vectorial(QdrantClient(":memory:"), "prueba/modelo-3")


@pytest.fixture
def curso(monkeypatch):
    """Material simulado por curso, sin MySQL."""
    datos = {7: [_f(1, "Distancia", "valor absoluto SECRETO", orden=18),
                 _f(2, "Ejemplo", "valor absoluto valor absoluto", tipo="ejemplo", orden=19),
                 _f(3, "Bases", "logaritmo", grupo="h", orden=3)],
             8: [_f(9, "Otro curso", "valor absoluto")]}

    def fragmentos(course_id, ids=None):
        return [f for f in datos[course_id] if ids is None or f["id"] in ids]
    monkeypatch.setattr(mv, "fragmentos_buscables", fragmentos)
    monkeypatch.setattr(busqueda, "fragmentos_buscables", fragmentos)
    monkeypatch.setattr(busqueda, "conectar", lambda: None)
    monkeypatch.setitem(busqueda.UMBRALES, busqueda.settings.embeddings_model, 0.6)
    return datos


def _vectorizar(course_id, base):
    enviados = []
    r = mv.vectorizar(course_id, base, lambda ts: enviados.extend(ts) or [_vector(t) for t in ts])
    return r, enviados


def test_solo_vectoriza_lo_nuevo_o_modificado_y_retira_lo_que_falta(base, curso):
    assert _vectorizar(7, base)[0] == (3, 0)
    assert _vectorizar(7, base) == ((0, 0), [])
    curso[7][0]["texto"] = "valor absoluto cambiado"
    del curso[7][2]
    r, enviados = _vectorizar(7, base)
    assert r == (1, 1) and len(enviados) == 1 and "cambiado" in enviados[0]
    assert set(base.guardados(7)) == {1, 2}


def test_no_mezcla_cursos(base, curso):
    _vectorizar(7, base), _vectorizar(8, base)
    ids = [i for i, _ in base.buscar(7, _vector("valor absoluto"), 10)]
    assert 9 not in ids and set(ids) == {1, 2, 3}
    curso[7].clear()
    _vectorizar(7, base)  # vaciar un curso no toca el otro
    assert set(base.guardados(8)) == {9}


def test_qdrant_guarda_solo_referencias(base, curso):
    _vectorizar(7, base)
    puntos, _ = base.cliente.scroll(base.coleccion, with_payload=True)
    assert all(set(p.payload) == {"course_id", "tipo", "hash"} for p in puntos)


def test_un_resultado_por_tema_y_parte_por_la_teoria(base, curso):
    _vectorizar(7, base)
    r = busqueda.buscar(7, "no entiendo valor absoluto", base=base, embeber=_vector)
    assert [(x["id"], x["orden"]) for x in r] == [(1, 18)]  # no el ejemplo (2), aunque se parezca más


def test_de_la_materia_solo_entrega_la_ubicacion(base, curso):
    _vectorizar(7, base)
    t = busqueda.texto(busqueda.buscar(7, "valor absoluto", base=base, embeber=_vector))
    assert "«Inecuaciones» (sección Unidad 1), pantalla 19 de 31: Distancia" in t
    assert "SECRETO" not in t


def test_la_informacion_del_curso_va_completa():
    t = busqueda.texto([_f(5, "Tiempos", "Unidad 3: 2 h 10 min", tipo="informacion")])
    assert "2 h 10 min" in t


def test_tema_e_informacion_del_curso_no_se_mezclan(base, curso):
    curso[7].append(_f(4, "Presentación", "valor absoluto y logaritmo", tipo="informacion", grupo="cm", paquete_id=2))
    _vectorizar(7, base)
    for b in (base, None):  # con vectores y por palabras
        assert 4 not in [x["id"] for x in busqueda.buscar(7, "valor absoluto", base=b, embeber=_vector)]
        assert [x["id"] for x in busqueda.buscar(7, "valor absoluto", "curso", base=b, embeber=_vector)] == [4]


def test_tema_ajeno_no_inventa(base, curso):
    _vectorizar(7, base)
    r = busqueda.buscar(7, "derivadas", base=base, embeber=_vector)
    assert r == [] and "No se encontró" in busqueda.texto(r)


def test_si_falla_la_base_vectorial_busca_por_palabras(curso):
    class Caida:
        def buscar(self, *_):
            raise ConnectionError
    r = busqueda.buscar(7, "¿dónde sale lo de logaritmos?", base=Caida(), embeber=_vector)
    assert [x["id"] for x in r] == [3]


def test_sin_consulta_no_busca():
    assert busqueda.buscar(7, "  ") == []


def test_preguntas_y_respuestas_quedan_fuera(monkeypatch):
    consultas = []
    monkeypatch.setattr(busqueda, "fetch_all", lambda sql, params: consultas.append((sql, params)) or [])
    busqueda.fragmentos_buscables(7)
    sql, params = consultas[0]
    assert "pregunta" not in params and "material_reservado" not in sql and params[0] == 7
