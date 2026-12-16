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


def semanas(*atras):
    return {LUNES - timedelta(weeks=k) for k in atras}


def test_inicio_semana_es_lunes():
    assert LUNES == date(2026, 12, 14)
    assert inicio_semana(date(2026, 12, 20)) == LUNES  # domingo


def test_racha_incluye_semana_actual():
    r = calcular_rachas(semanas(0, 1, 2), HOY)
    assert r["actual"] == 3 and r["semana_actual_activa"] and not r["en_riesgo"]


def test_racha_viva_pero_en_riesgo_si_semana_actual_vacia():
    r = calcular_rachas(semanas(1, 2), HOY)
    assert r["actual"] == 2 and r["en_riesgo"]


def test_racha_rota():
    r = calcular_rachas(semanas(2, 3, 4, 5), HOY)
    assert r["actual"] == 0 and r["maxima"] == 4 and not r["en_riesgo"]


def test_racha_vacia():
    r = calcular_rachas(set(), HOY)
    assert r == {"actual": 0, "maxima": 0, "semana_actual_activa": False, "en_riesgo": False, "semanas_activas_total": 0}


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
    dias = {date(2026, 12, 15): {"intentos": 2, "minutos": 30.0}, date(2026, 12, 8): {"intentos": 1, "minutos": 10.0}}
    r = resumen_semanal(dias, HOY, meta_minutos=60)
    assert r["actual"]["minutos"] == 30.0 and r["anterior"]["minutos"] == 10.0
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
    assert r["diferencia_relativa_pct"] == 20  # "vas un 20% más avanzado"
    assert r["diferencia_puntos"] == 8.0
    assert r["pct_companeros_activos_semana"] == 50
    # Nunca expone valores individuales
    assert not any(isinstance(v, list) for v in r.values())
