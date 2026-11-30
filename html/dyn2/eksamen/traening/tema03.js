/* tema03.js · DYN2 tema 3: Stænger og muffer (roterende referencesystem, Coriolis). 10 opgaver (3 let, 4 mellem, 3 svær), nr. 10 er eksamens-tvilling. */
(function () {
'use strict';
var r = String.raw, PI = Math.PI;

/* formler brugt i løsningerne: [tex, navn, bogreference] */
Object.assign(FORM, {
  d3_V:    [r`\boldsymbol v=\boldsymbol\omega\times\boldsymbol r_P`, 'Hastighed af et punkt på et legeme, der drejer om fast akse', '(16-9) s. 334'],
  d3_A:    [r`\boldsymbol a=\boldsymbol a_t+\boldsymbol a_n=\boldsymbol\alpha\times\boldsymbol r-\omega^2\boldsymbol r`, 'Acceleration af et punkt på et legeme, der drejer om fast akse', '(16-14) s. 335'],
  d3_VAB:  [r`\boldsymbol v_B=\boldsymbol v_A+\boldsymbol\omega\times\boldsymbol r_{B/A}`, 'To punkter på samme stive legeme', '(16-16) s. 358'],
  d3_VREL: [r`\boldsymbol v_B=\boldsymbol v_A+\boldsymbol\Omega\times\boldsymbol r_{B/A}+(\boldsymbol v_{B/A})_{xyz}`, 'Hastighed set fra et roterende og flyttende system', '(16-26) s. 397'],
  d3_AREL: [r`\boldsymbol a_B=\boldsymbol a_A+\dot{\boldsymbol\Omega}\times\boldsymbol r_{B/A}+\boldsymbol\Omega\times(\boldsymbol\Omega\times\boldsymbol r_{B/A})+2\boldsymbol\Omega\times(\boldsymbol v_{B/A})_{xyz}+(\boldsymbol a_{B/A})_{xyz}`, 'Acceleration set fra et roterende og flyttende system (Coriolis)', '(16-29) s. 398'],
  d3_CROSS:[r`\boldsymbol k\times(x\,\boldsymbol i+y\,\boldsymbol j)=-y\,\boldsymbol i+x\,\boldsymbol j`, 'Krydsprodukt med k i planen: drej 90° mod uret', 'følger af (16-9) s. 334'],
  d3_DOT:  [r`\boldsymbol w\cdot\boldsymbol u=w_xu_x+w_yu_y`, 'Skalarprodukt: komponent af w langs enhedsvektoren u', 'projektion som i MA-DYN2 Kinematik VI, slide 2']
});

/* ---------- fælles regnemotor: stang OB (lodret, O i origo, B i (0,h)) og stang AC gennem muffen i B, A i (-d,0) på lodret skinne.
   Positive retninger: x mod højre, y opad, vinkelhastighed og -acceleration positive mod uret. ---------- */
function K(P) {
  var d = P.d, h = P.h, L = Math.hypot(d, h), ux = d / L, uy = h / L, nx = -uy, ny = ux;
  var vBx = -P.w * h, aBx = -P.al * h, aBy = -P.w * P.w * h;
  var dvx = vBx, dvy = -P.vA, dax = aBx, day = aBy - P.aA;
  var vn = dvx * nx + dvy * ny, vu = dvx * ux + dvy * uy;
  var W = vn / L, vr = vu;
  var an = dax * nx + day * ny, au = dax * ux + day * uy, cor = 2 * W * vr;
  var Wd = (an - cor) / L, ar = au + W * W * L;
  return { L: L, ux: ux, uy: uy, nx: nx, ny: ny, vBx: vBx, aBx: aBx, aBy: aBy, dvx: dvx, dvy: dvy, dax: dax, day: day,
    vn: vn, vu: vu, W: W, vr: vr, an: an, au: au, cor: cor, Wd: Wd, ar: ar, absW: Math.abs(W), absWd: Math.abs(Wd),
    cn2: W * W * L, corx: cor * nx, cory: cor * ny, Wdx: Wd * (-h), Wdy: Wd * d, cenx: -W * W * d, ceny: -W * W * h,
    arx: ar * ux, ary: ar * uy, rx: d, ry: h, W2: W * W, sumn: an - cor };
}

/* ---------- figurer ---------- */
function T(x, y, s, col, anc, fs) { return '<text x="' + x + '" y="' + y + '" font-size="' + (fs || 15) + '" fill="' + (col || '#14202d') + '"' + (anc ? ' text-anchor="' + anc + '"' : '') + '>' + s + '</text>'; }
function ARR(id, x1, y1, x2, y2, col, w) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + col + '" stroke-width="' + (w || 3) + '" marker-end="url(#' + id + 'k' + (col === '#d63a3a' ? 'r' : 'b') + ')"/>'; }
function DEFS(id) {
  return '<defs><marker id="' + id + 'kr" markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto"><path d="M0,0 L9,4.5 L0,9 z" fill="#d63a3a"/></marker>' +
    '<marker id="' + id + 'kb" markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto"><path d="M0,0 L9,4.5 L0,9 z" fill="#0a7fc2"/></marker>' +
    '<marker id="' + id + 'kg" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto-start-reverse"><path d="M0,0 L8,4 L0,8 z" fill="#5a6b7d"/></marker></defs>';
}
function WOB(n) { return 'ω<tspan baseline-shift="sub" font-size="11">OB</tspan> = ' + n + ' rad/s ↺'; }
/* mekanismen: o = { fixedA, dl, hl, vA, aA, vB, wOB } */
function mech(id, d, h, o) {
  o = o || {};
  var s = Math.min(170 / (1.3 * h), 90), ox = 380, oy = 200;
  var Ax = ox - d * s, Ay = oy, By = oy - h * s, Cx = Ax + 1.3 * d * s, Cy = oy - 1.3 * h * s;
  var ang = Math.atan2(h, d) * 180 / PI;
  var g = '<svg viewBox="0 0 560 260" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">' + DEFS(id);
  if (o.fixedA) g += '<path d="M' + (Ax - 16) + ',' + (Ay + 22) + ' L' + Ax + ',' + Ay + ' L' + (Ax + 16) + ',' + (Ay + 22) + ' z" fill="#eef6fc" stroke="#14202d" stroke-width="2"/><line x1="' + (Ax - 24) + '" y1="' + (Ay + 22) + '" x2="' + (Ax + 24) + '" y2="' + (Ay + 22) + '" stroke="#14202d" stroke-width="2"/>';
  else g += '<line x1="' + Ax + '" y1="' + (Ay + 34) + '" x2="' + Ax + '" y2="' + (Cy - 6) + '" stroke="#c9d6e3" stroke-width="10"/><line x1="' + Ax + '" y1="' + (Ay + 34) + '" x2="' + Ax + '" y2="' + (Cy - 6) + '" stroke="#14202d" stroke-width="1.5"/>' +
    '<rect x="' + (Ax - 13) + '" y="' + (Ay - 17) + '" width="26" height="34" fill="#eef6fc" stroke="#14202d" stroke-width="2"/>';
  g += '<line x1="' + Ax + '" y1="' + Ay + '" x2="' + Cx + '" y2="' + Cy + '" stroke="#b6c7d8" stroke-width="9" stroke-linecap="round"/><line x1="' + Ax + '" y1="' + Ay + '" x2="' + Cx + '" y2="' + Cy + '" stroke="#14202d" stroke-width="2"/>' +
    '<line x1="' + ox + '" y1="' + oy + '" x2="' + ox + '" y2="' + By + '" stroke="#8aa0b6" stroke-width="9" stroke-linecap="round"/><line x1="' + ox + '" y1="' + oy + '" x2="' + ox + '" y2="' + By + '" stroke="#14202d" stroke-width="2"/>' +
    '<rect x="' + (ox - 15) + '" y="' + (By - 9) + '" width="30" height="18" fill="#f6f9fc" stroke="#14202d" stroke-width="2" transform="rotate(' + (-ang) + ' ' + ox + ' ' + By + ')"/>' +
    '<circle cx="' + ox + '" cy="' + oy + '" r="6" fill="#14202d"/><circle cx="' + Ax + '" cy="' + Ay + '" r="4" fill="#14202d"/><circle cx="' + ox + '" cy="' + By + '" r="4" fill="#14202d"/>' +
    T(ox + 10, oy + 20, 'O') + T(Ax - 6, Ay + (o.fixedA ? 44 : 34) + (o.fixedA ? 0 : 6), 'A', '#14202d', 'end') + T(ox + 14, By + 22, 'B') + T(Cx + 8, Cy - 4, 'C');
  /* mål */
  g += '<line x1="' + Ax + '" y1="' + (oy + 52) + '" x2="' + ox + '" y2="' + (oy + 52) + '" stroke="#5a6b7d" stroke-width="1.2" marker-start="url(#' + id + 'kg)" marker-end="url(#' + id + 'kg)"/>' + T((Ax + ox) / 2, oy + 48, o.dl || 'd', '#5a6b7d', 'middle', 14);
  g += '<line x1="' + (ox + 44) + '" y1="' + oy + '" x2="' + (ox + 44) + '" y2="' + By + '" stroke="#5a6b7d" stroke-width="1.2" marker-start="url(#' + id + 'kg)" marker-end="url(#' + id + 'kg)"/>' + T(ox + 52, (oy + By) / 2 + 5, o.hl || 'h', '#5a6b7d', 'start', 14);
  if (o.vA) g += ARR(id, Ax - 34, Ay, Ax - 34, Ay - 46, '#0a7fc2') + T(Ax - 40, Ay - 50, o.vA, '#0a7fc2', 'end');
  if (o.aA) g += ARR(id, Ax - 110, Ay, Ax - 110, Ay - 46, '#d63a3a') + T(Ax - 110, Ay - 72, o.aA, '#d63a3a', 'middle');
  if (o.vB) g += ARR(id, ox - 6, By - 26, ox - 66, By - 26, '#0a7fc2') + T(ox - 36, By - 38, o.vB, '#0a7fc2', 'middle');
  if (o.wOB) g += T(ox + 50, oy - 6, o.wOB, '#0a7fc2', 'start', 14);
  if (o.extra) g += o.extra;
  return g + '</svg>';
}

/* ---------- opgave-figurer uden mekanismen ---------- */
var FIG1 = '<svg viewBox="0 0 560 260" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">' + DEFS('d3o1') +
  '<line x1="280" y1="220" x2="280" y2="70" stroke="#8aa0b6" stroke-width="10" stroke-linecap="round"/><line x1="280" y1="220" x2="280" y2="70" stroke="#14202d" stroke-width="2"/>' +
  '<circle cx="280" cy="220" r="7" fill="#14202d"/><circle cx="280" cy="70" r="5" fill="#14202d"/>' +
  '<path d="M330,220 A50,50 0 0 0 280,170" fill="none" stroke="#0a7fc2" stroke-width="3" marker-end="url(#d3o1kb)"/>' + T(335, 190, 'ω, α', '#0a7fc2') +
  ARR('d3o1', 280, 70, 200, 70, '#0a7fc2') + T(240, 54, 'v', '#0a7fc2', 'middle') +
  ARR('d3o1', 300, 70, 300, 130, '#d63a3a') + T(316, 112, 'aₙ', '#d63a3a') +
  '<line x1="250" y1="220" x2="250" y2="70" stroke="#5a6b7d" stroke-width="1.2" marker-start="url(#d3o1kg)" marker-end="url(#d3o1kg)"/>' + T(240, 150, '1,2 m', '#5a6b7d', 'end', 14) +
  T(292, 238, 'O') + T(292, 66, 'B') + T(430, 60, 'Armen drejer om den faste akse O', '#5a6b7d', 'middle', 14) + '</svg>';

var FIG2 = '<svg viewBox="0 0 560 260" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">' + DEFS('d3o2') +
  '<line x1="120" y1="220" x2="480" y2="220" stroke="#b6c7d8" stroke-width="1.5"/><line x1="140" y1="236" x2="140" y2="20" stroke="#b6c7d8" stroke-width="1.5"/>' +
  T(484, 224, 'x') + T(146, 24, 'y') +
  '<line x1="140" y1="220" x2="320" y2="110" stroke="#14202d" stroke-width="3"/>' +
  '<circle cx="140" cy="220" r="5" fill="#14202d"/><circle cx="320" cy="110" r="5" fill="#14202d"/>' + T(124, 240, 'A', '#14202d', 'end') + T(332, 108, 'B') +
  T(214, 148, 'r = (3, 4) m', '#14202d', 'end', 14) +
  ARR('d3o2', 320, 110, 254, 70, '#0a7fc2') + T(262, 62, 'Ω × r', '#0a7fc2', 'end') +
  '<path d="M180,198 A46,46 0 0 0 172,160" fill="none" stroke="#0a7fc2" stroke-width="2.5" marker-end="url(#d3o2kb)"/>' + T(204, 214, 'Ω = −2 k', '#0a7fc2', 'start', 14) + '</svg>';

var FIG3 = '<svg viewBox="0 0 560 260" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">' + DEFS('d3o3') +
  '<line x1="120" y1="230" x2="430" y2="30" stroke="#b6c7d8" stroke-width="9" stroke-linecap="round"/><line x1="120" y1="230" x2="430" y2="30" stroke="#14202d" stroke-width="2"/>' +
  '<circle cx="120" cy="230" r="5" fill="#14202d"/>' + T(104, 250, 'A', '#14202d', 'end') + T(438, 34, 'C') +
  ARR('d3o3', 300, 114, 360, 78, '#5a6b7d', 2.5) + T(368, 96, 'u (langs AC)', '#5a6b7d') +
  ARR('d3o3', 300, 114, 250, 144, '#5a6b7d', 2.5) + T(266, 164, 'n (vinkelret)', '#5a6b7d', 'start') +
  ARR('d3o3', 300, 114, 140, 135, '#0a7fc2', 3.5) + T(210, 108, 'w', '#0a7fc2', 'middle') + '</svg>';

var FIG4 = mech('d3o4', 3, 4, { fixedA: true, dl: '3 m', hl: '4 m', vB: '10 m/s' });
var FIG5 = mech('d3o5', 3, 4, { dl: '3 m', hl: '4 m', vA: '1,0 m/s', aA: '3,0 m/s²', wOB: WOB('5') });
var FIG6 = mech('d3o6', 3, 4, { fixedA: true, dl: '3 m', hl: '4 m' });
var FIG7 = FIG6.replace(/d3o6/g, 'd3o7');
var FIG8 = mech('d3o8', 3, 4, { dl: '3 m', hl: '4 m', vA: '1,0 m/s', aA: '3,0 m/s²', wOB: WOB('5') });
var FIG9 = mech('d3o9', 2, 1.5, { dl: '2,0 m', hl: '1,5 m', wOB: WOB('6') });
var FIG10 = mech('d3o10', 2, 2, { dl: '2,0 m', hl: '2,0 m', vA: '2,0 m/s', aA: '3,0 m/s²', wOB: WOB('8') });

/* ---------- temaet ---------- */
TEMA[2] = {
  kort: 'Muffer',
  titel: 'Stænger og muffer',
  under: 'En stang glider gennem en drejelig muffe, mens den selv drejer. Du træner det roterende system med origo i A og Coriolis-leddet.',
  formler: [
    [r`\boldsymbol v=\boldsymbol\omega\times\boldsymbol r,\quad \boldsymbol a=\boldsymbol\alpha\times\boldsymbol r-\omega^2\boldsymbol r`, 'Punkt på legeme, der drejer om fast akse: (16-9) og (16-14)'],
    [r`\boldsymbol k\times(x\,\boldsymbol i+y\,\boldsymbol j)=-y\,\boldsymbol i+x\,\boldsymbol j`, 'Krydsprodukt i planen: drej vektoren 90° mod uret'],
    [r`\boldsymbol v_B=\boldsymbol v_A+\boldsymbol\Omega\times\boldsymbol r_{B/A}+(\boldsymbol v_{B/A})_{xyz}`, 'Roterende system, origo i A: (16-26)'],
    [r`\boldsymbol a_B=\boldsymbol a_A+\dot{\boldsymbol\Omega}\times\boldsymbol r+\boldsymbol\Omega\times(\boldsymbol\Omega\times\boldsymbol r)+2\boldsymbol\Omega\times\boldsymbol v_{xyz}+\boldsymbol a_{xyz}`, 'Acceleration i roterende system: (16-29)'],
    [r`\Omega=\dfrac{(\boldsymbol v_B-\boldsymbol v_A)\cdot\boldsymbol n}{|\boldsymbol r_{B/A}|}`, 'Projektion vinkelret på stangen fjerner glid-leddet'],
    [r`\dot\Omega=\dfrac{(\boldsymbol a_B-\boldsymbol a_A)\cdot\boldsymbol n-2\Omega\,v_{rel}}{|\boldsymbol r_{B/A}|}`, 'Samme projektion for accelerationen (Coriolis medregnet)'],
    [r`2\boldsymbol\Omega\times(\boldsymbol v_{B/A})_{xyz}`, 'Coriolis-leddet: stort, når både Ω og glidehastighed er store']
  ],
  opg: [

/* ===== 1 · LET: punkt på drejende arm ===== */
{ lvl: 1, titel: 'Armen om den faste akse',
  tekst: [r`En låge lukkes af en arm, der drejer om den faste akse $O$. Punktet $B$ sidder $1{,}2\ \text{m}$ fra $O$. Lige nu er $\omega=6\ \text{rad/s}$ og $\alpha=3\ \text{rad/s}^2$, begge mod uret.`,
          r`Find farten $v_B$, den tangentielle acceleration $a_t$, normalaccelerationen $a_n$ og den samlede acceleration $a_B$.`],
  fig: FIG1,
  calc: function () { var w = 6, al = 3, rr = 1.2, at = al * rr, an = w * w * rr; return { v: w * rr, at: at, an: an, a: Math.hypot(at, an) }; },
  svar: [{ k: 'v', lbl: r`$v_B$`, u: 'm/s' }, { k: 'at', lbl: r`$a_t$`, u: 'm/s²' }, { k: 'an', lbl: r`$a_n$`, u: 'm/s²' }, { k: 'a', lbl: r`$a_B$`, u: 'm/s²' }],
  hint: 'Tænk på et legetøjskarrusel. Jo længere ude du sidder, jo hurtigere farer du, og jo mere bliver du trukket ind mod midten.',
  los: [
    { h: 'Hvilken slags bevægelse er det?', f: 'd3_V',
      hv: 'Punktet $B$ sidder på en stiv arm, der drejer om en fast akse $O$. Så løber $B$ i en cirkel med radius $r=1{,}2$ m. Her gælder bogens formler for et punkt på et legeme, der drejer om fast akse. Symbolerne: $\\omega$ er vinkelhastigheden, $\\boldsymbol r$ er vektoren fra aksen til punktet.',
      s: r`Størrelsen af $\boldsymbol\omega\times\boldsymbol r$ er $\omega r$, fordi $\boldsymbol r$ står vinkelret på drejeaksen. $$v_B=\omega r=6\cdot1{,}2=«v|m/s»\ \text{m/s}$$`,
      r: 'Størrelsen af et krydsprodukt: $|\\boldsymbol a\\times\\boldsymbol b|=ab\\sin\\theta$. Her er vinklen 90°, så $\\sin\\theta=1$.' },
    { h: 'Tangentiel acceleration', f: 'd3_A',
      hv: r`Bogens (16-14) deler accelerationen i to led. $\boldsymbol\alpha\times\boldsymbol r$ er den tangentielle del: den ændrer farten. $\alpha$ er vinkelaccelerationen.`,
      s: r`$$a_t=\alpha r=3\cdot1{,}2=«at|m/s²»\ \text{m/s}^2$$` },
    { h: 'Normalacceleration (mod centrum)', f: 'd3_A',
      hv: r`$-\omega^2\boldsymbol r$ er den anden del. Den ændrer retningen og peger altid ind mod aksen, ligesom trækket i armen, når du svinger en bold i en snor.`,
      s: r`$$a_n=\omega^2 r=6^2\cdot1{,}2=36\cdot1{,}2=«an|m/s²»\ \text{m/s}^2$$`,
      r: 'Kvadrat først, derefter gange: $6^2=36$.' },
    { h: 'Samlet acceleration', hv: 'De to dele står vinkelret på hinanden (den ene langs bevægelsen, den anden mod aksen). Så bruger vi Pythagoras.',
      s: r`$$a_B=\sqrt{a_t^2+a_n^2}=\sqrt{«at|m/s²:4»^2+«an|m/s²:4»^2}=«a|m/s²»\ \text{m/s}^2$$`,
      r: 'Pythagoras: $c=\\sqrt{a^2+b^2}$ for to vinkelrette størrelser.',
      n: 'Tjek: normalleddet (43 m/s²) er meget større end det tangentielle (3,6 m/s²). Det er typisk ved høj vinkelhastighed og kommer igen i eksamensopgaven.' }
  ] },

/* ===== 2 · LET: krydsproduktet Ω × r ===== */
{ lvl: 1, titel: 'Hvilken vej peger Ω × r?',
  tekst: [r`Et system drejer med $\boldsymbol\Omega=-2\,\boldsymbol k\ \text{rad/s}$ (altså $2$ rad/s <b>med uret</b>, fordi positiv $\boldsymbol k$ er mod uret). Vektoren fra $A$ til $B$ er $\boldsymbol r_{B/A}=3\boldsymbol i+4\boldsymbol j$ m.`,
          r`Regn $\boldsymbol\Omega\times\boldsymbol r_{B/A}$ og find dens komposanter $x$ og $y$ (positiv mod højre og opad) samt størrelsen.`],
  fig: FIG2,
  calc: function () { var W = -2, x = 3, y = 4, cx = W * (-y), cy = W * x; return { cx: cx, cy: cy, m: Math.hypot(cx, cy) }; },
  svar: [{ k: 'cx', lbl: r`$x$-komposant`, u: 'm/s' }, { k: 'cy', lbl: r`$y$-komposant`, u: 'm/s' }, { k: 'm', lbl: 'størrelse', u: 'm/s' }],
  hint: 'Tænk på urets viser. Drejer den med uret, peger spidsens fart nedad ved klokken 3. Dér står farten vinkelret på viseren.',
  los: [
    { h: 'Reglen for k × vektor', f: 'd3_CROSS',
      hv: r`I planen er $\boldsymbol k$ vinkelret på papiret. Krydsproduktet $\boldsymbol k\times\boldsymbol r$ giver en vektor, der er $\boldsymbol r$ drejet 90° <b>mod uret</b>, med samme længde. Det følger af $\boldsymbol k\times\boldsymbol i=\boldsymbol j$ og $\boldsymbol k\times\boldsymbol j=-\boldsymbol i$. Det er præcis den regel, vi bruger i (16-9) og i leddet $\boldsymbol\Omega\times\boldsymbol r$ i (16-26).`,
      s: r`$$\boldsymbol k\times(3\boldsymbol i+4\boldsymbol j)=3\,\boldsymbol j+4\,(-\boldsymbol i)=-4\boldsymbol i+3\boldsymbol j$$`,
      r: 'Gang ind i parentesen led for led: $\\boldsymbol k\\times(3\\boldsymbol i)=3(\\boldsymbol k\\times\\boldsymbol i)$.' },
    { h: r`Gang med $\Omega=-2$`, f: 'd3_V',
      hv: r`$\boldsymbol\Omega=-2\boldsymbol k$ er bare tallet $-2$ gange $\boldsymbol k$, så vi ganger resultatet fra før med $-2$. Minus-tegnet vender vektoren om (1/2 omdrejning), fordi drejningen er med uret.`,
      s: r`$$\boldsymbol\Omega\times\boldsymbol r_{B/A}=-2\,(-4\boldsymbol i+3\boldsymbol j)=«cx|m/s»\,\boldsymbol i+(«cy|m/s»)\,\boldsymbol j$$` },
    { h: 'Størrelse', s: r`$$|\boldsymbol\Omega\times\boldsymbol r|=\sqrt{«cx|m/s»^2+«cy|m/s»^2}=«m|m/s»\ \text{m/s}$$ Det er også $\Omega\cdot|\boldsymbol r|=2\cdot5=10$.`,
      r: 'Pythagoras for længden af en vektor: $\\sqrt{x^2+y^2}$.',
      n: 'Tjek: vektoren står vinkelret på $\\boldsymbol r$. Skalarproduktet $(3)(8)+(4)(-6)=0$ ✓. Med uret drejning og $\\boldsymbol r$ opad til højre giver fart ned mod højre.' }
  ] },

/* ===== 3 · LET: projektion langs og vinkelret ===== */
{ lvl: 1, titel: 'Langs og vinkelret på stangen',
  tekst: [r`Stangen $AC$ peger i retningen $\boldsymbol u=0{,}6\boldsymbol i+0{,}8\boldsymbol j$. Vinkelret på den (mod uret) er $\boldsymbol n=-0{,}8\boldsymbol i+0{,}6\boldsymbol j$. En vektor er $\boldsymbol w=-16\boldsymbol i-3\boldsymbol j$ m/s.`,
          r`Find komponenten af $\boldsymbol w$ langs stangen ($w_u$) og vinkelret på stangen ($w_n$).`],
  fig: FIG3,
  calc: function () { var wx = -16, wy = -3, ux = 0.6, uy = 0.8, nx = -0.8, ny = 0.6; return { wu: wx * ux + wy * uy, wn: wx * nx + wy * ny }; },
  svar: [{ k: 'wu', lbl: r`$w_u$ (langs)`, u: 'm/s' }, { k: 'wn', lbl: r`$w_n$ (vinkelret)`, u: 'm/s' }],
  hint: 'Skyggen af en pind på et skråt bræt: hvor meget af pilen ligger langs brættet, og hvor meget står ud fra det?',
  los: [
    { h: 'Hvorfor projicere?', hv: 'I eksamensopgaven er der to ubekendte i samme vektorligning: stangens drejning og muffens glid. Vi vælger to retninger, hvor den ene ubekendte forsvinder. Derfor skal vi kunne regne komposanter langs og vinkelret på stangen.' },
    { h: 'Komponent langs stangen', f: 'd3_DOT',
      hv: r`Skalarproduktet med en <i>enhedsvektor</i> (længde 1) giver præcis, hvor meget af $\boldsymbol w$ der ligger i den retning. $\boldsymbol u$ er en enhedsvektor: $0{,}6^2+0{,}8^2=1$.`,
      s: r`$$w_u=\boldsymbol w\cdot\boldsymbol u=(-16)(0{,}6)+(-3)(0{,}8)=-9{,}6-2{,}4=«wu|m/s»\ \text{m/s}$$`,
      r: 'Gang x med x og y med y, læg sammen. Pas på minus gange plus.' },
    { h: 'Komponent vinkelret på stangen', f: 'd3_DOT',
      hv: r`Samme regel med den vinkelrette enhedsvektor $\boldsymbol n$ ($0{,}8^2+0{,}6^2=1$).`,
      s: r`$$w_n=\boldsymbol w\cdot\boldsymbol n=(-16)(-0{,}8)+(-3)(0{,}6)=12{,}8-1{,}8=«wn|m/s»\ \text{m/s}$$`,
      n: r`Tjek: $w_u^2+w_n^2=«wu|m/s:4»^2+«wn|m/s:4»^2$ skal give $|\boldsymbol w|^2=16^2+3^2=265$ ✓ ($144+121=265$).` }
  ] },

/* ===== 4 · MELLEM: hastighed med fast A ===== */
{ lvl: 2, titel: 'Muffen glider, stangen drejer (A fast)',
  tekst: [r`Stang $AC$ drejer om det faste punkt $A$ og glider gennem en muffe i $B$, der ligger $3$ m til højre og $4$ m over $A$. Muffen $B$ bevæger sig med $\boldsymbol v_B=-10\boldsymbol i$ m/s.`,
          r`Find stangens vinkelhastighed $\omega_{AC}$ (positiv mod uret) og muffens glidehastighed $v_{rel}$ langs stangen (positiv væk fra $A$).`],
  fig: FIG4,
  calc: function () { var P = { d: 3, h: 4, w: 0, al: 0, vA: 0, aA: 0 }, vBx = -10, L = 5, ux = 0.6, uy = 0.8, nx = -0.8, ny = 0.6;
    var vn = vBx * nx, vu = vBx * ux; return { L: L, vn: vn, vu: vu, W: vn / L, vr: vu, Ox: (vn / L) * -4, Oy: (vn / L) * 3, gx: vu * ux, gy: vu * uy }; },
  svar: [{ k: 'W', lbl: r`$\omega_{AC}$`, u: 'rad/s' }, { k: 'vr', lbl: r`$v_{rel}$`, u: 'm/s' }],
  hint: 'Tænk på en vindueskrank, der er hængslet i A. Muffen B skubber den rundt, men kan også glide ud og ind.',
  los: [
    { h: 'Hvorfor det roterende system?', f: ['d3_VREL', 'd3_VAB'],
      hv: r`$B$ er <b>ikke</b> et fast punkt på stangen: muffen glider langs den. Derfor duer (16-16) ikke, den forudsætter to punkter på samme stive legeme. Vi fæster i stedet et koordinatsystem til stang $AC$ med origo i $A$. Systemet drejer med $\boldsymbol\Omega=\omega_{AC}\boldsymbol k$, og muffens glid set fra stangen er $(\boldsymbol v_{B/A})_{xyz}=v_{rel}\boldsymbol u$. Fordi $A$ står stille, er $\boldsymbol v_A=\boldsymbol 0$.`,
      s: r`$$\boldsymbol v_B=\underbrace{\boldsymbol v_A}_{0}+\boldsymbol\Omega\times\boldsymbol r_{B/A}+v_{rel}\,\boldsymbol u$$ Med $\boldsymbol r_{B/A}=3\boldsymbol i+4\boldsymbol j$, $|\boldsymbol r|=\sqrt{3^2+4^2}=5$ m, $\boldsymbol u=\boldsymbol r/|\boldsymbol r|=0{,}6\boldsymbol i+0{,}8\boldsymbol j$.` },
    { h: 'To ukendte: del op i to retninger', f: 'd3_DOT',
      hv: r`Leddet $\boldsymbol\Omega\times\boldsymbol r$ står altid <b>vinkelret</b> på stangen, og glid-leddet ligger <b>langs</b> stangen. Projicerer vi vektorligningen på $\boldsymbol n$ (vinkelret, $\boldsymbol n=-0{,}8\boldsymbol i+0{,}6\boldsymbol j$), er glid-leddet nul, og tilbage står kun $\omega_{AC}$. På $\boldsymbol u$ er det omvendt.`,
      s: r`Vinkelret: $\boldsymbol v_B\cdot\boldsymbol n=\omega_{AC}\,|\boldsymbol r|\ \Rightarrow\ (-10)(-0{,}8)=5\,\omega_{AC}$ $$\omega_{AC}=\frac{«vn|m/s:3»}{5}=«W|rad/s»\ \text{rad/s}$$`,
      r: r`Isolér $\omega_{AC}$: del begge sider med 5 m.`,
      n: 'Positivt tal betyder mod uret.' },
    { h: 'Glidehastigheden', f: 'd3_DOT',
      s: r`Langs stangen: $\boldsymbol v_B\cdot\boldsymbol u=v_{rel}\ \Rightarrow\ (-10)(0{,}6)+0\cdot0{,}8$ $$v_{rel}=«vr|m/s»\ \text{m/s}$$`,
      n: r`Tjek ved at samle vektorerne: $\boldsymbol\Omega\times\boldsymbol r=«W|rad/s:3»\cdot(-4\boldsymbol i+3\boldsymbol j)=«Ox|m/s:3»\boldsymbol i+«Oy|m/s:3»\boldsymbol j$ og $v_{rel}\boldsymbol u=«gx|m/s:3»\boldsymbol i+«gy|m/s:3»\boldsymbol j$. Sum: $-10\boldsymbol i+0\boldsymbol j$ ✓. Negativ $v_{rel}$ betyder, at muffen glider <i>mod</i> $A$.` }
  ] },

/* ===== 5 · MELLEM: B's bevægelse fra OB og forskellene til A ===== */
{ lvl: 2, titel: 'Fra OB til forskel på B og A',
  tekst: [r`Stang $OB$ er $4$ m og står lodret. Den drejer om $O$ med $\omega_{OB}=5\ \text{rad/s}$ (mod uret) og $\alpha_{OB}=2\ \text{rad/s}^2$ (<b>med uret</b>). Muffen i $A$ ligger $3$ m til venstre for $O$ og kører op med $v_A=1{,}0$ m/s og $a_A=3{,}0\ \text{m/s}^2$. Stang $AC$ går gennem $B$.`,
          r`Find $\boldsymbol v_B$ og $\boldsymbol a_B$ ($x$- og $y$-komposant, positiv mod højre/op), og derefter komponenterne af $\boldsymbol v_B-\boldsymbol v_A$ og $\boldsymbol a_B-\boldsymbol a_A$ vinkelret på $AC$ (retning $\boldsymbol n=-0{,}8\boldsymbol i+0{,}6\boldsymbol j$).`],
  fig: FIG5,
  calc: function () { var k = K({ d: 3, h: 4, w: 5, al: -2, vA: 1, aA: 3 }); return { vBx: k.vBx, aBx: k.aBx, aBy: k.aBy, vn: k.vn, an: k.an, dvy: k.dvy, day: k.day, at: -2 * 4 * -1 }; },
  svar: [{ k: 'vBx', lbl: r`$v_{Bx}$`, u: 'm/s' }, { k: 'aBx', lbl: r`$a_{Bx}$`, u: 'm/s²' }, { k: 'aBy', lbl: r`$a_{By}$`, u: 'm/s²' }, { k: 'vn', lbl: r`$(v_B-v_A)_n$`, u: 'm/s' }, { k: 'an', lbl: r`$(a_B-a_A)_n$`, u: 'm/s²' }],
  hint: 'B er punktet med den kendte bevægelse. Tænk på spidsen af en pendul: farten er vinkelret på stangen, og normalaccelerationen peger ind mod O.',
  los: [
    { h: 'Retningen af $\\boldsymbol r_B$ og fortegn', hv: r`$OB$ står lodret, så $\boldsymbol r_B=4\boldsymbol j$ m. $\omega_{OB}$ er mod uret: $\boldsymbol\omega=+5\boldsymbol k$. $\alpha_{OB}$ er med uret: $\boldsymbol\alpha=-2\boldsymbol k$. Fortegnet på $\alpha$ er den klassiske fejl.` },
    { h: 'Hastighed af B', f: 'd3_V',
      hv: r`$B$ sidder på $OB$, som drejer om fast akse $O$, så (16-9) gælder.`,
      s: r`$$\boldsymbol v_B=5\boldsymbol k\times4\boldsymbol j=20\,(\boldsymbol k\times\boldsymbol j)=20(-\boldsymbol i)=«vBx|m/s»\,\boldsymbol i\ \text{m/s}$$`,
      r: r`Brug $\boldsymbol k\times\boldsymbol j=-\boldsymbol i$ (drej $\boldsymbol j$ 90° mod uret).` },
    { h: 'Acceleration af B', f: 'd3_A',
      hv: r`Samme legeme, så (16-14): først det tangentielle led $\boldsymbol\alpha\times\boldsymbol r$, så normalleddet $-\omega^2\boldsymbol r$.`,
      s: r`$$\boldsymbol a_B=-2\boldsymbol k\times4\boldsymbol j-5^2\cdot4\boldsymbol j=-8(-\boldsymbol i)-100\boldsymbol j=«aBx|m/s²»\,\boldsymbol i+(«aBy|m/s²»)\,\boldsymbol j\ \text{m/s}^2$$`,
      n: 'Normalleddet (100) er 12,5 gange større end det tangentielle (8).' },
    { h: 'Forskellene mellem B og A', hv: r`$A$ kører lodret: $\boldsymbol v_A=1{,}0\boldsymbol j$ og $\boldsymbol a_A=3{,}0\boldsymbol j$. I (16-26) og (16-29) indgår netop $\boldsymbol v_B-\boldsymbol v_A$ og $\boldsymbol a_B-\boldsymbol a_A$.`,
      s: r`$$\boldsymbol v_B-\boldsymbol v_A=-20\boldsymbol i-1{,}0\boldsymbol j,\qquad \boldsymbol a_B-\boldsymbol a_A=8\boldsymbol i+(«aBy|m/s²:4»-3)\boldsymbol j=8\boldsymbol i+(«day|m/s²»)\boldsymbol j$$` },
    { h: 'Vinkelret på AC', f: 'd3_DOT',
      s: r`$$(\boldsymbol v_B-\boldsymbol v_A)\cdot\boldsymbol n=(-20)(-0{,}8)+(-1)(0{,}6)=16-0{,}6=«vn|m/s»\ \text{m/s}$$ $$(\boldsymbol a_B-\boldsymbol a_A)\cdot\boldsymbol n=(8)(-0{,}8)+(«day|m/s²:4»)(0{,}6)=«an|m/s²»\ \text{m/s}^2$$`,
      n: 'Disse to tal er det, vi bruger i opgave 8. Gem dem med mindst fire cifre.' }
  ] },

/* ===== 6 · MELLEM: de kendte led i accelerationen ===== */
{ lvl: 2, titel: 'Coriolis og centripetal',
  tekst: [r`Stang $AC$ drejer om det faste punkt $A$ med $\Omega=1{,}6\ \text{rad/s}$ (mod uret). Muffen $B$ ligger $3$ m til højre og $4$ m over $A$ og glider med $v_{rel}=-6\ \text{m/s}$ langs stangen (mod $A$). Retningen langs stangen er $\boldsymbol u=0{,}6\boldsymbol i+0{,}8\boldsymbol j$.`,
          r`Regn de to <b>kendte</b> led i (16-29): Coriolis-leddet $2\boldsymbol\Omega\times(\boldsymbol v_{B/A})_{xyz}$ (komposanter $x$ og $y$) og størrelsen af normalleddet $\Omega^2|\boldsymbol r_{B/A}|$.`],
  fig: FIG6,
  calc: function () { var W = 1.6, vr = -6, ux = 0.6, uy = 0.8, c = 2 * W * vr; return { vx: vr * ux, vy: vr * uy, cx: c * -uy, cy: c * ux, cm: Math.abs(c), cn: W * W * 5 }; },
  svar: [{ k: 'cx', lbl: r`Coriolis $x$`, u: 'm/s²' }, { k: 'cy', lbl: r`Coriolis $y$`, u: 'm/s²' }, { k: 'cn', lbl: r`$\Omega^2|\boldsymbol r|$`, u: 'm/s²' }],
  hint: 'Gå ind mod midten af et drejende karrusel: du føler dig skubbet sidelæns, selv om du går lige. Det er Coriolis.',
  los: [
    { h: 'Glidehastigheden som vektor', hv: r`Glidet foregår langs stangen, så $(\boldsymbol v_{B/A})_{xyz}=v_{rel}\boldsymbol u$.`,
      s: r`$$(\boldsymbol v_{B/A})_{xyz}=-6(0{,}6\boldsymbol i+0{,}8\boldsymbol j)=«vx|m/s»\boldsymbol i+(«vy|m/s»)\boldsymbol j\ \text{m/s}$$` },
    { h: 'Coriolis-leddet', f: 'd3_AREL',
      hv: r`Leddet $2\boldsymbol\Omega\times(\boldsymbol v_{B/A})_{xyz}$ opstår, fordi $B$ både bevæger sig i systemet og systemet drejer. Her er $\boldsymbol\Omega=1{,}6\boldsymbol k$. Det står vinkelret på glidet, altså vinkelret på stangen.`,
      s: r`$$2\boldsymbol\Omega\times\boldsymbol v_{xyz}=3{,}2\,\boldsymbol k\times(«vx|m/s:3»\boldsymbol i+«vy|m/s:3»\boldsymbol j)=3{,}2\,(-(«vy|m/s:3»)\boldsymbol i+(«vx|m/s:3»)\boldsymbol j)$$ $$=«cx|m/s²»\,\boldsymbol i+(«cy|m/s²»)\,\boldsymbol j\ \text{m/s}^2$$`,
      r: r`Brug $\boldsymbol k\times(x\boldsymbol i+y\boldsymbol j)=-y\boldsymbol i+x\boldsymbol j$.`,
      n: r`Størrelsen er $2\Omega|v_{rel}|=19{,}2$ m/s². Står vinkelret på $\boldsymbol u$: $(«cx|m/s²:4»)(0{,}6)+(«cy|m/s²:4»)(0{,}8)=0$ ✓` },
    { h: 'Normalleddet', f: 'd3_AREL',
      hv: r`Leddet $\boldsymbol\Omega\times(\boldsymbol\Omega\times\boldsymbol r_{B/A})=-\Omega^2\boldsymbol r_{B/A}$ peger fra $B$ ind mod $A$, som trækket i en snor.`,
      s: r`$$\Omega^2|\boldsymbol r|=1{,}6^2\cdot5=2{,}56\cdot5=«cn|m/s²»\ \text{m/s}^2$$`,
      r: 'Kvadrat først: $1{,}6^2=2{,}56$.' }
  ] },

/* ===== 7 · MELLEM: acceleration med fast A ===== */
{ lvl: 2, titel: 'Stangens vinkelacceleration (A fast)',
  tekst: [r`Samme stang som i opgave 4 og 6: $AC$ drejer om det faste punkt $A$, og $B$ ligger $3$ m til højre og $4$ m over $A$. Nu er $\Omega=1{,}6\ \text{rad/s}$, $v_{rel}=-6\ \text{m/s}$ og muffens acceleration $\boldsymbol a_B=4\boldsymbol i-20\boldsymbol j\ \text{m/s}^2$.`,
          r`Find stangens vinkelacceleration $\alpha_{AC}$ (positiv mod uret) og glide-accelerationen $a_{rel}$ langs stangen (positiv væk fra $A$).`],
  fig: FIG7,
  calc: function () { var W = 1.6, vr = -6, aBx = 4, aBy = -20, L = 5, ux = 0.6, uy = 0.8, nx = -0.8, ny = 0.6, an = aBx * nx + aBy * ny, au = aBx * ux + aBy * uy, cor = 2 * W * vr;
    return { an: an, au: au, cor: cor, rest: an - cor, Wd: (an - cor) / L, ar: au + W * W * L, cn: W * W * L }; },
  svar: [{ k: 'Wd', lbl: r`$\alpha_{AC}$`, u: 'rad/s²' }, { k: 'ar', lbl: r`$a_{rel}$`, u: 'm/s²' }],
  hint: 'Tænk på en tømmerstok, der drejer og samtidig rulles ud: accelerationen vinkelret på stokken deles mellem dens drejning og sidetrækket (Coriolis).',
  los: [
    { h: 'Hele ligningen', f: 'd3_AREL',
      hv: r`Vi bruger samme roterende system som i opgave 4 (fast på $AC$, origo i $A$). $\boldsymbol a_A=\boldsymbol0$, og $\dot{\boldsymbol\Omega}=\alpha_{AC}\boldsymbol k$, fordi systemet er fast på stangen. $(\boldsymbol a_{B/A})_{xyz}=a_{rel}\boldsymbol u$ er glidet ændring langs stangen.`,
      s: r`$$\boldsymbol a_B=\alpha_{AC}\boldsymbol k\times\boldsymbol r-\Omega^2\boldsymbol r+2\boldsymbol\Omega\times v_{rel}\boldsymbol u+a_{rel}\boldsymbol u$$ Ubekendte: $\alpha_{AC}$ og $a_{rel}$. De ligger i hver sin retning, så vi projicerer.` },
    { h: 'Vinkelret på stangen ($\\boldsymbol n$)', f: 'd3_DOT',
      hv: r`Her bidrager kun $\alpha_{AC}$-leddet ($\alpha L$) og Coriolis. Normalleddet og $a_{rel}$ ligger langs stangen og forsvinder.`,
      s: r`Venstre side: $\boldsymbol a_B\cdot\boldsymbol n=(4)(-0{,}8)+(-20)(0{,}6)=«an|m/s²»$ m/s². Coriolis: $2\Omega v_{rel}=2\cdot1{,}6\cdot(-6)=«cor|m/s²»$ m/s². $$«an|m/s²:4»=5\,\alpha_{AC}+(«cor|m/s²:4»)$$ $$\alpha_{AC}=\frac{«an|m/s²:4»-(«cor|m/s²:4»)}{5}=«Wd|rad/s²»\ \text{rad/s}^2$$`,
      r: r`Isolér $\alpha_{AC}$: flyt Coriolis-leddet over (minus minus giver plus), del med 5 m.`,
      n: 'Positivt: mod uret.' },
    { h: 'Langs stangen ($\\boldsymbol u$)', f: 'd3_DOT',
      hv: r`Her bidrager normalleddet ($-\Omega^2L$) og $a_{rel}$. Coriolis og $\alpha$-leddet står vinkelret og forsvinder.`,
      s: r`$$\boldsymbol a_B\cdot\boldsymbol u=(4)(0{,}6)+(-20)(0{,}8)=«au|m/s²»=-\Omega^2L+a_{rel}=-«cn|m/s²:4»+a_{rel}$$ $$a_{rel}=«au|m/s²:4»+«cn|m/s²:4»=«ar|m/s²»\ \text{m/s}^2$$` ,
      n: 'Tjek: samler vi alle led til $x$ og $y$, får vi $4\\boldsymbol i-20\\boldsymbol j$ tilbage.' }
  ] },

/* ===== 8 · SVÆR: hele opgaven, anden geometri ===== */
{ lvl: 3, titel: 'Stænger og muffer (3-4-5)',
  tekst: [r`Stang $OB$ er $4$ m og står lodret. Den drejer om $O$ med $\omega_{OB}=5\ \text{rad/s}$ (mod uret) og $\alpha_{OB}=2\ \text{rad/s}^2$ (med uret). Stang $AC$ glider gennem en drejelig muffe i $B$. Enden $A$ sidder i en muffe på en lodret skinne $3$ m til venstre for $O$ og kører op med $v_A=1{,}0$ m/s og $a_A=3{,}0\ \text{m/s}^2$.`,
          r`Find $\omega_{AC}$ og $\alpha_{AC}$ (begge positive mod uret) samt muffens glidehastighed $v_{rel}$ langs $AC$ (positiv væk fra $A$).`],
  fig: FIG8,
  calc: function () { return K({ d: 3, h: 4, w: 5, al: -2, vA: 1, aA: 3 }); },
  svar: [{ k: 'W', lbl: r`$\omega_{AC}$`, u: 'rad/s' }, { k: 'Wd', lbl: r`$\alpha_{AC}$`, u: 'rad/s²' }, { k: 'vr', lbl: r`$v_{rel}$`, u: 'm/s' }],
  hint: 'To skridt som ved eksamen: først hastighed (projicér vinkelret på AC), så acceleration (samme projektion, men tag Coriolis med). Små restled: behold mange cifre.',
  los: [
    { h: 'Geometri og enhedsvektorer', hv: r`$\boldsymbol r_{B/A}=3\boldsymbol i+4\boldsymbol j$ m (fra $A$ til $B$), $|\boldsymbol r_{B/A}|=\sqrt{3^2+4^2}=«L|m»$ m. Enhedsvektor langs stangen $\boldsymbol u=0{,}6\boldsymbol i+0{,}8\boldsymbol j$, vinkelret (mod uret) $\boldsymbol n=-0{,}8\boldsymbol i+0{,}6\boldsymbol j$.`,
      r: 'Enhedsvektor = vektor delt med sin længde.' },
    { h: 'B som punkt på OB', f: ['d3_V', 'd3_A'],
      hv: r`$B$ sidder på $OB$, som drejer om den faste akse $O$. $\boldsymbol\omega_{OB}=+5\boldsymbol k$, $\boldsymbol\alpha_{OB}=-2\boldsymbol k$ og $\boldsymbol r_B=4\boldsymbol j$.`,
      s: r`$$\boldsymbol v_B=5\boldsymbol k\times4\boldsymbol j=«vBx|m/s»\,\boldsymbol i\ \text{m/s}$$ $$\boldsymbol a_B=-2\boldsymbol k\times4\boldsymbol j-5^2\cdot4\boldsymbol j=«aBx|m/s²»\,\boldsymbol i+(«aBy|m/s²»)\,\boldsymbol j\ \text{m/s}^2$$`,
      r: r`$\boldsymbol k\times\boldsymbol j=-\boldsymbol i$.` },
    { h: 'Roterende system på AC, origo i A (hastighed)', f: 'd3_VREL',
      hv: r`$B$ er ikke fast på $AC$ (muffen glider), så (16-16) duer ikke. Systemet drejer med $\boldsymbol\Omega=\omega_{AC}\boldsymbol k$ (ukendt), $\boldsymbol v_A=1{,}0\boldsymbol j$ er origoets fart, og glidet er $v_{rel}\boldsymbol u$ (ukendt).`,
      s: r`$$-20\boldsymbol i=1{,}0\boldsymbol j+\omega_{AC}\boldsymbol k\times(3\boldsymbol i+4\boldsymbol j)+v_{rel}(0{,}6\boldsymbol i+0{,}8\boldsymbol j)$$ Samlet: $\boldsymbol v_B-\boldsymbol v_A=«dvx|m/s»\boldsymbol i+(«dvy|m/s»)\boldsymbol j$.` },
    { h: 'Projicér vinkelret på AC', f: 'd3_DOT',
      hv: 'Glid-leddet ligger langs $\\boldsymbol u$ og forsvinder, når vi tager skalarprodukt med $\\boldsymbol n$. Tilbage står kun $\\omega_{AC}$.',
      s: r`$$(\boldsymbol v_B-\boldsymbol v_A)\cdot\boldsymbol n=(-20)(-0{,}8)+(-1)(0{,}6)=«vn|m/s»=\omega_{AC}\cdot5$$ $$\omega_{AC}=\frac{«vn|m/s:4»}{5}=«W|rad/s»\ \text{rad/s}\ \text{(mod uret)}$$`,
      r: 'Isolér $\\omega_{AC}$: del med 5 m.' },
    { h: 'Projicér langs AC (glidehastighed)', f: 'd3_DOT',
      s: r`$$v_{rel}=(\boldsymbol v_B-\boldsymbol v_A)\cdot\boldsymbol u=(-20)(0{,}6)+(-1)(0{,}8)=«vr|m/s»\ \text{m/s}$$`,
      n: 'Negativt: muffen glider mod $A$.' },
    { h: 'Acceleration i roterende system', f: 'd3_AREL',
      hv: r`Samme system, så (16-29) med $\boldsymbol a_A=3{,}0\boldsymbol j$, $\dot{\boldsymbol\Omega}=\alpha_{AC}\boldsymbol k$ (ukendt) og $(\boldsymbol a_{B/A})_{xyz}=a_{rel}\boldsymbol u$ (ukendt). To store led er <b>kendte</b> nu: normalleddet $-\Omega^2\boldsymbol r$ og Coriolis $2\boldsymbol\Omega\times v_{rel}\boldsymbol u$.`,
      s: r`$\boldsymbol a_B-\boldsymbol a_A=«dax|m/s²»\boldsymbol i+(«day|m/s²»)\boldsymbol j$. Coriolis-leddets størrelse: $2\omega_{AC}v_{rel}=2\cdot«W|rad/s:4»\cdot(«vr|m/s:4»)=«cor|m/s²»$ m/s², vinkelret på stangen.` },
    { h: 'Projicér vinkelret på AC', f: 'd3_DOT',
      hv: r`Normalleddet og $a_{rel}$ ligger langs $\boldsymbol u$ og forsvinder. Tilbage står $\alpha_{AC}L$ og Coriolis.`,
      s: r`$$(\boldsymbol a_B-\boldsymbol a_A)\cdot\boldsymbol n=«an|m/s²»=5\,\alpha_{AC}+(«cor|m/s²:4»)$$ $$\alpha_{AC}=\frac{«an|m/s²:4»-(«cor|m/s²:4»)}{5}=\frac{«sumn|m/s²:4»}{5}=«Wd|rad/s²»\ \text{rad/s}^2\ \text{(mod uret)}$$`,
      r: 'Flyt leddet over på den anden side (fortegn skifter), del med 5 m.',
      n: r`Tjek: to store tal ($«an|m/s²:3»$ og $«cor|m/s²:3»$) trækkes fra hinanden og efterlader et lille tal. Havde du glemt Coriolis, var svaret $«an|m/s²:3»/5$, helt forkert. Behold mindst 4 cifre, ellers mister du facit.` }
  ] },

/* ===== 9 · SVÆR: omvendt opgave ===== */
{ lvl: 3, titel: 'Omvendt: find skinnens fart og acceleration',
  tekst: [r`Stang $OB$ er $1{,}5$ m og står lodret. Den drejer med $\omega_{OB}=6\ \text{rad/s}$ (mod uret) og $\alpha_{OB}=2\ \text{rad/s}^2$ (med uret). Stang $AC$ går gennem muffen i $B$, og $A$ ligger $2{,}0$ m til venstre for $O$ på en lodret skinne. En måling viser, at $AC$ drejer med $\omega_{AC}=2{,}4\ \text{rad/s}$ (mod uret) og $\alpha_{AC}=1{,}5\ \text{rad/s}^2$ (med uret).`,
          r`Find muffe $A$'s hastighed $v_A$ og acceleration $a_A$ (positiv opad) samt glidet $v_{rel}$ og $a_{rel}$ langs $AC$ (positiv væk fra $A$).`],
  fig: FIG9,
  calc: function () {
    var d = 2, h = 1.5, L = 2.5, ux = 0.8, uy = 0.6, nx = -0.6, ny = 0.8, w = 6, al = -2, W = 2.4, Wd = -1.5;
    var vBx = -w * h, aBx = -al * h, aBy = -w * w * h;
    var vr = (vBx - W * (-h)) / ux;                 /* x-ligning: vBx = -W h + vr ux */
    var vA = -(W * d + vr * uy);                    /* y-ligning: -vA = W d + vr uy */
    var cor = 2 * W * vr, kx = Wd * (-h) - W * W * d + cor * nx, ky = Wd * d - W * W * h + cor * ny;
    var ar = (aBx - kx) / ux;                       /* x-ligning */
    var aA = aBy - (ky + ar * uy);                  /* y-ligning */
    return { L: L, vBx: vBx, aBx: aBx, aBy: aBy, vr: vr, vA: vA, cor: cor, kx: kx, ky: ky, ar: ar, aA: aA, Wr: W * -h, Wd: Wd, rhsx: vBx - W * (-h), rhsy: W * d, pa: Wd * (-h), pb: -W * W * d }; },
  svar: [{ k: 'vA', lbl: r`$v_A$`, u: 'm/s' }, { k: 'vr', lbl: r`$v_{rel}$`, u: 'm/s' }, { k: 'aA', lbl: r`$a_A$`, u: 'm/s²' }, { k: 'ar', lbl: r`$a_{rel}$`, u: 'm/s²' }],
  hint: 'Omvendt opgave: nu kender du stangens drejning og skal finde, hvor hurtigt skinnen må køre. Den samme ligning, men en anden ubekendt. Og husk: her er x-ligningen den, der bestemmer glidet.',
  los: [
    { h: 'Geometri og kendte størrelser', hv: r`$\boldsymbol r_{B/A}=2\boldsymbol i+1{,}5\boldsymbol j$ m, $|\boldsymbol r_{B/A}|=\sqrt{2^2+1{,}5^2}=«L|m»$ m, $\boldsymbol u=0{,}8\boldsymbol i+0{,}6\boldsymbol j$, $\boldsymbol n=-0{,}6\boldsymbol i+0{,}8\boldsymbol j$. $B$ på $OB$: $\boldsymbol v_B=6\boldsymbol k\times1{,}5\boldsymbol j=«vBx|m/s»\boldsymbol i$ og $\boldsymbol a_B=-2\boldsymbol k\times1{,}5\boldsymbol j-6^2\cdot1{,}5\boldsymbol j=«aBx|m/s²»\boldsymbol i+(«aBy|m/s²»)\boldsymbol j$ (16-9, 16-14).` },
    { h: 'Hastighed: vælg komponent-metoden', f: 'd3_VREL',
      hv: r`Nu er $\omega_{AC}$ kendt, og ubekendte er $v_A$ (lodret) og $v_{rel}$. Det er to ubekendte i to komponent-ligninger. $x$-ligningen har ikke $v_A$ med (A kører lodret), så den giver $v_{rel}$ først.`,
      s: r`$$\boldsymbol v_B=v_A\boldsymbol j+\omega_{AC}\boldsymbol k\times(2\boldsymbol i+1{,}5\boldsymbol j)+v_{rel}(0{,}8\boldsymbol i+0{,}6\boldsymbol j)$$ $\boldsymbol\Omega\times\boldsymbol r=2{,}4(-1{,}5\boldsymbol i+2\boldsymbol j)=«Wr|m/s»\boldsymbol i+«rhsy|m/s»\boldsymbol j$. $$x:\ «vBx|m/s»=«Wr|m/s»+0{,}8\,v_{rel}\ \Rightarrow\ v_{rel}=\frac{«rhsx|m/s»}{0{,}8}=«vr|m/s»\ \text{m/s}$$`,
      r: 'Isolér det ukendte led i $x$-ligningen og del med $0{,}8$.' },
    { h: 'y-ligningen giver v_A', f: 'd3_VREL',
      s: r`$$y:\ 0=v_A+«rhsy|m/s»+0{,}6\cdot(«vr|m/s:4»)\ \Rightarrow\ v_A=«vA|m/s»\ \text{m/s}$$`,
      n: 'Negativt $v_A$: muffen $A$ kører <i>nedad</i>.' },
    { h: 'Acceleration: kendte led', f: 'd3_AREL',
      hv: r`Samme system. Kendt: $\dot{\boldsymbol\Omega}=\alpha_{AC}\boldsymbol k=-1{,}5\boldsymbol k$, normalleddet $-\Omega^2\boldsymbol r$ og Coriolis $2\Omega v_{rel}\,\boldsymbol n$ (som i opgave 6). Ubekendt: $a_A$ og $a_{rel}$.`,
      s: r`$\alpha_{AC}\boldsymbol k\times\boldsymbol r=-1{,}5(-1{,}5\boldsymbol i+2\boldsymbol j)=«pa|m/s²»\boldsymbol i+\ldots$. Coriolis: $2\Omega v_{rel}=«cor|m/s²»$ m/s² langs $\boldsymbol n$. Sum af de tre kendte led: $\boldsymbol k_{sum}=«kx|m/s²»\boldsymbol i+(«ky|m/s²»)\boldsymbol j$.` },
    { h: 'x-ligningen giver a_rel, y-ligningen giver a_A', hv: r`Igen er $a_A$ lodret, så $x$-ligningen indeholder kun $a_{rel}$.`,
      s: r`$$x:\ «aBx|m/s²:4»=«kx|m/s²:4»+0{,}8\,a_{rel}\ \Rightarrow\ a_{rel}=«ar|m/s²»\ \text{m/s}^2$$ $$y:\ «aBy|m/s²:4»=a_A+«ky|m/s²:4»+0{,}6\,a_{rel}\ \Rightarrow\ a_A=«aA|m/s²»\ \text{m/s}^2$$`,
      n: 'Tjek: indsæt tallene igen i begge komponent-ligninger. Begge skal gå op (venstre side = højre side).' }
  ] },

/* ===== 10 · SVÆR: eksamens-tvilling ===== */
{ lvl: 3, eks: true, titel: 'Eksamen: Stænger og muffer',
  tekst: [r`Stang $OB$ er $2{,}0$ m og står lodret. Den drejer om $O$ med $\omega_{OB}=8{,}0\ \text{rad/s}$ (mod uret) og $\alpha_{OB}=5{,}0\ \text{rad/s}^2$ (med uret). Stang $AC$ glider frit gennem en drejelig muffe i $B$, og enden $A$ sidder i en muffe, der kører lodret op, $2{,}0$ m til venstre for $O$, med $v_A=2{,}0$ m/s og $a_A=3{,}0\ \text{m/s}^2$.`,
          r`Find vinkelhastigheden $\omega_{AC}$ og størrelsen af vinkelaccelerationen $\alpha_{AC}$ af stang $AC$.`],
  fig: FIG10,
  calc: function () { var k = K({ d: 2, h: 2, w: 8, al: -5, vA: 2, aA: 3 }); k.Wdm = Math.abs(k.Wd); k.Ws2 = k.W * k.W; return k; },
  svar: [{ k: 'W', lbl: r`$\omega_{AC}$`, u: 'rad/s' }, { k: 'absWd', lbl: r`$|\alpha_{AC}|$`, u: 'rad/s²' }],
  hint: 'Samme tre skridt som til eksamen: B fra OB, hastigheden med (16-26) og projektion vinkelret på AC, accelerationen med (16-29). Coriolis er stor og næsten ophæver det andet store led.',
  los: [
    { h: 'Punktet B', f: ['d3_V', 'd3_A'],
      hv: r`$B$ sidder på $OB$, der drejer om fast akse $O$. Vi regner med positiv mod uret. $\boldsymbol\omega_{OB}=+8\boldsymbol k$, $\boldsymbol\alpha_{OB}=-5\boldsymbol k$ (med uret!), $\boldsymbol r_B=2\boldsymbol j$.`,
      s: r`$$\boldsymbol v_B=8\boldsymbol k\times2\boldsymbol j=«vBx|m/s»\,\boldsymbol i\ \text{m/s}$$ $$\boldsymbol a_B=-5\boldsymbol k\times2\boldsymbol j-8^2\cdot2\boldsymbol j=«aBx|m/s²»\,\boldsymbol i+(«aBy|m/s²»)\,\boldsymbol j\ \text{m/s}^2$$`,
      r: r`$\boldsymbol k\times\boldsymbol j=-\boldsymbol i$. Kvadrat først: $8^2=64$.`,
      n: 'Normalleddet (128) er 12,8 gange større end det tangentielle (10).' },
    { h: 'Geometri og A', hv: r`$\boldsymbol r_{B/A}=2\boldsymbol i+2\boldsymbol j$ m, $|\boldsymbol r_{B/A}|=2\sqrt2=«L|m»$ m, stangen står i 45°. $\boldsymbol u=(\boldsymbol i+\boldsymbol j)/\sqrt2$, $\boldsymbol n=(-\boldsymbol i+\boldsymbol j)/\sqrt2$. $A$ kører lodret: $\boldsymbol v_A=2{,}0\boldsymbol j$, $\boldsymbol a_A=3{,}0\boldsymbol j$.` },
    { h: 'Hastighed i roterende system', f: 'd3_VREL',
      hv: r`$B$ glider på $AC$ og er ikke et fast punkt på den, så (16-16) duer ikke. Vi fæster systemet på $AC$ med origo i $A$: $\boldsymbol\Omega=\omega_{AC}\boldsymbol k$ og $(\boldsymbol v_{B/A})_{xyz}=v_{rel}\boldsymbol u$.`,
      s: r`$$\boldsymbol v_B-\boldsymbol v_A=\omega_{AC}\boldsymbol k\times\boldsymbol r_{B/A}+v_{rel}\boldsymbol u,\qquad \boldsymbol v_B-\boldsymbol v_A=«dvx|m/s»\boldsymbol i+(«dvy|m/s»)\boldsymbol j$$` },
    { h: 'Projicér vinkelret på AC', f: 'd3_DOT',
      hv: 'Glid-leddet ligger langs $\\boldsymbol u$ og forsvinder, når vi tager skalarprodukt med $\\boldsymbol n$.',
      s: r`$$(\boldsymbol v_B-\boldsymbol v_A)\cdot\boldsymbol n=\frac{(-(«dvx|m/s:4»))+(«dvy|m/s:4»)}{\sqrt2}=«vn|m/s»=\omega_{AC}\cdot«L|m»$$ $$\omega_{AC}=\frac{«vn|m/s:4»}{«L|m:4»}=«W|rad/s»\ \text{rad/s}\ \text{(mod uret)}$$`,
      r: 'Isolér $\\omega_{AC}$: del med længden.' },
    { h: 'Glidehastigheden (skal bruges til Coriolis)', f: 'd3_DOT',
      s: r`$$v_{rel}=(\boldsymbol v_B-\boldsymbol v_A)\cdot\boldsymbol u=\frac{«dvx|m/s:4»+(«dvy|m/s:4»)}{\sqrt2}=«vr|m/s»\ \text{m/s}$$` },
    { h: 'Acceleration i roterende system', f: 'd3_AREL',
      hv: r`Samme system, så (16-29). $\dot{\boldsymbol\Omega}=\alpha_{AC}\boldsymbol k$ er ukendt, og $(\boldsymbol a_{B/A})_{xyz}=a_{rel}\boldsymbol u$ er ukendt, men leddene $-\Omega^2\boldsymbol r$ og $2\boldsymbol\Omega\times v_{rel}\boldsymbol u$ er kendte nu.`,
      s: r`$\boldsymbol a_B-\boldsymbol a_A=«dax|m/s²»\boldsymbol i+(«day|m/s²»)\boldsymbol j$. Coriolis: $2\omega_{AC}v_{rel}=2\cdot«W|rad/s:4»\cdot(«vr|m/s:4»)=«cor|m/s²»$ m/s², vinkelret på stangen (langs $\boldsymbol n$).` },
    { h: 'Projicér vinkelret på AC', f: 'd3_DOT',
      hv: r`Normalleddet og $a_{rel}$ ligger langs $\boldsymbol u$ og forsvinder. Tilbage: $\alpha_{AC}\,L$ og Coriolis.`,
      s: r`$$(\boldsymbol a_B-\boldsymbol a_A)\cdot\boldsymbol n=\frac{-(«dax|m/s²:4»)+(«day|m/s²:4»)}{\sqrt2}=«an|m/s²»=«L|m:4»\,\alpha_{AC}+(«cor|m/s²:4»)$$ $$\alpha_{AC}=\frac{«an|m/s²:4»-(«cor|m/s²:4»)}{«L|m:4»}=\frac{«sumn|m/s²:4»}{«L|m:4»}=«Wd|rad/s²»\ \text{rad/s}^2$$ Altså $|\alpha_{AC}|=«absWd|rad/s²»$ rad/s², <b>med uret</b> (negativt fortegn).`,
      r: 'Flyt Coriolis-leddet over (fortegn skifter), del med længden.',
      n: r`Tjek: to store tal ($«an|m/s²:3»$ og $«cor|m/s²:3»$) giver en lille rest, så mellemregninger skal have mindst 4 cifre. Uden Coriolis ville man få $«an|m/s²:3»/«L|m:3»$, helt forkert. Samme opbygning som eksamensopgave 3 (der giver 4,63 rad/s og 3,53 rad/s²).` }
  ] }

  ]
};
})();
