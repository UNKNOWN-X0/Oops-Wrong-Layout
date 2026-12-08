// offline.js — registers the service worker (sw.js) so both tools install and
// work without a connection, and shows the release version (version.js) in the
// footer. Pages opened from disk have no service worker and skip that part.
document.querySelector(".credit .version")?.replaceChildren(`v${VERSION}`);
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  navigator.serviceWorker.register("sw.js").catch(() => {
    // offline support is a bonus; the page works the same without it
  });
}
