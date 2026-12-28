const CACHE = "devops-interview-v37";
// Versioned asset URLs must match index.html / app.js so the offline copy
// is the same file the page asks for. Bump ?v= with APP_VERSION every round.
const ASSETS = ["./", "./index.html", "./styles.css?v=20261229-37", "./app.js?v=20261229-37", "./logic.js?v=20261229-37", "./manifest.webmanifest", "./notes-data.json", "./icons/icon-192.png", "./icons/icon-512.png"];
self.addEventListener("install", event => {
  // cache:"reload" = fetch fresh from GitHub, never the browser HTTP cache,
  // so a new service worker never stores yesterday's app.js as "new".
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => Promise.allSettled(ASSETS.map(url => cache.add(new Request(url, { cache: "reload" })))))
      .then(() => self.skipWaiting())
  );
});
self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Network-first with cache:"reload": every same-origin file (page, app.js,
// logic.js, styles, notes-data.json, notes .md) comes fresh from GitHub,
// bypassing the HTTP cache; Cache Storage is only the offline fallback.
// This is what makes one tap on Refresh (or just reopening) show the latest
// version without Cmd+Shift+R. Cross-origin (GitHub raw/API) passes through
// untouched so the app's own cache:"no-store" fetches stay in control.
self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith(
    fetch(event.request.url, { cache: "reload", credentials: "same-origin" })
      .then(response => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE).then(cache => cache.put(event.request, copy)).catch(() => {});
        }
        return response;
      })
      .catch(() => caches.match(event.request, { ignoreSearch: true })
        .then(r => r || caches.match("./index.html")))
  );
});
