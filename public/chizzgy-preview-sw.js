/*
 * Retired. This path once served a helper that showed portfolio sites inside
 * the page. Browsers that installed it fetch this file to update; this version
 * removes itself, so nothing is left behind. It has no fetch handler, so the
 * page loads normally meanwhile. Safe to delete once old visitors have been
 * back (a few weeks).
 */
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (event) => event.waitUntil(self.registration.unregister()))
