"""API HTTP del Diario de Aprendizaje (FastAPI).

Ejecutar desde backend/:
    uvicorn api.main:app --reload --port 8000

Todas las rutas (salvo login y health) requieren `Authorization: Bearer <token>`.
El estudiante se obtiene SIEMPRE del token, nunca de parámetros enviados por el cliente.
"""
from __future__ import annotations

import logging
from datetime import date, datetime
from typing import Any, Dict, List, Optional

from fastapi import Depends, FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field

from agent.tools import HERRAMIENTAS_ESCRITURA
from api.deps import Sesion, curso_autorizado, sesion_completa, sesion_cualquiera, verificar_matricula
from core.config import PROJECT_DIR, settings
from core.db import DatabaseError, execute, fetch_all
from services import actualizacion
from services import auth as auth_service
from services import lad as lad_service
from services import progreso as progreso_service
from services import tutor as tutor_service
from services import uso as uso_service
from services.auth import LimitadorIntentos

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


class ValoracionIn(BaseModel):
    interaccion_id: int = Field(..., ge=1)
    valor: int = Field(..., description="1 = útil, -1 = no útil")


class EventoIn(BaseModel):
    tipo: str = Field(..., max_length=40)
    detalle: Optional[Dict[str, Any]] = None
    hace_ms: int = Field(0, ge=0)


class EventosIn(BaseModel):
    course_id: int = Field(..., ge=1)
    visita_id: str = Field(..., min_length=1, max_length=64, pattern=r"^[A-Za-z0-9_-]+$")
    eventos: List[EventoIn] = Field(..., max_length=uso_service.MAX_EVENTOS)


# Límite de mensajes al tutor por estudiante (controla el costo del LLM)
limitador_chat = LimitadorIntentos(maximo=settings.chat_max_por_hora, ventana_s=3600)
# El panel envía a lo más un lote de eventos cada 15 s; con varias pestañas sobra margen
limitador_eventos = LimitadorIntentos(maximo=1000, ventana_s=3600)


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
    uso_service.registrar(r.estudiante_id, "ingreso", detalle={"debe_cambiar_clave": r.debe_cambiar_clave})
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


@app.post("/api/actualizar")
def actualizar(course_id: int = Depends(curso_autorizado), sesion: Sesion = Depends(sesion_completa)):
    """Trae de Moodle lo último del estudiante. El panel la llama después de mostrarse, sin hacerlo esperar."""
    r = actualizacion.actualizar(sesion.estudiante_id, course_id, origen="panel", plazo_s=25)
    return {"estado": r["estado"], "cambios": len(r["cambios"])}


@app.put("/api/metas")
def guardar_metas(datos: MetasIn, sesion: Sesion = Depends(sesion_completa)):
    verificar_matricula(sesion.estudiante_id, datos.course_id)
    antes = lad_service.metas(sesion.estudiante_id, datos.course_id)
    execute(
        """INSERT INTO resumen_lad_estudiante
           (estudiante_id, moodle_courseid, meta_nota_porcentaje, meta_minutos_semanales)
           VALUES (%s, %s, %s, %s)
           ON DUPLICATE KEY UPDATE
             meta_nota_porcentaje = VALUES(meta_nota_porcentaje),
             meta_minutos_semanales = VALUES(meta_minutos_semanales)""",
        (sesion.estudiante_id, datos.course_id, datos.meta_nota_porcentaje, datos.meta_minutos_semanales),
    )
    uso_service.registrar_cambio_meta(sesion.estudiante_id, datos.course_id, antes,
                                      (datos.meta_nota_porcentaje, datos.meta_minutos_semanales), "panel")
    return {"meta_nota_porcentaje": datos.meta_nota_porcentaje, "meta_minutos_semanales": datos.meta_minutos_semanales}


