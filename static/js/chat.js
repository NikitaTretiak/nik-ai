let chats = {};
let currentChatId = null;
let chatHistory = [];

const chatContainer = document.getElementById('chat-container');
const typingIndicator = document.getElementById('typing-indicator');
const userInput = document.getElementById('user-input');
const sidebarChats = document.getElementById('sidebar-chats');

marked.use({
    renderer: {
        code({ text, lang }) {
            const language = (lang || '').match(/^\S*/)[0];
            const validLanguage = hljs.getLanguage(language) ? language : 'plaintext';
            const highlighted = hljs.highlight(text, { language: validLanguage, ignoreIllegals: true }).value;
            return `<div class="code-wrapper">
                <div class="code-header">
                    <button class="copy-btn" type="button">
                        <svg viewBox="0 0 24 24" width="12" height="12"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
                        <span class="copy-text">${t('copy')}</span>
                    </button>
                </div>
                <pre><code class="hljs ${validLanguage}">${highlighted}</code></pre>
            </div>`;
        }
    }
});

if (chatContainer) {
    chatContainer.addEventListener('click', (e) => {
        const btn = e.target.closest('.copy-btn');
        if (btn) copyCode(btn);
    });
}

function loadChatsFromStorage() {
    const stored = storage.get('nikitaai_chats');
    if (stored) {
        try {
            chats = JSON.parse(stored);
        } catch {
            chats = {};
        }
    }
    if (Object.keys(chats).length === 0) {
        const initialId = createNewChat(false);
        currentChatId = initialId;
        saveChatsToStorage();
    } else {
        const lastChatId = storage.get('nikitaai_current_chat');
        if (lastChatId && chats[lastChatId]) {
            currentChatId = lastChatId;
        } else {
            currentChatId = Object.keys(chats)[0];
        }
    }
    chatHistory = chats[currentChatId]?.messages || [];
    renderSidebar();
    renderChatMessages();
}

function saveChatsToStorage() {
    storage.set('nikitaai_chats', JSON.stringify(chats));
    storage.set('nikitaai_current_chat', currentChatId);
}

function createNewChat(save = true) {
    const id = 'chat_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5);
    chats[id] = {
        messages: [],
        title: t('new_chat')
    };
    if (save) {
        currentChatId = id;
        chatHistory = [];
        saveChatsToStorage();
        renderSidebar();
        renderChatMessages();
        if (typeof closeSidebar === 'function') closeSidebar();
    }
    return id;
}

function deleteChat(chatId) {
    if (Object.keys(chats).length <= 1) {
        showToast(t('toast_last_chat_error'));
        return;
    }
    if (confirm(t('confirm_delete_chat'))) {
        delete chats[chatId];
        if (currentChatId === chatId) {
            currentChatId = Object.keys(chats)[0];
            chatHistory = chats[currentChatId]?.messages || [];
        }
        saveChatsToStorage();
        renderSidebar();
        renderChatMessages();
    }
}

function switchChat(chatId) {
    if (currentChatId === chatId) return;
    currentChatId = chatId;
    chatHistory = chats[chatId]?.messages || [];
    saveChatsToStorage();
    renderSidebar();
    renderChatMessages();
    if (typeof closeSidebar === 'function') closeSidebar();
}

function renderSidebar() {
    if (!sidebarChats) return;
    sidebarChats.innerHTML = '';
    const chatIds = Object.keys(chats);
    chatIds.forEach(id => {
        const chat = chats[id];
        const item = document.createElement('div');
        item.className = 'chat-item' + (id === currentChatId ? ' active' : '');
        item.onclick = () => switchChat(id);
        const title = document.createElement('span');
        title.className = 'chat-item-title';
        title.textContent = chat.title || t('new_chat');
        const delBtn = document.createElement('button');
        delBtn.className = 'chat-item-delete';
        delBtn.title = t('delete_chat');
        delBtn.innerHTML = '<svg viewBox="0 0 24 24"><path d="M18 6L6 18M6 6l12 12"/></svg>';
        delBtn.onclick = (e) => {
            e.stopPropagation();
            deleteChat(id);
        };
        item.appendChild(title);
        item.appendChild(delBtn);
        sidebarChats.appendChild(item);
    });
}

