const STUDIO_GALLERY_KEY = 'nikitaai_studio_gallery';
const STUDIO_BACKUP_KEY = 'nikitaai_studio_gallery_backup';
const STUDIO_MODEL_KEY = 'nikitaai_studio_model';
const STUDIO_RATIO_KEY = 'nikitaai_studio_ratio';
const STUDIO_QUALITY_KEY = 'nikitaai_studio_quality';
const STUDIO_SEED_KEY = 'nikitaai_studio_seed';
const STUDIO_SEED_LOCK_KEY = 'nikitaai_studio_seed_lock';
const STUDIO_NEGATIVE_KEY = 'nikitaai_studio_negative';
const STUDIO_VIEW_KEY = 'nikitaai_studio_view';
const STUDIO_VERSION = 2;
const STUDIO_MAX_ITEMS = 400;
const STUDIO_MAX_BYTES = 3400000;
const STUDIO_UNDO_WINDOW = 30000;
const STUDIO_SEARCH_DEBOUNCE = 120;
const STUDIO_VIEW_DEBOUNCE = 250;
const STUDIO_RATIOS = ['1:1', '16:9', '9:16', '4:3', '3:2', '2:3', '21:9'];
const STUDIO_QUALITIES = [
  { id: 'standard', factor: 1 },
  { id: 'hd', factor: 1.25 },
  { id: 'ultra', factor: 1.5 }
];
const STUDIO_QUALITY_API = { standard: 'standard', hd: 'hd', ultra: 'high' };

const STUDIO_CURATED = [
  {
    match: ['black-forest-labs/flux.1-schnell', 'flux', 'flux-schnell'],
    name: 'Flux Schnell',
    icon: 'i-zap',
    provider: 'Black Forest Labs',
    desc_ru: 'Фотореализм, точная анатомия и сложная композиция при высокой скорости.',
    desc_en: 'Photorealism, accurate anatomy and complex composition at high speed.',
    tags: ['Photorealism', 'Fast']
  },
  {
    match: ['tongyi-mai/z-image-turbo', 'z-image-turbo', 'wan-image'],
    name: 'Z-Image Turbo',
    icon: 'i-star',
    provider: 'Tongyi',
    desc_ru: 'Быстрый турбо-рендер для ярких сцен, пейзажей и визуальных эффектов.',
    desc_en: 'Fast turbo render for vibrant scenes, landscapes and visual effects.',
    tags: ['Turbo', 'Vibrant']
  },
  {
    match: ['hotshotco/hotshot-xl', 'hotshot-xl'],
    name: 'Hotshot XL',
    icon: 'i-film',
    provider: 'Hotshot',
    desc_ru: 'Анимированные кадры 512×512 в формате GIF для коротких петель.',
    desc_en: 'Animated 512×512 GIF frames for short looping motion.',
    tags: ['GIF', 'Motion']
  },
  {
    match: ['community/sharktide/inferenceport-ai-image-ultra', 'sharktide/inferenceport-ai-image-ultra'],
    name: 'InferencePort Image Ultra',
    icon: 'i-users',
    provider: 'Sharktide',
    desc_ru: 'Сообщественный ультра-рендер с кинематографичным светом и детализацией.',
    desc_en: 'Community ultra-render with cinematic lighting and fine detail.',
    tags: ['Sharktide', 'Ultra HD']
  },
  {
    match: ['community/sharktide/inferenceport-ai-lightning-image-turbo', 'sharktide/inferenceport-ai-lightning-image-turbo'],
    name: 'InferencePort Lightning Turbo',
    icon: 'i-users',
    provider: 'Sharktide',
    desc_ru: 'Сверхскоростная сообщественная генерация артов и концептов.',
    desc_en: 'High-speed community generation of art and concepts.',
    tags: ['Sharktide', 'Turbo']
  }
];

const S_ICON_SPARK = '<svg class="ic ic-16" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-star"/></svg>';
const S_ICON_STOP = '<svg class="ic ic-16" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-square"/></svg>';
const S_ICON_STAR = '<svg class="ic ic-16" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-star"/></svg>';
const S_ICON_DOWNLOAD = '<svg class="ic ic-16" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-download"/></svg>';
const S_ICON_TRASH = '<svg class="ic ic-16" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-trash"/></svg>';
const S_ICON_COPY = '<svg class="ic ic-16" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-copy"/></svg>';
const S_ICON_WAND = '<svg class="ic ic-16" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-wand"/></svg>';
const S_ICON_EXPAND = '<svg class="ic ic-16" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-expand"/></svg>';
const S_ICON_LEFT = '<svg class="ic ic-16" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-chevron-left"/></svg>';
const S_ICON_RIGHT = '<svg class="ic ic-16" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-chevron-right"/></svg>';
const S_ICON_ALERT = '<svg class="ic ic-24" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-alert-triangle"/></svg>';
const S_ICON_SEARCH = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-search"/></svg>';
const S_ICON_DICE = '<svg class="ic ic-16" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-dice"/></svg>';
const S_ICON_LOCK = '<svg class="ic ic-16" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-lock"/></svg>';
const S_ICON_UNLOCK = '<svg class="ic ic-16" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-unlock"/></svg>';

const STUDIO_LEX = {
  ru: {
    stop: 'Остановить',
    stopped: 'Генерация остановлена',
    generating: 'Создаём изображение…',
    generate: 'Создать',
    quality: 'Качество',
    quality_standard: 'Стандарт',
    quality_hd: 'HD',
    quality_ultra: 'Ultra',
    seed: 'Seed',
    seed_random: 'Случайный seed',
    seed_lock: 'Зафиксировать seed',
    seed_unlock: 'Отпустить seed',
    negative: 'Исключить',
    negative_placeholder: 'Что не должно попасть в кадр...',
    size_hint: 'Размер',
    search_gallery: 'Поиск по промпту, модели, seed...',
    sort: 'Сортировка',
    sort_manual: 'Мой порядок',
    sort_newest: 'Сначала новые',
    sort_oldest: 'Сначала старые',
    sort_model: 'По модели',
    filter_model: 'Модель',
    filter_ratio: 'Формат',
    filter_all: 'Все',
    favorites: 'Избранное',
    reset_filters: 'Сбросить фильтры',
    drag_hint: 'Перетащите карточку или используйте Alt + стрелки',
    move_left: 'Переместить раньше',
    move_right: 'Переместить позже',
    moved: 'Порядок обновлён',
    items_count: 'изображений',
    selected_count: 'Выбрано',
    select_all: 'Выбрать всё',
    clear_selection: 'Снять выделение',
    favorite_selected: 'В избранное',
    delete_selected: 'Удалить выбранные',
    select_item: 'Выбрать изображение',
    open_item: 'Открыть',
    reuse_prompt: 'Повторить промпт',
    copy_prompt: 'Копировать промпт',
    prompt_copied: 'Промпт скопирован',
    copy_error: 'Ошибка копирования',
    download: 'Скачать',
    delete_item: 'Удалить',
    add_favorite: 'В избранное',
    remove_favorite: 'Убрать из избранного',
    empty_title: 'Галерея пока пуста',
    empty_body: 'Опишите сцену в поле выше и нажмите «Создать» — первое изображение появится здесь.',
    empty_action: 'Написать промпт',
    nothing_found: 'По этим фильтрам ничего не найдено',
    nothing_found_body: 'Измените запрос, модель или формат — либо сбросьте фильтры, чтобы увидеть всю галерею.',
    load_failed: 'Ссылка на изображение больше недоступна',
    retry_load: 'Повторить загрузку',
    regenerate: 'Создать заново',
    retry_generation: 'Повторить запрос',
    dismiss: 'Скрыть',
    deleted_one: 'Изображение удалено',
    deleted_many: 'Удалено изображений: ',
    gallery_cleared: 'Галерея очищена',
    gallery_label: 'Галерея изображений',
    undo: 'Вернуть',
    restored: 'Галерея восстановлена',
    confirm_clear: 'Очистить всю галерею изображений?',
    storage_full: 'Хранилище переполнено — галерея не сохраняется',
    storage_unavailable: 'Хранилище недоступно — галерея не сохранится',
    storage_recovered: 'Галерея была повреждена и восстановлена из копии',
    storage_lost: 'Галерею прочитать не удалось — исходные данные сохранены в резервную копию',
    trimmed: 'Галерея переполнена — удалены самые старые работы',
    preview: 'Предпросмотр',
    zoom_in: 'Показать в полный размер',
    zoom_out: 'Вписать в экран',
    prev: 'Предыдущее',
    next: 'Следующее',
    meta_model: 'Модель',
    meta_size: 'Размер',
    meta_seed: 'Seed',
    meta_date: 'Создано',
    api_missing: 'Не удалось загрузить сетевой модуль',
    auth_required: 'Подключите аккаунт Pollinations',
    prompt_required: 'Введите описание для картинки',
    image_generated: 'Изображение успешно создано!',
    model_updated: 'Выбрана модель: ',
    catalog_loading: 'Загружаем актуальный каталог моделей…',
    catalog_error: 'Живой каталог недоступен — показан резервный список',
    retry: 'Повторить',
    paid: 'Платная',
    health_degraded: 'Нестабильна',
    health_down: 'Недоступна',
    elapsed: 'сек',
    cancel: 'Отменить',
    prompt_restored: 'Промпт возвращён в поле ввода'
  },
  en: {
    stop: 'Stop',
    stopped: 'Generation stopped',
    generating: 'Creating the image…',
    generate: 'Generate',
    quality: 'Quality',
    quality_standard: 'Standard',
    quality_hd: 'HD',
    quality_ultra: 'Ultra',
    seed: 'Seed',
    seed_random: 'Randomize seed',
    seed_lock: 'Lock seed',
    seed_unlock: 'Unlock seed',
    negative: 'Exclude',
    negative_placeholder: 'What should stay out of the frame...',
    size_hint: 'Size',
    search_gallery: 'Search prompt, model, seed...',
    sort: 'Sort',
    sort_manual: 'My order',
    sort_newest: 'Newest first',
    sort_oldest: 'Oldest first',
    sort_model: 'By model',
    filter_model: 'Model',
    filter_ratio: 'Ratio',
    filter_all: 'All',
    favorites: 'Favorites',
    reset_filters: 'Reset filters',
    drag_hint: 'Drag a card or use Alt + arrows',
    move_left: 'Move earlier',
    move_right: 'Move later',
    moved: 'Order updated',
    items_count: 'images',
    selected_count: 'Selected',
    select_all: 'Select all',
    clear_selection: 'Clear selection',
    favorite_selected: 'Favorite',
    delete_selected: 'Delete selected',
    select_item: 'Select image',
    open_item: 'Open',
    reuse_prompt: 'Reuse prompt',
    copy_prompt: 'Copy prompt',
    prompt_copied: 'Prompt copied',
    copy_error: 'Failed to copy',
    download: 'Download',
    delete_item: 'Delete',
    add_favorite: 'Add to favorites',
    remove_favorite: 'Remove from favorites',
    empty_title: 'The gallery is empty',
    empty_body: 'Describe a scene above and hit Generate — your first image will land here.',
    empty_action: 'Write a prompt',
    nothing_found: 'Nothing matches these filters',
    nothing_found_body: 'Change the query, model or ratio — or reset the filters to see the whole gallery.',
    load_failed: 'This image link is no longer available',
    retry_load: 'Retry loading',
    regenerate: 'Regenerate',
    retry_generation: 'Retry request',
    dismiss: 'Dismiss',
    deleted_one: 'Image deleted',
    deleted_many: 'Images deleted: ',
    gallery_cleared: 'Gallery cleared',
    gallery_label: 'Image gallery',
    undo: 'Undo',
    restored: 'Gallery restored',
    confirm_clear: 'Clear the entire image gallery?',
    storage_full: 'Storage is full — the gallery is not being saved',
    storage_unavailable: 'Storage unavailable — the gallery will not persist',
    storage_recovered: 'Gallery was corrupted and restored from a backup',
    storage_lost: 'The gallery could not be read — the raw data was kept as a backup',
    trimmed: 'Gallery is full — the oldest works were removed',
    preview: 'Preview',
    zoom_in: 'Show full size',
    zoom_out: 'Fit to screen',
    prev: 'Previous',
    next: 'Next',
    meta_model: 'Model',
    meta_size: 'Size',
    meta_seed: 'Seed',
    meta_date: 'Created',
    api_missing: 'Failed to load the network module',
    auth_required: 'Please connect your Pollinations account',
    prompt_required: 'Please enter an image prompt',
    image_generated: 'Image generated successfully!',
    model_updated: 'Selected model: ',
    catalog_loading: 'Loading the live model catalog…',
    catalog_error: 'Live catalog unavailable — showing the fallback list',
    retry: 'Retry',
    paid: 'Paid',
    health_degraded: 'Degraded',
    health_down: 'Unavailable',
    elapsed: 'sec',
    cancel: 'Cancel',
    prompt_restored: 'Prompt moved back to the composer'
  }
};

