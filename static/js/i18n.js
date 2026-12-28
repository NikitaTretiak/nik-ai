const LANG_KEY = 'nikitaai_lang';
const STORAGE_NOTICE_THROTTLE = 8000;
let storageNoticeAt = 0;

const translations = {
  ru: {
    auth_connect: 'Подключить',
    auth_connected: 'Подключено',
    settings: 'Настройки',
    new_chat: 'Новый чат',
    chats: 'Чаты',
    delete_chat: 'Удалить чат',
    typing: 'Печатает',
    loading: 'Загрузка…',
    welcome_msg: 'Добро пожаловать в **Nikita AI Hub** — вашу персональную студию передового искусственного интеллекта. Выберите модель и начните работу.',
    input_placeholder: 'Введите сообщение...',
    send: 'Отправить',
    mode_chat: 'Чат',
    mode_studio: 'Студия',
    studio_prompt_placeholder: 'Опишите изображение, которое хотите создать...',
    studio_aspect_ratio: 'Формат:',
    studio_model_label: 'Модель:',
    studio_generate: 'Создать',
    studio_generating: 'Создаём...',
    studio_gallery_title: 'Галерея генераций',
    studio_clear_gallery: 'Очистить галерею',
    confirm_clear_gallery: 'Очистить всю галерею изображений?',
    toast_gallery_cleared: 'Галерея очищена',
    toast_prompt_required: 'Введите описание для картинки',
    toast_image_generated: 'Изображение успешно создано!',
    toast_image_error: 'Ошибка генерации изображения',
    download_hd: 'Скачать изображение',
    modal_settings_title: 'Настройки',
    model_explorer_title: 'Каталог моделей',
    studio_model_explorer_title: 'Графические нейросети',
    search_models_placeholder: 'Поиск модели или провайдера...',
    cat_all: 'Все',
    cat_flagship: 'Флагманы',
    cat_reasoning: 'Рассуждения',
    cat_fast: 'Быстрые',
    cat_code: 'Кодинг',
    cat_community: 'Sharktide & Community',
    auth_status_disconnected: 'Вы не подключены',
    auth_status_connected: 'Вы подключены',
    modal_login: 'Войти через Pollinations',
    modal_logout: 'Выйти из аккаунта',
    modal_clear_chat: 'Очистить текущий чат',
    modal_save_chat: 'Сохранить чат как файл',
    modal_close: 'Закрыть',
    source_code: 'Исходный код (AGPL-3.0)',
    theme_label: 'Тема оформления:',
    theme_light: 'Светлая',
    theme_dark: 'Тёмная',
    toast_theme_updated: 'Тема обновлена',
    toast_security_error: 'Ошибка безопасности: сессия входа не подтверждена',
    toast_connecting: 'Подключение...',
    toast_auth_error: 'Ошибка авторизации',
    toast_connected: 'Успешное подключение',
    toast_login_error: 'Ошибка входа: ',
    toast_logged_out: 'Вы вышли из аккаунта',
    toast_last_chat_error: 'Нельзя удалить последний чат',
    confirm_delete_chat: 'Удалить этот чат?',
    confirm_clear_chat: 'Очистить текущий чат?',
    toast_chat_cleared: 'Чат очищен',
    toast_model_updated: 'Выбрана модель: ',
    copy: 'Копировать',
    copied: 'Скопировано',
    toast_copied: 'Код скопирован',
    toast_copy_error: 'Ошибка копирования',
    toast_auth_required: 'Подключите аккаунт Pollinations',
    toast_request_error: 'Ошибка запроса',
    empty_response: 'Пустой ответ от модели',
    error_prefix: 'Ошибка: ',
    lang_switched: 'Язык изменён на русский',
    lang_label_ru: 'RU',
    lang_label_en: 'EN',
    lang_switch_to_en: 'Switch to English',
    lang_switch_to_ru: 'Переключить на русский',
    storage_quota: 'Хранилище переполнено — изменения не сохраняются',
    storage_unavailable: 'Хранилище недоступно в этом браузере',
    auth_insecure: 'Вход доступен только в защищённом контексте (HTTPS)',
    auth_timeout: 'сервер авторизации не ответил вовремя',
    auth_token_missing: 'сервер не вернул токен доступа',
    auth_offline: 'нет подключения к интернету',
    auth_network: 'не удалось связаться с сервером авторизации',
    auth_server: 'сервер авторизации временно недоступен',
    auth_rate_limit: 'слишком много попыток — подождите немного',
    auth_failed: 'сервер отклонил запрос авторизации',
    auth_storage: 'хранилище браузера недоступно',
    auth_expired: 'Сессия истекла — подключите аккаунт заново',
    api_offline: 'Нет подключения к интернету',
    api_timeout: 'Сервер не ответил вовремя',
    api_unauthorized: 'Сессия истекла — подключите аккаунт заново',
    api_auth_required: 'Подключите аккаунт Pollinations, чтобы продолжить',
    api_forbidden: 'Доступ к этой модели запрещён',
    api_rate_limit: 'Слишком много запросов — подождите немного',
    api_server: 'Сервер временно недоступен',
    api_network: 'Не удалось связаться с сервером',
    api_bad_response: 'Некорректный ответ сервера',
    api_empty: 'Модель вернула пустой ответ',
    api_aborted: 'Генерация остановлена',
    api_bad_request: 'Запрос отклонён моделью',
    api_payment: 'Не хватает средств — пополните баланс или увеличьте бюджет ключа',
    api_content_policy: 'Запрос нарушает правила содержания модели',
    api_context_length: 'Диалог не помещается в контекст модели — сократите историю',
    api_output_limit: 'Лимит токенов исчерпан до ответа — увеличьте лимит токенов',
    api_payload_too_large: 'Запрос слишком большой для сервера',
    api_prompt_too_long: 'Промпт слишком длинный — сократите его',
    api_bad_messages: 'Нет сообщений для отправки модели',
    tokens: 'Токены',
    tokens_one: 'токен',
    tokens_few: 'токена',
    tokens_many: 'токенов',
    tokens_other: 'токена',
    models_word: 'моделей',
    models_word_one: 'модель',
    models_word_few: 'модели',
    models_word_many: 'моделей',
    models_word_other: 'модели',
    items_count: 'изображений',
    items_count_one: 'изображение',
    items_count_few: 'изображения',
    items_count_many: 'изображений',
    items_count_other: 'изображения'
  },
  en: {
    auth_connect: 'Connect',
    auth_connected: 'Connected',
    settings: 'Settings',
    new_chat: 'New Chat',
    chats: 'Chats',
    delete_chat: 'Delete chat',
    typing: 'Typing',
    loading: 'Loading…',
    welcome_msg: 'Welcome to **Nikita AI Hub** — your next-generation personal AI studio. Select a model and start chatting.',
    input_placeholder: 'Type a message...',
    send: 'Send',
    mode_chat: 'Chat',
    mode_studio: 'Studio',
    studio_prompt_placeholder: 'Describe the image you want to create...',
    studio_aspect_ratio: 'Aspect Ratio:',
    studio_model_label: 'Model:',
    studio_generate: 'Generate',
    studio_generating: 'Generating...',
    studio_gallery_title: 'Generated Gallery',
    studio_clear_gallery: 'Clear gallery',
    confirm_clear_gallery: 'Clear all generated images?',
    toast_gallery_cleared: 'Gallery cleared',
    toast_prompt_required: 'Please enter an image prompt',
    toast_image_generated: 'Image generated successfully!',
    toast_image_error: 'Image generation error',
    download_hd: 'Download image',
    modal_settings_title: 'Settings',
    model_explorer_title: 'Model Explorer',
    studio_model_explorer_title: 'Image Models',
    search_models_placeholder: 'Search model or provider...',
    cat_all: 'All',
    cat_flagship: 'Flagship',
    cat_reasoning: 'Reasoning',
    cat_fast: 'Fast',
    cat_code: 'Coding',
    cat_community: 'Sharktide & Community',
    auth_status_disconnected: 'Not connected',
    auth_status_connected: 'Connected',
    modal_login: 'Sign in with Pollinations',
    modal_logout: 'Log out',
    modal_clear_chat: 'Clear current chat',
    modal_save_chat: 'Save chat as file',
    modal_close: 'Close',
    source_code: 'Source code (AGPL-3.0)',
    theme_label: 'Theme:',
    theme_light: 'Light',
    theme_dark: 'Dark',
    toast_theme_updated: 'Theme updated',
    toast_security_error: 'Security error: sign-in session could not be verified',
    toast_connecting: 'Connecting...',
    toast_auth_error: 'Authorization error',
    toast_connected: 'Successfully connected',
    toast_login_error: 'Login error: ',
    toast_logged_out: 'You have logged out',
    toast_last_chat_error: 'Cannot delete the last chat',
    confirm_delete_chat: 'Delete this chat?',
    confirm_clear_chat: 'Clear the current chat?',
    toast_chat_cleared: 'Chat cleared',
    toast_model_updated: 'Selected model: ',
    copy: 'Copy',
    copied: 'Copied',
    toast_copied: 'Code copied',
    toast_copy_error: 'Failed to copy',
    toast_auth_required: 'Please connect your Pollinations account',
    toast_request_error: 'Request error',
    empty_response: 'Empty response from model',
    error_prefix: 'Error: ',
    lang_switched: 'Language switched to English',
    lang_label_ru: 'RU',
    lang_label_en: 'EN',
    lang_switch_to_en: 'Switch to English',
    lang_switch_to_ru: 'Переключить на русский',
    storage_quota: 'Storage is full — changes are not being saved',
    storage_unavailable: 'Storage is unavailable in this browser',
    auth_insecure: 'Sign-in requires a secure context (HTTPS)',
    auth_timeout: 'authorization server timed out',
    auth_token_missing: 'authorization server returned no access token',
    auth_offline: 'no internet connection',
    auth_network: 'could not reach the authorization server',
    auth_server: 'authorization server is temporarily unavailable',
    auth_rate_limit: 'too many attempts — please wait a moment',
    auth_failed: 'the server rejected the authorization request',
    auth_storage: 'browser storage is unavailable',
    auth_expired: 'Session expired — please reconnect your account',
    api_offline: 'No internet connection',
    api_timeout: 'Server did not respond in time',
    api_unauthorized: 'Session expired — please reconnect your account',
    api_auth_required: 'Connect your Pollinations account to continue',
    api_forbidden: 'Access to this model is forbidden',
    api_rate_limit: 'Too many requests — please wait a moment',
    api_server: 'Server is temporarily unavailable',
    api_network: 'Could not reach the server',
    api_bad_response: 'Malformed server response',
    api_empty: 'The model returned an empty response',
    api_aborted: 'Generation stopped',
    api_bad_request: 'Request rejected by the model',
    api_payment: 'Insufficient funds — top up your balance or raise the key budget',
    api_content_policy: 'The request violates the model content policy',
    api_context_length: 'The conversation exceeds the model context — shorten the history',
    api_output_limit: 'Token limit exhausted before an answer — raise the token limit',
    api_payload_too_large: 'The request is too large for the server',
    api_prompt_too_long: 'The prompt is too long — please shorten it',
    api_bad_messages: 'No messages to send to the model',
    tokens: 'Tokens',
    tokens_one: 'token',
    tokens_other: 'tokens',
    models_word: 'models',
    models_word_one: 'model',
    models_word_other: 'models',
    items_count: 'images',
    items_count_one: 'image',
    items_count_other: 'images'
  }
};

