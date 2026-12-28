const THEME_IDS = ['light', 'dark'];
const THEME_LEGACY_KEY = 'nikitaai_theme';

const THEME_LEX = {
  ru: {
    theme_group: 'Тема оформления',
    toast_theme_updated: 'Тема обновлена',
    theme_light: 'Светлая',
    theme_dark: 'Тёмная'
  },
  en: {
    theme_group: 'Appearance theme',
    toast_theme_updated: 'Theme updated',
    theme_light: 'Light',
    theme_dark: 'Dark'
  }
};

let themeGridEl = null;

function themeT(key) {
  const l = typeof currentLang !== 'undefined' && currentLang === 'en' ? 'en' : 'ru';
  if (typeof translations !== 'undefined' && translations[l] && translations[l][key]) return translations[l][key];
  return THEME_LEX[l][key] || key;
}

function currentThemeId() {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

function themeTiles() {
  return Array.prototype.slice.call(document.querySelectorAll('.theme-tile'));
}

function themeRoving(tiles, index) {
  tiles.forEach(function (tile, i) {
    tile.tabIndex = i === index ? 0 : -1;
  });
}

function syncThemeTiles() {
  const tiles = themeTiles();
  if (!tiles.length) return;
  const current = currentThemeId();
  let activeIndex = -1;
  tiles.forEach(function (tile, i) {
    const value = tile.getAttribute('data-theme-val');
    const active = value === current;
    if (active) activeIndex = i;
    tile.classList.toggle('active', active);
    tile.setAttribute('role', 'radio');
    tile.setAttribute('aria-checked', active ? 'true' : 'false');
    tile.removeAttribute('aria-pressed');
    if (!tile.textContent.trim() && !tile.getAttribute('aria-label')) {
      tile.setAttribute('aria-label', themeT('theme_' + value));
    }
  });
  themeRoving(tiles, activeIndex >= 0 ? activeIndex : 0);
}

function syncThemeGroupLabel() {
  if (!themeGridEl) return;
  themeGridEl.setAttribute('aria-label', themeT('theme_group'));
}

function changeTheme(theme) {
  if (THEME_IDS.indexOf(theme) === -1) return;
  if (theme === currentThemeId()) {
    syncThemeTiles();
    return;
  }
  document.documentElement.dataset.theme = theme;
  store.set(theme);
  syncThemeIcon();
  if (typeof toast === 'function') toast('success', themeT('toast_theme_updated'));
  else if (typeof showToast === 'function') showToast(themeT('toast_theme_updated'));
}

function themeColumns(tiles) {
  if (!tiles.length) return 1;
  const top = tiles[0].offsetTop;
  let columns = 0;
  for (let i = 0; i < tiles.length; i++) {
    if (tiles[i].offsetTop === top) columns++;
    else break;
  }
  return Math.max(1, columns);
}

function onThemeGridKeydown(e) {
  const tiles = themeTiles();
  if (!tiles.length) return;
  const active = document.activeElement;
  const tile = active && active.closest ? active.closest('.theme-tile') : null;
  const index = tile ? tiles.indexOf(tile) : -1;
  if (index < 0) return;

  if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') {
    e.preventDefault();
    changeTheme(tiles[index].getAttribute('data-theme-val'));
    return;
  }

  const keys = ['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp', 'Home', 'End'];
  if (keys.indexOf(e.key) === -1) return;
  e.preventDefault();
  const columns = themeColumns(tiles);
  let next = index;
  if (e.key === 'ArrowRight') next = Math.min(index + 1, tiles.length - 1);
  else if (e.key === 'ArrowLeft') next = Math.max(index - 1, 0);
  else if (e.key === 'ArrowDown') next = Math.min(index + columns, tiles.length - 1);
  else if (e.key === 'ArrowUp') next = Math.max(index - columns, 0);
  else if (e.key === 'Home') next = 0;
  else if (e.key === 'End') next = tiles.length - 1;
  themeRoving(tiles, next);
  tiles[next].focus();
  changeTheme(tiles[next].getAttribute('data-theme-val'));
}

function setupThemeGrid() {
  const grid = document.querySelector('.theme-grid');
  if (!grid || grid === themeGridEl) return;
  themeGridEl = grid;
  grid.setAttribute('role', 'radiogroup');
  syncThemeGroupLabel();
  grid.addEventListener('keydown', onThemeGridKeydown);
  syncThemeTiles();
}

function migrateLegacyTheme() {
  if (store.get()) return;
  const legacy = storage.get(THEME_LEGACY_KEY);
  if (!legacy) return;
  const next = legacy === 'light' ? 'light' : 'dark';
  store.set(next);
  document.documentElement.dataset.theme = next;
  storage.remove(THEME_LEGACY_KEY);
  syncThemeIcon();
}

const themeObserver = new MutationObserver(function () {
  syncThemeTiles();
  try {
    window.dispatchEvent(new CustomEvent('nikita:themechange', { detail: { theme: currentThemeId() } }));
  } catch (e) {}
});
themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

window.addEventListener('nikita:langchange', function () {
  syncThemeGroupLabel();
  syncThemeTiles();
});

window.addEventListener('storage', function (e) {
  if (e.key !== null && e.key !== 'theme') return;
  const raw = e.key === null ? null : e.newValue;
  const next = THEME_IDS.indexOf(raw) !== -1 ? raw
    : (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  if (next === currentThemeId()) return;
  document.documentElement.dataset.theme = next;
  syncThemeIcon();
});

(function initThemes() {
  migrateLegacyTheme();
  setupThemeGrid();
  syncThemeTiles();
  if (!themeGridEl) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function () {
        setupThemeGrid();
        syncThemeTiles();
      }, { once: true });
    } else {
      setupThemeGrid();
      syncThemeTiles();
    }
  }
})();
