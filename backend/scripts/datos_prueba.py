"""Crea (o elimina) estudiantes de prueba con intentos simulados en un curso.

Los estudiantes de prueba se identifican por moodle_userid >= 990001 y correo @prueba.local,
para poder borrarlos sin tocar datos reales.

Uso (desde backend/):
    python -m scripts.datos_prueba --curso 5            # crea 10 estudiantes
    python -m scripts.datos_prueba --curso 5 --cantidad 1
    python -m scripts.datos_prueba --curso 5 --borrar   # elimina todos los de prueba

Contraseña inicial de cada uno: la parte del correo antes de la @ (p. ej. prueba01).
"""
from __future__ import annotations

import argparse
import json
import random
from datetime import date, datetime, timedelta

from core.db import conexion_directa

USERID_BASE = 990000
DOMINIO = "prueba.local"

# nombre, perfil: (prob. de abordar cada SCORM, habilidad 0-1, semanas activas de las últimas 10,
#                  ¿activo esta semana?, meta de minutos semanales)
PERFILES = [
    ("Valentina Muñoz",  0.95, 0.85, 10, True, 120),
    ("Matías González",  0.85, 0.75, 9,  True, 90),
    ("Catalina Rojas",   0.80, 0.65, 8,  False, 90),
    ("Benjamín Díaz",    0.70, 0.70, 7,  True, 60),
    ("Sofía Pérez",      0.60, 0.55, 6,  False, 60),
    ("Joaquín Soto",     0.50, 0.60, 5,  True, 60),
    ("Isidora Contreras", 0.40, 0.45, 4, False, 45),
    ("Tomás Silva",      0.30, 0.50, 3,  False, 60),
    ("Florencia Morales", 0.20, 0.40, 2, False, 30),
    ("Agustín Reyes",    0.08, 0.35, 1,  False, 30),
]


def _lunes(d: date) -> date:
    return d - timedelta(days=d.weekday())


def _fecha_en_semana(rng: random.Random, lunes: date, hoy: date) -> datetime:
    ultimo = min(6, (hoy - lunes).days)
    dia = lunes + timedelta(days=rng.randint(0, max(0, ultimo)))
    return datetime.combine(dia, datetime.min.time()) + timedelta(hours=rng.randint(9, 22), minutes=rng.randint(0, 59))


