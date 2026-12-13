const CLIENT_APP_KEY = 'pk_ew9nLzfZWHAn5WD2';
const AUTH_AUTHORIZE_URL = 'https://enter.pollinations.ai/authorize';
const AUTH_TOKEN_URL = 'https://enter.pollinations.ai/api/oauth/token';
const AUTH_TOKEN_KEY = 'nikitaai_user_token';
const AUTH_VERIFIER_KEY = 'pkce_code_verifier';
const AUTH_STATE_KEY = 'oauth_state';
const AUTH_SCOPE = 'profile usage';
const AUTH_TIMEOUT = 20000;
const AUTH_MAX_ERROR = 200;
const AUTH_STRIP_PARAMS = ['code', 'state', 'error', 'error_description', 'error_uri', 'iss', 'scope'];

const AUTH_LEX = {
  ru: {
    auth_insecure: 'Вход доступен только в защищённом контексте (HTTPS)',
    auth_timeout: 'сервер авторизации не ответил вовремя',
    auth_token_missing: 'сервер не вернул токен доступа'
  },
  en: {
    auth_insecure: 'Sign-in requires a secure context (HTTPS)',
    auth_timeout: 'authorization server timed out',
    auth_token_missing: 'authorization server returned no access token'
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
  if (storage.get(AUTH_TOKEN_KEY)) {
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
    session.set(AUTH_VERIFIER_KEY, codeVerifier);
    session.set(AUTH_STATE_KEY, state);
    const params = new URLSearchParams({
      response_type: 'code',
      client_id: CLIENT_APP_KEY,
      redirect_uri: getRedirectUri(),
      scope: AUTH_SCOPE,
      state: state,
      code_challenge: codeChallenge,
      code_challenge_method: 'S256'
    });
    window.location.assign(AUTH_AUTHORIZE_URL + '?' + params.toString());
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
      credentials: 'omit'
    });
    const payload = await response.json().catch(function () { return null; });
    if (!response.ok) {
      const detail = payload && (payload.error_description || payload.error || payload.message);
      throw new Error(authClean(detail) || String(response.status));
    }
    const token = payload && typeof payload.access_token === 'string' ? payload.access_token.trim() : '';
    if (!token) throw new Error(authT('auth_token_missing'));
    storage.set(AUTH_TOKEN_KEY, token);
    updateAuthButton();
    updateModal();
    authNotify(authT('toast_connected'));
    try { window.dispatchEvent(new CustomEvent('nikita:authorized')); } catch (e) {}
  } catch (err) {
    const timedOut = err && err.name === 'AbortError';
    storage.remove(AUTH_TOKEN_KEY);
    updateAuthButton();
    updateModal();
    authNotify(authT('toast_login_error') + (timedOut ? authT('auth_timeout') : authClean(err && err.message)), true);
  } finally {
    clearTimeout(timer);
    authBusy = false;
    updateAuthButton();
    updateModal();
  }
}

function logout() {
  storage.remove(AUTH_TOKEN_KEY);
  session.remove(AUTH_VERIFIER_KEY);
  session.remove(AUTH_STATE_KEY);
  updateAuthButton();
  updateModal();
  if (typeof closeSettings === 'function') closeSettings();
  authNotify(authT('toast_logged_out'));
  try { window.dispatchEvent(new CustomEvent('nikita:logout')); } catch (e) {}
}

function updateAuthButton() {
  const token = storage.get(AUTH_TOKEN_KEY);
  const authBtn = document.getElementById('auth-btn');
  const authTextSpan = document.getElementById('auth-text');
  if (authBtn) {
    authBtn.disabled = !!token || authBusy;
    authBtn.title = token ? authT('auth_status_connected') : authT('modal_login');
    authBtn.setAttribute('aria-label', token ? authT('auth_connected') : authT('auth_connect'));
  }
  if (authTextSpan) {
    authTextSpan.textContent = authBusy ? authT('toast_connecting') : (token ? authT('auth_connected') : authT('auth_connect'));
  }
}

function updateModal() {
  const token = storage.get(AUTH_TOKEN_KEY);
  const authStatus = document.getElementById('auth-status-text');
  const modalAuthBtn = document.getElementById('modal-auth-btn');
  const modalLogoutBtn = document.getElementById('modal-logout-btn');
  if (authStatus) {
    authStatus.textContent = token ? authT('auth_status_connected') : authT('auth_status_disconnected');
    authStatus.style.color = token ? 'var(--success)' : '';
  }
  if (modalAuthBtn) {
    modalAuthBtn.style.display = token ? 'none' : 'inline-flex';
    modalAuthBtn.disabled = authBusy;
  }
  if (modalLogoutBtn) modalLogoutBtn.style.display = token ? 'inline-flex' : 'none';
}

function initAuth() {
  updateAuthButton();
  updateModal();
  handleOAuthCallback();
}

window.addEventListener('nikita:unauthorized', function () {
  updateAuthButton();
  updateModal();
});

window.addEventListener('storage', function (e) {
  if (e.key !== AUTH_TOKEN_KEY) return;
  updateAuthButton();
  updateModal();
});

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initAuth, { once: true });
else initAuth();