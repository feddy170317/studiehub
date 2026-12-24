/* Strømbordet: fælles app-skal (trin, panel, ur, øvetilstand, spørgsmålsvælger) og kredsløbsbygger.
   Et spørgsmål melder sig med App.add(nr, titel, byg). byg() kaldes første gang, spørgsmålet åbnes, og returnerer
   { steps, before?, after?, diagram(), high?: {ok, get, set}, info?(del), tick(dt, løb), font? }. */
(function () {
'use strict';
const T = THREE, M = M3, $ = M.$, V = M.V, fmt = M.fmt;
const A = window.App = { i: 0, sel: null }, reg = {};
let Q = null, mode = 0, set = new Set();
A.add = (nr, titel, byg) => { reg[nr] = { nr: nr, titel: titel, byg: byg }; };

/* ===== Tegn siden ===== */
A.draw = function () {
  const s = Q.steps[A.i]; for (const k in M.labs) M.labs[k].off();
  Q.before && Q.before(); M.scene.children.forEach(g => { if (g.userData.gruppe) g.visible = g === s.scene; });
  s.enter && s.enter(); Q.after && Q.after(s);
  const el = $('body'), top = el.scrollTop;
  if (mode) el.innerHTML = '<h2>Opgavens diagram</h2>' + Q.diagram(true); else { el.innerHTML = s.body(); s.live && s.live(); }
  $('tab0').setAttribute('aria-selected', !mode); $('tab1').setAttribute('aria-selected', !!mode);
  const h = Q.high && Q.high.ok(A.i); $('hoejde').hidden = !h; if (h) $('hoejde').setAttribute('aria-pressed', Q.high.get());
  tale(); info(); el.scrollTop = !mode && s.rul && s.rul() ? 1e5 : top;
  [...$('trin').children].forEach((b, i) => { b.className = i === A.i ? 'on' : set.has(i) ? 'set' : ''; b.toggleAttribute('aria-current', i === A.i); });
};
A.go = function (i) {
  if (i < 0 || i >= Q.steps.length) return; set.add(A.i); A.i = i; A.sel = null; mode = 0; $('body').scrollTop = 0; M.view(Q.steps[i].cam); A.draw();
  const b = $('trin').children[i]; $('trin').scrollTo({ left: b.offsetLeft - $('trin').offsetLeft - 60 });
  try { history.replaceState(null, '', '#spm' + Q.nr + '-' + (i + 1)); } catch (e) { /* ikke muligt i rammen */ }
};
A.open = function (nr, i) {
  const r = reg[nr]; if (!r) return; if (!r.q) { r.q = r.byg(); r.q.nr = nr; } Q = r.q; A.i = 0; set = new Set(); M.tick = Q.tick;
  $('under').textContent = 'Spørgsmål ' + nr + ': ' + r.titel; document.title = 'Strømbordet';
  $('trin').innerHTML = Q.steps.map((s, k) => '<button><b>' + (k + 1) + '</b><span>' + s.t + '</span></button>').join('');
  [...$('trin').children].forEach((b, k) => { b.onclick = () => A.go(k); });
  [...$('spm').children].forEach(b => b.setAttribute('aria-pressed', b.dataset.nr === String(nr)));
  ms = 0; t0 = 0; $('ur').setAttribute('aria-pressed', false); ur(); A.go(i || 0); set.clear(); A.draw(); A.draw(); Q.font && Q.font();
};
A.visDiagram = () => !!mode;
const next = () => { const s = Q.steps[A.i]; if (!mode && s.next && s.next()) return; A.go(A.i + 1); };
const prev = () => { const s = Q.steps[A.i]; if (!mode && s.back && s.back()) return; A.go(A.i - 1); };

function info() {
  const d = A.sel && Q.info && Q.info(A.sel), e = $('info'); e.hidden = !d; if (!d) return;
  e.innerHTML = '<button aria-label="Luk" data-luk>×</button><h3>' + d.t + '</h3><dl>' + d.dl.map(q => '<dt>' + q[0] + '</dt><dd>' + q[1] + '</dd>').join('') + '</dl><p>' + d.p + '</p>';
}
M.onPick = function (k) { const s = Q.steps[A.i]; if (k && s.pick && s.pick(k)) return; A.sel = k && k !== A.sel && Q.info && Q.info(k) ? k : null; A.draw(); };

/* ===== Øvetilstand og ur ===== */
let oev = /[?&]tale\b/.test(location.search), ms = 0, t0 = 0;
const mmss = q => Math.floor(q / 60) + ':' + String(Math.floor(q % 60)).padStart(2, '0');
function tale() {
  const e = $('tale'), s = Q.steps[A.i]; e.hidden = !oev; $('oeve').setAttribute('aria-pressed', oev); if (!oev) return;
  const til = Q.steps.slice(0, A.i + 1).reduce((a, q) => a + q.min, 0);
  e.innerHTML = '<b class="h">Sig: ' + fmt(s.min) + ' min, færdig ved ' + mmss(til * 60) + '</b><p>' + s.tale.replace(/([A-Z])_([A-Za-z0-9]+)/g, '$1<sub>$2</sub>') + '</p>';
}
const tid = () => ms + (t0 ? Date.now() - t0 : 0);
function ur() { const q = tid() / 1000; $('urt').textContent = mmss(q); $('ur').classList.toggle('over', q > 900); } setInterval(ur, 500);
$('ur').onclick = () => { if (t0) { ms = tid(); t0 = 0; } else t0 = Date.now(); $('ur').setAttribute('aria-pressed', !!t0); };
$('ur').ondblclick = () => { ms = 0; t0 = 0; $('ur').setAttribute('aria-pressed', false); ur(); };
$('ur').title = 'Tryk for at starte eller stoppe. Dobbeltklik nulstiller.';
$('oeve').onclick = () => { oev = !oev; tale(); };
const fuld = () => { const d = document; try { const p = d.fullscreenElement ? d.exitFullscreen() : d.documentElement.requestFullscreen(); p && p.catch(() => {}); } catch (e) { /* ikke tilladt her */ } };
$('fuld').onclick = fuld; $('hjem').onclick = M.home; $('zin').onclick = () => M.zoom(0.85); $('zud').onclick = () => M.zoom(1.18);
$('pause').onclick = () => { M.paused = !M.paused; $('pause').setAttribute('aria-pressed', M.paused); }; $('pause').setAttribute('aria-pressed', M.paused);
const hoej = () => { if ($('hoejde').hidden) return; Q.high.set(!Q.high.get()); $('hoejde').setAttribute('aria-pressed', Q.high.get()); }; $('hoejde').onclick = hoej;
$('tab0').onclick = () => { mode = 0; A.draw(); }; $('tab1').onclick = () => { mode = 1; A.draw(); };
$('forrige').onclick = prev; $('naeste').onclick = next;
$('info').addEventListener('click', e => { if (e.target.closest('[data-luk]')) { A.sel = null; A.draw(); } });
$('body').addEventListener('click', e => { const p = e.target.closest('[data-pick]'), a = e.target.closest('[data-a]'), s = Q.steps[A.i]; if (p) M.onPick(p.dataset.pick); else if (a) { if (a.dataset.a === 'n') s.next(); else s.act(a.dataset.a); } });
$('body').addEventListener('input', e => { const s = Q.steps[A.i]; s.input && s.input(e.target.id, +e.target.value); });
addEventListener('keydown', e => {
  if (e.ctrlKey || e.altKey || e.metaKey) return; const inp = e.target.matches && e.target.matches('input');
  if (inp && /^Arrow/.test(e.key)) return;
  if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); next(); } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); prev(); }
  else if (/^[1-9]$/.test(e.key)) A.go(e.key - 1); else if (e.key === 'f' || e.key === 'F') fuld(); else if (e.key === 'h' || e.key === 'H') hoej();
});
const laes = () => { const h = location.hash, m = /^#spm(\d+)(?:-(\d+))?$/.exec(h), g = /^#trin-(\d)$/.exec(h); return m ? [+m[1], (m[2] || 1) - 1] : g ? [1, g[1] - 1] : null; };
addEventListener('hashchange', () => { const m = laes(); if (!m || !reg[m[0]]) return; if (m[0] !== Q.nr) A.open(m[0], m[1]); else if (m[1] !== A.i) A.go(m[1]); });
A.start = function () {
  $('spm').innerHTML = Object.keys(reg).map(n => '<button data-nr="' + n + '" title="Spørgsmål ' + n + ': ' + reg[n].titel + '">' + n + '</button>').join('');
  [...$('spm').children].forEach(b => { b.onclick = () => A.open(+b.dataset.nr); });
  const m = laes(); A.open(m && reg[m[0]] ? m[0] : 1, m ? m[1] : 0); M.start();
  if (document.fonts && document.fonts.load) document.fonts.load('700 60px Barlow').then(() => { Q.font && Q.font(); }, () => {});
};

/* ===== Byggeklodser til panelet ===== */
A.btn = (a, t, on, c) => '<button data-a="' + a + '" class="' + (c || '') + (on ? ' on' : '') + '">' + t + '</button>';
A.sl = (id, navn, min, max, step, v) => '<div class="sl"><label for="' + id + '">' + navn + '</label><input id="' + id + '" type="range" min="' + min + '" max="' + max + '" step="' + step + '" value="' + v + '"><output id="o' + id + '"></output></div>';
A.linjer = (L, n) => L.slice(0, n).map(l => '<div class="ln"><small>' + l[0] + '</small><b>' + l[1] + '</b></div>').join('');
A.mere = (n, max, foerste, naeste) => n < max ? '<div class="rk">' + A.btn('n', n ? naeste || 'Næste linje' : foerste || 'Vis første linje', false, 'gul') + '</div>' : '';
A.svar = L => '<div class="svar">' + L.map(q => '<div style="background:' + q[2] + '">' + q[0] + '<b>' + q[1] + '</b></div>').join('') + '</div>';
A.soejler = (rows, max, d) => rows.map(r => '<div><span>' + r[0] + '</span><div class="s">' + r[1].map(p => '<span style="width:' + (p[0] / max * 100) + '%;background:' + p[1] + '">' + (p[2] ? p[2] + ' ' : '') + fmt(p[0], d) + '</span>').join('') + '</div></div>').join('');
/* trin, der afsløres med pil frem: n = 0..max */
A.trin = (o, max) => Object.assign({ n: 0, next() { if (this.n < max) { this.n++; this.ny && this.ny(); A.draw(); return true; } }, back() { if (this.n) { this.n--; this.ny && this.ny(); A.draw(); return true; } } }, o);
/* graf: o = {x:[0,max], y:[min,max], xt:[[v,tekst]], yt:[[v,tekst]], xl, lod:[[x,tekst]], c:[[f,farve,til]], p:[[x,y,farve]], h} */
A.graf = function (o) {
  const W = 360, H = o.h || 182, B = o.xt || o.xl ? 32 : 12, X = v => 46 + (v - o.x[0]) / (o.x[1] - o.x[0]) * 298, Y = v => H - B - (v - o.y[0]) / (o.y[1] - o.y[0]) * (H - B - 20);
  let s2 = '', s = '<svg class="dia" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + (o.navn || 'Graf') + '">';
  (o.yt || []).forEach(t => { s += '<path d="M46 ' + Y(t[0]) + 'H344" stroke="var(--linje)" stroke-width="1.5"/><text class="a" x="40" y="' + (Y(t[0]) + 5) + '" text-anchor="end">' + t[1] + '</text>'; });
  s += '<path d="M46 14V' + Y(o.y[0]) + 'M46 ' + Y(Math.max(0, o.y[0])) + 'H350" stroke="var(--ink)" stroke-width="2" fill="none"/>';
  (o.xt || []).forEach(t => { s += '<text class="a" x="' + X(t[0]) + '" y="' + (H - 14) + '" text-anchor="' + (t[0] >= o.x[1] ? 'end' : 'middle') + '">' + t[1] + '</text>'; });
  if (o.xl) s += '<text class="a" x="350" y="' + (H - (o.xt ? 0 : 10)) + '" text-anchor="end">' + o.xl + '</text>';
  (o.lod || []).forEach(t => { s += '<path d="M' + X(t[0]) + ' 16V' + Y(o.y[0]) + '" stroke="var(--svag)" stroke-width="1.5" stroke-dasharray="4 4"/>' + (t[1] ? '<text class="a" x="' + (X(t[0]) - 5) + '" y="' + (H * 0.55) + '" text-anchor="end">' + t[1] + '</text>' : ''); });
  /* fyldt areal: [f, farve over 0, farve under 0] */
  (o.f || []).forEach(q => [1, -1].forEach(s => { let d = 'M' + X(o.x[0]) + ' ' + Y(0); for (let k = 0; k <= 160; k++) { const x = o.x[0] + (o.x[1] - o.x[0]) * k / 160, y = q[0](x); d += 'L' + X(x).toFixed(1) + ' ' + Y(y * s > 0 ? y : 0).toFixed(1); } s2 += '<path d="' + d + 'L' + X(o.x[1]) + ' ' + Y(0) + 'Z" fill="' + q[s > 0 ? 1 : 2] + '" opacity=".28"/>'; }));
  s += s2;
  o.c.forEach(c => { const til = c[2] == null ? o.x[1] : c[2]; if (til <= o.x[0]) return; let d = ''; for (let k = 0; k <= 90; k++) { const x = o.x[0] + (til - o.x[0]) * k / 90; d += (k ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(c[0](x)).toFixed(1); } s += '<path d="' + d + '" fill="none" stroke="' + c[1] + '" stroke-width="' + (c[3] || 4) + '" stroke-linejoin="round"/>'; });
  (o.p || []).forEach(p => { s += '<circle cx="' + X(p[0]) + '" cy="' + Y(p[1]) + '" r="6" fill="' + p[2] + '" stroke="#fff" stroke-width="1.5"/>'; });
  return s + '</svg>';
};

/* ===== Diagramsymboler (SVG) ===== */
const D = A.D = {};
D.w = d => '<path d="' + d + '" fill="none" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round"/>';
D.del = (k, x, y, w, h, inner) => '<g class="hit" data-pick="' + k + '"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="' + (A.sel === k ? '#ffe98a' : 'transparent') + '"/>' + inner + '</g>';
D.t = (x, y, navn, val, a) => '<text x="' + x + '" y="' + y + '" text-anchor="' + (a || 'middle') + '">' + navn + '</text>' + (val ? '<text class="a" x="' + x + '" y="' + (y + 18) + '" text-anchor="' + (a || 'middle') + '">' + val + '</text>' : '');
D.R = (k, x, y, lod) => lod ? D.del(k, x - 14, y - 28, 28, 56, D.w('M' + x + ' ' + (y - 25) + 'l9 5 -18 10 18 10 -18 10 18 10 -9 5')) : D.del(k, x - 28, y - 14, 56, 28, D.w('M' + (x - 25) + ' ' + y + 'l5 -9 10 18 10 -18 10 18 10 -18 5 9'));
D.C = (k, x, y, lod) => lod ? D.del(k, x - 20, y - 18, 40, 36, D.w('M' + (x - 16) + ' ' + (y - 5) + 'h32M' + (x - 16) + ' ' + (y + 5) + 'h32')) : D.del(k, x - 18, y - 20, 36, 40, D.w('M' + (x - 5) + ' ' + (y - 16) + 'v32M' + (x + 5) + ' ' + (y - 16) + 'v32'));
D.kilde = (k, x, y, slags) => D.del(k, x - 31, y - 31, 62, 62, '<circle cx="' + x + '" cy="' + y + '" r="26" fill="#fff" stroke="var(--ink)" stroke-width="3"/>' + D.w(slags === 'op' ? 'M' + x + ' ' + (y + 15) + 'V' + (y - 10) + 'm-7 6l7 -10 7 10' : (s => 'M' + (x - 6) + ' ' + (y - 12 * s) + 'h12M' + x + ' ' + (y - 12 * s - 6) + 'v12M' + (x - 6) + ' ' + (y + 12 * s) + 'h12')(slags === '+' ? 1 : -1)));
D.prik = (x, y) => '<circle cx="' + x + '" cy="' + y + '" r="6.5" fill="var(--ink)"/>';
D.jord = (x, y) => D.w('M' + x + ' ' + y + 'v18M' + (x - 16) + ' ' + (y + 18) + 'h32M' + (x - 10) + ' ' + (y + 25) + 'h20M' + (x - 4) + ' ' + (y + 32) + 'h8');
D.svg = (vb, s) => '<svg class="dia" viewBox="' + vb + '" role="img" aria-label="Kredsløbsdiagram fra opgaven">' + s + '</svg>';

/* ===== Kredsløb på bordet =====
   Punkter er [x, z, knude]. Knuden 'T' følger ikke spændingen (kilder, der står på bordet).
   o: v {knude: volt}, dele {navn: {o, a, b, vis?}}, ledn [[knude, punkt, punkt, …, vis?]], knuder [punkt], stroem [[f, punkt, …, vis?]], jord [x, z] */
A.Kreds = function (o) {
  const g = M.gruppe(), Y0 = 0.34, vis = Object.assign({}, o.v), maal = Object.assign({}, o.v), W = 0x6d7f92, K = { g: g, dele: o.dele, vis: vis, hoej: false, H: o.H || 0.03, lo: null, farve: {} };
  let k = 0, lo = 0; const y = n => n === 'T' ? Y0 : Y0 + k * (vis[n] - lo) * K.H, pt = a => V(a[0], y(a[2]), a[1]); K.y = y; K.pt = pt;
  for (const n in o.dele) { const c = o.dele[n]; c.o.userData.pick = c.pick || n; g.add(c.o); M.picks.push(c.o); if (c.staar) c.o.position.set(c.staar[0], 0, c.staar[1]); }
  const saml = a => { a = a.slice(); const f = typeof a[a.length - 1] === 'function' ? a.pop() : null; return { h: a[0], p: a.slice(1), vis: f }; };
  const wires = o.ledn.map(a => { const w = saml(a); w.m = M.wire(w.p.map(pt), W); g.add(w.m); return w; });
  const knobs = o.knuder.map(a => { const m = M.mesh(new T.SphereGeometry(0.27, 20, 14), 0xf7f3e8, { smooth: true }), s = M.mesh(new T.CylinderGeometry(0.05, 0.05, 1, 8), 0x8fa0b0); g.add(m, s); return { a: a, m: m, s: s }; });
  let js = null; if (o.jord) { js = new T.Group(); [[1.3, 0], [0.85, 0.27], [0.4, 0.54]].forEach(b => js.add(M.mesh(M.box(b[0], 0.16, 0.13, 0.03), 0x3d4b5c, { at: [0, 0, b[1]], edge: true }))); g.add(js); }
  const fl = new M.Flow(g, 0xffd21f, 0.15, 420); fl.segs = o.stroem.map(a => Object.assign(saml(a), { v: 0 })); K.flow = fl;
  function byg() {
    wires.forEach(w => w.m.userData.set(w.p.map(pt)));
    for (const n in o.dele) { const c = o.dele[n]; if (c.a) c.o.userData.ends(pt(c.a), pt(c.b)); }
    knobs.forEach(q => { const h = y(q.a[2]); q.m.position.set(q.a[0], h, q.a[1]); q.s.scale.y = Math.max(0.01, Math.abs(h)); q.s.position.set(q.a[0], h / 2, q.a[1]); });
    if (js) js.position.set(o.jord[0], y('G'), o.jord[1]);
    fl.segs.forEach(s => { s.path = new M.Path(M.round(s.p.map(pt))); });
  }
  K.byg = byg; byg();
  K.look = () => { wires.forEach(w => { w.m.visible = !w.vis || !!w.vis(); }); for (const n in o.dele) { const c = o.dele[n]; c.o.visible = !c.vis || !!c.vis(); M.select(c.o, A.sel === c.o.userData.pick); } fl.segs.forEach(s => { s.hide = !!s.vis && !s.vis(); }); };
  K.set = v => Object.assign(maal, v);
  K.nu = v => { Object.assign(maal, v); Object.assign(vis, v); if (k) byg(); };
  K.tick = function (dt, run) {
    const q = 1 - Math.exp(-dt * 6); let ch = 0; const glid = (nu, m, e) => { const d = m - nu; if (!d) return nu; ch = 1; return Math.abs(d) < e ? m : nu + d * q; };
    for (const n in vis) vis[n] = glid(vis[n], maal[n], 0.004 / K.H * 0.3); k = glid(k, K.hoej ? 1 : 0, 0.002); lo = glid(lo, K.lo != null ? K.lo : Math.min.apply(null, Object.values(maal)), 0.004 / K.H * 0.3);
    if (ch) byg(); fl.segs.forEach(s => { s.v = s.h(); }); fl.step(run);
  };
  K.midt = (n, dx, dy, dz) => { const p = V(), q = V(dx || 0, dy || 0, dz || 0); return () => p.copy(o.dele[n].o.position).add(q); };
  K.ved = (x, z, n, dy) => { const p = V(); return () => p.set(x, y(n) + (dy || 0), z); };
  return K;
};
/* etiketter til ét spørgsmål: L = App.etiketter('2'); L.ny(navn, pos, stilk, side); L.vis(navn, tekst, værdi, klasse) */
A.etiketter = pre => { const o = {}; return { ny(n, pos, stem, side) { o[n] = M.label(pre + n, pos, stem, side, n); }, vis(n, t, val, cls) { o[n].set(t + (val ? '<small>' + val + '</small>' : ''), (A.sel === n ? 'sel ' : '') + (cls || '')); } }; };
})();
