"""Vectoriza el material guardado en MySQL para que el tutor lo busque por significado.

Uso (desde backend/, después de material.actualizar):
    python -m material.vectorizar --curso 7

Se puede repetir cuando se quiera: solo procesa lo nuevo o modificado y retira lo que ya no existe.
Las preguntas de los SCORM no se vectorizan y las respuestas (material_reservado) ni siquiera se leen.
"""
from __future__ import annotations

import argparse
import hashlib
import logging
import sys
from typing import Any, Callable, Dict, List, Tuple

from core.config import settings
from core.vectorial import Vectorial, conectar
from services.busqueda import fragmentos_buscables

logger = logging.getLogger(__name__)

LOTE = 64


def texto_a_vectorizar(f: Dict[str, Any]) -> str:
    """El contenido precedido por dónde está: una pantalla suelta no siempre nombra su tema."""
    partes = dict.fromkeys(x for x in (f["scorm"], f["paquete"], f["grupo_titulo"], f["titulo"]) if x)
    return " > ".join(partes) + "\n" + f["texto"]


def vectorizar(course_id: int, base: Vectorial, embeber: Callable[[List[str]], List[List[float]]]) -> Tuple[int, int]:
    """Deja la base vectorial igual al material del curso. Devuelve (procesados, retirados)."""
    actuales = {}
    for f in fragmentos_buscables(course_id):
        texto = texto_a_vectorizar(f)
        # La huella es del texto que se envía, así también cambia si se modifica la forma de armarlo
        actuales[f["id"]] = (f["tipo"], hashlib.sha256(texto.encode("utf-8")).hexdigest(), texto)
    guardados = base.guardados(course_id)
    pendientes = [i for i, (_, h, _t) in actuales.items() if guardados.get(i) != h]
    for n in range(0, len(pendientes), LOTE):
        ids = pendientes[n:n + LOTE]
        vectores = embeber([actuales[i][2] for i in ids])
        base.crear(len(vectores[0]))
        base.guardar(course_id, [(i, actuales[i][0], actuales[i][1], v) for i, v in zip(ids, vectores, strict=True)])
    sobran = [i for i in guardados if i not in actuales]
    if sobran:
        base.borrar(sobran)
    return len(pendientes), len(sobran)


def vectorizar_curso(course_id: int) -> bool:
    from core.embeddings import vectores_documentos

    base = conectar()
    if base is None:
        logger.error("Falta QDRANT_URL en backend/.env")
        return False
    nuevos, retirados = vectorizar(course_id, base, vectores_documentos)
    logger.info("Curso %s: %s fragmentos vectorizados, %s retirados, %s en total",
                course_id, nuevos, retirados, len(base.guardados(course_id)))
    return True


def main() -> int:
    logging.basicConfig(level=logging.WARNING, format="%(message)s")
    logger.setLevel(logging.INFO)
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--curso", type=int, action="append", help="id del curso en Moodle (repetible)")
    args = ap.parse_args()
    return 0 if all([vectorizar_curso(c) for c in args.curso or settings.cursos_activos]) else 1


if __name__ == "__main__":
    sys.exit(main())
