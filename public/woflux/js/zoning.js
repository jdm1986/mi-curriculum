/* WoFlux · ZONING — qué zona toca cada día. Lo comparten el protocolo (limpieza.html) y el parte de turno (parte.html).
   De lunes a sábado rota una zona al día y cada semana empieza una más adelante: así, el día que coinciden dos personas, cada semana
   les toca una zona distinta. El domingo es fijo. */
(function () {
  "use strict";
  var DIA = 86400000;
  function mediodia(f) { return new Date(f.getFullYear(), f.getMonth(), f.getDate(), 12); }       // sin líos con el cambio de hora
  function clave(f) { return f.getFullYear() + "-" + ("0" + (f.getMonth() + 1)).slice(-2) + "-" + ("0" + f.getDate()).slice(-2); }
  function deClave(s) { var p = s.split("-"); return new Date(+p[0], p[1] - 1, +p[2], 12); }
  /* 0, 1, 2… la semana del ciclo en la que está esa fecha */
  function semana(club, f) {
    var n = club.zonas.length, d = Math.round((mediodia(f) - deClave(club.inicioCiclo)) / DIA), s = Math.floor(d / 7);
    return ((s % n) + n) % n;
  }
  /* índice de la zona (0…) o -1 si es domingo */
  function zona(club, f) {
    var d = f.getDay();
    return d === 0 ? -1 : (d - 1 + semana(club, f)) % club.zonas.length;
  }
  /* las tareas de una zona; -1 = las del domingo */
  function tareas(club, i) {
    if (i < 0) return club.domingo.tareas.slice();
    var z = club.zonas[i], t = club.comunes.slice();
    if (z.mas) t = t.concat(z.mas);
    if (z.espejos) t.push(club.espejos);
    t.push(club.suelos[z.suelo]);
    return t;
  }
  /* carga datos/<club>.js según ?club= (solo letras, números y guiones) y llama a fn(CLUB) */
  function cargar(fn) {
    var m = /[?&]club=([a-z0-9-]{1,40})(?:&|$)/.exec(location.search), s = document.createElement("script"), n = m ? m[1] : "ejemplo";
    s.src = "datos/" + n + ".js";
    s.onload = function () { fn(window.CLUB, n); };
    s.onerror = function () { document.body.textContent = "No encuentro los datos de ese club."; };
    document.head.appendChild(s);
  }
  window.ZONING = { mediodia: mediodia, clave: clave, semana: semana, zona: zona, tareas: tareas, cargar: cargar };
})();