def crear(course_id: int, semilla: int = 42, cantidad: int = len(PERFILES)) -> list[dict]:
    rng = random.Random(semilla)
    hoy = date.today()
    lunes_actual = _lunes(hoy)
    con = conexion_directa()
    cur = con.cursor(dictionary=True)
    creados = []
    try:
        cur.execute("SELECT id FROM cursos WHERE moodle_courseid = %s", (course_id,))
        curso = cur.fetchone()
        if not curso:
            raise SystemExit(f"El curso {course_id} no está registrado.")
        cur.execute(
            """SELECT tipo, instancia_id FROM actividades_curso WHERE moodle_courseid = %s
               ORDER BY seccion_numero DESC, instancia_id""",
            (course_id,),
        )
        catalogo = cur.fetchall()
        scorms = [a["instancia_id"] for a in catalogo if a["tipo"] == "scorm"]
        quizzes = [a["instancia_id"] for a in catalogo if a["tipo"] == "quiz"]
        # Preguntas reales de cada SCORM, si el material está cargado: así el tutor puede sugerir qué repasar
        cur.execute(
            """SELECT p.moodle_scormid, p.formato, f.clave FROM material_paquetes p
               LEFT JOIN material_fragmentos f ON f.paquete_id = p.id AND f.tipo = 'pregunta'
               WHERE p.moodle_courseid = %s ORDER BY p.id, f.orden""",
            (course_id,),
        )
        preguntas: dict[int, list[str]] = {}
        examenes = set()
        for f in cur.fetchall():
            if f["formato"] == "examen":
                examenes.add(f["moodle_scormid"])
            elif f["clave"]:
                preguntas.setdefault(f["moodle_scormid"], []).append(f["clave"])

        for i, (nombre, alcance, habilidad, n_semanas, activo_hoy, meta_min) in enumerate(PERFILES[:cantidad], start=1):
            usuario = f"prueba{i:02d}"
            cur.execute(
                """INSERT INTO estudiantes (moodle_userid, nombre, email, anon_id)
                   VALUES (%s, %s, %s, %s)""",
                (USERID_BASE + i, nombre, f"{usuario}@{DOMINIO}", f"prb-{i:02d}"),
            )
            est_id = cur.lastrowid
            cur.execute(
                "INSERT INTO curso_estudiantes (estudiante_id, curso_id, rol) VALUES (%s, %s, 'student')",
                (est_id, curso["id"]),
            )
            cur.execute(
                """INSERT INTO resumen_lad_estudiante
                   (estudiante_id, moodle_courseid, meta_nota_porcentaje, meta_minutos_semanales)
                   VALUES (%s, %s, %s, %s)""",
                (est_id, course_id, 70, meta_min),
            )

            # Semanas activas: las más recientes primero (para formar racha) con algún hueco
            candidatas = [lunes_actual - timedelta(weeks=k) for k in range(0 if activo_hoy else 1, 11)]
            semanas = sorted(candidatas[: n_semanas + 1])
            if len(semanas) > n_semanas:
                semanas.pop(rng.randrange(0, max(1, len(semanas) - 2)))
            def fecha():
                return _fecha_en_semana(rng, rng.choice(semanas), hoy)

            n_scorm = n_quiz = completados = 0
            for scorm_id in scorms:
                if rng.random() > alcance:
                    continue
                claves = preguntas.get(scorm_id) or [f"pregunta-{q}" for q in range(1, rng.randint(3, 6) + 1)]
                n_preg = len(claves)
                n_int = rng.choices([1, 2, 3], weights=[5, 3, 1])[0]
                fechas = sorted(fecha() for _ in range(n_int))
                for intento in range(1, n_int + 1):
                    p = min(0.97, habilidad + 0.12 * (intento - 1))
                    ultimo = intento == n_int
                    completo = (not ultimo) or rng.random() < 0.55 + habilidad * 0.4
                    respondidas = n_preg if completo else rng.randint(0, n_preg - 1)
                    resultados = {k: rng.random() < p for k in claves[:respondidas]}
                    # Los exámenes guiados no tienen preguntas: informan los pasos vistos
                    suspend = json.dumps({"avance": {"vistos": 8 if completo else rng.randint(1, 7), "total": 8}}
                                         if scorm_id in examenes else {
                        "key": f"prueba/{scorm_id}",
                        "screenId": "cierre" if completo else "en-curso",
                        "answers": {k: ("correcta" if v else "incorrecta") for k, v in resultados.items()},
                        "results": resultados,
                    })
                    cur.execute(
                        """INSERT INTO historico_scorm
                           (estudiante_id, moodle_courseid, moodle_scormid, numero_intento, estado,
                            tiempo_invertido_segundos, puntaje, suspend_data, fecha_registro)
                           VALUES (%s, %s, %s, %s, %s, %s, 0, %s, %s)""",
                        (est_id, course_id, scorm_id, intento, "completed" if completo else "incomplete",
                         rng.randint(240, 1500), suspend, fechas[intento - 1]),
                    )
                    n_scorm += 1
                completados += int(completo)

            for quiz_id in quizzes:
                if rng.random() > alcance:
                    continue
                n_int = rng.choices([1, 2], weights=[3, 2])[0]
                fechas = sorted(fecha() for _ in range(n_int))
                for intento in range(1, n_int + 1):
                    p = min(0.97, habilidad + 0.1 * (intento - 1))
                    nota = sum(rng.random() < p for _ in range(4))
                    cur.execute(
                        """INSERT INTO historico_cuestionarios
                           (estudiante_id, moodle_courseid, moodle_quizid, numero_intento, estado,
                            nota, nota_maxima, minutos_usados, fecha_registro)
                           VALUES (%s, %s, %s, %s, 'finished', %s, 4, %s, %s)""",
                        (est_id, course_id, quiz_id, intento, nota, round(rng.uniform(4, 22), 1), fechas[intento - 1]),
                    )
                    n_quiz += 1

            # Sin sincronizaciones previas, cada intento queda completo en su única fecha conocida
            for tipo, tabla, instancia, segundos in (
                    ("scorm", "historico_scorm", "moodle_scormid", "tiempo_invertido_segundos"),
                    ("quiz", "historico_cuestionarios", "moodle_quizid", "ROUND(minutos_usados * 60)")):
                cur.execute(
                    f"""INSERT INTO actividad_diaria (estudiante_id, moodle_courseid, fecha, tipo, instancia_id,
                                                      numero_intento, segundos, ultima_actividad)
                        SELECT estudiante_id, moodle_courseid, DATE(fecha_registro), '{tipo}', {instancia},
                               numero_intento, {segundos}, fecha_registro
                        FROM {tabla} WHERE estudiante_id = %s""", (est_id,))

            con.commit()
            creados.append({
                "id": est_id, "nombre": nombre, "correo": f"{usuario}@{DOMINIO}", "clave_inicial": usuario,
                "intentos_scorm": n_scorm, "scorm_completados": completados, "intentos_quiz": n_quiz,
                "semanas_activas": len(semanas), "activo_esta_semana": activo_hoy, "meta_min": meta_min,
            })
    except Exception:
        con.rollback()
        raise
    finally:
        cur.close()
        con.close()
    return creados


def borrar() -> int:
    con = conexion_directa()
    cur = con.cursor()
    try:
        cur.execute(
            "SELECT id FROM estudiantes WHERE moodle_userid > %s AND email LIKE %s",
            (USERID_BASE, f"%@{DOMINIO}"),
        )
        ids = [r[0] for r in cur.fetchall()]
        if ids:
            marcas = ", ".join(["%s"] * len(ids))
            for tabla in ("historico_scorm", "historico_cuestionarios", "resumen_lad_estudiante",
                          "interacciones_bot", "compromisos_estudiante", "actividad_diaria", "eventos_uso", "credenciales_estudiante",
                          "curso_estudiantes"):
                cur.execute(f"DELETE FROM {tabla} WHERE estudiante_id IN ({marcas})", ids)
            cur.execute(f"DELETE FROM estudiantes WHERE id IN ({marcas})", ids)
        con.commit()
        return len(ids)
    finally:
        cur.close()
        con.close()


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--curso", type=int, required=True)
    ap.add_argument("--cantidad", type=int, default=len(PERFILES), choices=range(1, len(PERFILES) + 1), metavar="N")
    ap.add_argument("--borrar", action="store_true", help="Elimina los estudiantes de prueba")
    args = ap.parse_args()
    if args.borrar:
        print(f"Estudiantes de prueba eliminados: {borrar()}")
        return
    for e in crear(args.curso, cantidad=args.cantidad):
        print(json.dumps(e, ensure_ascii=False))


if __name__ == "__main__":
    main()
