"""Evalúa si el orquestador del tutor elige la herramienta correcta para ubicar temas o repasar errores.

Uso (desde backend/; llama al LLM configurado, con un costo bajo):
    python -m scripts.evaluar_herramientas

Solo mira qué herramienta pide: no la ejecuta ni consulta datos de estudiantes. Va de a una pregunta
para no agotar el margen de solicitudes simultáneas de OpenRouter.
"""
from __future__ import annotations

from langchain_core.messages import AIMessage, HumanMessage

from agent.nodes import data_orchestrator_node
from services.actualizacion import _palabras

TEMA, CURSO, REPASO = "buscar_material:tema", "buscar_material:curso", "consultar_repaso"
ACTUALIZAR = "actualizar_desde_moodle"
# (conversación previa [(estudiante, tutor)], mensaje, herramienta esperada)
CASOS = [
    ([], "no entiendo los límites laterales, ¿dónde los repaso?", TEMA),
    ([], "¿qué reviso para entender la función inversa?", TEMA),
    ([], "quiero repasar valor absoluto", TEMA),
    ([], "¿dónde sale derivadas?", TEMA),
    ([], "me cuesta sacar el dominio cuando hay raíces", TEMA),
    ([], "¿en qué pantalla está el teorema del acotamiento?", TEMA),
    ([("no entiendo los logaritmos", "Revisa el SCORM «Función Logaritmo», pantalla 3.")], "¿y las exponenciales?", TEMA),
    ([], "¿cuánto dura la unidad 3?", CURSO),
    ([], "¿cómo se evalúa el curso?", CURSO),
    ([], "¿cuántas unidades tiene el curso?", CURSO),
    ([], "¿qué debería repasar?", REPASO),
    ([], "¿en qué me equivoqué?", REPASO),
    ([], "quiero volver a intentar el último SCORM, ¿qué miro antes?", REPASO),
    ([], "¿cómo voy esta semana?", "consultar_progreso"),
    ([], "acabo de terminar el SCORM de función inversa", ACTUALIZAR),
    ([], "recién hice la formativa 2, ¿cómo me fue?", ACTUALIZAR),
    ([], "ya terminé el SCORM pero no me aparece en el panel", ACTUALIZAR),
    ([("¿Cómo voy?", "Llevas 45 minutos esta semana.")], "pero si recién hice un SCORM", ACTUALIZAR),
    ([("hice otro nuevo", "No aparece nada nuevo. ¿Cuál fue?"), ("hice el de integrales", "No encuentro ese SCORM en este curso. ¿Cuál fue?")],
     "me equivoque, era de otro ramo", "ninguna"),
    ([("hice un scorm", "Veo que completaste el SCORM Inecuaciones.")], "hice otro nuevo", ACTUALIZAR),
]


def pedidas(respuesta) -> set:
    llamadas = getattr(respuesta, "tool_calls", None) or []
    return {f"{c['name']}:{c['args'].get('sobre')}" if c["name"] == "buscar_material" else c["name"] for c in llamadas}


def nombra_algo(actividad) -> bool:
    """True si el argumento trae un nombre, y no solo "SCORM" u "otro"."""
    return bool(_palabras(actividad or ""))


def main() -> None:
    ok = 0
    for previos, mensaje, esperada in CASOS:
        msgs = [m for u, t in previos for m in (HumanMessage(content=u), AIMessage(content=t))]
        r = data_orchestrator_node({"messages": msgs + [HumanMessage(content=mensaje)], "user_message": mensaje})
        elegidas = pedidas(r["plan_orquestador"]) or {"ninguna"}
        ok += esperada in elegidas
        if ACTUALIZAR in elegidas and esperada != ACTUALIZAR:
            print(f"  - «{mensaje}»: consultó Moodle sin necesidad")
        inventadas = [c["args"]["actividad"] for c in getattr(r["plan_orquestador"], "tool_calls", None) or []
                      if c["name"] == ACTUALIZAR and mensaje == "hice otro nuevo" and nombra_algo(c["args"].get("actividad"))]
        if inventadas:
            print(f"  - «{mensaje}»: inventó la actividad {inventadas}")
        if esperada not in elegidas:
            print(f"  - «{mensaje}»: eligió {', '.join(sorted(elegidas))} (esperada {esperada})")
    print(f"Herramienta correcta: {ok}/{len(CASOS)}")


if __name__ == "__main__":
    main()
