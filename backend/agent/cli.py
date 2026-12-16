"""Cliente de consola para probar el tutor sin el frontend.

Uso (desde backend/):
    python -m agent.cli --estudiante 3 --curso 5
"""
import argparse

from langchain_core.messages import HumanMessage

from agent.graph import app


def main() -> None:
    parser = argparse.ArgumentParser(description="Tutor socrático SRL en consola")
    parser.add_argument("--estudiante", type=int, required=True, help="ID interno del estudiante")
    parser.add_argument("--curso", type=int, required=True, help="ID del curso en Moodle")
    args = parser.parse_args()

    print("=" * 60)
    print("  Tutor Socrático SRL  ·  escribe 'salir' para terminar")
    print("=" * 60 + "\n")
    config = {"configurable": {"thread_id": f"cli_est_{args.estudiante}_curso_{args.curso}"}}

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

        estado = app.invoke(
            {
                "messages": [HumanMessage(content=texto)],
                "estudiante_id": args.estudiante,
                "moodle_courseid": args.curso,
                "user_message": texto,
            },
            config=config,
        )
        fase = estado.get("fase_srl_actual", "indefinida")
        juez = estado.get("evaluacion_juez", {}).get("estado", "aprobado")
        print(f"\n[Fase SRL={fase.upper()} | Juez={juez.upper()}]")
        print(f"Tutor: {estado['messages'][-1].content}\n" + "-" * 60)


if __name__ == "__main__":
    main()
