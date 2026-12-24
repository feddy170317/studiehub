/* Spørgsmål 4: visere og sinussignaler. Tid i ms, vinkler i grader i brugerfladen, volt som amplitude. */
App.add(4, 'Visere og sinussignaler', function () {
'use strict';
const T = THREE, M = M3, A = App, D = A.D, $ = M.$, V = M.V, fmt = M.fmt, fr = M.fr, draw = A.draw, btn = A.btn, RAD = Math.PI / 180, W = 0.1 * Math.PI; /* ω i rad/ms ved 50 Hz */
const F1 = 0x0b6fc4, F2 = 0xd45a00, FS = 0x6a3fd1, C1 = '#0b6fc4', C2 = '#d45a00', CS = '#6a3fd1';
const OPG = { a: 12, b: 12, f: -90 };
function sum(h) { const x = h.a + h.b * Math.cos(h.f * RAD), y = h.b * Math.sin(h.f * RAD), m = Math.hypot(x, y); return { x: x, y: y, m: m, f: m < 1e-6 ? 0 : Math.atan2(y, x) / RAD }; }
const vt = (m, f, t) => m * Math.cos(W * t + f * RAD);
const r1 = q => Math.round(q * 10) / 10; /* så de viste tal også går op */
window.SPM4 = { sum: sum, vt: vt };
const grad = q => fmt(q, Math.abs(q % 1) > 0.05 ? 1 : 0) + '°';

/* ===== Hjulet: skive med visere og en papirstrimmel, der tegner skyggen ===== */
let SK = 0.128;
const hjul = M.gruppe(), pap = new T.Group(), R = 3.35, ZC = -2.3, ZP = ZC + R + 0.25, PL = 5.2, CP = PL / 40, S = { t: 0, run: false, vis: [] };
hjul.add(M.mesh(new T.CylinderGeometry(R, R, 0.22, 64), 0xf7f3e8, { at: [0, 0.11, ZC], recv: true, edge: true }));
const streg = (w, d, x, z, c, y) => { const m = new T.Mesh(new T.BoxGeometry(w, 0.02, d), new T.MeshBasicMaterial({ color: c })); m.position.set(x, y || 0.235, z); (y === 0.09 ? pap : hjul).add(m); return m; };
streg(2 * R - 0.2, 0.05, 0, ZC, 0x8fa0b0); streg(0.05, 2 * R - 0.2, 0, ZC, 0x8fa0b0);
for (let i = 0; i < 24; i++) { const a = i * 15 * RAD, m = streg(i % 6 ? 0.18 : 0.34, 0.05, Math.cos(a) * (R - 0.2), ZC - Math.sin(a) * (R - 0.2), 0x14233b); m.rotation.y = a; }
const papir = M.mesh(new T.BoxGeometry(2 * R, 0.08, PL), 0xffffff, { at: [0, 0.04, ZP + PL / 2], recv: true, edge: true }); pap.add(papir); hjul.add(pap);
streg(0.04, PL, 0, ZP + PL / 2, 0x8fa0b0, 0.09); for (let i = 1; i < 4; i++) streg(2 * R - 0.1, 0.03, 0, ZP + i * PL / 4, 0xcfd8df, 0.09);
const vis = [F1, F2, FS].map(c => { const g = M.viser(c, 0.2); hjul.add(g); return g; }), kurve = [F1, F2, FS].map(c => { const b = M.baand(c, 110, 0.11); b.position.y = 0.1; hjul.add(b); return b; });
const skyg = [F1, F2, FS].map(c => streg(0.05, 1, 0, 0, c, 0.26)), pen = [F1, F2, FS].map(c => { const m = M.mesh(new T.SphereGeometry(0.17, 16, 12), c, { smooth: true }); hjul.add(m); return m; }), spids = [V(), V(), V()];
const L = A.etiketter('4-'), pRe = V(R + 0.1, 0.2, ZC), pIm = V(0, 0.2, ZC - R), pTid = V(-R - 0.1, 0.1, ZP + PL * 0.75); spids.forEach((p, i) => L.ny('s' + i, () => p, 16)); L.ny('re', () => pRe, 0, 1); L.ny('im', () => pIm, 6); L.ny('tid', () => pTid, 0, -1);
/* q: liste af {i, m, f, n (navn), hale (fra spidsen af viser 1), pil (kun pil)} */
function hjulUpd(q, navne) {
  const on = [0, 0, 0], w = W * S.t; pap.visible = !q.some(o => o.pil); SK = steps[A.i].sk || 0.128;
  q.forEach(o => {
    on[o.i] = 1; const a = w + o.f * RAD, r = o.m * SK, h = o.hale ? { x: o.hale.m * SK * Math.cos(w + o.hale.f * RAD), y: o.hale.m * SK * Math.sin(w + o.hale.f * RAD) } : { x: 0, y: 0 }, y = 0.36 + o.i * 0.17;
    vis[o.i].userData.set(h.x, y, ZC - h.y, r, a); const tx = h.x + r * Math.cos(a), tz = ZC - h.y - r * Math.sin(a), x = r * Math.cos(a); if (o.hale) spids[o.i].set((h.x + tx) / 2, y + 0.1, (ZC - h.y + tz) / 2); else spids[o.i].set(tx, y + 0.1, tz);
    const k = !o.pil; kurve[o.i].visible = pen[o.i].visible = k; skyg[o.i].visible = k && !o.hale; if (k) { kurve[o.i].userData.set(j => { const z = j / 109 * PL; return [SK * vt(o.m, o.f, S.t - z / CP), ZP + z]; }); pen[o.i].position.set(x, 0.22, ZP); skyg[o.i].scale.z = Math.max(0.01, ZP - tz); skyg[o.i].position.set(tx, 0.26, (ZP + tz) / 2); }
    if (hjul.visible && navne !== false && o.m > 0.05) L.vis('s' + o.i, o.n, o.v || '', ['ind', 'ud', 'A'][o.i]);
  });
  on.forEach((v, i) => { if (!v) { vis[i].visible = kurve[i].visible = skyg[i].visible = pen[i].visible = false; } });
  if (hjul.visible) { L.vis('re', 'Re'); L.vis('im', 'Im'); if (pap.visible) L.vis('tid', 'tid'); }
}

/* ===== Kredsløbet ===== */
const XL = -3.8, XR = 4.2, ZT = -4.2, ZG = 4.0;
const K = A.Kreds({
  v: { G: 0, P: 0, S: 0 }, H: 0.085, jord: [0.8, 4.85],
  dele: { V1: { o: M.ac(2.6, 0x7cc4f0), a: [XL, 3.1, 'G'], b: [XL, 0.5, 'P'] }, V2: { o: M.ac(2.6, 0xf5b06a), a: [XL, -0.8, 'P'], b: [XL, -3.4, 'S'] }, R1: { o: M.resistor(2.4, [0x7a4a21, 0x222222, 0x8e44ad, 0xd4a017]), a: [-0.8, ZT, 'S'], b: [1.6, ZT, 'G'] } },
  ledn: [['G', [XL, 3.1, 'G'], [XL, ZG, 'G'], [XR, ZG, 'G'], [XR, ZT, 'G'], [1.6, ZT, 'G']], ['P', [XL, 0.5, 'P'], [XL, -0.8, 'P']], ['S', [XL, -3.4, 'S'], [XL, ZT, 'S'], [-0.8, ZT, 'S']], ['G', [0.8, ZG, 'G'], [0.8, 4.85, 'G']]],
  knuder: [[0.8, ZG, 'G']], stroem: []
});
K.lo = -17; const vs = M.mesh(new T.BoxGeometry(0.1, 1, 0.1), FS); K.g.add(vs); vs.visible = false;
L.ny('V1', K.midt('V1', -1.0), 0, -1); L.ny('V2', K.midt('V2', -1.0), 0, -1); L.ny('R1', K.midt('R1', 0, 0.4), 12); L.ny('nP', K.ved(XL, -0.15, 'P', 0.1), 0, 1); L.ny('nS', K.ved(-2.2, ZT, 'S', 0.1), 28); L.ny('nG', K.ved(0.8, ZG, 'G', 0.2), 14);
const NAVN = { V1: 'V₁(t)', V2: 'V₂(t)', R1: 'R₁' };
function diagram() {
  return D.svg('0 0 440 320', D.w('M90 74V40H200M250 40H360V280H90V246M90 126V194') + D.R('R1', 225, 40) + D.kilde('V2', 90, 100, '+') + D.kilde('V1', 90, 220, '+') + D.prik(225, 280) + D.jord(225, 280) + D.t(225, 20, 'R₁ <tspan style="font-weight:500;font-size:15px">100 MΩ</tspan>') + D.t(126, 96, 'V₂(t)', '12 cos(ωt − π/2) V', 'start') + D.t(126, 236, 'V₁(t)', '12 cos(ωt) V', 'start') + '<path d="M310 246V80m-7 12l7 -14 7 14" stroke="' + CS + '" stroke-width="4" fill="none"/><text x="300" y="172" text-anchor="end" style="fill:' + CS + '">V<tspan dy="4" font-size="13">s</tspan><tspan dy="-4">(t)</tspan></text>');
}

/* ===== Trinene ===== */
const v1 = '<span style="color:' + C1 + '"><b>V</b><sub>1</sub></span>', v2 = '<span style="color:' + C2 + '"><b>V</b><sub>2</sub></span>', vS = '<span style="color:' + CS + '"><b>V</b><sub>s</sub></span>';
const CAM = { th: -0.3, ph: 0.7, d: 29, x: 0, y: 0, z: 0.75 }, OVER = { th: -0.12, ph: 0.42, d: 20, x: 0.3, y: 0, z: ZC + 0.4 };
const LIN = [['Skriv signalerne som visere', v1 + ' = 12∠0° = 12'], ['V₂ er 90° bagefter', v2 + ' = 12∠−90° = −<i>j</i>12'], ['Læg dem sammen', vS + ' = 12 − <i>j</i>12'], ['Pilens længde', '|' + vS + '| = √(12² + 12²) = 16,97 V'], ['Pilens vinkel', '<i>φ</i> = arctan ' + fr('−12', '12') + ' = −45°'], ['Tilbage til tid, ω = 2π · 50 = 314,16 rad/s', '<i>V</i><sub>s</sub>(<i>t</i>) = 16,97 cos(314,16<i>t</i> − ' + fr('π', '4') + ') V']];
const en = { m: 12, f: 0 }, to = { f: -90 }, frem = dt => { if (S.run) S.t += dt * 4; };
const tegn = q => { hjulUpd(q); };
const ALLE = h => { const s = sum(h); return [{ i: 0, m: h.a, f: 0, n: 'V₁' }, { i: 1, m: h.b, f: h.f, n: 'V₂' }, { i: 2, m: s.m, f: s.f, n: 'V<sub>s</sub>' }]; };
const kurver = (h, n, til) => { const s = sum(h); return [[t => vt(h.a, 0, t), C1, til], [t => vt(h.b, h.f, t), C2, til], [t => vt(s.m, s.f, t), CS, til, 5]].slice(0, n); };
const steps = [
  { t: 'Opgaven', min: 1, cam: { th: -0.14, ph: 0.68, d: 27, x: -0.3, y: 0.3, z: 0.1 }, scene: K.g, enter() { K.hoej = false; L.vis('V1', 'V₁(t)'); L.vis('V2', 'V₂(t)'); L.vis('R1', 'R₁', '100 MΩ'); },
    body: () => '<h2>Find V<sub>s</sub>(t) med visere</h2><p>50 Hz. To vekselspændinger i serie. Plot alle tre i samme diagram.</p>' + diagram(),
    tale: 'To vekselspændinger sidder i serie. De er lige store og har samme frekvens, 50 hertz, men V_2 er 90 grader forsinket. Vi skal finde summen V_s ved hjælp af visere og tegne alle tre signaler i samme diagram.' },
  A.trin({ t: 'Viseren', min: 2.5, cam: CAM, scene: hjul, ny() { S.run = this.n === 1; if (!this.n) S.t = 0; },
    tg() { tegn([{ i: 0, m: en.m, f: en.f, n: 'V', v: fmt(en.m, 0) + '∠' + grad(en.f) }]); }, enter() { this.tg(); },
    body() { return '<h2>En sinus er skyggen af en pil, der drejer</h2><div class="lov"><i>v</i>(<i>t</i>) = <span class="ud"><i>V</i><sub>m</sub></span> cos(ω<i>t</i> + <span class="cC"><i>φ</i></span>)<br>↔ <b>V</b> = <span class="ud"><i>V</i><sub>m</sub></span>∠<span class="cC"><i>φ</i></span></div>' + A.sl('vm', '<span class="ud">Længde V<sub>m</sub></span>', 2, 24, 1, en.m) + A.sl('vf', '<span class="cC">Startvinkel φ</span>', -180, 180, 5, en.f) + '<div class="rk">' + btn('spil', S.run ? 'Stop pilen' : 'Drej pilen (slowmotion)', 0, 'gul') + btn('nul', 'Tilbage til t = 0') + '</div>' + A.svar([['Tid', '<span id="wt"></span>', 'var(--ink)'], ['v(t)', '<span id="wv"></span>', C1]]) + '<p>50 Hz: 50 omgange i sekundet, 20 ms pr. omgang.</p>'; },
    live() { $('ovm').textContent = en.m + ' V'; $('ovf').textContent = grad(en.f); $('wt').textContent = fmt(S.t % 20) + ' ms'; $('wv').textContent = fmt(vt(en.m, en.f, S.t)) + ' V'; this.tg(); },
    act(a) { if (a === 'nul') { S.t = 0; S.run = false; } else S.run = !S.run; draw(); }, input(id, x) { en[id[1]] = x; this.live(); },
    tale: 'Forestil jer et hjul med en pil, der drejer rundt. Kigger vi kun på pilens skygge på den vandrette akse, går den frem og tilbage, og tegner vi den på en papirstrimmel, får vi en cosinus. Pilens længde er amplituden, og vinklen, den starter i, er fasen. Når alle signaler drejer lige hurtigt, kan vi nøjes med at tegne pilen til tiden nul. Det er viseren.' }, 1),
  A.trin({ t: 'Læg pile sammen', min: 2.5, cam: OVER, scene: hjul, ny() { S.run = this.n === 3; if (this.n < 3) S.t = 0; },
    q() { const h = { a: 12, b: 12, f: to.f }, s = sum(h), q = [{ i: 0, m: 12, f: 0, n: 'V₁', pil: 1 }]; if (this.n > 0) q.push({ i: 1, m: 12, f: to.f, n: 'V₂', hale: { m: 12, f: 0 }, pil: 1 }); if (this.n > 1) q.push({ i: 2, m: s.m, f: s.f, n: 'V<sub>s</sub>', v: fmt(s.m, 2) + ' V', pil: 1 }); return q; },
    enter() { tegn(this.q()); },
    body() { return '<h2>Samme frekvens: læg pilene i forlængelse</h2><div class="lov">' + vS + ' = ' + v1 + ' + ' + v2 + '</div><div class="rk">' + (this.n < 2 ? btn('n', this.n ? 'Tegn summen' : 'Sæt V₂ på spidsen af V₁', 0, 'gul') : btn('spil', S.run ? 'Stop' : 'Lad dem dreje sammen', 0, 'gul')) + '</div>' + A.sl('tf', 'Vinkel på V₂', -180, 180, 5, to.f) + '<div class="rk">' + [['0', 'I fase'], ['-90', '−90° (opgaven)'], ['180', 'Modfase']].map(q => btn('f' + q[0], q[1], to.f === +q[0])).join('') + '</div><div id="ts"></div>'; },
    live() { const s = sum({ a: 12, b: 12, f: to.f }); $('otf').textContent = grad(to.f); $('ts').innerHTML = this.n > 1 ? A.svar([['12 V + 12 V giver', fmt(s.m, 2) + ' V', CS]]) : ''; tegn(this.q()); },
    act(a) { if (a === 'spil') { S.run = !S.run; this.n = S.run ? 3 : 2; } else to.f = +a.slice(1); draw(); }, input(id, x) { to.f = x; document.querySelectorAll('#body .rk .on').forEach(b => b.classList.remove('on')); this.live(); },
    tale: 'To sinusser med samme frekvens lægger vi sammen ved at sætte pilene i forlængelse af hinanden, ligesom kræfter. Peger de samme vej, får vi 24 volt. Peger de modsat, får vi nul. Står de vinkelret, som i vores opgave, får vi 17 volt. Vinklen mellem dem er den samme hele tiden, fordi de drejer lige hurtigt.' }, 3),
  A.trin({ t: 'Kredsløbet', min: 1.5, cam: { th: -0.42, ph: 1.0, d: 28, x: -0.2, y: 1.2, z: 0 }, scene: K.g, ny() { S.run = this.n > 0; },
    enter() { this.lb(); }, lb() { const a = r1(vt(12, 0, S.t)), b = r1(vt(12, -90, S.t)); K.hoej = true; K.nu({ G: 0, P: a, S: a + b }); L.vis('V1', 'V₁', fmt(a) + ' V', 'ind'); L.vis('V2', 'V₂', fmt(b) + ' V', 'ud'); L.vis('nS', 'V<sub>s</sub>', fmt(a + b) + ' V', 'A'); L.vis('nG', 'Jord', '0 V', 'G'); L.vis('R1', 'R₁', '≈ 0 A'); if ($('kvs')) $('kvs').innerHTML = '<span class="ind">' + fmt(a) + '</span> + <span class="ud">' + (b < 0 ? '(' + fmt(b) + ')' : fmt(b)) + '</span> = <span class="cA">' + fmt(a + b) + ' V</span>'; },
    body() { return '<h2>KVL: kilderne lægges sammen</h2><div class="lov"><i>V</i><sub>s</sub>(<i>t</i>) = <i>V</i><sub>1</sub>(<i>t</i>) + <i>V</i><sub>2</sub>(<i>t</i>)</div><div class="lov" id="kvs"></div>' + diagram() + A.linjer([['R₁ er så stor, at strømmen er næsten nul', '<i>I</i> = ' + fr('16,97 V', '100 MΩ') + ' = 0,17 µA']], this.n - 1) + (this.n < 2 ? '<div class="rk">' + btn('n', this.n ? 'Strømmen i R₁' : 'Tænd (slowmotion)', 0, 'gul') + '</div>' : ''); }, live() { this.lb(); }, rul() { return this.n > 1; },
    tale: 'De to kilder sidder oven på hinanden, så spændingsloven siger, at V_s er summen i hvert øjeblik. På bordet er højden spændingen: V_1 løfter midterpunktet, og V_2 løfter videre derfra. R_1 på 100 megaohm er kun et voltmeter, for der løber næsten ingen strøm.' }, 2),
  A.trin({ t: 'Regn med visere', min: 3, sk: 0.185, cam: OVER, scene: hjul, ny() { S.t = 0; S.run = false; },
    enter() { S.t = 0; S.run = false; const n = this.n, q = []; if (n > 0) q.push({ i: 0, m: 12, f: 0, n: 'V₁', v: '12', pil: 1 }); if (n > 1) q.push({ i: 1, m: 12, f: -90, n: 'V₂', v: '−j12', pil: 1, hale: n > 2 ? { m: 12, f: 0 } : null }); if (n > 2) q.push({ i: 2, m: 12 * Math.SQRT2, f: -45, n: 'V<sub>s</sub>', v: n > 4 ? '16,97∠−45°' : n > 3 ? '16,97 V' : '12 − j12', pil: 1 }); tegn(q); }, rul() { return this.n > 0; },
    body() { return '<h2>Fra tid til visere og tilbage</h2>' + A.linjer(LIN, this.n) + A.mere(this.n, 6); },
    tale: 'V_1 har vinklen nul og er bare tallet 12. V_2 er 90 grader bagefter og peger lige ned, det er minus j 12. Summen er 12 minus j 12. Længden finder vi med Pythagoras, 16,97 volt, og vinklen med arctan, minus 45 grader. Til sidst skriver vi den som cosinus igen med ω på 314,16 radianer i sekundet.' }, 6),
  A.trin({ t: 'Plottet', min: 2.5, sk: 0.185, cam: CAM, scene: hjul, ny() { if (this.n < 4) S.run = false; if (this.n === 4) { S.t = 0; S.run = true; } },
    tid: () => S.t % 40, q() { return ALLE(OPG).slice(0, Math.min(3, this.n)); }, enter() { tegn(this.q()); },
    body() { return '<h2>Alle tre i samme diagram</h2><div id="pl"></div>' + A.sl('pt', 'Tid', 0, 40, 0.5, this.tid()) + '<div class="rk">' + [['0', '0 ms'], ['2.5', '2,5 ms'], ['5', '5 ms']].map(q => btn('t' + q[0], q[1])).join('') + '</div><div id="pv"></div>' + (this.n < 4 ? '<div class="rk">' + btn('n', ['Tegn V₁', 'Tegn V₂', 'Tegn V<sub>s</sub>', 'Lad tiden løbe'][this.n], 0, 'gul') + '</div>' : '<div class="rk">' + btn('spil', S.run ? 'Stop tiden' : 'Lad tiden løbe', 0, 'gul') + '</div>'); },
    live() { const t = this.tid(), n = Math.min(3, this.n), a = vt(12, 0, t), b = vt(12, -90, t), v = [a, b, a + b]; $('pt').value = t; $('opt').textContent = fmt(t) + ' ms'; $('pl').innerHTML = A.graf({ navn: 'V1, V2 og Vs over tid', h: 230, x: [0, 40], y: [-18, 18], yt: [[-16.97, '−17'], [-12, '−12'], [0, '0'], [12, '12'], [16.97, '17 V']], xt: [[0, '0'], [10, '10'], [20, '20'], [30, '30'], [40, '40 ms']], lod: [[t]], c: kurver(OPG, n), p: v.slice(0, n).map((q, i) => [t, q, [C1, C2, CS][i]]) }); $('pv').innerHTML = n ? A.svar([['V₁', fmt(r1(a)) + ' V', C1], ['V₂', fmt(r1(b)) + ' V', C2], ['V<sub>s</sub>', fmt(r1(a) + r1(b)) + ' V', CS]].slice(0, n)) : ''; tegn(this.q()); },
    act(a) { if (a === 'spil') S.run = !S.run; else { S.run = false; S.t = +a.slice(1); } draw(); }, input(id, x) { S.t = x; S.run = false; this.live(); },
    tale: 'V_1 topper ved tiden nul. V_2 topper 5 millisekunder senere, en kvart omgang. V_s topper midt imellem, ved 2,5 millisekunder, og når op på 17 volt. I hvert øjeblik er den lilla kurve summen af den blå og den orange. Viserne på hjulet viser det samme øjeblik.' }, 4),
  { t: 'Hvad nu hvis', min: 2, cam: CAM, scene: hjul, h: Object.assign({}, OPG), pre: 0, q() { return ALLE(this.h); }, enter() { tegn(this.q()); },
    body() { return '<h2>Hvad bestemmer summen?</h2><div class="rk">' + ['Opgaven', 'I fase', 'Modfase', '120° imellem'].map((p, i) => btn('p' + i, p, this.pre === i)).join('') + '</div>' + A.sl('ha', 'V₁', 0, 14, 1, this.h.a) + A.sl('hb', 'V₂', 0, 14, 1, this.h.b) + A.sl('hf', 'Vinkel på V₂', -180, 180, 5, this.h.f) + '<div id="hs"></div><div id="hp"></div>'; },
    live() { const h = this.h, s = sum(h), y = Math.max(18, s.m * 1.05); $('oha').textContent = h.a + ' V'; $('ohb').textContent = h.b + ' V'; $('ohf').textContent = grad(h.f); const k = [h.a, h.b, h.f].join(); if (k !== this.k || !$('hs').innerHTML) { $('hs').innerHTML = A.svar([['V<sub>s</sub>, amplitude og vinkel', fmt(s.m, 2) + ' V' + (s.m > 0.01 ? ' ∠' + grad(s.f) : ''), CS]]); this.k = k; } $('hp').innerHTML = A.graf({ navn: 'De tre signaler', h: 190, x: [0, 40], y: [-y, y], yt: [[-12, '−12'], [0, '0'], [12, '12 V']], xt: [[0, '0'], [20, '20'], [40, '40 ms']], lod: [[S.t % 40]], c: kurver(h, 3) }); tegn(this.q()); },
    act(a) { this.pre = +a[1]; this.h = Object.assign({}, OPG, [{}, { f: 0 }, { f: 180 }, { f: -120 }][this.pre]); draw(); }, input(id, x) { this.h[id[1]] = x; this.pre = -1; document.querySelectorAll('#body .rk .on').forEach(b => b.classList.remove('on')); this.live(); },
    tale: 'Er de i fase, lægges de sammen til 24 volt. I modfase går de helt ud. Med 120 grader imellem bliver summen lige så stor som hver af dem, 12 volt. Det møder vi igen i trefase. Så det er vinklen, der bestemmer, og derfor kan man ikke bare lægge amplituderne sammen.' }
];
const FORK = { V1: 'Vekselspændingskilde. Den topper ved t = 0, så viseren er 12∠0°.', V2: 'Vekselspændingskilde. Den er en kvart omgang bagefter, så viseren er 12∠−90°.', R1: 'Farvekode brun, sort, violet: 1, 0 og syv nuller, altså 100 MΩ. Den virker som et voltmeter.' };
let sidst = -1;
return {
  steps: steps, diagram: diagram,
  before() { if (A.i !== sidst) { sidst = A.i; S.t = 0; S.run = A.i === 6; } }, after() { K.look(); },
  info(k) { if (!FORK[k] || !K.g.visible) return null; return { t: NAVN[k], dl: k === 'R1' ? [['Værdi', '100 MΩ']] : [['Amplitude', '12 V'], ['Frekvens', '50 Hz'], ['Vinkel', k === 'V1' ? '0°' : '−90°']], p: FORK[k] }; },
  tick(dt, run) { const s = steps[A.i]; if (S.run && run && s.live) { frem(run); if (A.visDiagram()) s.enter(); else s.live(); } if (K.g.visible) K.tick(dt, run); }
};
});
