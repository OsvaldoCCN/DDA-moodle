# Diario de Aprendizaje · Tutor SRL

Plataforma web de apoyo al **Aprendizaje Autorregulado (SRL)** para estudiantes de primeros años de
la Facultad de Ciencias de la Ingeniería (UACh). Combina:

- **Panel de aprendizaje (LAD)** con métricas de actividad y progreso obtenidas de Moodle/Siveduc:
  racha diaria, calendario de actividad, minutos de la semana frente a la meta, secciones completadas,
  rendimiento por intento y una comparación **anónima** con el promedio del curso.
- **Tutor socrático conversacional** (LangGraph + LLM) que acompaña las fases de Planeación,
  Ejecución y Autorreflexión sin resolver tareas ni explicar materia.

Forma parte de un proyecto de tesis; el piloto se ejecuta sobre cursos virtuales de Moodle.

---

## Arquitectura en una mirada

```
Moodle / Siveduc ──(Web Services REST)──► sync/ (cron) ──► MySQL (VPS)
                                                            ▲      │
                                    agent/ (LangGraph) ─────┘      │
                                           ▲                       ▼
Navegador ── frontend/ (HTML+JS) ──HTTP──► api/ (FastAPI) ◄── services/ (LAD, progreso, auth)
```

| Carpeta | Contenido |
|---|---|
| `backend/core/` | Configuración (`config.py`), pool MySQL (`db.py`), hash de contraseñas y tokens (`security.py`) |
| `backend/services/` | Lógica de negocio: panel (`lad.py`), constancia/rachas/cohorte (`progreso.py`), autenticación (`auth.py`) |
| `backend/api/` | API HTTP FastAPI (`main.py`) y dependencias de autenticación (`deps.py`); también sirve el frontend |
| `backend/agent/` | Tutor socrático: grafo LangGraph, nodos, herramientas de consulta y cliente de consola |
| `backend/sync/` | Sincronización con Moodle (`sinc_manual` para el registro inicial, `sincronizador` y `servicio` para la periódica) |
| `backend/sql/` | Esquema y migraciones MySQL |
| `backend/scripts/` | Utilidades exploratorias (inspección de Moodle, descarga de paquetes SCORM) |
| `backend/tests/` | Pruebas unitarias (pytest) |
| `frontend/` | Interfaz web estática (sin framework): `login.html`, `panel.html`, `css/tokens.css` |

## Requisitos

- Python 3.11 o superior (desarrollado con 3.14)
- Acceso a la base MySQL 8 del VPS (vía túnel SSH) o un MySQL local (`docker-compose.yml`)
- Token de Web Services de Moodle con: `core_course_get_contents`, `core_enrol_get_enrolled_users`,
  `core_enrol_get_users_courses`, `mod_quiz_get_quizzes_by_courses`, `mod_quiz_get_user_attempts`,
  `mod_scorm_get_scorms_by_courses`, `mod_scorm_get_scorm_scoes` y `mod_scorm_get_scorm_sco_tracks`
  (opcional: `core_course_get_courses_by_field`)
- Clave de API de un proveedor compatible con OpenAI (OpenRouter) para el tutor

## Puesta en marcha

```bash
# 1. Dependencias
cd backend
python -m venv .venv && source .venv/bin/activate      # Windows: .venv\Scripts\activate
pip install -r requirements.txt

# 2. Variables de entorno
cp .env.example .env      # completa los valores (ver tabla abajo)

# 3. Túnel a la base de datos del VPS (deja esta terminal abierta)
ssh -N -L 3307:127.0.0.1:3306 -L 6333:127.0.0.1:6333 <usuario>@<ip-del-vps>

# 4. Esquema / migraciones (solo la primera vez; instalación nueva: sql/esquema.sql)
mysql -h 127.0.0.1 -P 3307 -u <usuario> -p srl_tesis_db < sql/migracion_auth.sql
mysql -h 127.0.0.1 -P 3307 -u <usuario> -p srl_tesis_db < sql/migracion_tutor.sql
mysql -h 127.0.0.1 -P 3307 -u <usuario> -p srl_tesis_db < sql/migracion_material.sql
mysql -h 127.0.0.1 -P 3307 -u <usuario> -p srl_tesis_db < sql/migracion_textos.sql
mysql -h 127.0.0.1 -P 3307 -u <usuario> -p srl_tesis_db < sql/migracion_trazas.sql
mysql -h 127.0.0.1 -P 3307 -u <usuario> -p srl_tesis_db < sql/migracion_sincronizacion.sql

# 5. Servidor (API + frontend) en http://127.0.0.1:8000
uvicorn api.main:app --reload --port 8000
```

