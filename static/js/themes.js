const THEME_KEY = 'nikitaai_theme';
const THEME_IDS = ['nikita', 'ocean', 'cyberpunk', 'oled', 'light'];
const THEME_META_COLORS = {
  nikita: '#0a0a0f',
  ocean: '#050b14',
  cyberpunk: '#0b0813',
  oled: '#000000',
  light: '#f8fafc'
};
const THEME_REVEAL_DURATION = 420;

const THEME_LEX = {
  ru: {
    theme_group: 'Тема оформления',
    toast_theme_updated: 'Тема обновлена',
    theme_nikita: 'Nikita Dark',
    theme_ocean: 'Midnight Ocean',
    theme_cyberpunk: 'Cyberpunk Neon',
    theme_oled: 'OLED Black',
    theme_light: 'Clean Light'
  },
  en: {
    theme_group: 'Appearance theme',
    toast_theme_updated: 'Theme updated',
    theme_nikita: 'Nikita Dark',
    theme_ocean: 'Midnight Ocean',
    theme_cyberpunk: 'Cyberpunk Neon',
    theme_oled: 'OLED Black',
    theme_light: 'Clean Light'
  }
};

let currentTheme = (function () {
  const saved = storage.get(THEME_KEY);
  return THEME_IDS.indexOf(saved) !== -1 ? saved : 'nikita';
})();
let themeGridEl = null;
let themeSurfaceReady = false;
let themeRevealBusy = false;
let themeOrigin = null;

function themeT(key) {
  const l = typeof currentLang !== 'undefined' && currentLang === 'en' ? 'en' : 'ru';
  if (typeof translations !== 'undefined' && translations[l] && translations[l][key]) return translations[l][key];
  return THEME_LEX[l][key] || key;
}

function themeTiles() {
  return Array.prototype.slice.call(document.querySelectorAll('.theme-tile'));
}

function themeReducedMotion() {
  return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
}

function themeResolvedColor(theme) {
  let value = '';
  try {
    value = getComputedStyle(document.documentElement).getPropertyValue('--bg-primary').trim();
  } catch (e) {}
  return value || THEME_META_COLORS[theme] || THEME_META_COLORS.nikita;
}

function applyThemeSurface(theme) {
  const root = document.documentElement;
  const color = themeResolvedColor(theme);
  root.style.backgroundColor = color;
  root.style.colorScheme = theme === 'light' ? 'light' : 'dark';
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', color);
  const tileMeta = document.querySelector('meta[name="msapplication-TileColor"]');
  if (tileMeta) tileMeta.setAttribute('content', color);
  const statusBar = document.querySelector('meta[name="apple-mobile-web-app-status-bar-style"]');
  if (statusBar) statusBar.setAttribute('content', theme === 'light' ? 'default' : 'black-translucent');
  themeSurfaceReady = true;
}

function themeRoving(tiles, index) {
  tiles.forEach(function (tile, i) {
    tile.tabIndex = i === index ? 0 : -1;
  });
}

