const storage = {
    get: (key) => { try { return localStorage.getItem(key); } catch(e) { return null; } },
    set: (key, val) => { try { localStorage.setItem(key, val); } catch(e) {} },
    remove: (key) => { try { localStorage.removeItem(key); } catch(e) {} }
};

const session = {
    get: (key) => { try { return sessionStorage.getItem(key); } catch(e) { return null; } },
    set: (key, val) => { try { sessionStorage.setItem(key, val); } catch(e) {} },
    remove: (key) => { try { sessionStorage.removeItem(key); } catch(e) {} }
};

function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, c => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
}

const translations = {
    ru: {
        auth_connect: "Подключить",
        auth_connected: "Подключен",
        settings: "Настройки",
        new_chat: "Новый чат",
        chats: "Чаты",
        delete_chat: "Удалить чат",
        typing: "Печатает",
        welcome_msg: "Добро пожаловать в **Nikita AI Hub** — вашу персональную студию передового искусственного интеллекта. Выберите модель и начните работу.",
        input_placeholder: "Введите сообщение...",
        send: "Отправить",
        mode_chat: "Чат",
        mode_studio: "Студия",
        studio_prompt_placeholder: "Опишите изображение, которое хотите создать...",
        studio_aspect_ratio: "Формат:",
        studio_model_label: "Модель:",
        studio_generate: "Создать",
        studio_generating: "Создаем...",
        studio_gallery_title: "Галерея генераций",
        studio_clear_gallery: "Очистить галерею",
        confirm_clear_gallery: "Очистить всю галерею изображений?",
        toast_gallery_cleared: "Галерея очищена",
        toast_prompt_required: "Введите описание для картинки",
        toast_image_generated: "Изображение успешно создано!",
        toast_image_error: "Ошибка генерации изображения",
        download_hd: "Скачать в HD",
        modal_settings_title: "Настройки",
        model_explorer_title: "Каталог моделей",
        studio_model_explorer_title: "Графические нейросети",
        search_models_placeholder: "Поиск модели или провайдера...",
        cat_all: "Все",
        cat_flagship: "👑 Флагманы",
        cat_reasoning: "🧠 Рассуждения",
        cat_fast: "⚡ Быстрые",
        cat_code: "💻 Кодинг",
        cat_community: "🦈 Sharktide & Community",
        auth_status_disconnected: "Вы не подключены",
        auth_status_connected: "Вы подключены",
        modal_login: "Войти через Pollinations",
        modal_logout: "Выйти из аккаунта",
        modal_clear_chat: "Очистить текущий чат",
        modal_save_chat: "Сохранить чат как файл",
        modal_close: "Закрыть",
        source_code: "Исходный код (AGPL-3.0)",
        theme_label: "Тема оформления:",
        theme_nikita: "🌌 Nikita Dark",
        theme_ocean: "🦈 Midnight Ocean",
        theme_cyberpunk: "⚡ Cyberpunk Neon",
        theme_oled: "🖤 OLED Black",
        theme_light: "☀️ Clean Light",
        toast_theme_updated: "Тема обновлена",
        toast_security_error: "Ошибка безопасности: несовпадение state",
        toast_connecting: "Подключение...",
        toast_auth_error: "Ошибка авторизации",
        toast_connected: "Успешное подключение",
        toast_login_error: "Ошибка входа: ",
        toast_logged_out: "Вы вышли из аккаунта",
        toast_last_chat_error: "Нельзя удалить последний чат",
        confirm_delete_chat: "Удалить этот чат?",
        confirm_clear_chat: "Очистить текущий чат?",
        toast_chat_cleared: "Чат очищен",
        toast_model_updated: "Выбрана модель: ",
        copy: "Копировать",
        copied: "Скопировано",
        toast_copied: "Код скопирован",
        toast_copy_error: "Ошибка копирования",
        toast_auth_required: "Подключите аккаунт Pollinations",
        toast_request_error: "Ошибка запроса",
        empty_response: "Пустой ответ от модели",
        error_prefix: "Ошибка:",
        lang_switched: "Язык изменен на Русский 🇷🇺"
    },
    en: {
        auth_connect: "Connect",
        auth_connected: "Connected",
        settings: "Settings",
        new_chat: "New Chat",
        chats: "Chats",
        delete_chat: "Delete chat",
        typing: "Typing",
        welcome_msg: "Welcome to **Nikita AI Hub** — your next-generation personal AI studio. Select a model and start chatting.",
        input_placeholder: "Type a message...",
        send: "Send",
        mode_chat: "Chat",
        mode_studio: "Studio",
        studio_prompt_placeholder: "Describe the image you want to create...",
        studio_aspect_ratio: "Aspect Ratio:",
        studio_model_label: "Model:",
        studio_generate: "Generate",
        studio_generating: "Generating...",
        studio_gallery_title: "Generated Gallery",
        studio_clear_gallery: "Clear gallery",
        confirm_clear_gallery: "Clear all generated images?",
        toast_gallery_cleared: "Gallery cleared",
        toast_prompt_required: "Please enter an image prompt",
        toast_image_generated: "Image generated successfully!",
        toast_image_error: "Image generation error",
        download_hd: "Download HD",
        modal_settings_title: "Settings",
        model_explorer_title: "Model Explorer",
        studio_model_explorer_title: "Image Models",
        search_models_placeholder: "Search model or provider...",
        cat_all: "All",
        cat_flagship: "👑 Flagship",
        cat_reasoning: "🧠 Reasoning",
        cat_fast: "⚡ Fast",
        cat_code: "💻 Coding",
        cat_community: "🦈 Sharktide & Community",
        auth_status_disconnected: "Not connected",
        auth_status_connected: "Connected",
        modal_login: "Sign in with Pollinations",
        modal_logout: "Log out",
        modal_clear_chat: "Clear current chat",
        modal_save_chat: "Save chat as file",
        modal_close: "Close",
        source_code: "Source code (AGPL-3.0)",
        theme_label: "Theme:",
        theme_nikita: "🌌 Nikita Dark",
        theme_ocean: "🦈 Midnight Ocean",
        theme_cyberpunk: "⚡ Cyberpunk Neon",
        theme_oled: "🖤 OLED Black",
        theme_light: "☀️ Clean Light",
        toast_theme_updated: "Theme updated",
        toast_security_error: "Security error: state mismatch",
        toast_connecting: "Connecting...",
        toast_auth_error: "Authorization error",
        toast_connected: "Successfully connected",
        toast_login_error: "Login error: ",
        toast_logged_out: "You have logged out",
        toast_last_chat_error: "Cannot delete the last chat",
        confirm_delete_chat: "Delete this chat?",
        confirm_clear_chat: "Clear the current chat?",
        toast_chat_cleared: "Chat cleared",
        toast_model_updated: "Selected model: ",
        copy: "Copy",
        copied: "Copied",
        toast_copied: "Code copied",
        toast_copy_error: "Failed to copy",
        toast_auth_required: "Please connect your Pollinations account",
        toast_request_error: "Request error",
        empty_response: "Empty response from model",
        error_prefix: "Error:",
        lang_switched: "Language switched to English 🇬🇧"
    }
};