const studioModelsCatalog = STUDIO_CURATED.map(function (entry) {
  return {
    id: entry.match[0],
    aliases: entry.match.slice(1),
    name: entry.name,
    icon: entry.icon,
    provider: entry.provider,
    desc_ru: entry.desc_ru,
    desc_en: entry.desc_en,
    tags: entry.tags.slice(),
    sizes: [],
    aspectRatios: [],
    paidOnly: false,
    health: '',
    curated: true,
    live: false
  };
});

let studioGallery = [];
let currentStudioModel = storage.get(STUDIO_MODEL_KEY) || studioModelsCatalog[0].id;
let currentAspectRatio = storage.get(STUDIO_RATIO_KEY) || '1:1';
let studioQuality = storage.get(STUDIO_QUALITY_KEY) || 'standard';
let studioSeed = Number(storage.get(STUDIO_SEED_KEY));
let studioSeedLock = storage.get(STUDIO_SEED_LOCK_KEY) === '1';
let studioNegative = storage.get(STUDIO_NEGATIVE_KEY) || '';
let isGeneratingImage = false;
let studioGeneration = null;
let studioErrorCard = null;
let studioUndo = null;
let studioUndoTimer = null;
let studioSelected = new Set();
let studioView = { query: '', model: 'all', ratio: 'all', favorites: false, sort: 'manual' };
let studioLightboxId = null;
let studioLightboxTransient = null;
let studioLightboxZoom = false;
let studioDragId = null;
let studioStorageOk = true;
let studioQuotaWarned = false;
let studioReady = false;
let studioRemotePending = null;
let studioApiPromise = null;
let studioModelOptionsKey = '';
let studioSearchTimer = null;
let studioViewTimer = null;
let studioBtnBusy = null;
let studioModelsLiveState = 'idle';
let studioModelsPromise = null;
let studioModelsStatusEl = null;

const studioGridEl = document.getElementById('studio-grid');
const studioPromptEl = document.getElementById('studio-prompt-input');
const studioGenerateBtn = document.getElementById('studio-generate-btn');
const studioControlsCard = document.querySelector('.studio-controls-card');
const studioGallerySection = document.querySelector('.studio-gallery-section');
const studioLightboxModal = document.getElementById('lightbox-modal');
const studioLightboxContent = document.querySelector('.lightbox-content');
const studioLightboxImg = document.getElementById('lightbox-img');
const studioLightboxPrompt = document.getElementById('lightbox-prompt');
const studioLightboxDownload = document.getElementById('lightbox-download');
const studioScriptSrc = document.currentScript && document.currentScript.src ? document.currentScript.src : '';
const studioApiSrc = studioScriptSrc ? new URL('api.js', studioScriptSrc).href : 'static/js/api.js';

let studioBtnTextEl = document.getElementById('studio-btn-text');
let studioBtnIconEl = null;
let studioToolbarEl = null;
let studioBulkBarEl = null;
let studioParamsEl = null;
let studioCountEl = null;
let studioSearchEl = null;
let studioSortEl = null;
let studioModelFilterEl = null;
let studioRatioFilterEl = null;
let studioFavPillEl = null;
let studioResetPillEl = null;
let studioUndoChipEl = null;
let studioSeedInputEl = null;
let studioSeedLockBtn = null;
let studioQualitySelectEl = null;
let studioNegativeEl = null;
let studioSizeHintEl = null;
let studioLightboxMetaEl = null;
let studioLightboxActionsEl = null;
let studioLightboxErrorEl = null;
let studioLightboxFavBtn = null;
let studioLightboxPrevBtn = null;
let studioLightboxNextBtn = null;
let studioLightboxZoomBtn = null;

function st(key) {
  const l = typeof currentLang !== 'undefined' && currentLang === 'en' ? 'en' : 'ru';
  if (typeof translations !== 'undefined' && translations[l] && translations[l][key]) return translations[l][key];
  return STUDIO_LEX[l][key] || key;
}

function sNotify(message, isError, action) {
  if (typeof toast === 'function') {
    const refAction = action && typeof action.onClick === 'function'
      ? { label: action.label, fn: action.onClick }
      : null;
    toast(isError ? 'error' : (refAction ? 'info' : 'success'), message, '', refAction);
    return;
  }
  if (typeof showToast === 'function') showToast(message, !!isError, action || null);
}

function sEsc(value) {
  return typeof escapeHtml === 'function' ? escapeHtml(value) : String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}

function sUid(prefix) {
  return prefix + '_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 8);
}

function sSlug(value) {
  return String(value || 'art').toLowerCase().replace(/[^a-z0-9а-яё]+/gi, '-').replace(/^-+|-+$/g, '').slice(0, 40) || 'art';
}

function sNorm(value) {
  return String(value == null ? '' : value).toLowerCase().replace(/ё/g, 'е').replace(/\s+/g, ' ').trim();
}

function sPlural(key, n) {
  return typeof tn === 'function' ? tn(key, n) : st(key);
}

function sNumber(n) {
  return typeof formatNumber === 'function' ? formatNumber(n) : String(n);
}

function sIconSvg(icon, sizeClass) {
  return '<svg class="ic' + (sizeClass ? ' ' + sizeClass : '') + '" viewBox="0 0 24 24" aria-hidden="true"><use href="#' + sEsc(icon) + '"/></svg>';
}

function sEl(tag, styles, text) {
  const el = document.createElement(tag);
  if (styles) Object.assign(el.style, styles);
  if (text !== undefined && text !== null) el.textContent = text;
  return el;
}

function sLocale() {
  return typeof currentLang !== 'undefined' && currentLang === 'en' ? 'en-US' : 'ru-RU';
}

function sDate(ts) {
  const date = new Date(ts || Date.now());
  if (isNaN(date.getTime())) return '';
  try {
    return date.toLocaleString(sLocale(), { day: '2-digit', month: '2-digit', year: '2-digit', hour: '2-digit', minute: '2-digit' });
  } catch (e) {
    return date.toISOString().slice(0, 16).replace('T', ' ');
  }
}

function studioIdList(model) {
  return [model.id].concat(model.aliases || []);
}

function findStudioModel(value) {
  if (!value) return null;
  const needle = String(value);
  return studioModelsCatalog.find(function (m) { return studioIdList(m).indexOf(needle) !== -1; }) || null;
}

function sModelLabel(id) {
  const found = findStudioModel(id);
  if (found) return found.name;
  return id && id.indexOf('/') !== -1 ? id.split('/').pop() : (id || '');
}

function sTouchUi() {
  return !!(window.matchMedia && window.matchMedia('(hover: none)').matches);
}

function resolveStudioModel() {
  const found = findStudioModel(currentStudioModel);
  return (found || studioModelsCatalog[0]).id;
}

function curatedStudioFor(id, aliases) {
  const keys = [id].concat(aliases || []);
  return STUDIO_CURATED.find(function (entry) {
    return entry.match.some(function (key) { return keys.indexOf(key) !== -1; });
  }) || null;
}

function studioProviderLabel(entry) {
  if (entry.publisher) return String(entry.publisher);
  const parts = String(entry.id || '').split('/');
  if (parts.length > 1) {
    const base = parts[0] === 'community' ? parts[1] : parts[0];
    return base.charAt(0).toUpperCase() + base.slice(1);
  }
  return 'Pollinations';
}

function buildLiveStudioModel(entry) {
  const curated = curatedStudioFor(entry.id, entry.aliases);
  const title = curated ? curated.name : (entry.title || entry.id);
  const tags = curated ? curated.tags.slice() : [];
  if (entry.community && tags.indexOf('Community') === -1) tags.push('Community');
  const formats = entry.outputModalities || [];
  if (formats.indexOf('video') !== -1 && tags.indexOf('Video') === -1) tags.push('Video');
  return {
    id: entry.id,
    aliases: entry.aliases || [],
    name: title,
    icon: curated ? curated.icon : (entry.community ? 'i-users' : 'i-image'),
    provider: curated ? curated.provider : studioProviderLabel(entry),
    desc_ru: curated ? curated.desc_ru : (entry.description || title),
    desc_en: curated ? curated.desc_en : (entry.description || title),
    tags: tags,
    sizes: Array.isArray(entry.sizes) ? entry.sizes.slice() : [],
    aspectRatios: Array.isArray(entry.aspectRatios) ? entry.aspectRatios.slice() : [],
    paidOnly: !!entry.paidOnly,
    health: entry.health || '',
    curated: !!curated,
    live: true
  };
}

function disambiguateStudioNames(list) {
  const counts = {};
  list.forEach(function (m) { counts[m.name] = (counts[m.name] || 0) + 1; });
  list.forEach(function (m) {
    if (counts[m.name] <= 1) return;
    const curated = curatedStudioFor(m.id, m.aliases);
    if (curated && m.id === curated.match[0]) return;
    const tail = String(m.id).split('/').pop();
    if (tail && m.name.indexOf(tail) === -1) m.name = m.name + ' (' + tail + ')';
  });
}

function applyLiveStudioModels(entries) {
  const seen = {};
  const built = [];
  entries.forEach(function (entry) {
    const model = buildLiveStudioModel(entry);
    if (seen[model.id]) return;
    seen[model.id] = true;
    built.push(model);
  });
  if (!built.length) return;
  built.sort(function (a, b) {
    const rank = (a.health === 'down' ? 2 : a.health === 'degraded' ? 1 : 0) - (b.health === 'down' ? 2 : b.health === 'degraded' ? 1 : 0);
    if (rank !== 0) return rank;
    if (a.curated !== b.curated) return a.curated ? -1 : 1;
    return String(a.name).localeCompare(String(b.name));
  });
  disambiguateStudioNames(built);
  const previous = currentStudioModel;
  studioModelsCatalog.splice.apply(studioModelsCatalog, [0, studioModelsCatalog.length].concat(built));
  const matched = findStudioModel(previous);
  currentStudioModel = (matched || studioModelsCatalog[0]).id;
  if (storage.get(STUDIO_MODEL_KEY) !== currentStudioModel) storage.set(STUDIO_MODEL_KEY, currentStudioModel);
}

function hydrateStudioModels(force) {
  if (studioModelsPromise) return studioModelsPromise;
  if (studioModelsLiveState === 'ready' && !force) return Promise.resolve();
  const API = window.NikitaAPI;
  if (!API || typeof API.listModelsDetailed !== 'function') {
    studioModelsLiveState = 'error';
    renderStudioModelCards();
    return Promise.resolve();
  }
  studioModelsLiveState = 'loading';
  renderStudioModelCards();
  studioModelsPromise = API.listModelsDetailed('image').then(function (entries) {
    if (Array.isArray(entries) && entries.length) {
      applyLiveStudioModels(entries);
      studioModelsLiveState = 'ready';
    } else {
      studioModelsLiveState = 'error';
    }
  }).catch(function () {
    studioModelsLiveState = 'error';
  }).then(function () {
    studioModelsPromise = null;
    updateStudioModelButton();
    renderStudioModelCards();
    syncSizeHint();
    studioModelOptionsKey = '';
    renderStudioGallery();
  });
  return studioModelsPromise;
}

