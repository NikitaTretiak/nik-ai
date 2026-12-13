const modelsCatalog = [
  {
    id: 'deepseek',
    name: 'DeepSeek V4 Flash',
    icon: '⚡',
    provider: 'DeepSeek',
    category: ['reasoning', 'fast', 'flagship'],
    desc_ru: 'Флагманская сверхбыстрая модель с мощным блоком рассуждений и контекстом 1M.',
    desc_en: 'Flagship lightning-fast model with deep reasoning and 1M context.',
    context: '1M tokens',
    tags: ['Reasoning', 'Vision', 'Tools']
  },
  {
    id: 'gpt-5.6-sol',
    name: 'GPT-5.6 Sol',
    icon: '☀️',
    provider: 'OpenAI',
    category: ['flagship', 'reasoning'],
    desc_ru: 'Новейший интеллект OpenAI максимальной точности для сложной логики и аналитики.',
    desc_en: 'Latest frontier OpenAI intelligence for intricate reasoning and analysis.',
    context: '1.05M tokens',
    tags: ['Reasoning', 'Vision', 'Tools']
  },
  {
    id: 'claude-sonnet-5',
    name: 'Claude Sonnet 5',
    icon: '🎭',
    provider: 'Anthropic',
    category: ['flagship', 'code'],
    desc_ru: 'Лидер в программировании, анализе огромных документов и безупречном стиле.',
    desc_en: 'Leader in coding, large document analysis, and natural writing.',
    context: '1M tokens',
    tags: ['Coding', 'Vision', 'Tools']
  },
  {
    id: 'nemotron-3.5-lightning',
    name: 'Nemotron Lightning',
    icon: '🚀',
    provider: 'NVIDIA',
    category: ['fast', 'reasoning'],
    desc_ru: 'Сверхскоростная нейросеть от NVIDIA для мгновенных ответов и вычислений.',
    desc_en: 'Ultra-fast NVIDIA model for instant responses and compute tasks.',
    context: '262K tokens',
    tags: ['Fast', 'Reasoning', 'Tools']
  },
  {
    id: 'qwen3.8-max',
    name: 'Qwen 3.8 Max',
    icon: '🌌',
    provider: 'Qwen',
    category: ['flagship', 'reasoning'],
    desc_ru: 'Флагман Qwen с мультимодальностью (текст, фото, видео) и гигантским контекстом.',
    desc_en: 'Qwen multimodal flagship (text, image, video) with 1M context.',
    context: '1M tokens',
    tags: ['Multimodal', 'Reasoning', 'Tools']
  },
  {
    id: 'openai',
    name: 'GPT-4o Mini',
    icon: '🤖',
    provider: 'OpenAI',
    category: ['fast'],
    desc_ru: 'Компактная, экономичная и стабильная модель для повседневных диалогов.',
    desc_en: 'Compact, cost-efficient, and reliable model for daily conversations.',
    context: '400K tokens',
    tags: ['Fast', 'Vision', 'Tools']
  },
  {
    id: 'qwen-coder',
    name: 'Qwen Coder 2.5',
    icon: '💻',
    provider: 'Qwen',
    category: ['code', 'fast'],
    desc_ru: 'Специализированная языковая модель для написания и рефакторинга кода.',
    desc_en: 'Specialized model trained for coding, debugging, and refactoring.',
    context: '262K tokens',
    tags: ['Coding', 'Tools']
  },
  {
    id: 'grok-4.6',
    name: 'Grok 4.6',
    icon: '⚡',
    provider: 'xAI',
    category: ['flagship', 'reasoning'],
    desc_ru: 'Мощная модель xAI с глубоким поиском фактов и остроумным стилем.',
    desc_en: 'Frontier xAI model with deep factual retrieval and smart reasoning.',
    context: '500K tokens',
    tags: ['Reasoning', 'Vision', 'Tools']
  },
  {
    id: 'perplexity-reasoning',
    name: 'Perplexity Reasoning',
    icon: '🔍',
    provider: 'Perplexity',
    category: ['reasoning'],
    desc_ru: 'Поиск актуальной информации в реальном времени с логическим обоснованием.',
    desc_en: 'Live web search with step-by-step reasoning and citations.',
    context: '128K tokens',
    tags: ['Web Search', 'Reasoning']
  },
  {
    id: 'gemini-3-flash',
    name: 'Gemini 3 Flash',
    icon: '✨',
    provider: 'Google',
    category: ['fast', 'flagship'],
    desc_ru: 'Быстрая мультимодальная модель Google с веб-поиском и контекстом 1M.',
    desc_en: 'Fast Google multimodal model with live web search and 1M context.',
    context: '1M tokens',
    tags: ['Web Search', 'Multimodal', 'Tools']
  },
  {
    id: 'sharktide/inferenceport-ai-lightning-text-v2-expanded-knowledge',
    name: 'InferencePort Lightning V2',
    icon: '🦈',
    provider: 'Sharktide',
    category: ['community', 'reasoning'],
    desc_ru: 'Эксклюзивная модель InferencePort AI с расширенной базой знаний.',
    desc_en: 'Exclusive InferencePort AI agent with expanded knowledge base.',
    context: 'Adaptive',
    tags: ['Sharktide', 'Reasoning', 'Agent']
  },
  {
    id: 'sharktide/inferenceport-ai-codestral-2508',
    name: 'InferencePort Codestral',
    icon: '🦈',
    provider: 'Sharktide',
    category: ['community', 'code'],
    desc_ru: 'Оптимизированная студия кодинга от InferencePort AI.',
    desc_en: 'Optimized coding intelligence by InferencePort AI.',
    context: 'Adaptive',
    tags: ['Sharktide', 'Coding']
  },
  {
    id: 'openai-fast',
    name: 'OpenAI Fast',
    icon: '⚡',
    provider: 'OpenAI',
    category: ['fast'],
    desc_ru: 'Ультралегкая модель OpenAI для быстрого ответа на короткие промпты.',
    desc_en: 'Ultra-lightweight OpenAI model for rapid response generation.',
    context: '400K tokens',
    tags: ['Fast', 'Tools']
  },
  {
    id: 'gpt-oss',
    name: 'GPT-OSS',
    icon: '🔓',
    provider: 'OpenAI',
    category: ['code', 'fast'],
    desc_ru: 'Открытая архитектура OpenAI для легковесных задач и скриптов.',
    desc_en: 'Open architecture model for lightweight scripts and reasoning.',
    context: '131K tokens',
    tags: ['Open Source', 'Reasoning']
  }
];

