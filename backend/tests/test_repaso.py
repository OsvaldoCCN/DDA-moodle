"""De los errores en los SCORM a las pantallas que conviene repasar."""
from services.repaso import errores_vigentes, que_repasar, texto


def _p(orden, tipo, grupo, clave=None):
    return {"clave": clave or f"p{orden}", "orden": orden, "tipo": tipo, "grupo_id": grupo,
            "grupo_titulo": grupo.upper(), "titulo": f"Título {orden}"}


MATERIAL = [
    _p(0, "introduccion", "ini"),
    _p(1, "teoria", "a"), _p(2, "ejemplo", "a"),
    _p(3, "pregunta", "check-1", "q1"), _p(3, "pregunta", "check-1", "q2"),   # grupo propio, sin teoría
    _p(4, "ejemplo", "a"),
    _p(5, "pregunta", "a", "q3"),
    _p(6, "pregunta", "a", "q4"),                                             # seguida de otra del mismo tema
    _p(7, "pregunta", "repaso", "q5"),                                        # repaso final
    _p(8, "cierre", "fin"),
]


def _ordenes(clave):
    return [f["orden"] for f in que_repasar(clave, MATERIAL)]


def test_apunta_al_contenido_anterior_aunque_el_grupo_no_coincida():
    assert _ordenes("q1") == _ordenes("q2") == [1, 2]


def test_si_solo_hay_ejemplos_agrega_la_teoria_del_tema():
    assert _ordenes("q3") == [1, 4]
    assert _ordenes("q4") == [1, 4]


def test_sin_pantalla_propia_no_inventa():
    assert _ordenes("q5") == []
    assert _ordenes("no-existe") == []


def _intento(n, results, scorm=7):
    return {"scorm_id": scorm, "nombre": "Límites", "seccion": "Unidad", "intento": n,
            "results": results, "fecha": f"2026-12-0{n}"}


def test_vale_el_ultimo_resultado_de_cada_pregunta():
    r = errores_vigentes([_intento(2, {"q1": True, "q2": False}), _intento(1, {"q1": False, "q2": False, "q3": False})],
                         {7: MATERIAL})
    assert [(e["clave"], e["numero"], e["veces"]) for e in r[0]["errores"]] == [("q2", 2, 2), ("q3", 3, 1)]
    assert (r[0]["respondidas"], r[0]["superadas"]) == (3, 1)


def test_texto_usa_el_numero_que_ve_el_estudiante():
    t = texto(errores_vigentes([_intento(1, {"q1": False, "q2": False, "q5": False})], {7: MATERIAL}))
    assert "Pregunta 1, Pregunta 2. Empezar por la pantalla 2 de 9, tema \"A\": Título 1" in t
    assert "si aún tiene dudas: pantallas 3" in t
    assert "Pregunta 3: sin pantalla específica" in t


def test_sin_respuestas_sin_errores_y_sin_material():
    assert "aún no ha respondido" in texto(errores_vigentes([_intento(1, {})], {}))
    assert "No tiene errores pendientes" in texto(errores_vigentes([_intento(1, {"q1": True})], {7: MATERIAL}))
    assert "sin pantalla específica" in texto(errores_vigentes([_intento(1, {"q1": False})], {}))
