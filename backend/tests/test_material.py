"""Lectura del material de los SCORM: literales de JavaScript, texto y separación de respuestas."""
import hashlib
import io
import zipfile

import pytest

from material import actualizar
from material.js_literal import LiteralInvalido, leer_asignacion
from material.lector import a_texto, leer

LECCION = r"""/* nota */
window.OEV_CONTENT = { title: 'Límites', "screens": [
  {id:"t1", groupId:"g", groupTitle:"Conceptos", title:"Idea", type:"theory",
   body: String.raw`<p>Si <span data-tex="x&lt;\frac{1}{2}"></span>, sigue.</p><img src="a.png" alt="Una recta">`},
  {id:"c1", groupId:"g2", groupTitle:"Practica", title:"Ejercicios", type:"check", questions:[
    {id:"q-1", prompt:"¿Cuánto?", choices:[{id:"0", html:"uno"},{id:"1", html:"dos"}], correctId:"1",
     hint:"PISTA", explanation:"EXPLICA"}]}, // coma final
]};"""

EXAMEN = """window.EXAM_STEPS = [
 {"section":"exam","title":"Problema 1","question":"","body":"<p>Enunciado</p>","formulas":[],"insight":""},
 {"section":"a","mode":"plan","title":"(a) Dominio","question":"Halle A","reading":"<p>Leer</p>",
  "approach":"<p>SECRETO1</p>","approachFormulas":["SECRETO2"],"approachInsight":""},
 {"section":"a","mode":"solve","title":"(a) Dominio","steps":[
  {"kind":"step","heading":"Paso 1","subtitle":"Plantear","question":"SECRETO3","body":"SECRETO4","formulas":["SECRETO5"],"insight":""},
  {"kind":"conclusion","heading":"Conclusión","subtitle":"SECRETO6","question":"","body":"","formulas":[],"insight":""}]},
 {"section":"end","title":"Resumen","question":"","body":"SECRETO7","formulas":[],"insight":""}];"""


def test_literal_admite_la_sintaxis_de_los_paquetes():
    js = "window.X = {a: 'it\\'s', \"b\": [1, -2.5, true, null,], c: `dos\nlíneas`, d: String.raw`\\frac\\n`, e: \"\\u00f1\"};"
    assert leer_asignacion(js, "X") == {
        "a": "it's", "b": [1, -2.5, True, None], "c": "dos\nlíneas", "d": "\\frac\\n", "e": "ñ"}
    assert leer_asignacion(js, "Y") is None


@pytest.mark.parametrize("js", ["window.X = {a: f()};", "window.X = `${a}`;", "window.X = {a: 1", "window.X = 'abc"])
def test_literal_rechaza_codigo_o_texto_incompleto(js):
    with pytest.raises(LiteralInvalido):
        leer_asignacion(js, "X")


def test_texto_conserva_formulas_imagenes_y_tablas():
    html = '<p>Sea <span data-tex="x&lt;1">x</span>.</p><table><tr><th>A</th><th>B</th></tr></table><button>Ver</button>'
    assert a_texto(html) == "Sea $x<1$.\nA | B"
    assert a_texto('<img src="x" alt="Una recta">') == "[Imagen: Una recta]"


def test_leccion_separa_la_respuesta_de_la_pregunta():
    m = leer(LECCION)
    teoria, pregunta = m.fragmentos
    assert (m.formato, m.titulo) == ("leccion", "Límites")
    assert teoria.texto == "Si $x<\\frac{1}{2}$, sigue.\n[Imagen: Una recta]"
    assert (pregunta.clave, pregunta.tipo, pregunta.orden) == ("q-1", "pregunta", 1)
    assert pregunta.texto == "¿Cuánto?\n- uno\n- dos"
    assert pregunta.reserva == {"correcta": "dos", "pista": "PISTA", "desarrollo": "EXPLICA"}


def test_examen_no_deja_soluciones_en_el_texto():
    m = leer(EXAMEN)
    assert [f.clave for f in m.fragmentos] == ["exam", "apartado-a", "end"]
    visible = " ".join(f.titulo + f.texto for f in m.fragmentos)
    reservado = " ".join(v for f in m.fragmentos for v in f.reserva.values())
    assert "SECRETO" not in visible
    assert all(f"SECRETO{i}" in reservado for i in range(1, 8))
    assert "Pasos: Plantear" in m.fragmentos[1].texto


def test_formato_desconocido_es_un_error_claro():
    with pytest.raises(ValueError):
        leer("window.OTRA = {};")
    with pytest.raises(ValueError):
        leer('window.OEV_CONTENT = {title:"x", screens:[{id:"a", type:"video"}]};')


def _zip(contenido):
    b = io.BytesIO()
    with zipfile.ZipFile(b, "w") as z:
        z.writestr("content.js", contenido)
    return b.getvalue()


class _Respuesta:
    def __init__(self, contenido, codigo=200):
        self.content, self.status_code = contenido, codigo


def _preparar(monkeypatch, tmp_path, respuesta):
    llamadas = []
    monkeypatch.setattr(actualizar, "DESCARGAS", tmp_path)
    monkeypatch.setattr(actualizar, "settings", type("S", (), {"moodle_url": "http://m.test", "moodle_token": "tk"}))
    monkeypatch.setattr(actualizar.requests, "post", lambda url, **k: llamadas.append((url, k)) or respuesta)
    return llamadas


def test_descarga_una_vez_y_sin_token_en_la_direccion(monkeypatch, tmp_path):
    datos = _zip(LECCION)
    llamadas = _preparar(monkeypatch, tmp_path, _Respuesta(datos))
    scorm = {"id": 7, "packageurl": "http://m.test/p.zip", "sha1hash": hashlib.sha1(datos).hexdigest()}
    assert actualizar.descargar(scorm, 6) == actualizar.descargar(scorm, 6) == datos
    assert len(llamadas) == 1 and "tk" not in llamadas[0][0]
    assert len(actualizar.leer_paquete(datos).fragmentos) == 2


def test_no_envia_el_token_a_otro_servidor(monkeypatch, tmp_path):
    llamadas = _preparar(monkeypatch, tmp_path, _Respuesta(b"PK"))
    with pytest.raises(ValueError):
        actualizar.descargar({"id": 7, "packageurl": "http://otro.test/p.zip"}, 6)
    assert not llamadas


def test_rechaza_descarga_alterada(monkeypatch, tmp_path):
    _preparar(monkeypatch, tmp_path, _Respuesta(b"PKxx"))
    with pytest.raises(ValueError):
        actualizar.descargar({"id": 7, "packageurl": "http://m.test/p.zip", "sha1hash": "0" * 40}, 6)
    assert not list(tmp_path.rglob("*.zip"))
