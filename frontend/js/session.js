// Sesión del estudiante compartida entre login.html y panel.html.
// Se guarda en sessionStorage (se borra al cerrar la pestaña). Solo contiene el token
// firmado por el servidor y el curso elegido; ningún dato personal.
window.SESSION = (function () {
  var KEY = "dda_session";
  function read() {
    try { return JSON.parse(sessionStorage.getItem(KEY) || "null") || {}; } catch (e) { return {}; }
  }
  function write(s) {
    try { sessionStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { /* modo privado */ }
  }
  return {
    token: function () { return read().token || null; },
    courseId: function () { return read().courseId || null; },
    setToken: function (token) { var s = read(); s.token = token; write(s); },
    setCourse: function (courseId) { var s = read(); s.courseId = courseId; write(s); },
    clear: function () { try { sessionStorage.removeItem(KEY); } catch (e) { /* noop */ } }
  };
})();
