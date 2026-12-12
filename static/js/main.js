const sidebar = document.getElementById('sidebar');
const sidebarOverlay = document.getElementById('sidebar-overlay');
const settingsModal = document.getElementById('settings-modal');

let currentAppMode = storage.get('nikitaai_mode') || 'chat';

function updateViewportHeight() {
    const vh = window.visualViewport ? window.visualViewport.height : window.innerHeight;
    document.documentElement.style.setProperty('--app-height', `${vh}px`);
    if (typeof chatContainer !== 'undefined' && chatContainer && currentAppMode === 'chat') {
        chatContainer.scrollTop = chatContainer.scrollHeight;
    }
}

window.addEventListener('resize', updateViewportHeight);
window.addEventListener('orientationchange', () => {
    setTimeout(updateViewportHeight, 150);
});
if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', updateViewportHeight);
    window.visualViewport.addEventListener('scroll', updateViewportHeight);
}

function setAppMode(mode) {
    currentAppMode = mode;
    storage.set('nikitaai_mode', mode);

    const chatBtn = document.getElementById('mode-chat-btn');
    const studioBtn = document.getElementById('mode-studio-btn');
    const chatView = document.getElementById('chat-view');
    const studioView = document.getElementById('studio-view');
    const modelPickerBtn = document.getElementById('model-picker-btn');

    if (mode === 'chat') {
        if (chatBtn) chatBtn.classList.add('active');
        if (studioBtn) studioBtn.classList.remove('active');
        if (chatView) chatView.classList.add('active');
        if (studioView) studioView.classList.remove('active');
        if (modelPickerBtn) modelPickerBtn.style.display = 'inline-flex';
        if (typeof chatContainer !== 'undefined' && chatContainer) {
            chatContainer.scrollTop = chatContainer.scrollHeight;
        }
    } else {
        if (studioBtn) studioBtn.classList.add('active');
        if (chatBtn) chatBtn.classList.remove('active');
        if (studioView) studioView.classList.add('active');
        if (chatView) chatView.classList.remove('active');
        if (modelPickerBtn) modelPickerBtn.style.display = 'none';
        if (typeof renderStudioGallery === 'function') {
            renderStudioGallery();
        }
    }
}

function toggleSidebar() {
    if (!sidebar) return;
    if (sidebar.classList.contains('open')) {
        closeSidebar();
    } else {
        openSidebar();
    }
}

function openSidebar() {
    if (sidebar) sidebar.classList.add('open');
    if (sidebarOverlay) sidebarOverlay.classList.add('show');
}

function closeSidebar() {
    if (sidebar) sidebar.classList.remove('open');
    if (sidebarOverlay) sidebarOverlay.classList.remove('show');
}

function openSettings() {
    if (typeof updateModal === 'function') updateModal();
    if (typeof setTheme === 'function') setTheme(currentTheme);
    if (settingsModal) settingsModal.style.display = 'flex';
}

function closeSettings() {
    if (settingsModal) settingsModal.style.display = 'none';
}

function showToast(message, isError = false) {
    const toastContainer = document.getElementById('toast-container');
    if (!toastContainer) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    if (isError) toast.style.borderColor = 'var(--error)';
    toast.textContent = message;
    toastContainer.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

if (typeof userInput !== 'undefined' && userInput) {
    userInput.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });

    userInput.addEventListener('input', function() {
        this.style.height = 'auto';
        this.style.height = Math.min(this.scrollHeight, 120) + 'px';
    });

    userInput.addEventListener('focus', () => {
        setTimeout(updateViewportHeight, 300);
    });
}

const studioPromptInput = document.getElementById('studio-prompt-input');
if (studioPromptInput) {
    studioPromptInput.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            generateStudioImage();
        }
    });

    studioPromptInput.addEventListener('input', function() {
        this.style.height = 'auto';
        this.style.height = Math.min(this.scrollHeight, 140) + 'px';
    });
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeSettings();
        closeModelPicker();
        closeStudioModelPicker();
        closeLightbox();
        closeSidebar();
    }
});

window.onload = () => {
    updateViewportHeight();
    if (typeof setTheme === 'function') setTheme(currentTheme);
    if (typeof applyLanguage === 'function') applyLanguage();
    if (typeof handleOAuthCallback === 'function') handleOAuthCallback();
    if (typeof loadChatsFromStorage === 'function') loadChatsFromStorage();
    if (typeof loadStudioGallery === 'function') loadStudioGallery();
    if (typeof updateHeaderModelButton === 'function') updateHeaderModelButton();
    if (typeof updateStudioModelButton === 'function') updateStudioModelButton();

    setAppMode(currentAppMode);
};