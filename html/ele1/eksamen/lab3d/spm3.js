/* Spørgsmål 3: den ideelle kondensator. Enheder: µF, mA, ms, µC og V (mA · ms = µC, µC/µF = V). */
App.add(3, 'Den ideelle kondensator', function () {
'use strict';
const T = THREE, M = M3, A = App, D = A.D, $ = M.$, V = M.V, fmt = M.fmt, fr = M.fr, draw = A.draw, btn = A.btn;
const OPG = { I: 40, T: 3, R1: 1, C1: 34, C2: 23, C3: 67, C4: 10 }, ser = (a, b) => a * b / (a + b);
function solve(h, t) { /* t: hvor meget af pulsen der er løbet (ms) */
  const c24 = ser(h.C2, h.C4), cp = h.C3 + c24, ceq = ser(h.C1, cp), Q = h.I * Math.min(t == null ? h.T : t, h.T), q24 = Q / cp * c24;
  return { c24: c24, cp: cp, ceq: ceq, Q: Q, X: Q / ceq, M: Q / cp, N: q24 / h.C4, q24: q24, q3: Q / cp * h.C3, u1: Q / h.C1, u2: q24 / h.C2, u3: Q / cp, u4: q24 / h.C4 };
}
window.SPM3 = { solve: solve };
let h = Object.assign({}, OPG), r = 0, sol = solve(h, 0), i0 = 0; /* r: hvor langt netværket er samlet, i0: strøm lige nu */

/* ===== Kredsløbet ===== */
const XS = -6.6, XM = 1.3, XC = 5.4, Z1 = -2.7, ZG = 3.1, F = () => i0 * 0.05, GUL = 0xffe28a;
const K = A.Kreds({
  v: { X: 0, M: 0, N: 0, G: 0 }, H: 0.5, jord: [XM, 3.95],
  dele: {
    I1: { o: M.source(0x57b8e8, 1), staar: [XS, 0.4] }, R1: { o: M.resistor(2.2, [0x7a4a21, 0x222222, 0xd62828, 0xd4a017]), a: [-5.7, Z1, 'X'], b: [-3.5, Z1, 'X'] },
    C1: { o: M.cap(2.0), a: [-2.0, Z1, 'X'], b: [0, Z1, 'M'], vis: () => r < 3 }, C2: { o: M.cap(2.0), a: [2.3, Z1, 'M'], b: [4.3, Z1, 'N'], vis: () => r < 1 },
    C4: { o: M.cap(2.0), a: [XC, -0.9, 'N'], b: [XC, 1.1, 'G'], vis: () => r < 1 }, C3: { o: M.cap(2.0), a: [XM, -0.9, 'M'], b: [XM, 1.1, 'G'], vis: () => r < 2 },
    C24: { o: M.cap(2.0, GUL), a: [XC, -0.9, 'M'], b: [XC, 1.1, 'G'], vis: () => r === 1 }, Cp: { o: M.cap(2.0, GUL), a: [XM, -0.9, 'M'], b: [XM, 1.1, 'G'], vis: () => r === 2 }, Ceq: { o: M.cap(2.0, GUL), a: [XM, -0.9, 'X'], b: [XM, 1.1, 'G'], vis: () => r === 3 }
  },
  ledn: [
    ['X', [XS, -0.7, 'T'], [XS, Z1, 'X'], [-5.7, Z1, 'X']], ['X', [-3.5, Z1, 'X'], [-2, Z1, 'X']], ['M', [0, Z1, 'M'], [2.3, Z1, 'M'], () => r < 2], ['M', [0, Z1, 'M'], [XM, Z1, 'M'], () => r === 2], ['X', [-2, Z1, 'X'], [XM, Z1, 'X'], () => r === 3],
    ['M', [XM, Z1, 'M'], [XM, -0.9, 'M'], () => r < 3], ['X', [XM, Z1, 'X'], [XM, -0.9, 'X'], () => r === 3], ['N', [4.3, Z1, 'N'], [XC, Z1, 'N'], [XC, -0.9, 'N'], () => r < 1], ['M', [2.3, Z1, 'M'], [XC, Z1, 'M'], [XC, -0.9, 'M'], () => r === 1],
    ['G', [XC, 1.1, 'G'], [XC, ZG, 'G'], [XM, ZG, 'G'], () => r < 2], ['G', [XM, 1.1, 'G'], [XM, ZG, 'G']], ['G', [XM, ZG, 'G'], [XS, ZG, 'G'], [XS, 1.5, 'T']], ['G', [XM, ZG, 'G'], [XM, 3.95, 'G']]
  ],
  knuder: [[XM, Z1, 'M'], [XM, ZG, 'G']],
  stroem: [
    [F, [XM, ZG, 'G'], [XS, ZG, 'G'], [XS, 1.5, 'T'], [XS, -0.7, 'T'], [XS, Z1, 'X'], [-1.4, Z1, 'X'], () => r < 3], [F, [-0.6, Z1, 'M'], [XM, Z1, 'M'], () => r < 3],
    [F, [XM, ZG, 'G'], [XS, ZG, 'G'], [XS, 1.5, 'T'], [XS, -0.7, 'T'], [XS, Z1, 'X'], [XM, Z1, 'X'], [XM, -0.3, 'X'], () => r === 3],
    [() => r < 2 ? F() * sol.cp ** -1 * h.C3 : F(), [XM, Z1, 'M'], [XM, -0.3, 'M'], () => r < 3], [() => r < 2 ? F() * h.C3 / sol.cp : F(), [XM, 0.5, 'G'], [XM, ZG, 'G']],
    [() => F() * sol.c24 / sol.cp, [XM, Z1, 'M'], [2.9, Z1, 'M'], () => r < 1], [() => F() * sol.c24 / sol.cp, [3.7, Z1, 'N'], [XC, Z1, 'N'], [XC, -0.3, 'N'], () => r < 1], [() => F() * sol.c24 / sol.cp, [XM, Z1, 'M'], [XC, Z1, 'M'], [XC, -0.3, 'M'], () => r === 1],
    [() => F() * sol.c24 / sol.cp, [XC, 0.5, 'G'], [XC, ZG, 'G'], [XM, ZG, 'G'], () => r < 2]
  ]
});
const boks = new T.Mesh(new T.PlaneGeometry(9.6, 7.6), new T.MeshBasicMaterial({ color: 0x5a9fd4, transparent: true, opacity: 0.45 })); boks.rotation.x = -Math.PI / 2; boks.position.set(2.0, -0.01, 0.35); K.g.add(boks);
const L = A.etiketter('3-'), NAVN = { I1: 'I₁', R1: 'R₁', C1: 'C₁', C2: 'C₂', C3: 'C₃', C4: 'C₄', C24: 'C₂₄', Cp: 'C₂₄ + C₃', Ceq: 'C<sub>eq</sub>' };
L.ny('I1', K.midt('I1', 0, 1, -0.2), 24); L.ny('R1', K.midt('R1', 0, 0.36), 12); ['C1', 'C2'].forEach(k => L.ny(k, K.midt(k, 0, 1.0), 12)); ['C3', 'Cp', 'Ceq'].forEach(k => L.ny(k, K.midt(k, -0.75, 0.3), 0, -1)); ['C4', 'C24'].forEach(k => L.ny(k, K.midt(k, 0.75, 0.3), 0, 1));
L.ny('nX', K.ved(-2.75, Z1, 'X', 0.1), 40); L.ny('nM', K.ved(XM, Z1, 'M', 0.2), 40); L.ny('nN', K.ved(XC, Z1, 'N', 0.1), 40); L.ny('nG', K.ved(XM, ZG, 'G', 0.2), 14);
const vaerdi = k => ({ I1: h.I + ' mA', R1: h.R1 + ' kΩ', C1: h.C1 + ' µF', C2: h.C2 + ' µF', C3: h.C3 + ' µF', C4: h.C4 + ' µF', C24: fmt(sol.c24, 2) + ' µF', Cp: fmt(sol.cp, 2) + ' µF', Ceq: fmt(sol.ceq) + ' µF' })[k];
const lab = (k, v, c) => L.vis(k, NAVN[k], v == null ? vaerdi(k) : v, c), synlige = () => ['I1', 'R1'].concat([['C1', 'C2', 'C3', 'C4'], ['C1', 'C3', 'C24'], ['C1', 'Cp'], ['Ceq']][r]);
function lad() { /* ladning på pladerne og knudespændinger */
  const m = Math.max(120, h.I * h.T), q = { C1: sol.Q, C2: sol.q24, C4: sol.q24, C3: sol.q3, C24: sol.q24, Cp: sol.Q, Ceq: sol.Q }; for (const k in q) K.dele[k].o.userData.q(q[k] > 0.01 ? Math.max(1 / 16, q[k] / m) : 0);
  K.set({ X: sol.X, M: r === 3 ? sol.X : sol.M, N: sol.N });
}

/* ===== Trin 2: vandtanken og pladerne ===== */
const tank = M.gruppe(), W = { I: 40, C: 23, t: 0, run: false, vand: true }, tT = 3, BR = 0.058, HV = 0.26, DY = 2.4;
const tv = new T.Group(), kv = new T.Group(); tank.add(tv, kv);
const kasse = (w, hh, d, c, o) => M.mesh(new T.BoxGeometry(w, hh, d), c, Object.assign({ edge: false }, o)), bag = kasse(1, 3.5, 0.14, 0xe9e2cf), v1 = kasse(0.14, 3.5, DY, 0xd9d0b8), v2 = kasse(0.14, 3.5, DY, 0xd9d0b8), bu = kasse(1, 0.14, DY, 0xd9d0b8), vand = kasse(1, 1, DY - 0.1, 0x3f9fe0, { line: false });
const ruder = new T.Mesh(new T.PlaneGeometry(1, 3.5), new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.18, depthWrite: false })); tv.add(bag, v1, v2, bu, vand, ruder);
tv.add(M.wire([V(-6.2, 0.2, 0), V(-6.2, 4.6, 0), V(0, 4.6, 0), V(0, 4.1, 0)], 0x6d7f92, 0.22));
const draab = new M.Flow(tv, 0x3f9fe0, 0.17, 20), pOp = kasse(1, 0.16, DY, 0xb9c4cf), pNed = kasse(1, 0.16, DY, 0xb9c4cf), iso = kasse(1, 0.5, DY - 0.2, 0xd9f0ff, { line: false }); draab.segs = [{ v: 0, path: new M.Path([V(0, 4.1, 0), V(0, 0.4, 0)]) }];
pOp.position.y = 1.7; pNed.position.y = 0.95; iso.position.y = 1.325; kv.add(pOp, pNed, iso);
const lOp = M.wire([V(-6.2, 0.2, 0), V(-6.2, 3.2, 0), V(0, 3.2, 0), V(0, 1.75, 0)], 0x6d7f92), lNed = M.wire([V(0, 0.9, 0), V(0, 0.34, 0), V(4.8, 0.34, 0)], 0x6d7f92), kvf = new M.Flow(kv, 0xffd21f, 0.15, 60); kv.add(lOp, lNed); kvf.segs = [V(-6.2, 0.2, 0), V(0, 1.8, 0)].map((x, i) => ({ v: 0, path: new M.Path(M.round(i ? [V(0, 0.9, 0), V(0, 0.34, 0), V(4.8, 0.34, 0)] : [V(-6.2, 0.2, 0), V(-6.2, 3.2, 0), V(0, 3.2, 0), V(0, 1.8, 0)])) }));
const kug = [0, 1].map(j => { const m = new T.InstancedMesh(new T.SphereGeometry(0.115, 12, 8), M.mat(j ? 0x2b5fb8 : 0xffd21f), 60); m.frustumCulled = false; kv.add(m); return m; });
const pT = V(), pU = V(), pB = V(); L.ny('tV', () => pT, 0, 1); L.ny('tQ', () => pU, 0, 1); L.ny('tC', () => pB, 0, 1);
function tankUpd() {
  const w = W.C * BR, q = W.I * Math.min(W.t, tT), v = q / W.C, hv = Math.max(0.02, v * HV), run = W.run && !M.paused; tv.visible = W.vand; kv.visible = !W.vand;
  bag.scale.x = bu.scale.x = ruder.scale.x = w; bag.position.set(0, 1.9, -DY / 2); bu.position.set(0, 0.12, 0); v1.position.set(-w / 2 - 0.07, 1.9, 0); v2.position.set(w / 2 + 0.07, 1.9, 0); ruder.position.set(0, 1.95, DY / 2); vand.scale.set(w, hv, 1); vand.position.set(0, 0.19 + hv / 2, 0);
  draab.segs[0].hide = !W.run; draab.segs[0].v = run ? 1.5 + W.I * 0.05 : 0; kvf.segs.forEach(s => { s.v = W.run ? W.I * 0.05 : 0; });
  pOp.scale.x = pNed.scale.x = iso.scale.x = w; const n = Math.min(60, Math.round(q / 4)), m = new T.Matrix4(), sp = Math.max(1, Math.round(Math.sqrt(n * w / DY))), ra = Math.max(1, Math.ceil(n / sp));
  kug.forEach((k, j) => { for (let i = 0; i < n; i++) { m.setPosition(-w / 2 + w * ((i % sp) + 0.5) / sp, j ? 0.78 : 1.87, -DY / 2 + DY * (Math.floor(i / sp) + 0.5) / ra); k.setMatrixAt(i, m); } k.count = n; k.instanceMatrix.needsUpdate = true; });
  if (tank.visible) { pT.set(w / 2 + 0.35, W.vand ? Math.max(0.5, 0.19 + hv) : 1.35, DY / 2); pU.set(w / 2 + 0.35, W.vand ? 3.4 : 2.1, 0); pB.set(w / 2 + 0.35, W.vand ? -0.25 : 0.5, DY / 2 + 0.6); L.vis('tV', (W.vand ? 'Højde ' : '') + 'V', fmt(v) + ' V', 'sel'); L.vis('tQ', W.vand ? 'Vandmængde Q' : 'Ladning Q', fmt(q, 0) + ' µC'); L.vis('tC', W.vand ? 'Bredde C' : 'Pladeareal C', W.C + ' µF'); }
  if (!$('oq')) return; $('oq').textContent = fmt(q, 0) + ' µC'; $('ov').textContent = fmt(v) + ' V'; $('owI').textContent = W.I + ' mA'; $('owC').textContent = W.C + ' µF';
  $('wg').innerHTML = A.graf({ navn: 'Spænding over tid', h: 150, x: [0, 4], y: [0, 12], yt: [[0, '0'], [6, '6 V'], [12, '12 V']], xt: [[0, '0'], [1, '1'], [2, '2'], [3, '3 ms']], c: [[t => W.I * Math.min(t, tT) / W.C, 'var(--ud)', W.t]], p: [[W.t, v, 'var(--ud)']] });
}

