(function () {
  var $ = function (id) { return document.getElementById(id); };
  var params = new URLSearchParams(window.location.search);

  if (SESSION.token() && !params.get("error")) { location.replace("panel.html"); return; }
  if (params.get("error")) $("loginErr").textContent = params.get("error");

  var loginEmail = "";
  var loginPass = "";

  function mensajeError(er) {
    return /fetch|network|Failed/i.test(er.message) ? "No se pudo conectar con el servidor." : er.message;
  }

  $("loginForm").addEventListener("submit", async function (e) {
    e.preventDefault();
    var email = $("email").value.trim();
    var pass = $("password").value;
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || !pass) {
      $("loginErr").textContent = "Ingresa tu correo y contraseña.";
      return;
    }
    $("loginErr").textContent = "";
    $("loginBtn").disabled = true;
    try {
      var r = await API.login(email, pass);
      SESSION.setToken(r.token);
      if (r.debe_cambiar_clave) {
        loginEmail = email; loginPass = pass;
        $("loginForm").hidden = true;
        $("changeForm").hidden = false;
        $("newPass").focus();
      } else {
        location.href = "panel.html";
      }
    } catch (er) {
      $("loginErr").textContent = mensajeError(er);
    } finally {
      $("loginBtn").disabled = false;
    }
  });

  $("changeForm").addEventListener("submit", async function (e) {
    e.preventDefault();
    var p1 = $("newPass").value, p2 = $("newPass2").value;
    if (p1 !== p2) { $("changeErr").textContent = "Las contraseñas no coinciden."; return; }
    $("changeErr").textContent = "";
    $("changeBtn").disabled = true;
    try {
      var r = await API.cambiarClave(loginPass, p1);
      loginPass = "";
      SESSION.setToken(r.token);
      location.href = "panel.html";
    } catch (er) {
      if (er.status === 401) { // el token de cambio expiró: volver al inicio
        SESSION.clear();
        location.replace("login.html?error=" + encodeURIComponent("Tu sesión expiró. Ingresa nuevamente."));
        return;
      }
      $("changeErr").textContent = mensajeError(er);
    } finally {
      $("changeBtn").disabled = false;
    }
  });
})();
