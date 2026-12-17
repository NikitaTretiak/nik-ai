const CHAT_KEY = 'nikitaai_chats';
const CHAT_CURRENT_KEY = 'nikitaai_current_chat';
const CHAT_BACKUP_KEY = 'nikitaai_chats_backup';
const CHAT_VERSION = 2;
const CONTEXT_CHAR_BUDGET = 12000;
const CONTEXT_MAX_MESSAGES = 24;
const STREAM_PAINT_INTERVAL = 60;
const STREAM_PAINT_MAX = 260;
const CHAT_SEARCH_DEBOUNCE = 120;
const UNDO_WINDOW = 30000;

const chatContainer = document.getElementById('chat-container');
const typingIndicator = document.getElementById('typing-indicator');
const userInput = document.getElementById('user-input');
const sidebarChats = document.getElementById('sidebar-chats');
const chatViewEl = document.getElementById('chat-view');
const chatSidebarEl = document.getElementById('sidebar');
const chatSendButton = chatViewEl ? chatViewEl.querySelector('.input-area .btn-primary') : null;

const chatScriptSrc = document.currentScript && document.currentScript.src ? document.currentScript.src : '';
const chatApiSrc = chatScriptSrc ? new URL('api.js', chatScriptSrc).href : 'static/js/api.js';

const SEND_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>';
const STOP_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>';
const COPY_ICON = '<svg viewBox="0 0 24 24" width="12" height="12" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>';
const CHECK_ICON = '<svg viewBox="0 0 24 24" width="12" height="12" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>';
const REFRESH_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M23 4v6h-6M1 20v-6h6"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>';
const EDIT_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>';
const TRASH_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6h14z"/></svg>';
const CLOSE_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12"/></svg>';
const UNDO_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7v6h6"/><path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13"/></svg>';
const DOWN_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M19 12l-7 7-7-7"/></svg>';
const SEARCH_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>';

const CHAT_LEX = {
  ru: {
    stop: 'Остановить',
    partial: 'остановлено',
    truncated: 'обрезано лимитом',
    busy_other: 'Идёт генерация в другом чате',
    busy_here: 'Дождитесь окончания генерации',
    retry: 'Повторить',
    dismiss: 'Скрыть',
    regenerate: 'Сгенерировать заново',
    edit: 'Редактировать',
    delete_message: 'Удалить сообщение',
    copy_message: 'Копировать сообщение',
    message_copied: 'Сообщение скопировано',
    search_chats: 'Поиск по чатам...',
    clear_search: 'Очистить поиск',
    no_chats_found: 'Ничего не найдено',
    undo: 'Отменить последнее действие',
    chat_deleted: 'Чат удалён',
    chat_restored: 'Чат восстановлен',
    message_deleted: 'Сообщение удалено',
    messages_restored: 'Сообщения восстановлены',
    undo_done: 'Действие отменено',
    undo_hint: 'Ctrl+Z — вернуть',
    export_empty: 'Чат пуст — нечего сохранять',
    export_done: 'Чат сохранён в файл',
    storage_full: 'Хранилище переполнено — новые сообщения не сохраняются',
    storage_unavailable: 'Хранилище недоступно — история не сохранится после закрытия',
    storage_recovered: 'История была повреждена и восстановлена из резервной копии',
    storage_lost: 'Историю чатов прочитать не удалось — исходные данные сохранены в резервную копию',
    starters_title: 'С чего начнём?',
    starter_1: 'Объясни квантовую запутанность простыми словами',
    starter_2: 'Напиши функцию debounce на TypeScript с типами',
    starter_3: 'Придумай 5 концепций лендинга для AI-студии',
    starter_4: 'Сделай ревью кода и найди скрытые баги',
    answer_ready: 'Ответ получен',
    generation_stopped: 'Генерация остановлена',
    scroll_bottom: 'К последним сообщениям',
    rename_chat: 'Переименовать чат',
    tokens: 'Токены',
    api_missing: 'Не удалось загрузить сетевой модуль',
    auth_required: 'Подключите аккаунт Pollinations',
    edited_hint: 'Сообщение возвращено в поле ввода'
  },
  en: {
    stop: 'Stop',
    partial: 'stopped',
    truncated: 'truncated by limit',
    busy_other: 'Another chat is generating a reply',
    busy_here: 'Wait for the generation to finish',
    retry: 'Retry',
    dismiss: 'Dismiss',
    regenerate: 'Regenerate',
    edit: 'Edit',
    delete_message: 'Delete message',
    copy_message: 'Copy message',
    message_copied: 'Message copied',
    search_chats: 'Search chats...',
    clear_search: 'Clear search',
    no_chats_found: 'Nothing found',
    undo: 'Undo last action',
    chat_deleted: 'Chat deleted',
    chat_restored: 'Chat restored',
    message_deleted: 'Message deleted',
    messages_restored: 'Messages restored',
    undo_done: 'Action undone',
    undo_hint: 'Ctrl+Z to restore',
    export_empty: 'Chat is empty — nothing to save',
    export_done: 'Chat saved to file',
    storage_full: 'Storage is full — new messages are not being saved',
    storage_unavailable: 'Storage unavailable — history will not persist',
    storage_recovered: 'History was corrupted and restored from a backup',
    storage_lost: 'Chat history could not be read — the raw data was kept as a backup',
    starters_title: 'Where shall we start?',
    starter_1: 'Explain quantum entanglement in simple words',
    starter_2: 'Write a typed debounce function in TypeScript',
    starter_3: 'Pitch 5 landing page concepts for an AI studio',
    starter_4: 'Review code and surface hidden bugs',
    answer_ready: 'Reply received',
    generation_stopped: 'Generation stopped',
    scroll_bottom: 'Latest messages',
    rename_chat: 'Rename chat',
    tokens: 'Tokens',
    api_missing: 'Failed to load the network module',
    auth_required: 'Please connect your Pollinations account',
    edited_hint: 'Message moved back to the composer'
  }
};

let chatDoc = { version: CHAT_VERSION, chats: {} };
let currentChatId = null;
let activeGeneration = null;
let chatFailures = {};
let chatUndo = null;
let chatUndoTimer = null;
let chatPinned = true;
let chatReady = false;
let chatFilter = '';
let chatStorageOk = true;
let chatQuotaWarned = false;
let chatMarkdownReady = false;
let chatPlainCode = false;
let chatApiPromise = null;
let chatRemotePending = null;
let chatSearchInput = null;
let chatSearchWrap = null;
let chatSearchClear = null;
let chatSearchTimer = null;
let chatUndoButton = null;
let chatScrollButton = null;
let chatLiveRegion = null;
let chatRenameState = null;

function ct(key) {
  const l = typeof currentLang !== 'undefined' && currentLang === 'en' ? 'en' : 'ru';
  if (typeof translations !== 'undefined' && translations[l] && translations[l][key]) return translations[l][key];
  return CHAT_LEX[l][key] || key;
}

function chatLocale() {
  return typeof currentLang !== 'undefined' && currentLang === 'en' ? 'en-US' : 'ru-RU';
}

function chatNotify(message, isError) {
  if (typeof showToast === 'function') showToast(message, !!isError);
}

function chatNotifyBusy(chatId) {
  chatNotify(activeGeneration && activeGeneration.chatId === chatId ? ct('busy_here') : ct('busy_other'), true);
}

function chatUid(prefix) {
  return prefix + '_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 8);
}

function chatEsc(value) {
  return typeof escapeHtml === 'function' ? escapeHtml(value) : String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}

function chatNorm(value) {
  return String(value == null ? '' : value).toLowerCase().replace(/ё/g, 'е').replace(/\s+/g, ' ').trim();
}

