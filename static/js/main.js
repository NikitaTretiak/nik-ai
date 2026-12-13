const sidebar = document.getElementById('sidebar');
const sidebarOverlay = document.getElementById('sidebar-overlay');
const settingsModal = document.getElementById('settings-modal');
const studioPromptInput = document.getElementById('studio-prompt-input');
const APP_MODE_KEY = 'nikitaai_mode';
const APP_MODAL_IDS = ['model-picker-modal', 'studio-model-modal', 'lightbox-modal', 'settings-modal'];
const APP_TOAST_LIMIT = 4;
const APP_TOAST_LIFE = 3000;
const APP_TOAST_ACTION_LIFE = 7000;
const APP_ERROR_THROTTLE = 6000;

const MAIN_LEX = {
  ru: {
    app_error: 'Что-то пошло не так — попробуйте ещё раз',
    app_offline: 'Интернет отключён',
    app_online: 'Соединение восстановлено',
    app_menu: 'Список чатов',
    app_close: 'Закрыть',
    app_preview: 'Просмотр изображения',
    app_dismiss: 'Скрыть уведомление',
    app_title: 'Nikita AI Hub | Персональная AI-студия',
    app_description: 'Nikita AI Hub — персональная AI-студия: чат с передовыми нейросетями и генерация изображений. Бесплатно, прямо в браузере.'
  },
  en: {
    app_error: 'Something went wrong — please try again',
    app_offline: 'You are offline',
    app_online: 'Back online',
    app_menu: 'Chat list',
    app_close: 'Close',
    app_preview: 'Image preview',
    app_dismiss: 'Dismiss notification',
    app_title: 'Nikita AI Hub | Next-Gen AI Studio',
    app_description: 'Nikita AI Hub — a personal AI studio: chat with frontier models and generate images. Free, right in your browser.'
  }
};

let currentAppMode = storage.get(APP_MODE_KEY) === 'studio' ? 'studio' : 'chat';
let appReady = false;
let appViewportRaf = 0;
let appModalStack = [];
let appModalFocus = {};
let appLastLang = 'ru';
let appLastError = 0;
let appTouchStart = null;

function mt(key) {
  const l = typeof currentLang !== 'undefined' && currentLang === 'en' ? 'en' : 'ru';
  if (typeof translations !== 'undefined' && translations[l] && translations[l][key]) return translations[l][key];
  return MAIN_LEX[l][key] || key;
}

function appIsMobile() {
  return !!(window.matchMedia && window.matchMedia('(max-width: 768px)').matches);
}

function showToast(message, isError = false, action = null) {
  const container = document.getElementById('toast-container');
  if (!container) return null;
  container.setAttribute('role', 'status');
  container.setAttribute('aria-live', 'polite');
  while (container.children.length >= APP_TOAST_LIMIT) container.removeChild(container.firstElementChild);

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.setAttribute('role', isError ? 'alert' : 'status');
  Object.assign(toast.style, { display: 'flex', alignItems: 'flex-start', gap: '8px', maxWidth: '320px' });
  if (isError) toast.style.borderColor = 'var(--error)';

  const icon = document.createElement('span');
  Object.assign(icon.style, { display: 'inline-flex', flexShrink: '0', marginTop: '1px', color: isError ? 'var(--error)' : 'var(--accent-blue)' });
  icon.innerHTML = isError
    ? '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 8v4M12 16h.01"/></svg>'
    : '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M20 6L9 17l-5-5"/></svg>';

  const text = document.createElement('span');
  Object.assign(text.style, { flex: '1', minWidth: '0', overflowWrap: 'anywhere' });
  text.textContent = String(message == null ? '' : message);

  toast.append(icon, text);

  let removeTimer = null;
  function dismiss() {
    if (removeTimer) clearTimeout(removeTimer);
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(-10px)';
    setTimeout(function () {
      if (toast.parentNode) toast.parentNode.removeChild(toast);
    }, 260);
  }

  if (action && typeof action.onClick === 'function') {
    toast.style.animation = 'slideIn 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
    const actionBtn = document.createElement('button');
    actionBtn.type = 'button';
    actionBtn.className = 'copy-btn';
    Object.assign(actionBtn.style, {
      flexShrink: '0',
      color: 'var(--accent-blue)',
      border: '1px solid var(--accent-blue)',
      borderRadius: '6px',
      padding: '3px 8px',
      fontWeight: '600'
    });
    actionBtn.textContent = action.label || 'OK';
    actionBtn.addEventListener('click', function () {
      dismiss();
      action.onClick();
    });
    toast.appendChild(actionBtn);
    removeTimer = setTimeout(dismiss, APP_TOAST_ACTION_LIFE);
    toast.addEventListener('mouseenter', function () {
      if (removeTimer) clearTimeout(removeTimer);
    });
    toast.addEventListener('mouseleave', function () {
      if (removeTimer) clearTimeout(removeTimer);
      removeTimer = setTimeout(dismiss, 2500);
    });
  } else {
    removeTimer = setTimeout(dismiss, APP_TOAST_LIFE);
  }

  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'copy-btn';
  close.style.flexShrink = '0';
  close.style.padding = '2px';
  close.style.color = 'var(--text-muted)';
  close.title = mt('app_dismiss');
  close.setAttribute('aria-label', mt('app_dismiss'));
  close.innerHTML = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>';
  close.addEventListener('click', dismiss);
  toast.appendChild(close);

  container.appendChild(toast);
  return toast;
}

