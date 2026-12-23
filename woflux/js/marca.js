/* WoFlux · TU MARCA — el logo, el fondo y los colores de cada empresa. Se ponen una vez y los usan las dos herramientas de imprimir
   (etiquetas y placas). Todo se queda en el navegador de quien lo usa: no se envía a ningún sitio. */
(function () {
  "use strict";
  /* Colores de serie: negro y el amarillo de WoFlux (23/12/2026; antes azul y verde agua). */
  var K = "wf_marca", SERIE = { logo: "", fondo: "", c1: "#111111", c2: "#ffd600" }, ANTES = { c1: "#1f3b57", c2: "#35c0a2" };
  function leer(k, d) { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } }
  function guardar(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); return true; }
    catch (e) { alert("El navegador no tiene sitio para guardar esa imagen. Prueba con una más pequeña."); return false; }
  }
  var m = Object.assign({}, SERIE, leer(K, {}));
  /* quien nunca cambió los colores (tiene guardados los de serie de antes) pasa a los nuevos */
  if (String(m.c1).toLowerCase() === ANTES.c1 && String(m.c2).toLowerCase() === ANTES.c2) { m.c1 = SERIE.c1; m.c2 = SERIE.c2; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return "&#" + c.charCodeAt(0) + ";"; }); }
  /* ¿texto claro u oscuro sobre ese color? */
  function tinta(hex) {
    var n = parseInt(hex.slice(1), 16), l = [n >> 16, n >> 8 & 255, n & 255].map(function (v) { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); });
    return .2126 * l[0] + .7152 * l[1] + .0722 * l[2] > .36 ? "#15161d" : "#ffffff";
  }
  /* imagen elegida → data: reducida (PNG si es un logo, por la transparencia; JPEG si es un fondo) */
  function imagen(lado, png) {
    return new Promise(function (ok) {
      var i = document.createElement("input"); i.type = "file"; i.accept = "image/*";
      i.onchange = function () {
        var f = i.files[0]; if (!f) return;
        var u = URL.createObjectURL(f), im = new Image();
        im.onload = function () {
          var w = im.naturalWidth || 600, h = im.naturalHeight || 600, e = Math.min(1, lado / Math.max(w, h)), c = document.createElement("canvas");
          c.width = Math.max(1, Math.round(w * e)); c.height = Math.max(1, Math.round(h * e));
          c.getContext("2d").drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(u);
          ok(png ? c.toDataURL("image/png") : c.toDataURL("image/jpeg", .86));
        };
        im.onerror = function () { alert("Ese archivo no es una imagen que se pueda abrir. Prueba con PNG o JPG."); };
        im.src = u;
      };
      i.click();
    });
  }
  function poner(k, v, fn) { var antes = m[k]; m[k] = v; if (!guardar(K, m)) m[k] = antes; fn(); }
  /* pinta «Tu marca» dentro de `caja`; `cambia()` se llama cada vez que se toca algo */
  function panel(caja, cambia) {
    caja.innerHTML = '<div class="logo-v" id="mk-logo"></div><div class="fila"><button class="b si" type="button" id="mk-sube">Subir tu logo</button><button class="b no" type="button" id="mk-quita">Quitar</button></div>' +
      '<div class="dos"><label class="k">Color principal<input type="color" id="mk-c1"></label><label class="k">Segundo color<input type="color" id="mk-c2"></label></div>' +
      '<div class="fila"><button class="b" type="button" id="mk-fondo">Poner una imagen de fondo</button><button class="b no" type="button" id="mk-sinfondo">Quitar el fondo</button></div>' +
      '<p class="sub">Se queda guardado en este navegador, para las etiquetas y para las placas. Mejor un logo en PNG sin fondo.</p>';
    var $ = function (id) { return document.getElementById(id); };
    function pinta() {
      $("mk-logo").innerHTML = m.logo ? '<img alt="Tu logo" src="' + m.logo + '">' : "Aquí saldrá tu logo";
      $("mk-quita").hidden = !m.logo; $("mk-sinfondo").hidden = !m.fondo;
      $("mk-fondo").textContent = m.fondo ? "Cambiar la imagen de fondo" : "Poner una imagen de fondo";
      $("mk-c1").value = m.c1; $("mk-c2").value = m.c2; cambia();
    }
    $("mk-sube").onclick = function () { imagen(700, true).then(function (d) { poner("logo", d, pinta); }); };
    $("mk-quita").onclick = function () { poner("logo", "", pinta); };
    $("mk-fondo").onclick = function () { imagen(1400, false).then(function (d) { poner("fondo", d, pinta); }); };
    $("mk-sinfondo").onclick = function () { poner("fondo", "", pinta); };
    $("mk-c1").oninput = function () { poner("c1", this.value, cambia); };
    $("mk-c2").oninput = function () { poner("c2", this.value, cambia); };
    window.MARCA.pinta = pinta; pinta();
  }
  /* guardar / abrir todo en un archivo, para llevarlo a otro ordenador */
  function bajar(nombre, datos) {
    var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify({ woflux: nombre, marca: m, datos: datos })], { type: "application/json" }));
    a.download = "woflux-" + nombre + ".json"; a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
  }
  function subir(nombre, fn) {
    var i = document.createElement("input"); i.type = "file"; i.accept = ".json,application/json";
    i.onchange = function () {
      if (!i.files[0]) return;
      i.files[0].text().then(function (t) {
        var j = JSON.parse(t); if (j.woflux !== nombre) throw 0;
        var x = j.marca || {}, img = /^data:image\/(png|jpeg);base64,[A-Za-z0-9+\/=]*$/, col = /^#[0-9a-f]{6}$/i;
        Object.assign(m, SERIE, { logo: img.test(x.logo) ? x.logo : "", fondo: img.test(x.fondo) ? x.fondo : "", c1: col.test(x.c1) ? x.c1 : SERIE.c1, c2: col.test(x.c2) ? x.c2 : SERIE.c2 });
        guardar(K, m); fn(j.datos || {}); window.MARCA.pinta();
      }).catch(function () { alert("Ese archivo no es de esta herramienta."); });
    };
    i.click();
  }
  window.MARCA = { m: m, leer: leer, guardar: guardar, esc: esc, tinta: tinta, panel: panel, bajar: bajar, subir: subir };
})();
