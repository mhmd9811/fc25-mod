import { i18n } from '../i18n.js';
import { getCurrentUser } from '../auth.js';

function getPredictions() {
  try { return JSON.parse(localStorage.getItem('predictions')||'{}'); } catch { return {}; }
}

export function renderProfile(root) {
  const user = getCurrentUser();
  const predictions = getPredictions();
  const myCount = Object.keys(predictions).length;
  root.innerHTML = `
    <section class="card">
      <h2 class="card-title">${i18n.t('profile.title')}</h2>
      <div style="display:flex; align-items:center; gap:12px;">
        <div class="brand-badge">👤</div>
        <div>
          <div><strong>${user?.displayName || i18n.t('profile.guest')}</strong></div>
          <div class="muted">${i18n.t('profile.points')}: ${myCount * 3}</div>
        </div>
      </div>
    </section>
    <section class="card">
      <div class="muted">${i18n.t('profile.streak')}</div>
      <div class="pill"><strong>${Math.min(myCount, 5)}</strong></div>
    </section>
  `;
}