function chatTime(ts) {
  const date = new Date(ts || Date.now());
  if (isNaN(date.getTime())) return '';
  const locale = chatLocale();
  const now = new Date();
  const sameDay = date.toDateString() === now.toDateString();
  try {
    return sameDay
      ? date.toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' })
      : date.toLocaleDateString(locale, { day: '2-digit', month: '2-digit' });
  } catch (e) {
    return date.toISOString().slice(0, 10);
  }
}

function chatSlug(value) {
  return String(value || 'chat').toLowerCase().replace(/[^a-z0-9а-яё]+/gi, '-').replace(/^-+|-+$/g, '').slice(0, 40) || 'chat';
}

function chatDefaultTitle() {
  return typeof t === 'function' ? t('new_chat') : 'Chat';
}

function makeTitle(content) {
  const flat = String(content || '').replace(/\s+/g, ' ').trim();
  return flat.length > 42 ? flat.slice(0, 42) + '…' : flat;
}

function modelLabel(id) {
  if (!id) return '';
  if (typeof findModelByAnyId === 'function') {
    const matched = findModelByAnyId(id);
    if (matched) return matched.name;
  }
  if (typeof modelsCatalog !== 'undefined' && Array.isArray(modelsCatalog)) {
    const found = modelsCatalog.find(function (m) { return m.id === id; });
    if (found) return found.name;
  }
  return id.indexOf('/') !== -1 ? id.split('/').pop() : id;
}

function resolveModelId() {
  const stored = typeof currentSelectedModel === 'string' ? currentSelectedModel : '';
  if (typeof findModelByAnyId === 'function') {
    const matched = findModelByAnyId(stored);
    if (matched) return matched.id;
  }
  const list = typeof modelsCatalog !== 'undefined' && Array.isArray(modelsCatalog) ? modelsCatalog : null;
  if (list && list.length) {
    const found = list.find(function (m) { return m.id === stored; });
    return (found || list[0]).id;
  }
  return stored || 'openai';
}

function inlineFormat(text) {
  let out = chatEsc(text);
  out = out.replace(/`([^`\n]+)`/g, '<code>$1</code>');
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  out = out.replace(/(^|[\s(])\*([^*\n]+)\*/g, '$1<em>$2</em>');
  out = out.replace(/\n{2,}/g, '</p><p>');
  out = out.replace(/\n/g, '<br>');
  return '<p>' + out + '</p>';
}

function fallbackMarkdown(source) {
  const parts = String(source == null ? '' : source).split('```');
  let html = '';
  for (let i = 0; i < parts.length; i++) {
    if (i % 2 === 1) {
      const body = parts[i].replace(/^[a-zA-Z0-9_+-]*\n/, '');
      html += '<div class="code-wrapper"><div class="code-header"><button class="copy-btn" type="button">' + COPY_ICON +
        '<span class="copy-text">' + chatEsc(ct('copy')) + '</span></button></div><pre><code>' + chatEsc(body) + '</code></pre></div>';
    } else {
      html += inlineFormat(parts[i]);
    }
  }
  return html;
}

function codeRenderer(tokenOrCode, infostring) {
  const isToken = tokenOrCode && typeof tokenOrCode === 'object';
  const text = isToken ? String(tokenOrCode.text || '') : String(tokenOrCode == null ? '' : tokenOrCode);
  const rawLang = isToken ? String(tokenOrCode.lang || '') : String(infostring || '');
  const language = rawLang.match(/^\S*/)[0];
  let markup = chatEsc(text);
  let cls = '';
  if (!chatPlainCode && typeof hljs !== 'undefined' && hljs && typeof hljs.getLanguage === 'function') {
    const valid = language && hljs.getLanguage(language) ? language : 'plaintext';
    try {
      markup = hljs.highlight(text, { language: valid, ignoreIllegals: true }).value;
      cls = valid;
    } catch (e) {
      markup = chatEsc(text);
    }
  }
  const chip = language ? '<span class="model-tag">' + chatEsc(language) + '</span>' : '';
  return '<div class="code-wrapper"><div class="code-header">' + chip +
    '<button class="copy-btn" type="button" aria-label="' + chatEsc(ct('copy')) + '">' + COPY_ICON +
    '<span class="copy-text">' + chatEsc(ct('copy')) + '</span></button></div>' +
    '<pre><code class="hljs' + (cls ? ' ' + cls : '') + '">' + markup + '</code></pre></div>';
}

function setupMarkdown() {
  if (chatMarkdownReady) return;
  if (typeof marked === 'undefined' || !marked || typeof marked.use !== 'function') return;
  if (typeof DOMPurify === 'undefined' || !DOMPurify || typeof DOMPurify.sanitize !== 'function') return;
  try {
    marked.use({ gfm: true, breaks: true, renderer: { code: codeRenderer } });
    DOMPurify.addHook('uponSanitizeElement', function (node, data) {
      if (!data || !data.tagName || !node || node.nodeType !== 1) return;
      if (data.tagName === 'button' && !(node.classList && node.classList.contains('copy-btn'))) {
        if (node.parentNode) node.parentNode.removeChild(node);
        return;
      }
      if (data.tagName === 'input') {
        if (node.getAttribute('type') !== 'checkbox') {
          if (node.parentNode) node.parentNode.removeChild(node);
        } else {
          node.setAttribute('disabled', '');
        }
      }
    });
    DOMPurify.addHook('afterSanitizeAttributes', function (node) {
      if (!node || node.nodeType !== 1) return;
      const tag = node.tagName ? node.tagName.toLowerCase() : '';
      if (tag === 'a') {
        node.setAttribute('target', '_blank');
        node.setAttribute('rel', 'noopener noreferrer nofollow');
      }
      if (tag === 'img') {
        const src = node.getAttribute('src') || '';
        if (!/^(https?:|data:image\/)/i.test(src)) node.removeAttribute('src');
        node.setAttribute('loading', 'lazy');
        node.setAttribute('referrerpolicy', 'no-referrer');
      }
      if (node.hasAttribute && node.hasAttribute('class')) {
        const kept = String(node.getAttribute('class')).split(/\s+/).filter(function (token) {
          if (!token) return false;
          if (['code-wrapper', 'code-header', 'copy-btn', 'copy-text', 'model-tag', 'hljs'].indexOf(token) !== -1) return true;
          return token.indexOf('hljs-') === 0 || token.indexOf('language-') === 0;
        });
        if (kept.length) node.setAttribute('class', kept.join(' '));
        else node.removeAttribute('class');
      }
    });
    chatMarkdownReady = true;
  } catch (e) {
    chatMarkdownReady = false;
  }
}

function renderMarkdown(text, plainCode) {
  const source = String(text == null ? '' : text);
  setupMarkdown();
  if (!chatMarkdownReady) return fallbackMarkdown(source);
  let html = '';
  chatPlainCode = !!plainCode;
  try {
    html = marked.parse(source, { async: false });
  } catch (e) {
    chatPlainCode = false;
    return fallbackMarkdown(source);
  }
  chatPlainCode = false;
  try {
    return DOMPurify.sanitize(html, {
      ALLOWED_TAGS: ['a', 'b', 'blockquote', 'br', 'button', 'circle', 'code', 'dd', 'del', 'div', 'dl', 'dt', 'em', 'g',
        'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'hr', 'i', 'img', 'input', 'kbd', 'li', 'line', 'mark', 'ol', 'p', 'path',
        'polyline', 'pre', 'rect', 's', 'samp', 'small', 'span', 'strong', 'sub', 'sup', 'svg', 'table', 'tbody', 'td',
        'tfoot', 'th', 'thead', 'tr', 'u', 'ul', 'var'],
      ALLOWED_ATTR: ['href', 'title', 'alt', 'src', 'class', 'type', 'checked', 'disabled', 'start', 'colspan', 'rowspan',
        'align', 'loading', 'referrerpolicy', 'target', 'rel', 'viewbox', 'd', 'x', 'y', 'x1', 'y1', 'x2', 'y2', 'cx',
        'cy', 'r', 'rx', 'ry', 'width', 'height', 'points', 'fill', 'stroke', 'stroke-width', 'stroke-linecap',
        'stroke-linejoin', 'aria-hidden', 'aria-label'],
      FORBID_TAGS: ['form', 'style', 'script', 'iframe', 'object', 'embed', 'link', 'meta', 'base', 'textarea', 'select'],
      FORBID_ATTR: ['style', 'id', 'name', 'srcset', 'formaction', 'autofocus', 'onerror', 'onload'],
      ALLOW_DATA_ATTR: false
    });
  } catch (e) {
    return fallbackMarkdown(source);
  }
}

