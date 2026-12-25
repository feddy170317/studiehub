/* GENERERET af rum/klasse/byg_motor.py. Klasseværelse: Christophe Seux (CC0). Lærerfigur: Vincent, Blender Studio (CC BY 4.0). */
// Shared helpers + style registry for the style-frame explorations.
// Every style is a pure function of time: draw(ctx, W, H, t). Same t => same pixels.
(function () {
  const STYLES = (window.STYLES = window.STYLES || []);
  window.registerStyle = (s) => STYLES.push(s);

  const H = (window.H = {});

  // ---------- seeded randomness ----------
  // H.rng(seed) -> r() in [0,1). Extras: r.range(a,b), r.int(a,b), r.pick(arr), r.gauss(), r.chance(p)
  H.rng = function (seed = 1) {
    let a = typeof seed === 'string' ? hashStr(seed) : (seed >>> 0) || 1;
    const r = function () {
      a |= 0; a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    r.range = (lo, hi) => lo + r() * (hi - lo);
    r.int = (lo, hi) => Math.floor(lo + r() * (hi - lo + 1));
    r.pick = (arr) => arr[Math.floor(r() * arr.length)];
    r.chance = (p) => r() < p;
    r.gauss = () => { let u = 0, v = 0; while (!u) u = r(); while (!v) v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
    return r;
  };
  function hashStr(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }

  // ---------- gradient noise ----------
  // H.makeNoise(seed) -> { n2(x,y), n3(x,y,z), fbm2(x,y,oct), fbm3(x,y,z,oct) }  (outputs roughly -1..1)
  H.makeNoise = function (seed = 1) {
    const r = H.rng(seed), p = new Uint8Array(512), perm = [...Array(256).keys()];
    for (let i = 255; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [perm[i], perm[j]] = [perm[j], perm[i]]; }
    for (let i = 0; i < 512; i++) p[i] = perm[i & 255];
    const fade = (t) => t * t * t * (t * (t * 6 - 15) + 10);
    const lerp = (a, b, t) => a + (b - a) * t;
    const g3 = (h, x, y, z) => { h &= 15; const u = h < 8 ? x : y, v = h < 4 ? y : h === 12 || h === 14 ? x : z; return ((h & 1) ? -u : u) + ((h & 2) ? -v : v); };
    function n3(x, y, z) {
      const X = Math.floor(x) & 255, Y = Math.floor(y) & 255, Z = Math.floor(z) & 255;
      x -= Math.floor(x); y -= Math.floor(y); z -= Math.floor(z);
      const u = fade(x), v = fade(y), w = fade(z);
      const A = p[X] + Y, AA = p[A] + Z, AB = p[A + 1] + Z, B = p[X + 1] + Y, BA = p[B] + Z, BB = p[B + 1] + Z;
      return lerp(lerp(lerp(g3(p[AA], x, y, z), g3(p[BA], x - 1, y, z), u), lerp(g3(p[AB], x, y - 1, z), g3(p[BB], x - 1, y - 1, z), u), v),
        lerp(lerp(g3(p[AA + 1], x, y, z - 1), g3(p[BA + 1], x - 1, y, z - 1), u), lerp(g3(p[AB + 1], x, y - 1, z - 1), g3(p[BB + 1], x - 1, y - 1, z - 1), u), v), w);
    }
    const n2 = (x, y) => n3(x, y, 0.5);
    const fbm3 = (x, y, z, oct = 4) => { let s = 0, a = 0.5, f = 1, norm = 0; for (let i = 0; i < oct; i++) { s += a * n3(x * f, y * f, z * f); norm += a; a *= 0.5; f *= 2; } return s / norm; };
    const fbm2 = (x, y, oct = 4) => fbm3(x, y, 0.5, oct);
    return { n2, n3, fbm2, fbm3 };
  };

  // ---------- math ----------
  H.lerp = (a, b, t) => a + (b - a) * t;
  H.clamp = (v, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));
  H.map = (v, a, b, c, d) => c + ((v - a) / (b - a)) * (d - c);
  H.smooth = (e0, e1, x) => { const t = H.clamp((x - e0) / (e1 - e0)); return t * t * (3 - 2 * t); };
  H.ease = {
    inOut: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
    out: (t) => 1 - Math.pow(1 - t, 3),
    in: (t) => t * t * t,
    back: (t) => { const c = 1.70158; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); },
  };

  // ---------- color ----------
  H.hex = (h) => { h = h.replace('#', ''); if (h.length === 3) h = h.split('').map((c) => c + c).join(''); const n = parseInt(h, 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
  H.rgba = (hexOrArr, a = 1) => { const [r, g, b] = Array.isArray(hexOrArr) ? hexOrArr : H.hex(hexOrArr); return `rgba(${r | 0},${g | 0},${b | 0},${a})`; };
  H.mix = (c1, c2, t) => { const a = Array.isArray(c1) ? c1 : H.hex(c1), b = Array.isArray(c2) ? c2 : H.hex(c2); return [0, 1, 2].map((i) => a[i] + (b[i] - a[i]) * t); };

  // ---------- canvas utilities ----------
  // Offscreen canvas of the same logical size (use for layers, masks, compositing).
  H.layer = (W, H_, ) => { const c = document.createElement('canvas'); c.width = W; c.height = H_; return c; };
  // Monochrome grain / film noise over the whole canvas. amount ~ 0.03-0.15
  H.grain = function (ctx, W, Hh, amount = 0.08, seed = 7, mono = true) {
    const img = ctx.getImageData(0, 0, ctx.canvas.width, ctx.canvas.height), d = img.data, r = H.rng(seed), k = amount * 255;
    for (let i = 0; i < d.length; i += 4) {
      const n = (r() - 0.5) * k;
      if (mono) { d[i] += n; d[i + 1] += n; d[i + 2] += n; }
      else { d[i] += (r() - 0.5) * k; d[i + 1] += (r() - 0.5) * k; d[i + 2] += (r() - 0.5) * k; }
    }
    ctx.putImageData(img, 0, 0);
  };
  // Paper-ish texture tile: fills with base color + fibrous noise (cheap; drawn into ctx).
  H.paper = function (ctx, W, Hh, base = '#f3ecdc', seed = 3, strength = 0.06) {
    ctx.save(); ctx.fillStyle = base; ctx.fillRect(0, 0, W, Hh);
    const nz = H.makeNoise(seed), cell = 4, [br, bg, bb] = H.hex(base);
    for (let y = 0; y < Hh; y += cell) for (let x = 0; x < W; x += cell) {
      const v = nz.fbm2(x * 0.01, y * 0.01, 3) * 0.6 + nz.n2(x * 0.15, y * 0.04) * 0.4;
      const s = 1 + v * strength * 2;
      ctx.fillStyle = `rgb(${br * s | 0},${bg * s | 0},${bb * s | 0})`; ctx.fillRect(x, y, cell, cell);
    }
    ctx.restore();
  };
  // Vignette
  H.vignette = function (ctx, W, Hh, strength = 0.5, color = '0,0,0') {
    const g = ctx.createRadialGradient(W / 2, Hh / 2, Math.min(W, Hh) * 0.3, W / 2, Hh / 2, Math.hypot(W, Hh) * 0.6);
    g.addColorStop(0, `rgba(${color},0)`); g.addColorStop(1, `rgba(${color},${strength})`);
    ctx.save(); ctx.fillStyle = g; ctx.fillRect(0, 0, W, Hh); ctx.restore();
  };

  // ---------- rendering entry ----------
  // Renders style into canvas at logical 1280x720 (canvas can be any pixel size; it is scaled).
  H.W = 1280; H.H = 720;
  H.loadFonts = async function (style) {
    const specs = style.fonts || [];
    try { const sample = 'AaZz09' + (window.FONT_SAMPLE || '');
      await Promise.all(specs.map((f) => document.fonts.load(f, sample))); await document.fonts.ready; } catch (e) { /* render anyway */ }
  };
  H.render = function (style, canvas, t) {
    const ctx = canvas.getContext('2d', { willReadFrequently: !!style.readsPixels });
    const sx = canvas.width / H.W, sy = canvas.height / H.H;
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.filter = 'none';
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.save(); ctx.scale(sx, sy);
    style.draw(ctx, H.W, H.H, t == null ? style.frameT || 0 : t);
    ctx.restore();
  };
})();

// motor.js: "Ballpoint Notebook"-motor til undervisningsvideoer (blå Bic på kollegieblok, kun stemme, ingen lydeffekter).
// En video = manus.json (replikker) + scene.js (hvad pennen tegner). byg.py samler harness.js + denne fil + VO + scene
// til én selvstændig HTML. Alt er en ren funktion af t: window.seek(t) tegner billedet til tid t.
//
// Verden: én lang side. Sektion k ligger i y = 780*k ... 780*k + 720 (lokale koordinater 0..1280 x 0..720).
// Margin (rød linje) ved x = 110; indhold i x = 150..1240. Øverste højre hjørne (x > 1000, y < 70) er til headeren.
(function () {
'use strict';
const PI = Math.PI, TAU = 2 * PI, SEC = 780;
const BP = (window.BP = {});

// ---------------------------------------------------------------- tid
let VO = null;
const norm = (s) => s.toLowerCase().replace(/[.,:;?!»«"]+$/, '').replace(/^[»«"(]+/, '');
BP.L = (id) => { const l = VO.lines[id]; if (!l) throw new Error('replik mangler: ' + id); return l; };
// starttid/sluttid for n'te forekomst af `word` i replik `id`. Findes ordet ikke i ordtiderne, anslås tiden ud fra
// ordets plads i teksten, og der logges en advarsel i BP.WARN (video.py snap/render udskriver dem).
BP.WARN = [];
function find(id, word, n, idx) {
  let k = 0; const q = norm(word), L = BP.L(id);
  for (const w of L.words) { const nw = norm(w[0]); if (nw === q || nw.startsWith(q + ' ')) { if (k++ === n) return w[idx]; } }
  const txt = L.text.toLowerCase(); let pos = -1;
  for (let i = 0; i <= n; i++) pos = txt.indexOf(q, pos + 1);
  BP.WARN.push(`ord mangler i "${id}": ${word} #${n}`);
  return L.start + (L.end - L.start) * (pos < 0 ? 0 : pos / txt.length);
}
BP.wt = (id, word, n = 0) => find(id, word, n, 1);
BP.we = (id, word, n = 0) => find(id, word, n, 2);

// ---------------------------------------------------------------- geometri (fra referencens ballpoint-stil)
const seg = (pts, step = 2.5) => {
  const out = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, y0] = pts[i], [x1, y1] = pts[i + 1];
    const n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) / step));
    for (let j = 0; j < n; j++) out.push([x0 + (x1 - x0) * j / n, y0 + (y1 - y0) * j / n]);
  }
  out.push(pts[pts.length - 1]);
  return out;
};
const normals = (P) => P.map((p, i) => {
  const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)];
  const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1;
  return [-dy / d, dx / d];
});
const wob = (pts, nz, seed, amp = 1.0, freq = 0.02) => {
  const N = normals(pts); let L = 0;
  return pts.map((p, i) => {
    if (i) L += Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]);
    const o = nz.n2(L * freq + seed * 1.37, seed * 0.71) * amp + nz.n2(L * freq * 6 + seed, seed + 3.3) * amp * 0.3;
    return [p[0] + N[i][0] * o, p[1] + N[i][1] * o];
  });
};
const ell = (cx, cy, rx, ry, a0 = 0, a1 = Math.PI * 2) => {
  const n = Math.max(10, Math.ceil(Math.abs(a1 - a0) * Math.max(rx, ry) / 2.5)), out = [];
  for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; out.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]); }
  return out;
};
const head = (P, len = 20, spread = 0.5) => {
  const a = P[P.length - 1], b = P[Math.max(0, P.length - 4)], an = Math.atan2(a[1] - b[1], a[0] - b[0]);
  return [[a[0] - Math.cos(an - spread) * len, a[1] - Math.sin(an - spread) * len], a, [a[0] - Math.cos(an + spread) * len, a[1] - Math.sin(an + spread) * len]];
};
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const win = (t, a, b) => clamp((t - a) / Math.max(1e-6, b - a));
const eio = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const camAt = (keys, t) => {
  if (t <= keys[0][0]) return keys[0].slice(1);
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i], b = keys[i + 1];
    if (t <= b[0]) {
      const u = eio((t - a[0]) / Math.max(1e-6, b[0] - a[0]));
      return [a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u, Math.exp(Math.log(a[3]) + (Math.log(b[3]) - Math.log(a[3])) * u)];
    }
  }
  return keys[keys.length - 1].slice(1);
};
Object.assign(BP, { seg, ell, head, clamp, win, eio, PI, TAU, SEC });

// 4-farvet Bic: blå (hovedblæk), rød (strøm/rettelser), sort, grøn (resultat/kontrol)
const INK = { blue: [150, 208, 255], red: [255, 150, 136], black: [246, 243, 232], green: [160, 236, 164], gray: [150, 172, 166] };
const ink = (c, a = 0.9) => H.rgba(INK[c], a);
const HAND = (s) => `${s}px 'Gloria Hallelujah', 'Comic Sans MS', cursive`;
const BUB = (s) => `700 ${s}px Fredoka`;
const nzW = H.makeNoise(11);
const mctx = H.layer(8, 8).getContext('2d');

// ---------------------------------------------------------------- scenegraf
const ITEMS = [], DYN = [], CAM = [], DOODLES = [];
let SEED = 1, HEADER = '';
BP.P = (k, x, y) => [x, y + SEC * k]; // lokal -> verden

