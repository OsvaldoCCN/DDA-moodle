(function () {
  var $ = function (id) { return document.getElementById(id); };
  var T = window.THEME;

  var FASES = { planificacion: "Planeación", monitoreo: "Ejecución", reflexion: "Autorreflexión" };
  var courseId = null, cursos = [], data = null, scormSel = null;
  var chartEvol = null, chartTiempo = null, chatSessionId = null;

  // ---------------------------------------------------------------- utilidades
  function esc(x) {
    return String(x == null ? "" : x).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  // Formato mínimo de las respuestas del tutor: **negrita**, `código` y viñetas
  function rich(x) {
    var html = [], inList = false;
    var fmt = function (s) { return s.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/`([^`]+)`/g, "<code>$1</code>"); };
    esc(x).split("\n").forEach(function (line) {
      var t = line.trim(), b = /^[-*•]\s+(.+)/.exec(t);
      if (b) { if (!inList) { html.push("<ul>"); inList = true; } html.push("<li>" + fmt(b[1]) + "</li>"); return; }
      if (inList) { html.push("</ul>"); inList = false; }
      html.push(t ? fmt(line) + "<br>" : "<br>");
    });
    if (inList) html.push("</ul>");
    return html.join("").replace(/(<br>)+$/, "");
  }
  function pct(n, d) { return d > 0 ? Math.round(n / d * 100) : 0; }
  function fmtTiempo(seg) {
    var s = Math.max(0, Number(seg) || 0);
    if (s < 60) return Math.round(s) + " s";
    if (s < 3600) return (s / 60).toFixed(1).replace(".", ",") + " min";
    return (s / 3600).toFixed(1).replace(".", ",") + " h";
  }
  function wrapLabel(str, max) {
    var lines = [], cur = "";
    String(str || "").trim().split(/\s+/).forEach(function (w) {
      if (!cur) cur = w; else if ((cur + " " + w).length <= max) cur += " " + w; else { lines.push(cur); cur = w; }
    });
    if (cur) lines.push(cur);
    return lines.length > 1 ? lines : (lines[0] || "");
  }
  function metrics(results) {
    var v = Object.keys(results || {}).map(function (k) { return results[k]; });
    var ok = v.filter(function (x) { return x === true; }).length;
    return { ok: ok, total: v.length, pct: pct(ok, v.length) };
  }
  function fechaHtml(f) {
    var m = /^(\d{4})-(\d{2})-(\d{2})[ T](\d{2}):(\d{2})/.exec(f || "");
    if (!m) return esc(f || "—");
    return '<div class="date-cell"><b>' + m[3] + "/" + m[2] + "/" + m[1].slice(2) + "</b><span>" + m[4] + ":" + m[5] + "</span></div>";
  }
  function quizPct(a) { return a.nota_maxima > 0 ? Math.round(a.nota / a.nota_maxima * 100) : 0; }
  function traducirEstado(estado) {
    var e = String(estado || "").toLowerCase().trim();
    var mapa = {
      completed: ["Completado", true], finished: ["Completado", true], passed: ["Aprobado", true],
      incomplete: ["En progreso", false], inprogress: ["En progreso", false], failed: ["Reprobado", false],
      abandoned: ["Abandonado", false], overdue: ["Vencido", false], "not attempted": ["Sin intentar", false], browsed: ["Revisado", false]
    };
    var r = mapa[e] || [estado || "—", false];
    return { texto: r[0], done: r[1] };
  }
  function lastBy(arr, key) {
    var m = {};
    arr.forEach(function (a) { if (!m[a[key]] || a.intento >= m[a[key]].intento) m[a[key]] = a; });
    return Object.keys(m).map(function (k) { return m[k]; });
  }

  // ---------------------------------------------------------------- avance y encabezado
  function renderAvance() {
    var r = data.resumen;
    var done = r.scorm_completados + r.quizzes_completados, all = r.scorm_total + r.quizzes_total;
    var p = r.progreso != null ? r.progreso : pct(done, all);
    $("progressPct").textContent = p;
    $("ringFill").setAttribute("stroke-dasharray", p + " 100");
    $("progressSub").innerHTML = "<strong>" + done + " de " + all + "</strong> actividades · " +
      r.scorm_completados + "/" + r.scorm_total + " material · " + r.quizzes_completados + "/" + r.quizzes_total + " cuestionarios";
  }

  function renderHero(prog) {
    var curso = cursos.filter(function (c) { return c.course_id === courseId; })[0];
    var nombre = (curso && (curso.nombre_completo || curso.nombre_corto)) || "Curso " + courseId;
    $("courseName").textContent = nombre;
    $("heroTitle").textContent = "Tu progreso en " + ((curso && curso.nombre_corto) || nombre);
    var r = prog.rachas, s = prog.semana, nota;
    if (!s.actual.intentos && !r.actual) nota = "Un buen comienzo: define tu meta semanal y abre el primer módulo pendiente.";
    else if (s.avance_meta_pct >= 100) nota = "Cumpliste tu meta semanal. Revisa qué te funcionó para repetirlo la próxima semana.";
    else if (r.en_riesgo) nota = "Aún no registras actividad esta semana. Una sesión corta basta para mantener tu racha.";
    else nota = "Revisa tus secciones pendientes y conversa con el tutor para planificar los próximos días.";
    $("heroNote").textContent = nota;
  }

  // ---------------------------------------------------------------- gráficos
  function tooltip() {
    return {
      backgroundColor: T.surface, borderColor: T.line, borderWidth: 1, titleColor: T.ink, bodyColor: T.inkSoft,
      padding: 10, titleFont: { family: T.fontHeading, weight: "700", size: 12 }, bodyFont: { size: 12 }
    };
  }

  function renderCharts() {
    if (!window.Chart) return;
    var groups = {}, order = [];
    function put(key, nombre, intento, p, raw) {
      if (!groups[key]) { groups[key] = { full: nombre, tick: wrapLabel(nombre, 16), att: {} }; order.push(key); }
      groups[key].att[intento] = { pct: p, raw: raw };
    }
    data.intentos_scorm.forEach(function (a) { var m = metrics(a.results); put("s" + a.scorm_id, a.nombre, a.intento, m.pct, m.ok + "/" + m.total + " aciertos"); });
    data.intentos_quiz.forEach(function (a) { put("q" + a.quiz_id, a.nombre, a.intento, quizPct(a), a.nota.toFixed(1) + " / " + a.nota_maxima.toFixed(1)); });
    var items = order.map(function (k) { return groups[k]; });
    var maxInt = Math.min(5, items.reduce(function (m, g) { return Math.max(m, Math.max.apply(null, Object.keys(g.att).map(Number))); }, 1));
    var datasets = [];
    for (var n = 1; n <= maxInt; n++) {
      (function (n) {
        var a = maxInt === 1 ? 1 : 0.35 + 0.65 * (n - 1) / (maxInt - 1);
        datasets.push({
          label: "Intento " + n,
          data: items.map(function (g) { return g.att[n] ? g.att[n].pct : null; }),
          backgroundColor: T.alpha(T.primary, a.toFixed(2)), borderRadius: 4, maxBarThickness: 30
        });
      })(n);
    }
    if (chartEvol) chartEvol.destroy();
    chartEvol = new Chart($("chart-evolucion"), {
      type: "bar",
      data: { labels: items.map(function (g) { return g.tick; }), datasets: datasets },
      options: {
        responsive: true, maintainAspectRatio: false,
        scales: {
          y: { beginAtZero: true, max: 100, grid: { color: T.line }, border: { display: false }, ticks: { callback: function (v) { return v + "%"; } } },
          x: { grid: { display: false }, ticks: { autoSkip: false, color: T.ink, maxRotation: 0 } }
        },
        plugins: {
          legend: { position: "bottom", labels: { boxWidth: 10, boxHeight: 10, usePointStyle: true } },
          tooltip: Object.assign(tooltip(), { callbacks: {
            title: function (c) { return items[c[0].dataIndex].full; },
            label: function (c) { var i = items[c.dataIndex].att[c.datasetIndex + 1]; return i ? " Intento " + (c.datasetIndex + 1) + ": " + i.pct + "% (" + i.raw + ")" : ""; }
          } })
        }
      }
    });

    var tAct = [], tSc = {}, tQz = {};
    data.intentos_scorm.forEach(function (a) { (tSc[a.scorm_id] = tSc[a.scorm_id] || { nombre: a.nombre, seg: 0 }).seg += Number(a.segundos) || 0; });
    data.intentos_quiz.forEach(function (a) { (tQz[a.quiz_id] = tQz[a.quiz_id] || { nombre: a.nombre, seg: 0 }).seg += (Number(a.minutos) || 0) * 60; });
    Object.keys(tSc).forEach(function (k) { tAct.push({ full: tSc[k].nombre, tick: wrapLabel(tSc[k].nombre, 22), seg: tSc[k].seg, q: false }); });
    Object.keys(tQz).forEach(function (k) { tAct.push({ full: tQz[k].nombre, tick: wrapLabel(tQz[k].nombre, 22), seg: tQz[k].seg, q: true }); });
    var canvas = $("chart-tiempo");
    canvas.parentElement.style.height = Math.max(260, tAct.length * 44 + 40) + "px";
    if (chartTiempo) chartTiempo.destroy();
    chartTiempo = new Chart(canvas, {
      type: "bar",
      data: {
        labels: tAct.map(function (a) { return a.tick; }),
        datasets: [{
          data: tAct.map(function (a) { return Number((a.seg / 60).toFixed(2)); }),
          backgroundColor: tAct.map(function (a) { return a.q ? T.alpha(T.series[2], 0.12) : T.primary; }),
          borderColor: tAct.map(function (a) { return a.q ? T.series[2] : T.primary; }),
          borderWidth: 1.5, borderRadius: 4, maxBarThickness: 20
        }]
      },
      options: {
        indexAxis: "y", responsive: true, maintainAspectRatio: false,
        scales: {
          x: { beginAtZero: true, grid: { color: T.line }, border: { display: false }, title: { display: true, text: "Minutos" } },
          y: { grid: { display: false }, ticks: { autoSkip: false, color: T.ink } }
        },
        plugins: {
          legend: { display: false },
          tooltip: Object.assign(tooltip(), { callbacks: {
            title: function (c) { return tAct[c[0].dataIndex].full; },
            label: function (c) { return " Tiempo acumulado: " + fmtTiempo(tAct[c.dataIndex].seg); }
          } })
        }
      }
    });
  }

  // ---------------------------------------------------------------- matriz pregunta × intento
  function renderMatrix() {
    var ids = [];
    data.intentos_scorm.forEach(function (a) { if (ids.indexOf(a.scorm_id) < 0) ids.push(a.scorm_id); });
    var thead = $("matrix-head"), tbody = $("matrix-body"), sel = $("scorm-select");
    if (!ids.length) {
      sel.hidden = true; thead.innerHTML = "";
      tbody.innerHTML = '<tr><td class="empty">Aún no hay intentos en material interactivo.</td></tr>';
      return;
    }
    sel.hidden = false;
    if (ids.indexOf(scormSel) < 0) {
      var ultimos = lastBy(data.intentos_scorm, "scorm_id");
      var conError = ids.filter(function (id) { return ultimos.some(function (a) { var m = metrics(a.results); return a.scorm_id === id && m.ok < m.total; }); });
      scormSel = conError[0] != null ? conError[0] : ids[0];
    }
    sel.innerHTML = ids.map(function (id) {
      var nombre = data.intentos_scorm.filter(function (a) { return a.scorm_id === id; })[0].nombre;
      return '<option value="' + id + '"' + (id === scormSel ? " selected" : "") + ">" + esc(nombre) + "</option>";
    }).join("");

    var parsed = data.intentos_scorm.filter(function (a) { return a.scorm_id === scormSel; }).sort(function (a, b) { return a.intento - b.intento; });
    var qids = [];
    parsed.forEach(function (p) { Object.keys(p.results || {}).forEach(function (q) { if (qids.indexOf(q) < 0) qids.push(q); }); });
    thead.innerHTML = "<tr><th>Pregunta</th>" + parsed.map(function (p) { return '<th class="center">Intento ' + p.intento + "</th>"; }).join("") + "</tr>";
    if (!qids.length) {
      var p0 = parsed[0];
      tbody.innerHTML = '<tr><td colspan="' + (parsed.length + 1) + '" class="empty">Sin preguntas respondidas aún (' +
        esc(traducirEstado(p0.estado).texto.toLowerCase()) + ", " + fmtTiempo(p0.segundos) + ").</td></tr>";
      return;
    }
    tbody.innerHTML = qids.map(function (qid, i) {
      return '<tr><td title="' + esc(qid) + '">Pregunta ' + (i + 1) + "</td>" + parsed.map(function (p) {
        var r = (p.results || {})[qid];
        if (r === true) return '<td class="center"><span class="mark ok" title="Correcta">✓</span></td>';
        if (r === false) return '<td class="center"><span class="mark err" title="Incorrecta">✗</span></td>';
        return '<td class="center muted">—</td>';
      }).join("") + "</tr>";
    }).join("");
  }

  // ---------------------------------------------------------------- unidades
  function renderUnits() {
    var units = (data.scorm_por_unidad || []).filter(function (u) { return (u.scorms || []).length; });
    if (!units.length) { $("units-dots").innerHTML = '<p class="empty">Aún no hay secciones con material interactivo.</p>'; return; }
    var etiqueta = { completado: "Completado", en_progreso: "En progreso", pendiente: "Pendiente" };
    var clase = { completado: "done", en_progreso: "progress", pendiente: "pending" };
    $("units-dots").innerHTML = units.map(function (u) {
      return '<div class="unit-row"><div class="unit-name" title="' + esc(u.unidad) + '">' + esc(u.unidad) + "</div>" +
        '<div class="unit-dots">' + u.scorms.map(function (s) {
          return '<i class="dot ' + clase[s.estado] + '" title="' + esc(s.nombre + " · " + etiqueta[s.estado]) + '"></i>';
        }).join("") + '</div><div class="unit-count num">' + u.completados + " / " + u.total + "</div></div>";
    }).join("");
  }

  // ---------------------------------------------------------------- bitácora
  function renderLog() {
    var rows = data.intentos_scorm.map(function (a) {
      var m = metrics(a.results);
      return { fecha: a.fecha, tipo: "Material", actividad: a.nombre, intento: a.intento, estado: a.estado,
        resultado: m.total ? m.ok + " / " + m.total + " aciertos (" + m.pct + "%)" : "Sin preguntas respondidas", tiempo: fmtTiempo(a.segundos) };
    }).concat(data.intentos_quiz.map(function (a) {
      return { fecha: a.fecha, tipo: "Cuestionario", actividad: a.nombre, intento: a.intento, estado: a.estado,
        resultado: a.nota.toFixed(1).replace(".", ",") + " / " + a.nota_maxima.toFixed(1).replace(".", ",") + " (" + quizPct(a) + "%)", tiempo: fmtTiempo(a.minutos * 60) };
    }));
    rows.sort(function (a, b) { return String(b.fecha).localeCompare(String(a.fecha)); });
    $("log-body").innerHTML = rows.length ? rows.map(function (r) {
      var st = traducirEstado(r.estado);
      return "<tr><td>" + fechaHtml(r.fecha) + '</td><td><span class="pill' + (r.tipo === "Cuestionario" ? " primary" : "") + '">' + r.tipo + "</span></td>" +
        "<td>" + esc(r.actividad) + '</td><td class="center num">' + r.intento + '</td><td><span class="pill' + (st.done ? " ok" : " warn") + '">' + esc(st.texto) + "</span></td>" +
        '<td class="num">' + esc(r.resultado) + '</td><td class="num muted">' + esc(r.tiempo) + "</td></tr>";
    }).join("") : '<tr><td colspan="7" class="empty">Aún no hay intentos registrados.</td></tr>';
  }

  // ---------------------------------------------------------------- metas
  function abrirMeta() {
    var r = data.resumen;
    $("goalMinutes").value = r.meta_minutos_semanales;
    $("goalGrade").value = Math.round(r.meta_nota_porcentaje);
    $("goalErr").textContent = "";
    $("goalDialog").showModal();
  }
  async function guardarMeta(e) {
    e.preventDefault();
    var min = Number($("goalMinutes").value), nota = Number($("goalGrade").value);
    if (!(min >= 10 && min <= 1200) || !(nota >= 1 && nota <= 100)) { $("goalErr").textContent = "Revisa los valores ingresados."; return; }
    $("goalSave").disabled = true;
    try {
      await API.guardarMetas(courseId, nota, min);
      $("goalDialog").close();
      await cargarCurso();
    } catch (er) {
      $("goalErr").textContent = er.message;
    } finally {
      $("goalSave").disabled = false;
    }
  }

  // ---------------------------------------------------------------- chat
  function add(cls, html) {
    var el = document.createElement("div"); el.className = "m " + cls; el.innerHTML = html;
    $("msgs").appendChild(el); $("msgs").scrollTop = $("msgs").scrollHeight; return el;
  }
  async function send(text) {
    text = text.trim(); if (!text) return;
    $("chips").hidden = true;
    add("me", esc(text).replace(/\n/g, "<br>"));
    $("msg").value = ""; $("msg").style.height = "auto";
    $("sendBtn").disabled = true;
    var typing = add("bot", '<span class="dots" aria-label="El tutor está escribiendo"><i></i><i></i><i></i></span>');
    try {
      var out = await API.chat(courseId, text, chatSessionId);
      typing.innerHTML = (FASES[out.fase] ? '<span class="tag">' + FASES[out.fase] + "</span><br>" : "") + rich(out.respuesta);
    } catch (e) {
      if (manejarAuth(e)) return;
      typing.textContent = "No pude responder en este momento. Intenta de nuevo en unos segundos.";
    }
    $("sendBtn").disabled = false; $("msgs").scrollTop = $("msgs").scrollHeight;
  }
  function startChat() {
    chatSessionId = "s_" + Date.now() + "_" + Math.random().toString(36).slice(2, 8);
    $("msgs").innerHTML = ""; $("chips").hidden = false;
    add("bot", "Hola. Soy tu tutor: no te daré respuestas de la materia, pero te ayudaré a planificar tu semana y a reflexionar sobre tu avance. ¿Por dónde quieres empezar?");
  }

  // ---------------------------------------------------------------- carga
  function manejarAuth(er) {
    if (er && (er.status === 401 || er.status === 403)) {
      SESSION.clear();
      location.replace("login.html?error=" + encodeURIComponent(er.message));
      return true;
    }
    return false;
  }

  async function cargarCurso() {
    var res = await Promise.all([API.lad(courseId), API.progreso(courseId)]);
    data = res[0];
    data.intentos_scorm = data.intentos_scorm || [];
    data.intentos_quiz = data.intentos_quiz || [];
    var prog = res[1];
    $("who").textContent = data.estudiante.anon_id;
    renderHero(prog);
    Progreso.render(prog);
    renderAvance(); renderCharts(); renderMatrix(); renderUnits(); renderLog();
  }

  // ---------------------------------------------------------------- eventos
  $("composer").addEventListener("submit", function (e) { e.preventDefault(); send($("msg").value); });
  $("msg").addEventListener("input", function () { this.style.height = "auto"; this.style.height = Math.min(this.scrollHeight, 140) + "px"; });
  $("msg").addEventListener("keydown", function (e) { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(this.value); } });
  $("chips").addEventListener("click", function (e) { if (e.target.classList.contains("chip")) send(e.target.textContent); });
  $("scorm-select").addEventListener("change", function (e) { scormSel = Number(e.target.value); renderMatrix(); });
  $("logout").addEventListener("click", function () { SESSION.clear(); location.href = "login.html"; });
  $("editGoal").addEventListener("click", abrirMeta);
  $("goalForm").addEventListener("submit", guardarMeta);
  $("goalCancel").addEventListener("click", function () { $("goalDialog").close(); });
  $("courseSelect").addEventListener("change", function (e) {
    courseId = Number(e.target.value); SESSION.setCourse(courseId); scormSel = null;
    startChat(); cargarCurso().catch(function (er) { manejarAuth(er); });
  });

  (async function init() {
    if (!SESSION.token()) { location.replace("login.html"); return; }
    try {
      var me = await API.me();
      cursos = me.cursos || [];
      if (!cursos.length) throw Object.assign(new Error("No tienes cursos asociados en el Diario de Aprendizaje."), { status: 403 });
      var guardado = Number(SESSION.courseId());
      courseId = cursos.some(function (c) { return c.course_id === guardado; }) ? guardado : cursos[0].course_id;
      SESSION.setCourse(courseId);
      if (cursos.length > 1) {
        $("courseSelect").hidden = false;
        $("courseSelect").innerHTML = cursos.map(function (c) {
          return '<option value="' + c.course_id + '"' + (c.course_id === courseId ? " selected" : "") + ">" + esc(c.nombre_corto || c.nombre_completo || "Curso " + c.course_id) + "</option>";
        }).join("");
      }
      await cargarCurso();
      startChat();
    } catch (er) {
      if (manejarAuth(er)) return;
      SESSION.clear();
      location.replace("login.html?error=" + encodeURIComponent(/fetch|network|Failed/i.test(er.message) ? "No se pudo conectar con el servidor." : er.message));
    }
  })();
})();
