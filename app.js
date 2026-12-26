import * as store from './store.js';
import { CATEGORIES, FIGURES, AVATARS, START_AVATARS, DEFAULT_REWARDS } from './content.js';

const $app = document.getElementById('app');
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const cat = (id) => CATEGORIES.find((c) => c.id === id) || CATEGORIES[CATEGORIES.length - 1];
const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
const GRADES = ['Vorschule', '1. Klasse', '2. Klasse', '3. Klasse', '4. Klasse', '5. Klasse'];
const EMOJI = /^((?:\p{Extended_Pictographic}|\p{Regional_Indicator}|[0-9]\uFE0F?\u20E3)(?:\uFE0F|\u200D|\p{Emoji_Modifier}|\p{Extended_Pictographic}|\p{Regional_Indicator})*)\s*/u;
const splitEmoji = (text) => { const m = text.match(EMOJI); return m ? [m[1], text.slice(m[0].length)] : ['', text]; };
const date = (ms) => ms ? new Date(ms).toLocaleDateString('de-DE', { day: 'numeric', month: 'short' }) : '–';
const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const avatarOf = (c, p) => (p?.avatar === 'photo' && !store.photo(c.id) ? '' : p?.avatar) || c.avatar;
const pic = (c, p) => avatarOf(c, p) === 'photo' ? `<img class="photo" src="${store.photo(c.id)}" alt="">` : esc(avatarOf(c, p));
const starRow = (n) => `<span class="stars" role="img" aria-label="${n} von 3 Sternen">${[1, 2, 3].map((i) => `<i class="${i <= n ? 'on' : ''}">★</i>`).join('')}</span>`;

let view = { name: 'start' };
let papa = false;      // Papa-Bereich entsperrt?
let hiddenAt = 0;

const views = {};
const on = {};         // Klicks:   data-act="name"
const submit = {};     // Formulare: data-submit="name"

function go(name, params = {}) { stopSpeech(); view = { name, ...params }; render(); scrollTo(0, 0); }
function render() {
  if (!store.loggedIn()) view = { name: 'login', error: view.error, email: view.email };
  else if (!store.settings().pin && view.name !== 'setup') view = { name: 'setup', pin: '' };
  else if (view.child && !store.child(view.child)) view = { name: 'start' };
  else if (view.name === 'papa' && !papa) view = { name: 'start' };
  $app.innerHTML = views[view.name]();
  document.body.dataset.view = view.name;
  if (store.status.full) toast('Der Speicher auf diesem Gerät ist voll.');
}
let toastTimer;
function toast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg; t.className = 'show';
  clearTimeout(toastTimer); toastTimer = setTimeout(() => { t.className = ''; }, 3500);
}

document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-act]');
  if (b && !b.disabled) on[b.dataset.act]?.(b.dataset, b);
});
document.addEventListener('submit', (e) => {
  e.preventDefault();
  submit[e.target.dataset.submit]?.(new FormData(e.target), e.target);
});

// Kam etwas Neues von einem anderen Gerät? Nur dort neu zeichnen, wo nichts verloren gehen kann.
store.subscribe(() => {
  const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName);
  if (typing) return;
  if (['start', 'home', 'rewards'].includes(view.name) || (view.name === 'papa' && !view.edit)) render();
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { hiddenAt = Date.now(); stopSpeech(); }
  else if (papa && Date.now() - hiddenAt > 10 * 60e3) { papa = false; render(); }
});

// ---------- Vorlesen ----------
const canSpeak = 'speechSynthesis' in window;
let speechRun = 0;
function voice() {
  const de = speechSynthesis.getVoices().filter((v) => v.lang.replace('_', '-').startsWith('de'));
  return de.find((v) => /premium|enhanced|erweitert/i.test(v.name)) || de.find((v) => /anna|petra|helena/i.test(v.name)) || de[0];
}
function stopSpeech() {
  speechRun++;
  if (canSpeak) speechSynthesis.cancel();
  document.querySelectorAll('.speaking').forEach((x) => x.classList.remove('speaking'));
}
function speak(items) { // [{ text, el }]
  if (!canSpeak) return;
  stopSpeech();
  const run = speechRun;
  for (const { text, el } of items) {
    const u = new SpeechSynthesisUtterance(splitEmoji(text)[1]);
    u.lang = 'de-DE'; u.rate = 0.88; u.voice = voice() || null;
    u.onstart = () => {
      if (run !== speechRun) return;
      document.querySelectorAll('.speaking').forEach((x) => x.classList.remove('speaking'));
      el?.classList.add('speaking');
    };
    u.onend = () => el?.classList.remove('speaking');
    speechSynthesis.speak(u);
  }
}
const speakBtn = () => canSpeak ? `<button class="btn speak" data-act="read"><span aria-hidden="true">🔊</span> Vorlesen</button>` : '';
on.read = () => speak([...document.querySelectorAll('[data-say]')].map((el) => ({ text: el.dataset.say, el })));
const autoRead = () => { if (store.child(view.child)?.autoread) on.read(); };

// ---------- Anmeldung, Einrichtung, PIN ----------
views.login = () => `
  <main class="narrow">
    <img class="logo" src="icon-192.png" alt="">
    <h1>Forscherkiste</h1>
    <p>Papa oder Mama, bitte einmal auf diesem Gerät anmelden. Danach bleibt es angemeldet.</p>
    <form data-submit="login" class="panel form">
      <label>E-Mail<input name="email" type="email" autocomplete="username" required value="${esc(view.email)}"></label>
      <label>Passwort<input name="password" type="password" autocomplete="current-password" required></label>
      ${view.error ? `<p class="error" role="alert">${esc(view.error)}</p>` : ''}
      <button class="btn primary">Anmelden</button>
    </form>
  </main>`;
submit.login = async (f, form) => {
  const b = form.querySelector('button'); b.disabled = true; b.textContent = 'Einen Moment …';
  view.email = f.get('email').trim();
  try { await store.login(view.email, f.get('password')); view = { name: 'start' }; }
  catch (e) { view.error = e.message; }
  render();
};

const pad = (len) => `
  <div class="dots" aria-label="${len} von 4 Ziffern eingegeben">${[0, 1, 2, 3].map((i) => `<i class="${i < len ? 'on' : ''}"></i>`).join('')}</div>
  <div class="pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9, '', 0, '⌫'].map((k) => k === '' ? '<span></span>'
    : `<button data-act="key" data-k="${k}" ${k === '⌫' ? 'aria-label="Löschen"' : ''}>${k}</button>`).join('')}</div>`;

views.setup = () => `
  <main class="narrow">
    <img class="logo" src="icon-192.png" alt="">
    <h1>Willkommen!</h1>
    <p>${view.first ? 'Gib die PIN zur Sicherheit noch einmal ein.' : 'Lege eine vierstellige PIN fest. Sie schützt den Papa-Bereich vor neugierigen Kinderhänden.'}</p>
    ${view.error ? `<p class="error" role="alert">${esc(view.error)}</p>` : ''}
    ${pad(view.pin.length)}
  </main>`;

let pinFails = 0, pinWait = 0;
views.pin = () => `
  <main class="narrow">
    <button class="btn quiet back" data-act="start">‹ Zurück</button>
    <h1>${view.forChild ? `Hallo ${esc(store.child(view.forChild)?.name)}!` : 'Papa-Bereich'}</h1>
    <p>Bitte die PIN eingeben.</p>
    ${view.error ? `<p class="error" role="alert">${esc(view.error)}</p>` : ''}
    ${pad(view.pin.length)}
    ${!view.forChild && store.cloud ? '<button class="btn quiet" data-act="forgot">PIN vergessen?</button>' : ''}
  </main>`;
