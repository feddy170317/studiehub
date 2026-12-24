/* Spørgsmål 1: Kirchhoffs strømlov. Otte trin, ca. 15 minutter.
   Enheder i regningen: mA, kΩ og V (de passer sammen: mA · kΩ = V). */
App.add(1, 'Kirchhoffs strømlov (KCL)', function () {
'use strict';
const T = THREE, M = M3, $ = M.$, V = M.V, fmt = M.fmt, fr = M.fr;
const COL = { A: 0x6a3fd1, B: 0xc2286b, G: 0x3d4b5c }, WIRE = 0x6d7f92, IND = 0x0b6fc4, UD = 0xd45a00;

/* ===== Kredsløbet løst ===== */
const OPG = { I1: 48, I2: 8, R2: 10 };
function solve(h) {
  const m = 1 / h.R2 + 1 / 5, g = 1 / 3 + m, det = g * g - m * m, A = (h.I1 * g - h.I2 * m) / det, B = (h.I1 * m - h.I2 * g) / det;
  return { A: A, B: B, G: 0, I1: h.I1, I2: h.I2, R1: A / 3, R4: B / 3, R2: (A - B) / h.R2, R3: (A - B) / 5 };
}
window.SPM1 = { solve: solve };
const S = { h: Object.assign({}, OPG), high: false, dc: false, farve: { A: 0, B: 0, G: 0 } };
let sol = solve(S.h);
const vis = { A: sol.A, B: sol.B, G: 0, k: 0 }; /* det, der vises lige nu (glider mod sol) */

/* ===== 3D-kredsløbet, lagt som i opgavens figur ===== */
const kreds = M.gruppe();
const Y0 = 0.34, H = 2.5 / 90, XA = -2.6, XB = 2.6, XS = 6.6, Z1 = -3.4, Z2 = -1.5, ZG = 4.3;
const yOf = n => Y0 + (n === 'T' ? 0 : vis.k * vis[n] * H), pt = a => V(a[0], yOf(a[2]), a[1]);
const comps = {
  R3: { o: M.resistor(2.4, [0x2f9e44, 0x222222, 0xd62828, 0xd4a017]), a: [-1.2, Z1, 'A'], b: [1.2, Z1, 'B'] },
  R2: { o: M.resistor(2.4, [0x7a4a21, 0x222222, 0xf08c1a, 0xd4a017]), a: [-1.2, Z2, 'A'], b: [1.2, Z2, 'B'] },
  L1: { o: M.coil(2.0), a: [XA, -0.95, 'A'], b: [XA, 1.05, 'A'] }, L2: { o: M.coil(2.0), a: [XB, -0.95, 'B'], b: [XB, 1.05, 'B'] },
  R1: { o: M.resistor(2.1, [0xf08c1a, 0x222222, 0xd62828, 0xd4a017]), a: [XA, 1.55, 'A'], b: [XA, 3.65, 'G'] },
  R4: { o: M.resistor(2.1, [0xf08c1a, 0x222222, 0xd62828, 0xd4a017]), a: [XB, 1.55, 'B'], b: [XB, 3.65, 'G'] },
  I1: { o: M.source(0x57b8e8, 1), src: [-XS, 0.4] }, I2: { o: M.source(0xf2a65a, -1), src: [XS, 0.4] }
};
for (const k in comps) { const c = comps[k]; c.o.userData.pick = k; kreds.add(c.o); M.picks.push(c.o); if (c.src) c.o.position.set(c.src[0], 0, c.src[1]); }
const wires = [
  ['A', [-XS, -0.7, 'T'], [-XS, Z1, 'A'], [XA, Z1, 'A']], ['A', [XA, Z1, 'A'], [XA, Z2, 'A']], ['A', [XA, Z1, 'A'], [-1.2, Z1, 'A']], ['A', [XA, Z2, 'A'], [-1.2, Z2, 'A']], ['A', [XA, Z2, 'A'], [XA, -0.95, 'A']], ['A', [XA, 1.05, 'A'], [XA, 1.55, 'A'], 'mA'],
  ['B', [XB, Z1, 'B'], [XS, Z1, 'B'], [XS, -0.7, 'T']], ['B', [XB, Z1, 'B'], [XB, Z2, 'B']], ['B', [1.2, Z1, 'B'], [XB, Z1, 'B']], ['B', [1.2, Z2, 'B'], [XB, Z2, 'B']], ['B', [XB, Z2, 'B'], [XB, -0.95, 'B']], ['B', [XB, 1.05, 'B'], [XB, 1.55, 'B'], 'mB'],
  ['G', [XA, 3.65, 'G'], [XA, ZG, 'G']], ['G', [XB, 3.65, 'G'], [XB, ZG, 'G']], ['G', [XA, ZG, 'G'], [XB, ZG, 'G']], ['G', [XA, ZG, 'G'], [-XS, ZG, 'G'], [-XS, 1.5, 'T']], ['G', [XB, ZG, 'G'], [XS, ZG, 'G'], [XS, 1.5, 'T']], ['G', [0, ZG, 'G'], [0, 5.1, 'G']],
  ['A', [XA, -0.95, 'A'], [XA, 1.05, 'A'], 'L1'], ['B', [XB, -0.95, 'B'], [XB, 1.05, 'B'], 'L2']
].map(w => { const inst = typeof w[w.length - 1] === 'string' ? w.pop() : null, p = w.slice(1), m = M.wire(p.map(pt), WIRE); m.userData.pick = 'n' + w[0]; if (inst && inst[0] === 'L') m.userData.pick = inst; kreds.add(m); M.picks.push(m); return { n: w[0], p: p, m: m, inst: inst }; });
const knobs = [[XA, Z1, 'A'], [XA, Z2, 'A'], [XB, Z1, 'B'], [XB, Z2, 'B'], [XA, ZG, 'G'], [0, ZG, 'G'], [XB, ZG, 'G']].map(a => {
  const m = M.mesh(new T.SphereGeometry(0.27, 20, 14), 0xf7f3e8, { smooth: true }); m.userData.pick = 'n' + a[2]; kreds.add(m); M.picks.push(m);
  const g = new T.CylinderGeometry(0.05, 0.05, 1, 8), s = M.mesh(g, 0x8fa0b0); kreds.add(s); return { a: a, m: m, s: s };
});
[[1.3, 5.15], [0.85, 5.42], [0.4, 5.69]].forEach(b => kreds.add(M.mesh(M.box(b[0], 0.16, 0.13, 0.03), COL.G, { at: [0, 0.3, b[1]], edge: true })));
const flow = new M.Flow(kreds, 0xffd21f), segs = [
  [s => s.I1, [XA, ZG, 'G'], [-XS, ZG, 'G'], [-XS, 1.5, 'T'], [-XS, -0.7, 'T'], [-XS, Z1, 'A'], [XA, Z1, 'A']],
  [s => s.I1 - s.R3, [XA, Z1, 'A'], [XA, Z2, 'A']], [s => s.R3, [XA, Z1, 'A'], [-1.2, Z1, 'A'], [1.2, Z1, 'B'], [XB, Z1, 'B']], [s => s.R2, [XA, Z2, 'A'], [-1.2, Z2, 'A'], [1.2, Z2, 'B'], [XB, Z2, 'B']],
  [s => s.R1, [XA, Z2, 'A'], [XA, 1.55, 'A'], [XA, 3.65, 'G'], [XA, ZG, 'G']], [s => s.R3 - s.I2, [XB, Z1, 'B'], [XB, Z2, 'B']], [s => s.R4, [XB, Z2, 'B'], [XB, 1.55, 'B'], [XB, 3.65, 'G'], [XB, ZG, 'G']],
  [s => s.I2, [XB, Z1, 'B'], [XS, Z1, 'B'], [XS, -0.7, 'T'], [XS, 1.5, 'T'], [XS, ZG, 'G'], [XB, ZG, 'G']], [s => s.I2 + s.R4, [XB, ZG, 'G'], [XA, ZG, 'G']]
].map(a => ({ f: a[0], p: a.slice(1), v: 0, path: null }));
flow.segs = segs;
function rebuild() {
  wires.forEach(w => w.m.userData.set(w.p.map(pt)));
  for (const k in comps) { const c = comps[k]; if (c.a) c.o.userData.ends(pt(c.a), pt(c.b)); }
  knobs.forEach(k => { const y = yOf(k.a[2]); k.m.position.set(k.a[0], y, k.a[1]); k.s.scale.y = Math.max(0.01, Math.abs(y)); k.s.position.set(k.a[0], y / 2, k.a[1]); });
  segs.forEach(s => { s.path = new M.Path(M.round(s.p.map(pt))); });
}
rebuild();
function look() { /* farver og ledning i stedet for spole */
  wires.forEach(w => { w.m.material = M.mat(S.farve[w.n] && (S.dc || !w.inst) ? COL[w.n] : WIRE); if (w.inst && w.inst[0] === 'L') w.m.visible = S.dc; });
  knobs.forEach(k => { k.m.material = M.mat(S.farve[k.a[2]] ? COL[k.a[2]] : 0xf7f3e8); });
  comps.L1.o.visible = comps.L2.o.visible = !S.dc;
  comps.I1.o.userData.show(fmt(S.h.I1, 0) + ' mA'); comps.I2.o.userData.show(fmt(S.h.I2, 0) + ' mA');
  comps.R2.o.visible = S.h.R2 < 1e6;
}
/* pile over grenene (trin 5) */
const pile = {};
[['A.I1', -4.6, Z1, 0, IND, 'A'], ['A.R3', -1.75, Z1, 0, UD, 'A'], ['A.R2', -1.75, Z2, 0, UD, 'A'], ['A.R1', XA, 0, 1, UD, 'A'], ['B.R3', 1.75, Z1, 0, IND, 'B'], ['B.R2', 1.75, Z2, 0, IND, 'B'], ['B.R4', XB, 0, 1, UD, 'B'], ['B.I2', 4.6, Z1, 0, UD, 'B']].forEach(p => {
  const a = M.arrow(p[4], p[3] ? 1.7 : 1.25); a.position.set(p[1], 0.95, p[2]); if (p[3]) a.rotation.y = -Math.PI / 2; a.visible = false; kreds.add(a); pile[p[0]] = a;
});

/* etiketter */
const mid = (c, dy) => { const p = V(); return () => { const o = comps[c]; if (o.src) return p.set(o.src[0], 1.0, o.src[1] - 0.2); p.copy(o.o.position); p.y += dy; return p; }; };
const L = {}; ['R3', 'R2'].forEach(k => { L[k] = M.label(k, mid(k, 0.36), 12); }); ['R1', 'L1', 'R4', 'L2'].forEach(k => { const d = k === 'R1' || k === 'L1' ? -1 : 1, p = V(); L[k] = M.label(k, () => p.copy(comps[k].o.position).add(V(d * 0.62, 0, 0)), 0, d); }); ['I1', 'I2'].forEach(k => { L[k] = M.label(k, mid(k), 26); });
const nA = V(), nB = V(), nG = V();
L.nA = M.label('nA', () => nA.set(XA, yOf('A') + 0.2, Z1), 30); L.nB = M.label('nB', () => nB.set(XB, yOf('B') + 0.2, Z1), 30); L.nG = M.label('nG', () => nG.set(0.0, Y0 + 0.2, ZG), 16);
const NAVN = { I1: 'I₁', I2: 'I₂', R1: 'R₁', R2: 'R₂', R3: 'R₃', R4: 'R₄', L1: 'L₁', L2: 'L₂', nA: 'A', nB: 'B', nG: 'Jord' };
const VAL = { I1: '48 mA', I2: '8 mA', R1: '3 kΩ', R2: '10 kΩ', R3: '5 kΩ', R4: '3 kΩ', L1: '0,5 H', L2: '0,5 H' };
function lab(k, val, cls) { L[k].set((NAVN[k]) + (val ? '<small>' + val + '</small>' : ''), (App.sel === k ? 'sel ' : '') + (cls || '')); }
const labVals = keys => keys.forEach(k => lab(k, VAL[k]));

/* ===== Trin 2: vandkanalen, fire arme ===== */
const kanal = M.gruppe();
(function () {
  const W = 0.85, R = 5.2, w = 0.22, h = 0.75, wall = (x, z, a, b) => kanal.add(M.mesh(M.box(a, h, b, 0.05), 0xe9e2cf, { at: [x, h / 2, z], edge: true, recv: true })), l = R - W - w, m = W + w + l / 2;
  [-1, 1].forEach(s => { [-1, 1].forEach(q => { wall(s * (m - w / 2), q * (W + w / 2), l + w, w); wall(s * (W + w / 2), q * (m + w / 2), w, l); }); });
})();
const vand = new T.MeshBasicMaterial({ color: 0x4fb3e8 }), bund = [];
[[10.4, 1.7], [1.7, 10.4]].forEach((d, i) => { const p = new T.Mesh(new T.PlaneGeometry(d[0], d[1]), vand); p.rotation.x = -Math.PI / 2; p.position.y = 0.2 + i * 0.002; kanal.add(p); bund.push(p); });
const K = { vand: true, v: { W: 5, N: -2, S: -2 }, m: { W: 48, N: -12, S: -30 } };
const ARM = { W: [-1, 0], N: [0, -1], S: [0, 1], E: [1, 0] }, KN = { W: ['Ind fra venstre', 'I₁'], N: ['Bagerst', 'R₃'], S: ['Forrest', 'R₁'], E: ['Højre', 'R₂'] };
const kflow = new M.Flow(kanal, 0xffffff, 0.17, 300), karrow = {};
for (const a in ARM) {
  const d = ARM[a]; [-0.45, 0, 0.45].forEach((o, i) => kflow.segs.push({ arm: a, v: 0, o: i * 0.21, path: new M.Path([V(d[0] * 5.1 + d[1] * o, 0.36, d[1] * 5.1 + d[0] * o), V(d[0] * 0.3 + d[1] * o, 0.36, d[1] * 0.3 + d[0] * o)]) }));
  const ar = M.arrow(IND, 1.9); ar.position.set(d[0] * 3.1, 1.0, d[1] * 3.1); kanal.add(ar); karrow[a] = ar;
  const p = V(d[0] * 4.6, 0.8, d[1] * 4.6); L['k' + a] = M.label('k' + a, () => p, 16);
}
const kval = () => { const q = K.vand ? K.v : K.m; return { W: q.W, N: q.N, S: q.S, E: -(q.W + q.N + q.S) }; };
function kanalUpd() {
  const q = kval(), u = K.vand ? ' L/min' : ' mA';
  vand.color.set(K.vand ? 0x4fb3e8 : 0x7d8c9c); kflow.color(K.vand ? 0xffffff : 0xffd21f);
  for (const a in ARM) {
    const d = ARM[a], v = q[a], inn = v > 0, ar = karrow[a], s = inn ? -1 : 1; ar.visible = Math.abs(v) > 1e-6; ar.userData.color(inn ? IND : UD);
    ar.rotation.y = Math.atan2(-d[1] * s, d[0] * s); ar.scale.setScalar(0.65 + 0.5 * Math.min(1, Math.abs(v) / (K.vand ? 6 : 60)));
    L['k' + a].set((K.vand ? '' : KN[a][1] + ' ') + fmt(Math.abs(v), 1) + u + (v ? (inn ? ' ind' : ' ud') : ''), v ? (inn ? 'ind' : 'ud') : '');
  }
  kflow.segs.forEach(s => { s.v = q[s.arm] * (K.vand ? 0.42 : 0.044); });
}

/* ===== Trin 4: spolen for sig selv ===== */
const spole = M.gruppe();
const sL = M.coil(2.4), sR = M.resistor(2.4, [0xf08c1a, 0x222222, 0xd62828, 0xd4a017]), sK = M.source(0x57b8e8, 0), sp = (x, z) => V(x, Y0, z);
sL.userData.ends(sp(-2.7, -1.6), sp(-0.3, -1.6)); sR.userData.ends(sp(1.0, -1.6), sp(3.4, -1.6)); sK.position.set(-5.2, 0, 0.6); spole.add(sL, sR, sK);
[[sp(-5.2, -0.5), sp(-5.2, -1.6), sp(-2.7, -1.6)], [sp(-0.3, -1.6), sp(1.0, -1.6)], [sp(3.4, -1.6), sp(5, -1.6), sp(5, 3.2), sp(-5.2, 3.2), sp(-5.2, 1.7)]].forEach(p => spole.add(M.wire(p, WIRE)));
const sW = M.wire([sp(-2.7, -1.6), sp(-0.3, -1.6)], 0xe07b39, 0.12); sW.visible = false; spole.add(sW);
const felt = [], fm = new T.MeshBasicMaterial({ color: 0x0b6fc4, transparent: true, opacity: 0.8 });
[0.25, 1.25, 2.9, 3.9, 4.9, -0.75].forEach(a => {
  const P = []; for (let i = 0; i <= 40; i++) { const t = i / 40 * 2 * Math.PI, r = 0.62 * (1 - Math.cos(t)); P.push(V(1.35 * Math.sin(t), r * Math.sin(a), r * Math.cos(a))); }
  const m = new T.Mesh(new T.TubeGeometry(new M.Path(P), 60, 0.03, 6), fm); m.position.set(-1.5, Y0, -1.6); spole.add(m); felt.push(m);
});
const sflow = new M.Flow(spole, 0xffd21f, 0.15, 120); sflow.segs = [{ v: 0, path: new M.Path(M.round([sp(-5.2, 1.7), sp(-5.2, -1.6), sp(5, -1.6), sp(5, 3.2), sp(-5.2, 3.2), sp(-5.2, 1.69)])) }];
const TAU = 0.5 / 3000 * 1000, TMAX = 1.2, X = { t: 0, run: false, bytte: false };
const pL = V(-1.5, 0.8, -1.6), pR = V(2.2, 0.7, -1.6), pK = V(-5.2, 1, 0.4);
L.sL = M.label('sL', () => pL, 34); L.sR = M.label('sR', () => pR, 14); L.sK = M.label('sK', () => pK, 26);
const iOf = t => t <= 0 ? 0 : 1 - Math.exp(-t / TAU);
function spoleUpd() {
  const i = iOf(X.t), v = X.t > 0 ? 1 - i : 0, on = X.t > 0; sflow.segs[0].v = i * 2.1; sL.visible = !X.bytte; sW.visible = X.bytte; sK.userData.show(on ? 'TIL' : 'FRA');
  felt.forEach(f => { f.visible = !X.bytte && i > 0.02; f.scale.setScalar(Math.max(0.02, i)); });
  if (spole.visible) { L.sL.set(X.bytte ? 'Ledning<small>0 V</small>' : 'L₁<small>' + fmt(v * 100, 0) + ' % af spændingen</small>', X.bytte ? 'sel' : ''); L.sR.set('R₁<small>3 kΩ</small>'); L.sK.set('Fast spænding'); }
  const g = $('gr'); if (!g) return;
  const x = t => 44 + t / TMAX * 300, y = q => 152 - q * 128, cur = f => { let d = ''; for (let k = 0; k <= 60; k++) { const t = k / 60 * X.t; d += (k ? 'L' : 'M') + x(t).toFixed(1) + ' ' + y(f(t)).toFixed(1); } return d; };
  $('gi').setAttribute('d', on ? cur(t => 1 - Math.exp(-t / TAU)) : ''); $('gv').setAttribute('d', on ? cur(t => Math.exp(-t / TAU)) : '');
  [['di', i], ['dv', v]].forEach(q => { $(q[0]).setAttribute('cx', x(X.t)); $(q[0]).setAttribute('cy', y(q[1])); });
  $('tid').value = X.t * 100; $('tido').textContent = fmt(X.t, 2) + ' ms'; $('oi').textContent = fmt(i * 100, 0) + ' %'; $('ov').textContent = fmt(v * 100, 0) + ' %';
}

/* ===== Diagram som i opgaven ===== */
function diagram(o) {
  o = o || {}; const c = n => S.farve[n] ? 'var(--' + n + ')' : 'var(--ink)', s = k => App.sel === k ? '#fff0a8' : 'transparent', t = (x, y, k, a) => '<text x="' + x + '" y="' + y + '" text-anchor="' + (a || 'middle') + '">' + NAVN[k] + '</text><text class="a" x="' + x + '" y="' + (y + 18) + '" text-anchor="' + (a || 'middle') + '">' + (o.vals && o.vals[k] || VAL[k]) + '</text>';
  const R = (x, y, v) => v ? 'M' + x + ' ' + y + 'l9 5 -18 10 18 10 -18 10 18 10 -9 5' : 'M' + x + ' ' + y + 'l5 -9 10 18 10 -18 10 18 10 -18 5 9';
  const hit = (k, x, y, w, h, inner) => '<g class="hit" data-pick="' + k + '"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="' + s(k) + '"/>' + inner + '</g>';
  const src = (k, x, up) => hit(k, x - 32, 148, 64, 64, '<circle cx="' + x + '" cy="180" r="26" fill="#fff" stroke="var(--ink)" stroke-width="3"/><path d="M' + x + ' ' + (up ? 194 : 166) + 'V' + (up ? 170 : 190) + 'm-6 ' + (up ? 5 : -5) + 'l6 ' + (up ? -9 : 9) + ' 6 ' + (up ? 9 : -9) + '" stroke="var(--ink)" stroke-width="3" fill="none"/>');
  const coil = (k, x) => hit(k, x - 16, 128, 32, 64, S.dc ? '<path d="M' + x + ' 130V190" stroke="' + c(k === 'L1' ? 'A' : 'B') + '" stroke-width="4"/>' : '<path d="M' + x + ' 130a10 10 0 0 1 0 20a10 10 0 0 1 0 20a10 10 0 0 1 0 20" fill="none" stroke="var(--ink)" stroke-width="3"/>');
  const w = (n, d) => '<path d="' + d + '" fill="none" stroke="' + c(n) + '" stroke-width="' + (S.farve[n] ? 5 : 3) + '" stroke-linejoin="round"/>', r2 = S.h.R2 < 1e6;
  return '<svg class="dia" viewBox="15 0 435 330" role="img" aria-label="Kredsløbsdiagram fra opgaven">' +
    w('A', 'M60 154V44H195M150 44V130M150 104H195') + w(S.dc ? 'A' : 'x', 'M150 190V204') + w('B', 'M245 44H380V154M290 44V130M245 104H290') + w(S.dc ? 'B' : 'x', 'M290 190V204') + w('G', 'M60 206V282H380V206M150 254V282M290 254V282M220 282V304') +
    '<path d="M204 304h32M210 311h20M216 318h8" stroke="' + c('G') + '" stroke-width="3"/>' +
    hit('R3', 192, 30, 56, 28, '<path d="' + R(195, 44) + '" fill="none" stroke="var(--ink)" stroke-width="3"/>') + (r2 ? hit('R2', 192, 90, 56, 28, '<path d="' + R(195, 104) + '" fill="none" stroke="var(--ink)" stroke-width="3"/>') : '') +
    coil('L1', 150) + coil('L2', 290) + hit('R1', 136, 200, 28, 58, '<path d="' + R(150, 204, 1) + '" fill="none" stroke="var(--ink)" stroke-width="3"/>') + hit('R4', 276, 200, 28, 58, '<path d="' + R(290, 204, 1) + '" fill="none" stroke="var(--ink)" stroke-width="3"/>') +
    src('I1', 60, true) + src('I2', 380, false) +
    [['A', 150, 44], ['A', 150, 104], ['B', 290, 44], ['B', 290, 104], ['G', 150, 282], ['G', 220, 282], ['G', 290, 282]].map(p => '<circle cx="' + p[1] + '" cy="' + p[2] + '" r="7" fill="' + c(p[0]) + '"/>').join('') +
    '<text x="150" y="24" text-anchor="middle" style="fill:var(--A)">A' + (o.v ? ' = ' + fmt(sol.A) + ' V' : '') + '</text><text x="290" y="24" text-anchor="middle" style="fill:var(--B)">B' + (o.v ? ' = ' + fmt(sol.B) + ' V' : '') + '</text>' +
    '<text x="220" y="20" text-anchor="middle">R₃</text><text class="a" x="220" y="76" text-anchor="middle">' + (o.vals && o.vals.R3 || VAL.R3) + '</text>' + (r2 ? '<text x="220" y="136" text-anchor="middle">R₂ <tspan style="font-weight:500;font-size:15px;fill:var(--svag)">' + (o.vals && o.vals.R2 || VAL.R2) + '</tspan></text>' : '') +
    t(168, 156, 'L1', 'start') + t(308, 156, 'L2', 'start') + t(168, 226, 'R1', 'start') + t(308, 226, 'R4', 'start') + t(60, 232, 'I1').replace(/x="60"/g, 'x="70"').replace(/middle/g, 'start') + t(390, 232, 'I2', 'start') + '</svg>';
}

/* ===== De otte trin ===== */
const v = (n, s) => '<span class="c' + s + '"><i>' + n + '</i><sub>' + s + '</sub></span>', VA = v('V', 'A'), VB = v('V', 'B');
const btn = (a, t, on, c) => '<button data-a="' + a + '" class="' + (c || '') + (on ? ' on' : '') + '">' + t + '</button>';
const CAM = { th: -0.14, ph: 0.66, d: 29, x: 0, y: 0.2, z: 0.5 }, HOJ = { th: -0.34, ph: 0.86, d: 29.5, x: 0, y: 0.9, z: 0.1 };
const TERMS = [
  ['A.I1', 'I₁', '48'], ['A.R1', 'R₁', fr(VA, '3')], ['A.R2', 'R₂', fr(VA + ' − ' + VB, '10')], ['A.R3', 'R₃', fr(VA + ' − ' + VB, '5')],
  ['B.R2', 'R₂', fr(VA + ' − ' + VB, '10')], ['B.R3', 'R₃', fr(VA + ' − ' + VB, '5')], ['B.R4', 'R₄', fr(VB, '3')], ['B.I2', 'I₂', '8']];
const LIN = [
  ['Gang begge ligninger med 30', '19' + VA + ' − 9' + VB + ' = 1440<br>9' + VA + ' − 19' + VB + ' = 240'],
  ['Isolér V<sub>A</sub> i ligning B', VA + ' = ' + fr('240 + 19' + VB, '9')],
  ['Sæt ind i ligning A, og gang med 9', '4560 + 361' + VB + ' − 81' + VB + ' = 12960'],
  ['Løs for V<sub>B</sub>', '280' + VB + ' = 8400 &nbsp;→&nbsp; ' + VB + ' = 30 V'],
  ['Sæt V<sub>B</sub> tilbage', VA + ' = ' + fr('240 + 19 · 30', '9') + ' = 90 V']];
const GREN = [['R1', VA, '3', '90', 'mod jord'], ['R4', VB, '3', '30', 'mod jord'], ['R2', VA + ' − ' + VB, '10', '90 − 30', 'fra A mod B'], ['R3', VA + ' − ' + VB, '5', '90 − 30', 'fra A mod B']];
const draw = App.draw;
const eq = {}, st = { kn: 0, los: 0, gr: 0, pre: 0 };
const base = o => { S.h = Object.assign({}, OPG); S.dc = !!o.dc; S.farve = Object.assign({ A: 0, B: 0, G: 0 }, o.f); S.high = !!o.high; };
const steps = [
  { t: 'Opgaven', min: 1, cam: CAM, scene: kreds,
    enter() { base({}); labVals(['I1', 'I2', 'R1', 'R2', 'R3', 'R4', 'L1', 'L2']); },
    body: () => '<h2>Find alle knudespændinger og grenstrømme</h2><p>Steady state, kun jævnstrøm. Tryk på en del i diagrammet eller på bordet.</p>' + diagram(),
    tale: 'Vi har to strømkilder, fire modstande og to spoler. Vi skal finde spændingen i hver knude og strømmen i hver gren med Kirchhoffs strømlov. Kredsløbet på bordet er præcis det samme som i diagrammet.' },
  { t: 'Strømloven', min: 2, cam: { th: -0.24, ph: 0.62, d: 26, x: 0, y: 0, z: 0 }, scene: kanal,
    enter() { kanalUpd(); },
    body() {
      const q = K.vand ? K.v : K.m, r = K.vand ? 6 : 60, sl = a => '<div class="sl"><label for="k' + a + '">' + (K.vand ? KN[a][0].replace('Ind fra venstre', 'Venstre') : KN[a][1]) + '</label><input type="range" id="k' + a + '" min="' + -r + '" max="' + r + '" step="' + (K.vand ? 0.5 : 1) + '" value="' + q[a] + '"><output id="o' + a + '"></output></div>';
      return '<h2>Det, der løber ind, løber ud</h2><div class="lov">Σ<i>I</i><sub>ind</sub> = Σ<i>I</i><sub>ud</sub></div>'.replace('Σ<i>I</i><sub>ind</sub>', '<span class="ind">Σ<i>I</i><sub>ind</sub></span>').replace('Σ<i>I</i><sub>ud</sub>', '<span class="ud">Σ<i>I</i><sub>ud</sub></span>') +
        '<div class="rk">' + btn('vand', 'Vand i en kanal', K.vand) + btn('strom', 'Strøm i en knude', !K.vand) + '</div>' + sl('W') + sl('N') + sl('S') + '<div class="sl"><span>' + (K.vand ? 'Højre' : 'R₂') + '</span><span>følger af loven</span><output id="oE"></output></div><div class="bal" id="kb"></div>';
    },
    live() {
      const q = kval(), u = K.vand ? '' : ' mA'; let a = 0, b = 0; for (const k in q) { $('o' + k).textContent = (q[k] > 0 ? '+' : '') + fmt(q[k], 1) + u; if (q[k] > 0) a += q[k]; else b -= q[k]; }
      $('kb').innerHTML = soejler([['ind', Object.keys(q).filter(k => q[k] > 0).map(k => [q[k], '#0b6fc4', K.vand ? '' : KN[k][1]])], ['ud', Object.keys(q).filter(k => q[k] < 0).map(k => [-q[k], '#d45a00', K.vand ? '' : KN[k][1]])]], Math.max(a, b, K.vand ? 6 : 60)); kanalUpd();
    },
    act(a) { K.vand = a === 'vand'; draw(); }, input(id, x) { (K.vand ? K.v : K.m)[id[1]] = x; this.live(); },
    next() { if (K.vand) { K.vand = false; draw(); return true; } }, back() { if (!K.vand) { K.vand = true; draw(); return true; } },
    tale: 'Tænk på vand i en kanal: der kan ikke hobe sig vand op i krydset, så fem liter ind giver fem liter ud. Strøm er det samme, for en knude kan ikke gemme ladning. Det er Kirchhoffs strømlov. Tallene her er knude A i vores opgave: 48 ind, og 30 + 12 + 6 ud. Er et svar negativt, løber strømmen bare den anden vej.' },
  { t: 'Knuderne', min: 1.5, cam: { th: -0.1, ph: 0.6, d: 29.5, x: 0, y: 0, z: 0.4 }, scene: kreds,
    enter() { const n = st.kn; base({ f: { A: n > 0, B: n > 1, G: n > 2 } }); ['I1', 'I2', 'R1', 'R2', 'R3', 'R4', 'L1', 'L2'].forEach(k => lab(k)); if (n > 0) lab('nA', '', 'A'); if (n > 1) lab('nB', '', 'B'); if (n > 2) lab('nG', '0 V', 'G'); },
    body: () => '<h2>Syv prikker, men hvor mange knuder?</h2><p>Alt, der er forbundet med ren ledning, er samme knude.</p><div class="rk">' + btn('1', 'Knude A', st.kn > 0, 'A') + btn('2', 'Knude B', st.kn > 1, 'B') + btn('3', 'Jord', st.kn > 2, 'G') + '</div>' + diagram() +
      (st.kn > 2 ? '<div class="lov"><span>3 knuder, 2 ukendte: ' + VA + ' og ' + VB + '</span></div>' : ''),
    act(a) { st.kn = +a; draw(); }, next() { if (st.kn < 3) { st.kn++; draw(); return true; } }, back() { if (st.kn) { st.kn--; draw(); return true; } },
    pick(k) { const n = { nA: 1, nB: 2, nG: 3 }[k]; if (n) { st.kn = n; draw(); return true; } },
    tale: 'Der er syv prikker i tegningen, men prikker, der er forbundet med ren ledning, har samme spænding. Så der er kun tre knuder. Jord sætter vi til 0 V. Tilbage er to ukendte, V_A og V_B, og derfor skal vi bruge to ligninger. Strengt taget er der også et punkt mellem hver spole og dens modstand, men det får samme spænding som A og B, når spolen er en ledning. Det viser vi nu.' },
  { t: 'Spolen', min: 2.5, cam: { th: -0.18, ph: 0.78, d: 23, x: 0, y: 0.2, z: 0.6 }, scene: spole,
    enter() { spoleUpd(); },
    body: () => '<h2>I steady state er spolen en ledning</h2><div class="lov"><i>v</i><sub>L</sub> = <i>L</i> · ' + fr('d<i>i</i>', 'd<i>t</i>') + (X.bytte ? ' = 0' : '') + '</div>' +
      '<svg id="gr" class="dia" viewBox="0 0 360 182" role="img" aria-label="Strøm og spænding over tid"><path d="M44 16V152H350" fill="none" stroke="var(--ink)" stroke-width="2"/><path d="M44 24H346" stroke="var(--linje)" stroke-width="2"/><path d="M' + (44 + 5 * TAU / TMAX * 300) + ' 24V152" stroke="var(--svag)" stroke-dasharray="4 4"/><text class="a" x="38" y="29" text-anchor="end">100</text><text class="a" x="38" y="156" text-anchor="end">0</text><text class="a" x="350" y="174" text-anchor="end">tid i ms (0 til 1,2)</text><text class="a" x="' + (40 + 5 * TAU / TMAX * 300) + '" y="98" text-anchor="end">5 τ</text><path id="gi" fill="none" stroke="var(--ind)" stroke-width="4"/><path id="gv" fill="none" stroke="var(--ud)" stroke-width="4"/><circle id="di" r="6" fill="var(--ind)"/><circle id="dv" r="6" fill="var(--ud)"/></svg>' +
      '<div class="svar"><div style="background:var(--ind)">Strøm<b id="oi"></b></div><div style="background:var(--ud)">Spænding over spolen<b id="ov"></b></div></div><div class="sl"><label for="tid">Tid</label><input id="tid" type="range" min="0" max="120" step="1"><output id="tido"></output></div><div class="rk">' + btn('taend', 'Tænd (slowmotion)', false, 'gul') + btn('byt', 'Skift til ledning', X.bytte) + '</div><p>τ = <i>L</i>/<i>R</i> = 0,5 / 3000 = 0,17 ms</p>',
    live: spoleUpd,
    act(a) { if (a === 'taend') { X.t = 0.001; X.run = true; X.bytte = false; } else { X.bytte = !X.bytte; X.run = false; X.t = TMAX; } draw(); },
    input(id, x) { X.t = x / 100; X.run = false; spoleUpd(); },
    next() { if (!X.t) { this.act('taend'); return true; } if (!X.bytte) { this.act('byt'); return true; } }, back() { if (X.bytte) { X.bytte = false; draw(); return true; } if (X.t) { X.t = 0; X.run = false; draw(); return true; } },
    tale: 'Her er grenen med L₁ og R₁ for sig selv på en fast spænding. Når vi tænder, stritter spolen imod, fordi strømmen ændrer sig. Magnetfeltet bygges op. Efter fem tidskonstanter, under 1 ms, står alt stille. Så er di/dt nul, spændingen over spolen er nul, og vi må skifte den ud med en ledning. De 0,5 H betyder altså intet for svaret.' },
  { t: 'Ligningerne', min: 2.5, cam: { th: -0.08, ph: 0.64, d: 28.5, x: 0, y: 0.2, z: 0.3 }, scene: kreds,
    enter() { base({ dc: true, f: { A: 1, B: 1, G: 1 } }); ['I1', 'I2', 'R1', 'R2', 'R3', 'R4'].forEach(k => lab(k, VAL[k])); lab('nA', '', 'A'); lab('nB', '', 'B'); for (const p in pile) pile[p].visible = !!eq[p]; const l = this.sidst; if (l) { const k = l.split('.')[1]; L[k].set(NAVN[k] + '<small>' + VAL[k] + '</small>', l === 'A.I1' || /^B\.R[23]/.test(l) ? 'ind' : 'ud'); } },
    body() {
      const t = i => { const q = TERMS[i], on = eq[q[0]]; return '<button data-a="' + q[0] + '" class="tm' + (on ? ' on' : '') + '" aria-label="Led for ' + q[1] + '">' + (on ? q[2] : q[1]) + '</button>'; }, all = TERMS.every(q => eq[q[0]]);
      return '<h2>KCL i hver knude, Ohm i hver gren</h2><p>Tryk på en gren for at skrive leddet. Alt er i mA, V og kΩ.</p><div class="eq"><h3 class="cA">Knude A</h3><div class="l">' + t(0) + '=' + t(1) + '+' + t(2) + '+' + t(3) + '</div></div><div class="eq"><h3 class="cB">Knude B</h3><div class="l">' + t(4) + '+' + t(5) + '=' + t(6) + '+' + t(7) + '</div></div><p><span class="ind">Blå pil: strøm ind.</span> <span class="ud">Orange pil: strøm ud.</span></p><div class="rk">' + (all ? btn('ryd', 'Start forfra') : btn('alle', 'Skriv resten')) + '</div>' + (all ? '<div class="lov">2 ligninger, 2 ukendte</div>' : '');
    },
    act(a) { if (a === 'alle') TERMS.forEach(q => { eq[q[0]] = 1; }); else if (a === 'ryd') { TERMS.forEach(q => { eq[q[0]] = 0; }); this.sidst = null; } else { eq[a] = eq[a] ? 0 : 1; this.sidst = eq[a] ? a : null; } draw(); },
    pick(k) { const q = TERMS.find(q => q[0].endsWith('.' + k) && !eq[q[0]]); if (q) { this.act(q[0]); return true; } },
    next() { const q = TERMS.find(q => !eq[q[0]]); if (q) { this.act(q[0]); return true; } this.sidst = null; }, back() { const q = TERMS.slice().reverse().find(q => eq[q[0]]); if (q) { eq[q[0]] = 0; this.sidst = null; draw(); return true; } },
    tale: 'Vi tager knude A først. Kilden sender 48 mA ind. Ud går strømmen gennem R₁ mod jord og gennem R₂ og R₃ mod B. Hver strøm er spændingsforskellen delt med modstanden. I knude B kommer strømmen ind gennem R₂ og R₃ og går ud gennem R₄ og I₂.' },
  { t: 'Spændinger', min: 2, rul: () => st.los > 0, cam: HOJ, scene: kreds,
    enter() { const d = st.los > 4; base({ dc: true, high: d, f: { A: 1, B: 1, G: 1 } }); ['I1', 'I2', 'R1', 'R2', 'R3', 'R4'].forEach(k => lab(k)); lab('nA', d ? '90 V' : '? V', 'A'); lab('nB', st.los > 3 ? '30 V' : '? V', 'B'); lab('nG', '0 V', 'G'); },
    body: () => '<h2>Løs de to ligninger</h2>' + LIN.slice(0, st.los).map(l => '<div class="ln"><small>' + l[0] + '</small><b>' + l[1] + '</b></div>').join('') + (st.los < 5 ? '<div class="rk">' + btn('n', st.los ? 'Næste linje' : 'Vis første linje', false, 'gul') + '</div>' : '<div class="svar"><div style="background:var(--A)">V<sub>A</sub><b>90 V</b></div><div style="background:var(--B)">V<sub>B</sub><b>30 V</b></div></div>'),
    act() { this.next(); }, next() { if (st.los < 5) { st.los++; draw(); return true; } }, back() { if (st.los) { st.los--; draw(); return true; } },
    tale: 'Vi ganger med 30 for at slippe for brøker, isolerer V_A og sætter ind. Det giver V_B = 30 V og V_A = 90 V. På bordet er højden nu spændingen: kilden løfter ladningen op til 90 V, og modstandene er ramperne ned igen. A ligger højest, så strømmen løber fra A mod B.' },
  { t: 'Grenstrømme', min: 1.5, rul: () => st.gr > 0, cam: HOJ, scene: kreds,
    enter() { base({ dc: true, high: true, f: { A: 1, B: 1, G: 1 } }); lab('nA', '90 V', 'A'); lab('nB', '30 V', 'B'); lab('nG', '0 V', 'G'); lab('I1', '48 mA'); lab('I2', '8 mA'); GREN.forEach((g, i) => lab(g[0], i < st.gr ? fmt(sol[g[0]]) + ' mA' : '? mA', i === st.gr - 1 ? 'sel' : '')); },
    body: () => '<h2>Ohms lov på hver gren</h2><div class="lov"><i>I</i> = ' + fr('<i>V</i><sub>fra</sub> − <i>V</i><sub>til</sub>', '<i>R</i>') + '</div>' + GREN.slice(0, st.gr).map(g => '<div class="ln"><small>' + NAVN[g[0]] + (g[0] === 'R1' ? ' og L₁' : g[0] === 'R4' ? ' og L₂' : '') + ', ' + g[4] + '</small><b>' + fr(g[1], g[2]) + ' = ' + fr(g[3], g[2]) + ' = ' + fmt(sol[g[0]]) + ' mA</b></div>').join('') + (st.gr < 4 ? '<div class="rk">' + btn('n', st.gr ? 'Næste gren' : 'Første gren', false, 'gul') + '</div>' : ''),
    act() { this.next(); }, next() { if (st.gr < 4) { st.gr++; draw(); return true; } }, back() { if (st.gr) { st.gr--; draw(); return true; } },
    tale: 'Nu kender vi spændingerne, så resten er Ohms lov. R₁ får 90 V over 3 kΩ, altså 30 mA. R₄ får 10 mA. R₂ og R₃ har begge 60 V over sig, så den mindste modstand, R₃, får dobbelt så meget strøm som R₂.' },
  { t: 'Kontrol', min: 2, cam: HOJ, scene: kreds,
    enter() { const h = this.h || OPG; base({ dc: true, high: true, f: { A: 1, B: 1, G: 1 } }); S.h = Object.assign({}, h); this.lbl(); },
    lbl() { sol = solve(S.h); lab('nA', fmt(sol.A) + ' V', 'A'); lab('nB', fmt(sol.B) + ' V', 'B'); lab('nG', '0 V', 'G'); ['I1', 'I2', 'R1', 'R3', 'R4'].forEach(k => lab(k, fmt(Math.abs(sol[k])) + ' mA')); if (S.h.R2 < 1e6) lab('R2', fmt(sol.R2) + ' mA'); else L.R2.off(); look(); },
    body() {
      const P = ['Opgaven', 'I₂ slukket', 'Uden R₂', 'I₂ = 40 mA'];
      return '<h2>Passer det, og hvad nu hvis?</h2><div class="rk">' + P.map((p, i) => btn('p' + i, p, st.pre === i)).join('') + '</div><div class="sl"><label for="sI1">I₁</label><input id="sI1" type="range" min="0" max="60" value="' + S.h.I1 + '"><output id="oI1"></output></div><div class="sl"><label for="sI2">I₂</label><input id="sI2" type="range" min="0" max="60" value="' + S.h.I2 + '"><output id="oI2"></output></div>' + (S.h.R2 < 1e6 ? '<div class="sl"><label for="sR2">R₂</label><input id="sR2" type="range" min="1" max="30" value="' + S.h.R2 + '"><output id="oR2"></output></div>' : '') + '<div class="bal" id="kb"></div>';
    },
    live() {
      this.lbl(); $('oI1').textContent = S.h.I1 + ' mA'; $('oI2').textContent = S.h.I2 + ' mA'; if ($('oR2')) $('oR2').textContent = S.h.R2 + ' kΩ';
      const bal = (n, c, q) => { const i = q.filter(x => x[1] > 0.005), u = q.filter(x => x[1] < -0.005), m = Math.max(S.h.I1, S.h.I2, sol.R2 + sol.R3, 10), s = i.reduce((a, x) => a + x[1], 0); return '<h3 class="' + c + '">' + n + ': ' + fmt(s) + ' mA ind, ' + fmt(s) + ' mA ud</h3>' + soejler([['ind', i.map(x => [x[1], '#0b6fc4', NAVN[x[0]]])], ['ud', u.map(x => [-x[1], '#d45a00', NAVN[x[0]]])]], m); };
      $('kb').innerHTML = bal('Knude A', 'cA', [['I1', sol.I1], ['R1', -sol.R1], ['R2', -sol.R2], ['R3', -sol.R3]]) + bal('Knude B', 'cB', [['R2', sol.R2], ['R3', sol.R3], ['R4', -sol.R4], ['I2', -sol.I2]]) + (sol.B < -0.05 ? '<p class="ud"><b>V<sub>B</sub> er negativ: strømmen i R₄ er vendt.</b></p>' : '');
    },
    act(a) { st.pre = +a[1]; this.h = [OPG, { I1: 48, I2: 0, R2: 10 }, { I1: 48, I2: 8, R2: 1e9 }, { I1: 48, I2: 40, R2: 10 }][st.pre]; draw(); },
    input(id, x) { S.h[id.slice(1)] = x; this.h = Object.assign({}, S.h); st.pre = -1; document.querySelectorAll('#body .rk .on').forEach(b => b.classList.remove('on')); this.live(); },
    tale: 'Kontrollen er strømloven igen. I A går 48 ind, og 30 + 6 + 12 = 48 går ud. I B går 6 + 12 = 18 ind, og 10 + 8 = 18 går ud. Vis så ét forsøg: sæt I₂ op på 40 mA. Så trækker kilden mere, end A kan levere, B kommer under jord, og strømmen i R₄ vender. Loven holder stadig.' }
];
function soejler(r, m) { return App.soejler(r, m); }

const FORK = {
  I1: 'Strømkilde. Den skubber altid 48 mA ind i knude A, uanset spændingen.', I2: 'Strømkilde. Pilen peger ned, så den trækker 8 mA ud af knude B.',
  R1: 'Farvekode orange, sort, rød: 3, 0 og to nuller, altså 3 kΩ.', R4: 'Farvekode orange, sort, rød: 3, 0 og to nuller, altså 3 kΩ.', R2: 'Farvekode brun, sort, orange: 1, 0 og tre nuller, altså 10 kΩ.', R3: 'Farvekode grøn, sort, rød: 5, 0 og to nuller, altså 5 kΩ.',
  L1: 'Spole. Den stritter kun imod, når strømmen ændrer sig.', L2: 'Spole. Den stritter kun imod, når strømmen ændrer sig.' };

return {
  steps: steps,
  before() { for (const p in pile) pile[p].visible = false; },
  after() { sol = solve(S.h); look(); for (const k in comps) M.select(comps[k].o, App.sel === k); },
  diagram() {
    const i = App.i, cu = {};
    if (i > 5) for (const k in VAL) { const r = k === 'L1' ? 'R1' : k === 'L2' ? 'R4' : k, gi = GREN.findIndex(g => g[0] === r); if (i > 6 || gi < 0 || gi < st.gr) cu[k] = fmt(Math.abs(sol[r])) + ' mA'; }
    return diagram({ v: i > 5 || (i === 5 && st.los > 4), vals: cu });
  },
  high: { ok: i => steps[i].scene === kreds && i > 4, get: () => S.high, set: b => { S.high = b; } },
  info(k) {
    if (!FORK[k] || steps[App.i].scene !== kreds) return null;
    const d = [['Værdi', k === 'I1' ? S.h.I1 + ' mA' : k === 'I2' ? S.h.I2 + ' mA' : k === 'R2' ? S.h.R2 + ' kΩ' : VAL[k]]];
    if (App.i > 6 && k[0] === 'R') { const u = k === 'R1' ? sol.A : k === 'R4' ? sol.B : sol.A - sol.B; d.push(['Spænding', fmt(Math.abs(u)) + ' V'], ['Strøm', fmt(Math.abs(sol[k])) + ' mA'], ['Effekt', fmt(Math.abs(u * sol[k]), 0) + ' mW']); }
    return { t: NAVN[k], dl: d, p: FORK[k] };
  },
  font() { look(); spoleUpd(); },
  tick(dt, run) {
    const s = steps[App.i].scene;
    if (s === kreds) {
      const k = 1 - Math.exp(-dt * 6), g = { A: sol.A, B: sol.B, k: S.high ? 1 : 0 }; let ch = 0;
      for (const q in g) { const d = g[q] - vis[q]; if (Math.abs(d) > (q === 'k' ? 0.002 : 0.05)) { vis[q] += d * k; ch = 1; } else if (d) { vis[q] = g[q]; ch = 1; } }
      if (ch) rebuild(); segs.forEach(q => { q.v = q.f(sol) * 0.045; }); segs[3].hide = S.h.R2 >= 1e6; flow.step(run);
    } else if (s === kanal) kflow.step(run);
    else { if (X.run && run) { X.t = Math.min(TMAX, X.t + run * TMAX / 6); if (X.t >= TMAX) X.run = false; spoleUpd(); } sflow.step(run); }
  }
};
});
