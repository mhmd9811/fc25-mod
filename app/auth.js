let currentUser = null;

function createDemoAuth() {
  const listeners = new Set();
  return {
    get currentUser() { return currentUser; },
    onAuthStateChanged(cb) { listeners.add(cb); cb(currentUser); return () => listeners.delete(cb); },
    async signInWithPopup() {
      currentUser = { uid: 'demo', displayName: 'Guest', photoURL: '', provider: 'demo' };
      listeners.forEach((cb) => cb(currentUser));
    },
    async signOut() {
      currentUser = null;
      listeners.forEach((cb) => cb(currentUser));
    },
  };
}

export async function initAuth() {
  if (window.APP_CONFIG?.firebase) {
    // Placeholder for Firebase initialization if provided
    // Dynamically import Firebase if config exists
  }
  window.auth = createDemoAuth();
}

export function getCurrentUser() {
  return window.auth?.currentUser || null;
}

export function onAuthStateChanged(cb) {
  return window.auth?.onAuthStateChanged(cb);
}
