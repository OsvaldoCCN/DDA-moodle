"""Adapta los paquetes SCORM del curso para que reporten lo que lee el proyecto.

Uso (desde backend/):
    python scripts/adaptar_scorm.py scorm_prueba/finales scorm_prueba/finales_adaptados

Solo cambia app.js; el resto del paquete se copia byte a byte y los .zip originales no se tocan.
  - Lecciones (OEV_CONTENT): agrega `results` (acierto por pregunta) y el tiempo de sesión.
  - Exámenes guiados (EXAM_STEPS): agrega `avance` (pasos vistos / total) y el tiempo de sesión.
El tiempo solo corre mientras la pestaña está visible.

Si un app.js no tiene los puntos de inserción esperados, el paquete no se escribe y se informa.
"""
from __future__ import annotations

import sys
import zipfile
from pathlib import Path

MARCA = "[DDA]"

CRONOMETRO = """  // [DDA] Tiempo de sesión: solo corre con la pestaña visible.
  let visibleMs=0,visibleDesde=document.hidden?0:Date.now();
  const tiempoVisible=()=>visibleMs+(visibleDesde?Date.now()-visibleDesde:0);
  document.addEventListener('visibilitychange',()=>{visibleMs=tiempoVisible();visibleDesde=document.hidden?0:Date.now();});
  const tiempoScorm=()=>{const s=Math.floor(tiempoVisible()/1000),p=(n,w)=>String(n).padStart(w,'0');return p(Math.floor(s/3600),4)+':'+p(Math.floor(s%3600/60),2)+':'+p(s%60,2);};

"""

RESULTADOS = """      // [DDA] Acierto por pregunta respondida.
      state.results={};
      data.screens.filter(s=>s.type==='check').flatMap(s=>Array.isArray(s.questions)?s.questions:[s.question])
        .forEach(q=>{if(state.answers[q.id]!==undefined)state.results[q.id]=state.answers[q.id]===q.correctId;});
"""

AVANCE = """    // [DDA] Pasos vistos del desarrollo; no baja al retroceder ni al volver a estudiar.
    const resueltas=data.filter(s=>s.mode==="solve"),pasos=resueltas.reduce((n,s)=>n+s.steps.length,0);
    const vistos=resueltas.reduce((n,s)=>n+(data.indexOf(s)<=(state.maxIndex??state.index)?state.reveals[s.section]:0),0);
    state.avance={vistos:state.completed?pasos:Math.max(vistos,state.avance?.vistos||0),total:pasos};
"""

ANCLA_API = "  function findAPI(win) {\n"

# familia -> [(ancla, texto antes, texto después)]
PARCHES = {
    "leccion": [
        (ANCLA_API, CRONOMETRO, ""),
        ("      set('cmi.core.lesson_location',state.screenId);\n", RESULTADOS, ""),
        ("      set('cmi.suspend_data',compactState());\n", "",
         "      set('cmi.core.session_time',tiempoScorm()); // [DDA]\n"),
        # Algunas lecciones dejan de guardar una vez finalizadas: se registra el tiempo al finalizar
        ("      if(!set('cmi.core.lesson_status','completed'))throw new Error('No se pudo registrar completed.');\n",
         "      set('cmi.core.session_time',tiempoScorm()); // [DDA]\n", ""),
    ],
    "examen": [
        (ANCLA_API, CRONOMETRO, ""),
        ("    const payload=JSON.stringify(state);\n", AVANCE, ""),
        ('        api.LMSSetValue("cmi.core.lesson_location",String(state.index+1));\n', "",
         '        api.LMSSetValue("cmi.core.session_time",tiempoScorm()); // [DDA]\n'),
    ],
}


class NoAdaptable(Exception):
    pass


def familia(js: str) -> str:
    if "window.OEV_CONTENT" in js:
        return "leccion"
    if "window.EXAM_STEPS" in js:
        return "examen"
    raise NoAdaptable("motor desconocido")


def adaptar_js(js: str) -> str:
    """Devuelve el app.js adaptado. Lanza NoAdaptable si no se puede hacer con seguridad."""
    if "cmi.core.session_time" in js:
        raise NoAdaptable("ya reporta session_time")
    crlf = "\r\n" in js
    js = js.replace("\r\n", "\n")
    for ancla, antes, despues in PARCHES[familia(js)]:
        if js.count(ancla) != 1:
            raise NoAdaptable(f"el punto de inserción aparece {js.count(ancla)} veces: {ancla.strip()}")
        js = js.replace(ancla, antes + ancla + despues)
    return js.replace("\n", "\r\n") if crlf else js


def adaptar_zip(origen: Path, destino: Path) -> str:
    """Escribe el paquete adaptado y devuelve su familia."""
    with zipfile.ZipFile(origen) as z:
        nombres = z.namelist()
        if "imsmanifest.xml" not in nombres or "app.js" not in nombres:
            raise NoAdaptable("faltan imsmanifest.xml o app.js en la raíz")
        js = z.read("app.js").decode("utf-8")
        nuevo = adaptar_js(js)
        destino.parent.mkdir(parents=True, exist_ok=True)
        with zipfile.ZipFile(destino, "w", zipfile.ZIP_DEFLATED) as salida:
            for info in z.infolist():
                contenido = nuevo.encode("utf-8") if info.filename == "app.js" else z.read(info)
                salida.writestr(info, contenido, compress_type=zipfile.ZIP_DEFLATED)
    return familia(js)


def main() -> int:
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    origen, destino = Path(sys.argv[1]), Path(sys.argv[2])
    if origen.resolve() == destino.resolve():
        sys.exit("La carpeta de destino debe ser distinta de la de origen.")
    paquetes = sorted(origen.glob("*.zip"))
    if not paquetes:
        sys.exit(f"No hay .zip en {origen}")
    fallas = 0
    for p in paquetes:
        try:
            print(f"OK       {p.name} ({adaptar_zip(p, destino / p.name)})")
        except NoAdaptable as e:
            fallas += 1
            print(f"OMITIDO  {p.name}: {e}")
    print(f"\n{len(paquetes) - fallas} adaptados, {fallas} omitidos")
    return 1 if fallas else 0


if __name__ == "__main__":
    sys.exit(main())