const MODEL_KEY = 'nikitaai_model';
const MODEL_CATEGORIES = ['all', 'flagship', 'reasoning', 'fast', 'code', 'community'];
const MODEL_CHECK_ICON = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>';
const MODEL_CLEAR_ICON = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>';

const MODEL_LEX = {
  ru: {
    nothing_found: 'Ничего не найдено',
    nothing_found_body: 'Попробуйте изменить запрос или сбросить фильтры.',
    reset_filters: 'Сбросить фильтры',
    clear_search: 'Очистить поиск',
    models_word: 'моделей',
    selected_label: 'Выбрана',
    search_label: 'Поиск по каталогу моделей',
    grid_label: 'Список моделей',
    tokens_word: 'токенов',
    adaptive: 'Адаптивный'
  },
  en: {
    nothing_found: 'No models found',
    nothing_found_body: 'Try a different query or reset the filters.',
    reset_filters: 'Reset filters',
    clear_search: 'Clear search',
    models_word: 'models',
    selected_label: 'Selected',
    search_label: 'Search the model catalog',
    grid_label: 'Model list',
    tokens_word: 'tokens',
    adaptive: 'Adaptive'
  }
};

let currentSelectedModel = (function () {
  const saved = storage.get(MODEL_KEY);
  const found = modelsCatalog.find(function (m) { return m.id === saved; });
  return (found || modelsCatalog[0]).id;
})();
let currentActiveCategory = 'all';
let currentSearchQuery = '';
let modelsChromeReady = false;
let modelsReady = false;
let modelClearBtn = null;
let modelsCountEl = null;