function syncThemeTiles() {
  const tiles = themeTiles();
  if (!tiles.length) return;
  let activeIndex = -1;
  tiles.forEach(function (tile, i) {
    const value = tile.getAttribute('data-theme-val');
    const active = value === currentTheme;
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

function setTheme(theme) {
  if (THEME_IDS.indexOf(theme) === -1) theme = 'nikita';
  const root = document.documentElement;
  const applied = currentTheme === theme && root.getAttribute('data-theme') === theme && themeSurfaceReady;
  currentTheme = theme;
  if (applied) {
    syncThemeTiles();
    return;
  }
  root.setAttribute('data-theme', theme);
  applyThemeSurface(theme);
  storage.set(THEME_KEY, theme);
  syncThemeTiles();
  try {
    window.dispatchEvent(new CustomEvent('nikita:themechange', { detail: { theme: theme } }));
  } catch (e) {}
}

function ensureThemeRevealStyles() {
  if (document.getElementById('theme-reveal-style')) return;
  const style = document.createElement('style');
  style.id = 'theme-reveal-style';
  style.textContent = '::view-transition-old(root),::view-transition-new(root){animation:none;mix-blend-mode:normal;}::view-transition-old(root){z-index:0;}::view-transition-new(root){z-index:1;}';
  document.head.appendChild(style);
}

function themeRevealPossible(origin) {
  return !!origin &&
    typeof document.startViewTransition === 'function' &&
    !themeReducedMotion() &&
    !document.hidden &&
    !themeRevealBusy &&
    typeof document.documentElement.animate === 'function';
}

function runThemeReveal(origin, apply, done) {
  ensureThemeRevealStyles();
  themeRevealBusy = true;
  let transition = null;
  try {
    transition = document.startViewTransition(apply);
  } catch (e) {
    themeRevealBusy = false;
    apply();
    done();
    return;
  }
  let settled = false;
  function finish() {
    if (settled) return;
    settled = true;
    themeRevealBusy = false;
    done();
  }
  if (transition.ready && typeof transition.ready.then === 'function') {
    transition.ready.then(function () {
      const maxX = Math.max(origin.x, window.innerWidth - origin.x);
      const maxY = Math.max(origin.y, window.innerHeight - origin.y);
      const radius = Math.ceil(Math.sqrt(maxX * maxX + maxY * maxY));
      const at = origin.x + 'px ' + origin.y + 'px';
      try {
        document.documentElement.animate(
          { clipPath: ['circle(0px at ' + at + ')', 'circle(' + radius + 'px at ' + at + ')'] },
          {
            duration: THEME_REVEAL_DURATION,
            easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
            pseudoElement: '::view-transition-new(root)'
          }
        );
      } catch (e) {}
    }).catch(function () {});
  }
  if (transition.finished && typeof transition.finished.then === 'function') {
    transition.finished.then(finish).catch(finish);
  } else {
    setTimeout(finish, THEME_REVEAL_DURATION + 80);
  }
}

function changeTheme(theme) {
  if (THEME_IDS.indexOf(theme) === -1) return;
  if (theme === currentTheme) {
    syncThemeTiles();
    themeOrigin = null;
    return;
  }
  const origin = themeOrigin;
  themeOrigin = null;
  const apply = function () { setTheme(theme); };
  const notify = function () {
    if (typeof showToast === 'function') showToast(themeT('toast_theme_updated'));
  };
  if (!themeRevealPossible(origin)) {
    apply();
    notify();
    return;
  }
  runThemeReveal(origin, apply, notify);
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
    const rect = tiles[index].getBoundingClientRect();
    themeOrigin = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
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
  themeOrigin = null;
  themeRoving(tiles, next);
  tiles[next].focus();
  setTheme(tiles[next].getAttribute('data-theme-val'));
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

document.addEventListener('pointerdown', function (e) {
  const tile = e.target && e.target.closest ? e.target.closest('.theme-tile') : null;
  if (!tile) return;
  themeOrigin = { x: e.clientX, y: e.clientY };
}, true);

document.addEventListener('keydown', function (e) {
  if (e.key !== 'Enter' && e.key !== ' ' && e.key !== 'Spacebar') return;
  const tile = e.target && e.target.closest ? e.target.closest('.theme-tile') : null;
  if (!tile) return;
  const rect = tile.getBoundingClientRect();
  themeOrigin = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
}, true);

window.addEventListener('nikita:langchange', function () {
  syncThemeGroupLabel();
  syncThemeTiles();
});

window.addEventListener('storage', function (e) {
  if (e.key !== null && e.key !== THEME_KEY) return;
  const raw = e.key === null ? null : e.newValue;
  const next = THEME_IDS.indexOf(raw) !== -1 ? raw : 'nikita';
  if (next === currentTheme) return;
  themeOrigin = null;
  setTheme(next);
});

(function initThemes() {
  setTheme(currentTheme);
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