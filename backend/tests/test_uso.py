from datetime import datetime, timedelta

from services import uso

AHORA = datetime(2027, 1, 5, 12)


def test_filas_del_panel_filtra_y_fecha_en_el_servidor():
    filas = uso.filas_del_panel(1, 7, "v_1", [
        {"tipo": "filtro", "detalle": {"campo": "seccion"}, "hace_ms": 2000},
        {"tipo": "ingreso", "detalle": None, "hace_ms": 0},                 # solo lo genera el servidor
        {"tipo": "guia_elegida", "detalle": {"x": "a" * 600}, "hace_ms": 0},  # detalle demasiado largo
        {"tipo": "panel_abierto", "detalle": None, "hace_ms": 10 ** 12},
    ], AHORA)
    assert [f[3] for f in filas] == ["filtro", "panel_abierto"]
    assert filas[0] == (1, 7, "v_1", "filtro", '{"campo": "seccion"}', AHORA - timedelta(seconds=2))
    assert filas[1][4] is None and filas[1][5] == AHORA - timedelta(hours=1)


def test_un_error_de_la_base_no_interrumpe(monkeypatch):
    def falla(*_):
        raise RuntimeError("sin base")
    monkeypatch.setattr(uso, "execute_many", falla)
    assert uso.registrar(1, "ingreso") is False


def test_historial_de_metas_solo_si_cambio(monkeypatch):
    guardados = []
    monkeypatch.setattr(uso, "execute_many", lambda sql, filas: guardados.extend(filas))
    uso.registrar_cambio_meta(1, 7, (70.0, 60), (70, 60), "panel")
    assert guardados == []
    uso.registrar_cambio_meta(1, 7, (70.0, 60), (70, 90), "tutor")
    assert guardados[0][3] == "meta_cambiada" and '"minutos": 90' in guardados[0][4]
