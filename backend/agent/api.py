"""
API HTTP para el frontend. Ubicación: backend/agent/api.py (junto a graph.py, tools.py, etc.,
porque el proyecto usa imports planos como `from graph import app`).

Ejecutar (desde backend/agent):
    pip install fastapi uvicorn
    uvicorn api:api --reload --port 8000
"""
import json
import logging
import os
from datetime import datetime, timedelta
from typing import Any, Dict, List, Optional

from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
from langchain_core.messages import HumanMessage

from graph import app as grafo
from tools import obtener_conexion

logger = logging.getLogger(__name__)

NOTA_MAX = float(os.getenv("NOTA_MAX", "7"))          # escala de notas de tus cuestionarios
UMBRAL_NOTA = NOTA_MAX * 0.57                         # 57% (equivale a 4,0 en escala 1 a 7)
ESTADOS_SCORM_OK = {"completed", "passed", "completado"}
ESTADOS_QUIZ_OK = {"finished", "finalizado"}

api = FastAPI(title="Tutor Socrático SRL")
api.add_middleware(
    CORSMiddleware,
    allow_origins=os.getenv("CORS_ORIGINS", "http://localhost:5500,http://127.0.0.1:5500,http://localhost:8080").split(","),
    allow_methods=["*"],
    allow_headers=["*"],
)


class LoginIn(BaseModel):
    estudiante_id: int
    course_id: Optional[int] = None


class ChatIn(BaseModel):
    estudiante_id: int
    course_id: int
    mensaje: str
    session_id: Optional[str] = None


class MetasIn(BaseModel):
    estudiante_id: int
    course_id: int
    meta_nota_porcentaje: float
    meta_minutos_semanales: int


def _fecha(v) -> str:
    return str(v)[:19] if v else ""


def _parsear_sd(raw) -> Dict[str, Any]:
    """Interpreta suspend_data (JSON en texto). Devuelve key, screenId, answers y results."""
    try:
        d = json.loads(raw) if isinstance(raw, str) and raw else {}
    except ValueError:
        d = {}
    if not isinstance(d, dict):
        d = {}
    return {
        "key": d.get("key") or "",
        "pantalla": d.get("screenId") or "",
        "answers": d.get("answers") if isinstance(d.get("answers"), dict) else {},
        "results": d.get("results") if isinstance(d.get("results"), dict) else {},
    }


def _consulta(sql: str, params: tuple = ()):
    con = obtener_conexion()
    try:
        cur = con.cursor(dictionary=True)
        cur.execute(sql, params)
        filas = cur.fetchall()
        cur.close()
        return filas
    finally:
        con.close()


def _estudiante(estudiante_id: int) -> Dict[str, Any]:
    filas = _consulta("SELECT id, anon_id FROM estudiantes WHERE id = %s", (estudiante_id,))
    if not filas:
        raise HTTPException(status_code=404, detail="No existe un estudiante con ese ID.")
    return filas[0]


def _obtener_historial(estudiante_id: int, course_id: int) -> List[Dict[str, str]]:
    _estudiante(estudiante_id)
    filas = _consulta(
        """SELECT mensaje_usuario, respuesta_agente, contexto_srl_inyectado
           FROM interacciones_bot
           WHERE estudiante_id = %s AND moodle_courseid = %s
           ORDER BY id DESC LIMIT 20""",
        (estudiante_id, course_id),
    )
    salida = []
    for f in reversed(filas):
        salida.append({"rol": "user", "texto": f["mensaje_usuario"], "fase": ""})
        salida.append({"rol": "bot", "texto": f["respuesta_agente"], "fase": f["contexto_srl_inyectado"] or ""})
    return salida


@api.post("/api/login")
def login(datos: LoginIn):
    return _estudiante(datos.estudiante_id)


