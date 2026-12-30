// Capa de acceso a datos. El resto del frontend solo usa window.API.
// CONFIG.USE_MOCK decide si se llama a la API real (FastAPI) o a datos de ejemplo.
//
// Contrato (igual en modo real y de ejemplo) — ver docs/api.md:
//   login(email, password)       -> { token, debe_cambiar_clave }
//   cambiarClave(actual, nueva)  -> { token }
//   me()                         -> { estudiante:{id, anon_id, nombre}, cursos:[{course_id, nombre_corto, nombre_completo}] }
//   lad(courseId)                -> panel (resumen, quizzes, scorm, scorm_por_unidad, intentos_*)
//   progreso(courseId)           -> { calendario, rachas, semana, secciones, cohorte }
//   guardarMetas(courseId, nota, minutos)
//   chat(courseId, mensaje, sessionId) -> { respuesta, fase, juez }
//   historial(courseId)          -> [{ rol, texto, fase }]
//   eventos(courseId, visita, [{ tipo, detalle, hace_ms }], alSalir)   (ver js/uso.js)
(function () {
  var C = window.CONFIG;

  var ESPERA_MS = 45000, CHAT_ESPERA_MS = 60000; // el servidor se rinde antes (CHAT_PLAZO_S)

  function ApiError(message, status) { var e = new Error(message); e.status = status; return e; }

  async function http(method, path, body, alSalir, esperaMs) {
    var headers = { "Content-Type": "application/json" };
    var token = SESSION.token();
    if (token) headers.Authorization = "Bearer " + token;
    // Sin este límite, si la red se corta el navegador puede quedar esperando varios minutos
    var corte = new AbortController(), reloj = setTimeout(function () { corte.abort(); }, esperaMs || ESPERA_MS);
    try {
      var res = await fetch(C.API_URL + path, {
        method: method, headers: headers, body: body ? JSON.stringify(body) : undefined,
        signal: corte.signal,
        keepalive: !!alSalir // termina de enviarse aunque se cierre la página
      });
      if (!res.ok) {
        var detalle = "Error " + res.status;
        try {
          var j = await res.json();
          if (typeof j.detail === "string") detalle = j.detail;
          else if (Array.isArray(j.detail)) detalle = "Revisa los datos ingresados.";
        } catch (e) { /* sin cuerpo JSON */ }
        throw ApiError(detalle, res.status);
      }
      return await res.json();
    } finally { clearTimeout(reloj); }
  }

  var q = function (courseId) { return "?course_id=" + encodeURIComponent(courseId); };

  var real = {
    login: function (email, password) { return http("POST", "/api/auth/login", { email: email, password: password }); },
    cambiarClave: function (actual, nueva) { return http("POST", "/api/auth/cambiar-clave", { clave_actual: actual, clave_nueva: nueva }); },
    me: function () { return http("GET", "/api/me"); },
    lad: function (courseId) { return http("GET", "/api/lad" + q(courseId)); },
    progreso: function (courseId) { return http("GET", "/api/progreso" + q(courseId)); },
    actualizar: function (courseId) { return http("POST", "/api/actualizar" + q(courseId)); },
    guardarMetas: function (courseId, nota, minutos) {
      return http("PUT", "/api/metas", { course_id: Number(courseId), meta_nota_porcentaje: Number(nota), meta_minutos_semanales: Number(minutos) });
    },
    chat: function (courseId, mensaje, sessionId) {
      return http("POST", "/api/chat", { course_id: Number(courseId), mensaje: mensaje, session_id: sessionId || null }, false, CHAT_ESPERA_MS);
    },
    historial: function (courseId) { return http("GET", "/api/chat/historial" + q(courseId)); },
    saludo: function (courseId) { return http("GET", "/api/chat/saludo" + q(courseId)); },
    valorar: function (interaccionId, valor) { return http("POST", "/api/chat/valoracion", { interaccion_id: interaccionId, valor: valor }); },
    eventos: function (courseId, visita, eventos, alSalir) {
      return http("POST", "/api/eventos", { course_id: Number(courseId), visita_id: visita, eventos: eventos }, alSalir);
    }
  };

  // ---------------------------------------------------------------- modo de ejemplo
  var sleep = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
  function rng(seed) { var s = seed; return function () { s = (s * 9301 + 49297) % 233280; return s / 233280; }; }
  function iso(d) { return d.toISOString().slice(0, 10); }
  function lunes(d) { var x = new Date(d); x.setHours(0, 0, 0, 0); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return x; }

  var MOCK_METAS = { nota: 70, minutos: 90 };

  function mockLad() {
    var sd = function (r) { return { key: "guia", pantalla: "cierre", answers: {}, results: r }; };
    var S = [], Q = [];
    var addS = function (id, nom, n, est, seg, res, f) { var d = sd(res); S.push({ scorm_id: id, nombre: nom, intento: n, estado: est, segundos: seg, key: d.key, pantalla: d.pantalla, answers: d.answers, results: d.results, fecha: f, seccion_numero: id === 70 ? 2 : 3, seccion: id === 70 ? "Unidad 2 · Derivadas" : "Unidad 3 · Regla de la cadena" }); };
    addS(70, "Guía 1 · Álgebra de derivadas", 1, "completed", 640, { "q-lineal": true, "q-constante": true, "q-producto": true, "q-cociente": false, "q-trig": false }, "2026-11-19 10:00:53");
    addS(70, "Guía 1 · Álgebra de derivadas", 2, "completed", 410, { "q-lineal": true, "q-constante": true, "q-producto": true, "q-cociente": true, "q-trig": true }, "2026-11-26 18:04:20");
    addS(72, "Guía 2 · Regla de la cadena", 1, "completed", 905, { "q-cadena-u": true, "q-cadena-compuesta": false, "q-cadena-trig": true, "q-cadena-exp": false }, "2026-12-03 19:14:10");
    addS(72, "Guía 2 · Regla de la cadena", 2, "incomplete", 380, { "q-cadena-u": true, "q-cadena-compuesta": false, "q-cadena-trig": true, "q-cadena-exp": true }, "2026-12-15 20:18:45");
    Q.push({ quiz_id: 19, nombre: "Evaluación formativa · Derivadas", intento: 1, estado: "finished", nota: 6, nota_maxima: 10, minutos: 14.5, fecha: "2026-11-27 11:12:30", seccion_numero: 2, seccion: "Unidad 2 · Derivadas" });
    Q.push({ quiz_id: 19, nombre: "Evaluación formativa · Derivadas", intento: 2, estado: "finished", nota: 8, nota_maxima: 10, minutos: 11.2, fecha: "2026-12-04 16:26:12", seccion_numero: 2, seccion: "Unidad 2 · Derivadas" });
    var unidades = [
      { n: 1, u: "Unidad 1 · Límites", t: 3, c: 3, p: 0 }, { n: 2, u: "Unidad 2 · Derivadas", t: 4, c: 1, p: 1 },
      { n: 3, u: "Unidad 3 · Regla de la cadena", t: 3, c: 0, p: 1 }, { n: 4, u: "Unidad 4 · Aplicaciones", t: 4, c: 0, p: 0 }
    ].map(function (x) {
      var scorms = []; for (var i = 0; i < x.t; i++) scorms.push({ scorm_id: x.n * 10 + i, nombre: "Módulo " + x.n + "." + (i + 1), estado: i < x.c ? "completado" : (i < x.c + x.p ? "en_progreso" : "pendiente") });
      return { seccion_numero: x.n, unidad: x.u, total: x.t, completados: x.c, en_progreso: x.p, pendientes: x.t - x.c - x.p, porcentaje: Math.round(x.c / x.t * 100), scorms: scorms };
    });
    return {
      estudiante: { id: 1, anon_id: "usr-demo01" }, course_id: 5,
      resumen: { promedio_quizzes_pct: 80, quizzes_completados: 1, quizzes_total: 3, scorm_completados: 5, scorm_total: 14, scorm_iniciados: 7,
        tiempo_scorm_min: 39, tiempo_quiz_min: 26, tiempo_total_min: 65, tiempo_semana_min: 6.3, progreso: 35,
        meta_nota_porcentaje: MOCK_METAS.nota, meta_minutos_semanales: MOCK_METAS.minutos },
      quizzes: [{ quiz_id: 19, nombre: "Evaluación formativa · Derivadas", mejor_nota: 8, nota_maxima: 10, intentos: 2, minutos: 26, completado: true, fecha_cierre: 0 }],
      scorm: [], scorm_por_unidad: unidades, intentos_scorm: S, intentos_quiz: Q
    };
  }

  function mockProgreso() {
    var r = rng(7), hoy = new Date(), cal = [], dias = {};
    var inicio = lunes(new Date(hoy.getFullYear(), hoy.getMonth() - 1, 1));
    var finMes = new Date(hoy.getFullYear(), hoy.getMonth() + 2, 0), fin = lunes(finMes); fin.setDate(fin.getDate() + 6);
    for (var d = new Date(inicio); d <= fin; d.setDate(d.getDate() + 1)) {
      if (d > hoy) { cal.push({ fecha: iso(d), intentos: 0, minutos: 0, nivel: 0, futuro: true }); continue; }
      var semanaVacia = Math.floor((hoy - d) / (7 * 864e5)) % 6 === 5;
      var activo = !semanaVacia && r() < 0.34;
      var min = activo ? Math.round(5 + r() * 70) : 0;
      var nivel = !activo ? 0 : min >= 60 ? 4 : min >= 30 ? 3 : min >= 15 ? 2 : 1;
      cal.push({ fecha: iso(d), intentos: activo ? 1 + Math.floor(r() * 3) : 0, minutos: min, nivel: nivel, futuro: false });
      dias[iso(d)] = min;
    }
    var hist = [];
    for (var k = 7; k >= 0; k--) {
      var l = lunes(new Date(hoy.getTime() - k * 7 * 864e5)), m = 0, a = 0;
      for (var i = 0; i < 7; i++) { var x = new Date(l); x.setDate(x.getDate() + i); var v = dias[iso(x)] || 0; m += v; if (v) a++; }
      hist.push({ inicio: iso(l), minutos: m, intentos: a, dias_activos: a });
    }
    var act = hist[7], ant = hist[6], finde = hoy.getDay() % 6 === 0, aLaFecha = 0;
    for (var j = 0; j <= (hoy.getDay() + 6) % 7; j++) { var y = lunes(new Date(hoy.getTime() - 7 * 864e5)); y.setDate(y.getDate() + j); aLaFecha += dias[iso(y)] || 0; }
    return {
      calendario: cal,
      rachas: { actual: 4, maxima: 6, hoy_activo: !!dias[iso(hoy)], dia_libre: finde, en_riesgo: !dias[iso(hoy)] && !finde, dias_activos_total: 13 },
      semana: { actual: act, anterior: ant, anterior_a_la_fecha: { minutos: aLaFecha }, variacion_minutos: act.minutos - aLaFecha, meta_minutos: MOCK_METAS.minutos,
        avance_meta_pct: Math.min(100, Math.round(act.minutos / MOCK_METAS.minutos * 100)), historial: hist },
      secciones: { total: 4, completadas: 1, secciones: [
        { seccion_numero: 1, nombre: "Unidad 1 · Límites", actividades: 4, completadas: 4, porcentaje: 100, completada: true, fecha_completada: "2026-11-28" },
        { seccion_numero: 2, nombre: "Unidad 2 · Derivadas", actividades: 5, completadas: 2, porcentaje: 40, completada: false, fecha_completada: null },
        { seccion_numero: 3, nombre: "Unidad 3 · Regla de la cadena", actividades: 4, completadas: 0, porcentaje: 0, completada: false, fecha_completada: null },
        { seccion_numero: 4, nombre: "Unidad 4 · Aplicaciones", actividades: 4, completadas: 0, porcentaje: 0, completada: false, fecha_completada: null }
      ] },
      cohorte: { disponible: true, n_estudiantes: 28, mi_progreso: 35, promedio_companeros: 29.2, mediana_companeros: 27, diferencia_puntos: 5.8,
        tramo: "medio", pct_companeros_activos_semana: 61 }
    };
  }

  function mockReply(t) {
    var s = t.toLowerCase();
    if (/racha|semana|constan/.test(s)) return ["monitoreo", "Llevas **4 días seguidos** con actividad. ¿Qué te ha ayudado a mantener ese ritmo?"];
    if (/nota|quiz|cuestionario/.test(s)) return ["monitoreo", "Subiste de 4,2 a 5,9 en la evaluación de derivadas. ¿Qué cambiaste entre un intento y otro?"];
    if (/meta|plan|organiz/.test(s)) return ["planificacion", "Tu meta es de 90 minutos semanales. ¿En qué días de esta semana podrías reservar ese tiempo?"];
    return ["reflexion", "¿Qué dato de tu panel te llamó más la atención y por qué?"];
  }

  var mock = {
    login: async function (email, password) {
      await sleep(300);
      var local = String(email).split("@")[0].toLowerCase();
      var cambiada = sessionStorage.getItem("mock_pass");
      if (cambiada ? password !== cambiada : password.toLowerCase() !== local) throw ApiError("Correo o contraseña incorrectos.", 401);
      return { token: "mock." + (cambiada ? "full" : "cambio"), debe_cambiar_clave: !cambiada };
    },
    cambiarClave: async function (actual, nueva) {
      await sleep(250);
      if (nueva.length < 8 || /^\d+$|^[a-zA-Z]+$/.test(nueva)) throw ApiError("Mínimo 8 caracteres, combinando letras y números.", 400);
      sessionStorage.setItem("mock_pass", nueva);
      return { token: "mock.full" };
    },
    me: async function () { await sleep(120); return { estudiante: { id: 1, anon_id: "usr-demo01", nombre: "Camila Rojas" }, cursos: [{ course_id: 5, nombre_corto: "CALC-I", nombre_completo: "Cálculo I · Piloto" }] }; },
    lad: async function () { await sleep(200); return mockLad(); },
    progreso: async function () { await sleep(200); return mockProgreso(); },
    actualizar: async function () { await sleep(900); return { estado: "actualizado", cambios: 0 }; },
    guardarMetas: async function (c, n, m) { await sleep(150); MOCK_METAS = { nota: n, minutos: m }; return { meta_nota_porcentaje: n, meta_minutos_semanales: m }; },
    chat: async function (c, m) {
      await sleep(700); var r = mockReply(m);
      return { respuesta: r[1], fase: r[0], juez: "aprobado", interaccion_id: Date.now(), guardo_datos: /compromiso|meta/i.test(m) };
    },
    historial: async function () { return []; },
    saludo: async function () {
      await sleep(150);
      return { mensaje: "Hola, Camila. Llevas una racha de 4 días. ¿Quieres que organicemos lo que queda de la semana?",
        sugerencias: ["Ayúdame a planificar mi semana", "¿Qué me conviene hacer primero?"] };
    },
    valorar: async function () { await sleep(100); return { ok: true }; },
    eventos: async function () { return { ok: true }; }
  };

  window.API = C.USE_MOCK ? mock : real;
})();
