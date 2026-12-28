const APP_PREFIX = 'nikita-ai-';
const VERSION = 'nikita-ai-v3.0.0';
const META_CACHE = VERSION + '-meta';
const META_KEY = './state';
const RUNTIME_CACHE = VERSION + '-runtime';
const VENDOR_CACHE = VERSION + '-vendor';
const MEDIA_CACHE = VERSION + '-media';
const RUNTIME_LIMIT = 70;
const VENDOR_LIMIT = 45;
const MEDIA_LIMIT = 12;
const NAV_TIMEOUT = 3500;

const SCOPE_URL = new URL('./', self.location.href);
const INDEX_URL = new URL('index.html', SCOPE_URL).href;
const INDEX_PATH = new URL(INDEX_URL).pathname;
const NOT_FOUND_URL = new URL('404.html', SCOPE_URL).href;

const CRITICAL_FILES = [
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
  './static/js/pwa.js'
];

const OPTIONAL_FILES = [
  './404.html',
  './assets/icons/favicon.svg',
  './assets/icons/icon-512.svg',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/icons/apple-touch-icon.png',
  './assets/og-image.png',
  './assets/icons/icon-maskable-512.png'
];

const API_HOSTS = ['gen.pollinations.ai', 'enter.pollinations.ai', 'image.pollinations.ai', 'text.pollinations.ai'];
const MEDIA_HOSTS = ['media.pollinations.ai'];
const VENDOR_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com', 'cdn.jsdelivr.net', 'cdnjs.cloudflare.com', 'unpkg.com', 'fastly.jsdelivr.net'];

let metaPromise = null;

function extend(event, promise) {
  try {
    event.waitUntil(Promise.resolve(promise).catch(function () {}));
  } catch (e) {}
}

function hashText(value) {
  let hash = 5381;
  for (let i = 0; i < value.length; i++) {
    hash = ((hash << 5) + hash + value.charCodeAt(i)) | 0;
  }
  return (hash >>> 0).toString(36);
}

function buildId(etag, text) {
  const clean = String(etag || '').replace(/[^a-zA-Z0-9]/g, '');
  return clean ? clean.slice(-24) : hashText(text);
}

function readMeta() {
  if (!metaPromise) {
    metaPromise = caches.open(META_CACHE)
      .then(function (cache) { return cache.match(META_KEY); })
      .then(function (response) { return response ? response.json() : null; })
      .catch(function () { return null; });
  }
  return metaPromise;
}

function writeMeta(state) {
  metaPromise = Promise.resolve(state);
  return caches.open(META_CACHE)
    .then(function (cache) {
      return cache.put(META_KEY, new Response(JSON.stringify(state), {
        headers: { 'Content-Type': 'application/json' }
      }));
    })
    .catch(function () {});
}

async function trim(cacheName, limit) {
  try {
    const cache = await caches.open(cacheName);
    const keys = await cache.keys();
    for (let i = 0; i < keys.length - limit; i++) await cache.delete(keys[i]);
  } catch (e) {}
}

async function cleanupCaches(keep) {
  try {
    const names = await caches.keys();
    await Promise.all(names.map(function (name) {
      if (name.indexOf(APP_PREFIX) !== 0) return null;
      if (keep.indexOf(name) !== -1) return null;
      return caches.delete(name);
    }));
  } catch (e) {}
}

async function buildShell(text, id, etag, contentType) {
  const name = VERSION + '-shell-' + id;
  const cache = await caches.open(name);
  await cache.put(INDEX_URL, new Response(text, {
    headers: { 'Content-Type': contentType || 'text/html; charset=utf-8' }
  }));
  let failed = false;
  await Promise.all(CRITICAL_FILES.map(function (file) {
    return cache.add(new Request(new URL(file, SCOPE_URL).href, { cache: 'reload' })).catch(function () {
      failed = true;
    });
  }));
  if (failed) {
    await caches.delete(name);
    throw new Error('shell-incomplete');
  }
  await Promise.all(OPTIONAL_FILES.map(function (file) {
    return cache.add(new Request(new URL(file, SCOPE_URL).href, { cache: 'reload' })).catch(function () {});
  }));
  await writeMeta({ shell: name, build: id, etag: etag || '', version: VERSION, stale: false });
  await cleanupCaches([name, META_CACHE, RUNTIME_CACHE, VENDOR_CACHE, MEDIA_CACHE]);
  return name;
}

