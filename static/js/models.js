const MODEL_KEY = 'nikitaai_model';
const MODEL_CATEGORIES = ['all', 'flagship', 'reasoning', 'fast', 'code', 'community'];
const MODEL_SEARCH_DEBOUNCE = 120;
const MODEL_CHECK_ICON = '<svg class="ic ic-16" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-check"/></svg>';
const MODEL_CLEAR_ICON = '<svg class="ic ic-16" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-x"/></svg>';

const MODEL_CURATED = [
  {
    match: ['deepseek/deepseek-v4.1-flash', 'deepseek'],
    name: 'DeepSeek V4.1 Flash',
    icon: 'i-zap',
    provider: 'DeepSeek',
    category: ['reasoning', 'fast', 'flagship'],
    desc_ru: 'Сверхбыстрая модель с блоком рассуждений для сложных задач и длинного контекста.',
    desc_en: 'Lightning-fast model with a reasoning block for complex tasks and long context.',
    tags: ['Reasoning', 'Fast']
  },
  {
    match: ['openai/gpt-5.4', 'openai', 'gpt-5.6-sol'],
    name: 'GPT-5.4',
    icon: 'i-sun',
    provider: 'OpenAI',
    category: ['flagship', 'reasoning'],
    desc_ru: 'Флагманский интеллект OpenAI для сложной логики, аналитики и точных ответов.',
    desc_en: 'OpenAI frontier intelligence for intricate reasoning, analysis and precise answers.',
    tags: ['Reasoning', 'Flagship']
  },
  {
    match: ['openai/gpt-5.4-nano', 'openai-fast'],
    name: 'GPT-5.4 Nano',
    icon: 'i-bot',
    provider: 'OpenAI',
    category: ['fast'],
    desc_ru: 'Компактная и экономичная модель для повседневных диалогов и коротких запросов.',
    desc_en: 'Compact, cost-efficient model for everyday chat and short prompts.',
    tags: ['Fast']
  },
  {
    match: ['anthropic/claude-sonnet-4.6', 'claude-sonnet-5', 'claude'],
    name: 'Claude Sonnet 4.6',
    icon: 'i-feather',
    provider: 'Anthropic',
    category: ['flagship', 'code'],
    desc_ru: 'Сильна в программировании, анализе больших документов и естественном стиле письма.',
    desc_en: 'Strong at coding, large-document analysis and natural writing style.',
    tags: ['Coding', 'Writing']
  },
  {
    match: ['openai/gpt-oss-20b', 'gpt-oss'],
    name: 'GPT-OSS 20B',
    icon: 'i-unlock',
    provider: 'OpenAI',
    category: ['code', 'fast'],
    desc_ru: 'Открытая модель для лёгких задач, скриптов и рассуждений.',
    desc_en: 'Open model for lightweight tasks, scripts and reasoning.',
    tags: ['Open Source', 'Reasoning']
  },
  {
    match: ['community/sharktide/inferenceport-ai-lightning-text-v2-expanded-knowledge', 'sharktide/inferenceport-ai-lightning-text-v2-expanded-knowledge'],
    name: 'InferencePort Lightning V2',
    icon: 'i-users',
    provider: 'Sharktide',
    category: ['community', 'reasoning'],
    desc_ru: 'Сообщественная модель InferencePort AI с расширенной базой знаний.',
    desc_en: 'InferencePort AI community agent with an expanded knowledge base.',
    tags: ['Sharktide', 'Reasoning', 'Agent']
  },
  {
    match: ['community/sharktide/inferenceport-ai-codestral-2508', 'sharktide/inferenceport-ai-codestral-2508'],
    name: 'InferencePort Codestral',
    icon: 'i-users',
    provider: 'Sharktide',
    category: ['community', 'code'],
    desc_ru: 'Оптимизированный сообщественный интеллект для кодинга от InferencePort AI.',
    desc_en: 'Optimized community coding intelligence by InferencePort AI.',
    tags: ['Sharktide', 'Coding']
  }
];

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
    adaptive: 'Адаптивный',
    loading: 'Загрузка…',
    load_error: 'Не удалось загрузить живой каталог — показан резервный список',
    retry: 'Повторить',
    paid: 'Платная',
    no_stream: 'Без стрима',
    health_degraded: 'Нестабильна',
    health_down: 'Недоступна',
    toast_model_updated: 'Выбрана модель: '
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
    adaptive: 'Adaptive',
    loading: 'Loading…',
    load_error: 'Could not load the live catalog — showing the fallback list',
    retry: 'Retry',
    paid: 'Paid',
    no_stream: 'No streaming',
    health_degraded: 'Degraded',
    health_down: 'Unavailable',
    toast_model_updated: 'Selected model: '
  }
};