Object.freeze(translations.ru);
Object.freeze(translations.en);
Object.freeze(translations);

let currentLang = 'ru';

const pluralRulesCache = {};
const numberFormatCache = {};

function t(key) {
  const table = translations[currentLang] || translations.ru;
  if (Object.hasOwn(table, key)) return table[key];
  if (Object.hasOwn(translations.ru, key)) return translations.ru[key];
  return key;
}

function pluralCategory(n) {
  const l = currentLang === 'en' ? 'en' : 'ru';
  if (!Object.hasOwn(pluralRulesCache, l)) {
    try { pluralRulesCache[l] = new Intl.PluralRules(l); } catch (e) { pluralRulesCache[l] = null; }
  }
  const rules = pluralRulesCache[l];
  if (rules) return rules.select(n);
  return n === 1 ? 'one' : 'other';
}

function tn(key, n) {
  const value = Number(n);
  const count = isFinite(value) ? value : 0;
  const category = pluralCategory(count);
  const table = translations[currentLang] || translations.ru;
  const specific = key + '_' + category;
  if (Object.hasOwn(table, specific)) return table[specific];
  if (Object.hasOwn(table, key + '_other')) return table[key + '_other'];
  return t(key);
}

function formatNumber(n) {
  const value = Number(n);
  if (!isFinite(value)) return '0';
  const l = currentLang === 'en' ? 'en' : 'ru';
  if (!Object.hasOwn(numberFormatCache, l)) {
    try { numberFormatCache[l] = new Intl.NumberFormat(l); } catch (e) { numberFormatCache[l] = null; }
  }
  return numberFormatCache[l] ? numberFormatCache[l].format(value) : String(value);
}

