const CLIENT_APP_KEY = 'pk_ew9nLzfZWHAn5WD2';
const AUTH_AUTHORIZE_URL = 'https://enter.pollinations.ai/authorize';
const AUTH_TOKEN_URL = 'https://enter.pollinations.ai/api/oauth/token';
const AUTH_TOKEN_KEY = 'nikitaai_user_token';
const AUTH_EXPIRES_KEY = 'nikitaai_user_token_expires';
const AUTH_VERIFIER_KEY = 'pkce_code_verifier';
const AUTH_STATE_KEY = 'oauth_state';
const AUTH_SCOPE = 'profile usage';
const AUTH_MODELS = 'text,image';
const AUTH_TIMEOUT = 20000;
const AUTH_MAX_ERROR = 200;
const AUTH_STRIP_PARAMS = ['code', 'state', 'error', 'error_description', 'error_uri', 'iss', 'scope'];

const AUTH_LEX = {
  ru: {
    auth_insecure: 'Вход доступен только в защищённом контексте (HTTPS)',
    auth_timeout: 'сервер авторизации не ответил вовремя',
    auth_token_missing: 'сервер не вернул токен доступа',
    auth_offline: 'нет подключения к интернету',
    auth_network: 'не удалось связаться с сервером авторизации',
    auth_server: 'сервер авторизации временно недоступен',
    auth_rate_limit: 'слишком много попыток — подождите немного',
    auth_failed: 'сервер отклонил запрос авторизации',
    auth_storage: 'хранилище браузера недоступно',
    auth_expired: 'Сессия истекла — подключите аккаунт заново'
  },
  en: {
    auth_insecure: 'Sign-in requires a secure context (HTTPS)',
    auth_timeout: 'authorization server timed out',
    auth_token_missing: 'authorization server returned no access token',
    auth_offline: 'no internet connection',
    auth_network: 'could not reach the authorization server',
    auth_server: 'authorization server is temporarily unavailable',
    auth_rate_limit: 'too many attempts — please wait a moment',
    auth_failed: 'the server rejected the authorization request',
    auth_storage: 'browser storage is unavailable',
    auth_expired: 'Session expired — please reconnect your account'
  }
};

let authBusy = false;
let authCallbackHandled = false;

function authLang() {
  return typeof currentLang !== 'undefined' && currentLang === 'en' ? 'en' : 'ru';
}

function authT(key) {
  const l = authLang();
  if (typeof translations !== 'undefined' && translations[l] && translations[l][key]) return translations[l][key];
  return AUTH_LEX[l][key] || key;
}

function authNotify(message, isError) {
  if (typeof toast === 'function') { toast(isError ? 'error' : 'info', message); return; }
  if (typeof showToast === 'function') showToast(message, !!isError);
}

function authClean(value) {
  if (value === null || value === undefined) return '';
  let text = String(value);
  try {
    const parsed = JSON.parse(text);
    if (parsed && typeof parsed === 'object') {
      const extracted = (parsed.error && (parsed.error.message || parsed.error.code)) || parsed.error_description || parsed.message || parsed.detail;
      if (extracted) text = String(extracted);
    }
  } catch (e) {}
  text = text.replace(/<[^>]*>/g, ' ').replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim();
  return text.length > AUTH_MAX_ERROR ? text.slice(0, AUTH_MAX_ERROR) + '…' : text;
}

function authCryptoReady() {
  return typeof crypto !== 'undefined' &&
    typeof crypto.getRandomValues === 'function' &&
    typeof crypto.subtle !== 'undefined' &&
    !!crypto.subtle &&
    typeof TextEncoder === 'function' &&
    typeof btoa === 'function';
}

function getAuthToken() {
  const token = session.get(AUTH_TOKEN_KEY);
  return typeof token === 'string' && token.trim() ? token.trim() : null;
}

function getAuthExpiry() {
  const value = Number(session.get(AUTH_EXPIRES_KEY));
  return isFinite(value) && value > 0 ? value : 0;
}

function authState() {
  const token = getAuthToken();
  if (!token) return null;
  const expires = getAuthExpiry();
  if (expires && Date.now() >= expires) {
    clearAuthToken();
    return null;
  }
  return token;
}

function storeAuthToken(token, expiresIn) {
  if (!session.set(AUTH_TOKEN_KEY, token)) return false;
  const seconds = Number(expiresIn);
  if (isFinite(seconds) && seconds > 0) session.set(AUTH_EXPIRES_KEY, String(Date.now() + seconds * 1000));
  else session.remove(AUTH_EXPIRES_KEY);
  return true;
}