on.key = async ({ k }) => {
  if (view.pin.length >= 4 && k !== '⌫') return;
  view.pin = k === '⌫' ? view.pin.slice(0, -1) : view.pin + k;
  view.error = '';
  render();
  if (view.pin.length < 4) return;
  const v = view, pin = v.pin, hash = await store.hashPin(pin);
  if (view !== v) return;
  if (v.name === 'setup') {
    if (!v.first) view = { name: 'setup', pin: '', first: pin };
    else if (v.first !== pin) view = { name: 'setup', pin: '', error: 'Die beiden PINs waren verschieden. Bitte noch einmal von vorn.' };
    else {
      if (!store.rewards().length) DEFAULT_REWARDS.forEach((r) => store.putRecord('reward', store.uid(), r));
      store.putRecord('settings', 'settings', { ...store.settings(), pin: hash });
      papa = true;
      return go('papa', { tab: store.children().length ? 'progress' : 'kids', edit: store.children().length ? null : 'new' });
    }
    return render();
  }
  const right = v.forChild ? store.child(v.forChild)?.pin : store.settings().pin;
  if (Date.now() < pinWait) { v.pin = ''; v.error = 'Zu viele Versuche. Warte bitte eine Minute.'; return render(); }
  if (hash !== right) {
    if (++pinFails >= 5) { pinWait = Date.now() + 60e3; pinFails = 0; }
    v.pin = ''; v.error = 'Das war nicht die richtige PIN.';
    return render();
  }
  pinFails = 0;
  if (v.forChild) return openChild(v.forChild);
  papa = true; go('papa', { tab: 'progress' });
};
on.forgot = () => go('forgot');
views.forgot = () => `
  <main class="narrow">
    <button class="btn quiet back" data-act="start">‹ Zurück</button>
    <h1>Neue PIN</h1>
    <p>Melde dich mit deinem Familienkonto an. Danach kannst du eine neue PIN festlegen.</p>
    <form data-submit="forgot" class="panel form">
      <label>E-Mail<input name="email" type="email" autocomplete="username" required></label>
      <label>Passwort<input name="password" type="password" required></label>
      ${view.error ? `<p class="error" role="alert">${esc(view.error)}</p>` : ''}
      <button class="btn primary">Weiter</button>
    </form>
  </main>`;
submit.forgot = async (f) => {
  try {
    await store.login(f.get('email').trim(), f.get('password'));
    store.putRecord('settings', 'settings', { ...store.settings(), pin: null });
    go('setup', { pin: '' });
  } catch (e) { view.error = e.message; render(); }
};

// ---------- Start: Wer lernt heute? ----------
views.start = () => {
  const kids = store.children();
  return `
  <main class="startpage">
    <h1>Wer forscht heute?</h1>
    <div class="kids">${kids.map((c) => {
      const p = store.progress(c.id);
      return `<button class="kid" data-act="kid" data-id="${c.id}">
        <span class="face">${pic(c, p)}</span><b>${esc(c.name)}</b>
        <small>${plural(p.balance, 'Punkt', 'Punkte')}</small></button>`;
    }).join('') || '<p class="panel">Noch keine Kinder angelegt. Das geht im Papa-Bereich.</p>'}</div>
    <button class="btn quiet" data-act="papa">🔒 Papa-Bereich</button>
  </main>`;
};
on.start = () => { papa = false; go('start'); };
on.papa = () => go('pin', { pin: '' });
on.kid = ({ id }) => store.child(id).pin ? go('pin', { pin: '', forChild: id }) : openChild(id);
function openChild(id) { go('home', { child: id }); }

// ---------- Kinderbereich ----------
const top = (c, p) => `
  <header class="top">
    <div class="me"><button class="mypic" data-act="tab" data-to="avatar" aria-label="Mein Bild ändern"><span class="face">${pic(c, p)}</span><span class="pen" aria-hidden="true">✏️</span></button>
    <button class="who" data-act="start" aria-label="Kind wechseln"><b>${esc(c.name)}</b><small>Wechseln</small></button></div>
    <button class="points" data-act="tab" data-to="rewards" aria-label="${plural(p.balance, 'Punkt', 'Punkte')}, zu den Belohnungen"><span aria-hidden="true">⭐</span> ${p.balance}</button>
  </header>`;
const tabs = (now) => `
  <nav class="tabs">
    <button data-act="tab" data-to="home" ${now === 'home' ? 'aria-current="page"' : ''}><span aria-hidden="true">🔎</span>Entdecken</button>
    <button data-act="tab" data-to="rewards" ${now === 'rewards' ? 'aria-current="page"' : ''}><span aria-hidden="true">🎁</span>Belohnungen</button>
  </nav>`;
on.tab = ({ to }) => go(to, { child: view.child });

const fits = (t, c) => { const g = Math.max(1, c.grade); return t.from <= g && t.to >= g; };

views.home = () => {
  const c = store.child(view.child), p = store.progress(c.id);
  const mine = store.topics().filter((t) => fits(t, c));
  const pool = view.all ? store.topics() : mine;
  const shown = pool.filter((t) => !view.cat || t.cat === view.cat);
  const state = (t) => p.topics[t.id];
  // Vorschlag: Angefangenes zuerst, dann Neues aus dem Bereich, der bisher am wenigsten dran war
  const count = {}; mine.forEach((t) => { if (state(t)?.stars) count[t.cat] = (count[t.cat] || 0) + 1; });
  const open = mine.filter((t) => !state(t)?.stars)
    .sort((a, b) => (state(b)?.read ? 1 : 0) - (state(a)?.read ? 1 : 0) || (b.custom ? 1 : 0) - (a.custom ? 1 : 0) || (b.pro ? 1 : 0) - (a.pro ? 1 : 0) || (count[a.cat] || 0) - (count[b.cat] || 0));
  const next = open[0] || [...mine].sort((a, b) => (state(a)?.stars || 0) - (state(b)?.stars || 0) || (state(a)?.last || 0) - (state(b)?.last || 0))[0];
  return `${top(c, p)}
  <main class="wide">
    ${next ? `<button class="next" style="--c:${cat(next.cat).color}" data-act="open" data-id="${esc(next.id)}">
      <span class="big" aria-hidden="true">${esc(next.emoji)}</span>
      <span class="txt"><small>${open.length ? (state(next)?.read ? 'Hier fehlt noch das Quiz' : 'Dein nächstes Thema') : 'Weißt du es noch?'}</small><b>${esc(next.title)}</b><span class="gobtn">Los geht’s ›</span></span></button>` : ''}
    <div class="chips" role="group" aria-label="Bereiche">
      <button data-act="cat" data-id="" aria-pressed="${!view.cat}">Alle Bereiche</button>
      ${CATEGORIES.map((k) => `<button data-act="cat" data-id="${k.id}" style="--c:${k.color}" aria-pressed="${view.cat === k.id}"><span aria-hidden="true">${k.icon}</span> ${k.name}</button>`).join('')}
    </div>
    <div class="grid">${shown.map((t) => `
      <button class="card" style="--c:${cat(t.cat).color}" data-act="open" data-id="${esc(t.id)}">
        <span class="pic" aria-hidden="true">${esc(t.emoji)}</span>${t.pro ? '<span class="pro">Profi</span>' : ''}
        <b>${esc(t.title)}</b>
        ${state(t)?.stars ? starRow(state(t).stars) : `<small>${state(t)?.read ? 'Quiz wartet' : t.custom ? 'Neu von Papa' : 'Neu'}</small>`}
      </button>`).join('') || '<p class="panel">Hier gibt es für deine Klasse noch nichts. Tippe unten auf „Alle Klassen zeigen“.</p>'}</div>
    <button class="btn quiet" data-act="all">${view.all ? 'Nur meine Klasse zeigen' : 'Alle Klassen zeigen'}</button>
  </main>${tabs('home')}`;
};
on.cat = ({ id }) => { view.cat = id; const y = scrollY; render(); scrollTo(0, y); };
on.all = () => { view.all = !view.all; const y = scrollY; render(); scrollTo(0, y); };
on.open = ({ id }) => { go('learn', { child: view.child, topic: id, i: 0 }); autoRead(); };
const topic = () => store.topics({ hidden: true }).find((t) => t.id === view.topic);

