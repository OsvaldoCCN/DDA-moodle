#!/bin/sh
# Crea despliegue/.env con claves internas al azar. No sobrescribe uno que ya exista.
set -eu
cd "$(dirname "$0")"
if [ -e .env ]; then echo "Ya existe .env; no se cambió nada."; exit 1; fi
umask 077
clave() { od -An -N32 -tx1 /dev/urandom | tr -d ' \n'; }
sed -e "s/^DB_PASSWORD=$/DB_PASSWORD=$(clave)/" \
    -e "s/^QDRANT_API_KEY=$/QDRANT_API_KEY=$(clave)/" \
    -e "s/^AUTH_SECRET=$/AUTH_SECRET=$(clave)/" .env.example > .env
echo "Listo. Completa MOODLE_URL, MOODLE_TOKEN, CURSOS_ACTIVOS y OPENROUTER_API_KEY en despliegue/.env"
