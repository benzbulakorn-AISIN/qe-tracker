/*! QE Elec. Daily Job Tracker V135 — compatibility service worker (filename kept for bootstrap-v98) */
"use strict";
var CACHE = "qe-elec-tracker-v319-shell-1";
var SHELL = [
  "./",
  "./index.html",
  "./core-v98.min.css",
  "./sidebar-v118.css",
  "./ui-system-v301.css",
  "./voffice-people-v319.css",
  "./a11y-labels-v185.js",
  "./voice-ai-v188.js",
  "./ai-attach-v188.js",
  "./chat-attach-v192.js",
  "./ai-fullscreen-v194.js",
  "./avatars-v198.js",
  "./guest-login-v312.js",
  "./auth-fix-v197.js",
  "./ai-fix-v198.js",
  "./car-v201.js",
  "./a11y-v203.js",
  "./a11y-v205.js",
  "./search-a11y-v206.js",
  "./dochub-v207.js",
  "./report-a11y-v208.js",
  "./search-fix-v209.js",
  "./newproj-hide-v211.js",
  "./scroll-stable-v212.js",
  "./date-input-v213.js",
  "./report-fix-v213.js",
  "./meeting-autosave-v214.js",
  "./report-sync-v215.js",
  "./deeplink-v216.js",
  "./presence-warn-v219.js",
  "./today-hoshin-owner-v223.js",
  "./mobile-tracker-v225.js",
  "./mobile-v226.js",
  "./done-toggle-v227.js",
  "./sync-guard-v276.js",
  "./merge-v257.js",
  "./line-guard-v230.js",
  "./quick-update-v231.js",
  "./stale-v232.js",
  "./connect-merge-v233.js",
  "./remember-login-v235.js",
  "./look-v237.js",
  "./handy-v237.js",
  "./connect-v238.js",
  "./pcr-sync-v241.js",
  "./mj-tidy-v298.js",
  "./initctl-v256.js",
  "./today-motion-v296.js",
  "./bento-v296.js",
  "./login-v246.js",
  "./initctl-share-v247.js?v=248",
  "./dashboard-v301.js",
  "./startup-v250.js",
  "./panel-steady-v251.js",
  "./viewer-v247.js",
  "./motion-all-v253.js",
  "./status-link-v297.js",
  "./ux-polish-v255.js",
  "./vo-notify-v316.js",
  "./line-live-v312.js",
  "./voffice-loader-v304b.js",
  "./tab-key-v281b.js",
  "./auto-update-v276.js",
  "./automode-off-v221.js",
  "./quiet-dom-v217.js",
  "./aisin-logo-v199.png",
  "./sidebar-v118.js",
  "./theme-early-v98.min.js",
  "./theme-sky-v183.js",
  "./bootstrap-v98.min.js",
  "./owner-names-v297.js",
  "./core-v125.min.js?v=301",
  "./scheduled-summary-v125.js",
  "./trash-v118.js",
  "./version-v125.js",
  "./tracker-edit-v142.js",
  "./plan-excel-v137.js",
  "./schedule-free-v138.js",
  "./summary-style-v140.js",
  "./mission-v98.min.js",
  "./hoshin-v98.min.js",
  "./mainjobs-v98.min.js?v=257",
  "./executive-report-v98.min.js",
  "./manifest-v125.webmanifest",
  "./qe-icon-v98-192.png",
  "./today-ux-v145.js",
  "./float-ui-v151.js",
  "./app-version-v143.js",
  "./tracker-ux-v298.js",
  "./mywork-ux-v178.js",
  "./meeting-ux-v165.js",
  "./checklist-ux-v299.js",
  "./tracker-toolbar-v131.js",
  "./backup-fallback-v133.js",
  "./mainjobs-ux-v181.js",
];
self.addEventListener("install", function (event) {
  event.waitUntil(caches.open(CACHE).then(function (cache) { return cache.addAll(SHELL); }));
});
self.addEventListener("activate", function (event) {
  event.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (key) { return key.indexOf("qe-elec-tracker-") === 0 && key !== CACHE; }).map(function (key) { return caches.delete(key); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("message", function (event) {
  if (event.data && event.data.type === "SKIP_WAITING") self.skipWaiting();
});
self.addEventListener("fetch", function (event) {
  var request = event.request;
  if (request.method !== "GET") return;
  var url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith(fetch(request).then(function (response) {
    if (response && response.ok) {
      var copy = response.clone();
      caches.open(CACHE).then(function (cache) { cache.put(request, copy); });
    }
    return response;
  }).catch(function () {
    return caches.match(request).then(function (cached) {
      if (cached) return cached;
      if (request.mode === "navigate") return caches.match("./index.html");
      return Response.error();
    });
  }));
});
