-- 1. Crear la base de datos si no existe (UTF-8 completo) y seleccionarla
CREATE DATABASE IF NOT EXISTS srl_tesis_db
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;
USE srl_tesis_db;

-- 2. Tabla de Cursos
CREATE TABLE IF NOT EXISTS cursos (
    id INT PRIMARY KEY AUTO_INCREMENT,
    moodle_courseid INT UNIQUE NOT NULL,
    nombre_corto VARCHAR(100) NULL,
    nombre_completo VARCHAR(255) NULL,
    fecha_registro DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tabla para secciones/unidades del curso
CREATE TABLE IF NOT EXISTS secciones_curso (
    id INT AUTO_INCREMENT PRIMARY KEY,
    moodle_courseid INT NOT NULL,
    seccion_numero INT NOT NULL,
    nombre VARCHAR(255) NOT NULL,
    visible TINYINT(1) DEFAULT 1,
    actualizado_en DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY uq_seccion (moodle_courseid, seccion_numero)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tabla para actividades del curso
CREATE TABLE IF NOT EXISTS actividades_curso (
    id INT AUTO_INCREMENT PRIMARY KEY,
    moodle_courseid INT NOT NULL,
    tipo ENUM('quiz', 'scorm') NOT NULL,
    instancia_id INT NOT NULL,
    nombre VARCHAR(255) NOT NULL,
    seccion_numero INT DEFAULT 0,
    seccion_nombre VARCHAR(255) NULL,
    fecha_cierre INT DEFAULT 0,
    actualizado_en DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY uq_actividad (moodle_courseid, tipo, instancia_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. Tabla principal de Estudiantes (anonimizada)
CREATE TABLE IF NOT EXISTS estudiantes (
    id INT PRIMARY KEY AUTO_INCREMENT,
    moodle_userid INT UNIQUE NOT NULL,
    nombre VARCHAR(255) NULL,
    email VARCHAR(255) UNIQUE NULL,
    anon_id VARCHAR(50) UNIQUE NOT NULL,
    fecha_registro DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4. Tabla de Matrículas / Inscripciones (Estudiante <-> Curso)
CREATE TABLE IF NOT EXISTS curso_estudiantes (
    id INT PRIMARY KEY AUTO_INCREMENT,
    estudiante_id INT NOT NULL,
    curso_id INT NOT NULL,
    rol VARCHAR(50) DEFAULT 'student',
    fecha_enrolamiento DATETIME DEFAULT CURRENT_TIMESTAMP,
    sincronizado_ts BIGINT NULL COMMENT 'Hora Unix de la última sincronización completa de sus datos',
    FOREIGN KEY (estudiante_id) REFERENCES estudiantes(id) ON DELETE CASCADE,
    FOREIGN KEY (curso_id) REFERENCES cursos(id) ON DELETE CASCADE,
    UNIQUE KEY unique_estudiante_curso_rel (estudiante_id, curso_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 5. Tabla para guardar el progreso de SCORM (Monitoreo y Esfuerzo)
CREATE TABLE IF NOT EXISTS historico_scorm (
    id INT PRIMARY KEY AUTO_INCREMENT,
    estudiante_id INT NOT NULL,
    moodle_courseid INT NOT NULL,
    moodle_scormid INT NOT NULL,
    numero_intento INT NOT NULL DEFAULT 1,
    estado VARCHAR(50),
    tiempo_invertido_segundos INT DEFAULT 0,
    puntaje FLOAT DEFAULT 0.0,
    suspend_data TEXT NULL,
    fecha_registro DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (estudiante_id) REFERENCES estudiantes(id) ON DELETE CASCADE,
    UNIQUE KEY unique_scorm_track (estudiante_id, moodle_courseid, moodle_scormid, numero_intento)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 6. Tabla para guardar los intentos de Cuestionarios (Reflexión y Desempeño)
CREATE TABLE IF NOT EXISTS historico_cuestionarios (
    id INT PRIMARY KEY AUTO_INCREMENT,
    estudiante_id INT NOT NULL,
    moodle_courseid INT NOT NULL,
    moodle_quizid INT NOT NULL,
    numero_intento INT NOT NULL,
    estado VARCHAR(50),
    nota FLOAT DEFAULT 0.0,
    nota_maxima FLOAT DEFAULT 0.0,
    minutos_usados FLOAT DEFAULT 0.0,
    fecha_registro DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (estudiante_id) REFERENCES estudiantes(id) ON DELETE CASCADE,
    UNIQUE KEY unique_intento (estudiante_id, moodle_quizid, numero_intento),
    INDEX idx_cuestionarios_est_curso (estudiante_id, moodle_courseid)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 7. Tabla para el historial del Agente Socrático
CREATE TABLE IF NOT EXISTS interacciones_bot (
    id INT PRIMARY KEY AUTO_INCREMENT,
    estudiante_id INT NOT NULL,
    moodle_courseid INT NOT NULL,
    session_id VARCHAR(64) NULL,
    mensaje_usuario TEXT NOT NULL,
    respuesta_agente TEXT NOT NULL,
    contexto_srl_inyectado TEXT,
    herramientas VARCHAR(500) NULL COMMENT 'JSON con las herramientas usadas',
    juez_estado VARCHAR(20) NULL COMMENT 'aprobado | revisado | corregido | rechazado | sin_evaluar',
    respuesta_original TEXT NULL COMMENT 'Borrador antes de la corrección del juez',
    latencia_ms INT NULL,
    tokens_entrada INT NULL,
    tokens_salida INT NULL,
    valoracion TINYINT NULL COMMENT '1 útil, -1 no útil',
    version_tutor VARCHAR(12) NULL COMMENT 'Huella del código del tutor (agent/*.py)',
    traza JSON NULL COMMENT 'Herramientas con sus datos, problemas del verificador y modelos usados',
    fecha_hora DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (estudiante_id) REFERENCES estudiantes(id) ON DELETE CASCADE,
    INDEX idx_interacciones_est_curso (estudiante_id, moodle_courseid),
    INDEX idx_interacciones_sesion (estudiante_id, moodle_courseid, session_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 8. Tabla: Resumen de Métricas para el LAD y Contexto del Tutor
CREATE TABLE IF NOT EXISTS resumen_lad_estudiante (
    id INT PRIMARY KEY AUTO_INCREMENT,
    estudiante_id INT NOT NULL,
    moodle_courseid INT NOT NULL,
    promedio_quizzes FLOAT DEFAULT 0.0,
    total_quizzes_completados INT DEFAULT 0,
    tiempo_total_scorm_minutos INT DEFAULT 0,
    porcentaje_progreso_curso FLOAT DEFAULT 0.0,
    nivel_riesgo_srl ENUM('bajo', 'medio', 'alto') DEFAULT 'bajo',
    meta_nota_porcentaje DECIMAL(5,2) DEFAULT 70.00,
    meta_minutos_semanales INT DEFAULT 60,
    ultima_actualizacion DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (estudiante_id) REFERENCES estudiantes(id) ON DELETE CASCADE,
    UNIQUE KEY unique_estudiante_curso (estudiante_id, moodle_courseid)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 9. Credenciales de acceso al Diario de Aprendizaje (ver migracion_auth.sql)
CREATE TABLE IF NOT EXISTS credenciales_estudiante (
    estudiante_id INT PRIMARY KEY,
    password_hash VARCHAR(255) NOT NULL,
    debe_cambiar TINYINT(1) NOT NULL DEFAULT 0,
    creado_en DATETIME DEFAULT CURRENT_TIMESTAMP,
    actualizado_en DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (estudiante_id) REFERENCES estudiantes(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Compromisos de estudio acordados con el tutor (ciclo SRL)
CREATE TABLE IF NOT EXISTS compromisos_estudiante (
    id INT PRIMARY KEY AUTO_INCREMENT,
    estudiante_id INT NOT NULL,
    moodle_courseid INT NOT NULL,
    descripcion VARCHAR(300) NOT NULL,
    fecha_limite DATE NULL,
    estado ENUM('pendiente', 'cumplido', 'no_cumplido', 'cancelado') NOT NULL DEFAULT 'pendiente',
    reflexion VARCHAR(300) NULL,
    creado_en DATETIME DEFAULT CURRENT_TIMESTAMP,
    actualizado_en DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (estudiante_id) REFERENCES estudiantes(id) ON DELETE CASCADE,
    INDEX idx_compromisos_est_curso (estudiante_id, moodle_courseid, estado)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Material del curso (ver migracion_material.sql)
-- Un registro por SCORM. sha1 es la huella que informa Moodle: si no cambia, no se vuelve a leer.
CREATE TABLE IF NOT EXISTS material_paquetes (
    id INT PRIMARY KEY AUTO_INCREMENT,
    moodle_courseid INT NOT NULL,
    moodle_scormid INT NOT NULL,
    sha1 CHAR(40) NOT NULL,
    formato ENUM('leccion', 'examen', 'textos') NOT NULL COMMENT 'textos: páginas del curso, con moodle_scormid = 0',
    titulo VARCHAR(255) NOT NULL,
    actualizado_en DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY uq_material_paquete (moodle_courseid, moodle_scormid)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Lo que el tutor puede leer y buscar. clave = id de la pantalla o, en las preguntas, el mismo id
-- que el SCORM guarda en suspend_data. hash indica qué fragmentos habrá que volver a vectorizar.
CREATE TABLE IF NOT EXISTS material_fragmentos (
    id INT PRIMARY KEY AUTO_INCREMENT,
    paquete_id INT NOT NULL,
    clave VARCHAR(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL,
    orden INT NOT NULL,
    tipo ENUM('introduccion', 'teoria', 'ejemplo', 'pregunta', 'cierre', 'enunciado', 'apartado',
              'informacion') NOT NULL,
    grupo_id VARCHAR(150) NOT NULL DEFAULT '',
    grupo_titulo VARCHAR(255) NOT NULL DEFAULT '',
    titulo VARCHAR(500) NOT NULL,
    texto MEDIUMTEXT NOT NULL,
    hash CHAR(64) NOT NULL,
    FOREIGN KEY (paquete_id) REFERENCES material_paquetes(id) ON DELETE CASCADE,
    UNIQUE KEY uq_material_fragmento (paquete_id, clave),
    INDEX idx_material_orden (paquete_id, orden)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Respuestas y desarrollos. Tabla aparte para que ninguna búsqueda del tutor los devuelva por error.
CREATE TABLE IF NOT EXISTS material_reservado (
    fragmento_id INT PRIMARY KEY,
    correcta TEXT NULL,
    pista TEXT NULL,
    desarrollo MEDIUMTEXT NULL,
    FOREIGN KEY (fragmento_id) REFERENCES material_fragmentos(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Cuánto avanzó cada intento cada día, según la diferencia entre sincronizaciones (ver migracion_trazas.sql)
CREATE TABLE IF NOT EXISTS actividad_diaria (
    estudiante_id INT NOT NULL,
    moodle_courseid INT NOT NULL,
    fecha DATE NOT NULL,
    tipo ENUM('quiz', 'scorm') NOT NULL,
    instancia_id INT NOT NULL,
    numero_intento INT NOT NULL,
    segundos INT NOT NULL DEFAULT 0 COMMENT '0: hubo actividad ese día, pero no se sabe cuánta',
    ultima_actividad DATETIME NOT NULL,
    PRIMARY KEY (estudiante_id, moodle_courseid, fecha, tipo, instancia_id, numero_intento),
    FOREIGN KEY (estudiante_id) REFERENCES estudiantes(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Uso del sistema: ingresos, vistas del panel, filtros, cambios de meta, errores del tutor
CREATE TABLE IF NOT EXISTS eventos_uso (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    estudiante_id INT NOT NULL,
    moodle_courseid INT NULL,
    visita_id VARCHAR(64) NULL COMMENT 'Una apertura del panel; NULL si el evento lo genera el servidor',
    tipo VARCHAR(40) NOT NULL,
    detalle JSON NULL,
    creado_en DATETIME(3) NOT NULL,
    FOREIGN KEY (estudiante_id) REFERENCES estudiantes(id) ON DELETE CASCADE,
    INDEX idx_eventos_est_fecha (estudiante_id, creado_en),
    INDEX idx_eventos_tipo (tipo, creado_en)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
