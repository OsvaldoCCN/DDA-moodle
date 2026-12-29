from datetime import datetime

from services.lad import construir_lad, parsear_suspend_data, resumen_texto

AHORA = datetime(2026, 12, 16, 12)


def test_parsear_suspend_data_tolera_basura():
    assert parsear_suspend_data("no json")["results"] == {}
    sd = parsear_suspend_data('{"key":"k","screenId":"cierre","results":{"q1":true}}')
    assert sd["key"] == "k" and sd["pantalla"] == "cierre" and sd["results"] == {"q1": True}


def test_construir_lad_basico():
    catalogo = [
        {"tipo": "quiz", "instancia_id": 19, "nombre": "Quiz A", "seccion_numero": 1, "seccion_nombre": "U1", "fecha_cierre": 0},
        {"tipo": "scorm", "instancia_id": 70, "nombre": "Guía 1", "seccion_numero": 1, "seccion_nombre": "U1", "fecha_cierre": 0},
        {"tipo": "scorm", "instancia_id": 72, "nombre": "Guía 2", "seccion_numero": 2, "seccion_nombre": "U2", "fecha_cierre": 0},
    ]
    quiz = [{"moodle_quizid": 19, "numero_intento": 1, "estado": "finished", "nota": 5.6, "nota_maxima": 7,
             "minutos_usados": 10, "fecha_registro": datetime(2026, 12, 15)}]
    scorm = [
        {"moodle_scormid": 70, "numero_intento": 1, "estado": "incomplete", "tiempo_invertido_segundos": 120,
         "puntaje": 0, "suspend_data": None, "fecha_registro": datetime(2026, 12, 1)},
        {"moodle_scormid": 70, "numero_intento": 2, "estado": "completed", "tiempo_invertido_segundos": 180,
         "puntaje": 80, "suspend_data": '{"results":{"a":true,"b":false}}', "fecha_registro": datetime(2026, 12, 14)},
    ]
    lad = construir_lad({"id": 3, "anon_id": "usr-x"}, 5, catalogo, [], quiz, scorm, 70.0, 60, min_semana=13)
    r = lad["resumen"]
    assert r["quizzes_completados"] == 1 and r["scorm_completados"] == 1
    assert r["progreso"] == 67  # 2 de 3 actividades
    assert r["tiempo_total_min"] == 5 + 10
    assert r["tiempo_semana_min"] == 13.0
    assert lad["scorm"][0]["aciertos"] == 1 and lad["scorm"][0]["total"] == 2
    unidades = {u["seccion_numero"]: u for u in lad["scorm_por_unidad"]}
    assert unidades[1]["completados"] == 1 and unidades[2]["pendientes"] == 1


def test_promedio_en_porcentaje_segun_maximo_de_cada_cuestionario():
    # 3/4 (75 %) y 8/10 (80 %): el promedio es 78 %, sin escala fija de notas
    catalogo = [{"tipo": "quiz", "instancia_id": i, "nombre": f"Q{i}", "seccion_numero": 1,
                 "seccion_nombre": "U1", "fecha_cierre": 0} for i in (1, 2)]
    quiz = [{"moodle_quizid": 1, "numero_intento": 1, "estado": "finished", "nota": 3, "nota_maxima": 4,
             "minutos_usados": 10, "fecha_registro": AHORA},
            {"moodle_quizid": 2, "numero_intento": 1, "estado": "finished", "nota": 8, "nota_maxima": 10,
             "minutos_usados": 10, "fecha_registro": AHORA}]
    lad = construir_lad({"id": 3, "anon_id": "usr-x"}, 5, catalogo, [], quiz, [], 70.0, 60)
    assert lad["resumen"]["promedio_quizzes_pct"] == 78
    texto = resumen_texto(lad)
    assert "78 %" in texto and "su meta de logro es 70 %" in texto


def test_resumen_sin_cuestionarios_no_informa_un_logro_de_cero():
    texto = resumen_texto(construir_lad({"id": 3, "anon_id": "usr-x"}, 5, [], [], [], [], 70.0, 60))
    assert "Aún no rinde cuestionarios; su meta de logro es 70 %" in texto


def test_avance_de_examen_guiado():
    sd = parsear_suspend_data('{"index":3,"reveals":{"a":2},"avance":{"vistos":4,"total":9}}')
    assert sd["avance"] == {"vistos": 4, "total": 9} and sd["results"] == {}
    assert parsear_suspend_data('{"avance":{"vistos":"x"}}')["avance"] is None
    assert parsear_suspend_data(None)["avance"] is None


def test_reintentar_un_scorm_completado_no_quita_el_avance():
    catalogo = [{"tipo": "scorm", "instancia_id": 71, "nombre": "Inecuaciones", "seccion_numero": 1, "seccion_nombre": "U1", "fecha_cierre": 0}]
    scorm = [
        {"moodle_scormid": 71, "numero_intento": n, "estado": estado, "tiempo_invertido_segundos": 60,
         "puntaje": 0, "suspend_data": None, "fecha_registro": datetime(2026, 12, 14 + n)}
        for n, estado in ((1, "completed"), (2, "incomplete"))
    ]
    lad = construir_lad({"id": 3, "anon_id": "usr-x"}, 6, catalogo, [], [], scorm, 70.0, 60)
    assert lad["resumen"]["scorm_completados"] == 1 and lad["resumen"]["progreso"] == 100
    assert lad["scorm_por_unidad"][0]["scorms"][0]["estado"] == "completado"
    assert [i["estado"] for i in lad["intentos_scorm"]] == ["completed", "incomplete"]  # siguen separados
