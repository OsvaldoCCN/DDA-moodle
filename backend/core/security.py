"""Primitivas de seguridad sin dependencias externas.

- Hash de contraseñas con scrypt (hashlib, biblioteca estándar).
- Tokens de acceso firmados con HMAC-SHA256 (formato compacto tipo JWT: payload.firma).

El token NO contiene datos personales: solo el id interno del estudiante, el alcance
y la expiración.
"""
from __future__ import annotations

import base64
import hashlib
import hmac
import json
import secrets
import time
from typing import Any, Dict, Optional

from core.config import settings

# Parámetros scrypt (≈16 MiB de memoria por hash; razonable para un servidor pequeño)
_SCRYPT_N = 2 ** 14
_SCRYPT_R = 8
_SCRYPT_P = 1
_SCRYPT_DKLEN = 32

SCOPE_FULL = "full"                 # acceso normal al panel y al chat
SCOPE_CAMBIO_CLAVE = "cambio_clave"  # solo puede cambiar su contraseña


# --------------------------------------------------------------------------- contraseñas
def hash_password(password: str) -> str:
    salt = secrets.token_bytes(16)
    dk = hashlib.scrypt(
        password.encode("utf-8"), salt=salt, n=_SCRYPT_N, r=_SCRYPT_R, p=_SCRYPT_P, dklen=_SCRYPT_DKLEN
    )
    return "scrypt${}${}${}${}${}".format(
        _SCRYPT_N, _SCRYPT_R, _SCRYPT_P, _b64e(salt), _b64e(dk)
    )


def verify_password(password: str, stored: str) -> bool:
    try:
        algo, n, r, p, salt_b64, dk_b64 = stored.split("$")
        if algo != "scrypt":
            return False
        esperado = _b64d(dk_b64)
        dk = hashlib.scrypt(
            password.encode("utf-8"),
            salt=_b64d(salt_b64),
            n=int(n),
            r=int(r),
            p=int(p),
            dklen=len(esperado),
        )
        return hmac.compare_digest(dk, esperado)
    except (ValueError, TypeError):
        return False


def clave_inicial_desde_correo(email: str) -> str:
    """Contraseña inicial: la parte del correo antes de la '@' (en minúsculas)."""
    return (email or "").split("@", 1)[0].strip().lower()


def comparar_constante(a: str, b: str) -> bool:
    return hmac.compare_digest(a.encode("utf-8"), b.encode("utf-8"))


# --------------------------------------------------------------------------- tokens
def crear_token(estudiante_id: int, scope: str = SCOPE_FULL, ttl_min: Optional[int] = None) -> str:
    ahora = int(time.time())
    ttl = (ttl_min if ttl_min is not None else settings.token_ttl_min) * 60
    payload = {"sub": int(estudiante_id), "scope": scope, "iat": ahora, "exp": ahora + ttl}
    cuerpo = _b64e(json.dumps(payload, separators=(",", ":")).encode("utf-8"))
    return f"{cuerpo}.{_firmar(cuerpo)}"


def leer_token(token: str) -> Optional[Dict[str, Any]]:
    """Devuelve el payload si la firma es válida y no expiró; si no, None."""
    try:
        cuerpo, firma = token.split(".", 1)
    except (ValueError, AttributeError):
        return None
    if not hmac.compare_digest(firma, _firmar(cuerpo)):
        return None
    try:
        payload = json.loads(_b64d(cuerpo))
    except ValueError:
        return None
    if not isinstance(payload, dict) or int(payload.get("exp", 0)) < int(time.time()):
        return None
    return payload


def _firmar(cuerpo: str) -> str:
    mac = hmac.new(settings.auth_secret.encode("utf-8"), cuerpo.encode("ascii"), hashlib.sha256)
    return _b64e(mac.digest())


def _b64e(b: bytes) -> str:
    return base64.urlsafe_b64encode(b).rstrip(b"=").decode("ascii")


def _b64d(s: str) -> bytes:
    return base64.urlsafe_b64decode(s + "=" * (-len(s) % 4))