function mkStroke(pts, w, seed, wobA = 0.9) {
  let P = seg(pts, 3);
  if (P.length > 2) P = wob(P, nzW, seed, wobA, 0.02);
  const n = P.length, Wd = new Float32Array(n), r = H.rng(seed * 7 + 3);
  for (let i = 0; i < n; i++) {
    const u = n > 1 ? i / (n - 1) : 0;
    const press = 0.8 + 0.32 * nzW.n2(i * 0.045 + seed, seed * 0.37);
    const taper = Math.min(1, 0.6 + u * 10) * Math.min(1, (1 - u) * 7 + 0.3);
    Wd[i] = (w * 1.35 + 1.1) * press * taper;
  }
  const gl = [];
  for (let k = 0; k < n / 90; k++) if (r.chance(0.55)) gl.push(r.int(3, Math.max(3, n - 3)));
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const [x, y] of P) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
  const len = []; let L = 0; for (let i = 0; i < n; i++) { if (i) L += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); len.push(L); }
  return { P, Wd, N: normals(P), gl, len, L, bb: [x0 - w, y0 - w, x1 + w, y1 + w] };
}
// k = sektion; alle punkter er lokale (0..1280, 0..720) i sektionen
const W = (k, pts) => pts.map(([x, y]) => [x, y + SEC * k]);
function line(k, pts, col, w, a, b, o = {}) {
  const it = { k: 'line', S: mkStroke(W(k, pts), w, SEED++, o.wob ?? 0.9), col, a, b, alpha: o.alpha ?? 0.9 };
  it.bb = it.S.bb; ITEMS.push(it); return it;
}
function arrow(k, pts, col, w, a, b, hl = 20) {
  line(k, pts, col, w, a, b);
  line(k, head(seg(pts, 3), hl, 0.45), col, w, b, b + 0.1);
}
function dot(k, x, y, r, col, a) { const p = W(k, [[x, y]])[0]; ITEMS.push({ k: 'dot', x: p[0], y: p[1], r, col, a, b: a + 0.05, bb: [p[0] - r, p[1] - r, p[0] + r, p[1] + r] }); }
// tekst: `_x`/`_{..}` = sænket, `^x`/`^{..}` = hævet (kun håndskrift)
function runsOf(s) {
  const out = []; let i = 0, cur = '';
  const push = (t, m) => { if (t) out.push({ t, m }); };
  while (i < s.length) {
    const c = s[i];
    const prevLetter = i > 0 && /[A-Za-zÆØÅæøåΑ-Ωα-ω)\]|]/.test(s[i - 1]); // alle græske bogstaver (σ_x, τ_{xy}, φ ...)
    if (((c === '_' && prevLetter) || c === '^') && i + 1 < s.length) {
      push(cur, 0); cur = '';
      let t;
      if (s[i + 1] === '{') { const j = s.indexOf('}', i); t = s.slice(i + 2, j); i = j + 1; } else { t = s[i + 1]; i += 2; }
      push(t, c === '_' ? 1 : 2);
    } else { cur += c; i++; }
  }
  push(cur, 0);
  if (!GRAESK) return out;
  return out.flatMap((r) => r.t.split(/([Α-Ωα-ω]+'*)/).filter(Boolean).map((t) => ({ t, m: r.m, g: /^[Α-Ωα-ω]/.test(t) })));
}
// græske bogstaver tegnes i serif kursiv, når scenen beder om det (BP.scene({ graesk: true })): i håndskriften ligner α et a
let GRAESK = false;
const RFONT = (r, s) => (r.g ? `italic ${s * 1.08}px 'Cambria Math', 'Times New Roman', serif` : HAND(s));
function measureRuns(runs, size) { let w = 0; for (const r of runs) { mctx.font = RFONT(r, r.m ? size * 0.62 : size); w += mctx.measureText(r.t).width; } return w; }
function text(k, s, x, y, size, col, a, b, o = {}) {
  const font = o.font || 'hand', p = W(k, [[x, y]])[0];
  const it = { k: 'text', s, x: p[0], y: p[1], size, col, a, b, font, align: o.align || 'left', rot: o.rot || 0, bold: !!o.bold };
  if (font === 'hand') { it.runs = runsOf(s); it.w = measureRuns(it.runs, size); }
  else { mctx.font = BUB(size); it.w = mctx.measureText(s).width;  }
  it.x0 = it.align === 'center' ? -it.w / 2 : it.align === 'right' ? -it.w : 0;
  const R = Math.hypot(it.w, size) + 20;
  it.bb = [p[0] - R, p[1] - R, p[0] + R, p[1] + R];
  it.lx = x; it.ly = y; it.sec = k;
  ITEMS.push(it); return it;
}
// Boblebogstaver til overskrifter og tal; formler (=, ·, +, −, /, Σ, _ ...) bliver hule og svære at læse i
// boblefonten, så de skrives med fed håndskrift i stedet.
const bubble = (k, s, x, y, size, col, a, b, o = {}) => /[=·+−\/≈∝Σ_^()]/.test(s)
  ? text(k, s, x, y, Math.round(size * 0.92), col, a, b, { ...o, font: 'hand', bold: true })
  : text(k, s, x, y, size, col, a, b, { ...o, font: 'bubble' });
const endX = (it, gap = 0) => it.lx + it.x0 + it.w + gap; // lokal x lige efter teksten
const startX = (it) => it.lx + it.x0;

function mkHatch(poly, ang, gap, seed) {
  const r = H.rng(seed), d = [Math.cos(ang), Math.sin(ang)], nrm = [-d[1], d[0]];
  let lo = 1e9, hi = -1e9;
  for (const p of poly) { const s = p[0] * nrm[0] + p[1] * nrm[1]; lo = Math.min(lo, s); hi = Math.max(hi, s); }
  const segs = []; let flip = false;
  for (let s = lo + gap * 0.6; s < hi - gap * 0.3; s += gap * (0.8 + r() * 0.4)) {
    const c = [nrm[0] * s, nrm[1] * s];
    let umin = 1e9, umax = -1e9;
    for (let i = 0; i < poly.length; i++) {
      const p = poly[i], q = poly[(i + 1) % poly.length], e = [q[0] - p[0], q[1] - p[1]];
      const D = -d[0] * e[1] + e[0] * d[1];
      if (Math.abs(D) < 1e-9) continue;
      const w = [p[0] - c[0], p[1] - c[1]];
      const u = (-w[0] * e[1] + e[0] * w[1]) / D, v = (d[0] * w[1] - d[1] * w[0]) / D;
      if (v >= -1e-6 && v <= 1 + 1e-6) { umin = Math.min(umin, u); umax = Math.max(umax, u); }
    }
    if (umax - umin < 4) continue;
    const u0 = umin + r.range(-1.5, 4), u1 = umax - r.range(-1.5, 4), aj = r.range(-0.02, 0.02);
    const dj = [Math.cos(ang + aj), Math.sin(ang + aj)], mid = (u0 + u1) / 2, half = (u1 - u0) / 2;
    const m = [c[0] + d[0] * mid, c[1] + d[1] * mid];
    const A = [m[0] - dj[0] * half, m[1] - dj[1] * half], B = [m[0] + dj[0] * half, m[1] + dj[1] * half];
    segs.push(flip ? [B[0], B[1], A[0], A[1]] : [A[0], A[1], B[0], B[1]]); flip = !flip;
  }
  return segs;
}
function hatch(k, poly, col, a, b, o = {}) {
  const P = W(k, poly), segs = mkHatch(P, o.ang ?? PI / 4, o.gap ?? 9, SEED++);
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const [x, y] of P) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
  ITEMS.push({ k: 'hatch', segs, col, a, b, w: o.w || 1.5, alpha: o.alpha ?? 0.7, bb: [x0 - 9, y0 - 9, x1 + 9, y1 + 9] });
}
const rect = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
// boks med skraveret slagskygge
function box(k, x, y, w, h, col, a, b, o = {}) {
  const off = o.off ?? 13, sa = o.sa ?? b, sb = o.sb ?? b + 0.9;
  line(k, [[x + 4, y], [x + w, y + 1], [x + w - 1, y + h], [x, y + h - 1], [x + 1, y - 3]], col, 3.2, a, b);
  hatch(k, [[x + w + 4, y + off], [x + w + off, y + off], [x + w + off, y + h + off], [x + w + 4, y + h + off]], col, sa, sa + (sb - sa) * 0.4, { gap: 5.5 });
  hatch(k, [[x + off, y + h + 4], [x + w + 4, y + h + 4], [x + w + 4, y + h + off], [x + off, y + h + off]], col, sa + (sb - sa) * 0.4, sb, { gap: 5.5 });
}
// overstregning af en tekst
function strike(it, a, b, col = 'red') {
  const c = Math.cos(it.rot), s = Math.sin(it.rot), mid = -it.size * 0.32;
  const p = (lx, ly) => [it.lx + lx * c - ly * s, it.ly + lx * s + ly * c];
  const xa = it.x0 - 8, xb = it.x0 + it.w + 8;
  line(it.sec, [p(xa, mid + 3), p((xa + xb) / 2, mid - 2), p(xb, mid + 1), p(xb - 18, mid + 6), p(xa + 6, mid + 4)], col, 3.2, a, b, { wob: 1.4 });
}
// cirkel/oval rundt om en tekst
function ring(it, col, a, b) {
  const cx = it.lx + it.x0 + it.w / 2, cy = it.ly - it.size * 0.32;
  line(it.sec, ell(cx, cy, it.w / 2 + 18, it.size * 0.62, -2.3, -2.3 + TAU * 1.07), col, 2.8, a, b, { wob: 1.6 });
}
// understregning
function under(it, col, a, b) {
  const x0 = it.lx + it.x0 - 4, x1 = it.lx + it.x0 + it.w + 4, y = it.ly + it.size * 0.22;
  line(it.sec, [[x0, y], [(x0 + x1) / 2, y - 2], [x1, y + 1]], col, 3, a, b);
}

// skyggens skravering til boblebogstaver
const BC = {};
function bubbleCache(s, size, col) {
  const key = s + '|' + size + '|' + col;
  if (BC[key]) return BC[key];
  const f = BUB(size); mctx.font = f;
  const w = mctx.measureText(s).width, R = 2, off = size * 0.085, pad = Math.ceil(size * 0.3);
  const cw = Math.ceil(w + pad * 2 + off), ch = Math.ceil(size * 1.55 + off), by = Math.round(size * 1.08);
  const mk = (ang, gap, seed) => {
    const c = H.layer(cw * R, ch * R), g = c.getContext('2d'); g.scale(R, R);
    const r = H.rng(seed), d = [Math.cos(ang), Math.sin(ang)], n = [-d[1], d[0]], L = cw + ch;
    g.strokeStyle = ink(col, 0.75); g.lineWidth = 1.25; g.lineCap = 'round'; g.beginPath();
    for (let q = -L; q < L; q += gap * (0.85 + r() * 0.3)) {
      const cx = cw / 2 + n[0] * q, cy = ch / 2 + n[1] * q, j = r.range(-0.03, 0.03);
      g.moveTo(cx - (d[0] + j) * L, cy - (d[1] - j) * L); g.lineTo(cx + (d[0] - j) * L, cy + (d[1] + j) * L);
    }
    g.stroke();
    g.font = f; g.fillStyle = '#000';
    g.globalCompositeOperation = 'destination-in'; g.fillText(s, pad + off, by + off);
    g.globalCompositeOperation = 'destination-out'; g.fillText(s, pad, by);
    g.lineWidth = size * 0.07; g.strokeText(s, pad, by);
    return c;
  };
  return (BC[key] = { pad, by, cw, ch, h1: mk(PI / 4, 4.2, 11), h2: mk(-PI / 4, 6.5, 12) });
}

// ---------------------------------------------------------------- ligninger
// brøk centreret om cx; y = brøkstregens højde
function frac(k, num, den, cx, y, size, col, a, b, o = {}) {
  const tm = o.tm ?? (a + (b - a) * 0.45);
  const n = text(k, num, cx, y - size * 0.32, size, col, a, tm, { align: 'center' });
  const d = text(k, den, cx, y + size * 1.02, size, col, tm + 0.1, b, { align: 'center' });
  const w = Math.max(n.w, d.w) + 22;
  line(k, [[cx - w / 2, y], [cx + w / 2, y - 1]], col, 2.6, tm - 0.05, tm + 0.12);
  return w;
}
// matrix med skarpe parenteser; rows = [['1,6','-0,6'],...]; (x, y) = øverste venstre hjørne
function matrix(k, rows, x, y, size, col, a, b, o = {}) {
  const cw = o.cw ?? size * 2.1, rh = size * 1.25, nR = rows.length, nC = rows[0].length;
  const w = cw * nC + 16, h = rh * nR + 6, br = 12;
  line(k, [[x + br, y], [x, y + 1], [x + 1, y + h], [x + br, y + h]], col, 2.8, a, a + 0.2);
  line(k, [[x + w - br, y], [x + w, y + 1], [x + w - 1, y + h], [x + w - br, y + h]], col, 2.8, a + 0.15, a + 0.35);
  const n = nR * nC, span = Math.max(0.2, b - a - 0.35);
  rows.forEach((row, i) => row.forEach((s, j) => {
    const u = a + 0.3 + span * (i * nC + j) / n;
    text(k, s, x + 8 + cw * (j + 0.5), y + rh * (i + 0.78), size, (o.colOf && o.colOf(i, j)) || col, u, u + span / n, { align: 'center' });
  }));
  return { w, h };
}

// ---------------------------------------------------------------- kredsløb (lokale koordinater)
const sub = (p, q) => [p[0] - q[0], p[1] - q[1]];
const unit = (p, q) => { const d = sub(q, p), L = Math.hypot(d[0], d[1]); return [d[0] / L, d[1] / L, L]; };
function wire(k, pts, a, b, col = 'blue') { return line(k, pts, col, 3.2, a, b); }
// zigzag-modstand (som i bogen) fra p til q
function resistor(k, p, q, a, b, o = {}) {
  const col = o.col || 'blue', [ux, uy, L] = unit(p, q), nx = -uy, ny = ux, body = o.body ?? 70, s0 = (L - body) / 2;
  const pts = [p, [p[0] + ux * s0, p[1] + uy * s0]];
  for (let i = 1; i <= 6; i++) { const s = s0 + body * (i - 0.5) / 6, sd = i % 2 ? 1 : -1; pts.push([p[0] + ux * s + nx * 13 * sd, p[1] + uy * s + ny * 13 * sd]); }
  pts.push([p[0] + ux * (s0 + body), p[1] + uy * (s0 + body)], q);
  line(k, pts, col, 3.2, a, b);
  if (o.label) { // vandret: side 1 = over, -1 = under; lodret: side 1 = højre, -1 = venstre
    const side = o.side ?? 1, m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], horiz = Math.abs(ux) > 0.5;
    const lx = horiz ? m[0] : m[0] + side * (o.dist ?? 26), ly = horiz ? (side > 0 ? m[1] - 26 : m[1] + 52) : m[1] + 12;
    text(k, o.label, lx + (o.lx || 0), ly + (o.ly || 0), o.size || 34, o.lcol || col, b - 0.05, b + 0.3, { align: horiz ? 'center' : side > 0 ? 'left' : 'right' });
  }
}
// cirkelkilde mellem p og q (lodret eller vandret). type 'I' = strømkilde (pil mod q), 'V' = spændingskilde (+ mod q)
function source(k, p, q, type, a, b, o = {}) {
  const col = o.col || 'blue', [ux, uy, L] = unit(p, q), r = o.r ?? 34, m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  const t1 = a + (b - a) * 0.25, t2 = a + (b - a) * 0.7;
  line(k, [p, [m[0] - ux * r, m[1] - uy * r]], col, 3.2, a, t1);
  line(k, ell(m[0], m[1], r, r, Math.atan2(-uy, -ux), Math.atan2(-uy, -ux) + TAU), col, 3.2, t1, t2);
  line(k, [[m[0] + ux * r, m[1] + uy * r], q], col, 3.2, t2, b);
  if (type === 'I') arrow(k, [[m[0] - ux * r * 0.6, m[1] - uy * r * 0.6], [m[0] + ux * r * 0.6, m[1] + uy * r * 0.6]], col, 2.8, t2, b, 11);
  else {
    const pp = [m[0] + ux * r * 0.45, m[1] + uy * r * 0.45], mm = [m[0] - ux * r * 0.45, m[1] - uy * r * 0.45];
    line(k, [[pp[0] - 8, pp[1]], [pp[0] + 8, pp[1]]], col, 2.6, t2, t2 + 0.08); line(k, [[pp[0], pp[1] - 8], [pp[0], pp[1] + 8]], col, 2.6, t2 + 0.08, t2 + 0.16);
    line(k, [[mm[0] - 8, mm[1]], [mm[0] + 8, mm[1]]], col, 2.6, t2 + 0.16, b);
  }
  if (o.label) text(k, o.label, m[0] + (o.lx ?? -r - 12), m[1] + (o.ly ?? 12), o.size || 34, o.lcol || col, b - 0.05, b + 0.3, { align: (o.lx ?? -1) < 0 ? 'right' : 'left' });
}
// kondensator fra p til q (pladerne vinkelret på retningen)
function capacitor(k, p, q, a, b, o = {}) {
  const col = o.col || 'blue', [ux, uy, L] = unit(p, q), nx = -uy, ny = ux, g = o.gap ?? 14, pw = o.plate ?? 30, d = (b - a) / 4;
  const m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], A = [m[0] - ux * g / 2, m[1] - uy * g / 2], Bq = [m[0] + ux * g / 2, m[1] + uy * g / 2];
  line(k, [p, A], col, 3.2, a, a + d);
  line(k, [[A[0] + nx * pw, A[1] + ny * pw], [A[0] - nx * pw, A[1] - ny * pw]], col, 5.5, a + d, a + 2 * d);
  line(k, [[Bq[0] + nx * pw, Bq[1] + ny * pw], [Bq[0] - nx * pw, Bq[1] - ny * pw]], col, 5.5, a + 2 * d, a + 3 * d);
  line(k, [Bq, q], col, 3.2, a + 3 * d, b);
}
// spole (buer) fra p til q
function inductor(k, p, q, a, b, o = {}) {
  const col = o.col || 'blue', [ux, uy, L] = unit(p, q), nx = -uy, ny = ux, n = o.loops ?? 4, body = o.body ?? 90, s0 = (L - body) / 2, r = body / n / 2, pts = [p];
  for (let i = 0; i < n; i++) for (let j = 0; j <= 10; j++) {
    const an = PI - PI * j / 10, s = s0 + r * (2 * i + 1) + r * Math.cos(an), h = r * 1.2 * Math.sin(an);
    pts.push([p[0] + ux * s - nx * h, p[1] + uy * s - ny * h]);
  }
  pts.push(q);
  line(k, pts, col, 3.2, a, b);
}
// motor: cirkel med M mellem p og q
function motorSym(k, p, q, a, b, o = {}) {
  const col = o.col || 'blue', [ux, uy] = unit(p, q), r = o.r ?? 34, m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  line(k, [p, [m[0] - ux * r, m[1] - uy * r]], col, 3.2, a, a + (b - a) * 0.2);
  line(k, ell(m[0], m[1], r, r, -PI / 2, 1.5 * PI), col, 3.2, a + (b - a) * 0.2, a + (b - a) * 0.75);
  line(k, [[m[0] + ux * r, m[1] + uy * r], q], col, 3.2, a + (b - a) * 0.75, b);
  text(k, 'M', m[0], m[1] + r * 0.42, r * 1.1, col, b - 0.1, b + 0.2, { align: 'center' });
}
function ground(k, p, a, col = 'blue') {
  const [x, y] = p;
  line(k, [[x, y], [x, y + 16]], col, 3, a, a + 0.08);
  line(k, [[x - 20, y + 16], [x + 20, y + 16]], col, 3, a + 0.08, a + 0.16);
  line(k, [[x - 12, y + 24], [x + 12, y + 24]], col, 3, a + 0.16, a + 0.22);
  line(k, [[x - 5, y + 32], [x + 5, y + 32]], col, 3, a + 0.22, a + 0.28);
}
const node = (k, p, a, col = 'blue', r = 6.5) => dot(k, p[0], p[1], r, col, a);
// maskestrøm: cirkelpil med uret
function mesh(k, cx, cy, r, label, a, b, col = 'red') {
  const P = ell(cx, cy, r, r * 0.85, -PI * 0.75, PI * 0.95);
  line(k, P, col, 2.6, a, b);
  line(k, head(seg(P, 3), 13, 0.5), col, 2.6, b, b + 0.1);
  text(k, label, cx, cy + 12, 34, col, b - 0.05, b + 0.25, { align: 'center' });
}
// strømpil langs en leder med etiket
function curArrow(k, p, q, label, a, b, o = {}) {
  const col = o.col || 'red';
  arrow(k, [p, q], col, 3, a, b, 13);
  if (label) text(k, label, (p[0] + q[0]) / 2 + (o.lx ?? 0), (p[1] + q[1]) / 2 + (o.ly ?? -14), o.size || 32, col, b - 0.05, b + 0.3, { align: o.align || 'center' });
}
// ---------------------------------------------------------------- mekanik (lokale koordinater)
// bjælke: rektangel fra x0 til x1, overside i y, højde h
function beam(k, x0, y, x1, h, col, a, b) { return line(k, [[x0, y], [x1, y + 1], [x1 - 1, y + h], [x0, y + h - 1], [x0 + 1, y - 2]], col, 3.2, a, b); }
// charnier: trekant med spidsen i (x, y) og skraveret fundament
function pin(k, x, y, a, col = 'black', s = 1) {
  const h = 34 * s, w = 24 * s;
  line(k, [[x, y], [x + w, y + h], [x - w, y + h], [x, y + 1]], col, 3, a, a + 0.35);
  line(k, [[x - w - 12, y + h], [x + w + 12, y + h]], col, 2.6, a + 0.35, a + 0.45);
  hatch(k, rect(x - w - 12, y + h, 2 * w + 24, 12), col, a + 0.45, a + 0.6, { gap: 6 });
}
// rulle: trekant på to små hjul
function roller(k, x, y, a, col = 'black', s = 1) {
  const h = 26 * s, w = 22 * s, r = 6 * s;
  line(k, [[x, y], [x + w, y + h], [x - w, y + h], [x, y + 1]], col, 3, a, a + 0.3);
  for (const dx of [-w * 0.55, w * 0.55]) line(k, ell(x + dx, y + h + r, r, r, -PI / 2, 1.5 * PI), col, 2.4, a + 0.3, a + 0.42);
  line(k, [[x - w - 12, y + h + 2 * r + 1], [x + w + 12, y + h + 2 * r + 1]], col, 2.6, a + 0.42, a + 0.5);
}
// indspænding: lodret væg i x fra y0 til y1; side -1 = skravering til venstre
function wall(k, x, y0, y1, a, col = 'black', side = -1) {
  line(k, [[x, y0], [x, y1]], col, 3.4, a, a + 0.3);
  hatch(k, side < 0 ? rect(x - 20, y0, 20, y1 - y0) : rect(x, y0, 20, y1 - y0), col, a + 0.3, a + 0.5, { gap: 7 });
}
// fordelt last: n pile fra y - h ned til y mellem x0 og x1
function distLoad(k, x0, x1, y, h, col, a, b, n = 8) {
  line(k, [[x0, y - h], [x1, y - h]], col, 2.8, a, a + (b - a) * 0.3);
  for (let i = 0; i < n; i++) {
    const x = x0 + (x1 - x0) * i / (n - 1), t = a + (b - a) * (0.3 + 0.6 * i / n);
    arrow(k, [[x, y - h], [x, y - 3]], col, 2.4, t, t + (b - a) * 0.1, 11);
  }
}
// momentpil: bue om (cx, cy) fra vinkel a0 til a1 (radianer, skærmkoordinater: positiv = med uret); pilen sidder i a1
function moment(k, cx, cy, r, a0, a1, col, a, b) {
  const P = ell(cx, cy, r, r, a0, a1);
  line(k, P, col, 3.2, a, b);
  line(k, head(seg(P, 3), 15, 0.5), col, 3.2, b, b + 0.1);
}
// akser til en graf med origo i (x0, y0); x-akse til x1, y-akse op til y1 (eller ned, hvis y1 > y0)
function axes(k, x0, y0, x1, y1, xl, yl, a, col = 'black') {
  arrow(k, [[x0 - 10, y0], [x1, y0]], col, 2.6, a, a + 0.5, 15);
  arrow(k, [[x0, y0 + (y1 < y0 ? 12 : -12)], [x0, y1]], col, 2.6, a + 0.2, a + 0.7, 15);
  if (xl) text(k, xl, x1 + 8, y0 + 12, 34, col, a + 0.5, a + 0.8);
  if (yl) text(k, yl, x0 - 14, y1 + (y1 < y0 ? 6 : 30), 34, col, a + 0.7, a + 1.0, { align: 'right' });
}
// graf/kurve gennem punkter (mindre rysten end en almindelig streg)
function plot(k, pts, col, a, b, w = 3.6) { return line(k, pts, col, w, a, b, { wob: 0.35 }); }
// graf i Mathcad-stil: tidsakse gennem nul, tal på akserne, kurver der tegnes i takt med stemmen.
// o = {x, y, w, h, tmax, ymax, a, tl, yl, ticks: [[t, '0,1'], ...], yticks: [[v, '10'], ...],
//      kurver: [{f: (t) => v, col, a, b, w, alpha}]}  ->  P(t, v) = [px, py] i panelets koordinater (til pile og etiketter)
function graf(k, o) {
  const { x, y, w, h, tmax, ymax, a } = o, y0 = y + h / 2, col = o.col || 'black';
  const P = (t, v) => [x + t / tmax * w, y0 - v / ymax * h / 2];
  arrow(k, [[x, y + h + 8], [x, y - 14]], col, 2.4, a, a + 0.5, 14);
  arrow(k, [[x - 8, y0], [x + w + 40, y0]], col, 2.4, a + 0.2, a + 0.7, 14);
  if (o.tl) text(k, o.tl, x + w + 30, y0 + 40, 28, col, a + 0.5, a + 0.8);
  if (o.yl) text(k, o.yl, x - 14, y - 4, 28, col, a + 0.6, a + 0.9, { align: 'right' });
  (o.ticks || []).forEach(([t, s], i) => {
    const [px] = P(t, 0), ta = a + 0.6 + i * 0.06;
    line(k, [[px, y0 - 7], [px, y0 + 7]], col, 2, ta, ta + 0.1, { wob: 0.1 });
    text(k, s, px, y + h + 34, 24, col, ta, ta + 0.25, { align: 'center' });
  });
  (o.yticks || []).forEach(([v, s], i) => {
    const [, py] = P(0, v), ta = a + 0.7 + i * 0.06;
    line(k, [[x - 7, py], [x + 7, py]], col, 2, ta, ta + 0.1, { wob: 0.1 });
    text(k, s, x - 14, py + 9, 24, col, ta, ta + 0.25, { align: 'right' });
  });
  (o.kurver || []).forEach((c) => {
    const n = c.n || 260, pts = [];
    for (let i = 0; i <= n; i++) { const t = (c.t0 ?? 0) + ((c.t1 ?? tmax) - (c.t0 ?? 0)) * i / n; pts.push(P(t, c.f(t))); }
    line(k, pts, c.col || 'blue', c.w || 3.4, c.a, c.b, { wob: 0.35, alpha: c.alpha ?? 0.9 });  // alpha < 1 = overstregning (kurver oven i hinanden)
  });
  return P;
}
// pil med spids i begge ender (fx en periode mellem to toppe i en graf)
function dobbeltpil(k, p, q, col, a, b) {
  const m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  arrow(k, [m, p], col, 2.6, a, b, 14); arrow(k, [m, q], col, 2.6, a, b, 14);
}
// stiplet linje (fx hjælpelinjer i grafer)
function dashed(k, p, q, col, a, b, d = 14) {
  const L = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.max(1, Math.floor(L / (2 * d)));
  for (let i = 0; i < n; i++) {
    const u0 = (2 * i) / (2 * n), u1 = (2 * i + 1) / (2 * n), t = a + (b - a) * i / n;
    line(k, [[p[0] + (q[0] - p[0]) * u0, p[1] + (q[1] - p[1]) * u0], [p[0] + (q[0] - p[0]) * u1, p[1] + (q[1] - p[1]) * u1]], col, 2, t, t + (b - a) / n, { wob: 0.2, alpha: 0.75 });
  }
}

