const CACHE_NAME = "bep-wiki-v2.12.2";
const IMAGE_CACHE = "bep-wiki-images-v1";
const APP_SHELL = [
  "./",
  "./index.html",
  "./recipes-extra.js",
  "./recipes-patch-v2.4.0.js",
  "./data/batch-01.js",
  "./data/batch-02.js",
  "./data/batch-03.js",
  "./data/batch-04.js",
  "./data/batch-05.js",
  "./data/batch-06.js",
  "./data/batch-07.js",
  "./data/batch-08.js",
  "./data/batch-09.js",
  "./data/batch-10.js",
  "./data/batch-11.js",
  "./data/batch-12.js",
  "./weekly-shuffle-engine.js",
  "./market-shopping-helper.js",
  "./pantry-and-fridge-helper.js",
  "./quick-rescue-and-tips.js",
  "./data-tips-bank.js",
  "./health-meal-profile.js",
  "./voice-expense-tracker.js",
  "./tinyasr-voice-adapter.js",
  "./tinyasr-worker.js",
  "./tinyasr/tinyasr-relaxed.wasm",
  "./manifest.json",
  "./icon.svg",
  "./icon-180.png",
  "./icon-192.png",
  "./icon-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)).catch(() => {})
  );
});

const KEEP_CACHES = new Set([CACHE_NAME, IMAGE_CACHE, "bep-wiki-tinyasr-v1"]);

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => !KEEP_CACHES.has(k)).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // Luôn lấy version.json trực tiếp từ mạng để phát hiện bản mới tức thì (iOS/Android)
  if (url.pathname.endsWith("/version.json")) {
    event.respondWith(fetch(req, { cache: "no-store" }));
    return;
  }

  // Cache ảnh thật theo nhu cầu vào IMAGE_CACHE riêng để giữ APP_SHELL nhẹ
  if (req.destination === "image" && url.origin !== self.location.origin) {
    event.respondWith(
      caches.open(IMAGE_CACHE).then((cache) =>
        cache.match(req).then((cached) => {
          if (cached) return cached;
          return fetch(req).then((res) => {
            if (res && (res.status === 200 || res.type === "opaque")) {
              cache.put(req, res.clone()).catch(() => {});
            }
            return res;
          }).catch(() => cached);
        })
      )
    );
    return;
  }

  // Không cache chéo tên miền ngoài Google Fonts / CDN cần thiết
  if (url.origin !== self.location.origin) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, clone)).catch(() => {});
          return res;
        })
        .catch(() => caches.match(req))
    );
    return;
  }

  // Với file HTML (index.html / trang gốc): ưu tiên mạng trước để nhận bản mới nhanh nhất
  if (req.mode === "navigate" || url.pathname.endsWith(".html") || url.pathname.endsWith("/")) {
    event.respondWith(
      fetch(req, { cache: "no-cache" })
        .then((res) => {
          if (res && res.status === 200) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, clone)).catch(() => {});
          }
          return res;
        })
        .catch(() => caches.match(req))
    );
    return;
  }

  event.respondWith(
    caches.match(req).then((cached) => {
      const networkFetch = fetch(req)
        .then((res) => {
          if (res && res.status === 200) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, clone)).catch(() => {});
          }
          return res;
        })
        .catch(() => cached);
      return cached || networkFetch;
    })
  );
});