const modelsCatalog = MODEL_CURATED.map(function (entry) {
  return {
    id: entry.match[0],
    aliases: entry.match.slice(1),
    name: entry.name,
    icon: entry.icon,
    provider: entry.provider,
    category: entry.category.slice(),
    desc_ru: entry.desc_ru,
    desc_en: entry.desc_en,
    tags: entry.tags.slice(),
    contextLength: 0,
    paidOnly: false,
    supportsStreaming: true,
    health: '',
    curated: true,
    live: false
  };
});

let currentSelectedModel = (function () {
  const saved = storage.get(MODEL_KEY);
  const found = findModelByAnyId(saved);
  return (found || modelsCatalog[0]).id;
})();
let currentActiveCategory = 'all';
let currentSearchQuery = '';
let modelsChromeReady = false;
let modelsReady = false;
let modelClearBtn = null;
let modelsCountEl = null;
let modelsStatusEl = null;
let modelsLiveState = 'idle';
let modelsHydratePromise = null;
let modelSearchTimer = null;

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

function mPlural(key, n) {
  return typeof tn === 'function' ? tn(key, n) : mtl(key);
}

function mNumber(n) {
  return typeof formatNumber === 'function' ? formatNumber(n) : String(n);
}

function modelIconSvg(icon, sizeClass) {
  return '<svg class="ic' + (sizeClass ? ' ' + sizeClass : '') + '" viewBox="0 0 24 24" aria-hidden="true"><use href="#' + mEsc(icon) + '"/></svg>';
}

function modelIdList(model) {
  return [model.id].concat(model.aliases || []);
}

function findModelByAnyId(value) {
  if (!value) return null;
  const needle = String(value);
  return modelsCatalog.find(function (m) { return modelIdList(m).indexOf(needle) !== -1; }) || null;
}

function resolveModel() {
  return findModelByAnyId(currentSelectedModel) || modelsCatalog[0];
}

function curatedFor(id, aliases) {
  const keys = [id].concat(aliases || []);
  return MODEL_CURATED.find(function (entry) {
    return entry.match.some(function (key) { return keys.indexOf(key) !== -1; });
  }) || null;
}

function providerLabel(entry) {
  if (entry.publisher) return String(entry.publisher);
  const id = String(entry.id || '');
  const parts = id.split('/');
  if (parts.length > 1) {
    const base = parts[0] === 'community' ? parts[1] : parts[0];
    return base.charAt(0).toUpperCase() + base.slice(1);
  }
  return 'Pollinations';
}

function deriveCategories(entry, curated) {
  const set = [];
  function add(value) { if (value && set.indexOf(value) === -1) set.push(value); }
  if (curated) curated.category.forEach(add);
  if (entry.community) add('community');
  const caps = entry.capabilities || [];
  if (caps.indexOf('reasoning') !== -1) add('reasoning');
  if (!set.length) add('fast');
  return set;
}

function deriveTags(entry, curated) {
  const set = [];
  function add(value) { if (value && set.indexOf(value) === -1) set.push(value); }
  if (curated) curated.tags.forEach(add);
  const caps = entry.capabilities || [];
  if (caps.indexOf('reasoning') !== -1) add('Reasoning');
  if (caps.indexOf('tool_calling') !== -1) add('Tools');
  if (caps.indexOf('web_search') !== -1) add('Web Search');
  if (caps.indexOf('code_execution') !== -1) add('Code');
  const modalities = entry.inputModalities || [];
  if (modalities.indexOf('image') !== -1) add('Vision');
  if (modalities.indexOf('audio') !== -1) add('Audio');
  if (modalities.indexOf('video') !== -1) add('Video');
  return set;
}

