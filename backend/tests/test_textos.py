"""Textos del curso: división, exclusiones y convivencia con los SCORM."""
import pytest

from material import actualizar
from material.textos import Texto, desglosar_tiempos, dividir, leer_textos

SECCIONES = [{"modules": [
    {"id": 1, "modname": "label", "description": "<p>Total 13 h</p><p>Escribe a profe@uach.cl</p>"},
    {"id": 2, "modname": "page", "contents": [{"filename": "index.html", "fileurl": "http://m/p"}]}]}]


def test_lee_etiquetas_y_paginas_sin_correos():
    m = leer_textos(SECCIONES, [Texto(1, "Tiempos"), Texto(2, "Detalle", cortes=("Temas",))],
                    lambda url: "<p>Inicio</p><h3>Temas</h3><p>Límites</p>".encode())
    assert [(f.titulo, f.texto) for f in m.fragmentos] == [
        ("Tiempos", "Total 13 h\nEscribe a"), ("Detalle", "Inicio"), ("Detalle: Temas", "Límites")]
    assert {f.tipo for f in m.fragmentos} == {"informacion"} and m.formato == "textos"


def test_omite_lo_indicado_y_avisa_si_el_texto_cambio():
    t = Texto(1, "D", cortes=("Contenidos", "Evaluación"), omitir=("Contenidos",))
    assert dividir("a\nContenidos\nmal numerado\nEvaluación\nb", t) == [("D", "a"), ("D: Evaluación", "b")]
    with pytest.raises(ValueError):
        dividir("a\nTemario\nmal numerado", t)


def test_desglosa_los_tiempos_por_material():
    t = desglosar_tiempos("Unidad 3\n2 h 10 min\nA | B\nMateriales: 60 + 40 min · Formativas 4 a 5: 15 + 20 min\nFin")
    assert t == "Unidad 3\n2 h 10 min\n- A: SCORM 60 min, Formativa 4 15 min\n- B: SCORM 40 min, Formativa 5 20 min\nFin"
    assert "- C: SCORM 70 min, Formativa 1 15 min" in desglosar_tiempos("C\nMaterial: 70 min · Formativa 1: 15 min")
    with pytest.raises(ValueError):
        desglosar_tiempos("A\nMateriales: 60 + 40 min · Formativas 4 a 5: 15 + 15 min")


def test_actividad_inexistente_es_un_error():
    with pytest.raises(ValueError):
        leer_textos(SECCIONES, [Texto(99, "X")], lambda url: b"")


class _Cursor:
    """Curso con un SCORM retirado de Moodle (5) y los textos (0)."""

    def __init__(self):
        self.borrados = []

    def execute(self, sql, params=()):
        if sql.startswith("DELETE FROM material_paquetes"):
            self.borrados.append(params[0])

    def fetchall(self):
        return [{"id": 50, "moodle_scormid": 5, "sha1": "a"}, {"id": 10, "moodle_scormid": 0, "sha1": "t"},
                {"id": 60, "moodle_scormid": 6, "sha1": "b"}]

    def close(self):
        pass


def test_actualizar_no_retira_los_textos(monkeypatch):
    cur = _Cursor()
    con = type("C", (), {"cursor": lambda s, dictionary: cur, "commit": lambda s: None, "rollback": lambda s: None,
                         "close": lambda s: None})()
    monkeypatch.setattr(actualizar, "conexion_directa", lambda: con)
    monkeypatch.setattr(actualizar, "TEXTOS", {})
    monkeypatch.setattr(actualizar, "call_moodle_api",
                        lambda f, **k: {"scorms": [{"id": 6, "name": "S", "sha1hash": "b"}]})
    assert actualizar.actualizar_curso(7) == 0
    assert cur.borrados == [50]