@api.get("/api/lad/{estudiante_id}")
def lad(estudiante_id: int, course_id: int = Query(..., description="ID del curso en Moodle (moodle_courseid)")):
    est = _estudiante(estudiante_id)

    # Catálogo de nombres y secciones de actividades del curso
    nombres_quiz: Dict[int, str] = {}
    nombres_scorm: Dict[int, str] = {}
    catalogo_scorm: List[Dict[str, Any]] = []
    try:
        acts = _consulta(
            """SELECT tipo, instancia_id, nombre, seccion_numero, seccion_nombre
               FROM actividades_curso WHERE moodle_courseid = %s""",
            (course_id,),
        )
    except Exception:
        acts = [
            {**a, "seccion_numero": 0, "seccion_nombre": None}
            for a in _consulta(
                "SELECT tipo, instancia_id, nombre FROM actividades_curso WHERE moodle_courseid = %s",
                (course_id,),
            )
        ]

    for act in acts:
        if act["tipo"] == "quiz":
            nombres_quiz[act["instancia_id"]] = act["nombre"]
        elif act["tipo"] == "scorm":
            nombres_scorm[act["instancia_id"]] = act["nombre"]
            catalogo_scorm.append({
                "scorm_id": act["instancia_id"],
                "nombre": act["nombre"],
                "seccion_numero": act.get("seccion_numero") or 0,
                "seccion_nombre": act.get("seccion_nombre"),
            })

    # Cuestionarios: mejor nota por quiz en el curso
    quizzes: Dict[int, Dict[str, Any]] = {}
    intentos_quiz: List[Dict[str, Any]] = []
    hace_7d = datetime.now() - timedelta(days=7)
    min_semana = 0.0
    for f in _consulta(
        """SELECT moodle_quizid, numero_intento, estado, nota, nota_maxima, minutos_usados, fecha_registro
           FROM historico_cuestionarios
           WHERE estudiante_id = %s AND moodle_courseid = %s
           ORDER BY moodle_quizid, numero_intento""",
        (estudiante_id, course_id),
    ):
        qid = f["moodle_quizid"]
        q = quizzes.setdefault(
            qid,
            {
                "quiz_id": qid,
                "nombre": nombres_quiz.get(qid, f"Quiz {qid}"),
                "mejor_nota": 0.0,
                "intentos": 0,
                "minutos": 0.0,
                "completado": False,
            },
        )
        q["mejor_nota"] = max(q["mejor_nota"], float(f["nota"] or 0))
        q["intentos"] += 1
        q["minutos"] += float(f["minutos_usados"] or 0)
        q["completado"] = q["completado"] or (f["estado"] or "").lower() in ESTADOS_QUIZ_OK
        nmax = float(f["nota_maxima"] or 0) or NOTA_MAX
        intentos_quiz.append({
            "quiz_id": qid,
            "nombre": q["nombre"],
            "intento": f["numero_intento"],
            "estado": f["estado"] or "",
            "nota": float(f["nota"] or 0),
            "nota_maxima": nmax,
            "minutos": float(f["minutos_usados"] or 0),
            "fecha": _fecha(f["fecha_registro"]),
        })
        if f["fecha_registro"] and f["fecha_registro"] >= hace_7d:
            min_semana += float(f["minutos_usados"] or 0)
    quizzes_lista = sorted(quizzes.values(), key=lambda q: q["quiz_id"])

    # SCORM: tiempo sumado, mejor puntaje y estado del último intento por módulo en el curso
    scorm: Dict[int, Dict[str, Any]] = {}
    intentos_scorm: List[Dict[str, Any]] = []
    for f in _consulta(
        """SELECT moodle_scormid, numero_intento, estado, tiempo_invertido_segundos, puntaje,
                  suspend_data, fecha_registro
           FROM historico_scorm
           WHERE estudiante_id = %s AND moodle_courseid = %s
           ORDER BY moodle_scormid, numero_intento""",
        (estudiante_id, course_id),
    ):
        sid = f["moodle_scormid"]
        s = scorm.setdefault(
            sid,
            {"scorm_id": sid, "intentos": 0, "segundos": 0, "puntaje": 0.0, "completado": False},
        )
        s["intentos"] += 1
        s["segundos"] += int(f["tiempo_invertido_segundos"] or 0)
        s["puntaje"] = max(s["puntaje"], float(f["puntaje"] or 0))
        s["completado"] = (f["estado"] or "").lower() in ESTADOS_SCORM_OK  # el último intento manda
        sd = _parsear_sd(f["suspend_data"])
        res = list(sd["results"].values())
        s["aciertos"] = sum(1 for v in res if v is True)
        s["total"] = len(res)  # del último intento
        intentos_scorm.append({
            "scorm_id": sid,
            "nombre": nombres_scorm.get(sid, f"Módulo SCORM {sid}"),
            "intento": f["numero_intento"],
            "estado": f["estado"] or "",
            "segundos": int(f["tiempo_invertido_segundos"] or 0),
            "key": sd["key"],
            "pantalla": sd["pantalla"],
            "answers": sd["answers"],
            "results": sd["results"],
            "fecha": _fecha(f["fecha_registro"]),
        })
        if f["fecha_registro"] and f["fecha_registro"] >= hace_7d:
            min_semana += int(f["tiempo_invertido_segundos"] or 0) / 60
    scorm_lista = [
        {
            "scorm_id": s["scorm_id"],
            "nombre": nombres_scorm.get(s["scorm_id"], f"Módulo SCORM {s['scorm_id']}"),
            "intentos": s["intentos"],
            "minutos": round(s["segundos"] / 60),
            "puntaje": s["puntaje"],
            "aciertos": s.get("aciertos", 0),
            "total": s.get("total", 0),
            "completado": s["completado"],
        }
        for s in sorted(scorm.values(), key=lambda s: s["scorm_id"])
    ]

    # Metas de planeación del estudiante en el curso (si existen)
    metas_rows = _consulta(
        """SELECT meta_nota_porcentaje, meta_minutos_semanales
           FROM resumen_lad_estudiante
           WHERE estudiante_id = %s AND moodle_courseid = %s""",
        (estudiante_id, course_id),
    )
    meta_nota = float(metas_rows[0]["meta_nota_porcentaje"]) if metas_rows and metas_rows[0]["meta_nota_porcentaje"] is not None else 70.0
    meta_minutos = int(metas_rows[0]["meta_minutos_semanales"]) if metas_rows and metas_rows[0]["meta_minutos_semanales"] is not None else 60

    # Resumen calculado al vuelo para el curso
    notas = [q["mejor_nota"] for q in quizzes_lista]
    promedio = sum(notas) / len(notas) if notas else 0.0
    quizzes_completados = sum(1 for q in quizzes_lista if q["completado"])
    quizzes_total = max(len(nombres_quiz), len(quizzes_lista))
    scorm_completados = sum(1 for s in scorm_lista if s["completado"])
    scorm_total = max(len(nombres_scorm), len(scorm_lista))

    items = quizzes_total + scorm_total
    hechos = quizzes_completados + scorm_completados
    progreso = round(hechos / items * 100) if items else 0
    if not items or promedio < NOTA_MAX * 0.64 or progreso < 50:
        riesgo = "alto" if items else "medio"
    elif promedio < NOTA_MAX * 0.76:
        riesgo = "medio"
    else:
        riesgo = "bajo"

    # Avance de SCORMs agrupado por unidad/sección del curso (incluye todas las secciones)
    unidades_map: Dict[int, Dict[str, Any]] = {}
    try:
        secciones_rows = _consulta(
            """SELECT seccion_numero, nombre
               FROM secciones_curso
               WHERE moodle_courseid = %s
               ORDER BY seccion_numero""",
            (course_id,),
        )
    except Exception:
        secciones_rows = []

    for sec in secciones_rows:
        snum = int(sec["seccion_numero"] or 0)
        unidades_map[snum] = {
            "seccion_numero": snum,
            "unidad": sec["nombre"] or (f"Unidad {snum}" if snum else "General"),
            "total": 0,
            "completados": 0,
            "en_progreso": 0,
            "pendientes": 0,
            "scorms": [],
        }

    ids_en_catalogo = set()
    fuente_scorms = list(catalogo_scorm)
    for c in fuente_scorms:
        ids_en_catalogo.add(c["scorm_id"])
    for s in scorm_lista:
        if s["scorm_id"] not in ids_en_catalogo:
            fuente_scorms.append({
                "scorm_id": s["scorm_id"],
                "nombre": s["nombre"],
                "seccion_numero": 0,
                "seccion_nombre": "General",
            })

    for item in fuente_scorms:
        sid = item["scorm_id"]
        sec_num = int(item.get("seccion_numero") or 0)
        sec_nom = item.get("seccion_nombre") or (f"Unidad {sec_num}" if sec_num else "General")
        u = unidades_map.setdefault(
            sec_num,
            {
                "seccion_numero": sec_num,
                "unidad": sec_nom,
                "total": 0,
                "completados": 0,
                "en_progreso": 0,
                "pendientes": 0,
                "scorms": [],
            },
        )
        est_s = scorm.get(sid)
        if est_s and est_s["completado"]:
            estado_u = "completado"
            u["completados"] += 1
        elif est_s:
            estado_u = "en_progreso"
            u["en_progreso"] += 1
        else:
            estado_u = "pendiente"
            u["pendientes"] += 1
        u["total"] += 1
        u["scorms"].append({
            "scorm_id": sid,
            "nombre": item["nombre"],
            "estado": estado_u,
        })

    scorm_por_unidad = []
    for sec_num in sorted(unidades_map.keys()):
        u = unidades_map[sec_num]
        if u["total"] <= 0:
            continue
        u["scorms"].sort(key=lambda x: x["scorm_id"])
        u["porcentaje"] = round(u["completados"] / u["total"] * 100)
        scorm_por_unidad.append(u)

    tiempo_scorm_min = sum(s["minutos"] for s in scorm_lista)
    tiempo_quiz_min = round(sum(q["minutos"] for q in quizzes_lista))

    return {
        "estudiante": est,
        "course_id": course_id,
        "resumen": {
            "promedio_quizzes": round(promedio, 1),
            "quizzes_completados": quizzes_completados,
            "quizzes_total": quizzes_total,
            "scorm_completados": scorm_completados,
            "scorm_total": scorm_total,
            "scorm_iniciados": len(scorm_lista),
            "tiempo_scorm_min": tiempo_scorm_min,
            "tiempo_total_min": tiempo_scorm_min + tiempo_quiz_min,
            "tiempo_semana_min": round(min_semana, 1),
            "progreso": progreso,
            "riesgo": riesgo,
            "nota_max": NOTA_MAX,
            "meta_nota_porcentaje": meta_nota,
            "meta_minutos_semanales": meta_minutos,
        },
        "quizzes": [
            {
                "quiz_id": q["quiz_id"],
                "nombre": q["nombre"],
                "mejor_nota": q["mejor_nota"],
                "intentos": q["intentos"],
                "minutos": round(q["minutos"]),
                "completado": q["completado"],
            }
            for q in quizzes_lista
        ],
        "scorm": scorm_lista,
        "scorm_por_unidad": scorm_por_unidad,
        "intentos_scorm": intentos_scorm,
        "intentos_quiz": intentos_quiz,
    }


