// Vilde Væddeløb – UI, netværk (Firebase RTDB) og afspilning af hændelser.
import { Board3D } from './view3d.js';
const VV = window.VV;
const $ = (id) => document.getElementById(id);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const store = { get: (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} } };

const PID = store.get('vv_pid') || (() => { const p = 'p' + Math.random().toString(36).slice(2, 10); store.set('vv_pid', p); return p; })();
const FB = { apiKey: 'AIzaSyBuFcg_sdmqAhvRAsV7qRaIUG7PnaRI9N8', authDomain: 'via-quiz.firebaseapp.com', databaseURL: 'https://via-quiz-default-rtdb.europe-west1.firebasedatabase.app', projectId: 'via-quiz', storageBucket: 'via-quiz.firebasestorage.app', messagingSenderId: '709086104953', appId: '1:709086104953:web:3eebfcef36a263857273a8' };
const ROOT = 'games/vv-'; // QuizLive-projektets skrivbare sti; vv- skiller rummene ud
const BOT_NAMES = ['Robo-Rita', 'Bit-Bent', 'Chip-Charlie', 'Data-Dorthe', 'Pixel-Per'];

const A = { mode: null, code: null, isHost: false, hostSt: null, st: null, seq: 0, lastSeq: 0, queue: [], playing: false, vpos: [], portraits: {}, room: null, botAt: 0, picked: null };
let view = null, db = null;

// ---------- opstart ----------
const fields = []; for (let i = 0; i <= VV.FIN; i++) fields[i] = VV.FIELDS[i] || null;
view = new Board3D($('c3d'), $('labels'), fields, VV.ANIMALS);
const ready = view.loadModels(VV.ANIMAL_IDS, (p) => { $('loadBar').style.width = Math.round(p * 100) + '%'; }).then(() => {
  A.portraits = view.portraits(VV.ANIMAL_IDS);
  $('loadTxt').textContent = 'Klar!';
  document.querySelector('.load').classList.add('hide');
  buildRoster();
  demoRace();
});
$('inName').value = store.get('vv_name') || '';
const urlCode = (new URLSearchParams(location.search).get('rum') || '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4);
if (urlCode) { $('joinBox').classList.remove('hide'); $('homeBtns').classList.add('hide'); $('joinCode').textContent = urlCode; }

function myName() {
  const n = $('inName').value.trim();
  if (!n) { toast('Skriv dit navn først'); $('inName').focus(); return null; }
  store.set('vv_name', n); return n;
}
function fbInit() { if (!db) { firebase.initializeApp(FB); db = firebase.database(); } return db; }

$('btnCreate').onclick = () => { const n = myName(); if (n) createRoom(n); };
$('btnJoin').onclick = () => { const n = myName(); if (n) joinRoom(urlCode, n); };
$('btnJoinCode').onclick = () => { const n = myName(); const c = $('inCode').value.toUpperCase().trim(); if (n && c.length === 4) joinRoom(c, n); else if (n) toast('Koden er 4 bogstaver'); };
$('btnLocal').onclick = () => { const n = myName(); if (n) startLocal(n); };
document.querySelectorAll('[data-open]').forEach((b) => (b.onclick = () => show($(b.dataset.open), true)));
document.querySelectorAll('[data-close]').forEach((b) => (b.onclick = () => show($(b.dataset.close), false)));
$('rules').onclick = (e) => { if (e.target.id === 'rules') show($('rules'), false); };

function show(el, on) { el.classList.toggle('show', !!on); }
function only(id) { ['home', 'lobby', 'pick', 'result'].forEach((s) => show($(s), s === id)); }
function toast(t) { const e = $('toast'); e.textContent = t; e.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => e.classList.remove('show'), 2200); }
function ticker(t) { const d = document.createElement('div'); d.className = 'tk'; d.textContent = t; $('ticker').prepend(d); setTimeout(() => d.remove(), 6000); while ($('ticker').children.length > 6) $('ticker').lastChild.remove(); }

