"""Trae de Moodle lo último de UN estudiante en el momento, para el chat y el panel.

La sincronización automática pasa cada cierto rato; esto cubre a quien acaba de terminar algo. Para no recargar
Moodle hay una espera mínima entre actualizaciones, un tope de estudiantes a la vez y un plazo total.
"""
from __future__ import annotations

import logging
import re
import threading
import time
import unicodedata
from typing import Any, Dict, List, Optional, Tuple

from core.db import conexion_directa, fetch_all
from services import uso
from sync import comun
from sync.moodle_client import MoodleNoDisponible, consultar, plazo

logger = logging.getLogger(__name__)

ACTUALIZADO, RECIENTE, NO_DISPONIBLE = "actualizado", "reciente", "no_disponible"
ESPERA_TODO_S = 180        # entre actualizaciones de todas sus actividades
ESPERA_ACTIVIDAD_S = 30    # entre actualizaciones de una misma actividad
A_LA_VEZ = 4
ACCESOS_S = 15             # la lista de últimos accesos sirve para todo el curso

_turnos = threading.BoundedSemaphore(A_LA_VEZ)
_cerrojo = threading.Lock()
_ultimas: Dict[Tuple, Tuple[float, Dict[str, Any]]] = {}

_VACIAS = {"el", "la", "los", "las", "de", "del", "y", "en", "un", "una", "mi", "scorm", "cuestionario", "quiz"}
Estado = Dict[Tuple[str, int, int], Tuple]


def _palabras(texto: str) -> set:
    plano = unicodedata.normalize("NFD", (texto or "").lower())
    plano = "".join(c for c in plano if unicodedata.category(c) != "Mn")
    return set(re.findall(r"[a-z0-9]+", plano)) - _VACIAS


def elegir_actividad(nombre: str, catalogo: List[Dict[str, Any]]) -> Optional[Dict[str, Any]]:
    """La actividad que nombra el estudiante, solo si no hay dudas; si no, None (se revisan todas)."""
    buscadas = _palabras(nombre)
    if not buscadas:
        return None
    exactas = [a for a in catalogo if _palabras(a["nombre"]) == buscadas]
    posibles = exactas or [a for a in catalogo if buscadas <= _palabras(a["nombre"])]
    return posibles[0] if len(posibles) == 1 else None


def comparar(antes: Estado, despues: Estado, nombres: Dict[Tuple[str, int], str]) -> List[Dict[str, Any]]:
    """Intentos nuevos o que avanzaron."""
    return [{"tipo": t, "nombre": nombres.get((t, i), "actividad"), "intento": n, "estado": v[0],
             "minutos": round(float(v[1] or 0), 1), "nuevo": (t, i, n) not in antes}
            for (t, i, n), v in sorted(despues.items()) if antes.get((t, i, n)) != v]


def _leer_estado(cur, estudiante_id: int, course_id: int) -> Estado:
    estado: Estado = {}
    cur.execute("""SELECT moodle_scormid i, numero_intento n, estado e, tiempo_invertido_segundos / 60 m, fecha_registro f, suspend_data d
                   FROM historico_scorm WHERE estudiante_id = %s AND moodle_courseid = %s""", (estudiante_id, course_id))
    for r in cur.fetchall():
        estado[("scorm", r["i"], r["n"])] = (r["e"], r["m"], r["f"], r["d"])
    cur.execute("""SELECT moodle_quizid i, numero_intento n, estado e, minutos_usados m, nota
                   FROM historico_cuestionarios WHERE estudiante_id = %s AND moodle_courseid = %s""", (estudiante_id, course_id))
    for r in cur.fetchall():
        estado[("quiz", r["i"], r["n"])] = (r["e"], r["m"], r["nota"])
    return estado


def _hay_novedades(est: Dict[str, Any], course_id: int) -> bool:
    accesos = comun.recordar(("accesos", course_id), ACCESOS_S, lambda: {
        u["id"]: u.get("lastcourseaccess")
        for u in consultar("core_enrol_get_enrolled_users", courseid=course_id) or [] if u.get("id")})
    if not accesos:  # Moodle rechazó la consulta: no se puede saber
        return True
    return est["moodle_userid"] in accesos and comun.hay_novedades(accesos[est["moodle_userid"]], est["sincronizado_ts"])


def _traer(est: Dict[str, Any], course_id: int, catalogo: List[Dict[str, Any]], una: Optional[Dict[str, Any]],
           plazo_s: float, solo_si_entro: bool) -> List[Dict[str, Any]]:
    if solo_si_entro and una is None and not _hay_novedades(est, course_id):
        return []
    actividades = [una] if una else catalogo
    quizzes = [a for a in actividades if a["tipo"] == "quiz"]
    puntajes = comun.puntajes_quiz(course_id) if quizzes else {}
    con = conexion_directa()
    cur = con.cursor(dictionary=True)
    try:
        with comun.bloqueo(con, cur, est["id"], course_id, espera_s=int(plazo_s)):
            inicio = int(time.time())
            antes = _leer_estado(cur, est["id"], course_id)
            comun.sincronizar_estudiante(
                cur, est, course_id,
                [{"quiz_id": q["instancia_id"], "puntaje_maximo": puntajes.get(q["instancia_id"])} for q in quizzes],
                [{"scorm_id": a["instancia_id"]} for a in actividades if a["tipo"] == "scorm"], completo=False)
            despues = _leer_estado(cur, est["id"], course_id)
            if una is None:
                comun.marcar_sincronizado(cur, est["id"], course_id, inicio)
            con.commit()
    finally:
        cur.close()
        con.close()
    return comparar(antes, despues, {(a["tipo"], a["instancia_id"]): a["nombre"] for a in catalogo})