function mtl(key) {
  const l = typeof currentLang !== 'undefined' && currentLang === 'en' ? 'en' : 'ru';
  if (typeof translations !== 'undefined' && translations[l] && translations[l][key]) return translations[l][key];
  return MODEL_LEX[l][key] || key;
}

function mEsc(value) {
  return typeof escapeHtml === 'function' ? escapeHtml(value) : String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}

function mNorm(value) {
  return String(value == null ? '' : value).toLowerCase().replace(/ё/g, 'е');
}

function resolveModel() {
  const found = modelsCatalog.find(function (m) { return m.id === currentSelectedModel; });
  return found || modelsCatalog[0];
}

function modelMatches(model, query) {
  if (!query) return true;
  const haystack = mNorm([
    model.name, model.id, model.provider, model.context,
    model.desc_ru, model.desc_en, (model.tags || []).join(' ')
  ].join(' '));
  return haystack.indexOf(query) !== -1;
}

function highlight(text) {
  const source = String(text == null ? '' : text);
  const query = currentSearchQuery.trim();
  if (!query) return mEsc(source);
  const safe = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  let parts = null;
  try {
    parts = source.split(new RegExp('(' + safe + ')', 'gi'));
  } catch (e) {
    return mEsc(source);
  }
  return parts.map(function (part, index) {
    if (!part) return '';
    return index % 2 === 1 ? '<mark class="search-mark">' + mEsc(part) + '</mark>' : mEsc(part);
  }).join('');
}

function formatContext(value) {
  const text = String(value || '');
  if (typeof currentLang !== 'undefined' && currentLang === 'en') return text;
  return text.replace('tokens', mtl('tokens_word')).replace('Adaptive', mtl('adaptive'));
}

function buildModelCard(model) {
  const selected = model.id === currentSelectedModel;
  const desc = typeof currentLang !== 'undefined' && currentLang === 'en' ? model.desc_en : model.desc_ru;
  const card = document.createElement('div');
  card.className = 'model-card' + (selected ? ' selected' : '');
  card.dataset.id = model.id;
  card.tabIndex = 0;
  card.setAttribute('role', 'button');
  card.setAttribute('aria-pressed', selected ? 'true' : 'false');
  card.setAttribute('aria-label', model.name + ' — ' + model.provider + (selected ? ', ' + mtl('selected_label') : ''));
  const tags = (model.tags || []).map(function (tag) {
    return '<span class="model-tag">' + mEsc(tag) + '</span>';
  }).join('');
  const check = selected ? '<span class="model-card-check" aria-hidden="true">' + MODEL_CHECK_ICON + '</span>' : '';
  card.innerHTML =
    '<div class="model-card-header">' +
    '<div class="model-card-title-wrap">' +
    '<span class="model-card-icon">' + mEsc(model.icon) + '</span>' +
    '<span class="model-card-name" title="' + mEsc(model.name) + '">' + highlight(model.name) + '</span>' +
    check +
    '</div>' +
    '<span class="model-card-badge">' + highlight(model.provider) + '</span>' +
    '</div>' +
    '<div class="model-card-desc" title="' + mEsc(desc) + '">' + highlight(desc) + '</div>' +
    '<div class="model-card-footer">' +
    '<div class="model-card-tags">' + tags + '</div>' +
    '<span>' + mEsc(formatContext(model.context)) + '</span>' +
    '</div>';
  card.addEventListener('click', function () { selectModel(model.id); });
  card.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      selectModel(model.id);
    }
  });
  return card;
}