function updateViewportHeight() {
  if (appViewportRaf) return;
  appViewportRaf = requestAnimationFrame(function () {
    appViewportRaf = 0;
    const viewport = window.visualViewport;
    const height = viewport ? viewport.height : window.innerHeight;
    document.documentElement.style.setProperty('--app-height', Math.round(height) + 'px');
    if (currentAppMode === 'chat' && typeof chatPinned !== 'undefined' && chatPinned && typeof scrollToBottom === 'function') {
      scrollToBottom(false);
    }
    syncSidebarA11y();
  });
}

function syncThemeColor() {
  const meta = document.querySelector('meta[name="theme-color"]');
  const styles = getComputedStyle(document.documentElement);
  const bg = styles.getPropertyValue('--bg-primary').trim();
  if (meta && bg) meta.setAttribute('content', bg);
  const theme = document.documentElement.getAttribute('data-theme');
  document.documentElement.style.colorScheme = theme === 'light' ? 'light' : 'dark';
}

function setAppMode(mode) {
  currentAppMode = mode === 'studio' ? 'studio' : 'chat';
  storage.set(APP_MODE_KEY, currentAppMode);
  const chatBtn = document.getElementById('mode-chat-btn');
  const studioBtn = document.getElementById('mode-studio-btn');
  const chatView = document.getElementById('chat-view');
  const studioView = document.getElementById('studio-view');
  const modelPickerBtn = document.getElementById('model-picker-btn');
  const isChat = currentAppMode === 'chat';

  if (chatBtn) {
    chatBtn.classList.toggle('active', isChat);
    chatBtn.setAttribute('aria-selected', isChat ? 'true' : 'false');
    chatBtn.tabIndex = isChat ? 0 : -1;
  }
  if (studioBtn) {
    studioBtn.classList.toggle('active', !isChat);
    studioBtn.setAttribute('aria-selected', isChat ? 'false' : 'true');
    studioBtn.tabIndex = isChat ? -1 : 0;
  }
  if (chatView) chatView.classList.toggle('active', isChat);
  if (studioView) studioView.classList.toggle('active', !isChat);
  if (modelPickerBtn) modelPickerBtn.style.display = isChat ? 'inline-flex' : 'none';

  if (isChat) {
    if (typeof syncComposer === 'function') syncComposer();
    if (typeof chatPinned !== 'undefined' && chatPinned && typeof scrollToBottom === 'function') scrollToBottom(false);
    if (typeof updateScrollButton === 'function') updateScrollButton();
  } else if (typeof renderStudioGallery === 'function') {
    renderStudioGallery();
  }
}