/* ===== Trin 3: serie og parallel ===== */
const sp = { s: 0, A: 23, B: 10 }, par = () => sp.s === 0, seri = () => sp.s === 1;
const K3 = A.Kreds({ v: { G: 0 }, dele: { pA: { o: M.cap(2.4), a: [-1.2, -1.7, 'G'], b: [1.2, -1.7, 'G'], vis: par }, pB: { o: M.cap(2.4), a: [-1.2, 1.7, 'G'], b: [1.2, 1.7, 'G'], vis: par }, sA: { o: M.cap(2.4), a: [-3.6, 0, 'G'], b: [-1.2, 0, 'G'], vis: seri }, sB: { o: M.cap(2.4), a: [1.2, 0, 'G'], b: [3.6, 0, 'G'], vis: seri } },
  ledn: [['G', [-5.4, 0, 'G'], [-3.4, 0, 'G'], par], ['G', [5.4, 0, 'G'], [3.4, 0, 'G'], par], ['G', [-1.2, -1.7, 'G'], [-3.4, -1.7, 'G'], [-3.4, 1.7, 'G'], [-1.2, 1.7, 'G'], par], ['G', [1.2, -1.7, 'G'], [3.4, -1.7, 'G'], [3.4, 1.7, 'G'], [1.2, 1.7, 'G'], par], ['G', [-5.4, 0, 'G'], [-3.6, 0, 'G'], seri], ['G', [-1.2, 0, 'G'], [1.2, 0, 'G'], seri], ['G', [3.6, 0, 'G'], [5.4, 0, 'G'], seri]],
  knuder: [[-5.4, 0, 'G'], [5.4, 0, 'G']], stroem: [] });