function freshDoc() {
  return { version: CHAT_VERSION, chats: {} };
}

function normalizeMessages(list) {
  if (!Array.isArray(list)) return [];
  const out = [];
  list.forEach(function (item) {
    if (!item || typeof item !== 'object') return;
    if (item.role !== 'user' && item.role !== 'assistant') return;
    if (typeof item.content !== 'string' || !item.content.trim()) return;
    out.push({
      id: typeof item.id === 'string' && item.id ? item.id : chatUid('msg'),
      role: item.role,
      content: item.content,
      created: typeof item.created === 'number' ? item.created : Date.now(),
      model: typeof item.model === 'string' ? item.model : '',
      usage: item.usage && typeof item.usage === 'object' ? item.usage : null,
      partial: !!item.partial,
      finishReason: typeof item.finishReason === 'string' ? item.finishReason : ''
    });
  });
  return out;
}

function migrateDoc(parsed) {
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return null;
  const source = parsed.version === CHAT_VERSION && parsed.chats && typeof parsed.chats === 'object' ? parsed.chats : parsed;
  const doc = freshDoc();
  let count = 0;
  Object.keys(source).forEach(function (id) {
    const entry = source[id];
    if (!entry || typeof entry !== 'object' || Array.isArray(entry)) return;
    if (!Array.isArray(entry.messages)) return;
    const messages = normalizeMessages(entry.messages);
    doc.chats[id] = {
      id: id,
      title: typeof entry.title === 'string' ? entry.title : '',
      autoTitle: entry.autoTitle !== false,
      messages: messages,
      created: typeof entry.created === 'number' ? entry.created : Date.now(),
      updated: typeof entry.updated === 'number' ? entry.updated : (messages.length ? messages[messages.length - 1].created : Date.now())
    };
    count++;
  });
  return count ? doc : null;
}

function parseDoc(raw) {
  if (!raw) return null;
  try {
    return migrateDoc(JSON.parse(raw));
  } catch (e) {
    return null;
  }
}

function rawGet(key) {
  try { return localStorage.getItem(key); } catch (e) { return null; }
}

function backupRaw(raw) {
  try { localStorage.setItem(CHAT_BACKUP_KEY, raw); } catch (e) {}
}

function readDoc() {
  let raw = null;
  try {
    raw = localStorage.getItem(CHAT_KEY);
  } catch (e) {
    chatStorageOk = false;
    return freshDoc();
  }
  const backup = rawGet(CHAT_BACKUP_KEY);
  if (!raw) {
    const restored = parseDoc(backup);
    if (restored) {
      chatNotify(ct('storage_recovered'), true);
      return restored;
    }
    return freshDoc();
  }
  const doc = parseDoc(raw);
  if (doc) return doc;
  const restored = parseDoc(backup);
  if (restored) {
    chatNotify(ct('storage_recovered'), true);
    return restored;
  }
  backupRaw(raw);
  chatNotify(ct('storage_lost'), true);
  return freshDoc();
}

function persistChats() {
  if (!chatStorageOk) return false;
  const payload = JSON.stringify(chatDoc);
  try {
    localStorage.setItem(CHAT_KEY, payload);
    localStorage.setItem(CHAT_CURRENT_KEY, currentChatId || '');
    return true;
  } catch (e) {
    try {
      localStorage.removeItem(CHAT_BACKUP_KEY);
      localStorage.setItem(CHAT_KEY, payload);
      localStorage.setItem(CHAT_CURRENT_KEY, currentChatId || '');
      return true;
    } catch (e2) {}
    if (!chatQuotaWarned) {
      chatQuotaWarned = true;
      chatNotify(ct('storage_full'), true);
    }
    return false;
  }
}

function mergeDocs(local, remote) {
  const merged = freshDoc();
  const ids = {};
  Object.keys(local.chats).forEach(function (id) { ids[id] = true; });
  Object.keys(remote.chats).forEach(function (id) { ids[id] = true; });
  Object.keys(ids).forEach(function (id) {
    const a = local.chats[id];
    const b = remote.chats[id];
    if (!a) { merged.chats[id] = b; return; }
    if (!b) { merged.chats[id] = a; return; }
    const seen = {};
    const messages = [];
    a.messages.concat(b.messages).forEach(function (m) {
      const key = m.id || (m.role + '|' + m.created + '|' + m.content.slice(0, 48));
      if (seen[key]) return;
      seen[key] = true;
      messages.push(m);
    });
    messages.sort(function (x, y) { return (x.created || 0) - (y.created || 0); });
    const newer = (b.updated || 0) > (a.updated || 0) ? b : a;
    merged.chats[id] = {
      id: id,
      title: newer.title,
      autoTitle: newer.autoTitle,
      messages: messages,
      created: Math.min(a.created || Date.now(), b.created || Date.now()),
      updated: Math.max(a.updated || 0, b.updated || 0)
    };
  });
  return merged;
}

function currentChat() {
  return currentChatId && chatDoc.chats[currentChatId] ? chatDoc.chats[currentChatId] : null;
}

function chatMessages() {
  const chat = currentChat();
  return chat ? chat.messages : [];
}

function sortedChatIds() {
  return Object.keys(chatDoc.chats).sort(function (a, b) {
    return (chatDoc.chats[b].updated || 0) - (chatDoc.chats[a].updated || 0);
  });
}

function addMessage(chatId, role, content, meta) {
  const chat = chatDoc.chats[chatId];
  if (!chat) return null;
  const message = {
    id: chatUid('msg'),
    role: role,
    content: String(content == null ? '' : content),
    created: Date.now(),
    model: meta && meta.model ? meta.model : '',
    usage: meta && meta.usage ? meta.usage : null,
    partial: !!(meta && meta.partial),
    finishReason: meta && meta.finishReason ? meta.finishReason : ''
  };
  chat.messages.push(message);
  chat.updated = Date.now();
  if (role === 'user' && chat.autoTitle !== false && chat.messages.filter(function (m) { return m.role === 'user'; }).length === 1) {
    chat.title = makeTitle(content);
  }
  persistChats();
  return message;
}

function buildContext(messages) {
  const source = (messages || []).filter(function (m) {
    return m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string' && m.content.trim();
  });
  const picked = [];
  let budget = 0;
  for (let i = source.length - 1; i >= 0 && picked.length < CONTEXT_MAX_MESSAGES; i--) {
    const size = source[i].content.length;
    if (picked.length && budget + size > CONTEXT_CHAR_BUDGET) break;
    picked.unshift({ role: source[i].role, content: source[i].content });
    budget += size;
  }
  while (picked.length && picked[0].role !== 'user') picked.shift();
  return picked;
}

function actionButton(icon, label, handler) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'copy-btn msg-action';
  btn.title = label;
  btn.setAttribute('aria-label', label);
  btn.innerHTML = icon;
  btn.addEventListener('click', function (e) {
    e.stopPropagation();
    handler();
  });
  return btn;
}

