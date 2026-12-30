"""Configuración centralizada del backend.

Todas las variables de entorno se leen aquí y solo aquí. El resto del código importa
`settings` en lugar de llamar a os.getenv() de forma dispersa.

Orden de carga de archivos .env (el primero que define una variable gana):
    1. Variables ya presentes en el entorno del proceso.
    2. backend/.env
    3. backend/agent/.env   (compatibilidad con la configuración anterior)
"""
from __future__ import annotations

import logging
import os
import secrets
import time
from dataclasses import dataclass, field
from pathlib import Path
from typing import List, Optional

from dotenv import load_dotenv

BACKEND_DIR = Path(__file__).resolve().parent.parent
PROJECT_DIR = BACKEND_DIR.parent

load_dotenv(BACKEND_DIR / ".env", override=False)
load_dotenv(BACKEND_DIR / "agent" / ".env", override=False)

logger = logging.getLogger(__name__)


def _env(name: str, default: Optional[str] = None) -> Optional[str]:
    valor = os.getenv(name)
    if valor is None or valor.strip() == "":
        return default
    return valor.strip()


def _env_int(name: str, default: int) -> int:
    try:
        return int(_env(name, str(default)))
    except ValueError:
        logger.warning("Variable %s no es un entero válido; se usa %s", name, default)
        return default




def _env_list(name: str, default: str) -> List[str]:
    return [x.strip() for x in (_env(name, default) or "").split(",") if x.strip()]


@dataclass(frozen=True)
class Settings:
    # Base de datos (MySQL en el VPS, normalmente vía túnel SSH en 127.0.0.1:3307)
    db_host: str = field(default_factory=lambda: _env("DB_HOST", "127.0.0.1"))
    db_port: int = field(default_factory=lambda: _env_int("DB_PORT", 3306))
    db_user: Optional[str] = field(default_factory=lambda: _env("DB_USER"))
    db_password: Optional[str] = field(default_factory=lambda: _env("DB_PASSWORD"))
    db_name: Optional[str] = field(default_factory=lambda: _env("DB_NAME"))
    db_pool_size: int = field(default_factory=lambda: _env_int("DB_POOL_SIZE", 5))

    # Moodle Web Services
    moodle_url: Optional[str] = field(default_factory=lambda: (_env("MOODLE_URL") or "").rstrip("/") or None)
    moodle_token: Optional[str] = field(default_factory=lambda: _env("MOODLE_TOKEN"))
    moodle_timeout_s: int = field(default_factory=lambda: _env_int("MOODLE_TIMEOUT_S", 30))
    minutos_sync: int = field(default_factory=lambda: max(1, _env_int("MINUTOS_SYNC", 30)))
    cursos_activos: List[int] = field(
        default_factory=lambda: [int(x) for x in _env_list("CURSOS_ACTIVOS", "5") if x.isdigit()]
    )

    # LLM (OpenRouter u otro endpoint compatible con OpenAI)
    openrouter_api_key: Optional[str] = field(default_factory=lambda: _env("OPENROUTER_API_KEY"))
    openrouter_url: Optional[str] = field(default_factory=lambda: _env("OPENROUTER_URL"))
    openrouter_model: Optional[str] = field(default_factory=lambda: _env("OPENROUTER_MODEL"))
    # Modelo más barato/rápido para filtrar y clasificar (por defecto, el mismo)
    openrouter_model_rapido: Optional[str] = field(
        default_factory=lambda: _env("OPENROUTER_MODEL_RAPIDO") or _env("OPENROUTER_MODEL"))

    # Búsqueda en el material (RAG). Sin QDRANT_URL se busca por palabras en MySQL.
    embeddings_model: str = field(
        default_factory=lambda: _env("EMBEDDINGS_MODEL", "qwen/qwen3-embedding-8b"))
    qdrant_url: Optional[str] = field(default_factory=lambda: _env("QDRANT_URL"))
    qdrant_api_key: Optional[str] = field(default_factory=lambda: _env("QDRANT_API_KEY"))

    # Tutor
    chat_max_por_hora: int = field(default_factory=lambda: _env_int("CHAT_MAX_POR_HORA", 30))
    # Lo máximo que se insiste con el modelo en un mensaje. El navegador espera un poco más (CHAT_ESPERA_MS, js/api.js)
    chat_plazo_s: int = field(default_factory=lambda: max(5, _env_int("CHAT_PLAZO_S", 40)))
    chat_turnos_contexto: int = field(default_factory=lambda: _env_int("CHAT_TURNOS_CONTEXTO", 6))

    # Autenticación
    auth_secret: str = field(default_factory=lambda: _env("AUTH_SECRET") or "")
    token_ttl_min: int = field(default_factory=lambda: _env_int("TOKEN_TTL_MIN", 480))
    password_min_len: int = field(default_factory=lambda: _env_int("PASSWORD_MIN_LEN", 8))

    # Reglas del panel (LAD)
    cohorte_min: int = field(default_factory=lambda: _env_int("COHORTE_MIN", 5))
    zona_horaria: str = field(default_factory=lambda: _env("ZONA_HORARIA", "America/Santiago"))

    # HTTP
    cors_origins: List[str] = field(
        default_factory=lambda: _env_list(
            "CORS_ORIGINS", "http://localhost:5500,http://127.0.0.1:5500,http://localhost:8080"
        )
    )


settings = Settings()

# Los días y semanas se cuentan en la hora del estudiante, aunque el servidor esté en UTC (tzset no existe en Windows)
if hasattr(time, "tzset"):
    os.environ["TZ"] = settings.zona_horaria
    time.tzset()

if not settings.auth_secret:
    # Sin secreto configurado se genera uno efímero: los tokens dejan de valer al reiniciar.
    # Suficiente para desarrollo local; en el VPS se debe definir AUTH_SECRET en backend/.env.
    logger.warning("AUTH_SECRET no está definido: se usa un secreto temporal (solo desarrollo).")
    object.__setattr__(settings, "auth_secret", secrets.token_urlsafe(48))
