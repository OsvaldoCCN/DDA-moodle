USE srl_tesis_db;

-- Agrega columnas de sección/unidad a actividades_curso para agrupar actividades por unidad de Moodle
ALTER TABLE actividades_curso
  ADD COLUMN seccion_numero INT DEFAULT 0 AFTER nombre,
  ADD COLUMN seccion_nombre VARCHAR(255) NULL AFTER seccion_numero;
