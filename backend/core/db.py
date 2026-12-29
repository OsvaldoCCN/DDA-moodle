"""Acceso a MySQL con un pool de conexiones compartido.

Uso:
    from core.db import fetch_all, fetch_one, execute, conexion

    filas = fetch_all("SELECT ... WHERE id = %s", (5,))
    with conexion() as con:          # para transacciones de varias sentencias
        cur = con.cursor()
        ...
        con.commit()

Todas las consultas deben usar parámetros (%s); nunca interpolar valores en el SQL.
"""
from __future__ import annotations

import logging
import threading
from contextlib import contextmanager
from datetime import datetime
from typing import Any, Dict, Iterator, List, Optional, Sequence

import mysql.connector
from mysql.connector import pooling

from core.config import settings

logger = logging.getLogger(__name__)

_pool: Optional[pooling.MySQLConnectionPool] = None
_pool_lock = threading.Lock()

# El pool de mysql.connector falla al instante si no quedan conexiones libres. Con este
# semáforo, las peticiones simultáneas esperan su turno en vez de responder 503.
_POOL_SIZE = max(1, settings.db_pool_size)
_ESPERA_CONEXION_S = 10
_turnos = threading.BoundedSemaphore(_POOL_SIZE)


class DatabaseError(RuntimeError):
    """Error de acceso a datos sin detalles internos (seguro de mostrar a capas superiores)."""


def _desfase_horario() -> str:
    """Desfase local en el formato de MySQL ('-03:00'), para que CURRENT_TIMESTAMP coincida con Python."""
    z = datetime.now().astimezone().strftime("%z")
    return f"{z[:3]}:{z[3:5]}"


def _conn_kwargs() -> Dict[str, Any]:
    return dict(
        host=settings.db_host,
        port=settings.db_port,
        user=settings.db_user,
        password=settings.db_password,
        database=settings.db_name,
        charset="utf8mb4",
        collation="utf8mb4_unicode_ci",
        use_unicode=True,
        time_zone=_desfase_horario(),
        connection_timeout=10,
    )


def _get_pool() -> pooling.MySQLConnectionPool:
    global _pool
    if _pool is None:
        with _pool_lock:
            if _pool is None:
                _pool = pooling.MySQLConnectionPool(
                    pool_name="srl_pool",
                    pool_size=_POOL_SIZE,
                    pool_reset_session=True,
                    **_conn_kwargs(),
                )
    return _pool


@contextmanager
def conexion() -> Iterator[Any]:
    """Entrega una conexión del pool y la devuelve siempre (incluso si hay excepción).

    Si ocurre un error dentro del bloque se hace rollback de lo no confirmado.
    No anidar: cada bloque ocupa un turno del pool.
    """
    if not _turnos.acquire(timeout=_ESPERA_CONEXION_S):
        logger.error("Sin conexiones libres tras %s s", _ESPERA_CONEXION_S)
        raise DatabaseError("Base de datos no disponible")
    try:
        with _conexion_del_pool() as con:
            yield con
    finally:
        _turnos.release()


@contextmanager
def _conexion_del_pool() -> Iterator[Any]:
    try:
        con = _get_pool().get_connection()
    except mysql.connector.Error as e:
        logger.exception("No se pudo obtener conexión a la base de datos")
        raise DatabaseError("Base de datos no disponible") from e
    try:
        yield con
    except Exception as e:
        try:
            con.rollback()
        except mysql.connector.Error:
            pass
        if isinstance(e, mysql.connector.Error):
            logger.exception("Error de base de datos")
            raise DatabaseError("Error de base de datos") from e
        raise
    finally:
        con.close()  # en un pool, close() devuelve la conexión al pool


def conexion_directa():
    """Conexión fuera del pool, para procesos batch largos (sincronizador)."""
    return mysql.connector.connect(**_conn_kwargs())


def fetch_all(sql: str, params: Sequence[Any] = ()) -> List[Dict[str, Any]]:
    with conexion() as con:
        cur = con.cursor(dictionary=True)
        try:
            cur.execute(sql, tuple(params))
            return cur.fetchall()
        finally:
            cur.close()


def fetch_one(sql: str, params: Sequence[Any] = ()) -> Optional[Dict[str, Any]]:
    filas = fetch_all(sql, params)
    return filas[0] if filas else None


def execute(sql: str, params: Sequence[Any] = ()) -> int:
    """Ejecuta una sentencia de escritura y confirma. Devuelve filas afectadas."""
    with conexion() as con:
        cur = con.cursor()
        try:
            cur.execute(sql, tuple(params))
            con.commit()
            return cur.rowcount
        finally:
            cur.close()


def execute_many(sql: str, filas: Sequence[Sequence[Any]]) -> None:
    """Ejecuta la misma sentencia con varias filas en una sola transacción."""
    with conexion() as con:
        cur = con.cursor()
        try:
            cur.executemany(sql, [tuple(f) for f in filas])
            con.commit()
        finally:
            cur.close()


def insert(sql: str, params: Sequence[Any] = ()) -> int:
    """Ejecuta un INSERT, confirma y devuelve el id generado."""
    with conexion() as con:
        cur = con.cursor()
        try:
            cur.execute(sql, tuple(params))
            con.commit()
            return cur.lastrowid
        finally:
            cur.close()