function getDimensions(ratio) {
  switch (ratio) {
    case '16:9': return { width: 1280, height: 720 };
    case '9:16': return { width: 720, height: 1280 };
    case '4:3': return { width: 1024, height: 768 };
    case '3:2': return { width: 1200, height: 800 };
    case '2:3': return { width: 800, height: 1200 };
    case '21:9': return { width: 1536, height: 656 };
    default: return { width: 1024, height: 1024 };
  }
}

function parseSizeList(list) {
  const out = [];
  (list || []).forEach(function (value) {
    const match = String(value).match(/^(\d+)\s*[x×]\s*(\d+)$/i);
    if (!match) return;
    const width = Number(match[1]);
    const height = Number(match[2]);
    if (width > 0 && height > 0) out.push({ width: width, height: height });
  });
  return out;
}

function resolveOutputPlan() {
  const model = findStudioModel(currentStudioModel) || studioModelsCatalog[0];
  const base = getDimensions(currentAspectRatio);
  const quality = STUDIO_QUALITIES.find(function (q) { return q.id === studioQuality; }) || STUDIO_QUALITIES[0];
  function scale(value) {
    const scaled = Math.round(value * quality.factor / 8) * 8;
    return Math.max(512, Math.min(2048, scaled));
  }
  let width = scale(base.width);
  let height = scale(base.height);
  const allowed = parseSizeList(model && model.sizes);
  if (allowed.length) {
    const exact = allowed.find(function (s) { return s.width === width && s.height === height; });
    if (exact) {
      width = exact.width;
      height = exact.height;
    } else {
      const targetRatio = width / height;
      const targetArea = width * height;
      let best = allowed[0];
      let bestScore = Infinity;
      allowed.forEach(function (s) {
        const score = Math.abs(Math.log((s.width / s.height) / targetRatio)) * 2 + Math.abs(Math.log((s.width * s.height) / targetArea));
        if (score < bestScore) { bestScore = score; best = s; }
      });
      width = best.width;
      height = best.height;
    }
  }
  const ratios = (model && model.aspectRatios) || [];
  return {
    width: width,
    height: height,
    aspectRatio: !allowed.length && ratios.indexOf(currentAspectRatio) !== -1 ? currentAspectRatio : '',
    quality: STUDIO_QUALITY_API[quality.id] || 'standard'
  };
}

function getOutputSize() {
  const plan = resolveOutputPlan();
  return { width: plan.width, height: plan.height };
}

function normalizeItem(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const url = typeof raw.url === 'string' ? raw.url.trim() : '';
  if (!url || !/^(https?:|data:image\/)/i.test(url)) return null;
  const ratio = STUDIO_RATIOS.indexOf(raw.ratio) !== -1 ? raw.ratio : '1:1';
  const base = getDimensions(ratio);
  const parsedCreated = typeof raw.created === 'number' ? raw.created : Date.parse(raw.created);
  const seed = Number(raw.seed);
  return {
    id: typeof raw.id === 'string' && raw.id ? raw.id : sUid('img'),
    url: url,
    prompt: typeof raw.prompt === 'string' ? raw.prompt : '',
    negative: typeof raw.negative === 'string' ? raw.negative : '',
    revisedPrompt: typeof raw.revisedPrompt === 'string' ? raw.revisedPrompt : '',
    model: typeof raw.model === 'string' && raw.model ? raw.model : studioModelsCatalog[0].id,
    ratio: ratio,
    width: Number(raw.width) > 0 ? Number(raw.width) : base.width,
    height: Number(raw.height) > 0 ? Number(raw.height) : base.height,
    seed: isFinite(seed) ? seed : 0,
    mediaType: typeof raw.mediaType === 'string' ? raw.mediaType : '',
    usage: raw.usage && typeof raw.usage === 'object' ? raw.usage : null,
    favorite: !!raw.favorite,
    created: isFinite(parsedCreated) && parsedCreated > 0 ? parsedCreated : Date.now()
  };
}

function migrateGallery(parsed) {
  let list = null;
  if (Array.isArray(parsed)) list = parsed;
  else if (parsed && typeof parsed === 'object' && parsed.version === STUDIO_VERSION && Array.isArray(parsed.items)) list = parsed.items;
  if (!list) return null;
  const items = [];
  const seen = {};
  list.forEach(function (raw) {
    const item = normalizeItem(raw);
    if (!item || seen[item.id]) return;
    seen[item.id] = true;
    items.push(item);
  });
  return items;
}

function parseGallery(raw) {
  if (!raw) return null;
  try {
    return migrateGallery(JSON.parse(raw));
  } catch (e) {
    return null;
  }
}

function rawGet(key) {
  try { return localStorage.getItem(key); } catch (e) { return null; }
}

function backupGallery(raw) {
  try { localStorage.setItem(STUDIO_BACKUP_KEY, raw); } catch (e) {}
}

function readGallery() {
  let raw = null;
  try {
    raw = localStorage.getItem(STUDIO_GALLERY_KEY);
  } catch (e) {
    studioStorageOk = false;
    return [];
  }
  const backup = rawGet(STUDIO_BACKUP_KEY);
  if (!raw) {
    const restored = parseGallery(backup);
    if (restored && restored.length) {
      sNotify(st('storage_recovered'), true);
      return restored;
    }
    return [];
  }
  const items = parseGallery(raw);
  if (items) return items;
  const restored = parseGallery(backup);
  if (restored && restored.length) {
    sNotify(st('storage_recovered'), true);
    return restored;
  }
  backupGallery(raw);
  sNotify(st('storage_lost'), true);
  return [];
}

function galleryPayload(list) {
  return JSON.stringify({ version: STUDIO_VERSION, items: list });
}

function oldestIndex(list, predicate) {
  let index = -1;
  let stamp = Infinity;
  list.forEach(function (item, i) {
    if (predicate && !predicate(item)) return;
    if (item.created < stamp) { stamp = item.created; index = i; }
  });
  return index;
}

function enforceGalleryLimits() {
  let trimmed = false;
  while (studioGallery.length > STUDIO_MAX_ITEMS) {
    let index = oldestIndex(studioGallery, function (item) { return !item.favorite; });
    if (index < 0) index = oldestIndex(studioGallery);
    if (index < 0) break;
    studioGallery.splice(index, 1);
    trimmed = true;
  }
  let payload = galleryPayload(studioGallery);
  while (payload.length > STUDIO_MAX_BYTES && studioGallery.length > 1) {
    let index = oldestIndex(studioGallery, function (item) { return !item.favorite && item.url.indexOf('data:') === 0; });
    if (index < 0) index = oldestIndex(studioGallery, function (item) { return !item.favorite; });
    if (index < 0) index = oldestIndex(studioGallery);
    if (index < 0) break;
    studioGallery.splice(index, 1);
    trimmed = true;
    payload = galleryPayload(studioGallery);
  }
  if (trimmed) sNotify(st('trimmed'), true);
  return trimmed;
}

function persistGallery() {
  if (!studioStorageOk) return false;
  const payload = galleryPayload(studioGallery);
  try {
    localStorage.setItem(STUDIO_GALLERY_KEY, payload);
    return true;
  } catch (e) {
    try {
      localStorage.removeItem(STUDIO_BACKUP_KEY);
      localStorage.setItem(STUDIO_GALLERY_KEY, payload);
      return true;
    } catch (e2) {}
    if (!studioQuotaWarned) {
      studioQuotaWarned = true;
      sNotify(st('storage_full'), true);
    }
    return false;
  }
}

function persistView() {
  storage.set(STUDIO_VIEW_KEY, JSON.stringify(studioView));
}

function persistViewSoon() {
  if (studioViewTimer) clearTimeout(studioViewTimer);
  studioViewTimer = setTimeout(function () {
    studioViewTimer = null;
    persistView();
  }, STUDIO_VIEW_DEBOUNCE);
}

function readView() {
  const raw = storage.get(STUDIO_VIEW_KEY);
  if (!raw) return;
  try {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return;
    studioView.query = typeof parsed.query === 'string' ? parsed.query : '';
    studioView.model = typeof parsed.model === 'string' ? parsed.model : 'all';
    studioView.ratio = STUDIO_RATIOS.indexOf(parsed.ratio) !== -1 ? parsed.ratio : 'all';
    studioView.favorites = !!parsed.favorites;
    studioView.sort = ['manual', 'newest', 'oldest', 'model'].indexOf(parsed.sort) !== -1 ? parsed.sort : 'manual';
  } catch (e) {}
}

function snapshotGallery() {
  return studioGallery.map(function (item) { return Object.assign({}, item); });
}

function pushStudioUndo(snapshot) {
  studioUndo = snapshot;
  if (studioUndoTimer) clearTimeout(studioUndoTimer);
  studioUndoTimer = setTimeout(clearStudioUndo, STUDIO_UNDO_WINDOW);
  if (studioUndoChipEl) studioUndoChipEl.style.display = 'inline-flex';
}

function clearStudioUndo() {
  studioUndo = null;
  if (studioUndoTimer) clearTimeout(studioUndoTimer);
  studioUndoTimer = null;
  if (studioUndoChipEl) studioUndoChipEl.style.display = 'none';
}

function performStudioUndo() {
  if (!studioUndo) return;
  studioGallery = studioUndo.map(function (item) { return Object.assign({}, item); });
  clearStudioUndo();
  studioSelected.clear();
  studioModelOptionsKey = '';
  persistGallery();
  renderStudioGallery();
  sNotify(st('restored'));
}

function undoAction() {
  return { label: st('undo'), onClick: performStudioUndo };
}

function deriveItems() {
  let list = studioGallery.slice();
  const query = sNorm(studioView.query);
  if (query) {
    list = list.filter(function (item) {
      return sNorm(item.prompt).indexOf(query) !== -1 ||
        sNorm(item.negative).indexOf(query) !== -1 ||
        sNorm(sModelLabel(item.model)).indexOf(query) !== -1 ||
        String(item.seed).indexOf(query) !== -1;
    });
  }
  if (studioView.model !== 'all') {
    list = list.filter(function (item) {
      const model = findStudioModel(item.model);
      return item.model === studioView.model || (model && model.id === studioView.model);
    });
  }
  if (studioView.ratio !== 'all') list = list.filter(function (item) { return item.ratio === studioView.ratio; });
  if (studioView.favorites) list = list.filter(function (item) { return item.favorite; });
  if (studioView.sort === 'newest') list.sort(function (a, b) { return b.created - a.created; });
  else if (studioView.sort === 'oldest') list.sort(function (a, b) { return a.created - b.created; });
  else if (studioView.sort === 'model') list.sort(function (a, b) { return sModelLabel(a.model).localeCompare(sModelLabel(b.model)); });
  return list;
}

function sSelect(styles) {
  const el = document.createElement('select');
  Object.assign(el.style, {
    background: 'var(--surface)',
    border: '1px solid var(--control)',
    borderRadius: 'var(--r-md)',
    color: 'var(--text)',
    fontFamily: 'inherit',
    fontSize: 'var(--fs-sm)',
    padding: '0 var(--sp-2)',
    height: 'var(--h-sm)',
    cursor: 'pointer'
  }, styles || {});
  return el;
}

function sPill(label, handler) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'category-pill';
  btn.textContent = label;
  if (handler) btn.addEventListener('click', handler);
  return btn;
}

function sIconBtn(icon, label, handler, styles) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'copy-btn';
  btn.title = label;
  btn.setAttribute('aria-label', label);
  btn.innerHTML = icon;
  Object.assign(btn.style, {
    border: '0',
    borderRadius: 'var(--r-sm)',
    background: 'transparent',
    color: 'var(--text-2)',
    padding: '0',
    width: 'var(--h-sm)',
    height: 'var(--h-sm)',
    justifyContent: 'center'
  }, styles || {});
  btn.addEventListener('click', function (e) {
    e.stopPropagation();
    handler();
  });
  return btn;
}

