USE srl_tesis_db;

-- Crea tabla de secciones/unidades del curso para mostrar todas las secciones en el LAD
CREATE TABLE IF NOT EXISTS secciones_curso (
    id INT AUTO_INCREMENT PRIMARY KEY,
    moodle_courseid INT NOT NULL,
    seccion_numero INT NOT NULL,
    nombre VARCHAR(255) NOT NULL,
    visible TINYINT(1) DEFAULT 1,
    actualizado_en DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY uq_seccion (moodle_courseid, seccion_numero)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Agrega columnas de sección/unidad a actividades_curso para agrupar actividades por unidad de Moodle
ALTER TABLE actividades_curso
  ADD COLUMN seccion_numero INT DEFAULT 0 AFTER nombre,
  ADD COLUMN seccion_nombre VARCHAR(255) NULL AFTER seccion_numero;
