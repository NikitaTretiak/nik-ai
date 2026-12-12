const CLIENT_APP_KEY = 'pk_ew9nLzfZWHAn5WD2';

function getRedirectUri() {
    let path = window.location.pathname;
    if (path.endsWith('/index.html')) path = path.slice(0, -10);
    if (!path.endsWith('/')) path += '/';
    return window.location.origin + path;
}

function generateRandomString(length) {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~';
    let result = '';
    const randomValues = new Uint8Array(length);
    crypto.getRandomValues(randomValues);
    for (let i = 0; i < length; i++) {
        result += chars[randomValues[i] % chars.length];
    }
    return result;
}

async function generateCodeChallenge(verifier) {
    const encoder = new TextEncoder();
    const data = encoder.encode(verifier);
    const digest = await crypto.subtle.digest('SHA-256', data);
    return btoa(String.fromCharCode(...new Uint8Array(digest)))
        .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

async function loginWithPollinations() {
    if (storage.get('nikitaai_user_token')) return;

    const codeVerifier = generateRandomString(64);
    session.set('pkce_code_verifier', codeVerifier);
    const codeChallenge = await generateCodeChallenge(codeVerifier);
    const state = generateRandomString(16);
    session.set('oauth_state', state);
    const redirectUri = getRedirectUri();
    const authUrl = `https://enter.pollinations.ai/authorize?response_type=code&client_id=${CLIENT_APP_KEY}&redirect_uri=${encodeURIComponent(redirectUri)}&scope=profile%20usage&state=${state}&code_challenge=${codeChallenge}&code_challenge_method=S256`;

    window.location.assign(authUrl);
}

async function handleOAuthCallback() {
    const params = new URLSearchParams(window.location.search);
    const code = params.get('code');
    const oauthError = params.get('error');
    if (!code && !oauthError) return;

    const cleanUrl = window.location.pathname;

    if (oauthError) {
        showToast(`${t('toast_login_error')}${oauthError}`, true);
        session.remove('pkce_code_verifier');
        session.remove('oauth_state');
        window.history.replaceState({}, document.title, cleanUrl);
        return;
    }

    const savedVerifier = session.get('pkce_code_verifier');
    const savedState = session.get('oauth_state');
    const state = params.get('state');

    if (!savedVerifier || !savedState || state !== savedState) {
        showToast(t('toast_security_error'), true);
        window.history.replaceState({}, document.title, cleanUrl);
        session.remove('pkce_code_verifier');
        session.remove('oauth_state');
        return;
    }

    const redirectUri = getRedirectUri();
    try {
        showToast(t('toast_connecting'));
        const res = await fetch('https://enter.pollinations.ai/api/oauth/token', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: new URLSearchParams({
                grant_type: 'authorization_code',
                code: code,
                client_id: CLIENT_APP_KEY,
                redirect_uri: redirectUri,
                code_verifier: savedVerifier
            })
        });
        if (!res.ok) {
            const errData = await res.json().catch(() => ({}));
            throw new Error(errData.error_description || errData.error || t('toast_auth_error'));
        }
        const data = await res.json();
        if (data.access_token) {
            storage.set('nikitaai_user_token', data.access_token);
            session.remove('pkce_code_verifier');
            session.remove('oauth_state');
            window.history.replaceState({}, document.title, cleanUrl);
            showToast(t('toast_connected'));
            updateAuthButton();
            updateModal();
        }
    } catch (err) {
        console.error('OAuth Error:', err);
        showToast(`${t('toast_login_error')}${err.message}`, true);
        session.remove('pkce_code_verifier');
        session.remove('oauth_state');
    }
}

function logout() {
    storage.remove('nikitaai_user_token');
    updateAuthButton();
    updateModal();
    closeSettings();
    showToast(t('toast_logged_out'));
}

function updateAuthButton() {
    const token = storage.get('nikitaai_user_token');
    const authBtn = document.getElementById('auth-btn');
    const authTextSpan = document.getElementById('auth-text');
    if (!authBtn || !authTextSpan) return;

    if (token) {
        authBtn.disabled = true;
        authTextSpan.textContent = t('auth_connected');
    } else {
        authBtn.disabled = false;
        authTextSpan.textContent = t('auth_connect');
    }
}

function updateModal() {
    const token = storage.get('nikitaai_user_token');
    const authStatus = document.getElementById('auth-status-text');
    const modalAuthBtn = document.getElementById('modal-auth-btn');
    const modalLogoutBtn = document.getElementById('modal-logout-btn');
    if (!authStatus || !modalAuthBtn || !modalLogoutBtn) return;

    if (token) {
        authStatus.textContent = t('auth_status_connected');
        modalAuthBtn.style.display = 'none';
        modalLogoutBtn.style.display = 'inline-flex';
    } else {
        authStatus.textContent = t('auth_status_disconnected');
        modalAuthBtn.style.display = 'inline-flex';
        modalLogoutBtn.style.display = 'none';
    }
}