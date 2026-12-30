"""Datos y reglas que usa el tutor además del panel: compromisos (ciclo SRL), plazos,
metas, contexto de la conversación, saludo proactivo y registro de interacciones.

Las funciones puras (sin BD) llevan pruebas en tests/test_tutor.py.
"""
from __future__ import annotations

import json
from datetime import date, datetime, timedelta
from typing import Any, Dict, List, Optional, Tuple

from core.db import execute, fetch_all, fetch_one, insert
from services import lad as lad_service
from services import uso
from services.fechas import resolver

ESTADOS_COMPROMISO = ("pendiente", "cumplido", "no_cumplido", "cancelado")
MAX_DESCRIPCION = 300
META_MINUTOS_RANGO = (10, 1200)
META_NOTA_RANGO = (1, 100)


class DatoInvalido(ValueError):
    """Valor fuera de rango propuesto por el tutor; el mensaje se devuelve al LLM."""


# --------------------------------------------------------------------------- validación (puras)
def validar_compromiso(descripcion: str, fecha_limite: str, hoy: date) -> Tuple[str, Optional[date]]:
    texto = " ".join((descripcion or "").split())
    if len(texto) < 5:
        raise DatoInvalido("La descripción del compromiso es demasiado corta.")
    texto = texto[:MAX_DESCRIPCION]
    limite = None
    if (fecha_limite or "").strip():
        limite = resolver(fecha_limite, hoy)
        if limite is None:
            raise DatoInvalido(f"No se entiende qué día es «{fecha_limite}». Pregúntale al estudiante la fecha.")
        if limite < hoy:
            raise DatoInvalido("La fecha límite no puede estar en el pasado.")
        if limite > hoy + timedelta(days=60):
            raise DatoInvalido("La fecha límite no puede estar a más de 60 días.")
    return texto, limite


def validar_meta(minutos: int, nota_porcentaje: Optional[int]) -> Tuple[int, Optional[int]]:
    lo, hi = META_MINUTOS_RANGO
    if not lo <= int(minutos) <= hi:
        raise DatoInvalido(f"La meta semanal debe estar entre {lo} y {hi} minutos.")
    if nota_porcentaje is not None:
        lo, hi = META_NOTA_RANGO
        if not lo <= int(nota_porcentaje) <= hi:
            raise DatoInvalido(f"La meta de logro debe estar entre {lo} y {hi} %.")
        nota_porcentaje = int(nota_porcentaje)
    return int(minutos), nota_porcentaje


# --------------------------------------------------------------------------- compromisos
def compromisos(estudiante_id: int, course_id: int, solo_pendientes: bool = False, limite: int = 10) -> List[Dict[str, Any]]:
    sql = """SELECT id, descripcion, fecha_limite, estado, reflexion, creado_en
             FROM compromisos_estudiante
             WHERE estudiante_id = %s AND moodle_courseid = %s"""
    if solo_pendientes:
        sql += " AND estado = 'pendiente'"
    sql += " ORDER BY id DESC LIMIT %s"
    return fetch_all(sql, (estudiante_id, course_id, limite))


def registrar_compromiso(estudiante_id: int, course_id: int, descripcion: str, fecha_limite: str,
                         hoy: Optional[date] = None) -> int:
    texto, limite = validar_compromiso(descripcion, fecha_limite, hoy or date.today())
    return insert(
        """INSERT INTO compromisos_estudiante (estudiante_id, moodle_courseid, descripcion, fecha_limite)
           VALUES (%s, %s, %s, %s)""",
        (estudiante_id, course_id, texto, limite),
    )


