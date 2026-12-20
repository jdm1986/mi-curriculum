/* WolFloW · CONTROL LABORAL — service worker: la app funciona sin internet una vez instalada.
   Para publicar cambios en la mini-app: subir VERSION (el móvil descarga lo nuevo y recarga solo). */
var VERSION = "wfcl-1.1.2";
var ARCHIVOS = ["./", "index.html", "app.css", "app.js", "wfcl.js", "wfhm.js", "qrcode.js", "jsQR.js", "manifest.webmanifest",
                "logo.png", "icono-180.png", "icono-192.png", "icono-512.png"];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(ARCHIVOS); }).then(function () {
    return self.skipWaiting();
  }));
});

self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k.indexOf("wfcl-") === 0 && k !== VERSION; })
      .map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  var url = new URL(e.request.url);
  var base = new URL("./", self.registration.scope);
  if (url.origin !== base.origin || url.pathname.indexOf(base.pathname) !== 0) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(function (r) {
    return r || fetch(e.request);
  }));
});
