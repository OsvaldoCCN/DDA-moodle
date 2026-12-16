"""API HTTP del Diario de Aprendizaje (FastAPI).

Ejecutar desde backend/:
    uvicorn api.main:app --reload --port 8000

Todas las rutas (salvo login y health) requieren `Authorization: Bearer <token>`.
El estudiante se obtiene SIEMPRE del token, nunca de parámetros enviados por el cliente.
"""
from __future__ import annotations

import logging
from typing import Optional

from fastapi import Depends, FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from fastapi.staticfiles import StaticFiles
from langchain_core.messages import HumanMessage
from pydantic import BaseModel, Field

from api.deps import Sesion, curso_autorizado, sesion_completa, sesion_cualquiera, verificar_matricula
from core.config import PROJECT_DIR, settings
from core.db import DatabaseError, execute, fetch_all
from services import auth as auth_service
from services import lad as lad_service
from services import progreso as progreso_service

logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(name)s: %(message)s")
logger = logging.getLogger(__name__)

MAX_MENSAJE = 2000

app = FastAPI(title="Diario de Aprendizaje · Tutor SRL", version="2.0.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_methods=["GET", "POST", "PUT"],
    allow_headers=["Authorization", "Content-Type"],
)


@app.exception_handler(DatabaseError)
async def _db_error(_: Request, __: DatabaseError):
    return JSONResponse(status_code=503, content={"detail": "El servicio de datos no está disponible. Intenta más tarde."})


# --------------------------------------------------------------------------- modelos
class LoginIn(BaseModel):
    email: str = Field(..., min_length=3, max_length=255)
    password: str = Field(..., min_length=1, max_length=256)


class CambioClaveIn(BaseModel):
    clave_actual: str = Field(..., min_length=1, max_length=256)
    clave_nueva: str = Field(..., min_length=1, max_length=256)


class MetasIn(BaseModel):
    course_id: int = Field(..., ge=1)
    meta_nota_porcentaje: float = Field(..., ge=1, le=100)
    meta_minutos_semanales: int = Field(..., ge=1, le=10080)


class ChatIn(BaseModel):
    course_id: int = Field(..., ge=1)
    mensaje: str = Field(..., min_length=1, max_length=MAX_MENSAJE)
    session_id: Optional[str] = Field(None, max_length=64, pattern=r"^[A-Za-z0-9_-]*$")


# --------------------------------------------------------------------------- auth
@app.get("/api/health")
def health():
    return {"ok": True}


@app.post("/api/auth/login")
def login(datos: LoginIn, request: Request):
    origen = request.client.host if request.client else ""
    try:
        r = auth_service.iniciar_sesion(datos.email, datos.password, origen)
    except auth_service.AuthError as e:
        raise HTTPException(e.status, e.mensaje)
    return {"token": r.token, "debe_cambiar_clave": r.debe_cambiar_clave}


@app.post("/api/auth/cambiar-clave")
def cambiar_clave(datos: CambioClaveIn, sesion: Sesion = Depends(sesion_cualquiera)):
    try:
        token = auth_service.cambiar_clave(sesion.estudiante_id, datos.clave_actual, datos.clave_nueva)
    except auth_service.AuthError as e:
        raise HTTPException(e.status, e.mensaje)
    return {"token": token}


@app.get("/api/me")
def me(sesion: Sesion = Depends(sesion_completa)):
    est = lad_service.obtener_estudiante(sesion.estudiante_id)
    if not est:
        raise HTTPException(401, "Sesión no válida.")
    return {"estudiante": est, "cursos": lad_service.cursos_del_estudiante(sesion.estudiante_id)}


# --------------------------------------------------------------------------- panel
@app.get("/api/lad")
def lad(course_id: int = Depends(curso_autorizado), sesion: Sesion = Depends(sesion_completa)):
    datos = lad_service.obtener_lad(sesion.estudiante_id, course_id)
    if datos is None:
        raise HTTPException(404, "No se encontraron datos del estudiante.")
    return lad_service.serializar_lad(datos)


