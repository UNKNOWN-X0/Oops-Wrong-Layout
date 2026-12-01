// offline.js — registers the service worker (sw.js) so both tools install and
// work without a connection. Pages opened from disk have no service worker and
// simply skip this.
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  navigator.serviceWorker.register("sw.js").catch(() => {
    // offline support is a bonus; the page works the same without it
  });
}
