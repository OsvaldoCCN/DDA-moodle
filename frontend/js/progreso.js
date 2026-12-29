// Componentes de constancia y progreso: racha diaria, semana actual, comparación con el
// curso, calendario de actividad (estilo GitHub) y secciones completadas.
window.Progreso = (function () {
  var $ = function (id) { return document.getElementById(id); };
  var MESES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
  var DIAS = ["lun", "mar", "mié", "jue", "vie", "sáb", "dom"];

  function esc(x) {
    return String(x == null ? "" : x).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function parseISO(s) { var p = s.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function fmtFecha(s) { var d = parseISO(s); return d.getDate() + " " + MESES[d.getMonth()]; }
  function fmtMin(m) { m = Math.round(Number(m) || 0); return m >= 60 ? (m / 60).toFixed(1).replace(".", ",") + " h" : m + " min"; }
  function plural(n, s, p) { return n === 1 ? s : p; }
  // Posición de hoy en el calendario: es el último día no futuro
  function indiceHoy(cal) {
    var hoy = 0;
    (cal || []).forEach(function (c, i) { if (!c.futuro) hoy = i; });
    return hoy;
  }

  // ---------------------------------------------------------------- racha
  function renderRacha(r, calendario) {
    var card = $("kpiStreak"), mejor = "<strong>" + r.maxima + " " + plural(r.maxima, "día", "días") + "</strong>";
    $("streakNow").textContent = r.actual;
    $("streakUnit").textContent = plural(r.actual, "día", "días");
    card.classList.toggle("is-active", r.hoy_activo);
    card.classList.toggle("is-risk", r.en_riesgo);

    var sub;
    if (r.hoy_activo) sub = r.actual >= r.maxima ? "¡Hoy ya cuenta! Es tu mejor racha." : "¡Hoy ya cuenta! Tu mejor racha: " + mejor + ".";
    else if (r.en_riesgo) sub = "Estudia hoy para <strong>mantener tu racha</strong>. Si ya lo hiciste, aparecerá en un rato.";
    else if (r.dia_libre) sub = "El fin de semana no corta tu racha: si estudias, <strong>suma</strong>.";
    else if (r.maxima > 0) sub = "Retoma hoy; tu mejor racha fue de " + mejor + ".";
    else sub = "Completa una actividad hoy para <strong>comenzar tu racha</strong>.";
    $("streakSub").innerHTML = sub;

    var hoy = indiceHoy(calendario);
    var semana = (calendario || []).slice(hoy - hoy % 7, hoy - hoy % 7 + 7);
    $("streakDays").innerHTML = semana.map(function (c, i) {
      var cls = [c.intentos > 0 ? "on" : "", i === hoy % 7 ? "hoy" : "", i > 4 ? "libre" : ""].join(" ").trim();
      return '<span class="' + cls + '"><i></i>' + DIAS[i].charAt(0).toUpperCase() + "</span>";
    }).join("");
    var activos = semana.map(function (c, i) { return c.intentos > 0 ? DIAS[i] : ""; }).filter(Boolean);
    $("streakDays").setAttribute("aria-label", "Días con actividad esta semana: " + (activos.join(", ") || "ninguno"));
  }

  // Ayuda "¿Cómo funciona?": con el mouse, el teclado o un toque. Va en posición fija porque la tarjeta recorta lo que sobresale
  (function () {
    var btn = $("streakHelp"), tip = $("streakTip"), fijada = false;
    function mostrar() {
      tip.hidden = false;
      var b = btn.getBoundingClientRect(), ancho = tip.offsetWidth;
      tip.style.left = Math.max(8, Math.min(b.left - 12, document.documentElement.clientWidth - ancho - 8)) + "px";
      tip.style.top = b.bottom + 8 + "px";
    }
    function ocultar() { tip.hidden = true; fijada = false; }
    btn.addEventListener("mouseenter", mostrar);
    btn.addEventListener("mouseleave", function () { if (!fijada) ocultar(); });
    btn.addEventListener("focus", mostrar);
    btn.addEventListener("blur", ocultar);
    btn.addEventListener("click", function () { if (fijada) ocultar(); else { mostrar(); fijada = true; } });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") ocultar(); });
    window.addEventListener("scroll", ocultar, { passive: true });
  })();

  // ---------------------------------------------------------------- semana
  function renderSemana(s) {
    var act = Math.round(s.actual.minutos), meta = s.meta_minutos || 0, pct = s.avance_meta_pct || 0;
    $("weekMin").textContent = act;
    $("weekGoal").textContent = meta ? "de " + meta + " min" : "min";
    $("goalBar").style.width = pct + "%";
    $("goalMeter").setAttribute("aria-valuenow", pct);
    $("goalMeter").classList.toggle("done", pct >= 100);

    // Se compara con los mismos días de la semana pasada: contra la semana completa casi siempre parecería peor
    var dv = act - Math.round(s.anterior_a_la_fecha.minutos), sub;
    if (!act && !s.anterior_a_la_fecha.minutos) sub = "Aún no hay minutos registrados esta semana.";
    else if (!dv) sub = "Igual que la semana pasada.";
    else sub = "<strong>" + fmtMin(Math.abs(dv)) + " " + (dv > 0 ? "más" : "menos") + "</strong> que la semana pasada.";
    $("weekSub").innerHTML = (meta && pct >= 100 ? "¡Meta cumplida! " : "") + sub;
  }

  // ---------------------------------------------------------------- comparación social
  function renderCohorte(c, progresoPropio) {
    var card = $("kpiSocial");
    if (!c || !c.disponible) {
      card.classList.add("is-off");
      $("socialHeadline").textContent = "Comparación aún no disponible";
      $("socialSub").textContent = "";
      return;
    }
    card.classList.remove("is-off");
    var pp = c.diferencia_puntos, prom = Math.round(c.promedio_companeros);
    var titular = "Llevas " + c.mi_progreso + " % del curso; el promedio de tus compañeros es " + prom + " %";
    $("socialHeadline").textContent = titular;

    $("socialMe").style.left = Math.max(2, Math.min(98, c.mi_progreso)) + "%";
    $("socialAvg").style.left = Math.max(2, Math.min(98, c.promedio_companeros)) + "%";
    $("socialMe").title = "Tú: " + c.mi_progreso + "%";
    $("socialAvg").title = "Promedio del curso: " + c.promedio_companeros + "%";

    var sub = pp < -5
      ? "Una sesión corta esta semana te acerca. El " + c.pct_companeros_activos_semana + "% del curso ya estudió esta semana."
      : "El " + c.pct_companeros_activos_semana + "% de tus compañeros estudió esta semana.";
    $("socialSub").textContent = sub;
  }

  // ---------------------------------------------------------------- calendario
  function renderCalendario(cal) {
    var box = $("heatmap");
    if (!cal || !cal.length) { box.innerHTML = '<p class="empty">Aún no hay actividad registrada.</p>'; return; }
    ultimoCalendario = cal;
    var semanas = Math.ceil(cal.length / 7);
    var gap = 4, top = 18, left = 30;
    // El tamaño de cada día se ajusta al ancho disponible (entre 12 y 30 px)
    var disponible = (box.clientWidth || 600) - left - 4;
    var cell = Math.max(12, Math.min(30, Math.floor(disponible / semanas) - gap));
    var step = cell + gap;
    var w = left + semanas * step, h = top + 7 * step + 10;
    var hoy = null;
    cal.forEach(function (c) { if (!c.futuro) hoy = c.fecha; });
    var out = ['<svg width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + " " + h + '">'];

    [0, 2, 4, 6].forEach(function (d) {
      out.push('<text x="0" y="' + (top + d * step + cell * 0.7) + '">' + DIAS[d] + "</text>");
    });
    cal.forEach(function (c, i) {
      var col = Math.floor(i / 7), fila = i % 7;
      var d = parseISO(c.fecha);
      // Etiqueta del mes sobre la semana que contiene su día 1
      if (d.getDate() === 1) out.push('<text x="' + (left + col * step) + '" y="11">' + MESES[d.getMonth()] + "</text>");
      var titulo = fmtFecha(c.fecha) + ": " + (c.futuro ? "próximamente"
        : c.intentos ? c.intentos + " " + plural(c.intentos, "actividad", "actividades") + ", " + fmtMin(c.minutos) : "sin actividad");
      var cls = c.futuro ? "d future" : "d l" + c.nivel + (c.fecha === hoy ? " today" : "");
      out.push('<rect class="' + cls + '" x="' + (left + col * step) + '" y="' + (top + fila * step) +
        '" width="' + cell + '" height="' + cell + '"><title>' + esc(titulo) + "</title></rect>");
    });
    out.push("</svg>");
    box.innerHTML = out.join("");
    var pasados = cal.filter(function (c) { return !c.futuro; });
    var activos = pasados.filter(function (c) { return c.intentos > 0; }).length;
    box.setAttribute("aria-label", "Calendario de actividad: " + activos + " días con actividad entre el mes anterior y hoy");
  }

  // ---------------------------------------------------------------- secciones
  function renderSecciones(sec) {
    $("skillsCount").textContent = sec.completadas + " / " + sec.total + " completadas";
    if (!sec.secciones.length) { $("skills").innerHTML = '<p class="empty">El curso aún no tiene secciones con actividades.</p>'; return; }
    $("skills").innerHTML = sec.secciones.map(function (s, i) {
      var meta = s.completada
        ? "Completada" + (s.fecha_completada ? " el " + fmtFecha(s.fecha_completada) : "")
        : s.completadas + " de " + s.actividades + " actividades";
      return '<div class="skill' + (s.completada ? " done" : "") + '">' +
        '<div class="skill-top"><span class="skill-badge" aria-hidden="true">' + (s.completada ? "✓" : (i + 1)) + "</span>" +
        '<div><div class="skill-name">' + esc(s.nombre) + '</div><div class="skill-meta">' + esc(meta) + "</div></div></div>" +
        '<div class="meter' + (s.completada ? " done" : "") + '"><span style="width:' + s.porcentaje + '%"></span></div></div>';
    }).join("");
  }

  var ultimoCalendario = null, resizeTimer = null;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () { if (ultimoCalendario) renderCalendario(ultimoCalendario); }, 150);
  });

  function render(p) {
    renderRacha(p.rachas, p.calendario);
    renderSemana(p.semana);
    renderCohorte(p.cohorte);
    renderCalendario(p.calendario);
    renderSecciones(p.secciones);

    var ini = parseISO(p.semana.actual.inicio), fin = new Date(ini); fin.setDate(fin.getDate() + 6);
    $("weekLabel").textContent = "Semana del " + ini.getDate() + " " + MESES[ini.getMonth()] + " al " + fin.getDate() + " " + MESES[fin.getMonth()];
  }

  return { render: render, fmtMin: fmtMin };
})();
