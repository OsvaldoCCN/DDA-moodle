-- Migración: credenciales de acceso al Diario de Aprendizaje
-- Agrega una tabla nueva; NO modifica ni borra datos existentes.
-- Ejecutar una sola vez sobre la base del VPS (vía túnel SSH):
--   mysql -h 127.0.0.1 -P 3307 -u <usuario> -p <base> < backend/sql/migracion_auth.sql

CREATE TABLE IF NOT EXISTS credenciales_estudiante (
    estudiante_id INT PRIMARY KEY,
    password_hash VARCHAR(255) NOT NULL,
    debe_cambiar TINYINT(1) NOT NULL DEFAULT 0,
    creado_en DATETIME DEFAULT CURRENT_TIMESTAMP,
    actualizado_en DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (estudiante_id) REFERENCES estudiantes(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Índice para el login por correo (sin distinguir mayúsculas; la columna ya es UNIQUE)
-- No se requiere índice adicional: la intercalación utf8mb4_unicode_ci ya es insensible a mayúsculas.