function syncSidebarA11y() {
  const menuBtn = document.getElementById('menu-btn');
  if (!sidebar) return;
  const mobile = appIsMobile();
  const open = sidebar.classList.contains('open');
  if (menuBtn) {
    menuBtn.setAttribute('aria-expanded', mobile && open ? 'true' : 'false');
    menuBtn.setAttribute('aria-controls', 'sidebar');
    menuBtn.setAttribute('aria-label', mt('app_menu'));
    menuBtn.title = mt('app_menu');
  }
  if (mobile) sidebar.setAttribute('aria-hidden', open ? 'false' : 'true');
  else sidebar.removeAttribute('aria-hidden');
}

function toggleSidebar() {
  if (!sidebar) return;
  if (sidebar.classList.contains('open')) closeSidebar();
  else openSidebar();
}

function openSidebar() {
  if (!sidebar) return;
  sidebar.classList.add('open');
  if (sidebarOverlay) sidebarOverlay.classList.add('show');
  syncSidebarA11y();
  if (appIsMobile()) {
    const focusable = sidebar.querySelector('input, button, [tabindex="0"]');
    if (focusable) focusable.focus();
  }
}

function closeSidebar() {
  if (!sidebar) return;
  const wasOpen = sidebar.classList.contains('open');
  sidebar.classList.remove('open');
  if (sidebarOverlay) sidebarOverlay.classList.remove('show');
  if (wasOpen && appIsMobile() && sidebar.contains(document.activeElement)) {
    const menuBtn = document.getElementById('menu-btn');
    if (menuBtn) menuBtn.focus();
  }
  syncSidebarA11y();
}

function openSettings() {
  if (typeof updateModal === 'function') updateModal();
  if (typeof setTheme === 'function' && typeof currentTheme !== 'undefined') setTheme(currentTheme);
  if (settingsModal) settingsModal.style.display = 'flex';
}

function closeSettings() {
  if (settingsModal) settingsModal.style.display = 'none';
}

function appModalCloser(id) {
  if (id === 'settings-modal') closeSettings();
  else if (id === 'model-picker-modal' && typeof closeModelPicker === 'function') closeModelPicker();
  else if (id === 'studio-model-modal' && typeof closeStudioModelPicker === 'function') closeStudioModelPicker();
  else if (id === 'lightbox-modal' && typeof closeLightbox === 'function') closeLightbox();
  else {
    const el = document.getElementById(id);
    if (el) el.style.display = 'none';
  }
}

function appFocusables(root) {
  const nodes = root.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])');
  return Array.prototype.filter.call(nodes, function (el) {
    return el.getClientRects().length > 0 && el.visibility !== 'hidden';
  });
}

function appActivateModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  if (appModalStack.indexOf(id) === -1) appModalStack.push(id);
  appModalFocus[id] = document.activeElement;
  modal.setAttribute('aria-hidden', 'false');
  const inner = modal.querySelector('.modal, .lightbox-content') || modal;
  const focusables = appFocusables(inner);
  const target = focusables.length ? focusables[0] : inner;
  if (target && typeof target.focus === 'function') {
    if (!target.hasAttribute('tabindex') && target === inner) inner.setAttribute('tabindex', '-1');
    setTimeout(function () {
      if (modal.style.display === 'flex') target.focus();
    }, 30);
  }
}

function appDeactivateModal(id) {
  const modal = document.getElementById(id);
  appModalStack = appModalStack.filter(function (entry) { return entry !== id; });
  const previous = appModalFocus[id];
  delete appModalFocus[id];
  if (!appModalStack.length && previous && previous.isConnected && typeof previous.focus === 'function') previous.focus();
  if (modal) modal.setAttribute('aria-hidden', 'true');
}

function setupModals() {
  APP_MODAL_IDS.forEach(function (id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    const heading = modal.querySelector('h2');
    if (heading) {
      if (!heading.id) heading.id = id + '-title';
      modal.setAttribute('aria-labelledby', heading.id);
    } else {
      modal.setAttribute('aria-label', mt('app_preview'));
    }
    const open = modal.style.display === 'flex';
    modal.setAttribute('aria-hidden', open ? 'false' : 'true');
    if (open) appActivateModal(id);
    const observer = new MutationObserver(function () {
      const isOpen = modal.style.display === 'flex';
      const tracked = appModalStack.indexOf(id) !== -1;
      if (isOpen && !tracked) appActivateModal(id);
      else if (!isOpen && tracked) appDeactivateModal(id);
    });
    observer.observe(modal, { attributes: true, attributeFilter: ['style'] });
  });
}

