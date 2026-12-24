/* Strømbordet: fælles 3D-motor (tegneserie-look, komponenter, ladninger, kamera, etiketter).
   Genbruges af alle eksamensspørgsmål. Kræver three.min.js (global THREE). */
(function () {
'use strict';
const T = THREE, M = window.M3 = {};
const $ = M.$ = id => document.getElementById(id);
const INK = M.INK = 0x14233b;
const V = M.V = (x, y, z) => new T.Vector3(x, y, z);

/* ---------- renderer, lys, bord ---------- */
const stage = $('stage'), canvas = $('c');
const ren = new T.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
ren.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
ren.shadowMap.enabled = true;
const scene = M.scene = new T.Scene(), cam = M.cam = new T.PerspectiveCamera(26, 1, 1, 200);
scene.add(new T.AmbientLight(0xffffff, 0.46));
const sun = new T.DirectionalLight(0xffffff, 0.62);
sun.position.set(-7, 16, 8); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -13, right: 13, top: 13, bottom: -13, near: 1, far: 50 });
scene.add(sun);
const floor = new T.Mesh(new T.PlaneGeometry(80, 80), new T.ShadowMaterial({ color: 0x0b3b3a, opacity: 0.22 }));
floor.rotation.x = -Math.PI / 2; floor.position.y = -0.02; floor.receiveShadow = true; floor.material.depthWrite = false; scene.add(floor);
const grid = new T.GridHelper(60, 60, 0xc4e9e4, 0xb4e0da); grid.position.y = -0.03; scene.add(grid);

M.gruppe = () => { const g = new T.Group(); g.userData.gruppe = 1; g.visible = false; scene.add(g); return g; };

/* ---------- tegneserie-materialer ---------- */
const gd = new Uint8Array([150, 150, 150, 255, 205, 205, 205, 255, 255, 255, 255, 255]);
const grad = new T.DataTexture(gd, 3, 1, T.RGBAFormat); grad.needsUpdate = true;
const mats = {};
const mat = M.mat = c => mats[c] || (mats[c] = new T.MeshToonMaterial({ color: c, gradientMap: grad }));
const res = new T.Vector2(1, 1);
function outline(color, px) {
  return new T.ShaderMaterial({
    side: T.BackSide, uniforms: { c: { value: new T.Color(color) }, px: { value: px }, res: { value: res } },
    vertexShader: 'uniform float px;uniform vec2 res;void main(){mat4 m=modelViewMatrix;\n#ifdef USE_INSTANCING\nm=m*instanceMatrix;\n#endif\nvec4 p=projectionMatrix*m*vec4(position,1.);vec3 n=mat3(m)*normal;vec2 d=(projectionMatrix*vec4(n,0.)).xy*res;float l=length(d);if(l>1e-5)p.xy+=d/l*px*2./res*p.w;gl_Position=p;}',
    fragmentShader: 'uniform vec3 c;void main(){gl_FragColor=vec4(c,1.);}'
  });
}
const OL = outline(INK, 2.2), OLSEL = outline(0xffd21f, 6), lineMat = new T.LineBasicMaterial({ color: INK });
function hull(geo) { /* udglattede normaler, så omridset hænger sammen i hjørnerne */
  const g = geo.index ? geo.toNonIndexed() : geo.clone(), p = g.attributes.position, sum = {}, n = new Float32Array(p.count * 3);
  const a = V(), b = V(), c = V(), key = i => [p.getX(i), p.getY(i), p.getZ(i)].map(v => Math.round(v * 1e3)).join();
  for (let i = 0; i < p.count; i += 3) {
    a.fromBufferAttribute(p, i); b.fromBufferAttribute(p, i + 1).sub(a); c.fromBufferAttribute(p, i + 2).sub(a); b.cross(c).normalize();
    for (let k = 0; k < 3; k++) { const q = key(i + k); (sum[q] = sum[q] || V()).add(b); }
  }
  for (let i = 0; i < p.count; i++) sum[key(i)].clone().normalize().toArray(n, i * 3);
  g.setAttribute('normal', new T.BufferAttribute(n, 3)); return g;
}
M.mesh = function (geo, color, o) {
  o = o || {};
  const m = new T.Mesh(geo, mat(color)); m.castShadow = o.shadow !== false; m.receiveShadow = !!o.recv;
  if (o.line !== false) { const h = new T.Mesh(o.smooth ? geo : hull(geo), OL); h.userData.ol = 1; m.add(h); }
  if (o.edge) m.add(new T.LineSegments(new T.EdgesGeometry(geo, 35), lineMat));
  if (o.at) m.position.set(o.at[0], o.at[1], o.at[2]);
  return m;
};
M.select = (g, on) => g.traverse(x => { if (x.userData.ol) x.material = on ? OLSEL : OL; });
M.box = function (w, h, d, r) { /* kasse med runde lodrette hjørner, midt i origo */
  const s = new T.Shape(), x = w / 2, z = d / 2; r = r || 0.1;
  s.moveTo(-x + r, -z); s.lineTo(x - r, -z); s.quadraticCurveTo(x, -z, x, -z + r); s.lineTo(x, z - r); s.quadraticCurveTo(x, z, x - r, z);
  s.lineTo(-x + r, z); s.quadraticCurveTo(-x, z, -x, z - r); s.lineTo(-x, -z + r); s.quadraticCurveTo(-x, -z, -x + r, -z);
  const g = new T.ExtrudeGeometry(s, { depth: h, bevelEnabled: false, curveSegments: 5 });
  g.rotateX(-Math.PI / 2); g.translate(0, -h / 2, 0); return g;
};

