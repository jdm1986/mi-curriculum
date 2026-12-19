/* WolFloW · MI HORARIO EN EL MÓVIL — núcleo. Hace exactamente lo mismo que logic/horario_movil.py en WolFloW (las
   pruebas de WolFloW lo comparan): de la llave NO EXTRAÍBLE del móvil y del PIN salen el número del buzón, la prueba
   para pedirlo y la llave que abre el paquete. Ni el PIN ni las llaves salen nunca del móvil. */
(function (raiz) {
  "use strict";
  var ITER = 120000;
  var te = new TextEncoder(), td = new TextDecoder();

  function subtle() {
    var c = raiz.crypto;
    if (!c || !c.subtle) throw new Error("SIN_CRYPTO");
    return c.subtle;
  }
  function unir(a, b) {
    var r = new Uint8Array(a.length + b.length);
    r.set(a, 0);
    r.set(b, a.length);
    return r;
  }
  function hex(b) {
    var s = "";
    for (var i = 0; i < b.length; i++) s += (b[i] < 16 ? "0" : "") + b[i].toString(16);
    return s;
  }
  function b64u(b) {
    var s = "";
    for (var i = 0; i < b.length; i++) s += String.fromCharCode(b[i]);
    return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }
  function b64uDec(t) {
    t = String(t || "").replace(/-/g, "+").replace(/_/g, "/");
    t += "===".slice((t.length + 3) % 4);
    var s = atob(t), b = new Uint8Array(s.length);
    for (var i = 0; i < s.length; i++) b[i] = s.charCodeAt(i);
    return b;
  }
  function firmar(clave, bytes) {
    return subtle().sign("HMAC", clave, bytes).then(function (d) { return new Uint8Array(d); });
  }

  function buzon(clave) {
    return firmar(clave, te.encode("WFHM-BUZON|1")).then(function (d) { return hex(d).slice(0, 32); });
  }
  function delPin(pin, id) {
    return subtle().importKey("raw", te.encode(String(pin)), "PBKDF2", false, ["deriveBits"]).then(function (k) {
      return subtle().deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: te.encode("WFHM-PIN|1|" + id),
                                   iterations: ITER }, k, 256);
    }).then(function (d) { return new Uint8Array(d); });
  }
  /* → {id, prueba, llave}: la llave, como clave AES NO EXTRAÍBLE que solo sirve para abrir. */
  function derivar(clave, pin) {
    var id, p, prueba;
    return buzon(clave).then(function (x) { id = x; return delPin(pin, id); })
      .then(function (x) { p = x; return firmar(clave, unir(te.encode("WFHM-ACCESO|1|"), p)); })
      .then(function (x) { prueba = b64u(x); return firmar(clave, unir(te.encode("WFHM-LLAVE|1|"), p)); })
      .then(function (x) {
        return subtle().importKey("raw", x, { name: "AES-GCM" }, false, ["decrypt"]);
      }).then(function (k) { return { id: id, prueba: prueba, llave: k }; });
  }
  function abrir(datos, llave, id) {
    var b = b64uDec(datos);
    return subtle().decrypt({ name: "AES-GCM", iv: b.slice(0, 12), additionalData: te.encode("wfhm|1|" + id) }, llave,
                            b.slice(12)).then(function (d) { return JSON.parse(td.decode(d)); });
  }

  // ── El horario (sin nada de pantalla) ──
  function iso(d) {
    return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2);
  }
  function aFecha(s) {
    var p = String(s).split("-");
    return new Date(+p[0], +p[1] - 1, +p[2], 12);       // a mediodía: sin líos con el cambio de hora
  }
  function mas(d, n) { return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n, 12); }
  function lunes(d) { return mas(d, -((d.getDay() + 6) % 7)); }
  function hhmm(m) { m = ((m % 1440) + 1440) % 1440; return ("0" + Math.floor(m / 60)).slice(-2) + ":" + ("0" + (m % 60)).slice(-2); }
  /* «T:540-900,1020-1260» → {t, tramos: [[ini, fin]]} · t: T turno, W festivo trabajado, L, V, A, F, AP, P o «» */
  function dia(c) {
    c = String(c || "");
    var m = /^([TW]):(.*)$/.exec(c);
    if (!m) return { t: c, tramos: [] };
    var tr = [];
    m[2].split(",").forEach(function (x) {
      var p = x.split("-");
      if (p.length === 2 && isFinite(+p[0]) && isFinite(+p[1])) tr.push([+p[0], +p[1]]);
    });
    return tr.length ? { t: m[1], tramos: tr } : { t: "", tramos: [] };
  }
  function horas(x, sep) {
    return x.tramos.map(function (t) { return hhmm(t[0]) + " – " + hhmm(t[1]); }).join(sep || " · ");
  }
  function deTarde(x) { return x.tramos.length > 0 && x.tramos[0][0] >= 720; }
  function delDia(p, fecha) {
    var n = Math.round((aFecha(iso(fecha)) - aFecha(p.d0)) / 86400000);
    return dia(n >= 0 && n < p.d.length ? p.d[n] : "");
  }
  /* El turno en curso o el siguiente: {fecha, x, ahora} o null. Cuenta el de ayer si acaba de madrugada. */
  function proximo(p, ahora) {
    var hoy = new Date(ahora.getFullYear(), ahora.getMonth(), ahora.getDate(), 12);
    for (var i = -1; i < p.d.length + 1; i++) {
      var f = mas(hoy, i), x = delDia(p, f);
      if (!x.tramos.length) continue;
      var base = new Date(f.getFullYear(), f.getMonth(), f.getDate());
      var ini = new Date(base.getTime()), fin = new Date(base.getTime());
      ini.setMinutes(x.tramos[0][0]);
      fin.setMinutes(x.tramos[x.tramos.length - 1][1]);
      if (fin > ahora) return { fecha: f, x: x, ahora: ini <= ahora };
    }
    return null;
  }

  var api = { buzon: buzon, derivar: derivar, abrir: abrir, iso: iso, aFecha: aFecha, mas: mas, lunes: lunes, hhmm: hhmm,
              dia: dia, horas: horas, deTarde: deTarde, delDia: delDia, proximo: proximo, b64u: b64u };
  if (typeof module === "object" && module.exports) module.exports = api;
  raiz.WFHM = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