# --------------------------------------------------------------------------- chat
@app.post("/api/chat")
def chat(datos: ChatIn, sesion: Sesion = Depends(sesion_completa)):
    verificar_matricula(sesion.estudiante_id, datos.course_id)
    mensaje = datos.mensaje.strip()
    if not mensaje:
        raise HTTPException(400, "El mensaje está vacío.")
    clave = f"chat:{sesion.estudiante_id}"
    if limitador_chat.bloqueado(clave):
        uso_service.registrar(sesion.estudiante_id, "chat_limite", datos.course_id, {"sesion": datos.session_id})
        raise HTTPException(429, "Enviaste muchos mensajes en la última hora. Tómate una pausa y vuelve más tarde.")
    limitador_chat.registrar_fallo(clave)

    # Import diferido: el grafo carga el cliente LLM, innecesario para el resto de rutas
    from agent.llm import SinTiempo
    from agent.servicio import responder

    turnos = []
    if datos.session_id:
        try:
            turnos = tutor_service.turnos_de_sesion(
                sesion.estudiante_id, datos.course_id, datos.session_id, settings.chat_turnos_contexto)
        except Exception:
            logger.exception("No se pudo leer el contexto de la sesión; se continúa sin él")
    try:
        r = responder(sesion.estudiante_id, datos.course_id, mensaje, turnos)
    except SinTiempo as e:
        logger.error("El tutor no alcanzó a responder: %s", e)
        uso_service.registrar(sesion.estudiante_id, "chat_error", datos.course_id,
                              {"sesion": datos.session_id, "mensaje": mensaje, "error": "SinTiempo"})
        raise HTTPException(504, "El tutor no logró conectarse a tiempo.") from e
    except Exception as e:
        logger.exception("Falló el agente")
        uso_service.registrar(sesion.estudiante_id, "chat_error", datos.course_id,
                              {"sesion": datos.session_id, "mensaje": mensaje, "error": type(e).__name__})
        raise HTTPException(502, "El tutor no pudo responder en este momento.") from e

    interaccion_id = None
    try:
        interaccion_id = tutor_service.registrar_interaccion(
            sesion.estudiante_id, datos.course_id, datos.session_id, mensaje, r)
    except Exception:
        logger.exception("No se pudo guardar la interacción")
    # La etiqueta de fase se muestra solo si guió la respuesta (no en contención ni en un rechazo)
    fase = r["fase"] if r["camino"] == r["fase"] else "indefinida"
    return {"respuesta": r["respuesta"], "fase": fase, "juez": r["juez"],
            "interaccion_id": interaccion_id, "guardo_datos": bool(set(r["herramientas"]) & (HERRAMIENTAS_ESCRITURA | {"actualizar_desde_moodle"}))}


@app.get("/api/chat/saludo")
def chat_saludo(course_id: int = Depends(curso_autorizado), sesion: Sesion = Depends(sesion_completa)):
    """Mensaje inicial del tutor según la situación del estudiante (reglas, sin LLM)."""
    est = lad_service.obtener_estudiante(sesion.estudiante_id) or {}
    _, meta = lad_service.metas(sesion.estudiante_id, course_id)
    prog = progreso_service.obtener_progreso(sesion.estudiante_id, course_id, meta)
    lad = lad_service.obtener_lad(sesion.estudiante_id, course_id) or {}
    try:
        pendientes = tutor_service.compromisos(sesion.estudiante_id, course_id, solo_pendientes=True, limite=3)
    except Exception:
        logger.exception("No se pudieron leer los compromisos")
        pendientes = []
    contexto = (prog, tutor_service.plazos(lad, datetime.now()), pendientes, date.today())
    # En la traza queda sin el nombre del estudiante
    uso_service.registrar(sesion.estudiante_id, "saludo_mostrado", course_id,
                          tutor_service.construir_saludo(None, *contexto))
    return tutor_service.construir_saludo(est.get("nombre"), *contexto)


@app.post("/api/chat/valoracion")
def chat_valoracion(datos: ValoracionIn, sesion: Sesion = Depends(sesion_completa)):
    if datos.valor not in (1, -1):
        raise HTTPException(400, "La valoración debe ser 1 o -1.")
    if not tutor_service.valorar_interaccion(sesion.estudiante_id, datos.interaccion_id, datos.valor):
        raise HTTPException(404, "No se encontró esa respuesta.")
    return {"ok": True}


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


# --------------------------------------------------------------------------- trazas de uso
@app.post("/api/eventos")
def eventos(datos: EventosIn, sesion: Sesion = Depends(sesion_completa)):
    verificar_matricula(sesion.estudiante_id, datos.course_id)
    clave = f"eventos:{sesion.estudiante_id}"
    if limitador_eventos.bloqueado(clave):
        raise HTTPException(429, "Demasiados eventos.")
    limitador_eventos.registrar_fallo(clave)
    if not uso_service.registrar_panel(sesion.estudiante_id, datos.course_id, datos.visita_id,
                                       [e.model_dump() for e in datos.eventos]):
        raise HTTPException(503, "No se pudieron guardar los eventos.")
    return {"ok": True}


# --------------------------------------------------------------------------- frontend estático
_FRONT = PROJECT_DIR / "frontend"
if _FRONT.is_dir():
    app.mount("/", StaticFiles(directory=str(_FRONT), html=True), name="frontend")
