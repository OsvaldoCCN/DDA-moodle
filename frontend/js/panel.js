(function () {
  var $ = function (id) { return document.getElementById(id); };
  var T = window.THEME;

  var FASES = { planificacion: "Planeación", monitoreo: "Ejecución", reflexion: "Autorreflexión" };
  var courseId = null, cursos = [], data = null, scormSel = null, nombreEstudiante = null;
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
  // Etiqueta de eje en a lo más `n` líneas (siempre un arreglo); si no cabe, termina en «…»
  function etiqueta(str, max, n) {
    var l = wrapLabel(str, max);
    l = Array.isArray(l) ? l : [l];
    if (l.length > n) { l = l.slice(0, n); l[n - 1] = l[n - 1].replace(/\s*\S{0,2}$/, "") + "…"; }
    return l;
  }
  function metrics(results) {
    var v = Object.keys(results || {}).map(function (k) { return results[k]; });
    var ok = v.filter(function (x) { return x === true; }).length;
    return { ok: ok, total: v.length, pct: pct(ok, v.length) };
  }
  // Exámenes guiados: no tienen preguntas, se informa el avance de pasos
  function sinAciertos(a, texto) {
    return a.avance ? a.avance.vistos + " / " + a.avance.total + " pasos vistos" : texto;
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
  // Puntaje de cuestionario con el mismo formato que los aciertos de SCORM (2 / 4);
  // conserva un decimal solo si hay puntaje parcial (2,5 / 4)
  function fmtPuntos(n) {
    n = Number(n) || 0;
    return Number.isInteger(n) ? String(n) : n.toFixed(1).replace(".", ",");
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
      r.scorm_completados + "/" + r.scorm_total + " SCORMs<br>" + r.quizzes_completados + "/" + r.quizzes_total + " cuestionarios";
  }

  function renderHero(prog) {
    var curso = cursos.filter(function (c) { return c.course_id === courseId; })[0];
    var nombre = (curso && (curso.nombre_completo || curso.nombre_corto)) || "Curso " + courseId;
    $("courseName").textContent = nombre;
    $("heroTitle").textContent = "Tu progreso en " + nombre;
    var r = prog.rachas, s = prog.semana, nota;
    if (!s.actual.intentos && !r.actual) nota = "Un buen comienzo: define tu meta semanal y abre el primer módulo pendiente.";
    else if (s.avance_meta_pct >= 100) nota = "Cumpliste tu meta semanal. Revisa qué te funcionó para repetirlo la próxima semana.";
    else if (r.en_riesgo) nota = "Una sesión corta hoy basta para mantener tu racha.";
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

  // Filtros de los gráficos: tipo, sección y (según el gráfico) intentos u orden
  var filtros = { evo: { tipo: "todos", seccion: "todas", intentos: "todos" }, tiempo: { tipo: "todos", seccion: "todas", orden: "mayor" } };

  // Une SCORM y cuestionarios en una lista de intentos con forma común
  function intentosUnificados() {
    return data.intentos_scorm.map(function (a) {
      var m = metrics(a.results);
      return { key: "s" + a.scorm_id, tipo: "scorm", nombre: a.nombre, intento: a.intento, pct: m.total ? m.pct : null,
        raw: m.total ? m.ok + "/" + m.total + " aciertos" : sinAciertos(a, "sin preguntas respondidas"), seg: Number(a.segundos) || 0,
        seccion: a.seccion || "General", seccionNum: a.seccion_numero || 0 };
    }).concat(data.intentos_quiz.map(function (a) {
      return { key: "q" + a.quiz_id, tipo: "quiz", nombre: a.nombre, intento: a.intento, pct: quizPct(a),
        raw: fmtPuntos(a.nota) + "/" + fmtPuntos(a.nota_maxima) + " aciertos", seg: (Number(a.minutos) || 0) * 60,
        seccion: a.seccion || "General", seccionNum: a.seccion_numero || 0 };
    }));
  }

  function aplicarFiltros(lista, f) {
    return lista.filter(function (x) {
      return (f.tipo === "todos" || x.tipo === f.tipo) && (f.seccion === "todas" || x.seccion === f.seccion);
    });
  }

  // Agrupa intentos por actividad, en el orden del curso (sección y luego nombre)
  function agrupar(lista) {
    var g = {}, orden = [];
    lista.forEach(function (x) {
      if (!g[x.key]) { g[x.key] = { key: x.key, tipo: x.tipo, nombre: x.nombre, seccion: x.seccion, seccionNum: x.seccionNum, att: {}, seg: 0 }; orden.push(x.key); }
      g[x.key].att[x.intento] = x;
      g[x.key].seg += x.seg;
    });
    return orden.map(function (k) { return g[k]; }).sort(function (a, b) {
      return (a.seccionNum - b.seccionNum) || a.nombre.localeCompare(b.nombre, "es");
    });
  }

  function llenarFiltros() {
    var secciones = {};
    intentosUnificados().forEach(function (x) { secciones[x.seccion] = x.seccionNum; });
    var ops = '<option value="todas">Todas las secciones</option>' + Object.keys(secciones)
      .sort(function (a, b) { return secciones[a] - secciones[b]; })
      .map(function (n) { return '<option value="' + esc(n) + '">' + esc(n) + "</option>"; }).join("");
    ["evo-seccion", "tiempo-seccion"].forEach(function (id) {
      var sel = $(id), actual = sel.value;
      sel.innerHTML = ops;
      sel.value = secciones.hasOwnProperty(actual) ? actual : "todas";
    });
    filtros.evo.seccion = $("evo-seccion").value;
    filtros.tiempo.seccion = $("tiempo-seccion").value;
  }

  function vacio(canvas, info, texto) {
    canvas.parentElement.hidden = true;
    info.textContent = texto;
  }

  function renderEvolucion() {
    if (!window.Chart) return;
    var f = filtros.evo, canvas = $("chart-evolucion"), info = $("evo-info");
    var items = agrupar(aplicarFiltros(intentosUnificados(), f).filter(function (x) { return x.pct != null; }));
    // Intentos a mostrar por actividad
    items.forEach(function (g) {
      var nums = Object.keys(g.att).map(Number).sort(function (a, b) { return a - b; });
      if (f.intentos === "ultimo") nums = nums.slice(-1);
      else if (f.intentos === "mejor") nums = [nums.reduce(function (m, n) { return g.att[n].pct > g.att[m].pct ? n : m; }, nums[0])];
      g.mostrar = nums;
    });
    if (chartEvol) { chartEvol.destroy(); chartEvol = null; }
    if (!items.length) return vacio(canvas, info, "No hay intentos con resultados para este filtro.");
    canvas.parentElement.hidden = false;

    var resumen = f.intentos === "todos";
    var maxInt = resumen ? items.reduce(function (m, g) { return Math.max(m, g.mostrar.length ? g.mostrar[g.mostrar.length - 1] : 1); }, 1) : 1;
    var datasets = [];
    for (var n = 1; n <= maxInt; n++) {
      (function (n) {
        var alfa = maxInt === 1 ? 1 : 0.3 + 0.7 * (n - 1) / (maxInt - 1);
        datasets.push({
          label: resumen ? "Intento " + n : (f.intentos === "ultimo" ? "Último intento" : "Mejor intento"),
          data: items.map(function (g) { var k = resumen ? n : g.mostrar[0]; return g.att[k] ? g.att[k].pct : null; }),
          backgroundColor: T.alpha(T.primary, alfa.toFixed(2)), borderRadius: 4, maxBarThickness: 26
        });
      })(n);
    }
    // Ancho fijo por actividad: si no caben, el gráfico se desplaza horizontalmente
    var porGrupo = Math.max(72, maxInt * 16 + 36);
    var wrap = canvas.parentElement;
    wrap.style.width = Math.max(wrap.parentElement.clientWidth, items.length * porGrupo + 60) + "px";
    info.textContent = items.length + " " + (items.length === 1 ? "actividad" : "actividades") +
      (items.length * porGrupo + 60 > wrap.parentElement.clientWidth ? " · desliza para ver más" : "");

    chartEvol = new Chart(canvas, {
      type: "bar",
      data: { labels: items.map(function (g) { return etiqueta(g.nombre, 14, 3); }), datasets: datasets },
      options: {
        responsive: true, maintainAspectRatio: false,
        scales: {
          y: { beginAtZero: true, max: 100, grid: { color: T.line }, border: { display: false }, ticks: { callback: function (v) { return v + "%"; } } },
          x: { grid: { display: false }, ticks: { autoSkip: false, color: T.ink, maxRotation: 0, font: { size: 11 } } }
        },
        plugins: {
          legend: { display: maxInt <= 8, position: "bottom", labels: { boxWidth: 10, boxHeight: 10, usePointStyle: true } },
          tooltip: Object.assign(tooltip(), { callbacks: {
            title: function (c) { var g = items[c[0].dataIndex]; return [g.nombre + " (" + (g.tipo === "quiz" ? "cuestionario" : "SCORM") + ")", g.seccion]; },
            label: function (c) {
              var g = items[c.dataIndex], k = resumen ? c.datasetIndex + 1 : g.mostrar[0], i = g.att[k];
              return i ? " Intento " + k + ": " + i.pct + "% (" + i.raw + ")" : "";
            }
          } })
        }
      }
    });
  }

  function renderTiempo() {
    if (!window.Chart) return;
    var f = filtros.tiempo, canvas = $("chart-tiempo"), info = $("tiempo-info");
    var items = agrupar(aplicarFiltros(intentosUnificados(), f));
    if (f.orden === "mayor") items.sort(function (a, b) { return b.seg - a.seg; });
    else if (f.orden === "menor") items.sort(function (a, b) { return a.seg - b.seg; });
    if (chartTiempo) { chartTiempo.destroy(); chartTiempo = null; }
    if (!items.length) return vacio(canvas, info, "No hay actividades para este filtro.");
    canvas.parentElement.hidden = false;
    var total = items.reduce(function (s, g) { return s + g.seg; }, 0);
    info.textContent = items.length + " " + (items.length === 1 ? "actividad" : "actividades") + " · " + fmtTiempo(total) + " en total";
    // Alto fijo por barra: con muchas actividades la lista se desplaza verticalmente
    canvas.parentElement.style.height = Math.max(220, items.length * 34 + 50) + "px";

    chartTiempo = new Chart(canvas, {
      type: "bar",
      data: {
        labels: items.map(function (g) { return etiqueta(g.nombre, 26, 2); }),
        datasets: [{
          data: items.map(function (g) { return Number((g.seg / 60).toFixed(2)); }),
          backgroundColor: items.map(function (g) { return g.tipo === "quiz" ? T.alpha(T.series[2], 0.12) : T.primary; }),
          borderColor: items.map(function (g) { return g.tipo === "quiz" ? T.series[2] : T.primary; }),
          borderWidth: 1.5, borderRadius: 4, maxBarThickness: 18
        }]
      },
      options: {
        indexAxis: "y", responsive: true, maintainAspectRatio: false,
        scales: {
          x: { position: "top", beginAtZero: true, grid: { color: T.line }, border: { display: false }, title: { display: true, text: "Minutos" } },
          y: { grid: { display: false }, ticks: { autoSkip: false, color: T.ink, font: { size: 11 } } }
        },
        plugins: {
          legend: { display: false },
          tooltip: Object.assign(tooltip(), { callbacks: {
            title: function (c) { var g = items[c[0].dataIndex]; return [g.nombre, g.seccion]; },
            label: function (c) {
              var g = items[c.dataIndex], n = Object.keys(g.att).length;
              return " " + fmtTiempo(g.seg) + " en " + n + " " + (n === 1 ? "intento" : "intentos");
            }
          } })
        }
      }
    });
  }

  function renderCharts() { llenarFiltros(); renderEvolucion(); renderTiempo(); }

  var resizeEvo = null;
  window.addEventListener("resize", function () {
    clearTimeout(resizeEvo);
    resizeEvo = setTimeout(function () { if (data) renderEvolucion(); }, 200);
  });

  [["evo-tipo", "evo", "tipo"], ["evo-seccion", "evo", "seccion"], ["evo-intentos", "evo", "intentos"],
   ["tiempo-tipo", "tiempo", "tipo"], ["tiempo-seccion", "tiempo", "seccion"], ["tiempo-orden", "tiempo", "orden"]].forEach(function (c) {
    $(c[0]).addEventListener("change", function () {
      filtros[c[1]][c[2]] = this.value;
      USO.registrar("filtro", { grafico: c[1] === "evo" ? "rendimiento" : "tiempo", campo: c[2], valor: this.value });
      if (c[1] === "evo") renderEvolucion(); else renderTiempo();
    });
  });

  // ---------------------------------------------------------------- matriz pregunta × intento
  function renderMatrix() {
    var ids = [];
    data.intentos_scorm.forEach(function (a) { if (ids.indexOf(a.scorm_id) < 0) ids.push(a.scorm_id); });
    var thead = $("matrix-head"), tbody = $("matrix-body"), sel = $("scorm-select");
    if (!ids.length) {
      sel.hidden = true; thead.innerHTML = ""; $("scorm-unidad").textContent = "";
      tbody.innerHTML = '<tr><td class="empty">Aún no hay intentos en SCORMs.</td></tr>';
      return;
    }
    sel.hidden = false;
    if (ids.indexOf(scormSel) < 0) {
      var ultimos = lastBy(data.intentos_scorm, "scorm_id");
      var conError = ids.filter(function (id) { return ultimos.some(function (a) { var m = metrics(a.results); return a.scorm_id === id && m.ok < m.total; }); });
      scormSel = conError[0] != null ? conError[0] : ids[0];
    }
    // Guías agrupadas por unidad, en el orden del curso
    var grupos = {};
    ids.forEach(function (id) {
      var a = data.intentos_scorm.filter(function (x) { return x.scorm_id === id; })[0];
      var g = grupos[a.seccion] = grupos[a.seccion] || { nombre: a.seccion || "General", num: a.seccion_numero || 0, guias: [] };
      g.guias.push({ id: id, nombre: a.nombre });
    });
    sel.innerHTML = Object.keys(grupos).map(function (k) { return grupos[k]; }).sort(function (a, b) { return a.num - b.num; }).map(function (g) {
      return '<optgroup label="' + esc(g.nombre) + '">' + g.guias.map(function (x) {
        return '<option value="' + x.id + '"' + (x.id === scormSel ? " selected" : "") + ">" + esc(x.nombre) + "</option>";
      }).join("") + "</optgroup>";
    }).join("");
    $("scorm-unidad").textContent = data.intentos_scorm.filter(function (a) { return a.scorm_id === scormSel; })[0].seccion || "General";

    var parsed = data.intentos_scorm.filter(function (a) { return a.scorm_id === scormSel; }).sort(function (a, b) { return a.intento - b.intento; });
    var qids = [];
    parsed.forEach(function (p) { Object.keys(p.results || {}).forEach(function (q) { if (qids.indexOf(q) < 0) qids.push(q); }); });
    thead.innerHTML = "<tr><th>Pregunta</th>" + parsed.map(function (p) { return '<th class="center">Intento ' + p.intento + "</th>"; }).join("") + "</tr>";
    if (!qids.length) {
      var p0 = parsed[0];
      tbody.innerHTML = '<tr><td colspan="' + (parsed.length + 1) + '" class="empty">' + esc(p0.avance ? "Resolución guiada, sin preguntas: " + sinAciertos(p0) : "Sin preguntas respondidas aún") + " (" +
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

  // ---------------------------------------------------------------- bitácora
  var orden = { col: "fecha", dir: "desc" };
  var COMPARAR = {
    fecha: function (a, b) { return String(a.fecha || "").localeCompare(String(b.fecha || "")); },
    tipo: function (a, b) { return a.tipo.localeCompare(b.tipo, "es"); },
    actividad: function (a, b) { return a.actividad.localeCompare(b.actividad, "es") || a.intento - b.intento; },
    estado: function (a, b) { return a.estadoTexto.localeCompare(b.estadoTexto, "es"); },
    tiempo: function (a, b) { return a.segundos - b.segundos; }
  };

  function filasBitacora() {
    return data.intentos_scorm.map(function (a) {
      var m = metrics(a.results);
      return { fecha: a.fecha, tipo: "SCORM", actividad: a.nombre, intento: a.intento, estado: a.estado, segundos: Number(a.segundos) || 0,
        resultado: m.total ? m.ok + " / " + m.total + " aciertos (" + m.pct + "%)" : sinAciertos(a, "Sin preguntas respondidas") };
    }).concat(data.intentos_quiz.map(function (a) {
      return { fecha: a.fecha, tipo: "Cuestionario", actividad: a.nombre, intento: a.intento, estado: a.estado, segundos: (Number(a.minutos) || 0) * 60,
        resultado: fmtPuntos(a.nota) + " / " + fmtPuntos(a.nota_maxima) + " aciertos (" + quizPct(a) + "%)" };
    })).map(function (r) { r.st = traducirEstado(r.estado); r.estadoTexto = r.st.texto; return r; });
  }

  function renderLog() {
    var rows = filasBitacora(), signo = orden.dir === "asc" ? 1 : -1, cmp = COMPARAR[orden.col];
    rows.sort(function (a, b) { return signo * cmp(a, b) || COMPARAR.fecha(b, a); });
    document.querySelectorAll("#log-head th[data-col]").forEach(function (th) {
      var activa = th.dataset.col === orden.col;
      th.setAttribute("aria-sort", activa ? (orden.dir === "asc" ? "ascending" : "descending") : "none");
      th.querySelector(".sort-arrow").textContent = activa ? (orden.dir === "asc" ? "▲" : "▼") : "↕";
    });
    $("log-body").innerHTML = rows.length ? rows.map(function (r) {
      return "<tr><td>" + fechaHtml(r.fecha) + '</td><td><span class="pill' + (r.tipo === "Cuestionario" ? " primary" : "") + '">' + r.tipo + "</span></td>" +
        "<td>" + esc(r.actividad) + '</td><td class="center num">' + r.intento + '</td><td><span class="pill' + (r.st.done ? " ok" : " warn") + '">' + esc(r.st.texto) + "</span></td>" +
        '<td class="num">' + esc(r.resultado) + '</td><td class="num muted">' + esc(fmtTiempo(r.segundos)) + "</td></tr>";
    }).join("") : '<tr><td colspan="7" class="empty">Aún no hay intentos registrados.</td></tr>';
  }

  document.querySelectorAll("#log-head th[data-col] button").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var col = btn.parentElement.dataset.col;
      if (orden.col === col) orden.dir = orden.dir === "asc" ? "desc" : "asc";
      else orden = { col: col, dir: col === "fecha" || col === "tiempo" ? "desc" : "asc" };
      USO.registrar("bitacora_ordenada", { columna: orden.col, direccion: orden.dir });
      renderLog();
    });
  });

  // ---------------------------------------------------------------- metas
  function abrirMeta() {
    var r = data.resumen;
    $("goalMinutes").value = r.meta_minutos_semanales;
    $("goalGrade").value = Math.round(r.meta_nota_porcentaje);
    $("goalErr").textContent = "";
    $("goalDialog").showModal();
    USO.registrar("meta_abierta");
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
  var SUGERENCIAS = ["¿Cómo voy esta semana?", "Ayúdame a planificar mi semana", "¿En qué preguntas me equivoqué?"];
  function mostrarSugerencias(lista) {
    $("chips").innerHTML = (lista || []).map(function (t) { return '<button type="button" class="chip">' + esc(t) + "</button>"; }).join("");
    $("chips").hidden = !(lista || []).length;
  }

  // Botones 👍/👎 bajo cada respuesta (alimentan la evaluación del tutor)
  function botonesValoracion(el, interaccionId) {
    if (!interaccionId) return;
    var box = document.createElement("div");
    box.className = "rate";
    box.innerHTML = '<span>¿Te sirvió?</span><button type="button" data-v="1" aria-label="Me sirvió">👍</button><button type="button" data-v="-1" aria-label="No me sirvió">👎</button>';
    box.addEventListener("click", async function (e) {
      var b = e.target.closest("button"); if (!b) return;
      box.querySelectorAll("button").forEach(function (x) { x.disabled = true; x.classList.toggle("on", x === b); });
      try { await API.valorar(interaccionId, Number(b.dataset.v)); box.querySelector("span").textContent = "¡Gracias!"; }
      catch (er) { box.querySelectorAll("button").forEach(function (x) { x.disabled = false; }); }
    });
    el.appendChild(box);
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
      botonesValoracion(typing, out.interaccion_id);
      // Si el tutor guardó una meta o un compromiso, se refresca el panel
      if (out.guardo_datos) cargarCurso().catch(function () {});
    } catch (e) {
      if (manejarAuth(e)) return;
      typing.textContent = e && e.status === 429 ? e.message : "Hay problemas de conexión y no alcancé a responderte. Dejé tu mensaje abajo para que lo envíes de nuevo en un momento.";
      if (!$("msg").value) $("msg").value = text;
    }
    $("sendBtn").disabled = false; $("msgs").scrollTop = $("msgs").scrollHeight;
  }
  async function startChat() {
    var sesion = chatSessionId = "s_" + Date.now() + "_" + Math.random().toString(36).slice(2, 8);
    USO.registrar("chat_iniciado", { sesion: sesion });
    $("msgs").innerHTML = "";
    var typing = add("bot", '<span class="dots" aria-label="El tutor está escribiendo"><i></i><i></i><i></i></span>');
    try {
      var s = await API.saludo(courseId);
      if (sesion !== chatSessionId) return; // saludo atrasado de otro curso
      typing.innerHTML = rich(s.mensaje);
      mostrarSugerencias(s.sugerencias && s.sugerencias.length ? s.sugerencias : SUGERENCIAS);
    } catch (e) {
      if (sesion !== chatSessionId) return;
      typing.textContent = "Hola. Soy tu tutor: no te daré respuestas de la materia, pero te ayudaré a planificar tu semana y a reflexionar sobre tu avance. ¿Por dónde quieres empezar?";
      mostrarSugerencias(SUGERENCIAS);
    }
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
    var pedido = courseId;
    var res = await Promise.all([API.lad(pedido), API.progreso(pedido)]);
    if (pedido !== courseId) return; // cambió de curso mientras cargaba: respuesta atrasada
    data = res[0];
    data.intentos_scorm = data.intentos_scorm || [];
    data.intentos_quiz = data.intentos_quiz || [];
    var prog = res[1];
    $("who").textContent = nombreEstudiante || "Estudiante";
    renderHero(prog);
    Progreso.render(prog);
    renderAvance(); renderCharts(); renderMatrix(); renderLog();
  }

  // Trae de Moodle lo último del estudiante, con el panel ya a la vista
  async function buscarNovedades() {
    var pedido = courseId, info = $("syncInfo");
    info.textContent = "Buscando tu actividad más reciente en Moodle…";
    var texto = "No se pudo consultar Moodle: puede faltar lo último que hiciste.";
    try {
      var r = await API.actualizar(pedido);
      if (pedido !== courseId) return;
      if (r.cambios) await cargarCurso();
      if (r.estado !== "no_disponible") texto = "Datos al día con Moodle.";
    } catch (e) { if (manejarAuth(e)) return; }
    if (pedido === courseId) info.textContent = texto;
  }

  // ---------------------------------------------------------------- eventos
  $("composer").addEventListener("submit", function (e) { e.preventDefault(); send($("msg").value); });
  $("msg").addEventListener("input", function () { this.style.height = "auto"; this.style.height = Math.min(this.scrollHeight, 140) + "px"; });
  $("msg").addEventListener("keydown", function (e) { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(this.value); } });
  $("chips").addEventListener("click", function (e) {
    if (!e.target.classList.contains("chip")) return;
    USO.registrar("sugerencia_usada", { texto: e.target.textContent });
    send(e.target.textContent);
  });
  $("scorm-select").addEventListener("change", function (e) {
    scormSel = Number(e.target.value); USO.registrar("guia_elegida", { scorm_id: scormSel }); renderMatrix();
  });
  $("logout").addEventListener("click", function () { USO.cerrar(); SESSION.clear(); location.href = "login.html"; });
  $("editGoal").addEventListener("click", abrirMeta);
  $("goalForm").addEventListener("submit", guardarMeta);
  $("goalCancel").addEventListener("click", function () { $("goalDialog").close(); });
  $("courseSelect").addEventListener("change", function (e) {
    courseId = Number(e.target.value); SESSION.setCourse(courseId); scormSel = null;
    USO.abrir(courseId); startChat(); cargarCurso().then(buscarNovedades).catch(function (er) { manejarAuth(er); });
  });

  (async function init() {
    if (!SESSION.token()) { location.replace("login.html"); return; }
    try {
      var me = await API.me();
      cursos = me.cursos || [];
      nombreEstudiante = me.estudiante && me.estudiante.nombre;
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
      USO.abrir(courseId);
      await cargarCurso();
      USO.observar({ racha: "kpiStreak", semana: "weekMin", avance: "progressPct", comparacion: "kpiSocial", constancia: "heatmap",
        secciones: "skills", preguntas: "matrix-body", tiempo: "chart-tiempo", rendimiento: "chart-evolucion", bitacora: "log-body" });
      startChat();
      buscarNovedades();
    } catch (er) {
      if (manejarAuth(er)) return;
      SESSION.clear();
      location.replace("login.html?error=" + encodeURIComponent(/fetch|network|Failed/i.test(er.message) ? "No se pudo conectar con el servidor." : er.message));
    }
  })();
})();
