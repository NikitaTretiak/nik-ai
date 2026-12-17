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
    app_ok: 'ОК',
    app_notifications: 'Уведомления',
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
    app_ok: 'OK',
    app_notifications: 'Notifications',
    app_title: 'Nikita AI Hub | Next-Gen AI Studio',
    app_description: 'Nikita AI Hub — a personal AI studio: chat with frontier models and generate images. Free, right in your browser.'
  }
};

let currentAppMode = storage.get(APP_MODE_KEY) === 'studio' ? 'studio' : 'chat';
let appReady = false;
let appViewportRaf = 0;
let appModalStack = [];
let appModalFocus = {};
let appLastError = 0;
let appTouchStart = null;
let appInerted = new Set();
let appScrollLocked = false;
let appPrevBodyStyle = null;
let appLastToast = null;

function mt(key) {
  const l = typeof currentLang !== 'undefined' && currentLang === 'en' ? 'en' : 'ru';
  if (typeof translations !== 'undefined' && translations[l] && translations[l][key]) return translations[l][key];
  return MAIN_LEX[l][key] || key;
}

function appIsMobile() {
  return !!(window.matchMedia && window.matchMedia('(max-width: 768px)').matches);
}

function appSetAttr(el, name, value) {
  if (el && el.getAttribute(name) !== value) el.setAttribute(name, value);
}

function appVisible(el) {
  if (!el || !el.isConnected) return false;
  if (el.closest('[inert]')) return false;
  if (typeof el.checkVisibility === 'function') {
    try {
      return el.checkVisibility({ checkVisibilityCSS: true, checkOpacity: false });
    } catch (e) {}
  }
  if (!el.getClientRects().length) return false;
  let node = el;
  while (node && node !== document.documentElement) {
    const style = getComputedStyle(node);
    if (style.display === 'none' || style.visibility === 'hidden') return false;
    node = node.parentElement;
  }
  return true;
}

function appFocusables(root) {
  if (!root) return [];
  const nodes = root.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])');
  return Array.prototype.filter.call(nodes, function (el) {
    if (el.getAttribute('aria-hidden') === 'true') return false;
    if (el.closest('[aria-hidden="true"]')) return false;
    const fieldset = el.closest('fieldset[disabled]');
    if (fieldset) {
      const legend = fieldset.querySelector('legend');
      if (!legend || !legend.contains(el)) return false;
    }
    return appVisible(el);
  });
}

function appSyncScrollLock(on) {
  if (on === appScrollLocked) return;
  appScrollLocked = on;
  const body = document.body;
  if (on) {
    appPrevBodyStyle = {
      overflow: body.style.overflow,
      paddingRight: body.style.paddingRight,
      touchAction: body.style.touchAction
    };
    const gap = window.innerWidth - document.documentElement.clientWidth;
    body.style.overflow = 'hidden';
    if (gap > 0) body.style.paddingRight = gap + 'px';
    body.style.touchAction = 'none';
  } else if (appPrevBodyStyle) {
    body.style.overflow = appPrevBodyStyle.overflow;
    body.style.paddingRight = appPrevBodyStyle.paddingRight;
    body.style.touchAction = appPrevBodyStyle.touchAction;
    appPrevBodyStyle = null;
  }
}

function appSyncIsolation() {
  const topId = appModalStack.length ? appModalStack[appModalStack.length - 1] : null;
  const topModal = topId ? document.getElementById(topId) : null;
  const sidebarOpen = !!(appIsMobile() && sidebar && sidebar.classList.contains('open'));
  const targets = [];
  if (topModal) targets.push(topModal);
  if (sidebarOpen) targets.push(sidebar);

  const desired = new Set();
  if (targets.length) {
    const exempt = [sidebar, sidebarOverlay, document.getElementById('toast-container')].filter(Boolean);
    targets.forEach(function (target) { exempt.push(target); });
    targets.forEach(function (target) {
      let node = target;
      while (node && node !== document.body && node.parentElement) {
        const parent = node.parentElement;
        Array.prototype.forEach.call(parent.children, function (sibling) {
          if (sibling === node || exempt.indexOf(sibling) !== -1) return;
          const tag = sibling.tagName;
          if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'LINK' || tag === 'META' || tag === 'TEMPLATE' || tag === 'NOSCRIPT') return;
          desired.add(sibling);
        });
        node = parent;
      }
    });
    desired.forEach(function (el) {
      for (let i = 0; i < targets.length; i++) {
        if (el.contains(targets[i])) { desired.delete(el); break; }
      }
    });
  }

  appInerted.forEach(function (el) {
    if (desired.has(el)) return;
    el.removeAttribute('inert');
    if (el.getAttribute('data-app-aria-hidden') === '1') {
      el.removeAttribute('aria-hidden');
      el.removeAttribute('data-app-aria-hidden');
    }
    appInerted.delete(el);
  });
  desired.forEach(function (el) {
    if (appInerted.has(el)) return;
    el.setAttribute('inert', '');
    if (!el.hasAttribute('aria-hidden')) {
      el.setAttribute('aria-hidden', 'true');
      el.setAttribute('data-app-aria-hidden', '1');
    }
    appInerted.add(el);
  });

  appSyncScrollLock(targets.length > 0);
}

