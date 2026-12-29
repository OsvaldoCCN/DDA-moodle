"""Convierte textos en vectores con un modelo de embeddings de OpenRouter."""
from __future__ import annotations

from functools import lru_cache
from typing import List, Optional

from langchain_openai import OpenAIEmbeddings

from core.config import settings

# Algunos modelos esperan una instrucción antes de la consulta (no en los documentos)
_PREFIJO_CONSULTA = {
    "qwen/qwen3-embedding-8b": "Instruct: Dada la pregunta de un estudiante, encuentra la parte del curso "
                               "que trata ese tema\nQuery: ",
}

# Modelos entrenados para recortar el vector: con 1024 de 4096 acierta igual y ocupa la cuarta parte
_DIMENSIONES = {"qwen/qwen3-embedding-8b": 1024}


def identificador(modelo: Optional[str] = None) -> str:
    """Nombre que cambia si los vectores dejan de ser comparables entre sí."""
    modelo = modelo or settings.embeddings_model
    n = _DIMENSIONES.get(modelo)
    return f"{modelo}-{n}" if n else modelo


@lru_cache(maxsize=None)
def _cliente(modelo: str, espera_s: int) -> OpenAIEmbeddings:
    return OpenAIEmbeddings(
        model=modelo,
        api_key=settings.openrouter_api_key,
        base_url=settings.openrouter_url,
        check_embedding_ctx_length=False,  # envía texto; sin esto manda tokens de OpenAI, que otros modelos no leen
        chunk_size=64,
        timeout=espera_s,
        max_retries=1,
    )


def vectores_documentos(textos: List[str], modelo: Optional[str] = None) -> List[List[float]]:
    modelo = modelo or settings.embeddings_model
    return [v[:_DIMENSIONES.get(modelo)] for v in _cliente(modelo, 60).embed_documents(textos)]


def vector_consulta(texto: str, modelo: Optional[str] = None) -> List[float]:
    modelo = modelo or settings.embeddings_model
    # Espera corta: hay un estudiante esperando y, si falla, se busca por palabras
    return _cliente(modelo, 6).embed_query(_PREFIJO_CONSULTA.get(modelo, "") + texto)[:_DIMENSIONES.get(modelo)]
