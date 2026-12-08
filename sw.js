// sw.js — keeps both tools working offline. Every file the pages use is cached
// on install; requests are answered from the cache at once and refreshed from
// the network in the background, so a new release shows on the next visit.
// The cache is named after the release (version.js), so a release also drops
// files that no longer exist.
importScripts("version.js");
const CACHE = `oops-wrong-layout-${VERSION}`;
const FILES = [
  "./",
  "index.html",
  "romaji.html",
  "style.css",
  "layouts.js",
  "kana-data.js",
  "kana.js",
  "i18n.js",
  "theme.js",
  "custom-select.js",
  "typewriter.js",
  "script.js",
  "version.js",
  "offline.js",
  "manifest.webmanifest",
  "icons/favicon.svg",
  "icons/favicon-32.png",
  "icons/apple-touch-icon.png",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "fonts/public-sans.woff2",
  "fonts/martian-mono.woff2",
  "fonts/noto-sans-thai.woff2",
  "fonts/noto-sans-jp.woff2",
  "fonts/noto-sans-hebrew.woff2",
  "fonts/noto-sans-greek.woff2",
  "fonts/noto-sans-arabic.woff2",
  "fonts/noto-sans-devanagari.woff2",
  "fonts/noto-sans-sc.woff2",
];
// Cached the first time a page uses them, not on install: the kanji (732 KB)
// and Hangul (231 KB) fonts are only needed when that script is on screen.
const LAZY = ["fonts/noto-sans-jp-kanji.woff2", "fonts/noto-sans-kr.woff2"];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET" || new URL(request.url).origin !== location.origin) return;
  event.respondWith(
    caches.open(CACHE).then(async (cache) => {
      // ?from=…&to=… only picks layouts; the page is the same file
      const cached = await cache.match(request, { ignoreSearch: request.mode === "navigate" });
      const fresh = fetch(request)
        .then((response) => {
          if (response.ok) cache.put(request.mode === "navigate" ? request.url.split("?")[0] : request, response.clone());
          return response;
        })
        .catch(() => cached);
      if (cached) {
        event.waitUntil(fresh);
        return cached;
      }
      return fresh;
    }),
  );
});
