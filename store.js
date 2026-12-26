// Speicherung: zuerst immer auf dem Gerät, danach (falls eingerichtet) Abgleich mit Supabase.
import { SUPABASE_URL, SUPABASE_KEY } from './config.js';
import { TOPICS } from './content.js';

const KEY = 'forscherkiste-v1';
const empty = () => ({ records: {}, events: {}, queue: [], seq: 0, userId: null, deviceChild: null });

export let db = load();
function load() {
  try { return { ...empty(), ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { return empty(); }
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(db)); status.full = false; } catch { status.full = true; }
}

export const cloud = Boolean(SUPABASE_URL && SUPABASE_KEY);
const sb = cloud ? window.supabase.createClient(SUPABASE_URL.trim(), SUPABASE_KEY.trim(), {
  auth: { storageKey: 'forscherkiste-auth', detectSessionInUrl: false },
}) : null;

export const status = { lastSync: 0, error: '', needsLogin: false, full: false };
let onChange = () => {};
export const subscribe = (fn) => { onChange = fn; };

export const uid = () => crypto.randomUUID();

// ---------- Schreiben ----------
export function putRecord(kind, id, data, deleted = false) {
  const old = db.records[id];
  const rec = { id, kind, data, deleted, updated_at: Math.max(Date.now(), (old?.updated_at || 0) + 1) };
  db.records[id] = rec;
  db.queue = db.queue.filter((q) => !(q.op === 'record' && q.id === id));
  db.queue.push({ op: 'record', id });
  commit();
  return rec;
}

export function addEvent(childId, type, points = 0, data = {}) {
  const ev = { id: uid(), child_id: childId, type, points, data, created_at: Date.now() };
  db.events[ev.id] = ev;
  db.queue.push({ op: 'event', id: ev.id });
  commit();
  return ev;
}

// Foto eines Kindes: ein einziger, ersetzbarer Eintrag, damit alte Bilder nicht liegen bleiben.
export const photo = (childId) => {
  const src = db.records['photo-' + childId]?.data?.src || '';
  return /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(src) ? src : '';
};
export const setPhoto = (childId, src) => putRecord('settings', 'photo-' + childId, src ? { src } : {});

export function deleteChild(id) {
  if (db.records['photo-' + id]) putRecord('settings', 'photo-' + id, {}, true);
  dropEvents(id);
  db.queue.push({ op: 'dropEvents', id });
  putRecord('child', id, {}, true); // Name wird mit gelöscht
}

function dropEvents(childId) {
  for (const e of Object.values(db.events)) if (e.child_id === childId) delete db.events[e.id];
  db.queue = db.queue.filter((q) => q.op !== 'event' || db.events[q.id]);
}

export function setDeviceChild(id) { db.deviceChild = id; save(); }

function commit() {
  if (!cloud) db.queue = [];
  save();
  if (cloud) sync();
}

// ---------- Lesen ----------
const list = (kind) => Object.values(db.records).filter((r) => r.kind === kind && !r.deleted);
export const children = () => list('child').map((r) => ({ id: r.id, ...r.data })).sort((a, b) => a.created - b.created);
export const child = (id) => children().find((c) => c.id === id);
// kids: Liste der Kinder, für die eine Belohnung gilt. Fehlt sie, gilt die Belohnung für alle.
export const rewards = (childId) => list('reward').map((r) => ({ id: r.id, ...r.data }))
  .filter((r) => !childId || !r.kids || r.kids.includes(childId)).sort((a, b) => a.cost - b.cost);
export const settings = () => db.records.settings?.data || {};

export function topics({ hidden = false } = {}) {
  const own = list('topic').map((r) => ({ ...r.data, id: r.id, custom: true }))
    .sort((a, b) => (b.created || 0) - (a.created || 0));
  const hide = new Set(settings().hidden || []);
  return [...own, ...TOPICS].map((t) => ({ ...t, hidden: hide.has(t.id) })).filter((t) => hidden || !t.hidden);
}

export const LEVEL_POINTS = 100;
const day = (ms) => new Date(ms).toLocaleDateString('sv');

