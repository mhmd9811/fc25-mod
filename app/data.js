import { getCurrentUser } from './auth.js';

const LOCAL_KEY = 'predictions';

function readLocalPredictions() {
  try { return JSON.parse(localStorage.getItem(LOCAL_KEY) || '{}'); } catch { return {}; }
}
function writeLocalPredictions(obj) { localStorage.setItem(LOCAL_KEY, JSON.stringify(obj)); }

function localUpcomingMatches() {
  return [
    { id: 'm1', home: 'الهلال', away: 'النصر', kickoff: Date.now() + 60*60*1000 },
    { id: 'm2', home: 'الاتحاد', away: 'الأهلي', kickoff: Date.now() + 2*60*60*1000 },
    { id: 'm3', home: 'الشباب', away: 'التعاون', kickoff: Date.now() + 3*60*60*1000 },
  ];
}

export const data = {
  hasBackend() { return Boolean(window.db); },

  async getUpcomingMatches() {
    if (!this.hasBackend()) return localUpcomingMatches();
    const { getDocs, collection, query, where, orderBy, limit } = await import('https://www.gstatic.com/firebasejs/10.12.4/firebase-firestore.js');
    const q = query(collection(window.db, 'matches'), where('kickoff','>=', new Date()), orderBy('kickoff','asc'), limit(20));
    const snap = await getDocs(q);
    return snap.docs.map(d => ({ id: d.id, ...d.data() }));
  },

  async onUpcomingMatches(cb) {
    if (!this.hasBackend()) { cb(localUpcomingMatches()); return () => {}; }
    const { collection, query, where, orderBy, onSnapshot } = await import('https://www.gstatic.com/firebasejs/10.12.4/firebase-firestore.js');
    const q = query(collection(window.db, 'matches'), where('kickoff','>=', new Date()), orderBy('kickoff','asc'));
    const unsub = onSnapshot(q, (snap) => {
      const arr = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      cb(arr);
    });
    return unsub;
  },

  async submitPrediction(matchId, pick) {
    if (!this.hasBackend()) {
      const obj = readLocalPredictions();
      obj[matchId] = { pick, ts: Date.now() };
      writeLocalPredictions(obj);
      return;
    }
    const user = getCurrentUser();
    if (!user) throw new Error('Not authenticated');
    const { doc, setDoc, serverTimestamp } = await import('https://www.gstatic.com/firebasejs/10.12.4/firebase-firestore.js');
    const id = `${user.uid}_${matchId}`;
    await setDoc(doc(window.db, 'predictions', id), { matchId, userId: user.uid, pick, ts: serverTimestamp() }, { merge: true });
  },

  async getUserPredictions(userId) {
    if (!this.hasBackend()) return readLocalPredictions();
    const { collection, query, where, getDocs } = await import('https://www.gstatic.com/firebasejs/10.12.4/firebase-firestore.js');
    const q = query(collection(window.db, 'predictions'), where('userId','==', userId));
    const snap = await getDocs(q);
    const map = {};
    snap.forEach((d) => { map[d.data().matchId] = d.data(); });
    return map;
  },

  async onLeaderboard(cb) {
    if (!this.hasBackend()) {
      // Demo leaderboard from local predictions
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
      cb({ rows, weeklyChampion });
      return () => {};
    }
    const { collection, onSnapshot } = await import('https://www.gstatic.com/firebasejs/10.12.4/firebase-firestore.js');
    const unsub = onSnapshot(collection(window.db, 'leaderboard'), (snap) => {
      const rows = [];
      let weeklyChampion = null;
      snap.forEach((d) => {
        const v = { id: d.id, ...d.data() };
        if (v.type === 'weeklyChampion') weeklyChampion = v;
        if (v.type === 'row') rows.push(v);
      });
      rows.sort((a,b)=>b.points-a.points);
      cb({ rows, weeklyChampion });
    });
    return unsub;
  },
};