function buildLiveModel(entry) {
  const curated = curatedFor(entry.id, entry.aliases);
  const title = curated ? curated.name : (entry.title || entry.id);
  return {
    id: entry.id,
    aliases: entry.aliases || [],
    name: title,
    icon: curated ? curated.icon : (entry.community ? 'i-users' : 'i-star'),
    provider: curated ? curated.provider : providerLabel(entry),
    category: deriveCategories(entry, curated),
    desc_ru: curated ? curated.desc_ru : (entry.description || title),
    desc_en: curated ? curated.desc_en : (entry.description || title),
    tags: deriveTags(entry, curated),
    contextLength: Number(entry.contextLength) || 0,
    paidOnly: !!entry.paidOnly,
    supportsStreaming: entry.supportsStreaming !== false,
    health: entry.health || '',
    curated: !!curated,
    live: true
  };
}

function healthRank(model) {
  if (model.health === 'down') return 3;
  if (model.health === 'degraded') return 2;
  if (model.paidOnly) return 1;
  return 0;
}

function sortModels(list) {
  return list.slice().sort(function (a, b) {
    const rank = healthRank(a) - healthRank(b);
    if (rank !== 0) return rank;
    if (a.curated !== b.curated) return a.curated ? -1 : 1;
    return String(a.name).localeCompare(String(b.name));
  });
}

function disambiguateNames(list) {
  const counts = {};
  list.forEach(function (m) { counts[m.name] = (counts[m.name] || 0) + 1; });
  list.forEach(function (m) {
    if (counts[m.name] <= 1) return;
    const curated = curatedFor(m.id, m.aliases);
    if (curated && m.id === curated.match[0]) return;
    const tail = String(m.id).split('/').pop();
    if (tail && m.name.indexOf(tail) === -1) m.name = m.name + ' (' + tail + ')';
  });
}

function applyLiveEntries(entries) {
  const built = entries.map(buildLiveModel);
  const seen = {};
  const unique = built.filter(function (model) {
    if (seen[model.id]) return false;
    seen[model.id] = true;
    return true;
  });
  disambiguateNames(unique);
  const previous = currentSelectedModel;
  modelsCatalog.splice.apply(modelsCatalog, [0, modelsCatalog.length].concat(sortModels(unique)));
  const matched = findModelByAnyId(previous);
  currentSelectedModel = (matched || modelsCatalog[0]).id;
  if (storage.get(MODEL_KEY) !== currentSelectedModel) storage.set(MODEL_KEY, currentSelectedModel);
}

function hydrateModels(force) {
  if (modelsHydratePromise) return modelsHydratePromise;
  if (modelsLiveState === 'ready' && !force) return Promise.resolve();
  const API = window.NikitaAPI;
  if (!API || typeof API.listModelsDetailed !== 'function') {
    modelsLiveState = 'error';
    renderModelCards();
    return Promise.resolve();
  }
  modelsLiveState = 'loading';
  renderModelCards();
  modelsHydratePromise = API.listModelsDetailed('text').then(function (entries) {
    if (Array.isArray(entries) && entries.length) {
      applyLiveEntries(entries);
      modelsLiveState = 'ready';
    } else {
      modelsLiveState = 'error';
    }
  }).catch(function () {
    modelsLiveState = 'error';
  }).then(function () {
    modelsHydratePromise = null;
    updateHeaderModelButton();
    renderModelCards();
  });
  return modelsHydratePromise;
}

function modelMatches(model, query) {
  if (!query) return true;
  const haystack = mNorm([
    model.name, model.id, (model.aliases || []).join(' '), model.provider,
    model.desc_ru, model.desc_en, (model.tags || []).join(' ')
  ].join(' '));
  return haystack.indexOf(query) !== -1;
}

function highlight(text) {
  const source = String(text == null ? '' : text);
  const query = currentSearchQuery.trim();
  if (!query) return mEsc(source);
  const normSource = mNorm(source);
  const normQuery = mNorm(query);
  if (!normQuery) return mEsc(source);
  let out = '';
  let index = 0;
  let pos = normSource.indexOf(normQuery);
  while (pos !== -1) {
    out += mEsc(source.slice(index, pos)) + '<mark class="search-mark">' + mEsc(source.slice(pos, pos + normQuery.length)) + '</mark>';
    index = pos + normQuery.length;
    pos = normSource.indexOf(normQuery, index);
  }
  return out + mEsc(source.slice(index));
}