function showToast(message, isError = false, action = null) {
  const container = document.getElementById('toast-container');
  if (!container) return null;
  appSetAttr(container, 'role', 'region');
  appSetAttr(container, 'aria-label', mt('app_notifications'));
  appSetAttr(container, 'aria-live', 'polite');

  const text = String(message == null ? '' : message);
  const key = (isError ? '1' : '0') + '|' + text + '|' + (action && action.label ? action.label : '');
  if (appLastToast && appLastToast.key === key && appLastToast.el.isConnected && appLastToast.el._appToast) {
    appLastToast.el._appToast.restart();
    return appLastToast.el;
  }

  while (container.children.length >= APP_TOAST_LIMIT) {
    const oldest = container.firstElementChild;
    if (oldest && oldest._appToast) oldest._appToast.destroy();
    else container.removeChild(oldest);
  }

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

  const body = document.createElement('span');
  Object.assign(body.style, { flex: '1', minWidth: '0', overflowWrap: 'anywhere' });
  body.textContent = text;
  toast.append(icon, body);

  let removeTimer = null;
  let dismissed = false;
  let hovered = false;
  let focused = false;
  const life = action && typeof action.onClick === 'function' ? APP_TOAST_ACTION_LIFE : APP_TOAST_LIFE;

  function clearTimer() {
    if (removeTimer) { clearTimeout(removeTimer); removeTimer = null; }
  }
  function schedule(ms) {
    clearTimer();
    if (!dismissed && !hovered && !focused) removeTimer = setTimeout(dismiss, ms);
  }
  function remove() {
    if (toast.parentNode) toast.parentNode.removeChild(toast);
  }
  function dismiss() {
    if (dismissed) return;
    dismissed = true;
    clearTimer();
    if (appLastToast && appLastToast.el === toast) appLastToast = null;
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(-10px)';
    setTimeout(remove, 260);
  }
  function destroy() {
    dismissed = true;
    clearTimer();
    if (appLastToast && appLastToast.el === toast) appLastToast = null;
    remove();
  }

  toast._appToast = { dismiss: dismiss, destroy: destroy, restart: function () { schedule(life); } };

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
    actionBtn.textContent = action.label || mt('app_ok');
    actionBtn.addEventListener('click', function () {
      dismiss();
      action.onClick();
    });
    toast.appendChild(actionBtn);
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

  toast.addEventListener('mouseenter', function () { hovered = true; clearTimer(); });
  toast.addEventListener('mouseleave', function () { hovered = false; schedule(life); });
  toast.addEventListener('focusin', function () { focused = true; clearTimer(); });
  toast.addEventListener('focusout', function () {
    focused = false;
    if (!toast.contains(document.activeElement)) schedule(life);
  });

  container.appendChild(toast);
  appLastToast = { key: key, el: toast };
  schedule(life);
  return toast;
}

function appSyncChatScroll() {
  if (currentAppMode === 'chat' && typeof chatPinned !== 'undefined' && chatPinned && typeof scrollToBottom === 'function') {
    scrollToBottom(false);
  }
}