let currentLang = storage.get('nikitaai_lang') || (navigator.language && navigator.language.startsWith('ru') ? 'ru' : 'en');

function t(key) {
    return translations[currentLang][key] || key;
}

function setLanguage(lang) {
    currentLang = lang;
    storage.set('nikitaai_lang', lang);
    applyLanguage();
}

function toggleLanguage() {
    const nextLang = currentLang === 'ru' ? 'en' : 'ru';
    setLanguage(nextLang);
    if (typeof showToast === 'function') {
        showToast(t('lang_switched'));
    }
}

function applyLanguage() {
    document.documentElement.lang = currentLang;
    const langText = document.getElementById('lang-text');
    if (langText) {
        langText.textContent = currentLang === 'ru' ? 'RU 🇷🇺' : 'EN 🇬🇧';
    }

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[currentLang][key]) {
            el.textContent = translations[currentLang][key];
        }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (translations[currentLang][key]) {
            el.setAttribute('placeholder', translations[currentLang][key]);
        }
    });

    document.querySelectorAll('[data-i18n-title]').forEach(el => {
        const key = el.getAttribute('data-i18n-title');
        if (translations[currentLang][key]) {
            el.setAttribute('title', translations[currentLang][key]);
        }
    });

    if (typeof updateAuthButton === 'function') updateAuthButton();
    if (typeof updateModal === 'function') updateModal();
    if (typeof renderSidebar === 'function') renderSidebar();
    if (typeof renderModelCards === 'function') renderModelCards();
    if (typeof updateHeaderModelButton === 'function') updateHeaderModelButton();
}