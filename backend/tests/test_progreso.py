from datetime import date, datetime, timedelta

from services.progreso import (
    actividad_por_dia,
    calcular_rachas,
    calendario,
    comparar_con_cohorte,
    inicio_semana,
    nivel_intensidad,
    resumen_semanal,
    secciones_completadas,
)

HOY = date(2026, 12, 16)  # miércoles
LUNES = inicio_semana(HOY)


def test_inicio_semana_es_lunes():
    assert LUNES == date(2026, 12, 14)
    assert inicio_semana(date(2026, 12, 20)) == LUNES  # domingo


def dias(*textos):
    return {date.fromisoformat(f"2026-12-{t}") for t in textos}


def test_racha_incluye_hoy():
    r = calcular_rachas(dias("14", "15", "16"), HOY)
    assert r["actual"] == 3 and r["hoy_activo"] and not r["en_riesgo"]


def test_racha_viva_pero_en_riesgo_si_hoy_no_hay_actividad():
    r = calcular_rachas(dias("14", "15"), HOY)
    assert r["actual"] == 2 and r["en_riesgo"]


def test_un_dia_habil_sin_actividad_corta_la_racha():
    r = calcular_rachas(dias("09", "10", "11", "14"), HOY)  # faltó el martes 15
    assert r["actual"] == 0 and r["maxima"] == 4 and not r["en_riesgo"]


def test_fin_de_semana_no_corta_pero_suma():
    assert calcular_rachas(dias("11", "14"), date(2026, 12, 14))["actual"] == 2       # viernes y lunes
    assert calcular_rachas(dias("11", "12", "14"), date(2026, 12, 14))["actual"] == 3  # además el sábado
    r = calcular_rachas(dias("11"), date(2026, 12, 13))  # domingo sin actividad
    assert r["actual"] == 1 and r["dia_libre"] and not r["en_riesgo"]
    assert calcular_rachas(dias("11"), date(2026, 12, 14))["en_riesgo"]  # el lunes sí cuenta


def test_racha_vacia():
    assert calcular_rachas(set(), HOY) == {"actual": 0, "maxima": 0, "hoy_activo": False, "dia_libre": False,
                                           "en_riesgo": False, "dias_activos_total": 0}


def test_niveles_intensidad():
    assert nivel_intensidad(0, 0) == 0
    assert nivel_intensidad(1, 0) == 1
    assert nivel_intensidad(1, 15) == 2
    assert nivel_intensidad(1, 45) == 3
    assert nivel_intensidad(3, 90) == 4


def test_actividad_y_calendario():
    eventos = [
        {"fecha": datetime(2026, 12, 15, 10), "minutos": 20},
        {"fecha": datetime(2026, 12, 15, 18), "minutos": 15},
        {"fecha": None, "minutos": 99},
    ]
    dias = actividad_por_dia(eventos)
    assert dias[date(2026, 12, 15)] == {"intentos": 2, "minutos": 35.0}
    cal = calendario(dias, HOY)
    # Mes anterior (nov 2026) a mes siguiente (ene 2027), en semanas completas
    assert cal[0]["fecha"] == "2026-10-26" and date.fromisoformat(cal[0]["fecha"]).weekday() == 0
    assert cal[-1]["fecha"] == "2027-01-31" and len(cal) % 7 == 0
    assert next(c for c in cal if c["fecha"] == HOY.isoformat())["futuro"] is False
    assert next(c for c in cal if c["fecha"] == "2027-01-01")["futuro"] is True
    dia = next(c for c in cal if c["fecha"] == "2026-12-15")
    assert dia["nivel"] == 3


def test_resumen_semanal():
    dias = {date(2026, 12, 15): {"intentos": 2, "minutos": 30.0}, date(2026, 12, 8): {"intentos": 1, "minutos": 10.0},
            date(2026, 12, 11): {"intentos": 1, "minutos": 50.0}}  # viernes: aún no se compara con él
    r = resumen_semanal(dias, HOY, meta_minutos=60)
    assert r["actual"]["minutos"] == 30.0 and r["anterior"]["minutos"] == 60.0
    assert r["anterior_a_la_fecha"]["minutos"] == 10.0
    assert r["variacion_minutos"] == 20.0 and r["avance_meta_pct"] == 50
    assert len(r["historial"]) == 8 and r["historial"][-1]["inicio"] == LUNES.isoformat()


def test_secciones_completadas():
    catalogo = [
        {"tipo": "scorm", "instancia_id": 1, "seccion_numero": 1, "seccion_nombre": None},
        {"tipo": "quiz", "instancia_id": 9, "seccion_numero": 1, "seccion_nombre": None},
        {"tipo": "scorm", "instancia_id": 2, "seccion_numero": 2, "seccion_nombre": None},
    ]
    secciones = [{"seccion_numero": 1, "nombre": "Derivadas"}, {"seccion_numero": 2, "nombre": "Cadena"}]
    r = secciones_completadas(catalogo, secciones, {1: datetime(2026, 12, 1)}, {9: datetime(2026, 12, 3)})
    assert r["total"] == 2 and r["completadas"] == 1
    s1, s2 = r["secciones"]
    assert s1["nombre"] == "Derivadas" and s1["completada"] and s1["fecha_completada"] == "2026-12-03"
    assert not s2["completada"] and s2["porcentaje"] == 0


def test_cohorte_oculta_si_es_pequena():
    r = comparar_con_cohorte({"progreso": 50}, [{"progreso": 10}, {"progreso": 20}], minimo=5)
    assert r == {"disponible": False, "minimo": 5, "motivo": "cohorte_pequena"}


def test_cohorte_solo_agregados():
    otros = [{"progreso": p, "activo_semana": a} for p, a in [(20, True), (40, False), (40, True), (60, False)]]
    r = comparar_con_cohorte({"progreso": 48}, otros, minimo=5)
    assert r["disponible"] and r["n_estudiantes"] == 5
    assert r["promedio_companeros"] == 40.0
    assert r["diferencia_puntos"] == 8.0
    assert r["pct_companeros_activos_semana"] == 50
    # Nunca expone valores individuales
    assert not any(isinstance(v, list) for v in r.values())