// ---------- Lesen ----------
views.learn = () => {
  const t = topic(), n = t.pages.length;
  const [e, text] = splitEmoji(t.pages[view.i]);
  return `<div class="stage" style="--c:${cat(t.cat).color}">
    <header class="stagebar"><button class="round" data-act="home" aria-label="Thema verlassen">✕</button><h1>${esc(t.title)}</h1>${speakBtn()}</header>
    <div class="bar" role="img" aria-label="Karte ${view.i + 1} von ${n}">${t.pages.map((_, i) => `<i class="${i <= view.i ? 'on' : ''}"></i>`).join('')}</div>
    <article class="sheet ${text.length > 170 ? 'long' : ''}"><span class="huge" aria-hidden="true">${esc(e || t.emoji)}</span><p data-say="${esc(text)}">${esc(text)}</p></article>
    <footer class="stagefoot">
      <button class="btn" data-act="page" data-d="-1" ${view.i ? '' : 'disabled'}>‹ Zurück</button>
      <button class="btn primary" data-act="page" data-d="1">${view.i === n - 1 ? 'Zum Quiz ›' : 'Weiter ›'}</button>
    </footer></div>`;
};
on.home = () => {
  if (view.name === 'quiz' && !confirm('Quiz wirklich beenden? Die Antworten zählen dann nicht.')) return;
  go('home', { child: view.child });
};
on.page = ({ d }) => {
  const t = topic(), i = view.i + Number(d);
  if (i < t.pages.length) { go('learn', { ...view, i }); return autoRead(); }
  let readPoints = 0;
  if (!store.progress(view.child).topics[t.id]?.read) {
    readPoints = 5;
    store.addEvent(view.child, 'read', readPoints, { topic: t.id });
  }
  go('quiz', {
    child: view.child, topic: t.id, readPoints, at: 0, tries: {}, right: {},
    list: shuffle(t.questions.map((q, id) => ({ id, ...q, options: shuffle([q.right, ...q.wrong]) }))),
  });
  autoRead();
};

// ---------- Quiz ----------
views.quiz = () => {
  const t = topic(), q = view.list[view.at], total = t.questions.length;
  const done = Object.keys(view.right).length;
  const answered = view.picked !== undefined, ok = view.picked === q.right;
  return `<div class="stage" style="--c:${cat(t.cat).color}">
    <header class="stagebar"><button class="round" data-act="home" aria-label="Quiz beenden">✕</button><h1>${esc(t.title)}</h1>${speakBtn()}</header>
    <div class="bar" role="img" aria-label="${done} von ${total} Fragen geschafft">${t.questions.map((_, i) => `<i class="${i < done ? 'on' : ''}"></i>`).join('')}</div>
    <section class="sheet quiz">
      ${view.tries[q.id] && !answered ? '<small class="again">Zweite Chance</small>' : ''}
      <h2 ${answered ? '' : `data-say="${esc(q.q)}"`}>${esc(q.q)}</h2>
      <div class="answers">${q.options.map((o) => `<button data-act="answer" data-o="${esc(o)}" ${answered ? 'disabled' : `data-say="${esc(o)}"`}
        class="${answered ? (o === q.right ? 'good' : o === view.picked ? 'bad' : 'off') : ''}">${esc(o)}${answered && o === q.right ? '<span class="mark"> ✓</span>' : ''}</button>`).join('')}</div>
      ${answered ? `<div class="feedback ${ok ? 'good' : 'bad'}" role="status"><b>${ok ? (view.tries[q.id] === 1 ? 'Richtig! +10 Punkte' : 'Jetzt stimmt es! +5 Punkte') : 'Nicht ganz.'}</b>
        <span data-say="${esc((ok ? 'Richtig! ' : `Nicht ganz. Richtig ist: ${splitEmoji(q.right)[1]}. `) + (q.info || ''))}">${ok ? '' : `Richtig ist: ${esc(q.right)}. `}${esc(q.info)}</span></div>` : ''}
    </section>
    <footer class="stagefoot"><span></span>${answered ? `<button class="btn primary" data-act="nextq">${view.at + 1 < view.list.length ? 'Weiter ›' : 'Fertig ›'}</button>` : ''}</footer>
  </div>`;
};
on.answer = ({ o }) => {
  if (view.picked !== undefined) return;
  stopSpeech();
  const q = view.list[view.at];
  view.picked = o;
  view.tries[q.id] = (view.tries[q.id] || 0) + 1;
  if (o === q.right) view.right[q.id] = view.tries[q.id];
  else if (view.tries[q.id] === 1) view.list.push({ ...q, options: shuffle(q.options) }); // am Ende noch einmal
  render();
  document.querySelector('.feedback')?.scrollIntoView({ block: 'nearest' });
  autoRead();
};
on.nextq = () => {
  if (view.at + 1 < view.list.length) {
    view.at++; delete view.picked; stopSpeech(); render(); scrollTo(0, 0);
    return autoRead();
  }
  finishQuiz();
};
function finishQuiz() {
  const t = topic(), total = t.questions.length;
  const first = Object.values(view.right).filter((x) => x === 1).length;
  const second = Object.keys(view.right).length - first;
  const perfect = first === total;
  const score = first * 10 + second * 5 + (perfect ? 20 : 0);
  const stars = perfect ? 3 : first / total >= 0.5 ? 2 : 1;
  const wrong = t.questions.filter((_, i) => view.right[i] !== 1).map((q) => q.q);
  const before = store.progress(view.child);
  const gained = store.quizPoints(before.topics[t.id], score);
  store.addEvent(view.child, 'quiz', gained, { topic: t.id, title: t.title, stars, score, first, total, wrong });
  const after = store.progress(view.child);
  const had = new Set(badges(before).filter((b) => b.have).map((b) => b.name));
  go('result', {
    child: view.child, topic: t.id, stars, first, total, gained: gained + view.readPoints,
    figure: figuresFor(after) > figuresFor(before) ? FIGURES[figuresFor(after) - 1] : null,
    badges: badges(after).filter((b) => b.have && !had.has(b.name)),
  });
  confetti(stars * 14);
}
views.result = () => {
  const t = topic(), c = store.child(view.child);
  return `<div class="stage" style="--c:${cat(t.cat).color}">
    <section class="sheet result">
      <div class="bigstars">${starRow(view.stars)}</div>
      <h1>${['', 'Geschafft', 'Gut gemacht', 'Fantastisch'][view.stars]}, ${esc(c.name)}!</h1>
      <p>${view.first} von ${view.total} Fragen gleich beim ersten Mal richtig.</p>
      <p class="gain">${view.gained ? `<span aria-hidden="true">⭐</span> +${plural(view.gained, 'Punkt', 'Punkte')}` : 'Diese Punkte hast du schon. Morgen gibt es fürs Wiederholen wieder welche.'}</p>
      ${view.figure ? `<div class="unlock"><span class="face">${view.figure[0]}</span><span><b>Neue Sammelfigur!</b>${view.figure[1]} gehört jetzt dir.</span></div>` : ''}
      ${view.badges.map((b) => `<div class="unlock"><span class="face">${b.icon}</span><span><b>Neues Abzeichen!</b>${b.name}</span></div>`).join('')}
    </section>
    <footer class="stagefoot"><button class="btn" data-act="open" data-id="${esc(t.id)}">Noch einmal</button><button class="btn primary" data-act="home">Neues Thema ›</button></footer>
  </div>`;
};
function confetti(n) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const box = document.createElement('div'); box.className = 'confetti';
  box.innerHTML = Array.from({ length: n }, () => `<i style="left:${Math.random() * 100}%;background:${['#ffc629', '#d9483b', '#1f78c8', '#2f8f4e', '#fff'][Math.floor(Math.random() * 5)]};animation-delay:${Math.random() * 0.6}s;animation-duration:${1.8 + Math.random() * 1.4}s"></i>`).join('');
  document.body.append(box); setTimeout(() => box.remove(), 4000);
}

