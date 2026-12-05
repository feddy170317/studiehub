// Vilde Væddeløb – 3D-bræt (Three.js). Ingen spilregler her; kun visning + animation.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import * as SkeletonUtils from 'three/addons/utils/SkeletonUtils.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const N_TILES = 32;            // felt 0 (start) .. 31 (mål)
const STRAIGHT = 7.2, RAD = 3.0;
const PERIM = 2 * STRAIGHT + 2 * Math.PI * RAD;
const STEP = PERIM / N_TILES;
const TILE_W = 1.5;            // bredde på tværs af banen
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const ease = (t) => t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

// punkt + retning på midterlinjen ved buelængde s (start nederst til venstre, kører mod +x)
function pathAt(s) {
  s = ((s % PERIM) + PERIM) % PERIM;
  const h = STRAIGHT / 2;
  if (s < STRAIGHT) return { x: -h + s, z: RAD, dx: 1, dz: 0 };
  s -= STRAIGHT;
  const arc = Math.PI * RAD;
  if (s < arc) { const a = Math.PI / 2 - s / RAD; return { x: h + RAD * Math.cos(a), z: RAD * Math.sin(a), dx: Math.sin(a), dz: -Math.cos(a) }; }
  s -= arc;
  if (s < STRAIGHT) return { x: h - s, z: -RAD, dx: -1, dz: 0 };
  s -= STRAIGHT;
  const a = -Math.PI / 2 - s / RAD;
  return { x: -h + RAD * Math.cos(a), z: RAD * Math.sin(a), dx: Math.sin(a), dz: -Math.cos(a) };
}
const tileS = (i) => (i + 0.5) * STEP + 0.6;
export function tileFrame(i) { return pathAt(tileS(i)); }

export class Board3D {
  constructor(canvas, labelLayer, fields, animalsMeta) {
    this.canvas = canvas; this.labels = labelLayer; this.fields = fields; this.meta = animalsMeta;
    this.models = {}; this.figs = []; this.lastInteract = 0; this.focus = null; this.clock = new THREE.Clock();
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#2a1d14');
    this.scene.fog = new THREE.Fog('#2a1d14', 30, 60);
    this.camera = new THREE.PerspectiveCamera(42, 1, 0.1, 200);
    this.root = new THREE.Group(); this.scene.add(this.root);
    this.controls = new OrbitControls(this.camera, canvas);
    Object.assign(this.controls, { enableDamping: true, dampingFactor: 0.08, maxPolarAngle: 1.25, minDistance: 5, maxDistance: 32, enablePan: false });
    this.controls.addEventListener('start', () => (this.lastInteract = performance.now()));
    this._lights(); this._table(); this._board(); this._dice();
    this.web = this._webMesh(); this.web.visible = false; this.root.add(this.web);
    window.addEventListener('resize', () => this.resize());
    this.resize(true);
    this.renderer.setAnimationLoop(() => this._tick());
  }