function buildMeta(message) {
  const meta = document.createElement('div');
  meta.style.display = 'flex';
  meta.style.alignItems = 'center';
  meta.style.flexWrap = 'wrap';
  meta.style.gap = '8px';
  meta.style.marginTop = '8px';
  meta.style.fontSize = '0.68rem';
  meta.style.color = 'var(--text-muted)';

  if (message.role === 'assistant' && message.model) {
    const chip = document.createElement('span');
    chip.className = 'model-tag';
    chip.textContent = modelLabel(message.model);
    meta.appendChild(chip);
  }
  if (message.partial) {
    const badge = document.createElement('span');
    badge.className = 'model-tag';
    badge.style.color = 'var(--warning)';
    badge.textContent = ct('partial');
    meta.appendChild(badge);
  }
  if (message.finishReason === 'length') {
    const limit = document.createElement('span');
    limit.className = 'model-tag';
    limit.style.color = 'var(--warning)';
    limit.textContent = ct('truncated');
    meta.appendChild(limit);
  }
  const time = document.createElement('span');
  time.textContent = chatTime(message.created);
  meta.appendChild(time);

  if (message.usage && message.usage.total_tokens) {
    const usage = document.createElement('span');
    usage.title = ct('tokens');
    usage.textContent = (message.usage.prompt_tokens || 0) + ' → ' + (message.usage.completion_tokens || 0);
    meta.appendChild(usage);
  }

  const actions = document.createElement('div');
  actions.style.display = 'flex';
  actions.style.alignItems = 'center';
  actions.style.gap = '2px';
  actions.style.marginLeft = 'auto';

  actions.appendChild(actionButton(COPY_ICON, ct('copy_message'), function () { copyMessage(message); }));

  if (message.role === 'user') {
    actions.appendChild(actionButton(EDIT_ICON, ct('edit'), function () { editMessage(message.id); }));
  } else {
    const chat = currentChat();
    const list = chat ? chat.messages : [];
    if (list.length && list[list.length - 1].id === message.id) {
      actions.appendChild(actionButton(REFRESH_ICON, ct('regenerate'), function () { regenerateMessage(message.id); }));
    }
  }
  actions.appendChild(actionButton(TRASH_ICON, ct('delete_message'), function () { deleteMessage(message.id); }));
  meta.appendChild(actions);
  return meta;
}

function buildMessageElement(message) {
  const el = document.createElement('div');
  el.className = 'message ' + (message.role === 'user' ? 'msg-user' : 'msg-ai');
  el.dataset.id = message.id || '';
  const body = document.createElement('div');
  body.className = 'msg-body';
  if (message.role === 'assistant') {
    body.innerHTML = renderMarkdown(message.content);
  } else {
    body.style.whiteSpace = 'pre-wrap';
    body.textContent = message.content;
  }
  el.appendChild(body);
  if (message.id) el.appendChild(buildMeta(message));
  return el;
}

function buildWelcome() {
  const el = document.createElement('div');
  el.className = 'message msg-ai';
  const body = document.createElement('div');
  body.className = 'msg-body';
  body.innerHTML = renderMarkdown(typeof t === 'function' ? t('welcome_msg') : '');
  el.appendChild(body);

  const title = document.createElement('div');
  title.textContent = ct('starters_title');
  title.style.marginTop = '12px';
  title.style.marginBottom = '8px';
  title.style.fontSize = '0.72rem';
  title.style.fontWeight = '600';
  title.style.color = 'var(--text-secondary)';
  el.appendChild(title);

  const row = document.createElement('div');
  row.style.display = 'flex';
  row.style.flexWrap = 'wrap';
  row.style.gap = '6px';
  ['starter_1', 'starter_2', 'starter_3', 'starter_4'].forEach(function (key) {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'category-pill';
    chip.style.whiteSpace = 'normal';
    chip.style.textAlign = 'left';
    chip.textContent = ct(key);
    chip.addEventListener('click', function () {
      if (!userInput) return;
      userInput.value = ct(key);
      userInput.dispatchEvent(new Event('input', { bubbles: true }));
      userInput.focus();
      syncComposer();
    });
    row.appendChild(chip);
  });
  el.appendChild(row);
  return el;
}

function buildErrorBlock(failure) {
  const el = document.createElement('div');
  el.className = 'message msg-ai';
  el.style.borderColor = 'var(--error)';
  const body = document.createElement('div');
  body.className = 'msg-body';
  body.style.color = 'var(--error)';
  body.style.fontSize = '0.85rem';
  body.textContent = failure.text;
  el.appendChild(body);

  const row = document.createElement('div');
  row.style.display = 'flex';
  row.style.gap = '6px';
  row.style.marginTop = '10px';

  const retry = document.createElement('button');
  retry.type = 'button';
  retry.className = 'category-pill';
  retry.textContent = ct('retry');
  retry.addEventListener('click', function () { retryTurn(failure.chatId); });

  const dismiss = document.createElement('button');
  dismiss.type = 'button';
  dismiss.className = 'category-pill';
  dismiss.textContent = ct('dismiss');
  dismiss.addEventListener('click', function () {
    delete chatFailures[failure.chatId];
    renderChatMessages();
  });

  row.appendChild(retry);
  row.appendChild(dismiss);
  el.appendChild(row);
  return el;
}

function isNearBottom() {
  if (!chatContainer) return true;
  return chatContainer.scrollHeight - chatContainer.scrollTop - chatContainer.clientHeight < 90;
}

function scrollToBottom(smooth) {
  if (!chatContainer) return;
  if (smooth && typeof chatContainer.scrollTo === 'function') {
    chatContainer.scrollTo({ top: chatContainer.scrollHeight, behavior: 'smooth' });
  } else {
    chatContainer.scrollTop = chatContainer.scrollHeight;
  }
  chatPinned = true;
  updateScrollButton();
}

function updateScrollButton() {
  if (!chatScrollButton) return;
  const streaming = !!activeGeneration && activeGeneration.chatId === currentChatId && !!activeGeneration.content;
  const hasContent = chatMessages().length > 0 || streaming;
  chatScrollButton.style.display = !chatPinned && hasContent ? 'flex' : 'none';
}

function syncTyping() {
  if (!typingIndicator) return;
  const show = !!activeGeneration && activeGeneration.chatId === currentChatId && !activeGeneration.content;
  typingIndicator.style.display = show ? 'block' : 'none';
}

function syncComposer() {
  if (!chatSendButton) return;
  const busySame = !!activeGeneration && activeGeneration.chatId === currentChatId;
  const busyOther = !!activeGeneration && !busySame;
  if (busySame) {
    chatSendButton.innerHTML = STOP_ICON;
    chatSendButton.style.background = 'var(--error)';
    chatSendButton.disabled = false;
    chatSendButton.title = ct('stop');
    chatSendButton.setAttribute('aria-label', ct('stop'));
    return;
  }
  chatSendButton.innerHTML = SEND_ICON;
  chatSendButton.style.background = '';
  chatSendButton.disabled = busyOther || !userInput || !userInput.value.trim();
  const label = busyOther ? ct('busy_other') : (typeof t === 'function' ? t('send') : 'Send');
  chatSendButton.title = label;
  chatSendButton.setAttribute('aria-label', label);
}

function chatAnchor() {
  return typingIndicator && typingIndicator.parentNode === chatContainer ? typingIndicator : null;
}

function appendToChat(el) {
  if (!chatContainer) return;
  const anchor = chatAnchor();
  if (anchor) chatContainer.insertBefore(el, anchor);
  else chatContainer.appendChild(el);
}

function selectionInside(node) {
  if (!node || typeof window.getSelection !== 'function') return false;
  const sel = window.getSelection();
  if (!sel || sel.isCollapsed || !sel.rangeCount) return false;
  const anchor = sel.anchorNode;
  if (!anchor) return false;
  return node.contains(anchor.nodeType === 1 ? anchor : anchor.parentNode);
}

function streamPaintInterval(length) {
  return Math.min(STREAM_PAINT_MAX, STREAM_PAINT_INTERVAL + Math.floor(length / 4000) * 40);
}

