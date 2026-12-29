"""Acceso a la base vectorial (Qdrant). Es el único módulo que la conoce.

Guarda un punto por fragmento de material, con el mismo id que en `material_fragmentos` y solo una
referencia (curso, tipo y hash): los textos siguen en MySQL, así que Qdrant se puede reconstruir con
material.vectorizar. Hay una colección por modelo de embeddings, compartida por todos los cursos.
"""
from __future__ import annotations

import re
import warnings
from functools import lru_cache
from typing import Dict, Iterable, List, Optional, Sequence, Tuple

from qdrant_client import QdrantClient, models

from core.config import settings


class Vectorial:
    def __init__(self, cliente: QdrantClient, vectores: str):
        """vectores: core.embeddings.identificador(); separa los que no son comparables entre sí."""
        self.cliente = cliente
        self.coleccion = "material_" + re.sub(r"[^a-z0-9]+", "_", vectores.lower()).strip("_")

    @staticmethod
    def _del_curso(course_id: int, tipos: Optional[Sequence[str]] = None) -> models.Filter:
        condiciones = [models.FieldCondition(key="course_id", match=models.MatchValue(value=str(course_id)))]
        if tipos:
            condiciones.append(models.FieldCondition(key="tipo", match=models.MatchAny(any=list(tipos))))
        return models.Filter(must=condiciones)

    def crear(self, dimensiones: int) -> None:
        if self.cliente.collection_exists(self.coleccion):
            return
        self.cliente.create_collection(
            self.coleccion,
            vectors_config=models.VectorParams(size=dimensiones, distance=models.Distance.COSINE))
        # Índice por curso: Qdrant agrupa los datos de cada uno y la búsqueda no recorre los demás
        self.cliente.create_payload_index(
            self.coleccion, "course_id",
            models.KeywordIndexParams(type=models.KeywordIndexType.KEYWORD, is_tenant=True))
        self.cliente.create_payload_index(self.coleccion, "tipo", models.PayloadSchemaType.KEYWORD)

    def guardados(self, course_id: int) -> Dict[int, str]:
        """{fragmento_id: hash} de lo que ya está vectorizado en el curso."""
        if not self.cliente.collection_exists(self.coleccion):
            return {}
        salida: Dict[int, str] = {}
        desde = None
        while True:
            puntos, desde = self.cliente.scroll(self.coleccion, scroll_filter=self._del_curso(course_id),
                                                limit=500, offset=desde, with_payload=["hash"])
            salida.update({int(p.id): p.payload["hash"] for p in puntos})
            if desde is None:
                return salida

    def guardar(self, course_id: int, puntos: Iterable[Tuple[int, str, str, Sequence[float]]]) -> None:
        """puntos: (fragmento_id, tipo, hash, vector)."""
        self.cliente.upsert(self.coleccion, wait=True, points=[
            models.PointStruct(id=i, vector=list(v), payload={"course_id": str(course_id), "tipo": tipo, "hash": h})
            for i, tipo, h, v in puntos])

    def borrar(self, ids: List[int]) -> None:
        self.cliente.delete(self.coleccion, points_selector=models.PointIdsList(points=ids), wait=True)

    def buscar(self, course_id: int, vector: Sequence[float], limite: int,
               tipos: Optional[Sequence[str]] = None) -> List[Tuple[int, float]]:
        """[(fragmento_id, similitud)] de mayor a menor, solo del curso (y los tipos) que se indican."""
        r = self.cliente.query_points(self.coleccion, query=list(vector), limit=limite,
                                      query_filter=self._del_curso(course_id, tipos), with_payload=False)
        return [(int(p.id), p.score) for p in r.points]


@lru_cache(maxsize=1)
def conectar() -> Optional[Vectorial]:
    """La base configurada en QDRANT_URL, o None si no hay."""
    if not settings.qdrant_url:
        return None
    from core.embeddings import identificador

    with warnings.catch_warnings():
        # Avisa que la clave viaja por http; aquí va por localhost o por el túnel SSH
        warnings.filterwarnings("ignore", message="Api key is used with an insecure connection")
        cliente = QdrantClient(url=settings.qdrant_url, api_key=settings.qdrant_api_key, timeout=5,
                               check_compatibility=False)
    return Vectorial(cliente, identificador())
