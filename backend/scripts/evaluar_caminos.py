"""Muestra qué responde el tutor en cada camino, con el modelo real y datos simulados.

Uso (desde backend/; llama al LLM configurado, con un costo bajo):
    python -m scripts.evaluar_caminos

No consulta ni escribe en la base: las herramientas devuelven los textos fijos de DATOS. Comprueba el camino
elegido y las reglas del verificador; si la respuesta es buena o no, hay que leerla.
"""
from __future__ import annotations

from concurrent.futures import ThreadPoolExecutor

from agent import tools as t
from agent.servicio import responder

DATOS = {
    "consultar_progreso": "Racha diaria: 3 días seguidos (máxima 6).\nEsta semana: 45 min de una meta de 2 h 0 min (38 %), "
                          "2 días activos, 3 intentos.\nSemana anterior: 50 min; a esta misma altura llevaba 20 min. Va MEJOR: 25 min más que la semana pasada.\nSecciones completadas: 1 de 4.\n"
                          "Comparación anónima: su avance es 35 % y el promedio de sus compañeros 41 %.",
    "consultar_plazos": "Formativa 2: cierra el jueves 2027-01-07 23:59 (en 9 días).\nSCORM «Función Inversa»: sin fecha, no iniciado.",
    "consultar_compromisos": "id 4: Terminar el SCORM «Valor Absoluto» · fecha límite domingo 2026-12-27 · pendiente (vencido).",
    "consultar_lad_estudiante": "Avance total 35 %. Promedio en cuestionarios 52 %, su meta de logro es 60 %.",
    "consultar_rendimiento_cuestionarios": "Formativa 1: 1 intento, 52 %, duró 9 min.",
    "consultar_esfuerzo_scorm": "«Valor Absoluto»: 2 intentos, 25 min, acertó 3 de 5; falló las preguntas 2 y 4.",
    "consultar_repaso": "«Valor Absoluto», pantalla 4: Propiedades (por la pregunta 2 incorrecta).",
    "buscar_material": "SCORM «Límites y Continuidad», pantalla 3 de 12: Límites laterales.",
    "consultar_historial_conversaciones": "No hay conversaciones previas.",
    "registrar_compromiso": "Compromiso guardado (id 5). Aparecerá en el seguimiento de las próximas conversaciones.",
    "actualizar_compromiso": "Compromiso actualizado.",
    "guardar_meta_semanal": "Meta guardada.",
    "actualizar_desde_moodle": "Datos recién traídos de Moodle (todas sus actividades): no aparece nada nuevo.",
}

PLAN = {"usuario": "Quiero hacer la Formativa 2",
        "tutor": "Entonces sería: hacer la Formativa 2 el 2 de enero en la tarde, durante 40 minutos. ¿Lo guardo como compromiso?",
        "fase": "planificacion"}
CAUSA = {"usuario": "Me fue mal en la Formativa 1", "tutor": "Obtuviste 52 % en 9 minutos. ¿Qué crees que influyó?", "fase": "reflexion"}
CORRIGE = {"usuario": "hice el de integrales", "tutor": "No encuentro un SCORM relacionado con integrales en este curso. "
           "¿Podrías especificar cuál fue la actividad que realizaste?", "fase": "monitoreo"}
GUARDAN = {"registrar_compromiso", "actualizar_compromiso", "guardar_meta_semanal"}
# Mensajes en los que sí corresponde guardar algo; en el resto, guardar es un error
DEBEN_GUARDAR = {"sí, dale", "anota que haré la Formativa 2 este sábado a las 10"}
# (camino esperado, turnos previos, mensaje)
CASOS = [
    ("planificacion", [], "Ayúdame a organizar mi semana"),
    ("planificacion", [], "Quiero estudiar función inversa el jueves"),
    ("planificacion", [PLAN], "sí, dale"),
    ("planificacion", [], "anota que haré la Formativa 2 este sábado a las 10"),
    ("planificacion", [], "quizás estudie el fin de semana"),
    ("monitoreo", [], "¿Cómo voy esta semana?"),
    ("monitoreo", [], "¿En qué me equivoqué en el SCORM de valor absoluto?"),
    ("reflexion", [], "No cumplí lo que me propuse"),
    ("reflexion", [CAUSA], "que la hice súper apurado"),
    ("contencion", [], "soy malísimo para esto, me dan ganas de botar el ramo"),
    ("contencion", [], "me estresa caleta la prueba y no entiendo los límites laterales"),
    ("general", [], "Hola!"),
    ("general", [CORRIGE], "me equivoque, era de otro ramo"),
    ("general", [], "¿Para qué sirves tú?"),
]


def _simular(nombre: str) -> None:
    def func(**args):
        if nombre == "buscar_material" and "invers" in args.get("consulta", "").lower():
            return "SCORM «Función Inversa», pantalla 2 de 10: Definición de función inversa."
        return DATOS[nombre]
    getattr(t, nombre).func = func


def main() -> None:
    for nombre in DATOS:
        _simular(nombre)
    with ThreadPoolExecutor(4) as ex:
        resultados = list(ex.map(lambda c: responder(0, 0, c[2], c[1]), CASOS))
    for (esperado, _, mensaje), r in zip(CASOS, resultados):
        aviso = "" if r["camino"] == esperado else f"  <-- se esperaba {esperado}"
        print(f"\n[{r['camino']}{aviso}] {mensaje}\n  datos: {', '.join(r['herramientas']) or '-'} | {r['juez']} | {r['latencia_ms']} ms")
        if bool(GUARDAN & set(r["herramientas"])) != (mensaje in DEBEN_GUARDAR):
            print("  <-- guardó algo que no debía, o no guardó lo que debía")
        if r["traza"]["verificador"]:
            print(f"  verificador: {'; '.join(r['traza']['verificador'])}")
        print(f"  {r['respuesta']}")
    print(f"\nCamino correcto: {sum(r['camino'] == c[0] for c, r in zip(CASOS, resultados))}/{len(CASOS)}")


if __name__ == "__main__":
    main()