function clearAuthToken() {
  session.remove(AUTH_TOKEN_KEY);
  session.remove(AUTH_EXPIRES_KEY);
  storage.remove(AUTH_TOKEN_KEY);
  storage.remove(AUTH_EXPIRES_KEY);
}

function migrateLegacyToken() {
  const legacy = storage.get(AUTH_TOKEN_KEY);
  if (!legacy) return;
  const legacyExpires = Number(storage.get(AUTH_EXPIRES_KEY)) || 0;
  storage.remove(AUTH_TOKEN_KEY);
  storage.remove(AUTH_EXPIRES_KEY);
  if (legacyExpires && Date.now() >= legacyExpires) return;
  if (getAuthToken()) return;
  session.set(AUTH_TOKEN_KEY, legacy);
  if (legacyExpires) session.set(AUTH_EXPIRES_KEY, String(legacyExpires));
}

function authStripParams() {
  try {
    const url = new URL(window.location.href);
    AUTH_STRIP_PARAMS.forEach(function (key) { url.searchParams.delete(key); });
    const query = url.searchParams.toString();
    window.history.replaceState({}, document.title, url.pathname + (query ? '?' + query : '') + url.hash);
  } catch (e) {
    try { window.history.replaceState({}, document.title, window.location.pathname); } catch (e2) {}
  }
}

function getRedirectUri() {
  let path = window.location.pathname;
  if (path.endsWith('/index.html')) path = path.slice(0, -10);
  if (!path.endsWith('/')) path += '/';
  return window.location.origin + path;
}

function generateRandomString(length) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~';
  const limit = 256 - (256 % chars.length);
  let result = '';
  while (result.length < length) {
    const batch = new Uint8Array((length - result.length) * 2);
    crypto.getRandomValues(batch);
    for (let i = 0; i < batch.length && result.length < length; i++) {
      if (batch[i] < limit) result += chars[batch[i] % chars.length];
    }
  }
  return result;
}

async function generateCodeChallenge(verifier) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier));
  const bytes = new Uint8Array(digest);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

async function loginWithPollinations() {
  if (authBusy) return;
  if (authState()) {
    if (typeof openSettings === 'function') openSettings();
    return;
  }
  if (!authCryptoReady()) {
    authNotify(authT('auth_insecure'), true);
    return;
  }
  authBusy = true;
  updateAuthButton();
  updateModal();
  try {
    const codeVerifier = generateRandomString(64);
    const state = generateRandomString(24);
    const codeChallenge = await generateCodeChallenge(codeVerifier);
    if (!session.set(AUTH_VERIFIER_KEY, codeVerifier) || !session.set(AUTH_STATE_KEY, state)) {
      throw new Error(authT('auth_storage'));
    }
    const params = new URLSearchParams({
      response_type: 'code',
      client_id: CLIENT_APP_KEY,
      redirect_uri: getRedirectUri(),
      scope: AUTH_SCOPE,
      models: AUTH_MODELS,
      state: state,
      code_challenge: codeChallenge,
      code_challenge_method: 'S256'
    });
    window.location.assign(AUTH_AUTHORIZE_URL + '?' + params.toString());
    authBusy = false;
    updateAuthButton();
    updateModal();
  } catch (err) {
    session.remove(AUTH_VERIFIER_KEY);
    session.remove(AUTH_STATE_KEY);
    authBusy = false;
    updateAuthButton();
    updateModal();
    authNotify(authT('toast_login_error') + authClean(err && err.message), true);
  }
}