function buildParams() {
  if (!studioControlsCard || studioParamsEl) return;
  studioParamsEl = sEl('div', { display: 'flex', flexWrap: 'wrap', gap: 'var(--sp-3)', alignItems: 'flex-end' });
  studioParamsEl.className = 'studio-options-row';

  const qualityGroup = sEl('div', { display: 'flex', alignItems: 'center', gap: 'var(--sp-2)' });
  qualityGroup.className = 'studio-option-group';
  const qualityLabel = sEl('label', { whiteSpace: 'nowrap' });
  qualityLabel.className = 'settings-label';
  qualityLabel.dataset.studioLabel = 'quality';
  studioQualitySelectEl = sSelect();
  STUDIO_QUALITIES.forEach(function (q) {
    const option = document.createElement('option');
    option.value = q.id;
    studioQualitySelectEl.appendChild(option);
  });
  studioQualitySelectEl.value = studioQuality;
  studioQualitySelectEl.id = 'studio-quality-select';
  qualityLabel.htmlFor = 'studio-quality-select';
  studioQualitySelectEl.addEventListener('change', function () {
    studioQuality = studioQualitySelectEl.value;
    storage.set(STUDIO_QUALITY_KEY, studioQuality);
    syncSizeHint();
  });
  qualityGroup.append(qualityLabel, studioQualitySelectEl);

  const seedGroup = sEl('div', { display: 'flex', alignItems: 'center', gap: 'var(--sp-2)' });
  seedGroup.className = 'studio-option-group';
  const seedLabel = sEl('label', { whiteSpace: 'nowrap' });
  seedLabel.className = 'settings-label';
  seedLabel.dataset.studioLabel = 'seed';
  studioSeedInputEl = document.createElement('input');
  studioSeedInputEl.type = 'number';
  studioSeedInputEl.min = '0';
  studioSeedInputEl.max = '999999';
  studioSeedInputEl.step = '1';
  studioSeedInputEl.id = 'studio-seed-input';
  seedLabel.htmlFor = 'studio-seed-input';
  studioSeedInputEl.className = 'input num';
  Object.assign(studioSeedInputEl.style, {
    width: 'calc(var(--sp-9) + var(--sp-2))',
    height: 'var(--h-sm)',
    padding: '0 var(--sp-2)',
    fontSize: 'var(--fs-body)'
  });
  studioSeedInputEl.value = String(isFinite(studioSeed) && studioSeed >= 0 ? studioSeed : 0);
  studioSeedInputEl.addEventListener('input', function () {
    const value = Math.max(0, Math.min(999999, Math.floor(Number(studioSeedInputEl.value) || 0)));
    studioSeed = value;
    storage.set(STUDIO_SEED_KEY, String(value));
  });
  const diceBtn = sIconBtn(S_ICON_DICE, st('seed_random'), function () {
    studioSeed = Math.floor(Math.random() * 1000000);
    studioSeedInputEl.value = String(studioSeed);
    storage.set(STUDIO_SEED_KEY, String(studioSeed));
  });
  diceBtn.dataset.studioLabel = 'seed_random';
  studioSeedLockBtn = sIconBtn(S_ICON_UNLOCK, st('seed_lock'), function () {
    studioSeedLock = !studioSeedLock;
    storage.set(STUDIO_SEED_LOCK_KEY, studioSeedLock ? '1' : '0');
    syncSeedLock();
  });
  seedGroup.append(seedLabel, studioSeedInputEl, diceBtn, studioSeedLockBtn);

  const negativeGroup = sEl('div', { display: 'flex', alignItems: 'center', gap: 'var(--sp-2)', flex: '1', minWidth: 'calc(var(--sp-10) + var(--sp-9))' });
  negativeGroup.className = 'studio-option-group';
  const negativeLabel = sEl('label', { whiteSpace: 'nowrap' });
  negativeLabel.className = 'settings-label';
  negativeLabel.dataset.studioLabel = 'negative';
  studioNegativeEl = document.createElement('input');
  studioNegativeEl.type = 'text';
  studioNegativeEl.maxLength = 300;
  studioNegativeEl.value = studioNegative;
  studioNegativeEl.id = 'studio-negative-input';
  negativeLabel.htmlFor = 'studio-negative-input';
  studioNegativeEl.className = 'input';
  Object.assign(studioNegativeEl.style, {
    flex: '1',
    minWidth: 'calc(var(--sp-9) + var(--sp-5))',
    height: 'var(--h-sm)',
    padding: '0 var(--sp-3)',
    fontSize: 'var(--fs-body)'
  });
  studioNegativeEl.addEventListener('input', function () {
    studioNegative = studioNegativeEl.value;
    storage.set(STUDIO_NEGATIVE_KEY, studioNegative);
  });
  negativeGroup.append(negativeLabel, studioNegativeEl);

  studioSizeHintEl = sEl('span', { whiteSpace: 'nowrap', marginLeft: 'auto' });
  studioSizeHintEl.className = 'caption num';
  studioSizeHintEl.setAttribute('aria-live', 'polite');

  studioParamsEl.append(qualityGroup, seedGroup, negativeGroup, studioSizeHintEl);
  studioControlsCard.appendChild(studioParamsEl);
  syncSeedLock();
  syncSizeHint();
}

function syncSeedLock() {
  if (!studioSeedLockBtn) return;
  studioSeedLockBtn.innerHTML = studioSeedLock ? S_ICON_LOCK : S_ICON_UNLOCK;
  const label = studioSeedLock ? st('seed_unlock') : st('seed_lock');
  studioSeedLockBtn.title = label;
  studioSeedLockBtn.setAttribute('aria-label', label);
  studioSeedLockBtn.setAttribute('aria-pressed', studioSeedLock ? 'true' : 'false');
  studioSeedLockBtn.style.color = studioSeedLock ? 'var(--accent)' : 'var(--text-2)';
  studioSeedLockBtn.style.background = studioSeedLock ? 'var(--accent-soft)' : 'transparent';
}

function syncSizeHint() {
  if (!studioSizeHintEl) return;
  const plan = resolveOutputPlan();
  studioSizeHintEl.textContent = st('size_hint') + ': ' + plan.width + '×' + plan.height;
}

function buildToolbar() {
  if (!studioGallerySection || !studioGridEl || studioToolbarEl) return;
  studioToolbarEl = sEl('div', { display: 'flex', flexDirection: 'column', gap: 'var(--sp-2)' });

  const searchRow = sEl('div', { display: 'flex', gap: 'var(--sp-2)', flexWrap: 'wrap', alignItems: 'center' });
  const searchWrap = sEl('div', { flex: '1', minWidth: 'calc(var(--sp-10) + var(--sp-8) + var(--sp-2))' });
  searchWrap.className = 'model-search-bar';
  searchWrap.innerHTML = S_ICON_SEARCH;
  studioSearchEl = document.createElement('input');
  studioSearchEl.type = 'text';
  studioSearchEl.className = 'input';
  studioSearchEl.value = studioView.query;
  studioSearchEl.setAttribute('autocomplete', 'off');
  studioSearchEl.setAttribute('spellcheck', 'false');
  studioSearchEl.addEventListener('input', function () {
    studioView.query = studioSearchEl.value;
    persistViewSoon();
    if (studioSearchTimer) clearTimeout(studioSearchTimer);
    studioSearchTimer = setTimeout(function () {
      studioSearchTimer = null;
      renderStudioGallery();
    }, STUDIO_SEARCH_DEBOUNCE);
  });
  searchWrap.appendChild(studioSearchEl);

  studioSortEl = sSelect();
  ['manual', 'newest', 'oldest', 'model'].forEach(function (value) {
    const option = document.createElement('option');
    option.value = value;
    studioSortEl.appendChild(option);
  });
  studioSortEl.value = studioView.sort;
  studioSortEl.addEventListener('change', function () {
    studioView.sort = studioSortEl.value;
    persistView();
    renderStudioGallery();
  });

  studioModelFilterEl = sSelect({ maxWidth: 'calc(var(--sp-10) + var(--sp-8))' });
  studioModelFilterEl.addEventListener('change', function () {
    studioView.model = studioModelFilterEl.value;
    persistView();
    renderStudioGallery();
  });

  studioRatioFilterEl = sSelect();
  studioRatioFilterEl.addEventListener('change', function () {
    studioView.ratio = studioRatioFilterEl.value;
    persistView();
    renderStudioGallery();
  });

  searchRow.append(searchWrap, studioSortEl, studioModelFilterEl, studioRatioFilterEl);

  const pillsRow = sEl('div', { display: 'flex', gap: 'var(--sp-2)', flexWrap: 'wrap', alignItems: 'center' });
  studioFavPillEl = sPill(st('favorites'), function () {
    studioView.favorites = !studioView.favorites;
    persistView();
    renderStudioGallery();
  });
  studioResetPillEl = sPill(st('reset_filters'), resetStudioFilters);
  studioUndoChipEl = sPill(st('undo'), performStudioUndo);
  studioUndoChipEl.style.display = 'none';
  studioUndoChipEl.style.color = 'var(--accent)';
  studioUndoChipEl.style.background = 'var(--accent-soft)';
  studioCountEl = sEl('span', { marginLeft: 'auto' });
  studioCountEl.className = 'caption num';
  studioCountEl.setAttribute('aria-live', 'polite');
  pillsRow.append(studioFavPillEl, studioResetPillEl, studioUndoChipEl, studioCountEl);

  studioBulkBarEl = sEl('div', {
    display: 'none',
    gap: 'var(--sp-2)',
    flexWrap: 'wrap',
    alignItems: 'center',
    padding: 'var(--sp-2) var(--sp-3)',
    border: '1px solid var(--accent)',
    borderRadius: 'var(--r-md)',
    background: 'var(--accent-soft)'
  });

  studioToolbarEl.append(searchRow, pillsRow, studioBulkBarEl);
  studioGallerySection.insertBefore(studioToolbarEl, studioGridEl);
  studioGridEl.setAttribute('role', 'group');
  refreshToolbarLabels();
}

function refreshToolbarLabels() {
  if (studioSearchEl) {
    studioSearchEl.placeholder = st('search_gallery');
    studioSearchEl.setAttribute('aria-label', st('search_gallery'));
  }
  if (studioGridEl) studioGridEl.setAttribute('aria-label', st('gallery_label'));
  if (studioSortEl) {
    studioSortEl.setAttribute('aria-label', st('sort'));
    const labels = { manual: st('sort_manual'), newest: st('sort_newest'), oldest: st('sort_oldest'), model: st('sort_model') };
    Array.prototype.forEach.call(studioSortEl.options, function (option) {
      option.textContent = labels[option.value] || option.value;
    });
    studioSortEl.value = studioView.sort;
  }
  if (studioRatioFilterEl) {
    studioRatioFilterEl.setAttribute('aria-label', st('filter_ratio'));
    studioRatioFilterEl.innerHTML = '';
    const all = document.createElement('option');
    all.value = 'all';
    all.textContent = st('filter_ratio') + ': ' + st('filter_all');
    studioRatioFilterEl.appendChild(all);
    STUDIO_RATIOS.forEach(function (ratio) {
      const option = document.createElement('option');
      option.value = ratio;
      option.textContent = ratio;
      studioRatioFilterEl.appendChild(option);
    });
    studioRatioFilterEl.value = studioView.ratio;
  }
  if (studioFavPillEl) {
    studioFavPillEl.textContent = st('favorites');
    studioFavPillEl.classList.toggle('active', studioView.favorites);
    studioFavPillEl.setAttribute('aria-pressed', studioView.favorites ? 'true' : 'false');
  }
  if (studioResetPillEl) studioResetPillEl.textContent = st('reset_filters');
  if (studioUndoChipEl) studioUndoChipEl.textContent = st('undo');
  if (studioParamsEl) {
    Array.prototype.forEach.call(studioParamsEl.querySelectorAll('[data-studio-label]'), function (el) {
      const key = el.dataset.studioLabel;
      if (key === 'seed_random') {
        el.title = st(key);
        el.setAttribute('aria-label', st(key));
      } else {
        el.textContent = st(key);
      }
    });
  }
  if (studioQualitySelectEl) {
    studioQualitySelectEl.setAttribute('aria-label', st('quality'));
    Array.prototype.forEach.call(studioQualitySelectEl.options, function (option) {
      option.textContent = st('quality_' + option.value);
    });
    studioQualitySelectEl.value = studioQuality;
  }
  if (studioNegativeEl) {
    studioNegativeEl.placeholder = st('negative_placeholder');
    studioNegativeEl.setAttribute('aria-label', st('negative'));
  }
  if (studioSeedInputEl) studioSeedInputEl.setAttribute('aria-label', st('seed'));
  syncSeedLock();
  syncSizeHint();
  syncModelFilterOptions();
}

