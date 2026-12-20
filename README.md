# Diario de Aprendizaje · Tutor SRL con IA para Moodle

Plataforma web de apoyo al **Aprendizaje Autorregulado (SRL)** para estudiantes universitarios, desarrollada como proyecto de tesis de Ingeniería Civil en Informática (Universidad Austral de Chile). Combina dos piezas:

- **Panel de aprendizaje (LAD):** métricas de actividad y progreso de cada estudiante obtenidas desde Moodle (cuestionarios, paquetes SCORM, tiempo de estudio y avance por sección).
- **Tutor socrático conversacional:** un agente construido con **LangGraph** que acompaña al estudiante a planificar, ejecutar y reflexionar sobre su aprendizaje, sin resolver tareas ni explicar materia.

> La versión más reciente (estructura reorganizada, nuevas herramientas del tutor y documentación técnica) está en la rama [`feat/srl-rework-and-docs`](../../tree/feat/srl-rework-and-docs).

## Arquitectura

```
Moodle (Web Services REST) ──► sincronizador.py ──► MySQL 8
                                                      ▲
                     agent/ (LangGraph + LLM) ────────┤
                                ▲                     │
Navegador ── frontend/ (HTML + JS) ──HTTP──► agent/api.py (FastAPI)
```

### Flujo del tutor (LangGraph)

```
gatekeeper ──► srl_classifier ──► data_orchestrator ──┬──► tools ──► generator ──► llm_judge
   │                                                  └──────────────► generator
   └──► (consulta fuera de ámbito: responde y termina)
```

| Nodo | Qué hace |
|---|---|
| `gatekeeper` | Filtra consultas fuera de ámbito (pedir que resuelva ejercicios o explique materia) |
| `srl_classifier` | Clasifica la fase de aprendizaje autorregulado del estudiante |
| `data_orchestrator` | Decide si necesita consultar datos del estudiante |
| `tools` | Consulta el panel (LAD), rendimiento en cuestionarios, esfuerzo en SCORM e historial de conversaciones |
| `generator` | Redacta la respuesta socrática |
| `llm_judge` | Revisa la calidad pedagógica de la respuesta |

## Estructura

| Ruta | Contenido |
|---|---|
| `backend/agent/` | Grafo LangGraph (`graph.py`), nodos, ruteo, herramientas y API FastAPI (`api.py`) |
| `backend/moodle_client.py` | Cliente de los Web Services REST de Moodle |
| `backend/sincronizador.py` | Sincronización periódica de secciones, actividades, cuestionarios y SCORM hacia MySQL |
| `backend/sql/` | Esquema y migraciones de la base de datos |
| `frontend/` | Interfaz web estática: login y panel del estudiante con el chat del tutor |
| `docker-compose.yml` | Base de datos MySQL 8 para desarrollo |

## Tecnologías

Python · LangGraph · LangChain · FastAPI · MySQL · Docker · JavaScript · Moodle Web Services · OpenRouter (LLM)

## Puesta en marcha

```bash
# Base de datos
docker compose up -d

# Backend
cd backend
python -m venv .venv && source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env            # completar credenciales de MySQL y token de Moodle
cp agent/.env.example agent/.env  # clave de API del LLM (OpenRouter)

# Esquema
mysql -h 127.0.0.1 -u <usuario> -p < sql/esquema.sql

# API del tutor
cd agent && uvicorn api:api --reload --port 8000
```

Luego abre `frontend/login.html` con cualquier servidor estático.

## Estado

Proyecto de tesis en desarrollo. Próximo paso: módulo **RAG** para que el tutor consulte el material del curso al responder.

---

Autor: Osvaldo Casas-Cordero Navarro · [LinkedIn](https://www.linkedin.com/in/osvaldo-casas-cordero/)
