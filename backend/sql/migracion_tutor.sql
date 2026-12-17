-- Migración: mejoras del tutor (compromisos SRL y métricas de cada interacción).
-- Ejecutar UNA vez (MySQL 8 no admite ADD COLUMN IF NOT EXISTS).
-- Solo agrega columnas y una tabla; no modifica ni borra datos existentes.

ALTER TABLE interacciones_bot
    ADD COLUMN session_id VARCHAR(64) NULL AFTER moodle_courseid,
    ADD COLUMN herramientas VARCHAR(500) NULL COMMENT 'JSON con las herramientas usadas',
    ADD COLUMN juez_estado VARCHAR(20) NULL COMMENT 'aprobado | corregido | rechazado | sin_evaluar',
    ADD COLUMN respuesta_original TEXT NULL COMMENT 'Borrador antes de la corrección del juez',
    ADD COLUMN latencia_ms INT NULL,
    ADD COLUMN tokens_entrada INT NULL,
    ADD COLUMN tokens_salida INT NULL,
    ADD COLUMN valoracion TINYINT NULL COMMENT '1 útil, -1 no útil',
    ADD INDEX idx_interacciones_sesion (estudiante_id, moodle_courseid, session_id);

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
