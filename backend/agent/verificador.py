"""Verificación determinista de las respuestas del tutor (sin LLM).

Primera línea contra alucinaciones: toda cifra de la respuesta debe estar respaldada por los
datos consultados en el turno, por la conversación o por el mensaje del estudiante. También
revisa largo, cantidad de preguntas y frases de comparación competitiva.

Si la respuesta pasa, se entrega sin llamar al juez LLM; si no, el juez revisa solo los
problemas detectados. Es rápido, reproducible y medible (útil para reportar en la tesis).
"""
from __future__ import annotations

import re
import unicodedata
from typing import Iterable, List, Set

MAX_PALABRAS = 110
MAX_PREGUNTAS = 1

# Números: 1.234 / 30,1 / 51 / 2026-12-18 (las fechas ISO se toman como un solo token)
_FECHA = re.compile(r"\b\d{4}-\d{2}-\d{2}\b")
_NUMERO = re.compile(r"(?<![\w.])\d+(?:[.,]\d+)?(?![\w])")

# Comparación competitiva o desmotivadora (la comparación con el curso debe ser constructiva)
_FRASES_PROHIBIDAS = [
    r"\bpeor que (tus|los|el resto)",
    r"\bmejor que (tus|los|el resto)",
    r"\bel promedio es (solo|apenas)\b",
    r"\b(solo|apenas) (el|un) [\d.,]+ ?% (de tus|del curso|de los)",
    r"\bte (superan|ganan)\b",
    r"\bel (mejor|peor) del curso\b",
    r"\bfloj[oa]\b",
]


def _sin_tildes(texto: str) -> str:
    return "".join(c for c in unicodedata.normalize("NFD", texto) if unicodedata.category(c) != "Mn")


def _normalizar(num: str) -> str:
    """'30,10' -> '30.1', '51.0' -> '51'."""
    n = num.replace(",", ".")
    if "." in n:
        n = n.rstrip("0").rstrip(".")
    return n


def numeros(texto: str) -> Set[str]:
    fechas = set(_FECHA.findall(texto or ""))
    resto = _FECHA.sub(" ", texto or "")
    return fechas | {_normalizar(n) for n in _NUMERO.findall(resto)}


def _respaldados(fuentes: Iterable[str]) -> Set[str]:
    validos: Set[str] = set()
    for f in fuentes:
        for n in numeros(f):
            validos.add(n)
            if "-" in n:  # fecha ISO: acepta también día y mes sueltos ("el 18")
                _, m, d = n.split("-")
                validos |= {str(int(m)), str(int(d))}
            elif "." in n:  # 30.12 -> también 30.1 y 30 (redondeos razonables)
                ent, dec = n.split(".")
                validos |= {ent, f"{ent}.{dec[0]}", str(round(float(n)))}
            else:
                validos.add(n)
    return validos


def verificar(respuesta: str, datos: List[str], contexto: List[str]) -> List[str]:
    """Devuelve la lista de problemas encontrados (vacía si la respuesta pasa).

    datos: resultados de herramientas del turno. contexto: mensaje del estudiante, turnos
    previos y la fecha de hoy (cifras que el tutor puede repetir legítimamente).
    """
    problemas: List[str] = []
    texto = respuesta or ""

    sin_respaldo = sorted(numeros(texto) - _respaldados(list(datos) + list(contexto)))
    if sin_respaldo:
        problemas.append("cifras sin respaldo en los datos: " + ", ".join(sin_respaldo[:8]))

    preguntas = texto.count("?")
    if preguntas > MAX_PREGUNTAS:
        problemas.append(f"hace {preguntas} preguntas (máximo {MAX_PREGUNTAS})")

    palabras = len(texto.split())
    if palabras > MAX_PALABRAS:
        problemas.append(f"demasiado larga ({palabras} palabras)")

    plano = _sin_tildes(texto.lower())
    for patron in _FRASES_PROHIBIDAS:
        if re.search(patron, plano):
            problemas.append("comparación competitiva o desmotivadora con el curso")
            break
    return problemas
