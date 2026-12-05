/* WolFloW · CONTROL LABORAL · página de la Inspección — interfaz (ES / FR). El cifrado está en nucleo.js.
 * Todo lo que viene de los datos se pinta con textContent (nunca como HTML). */
(function () {
  "use strict";
  const W = window.WFINSP;

  const TXT = {
    es: {
      sub: "REGISTRO DE JORNADA",
      titulo: "Acceso para la Inspección de Trabajo",
      intro: "Escriba el código de acceso que le ha enviado la empresa. El registro se descifra en este navegador: el servidor solo guarda datos cifrados.",
      codigo: "Código de acceso",
      entrar: "Entrar",
      entrando: "Abriendo…",
      nota_llave: "¿Es usted de la empresa? También puede entrar con la llave de recuperación del club.",
      salir: "Salir",
      mes: "Mes",
      imprimir: "Imprimir o guardar en PDF",
      csv_mes: "CSV de este mes",
      csv_todo: "CSV de todos los meses",
      pie: "Cada acceso queda registrado (fecha, IP y país) y la empresa lo ve. Los datos se descifran en este navegador.",
      err_MAL: "Revise el código: falta alguna letra o hay alguna mal escrita.",
      err_NO_VALIDO: "Ese código no es válido o la empresa lo ha retirado.",
      err_CADUCADO: "Ese código ha caducado. Pida uno nuevo a la empresa.",
      err_RED: "No se pudo conectar. Compruebe la conexión y vuelva a intentarlo.",
      err_SIN_DATOS: "No hay datos de ese mes.",
      err_DESCIFRAR: "No se pudieron descifrar los datos.",
      err_OTRO: "No se pudo abrir el registro ({codigo}).",
      acceso_para: "Acceso para: {quien} · válido hasta el {fecha}",
      acceso_llave: "Acceso con la llave de recuperación del club",
      actualizada: "Última actualización de la copia: {fecha}",
      congelada: "Copia congelada: la empresa ya no actualiza esta copia. Última actualización: {fecha}.",
      sin_meses: "Todavía no hay ningún mes en esta copia.",
      cargando: "Descifrando…",
      resumen: "Resumen del mes",
      trabajador: "Trabajador", dni: "DNI", dias_trab: "Días trabajados", horas: "Horas",
      fecha: "Fecha", dia: "Día", entrada: "Entrada", salida: "Salida", como: "Cómo", obs: "Lugar y observaciones",
      total: "TOTAL",
      sub_persona: "{mes} · {n} días trabajados · Total: {h} h",
      sub_persona_1: "{mes} · 1 día trabajado · Total: {h} h",
      MOVIL: "Móvil", PIN: "PIN", MANUAL: "Manual", CORRECCION: "Corrección",
      ENTRADA: "Entrada", SALIDA: "Salida",
      falta_e: "Falta la entrada", falta_s: "Falta la salida",
      por: "por {quien}", apuntado: "apuntado el {fecha}",
      de_copia: "recuperado de la copia en la nube",
      anulaciones: "Anulaciones del mes",
      anul_nota: "Los fichajes anulados no se borran: siguen en el registro y no cuentan para las horas.",
      fichaje_anulado: "Fichaje anulado", motivo: "Motivo", anulado_por: "Anulado por", cuando: "Cuándo",
      sin_fichajes: "No hay fichajes en este mes.",
      cadena_ok: "Registro inalterable: cada apunte lleva la huella del anterior; al generar esta copia la cadena estaba entera.",
      cadena_mal: "¡ATENCIÓN! Al generar esta copia la cadena de huellas NO estaba entera: el registro se ha tocado por fuera.",
      cadena_nd: "No se pudo comprobar la cadena de huellas.",
      generado: "Copia generada el {fecha}.",
      legal_ES: "Registro diario de jornada (art. 34.9 del Estatuto de los Trabajadores). Se conserva 4 años.",
      legal_FR: "Registro diario de jornada. Se conserva 4 años.",
      id_fiscal_ES: "CIF", id_fiscal_FR: "SIRET",
      dias: ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"],
      meses: ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre",
              "Noviembre", "Diciembre"],
      csv_nombre: "Registro_jornada",
    },
    fr: {
      sub: "REGISTRE DU TEMPS DE TRAVAIL",
      titulo: "Accès pour l'Inspection du travail",
      intro: "Saisissez le code d'accès que l'entreprise vous a envoyé. Le registre est déchiffré dans ce navigateur : le serveur ne conserve que des données chiffrées.",
      codigo: "Code d'accès",
      entrar: "Entrer",
      entrando: "Ouverture…",
      nota_llave: "Vous êtes de l'entreprise ? Vous pouvez aussi entrer avec la clé de récupération du club.",
      salir: "Quitter",
      mes: "Mois",
      imprimir: "Imprimer ou enregistrer en PDF",
      csv_mes: "CSV de ce mois",
      csv_todo: "CSV de tous les mois",
      pie: "Chaque accès est enregistré (date, IP et pays) et l'entreprise le voit. Les données sont déchiffrées dans ce navigateur.",
      err_MAL: "Vérifiez le code : il manque une lettre ou une lettre est mal saisie.",
      err_NO_VALIDO: "Ce code n'est pas valide ou l'entreprise l'a retiré.",
      err_CADUCADO: "Ce code a expiré. Demandez-en un nouveau à l'entreprise.",
      err_RED: "Connexion impossible. Vérifiez la connexion et réessayez.",
      err_SIN_DATOS: "Aucune donnée pour ce mois.",
      err_DESCIFRAR: "Impossible de déchiffrer les données.",
      err_OTRO: "Impossible d'ouvrir le registre ({codigo}).",
      acceso_para: "Accès pour : {quien} · valable jusqu'au {fecha}",
      acceso_llave: "Accès avec la clé de récupération du club",
      actualizada: "Dernière mise à jour de la copie : {fecha}",
      congelada: "Copie figée : l'entreprise ne met plus à jour cette copie. Dernière mise à jour : {fecha}.",
      sin_meses: "Cette copie ne contient encore aucun mois.",
      cargando: "Déchiffrement…",
      resumen: "Récapitulatif du mois",
      trabajador: "Salarié", dni: "N° d'identité", dias_trab: "Jours travaillés", horas: "Heures",
      fecha: "Date", dia: "Jour", entrada: "Arrivée", salida: "Départ", como: "Comment", obs: "Lieu et observations",
      total: "TOTAL",
      sub_persona: "{mes} · {n} jours travaillés · Total : {h} h",
      sub_persona_1: "{mes} · 1 jour travaillé · Total : {h} h",
      MOVIL: "Mobile", PIN: "PIN", MANUAL: "Manuel", CORRECCION: "Correction",
      ENTRADA: "Arrivée", SALIDA: "Départ",
      falta_e: "Arrivée manquante", falta_s: "Départ manquant",
      por: "par {quien}", apuntado: "saisi le {fecha}",
      de_copia: "récupéré depuis la copie en ligne",
      anulaciones: "Annulations du mois",
      anul_nota: "Les pointages annulés ne sont pas effacés : ils restent dans le registre et ne comptent pas dans les heures.",
      fichaje_anulado: "Pointage annulé", motivo: "Motif", anulado_por: "Annulé par", cuando: "Quand",
      sin_fichajes: "Aucun pointage ce mois-ci.",
      cadena_ok: "Registre inaltérable : chaque enregistrement porte l'empreinte du précédent ; lors de la création de cette copie, la chaîne était intacte.",
      cadena_mal: "ATTENTION ! Lors de la création de cette copie, la chaîne d'empreintes N'ÉTAIT PAS intacte : le registre a été modifié de l'extérieur.",
      cadena_nd: "Impossible de vérifier la chaîne d'empreintes.",
      generado: "Copie générée le {fecha}.",
      legal_ES: "Registre quotidien du temps de travail (art. 34.9 du Statut des travailleurs espagnol). Conservé 4 ans.",
      legal_FR: "Registre quotidien du temps de travail. Conservé 4 ans.",
      id_fiscal_ES: "CIF", id_fiscal_FR: "SIRET",
      dias: ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi", "Dimanche"],
      meses: ["Janvier", "Février", "Mars", "Avril", "Mai", "Juin", "Juillet", "Août", "Septembre", "Octobre",
              "Novembre", "Décembre"],
      csv_nombre: "Registre_temps_travail",
    },
  };

  let idioma = "es";
  try {
    idioma = localStorage.getItem("wfinsp_idioma") || "";
  } catch (e) {
    idioma = "";
  }
  if (idioma !== "es" && idioma !== "fr") {
    idioma = String(navigator.language || "es").toLowerCase().startsWith("fr") ? "fr" : "es";
  }
  const t = (k, vars) => {
    let s = (TXT[idioma] && TXT[idioma][k]) ?? TXT.es[k] ?? k;
    if (vars && typeof s === "string") for (const [a, b] of Object.entries(vars)) s = s.split("{" + a + "}").join(b);
    return s;
  };

  const $ = (id) => document.getElementById(id);
  const estado = { codigo: null, prueba: "", llave: null, abierto: null, ficha: {}, mesActual: "", paquete: null };

  function el(tag, attrs, ...hijos) {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (k === "class") e.className = v;
      else e.setAttribute(k, v);
    }
    for (const h of hijos.flat()) if (h !== null && h !== undefined) e.append(h instanceof Node ? h : String(h));
    return e;
  }

  // ── Fechas y horas (hora de España / Francia, como en el club) ──
  const ZONA = "Europe/Madrid";
  function partes(ms) {
    const f = new Intl.DateTimeFormat("en-GB", { timeZone: ZONA, year: "numeric", month: "2-digit", day: "2-digit",
                                                 hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
    const p = {};
    for (const x of f.formatToParts(new Date(ms))) p[x.type] = x.value;
    return p;
  }
  const fechaHora = (ms) => { const p = partes(ms); return `${p.day}/${p.month}/${p.year} ${p.hour}:${p.minute}`; };
  const soloFecha = (ms) => { const p = partes(ms); return `${p.day}/${p.month}/${p.year}`; };
  const hora = (a) => { if (!a) return "—"; const p = partes(a.ts * 1000); return `${p.hour}:${p.minute}`; };
  const hm = (h) => { const m = Math.round((Number(h) || 0) * 60); return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`; };
  const fechaIso = (iso) => { const [a, m, d] = iso.split("-"); return `${d}/${m}/${a}`; };
  const diaSemana = (iso) => { const d = new Date(iso + "T12:00:00Z").getUTCDay(); return t("dias")[(d + 6) % 7]; };
  const nombreMes = (mes) => { const [a, m] = mes.split("-"); return `${t("meses")[Number(m) - 1]} ${a}`; };

  function como(f) {
    const o = [];
    for (const a of [f.e, f.s]) if (a && !o.includes(t(a.o))) o.push(t(a.o));
    return o.join(" / ");
  }

  function detalle(a) {
    const partes_ = [];
    for (const k of ["lugar", "nota", "motivo"]) if (a[k]) partes_.push(String(a[k]));
    if (a.o === "MANUAL" || a.o === "CORRECCION") {
      if (a.por_nombre) partes_.push(t("por", { quien: a.por_nombre }));
      if (a.registrado && Math.abs(Number(a.registrado) - Number(a.ts)) > 3600) {
        partes_.push(t("apuntado", { fecha: fechaHora(a.registrado * 1000) }));
      }
    }
    return partes_.join(" · ");
  }

  function obs(f) {
    const p = [];
    for (const a of [f.e, f.s]) {
      if (a) {
        const d = detalle(a);
        if (d && !p.includes(d)) p.push(d);
      }
    }
    if (!f.e) p.unshift(t("falta_e"));
    else if (!f.s) p.unshift(t("falta_s"));
    if (f.copia) p.push(t("de_copia"));
    return p.join(" · ");
  }

  // ── Textos de la página ──
  function pintarTextos() {
    document.documentElement.lang = idioma;
    for (const n of document.querySelectorAll("[data-t]")) n.textContent = t(n.dataset.t);
    $("btn-idioma").textContent = idioma === "es" ? "FR" : "ES";
    document.title = t("sub").charAt(0) + t("sub").slice(1).toLowerCase() + " · " +
      (idioma === "es" ? "Inspección" : "Inspection");
    if (estado.abierto) {
      pintarCabecera();
      pintarMeses();
      if (estado.paquete) pintarInforme(estado.paquete);
    }
  }

  $("btn-idioma").addEventListener("click", () => {
    idioma = idioma === "es" ? "fr" : "es";
    try { localStorage.setItem("wfinsp_idioma", idioma); } catch (e) { /* sin almacenamiento */ }
    pintarTextos();
  });

  // ── Entrar ──
  function mensaje(id, txt, ok) {
    const m = $(id);
    m.textContent = txt || "";
    m.classList.toggle("ok", !!ok);
  }

  function textoError(e) {
    const c = e && e.codigo ? e.codigo : "DESCIFRAR";
    return TXT.es["err_" + c] ? t("err_" + c) : t("err_OTRO", { codigo: c });
  }

  async function entrar(txt) {
    mensaje("msg-entrar", "");
    const cod = await W.leerCodigo(txt);
    if (!cod) {
      mensaje("msg-entrar", t("err_MAL"));
      return;
    }
    const b = $("btn-entrar");
    b.disabled = true;
    b.textContent = t("entrando");
    try {
      const pr = await W.prueba(cod);
      const d = await W.abrir(pr);
      let llave;
      try {
        llave = await W.llaveDatos(cod, d.acceso);
      } catch (e) {
        throw { codigo: "DESCIFRAR" };
      }
      estado.codigo = cod;
      estado.prueba = pr;
      estado.llave = llave;
      estado.abierto = d;
      estado.ficha = d.ficha ? await W.descifrarJSON(llave, d.ficha, W.aad.ficha(d.club)).catch(() => ({})) : {};
      estado.etiqueta = d.acceso && d.acceso.etiqueta
        ? await W.descifrarTexto(llave, d.acceso.etiqueta, W.aad.etiqueta(d.acceso.id)) : "";
      $("codigo").value = "";
      $("vista-entrar").hidden = true;
      $("vista-registro").hidden = false;
      $("btn-salir").hidden = false;
      pintarCabecera();
      pintarMeses();
      if (d.meses && d.meses.length) await verMes(d.meses[0].mes);
      else $("informe").replaceChildren(el("p", { class: "vacio" }, t("sin_meses")));
    } catch (e) {
      mensaje("msg-entrar", textoError(e));
    } finally {
      b.disabled = false;
      b.textContent = t("entrar");
    }
  }

  $("form-entrar").addEventListener("submit", (ev) => {
    ev.preventDefault();
    entrar($("codigo").value);
  });

  $("btn-salir").addEventListener("click", () => {
    Object.assign(estado, { codigo: null, prueba: "", llave: null, abierto: null, ficha: {}, mesActual: "",
                            paquete: null, etiqueta: "" });
    $("informe").replaceChildren();
    $("vista-registro").hidden = true;
    $("vista-entrar").hidden = false;
    $("btn-salir").hidden = true;
    mensaje("msg-entrar", "");
    $("codigo").focus();
  });

  // ── El registro ──
  function idFiscal() {
    return t((estado.ficha.pais || estado.abierto.pais || "ES") === "FR" ? "id_fiscal_FR" : "id_fiscal_ES");
  }

  function pintarCabecera() {
    const d = estado.abierto;
    const f = estado.ficha || {};
    $("club-nombre").textContent = f.club || d.club;
    $("club-empresa").textContent = [f.empresa, f.cif ? idFiscal() + " " + f.cif : ""].filter(Boolean).join(" · ");
    const info = [];
    if (d.modo === "inspector") {
      info.push(t("acceso_para", { quien: estado.etiqueta || "—", fecha: soloFecha(d.acceso.caduca) }));
    } else {
      info.push(t("acceso_llave"));
    }
    if (d.ultima_subida && !d.congelada) info.push(t("actualizada", { fecha: fechaHora(d.ultima_subida) }));
    $("acceso-info").textContent = info.join(" · ");
    $("aviso-congelada").hidden = !d.congelada;
    if (d.congelada) $("aviso-congelada").textContent = t("congelada", { fecha: d.ultima_subida ? fechaHora(d.ultima_subida) : "—" });
  }

  function pintarMeses() {
    const sel = $("sel-mes");
    sel.replaceChildren(...(estado.abierto.meses || []).map((m) => el("option", { value: m.mes }, nombreMes(m.mes))));
    if (estado.mesActual) sel.value = estado.mesActual;
  }

  $("sel-mes").addEventListener("change", (ev) => verMes(ev.target.value));

  async function paqueteDe(mes) {
    const d = await W.verMes(estado.prueba, mes);
    try {
      return await W.descifrarJSON(estado.llave, d.datos, W.aad.mes(estado.abierto.club, mes));
    } catch (e) {
      throw { codigo: "DESCIFRAR" };
    }
  }

  async function verMes(mes) {
    mensaje("msg-registro", t("cargando"), true);
    try {
      const p = await paqueteDe(mes);
      estado.mesActual = mes;
      estado.paquete = p;
      $("sel-mes").value = mes;
      pintarInforme(p);
      mensaje("msg-registro", "");
    } catch (e) {
      mensaje("msg-registro", textoError(e));
    }
  }

  function tabla(cabeceras, filas, clasesNum) {
    const num = new Set(clasesNum || []);
    return el("div", { class: "tabla-caja" }, el("table", {},
      el("thead", {}, el("tr", {}, cabeceras.map((c, i) => el("th", { class: num.has(i) ? "num" : "", scope: "col" }, c)))),
      el("tbody", {}, filas)));
  }

  function pintarInforme(p) {
    const caja = $("informe");
    const hijos = [];
    const personas = p.personas || [];
    if (!personas.length) hijos.push(el("p", { class: "vacio" }, t("sin_fichajes")));
    else {
      hijos.push(el("h2", {}, t("resumen") + " · " + nombreMes(p.mes)));
      hijos.push(tabla([t("trabajador"), t("dni"), t("dias_trab"), t("horas")], personas.map((x) =>
        el("tr", {}, el("td", {}, x.nombre), el("td", {}, x.dni || ""), el("td", { class: "num" }, String(x.dias)),
           el("td", { class: "num" }, hm(x.horas)))), [2, 3]));
    }
    for (const x of personas) {
      const filas = (x.filas || []).map((f) => el("tr", {},
        el("td", { class: "hora" }, fechaIso(f.fecha)), el("td", {}, diaSemana(f.fecha)),
        el("td", { class: "hora" }, hora(f.e)), el("td", { class: "hora" }, hora(f.s)),
        el("td", { class: "num" }, f.h ? hm(f.h) : "—"), el("td", {}, como(f)),
        el("td", { class: f.copia ? "copia" : "" }, obs(f))));
      filas.push(el("tr", { class: "total" }, el("td", {}, ""), el("td", {}, ""), el("td", {}, ""),
                    el("td", {}, t("total")), el("td", { class: "num" }, hm(x.horas)), el("td", {}, ""), el("td", {}, "")));
      hijos.push(el("section", { class: "persona" },
        el("h3", {}, x.nombre),
        el("p", { class: "sub" }, [x.dni ? t("dni") + ": " + x.dni : "", t(x.dias === 1 ? "sub_persona_1" : "sub_persona", {
          mes: nombreMes(p.mes), n: x.dias, h: hm(x.horas) })].filter(Boolean).join(" · ")),
        tabla([t("fecha"), t("dia"), t("entrada"), t("salida"), t("horas"), t("como"), t("obs")], filas, [4])));
    }
    if ((p.anulaciones || []).length) {
      hijos.push(el("section", { class: "persona" },
        el("h3", {}, t("anulaciones")), el("p", { class: "sub" }, t("anul_nota")),
        tabla([t("trabajador"), t("fichaje_anulado"), t("motivo"), t("anulado_por"), t("cuando")],
              p.anulaciones.map((a) => el("tr", {}, el("td", {}, a.nombre),
                el("td", {}, `${t(a.tipo)} ${soloFecha(a.ts * 1000)} ${hora(a)}`), el("td", {}, a.motivo || ""),
                el("td", {}, a.por_nombre || ""), el("td", { class: "hora" }, fechaHora(a.cuando * 1000)))))));
    }
    const ok = p.cadena_ok;
    hijos.push(el("p", { class: "integridad" + (ok === false ? " mal" : "") },
      [t((p.pais || "ES") === "FR" ? "legal_FR" : "legal_ES"), ok === true ? t("cadena_ok") : ok === false
        ? t("cadena_mal") : t("cadena_nd"), p.generado ? t("generado", { fecha: fechaHora(p.generado * 1000) }) : ""]
        .filter(Boolean).join(" ")));
    caja.replaceChildren(...hijos);
  }

  // ── Imprimir y CSV ──
  $("btn-imprimir").addEventListener("click", () => window.print());

  function csvCampo(v) {
    const s = String(v ?? "");
    return /[";\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }

  function filasCsv(p) {
    const out = [];
    for (const x of p.personas || []) {
      for (const f of x.filas || []) {
        out.push([x.nombre, x.dni || "", fechaIso(f.fecha), diaSemana(f.fecha), hora(f.e), hora(f.s),
                  (Number(f.h) || 0).toFixed(2).replace(".", ","), como(f), obs(f)]);
      }
    }
    return out;
  }

  function descargar(nombre, filas) {
    const cab = [t("trabajador"), t("dni"), t("fecha"), t("dia"), t("entrada"), t("salida"), t("horas"), t("como"),
                 t("obs")];
    const texto = "﻿" + [cab, ...filas].map((r) => r.map(csvCampo).join(";")).join("\r\n") + "\r\n";
    const url = URL.createObjectURL(new Blob([texto], { type: "text/csv;charset=utf-8" }));
    const a = el("a", { href: url, download: nombre });
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  }

  function nombreFichero(sufijo) {
    const club = String((estado.ficha && estado.ficha.club) || estado.abierto.club).replace(/[^\p{L}\p{N}-]+/gu, "_");
    return `${t("csv_nombre")}_${club}_${sufijo}.csv`;
  }

  $("btn-csv").addEventListener("click", () => {
    if (estado.paquete) descargar(nombreFichero(estado.paquete.mes), filasCsv(estado.paquete));
  });

  $("btn-csv-todo").addEventListener("click", async () => {
    const meses = (estado.abierto.meses || []).map((m) => m.mes).sort();
    const filas = [];
    try {
      for (let i = 0; i < meses.length; i++) {
        mensaje("msg-registro", `${t("cargando")} ${i + 1}/${meses.length}`, true);
        filas.push(...filasCsv(await paqueteDe(meses[i])));
      }
      mensaje("msg-registro", "");
      if (meses.length) descargar(nombreFichero(`${meses[0]}_${meses[meses.length - 1]}`), filas);
    } catch (e) {
      mensaje("msg-registro", textoError(e));
    }
  });

  // ── Arranque: el código puede venir en el enlace (detrás de #; no llega a ningún servidor) ──
  function delEnlace() {
    let c = "";
    try {
      c = decodeURIComponent(location.hash.slice(1) || "");
    } catch (e) {
      c = "";
    }
    if (!c) return false;
    history.replaceState(null, "", location.pathname + location.search);   // que no se quede a la vista
    if (estado.abierto) $("btn-salir").click();
    $("codigo").value = c;
    entrar(c);
    return true;
  }

  pintarTextos();
  window.addEventListener("hashchange", delEnlace);      // el enlace pegado en la misma pestaña
  if (!delEnlace()) $("codigo").focus();
})();