function paintMessage(body, text, plainCode) {
  if (!body) return;
  body.innerHTML = renderMarkdown(text, plainCode);
}

function ensureStreamBubble(gen) {
  if (!chatContainer || gen.chatId !== currentChatId) return null;
  if (gen.messageEl && gen.messageEl.isConnected) return gen.bodyEl;
  const el = document.createElement('div');
  el.className = 'message msg-ai';
  const body = document.createElement('div');
  body.className = 'msg-body';
  el.appendChild(body);
  appendToChat(el);
  gen.messageEl = el;
  gen.bodyEl = body;
  paintMessage(body, gen.content, true);
  return body;
}

function removeStreamBubble(gen) {
  if (!gen) return;
  if (gen.paintTimer) { clearTimeout(gen.paintTimer); gen.paintTimer = null; }
  if (gen.messageEl && gen.messageEl.parentNode) gen.messageEl.parentNode.removeChild(gen.messageEl);
  gen.messageEl = null;
  gen.bodyEl = null;
}

function queueStreamPaint(gen) {
  if (gen.paintTimer) return;
  const interval = streamPaintInterval(gen.content.length);
  const wait = Math.max(16, interval - (Date.now() - gen.lastPaint));
  gen.paintTimer = setTimeout(function () {
    gen.paintTimer = null;
    if (gen !== activeGeneration) return;
    const body = ensureStreamBubble(gen);
    if (!body) return;
    if (selectionInside(body)) {
      gen.lastPaint = Date.now();
      queueStreamPaint(gen);
      return;
    }
    gen.lastPaint = Date.now();
    paintMessage(body, gen.content, true);
    syncTyping();
    if (chatPinned && gen.chatId === currentChatId) scrollToBottom(false);
  }, wait);
}

function renderChatMessages(options) {
  if (!chatContainer) return;
  const opts = options || {};
  const pinned = opts.forceBottom === true || chatPinned;
  const prevTop = chatContainer.scrollTop;
  Array.prototype.slice.call(chatContainer.querySelectorAll('.message')).forEach(function (node) {
    if (node.parentNode) node.parentNode.removeChild(node);
  });
  const messages = chatMessages();
  const streaming = !!activeGeneration && activeGeneration.chatId === currentChatId;
  if (!messages.length && !streaming) {
    appendToChat(buildWelcome());
  } else {
    messages.forEach(function (message) {
      appendToChat(buildMessageElement(message));
    });
  }
  const failure = chatFailures[currentChatId];
  if (failure) appendToChat(buildErrorBlock(failure));
  if (streaming) {
    activeGeneration.messageEl = null;
    activeGeneration.bodyEl = null;
    ensureStreamBubble(activeGeneration);
  }
  syncTyping();
  if (pinned) scrollToBottom(false);
  else chatContainer.scrollTop = prevTop;
  updateScrollButton();
}

function renderSidebar() {
  if (!sidebarChats) return;
  const touchUi = window.matchMedia && window.matchMedia('(hover: none)').matches;
  sidebarChats.innerHTML = '';
  const query = chatNorm(chatFilter);
  const ids = sortedChatIds().filter(function (id) {
    if (!query) return true;
    const chat = chatDoc.chats[id];
    const title = chatNorm(chat.title || chatDefaultTitle());
    if (title.indexOf(query) !== -1) return true;
    return chat.messages.some(function (m) { return chatNorm(m.content).indexOf(query) !== -1; });
  });

  if (!ids.length) {
    const empty = document.createElement('div');
    empty.textContent = ct('no_chats_found');
    empty.style.padding = '14px 10px';
    empty.style.fontSize = '0.8rem';
    empty.style.color = 'var(--text-muted)';
    empty.style.textAlign = 'center';
    sidebarChats.appendChild(empty);
    return;
  }

  ids.forEach(function (id) {
    const chat = chatDoc.chats[id];
    const item = document.createElement('div');
    item.className = 'chat-item' + (id === currentChatId ? ' active' : '');
    item.tabIndex = 0;
    item.setAttribute('role', 'button');
    if (id === currentChatId) item.setAttribute('aria-current', 'true');
    item.addEventListener('click', function () { switchChat(id); });
    item.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        switchChat(id);
      }
    });

    const wrap = document.createElement('div');
    wrap.style.flex = '1';
    wrap.style.minWidth = '0';

    const title = document.createElement('div');
    title.className = 'chat-item-title';
    title.textContent = chat.title || chatDefaultTitle();
    wrap.appendChild(title);

    const time = document.createElement('div');
    time.style.fontSize = '0.65rem';
    time.style.color = 'var(--text-muted)';
    time.textContent = chatTime(chat.updated);
    wrap.appendChild(time);
    item.appendChild(wrap);

    const rename = document.createElement('button');
    rename.type = 'button';
    rename.className = 'chat-item-delete';
    rename.title = ct('rename_chat');
    rename.setAttribute('aria-label', ct('rename_chat'));
    rename.innerHTML = EDIT_ICON;
    if (touchUi) rename.style.opacity = '1';
    rename.addEventListener('click', function (e) {
      e.stopPropagation();
      startRename(id, item, wrap, title);
    });
    item.appendChild(rename);

    const del = document.createElement('button');
    del.type = 'button';
    del.className = 'chat-item-delete';
    del.title = typeof t === 'function' ? t('delete_chat') : 'Delete';
    del.setAttribute('aria-label', del.title);
    del.innerHTML = CLOSE_ICON;
    if (touchUi) del.style.opacity = '1';
    del.addEventListener('click', function (e) {
      e.stopPropagation();
      deleteChat(id);
    });
    item.appendChild(del);

    sidebarChats.appendChild(item);
  });
}

function startRename(chatId, item, wrap, titleEl) {
  if (chatRenameState) return;
  const chat = chatDoc.chats[chatId];
  if (!chat) return;
  const input = document.createElement('input');
  input.type = 'text';
  input.value = chat.title || '';
  input.maxLength = 80;
  input.setAttribute('aria-label', ct('rename_chat'));
  input.style.width = '100%';
  input.style.background = 'var(--bg-card)';
  input.style.border = '1px solid var(--accent-blue)';
  input.style.borderRadius = '6px';
  input.style.color = 'var(--text-primary)';
  input.style.fontFamily = 'inherit';
  input.style.fontSize = '0.82rem';
  input.style.padding = '2px 6px';
  input.style.outline = 'none';
  wrap.replaceChild(input, titleEl);
  chatRenameState = { chatId: chatId };
  input.focus();
  input.select();

  let closed = false;
  function finish(commit) {
    if (closed) return;
    closed = true;
    chatRenameState = null;
    if (commit) {
      const value = input.value.replace(/\s+/g, ' ').trim().slice(0, 80);
      chat.title = value;
      chat.autoTitle = !value;
      persistChats();
    }
    titleEl.textContent = chat.title || chatDefaultTitle();
    if (input.parentNode === wrap) wrap.replaceChild(titleEl, input);
  }

  input.addEventListener('click', function (e) { e.stopPropagation(); });
  input.addEventListener('keydown', function (e) {
    e.stopPropagation();
    if (e.key === 'Enter') { e.preventDefault(); finish(true); }
    if (e.key === 'Escape') { e.preventDefault(); finish(false); }
  });
  input.addEventListener('blur', function () { finish(true); });
}

function pushUndo(entry) {
  chatUndo = entry;
  if (chatUndoTimer) clearTimeout(chatUndoTimer);
  chatUndoTimer = setTimeout(clearUndo, UNDO_WINDOW);
  if (chatUndoButton) chatUndoButton.style.display = 'flex';
}

function clearUndo() {
  chatUndo = null;
  if (chatUndoTimer) clearTimeout(chatUndoTimer);
  chatUndoTimer = null;
  if (chatUndoButton) chatUndoButton.style.display = 'none';
}

