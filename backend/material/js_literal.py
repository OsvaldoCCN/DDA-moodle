"""Lee un literal de JavaScript (objetos, listas, textos) sin ejecutar código.

Los `content.js` no siempre son JSON: usan claves sin comillas, comillas simples, comentarios y
textos con String.raw`...`. Cualquier otra cosa (funciones, variables, ${...}) es un error.
"""
from __future__ import annotations

import re
from typing import Any, Tuple

_ESPACIO = re.compile(r"(?:\s+|//[^\n]*|/\*.*?\*/)*", re.S)
_CLAVE = re.compile(r"[A-Za-z_$][\w$]*")
_NUMERO = re.compile(r"-?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?")
_ESCAPES = {"n": "\n", "t": "\t", "r": "\r", "b": "\b", "f": "\f", "v": "\v", "0": "\0", "\n": ""}
_UNICODE = re.compile(r"u\{([0-9a-fA-F]+)\}|u([0-9a-fA-F]{4})|x([0-9a-fA-F]{2})")
_CONSTANTES = {"true": True, "false": False, "null": None, "undefined": None}


class LiteralInvalido(ValueError):
    pass


class _Lector:
    def __init__(self, texto: str, pos: int):
        self.s, self.i = texto, pos

    def error(self, detalle: str):
        linea = self.s.count("\n", 0, self.i) + 1
        raise LiteralInvalido(f"{detalle} (línea {linea})")

    def ver(self) -> str:
        self.i = _ESPACIO.match(self.s, self.i).end()
        return self.s[self.i:self.i + 1]

    def valor(self) -> Any:
        c = self.ver()
        if c == "{":
            return self.objeto()
        if c == "[":
            return self.lista()
        if c and c in "\"'`":
            return self.texto(c)
        if self.s.startswith("String.raw`", self.i):
            self.i += len("String.raw")
            return self.texto("`", crudo=True)
        m = _NUMERO.match(self.s, self.i)
        if m:
            self.i = m.end()
            n = float(m[0])
            return int(n) if n.is_integer() else n
        m = _CLAVE.match(self.s, self.i)
        if m and m[0] in _CONSTANTES:
            self.i = m.end()
            return _CONSTANTES[m[0]]
        self.error("Se esperaba un valor literal")

    def objeto(self) -> dict:
        self.i += 1
        res = {}
        while self.ver() != "}":
            if self.ver() and self.ver() in "\"'":
                clave = self.texto(self.ver())
            else:
                m = _CLAVE.match(self.s, self.i) or self.error("Clave no válida")
                clave, self.i = m[0], m.end()
            if self.ver() != ":":
                self.error("Falta ':'")
            self.i += 1
            res[clave] = self.valor()
            self.separador("}")
        self.i += 1
        return res

    def lista(self) -> list:
        self.i += 1
        res = []
        while self.ver() != "]":
            res.append(self.valor())
            self.separador("]")
        self.i += 1
        return res

    def separador(self, cierre: str) -> None:
        c = self.ver()
        if c == ",":
            self.i += 1
        elif c != cierre:
            self.error(f"Se esperaba ',' o '{cierre}'")

    def texto(self, comilla: str, crudo: bool = False) -> str:
        self.i += 1
        partes = []
        while True:
            c = self.s[self.i:self.i + 1]
            if not c or (c == "\n" and comilla != "`"):
                self.error("Texto sin cerrar")
            if c == comilla:
                self.i += 1
                return "".join(partes)
            if comilla == "`" and self.s.startswith("${", self.i):
                self.error("No se admiten expresiones ${...}")
            if c != "\\":
                partes.append(c)
                self.i += 1
                continue
            sig = self.s[self.i + 1:self.i + 2]
            if crudo:
                partes.append(c + sig)
                self.i += 2
                continue
            m = _UNICODE.match(self.s, self.i + 1)
            if m:
                partes.append(chr(int(m[1] or m[2] or m[3], 16)))
                self.i = m.end()
            else:
                partes.append(_ESCAPES.get(sig, sig))
                self.i += 2


def leer_asignacion(codigo: str, nombre: str) -> Any:
    """Devuelve el valor de `window.<nombre> = <literal>`, o None si no aparece."""
    codigo = codigo.replace("\r\n", "\n")
    m = re.search(rf"\bwindow\.{re.escape(nombre)}\s*=(?!=)", codigo)
    return _Lector(codigo, m.end()).valor() if m else None
