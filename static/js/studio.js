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

let currentAspectRatio = '1:1';
let currentStudioModel = storage.get('nikitaai_studio_model') || 'sharktide/inferenceport-ai-image-ultra';
let studioGallery = [];
let isGeneratingImage = false;

function loadStudioGallery() {
    const saved = storage.get('nikitaai_studio_gallery');
    if (saved) {
        try {
            studioGallery = JSON.parse(saved);
        } catch {
            studioGallery = [];
        }
    }
    renderStudioGallery();
}

function saveStudioGallery() {
    storage.set('nikitaai_studio_gallery', JSON.stringify(studioGallery));
}

function setAspectRatio(ratio) {
    currentAspectRatio = ratio;
    document.querySelectorAll('.ratio-pill').forEach(pill => {
        if (pill.getAttribute('data-ratio') === ratio) {
            pill.classList.add('active');
        } else {
            pill.classList.remove('active');
        }
    });
}

function openStudioModelPicker() {
    const modal = document.getElementById('studio-model-modal');
    if (modal) {
        modal.style.display = 'flex';
        renderStudioModelCards();
    }
}

function closeStudioModelPicker() {
    const modal = document.getElementById('studio-model-modal');
    if (modal) modal.style.display = 'none';
}

function renderStudioModelCards() {
    const grid = document.getElementById('studio-models-grid');
    if (!grid) return;
    grid.innerHTML = '';

    studioModelsCatalog.forEach(m => {
        const isSelected = m.id === currentStudioModel;
        const card = document.createElement('div');
        card.className = `studio-model-card ${isSelected ? 'selected' : ''}`;
        card.onclick = () => selectStudioModel(m.id);

        const desc = currentLang === 'ru' ? m.desc_ru : m.desc_en;
        const tagsHtml = m.tags.map(t => `<span class="model-tag">${t}</span>`).join('');

        card.innerHTML = `
            <div class="studio-model-card-header">
                <div class="studio-model-card-title">
                    <span>${m.icon}</span>
                    <span>${m.name}</span>
                </div>
                <span class="studio-model-card-badge">${m.provider}</span>
            </div>
            <div class="studio-model-card-desc">${desc}</div>
            <div class="studio-model-card-footer">${tagsHtml}</div>
        `;
        grid.appendChild(card);
    });
}

function selectStudioModel(modelId) {
    currentStudioModel = modelId;
    storage.set('nikitaai_studio_model', modelId);
    updateStudioModelButton();
    closeStudioModelPicker();
    const modelObj = studioModelsCatalog.find(m => m.id === modelId);
    const modelName = modelObj ? modelObj.name : modelId;
    if (typeof showToast === 'function') {
        showToast(`${t('toast_model_updated')}${modelName}`);
    }
}

function updateStudioModelButton() {
    const iconSpan = document.getElementById('studio-model-icon');
    const nameSpan = document.getElementById('studio-model-name');
    const modelObj = studioModelsCatalog.find(m => m.id === currentStudioModel) || studioModelsCatalog[0];
    if (iconSpan) iconSpan.textContent = modelObj.icon;
    if (nameSpan) nameSpan.textContent = modelObj.name;
}

function getDimensions(ratio) {
    switch (ratio) {
        case '16:9': return { width: 1280, height: 720 };
        case '9:16': return { width: 720, height: 1280 };
        case '4:3': return { width: 1024, height: 768 };
        default: return { width: 1024, height: 1024 };
    }
}