// ---------- Belohnungen ----------
const figuresFor = (p) => Math.min(FIGURES.length, p.level);
function badges(p) {
  const all = store.topics({ hidden: true });
  const cats = new Set(all.filter((t) => p.topics[t.id]?.stars).map((t) => t.cat)).size;
  const b = (icon, name, now, goal) => ({ icon, name, now: Math.min(now, goal), goal, have: now >= goal });
  return [
    b('🌱', 'Erstes Thema geschafft', p.done, 1), b('📘', '5 Themen geschafft', p.done, 5),
    b('📚', '15 Themen geschafft', p.done, 15), b('🎓', '30 Themen geschafft', p.done, 30),
    b('🌟', 'Zum ersten Mal 3 Sterne', p.perfect, 1), b('💎', '10-mal 3 Sterne', p.perfect, 10),
    b('🧭', 'Alle 8 Bereiche erkundet', cats, CATEGORIES.length), b('🔁', '5-mal wiederholt', p.repeats, 5),
    b('📅', 'An 3 Tagen gelernt', p.days.size, 3), b('🗓️', 'An 10 Tagen gelernt', p.days.size, 10),
    b('🏅', 'An 30 Tagen gelernt', p.days.size, 30), b('🎁', 'Erster Wunsch erfüllt', p.wishes.filter((w) => w.state === 'ok').length, 1),
  ];
}
views.rewards = () => {
  const c = store.child(view.child), p = store.progress(c.id), have = figuresFor(p);
  const toNext = store.LEVEL_POINTS - (p.earned % store.LEVEL_POINTS);
  const open = p.wishes.filter((w) => w.state === 'open');
  const decided = p.wishes.filter((w) => w.state !== 'open').slice(-3).reverse();
  return `${top(c, p)}
  <main class="wide">
    <section class="wallet"><div><b>${p.balance}</b><span>${p.balance === 1 ? 'Punkt' : 'Punkte'} zum Einlösen</span></div>
      <div class="lvl"><strong>Level ${p.level}</strong>
        <div class="meter"><i style="width:${100 - toNext}%"></i></div>
        <span>${have < FIGURES.length ? `Noch ${plural(toNext, 'Punkt', 'Punkte')} bis zur nächsten Figur` : 'Du hast alle Figuren gesammelt!'}</span></div></section>

    <h2>Meine Wünsche</h2>
    ${open.map((w) => `<p class="note"><span aria-hidden="true">⏳</span> <b>${esc(w.title)}</b>: Papa schaut sich deinen Wunsch an.</p>`).join('')}
    ${decided.map((w) => `<p class="note ${w.state}"><span aria-hidden="true">${w.state === 'ok' ? '🎉' : '↩️'}</span> <b>${esc(w.title)}</b>: ${w.state === 'ok' ? 'Papa hat Ja gesagt!' : 'Diesmal nicht. Du hast deine Punkte zurück.'}</p>`).join('')}
    <div class="grid wishes">${store.rewards(c.id).map((r) => `
      <div class="wish"><span class="pic" aria-hidden="true">${esc(r.emoji)}</span><b>${esc(r.title)}</b>
        ${p.balance >= r.cost ? `<button class="btn primary" data-act="wish" data-id="${r.id}">Für ${r.cost} einlösen</button>`
          : `<div class="meter"><i style="width:${p.balance / r.cost * 100}%"></i></div><small>Noch ${plural(r.cost - p.balance, 'Punkt', 'Punkte')}</small>`}
      </div>`).join('') || '<p class="panel">Papa hat noch keine Belohnungen eingetragen.</p>'}</div>

    <h2>Meine Figuren <small>${have} von ${FIGURES.length}</small></h2>
    <p>Tippe auf eine Figur, dann ist sie dein Bild. Eingelöste Punkte zählen hier trotzdem weiter.</p>
    <div class="figs">${FIGURES.map(([e, n], i) => i < have
      ? `<button data-act="avatar" data-e="${e}" aria-pressed="${avatarOf(c, p) === e}"><span>${e}</span>${n}</button>`
      : `<div class="locked"><span aria-hidden="true">?</span>Level ${i + 1}</div>`).join('')}</div>

    <h2>Meine Abzeichen</h2>
    <div class="badges">${badges(p).map((b) => `<div class="${b.have ? 'have' : ''}"><span aria-hidden="true">${b.icon}</span><b>${b.name}</b><small>${b.have ? 'Geschafft!' : `${b.now} von ${b.goal}`}</small></div>`).join('')}</div>
  </main>${tabs('rewards')}`;
};
on.wish = ({ id }) => {
  const r = store.rewards(view.child).find((x) => x.id === id);
  if (!r || store.progress(view.child).balance < r.cost) return render();
  if (!confirm(`„${r.title}“ für ${r.cost} Punkte einlösen?`)) return;
  store.addEvent(view.child, 'wish', 0, { title: r.title, emoji: r.emoji, cost: r.cost });
  confetti(20); render(); toast('Dein Wunsch ist bei Papa angekommen!');
};
function setAvatar(e) {
  const c = store.child(view.child);
  if (avatarOf(c, store.progress(c.id)) !== e) store.addEvent(c.id, 'avatar', 0, { emoji: e });
}
on.avatar = ({ e }) => { setAvatar(e); const y = scrollY; render(); scrollTo(0, y); };

// ---------- Mein Bild ----------
views.avatar = () => {
  const c = store.child(view.child), p = store.progress(c.id), now = avatarOf(c, p), src = store.photo(c.id);
  const tile = (e, label = e) => `<button data-act="avatar" data-e="${e}" aria-pressed="${now === e}" aria-label="${label}"><span>${e}</span></button>`;
  return `<header class="top"><button class="btn" data-act="home">‹ Fertig</button></header>
  <main class="wide">
    <section class="mine"><span class="face">${pic(c, p)}</span><div><h1>Mein Bild</h1><p>Tippe auf ein Bild oder nimm ein eigenes Foto.</p>
      <div class="actions"><label class="btn primary file">📷 Eigenes Foto<input type="file" accept="image/*" data-photo></label>
      ${src && now !== 'photo' ? '<button class="btn" data-act="avatar" data-e="photo">Mein Foto wieder nehmen</button>' : ''}
      ${src ? '<button class="btn danger" data-act="delphoto">Foto löschen</button>' : ''}</div></div></section>
    <h2>Meine Sammelfiguren</h2><div class="picks">${FIGURES.slice(0, figuresFor(p)).map(([e, n]) => tile(e, n)).join('')}</div>
    ${AVATARS.map(([name, list]) => `<h2>${name}</h2><div class="picks">${list.map((e) => tile(e)).join('')}</div>`).join('')}
  </main>`;
};
on.delphoto = () => { if (confirm('Dein Foto löschen?')) { store.setPhoto(view.child, ''); render(); } };

document.addEventListener('change', (e) => {
  const file = e.target.dataset?.photo !== undefined && e.target.files?.[0];
  if (!file) return;
  const v = view, img = new Image(), url = URL.createObjectURL(file);
  img.onload = () => { if (view === v) { crop = { img, zoom: 1, x: 0, y: 0 }; go('crop', { child: v.child }); drawCrop(); } URL.revokeObjectURL(url); };
  img.onerror = () => { URL.revokeObjectURL(url); toast('Dieses Bild kann ich nicht öffnen. Nimm bitte ein anderes.'); };
  img.src = url;
});

