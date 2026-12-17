from langchain_openai import ChatOpenAI

from core.config import settings


def _cliente(modelo: str) -> ChatOpenAI:
    return ChatOpenAI(
        model=modelo,
        api_key=settings.openrouter_api_key,
        base_url=settings.openrouter_url,
        timeout=60,
        max_retries=2,
    )


# Modelo principal: orquestador, generador y juez
llm = _cliente(settings.openrouter_model)
# Modelo rápido (puede ser el mismo): filtro de entrada y clasificación SRL
llm_rapido = _cliente(settings.openrouter_model_rapido) if settings.openrouter_model_rapido != settings.openrouter_model else llm
