/* MUPGLOBAL SARL – MupELEC : disponible hors connexion, mise à jour automatique quand Internet est disponible */
const CACHE = "mupglobal-elec-202701021200";
const FONTS = "mupglobal-elec-fonts";
const FILES = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.758a94be.png", "./icon-512.4eccb599.png", "./icon-maskable-192.ef4c740c.png", "./icon-maskable-512.3c9cc4e1.png", "./apple-touch-icon.a261f344.png", "./nacl-fast.min.js", "./pdf.min.js", "./pdf.worker.min.js"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting())); });
self.addEventListener("activate", (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith("mupglobal-elec-") && k !== CACHE && k !== FONTS).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET") return;
  if (u.hostname === "fonts.googleapis.com" || u.hostname === "fonts.gstatic.com") {
    e.respondWith(caches.open(FONTS).then((c) => c.match(e.request).then((m) => m || fetch(e.request).then((r) => { if (r.ok || r.type === "opaque") c.put(e.request, r.clone()); return r; }).catch(() => m))));
    return;
  }
  if (u.origin !== location.origin) return;
  if (e.request.mode === "navigate") {
    e.respondWith(fetch(e.request.url, { cache: "no-cache" }).then((r) => { if (r.redirected) return fetch(e.request); if (r.ok) { const cp = r.clone(); caches.open(CACHE).then((c) => c.put("./index.html", cp)); } return r; }).catch(() => caches.match("./index.html")));
    return;
  }
  e.respondWith(caches.match(e.request).then((m) => m || fetch(e.request).then((r) => { if (r.ok) { const cp = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, cp)); } return r; })));
});
