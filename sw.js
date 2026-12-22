const CACHE = "devops-interview-v5";
const ASSETS = ["./", "./index.html", "./styles.css", "./app.js", "./logic.js", "./manifest.webmanifest", "./icons/icon-192.png", "./icons/icon-512.png", "./notes/linux/day1.md", "./notes/linux/day2.md", "./notes/linux/day3.md", "./notes/linux/day4.md", "./notes/linux/day5.md", "./notes/linux/day6.md", "./notes/linux/day7.md", "./notes/linux/notes-extra.md", "./notes/docker/day1.md", "./notes/docker/day2.md", "./notes/docker/day3.md", "./notes/docker/day4.md", "./notes/docker/day5.md", "./notes/docker/notes-extra.md"];
self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  event.respondWith(fetch(event.request).then(response => {
    const copy = response.clone();
    caches.open(CACHE).then(cache => cache.put(event.request, copy));
    return response;
  }).catch(() => caches.match(event.request).then(r => r || caches.match("./index.html"))));
});
