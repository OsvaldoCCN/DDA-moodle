"""Fechas dichas en palabras. Hoy es martes 29 de diciembre de 2026."""
from datetime import date

import pytest

from services.fechas import resolver
from services.tutor import DatoInvalido, validar_compromiso

HOY = date(2026, 12, 29)


@pytest.mark.parametrize("texto, esperada", [
    ("hoy en la noche", "2026-12-29"), ("mañana", "2026-12-30"), ("pasado mañana", "2026-12-31"),
    ("mañana en la mañana", "2026-12-30"), ("este jueves en la mañana", "2026-12-31"), ("el domingo", "2027-01-03"),
    ("el lunes en la tarde", "2027-01-04"), ("el martes", "2027-01-05"), ("sábado a las 10", "2027-01-02"),
    ("viernes 1 de enero", "2027-01-01"), ("el 7 de enero", "2027-01-07"), ("7/1", "2027-01-07"),
    ("en 3 días", "2027-01-01"), ("en una semana más", "2027-01-05"), ("dentro de dos semanas", "2027-01-12"),
    ("el jueves de la próxima semana", "2027-01-07"), ("el fin de semana", "2027-01-03"),
    ("la próxima semana", "2027-01-10"), ("2027-01-08", "2027-01-08"), ("ayer 28 de diciembre", "2026-12-28"),
    ("cuando pueda", None), ("31 de febrero", None), ("2027-13-01", None),
])
def test_resolver(texto, esperada):
    r = resolver(texto, HOY)
    assert (r and r.isoformat()) == esperada


def test_compromiso_guarda_la_fecha_que_se_dijo():
    assert validar_compromiso("Hacer la Formativa 2", "el lunes", HOY)[1] == date(2027, 1, 4)
    assert validar_compromiso("Hacer la Formativa 2", "", HOY)[1] is None
    for malo in ("cuando pueda", "28 de diciembre", "en 90 días"):
        with pytest.raises(DatoInvalido):
            validar_compromiso("Hacer la Formativa 2", malo, HOY)
