import zipfile

import pytest

from scripts.adaptar_scorm import NoAdaptable, adaptar_js, adaptar_zip

LECCION = """(() => {
  const data = window.OEV_CONTENT;
  function findAPI(win) {
  }
  function save() {
      set('cmi.core.lesson_location',state.screenId);
      set('cmi.suspend_data',compactState());
  }
  function finish(){
      if(!set('cmi.core.lesson_status','completed'))throw new Error('No se pudo registrar completed.');
  }
})();
"""
EXAMEN = """(() => {
  const data = window.EXAM_STEPS;
  function findAPI(win) {
  }
  function save() {
    const payload=JSON.stringify(state);
        api.LMSSetValue("cmi.core.lesson_location",String(state.index+1));
  }
})();
"""


def test_leccion_reporta_resultados_y_tiempo():
    js = adaptar_js(LECCION)
    assert js.index("state.results={}") < js.index("compactState()") < js.index("cmi.core.session_time")
    assert js.count("cmi.core.session_time") == 2  # al guardar y al finalizar


def test_examen_reporta_avance_y_tiempo():
    js = adaptar_js(EXAMEN)
    assert js.index("state.avance=") < js.index("JSON.stringify(state)") < js.index("cmi.core.session_time")


def test_conserva_saltos_de_linea_windows():
    js = adaptar_js(LECCION.replace("\n", "\r\n"))
    assert js.count("\n") == js.count("\r\n")


@pytest.mark.parametrize("js", [
    adaptar_js(LECCION),                                      # ya adaptado
    LECCION.replace("compactState()", "otro()"),              # sin punto de inserción
    LECCION.replace("OEV_CONTENT", "OTRO"),                   # motor desconocido
])
def test_no_adapta_si_no_es_seguro(js):
    with pytest.raises(NoAdaptable):
        adaptar_js(js)


def test_zip_solo_cambia_app_js(tmp_path):
    origen, destino = tmp_path / "a.zip", tmp_path / "out" / "a.zip"
    with zipfile.ZipFile(origen, "w") as z:
        for nombre, texto in {"imsmanifest.xml": "<m/>", "content.js": "x", "app.js": LECCION}.items():
            z.writestr(nombre, texto)
    assert adaptar_zip(origen, destino) == "leccion"
    with zipfile.ZipFile(origen) as a, zipfile.ZipFile(destino) as b:
        assert a.namelist() == b.namelist()
        assert [n for n in a.namelist() if a.read(n) != b.read(n)] == ["app.js"]
