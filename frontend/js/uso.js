// Trazas de uso del panel, para estudiar después cómo se usa: qué secciones se ven, qué filtros se
// cambian y cuánto tiempo está visible. Se envían por lotes y, si fallan, el panel sigue igual.
// No registra lo que se escribe: los mensajes al tutor se guardan aparte, al enviarlos.
window.USO = (function () {
  var ENVIO_MS = 15000, TICK_MS = 5000, INACTIVO_MS = 60000, CORTE_S = 300, MAX_COLA = 200, LOTE = 50;
  var visita = "v_" + Date.now() + "_" + Math.random().toString(36).slice(2, 8);
  var curso = null, cola = [], visible = 0, activo = 0, ultimaAccion = Date.now(), vistas = {};

  function registrar(tipo, detalle) {
    if (!curso) return;
    cola.push({ tipo: tipo, detalle: detalle || null, t: Date.now() });
    if (cola.length > MAX_COLA) cola.shift();
  }

  function enviar(alSalir) {
    if (!curso || !cola.length || !SESSION.token()) return;
    if (alSalir && cola.length > LOTE) { enviarLote(true); return enviar(true); }
    enviarLote(alSalir);
  }
  function enviarLote(alSalir) {
    var lote = cola.splice(0, LOTE), ahora = Date.now();
    API.eventos(curso, visita, lote.map(function (e) {
      return { tipo: e.tipo, detalle: e.detalle, hace_ms: Math.max(0, ahora - e.t) };
    }), alSalir).catch(function (er) {
      // Sin conexión o con el servidor caído se reintenta en el próximo envío
      if (!er.status || er.status >= 500) cola = lote.concat(cola).slice(-MAX_COLA);
    });
  }

  // "visible": pestaña a la vista. "activo": además hubo teclado, mouse o desplazamiento hace menos de un minuto.
  function anotarTiempo() {
    if (visible > 0) registrar("tiempo_visible", { visible_s: visible, activo_s: activo });
    visible = activo = 0;
  }
  setInterval(function () {
    if (!curso || document.hidden) return;
    visible += TICK_MS / 1000;
    if (Date.now() - ultimaAccion < INACTIVO_MS) activo += TICK_MS / 1000;
    if (visible >= CORTE_S) anotarTiempo();
  }, TICK_MS);
  setInterval(function () { enviar(false); }, ENVIO_MS);
  ["pointerdown", "pointermove", "keydown", "scroll"].forEach(function (ev) {
    document.addEventListener(ev, function () { ultimaAccion = Date.now(); }, { passive: true, capture: true });
  });

  function salir() { anotarTiempo(); enviar(true); }
  document.addEventListener("visibilitychange", function () { if (document.hidden) salir(); });
  window.addEventListener("pagehide", salir);

  // Una sección cuenta como vista si estuvo 2 s en pantalla: la mitad de ella, o llenando la mitad de la ventana
  function observar(secciones) {
    if (!("IntersectionObserver" in window)) return;
    var espera = {};
    var obs = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        var nombre = e.target.dataset.uso;
        var alto = e.rootBounds ? e.rootBounds.height : window.innerHeight;
        var seVe = e.isIntersecting && (e.intersectionRatio >= 0.5 || e.intersectionRect.height >= alto * 0.5);
        if (!seVe) { clearTimeout(espera[nombre]); espera[nombre] = null; return; }
        if (vistas[nombre] || espera[nombre]) return;
        espera[nombre] = setTimeout(function () {
          espera[nombre] = null;
          if (document.hidden || vistas[nombre]) return;
          vistas[nombre] = true;
          registrar("seccion_vista", { seccion: nombre });
        }, 2000);
      });
    }, { threshold: [0, 0.1, 0.25, 0.5, 0.75, 1] });
    Object.keys(secciones).forEach(function (nombre) {
      var el = document.getElementById(secciones[nombre]);
      el = el && el.closest(".card, .kpi");
      if (el) { el.dataset.uso = nombre; obs.observe(el); }
    });
  }

  return {
    registrar: registrar,
    observar: observar,
    // Se llama al abrir el panel y al cambiar de curso: lo pendiente se envía con el curso anterior
    abrir: function (courseId) {
      if (curso) { anotarTiempo(); enviar(false); }
      curso = courseId; vistas = {};
      registrar("panel_abierto", { ancho: window.innerWidth });
    },
    // Antes de borrar la sesión: después ya no hay token para enviar
    cerrar: function () { registrar("sesion_cerrada"); salir(); curso = null; }
  };
})();