function performUndo() {
  if (!chatUndo) return;
  const entry = chatUndo;
  clearUndo();
  if (entry.kind === 'chat') {
    chatDoc.chats[entry.chatId] = entry.chat;
    if (entry.placeholderId && chatDoc.chats[entry.placeholderId] && !chatDoc.chats[entry.placeholderId].messages.length) {
      delete chatDoc.chats[entry.placeholderId];
    }
    currentChatId = entry.chatId;
    chatNotify(ct('chat_restored'));
  } else {
    const chat = chatDoc.chats[entry.chatId];
    if (!chat) return;
    chat.messages = entry.messages;
    chat.updated = Date.now();
    currentChatId = entry.chatId;
    chatNotify(ct('messages_restored'));
  }
  persistChats();
  renderSidebar();
  renderChatMessages({ forceBottom: true });
  syncComposer();
}

function createNewChat(save = true) {
  const id = chatUid('chat');
  chatDoc.chats[id] = {
    id: id,
    title: '',
    autoTitle: true,
    messages: [],
    created: Date.now(),
    updated: Date.now()
  };
  if (!currentChatId) currentChatId = id;
  if (save) {
    currentChatId = id;
    chatPinned = true;
    persistChats();
    renderSidebar();
    renderChatMessages({ forceBottom: true });
    syncComposer();
    if (typeof closeSidebar === 'function') closeSidebar();
    if (userInput) userInput.focus();
  }
  return id;
}

function switchChat(chatId) {
  if (!chatDoc.chats[chatId] || currentChatId === chatId) {
    if (typeof closeSidebar === 'function') closeSidebar();
    return;
  }
  currentChatId = chatId;
  chatPinned = true;
  persistChats();
  renderSidebar();
  renderChatMessages({ forceBottom: true });
  syncComposer();
  if (typeof closeSidebar === 'function') closeSidebar();
}

function deleteChat(chatId) {
  const chat = chatDoc.chats[chatId];
  if (!chat) return;
  if (activeGeneration && activeGeneration.chatId === chatId) stopGeneration();
  const snapshot = JSON.parse(JSON.stringify(chat));
  delete chatDoc.chats[chatId];
  delete chatFailures[chatId];
  let placeholderId = null;
  if (!Object.keys(chatDoc.chats).length) placeholderId = createNewChat(false);
  if (currentChatId === chatId || !chatDoc.chats[currentChatId]) currentChatId = sortedChatIds()[0];
  persistChats();
  renderSidebar();
  renderChatMessages({ forceBottom: true });
  syncComposer();
  pushUndo({ kind: 'chat', chatId: chatId, chat: snapshot, placeholderId: placeholderId });
  chatNotify(ct('chat_deleted') + ' · ' + ct('undo_hint'));
}

function clearChat() {
  const chat = currentChat();
  if (!chat) return;
  if (!confirm(typeof t === 'function' ? t('confirm_clear_chat') : 'Clear this chat?')) return;
  if (activeGeneration && activeGeneration.chatId === currentChatId) stopGeneration();
  const snapshot = chat.messages.slice();
  chat.messages = [];
  chat.updated = Date.now();
  delete chatFailures[currentChatId];
  persistChats();
  renderChatMessages({ forceBottom: true });
  renderSidebar();
  syncComposer();
  if (snapshot.length) pushUndo({ kind: 'messages', chatId: currentChatId, messages: snapshot });
  if (typeof closeSettings === 'function') closeSettings();
  chatNotify(typeof t === 'function' ? t('toast_chat_cleared') : 'Chat cleared');
}

function saveChat() {
  const chat = currentChat();
  if (!chat || !chat.messages.length) {
    chatNotify(ct('export_empty'), true);
    return;
  }
  const title = chat.title || chatDefaultTitle();
  const locale = chatLocale();
  const lines = ['# ' + title, '', new Date().toISOString(), ''];
  chat.messages.forEach(function (m) {
    const head = m.role === 'user' ? '## User' : '## ' + (modelLabel(m.model) || 'Assistant');
    lines.push(head + ' · ' + new Date(m.created).toLocaleString(locale), '', m.content, '');
  });
  const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'NikitaAI_' + chatSlug(title) + '_' + new Date().toISOString().slice(0, 10) + '.md';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
  if (typeof closeSettings === 'function') closeSettings();
  chatNotify(ct('export_done'));
}

async function writeClipboard(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch (e) {}
  const previous = document.activeElement;
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-1000px';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    if (previous && previous.isConnected && typeof previous.focus === 'function') previous.focus();
    return ok;
  } catch (e) {
    if (previous && previous.isConnected && typeof previous.focus === 'function') previous.focus();
    return false;
  }
}

async function copyCode(buttonElement) {
  const wrapper = buttonElement.closest('.code-wrapper');
  const block = wrapper ? wrapper.querySelector('pre code') : null;
  if (!block) return;
  const ok = await writeClipboard(block.textContent);
  if (!ok) {
    chatNotify(typeof t === 'function' ? t('toast_copy_error') : 'Copy failed', true);
    return;
  }
  const original = buttonElement.innerHTML;
  buttonElement.innerHTML = CHECK_ICON + '<span class="copy-text">' + chatEsc(typeof t === 'function' ? t('copied') : 'Copied') + '</span>';
  chatNotify(typeof t === 'function' ? t('toast_copied') : 'Copied');
  setTimeout(function () {
    if (buttonElement.isConnected) buttonElement.innerHTML = original;
  }, 1800);
}

async function copyMessage(message) {
  const ok = await writeClipboard(message.content);
  chatNotify(ok ? ct('message_copied') : (typeof t === 'function' ? t('toast_copy_error') : 'Copy failed'), !ok);
}

function deleteMessage(messageId) {
  const chat = currentChat();
  if (!chat) return;
  if (activeGeneration && activeGeneration.chatId === currentChatId) {
    chatNotifyBusy(currentChatId);
    return;
  }
  const snapshot = chat.messages.slice();
  chat.messages = chat.messages.filter(function (m) { return m.id !== messageId; });
  chat.updated = Date.now();
  persistChats();
  renderChatMessages();
  renderSidebar();
  pushUndo({ kind: 'messages', chatId: currentChatId, messages: snapshot });
  chatNotify(ct('message_deleted') + ' · ' + ct('undo_hint'));
}

function editMessage(messageId) {
  const chat = currentChat();
  if (!chat || !userInput) return;
  if (activeGeneration) {
    chatNotifyBusy(currentChatId);
    return;
  }
  const index = chat.messages.findIndex(function (m) { return m.id === messageId; });
  if (index < 0) return;
  const snapshot = chat.messages.slice();
  const content = chat.messages[index].content;
  chat.messages = chat.messages.slice(0, index);
  chat.updated = Date.now();
  persistChats();
  userInput.value = content;
  userInput.dispatchEvent(new Event('input', { bubbles: true }));
  userInput.focus();
  renderChatMessages({ forceBottom: true });
  renderSidebar();
  syncComposer();
  pushUndo({ kind: 'messages', chatId: currentChatId, messages: snapshot });
  chatNotify(ct('edited_hint'));
}

function regenerateMessage(messageId) {
  const chat = currentChat();
  if (!chat) return;
  if (activeGeneration) {
    chatNotifyBusy(currentChatId);
    return;
  }
  const index = chat.messages.findIndex(function (m) { return m.id === messageId; });
  if (index < 0) return;
  const snapshot = chat.messages.slice();
  chat.messages = chat.messages.slice(0, index);
  chat.updated = Date.now();
  persistChats();
  pushUndo({ kind: 'messages', chatId: currentChatId, messages: snapshot });
  const context = buildContext(chat.messages);
  renderChatMessages({ forceBottom: true });
  runTurn(currentChatId, context);
}

