/* WolFloW · CONTROL LABORAL · página de la Inspección — NÚCLEO (cifrado y servicio).
 *
 * El gemelo de logic/control_laboral_nube.py (WolFloW): las pruebas de la app comprueban que los dos dan EXACTAMENTE
 * lo mismo. Todo se descifra AQUÍ, en el navegador: el servicio (Cloudflare) solo guarda datos cifrados y nunca ve el
 * código del inspector (va detrás de «#» en el enlace y no sale de la página; al servicio solo llega una prueba
 * sacada de él).
 *
 * - Código de inspector: 28 letras (16 bytes + 2 de control). Llave de recuperación del club: 34 letras (20 bytes +
 *   2 de control). 0/1/8 se leen como O/I/B.
 * - HKDF-SHA256 (sal «WolFloW-CL-nube-v1») → prueba de acceso y llave de la envoltura; AES-256-GCM; zlib. */
(function (raiz) {
  "use strict";
  const API = "https://wolflow-inspeccion.wolflow-inspeccion.workers.dev";
  const B32 = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
  const te = new TextEncoder();
  const td = new TextDecoder();
  const SAL = te.encode("WolFloW-CL-nube-v1");
  const subtle = (raiz.crypto || globalThis.crypto).subtle;

  function normalizar(txt) {
    const t = String(txt || "").normalize("NFKC").toUpperCase().replace(/0/g, "O").replace(/1/g, "I")
      .replace(/8/g, "B");
    let out = "";
    for (const ch of t) if (B32.includes(ch)) out += ch;
    return out;
  }

  function b32dec(t) {
    const out = [];
    let val = 0;
    let bits = 0;
    for (const ch of t) {
      const i = B32.indexOf(ch);
      if (i < 0) return null;
      val = (val << 5) | i;
      bits += 5;
      if (bits >= 8) {
        bits -= 8;
        out.push((val >>> bits) & 255);
        val &= (1 << bits) - 1;
      }
    }
    return new Uint8Array(out);
  }

  function unir(a, b) {
    const out = new Uint8Array(a.length + b.length);
    out.set(a, 0);
    out.set(b, a.length);
    return out;
  }

  async function control(etiqueta, datos) {
    const h = new Uint8Array(await subtle.digest("SHA-256", unir(te.encode(etiqueta), datos)));
    const c = ((h[0] << 8) | h[1]) >> 6;
    return B32[c >> 5] + B32[c & 31];
  }

  /** Código tecleado o del enlace → {tipo: "inspector" | "llave", bytes} o null (longitud o control). */
  async function leerCodigo(txt) {
    const t = normalizar(txt);
    if (t.length === 28) {
      const c = b32dec(t.slice(0, 26));
      if (c && c.length === 16 && (await control("WFCL-INSP|", c)) === t.slice(26)) return { tipo: "inspector", bytes: c };
    } else if (t.length === 34) {
      const r = b32dec(t.slice(0, 32));
      if (r && r.length === 20 && (await control("WFCL-LLAVE|", r)) === t.slice(32)) return { tipo: "llave", bytes: r };
    }
    return null;
  }

  function b64u(bytes) {
    let s = "";
    for (const b of bytes) s += String.fromCharCode(b);
    return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }

  function b64uDec(txt) {
    let s = String(txt || "").replace(/-/g, "+").replace(/_/g, "/");
    s += "===".slice((s.length + 3) % 4);
    const bin = atob(s);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  async function hkdf(ikm, info) {
    const k = await subtle.importKey("raw", ikm, "HKDF", false, ["deriveBits"]);
    return new Uint8Array(await subtle.deriveBits({ name: "HKDF", hash: "SHA-256", salt: SAL, info: te.encode(info) },
                                                  k, 256));
  }

  /** La prueba que se manda al servicio (nunca el código). */
  async function prueba(codigo) {
    return b64u(await hkdf(codigo.bytes, codigo.tipo === "llave" ? "club-recuperar" : "inspector-acceso"));
  }

  async function descifrar(llave, txt, aad) {
    const b = b64uDec(txt);
    const k = await subtle.importKey("raw", llave, "AES-GCM", false, ["decrypt"]);
    return new Uint8Array(await subtle.decrypt({ name: "AES-GCM", iv: b.slice(0, 12), additionalData: te.encode(aad),
                                                 tagLength: 128 }, k, b.slice(12)));
  }

  async function inflar(bytes) {
    const flujo = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("deflate"));
    return new Uint8Array(await new Response(flujo).arrayBuffer());
  }

  async function descifrarJSON(llave, txt, aad) {
    return JSON.parse(td.decode(await inflar(await descifrar(llave, txt, aad))));
  }

  async function descifrarTexto(llave, txt, aad) {
    try {
      return td.decode(await descifrar(llave, txt, aad));
    } catch (e) {
      return "";
    }
  }

  /** La llave de los datos: con el código del inspector (abriendo su envoltura) o con la llave de recuperación. */
  async function llaveDatos(codigo, acceso) {
    if (codigo.tipo === "llave") return hkdf(codigo.bytes, "club-datos");
    return descifrar(await hkdf(codigo.bytes, "inspector-envoltura"), acceso.envoltura, "wfcl-envoltura|" + acceso.id);
  }

  const aad = {
    mes: (club, mes) => `wfcl-mes|${club}|${mes}`,
    ficha: (club) => `wfcl-ficha|${club}`,
    etiqueta: (id) => `wfcl-etiqueta|${id}`,
  };

  function api() {
    try {
      const p = new URLSearchParams(raiz.location ? raiz.location.search : "");
      const otra = p.get("api") || "";
      if (/^http:\/\/(127\.0\.0\.1|localhost):\d+$/.test(otra)) return otra;   // solo para probar en este PC
    } catch (e) {
      // sin location (pruebas)
    }
    return API;
  }

  class ErrorServicio extends Error {
    constructor(codigo, status) {
      super(codigo);
      this.codigo = codigo;
      this.status = status;
    }
  }

  async function pedir(ruta, cuerpo, base) {
    let r;
    try {
      r = await fetch((base || api()) + ruta, { method: "POST", headers: { "Content-Type": "application/json" },
                                                body: JSON.stringify(cuerpo), cache: "no-store",
                                                credentials: "omit", referrerPolicy: "no-referrer" });
    } catch (e) {
      throw new ErrorServicio("RED", 0);
    }
    let d = {};
    try {
      d = await r.json();
    } catch (e) {
      d = {};
    }
    if (!r.ok) throw new ErrorServicio(d.error || "HTTP", r.status);
    return d;
  }

  const WFINSP = {
    API, normalizar, leerCodigo, prueba, llaveDatos, descifrarJSON, descifrarTexto, aad, b64u, b64uDec,
    ErrorServicio,
    abrir: (pr, base) => pedir("/v1/abrir", { auth: pr }, base),
    verMes: (pr, mes, base) => pedir("/v1/mes", { auth: pr, mes }, base),
  };
  if (typeof module !== "undefined" && module.exports) module.exports = WFINSP;
  else raiz.WFINSP = WFINSP;
})(typeof window !== "undefined" ? window : globalThis);