function storageNotify(error) {
  const now = Date.now();
  if (now - storageNoticeAt < STORAGE_NOTICE_THROTTLE) return;
  storageNoticeAt = now;
  const quota = !!error && (error.name === 'QuotaExceededError' || error.name === 'NS_ERROR_DOM_QUOTA_REACHED' || error.code === 22 || error.code === 1014);
  const message = quota ? t('storage_quota') : t('storage_unavailable');
  if (typeof toast === 'function') toast('error', message);
  else if (typeof showToast === 'function') showToast(message, true);
  try {
    window.dispatchEvent(new CustomEvent('nikita:storage-error', { detail: { quota: quota, message: message } }));
  } catch (e) {}
}

const storage = {
  get(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  },
  set(key, value) {
    try { localStorage.setItem(key, String(value)); return true; } catch (e) { storageNotify(e); return false; }
  },
  remove(key) {
    try { localStorage.removeItem(key); return true; } catch (e) { return false; }
  }
};

const session = {
  get(key) {
    try { return sessionStorage.getItem(key); } catch (e) { return null; }
  },
  set(key, value) {
    try { sessionStorage.setItem(key, String(value)); return true; } catch (e) { return false; }
  },
  remove(key) {
    try { sessionStorage.removeItem(key); return true; } catch (e) { return false; }
  }
};