/* ---------- veje: knæklinjer med runde hjørner ---------- */
M.round = function (pts, r) {
  const out = [pts[0].clone()];
  for (let i = 1; i < pts.length - 1; i++) {
    const p = pts[i], a = pts[i - 1].clone().sub(p), b = pts[i + 1].clone().sub(p), k = Math.min(r || 0.35, a.length() / 2, b.length() / 2);
    if (a.angleTo(b) > 3.1) { out.push(p.clone()); continue; }
    a.setLength(k).add(p); b.setLength(k).add(p);
    for (let j = 0; j <= 5; j++) { const t = j / 5; out.push(a.clone().multiplyScalar((1 - t) * (1 - t)).addScaledVector(p, 2 * t * (1 - t)).addScaledVector(b, t * t)); }
  }
  out.push(pts[pts.length - 1].clone()); return out;
};
class Path extends T.Curve {
  constructor(p) { super(); this.p = p; this.s = [0]; for (let i = 1; i < p.length; i++) this.s.push(this.s[i - 1] + p[i].distanceTo(p[i - 1])); this.len = this.s[p.length - 1]; }
  at(d, o) { let i = 1; const s = this.s; while (i < s.length - 1 && s[i] < d) i++; const L = s[i] - s[i - 1]; return (o || V()).lerpVectors(this.p[i - 1], this.p[i], L ? (d - s[i - 1]) / L : 0); }
  getPoint(t, o) { return this.at(t * this.len, o); }
  getPointAt(t, o) { return this.at(t * this.len, o); }
  getTangentAt(t, o) { const e = 0.002; return (o || V()).copy(this.getPoint(Math.min(1, t + e))).sub(this.getPoint(Math.max(0, t - e))).normalize(); }
}
M.Path = Path;
M.tubeGeo = (pts, r) => { const c = new Path(M.round(pts)); return new T.TubeGeometry(c, Math.max(2, Math.ceil(c.len * 5)), r || 0.085, 8); };
M.wire = function (pts, color, r) {
  const m = M.mesh(M.tubeGeo(pts, r), color, { smooth: true });
  m.userData.set = p => { const g = M.tubeGeo(p, r); m.geometry.dispose(); m.geometry = g; m.children[0].geometry = g; };
  return m;
};

