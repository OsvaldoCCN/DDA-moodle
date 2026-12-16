"""Dependencias de FastAPI: autenticación por token y control de acceso al curso."""
from __future__ import annotations

from dataclasses import dataclass

from fastapi import Depends, HTTPException, Query, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer

from core import security
from services import lad as lad_service

_bearer = HTTPBearer(auto_error=False)


@dataclass(frozen=True)
class Sesion:
    estudiante_id: int
    scope: str


def _sesion_desde_token(cred: HTTPAuthorizationCredentials | None) -> Sesion:
    if cred is None or cred.scheme.lower() != "bearer":
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, "Debes iniciar sesión.")
    payload = security.leer_token(cred.credentials)
    if not payload:
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, "Tu sesión expiró. Vuelve a ingresar.")
    return Sesion(estudiante_id=int(payload["sub"]), scope=str(payload.get("scope", "")))


def sesion_cualquiera(cred: HTTPAuthorizationCredentials | None = Depends(_bearer)) -> Sesion:
    """Acepta tokens completos y de cambio de clave (solo para /auth/cambiar-clave)."""
    return _sesion_desde_token(cred)


def sesion_completa(cred: HTTPAuthorizationCredentials | None = Depends(_bearer)) -> Sesion:
    s = _sesion_desde_token(cred)
    if s.scope != security.SCOPE_FULL:
        raise HTTPException(status.HTTP_403_FORBIDDEN, "Debes cambiar tu contraseña antes de continuar.")
    return s


def curso_autorizado(
    course_id: int = Query(..., ge=1, description="ID del curso en Moodle"),
    sesion: Sesion = Depends(sesion_completa),
) -> int:
    verificar_matricula(sesion.estudiante_id, course_id)
    return course_id


def verificar_matricula(estudiante_id: int, course_id: int) -> None:
    if not lad_service.esta_matriculado(estudiante_id, course_id):
        raise HTTPException(status.HTTP_403_FORBIDDEN, "No tienes acceso a este curso.")