Abre `http://127.0.0.1:8000`. Para ver la interfaz **sin backend**, usa `http://127.0.0.1:8000/login.html?demo=1`
(o abre `frontend/login.html?demo=1` con cualquier servidor estático): cualquier correo sirve, con la parte
antes de la `@` como contraseña inicial.

### Otros comandos (desde `backend/`)

| Acción | Comando |
|---|---|
| Registrar un curso y sus estudiantes desde Moodle | `python -m sync.sinc_manual --curso 5` |
| Traer a quienes tienen actividad nueva (`--completo`: a todos) | `python -m sync.sincronizador` |
| Sincronización continua, para el servidor | `python -m sync.servicio` |
| Probar el tutor en consola | `python -m agent.cli --estudiante 3 --curso 5` |
| Descargar el material de un curso desde Moodle | `python -m material.actualizar --curso 7` |
| Vectorizar el material para la búsqueda del tutor | `python -m material.vectorizar --curso 7` |
| Comparar modelos de búsqueda (usa OpenRouter) | `python -m scripts.evaluar_busqueda` |
| Evaluar qué herramienta elige el tutor (usa el LLM) | `python -m scripts.evaluar_herramientas` |
| Evaluar el filtro de entrada del tutor (usa el LLM) | `python -m scripts.evaluar_entrada` |
| Ver qué responde el tutor en cada camino (usa el LLM, datos simulados) | `python -m scripts.evaluar_caminos` |
| Crear / borrar estudiantes de prueba | `python -m scripts.datos_prueba --curso 5 [--cantidad 1] [--borrar]` |
| Pruebas unitarias | `python -m pytest tests` |

## Despliegue

Todo el sistema se levanta con Docker desde [`despliegue/`](despliegue/README.md).

## Variables de entorno

Todas se leen en `backend/core/config.py`. Plantilla completa: [`backend/.env.example`](backend/.env.example).

| Variable | Descripción | Por defecto |
|---|---|---|
| `DB_HOST`, `DB_PORT` | MySQL; con el túnel: `127.0.0.1` y `3307` | `127.0.0.1`, `3306` |
| `DB_USER`, `DB_PASSWORD`, `DB_NAME` | Credenciales y base | — |
| `DB_POOL_SIZE` | Conexiones del pool | `5` |
| `MOODLE_URL`, `MOODLE_TOKEN` | Web Services de Moodle | — |
| `CURSOS_ACTIVOS` | Cursos que sincroniza el cron (coma) | `5` |
| `OPENROUTER_API_KEY`, `OPENROUTER_URL`, `OPENROUTER_MODEL` | LLM del tutor | — |
| `OPENROUTER_MODEL_RAPIDO` | Modelo para filtrar y clasificar mensajes | `OPENROUTER_MODEL` |
| `EMBEDDINGS_MODEL` | Modelo que vectoriza el material del curso | `qwen/qwen3-embedding-8b` |
| `QDRANT_URL`, `QDRANT_API_KEY` | Base vectorial; sin URL, el tutor busca por palabras | — |
| `CHAT_MAX_POR_HORA` | Mensajes al tutor por estudiante por hora | `30` |
| `CHAT_PLAZO_S` | Segundos que el tutor insiste con el modelo antes de avisar que no pudo | `40` |
| `CHAT_TURNOS_CONTEXTO` | Turnos de la sesión que recuerda el tutor | `6` |
| `AUTH_SECRET` | Secreto para firmar tokens (**obligatorio en el VPS**) | temporal |
| `TOKEN_TTL_MIN` | Duración de la sesión (min) | `480` |
| `PASSWORD_MIN_LEN` | Largo mínimo de contraseña | `8` |
| `ZONA_HORARIA` | Hora con que se cuentan los días de actividad | `America/Santiago` |
| `COHORTE_MIN` | Mínimo de estudiantes para mostrar la comparación | `5` |
| `CORS_ORIGINS` | Orígenes permitidos si el frontend se sirve aparte | localhost |

> Los archivos `.env` **nunca** se versionan (`.gitignore`). Si un secreto llegó a git alguna vez, rótalo.

## Inicio de sesión

Los estudiantes ingresan con el **correo que tienen en Moodle**. En el primer ingreso la contraseña es
la parte del correo antes de la `@`, y el sistema obliga a cambiarla antes de mostrar el panel.
Las contraseñas se guardan con scrypt y la sesión usa un token firmado (HMAC) con `AUTH_SECRET`.
Para restablecer la contraseña de un estudiante: `DELETE FROM credenciales_estudiante WHERE estudiante_id = <id>;`