export function progress(childId) {
  const evs = Object.values(db.events).filter((e) => e.child_id === childId).sort((a, b) => a.created_at - b.created_at);
  const p = { topics: {}, earned: 0, spent: 0, wishes: [], avatar: null, days: new Set(), repeats: 0, last: 0, bonuses: [], week: 0 };
  const weekAgo = Date.now() - 7 * 864e5;
  const t = (id) => (p.topics[id] ||= { read: false, stars: 0, best: 0, tries: 0, last: 0, wrong: [] });
  for (const e of evs) {
    const d = e.data || {};
    if (e.type === 'avatar') { p.avatar = d.emoji; continue; }
    if (e.type === 'reset') { // Alles davor zählt nicht mehr: nur die Punkte oder der ganze Fortschritt
      p.earned = 0; p.wishes = []; p.bonuses = [];
      if (d.all) { p.topics = {}; p.days = new Set(); p.repeats = 0; p.last = 0; p.week = 0; }
      continue;
    }
    if (e.type === 'read') { t(d.topic).read = true; t(d.topic).last = e.created_at; }
    if (e.type === 'quiz') {
      const x = t(d.topic);
      if (x.tries) p.repeats++;
      x.read = true; x.tries++; x.last = e.created_at; x.wrong = d.wrong || [];
      x.stars = Math.max(x.stars, d.stars); x.best = Math.max(x.best, d.score);
      if (e.created_at > weekAgo) p.week++;
    }
    if (e.type === 'read' || e.type === 'quiz') { p.days.add(day(e.created_at)); p.last = e.created_at; }
    if (e.type === 'bonus') p.bonuses.push(e);
    if (e.type === 'wish') p.wishes.push({ id: e.id, ...d, at: e.created_at, state: 'open' });
    if (e.type !== 'wish') p.earned += e.points;
  }
  // Entscheidungen erst danach zuordnen. Es zählt die erste.
  for (const e of evs) if (e.type === 'decision') {
    const w = p.wishes.find((x) => x.id === e.data.wish);
    if (w && w.state === 'open') { w.state = e.data.ok ? 'ok' : 'no'; w.decided = e.created_at; }
  }
  for (const w of p.wishes) if (w.state !== 'no') p.spent += w.cost;
  p.balance = Math.max(0, p.earned - p.spent);
  p.level = Math.floor(p.earned / LEVEL_POINTS) + 1;
  p.done = Object.values(p.topics).filter((x) => x.stars > 0).length;
  p.perfect = Object.values(p.topics).filter((x) => x.stars === 3).length;
  return p;
}

// Punkte für ein Quiz: Beim Wiederholen zählt nur, was besser war als vorher.
// Wer an einem anderen Tag wiederholt, bekommt dafür einen kleinen Bonus.
export function quizPoints(before, score) {
  if (!before?.tries) return score;
  const better = Math.max(0, score - before.best);
  const repeat = day(before.last) !== day(Date.now()) ? 5 : 0;
  return better + repeat;
}

// ---------- PIN ----------
export async function hashPin(pin) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('forscherkiste:' + pin));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

// ---------- Cloud ----------
export const loggedIn = () => !cloud || Boolean(db.userId);

export async function login(email, password) {
  const { data, error } = await sb.auth.signInWithPassword({ email, password });
  if (error) {
    throw new Error(/invalid login/i.test(error.message)
      ? 'E-Mail oder Passwort stimmt nicht.'
      : error.status ? 'Anmeldung fehlgeschlagen: ' + error.message
      : 'Keine Verbindung. Prüfe das Internet und die Adresse in config.js.');
  }
  if (db.userId === data.user.id) { status.needsLogin = false; return sync(); }

  // Erste Anmeldung auf diesem Gerät: Es gilt, was in der Cloud liegt.
  // Ist dort noch nichts, wird der bisherige Stand dieses Geräts hochgeladen.
  const local = db.userId ? empty() : db;
  db = { ...empty(), userId: data.user.id };
  await sync();
  if (status.error) {
    const msg = status.error;
    db = local; save();
    await sb.auth.signOut({ scope: 'local' });
    throw new Error(msg);
  }
  if (!Object.keys(db.records).length && Object.keys(local.records).length) {
    db = { ...local, userId: data.user.id, seq: 0, queue: [
      ...Object.keys(local.records).map((id) => ({ op: 'record', id })),
      ...Object.keys(local.events).map((id) => ({ op: 'event', id })),
    ] };
    await sync();
  }
  save();
}

