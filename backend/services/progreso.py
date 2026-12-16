"""Constancia y progreso del estudiante: actividad, rachas semanales, resumen semanal,
secciones completadas y comparación anónima con el curso.

Definiciones (documentadas en docs/decisiones.md):
  - Evento de actividad: un intento registrado (SCORM o cuestionario) con fecha.
  - Semana: lunes a domingo (ISO). Una semana es "activa" si tiene al menos un evento.
  - Racha actual: semanas activas consecutivas que terminan en la semana actual. Si la
    semana actual aún no tiene actividad, la racha sigue viva (en riesgo) contando desde
    la semana anterior.
  - Sección completada: todas sus actividades (SCORM + cuestionarios) completadas.
  - Comparación social: solo agregados del curso y solo si hay al menos COHORTE_MIN
    estudiantes; el propio estudiante se excluye del promedio de "compañeros".
"""
from __future__ import annotations

from collections import defaultdict
from datetime import date, datetime, timedelta
from statistics import mean, median
from typing import Any, Dict, Iterable, List, Optional, Sequence, Set

from core.config import settings
from core.db import fetch_all
from services.lad import ESTADOS_QUIZ_OK, ESTADOS_SCORM_OK, nombre_seccion

# Umbrales de intensidad del calendario de actividad (minutos en el día)
NIVELES_MINUTOS = (15, 30, 60)  # nivel 1: >0 | 2: >=15 | 3: >=30 | 4: >=60
SEMANAS_HISTORIAL = 8


# --------------------------------------------------------------------------- utilidades puras
def inicio_semana(d: date) -> date:
    return d - timedelta(days=d.weekday())


def _a_fecha(v) -> Optional[date]:
    if isinstance(v, datetime):
        return v.date()
    if isinstance(v, date):
        return v
    return None


def actividad_por_dia(eventos: Iterable[Dict[str, Any]]) -> Dict[date, Dict[str, float]]:
    """Agrupa eventos {fecha, minutos} por día."""
    dias: Dict[date, Dict[str, float]] = defaultdict(lambda: {"intentos": 0, "minutos": 0.0})
    for ev in eventos:
        d = _a_fecha(ev.get("fecha"))
        if d is None:
            continue
        dias[d]["intentos"] += 1
        dias[d]["minutos"] += float(ev.get("minutos") or 0)
    return dict(dias)


def nivel_intensidad(intentos: float, minutos: float) -> int:
    if intentos <= 0 and minutos <= 0:
        return 0
    nivel = 1
    for i, umbral in enumerate(NIVELES_MINUTOS, start=2):
        if minutos >= umbral:
            nivel = i
    return nivel


