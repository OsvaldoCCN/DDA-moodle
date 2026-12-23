"""Servicio del Panel de Aprendizaje (LAD).

Única fuente de verdad para los indicadores del estudiante en un curso. La usan:
  - la API HTTP (GET /api/lad)            -> estructura JSON para el frontend
  - la herramienta del agente             -> `resumen_texto()` para el LLM

Antes este cálculo estaba duplicado en agent/api.py y agent/tools.py.
"""
from __future__ import annotations

import json
from datetime import datetime, timedelta
from typing import Any, Dict, List, Optional, Tuple

from core.db import fetch_all, fetch_one

ESTADOS_SCORM_OK = {"completed", "passed", "completado"}
ESTADOS_QUIZ_OK = {"finished", "finalizado"}

# Umbrales de riesgo SRL (porcentaje de logro promedio en cuestionarios)
UMBRAL_RIESGO_ALTO = 64
UMBRAL_RIESGO_MEDIO = 76
PROGRESO_MINIMO = 50

META_NOTA_DEFECTO = 70.0
META_MINUTOS_DEFECTO = 60


# --------------------------------------------------------------------------- utilidades puras
def fecha_iso(v) -> str:
    return str(v)[:19] if v else ""


def parsear_suspend_data(raw) -> Dict[str, Any]:
    """Interpreta suspend_data (JSON en texto) de los paquetes SCORM del curso."""
    try:
        d = json.loads(raw) if isinstance(raw, str) and raw else {}
    except ValueError:
        d = {}
    if not isinstance(d, dict):
        d = {}
    av = d.get("avance") if isinstance(d.get("avance"), dict) else {}
    vistos, total = av.get("vistos"), av.get("total")
    hay_avance = type(vistos) is int and type(total) is int and total > 0
    return {
        "key": d.get("key") or "",
        "pantalla": d.get("screenId") or d.get("pantalla") or "",
        "answers": d.get("answers") if isinstance(d.get("answers"), dict) else {},
        "results": d.get("results") if isinstance(d.get("results"), dict) else {},
        # Exámenes guiados: no tienen preguntas, reportan pasos vistos del desarrollo
        "avance": {"vistos": max(0, min(vistos, total)), "total": total} if hay_avance else None,
    }


def scorm_completado(estado: Optional[str]) -> bool:
    return (estado or "").lower() in ESTADOS_SCORM_OK


def quiz_completado(estado: Optional[str]) -> bool:
    return (estado or "").lower() in ESTADOS_QUIZ_OK


def nivel_riesgo(promedio_pct: float, progreso: int, hay_items: bool) -> str:
    """promedio_pct: logro promedio en cuestionarios (0-100), cada uno sobre su propio máximo."""
    if not hay_items:
        return "medio"
    if promedio_pct < UMBRAL_RIESGO_ALTO or progreso < PROGRESO_MINIMO:
        return "alto"
    if promedio_pct < UMBRAL_RIESGO_MEDIO:
        return "medio"
    return "bajo"


def nombre_seccion(numero: int, nombre: Optional[str]) -> str:
    return nombre or (f"Unidad {numero}" if numero else "General")


# --------------------------------------------------------------------------- consultas
def obtener_estudiante(estudiante_id: int) -> Optional[Dict[str, Any]]:
    return fetch_one("SELECT id, anon_id, nombre FROM estudiantes WHERE id = %s", (estudiante_id,))


def cursos_del_estudiante(estudiante_id: int) -> List[Dict[str, Any]]:
    return fetch_all(
        """SELECT c.moodle_courseid AS course_id, c.nombre_corto, c.nombre_completo
           FROM curso_estudiantes ce
           JOIN cursos c ON c.id = ce.curso_id
           WHERE ce.estudiante_id = %s
           ORDER BY c.moodle_courseid""",
        (estudiante_id,),
    )


