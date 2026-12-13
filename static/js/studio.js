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
const STUDIO_UNDO_WINDOW = 30000;
const STUDIO_RATIOS = ['1:1', '16:9', '9:16', '4:3'];
const STUDIO_QUALITIES = [
  { id: 'standard', factor: 1 },
  { id: 'hd', factor: 1.25 },
  { id: 'ultra', factor: 1.5 }
];

const studioModelsCatalog = [
  {
    id: 'sharktide/inferenceport-ai-image-ultra',
    name: 'InferencePort Image Ultra',
    icon: '🦈',
    provider: 'Sharktide',
    desc_ru: 'Флагманский ультра-рендер высокой детализации и кинематографичного освещения.',
    desc_en: 'Flagship ultra-render with cinematic lighting and fine details.',
    tags: ['Sharktide', 'Ultra HD', 'Flagship']
  },
  {
    id: 'sharktide/inferenceport-ai-lightning-image-turbo',
    name: 'InferencePort Lightning Turbo',
    icon: '🦈',
    provider: 'Sharktide',
    desc_ru: 'Сверхскоростная генерация артов и концептов без задержек.',
    desc_en: 'High-speed art and concept generation with zero delay.',
    tags: ['Sharktide', 'Turbo', 'Fast']
  },
  {
    id: 'flux',
    name: 'Flux Schnell',
    icon: '⚡',
    provider: 'Black Forest Labs',
    desc_ru: 'Мировой лидер фотореализма, анатомии и сложной композиции.',
    desc_en: 'World leader in photorealism, anatomy, and complex composition.',
    tags: ['Photorealism', 'Fast']
  },
  {
    id: 'seedream5-pro',
    name: 'Seedream 5 Pro',
    icon: '🌌',
    provider: 'ByteDance',
    desc_ru: 'Художественная студия для живописи, аниме, фэнтези и 3D.',
    desc_en: 'Art studio specialized in anime, painting, fantasy, and 3D.',
    tags: ['Art', 'Anime', '3D']
  },
  {
    id: 'nanobanana-2',
    name: 'NanoBanana 2',
    icon: '🍌',
    provider: 'Google',
    desc_ru: 'Мультимодальный генератор Google с точным следованием промпту.',
    desc_en: 'Google multimodal generator with pinpoint prompt precision.',
    tags: ['Google', 'Accurate']
  },
  {
    id: 'gpt-image-2',
    name: 'GPT Image 2',
    icon: '🤖',
    provider: 'OpenAI',
    desc_ru: 'Передовая диффузионная модель OpenAI с поддержкой текста на картинке.',
    desc_en: 'OpenAI diffusion model with strong in-image typography support.',
    tags: ['OpenAI', 'Typography']
  },
  {
    id: 'krea',
    name: 'Krea Realism',
    icon: '🎨',
    provider: 'Krea',
    desc_ru: 'Эстетичный реализм, текстуры кожи и портретная фотосъемка.',
    desc_en: 'Aesthetic realism, rich skin textures, and portrait photography.',
    tags: ['Portrait', 'Textures']
  },
  {
    id: 'wan-image',
    name: 'Wan Image',
    icon: '✨',
    provider: 'Alibaba',
    desc_ru: 'Мощный рендер от Alibaba для ярких визуальных эффектов и пейзажей.',
    desc_en: 'Alibaba visual render for vibrant scenes and landscapes.',
    tags: ['Alibaba', 'Vibrant']
  },
  {
    id: 'recraft-v4.1-vector',
    name: 'Recraft Vector 4.1',
    icon: '📐',
    provider: 'Recraft',
    desc_ru: 'Профессиональная генерация векторной графики, иконок и логотипов.',
    desc_en: 'Professional vector art, icons, illustrations, and logos.',
    tags: ['Vector', 'Logos', 'Design']
  }
];

const S_ICON_SPARK = '<svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>';
const S_ICON_STOP = '<svg viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>';
const S_ICON_STAR = '<svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>';
const S_ICON_DOWNLOAD = '<svg viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>';
const S_ICON_TRASH = '<svg viewBox="0 0 24 24"><path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6h14z"/></svg>';
const S_ICON_COPY = '<svg viewBox="0 0 24 24"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>';
const S_ICON_WAND = '<svg viewBox="0 0 24 24"><path d="M15 4V2M15 16v-2M8 9h2M20 9h2M17.8 11.8l1.4 1.4M17.8 6.2l1.4-1.4M3 21l9-9M12.2 6.2l-1.4-1.4"/></svg>';
const S_ICON_EXPAND = '<svg viewBox="0 0 24 24"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>';
const S_ICON_LEFT = '<svg viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg>';
const S_ICON_RIGHT = '<svg viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>';
const S_ICON_ALERT = '<svg viewBox="0 0 24 24"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><path d="M12 9v4M12 17h.01"/></svg>';
const S_ICON_SEARCH = '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>';
const S_ICON_DICE = '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.2"/><circle cx="15.5" cy="15.5" r="1.2"/><circle cx="12" cy="12" r="1.2"/></svg>';
const S_ICON_UNDO = '<svg viewBox="0 0 24 24"><path d="M3 7v6h6"/><path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13"/></svg>';
const S_ICON_ZOOM = '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.35-4.35M11 8v6M8 11h6"/></svg>';

