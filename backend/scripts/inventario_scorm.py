"""Inventario de los SCORM ya descargados: que tipos de pantalla tiene cada uno y si traen respuestas.

Uso (desde backend/, despues de probar_descarga_scorm.py --todos):
    python inventario_scorm.py scorm_descargas/curso_6

Solo LEE los content.js. No modifica nada ni se conecta a Moodle. Funciona sin Node (usa expresiones regulares).
"""
import re
import sys
from collections import Counter
from pathlib import Path

RE_PANTALLA = re.compile(r"\bid:\s*'([^']+)',\s*groupId:")
RE_TIPO = re.compile(r"\btype:\s*'([^']+)'")


def analizar(ruta: Path) -> dict:
    txt = ruta.read_text(encoding="utf-8", errors="replace")
    titulo = re.search(r"\btitle:\s*'([^']*)'", txt)
    version = re.search(r"contentVersion:\s*'([^']*)'", txt)
    pantallas = []
    for m in RE_PANTALLA.finditer(txt):
        t = RE_TIPO.search(txt, m.end(), m.end() + 500)
        pantallas.append((m.group(1), t.group(1) if t else "?"))
    return {
        "titulo": titulo.group(1) if titulo else "?",
        "version": version.group(1) if version else "?",
        "pantallas": pantallas,
        "tipos": Counter(t for _, t in pantallas),
        "correctId": txt.count("correctId"),
        "explanation": txt.count("explanation"),
        "solution": len(re.findall(r"\b(?:solution|solucion|answer)\w*:", txt, re.I)),
        "bytes": len(txt.encode("utf-8")),
    }


def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    base = Path(sys.argv[1])
    archivos = sorted(base.glob("scorm_*/contenido/content.js"),
                      key=lambda p: int(re.search(r"scorm_(\d+)", str(p)).group(1)))
    if not archivos:
        sys.exit(f"No encontre content.js en {base}/scorm_*/contenido/")

    todos_tipos = Counter()
    print(f"{'id':<5}{'v':<4}{'pant.':<6}{'KB':<6}{'corr.':<6}{'expl.':<6} tipos · titulo")
    for f in archivos:
        sid = re.search(r"scorm_(\d+)", str(f)).group(1)
        r = analizar(f)
        todos_tipos.update(r["tipos"])
        tipos = ",".join(f"{k}={v}" for k, v in sorted(r["tipos"].items()))
        print(f"{sid:<5}{r['version']:<4}{len(r['pantallas']):<6}{r['bytes']/1024:<6.0f}"
              f"{r['correctId']:<6}{r['explanation']:<6} {tipos} · {r['titulo']}")
    print("\nTipos de pantalla en todo el curso:", dict(todos_tipos))


if __name__ == "__main__":
    main()