async function handleOAuthCallback() {
  if (authCallbackHandled) return;
  const params = new URLSearchParams(window.location.search);
  const code = params.get('code');
  const oauthError = params.get('error');
  if (!code && !oauthError) return;
  authCallbackHandled = true;

  const savedVerifier = session.get(AUTH_VERIFIER_KEY);
  const savedState = session.get(AUTH_STATE_KEY);
  session.remove(AUTH_VERIFIER_KEY);
  session.remove(AUTH_STATE_KEY);
  authStripParams();

  if (oauthError) {
    const description = params.get('error_description');
    authNotify(authT('toast_login_error') + authClean(description || oauthError), true);
    return;
  }

  const state = params.get('state');
  if (!savedVerifier || !savedState || !state || state !== savedState) {
    authNotify(authT('toast_security_error'), true);
    return;
  }

  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    authNotify(authT('toast_login_error') + authT('auth_offline'), true);
    return;
  }

  authBusy = true;
  updateAuthButton();
  updateModal();
  authNotify(authT('toast_connecting'));

  const controller = new AbortController();
  const timer = setTimeout(function () { controller.abort(); }, AUTH_TIMEOUT);
  try {
    const response = await fetch(AUTH_TOKEN_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'Accept': 'application/json' },
      body: new URLSearchParams({
        grant_type: 'authorization_code',
        code: code,
        client_id: CLIENT_APP_KEY,
        redirect_uri: getRedirectUri(),
        code_verifier: savedVerifier
      }),
      signal: controller.signal,
      mode: 'cors',
      credentials: 'omit',
      cache: 'no-store'
    });
    const payload = await response.json().catch(function () { return null; });
    if (!response.ok) {
      const detail = payload && (payload.error_description || payload.error || payload.message);
      if (detail) throw new Error(authClean(detail));
      if (response.status === 429) throw new Error(authT('auth_rate_limit'));
      if (response.status >= 500) throw new Error(authT('auth_server'));
      throw new Error(authT('auth_failed'));
    }
    const token = payload && typeof payload.access_token === 'string' ? payload.access_token.trim() : '';
    if (!token) throw new Error(authT('auth_token_missing'));
    if (!storeAuthToken(token, payload.expires_in)) throw new Error(authT('auth_storage'));
    authNotify(authT('toast_connected'));
    try { window.dispatchEvent(new CustomEvent('nikita:authorized')); } catch (e) {}
  } catch (err) {
    clearAuthToken();
    const message = err && err.name === 'AbortError' ? authT('auth_timeout')
      : (err instanceof TypeError ? authT('auth_network') : authClean(err && err.message));
    authNotify(authT('toast_login_error') + (message || authT('auth_network')), true);
  } finally {
    clearTimeout(timer);
    authBusy = false;
    updateAuthButton();
    updateModal();
  }
}

function logout() {
  clearAuthToken();
  session.remove(AUTH_VERIFIER_KEY);
  session.remove(AUTH_STATE_KEY);
  updateAuthButton();
  updateModal();
  if (typeof closeSettings === 'function') closeSettings();
  authNotify(authT('toast_logged_out'));
  try { window.dispatchEvent(new CustomEvent('nikita:logout')); } catch (e) {}
}

function updateAuthButton() {
  const connected = !!authState();
  const authBtn = document.getElementById('auth-btn');
  const authTextSpan = document.getElementById('auth-text');
  if (authBtn) {
    authBtn.setAttribute('aria-busy', authBusy ? 'true' : 'false');
    authBtn.disabled = connected || authBusy;
    authBtn.title = connected ? authT('auth_status_connected') : authT('modal_login');
    authBtn.setAttribute('aria-label', connected ? authT('auth_connected') : authT('auth_connect'));
  }
  if (authTextSpan) {
    authTextSpan.textContent = authBusy ? authT('toast_connecting') : (connected ? authT('auth_connected') : authT('auth_connect'));
  }
}

function updateModal() {
  const connected = !!authState();
  const authStatus = document.getElementById('auth-status-text');
  const modalAuthBtn = document.getElementById('modal-auth-btn');
  const modalLogoutBtn = document.getElementById('modal-logout-btn');
  if (authStatus) {
    authStatus.textContent = connected ? authT('auth_status_connected') : authT('auth_status_disconnected');
    authStatus.style.color = connected ? 'var(--success)' : '';
  }
  if (modalAuthBtn) {
    modalAuthBtn.setAttribute('aria-busy', authBusy ? 'true' : 'false');
    modalAuthBtn.style.display = connected ? 'none' : 'inline-flex';
    modalAuthBtn.disabled = authBusy;
  }
  if (modalLogoutBtn) modalLogoutBtn.style.display = connected ? 'inline-flex' : 'none';
}

function initAuth() {
  migrateLegacyToken();
  const hadToken = !!getAuthToken();
  const token = authState();
  if (hadToken && !token) authNotify(authT('auth_expired'), true);
  updateAuthButton();
  updateModal();
  handleOAuthCallback().catch(function () {});
}

window.addEventListener('nikita:unauthorized', function () {
  updateAuthButton();
  updateModal();
});

window.addEventListener('storage', function (e) {
  if (e.key !== null && e.key !== AUTH_TOKEN_KEY && e.key !== AUTH_EXPIRES_KEY) return;
  updateAuthButton();
  updateModal();
});

window.addEventListener('pageshow', function (event) {
  if (!event.persisted) return;
  authBusy = false;
  updateAuthButton();
  updateModal();
});

document.addEventListener('visibilitychange', function () {
  if (document.visibilityState !== 'visible') return;
  updateAuthButton();
  updateModal();
});

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initAuth, { once: true });
else initAuth();
