(function () {
  'use strict';

  const SW_FILE = 'sw.js';
  const INSTALL_DISMISS_KEY = 'nikitaai_pwa_install_dismissed';

  const PWA_LEX = {
    ru: {
      update_ready: 'Доступна новая версия приложения',
      update_action: 'Обновить',
      installed: 'Nikita AI Hub установлен на устройство',
      install: 'Установить приложение',
      install_hint: 'Добавить на главный экран',
      cache_clear: 'Очистить кэш приложения',
      cache_cleared: 'Кэш очищен — свежие файлы загружены',
      cache_failed: 'Не удалось очистить кэш',
      offline_ready: 'Приложение готово к работе офлайн',
      standalone: 'Запущено как приложение'
    },
    en: {
      update_ready: 'A new version of the app is available',
      update_action: 'Reload',
      installed: 'Nikita AI Hub installed on your device',
      install: 'Install app',
      install_hint: 'Add to home screen',
      cache_clear: 'Clear app cache',
      cache_cleared: 'Cache cleared — fresh files loaded',
      cache_failed: 'Could not clear the cache',
      offline_ready: 'The app is ready to work offline',
      standalone: 'Running as an installed app'
    }
  };

  let deferredPrompt = null;
  let refreshing = false;
  let installBtn = null;
  let cacheBtn = null;
  let updateWorker = null;
  let pwaReady = false;

  function lang() {
    return typeof currentLang !== 'undefined' && currentLang === 'en' ? 'en' : 'ru';
  }

  function pt(key) {
    const l = lang();
    if (typeof translations !== 'undefined' && translations[l] && translations[l][key]) return translations[l][key];
    return PWA_LEX[l][key] || key;
  }

  function notify(message, isError, action) {
    if (typeof showToast === 'function') showToast(message, !!isError, action || null);
  }

  function isStandalone() {
    return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
      window.navigator.standalone === true;
  }

  function supported() {
    if (!('serviceWorker' in navigator)) return false;
    const host = window.location.hostname;
    return window.location.protocol === 'https:' || host === 'localhost' || host === '127.0.0.1' || host === '[::1]';
  }

  function send(type) {
    return new Promise(function (resolve, reject) {
      const controller = navigator.serviceWorker && navigator.serviceWorker.controller;
      if (!controller) { reject(new Error('no-controller')); return; }
      const channel = new MessageChannel();
      const timer = setTimeout(function () { reject(new Error('timeout')); }, 8000);
      channel.port1.onmessage = function (event) {
        clearTimeout(timer);
        resolve(event.data || {});
      };
      try {
        controller.postMessage({ type: type }, [channel.port2]);
      } catch (e) {
        clearTimeout(timer);
        reject(e);
      }
    });
  }

  function offerUpdate(worker) {
    if (!worker || updateWorker === worker) return;
    updateWorker = worker;
    notify(pt('update_ready'), false, {
      label: pt('update_action'),
      onClick: function () {
        try { worker.postMessage({ type: 'SKIP_WAITING' }); } catch (e) { window.location.reload(); }
      }
    });
  }

  async function clearCaches() {
    try {
      await send('CLEAR_CACHES');
      notify(pt('cache_cleared'));
      return true;
    } catch (e) {
      notify(pt('cache_failed'), true);
      return false;
    }
  }

  function makeButton(id, label, handler) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = id;
    btn.className = 'btn-secondary';
    btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg><span></span>';
    btn.querySelector('span').textContent = label;
    btn.addEventListener('click', handler);
    return btn;
  }

  function buildSettingsControls() {
    const modal = document.querySelector('#settings-modal .modal');
    if (!modal) return;
    const anchor = modal.querySelector('a.btn-secondary') || modal.lastElementChild;

    if (!installBtn) {
      installBtn = makeButton('pwa-install-btn', pt('install'), async function () {
        if (!deferredPrompt) return;
        try {
          deferredPrompt.prompt();
          const choice = await deferredPrompt.userChoice;
          if (choice && choice.outcome === 'dismissed') storage.set(INSTALL_DISMISS_KEY, '1');
        } catch (e) {}
        deferredPrompt = null;
        installBtn.style.display = 'none';
      });
      installBtn.title = pt('install_hint');
      installBtn.style.display = 'none';
      modal.insertBefore(installBtn, anchor);
    }

    if (!cacheBtn && supported()) {
      cacheBtn = makeButton('pwa-cache-btn', pt('cache_clear'), function () {
        cacheBtn.disabled = true;
        clearCaches().then(function () { cacheBtn.disabled = false; });
      });
      cacheBtn.querySelector('svg').innerHTML = '<path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6h14z"/>';
      modal.insertBefore(cacheBtn, anchor);
    }
  }

  function refreshLabels() {
    if (installBtn) {
      installBtn.querySelector('span').textContent = pt('install');
      installBtn.title = pt('install_hint');
    }
    if (cacheBtn) cacheBtn.querySelector('span').textContent = pt('cache_clear');
  }

  function register() {
    if (!supported()) return;
    navigator.serviceWorker.register(SW_FILE, { scope: './' }).then(function (registration) {
      if (registration.waiting && navigator.serviceWorker.controller) offerUpdate(registration.waiting);
      registration.addEventListener('updatefound', function () {
        const worker = registration.installing;
        if (!worker) return;
        worker.addEventListener('statechange', function () {
          if (worker.state !== 'installed') return;
          if (navigator.serviceWorker.controller) offerUpdate(worker);
          else notify(pt('offline_ready'));
        });
      });
      if (navigator.serviceWorker.controller) buildSettingsControls();
    }).catch(function () {});

    navigator.serviceWorker.addEventListener('controllerchange', function () {
      if (refreshing) return;
      refreshing = true;
      window.location.reload();
    });

    navigator.serviceWorker.addEventListener('message', function (event) {
      if (event.data && event.data.type === 'SW_ACTIVATED') buildSettingsControls();
    });
  }

  function initPWA() {
    if (pwaReady) return;
    pwaReady = true;
    buildSettingsControls();

    window.addEventListener('beforeinstallprompt', function (e) {
      e.preventDefault();
      deferredPrompt = e;
      if (isStandalone() || storage.get(INSTALL_DISMISS_KEY) === '1') return;
      buildSettingsControls();
      if (installBtn) installBtn.style.display = 'inline-flex';
    });

    window.addEventListener('appinstalled', function () {
      deferredPrompt = null;
      if (installBtn) installBtn.style.display = 'none';
      storage.remove(INSTALL_DISMISS_KEY);
      notify(pt('installed'));
    });

    if (isStandalone()) document.documentElement.setAttribute('data-display-mode', 'standalone');

    if (document.readyState === 'complete') register();
    else window.addEventListener('load', register, { once: true });

    if (typeof MutationObserver !== 'undefined') {
      let last = lang();
      const observer = new MutationObserver(function () {
        const next = lang();
        if (next === last) return;
        last = next;
        refreshLabels();
      });
      observer.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    }
  }

  window.NikitaPWA = {
    clearCaches: clearCaches,
    isStandalone: isStandalone,
    canInstall: function () { return !!deferredPrompt; },
    install: function () { if (installBtn) installBtn.click(); }
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initPWA, { once: true });
  else initPWA();
})();