function renderChatMessages() {
    if (!chatContainer) return;
    document.querySelectorAll('.message').forEach(msg => msg.remove());
    chatHistory.forEach(msg => {
        appendMessageToUI(msg.role, msg.content, false);
    });
    if (chatHistory.length === 0) {
        appendMessageToUI('assistant', t('welcome_msg'), false);
    }
}

function appendMessageToUI(role, content, save = true) {
    if (!chatContainer) return;
    const div = document.createElement('div');
    div.className = `message ${role === 'user' ? 'msg-user' : 'msg-ai'}`;
    if (role === 'assistant') {
        const rawHTML = marked.parse(content);
        div.innerHTML = DOMPurify.sanitize(rawHTML);
    } else {
        div.textContent = content;
    }
    chatContainer.insertBefore(div, typingIndicator);
    chatContainer.scrollTop = chatContainer.scrollHeight;
    if (save && (role === 'user' || role === 'assistant')) {
        chatHistory.push({ role, content });
        chats[currentChatId].messages = chatHistory;
        if (chats[currentChatId].messages.length === 1 && role === 'user') {
            chats[currentChatId].title = content.substring(0, 30);
        }
        saveChatsToStorage();
        renderSidebar();
    }
}

function clearChat() {
    if (confirm(t('confirm_clear_chat'))) {
        chatHistory = [];
        chats[currentChatId].messages = [];
        saveChatsToStorage();
        renderChatMessages();
        if (typeof closeSettings === 'function') closeSettings();
        showToast(t('toast_chat_cleared'));
    }
}

function saveChat() {
    const textContent = chatHistory.map(m => `${m.role.toUpperCase()}:\n${m.content}\n\n`).join('');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([textContent], { type: 'text/plain' }));
    a.download = `NikitaAI_Chat_${new Date().toISOString().slice(0,10)}.txt`;
    a.click();
    if (typeof closeSettings === 'function') closeSettings();
}

async function copyCode(buttonElement) {
    const codeBlock = buttonElement.parentElement.nextElementSibling;
    try {
        await navigator.clipboard.writeText(codeBlock.innerText);
        const originalHTML = buttonElement.innerHTML;
        buttonElement.innerHTML = `<svg viewBox="0 0 24 24" width="12" height="12"><path d="M20 6L9 17l-5-5"/></svg> <span class="copy-text">${t('copied')}</span>`;
        showToast(t('toast_copied'));
        setTimeout(() => buttonElement.innerHTML = originalHTML, 2000);
    } catch (err) {
        showToast(t('toast_copy_error'), true);
    }
}

async function sendMessage() {
    if (!userInput) return;
    const text = userInput.value.trim();
    if (!text) return;

    const userToken = storage.get('nikitaai_user_token');
    if (!userToken) {
        showToast(t('toast_auth_required'), true);
        if (typeof openSettings === 'function') openSettings();
        return;
    }

    userInput.value = '';
    userInput.style.height = 'auto';
    appendMessageToUI('user', text);
    if (typingIndicator) typingIndicator.style.display = 'block';
    if (chatContainer) chatContainer.scrollTop = chatContainer.scrollHeight;

    const model = currentSelectedModel || 'deepseek';
    const apiMessages = [...chatHistory.slice(-10)];

    try {
        const response = await fetch('https://gen.pollinations.ai/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${userToken}`
            },
            body: JSON.stringify({
                model: model,
                messages: apiMessages,
                temperature: 0.7
            })
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`${response.status}: ${errorText || t('toast_request_error')}`);
        }

        const data = await response.json();
        if (typingIndicator) typingIndicator.style.display = 'none';

        if (data.choices && data.choices.length > 0) {
            appendMessageToUI('assistant', data.choices[0].message.content);
        } else {
            throw new Error(t('empty_response'));
        }
    } catch (error) {
        console.error('Error:', error);
        if (typingIndicator) typingIndicator.style.display = 'none';
        showToast(t('toast_request_error'), true);
        appendMessageToUI('assistant', `**${t('error_prefix')}**\n\`${error.message}\``);
    }
}