"""Cliente de consola para probar el tutor sin el frontend.

Uso (desde backend/):
    python -m agent.cli --estudiante 3 --curso 5

Ojo: las herramientas que guardan datos (compromisos, metas) escriben en la BD configurada.
"""
import argparse

from agent.servicio import responder
from core.config import settings


def main() -> None:
    parser = argparse.ArgumentParser(description="Tutor socrático SRL en consola")
    parser.add_argument("--estudiante", type=int, required=True, help="ID interno del estudiante")
    parser.add_argument("--curso", type=int, required=True, help="ID del curso en Moodle")
    args = parser.parse_args()

    print("=" * 60)
    print("  Tutor Socrático SRL  ·  escribe 'salir' para terminar")
    print("=" * 60 + "\n")
    turnos = []
    while True:
        try:
            texto = input("Estudiante: ").strip()
        except (KeyboardInterrupt, EOFError):
            print("\nCerrando sesión del tutor.")
            break
        if not texto:
            continue
        if texto.lower() in ("salir", "exit", "quit"):
            print("Cerrando sesión del tutor.")
            break
        r = responder(args.estudiante, args.curso, texto, turnos[-settings.chat_turnos_contexto:])
        turnos.append({"usuario": texto, "tutor": r["respuesta"], "fase": r["fase"]})
        print(f"\n[Fase={r['fase']} | Camino={r['camino']} | Ánimo={r['traza']['animo']} | Juez={r['juez']} | Herramientas={', '.join(r['herramientas']) or '-'} | "
              f"{r['latencia_ms']} ms | tokens {r['tokens_entrada']}+{r['tokens_salida']}]")
        if r["verificador"]:
            print(f"[Verificador: {'; '.join(r['verificador'])}]")
        print(f"Tutor: {r['respuesta']}\n" + "-" * 60)


if __name__ == "__main__":
    main()
