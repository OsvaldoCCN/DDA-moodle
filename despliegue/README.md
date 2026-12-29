# Instalación en el servidor

Un solo comando levanta todo: página web, API, tutor, base de datos, búsqueda (Qdrant), sincronización con Moodle
y respaldo diario. Usa su propia base: no toca la de desarrollo.

**Requisitos:** Docker con Compose, unos 2 GB de RAM libres, los puertos 80 y 443 (o los que se elijan) y salida a
internet hacia el Moodle y OpenRouter.

## Instalar
```bash
git clone -b feat/srl-rework-and-docs https://github.com/OsvaldoCCN/DDA-moodle.git
cd DDA-moodle/despliegue
sh preparar.sh        # crea .env con las claves internas
nano .env             # MOODLE_URL, MOODLE_TOKEN, CURSOS_ACTIVOS y OPENROUTER_API_KEY
```

Primero conviene comprobar la configuración, sin traer todavía datos de estudiantes:

```bash
docker compose up -d --build --wait web
docker compose exec app python -m scripts.verificar_entorno
```

Si todo dice `OK`, se levanta el resto. La primera sincronización empieza enseguida y registra a **todos** los
matriculados del curso:

```bash
docker compose up -d
docker compose logs -f sync
```

## Probar sin abrirla al público
Con `PUERTO_HTTP=127.0.0.1:8090` y `PUERTO_HTTPS=127.0.0.1:8453` en `.env`, la app solo se ve desde el propio servidor. Para
entrar desde otro equipo, se abre un túnel y se visita `http://localhost:8090`:

```bash
ssh -N -L 8090:127.0.0.1:8090 <usuario>@<ip-del-servidor>
```

## Dirección y HTTPS
- `SITIO=:80` sirve por HTTP, solo para probar: las contraseñas viajan sin cifrar.
- `SITIO=tutor.ejemplo.cl` obtiene y renueva solo el certificado. El dominio debe apuntar al servidor, con los puertos
  80 y 443 abiertos desde internet.
- Si otro programa usa el 80, cambia `PUERTO_HTTP` y `PUERTO_HTTPS`; en ese caso el certificado lo pone ese otro servidor web.

Después de editar `.env`: `docker compose up -d`.

## Uso diario
| Qué | Comando (desde `despliegue/`) |
|---|---|
| Estado | `docker compose ps` |
| Errores de la app | `docker compose logs --tail 100 app` |
| Última sincronización | `docker compose logs --tail 50 sync` |
| Actualizar la app | `git pull && docker compose up -d --build` |
| Detener sin perder datos | `docker compose down` |

**Nunca uses `docker compose down -v`:** borra la base de datos.

Si una actualización trae un archivo `backend/sql/migracion_*.sql` nuevo, hay que aplicarlo a mano: el esquema solo
se carga la primera vez.

## Respaldos
Quedan en `despliegue/respaldos/`, uno al día y otro en cada arranque, por 60 días. Cópialos también fuera del servidor:
contienen datos de estudiantes. Para restaurar uno (reemplaza los datos actuales):

```bash
docker compose exec -T db sh -c 'mysql -u"$MYSQL_USER" -p"$MYSQL_PASSWORD" "$MYSQL_DATABASE"' < respaldos/ARCHIVO.sql
```
