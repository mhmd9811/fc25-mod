import { i18n } from '../i18n.js';

const mockMatches = [
  { id: 'm1', home: 'الهلال', away: 'النصر', kickoff: Date.now() + 60*60*1000 },
  { id: 'm2', home: 'الاتحاد', away: 'الأهلي', kickoff: Date.now() + 2*60*60*1000 },
  { id: 'm3', home: 'الشباب', away: 'التعاون', kickoff: Date.now() + 3*60*60*1000 },
];

function getPredictions() {
  try { return JSON.parse(localStorage.getItem('predictions')||'{}'); } catch { return {}; }
}
function savePredictions(obj) { localStorage.setItem('predictions', JSON.stringify(obj)); }

export function renderHome(root) {
  const predictions = getPredictions();
  root.innerHTML = `
    <section class="card">
      <h2 class="card-title">${i18n.t('home.nextMatches')}</h2>
      <div class="muted">${i18n.t('home.closeTime')}</div>
    </section>
    ${mockMatches.map((m) => {
      const selected = predictions[m.id]?.pick || '';
      const now = Date.now();
      const locked = m.kickoff - now < 15*60*1000;
      return `
        <section class="card" data-id="${m.id}">
          <div class="match">
            <div class="team">
              <div class="team-name">${m.home}</div>
            </div>
            <div class="vs">${i18n.t('home.vs')}</div>
            <div class="team" style="text-align:end">
              <div class="team-name">${m.away}</div>
            </div>
          </div>
          <div class="segmented" role="group" aria-label="prediction">
            ${['H','D','A'].map((k) => `
              <button class="pick ${selected===k?'active':''}" data-pick="${k}" ${locked?'disabled':''}>
                ${k==='H'?m.home:(k==='A'?m.away:i18n.t('home.draw'))}
              </button>
            `).join('')}
          </div>
          <div style="display:flex; justify-content:space-between; align-items:center; margin-top:10px;">
            <span class="pill"><span class="muted">${i18n.t('home.kickoff')}</span> <strong>${new Date(m.kickoff).toLocaleTimeString()}</strong></span>
            <button class="btn submit" ${locked?'disabled':''}>${selected?i18n.t('home.submitted'):i18n.t('home.submit')}</button>
          </div>
        </section>
      `;
    }).join('')}
  `;

  root.querySelectorAll('.card').forEach((card) => {
    const id = card.getAttribute('data-id');
    if (!id) return;
    const submit = card.querySelector('.submit');
    card.querySelectorAll('.pick').forEach((btn) => {
      btn.addEventListener('click', () => {
        card.querySelectorAll('.pick').forEach((b)=>b.classList.remove('active'));
        btn.classList.add('active');
      });
    });
    submit?.addEventListener('click', () => {
      const pickBtn = card.querySelector('.pick.active');
      if (!pickBtn) return;
      const data = getPredictions();
      data[id] = { pick: pickBtn.getAttribute('data-pick'), ts: Date.now() };
      savePredictions(data);
      submit.textContent = i18n.t('home.submitted');
      submit.disabled = true;
    });
  });
}