/* ---------- komponenter (akse langs x, strøm mod +x) ---------- */
function carrier(len, body) {
  const g = new T.Group(), st = new T.Group(); g.add(st, body);
  st.add(M.mesh(M.box(len, 0.12, 0.95, 0.14), 0xf7f3e8, { at: [0, -0.24, 0], edge: true, recv: true }));
  const lead = new T.CylinderGeometry(0.07, 0.07, len, 10); lead.rotateZ(Math.PI / 2);
  st.add(M.mesh(lead, 0xaeb8c2, { smooth: true }));
  [-1, 1].forEach(s => st.add(M.mesh(new T.CylinderGeometry(0.13, 0.13, 0.34, 12), 0xd8a530, { at: [s * (len / 2 - 0.14), -0.02, 0] })));
  g.userData.ends = function (p, q) {
    const x = q.clone().sub(p), L = x.length(); x.normalize();
    const z = x.clone().cross(V(0, 1, 0)).normalize(), y = z.clone().cross(x);
    g.position.copy(p).add(q).multiplyScalar(0.5); g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(x, y, z)); st.scale.x = L / len;
  };
  return g;
}
M.resistor = function (len, bands) {
  const b = new T.Group(), prof = [[0, -0.72], [0.2, -0.72], [0.3, -0.64], [0.32, -0.5], [0.24, -0.36], [0.24, 0.36], [0.32, 0.5], [0.3, 0.64], [0.2, 0.72], [0, 0.72]];
  const g = new T.LatheGeometry(prof.map(p => new T.Vector2(p[0], p[1])), 20); g.rotateZ(-Math.PI / 2); b.add(M.mesh(g, 0xeac58c));
  bands.forEach((c, i) => {
    const x = [-0.5, -0.2, 0.05, 0.5][i], r = Math.abs(x) > 0.4 ? 0.33 : 0.255, k = new T.CylinderGeometry(r, r, 0.13, 20, 1, true); k.rotateZ(Math.PI / 2);
    b.add(M.mesh(k, c, { at: [x, 0, 0], line: false }));
  });
  return carrier(len, b);
};
M.coil = function (len) {
  const b = new T.Group(), n = 7, L = 1.45, P = [];
  for (let i = 0; i <= n * 18; i++) { const t = i / (n * 18), a = t * n * 2 * Math.PI; P.push(V(-L / 2 + t * L, Math.cos(a) * 0.38, Math.sin(a) * 0.38)); }
  const k = new T.CylinderGeometry(0.27, 0.27, L + 0.12, 18); k.rotateZ(Math.PI / 2); b.add(M.mesh(k, 0x59636f));
  b.add(M.mesh(new T.TubeGeometry(new Path(P), n * 18, 0.066, 7), 0xe07b39, { smooth: true }));
  return carrier(len, b);
};
M.cap = function (len, color) { /* to plader; .q(f) viser ladningen, f = -1..1 */
  const b = new T.Group(), pl = M.box(0.12, 1.25, 1.2, 0.03), P = [], sp = new T.SphereGeometry(0.105, 10, 8);
  [-1, 1].forEach(s => b.add(M.mesh(pl, color || 0xb9c4cf, { at: [s * 0.27, 0.38, 0], edge: true })));
  b.add(M.mesh(M.box(0.3, 1.05, 1.0, 0.03), 0xd9f0ff, { at: [0, 0.38, 0], line: false }));
  [-1, 1].forEach(s => { const L = []; for (let i = 0; i < 16; i++) { const m = M.mesh(sp, 0xffd21f, { at: [s * 0.4, -0.02 + Math.floor(i / 4) * 0.27, -0.42 + (i % 4) * 0.28], smooth: true, shadow: false }); m.visible = false; b.add(m); L.push(m); } P.push(L); });
  const c = carrier(len, b); let gl = 0;
  c.userData.q = f => { const n = Math.min(16, Math.round(Math.abs(f) * 16)) * Math.sign(f); if (n === gl) return; gl = n; P.forEach((L, i) => L.forEach((m, j) => { m.visible = j < Math.abs(n); m.material = mat((n > 0) === (i === 0) ? 0xffd21f : 0x2b5fb8); })); };
  return c;
};
M.batt = function (len, color) { /* batteri, minus ved -x og plus ved +x */
  const b = new T.Group(), cyl = (r, l, x, c) => { const g = new T.CylinderGeometry(r, r, l, 22); g.rotateZ(Math.PI / 2); b.add(M.mesh(g, c, { at: [x, 0.22, 0] })); };
  cyl(0.46, 1.0, -0.22, color); cyl(0.46, 0.44, 0.5, 0xffd21f); cyl(0.17, 0.16, 0.8, 0xaeb8c2);
  const st = (x, w, d) => b.add(M.mesh(new T.BoxGeometry(w, 0.05, d), x > 0 ? INK : 0xffffff, { at: [x, 0.69, 0], line: false, shadow: false }));
  st(0.5, 0.32, 0.09); st(0.5, 0.09, 0.32); st(-0.45, 0.09, 0.32); return carrier(len, b);
};
function tex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const t = new T.CanvasTexture(c); t.anisotropy = 8;
  const d = a => { const g = c.getContext('2d'); g.clearRect(0, 0, w, h); draw(g, a); t.needsUpdate = true; };
  return { t: t, d: d };
}
M.source = function (color, dir) { /* strømforsyning med display på låget; dir +1 = pil bagud (op i diagrammet) */
  const g = new T.Group();
  g.add(M.mesh(M.box(1.9, 0.95, 2.0, 0.22), color, { at: [0, 0.48, 0], edge: true }));
  g.add(M.mesh(M.box(2.05, 0.12, 2.15, 0.25), 0x33445c, { at: [0, 0.06, 0], edge: true }));
  [-1, 1].forEach(s => { const c = new T.CylinderGeometry(0.17, 0.17, 0.3, 14); c.rotateX(Math.PI / 2); g.add(M.mesh(c, 0xd8a530, { at: [0, 0.3, s * 1.1] })); });
  const D = tex(256, 256, (x, s) => {
    x.fillStyle = '#14233b'; x.beginPath(); x.moveTo(24, 10); x.arcTo(246, 10, 246, 100, 16); x.arcTo(246, 104, 10, 104, 16); x.arcTo(10, 104, 10, 10, 16); x.arcTo(10, 10, 246, 10, 16); x.fill();
    x.fillStyle = '#ffd21f'; x.font = '700 62px Barlow,Arial,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(s, 128, 60);
    if (!dir) return;
    x.save(); x.translate(128, 182); if (dir < 0) x.rotate(Math.PI); x.fillStyle = '#14233b'; x.beginPath();
    x.moveTo(0, -62); x.lineTo(46, -8); x.lineTo(17, -8); x.lineTo(17, 60); x.lineTo(-17, 60); x.lineTo(-17, -8); x.lineTo(-46, -8); x.fill(); x.restore();
  });
  const p = new T.Mesh(new T.PlaneGeometry(1.6, 1.6), new T.MeshBasicMaterial({ map: D.t, transparent: true }));
  p.rotation.x = -Math.PI / 2; p.position.y = 0.965; g.add(p); g.userData.show = D.d;
  return g;
};
M.ac = function (len, color, navn) { /* vekselspændingskilde, minus ved -x og plus ved +x; teksten står rigtigt, når +x peger væk fra kameraet; navn 'v' = vandret, +x mod højre */
  const b = new T.Group(); b.add(M.mesh(new T.CylinderGeometry(0.88, 0.88, 0.6, 30), color, { at: [0, 0.12, 0], edge: true }));
  const D = tex(256, 256, x => {
    x.strokeStyle = x.fillStyle = '#14233b'; x.lineWidth = 13; x.lineCap = 'round'; x.beginPath(); for (let i = 0; i <= 40; i++) x.lineTo(68 + i * 3, 128 - 30 * Math.sin(i / 40 * 2 * Math.PI)); x.stroke();
    x.lineWidth = 10; x.beginPath(); x.moveTo(128, 26); x.lineTo(128, 62); x.moveTo(110, 44); x.lineTo(146, 44); x.moveTo(110, 212); x.lineTo(146, 212); x.stroke();
  });
  if (navn === 'v') { const d = tex(256, 256, x => { x.strokeStyle = '#14233b'; x.lineWidth = 13; x.lineCap = 'round'; x.beginPath(); for (let i = 0; i <= 40; i++) x.lineTo(78 + i * 2.5, 128 - 28 * Math.sin(i / 40 * 2 * Math.PI)); x.stroke(); x.lineWidth = 10; x.beginPath(); x.moveTo(196, 128); x.lineTo(232, 128); x.moveTo(214, 110); x.lineTo(214, 146); x.moveTo(42, 110); x.lineTo(42, 146); x.stroke(); }); D.t = d.t; D.d = d.d; }
  D.d(); const p = new T.Mesh(new T.PlaneGeometry(1.7, 1.7), new T.MeshBasicMaterial({ map: D.t, transparent: true })); p.rotation.order = 'YXZ'; p.rotation.set(-Math.PI / 2, navn === 'v' ? 0 : -Math.PI / 2, 0); p.position.y = 0.43; b.add(p);
  return carrier(len, b);
};
M.ring = function (color, rx, rz) { /* maskestrøm: pil hele vejen rundt, mod uret set oppefra */
  const g = new T.Group(), P = [], a0 = -0.35 * Math.PI, a1 = 1.4 * Math.PI, at = a => V(Math.cos(a) * rx, 0, -Math.sin(a) * rz);
  for (let i = 0; i <= 40; i++) P.push(at(a0 + (a1 - a0) * i / 40)); g.add(M.mesh(new T.TubeGeometry(new Path(P), 60, 0.1, 8), color, { smooth: true }));
  const e = at(a1), d = at(a1 + 0.02).sub(e), c = new T.ConeGeometry(0.3, 0.62, 16); c.rotateZ(-Math.PI / 2); const m = M.mesh(c, color); m.position.copy(e).addScaledVector(d.normalize(), 0.2); m.rotation.y = Math.atan2(-d.z, d.x); g.add(m); return g;
};
M.viser = function (color, w) { /* viser: pil fra (x,z) med længde og vinkel mod uret */
  const g = new T.Group(), sk = M.mesh(new T.BoxGeometry(1, 0.14, w || 0.2), color, {}), s = new T.Shape(); s.moveTo(-0.62, -0.32); s.lineTo(0, 0); s.lineTo(-0.62, 0.32);
  const h = new T.ExtrudeGeometry(s, { depth: 0.16, bevelEnabled: false }); h.rotateX(-Math.PI / 2); const hm = M.mesh(h, color); g.add(sk, hm);
  g.userData.set = (x, y, z, len, a) => { g.position.set(x, y, z); g.rotation.y = a; const l = Math.max(0.05, len), k = Math.min(1, l / 0.9); hm.scale.setScalar(k); hm.position.set(l, -0.08 * k, 0); const q = Math.max(0.02, l - 0.6 * k); sk.scale.x = q; sk.position.x = q / 2; g.visible = len > 0.02; };
  return g;
};
M.baand = function (color, n, w) { /* flad kurve, der opdateres hvert billede: set(i => [x, z]) */
  const g = new T.Group(), lag = [[w + 0.07, INK, 0], [w, color, 0.012]].map(q => { const ge = new T.BufferGeometry(), p = new Float32Array(n * 6), ix = []; ge.setAttribute('position', new T.BufferAttribute(p, 3)); for (let i = 0; i < n - 1; i++) { const a = i * 2; ix.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } ge.setIndex(ix); const m = new T.Mesh(ge, new T.MeshBasicMaterial({ color: q[1], side: T.DoubleSide })); m.frustumCulled = false; m.position.y = q[2]; g.add(m); return [p, ge, q[0] / 2]; });
  g.userData.set = f => { const P = []; for (let i = 0; i < n; i++) P.push(f(i)); lag.forEach(l => { for (let i = 0; i < n; i++) { const a = P[Math.max(0, i - 1)], b = P[Math.min(n - 1, i + 1)], dx = b[0] - a[0], dz = b[1] - a[1], q = Math.hypot(dx, dz) || 1, nx = -dz / q * l[2], nz = dx / q * l[2]; l[0].set([P[i][0] + nx, 0, P[i][1] + nz, P[i][0] - nx, 0, P[i][1] - nz], i * 6); } l[1].attributes.position.needsUpdate = true; }); };
  return g;
};
M.arrow = function (color, len) {
  const s = new T.Shape(), L = len || 1.1;
  [[-L / 2, -0.13], [L / 2 - 0.42, -0.13], [L / 2 - 0.42, -0.34], [L / 2, 0], [L / 2 - 0.42, 0.34], [L / 2 - 0.42, 0.13], [-L / 2, 0.13]].forEach((p, i) => i ? s.lineTo(p[0], p[1]) : s.moveTo(p[0], p[1]));
  const g = new T.ExtrudeGeometry(s, { depth: 0.12, bevelEnabled: false }); g.rotateX(-Math.PI / 2);
  const m = M.mesh(g, color); m.userData.color = c => { m.material = mat(c); }; return m;
};