function buildModelsEmpty() {
  const wrap = document.createElement('div');
  Object.assign(wrap.style, {
    gridColumn: '1 / -1',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '10px',
    padding: '34px 20px',
    textAlign: 'center',
    border: '1px dashed var(--border-color)',
    borderRadius: 'var(--radius-xs)',
    background: 'var(--bg-card)'
  });
  const mark = document.createElement('div');
  mark.style.fontSize = '1.8rem';
  mark.style.lineHeight = '1';
  mark.textContent = '🔍';
  const title = document.createElement('div');
  Object.assign(title.style, { fontSize: '0.92rem', fontWeight: '700', color: 'var(--text-primary)' });
  title.textContent = mtl('nothing_found');
  const body = document.createElement('div');
  Object.assign(body.style, { fontSize: '0.78rem', color: 'var(--text-secondary)', maxWidth: '360px' });
  body.textContent = mtl('nothing_found_body');
  const reset = document.createElement('button');
  reset.type = 'button';
  reset.className = 'category-pill';
  reset.textContent = mtl('reset_filters');
  reset.addEventListener('click', resetModelFilters);
  wrap.append(mark, title, body, reset);
  return wrap;
}

function syncCategoryPills(searchMatches) {
  document.querySelectorAll('#model-categories .category-pill').forEach(function (pill) {
    const category = pill.getAttribute('data-category');
    const active = category === currentActiveCategory;
    pill.classList.toggle('active', active);
    pill.setAttribute('aria-pressed', active ? 'true' : 'false');
    const old = pill.querySelector('.pill-count');
    if (old) old.remove();
    const count = searchMatches.filter(function (m) {
      return category === 'all' || (m.category && m.category.indexOf(category) !== -1);
    }).length;
    const label = pill.textContent.trim();
    const chip = document.createElement('span');
    chip.className = 'pill-count';
    chip.textContent = String(count);
    pill.appendChild(chip);
    pill.setAttribute('aria-label', label + ': ' + count);
  });
}

function renderModelCards() {
  const grid = document.getElementById('models-grid');
  if (!grid) return;
  grid.innerHTML = '';
  const query = mNorm(currentSearchQuery.trim());
  const searchMatches = modelsCatalog.filter(function (m) { return modelMatches(m, query); });
  const filtered = searchMatches.filter(function (m) {
    return currentActiveCategory === 'all' || (m.category && m.category.indexOf(currentActiveCategory) !== -1);
  });

  if (!filtered.length) grid.appendChild(buildModelsEmpty());
  else filtered.forEach(function (m) { grid.appendChild(buildModelCard(m)); });

  syncCategoryPills(searchMatches);
  if (modelClearBtn) modelClearBtn.style.display = currentSearchQuery ? 'inline-flex' : 'none';
  if (modelsCountEl) modelsCountEl.textContent = filtered.length + ' / ' + modelsCatalog.length + ' ' + mtl('models_word');
  const input = document.getElementById('model-search-input');
  if (input) input.setAttribute('aria-label', mtl('search_label'));
  grid.setAttribute('aria-label', mtl('grid_label'));
}

function openModelPicker() {
  const modal = document.getElementById('model-picker-modal');
  if (!modal) return;
  renderModelCards();
  modal.style.display = 'flex';
  const input = document.getElementById('model-search-input');
  if (input) {
    input.value = currentSearchQuery;
    setTimeout(function () {
      if (modal.style.display === 'flex') {
        input.focus();
        input.select();
      }
    }, 90);
  }
}

function closeModelPicker() {
  const modal = document.getElementById('model-picker-modal');
  if (modal) modal.style.display = 'none';
}

function selectModelCategory(category) {
  if (MODEL_CATEGORIES.indexOf(category) === -1) category = 'all';
  currentActiveCategory = category;
  renderModelCards();
}

function filterModels() {
  const input = document.getElementById('model-search-input');
  currentSearchQuery = input ? input.value : '';
  renderModelCards();
}

function clearModelSearch() {
  const input = document.getElementById('model-search-input');
  if (input) {
    input.value = '';
    input.focus();
  }
  currentSearchQuery = '';
  renderModelCards();
}

function resetModelFilters() {
  const input = document.getElementById('model-search-input');
  if (input) input.value = '';
  currentSearchQuery = '';
  currentActiveCategory = 'all';
  renderModelCards();
}