  // ---------- opsætning ----------
  _lights() {
    this.scene.add(new THREE.HemisphereLight('#fff6e0', '#4a3520', 1.6));
    const d = new THREE.DirectionalLight('#ffffff', 2.2); d.position.set(6, 14, 8); this.scene.add(d);
    const p = new THREE.PointLight('#ffcf8a', 30, 30, 2); p.position.set(0, 9, 0); this.scene.add(p);
  }
  _table() {
    const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d');
    g.fillStyle = '#7a4a2a'; g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 90; i++) { g.strokeStyle = `rgba(${40 + Math.random() * 30},${20 + Math.random() * 15},5,${0.15 + Math.random() * 0.25})`; g.lineWidth = 1 + Math.random() * 3; g.beginPath(); const y = Math.random() * 512; g.moveTo(0, y); for (let x = 0; x <= 512; x += 32) g.lineTo(x, y + Math.sin(x / 60 + i) * 6); g.stroke(); }
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(6, 6); t.colorSpace = THREE.SRGBColorSpace;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(90, 90), new THREE.MeshStandardMaterial({ map: t, roughness: 0.8 }));
    m.rotation.x = -Math.PI / 2; m.position.y = -0.36; this.scene.add(m);
  }
  _board() {
    const W = STRAIGHT + 2 * RAD + 3.6, D = 2 * RAD + 3.6;
    const slab = new THREE.Mesh(new THREE.BoxGeometry(W, 0.35, D), new THREE.MeshStandardMaterial({ color: '#2f5d34', roughness: 0.9 }));
    slab.position.y = -0.18; this.root.add(slab);
    // top-tekstur tegnet i 2D
    const PX = 96, cw = Math.round(W * PX), ch = Math.round(D * PX);
    const c = document.createElement('canvas'); c.width = cw; c.height = ch; const g = c.getContext('2d');
    const toC = (x, z) => [(x + W / 2) * PX, (z + D / 2) * PX];
    const grd = g.createRadialGradient(cw / 2, ch / 2, 50, cw / 2, ch / 2, cw / 1.6); grd.addColorStop(0, '#6fbf5a'); grd.addColorStop(1, '#3d8a3a');
    g.fillStyle = grd; g.fillRect(0, 0, cw, ch);
    for (let i = 0; i < 3000; i++) { g.fillStyle = `rgba(20,60,10,${Math.random() * 0.12})`; g.fillRect(Math.random() * cw, Math.random() * ch, 2, 5); }
    // grusbane under felterne
    g.lineCap = 'round'; g.lineJoin = 'round';
    const track = (w, col) => { g.strokeStyle = col; g.lineWidth = w * PX; g.beginPath(); for (let s = 0; s <= PERIM + 0.01; s += 0.1) { const p = pathAt(s); const [x, y] = toC(p.x, p.z); s === 0 ? g.moveTo(x, y) : g.lineTo(x, y); } g.closePath(); g.stroke(); };
    track(TILE_W + 0.5, '#8a6a43'); track(TILE_W + 0.25, '#c9a46a');
    const FC = { coin: '#ffd24a', wind: '#7fd3ff', mud: '#8a5a2b', ice: '#dff4ff' };
    for (let i = 0; i < N_TILES; i++) {
      const p = tileFrame(i); const [x, y] = toC(p.x, p.z); const ang = Math.atan2(p.dz, p.dx);
      g.save(); g.translate(x, y); g.rotate(ang);
      const tw = STEP * 0.9 * PX, th = TILE_W * PX;
      const f = this.fields[i];
      let fill = i % 2 ? '#f3e6c8' : '#eadab5';
      if (f) fill = FC[f];
      if (i === 0 || i === N_TILES - 1) fill = '#ffffff';
      rr(g, -tw / 2, -th / 2, tw, th, 12); g.fillStyle = fill; g.fill(); g.lineWidth = 4; g.strokeStyle = 'rgba(60,40,20,.55)'; g.stroke();
      if (i === 0 || i === N_TILES - 1) { // ternet
        const n = 6, q = th / n; for (let a = 0; a < n; a++) for (let b = 0; b < 3; b++) if ((a + b) % 2) { g.fillStyle = '#222'; g.fillRect(-tw / 2 + b * tw / 3, -th / 2 + a * q, tw / 3, q); }
      }
      g.rotate(-ang);
      if (f) drawIcon(g, f, 0, 0, PX * 0.42);
      // nummer
      if (i > 0 && i < N_TILES - 1) {
        const o = { x: -p.dz, z: p.dx }; // ud mod ydersiden
        g.font = `700 ${PX * 0.3}px Fredoka, Arial`; g.fillStyle = 'rgba(255,255,255,.85)'; g.textAlign = 'center'; g.textBaseline = 'middle';
        g.fillText(String(i), -o.x * PX * 1.08, -o.z * PX * 1.08);
      }
      g.restore();
    }
    // tekster
    const lbl = (txt, i, off) => { const p = tileFrame(i); const [x, y] = toC(p.x, p.z + off); g.font = `800 ${PX * 0.36}px Fredoka, Arial`; g.fillStyle = '#fff'; g.strokeStyle = 'rgba(0,0,0,.5)'; g.lineWidth = 6; g.textAlign = 'center'; g.strokeText(txt, x, y); g.fillText(txt, x, y); };
    { const a = tileFrame(0), b = tileFrame(N_TILES - 1); const [x, y] = toC((a.x + b.x) / 2, a.z + 1.3); g.font = `800 ${PX * 0.36}px Fredoka, Arial`; g.fillStyle = '#fff'; g.strokeStyle = 'rgba(0,0,0,.5)'; g.lineWidth = 6; g.textAlign = 'center'; g.strokeText('MÅL  ·  START', x, y); g.fillText('MÅL  ·  START', x, y); }
    g.save(); g.translate(cw / 2, ch / 2);
    g.font = `800 ${PX * 0.95}px Fredoka, Arial`; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.lineWidth = 14; g.strokeStyle = '#1f4d22'; g.strokeText('VILDE VÆDDELØB', 0, -PX * 0.35); g.fillStyle = '#ffe28a'; g.fillText('VILDE VÆDDELØB', 0, -PX * 0.35);
    g.font = `600 ${PX * 0.32}px Fredoka, Arial`; g.fillStyle = 'rgba(255,255,255,.8)'; g.fillText('først i mål · saml mønter', 0, PX * 0.45);
    g.restore();
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    const top = new THREE.Mesh(new THREE.PlaneGeometry(W, D), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85 }));
    top.rotation.x = -Math.PI / 2; top.position.y = 0.001; this.root.add(top);
    // dekoration: mønter, træer, målflag
    this.coins = [];
    const coinGeo = new THREE.CylinderGeometry(0.17, 0.17, 0.05, 20), coinMat = new THREE.MeshStandardMaterial({ color: '#ffcc33', metalness: 0.8, roughness: 0.3, emissive: '#553300' });
    for (let i = 0; i < N_TILES; i++) if (this.fields[i] === 'coin') {
      const p = tileFrame(i), m = new THREE.Mesh(coinGeo, coinMat); m.rotation.x = Math.PI / 2; m.position.set(p.x - p.dz * 0.55, 0.45, p.z + p.dx * 0.55); m.userData.base = m.position.y; this.root.add(m); this.coins.push(m);
    }
    const trunk = new THREE.MeshStandardMaterial({ color: '#6b4226' }), leaf = new THREE.MeshStandardMaterial({ color: '#2e7d32', flatShading: true }), leaf2 = new THREE.MeshStandardMaterial({ color: '#4caf50', flatShading: true });
    const tree = (x, z, s) => { const t = new THREE.Group(); const a = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.09, 0.4, 6), trunk); a.position.y = 0.2; t.add(a); const b = new THREE.Mesh(new THREE.ConeGeometry(0.35, 0.8, 7), Math.random() < 0.5 ? leaf : leaf2); b.position.y = 0.75; t.add(b); const c2 = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.6, 7), leaf2); c2.position.y = 1.1; t.add(c2); t.scale.setScalar(s); t.position.set(x, 0, z); t.rotation.y = Math.random() * 6; this.root.add(t); };
    const hw = W / 2 - 0.5, hd = D / 2 - 0.45;
    [[-hw, -hd], [hw, -hd], [-hw, hd], [hw, hd], [-hw, 0], [hw, 0], [-hw + 0.7, -hd], [hw - 0.8, hd]].forEach(([x, z]) => tree(x, z, 0.8 + Math.random() * 0.4));
    [[-2.6, -1.3], [2.8, 1.2], [-1.2, 1.45], [1.4, -1.5]].forEach(([x, z]) => tree(x, z, 0.55));
    const fl = tileFrame(N_TILES - 1);
    for (const sgn of [-1, 1]) { const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.6, 8), new THREE.MeshStandardMaterial({ color: '#ddd' })); pole.position.set(fl.x + 0.5 * fl.dx - fl.dz * sgn * 0.95, 0.8, fl.z + 0.5 * fl.dz + fl.dx * sgn * 0.95); this.root.add(pole); }
    const bc = document.createElement('canvas'); bc.width = 256; bc.height = 48; const bg = bc.getContext('2d'); for (let a = 0; a < 16; a++) for (let b = 0; b < 3; b++) { bg.fillStyle = (a + b) % 2 ? '#111' : '#fff'; bg.fillRect(a * 16, b * 16, 16, 16); }
    const btex = new THREE.CanvasTexture(bc); btex.colorSpace = THREE.SRGBColorSpace;
    const banner = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 0.32), new THREE.MeshStandardMaterial({ map: btex, side: THREE.DoubleSide }));
    banner.position.set(fl.x + 0.5 * fl.dx, 1.45, fl.z + 0.5 * fl.dz); banner.rotation.y = Math.atan2(fl.dx, fl.dz); this.root.add(banner);
  }
  _dice() {
    const faces = [3, 4, 1, 6, 2, 5]; // +x -x +y -y +z -z
    const mats = faces.map((v) => new THREE.MeshStandardMaterial({ map: dieTex(v), roughness: 0.4 }));
    this.dice = [0, 1].map(() => { const m = new THREE.Mesh(new RoundedBox(0.55), mats); m.visible = false; this.root.add(m); return m; });
  }
  _webMesh() {
    const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
    g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 3; g.translate(128, 128);
    for (let a = 0; a < 8; a++) { g.beginPath(); g.moveTo(0, 0); g.lineTo(120 * Math.cos(a * Math.PI / 4), 120 * Math.sin(a * Math.PI / 4)); g.stroke(); }
    for (let r = 20; r < 125; r += 22) { g.beginPath(); for (let a = 0; a <= 8; a++) { const x = r * Math.cos(a * Math.PI / 4), y = r * Math.sin(a * Math.PI / 4); a ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }
    const t = new THREE.CanvasTexture(c);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.4), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false }));
    m.rotation.x = -Math.PI / 2; m.position.y = 0.03; return m;
  }

  // ---------- modeller ----------
  async loadModels(ids, onProgress) {
    const loader = new GLTFLoader();
    let done = 0;
    await Promise.all(ids.map((id) => new Promise((res) => {
      loader.load(`assets/models/${id}.glb`, (g) => {
        const box = skinBox(g.scene), size = box.getSize(new THREE.Vector3());
        const s = 0.9 / Math.max(size.x, size.z, size.y * 0.85);
        this.models[id] = { scene: g.scene, clips: g.animations, scale: s, minY: box.min.y, height: size.y * s };
        onProgress && onProgress(++done / ids.length); res();
      }, undefined, (e) => { console.warn('model', id, e); onProgress && onProgress(++done / ids.length); res(); });
    })));
  }
  portraits(ids, size = 160) {
    const r = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
    r.setSize(size, size); r.outputColorSpace = THREE.SRGBColorSpace;
    const sc = new THREE.Scene(); sc.add(new THREE.HemisphereLight('#fff', '#886', 2.2)); const dl = new THREE.DirectionalLight('#fff', 2); dl.position.set(2, 3, 4); sc.add(dl);
    const cam = new THREE.PerspectiveCamera(30, 1, 0.01, 50);
    const out = {};
    for (const id of ids) {
      const M = this.models[id]; if (!M) continue;
      const o = SkeletonUtils.clone(M.scene); o.scale.setScalar(M.scale); o.rotation.y = 0.65;
      const mixer = new THREE.AnimationMixer(o); const idle = M.clips.find((c) => c.name === 'idle'); if (idle) { mixer.clipAction(idle).play(); mixer.update(0.3); }
      sc.add(o);
      const b = skinBox(o), c = b.getCenter(new THREE.Vector3()), sz = b.getSize(new THREE.Vector3()).length();
      cam.position.set(c.x + sz * 0.15, c.y + sz * 0.35, c.z + sz * 1.45); cam.lookAt(c);
      r.render(sc, cam); out[id] = r.domElement.toDataURL('image/png');
      sc.remove(o);
    }
    r.dispose(); r.forceContextLoss && r.forceContextLoss();
    return out;
  }

  // ---------- figurer ----------
  setRacers(racers) { // [{a, color}]
    for (const f of this.figs) this.root.remove(f.group);
    this.figs = racers.map((rc, i) => {
      const M = this.models[rc.a];
      const group = new THREE.Group();
      const ring = new THREE.Mesh(new THREE.RingGeometry(0.2, 0.3, 28), new THREE.MeshBasicMaterial({ color: rc.color, side: THREE.DoubleSide }));
      ring.rotation.x = -Math.PI / 2; ring.position.y = 0.02; group.add(ring);
      const blob = new THREE.Mesh(new THREE.CircleGeometry(0.22, 20), new THREE.MeshBasicMaterial({ color: '#000', transparent: true, opacity: 0.28, depthWrite: false }));
      blob.rotation.x = -Math.PI / 2; blob.position.y = 0.015; group.add(blob);
      const body = new THREE.Group(); group.add(body);
      let mixer = null, actions = {};
      if (M) {
        const o = SkeletonUtils.clone(M.scene); o.scale.setScalar(M.scale); o.position.y = -M.minY * M.scale + (rc.a === 'wasp' ? 0.25 : 0);
        body.add(o); mixer = new THREE.AnimationMixer(o);
        for (const c of M.clips) actions[c.name] = mixer.clipAction(c);
        if (actions.idle) { actions.idle.play(); actions.idle.time = Math.random() * 2; }
      }
      this.root.add(group);
      const f = { i, a: rc.a, group, body, ring, mixer, actions, cur: 'idle', pos: 0, height: M ? M.height : 0.5 };
      return f;
    });
    this.layout(this.figs.map(() => 0), true);
  }
  play(f, name, once) {
    const a = f.actions[name] || f.actions.idle; if (!a) return 0;
    const prev = f.actions[f.cur];
    if (f.cur === name && !once) return a.getClip().duration;
    a.reset(); a.setLoop(once ? THREE.LoopOnce : THREE.LoopRepeat); a.clampWhenFinished = !!once; a.enabled = true; a.setEffectiveWeight(1);
    a.play(); if (prev && prev !== a) prev.crossFadeTo(a, 0.15, false);
    f.cur = name;
    return a.getClip().duration;
  }
  // pladser på et felt: flere figurer deler felt
  slot(tile, k, n) {
    const p = tileFrame(tile);
    const lanes = n <= 1 ? [0] : n === 2 ? [-0.3, 0.3] : [-0.45, 0, 0.45];
    const lane = lanes[k % lanes.length], row = Math.floor(k / lanes.length), rows = Math.ceil(n / lanes.length);
    const along = rows > 1 ? (row - (rows - 1) / 2) * 0.32 : 0;
    const o = { x: -p.dz, z: p.dx };
    return { x: p.x + o.x * lane + p.dx * along, z: p.z + o.z * lane + p.dz * along, rot: Math.atan2(p.dx, p.dz) };
  }
  layout(posArr, instant, skip) {
    const by = {};
    posArr.forEach((t, i) => { if (t === null) return; (by[t] = by[t] || []).push(i); });
    const tasks = [];
    for (const t in by) by[t].forEach((i, k) => {
      const f = this.figs[i]; if (!f || i === skip) return;
      f.pos = +t;
      const s = this.slot(+t, k, by[t].length);
      if (instant) { f.group.position.set(s.x, 0, s.z); f.group.rotation.y = s.rot; }
      else tasks.push(this._glide(f, s, 260));
    });
    return Promise.all(tasks);
  }
  _glide(f, s, ms) {
    const sx = f.group.position.x, sz = f.group.position.z;
    if (Math.hypot(sx - s.x, sz - s.z) < 0.01) return Promise.resolve();
    return this._anim(ms, (t) => { const e = ease(t); f.group.position.x = sx + (s.x - sx) * e; f.group.position.z = sz + (s.z - sz) * e; });
  }
  _anim(ms, fn) { return new Promise((res) => { const t0 = performance.now(); const step = () => { const t = Math.min(1, (performance.now() - t0) / ms); fn(t); if (t < 1) requestAnimationFrame(step); else res(); }; requestAnimationFrame(step); }); }

  // flyt figur i felt for felt; kind: main/bonus/push/mud/wind/slide/charge
  async moveFig(i, from, to, kind, allPos) {
    const f = this.figs[i]; if (!f) return;
    this.focus = i;
    const dir = Math.sign(to - from); if (!dir) return;
    const back = dir < 0;
    const slide = kind === 'slide' || kind === 'wind';
    const per = slide ? 120 : kind === 'charge' ? 150 : back ? 170 : 230;
    this.play(f, back ? 'hit' : slide ? 'idle' : 'run', back);
    for (let t = from; t !== to; t += dir) {
      const a = this.slot(t, 0, 1), b = this.slot(t + dir, 0, 1);
      const sx = f.group.position.x, sz = f.group.position.z;
      const rot0 = f.group.rotation.y, rot1 = b.rot;
      await this._anim(per, (u) => {
        const e = slide ? u : ease(u);
        f.group.position.x = sx + (b.x - sx) * e; f.group.position.z = sz + (b.z - sz) * e;
        f.body.position.y = slide || back ? 0 : Math.sin(u * Math.PI) * 0.22;
        f.group.rotation.y = lerpAng(rot0, rot1, Math.min(1, u * 2));
      });
    }
    f.body.position.y = 0;
    this.play(f, 'idle');
    await this.layout(allPos, false);
  }
  async anim(i, name) { const f = this.figs[i]; if (!f) return; const d = this.play(f, name, true); await wait(Math.min(1100, d * 1000)); this.play(f, 'idle'); }
  async finishFig(i, place) {
    const f = this.figs[i]; if (!f) return;
    this.play(f, 'jump', true); this.confetti(f.group.position, place === 1 ? 70 : 35);
    await wait(700); this.play(f, 'happy');
  }
  setWeb(pos) { this.web.visible = pos !== null && pos !== undefined; if (this.web.visible) { const p = tileFrame(pos); this.web.position.x = p.x; this.web.position.z = p.z; } }

  // ---------- terninger ----------
  async rollDice(values, nearFig) {
    const base = new THREE.Vector3(0, 0, 0);
    if (nearFig !== undefined && this.figs[nearFig]) { const g = this.figs[nearFig].group.position; base.set(g.x * 0.55, 0, g.z * 0.55); }
    const Q = { 1: [0, 0, 0], 6: [Math.PI, 0, 0], 2: [-Math.PI / 2, 0, 0], 5: [Math.PI / 2, 0, 0], 3: [0, 0, Math.PI / 2], 4: [0, 0, -Math.PI / 2] };
    const ps = values.slice(0, 2).map((v, k) => {
      const d = this.dice[k]; d.visible = true;
      const end = new THREE.Quaternion().setFromEuler(new THREE.Euler(...Q[v]));
      const yaw = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.random() * 6.28);
      end.premultiply(yaw);
      const spin = new THREE.Vector3(Math.random() * 3 + 2, Math.random() * 3, Math.random() * 3 + 2);
      const x0 = base.x - 1.2 + k * 0.8, z0 = base.z + 1.0, x1 = base.x - 0.35 + k * 0.75, z1 = base.z;
      return this._anim(900, (t) => {
        const e = 1 - Math.pow(1 - t, 3);
        d.position.set(x0 + (x1 - x0) * e, 0.28 + Math.abs(Math.sin(t * Math.PI * 2.2)) * 1.4 * (1 - t), z0 + (z1 - z0) * e);
        if (t < 0.75) d.rotation.set(spin.x * t * 6, spin.y * t * 6, spin.z * t * 6);
        else { const q0 = new THREE.Quaternion().setFromEuler(new THREE.Euler(spin.x * 4.5, spin.y * 4.5, spin.z * 4.5)); d.quaternion.copy(q0).slerp(end, (t - 0.75) / 0.25); }
      });
    });
    for (let k = values.length; k < 2; k++) this.dice[k].visible = false;
    await Promise.all(ps);
    const dp = this.dice[0].position.clone(); this.root.localToWorld(dp);
    return dp;
  }
  hideDice() { this.dice.forEach((d) => (d.visible = false)); }

  // ---------- svævende tekst ----------
  float(i, txt, cls, worldPos) {
    const el = document.createElement('div'); el.className = 'float ' + (cls || ''); el.textContent = txt; this.labels.appendChild(el);
    const item = { el, i, wp: worldPos ? worldPos.clone() : null, t0: performance.now(), dur: 2200 };
    (this.floats = this.floats || []).push(item);
  }
  confetti(pos, n) {
    const geo = new THREE.PlaneGeometry(0.08, 0.05);
    const cols = ['#ff595e', '#ffca3a', '#8ac926', '#1982c4', '#6a4c93'];
    for (let k = 0; k < n; k++) {
      const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: cols[k % 5], side: THREE.DoubleSide }));
      m.position.copy(pos); m.position.y = 0.6; this.root.add(m);
      const v = new THREE.Vector3((Math.random() - 0.5) * 3, 3 + Math.random() * 3, (Math.random() - 0.5) * 3);
      (this.parts = this.parts || []).push({ m, v, life: 1.6 + Math.random() });
    }
  }

  // ---------- kamera ----------
  resize(first) {
    const w = this.canvas.clientWidth || window.innerWidth, h = this.canvas.clientHeight || window.innerHeight;
    this.renderer.setSize(w, h, false); this.camera.aspect = w / h; this.camera.updateProjectionMatrix();
    const portrait = w / h < 0.9;
    this.root.rotation.y = portrait ? Math.PI / 2 : 0;
    if (first || this._portrait !== portrait) {
      this._portrait = portrait;
      const dist = portrait ? 21 / Math.min(1, (w / h) / 0.56) : 15.5 / Math.min(1, (w / h) / 1.6);
      this.camera.position.set(0, dist * 0.78, dist * 0.62);
      this.controls.target.set(0, 0, portrait ? 0.3 : 0.6); this.controls.update();
    }
  }
  _tick() {
    const dt = Math.min(0.05, this.clock.getDelta());
    for (const f of this.figs) f.mixer && f.mixer.update(dt);
    const now = performance.now();
    for (const c of this.coins) { c.rotation.z += dt * 2; c.position.y = c.userData.base + Math.sin(now / 400 + c.position.x) * 0.05; }
    if (this.parts) this.parts = this.parts.filter((p) => { p.life -= dt; p.v.y -= 9 * dt; p.m.position.addScaledVector(p.v, dt); p.m.rotation.x += dt * 8; p.m.rotation.y += dt * 5; if (p.life <= 0 || p.m.position.y < 0) { this.root.remove(p.m); return false; } return true; });
    // blødt fokus på aktiv figur, hvis brugeren ikke selv drejer
    if (this.focus !== null && this.figs[this.focus] && now - this.lastInteract > 5000) {
      const g = new THREE.Vector3(); this.figs[this.focus].group.getWorldPosition(g);
      const tgt = new THREE.Vector3(g.x * 0.35, 0, g.z * 0.35 + (this._portrait ? 0.3 : 0.6));
      const d = tgt.sub(this.controls.target).multiplyScalar(Math.min(1, dt * 1.5));
      this.controls.target.add(d); this.camera.position.add(d);
    }
    this.controls.update();
    this.renderer.render(this.scene, this.camera);
    // svævende labels
    if (this.floats && this.floats.length) {
      const w = this.canvas.clientWidth, h = this.canvas.clientHeight, v = new THREE.Vector3();
      this.floats = this.floats.filter((it) => {
        const t = (now - it.t0) / it.dur;
        if (t >= 1) { it.el.remove(); return false; }
        if (it.wp) v.copy(it.wp); else { const f = this.figs[it.i]; if (!f) { it.el.remove(); return false; } f.group.getWorldPosition(v); v.y += f.height + 0.35; }
        v.y += t * 0.6; v.project(this.camera);
        it.el.style.transform = `translate(${(v.x * 0.5 + 0.5) * w}px, ${(-v.y * 0.5 + 0.5) * h}px) translate(-50%,-100%)`;
        it.el.style.opacity = t < 0.1 ? t * 10 : t > 0.8 ? (1 - t) * 5 : 1;
        return true;
      });
    }
  }
}

