/* WolFloW · CONTROL LABORAL — mini-app para fichar con el móvil (ES/FR).
   - Sin vincular: escanear el QR de vinculación que enseña WolFloW (o teclear su código de 28 letras).
   - Vinculado: enseña un QR que cambia cada 30 s; el lector de recepción lo lee y WolFloW apunta ENTRADA o SALIDA.
   En el móvil solo se guarda (IndexedDB) la clave NO EXTRAÍBLE, el ID del móvil, el nombre y el club. No hay
   llamadas a internet: la web solo sirve para instalar y actualizar la app. Núcleo: wfcl.js. */
(function () {
  "use strict";
  var VERSION = "1.0.0";
  var W = window.WFCL;

  var T = {
    es: {
      sub: "CONTROL LABORAL",
      tit_inicio: "Vincula tu móvil",
      txt_inicio: "Pide a tu manager que abra CONTROL LABORAL en WolFloW y pulse «VINCULAR MÓVIL». Después escanea con este móvil el QR que sale en la pantalla.",
      btn_escanear: "ESCANEAR QR",
      btn_teclear: "TECLEAR EL CÓDIGO",
      ios_instalar_tit: "Primero, instala la app",
      ios_instalar: "En Safari, pulsa Compartir (el cuadrado con la flecha) y «Añadir a pantalla de inicio». Después abre la app desde ese icono y vincula desde allí: lo que se vincula aquí, en Safari, no pasa a la app del icono.",
      android_instalar: "Para tenerla a mano, instálala: en Chrome, menú ⋮ › «Instalar aplicación» (o «Añadir a pantalla de inicio»).",
      btn_instalar: "INSTALAR LA APP",
      privacidad: "Este móvil solo guarda una clave para fichar, que no se puede copiar, tu nombre y el club. No guarda tus fichajes ni envía nada por internet. Usar el móvil es voluntario: si lo prefieres, ficha con tu PIN en recepción.",
      esc_tit: "Escanea el QR de vinculación",
      esc_apunta: "Apunta la cámara al QR que enseña WolFloW.",
      esc_abriendo: "Abriendo la cámara…",
      esc_sin_permiso: "No hay permiso para usar la cámara. Actívalo en los ajustes del móvil o teclea el código.",
      esc_sin_camara: "No se puede usar la cámara. Teclea el código que sale debajo del QR.",
      esc_no_valido: "Ese QR no es de vinculación. Apunta al QR de WolFloW.",
      esc_es_de_fichar: "Ese QR es para fichar. Escanea el QR de VINCULACIÓN que enseña WolFloW.",
      btn_cancelar: "CANCELAR",
      cod_tit: "Teclea el código",
      cod_label: "Código de vinculación (28 letras y números, sale debajo del QR)",
      cod_nombre: "Tu nombre (opcional, solo para verlo aquí)",
      btn_vincular: "VINCULAR",
      cod_mal: "El código no es correcto. Revísalo: son 28 letras y números.",
      vinculado_ok: "Móvil vinculado. ¡Ya puedes fichar!",
      fic_instr: "Acerca la pantalla al lector",
      fic_hora: "Hora del móvil:",
      fic_brillo: "El código cambia cada 30 segundos. Si el lector no lo lee, sube el brillo.",
      fic_mas: "Ayuda",
      fic_hora_ayuda: "Si el lector dice que la hora no cuadra, activa «Fecha y hora automáticas» en los ajustes del móvil.",
      fic_id: "ID del móvil:",
      btn_desvincular: "Desvincular este móvil",
      conf_desvincular: "¿Desvincular este móvil? Ya no podrás fichar con él. Pide también a tu manager que lo anule en WolFloW.",
      desvinculado: "Móvil desvinculado.",
      err_tit: "No se puede continuar",
      err_navegador: "Este navegador no sirve para fichar. Actualiza el móvil o usa Safari (iPhone) o Chrome (Android).",
      err_guardar: "No se pudo guardar la clave en este móvil. Si estás en modo privado o incógnito, sal de él y vuelve a intentarlo.",
      pie: "WolFloW Management Software",
      locale: "es-ES"
    },
    fr: {
      sub: "CONTRÔLE DU TEMPS DE TRAVAIL",
      tit_inicio: "Associez votre téléphone",
      txt_inicio: "Demandez à votre manager d'ouvrir CONTRÔLE DU TEMPS DE TRAVAIL dans WolFloW et d'appuyer sur « ASSOCIER UN TÉLÉPHONE ». Scannez ensuite avec ce téléphone le QR affiché à l'écran.",
      btn_escanear: "SCANNER LE QR",
      btn_teclear: "SAISIR LE CODE",
      ios_instalar_tit: "D'abord, installez l'app",
      ios_instalar: "Dans Safari, touchez Partager (le carré avec la flèche) puis « Sur l'écran d'accueil ». Ouvrez ensuite l'app depuis cette icône et associez-la depuis là : ce qui est associé ici, dans Safari, ne passe pas à l'app de l'icône.",
      android_instalar: "Pour l'avoir sous la main, installez-la : dans Chrome, menu ⋮ › « Installer l'application » (ou « Ajouter à l'écran d'accueil »).",
      btn_instalar: "INSTALLER L'APP",
      privacidad: "Ce téléphone garde seulement une clé pour pointer, impossible à copier, votre nom et le club. Il ne garde pas vos pointages et n'envoie rien sur internet. Utiliser le téléphone est facultatif : si vous préférez, pointez avec votre code PIN à l'accueil.",
      esc_tit: "Scannez le QR d'association",
      esc_apunta: "Visez le QR affiché par WolFloW.",
      esc_abriendo: "Ouverture de la caméra…",
      esc_sin_permiso: "L'accès à la caméra n'est pas autorisé. Activez-le dans les réglages du téléphone ou saisissez le code.",
      esc_sin_camara: "Impossible d'utiliser la caméra. Saisissez le code affiché sous le QR.",
      esc_no_valido: "Ce QR n'est pas un QR d'association. Visez le QR de WolFloW.",
      esc_es_de_fichar: "Ce QR sert à pointer. Scannez le QR d'ASSOCIATION affiché par WolFloW.",
      btn_cancelar: "ANNULER",
      cod_tit: "Saisissez le code",
      cod_label: "Code d'association (28 lettres et chiffres, affiché sous le QR)",
      cod_nombre: "Votre nom (facultatif, seulement pour l'afficher ici)",
      btn_vincular: "ASSOCIER",
      cod_mal: "Le code n'est pas correct. Vérifiez-le : 28 lettres et chiffres.",
      vinculado_ok: "Téléphone associé. Vous pouvez pointer !",
      fic_instr: "Approchez l'écran du lecteur",
      fic_hora: "Heure du téléphone :",
      fic_brillo: "Le code change toutes les 30 secondes. Si le lecteur ne le lit pas, augmentez la luminosité.",
      fic_mas: "Aide",
      fic_hora_ayuda: "Si le lecteur indique que l'heure ne correspond pas, activez « Date et heure automatiques » dans les réglages du téléphone.",
      fic_id: "ID du téléphone :",
      btn_desvincular: "Dissocier ce téléphone",
      conf_desvincular: "Dissocier ce téléphone ? Vous ne pourrez plus pointer avec. Demandez aussi à votre manager de l'annuler dans WolFloW.",
      desvinculado: "Téléphone dissocié.",
      err_tit: "Impossible de continuer",
      err_navegador: "Ce navigateur ne permet pas de pointer. Mettez le téléphone à jour ou utilisez Safari (iPhone) ou Chrome (Android).",
      err_guardar: "Impossible d'enregistrer la clé sur ce téléphone. Si vous êtes en navigation privée, quittez-la et réessayez.",
      pie: "WolFloW Management Software",
      locale: "fr-FR"
    }
  };

  var idioma = (function () {
    try {
      var g = localStorage.getItem("wfcl_idioma");
      if (g === "es" || g === "fr") return g;
    } catch (e) { /* sin almacenamiento: idioma del móvil */ }
    return /^fr/i.test(navigator.language || "") ? "fr" : "es";
  })();

  function t(k) { return (T[idioma] && T[idioma][k]) || T.es[k] || k; }
  function $(id) { return document.getElementById(id); }

  function aplicarTextos() {
    document.documentElement.lang = idioma;
    var els = document.querySelectorAll("[data-t]");
    for (var i = 0; i < els.length; i++) els[i].textContent = t(els[i].getAttribute("data-t"));
    $("btn-idioma").textContent = idioma === "es" ? "FR" : "ES";
    $("version").textContent = VERSION;
  }

  // ── Almacén del móvil (IndexedDB): una sola entrada «movil» ──
  function abrirBD() {
    return new Promise(function (ok, ko) {
      var r = indexedDB.open("wfcl", 1);
      r.onupgradeneeded = function () { r.result.createObjectStore("kv"); };
      r.onsuccess = function () { ok(r.result); };
      r.onerror = function () { ko(r.error); };
    });
  }
  function bd(modo, accion) {
    return abrirBD().then(function (db) {
      return new Promise(function (ok, ko) {
        var tx = db.transaction("kv", modo), st = tx.objectStore("kv"), res;
        var q = accion(st);
        if (q) q.onsuccess = function () { res = q.result; };
        tx.oncomplete = function () { db.close(); ok(res); };
        tx.onerror = tx.onabort = function () { db.close(); ko(tx.error); };
      });
    });
  }
  function leer(k) { return bd("readonly", function (st) { return st.get(k); }); }
  function guardar(k, v) { return bd("readwrite", function (st) { return st.put(v, k); }); }
  function borrar(k) { return bd("readwrite", function (st) { return st.delete(k); }); }

  // ── Vistas ──
  var VISTAS = ["v-inicio", "v-escanear", "v-codigo", "v-ficha", "v-error"];
  function mostrar(id) {
    for (var i = 0; i < VISTAS.length; i++) $(VISTAS[i]).hidden = VISTAS[i] !== id;
    window.scrollTo(0, 0);
  }
  var avisoTimer = null;
  function aviso(txt) {
    var el = $("aviso");
    el.textContent = txt;
    el.hidden = false;
    clearTimeout(avisoTimer);
    avisoTimer = setTimeout(function () { el.hidden = true; }, 3500);
  }
  function mostrarError(txt) { $("err-texto").textContent = txt; mostrar("v-error"); }

  function esIOS() {
    return /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  }
  function esAndroid() { return /Android/i.test(navigator.userAgent); }
  function instalada() {
    return (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) || navigator.standalone === true;
  }

  // ── Sin vincular ──
  var promptInstalar = null;
  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault();
    promptInstalar = e;
    $("btn-instalar").hidden = false;
  });

  function abrirInicio() {
    pararFicha();
    var iosSinInstalar = esIOS() && !instalada();
    $("aviso-ios").hidden = !iosSinInstalar;
    // En iPhone, lo que se vincula en Safari no pasa a la app del icono: hay que vincular desde ella.
    $("btn-escanear").disabled = iosSinInstalar;
    $("btn-teclear").disabled = iosSinInstalar;
    $("aviso-android").hidden = !(esAndroid() && !instalada());
    mostrar("v-inicio");
  }

  // ── Escanear el QR de vinculación ──
  var flujo = null, escaneando = false, detector = null, ultimoIntento = 0, ultimoAviso = "";
  function estadoEsc(txt) {
    if (txt !== ultimoAviso) { $("esc-estado").textContent = txt; ultimoAviso = txt; }
  }
  function cargarJsQR() {
    return new Promise(function (ok) {
      if (window.jsQR) return ok();
      var s = document.createElement("script");
      s.src = "jsQR.js";
      s.onload = s.onerror = function () { ok(); };
      document.head.appendChild(s);
    });
  }
  function empezarEscaneo() {
    mostrar("v-escanear");
    ultimoAviso = "";
    estadoEsc(t("esc_abriendo"));
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { estadoEsc(t("esc_sin_camara")); return; }
    navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: "environment" } }, audio: false })
      .then(function (s) {
        flujo = s;
        var v = $("video");
        v.srcObject = s;
        var p = v.play();
        if (p && p.catch) p.catch(function () {});
        var listo = Promise.resolve();
        if ("BarcodeDetector" in window) {
          listo = window.BarcodeDetector.getSupportedFormats().then(function (f) {
            if (f.indexOf("qr_code") >= 0) detector = new window.BarcodeDetector({ formats: ["qr_code"] });
          }).catch(function () {});
        }
        return listo.then(function () { return detector ? null : cargarJsQR(); });
      })
      .then(function () {
        if (!flujo) return;
        estadoEsc(t("esc_apunta"));
        escaneando = true;
        requestAnimationFrame(buscar);
      })
      .catch(function (e) {
        estadoEsc(e && e.name === "NotAllowedError" ? t("esc_sin_permiso") : t("esc_sin_camara"));
      });
  }
  function leerFotograma() {
    var v = $("video");
    if (detector) {
      return detector.detect(v).then(function (r) { return r && r.length ? r[0].rawValue : null; });
    }
    if (!window.jsQR || !v.videoWidth) return Promise.resolve(null);
    var k = Math.min(1, 640 / Math.max(v.videoWidth, v.videoHeight));
    var c = $("lienzo");
    c.width = Math.round(v.videoWidth * k);
    c.height = Math.round(v.videoHeight * k);
    var g = c.getContext("2d", { willReadFrequently: true });
    g.drawImage(v, 0, 0, c.width, c.height);
    var d = g.getImageData(0, 0, c.width, c.height);
    var r = window.jsQR(d.data, d.width, d.height, { inversionAttempts: "dontInvert" });
    return Promise.resolve(r ? r.data : null);
  }
  function buscar(ts) {
    if (!escaneando) return;
    if (ts - ultimoIntento < 200 || $("video").readyState < 2) { requestAnimationFrame(buscar); return; }
    ultimoIntento = ts;
    leerFotograma().catch(function () { return null; }).then(function (texto) {
      if (!escaneando) return;
      if (!texto) { requestAnimationFrame(buscar); return; }
      return W.leerVinculacion(texto).then(function (v) {
        if (v) {
          pararCamara();
          return vincular(v.secreto, v.nombre, v.club);
        }
        estadoEsc(/^\s*WF1/i.test(texto) ? t("esc_es_de_fichar") : t("esc_no_valido"));
        requestAnimationFrame(buscar);
      });
    });
  }
  function pararCamara() {
    escaneando = false;
    if (flujo) flujo.getTracks().forEach(function (tr) { tr.stop(); });
    flujo = null;
    $("video").srcObject = null;
  }

  // ── Teclear el código ──
  function abrirCodigo() {
    pararCamara();
    $("cod-error").textContent = "";
    mostrar("v-codigo");
    $("codigo").focus();
  }
  $("codigo").addEventListener("input", function () {
    var el = $("codigo"), n = W.normalizarCodigo(el.value).slice(0, 28);
    var g = n.replace(/(.{4})(?=.)/g, "$1-");
    if (g !== el.value) el.value = g;
    $("cod-error").textContent = "";
  });
  $("form-codigo").addEventListener("submit", function (e) {
    e.preventDefault();
    W.leerCodigoVinculacion($("codigo").value).then(function (sec) {
      if (!sec) { $("cod-error").textContent = t("cod_mal"); return; }
      return vincular(sec, $("nombre").value, "");
    });
  });

  // ── Vincular: la clave se guarda NO EXTRAÍBLE y el secreto en claro se borra de la memoria ──
  var movil = null;
  function vincular(secreto, nombre, club) {
    var id;
    return W.idMovil(secreto).then(function (x) {
      id = x;
      return W.importarClave(secreto);
    }).then(function (clave) {
      secreto.fill(0);
      return guardar("movil", { v: 1, clave: clave, id: id, nombre: String(nombre || "").trim().slice(0, 60),
                                club: String(club || "").trim().slice(0, 60), desde: new Date().toISOString() });
    }).then(function () {
      return leer("movil");
    }).then(function (reg) {
      if (!reg || !reg.clave || reg.id !== id || reg.clave.extractable) throw new Error("NO_GUARDA");
      try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) { /* opcional */ }
      $("codigo").value = "";
      $("nombre").value = "";
      movil = reg;
      abrirFicha();
      aviso(t("vinculado_ok"));
    }).catch(function () {
      mostrarError(t("err_guardar"));
    });
  }

  // ── Fichar: QR que cambia cada 30 s ──
  var reloj = null, pasoPintado = null, ocupado = false, bloqueoPantalla = null;
  function pintarQR(canvas, texto) {
    var qr = window.qrcode(0, "M");
    qr.addData(texto, "Alphanumeric");
    qr.make();
    var n = qr.getModuleCount(), q = 4, total = n + 2 * q;
    var css = canvas.clientWidth || 320, dpr = window.devicePixelRatio || 1;
    var celda = Math.max(1, Math.floor((css * dpr) / total)), px = celda * total;
    canvas.width = px;
    canvas.height = px;
    var g = canvas.getContext("2d");
    g.fillStyle = "#fff";
    g.fillRect(0, 0, px, px);
    g.fillStyle = "#000";
    for (var r = 0; r < n; r++) {
      for (var c = 0; c < n; c++) if (qr.isDark(r, c)) g.fillRect((c + q) * celda, (r + q) * celda, celda, celda);
    }
  }
  function tic() {
    var ahora = Date.now(), p = W.pasoDe(ahora);
    var resto = W.PASO_MS - (ahora % W.PASO_MS);
    $("barra").style.transform = "scaleX(" + (resto / W.PASO_MS).toFixed(3) + ")";
    $("fic-hora").textContent = new Date(ahora).toLocaleTimeString(t("locale"));
    if (p === pasoPintado || ocupado || !movil) return;
    ocupado = true;
    W.textoFichaje(movil.clave, movil.id, ahora).then(function (txt) {
      if (W.pasoDe(Date.now()) === p) { pintarQR($("qr"), txt); pasoPintado = p; }
    }).catch(function () {
      mostrarError(t("err_navegador"));
      pararFicha();
    }).then(function () { ocupado = false; });
  }
  function pedirPantallaEncendida() {
    try {
      if ("wakeLock" in navigator && document.visibilityState === "visible" && !bloqueoPantalla) {
        navigator.wakeLock.request("screen").then(function (b) {
          bloqueoPantalla = b;
          b.addEventListener("release", function () { bloqueoPantalla = null; });
        }).catch(function () {});
      }
    } catch (e) { /* opcional */ }
  }
  function abrirFicha() {
    $("fic-nombre").textContent = movil.nombre || "";
    $("fic-nombre").hidden = !movil.nombre;
    $("fic-club").textContent = movil.club || "";
    $("fic-club").hidden = !movil.club;
    $("fic-id").textContent = movil.id;
    mostrar("v-ficha");
    pasoPintado = null;
    clearInterval(reloj);
    reloj = setInterval(tic, 250);
    tic();
    pedirPantallaEncendida();
  }
  function pararFicha() {
    clearInterval(reloj);
    reloj = null;
    pasoPintado = null;
    if (bloqueoPantalla) { try { bloqueoPantalla.release(); } catch (e) { /* ya liberado */ } }
  }
  document.addEventListener("visibilitychange", function () {
    if (!movil || $("v-ficha").hidden) return;
    if (document.visibilityState === "visible") { pasoPintado = null; tic(); pedirPantallaEncendida(); }
  });

  function desvincular() {
    if (!window.confirm(t("conf_desvincular"))) return;
    borrar("movil").then(function () {
      movil = null;
      abrirInicio();
      aviso(t("desvinculado"));
    }).catch(function () { mostrarError(t("err_guardar")); });
  }

  // ── Botones ──
  $("btn-idioma").addEventListener("click", function () {
    idioma = idioma === "es" ? "fr" : "es";
    try { localStorage.setItem("wfcl_idioma", idioma); } catch (e) { /* solo esta vez */ }
    aplicarTextos();
    if (!$("v-ficha").hidden) tic();
  });
  $("btn-escanear").addEventListener("click", empezarEscaneo);
  $("btn-teclear").addEventListener("click", abrirCodigo);
  $("esc-teclear").addEventListener("click", abrirCodigo);
  $("esc-cancelar").addEventListener("click", function () { pararCamara(); abrirInicio(); });
  $("cod-cancelar").addEventListener("click", abrirInicio);
  $("btn-desvincular").addEventListener("click", desvincular);
  $("btn-instalar").addEventListener("click", function () {
    if (!promptInstalar) return;
    promptInstalar.prompt();
    promptInstalar = null;
    $("btn-instalar").hidden = true;
  });

  // ── Arranque ──
  function arrancar() {
    aplicarTextos();
    if (!W || !window.crypto || !window.crypto.subtle || !window.indexedDB || !window.qrcode) {
      mostrarError(t("err_navegador"));
      return;
    }
    if ("serviceWorker" in navigator) {
      var habia = !!navigator.serviceWorker.controller, recargada = false;
      navigator.serviceWorker.addEventListener("controllerchange", function () {
        if (habia && !recargada) { recargada = true; window.location.reload(); }
      });
      navigator.serviceWorker.register("sw.js").catch(function () { /* sin modo sin conexión */ });
    }
    leer("movil").then(function (reg) {
      if (reg && reg.clave && reg.id) { movil = reg; abrirFicha(); } else abrirInicio();
    }).catch(function () { abrirInicio(); });
  }
  arrancar();
})();
