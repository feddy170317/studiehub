/* Strømbordet: fælles dele til vekselstrøm (spørgsmål 5-10).
   Komplekse tal er [re, im]. Et signal er v(t) = |Z| sin(w + vinkel), hvor w = ωt i radianer. */
(function () {
'use strict';
const T = THREE, M = M3, V = M.V, A = App, D = A.D, fmt = M.fmt, RAD = Math.PI / 180;
const X = A.cx = {
  pol: (m, g) => [m * Math.cos(g * RAD), m * Math.sin(g * RAD)], abs: z => Math.hypot(z[0], z[1]), v: z => X.abs(z) < 1e-9 ? 0 : Math.atan2(z[1], z[0]) / RAD,
  add: (...L) => L.reduce((a, b) => [a[0] + b[0], a[1] + b[1]], [0, 0]), sub: (a, b) => [a[0] - b[0], a[1] - b[1]], mul: (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]],
  div: (a, b) => { const n = b[0] * b[0] + b[1] * b[1]; return [(a[0] * b[0] + a[1] * b[1]) / n, (a[1] * b[0] - a[0] * b[1]) / n]; }, kon: a => [a[0], -a[1]], k: (a, q) => [a[0] * q, a[1] * q],
  nu: (z, w) => z[0] * Math.sin(w) + z[1] * Math.cos(w)
};
A.grad = q => fmt(q, 1) + '°';
A.pol = (z, d, e) => fmt(X.abs(z), d) + (e ? ' ' + e : '') + ' ∠' + A.grad(X.v(z));
A.rek = (z, d) => fmt(z[0], d) + (z[1] < 0 ? ' − ' : ' + ') + '<i>j</i>' + fmt(Math.abs(z[1]), d);
const HEX = A.HEX = { ind: 0x0b6fc4, ud: 0xd45a00, A: 0x6a3fd1, B: 0xc2286b, C: 0x0a7d4f, G: 0x3d4b5c }; A.CSS = { ind: '#0b6fc4', ud: '#d45a00', A: '#6a3fd1', B: '#c2286b', C: '#0a7d4f', G: '#3d4b5c' };

/* ===== Tid i slowmotion ===== */
A.Ur = () => ({ w: 0, run: false });
A.svar2 = L => A.svar(L).replace('"svar"', '"svar to"');
A.spil = S => A.btn('spil', S.run ? 'Stop tiden' : 'Lad tiden løbe (slowmotion)', 0, 'gul');
A.acQ = function (S, steps, o) { /* fælles før/tick: S.run følger trinnets auto */
  let sidst = -1; const fart = o.fart || 2;
  return Object.assign(o, { steps: steps,
    before() { if (A.i !== sidst) { sidst = A.i; S.w = 0; S.run = !!steps[A.i].auto; } },
    after() { (o.K || []).forEach(k => k.look()); },
    tick(dt, run) { const s = steps[A.i]; if (S.run && run) { S.w += run * fart; if (s.live) { if (A.visDiagram()) s.enter(); else s.live(); } } (o.K || []).forEach(k => { if (k.g.visible) k.tick(dt, run); }); o.mere && o.mere(dt, run); }
  });
};

/* ===== Viserskive med papirstrimmel til højre: skyggen på den lodrette akse er sin(ωt + φ) =====
   set(liste, o): liste af {i, z, k (længde pr. enhed), hale: [x, y] i samme enhed, n, v, lab: [dx, dz], midt}
   o: {w, papir, re, im} */
A.Skive = function (pre, farver, o) {
  o = Object.assign({ R: 3.1, x: 0, z: 0, PL: 6.6 }, o); const g = M.gruppe(), R = o.R, YD = 0.22, pap = new T.Group(), L = A.etiketter(pre), CP = o.PL / (4 * Math.PI);
  g.add(M.mesh(new T.CylinderGeometry(R, R, YD, 64), 0xf7f3e8, { at: [o.x, YD / 2, o.z], recv: true, edge: true }));
  const streg = (par, w, d, x, y, z, c) => { const m = new T.Mesh(new T.BoxGeometry(w, 0.02, d), new T.MeshBasicMaterial({ color: c })); m.position.set(x, y, z); par.add(m); return m; };
  streg(g, 2 * R - 0.2, 0.05, o.x, YD + 0.015, o.z, 0x8fa0b0); streg(g, 0.05, 2 * R - 0.2, o.x, YD + 0.015, o.z, 0x8fa0b0);
  for (let i = 0; i < 24; i++) { const a = i * 15 * RAD, m = streg(g, i % 6 ? 0.18 : 0.34, 0.05, o.x + Math.cos(a) * (R - 0.2), YD + 0.015, o.z - Math.sin(a) * (R - 0.2), 0x14233b); m.rotation.y = a; }
  const XP = o.x + R + 0.3; pap.add(M.mesh(new T.BoxGeometry(o.PL, 0.08, 2 * R), 0xffffff, { at: [XP + o.PL / 2, 0.04, o.z], recv: true, edge: true })); streg(pap, o.PL, 0.04, XP + o.PL / 2, 0.09, o.z, 0x8fa0b0); for (let i = 1; i < 4; i++) streg(pap, 0.03, 2 * R - 0.1, XP + i * o.PL / 4, 0.09, o.z, 0xcfd8df); g.add(pap);
  const dele = farver.map((f, i) => { const c = HEX[f], p = V(), q = { v: M.viser(c, 0.2), b: M.baand(c, 130, 0.11), s: streg(g, 1, 0.05, 0, 0.27, 0, c), pen: M.mesh(new T.SphereGeometry(0.17, 16, 12), c, { smooth: true }), p: p, f: f }; q.b.position.y = 0.1; g.add(q.v, q.b, q.pen); L.ny('p' + i, () => p, 0, 2); return q; });
  const pRe = V(o.x - R - 0.1, 0.2, o.z), pIm = V(o.x, 0.2, o.z - R - 0.1), pTid = V(XP + o.PL, 0.1, o.z + R); L.ny('re', () => pRe, 0, -1); const pReh = V(o.x + R + 0.1, 0.2, o.z + 0.25); L.ny('reh', () => pReh, 0, 1); L.ny('im', () => pIm, 6); L.ny('tid', () => pTid, 0, -1);
  return { g: g, L: L, set(q, a) {
    a = a || {}; const w = a.w || 0, c = Math.cos(w), s = Math.sin(w), rot = z => [z[0] * c - z[1] * s, z[0] * s + z[1] * c]; pap.visible = !!a.papir;
    dele.forEach(d => { d.v.visible = d.b.visible = d.s.visible = d.pen.visible = false; });
    q.forEach(e => {
      const d = dele[e.i], k = e.k, z = rot(e.z), h = e.hale ? rot(e.hale) : [0, 0], r = X.abs(z) * k, an = Math.atan2(z[1], z[0]), y = 0.36 + e.i * 0.13, hx = o.x + h[0] * k, hz = o.z - h[1] * k, tx = hx + z[0] * k, tz = hz - z[1] * k;
      d.v.userData.set(hx, y, hz, r, an); const l = e.lab || (e.hale || e.midt ? [-Math.sin(an) * 0.75, -Math.cos(an) * 0.5] : [Math.cos(an) * 0.85, -Math.sin(an) * 0.5]);
      if (e.hale || e.midt) d.p.set((hx + tx) / 2 + l[0], y, (hz + tz) / 2 + l[1]); else d.p.set(tx + l[0], y, tz + l[1]);
      if (a.papir && !e.hale && e.kurve !== false) { d.b.visible = d.pen.visible = d.s.visible = true; d.b.userData.set(j => { const u = j / 129 * o.PL; return [XP + u, o.z - k * X.nu(e.z, w - u / CP)]; }); d.pen.position.set(XP, 0.22, tz); d.s.scale.x = Math.max(0.01, XP - tx); d.s.position.set((XP + tx) / 2, 0.27, tz); }
      if (g.visible && e.n && r > 0.05) L.vis('p' + e.i, e.n, e.v || '', d.f);
    });
    if (g.visible) { if (a.reh) L.vis('reh', a.reh); else if (a.re !== '') L.vis('re', a.re || 'Re'); if (a.im !== '') L.vis('im', a.im || 'Im'); if (a.papir) L.vis('tid', 'tid'); }
  } };
};

/* ===== Vognen i reb: rebet er S, delen langs skinnerne er P, delen på tværs er Q ===== */
A.Vogn = function (pre, o) {
  o = Object.assign({ z: 1.6, x: -3.2 }, o); const g = M.gruppe(), L = A.etiketter(pre), z0 = o.z, H = 0.95, sv = [], hj = [];
  [-0.75, 0.75].forEach(d => g.add(M.mesh(new T.BoxGeometry(26, 0.16, 0.14), 0x8fa0b0, { at: [0, 0.2, z0 + d], edge: true })));
  for (let i = 0; i < 20; i++) { const m = M.mesh(M.box(0.4, 0.12, 2.3, 0.05), 0xb98a5a, { at: [0, 0.06, z0], edge: true, recv: true }); g.add(m); sv.push(m); }
  const vogn = new T.Group(); vogn.add(M.mesh(M.box(2.9, 0.75, 1.7, 0.18), 0xffd21f, { at: [0, 1.05, 0], edge: true }), M.mesh(M.box(2.5, 0.3, 1.3, 0.1), 0x59636f, { at: [0, 1.5, 0], edge: true }));
  [-0.85, 0.85].forEach(x => [-0.8, 0.8].forEach(z => { const c = new T.CylinderGeometry(0.36, 0.36, 0.16, 20); c.rotateX(Math.PI / 2); const m = M.mesh(c, 0x33445c, { at: [x, 0.62, z], edge: true }), e = M.mesh(new T.BoxGeometry(0.5, 0.08, 0.18), 0xf7f3e8, { line: false }); m.add(e); vogn.add(m); hj.push(m); }));
  vogn.position.set(o.x - 1.55, 0, z0); g.add(vogn);
  const pil = { P: M.viser(HEX.C, 0.24), Q: M.viser(HEX.ud, 0.2), QC: M.viser(HEX.ind, 0.2), S: M.viser(HEX.A, 0.24) }, P = {}; for (const n in pil) { g.add(pil[n]); P[n] = V(); L.ny(n, () => P[n], 0, 2); }
  const mand = new T.Group(); const kr = new T.CylinderGeometry(0.16, 0.36, 0.95, 18); mand.add(M.mesh(kr, HEX.A, { at: [0, 0.5, 0] }), M.mesh(new T.SphereGeometry(0.27, 18, 14), 0xeac58c, { at: [0, 1.22, 0], smooth: true })); g.add(mand); let rul = 0;
  return { g: g, L: L, fart: 0,
    /* q: {P, Q, QC (negativ, valgfri)}, k: længde pr. enhed, t: tekster {P, Q, QC, S} */
    set(q, k, t) {
      const p = q.P * k, s = q.Q * k, c = (q.QC || 0) * k, net = s + c, hx = o.x + 0.05, S = Math.hypot(p, net), a = Math.atan2(net, p); t = t || {};
      pil.P.userData.set(hx, H, z0, p, 0); pil.Q.userData.set(hx + p, H + 0.12, z0, Math.abs(s), s < 0 ? -Math.PI / 2 : Math.PI / 2); pil.QC.userData.set(hx + p + (c ? 0.32 : 0), H + 0.2, z0 - s, Math.abs(c), c < 0 ? -Math.PI / 2 : Math.PI / 2); pil.S.userData.set(hx, H + 0.3, z0, S, a);
      const u = net < 0 ? 1 : -1; P.P.set(hx + p * 0.5, H, z0 - u * 0.62); P.Q.set(hx + p + 1.15 + (c ? 0.2 : 0), H, z0 - (c ? s * 0.18 : s * 0.5)); P.QC.set(hx + p + 1.6, H, z0 - s - c / 2); P.S.set(hx + p * 0.5 - 0.9, H + 0.3, z0 - net * 0.5 + u * 0.45);
      mand.position.set(hx + Math.cos(a) * (S + 0.6), 0, z0 - Math.sin(a) * (S + 0.6)); mand.visible = S > 0.1;
      if (g.visible) [['P', 'C', p], ['Q', 'ud', s], ['QC', 'ind', c], ['S', 'A', S]].forEach(r => { if (t[r[0]] && Math.abs(r[2]) > 0.05) L.vis(r[0], t[r[0]][0], t[r[0]][1], r[1]); });
      this.fart = p;
    },
    tick(run) { rul += run * this.fart * 0.35; sv.forEach((m, i) => { m.position.x = 13 - ((rul + i * 1.3) % 26 + 26) % 26; }); hj.forEach(m => { m.rotation.z = -rul / 0.36; }); }
  };
};

/* ===== Diagramsymboler ===== */
D.L = (k, x, y, lod) => lod ? D.del(k, x - 14, y - 33, 32, 66, D.w('M' + x + ' ' + (y - 30) + 'a10 10 0 0 1 0 20a10 10 0 0 1 0 20a10 10 0 0 1 0 20')) : D.del(k, x - 33, y - 18, 66, 32, D.w('M' + (x - 30) + ' ' + y + 'a10 10 0 0 1 20 0a10 10 0 0 1 20 0a10 10 0 0 1 20 0'));
/* logaritmisk skyder: værdi = 10^x */
A.log = (id, navn, a, b, v) => A.sl(id, navn, Math.log10(a), Math.log10(b), 0.01, Math.log10(v));
A.tal = v => { return v >= 10000 ? fmt(v / 1000, 1) + ' k' : fmt(v, v >= 100 ? 0 : v >= 10 ? 1 : 2) + ' '; };
A.tabel = (hoved, R) => '<table class="tb"><tr>' + hoved.map(h => '<th>' + h + '</th>').join('') + '</tr>' + R.map(r => '<tr>' + r.map((c, i) => i ? '<td>' + c + '</td>' : '<th>' + c + '</th>').join('') + '</tr>').join('') + '</table>';
})();
