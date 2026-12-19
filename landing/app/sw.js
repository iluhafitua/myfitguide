// Офлайн-режим: файлы приложения кешируются, при сети тихо обновляются (stale-while-revalidate)
const V = "fg-v5";
const FONTS = ["ptsans-400-cyrillic", "ptsans-400-latin", "ptsans-400-latin-ext", "ptsans-700-cyrillic", "ptsans-700-latin", "ptsans-700-latin-ext", "unbounded-800-cyrillic", "unbounded-800-latin", "unbounded-800-latin-ext"];
const PRE = ["./", "app.js", "lib.json", "foods.json", "manifest.webmanifest", "icons/icon-192.png", ...FONTS.map((f) => `../fonts/${f}.woff2`)];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(V).then((c) => c.addAll(PRE))); self.skipWaiting(); });
self.addEventListener("activate", (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== V).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin || u.pathname.startsWith("/.netlify/")) return;
  e.respondWith(caches.open(V).then(async (c) => {
    const hit = await c.match(e.request, { ignoreSearch: true });
    const net = fetch(e.request).then((r) => { if (r.ok) c.put(e.request, r.clone()); return r; }).catch(() => hit);
    return hit || net;
  }));
});