/* ---------- ladninger: samme tæthed overalt, farten følger strømmen ---------- */
M.Flow = function (parent, color, r, max) {
  const geo = new T.SphereGeometry(r || 0.15, 14, 10), n = max || 420, A = new T.InstancedMesh(geo, mat(color), n), B = new T.InstancedMesh(geo, OL, n);
  B.instanceMatrix = A.instanceMatrix; A.frustumCulled = B.frustumCulled = false; parent.add(A, B);
  const gap = 0.62, m4 = new T.Matrix4(), p = V(); this.segs = []; this.mesh = A;
  this.color = c => { A.material = mat(c); };
  this.step = function (dt) {
    let k = 0;
    this.segs.forEach(s => {
      if (s.hide) return;
      const L = s.path.len, N = Math.max(1, Math.round(L / gap)), g = L / N;
      s.o = (((s.o || 0) + dt * s.v) % g + g) % g;
      for (let i = 0; i < N && k < n; i++) { s.path.at(s.o + i * g, p); m4.setPosition(p); A.setMatrixAt(k++, m4); }
    });
    A.count = B.count = k; A.instanceMatrix.needsUpdate = true;
  };
};

/* ---------- etiketter ---------- */
const labs = {}, host = $('labels');
M.label = function (id, pos, stem, side, pick) { /* side -1/+1: etiketten står til venstre/højre for punktet uden stilk */
  const e = document.createElement('div'); e.className = 'lb'; e.style.setProperty('--stem', (stem || 14) + 'px'); host.appendChild(e);
  e.addEventListener('click', () => M.onPick && M.onPick(pick || id)); e.style.display = 'none';
  return labs[id] = { e: e, pos: pos, side: side || 0, stem: side ? 0 : stem || 14, on: false, set(h, cls) { if (h !== this.h) { e.innerHTML = this.h = h; } e.className = 'lb ' + (this.side ? 'side ' : '') + (cls || ''); this.on = true; }, off() { this.on = false; } };
};
M.labs = labs;
const pv = V();
function placeLabels() {
  const w = stage.clientWidth, h = stage.clientHeight;
  for (const k in labs) {
    const l = labs[k], show = l.on; if (l.vis !== show) { l.e.style.display = show ? '' : 'none'; l.vis = show; } if (!show) continue;
    pv.copy(l.pos()).project(cam);
    l.e.style.transform = 'translate(' + ((pv.x + 1) / 2 * w).toFixed(1) + 'px,' + ((1 - pv.y) / 2 * h - l.stem).toFixed(1) + 'px) translate(' + (l.side ? (l.side < 0 ? '-100%' : l.side > 1 ? '-50%' : '0') + ',-50%)' : '-50%,-100%)');
  }
}

