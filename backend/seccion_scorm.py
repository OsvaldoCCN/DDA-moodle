"""Muestra en que seccion (unidad) de Moodle esta cada SCORM de un curso.

Uso (desde backend/, donde esta tu .env con MOODLE_URL y MOODLE_TOKEN):
    python seccion_scorm.py --curso 5
    python seccion_scorm.py --curso 5 --todo      # lista tambien quizzes y otras actividades

Solo LEE de Moodle (core_course_get_contents y mod_scorm_get_scorms_by_courses). No imprime el token.
"""
import argparse
import os
import sys

import requests

try:
    from dotenv import load_dotenv
    load_dotenv()
except ImportError:
    pass

TOKEN = os.getenv("MOODLE_TOKEN")
URL_BASE = (os.getenv("MOODLE_URL") or "").rstrip("/")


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


def agrupar(contenidos: list, scorms_api: list, solo_scorm: bool = True):
    """Devuelve (filas, huerfanos).
    filas: lista de dicts con seccion y modulo, en el orden del curso.
    huerfanos: SCORM que la API lista pero que no aparecen en ninguna seccion."""
    filas, vistos = [], set()
    for sec in contenidos:
        num = sec.get("section", 0)
        nombre_sec = sec.get("name") or f"Unidad {num}"
        for mod in sec.get("modules", []):
            if solo_scorm and mod.get("modname") != "scorm":
                continue
            if mod.get("modname") == "scorm":
                vistos.add(mod.get("instance"))
            filas.append({
                "sec_num": num, "sec_nombre": nombre_sec,
                "sec_visible": sec.get("visible", 1),
                "tipo": mod.get("modname"), "instancia": mod.get("instance"),
                "cmid": mod.get("id"), "nombre": mod.get("name"),
                "mod_visible": mod.get("visible", 1),
            })
    huerfanos = [s for s in scorms_api if s.get("id") not in vistos]
    return filas, huerfanos


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--curso", type=int, required=True)
    ap.add_argument("--todo", action="store_true", help="incluir quizzes y otras actividades")
    args = ap.parse_args()

    if not TOKEN or not URL_BASE:
        sys.exit("Falta MOODLE_TOKEN o MOODLE_URL en el entorno / .env")

    try:
        contenidos = llamar_api("core_course_get_contents", courseid=args.curso)
        resp = llamar_api("mod_scorm_get_scorms_by_courses", courseids=[args.curso])
    except Exception as e:
        sys.exit(f"Fallo la llamada a la API: {str(e).replace(TOKEN, '***')}")

    scorms_api = resp.get("scorms", []) if isinstance(resp, dict) else []
    filas, huerfanos = agrupar(contenidos, scorms_api, solo_scorm=not args.todo)

    actual = None
    for f in filas:
        if f["sec_num"] != actual:
            actual = f["sec_num"]
            oculta = "" if f["sec_visible"] else "  [SECCION OCULTA]"
            print(f"\n=== Seccion {f['sec_num']}: {f['sec_nombre']}{oculta}")
        marca = "" if f["mod_visible"] else "  [oculto]"
        print(f"  {f['tipo']:<8} scormid/instancia={str(f['instancia']):<5} cmid={str(f['cmid']):<5} {f['nombre']}{marca}")

    n_scorm = sum(1 for f in filas if f["tipo"] == "scorm")
    print(f"\nSCORM ubicados en secciones: {n_scorm} · listados por la API: {len(scorms_api)}")
    if huerfanos:
        print("SCORM que la API lista pero NO aparecen en ninguna seccion:")
        for s in huerfanos:
            print(f"  id={s.get('id')} · {s.get('name')}")


if __name__ == "__main__":
    main()