// ladningsprikker, der løber langs en polyline (prikker pr. sekund ~ strøm)
function flow(k, pts, a, b, o = {}) {
  const S = mkStroke(W(k, pts), 1, SEED++, 0);
  DYN.push({ k: 'flow', S, a, b, rate: o.rate ?? 2, col: o.col || 'red', gap: o.gap ?? 34, r: o.r ?? 4.5 });
}
// tænke-ur: urskive tegnes, viseren går én omgang på pausen
function clock(k, x, y, a, b) {
  const p = W(k, [[x, y]])[0];
  line(k, ell(x, y, 30, 30, -PI / 2, 1.5 * PI), 'blue', 2.6, a - 0.3, a);
  DYN.push({ k: 'clock', x: p[0], y: p[1], a, b });
}

// ---------------------------------------------------------------- billeder (fx bogens formel-udklip)
// BP.IMG = { navn: dataURI } indlejres af video.py byg fra <videomappe>/billeder/*.png og forudindlæses før scenen bygges.
// img(k, navn, x, y, w, a, b) klistrer billedet på siden (øverste venstre hjørne i x, y; bredde w): det glider på plads og
// toner frem på [a, b], med to tapestrimler. Returnerer { x, y, w, h } i lokale koordinater, så pennen kan skrive rundt om det.
const IMGS = {};
function img(k, name, x, y, w, a, b, o = {}) {
  const im = IMGS[name]; if (!im) throw new Error('billede mangler: ' + name);
  const h = w * im.naturalHeight / im.naturalWidth, p = W(k, [[x, y]])[0];
  const it = { k: 'img', im, x: p[0], y: p[1], w, h, a, b, rot: o.rot ?? -0.008, tape: o.tape ?? true, bb: [p[0] - 40, p[1] - 40, p[0] + w + 40, p[1] + h + 40] };
  ITEMS.push(it);
  return { x, y, w, h, sec: k, cx: x + w / 2, cy: y + h / 2, x1: x + w, y1: y + h };
}
function drawImg(ctx, it, t) {
  const u = eio(win(t, it.a, it.b));
  ctx.save(); ctx.globalCompositeOperation = 'source-over';
  ctx.translate(it.x + it.w / 2, it.y + it.h / 2 - (1 - u) * 18); ctx.rotate(it.rot * (2 - u)); const s = 1 + (1 - u) * 0.05; ctx.scale(s, s);
  ctx.globalAlpha = u * 0.16; ctx.fillStyle = '#3a2f1c'; ctx.fillRect(-it.w / 2 + 5, -it.h / 2 + 7, it.w, it.h);
  ctx.globalAlpha = u; ctx.fillStyle = '#fff'; ctx.fillRect(-it.w / 2 - 8, -it.h / 2 - 8, it.w + 16, it.h + 16);
  ctx.drawImage(it.im, -it.w / 2, -it.h / 2, it.w, it.h);
  if (it.tape) {
    ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = `rgba(222,206,150,${0.55 * u})`;
    for (const sx of [-1, 1]) { ctx.save(); ctx.translate(sx * (it.w / 2 - 4), -it.h / 2 - 4); ctx.rotate(sx * 0.6); ctx.fillRect(-34, -11, 68, 22); ctx.restore(); }
  }
  ctx.restore();
}