function syncModelFilterOptions() {
  if (!studioModelFilterEl) return;
  const models = [];
  studioGallery.forEach(function (item) {
    const model = findStudioModel(item.model);
    const id = model ? model.id : item.model;
    if (models.indexOf(id) === -1) models.push(id);
  });
  const key = models.join('|') + '::' + studioView.model + '::' + (typeof currentLang !== 'undefined' ? currentLang : 'ru');
  if (key === studioModelOptionsKey) return;
  studioModelOptionsKey = key;
  if (studioView.model !== 'all' && models.indexOf(studioView.model) === -1) {
    studioView.model = 'all';
    persistView();
  }
  studioModelFilterEl.innerHTML = '';
  const all = document.createElement('option');
  all.value = 'all';
  all.textContent = st('filter_model') + ': ' + st('filter_all');
  studioModelFilterEl.appendChild(all);
  models.forEach(function (model) {
    const option = document.createElement('option');
    option.value = model;
    option.textContent = sModelLabel(model);
    studioModelFilterEl.appendChild(option);
  });
  studioModelFilterEl.value = studioView.model;
  studioModelFilterEl.setAttribute('aria-label', st('filter_model'));
}

function resetStudioFilters() {
  studioView.query = '';
  studioView.model = 'all';
  studioView.ratio = 'all';
  studioView.favorites = false;
  studioView.sort = 'manual';
  if (studioSearchEl) studioSearchEl.value = '';
  if (studioSearchTimer) { clearTimeout(studioSearchTimer); studioSearchTimer = null; }
  studioModelOptionsKey = '';
  persistView();
  refreshToolbarLabels();
  renderStudioGallery();
}

function renderBulkBar(items) {
  if (!studioBulkBarEl) return;
  studioBulkBarEl.innerHTML = '';
  if (!studioSelected.size) {
    studioBulkBarEl.style.display = 'none';
    return;
  }
  const list = items || deriveItems();
  studioBulkBarEl.style.display = 'flex';
  const bulkCount = sEl('span', { fontWeight: 'var(--fw-semibold)', color: 'var(--text)' }, st('selected_count') + ': ' + sNumber(studioSelected.size));
  bulkCount.className = 'small';
  studioBulkBarEl.appendChild(bulkCount);
  studioBulkBarEl.appendChild(sPill(st('select_all'), function () {
    list.forEach(function (item) { studioSelected.add(item.id); });
    renderStudioGallery();
  }));
  studioBulkBarEl.appendChild(sPill(st('favorite_selected'), function () {
    studioGallery.forEach(function (item) {
      if (studioSelected.has(item.id)) item.favorite = true;
    });
    persistGallery();
    renderStudioGallery();
  }));
  const removePill = sPill(st('delete_selected'), deleteSelected);
  removePill.style.color = 'var(--danger)';
  removePill.style.background = 'var(--danger-soft)';
  studioBulkBarEl.appendChild(removePill);
  studioBulkBarEl.appendChild(sPill(st('clear_selection'), function () {
    studioSelected.clear();
    renderStudioGallery();
  }));
}

function buildEmpty() {
  const filtered = studioGallery.length > 0;
  const wrap = sEl('div', {
    gridColumn: '1 / -1',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 'var(--sp-3)',
    padding: 'var(--sp-7) var(--sp-5)',
    textAlign: 'center',
    border: '1px dashed var(--border-strong)',
    borderRadius: 'var(--r-lg)',
    background: 'var(--surface)'
  });
  const mark = sEl('div', { color: 'var(--text-3)' });
  mark.innerHTML = sIconSvg(filtered ? 'i-search' : 'i-image', 'ic-24');
  mark.setAttribute('aria-hidden', 'true');
  const title = sEl('div', null, filtered ? st('nothing_found') : st('empty_title'));
  title.className = 'title';
  const body = sEl('div', { maxWidth: 'var(--measure)' }, filtered ? st('nothing_found_body') : st('empty_body'));
  body.className = 'caption';
  wrap.append(mark, title, body);
  const emptyAction = document.createElement('button');
  emptyAction.type = 'button';
  emptyAction.className = 'btn btn-primary btn-sm';
  emptyAction.textContent = filtered ? st('reset_filters') : st('empty_action');
  emptyAction.addEventListener('click', function () {
    if (filtered) {
      resetStudioFilters();
      return;
    }
    if (studioPromptEl) studioPromptEl.focus();
  });
  wrap.appendChild(emptyAction);
  return wrap;
}

function moveStudioItem(id, delta) {
  if (studioView.sort !== 'manual') return;
  const list = deriveItems();
  const index = list.findIndex(function (item) { return item.id === id; });
  if (index < 0) return;
  const target = list[index + delta];
  if (!target) return;
  reorderStudio(id, target.id, delta > 0);
  const card = studioGridEl ? studioGridEl.querySelector('.studio-card[data-id="' + CSS.escape(id) + '"]') : null;
  if (card) card.focus();
}

function buildCard(item) {
  const card = sEl('div');
  card.className = 'studio-card';
  card.dataset.id = item.id;
  card.tabIndex = 0;
  card.setAttribute('role', 'group');
  card.setAttribute('aria-label', item.prompt ? item.prompt.slice(0, 80) : st('preview'));
  const manual = studioView.sort === 'manual';
  card.draggable = manual;
  if (manual && !sTouchUi()) card.title = st('drag_hint');
  if (studioSelected.has(item.id)) {
    card.style.borderColor = 'var(--accent)';
  }

  const img = document.createElement('img');
  img.src = item.url;
  img.alt = item.prompt || st('preview');
  img.loading = 'lazy';
  img.decoding = 'async';
  img.referrerPolicy = 'no-referrer';
  img.addEventListener('error', function () { showCardError(card, item); });
  card.appendChild(img);

  const badge = sEl('span', { maxWidth: 'calc(100% - var(--sp-9))', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }, sModelLabel(item.model) + ' • ' + item.ratio);
  badge.className = 'studio-card-badge';
  card.appendChild(badge);

  const selectWrap = sEl('label', {
    position: 'absolute',
    top: 'var(--sp-2)',
    right: 'var(--sp-2)',
    width: 'var(--sp-5)',
    height: 'var(--sp-5)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 'var(--r-sm)',
    background: 'var(--surface)',
    border: '1px solid var(--border)',
    cursor: 'pointer',
    zIndex: '6'
  });
  selectWrap.title = st('select_item');
  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.checked = studioSelected.has(item.id);
  checkbox.setAttribute('aria-label', st('select_item'));
  checkbox.style.accentColor = 'var(--accent)';
  checkbox.style.cursor = 'pointer';
  checkbox.addEventListener('click', function (e) { e.stopPropagation(); });
  checkbox.addEventListener('keydown', function (e) { e.stopPropagation(); });
  checkbox.addEventListener('change', function () {
    if (checkbox.checked) studioSelected.add(item.id);
    else studioSelected.delete(item.id);
    renderStudioGallery();
  });
  selectWrap.appendChild(checkbox);
  selectWrap.addEventListener('click', function (e) { e.stopPropagation(); });
  card.appendChild(selectWrap);

  const favBtn = sIconBtn(S_ICON_STAR, item.favorite ? st('remove_favorite') : st('add_favorite'), function () {
    toggleFavorite(item.id);
  }, {
    position: 'absolute',
    top: 'var(--sp-2)',
    right: 'calc(var(--sp-2) + var(--sp-5) + var(--sp-1))',
    width: 'var(--sp-5)',
    height: 'var(--sp-5)',
    justifyContent: 'center',
    zIndex: '6',
    background: 'var(--surface)',
    border: '1px solid var(--border)',
    color: item.favorite ? 'var(--warning)' : 'var(--text-2)'
  });
  favBtn.setAttribute('aria-pressed', item.favorite ? 'true' : 'false');
  if (item.favorite) favBtn.querySelector('svg').style.fill = 'currentColor';
  card.appendChild(favBtn);

  const overlay = sEl('div');
  overlay.className = 'studio-card-overlay';
  if (sTouchUi() || studioSelected.has(item.id)) overlay.style.opacity = '1';
  const prompt = sEl('span');
  prompt.className = 'studio-card-prompt';
  prompt.textContent = item.prompt || '—';
  overlay.appendChild(prompt);

  const actions = sEl('div', { display: 'flex', gap: 'var(--sp-1)', flexWrap: 'wrap' });
  actions.appendChild(sIconBtn(S_ICON_EXPAND, st('open_item'), function () { openLightbox(item.id); }));
  actions.appendChild(sIconBtn(S_ICON_WAND, st('reuse_prompt'), function () { reusePrompt(item); }));
  actions.appendChild(sIconBtn(S_ICON_COPY, st('copy_prompt'), function () { copyPrompt(item); }));
  actions.appendChild(sIconBtn(S_ICON_DOWNLOAD, st('download'), function () { downloadItem(item); }));
  if (manual) {
    actions.appendChild(sIconBtn(S_ICON_LEFT, st('move_left'), function () { moveStudioItem(item.id, -1); }));
    actions.appendChild(sIconBtn(S_ICON_RIGHT, st('move_right'), function () { moveStudioItem(item.id, 1); }));
  }
  const delBtn = sIconBtn(S_ICON_TRASH, st('delete_item'), function () { deleteItem(item.id); });
  delBtn.style.color = 'var(--danger)';
  actions.appendChild(delBtn);
  overlay.appendChild(actions);
  card.appendChild(overlay);

  card.addEventListener('click', function (e) {
    if (e.target.closest('button, input, label')) return;
    openLightbox(item.id);
  });
  card.addEventListener('keydown', function (e) {
    if (e.target !== card) return;
    if (e.altKey && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
      e.preventDefault();
      moveStudioItem(item.id, e.key === 'ArrowRight' ? 1 : -1);
      return;
    }
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openLightbox(item.id);
    }
  });

  if (manual) {
    card.addEventListener('dragstart', function (e) {
      studioDragId = item.id;
      card.style.opacity = '0.45';
      if (e.dataTransfer) {
        e.dataTransfer.effectAllowed = 'move';
        try { e.dataTransfer.setData('text/plain', item.id); } catch (err) {}
      }
    });
    card.addEventListener('dragend', function () {
      studioDragId = null;
      card.style.opacity = '';
      card.style.outline = '';
    });
    card.addEventListener('dragover', function (e) {
      if (!studioDragId || studioDragId === item.id) return;
      e.preventDefault();
      if (e.dataTransfer) e.dataTransfer.dropEffect = 'move';
      card.style.outline = '2px dashed var(--accent)';
    });
    card.addEventListener('dragleave', function () { card.style.outline = ''; });
    card.addEventListener('drop', function (e) {
      e.preventDefault();
      card.style.outline = '';
      if (!studioDragId || studioDragId === item.id) return;
      const rect = card.getBoundingClientRect();
      const vertical = rect.height ? (e.clientY - rect.top) / rect.height : 0.5;
      const horizontal = rect.width ? (e.clientX - rect.left) / rect.width : 0.5;
      const after = vertical > 0.6 || (vertical >= 0.4 && horizontal > 0.5);
      reorderStudio(studioDragId, item.id, after);
      studioDragId = null;
    });
  }

  return card;
}