def _sumar_meses(d: date, meses: int) -> date:
    """Primer día del mes desplazado `meses` respecto del mes de `d`."""
    total = d.year * 12 + (d.month - 1) + meses
    return date(total // 12, total % 12 + 1, 1)


def calendario(dias: Dict[date, Dict[str, float]], hoy: date) -> List[Dict[str, Any]]:
    """Serie diaria del mes anterior, el actual y el siguiente, en semanas completas
    (lunes a domingo). Los días posteriores a hoy van marcados como futuros."""
    inicio = inicio_semana(_sumar_meses(hoy, -1))
    ultimo = _sumar_meses(hoy, 2) - timedelta(days=1)
    fin = inicio_semana(ultimo) + timedelta(days=6)
    salida = []
    d = inicio
    while d <= fin:
        info = dias.get(d, {"intentos": 0, "minutos": 0.0})
        salida.append({
            "fecha": d.isoformat(),
            "intentos": int(info["intentos"]),
            "minutos": round(info["minutos"], 1),
            "nivel": nivel_intensidad(info["intentos"], info["minutos"]),
            "futuro": d > hoy,
        })
        d += timedelta(days=1)
    return salida


def calcular_rachas(semanas_activas: Set[date], hoy: date) -> Dict[str, Any]:
    """Rachas semanales a partir del conjunto de lunes de semanas activas."""
    semana_actual = inicio_semana(hoy)
    activa_actual = semana_actual in semanas_activas

    # Racha actual
    cursor = semana_actual if activa_actual else semana_actual - timedelta(weeks=1)
    actual = 0
    while cursor in semanas_activas:
        actual += 1
        cursor -= timedelta(weeks=1)

    # Racha máxima histórica
    maxima, corrida, previa = 0, 0, None
    for s in sorted(semanas_activas):
        corrida = corrida + 1 if previa is not None and s - previa == timedelta(weeks=1) else 1
        maxima = max(maxima, corrida)
        previa = s

    return {
        "actual": actual,
        "maxima": max(maxima, actual),
        "semana_actual_activa": activa_actual,
        # La racha sigue viva pero se pierde si no estudia antes del domingo
        "en_riesgo": (not activa_actual) and actual > 0,
        "semanas_activas_total": len(semanas_activas),
    }


def resumen_semanal(dias: Dict[date, Dict[str, float]], hoy: date, meta_minutos: int) -> Dict[str, Any]:
    semana_actual = inicio_semana(hoy)

    def _totales(lunes: date) -> Dict[str, Any]:
        mins, intentos, activos = 0.0, 0, 0
        for i in range(7):
            info = dias.get(lunes + timedelta(days=i))
            if info:
                mins += info["minutos"]
                intentos += int(info["intentos"])
                activos += 1
        return {"inicio": lunes.isoformat(), "minutos": round(mins, 1), "intentos": intentos, "dias_activos": activos}

    actual = _totales(semana_actual)
    anterior = _totales(semana_actual - timedelta(weeks=1))
    historial = [_totales(semana_actual - timedelta(weeks=k)) for k in range(SEMANAS_HISTORIAL - 1, -1, -1)]
    return {
        "actual": actual,
        "anterior": anterior,
        "variacion_minutos": round(actual["minutos"] - anterior["minutos"], 1),
        "meta_minutos": meta_minutos,
        "avance_meta_pct": min(100, round(actual["minutos"] / meta_minutos * 100)) if meta_minutos else 0,
        "historial": historial,
    }


def secciones_completadas(
    catalogo: Sequence[Dict[str, Any]],
    secciones: Sequence[Dict[str, Any]],
    scorm_hechos: Dict[int, Optional[datetime]],
    quiz_hechos: Dict[int, Optional[datetime]],
) -> Dict[str, Any]:
    """Estado de cada sección con actividades. `*_hechos` = {instancia_id: fecha_de_completado}."""
    nombres = {int(s["seccion_numero"] or 0): s["nombre"] for s in secciones}
    grupos: Dict[int, List[Dict[str, Any]]] = defaultdict(list)
    for act in catalogo:
        grupos[int(act.get("seccion_numero") or 0)].append(act)

    lista = []
    for num in sorted(grupos):
        acts = grupos[num]
        hechas, fechas = 0, []
        for a in acts:
            fuente = scorm_hechos if a["tipo"] == "scorm" else quiz_hechos
            if a["instancia_id"] in fuente:
                hechas += 1
                if fuente[a["instancia_id"]]:
                    fechas.append(fuente[a["instancia_id"]])
        completa = hechas == len(acts)
        lista.append({
            "seccion_numero": num,
            "nombre": nombre_seccion(num, nombres.get(num) or acts[0].get("seccion_nombre")),
            "actividades": len(acts),
            "completadas": hechas,
            "porcentaje": round(hechas / len(acts) * 100) if acts else 0,
            "completada": completa,
            "fecha_completada": max(fechas).isoformat()[:10] if completa and fechas else None,
        })
    return {
        "total": len(lista),
        "completadas": sum(1 for s in lista if s["completada"]),
        "secciones": lista,
    }


def comparar_con_cohorte(
    propio: Dict[str, Any],
    otros: Sequence[Dict[str, Any]],
    minimo: int,
) -> Dict[str, Any]:
    """Compara el avance propio con el de los compañeros usando solo agregados.

    `propio` y cada elemento de `otros`: {"progreso": 0-100, "activo_semana": bool}
    """
    n = len(otros) + 1
    if n < minimo:
        return {"disponible": False, "minimo": minimo, "motivo": "cohorte_pequena"}

    progresos = [float(o["progreso"]) for o in otros]
    prom = mean(progresos) if progresos else 0.0
    mio = float(propio["progreso"])
    por_debajo = sum(1 for p in progresos if p < mio)
    percentil = round(por_debajo / len(progresos) * 100) if progresos else 50
    diferencia_pp = round(mio - prom, 1)
    diferencia_rel = round((mio - prom) / prom * 100) if prom > 0 else None

    if percentil >= 67:
        tramo = "superior"
    elif percentil >= 34:
        tramo = "medio"
    else:
        tramo = "inicial"

    return {
        "disponible": True,
        "n_estudiantes": n,
        "mi_progreso": round(mio),
        "promedio_companeros": round(prom, 1),
        "mediana_companeros": round(median(progresos), 1) if progresos else 0.0,
        "diferencia_puntos": diferencia_pp,
        "diferencia_relativa_pct": diferencia_rel,
        "tramo": tramo,
        "pct_companeros_activos_semana": round(
            sum(1 for o in otros if o.get("activo_semana")) / len(otros) * 100
        ) if otros else 0,
    }


# --------------------------------------------------------------------------- consultas
def _eventos(estudiante_id: int, course_id: int) -> List[Dict[str, Any]]:
    filas = fetch_all(
        """SELECT fecha_registro AS fecha, tiempo_invertido_segundos / 60 AS minutos
           FROM historico_scorm WHERE estudiante_id = %s AND moodle_courseid = %s
           UNION ALL
           SELECT fecha_registro AS fecha, minutos_usados AS minutos
           FROM historico_cuestionarios WHERE estudiante_id = %s AND moodle_courseid = %s""",
        (estudiante_id, course_id, estudiante_id, course_id),
    )
    return filas


def _completados(estudiante_id: int, course_id: int):
    """Devuelve ({scorm_id: fecha}, {quiz_id: fecha}) de actividades completadas."""
    estados_scorm = tuple(ESTADOS_SCORM_OK)
    estados_quiz = tuple(ESTADOS_QUIZ_OK)
    marcadores_s = ",".join(["%s"] * len(estados_scorm))
    marcadores_q = ",".join(["%s"] * len(estados_quiz))
    scorm = fetch_all(
        f"""SELECT h.moodle_scormid AS id, h.fecha_registro AS fecha
            FROM historico_scorm h
            JOIN (SELECT moodle_scormid, MAX(numero_intento) AS ult
                  FROM historico_scorm WHERE estudiante_id = %s AND moodle_courseid = %s
                  GROUP BY moodle_scormid) u
              ON u.moodle_scormid = h.moodle_scormid AND u.ult = h.numero_intento
            WHERE h.estudiante_id = %s AND h.moodle_courseid = %s
              AND LOWER(h.estado) IN ({marcadores_s})""",
        (estudiante_id, course_id, estudiante_id, course_id, *estados_scorm),
    )
    quiz = fetch_all(
        f"""SELECT moodle_quizid AS id, MIN(fecha_registro) AS fecha
            FROM historico_cuestionarios
            WHERE estudiante_id = %s AND moodle_courseid = %s AND LOWER(estado) IN ({marcadores_q})
            GROUP BY moodle_quizid""",
        (estudiante_id, course_id, *estados_quiz),
    )
    return {f["id"]: f["fecha"] for f in scorm}, {f["id"]: f["fecha"] for f in quiz}


def _progreso_cohorte(course_id: int, desde_semana: datetime) -> List[Dict[str, Any]]:
    """Avance (%) y actividad semanal de cada estudiante matriculado. Solo uso interno:
    nunca se devuelve esta lista al cliente, únicamente sus agregados."""
    estados_scorm = tuple(ESTADOS_SCORM_OK)
    estados_quiz = tuple(ESTADOS_QUIZ_OK)
    ms = ",".join(["%s"] * len(estados_scorm))
    mq = ",".join(["%s"] * len(estados_quiz))
    return fetch_all(
        f"""SELECT ce.estudiante_id,
                   (SELECT COUNT(*) FROM actividades_curso a WHERE a.moodle_courseid = %s) AS total,
                   (SELECT COUNT(*) FROM historico_scorm h
                      JOIN (SELECT estudiante_id, moodle_scormid, MAX(numero_intento) ult
                            FROM historico_scorm WHERE moodle_courseid = %s
                            GROUP BY estudiante_id, moodle_scormid) u
                        ON u.estudiante_id = h.estudiante_id AND u.moodle_scormid = h.moodle_scormid
                       AND u.ult = h.numero_intento
                     WHERE h.estudiante_id = ce.estudiante_id AND h.moodle_courseid = %s
                       AND LOWER(h.estado) IN ({ms})) AS scorm_ok,
                   (SELECT COUNT(DISTINCT q.moodle_quizid) FROM historico_cuestionarios q
                     WHERE q.estudiante_id = ce.estudiante_id AND q.moodle_courseid = %s
                       AND LOWER(q.estado) IN ({mq})) AS quiz_ok,
                   (EXISTS (SELECT 1 FROM historico_scorm h2 WHERE h2.estudiante_id = ce.estudiante_id
                              AND h2.moodle_courseid = %s AND h2.fecha_registro >= %s)
                    OR EXISTS (SELECT 1 FROM historico_cuestionarios q2 WHERE q2.estudiante_id = ce.estudiante_id
                              AND q2.moodle_courseid = %s AND q2.fecha_registro >= %s)) AS activo_semana
            FROM curso_estudiantes ce
            JOIN cursos c ON c.id = ce.curso_id
            WHERE c.moodle_courseid = %s AND (ce.rol IS NULL OR ce.rol = 'student')""",
        (course_id, course_id, course_id, *estados_scorm, course_id, *estados_quiz,
         course_id, desde_semana, course_id, desde_semana, course_id),
    )


def obtener_progreso(estudiante_id: int, course_id: int, meta_minutos: int, hoy: Optional[date] = None) -> Dict[str, Any]:
    hoy = hoy or date.today()
    dias = actividad_por_dia(_eventos(estudiante_id, course_id))
    semanas = {inicio_semana(d) for d in dias}

    catalogo = fetch_all(
        """SELECT tipo, instancia_id, seccion_numero, seccion_nombre
           FROM actividades_curso WHERE moodle_courseid = %s""",
        (course_id,),
    )
    secciones = fetch_all(
        "SELECT seccion_numero, nombre FROM secciones_curso WHERE moodle_courseid = %s",
        (course_id,),
    )
    scorm_ok, quiz_ok = _completados(estudiante_id, course_id)

    return {
        "calendario": calendario(dias, hoy),
        "rachas": calcular_rachas(semanas, hoy),
        "semana": resumen_semanal(dias, hoy, meta_minutos),
        "secciones": secciones_completadas(catalogo, secciones, scorm_ok, quiz_ok),
        "cohorte": obtener_cohorte(estudiante_id, course_id, hoy),
    }


def obtener_cohorte(estudiante_id: int, course_id: int, hoy: Optional[date] = None) -> Dict[str, Any]:
    hoy = hoy or date.today()
    lunes = datetime.combine(inicio_semana(hoy), datetime.min.time())
    filas = _progreso_cohorte(course_id, lunes)
    por_est = {
        f["estudiante_id"]: {
            "progreso": (int(f["scorm_ok"] or 0) + int(f["quiz_ok"] or 0)) / int(f["total"]) * 100 if f["total"] else 0.0,
            "activo_semana": bool(f["activo_semana"]),
        }
        for f in filas
    }
    propio = por_est.pop(estudiante_id, None)
    if propio is None:
        return {"disponible": False, "minimo": settings.cohorte_min, "motivo": "sin_matricula"}
    return comparar_con_cohorte(propio, list(por_est.values()), settings.cohorte_min)
