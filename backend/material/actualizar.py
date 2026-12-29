"""Descarga los SCORM de un curso y guarda su contenido en la base, listo para buscar.

Uso (desde backend/):
    python -m material.actualizar --curso 6
    python -m material.actualizar --curso 6 --forzar   # vuelve a leer todo aunque no haya cambiado

Se puede repetir cuando se quiera: solo procesa lo nuevo o modificado y retira lo que ya no está en
Moodle. También guarda los textos del curso elegidos en material/textos.py. Después hay que ejecutar
material.vectorizar para que la búsqueda los encuentre. Los paquetes quedan en scorm_descargas/curso_<id>/scorm_<id>/paquete.zip (no se versionan).
"""
from __future__ import annotations

import argparse
import hashlib
import io
import logging
import sys
import zipfile
from typing import Optional
from urllib.parse import urlsplit

import requests

from core.config import BACKEND_DIR, settings
from core.db import conexion_directa
from material.lector import Material, leer
from material.textos import SCORMID_TEXTOS, TEXTOS, leer_textos
from sync.moodle_client import call_moodle_api

logger = logging.getLogger(__name__)

DESCARGAS = BACKEND_DIR / "scorm_descargas"


def _pedir(url: str) -> bytes:
    """Descarga un archivo de Moodle con el token del servicio web."""
    if urlsplit(url)[:2] != urlsplit(settings.moodle_url)[:2]:
        raise ValueError("Moodle no entregó una dirección de descarga válida")
    try:
        # El token va en el cuerpo, no en la dirección, para que no quede en registros
        r = requests.post(url, data={"token": settings.moodle_token}, timeout=120, allow_redirects=False)
    except requests.RequestException as e:
        raise ValueError(f"error de red ({type(e).__name__})") from None
    if r.status_code != 200:
        raise ValueError(f"Moodle no entregó el archivo (HTTP {r.status_code})")
    return r.content


def descargar(scorm: dict, course_id: int) -> bytes:
    """Devuelve el paquete. Usa la copia local si coincide con la huella (sha1) que informa Moodle."""
    sha1 = scorm.get("sha1hash") or ""
    archivo = DESCARGAS / f"curso_{course_id}" / f"scorm_{scorm['id']}" / "paquete.zip"
    if archivo.exists():
        datos = archivo.read_bytes()
        if hashlib.sha1(datos).hexdigest() == sha1:
            return datos

    datos = _pedir(scorm.get("packageurl") or "")
    if datos[:2] != b"PK":
        raise ValueError("Moodle no entregó un .zip")
    if sha1 and hashlib.sha1(datos).hexdigest() != sha1:
        raise ValueError("la descarga llegó incompleta o alterada")
    archivo.parent.mkdir(parents=True, exist_ok=True)
    archivo.write_bytes(datos)
    return datos


def leer_paquete(datos: bytes) -> Material:
    try:
        with zipfile.ZipFile(io.BytesIO(datos)) as z:
            return leer(z.read("content.js").decode("utf-8-sig"))
    except (zipfile.BadZipFile, KeyError, UnicodeDecodeError) as e:
        raise ValueError(f"paquete ilegible: {e}") from e


def _hash(f) -> str:
    partes = [f.tipo, f.titulo, f.grupo_titulo, f.texto, *(f"{k}={v}" for k, v in sorted(f.reserva.items()))]
    return hashlib.sha256("\x1f".join(partes).encode("utf-8")).hexdigest()


def guardar(cur, course_id: int, scorm_id: int, sha1: str, material: Material) -> None:
    """Reemplaza el contenido de un SCORM conservando el id de los fragmentos que siguen existiendo."""
    cur.execute(
        """INSERT INTO material_paquetes (moodle_courseid, moodle_scormid, sha1, formato, titulo)
           VALUES (%s, %s, %s, %s, %s)
           ON DUPLICATE KEY UPDATE sha1 = VALUES(sha1), formato = VALUES(formato), titulo = VALUES(titulo)""",
        (course_id, scorm_id, sha1, material.formato, material.titulo))
    cur.execute("SELECT id FROM material_paquetes WHERE moodle_courseid = %s AND moodle_scormid = %s",
                (course_id, scorm_id))
    paquete_id = cur.fetchone()["id"]

    cur.executemany(
        """INSERT INTO material_fragmentos
             (paquete_id, clave, orden, tipo, grupo_id, grupo_titulo, titulo, texto, hash)
           VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s)
           ON DUPLICATE KEY UPDATE orden = VALUES(orden), tipo = VALUES(tipo), grupo_id = VALUES(grupo_id),
             grupo_titulo = VALUES(grupo_titulo), titulo = VALUES(titulo), texto = VALUES(texto),
             hash = VALUES(hash)""",
        [(paquete_id, f.clave, f.orden, f.tipo, f.grupo_id, f.grupo_titulo, f.titulo, f.texto, _hash(f))
         for f in material.fragmentos])
    cur.execute("SELECT id, clave FROM material_fragmentos WHERE paquete_id = %s", (paquete_id,))
    ids = {f["clave"]: f["id"] for f in cur.fetchall()}

    vigentes = {f.clave for f in material.fragmentos}
    sobran = [(i,) for clave, i in ids.items() if clave not in vigentes]
    if sobran:
        cur.executemany("DELETE FROM material_fragmentos WHERE id = %s", sobran)
    cur.execute("""DELETE r FROM material_reservado r JOIN material_fragmentos f ON f.id = r.fragmento_id
                   WHERE f.paquete_id = %s""", (paquete_id,))
    cur.executemany(
        "INSERT INTO material_reservado (fragmento_id, correcta, pista, desarrollo) VALUES (%s, %s, %s, %s)",
        [(ids[f.clave], *(f.reserva.get(k) or None for k in ("correcta", "pista", "desarrollo")))
         for f in material.fragmentos if f.reserva])