def actualizar_compromiso(estudiante_id: int, course_id: int, compromiso_id: int, estado: str, reflexion: str) -> bool:
    if estado not in ESTADOS_COMPROMISO or estado == "pendiente":
        raise DatoInvalido("El estado debe ser cumplido, no_cumplido o cancelado.")
    # El filtro por estudiante y curso impide modificar compromisos ajenos
    fila = fetch_one(
        """SELECT id FROM compromisos_estudiante
           WHERE id = %s AND estudiante_id = %s AND moodle_courseid = %s""",
        (compromiso_id, estudiante_id, course_id),
    )
    if not fila:
        return False
    execute(
        "UPDATE compromisos_estudiante SET estado = %s, reflexion = %s WHERE id = %s",
        (estado, (reflexion or "").strip()[:MAX_DESCRIPCION] or None, compromiso_id),
    )
    return True


def guardar_meta(estudiante_id: int, course_id: int, minutos: int, nota_porcentaje: Optional[int]) -> None:
    minutos, nota = validar_meta(minutos, nota_porcentaje)
    antes = lad_service.metas(estudiante_id, course_id)
    execute(
        """INSERT INTO resumen_lad_estudiante
           (estudiante_id, moodle_courseid, meta_minutos_semanales, meta_nota_porcentaje)
           VALUES (%s, %s, %s, COALESCE(%s, 70))
           ON DUPLICATE KEY UPDATE meta_minutos_semanales = VALUES(meta_minutos_semanales),
             meta_nota_porcentaje = COALESCE(%s, meta_nota_porcentaje)""",
        (estudiante_id, course_id, minutos, nota, nota),
    )
    uso.registrar_cambio_meta(estudiante_id, course_id, antes, lad_service.metas(estudiante_id, course_id), "tutor")


# --------------------------------------------------------------------------- plazos (pura)
def plazos(lad: Dict[str, Any], hoy: datetime, dias: int = 21) -> Dict[str, Any]:
    """Cuestionarios no completados que cierran en los próximos `dias` y SCORMs pendientes
    de la primera sección con trabajo por hacer."""
    limite = hoy + timedelta(days=dias)
    cierres = []
    for q in lad.get("quizzes", []):
        ts = q.get("fecha_cierre") or 0
        if not ts or q.get("completado"):
            continue
        cierre = datetime.fromtimestamp(ts)
        if hoy <= cierre <= limite:
            cierres.append({"nombre": q["nombre"], "cierre": cierre, "dias": (cierre.date() - hoy.date()).days})
    cierres.sort(key=lambda c: c["cierre"])

    siguiente = None
    for u in lad.get("scorm_por_unidad", []):
        pendientes = [s["nombre"] for s in u.get("scorms", []) if s.get("estado") != "completado"]
        if pendientes:
            siguiente = {"seccion": u["unidad"], "pendientes": pendientes}
            break
    return {"cierres": cierres, "siguiente_seccion": siguiente}


