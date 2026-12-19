/* WolFloW · CONTROL LABORAL — núcleo de la mini-app.
   Hace exactamente lo mismo que logic/control_laboral.py en WolFloW (las pruebas de WolFloW lo comparan):
   - leer el código / QR de vinculación (secreto de 16 bytes + 2 letras de control);
   - ID del móvil (10 letras, sacado del secreto);
   - código de 8 cifras que cambia cada 30 s (TOTP, RFC 6238 con HMAC-SHA256).
   El secreto se importa como clave NO EXTRAÍBLE (Web Crypto): se puede usar para firmar, pero no leer ni copiar. */
(function (raiz) {
  "use strict";
  var B32 = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
  var PASO_MS = 30000, DIGITOS = 8, LONG_ID = 10;
  var PREFIJO_FICHAJE = "WF1", PREFIJO_VINCULO = "WFV1";
  var te = new TextEncoder();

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

  function b32(bytes) {
    var out = "", bits = 0, val = 0;
    for (var i = 0; i < bytes.length; i++) {
      val = (val << 8) | bytes[i];
      bits += 8;
      while (bits >= 5) { bits -= 5; out += B32[(val >>> bits) & 31]; }
      val &= (1 << bits) - 1;
    }
    if (bits > 0) out += B32[(val << (5 - bits)) & 31];
    return out;
  }

  function b32dec(txt) {
    var out = [], bits = 0, val = 0;
    for (var i = 0; i < txt.length; i++) {
      var v = B32.indexOf(txt[i]);
      if (v < 0) return null;
      val = (val << 5) | v;
      bits += 5;
      if (bits >= 8) { bits -= 8; out.push((val >>> bits) & 255); }
      val &= (1 << bits) - 1;
    }
    return new Uint8Array(out);
  }

  /* Mayúsculas, sin guiones ni espacios; 0→O, 1→I y 8→B (no existen en Base32 y se confunden al teclear). */
  function normalizarCodigo(txt) {
    var t = String(txt || "").normalize("NFKC").toUpperCase()
      .replace(/0/g, "O").replace(/1/g, "I").replace(/8/g, "B");
    var out = "";
    for (var i = 0; i < t.length; i++) if (B32.indexOf(t[i]) >= 0) out += t[i];
    return out;
  }

  function sha256(bytes) {
    return subtle().digest("SHA-256", bytes).then(function (d) { return new Uint8Array(d); });
  }

  function control(secreto) {
    return sha256(unir(te.encode("WFCL-CHK|"), secreto)).then(function (d) {
      var c = ((d[0] << 8) | d[1]) >> 6;
      return B32[c >> 5] + B32[c & 31];
    });
  }

  /* Código tecleado (28 letras) → secreto (Uint8Array de 16) o null si no cuadra. */
  function leerCodigoVinculacion(txt) {
    var t = normalizarCodigo(txt);
    if (t.length !== 28) return Promise.resolve(null);
    var sec = b32dec(t.slice(0, 26));
    if (!sec || sec.length !== 16) return Promise.resolve(null);
    return control(sec).then(function (c) { return c === t.slice(26) ? sec : null; });
  }

  function limpio(txt) {
    var t = String(txt || "").replace(/[\u0000-\u001F\u007F-\u009F|]/g, "");
    return t.split(/\s+/).filter(Boolean).join(" ").slice(0, 60);
  }

  /* QR de vinculación «WFV1|código|nombre|club[|modos]» → {secreto, nombre, club, modos} o null. v9.636: «modos» dice lo
     que se puede hacer con este móvil: F fichar, H ver mi horario (sin él, F: los QR de antes). */
  function leerVinculacion(texto) {
    var p = String(texto || "").trim().split("|");
    if (p.length < 2 || p[0].trim().toUpperCase() !== PREFIJO_VINCULO) return Promise.resolve(null);
    return leerCodigoVinculacion(p[1]).then(function (sec) {
      if (!sec) return null;
      var m = String(p[4] || "").toUpperCase();
      return { secreto: sec, nombre: limpio(p[2]), club: limpio(p[3]),
               modos: (m.indexOf("F") >= 0 ? "F" : "") + (m.indexOf("H") >= 0 ? "H" : "") || "F" };
    });
  }

  function idMovil(secreto) {
    return sha256(unir(te.encode("WFCL-ID|"), secreto)).then(function (d) { return b32(d).slice(0, LONG_ID); });
  }

  function importarClave(secreto) {
    return subtle().importKey("raw", secreto, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  }

  function pasoDe(ms) { return Math.floor(ms / PASO_MS); }

  /* RFC 6238 / RFC 4226 con HMAC-SHA256 y 8 cifras. */
  function totp(clave, nPaso) {
    var msg = new ArrayBuffer(8), dv = new DataView(msg);
    dv.setUint32(0, Math.floor(nPaso / 4294967296));
    dv.setUint32(4, nPaso >>> 0);
    return subtle().sign("HMAC", clave, msg).then(function (sig) {
      var h = new Uint8Array(sig), off = h[h.length - 1] & 15;
      var bin = ((h[off] & 0x7f) << 24) | (h[off + 1] << 16) | (h[off + 2] << 8) | h[off + 3];
      var s = String(bin % Math.pow(10, DIGITOS));
      while (s.length < DIGITOS) s = "0" + s;
      return s;
    });
  }

  /* Lo que enseña la mini-app como QR para fichar: «WF1» + ID (10) + código (8). */
  function textoFichaje(clave, id, ms) {
    return totp(clave, pasoDe(ms)).then(function (c) { return PREFIJO_FICHAJE + id + c; });
  }

  var api = {
    PASO_MS: PASO_MS, normalizarCodigo: normalizarCodigo, leerCodigoVinculacion: leerCodigoVinculacion,
    leerVinculacion: leerVinculacion, idMovil: idMovil, importarClave: importarClave, pasoDe: pasoDe,
    totp: totp, textoFichaje: textoFichaje, _b32: b32
  };
  if (typeof module === "object" && module.exports) module.exports = api;
  raiz.WFCL = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