def actualizar(estudiante_id: int, course_id: int, actividad: str = "", origen: str = "chat",
               plazo_s: float = 10) -> Dict[str, Any]:
    """Devuelve {estado, actividad (la que se revisó, o None si fueron todas), cambios}. Nunca lanza."""
    una = None
    try:
        filas = fetch_all(
            """SELECT e.id, e.moodle_userid, ce.sincronizado_ts FROM estudiantes e
               JOIN curso_estudiantes ce ON ce.estudiante_id = e.id JOIN cursos c ON c.id = ce.curso_id
               WHERE e.id = %s AND c.moodle_courseid = %s""", (estudiante_id, course_id))
        catalogo = fetch_all("SELECT tipo, instancia_id, nombre FROM actividades_curso WHERE moodle_courseid = %s", (course_id,))
        if not filas:
            return {"estado": NO_DISPONIBLE, "actividad": None, "cambios": []}
        una = elegir_actividad(actividad, catalogo)
    except Exception:
        logger.exception("No se pudo preparar la actualización")
        return {"estado": NO_DISPONIBLE, "actividad": None, "cambios": []}

    nombre = una["nombre"] if una else None
    clave = (estudiante_id, course_id, una and (una["tipo"], una["instancia_id"]))
    ahora = time.monotonic()
    with _cerrojo:
        for k in [k for k, (t, _) in _ultimas.items() if ahora - t > ESPERA_TODO_S]:
            del _ultimas[k]
        previa = _ultimas.get(clave)
        if previa and ahora - previa[0] < (ESPERA_ACTIVIDAD_S if una else ESPERA_TODO_S):
            r = previa[1]
            return {**r, "estado": RECIENTE if r["estado"] == ACTUALIZADO else r["estado"]}
        # Se reserva antes de consultar: dos pedidos seguidos no hacen el trabajo dos veces
        _ultimas[clave] = (ahora, {"estado": NO_DISPONIBLE, "actividad": nombre, "cambios": []})

    resultado = {"estado": NO_DISPONIBLE, "actividad": nombre, "cambios": []}
    if _turnos.acquire(timeout=2):
        try:
            with plazo(plazo_s):
                resultado["cambios"] = _traer(filas[0], course_id, catalogo, una, plazo_s, origen == "panel")
            resultado["estado"] = ACTUALIZADO
        except (MoodleNoDisponible, TimeoutError) as e:
            logger.warning("No se pudo actualizar desde Moodle: %s", e)
        except Exception:
            logger.exception("Falló la actualización desde Moodle")
        finally:
            _turnos.release()
    with _cerrojo:
        _ultimas[clave] = (time.monotonic(), resultado)
    uso.registrar(estudiante_id, "actualizacion_moodle", course_id,
                  {"origen": origen, "estado": resultado["estado"], "actividad": nombre, "cambios": len(resultado["cambios"])})
    return resultado


_ESTADOS = {"completed": "completado", "passed": "completado", "finished": "terminado", "incomplete": "sin terminar",
            "inprogress": "en curso", "failed": "no aprobado"}


def texto(r: Dict[str, Any]) -> str:
    """Resultado para el tutor."""
    if r["estado"] == NO_DISPONIBLE:
        return ("IMPORTANTE: Moodle no respondió, así que NO ves lo que acaba de hacer. Empieza por decírselo, y que puede "
                "demorar un rato en aparecer. Los demás datos de este turno son ANTERIORES: no los presentes como lo que "
                "acaba de hacer ni afirmes que no lo hizo.")
    alcance = f"«{r['actividad']}»" if r["actividad"] else "todas sus actividades"
    if r["cambios"]:
        detalle = "; ".join(f"«{c['nombre']}», intento {c['intento']}: {_ESTADOS.get(c['estado'], c['estado'])}, "
                            f"{c['minutos']:g} min" for c in r["cambios"][:6])
        return f"Datos recién traídos de Moodle ({alcance}). Novedades: {detalle}."
    if r["estado"] == RECIENTE:
        return (f"Moodle se revisó hace un momento ({alcance}) y no había nada nuevo. Si acaba de terminar algo, pregúntale "
                "qué SCORM o cuestionario fue, para revisar ese. No afirmes que no lo hizo.")
    return (f"Datos recién traídos de Moodle ({alcance}): no aparece nada nuevo. Si dice que acaba de terminar algo, "
            "puede que no haya salido bien del SCORM: sugiérele abrirlo, salir con su botón y avisarte. No afirmes que no lo hizo.")
