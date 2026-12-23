"""Convierte el `content.js` de un SCORM en fragmentos de texto listos para buscar.

Cada fragmento lleva por separado lo que el tutor puede usar (`texto`) y lo que revela soluciones
(`reserva`: alternativa correcta, pista, explicación y desarrollo de los exámenes).
"""
from __future__ import annotations

import re
from dataclasses import dataclass, field
from html.parser import HTMLParser
from typing import Dict, List, Optional

from material.js_literal import leer_asignacion

_TIPOS = {"intro": "introduccion", "theory": "teoria", "example": "ejemplo", "closing": "cierre"}
_BLOQUES = {"p", "div", "li", "ul", "ol", "tr", "table", "figure", "figcaption", "section", "br",
            "h1", "h2", "h3", "h4"}
_OMITIR = {"svg", "button", "script", "style"}
_SIN_CIERRE = {"br", "img", "hr", "input"}


@dataclass
class Fragmento:
    clave: str                      # identificador estable dentro del SCORM
    orden: int                      # posición de la pantalla en el recurso
    tipo: str                       # introduccion, teoria, ejemplo, pregunta, cierre, enunciado, apartado
    titulo: str
    texto: str
    grupo_id: str = ""
    grupo_titulo: str = ""
    reserva: Dict[str, str] = field(default_factory=dict)


@dataclass
class Material:
    formato: str                    # leccion | examen
    titulo: str
    fragmentos: List[Fragmento]


class _Texto(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.partes: List[str] = []
        self.pila: List[tuple] = []   # (etiqueta, se_omite_su_texto)

    def _omitiendo(self) -> bool:
        return any(o for _, o in self.pila)

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if not self._omitiendo():
            if tag in _BLOQUES:
                self.partes.append("\n")
            elif tag in ("td", "th"):
                self.partes.append(" | ")
            if a.get("data-tex"):
                self.partes.append(f" ${' '.join(a['data-tex'].split())}$ ")
            descripcion = a.get("alt") if tag == "img" else a.get("aria-label") if tag == "svg" else None
            if descripcion:
                self.partes.append(f"\n[Imagen: {descripcion}]\n")
        if tag not in _SIN_CIERRE:
            self.pila.append((tag, tag in _OMITIR or bool(a.get("data-tex"))))

    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag, attrs)
        if tag not in _SIN_CIERRE:
            self.pila.pop()

    def handle_endtag(self, tag):
        for i in range(len(self.pila) - 1, -1, -1):
            if self.pila[i][0] == tag:
                del self.pila[i:]
                break
        if tag in _BLOQUES and not self._omitiendo():
            self.partes.append("\n")

    def handle_data(self, data):
        if not self._omitiendo():
            self.partes.append(re.sub(r"\s+", " ", data))


def a_texto(html: Optional[str]) -> str:
    """HTML → texto plano. Conserva las fórmulas como $...$ y la descripción de las imágenes."""
    lector = _Texto()
    lector.feed(html or "")
    lector.close()
    lineas = (re.sub(r"\s+", " ", x) for x in "".join(lector.partes).split("\n"))
    lineas = (re.sub(r" ([,.;:?!)])", r"\1", x).strip().strip("|").strip() for x in lineas)
    return "\n".join(x for x in lineas if x)


def _unir(*partes: Optional[str]) -> str:
    return "\n".join(p for p in partes if p)


def _formulas(lista) -> str:
    return "\n".join(f"${' '.join(f.split())}$" for f in lista or [])


