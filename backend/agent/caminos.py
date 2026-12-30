"""Caminos del tutor: qué hace según la fase SRL y el ánimo del estudiante.

El enrutador (`elegir_camino`) es código, sin LLM. Cada camino tiene sus instrucciones y los datos que
siempre necesita, aunque el orquestador no los pida.
"""
from __future__ import annotations

from typing import Any, Dict, List, Optional

PLANIFICACION, MONITOREO, REFLEXION = "planificacion", "monitoreo", "reflexion"
CONTENCION, GENERAL, RECHAZO = "contencion", "general", "rechazo"
FASES = (PLANIFICACION, MONITOREO, REFLEXION)
# Caminos que redactan una respuesta (el rechazo usa una plantilla fija)
CAMINOS = (*FASES, CONTENCION, GENERAL)

DATOS_MINIMOS: Dict[str, List[str]] = {
    PLANIFICACION: ["consultar_plazos", "consultar_compromisos"],
    MONITOREO: ["consultar_progreso"],
    REFLEXION: ["consultar_compromisos", "consultar_progreso"],
}

INSTRUCCIONES = {
    PLANIFICACION: """CAMINO: PLANIFICACIÓN. Tu objetivo es que termine con un plan concreto: QUÉ hará, CUÁNDO y CUÁNTO tiempo.
- Mira lo que ya dijo. Si falta uno de esos tres datos, pregunta solo por ese; si faltan varios, propone una opción concreta a partir de los plazos y los pendientes, y pregunta si le acomoda.
- Con los tres claros, resume el plan en una frase y pide su acuerdo para guardarlo como compromiso.
- Si ya tiene un compromiso pendiente, parte por él antes de sumar otro.
- Propón un solo bloque de estudio a la vez, de una hora o menos, con el día y su fecha. Escríbelo en prosa, sin listas.
- Si en este turno una herramienta ya confirmó que se guardó, solo dilo y anímalo; no vuelvas a pedir su acuerdo.
- Tono organizador y cercano.""",
    MONITOREO: """CAMINO: MONITOREO. Tu objetivo es que entienda qué dicen sus datos.
- Responde solo lo que preguntó, con uno o dos datos, y explica qué indican. No agregues otros indicadores ni recites el panel.
- Si algo va bien, di qué lo muestra. Si va atrasado, dilo sin dramatizar y nombra el siguiente paso más cercano.
- Tono analítico y claro.""",
    REFLEXION: """CAMINO: REFLEXIÓN. Tu objetivo es que saque una conclusión útil de lo que hizo.
- Parte por lo que acaba de contar y sigue con ese mismo tema. Usa los datos solo si tratan de eso; si no, no los menciones.
- Si habla de lo que se propuso, compáralo con lo que muestran sus datos.
- Ayúdalo a buscar causas que pueda cambiar: estrategia, tiempo, momento o lugar de estudio. Nunca lo atribuyas a su capacidad.
- Si ya dijo una causa ("la hice apurado"), reconócela y ayúdalo a elegir UN ajuste para la próxima vez; no le preguntes otra vez qué pasó.
- Tono de espejo: honesto y amable.""",
    CONTENCION: """CAMINO: CONTENCIÓN. El estudiante está frustrado, agobiado o desanimado. Primero la persona, después el estudio.
- Parte reconociendo lo que siente con tus palabras y en una frase, sin exagerar ni minimizar ("no es para tanto", "tranquilo").
- Propón UN solo paso pequeño y alcanzable hoy, o una pausa si está agotado. Si nombró un tema y los datos traen dónde está, ese puede ser el paso.
- No menciones racha, metas incumplidas, promedios ni compañeros. No le pidas un plan completo.
- Tono cálido y sencillo.""",
    GENERAL: """CAMINO: GENERAL. Es un saludo, una duda sobre el sistema o un mensaje sin una fase clara.
- Responde lo que preguntó. Si es un saludo, ofrece en una frase en qué puedes ayudar.
- Si corrige o retira algo que dijo, acéptalo con naturalidad en una frase y ofrécele seguir. No repitas lo que ya le habías respondido ni agregues datos de su avance.
- Tono cercano y equilibrado.""",
}


def elegir_camino(valido: bool, fase: str, animo: str) -> str:
    """Orden: no permitido, frustrado y, si no, la fase."""
    if not valido:
        return RECHAZO
    if animo == "frustrado":
        return CONTENCION
    return fase if fase in FASES else GENERAL


def completar_llamadas(camino: str, pedidas: List[Dict[str, Any]], escritura: set,
                       anterior: Optional[str] = None) -> List[Dict[str, Any]]:
    """Agrega los datos mínimos del camino a lo que pidió el orquestador, sin repetir. Si va a guardar algo no
    agrega nada: corren a la vez y se leería el estado anterior. En monitoreo solo agrega si no se pidió ningún
    dato: el progreso semanal distrae cuando pregunta por otra cosa. Si ya venía reflexionando tampoco: esos
    datos ya se vieron y desvían de lo que está contando."""
    nombres = {c["name"] for c in pedidas}
    if nombres & escritura or (camino == MONITOREO and pedidas) or camino == anterior == REFLEXION:
        return pedidas
    faltan = [n for n in DATOS_MINIMOS.get(camino, []) if n not in nombres]
    return pedidas + [{"name": n, "args": {}, "id": f"minimo_{n}", "type": "tool_call"} for n in faltan]


def fase_anterior(turnos: List[Dict[str, str]]) -> Optional[str]:
    """Última fase clara de la sesión: sirve para interpretar un "sí, dale"."""
    return next((t["fase"] for t in reversed(turnos) if t.get("fase") in FASES), None)