// Foto zurechtschieben: x und y sind die Verschiebung aus der Mitte, gemessen in Kreisbreiten.
let crop = null;
const PHOTO = 224;
views.crop = () => `<main class="narrow">
    <h1>Schieb dein Foto zurecht</h1>
    <canvas id="crop" width="560" height="560" role="img" aria-label="Vorschau deines Fotos"></canvas>
    <label class="zoom"><span aria-hidden="true">➖</span><input type="range" id="zoom" min="1" max="4" step="0.02" value="1" aria-label="Größer oder kleiner"><span aria-hidden="true">➕</span></label>
    <div class="actions"><button class="btn" data-act="tab" data-to="avatar">Abbrechen</button><button class="btn primary" data-act="savephoto">Das bin ich!</button></div>
  </main>`;
function drawCrop(canvas = document.getElementById('crop')) {
  const { img, zoom } = crop, size = canvas.width, k = zoom / Math.min(img.naturalWidth, img.naturalHeight);
  const w = img.naturalWidth * k, h = img.naturalHeight * k; // in Kreisbreiten
  const keep = (v, s) => Math.max(-(s - 1) / 2, Math.min((s - 1) / 2, v));
  crop.x = keep(crop.x, w); crop.y = keep(crop.y, h);
  const g = canvas.getContext('2d');
  g.fillStyle = '#fff'; g.fillRect(0, 0, size, size);
  g.imageSmoothingQuality = 'high';
  g.drawImage(img, (0.5 + crop.x - w / 2) * size, (0.5 + crop.y - h / 2) * size, w * size, h * size);
}
document.addEventListener('input', (e) => { if (e.target.id === 'zoom') { crop.zoom = Number(e.target.value); drawCrop(); } });
document.addEventListener('pointerdown', (e) => {
  if (e.target.id !== 'crop' || !e.isPrimary) return;
  const el = e.target, width = el.getBoundingClientRect().width;
  let { clientX: px, clientY: py } = e;
  el.setPointerCapture(e.pointerId);
  el.onpointermove = (m) => {
    if (!m.isPrimary) return;
    crop.x += (m.clientX - px) / width; crop.y += (m.clientY - py) / width; px = m.clientX; py = m.clientY; drawCrop();
  };
  el.onpointerup = el.onpointercancel = () => { el.onpointermove = null; };
});
on.savephoto = () => {
  const out = document.createElement('canvas'); out.width = out.height = PHOTO;
  drawCrop(out);
  store.setPhoto(view.child, out.toDataURL('image/jpeg', 0.82));
  setAvatar('photo'); crop = null;
  go('avatar', { child: view.child });
};

// ---------- Papa-Bereich ----------
const openWishes = () => store.children().flatMap((c) => store.progress(c.id).wishes.filter((w) => w.state === 'open').map((w) => ({ ...w, child: c })));
views.papa = () => {
  const n = openWishes().length;
  const T = [['progress', 'Fortschritt'], ['wishes', 'Wünsche'], ['topics', 'Themen'], ['kids', 'Kinder'], ['more', 'Einstellungen']];
  return `<header class="papabar"><b>Papa-Bereich</b><button class="btn" data-act="start">🔒 Schließen</button></header>
  <nav class="papatabs">${T.map(([id, name]) => `<button data-act="ptab" data-id="${id}" ${view.tab === id ? 'aria-current="page"' : ''}>${name}${id === 'wishes' && n ? ` <em>${n}</em>` : ''}</button>`).join('')}</nav>
  <main class="wide papa">${papaTabs[view.tab]()}</main>`;
};
on.ptab = ({ id }) => go('papa', { tab: id, kid: view.kid });
const papaTabs = {};

papaTabs.progress = () => {
  const kids = store.children();
  if (!kids.length) return '<p class="panel">Lege zuerst unter „Kinder“ ein Kind an.</p>';
  const c = kids.find((k) => k.id === view.kid) || kids[0], p = store.progress(c.id);
  const all = store.topics({ hidden: true }), mine = store.topics().filter((t) => fits(t, c));
  const seen = all.filter((t) => p.topics[t.id]).sort((a, b) => p.topics[b.id].last - p.topics[a.id].last);
  const hard = seen.flatMap((t) => p.topics[t.id].wrong.map((q) => [t, q]));
  return `
    <div class="seg">${kids.map((k) => `<button data-act="pkid" data-id="${k.id}" aria-pressed="${k.id === c.id}">${pic(k, store.progress(k.id))} ${esc(k.name)}</button>`).join('')}</div>
    <dl class="facts">
      <div><dt>Themen geschafft</dt><dd>${p.done}</dd></div>
      <div><dt>Quiz in 7 Tagen</dt><dd>${p.week}</dd></div>
      <div><dt>Lerntage gesamt</dt><dd>${p.days.size}</dd></div>
      <div><dt>Zuletzt gelernt</dt><dd>${date(p.last)}</dd></div>
      <div><dt>Punkte jetzt</dt><dd>${p.balance}</dd></div>
      <div><dt>Punkte insgesamt</dt><dd>${p.earned}</dd></div>
    </dl>
    <form class="panel row" data-submit="bonus" data-id="${c.id}"><label>Bonuspunkte schenken<input name="n" type="number" inputmode="numeric" min="1" max="500" value="20" required></label><label class="grow">Wofür?<input name="why" maxlength="60" placeholder="z. B. Zimmer aufgeräumt"></label><button class="btn">Schenken</button></form>
    <section class="panel"><h2>Bereiche (${GRADES[c.grade]})</h2>${CATEGORIES.map((k) => {
      const list = mine.filter((t) => t.cat === k.id), ok = list.filter((t) => p.topics[t.id]?.stars).length;
      return list.length ? `<div class="line"><span>${k.icon} ${k.name}</span><div class="meter"><i style="width:${ok / list.length * 100}%;background:${k.color}"></i></div><b>${ok} / ${list.length}</b></div>` : '';
    }).join('')}</section>
    <section class="panel"><h2>Hier war es noch knifflig</h2>${hard.length ? `<ul class="list">${hard.slice(0, 12).map(([t, q]) => `<li>${esc(q)} <small>${esc(t.title)}</small></li>`).join('')}</ul>` : '<p>Beim letzten Versuch war alles auf Anhieb richtig, oder es gab noch kein Quiz.</p>'}</section>
    <section class="panel"><h2>Bearbeitete Themen</h2>${seen.length ? `<div class="scroll"><table><thead><tr><th>Thema</th><th>Sterne</th><th>Versuche</th><th>Zuletzt</th></tr></thead><tbody>${seen.map((t) => {
      const x = p.topics[t.id];
      return `<tr><td>${esc(t.emoji)} ${esc(t.title)}</td><td>${x.stars ? starRow(x.stars) : 'nur gelesen'}</td><td>${x.tries}</td><td>${date(x.last)}</td></tr>`;
    }).join('')}</tbody></table></div>` : `<p>${esc(c.name)} hat noch kein Thema bearbeitet.</p>`}</section>`;
};
on.pkid = ({ id }) => { view.kid = id; render(); };
submit.bonus = (f, form) => {
  const n = Math.round(Number(f.get('n')));
  if (!(n > 0 && n <= 500)) return;
  store.addEvent(form.dataset.id, 'bonus', n, { why: f.get('why').trim() });
  document.activeElement?.blur(); render(); toast(`${n} Punkte geschenkt.`);
};