def _leccion(contenido: dict) -> Material:
    frags: List[Fragmento] = []
    for orden, p in enumerate(contenido["screens"]):
        comun = dict(orden=orden, grupo_id=p.get("groupId") or "", grupo_titulo=a_texto(p.get("groupTitle")))
        titulo = a_texto(p.get("title"))
        menu = a_texto(p.get("navTitle"))
        if menu.lower().startswith(titulo.lower()):
            titulo = menu                       # "Ejemplo" + "Ejemplo: raíz" -> "Ejemplo: raíz"
        elif menu:
            titulo = f"{titulo}: {menu}"
        if p.get("type") != "check":
            frags.append(Fragmento(clave=p["id"], tipo=_TIPOS[p["type"]], titulo=titulo,
                                   texto=_unir(a_texto(p.get("lead")), a_texto(p.get("body"))), **comun))
            continue
        for q in p["questions"]:
            opciones = {c["id"]: a_texto(c["html"]) for c in q["choices"]}
            frags.append(Fragmento(
                # Mismo id que guarda el SCORM en suspend_data: permite ir del error al contenido
                clave=q["id"], tipo="pregunta", titulo=titulo,
                texto=_unir(a_texto(q["prompt"]), *(f"- {o}" for o in opciones.values())),
                reserva={"correcta": opciones[q["correctId"]], "pista": a_texto(q.get("hint")),
                         "desarrollo": a_texto(q.get("explanation"))}, **comun))
    return Material("leccion", a_texto(contenido.get("title")), frags)


def _examen(pantallas: list) -> Material:
    """Un fragmento por pantalla de contexto y uno por apartado (plan + resolución).

    El planteamiento, los pasos y el cierre adelantan resultados: van a la reserva.
    """
    frags: List[Fragmento] = []
    apartados: Dict[str, Fragmento] = {}
    nombre = ""
    for orden, p in enumerate(pantallas):
        seccion, titulo = p["section"], a_texto(p.get("title"))
        if not p.get("mode"):
            tipo = {"intro": "introduccion", "exam": "enunciado", "end": "cierre"}[seccion]
            cuerpo = _unir(a_texto(p.get("question")), a_texto(p.get("body")), _formulas(p.get("formulas")),
                           a_texto(p.get("insight")))
            oculto = tipo == "cierre"
            frags.append(Fragmento(clave=seccion, orden=orden, tipo=tipo, titulo=titulo,
                                   texto="" if oculto else cuerpo, grupo_id=seccion, grupo_titulo=titulo,
                                   reserva={"desarrollo": cuerpo} if oculto else {}))
            nombre = titulo if tipo == "enunciado" else nombre
            continue
        f = apartados.get(seccion)
        if f is None:
            f = apartados[seccion] = Fragmento(clave=f"apartado-{seccion}", orden=orden, tipo="apartado",
                                               titulo=titulo, texto="", grupo_id=seccion, grupo_titulo=titulo,
                                               reserva={"desarrollo": ""})
            frags.append(f)
        if p["mode"] == "plan":
            f.texto = _unir(f.texto, a_texto(p.get("question")), a_texto(p.get("reading")))
            nuevo = _unir(a_texto(p.get("approach")), _formulas(p.get("approachFormulas")),
                          a_texto(p.get("approachInsight")))
        else:
            pasos = p.get("steps") or []
            nombres = [a_texto(s.get("subtitle")) for s in pasos if s.get("kind") != "conclusion"]
            f.texto = _unir(f.texto, "Pasos: " + "; ".join(n for n in nombres if n))
            nuevo = "\n".join(_unir(
                f"{a_texto(s.get('heading'))}: {a_texto(s.get('subtitle'))}", a_texto(s.get("question")),
                a_texto(s.get("body")), _formulas(s.get("formulas")), a_texto(s.get("insight"))) for s in pasos)
        f.reserva["desarrollo"] = _unir(f.reserva["desarrollo"], nuevo)
    return Material("examen", nombre, frags)


def leer(content_js: str) -> Material:
    """Lee el contenido de un paquete. ValueError si no sigue ninguno de los dos formatos conocidos."""
    leccion = leer_asignacion(content_js, "OEV_CONTENT")
    try:
        if leccion:
            material = _leccion(leccion)
        else:
            pantallas = leer_asignacion(content_js, "EXAM_STEPS")
            if not pantallas:
                raise ValueError("no contiene OEV_CONTENT ni EXAM_STEPS")
            material = _examen(pantallas)
    except (KeyError, TypeError, AttributeError) as e:
        raise ValueError(f"estructura inesperada: {type(e).__name__} {e}") from e
    claves = [f.clave for f in material.fragmentos]
    repetidas = {c for c in claves if claves.count(c) > 1}
    if repetidas:
        raise ValueError(f"identificadores repetidos: {', '.join(sorted(repetidas))}")
    return material