function trimNum(value) {
  const rounded = Math.round(value * 10) / 10;
  return String(rounded).replace(/\.0$/, '');
}

function formatContext(model) {
  const n = Number(model.contextLength);
  if (!isFinite(n) || n <= 0) return mtl('adaptive');
  const word = mPlural('tokens', n);
  if (n >= 1000000) return trimNum(n / 1000000) + 'M ' + word;
  if (n >= 1000) return trimNum(n / 1000) + 'K ' + word;
  return mNumber(n) + ' ' + word;
}

function statusChips(model) {
  const chips = [];
  if (model.paidOnly) chips.push({ text: mtl('paid'), cls: 'badge badge-accent' });
  if (model.health === 'degraded') chips.push({ text: mtl('health_degraded'), cls: 'badge badge-danger' });
  if (model.health === 'down') chips.push({ text: mtl('health_down'), cls: 'badge badge-danger' });
  if (!model.supportsStreaming) chips.push({ text: mtl('no_stream'), cls: 'badge badge-neutral' });
  return chips.map(function (chip) {
    return '<span class="' + chip.cls + '">' + mEsc(chip.text) + '</span>';
  }).join('');
}

function buildModelCard(model, tabIndex) {
  const selected = model.id === currentSelectedModel;
  const desc = typeof currentLang !== 'undefined' && currentLang === 'en' ? model.desc_en : model.desc_ru;
  const card = document.createElement('div');
  card.className = 'model-card' + (selected ? ' selected' : '');
  card.dataset.id = model.id;
  card.tabIndex = tabIndex;
  card.setAttribute('role', 'button');
  card.setAttribute('aria-pressed', selected ? 'true' : 'false');
  card.setAttribute('aria-label', model.name + ' — ' + model.provider + (selected ? ', ' + mtl('selected_label') : ''));
  const tags = (model.tags || []).map(function (tag) {
    return '<span class="model-tag">' + mEsc(tag) + '</span>';
  }).join('') + statusChips(model);
  const check = selected ? '<span class="model-card-check" aria-hidden="true">' + MODEL_CHECK_ICON + '</span>' : '';
  card.innerHTML =
    '<div class="model-card-header">' +
    '<div class="model-card-title-wrap">' +
    '<span class="model-card-icon" aria-hidden="true">' + modelIconSvg(model.icon) + '</span>' +
    '<span class="model-card-name">' + highlight(model.name) + '</span>' +
    check +
    '</div>' +
    '<span class="model-card-badge">' + highlight(model.provider) + '</span>' +
    '</div>' +
    '<div class="model-card-desc">' + highlight(desc) + '</div>' +
    '<div class="model-card-footer">' +
    '<div class="model-card-tags">' + tags + '</div>' +
    '<span class="num">' + mEsc(formatContext(model)) + '</span>' +
    '</div>';
  card.addEventListener('click', function () { selectModel(model.id); });
  card.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      selectModel(model.id);
    }
  });
  card.addEventListener('focus', function () { setRovingFocus(card); });
  return card;
}

function setRovingFocus(card) {
  const grid = document.getElementById('models-grid');
  if (!grid) return;
  grid.querySelectorAll('.model-card').forEach(function (node) {
    node.tabIndex = node === card ? 0 : -1;
  });
}

function buildModelsEmpty() {
  const wrap = document.createElement('div');
  Object.assign(wrap.style, {
    gridColumn: '1 / -1',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 'var(--sp-3)',
    padding: 'var(--sp-7) var(--sp-5)',
    textAlign: 'center',
    border: '1px dashed var(--border-strong)',
    borderRadius: 'var(--r-lg)',
    background: 'var(--surface)'
  });
  const mark = document.createElement('div');
  mark.style.color = 'var(--text-3)';
  mark.innerHTML = '<svg class="ic ic-24" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-search"/></svg>';
  const title = document.createElement('div');
  title.className = 'title';
  title.textContent = mtl('nothing_found');
  const body = document.createElement('div');
  body.className = 'caption';
  body.style.maxWidth = 'var(--measure)';
  body.textContent = mtl('nothing_found_body');
  const reset = document.createElement('button');
  reset.type = 'button';
  reset.className = 'btn btn-primary btn-sm';
  reset.textContent = mtl('reset_filters');
  reset.addEventListener('click', resetModelFilters);
  wrap.append(mark, title, body, reset);
  return wrap;
}

