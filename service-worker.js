const CACHE_NAME = "codev-quran-v30";
const QURAN_ASSETS = [
  "./",
  "./index.html",
  "./sura.html",
  "./manifest.json",
  "./style.css",
  "./app.js?v=6",
  "./surahs-data.js",
  "./firebase-quran.js",
  "./images/Quran.png?v=4",
  "./images/codev-brand.png",
  "./images/favicon.png",
  "./images/quran-calligraphy.png",
  "./audio/ahmed-hamada/002.mp3",
  "./audio/ahmed-hamada/015.mp3",
  "./audio/ahmed-hamada/020.mp3",
  "./audio/ahmed-hamada/028.mp3",
  "./audio/ahmed-hamada/053.mp3"
];

self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(
        QURAN_ASSETS.map((url) =>
          fetch(new Request(url, { cache: "no-store" }))
            .then((res) => (res && res.ok ? cache.put(url, res) : null))
            .catch(() => null)
        )
      )
    )
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith("codev-quran-") && key !== CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Instant Cache-First + background refresh for splash/brand images & fonts
  if (/\.(png|jpg|jpeg|svg|webp|ico)$/i.test(url.pathname)) {
    event.respondWith(
      caches.match(request, { ignoreSearch: true }).then((cached) => {
        const net = fetch(request).then((res) => {
          if (res && res.ok) caches.open(CACHE_NAME).then((c) => c.put(request, res.clone())).catch(() => {});
          return res;
        }).catch(() => null);
        return cached || net;
      })
    );
    return;
  }

  // Network-first with no-store so normal F5 always shows the latest deploy immediately
  event.respondWith(
    fetch(request, { cache: "no-store" })
      .then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(request, copy));
        }
        return res;
      })
      .catch(async () => (await caches.match(request, { ignoreSearch: true })) || Response.error())
  );
});