def actualizar_textos(cur, course_id: int, sha1_previo: Optional[str], forzar: bool) -> None:
    """Guarda los textos elegidos del curso como un paquete más (moodle_scormid = 0)."""
    secciones = call_moodle_api("core_course_get_contents", courseid=course_id)
    if not isinstance(secciones, list):
        raise ValueError("Moodle no entregó el contenido del curso")
    material = leer_textos(secciones, TEXTOS[course_id], _pedir)
    sha1 = hashlib.sha1("".join(_hash(f) for f in material.fragmentos).encode()).hexdigest()
    if sha1 == sha1_previo and not forzar:
        logger.info("  = Textos del curso (sin cambios)")
        return
    guardar(cur, course_id, SCORMID_TEXTOS, sha1, material)
    logger.info("  + Textos del curso: %s fragmentos", len(material.fragmentos))


def actualizar_curso(course_id: int, forzar: bool = False) -> Optional[int]:
    """Devuelve cuántos elementos (SCORM o textos) fallaron, o None si Moodle no entregó la lista."""
    res = call_moodle_api("mod_scorm_get_scorms_by_courses", courseids=[course_id])
    if not isinstance(res, dict) or "scorms" not in res:
        logger.error("Curso %s: no se pudo obtener la lista de SCORM; no se cambia nada.", course_id)
        return None
    scorms = res["scorms"]
    con = conexion_directa()
    cur = con.cursor(dictionary=True)
    fallos = 0
    try:
        cur.execute("SELECT id, moodle_scormid, sha1 FROM material_paquetes WHERE moodle_courseid = %s", (course_id,))
        previos = {p["moodle_scormid"]: p for p in cur.fetchall()}
        textos = previos.pop(SCORMID_TEXTOS, None)  # no es un SCORM: no se retira por faltar en la lista
        for s in scorms:
            previo = previos.pop(s["id"], None)
            if previo and s.get("sha1hash") and previo["sha1"] == s["sha1hash"] and not forzar:
                logger.info("  = %s (sin cambios)", s["name"])
                continue
            try:
                datos = descargar(s, course_id)
                material = leer_paquete(datos)
                guardar(cur, course_id, s["id"], hashlib.sha1(datos).hexdigest(), material)
                con.commit()
                logger.info("  + %s: %s fragmentos", s["name"], len(material.fragmentos))
            except ValueError as e:
                con.rollback()
                fallos += 1
                logger.error("  ! %s: %s", s["name"], e)
        if scorms:  # una lista vacía no borra el material: puede ser falta de permisos
            for p in previos.values():
                cur.execute("DELETE FROM material_paquetes WHERE id = %s", (p["id"],))
                logger.info("  - SCORM %s retirado (ya no está en Moodle)", p["moodle_scormid"])
            con.commit()
        if course_id in TEXTOS:
            try:
                actualizar_textos(cur, course_id, textos and textos["sha1"], forzar)
                con.commit()
            except ValueError as e:
                con.rollback()
                fallos += 1
                logger.error("  ! Textos del curso: %s", e)
    finally:
        cur.close()
        con.close()
    logger.info("Curso %s: %s SCORM revisados, %s elementos con error", course_id, len(scorms), fallos)
    return fallos


def main() -> int:
    logging.basicConfig(level=logging.INFO, format="%(message)s")
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--curso", type=int, action="append", help="id del curso en Moodle (repetible)")
    ap.add_argument("--forzar", action="store_true")
    args = ap.parse_args()
    resultados = [actualizar_curso(c, args.forzar) for c in args.curso or settings.cursos_activos]
    return 1 if any(r is None or r for r in resultados) else 0


if __name__ == "__main__":
    sys.exit(main())