function buildModelsLoading() {
  const wrap = document.createElement('div');
  Object.assign(wrap.style, {
    gridColumn: '1 / -1',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 'var(--sp-2)',
    padding: 'var(--sp-6) var(--sp-5)'
  });
  const spinner = document.createElement('div');
  spinner.className = 'studio-spinner';
  const label = document.createElement('span');
  label.className = 'small';
  label.style.color = 'var(--text-2)';
  label.textContent = mtl('loading');
  wrap.append(spinner, label);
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
    chip.className = 'pill-count num';
    chip.textContent = mNumber(count);
    pill.appendChild(chip);
    pill.setAttribute('aria-label', label + ': ' + mNumber(count));
  });
}

function syncModelsStatus() {
  if (!modelsStatusEl) return;
  modelsStatusEl.innerHTML = '';
  if (modelsLiveState === 'loading') {
    modelsStatusEl.style.display = 'flex';
    const text = document.createElement('span');
    text.textContent = mtl('loading');
    modelsStatusEl.appendChild(text);
    return;
  }
  if (modelsLiveState === 'error') {
    modelsStatusEl.style.display = 'flex';
    const text = document.createElement('span');
    text.style.color = 'var(--danger)';
    text.textContent = mtl('load_error');
    const retry = document.createElement('button');
    retry.type = 'button';
    retry.className = 'copy-btn';
    retry.textContent = mtl('retry');
    retry.addEventListener('click', function () { hydrateModels(true); });
    modelsStatusEl.append(text, retry);
    return;
  }
  modelsStatusEl.style.display = 'none';
}

function renderModelCards() {
  const grid = document.getElementById('models-grid');
  if (!grid) return;
  const active = document.activeElement;
  const activeCard = active && active.closest ? active.closest('.model-card') : null;
  const activeId = activeCard && grid.contains(activeCard) ? activeCard.dataset.id : null;

  grid.innerHTML = '';
  const query = mNorm(currentSearchQuery.trim());
  const searchMatches = modelsCatalog.filter(function (m) { return modelMatches(m, query); });
  const filtered = sortModels(searchMatches.filter(function (m) {
    return currentActiveCategory === 'all' || (m.category && m.category.indexOf(currentActiveCategory) !== -1);
  }));

  if (!filtered.length && modelsLiveState === 'loading' && !modelsCatalog.length) {
    grid.appendChild(buildModelsLoading());
  } else if (!filtered.length) {
    grid.appendChild(buildModelsEmpty());
  } else {
    const selectedVisible = filtered.some(function (m) { return m.id === currentSelectedModel; });
    filtered.forEach(function (m, index) {
      const tabbable = selectedVisible ? m.id === currentSelectedModel : index === 0;
      grid.appendChild(buildModelCard(m, tabbable ? 0 : -1));
    });
  }

  syncCategoryPills(searchMatches);
  syncModelsStatus();
  if (modelClearBtn) modelClearBtn.style.display = currentSearchQuery ? 'inline-flex' : 'none';
  if (modelsCountEl) {
    modelsCountEl.textContent = mNumber(filtered.length) + ' / ' + mNumber(modelsCatalog.length) + ' ' + mPlural('models_word', modelsCatalog.length);
  }
  const input = document.getElementById('model-search-input');
  if (input) input.setAttribute('aria-label', mtl('search_label'));
  grid.setAttribute('aria-label', mtl('grid_label'));

  if (activeId) {
    const restored = grid.querySelector('.model-card[data-id="' + CSS.escape(activeId) + '"]');
    if (restored) {
      setRovingFocus(restored);
      restored.focus();
    }
  }
}

function gridColumns(cards) {
  if (!cards.length) return 1;
  const top = cards[0].offsetTop;
  let columns = 0;
  for (let i = 0; i < cards.length; i++) {
    if (cards[i].offsetTop === top) columns++;
    else break;
  }
  return Math.max(1, columns);
}