function showCardError(card, item) {
  if (!card || !card.isConnected) return;
  card.innerHTML = '';
  card.style.cursor = 'default';
  const box = sEl('div');
  box.className = 'studio-card-loading';
  box.style.padding = 'var(--sp-3)';
  box.style.textAlign = 'center';
  const icon = sEl('div', { color: 'var(--danger)' });
  icon.innerHTML = S_ICON_ALERT;
  const text = sEl('div', null, st('load_failed'));
  text.className = 'caption';
  const row = sEl('div', { display: 'flex', gap: 'var(--sp-2)', flexWrap: 'wrap', justifyContent: 'center' });
  row.appendChild(sPill(st('retry_load'), function () { renderStudioGallery(); }));
  row.appendChild(sPill(st('regenerate'), function () { reusePrompt(item, true); }));
  const del = sPill(st('delete_item'), function () { deleteItem(item.id); });
  del.style.color = 'var(--danger)';
  del.style.background = 'var(--danger-soft)';
  row.appendChild(del);
  box.append(icon, text, row);
  box.addEventListener('click', function (e) { e.stopPropagation(); });
  card.appendChild(box);
}

function buildLoadingCard() {
  const card = sEl('div');
  card.className = 'studio-card';
  card.style.borderColor = 'var(--accent)';
  const box = sEl('div');
  box.className = 'studio-card-loading';
  const spinner = sEl('div');
  spinner.className = 'studio-spinner';
  const label = sEl('span', null, st('loading'));
  const timer = sEl('span', null, '0 ' + st('elapsed'));
  timer.className = 'caption num';
  const cancel = sPill(st('cancel'), stopStudioGeneration);
  box.append(spinner, label, timer, cancel);
  card.appendChild(box);
  card._timerEl = timer;
  return card;
}

function restoreGenerationParams(params) {
  if (!params) return;
  if (studioPromptEl) {
    studioPromptEl.value = params.prompt;
    studioPromptEl.dispatchEvent(new Event('input', { bubbles: true }));
  }
  studioNegative = params.negative || '';
  if (studioNegativeEl) studioNegativeEl.value = studioNegative;
  storage.set(STUDIO_NEGATIVE_KEY, studioNegative);
  if (STUDIO_RATIOS.indexOf(params.ratio) !== -1) setAspectRatio(params.ratio);
  if (params.quality && STUDIO_QUALITIES.some(function (q) { return q.id === params.quality; })) {
    studioQuality = params.quality;
    storage.set(STUDIO_QUALITY_KEY, studioQuality);
    if (studioQualitySelectEl) studioQualitySelectEl.value = studioQuality;
  }
  if (findStudioModel(params.model)) selectStudioModel(params.model, true);
  if (isFinite(params.seed)) {
    studioSeed = params.seed;
    studioSeedLock = true;
    storage.set(STUDIO_SEED_KEY, String(params.seed));
    storage.set(STUDIO_SEED_LOCK_KEY, '1');
    if (studioSeedInputEl) studioSeedInputEl.value = String(params.seed);
    syncSeedLock();
  }
  syncSizeHint();
  syncGenerateButton();
}

function buildGenerationErrorCard(message, params) {
  const card = sEl('div');
  card.className = 'studio-card';
  card.style.borderColor = 'var(--danger)';
  const box = sEl('div');
  box.className = 'studio-card-loading';
  box.style.padding = 'var(--sp-3)';
  box.style.textAlign = 'center';
  const icon = sEl('div', { color: 'var(--danger)' });
  icon.innerHTML = S_ICON_ALERT;
  const text = sEl('div', { maxHeight: 'var(--sp-9)', overflow: 'auto' }, message);
  text.className = 'caption';
  const row = sEl('div', { display: 'flex', gap: 'var(--sp-2)', flexWrap: 'wrap', justifyContent: 'center' });
  row.appendChild(sPill(st('retry_generation'), function () {
    studioErrorCard = null;
    restoreGenerationParams(params);
    generateStudioImage();
  }));
  row.appendChild(sPill(st('dismiss'), function () {
    studioErrorCard = null;
    renderStudioGallery();
  }));
  box.append(icon, text, row);
  card.appendChild(box);
  return card;
}

function renderStudioGallery() {
  if (!studioGridEl) return;
  const active = document.activeElement;
  const activeCard = active && active.closest ? active.closest('.studio-card') : null;
  const activeId = activeCard && studioGridEl.contains(activeCard) ? activeCard.dataset.id : null;

  studioGridEl.innerHTML = '';
  if (studioGeneration && studioGeneration.card) studioGridEl.appendChild(studioGeneration.card);
  if (studioErrorCard) studioGridEl.appendChild(studioErrorCard);
  const items = deriveItems();
  if (!items.length) studioGridEl.appendChild(buildEmpty());
  else items.forEach(function (item) { studioGridEl.appendChild(buildCard(item)); });

  const validIds = {};
  studioGallery.forEach(function (item) { validIds[item.id] = true; });
  Array.from(studioSelected).forEach(function (id) {
    if (!validIds[id]) studioSelected.delete(id);
  });

  if (studioCountEl) {
    studioCountEl.textContent = sNumber(items.length) + ' / ' + sNumber(studioGallery.length) + ' ' + sPlural('items_count', studioGallery.length);
  }
  syncModelFilterOptions();
  renderBulkBar(items);
  if (studioUndoChipEl) studioUndoChipEl.style.display = studioUndo ? 'inline-flex' : 'none';
  if (studioLightboxModal && studioLightboxModal.style.display === 'flex') syncLightbox(items);

  if (activeId) {
    const restored = studioGridEl.querySelector('.studio-card[data-id="' + CSS.escape(activeId) + '"]');
    if (restored) restored.focus();
  }
}

function reorderStudio(dragId, targetId, after) {
  const from = studioGallery.findIndex(function (i) { return i.id === dragId; });
  if (from < 0) return;
  const moved = studioGallery.splice(from, 1)[0];
  let index = studioGallery.findIndex(function (i) { return i.id === targetId; });
  if (index < 0) index = studioGallery.length - 1;
  studioGallery.splice(after ? index + 1 : index, 0, moved);
  persistGallery();
  renderStudioGallery();
}

function toggleFavorite(id) {
  const item = studioGallery.find(function (i) { return i.id === id; });
  if (!item) return;
  item.favorite = !item.favorite;
  persistGallery();
  renderStudioGallery();
}

function deleteItem(id) {
  const index = studioGallery.findIndex(function (i) { return i.id === id; });
  if (index < 0) return;
  pushStudioUndo(snapshotGallery());
  studioGallery.splice(index, 1);
  studioSelected.delete(id);
  if (studioLightboxId === id) closeLightbox();
  studioModelOptionsKey = '';
  persistGallery();
  renderStudioGallery();
  sNotify(st('deleted_one'), false, undoAction());
}

function deleteSelected() {
  if (!studioSelected.size) return;
  const count = studioSelected.size;
  pushStudioUndo(snapshotGallery());
  studioGallery = studioGallery.filter(function (item) { return !studioSelected.has(item.id); });
  if (studioLightboxId && studioSelected.has(studioLightboxId)) closeLightbox();
  studioSelected.clear();
  studioModelOptionsKey = '';
  persistGallery();
  renderStudioGallery();
  sNotify(st('deleted_many') + sNumber(count), false, undoAction());
}

function clearStudioGallery() {
  if (!studioGallery.length) {
    sNotify(st('empty_title'));
    return;
  }
  if (!confirm(st('confirm_clear'))) return;
  pushStudioUndo(snapshotGallery());
  studioGallery = [];
  studioSelected.clear();
  studioModelOptionsKey = '';
  closeLightbox();
  persistGallery();
  renderStudioGallery();
  sNotify(st('gallery_cleared'), false, undoAction());
}

function reusePrompt(item, generate) {
  if (!studioPromptEl || !item) return;
  studioPromptEl.value = item.prompt || '';
  studioNegative = item.negative || '';
  if (studioNegativeEl) studioNegativeEl.value = studioNegative;
  storage.set(STUDIO_NEGATIVE_KEY, studioNegative);
  if (STUDIO_RATIOS.indexOf(item.ratio) !== -1) setAspectRatio(item.ratio);
  if (findStudioModel(item.model)) selectStudioModel(item.model, true);
  if (isFinite(item.seed)) {
    studioSeed = item.seed;
    if (studioSeedInputEl) studioSeedInputEl.value = String(item.seed);
    storage.set(STUDIO_SEED_KEY, String(item.seed));
  }
  studioPromptEl.dispatchEvent(new Event('input', { bubbles: true }));
  closeLightbox();
  if (typeof setAppMode === 'function') setAppMode('studio');
  studioPromptEl.focus();
  if (generate) generateStudioImage();
  else sNotify(st('prompt_restored'));
}

async function copyPrompt(item) {
  const text = item && item.prompt ? item.prompt : '';
  if (!text) return;
  let ok = false;
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      ok = true;
    }
  } catch (e) {}
  if (!ok) {
    const previous = document.activeElement;
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      Object.assign(ta.style, { position: 'fixed', top: '-1000px', opacity: '0' });
      document.body.appendChild(ta);
      ta.select();
      ok = document.execCommand('copy');
      ta.remove();
    } catch (e) { ok = false; }
    if (previous && previous.isConnected && typeof previous.focus === 'function') previous.focus();
  }
  sNotify(ok ? st('prompt_copied') : st('copy_error'), !ok);
}

function extensionFor(type, url) {
  const map = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp', 'image/gif': 'gif', 'image/svg+xml': 'svg', 'image/avif': 'avif' };
  if (type && map[type.split(';')[0].trim().toLowerCase()]) return map[type.split(';')[0].trim().toLowerCase()];
  const clean = String(url || '').split('?')[0];
  const match = clean.match(/\.(png|jpe?g|webp|gif|svg|avif)$/i);
  if (match) return match[1].toLowerCase().replace('jpeg', 'jpg');
  if (clean.indexOf('data:image/') === 0) {
    const mime = clean.slice(5, clean.indexOf(';'));
    if (map[mime]) return map[mime];
  }
  return 'png';
}

function triggerDownload(href, filename) {
  const link = document.createElement('a');
  link.href = href;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
}

async function downloadItem(item) {
  if (!item || !item.url) return;
  const base = 'NikitaAI_' + sSlug(item.prompt) + '_' + item.seed;
  if (item.url.indexOf('data:') === 0) {
    triggerDownload(item.url, base + '.' + extensionFor(item.mediaType, item.url));
    return;
  }
  const controller = new AbortController();
  const timer = setTimeout(function () { controller.abort(); }, 20000);
  try {
    const response = await fetch(item.url, { signal: controller.signal, mode: 'cors', credentials: 'omit' });
    if (!response.ok) throw new Error(String(response.status));
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    triggerDownload(url, base + '.' + extensionFor(blob.type || item.mediaType, item.url));
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
  } catch (e) {
    window.open(item.url, '_blank', 'noopener');
  } finally {
    clearTimeout(timer);
  }
}

function retryLightboxImage() {
  const item = currentLightboxItem();
  if (!item || !studioLightboxImg) return;
  if (studioLightboxErrorEl) studioLightboxErrorEl.style.display = 'none';
  studioLightboxImg.removeAttribute('src');
  requestAnimationFrame(function () {
    if (studioLightboxModal && studioLightboxModal.style.display === 'flex') studioLightboxImg.src = item.url;
  });
}