@app.get("/api/progreso")
def progreso(course_id: int = Depends(curso_autorizado), sesion: Sesion = Depends(sesion_completa)):
    _, meta_minutos = lad_service.metas(sesion.estudiante_id, course_id)
    return progreso_service.obtener_progreso(sesion.estudiante_id, course_id, meta_minutos)


@app.put("/api/metas")
def guardar_metas(datos: MetasIn, sesion: Sesion = Depends(sesion_completa)):
    verificar_matricula(sesion.estudiante_id, datos.course_id)
    execute(
        """INSERT INTO resumen_lad_estudiante
           (estudiante_id, moodle_courseid, meta_nota_porcentaje, meta_minutos_semanales)
           VALUES (%s, %s, %s, %s)
           ON DUPLICATE KEY UPDATE
             meta_nota_porcentaje = VALUES(meta_nota_porcentaje),
             meta_minutos_semanales = VALUES(meta_minutos_semanales)""",
        (sesion.estudiante_id, datos.course_id, datos.meta_nota_porcentaje, datos.meta_minutos_semanales),
    )
    return {"meta_nota_porcentaje": datos.meta_nota_porcentaje, "meta_minutos_semanales": datos.meta_minutos_semanales}


# --------------------------------------------------------------------------- chat
@app.post("/api/chat")
def chat(datos: ChatIn, sesion: Sesion = Depends(sesion_completa)):
    verificar_matricula(sesion.estudiante_id, datos.course_id)
    mensaje = datos.mensaje.strip()
    if not mensaje:
        raise HTTPException(400, "El mensaje está vacío.")

    # Import diferido: el grafo carga el cliente LLM, innecesario para el resto de rutas
    from agent.graph import app as grafo

    thread_id = f"est_{sesion.estudiante_id}_curso_{datos.course_id}"
    if datos.session_id:
        thread_id += f"_ses_{datos.session_id}"
    try:
        nuevo = grafo.invoke(
            {
                "messages": [HumanMessage(content=mensaje)],
                "estudiante_id": sesion.estudiante_id,
                "moodle_courseid": datos.course_id,
                "tipo_interaccion": "reactiva",
                "user_message": mensaje,
            },
            config={"configurable": {"thread_id": thread_id}},
        )
    except Exception as e:
        logger.exception("Falló el agente")
        raise HTTPException(502, "El tutor no pudo responder en este momento.") from e

    respuesta = nuevo["messages"][-1].content
    fase = nuevo.get("fase_srl_actual", "indefinida")
    juez = nuevo.get("evaluacion_juez", {}).get("estado", "aprobado")
    try:
        execute(
            """INSERT INTO interacciones_bot
               (estudiante_id, moodle_courseid, mensaje_usuario, respuesta_agente, contexto_srl_inyectado)
               VALUES (%s, %s, %s, %s, %s)""",
            (sesion.estudiante_id, datos.course_id, mensaje, respuesta, fase),
        )
    except Exception:
        logger.exception("No se pudo guardar la interacción")
    return {"respuesta": respuesta, "fase": fase, "juez": juez}


@app.get("/api/chat/historial")
def chat_historial(course_id: int = Depends(curso_autorizado), sesion: Sesion = Depends(sesion_completa)):
    filas = fetch_all(
        """SELECT mensaje_usuario, respuesta_agente, contexto_srl_inyectado
           FROM interacciones_bot
           WHERE estudiante_id = %s AND moodle_courseid = %s
           ORDER BY id DESC LIMIT 20""",
        (sesion.estudiante_id, course_id),
    )
    salida = []
    for f in reversed(filas):
        salida.append({"rol": "user", "texto": f["mensaje_usuario"], "fase": ""})
        salida.append({"rol": "bot", "texto": f["respuesta_agente"], "fase": f["contexto_srl_inyectado"] or ""})
    return salida


# --------------------------------------------------------------------------- frontend estático
_FRONT = PROJECT_DIR / "frontend"
if _FRONT.is_dir():
    app.mount("/", StaticFiles(directory=str(_FRONT), html=True), name="frontend")
