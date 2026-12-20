/* Offline app: the whole site is saved on the phone so it works with no internet.
   - App files (pages, scripts, styles, pictures, sounds) are saved on install and kept up to date.
   - Walk & listen audio, videos and photos are saved the first time they play, or all at once from Settings.
   - Reels are not saved offline. Online: always fetch the newest version first, so updates arrive. Offline: use the saved copy. */
const VERSION = "2026-12-21c";
const CORE = "ej-core-" + VERSION, MEDIA = "ej-media";
const isMedia = (p) => /\/(audio|media|img)\//.test(p);
const isReel = (p) => /\/studio\//.test(p); // reel voices are never saved offline (too much storage)
const strip = (u) => { const x = new URL(u); x.search = ""; return x.href; };

self.addEventListener("install", (e) => e.waitUntil((async () => {
  const list = await fetch("offline-files.json", { cache: "no-store" }).then((r) => r.json()).catch(() => ({ core: ["./", "index.html"] }));
  const c = await caches.open(CORE);
  await Promise.all(list.core.map((p) => fetch(p, { cache: "no-store" }).then((r) => r.ok && c.put(strip(new URL(p, location).href), r)).catch(() => {})));
  self.skipWaiting();
})()));

self.addEventListener("activate", (e) => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k !== CORE && k !== MEDIA) await caches.delete(k);
  await self.clients.claim();
})()));

self.addEventListener("fetch", (e) => {
  const req = e.request, u = new URL(req.url);
  if (req.method !== "GET" || u.origin !== location.origin) return;
  const key = strip(req.url);
  if (isReel(u.pathname)) return;
  if (isMedia(u.pathname)) {
    // big files: saved copy first, download once
    e.respondWith(caches.open(MEDIA).then(async (c) => (await c.match(key)) || fetch(req).then((r) => { if (r.ok && r.status === 200) c.put(key, r.clone()); return r; })));
    return;
  }
  // app files: newest from the internet, saved copy when offline (or if the internet is too slow)
  const nav = req.mode === "navigate";
  e.respondWith((async () => {
    const c = await caches.open(CORE);
    const net = fetch(req, { cache: "no-cache" }).then((r) => { if (r.ok) c.put(nav ? strip(new URL("index.html", location).href) : key, r.clone()); return r; });
    const saved = () => c.match(nav ? strip(new URL("index.html", location).href) : key).then((m) => m || caches.match(key, { ignoreSearch: true }));
    try { return await Promise.race([net, new Promise((_, no) => setTimeout(no, 4000))]); }
    catch (err) { const m = await saved(); if (m) return m; return net; }
  })());
});

// "Download everything for offline" from Settings
self.addEventListener("message", (e) => {
  if (!e.data || e.data.type !== "save-all") return;
  e.waitUntil((async () => {
    const list = await fetch("offline-files.json", { cache: "no-store" }).then((r) => r.json());
    const c = await caches.open(MEDIA), all = list.media; let done = 0;
    const tell = async (msg) => (await self.clients.matchAll()).forEach((cl) => cl.postMessage(msg));
    for (let i = 0; i < all.length; i += 6) {
      await Promise.all(all.slice(i, i + 6).map(async (p) => { const k = strip(new URL(p, location).href); if (!(await c.match(k))) { try { const r = await fetch(p); if (r.ok) await c.put(k, r); } catch (err) {} } done++; }));
      tell({ type: "save-progress", done, total: all.length });
    }
    tell({ type: "save-done", total: all.length });
  })());
});
