import mysql.connector
import os
import logging
import uuid
from datetime import datetime
from dotenv import load_dotenv

load_dotenv()

from moodle_client import call_moodle_api
from moodle_parser import MoodleSRLParser

# Corrección en el formato del logging para evitar saltos de línea accidentales
logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

def obtener_conexion():
    return mysql.connector.connect(
        host=os.getenv("DB_HOST"),
        user=os.getenv("DB_USER"),
        password=os.getenv("DB_PASSWORD"),
        database=os.getenv("DB_NAME"),
        port=os.getenv("DB_PORT"),
        charset="utf8mb4",
        use_unicode=True
    )

def asegurar_columnas_seccion(cursor):
    """Asegura la tabla secciones_curso y las columnas de sección/unidad en actividades_curso."""
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS secciones_curso (
            id INT AUTO_INCREMENT PRIMARY KEY,
            moodle_courseid INT NOT NULL,
            seccion_numero INT NOT NULL,
            nombre VARCHAR(255) NOT NULL,
            visible TINYINT(1) DEFAULT 1,
            actualizado_en DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
            UNIQUE KEY uq_seccion (moodle_courseid, seccion_numero)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    """)
    cursor.execute("""
        SELECT COLUMN_NAME FROM INFORMATION_SCHEMA.COLUMNS
        WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'actividades_curso'
          AND COLUMN_NAME IN ('seccion_numero', 'seccion_nombre')
    """)
    existentes = {row[0] for row in cursor.fetchall()}
    if 'seccion_numero' not in existentes:
        cursor.execute("ALTER TABLE actividades_curso ADD COLUMN seccion_numero INT DEFAULT 0 AFTER nombre")
    if 'seccion_nombre' not in existentes:
        cursor.execute("ALTER TABLE actividades_curso ADD COLUMN seccion_nombre VARCHAR(255) NULL AFTER seccion_numero")


def sincronizar_secciones_y_mapa(cursor, course_id: int) -> dict:
    """Guarda todas las secciones de Moodle en secciones_curso y devuelve el mapa de actividades."""
    raw_contents = call_moodle_api("core_course_get_contents", courseid=course_id)
    if not raw_contents or not isinstance(raw_contents, list):
        logger.warning(
            "No se pudieron obtener las secciones del curso desde Moodle (core_course_get_contents). "
            "Verifica que esa función esté habilitada en el Web Service de Moodle."
        )
        return {}

    mapa = {}
    for sec in raw_contents:
        sec_num = sec.get("section", 0)
        sec_nom = sec.get("name") or f"Unidad {sec_num}"
        sec_vis = 1 if sec.get("visible", 1) else 0
        cursor.execute('''
            INSERT INTO secciones_curso (moodle_courseid, seccion_numero, nombre, visible)
            VALUES (%s, %s, %s, %s)
            ON DUPLICATE KEY UPDATE
                nombre = VALUES(nombre),
                visible = VALUES(visible)
        ''', (course_id, sec_num, sec_nom, sec_vis))

        for mod in sec.get("modules", []):
            tipo = mod.get("modname")
            if tipo in ("quiz", "scorm"):
                val = (sec_num, sec_nom)
                if mod.get("instance"):
                    mapa[(tipo, int(mod["instance"]))] = val
                if mod.get("id"):
                    mapa[("cmid", int(mod["id"]))] = val

    logger.info(f"Secciones sincronizadas en Moodle: {len(raw_contents)} sección(es).")
    return mapa


def registrar_y_sincronizar_curso(course_id: int):
    conexion = obtener_conexion()
    cursor = conexion.cursor()
    
    logger.info(f"--- [MANUAL] Iniciando registro y sincronización del Curso ID: {course_id} ---")
    asegurar_columnas_seccion(cursor)

    # 0. Obtener y registrar/actualizar metadatos del curso
    raw_curso = call_moodle_api("core_course_get_courses_by_field", field="id", value=course_id)
    nombre_corto = None
    nombre_completo = None
    if raw_curso and "courses" in raw_curso and len(raw_curso["courses"]) > 0:
        info_curso = raw_curso["courses"][0]
        nombre_corto = info_curso.get("shortname")
        nombre_completo = info_curso.get("fullname")

    cursor.execute('''
        INSERT INTO cursos (moodle_courseid, nombre_corto, nombre_completo)
        VALUES (%s, %s, %s)
        ON DUPLICATE KEY UPDATE
            nombre_corto = COALESCE(VALUES(nombre_corto), nombre_corto),
            nombre_completo = COALESCE(VALUES(nombre_completo), nombre_completo)
    ''', (course_id, nombre_corto, nombre_completo))
    conexion.commit()

    cursor.execute("SELECT id FROM cursos WHERE moodle_courseid = %s", (course_id,))
    curso_local_id = cursor.fetchone()[0]

    # 1. Obtener Quizzes, SCORMs y estructura de secciones/unidades
    logger.info("Descubriendo actividades y secciones del curso...")
    raw_quizzes = call_moodle_api("mod_quiz_get_quizzes_by_courses", courseids=[course_id])
    quizzes = MoodleSRLParser.limpiar_quizzes(raw_quizzes) if raw_quizzes else []
    
    raw_scorms = call_moodle_api("mod_scorm_get_scorms_by_courses", courseids=[course_id])
    scorms = MoodleSRLParser.limpiar_scorms(raw_scorms) if raw_scorms else []

    mapa_secciones = sincronizar_secciones_y_mapa(cursor, course_id)
    logger.info(f"Catálogo del curso {course_id}: {len(scorms)} SCORMs, {len(quizzes)} Quizzes.")

    # 1.5 Guardar o actualizar catálogo de actividades (nombres, secciones y fechas de cierre)
    for quiz in quizzes:
        sec_num, sec_nom = (
            mapa_secciones.get(('quiz', int(quiz['quiz_id'])))
            or (mapa_secciones.get(('cmid', int(quiz['cmid']))) if quiz.get('cmid') else None)
            or (0, None)
        )
        cursor.execute('''
            INSERT INTO actividades_curso (moodle_courseid, tipo, instancia_id, nombre, seccion_numero, seccion_nombre, fecha_cierre)
            VALUES (%s, 'quiz', %s, %s, %s, %s, %s)
            ON DUPLICATE KEY UPDATE
                nombre = VALUES(nombre),
                seccion_numero = VALUES(seccion_numero),
                seccion_nombre = VALUES(seccion_nombre),
                fecha_cierre = VALUES(fecha_cierre)
        ''', (
            course_id,
            quiz['quiz_id'],
            quiz['nombre'],
            sec_num,
            sec_nom,
            quiz.get('fecha_cierre') or 0
        ))

    for scorm in scorms:
        sec_num, sec_nom = (
            mapa_secciones.get(('scorm', int(scorm['scorm_id'])))
            or (mapa_secciones.get(('cmid', int(scorm['cmid']))) if scorm.get('cmid') else None)
            or (0, None)
        )
        cursor.execute('''
            INSERT INTO actividades_curso (moodle_courseid, tipo, instancia_id, nombre, seccion_numero, seccion_nombre)
            VALUES (%s, 'scorm', %s, %s, %s, %s)
            ON DUPLICATE KEY UPDATE
                nombre = VALUES(nombre),
                seccion_numero = VALUES(seccion_numero),
                seccion_nombre = VALUES(seccion_nombre)
        ''', (
            course_id,
            scorm['scorm_id'],
            scorm['nombre'],
            sec_num,
            sec_nom
        ))

    # 2. Descubrir y Registrar Estudiantes
    logger.info("Obteniendo estudiantes matriculados en Moodle...")
    raw_users = call_moodle_api("core_enrol_get_enrolled_users", courseid=course_id)
    
    if not raw_users:
        logger.error("Sincronización abortada: No se pudo obtener la lista de usuarios.")
        cursor.close()
        conexion.close()
        return

    estudiantes_moodle = [user for user in raw_users if user.get('id')] 

    for estudiante in estudiantes_moodle:
        moodle_userid = estudiante.get('id')
        email = estudiante.get('email', f"sin_correo_{moodle_userid}@local")
        
        anon_id = f"usr-{uuid.uuid4().hex[:8]}" 
        
        logger.info(f"Registrando/Verificando estudiante ID Moodle: {moodle_userid} (Anon: {anon_id})")
        
        cursor.execute('''
            INSERT IGNORE INTO estudiantes (moodle_userid, email, anon_id) 
            VALUES (%s, %s, %s)
        ''', (moodle_userid, email, anon_id))
        conexion.commit()
        
        cursor.execute("SELECT id FROM estudiantes WHERE moodle_userid = %s", (moodle_userid,))
        resultado = cursor.fetchone()
        
        if not resultado:
            logger.error(f"Error al obtener el ID local para el estudiante {moodle_userid}")
            continue
            
        estudiante_local_id = resultado[0]

        # Registrar/actualizar matrícula del estudiante en el curso
        roles = estudiante.get("roles") or []
        rol = roles[0].get("shortname", "student") if roles and isinstance(roles[0], dict) else "student"
        cursor.execute('''
            INSERT INTO curso_estudiantes (estudiante_id, curso_id, rol)
            VALUES (%s, %s, %s)
            ON DUPLICATE KEY UPDATE rol = VALUES(rol)
        ''', (estudiante_local_id, curso_local_id, rol))

        # Sincronizar Quizzes
        for quiz in quizzes:
            sincronizar_intentos_quiz(cursor, moodle_userid, estudiante_local_id, course_id, quiz['quiz_id'], puntaje_maximo=quiz.get('puntaje_maximo'))

        # Sincronizar SCORMs delegando la extracción de SCOs a la función de tracking
        for scorm in scorms:
            sincronizar_tracking_scorm(cursor, moodle_userid, estudiante_local_id, course_id, scorm['scorm_id'])

    conexion.commit()
    cursor.close()
    conexion.close()
    logger.info("--- [MANUAL] Registro y sincronización completados ---")


def sincronizar_intentos_quiz(cursor, moodle_userid, estudiante_local_id, course_id, quiz_id, puntaje_maximo=None):
    raw_attempts = call_moodle_api("mod_quiz_get_user_attempts", quizid=quiz_id, userid=moodle_userid)
    if not raw_attempts:
        return
        
    intentos = MoodleSRLParser.limpiar_intentos_cuestionario(
        raw_attempts,
        puntaje_maximo=puntaje_maximo
    )
    
    for intento in intentos:
        ts_quiz = intento.get("fecha_fin") or intento.get("fecha_inicio")
        fecha_quiz = datetime.fromtimestamp(ts_quiz) if ts_quiz and ts_quiz > 0 else None

        cursor.execute('''
            INSERT INTO historico_cuestionarios 
            (estudiante_id, moodle_courseid, moodle_quizid, numero_intento, estado, nota, nota_maxima, minutos_usados, fecha_registro)
            VALUES (%s, %s, %s, %s, %s, %s, %s, %s, COALESCE(%s, CURRENT_TIMESTAMP))
            ON DUPLICATE KEY UPDATE
                estado = VALUES(estado),
                nota = VALUES(nota),
                nota_maxima = VALUES(nota_maxima),
                minutos_usados = VALUES(minutos_usados),
                fecha_registro = COALESCE(%s, fecha_registro)
        ''', (
            estudiante_local_id,
            course_id,
            quiz_id,
            intento["numero_intento"],
            intento["estado"],
            intento["nota"],
            intento["nota_maxima"],
            intento["minutos_usados"],
            fecha_quiz,
            fecha_quiz
        ))
        logger.info(f"  + Quiz {quiz_id}: Intento {intento['numero_intento']} sincronizado.")


def sincronizar_tracking_scorm(cursor, moodle_userid, estudiante_local_id, course_id, scorm_id):
    """
    Sincroniza un SCORM guardando todos sus intentos (Intento 1, 2, 3...) vía API oficial.
    """
    res_scoes = call_moodle_api("mod_scorm_get_scorm_scoes", scormid=scorm_id)
    if not res_scoes or "scoes" not in res_scoes:
        return

    intento = 1
    while True:
        estado_final = "incomplete"
        tiempo_total = 0
        puntaje_final = 0.0
        suspend_data_final = None
        fecha_scorm_ts = 0
        hubo_interaccion = False
        tracks_encontrados_en_intento = False

        for sco in res_scoes["scoes"]:
            scoid = sco.get("id")
            
            # Consultamos dinámicamente el intento actual (1, 2, 3...)
            tracks = call_moodle_api(
                "mod_scorm_get_scorm_sco_tracks", 
                userid=moodle_userid, 
                scoid=scoid, 
                attempt=intento
            )
            
            # Verificamos si Moodle devolvió datos para este intento
            if tracks and "data" in tracks and "tracks" in tracks["data"]:
                if len(tracks["data"]["tracks"]) > 0:
                    tracks_encontrados_en_intento = True
                    
                datos_sco = MoodleSRLParser.limpiar_tracking_scorm(tracks)
                
                if datos_sco["estado"] not in ["incomplete", "desconocido"] or datos_sco["suspend_data"] or datos_sco["tiempo_segundos"] > 0:
                    hubo_interaccion = True
                    
                if datos_sco["estado"] in ["completed", "passed"]:
                    estado_final = "completed"
                    
                tiempo_total += datos_sco["tiempo_segundos"]
                puntaje_final = max(puntaje_final, datos_sco["puntaje_raw"])
                
                if datos_sco["suspend_data"]:
                    suspend_data_final = datos_sco["suspend_data"]

                if datos_sco.get("fecha_actividad"):
                    fecha_scorm_ts = max(fecha_scorm_ts, datos_sco["fecha_actividad"])

        # Si iteramos todos los SCOs y ninguno tenía tracks para el intento N, 
        # significa que el alumno no tiene más intentos. Salimos del bucle while.
        if not tracks_encontrados_en_intento:
            break

        # Si hubo interacción, guardamos este intento específico en MySQL
        if hubo_interaccion:
            fecha_scorm = datetime.fromtimestamp(fecha_scorm_ts) if fecha_scorm_ts > 0 else None
            cursor.execute('''
                INSERT INTO historico_scorm 
                (estudiante_id, moodle_courseid, moodle_scormid, numero_intento, estado, tiempo_invertido_segundos, puntaje, suspend_data, fecha_registro)
                VALUES (%s, %s, %s, %s, %s, %s, %s, %s, COALESCE(%s, CURRENT_TIMESTAMP))
                ON DUPLICATE KEY UPDATE 
                    estado = VALUES(estado),
                    tiempo_invertido_segundos = VALUES(tiempo_invertido_segundos),
                    puntaje = VALUES(puntaje),
                    suspend_data = VALUES(suspend_data),
                    fecha_registro = COALESCE(%s, fecha_registro)
            ''', (estudiante_local_id, course_id, scorm_id, intento, estado_final, tiempo_total, puntaje_final, suspend_data_final, fecha_scorm, fecha_scorm))
            
            logger.info(f"  + SCORM ID {scorm_id}: Intento {intento} guardado (Estado: {estado_final}).")
        
        # Pasamos a consultar el siguiente intento
        intento += 1


if __name__ == "__main__":
    CURSOS_ACTIVOS = [5]
    for cid in CURSOS_ACTIVOS:
        registrar_y_sincronizar_curso(cid)