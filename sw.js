const CACHE_NAME = 'zile-chinese-v2.5.2';
const CORE_ASSETS = [
  "./index.html",
  "./manifest.json",
  "./css/style.css",
  "./css/zile.css",
  "./js/audio.js",
  "./js/voice-practice.js",
  "./js/mouth-animator.js",
  "./js/celebration.js",
  "./js/pictographs.js",
  "./js/pictographs-extra.js",
  "./js/visual-engine.js",
  "./js/stroke-writer.js",
  "./js/data/tier1-hsk1.js",
  "./js/data/tier2-hsk2.js",
  "./js/data/tier3-hsk3.js",
  "./js/data/tier4-hsk4.js",
  "./js/data/core-pack.js",
  "./js/data/explore-pack-1.js",
  "./js/data/explore-pack-2.js",
  "./js/data/explore-pack-3.js",
  "./js/data/stories.js",
  "./js/data/stories-extra.js",
  "./js/data/scenes.js",
  "./js/curriculum.js",
  "./js/srs.js",
  "./js/practice.js",
  "./js/app.js",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-192.png",
  "./icons/icon-maskable-512.png",
  "./icons/icon-192.svg",
  "./icons/icon-512.svg",
  "./images/unit-4.svg",
  "./images/unit-5.svg",
  "./images/banner-hsk2.svg",
  "./images/banner-hsk3.svg",
  "./images/banner-hsk4.svg",
  "./images/banner-stories.svg"
];

// Resilient precaching: never reject SW install if a single asset hiccups on mobile/tablet networks
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => Promise.allSettled(CORE_ASSETS.map((url) => cache.add(url).catch(() => null))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  // Navigation requests (start_url "./", "./index.html", query strings): network-first with index.html fallback
  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request)
        .then((res) => {
          if (res && res.status === 200) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put('./index.html', clone));
          }
          return res;
        })
        .catch(() => caches.match(event.request).then((m) => m || caches.match('./index.html')))
    );
    return;
  }

  // Static visual media: cache-first with background fill
  if (url.pathname.includes('/images/') || url.pathname.includes('/icons/')) {
    event.respondWith(
      caches.match(event.request).then((cached) =>
        cached || fetch(event.request).then((res) => {
          if (res && res.status === 200) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(event.request, clone));
          }
          return res;
        })
      )
    );
    return;
  }

  // App code & stylesheets: network-first so updates land immediately on tablet & phone
  event.respondWith(
    fetch(event.request)
      .then((res) => {
        if (res && res.status === 200) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(event.request, clone));
        }
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});