function updateViewportHeight() {
  if (appViewportRaf) return;
  appViewportRaf = requestAnimationFrame(function () {
    appViewportRaf = 0;
    const viewport = window.visualViewport;
    const height = viewport ? viewport.height : window.innerHeight;
    const offset = viewport ? viewport.offsetTop : 0;
    document.documentElement.style.setProperty('--app-height', Math.round(height) + 'px');
    document.documentElement.style.setProperty('--app-offset-top', Math.round(offset) + 'px');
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
  const next = mode === 'studio' ? 'studio' : 'chat';
  const changed = next !== currentAppMode;
  currentAppMode = next;
  if (changed) storage.set(APP_MODE_KEY, currentAppMode);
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
  if (chatView) {
    chatView.classList.toggle('active', isChat);
    if (isChat) { chatView.removeAttribute('hidden'); chatView.removeAttribute('inert'); }
    else { chatView.setAttribute('hidden', ''); chatView.setAttribute('inert', ''); }
  }
  if (studioView) {
    studioView.classList.toggle('active', !isChat);
    if (isChat) { studioView.setAttribute('hidden', ''); studioView.setAttribute('inert', ''); }
    else { studioView.removeAttribute('hidden'); studioView.removeAttribute('inert'); }
  }
  if (modelPickerBtn) modelPickerBtn.style.display = isChat ? 'inline-flex' : 'none';

  if (isChat) {
    if (typeof syncComposer === 'function') syncComposer();
    appSyncChatScroll();
    if (typeof updateScrollButton === 'function') updateScrollButton();
  } else if (typeof renderStudioGallery === 'function') {
    renderStudioGallery();
  }
}

function syncSidebarA11y() {
  if (!sidebar) return;
  const menuBtn = document.getElementById('menu-btn');
  const mobile = appIsMobile();
  const open = sidebar.classList.contains('open');
  if (menuBtn) {
    appSetAttr(menuBtn, 'aria-expanded', mobile && open ? 'true' : 'false');
    appSetAttr(menuBtn, 'aria-controls', 'sidebar');
    appSetAttr(menuBtn, 'aria-label', mt('app_menu'));
    if (menuBtn.title !== mt('app_menu')) menuBtn.title = mt('app_menu');
  }
  if (mobile) appSetAttr(sidebar, 'aria-hidden', open ? 'false' : 'true');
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
  appSyncIsolation();
  if (appIsMobile()) {
    const focusables = appFocusables(sidebar);
    if (focusables.length) focusables[0].focus();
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
  appSyncIsolation();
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

function appActivateModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  if (appModalStack.indexOf(id) === -1) {
    appModalStack.push(id);
    appModalFocus[id] = document.activeElement;
  }
  modal.setAttribute('aria-hidden', 'false');
  appSyncIsolation();
  const inner = modal.querySelector('.modal, .lightbox-content') || modal;
  const focusables = appFocusables(inner);
  const target = focusables.length ? focusables[0] : inner;
  if (target && typeof target.focus === 'function') {
    if (target === inner && !inner.hasAttribute('tabindex')) inner.setAttribute('tabindex', '-1');
    setTimeout(function () {
      if (modal.style.display === 'flex' && appModalStack[appModalStack.length - 1] === id) target.focus();
    }, 30);
  }
}

function appDeactivateModal(id) {
  const modal = document.getElementById(id);
  appModalStack = appModalStack.filter(function (entry) { return entry !== id; });
  const previous = appModalFocus[id];
  delete appModalFocus[id];
  if (modal) modal.setAttribute('aria-hidden', 'true');
  appSyncIsolation();
  if (previous && previous.isConnected && typeof previous.focus === 'function' && appVisible(previous)) {
    previous.focus();
    return;
  }
  if (appModalStack.length) {
    const topId = appModalStack[appModalStack.length - 1];
    const top = document.getElementById(topId);
    const inner = top ? (top.querySelector('.modal, .lightbox-content') || top) : null;
    const focusables = appFocusables(inner);
    if (focusables.length) focusables[0].focus();
  }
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
  appSyncIsolation();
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
      let next = null;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') next = currentAppMode === 'chat' ? 'studio' : 'chat';
      else if (e.key === 'Home') next = 'chat';
      else if (e.key === 'End') next = 'studio';
      else return;
      e.preventDefault();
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
    chatInput.addEventListener('focus', function () { setTimeout(updateViewportHeight, 250); });
    chatInput.addEventListener('blur', function () { setTimeout(updateViewportHeight, 250); });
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
    studioPromptInput.addEventListener('focus', function () { setTimeout(updateViewportHeight, 250); });
    studioPromptInput.addEventListener('blur', function () { setTimeout(updateViewportHeight, 250); });
  }
}

function appTrapFocus(e, inner) {
  const focusables = appFocusables(inner);
  if (!focusables.length) return;
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  const active = document.activeElement;
  if (e.shiftKey && (active === first || !inner.contains(active))) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && (active === last || !inner.contains(active))) {
    e.preventDefault();
    first.focus();
  }
}

function setupGlobalKeys() {
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Tab') {
      if (appModalStack.length) {
        const id = appModalStack[appModalStack.length - 1];
        const modal = document.getElementById(id);
        if (!modal) return;
        appTrapFocus(e, modal.querySelector('.modal, .lightbox-content') || modal);
        return;
      }
      if (appIsMobile() && sidebar && sidebar.classList.contains('open')) {
        appTrapFocus(e, sidebar);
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
    const state = appTouchStart;
    appTouchStart = null;
    if (!appIsMobile() || appModalStack.length) return;
    const touch = e.changedTouches[0];
    const dx = touch.clientX - state.x;
    const dy = touch.clientY - state.y;
    if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.6) return;
    if (!state.open && dx > 0) openSidebar();
    else if (state.open && dx < 0) closeSidebar();
  }, { passive: true });
}

