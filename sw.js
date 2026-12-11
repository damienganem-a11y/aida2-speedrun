// Network-first, cache fallback: always fresh when online, works offline.
const C = "aida-v38";
const FILES = ["./", "index.html", "data.js", "course.js", "data3.js", "course3.js", "figs.js", "figs2.js", "pod.js", "imgs.js", "desc.js", "train.js", "native.js", "manifest.json", "icon-192.png", "icon-512.png", "img/ui/quick.webp", "img/ui/fix.webp", "img/ui/sheet.webp", "img/ui/podcast.webp", "img/ui/train.webp", "img/ui/exam.webp", "img/ui/blitz.webp", "img/ui/dive.webp", "img/ui/me.webp", "img/hd/bg.webp", "img/hd/orb.webp", "img/hd/square.webp", "img/hd/orb-dot.webp", "img/hd/duck.webp"];
self.addEventListener("install", e => { e.waitUntil(caches.open(C).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin || u.pathname.includes("/audio/")) return;
  e.respondWith(fetch(e.request).then(r => { const cp = r.clone(); caches.open(C).then(c => c.put(e.request, cp)); return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match("index.html"))));
});
