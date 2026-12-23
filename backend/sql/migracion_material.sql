-- Migración: material del curso (contenido de los SCORM) para el RAG del tutor.
-- Solo crea tablas nuevas; se puede ejecutar más de una vez. La llena material/actualizar.py.

-- Un registro por SCORM. sha1 es la huella que informa Moodle: si no cambia, no se vuelve a leer.
CREATE TABLE IF NOT EXISTS material_paquetes (
    id INT PRIMARY KEY AUTO_INCREMENT,
    moodle_courseid INT NOT NULL,
    moodle_scormid INT NOT NULL,
    sha1 CHAR(40) NOT NULL,
    formato ENUM('leccion', 'examen') NOT NULL,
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
    tipo ENUM('introduccion', 'teoria', 'ejemplo', 'pregunta', 'cierre', 'enunciado', 'apartado') NOT NULL,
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