function selectModel(modelId) {
  const model = modelsCatalog.find(function (m) { return m.id === modelId; });
  if (!model) return;
  currentSelectedModel = model.id;
  storage.set(MODEL_KEY, model.id);
  updateHeaderModelButton();
  closeModelPicker();
  if (typeof showToast === 'function') showToast(t('toast_model_updated') + model.name);
}

function updateHeaderModelButton() {
  const model = resolveModel();
  const iconSpan = document.getElementById('header-model-icon');
  const nameSpan = document.getElementById('header-model-name');
  const btn = document.getElementById('model-picker-btn');
  if (iconSpan) iconSpan.textContent = model.icon;
  if (nameSpan) nameSpan.textContent = model.name;
  if (btn) {
    const label = model.name + ' — ' + model.provider;
    btn.title = label;
    btn.setAttribute('aria-label', label);
  }
}

function buildModelsChrome() {
  if (modelsChromeReady) return;
  modelsChromeReady = true;
  const input = document.getElementById('model-search-input');
  const grid = document.getElementById('models-grid');

  if (input) {
    input.setAttribute('autocomplete', 'off');
    input.setAttribute('autocapitalize', 'off');
    input.setAttribute('spellcheck', 'false');
    input.setAttribute('aria-label', mtl('search_label'));
    modelClearBtn = document.createElement('button');
    modelClearBtn.type = 'button';
    modelClearBtn.className = 'copy-btn';
    modelClearBtn.style.display = 'none';
    modelClearBtn.style.flexShrink = '0';
    modelClearBtn.title = mtl('clear_search');
    modelClearBtn.setAttribute('aria-label', mtl('clear_search'));
    modelClearBtn.innerHTML = MODEL_CLEAR_ICON;
    modelClearBtn.addEventListener('click', clearModelSearch);
    input.parentNode.appendChild(modelClearBtn);
    input.addEventListener('keydown', function (e) {
      if (e.isComposing || e.keyCode === 229) return;
      if (e.key === 'Escape' && input.value) {
        e.preventDefault();
        e.stopPropagation();
        clearModelSearch();
        return;
      }
      if (e.key === 'Enter' || e.key === 'ArrowDown') {
        const first = grid ? grid.querySelector('.model-card') : null;
        if (first) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  if (grid) {
    grid.setAttribute('role', 'group');
    grid.setAttribute('aria-label', mtl('grid_label'));
    grid.addEventListener('keydown', function (e) {
      const keys = ['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp', 'Home', 'End'];
      if (keys.indexOf(e.key) === -1) return;
      const cards = Array.prototype.slice.call(grid.querySelectorAll('.model-card'));
      const index = cards.indexOf(document.activeElement);
      if (index < 0 || !cards.length) return;
      e.preventDefault();
      let next = index;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = Math.min(index + 1, cards.length - 1);
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = Math.max(index - 1, 0);
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = cards.length - 1;
      cards[next].focus();
    });
    modelsCountEl = document.createElement('div');
    modelsCountEl.className = 'models-count';
    modelsCountEl.setAttribute('aria-live', 'polite');
    Object.assign(modelsCountEl.style, { fontSize: '0.72rem', color: 'var(--text-muted)' });
    grid.parentNode.insertBefore(modelsCountEl, grid);
  }
}

function initModels() {
  if (modelsReady) return;
  modelsReady = true;
  storage.set(MODEL_KEY, currentSelectedModel);
  buildModelsChrome();
  updateHeaderModelButton();
  renderModelCards();
}

window.addEventListener('storage', function (e) {
  if (e.key !== MODEL_KEY || !e.newValue) return;
  const found = modelsCatalog.find(function (m) { return m.id === e.newValue; });
  if (!found || found.id === currentSelectedModel) return;
  currentSelectedModel = found.id;
  updateHeaderModelButton();
  renderModelCards();
});

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initModels, { once: true });
else initModels();