function escapeHtml(str) {
  return String(str == null ? '' : str).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}

function detectLang() {
  const saved = storage.get(LANG_KEY);
  if (saved === 'ru' || saved === 'en') return saved;
  const prefs = Array.isArray(navigator.languages) && navigator.languages.length ? navigator.languages : [navigator.language || 'en'];
  for (let i = 0; i < prefs.length; i++) {
    const tag = String(prefs[i] || '').toLowerCase();
    if (tag.indexOf('ru') === 0) return 'ru';
    if (tag.indexOf('en') === 0) return 'en';
  }
  return 'en';
}

currentLang = detectLang();

function setLanguage(lang) {
  if (lang !== 'ru' && lang !== 'en') return;
  if (lang === currentLang) return;
  currentLang = lang;
  storage.set(LANG_KEY, lang);
  applyLanguage();
}

function toggleLanguage() {
  setLanguage(currentLang === 'ru' ? 'en' : 'ru');
  if (typeof toast === 'function') toast('info', t('lang_switched'));
  else if (typeof showToast === 'function') showToast(t('lang_switched'));
}

function applyLanguage() {
  const table = translations[currentLang] || translations.ru;
  const root = document.documentElement;
  if (root.lang !== currentLang) root.lang = currentLang;
  root.dir = 'ltr';

  const langText = document.getElementById('lang-text');
  if (langText) langText.textContent = currentLang === 'ru' ? t('lang_label_ru') : t('lang_label_en');
  const langBtn = document.getElementById('lang-btn');
  if (langBtn) {
    const label = currentLang === 'ru' ? t('lang_switch_to_en') : t('lang_switch_to_ru');
    langBtn.setAttribute('aria-label', label);
    langBtn.title = label;
  }
  const settingsLangText = document.getElementById('settings-lang-text');
  if (settingsLangText) settingsLangText.textContent = currentLang === 'ru' ? t('lang_switch_to_en') : t('lang_switch_to_ru');

  document.querySelectorAll('[data-i18n],[data-i18n-placeholder],[data-i18n-title],[data-i18n-aria]').forEach(function (el) {
    const textKey = el.getAttribute('data-i18n');
    if (textKey && Object.hasOwn(table, textKey)) el.textContent = table[textKey];
    const placeholderKey = el.getAttribute('data-i18n-placeholder');
    if (placeholderKey && Object.hasOwn(table, placeholderKey)) el.setAttribute('placeholder', table[placeholderKey]);
    const titleKey = el.getAttribute('data-i18n-title');
    if (titleKey && Object.hasOwn(table, titleKey)) {
      el.setAttribute('title', table[titleKey]);
      el.setAttribute('aria-label', table[titleKey]);
    }
    const ariaKey = el.getAttribute('data-i18n-aria');
    if (ariaKey && Object.hasOwn(table, ariaKey)) el.setAttribute('aria-label', table[ariaKey]);
  });

  if (typeof updateAuthButton === 'function') updateAuthButton();
  if (typeof updateModal === 'function') updateModal();
  if (typeof renderSidebar === 'function') renderSidebar();
  if (typeof renderChatMessages === 'function') renderChatMessages();
  if (typeof syncComposer === 'function') syncComposer();
  if (typeof renderModelCards === 'function') renderModelCards();
  if (typeof updateHeaderModelButton === 'function') updateHeaderModelButton();
  if (typeof refreshStudioUI === 'function') refreshStudioUI();
  else {
    if (typeof renderStudioModelCards === 'function') renderStudioModelCards();
    if (typeof updateStudioModelButton === 'function') updateStudioModelButton();
  }
  if (typeof applyLocalizedMeta === 'function') applyLocalizedMeta();

  try {
    window.dispatchEvent(new CustomEvent('nikita:langchange', { detail: { lang: currentLang } }));
  } catch (e) {}
}

window.addEventListener('storage', function (e) {
  if (e.key !== null && e.key !== LANG_KEY) return;
  const lang = e.newValue === 'ru' || e.newValue === 'en' ? e.newValue : detectLang();
  if (lang === currentLang) return;
  currentLang = lang;
  applyLanguage();
});

applyLanguage();
