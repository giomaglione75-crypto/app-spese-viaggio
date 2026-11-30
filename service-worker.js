"use strict";

const home = new URL("./", self.location);
const prefix = "fogli-viaggio-pdf:" + home.pathname + ":";
const cacheName = prefix + "v11-rc1";
const indexPath = new URL("index.html", home).pathname;
const assets = new Set([
  "./", "style.css", "app.js", "pdf-servizio.js", "pdf-fields.js", "pdf-lib.min.js",
  "gestione-tour.js", "pdf-impaginazione.js", "pdf-resoconto.js", "pdf-tour.js",
  "manifest.webmanifest", "icon-192.png", "icon-512.png", "favicon.ico", "apple-touch-icon.png", "logo-modello.png"
].map(file => new URL(file, home).href));

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    // The hosting service redirects index.html. Cache the canonical page directly.
    await cache.addAll([...assets].map(url => new Request(url, {
      cache: "reload", redirect: "error"
    })));
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) {
      if (name.startsWith(prefix) && name !== cacheName) await caches.delete(name);
    }
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== home.origin) return;
  const navigation = request.mode === "navigate";
  if (navigation && url.pathname !== home.pathname && url.pathname !== indexPath) return;
  const asset = navigation ? home.href : url.href;
  if (!assets.has(asset)) return;
  event.respondWith((async () => {
    const cached = await caches.match(asset, { cacheName }).catch(() => undefined);
    if (cached && !cached.redirected) return cached;
    return fetch(request);
  })());
});
