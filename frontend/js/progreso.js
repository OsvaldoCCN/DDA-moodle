// Componentes de constancia y progreso: racha semanal, semana actual, comparación con el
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

  // ---------------------------------------------------------------- racha
  function renderRacha(r, historial) {
    var card = $("kpiStreak");
    $("streakNow").textContent = r.actual;
    $("streakUnit").textContent = plural(r.actual, "semana", "semanas");
    card.classList.toggle("is-active", r.semana_actual_activa);
    card.classList.toggle("is-risk", r.en_riesgo);

    var sub;
    if (r.semana_actual_activa) sub = "¡Esta semana ya cuenta! Tu mejor racha: <strong>" + r.maxima + "</strong>.";
    else if (r.en_riesgo) sub = "Estudia antes del domingo para <strong>mantener tu racha</strong>.";
    else if (r.maxima > 0) sub = "Retoma esta semana; tu mejor racha fue de <strong>" + r.maxima + "</strong>.";
    else sub = "Registra una actividad esta semana para <strong>comenzar tu racha</strong>.";
    $("streakSub").innerHTML = sub;

    $("streakWeeks").innerHTML = (historial || []).map(function (w, i, arr) {
      var cls = (w.intentos > 0 || w.minutos > 0 ? "on" : "") + (i === arr.length - 1 ? " now" : "");
      return '<i class="' + cls + '"></i>';
    }).join("");
  }

  // ---------------------------------------------------------------- semana
  function renderSemana(s) {
    var act = s.actual, meta = s.meta_minutos || 0;
    $("weekMin").textContent = Math.round(act.minutos);
    var pct = s.avance_meta_pct || 0;
    $("goalBar").style.width = pct + "%";
    $("goalMeter").setAttribute("aria-valuenow", pct);
    $("goalMeter").classList.toggle("done", pct >= 100);

    var partes = [];
    if (meta) partes.push(pct >= 100 ? "¡Meta de <strong>" + fmtMin(meta) + "</strong> cumplida!" : "<strong>" + pct + "%</strong> de tu meta de " + fmtMin(meta));
    var dv = s.variacion_minutos;
    if (s.anterior.minutos > 0 || act.minutos > 0) {
      partes.push(dv === 0 ? "igual que la semana pasada" : (dv > 0 ? "+" : "−") + fmtMin(Math.abs(dv)) + " vs. semana pasada");
    }
    partes.push(act.dias_activos + " " + plural(act.dias_activos, "día activo", "días activos"));
    $("weekSub").innerHTML = partes.join(" · ");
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
    var rel = c.diferencia_relativa_pct, pp = c.diferencia_puntos, titular;
    if (rel != null && rel >= 5) titular = "Vas un " + rel + "% más avanzado que el promedio de tus compañeros";
    else if (rel == null && pp > 0) titular = "Vas " + Math.round(pp) + " puntos sobre el promedio de tus compañeros";
    else if (Math.abs(pp) < 5) titular = "Vas al ritmo del promedio de tu curso";
    else titular = "Estás a " + Math.round(-pp) + " puntos del promedio de tu curso";
    $("socialHeadline").textContent = titular;

    $("socialMe").style.left = Math.max(2, Math.min(98, c.mi_progreso)) + "%";
    $("socialAvg").style.left = Math.max(2, Math.min(98, c.promedio_companeros)) + "%";
    $("socialMe").title = "Tú: " + c.mi_progreso + "%";
    $("socialAvg").title = "Promedio del curso: " + c.promedio_companeros + "%";

    var sub = pp < -5
      ? "Una sesión corta esta semana te acerca. El " + c.pct_companeros_activos_semana + "% del curso ya estudió esta semana."
      : "El " + c.pct_companeros_activos_semana + "% de tus compañeros estudió esta semana.";
    $("socialSub").textContent = sub + " (" + c.n_estudiantes + " estudiantes)";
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
    // Marca de semana activa (racha) bajo cada columna
    for (var s = 0; s < semanas; s++) {
      var activa = cal.slice(s * 7, s * 7 + 7).some(function (c) { return c.intentos > 0; });
      if (activa) out.push('<rect class="wk-active" x="' + (left + s * step) + '" y="' + (top + 7 * step + 2) + '" width="' + cell + '" height="3" rx="1.5"></rect>');
    }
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
    renderRacha(p.rachas, p.semana.historial);
    renderSemana(p.semana);
    renderCohorte(p.cohorte);
    renderCalendario(p.calendario);
    renderSecciones(p.secciones);

    var ini = parseISO(p.semana.actual.inicio), fin = new Date(ini); fin.setDate(fin.getDate() + 6);
    $("weekLabel").textContent = "Semana del " + ini.getDate() + " " + MESES[ini.getMonth()] + " al " + fin.getDate() + " " + MESES[fin.getMonth()];
  }

  return { render: render, fmtMin: fmtMin };
})();