@api.put("/api/metas")
def guardar_metas(datos: MetasIn):
    """Guarda las metas de planeación del estudiante (fase de Planeación) en resumen_lad_estudiante."""
    _estudiante(datos.estudiante_id)
    nota = min(100.0, max(1.0, datos.meta_nota_porcentaje))
    minutos = min(10080, max(1, datos.meta_minutos_semanales))
    con = obtener_conexion()
    try:
        cur = con.cursor()
        cur.execute(
            """INSERT INTO resumen_lad_estudiante
               (estudiante_id, moodle_courseid, meta_nota_porcentaje, meta_minutos_semanales)
               VALUES (%s, %s, %s, %s)
               ON DUPLICATE KEY UPDATE
                 meta_nota_porcentaje = VALUES(meta_nota_porcentaje),
                 meta_minutos_semanales = VALUES(meta_minutos_semanales)""",
            (datos.estudiante_id, datos.course_id, nota, minutos),
        )
        con.commit()
        cur.close()
    finally:
        con.close()
    return {"meta_nota_porcentaje": nota, "meta_minutos_semanales": minutos}


@api.post("/api/chat")
def chat(datos: ChatIn):
    _estudiante(datos.estudiante_id)
    mensaje = datos.mensaje.strip()
    if not mensaje:
        raise HTTPException(status_code=400, detail="El mensaje está vacío.")

    # Thread ID único por estudiante, curso y sesión para iniciar chats limpios sin mezclar sesiones
    thread_id = f"est_{datos.estudiante_id}_curso_{datos.course_id}"
    if datos.session_id:
        thread_id = f"{thread_id}_ses_{datos.session_id}"
    config = {"configurable": {"thread_id": thread_id}}

    estado_entrada = {
        "messages": [HumanMessage(content=mensaje)],
        "estudiante_id": datos.estudiante_id,
        "moodle_courseid": datos.course_id,
        "curso_id": datos.course_id,
        "tipo_interaccion": "reactiva",
        "user_message": mensaje,
    }

    try:
        nuevo = grafo.invoke(estado_entrada, config=config)
    except Exception as e:
        logger.exception("Falló el agente")
        raise HTTPException(status_code=502, detail="El tutor no pudo responder en este momento.") from e

    respuesta = nuevo["messages"][-1].content
    fase = nuevo.get("fase_srl_actual", "indefinida")
    juez = nuevo.get("evaluacion_juez", {}).get("estado", "aprobado")

    # Guarda la interacción aislada por estudiante y curso
    try:
        con = obtener_conexion()
        cur = con.cursor()
        cur.execute(
            """INSERT INTO interacciones_bot
               (estudiante_id, moodle_courseid, mensaje_usuario, respuesta_agente, contexto_srl_inyectado)
               VALUES (%s, %s, %s, %s, %s)""",
            (datos.estudiante_id, datos.course_id, mensaje, respuesta, fase),
        )
        con.commit()
        cur.close()
        con.close()
    except Exception:
        logger.exception("No se pudo guardar la interacción")

    return {"respuesta": respuesta, "fase": fase, "juez": juez}


@api.get("/api/chat/historial")
def chat_historial(
    estudiante_id: int = Query(..., description="ID del estudiante"),
    course_id: int = Query(..., description="ID del curso en Moodle"),
):
    return _obtener_historial(estudiante_id, course_id)


@api.get("/api/historial/{estudiante_id}")
def historial(
    estudiante_id: int,
    course_id: int = Query(..., description="ID del curso en Moodle"),
):
    return _obtener_historial(estudiante_id, course_id)


# Opcional: sirve el frontend desde el mismo servidor (http://localhost:8000). Debe ir al final.
_FRONT = os.path.join(os.path.dirname(__file__), "..", "..", "frontend")
if os.path.isdir(_FRONT):
    api.mount("/", StaticFiles(directory=_FRONT, html=True), name="frontend")
