// Configuración del frontend.
//   USE_MOCK = true  -> datos de ejemplo sin backend (demo o desarrollo de la interfaz).
//                       También se activa agregando ?demo=1 a la URL.
//   USE_MOCK = false -> llama a la API FastAPI (backend/api/main.py).
window.CONFIG = {
  USE_MOCK: /[?&]demo=1\b/.test(location.search) || sessionStorage.getItem("dda_demo") === "1",
  API_URL: "" // vacío = mismo origen desde donde se sirve la página (recomendado en el VPS)
};
if (/[?&]demo=1\b/.test(location.search)) { try { sessionStorage.setItem("dda_demo", "1"); } catch (e) { /* noop */ } }

// Aviso permanente en modo demo: ahí cualquier correo entra a un perfil inventado.
if (window.CONFIG.USE_MOCK) {
  document.addEventListener("DOMContentLoaded", function () {
    var aviso = document.createElement("div");
    aviso.className = "demo-aviso"; aviso.setAttribute("role", "status");
    aviso.innerHTML = '<span>Modo demo: datos inventados</span><button type="button">Salir</button>';
    aviso.querySelector("button").addEventListener("click", function () {
      ["dda_demo", "dda_session", "mock_pass"].forEach(function (k) { sessionStorage.removeItem(k); });
      location.href = "login.html";
    });
    document.body.prepend(aviso);
  });
}