// ---------------------------------------------------------------- kamera
// BP.view(t, k, [dx, dy, z]): kameraet står på sektion k fra tid t
const camKey = (t, k, o = []) => CAM.push([t, 640 + (o[0] || 0), 360 + SEC * k + (o[1] || 0), o[2] || 1]);
// flyt til sektion k omkring replikkens start (bevægelsen ligger i talepausen og første ord).
// id kan også være et tidspunkt i sekunder (flyt midt i en replik).
function goto(id, k, o = [], dur = 0.9) {
  const t = typeof id === 'number' ? id : BP.L(id).start, last = CAM[CAM.length - 1];
  const t0 = Math.max(last ? last[0] + 0.05 : 0, t - dur * 0.55);
  if (last) CAM.push([t0, last[1], last[2], last[3]]);
  camKey(t0 + dur, k, o);
  DOODLES.push({ k, t0: t0 + dur });
}

// ---------------------------------------------------------------- kort (titel, se først, tjek, slut)
function titel(k, title, subtitle, id) {
  const L = BP.L(id);
  bubble(k, title, 640, 330, title.length > 20 ? 66 : 80, 'blue', L.start, L.start + 1.4, { align: 'center', rot: -0.012 });
  text(k, subtitle, 640, 410, 36, 'black', L.start + 1.0, L.start + 1.8, { align: 'center' });
}
// "Se først"-notat: items = ['Ohms lov', ...]
function seFoerst(k, items, id, x = 760, y = 540) {
  const L = BP.L(id), t = L.start;
  const h = text(k, 'Se først:', x, y, 36, 'red', t, t + 0.5);
  items.forEach((s, i) => text(k, '→ ' + s, x + 20, y + 46 * (i + 1), 34, 'red', t + 0.5 + i * 0.4, t + 0.9 + i * 0.4));
  under(h, 'red', t + 0.45, t + 0.6);
}
// tjek: spørgsmål skrives under replik qId, tænke-ur på pausen, svaret skrives under replik aId
function tjek(k, sporg, svar, qId, aId, o = {}) {
  const q = BP.L(qId), s = BP.L(aId);
  const h = bubble(k, 'Tjek dig selv', 200, 120, 58, 'green', q.start - 0.1, q.start + 1.0);
  const lines = Array.isArray(sporg) ? sporg : [sporg];
  lines.forEach((sp, i) => text(k, sp, 200, 220 + i * 56, 42, 'blue', q.start + 0.9 + i * 0.6, Math.min(q.end, q.start + 2.4 + i * 0.8)));
  clock(k, 1110, 300, q.end + 0.1, s.start - 0.1);
  text(k, 'pause og tænk', 1110, 375, 32, 'blue', q.end + 0.1, q.end + 0.8, { align: 'center' });
  const sl = Array.isArray(svar) ? svar : [svar];
  const y0 = 220 + lines.length * 56 + 60;
  sl.forEach((sv, i) => text(k, sv, 200, y0 + i * 56, 42, 'green', s.start + 0.2 + i * 0.7, Math.min(s.end, s.start + 1.6 + i * 0.9)));
  return h;
}
function slut(k, kilde, naeste, id) {
  const L = BP.L(id), t = L.start;
  bubble(k, 'Kort sagt', 200, 140, 64, 'blue', t - 0.1, t + 0.9);
  const kd = kilde.split(' · '), dy = Math.max(0, kd.length - 2) * 40;
  kd.forEach((kl, i) => text(k, (i ? '' : 'Kilde: ') + kl, i ? 290 : 200, 640 - dy + i * 40, 30, 'black', t + 0.4 + i * 0.6, t + 1.2 + i * 0.6));
  if (naeste) {
    const tn = /(^|\s)næste([\s.,:]|$)/i.test(L.text) ? BP.wt(id, 'næste') - 0.15 : L.start + (L.end - L.start) * 0.6;
    const n = text(k, 'Næste: ' + naeste, 200, 570 - dy, 38, 'red', tn, tn + 1.1);
    under(n, 'red', tn + 1.05, tn + 1.25);
  }
}

// formel fra bogen (eller en regneregel) i en boks med nummeret bagved: formel(k, '18-2', 'T = ...', x, y, size, a, b)
// x, y = tekstens start/grundlinje; a = boksen tegnes, teksten skrives fra a + 0.3 til b
function formel(k, nr, s, x, y, size, a, b, col = 'blue') {
  const bb = Math.max(b, a + 0.9);
  const it = text(k, s, x, y, size, col, a + 0.3, bb);
  const w = it.w + 44, h = size * 1.55;
  box(k, x - 22, y - size * 1.08, w, h, col, a, a + 0.35, { sa: bb, sb: bb + 0.5 });
  if (nr) text(k, '(' + nr + ')', x + w - 4, y, Math.round(size * 0.68), 'black', a + 0.15, a + 0.5);
  return it;
}
Object.assign(BP, { img, line, arrow, dot, text, bubble, hatch, box, rect, strike, ring, under, endX, startX, frac, matrix, capacitor, inductor, motorSym,
  wire, resistor, source, ground, node, mesh, curArrow, flow, clock, goto, titel, seFoerst, tjek, slut, ink,
  beam, pin, roller, wall, distLoad, moment, axes, plot, graf, dobbeltpil, dashed, formel });

// ---------------------------------------------------------------- rendering
function drawStroke(ctx, S, p1, p0 = 0) {
  const n = S.P.length; if (n < 2) return;
  const i0 = Math.floor(p0 * (n - 1)), i1 = Math.max(i0 + 1, Math.round(p1 * (n - 1)));
  ctx.beginPath();
  for (let i = i0; i <= i1; i++) { const w = S.Wd[i] / 2; ctx.lineTo(S.P[i][0] + S.N[i][0] * w, S.P[i][1] + S.N[i][1] * w); }
  for (let i = i1; i >= i0; i--) { const w = S.Wd[i] / 2; ctx.lineTo(S.P[i][0] - S.N[i][0] * w, S.P[i][1] - S.N[i][1] * w); }
  ctx.closePath(); ctx.fill();
  if (p0 === 0) { ctx.beginPath(); ctx.arc(S.P[0][0], S.P[0][1], S.Wd[0] * 0.62 + 0.5, 0, TAU); ctx.fill(); }
  for (const g of S.gl) if (g >= i0 && g <= i1) { ctx.beginPath(); ctx.arc(S.P[g][0], S.P[g][1], S.Wd[g] * 0.55, 0, TAU); ctx.fill(); }
}
function drawHatch(ctx, it, prog) {
  const n = it.segs.length, kk = prog * n, full = Math.floor(kk);
  ctx.strokeStyle = ink(it.col, it.alpha); ctx.lineWidth = it.w * 1.5 + 0.8; ctx.lineCap = 'round';
  ctx.beginPath();
  for (let i = 0; i < Math.min(n, full + 1); i++) {
    const [x0, y0, x1, y1] = it.segs[i], f = i < full ? 1 : kk - full;
    ctx.moveTo(x0, y0); ctx.lineTo(x0 + (x1 - x0) * f, y0 + (y1 - y0) * f);
  }
  ctx.stroke();
}
function drawRuns(ctx, runs, x, y, size, kant) {
  for (const r of runs) {
    const s = r.m ? size * 0.62 : size, dy = r.m === 1 ? size * 0.2 : r.m === 2 ? -size * 0.42 : 0;
    ctx.font = RFONT(r, s); ctx.fillText(r.t, x, y + dy); if (kant) ctx.strokeText(r.t, x, y + dy); x += ctx.measureText(r.t).width;
  }
}
function drawText(ctx, it, t) {
  const p = win(t, it.a, it.b);
  ctx.save(); ctx.translate(it.x, it.y); ctx.rotate(it.rot);
  if (it.font === 'hand') {
    ctx.beginPath(); ctx.rect(it.x0 - 14, -it.size * 1.4, (it.w + 28) * p + 2, it.size * 2.2); ctx.clip();
    const kf = it.col === 'blue' ? 'black' : it.col; ctx.fillStyle = ink(kf, 0.96); ctx.strokeStyle = ink(kf, 0.96); ctx.lineWidth = Math.max(1, it.size * 0.032); ctx.lineJoin = 'round'; drawRuns(ctx, it.runs, it.x0, 0, it.size, true);
    if (it.bold) { drawRuns(ctx, it.runs, it.x0 + 1.3, 0.4, it.size); drawRuns(ctx, it.runs, it.x0 + 0.5, -0.9, it.size); }
  } else {
    ctx.beginPath(); ctx.rect(it.x0 - 10, -it.size * 1.4, (it.w + 20) * p + 1, it.size * 2.2); ctx.clip(); ctx.font = BUB(it.size); ctx.fillStyle = ink(it.col === 'blue' ? 'black' : it.col, 0.95); ctx.fillText(it.s, it.x0, 0);
  }
  ctx.restore();
}
let FIBRE = null;
function fibre() {
  if (FIBRE) return FIBRE;
  const S = 512, c = H.layer(S, S), g = c.getContext('2d'), nz = H.makeNoise(3);
  for (let y = 0; y < S; y += 2) for (let x = 0; x < S; x += 2) {
    const v = nz.fbm2(x * 0.02, y * 0.02, 3) * 0.5 + nz.n2(x * 0.35, y * 0.09) * 0.5;
    g.fillStyle = v > 0 ? `rgba(255,255,250,${v * 0.16})` : `rgba(120,98,60,${-v * 0.07})`;
    g.fillRect(x, y, 2, 2);
  }
  return (FIBRE = c);
}
// margin-doodles (blå kuglepen, spores igen og igen)
const SHAPES = [
  () => { const o = []; for (let a = 0; a <= 5 * PI; a += 0.15) { const r = 2 + 1.9 * a; o.push([Math.cos(a) * r, Math.sin(a) * r]); } return [o]; },
  () => { const o = []; for (let i = 0; i <= 10; i++) { const r = i % 2 ? 12 : 30, a = -PI / 2 + i * PI / 5; o.push([Math.cos(a) * r, Math.sin(a) * r]); } return [o]; },
  () => [[[10, -32], [-10, 3], [5, 3], [-10, 32], [14, -6], [-1, -6], [12, -32], [10, -32]]],
  () => [[[-22, -8], [8, -8], [8, 22], [-22, 22], [-22, -8]], [[-12, -18], [18, -18], [18, 12], [8, 22]], [[-22, -8], [-12, -18]], [[8, -8], [18, -18]]],
  () => [[[-32, 0], [-20, 0], [-15, -12], [-5, 12], [5, -12], [15, 12], [20, 0], [32, 0]]],
  () => { const o = []; for (let x = -32; x <= 32; x += 2) o.push([x, -14 * Math.sin(x / 32 * TAU)]); return [o]; },
];
function buildDoodles() {
  const seen = new Set(), list = [];
  for (const d of DOODLES) if (!seen.has(d.k)) { seen.add(d.k); list.push(d); }
  return list.map((d, di) => {
    const y = SEC * d.k + 150 + (di % 3) * 170, kind = SHAPES[(d.k * 2 + 1) % SHAPES.length], passes = [];
    for (let p = 0; p < 5; p++) {
      const r = H.rng(500 + di * 10 + p), ox = r.range(-1.6, 1.6), oy = r.range(-1.6, 1.6);
      const polys = kind().map((pl) => mkStroke(pl.map(([a, b]) => [58 + a + ox, y + b + oy]), 1.7, 600 + di * 10 + p, 1.1));
      passes.push({ polys, a: d.t0 + 0.4 + p * 2.6, b: d.t0 + 1.5 + p * 2.6 });
    }
    return { y, passes };
  });
}
let DOOD = [];