function retryTurn(chatId) {
  const failure = chatFailures[chatId];
  if (!failure) return;
  if (activeGeneration) {
    chatNotifyBusy(chatId);
    return;
  }
  delete chatFailures[chatId];
  renderChatMessages({ forceBottom: true });
  runTurn(chatId, failure.context);
}

function ensureApi() {
  if (window.NikitaAPI) return Promise.resolve(window.NikitaAPI);
  if (chatApiPromise) return chatApiPromise;
  chatApiPromise = new Promise(function (resolve, reject) {
    const script = document.createElement('script');
    script.src = chatApiSrc;
    script.async = true;
    script.onload = function () {
      if (window.NikitaAPI) resolve(window.NikitaAPI);
      else {
        chatApiPromise = null;
        reject(new Error(ct('api_missing')));
      }
    };
    script.onerror = function () {
      chatApiPromise = null;
      reject(new Error(ct('api_missing')));
    };
    document.head.appendChild(script);
  });
  return chatApiPromise;
}

function announce(text) {
  if (!chatLiveRegion) return;
  chatLiveRegion.textContent = '';
  setTimeout(function () {
    if (chatLiveRegion) chatLiveRegion.textContent = text;
  }, 60);
}

function stopGeneration() {
  if (!activeGeneration) return;
  try { activeGeneration.controller.abort(); } catch (e) {}
}

function finishGeneration(gen) {
  removeStreamBubble(gen);
  if (activeGeneration === gen) activeGeneration = null;
  persistChats();
  renderSidebar();
  if (gen.chatId === currentChatId) renderChatMessages();
  syncTyping();
  syncComposer();
  if (chatRemotePending) {
    const pending = chatRemotePending;
    chatRemotePending = null;
    applyRemoteDoc(pending.raw);
  }
}

async function runTurn(chatId, context) {
  if (activeGeneration) {
    chatNotifyBusy(chatId);
    return;
  }
  if (!context || !context.length || !chatDoc.chats[chatId]) return;

  const gen = {
    chatId: chatId,
    controller: new AbortController(),
    content: '',
    model: resolveModelId(),
    messageEl: null,
    bodyEl: null,
    paintTimer: null,
    lastPaint: 0,
    usage: null
  };
  activeGeneration = gen;
  delete chatFailures[chatId];
  if (chatId === currentChatId) chatPinned = true;
  syncComposer();
  syncTyping();
  if (chatId === currentChatId) renderChatMessages({ forceBottom: true });

  let API = null;
  try {
    API = await ensureApi();
  } catch (e) {
    chatFailures[chatId] = { chatId: chatId, text: ct('api_missing'), context: context, kind: 'api' };
    finishGeneration(gen);
    chatNotify(ct('api_missing'), true);
    return;
  }

  if (gen.controller.signal.aborted) {
    finishGeneration(gen);
    chatNotify(ct('generation_stopped'));
    return;
  }

  if (!API.hasToken()) {
    const text = typeof t === 'function' ? t('toast_auth_required') : ct('auth_required');
    chatFailures[chatId] = { chatId: chatId, text: text, context: context, kind: 'auth' };
    finishGeneration(gen);
    chatNotify(text, true);
    if (typeof openSettings === 'function') openSettings();
    return;
  }

  try {
    const result = await API.chatStream({
      model: gen.model,
      messages: context,
      signal: gen.controller.signal,
      onDelta: function (piece, full) {
        gen.content = full;
        ensureStreamBubble(gen);
        queueStreamPaint(gen);
      }
    });
    gen.content = result.content || gen.content;
    gen.usage = result.usage || null;
    addMessage(chatId, 'assistant', gen.content, {
      model: result.model || gen.model,
      usage: gen.usage,
      finishReason: result.finishReason || ''
    });
    announce(ct('answer_ready'));
  } catch (err) {
    if (API.isAbort(err)) {
      if (gen.content.trim()) {
        addMessage(chatId, 'assistant', gen.content, { model: gen.model, partial: true });
      }
      chatNotify(ct('generation_stopped'));
    } else {
      const text = API.describe(err);
      chatFailures[chatId] = { chatId: chatId, text: text, context: context, kind: 'api' };
      chatNotify(text, true);
      announce(text);
    }
  } finally {
    finishGeneration(gen);
  }
}

async function sendMessage() {
  if (!userInput) return;
  const text = userInput.value.trim();
  if (!text) return;
  if (activeGeneration) {
    chatNotifyBusy(currentChatId);
    return;
  }
  if (!currentChat()) currentChatId = createNewChat(false);
  const chatId = currentChatId;
  if (!chatDoc.chats[chatId]) return;
  userInput.value = '';
  userInput.style.height = '';
  addMessage(chatId, 'user', text, {});
  chatPinned = true;
  renderSidebar();
  renderChatMessages({ forceBottom: true });
  syncComposer();
  const context = buildContext(chatDoc.chats[chatId].messages);
  await runTurn(chatId, context);
}

function appendMessageToUI(role, content, save = true) {
  if (!chatContainer) return;
  if (save) {
    if (!currentChat()) currentChatId = createNewChat(false);
    if (!currentChatId) return;
    addMessage(currentChatId, role, content, {});
    renderSidebar();
    renderChatMessages({ forceBottom: true });
    return;
  }
  const el = buildMessageElement({ id: '', role: role, content: content, created: Date.now() });
  appendToChat(el);
}

function applyRemoteDoc(raw) {
  if (!raw) {
    persistChats();
    return;
  }
  let parsed = null;
  try {
    parsed = JSON.parse(raw);
  } catch (e) {
    return;
  }
  const doc = migrateDoc(parsed);
  if (!doc) return;
  chatDoc = mergeDocs(chatDoc, doc);
  if (!chatDoc.chats[currentChatId]) currentChatId = sortedChatIds()[0] || null;
  if (!currentChatId) currentChatId = createNewChat(false);
  persistChats();
  renderSidebar();
  renderChatMessages();
  syncComposer();
}

function anyModalOpen() {
  const ids = ['settings-modal', 'model-picker-modal', 'studio-model-modal', 'lightbox-modal'];
  return ids.some(function (id) {
    const el = document.getElementById(id);
    return el && el.style.display === 'flex';
  });
}

function syncSearchClear() {
  if (!chatSearchClear || !chatSearchInput) return;
  chatSearchClear.style.display = chatSearchInput.value ? 'inline-flex' : 'none';
}

function clearChatSearch() {
  if (!chatSearchInput) return;
  chatSearchInput.value = '';
  chatFilter = '';
  if (chatSearchTimer) { clearTimeout(chatSearchTimer); chatSearchTimer = null; }
  syncSearchClear();
  renderSidebar();
  chatSearchInput.focus();
}