const STUDIO_LEX = {
  ru: {
    stop: 'Остановить',
    stopped: 'Генерация остановлена',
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
    drag_hint: 'Перетащите карточку, чтобы изменить порядок',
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
    download: 'Скачать',
    delete_item: 'Удалить',
    add_favorite: 'В избранное',
    remove_favorite: 'Убрать из избранного',
    empty_title: 'Галерея пока пуста',
    empty_body: 'Опишите сцену в поле выше и нажмите «Создать» — первое изображение появится здесь.',
    empty_action: 'Написать промпт',
    nothing_found: 'По этим фильтрам ничего не найдено',
    load_failed: 'Ссылка на изображение больше недоступна',
    retry_load: 'Повторить загрузку',
    regenerate: 'Создать заново',
    generation_failed: 'Не удалось создать изображение',
    retry_generation: 'Повторить запрос',
    dismiss: 'Скрыть',
    deleted_one: 'Изображение удалено',
    deleted_many: 'Удалено изображений: ',
    gallery_cleared: 'Галерея очищена',
    undo: 'Вернуть',
    restored: 'Галерея восстановлена',
    confirm_clear: 'Очистить всю галерею изображений?',
    storage_full: 'Хранилище переполнено — галерея не сохраняется',
    storage_unavailable: 'Хранилище недоступно — галерея не сохранится',
    storage_recovered: 'Галерея была повреждена и восстановлена из копии',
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
    elapsed: 'сек',
    cancel: 'Отменить',
    prompt_restored: 'Промпт возвращён в поле ввода'
  },
  en: {
    stop: 'Stop',
    stopped: 'Generation stopped',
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
    drag_hint: 'Drag a card to reorder',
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
    download: 'Download',
    delete_item: 'Delete',
    add_favorite: 'Add to favorites',
    remove_favorite: 'Remove from favorites',
    empty_title: 'The gallery is empty',
    empty_body: 'Describe a scene above and hit Generate — your first image will land here.',
    empty_action: 'Write a prompt',
    nothing_found: 'Nothing matches these filters',
    load_failed: 'This image link is no longer available',
    retry_load: 'Retry loading',
    regenerate: 'Regenerate',
    generation_failed: 'Could not create the image',
    retry_generation: 'Retry request',
    dismiss: 'Dismiss',
    deleted_one: 'Image deleted',
    deleted_many: 'Images deleted: ',
    gallery_cleared: 'Gallery cleared',
    undo: 'Undo',
    restored: 'Gallery restored',
    confirm_clear: 'Clear the entire image gallery?',
    storage_full: 'Storage is full — the gallery is not being saved',
    storage_unavailable: 'Storage unavailable — the gallery will not persist',
    storage_recovered: 'Gallery was corrupted and restored from a backup',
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
    elapsed: 'sec',
    cancel: 'Cancel',
    prompt_restored: 'Prompt moved back to the composer'
  }
};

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

const studioGridEl = document.getElementById('studio-grid');
const studioPromptEl = document.getElementById('studio-prompt-input');
const studioGenerateBtn = document.getElementById('studio-generate-btn');
const studioControlsCard = document.querySelector('.studio-controls-card');
const studioGallerySection = document.querySelector('.studio-gallery-section');
const studioGalleryHeader = document.querySelector('.studio-gallery-header');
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

function sEl(tag, styles, text) {
  const el = document.createElement(tag);
  if (styles) Object.assign(el.style, styles);
  if (text !== undefined && text !== null) el.textContent = text;
  return el;
}

function sDate(ts) {
  const date = new Date(ts || Date.now());
  if (isNaN(date.getTime())) return '';
  const locale = typeof currentLang !== 'undefined' && currentLang === 'en' ? 'en-US' : 'ru-RU';
  try {
    return date.toLocaleString(locale, { day: '2-digit', month: '2-digit', year: '2-digit', hour: '2-digit', minute: '2-digit' });
  } catch (e) {
    return date.toISOString().slice(0, 16).replace('T', ' ');
  }
}

function sModelLabel(id) {
  const found = studioModelsCatalog.find(function (m) { return m.id === id; });
  if (found) return found.name;
  return id && id.indexOf('/') !== -1 ? id.split('/').pop() : (id || '');
}

function sTouchUi() {
  return !!(window.matchMedia && window.matchMedia('(hover: none)').matches);
}

function resolveStudioModel() {
  const found = studioModelsCatalog.find(function (m) { return m.id === currentStudioModel; });
  return (found || studioModelsCatalog[0]).id;
}

function getDimensions(ratio) {
  switch (ratio) {
    case '16:9': return { width: 1280, height: 720 };
    case '9:16': return { width: 720, height: 1280 };
    case '4:3': return { width: 1024, height: 768 };
    default: return { width: 1024, height: 1024 };
  }
}