function buildLightboxChrome() {
  if (!studioLightboxContent || studioLightboxMetaEl) return;
  if (studioLightboxPrompt) {
    studioLightboxPrompt.style.display = 'block';
    studioLightboxPrompt.style.webkitLineClamp = 'unset';
    studioLightboxPrompt.style.overflow = 'visible';
    studioLightboxPrompt.style.maxHeight = 'var(--sp-9)';
    studioLightboxPrompt.style.overflowY = 'auto';
  }
  studioLightboxErrorEl = sEl('div', { display: 'none', alignItems: 'center', gap: 'var(--sp-2)', flexWrap: 'wrap', color: 'var(--danger)' });
  studioLightboxErrorEl.className = 'caption';
  const errorText = sEl('span', null, st('load_failed'));
  errorText.dataset.studioError = '1';
  const errorRetry = sPill(st('retry_load'), retryLightboxImage);
  errorRetry.dataset.studioErrorRetry = '1';
  studioLightboxErrorEl.append(errorText, errorRetry);
  studioLightboxMetaEl = sEl('div', { display: 'flex', flexWrap: 'wrap', gap: 'var(--sp-2)' });
  studioLightboxActionsEl = sEl('div', { display: 'flex', flexWrap: 'wrap', gap: 'var(--sp-2)' });
  studioLightboxContent.append(studioLightboxErrorEl, studioLightboxMetaEl, studioLightboxActionsEl);

  const navStyle = {
    position: 'absolute',
    top: '50%',
    transform: 'translateY(-50%)',
    width: 'var(--h-lg)',
    height: 'var(--h-lg)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 'var(--r-full)',
    background: 'var(--surface)',
    border: '1px solid var(--border)',
    color: 'var(--text-2)',
    cursor: 'pointer',
    zIndex: '12',
    padding: '0'
  };
  studioLightboxPrevBtn = sEl('button', Object.assign({}, navStyle, { left: 'var(--sp-2)' }));
  studioLightboxPrevBtn.type = 'button';
  studioLightboxPrevBtn.innerHTML = S_ICON_LEFT;
  studioLightboxPrevBtn.addEventListener('click', function () { navigateLightbox(-1); });
  studioLightboxNextBtn = sEl('button', Object.assign({}, navStyle, { right: 'var(--sp-2)' }));
  studioLightboxNextBtn.type = 'button';
  studioLightboxNextBtn.innerHTML = S_ICON_RIGHT;
  studioLightboxNextBtn.addEventListener('click', function () { navigateLightbox(1); });
  studioLightboxContent.append(studioLightboxPrevBtn, studioLightboxNextBtn);

  if (studioLightboxImg) {
    studioLightboxImg.addEventListener('error', function () {
      if (studioLightboxErrorEl && studioLightboxImg.getAttribute('src')) studioLightboxErrorEl.style.display = 'flex';
    });
    studioLightboxImg.addEventListener('load', function () {
      if (studioLightboxErrorEl) studioLightboxErrorEl.style.display = 'none';
    });
  }
  if (studioLightboxDownload) {
    studioLightboxDownload.addEventListener('click', function (e) {
      e.preventDefault();
      const item = currentLightboxItem();
      if (item) downloadItem(item);
    });
  }
}

function currentLightboxItem() {
  if (studioLightboxTransient) return studioLightboxTransient;
  return studioGallery.find(function (i) { return i.id === studioLightboxId; }) || null;
}

function metaChip(label, value) {
  const chip = sEl('span');
  chip.className = 'model-tag';
  chip.textContent = label + ': ' + value;
  return chip;
}

function syncLightbox(items) {
  const item = currentLightboxItem();
  if (!item) {
    closeLightbox();
    return;
  }
  if (studioLightboxImg && studioLightboxImg.getAttribute('src') !== item.url) {
    studioLightboxImg.src = item.url;
    studioLightboxImg.alt = item.prompt || st('preview');
  }
  if (studioLightboxPrompt) studioLightboxPrompt.textContent = item.prompt || '—';
  if (studioLightboxMetaEl) {
    studioLightboxMetaEl.innerHTML = '';
    studioLightboxMetaEl.append(
      metaChip(st('meta_model'), sModelLabel(item.model)),
      metaChip(st('filter_ratio'), item.ratio),
      metaChip(st('meta_size'), item.width + '×' + item.height),
      metaChip(st('meta_seed'), String(item.seed)),
      metaChip(st('meta_date'), sDate(item.created))
    );
  }
  if (studioLightboxActionsEl) {
    studioLightboxActionsEl.innerHTML = '';
    studioLightboxFavBtn = sPill(item.favorite ? st('remove_favorite') : st('add_favorite'), function () {
      if (studioLightboxTransient) return;
      toggleFavorite(item.id);
    });
    studioLightboxFavBtn.setAttribute('aria-pressed', item.favorite ? 'true' : 'false');
    studioLightboxZoomBtn = sPill(studioLightboxZoom ? st('zoom_out') : st('zoom_in'), function () {
      studioLightboxZoom = !studioLightboxZoom;
      applyLightboxZoom();
      syncLightbox();
    });
    studioLightboxActionsEl.append(
      studioLightboxFavBtn,
      studioLightboxZoomBtn,
      sPill(st('reuse_prompt'), function () { reusePrompt(item); }),
      sPill(st('copy_prompt'), function () { copyPrompt(item); })
    );
    if (!studioLightboxTransient) {
      const del = sPill(st('delete_item'), function () { deleteItem(item.id); });
      del.style.color = 'var(--danger)';
      del.style.background = 'var(--danger-soft)';
      studioLightboxActionsEl.appendChild(del);
    }
  }
  if (studioLightboxDownload) {
    studioLightboxDownload.href = item.url;
    studioLightboxDownload.download = 'NikitaAI_' + sSlug(item.prompt) + '_' + item.seed + '.' + extensionFor(item.mediaType, item.url);
  }
  const list = items || deriveItems();
  const index = list.findIndex(function (i) { return i.id === item.id; });
  const canNavigate = !studioLightboxTransient && list.length > 1 && index >= 0;
  if (studioLightboxPrevBtn) {
    studioLightboxPrevBtn.style.display = canNavigate ? 'flex' : 'none';
    studioLightboxPrevBtn.title = st('prev');
    studioLightboxPrevBtn.setAttribute('aria-label', st('prev'));
  }
  if (studioLightboxNextBtn) {
    studioLightboxNextBtn.style.display = canNavigate ? 'flex' : 'none';
    studioLightboxNextBtn.title = st('next');
    studioLightboxNextBtn.setAttribute('aria-label', st('next'));
  }
}

function applyLightboxZoom() {
  if (!studioLightboxImg || !studioLightboxContent) return;
  studioLightboxImg.style.maxHeight = studioLightboxZoom ? 'none' : '68dvh';
  studioLightboxImg.style.width = studioLightboxZoom ? 'auto' : '';
  studioLightboxImg.style.maxWidth = studioLightboxZoom ? 'none' : '100%';
  studioLightboxContent.style.overflowY = studioLightboxZoom ? 'auto' : 'visible';
}

function openLightbox(idOrUrl, prompt) {
  if (!studioLightboxModal) return;
  let item = studioGallery.find(function (i) { return i.id === idOrUrl; }) || null;
  if (!item) {
    item = studioGallery.find(function (i) { return i.url === idOrUrl; }) || null;
    if (!item && typeof idOrUrl === 'string' && idOrUrl) {
      studioLightboxTransient = normalizeItem({ url: idOrUrl, prompt: prompt || '', ratio: currentAspectRatio });
    } else {
      studioLightboxTransient = null;
    }
  } else {
    studioLightboxTransient = null;
  }
  if (!item && !studioLightboxTransient) return;
  studioLightboxId = item ? item.id : null;
  studioLightboxZoom = false;
  applyLightboxZoom();
  if (studioLightboxErrorEl) studioLightboxErrorEl.style.display = 'none';
  buildLightboxChrome();
  syncLightbox();
  studioLightboxModal.style.display = 'flex';
}

function closeLightbox() {
  if (!studioLightboxModal) return;
  studioLightboxModal.style.display = 'none';
  studioLightboxTransient = null;
  studioLightboxId = null;
  if (studioLightboxImg) studioLightboxImg.removeAttribute('src');
  if (studioLightboxErrorEl) studioLightboxErrorEl.style.display = 'none';
}

function navigateLightbox(step) {
  if (studioLightboxTransient) return;
  const list = deriveItems();
  if (list.length < 2) return;
  let index = list.findIndex(function (i) { return i.id === studioLightboxId; });
  if (index < 0) index = 0;
  const next = (index + step + list.length) % list.length;
  studioLightboxId = list[next].id;
  studioLightboxZoom = false;
  applyLightboxZoom();
  if (studioLightboxErrorEl) studioLightboxErrorEl.style.display = 'none';
  syncLightbox(list);
}

function setAspectRatio(ratio) {
  if (STUDIO_RATIOS.indexOf(ratio) === -1) ratio = '1:1';
  currentAspectRatio = ratio;
  storage.set(STUDIO_RATIO_KEY, ratio);
  document.querySelectorAll('.ratio-pill').forEach(function (pill) {
    const active = pill.getAttribute('data-ratio') === ratio;
    pill.classList.toggle('active', active);
    pill.setAttribute('aria-pressed', active ? 'true' : 'false');
  });
  syncSizeHint();
}

function openStudioModelPicker() {
  const modal = document.getElementById('studio-model-modal');
  if (!modal) return;
  renderStudioModelCards();
  modal.style.display = 'flex';
  hydrateStudioModels(false);
}

function closeStudioModelPicker() {
  const modal = document.getElementById('studio-model-modal');
  if (modal) modal.style.display = 'none';
}

function studioStatusChips(model) {
  const chips = [];
  if (model.paidOnly) chips.push({ text: st('paid'), cls: 'badge badge-accent' });
  if (model.health === 'degraded') chips.push({ text: st('health_degraded'), cls: 'badge badge-danger' });
  if (model.health === 'down') chips.push({ text: st('health_down'), cls: 'badge badge-danger' });
  return chips.map(function (chip) {
    return '<span class="' + chip.cls + '">' + sEsc(chip.text) + '</span>';
  }).join('');
}

function renderStudioModelCards() {
  const grid = document.getElementById('studio-models-grid');
  if (!grid) return;
  grid.innerHTML = '';
  grid.setAttribute('role', 'group');
  grid.setAttribute('aria-label', st('filter_model'));

  if (!studioModelsStatusEl) {
    studioModelsStatusEl = sEl('div', {
      display: 'none',
      alignItems: 'center',
      gap: 'var(--sp-2)',
      flexWrap: 'wrap',
      marginBottom: 'var(--sp-2)'
    });
    studioModelsStatusEl.className = 'caption';
    studioModelsStatusEl.setAttribute('aria-live', 'polite');
    grid.parentNode.insertBefore(studioModelsStatusEl, grid);
  }
  studioModelsStatusEl.innerHTML = '';
  if (studioModelsLiveState === 'loading') {
    studioModelsStatusEl.style.display = 'flex';
    studioModelsStatusEl.appendChild(sEl('span', null, st('catalog_loading')));
  } else if (studioModelsLiveState === 'error') {
    studioModelsStatusEl.style.display = 'flex';
    studioModelsStatusEl.appendChild(sEl('span', { color: 'var(--danger)' }, st('catalog_error')));
    studioModelsStatusEl.appendChild(sPill(st('retry'), function () { hydrateStudioModels(true); }));
  } else {
    studioModelsStatusEl.style.display = 'none';
  }

  const selected = resolveStudioModel();
  studioModelsCatalog.forEach(function (model) {
    const card = document.createElement('div');
    card.className = 'studio-model-card' + (model.id === selected ? ' selected' : '');
    card.dataset.id = model.id;
    card.tabIndex = 0;
    card.setAttribute('role', 'button');
    card.setAttribute('aria-pressed', model.id === selected ? 'true' : 'false');
    card.setAttribute('aria-label', model.name + ' — ' + model.provider);
    const desc = typeof currentLang !== 'undefined' && currentLang === 'en' ? model.desc_en : model.desc_ru;
    const tags = model.tags.map(function (tag) { return '<span class="model-tag">' + sEsc(tag) + '</span>'; }).join('') + studioStatusChips(model);
    card.innerHTML =
      '<div class="studio-model-card-header">' +
      '<div class="studio-model-card-title"><span aria-hidden="true">' + sIconSvg(model.icon) + '</span><span>' + sEsc(model.name) + '</span></div>' +
      '<span class="studio-model-card-badge">' + sEsc(model.provider) + '</span>' +
      '</div>' +
      '<div class="studio-model-card-desc">' + sEsc(desc) + '</div>' +
      '<div class="studio-model-card-footer">' + tags + '</div>';
    card.addEventListener('click', function () { selectStudioModel(model.id); });
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectStudioModel(model.id);
      }
    });
    grid.appendChild(card);
  });
}