async function generateStudioImage() {
    if (isGeneratingImage) return;

    const promptInput = document.getElementById('studio-prompt-input');
    const prompt = promptInput ? promptInput.value.trim() : '';

    if (!prompt) {
        showToast(t('toast_prompt_required'), true);
        if (promptInput) promptInput.focus();
        return;
    }

    const userToken = storage.get('nikitaai_user_token');
    if (!userToken) {
        showToast(t('toast_auth_required'), true);
        if (typeof openSettings === 'function') openSettings();
        return;
    }

    isGeneratingImage = true;
    const generateBtn = document.getElementById('studio-generate-btn');
    const btnText = document.getElementById('studio-btn-text');
    if (generateBtn) generateBtn.disabled = true;
    if (btnText) btnText.textContent = t('studio_generating');

    const grid = document.getElementById('studio-grid');
    const loadingCard = document.createElement('div');
    loadingCard.className = 'studio-card';
    loadingCard.id = 'studio-temp-loading';
    loadingCard.innerHTML = `
        <div class="studio-card-loading">
            <div class="studio-spinner"></div>
            <span>${t('studio_generating')}</span>
        </div>
    `;
    if (grid) grid.prepend(loadingCard);

    const dims = getDimensions(currentAspectRatio);
    const seed = Math.floor(Math.random() * 1000000);

    try {
        const response = await fetch('https://gen.pollinations.ai/v1/images/generations', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${userToken}`
            },
            body: JSON.stringify({
                prompt: prompt,
                model: currentStudioModel,
                width: dims.width,
                height: dims.height,
                seed: seed,
                n: 1,
                response_format: 'url'
            })
        });

        if (!response.ok) {
            const errText = await response.text();
            throw new Error(`${response.status}: ${errText || t('toast_image_error')}`);
        }

        const data = await response.json();
        let imageUrl = '';

        if (data.data && data.data.length > 0 && data.data[0].url) {
            imageUrl = data.data[0].url;
        } else if (data.url) {
            imageUrl = data.url;
        } else {
            imageUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?model=${encodeURIComponent(currentStudioModel)}&width=${dims.width}&height=${dims.height}&seed=${seed}&nologo=true`;
        }

        const item = {
            id: 'img_' + Date.now(),
            url: imageUrl,
            prompt: prompt,
            model: currentStudioModel,
            ratio: currentAspectRatio,
            created: new Date().toISOString()
        };

        studioGallery.unshift(item);
        saveStudioGallery();
        renderStudioGallery();
        showToast(t('toast_image_generated'));
        if (promptInput) promptInput.value = '';
    } catch (error) {
        console.error('Image Generation Error:', error);
        showToast(`${t('toast_image_error')}: ${error.message}`, true);
        const temp = document.getElementById('studio-temp-loading');
        if (temp) temp.remove();
    } finally {
        isGeneratingImage = false;
        if (generateBtn) generateBtn.disabled = false;
        if (btnText) btnText.textContent = t('studio_generate');
    }
}

function renderStudioGallery() {
    const grid = document.getElementById('studio-grid');
    if (!grid) return;
    grid.innerHTML = '';

    studioGallery.forEach(item => {
        const card = document.createElement('div');
        card.className = 'studio-card';
        card.onclick = () => openLightbox(item.url, item.prompt);

        const shortModel = item.model.includes('/') ? item.model.split('/')[1] : item.model;
        const safePrompt = escapeHtml(item.prompt);
        const safeUrl = escapeHtml(item.url);

        card.innerHTML = `
            <img src="${safeUrl}" alt="${safePrompt}" loading="lazy">
            <span class="studio-card-badge">${escapeHtml(shortModel)} • ${escapeHtml(item.ratio)}</span>
            <div class="studio-card-overlay">
                <span class="studio-card-prompt">${safePrompt}</span>
            </div>
        `;
        grid.appendChild(card);
    });
}

function openLightbox(url, prompt) {
    const modal = document.getElementById('lightbox-modal');
    const img = document.getElementById('lightbox-img');
    const promptText = document.getElementById('lightbox-prompt');
    const downloadLink = document.getElementById('lightbox-download');

    if (modal && img && promptText && downloadLink) {
        img.src = url;
        promptText.textContent = prompt;
        downloadLink.href = url;
        downloadLink.download = `NikitaAI_Art_${Date.now()}.jpg`;
        modal.style.display = 'flex';
    }
}

function closeLightbox() {
    const modal = document.getElementById('lightbox-modal');
    if (modal) modal.style.display = 'none';
}

function clearStudioGallery() {
    if (confirm(t('confirm_clear_gallery'))) {
        studioGallery = [];
        saveStudioGallery();
        renderStudioGallery();
        showToast(t('toast_gallery_cleared'));
    }
}

const lightboxDownload = document.getElementById('lightbox-download');
if (lightboxDownload) {
    lightboxDownload.addEventListener('click', async (e) => {
        e.preventDefault();
        const url = lightboxDownload.href;
        if (!url) return;
        try {
            const res = await fetch(url);
            if (!res.ok) throw new Error(res.status);
            const blob = await res.blob();
            const objectUrl = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = objectUrl;
            a.download = `NikitaAI_Art_${Date.now()}.jpg`;
            document.body.appendChild(a);
            a.click();
            a.remove();
            setTimeout(() => URL.revokeObjectURL(objectUrl), 5000);
        } catch {
            window.open(url, '_blank', 'noopener');
        }
    });
}