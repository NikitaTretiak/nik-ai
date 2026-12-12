let currentTheme = storage.get('nikitaai_theme') || 'nikita';

function setTheme(theme) {
    currentTheme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    storage.set('nikitaai_theme', theme);

    document.querySelectorAll('.theme-tile').forEach(tile => {
        if (tile.getAttribute('data-theme-val') === theme) {
            tile.classList.add('active');
        } else {
            tile.classList.remove('active');
        }
    });
}

function changeTheme(theme) {
    setTheme(theme);
    if (typeof showToast === 'function') {
        showToast(t('toast_theme_updated'));
    }
}