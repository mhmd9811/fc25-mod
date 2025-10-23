import { i18n } from '../i18n.js';

function getPredictions() {
  try { return JSON.parse(localStorage.getItem('predictions')||'{}'); } catch { return {}; }
}

function computeLeaderboard() {
  // Demo: assign random points; weekly champion highest last 7 days
  const users = [
    { id: 'u1', name: 'Fahad' },
    { id: 'u2', name: 'Sara' },
    { id: 'u3', name: 'Omar' },
    { id: 'u4', name: 'Laila' },
  ];
  const rows = users.map((u) => ({
    ...u,
    points: 100 + Math.floor(Math.random()*200),
    weekly: Math.floor(Math.random()*40),
    streak: Math.floor(Math.random()*8),
  })).sort((a,b)=>b.points-a.points);
  const weeklyChampion = rows.slice().sort((a,b)=>b.weekly-a.weekly)[0];
  return { rows, weeklyChampion };
}

export function renderLeaderboard(root) {
  const { rows, weeklyChampion } = computeLeaderboard();
  root.innerHTML = `
    <section class="card">
      <h2 class="card-title">${i18n.t('leaderboard.title')}</h2>
      <div class="pill">
        <span>⭐ ${i18n.t('leaderboard.weeklyChampion')}:</span>
        <strong>${weeklyChampion.name}</strong>
        <span class="badge">+10</span>
      </div>
    </section>
    ${rows.map((r, idx) => `
      <section class="card" aria-label="leaderboard-row">
        <div style="display:flex; align-items:center; justify-content:space-between; gap:10px;">
          <div style="display:flex; align-items:center; gap:10px;">
            <div class="pill">#${idx+1}</div>
            <strong>${r.name}</strong>
          </div>
          <div style="display:flex; align-items:center; gap:10px;">
            <span class="muted">${i18n.t('leaderboard.streak')}</span>
            <strong>${r.streak}</strong>
            <span class="muted">${i18n.t('leaderboard.pointsShort')}</span>
            <strong>${r.points}</strong>
          </div>
        </div>
      </section>
    `).join('')}
  `;
}