/* ---------- kamera ---------- */
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const cur = { th: 0, ph: 0.8, d: 30, x: 0, y: 0, z: 0 }, goal = Object.assign({}, cur); let home = goal, first = true;
M.view = function (v) { home = v; Object.assign(goal, v); if (first || still) { Object.assign(cur, goal); first = false; } };
M.home = () => Object.assign(goal, home);
M.zoom = f => { goal.d = Math.max(8, Math.min(70, goal.d * f)); };
const ptr = new Map(); let moved = 0, pinch = 0;
canvas.addEventListener('pointerdown', e => { canvas.setPointerCapture(e.pointerId); ptr.set(e.pointerId, [e.clientX, e.clientY]); if (ptr.size === 1) moved = 0; pinch = 0; });
canvas.addEventListener('pointermove', e => {
  const p = ptr.get(e.pointerId); if (!p) return;
  const dx = e.clientX - p[0], dy = e.clientY - p[1]; p[0] = e.clientX; p[1] = e.clientY; moved += Math.abs(dx) + Math.abs(dy);
  const pan = () => { const s = cur.d / 1100 / Math.min(1, ptr.size === 2 ? 2 : 1), c = Math.cos(goal.th), q = Math.sin(goal.th); goal.x -= (dx * c + dy * q) * s; goal.z -= (-dx * q + dy * c) * s; };
  if (ptr.size === 2) { const a = [...ptr.values()], D = Math.hypot(a[0][0] - a[1][0], a[0][1] - a[1][1]); if (pinch) M.zoom(pinch / D); pinch = D; pan(); }
  else if (e.shiftKey || e.buttons === 2) pan();
  else { goal.th -= dx * 0.006; goal.ph = Math.max(0.12, Math.min(1.45, goal.ph - dy * 0.006)); }
});
const ray = new T.Raycaster(); M.picks = [];
function up(e) {
  if (!ptr.delete(e.pointerId)) return; pinch = 0;
  if (e.type === 'pointerup' && moved < 6 && M.onPick) {
    const r = canvas.getBoundingClientRect(); ray.setFromCamera(new T.Vector2((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2), cam);
    const h = ray.intersectObjects(M.picks.filter(o => { for (let q = o; q; q = q.parent) if (!q.visible) return false; return true; }), true)[0]; let o = h && h.object;
    while (o && !o.userData.pick) o = o.parent;
    M.onPick(o ? o.userData.pick : null);
  }
}
canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up); canvas.addEventListener('contextmenu', e => e.preventDefault());
canvas.addEventListener('wheel', e => { e.preventDefault(); M.zoom(Math.exp(e.deltaY * 0.001)); }, { passive: false });

