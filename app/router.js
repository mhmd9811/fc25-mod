import { renderHome } from './views/home.js';
import { renderLeaderboard } from './views/leaderboard.js';
import { renderProfile } from './views/profile.js';

const viewEl = () => document.getElementById('view');

function navigate(path) {
  if (location.pathname !== path) {
    history.pushState({}, '', path);
  }
  route();
}

function route() {
  const path = location.pathname;
  switch (path) {
    case '/':
      renderHome(viewEl());
      break;
    case '/leaderboard':
      renderLeaderboard(viewEl());
      break;
    case '/profile':
      renderProfile(viewEl());
      break;
    default:
      renderHome(viewEl());
      break;
  }
}

export function initRouter() {
  document.body.addEventListener('click', (e) => {
    const target = e.target.closest('[data-route]');
    if (target) {
      e.preventDefault();
      navigate(target.getAttribute('data-route'));
    }
  });
  route();
}
