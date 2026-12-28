(function () {
  'use strict';

  if (window.NikitaAPI) return;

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
  const MAX_STREAM_BUFFER = 2097152;
  const MAX_IMAGE_PROMPT = 32000;
  const MODEL_CATEGORIES = ['text', 'image', 'audio', 'video', '3d', 'embedding', 'realtime', 'decision'];

  const LEX = {
    ru: {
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
      api_bad_messages: 'Нет сообщений для отправки модели'
    },
    en: {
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
      api_bad_messages: 'No messages to send to the model'
    }
  };

  const fallbackStore = {
    get(key) { try { return sessionStorage.getItem(key); } catch (e) { return null; } },
    remove(key) { try { sessionStorage.removeItem(key); } catch (e) {} }
  };
  const store = typeof session !== 'undefined' && session ? session : fallbackStore;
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
    if (typeof toast === 'function') { toast(isError ? 'error' : 'info', message); return; }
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
      this.serverCode = details && details.serverCode ? details.serverCode : '';
      this.fixUrl = details && details.fixUrl ? details.fixUrl : '';
    }
  }

  function getToken() {
    const value = store.get(TOKEN_KEY);
    return typeof value === 'string' && value.trim() ? value.trim() : null;
  }

  function parseErrorPayload(text) {
    try {
      const parsed = JSON.parse(text);
      if (parsed && typeof parsed === 'object') {
        const err = parsed.error && typeof parsed.error === 'object' ? parsed.error : null;
        return {
          code: err && err.code ? String(err.code) : '',
          message: (err && (err.message || err.code || err.type)) || parsed.message || parsed.detail || '',
          fixUrl: err && typeof err.fixUrl === 'string' ? err.fixUrl : ''
        };
      }
    } catch (e) {}
    return null;
  }

  function cleanText(value) {
    if (value === null || value === undefined) return '';
    let text = String(value);
    const payload = parseErrorPayload(text);
    if (payload && payload.message) text = String(payload.message);
    text = text.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
    return text.length > MAX_ERROR_TEXT ? text.slice(0, MAX_ERROR_TEXT) + '…' : text;
  }

  function codeForStatus(status, serverCode) {
    const sc = String(serverCode || '').toLowerCase();
    if (sc === 'context_length_exceeded') return 'context_length';
    if (sc === 'output_token_limit_exceeded') return 'output_limit';
    if (sc === 'content_blocked' || sc === 'content_policy_violation') return 'content_policy';
    if (sc === 'payment_required' || sc === 'insufficient_balance' || sc === 'key_budget_exhausted' || sc === 'quest_pollen_only' || sc === 'quest_pollen_restricted') return 'payment';
    if (status === 401) return 'unauthorized';
    if (status === 402) return 'payment';
    if (status === 403) return 'forbidden';
    if (status === 408) return 'timeout';
    if (status === 413) return 'payload_too_large';
    if (status === 422) return 'content_policy';
    if (status === 429) return 'rate_limit';
    if (status >= 500) return 'server';
    return 'bad_request';
  }

  function errorFromPayload(error) {
    const obj = error && typeof error === 'object' ? error : { message: String(error) };
    const serverCode = obj.code ? String(obj.code) : '';
    return new ApiError(serverCode ? codeForStatus(400, serverCode) : 'server', '', {
      raw: cleanText(obj.message || obj.code || ''),
      serverCode: serverCode,
      fixUrl: typeof obj.fixUrl === 'string' ? obj.fixUrl : ''
    });
  }

  function parseRetryAfter(header) {
    if (!header) return 0;
    const seconds = Number(header);
    if (isFinite(seconds) && seconds >= 0) return Math.round(seconds * 1000);
    const date = Date.parse(header);
    if (!isNaN(date)) return Math.max(0, date - Date.now());
    return 0;
  }

  function backoff(attempt, retryAfter) {
    if (retryAfter) return retryAfter;
    const base = Math.min(1000 * Math.pow(2, attempt - 1), MAX_RETRY_DELAY);
    return Math.round(base * (0.7 + Math.random() * 0.6));
  }

  function clearSession() {
    const had = !!getToken();
    store.remove(TOKEN_KEY);
    if (!had) return false;
    if (typeof updateAuthButton === 'function') updateAuthButton();
    if (typeof updateModal === 'function') updateModal();
    try { window.dispatchEvent(new CustomEvent('nikita:unauthorized')); } catch (e) {}
    return true;
  }

  function handleUnauthorized() {
    const had = clearSession();
    const now = Date.now();
    if (now - lastAuthNotice < AUTH_THROTTLE) return;
    lastAuthNotice = now;
    notify(tr(had ? 'api_unauthorized' : 'api_auth_required'), true);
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
    const retries = typeof opts.retries === 'number' ? Math.max(0, opts.retries) : MAX_RETRIES;
    const retryOnNetwork = opts.retryOnNetwork !== false;
    const needAuth = opts.auth !== false;
    let attempt = 0;
    let lastError = null;

    while (attempt <= retries) {
      if (opts.signal && opts.signal.aborted) throw new ApiError('aborted');
      if (typeof navigator !== 'undefined' && navigator.onLine === false) throw new ApiError('offline');
      const token = needAuth ? getToken() : null;
      if (needAuth && !token) {
        handleUnauthorized();
        throw new ApiError('unauthorized', tr('api_auth_required'));
      }
      const guard = createGuard(opts.signal, timeout);
      let response = null;
      try {
        const headers = Object.assign({}, opts.headers || {});
        const keys = Object.keys(headers).map(function (key) { return key.toLowerCase(); });
        if (token) headers.Authorization = 'Bearer ' + token;
        if (opts.body !== undefined && keys.indexOf('content-type') === -1) headers['Content-Type'] = 'application/json';
        if (keys.indexOf('accept') === -1) headers.Accept = opts.accept || 'application/json';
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
        if (!retryOnNetwork || attempt > retries) throw lastError;
        await delay(backoff(attempt, 0), opts.signal);
        continue;
      }

      if (!response.ok) {
        let raw = '';
        try {
          raw = await response.text();
        } catch (e) {
          raw = '';
          try { if (response.body) response.body.cancel().catch(function () {}); } catch (e2) {}
        }
        guard.done();
        const payload = parseErrorPayload(raw);
        const serverCode = payload ? payload.code : '';
        const code = codeForStatus(response.status, serverCode);
        const retryAfter = parseRetryAfter(response.headers.get('Retry-After'));
        const apiError = new ApiError(code, '', {
          status: response.status,
          retryAfter: retryAfter,
          raw: cleanText(raw),
          serverCode: serverCode,
          fixUrl: payload ? payload.fixUrl : ''
        });
        if (code === 'unauthorized') {
          handleUnauthorized();
          throw apiError;
        }
        const retriable = code === 'rate_limit' || code === 'server' || code === 'timeout';
        attempt++;
        if (!retriable || attempt > retries || retryAfter > MAX_RETRY_DELAY) throw apiError;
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

  function contentFromMessage(message) {
    if (!message || typeof message !== 'object') return '';
    const value = message.content;
    if (typeof value === 'string') return value;
    if (Array.isArray(value)) {
      return value.map(function (part) {
        if (typeof part === 'string') return part;
        return part && typeof part.text === 'string' ? part.text : '';
      }).join('');
    }
    if (typeof message.refusal === 'string' && message.refusal) return message.refusal;
    return '';
  }

  function extractContent(data) {
    if (!data || typeof data !== 'object') return '';
    const choice = data.choices && data.choices[0];
    const message = choice ? (choice.message || choice.delta) : null;
    if (message) return contentFromMessage(message);
    return typeof data.content === 'string' ? data.content : '';
  }

  function buildChatPayload(params, stream) {
    if (!params || !Array.isArray(params.messages) || !params.messages.length) throw new ApiError('bad_messages');
    const payload = {
      model: params.model,
      messages: params.messages,
      stream: stream
    };
    if (typeof params.temperature === 'number') payload.temperature = params.temperature;
    if (typeof params.topP === 'number') payload.top_p = params.topP;
    if (params.maxTokens) payload.max_tokens = params.maxTokens;
    if (typeof params.seed === 'number' && isFinite(params.seed)) payload.seed = Math.floor(params.seed);
    if (typeof params.reasoningEffort === 'string' && params.reasoningEffort) payload.reasoning_effort = params.reasoningEffort;
    if (Array.isArray(params.stop) && params.stop.length) payload.stop = params.stop.slice(0, 4);
    else if (typeof params.stop === 'string' && params.stop) payload.stop = params.stop;
    if (params.responseFormat && typeof params.responseFormat === 'object') payload.response_format = params.responseFormat;
    if (params.safe !== undefined && params.safe !== null && params.safe !== false) payload.safe = params.safe;
    return payload;
  }

  async function chatOnce(params) {
    const payload = buildChatPayload(params, false);
    const data = await requestJson(ENDPOINTS.chat, {
      method: 'POST',
      body: JSON.stringify(payload),
      signal: params.signal,
      timeout: params.timeout || REQUEST_TIMEOUT,
      retries: params.retries
    });
    if (data && data.error) throw errorFromPayload(data.error);
    const content = extractContent(data);
    if (!content.trim()) throw new ApiError('empty');
    const choice = data.choices && data.choices[0];
    return {
      content: content,
      usage: data.usage || null,
      model: data.model || payload.model,
      streamed: false,
      finishReason: choice && choice.finish_reason ? choice.finish_reason : ''
    };
  }

  async function chatStream(params) {
    const payload = buildChatPayload(params, true);
    const handle = await request(ENDPOINTS.chat, {
      method: 'POST',
      body: JSON.stringify(payload),
      signal: params.signal,
      timeout: params.timeout || STREAM_IDLE_TIMEOUT,
      retries: params.retries,
      retryOnNetwork: false,
      accept: 'text/event-stream'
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
        if (data && data.error) throw errorFromPayload(data.error);
        const content = extractContent(data);
        if (!content.trim()) throw new ApiError('empty');
        if (typeof params.onDelta === 'function') params.onDelta(content, content);
        const choice = data.choices && data.choices[0];
        return {
          content: content,
          usage: data.usage || null,
          model: data.model || payload.model,
          streamed: false,
          finishReason: choice && choice.finish_reason ? choice.finish_reason : ''
        };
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
      if (parsed.error) throw errorFromPayload(parsed.error);
      if (parsed.model) resolvedModel = parsed.model;
      if (parsed.usage) usage = parsed.usage;
      const choice = parsed.choices && parsed.choices[0];
      if (!choice) return;
      if (choice.finish_reason) finishReason = choice.finish_reason;
      const delta = choice.delta || choice.message || {};
      if (typeof params.onReasoning === 'function') {
        const reasoning = typeof delta.reasoning_content === 'string' ? delta.reasoning_content : (typeof delta.reasoning === 'string' ? delta.reasoning : '');
        if (reasoning) params.onReasoning(reasoning);
      }
      const piece = contentFromMessage(delta);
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
        if (buffer.length > MAX_STREAM_BUFFER) throw new ApiError('bad_response');
        let index = buffer.indexOf('\n');
        while (index !== -1) {
          const line = buffer.slice(0, index);
          buffer = buffer.slice(index + 1);
          handleLine(line);
          if (finished) break;
          index = buffer.indexOf('\n');
        }
      }
      if (!finished) {
        buffer += decoder.decode();
        if (buffer.trim()) handleLine(buffer);
      }
      if (!content.trim()) throw new ApiError('empty');
      return { content: content, usage: usage, model: resolvedModel, streamed: true, finishReason: finishReason };
    } catch (err) {
      throw normalizeError(err, guard.state);
    } finally {
      guard.done();
      try { reader.cancel().catch(function () {}); } catch (e) {}
    }
  }

  async function generateImage(params) {
    const prompt = String(params && params.prompt ? params.prompt : '').trim();
    if (!prompt) throw new ApiError('bad_request');
    const negative = String(params.negativePrompt || '').trim();
    const fullPrompt = negative ? prompt + '\n\nAvoid in the image: ' + negative + '.' : prompt;
    if (fullPrompt.length > MAX_IMAGE_PROMPT) throw new ApiError('prompt_too_long');
    const width = Math.round(Number(params.width));
    const height = Math.round(Number(params.height));
    const hasSize = isFinite(width) && isFinite(height) && width > 0 && height > 0;
    const seed = typeof params.seed === 'number' && isFinite(params.seed) ? Math.floor(params.seed) : Math.floor(Math.random() * 1000000);
    const payload = {
      prompt: fullPrompt,
      model: params.model,
      n: 1,
      seed: seed,
      response_format: params.responseFormat === 'b64_json' ? 'b64_json' : 'url'
    };
    if (hasSize) payload.size = width + 'x' + height;
    if (params.quality) payload.quality = params.quality;
    if (params.outputFormat) payload.output_format = params.outputFormat;
    if (params.aspectRatio) payload.aspect_ratio = params.aspectRatio;
    if (params.resolution) payload.resolution = params.resolution;
    if (params.image) payload.image = params.image;
    if (Array.isArray(params.referenceImages) && params.referenceImages.length) payload.reference_images = params.referenceImages;
    if (params.safe !== undefined && params.safe !== null && params.safe !== false) payload.safe = params.safe;

    const handle = await request(ENDPOINTS.images, {
      method: 'POST',
      body: JSON.stringify(payload),
      signal: params.signal,
      timeout: params.timeout || IMAGE_TIMEOUT,
      retries: typeof params.retries === 'number' ? params.retries : 1
    });
    let data = null;
    let actualWidth = hasSize ? width : 0;
    let actualHeight = hasSize ? height : 0;
    try {
      const dimensions = handle.response.headers.get('X-Image-Dimensions') || '';
      const match = dimensions.match(/(\d+)\s*[x×]\s*(\d+)/i);
      if (match) {
        actualWidth = Number(match[1]);
        actualHeight = Number(match[2]);
      }
      const text = await handle.response.text();
      try {
        data = JSON.parse(text);
      } catch (e) {
        throw new ApiError('bad_response', '', { raw: cleanText(text) });
      }
    } catch (err) {
      throw normalizeError(err, handle.guard.state);
    } finally {
      handle.guard.done();
    }
    if (data && data.error) throw errorFromPayload(data.error);
    const entry = data && Array.isArray(data.data) && data.data[0] ? data.data[0] : null;
    const mediaType = entry && typeof entry.media_type === 'string' && entry.media_type ? entry.media_type : 'image/png';
    let url = '';
    if (entry && typeof entry.url === 'string' && entry.url) url = entry.url;
    else if (entry && typeof entry.b64_json === 'string' && entry.b64_json) url = 'data:' + mediaType + ';base64,' + entry.b64_json;
    else if (data && typeof data.url === 'string' && data.url) url = data.url;
    if (!url) throw new ApiError('bad_response', '', { raw: cleanText(JSON.stringify(data).slice(0, MAX_ERROR_TEXT)) });
    return {
      url: url,
      seed: seed,
      model: payload.model,
      width: actualWidth,
      height: actualHeight,
      revisedPrompt: entry && entry.revised_prompt ? entry.revised_prompt : '',
      mediaType: mediaType,
      usage: data && data.usage ? data.usage : null
    };
  }

  function normalizeModelEntry(item) {
    if (typeof item === 'string') return item ? { id: item, aliases: [], category: '', title: item } : null;
    if (!item || typeof item !== 'object') return null;
    const id = item.id ? String(item.id) : (item.name ? String(item.name) : '');
    if (!id) return null;
    return {
      id: id,
      aliases: Array.isArray(item.aliases) ? item.aliases.map(String).filter(Boolean) : [],
      category: item.category ? String(item.category) : '',
      title: item.title ? String(item.title) : id,
      description: item.description ? String(item.description) : '',
      publisher: item.publisher ? String(item.publisher) : (item.owned_by ? String(item.owned_by) : ''),
      community: !!item.community,
      paidOnly: !!item.paid_only,
      capabilities: Array.isArray(item.capabilities) ? item.capabilities.map(String) : [],
      inputModalities: Array.isArray(item.input_modalities) ? item.input_modalities.map(String) : [],
      outputModalities: Array.isArray(item.output_modalities) ? item.output_modalities.map(String) : [],
      contextLength: typeof item.context_length === 'number' ? item.context_length : 0,
      supportsStreaming: item.supports_streaming !== false,
      sizes: Array.isArray(item.sizes) ? item.sizes.map(String) : [],
      aspectRatios: Array.isArray(item.aspect_ratios) ? item.aspect_ratios.map(String) : [],
      health: item.health && item.health.status ? String(item.health.status) : ''
    };
  }

  async function listModelsDetailed(category) {
    try {
      let url = ENDPOINTS.models;
      if (category && MODEL_CATEGORIES.indexOf(category) !== -1) url += '?category=' + encodeURIComponent(category);
      const data = await requestJson(url, {
        method: 'GET',
        auth: !!getToken(),
        timeout: MODELS_TIMEOUT,
        retries: 0
      });
      const list = data && Array.isArray(data.data) ? data.data : (Array.isArray(data) ? data : []);
      return list.map(normalizeModelEntry).filter(Boolean);
    } catch (e) {
      return [];
    }
  }

  async function listModels(category) {
    const entries = await listModelsDetailed(category);
    const seen = {};
    const ids = [];
    entries.forEach(function (entry) {
      if (seen[entry.id]) return;
      seen[entry.id] = true;
      ids.push(entry.id);
    });
    return ids;
  }

  function describe(err) {
    if (!err) return tr('api_network');
    if (err instanceof ApiError || err.name === 'ApiError') {
      const base = err.message || tr('api_' + err.code);
      const detailed = ['bad_request', 'server', 'forbidden', 'payment', 'content_policy', 'context_length', 'output_limit', 'payload_too_large'];
      if (err.raw && detailed.indexOf(err.code) !== -1) return base + ' — ' + err.raw;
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
    clearSession: clearSession,
    chat: chatOnce,
    chatStream: chatStream,
    generateImage: generateImage,
    listModels: listModels,
    listModelsDetailed: listModelsDetailed,
    describe: describe,
    isAbort: isAbort,
    cleanText: cleanText
  };
})();