async function installShell() {
  const response = await fetch(new Request(INDEX_URL, { cache: 'reload' }));
  if (!response || !response.ok) throw new Error('shell-index-unavailable');
  const etag = response.headers.get('etag') || '';
  const contentType = response.headers.get('content-type') || 'text/html; charset=utf-8';
  const text = await response.text();
  await buildShell(text, buildId(etag, text), etag, contentType);
}

async function syncShell(response, etag) {
  try {
    const text = await response.text();
    const id = buildId(etag, text);
    const state = await readMeta();
    if (state && state.build === id && !state.stale) return;
    await buildShell(text, id, etag, response.headers.get('content-type'));
  } catch (e) {}
}

function withTimeout(promise, ms) {
  let timer = null;
  const timeout = new Promise(function (resolve, reject) {
    timer = setTimeout(function () { reject(new Error('navigation-timeout')); }, ms);
  });
  return Promise.race([promise, timeout]).finally(function () {
    if (timer) clearTimeout(timer);
  });
}

function offlineResponse() {
  const html = '<!DOCTYPE html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Nikita AI Hub — Offline</title><style>:root{color-scheme:light dark;--bg:#FAF9F6;--surface:#FFFFFF;--text:#1C1B1A;--text-2:#6E6A63;--accent:#3A5CCC;--accent-hover:#2F4BB0;--on-accent:#FFFFFF;--font:"Inter","SF Pro Text",-apple-system,"Segoe UI",Roboto,sans-serif;--fs-title:1.25rem;--fs-sm:0.875rem;--fw-medium:500;--fw-semibold:600;--sp-1:4px;--sp-2:8px;--sp-4:16px;--sp-5:24px;--h-md:40px;--r-md:12px}@media(prefers-color-scheme:dark){:root{--bg:#141312;--surface:#1D1C1A;--text:#F2F0EB;--text-2:#A8A399;--accent:#7B96F0;--accent-hover:#93AAF4;--on-accent:#141312}}body{margin:0;min-height:100vh;display:grid;place-items:center;background:var(--bg);color:var(--text);font-family:var(--font);text-align:center;padding:var(--sp-5);box-sizing:border-box}h1{margin:0 0 var(--sp-2);font-size:var(--fs-title);font-weight:var(--fw-semibold);line-height:1.35;letter-spacing:-.005em}p{margin:0 0 var(--sp-1);color:var(--text-2);font-size:var(--fs-sm);line-height:1.55;max-width:68ch}button{margin-top:var(--sp-4);height:var(--h-md);padding:0 var(--sp-4);border-radius:var(--r-md);border:1px solid transparent;background:var(--accent);color:var(--on-accent);font:var(--fw-medium) var(--fs-sm)/1 var(--font);cursor:pointer}button:hover{background:var(--accent-hover)}</style></head><body><div><h1>Нет подключения / You are offline</h1><p>Nikita AI Hub недоступен без сети. Подключитесь к интернету и повторите попытку.</p><p>Nikita AI Hub needs a connection. Reconnect and try again.</p><button type="button" onclick="location.reload()">Повторить / Retry</button></div></body></html>';
  return new Response(html, {
    status: 503,
    headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' }
  });
}

async function navigation(request, event) {
  const url = new URL(request.url);
  const isIndex = url.pathname === SCOPE_URL.pathname || url.pathname === INDEX_PATH;
  const state = await readMeta();
  const shell = state && state.shell ? await caches.open(state.shell) : null;
  const preload = event.preloadResponse ? event.preloadResponse.catch(function () { return null; }) : Promise.resolve(null);

  const network = (async function () {
    const preloaded = await preload;
    const response = preloaded || await fetch(request);
    if (response && response.ok && response.type !== 'opaque' && isIndex) {
      const etag = response.headers.get('etag') || '';
      const current = await readMeta();
      if (current && etag && current.etag && current.etag !== etag) {
        await writeMeta(Object.assign({}, current, { stale: true }));
      }
      extend(event, syncShell(response.clone(), etag));
    }
    return response;
  })().catch(function () { return null; });

  extend(event, network);

  try {
    const response = await withTimeout(network, NAV_TIMEOUT);
    if (response && response.ok) return response;
    throw new Error('bad-navigation');
  } catch (e) {
    if (isIndex && shell) {
      const cached = await shell.match(INDEX_URL);
      if (cached) return cached;
    }
    const runtime = await caches.open(RUNTIME_CACHE);
    const exact = await runtime.match(request);
    if (exact) return exact;
    if (shell) {
      const notFound = await shell.match(NOT_FOUND_URL);
      if (notFound) return notFound;
    }
    return offlineResponse();
  }
}

