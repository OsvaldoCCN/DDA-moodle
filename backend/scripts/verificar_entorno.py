"""Comprueba que la configuración sirve antes de abrir la app: base, Moodle, modelo de IA y búsqueda.

Uso (desde backend/; no modifica nada ni muestra claves o datos de estudiantes):
    python -m scripts.verificar_entorno
"""
from __future__ import annotations

import logging
import sys

from core.config import settings
from core.db import fetch_all
from sync import comun
from sync.moodle_client import call_moodle_api

FUNCIONES = [
    "core_course_get_contents", "core_enrol_get_enrolled_users", "core_enrol_get_users_courses",
    "mod_quiz_get_quizzes_by_courses", "mod_quiz_get_user_attempts",
    "mod_scorm_get_scorms_by_courses", "mod_scorm_get_scorm_scoes", "mod_scorm_get_scorm_sco_tracks",
]
_fallos = 0


def informar(ok: bool, texto: str) -> bool:
    global _fallos
    _fallos += not ok
    print(("  OK     " if ok else "  FALTA  ") + texto)
    return ok


def _probar(nombre: str, accion) -> None:
    try:
        informar(True, f"{nombre}: {accion()}")
    except Exception as e:
        informar(False, f"{nombre}: {type(e).__name__}")


def _curso(cid: int) -> None:
    usuarios = call_moodle_api("core_enrol_get_enrolled_users", courseid=cid) or []
    if not informar(bool(usuarios), f"Curso {cid}: " + ("el token ve a los matriculados" if usuarios else "no existe o el token no ve a los matriculados")):
        return
    nombre = comun.nombre_del_curso(cid, usuarios).get("fullname")
    informar(bool(nombre), f"Curso {cid}: " + (nombre or "Moodle no entrega el nombre"))
    alumnos = [u for u in usuarios if any(r.get("shortname") == "student" for r in u.get("roles") or [])]
    con_correo = sum(bool(u.get("email")) for u in alumnos)
    informar(bool(alumnos), f"Curso {cid}: {len(alumnos)} estudiantes")
    informar(con_correo == len(alumnos), f"Curso {cid}: Moodle entrega el correo de {con_correo} de {len(alumnos)} (lo usan para entrar)")
    informar(bool(usuarios) and any(u.get("lastcourseaccess") is not None for u in usuarios),
             f"Curso {cid}: Moodle informa el último acceso (sin esto funciona, pero con muchas más llamadas)")
    scorms = (call_moodle_api("mod_scorm_get_scorms_by_courses", courseids=[cid]) or {}).get("scorms") or []
    con_paquete = sum(bool(s.get("packageurl")) for s in scorms)
    informar(bool(scorms), f"Curso {cid}: {len(scorms)} SCORM")
    informar(con_paquete == len(scorms), f"Curso {cid}: se puede descargar el contenido de {con_paquete} de {len(scorms)}")
    quizzes = (call_moodle_api("mod_quiz_get_quizzes_by_courses", courseids=[cid]) or {}).get("quizzes") or []
    informar(bool(quizzes), f"Curso {cid}: {len(quizzes)} cuestionarios")
    if alumnos:
        _permisos(cid, max(alumnos, key=lambda u: u.get("lastcourseaccess") or 0)["id"], quizzes, scorms)


def _permisos(cid: int, alumno: int, quizzes: list, scorms: list) -> None:
    """Que la función esté activa no basta: el token además necesita permiso para ver datos de otra persona."""
    if quizzes:
        r = call_moodle_api("mod_quiz_get_user_attempts", quizid=quizzes[0]["id"], userid=alumno)
        informar(r is not None, f"Curso {cid}: el token puede ver los intentos de cuestionario de un estudiante")
    if scorms:
        partes = (call_moodle_api("mod_scorm_get_scorm_scoes", scormid=scorms[0]["id"]) or {}).get("scoes") or []
        if informar(bool(partes), f"Curso {cid}: el token puede ver la estructura de un SCORM"):
            parte = next((p for p in partes if p.get("launch")), partes[0])
            r = call_moodle_api("mod_scorm_get_scorm_sco_tracks", scoid=parte["id"], userid=alumno, attempt=1)
            informar(r is not None, f"Curso {cid}: el token puede ver el avance de un estudiante en un SCORM")


def _moodle() -> None:
    sitio = call_moodle_api("core_webservice_get_site_info")
    if not informar(bool(sitio), "Conexión con Moodle" + ("" if sitio else ": revisa MOODLE_URL y MOODLE_TOKEN")):
        return
    print(f"         {sitio.get('sitename')} · Moodle {sitio.get('release')}")
    permitidas = {f["name"] for f in sitio.get("functions") or []}
    faltan = [f for f in FUNCIONES if f not in permitidas]
    informar(not faltan, "Funciones del token" + (": pedir " + ", ".join(faltan) if faltan else ""))
    informar(bool(sitio.get("downloadfiles")), "Permiso del token para descargar archivos (material del curso)")
    informar(bool(settings.cursos_activos), "CURSOS_ACTIVOS")
    for cid in settings.cursos_activos:
        _curso(cid)


def _modelo() -> str:
    from agent.llm import llm
    llm.invoke("Responde solo: ok")
    return settings.openrouter_model or ""


def _vectores() -> str:
    from core.embeddings import vector_consulta
    return f"{len(vector_consulta('límites'))} dimensiones"


def _qdrant() -> str:
    from core.vectorial import conectar
    conectar().cliente.get_collections()
    return "responde"


def main() -> int:
    logging.basicConfig(level=logging.ERROR, format="         %(message)s")
    print("Servicios")
    _probar("Base de datos", lambda: f"{fetch_all('SELECT COUNT(*) n FROM estudiantes', ())[0]['n']} estudiantes registrados")
    _probar("Modelo de IA", _modelo)
    _probar("Modelo de búsqueda", _vectores)
    _probar("Qdrant", _qdrant)
    print("Moodle")
    _moodle()
    print(f"\n{'Todo listo.' if not _fallos else f'{_fallos} punto(s) por resolver.'}")
    return 1 if _fallos else 0


if __name__ == "__main__":
    sys.exit(main())