// ---------- rum ----------
function randCode() { const L = 'ABCDEFGHJKLMNPQRSTUVWXYZ'; let s = ''; for (let i = 0; i < 4; i++) s += L[Math.floor(Math.random() * L.length)]; return s; }
async function createRoom(name) {
  fbInit();
  let code;
  for (let k = 0; k < 6; k++) { code = randCode(); const s = await db.ref(ROOT + code + '/host').get(); if (!s.exists()) break; }
  A.mode = 'net'; A.code = code; A.isHost = true;
  A.hostSt = VV.create({ races: 3 });
  VV.addPlayer(A.hostSt, PID, name);
  A.room = db.ref(ROOT + code);
  await A.room.set({ host: PID, created: firebase.database.ServerValue.TIMESTAMP, seq: 0, st: JSON.stringify(A.hostSt) });
  store.set('vv_room', code);
  history.replaceState(null, '', '?rum=' + code);
  listen(JSON.parse(JSON.stringify(A.hostSt)), 0);
  hostListen();
}
async function joinRoom(code, name) {
  fbInit();
  const ref = db.ref(ROOT + code);
  const snap = await ref.get();
  if (!snap.exists() || !snap.val().st) { toast('Rummet findes ikke'); return; }
  const v = snap.val();
  A.mode = 'net'; A.code = code; A.room = ref; A.isHost = v.host === PID;
  history.replaceState(null, '', '?rum=' + code);
  const st = JSON.parse(v.st);
  if (A.isHost) { A.hostSt = JSON.parse(v.st); A.seq = v.seq || 0; hostListen(); }
  else if (!st.players.find((p) => p.id === PID)) ref.child('act').push({ pid: PID, a: { t: 'join', name } });
  listen(st, v.seq || 0);
}
function listen(st, seq) {
  A.st = st; A.lastSeq = seq;
  snapView();
  renderUI();
  A.room.child('ev').on('child_added', (s) => {
    const n = +s.key; if (n <= A.lastSeq) return;
    A.lastSeq = n;
    const b = JSON.parse(s.val());
    enqueue(b);
  });
}
function hostListen() {
  A.room.child('act').on('child_added', (s) => {
    const v = s.val(); s.ref.remove();
    if (v && v.a) hostHandle(v.pid, v.a);
  });
  setInterval(botTick, 350);
}

// ---------- vært: anvend handling ----------
function hostHandle(pid, a) {
  const st = A.hostSt;
  let r;
  if (a.t === 'join') { if (st.phase !== 'lobby') return; r = VV.addPlayer(st, pid, a.name, false); r.events = [{ k: 'joined', name: a.name }]; }
  else if (a.t === 'bot') { if (pid !== PID) return; const nb = st.players.filter((p) => p.bot).length; r = VV.addPlayer(st, 'bot' + Date.now().toString(36), BOT_NAMES[nb % BOT_NAMES.length], true); r.events = []; }
  else if (a.t === 'botDel') { if (pid !== PID) return; const b = st.players.filter((p) => p.bot).pop(); if (b) VV.removePlayer(st, b.id); r = { ok: true, events: [] }; }
  else if (a.t === 'races') { if (pid !== PID || st.phase !== 'lobby') return; st.opts.races = a.n; r = { ok: true, events: [] }; }
  else if (a.t === 'start' || a.t === 'again') { if (pid !== PID) return; r = VV.start(st); }
  else r = VV.act(st, pid, a);
  if (!r || !r.ok) { if (r && r.err && pid === PID) toast(r.err); if (r && r.err) console.warn(r.err); return; }
  publish(r.events || []);
}
function publish(events) {
  A.seq++;
  const stJ = JSON.stringify(A.hostSt);
  const batch = { e: events, st: JSON.parse(stJ) };
  if (A.mode === 'local') { enqueue(batch); return; }
  const up = { seq: A.seq, st: stJ };
  up['ev/' + A.seq] = JSON.stringify(batch);
  if (A.seq > 40) up['ev/' + (A.seq - 40)] = null;
  A.room.update(up);
}
function send(a) {
  if (A.mode === 'local' || A.isHost) hostHandle(PID, a);
  else A.room.child('act').push({ pid: PID, a });
}
function botTick() {
  const st = A.hostSt; if (!st || A.playing || A.queue.length || performance.now() < A.botAt) return;
  for (const pid of VV.whoActs(st)) {
    const p = st.players.find((x) => x.id === pid);
    if (p && p.bot) { A.botAt = performance.now() + 450; hostHandle(pid, VV.botAction(st, pid)); return; }
  }
}

// ---------- lokalt spil ----------
function startLocal(name) {
  A.mode = 'local'; A.isHost = true; A.code = null;
  A.hostSt = VV.create({ races: 3 });
  VV.addPlayer(A.hostSt, PID, name);
  for (let i = 0; i < 3; i++) VV.addPlayer(A.hostSt, 'bot' + i, BOT_NAMES[i], true);
  A.st = JSON.parse(JSON.stringify(A.hostSt));
  setInterval(botTick, 350);
  hostHandle(PID, { t: 'start' });
}

