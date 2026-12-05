/* Vilde Væddeløb – regelmotor (ren JS, ingen DOM). Bruges af browseren og af tools/sim.js i Node.
   act(state, pid, action) -> {ok, err, events}; muterer state. Alt tilfældigt via state.seed (deterministisk). */
(function (root) {
  'use strict';
  const FIN = 31;                       // mål: felt 31 (start 0, felter 1–30)
  const FIELDS = { 4: 'coin', 7: 'wind', 10: 'coin', 13: 'mud', 15: 'ice', 17: 'coin', 20: 'wind', 23: 'coin', 26: 'mud', 28: 'coin' };
  const PLACE_PTS = [5, 3, 2, 1, 0, 0];
  const FIELD_INFO = {
    coin: { navn: 'Mønt', txt: '+1 mønt' }, wind: { navn: 'Medvind', txt: '2 felter frem' },
    mud: { navn: 'Mudder', txt: '2 felter tilbage' }, ice: { navn: 'Is', txt: 'glid til næste ledige felt' },
  };

  const ANIMALS = {
    fox:         { navn: 'Ræven',       evne: 'Mønttyv',      txt: 'Lander du på et felt med en anden figur, stjæler du 1 mønt fra dens ejer.' },
    wolf:        { navn: 'Ulven',       evne: 'Jæger',        txt: '+1 for hver figur 1–3 felter foran dig, når du slår (højst +2).' },
    horse:       { navn: 'Hesten',      evne: 'Galop',        txt: 'Slår du 5 eller 6, får du +2. Slår du 1, snubler du og står stille.' },
    white_horse: { navn: 'Skimlen',     evne: 'Heldig',       txt: 'To gange pr. løb må du selv vælge dit slag (1–6).' },
    deer:        { navn: 'Rådyret',     evne: 'Sky',          txt: 'Når en anden figur løber forbi dig, springer du 2 felter frem (én gang pr. runde).' },
    stag:        { navn: 'Kronhjorten', evne: 'Brøl',         txt: 'Slår du 6, ryger alle figurer 1–3 felter foran dig 1 tilbage, og du slår igen.' },
    bull:        { navn: 'Tyren',       evne: 'Stormløb',     txt: 'I stedet for at slå kan du storme hen til en figur 1–5 felter foran dig. Den ryger 3 tilbage.' },
    cow:         { navn: 'Koen',        evne: 'Malkepenge',   txt: 'Slår du 1, får du 1 mønt og løber alligevel 3 felter.' },
    donkey:      { navn: 'Æslet',       evne: 'Stædig',       txt: 'Kan aldrig flyttes tilbage og får +2, når du er sidst. Slår du 6, gider du ikke (0), men næste slag tæller dobbelt.' },
    alpaca:      { navn: 'Alpakaen',    evne: 'Spyt',         txt: 'Efter dit træk må du spytte på en figur 1–4 felter foran dig. Den ryger 2 felter tilbage, og du hopper 1 frem.' },
    husky:       { navn: 'Huskyen',     evne: 'Slæde',        txt: '+1, når du løber forbi andre figurer. Mudder bremser dig ikke, og is giver 3 ekstra.' },
    shiba_inu:   { navn: 'Shibaen',     evne: 'Begejstret',   txt: 'Hver gang en anden figur får mønter, løber du 1 felt frem.' },
    frog:        { navn: 'Frøen',       evne: 'Kvæk',         txt: 'Slår du 3, hopper du 6. Mudder sender dig 3 frem i stedet for 2 tilbage.' },
    rat:         { navn: 'Rotten',      evne: 'Skraldejæger', txt: 'Flytter højst 5. Lander du hos andre figurer, får du 1 mønt.' },
    snake:       { navn: 'Slangen',     evne: 'Bid',          txt: 'Ender en anden figur sit træk på dit felt eller lige foran dig, bider du: den ryger 3 felter tilbage.' },
    spider:      { navn: 'Edderkoppen', evne: 'Spind',        txt: 'Efter dit træk spinder du et net på dit felt. Den næste, der løber ind i det, sidder fast dér.' },
    wasp:        { navn: 'Hvepsen',     evne: 'Flyver',       txt: 'Slår 2 terninger og flytter den højeste minus 1. Mudder, is og andres evner rammer dig ikke.' },
  };
  const ANIMAL_IDS = Object.keys(ANIMALS);
  const COLORS = ['#e63946', '#2a9df4', '#f4a300', '#2bb673', '#9b5de5', '#ff6fb5'];

  // ---------- RNG ----------
  function rnd(st) { // mulberry32
    let t = (st.seed = (st.seed + 0x6D2B79F5) >>> 0);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
  const die = (st) => 1 + Math.floor(rnd(st) * 6);
  function shuffle(st, a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd(st) * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

  // ---------- opret ----------
  function create(opts) {
    opts = opts || {};
    return {
      v: 1, seed: (opts.seed >>> 0) || ((Math.random() * 4294967296) >>> 0),
      phase: 'lobby', opts: { races: opts.races || 3 },
      players: [], raceNo: 0, hands: {}, picks: {}, race: null, pending: null, results: [], evSeq: 0,
    };
  }
  function addPlayer(st, id, name, bot) {
    if (st.phase !== 'lobby') return { ok: false, err: 'Spillet er i gang' };
    if (st.players.find((p) => p.id === id)) return { ok: true };
    if (st.players.length >= 6) return { ok: false, err: 'Der er allerede 6 spillere' };
    const used = st.players.map((p) => p.color);
    st.players.push({ id, name: String(name || 'Spiller').slice(0, 16), bot: !!bot, color: COLORS.find((c) => !used.includes(c)), pts: 0, coins: 0, used: [] });
    return { ok: true };
  }
  function removePlayer(st, id) {
    if (st.phase !== 'lobby') return;
    st.players = st.players.filter((p) => p.id !== id);
  }
  const P = (st, pid) => st.players.find((p) => p.id === pid);
  const score = (p) => p.pts + p.coins;

  // ---------- faser ----------
  function start(st) {
    if (st.players.length < 2) return { ok: false, err: 'Mindst 2 spillere' };
    st.raceNo = 0; st.results = [];
    st.players.forEach((p) => { p.pts = 0; p.coins = 0; p.used = []; });
    const ev = [];
    dealHands(st, ev);
    return { ok: true, events: ev };
  }
  function dealHands(st, ev) {
    st.phase = 'pick'; st.race = null; st.picks = {}; st.hands = {};
    const n = st.players.length, h = n * 3 <= ANIMAL_IDS.length ? 3 : 2;
    let pool = shuffle(st, ANIMAL_IDS.slice());
    for (const p of st.players) {
      const fresh = pool.filter((a) => !p.used.includes(a));
      const take = (fresh.length >= h ? fresh : pool).slice(0, h);
      pool = pool.filter((a) => !take.includes(a));
      st.hands[p.id] = take;
    }
    st.pending = { type: 'pick', waiting: st.players.map((p) => p.id) };
    ev.push({ k: 'hands', race: st.raceNo + 1 });
  }
  function startRace(st, ev) {
    const n = st.players.length, first = st.raceNo % n;
    const order = [];
    for (let i = 0; i < n; i++) order.push(st.players[(first + i) % n].id);
    st.race = {
      racers: order.map((pid) => ({ a: st.picks[pid], p: pid, pos: 0, done: false, place: 0, coins: 0, f: {} })),
      turn: 0, finished: [], web: null, turns: 0,
    };
    st.players.forEach((p) => p.used.push(st.picks[p.id]));
    st.phase = 'race';
    ev.push({ k: 'raceStart', no: st.raceNo + 1, racers: st.race.racers.map((r) => ({ a: r.a, p: r.p })) });
    beginTurn(st, ev);
  }

  // ---------- hjælpere ----------
  const R = (st) => st.race;
  const name = (st, ri) => ANIMALS[R(st).racers[ri].a].navn;
  const isA = (st, ri, a) => R(st).racers[ri].a === a;
  const active = (st) => R(st).racers.map((r, i) => i).filter((i) => !R(st).racers[i].done);
  const at = (st, pos, except) => active(st).filter((i) => i !== except && R(st).racers[i].pos === pos);

  function say(ev, txt, ri, anim) { ev.push({ k: 'fx', r: ri, txt, anim: anim || null }); }

  function addCoins(st, ri, n, why, ev) {
    if (!n) return;
    const r = R(st).racers[ri], p = P(st, r.p);
    const real = n < 0 ? -Math.min(p.coins, -n) : n;
    if (!real) return;
    p.coins += real; r.coins += real;
    ev.push({ k: 'coin', r: ri, n: real, txt: why });
    if (real > 0) for (const si of active(st)) if (si !== ri && isA(st, si, 'shiba_inu')) {
      say(ev, `${name(st, si)} bliver begejstret og løber 1 frem`, si, 'happy');
      shift(st, si, 1, 'bonus', ev);
    }
  }
  // flyt uden udløsere (evner, felter). d>0 frem, d<0 tilbage. Returnerer faktisk flytning.
  function shift(st, ri, d, kind, ev, opt) {
    const r = R(st).racers[ri];
    if (r.done || !d) return 0;
    if (d < 0 && isA(st, ri, 'donkey')) { say(ev, `${name(st, ri)} nægter at gå baglæns`, ri, 'attack'); return 0; }
    const from = r.pos;
    r.pos = Math.max(0, Math.min(FIN, r.pos + d));
    if (r.pos === from) return 0;
    ev.push({ k: 'move', r: ri, from, to: r.pos, kind });
    if (r.pos >= FIN) finish(st, ri, ev);
    return r.pos - from;
  }
  const immune = (st, ri) => isA(st, ri, 'wasp'); // mod andres evner og felter
  function finish(st, ri, ev) {
    const r = R(st).racers[ri];
    if (r.done) return;
    r.done = true; R(st).finished.push(ri); r.place = R(st).finished.length;
    ev.push({ k: 'finish', r: ri, place: r.place });
  }

  // ---------- tur ----------
  function beginTurn(st, ev) {
    const race = R(st);
    if (raceOver(st)) return endRace(st, ev);
    const order = race.racers;
    let guard = 0;
    while (order[race.turn].done && guard++ < 10) race.turn = (race.turn + 1) % order.length;
    const ri = race.turn, r = order[ri];
    race.turns++;
    const opts = {};
    if (r.a === 'bull') {
      const t = active(st).filter((i) => i !== ri && !immune(st, i) && order[i].pos - r.pos >= 1 && order[i].pos - r.pos <= 5);
      if (t.length) opts.charge = t;
    }
    if (r.a === 'white_horse' && (r.f.chose || 0) < 2) opts.choose = true;
    if (r.a === 'deer') r.f.scared = false;
    st.pending = { type: 'roll', pid: r.p, ri, opts };
    ev.push({ k: 'turn', r: ri });
  }
  function raceOver(st) {
    const race = R(st), n = race.racers.length;
    return race.finished.length >= (n <= 2 ? 1 : 2) || active(st).length === 0 || race.turns > 400;
  }
  function nextTurn(st, ev) {
    const race = R(st);
    race.turn = (race.turn + 1) % race.racers.length;
    beginTurn(st, ev);
  }

  function doRoll(st, ri, action, ev) {
    const r = R(st).racers[ri];
    let dice, v, note = '';
    if (action.t === 'choose') {
      v = Math.max(1, Math.min(6, action.v | 0)); dice = [v]; r.f.chose = (r.f.chose || 0) + 1; note = 'valgt';
      say(ev, `${name(st, ri)} vælger selv: ${v}`, ri, 'happy');
    } else if (r.a === 'wasp') {
      dice = [die(st), die(st)]; v = Math.max(1, Math.max(...dice) - 1); note = 'højeste − 1';
    } else {
      dice = [die(st)]; v = dice[0];
    }
    const d0 = dice[0];
    const mods = [];
    if (action.t !== 'choose') {
      if (r.a === 'horse') { if (d0 >= 5) { v += 2; mods.push('galop +2'); } else if (d0 === 1) { v = 0; mods.push('snubler'); } }
      if (r.a === 'frog' && d0 === 3) { v = 6; mods.push('kvæk: 6'); }
      if (r.a === 'rat' && v > 5) { v = 5; mods.push('højst 5'); }
      if (r.a === 'cow' && d0 === 1) { v = 3; mods.push('malkepenge: 3'); }
      if (r.a === 'stag' && d0 === 6) { const d2 = die(st); dice.push(d2); v = 6 + d2; mods.push('brøl + slår igen'); }
      if (r.a === 'donkey') {
        if (r.f.dbl) { v *= 2; r.f.dbl = false; mods.push('dobbelt'); if (d0 === 6) { /* tæller dobbelt, ingen ny vægring */ } }
        else if (d0 === 6) { v = 0; r.f.dbl = true; mods.push('gider ikke'); }
      }
    }
    if (r.a === 'donkey' && active(st).every((i) => i === ri || R(st).racers[i].pos >= r.pos) && active(st).some((i) => i !== ri && R(st).racers[i].pos > r.pos)) { v += 2; mods.push('sidst +2'); }
    if (r.a === 'wolf') {
      const k = Math.min(2, active(st).filter((i) => i !== ri && R(st).racers[i].pos - r.pos >= 1 && R(st).racers[i].pos - r.pos <= 3).length);
      if (k) { v += k; mods.push(`jagt +${k}`); }
    }
    ev.push({ k: 'dice', r: ri, d: dice, v, note: [note].concat(mods).filter(Boolean).join(', ') });
    if (r.a === 'cow' && action.t !== 'choose' && d0 === 1) addCoins(st, ri, 1, 'Malkepenge', ev);
    if (r.a === 'stag' && action.t !== 'choose' && d0 === 6) {
      say(ev, `${name(st, ri)} brøler!`, ri, 'attack');
      for (const i of active(st)) if (i !== ri && !immune(st, i) && R(st).racers[i].pos - r.pos >= 1 && R(st).racers[i].pos - r.pos <= 3) shift(st, i, -1, 'push', ev);
    }
    return v;
  }

  // hovedtræk: trin for trin; net, passeringer, landing, felter, reaktioner
  function mainMove(st, ri, v, ev, kind) {
    const race = R(st), r = race.racers[ri];
    const from = r.pos;
    let to = from, caught = false;
    for (let s = 0; s < v; s++) {
      to++;
      if (to >= FIN) { to = FIN; break; }
      if (race.web === to && r.a !== 'spider' && !immune(st, ri)) { caught = true; break; }
    }
    const passed = active(st).filter((i) => i !== ri && race.racers[i].pos > from && race.racers[i].pos < to);
    if (to !== from) ev.push({ k: 'move', r: ri, from, to, kind: kind || 'main' });
    r.pos = to;
    if (caught) { race.web = null; ev.push({ k: 'web', pos: null }); say(ev, `${name(st, ri)} sidder fast i spindet`, ri, 'hit'); }
    if (to >= FIN) { finish(st, ri, ev); return; }
    const landedOn = at(st, to, ri);
    // ræv: stjæl
    if (r.a === 'fox') {
      const victim = landedOn.find((i) => !immune(st, i) && P(st, race.racers[i].p).coins > 0 && race.racers[i].p !== r.p);
      if (victim !== undefined) {
        addCoins(st, victim, -1, `${name(st, ri)} stjæler en mønt`, ev);
        addCoins(st, ri, 1, 'Mønttyv', ev);
      }
    }
    // husky: +1 pr. passeret
    if (r.a === 'husky' && passed.length) {
      say(ev, `${name(st, ri)} trækker fra: +1`, ri, 'happy');
      shift(st, ri, 1, 'bonus', ev);
      if (r.done) return;
    }
    // rådyr bliver skræmt
    for (const i of passed) if (isA(st, i, 'deer') && !race.racers[i].done && !race.racers[i].f.scared) {
      race.racers[i].f.scared = true;
      say(ev, `${name(st, i)} bliver forskrækket og springer 2 frem`, i, 'jump');
      shift(st, i, 2, 'bonus', ev);
    }
    if (r.done) return;
    // felt
    landField(st, ri, ev);
    if (r.done) return;
    const here = at(st, r.pos, ri);
    // kronhjort
    // rotte
    if (r.a === 'rat' && here.length) addCoins(st, ri, 1, 'Skraldejæger', ev);
    // slange bider
    for (const si of active(st)) if (si !== ri && isA(st, si, 'snake') && (r.pos === race.racers[si].pos + 1 || r.pos === race.racers[si].pos) && !immune(st, ri) && !r.done) {
      say(ev, `${name(st, si)} bider ${name(st, ri)}`, si, 'attack');
      shift(st, ri, -3, 'push', ev);
      break;
    }
  }

  function landField(st, ri, ev) {
    const r = R(st).racers[ri];
    const f = FIELDS[r.pos];
    if (!f) return;
    if (immune(st, ri) && (f === 'mud' || f === 'ice')) { say(ev, `${name(st, ri)} flyver over ${FIELD_INFO[f].navn.toLowerCase()}`, ri); return; }
    ev.push({ k: 'field', r: ri, f, pos: r.pos });
    if (f === 'coin') addCoins(st, ri, 1, 'Mønt-felt', ev);
    else if (f === 'wind') shift(st, ri, 2, 'wind', ev);
    else if (f === 'mud') {
      if (r.a === 'husky') say(ev, `${name(st, ri)} pløjer gennem mudderet`, ri);
      else if (r.a === 'frog') { say(ev, `${name(st, ri)} elsker mudder: 3 frem`, ri, 'happy'); shift(st, ri, 3, 'bonus', ev); }
      else shift(st, ri, -2, 'mud', ev);
    } else if (f === 'ice') {
      let to = r.pos + 1;
      while (to < FIN && at(st, to, ri).length) to++;
      if (r.a === 'husky') { to += 3; say(ev, `${name(st, ri)} suser hen over isen: +3`, ri, 'happy'); }
      shift(st, ri, to - r.pos, 'slide', ev);
    }
  }

  function afterMove(st, ri, ev) {
    const race = R(st), r = race.racers[ri];
    if (!r.done && r.a === 'spider') { race.web = r.pos; ev.push({ k: 'web', pos: r.pos }); }
    if (!r.done && r.a === 'alpaca') {
      const t = active(st).filter((i) => i !== ri && !immune(st, i) && !isA(st, i, 'donkey') && race.racers[i].pos - r.pos >= 1 && race.racers[i].pos - r.pos <= 4);
      if (t.length && !raceOver(st)) { st.pending = { type: 'spit', pid: r.p, ri, opts: { targets: t } }; return; }
    }
    nextTurn(st, ev);
  }

  function endRace(st, ev) {
    const race = R(st);
    const rest = active(st).sort((a, b) => race.racers[b].pos - race.racers[a].pos || a - b);
    for (const i of rest) { race.racers[i].done = true; race.finished.push(i); race.racers[i].place = race.finished.length; }
    const res = race.finished.map((i, k) => {
      const r = race.racers[i], p = P(st, r.p), pts = PLACE_PTS[k] || 0;
      p.pts += pts;
      return { p: r.p, a: r.a, place: k + 1, pts, coins: r.coins };
    });
    st.results.push(res);
    st.raceNo++;
    st.phase = 'raceEnd';
    st.pending = { type: 'next', pid: st.players.find((p) => !p.bot).id };
    ev.push({ k: 'raceEnd', res });
  }

  // ---------- handlinger ----------
  function act(st, pid, a) {
    const ev = [];
    const pe = st.pending;
    try {
      if (!a || !pe) return { ok: false, err: 'Intet at gøre nu' };
      if (pe.type === 'pick') {
        if (a.t !== 'pick' || !pe.waiting.includes(pid)) return { ok: false, err: 'Ikke din tur' };
        if (!st.hands[pid].includes(a.a)) return { ok: false, err: 'Ukendt figur' };
        st.picks[pid] = a.a;
        pe.waiting = pe.waiting.filter((x) => x !== pid);
        ev.push({ k: 'picked', p: pid });
        if (!pe.waiting.length) { ev.push({ k: 'reveal', picks: Object.assign({}, st.picks) }); startRace(st, ev); }
      } else if (pe.type === 'roll') {
        if (pe.pid !== pid) return { ok: false, err: 'Ikke din tur' };
        const ri = pe.ri;
        if (a.t === 'charge') {
          if (!pe.opts.charge || !pe.opts.charge.includes(a.target)) return { ok: false, err: 'Ugyldigt mål' };
          st.pending = null;
          const tgt = R(st).racers[a.target];
          say(ev, `${name(st, ri)} stormer mod ${name(st, a.target)}!`, ri, 'attack');
          mainMove(st, ri, tgt.pos - R(st).racers[ri].pos, ev, 'charge');
          if (!tgt.done) shift(st, a.target, -3, 'push', ev);
        } else if (a.t === 'choose') {
          if (!pe.opts.choose) return { ok: false, err: 'Allerede brugt' };
          st.pending = null;
          mainMove(st, ri, doRoll(st, ri, a, ev), ev);
        } else if (a.t === 'roll') {
          st.pending = null;
          mainMove(st, ri, doRoll(st, ri, a, ev), ev);
        } else return { ok: false, err: 'Ukendt handling' };
        if (raceOver(st)) endRace(st, ev); else afterMove(st, ri, ev);
      } else if (pe.type === 'spit') {
        if (pe.pid !== pid || a.t !== 'spit') return { ok: false, err: 'Ikke din tur' };
        const ri = pe.ri;
        st.pending = null;
        if (a.target !== null && a.target !== undefined) {
          if (!pe.opts.targets.includes(a.target)) return { ok: false, err: 'Ugyldigt mål' };
          say(ev, `${name(st, ri)} spytter på ${name(st, a.target)}`, ri, 'attack');
          shift(st, a.target, -2, 'push', ev);
          shift(st, ri, 1, 'bonus', ev);
        }
        if (raceOver(st)) endRace(st, ev); else nextTurn(st, ev);
      } else if (pe.type === 'next') {
        if (a.t !== 'next') return { ok: false, err: 'Ukendt handling' };
        if (st.raceNo >= st.opts.races) { st.phase = 'over'; st.pending = null; ev.push({ k: 'gameOver', standings: standings(st) }); }
        else dealHands(st, ev);
      } else return { ok: false, err: 'Ukendt tilstand' };
    } catch (e) { return { ok: false, err: String(e && e.stack || e) }; }
    return { ok: true, events: ev };
  }

  function standings(st) {
    return st.players.map((p) => ({ id: p.id, name: p.name, pts: p.pts, coins: p.coins, total: score(p) }))
      .sort((a, b) => b.total - a.total || b.pts - a.pts);
  }

  // hvem skal handle nu? (liste af pid'er)
  function whoActs(st) {
    const pe = st.pending;
    if (!pe) return [];
    return pe.type === 'pick' ? pe.waiting.slice() : [pe.pid];
  }

  // ---------- computer-spiller ----------
  function botAction(st, pid) {
    const pe = st.pending;
    if (!pe) return null;
    if (pe.type === 'pick') {
      const h = st.hands[pid];
      return { t: 'pick', a: h[Math.floor(rnd(st) * h.length)] };
    }
    if (pe.type === 'next') return { t: 'next' };
    const race = R(st), r = race.racers[pe.ri];
    const opp = (i) => race.racers[i].p !== r.p;
    if (pe.type === 'spit') {
      const t = pe.opts.targets.filter(opp).sort((a, b) => race.racers[b].pos - race.racers[a].pos);
      return { t: 'spit', target: t.length ? t[0] : null };
    }
    if (pe.type === 'roll') {
      if (pe.opts.charge) {
        const best = pe.opts.charge.filter(opp).sort((a, b) => race.racers[b].pos - race.racers[a].pos)[0];
        if (best !== undefined && race.racers[best].pos - r.pos >= 3) return { t: 'charge', target: best };
      }
      if (pe.opts.choose) {
        for (let v = 6; v >= 1; v--) {
          const to = r.pos + v;
          if (to >= FIN || FIELDS[to] === 'wind' && v >= 4) return { t: 'choose', v };
        }
      }
      return { t: 'roll' };
    }
    return null;
  }

  const api = { FIN, FIELDS, FIELD_INFO, ANIMALS, ANIMAL_IDS, COLORS, PLACE_PTS, create, addPlayer, removePlayer, start, act, whoActs, botAction, standings };
  if (typeof module === 'object' && module.exports) module.exports = api; else root.VV = api;
})(typeof self !== 'undefined' ? self : this);
