// Configuración del frontend.
//   USE_MOCK = true  -> datos de ejemplo sin backend (demo o desarrollo de la interfaz).
//                       También se activa agregando ?demo=1 a la URL.
//   USE_MOCK = false -> llama a la API FastAPI (backend/api/main.py).
window.CONFIG = {
  USE_MOCK: /[?&]demo=1\b/.test(location.search) || sessionStorage.getItem("dda_demo") === "1",
  API_URL: "" // vacío = mismo origen desde donde se sirve la página (recomendado en el VPS)
};
if (/[?&]demo=1\b/.test(location.search)) { try { sessionStorage.setItem("dda_demo", "1"); } catch (e) { /* noop */ } }
