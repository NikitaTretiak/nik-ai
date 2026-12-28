(function () {
  'use strict';

  if (window.NikitaPWA) return;

  const SW_FILE = 'sw.js';
  const INSTALL_DISMISS_KEY = 'nikitaai_pwa_install_dismissed';
  const INSTALL_DISMISS_DAYS = 7;
  const UPDATE_CHECK_INTERVAL = 1800000;
  const MESSAGE_TIMEOUT = 30000;

  const PWA_LEX = {
    ru: {
      update_ready: 'Доступна новая версия приложения',
      update_action: 'Обновить',
      installed: 'Nikita AI Hub установлен на устройство',
      install: 'Установить приложение',
      install_hint: 'Добавить на главный экран',
      install_ios_hint: 'На iPhone/iPad: нажмите «Поделиться», затем «На экран "Домой"».',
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
      install_ios_hint: 'On iPhone/iPad: tap Share, then "Add to Home Screen".',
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
  let iosHint = null;
  let updateWorker = null;
  let pwaReady = false;
  let swRegistration = null;
  let lastUpdateCheck = 0;

  function lang() {
    return typeof currentLang !== 'undefined' && currentLang === 'en' ? 'en' : 'ru';
  }

  function pt(key) {
    const l = lang();
    if (typeof translations !== 'undefined' && translations[l] && translations[l][key]) return translations[l][key];
    return PWA_LEX[l][key] || key;
  }

  function notify(message, isError, action) {
    if (typeof toast === 'function') {
      const refAction = action && typeof action.onClick === 'function'
        ? { label: action.label, fn: action.onClick }
        : null;
      toast(isError ? 'error' : (refAction ? 'info' : 'success'), message, '', refAction);
      return;
    }
    if (typeof showToast === 'function') showToast(message, !!isError, action || null);
  }

  function isStandalone() {
    if (window.navigator.standalone === true) return true;
    if (!window.matchMedia) return false;
    return window.matchMedia('(display-mode: standalone)').matches ||
      window.matchMedia('(display-mode: minimal-ui)').matches;
  }

  function isIOS() {
    const ua = navigator.userAgent || '';
    return /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  }

  function supported() {
    if (!('serviceWorker' in navigator)) return false;
    const host = window.location.hostname;
    return window.location.protocol === 'https:' || host === 'localhost' || host === '127.0.0.1' || host === '[::1]';
  }

  function installDismissed() {
    const raw = storage.get(INSTALL_DISMISS_KEY);
    if (!raw) return false;
    const ts = Number(raw);
    if (!isFinite(ts) || ts <= 1) return false;
    return Date.now() - ts < INSTALL_DISMISS_DAYS * 86400000;
  }

  function send(type, timeoutMs) {
    return new Promise(function (resolve, reject) {
      const controller = navigator.serviceWorker && navigator.serviceWorker.controller;
      if (!controller) { reject(new Error('no-controller')); return; }
      const channel = new MessageChannel();
      let settled = false;
      const timer = setTimeout(function () {
        if (settled) return;
        settled = true;
        try { channel.port1.close(); } catch (e) {}
        reject(new Error('timeout'));
      }, timeoutMs || MESSAGE_TIMEOUT);
      channel.port1.onmessage = function (event) {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        try { channel.port1.close(); } catch (e) {}
        const data = event.data || {};
        if (data.ok === false) reject(new Error('sw-error'));
        else resolve(data);
      };
      try {
        controller.postMessage({ type: type }, [channel.port2]);
      } catch (e) {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        try { channel.port1.close(); } catch (e2) {}
        reject(e);
      }
    });
  }

  async function clearCachesViaPage() {
    if (!('caches' in window)) throw new Error('no-caches');
    const names = await caches.keys();
    const own = names.filter(function (name) { return name.indexOf('nikita-ai-') === 0; });
    if (!own.length) throw new Error('no-caches');
    await Promise.all(own.map(function (name) { return caches.delete(name); }));
  }

  async function clearCaches() {
    try {
      if (navigator.serviceWorker && navigator.serviceWorker.controller) {
        await send('CLEAR_CACHES', MESSAGE_TIMEOUT);
      } else {
        await clearCachesViaPage();
      }
      notify(pt('cache_cleared'));
      return true;
    } catch (e) {
      notify(pt('cache_failed'), true);
      return false;
    }
  }

  function offerUpdate(worker) {
    if (!worker || updateWorker === worker) return;
    updateWorker = worker;
    notify(pt('update_ready'), false, {
      label: pt('update_action'),
      onClick: function () {
        refreshing = true;
        try {
          worker.postMessage({ type: 'SKIP_WAITING' });
        } catch (e) {
          window.location.reload();
          return;
        }
        setTimeout(function () { if (refreshing) window.location.reload(); }, 5000);
      }
    });
  }

  function makeButton(id, label, handler, iconId) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = id;
    btn.className = 'btn-secondary btn btn-secondary';
    btn.innerHTML = '<svg class="ic ic-16" viewBox="0 0 24 24" aria-hidden="true"><use href="#' + (iconId || 'i-download') + '"/></svg><span></span>';
    btn.querySelector('span').textContent = label;
    btn.addEventListener('click', handler);
    return btn;
  }

  function syncInstallUI() {
    const standalone = isStandalone();
    const dismissed = installDismissed();
    if (installBtn) {
      installBtn.style.display = (!standalone && !dismissed && deferredPrompt) ? 'inline-flex' : 'none';
    }
    if (iosHint) {
      const show = !standalone && !dismissed && !deferredPrompt && isIOS();
      iosHint.style.display = show ? 'block' : 'none';
      if (show) iosHint.textContent = pt('install_ios_hint');
    }
  }

  function buildSettingsControls() {
    const modal = document.querySelector('#settings-modal .modal-in') || document.querySelector('#settings-modal .modal');
    if (!modal) return;
    const anchor = modal.querySelector('a.btn-secondary') || modal.lastElementChild;

    if (!installBtn) {
      installBtn = makeButton('pwa-install-btn', pt('install'), async function () {
        if (!deferredPrompt) return;
        const promptEvent = deferredPrompt;
        deferredPrompt = null;
        try {
          promptEvent.prompt();
          const choice = await promptEvent.userChoice;
          if (choice && choice.outcome === 'dismissed') storage.set(INSTALL_DISMISS_KEY, String(Date.now()));
        } catch (e) {}
        syncInstallUI();
      });
      installBtn.title = pt('install_hint');
      installBtn.style.display = 'none';
      modal.insertBefore(installBtn, anchor);
    }

    if (!cacheBtn && supported()) {
      cacheBtn = makeButton('pwa-cache-btn', pt('cache_clear'), function () {
        cacheBtn.disabled = true;
        clearCaches().then(function () { cacheBtn.disabled = false; });
      }, 'i-trash');
      modal.insertBefore(cacheBtn, anchor);
    }

    if (!iosHint) {
      iosHint = document.createElement('p');
      iosHint.id = 'pwa-ios-hint';
      iosHint.className = 'caption';
      iosHint.style.display = 'none';
      iosHint.style.margin = 'var(--sp-1) 0';
      modal.insertBefore(iosHint, anchor);
    }

    syncInstallUI();
  }

  function refreshLabels() {
    if (installBtn) {
      installBtn.querySelector('span').textContent = pt('install');
      installBtn.title = pt('install_hint');
    }
    if (cacheBtn) cacheBtn.querySelector('span').textContent = pt('cache_clear');
    if (iosHint && iosHint.style.display !== 'none') iosHint.textContent = pt('install_ios_hint');
  }

  function syncDisplayMode() {
    document.documentElement.setAttribute('data-display-mode', isStandalone() ? 'standalone' : 'browser');
  }

  function checkForUpdate() {
    if (!swRegistration) return;
    const now = Date.now();
    if (now - lastUpdateCheck < UPDATE_CHECK_INTERVAL) return;
    lastUpdateCheck = now;
    swRegistration.update().catch(function () {});
  }

  function register() {
    if (!supported()) return;
    navigator.serviceWorker.register(SW_FILE, { scope: './' }).then(function (registration) {
      swRegistration = registration;
      lastUpdateCheck = Date.now();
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
      if (refreshing) { window.location.reload(); return; }
      updateWorker = null;
      buildSettingsControls();
    });
  }

  function initPWA() {
    if (pwaReady) return;
    pwaReady = true;
    buildSettingsControls();
    syncDisplayMode();

    window.addEventListener('beforeinstallprompt', function (e) {
      e.preventDefault();
      deferredPrompt = e;
      buildSettingsControls();
      syncInstallUI();
    });

    window.addEventListener('appinstalled', function () {
      deferredPrompt = null;
      storage.remove(INSTALL_DISMISS_KEY);
      syncInstallUI();
      notify(pt('installed'));
    });

    window.addEventListener('nikita:langchange', function () { refreshLabels(); });

    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible') checkForUpdate();
    });
    setInterval(checkForUpdate, UPDATE_CHECK_INTERVAL);

    if (window.matchMedia) {
      const mq = window.matchMedia('(display-mode: standalone)');
      const onChange = function () { syncDisplayMode(); syncInstallUI(); };
      if (mq.addEventListener) mq.addEventListener('change', onChange);
      else if (mq.addListener) mq.addListener(onChange);
    }

    if (document.readyState === 'complete') register();
    else window.addEventListener('load', register, { once: true });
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
