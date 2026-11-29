/* tavle.js · fælles motor til ELE1-tavlen (tavle.html) og tavle-biblioteket (bibliotek.html).
   Gemmer håndskrevne løsninger som vektor-streger i Firebase RTDB (projekt via-quiz) under tavle/ele1/.
     tavle/ele1/idx/t<tema>/o<opg>/<id> = { navn, note, tid, thumb, n, h, dur }   (let liste til biblioteket)
     tavle/ele1/data/<id>              = { t, o, w, h, s }                        (s = streger som JSON-tekst)
   Kan Firebase ikke nås (fx manglende regel), gemmes sessionen i browseren og uploades ved næste besøg. */
(function () {
'use strict';
var FAG = 'ele1';
var W = 1000, GRID = 25, MARGIN = 70;
var FARVER = ['#1d2a3a', '#0a6fc2', '#cf3434', '#0a8a50'];
var BREDDER = [2.4, 5];
var NAVNE = ['Frederik', 'Alexandre', 'Jacob H', 'Jacob Ø', 'Jimmy', 'Jonas', 'Lukas', 'Nicolai', 'Simon', 'Thomas'];
var CFG = {
  apiKey: 'AIzaSyBuFcg_sdmqAhvRAsV7qRaIUG7PnaRI9N8',
  authDomain: 'via-quiz.firebaseapp.com',
  databaseURL: 'https://via-quiz-default-rtdb.europe-west1.firebasedatabase.app',
  projectId: 'via-quiz',
  storageBucket: 'via-quiz.firebasestorage.app',
  messagingSenderId: '709086104953',
  appId: '1:709086104953:web:3eebfcef36a263857273a8'
};
var db = null;
try { if (window.firebase) { if (!firebase.apps.length) firebase.initializeApp(CFG); db = firebase.database(); } } catch (e) { db = null; }

var LKEY = 'tavle_lokal_v1';
function lget() { try { return JSON.parse(localStorage.getItem(LKEY) || '{}'); } catch (e) { return {}; } }
function lset(o) { try { localStorage.setItem(LKEY, JSON.stringify(o)); return true; } catch (e) { return false; } }
function nyId() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
function tid(p, ms) { return new Promise(function (ok, fejl) { var h = setTimeout(function () { fejl(new Error('timeout')); }, ms || 9000); p.then(function (v) { clearTimeout(h); ok(v); }, function (e) { clearTimeout(h); fejl(e); }); }); }
function ref(p) { return db.ref('tavle/' + FAG + (p ? '/' + p : '')); }
function idxSti(t, o, id) { return 'idx/t' + t + '/o' + o + '/' + id; }

/* rec = { id?, t, o, navn, note, thumb, h, n, dur, s } → { id, hvor: 'sky' | 'lokal' } */
function gem(rec) {
  var id = rec.id || nyId();
  var idx = { navn: rec.navn, note: rec.note || '', tid: Date.now(), thumb: rec.thumb, n: rec.n, h: rec.h, dur: rec.dur || 0 };
  var data = { t: rec.t, o: rec.o, w: W, h: rec.h, s: rec.s };
  if (rec.i) data.i = rec.i;
  if (rec.x) data.x = rec.x;
  function lokalt() {
    var L = lget(); L[id] = { t: rec.t, o: rec.o, idx: idx, data: data };
    if (!lset(L)) throw new Error('Browserens lager er fuldt, så tavlen kunne ikke gemmes.');
    return { id: id, hvor: 'lokal' };
  }
  if (!db) return Promise.resolve().then(lokalt);
  var up = {}; up[idxSti(rec.t, rec.o, id)] = idx; up['data/' + id] = data;
  return tid(ref().update(up)).then(function () {
    var L = lget(); if (L[id]) { delete L[id]; lset(L); }
    return { id: id, hvor: 'sky' };
  }, lokalt);
}

/* Upload sessioner, der kun ligger i browseren. */
function synk() {
  var L = lget(), ids = Object.keys(L);
  if (!db || !ids.length) return Promise.resolve(0);
  var up = {};
  ids.forEach(function (id) { var r = L[id]; up[idxSti(r.t, r.o, id)] = r.idx; up['data/' + id] = r.data; });
  return tid(ref().update(up)).then(function () { lset({}); return ids.length; }, function () { return 0; });
}

/* Alle sessioner som flad liste [{ id, t, o, navn, note, tid, thumb, n, h, dur, lokal }]; sky: false hvis Firebase ikke svarede. */
function liste(tema) {
  var ud = [], L = lget();
  Object.keys(L).forEach(function (id) { var r = L[id]; if (tema && r.t !== tema) return; ud.push(Object.assign({ id: id, t: r.t, o: r.o, lokal: true }, r.idx)); });
  if (!db) return Promise.resolve({ items: ud, sky: false });
  return tid(ref('idx' + (tema ? '/t' + tema : '')).once('value')).then(function (snap) {
    var v = snap.val() || {};
    var tree = tema ? (function () { var o = {}; o['t' + tema] = v; return o; })() : v;
    Object.keys(tree).forEach(function (tk) {
      Object.keys(tree[tk] || {}).forEach(function (ok) {
        var g = tree[tk][ok] || {};
        Object.keys(g).forEach(function (id) { ud.push(Object.assign({ id: id, t: +tk.slice(1), o: +ok.slice(1), lokal: false }, g[id])); });
      });
    });
    return { items: ud, sky: true };
  }, function () { return { items: ud, sky: false }; });
}

function hent(id) {
  var L = lget();
  if (L[id]) return Promise.resolve(Object.assign({ navn: L[id].idx.navn, note: L[id].idx.note }, L[id].data));
  if (!db) return Promise.reject(new Error('Ingen forbindelse til databasen.'));
  return tid(ref('data/' + id).once('value')).then(function (s) { var v = s.val(); if (!v) throw new Error('Tavlen findes ikke længere.'); return v; });
}

function slet(id, t, o) {
  var L = lget(); if (L[id]) { delete L[id]; lset(L); }
  if (!db) return Promise.resolve();
  var up = {}; up[idxSti(t, o, id)] = null; up['data/' + id] = null;
  return tid(ref().update(up));
}

/* ---------- tegning ---------- */
/* streg = { c: farveindeks, w: breddeindeks, t: start (1/10 s), d: varighed (1/10 s), p: [x0, y0, x1, y1, …] } */
function papir(ctx, h, sk) {
  ctx.save(); ctx.setTransform(sk, 0, 0, sk, 0, 0);
  ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, W, h);
  ctx.lineWidth = 1 / sk; ctx.strokeStyle = '#dfe8f2'; ctx.beginPath();
  for (var x = GRID; x < W; x += GRID) { ctx.moveTo(x, 0); ctx.lineTo(x, h); }
  for (var y = GRID; y < h; y += GRID) { ctx.moveTo(0, y); ctx.lineTo(W, y); }
  ctx.stroke();
  ctx.strokeStyle = '#f2b8b8'; ctx.lineWidth = 1.5 / sk; ctx.beginPath(); ctx.moveTo(MARGIN, 0); ctx.lineTo(MARGIN, h); ctx.stroke();
  ctx.restore();
}
function streg(ctx, s, sk, upto) {
  var p = s.p, n = upto == null ? p.length : Math.max(2, upto - (upto % 2));
  if (n < 2) return;
  ctx.save(); ctx.setTransform(sk, 0, 0, sk, 0, 0);
  ctx.strokeStyle = FARVER[s.c] || FARVER[0]; ctx.lineWidth = s.wp || BREDDER[s.w] || BREDDER[0];
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(p[0], p[1]);
  if (n === 2) ctx.lineTo(p[0] + 0.01, p[1]);
  else if (s.l) { for (var j = 2; j < n; j += 2) ctx.lineTo(p[j], p[j + 1]); }
  else {
    for (var i = 2; i < n - 2; i += 2) ctx.quadraticCurveTo(p[i], p[i + 1], (p[i] + p[i + 2]) / 2, (p[i + 1] + p[i + 3]) / 2);
    ctx.lineTo(p[n - 2], p[n - 1]);
  }
  ctx.stroke(); ctx.restore();
}
/* billede = { src: dataURL, x, y, w, h, t } i tavle-enheder; ligger under stregerne */
var CACHE = {};
function bild(src) {
  var im = CACHE[src];
  if (!im) { im = CACHE[src] = new Image(); im.onload = function () { if (window.Tavle.onBillede) window.Tavle.onBillede(); }; im.src = src; }
  return im.complete && im.naturalWidth ? im : null;
}
function billeder(ctx, imgs, sk) {
  if (!imgs || !imgs.length) return;
  ctx.save(); ctx.setTransform(sk, 0, 0, sk, 0, 0);
  imgs.forEach(function (b) { var im = bild(b.src); if (im) ctx.drawImage(im, b.x, b.y, b.w, b.h); else { ctx.fillStyle = '#f1f5f9'; ctx.fillRect(b.x, b.y, b.w, b.h); } });
  ctx.restore();
}
/* tekst = { x, y, txt, c, sz, w, h } i tavle-enheder; (x, y) er øverste venstre hjørne */
var FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif', LH = 1.3, maaleCtx = null;
function maalTekst(txt, sz) {
  if (!maaleCtx) maaleCtx = document.createElement('canvas').getContext('2d');
  maaleCtx.font = sz + 'px ' + FONT;
  var lin = String(txt).split('\n'), w = 0;
  lin.forEach(function (l) { w = Math.max(w, maaleCtx.measureText(l).width); });
  return { w: Math.ceil(w) + 2, h: Math.ceil(lin.length * sz * LH) };
}
function tekst(ctx, x, sk) {
  ctx.save(); ctx.setTransform(sk, 0, 0, sk, 0, 0);
  ctx.font = x.sz + 'px ' + FONT; ctx.fillStyle = FARVER[x.c] || FARVER[0]; ctx.textBaseline = 'middle';
  String(x.txt).split('\n').forEach(function (l, i) { ctx.fillText(l, x.x, x.y + (i + 0.5) * x.sz * LH); });
  ctx.restore();
}
function alle(ctx, strokes, h, sk, imgs, texts, skjul) {
  papir(ctx, h, sk); billeder(ctx, imgs, sk);
  (texts || []).forEach(function (x) { if (x.k !== skjul || !skjul) tekst(ctx, x, sk); });
  strokes.forEach(function (s) { streg(ctx, s, sk); });
}
function bund(strokes, imgs, texts) {
  var m = 0; strokes.forEach(function (s) { for (var i = 1; i < s.p.length; i += 2) if (s.p[i] > m) m = s.p[i]; });
  (imgs || []).concat(texts || []).forEach(function (b) { if (b.y + b.h > m) m = b.y + b.h; }); return m;
}

/* Former og kredsløbssymboler fra punkt a til b → liste af lige polylinjer { p, l: 1 [, wp] }.
   Komponenter lægges langs a→b med tilledninger i begge ender; kroppen skaleres ned på korte stykker. */
function form(type, a, b) {
  var x0 = a[0], y0 = a[1], x1 = b[0], y1 = b[1], dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy), ud = [];
  function r1(v) { return Math.round(v * 10) / 10; }
  function P(pts, ekstra) { var o = { p: pts.map(r1), l: 1 }; if (ekstra) for (var k in ekstra) o[k] = ekstra[k]; ud.push(o); }
  function ring(cx, cy, rx, ry, n) { var o = []; for (var i = 0; i <= n; i++) { var v = i / n * 2 * Math.PI; o.push(cx + rx * Math.cos(v), cy + ry * Math.sin(v)); } return o; }
  if (type === 'knude') { P(ring(x0, y0, 2.5, 2.5, 12), { wp: 7 }); return ud; }
  if (type === 'rekt') { P([x0, y0, x1, y0, x1, y1, x0, y1, x0, y0]); return ud; }
  if (type === 'cirkel') { P(ring((x0 + x1) / 2, (y0 + y1) / 2, Math.abs(dx) / 2, Math.abs(dy) / 2, 56)); return ud; }
  if (type === 'linje') { P([x0, y0, x1, y1]); return ud; }
  if (L < 4) return ud;
  var ux = dx / L, uy = dy / L, nx = -uy, ny = ux;
  if (type === 'pil') {
    var h = Math.min(18, L * 0.4);
    P([x0, y0, x1, y1]); P([x1 - h * ux + h * 0.5 * nx, y1 - h * uy + h * 0.5 * ny, x1, y1, x1 - h * ux - h * 0.5 * nx, y1 - h * uy - h * 0.5 * ny]);
    return ud;
  }
  function Q(loc, ekstra) { var pts = []; for (var k = 0; k < loc.length; k += 2) pts.push(x0 + loc[k] * ux + loc[k + 1] * nx, y0 + loc[k] * uy + loc[k + 1] * ny); P(pts, ekstra); }
  function bue(cx, r, v0, v1, n) { var o = []; for (var i = 0; i <= n; i++) { var v = v0 + (v1 - v0) * i / n; o.push(cx + r * Math.cos(v), r * Math.sin(v)); } return o; }
  var c = L / 2, s = Math.min(1, L / 90);
  if (type === 'R') { var hb = 30 * s, hh = 11 * s; Q([0, 0, c - hb, 0]); Q([c + hb, 0, L, 0]); Q([c - hb, -hh, c + hb, -hh, c + hb, hh, c - hb, hh, c - hb, -hh]); }
  else if (type === 'C') { var g = 6 * s, ph = 18 * s; Q([0, 0, c - g, 0]); Q([c + g, 0, L, 0]); Q([c - g, -ph, c - g, ph]); Q([c + g, -ph, c + g, ph]); }
  else if (type === 'L') {
    var r = 8 * s, n = 4, st = c - n * r, o = [];
    Q([0, 0, st, 0]); Q([st + 2 * n * r, 0, L, 0]);
    for (var m = 0; m < n; m++) o = o.concat(bue(st + r + 2 * r * m, r, Math.PI, 2 * Math.PI, 10));
    Q(o);
  }
  else if (type === 'V' || type === 'I') {
    var R0 = 22 * s; Q([0, 0, c - R0, 0]); Q([c + R0, 0, L, 0]); Q(bue(c, R0, 0, 2 * Math.PI, 40));
    var cx = x0 + c * ux, cy = y0 + c * uy, f = 4.5 * s, e = 10 * s;
    if (type === 'V') {
      /* + mod b, − mod a; tegnene står vandret/lodret på papiret uanset retning */
      var px = cx + e * ux, py = cy + e * uy, mx = cx - e * ux, my = cy - e * uy;
      P([px - f, py, px + f, py]); P([px, py - f, px, py + f]); P([mx - f, my, mx + f, my]);
    } else { var a1 = 12 * s; Q([c - a1, 0, c + a1, 0]); Q([c + a1 - 7 * s, -5 * s, c + a1, 0, c + a1 - 7 * s, 5 * s]); }
  }
  else if (type === 'jord') { Q([0, 0, L, 0]); Q([L, -18, L, 18]); Q([L + 7, -11, L + 7, 11]); Q([L + 14, -4, L + 14, 4]); }
  return ud;
}

