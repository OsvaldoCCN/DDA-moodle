"""Utilidades para armar el contexto de los nodos (sin dependencias del LLM, para probarlas)."""
from datetime import date, timedelta
from typing import Any, List

from langchain_core.messages import AIMessage, HumanMessage, ToolMessage

DIAS = ["lunes", "martes", "miércoles", "jueves", "viernes", "sábado", "domingo"]


def con_dia(d: date) -> str:
    """"jueves 2027-01-07": con la fecha sola, el modelo adivina el día de la semana y se equivoca."""
    return f"{DIAS[d.weekday()]} {d:%Y-%m-%d}"


def hoy_texto() -> str:
    return con_dia(date.today())


def calendario(n: int = 14) -> str:
    """Los próximos días con su fecha, para que el modelo la busque en vez de calcularla."""
    return "; ".join(con_dia(date.today() + timedelta(days=i)) for i in range(1, n + 1))


def proximos_dias(n: int) -> List[str]:
    return [(date.today() + timedelta(days=i)).isoformat() for i in range(1, n + 1)]


def texto(m) -> str:
    c = getattr(m, "content", "")
    return c if isinstance(c, str) else str(c)


def transcripcion_reciente(mensajes: List[Any], turnos: int) -> str:
    """Últimos turnos (sin el mensaje actual) como texto plano, sin mensajes de herramientas."""
    previos = [m for m in mensajes[:-1] if isinstance(m, (HumanMessage, AIMessage)) and texto(m).strip()
               and not getattr(m, "tool_calls", None)]
    lineas = []
    for m in previos[-2 * turnos:]:
        quien = "Estudiante" if isinstance(m, HumanMessage) else "Tutor"
        lineas.append(f"{quien}: {texto(m)[:500]}")
    return "\n".join(lineas)


def herramientas_del_turno(mensajes: List[Any]) -> List[str]:
    """Resultados de herramientas generados después del último mensaje del estudiante."""
    salida = []
    for m in reversed(mensajes):
        if isinstance(m, HumanMessage):
            break
        if isinstance(m, ToolMessage):
            salida.append(f"[{m.name}]\n{texto(m)[:3000]}")
    return list(reversed(salida))