function setupTabs() {
  const switcher = document.querySelector('.mode-switch');
  const chatBtn = document.getElementById('mode-chat-btn');
  const studioBtn = document.getElementById('mode-studio-btn');
  const chatView = document.getElementById('chat-view');
  const studioView = document.getElementById('studio-view');
  if (switcher) switcher.setAttribute('role', 'tablist');
  if (chatBtn) {
    chatBtn.setAttribute('role', 'tab');
    chatBtn.setAttribute('aria-controls', 'chat-view');
  }
  if (studioBtn) {
    studioBtn.setAttribute('role', 'tab');
    studioBtn.setAttribute('aria-controls', 'studio-view');
  }
  if (chatView) {
    chatView.setAttribute('role', 'tabpanel');
    chatView.setAttribute('aria-labelledby', 'mode-chat-btn');
  }
  if (studioView) {
    studioView.setAttribute('role', 'tabpanel');
    studioView.setAttribute('aria-labelledby', 'mode-studio-btn');
  }
  if (switcher) {
    switcher.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      e.preventDefault();
      const next = currentAppMode === 'chat' ? 'studio' : 'chat';
      setAppMode(next);
      const btn = document.getElementById(next === 'chat' ? 'mode-chat-btn' : 'mode-studio-btn');
      if (btn) btn.focus();
    });
  }
}

function setupComposers() {
  const chatInput = document.getElementById('user-input');
  if (chatInput) {
    chatInput.addEventListener('input', function () {
      this.style.height = 'auto';
      this.style.height = Math.min(this.scrollHeight, 120) + 'px';
    });
    chatInput.addEventListener('focus', function () {
      setTimeout(updateViewportHeight, 250);
    });
    chatInput.addEventListener('blur', function () {
      setTimeout(updateViewportHeight, 250);
    });
  }
  if (studioPromptInput) {
    studioPromptInput.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' && e.keyCode !== 13) return;
      if (e.isComposing || e.keyCode === 229) return;
      if (e.shiftKey) return;
      e.preventDefault();
      e.stopPropagation();
      if (typeof toggleStudioGeneration === 'function') toggleStudioGeneration();
      else if (typeof generateStudioImage === 'function') generateStudioImage();
    });
    studioPromptInput.addEventListener('input', function () {
      this.style.height = 'auto';
      this.style.height = Math.min(this.scrollHeight, 140) + 'px';
    });
    studioPromptInput.addEventListener('focus', function () {
      setTimeout(updateViewportHeight, 250);
    });
  }
}

function setupGlobalKeys() {
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Tab' && appModalStack.length) {
      const id = appModalStack[appModalStack.length - 1];
      const modal = document.getElementById(id);
      if (!modal) return;
      const inner = modal.querySelector('.modal, .lightbox-content') || modal;
      const focusables = appFocusables(inner);
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && (document.activeElement === first || !inner.contains(document.activeElement))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (document.activeElement === last || !inner.contains(document.activeElement))) {
        e.preventDefault();
        first.focus();
      }
      return;
    }
    if (e.key === 'Escape') {
      if (appModalStack.length) {
        e.preventDefault();
        appModalCloser(appModalStack[appModalStack.length - 1]);
        return;
      }
      if (sidebar && sidebar.classList.contains('open')) closeSidebar();
    }
  });
}

