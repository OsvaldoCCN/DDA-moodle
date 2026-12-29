-- Migración: actividad por día y trazas de uso (piloto).
-- Ejecutar UNA vez (MySQL 8 no admite ADD COLUMN IF NOT EXISTS). Respaldar antes.
-- Agrega dos tablas y dos columnas; no modifica ni borra datos existentes.

-- Cuánto avanzó cada intento cada día. Moodle solo informa el total del intento y su última fecha, así
-- que el día a día se obtiene comparando cada sincronización con la anterior: no se puede reconstruir después.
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

-- Punto de partida: los intentos ya guardados, en la única fecha que se conoce de cada uno
INSERT IGNORE INTO actividad_diaria
    (estudiante_id, moodle_courseid, fecha, tipo, instancia_id, numero_intento, segundos, ultima_actividad)
SELECT estudiante_id, moodle_courseid, DATE(fecha_registro), 'scorm', moodle_scormid, numero_intento,
       tiempo_invertido_segundos, fecha_registro
FROM historico_scorm WHERE fecha_registro IS NOT NULL;

INSERT IGNORE INTO actividad_diaria
    (estudiante_id, moodle_courseid, fecha, tipo, instancia_id, numero_intento, segundos, ultima_actividad)
SELECT estudiante_id, moodle_courseid, DATE(fecha_registro), 'quiz', moodle_quizid, numero_intento,
       ROUND(minutos_usados * 60), fecha_registro
FROM historico_cuestionarios WHERE fecha_registro IS NOT NULL;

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

ALTER TABLE interacciones_bot
    ADD COLUMN version_tutor VARCHAR(12) NULL COMMENT 'Huella del código del tutor (agent/*.py)',
    ADD COLUMN traza JSON NULL COMMENT 'Herramientas con sus datos, problemas del verificador y modelos usados';