papaTabs.wishes = () => {
  if (view.edit) {
    const r = view.draft || store.rewards().find((x) => x.id === view.edit) || { emoji: '🎁', title: '', cost: 200 };
    return `<h1>${view.edit === 'new' ? 'Neue Belohnung' : 'Belohnung bearbeiten'}</h1>
    <form class="panel form" data-submit="reward">
      <label>Bild (Emoji)<input name="emoji" class="emo" maxlength="8" value="${esc(r.emoji)}" required></label>
      <label>Was gibt es?<input name="title" maxlength="50" value="${esc(r.title)}" required></label>
      <label>Kostet wie viele Punkte?<input name="cost" type="number" inputmode="numeric" min="1" max="1000000" value="${r.cost}" required></label>
      <p class="hint">Zur Orientierung: Ein neues Thema bringt höchstens 65 bis 75 Punkte, ein Profi-Thema 95.</p>
      <fieldset><legend>Für wen?</legend>${store.children().map((c) => `<label class="check"><input type="checkbox" name="kids" value="${c.id}" ${!r.kids || r.kids.includes(c.id) ? 'checked' : ''}> ${pic(c, store.progress(c.id))} ${esc(c.name)}</label>`).join('')}</fieldset>
      <p class="error" role="alert" hidden></p>
      <div class="actions"><button class="btn primary">Speichern</button><button type="button" class="btn" data-act="cancel">Abbrechen</button>${view.edit !== 'new' ? `<button type="button" class="btn" data-act="copyreward" data-id="${view.edit}">Kopieren</button><button type="button" class="btn danger" data-act="delreward" data-id="${view.edit}">Löschen</button>` : ''}</div>
    </form>`;
  }
  const w = openWishes();
  return `<h1>Offene Wünsche</h1>
    ${w.map((x) => `<div class="panel row"><span class="grow">${esc(x.emoji)} <b>${esc(x.child.name)}</b> möchte: <b>${esc(x.title)}</b> <small>${x.cost} Punkte, ${date(x.at)}</small></span><button class="btn primary" data-act="decide" data-kid="${x.child.id}" data-id="${x.id}" data-ok="1">Erfüllt</button><button class="btn" data-act="decide" data-kid="${x.child.id}" data-id="${x.id}">Ablehnen</button></div>`).join('') || '<p class="panel">Gerade wünscht sich niemand etwas.</p>'}
    <div class="head"><h1>Belohnungen</h1><button class="btn primary" data-act="edit" data-id="new">+ Neue Belohnung</button></div>
    ${rewardGroups().map(([name, list]) => `<h2>${esc(name)}</h2><div class="rows">${list.map((r) => `<button data-act="edit" data-id="${r.id}"><span>${esc(r.emoji)} ${esc(r.title)}</span><b>${r.cost} Punkte ›</b></button>`).join('')}</div>`).join('') || '<p class="panel">Noch keine Belohnungen angelegt.</p>'}`;
};
on.edit = ({ id }) => go('papa', { tab: view.tab, edit: id });
on.cancel = () => go('papa', { tab: view.tab });
on.decide = ({ kid, id, ok }) => {
  if (!ok && !confirm('Wunsch ablehnen? Die Punkte gehen zurück an dein Kind.')) return;
  store.addEvent(kid, 'decision', 0, { wish: id, ok: Boolean(ok) }); render();
};
// Belohnungen nach Kindern gruppiert: zuerst jedes Kind einzeln, dann gemeinsame
function rewardGroups() {
  const kids = store.children(), groups = new Map(kids.map((c) => [`Nur für ${c.name}`, []]));
  for (const r of store.rewards()) {
    const names = kids.filter((c) => !r.kids || r.kids.includes(c.id)).map((c) => c.name);
    const key = !names.length ? 'Gerade für kein Kind' : names.length === kids.length && kids.length > 1 ? 'Für alle' : `Nur für ${names.join(' und ')}`;
    groups.set(key, [...(groups.get(key) || []), r]);
  }
  return [...groups].filter(([, list]) => list.length);
}
on.copyreward = ({ id }) => {
  const { emoji, title, cost, kids } = store.rewards().find((x) => x.id === id);
  // Vorschlag: Die Kopie gilt für die Kinder, die das Original noch nicht haben
  const rest = kids && store.children().map((c) => c.id).filter((k) => !kids.includes(k));
  go('papa', { tab: 'wishes', edit: 'new', draft: { emoji, title, cost, kids: rest } });
  toast('Kopie: Jetzt Kind und Punkte anpassen und speichern.');
};
submit.reward = (f, form) => {
  const chosen = f.getAll('kids'), count = store.children().length;
  if (count && !chosen.length) {
    const err = form.querySelector('.error'); err.hidden = false; err.textContent = 'Wähle bitte mindestens ein Kind aus.';
    return;
  }
  const kids = chosen.length === count ? null : chosen;
  store.putRecord('reward', view.edit === 'new' ? store.uid() : view.edit, { emoji: f.get('emoji').trim(), title: f.get('title').trim(), cost: Math.max(1, Math.round(Number(f.get('cost')))), kids });
  on.cancel();
};
on.delreward = ({ id }) => { if (confirm('Belohnung löschen?')) { store.putRecord('reward', id, {}, true); on.cancel(); } };

// ---------- Papa: Kinder ----------
papaTabs.kids = () => {
  if (view.edit) {
    const c = store.child(view.edit) || { name: '', grade: 1, avatar: START_AVATARS[store.children().length % 10], autoread: true };
    return `<h1>${view.edit === 'new' ? 'Kind anlegen' : `${esc(c.name)} bearbeiten`}</h1>
    <form class="panel form" data-submit="kid">
      <label>Vorname oder Spitzname<input name="name" maxlength="20" value="${esc(c.name)}" required autocomplete="off"></label>
      <label>Klasse<select name="grade">${GRADES.map((g, i) => `<option value="${i}" ${i === c.grade ? 'selected' : ''}>${g}</option>`).join('')}</select></label>
      <fieldset><legend>Bild zum Start (dein Kind kann es selbst ändern)</legend><div class="faces">${START_AVATARS.map((a) => `<label><input type="radio" name="avatar" value="${a}" ${a === c.avatar ? 'checked' : ''}><span>${a}</span></label>`).join('')}</div></fieldset>
      <label class="check"><input type="checkbox" name="autoread" ${c.autoread ? 'checked' : ''}> Texte und Fragen automatisch vorlesen</label>
      <label>Eigene PIN (freiwillig, 4 Ziffern)<input name="pin" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" autocomplete="off" placeholder="${c.pin ? 'Bleibt unverändert' : 'Ohne PIN'}"></label>
      ${c.pin ? '<label class="check"><input type="checkbox" name="nopin"> PIN entfernen</label>' : ''}
      <div class="actions"><button class="btn primary">Speichern</button>${store.children().length ? '<button type="button" class="btn" data-act="cancel">Abbrechen</button>' : ''}${view.edit !== 'new' ? `<button type="button" class="btn danger" data-act="delkid" data-id="${view.edit}">Löschen</button>` : ''}</div>
    </form>
    ${view.edit !== 'new' ? `<section class="panel form"><h2>Zurücksetzen</h2>
      <p>Jetzt: ${plural(store.progress(c.id).balance, 'Punkt', 'Punkte')}, ${plural(store.progress(c.id).done, 'Thema', 'Themen')} geschafft.</p>
      <div class="actions"><button class="btn" data-act="reset" data-id="${view.edit}">Nur Punkte auf null</button><button class="btn danger" data-act="reset" data-id="${view.edit}" data-all="1">Ganz von vorn beginnen</button></div>
      <p class="hint">Mit den Punkten beginnen auch Level, Figuren und Wünsche neu. „Ganz von vorn“ löscht zusätzlich Sterne und Abzeichen. Name, Bild und PIN bleiben.</p></section>` : ''}`;
  }
  return `<div class="head"><h1>Kinder</h1><button class="btn primary" data-act="edit" data-id="new">+ Kind anlegen</button></div>
    <div class="rows">${store.children().map((c) => `<button data-act="edit" data-id="${c.id}"><span>${pic(c, store.progress(c.id))} ${esc(c.name)}</span><b>${GRADES[c.grade]} ›</b></button>`).join('')}</div>`;
};
submit.kid = async (f) => {
  const id = view.edit === 'new' ? store.uid() : view.edit, old = store.child(id) || {};
  const pin = f.get('pin') ? await store.hashPin(f.get('pin')) : f.get('nopin') ? null : old.pin || null;
  store.putRecord('child', id, {
    name: f.get('name').trim(), grade: Number(f.get('grade')), avatar: f.get('avatar') || START_AVATARS[0],
    autoread: Boolean(f.get('autoread')), pin, created: old.created || Date.now(),
  });
  on.cancel();
};
on.reset = ({ id, all }) => {
  const { name } = store.child(id);
  if (!confirm(all ? `${name} ganz von vorn beginnen lassen? Punkte, Sterne und Abzeichen sind dann weg.` : `Punkte von ${name} auf null setzen? Die Sterne bei den Themen bleiben.`)) return;
  store.addEvent(id, 'reset', 0, { all: Boolean(all) });
  render(); toast(`Erledigt. ${name} hat jetzt 0 Punkte.`);
};
on.delkid = ({ id }) => {
  const c = store.child(id);
  if (confirm(`${c.name} und den gesamten Lernfortschritt endgültig löschen?`)) { store.deleteChild(id); on.cancel(); }
};