function setupObservers() {
  if (typeof MutationObserver !== 'undefined') {
    const themeObserver = new MutationObserver(syncThemeColor);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  }
  window.addEventListener('nikita:langchange', function () {
    syncSidebarA11y();
    applyLocalizedMeta();
  });
  if (window.matchMedia) {
    const mq = window.matchMedia('(max-width: 768px)');
    const onChange = function () {
      if (!appIsMobile()) closeSidebar();
      syncSidebarA11y();
      appSyncIsolation();
      updateViewportHeight();
    };
    if (mq.addEventListener) mq.addEventListener('change', onChange);
    else if (mq.addListener) mq.addListener(onChange);
  }
  if (sidebarOverlay) sidebarOverlay.addEventListener('click', closeSidebar);
}

function applyLocalizedMeta() {
  document.title = mt('app_title');
  const description = document.querySelector('meta[name="description"]');
  if (description) description.setAttribute('content', mt('app_description'));
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute('content', mt('app_title'));
  const ogDescription = document.querySelector('meta[property="og:description"]');
  if (ogDescription) ogDescription.setAttribute('content', mt('app_description'));
}

function setupNetwork() {
  window.addEventListener('offline', function () { showToast(mt('app_offline'), true); });
  window.addEventListener('online', function () { showToast(mt('app_online')); });
  if (typeof navigator !== 'undefined' && navigator.onLine === false) showToast(mt('app_offline'), true);
}

function appBenignRejection(reason) {
  if (!reason) return true;
  const name = reason.name || '';
  if (name === 'AbortError' || name === 'TimeoutError') return true;
  if (reason.code === 'aborted') return true;
  if (name === 'NotAllowedError' && /clipboard/i.test(String(reason.message || ''))) return true;
  return false;
}

function reportRuntimeError() {
  const now = Date.now();
  if (now - appLastError < APP_ERROR_THROTTLE) return;
  appLastError = now;
  try { showToast(mt('app_error'), true); } catch (e) {}
}

function setupErrorHandling() {
  window.addEventListener('error', function (e) {
    if (e && e.target && e.target !== window && e.target.tagName) return;
    reportRuntimeError();
  });
  window.addEventListener('unhandledrejection', function (e) {
    if (appBenignRejection(e && e.reason)) return;
    reportRuntimeError();
  });
}

function initApp() {
  if (appReady) return;
  appReady = true;
  applyLocalizedMeta();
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
  applyLaunchParams();
}

function applyLaunchParams() {
  let params = null;
  try { params = new URLSearchParams(window.location.search); } catch (e) { return; }
  const mode = params.get('mode');
  const action = params.get('action');
  if (!mode && !action) return;
  if (mode === 'studio' || mode === 'chat') setAppMode(mode);
  if (action === 'new-chat' && typeof createNewChat === 'function') createNewChat();
  else if (action === 'models' && typeof openModelPicker === 'function') openModelPicker();
  else if (action === 'studio') setAppMode('studio');
  try {
    const url = new URL(window.location.href);
    url.searchParams.delete('mode');
    url.searchParams.delete('action');
    const query = url.searchParams.toString();
    window.history.replaceState({}, document.title, url.pathname + (query ? '?' + query : '') + url.hash);
  } catch (e) {}
}

if (typeof setTheme === 'function' && typeof currentTheme !== 'undefined') setTheme(currentTheme);
syncThemeColor();

window.addEventListener('resize', function () {
  updateViewportHeight();
  appSyncChatScroll();
});
window.addEventListener('orientationchange', function () {
  setTimeout(function () {
    updateViewportHeight();
    appSyncChatScroll();
  }, 180);
});
if (window.visualViewport) {
  window.visualViewport.addEventListener('resize', function () {
    updateViewportHeight();
    appSyncChatScroll();
  });
  window.visualViewport.addEventListener('scroll', updateViewportHeight);
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initApp, { once: true });
else initApp();