export async function logout() {
  await sb.auth.signOut({ scope: 'local' });
  db = empty(); save();
}
export function resetLocal() { db = empty(); save(); }

const check = ({ data, error }) => {
  if (!error) return data;
  if (/relation|schema cache|does not exist/i.test(error.message)) {
    throw new Error('Die Tabellen fehlen noch. Führe supabase-schema.sql im SQL Editor aus.');
  }
  throw new Error(/fetch|network|load failed/i.test(error.message) ? 'Gerade keine Verbindung.' : error.message);
};

let running = null, again = false;
export function sync() {
  if (!cloud || !db.userId) return Promise.resolve();
  if (running) { again = true; return running; }
  running = (async () => {
    do { again = false; await syncOnce(); } while (again && !status.error);
  })().finally(() => { running = null; });
  return running;
}

async function syncOnce() {
  const user = db.userId;
  try {
    const { data: { session }, error } = await sb.auth.getSession();
    if (!session) {
      if (navigator.onLine && !(error && !error.status)) status.needsLogin = true;
      throw new Error(status.needsLogin ? 'Bitte im Papa-Bereich neu anmelden.' : 'Gerade keine Verbindung.');
    }
    status.needsLogin = false;

    // 1. Eigene Änderungen hochladen
    while (db.queue.length) {
      const q = db.queue[0];
      if (q.op === 'event') {
        const batch = [];
        for (const x of db.queue) { if (x.op !== 'event' || batch.length >= 200) break; batch.push(x); }
        const rows = batch.map((x) => db.events[x.id]).filter(Boolean)
          .map(({ id, child_id, type, points, data, created_at }) => ({ id, child_id, type, points, data, created_at }));
        if (rows.length) check(await sb.from('events').upsert(rows, { onConflict: 'user_id,id', ignoreDuplicates: true }));
        const sent = new Set(batch);
        db.queue = db.queue.filter((x) => !sent.has(x));
      } else {
        if (q.op === 'record') {
          const { id, kind, data, deleted, updated_at } = db.records[q.id];
          check(await sb.from('records').upsert({ id, kind, data, deleted, updated_at }, { onConflict: 'user_id,id' }));
        }
        if (q.op === 'dropEvents') check(await sb.from('events').delete().eq('child_id', q.id));
        db.queue = db.queue.filter((x) => x !== q);
      }
      save();
    }

    // 2. Änderungen der anderen Geräte holen
    let changed = false;
    const recs = check(await sb.from('records').select('id,kind,data,deleted,updated_at'));
    if (db.userId !== user) return;
    for (const r of recs) {
      const mine = db.records[r.id];
      if (mine && mine.updated_at >= r.updated_at) continue;
      db.records[r.id] = r; changed = true;
      if (r.kind === 'child' && r.deleted) dropEvents(r.id);
    }
    // Etwas Überlappung, falls zwei iPads genau gleichzeitig geschrieben haben.
    let from = Math.max(0, db.seq - 50);
    for (;;) {
      const evs = check(await sb.from('events').select('id,seq,child_id,type,points,data,created_at')
        .gt('seq', from).order('seq').limit(500));
      if (db.userId !== user) return;
      for (const { seq, ...e } of evs) {
        from = seq;
        if (!db.events[e.id] && !db.records[e.child_id]?.deleted) { db.events[e.id] = e; changed = true; }
      }
      db.seq = Math.max(db.seq, from);
      if (evs.length < 500) break;
    }
    status.lastSync = Date.now(); status.error = '';
    save();
    if (changed) onChange();
  } catch (e) {
    status.error = e.message || 'Abgleich fehlgeschlagen.';
  }
}

if (cloud) {
  setInterval(() => { if (!document.hidden) sync(); }, 45000);
  addEventListener('online', sync);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) sync(); });
}