// ---------- Papa: Themen ----------
const gradeText = (t) => t.from === t.to ? `Klasse ${t.from}` : `Klasse ${t.from}–${t.to}`;
papaTabs.topics = () => {
  if (view.edit === 'import') return importView();
  if (view.edit) return topicForm();
  const all = store.topics({ hidden: true }), own = all.filter((t) => t.custom), base = all.filter((t) => !t.custom);
  return `<div class="head"><h1>Eigene Themen</h1></div>
    <div class="actions"><button class="btn primary" data-act="edit" data-id="import">✨ Mit KI erstellen</button><button class="btn" data-act="edit" data-id="new">Selbst schreiben</button></div>
    ${own.length ? `<div class="rows">${own.map((t) => `<button data-act="edit" data-id="${esc(t.id)}"><span>${esc(t.emoji)} ${esc(t.title)}</span><b>${gradeText(t)} ›</b></button>`).join('')}</div>` : '<p class="panel">Noch keine eigenen Themen. Neue Themen erscheinen sofort bei den Kindern der passenden Klasse.</p>'}
    <h1>Mitgelieferte Themen <small>${base.length}</small></h1>
    <p>Schalte Themen aus, die deine Kinder nicht sehen sollen.</p>
    <div class="rows">${base.map((t) => `<label><span>${esc(t.emoji)} ${esc(t.title)} <small>${gradeText(t)}</small></span><input type="checkbox" class="switch" data-toggle="${t.id}" ${t.hidden ? '' : 'checked'}></label>`).join('')}</div>`;
};
document.addEventListener('change', (e) => {
  const id = e.target.dataset?.toggle;
  if (!id) return;
  const hide = new Set(store.settings().hidden || []);
  e.target.checked ? hide.delete(id) : hide.add(id);
  store.putRecord('settings', 'settings', { ...store.settings(), hidden: [...hide] });
});

const qBlock = (q = { q: '', right: '', wrong: [], info: '' }) => `
  <fieldset class="q"><legend>Frage</legend>
    <label>Frage<input name="q" maxlength="200" value="${esc(q.q)}"></label>
    <label>Richtige Antwort<input name="right" maxlength="120" value="${esc(q.right)}"></label>
    <label>Falsche Antwort<input name="w1" maxlength="120" value="${esc(q.wrong[0])}"></label>
    <label>Noch eine falsche Antwort (freiwillig)<input name="w2" maxlength="120" value="${esc(q.wrong[1])}"></label>
    <label>Dritte falsche Antwort (freiwillig)<input name="w3" maxlength="120" value="${esc(q.wrong[2])}"></label>
    <label>Kurze Erklärung (freiwillig)<input name="info" maxlength="300" value="${esc(q.info)}"></label>
    <button type="button" class="btn quiet" data-act="delq">Frage entfernen</button>
  </fieldset>`;
function topicForm() {
  const t = view.draft || store.topics({ hidden: true }).find((x) => x.id === view.edit) || { emoji: '📖', title: '', cat: 'staunen', from: 1, to: 4, pages: [], questions: [undefined, undefined, undefined] };
  const grade = (name, v) => `<select name="${name}">${[1, 2, 3, 4, 5].map((g) => `<option ${g === v ? 'selected' : ''}>${g}</option>`).join('')}</select>`;
  return `<h1>${view.draft ? 'Prüfen und speichern' : view.edit === 'new' ? 'Neues Thema' : 'Thema bearbeiten'}</h1>
  ${view.draft ? '<p class="note">Lies bitte alles kurz durch. KI kann sich irren.</p>' : ''}
  <form class="panel form" data-submit="topic">
    <div class="row"><label>Bild (Emoji)<input name="emoji" class="emo" maxlength="8" value="${esc(t.emoji)}" required></label><label class="grow">Titel<input name="title" maxlength="60" value="${esc(t.title)}" required></label></div>
    <div class="row"><label class="grow">Bereich<select name="cat">${CATEGORIES.map((c) => `<option value="${c.id}" ${c.id === t.cat ? 'selected' : ''}>${c.name}</option>`).join('')}</select></label><label>Von Klasse${grade('from', t.from)}</label><label>bis Klasse${grade('to', t.to)}</label></div>
    <label>Lerntext<textarea name="pages" rows="12" required placeholder="🐝 Erster Absatz wird die erste Karte.&#10;&#10;🍯 Eine Leerzeile trennt die Karten.">${esc(t.pages.join('\n\n'))}</textarea></label>
    <p class="hint">Jeder Absatz wird eine eigene Karte. Ein Emoji am Anfang wird zum großen Bild.</p>
    <div id="qs">${t.questions.map(qBlock).join('')}</div>
    <button type="button" class="btn" data-act="addq">+ Frage hinzufügen</button>
    <p class="error" role="alert" hidden></p>
    <div class="actions"><button class="btn primary">Speichern</button><button type="button" class="btn" data-act="cancel">Abbrechen</button>${store.db.records[view.edit] ? `<button type="button" class="btn danger" data-act="deltopic" data-id="${esc(view.edit)}">Löschen</button>` : ''}</div>
  </form>`;
}
on.addq = () => document.getElementById('qs').insertAdjacentHTML('beforeend', qBlock());
on.delq = (_, b) => b.closest('fieldset').remove();
on.deltopic = ({ id }) => { if (confirm('Thema löschen? Bereits verdiente Punkte bleiben erhalten.')) { store.putRecord('topic', id, {}, true); on.cancel(); } };
submit.topic = (f, form) => {
  const questions = [...form.querySelectorAll('fieldset.q')].map((el) => {
    const v = (n) => el.querySelector(`[name=${n}]`).value.trim();
    return { q: v('q'), right: v('right'), wrong: [v('w1'), v('w2'), v('w3')].filter(Boolean), info: v('info') };
  }).filter((q) => q.q || q.right || q.wrong.length);
  try {
    const t = cleanTopic({
      emoji: f.get('emoji'), title: f.get('title'), cat: f.get('cat'), from: f.get('from'), to: f.get('to'),
      pages: f.get('pages').split(/\n\s*\n/), questions,
    });
    const id = ['new', 'draft'].includes(view.edit) ? 'eigen-' + store.uid() : view.edit;
    store.putRecord('topic', id, { ...t, created: store.db.records[id]?.data.created || Date.now() });
    go('papa', { tab: 'topics' }); toast('Thema gespeichert.');
  } catch (e) {
    const err = form.querySelector('.error'); err.hidden = false; err.textContent = e.message;
  }
};

