"""Qué hace el tutor cuando la red falla (sin red ni costo)."""
import time
from typing import TypedDict

import httpx
import pytest
from openai import APIConnectionError, AuthenticationError

from agent import llm


class Modelo:
    def __init__(self, fallas=0, error=None):
        self.fallas, self.error, self.esperas = fallas, error, []

    def invoke(self, mensajes, timeout=None):
        self.esperas.append(timeout)
        if len(self.esperas) <= self.fallas:
            raise self.error or APIConnectionError(request=httpx.Request("POST", "http://x"))
        return "ok"


@pytest.fixture
def reloj(monkeypatch):
    """Tiempo simulado: cada pausa avanza el reloj."""
    ahora = [1000.0]
    monkeypatch.setattr(llm.time, "monotonic", lambda: ahora[0])
    monkeypatch.setattr(llm.time, "sleep", lambda s: ahora.__setitem__(0, ahora[0] + max(s, 0.01)))
    return ahora


def test_un_corte_breve_no_se_nota(reloj):
    m = Modelo(fallas=2)
    assert llm.invocar(m, []) == "ok" and len(m.esperas) == 3


def test_se_rinde_al_cumplirse_el_plazo_comun(reloj):
    with llm.plazo(20):
        with pytest.raises(llm.SinTiempo):
            llm.invocar(Modelo(fallas=9999), [])
        assert reloj[0] == pytest.approx(1020, abs=0.1)
        siguiente = Modelo()  # al agotarse, la llamada que sigue ni se intenta
        with pytest.raises(llm.SinTiempo):
            llm.invocar(siguiente, [])
        assert siguiente.esperas == []


def test_un_paso_opcional_deja_tiempo_a_los_demas(reloj):
    with llm.plazo(40):
        with pytest.raises(llm.SinTiempo):
            llm.invocar(Modelo(fallas=9999), [], maximo_s=12)
        m = Modelo()
        assert llm.invocar(m, []) == "ok" and m.esperas[0].connect == llm.CONECTAR_S


def test_un_error_que_no_es_de_red_no_se_reintenta(reloj):
    r = httpx.Response(401, request=httpx.Request("POST", "http://x"))
    m = Modelo(fallas=9, error=AuthenticationError("clave", response=r, body=None))
    with pytest.raises(AuthenticationError):
        llm.invocar(m, [])
    assert len(m.esperas) == 1


def test_el_plazo_llega_a_las_ramas_paralelas_del_grafo():
    from langgraph.graph import END, START, StateGraph
    vistos = []
    g = StateGraph(TypedDict("Estado", {"x": int}))
    for n in ("a", "b"):
        g.add_node(n, lambda s: vistos.append(llm._limite.get()))
        g.add_edge(START, n)
        g.add_edge(n, END)
    with llm.plazo(30):
        g.compile().invoke({"x": 1})
    assert len(vistos) == 2 and all(v and v > time.monotonic() for v in vistos)
