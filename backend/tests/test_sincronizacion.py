import threading
from datetime import date, datetime

import pytest

from services import actualizacion as act
from sync import comun
from sync.moodle_client import MoodleNoDisponible, consultar, plazo
from sync.servicio import toca_completa


@pytest.fixture(autouse=True)
def _limpio():
    comun._memoria.clear()
    act._ultimas.clear()


def test_solo_se_consulta_a_quien_entro():
    assert comun.hay_novedades(None, 1000)          # Moodle no lo informa
    assert not comun.hay_novedades(0, None)         # nunca entró
    assert comun.hay_novedades(5000, None)          # primera vez
    assert comun.hay_novedades(5000, 5100)          # dentro del margen
    assert not comun.hay_novedades(5000, 5000 + comun.MARGEN_ACCESO_S)


class Cursor:
    def __init__(self, ultimo=None):
        self.ultimo, self.guardados = ultimo, []

    def execute(self, sql, params=()):
        self.sql = sql
        if "INSERT INTO historico_scorm" in sql:
            self.guardados.append(params[3])

    def fetchone(self):
        return {"ultimo": self.ultimo} if "MAX(" in self.sql else None


def _moodle(monkeypatch, intentos):
    pedidas = []

    def falso(funcion, **kw):
        pedidas.append((funcion, kw.get("scoid"), kw.get("attempt")))
        if funcion == "mod_scorm_get_scorm_scoes":
            return {"scoes": [{"id": 1, "launch": ""}, {"id": 2, "launch": "index.html"}]}
        hay = kw["attempt"] <= intentos
        return {"data": {"tracks": [{"element": "cmi.core.lesson_status", "value": "completed"}] if hay else []}}
    monkeypatch.setattr(comun, "consultar", falso)
    return pedidas


def test_estructura_una_vez_y_solo_partes_que_se_abren(monkeypatch):
    pedidas = _moodle(monkeypatch, intentos=0)
    for estudiante in range(5):
        comun.sincronizar_tracking_scorm(Cursor(), 900 + estudiante, estudiante, 7, 50)
    assert len(pedidas) == 1 + 5 and {p[1] for p in pedidas[1:]} == {2}


def test_parte_del_ultimo_intento_guardado(monkeypatch):
    pedidas = _moodle(monkeypatch, intentos=4)
    cur = Cursor(ultimo=3)
    comun.sincronizar_tracking_scorm(cur, 900, 1, 7, 50, completo=False)
    assert [p[2] for p in pedidas[1:]] == [3, 4, 5] and cur.guardados == [3, 4]


def test_moodle_caido_no_es_lo_mismo_que_sin_datos(monkeypatch):
    def caido(*_, **__):
        raise MoodleNoDisponible("x")
    monkeypatch.setattr(comun, "consultar", caido)
    with pytest.raises(MoodleNoDisponible):
        comun.sincronizar_tracking_scorm(Cursor(), 900, 1, 7, 50)


def test_plazo_total():
    with pytest.raises(MoodleNoDisponible), plazo(0):
        consultar("core_webservice_get_site_info")


def test_revision_completa_una_vez_por_noche():
    ayer, hoy = date(2027, 1, 5), date(2027, 1, 6)
    assert not toca_completa(datetime(2027, 1, 6, 2, 50), ayer)
    assert toca_completa(datetime(2027, 1, 6, 3, 10), ayer)
    assert not toca_completa(datetime(2027, 1, 6, 15, 0), hoy)


CATALOGO = [{"tipo": "scorm", "instancia_id": 1, "nombre": "Función Inversa"},
            {"tipo": "scorm", "instancia_id": 2, "nombre": "Límites y Continuidad"},
            {"tipo": "scorm", "instancia_id": 3, "nombre": "Límites laterales"},
            {"tipo": "quiz", "instancia_id": 1, "nombre": "Formativa 1"},
            {"tipo": "quiz", "instancia_id": 2, "nombre": "Formativa 12"}]


def test_plurales_y_guia_no_confunden():
    catalogo = [{"tipo": "scorm", "instancia_id": 1, "nombre": "Función Logaritmo"},
                {"tipo": "scorm", "instancia_id": 2, "nombre": "Inecuaciones"}]
    assert act.elegir_actividad("logaritmos", catalogo)["instancia_id"] == 1
    assert act.elegir_actividad("guía de inecuaciones", catalogo)["instancia_id"] == 2