// ---------- afspilning ----------
function enqueue(b) { A.queue.push(b); pump(); }
async function pump() {
  if (A.playing) return;
  A.playing = true; renderActions();
  try {
    while (A.queue.length) {
      const b = A.queue.shift();
      for (const e of b.e) { try { await playEvent(e, b.st); } catch (err) { console.warn(err); } }
      A.st = b.st;
      if (b.st.race) A.vpos = b.st.race.racers.map((r) => r.pos);
      renderUI();
    }
  } finally { A.playing = false; renderUI(); }
}
const rname = (st, i) => VV.ANIMALS[st.race.racers[i].a].navn;
const pname = (st, pid) => (st.players.find((p) => p.id === pid) || {}).name || '?';
const pcol = (st, pid) => (st.players.find((p) => p.id === pid) || {}).color || '#888';

async function playEvent(e, st) {
  switch (e.k) {
    case 'joined': ticker(`${e.name} er med`); break;
    case 'picked': if (e.p !== PID) ticker(`${pname(st, e.p)} har valgt`); break;
    case 'reveal': await showReveal(st, e.picks); break;
    case 'raceStart': {
      await ready;
      only(null);
      view.setRacers(e.racers.map((r) => ({ a: r.a, color: pcol(st, r.p) })));
      A.vpos = e.racers.map(() => 0); view.setWeb(null);
      A.raceRacers = e.racers;
      renderRacerBar(st, e.racers.map((r) => ({ a: r.a, p: r.p, pos: 0, done: false })));
      $('hud').classList.remove('hide');
      view.float(null, `Løb ${e.no}!`, 'big', new A3(0, 1.4, 0));
      await wait(1200); break;
    }
    case 'turn': {
      view.focus = e.r; A.turnR = e.r;
      highlightTurn(st, e.r);
      $('status').textContent = st.race.racers[e.r].p === PID ? 'Din tur!' : `${pname(st, st.race.racers[e.r].p)}s tur · ${rname(st, e.r)}`;
      await wait(120); break;
    }
    case 'dice': {
      $('actions').innerHTML = '';
      if (e.note === 'valgt') { view.float(e.r, `Valgt: ${e.v}`, 'good big'); await wait(700); break; }
      const wp = await view.rollDice(e.d, e.r);
      view.float(null, e.note ? `${e.d.join(' + ')} → ${e.v} (${e.note})` : String(e.v), 'big', wp.setY(wp.y + 0.6));
      await wait(500); break;
    }
    case 'move': {
      A.vpos[e.r] = e.to;
      if (e.kind === 'mud') view.float(e.r, 'Mudder! −2', 'bad');
      await view.moveFig(e.r, e.from, e.to, e.kind, A.vpos);
      updateRacerPos(e.r, e.to);
      break;
    }
    case 'fx': {
      if (e.r !== null && e.r !== undefined) view.float(e.r, e.txt, e.anim === 'attack' ? 'bad' : 'good');
      ticker(e.txt);
      if (e.anim && e.r !== null && e.r !== undefined) await view.anim(e.r, e.anim); else await wait(600);
      break;
    }
    case 'coin': view.float(e.r, (e.n > 0 ? '+' : '') + e.n + ' mønt', e.n > 0 ? 'coin' : 'bad'); ticker(`${rname(st, e.r)}: ${e.n > 0 ? '+' : ''}${e.n} mønt (${e.txt})`); await wait(450); break;
    case 'field': if (e.f === 'wind') view.float(e.r, 'Medvind!', 'good'); else if (e.f === 'ice') view.float(e.r, 'Is! Glider …', 'good'); await wait(200); break;
    case 'web': view.setWeb(e.pos); if (e.pos !== null) await wait(300); break;
    case 'finish': view.float(e.r, `${e.place}. plads!`, 'good big'); ticker(`${rname(st, e.r)} er i mål som nr. ${e.place}`); await view.finishFig(e.r, e.place); markDone(e.r, e.place); break;
    case 'raceEnd': view.hideDice(); await wait(1200); break;
    case 'gameOver': break;
    case 'hands': view.hideDice(); renderOver.done = false; break;
  }
}
class A3 { constructor(x, y, z) { this.x = x; this.y = y; this.z = z; } clone() { return new A3(this.x, this.y, this.z); } }