/* ---------- løkke ---------- */
function size() { const w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return; ren.setSize(w, h, false); res.set(w, h); cam.aspect = w / h; cam.updateProjectionMatrix(); }
const stageRO = new ResizeObserver(size); stageRO.observe(stage); size();
M.paused = still; let last = 0;
function frame(t) {
  requestAnimationFrame(frame);
  const dt = Math.min(0.05, (t - last) / 1000 || 0); last = t;
  const k = still ? 1 : 1 - Math.exp(-dt * 5); for (const q in cur) cur[q] += (goal[q] - cur[q]) * k;
  const d = cur.d * Math.max(1, 1.45 / cam.aspect), s = Math.sin(cur.ph);
  cam.position.set(cur.x + d * s * Math.sin(cur.th), cur.y + d * Math.cos(cur.ph), cur.z + d * s * Math.cos(cur.th)); cam.lookAt(cur.x, cur.y, cur.z); cam.updateMatrixWorld();
  M.tick && M.tick(dt, M.paused ? 0 : dt);
  ren.render(scene, cam); placeLabels();
}
M.start = () => requestAnimationFrame(frame);

/* ---------- tal og brøker ---------- */
M.fmt = (v, d) => { let s = Math.abs(v).toFixed(d == null ? 1 : d).replace('.', ','); s = s.replace(/,0+$/, ''); return (v < 0 && +s.replace(',', '.') ? '−' : '') + s; };
M.fr = (a, b) => '<span class="fr"><span>' + a + '</span><span>' + b + '</span></span>';
})();
