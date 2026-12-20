// Retired: this site no longer uses a service worker.
// This file stays for a while so browsers that installed the old one remove it.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (event) {
  event.waitUntil(
    self.registration.unregister().then(function () {
      return self.clients.matchAll();
    }).then(function (clients) {
      clients.forEach(function (c) { c.navigate(c.url); });
    })
  );
});
