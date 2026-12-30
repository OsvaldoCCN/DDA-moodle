"""Modelos del tutor y cómo se los llama cuando la red falla."""
import logging
import time
from contextlib import contextmanager
from contextvars import ContextVar
from typing import Any, Iterator, Optional

from langchain_openai import ChatOpenAI
from openai import APIConnectionError, InternalServerError, RateLimitError, Timeout

from core.config import settings

logger = logging.getLogger(__name__)

CONECTAR_S = 4     # si no conecta en este rato, conviene intentar de nuevo que seguir esperando
RESPONDER_S = 15   # una respuesta normal llega en 1 a 4 s
_PASAJEROS = (APIConnectionError, InternalServerError, RateLimitError)  # APIConnectionError incluye las esperas agotadas

# Momento (time.monotonic) en que el estudiante deja de esperar; None: sin plazo común (consola, evaluaciones)
_limite: ContextVar[Optional[float]] = ContextVar("limite_llm", default=None)


class SinTiempo(RuntimeError):
    """El modelo no respondió dentro del plazo del mensaje."""


@contextmanager
def plazo(segundos: float) -> Iterator[None]:
    """Límite para TODAS las llamadas al modelo del bloque juntas."""
    ficha = _limite.set(time.monotonic() + segundos)
    try:
        yield
    finally:
        _limite.reset(ficha)


def invocar(modelo: Any, mensajes: list, maximo_s: Optional[float] = None) -> Any:
    """Llama al modelo e insiste ante cortes de red mientras quede tiempo. `maximo_s` acota esta llamada, para
    los pasos que pueden seguir sin ella."""
    fin = _limite.get() or time.monotonic() + settings.chat_plazo_s
    if maximo_s:
        fin = min(fin, time.monotonic() + maximo_s)
    intento = 0
    while (queda := fin - time.monotonic()) > 0:
        intento += 1
        espera = min(RESPONDER_S, queda)
        try:
            return modelo.invoke(mensajes, timeout=Timeout(espera, connect=min(CONECTAR_S, espera)))
        except _PASAJEROS as e:
            logger.warning("El modelo no respondió (intento %s: %s)", intento, type(e).__name__)
            time.sleep(max(0.0, min(0.5 * intento, 2, fin - time.monotonic())))
    raise SinTiempo(f"sin respuesta del modelo tras {intento} intentos")


def _cliente(modelo: str, **opciones) -> ChatOpenAI:
    return ChatOpenAI(
        model=modelo,
        api_key=settings.openrouter_api_key,
        base_url=settings.openrouter_url,
        max_retries=0,  # los reintentos los hace invocar(), que respeta el plazo
        **opciones,
    )


# Modelo principal: orquestador, generador y juez
llm = _cliente(settings.openrouter_model)
# Modelo rápido (puede ser el mismo): filtro de entrada y clasificación SRL
# Con temperatura 0, para que el mismo mensaje siga siempre el mismo camino
llm_rapido = _cliente(settings.openrouter_model_rapido, temperature=0)
