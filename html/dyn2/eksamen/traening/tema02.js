/* tema02.js · DYN2 tema 02: Skive og slidset led. 10 opgaver (3 let, 4 mellem, 3 svær), nr. 10 er eksamens-tvilling. */
(function () {
'use strict';
var r = String.raw, PI = Math.PI;

/* formler brugt i løsningerne: [tex, navn, bogreference] */
Object.assign(FORM, {
  d2_ROL:  [r`v_O=\omega r,\qquad a_O=\alpha r`, 'Rulning uden glidning: centrets fart og acceleration', 'MA-DYN2 Kinematik III, slide 3'],
  d2_VP:   [r`\boldsymbol v=\boldsymbol\omega\times\boldsymbol r_P`, 'Hastighed af et punkt på et legeme, der drejer om et fast punkt', '(16-9) s. 334'],
  d2_V16:  [r`\boldsymbol v_B=\boldsymbol v_A+\boldsymbol\omega\times\boldsymbol r_{B/A}`, 'Relativ hastighed mellem to punkter på samme stive legeme', '(16-16) s. 358'],
  d2_A19:  [r`\boldsymbol a_B=\boldsymbol a_A+\boldsymbol\alpha\times\boldsymbol r_{B/A}-\omega^2\boldsymbol r_{B/A}`, 'Relativ acceleration mellem to punkter på samme stive legeme', '(16-19) s. 382'],
  d2_V26:  [r`\boldsymbol v_A=\boldsymbol v_B+\boldsymbol\Omega\times\boldsymbol r_{A/B}+(\boldsymbol v_{A/B})_{xyz}`, 'Hastighed i roterende referencesystem', '(16-26) s. 397'],
  d2_A29:  [r`\boldsymbol a_A=\boldsymbol a_B+\dot{\boldsymbol\Omega}\times\boldsymbol r_{A/B}+\boldsymbol\Omega\times(\boldsymbol\Omega\times\boldsymbol r_{A/B})+2\boldsymbol\Omega\times(\boldsymbol v_{A/B})_{xyz}+(\boldsymbol a_{A/B})_{xyz}`, 'Acceleration i roterende referencesystem (med Coriolis)', '(16-29) s. 398'],
  d2_DOT:  [r`\boldsymbol a\cdot\boldsymbol b=a_xb_x+a_yb_y,\qquad \boldsymbol a\cdot\boldsymbol b=0\ \text{hvis}\ \boldsymbol a\perp\boldsymbol b`, 'Skalarprodukt: den del af en vektor, der ligger i en bestemt retning', 'vektorregning, jf. MA-DYN2 Kinematik VI, slide 2'],
  d2_CROSS:[r`\boldsymbol k\times\boldsymbol i=\boldsymbol j,\quad \boldsymbol k\times\boldsymbol j=-\boldsymbol i,\qquad \boldsymbol k\times(a\boldsymbol i+b\boldsymbol j)=-b\boldsymbol i+a\boldsymbol j`, 'Kryds med k drejer en vektor 90° mod uret', 'jf. (16-9) s. 334'],
  d2_PYT:  [r`\Delta x^2+\Delta y^2=L^2`, 'Pythagoras: afstanden mellem to punkter (3-4-5-trekanter)', 'geometri, jf. MA-DYN2 Kinematik VI, slide 2']
});

/* ---------- fælles regning: skive (ruller mod venstre) + pind A i slidset led BC med drejepunkt B i jordhøjde ---------- */
function K(p) {
  var R = p.R, h = p.h, w = p.w, al = p.al, L = p.L, H = R + h, o = {};
  o.gR = R; o.gh = h; o.gw = w; o.gal = al; o.gL = L; o.H = H;
  o.vOx = -w * R; o.aOx = -al * R;
  o.vAx = -w * H; o.aAx = -al * H; o.aAy = -w * w * h;
  o.wh = w * h; o.alh = al * h; o.w2h = w * w * h;
  o.dy = H - (p.hb || 0);
  o.dx = L > o.dy ? Math.sqrt(L * L - o.dy * o.dy) : NaN;
  o.ux = o.dx / L; o.uy = o.dy / L; o.nx = -o.uy; o.ny = o.ux;
  o.vn = o.vAx * o.nx; o.vrel = o.vAx * o.ux;
  o.W = o.vn / L;
  o.an = o.aAx * o.nx + o.aAy * o.ny; o.au = o.aAx * o.ux + o.aAy * o.uy;
  o.cor = 2 * o.W * o.vrel; o.Wd = (o.an - o.cor) / L; o.uden = o.an / L;
  o.arel = o.au + o.W * o.W * L; o.W2L = o.W * o.W * L;
  o.aA = Math.sqrt(o.aAx * o.aAx + o.aAy * o.aAy);
  o.vrela = Math.abs(o.vrel); o.vna = Math.abs(o.vn);
  o.aAxa = Math.abs(o.aAx); o.aAya = Math.abs(o.aAy);
  o.vAxa = Math.abs(o.vAx); o.vOa = Math.abs(o.vOx); o.aOa = Math.abs(o.aOx);
  o.cora = Math.abs(o.cor); o.ana = Math.abs(o.an); o.uden_a = Math.abs(o.uden);
  return o;
}

function k(x) { return String(+(+x).toFixed(3)).replace('.', ','); }
function kl(x) { return (+x).toFixed(2).replace('.', ','); }
function sb(a, b) { return a + '<tspan baseline-shift="sub" font-size="11">' + b + '</tspan>'; }
function mark(id, col) { return '<marker id="' + id + '" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="' + col + '"/></marker>'; }
function head(id) { return '<svg viewBox="0 0 560 260" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="15"><defs>' + mark(id + 'm', '#5a6b7d') + mark(id + 'r', '#d63a3a') + mark(id + 'b', '#0a7fc2') + '</defs>'; }
function tx(x, y, s, col, anc, sz) { return '<text x="' + x + '" y="' + y + '" fill="' + (col || '#14202d') + '"' + (anc ? ' text-anchor="' + anc + '"' : '') + (sz ? ' font-size="' + sz + '"' : '') + '>' + s + '</text>'; }
function ln(x1, y1, x2, y2, col, w, extra) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + col + '" stroke-width="' + w + '" ' + (extra || '') + '/>'; }
function ground(y) { var s = ln(10, y, 550, y, '#14202d', 2); for (var x = 20; x < 545; x += 16) s += ln(x, y, x - 9, y + 9, '#5a6b7d', 1); return s; }
function arcCCW(cx, cy, rr, id) { return '<path d="M' + cx + ' ' + (cy - rr) + ' A' + rr + ' ' + rr + ' 0 1 0 ' + (cx + rr) + ' ' + cy + '" fill="none" stroke="#0a7fc2" stroke-width="2.5" marker-end="url(#' + id + 'b)"/>'; }
function arr(x1, y1, x2, y2, id, c) { var col = c === 'r' ? '#d63a3a' : c === 'm' ? '#5a6b7d' : '#0a7fc2'; return ln(x1, y1, x2, y2, col, c === 'm' ? 1.5 : 3, 'marker-end="url(#' + id + (c || 'b') + ')"'); }
function slotBar(x1, y1, x2, y2) { return ln(x1, y1, x2, y2, '#14202d', 14, 'stroke-linecap="round"') + ln(x1, y1, x2, y2, '#eef6fc', 9, 'stroke-linecap="round"'); }

/* hjul alene (opg. 1-3) */
function figHjul(id, o) {
  var s = 230, cx = 280, gy = 225, cy = gy - o.R * s, rp = o.R * s, g = head(id) + ground(gy);
  g += '<circle cx="' + cx + '" cy="' + cy + '" r="' + rp + '" fill="#eef6fc" stroke="#14202d" stroke-width="2"/>';
  g += '<circle cx="' + cx + '" cy="' + cy + '" r="4" fill="#14202d"/>' + tx(cx + 10, cy + 22, 'O');
  var a = 40 * PI / 180, ex = cx + rp * Math.cos(a), ey = cy + rp * Math.sin(a);
  g += arr(cx, cy, ex - 2, ey - 2, id, 'm') + tx(ex + 8, ey + 12, 'r = ' + kl(o.R) + ' m', '#5a6b7d', 'start', 14);
  if (o.h) {
    var ay = cy - o.h * s;
    g += '<circle cx="' + cx + '" cy="' + ay + '" r="6" fill="#14202d"/>' + tx(cx + 10, ay - 6, 'A');
    g += ln(cx, cy - 6, cx, ay + 8, '#5a6b7d', 1.5, 'marker-start="url(#' + id + 'm)" marker-end="url(#' + id + 'm)"') + tx(cx + 8, (cy + ay) / 2 + 5, 'h = ' + kl(o.h) + ' m', '#5a6b7d', 'start', 13);
  }
  g += arcCCW(cx, cy, 17, id);
  g += arr(cx - 6, cy + 38, cx - 70, cy + 38, id) + tx(cx - 40, cy + 30, sb('v', 'O'), '#0a7fc2', 'middle');
  g += tx(cx, gy + 28, 'kontaktpunkt (står stille)', '#5a6b7d', 'middle', 13);
  var L = []; L.push('ω = ' + k(o.w) + ' rad/s'); if (o.al != null) L.push('α = ' + k(o.al) + ' rad/s²'); L.push('(begge mod uret)');
  L.forEach(function (t, i) { g += tx(20, 30 + i * 22, t, '#0a7fc2', 'start', 15); });
  return g + '</svg>';
}

/* slids alene (opg. 4-6): drejepunkt B, led BC i vinklen th (grader) */
function figSlot(id, o) {
  var Bx = 100, By = 215, Lp = 145, th = o.th * PI / 180, c = Math.cos(th), s = Math.sin(th);
  var Ax = Bx + Lp * c, Ay = By - Lp * s, Cx = Bx + 1.45 * Lp * c, Cy = By - 1.45 * Lp * s, g = head(id);
  g += '<path d="M' + Bx + ' ' + By + ' l-14 24 h28z" fill="#eef6fc" stroke="#14202d" stroke-width="2"/>';
  g += slotBar(Bx, By, Cx, Cy);
  g += '<circle cx="' + Bx + '" cy="' + By + '" r="5" fill="#14202d"/>' + tx(Bx - 24, By - 10, 'B') + tx(Cx + 12, Cy - 4, 'C');
  g += '<circle cx="' + Ax + '" cy="' + Ay + '" r="7" fill="#14202d"/>' + tx(Ax + 14, Ay + 22, 'A');
  g += ln(Bx, By, Bx + 130, By, '#5a6b7d', 1, 'stroke-dasharray="5 4"');
  var a1 = 60, ex = Bx + a1 * c, ey = By - a1 * s;
  g += '<path d="M' + (Bx + a1) + ' ' + By + ' A' + a1 + ' ' + a1 + ' 0 0 0 ' + ex + ' ' + ey + '" fill="none" stroke="#5a6b7d" stroke-width="1.5"/>';
  g += tx(Bx + a1 + 10, By - 8, 'θ = ' + k(o.th) + '°', '#5a6b7d', 'start', 14);
  if (o.AB) g += tx(o.th < 45 ? Bx + 32 : (Bx + Ax) / 2 + 26 * s, o.th < 45 ? By + 22 : (By + Ay) / 2 + 26 * c, 'AB = ' + kl(o.AB) + ' m', '#14202d', 'start', 14);
  if (o.Om) g += tx(Bx - 70, By + 40, 'Ω = ' + k(o.Om) + ' rad/s (mod uret)', '#0a7fc2', 'start', 14);
  if (o.vA) g += arr(Ax - 10, Ay, Ax - 95, Ay, id) + tx(Ax - 52, Ay - 18, sb('v', 'A') + ' = ' + k(o.vA) + ' m/s', '#0a7fc2', 'middle');
  if (o.vrel) g += arr(Ax + 9 * c, Ay - 9 * s, Ax + 54 * c, Ay - 54 * s, id, 'r') + tx(Ax + 31 * c + 16, Ay - 31 * s + 4, sb('v', 'rel') + ' = ' + k(o.vrel) + ' m/s', '#d63a3a', 'start');
  (o.lines || []).forEach(function (t, i) { g += tx(400, 30 + i * 22, t, '#14202d', 'start', 14); });
  return g + '</svg>';
}

/* skive + slidset led, i målestok (opg. 7-10) */
function figKombi(id, o) {
  var s = 175, Bx = 50, gy = 225, H = o.R + o.h, dy = H, dx = Math.sqrt(o.L * o.L - dy * dy);
  var Ax = Bx + dx * s, Ay = gy - dy * s, Cx = Bx + 1.25 * (Ax - Bx), Cy = gy - 1.25 * (gy - Ay), cy = gy - o.R * s, rp = o.R * s;
  var g = head(id) + ground(gy);
  g += '<circle cx="' + Ax + '" cy="' + cy + '" r="' + rp + '" fill="#eef6fc" stroke="#14202d" stroke-width="2"/>';
  g += slotBar(Bx, gy, Cx, Cy);
  g += '<path d="M' + Bx + ' ' + gy + ' l-12 20 h24z" fill="#eef6fc" stroke="#14202d" stroke-width="2"/>';
  g += '<circle cx="' + Bx + '" cy="' + gy + '" r="5" fill="#14202d"/>' + tx(Bx + 10, gy - 12, 'B') + tx(Cx + 8, Cy - 4, 'C');
  g += '<circle cx="' + Ax + '" cy="' + cy + '" r="4" fill="#14202d"/>' + tx(Ax + 10, cy + 20, 'O');
  g += ln(Ax, cy, Ax, Ay, '#14202d', 2);
  g += '<circle cx="' + Ax + '" cy="' + Ay + '" r="6" fill="#14202d"/>' + tx(Ax + 12, Ay + 4, 'A');
  g += arcCCW(Ax, cy, 16, id);
  g += arr(Ax - 4, cy + 36, Ax - 64, cy + 36, id) + tx(Ax - 34, cy + 30, sb('v', 'O'), '#0a7fc2', 'middle');
  g += tx(Math.max(Ax - 20, 190), gy + 28, 'ruller uden at glide', '#5a6b7d', 'start', 13);
  var L = ['r = ' + kl(o.R) + ' m', 'OA = ' + kl(o.h) + ' m', 'AB = ' + kl(o.L) + ' m', 'ω = ' + k(o.w) + ' rad/s', 'α = ' + k(o.al) + ' rad/s²', '(mod uret)'];
  L.forEach(function (t, i) { g += tx(440, 30 + i * 22, t, i > 2 ? '#0a7fc2' : '#14202d', 'start', 14); });
  g += tx(Bx + 30, gy + 34, 'B i jordhøjde', '#5a6b7d', 'start', 13);
  return g + '</svg>';
}

/* ---------- fælles løsning til opg. 8 og 10 (hele eksamensopgaven) ---------- */
function losFuld() {
  return [
  { h: 'Skiven: centrets hastighed og acceleration', f: 'd2_ROL',
    hv: r`Skiven ruller uden at glide, så kontaktpunktet står stille et øjeblik. Så er centrets fart $\omega r$ og dets acceleration $\alpha r$. Skiven drejer mod uret og ruller derfor mod venstre ($-\boldsymbol i$).`,
    s: r`$$\boldsymbol v_O=-\omega r\,\boldsymbol i=-«gw|:3»\cdot«gR|:3»\,\boldsymbol i=«vOx|:3»\,\boldsymbol i\ \text{m/s}$$ $$\boldsymbol a_O=-\alpha r\,\boldsymbol i=-«gal|:3»\cdot«gR|:3»\,\boldsymbol i=«aOx|:3»\,\boldsymbol i\ \text{m/s}^2$$` },
  { h: 'Pinden A er fast på skiven: hastighed', f: ['d2_V16', 'd2_CROSS'],
    hv: r`A sidder fast på skiven, altså på samme stive legeme som O. Derfor må vi bruge (16-16) fra O til A. (Det må vi <i>ikke</i> for leddet BC, for A er ikke fast på BC.) A ligger lige over O: $\boldsymbol r_{A/O}=h\,\boldsymbol j$ med $h=«gh|:3»$ m.`,
    s: r`$$\boldsymbol v_A=\boldsymbol v_O+\omega\boldsymbol k\times h\boldsymbol j=«vOx|:3»\,\boldsymbol i+«gw|:3»\cdot«gh|:3»\,(\boldsymbol k\times\boldsymbol j)=«vOx|:3»\,\boldsymbol i-«wh|:3»\,\boldsymbol i=«vAx|:3»\,\boldsymbol i\ \text{m/s}$$`,
    r: r`Kryds-reglen: $\boldsymbol k\times\boldsymbol j=-\boldsymbol i$. Pinden bevæger sig altså hurtigere end centret, fordi den sidder højere oppe.`,
    n: r`Tjek: kontaktpunktet er i ro, og A ligger $r+h=«H|:3»$ m over det. Farten er $\omega\cdot«H|:3»=«vAxa|:3»$ m/s ✓` },
  { h: 'Pinden A: acceleration', f: 'd2_A19',
    hv: r`Samme legeme, samme begrundelse. Leddene er centrets acceleration, tangentialleddet $\alpha\times r$ og normalleddet $-\omega^2 r$ (peger ind mod centrum, altså nedad).`,
    s: r`$$\boldsymbol a_A=«aOx|:3»\,\boldsymbol i+«gal|:3»\boldsymbol k\times«gh|:3»\boldsymbol j-«gw|:3»^2\cdot«gh|:3»\,\boldsymbol j$$ $$\boldsymbol a_A=«aOx|:3»\,\boldsymbol i-«alh|:3»\,\boldsymbol i-«w2h|:3»\,\boldsymbol j=«aAx|:3»\,\boldsymbol i+«aAy|:3»\,\boldsymbol j\ \text{m/s}^2$$` },
  { h: 'Geometri: hvor ligger A i forhold til B?', f: ['d2_PYT', 'd2_CROSS'],
    hv: r`B ligger i samme højde som kontaktpunktet (jordhøjde), så A ligger $r+h$ over B. Længden $AB$ er givet, så Pythagoras giver det vandrette stykke. Vi skal bruge enhedsvektoren $\boldsymbol u$ langs slidsen og $\boldsymbol n=\boldsymbol k\times\boldsymbol u$ vinkelret på den, så vi kan dele alt op i "langs" og "på tværs".`,
    s: r`$$\Delta y=«gR|:3»+«gh|:3»=«dy|:3»\ \text{m},\qquad \Delta x=\sqrt{«gL|:3»^2-«dy|:3»^2}=«dx|:3»\ \text{m}$$ $$\boldsymbol u=\frac{\boldsymbol r_{A/B}}{AB}=«ux|:3»\,\boldsymbol i+«uy|:3»\,\boldsymbol j,\qquad \boldsymbol n=\boldsymbol k\times\boldsymbol u=«nx|:3»\,\boldsymbol i+«ny|:3»\,\boldsymbol j$$`,
    r: r`Kvadratrod: $\Delta x^2=L^2-\Delta y^2$, træk roden. Enhedsvektor: del hver komponent med længden. Kryds med $\boldsymbol k$: $-b\boldsymbol i+a\boldsymbol j$.`,
    n: r`Tjek: $\boldsymbol u\cdot\boldsymbol n=0$ og begge har længden 1.` },
  { h: 'Hastighed: roterende referencesystem på BC', f: 'd2_V26',
    hv: r`Pinden glider i slidsen, så den er ikke fast på BC. Derfor lægger vi et system $xyz$ fast på BC med origo i B, som drejer med $\boldsymbol\Omega=\omega_{BC}\boldsymbol k$. B står stille, så $\boldsymbol v_B=\boldsymbol 0$. Tænk på en myre, der kravler langs en roterende plade: myrens fart er pladens fart under den plus myrens egen fart hen ad pladen.`,
    s: r`$$\boldsymbol v_A=\underbrace{\Omega\boldsymbol k\times AB\,\boldsymbol u}_{\Omega\cdot AB\;\boldsymbol n}+v_{rel}\,\boldsymbol u$$ To ubekendte ($\Omega$ og $v_{rel}$) og to ligninger (i- og j-retning). Det kan løses.`,
    n: r`$\boldsymbol\Omega\times\boldsymbol r$ står vinkelret på slidsen (langs $\boldsymbol n$), glidet ligger langs slidsen (langs $\boldsymbol u$).` },
  { h: r`Find $\omega_{BC}$ ved at tage prikproduktet med $\boldsymbol n$`, f: 'd2_DOT',
    hv: r`$\boldsymbol u$ og $\boldsymbol n$ er vinkelrette, så $\boldsymbol u\cdot\boldsymbol n=0$. Prikker vi med $\boldsymbol n$, forsvinder glid-leddet, og kun $\Omega\cdot AB$ er tilbage. Prikker vi med $\boldsymbol u$, forsvinder $\Omega$, og kun $v_{rel}$ er tilbage.`,
    s: r`$$\boldsymbol v_A\cdot\boldsymbol n=(«vAx|:3»)(«nx|:3»)=«vn|:3»=\Omega\cdot«gL|:3»\ \Rightarrow\ \Omega=\omega_{BC}=\frac{«vn|:3»}{«gL|:3»}=«W|rad/s:3»\ \text{rad/s}$$ $$\boldsymbol v_A\cdot\boldsymbol u=(«vAx|:3»)(«ux|:3»)=v_{rel}=«vrel|:3»\ \text{m/s}$$`,
    r: r`Isolér $\Omega$: del begge sider med $AB$. Skalarproduktet af to vektorer er summen af produkterne af deres komponenter.`,
    n: r`Positivt fortegn betyder mod uret. $v_{rel}$ er negativ: pinden glider ind mod B. Tjek: $\sqrt{(\Omega\,AB)^2+v_{rel}^2}=\sqrt{«vn|:3»^2+«vrel|:3»^2}=«vAxa|:3»=|\boldsymbol v_A|$ ✓` },
  { h: 'Acceleration: roterende referencesystem', f: 'd2_A29',
    hv: r`Samme system som før, men nu med (16-29). B står stille, så $\boldsymbol a_B=\boldsymbol 0$. Fordi pinden glider i et legeme, der drejer, kommer der et ekstra led: Coriolisleddet $2\boldsymbol\Omega\times(\boldsymbol v)_{xyz}$. Hverdagsbillede: går du udad på en karrusel, skubbes du sidelæns, selv om du går ligeud. Alle fire led skrives i $\boldsymbol u$ og $\boldsymbol n$:`,
    s: r`$$\boldsymbol a_A=\underbrace{\dot\Omega\,AB\,\boldsymbol n}_{\dot{\boldsymbol\Omega}\times\boldsymbol r}\ \underbrace{-\,\Omega^2AB\,\boldsymbol u}_{\boldsymbol\Omega\times(\boldsymbol\Omega\times\boldsymbol r)}\ +\underbrace{2\Omega v_{rel}\,\boldsymbol n}_{\text{Coriolis}}+a_{rel}\,\boldsymbol u$$`,
    n: r`Ukendte: $\dot\Omega$ ($=\alpha_{BC}$) og $a_{rel}$. Igen to ukendte og to ligninger.` },
  { h: r`Find $\alpha_{BC}$ ved at tage prikproduktet med $\boldsymbol n$`, f: 'd2_DOT',
    hv: r`Prikker vi hele ligningen med $\boldsymbol n$, forsvinder både $-\Omega^2AB\,\boldsymbol u$ og $a_{rel}\boldsymbol u$ (de ligger langs $\boldsymbol u$). Tilbage er $\dot\Omega\,AB$ og Coriolis. Venstresiden $\boldsymbol a_A\cdot\boldsymbol n$ kender vi fra pindens bevægelse på skiven.`,
    s: r`$$\boldsymbol a_A\cdot\boldsymbol n=(«aAx|:3»)(«nx|:3»)+(«aAy|:3»)(«ny|:3»)=«an|:3»\ \text{m/s}^2$$ $$«an|:3»=\dot\Omega\cdot«gL|:3»+2\cdot«W|:3»\cdot(«vrel|:3»)=\dot\Omega\cdot«gL|:3»+(«cor|:3»)$$ $$\dot\Omega=\alpha_{BC}=\frac{«an|:3»-(«cor|:3»)}{«gL|:3»}=«Wd|rad/s²:3»\ \text{rad/s}^2$$`,
    r: r`Flyt Coriolis-leddet over på den anden side (fortegnet skifter), og del med $AB$.`,
    n: r`Positivt: mod uret.` },
  { h: 'Tjek og klassisk fejl',
    hv: r`Ligningen langs $\boldsymbol u$ giver glid-accelerationen og er kun en kontrol: $a_{rel}=\boldsymbol a_A\cdot\boldsymbol u+\Omega^2AB=«au|:3»+«W2L|:3»=«arel|:3»$ m/s². Glemmer man Coriolis, får man $\alpha_{BC}=«an|:3»/«gL|:3»=«uden|:3»$ rad/s².`,
    n: r`Coriolis-leddet er $«cor|:3»$ m/s² og dermed et af de største led i ligningen. Det kan ikke undværes.` }];
}

/* ---------- temaet ---------- */
TEMA[1] = {
  kort: 'Slidset led',
  titel: 'Skive og slidset led',
  under: 'En pind sidder på en rullende skive og glider i et led, der drejer: roterende referencesystem og Coriolis.',
  formler: [
    [r`v_O=\omega r,\quad a_O=\alpha r`, 'Rulning uden glidning (centrum)'],
    [r`\boldsymbol v_A=\boldsymbol v_O+\boldsymbol\omega\times\boldsymbol r_{A/O}`, 'Punkt på samme stive legeme (16-16)'],
    [r`\boldsymbol a_A=\boldsymbol a_O+\boldsymbol\alpha\times\boldsymbol r_{A/O}-\omega^2\boldsymbol r_{A/O}`, 'Acceleration af punkt på samme legeme (16-19)'],
    [r`\boldsymbol v_A=\boldsymbol v_B+\boldsymbol\Omega\times\boldsymbol r_{A/B}+(\boldsymbol v_{A/B})_{xyz}`, 'Roterende system: hastighed (16-26)'],
    [r`\boldsymbol a_A=\boldsymbol a_B+\dot{\boldsymbol\Omega}\times\boldsymbol r+\boldsymbol\Omega\times(\boldsymbol\Omega\times\boldsymbol r)+2\boldsymbol\Omega\times\boldsymbol v_{xyz}+\boldsymbol a_{xyz}`, 'Roterende system: acceleration med Coriolis (16-29)'],
    [r`\boldsymbol v_A\cdot\boldsymbol n=\Omega\,AB,\qquad \boldsymbol v_A\cdot\boldsymbol u=v_{rel}`, 'Prik med n (vinkelret på slidsen) og u (langs slidsen)'],
    [r`\boldsymbol a_A\cdot\boldsymbol n=\dot\Omega\,AB+2\Omega v_{rel}`, 'Acceleration vinkelret på slidsen: Coriolis med'],
    [r`\Delta x^2+\Delta y^2=L^2`, 'Pythagoras til geometrien']
  ],
  opg: [
/* 1 */ { lvl: 1, titel: 'Cykelhjul ruller',
  tekst: [r`Et cykelhjul med radius $r=0{,}33$ m ruller uden at glide hen ad vejen. Hjulet drejer mod uret med $\omega=8$ rad/s, og farten er ved at stige, så vinkelaccelerationen er $\alpha=2$ rad/s² (mod uret).`, r`Find hastighed og acceleration af hjulets centrum $O$.`],
  fig: figHjul('d2o1', { R: 0.33, w: 8, al: 2 }),
  calc: function () { var R = 0.33, w = 8, al = 2; return { vO: w * R, aO: al * R }; },
  svar: [{ k: 'vO', lbl: r`$v_O$`, u: 'm/s' }, { k: 'aO', lbl: r`$a_O$`, u: 'm/s²' }],
  hint: 'Tænk på en larvefod: hjulet lægger et stykke dæk ned på vejen, og centret følger med lige så langt.',
  los: [
    { h: 'Hvorfor er centrets fart bare omkreds-fart?', f: 'd2_ROL',
      hv: r`Når hjulet ruller uden at glide, står kontaktpunktet stille mod vejen et øjeblik (ellers ville dækket slide). Drejer hjulet vinklen $\varphi$, afruller dækket buen $r\varphi$ på vejen, og centret flytter sig lige så langt. Differentierer vi $r\varphi$ én gang, får vi farten $r\omega$, og to gange giver accelerationen $r\alpha$.`,
      s: r`Givet: $r=0{,}33$ m, $\omega=8$ rad/s, $\alpha=2$ rad/s². Centret flytter sig mod venstre, fordi hjulet drejer mod uret.` },
    { h: 'Centrets fart', f: 'd2_ROL',
      s: r`$$v_O=\omega r=8\cdot0{,}33=«vO|m/s:3»\ \text{m/s}$$`,
      r: 'Rad/s gange meter giver m/s (radianer er bare et tal uden enhed).',
      n: r`Tjek: $«vO|km/h:3»$ km/h. Det er en rolig cykelfart ✓` },
    { h: 'Centrets acceleration', f: 'd2_ROL',
      hv: 'Samme betingelse, bare differentieret en gang til: tangentialaccelerationen af et punkt i afstanden r fra aksen er $\\alpha r$, og centret følger vejen.',
      s: r`$$a_O=\alpha r=2\cdot0{,}33=«aO|m/s²:3»\ \text{m/s}^2$$`,
      n: 'Begge peger mod venstre (i drejeretningens rullende retning).' }] },
/* 2 */ { lvl: 1, titel: 'Reflektor på hjulet: hastighed',
  tekst: [r`Et hjul med radius $r=0{,}40$ m ruller uden at glide mod venstre og drejer mod uret med $\omega=5$ rad/s. En reflektor $A$ sidder $h=0{,}30$ m lige over centret $O$.`, r`Find hastigheden af $O$ og af $A$.`],
  fig: figHjul('d2o2', { R: 0.40, h: 0.30, w: 5 }),
  calc: function () { var R = 0.40, h = 0.30, w = 5; return { vO: w * R, vA: w * (R + h), wh: w * h }; },
  svar: [{ k: 'vO', lbl: r`$v_O$`, u: 'm/s' }, { k: 'vA', lbl: r`$v_A$`, u: 'm/s' }],
  hint: 'Reflektoren ligger højere end centret. Er den hurtigere eller langsommere end centret? Tænk på toppen af et rullende dæk.',
  los: [
    { h: 'Centrets fart', f: 'd2_ROL',
      hv: r`Hjulet ruller uden at glide, så centrets fart er omdrejningsfarten gange radius.`,
      s: r`$$v_O=\omega r=5\cdot0{,}40=«vO|m/s:3»\ \text{m/s}\ \text{(mod venstre)}$$` },
    { h: 'Reflektorens fart med (16-16)', f: ['d2_V16', 'd2_CROSS'],
      hv: r`$O$ og $A$ sidder fast på det samme hjul, altså samme stive legeme. Så er hastigheden af $A$ hastigheden af $O$ plus den del, der kommer af, at $A$ drejer rundt om $O$. Symbolerne: $\boldsymbol v_O$ er centrets hastighed, $\boldsymbol\omega=\omega\boldsymbol k$ er vinkelhastigheden (mod uret er $+\boldsymbol k$), og $\boldsymbol r_{A/O}=h\,\boldsymbol j$ peger fra $O$ til $A$.`,
      s: r`$$\boldsymbol v_A=-«vO|:3»\,\boldsymbol i+5\boldsymbol k\times0{,}30\,\boldsymbol j=-«vO|:3»\,\boldsymbol i-«wh|:3»\,\boldsymbol i=-«vA|:3»\,\boldsymbol i\ \text{m/s}$$`,
      r: r`Kryds-reglen $\boldsymbol k\times\boldsymbol j=-\boldsymbol i$: at dreje en vektor, der peger op, 90° mod uret, giver en vektor, der peger mod venstre.`,
      n: r`Reflektoren er hurtigere end centret, fordi den ligger højere oppe. Tjek: kontaktpunktet står stille, og $A$ ligger $0{,}70$ m over det, så $v=\omega\cdot0{,}70=«vA|:3»$ m/s ✓` }] },
/* 3 */ { lvl: 1, titel: 'Reflektor på hjulet: acceleration',
  tekst: [r`Samme hjul som før ($r=0{,}40$ m, reflektoren $A$ er $h=0{,}30$ m over centret $O$), men nu er hjulet i acceleration: $\omega=5$ rad/s og $\alpha=3$ rad/s², begge mod uret. Hjulet ruller uden at glide mod venstre.`, r`Find komposanterne af $\boldsymbol a_A$ (vandret mod venstre og lodret nedad) og dens størrelse.`],
  fig: figHjul('d2o3', { R: 0.40, h: 0.30, w: 5, al: 3 }),
  calc: function () { var R = 0.40, h = 0.30, w = 5, al = 3; var ax = al * (R + h), ay = w * w * h; return { aOx: al * R, alh: al * h, w2h: ay, axa: ax, aya: ay, aa: Math.sqrt(ax * ax + ay * ay) }; },
  svar: [{ k: 'axa', lbl: r`$|a_{A,x}|$ (mod venstre)`, u: 'm/s²' }, { k: 'aya', lbl: r`$|a_{A,y}|$ (nedad)`, u: 'm/s²' }, { k: 'aa', lbl: r`$|\boldsymbol a_A|$`, u: 'm/s²' }],
  hint: 'To dele: skiven sætter farten op (peger langs bevægelsen), og reflektoren drejer rundt om centret (peger mod centret).',
  los: [
    { h: 'Centrets acceleration', f: 'd2_ROL',
      hv: r`Rulning uden glidning: $a_O=\alpha r$.`,
      s: r`$$\boldsymbol a_O=-\alpha r\,\boldsymbol i=-3\cdot0{,}40\,\boldsymbol i=-«aOx|:3»\,\boldsymbol i\ \text{m/s}^2$$` },
    { h: 'Reflektorens acceleration med (16-19)', f: 'd2_A19',
      hv: r`$A$ sidder fast på samme legeme som $O$, så vi må bruge (16-19). Leddene: $\boldsymbol a_O$ (centret accelererer), $\boldsymbol\alpha\times\boldsymbol r_{A/O}$ (tangentialled: hjulet øger sin drejefart) og $-\omega^2\boldsymbol r_{A/O}$ (normalled: peger fra $A$ ind mod $O$, fordi $A$ drejer i en cirkel). $\boldsymbol r_{A/O}=0{,}30\,\boldsymbol j$.`,
      s: r`$$\boldsymbol a_A=-«aOx|:3»\,\boldsymbol i+3\boldsymbol k\times0{,}30\boldsymbol j-5^2\cdot0{,}30\,\boldsymbol j$$ $$\boldsymbol a_A=-«aOx|:3»\,\boldsymbol i-«alh|:3»\,\boldsymbol i-«w2h|:3»\,\boldsymbol j=-«axa|:3»\,\boldsymbol i-«aya|:3»\,\boldsymbol j\ \text{m/s}^2$$`,
      r: r`$\boldsymbol k\times\boldsymbol j=-\boldsymbol i$, og $5^2\cdot0{,}30=25\cdot0{,}30$.` },
    { h: 'Størrelsen', f: 'd2_PYT',
      hv: 'De to komposanter er vinkelrette (vandret og lodret), så længden af vektoren er Pythagoras.',
      s: r`$$|\boldsymbol a_A|=\sqrt{«axa|:3»^2+«aya|:3»^2}=«aa|m/s²:3»\ \text{m/s}^2$$`,
      n: r`Normalleddet ($«aya|:2»$ m/s²) er det største: ved $\omega=5$ rad/s er det drejningen, der dominerer.` }] },
/* 4 */ { lvl: 2, titel: 'Pind i en drejende slids: del farten op',
  tekst: [r`En pind $A$ har hastigheden $v_A=2{,}4$ m/s lige mod venstre. Den glider i slidsen i et led $BC$, der kan dreje om det faste punkt $B$. Slidsen danner vinklen $\theta=30^\circ$ med vandret, og $AB=0{,}8$ m.`, r`Find pindens glidefart $|v_{rel}|$ langs slidsen og leddets vinkelhastighed $\omega_{BC}$ (mod uret positiv).`],
  fig: figSlot('d2o4', { th: 30, AB: 0.8, vA: 2.4 }),
  calc: function () { var vA = -2.4, th = 30 * PI / 180, L = 0.8; var ux = Math.cos(th), uy = Math.sin(th), nx = -uy, ny = ux; var vrel = vA * ux, vn = vA * nx; return { ux: ux, uy: uy, nx: nx, ny: ny, vA: -vA, vrel: vrel, vrela: Math.abs(vrel), vn: vn, W: vn / L }; },
  svar: [{ k: 'vrela', lbl: r`$|v_{rel}|$`, u: 'm/s' }, { k: 'W', lbl: r`$\omega_{BC}$`, u: 'rad/s' }],
  hint: 'Pindens fart har to dele: den ene glider bare hen ad slidsen, den anden skubber slidsen rundt. Kun den vinkelrette del får leddet til at dreje.',
  los: [
    { h: 'Hvorfor kan vi ikke bruge (16-16)?', f: 'd2_V26',
      hv: r`Pinden glider i slidsen, så den sidder ikke fast på leddet. (16-16) gælder kun for punkter på samme stive legeme. I stedet lægger vi et system $xyz$ fast på $BC$ med origo i $B$. $B$ står stille ($\boldsymbol v_B=\boldsymbol 0$), og systemet drejer med $\boldsymbol\Omega=\omega_{BC}\boldsymbol k$. Så er pindens fart den del, som slidsen drejer den med, plus pindens eget glid.`,
      s: r`$$\boldsymbol v_A=\boldsymbol\Omega\times\boldsymbol r_{A/B}+v_{rel}\,\boldsymbol u$$ $\boldsymbol u$ er enhedsvektoren langs slidsen, $\boldsymbol r_{A/B}=AB\,\boldsymbol u$. To ubekendte: $\omega_{BC}$ og $v_{rel}$.` },
    { h: 'Enhedsvektorer langs og på tværs af slidsen', f: 'd2_CROSS',
      hv: r`$\boldsymbol\Omega\times\boldsymbol r$ er vinkelret på $\boldsymbol r$, altså vinkelret på slidsen. Kald den vinkelrette enhedsvektor $\boldsymbol n=\boldsymbol k\times\boldsymbol u$ (slidsen drejet 90° mod uret).`,
      s: r`$$\boldsymbol u=\cos30^\circ\boldsymbol i+\sin30^\circ\boldsymbol j=«ux|:3»\,\boldsymbol i+«uy|:3»\,\boldsymbol j,\qquad \boldsymbol n=-\sin30^\circ\boldsymbol i+\cos30^\circ\boldsymbol j=«nx|:3»\,\boldsymbol i+«ny|:3»\,\boldsymbol j$$ Dermed er $\boldsymbol\Omega\times\boldsymbol r=\omega_{BC}\cdot0{,}8\,\boldsymbol n$, og ligningen bliver $\boldsymbol v_A=0{,}8\,\omega_{BC}\,\boldsymbol n+v_{rel}\,\boldsymbol u$.` },
    { h: r`Prik med $\boldsymbol n$: find $\omega_{BC}$`, f: 'd2_DOT',
      hv: r`$\boldsymbol u\cdot\boldsymbol n=0$, så glid-leddet forsvinder, når vi prikker med $\boldsymbol n$. Tilbage: kun den del af pindens fart, der står vinkelret på slidsen.`,
      s: r`$$\boldsymbol v_A\cdot\boldsymbol n=(-2{,}4)(«nx|:3»)+0\cdot«ny|:3»=«vn|:3»\ \text{m/s}$$ $$0{,}8\,\omega_{BC}=«vn|:3»\ \Rightarrow\ \omega_{BC}=\frac{«vn|:3»}{0{,}8}=«W|rad/s:3»\ \text{rad/s}$$`,
      r: 'Isolér ω: del begge sider med 0,8 m.',
      n: 'Positivt: mod uret. Pinden går mod venstre, og slidsen skubbes rundt mod uret.' },
    { h: r`Prik med $\boldsymbol u$: find glidefarten`, f: 'd2_DOT',
      hv: r`Nu er det $\boldsymbol\Omega\times\boldsymbol r$-leddet (langs $\boldsymbol n$), der forsvinder, og kun $v_{rel}$ er tilbage.`,
      s: r`$$v_{rel}=\boldsymbol v_A\cdot\boldsymbol u=(-2{,}4)(«ux|:3»)=«vrel|:3»\ \text{m/s}$$ Glidefarten er derfor $«vrela|m/s:3»$ m/s ind mod $B$ (negativt fortegn).`,
      n: r`Tjek med Pythagoras (delene er vinkelrette): $\sqrt{«vn|:3»^2+«vrel|:3»^2}=«vA|:3»$ m/s $=|\boldsymbol v_A|$ ✓` }] },
/* 5 */ { lvl: 2, titel: 'Slidsen drejer, pinden glider: find pindens fart',
  tekst: [r`Et led $BC$ drejer mod uret om $B$ med $\Omega=1{,}5$ rad/s. Slidsen danner vinklen $60^\circ$ med vandret. En pind $A$ sidder i slidsen $AB=0{,}6$ m fra $B$ og glider samtidig udad (væk fra $B$) med farten $v_{rel}=0{,}8$ m/s i forhold til slidsen.`, r`Find pindens hastighed $\boldsymbol v_A$: den del, der skyldes slidsens drejning, hele farten $|\boldsymbol v_A|$ og den vandrette komposant (størrelse).`],
  fig: figSlot('d2o5', { th: 60, AB: 0.6, Om: 1.5, vrel: 0.8 }),
  calc: function () { var Om = 1.5, L = 0.6, th = 60 * PI / 180, vr = 0.8; var ux = Math.cos(th), uy = Math.sin(th), nx = -uy, ny = ux; var vper = Om * L, vx = vper * nx + vr * ux, vy = vper * ny + vr * uy; return { ux: ux, uy: uy, nx: nx, ny: ny, vper: vper, px: vper * nx, py: vper * ny, gx: vr * ux, gy: vr * uy, vx: vx, vy: vy, vxa: Math.abs(vx), v: Math.sqrt(vx * vx + vy * vy) }; },
  svar: [{ k: 'vper', lbl: r`$\Omega\cdot AB$ (fra drejningen)`, u: 'm/s' }, { k: 'v', lbl: r`$|\boldsymbol v_A|$`, u: 'm/s' }, { k: 'vxa', lbl: r`$|v_{A,x}|$`, u: 'm/s' }],
  hint: 'Tænk på en myre, der kravler udad på en plade, som drejer: myrens fart er pladens fart under den plus myrens egen kravlefart.',
  los: [
    { h: 'Vælg formlen', f: 'd2_V26',
      hv: r`Pinden glider i slidsen, så den er ikke fast på leddet. Vi bruger roterende system $xyz$ med origo i $B$ (fast), så $\boldsymbol v_B=\boldsymbol 0$. Bidragene er $\boldsymbol\Omega\times\boldsymbol r_{A/B}$ (slidsens drejning af punktet under pinden) og $(\boldsymbol v_{A/B})_{xyz}=v_{rel}\boldsymbol u$ (glidet).`,
      s: r`$$\boldsymbol v_A=\boldsymbol\Omega\times\boldsymbol r_{A/B}+v_{rel}\,\boldsymbol u$$` },
    { h: 'Enhedsvektorer', f: 'd2_CROSS',
      s: r`$$\boldsymbol u=\cos60^\circ\boldsymbol i+\sin60^\circ\boldsymbol j=«ux|:3»\,\boldsymbol i+«uy|:3»\,\boldsymbol j,\qquad \boldsymbol n=\boldsymbol k\times\boldsymbol u=«nx|:3»\,\boldsymbol i+«ny|:3»\,\boldsymbol j$$`,
      r: r`Kryds med $\boldsymbol k$: $-b\boldsymbol i+a\boldsymbol j$.` },
    { h: 'Drejningens bidrag', f: 'd2_VP',
      hv: r`$\boldsymbol\Omega\times\boldsymbol r_{A/B}=\Omega\boldsymbol k\times AB\,\boldsymbol u=\Omega\cdot AB\,\boldsymbol n$. Den står vinkelret på slidsen og er størst langt fra $B$ (som en dørkant, der bevæger sig hurtigere end hængslet).`,
      s: r`$$\Omega\cdot AB=1{,}5\cdot0{,}6=«vper|m/s:3»\ \text{m/s}\ \Rightarrow\ «px|:3»\,\boldsymbol i+«py|:3»\,\boldsymbol j$$` },
    { h: 'Glidets bidrag og sum',
      hv: 'Glidet ligger langs slidsen og udad, så det peger langs +u. Hastigheder er vektorer og lægges sammen komponentvis.',
      s: r`$$v_{rel}\boldsymbol u=0{,}8(«ux|:3»\,\boldsymbol i+«uy|:3»\,\boldsymbol j)=«gx|:3»\,\boldsymbol i+«gy|:3»\,\boldsymbol j$$ $$\boldsymbol v_A=(«px|:3»+«gx|:3»)\,\boldsymbol i+(«py|:3»+«gy|:3»)\,\boldsymbol j=«vx|:3»\,\boldsymbol i+«vy|:3»\,\boldsymbol j\ \text{m/s}$$ $$|\boldsymbol v_A|=\sqrt{«vx|:3»^2+«vy|:3»^2}=«v|m/s:3»\ \text{m/s}$$`,
      n: r`Tjek: delene er vinkelrette, så $|\boldsymbol v_A|=\sqrt{«vper|:3»^2+0{,}8^2}=«v|:3»$ m/s ✓` }] },
/* 6 */ { lvl: 2, titel: 'Coriolis: acceleration af pind i drejende slids',
  tekst: [r`Samme led $BC$ som før: det drejer mod uret om $B$ med $\Omega=1{,}5$ rad/s og vinkelaccelerationen $\dot\Omega=2$ rad/s² (mod uret). Pinden $A$ sidder $AB=0{,}6$ m fra $B$ i en slids med vinklen $60^\circ$ og glider udad med $v_{rel}=0{,}8$ m/s, mens glidefarten stiger med $a_{rel}=0{,}5$ m/s² (langs slidsen).`, r`Find Coriolis-accelerationen $2\Omega v_{rel}$, pindens acceleration langs slidsen (størrelse, indad mod $B$) og vinkelret på slidsen, og dens samlede størrelse.`],
  fig: figSlot('d2o6', { th: 60, AB: 0.6, Om: 1.5, vrel: 0.8, lines: ['dΩ/dt = 2 rad/s²', 'a<tspan baseline-shift="sub" font-size="11">rel</tspan> = 0,5 m/s²'] }),
  calc: function () { var Om = 1.5, Od = 2, L = 0.6, vr = 0.8, ar = 0.5; var cor = 2 * Om * vr, au = ar - Om * Om * L, an = Od * L + cor; return { cor: cor, W2L: Om * Om * L, OdL: Od * L, au: au, aina: Math.abs(au), an: an, a: Math.sqrt(au * au + an * an) }; },
  svar: [{ k: 'cor', lbl: r`Coriolis $2\Omega v_{rel}$`, u: 'm/s²' }, { k: 'aina', lbl: r`langs slidsen (indad mod $B$)`, u: 'm/s²' }, { k: 'an', lbl: r`vinkelret på slidsen`, u: 'm/s²' }, { k: 'a', lbl: r`$|\boldsymbol a_A|$`, u: 'm/s²' }],
  hint: 'Gå ud ad en karrusel, mens den drejer: du skubbes sidelæns, selv om du går lige ud. Det sidelæns skub er Coriolis.',
  los: [
    { h: 'Formlen med fire led', f: 'd2_A29',
      hv: r`Pinden glider i et legeme, der drejer, så vi bruger (16-29) med et system $xyz$ fast på $BC$, origo i $B$ ($\boldsymbol a_B=\boldsymbol 0$). Alle led skrives i enhedsvektorerne $\boldsymbol u$ (langs slidsen) og $\boldsymbol n=\boldsymbol k\times\boldsymbol u$ (vinkelret).`,
      s: r`$$\boldsymbol a_A=\dot\Omega\,AB\,\boldsymbol n-\Omega^2AB\,\boldsymbol u+2\Omega v_{rel}\,\boldsymbol n+a_{rel}\,\boldsymbol u$$`,
      n: r`Det første led (Ω̇ gange r) og tredje led (Coriolis) står begge vinkelret på slidsen. Andet led (normalled) og fjerde led (glid-acceleration) ligger langs slidsen.` },
    { h: 'Coriolis-leddet', f: 'd2_A29',
      hv: r`$2\boldsymbol\Omega\times(\boldsymbol v_{A/B})_{xyz}=2\Omega k\times v_{rel}\boldsymbol u=2\Omega v_{rel}\,\boldsymbol n$. Det opstår, fordi pindens glid-retning selv drejer med slidsen, og fordi pinden kommer til et sted, hvor slidsen bevæger sig hurtigere.`,
      s: r`$$2\Omega v_{rel}=2\cdot1{,}5\cdot0{,}8=«cor|m/s²:3»\ \text{m/s}^2\quad(\text{langs }+\boldsymbol n)$$` },
    { h: 'De andre led',
      s: r`$$\dot\Omega\,AB=2\cdot0{,}6=«OdL|:3»\ \text{m/s}^2\ (\boldsymbol n),\qquad \Omega^2AB=1{,}5^2\cdot0{,}6=«W2L|:3»\ \text{m/s}^2\ (-\boldsymbol u)$$`,
      r: 'Normalleddet peger ind mod B (minus u), fordi det er en centripetalacceleration.' },
    { h: 'Læg langs hver retning sammen',
      s: r`$$\text{langs }\boldsymbol u:\ a_{rel}-\Omega^2AB=0{,}5-«W2L|:3»=«au|:3»\ \text{m/s}^2\ \ (\text{indad mod }B)$$ $$\text{langs }\boldsymbol n:\ \dot\Omega\,AB+2\Omega v_{rel}=«OdL|:3»+«cor|:3»=«an|:3»\ \text{m/s}^2$$ $$|\boldsymbol a_A|=\sqrt{«au|:3»^2+«an|:3»^2}=«a|m/s²:3»\ \text{m/s}^2$$`,
      n: r`Tjek: langs $oldsymbol n$ er Coriolis ($«cor|:2»$ m/s²) her det største led (mod $«OdL|:2»$ m/s²). Glemmer man det, bliver svaret langt forkert.` }] },
/* 7 */ { lvl: 2, titel: 'Skive og led: geometri, v_A og a_A',
  tekst: [r`En skive med radius $r=0{,}25$ m ruller uden at glide mod venstre. Den drejer mod uret med $\omega=3$ rad/s og $\alpha=6$ rad/s². En pind $A$ sidder fast $h=0{,}15$ m lige over centret $O$ og glider i slidsen i leddet $BC$. Drejepunktet $B$ ligger i jordhøjde, og $AB=0{,}85$ m.`, r`Find det vandrette stykke fra $B$ til $A$ samt pindens fart og de to accelerations-komposanter (størrelser). Vi løser ikke selve leddet her.`],
  fig: figKombi('d2o7', { R: 0.25, h: 0.15, L: 0.85, w: 3, al: 6 }),
  calc: function () { var o = K({ R: 0.25, h: 0.15, L: 0.85, w: 3, al: 6 }); o.dxm = o.dx; return o; },
  svar: [{ k: 'dx', lbl: r`vandret afstand $B\to A$`, u: 'm' }, { k: 'vAxa', lbl: r`$|v_A|$`, u: 'm/s' }, { k: 'aAxa', lbl: r`$|a_{A,x}|$ (mod venstre)`, u: 'm/s²' }, { k: 'aAya', lbl: r`$|a_{A,y}|$ (nedad)`, u: 'm/s²' }],
  hint: 'Det er de to første trin i eksamensopgaven: en trekant (find det manglende mål) og skivens kinematik.',
  los: [
    { h: 'Hvor ligger A i forhold til B?', f: 'd2_PYT',
      hv: r`$B$ ligger i samme højde som kontaktpunktet, og $A$ ligger $r+h$ over det. Det er den lodrette katete. $AB$ er hypotenusen. Pythagoras giver den vandrette katete.`,
      s: r`$$\Delta y=r+h=0{,}25+0{,}15=«dy|:3»\ \text{m},\qquad \Delta x=\sqrt{0{,}85^2-«dy|:3»^2}=«dx|m:3»\ \text{m}$$`,
      r: r`Isolér $\Delta x$: $\Delta x^2=L^2-\Delta y^2$, kvadratrod på begge sider.`,
      n: r`Tjek: $«dy|:2»$ – $«dx|:2»$ – $0{,}85$ er en 8-15-17-trekant ✓` },
    { h: 'Hastigheden af A', f: ['d2_ROL', 'd2_V16'],
      hv: r`Pinden sidder fast på skiven, så (16-16) fra $O$ til $A$ gælder. Centret: $v_O=\omega r$.`,
      s: r`$$\boldsymbol v_A=-\omega r\,\boldsymbol i+\omega\boldsymbol k\times h\boldsymbol j=-«vOa|:3»\,\boldsymbol i-«wh|:3»\,\boldsymbol i=-«vAxa|m/s:3»\,\boldsymbol i\ \text{m/s}$$`,
      r: r`$\boldsymbol k\times\boldsymbol j=-\boldsymbol i$.`,
      n: r`Tjek: kontaktpunktet står stille, $A$ ligger $0{,}40$ m over det: $3\cdot0{,}40=«vAxa|:3»$ ✓` },
    { h: 'Accelerationen af A', f: 'd2_A19',
      hv: r`Samme legeme: tangentialled $\alpha h$ (vandret), normalled $\omega^2h$ (ind mod $O$, nedad) og centrets acceleration $\alpha r$.`,
      s: r`$$\boldsymbol a_A=-\alpha r\,\boldsymbol i+\alpha\boldsymbol k\times h\boldsymbol j-\omega^2h\,\boldsymbol j=-(«aOa|:3»+«alh|:3»)\boldsymbol i-«w2h|:3»\,\boldsymbol j$$ $$|a_{A,x}|=«aAxa|m/s²:3»\ \text{m/s}^2,\qquad |a_{A,y}|=«aAya|m/s²:3»\ \text{m/s}^2$$`,
      n: r`Disse tal bruges senere i leddet: $\boldsymbol a_A$ projiceres på slidsens normal.` }] },
/* 8 */ { lvl: 3, titel: 'Skive og led, anden geometri (8-15-17)',
  tekst: [r`En skive med radius $r=0{,}45$ m ruller uden at glide mod venstre. Den drejer mod uret med $\omega=1{,}5$ rad/s og $\alpha=2$ rad/s² (mod uret). Pinden $A$ sidder fast $0{,}35$ m lige over skivens centrum $O$ og glider i slidsen i leddet $BC$, som drejer om $B$. $B$ ligger i jordhøjde, og $AB=1{,}7$ m.`, r`Find $\omega_{BC}$ og $\alpha_{BC}$ i dette øjeblik (mod uret positiv).`],
  fig: figKombi('d2o8', { R: 0.45, h: 0.35, L: 1.7, w: 1.5, al: 2 }),
  calc: function () { return K({ R: 0.45, h: 0.35, L: 1.7, w: 1.5, al: 2 }); },
  svar: [{ k: 'W', lbl: r`$\omega_{BC}$`, u: 'rad/s' }, { k: 'Wd', lbl: r`$\alpha_{BC}$`, u: 'rad/s²' }],
  hint: 'Samme opskrift som eksamensopgaven: skiven først (16-16, 16-19), derefter leddet (16-26, 16-29). Glem ikke Coriolis.',
  los: losFuld() },
/* 9 */ { lvl: 3, titel: 'Omvendt: hvor hurtigt skal skiven dreje?',
  tekst: [r`En skive med radius $r=0{,}35$ m ruller uden at glide mod venstre. Pinden $A$ sidder fast $0{,}25$ m over skivens centrum $O$ og glider i slidsen i leddet $BC$ (drejepunkt $B$ i jordhøjde, $AB=1$ m). I dette øjeblik skal leddet dreje med $\omega_{BC}=0{,}90$ rad/s mod uret, og skivens vinkelacceleration er $\alpha=5$ rad/s² (mod uret).`, r`Find skivens nødvendige vinkelhastighed $\omega$, leddets $\alpha_{BC}$ og hvad man ville få, hvis man glemte Coriolis (størrelse).`],
  fig: figKombi('d2o9', { R: 0.35, h: 0.25, L: 1, w: 2.5, al: 5 }),
  calc: function () { var R = 0.35, h = 0.25, L = 1, Wt = 0.9, dy = R + h, uy = dy / L; var w = Wt * L / ((R + h) * uy); var o = K({ R: R, h: h, L: L, w: w, al: 5 }); o.Wt = Wt; o.k36 = (R + h) * uy / L; o.wopt = w; return o; },
  svar: [{ k: 'wopt', lbl: r`$\omega$ (skiven)`, u: 'rad/s' }, { k: 'Wd', lbl: r`$\alpha_{BC}$`, u: 'rad/s²' }, { k: 'uden_a', lbl: r`$\alpha_{BC}$ uden Coriolis`, u: 'rad/s²' }],
  hint: 'Hastighedsligningen er lineær i skivens ω. Find først forholdet ω_BC / ω, og vend det om.',
  los: [
    { h: 'Geometri og enhedsvektorer', f: ['d2_PYT', 'd2_CROSS'],
      hv: r`$B$ ligger i jordhøjde, så $A$ ligger $r+h=0{,}35+0{,}25=«dy|:3»$ m over $B$. Med $AB=1$ er det en 3-4-5-trekant.`,
      s: r`$$\Delta x=\sqrt{1^2-«dy|:3»^2}=«dx|:3»\ \text{m},\quad \boldsymbol u=«ux|:3»\,\boldsymbol i+«uy|:3»\,\boldsymbol j,\quad \boldsymbol n=\boldsymbol k\times\boldsymbol u=«nx|:3»\,\boldsymbol i+«ny|:3»\,\boldsymbol j$$` },
    { h: r`Hastighedsligningen giver $\omega_{BC}$ som funktion af $\omega$`, f: ['d2_V16', 'd2_V26', 'd2_DOT'],
      hv: r`Skiven er et stift legeme: $\boldsymbol v_A=-\omega(r+h)\boldsymbol i=-«H|:2»\,\omega\,\boldsymbol i$ (16-16 med rulning). Leddet kræver (16-26) med $\boldsymbol v_B=\boldsymbol 0$: $\boldsymbol v_A=\Omega\,AB\,\boldsymbol n+v_{rel}\boldsymbol u$. Prikker vi med $\boldsymbol n$, forsvinder glidet.`,
      s: r`$$\boldsymbol v_A\cdot\boldsymbol n=(-«H|:2»\,\omega)(«nx|:3»)=«k36|:3»\cdot\omega\cdot1\ \Rightarrow\ \omega_{BC}=«k36|:3»\,\omega$$ $$\omega=\frac{\omega_{BC}}{«k36|:3»}=\frac{«Wt|:3»}{«k36|:3»}=«wopt|rad/s:3»\ \text{rad/s}$$`,
      r: r`Isolér $\omega$: del begge sider med $«k36|:2»$ (omvendt proportionalitet: ønsker man 2,5 gange større $\omega_{BC}$, skal $\omega$ være 2,5 gange større).`,
      n: r`Tjek: $\omega=«wopt|:3»$ rad/s giver $v_A=«vAxa|:3»$ m/s, og $\omega_{BC}=«W|:3»$ rad/s ✓` },
    { h: 'Glidefarten og skivens acceleration af A', f: ['d2_V26', 'd2_A19'],
      hv: r`Coriolis kræver $v_{rel}$. Prik med $\boldsymbol u$: $v_{rel}=\boldsymbol v_A\cdot\boldsymbol u$. Accelerationen af $A$ kommer fra skiven (16-19), nu med $\omega=«gw|:3»$ rad/s og $\alpha=5$ rad/s².`,
      s: r`$$v_{rel}=(«vAx|:3»)(«ux|:3»)=«vrel|:3»\ \text{m/s}$$ $$\boldsymbol a_A=(-\alpha r-\alpha h)\boldsymbol i-\omega^2h\,\boldsymbol j=«aAx|:3»\,\boldsymbol i+«aAy|:3»\,\boldsymbol j\ \text{m/s}^2$$` },
    { h: r`Prik accelerationsligningen med $\boldsymbol n$`, f: ['d2_A29', 'd2_DOT'],
      hv: r`Med (16-29) er $\boldsymbol a_A=\dot\Omega\,AB\,\boldsymbol n-\Omega^2AB\,\boldsymbol u+2\Omega v_{rel}\boldsymbol n+a_{rel}\boldsymbol u$. Prikket med $\boldsymbol n$ forsvinder de to led langs $\boldsymbol u$.`,
      s: r`$$\boldsymbol a_A\cdot\boldsymbol n=(«aAx|:3»)(«nx|:3»)+(«aAy|:3»)(«ny|:3»)=«an|:3»\ \text{m/s}^2$$ $$2\Omega v_{rel}=2\cdot«W|:3»\cdot(«vrel|:3»)=«cor|:3»$$ $$\alpha_{BC}=\frac{«an|:3»-(«cor|:3»)}{1}=«Wd|rad/s²:3»\ \text{rad/s}^2$$`,
      r: 'Flyt Coriolis over på den anden side: fortegnet skifter. Her er Coriolis negativ, så den giver et positivt tillæg.' },
    { h: 'Hvad hvis man glemmer Coriolis?',
      hv: r`Så sætter man $2\Omega v_{rel}=0$ og får kun $\boldsymbol a_A\cdot\boldsymbol n=\dot\Omega\,AB$.`,
      s: r`$$\alpha_{BC}^{uden}=«an|:3»/1=«uden|rad/s²:3»\ \text{rad/s}^2$$`,
      n: r`Det rigtige svar er $«Wd|:3»$ rad/s², altså en faktor $«Wd|:2»/«uden|:2»$ større. Coriolis er det største led.` }] },
/* 10 */ { lvl: 3, eks: true, titel: 'Eksamens-tvilling: skive og slidset led',
  tekst: [r`Skiven (radius $r=0{,}30$ m) ruller uden at glide med $\omega=3$ rad/s og $\alpha=5$ rad/s², begge mod uret. Pinden $A$ sidder fast $0{,}20$ m over centrum $O$ og glider i slidsen på leddet $BC$, som drejer om $B$. $B$ ligger i jordhøjde, og $AB=1{,}3$ m.`, r`Find $\omega_{BC}$ og $\alpha_{BC}$ i dette øjeblik (mod uret positiv).`],
  fig: figKombi('d2o10', { R: 0.30, h: 0.20, L: 1.3, w: 3, al: 5 }),
  calc: function () { return K({ R: 0.30, h: 0.20, L: 1.3, w: 3, al: 5 }); },
  svar: [{ k: 'W', lbl: r`$\omega_{BC}$`, u: 'rad/s' }, { k: 'Wd', lbl: r`$\alpha_{BC}$`, u: 'rad/s²' }],
  hint: 'Samme fire trin som eksamensopgaven: skiven, hastighed i roterende system, acceleration med Coriolis, tjek.',
  los: losFuld() }
  ]
};
})();
