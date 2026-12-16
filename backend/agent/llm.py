from langchain_openai import ChatOpenAI

from core.config import settings

llm = ChatOpenAI(
    model=settings.openrouter_model,
    api_key=settings.openrouter_api_key,
    base_url=settings.openrouter_url,
    timeout=60,
    max_retries=2,
)