function getOutputSize() {
  const base = getDimensions(currentAspectRatio);
  const quality = STUDIO_QUALITIES.find(function (q) { return q.id === studioQuality; }) || STUDIO_QUALITIES[0];
  function scale(value) {
    const scaled = Math.round(value * quality.factor / 8) * 8;
    return Math.max(512, Math.min(2048, scaled));
  }
  return { width: scale(base.width), height: scale(base.height) };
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
    model: typeof raw.model === 'string' && raw.model ? raw.model : studioModelsCatalog[0].id,
    ratio: ratio,
    width: Number(raw.width) > 0 ? Number(raw.width) : base.width,
    height: Number(raw.height) > 0 ? Number(raw.height) : base.height,
    seed: isFinite(seed) ? seed : 0,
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

function readGallery() {
  let raw = null;
  try {
    raw = localStorage.getItem(STUDIO_GALLERY_KEY);
  } catch (e) {
    studioStorageOk = false;
    return [];
  }
  if (!raw) return [];
  let parsed = null;
  try {
    parsed = JSON.parse(raw);
  } catch (e) {
    try { localStorage.setItem(STUDIO_BACKUP_KEY, raw); } catch (e2) {}
    sNotify(st('storage_recovered'), true);
    return [];
  }
  const items = migrateGallery(parsed);
  if (!items) {
    try { localStorage.setItem(STUDIO_BACKUP_KEY, raw); } catch (e2) {}
    sNotify(st('storage_recovered'), true);
    return [];
  }
  return items;
}

function persistGallery() {
  if (!studioStorageOk) return false;
  const payload = JSON.stringify({ version: STUDIO_VERSION, items: studioGallery });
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
  studioGallery = studioUndo.slice();
  clearStudioUndo();
  studioSelected.clear();
  persistGallery();
  renderStudioGallery();
  sNotify(st('restored'));
}

function undoAction() {
  return { label: st('undo'), onClick: performStudioUndo };
}

function deriveItems() {
  let list = studioGallery.slice();
  const query = studioView.query.trim().toLowerCase();
  if (query) {
    list = list.filter(function (item) {
      return (item.prompt || '').toLowerCase().indexOf(query) !== -1 ||
        (item.negative || '').toLowerCase().indexOf(query) !== -1 ||
        sModelLabel(item.model).toLowerCase().indexOf(query) !== -1 ||
        String(item.seed).indexOf(query) !== -1;
    });
  }
  if (studioView.model !== 'all') list = list.filter(function (item) { return item.model === studioView.model; });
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
    background: 'var(--bg-card)',
    border: '1px solid var(--border-color)',
    borderRadius: 'var(--radius-xs)',
    color: 'var(--text-primary)',
    fontFamily: 'inherit',
    fontSize: '0.78rem',
    padding: '6px 8px',
    minHeight: '32px',
    cursor: 'pointer',
    outline: 'none'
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
    border: '1px solid var(--border-color)',
    borderRadius: '6px',
    background: 'rgba(0, 0, 0, 0.45)',
    color: '#ffffff',
    padding: '5px'
  }, styles || {});
  btn.addEventListener('click', function (e) {
    e.stopPropagation();
    handler();
  });
  return btn;
}

function buildParams() {
  if (!studioControlsCard || studioParamsEl) return;
  studioParamsEl = sEl('div', { display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'flex-end' });
  studioParamsEl.className = 'studio-options-row';

  const qualityGroup = sEl('div', { display: 'flex', alignItems: 'center', gap: '8px' });
  qualityGroup.className = 'studio-option-group';
  const qualityLabel = sEl('label', { fontSize: '0.78rem', fontWeight: '600', color: 'var(--text-secondary)', whiteSpace: 'nowrap' });
  qualityLabel.dataset.studioLabel = 'quality';
  studioQualitySelectEl = sSelect();
  STUDIO_QUALITIES.forEach(function (q) {
    const option = document.createElement('option');
    option.value = q.id;
    studioQualitySelectEl.appendChild(option);
  });
  studioQualitySelectEl.value = studioQuality;
  studioQualitySelectEl.addEventListener('change', function () {
    studioQuality = studioQualitySelectEl.value;
    storage.set(STUDIO_QUALITY_KEY, studioQuality);
    syncSizeHint();
  });
  qualityGroup.append(qualityLabel, studioQualitySelectEl);

  const seedGroup = sEl('div', { display: 'flex', alignItems: 'center', gap: '6px' });
  seedGroup.className = 'studio-option-group';
  const seedLabel = sEl('label', { fontSize: '0.78rem', fontWeight: '600', color: 'var(--text-secondary)', whiteSpace: 'nowrap' });
  seedLabel.dataset.studioLabel = 'seed';
  studioSeedInputEl = document.createElement('input');
  studioSeedInputEl.type = 'number';
  studioSeedInputEl.min = '0';
  studioSeedInputEl.max = '999999';
  studioSeedInputEl.step = '1';
  Object.assign(studioSeedInputEl.style, {
    width: '104px',
    background: 'var(--bg-card)',
    border: '1px solid var(--border-color)',
    borderRadius: 'var(--radius-xs)',
    color: 'var(--text-primary)',
    fontFamily: 'inherit',
    fontSize: '0.8rem',
    padding: '6px 8px',
    minHeight: '32px',
    outline: 'none'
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
  }, { background: 'var(--bg-card)', color: 'var(--text-secondary)', borderColor: 'var(--border-color)' });
  diceBtn.dataset.studioLabel = 'seed_random';
  studioSeedLockBtn = sIconBtn(S_ICON_STAR, st('seed_lock'), function () {
    studioSeedLock = !studioSeedLock;
    storage.set(STUDIO_SEED_LOCK_KEY, studioSeedLock ? '1' : '0');
    syncSeedLock();
  }, { background: 'var(--bg-card)', color: 'var(--text-secondary)', borderColor: 'var(--border-color)' });
  studioSeedLockBtn.innerHTML = '';
  seedGroup.append(seedLabel, studioSeedInputEl, diceBtn, studioSeedLockBtn);

  const negativeGroup = sEl('div', { display: 'flex', alignItems: 'center', gap: '8px', flex: '1', minWidth: '220px' });
  negativeGroup.className = 'studio-option-group';
  const negativeLabel = sEl('label', { fontSize: '0.78rem', fontWeight: '600', color: 'var(--text-secondary)', whiteSpace: 'nowrap' });
  negativeLabel.dataset.studioLabel = 'negative';
  studioNegativeEl = document.createElement('input');
  studioNegativeEl.type = 'text';
  studioNegativeEl.maxLength = 300;
  studioNegativeEl.value = studioNegative;
  Object.assign(studioNegativeEl.style, {
    flex: '1',
    minWidth: '120px',
    background: 'var(--bg-card)',
    border: '1px solid var(--border-color)',
    borderRadius: 'var(--radius-xs)',
    color: 'var(--text-primary)',
    fontFamily: 'inherit',
    fontSize: '16px',
    padding: '6px 10px',
    minHeight: '32px',
    outline: 'none'
  });
  studioNegativeEl.addEventListener('input', function () {
    studioNegative = studioNegativeEl.value;
    storage.set(STUDIO_NEGATIVE_KEY, studioNegative);
  });
  negativeGroup.append(negativeLabel, studioNegativeEl);

  studioSizeHintEl = sEl('span', { fontSize: '0.72rem', color: 'var(--text-muted)', whiteSpace: 'nowrap', marginLeft: 'auto' });

  studioParamsEl.append(qualityGroup, seedGroup, negativeGroup, studioSizeHintEl);
  studioControlsCard.appendChild(studioParamsEl);
  syncSeedLock();
  syncSizeHint();
}

