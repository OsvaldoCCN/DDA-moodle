from agent.verificador import numeros, verificar

DATOS = ["Esta semana: 1 h 1 min de una meta de 2 h 0 min (51 %), 2 días activos, 4 intentos.\n"
         "Comparación anónima: su avance es 82 % y el promedio de sus compañeros 30.12 %.\n"
         "Q1: cierra el 2026-12-18 14:00 (en 2 días)"]
CONTEXTO = ["¿Cómo voy esta semana?", "", "2026-12-16"]


def test_numeros():
    assert numeros("Llevas 1 h 1 min, el 51 % y 30,10 de 2026-12-18.") == {"1", "51", "30.1", "2026-12-18"}


def test_respuesta_respaldada_pasa():
    r = "Esta semana llevas 1 h 1 min, el 51 % de tu meta de 2 h, en 2 días activos. ¿Qué te ayudó?"
    assert verificar(r, DATOS, CONTEXTO) == []


def test_redondeos_y_fechas():
    r = "Tu avance es 82 % y el promedio del curso ronda el 30 %. El cuestionario cierra el 18."
    assert verificar(r, DATOS, CONTEXTO) == []


def test_cifra_inventada():
    p = verificar("Llevas 3 semanas y 95 minutos esta semana.", DATOS, CONTEXTO)
    assert p and "3" in p[0] and "95" in p[0]


def test_sin_datos_con_cifras():
    assert verificar("Llevas 7 intentos.", [], CONTEXTO)


def test_preguntas_largo_y_tono():
    assert any("preguntas" in x for x in verificar("¿Cómo vas? ¿Y la meta?", DATOS, CONTEXTO))
    assert any("larga" in x for x in verificar("palabra " * 130, DATOS, CONTEXTO))
    assert any("competitiva" in x for x in verificar("El promedio es solo del 30 %, vas mejor que tus compañeros.", DATOS, CONTEXTO))


def test_no_atribuye_a_la_capacidad():
    assert any("capacidad" in x for x in verificar("Quizás no se te da el álgebra.", DATOS, CONTEXTO))


def test_afirmar_que_guardo_exige_confirmacion():
    r = "Listo, tu compromiso quedó guardado."
    assert any("guardó" in x for x in verificar(r, DATOS, CONTEXTO))
    assert verificar(r, ["[registrar_compromiso]\nCompromiso guardado (id 4)."], CONTEXTO) == []
    assert verificar("¿Quieres que lo guarde como compromiso?", DATOS, CONTEXTO) == []


def test_reglas_de_contencion():
    assert any("frustrado" in x for x in verificar("No pierdas tu racha.", [], CONTEXTO, "contencion"))
    assert verificar("Suena agotador. ¿Te parece mirar una pantalla por 10 minutos?", [], CONTEXTO, "contencion") == []


def test_hora_en_punto():
    assert verificar("Anotado para las 10:00.", [], ["el sábado a las 10"]) == []


def test_comparacion_semanal_ya_resuelta():
    from agent.tools import _comparar
    assert _comparar(45, 20) == "Va MEJOR: 25 min más que la semana pasada."
    assert "menos" in _comparar(20, 45) and "igual" in _comparar(20, 20.3)