// ---------------------------------------------------------------- klasseværelset
// Alt her regner i en ramme på 1600 x 900 (samme som billederne fra Blender). Tavlens skriveflade er sektionens 1280 x 720.
const RW = 1600, RH = 900, TS = 0.9169, TX = 38.5, TY0 = 127.7; // sektion -> ramme: X = TX + x*TS, Y = TY0 + y*TS
const HJEM = 1429; // lærerens plads ved siden af tavlen (anker for tale-billederne)
let ARK = [], BGI = null, KL = null;
const billede = (src, alt) => new Promise((res) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => { if (alt) { const j = new Image(); j.onload = () => res(j); j.onerror = () => res(null); j.src = alt; } else res(null); }; i.src = src; });
async function hentKlasse() {
  const d = BP.KLASSE || 'klasse/'; KL = window.KLASSE;
  const r = await Promise.all([billede(d + 'bg.jpg')].concat(Array.from({ length: KL.ark }, (_, k) => billede(d + 'a' + k + '.webp', d + 'a' + k + '.png'))));
  BGI = r[0]; ARK = r.slice(1);
}
const mix = (a, b, u) => a + (b - a) * u, blod = (u) => { u = clamp(u); return u * u * (3 - 2 * u); };

// ---------------------------------------------------------------- lærerens plan: hvor er kridtet, og hvornår skriver han?
const HZ = 30; let TIP = [], KROP = [], SKR = [], SEKT = [], ORD = [], SLUTT = 0;
function kridtspids(it, t) { // spidsens sted på siden (hele rullen) til tid t
  const p = win(t, it.a, it.b);
  if (it.k === 'line') { const i = Math.min(it.S.P.length - 1, Math.round(p * (it.S.P.length - 1))); return it.S.P[i]; }
  if (it.k === 'dot') return [it.x, it.y];
  if (it.k === 'hatch') { const s = it.segs[Math.min(it.segs.length - 1, Math.floor(p * it.segs.length))]; return s ? [s[2], s[3]] : null; }
  if (it.k === 'text') { const lx = it.x0 + it.w * p, ly = -it.size * (0.32 + 0.26 * Math.sin(p * Math.max(3, it.s.length) * 5)), c = Math.cos(it.rot), s = Math.sin(it.rot); return [it.x + lx * c - ly * s, it.y + lx * s + ly * c]; }
  return null;
}
function planlaeg(D) {
  SLUTT = D; const N = Math.ceil(D * HZ) + 2, raa = new Array(N).fill(null);
  // sektionsskift: fra kameranøglerne
  SEKT = []; let k0 = 0; SEKT.push({ t: -1, k: 0 });
  for (const c of CAM) { const k = Math.round((c[2] - 360) / SEC); if (k !== k0) { SEKT.push({ t: Math.max(0, c[0] - 0.9), k }); k0 = k; } }
  const L = ITEMS.filter((i) => i.k !== 'img' && !(i.k === 'line' && i.col === 'green' && i.w === 5 && i.pts && i.pts.length === 3)) /* fluebenet kommer af sig selv, så læreren kan træde til side */.slice().sort((a, b) => a.a - b.a);
  for (const it of L) for (let n = Math.max(0, Math.floor(it.a * HZ)); n <= Math.min(N - 1, Math.ceil(it.b * HZ)); n++) { const q = kridtspids(it, n / HZ); if (q) raa[n] = [TX + q[0] * TS, TY0 + (q[1] - SEC * Math.floor((q[1] + 30) / SEC)) * TS]; }
  // skrivetider: huller under 1,7 s er bare en pause med armen
  SKR = []; for (let n = 0; n < N; n++) if (raa[n]) { const l = SKR[SKR.length - 1]; if (l && n / HZ - l[1] < 1.7) l[1] = n / HZ; else SKR.push([n / HZ, n / HZ]); }
  // spids uden huller (blød flytning mellem to streger)
  let s = raa.findIndex(Boolean); if (s < 0) { raa.fill([700, 400]); s = 0; }
  for (let n = 0; n < s; n++) raa[n] = raa[s];
  for (let n = s; n < N; n++) if (!raa[n]) { let e = n; while (e < N && !raa[e]) e++; const A = raa[n - 1], Z = raa[e] || A, m = e - n + 1; for (let q = n; q < e; q++) { const u = blod((q - n + 1) / m); raa[q] = [mix(A[0], Z[0], u), mix(A[1], Z[1], u) - Math.sin(u * PI) * Math.min(16, m)]; } n = e; }
  const glat = (P, r) => { const o = [], w = 2 * r + 1; let x = 0, y = 0; const g = (n) => P[Math.max(0, Math.min(N - 1, n))]; for (let q = -r; q <= r; q++) { x += g(q)[0]; y += g(q)[1]; } for (let n = 0; n < N; n++) { o.push([x / w, y / w]); x += g(n + r + 1)[0] - g(n - r)[0]; y += g(n + r + 1)[1] - g(n - r)[1]; } return o; };
  TIP = glat(raa, 1); KROP = glat(glat(raa, 11), 9);
  ORD = []; for (const id of VO.order) for (const w of VO.lines[id].words) ORD.push([w[1], w[2], w[0]]);
}
const vaerdi = (P, t) => { const f = clamp(t, 0, SLUTT) * HZ, n = Math.min(P.length - 2, Math.floor(f)), u = f - n; return [mix(P[n][0], P[n + 1][0], u), mix(P[n][1], P[n + 1][1], u)]; };
const tilf = (n) => { const x = Math.sin(n * 91.17 + 4.7) * 43758.5; return x - Math.floor(x); };
function taler(t) { let a = 0, b = ORD.length - 1; while (a <= b) { const m = (a + b) >> 1; if (ORD[m][1] < t) a = m + 1; else if (ORD[m][0] > t) b = m - 1; else return m; } return -1; }

// ---------------------------------------------------------------- læreren
function klip(ctx, navn, dx, dy) { const r = KL.s[navn].r, im = ARK[r[0]]; if (im) ctx.drawImage(im, r[1], r[2], r[3], r[4], r[5] + dx, r[6] + dy, r[3], r[4]); }
const ZN = 14, SPIDSY = []; 
function skriver(ctx, tip, krop) {
  if (!SPIDSY.length) for (let i = 0; i < ZN; i++) SPIDSY.push(KL.s['w' + String(i).padStart(2, '0')].tip[1]);
  let b = 0; for (let i = 1; i < ZN; i++) if (Math.abs(SPIDSY[i] - krop[1]) < Math.abs(SPIDSY[b] - krop[1])) b = i;
  const e = KL.s['w' + String(b).padStart(2, '0')], r = e.r, im = ARK[r[0]]; if (!im) return;
  const bx = krop[0] - e.tip[0], hx = clamp(tip[0] - krop[0], -110, 90), hy = clamp(tip[1] - e.tip[1], -130, 130); // hånden når lidt ud fra kroppens plads
  const x0 = r[5], xs = e.sk[0], xh = e.tip[0] + 34, W = r[3]; // strimler fra hånd til skulder forskydes, resten står stille
  const vaegt = (x) => (x <= xh ? 1 : x >= xs ? 0 : 1 - blod((x - xh) / (xs - xh)));
  const d = 6; let u = 0;
  while (x0 + u < xs && u < W) {
    const w = Math.min(d, W - u), a = vaegt(x0 + u), z = vaegt(x0 + u + w), X = x0 + u + bx + hx * a, B = Math.max(0.5, x0 + u + w + bx + hx * z - X), over = Math.min(1, W - u - w);
    ctx.save(); ctx.transform(1, hy * (z - a) / B, 0, 1, X, r[6] + hy * a); ctx.drawImage(im, r[1] + u, r[2], w + over, r[4], 0, 0, B * (w + over) / w, r[4]); ctx.restore(); u += w;
  }
  if (u < W) ctx.drawImage(im, r[1] + u, r[2], W - u, r[4], x0 + u + bx, r[6], W - u, r[4]);
}
function staar(ctx, t, x, fra, til) { // vendt mod klassen: gestus + mund + blink
  const e = KL.s.h0, dx = x - e.an[0], w = taler(t), inde = blod(Math.min((t - fra) / 0.5, (til - t) / 0.45));
  // gestus: hver replik får sin egen, bygget op og ned i takt med talen
  let id = 0; for (const o of VO.order) if (VO.lines[o].start <= t) id++; const L = VO.lines[VO.order[Math.max(0, id - 1)]], q = tilf(id * 3 + 1), u = L ? clamp((t - L.start) / Math.max(0.6, L.end - L.start)) : 1, puls = Math.pow(Math.sin(PI * clamp(u)), 0.6);
  const vip = 0.12 * Math.sin(t * 5.1) + 0.08 * Math.sin(t * 7.7 + 1), a = inde * clamp(puls * (q < 0.6 ? 0.78 : 0.95) + (puls > 0.3 ? vip : 0)), n = Math.round(a * 7), navn = n ? (q < 0.6 ? 'h' : 'p') + n : 'h0';
  const aande = Math.sin(t * 1.7) * 1.3; klip(ctx, navn, dx, aande);
  let m = 0; if (w >= 0) { const s = Math.floor((t - ORD[w][0]) / 0.13), v = tilf(w * 7 + s * 3); m = (t > ORD[w][1] - 0.05 && t - ORD[w][0] > 0.12) ? 1 : v < 0.18 ? 0 : v < 0.42 ? 1 : v < 0.66 ? 2 : v < 0.84 ? 3 : 4; }
  const bl = (t * 0.29 + 0.13 * Math.sin(t * 0.21)) % 1 < 0.042; if (bl) m = m > 1 ? 6 : 5;
  const h = KL.s['m' + m], nx = h.an[0] + dx, ny = h.an[1] - 60 + aande, rot = 0.022 * Math.sin(t * 0.9) + (w >= 0 ? 0.016 * Math.sin(t * 3.3) : 0) - (navn[0] === 'p' ? 0.03 * a : 0);
  ctx.save(); ctx.translate(nx, ny); ctx.rotate(rot); ctx.translate(-nx, -ny); klip(ctx, 'm' + m, dx, aande + (w >= 0 ? Math.sin(t * 6.1) * 0.8 : 0)); ctx.restore();
}
const VEND = 0.62; // s: vende sig og gå
function laerer(ctx, t) {
  let n = -1; for (let i = 0; i < SKR.length; i++) if (t >= SKR[i][0] - 0.12) n = i;
  const nu = SKR[n], naeste = SKR[n + 1], K = vaerdi(KROP, t), gang = (tt) => vaerdi(KROP, tt)[0] + 268; // kroppens midte = spids + 268
  const plads = (x) => klip.bind(null, ctx);
  if (nu && t <= nu[1] + 0.18) { skriver(ctx, vaerdi(TIP, t), K); return; }
  const fra = nu ? nu[1] + 0.18 : -9, til = naeste ? naeste[0] - 0.12 : 1e9;
  const drej = (u, x) => { const i = Math.max(0, Math.min(4, Math.floor(u * 5))), e = KL.s['v' + i]; klip(ctx, 'v' + i, x - e.an[0], -Math.abs(Math.sin(u * PI * 2)) * 7); };
  if (nu && t < fra + VEND) { const u = (t - fra) / VEND; drej(u, mix(gang(nu[1]), HJEM, blod(u))); return; }
  if (naeste && t > til - VEND) { const u = (til - t) / VEND; drej(u, mix(gang(naeste[0]), HJEM, blod(u))); return; }
  staar(ctx, t, HJEM, fra + VEND, til - VEND);
}

