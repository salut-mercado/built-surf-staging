// The service worker imports this file (workbox.importScripts in
// vite.config.ts). Up to Surf 1.36 it saved API answers without the user they
// were for. This deletes them when a newer worker takes over, and keeps
// everything else.
async function deleteOldApiAnswers() {
  for (const name of await caches.keys()) {
    const cache = await caches.open(name);

    for (const request of await cache.keys()) {
      // oxlint-disable-next-line code-health/no-old-api -- Finds saved answers, the old API's too. It calls nothing.
      if (new URL(request.url).pathname.startsWith("/api/")) {
        await cache.delete(request);
      }
    }
  }
}

self.addEventListener("activate", (event) => {
  event.waitUntil(deleteOldApiAnswers());
});
