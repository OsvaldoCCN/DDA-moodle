-- Migración: textos del curso (presentación, índice con tiempos) para el RAG del tutor.
-- Solo agrega valores a dos ENUM: no modifica filas. Se puede ejecutar más de una vez.
-- Requiere migracion_material.sql. Los textos los guarda material/actualizar.py con moodle_scormid = 0.

ALTER TABLE material_paquetes
    MODIFY COLUMN formato ENUM('leccion', 'examen', 'textos') NOT NULL;

ALTER TABLE material_fragmentos
    MODIFY COLUMN tipo ENUM('introduccion', 'teoria', 'ejemplo', 'pregunta', 'cierre', 'enunciado', 'apartado',
                            'informacion') NOT NULL;