/* Indsat billede → komprimeret dataURL (højst 1400 px på den lange led). */
function laesBillede(fil) {
  return new Promise(function (ok, fejl) {
    if (!fil || !/^image\//.test(fil.type)) { fejl(new Error('Det er ikke et billede.')); return; }
    var url = URL.createObjectURL(fil), im = new Image();
    im.onload = function () {
      var max = 1400, f = Math.min(1, max / Math.max(im.naturalWidth, im.naturalHeight));
      var c = document.createElement('canvas'); c.width = Math.round(im.naturalWidth * f); c.height = Math.round(im.naturalHeight * f);
      var g = c.getContext('2d'); g.fillStyle = '#ffffff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(im, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      var png = c.toDataURL('image/png'), jpg = c.toDataURL('image/jpeg', 0.88);
      ok({ src: png.length < 350000 || png.length < jpg.length * 1.3 ? png : jpg, w: c.width, h: c.height });
    };
    im.onerror = function () { URL.revokeObjectURL(url); fejl(new Error('Billedet kunne ikke læses.')); };
    im.src = url;
  });
}

/* Miniature (JPEG) af den del af tavlen, der er skrevet på. */
function miniature(strokes, imgs, texts) {
  var h = Math.min(Math.max(bund(strokes, imgs, texts) + 50, 520), 2400), bw = 360, sk = bw / W;
  var c = document.createElement('canvas'); c.width = bw; c.height = Math.round(h * sk);
  alle(c.getContext('2d'), strokes, h, sk, imgs, texts);
  return c.toDataURL('image/jpeg', 0.72);
}

/* Afspilning: en tidsplan, hvor pauser er kortet ned, så man ser løsningen blive skrevet. Tekster dukker op på deres tidspunkt. */
function tidsplan(strokes, texts) {
  var alt = strokes.map(function (s, i) { return { s: s, i: i, t: s.t || 0 }; })
    .concat((texts || []).map(function (x, i) { return { x: x, i: 1e6 + i, t: x.t || 0 }; }));
  alt.sort(function (a, b) { return a.t - b.t || a.i - b.i; });
  var cur = 0, prevEnd = null, plan = [];
  alt.forEach(function (e) {
    var t0 = e.t * 100, dd = e.s ? (e.s.d || 1) : 3, d = Math.min(Math.max(dd * 100, 90), 1600);
    if (prevEnd != null) cur += Math.min(Math.max(t0 - prevEnd, 0), 350);
    plan.push({ s: e.s, x: e.x, a: cur, b: cur + d }); cur += d; prevEnd = t0 + dd * 100;
  });
  return { plan: plan, total: cur };
}
function tegnTil(ctx, tp, ms, h, sk, imgs) {
  papir(ctx, h, sk); billeder(ctx, imgs, sk);
  tp.plan.forEach(function (e) { if (e.x && ms >= e.a) tekst(ctx, e.x, sk); });
  tp.plan.forEach(function (e) {
    if (!e.s) return;
    if (ms >= e.b) streg(ctx, e.s, sk);
    else if (ms > e.a) { var f = (ms - e.a) / (e.b - e.a); streg(ctx, e.s, sk, Math.round(e.s.p.length * f)); }
  });
}

function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function dato(ms) { var d = new Date(ms); return d.toLocaleDateString('da-DK', { day: 'numeric', month: 'short' }) + ' kl. ' + d.toLocaleTimeString('da-DK', { hour: '2-digit', minute: '2-digit' }); }

window.Tavle = { W: W, FARVER: FARVER, BREDDER: BREDDER, NAVNE: NAVNE, online: !!db,
  gem: gem, synk: synk, liste: liste, hent: hent, slet: slet,
  papir: papir, streg: streg, alle: alle, bund: bund, miniature: miniature, tidsplan: tidsplan, tegnTil: tegnTil,
  bild: bild, laesBillede: laesBillede, onBillede: null, form: form, maalTekst: maalTekst, tekst: tekst, FONT: FONT, LH: LH,
  ref: function (p) { return db ? ref(p) : null; }, db: db,
  esc: esc, dato: dato };
})();
