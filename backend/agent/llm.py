from langchain_openai import ChatOpenAI

from core.config import settings


def _cliente(modelo: str, **opciones) -> ChatOpenAI:
    return ChatOpenAI(
        model=modelo,
        api_key=settings.openrouter_api_key,
        base_url=settings.openrouter_url,
        timeout=60,
        max_retries=2,
        **opciones,
    )


# Modelo principal: orquestador, generador y juez
llm = _cliente(settings.openrouter_model)
# Modelo rápido (puede ser el mismo): filtro de entrada y clasificación SRL
# Con temperatura 0, para que el mismo mensaje siga siempre el mismo camino
llm_rapido = _cliente(settings.openrouter_model_rapido, temperature=0)