def esta_matriculado(estudiante_id: int, course_id: int) -> bool:
    return fetch_one(
        """SELECT 1 AS ok FROM curso_estudiantes ce
           JOIN cursos c ON c.id = ce.curso_id
           WHERE ce.estudiante_id = %s AND c.moodle_courseid = %s""",
        (estudiante_id, course_id),
    ) is not None


def catalogo_actividades(course_id: int) -> List[Dict[str, Any]]:
    return fetch_all(
        """SELECT tipo, instancia_id, nombre, seccion_numero, seccion_nombre, fecha_cierre
           FROM actividades_curso WHERE moodle_courseid = %s""",
        (course_id,),
    )


def secciones_curso(course_id: int) -> List[Dict[str, Any]]:
    return fetch_all(
        """SELECT seccion_numero, nombre FROM secciones_curso
           WHERE moodle_courseid = %s ORDER BY seccion_numero""",
        (course_id,),
    )


def intentos_quiz(estudiante_id: int, course_id: int) -> List[Dict[str, Any]]:
    return fetch_all(
        """SELECT moodle_quizid, numero_intento, estado, nota, nota_maxima, minutos_usados, fecha_registro
           FROM historico_cuestionarios
           WHERE estudiante_id = %s AND moodle_courseid = %s
           ORDER BY moodle_quizid, numero_intento""",
        (estudiante_id, course_id),
    )


def intentos_scorm(estudiante_id: int, course_id: int) -> List[Dict[str, Any]]:
    return fetch_all(
        """SELECT moodle_scormid, numero_intento, estado, tiempo_invertido_segundos, puntaje,
                  suspend_data, fecha_registro
           FROM historico_scorm
           WHERE estudiante_id = %s AND moodle_courseid = %s
           ORDER BY moodle_scormid, numero_intento""",
        (estudiante_id, course_id),
    )


def metas(estudiante_id: int, course_id: int) -> Tuple[float, int]:
    fila = fetch_one(
        """SELECT meta_nota_porcentaje, meta_minutos_semanales FROM resumen_lad_estudiante
           WHERE estudiante_id = %s AND moodle_courseid = %s""",
        (estudiante_id, course_id),
    )
    nota = float(fila["meta_nota_porcentaje"]) if fila and fila["meta_nota_porcentaje"] is not None else META_NOTA_DEFECTO
    minutos = int(fila["meta_minutos_semanales"]) if fila and fila["meta_minutos_semanales"] is not None else META_MINUTOS_DEFECTO
    return nota, minutos


