import time

from core import security
from services.auth import LimitadorIntentos, validar_nueva_clave


def test_hash_y_verificacion():
    h = security.hash_password("Clave2026")
    assert h.startswith("scrypt$")
    assert security.verify_password("Clave2026", h)
    assert not security.verify_password("otra", h)
    assert not security.verify_password("Clave2026", "basura")


def test_clave_inicial():
    assert security.clave_inicial_desde_correo("Ana.Perez@alumnos.uach.cl") == "ana.perez"


def test_token_valido_y_alterado():
    t = security.crear_token(3, security.SCOPE_FULL)
    p = security.leer_token(t)
    assert p["sub"] == 3 and p["scope"] == "full"
    cuerpo, firma = t.split(".")
    otro = security.crear_token(4).split(".")[0]
    assert security.leer_token(f"{otro}.{firma}") is None  # payload cambiado
    assert security.leer_token("no-es-token") is None


def test_token_expirado():
    t = security.crear_token(3, ttl_min=-1)
    assert security.leer_token(t) is None


def test_validar_nueva_clave():
    email = "ana.perez@alumnos.uach.cl"
    assert validar_nueva_clave("corta1", email)
    assert validar_nueva_clave("ana.perez", email)
    assert validar_nueva_clave("solamenteletras", email)
    assert validar_nueva_clave("Reflexion2026", email) is None


def test_limitador():
    lim = LimitadorIntentos(maximo=2, ventana_s=60)
    assert not lim.bloqueado("x")
    lim.registrar_fallo("x"); lim.registrar_fallo("x")
    assert lim.bloqueado("x")
    lim.limpiar("x")
    assert not lim.bloqueado("x")