function syncSeedLock() {
  if (!studioSeedLockBtn) return;
  studioSeedLockBtn.innerHTML = studioSeedLock
    ? '<svg viewBox="0 0 24 24"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>'
    : '<svg viewBox="0 0 24 24"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.5-2"/></svg>';
  const label = studioSeedLock ? st('seed_unlock') : st('seed_lock');
  studioSeedLockBtn.title = label;
  studioSeedLockBtn.setAttribute('aria-label', label);
  studioSeedLockBtn.setAttribute('aria-pressed', studioSeedLock ? 'true' : 'false');
  studioSeedLockBtn.style.color = studioSeedLock ? 'var(--accent-blue)' : 'var(--text-secondary)';
  studioSeedLockBtn.style.borderColor = studioSeedLock ? 'var(--accent-blue)' : 'var(--border-color)';
}

function syncSizeHint() {
  if (!studioSizeHintEl) return;
  const size = getOutputSize();
  studioSizeHintEl.textContent = st('size_hint') + ': ' + size.width + '×' + size.height;
}

function buildToolbar() {
  if (!studioGallerySection || !studioGridEl || studioToolbarEl) return;
  studioToolbarEl = sEl('div', { display: 'flex', flexDirection: 'column', gap: '8px' });

  const searchRow = sEl('div', { display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' });
  const searchWrap = sEl('div', { flex: '1', minWidth: '200px' });
  searchWrap.className = 'model-search-bar';
  searchWrap.innerHTML = S_ICON_SEARCH;
  studioSearchEl = document.createElement('input');
  studioSearchEl.type = 'text';
  studioSearchEl.value = studioView.query;
  studioSearchEl.addEventListener('input', function () {
    studioView.query = studioSearchEl.value;
    persistView();
    renderStudioGallery();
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

  studioModelFilterEl = sSelect({ maxWidth: '190px' });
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

  const pillsRow = sEl('div', { display: 'flex', gap: '6px', flexWrap: 'wrap', alignItems: 'center' });
  studioFavPillEl = sPill(st('favorites'), function () {
    studioView.favorites = !studioView.favorites;
    persistView();
    renderStudioGallery();
  });
  studioResetPillEl = sPill(st('reset_filters'), resetStudioFilters);
  studioUndoChipEl = sPill(st('undo'), performStudioUndo);
  studioUndoChipEl.style.display = 'none';
  studioUndoChipEl.style.borderColor = 'var(--accent-blue)';
  studioUndoChipEl.style.color = 'var(--accent-blue)';
  studioCountEl = sEl('span', { fontSize: '0.72rem', color: 'var(--text-muted)', marginLeft: 'auto' });
  pillsRow.append(studioFavPillEl, studioResetPillEl, studioUndoChipEl, studioCountEl);

  studioBulkBarEl = sEl('div', {
    display: 'none',
    gap: '6px',
    flexWrap: 'wrap',
    alignItems: 'center',
    padding: '8px 10px',
    border: '1px solid var(--accent-blue)',
    borderRadius: 'var(--radius-xs)',
    background: 'var(--bg-active)'
  });

  studioToolbarEl.append(searchRow, pillsRow, studioBulkBarEl);
  studioGallerySection.insertBefore(studioToolbarEl, studioGridEl);
  refreshToolbarLabels();
}

function refreshToolbarLabels() {
  if (studioSearchEl) {
    studioSearchEl.placeholder = st('search_gallery');
    studioSearchEl.setAttribute('aria-label', st('search_gallery'));
  }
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
    studioFavPillEl.textContent = '★ ' + st('favorites');
    studioFavPillEl.classList.toggle('active', studioView.favorites);
    studioFavPillEl.setAttribute('aria-pressed', studioView.favorites ? 'true' : 'false');
  }
  if (studioResetPillEl) studioResetPillEl.textContent = st('reset_filters');
  if (studioUndoChipEl) studioUndoChipEl.textContent = '↺ ' + st('undo');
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
    if (models.indexOf(item.model) === -1) models.push(item.model);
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
  studioModelOptionsKey = '';
  persistView();
  refreshToolbarLabels();
  renderStudioGallery();
}

function renderBulkBar() {
  if (!studioBulkBarEl) return;
  studioBulkBarEl.innerHTML = '';
  if (!studioSelected.size) {
    studioBulkBarEl.style.display = 'none';
    return;
  }
  studioBulkBarEl.style.display = 'flex';
  studioBulkBarEl.appendChild(sEl('span', { fontSize: '0.76rem', fontWeight: '600', color: 'var(--text-primary)' }, st('selected_count') + ': ' + studioSelected.size));
  studioBulkBarEl.appendChild(sPill(st('select_all'), function () {
    deriveItems().forEach(function (item) { studioSelected.add(item.id); });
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
  removePill.style.borderColor = 'var(--error)';
  removePill.style.color = 'var(--error)';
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
    gap: '10px',
    padding: '38px 20px',
    textAlign: 'center',
    border: '1px dashed var(--border-color)',
    borderRadius: 'var(--radius)',
    background: 'var(--bg-secondary)'
  });
  const mark = sEl('div', { fontSize: '2rem', lineHeight: '1' }, filtered ? '🔍' : '🎨');
  const title = sEl('div', { fontSize: '0.95rem', fontWeight: '700', color: 'var(--text-primary)' }, filtered ? st('nothing_found') : st('empty_title'));
  const body = sEl('div', { fontSize: '0.8rem', color: 'var(--text-secondary)', maxWidth: '420px' }, filtered ? st('reset_filters') : st('empty_body'));
  wrap.append(mark, title, body);
  wrap.appendChild(sPill(filtered ? st('reset_filters') : st('empty_action'), function () {
    if (filtered) {
      resetStudioFilters();
      return;
    }
    if (studioPromptEl) studioPromptEl.focus();
  }));
  return wrap;
}

function buildCard(item) {
  const card = sEl('div');
  card.className = 'studio-card';
  card.dataset.id = item.id;
  card.tabIndex = 0;
  card.setAttribute('role', 'button');
  card.setAttribute('aria-label', item.prompt ? item.prompt.slice(0, 80) : st('open_item'));
  const manual = studioView.sort === 'manual';
  card.draggable = manual;
  if (manual) card.title = st('drag_hint');
  if (studioSelected.has(item.id)) {
    card.style.borderColor = 'var(--accent-blue)';
    card.style.boxShadow = '0 0 0 2px var(--accent-blue) inset';
  }

  const img = document.createElement('img');
  img.src = item.url;
  img.alt = item.prompt || st('preview');
  img.loading = 'lazy';
  img.decoding = 'async';
  img.referrerPolicy = 'no-referrer';
  img.addEventListener('error', function () { showCardError(card, item); });
  card.appendChild(img);

  const badge = sEl('span', { color: '#ffffff', maxWidth: 'calc(100% - 76px)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }, sModelLabel(item.model) + ' • ' + item.ratio);
  badge.className = 'studio-card-badge';
  card.appendChild(badge);

  const selectWrap = sEl('label', {
    position: 'absolute',
    top: '6px',
    right: '6px',
    width: '24px',
    height: '24px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '6px',
    background: 'rgba(0, 0, 0, 0.55)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    cursor: 'pointer',
    zIndex: '6'
  });
  selectWrap.title = st('select_item');
  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.checked = studioSelected.has(item.id);
  checkbox.setAttribute('aria-label', st('select_item'));
  checkbox.style.accentColor = 'var(--accent-blue)';
  checkbox.style.cursor = 'pointer';
  checkbox.addEventListener('click', function (e) { e.stopPropagation(); });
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
    top: '6px',
    right: '36px',
    width: '24px',
    height: '24px',
    justifyContent: 'center',
    zIndex: '6',
    color: item.favorite ? 'var(--warning)' : '#ffffff',
    borderColor: item.favorite ? 'var(--warning)' : 'rgba(255, 255, 255, 0.2)'
  });
  if (item.favorite) favBtn.querySelector('svg').setAttribute('fill', 'currentColor');
  card.appendChild(favBtn);

  const overlay = sEl('div');
  overlay.className = 'studio-card-overlay';
  if (sTouchUi() || studioSelected.has(item.id)) overlay.style.opacity = '1';
  const prompt = sEl('span');
  prompt.className = 'studio-card-prompt';
  prompt.textContent = item.prompt || '—';
  overlay.appendChild(prompt);

  const actions = sEl('div', { display: 'flex', gap: '4px', flexWrap: 'wrap' });
  actions.appendChild(sIconBtn(S_ICON_EXPAND, st('open_item'), function () { openLightbox(item.id); }));
  actions.appendChild(sIconBtn(S_ICON_WAND, st('reuse_prompt'), function () { reusePrompt(item); }));
  actions.appendChild(sIconBtn(S_ICON_COPY, st('copy_prompt'), function () { copyPrompt(item); }));
  actions.appendChild(sIconBtn(S_ICON_DOWNLOAD, st('download'), function () { downloadItem(item); }));
  const delBtn = sIconBtn(S_ICON_TRASH, st('delete_item'), function () { deleteItem(item.id); });
  delBtn.style.borderColor = 'rgba(248, 113, 113, 0.5)';
  actions.appendChild(delBtn);
  overlay.appendChild(actions);
  card.appendChild(overlay);

  card.addEventListener('click', function () { openLightbox(item.id); });
  card.addEventListener('keydown', function (e) {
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
      card.style.outline = '2px dashed var(--accent-blue)';
    });
    card.addEventListener('dragleave', function () { card.style.outline = ''; });
    card.addEventListener('drop', function (e) {
      e.preventDefault();
      card.style.outline = '';
      if (!studioDragId || studioDragId === item.id) return;
      const rect = card.getBoundingClientRect();
      reorderStudio(studioDragId, item.id, e.clientY > rect.top + rect.height / 2);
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
  box.style.padding = '14px';
  box.style.textAlign = 'center';
  const icon = sEl('div', { color: 'var(--error)', width: '26px', height: '26px' });
  icon.innerHTML = S_ICON_ALERT;
  const text = sEl('div', { fontSize: '0.76rem', color: 'var(--text-secondary)' }, st('load_failed'));
  const row = sEl('div', { display: 'flex', gap: '6px', flexWrap: 'wrap', justifyContent: 'center' });
  row.appendChild(sPill(st('retry_load'), function () {
    const url = item.url;
    item.url = '';
    persistGallery();
    item.url = url;
    renderStudioGallery();
  }));
  row.appendChild(sPill(st('regenerate'), function () { reusePrompt(item, true); }));
  const del = sPill(st('delete_item'), function () { deleteItem(item.id); });
  del.style.borderColor = 'var(--error)';
  del.style.color = 'var(--error)';
  row.appendChild(del);
  box.append(icon, text, row);
  box.addEventListener('click', function (e) { e.stopPropagation(); });
  card.appendChild(box);
}

function buildLoadingCard() {
  const card = sEl('div');
  card.className = 'studio-card';
  card.style.borderColor = 'var(--accent-blue)';
  const box = sEl('div');
  box.className = 'studio-card-loading';
  const spinner = sEl('div');
  spinner.className = 'studio-spinner';
  const label = sEl('span', null, t('studio_generating'));
  const timer = sEl('span', { fontSize: '0.72rem', color: 'var(--text-muted)' }, '0 ' + st('elapsed'));
  const cancel = sPill(st('cancel'), stopStudioGeneration);
  box.append(spinner, label, timer, cancel);
  card.appendChild(box);
  card._timerEl = timer;
  return card;
}

function buildGenerationErrorCard(message, params) {
  const card = sEl('div');
  card.className = 'studio-card';
  card.style.borderColor = 'var(--error)';
  const box = sEl('div');
  box.className = 'studio-card-loading';
  box.style.padding = '14px';
  box.style.textAlign = 'center';
  const icon = sEl('div', { color: 'var(--error)', width: '26px', height: '26px' });
  icon.innerHTML = S_ICON_ALERT;
  const text = sEl('div', { fontSize: '0.76rem', color: 'var(--text-secondary)', maxHeight: '96px', overflow: 'auto' }, message);
  const row = sEl('div', { display: 'flex', gap: '6px', flexWrap: 'wrap', justifyContent: 'center' });
  row.appendChild(sPill(st('retry_generation'), function () {
    studioErrorCard = null;
    if (studioPromptEl && params) {
      studioPromptEl.value = params.prompt;
      studioPromptEl.dispatchEvent(new Event('input', { bubbles: true }));
    }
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

  if (studioCountEl) studioCountEl.textContent = items.length + ' / ' + studioGallery.length + ' ' + st('items_count');
  syncModelFilterOptions();
  renderBulkBar();
  if (studioUndoChipEl) studioUndoChipEl.style.display = studioUndo ? 'inline-flex' : 'none';
  if (studioLightboxModal && studioLightboxModal.style.display === 'flex') syncLightbox();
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
  pushStudioUndo(studioGallery.slice());
  studioGallery.splice(index, 1);
  studioSelected.delete(id);
  if (studioLightboxId === id) closeLightbox();
  persistGallery();
  renderStudioGallery();
  sNotify(st('deleted_one'), false, undoAction());
}

function deleteSelected() {
  if (!studioSelected.size) return;
  const count = studioSelected.size;
  pushStudioUndo(studioGallery.slice());
  studioGallery = studioGallery.filter(function (item) { return !studioSelected.has(item.id); });
  if (studioLightboxId && studioSelected.has(studioLightboxId)) closeLightbox();
  studioSelected.clear();
  persistGallery();
  renderStudioGallery();
  sNotify(st('deleted_many') + count, false, undoAction());
}

function clearStudioGallery() {
  if (!studioGallery.length) {
    sNotify(st('empty_title'));
    return;
  }
  if (!confirm(st('confirm_clear'))) return;
  pushStudioUndo(studioGallery.slice());
  studioGallery = [];
  studioSelected.clear();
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
  if (studioModelsCatalog.some(function (m) { return m.id === item.model; })) selectStudioModel(item.model, true);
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
  }
  sNotify(ok ? st('prompt_copied') : t('toast_copy_error'), !ok);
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

async function downloadItem(item) {
  if (!item || !item.url) return;
  const name = 'NikitaAI_' + sSlug(item.prompt) + '_' + item.seed + '.';
  const controller = new AbortController();
  const timer = setTimeout(function () { controller.abort(); }, 20000);
  try {
    const response = await fetch(item.url, { signal: controller.signal, mode: 'cors', credentials: 'omit' });
    if (!response.ok) throw new Error(String(response.status));
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = name + extensionFor(blob.type, item.url);
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
  } catch (e) {
    window.open(item.url, '_blank', 'noopener');
  } finally {
    clearTimeout(timer);
  }
}

function buildLightboxChrome() {
  if (!studioLightboxContent || studioLightboxMetaEl) return;
  if (studioLightboxPrompt) {
    studioLightboxPrompt.style.display = 'block';
    studioLightboxPrompt.style.webkitLineClamp = 'unset';
    studioLightboxPrompt.style.overflow = 'visible';
    studioLightboxPrompt.style.maxHeight = '96px';
    studioLightboxPrompt.style.overflowY = 'auto';
  }
  studioLightboxErrorEl = sEl('div', { display: 'none', fontSize: '0.78rem', color: 'var(--error)' }, st('load_failed'));
  studioLightboxMetaEl = sEl('div', { display: 'flex', flexWrap: 'wrap', gap: '6px' });
  studioLightboxActionsEl = sEl('div', { display: 'flex', flexWrap: 'wrap', gap: '6px' });
  studioLightboxContent.append(studioLightboxErrorEl, studioLightboxMetaEl, studioLightboxActionsEl);

  const navStyle = {
    position: 'absolute',
    top: '50%',
    transform: 'translateY(-50%)',
    width: '34px',
    height: '34px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '50%',
    background: 'rgba(0, 0, 0, 0.6)',
    border: '1px solid var(--border-color)',
    color: '#ffffff',
    cursor: 'pointer',
    zIndex: '12',
    padding: '0'
  };
  studioLightboxPrevBtn = sEl('button', Object.assign({}, navStyle, { left: '10px' }));
  studioLightboxPrevBtn.type = 'button';
  studioLightboxPrevBtn.innerHTML = S_ICON_LEFT;
  studioLightboxPrevBtn.addEventListener('click', function () { navigateLightbox(-1); });
  studioLightboxNextBtn = sEl('button', Object.assign({}, navStyle, { right: '10px' }));
  studioLightboxNextBtn.type = 'button';
  studioLightboxNextBtn.innerHTML = S_ICON_RIGHT;
  studioLightboxNextBtn.addEventListener('click', function () { navigateLightbox(1); });
  studioLightboxContent.append(studioLightboxPrevBtn, studioLightboxNextBtn);

  if (studioLightboxImg) {
    studioLightboxImg.addEventListener('error', function () {
      if (studioLightboxErrorEl) studioLightboxErrorEl.style.display = 'block';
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

function syncLightbox() {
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
    studioLightboxFavBtn = sPill((item.favorite ? '★ ' : '☆ ') + (item.favorite ? st('remove_favorite') : st('add_favorite')), function () {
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
      del.style.borderColor = 'var(--error)';
      del.style.color = 'var(--error)';
      studioLightboxActionsEl.appendChild(del);
    }
  }
  if (studioLightboxDownload) {
    studioLightboxDownload.href = item.url;
    studioLightboxDownload.download = 'NikitaAI_' + sSlug(item.prompt) + '_' + item.seed + '.png';
  }
  const list = deriveItems();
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
  syncLightbox();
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
}

function closeStudioModelPicker() {
  const modal = document.getElementById('studio-model-modal');
  if (modal) modal.style.display = 'none';
}

function renderStudioModelCards() {
  const grid = document.getElementById('studio-models-grid');
  if (!grid) return;
  grid.innerHTML = '';
  const selected = resolveStudioModel();
  studioModelsCatalog.forEach(function (model) {
    const card = document.createElement('div');
    card.className = 'studio-model-card' + (model.id === selected ? ' selected' : '');
    card.tabIndex = 0;
    card.setAttribute('role', 'button');
    card.setAttribute('aria-pressed', model.id === selected ? 'true' : 'false');
    const desc = typeof currentLang !== 'undefined' && currentLang === 'en' ? model.desc_en : model.desc_ru;
    const tags = model.tags.map(function (tag) { return '<span class="model-tag">' + sEsc(tag) + '</span>'; }).join('');
    card.innerHTML =
      '<div class="studio-model-card-header">' +
      '<div class="studio-model-card-title"><span>' + sEsc(model.icon) + '</span><span>' + sEsc(model.name) + '</span></div>' +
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
  const found = studioModelsCatalog.find(function (m) { return m.id === modelId; });
  if (!found) return;
  currentStudioModel = found.id;
  storage.set(STUDIO_MODEL_KEY, found.id);
  updateStudioModelButton();
  if (!silent) {
    closeStudioModelPicker();
    sNotify(t('toast_model_updated') + found.name);
  }
}

function updateStudioModelButton() {
  const iconSpan = document.getElementById('studio-model-icon');
  const nameSpan = document.getElementById('studio-model-name');
  const model = studioModelsCatalog.find(function (m) { return m.id === currentStudioModel; }) || studioModelsCatalog[0];
  if (iconSpan) iconSpan.textContent = model.icon;
  if (nameSpan) nameSpan.textContent = model.name;
  const btn = document.getElementById('studio-model-btn');
  if (btn) btn.setAttribute('aria-label', st('filter_model') + ': ' + model.name);
}

function syncGenerateButton() {
  if (!studioGenerateBtn) return;
  const prompt = studioPromptEl ? studioPromptEl.value.trim() : '';
  if (studioBtnIconEl) studioBtnIconEl.innerHTML = isGeneratingImage ? S_ICON_STOP : S_ICON_SPARK;
  if (studioBtnTextEl) studioBtnTextEl.textContent = isGeneratingImage ? st('stop') : t('studio_generate');
  studioGenerateBtn.style.background = isGeneratingImage ? 'var(--error)' : '';
  studioGenerateBtn.disabled = !isGeneratingImage && !prompt;
  const label = isGeneratingImage ? st('stop') : t('studio_generate');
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

async function generateStudioImage() {
  if (isGeneratingImage) return;
  const prompt = studioPromptEl ? studioPromptEl.value.trim() : '';
  if (!prompt) {
    sNotify(t('toast_prompt_required'), true);
    if (studioPromptEl) studioPromptEl.focus();
    return;
  }

  let API = null;
  try {
    API = await ensureStudioApi();
  } catch (e) {
    sNotify(st('api_missing'), true);
    return;
  }

  if (!API.hasToken()) {
    sNotify(t('toast_auth_required'), true);
    if (typeof openSettings === 'function') openSettings();
    return;
  }

  const size = getOutputSize();
  const seed = studioSeedLock && isFinite(studioSeed) ? studioSeed : Math.floor(Math.random() * 1000000);
  if (!studioSeedLock) {
    studioSeed = seed;
    if (studioSeedInputEl) studioSeedInputEl.value = String(seed);
    storage.set(STUDIO_SEED_KEY, String(seed));
  }
  const params = {
    prompt: prompt,
    model: resolveStudioModel(),
    width: size.width,
    height: size.height,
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
  studioGeneration = { controller: controller, card: card, timer: timer, params: params };
  isGeneratingImage = true;
  syncGenerateButton();
  renderStudioGallery();

  try {
    const result = await API.generateImage({
      prompt: params.prompt,
      model: params.model,
      width: params.width,
      height: params.height,
      seed: params.seed,
      negativePrompt: params.negative,
      signal: controller.signal
    });
    const item = normalizeItem({
      id: sUid('img'),
      url: result.url,
      prompt: params.prompt,
      negative: params.negative,
      model: params.model,
      ratio: params.ratio,
      width: params.width,
      height: params.height,
      seed: result.seed,
      created: Date.now(),
      favorite: false
    });
    if (!item) throw new API.ApiError('bad_response');
    studioGallery.unshift(item);
    if (studioGallery.length > STUDIO_MAX_ITEMS) {
      const keep = studioGallery.filter(function (entry) { return entry.favorite; });
      const rest = studioGallery.filter(function (entry) { return !entry.favorite; });
      studioGallery = keep.concat(rest).slice(0, STUDIO_MAX_ITEMS);
      sNotify(st('trimmed'), true);
    }
    persistGallery();
    if (studioPromptEl) {
      studioPromptEl.value = '';
      studioPromptEl.style.height = '';
    }
    sNotify(t('toast_image_generated'), false, { label: st('open_item'), onClick: function () { openLightbox(item.id); } });
  } catch (err) {
    if (API.isAbort(err)) {
      sNotify(st('stopped'));
    } else {
      const message = API.describe(err);
      studioErrorCard = buildGenerationErrorCard(message, params);
      sNotify(message, true, {
        label: st('retry_generation'),
        onClick: function () {
          studioErrorCard = null;
          generateStudioImage();
        }
      });
    }
  } finally {
    clearInterval(timer);
    studioGeneration = null;
    isGeneratingImage = false;
    syncGenerateButton();
    renderStudioGallery();
    if (studioRemotePending) {
      const pending = studioRemotePending;
      studioRemotePending = null;
      applyRemoteGallery(pending);
    }
  }
}

function applyRemoteGallery(raw) {
  let parsed = null;
  try {
    parsed = JSON.parse(raw);
  } catch (e) {
    return;
  }
  const items = migrateGallery(parsed);
  if (!items) return;
  studioGallery = items;
  studioModelOptionsKey = '';
  renderStudioGallery();
}

function refreshStudioUI() {
  refreshToolbarLabels();
  renderStudioModelCards();
  updateStudioModelButton();
  syncGenerateButton();
  renderStudioGallery();
  if (studioLightboxErrorEl) studioLightboxErrorEl.textContent = st('load_failed');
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

  if (studioGenerateBtn) {
    studioGenerateBtn.removeAttribute('onclick');
    studioGenerateBtn.type = 'button';
    studioGenerateBtn.innerHTML = '';
    studioBtnIconEl = sEl('span', { display: 'inline-flex', alignItems: 'center' });
    studioBtnIconEl.innerHTML = S_ICON_SPARK;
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
  if (!studioStorageOk) sNotify(st('storage_unavailable'), true);
}

function loadStudioGallery() {
  initStudio();
}

window.addEventListener('storage', function (e) {
  if (e.key !== STUDIO_GALLERY_KEY || !e.newValue) return;
  if (isGeneratingImage) {
    studioRemotePending = e.newValue;
    return;
  }
  applyRemoteGallery(e.newValue);
});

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