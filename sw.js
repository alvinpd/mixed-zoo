const VERSION = '6c7771daaad9f30a';
const FILES = {
  "icons/apple-touch-icon.png": "sha256-+dAb/gIL8CDtDIh5qRBm46e78EGYFKCrmSrmdZv3IzI=",
  "icons/icon-192.png": "sha256-U4DsZQpvja/30USpqHX9kca9DJjAJbjqj0Ny9TZxYzU=",
  "icons/icon-512.png": "sha256-wBD5oHfMuHKiiwuxA3c5VFeLpY7MlNWr0+wRZyRo5rQ=",
  "icons/icon-maskable-512.png": "sha256-1WdtViRBCtoZ+iL7nFCu5/MXU4ivXqnrTKkxkuKkOiU=",
  "index.html": "sha256-kS/TC6AFEpAa49Ew8bftOjB0ymktZIwsaxz5MqfL4i0=",
  "manifest.webmanifest": "sha256-QUnihqAjc68B5CgiVW7JIe2FaHjNkq972Bm1CvvFHoM=",
  "mixed-zoo.riv": "sha256-ZsMPPZPRkFjU4gk555yPYrkIbMSrTc/5pMp/KIeIScA=",
  "no-keyboard.js": "sha256-PSqsHB9HY4+RnBMM9KP2WaqO51YqoW4nuXmuW+FLNpk=",
  "preview.js": "sha256-Ke5p0wRNEzTw77XzziJCrw105qmsYwmcZY2soFHPkDg=",
  "rive.js": "sha256-hzEFYu3u7nMz9ZVuWO2KtI+7Z65CFw8xXWXqi+GEOWU=",
  "rive.wasm": "sha256-yTQTZIRWk/yQedtsx4Kd+Me4/d4CFT9iMo3UEUw5VRA=",
  "rive_fallback.wasm": "sha256-dKKFgWDhFU8Z8bY3vJEcpWfY4JznQH95cprgN1iPTLs=",
  "save-store.js": "sha256-yvoOmtVagKMGS+yVihKPqIFCdMiX7HnjKOYBBmwpsoI=",
  "shell.js": "sha256-CziFl0U2aVyQvAviMjLyw6IeUtJTXCc7DFNhL8/qUQQ="
};
// The offline copy of the game. build.mjs puts VERSION and FILES (path -> sha256) above this code.
// One version is one cache, so old and new files are never mixed. A new version waits until the game
// is closed (no skipWaiting), so a page is never changed under a playing child.
/* global VERSION, FILES */
const PREFIX = 'mixed-zoo-web:'; // other pages share this web address: only touch our own caches
const CACHE = PREFIX + VERSION;
const scope = new URL('./', self.location).href;

self.addEventListener('install', (event) => event.waitUntil((async () => {
  const cache = await caches.open(CACHE);
  try {
    await Promise.all(Object.entries(FILES).map(async ([path, integrity]) => {
      // integrity fails the whole install if the server still hands out another version of a file;
      // the browser tries again at a later visit
      await cache.put(scope + path, await fetch(scope + path, { cache: 'no-cache', integrity }));
    }));
  } catch (error) {
    await caches.delete(CACHE);
    throw error;
  }
})()));

self.addEventListener('activate', (event) => event.waitUntil((async () => {
  for (const key of await caches.keys()) {
    if (key.startsWith(PREFIX) && key !== CACHE) await caches.delete(key);
  }
})()));

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  let { url } = request;
  // the page itself, whatever follows the ? (the preview link)
  const page = url.split('?')[0];
  if (request.mode === 'navigate' && (page === scope || page === `${scope}index.html`)) url = `${scope}index.html`;
  if (!url.startsWith(scope) || !Object.hasOwn(FILES, url.slice(scope.length))) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    return (await cache.match(url, { ignoreVary: true })) ?? fetch(request);
  })());
});
