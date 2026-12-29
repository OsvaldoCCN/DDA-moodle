"""Actividad por día: lo avanzado entre dos sincronizaciones se anota en el día en que ocurrió."""
from datetime import date, datetime

from sync.comun import repartir_actividad
from sync.moodle_parser import MoodleSRLParser

LUN, MAR = datetime(2027, 1, 4, 20), datetime(2027, 1, 5, 9)


def test_intento_nuevo_del_mismo_dia():
    assert repartir_actividad(None, 300, LUN, LUN) == [(date(2027, 1, 4), 300)]


def test_intento_nuevo_que_empezo_otro_dia_deja_ese_dia_sin_minutos():
    assert repartir_actividad(None, 300, LUN, MAR) == [(date(2027, 1, 4), 0), (date(2027, 1, 5), 300)]


def test_solo_suma_lo_nuevo_en_el_dia_del_ultimo_avance():
    assert repartir_actividad({"segundos": 300, "ultima": LUN}, 420, LUN, MAR) == [(date(2027, 1, 5), 120)]


def test_sin_cambios_no_anota_nada():
    assert repartir_actividad({"segundos": 300, "ultima": LUN}, 300, LUN, LUN) == []


def test_actividad_sin_tiempo_nuevo_marca_el_dia():
    assert repartir_actividad({"segundos": 300, "ultima": LUN}, 300, LUN, MAR) == [(date(2027, 1, 5), 0)]


def test_un_tiempo_menor_no_resta():
    assert repartir_actividad({"segundos": 300, "ultima": LUN}, 100, LUN, MAR) == [(date(2027, 1, 5), 0)]


def test_parser_lee_la_ultima_modificacion_y_no_el_inicio():
    # Formato real de mod_scorm_get_scorm_sco_tracks: solo pares element/value
    tracks = [("status", "completed"), ("total_time", "00:01:58.00"), ("session_time", "00:00:00"),
              ("timemodified", 1798514810), ("cmi.core.lesson_status", "completed"),
              ("cmi.core.total_time", "00:01:58.00"), ("x.start.time", "1798514691")]
    d = MoodleSRLParser.limpiar_tracking_scorm(
        {"data": {"tracks": [{"element": e, "value": v} for e, v in tracks]}})
    assert d["fecha_actividad"] == 1798514810 and d["fecha_inicio"] == 1798514691
    assert d["tiempo_segundos"] == 118 and d["estado"] == "completed"