L.ny('pA', K3.midt('pA', 0, 1), 12); L.ny('pB', K3.midt('pB', 0, 1), 12); L.ny('sA', K3.midt('sA', 0, 1), 12); L.ny('sB', K3.midt('sB', 0, 1), 12);
function spUpd() {
  const Q = 120, c = par() ? sp.A + sp.B : ser(sp.A, sp.B), v = Q / c, q = par() ? [v * sp.A, v * sp.B] : [Q, Q], u = par() ? [v, v] : [Q / sp.A, Q / sp.B], n = par() ? ['pA', 'pB'] : ['sA', 'sB'];
  n.forEach((k, i) => { K3.dele[k].o.userData.q(Math.max(1 / 16, q[i] / Q)); L.vis(k, ['C₁ ', 'C₂ '][i] + [sp.A, sp.B][i] + ' µF', fmt(q[i], 0) + ' µC, ' + fmt(u[i]) + ' V'); }); K3.look();
  $('ospA').textContent = sp.A + ' µF'; $('ospB').textContent = sp.B + ' µF'; $('sc').textContent = fmt(c, 2) + ' µF'; $('sv').textContent = fmt(v) + ' V';
  $('sb').innerHTML = (par() ? '<h3>Ladningerne lægges sammen (µC)</h3>' : '<h3>Spændingerne lægges sammen (V)</h3>') + A.soejler([['', [0, 1].map(i => [par() ? q[i] : u[i], i ? '#d45a00' : '#0b6fc4', ['C₁', 'C₂'][i]])]], par() ? Q : u[0] + u[1]);
}