// ---------------------------------------------------------------- kridtlaget
let PRSEK = {}, FAST = null, FN = -1, FK = -1, KLAG = null, KORN = null, SKY = null;
function korn() { // kridtets porer: små huller, der sidder fast på tavlen
  const c = H.layer(512, 512), g = c.getContext('2d'), im = g.createImageData(512, 512), nz = H.makeNoise(5), r = H.rng(21);
  for (let y = 0; y < 512; y++) for (let x = 0; x < 512; x++) { const v = nz.n2(x * 0.42, y * 0.42) * 0.6 + nz.n2(x * 0.11 + 9, y * 0.13) * 0.35 + (r() - 0.5) * 0.7, i = (y * 512 + x) * 4; im.data[i + 3] = 255 * clamp((v - 0.12) * 1.5, 0, 0.74); }
  g.putImageData(im, 0, 0); return c;
}
function tegnItem(ctx, it, t) {
  if (it.k === 'line') { ctx.fillStyle = ink(it.col, it.alpha); drawStroke(ctx, it.S, win(t, it.a, it.b)); }
  else if (it.k === 'text') drawText(ctx, it, t);
  else if (it.k === 'hatch') drawHatch(ctx, it, win(t, it.a, it.b));
  else if (it.k === 'img') drawImg(ctx, it, t);
  else if (it.k === 'dot') { ctx.fillStyle = ink(it.col); ctx.beginPath(); ctx.arc(it.x, it.y, it.r, 0, TAU); ctx.fill(); }
}
const slutTid = (it) => it.b + (it.font === 'bubble' ? 0.75 : 0);
const iSek = (it, k) => { const y = (it.bb[1] + it.bb[3]) / 2; return y >= SEC * k - 30 && y < SEC * (k + 1) - 30; };
function tegnDyn(ctx, t) {
  for (const d of DYN) {
    if (t < d.a || t >= d.b) continue;
    if (d.k === 'flow') {
      const S = d.S, off = ((t - d.a) * d.rate * d.gap) % d.gap, fade = Math.min(1, (t - d.a) / 0.3, (d.b - t) / 0.3); ctx.fillStyle = ink(d.col, 0.95 * fade); let i = 0;
      for (let s = off; s < S.L; s += d.gap) { while (i < S.len.length - 1 && S.len[i + 1] < s) i++; const n = S.len[i + 1] === undefined ? S.len[i] : S.len[i + 1], u = (s - S.len[i]) / Math.max(1e-6, n - S.len[i]), A = S.P[i], Z = S.P[Math.min(i + 1, S.P.length - 1)]; ctx.beginPath(); ctx.arc(A[0] + (Z[0] - A[0]) * u, A[1] + (Z[1] - A[1]) * u, d.r, 0, TAU); ctx.fill(); }
    } else if (d.k === 'clock') {
      const u = win(t, d.a, d.b), an = -PI / 2 + u * TAU; ctx.strokeStyle = ink('red', 0.95); ctx.lineWidth = 3.4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(d.x, d.y); ctx.lineTo(d.x + Math.cos(an) * 22, d.y + Math.sin(an) * 22); ctx.stroke();
      ctx.fillStyle = ink('red', 0.3); ctx.beginPath(); ctx.moveTo(d.x, d.y); ctx.arc(d.x, d.y, 26, -PI / 2, an); ctx.closePath(); ctx.fill();
    }
  }
}
function kridt(k, t, q) { // hele tavlens kridt for sektion k til tid t -> lærred; q = billedpunkter pr. sektionsenhed
  const w = Math.round(1280 * q), h = Math.round(720 * q);
  if (!KLAG || KLAG.width !== w) { KLAG = H.layer(w, h); FAST = H.layer(w, h); FK = -1; KORN = KORN || korn(); }
  const L = PRSEK[k] || (PRSEK[k] = ITEMS.filter((i) => iSek(i, k)).sort((a, b) => slutTid(a) - slutTid(b))), f = FAST.getContext('2d'), stil = (g) => g.setTransform(q, 0, 0, q, 0, -SEC * k * q);
  let klar = 0; while (klar < L.length && slutTid(L[klar]) <= t) klar++;
  if (FK !== k || klar < FN) { f.setTransform(1, 0, 0, 1, 0, 0); f.clearRect(0, 0, w, h); FK = k; FN = 0; }
  stil(f); for (; FN < klar; FN++) tegnItem(f, L[FN], 1e9);
  const g = KLAG.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, w, h); g.drawImage(FAST, 0, 0);
  stil(g); for (let i = klar; i < L.length; i++) if (L[i].a <= t) tegnItem(g, L[i], t); tegnDyn(g, t);
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'destination-out'; g.fillStyle = g.createPattern(KORN, 'repeat'); g.fillRect(0, 0, w, h); g.globalCompositeOperation = 'source-over';
  return KLAG;
}
const VISK = 0.75;
function explainer(ctx, Wd, Hd, t) {
  let s = 0; for (let i = 0; i < SEKT.length; i++) if (t >= SEKT[i].t) s = i;
  const S = SEKT[s], visk = s && t < S.t + VISK, k = visk ? SEKT[s - 1].k : S.k;
  // kameraet: roligt, lidt tættere på, når der skrives
  let naer = 0; for (const w of SKR) naer = Math.max(naer, Math.min(blod((t - w[0] + 0.9) / 1.6), blod((w[1] + 1.1 - t) / 1.6)));
  const z = 1 + 0.15 * naer + 0.003 * Math.sin(t * 0.37), cx = mix(800, 640, naer) + 3 * Math.sin(t * 0.23), cy = mix(450, 462, naer), sk = Wd / RW * z;
  const ox = Math.min(0, Math.max(Wd - RW * sk, Wd / 2 - cx * sk)), oy = Math.min(0, Math.max(Hd - RH * sk, Hd / 2 - cy * sk));
  ctx.setTransform(sk, 0, 0, sk, ox, oy); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.imageSmoothingQuality = 'high';
  if (BGI) ctx.drawImage(BGI, 0, 0, RW, RH); else { ctx.fillStyle = '#17352c'; ctx.fillRect(0, 0, RW, RH); }
  const lag = kridt(k, visk ? S.t : t, Wd / RW * TS * 1.15), bw = 1280 * TS, bh = 720 * TS;
  if (visk) { // tavlen viskes ren fra venstre
    const u = blod((t - S.t) / VISK), n = 24; for (let i = 0; i < n; i++) { const a = clamp((i / n - u * 1.3 + 0.3) / 0.3); if (a <= 0) continue; ctx.globalAlpha = 0.96 * a; ctx.drawImage(lag, i * lag.width / n, 0, lag.width / n, lag.height, TX + i * bw / n, TY0, bw / n + 0.4, bh); }
  } else { ctx.globalAlpha = 0.96; ctx.drawImage(lag, TX, TY0, bw, bh); }
  ctx.globalAlpha = 1; laerer(ctx, t); ctx.setTransform(1, 0, 0, 1, 0, 0);
}

BP.OPT = BP.OPT || {};

// ---------------------------------------------------------------- afspiller
let BUILD = null;
BP.scene = (opts, fn) => { HEADER = opts.header || ''; GRAESK = !!opts.graesk; BUILD = fn; };
// Forbered scenen på et lærred: returnerer { render(t), DURATION, ready }. Bruges af BP.start (byg/render) og af
// webafspilleren (afspiller.js, BP.live), som tegner videoen live i browseren synkront med lyden.
BP.prepare = function (vo, cv) {
  VO = vo;
  const ctx = cv.getContext('2d'), DURATION = VO.duration;
  const render = (t) => { ctx.setTransform(1, 0, 0, 1, 0, 0); explainer(ctx, cv.width, cv.height, clamp(t, 0, DURATION)); };
  const ready = (async () => {
    try { await Promise.all([BUB(80), HAND(40)].map((f) => document.fonts.load(f, 'AaÆØÅæøå09µΩ,'))); await document.fonts.ready; } catch (e) { /* tegn alligevel */ }
    await Promise.all(Object.entries(BP.IMG || {}).map(([n, src]) => new Promise((res) => {
      const im = new Image(); im.onload = () => { IMGS[n] = im; res(); }; im.onerror = res; im.src = src; })));
    await hentKlasse();
    camKey(0, 0);
    BUILD(BP);
    CAM.sort((a, b) => a[0] - b[0]);
    DOODLES.unshift({ k: 0, t0: 0 });
    planlaeg(DURATION);
    render(0);
    return true;
  })();
  return { render, DURATION, ready };
};
BP.start = function (vo) { return; 
  const P = BP.prepare(vo, document.getElementById('cv')), render = P.render, DURATION = P.DURATION;
  window.seek = render; window.DURATION = DURATION;

  const $ = (id) => document.getElementById(id);
  let playing = false, clock0 = 0, t0 = 0, curT = 0, audio = null;
  const fmt = (t) => `${Math.floor(t / 60)}:${(t % 60).toFixed(1).padStart(4, '0')}`;
  const nowT = () => (audio ? audio.currentTime : playing ? t0 + (performance.now() - clock0) / 1000 : curT);
  const play = () => { if (playing) return; playing = true; $('play').textContent = '❚❚ Pause'; if (curT >= DURATION - 0.05) seekTo(0); if (audio) { audio.currentTime = curT; audio.play(); } else { t0 = curT; clock0 = performance.now(); } };
  const pause = () => { if (!playing) return; playing = false; $('play').textContent = '▶ Afspil'; curT = nowT(); if (audio) audio.pause(); };
  const seekTo = (t) => { curT = clamp(t, 0, DURATION); if (audio) audio.currentTime = curT; t0 = curT; clock0 = performance.now(); render(curT); };
  const tick = () => {
    if (playing) { curT = nowT(); if (curT >= DURATION) { if ($('loop').checked) seekTo(0); else { curT = DURATION; pause(); } } render(curT); }
    $('scrub').value = Math.round(curT / DURATION * 1000); $('time').textContent = fmt(curT);
    requestAnimationFrame(tick);
  };
  $('play').onclick = () => (playing ? pause() : play());
  $('scrub').oninput = (e) => seekTo(e.target.value / 1000 * DURATION);
  const useAudio = (src, name) => { const a = new Audio(); a.preload = 'auto'; a.src = src; a.addEventListener('loadedmetadata', () => { pause(); audio = a; $('voname').textContent = name; seekTo(curT); }, { once: true }); };
  $('vo').onchange = (e) => { const f = e.target.files[0]; if (f) useAudio(URL.createObjectURL(f), f.name); };
  addEventListener('dragover', (e) => e.preventDefault());
  addEventListener('drop', (e) => { e.preventDefault(); const f = [...e.dataTransfer.files].find((x) => x.type.startsWith('audio')); if (f) useAudio(URL.createObjectURL(f), f.name); });
  addEventListener('keydown', (e) => { if (e.code === 'Space') { e.preventDefault(); playing ? pause() : play(); } });

  window.READY = P.ready.then(() => { useAudio(VO.audio, VO.audio); requestAnimationFrame(tick); return true; });
};
})();