function selectStudioModel(modelId, silent) {
  const found = findStudioModel(modelId);
  if (!found) return;
  currentStudioModel = found.id;
  storage.set(STUDIO_MODEL_KEY, found.id);
  updateStudioModelButton();
  syncSizeHint();
  if (!silent) {
    closeStudioModelPicker();
    sNotify(st('model_updated') + found.name);
  }
}

function updateStudioModelButton() {
  const iconSpan = document.getElementById('studio-model-icon');
  const nameSpan = document.getElementById('studio-model-name');
  const model = findStudioModel(currentStudioModel) || studioModelsCatalog[0];
  if (!model) return;
  if (iconSpan) iconSpan.innerHTML = sIconSvg(model.icon, 'ic-16');
  if (nameSpan) nameSpan.textContent = model.name;
  const btn = document.getElementById('studio-model-btn');
  if (btn) {
    const label = st('filter_model') + ': ' + model.name;
    btn.setAttribute('aria-label', label);
    btn.title = label;
  }
}

function syncGenerateButton() {
  if (!studioGenerateBtn) return;
  const prompt = studioPromptEl ? studioPromptEl.value.trim() : '';
  if (studioBtnIconEl && studioBtnBusy !== isGeneratingImage) {
    studioBtnIconEl.innerHTML = isGeneratingImage ? S_ICON_STOP : S_ICON_SPARK;
    studioBtnBusy = isGeneratingImage;
  }
  const label = isGeneratingImage ? st('stop') : st('generate');
  if (studioBtnTextEl && studioBtnTextEl.textContent !== label) studioBtnTextEl.textContent = label;
  studioGenerateBtn.style.background = isGeneratingImage ? 'var(--danger)' : '';
  studioGenerateBtn.disabled = !isGeneratingImage && !prompt;
  studioGenerateBtn.title = label;
  studioGenerateBtn.setAttribute('aria-label', label);
}

function ensureStudioApi() {
  if (window.NikitaAPI) return Promise.resolve(window.NikitaAPI);
  if (typeof ensureApi === 'function') return ensureApi();
  if (studioApiPromise) return studioApiPromise;
  studioApiPromise = new Promise(function (resolve, reject) {
    const script = document.createElement('script');
    script.src = studioApiSrc;
    script.async = true;
    script.onload = function () {
      if (window.NikitaAPI) resolve(window.NikitaAPI);
      else {
        studioApiPromise = null;
        reject(new Error(st('api_missing')));
      }
    };
    script.onerror = function () {
      studioApiPromise = null;
      reject(new Error(st('api_missing')));
    };
    document.head.appendChild(script);
  });
  return studioApiPromise;
}

function stopStudioGeneration() {
  if (!studioGeneration) return;
  try { studioGeneration.controller.abort(); } catch (e) {}
}

function toggleStudioGeneration() {
  if (isGeneratingImage) stopStudioGeneration();
  else generateStudioImage();
}

function finishStudioGeneration(gen) {
  if (gen && gen.timer) clearInterval(gen.timer);
  if (studioGeneration === gen) studioGeneration = null;
  isGeneratingImage = false;
  syncGenerateButton();
  renderStudioGallery();
  if (studioRemotePending) {
    const pending = studioRemotePending;
    studioRemotePending = null;
    applyRemoteGallery(pending.raw);
  }
}

function studioIsAbort(API, err) {
  if (API && typeof API.isAbort === 'function') return API.isAbort(err);
  return !!err && (err.code === 'aborted' || err.name === 'AbortError');
}

async function generateStudioImage() {
  if (isGeneratingImage) return;
  const prompt = studioPromptEl ? studioPromptEl.value.trim() : '';
  if (!prompt) {
    sNotify(st('prompt_required'), true);
    if (studioPromptEl) studioPromptEl.focus();
    return;
  }

  const plan = resolveOutputPlan();
  const seed = studioSeedLock && isFinite(studioSeed) ? studioSeed : Math.floor(Math.random() * 1000000);
  if (!studioSeedLock) {
    studioSeed = seed;
    if (studioSeedInputEl) studioSeedInputEl.value = String(seed);
    storage.set(STUDIO_SEED_KEY, String(seed));
  }
  const params = {
    prompt: prompt,
    model: resolveStudioModel(),
    width: plan.width,
    height: plan.height,
    aspectRatio: plan.aspectRatio,
    quality: studioQuality,
    seed: seed,
    negative: studioNegative.trim(),
    ratio: currentAspectRatio
  };

  studioErrorCard = null;
  const card = buildLoadingCard();
  const started = Date.now();
  const controller = new AbortController();
  const timer = setInterval(function () {
    if (card._timerEl) card._timerEl.textContent = Math.round((Date.now() - started) / 1000) + ' ' + st('elapsed');
  }, 1000);
  const gen = { controller: controller, card: card, timer: timer, params: params };
  studioGeneration = gen;
  isGeneratingImage = true;
  syncGenerateButton();
  renderStudioGallery();

  let API = null;
  try {
    try {
      API = await ensureStudioApi();
    } catch (e) {
      studioErrorCard = buildGenerationErrorCard(st('api_missing'), params);
      sNotify(st('api_missing'), true);
      return;
    }
    if (controller.signal.aborted) {
      sNotify(st('stopped'));
      return;
    }
    if (!API.hasToken()) {
      const authText = st('auth_required');
      studioErrorCard = buildGenerationErrorCard(authText, params);
      sNotify(authText, true);
      if (typeof openSettings === 'function') openSettings();
      return;
    }

    const result = await API.generateImage({
      prompt: params.prompt,
      model: params.model,
      width: params.width,
      height: params.height,
      aspectRatio: params.aspectRatio,
      quality: STUDIO_QUALITY_API[params.quality] || 'standard',
      seed: params.seed,
      negativePrompt: params.negative,
      signal: controller.signal
    });
    const item = normalizeItem({
      id: sUid('img'),
      url: result.url,
      prompt: params.prompt,
      negative: params.negative,
      revisedPrompt: result.revisedPrompt || '',
      model: result.model || params.model,
      ratio: params.ratio,
      width: result.width || params.width,
      height: result.height || params.height,
      seed: isFinite(result.seed) ? result.seed : params.seed,
      mediaType: result.mediaType || '',
      usage: result.usage || null,
      created: Date.now(),
      favorite: false
    });
    if (!item) throw new API.ApiError('bad_response');
    studioGallery.unshift(item);
    enforceGalleryLimits();
    studioModelOptionsKey = '';
    persistGallery();
    if (studioPromptEl && studioPromptEl.value.trim() === params.prompt) {
      studioPromptEl.value = '';
      studioPromptEl.style.height = '';
    }
    sNotify(st('image_generated'), false, { label: st('open_item'), onClick: function () { openLightbox(item.id); } });
  } catch (err) {
    if (studioIsAbort(API, err)) {
      sNotify(st('stopped'));
    } else {
      const message = API && typeof API.describe === 'function' ? API.describe(err) : st('api_missing');
      studioErrorCard = buildGenerationErrorCard(message, params);
      sNotify(message, true, {
        label: st('retry_generation'),
        onClick: function () {
          studioErrorCard = null;
          restoreGenerationParams(params);
          generateStudioImage();
        }
      });
    }
  } finally {
    finishStudioGeneration(gen);
  }
}

function mergeGalleries(local, remote) {
  const seen = {};
  const out = [];
  local.concat(remote).forEach(function (item) {
    if (seen[item.id]) return;
    seen[item.id] = true;
    out.push(item);
  });
  return out;
}

function applyRemoteGallery(raw) {
  if (!raw) {
    persistGallery();
    return;
  }
  let parsed = null;
  try {
    parsed = JSON.parse(raw);
  } catch (e) {
    return;
  }
  const items = migrateGallery(parsed);
  if (!items) return;
  studioGallery = mergeGalleries(studioGallery, items);
  enforceGalleryLimits();
  studioModelOptionsKey = '';
  persistGallery();
  renderStudioGallery();
}

function refreshStudioUI() {
  refreshToolbarLabels();
  renderStudioModelCards();
  updateStudioModelButton();
  syncGenerateButton();
  renderStudioGallery();
  if (studioLightboxErrorEl) {
    const text = studioLightboxErrorEl.querySelector('[data-studio-error]');
    if (text) text.textContent = st('load_failed');
    const retry = studioLightboxErrorEl.querySelector('[data-studio-error-retry]');
    if (retry) retry.textContent = st('retry_load');
  }
}

function initStudio() {
  if (studioReady) return;
  studioReady = true;
  if (STUDIO_RATIOS.indexOf(currentAspectRatio) === -1) currentAspectRatio = '1:1';
  if (!STUDIO_QUALITIES.some(function (q) { return q.id === studioQuality; })) studioQuality = 'standard';
  if (!isFinite(studioSeed) || studioSeed < 0) studioSeed = Math.floor(Math.random() * 1000000);
  currentStudioModel = resolveStudioModel();
  readView();
  studioGallery = readGallery();
  enforceGalleryLimits();

  if (studioGenerateBtn) {
    studioGenerateBtn.removeAttribute('onclick');
    studioGenerateBtn.type = 'button';
    studioGenerateBtn.innerHTML = '';
    studioBtnIconEl = sEl('span', { display: 'inline-flex', alignItems: 'center' });
    studioBtnIconEl.innerHTML = S_ICON_SPARK;
    studioBtnBusy = false;
    studioBtnTextEl = document.createElement('span');
    studioBtnTextEl.id = 'studio-btn-text';
    studioBtnTextEl.setAttribute('data-i18n', 'studio_generate');
    studioGenerateBtn.append(studioBtnIconEl, studioBtnTextEl);
    studioGenerateBtn.addEventListener('click', toggleStudioGeneration);
  }

  if (studioPromptEl) {
    studioPromptEl.addEventListener('input', syncGenerateButton);
  }

  buildParams();
  buildToolbar();
  buildLightboxChrome();
  setAspectRatio(currentAspectRatio);
  updateStudioModelButton();
  renderStudioModelCards();
  syncGenerateButton();
  renderStudioGallery();
  if (studioGallery.length) backupGallery(galleryPayload(studioGallery));
  if (!studioStorageOk) sNotify(st('storage_unavailable'), true);
  hydrateStudioModels(false);
}

function loadStudioGallery() {
  initStudio();
}

window.addEventListener('storage', function (e) {
  if (e.key !== null && e.key !== STUDIO_GALLERY_KEY) return;
  const raw = e.key === null ? null : e.newValue;
  if (isGeneratingImage) {
    studioRemotePending = { raw: raw };
    return;
  }
  applyRemoteGallery(raw);
});

window.addEventListener('nikita:authorized', function () { hydrateStudioModels(true); });
window.addEventListener('nikita:unauthorized', function () { hydrateStudioModels(true); });

window.addEventListener('beforeunload', function (e) {
  if (!isGeneratingImage) return;
  e.preventDefault();
  e.returnValue = '';
});

document.addEventListener('keydown', function (e) {
  if (!studioLightboxModal || studioLightboxModal.style.display !== 'flex') return;
  const target = e.target;
  if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) return;
  if (e.key === 'ArrowLeft') {
    e.preventDefault();
    navigateLightbox(-1);
  } else if (e.key === 'ArrowRight') {
    e.preventDefault();
    navigateLightbox(1);
  }
});

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initStudio, { once: true });
else initStudio();