/* ===== Trin 5: pulsen ===== */
const P = { t: 0, run: false };
function pulsUpd() {
  sol = solve(h, P.t); i0 = P.run && P.t < h.T ? h.I : 0; lad(); K.dele.I1.o.userData.show(i0 || !P.t ? h.I + ' mA' : '0 mA'); if (K.g.visible && A.i === 4) { L.vis('nX', 'V₁', fmt(sol.X, 2) + ' V', 'sel'); }
  if (!$('pg')) return; const m = Math.max(6, sol.X * 1.1);
  $('pg').innerHTML = A.graf({ navn: 'Strømpuls', h: 104, x: [0, 5], y: [0, 40], yt: [[0, '0'], [40, '40 mA']], c: [[t => t <= 3 ? 40 : 0, 'var(--ind)', P.t]] }) + A.graf({ navn: 'Spændingen V1', h: 168, x: [0, 5], y: [0, m], yt: [[0, '0'], [5.15, '5,15 V']], xt: [[0, '0'], [1, '1'], [2, '2'], [3, '3'], [4, '4'], [5, '5 ms']], lod: [[3]], c: [[t => solve(OPG, t).X, 'var(--ud)', P.t]], p: [[P.t, sol.X, 'var(--ud)']] });
}

/* ===== Diagram ===== */
function diagram() {
  const v = k => k === 'I1' ? h.I + ' mA' : k === 'R1' ? h.R1 + ' kΩ' : vaerdi(k), ny = (k, x, y, t) => '<rect x="' + (x - 24) + '" y="' + (y - 22) + '" width="48" height="44" rx="8" fill="var(--gul)" opacity=".75"/>' + D.C(k, x, y, 1) + D.t(x - 28, y - 2, NAVN[k].replace('<sub>eq</sub>', '').replace(/^C$/, 'Ceq'), v(k), 'end'), s = r;
  let q = '<rect x="150" y="8" width="284" height="250" rx="8" fill="#cfe4f4"/>' + D.w('M48 114V50H88M140 50H' + (s < 3 ? 195 : 280) + 'M48 166V230H280') + D.R('R1', 114, 50) + D.kilde('I1', 48, 140, 'op') + D.t(114, 30, 'R₁') + '<text class="a" x="114" y="80" text-anchor="middle">' + v('R1') + '</text>' + D.t(84, 136, 'I₁', v('I1'), 'start') + D.prik(280, 50) + D.prik(280, 230) + D.jord(280, 230);
  if (s < 3) q += D.w('M205 50H280') + D.C('C1', 200, 50) + D.t(200, 26, 'C₁') + '<text class="a" x="200" y="88" text-anchor="middle">' + v('C1') + '</text>';
  if (s < 2) q += D.w('M280 50V135M280 145V230') + D.C('C3', 280, 140, 1) + D.t(258, 138, 'C₃', v('C3'), 'end') + D.w('M400 145V230H280');
  if (s < 1) q += D.w('M280 50H335M345 50H400V135') + D.C('C2', 340, 50) + D.C('C4', 400, 140, 1) + D.t(340, 26, 'C₂') + '<text class="a" x="340" y="88" text-anchor="middle">' + v('C2') + '</text>' + D.t(378, 138, 'C₄', v('C4'), 'end');
  if (s === 1) q += D.w('M280 50H400V135') + ny('C24', 400, 140); if (s === 2) q += D.w('M280 50V135M280 145V230') + ny('Cp', 280, 140); if (s === 3) q += D.w('M280 50V135M280 145V230') + ny('Ceq', 280, 140);
  return D.svg('0 0 440 272', q);
}

