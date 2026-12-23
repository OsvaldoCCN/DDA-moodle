"""Prueba minima: ¿se pueden bajar los SCORM desde Moodle con la API y el token actual?

Uso (desde la carpeta backend/, donde esta tu .env con MOODLE_URL y MOODLE_TOKEN):
    python probar_descarga_scorm.py --curso 5                 # lista los SCORM y baja solo el primero
    python probar_descarga_scorm.py --curso 5 --scormid 12    # baja un SCORM concreto
    python probar_descarga_scorm.py --curso 5 --todos         # baja todos los del curso

No imprime nunca el token. Escribe en ./scorm_descargas/curso_<id>/scorm_<id>/
"""
import argparse
import os
import re
import sys
import zipfile
from pathlib import Path

import requests

try:
    from dotenv import load_dotenv
    load_dotenv()
except ImportError:
    pass

TOKEN = os.getenv("MOODLE_TOKEN")
URL_BASE = (os.getenv("MOODLE_URL") or "").rstrip("/")


def ocultar(texto: str) -> str:
    """Quita el token de cualquier texto antes de imprimirlo."""
    return texto.replace(TOKEN, "***") if TOKEN else texto


def llamar_api(wsfunction: str, **params):
    payload = {"wstoken": TOKEN, "wsfunction": wsfunction, "moodlewsrestformat": "json"}
    for k, v in params.items():
        if isinstance(v, (list, tuple)):
            for i, item in enumerate(v):
                payload[f"{k}[{i}]"] = item
        else:
            payload[k] = v
    r = requests.post(f"{URL_BASE}/webservice/rest/server.php", data=payload, timeout=60)
    r.raise_for_status()
    data = r.json()
    if isinstance(data, dict) and data.get("exception"):
        raise RuntimeError(f"Moodle [{data.get('errorcode')}]: {data.get('message')}")
    return data


def nombre_seguro(texto: str) -> str:
    return re.sub(r"[^\w.\- ]", "_", texto or "sin_nombre").strip()[:80]


def descargar(scorm: dict, destino_base: Path) -> bool:
    nombre = scorm.get("name")
    url = scorm.get("packageurl")
    print(f"\n--- SCORM id={scorm.get('id')} · {nombre}")
    if not url:
        print("  X  La respuesta NO trae 'packageurl'. No se puede descargar por este camino.")
        return False
    print(f"  URL: {ocultar(url)}")

    carpeta = destino_base / f"scorm_{scorm['id']}"
    carpeta.mkdir(parents=True, exist_ok=True)
    archivo_zip = carpeta / "paquete.zip"

    try:
        r = requests.get(url, params={"token": TOKEN}, stream=True, timeout=120)
    except requests.RequestException as e:
        print(f"  X  Error de red: {ocultar(str(e))}")
        return False

    print(f"  HTTP {r.status_code} · Content-Type: {r.headers.get('Content-Type')}")
    contenido = r.content
    if r.status_code != 200 or contenido[:2] != b"PK":
        # Moodle suele responder con un JSON de error en vez de un zip
        print("  X  No llego un .zip. Primeros bytes de la respuesta:")
        print("     " + ocultar(contenido[:300].decode("utf-8", errors="replace")))
        if b"accessexception" in contenido:
            print("  ?  Acceso denegado. Causas habituales: (1) el servicio web del token no tiene "
                  "'Can download files'; (2) el SCORM tiene 'protectpackagedownloads' y el usuario del "
                  "token no es profesor con edicion; (3) el usuario del token no tiene acceso al curso.")
        return False

    archivo_zip.write_bytes(contenido)
    print(f"  OK Descargado: {len(contenido) / 1024:.0f} KB")

    try:
        with zipfile.ZipFile(archivo_zip) as z:
            z.extractall(carpeta / "contenido")
            nombres = z.namelist()
    except zipfile.BadZipFile:
        print("  X  El archivo no es un zip valido.")
        return False

    tiene_manifest = "imsmanifest.xml" in nombres
    tiene_content = "content.js" in nombres
    print(f"  imsmanifest.xml: {'si' if tiene_manifest else 'NO'} · content.js: {'si' if tiene_content else 'NO'}"
          f" · {len(nombres)} archivos")
    if not tiene_content:
        print("  !  Sin content.js: este paquete no sigue el formato del extractor (se saltaria).")
    return tiene_content


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--curso", type=int, required=True, help="moodle_courseid")
    ap.add_argument("--scormid", type=int, help="bajar solo este SCORM")
    ap.add_argument("--todos", action="store_true", help="bajar todos los del curso")
    args = ap.parse_args()

    if not TOKEN or not URL_BASE:
        sys.exit("Falta MOODLE_TOKEN o MOODLE_URL en el entorno / .env")

    print(f"Moodle: {URL_BASE}")
    try:
        resp = llamar_api("mod_scorm_get_scorms_by_courses", courseids=[args.curso])
    except Exception as e:
        sys.exit(f"Fallo la llamada a la API: {ocultar(str(e))}")

    scorms = resp.get("scorms", []) if isinstance(resp, dict) else []
    print(f"SCORMs encontrados en el curso {args.curso}: {len(scorms)}")
    if not scorms:
        sys.exit("Nada que descargar (¿curso incorrecto o el token no ve el curso?).")

    print("\nCampos que devuelve Moodle para cada SCORM:")
    print("  " + ", ".join(sorted(scorms[0].keys())))
    for s in scorms:
        print(f"  id={s.get('id'):<5} sha1={str(s.get('sha1hash'))[:10]:<10} "
              f"modif={s.get('timemodified')} visible={s.get('visible')} "
              f"protegido={s.get('protectpackagedownloads')} · {s.get('name')} · "
              f"packageurl={'si' if s.get('packageurl') else 'NO'}")

    if args.scormid:
        elegidos = [s for s in scorms if s.get("id") == args.scormid]
        if not elegidos:
            sys.exit(f"No hay un SCORM con id {args.scormid} en ese curso.")
    elif args.todos:
        elegidos = scorms
    else:
        elegidos = scorms[:1]

    destino = Path("scorm_descargas") / f"curso_{args.curso}"
    ok = sum(descargar(s, destino) for s in elegidos)
    print(f"\nResumen: {ok}/{len(elegidos)} descargados con content.js. Carpeta: {destino.resolve()}")


if __name__ == "__main__":
    main()