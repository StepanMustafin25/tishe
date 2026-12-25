// Кэшируется только оболочка приложения. Записи пользователя лежат в IndexedDB и сюда не попадают.
const CACHE = "tishe-shell-v1";
const lessons = ["trich","triggers","styles","bfrb","hrt","stimulus","cbt","act","urges","help"].map((s) => "/learn/" + s);
const pages = ["/","/pause","/journal","/insights","/learn","/toolkit","/progress","/settings", ...lessons];
self.addEventListener("install", (e) => e.waitUntil((async () => {
  const cache = await caches.open(CACHE);
  const assets = new Set(["/manifest.webmanifest", "/icons/192.png"]);
  for (const p of pages) {
    const res = await fetch(p, { cache: "reload" });
    if (!res.ok) throw new Error(p);
    await cache.put(p, res.clone());
    for (const m of (await res.text()).matchAll(/\/_next\/static\/[^"'\\\s)]+/g)) assets.add(m[0]);
  }
  await cache.addAll([...assets]);
  await self.skipWaiting();
})()));
self.addEventListener("activate", (e) => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener("fetch", (e) => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin) return;
  if (req.mode === "navigate") {
    e.respondWith(fetch(req).catch(async () => (await caches.match(url.pathname)) ?? (await caches.match("/"))));
  } else if (url.pathname.startsWith("/_next/static/") || url.pathname.startsWith("/icons/")) {
    e.respondWith(caches.match(req).then((hit) => hit ?? fetch(req).then((res) => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
      return res;
    })));
  }
});
self.addEventListener("notificationclick", (e) => { e.notification.close(); e.waitUntil(self.clients.openWindow("/")); });