/* ===== Trinene ===== */
const C = n => '<i>C</i><sub>' + n + '</sub>', CAM = { th: -0.12, ph: 0.68, d: 28, x: -0.4, y: 0.3, z: 0.3 }, HOJ = { th: -0.3, ph: 0.95, d: 28.5, x: -0.4, y: 1.1, z: 0 };
const RED = [['C₂ og C₄ i serie', C('24') + ' = ' + fr('23 · 10', '23 + 10') + ' = 6,97 µF'], ['Parallelt med C₃', '67 + 6,97 = 73,97 µF'], ['I serie med C₁', C('eq') + ' = ' + fr('34 · 73,97', '34 + 73,97') + ' = 23,3 µF']];
const FOR = [['C₁ har hele ladningen', fr('120', '34') + ' = 3,53 V'], ['Resten ligger over C₃ og grenen ved siden af', fr('120', '73,97') + ' = 1,62 V'], ['Grenen med C₂ og C₄ har 11,3 µC på hver', fr('11,3', '23') + ' = 0,49 V og ' + fr('11,3', '10') + ' = 1,13 V'], ['Kontrol med KVL', '3,53 + 1,62 = 5,15 V <span class="ok">✓</span><br>0,49 + 1,13 = 1,62 V <span class="ok">✓</span>']];
const fuldt = () => { P.run = false; P.t = 5; i0 = 0; };
const steps = [
  { t: 'Opgaven', min: 1, cam: CAM, scene: K.g, enter() { h = Object.assign({}, OPG); r = 0; P.t = 0; P.run = false; pulsUpd(); synlige().forEach(k => lab(k)); },
    body: () => '<h2>Find C<sub>eq</sub> og spændingen V₁ efter pulsen</h2><p>40 mA i 3 ms. Spændingen starter i nul. Tryk på en del for at se den.</p>' + diagram(),
    tale: 'I den blå boks sidder fire kondensatorer. Vi skal finde én kondensator, der kan erstatte dem alle, og så spændingen over boksen, når kilden har sendt 40 mA ind i 3 millisekunder. Fra start er alt tomt.' },
  A.trin({ t: 'Kondensatoren', min: 2.5, cam: { th: -0.3, ph: 1.08, d: 22, x: -0.7, y: 1.9, z: 0 }, scene: tank,
    enter() { tankUpd(); }, ny() { if (this.n === 0) { W.t = 0; W.run = false; W.vand = true; } if (this.n === 1) { W.vand = true; W.t = 0; W.run = true; } if (this.n === 2) { W.vand = false; W.t = tT; W.run = false; } },
    body: () => '<h2>En tank til ladning</h2><div class="lov"><i>Q</i> = <i>C</i> · <i>V</i> &nbsp;&nbsp; <i>i</i> = <i>C</i> · ' + fr('d<i>v</i>', 'd<i>t</i>') + '</div><div class="rk">' + btn('vand', 'Vandtank', W.vand) + btn('plader', 'Kondensator', !W.vand) + '</div><div id="wg"></div><div class="svar"><div style="background:var(--ind)">Ladning Q<b id="oq"></b></div><div style="background:var(--ud)">Spænding V<b id="ov"></b></div></div>' + A.sl('wI', 'Strøm', 5, 80, 1, W.I) + A.sl('wC', 'Kapacitet', 20, 90, 1, W.C) + '<div class="rk">' + btn('fyld', 'Fyld op i 3 ms (slowmotion)', 0, 'gul') + '</div>',
    live: tankUpd, act(a) { if (a === 'fyld') { W.t = 0; W.run = true; this.n = Math.max(1, this.n); } else W.vand = a === 'vand'; draw(); }, input(id, x) { W[id[1]] = x; if (!W.run && !W.t) W.t = tT; tankUpd(); },
    tale: 'Tænk på en vandtank. Vandet er ladningen Q, bredden er kapaciteten C, og højden er spændingen V. Løber der en konstant strøm ind, stiger højden som en ret linje. En bred tank stiger langsomt. En rigtig kondensator er to plader med isolering imellem. Ideel betyder, at den ikke lækker: når strømmen stopper, bliver spændingen stående.' }, 2),
  A.trin({ t: 'Serie og parallel', min: 2.5, cam: { th: -0.12, ph: 0.75, d: 23, x: 0, y: 0.3, z: 0 }, scene: K3.g, ny() { sp.s = this.n; }, enter() { K3.look(); }, live: spUpd,
    body: () => '<h2>Omvendt af modstande</h2><div class="rk">' + btn('0', 'Parallel', par()) + btn('1', 'Serie', seri()) + '</div><div class="lov">' + (par() ? C('') + ' = ' + C(1) + ' + ' + C(2) : C('') + ' = ' + fr(C(1) + ' · ' + C(2), C(1) + ' + ' + C(2))) + '</div>' + A.sl('spA', 'C₁', 1, 100, 1, sp.A) + A.sl('spB', 'C₂', 1, 100, 1, sp.B) + '<div class="svar"><div style="background:var(--ink)">Samlet C<b id="sc"></b></div><div style="background:var(--ud)">Spænding ved 120 µC<b id="sv"></b></div></div><div class="bal" id="sb"></div>',
    act(a) { this.n = sp.s = +a; draw(); }, input(id, x) { sp[id[2]] = x; spUpd(); },
    tale: 'Parallelt har de samme spænding, og ladningerne lægges sammen. Det svarer til én med større plader, så C_1 og C_2 lægges sammen. I serie får begge den samme ladning, fordi den samme strøm løber gennem dem, og så er det spændingerne, der lægges sammen. Derfor bliver den samlede kapacitet mindre end den mindste. Det er lige omvendt af modstande.' }, 1),
  A.trin({ t: 'Find Ceq', min: 2.5, cam: CAM, scene: K.g, enter() { h = Object.assign({}, OPG); r = this.n; P.t = 0; P.run = false; pulsUpd(); synlige().forEach(k => lab(k, null, k === ['', 'C24', 'Cp', 'Ceq'][r] || (r < 3 && [['C2', 'C4'], ['C24', 'C3'], ['C1', 'Cp']][r].includes(k)) ? 'sel' : '')); },
    body() { return '<h2>Start længst fra kilden</h2>' + diagram() + A.linjer(RED, this.n) + A.mere(this.n, 3, 'Saml C₂ og C₄', this.n === 1 ? 'Læg C₃ til' : 'Tag C₁ med') + (this.n > 2 ? A.svar([['C<sub>eq</sub>', '23,3 µF', 'var(--ink)']]) : ''); }, rul() { return this.n > 1; },
    tale: 'Vi starter længst væk fra kilden. C_2 og C_4 sidder i serie og bliver til 6,97 mikrofarad. Den sidder parallelt med C_3, så de lægges sammen til 73,97. Til sidst er den i serie med C_1, og det giver 23,3 mikrofarad. Det er mindre end C_1, som det skal være i serie.' }, 3),
  A.trin({ t: 'Pulsen', min: 2.5, cam: CAM, scene: K.g, ny() { if (this.n === 0) { P.t = 0; P.run = false; } if (this.n === 1) { P.t = 0; P.run = true; } if (this.n > 1 && P.t < 5) fuldt(); },
    enter() { h = Object.assign({}, OPG); r = 3; if (!this.n) { P.t = 0; P.run = false; } else if (!P.run) P.t = 5; pulsUpd(); synlige().forEach(k => lab(k)); },
    body() { return '<h2>40 mA i 3 ms</h2><div id="pg"></div>' + A.linjer([['Ladningen fra pulsen', '<i>Q</i> = <i>I</i> · Δ<i>t</i> = 40 mA · 3 ms = 120 µC'], ['Spændingen over boksen', '<i>V</i><sub>1</sub> = ' + fr('<i>Q</i>', C('eq')) + ' = ' + fr('120', '23,3') + ' = 5,15 V']], this.n - 1) + '<div class="rk">' + (this.n < 3 ? btn('n', ['Send pulsen (slowmotion)', 'Regn ladningen', 'Regn spændingen'][this.n], 0, 'gul') : '') + (this.n ? btn('om', 'Send pulsen igen') : '') + '</div>'; }, live: pulsUpd, rul() { return this.n > 1; },
    act() { P.t = 0; P.run = true; draw(); },
    tale: 'Kilden sender 40 mA i 3 millisekunder. Strøm gange tid er ladning, så det er 120 mikrocoulomb. Spændingen stiger som en ret linje, og når pulsen stopper, bliver den stående. V_1 er ladningen delt med C_eq, altså 5,15 volt.' }, 3),
  A.trin({ t: 'Fordelingen', min: 2, cam: HOJ, scene: K.g,
    enter() { h = Object.assign({}, OPG); r = 0; fuldt(); pulsUpd(); const n = this.n; lab('I1', '0 mA'); lab('R1', '0 V'); lab('C1', n > 0 ? '3,53 V' : '? V', n === 1 ? 'sel' : ''); lab('C3', n > 1 ? '1,62 V' : '? V', n === 2 ? 'sel' : ''); lab('C2', n > 2 ? '0,49 V' : '? V', n === 3 ? 'sel' : ''); lab('C4', n > 2 ? '1,13 V' : '? V', n === 3 ? 'sel' : ''); L.vis('nX', 'V₁', '5,15 V', 'A'); L.vis('nG', 'Jord', '0 V', 'G'); },
    body() { return '<h2>Kontrol: spændingen over hver</h2><div class="lov"><i>V</i> = ' + fr('<i>Q</i>', '<i>C</i>') + '</div>' + A.linjer(FOR, this.n) + A.mere(this.n, 4, 'Første kondensator', this.n === 3 ? 'Kontrollér' : 'Næste'); }, rul() { return this.n > 0; },
    tale: 'Vi folder netværket ud igen og kontrollerer. C_1 har hele ladningen og får 3,53 volt. Resten af vejen til jord er 1,62 volt. Tilsammen 5,15, som vi fandt. Den gren med C_2 og C_4 får kun 11,3 mikrocoulomb, og deres to spændinger giver også 1,62. Den mindste kondensator får den største spænding.' }, 4),
  { t: 'Hvad nu hvis', min: 2, cam: HOJ, scene: K.g, h: Object.assign({}, OPG), pre: 0,
    enter() { h = Object.assign({}, this.h); r = 0; this.lbl(); }, lbl() { fuldt(); P.t = 1e3; pulsUpd(); K.H = 2.6 / Math.max(5.15, sol.X); lab('I1', h.I + ' mA i ' + fmt(h.T) + ' ms'); lab('R1', h.R1 + ' kΩ'); lab('C1', fmt(sol.u1, 2) + ' V'); lab('C2', fmt(sol.u2, 2) + ' V'); lab('C3', fmt(sol.u3, 2) + ' V'); lab('C4', fmt(sol.u4, 2) + ' V'); L.vis('nX', 'V₁', fmt(sol.X, 2) + ' V', 'A'); L.vis('nG', 'Jord', '0 V', 'G'); },
    body() { return '<h2>Hvad ændrer V₁?</h2><div class="rk">' + ['Opgaven', 'R₁ = 10 kΩ', 'Puls på 6 ms', 'C₁ = 10 µF'].map((p, i) => btn('p' + i, p, this.pre === i)).join('') + '</div>' + A.sl('zI', 'Strøm', 5, 80, 1, h.I) + A.sl('zT', 'Pulslængde', 0.5, 6, 0.5, h.T) + A.sl('zR1', 'R₁', 0, 10, 1, h.R1) + A.sl('zC1', 'C₁', 5, 100, 1, h.C1) + '<div class="bal" id="kb"></div><div id="ks"></div>'; },
    live() { this.lbl(); $('ozI').textContent = h.I + ' mA'; $('ozT').textContent = fmt(h.T) + ' ms'; $('ozR1').textContent = h.R1 + ' kΩ'; $('ozC1').textContent = h.C1 + ' µF'; $('kb').innerHTML = '<h3>V₁ = ' + fmt(sol.X, 2) + ' V fordelt på C₁ og C₃</h3>' + A.soejler([['V₁', [[sol.X, '#6a3fd1', '']]], ['sum', [[sol.u1, '#0b6fc4', 'C₁'], [sol.u3, '#d45a00', 'C₃']]]], Math.max(5.15, sol.X), 2); $('ks').innerHTML = A.svar([['V₁ efter pulsen', fmt(sol.X, 2) + ' V', 'var(--A)'], ['Kildens spænding til sidst i pulsen', fmt(sol.X + h.I * h.R1) + ' V', 'var(--G)']]); },
    act(a) { this.pre = +a[1]; this.h = Object.assign({}, OPG, [{}, { R1: 10 }, { T: 6 }, { C1: 10 }][this.pre]); draw(); }, input(id, x) { h[id.slice(1)] = x; this.h = Object.assign({}, h); this.pre = -1; document.querySelectorAll('#body .rk .on').forEach(b => b.classList.remove('on')); this.live(); },
    tale: 'Prøv først at ændre R_1. V_1 rører sig ikke, for en strømkilde leverer 40 mA uanset modstanden. Det er kun kildens egen spænding, der bliver større. Gør vi pulsen dobbelt så lang, får vi dobbelt så meget ladning og dobbelt så høj spænding.' }
];
const FORK = { I1: 'Strømkilde. Den sender 40 mA, lige meget hvad der sidder i kredsløbet.', R1: 'Farvekode brun, sort, rød: 1, 0 og to nuller, altså 1 kΩ. Den ændrer ikke V₁.', C1: 'Hele strømmen løber gennem den, så den får hele ladningen.', C2: 'Sidder i serie med C₄, så de får samme ladning.', C3: 'Sidder parallelt med C₂ og C₄ tilsammen.', C4: 'Den mindste af de fire. I serie får den mindste den største spænding.' };
let sidst = -1;
return {
  steps: steps, diagram() { return diagram(); },
  after(s) { if (s.scene === K.g) { K.look(); lad(); if (A.i !== sidst) { K.hoej = A.i > 4; if (A.i < 6) K.H = 2.6 / 5.15; } } sidst = A.i; },
  high: { ok: i => i > 4, get: () => K.hoej, set: b => { K.hoej = b; } },
  info(k) { if (!FORK[k] || !K.g.visible) return null; const d = [['Værdi', vaerdi(k)]]; if (A.i > 4 && k[0] === 'C') { const q = k === 'C1' ? sol.Q : k === 'C3' ? sol.q3 : sol.q24, u = sol['u' + k[1]]; d.push(['Ladning', fmt(q) + ' µC'], ['Spænding', fmt(u, 2) + ' V']); } return { t: NAVN[k], dl: d, p: FORK[k] }; },
  font: pulsUpd,
  tick(dt, run) {
    if (K.g.visible) { if (P.run && run) { P.t = Math.min(5, P.t + run); if (P.t >= 5) P.run = false; pulsUpd(); } K.tick(dt, run); }
    else if (tank.visible) { if (W.run && run) { W.t = Math.min(tT, W.t + run * 0.75); if (W.t >= tT) W.run = false; tankUpd(); } draab.step(run); kvf.step(run); }
    else K3.tick(dt, run);
  }
};
});