// ---------- små hjælpere ----------
// bbox med skinning (Quaternius-net ligger i cm under et skaleret armatur)
function skinBox(root) {
  root.updateMatrixWorld(true);
  const box = new THREE.Box3(), v = new THREE.Vector3();
  root.traverse((o) => {
    if (!o.isMesh) return;
    const pos = o.geometry.attributes.position, step = Math.max(1, Math.floor(pos.count / 400));
    for (let i = 0; i < pos.count; i += step) {
      if (o.isSkinnedMesh) { o.getVertexPosition(i, v); } else v.fromBufferAttribute(pos, i);
      v.applyMatrix4(o.matrixWorld); box.expandByPoint(v);
    }
  });
  return box;
}
function lerpAng(a, b, t) { let d = b - a; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; return a + d * t; }
function rr(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
function drawIcon(g, f, x, y, s) {
  g.save(); g.translate(x, y);
  if (f === 'coin') { g.fillStyle = '#e0a800'; g.beginPath(); g.arc(0, 0, s * 0.55, 0, 7); g.fill(); g.fillStyle = '#ffe680'; g.beginPath(); g.arc(0, 0, s * 0.42, 0, 7); g.fill(); g.fillStyle = '#b07d00'; g.font = `800 ${s * 0.6}px Fredoka, Arial`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('1', 0, 2); }
  else if (f === 'wind') { g.strokeStyle = '#ffffff'; g.lineWidth = s * 0.16; g.lineCap = 'round'; for (const o of [-0.35, 0.15]) { g.beginPath(); g.moveTo((o - 0.15) * s, -0.35 * s); g.lineTo((o + 0.2) * s, 0); g.lineTo((o - 0.15) * s, 0.35 * s); g.stroke(); } }
  else if (f === 'mud') { g.fillStyle = '#5b3716'; for (const [a, b, r] of [[-0.2, 0, 0.35], [0.2, 0.1, 0.3], [0, -0.2, 0.25]]) { g.beginPath(); g.arc(a * s, b * s, r * s, 0, 7); g.fill(); } g.fillStyle = '#fff'; g.font = `800 ${s * 0.5}px Fredoka, Arial`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('−2', 0, 0); }
  else if (f === 'ice') { g.strokeStyle = '#5bb6e8'; g.lineWidth = s * 0.1; g.lineCap = 'round'; for (let a = 0; a < 3; a++) { g.save(); g.rotate(a * Math.PI / 3); g.beginPath(); g.moveTo(0, -0.5 * s); g.lineTo(0, 0.5 * s); g.moveTo(-0.15 * s, -0.35 * s); g.lineTo(0, -0.22 * s); g.lineTo(0.15 * s, -0.35 * s); g.moveTo(-0.15 * s, 0.35 * s); g.lineTo(0, 0.22 * s); g.lineTo(0.15 * s, 0.35 * s); g.stroke(); g.restore(); } }
  g.restore();
}
function dieTex(v) {
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
  g.fillStyle = '#fffaf0'; g.fillRect(0, 0, 128, 128);
  const P = { 1: [[64, 64]], 2: [[34, 34], [94, 94]], 3: [[30, 30], [64, 64], [98, 98]], 4: [[34, 34], [94, 34], [34, 94], [94, 94]], 5: [[32, 32], [96, 32], [64, 64], [32, 96], [96, 96]], 6: [[34, 28], [94, 28], [34, 64], [94, 64], [34, 100], [94, 100]] };
  g.fillStyle = v === 1 ? '#d62828' : '#222';
  for (const [x, y] of P[v]) { g.beginPath(); g.arc(x, y, v === 1 ? 16 : 12, 0, 7); g.fill(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
class RoundedBox extends THREE.BoxGeometry { constructor(s) { super(s, s, s); } }
