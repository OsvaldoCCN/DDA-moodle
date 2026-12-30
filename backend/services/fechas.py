"""Convierte "el lunes", "mañana" o "2 de enero" en una fecha. Lo hace el código porque el modelo se equivoca de día."""
from __future__ import annotations

import re
import unicodedata
from datetime import date, timedelta
from typing import Optional

DIAS = ["lunes", "martes", "miercoles", "jueves", "viernes", "sabado", "domingo"]
MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre",
         "noviembre", "diciembre"]
_NUMEROS = {"un": 1, "una": 1, "dos": 2, "tres": 3, "cuatro": 4, "cinco": 5, "seis": 6}
_PROXIMA = r"\b(proxima semana|semana que viene|otra semana|semana siguiente)\b"


def _plano(texto: str) -> str:
    t = unicodedata.normalize("NFD", (texto or "").lower())
    return " ".join("".join(c for c in t if unicodedata.category(c) != "Mn").split())


def _con_mes(dia: int, mes: int, hoy: date) -> Optional[date]:
    """La próxima vez que ocurre ese día del año. Si pasó hace poco se deja en el pasado, para que se rechace."""
    try:
        d = date(hoy.year, mes, dia)
        return d if (hoy - d).days < 180 else date(hoy.year + 1, mes, dia)
    except ValueError:
        return None


def resolver(texto: str, hoy: date) -> Optional[date]:
    """La fecha que indica el texto, o None si no se entiende."""
    t = _plano(texto)
    if m := re.search(r"\b(\d{4})-(\d{2})-(\d{2})\b", t):
        try:
            return date(*map(int, m.groups()))
        except ValueError:
            return None
    t = re.sub(r"\b(en|por|de|a) la manana\b", " ", t)  # "el jueves en la mañana" no es mañana
    if m := re.search(rf"\b(\d{{1,2}}) de ({'|'.join(MESES)})\b", t):
        return _con_mes(int(m[1]), MESES.index(m[2]) + 1, hoy)
    if m := re.search(r"\b(\d{1,2})/(\d{1,2})\b", t):
        return _con_mes(int(m[1]), int(m[2]), hoy)
    if "pasado manana" in t:
        return hoy + timedelta(days=2)
    if re.search(r"\bmanana\b", t):
        return hoy + timedelta(days=1)
    if m := re.search(rf"\b(?:en|dentro de) (\d+|{'|'.join(_NUMEROS)}) (dia|semana)s?\b", t):
        return hoy + timedelta(days=int(_NUMEROS.get(m[1], m[1])) * (7 if m[2] == "semana" else 1))
    domingo = hoy + timedelta(days=6 - hoy.weekday())
    if m := re.search(rf"\b({'|'.join(DIAS)})\b", t):
        n = DIAS.index(m[1])
        if re.search(_PROXIMA, t):
            return domingo + timedelta(days=n + 1)
        return hoy + timedelta(days=(n - hoy.weekday()) % 7 or 7)  # "el martes", dicho un martes, es el siguiente
    if re.search(_PROXIMA, t):
        return domingo + timedelta(days=7)
    if re.search(r"\b(fin de semana|finde|esta semana)\b", t):
        return domingo
    if re.search(r"\b(hoy|esta noche|esta tarde)\b", t):
        return hoy
    return None
