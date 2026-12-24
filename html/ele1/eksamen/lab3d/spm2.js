/* Spørgsmål 2: Kirchhoffs spændingslov (KVL) med maskestrømme. Enheder i regningen: V, Ω og A; strømme vises i mA. */
App.add(2, 'Kirchhoffs spændingslov (KVL)', function () {
'use strict';
const T = THREE, M = M3, A = App, D = A.D, $ = M.$, V = M.V, fmt = M.fmt, fr = M.fr, draw = A.draw, btn = A.btn;
const OP = '#0b6fc4', NED = '#d45a00', BR = 0x7a4a21, SO = 0x222222, GU = 0xd4a017;

/* ===== Kredsløbet løst (jord = 0 V). A = venstre, B = midt, C = højre ===== */
const OPG = { V1: 12, V2: 10, R3: 300, kort: 0 };
function solve(h) {
  const a = -h.V1, c = h.V2, b = h.kort ? c : a * 200 / 300, r1 = (b - a) / 100 * 1e3, r2 = -b / 200 * 1e3, r3 = (c - a) / h.R3 * 1e3;
  return { A: a, B: b, C: c, G: 0, R1: r1, R2: r2, R3: r3, I1: r3 + r1, I2: r3 + r1 - r2, I3: r3, C1: r1 - r2 };
}
window.SPM2 = { solve: solve };
let h = Object.assign({}, OPG), sol = solve(h);

/* ===== 3D-kredsløbet, lagt som i opgavens figur ===== */
const XL = -4.5, XR = 4.5, Z3 = -3.9, ZM = -0.9, ZG = 4.1, FART = 0.024;
const K = A.Kreds({
  v: { A: -12, B: -8, C: 10, G: 0 }, H: 2.9 / 22, jord: [0, 4.95],
  dele: {
    V1: { o: M.batt(2.4, 0x3f7fbf), a: [XL, 0.4, 'A'], b: [XL, 2.8, 'G'] }, V2: { o: M.batt(2.4, 0x3f7fbf), a: [XR, 2.8, 'G'], b: [XR, 0.4, 'C'] },
    R1: { o: M.resistor(2.4, [BR, SO, BR, GU]), a: [-1.1, ZM, 'B'], b: [-3.5, ZM, 'A'] }, R2: { o: M.resistor(2.4, [0xd62828, SO, BR, GU]), a: [0, 2.8, 'G'], b: [0, 0.4, 'B'] },
    R3: { o: M.resistor(2.4, [0xf08c1a, SO, BR, GU]), a: [1.2, Z3, 'C'], b: [-1.2, Z3, 'A'] }, C1: { o: M.cap(2.4), a: [3.5, ZM, 'C'], b: [1.1, ZM, 'B'], vis: () => !h.kort }
  },
  ledn: [
    ['A', [XL, ZM, 'A'], [XL, 0.4, 'A']], ['A', [XL, ZM, 'A'], [XL, Z3, 'A'], [-1.2, Z3, 'A']], ['A', [XL, ZM, 'A'], [-3.5, ZM, 'A']],
    ['B', [-1.1, ZM, 'B'], [1.1, ZM, 'B']], ['B', [0, ZM, 'B'], [0, 0.4, 'B']], ['C', [3.5, ZM, 'C'], [XR, ZM, 'C']], ['C', [XR, ZM, 'C'], [XR, Z3, 'C'], [1.2, Z3, 'C']], ['C', [XR, ZM, 'C'], [XR, 0.4, 'C']],
    ['G', [XL, 2.8, 'G'], [XL, ZG, 'G'], [0, ZG, 'G']], ['G', [XR, 2.8, 'G'], [XR, ZG, 'G'], [0, ZG, 'G']], ['G', [0, 2.8, 'G'], [0, ZG, 'G']], ['G', [0, ZG, 'G'], [0, 4.95, 'G']],
    ['B', [1.1, ZM, 'B'], [3.5, ZM, 'C'], () => h.kort]
  ],
  knuder: [[XL, ZM, 'A'], [0, ZM, 'B'], [XR, ZM, 'C'], [0, ZG, 'G']],
  stroem: [
    [() => sol.R3 * FART, [XR, ZM, 'C'], [XR, Z3, 'C'], [1.2, Z3, 'C'], [-1.2, Z3, 'A'], [XL, Z3, 'A'], [XL, ZM, 'A']], [() => sol.R1 * FART, [0, ZM, 'B'], [-1.1, ZM, 'B'], [-3.5, ZM, 'A'], [XL, ZM, 'A']],
    [() => sol.R2 * FART, [0, ZG, 'G'], [0, 2.8, 'G'], [0, 0.4, 'B'], [0, ZM, 'B']], [() => sol.I1 * FART, [XL, ZM, 'A'], [XL, 0.4, 'A'], [XL, 2.8, 'G'], [XL, ZG, 'G'], [0, ZG, 'G']],
    [() => sol.I2 * FART, [0, ZG, 'G'], [XR, ZG, 'G'], [XR, 2.8, 'G'], [XR, 0.4, 'C'], [XR, ZM, 'C']], [() => -sol.C1 * FART, [XR, ZM, 'C'], [3.5, ZM, 'C'], [1.1, ZM, 'B'], [0, ZM, 'B'], () => h.kort]
  ]
});
const L = A.etiketter('2-'), NAVN = { V1: 'V₁', V2: 'V₂', R1: 'R₁', R2: 'R₂', R3: 'R₃', C1: 'C₁' }, VAL = { V1: '12 V', V2: '10 V', R1: '100 Ω', R2: '200 Ω', R3: '300 Ω', C1: '100 µF' };
['R1', 'R3'].forEach(k => L.ny(k, K.midt(k, 0, 0.36), 12)); L.ny('C1', K.midt('C1', 0, 1.0), 10); L.ny('R2', K.midt('R2', 0.62), 0, 1); L.ny('V1', K.midt('V1', -0.6), 0, -1); L.ny('V2', K.midt('V2', 0.6), 0, 1);
L.ny('nA', K.ved(XL, ZM, 'A', 0.2), 24); L.ny('nB', K.ved(0, ZM, 'B', 0.2), 24); L.ny('nC', K.ved(XR, ZM, 'C', 0.2), 24); L.ny('nG', K.ved(0.75, ZG + 0.75, 'G', 0), 0, 1);
const lab = (k, v, c) => L.vis(k, NAVN[k], v, c), dele = Object.keys(NAVN);

/* maskestrømme */
const ringe = [[0x6a3fd1, -2.25, 1.6, 1.35, 1.1], [0xc2286b, 2.25, 1.6, 1.35, 1.1], [0x0a7d4f, 0, -2.4, 2.7, 0.62]].map((r, i) => { const g = M.ring(r[0], r[3], r[4]); g.position.set(r[1], 0.4, r[2]); g.visible = false; K.g.add(g); const p = V(r[1], 0.4, r[2]); L.ny('m' + i, () => p, 0, 1); return g; });
const maske = (i, on, v) => { ringe[i].visible = on; if (on) L.vis('m' + i, ['I₁', 'I₂', 'I₃'][i], v, 'ABC'[i]); };
/* pile langs vandringen i en sløjfe */
const pile = {};
[['1.V1', XL, 1.6, -1], ['1.R2', 0, 1.6, 1], ['1.R1', -2.3, ZM, 2], ['2.V2', XR, 1.6, 1], ['2.R3', 0, Z3, 2], ['2.R1', -2.3, ZM, 0], ['2.R2', 0, 1.6, -1]].forEach(p => { const a = M.arrow(/V/.test(p[0]) ? 0x0b6fc4 : 0xd45a00, 1.8); a.position.set(p[1] + (p[3] % 2 ? (p[1] > 0 ? -0.85 : 0.85) : 0), 0.45, p[2] + (p[3] % 2 ? 0 : 0.85)); a.rotation.y = p[3] * Math.PI / 2; a.visible = false; K.g.add(a); pile[p[0]] = a; });

/* ===== Trin 2: vandreturen rundt i en enkel sløjfe ===== */
const tur = { V: 12, R1: 100, R2: 200, u: 0 }, tI = () => tur.V / (tur.R1 + tur.R2) * 1e3, tQ = () => tur.V * tur.R2 / (tur.R1 + tur.R2);
const K2 = A.Kreds({
  v: { G: 0, P: 12, Q: 8 }, H: 0.19, jord: [0, 3.5],
  dele: { bV: { o: M.batt(2.4, 0x3f7fbf), a: [-3.8, 1.5, 'G'], b: [-3.8, -0.9, 'P'] }, bR1: { o: M.resistor(2.4, [BR, SO, BR, GU]), a: [-1.2, -2.3, 'P'], b: [1.2, -2.3, 'Q'] }, bR2: { o: M.resistor(2.4, [0xd62828, SO, BR, GU]), a: [3.8, -0.9, 'Q'], b: [3.8, 1.5, 'G'] } },
  ledn: [['P', [-3.8, -0.9, 'P'], [-3.8, -2.3, 'P'], [-1.2, -2.3, 'P']], ['Q', [1.2, -2.3, 'Q'], [3.8, -2.3, 'Q'], [3.8, -0.9, 'Q']], ['G', [3.8, 1.5, 'G'], [3.8, 2.7, 'G'], [-3.8, 2.7, 'G'], [-3.8, 1.5, 'G']], ['G', [0, 2.7, 'G'], [0, 3.5, 'G']]],
  knuder: [[-3.8, -2.3, 'P'], [3.8, -2.3, 'Q'], [0, 2.7, 'G']],
  stroem: [[() => tI() * 0.03, [0, 2.7, 'G'], [-3.8, 2.7, 'G'], [-3.8, 1.5, 'G'], [-3.8, -0.9, 'P'], [-3.8, -2.3, 'P'], [-1.2, -2.3, 'P'], [1.2, -2.3, 'Q'], [3.8, -2.3, 'Q'], [3.8, -0.9, 'Q'], [3.8, 1.5, 'G'], [3.8, 2.7, 'G'], [0, 2.7, 'G']]]
});
K2.hoej = true;
const VEJ = [[[0, 2.7, 'G'], [-3.8, 2.7, 'G'], [-3.8, 1.5, 'G'], [-3.8, -0.9, 'P'], [-3.8, -2.3, 'P']], [[-3.8, -2.3, 'P'], [-1.2, -2.3, 'P'], [1.2, -2.3, 'Q'], [3.8, -2.3, 'Q']], [[3.8, -2.3, 'Q'], [3.8, -0.9, 'Q'], [3.8, 1.5, 'G'], [3.8, 2.7, 'G'], [0, 2.7, 'G']]];
const gaa = M.mesh(new T.SphereGeometry(0.42, 22, 16), 0xe8432e, { smooth: true }); K2.g.add(gaa); const gp = V(); L.ny('gaa', () => gp, 22);
L.ny('tV', K2.midt('bV', -0.6), 0, -1); L.ny('tR1', K2.midt('bR1', 0, 0.36), 12); L.ny('tR2', K2.midt('bR2', 0.62), 0, 1);
function gaaUpd() {
  const i = Math.min(2, Math.floor(tur.u)), p = new M.Path(VEJ[i].map(K2.pt)); p.at((tur.u - i) * p.len, gp); const v = (gp.y - K2.y('G')) / K2.H; gp.y += 0.45; gaa.position.copy(gp); gp.y += 0.4;
  if (K2.g.visible) L.vis('gaa', fmt(Math.abs(v) < 0.05 ? 0 : v) + ' V', '', 'sel');
  const e = $('hg'); if (!e) return;
  const q = [0, tur.V, tQ(), 0], f = u => { const j = Math.min(2, Math.floor(u)), r = Math.max(0, Math.min(1, (u - j - 0.3) / 0.4)); return q[j] + (q[j + 1] - q[j]) * r; };
  e.innerHTML = A.graf({ navn: 'Højden rundt i sløjfen', h: 160, x: [0, 3], y: [0, Math.max(12, tur.V)], yt: [[0, '0 V'], [tur.V, fmt(tur.V, 0) + ' V']], xt: [[0.5, 'kilde'], [1.5, 'R₁'], [2.5, 'R₂']], c: [[f, '#cfd8df', 3, 3], [f, 'var(--ink)', tur.u]], p: [[tur.u, f(tur.u), '#e8432e']] });
}

/* ===== Trin 4: kondensatoren for sig selv, sammen med R1 ===== */
const kon = M.gruppe(), Y0 = 0.34, pk = (x, z) => V(x, Y0, z), kC = M.cap(2.4), kR = M.resistor(2.4, [BR, SO, BR, GU]), kS = M.source(0x57b8e8, 0), X = { t: 0, run: false, byt: false }, TAU = 10, TMAX = 60;
kR.userData.ends(pk(-2.7, -1.6), pk(-0.3, -1.6)); kC.userData.ends(pk(1.1, -1.6), pk(3.5, -1.6)); kS.position.set(-5.2, 0, 0.6); kon.add(kC, kR, kS);
[[pk(-5.2, -0.5), pk(-5.2, -1.6), pk(-2.7, -1.6)], [pk(-0.3, -1.6), pk(1.1, -1.6)], [pk(3.5, -1.6), pk(5, -1.6), pk(5, 3.2), pk(-5.2, 3.2), pk(-5.2, 1.7)]].forEach(p => kon.add(M.wire(p, 0x6d7f92)));
const kfl = new M.Flow(kon, 0xffd21f, 0.15, 140); kfl.segs = [[pk(-5.2, 1.7), pk(-5.2, -1.6), pk(1.9, -1.6)], [pk(2.7, -1.6), pk(5, -1.6), pk(5, 3.2), pk(-5.2, 3.2), pk(-5.2, 1.69)]].map(p => ({ v: 0, path: new M.Path(M.round(p)) }));
kfl.segs.push({ v: 0, hide: true, path: kfl.segs[0].path });
const p1 = V(2.3, 1.5, -1.6), p2 = V(-1.5, 0.7, -1.6), p3 = V(-5.2, 1, 0.4); L.ny('kC', () => p1, 14); L.ny('kR', () => p2, 14); L.ny('kS', () => p3, 26);
function konUpd() {
  const on = X.t > 0, i = on ? Math.exp(-X.t / TAU) : 0, v = on ? 1 - i : 0; kfl.segs[0].v = kfl.segs[1].v = X.byt ? 0 : i * 2.6; kC.visible = !X.byt; kC.userData.q(v); kS.userData.show(on ? 'TIL' : 'FRA');
  if (kon.visible) { if (X.byt) L.vis('kC', 'Hul i kredsløbet', '0 mA', 'sel'); else L.vis('kC', 'C₁', fmt(v * 100, 0) + ' % af spændingen'); L.vis('kR', 'R₁', '100 Ω'); L.vis('kS', 'Fast spænding'); }
  if (!$('kg')) return;
  $('kg').innerHTML = A.graf({ navn: 'Strøm og spænding over tid', x: [0, TMAX], y: [0, 1], yt: [[0, '0'], [1, '100']], xt: [[0, '0'], [20, '20'], [40, '40'], [60, '60 ms']], lod: [[50, '5 τ']], c: on ? [[t => 1 - Math.exp(-t / TAU), 'var(--ud)', X.t], [t => Math.exp(-t / TAU), 'var(--ind)', X.t]] : [], p: [[X.t, i, 'var(--ind)'], [X.t, v, 'var(--ud)']] });
  $('ktid').value = X.t; $('oktid').textContent = fmt(X.t, 0) + ' ms'; $('ki').textContent = fmt(i * 100, 0) + ' %'; $('kv').textContent = fmt(v * 100, 0) + ' %';
}

/* ===== Diagram ===== */
function diagram() {
  const v = k => A.i === 7 && k[0] === 'R' ? fmt(Math.abs(sol[k])) + ' mA' : k === 'V1' ? h.V1 + ' V' : k === 'V2' ? fmt(h.V2, 0) + ' V' : k === 'R3' ? h.R3 + ' Ω' : VAL[k], n = A.i === 7, u = (x, y, k) => n ? '<text class="a" x="' + x + '" y="' + y + '" text-anchor="middle" style="font-weight:700;fill:var(--ink)">' + fmt(sol[k]) + ' V</text>' : '';
  return D.svg('0 0 440 335', D.w('M75 185V40H195M245 40H365V185M75 130H120M170 130H270M' + (h.kort ? 270 : 312) + ' 130H365M220 130V172M220 224V290M75 237V290H365V237M302 130') + (h.kort ? D.w('M270 130H365') : D.w('M270 130H292M302 130H315')) +
    D.R('R3', 220, 40) + D.R('R1', 145, 130) + (h.kort ? '' : D.C('C1', 297, 130)) + D.R('R2', 220, 198, 1) + D.kilde('V1', 75, 211, '-') + D.kilde('V2', 365, 211, '+') + [[75, 130], [220, 130], [365, 130], [220, 290]].map(p => D.prik(p[0], p[1])).join('') + D.jord(220, 290) +
    D.t(220, 20, 'R₃ <tspan class="a" style="font-weight:500;font-size:15px">' + v('R3') + '</tspan>') + D.t(145, 108, 'R₁ <tspan style="font-weight:500;font-size:15px">' + v('R1') + '</tspan>') + D.t(297, 102, h.kort ? '' : 'C₁ <tspan style="font-weight:500;font-size:15px">100 µF</tspan>') + D.t(240, 194, 'R₂', v('R2'), 'start') + D.t(36, 207, 'V₁', v('V1'), 'end') + D.t(404, 207, 'V₂', v('V2'), 'start') +
    u(44, 135, 'A') + u(248, 154, 'B') + u(400, 135, 'C'));
}

/* ===== Trinene ===== */
const I = n => '<span class="c' + 'ABC'[n - 1] + '"><i>I</i><sub>' + n + '</sub></span>', P = (a, b) => '(' + I(a) + ' − ' + I(b) + ')';
const TERMS = [['0.C1', 'C₁', I(2) + ' = ' + I(3)], ['1.V1', 'V₁', '12'], ['1.R2', 'R₂', '200' + P(1, 2)], ['1.R1', 'R₁', '100' + P(1, 3)], ['2.V2', 'V₂', '10'], ['2.R3', 'R₃', '300' + I(3)], ['2.R1', 'R₁', '100' + P(3, 1)], ['2.R2', 'R₂', '200' + P(2, 1)]];
const LIN = [['Sæt I₂ = I₃ ind i begge', '12 = 300' + I(1) + ' − 300' + I(3) + '<br>10 = −300' + I(1) + ' + 600' + I(3)], ['Læg de to ligninger sammen', '22 = 300' + I(3)], ['Løs for I₃', I(3) + ' = ' + fr('22', '300') + ' = 73,3 mA'], ['C₁ er afbrudt', I(2) + ' = ' + I(3) + ' = 73,3 mA'], ['Tilbage i den første', I(1) + ' = ' + I(3) + ' + ' + fr('12', '300') + ' = 113,3 mA']];
const GREN = [['R1', I(1) + ' − ' + I(3), '113,3 − 73,3', 'mod venstre'], ['R2', I(1) + ' − ' + I(2), '113,3 − 73,3', 'opad mod midten'], ['R3', I(3), '', 'mod venstre']];
const CAM = { th: -0.12, ph: 0.62, d: 27.5, x: 0, y: 0.2, z: 0.3 };
const alle = (v, f) => { h = Object.assign({}, OPG); dele.forEach(k => lab(k, f ? f(k) : v ? VAL[k] : '')); };
const eq = {}; let sidst = null;
const steps = [
  { t: 'Opgaven', min: 1, cam: CAM, scene: K.g, enter() { alle(1); }, body: () => '<h2>Find maskestrømmene og strømmen i R₁, R₂ og R₃</h2><p>Steady state, kun jævnstrøm. Tryk på en del i diagrammet eller på bordet.</p>' + diagram(),
    tale: 'Vi har to spændingskilder, tre modstande og en kondensator. Læg mærke til, at V_1 vender med minus opad. Vi skal finde strømmen i hver maske og bagefter strømmen i hver modstand med Kirchhoffs spændingslov.' },
  A.trin({ t: 'Spændingsloven', min: 2, cam: { th: -0.35, ph: 0.98, d: 23.5, x: 0, y: 1.2, z: 0.2 }, scene: K2.g,
    enter() { K2.set({ P: tur.V, Q: tQ() }); K2.H = 2.4 / Math.max(12, tur.V); L.vis('tV', 'Kilde', tur.V + ' V'); L.vis('tR1', 'R₁', tur.R1 + ' Ω'); L.vis('tR2', 'R₂', tur.R2 + ' Ω'); },
    body() {
      const q = ['<span class="ind">+' + fmt(tur.V) + '</span>', '<span class="ud">− ' + fmt(tur.V - tQ()) + '</span>', '<span class="ud">− ' + fmt(tQ()) + '</span>'];
      return '<h2>Rundt og hjem: samme højde</h2><div class="lov">Σ<i>V</i> = 0 i enhver sløjfe</div><div class="lov" id="tsum">' + (this.n ? q.slice(0, this.n).join(' ') + (this.n > 2 ? ' = 0 V' : ' …') : 'Start ved jord: 0 V') + '</div><div id="hg"></div>' + A.sl('tuV', 'Kilde', 2, 24, 1, tur.V) + A.sl('tuR1', 'R₁', 50, 500, 10, tur.R1) + A.sl('tuR2', 'R₂', 50, 500, 10, tur.R2) + (this.n < 3 ? '<div class="rk">' + btn('n', 'Gå videre', 0, 'gul') + '</div>' : '<div class="rk">' + btn('om', 'Gå turen igen') + '</div>');
    },
    live() { $('otuV').textContent = tur.V + ' V'; $('otuR1').textContent = tur.R1 + ' Ω'; $('otuR2').textContent = tur.R2 + ' Ω'; gaaUpd(); },
    act() { this.n = 0; tur.u = 0; draw(); }, input(id, x) { tur[id.slice(2)] = x; this.enter(); this.live(); if (this.n) $('tsum').innerHTML = [['+' + fmt(tur.V), 'ind'], ['− ' + fmt(tur.V - tQ()), 'ud'], ['− ' + fmt(tQ()), 'ud']].slice(0, this.n).map(q => '<span class="' + q[1] + '">' + q[0] + '</span>').join(' ') + (this.n > 2 ? ' = 0 V' : ' …'); },
    tale: 'Tænk på en vandretur. Spænding er højde. Kilden er en lift, der løfter 12 volt op, og modstandene er bakkerne ned igen, her 4 og 8 volt. Når vi er hjemme igen, er vi i samme højde. Derfor er summen af spændinger rundt i en sløjfe nul. Det er energibevarelse.' }, 3),
  A.trin({ t: 'Maskerne', min: 1.5, cam: { th: -0.08, ph: 0.5, d: 28, x: 0, y: 0, z: 0.3 }, scene: K.g, enter() { alle(0); for (let i = 0; i < 3; i++) maske(i, i < this.n); },
    body() { return '<h2>Tre vinduer giver tre maskestrømme</h2><p>Alle tegnes samme vej rundt, her mod uret.</p><div class="rk">' + [1, 2, 3].map(i => btn('m' + i, 'I<sub>' + i + '</sub>', this.n >= i, 'ABC'[i - 1])).join('') + '</div>' + diagram() + (this.n > 2 ? '<div class="lov">I en fælles gren løber forskellen, fx ' + I(1) + ' − ' + I(2) + ' i R₂</div>' : ''); },
    act(a) { this.n = +a[1]; draw(); },
    tale: 'En maske er et vindue i diagrammet. Vi har tre og giver hver sin strøm, alle mod uret. En modstand i kanten har kun én maskestrøm. Ligger den mellem to masker, løber forskellen på de to strømme i den.' }, 3),
  { t: 'Kondensatoren', min: 2.5, cam: { th: -0.18, ph: 0.78, d: 23, x: 0, y: 0.3, z: 0.6 }, scene: kon,
    enter() { konUpd(); }, live: konUpd,
    body: () => '<h2>I steady state er kondensatoren et hul</h2><div class="lov"><i>i</i><sub>C</sub> = <i>C</i> · ' + fr('d<i>v</i>', 'd<i>t</i>') + (X.byt ? ' = 0' : '') + '</div><div id="kg"></div><div class="svar"><div style="background:var(--ind)">Strøm<b id="ki"></b></div><div style="background:var(--ud)">Spænding over C₁<b id="kv"></b></div></div>' + A.sl('ktid', 'Tid', 0, TMAX, 1, 0) + '<div class="rk">' + btn('taend', 'Tænd (slowmotion)', 0, 'gul') + btn('byt', 'Skift til et hul', X.byt) + '</div><p>τ = <i>RC</i> = 100 Ω · 100 µF = 10 ms</p>',
    act(a) { if (a === 'taend') { X.t = 0.01; X.run = true; X.byt = false; } else { X.byt = !X.byt; X.run = false; X.t = TMAX; } draw(); }, input(id, x) { X.t = x; X.run = false; konUpd(); },
    next() { if (!X.t) { this.act('taend'); return true; } if (!X.byt) { this.act('byt'); return true; } }, back() { if (X.byt) { X.byt = false; draw(); return true; } if (X.t) { X.t = 0; X.run = false; draw(); return true; } },
    tale: 'Her er R_1 og C_1 for sig selv på en fast spænding. Når vi tænder, løber der strøm, og ladning samler sig på pladerne. Når kondensatoren er fuld, ændrer spændingen sig ikke mere, så dv/dt er nul, og strømmen er nul. Den er et hul i kredsløbet. I hele kredsløbet sidder R_1 og R_2 parallelt set fra C_1, så der er tidskonstanten 6,7 ms, og det er slut efter ca. 33 ms.' },
  { t: 'Ligningerne', min: 2.5, cam: CAM, scene: K.g,
    enter() { alle(1); const l = sidst && sidst[0]; for (const p in pile) pile[p].visible = !!eq[p] && p[0] === l; if (eq['0.C1']) lab('C1', '0 mA', l === '0' ? 'sel' : ''); if (sidst && l !== '0') { const k = sidst.slice(2); lab(k, VAL[k], k[0] === 'V' ? 'ind' : 'ud'); } },
    body() {
      const t = i => { const q = TERMS[i], on = eq[q[0]]; return '<button data-a="' + q[0] + '" class="tm' + (on ? ' on' : '') + '" aria-label="Led for ' + q[1] + '">' + (on ? '<span>' + q[2] + '</span>' : q[1]) + '</button>'; }, a = TERMS.every(q => eq[q[0]]);
      return '<h2>KVL: det, der løftes, falder igen</h2><div class="eq"><h3>C₁ er et hul</h3><div class="l">' + t(0) + '</div></div><div class="eq"><h3 class="cA">Maske 1</h3><div class="l">' + t(1) + '=' + t(2) + '+' + t(3) + '</div></div><div class="eq"><h3>Maske 2 og 3 samlet, uden om C₁</h3><div class="l">' + t(4) + '=' + t(5) + '+' + t(6) + '+' + t(7) + '</div></div><p><span class="ind">Blå: kilden løfter.</span> <span class="ud">Orange: modstanden sænker.</span></p><div class="rk">' + (a ? btn('ryd', 'Start forfra') : btn('alle', 'Skriv resten')) + '</div>';
    },
    act(a) { if (a === 'alle') TERMS.forEach(q => { eq[q[0]] = 1; }); else if (a === 'ryd') { TERMS.forEach(q => { eq[q[0]] = 0; }); sidst = null; } else { eq[a] = eq[a] ? 0 : 1; sidst = eq[a] ? a : null; } draw(); },
    pick(k) { const q = TERMS.find(q => q[0].slice(2) === k && !eq[q[0]]); if (q) { this.act(q[0]); return true; } },
    next() { const q = TERMS.find(q => !eq[q[0]]); if (q) { this.act(q[0]); return true; } sidst = null; }, back() { const q = TERMS.slice().reverse().find(q => eq[q[0]]); if (q) { eq[q[0]] = 0; sidst = null; draw(); return true; } },
    tale: 'C_1 er et hul, så forskellen I_2 − I_3 er nul, altså er de to ens. I maske 1 løfter V_1 12 volt, for vi går gennem den fra minus til plus. Faldene er over R_2 og R_1. Så tager vi den store sløjfe uden om C_1: V_2 løfter 10 volt, og faldene er over R_3, R_1 og R_2. Nu har vi to ligninger med to ukendte.' },
  A.trin({ t: 'Løsningen', min: 2, cam: { th: -0.08, ph: 0.5, d: 28, x: 0, y: 0, z: 0.3 }, scene: K.g, rul() { return this.n > 0; },
    enter() { alle(0); maske(0, true, this.n > 4 ? '113,3 mA' : '?'); maske(1, true, this.n > 3 ? '73,3 mA' : '?'); maske(2, true, this.n > 2 ? '73,3 mA' : '?'); },
    body() { return '<h2>Løs for maskestrømmene</h2>' + A.linjer(LIN, this.n) + A.mere(this.n, 5) + (this.n > 4 ? A.svar([['I₁', '113,3 mA', 'var(--A)'], ['I₂', '73,3 mA', 'var(--B)'], ['I₃', '73,3 mA', 'var(--C)']]) : ''); },
    tale: 'Når I_2 er lig I_3, bliver modstandene lagt sammen. Lægger vi de to ligninger sammen, går I_1 ud, og vi får I_3 til 73,3 mA. Så er I_2 det samme, og I_1 bliver 113,3 mA. Alle er positive, så strømmene løber den vej, vi tegnede dem.' }, 5),
  A.trin({ t: 'Modstandene', min: 1.5, cam: CAM, scene: K.g, rul() { return this.n > 0; },
    enter() { alle(0); GREN.forEach((g, i) => lab(g[0], i < this.n ? fmt(sol[g[0]]) + ' mA' : '? mA', i === this.n - 1 ? 'sel' : '')); lab('C1', '0 mA'); if (this.n === 1) { maske(0, 1); maske(2, 1); } else if (this.n === 2) { maske(0, 1); maske(1, 1); } else if (this.n === 3) maske(2, 1); },
    body() { return '<h2>Strømmen i hver modstand</h2>' + diagram() + A.linjer(GREN.map(g => [NAVN[g[0]] + ', ' + g[3], g[1] + (g[2] ? ' = ' + g[2] : '') + ' = ' + fmt(solve(OPG)[g[0]]) + ' mA']), this.n) + A.mere(this.n, 3, 'Første modstand', 'Næste modstand'); },
    tale: 'R_1 ligger mellem maske 1 og 3, så strømmen er forskellen, 40 mA. R_2 ligger mellem maske 1 og 2, og det giver også 40 mA. Det passer, for der løber ingen strøm i C_1, så R_1 og R_2 er i serie. R_3 har kun maske 3, altså 73,3 mA.' }, 3),
  { t: 'Kontrol', min: 2, cam: { th: -0.32, ph: 0.9, d: 28.5, x: 0, y: 1.1, z: 0 }, scene: K.g, h: Object.assign({}, OPG), pre: 0,
    enter() { h = Object.assign({}, this.h); this.lbl(); },
    lbl() { sol = solve(h); K.set({ A: sol.A, B: sol.B, C: sol.C }); K.H = 2.9 / Math.max(22, Math.abs(sol.A) + Math.abs(sol.C)); L.vis('nA', fmt(sol.A) + ' V', '', 'G'); L.vis('nB', fmt(sol.B) + ' V', '', 'G'); L.vis('nC', fmt(sol.C) + ' V', '', 'G'); L.vis('nG', 'Jord', '0 V', 'G'); ['R1', 'R2', 'R3'].forEach(k => lab(k, fmt(Math.abs(sol[k])) + ' mA')); lab('V1', h.V1 + ' V'); lab('V2', fmt(h.V2, 0) + ' V'); if (!h.kort) lab('C1', fmt(Math.abs(sol.C - sol.B)) + ' V'); },
    body() { return '<h2>Passer det, og hvad nu hvis?</h2><div class="rk">' + ['Opgaven', 'V₂ vendt', 'R₃ = 600 Ω', 'C₁ som ledning'].map((p, i) => btn('p' + i, p, this.pre === i)).join('') + '</div>' + A.sl('sV1', 'V₁', 0, 24, 1, h.V1) + A.sl('sV2', 'V₂', -20, 20, 1, h.V2) + A.sl('sR3', 'R₃', 100, 900, 50, h.R3) + '<div class="bal" id="kb"></div>'; },
    live() {
      this.lbl(); $('osV1').textContent = h.V1 + ' V'; $('osV2').textContent = fmt(h.V2, 0) + ' V'; $('osR3').textContent = h.R3 + ' Ω';
      const s = sol, m = (n, c, q) => { const o = q.filter(x => x[1] > 0.005), d = q.filter(x => x[1] < -0.005), z = o.reduce((a, x) => a + x[1], 0); return { z: z, s: mx => '<h3 class="' + c + '">' + n + ': ' + fmt(z) + ' V op, ' + fmt(z) + ' V ned</h3>' + A.soejler([['op', o.map(x => [x[1], OP, NAVN[x[0]]])], ['ned', d.map(x => [-x[1], NED, NAVN[x[0]]])]], mx) }; };
      const a = m('Maske 1', 'cA', [['V1', -s.A], ['R2', s.B], ['R1', s.A - s.B]]), b = m('Uden om C₁', '', [['V2', s.C], ['R3', s.A - s.C], ['R1', s.B - s.A], ['R2', -s.B]]), x = Math.max(a.z, b.z, 5); $('kb').innerHTML = a.s(x) + b.s(x);
    },
    act(a) { this.pre = +a[1]; this.h = [OPG, { V1: 12, V2: -10, R3: 300, kort: 0 }, { V1: 12, V2: 10, R3: 600, kort: 0 }, { V1: 12, V2: 10, R3: 300, kort: 1 }][this.pre]; draw(); },
    input(id, x) { h[id.slice(1)] = x; this.h = Object.assign({}, h); this.pre = -1; document.querySelectorAll('#body .rk .on').forEach(b => b.classList.remove('on')); this.live(); K.look(); vend(); },
    tale: 'Kontrollen er spændingsloven igen. Venstre side ligger på −12 volt, højre på +10, og midten på −8. I maske 1 løftes der 12, og der falder 8 og 4. Uden om C_1 går vi 10 op fra V_2 og 4 og 8 op gennem R_1 og R_2, og så 22 ned over R_3. Over C_1 ligger der 18 volt, selv om der ikke løber strøm. Vis så et forsøg, for eksempel at vende V_2.' }
];
function vend() { const d = K.dele.V2, n = h.V2 < 0; if (!!d.vendt !== n) { d.vendt = n; const a = d.a; d.a = d.b; d.b = a; K.byg(); } K.dele.C1.o.userData.q(Math.max(-1, Math.min(1, (sol.C - sol.B) / 18))); }
const FORK = { V1: 'Spændingskilde. Minus vender opad, så venstre side ligger 12 V under jord.', V2: 'Spændingskilde. Plus vender opad, så højre side ligger 10 V over jord.', R1: 'Farvekode brun, sort, brun: 1, 0 og ét nul, altså 100 Ω.', R2: 'Farvekode rød, sort, brun: 2, 0 og ét nul, altså 200 Ω.', R3: 'Farvekode orange, sort, brun: 3, 0 og ét nul, altså 300 Ω.', C1: 'Kondensator. Når den er ladet op, løber der ingen strøm i den.' };
return {
  steps: steps, diagram: diagram,
  before() { ringe.forEach(r => { r.visible = false; }); for (const p in pile) pile[p].visible = false; },
  after(s) { if (s.scene === K.g) { sol = solve(h); K.set({ A: sol.A, B: sol.B, C: sol.C }); if (A.i < 7) K.hoej = false; else if (this.sidst !== 7) K.hoej = true; K.look(); vend(); } this.sidst = A.i; },
  high: { ok: i => i === 7, get: () => K.hoej, set: b => { K.hoej = b; } },
  info(k) {
    if (!FORK[k] || !K.g.visible) return null; const d = [['Værdi', k === 'V1' ? h.V1 + ' V' : k === 'V2' ? fmt(h.V2, 0) + ' V' : k === 'R3' ? h.R3 + ' Ω' : VAL[k]]];
    if (A.i > 6 && k !== 'V1' && k !== 'V2') { const u = Math.abs(k === 'R1' ? sol.B - sol.A : k === 'R2' ? sol.B : k === 'R3' ? sol.C - sol.A : sol.C - sol.B), i = k === 'C1' ? 0 : Math.abs(sol[k]); d.push(['Spænding', fmt(u) + ' V'], ['Strøm', fmt(i) + ' mA']); if (k !== 'C1') d.push(['Effekt', fmt(u * i, 0) + ' mW']); }
    return { t: NAVN[k], dl: d, p: FORK[k] };
  },
  font: konUpd,
  tick(dt, run) {
    if (K.g.visible) K.tick(dt, run);
    else if (K2.g.visible) { K2.tick(dt, run); const m = steps[1].n; if (Math.abs(m - tur.u) > 0.001) { tur.u += Math.max(-dt * 3, Math.min(dt * 0.55, m - tur.u)); } gaaUpd(); }
    else { if (X.run && run) { X.t = Math.min(TMAX, X.t + run * TMAX / 6); if (X.t >= TMAX) X.run = false; konUpd(); } kfl.step(run); }
  }
};
});