def test_actividad_que_no_esta_en_el_curso():
    r = act.sin_coincidencia("SCORM de integrales", CATALOGO)
    assert r["no_encontrada"] == "SCORM de integrales" and len(r["disponibles"]) == 3  # solo los SCORM
    assert len(act.sin_coincidencia("integrales", CATALOGO)["disponibles"]) == len(CATALOGO)
    assert not any(act.sin_coincidencia(n, CATALOGO) for n in ("", "SCORM", "otro SCORM nuevo", CATALOGO[0]["nombre"]))
    base = {"actividad": None, "cambios": [], **r}
    for estado in (act.ACTUALIZADO, act.RECIENTE, act.NO_DISPONIBLE):
        t = act.texto({**base, "estado": estado})
        assert "no encuentras esa actividad" in t and "sugiérele abrirlo" not in t
        assert ("ANTERIORES" in t) == (estado == act.NO_DISPONIBLE)
    nuevo = {"tipo": "scorm", "nombre": "Inecuaciones", "intento": 1, "estado": "completed", "minutos": 5}
    assert "Novedades: «Inecuaciones»" in act.texto({**base, "estado": act.ACTUALIZADO, "cambios": [nuevo]})


def test_elegir_actividad_solo_sin_dudas():
    elegir = lambda n: (act.elegir_actividad(n, CATALOGO) or {}).get("nombre")
    assert elegir("el SCORM de funcion inversa") == "Función Inversa"
    assert elegir("formativa 1") == "Formativa 1"
    assert elegir("límites") is None and elegir("") is None and elegir("derivadas") is None


def test_comparar_solo_lo_que_cambio():
    antes = {("scorm", 1, 1): ("incomplete", 5, None), ("quiz", 1, 1): ("finished", 9, 6)}
    despues = {**antes, ("scorm", 1, 1): ("completed", 12, None), ("scorm", 1, 2): ("incomplete", 1, None)}
    r = act.comparar(antes, despues, {("scorm", 1): "Función Inversa"})
    assert [(c["intento"], c["nuevo"], c["estado"]) for c in r] == [(1, False, "completed"), (2, True, "incomplete")]


@pytest.fixture
def servicio(monkeypatch):
    llamadas = []
    monkeypatch.setattr(act, "fetch_all", lambda sql, p: CATALOGO if "actividades_curso" in sql
                        else [{"id": 1, "moodle_userid": 900, "sincronizado_ts": None}])
    monkeypatch.setattr(act.uso, "registrar", lambda *a, **k: True)
    monkeypatch.setattr(act, "_traer", lambda *a: llamadas.append(a[3]) or [])
    return llamadas


def test_espera_entre_actualizaciones(servicio):
    assert act.actualizar(1, 7)["estado"] == act.ACTUALIZADO
    assert act.actualizar(1, 7)["estado"] == act.RECIENTE
    assert act.actualizar(1, 7, "función inversa")["actividad"] == "Función Inversa"  # nombrarla permite revisar esa
    assert len(servicio) == 2


def test_un_fallo_no_se_presenta_como_reciente(servicio, monkeypatch):
    def falla(*_):
        raise MoodleNoDisponible("x")
    monkeypatch.setattr(act, "_traer", falla)
    assert [act.actualizar(1, 7)["estado"] for _ in range(2)] == [act.NO_DISPONIBLE] * 2


def test_tope_de_estudiantes_a_la_vez(servicio, monkeypatch):
    monkeypatch.setattr(act, "_turnos", threading.BoundedSemaphore(1))
    act._turnos.acquire()
    monkeypatch.setattr(act._turnos, "acquire", lambda timeout: False)
    assert act.actualizar(1, 7)["estado"] == act.NO_DISPONIBLE and not servicio


def test_nombre_del_curso_con_las_funciones_habilitadas(monkeypatch):
    def falso(funcion, **kw):
        assert funcion == "core_enrol_get_users_courses"
        return [{"id": 7, "fullname": "Remedial"}] if kw["userid"] == 902 else []
    monkeypatch.setattr(comun, "call_moodle_api", falso)
    assert comun.nombre_del_curso(7, [{"id": 901}, {"id": 902}])["fullname"] == "Remedial"
    assert comun.nombre_del_curso(8, []) == {}


def test_solo_se_usan_funciones_habilitadas_por_ti():
    """Lista que TI activó en el token el 29-12-2026."""
    import re
    from pathlib import Path
    from scripts.verificar_entorno import FUNCIONES
    habilitadas = {
        "core_webservice_get_site_info", "core_enrol_get_users_courses", "core_course_get_contents",
        "mod_scorm_get_scorms_by_courses", "mod_scorm_get_scorm_scoes", "mod_scorm_get_scorm_attempt_count",
        "mod_scorm_get_scorm_sco_tracks", "mod_scorm_get_scorm_access_information",
        "core_completion_get_activities_completion_status", "core_completion_get_course_completion_status",
        "mod_quiz_get_quizzes_by_courses", "mod_quiz_get_user_attempts", "mod_assign_get_assignments",
        "mod_scorm_get_scorm_user_data", "core_enrol_get_enrolled_users"}
    raiz = Path(__file__).resolve().parent.parent
    usadas = {f for d in ("sync", "material", "services", "agent", "api") for p in (raiz / d).rglob("*.py")
              for f in re.findall(r"""(?:consultar|call_moodle_api)\(\s*["']([a-z_]+)""", p.read_text(encoding="utf-8"))}
    assert usadas and usadas <= habilitadas
    assert set(FUNCIONES) == usadas