async function networkFirst(request, event) {
  try {
    const response = await fetch(request);
    if (response && response.ok && response.type !== 'opaque') {
      const cache = await caches.open(RUNTIME_CACHE);
      extend(event, cache.put(request, response.clone()).then(function () {
        return trim(RUNTIME_CACHE, RUNTIME_LIMIT);
      }));
    }
    return response;
  } catch (e) {
    const state = await readMeta();
    if (state && state.shell) {
      const shell = await caches.open(state.shell);
      const hit = await shell.match(request);
      if (hit) return hit;
    }
    const runtime = await caches.open(RUNTIME_CACHE);
    const cached = await runtime.match(request);
    return cached || Response.error();
  }
}

async function staleWhileRevalidate(request, event) {
  const cache = await caches.open(RUNTIME_CACHE);
  const cached = await cache.match(request);
  const network = fetch(request).then(function (response) {
    if (response && response.ok && response.type !== 'opaque') {
      extend(event, cache.put(request, response.clone()).then(function () {
        return trim(RUNTIME_CACHE, RUNTIME_LIMIT);
      }));
    }
    return response;
  }).catch(function () { return null; });
  extend(event, network);
  if (cached) return cached;
  const response = await network;
  return response || Response.error();
}

async function shellFirst(request, event) {
  const state = await readMeta();
  if (state && state.stale) return networkFirst(request, event);
  if (state && state.shell) {
    const shell = await caches.open(state.shell);
    const hit = await shell.match(request);
    if (hit) return hit;
  }
  return staleWhileRevalidate(request, event);
}

async function crossOriginCached(request, event, cacheName, limit) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request);
  if (cached) return cached;
  try {
    const response = await fetch(new Request(request.url, { mode: 'cors', credentials: 'omit' }));
    if (response && response.ok && response.type !== 'opaque') {
      extend(event, cache.put(request, response.clone()).then(function () {
        return trim(cacheName, limit);
      }));
      return response;
    }
  } catch (e) {}
  try {
    return await fetch(request);
  } catch (e) {
    return Response.error();
  }
}

self.addEventListener('install', function (event) {
  event.waitUntil(installShell());
});

self.addEventListener('activate', function (event) {
  event.waitUntil((async function () {
    const state = await readMeta();
    const keep = [META_CACHE, RUNTIME_CACHE, VENDOR_CACHE, MEDIA_CACHE];
    if (state && state.shell) keep.push(state.shell);
    await cleanupCaches(keep);
    if (self.registration && self.registration.navigationPreload) {
      try { await self.registration.navigationPreload.enable(); } catch (e) {}
    }
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', function (event) {
  const request = event.request;
  if (request.method !== 'GET') return;
  if (request.cache === 'only-if-cached' && request.mode !== 'same-origin') return;
  if (request.headers.has('range')) return;
  let url = null;
  try { url = new URL(request.url); } catch (e) { return; }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;
  if (API_HOSTS.indexOf(url.hostname) !== -1) return;

  if (request.mode === 'navigate') {
    event.respondWith(navigation(request, event));
    return;
  }
  if (request.destination === 'document') return;

  if (MEDIA_HOSTS.indexOf(url.hostname) !== -1) {
    event.respondWith(crossOriginCached(request, event, MEDIA_CACHE, MEDIA_LIMIT));
    return;
  }
  if (url.origin === self.location.origin) {
    event.respondWith(shellFirst(request, event));
    return;
  }
  if (VENDOR_HOSTS.indexOf(url.hostname) !== -1) {
    event.respondWith(crossOriginCached(request, event, VENDOR_CACHE, VENDOR_LIMIT));
  }
});

self.addEventListener('message', function (event) {
  const data = event.data || {};
  const port = event.ports && event.ports[0] ? event.ports[0] : null;

  if (data.type === 'SKIP_WAITING') {
    self.skipWaiting();
    if (port) port.postMessage({ ok: true, version: VERSION });
    return;
  }

  if (data.type === 'GET_VERSION') {
    event.waitUntil((async function () {
      const state = await readMeta();
      if (port) port.postMessage({ ok: true, version: VERSION, build: state ? state.build : '' });
    })());
    return;
  }

  if (data.type === 'CLEAR_CACHES') {
    event.waitUntil((async function () {
      try {
        const names = await caches.keys();
        await Promise.all(names.map(function (name) {
          if (name.indexOf(APP_PREFIX) !== 0) return null;
          return caches.delete(name);
        }));
      } catch (e) {}
      metaPromise = null;
      if (port) port.postMessage({ ok: true, version: VERSION });
      await installShell().catch(function () {});
    })());
  }
});