function openModelPicker() {
  const modal = document.getElementById('model-picker-modal');
  if (!modal) return;
  renderModelCards();
  modal.style.display = 'flex';
  hydrateModels(false);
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
  if (modelClearBtn) modelClearBtn.style.display = currentSearchQuery ? 'inline-flex' : 'none';
  if (modelSearchTimer) clearTimeout(modelSearchTimer);
  modelSearchTimer = setTimeout(function () {
    modelSearchTimer = null;
    renderModelCards();
  }, MODEL_SEARCH_DEBOUNCE);
}

function clearModelSearch() {
  const input = document.getElementById('model-search-input');
  if (input) {
    input.value = '';
    input.focus();
  }
  currentSearchQuery = '';
  if (modelSearchTimer) { clearTimeout(modelSearchTimer); modelSearchTimer = null; }
  renderModelCards();
}

function resetModelFilters() {
  const input = document.getElementById('model-search-input');
  if (input) input.value = '';
  currentSearchQuery = '';
  currentActiveCategory = 'all';
  if (modelSearchTimer) { clearTimeout(modelSearchTimer); modelSearchTimer = null; }
  renderModelCards();
}

function selectModel(modelId) {
  const model = findModelByAnyId(modelId);
  if (!model) return;
  currentSelectedModel = model.id;
  if (storage.get(MODEL_KEY) !== model.id) storage.set(MODEL_KEY, model.id);
  updateHeaderModelButton();
  closeModelPicker();
  if (typeof toast === 'function') toast('success', mtl('toast_model_updated') + model.name);
  else if (typeof showToast === 'function') showToast(mtl('toast_model_updated') + model.name);
}

function updateHeaderModelButton() {
  const model = resolveModel();
  if (!model) return;
  const iconSpan = document.getElementById('header-model-icon');
  const nameSpan = document.getElementById('header-model-name');
  const btn = document.getElementById('model-picker-btn');
  if (iconSpan) iconSpan.innerHTML = modelIconSvg(model.icon, 'ic-16');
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
          setRovingFocus(first);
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
      const columns = gridColumns(cards);
      let next = index;
      if (e.key === 'ArrowRight') next = Math.min(index + 1, cards.length - 1);
      else if (e.key === 'ArrowLeft') next = Math.max(index - 1, 0);
      else if (e.key === 'ArrowDown') next = Math.min(index + columns, cards.length - 1);
      else if (e.key === 'ArrowUp') next = Math.max(index - columns, 0);
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = cards.length - 1;
      setRovingFocus(cards[next]);
      cards[next].focus();
    });

    modelsStatusEl = document.createElement('div');
    modelsStatusEl.className = 'models-status caption';
    modelsStatusEl.setAttribute('aria-live', 'polite');
    Object.assign(modelsStatusEl.style, {
      display: 'none',
      alignItems: 'center',
      gap: 'var(--sp-2)',
      flexWrap: 'wrap',
      marginBottom: 'var(--sp-2)'
    });

    modelsCountEl = document.createElement('div');
    modelsCountEl.className = 'models-count caption';
    modelsCountEl.setAttribute('aria-live', 'polite');

    grid.parentNode.insertBefore(modelsStatusEl, grid);
    grid.parentNode.insertBefore(modelsCountEl, grid);
  }
}

function initModels() {
  if (modelsReady) return;
  modelsReady = true;
  if (storage.get(MODEL_KEY) !== currentSelectedModel) storage.set(MODEL_KEY, currentSelectedModel);
  buildModelsChrome();
  updateHeaderModelButton();
  renderModelCards();
  hydrateModels(false);
}

window.addEventListener('storage', function (e) {
  if (e.key !== MODEL_KEY) return;
  const found = findModelByAnyId(e.newValue);
  const next = (found || modelsCatalog[0]).id;
  if (next === currentSelectedModel) return;
  currentSelectedModel = next;
  updateHeaderModelButton();
  const modal = document.getElementById('model-picker-modal');
  if (modal && modal.style.display === 'flex') renderModelCards();
});

window.addEventListener('nikita:authorized', function () { hydrateModels(true); });
window.addEventListener('nikita:unauthorized', function () { hydrateModels(true); });

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initModels, { once: true });
else initModels();
