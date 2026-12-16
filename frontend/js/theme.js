// Expone los tokens de css/tokens.css a JavaScript (Chart.js no lee variables CSS).
// Así los gráficos cambian de color al editar solo tokens.css.
window.THEME = (function () {
  var probe = document.createElement("span");
  probe.style.display = "none";
  document.documentElement.appendChild(probe);

  // Resuelve cualquier valor CSS (incluye color-mix y var()) a un color rgb() concreto
  function color(name) {
    probe.style.color = "var(" + name + ")";
    return getComputedStyle(probe).color;
  }
  function raw(name) { return getComputedStyle(document.documentElement).getPropertyValue(name).trim(); }
  function alpha(c, a) {
    var m = /rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(c);
    return m ? "rgba(" + m[1] + "," + m[2] + "," + m[3] + "," + a + ")" : c;
  }

  var t = {
    ink: color("--color-ink"),
    inkSoft: color("--color-ink-soft"),
    line: color("--chart-grid"),
    surface: color("--color-surface"),
    primary: color("--color-primary"),
    accent: color("--color-accent"),
    series: ["--chart-1", "--chart-2", "--chart-3", "--chart-4", "--chart-5", "--chart-6"].map(color),
    fontHeading: raw("--font-heading"),
    fontBody: raw("--font-body"),
    alpha: alpha
  };

  if (window.Chart) {
    Chart.defaults.font.family = t.fontBody;
    Chart.defaults.color = t.inkSoft;
    Chart.defaults.borderColor = t.line;
  }
  return t;
})();