function snapView() {
  const st = A.st;
  if (st && st.race && (st.phase === 'race' || st.phase === 'raceEnd')) {
    ready.then(() => {
      view.setRacers(st.race.racers.map((r) => ({ a: r.a, color: pcol(st, r.p) })));
      A.vpos = st.race.racers.map((r) => r.pos);
      view.layout(A.vpos, true); view.setWeb(st.race.web);
      renderRacerBar(st, st.race.racers);
      $('hud').classList.remove('hide');
    });
  }
}

// ---------- UI ----------
function renderUI() {
  const st = A.st; if (!st) return;
  renderScores(st);
  if (A.playing) { renderActions(); return; }
  const me = st.players.find((p) => p.id === PID);
  if (st.phase === 'lobby') { only('lobby'); renderLobby(st); return; }
  if (st.phase === 'pick') { only('pick'); renderPick(st, me); return; }
  if (st.phase === 'race') { only(null); $('hud').classList.remove('hide'); renderActions(); return; }
  if (st.phase === 'raceEnd') { only('result'); renderRaceEnd(st); return; }
  if (st.phase === 'over') { only('result'); renderOver(st); return; }
}
function renderLobby(st) {
  $('lobCode').textContent = A.code || '—';
  const url = location.origin + location.pathname + '?rum=' + A.code;
  $('shareUrl').textContent = url;
  $('lobPlayers').innerHTML = st.players.map((p) => `<li><span class="dot" style="background:${p.color}"></span>${esc(p.name)}<span class="who">${p.bot ? 'computer' : p.id === PID ? 'dig' : ''}${st.players[0].id === p.id ? ' · vært' : ''}</span></li>`).join('');
  $('hostCtl').classList.toggle('hide', !A.isHost); $('lobWait').classList.toggle('hide', A.isHost);
  document.querySelectorAll('#segRaces button').forEach((b) => b.classList.toggle('on', +b.dataset.r === st.opts.races));
  $('btnStart').disabled = st.players.length < 2;
  $('btnStart').textContent = st.players.length < 2 ? 'Mindst 2 spillere' : `Start spillet (${st.players.length} spillere)`;
}
$('btnShare').onclick = async () => {
  const url = location.origin + location.pathname + '?rum=' + A.code;
  try { if (navigator.share) { await navigator.share({ title: 'Vilde Væddeløb', text: `Kom og spil Vilde Væddeløb med mig! Rum ${A.code}`, url }); return; } } catch (e) { if (e.name === 'AbortError') return; }
  try { await navigator.clipboard.writeText(url); toast('Link kopieret'); } catch (e) { prompt('Kopiér linket:', url); }
};
$('btnBot').onclick = () => send({ t: 'bot' });
$('btnBotDel').onclick = () => send({ t: 'botDel' });
$('btnStart').onclick = () => send({ t: 'start' });
document.querySelectorAll('#segRaces button').forEach((b) => (b.onclick = () => send({ t: 'races', n: +b.dataset.r })));

