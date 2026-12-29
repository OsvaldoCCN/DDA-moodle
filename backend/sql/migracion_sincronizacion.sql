-- Migración: cuándo se trajeron por última vez los datos de cada estudiante.
-- Ejecutar UNA vez (MySQL 8 no admite ADD COLUMN IF NOT EXISTS). Solo agrega una columna.
ALTER TABLE curso_estudiantes
    ADD COLUMN sincronizado_ts BIGINT NULL COMMENT 'Hora Unix de la última sincronización completa de sus datos' AFTER fecha_enrolamiento;