function cleanTopic(o) {
  const s = (x) => String(x ?? '').trim();
  const list = (x) => (Array.isArray(x) ? x : []);
  const t = { emoji: s(o.emoji) || '📖', title: s(o.title), cat: CATEGORIES.some((c) => c.id === o.cat) ? o.cat : 'staunen' };
  const grade = (x, d) => Math.min(5, Math.max(1, Math.round(Number(x)) || d));
  [t.from, t.to] = [grade(o.from, 1), grade(o.to, 5)].sort();
  t.pages = list(o.pages).map(s).filter(Boolean);
  t.questions = list(o.questions).map((q) => ({ q: s(q?.q), right: s(q?.right), wrong: list(q?.wrong).map(s).filter(Boolean).slice(0, 3), info: s(q?.info) }));
  if (!t.title) throw new Error('Der Titel fehlt.');
  if (!t.pages.length) throw new Error('Der Lerntext fehlt.');
  if (!t.questions.length) throw new Error('Es braucht mindestens eine Frage.');
  t.questions.forEach((q, i) => {
    if (!q.q || !q.right || !q.wrong.length) throw new Error(`Frage ${i + 1} ist unvollständig: Sie braucht eine richtige und mindestens eine falsche Antwort.`);
    if (new Set([q.right, ...q.wrong]).size !== q.wrong.length + 1) throw new Error(`Bei Frage ${i + 1} kommt eine Antwort doppelt vor.`);
  });
  return t;
}

const prompt = (thema, g) => `Erstelle ein Lernthema für eine Kinder-Lernapp auf Deutsch.

Thema: ${thema || '[HIER DAS THEMA EINTRAGEN]'}
Klasse: ${g} (deutsche Grundschule bzw. 5. Klasse)

Regeln:
- ${g <= 2 ? '4 Lernkarten mit je 2 bis 3 sehr kurzen, einfachen Sätzen. 4 Fragen. Antworten mit 1 bis 4 Wörtern, möglichst mit passendem Emoji am Anfang.' : g === 3 ? '5 Lernkarten mit je 2 bis 4 klaren Sätzen. 5 Fragen. Fachwörter kurz erklären.' : '6 Lernkarten mit je 3 bis 5 Sätzen, die auch Zusammenhänge und das Warum erklären. 7 anspruchsvolle Fragen: Schlüsse ziehen, Neues übertragen, vergleichen oder rechnen statt nur Gelesenes wiederzufinden. Fachwörter kurz erklären.'}
- Jede Lernkarte beginnt mit einem passenden Emoji.
- Alle Fragen müssen sich mit dem Lerntext und etwas Nachdenken beantworten lassen.
- Jede Frage hat genau 1 richtige und ${g >= 4 ? '3 glaubhafte, aber eindeutig' : '2 eindeutig'} falsche Antworten, alle etwa gleich lang.
- Nur gesicherte Fakten. Kindgerecht, freundlich, nichts Beängstigendes.
- "cat" ist einer dieser Werte: ${CATEGORIES.map((c) => `${c.id} (${c.name})`).join(', ')}

Antworte nur mit JSON in genau diesem Format:
{
  "emoji": "🐝",
  "title": "Kurzer Titel",
  "cat": "natur",
  "from": ${g},
  "to": ${Math.min(5, g + 1)},
  "pages": ["🐝 Text der ersten Karte.", "🍯 Text der zweiten Karte."],
  "questions": [
    { "q": "Frage?", "right": "Richtige Antwort", "wrong": ["Falsch 1", "Falsch 2"${g >= 4 ? ', "Falsch 3"' : ''}], "info": "Kurze Erklärung" }
  ]
}`;
const importView = () => `<h1>Thema mit KI erstellen</h1>
  <section class="panel form"><h2>1. Vorlage kopieren</h2>
    <div class="row"><label class="grow">Worum soll es gehen?<input id="ai-topic" maxlength="200" placeholder="z. B. Schmetterlinge"></label>
    <label>Klasse<select id="ai-grade">${[1, 2, 3, 4, 5].map((g) => `<option>${g}</option>`).join('')}</select></label></div>
    <button class="btn primary" data-act="copy">Vorlage kopieren</button>
    <p class="hint">Füge sie in Claude oder einer anderen KI ein. Tipp: Mit einem Foto der Schulbuchseite passt das Thema genau zum Unterricht.</p></section>
  <form class="panel form" data-submit="import"><h2>2. Antwort hier einfügen</h2>
    <label>Antwort der KI<textarea name="json" rows="8" required></textarea></label>
    <p class="error" role="alert" hidden></p>
    <div class="actions"><button class="btn primary">Weiter zur Vorschau</button><button type="button" class="btn" data-act="cancel">Abbrechen</button></div></form>`;
on.copy = async (_, b) => {
  const text = prompt(document.getElementById('ai-topic').value.trim(), Number(document.getElementById('ai-grade').value));
  try { await navigator.clipboard.writeText(text); toast('Kopiert! Jetzt in der KI einfügen.'); }
  catch { b.insertAdjacentHTML('afterend', `<textarea rows="8" readonly>${esc(text)}</textarea>`); toast('Bitte den Text von Hand markieren und kopieren.'); }
};
submit.import = (f, form) => {
  try {
    const raw = f.get('json'), a = raw.indexOf('{'), z = raw.lastIndexOf('}');
    let o;
    try { o = JSON.parse(raw.slice(a, z + 1)); } catch { throw new Error('Das konnte ich nicht lesen. Kopiere bitte die komplette Antwort, von der ersten bis zur letzten geschweiften Klammer.'); }
    go('papa', { tab: 'topics', edit: 'draft', draft: cleanTopic(o) });
  } catch (e) { const err = form.querySelector('.error'); err.hidden = false; err.textContent = e.message; }
};

// ---------- Papa: Einstellungen ----------
papaTabs.more = () => {
  const s = store.status, open = store.db.queue.length;
  return `<h1>Einstellungen</h1>
  <section class="panel form"><h2>Abgleich zwischen den Geräten</h2>${store.cloud ? `
    <p>${s.error ? `⚠️ ${esc(s.error)}` : s.lastSync ? `✅ Zuletzt abgeglichen um ${new Date(s.lastSync).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })} Uhr.` : 'Noch nicht abgeglichen.'}${open ? ` ${plural(open, 'Änderung wartet', 'Änderungen warten')} noch.` : ''}</p>
    <div class="actions"><button class="btn" data-act="sync">Jetzt abgleichen</button>${s.needsLogin ? '<button class="btn primary" data-act="forgetlogin">Neu anmelden</button>' : ''}<button class="btn danger" data-act="logout">Dieses Gerät abmelden</button></div>`
    : '<p>Die App speichert gerade nur auf diesem Gerät. Wie du beide iPads verbindest, steht in der ANLEITUNG.md.</p>'}</section>
  <section class="panel form"><h2>PIN</h2><div class="actions"><button class="btn" data-act="newpin">PIN ändern</button></div></section>`;
};
on.sync = async (_, b) => { b.disabled = true; await store.sync(); if (view.tab === 'more') render(); };
on.newpin = () => { store.putRecord('settings', 'settings', { ...store.settings(), pin: null }); go('setup', { pin: '' }); };
on.forgetlogin = () => go('relogin');
views.relogin = () => views.forgot().replace('data-submit="forgot"', 'data-submit="relogin"').replace('Neue PIN', 'Neu anmelden').replace('Danach kannst du eine neue PIN festlegen.', 'Dein Fortschritt auf diesem Gerät bleibt erhalten.');
submit.relogin = async (f) => {
  try { await store.login(f.get('email').trim(), f.get('password')); papa = true; go('papa', { tab: 'more' }); }
  catch (e) { view.error = e.message; render(); }
};
on.logout = async () => {
  const n = store.db.queue.length;
  if (!confirm(n ? `Achtung: ${plural(n, 'Änderung ist', 'Änderungen sind')} noch nicht hochgeladen und würden verloren gehen. Trotzdem abmelden?` : 'Dieses Gerät abmelden? Der Fortschritt bleibt in der Cloud gespeichert.')) return;
  await store.logout(); papa = false; view = { name: 'login' }; render();
};

// ---------- Los geht's ----------
render();
store.sync();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
navigator.storage?.persist?.();
