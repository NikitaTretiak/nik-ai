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

let currentSelectedModel = storage.get('nikitaai_model') || 'deepseek';
let currentActiveCategory = 'all';
let currentSearchQuery = '';

function openModelPicker() {
    const modal = document.getElementById('model-picker-modal');
    if (modal) {
        modal.style.display = 'flex';
        renderModelCards();
        const searchInput = document.getElementById('model-search-input');
        if (searchInput) {
            searchInput.value = '';
            currentSearchQuery = '';
            setTimeout(() => searchInput.focus(), 100);
        }
    }
}

function closeModelPicker() {
    const modal = document.getElementById('model-picker-modal');
    if (modal) modal.style.display = 'none';
}

function selectModelCategory(category) {
    currentActiveCategory = category;
    document.querySelectorAll('.category-pill').forEach(pill => {
        if (pill.getAttribute('data-category') === category) {
            pill.classList.add('active');
        } else {
            pill.classList.remove('active');
        }
    });
    renderModelCards();
}

function filterModels() {
    const searchInput = document.getElementById('model-search-input');
    currentSearchQuery = searchInput ? searchInput.value.toLowerCase().trim() : '';
    renderModelCards();
}

function renderModelCards() {
    const grid = document.getElementById('models-grid');
    if (!grid) return;
    grid.innerHTML = '';

    const filtered = modelsCatalog.filter(m => {
        const matchesCategory = currentActiveCategory === 'all' || (m.category && m.category.includes(currentActiveCategory));
        const matchesSearch = !currentSearchQuery || 
            m.name.toLowerCase().includes(currentSearchQuery) || 
            m.id.toLowerCase().includes(currentSearchQuery) || 
            m.provider.toLowerCase().includes(currentSearchQuery);
        return matchesCategory && matchesSearch;
    });

    filtered.forEach(m => {
        const isSelected = m.id === currentSelectedModel;
        const card = document.createElement('div');
        card.className = `model-card ${isSelected ? 'selected' : ''}`;
        card.onclick = () => selectModel(m.id);

        const desc = currentLang === 'ru' ? m.desc_ru : m.desc_en;
        const tagsHtml = m.tags.map(t => `<span class="model-tag">${t}</span>`).join('');

        card.innerHTML = `
            <div class="model-card-header">
                <div class="model-card-title-wrap">
                    <span class="model-card-icon">${m.icon}</span>
                    <span class="model-card-name">${m.name}</span>
                </div>
                <span class="model-card-badge">${m.provider}</span>
            </div>
            <div class="model-card-desc">${desc}</div>
            <div class="model-card-footer">
                <div class="model-card-tags">${tagsHtml}</div>
                <span>${m.context}</span>
            </div>
        `;
        grid.appendChild(card);
    });
}

function selectModel(modelId) {
    currentSelectedModel = modelId;
    storage.set('nikitaai_model', modelId);
    updateHeaderModelButton();
    closeModelPicker();
    const modelObj = modelsCatalog.find(m => m.id === modelId);
    const modelName = modelObj ? modelObj.name : modelId;
    if (typeof showToast === 'function') {
        showToast(`${t('toast_model_updated')}${modelName}`);
    }
}

function updateHeaderModelButton() {
    const iconSpan = document.getElementById('header-model-icon');
    const nameSpan = document.getElementById('header-model-name');
    const modelObj = modelsCatalog.find(m => m.id === currentSelectedModel) || modelsCatalog[0];
    if (iconSpan) iconSpan.textContent = modelObj.icon;
    if (nameSpan) nameSpan.textContent = modelObj.name;
}