function cardHTML(a, extra) {
  const m = VV.ANIMALS[a];
  return `<div class="card ${extra || ''}" data-a="${a}"><img src="${A.portraits[a] || ''}" alt=""><div class="nm">${m.navn}</div><div class="ev">${m.evne}</div><div class="tx">${m.txt}</div></div>`;
}
function renderPick(st, me) {
  $('pickTitle').textContent = `Løb ${st.raceNo + 1} af ${st.opts.races}: vælg dit dyr`;
  const waiting = st.pending ? st.pending.waiting : [];
  const hand = me ? st.hands[PID] : null;
  if (hand && waiting.includes(PID)) {
    $('hand').className = 'hand' + (hand.length === 3 ? ' three' : '');
    $('hand').innerHTML = hand.map((a) => cardHTML(a, A.picked === a ? 'sel' : '')).join('');
    $('hand').querySelectorAll('.card').forEach((c) => (c.onclick = () => { A.picked = c.dataset.a; send({ t: 'pick', a: c.dataset.a }); $('hand').querySelectorAll('.card').forEach((x) => x.classList.toggle('sel', x === c)); $('pickWait').textContent = 'Valgt! Venter på de andre …'; }));
    $('pickWait').textContent = '';
  } else {
    const mine = st.picks[PID];
    $('hand').className = 'hand';
    $('hand').innerHTML = mine ? cardHTML(mine, 'sel') : '';
    $('pickWait').textContent = waiting.length ? 'Venter på: ' + waiting.map((p) => pname(st, p)).join(', ') : '';
  }
}
async function showReveal(st, picks) {
  await ready;
  only('result');
  $('resTitle').textContent = 'Dyrene er valgt!';
  $('resBody').innerHTML = '<div class="reveal">' + st.players.map((p, k) => `<div style="animation-delay:${k * 0.15}s">${cardHTML(picks[p.id]).replace('<div class="nm">', `<div style="color:${p.color};font-weight:700">${esc(p.name)}</div><div class="nm">`)}</div>`).join('') + '</div>';
  $('resBtns').innerHTML = '';
  A.picked = null;
  await wait(2600 + st.players.length * 150);
}
function renderRaceEnd(st) {
  const res = st.results[st.results.length - 1] || [];
  $('resTitle').textContent = `Løb ${st.raceNo} af ${st.opts.races} er slut`;
  $('resBody').innerHTML = '<table class="res">' + res.map((r) => `<tr><td>${r.place}.</td><td><img src="${A.portraits[r.a] || ''}"> ${VV.ANIMALS[r.a].navn}</td><td style="color:${pcol(st, r.p)};font-weight:700">${esc(pname(st, r.p))}</td><td class="n">+${r.pts} p</td><td class="n">${r.coins >= 0 ? '+' : ''}${r.coins} 🪙</td></tr>`).join('') + '</table>' +
    '<h3>Stillingen</h3><table class="res">' + VV.standings(st).map((s, k) => `<tr><td>${k + 1}.</td><td style="color:${pcol(st, s.id)};font-weight:700">${esc(s.name)}</td><td class="n">${s.pts} p</td><td class="n">${s.coins} 🪙</td><td class="n">${s.total}</td></tr>`).join('') + '</table>';
  const mine = st.pending && st.pending.type === 'next' && st.pending.pid === PID;
  const last = st.raceNo >= st.opts.races;
  $('resBtns').innerHTML = mine ? `<button class="btn prim" id="btnNext">${last ? 'Se vinderen' : 'Næste løb'}</button>` : `<p class="mute">Venter på ${esc(pname(st, st.pending && st.pending.pid))} …</p>`;
  if (mine) $('btnNext').onclick = () => { $('btnNext').disabled = true; send({ t: 'next' }); };
}
function renderOver(st) {
  const s = VV.standings(st);
  $('resTitle').textContent = `${s[0].name} vinder!`;
  const h = [70, 110, 50];
  const order = [1, 0, 2].filter((k) => s[k]);
  $('resBody').innerHTML = '<div class="podium">' + order.map((k) => `<div style="background:${pcol(st, s[k].id)};height:${h[order.indexOf(k)] + 40}px">${k + 1}.<br>${esc(s[k].name)}<br>${s[k].total} p</div>`).join('') + '</div>' +
    '<table class="res">' + s.map((x, k) => `<tr><td>${k + 1}.</td><td style="color:${pcol(st, x.id)};font-weight:700">${esc(x.name)}</td><td class="n">${x.pts} p</td><td class="n">${x.coins} 🪙</td><td class="n"><b>${x.total}</b></td></tr>`).join('') + '</table>';
  $('resBtns').innerHTML = A.isHost ? '<button class="btn prim" id="btnAgain">Spil igen</button>' : '<p class="mute">Tak for spillet!</p>';
  if (A.isHost) $('btnAgain').onclick = () => send({ t: 'again' });
  if (!renderOver.done) { renderOver.done = true; view.confetti({ x: 0, y: 0, z: 0, clone() { return this; } }, 120); }
}
function renderScores(st) {
  const turnP = st.race && st.pending && st.pending.pid;
  $('raceNo').textContent = st.phase === 'lobby' ? '' : `Løb ${Math.min(st.raceNo + (st.phase === 'race' || st.phase === 'pick' ? 1 : 0), st.opts.races)}/${st.opts.races}`;
  $('scores').innerHTML = st.players.map((p) => `<div class="sc ${p.id === turnP && st.phase === 'race' ? 'turn' : ''}"><span class="dot" style="background:${p.color}"></span>${esc(p.name)} <b>${p.pts + p.coins}</b><span class="cn">${p.coins}🪙</span></div>`).join('');
}
function renderRacerBar(st, racers) {
  $('racerBar').innerHTML = racers.map((r, i) => `<div class="rc" data-i="${i}" style="border-color:transparent"><img src="${A.portraits[r.a] || ''}" style="box-shadow:inset 0 0 0 3px ${pcol(st, r.p)}"><span>${VV.ANIMALS[r.a].navn}</span><span class="ps" id="ps${i}">${r.done ? r.place + '.' : 'felt ' + r.pos}</span></div>`).join('');
  $('racerBar').querySelectorAll('.rc').forEach((el) => (el.onclick = () => { const r = racers[+el.dataset.i]; const m = VV.ANIMALS[r.a]; toast(`${m.navn} (${pname(A.st, r.p)}): ${m.evne}. ${m.txt}`); toast.t && clearTimeout(toast.t); toast.t = setTimeout(() => $('toast').classList.remove('show'), 5000); }));
}
function updateRacerPos(i, pos) { const e = $('ps' + i); if (e) e.textContent = pos >= VV.FIN ? 'mål' : 'felt ' + pos; }
function markDone(i, place) { const e = $('ps' + i); if (e) e.textContent = place + '. 🏁'; const rc = document.querySelector(`.rc[data-i="${i}"]`); if (rc) rc.classList.add('done'); }
function highlightTurn(st, ri) { document.querySelectorAll('.rc').forEach((el) => el.classList.toggle('turn', +el.dataset.i === ri)); const p = st.race.racers[ri].p; document.querySelectorAll('.sc').forEach((el, k) => el.classList.toggle('turn', st.players[k] && st.players[k].id === p)); }

