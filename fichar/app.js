/* WolFloW · CONTROL LABORAL — mini-app para fichar con el móvil (ES/FR).
   - Sin vincular: escanear el QR de vinculación que enseña WolFloW (o teclear su código de 28 letras).
   - Vinculado: enseña un QR que cambia cada 30 s; el lector de recepción lo lee y WolFloW apunta ENTRADA o SALIDA.
   - v9.636: además (o solo), MI HORARIO: con su PIN ve su horario. Lo deja el club en la nube cerrado con una llave que
     solo tienen el club y este móvil (wfhm.js). Una sola app: enseña FICHAR, MI HORARIO o los dos, según el club.
   En el móvil se guarda (IndexedDB) la clave NO EXTRAÍBLE, el ID del móvil, el nombre, el club y, si usa MI HORARIO, lo
   último que cargó, cerrado. FICHAR no usa internet; MI HORARIO solo habla con el servicio de horarios. Núcleo: wfcl.js. */
(function () {
  "use strict";
  var VERSION = "1.1.3";
  var W = window.WFCL;

  var T = {
    es: {
      sub: "CONTROL LABORAL",
      tit_inicio: "Vincula tu móvil",
      txt_inicio: "En el PC del club, entra en el CHECKLIST TRABAJADOR, abre MI CAJÓN con tu PIN y pulsa «MI MÓVIL» (o pide a tu manager «VINCULAR MÓVIL» en CONTROL LABORAL). Después escanea con este móvil el QR que sale en la pantalla.",
      btn_escanear: "ESCANEAR QR",
      btn_teclear: "TECLEAR EL CÓDIGO",
      ios_instalar_tit: "Primero, instala la app",
      ios_instalar: "En Safari, pulsa Compartir (el cuadrado con la flecha) y «Añadir a pantalla de inicio». Después abre la app desde ese icono y vincula desde allí: lo que se vincula aquí, en Safari, no pasa a la app del icono.",
      android_instalar: "Para tenerla a mano, instálala: en Chrome, menú ⋮ › «Instalar aplicación» (o «Añadir a pantalla de inicio»).",
      btn_instalar: "INSTALAR LA APP",
      privacidad: "El móvil guarda una llave que no se puede copiar, tu nombre y el club. Fichar no envía nada por internet. MI HORARIO, si lo activas, baja tu horario cerrado y solo tu móvil puede abrirlo; nadie apunta cuándo lo miras.",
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
      vinculado_ok: "Móvil vinculado. ¡Listo!",
      fic_instr: "Acerca la pantalla al lector",
      fic_hora: "Hora del móvil:",
      fic_brillo: "El código cambia cada 30 segundos. Si el lector no lo lee, sube el brillo.",
      fic_mas: "Ayuda",
      fic_hora_ayuda: "Si el lector dice que la hora no cuadra, activa «Fecha y hora automáticas» en los ajustes del móvil.",
      fic_id: "ID del móvil:",
      btn_desvincular: "Desvincular este móvil",
      conf_desvincular: "¿Desvincular este móvil? Ya no podrás usar la app con él. Retíralo también en el club: MI CAJÓN › MI MÓVIL.",
      desvinculado: "Móvil desvinculado.",
      err_tit: "No se puede continuar",
      err_navegador: "Este navegador no sirve para fichar. Actualiza el móvil o usa Safari (iPhone) o Chrome (Android).",
      err_guardar: "No se pudo guardar la clave en este móvil. Si estás en modo privado o incógnito, sal de él y vuelve a intentarlo.",
      pie: "WolFloW Management Software",
      sub_inicio: "FICHAR · MI HORARIO",
      sub_horario: "MI HORARIO",
      modo_fichar: "FICHAR",
      modo_horario: "MI HORARIO",
      fic_horario: "¿Quieres ver también tu horario aquí? Actívalo antes en el club: MI CAJÓN › MI MÓVIL.",
      btn_horario: "VER MI HORARIO",
      pin_hola: "Hola, {n}",
      pin_hola_sin: "Mi horario",
      pin_txt: "Teclea tu PIN personal, el de MI CAJÓN.",
      pin_ok: "ENTRAR",
      pin_olvido: "¿No lo recuerdas? El manager lo borra en el club y creas otro en MI CAJÓN.",
      pin_mal: "PIN incorrecto. Te quedan {q} intentos.",
      pin_mal1: "PIN incorrecto. Te queda 1 intento.",
      pin_bloqueado: "Bloqueado por 5 PIN incorrectos. Desbloquéalo en el club: MI CAJÓN › MI MÓVIL.",
      hor_otro_movil: "Este acceso ya se usó en otro móvil. Vuelve a vincular el tuyo en el club: MI CAJÓN › MI MÓVIL.",
      hor_no_activo: "Tu horario no está activado en la app. Actívalo en el club: MI CAJÓN › MI MÓVIL.",
      hor_sin_red: "Sin conexión. Comprueba que el móvil tiene internet y vuelve a intentarlo.",
      hor_sin_red_corto: "Sin conexión: ves lo último que cargaste.",
      hor_fallo: "No se pudo abrir tu horario. Vuelve a intentarlo.",
      hor_al_dia: "Esto es lo último que envió el club, {f}. Un cambio en el cuadrante tarda unos minutos en llegar.",
      hor_refrescar: "ACTUALIZAR",
      hor_semana: "Semana",
      hor_mes: "Mes",
      hor_cerrar: "CERRAR MI HORARIO",
      hor_act: "Enviado por el club {f}. Manda el cuadrante del club.",
      hor_act_sin: "Sin conexión. Lo último que cargaste: {f}.",
      hoy_a_las: "hoy a las {h}",
      el_a_las: "el {d} a las {h}",
      hoy: "Hoy",
      manana: "Mañana",
      prox_tit: "TU PRÓXIMO TURNO",
      prox_ahora: "TU TURNO DE AHORA",
      prox_nada: "No hay más turnos publicados.",
      sem_tit: "Del {a} al {b}",
      mes_toca: "Toca un día para verlo.",
      d_libre: "Libre", d_vac: "Vacaciones", d_aus: "Ausencia", d_fest: "Festivo", d_ap: "Asunto propio",
      d_pend: "Sin publicar", d_nada: "—", d_festivo_t: "festivo",
      c_vac: "vac.", c_aus: "aus.", c_fest: "fest.", c_ap: "a. p.",
      n_turnos: "turnos", n_libres: "libres", n_otros: "festivos y vac.",
      locale: "es-ES"
    },
    fr: {
      sub: "CONTRÔLE DU TEMPS DE TRAVAIL",
      tit_inicio: "Associez votre téléphone",
      txt_inicio: "Sur le PC du club, ouvrez la CHECKLIST EMPLOYÉ, entrez dans MON CASIER avec votre PIN et appuyez sur « MON TÉLÉPHONE » (ou demandez à votre manager « ASSOCIER UN TÉLÉPHONE » dans CONTRÔLE DU TEMPS DE TRAVAIL). Scannez ensuite avec ce téléphone le QR affiché à l'écran.",
      btn_escanear: "SCANNER LE QR",
      btn_teclear: "SAISIR LE CODE",
      ios_instalar_tit: "D'abord, installez l'app",
      ios_instalar: "Dans Safari, touchez Partager (le carré avec la flèche) puis « Sur l'écran d'accueil ». Ouvrez ensuite l'app depuis cette icône et associez-la depuis là : ce qui est associé ici, dans Safari, ne passe pas à l'app de l'icône.",
      android_instalar: "Pour l'avoir sous la main, installez-la : dans Chrome, menu ⋮ › « Installer l'application » (ou « Ajouter à l'écran d'accueil »).",
      btn_instalar: "INSTALLER L'APP",
      privacidad: "Le téléphone garde une clé impossible à copier, votre nom et le club. Pointer n'envoie rien sur internet. MON PLANNING, si vous l'activez, télécharge votre planning verrouillé et seul votre téléphone peut l'ouvrir ; personne n'enregistre quand vous le consultez.",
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
      vinculado_ok: "Téléphone associé. C'est prêt !",
      fic_instr: "Approchez l'écran du lecteur",
      fic_hora: "Heure du téléphone :",
      fic_brillo: "Le code change toutes les 30 secondes. Si le lecteur ne le lit pas, augmentez la luminosité.",
      fic_mas: "Aide",
      fic_hora_ayuda: "Si le lecteur indique que l'heure ne correspond pas, activez « Date et heure automatiques » dans les réglages du téléphone.",
      fic_id: "ID du téléphone :",
      btn_desvincular: "Dissocier ce téléphone",
      conf_desvincular: "Dissocier ce téléphone ? Vous ne pourrez plus utiliser l'app avec. Retirez-le aussi au club : MON CASIER › MON TÉLÉPHONE.",
      desvinculado: "Téléphone dissocié.",
      err_tit: "Impossible de continuer",
      err_navegador: "Ce navigateur ne permet pas de pointer. Mettez le téléphone à jour ou utilisez Safari (iPhone) ou Chrome (Android).",
      err_guardar: "Impossible d'enregistrer la clé sur ce téléphone. Si vous êtes en navigation privée, quittez-la et réessayez.",
      pie: "WolFloW Management Software",
      sub_inicio: "POINTER · MON PLANNING",
      sub_horario: "MON PLANNING",
      modo_fichar: "POINTER",
      modo_horario: "MON PLANNING",
      fic_horario: "Voulez-vous aussi voir votre planning ici ? Activez-le d'abord au club : MON CASIER › MON TÉLÉPHONE.",
      btn_horario: "VOIR MON PLANNING",
      pin_hola: "Bonjour {n}",
      pin_hola_sin: "Mon planning",
      pin_txt: "Saisissez votre PIN personnel, celui de MON CASIER.",
      pin_ok: "ENTRER",
      pin_olvido: "Vous l'avez oublié ? Le manager l'efface au club et vous en créez un autre dans MON CASIER.",
      pin_mal: "PIN incorrect. Il vous reste {q} essais.",
      pin_mal1: "PIN incorrect. Il vous reste 1 essai.",
      pin_bloqueado: "Bloqué après 5 PIN incorrects. Débloquez-le au club : MON CASIER › MON TÉLÉPHONE.",
      hor_otro_movil: "Cet accès a déjà été utilisé sur un autre téléphone. Associez de nouveau le vôtre au club : MON CASIER › MON TÉLÉPHONE.",
      hor_no_activo: "Votre planning n'est pas activé dans l'app. Activez-le au club : MON CASIER › MON TÉLÉPHONE.",
      hor_sin_red: "Pas de connexion. Vérifiez que le téléphone a internet et réessayez.",
      hor_sin_red_corto: "Pas de connexion : vous voyez le dernier planning chargé.",
      hor_fallo: "Impossible d'ouvrir votre planning. Réessayez.",
      hor_al_dia: "Voici le dernier planning envoyé par le club, {f}. Un changement met quelques minutes à arriver.",
      hor_refrescar: "ACTUALISER",
      hor_semana: "Semaine",
      hor_mes: "Mois",
      hor_cerrar: "FERMER MON PLANNING",
      hor_act: "Envoyé par le club {f}. Le planning du club fait foi.",
      hor_act_sin: "Pas de connexion. Dernier chargement : {f}.",
      hoy_a_las: "aujourd'hui à {h}",
      el_a_las: "le {d} à {h}",
      hoy: "Aujourd'hui",
      manana: "Demain",
      prox_tit: "VOTRE PROCHAIN SERVICE",
      prox_ahora: "VOTRE SERVICE EN COURS",
      prox_nada: "Aucun autre service publié.",
      sem_tit: "Du {a} au {b}",
      mes_toca: "Touchez un jour pour le voir.",
      d_libre: "Repos", d_vac: "Congés", d_aus: "Absence", d_fest: "Férié", d_ap: "Congé personnel",
      d_pend: "Non publié", d_nada: "—", d_festivo_t: "férié",
      c_vac: "cong.", c_aus: "abs.", c_fest: "férié", c_ap: "c. p.",
      n_turnos: "services", n_libres: "repos", n_otros: "fériés et congés",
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
  var VISTAS = ["v-inicio", "v-escanear", "v-codigo", "v-ficha", "v-pin", "v-horario", "v-error"];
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
    abierto = null;
    pintarModos("");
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
          return vincular(v.secreto, v.nombre, v.club, v.modos);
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
      return vincular(sec, $("nombre").value, "", "FH");      // con el código no se sabe: los dos, y el horario lo ajusta
    });
  });

  // ── Vincular: la clave se guarda NO EXTRAÍBLE y el secreto en claro se borra de la memoria ──
  var movil = null;
  function vincular(secreto, nombre, club, modos) {
    var id;
    return W.idMovil(secreto).then(function (x) {
      id = x;
      return W.importarClave(secreto);
    }).then(function (clave) {
      secreto.fill(0);
      return guardar("movil", { v: 1, clave: clave, id: id, nombre: String(nombre || "").trim().slice(0, 60),
                                club: String(club || "").trim().slice(0, 60), desde: new Date().toISOString(),
                                modos: modos || "F" });
    }).then(function () {
      return leer("movil");
    }).then(function (reg) {
      if (!reg || !reg.clave || reg.id !== id || reg.clave.extractable) throw new Error("NO_GUARDA");
      try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) { /* opcional */ }
      $("codigo").value = "";
      $("nombre").value = "";
      movil = reg;
      // Recién vinculado para ver su horario: directo a su PIN (así el PC del club ve al momento que es su móvil).
      if (tiene("H")) abrirPin(); else abrirFicha();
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
    $("fic-horario").hidden = tiene("H");
    pintarModos("F");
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
    if (document.visibilityState !== "visible") { oculto = Date.now(); }
    else if (abierto && !$("v-horario").hidden) {        // MI HORARIO se cierra solo a los 2 min de dejar la app
      if (oculto && Date.now() - oculto > CERRAR_MS) abrirPin();
      else if (Date.now() - abierto.ts > REFRESCO_MS) refrescar(false);
      else pintarHorario();
    }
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


  // ── MI HORARIO (v9.636): su PIN, el horario cerrado que deja el club en la nube y lo último que se cargó ──
  var H = window.WFHM;
  var SERVICIO = "https://wolflow-horarios.wolflow-inspeccion.workers.dev";
  if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) {
    try { SERVICIO = localStorage.getItem("wfhm_servicio") || SERVICIO; } catch (e) { /* pruebas en local */ }
  }
  var PIN_MIN = 4, PIN_MAX = 8, DIAS_SIN_RED = 7, CERRAR_MS = 2 * 60 * 1000, REFRESCO_MS = 10 * 60 * 1000;
  var pin = "", comprobando = false, abierto = null, oculto = 0, vista = "sem", ancla = null, diaSel = null, modoActual = "";

  function tiene(m) { return String((movil && movil.modos) || "F").indexOf(m) >= 0; }
  function ponerModos(m) {
    if (!movil || !m || movil.modos === m) return Promise.resolve();
    movil.modos = m;
    return guardar("movil", movil).catch(function () {});
  }
  function pintarModos(actual) {
    var dos = movil && tiene("F") && tiene("H");
    $("barra-modos").hidden = !dos;
    $("modo-f").setAttribute("aria-current", actual === "F" ? "true" : "false");
    $("modo-h").setAttribute("aria-current", actual === "H" ? "true" : "false");
    modoActual = actual;
    $("marca-sub").textContent = t(actual === "H" ? "sub_horario" : actual === "F" ? "sub" : "sub_inicio");
  }
  function tipoMovil() {
    var ua = navigator.userAgent;
    if (/iPad/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)) return "iPad";
    if (/iPhone|iPod/.test(ua)) return "iPhone";
    return esAndroid() ? "Android" : "";
  }
  function fechaHora(ms) {
    var d = new Date(ms), hoy = new Date();
    var hora = d.toLocaleTimeString(t("locale"), { hour: "2-digit", minute: "2-digit" });
    if (H.iso(d) === H.iso(hoy)) return t("hoy_a_las").replace("{h}", hora);
    return t("el_a_las").replace("{d}", d.toLocaleDateString(t("locale"), { day: "numeric", month: "long" })).replace("{h}", hora);
  }
  function quedan(n) { return +n === 1 ? t("pin_mal1") : t("pin_mal").replace("{q}", n); }
  function diaLargo(f, mes) {                // «domingo 20 de diciembre» / «dimanche 20 décembre»
    var o = { weekday: "long", day: "numeric" };
    if (mes) o.month = "long";
    return f.toLocaleDateString(t("locale"), o).replace(",", "");
  }
  function may(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  // El PIN
  function pintarPin() {
    var h = "", n = Math.max(PIN_MIN, pin.length);
    for (var i = 0; i < n; i++) h += i < pin.length ? "<i></i>" : '<i class="no"></i>';
    $("pin-puntos").innerHTML = h;
    $("pin-ok").disabled = comprobando || pin.length < PIN_MIN;
  }
  function abrirPin(msg) {
    pararFicha();
    pin = "";
    comprobando = false;
    abierto = null;
    $("pin-hola").textContent = movil.nombre ? t("pin_hola").replace("{n}", movil.nombre.split(" ")[0]) : t("pin_hola_sin");
    $("pin-error").textContent = msg || "";
    $("pin-ayuda").hidden = tiene("F");
    pintarPin();
    pintarModos("H");
    mostrar("v-pin");
  }
  function tecla(n) {
    if (comprobando) return;
    if (n === "ok") { comprobarPin(); return; }
    if (n === "x") pin = pin.slice(0, -1);
    else if (pin.length < PIN_MAX) pin += n;
    $("pin-error").textContent = "";
    pintarPin();
  }
  function pedirHorario(der) {
    var ctl = window.AbortController ? new AbortController() : null;
    var fin = setTimeout(function () { if (ctl) ctl.abort(); }, 12000);
    return fetch(SERVICIO + "/v1/horario", {
      method: "POST", headers: { "Content-Type": "application/json" }, cache: "no-store", credentials: "omit",
      referrerPolicy: "no-referrer", signal: ctl ? ctl.signal : undefined,
      body: JSON.stringify({ id: der.id, auth: der.prueba, disp: movil.disp, tipo: tipoMovil() })
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (d) { return { ok: r.ok && d.ok, status: r.status, d: d }; });
    }, function () { return { red: true }; }).then(function (r) { clearTimeout(fin); return r; });
  }
  function conDisp() {                       // un número al azar de ESTE móvil: el buzón es del primero que entra
    if (movil.disp) return Promise.resolve();
    var b = new Uint8Array(18);
    window.crypto.getRandomValues(b);
    movil.disp = H.b64u(b);
    return guardar("movil", movil);
  }
  function sinCopia() { if (movil) { delete movil.hor; delete movil.mal; } return guardar("movil", movil).catch(function () {}); }

  /* → {p, act, visto, red} o {error, txt}. Con red manda el servicio (cuenta los fallos); sin red, lo último cargado. */
  function traer(der) {
    return pedirHorario(der).then(function (r) {
      var cod = r.d && r.d.error;
      if (r.ok) {
        return H.abrir(r.d.datos, der.llave, der.id).then(function (p) {
          movil.hor = { datos: r.d.datos, act: r.d.act, visto: r.d.visto, ts: Date.now() };
          delete movil.mal;
          movil.modos = (p.f ? "F" : "") + "H";
          if (p.n) movil.nombre = movil.nombre || p.n;
          if (p.c) movil.club = movil.club || p.c;
          return guardar("movil", movil).catch(function () {}).then(function () {
            return { p: p, act: r.d.act, visto: r.d.visto, red: true };
          });
        });
      }
      if (cod === "PIN") return { error: cod, txt: quedan(r.d.quedan) };
      if (cod === "BLOQUEADO") return sinCopia().then(function () { return { error: cod, txt: t("pin_bloqueado") }; });
      if (cod === "OTRO_MOVIL") return sinCopia().then(function () { return { error: cod, txt: t("hor_otro_movil") }; });
      if (cod === "NO_ACTIVO") return sinCopia().then(function () { return { error: cod, txt: t("hor_no_activo") }; });
      return sinRed(der);
    });
  }
  function sinRed(der) {
    var c = movil.hor;
    if (!c || Date.now() - c.ts > DIAS_SIN_RED * 86400000) return { error: "RED", txt: t("hor_sin_red") };
    return H.abrir(c.datos, der.llave, der.id).then(function (p) {
      delete movil.mal;
      return { p: p, act: c.act, visto: c.visto, ts: c.ts, red: false };
    }, function () {
      movil.mal = (movil.mal || 0) + 1;                // sin red no hay quien cuente los fallos: al quinto, fuera la copia
      if (movil.mal >= 5) return sinCopia().then(function () { return { error: "RED", txt: t("hor_sin_red") }; });
      return guardar("movil", movil).catch(function () {}).then(function () {
        return { error: "PIN", txt: quedan(5 - movil.mal) };
      });
    });
  }
  function comprobarPin() {
    if (comprobando || pin.length < PIN_MIN) return;
    comprobando = true;
    $("pin-error").textContent = "";
    $("pin-ok").textContent = "…";
    pintarPin();
    var der;
    conDisp().then(function () { return H.derivar(movil.clave, pin); }).then(function (x) { der = x; return traer(der); })
      .then(function (r) {
        if (r.error) { pin = ""; $("pin-error").textContent = r.txt; return; }
        abierto = { der: der, r: r, ts: Date.now() };
        pin = "";
        vista = "sem";
        ancla = H.lunes(new Date());
        diaSel = null;
        pintarHorario();
      }).catch(function () { pin = ""; $("pin-error").textContent = t("hor_fallo"); })
      .then(function () { comprobando = false; $("pin-ok").textContent = t("pin_ok"); pintarPin(); });
  }
  function refrescar(avisar) {
    if (!abierto || abierto.ocupado) return;
    var esta = abierto;
    esta.ocupado = true;
    traer(esta.der).then(function (r) {
      esta.ocupado = false;
      if (abierto !== esta) return;
      if (r.error) { abrirPin(r.txt); return; }
      esta.r = r;
      esta.ts = Date.now();
      if (!$("v-horario").hidden) pintarHorario();
      if (avisar) aviso(r.red ? t("hor_al_dia").replace("{f}", fechaHora(r.visto)) : t("hor_sin_red_corto"));
    }).catch(function () { esta.ocupado = false; });
  }

  // El horario
  var CLASES = { T: "", W: "c-W", L: "c-L", V: "c-V", A: "c-A", F: "c-F", AP: "c-AP", P: "c-P" };
  function clase(x) { return x.t === "T" && H.deTarde(x) ? "c-tar" : (CLASES[x.t] !== undefined ? CLASES[x.t] : "c-x"); }
  function textoDia(x) {
    if (x.tramos.length) return H.horas(x) + (x.t === "W" ? " (" + t("d_festivo_t") + ")" : "");
    return t({ L: "d_libre", V: "d_vac", A: "d_aus", F: "d_fest", AP: "d_ap", P: "d_pend" }[x.t] || "d_nada");
  }
  function nodo(tag, cl, txt) {
    var e = document.createElement(tag);
    if (cl) e.className = cl;
    if (txt !== undefined) e.textContent = txt;
    return e;
  }
  function pintarProximo(p) {
    var caja = $("hor-prox"), pr = H.proximo(p, new Date());
    caja.textContent = "";
    caja.className = "prox" + (pr ? "" : " sin");
    if (!pr) { caja.appendChild(nodo("span", "", t("prox_nada"))); return; }
    caja.appendChild(nodo("small", "", t(pr.ahora ? "prox_ahora" : "prox_tit")));
    caja.appendChild(nodo("b", pr.x.tramos.length > 1 ? "largo" : "", H.horas(pr.x)));
    var hoy = new Date(), d = H.iso(pr.fecha), largo = diaLargo(pr.fecha, true);
    caja.appendChild(nodo("span", "", d === H.iso(hoy) ? t("hoy") + ", " + largo
      : d === H.iso(H.mas(hoy, 1)) ? t("manana") + ", " + largo : may(largo)));
  }
  function limites(p) {
    var d0 = H.aFecha(p.d0);
    return { ini: d0, fin: H.mas(d0, p.d.length - 1) };
  }
  function pintarSemana(p) {
    var caja = $("hor-sem"), hoy = H.iso(new Date()), lim = limites(p), fin = H.mas(ancla, 6);
    caja.textContent = "";
    for (var i = 0; i < 7; i++) {
      var f = H.mas(ancla, i), x = H.delDia(p, f), fila = nodo("div", "dia" + (H.iso(f) === hoy ? " hoy" : ""));
      fila.appendChild(nodo("span", "", f.toLocaleDateString(t("locale"), { weekday: "short" }).replace(".", "").toUpperCase() + " " + f.getDate()));
      fila.appendChild(nodo("span", "t " + clase(x), textoDia(x)));
      caja.appendChild(fila);
    }
    var m = { day: "numeric", month: "short" };
    $("hor-titulo").textContent = t("sem_tit").replace("{a}", ancla.toLocaleDateString(t("locale"), m)).replace("{b}", fin.toLocaleDateString(t("locale"), m));
    $("hor-menos").disabled = H.mas(ancla, -1) < lim.ini;
    $("hor-mas").disabled = H.mas(ancla, 7) > lim.fin;
  }
  function pintarMes(p) {
    var rej = $("hor-rejilla"), y = ancla.getFullYear(), m = ancla.getMonth(), hoy = H.iso(new Date()), lim = limites(p);
    var n = new Date(y, m + 1, 0).getDate(), hueco = (new Date(y, m, 1).getDay() + 6) % 7, cu = { t: 0, l: 0, f: 0 };
    rej.textContent = "";
    for (var k = 0; k < 7; k++) {
      rej.appendChild(nodo("em", "", new Date(2024, 0, 1 + k, 12).toLocaleDateString(t("locale"), { weekday: "narrow" })));
    }
    for (k = 0; k < hueco; k++) rej.appendChild(nodo("span"));
    for (var i = 1; i <= n; i++) {
      (function (f) {
        var x = H.delDia(p, f), id = H.iso(f);
        if (x.tramos.length) cu.t++; else if (x.t === "L") cu.l++; else if (x.t === "F" || x.t === "V" || x.t === "AP") cu.f++;
        var b = nodo("button", clase(x) + (id === hoy ? " hoy" : "") + (id === diaSel ? " sel" : ""));
        b.type = "button";
        b.appendChild(nodo("b", "", String(f.getDate())));
        if (x.tramos.length) {                 // turno partido: cada tramo con su entrada y su salida (v1.1.2)
          x.tramos.forEach(function (tr) {
            var s = nodo("span", "tr", H.hhmm(tr[0]));
            s.appendChild(document.createElement("br"));
            s.appendChild(document.createTextNode(H.hhmm(tr[1])));
            b.appendChild(s);
          });
        } else b.appendChild(document.createTextNode({ L: "–", V: t("c_vac"), A: t("c_aus"), F: t("c_fest"), AP: t("c_ap"), P: "?" }[x.t] || ""));
        b.setAttribute("aria-label", diaLargo(f) + ": " + textoDia(x));
        b.addEventListener("click", function () { diaSel = id; pintarMes(p); });
        if (id === diaSel) $("hor-detalle").textContent = may(diaLargo(f)) + ": " + textoDia(x);
        rej.appendChild(b);
      })(new Date(y, m, i, 12));
    }
    if (!diaSel || diaSel.slice(0, 7) !== H.iso(new Date(y, m, 1, 12)).slice(0, 7)) $("hor-detalle").textContent = t("mes_toca");
    $("hor-titulo").textContent = may(new Date(y, m, 1, 12).toLocaleDateString(t("locale"), { month: "long", year: "numeric" }));
    var cta = $("hor-cuenta");
    cta.textContent = "";
    [[cu.t, "n_turnos"], [cu.l, "n_libres"], [cu.f, "n_otros"]].forEach(function (z) {
      var d = nodo("div");
      d.appendChild(nodo("b", "", String(z[0])));
      d.appendChild(nodo("span", "", t(z[1])));
      cta.appendChild(d);
    });
    $("hor-menos").disabled = new Date(y, m, 1, 12) <= new Date(Math.max(lim.ini, new Date(new Date().getFullYear(), new Date().getMonth(), 1, 12)));
    $("hor-mas").disabled = new Date(y, m + 1, 1, 12) > lim.fin;
  }
  function pintarHorario() {
    if (!abierto) return;
    var r = abierto.r, p = r.p;
    $("hor-nombre").textContent = movil.nombre || p.n || "";   // el del QR lleva las iniciales (v9.645)
    $("hor-club").textContent = p.c || movil.club || "";
    pintarProximo(p);
    $("hor-t-sem").setAttribute("aria-selected", vista === "sem" ? "true" : "false");
    $("hor-t-mes").setAttribute("aria-selected", vista === "mes" ? "true" : "false");
    $("hor-sem").hidden = vista !== "sem";
    $("hor-mes").hidden = vista !== "mes";
    if (vista === "sem") pintarSemana(p); else pintarMes(p);
    var a = $("hor-act"), viejo = !r.red || Date.now() - r.visto > 2 * 86400000;
    a.className = "act" + (viejo ? " ojo" : "");
    a.textContent = r.red ? t("hor_act").replace("{f}", fechaHora(r.visto)) : t("hor_act_sin").replace("{f}", fechaHora(r.ts));
    pintarModos("H");
    if ($("v-horario").hidden) mostrar("v-horario");
  }
  function moverHorario(n) {
    if (!abierto) return;
    if (vista === "sem") ancla = H.mas(ancla, 7 * n);
    else { ancla = new Date(ancla.getFullYear(), ancla.getMonth() + n, 1, 12); diaSel = null; }
    pintarHorario();
  }
  function verVista(v) {
    if (!abierto || v === vista) return;
    vista = v;
    ancla = v === "sem" ? H.lunes(new Date()) : new Date(new Date().getFullYear(), new Date().getMonth(), 1, 12);
    diaSel = null;
    pintarHorario();
  }
  function cerrarHorario() {
    abierto = null;
    if (tiene("F")) abrirFicha(); else abrirPin();
  }
  function abrirApp() {                      // al arrancar: FICHAR al momento si puede fichar; si no, su horario
    if (tiene("F")) abrirFicha(); else abrirPin();
  }

  // ── Botones ──
  $("btn-idioma").addEventListener("click", function () {
    idioma = idioma === "es" ? "fr" : "es";
    try { localStorage.setItem("wfcl_idioma", idioma); } catch (e) { /* solo esta vez */ }
    aplicarTextos();
    pintarModos(modoActual);
    if (!$("v-ficha").hidden) tic();
    if (!$("v-pin").hidden) abrirPin();
    if (!$("v-horario").hidden) pintarHorario();
  });
  $("btn-escanear").addEventListener("click", empezarEscaneo);
  $("btn-teclear").addEventListener("click", abrirCodigo);
  $("esc-teclear").addEventListener("click", abrirCodigo);
  $("esc-cancelar").addEventListener("click", function () { pararCamara(); abrirInicio(); });
  $("cod-cancelar").addEventListener("click", abrirInicio);
  $("btn-desvincular").addEventListener("click", desvincular);
  $("btn-desvincular2").addEventListener("click", desvincular);
  $("btn-horario").addEventListener("click", function () { abrirPin(); });
  $("modo-f").addEventListener("click", function () { if ($("v-ficha").hidden) { abierto = null; abrirFicha(); } });
  $("modo-h").addEventListener("click", function () { if ($("v-pin").hidden && $("v-horario").hidden) abrirPin(); });
  $("teclas").addEventListener("click", function (e) {
    var b = e.target.closest ? e.target.closest("button[data-n]") : e.target;
    if (b && b.getAttribute("data-n")) tecla(b.getAttribute("data-n"));
  });
  document.addEventListener("keydown", function (e) {
    if ($("v-pin").hidden) return;
    if (/^[0-9]$/.test(e.key)) tecla(e.key);
    else if (e.key === "Backspace") tecla("x");
    else if (e.key === "Enter" && e.target.tagName !== "BUTTON") tecla("ok");
  });
  $("hor-refrescar").addEventListener("click", function () { refrescar(true); });
  $("hor-t-sem").addEventListener("click", function () { verVista("sem"); });
  $("hor-t-mes").addEventListener("click", function () { verVista("mes"); });
  $("hor-menos").addEventListener("click", function () { moverHorario(-1); });
  $("hor-mas").addEventListener("click", function () { moverHorario(1); });
  $("hor-cerrar").addEventListener("click", cerrarHorario);
  $("btn-instalar").addEventListener("click", function () {
    if (!promptInstalar) return;
    promptInstalar.prompt();
    promptInstalar = null;
    $("btn-instalar").hidden = true;
  });

  // ── Arranque ──
  function arrancar() {
    aplicarTextos();
    if (!W || !H || !window.crypto || !window.crypto.subtle || !window.indexedDB || !window.qrcode) {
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
      if (reg && reg.clave && reg.id) { movil = reg; abrirApp(); } else abrirInicio();
    }).catch(function () { abrirInicio(); });
  }
  arrancar();
})();