function buildChrome() {
  if (chatContainer) {
    chatContainer.style.scrollBehavior = 'auto';
    chatContainer.setAttribute('role', 'log');
    chatContainer.setAttribute('aria-live', 'off');
    chatContainer.addEventListener('scroll', function () {
      chatPinned = isNearBottom();
      updateScrollButton();
    }, { passive: true });
    chatContainer.addEventListener('click', function (e) {
      const btn = e.target.closest ? e.target.closest('.copy-btn') : null;
      if (!btn || btn.classList.contains('msg-action')) return;
      if (!btn.closest('.code-wrapper')) return;
      copyCode(btn);
    });
  }

  if (chatSidebarEl && sidebarChats && !chatSearchWrap) {
    chatSearchWrap = document.createElement('div');
    chatSearchWrap.className = 'model-search-bar';
    chatSearchWrap.style.margin = '10px 10px 0';
    chatSearchWrap.innerHTML = SEARCH_ICON;
    chatSearchInput = document.createElement('input');
    chatSearchInput.type = 'text';
    chatSearchInput.placeholder = ct('search_chats');
    chatSearchInput.setAttribute('aria-label', ct('search_chats'));
    chatSearchInput.setAttribute('autocomplete', 'off');
    chatSearchInput.setAttribute('spellcheck', 'false');
    chatSearchInput.addEventListener('input', function () {
      syncSearchClear();
      if (chatSearchTimer) clearTimeout(chatSearchTimer);
      chatSearchTimer = setTimeout(function () {
        chatSearchTimer = null;
        chatFilter = chatSearchInput.value;
        renderSidebar();
      }, CHAT_SEARCH_DEBOUNCE);
    });
    chatSearchInput.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && chatSearchInput.value) {
        e.preventDefault();
        e.stopPropagation();
        clearChatSearch();
      }
    });
    chatSearchWrap.appendChild(chatSearchInput);

    chatSearchClear = document.createElement('button');
    chatSearchClear.type = 'button';
    chatSearchClear.className = 'copy-btn';
    chatSearchClear.style.display = 'none';
    chatSearchClear.style.flexShrink = '0';
    chatSearchClear.title = ct('clear_search');
    chatSearchClear.setAttribute('aria-label', ct('clear_search'));
    chatSearchClear.innerHTML = CLOSE_ICON;
    chatSearchClear.addEventListener('click', clearChatSearch);
    chatSearchWrap.appendChild(chatSearchClear);

    chatSidebarEl.insertBefore(chatSearchWrap, sidebarChats);

    const header = chatSidebarEl.querySelector('.sidebar-header');
    if (header) {
      chatUndoButton = document.createElement('button');
      chatUndoButton.type = 'button';
      chatUndoButton.className = 'btn-icon';
      chatUndoButton.style.display = 'none';
      chatUndoButton.style.marginLeft = 'auto';
      chatUndoButton.style.marginRight = '6px';
      chatUndoButton.title = ct('undo');
      chatUndoButton.setAttribute('aria-label', ct('undo'));
      chatUndoButton.innerHTML = UNDO_ICON;
      chatUndoButton.addEventListener('click', performUndo);
      header.insertBefore(chatUndoButton, header.lastElementChild);
    }
  }

  if (chatViewEl && !chatScrollButton) {
    chatViewEl.style.position = 'relative';
    chatScrollButton = document.createElement('button');
    chatScrollButton.type = 'button';
    chatScrollButton.className = 'btn-icon';
    chatScrollButton.style.position = 'absolute';
    chatScrollButton.style.right = '18px';
    chatScrollButton.style.bottom = '92px';
    chatScrollButton.style.zIndex = '25';
    chatScrollButton.style.display = 'none';
    chatScrollButton.style.boxShadow = 'var(--shadow)';
    chatScrollButton.style.borderColor = 'var(--accent-blue)';
    chatScrollButton.title = ct('scroll_bottom');
    chatScrollButton.setAttribute('aria-label', ct('scroll_bottom'));
    chatScrollButton.innerHTML = DOWN_ICON;
    chatScrollButton.addEventListener('click', function () { scrollToBottom(true); });
    chatViewEl.appendChild(chatScrollButton);
  }

  if (!chatLiveRegion) {
    chatLiveRegion = document.createElement('div');
    chatLiveRegion.setAttribute('role', 'status');
    chatLiveRegion.setAttribute('aria-live', 'polite');
    chatLiveRegion.style.position = 'absolute';
    chatLiveRegion.style.width = '1px';
    chatLiveRegion.style.height = '1px';
    chatLiveRegion.style.overflow = 'hidden';
    chatLiveRegion.style.clip = 'rect(0 0 0 0)';
    chatLiveRegion.style.whiteSpace = 'nowrap';
    document.body.appendChild(chatLiveRegion);
  }

  if (chatSendButton) {
    chatSendButton.removeAttribute('onclick');
    chatSendButton.type = 'button';
    chatSendButton.addEventListener('click', function () {
      if (activeGeneration && activeGeneration.chatId === currentChatId) stopGeneration();
      else sendMessage();
    });
  }

  if (userInput) {
    userInput.setAttribute('aria-label', typeof t === 'function' ? t('input_placeholder') : 'Message');
    userInput.addEventListener('input', syncComposer);
  }
}

function refreshLocalizedChrome() {
  if (chatSearchInput) {
    chatSearchInput.placeholder = ct('search_chats');
    chatSearchInput.setAttribute('aria-label', ct('search_chats'));
  }
  if (chatSearchClear) {
    chatSearchClear.title = ct('clear_search');
    chatSearchClear.setAttribute('aria-label', ct('clear_search'));
  }
  if (chatUndoButton) {
    chatUndoButton.title = ct('undo');
    chatUndoButton.setAttribute('aria-label', ct('undo'));
  }
  if (chatScrollButton) {
    chatScrollButton.title = ct('scroll_bottom');
    chatScrollButton.setAttribute('aria-label', ct('scroll_bottom'));
  }
  if (userInput) userInput.setAttribute('aria-label', typeof t === 'function' ? t('input_placeholder') : 'Message');
}

function initChat() {
  if (chatReady) return;
  chatReady = true;
  setupMarkdown();
  chatDoc = readDoc();
  if (!Object.keys(chatDoc.chats).length) {
    createNewChat(false);
    currentChatId = sortedChatIds()[0];
  } else {
    const stored = rawGet(CHAT_CURRENT_KEY);
    currentChatId = stored && chatDoc.chats[stored] ? stored : sortedChatIds()[0];
  }
  buildChrome();
  persistChats();
  const hasHistory = Object.keys(chatDoc.chats).some(function (id) { return chatDoc.chats[id].messages.length; });
  if (hasHistory) backupRaw(JSON.stringify(chatDoc));
  renderSidebar();
  renderChatMessages({ forceBottom: true });
  syncComposer();
  if (!chatStorageOk) chatNotify(ct('storage_unavailable'), true);
}

function loadChatsFromStorage() {
  initChat();
}

document.addEventListener('keydown', function (e) {
  if (!userInput || e.target !== userInput) return;
  if (e.key !== 'Enter' && e.keyCode !== 13) return;
  if (e.isComposing || e.keyCode === 229) {
    e.stopPropagation();
    return;
  }
  if (e.shiftKey) return;
  e.preventDefault();
  e.stopPropagation();
  sendMessage();
}, true);

document.addEventListener('keydown', function (e) {
  const target = e.target;
  const typing = target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable);
  if ((e.ctrlKey || e.metaKey) && !e.shiftKey && (e.key === 'z' || e.key === 'Z') && !typing) {
    if (chatUndo && !anyModalOpen()) {
      e.preventDefault();
      performUndo();
    }
    return;
  }
  if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'o' || e.key === 'O')) {
    if (anyModalOpen()) return;
    e.preventDefault();
    createNewChat();
    return;
  }
  if (e.key === 'Escape' && activeGeneration && !anyModalOpen()) stopGeneration();
});

window.addEventListener('storage', function (e) {
  if (e.key !== null && e.key !== CHAT_KEY) return;
  const raw = e.key === null ? null : e.newValue;
  if (activeGeneration) {
    chatRemotePending = { raw: raw };
    return;
  }
  applyRemoteDoc(raw);
});

window.addEventListener('nikita:langchange', refreshLocalizedChrome);

window.addEventListener('nikita:authorized', function () {
  const failure = currentChatId ? chatFailures[currentChatId] : null;
  if (!failure || failure.kind !== 'auth' || activeGeneration) return;
  delete chatFailures[currentChatId];
  renderChatMessages({ forceBottom: true });
  runTurn(failure.chatId, failure.context);
});

window.addEventListener('beforeunload', function (e) {
  if (!activeGeneration) return;
  e.preventDefault();
  e.returnValue = '';
});

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initChat, { once: true });
else initChat();