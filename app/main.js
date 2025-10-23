import { initRouter } from './router.js';
import { i18n, setLanguageFromStorage } from './i18n.js';
import { getCurrentUser, onAuthStateChanged, initAuth } from './auth.js';

const app = document.getElementById('app');

function renderShell() {
  app.innerHTML = `
    <header class="header">
      <div class="header-inner">
        <div class="brand">
          <div class="brand-badge">🏆</div>
          <div class="brand-name">${i18n.t('appName')}</div>
        </div>
        <div style="display:flex; gap:8px;">
          <button id="langToggle" class="lang-toggle" aria-label="language">
            العربية
          </button>
          <button id="authBtn" class="auth-btn"></button>
        </div>
      </div>
    </header>
    <main class="content" id="view"></main>
    <nav class="bottom-nav">
      <div class="bottom-nav-inner">
        <button class="tab" data-route="/" id="tab-home">${i18n.t('tabs.home')}</button>
        <button class="tab" data-route="/leaderboard" id="tab-leaderboard">${i18n.t('tabs.leaderboard')}</button>
        <button class="tab" data-route="/profile" id="tab-profile">${i18n.t('tabs.profile')}</button>
      </div>
    </nav>
  `;
}

function updateAuthButton() {
  const btn = document.getElementById('authBtn');
  const user = getCurrentUser();
  btn.textContent = user ? i18n.t('auth.signOut') : i18n.t('auth.signIn');
  btn.onclick = async () => {
    const u = getCurrentUser();
    if (u) {
      await window.auth.signOut();
    } else {
      await window.auth.signInWithPopup();
    }
  };
}

function wireLangToggle() {
  const toggle = document.getElementById('langToggle');
  toggle.onclick = () => {
    const next = i18n.lang === 'ar' ? 'en' : 'ar';
    i18n.setLang(next);
    localStorage.setItem('lang', next);
    document.documentElement.lang = next;
    document.documentElement.dir = next === 'ar' ? 'rtl' : 'ltr';
    start();
  };
}

async function start() {
  setLanguageFromStorage();
  renderShell();
  wireLangToggle();
  updateAuthButton();
  initRouter();
  highlightActiveTab(location.pathname);
}

function highlightActiveTab(path) {
  document.querySelectorAll('.tab').forEach((el) => el.classList.remove('active'));
  const map = {
    '/': '#tab-home',
    '/leaderboard': '#tab-leaderboard',
    '/profile': '#tab-profile',
  };
  const sel = map[path] || '#tab-home';
  const el = document.querySelector(sel);
  if (el) el.classList.add('active');
}

window.addEventListener('popstate', () => {
  highlightActiveTab(location.pathname);
});

window.addEventListener('load', async () => {
  await initAuth();
  await start();
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/service-worker.js');
  }
  onAuthStateChanged(() => updateAuthButton());
});
