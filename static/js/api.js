(function () {
  'use strict';

  const ORIGIN = 'https://gen.pollinations.ai';
  const ENDPOINTS = {
    chat: ORIGIN + '/v1/chat/completions',
    images: ORIGIN + '/v1/images/generations',
    models: ORIGIN + '/v1/models'
  };
  const TOKEN_KEY = 'nikitaai_user_token';
  const REQUEST_TIMEOUT = 120000;
  const IMAGE_TIMEOUT = 300000;
  const STREAM_IDLE_TIMEOUT = 60000;
  const MODELS_TIMEOUT = 20000;
  const MAX_RETRIES = 2;
  const MAX_RETRY_DELAY = 12000;
  const MAX_ERROR_TEXT = 220;
  const AUTH_THROTTLE = 4000;

  const LEX = {
    ru: {
      api_offline: 'Нет подключения к интернету',
      api_timeout: 'Сервер не ответил вовремя',
      api_unauthorized: 'Сессия истекла — подключите аккаунт заново',
      api_forbidden: 'Доступ к этой модели запрещён',
      api_rate_limit: 'Слишком много запросов — подождите немного',
      api_server: 'Сервер временно недоступен',
      api_network: 'Не удалось связаться с сервером',
      api_bad_response: 'Некорректный ответ сервера',
      api_empty: 'Модель вернула пустой ответ',
      api_aborted: 'Генерация остановлена',
      api_bad_request: 'Запрос отклонён моделью'
    },
    en: {
      api_offline: 'No internet connection',
      api_timeout: 'Server did not respond in time',
      api_unauthorized: 'Session expired — please reconnect your account',
      api_forbidden: 'Access to this model is forbidden',
      api_rate_limit: 'Too many requests — please wait a moment',
      api_server: 'Server is temporarily unavailable',
      api_network: 'Could not reach the server',
      api_bad_response: 'Malformed server response',
      api_empty: 'The model returned an empty response',
      api_aborted: 'Generation stopped',
      api_bad_request: 'Request rejected by the model'
    }
  };

  const fallbackStore = {
    get(key) { try { return localStorage.getItem(key); } catch (e) { return null; } },
    remove(key) { try { localStorage.removeItem(key); } catch (e) {} }
  };
  const store = typeof storage !== 'undefined' && storage ? storage : fallbackStore;
  let lastAuthNotice = 0;

  function lang() {
    return typeof currentLang !== 'undefined' && currentLang === 'en' ? 'en' : 'ru';
  }

  function tr(key) {
    const l = lang();
    if (typeof translations !== 'undefined' && translations[l] && translations[l][key]) return translations[l][key];
    return LEX[l][key] || key;
  }

  function notify(message, isError) {
    if (typeof showToast === 'function') showToast(message, !!isError);
  }

  class ApiError extends Error {
    constructor(code, message, details) {
      super(message || tr('api_' + code));
      this.name = 'ApiError';
      this.code = code;
      this.status = details && details.status ? details.status : 0;
      this.retryAfter = details && details.retryAfter ? details.retryAfter : 0;
      this.raw = details && details.raw ? details.raw : '';
    }
  }

  function getToken() {
    const value = store.get(TOKEN_KEY);
    return typeof value === 'string' && value.trim() ? value.trim() : null;
  }

  function cleanText(value) {
    if (value === null || value === undefined) return '';
    let text = String(value);
    try {
      const parsed = JSON.parse(text);
      if (parsed && typeof parsed === 'object') {
        const err = parsed.error;
        const extracted = (err && (err.message || err.code || err.type)) || parsed.message || parsed.detail;
        if (extracted) text = String(extracted);
      }
    } catch (e) {}
    text = text.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
    return text.length > MAX_ERROR_TEXT ? text.slice(0, MAX_ERROR_TEXT) + '…' : text;
  }

  function codeForStatus(status) {
    if (status === 401) return 'unauthorized';
    if (status === 403) return 'forbidden';
    if (status === 429) return 'rate_limit';
    if (status === 408) return 'timeout';
    if (status >= 500) return 'server';
    return 'bad_request';
  }

  function parseRetryAfter(header) {
    if (!header) return 0;
    const seconds = Number(header);
    if (isFinite(seconds) && seconds >= 0) return Math.min(seconds * 1000, MAX_RETRY_DELAY);
    const date = Date.parse(header);
    if (!isNaN(date)) return Math.max(0, Math.min(date - Date.now(), MAX_RETRY_DELAY));
    return 0;
  }

  function backoff(attempt, retryAfter) {
    if (retryAfter) return retryAfter;
    const base = Math.min(1000 * Math.pow(2, attempt - 1), MAX_RETRY_DELAY);
    return Math.round(base * (0.7 + Math.random() * 0.6));
  }

  function handleUnauthorized() {
    store.remove(TOKEN_KEY);
    if (typeof updateAuthButton === 'function') updateAuthButton();
    if (typeof updateModal === 'function') updateModal();
    try { window.dispatchEvent(new CustomEvent('nikita:unauthorized')); } catch (e) {}
    const now = Date.now();
    if (now - lastAuthNotice < AUTH_THROTTLE) return;
    lastAuthNotice = now;
    notify(tr('api_unauthorized'), true);
    if (typeof openSettings === 'function') openSettings();
  }

  function createGuard(signal, timeoutMs) {
    const controller = new AbortController();
    const state = { timedOut: false, userAbort: false };
    let timer = null;
    const onAbort = function () {
      state.userAbort = true;
      try { controller.abort(); } catch (e) {}
    };
    if (signal) {
      if (signal.aborted) onAbort();
      else signal.addEventListener('abort', onAbort, { once: true });
    }
    function arm(ms) {
      if (timer) clearTimeout(timer);
      if (!ms) { timer = null; return; }
      timer = setTimeout(function () {
        state.timedOut = true;
        try { controller.abort(); } catch (e) {}
      }, ms);
    }
    arm(timeoutMs);
    return {
      signal: controller.signal,
      state: state,
      refresh: function () { arm(timeoutMs); },
      done: function () {
        if (timer) clearTimeout(timer);
        timer = null;
        if (signal) signal.removeEventListener('abort', onAbort);
      }
    };
  }

  function normalizeError(err, state) {
    if (err instanceof ApiError) return err;
    if (state && state.userAbort) return new ApiError('aborted');
    if (state && state.timedOut) return new ApiError('timeout');
    if (err && err.name === 'AbortError') return new ApiError('aborted');
    if (typeof navigator !== 'undefined' && navigator.onLine === false) return new ApiError('offline');
    return new ApiError('network', '', { raw: err && err.message ? cleanText(err.message) : '' });
  }

  function delay(ms, signal) {
    return new Promise(function (resolve, reject) {
      if (signal && signal.aborted) { reject(new ApiError('aborted')); return; }
      let timer = null;
      function cleanup() {
        if (timer) clearTimeout(timer);
        if (signal) signal.removeEventListener('abort', onAbort);
      }
      function onAbort() { cleanup(); reject(new ApiError('aborted')); }
      timer = setTimeout(function () { cleanup(); resolve(); }, ms);
      if (signal) signal.addEventListener('abort', onAbort, { once: true });
    });
  }

  async function request(url, options) {
    const opts = options || {};
    const method = opts.method || 'GET';
    const timeout = opts.timeout || REQUEST_TIMEOUT;
    const retries = typeof opts.retries === 'number' ? opts.retries : MAX_RETRIES;
    const needAuth = opts.auth !== false;
    let attempt = 0;
    let lastError = null;

    while (attempt <= retries) {
      if (opts.signal && opts.signal.aborted) throw new ApiError('aborted');
      if (typeof navigator !== 'undefined' && navigator.onLine === false) throw new ApiError('offline');
      const token = needAuth ? getToken() : null;
      if (needAuth && !token) {
        handleUnauthorized();
        throw new ApiError('unauthorized');
      }
      const guard = createGuard(opts.signal, timeout);
      let response = null;
      try {
        const headers = Object.assign({}, opts.headers || {});
        if (token) headers.Authorization = 'Bearer ' + token;
        if (opts.body !== undefined && !headers['Content-Type']) headers['Content-Type'] = 'application/json';
        response = await fetch(url, {
          method: method,
          headers: headers,
          body: opts.body,
          signal: guard.signal,
          mode: 'cors',
          credentials: 'omit',
          cache: 'no-store'
        });
      } catch (err) {
        guard.done();
        lastError = normalizeError(err, guard.state);
        if (lastError.code === 'aborted' || lastError.code === 'offline') throw lastError;
        attempt++;
        if (attempt > retries) throw lastError;
        await delay(backoff(attempt, 0), opts.signal);
        continue;
      }

      if (!response.ok) {
        let raw = '';
        try { raw = await response.text(); } catch (e) { raw = ''; }
        guard.done();
        const code = codeForStatus(response.status);
        const retryAfter = parseRetryAfter(response.headers.get('Retry-After'));
        const apiError = new ApiError(code, '', { status: response.status, retryAfter: retryAfter, raw: cleanText(raw) });
        if (code === 'unauthorized') {
          handleUnauthorized();
          throw apiError;
        }
        const retriable = code === 'rate_limit' || code === 'server' || code === 'timeout';
        attempt++;
        if (!retriable || attempt > retries) throw apiError;
        lastError = apiError;
        await delay(backoff(attempt, retryAfter), opts.signal);
        continue;
      }

      return { response: response, guard: guard };
    }

    throw lastError || new ApiError('network');
  }

  async function requestJson(url, options) {
    const handle = await request(url, options);
    try {
      const text = await handle.response.text();
      if (!text) throw new ApiError('empty');
      try {
        return JSON.parse(text);
      } catch (e) {
        throw new ApiError('bad_response', '', { raw: cleanText(text) });
      }
    } catch (err) {
      throw normalizeError(err, handle.guard.state);
    } finally {
      handle.guard.done();
    }
  }

  function extractContent(data) {
    if (!data || typeof data !== 'object') return '';
    const choice = data.choices && data.choices[0];
    const message = choice ? (choice.message || choice.delta || {}) : null;
    const value = message ? message.content : data.content;
    if (typeof value === 'string') return value;
    if (Array.isArray(value)) {
      return value.map(function (part) {
        if (typeof part === 'string') return part;
        return part && typeof part.text === 'string' ? part.text : '';
      }).join('');
    }
    return '';
  }

  async function chatOnce(params) {
    const payload = {
      model: params.model,
      messages: params.messages,
      temperature: typeof params.temperature === 'number' ? params.temperature : 0.7,
      stream: false
    };
    if (params.maxTokens) payload.max_tokens = params.maxTokens;
    const data = await requestJson(ENDPOINTS.chat, {
      method: 'POST',
      body: JSON.stringify(payload),
      signal: params.signal,
      timeout: params.timeout || REQUEST_TIMEOUT,
      retries: params.retries
    });
    const content = extractContent(data);
    if (!content.trim()) throw new ApiError('empty');
    return { content: content, usage: data.usage || null, model: data.model || payload.model, streamed: false };
  }

  async function chatStream(params) {
    const payload = {
      model: params.model,
      messages: params.messages,
      temperature: typeof params.temperature === 'number' ? params.temperature : 0.7,
      stream: true
    };
    if (params.maxTokens) payload.max_tokens = params.maxTokens;
    const handle = await request(ENDPOINTS.chat, {
      method: 'POST',
      body: JSON.stringify(payload),
      signal: params.signal,
      timeout: STREAM_IDLE_TIMEOUT,
      retries: params.retries
    });
    const response = handle.response;
    const guard = handle.guard;
    const contentType = (response.headers.get('Content-Type') || '').toLowerCase();

    if (!response.body || contentType.indexOf('event-stream') === -1) {
      try {
        const text = await response.text();
        let data = null;
        try {
          data = JSON.parse(text);
        } catch (e) {
          throw new ApiError('bad_response', '', { raw: cleanText(text) });
        }
        if (data && data.error) throw new ApiError('server', '', { raw: cleanText(data.error.message || data.error) });
        const content = extractContent(data);
        if (!content.trim()) throw new ApiError('empty');
        if (typeof params.onDelta === 'function') params.onDelta(content, content);
        return { content: content, usage: data.usage || null, model: data.model || payload.model, streamed: false, finishReason: '' };
      } catch (err) {
        throw normalizeError(err, guard.state);
      } finally {
        guard.done();
      }
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder('utf-8');
    let buffer = '';
    let content = '';
    let usage = null;
    let resolvedModel = payload.model;
    let finishReason = '';
    let finished = false;

    function handleLine(line) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.charAt(0) === ':') return;
      if (trimmed.indexOf('data:') !== 0) return;
      const data = trimmed.slice(5).trim();
      if (!data) return;
      if (data === '[DONE]') { finished = true; return; }
      let parsed = null;
      try {
        parsed = JSON.parse(data);
      } catch (e) {
        return;
      }
      if (!parsed || typeof parsed !== 'object') return;
      if (parsed.error) throw new ApiError('server', '', { raw: cleanText(parsed.error.message || parsed.error) });
      if (parsed.model) resolvedModel = parsed.model;
      if (parsed.usage) usage = parsed.usage;
      const choice = parsed.choices && parsed.choices[0];
      if (!choice) return;
      if (choice.finish_reason) finishReason = choice.finish_reason;
      const delta = choice.delta || choice.message || {};
      let piece = '';
      if (typeof delta.content === 'string') piece = delta.content;
      else if (Array.isArray(delta.content)) {
        piece = delta.content.map(function (part) {
          if (typeof part === 'string') return part;
          return part && typeof part.text === 'string' ? part.text : '';
        }).join('');
      }
      if (!piece) return;
      content += piece;
      if (typeof params.onDelta === 'function') params.onDelta(piece, content);
    }

    try {
      while (!finished) {
        const chunk = await reader.read();
        if (chunk.done) break;
        guard.refresh();
        buffer += decoder.decode(chunk.value, { stream: true });
        let index = buffer.indexOf('\n');
        while (index !== -1) {
          const line = buffer.slice(0, index);
          buffer = buffer.slice(index + 1);
          handleLine(line);
          if (finished) break;
          index = buffer.indexOf('\n');
        }
      }
      if (!finished && buffer.trim()) handleLine(buffer);
      if (!content.trim()) throw new ApiError('empty');
      return { content: content, usage: usage, model: resolvedModel, streamed: true, finishReason: finishReason };
    } catch (err) {
      throw normalizeError(err, guard.state);
    } finally {
      guard.done();
      try { reader.cancel(); } catch (e) {}
    }
  }

  async function generateImage(params) {
    const payload = {
      prompt: params.prompt,
      model: params.model,
      width: params.width,
      height: params.height,
      seed: typeof params.seed === 'number' ? params.seed : Math.floor(Math.random() * 1000000),
      n: params.n || 1,
      response_format: params.responseFormat || 'url'
    };
    if (params.negativePrompt) payload.negative_prompt = params.negativePrompt;
    const data = await requestJson(ENDPOINTS.images, {
      method: 'POST',
      body: JSON.stringify(payload),
      signal: params.signal,
      timeout: IMAGE_TIMEOUT,
      retries: typeof params.retries === 'number' ? params.retries : 1
    });
    const entry = data && data.data && data.data[0] ? data.data[0] : null;
    let url = '';
    if (entry && typeof entry.url === 'string') url = entry.url;
    else if (entry && typeof entry.b64_json === 'string') url = 'data:image/png;base64,' + entry.b64_json;
    else if (data && typeof data.url === 'string') url = data.url;
    if (!url) throw new ApiError('bad_response', '', { raw: cleanText(JSON.stringify(data).slice(0, MAX_ERROR_TEXT)) });
    return {
      url: url,
      seed: payload.seed,
      model: payload.model,
      width: payload.width,
      height: payload.height,
      revisedPrompt: entry && entry.revised_prompt ? entry.revised_prompt : ''
    };
  }

  async function listModels() {
    try {
      const data = await requestJson(ENDPOINTS.models, {
        method: 'GET',
        auth: !!getToken(),
        timeout: MODELS_TIMEOUT,
        retries: 0
      });
      const list = data && Array.isArray(data.data) ? data.data : (Array.isArray(data) ? data : []);
      return list.map(function (item) {
        if (typeof item === 'string') return item;
        return item && item.id ? String(item.id) : '';
      }).filter(Boolean);
    } catch (e) {
      return [];
    }
  }

  function describe(err) {
    if (!err) return tr('api_network');
    if (err instanceof ApiError) {
      const base = err.message || tr('api_' + err.code);
      if (err.raw && (err.code === 'bad_request' || err.code === 'server' || err.code === 'forbidden')) return base + ' — ' + err.raw;
      return base;
    }
    return cleanText(err.message) || tr('api_network');
  }

  function isAbort(err) {
    return !!err && (err.code === 'aborted' || err.name === 'AbortError');
  }

  window.NikitaAPI = {
    endpoints: ENDPOINTS,
    ApiError: ApiError,
    getToken: getToken,
    hasToken: function () { return !!getToken(); },
    clearSession: handleUnauthorized,
    chat: chatOnce,
    chatStream: chatStream,
    generateImage: generateImage,
    listModels: listModels,
    describe: describe,
    isAbort: isAbort,
    cleanText: cleanText
  };
})();