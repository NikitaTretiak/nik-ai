const VERSION = 'nikita-ai-v2.0.0';
const SHELL_CACHE = VERSION + '-shell';
const RUNTIME_CACHE = VERSION + '-runtime';
const VENDOR_CACHE = VERSION + '-vendor';
const RUNTIME_LIMIT = 70;
const VENDOR_LIMIT = 45;
const NAV_TIMEOUT = 3500;

const SHELL_FILES = [
  './',
  './index.html',
  './404.html',
  './manifest.webmanifest',
  './static/css/style.css',
  './static/css/themes.css',
  './static/css/layout.css',
  './static/css/components.css',
  './static/css/models.css',
  './static/css/studio.css',
  './static/js/i18n.js',
  './static/js/themes.js',
  './static/js/auth.js',
  './static/js/models.js',
  './static/js/api.js',
  './static/js/chat.js',
  './static/js/studio.js',
  './static/js/main.js',
  './static/js/pwa.js',
  './assets/icons/favicon.svg',
  './assets/icons/icon-512.svg'
];

const OPTIONAL_FILES = [
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/icons/apple-touch-icon.png',
  './assets/og-image.png'
];

const API_HOSTS = ['gen.pollinations.ai', 'enter.pollinations.ai', 'image.pollinations.ai', 'text.pollinations.ai'];
const VENDOR_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com', 'cdn.jsdelivr.net', 'cdnjs.cloudflare.com', 'unpkg.com', 'fastly.jsdelivr.net'];

function timer(ms) {
  return new Promise(function (resolve, reject) {
    setTimeout(function () { reject(new Error('navigation-timeout')); }, ms);
  });
}

async function trim(cacheName, limit) {
  try {
    const cache = await caches.open(cacheName);
    const keys = await cache.keys();
    for (let i = 0; i < keys.length - limit; i++) await cache.delete(keys[i]);
  } catch (e) {}
}

async function precache() {
  const cache = await caches.open(SHELL_CACHE);
  await Promise.all(SHELL_FILES.map(function (file) {
    return cache.add(new Request(file, { cache: 'reload' })).catch(function () {});
  }));
  await Promise.all(OPTIONAL_FILES.map(function (file) {
    return cache.add(new Request(file, { cache: 'reload' })).catch(function () {});
  }));
}

async function navigation(request, event) {
  const cache = await caches.open(SHELL_CACHE);
  const network = fetch(request).then(function (response) {
    if (response && response.ok && response.type !== 'opaque') {
      cache.put('./index.html', response.clone()).catch(function () {});
    }
    return response;
  });
  event.waitUntil(network.catch(function () {}));
  try {
    const response = await Promise.race([network, timer(NAV_TIMEOUT)]);
    if (response && response.ok) return response;
    throw new Error('bad-navigation');
  } catch (e) {
    const cached = (await cache.match('./index.html')) || (await cache.match('./'));
    if (cached) return cached;
    const fallback = await cache.match('./404.html');
    if (fallback) return fallback;
    return new Response('<!DOCTYPE html><meta charset="utf-8"><title>Offline</title><body style="margin:0;display:grid;place-items:center;height:100vh;background:#0a0a0f;color:#eaeaea;font-family:system-ui,sans-serif;text-align:center"><div><h1 style="margin:0 0 8px">Offline</h1><p style="margin:0;color:#9a9ab0">Nikita AI Hub недоступен без сети.<br>Connect to the internet and reload.</p></div>', {
      status: 503,
      headers: { 'Content-Type': 'text/html; charset=utf-8' }
    });
  }
}

async function staleWhileRevalidate(request, cacheName, limit, event) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request);
  const network = fetch(request).then(function (response) {
    if (response && (response.ok || response.type === 'opaque')) {
      cache.put(request, response.clone()).then(function () { return trim(cacheName, limit); }).catch(function () {});
    }
    return response;
  }).catch(function () { return null; });
  event.waitUntil(network.then(function () {}).catch(function () {}));
  if (cached) return cached;
  const response = await network;
  return response || Response.error();
}

async function cacheFirst(request, cacheName, limit, event) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request);
  if (cached) return cached;
  const network = fetch(request).then(function (response) {
    if (response && (response.ok || response.type === 'opaque')) {
      cache.put(request, response.clone()).then(function () { return trim(cacheName, limit); }).catch(function () {});
    }
    return response;
  }).catch(function () { return null; });
  event.waitUntil(network.then(function () {}).catch(function () {}));
  const response = await network;
  return response || Response.error();
}

self.addEventListener('install', function (event) {
  event.waitUntil(precache().catch(function () {}));
});

self.addEventListener('activate', function (event) {
  event.waitUntil((async function () {
    const names = await caches.keys();
    await Promise.all(names.map(function (name) {
      if (name.indexOf(VERSION) !== 0) return caches.delete(name);
    }));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', function (event) {
  const request = event.request;
  if (request.method !== 'GET') return;
  if (request.headers.has('range')) return;
  let url = null;
  try { url = new URL(request.url); } catch (e) { return; }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;
  if (API_HOSTS.indexOf(url.hostname) !== -1) return;
  if (request.mode === 'navigate' || request.destination === 'document') {
    event.respondWith(navigation(request, event));
    return;
  }
  if (url.origin === self.location.origin) {
    event.respondWith(staleWhileRevalidate(request, RUNTIME_CACHE, RUNTIME_LIMIT, event));
    return;
  }
  if (VENDOR_HOSTS.indexOf(url.hostname) !== -1) {
    event.respondWith(cacheFirst(request, VENDOR_CACHE, VENDOR_LIMIT, event));
  }
});

self.addEventListener('message', function (event) {
  const data = event.data || {};
  const port = event.ports && event.ports[0] ? event.ports[0] : null;
  if (data.type === 'SKIP_WAITING') {
    self.skipWaiting();
    if (port) port.postMessage({ ok: true });
    return;
  }
  if (data.type === 'GET_VERSION') {
    if (port) port.postMessage({ ok: true, version: VERSION });
    return;
  }
  if (data.type === 'CLEAR_CACHES') {
    event.waitUntil((async function () {
      const names = await caches.keys();
      await Promise.all(names.map(function (name) { return caches.delete(name); }));
      await precache().catch(function () {});
      if (port) port.postMessage({ ok: true, version: VERSION });
    })());
  }
});