# --------------------------------------------------------------------------- cálculo principal
def construir_lad(
    estudiante: Dict[str, Any],
    course_id: int,
    catalogo: List[Dict[str, Any]],
    secciones: List[Dict[str, Any]],
    filas_quiz: List[Dict[str, Any]],
    filas_scorm: List[Dict[str, Any]],
    meta_nota: float,
    meta_minutos: int,
    ahora: Optional[datetime] = None,
) -> Dict[str, Any]:
    """Cálculo puro (sin BD) del LAD a partir de filas ya consultadas. Facilita las pruebas."""
    ahora = ahora or datetime.now()
    hace_7d = ahora - timedelta(days=7)

    nombres_quiz: Dict[int, str] = {}
    nombres_scorm: Dict[int, str] = {}
    cierres_quiz: Dict[int, int] = {}
    catalogo_scorm: List[Dict[str, Any]] = []
    seccion_de: Dict[tuple, Dict[str, Any]] = {}
    for act in catalogo:
        num = int(act.get("seccion_numero") or 0)
        seccion_de[(act["tipo"], act["instancia_id"])] = {
            "seccion_numero": num, "seccion": nombre_seccion(num, act.get("seccion_nombre"))}
        if act["tipo"] == "quiz":
            nombres_quiz[act["instancia_id"]] = act["nombre"]
            cierres_quiz[act["instancia_id"]] = int(act.get("fecha_cierre") or 0)
        elif act["tipo"] == "scorm":
            nombres_scorm[act["instancia_id"]] = act["nombre"]
            catalogo_scorm.append({
                "scorm_id": act["instancia_id"],
                "nombre": act["nombre"],
                "seccion_numero": int(act.get("seccion_numero") or 0),
                "seccion_nombre": act.get("seccion_nombre"),
            })

    # Cuestionarios
    quizzes: Dict[int, Dict[str, Any]] = {}
    lista_intentos_quiz: List[Dict[str, Any]] = []
    min_semana = 0.0
    for f in filas_quiz:
        qid = f["moodle_quizid"]
        q = quizzes.setdefault(qid, {
            "quiz_id": qid,
            "nombre": nombres_quiz.get(qid, f"Cuestionario {qid}"),
            "mejor_nota": 0.0,
            "nota_maxima": 0.0,
            "intentos": 0,
            "minutos": 0.0,
            "completado": False,
            "fecha_cierre": cierres_quiz.get(qid, 0),
            "ultima_fecha": None,
        })
        nota = float(f["nota"] or 0)
        nmax = float(f["nota_maxima"] or 0)  # puntaje máximo propio del cuestionario (Moodle)
        minutos = float(f["minutos_usados"] or 0)
        q["mejor_nota"] = max(q["mejor_nota"], nota)
        q["nota_maxima"] = nmax or q["nota_maxima"]
        q["intentos"] += 1
        q["minutos"] += minutos
        q["completado"] = q["completado"] or quiz_completado(f["estado"])
        if f["fecha_registro"]:
            q["ultima_fecha"] = f["fecha_registro"]
            if f["fecha_registro"] >= hace_7d:
                min_semana += minutos
        lista_intentos_quiz.append({
            "quiz_id": qid,
            "nombre": q["nombre"],
            "intento": f["numero_intento"],
            "estado": f["estado"] or "",
            "nota": nota,
            "nota_maxima": nmax,
            "minutos": minutos,
            "fecha": fecha_iso(f["fecha_registro"]),
            **seccion_de.get(("quiz", qid), {"seccion_numero": 0, "seccion": "General"}),
        })
    quizzes_lista = sorted(quizzes.values(), key=lambda q: q["quiz_id"])

    # SCORM (completado si algún intento se terminó: volver a intentarlo no quita el avance)
    scorm: Dict[int, Dict[str, Any]] = {}
    lista_intentos_scorm: List[Dict[str, Any]] = []
    for f in filas_scorm:
        sid = f["moodle_scormid"]
        s = scorm.setdefault(sid, {
            "scorm_id": sid, "intentos": 0, "segundos": 0, "puntaje": 0.0,
            "completado": False, "aciertos": 0, "total": 0, "ultima_fecha": None,
        })
        segundos = int(f["tiempo_invertido_segundos"] or 0)
        s["intentos"] += 1
        s["segundos"] += segundos
        s["puntaje"] = max(s["puntaje"], float(f["puntaje"] or 0))
        s["completado"] = s["completado"] or scorm_completado(f["estado"])
        sd = parsear_suspend_data(f["suspend_data"])
        res = list(sd["results"].values())
        s["aciertos"] = sum(1 for v in res if v is True)
        s["total"] = len(res)
        if f["fecha_registro"]:
            s["ultima_fecha"] = f["fecha_registro"]
            if f["fecha_registro"] >= hace_7d:
                min_semana += segundos / 60
        lista_intentos_scorm.append({
            "scorm_id": sid,
            "nombre": nombres_scorm.get(sid, f"Módulo {sid}"),
            "intento": f["numero_intento"],
            "estado": f["estado"] or "",
            "segundos": segundos,
            "key": sd["key"],
            "pantalla": sd["pantalla"],
            "answers": sd["answers"],
            "results": sd["results"],
            "avance": sd["avance"],
            "fecha": fecha_iso(f["fecha_registro"]),
            **seccion_de.get(("scorm", sid), {"seccion_numero": 0, "seccion": "General"}),
        })
    scorm_lista = [
        {
            "scorm_id": s["scorm_id"],
            "nombre": nombres_scorm.get(s["scorm_id"], f"Módulo {s['scorm_id']}"),
            "intentos": s["intentos"],
            "minutos": round(s["segundos"] / 60),
            "segundos": s["segundos"],
            "puntaje": s["puntaje"],
            "aciertos": s["aciertos"],
            "total": s["total"],
            "completado": s["completado"],
            "ultima_fecha": s["ultima_fecha"],
        }
        for s in sorted(scorm.values(), key=lambda s: s["scorm_id"])
    ]

    # Resumen
    # Cada cuestionario tiene su propio puntaje máximo en Moodle: el promedio se expresa como
    # porcentaje de logro (0-100) para no mezclar escalas.
    notas = [q["mejor_nota"] / q["nota_maxima"] * 100 for q in quizzes_lista if q["nota_maxima"]]
    promedio = sum(notas) / len(notas) if notas else 0.0
    quizzes_completados = sum(1 for q in quizzes_lista if q["completado"])
    quizzes_total = max(len(nombres_quiz), len(quizzes_lista))
    scorm_completados = sum(1 for s in scorm_lista if s["completado"])
    scorm_total = max(len(nombres_scorm), len(scorm_lista))
    items = quizzes_total + scorm_total
    hechos = quizzes_completados + scorm_completados
    progreso = round(hechos / items * 100) if items else 0

    # Avance de SCORMs por unidad (lo usa el tutor)
    unidades: Dict[int, Dict[str, Any]] = {}

    def _unidad(num: int, nombre: Optional[str]) -> Dict[str, Any]:
        return unidades.setdefault(num, {
            "seccion_numero": num, "unidad": nombre_seccion(num, nombre),
            "total": 0, "completados": 0, "en_progreso": 0, "pendientes": 0, "scorms": [],
        })

    for sec in secciones:
        _unidad(int(sec["seccion_numero"] or 0), sec["nombre"])

    fuente = list(catalogo_scorm)
    ids_catalogo = {c["scorm_id"] for c in catalogo_scorm}
    fuente += [
        {"scorm_id": s["scorm_id"], "nombre": s["nombre"], "seccion_numero": 0, "seccion_nombre": None}
        for s in scorm_lista if s["scorm_id"] not in ids_catalogo
    ]
    for item in fuente:
        u = _unidad(item["seccion_numero"], item.get("seccion_nombre"))
        est_s = scorm.get(item["scorm_id"])
        if est_s and est_s["completado"]:
            estado_u = "completado"; u["completados"] += 1
        elif est_s:
            estado_u = "en_progreso"; u["en_progreso"] += 1
        else:
            estado_u = "pendiente"; u["pendientes"] += 1
        u["total"] += 1
        u["scorms"].append({"scorm_id": item["scorm_id"], "nombre": item["nombre"], "estado": estado_u})

    scorm_por_unidad = []
    for num in sorted(unidades):
        u = unidades[num]
        if u["total"] <= 0:
            continue
        u["scorms"].sort(key=lambda x: x["scorm_id"])
        u["porcentaje"] = round(u["completados"] / u["total"] * 100)
        scorm_por_unidad.append(u)

    tiempo_scorm_min = sum(s["minutos"] for s in scorm_lista)
    tiempo_quiz_min = round(sum(q["minutos"] for q in quizzes_lista))

    return {
        "estudiante": {"id": estudiante["id"], "anon_id": estudiante["anon_id"]},
        "course_id": course_id,
        "resumen": {
            "promedio_quizzes_pct": round(promedio),
            "quizzes_completados": quizzes_completados,
            "quizzes_total": quizzes_total,
            "scorm_completados": scorm_completados,
            "scorm_total": scorm_total,
            "scorm_iniciados": len(scorm_lista),
            "tiempo_scorm_min": tiempo_scorm_min,
            "tiempo_quiz_min": tiempo_quiz_min,
            "tiempo_total_min": tiempo_scorm_min + tiempo_quiz_min,
            "tiempo_semana_min": round(min_semana, 1),
            "progreso": progreso,
            "riesgo": nivel_riesgo(promedio, progreso, bool(items)),
            "meta_nota_porcentaje": meta_nota,
            "meta_minutos_semanales": meta_minutos,
        },
        "quizzes": quizzes_lista,
        "scorm": scorm_lista,
        "scorm_por_unidad": scorm_por_unidad,
        "intentos_scorm": lista_intentos_scorm,
        "intentos_quiz": lista_intentos_quiz,
    }


