"""Inicio de sesión con el correo sincronizado desde Moodle.

Flujo:
  1. El estudiante ingresa su correo institucional y contraseña.
  2. Si aún no tiene credenciales guardadas (primer ingreso), la contraseña válida es la
     parte del correo antes de la '@'. El login entrega un token de alcance
     `cambio_clave`, que solo sirve para fijar una contraseña nueva.
  3. Al cambiarla se guarda su hash (scrypt) en `credenciales_estudiante` y se entrega
     un token de alcance completo.

Los mensajes de error son genéricos para no revelar qué correos existen.
"""
from __future__ import annotations

import logging
import threading
import time
from collections import defaultdict, deque
from dataclasses import dataclass
from typing import Deque, Dict, Optional

from core import security
from core.config import settings
from core.db import execute, fetch_one

logger = logging.getLogger(__name__)

ERROR_CREDENCIALES = "Correo o contraseña incorrectos."

# Hash ficticio para igualar el tiempo de respuesta cuando el correo no existe
_HASH_FICTICIO = security.hash_password("sin-usuario-" + str(time.time()))


class AuthError(Exception):
    def __init__(self, mensaje: str, status: int = 401):
        super().__init__(mensaje)
        self.mensaje = mensaje
        self.status = status


@dataclass
class ResultadoLogin:
    token: str
    debe_cambiar_clave: bool
    estudiante_id: int


# --------------------------------------------------------------------------- limitador
class LimitadorIntentos:
    """Bloqueo simple en memoria: N fallos por clave dentro de una ventana de tiempo."""

    def __init__(self, maximo: int = 5, ventana_s: int = 15 * 60):
        self.maximo = maximo
        self.ventana_s = ventana_s
        self._fallos: Dict[str, Deque[float]] = defaultdict(deque)
        self._lock = threading.Lock()

    def _purgar(self, clave: str, ahora: float) -> Deque[float]:
        q = self._fallos[clave]
        while q and ahora - q[0] > self.ventana_s:
            q.popleft()
        return q

    def bloqueado(self, clave: str) -> bool:
        with self._lock:
            return len(self._purgar(clave, time.time())) >= self.maximo

    def registrar_fallo(self, clave: str) -> None:
        with self._lock:
            self._purgar(clave, time.time()).append(time.time())

    def limpiar(self, clave: str) -> None:
        with self._lock:
            self._fallos.pop(clave, None)


limitador = LimitadorIntentos()


# --------------------------------------------------------------------------- consultas
def _buscar_estudiante(email: str) -> Optional[Dict]:
    return fetch_one(
        """SELECT e.id, e.email, c.password_hash, c.debe_cambiar
           FROM estudiantes e
           LEFT JOIN credenciales_estudiante c ON c.estudiante_id = e.id
           WHERE e.email = %s""",
        (email,),
    )


def normalizar_correo(email: str) -> str:
    return (email or "").strip().lower()


# --------------------------------------------------------------------------- casos de uso
def iniciar_sesion(email: str, password: str, origen: str = "") -> ResultadoLogin:
    email = normalizar_correo(email)
    clave_limite = f"{email}|{origen}"
    if limitador.bloqueado(clave_limite):
        raise AuthError("Demasiados intentos fallidos. Espera unos minutos e inténtalo de nuevo.", 429)

    fila = _buscar_estudiante(email) if "@" in email else None
    if not fila:
        security.verify_password(password, _HASH_FICTICIO)  # tiempo constante aproximado
        limitador.registrar_fallo(clave_limite)
        raise AuthError(ERROR_CREDENCIALES)

    if fila["password_hash"]:
        ok = security.verify_password(password, fila["password_hash"])
        debe_cambiar = bool(fila["debe_cambiar"])
    else:
        # Primer ingreso: la contraseña es la parte local del correo
        inicial = security.clave_inicial_desde_correo(fila["email"])
        ok = bool(inicial) and security.comparar_constante(password.strip().lower(), inicial)
        debe_cambiar = True

    if not ok:
        limitador.registrar_fallo(clave_limite)
        raise AuthError(ERROR_CREDENCIALES)

    limitador.limpiar(clave_limite)
    scope = security.SCOPE_CAMBIO_CLAVE if debe_cambiar else security.SCOPE_FULL
    ttl = 15 if debe_cambiar else None  # el token de cambio de clave dura poco
    return ResultadoLogin(
        token=security.crear_token(fila["id"], scope, ttl_min=ttl),
        debe_cambiar_clave=debe_cambiar,
        estudiante_id=fila["id"],
    )


def validar_nueva_clave(nueva: str, email: str) -> Optional[str]:
    """Devuelve un mensaje de error o None si la contraseña es aceptable."""
    if len(nueva) < settings.password_min_len:
        return f"La contraseña debe tener al menos {settings.password_min_len} caracteres."
    if nueva.strip().lower() == security.clave_inicial_desde_correo(email):
        return "La nueva contraseña no puede ser igual a la inicial (tu correo antes de la @)."
    if normalizar_correo(nueva) == normalizar_correo(email):
        return "La contraseña no puede ser tu correo."
    if nueva.isdigit() or nueva.isalpha():
        return "Usa una combinación de letras y números."
    return None


def cambiar_clave(estudiante_id: int, clave_actual: str, clave_nueva: str) -> str:
    fila = fetch_one(
        """SELECT e.id, e.email, c.password_hash
           FROM estudiantes e
           LEFT JOIN credenciales_estudiante c ON c.estudiante_id = e.id
           WHERE e.id = %s""",
        (estudiante_id,),
    )
    if not fila:
        raise AuthError("Sesión no válida.")

    if fila["password_hash"]:
        actual_ok = security.verify_password(clave_actual, fila["password_hash"])
    else:
        inicial = security.clave_inicial_desde_correo(fila["email"])
        actual_ok = security.comparar_constante(clave_actual.strip().lower(), inicial)
    if not actual_ok:
        raise AuthError("La contraseña actual no es correcta.", 400)

    if fila["password_hash"] and security.verify_password(clave_nueva, fila["password_hash"]):
        raise AuthError("La nueva contraseña debe ser distinta de la actual.", 400)
    error = validar_nueva_clave(clave_nueva, fila["email"])
    if error:
        raise AuthError(error, 400)

    execute(
        """INSERT INTO credenciales_estudiante (estudiante_id, password_hash, debe_cambiar)
           VALUES (%s, %s, 0)
           ON DUPLICATE KEY UPDATE password_hash = VALUES(password_hash), debe_cambiar = 0""",
        (estudiante_id, security.hash_password(clave_nueva)),
    )
    logger.info("Contraseña actualizada para estudiante %s", estudiante_id)
    return security.crear_token(estudiante_id, security.SCOPE_FULL)