function renderActions() {
  const st = A.st, box = $('actions');
  if (!st || st.phase !== 'race') { box.innerHTML = ''; return; }
  if (A.playing) { box.innerHTML = ''; return; }
  const pe = st.pending;
  if (!pe) { box.innerHTML = ''; return; }
  const race = st.race, r = race.racers[pe.ri];
  highlightTurn(st, pe.ri);
  view.focus = pe.ri;
  if (pe.pid !== PID) { $('status').textContent = `${pname(st, pe.pid)}s tur · ${VV.ANIMALS[r.a].navn}${pe.type === 'spit' ? ' sigter …' : ''}`; box.innerHTML = ''; return; }
  const nm = (i) => `${VV.ANIMALS[race.racers[i].a].navn} (${esc(pname(st, race.racers[i].p))})`;
  if (pe.type === 'roll') {
    $('status').textContent = `Din tur · ${VV.ANIMALS[r.a].navn} på felt ${r.pos}`;
    let h = '<button class="btn prim roll" data-a="roll">🎲 Slå</button>';
    if (pe.opts.charge) h += pe.opts.charge.map((i) => `<button class="btn" data-a="charge" data-t="${i}">Storm mod ${nm(i)}</button>`).join('');
    if (pe.opts.choose) h += `<div class="row" style="flex-basis:100%"><span class="mute" style="color:#fff;flex:1.3;font-size:14px">Vælg selv (${2 - (r.f.chose || 0)}×):</span>${[1, 2, 3, 4, 5, 6].map((v) => `<button class="btn num" data-a="choose" data-v="${v}">${v}</button>`).join('')}</div>`;
    box.innerHTML = h;
  } else if (pe.type === 'spit') {
    $('status').textContent = 'Spyt på en figur foran dig?';
    box.innerHTML = pe.opts.targets.map((i) => `<button class="btn prim" data-a="spit" data-t="${i}">Spyt på ${nm(i)}</button>`).join('') + '<button class="btn" data-a="spit">Lad være</button>';
  }
  box.querySelectorAll('button[data-a]').forEach((b) => (b.onclick = () => {
    box.innerHTML = '';
    const a = b.dataset.a;
    if (a === 'roll') send({ t: 'roll' });
    else if (a === 'charge') send({ t: 'charge', target: +b.dataset.t });
    else if (a === 'choose') send({ t: 'choose', v: +b.dataset.v });
    else if (a === 'spit') send({ t: 'spit', target: b.dataset.t === undefined ? null : +b.dataset.t });
  }));
}

function buildRoster() {
  $('roster').innerHTML = VV.ANIMAL_IDS.map((a) => { const m = VV.ANIMALS[a]; return `<div><img src="${A.portraits[a]}" alt=""><span><b>${m.navn}</b> · ${m.evne}<br>${m.txt}</span></div>`; }).join('');
}
// lille fremvisning på forsiden: alle figurer på startfeltet
function demoRace() {
  if (A.mode) return;
  const ids = ['fox', 'bull', 'frog', 'husky', 'alpaca', 'wasp'];
  view.setRacers(ids.map((a, i) => ({ a, color: VV.COLORS[i] })));
  view.layout([0, 3, 7, 12, 18, 25], true);
}
window.__vv = A;