def obtener_lad(estudiante_id: int, course_id: int) -> Optional[Dict[str, Any]]:
    """Consulta la BD y arma el LAD. Devuelve None si el estudiante no existe."""
    est = obtener_estudiante(estudiante_id)
    if not est:
        return None
    meta_nota, meta_minutos = metas(estudiante_id, course_id)
    return construir_lad(
        est,
        course_id,
        catalogo_actividades(course_id),
        secciones_curso(course_id),
        intentos_quiz(estudiante_id, course_id),
        intentos_scorm(estudiante_id, course_id),
        meta_nota,
        meta_minutos,
    )


def serializar_lad(lad: Dict[str, Any]) -> Dict[str, Any]:
    """Quita campos internos (datetime) antes de enviar el LAD como JSON."""
    salida = dict(lad)
    salida["quizzes"] = [
        {k: v for k, v in q.items() if k != "ultima_fecha"} for q in lad["quizzes"]
    ]
    salida["scorm"] = [
        {k: v for k, v in s.items() if k not in ("ultima_fecha", "segundos")} for s in lad["scorm"]
    ]
    return salida


def resumen_texto(lad: Dict[str, Any]) -> str:
    """Versión en texto del LAD para el contexto del LLM (sin identificadores personales)."""
    r = lad["resumen"]
    lineas = [
        "=== PANEL DE APRENDIZAJE DEL ESTUDIANTE ===",
        f"- SCORMs completados: {r['scorm_completados']}/{r['scorm_total']}",
        f"- Cuestionarios completados: {r['quizzes_completados']}/{r['quizzes_total']}",
        f"- Logro promedio en cuestionarios: {r['promedio_quizzes_pct']} % (mejor intento de cada uno)",
        f"- Tiempo total de estudio: {r['tiempo_total_min']} min "
        f"(SCORMs: {r['tiempo_scorm_min']} min, cuestionarios: {r['tiempo_quiz_min']} min)",
        f"- Tiempo en los últimos 7 días: {r['tiempo_semana_min']} min "
        f"(meta semanal: {r['meta_minutos_semanales']} min)",
        f"- Progreso general: {r['progreso']}% | Nivel de riesgo SRL: {r['riesgo']}",
    ]
    # Solo agregados por sección: el detalle por actividad lo entregan las herramientas
    # consultar_esfuerzo_scorm y consultar_rendimiento_cuestionarios (menos tokens y latencia)
    unidades = [u for u in lad.get("scorm_por_unidad", []) if u.get("total")]
    if unidades:
        lineas += ["", "SCORMs por sección (completados/total):"]
        lineas += [f"  * {u['unidad']}: {u['completados']}/{u['total']}"
                   + (f", {u['en_progreso']} en progreso" if u.get("en_progreso") else "") for u in unidades]
    hechos = [q for q in lad["quizzes"] if q["intentos"]]
    if hechos:
        lineas += ["", "Cuestionarios rendidos (mejor nota):"]
        lineas += [f"  * {q['nombre']}: {q['mejor_nota']:g}/{q['nota_maxima']:g} puntos en {q['intentos']} intento(s)"
                   for q in hechos]
    return "\n".join(lineas)