function setupSwipe() {
  document.addEventListener('touchstart', function (e) {
    if (!appIsMobile() || appModalStack.length || !e.touches || e.touches.length !== 1) {
      appTouchStart = null;
      return;
    }
    const touch = e.touches[0];
    const open = sidebar && sidebar.classList.contains('open');
    if (!open && touch.clientX > 28) {
      appTouchStart = null;
      return;
    }
    appTouchStart = { x: touch.clientX, y: touch.clientY, open: !!open };
  }, { passive: true });

  document.addEventListener('touchend', function (e) {
    if (!appTouchStart || !e.changedTouches || !e.changedTouches.length) return;
    const touch = e.changedTouches[0];
    const dx = touch.clientX - appTouchStart.x;
    const dy = touch.clientY - appTouchStart.y;
    const state = appTouchStart;
    appTouchStart = null;
    if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.6) return;
    if (!state.open && dx > 0) openSidebar();
    else if (state.open && dx < 0) closeSidebar();
  }, { passive: true });
}

function setupObservers() {
  if (typeof MutationObserver === 'undefined') return;
  const themeObserver = new MutationObserver(syncThemeColor);
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  appLastLang = typeof currentLang !== 'undefined' ? currentLang : 'ru';
  const langObserver = new MutationObserver(function () {
    const lang = typeof currentLang !== 'undefined' ? currentLang : 'ru';
    if (lang === appLastLang) return;
    appLastLang = lang;
    applyLocalizedMeta();
    if (typeof refreshStudioUI === 'function') refreshStudioUI();
    if (typeof renderStudioModelCards === 'function') renderStudioModelCards();
    syncSidebarA11y();
  });
  langObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
}

function applyLocalizedMeta() {
  document.title = mt('app_title');
  const description = document.querySelector('meta[name="description"]');
  if (description) description.setAttribute('content', mt('app_description'));
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute('content', mt('app_title'));
  const ogDescription = document.querySelector('meta[property="og:description"]');
  if (ogDescription) ogDescription.setAttribute('content', mt('app_description'));
  const langBtn = document.getElementById('lang-btn');
  if (langBtn) langBtn.setAttribute('aria-label', typeof currentLang !== 'undefined' && currentLang === 'ru' ? 'Switch to English' : 'Переключить на русский');
}

function setupNetwork() {
  window.addEventListener('offline', function () {
    showToast(mt('app_offline'), true);
  });
  window.addEventListener('online', function () {
    showToast(mt('app_online'));
  });
}

function reportRuntimeError() {
  const now = Date.now();
  if (now - appLastError < APP_ERROR_THROTTLE) return;
  appLastError = now;
  try {
    showToast(mt('app_error'), true);
  } catch (e) {}
}

function setupErrorHandling() {
  window.addEventListener('error', function (e) {
    if (e && e.target && e.target !== window && e.target.tagName) return;
    reportRuntimeError();
  });
  window.addEventListener('unhandledrejection', function () {
    reportRuntimeError();
  });
}

function initApp() {
  if (appReady) return;
  appReady = true;
  if (typeof setTheme === 'function' && typeof currentTheme !== 'undefined') setTheme(currentTheme);
  syncThemeColor();
  if (typeof applyLanguage === 'function') applyLanguage();
  applyLocalizedMeta();
  if (typeof handleOAuthCallback === 'function') handleOAuthCallback();
  if (typeof loadChatsFromStorage === 'function') loadChatsFromStorage();
  if (typeof loadStudioGallery === 'function') loadStudioGallery();
  if (typeof updateHeaderModelButton === 'function') updateHeaderModelButton();
  if (typeof updateStudioModelButton === 'function') updateStudioModelButton();
  setupModals();
  setupTabs();
  setupComposers();
  setupGlobalKeys();
  setupSwipe();
  setupObservers();
  setupNetwork();
  setupErrorHandling();
  setAppMode(currentAppMode);
  syncSidebarA11y();
  updateViewportHeight();
}

if (typeof setTheme === 'function' && typeof currentTheme !== 'undefined') setTheme(currentTheme);
syncThemeColor();

window.addEventListener('resize', updateViewportHeight);
window.addEventListener('orientationchange', function () {
  setTimeout(updateViewportHeight, 180);
});
if (window.visualViewport) {
  window.visualViewport.addEventListener('resize', updateViewportHeight);
  window.visualViewport.addEventListener('scroll', updateViewportHeight);
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initApp, { once: true });
else initApp();