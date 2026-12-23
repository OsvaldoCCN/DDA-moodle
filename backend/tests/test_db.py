"""Pool de conexiones: las peticiones simultáneas esperan turno en vez de fallar."""
import threading
import time
from concurrent.futures import ThreadPoolExecutor

import pytest
from mysql.connector.errors import PoolError

from core import db


class PoolFalso:
    """Falla al instante si no quedan conexiones, igual que el pool de mysql.connector."""

    def __init__(self, n):
        self.libres, self.lock = n, threading.Lock()

    def get_connection(self):
        with self.lock:
            if not self.libres:
                raise PoolError("Failed getting connection; pool exhausted")
            self.libres -= 1
        return self

    def close(self):
        with self.lock:
            self.libres += 1

    def rollback(self):
        pass


@pytest.fixture
def pool(monkeypatch):
    p = PoolFalso(2)
    monkeypatch.setattr(db, "_pool", p)
    monkeypatch.setattr(db, "_turnos", threading.BoundedSemaphore(2))
    return p


def test_mas_peticiones_que_conexiones_esperan_turno(pool):
    def consulta(i):
        with db.conexion():
            time.sleep(0.02)
        return i

    with ThreadPoolExecutor(12) as ex:
        assert list(ex.map(consulta, range(12))) == list(range(12))
    assert pool.libres == 2


def test_un_error_devuelve_el_turno(pool):
    for _ in range(5):
        with pytest.raises(ValueError):
            with db.conexion():
                raise ValueError("fallo dentro del bloque")
    with db.conexion():
        pass
    assert pool.libres == 2


def test_sin_turno_avisa_error_seguro(pool, monkeypatch):
    monkeypatch.setattr(db, "_ESPERA_CONEXION_S", 0.05)
    with db.conexion(), db.conexion():
        with pytest.raises(db.DatabaseError):
            with db.conexion():
                pass
    assert pool.libres == 2
