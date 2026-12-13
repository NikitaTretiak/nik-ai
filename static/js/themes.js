const THEME_KEY = 'nikitaai_theme';
const THEME_IDS = ['nikita', 'ocean', 'cyberpunk', 'oled', 'light'];
const THEME_META_COLORS = {
  nikita: '#0a0a0f',
  ocean: '#050b14',
  cyberpunk: '#0b0813',
  oled: '#000000',
  light: '#f8fafc'
};

let currentTheme = (function () {
  const saved = storage.get(THEME_KEY);
  return THEME_IDS.indexOf(saved) !== -1 ? saved : 'nikita';
})();

function setTheme(theme) {
  if (THEME_IDS.indexOf(theme) === -1) theme = 'nikita';
  currentTheme = theme;
  const root = document.documentElement;
  root.setAttribute('data-theme', theme);
  root.style.colorScheme = theme === 'light' ? 'light' : 'dark';
  storage.set(THEME_KEY, theme);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', THEME_META_COLORS[theme]);
  document.querySelectorAll('.theme-tile').forEach(function (tile) {
    const active = tile.getAttribute('data-theme-val') === theme;
    tile.classList.toggle('active', active);
    tile.setAttribute('aria-pressed', active ? 'true' : 'false');
  });
}

function changeTheme(theme) {
  if (THEME_IDS.indexOf(theme) === -1) return;
  setTheme(theme);
  if (typeof showToast === 'function') showToast(t('toast_theme_updated'));
}

(function initThemes() {
  setTheme(currentTheme);
  const grid = document.querySelector('.theme-grid');
  if (!grid) return;
  grid.addEventListener('keydown', function (e) {
    const keys = ['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp', 'Home', 'End'];
    if (keys.indexOf(e.key) === -1) return;
    const tiles = Array.prototype.slice.call(grid.querySelectorAll('.theme-tile'));
    const index = tiles.indexOf(document.activeElement);
    if (index < 0 || !tiles.length) return;
    e.preventDefault();
    let next = index;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = Math.min(index + 1, tiles.length - 1);
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = Math.max(index - 1, 0);
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = tiles.length - 1;
    tiles[next].focus();
  });
})();

window.addEventListener('storage', function (e) {
  if (e.key !== THEME_KEY || !e.newValue) return;
  if (THEME_IDS.indexOf(e.newValue) === -1 || e.newValue === currentTheme) return;
  setTheme(e.newValue);
});