// kid.js: Tusindfryd-eksempelvideoer (Ballpoint-motoren, men til børn i 0.–3. klasse).
// Én video = titelkort med Snuse → et regnet eksempel i små trin → "Prøv selv" med tænkepause → "Nu er det din tur".
// Brug: TFK.video({ header }, (K) => { K.titel(...); K.side('replik'); K.skriv(...); ... })
// Tider: 'replik' = replikkens start, ['replik', 'ord'] = ordets start (n'te forekomst som 3. element), tal = sekunder.
(function () {
'use strict';
const TFK = (window.TFK = {});
TFK.video = (meta, fn) => BP.scene({ header: meta.header || 'Mimbro' }, (B) => {
  const { L, wt, we, text, bubble, line, arrow, dot, ring, under, box, hatch, ell, dashed, strike, PI, TAU } = B;
  const S = (id) => L(id).start, E = (id) => L(id).end;
  const T = (x) => (typeof x === 'number' ? x : Array.isArray(x) ? wt(x[0], x[1], x[2] || 0) : S(x));
  const TE = (x) => (typeof x === 'number' ? x : Array.isArray(x) ? we(x[0], x[1], x[2] || 0) : E(x));
  let sec = 0;
  const K = { B, S, E, T, TE, PI, TAU };
  K.k = () => sec;
  K.side = (id) => { sec++; B.goto(id, sec); return sec; };

  // ---------------------------------------------------------------- tekst
  const dur = (s) => Math.min(2.4, 0.35 + String(s).length * 0.075);
  K.skriv = (s, x, y, size, col, fra, til, o = {}) => { const a = T(fra), b = til != null ? TE(til) : a + dur(s); return text(sec, String(s), x, y, size, col || 'blue', a, Math.max(b, a + 0.25), o); };
  K.stor = (s, x, y, size, col, fra, til, o = {}) => { const a = T(fra), b = til != null ? TE(til) : a + 0.9; return bubble(sec, String(s), x, y, size, col || 'blue', a, Math.max(b, a + 0.3), o); };
  K.ring = (it, fra, col = 'red') => { const a = T(fra); ring(it, col, a, a + 0.6); };
  K.under = (it, fra, col = 'red') => { const a = T(fra); under(it, col, a, a + 0.4); };
  K.streg = (it, fra, col = 'red') => { const a = T(fra); strike(it, a, a + 0.4, col); };
  K.ramme = (x, y, w, h, fra, col = 'green') => { const a = T(fra); box(sec, x, y, w, h, col, a, a + 0.7); };
  K.pil = (p, q, fra, col = 'red', d = 0.5) => { const a = T(fra); arrow(sec, [p, q], col, 3.4, a, a + d, 16); };
  K.linje = (pts, fra, col = 'blue', w = 3.2, d = 0.5) => { const a = T(fra); line(sec, pts, col, w, a, a + d); };
  K.stiplet = (p, q, fra, col = 'red', d = 0.8) => { const a = T(fra); dashed(sec, p, q, col, a, a + d); };
  K.prik = (x, y, r, col, fra) => dot(sec, x, y, r, col || 'blue', T(fra));
  K.kryds = (x, y, s, fra, col = 'red') => { const a = T(fra); line(sec, [[x - s, y - s], [x + s, y + s]], col, 4, a, a + 0.2); line(sec, [[x + s, y - s], [x - s, y + s]], col, 4, a + 0.2, a + 0.4); };
  K.flueben = (x, y, s, fra) => { const a = T(fra); line(sec, [[x - s, y], [x - s * 0.3, y + s * 0.7], [x + s, y - s * 0.9]], 'green', 5, a, a + 0.45); };

  // ---------------------------------------------------------------- Snuse (pindsvinet)
  K.snuse = (x, y, s, fra, k = sec, glad = true) => {
    const a = T(fra), P = (px, py) => [x + px * s, y + py * s];
    line(k, ell(x, y, 70 * s, 48 * s, PI, 2 * PI), 'black', 3, a, a + 0.5);
    const z = [];
    for (let j = 0; j <= 16; j++) { const an = PI + 0.08 + j * (0.74 * PI / 16), r = j % 2 ? 1.3 : 1.0; z.push([x + Math.cos(an) * 70 * s * r, y + Math.sin(an) * 48 * s * r]); }
    line(k, z, 'black', 2.6, a + 0.4, a + 1.2);
    line(k, ell(x + 62 * s, y - 16 * s, 32 * s, 22 * s, PI * 0.6, PI * 2.45), 'black', 2.8, a + 1.1, a + 1.5);
    dot(k, x + 92 * s, y - 20 * s, 7 * s, 'red', a + 1.5);
    dot(k, x + 66 * s, y - 25 * s, 4.2 * s, 'black', a + 1.55);
    if (glad) line(k, [P(68, -8), P(76, -3), P(86, -8)], 'black', 2.2, a + 1.6, a + 1.75);
    line(k, [P(-40, 2), P(-46, 14)], 'black', 2.6, a + 1.7, a + 1.8);
    line(k, [P(30, 2), P(36, 14)], 'black', 2.6, a + 1.8, a + 1.9);
    line(k, [P(-100, 16), P(120, 17)], 'green', 2.4, a + 1.9, a + 2.3);
  };
  K.taleboble = (s, x, y, w, fra, k = sec) => {
    const a = T(fra), h = 74;
    line(k, [[x, y], [x + w, y + 2], [x + w - 2, y + h], [x + 60, y + h], [x + 30, y + h + 30], [x + 40, y + h], [x + 2, y + h - 2], [x, y]], 'blue', 2.8, a, a + 0.6);
    text(k, s, x + w / 2, y + 50, 36, 'blue', a + 0.5, a + 0.5 + dur(s), { align: 'center' });
  };

  // ---------------------------------------------------------------- kort
  K.titel = (titel, id, underTitel) => {
    const a = S(id);
    bubble(0, titel, 640, 290, titel.length > 22 ? 62 : titel.length > 15 ? 74 : 88, 'blue', a, a + 1.3, { align: 'center', rot: -0.012 });
    text(0, underTitel || 'Se et eksempel', 640, 380, 40, 'red', a + 1.0, a + 1.8, { align: 'center' });
    if (!meta.stor) K.snuse(540, 585, 1.35, a + 0.6, 0);
  };
  K.proev = (sporg, svar, qId, aId) => {
    const q = L(qId), s = L(aId), X = 130, ls = Array.isArray(sporg) ? sporg : [sporg], sl = Array.isArray(svar) ? svar : [svar];
    const st = (l, maks, bred) => Math.max(50, Math.min(maks, Math.floor(bred / (0.57 * Math.max.apply(null, l.map((x) => String(x).length))))));
    const a = st(ls, ls.length > 1 ? 76 : 88, 860), b = st(sl, sl.length > 1 ? 80 : 96, 1000), h = a * 1.28, g = b * 1.28;
    bubble(sec, 'Prøv selv!', X, 120, 66, 'green', q.start - 0.1, q.start + 1.0);
    ls.forEach((sp, i) => text(sec, sp, X, 180 + a * 0.8 + i * h, a, 'black', q.start + 0.8 + i * 0.7, Math.min(q.end, q.start + 2.4 + i * 0.9)));
    B.clock(sec, 1110, 270, q.end + 0.1, s.start - 0.1);
    text(sec, 'tænk dig om', 1110, 365, 42, 'blue', q.end + 0.1, q.end + 0.8, { align: 'center' });
    const y0 = 180 + a * 0.8 + ls.length * h + 24 + b * 0.55;
    sl.forEach((sv, i) => text(sec, sv, X, y0 + i * g, b, 'green', s.start + 0.1 + i * 0.8, Math.min(s.end + 0.3 * i, s.start + 1.2 + i * 0.95)));
    K.flueben(Math.min(1180, X + String(sl[0]).length * b * 0.54 + 92), y0 - b * 0.35, 30, s.end - 0.3);
  };
  K.slut = (id, linjer) => {
    const a = S(id);
    bubble(sec, 'Nu er det din tur!', 640, 200, 74, 'blue', a - 0.1, a + 1.2, { align: 'center', rot: -0.01 });
    (linjer || []).forEach((s, i) => text(sec, s, 640, 300 + i * 60, 44, 'black', a + 1.0 + i * 0.6, a + 1.8 + i * 0.6, { align: 'center' }));
    if (meta.stor) return;
    K.snuse(560, 600, 0.95, a + 0.5, sec);
    K.taleboble('Du kan godt!', 760, 420, 300, a + 2.2, sec);
  };

  // ---------------------------------------------------------------- ting at tælle
  K.aeble = (x, y, r, fra, col = 'red') => {
    const a = T(fra);
    line(sec, ell(x, y, r, r * 0.92, -PI / 2 + 0.25, 1.5 * PI + 0.2), col, 3, a, a + 0.3);
    hatch(sec, ell(x, y, r * 0.82, r * 0.74), col, a + 0.25, a + 0.5, { gap: 7 });
    line(sec, [[x, y - r * 0.85], [x + 4, y - r * 1.35]], 'black', 3, a + 0.3, a + 0.38);
    line(sec, [[x + 4, y - r * 1.2], [x + r * 0.6, y - r * 1.45], [x + 6, y - r * 1.05]], 'green', 2.6, a + 0.38, a + 0.48);
  };
  // n prikker/æbler i rækker á 5 (som en tælleramme)
  K.raekke = (n, x, y, fra, o = {}) => {
    const a = T(fra), g = o.gap || 62, per = o.per || 5, step = o.step ?? 0.22, out = [];
    for (let i = 0; i < n; i++) {
      const cx = x + (i % per) * g + (i % per >= 5 ? 18 : 0), cy = y + Math.floor(i / per) * g, t = a + i * step;
      if (o.form === 'prik') dot(sec, cx, cy, o.r || 15, o.col || 'blue', t); else K.aeble(cx, cy, o.r || 22, t, o.col || 'red');
      out.push([cx, cy, t]);
    }
    return out;
  };
  K.tael = (pts, fra, step = 0.45, col = 'black') => pts.forEach(([x, y], i) => text(sec, String(i + 1), x, y + 52, 28, col, T(fra) + i * step, T(fra) + i * step + 0.3, { align: 'center' }));

  // ---------------------------------------------------------------- tallinje
  K.tallinje = (x0, x1, y, min, max, step, fra, o = {}) => {
    const a = T(fra), n = Math.round((max - min) / step), dx = (x1 - x0) / n, every = o.hver || 1, X = (v) => x0 + (v - min) / step * dx;
    arrow(sec, [[x0 - 20, y], [x1 + 40, y]], 'black', 3, a, a + 0.6, 16);
    for (let i = 0; i <= n; i++) {
      const t = a + 0.5 + i * (o.fart ?? 0.06);
      line(sec, [[x0 + i * dx, y - 14], [x0 + i * dx, y + 14]], 'black', 2.4, t, t + 0.08);
      if (i % every === 0) text(sec, String(min + i * step), x0 + i * dx, y + 52, o.size || 30, 'black', t, t + 0.25, { align: 'center' });
    }
    return X;
  };
  K.hop = (xa, xb, y, fra, col = 'red', label, d = 0.6) => {
    const a = T(fra), h = Math.min(70, 18 + Math.abs(xb - xa) * 0.35), pts = xb > xa ? ell((xa + xb) / 2, y - 6, (xb - xa) / 2, h, PI, 2 * PI) : ell((xa + xb) / 2, y - 6, (xa - xb) / 2, h, 2 * PI, PI);
    arrow(sec, pts, col, 3, a, a + d, 13);
    if (label) text(sec, label, (xa + xb) / 2, y - h - 18, 30, col, a + d * 0.6, a + d + 0.3, { align: 'center' });
  };

  // ---------------------------------------------------------------- figurer
  const ngon = (cx, cy, r, n, rot = -PI / 2) => Array.from({ length: n + 1 }, (_, i) => [cx + Math.cos(rot + i * TAU / n) * r, cy + Math.sin(rot + i * TAU / n) * r]);
  K.figur = (type, cx, cy, s, fra, col = 'blue', o = {}) => {
    const a = T(fra), d = o.d || 0.9, F = (pts) => { line(sec, pts, col, 3.6, a, a + d); if (o.fyld) hatch(sec, pts.slice(0, -1), o.fyld, a + d * 0.8, a + d + 0.5, { gap: 9 }); };
    const R = (w, h) => [[cx - w / 2, cy - h / 2], [cx + w / 2, cy - h / 2], [cx + w / 2, cy + h / 2], [cx - w / 2, cy + h / 2], [cx - w / 2, cy - h / 2]];
    const sh = {
      cirkel: () => F(ell(cx, cy, s, s)), trekant: () => F(ngon(cx, cy + s * 0.15, s * 1.1, 3)), kvadrat: () => F(R(s * 1.6, s * 1.6)),
      rektangel: () => F(R(s * 2.4, s * 1.3)), femkant: () => F(ngon(cx, cy, s, 5)), sekskant: () => F(ngon(cx, cy, s, 6)),
      rettrekant: () => F([[cx - s, cy - s], [cx - s, cy + s], [cx + s, cy + s], [cx - s, cy - s]]),
      parallelogram: () => F([[cx - s * 0.6, cy - s * 0.7], [cx + s * 1.4, cy - s * 0.7], [cx + s * 0.6, cy + s * 0.7], [cx - s * 1.4, cy + s * 0.7], [cx - s * 0.6, cy - s * 0.7]]),
      terning: () => { const w = s * 1.4, o2 = s * 0.55; line(sec, R(w, w).map(([x, y]) => [x - o2 / 2, y + o2 / 2]), col, 3.4, a, a + d * 0.5); line(sec, [[cx - w / 2 - o2 / 2, cy - w / 2 + o2 / 2], [cx - w / 2 + o2 / 2, cy - w / 2 - o2 / 2], [cx + w / 2 + o2 / 2, cy - w / 2 - o2 / 2], [cx + w / 2 + o2 / 2, cy + w / 2 - o2 / 2], [cx + w / 2 - o2 / 2, cy + w / 2 + o2 / 2]], col, 3.4, a + d * 0.5, a + d); line(sec, [[cx + w / 2 - o2 / 2, cy - w / 2 + o2 / 2], [cx + w / 2 + o2 / 2, cy - w / 2 - o2 / 2]], col, 3.4, a + d, a + d + 0.15); const hb = [cx - w / 2 + o2 / 2, cy + w / 2 - o2 / 2]; dashed(sec, hb, [cx - w / 2 + o2 / 2, cy - w / 2 - o2 / 2], col, a + d + 0.15, a + d + 0.5, 9); dashed(sec, hb, [cx + w / 2 + o2 / 2, cy + w / 2 - o2 / 2], col, a + d + 0.15, a + d + 0.5, 9); dashed(sec, hb, [cx - w / 2 - o2 / 2, cy + w / 2 + o2 / 2], col, a + d + 0.15, a + d + 0.5, 9); },
      kasse: () => { const w = s * 2.2, h = s * 1.1, o2 = s * 0.55; line(sec, R(w, h).map(([x, y]) => [x - o2 / 2, y + o2 / 2]), col, 3.4, a, a + d * 0.5); line(sec, [[cx - w / 2 - o2 / 2, cy - h / 2 + o2 / 2], [cx - w / 2 + o2 / 2, cy - h / 2 - o2 / 2], [cx + w / 2 + o2 / 2, cy - h / 2 - o2 / 2], [cx + w / 2 + o2 / 2, cy + h / 2 - o2 / 2], [cx + w / 2 - o2 / 2, cy + h / 2 + o2 / 2]], col, 3.4, a + d * 0.5, a + d); line(sec, [[cx + w / 2 - o2 / 2, cy - h / 2 + o2 / 2], [cx + w / 2 + o2 / 2, cy - h / 2 - o2 / 2]], col, 3.4, a + d, a + d + 0.15); },
      kugle: () => { line(sec, ell(cx, cy, s, s), col, 3.6, a, a + d); dashed(sec, [cx - s, cy], [cx + s, cy], col, a + d, a + d + 0.4, 9); line(sec, ell(cx, cy, s, s * 0.28, 0, PI), col, 2.4, a + d, a + d + 0.4); },
      cylinder: () => { line(sec, ell(cx, cy - s, s * 0.8, s * 0.25), col, 3.4, a, a + d * 0.4); line(sec, [[cx - s * 0.8, cy - s], [cx - s * 0.8, cy + s]], col, 3.4, a + d * 0.4, a + d * 0.6); line(sec, ell(cx, cy + s, s * 0.8, s * 0.25, 0, PI), col, 3.4, a + d * 0.6, a + d * 0.85); line(sec, [[cx + s * 0.8, cy + s], [cx + s * 0.8, cy - s]], col, 3.4, a + d * 0.85, a + d); },
      kegle: () => { line(sec, [[cx - s * 0.8, cy + s], [cx, cy - s * 1.2], [cx + s * 0.8, cy + s]], col, 3.4, a, a + d * 0.6); line(sec, ell(cx, cy + s, s * 0.8, s * 0.25, 0, PI), col, 3.4, a + d * 0.6, a + d); dashed(sec, [cx - s * 0.8, cy + s], [cx + s * 0.8, cy + s], col, a + d, a + d + 0.3, 8); },
      pyramide: () => { line(sec, [[cx - s, cy + s * 0.7], [cx + s * 0.6, cy + s * 0.9], [cx + s * 1.1, cy + s * 0.4], [cx, cy - s * 1.1], [cx - s, cy + s * 0.7]], col, 3.4, a, a + d * 0.7); line(sec, [[cx, cy - s * 1.1], [cx + s * 0.6, cy + s * 0.9]], col, 3.4, a + d * 0.7, a + d); },
    };
    sh[type]();
  };
  // hjørner som prikker, så man kan tælle dem
  K.hjoerner = (pts, fra, col = 'red', step = 0.55) => pts.forEach(([x, y], i) => { const t = T(fra) + i * step; dot(sec, x, y, 9, col, t); text(sec, String(i + 1), x + 16, y - 12, 28, col, t, t + 0.25); });
  K.ngon = ngon;

  // ---------------------------------------------------------------- ur
  K.ur = (cx, cy, r, h, m, fra, viser) => {
    const a = T(fra), vt = viser != null ? T(viser) : a + 1.6;
    line(sec, ell(cx, cy, r, r), 'black', 3.6, a, a + 0.6);
    for (let i = 1; i <= 12; i++) { const an = -PI / 2 + i * TAU / 12; text(sec, String(i), cx + Math.cos(an) * r * 0.78, cy + Math.sin(an) * r * 0.78 + r * 0.09, Math.round(r * 0.2), 'black', a + 0.5 + i * 0.05, a + 0.6 + i * 0.05, { align: 'center' }); }
    const ha = -PI / 2 + ((h % 12) + m / 60) * TAU / 12, ma = -PI / 2 + m * TAU / 60;
    line(sec, [[cx, cy], [cx + Math.cos(ha) * r * 0.5, cy + Math.sin(ha) * r * 0.5]], 'red', 7, vt, vt + 0.4);
    line(sec, [[cx, cy], [cx + Math.cos(ma) * r * 0.78, cy + Math.sin(ma) * r * 0.78]], 'blue', 4.5, vt + 0.4, vt + 0.8);
    dot(sec, cx, cy, 7, 'black', vt + 0.8);
  };

  // ---------------------------------------------------------------- gitter og felter
  K.gitter = (x, y, R, C, s, fra, col = 'gray') => {
    const a = T(fra);
    for (let r = 0; r <= R; r++) line(sec, [[x, y + r * s], [x + C * s, y + r * s]], col, 1.8, a + r * 0.04, a + r * 0.04 + 0.3, { wob: 0.3 });
    for (let c = 0; c <= C; c++) line(sec, [[x + c * s, y], [x + c * s, y + R * s]], col, 1.8, a + 0.2 + c * 0.04, a + 0.5 + c * 0.04, { wob: 0.3 });
  };
  K.felter = (x, y, s, cells, fra, col = 'blue', step = 0.12) => cells.forEach(([r, c], i) => { const t = T(fra) + i * step; hatch(sec, [[x + c * s + 3, y + r * s + 3], [x + (c + 1) * s - 3, y + r * s + 3], [x + (c + 1) * s - 3, y + (r + 1) * s - 3], [x + c * s + 3, y + (r + 1) * s - 3]], col, t, t + 0.3, { gap: 6, w: 2.2, alpha: 0.8 }); });

  // ---------------------------------------------------------------- penge
  K.moent = (x, y, v, fra, r = 38) => {
    const a = T(fra), guld = v >= 10;
    line(sec, ell(x, y, r, r), guld ? 'red' : 'gray', 3.4, a, a + 0.35);
    line(sec, ell(x, y, r - 7, r - 7), guld ? 'red' : 'gray', 1.6, a + 0.3, a + 0.5);
    text(sec, String(v), x, y + 12, v >= 10 ? 32 : 36, 'black', a + 0.4, a + 0.6, { align: 'center' });
  };
  K.seddel = (x, y, v, fra) => { const a = T(fra); box(sec, x, y, 170, 84, 'green', a, a + 0.5); text(sec, v + ' kr.', x + 85, y + 56, 40, 'green', a + 0.4, a + 0.8, { align: 'center' }); };

  // ---------------------------------------------------------------- søjler
  K.soejler = (x, yBund, labels, vals, enhed, fra, o = {}) => {
    const a = T(fra), bw = o.bw || 90, gap = o.gap || 40, max = Math.max(...vals), H = o.h || 330, sc = H / (o.max || max);
    arrow(sec, [[x - 10, yBund], [x + labels.length * (bw + gap) + 30, yBund]], 'black', 2.6, a, a + 0.5, 14);
    arrow(sec, [[x, yBund + 10], [x, yBund - H - 40]], 'black', 2.6, a + 0.2, a + 0.7, 14);
    for (let v = 0; v <= (o.max || max); v += (o.trin || 1)) { const yy = yBund - v * sc; line(sec, [[x - 8, yy], [x + 8, yy]], 'black', 2, a + 0.6, a + 0.7); text(sec, String(v), x - 16, yy + 9, 24, 'black', a + 0.6, a + 0.8, { align: 'right' }); }
    labels.forEach((l, i) => {
      const bx = x + gap + i * (bw + gap), t = a + 0.9 + i * 0.5, h = vals[i] * sc;
      line(sec, [[bx, yBund], [bx, yBund - h], [bx + bw, yBund - h], [bx + bw, yBund]], o.cols ? o.cols[i] : 'blue', 3.2, t, t + 0.4);
      hatch(sec, [[bx + 3, yBund - h + 3], [bx + bw - 3, yBund - h + 3], [bx + bw - 3, yBund], [bx + 3, yBund]], o.cols ? o.cols[i] : 'blue', t + 0.3, t + 0.6, { gap: 10 });
      text(sec, l, bx + bw / 2, yBund + 40, 30, 'black', t + 0.2, t + 0.5, { align: 'center' });
    });
    return (i) => [x + gap + i * (bw + gap) + bw / 2, yBund - vals[i] * sc];
  };

  // ---------------------------------------------------------------- stil op (kolonne)
  K.kolonne = (nums, op, xr, y, size, fra, o = {}) => {
    const a = T(fra), cw = size * 0.66, lh = size * 1.15, out = [];
    nums.forEach((n, i) => { const s = String(n); s.split('').forEach((c, j) => out.push(text(sec, c, xr - (s.length - 1 - j) * cw, y + i * lh, size, 'blue', a + i * 0.7 + j * 0.12, a + i * 0.7 + j * 0.12 + 0.2, { align: 'center' }))); });
    const w = Math.max(...nums.map((n) => String(n).length)) + 1;
    text(sec, op, xr - (w - 1) * cw - cw * 0.35, y + (nums.length - 1) * lh, size, 'blue', a + nums.length * 0.7, a + nums.length * 0.7 + 0.2, { align: 'center' });
    line(sec, [[xr - w * cw - cw * 0.4, y + (nums.length - 1) * lh + size * 0.35], [xr + cw * 0.6, y + (nums.length - 1) * lh + size * 0.35]], 'blue', 3.2, a + nums.length * 0.7 + 0.2, a + nums.length * 0.7 + 0.5);
    // cifferpladser: x for plads p (0 = enere)
    return { x: (p) => xr - p * cw, y: y + nums.length * lh, cw, lh };
  };

  // ---------------------------------------------------------------- til de større elever (4.–9. klasse, meta.stor)
  // Brøk med brøkstreg, midt i (x, y)
  K.brok = (t, n, x, y, size, col, fra) => {
    const a = T(fra), len = Math.max(String(t).length, String(n).length), w = len * size * (len > 5 ? 0.225 : len > 3 ? 0.24 : 0.34) + size * 0.22;
    text(sec, String(t), x, y - size * 0.22, size, col, a, a + 0.35, { align: 'center' });
    line(sec, [[x - w, y], [x + w, y]], col, 3.4, a + 0.35, a + 0.55);
    text(sec, String(n), x, y + size * 0.98, size, col, a + 0.55, a + 0.9, { align: 'center' });
  };
  // Stang delt i n lige store dele, hvoraf k er farvet
  K.stang = (x, y, w, h, n, k, fra, col = 'blue') => {
    const a = T(fra), d = w / n;
    line(sec, [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]], 'black', 3, a, a + 0.5);
    for (let i = 1; i < n; i++) line(sec, [[x + i * d, y], [x + i * d, y + h]], 'black', 2.2, a + 0.5 + i * 0.05, a + 0.6 + i * 0.05);
    for (let i = 0; i < k; i++) hatch(sec, [[x + i * d + 4, y + 4], [x + (i + 1) * d - 4, y + 4], [x + (i + 1) * d - 4, y + h - 4], [x + i * d + 4, y + h - 4]], col, a + 0.7 + i * 0.12, a + 1 + i * 0.12, { gap: 9 });
  };
  // Koordinatsystem: nulpunkt (ox, oy), s px pr. enhed; giver funktionen (x, y) → [px, py]
  K.akser = (ox, oy, s, xm, ym, fra, o = {}) => { // o.yt: hvad én enhed op ad y-aksen er værd
    const a = T(fra);
    for (let i = Math.ceil(xm[0]); i <= xm[1]; i++) if (i) line(sec, [[ox + i * s, oy - ym[0] * s], [ox + i * s, oy - ym[1] * s]], 'gray', 1.2, a + 0.5, a + 0.8, { wob: 0.2 });
    for (let j = Math.ceil(ym[0]); j <= ym[1]; j++) if (j) line(sec, [[ox + xm[0] * s, oy - j * s], [ox + xm[1] * s, oy - j * s]], 'gray', 1.2, a + 0.5, a + 0.8, { wob: 0.2 });
    arrow(sec, [[ox + xm[0] * s - 8, oy], [ox + xm[1] * s + 26, oy]], 'black', 3, a, a + 0.4, 14);
    arrow(sec, [[ox, oy - ym[0] * s + 8], [ox, oy - ym[1] * s - 26]], 'black', 3, a + 0.2, a + 0.6, 14);
    for (let i = 1; i <= xm[1]; i++) text(sec, String(i), ox + i * s, oy + 30, 24, 'black', a + 0.7, a + 0.9, { align: 'center' });
    for (let j = 1; j <= ym[1]; j++) text(sec, String(j * (o.yt || 1)), ox - 14, oy - j * s + 9, 24, 'black', a + 0.7, a + 0.9, { align: 'right' });
    text(sec, 'x', ox + xm[1] * s + 40, oy + 10, 32, 'black', a + 0.8, a + 1); text(sec, 'y', ox + 18, oy - ym[1] * s - 14, 32, 'black', a + 0.8, a + 1);
    return (x, y) => [ox + x * s, oy - y * s];
  };
  // Ret vinkel (kvadrat i hjørnet): dx, dy = retning ind i figuren
  K.ret = (x, y, dx, dy, fra, s = 26) => { const a = T(fra); line(sec, [[x + dx * s, y], [x + dx * s, y + dy * s], [x, y + dy * s]], 'red', 2.8, a, a + 0.3); };

  fn(K);
});
})();