# --------------------------------------------------------------------------- saludo proactivo (pura)
def construir_saludo(nombre: Optional[str], progreso: Dict[str, Any], plazos_: Dict[str, Any],
                     pendientes: List[Dict[str, Any]], hoy: date) -> Dict[str, Any]:
    """Mensaje inicial según la situación del estudiante, con reglas simples (sin LLM)."""
    saludo = f"Hola, {nombre.split()[0]}." if nombre else "Hola."
    rachas, semana = progreso.get("rachas", {}), progreso.get("semana", {})
    vencidos = [c for c in pendientes if c.get("fecha_limite") and c["fecha_limite"] < hoy]
    cierre = (plazos_.get("cierres") or [None])[0]

    if vencidos:
        texto = (f"La semana pasada te propusiste: «{vencidos[0]['descripcion']}». "
                 "¿Cómo te fue con eso?")
        sugerencias = ["Lo cumplí", "No alcancé a hacerlo", "Revisemos mi plan"]
    elif cierre and cierre["dias"] <= 7:
        cuando = "hoy" if cierre["dias"] == 0 else ("mañana" if cierre["dias"] == 1 else f"en {cierre['dias']} días")
        texto = f"El cuestionario «{cierre['nombre']}» cierra {cuando}. ¿Quieres que organicemos cómo llegar preparado?"
        sugerencias = ["Ayúdame a planificar", "¿Qué debería repasar?", "¿Cómo voy esta semana?"]
    elif rachas.get("en_riesgo") and rachas.get("actual", 0) >= 2:
        texto = (f"Llevas una racha de {rachas['actual']} días y hoy aún no aparece actividad tuya. "
                 "Una sesión corta basta para mantenerla. ¿En qué momento podrías hacerla?")
        sugerencias = ["Ayúdame a planificar mi semana", "¿Qué me conviene hacer primero?"]
    elif semana.get("avance_meta_pct", 0) >= 100:
        texto = "¡Ya cumpliste tu meta de esta semana! ¿Qué te funcionó para lograrlo?"
        sugerencias = ["Quiero reflexionar sobre mi semana", "¿Cómo voy en el curso?"]
    elif pendientes:
        texto = f"Tienes un compromiso en curso: «{pendientes[0]['descripcion']}». ¿Cómo vas con él?"
        sugerencias = ["Voy bien", "Necesito ajustar mi plan", "¿Cómo voy esta semana?"]
    else:
        texto = ("Soy tu tutor: no te daré respuestas de la materia, pero te ayudaré a planificar tu semana "
                 "y a reflexionar sobre tu avance. ¿Por dónde quieres empezar?")
        sugerencias = ["¿Cómo voy esta semana?", "Ayúdame a planificar mi semana", "¿En qué preguntas me equivoqué?"]
    return {"mensaje": f"{saludo} {texto}", "sugerencias": sugerencias}


# --------------------------------------------------------------------------- conversación
def turnos_de_sesion(estudiante_id: int, course_id: int, session_id: str, limite: int) -> List[Dict[str, str]]:
    """Últimos turnos de la sesión actual (de más antiguo a más reciente). Reemplaza la memoria
    en RAM: sobrevive a reinicios y no crece sin límite."""
    filas = fetch_all(
        """SELECT mensaje_usuario, respuesta_agente, contexto_srl_inyectado FROM interacciones_bot
           WHERE estudiante_id = %s AND moodle_courseid = %s AND session_id = %s
           ORDER BY id DESC LIMIT %s""",
        (estudiante_id, course_id, session_id, limite),
    )
    return [{"usuario": f["mensaje_usuario"], "tutor": f["respuesta_agente"],
             "fase": f["contexto_srl_inyectado"] or ""} for f in reversed(filas)]


def registrar_interaccion(estudiante_id: int, course_id: int, session_id: Optional[str], mensaje: str,
                          resultado: Dict[str, Any]) -> int:
    return insert(
        """INSERT INTO interacciones_bot
           (estudiante_id, moodle_courseid, session_id, mensaje_usuario, respuesta_agente,
            contexto_srl_inyectado, herramientas, juez_estado, respuesta_original,
            latencia_ms, tokens_entrada, tokens_salida, version_tutor, traza)
           VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)""",
        (estudiante_id, course_id, session_id, mensaje, resultado["respuesta"], resultado["fase"],
         json.dumps(resultado["herramientas"]) if resultado["herramientas"] else None,
         resultado["juez"], resultado.get("original"), resultado["latencia_ms"],
         resultado["tokens_entrada"], resultado["tokens_salida"], resultado.get("version"),
         json.dumps(resultado["traza"], ensure_ascii=False) if resultado.get("traza") else None),
    )


def valorar_interaccion(estudiante_id: int, interaccion_id: int, valor: int) -> bool:
    fila = fetch_one(
        "SELECT id FROM interacciones_bot WHERE id = %s AND estudiante_id = %s",
        (interaccion_id, estudiante_id),
    )
    if not fila:
        return False
    execute("UPDATE interacciones_bot SET valoracion = %s WHERE id = %s", (1 if valor > 0 else -1, interaccion_id))
    return True
