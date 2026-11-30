/* tema01.js · DYN2 tema 01: Maskinbuesav (krumtap og plejlstang, relativ hastighed og acceleration). 10 opgaver (3 let, 4 mellem, 3 svær), nr. 10 er eksamens-tvilling. */
(function () {
'use strict';
var r = String.raw, PI = Math.PI;

/* formler brugt i løsningerne: [tex, navn, bogreference] (Hibbeler, Engineering Mechanics: Dynamics) */
Object.assign(FORM, {
  d1_VR:    [r`v=\omega\,r`, 'Fart af punkt i cirkelbevægelse', '(16-8) s. 334'],
  d1_VCROSS:[r`\boldsymbol v=\boldsymbol\omega\times\boldsymbol r_P`, 'Hastighed af punkt på legeme om fast akse', '(16-9) s. 334'],
  d1_AT:    [r`a_t=\alpha\,r`, 'Tangentiel acceleration', '(16-11) s. 335'],
  d1_AN:    [r`a_n=\omega^2\,r`, 'Normalacceleration (ind mod centrum)', '(16-12) s. 335'],
  d1_ACROSS:[r`\boldsymbol a=\boldsymbol\alpha\times\boldsymbol r-\omega^2\boldsymbol r`, 'Acceleration af punkt på legeme om fast akse', '(16-14) s. 335'],
  d1_OMEGA: [r`\omega=\omega_0+\alpha_c\,t`, 'Konstant vinkelacceleration: vinkelhastighed', '(16-5) s. 333'],
  d1_RELV:  [r`\boldsymbol v_B=\boldsymbol v_A+\boldsymbol\omega\times\boldsymbol r_{B/A}`, 'Relativ hastighed, to punkter på samme stive legeme', '(16-16) s. 358'],
  d1_RELA:  [r`\boldsymbol a_B=\boldsymbol a_A+\boldsymbol\alpha\times\boldsymbol r_{B/A}-\omega^2\boldsymbol r_{B/A}`, 'Relativ acceleration, to punkter på samme stive legeme', '(16-19) s. 382'],
  d1_IC:    [r`v=\omega\,r_{P/IC}`, 'Hastighed ud fra øjebliksrotationscentret (IC)', 'afsnit 16.6']
});

/* ---------- kinematik for krumtap OB (r), plejlstang AB (l), A i vandret føring e under O ----------
   i mod højre, j op, k ud af papiret (mod uret positiv). θ måles fra lodret op, mod uret. */
function bue(P) {
  var w = 2 * PI * P.n / 60, t = P.th * PI / 180, r_ = P.r, l = P.l, e = P.e;
  var Bx = -r_ * Math.sin(t), By = r_ * Math.cos(t);
  var vBx = -w * By, vBy = w * Bx, aBx = -w * w * Bx, aBy = -w * w * By;
  var dy = By + e, dx = Math.sqrt(l * l - dy * dy);
  var rx = -dx, ry = -dy;
  var W = vBy / dx;                         /* j-komponent af (16-16) */
  var vA = vBx - W * ry;                    /* i-komponent */
  var al = (W * W * ry - aBy) / rx;         /* j-komponent af (16-19) */
  var aA = aBx - al * ry - W * W * rx;      /* i-komponent */
  return { w: w, r: r_, l: l, e: e, Bx: Bx, By: By, vBx: vBx, vBy: vBy, aBx: aBx, aBy: aBy, dy: dy, dx: dx, rx: rx, ry: ry,
    phi: Math.asin(dy / l) * 180 / PI, W: W, W2: W * W, vA: vA, al: al, aA: aA,
    Wm: Math.abs(W), vAm: Math.abs(vA), alm: Math.abs(al), aAm: Math.abs(aA),
    retW: W < 0 ? 'med uret' : 'mod uret', retAl: al < 0 ? 'med uret' : 'mod uret',
    retvA: vA < 0 ? 'mod venstre' : 'mod højre', retaA: aA < 0 ? 'mod venstre' : 'mod højre' };
}

/* ---------- figurer ---------- */
function figBue(P, id) {
  var k = bue({ n: P.n, r: P.r, l: P.l, e: P.e, th: P.th });
  var s = 340 / (P.l + P.r), wr = 1.2 * P.r * s, ox = 60 + 340, oy = 40 + wr, gy = oy + P.e * s;
  var B = [ox + k.Bx * s, oy - k.By * s], A = [B[0] - k.dx * s, gy];
  var t = P.th * PI / 180, ra = 0.5 * P.r * s, dxm = ox + wr + 22;
  var o = '<svg viewBox="0 0 560 260" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">';
  o += '<defs><marker id="' + id + 'p" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#5a6b7d"/></marker></defs>';
  o += '<rect x="10" y="' + (gy + 14) + '" width="540" height="9" fill="#dfe8f1" stroke="#9fb0c2"/>';
  o += '<text x="14" y="' + (gy + 40) + '" font-size="13" fill="#5a6b7d">vandret føring</text>';
  o += '<circle cx="' + ox + '" cy="' + oy + '" r="' + wr.toFixed(1) + '" fill="#eef6fc" stroke="#14202d" stroke-width="2"/>';
  o += '<line x1="' + ox + '" y1="' + oy + '" x2="' + ox + '" y2="' + (oy - 1.5 * P.r * s).toFixed(1) + '" stroke="#5a6b7d" stroke-width="1.2" stroke-dasharray="5 4"/>';
  if (P.th > 0) o += '<path d="M' + ox + ',' + (oy - ra).toFixed(1) + ' A' + ra.toFixed(1) + ',' + ra.toFixed(1) + ' 0 0 0 ' + (ox - Math.sin(t) * ra).toFixed(1) + ',' + (oy - Math.cos(t) * ra).toFixed(1) + '" fill="none" stroke="#14202d" stroke-width="1.5"/><text x="' + (ox - 20 - ra * 0.3).toFixed(1) + '" y="' + (oy - ra - 4).toFixed(1) + '" font-size="15" fill="#14202d">θ</text>';
  o += '<rect x="' + (A[0] - 30).toFixed(1) + '" y="' + (gy - 14) + '" width="60" height="28" rx="3" fill="#eef6fc" stroke="#14202d" stroke-width="2"/>';
  o += '<line x1="' + ox + '" y1="' + oy + '" x2="' + B[0].toFixed(1) + '" y2="' + B[1].toFixed(1) + '" stroke="#14202d" stroke-width="5" stroke-linecap="round"/>';
  o += '<line x1="' + B[0].toFixed(1) + '" y1="' + B[1].toFixed(1) + '" x2="' + A[0].toFixed(1) + '" y2="' + A[1].toFixed(1) + '" stroke="#14202d" stroke-width="3.5" stroke-linecap="round"/>';
  [[ox, oy], B, A].forEach(function (p) { o += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="5.5" fill="#fff" stroke="#14202d" stroke-width="2"/>'; });
  var ux = k.Bx / P.r, uy = -k.By / P.r;
  o += '<text x="' + (ox + 12) + '" y="' + (oy + 22) + '" font-size="16" font-weight="700" fill="#14202d">O</text>';
  o += '<text x="' + (B[0] - 16).toFixed(1) + '" y="' + (B[1] - 12).toFixed(1) + '" font-size="16" font-weight="700" fill="#14202d">B</text>';
  o += '<text x="' + (A[0] - 5).toFixed(1) + '" y="' + (A[1] - 20).toFixed(1) + '" font-size="16" font-weight="700" fill="#14202d">A</text>';
  o += '<line x1="' + ox + '" y1="' + oy + '" x2="' + dxm + '" y2="' + oy + '" stroke="#5a6b7d" stroke-width="1" stroke-dasharray="3 3"/>';
  o += '<line x1="' + dxm + '" y1="' + (oy + 2) + '" x2="' + dxm + '" y2="' + (gy - 2) + '" stroke="#5a6b7d" stroke-width="1.5" marker-start="url(#' + id + 'p)" marker-end="url(#' + id + 'p)"/>';
  o += '<line x1="' + (dxm - 6) + '" y1="' + gy + '" x2="' + (dxm + 6) + '" y2="' + gy + '" stroke="#5a6b7d" stroke-width="1"/>';
  o += '<text x="' + (dxm + 8) + '" y="' + ((oy + gy) / 2 + 5).toFixed(1) + '" font-size="15" fill="#5a6b7d">e</text>';
  o += '<text x="' + (ox + wr * 0.35).toFixed(1) + '" y="' + (oy - wr - 7).toFixed(1) + '" font-size="15" font-weight="700" fill="#0a7fc2">↺ ω (mod uret)</text>';
  o += '<text x="14" y="22" font-size="14" fill="#14202d">OB = ' + Math.round(P.r * 1000) + ' mm · AB = ' + Math.round(P.l * 1000) + ' mm · e = ' + Math.round(P.e * 1000) + ' mm · θ = ' + P.th + '°</text>';
  return o + '</svg>';
}
function figAkser() {
  return '<svg viewBox="0 0 560 260" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">' +
    '<defs><marker id="d1o3p" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#5a6b7d"/></marker>' +
    '<marker id="d1o3q" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#0a7fc2"/></marker></defs>' +
    '<line x1="80" y1="220" x2="330" y2="220" stroke="#5a6b7d" stroke-width="1.5" marker-end="url(#d1o3p)"/><text x="334" y="226" font-size="16" fill="#5a6b7d">x (i)</text>' +
    '<line x1="80" y1="220" x2="80" y2="30" stroke="#5a6b7d" stroke-width="1.5" marker-end="url(#d1o3p)"/><text x="68" y="24" font-size="16" fill="#5a6b7d">y (j)</text>' +
    '<circle cx="80" cy="220" r="150" fill="none" stroke="#9fb0c2" stroke-dasharray="5 4"/>' +
    '<line x1="80" y1="220" x2="200" y2="130" stroke="#14202d" stroke-width="4" stroke-linecap="round"/>' +
    '<circle cx="200" cy="130" r="6" fill="#fff" stroke="#14202d" stroke-width="2"/><circle cx="80" cy="220" r="6" fill="#fff" stroke="#14202d" stroke-width="2"/>' +
    '<text x="52" y="240" font-size="16" font-weight="700" fill="#14202d">O</text><text x="208" y="124" font-size="16" font-weight="700" fill="#14202d">B</text>' +
    '<line x1="200" y1="130" x2="200" y2="220" stroke="#5a6b7d" stroke-dasharray="3 3"/><line x1="80" y1="130" x2="200" y2="130" stroke="#5a6b7d" stroke-dasharray="3 3"/>' +
    '<text x="204" y="180" font-size="14" fill="#5a6b7d">y = 60 mm</text><text x="102" y="122" font-size="14" fill="#5a6b7d">x = 80 mm</text>' +
    '<path d="M 115 220 A 35 35 0 0 0 108 196" fill="none" stroke="#0a7fc2" stroke-width="2.5" marker-end="url(#d1o3q)"/>' +
    '<text x="360" y="90" font-size="16" fill="#0a7fc2" font-weight="700">ω = 6 rad/s, mod uret</text><text x="360" y="116" font-size="16" fill="#14202d">α = 0 (konstant fart)</text></svg>';
}
function figStige() {
  return '<svg viewBox="0 0 560 260" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">' +
    '<defs><marker id="d1o4v" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#0a7fc2"/></marker></defs>' +
    '<rect x="50" y="20" width="10" height="212" fill="#dfe8f1" stroke="#9fb0c2"/><rect x="50" y="232" width="470" height="9" fill="#dfe8f1" stroke="#9fb0c2"/>' +
    '<line x1="60" y1="40" x2="170" y2="230" stroke="#14202d" stroke-width="4" stroke-linecap="round"/>' +
    '<circle cx="60" cy="40" r="5.5" fill="#fff" stroke="#14202d" stroke-width="2"/><circle cx="170" cy="230" r="5.5" fill="#fff" stroke="#14202d" stroke-width="2"/>' +
    '<text x="72" y="40" font-size="16" font-weight="700" fill="#14202d">B</text><text x="166" y="256" font-size="16" font-weight="700" fill="#14202d">A</text>' +
    '<path d="M 140 230 A 30 30 0 0 0 155 204" fill="none" stroke="#14202d" stroke-width="1.5"/><text x="118" y="222" font-size="15" fill="#14202d">60°</text>' +
    '<line x1="180" y1="222" x2="280" y2="222" stroke="#0a7fc2" stroke-width="3.5" marker-end="url(#d1o4v)"/><text x="190" y="206" font-size="15" font-weight="700" fill="#0a7fc2">v<tspan baseline-shift="sub" font-size="11">A</tspan> = 0,50 m/s</text>' +
    '<text x="108" y="120" font-size="15" fill="#14202d">L = 4,0 m</text>' +
    '<text x="270" y="70" font-size="14" fill="#5a6b7d">Væg til venstre og gulv.</text><text x="270" y="90" font-size="14" fill="#5a6b7d">x mod højre, y opad.</text></svg>';
}

/* ---------- fælles løsningstrin for buesaven ved θ = 90° (opg 6, 7 og 10) ---------- */
var S_OM = { h: 'Fra omdrejninger pr. minut til rad/s',
  hv: 'Alle formler i kapitel 16 regner i rad/s, men svinghjulet er opgivet i omdrejninger pr. minut. En omgang er $2\\pi$ rad, og et minut er 60 s.',
  s: r`$$\omega=\frac{2\pi\cdot n}{60}=\frac{2\pi\cdot«w|omdr/min:3»}{60}=«w|rad/s:4»\ \text{rad/s}$$`,
  r: 'Enhedsomregning: ×2π for omdrejninger til rad, ÷60 for minutter til sekunder.' };
var S_KRUM90 = { h: 'Krumtappen OB: punktet B bevæger sig i en cirkel', f: ['d1_VCROSS', 'd1_ACROSS'],
  hv: r`Hjulet drejer om en fast akse i O med konstant fart, så $\alpha=0$ og første led i (16-14) er nul. B ligger i afstanden $r=OB$ fra O. Ved $\theta=90^\circ$ står B lige til venstre for O: $\boldsymbol r_B=-r\,\boldsymbol i$.`,
  s: [r`$$\boldsymbol v_B=\omega\boldsymbol k\times(-r\,\boldsymbol i)=-\omega r\,\boldsymbol j=«vBy|m/s:4»\,\boldsymbol j\ \text{m/s}$$`,
      r`$$\boldsymbol a_B=\underbrace{\boldsymbol\alpha\times\boldsymbol r_B}_{0}-\omega^2\boldsymbol r_B=\omega^2r\,\boldsymbol i=«aBx|m/s²:4»\,\boldsymbol i\ \text{m/s}^2$$`],
  r: r`Krydsprodukt i planen: $\boldsymbol k\times\boldsymbol i=\boldsymbol j$ og $\boldsymbol k\times\boldsymbol j=-\boldsymbol i$. Derfor er $\boldsymbol k\times(-r\boldsymbol i)=-r\boldsymbol j$.`,
  n: 'Tjek: B kører lige nedad (hjulet drejer mod uret, og B er til venstre), og accelerationen peger ind mod O, altså mod højre.' };
var S_GEO90 = { h: r`Geometri: vektoren $\boldsymbol r_{A/B}$ fra B til A`,
  hv: r`Vi skal bruge $\boldsymbol r_{A/B}$ i både hastigheds- og accelerationsligningen. B ligger $e$ over føringen (B er i samme højde som O), og stangen har længden $l$. Stangen, den lodrette afstand og den vandrette afstand danner en retvinklet trekant.`,
  s: [r`$$\sin\varphi=\frac{e}{l}\ \Rightarrow\ \varphi=«phi|°:4»^\circ$$`,
      r`$$d_x=l\cos\varphi=\sqrt{l^2-e^2}=«dx|m:4»\ \text{m},\qquad \boldsymbol r_{A/B}=-d_x\,\boldsymbol i-e\,\boldsymbol j=(«rx|m:4»\,\boldsymbol i+«ry|m:4»\,\boldsymbol j)\ \text{m}$$`],
  r: r`Pythagoras: $d_x^2+e^2=l^2$, så $d_x=\sqrt{l^2-e^2}$. A ligger til venstre for B og under B, derfor er begge komponenter negative.` };
var S_VEL90 = { h: 'Relativ hastighed mellem A og B', f: 'd1_RELV',
  hv: r`A og B sidder på den samme stive stang, så (16-16) gælder. $\boldsymbol v_B$ er kendt fra krumtappen. A er bundet til den vandrette føring, så $\boldsymbol v_A=v_A\boldsymbol i$ (kun størrelsen er ukendt). Stangens $\omega_{AB}$ er også ukendt: to ukendte, og vi har to ligninger (i og j).`,
  s: [r`$$v_A\boldsymbol i=\boldsymbol v_B+\omega_{AB}\boldsymbol k\times(r_x\boldsymbol i+r_y\boldsymbol j)=\boldsymbol v_B+\omega_{AB}\,(r_x\boldsymbol j-r_y\boldsymbol i)$$ Med $r_x=-d_x$ og $r_y=-e$ og $\boldsymbol v_B=v_{By}\boldsymbol j$: $$v_A\boldsymbol i=\omega_{AB}\,e\,\boldsymbol i+(v_{By}-\omega_{AB}\,d_x)\,\boldsymbol j$$`,
      r`<b>j-komponent</b> (A bevæger sig ikke lodret): $$0=v_{By}-\omega_{AB}\,d_x\ \Rightarrow\ \omega_{AB}=\frac{v_{By}}{d_x}=\frac{«vBy|m/s:4»}{«dx|m:4»}=«W|rad/s:4»\ \text{rad/s}\ \ («retW»)$$`,
      r`<b>i-komponent</b>: $$v_A=\omega_{AB}\,e=«W|rad/s:4»\cdot«e|m:3»=«vA|m/s:4»\ \text{m/s}\ \ («retvA»)$$`],
  r: 'Vi løser først den ligning, der kun har én ukendt (j-komponenten), og sætter resultatet ind i den anden. Negativt fortegn på $\\omega_{AB}$ betyder med uret, fordi mod uret er positiv.',
  n: r`Tjek med øjebliksrotationscentret (IC): $\boldsymbol v_A$ er vandret og $\boldsymbol v_B$ lodret, så IC ligger lodret over A og vandret ud for B. Afstandene er $r_{B/IC}=d_x$ og $r_{A/IC}=e$, så $\omega_{AB}=v_B/d_x$ og $v_A=\omega_{AB}\,e$: samme tal som ovenfor.` };
var S_ACC90 = { h: 'Relativ acceleration mellem A og B', f: 'd1_RELA',
  hv: r`Samme idé som for hastigheden, men nu med to led mere: det tangentielle led $\boldsymbol\alpha_{AB}\times\boldsymbol r_{A/B}$ (står vinkelret på stangen) og det normale led $-\omega_{AB}^2\boldsymbol r_{A/B}$ (peger langs stangen mod B). $\omega_{AB}$ er kendt fra hastigheden, så normalleddet er et tal. Ukendte: $\alpha_{AB}$ og $a_A$. Føringen er vandret, så $\boldsymbol a_A=a_A\boldsymbol i$.`,
  s: [r`$$a_A\boldsymbol i=\boldsymbol a_B+\alpha_{AB}\,(r_x\boldsymbol j-r_y\boldsymbol i)-\omega_{AB}^2(r_x\boldsymbol i+r_y\boldsymbol j)$$ Med $r_x=-d_x$, $r_y=-e$ og $\boldsymbol a_B=a_{Bx}\boldsymbol i$: $$a_A\boldsymbol i=(a_{Bx}+\alpha_{AB}\,e+\omega_{AB}^2d_x)\,\boldsymbol i+(-\alpha_{AB}\,d_x+\omega_{AB}^2e)\,\boldsymbol j$$ hvor $\omega_{AB}^2=«W2|:4»\ \text{rad}^2/\text{s}^2$.`,
      r`<b>j-komponent</b>: $$0=-\alpha_{AB}\,d_x+\omega_{AB}^2\,e\ \Rightarrow\ \alpha_{AB}=\frac{\omega_{AB}^2\,e}{d_x}=\frac{«W2|:4»\cdot«e|m:3»}{«dx|m:4»}=«al|rad/s²:4»\ \text{rad/s}^2\ \ («retAl»)$$`,
      r`<b>i-komponent</b>: $$a_A=a_{Bx}+\alpha_{AB}\,e+\omega_{AB}^2d_x=«aBx|m/s²:4»+«al|rad/s²:3»\cdot«e|m:3»+«W2|:4»\cdot«dx|m:4»=«aA|m/s²:4»\ \text{m/s}^2\ \ («retaA»)$$`],
  r: 'Isolér den ukendte i den ligning, der kun har én ukendt, og sæt den ind i den anden. $\\omega_{AB}$ indgår kun i anden potens, så fortegnet på $\\omega_{AB}$ er ligegyldigt i accelerationsligningen.',
  n: r`Tjek: er stangen uendelig lang, følger A bare B's vandrette bevægelse, og $a_A\approx a_{Bx}=«aBx|m/s²:3»$ m/s². Stangens drejning lægger lidt oveni: rimeligt.` };

var P6 = { n: 90, r: 0.08, l: 0.40, e: 0.05, th: 90 };
var P5 = { n: 75, r: 0.12, l: 0.50, e: 0.10, th: 0 };
var P9 = { n: 100, r: 0.09, l: 0.42, e: 0.06, th: 60 };
var P10 = { n: 90, r: 0.12, l: 0.50, e: 0.15, th: 90 };
var P8 = { n: 60, r: 0.10, l: 0.45, e: 0.10, th: 90 };
var DEKK = { n: 60, r: 0.10, l: 0.45, e: 0.10, th: 90 };   /* eksamensopgavens egne tal (A26 opg. 1) */

TEMA[0] = {
  kort: 'Buesav',
  titel: 'Maskinbuesav: krumtap og plejlstang',
  under: 'Et jævnt roterende svinghjul driver en klinge frem og tilbage via en plejlstang. Du træner hastighed og acceleration af to punkter på samme stive legeme.',
  formler: [
    [r`\omega=\dfrac{2\pi n}{60},\quad v=\omega r,\quad a_n=\omega^2r,\quad a_t=\alpha r`, 'Omdrejninger til rad/s, fart og accelerationens to dele i cirkelbevægelse (16-8, 16-11, 16-12)'],
    [r`\boldsymbol v=\boldsymbol\omega\times\boldsymbol r_P,\qquad \boldsymbol a=\boldsymbol\alpha\times\boldsymbol r-\omega^2\boldsymbol r`, 'Punkt på legeme om fast akse (16-9, 16-14)'],
    [r`\boldsymbol v_B=\boldsymbol v_A+\boldsymbol\omega\times\boldsymbol r_{B/A}`, 'Relativ hastighed på samme stive legeme (16-16)'],
    [r`\boldsymbol a_B=\boldsymbol a_A+\boldsymbol\alpha\times\boldsymbol r_{B/A}-\omega^2\boldsymbol r_{B/A}`, 'Relativ acceleration (16-19)'],
    [r`\boldsymbol k\times\boldsymbol i=\boldsymbol j,\qquad \boldsymbol k\times\boldsymbol j=-\boldsymbol i`, 'Krydsprodukt i planen: k × (x i + y j) = x j − y i'],
    [r`\sin\varphi=\dfrac{\text{lodret afstand}}{l},\quad d_x=\sqrt{l^2-d_y^2}`, 'Geometri for plejlstangen (Pythagoras)'],
    [r`v=\omega\,r_{P/IC}`, 'Tjek med øjebliksrotationscentret (IC)']],
  opg: [

/* 1 ---------------------------------------------------------------- */
{ lvl: 1, titel: 'Karrusellen: fart og acceleration',
  tekst: [r`En karrusel drejer jævnt rundt med $12\ \text{omdr/min}$. Et barn sidder på en hest i afstanden $r=3{,}0\ \text{m}$ fra midten.`, 'Find karrusellens vinkelhastighed, barnets fart og barnets acceleration (størrelse).'],
  calc: function () { var w = 2 * PI * 12 / 60, rr = 3; return { w: w, v: w * rr, an: w * w * rr, rr: rr }; },
  svar: [{ k: 'w', lbl: r`$\omega$`, u: 'rad/s' }, { k: 'v', lbl: r`$v$`, u: 'm/s' }, { k: 'an', lbl: r`$a$`, u: 'm/s²' }],
  hint: 'Tænk på en gammeldags grammofonplade: en omgang er 2π rad, og farten er "omkreds pr. tid". Farten konstant, så accelerationen peger kun ind mod midten.',
  los: [
    { h: 'Hverdagsbilledet: en omgang er 2π radianer',
      hv: 'Karrusellen drejer 12 gange rundt på et minut, altså én omgang hvert 5. sekund. Hver omgang er $2\\pi$ rad (hele cirklen), og vi vil have vinkelhastigheden i rad/s, fordi bogens formler regner i radianer.',
      s: r`$$\omega=\frac{2\pi\cdot12}{60}=«w|rad/s:4»\ \text{rad/s}$$`,
      r: 'Enhedsomregning: gang med $2\\pi$ rad pr. omgang og divider med 60 s pr. minut.' },
    { h: 'Barnets fart', f: 'd1_VR',
      hv: r`Barnet kører i en cirkel med radius $r$. Alle punkter på karrusellen har samme $\omega$, men jo længere ude, jo længere skal de nå på samme tid, så farten vokser med $r$. Her er $v$ farten (størrelsen af hastigheden), $\omega$ vinkelhastigheden og $r$ afstanden fra drejningsaksen.`,
      s: r`$$v=\omega r=«w|rad/s:4»\cdot3{,}0=«v|m/s:4»\ \text{m/s}$$`,
      n: 'Tjek: 3,8 m/s er ca. 13,6 km/h. Det er et rask løb, rimeligt for en karrusel i kanten.' },
    { h: 'Accelerationen: kun den, der drejer barnet ind', f: ['d1_AN', 'd1_AT'],
      hv: r`Farten ændrer sig ikke ($\alpha=0$), så den tangentielle acceleration $a_t=\alpha r$ er nul. Tilbage er normalaccelerationen $a_n=\omega^2 r$, der hele tiden drejer hastighedsvektoren, så barnet følger cirklen. Den peger ind mod midten.`,
      s: r`$$a=a_n=\omega^2r=(«w|rad/s:4»)^2\cdot3{,}0=«an|m/s²:4»\ \text{m/s}^2$$`,
      n: 'Tjek: ca. 0,48 g mod midten. Det er den kraft, du mærker i ryggen, når karrusellen holder dig på cirklen.' }] },

/* 2 ---------------------------------------------------------------- */
{ lvl: 1, titel: 'Ventilatoren sætter fart på',
  tekst: [r`En ventilator med vingeradius $r=0{,}20\ \text{m}$ starter fra stilstand og får konstant vinkelacceleration, så den på $5{,}0\ \text{s}$ når $600\ \text{omdr/min}$.`, r`Find vinkelaccelerationen $\alpha$ og, <b>i det øjeblik den når 600 omdr/min</b>, vingespidsens tangentielle acceleration $a_t$ og normalacceleration $a_n$.`],
  calc: function () { var w = 2 * PI * 600 / 60, al = w / 5, rr = 0.2; return { w: w, al: al, at: al * rr, an: w * w * rr }; },
  svar: [{ k: 'al', lbl: r`$\alpha$`, u: 'rad/s²' }, { k: 'at', lbl: r`$a_t$`, u: 'm/s²' }, { k: 'an', lbl: r`$a_n$`, u: 'm/s²' }],
  hint: 'Som en cykelhjul, du speeder op: vinkelhastigheden vokser jævnt med tiden. Accelerationen har to dele: én der øger farten (tangentiel) og én der drejer retningen (normal).',
  los: [
    { h: 'Slutvinkelhastigheden i rad/s',
      hv: 'Vi skal bruge rad/s i bogens formler, og ventilatoren er opgivet i omdrejninger pr. minut.',
      s: r`$$\omega=\frac{2\pi\cdot600}{60}=«w|rad/s:4»\ \text{rad/s}$$`,
      r: 'Enhedsomregning: ×2π for omdrejninger til rad, ÷60 for minutter til sekunder.' },
    { h: 'Vinkelaccelerationen', f: 'd1_OMEGA',
      hv: r`Vinkelaccelerationen er konstant, så (16-5) gælder. Her er $\omega_0=0$ (fra stilstand), $\omega$ sluthastigheden, $\alpha_c$ vinkelaccelerationen og $t=5{,}0$ s tiden.`,
      s: r`$$\omega=\omega_0+\alpha_c t\ \Rightarrow\ \alpha=\frac{\omega-\omega_0}{t}=\frac{«w|rad/s:4»-0}{5{,}0}=«al|rad/s²:4»\ \text{rad/s}^2$$`,
      r: r`Isolér $\alpha_c$: træk $\omega_0$ fra begge sider og del med $t$.` },
    { h: 'To dele af accelerationen på vingespidsen', f: ['d1_AT', 'd1_AN'],
      hv: r`Tangentiel acceleration $a_t=\alpha r$ øger farten (længs med cirklen). Normalaccelerationen $a_n=\omega^2r$ drejer retningen ind mod aksen. De står vinkelret på hinanden. Vi regner med $\omega$ fra slutøjeblikket.`,
      s: r`$$a_t=\alpha r=«al|rad/s²:4»\cdot0{,}20=«at|m/s²:4»\ \text{m/s}^2$$ $$a_n=\omega^2r=(«w|rad/s:4»)^2\cdot0{,}20=«an|m/s²:4»\ \text{m/s}^2$$`,
      n: 'Tjek: normalaccelerationen er næsten 300 gange større end den tangentielle. Ved høj fart er det den, der dominerer (ca. 80 g på vingespidsen).' }] },

/* 3 ---------------------------------------------------------------- */
{ lvl: 1, titel: 'Krumtappen i komponenter: v = ω × r',
  tekst: [r`Et svinghjul drejer med den konstante vinkelhastighed $\omega=6{,}0\ \text{rad/s}$ <b>mod uret</b> om O. Punktet B sidder på hjulet og har i et givet øjeblik koordinaterne $\boldsymbol r_B=0{,}080\,\boldsymbol i+0{,}060\,\boldsymbol j\ \text{m}$ (x mod højre, y opad).`, r`Find komponenterne af B's hastighed $\boldsymbol v_B=(v_x,v_y)$ og acceleration $\boldsymbol a_B=(a_x,a_y)$. Fortegn tæller.`],
  fig: figAkser,
  calc: function () { var w = 6, x = 0.08, y = 0.06; return { vx: -w * y, vy: w * x, ax: -w * w * x, ay: -w * w * y, vb: w * Math.hypot(x, y) }; },
  svar: [{ k: 'vx', lbl: r`$v_x$`, u: 'm/s' }, { k: 'vy', lbl: r`$v_y$`, u: 'm/s' }, { k: 'ax', lbl: r`$a_x$`, u: 'm/s²' }, { k: 'ay', lbl: r`$a_y$`, u: 'm/s²' }],
  hint: r`Mod uret er positiv, så $\boldsymbol\omega=+6\boldsymbol k$. Husk $\boldsymbol k\times\boldsymbol i=\boldsymbol j$ og $\boldsymbol k\times\boldsymbol j=-\boldsymbol i$. Accelerationen peger ind mod O, når farten er konstant.`,
  los: [
    { h: 'Hverdagsbilledet: et punkt på en cykelhjulsfælg',
      hv: 'Et punkt på en snurrende fælg bevæger sig altid vinkelret på stangen fra navet ud til punktet, ikke ud ad den. Det er præcis, hvad et krydsprodukt giver os: en vektor vinkelret på både $\\boldsymbol\\omega$ og $\\boldsymbol r$.' },
    { h: 'Hastigheden som krydsprodukt', f: 'd1_VCROSS',
      hv: r`Hjulet drejer om en fast akse i O, så (16-9) gælder: $\boldsymbol v=\boldsymbol\omega\times\boldsymbol r$. Her er $\boldsymbol\omega=\omega\boldsymbol k$ (k peger ud af papiret, og mod uret er positiv) og $\boldsymbol r$ vektoren fra O til B.`,
      s: r`$$\boldsymbol v_B=6\boldsymbol k\times(0{,}080\boldsymbol i+0{,}060\boldsymbol j)=6\,(0{,}080\,\boldsymbol k\times\boldsymbol i+0{,}060\,\boldsymbol k\times\boldsymbol j)=6\,(0{,}080\,\boldsymbol j-0{,}060\,\boldsymbol i)$$ $$\boldsymbol v_B=(«vx|m/s:3»\,\boldsymbol i+«vy|m/s:3»\,\boldsymbol j)\ \text{m/s}$$`,
      r: r`Regneregler for enhedsvektorerne i planen: $\boldsymbol k\times\boldsymbol i=\boldsymbol j$ og $\boldsymbol k\times\boldsymbol j=-\boldsymbol i$. Generelt er $\boldsymbol k\times(x\boldsymbol i+y\boldsymbol j)=x\boldsymbol j-y\boldsymbol i$.`,
      n: r`Tjek: $\boldsymbol v_B\cdot\boldsymbol r_B=0$ (hastigheden står vinkelret på radius), og størrelsen er $\omega r=6\cdot0{,}1=«vb|m/s:3»$ m/s.` },
    { h: 'Accelerationen', f: 'd1_ACROSS',
      hv: r`Farten er konstant, så $\alpha=0$, og første led i (16-14) forsvinder. Tilbage er $-\omega^2\boldsymbol r$: en vektor, der peger fra B ind mod O.`,
      s: r`$$\boldsymbol a_B=-\omega^2\boldsymbol r_B=-36\,(0{,}080\boldsymbol i+0{,}060\boldsymbol j)=(«ax|m/s²:3»\,\boldsymbol i+«ay|m/s²:3»\,\boldsymbol j)\ \text{m/s}^2$$`,
      r: r`Gang tallet $-36$ ind på hver komponent: $-36\cdot0{,}080$ og $-36\cdot0{,}060$.`,
      n: 'Tjek: begge komponenter er negative, fordi B ligger oppe til højre for O, og accelerationen peger ned mod venstre, ind mod O.' }] },

/* 4 ---------------------------------------------------------------- */
{ lvl: 2, titel: 'Stigen glider: relativ hastighed på én stang',
  tekst: [r`En stige med længden $L=4{,}0\ \text{m}$ står med foden A på gulvet og toppen B mod en lodret væg. Stigen danner $60^\circ$ med gulvet. Foden A glider væk fra væggen med den konstante fart $v_A=0{,}50\ \text{m/s}$.`, r`Find stigens vinkelhastighed $\omega_{AB}$ (mod uret regnes positiv) og farten af toppen B, i det øjeblik hvor vinklen er $60^\circ$.`],
  fig: figStige,
  calc: function () { var L = 4, t = 60 * PI / 180, vA = 0.5, rx = -L * Math.cos(t), ry = L * Math.sin(t); var W = vA / (L * Math.sin(t)); return { L: L, rx: rx, ry: ry, W: W, vB: -W * L * Math.cos(t), vBm: W * L * Math.cos(t) }; },
  svar: [{ k: 'W', lbl: r`$\omega_{AB}$`, u: 'rad/s' }, { k: 'vBm', lbl: r`$v_B$`, u: 'm/s' }],
  hint: 'Foden bevæger sig vandret og toppen lodret, begge er bundet af en føring (gulv, væg). Sæt v_B = v_A + ω × r_B/A op med to ukendte og to ligninger. Så er toppens vandrette hastighed nul.',
  los: [
    { h: 'Hverdagsbilledet og de to bindinger',
      hv: 'Når en stige glider, er stigen ét stift legeme: afstanden mellem A og B ændrer sig ikke. Foden kan kun flytte sig langs gulvet ($\\boldsymbol v_A$ vandret), og toppen kun langs væggen ($\\boldsymbol v_B$ lodret). Det er de to bindinger, der gør opgaven løselig.',
      s: r`Vælg x mod højre og y opad. Så er $\boldsymbol v_A=0{,}50\,\boldsymbol i$ og $\boldsymbol v_B=v_B\,\boldsymbol j$. Ukendte: $v_B$ og $\omega_{AB}$.` },
    { h: r`Vektoren $\boldsymbol r_{B/A}$ fra A til B`,
      hv: 'Vi regner fra det punkt, vi kender (A), til det, vi vil finde (B). Væggen står til venstre, så B ligger til venstre for og over A.',
      s: r`$$\boldsymbol r_{B/A}=-L\cos60^\circ\,\boldsymbol i+L\sin60^\circ\,\boldsymbol j=(«rx|m:4»\,\boldsymbol i+«ry|m:4»\,\boldsymbol j)\ \text{m}$$`,
      r: 'Trigonometri i den retvinklede trekant: den vandrette side er $L\\cos60^\\circ$ (hosliggende) og den lodrette $L\\sin60^\\circ$ (modstående).' },
    { h: 'Relativ hastighed', f: 'd1_RELV',
      hv: r`A og B sidder på samme stive stige, så (16-16) gælder med B som det søgte punkt: $\boldsymbol v_B=\boldsymbol v_A+\boldsymbol\omega\times\boldsymbol r_{B/A}$. To ukendte ($v_B$, $\omega_{AB}$), to ligninger (i og j).`,
      s: [r`$$v_B\boldsymbol j=0{,}50\boldsymbol i+\omega_{AB}\boldsymbol k\times(r_x\boldsymbol i+r_y\boldsymbol j)=0{,}50\boldsymbol i+\omega_{AB}(r_x\boldsymbol j-r_y\boldsymbol i)$$ $$v_B\boldsymbol j=(0{,}50-\omega_{AB}\,r_y)\,\boldsymbol i+\omega_{AB}\,r_x\,\boldsymbol j$$`,
          r`<b>i-komponent</b> (toppen bevæger sig ikke vandret): $$0=0{,}50-\omega_{AB}\,r_y\ \Rightarrow\ \omega_{AB}=\frac{0{,}50}{«ry|m:4»}=«W|rad/s:4»\ \text{rad/s}\ (\text{mod uret})$$`,
          r`<b>j-komponent</b>: $$v_B=\omega_{AB}\,r_x=«W|rad/s:4»\cdot(«rx|m:4»)=«vB|m/s:4»\ \text{m/s}$$ Altså bevæger toppen sig <b>nedad</b> med farten $v_B=«vBm|m/s:4»$ m/s.`],
      r: r`Vi løser den ligning, der kun har én ukendt, først (i-komponenten), og indsætter. Reglen $\boldsymbol k\times\boldsymbol i=\boldsymbol j$ og $\boldsymbol k\times\boldsymbol j=-\boldsymbol i$ giver $\boldsymbol k\times\boldsymbol r=r_x\boldsymbol j-r_y\boldsymbol i$.`,
      n: 'Tjek: foden flytter sig, og toppen falder, så stigen drejer mod uret (fra stående mod liggende): positiv $\\omega_{AB}$. Toppen falder langsommere end foden bevæger sig, fordi 60° er stejlt: $v_B=v_A/\\tan60^\\circ$.' }] },

/* 5 ---------------------------------------------------------------- */
{ lvl: 2, titel: 'Buesaven øverst: stangen drejer slet ikke',
  tekst: [r`En maskinbuesav har et svinghjul, der drejer jævnt <b>mod uret</b> med $75\ \text{omdr/min}$. Krumtappen er $OB=120\ \text{mm}$ og plejlstangen $AB=500\ \text{mm}$. A glider i en vandret føring $100\ \text{mm}$ under O. Se figuren.`, r`Krumtappen står lodret op ($\theta=0^\circ$, B er lige over O). Find den vandrette afstand $d_x$ mellem A og B, vinklen $\varphi$ mellem stang og vandret, klingens fart $v_A$ og stangens vinkelhastighed $\omega_{AB}$ (størrelse).`],
  fig: function () { return figBue(P5, 'd1o5'); },
  calc: function () { var k = bue(P5); k.dxm = k.dx; return k; },
  svar: [{ k: 'dx', lbl: r`$d_x$`, u: 'mm' }, { k: 'phi', lbl: r`$\varphi$`, u: '°' }, { k: 'vAm', lbl: r`$v_A$`, u: 'm/s' }, { k: 'Wm', lbl: r`$\omega_{AB}$`, u: 'rad/s', abs: 0.003 }],
  hint: 'Når B er øverst, kører den vandret, og A kører også vandret. Kan stangen så overhovedet være ved at dreje? Tænk på en vognstang i et øjebliks ren parallel bevægelse (translation).',
  los: [
    S_OM,
    { h: 'Krumtappen: B ligger lige over O', f: 'd1_VCROSS',
      hv: r`Hjulet drejer om en fast akse i O, så (16-9) gælder. Ved $\theta=0^\circ$ er $\boldsymbol r_B=r\,\boldsymbol j$ (B lige over O).`,
      s: r`$$\boldsymbol v_B=\omega\boldsymbol k\times(r\,\boldsymbol j)=-\omega r\,\boldsymbol i=-«w|rad/s:4»\cdot«r|m:3»\,\boldsymbol i=«vBx|m/s:4»\,\boldsymbol i\ \text{m/s}$$`,
      r: r`$\boldsymbol k\times\boldsymbol j=-\boldsymbol i$.`,
      n: 'B kører vandret mod venstre (mod uret, og B er øverst). Det er toppen af cirklen.' },
    { h: 'Geometri: afstandene mellem A og B',
      hv: r`B ligger $r+e$ over A (O ligger $e$ over føringen, og B ligger $r$ over O). Stangen er $l=500$ mm, så Pythagoras giver den vandrette afstand.`,
      s: [r`$$d_y=r+e=«dy|m:3»\ \text{m},\qquad \sin\varphi=\frac{d_y}{l}\ \Rightarrow\ \varphi=«phi|°:4»^\circ$$`,
          r`$$d_x=\sqrt{l^2-d_y^2}=\sqrt{0{,}500^2-«dy|m:3»^2}=«dx|mm:4»\ \text{mm},\qquad \boldsymbol r_{A/B}=(«rx|m:4»\,\boldsymbol i+«ry|m:4»\,\boldsymbol j)\ \text{m}$$`],
      r: 'Pythagoras: $d_x^2+d_y^2=l^2$. Vinklen fås fra $\\sin\\varphi=d_y/l$ (modstående over hypotenusen), og $\\sin^{-1}$ giver grader.' },
    { h: 'Relativ hastighed', f: 'd1_RELV',
      hv: r`Samme stive stang, så (16-16) gælder. A er bundet til føringen: $\boldsymbol v_A=v_A\boldsymbol i$. Ukendte: $v_A$ og $\omega_{AB}$.`,
      s: [r`$$v_A\boldsymbol i=\boldsymbol v_B+\omega_{AB}\,(r_x\boldsymbol j-r_y\boldsymbol i)=(v_{Bx}+\omega_{AB}\,d_y)\,\boldsymbol i-\omega_{AB}\,d_x\,\boldsymbol j$$`,
          r`<b>j-komponent</b>: $$0=-\omega_{AB}\,d_x\ \Rightarrow\ \omega_{AB}=0$$`,
          r`<b>i-komponent</b>: $$v_A=v_{Bx}+0=«vBx|m/s:4»\ \text{m/s}\ \ (\text{mod venstre})$$ Farten er $v_A=«vAm|m/s:4»$ m/s.`],
      r: 'Produktet $\\omega_{AB}\\cdot d_x=0$, og $d_x\\neq0$, så $\\omega_{AB}$ må være nul (nulreglen: et produkt er nul, når en faktor er nul).',
      n: r`Tjek med IC: både $\boldsymbol v_A$ og $\boldsymbol v_B$ er vandrette og parallelle, så de to vinkelrette linjer mødes aldrig: IC ligger uendeligt langt væk, og stangen bevæger sig i det øjeblik som ren translation. Alle punkter har samme fart, og $\omega_{AB}=0$. Accelerationen er dog <i>ikke</i> nul: stangens vinkelacceleration er stor i dette øjeblik.` }] },

/* 6 ---------------------------------------------------------------- */
{ lvl: 2, titel: 'Buesaven ved θ = 90°: hastighed',
  tekst: [r`Et svinghjul drejer jævnt <b>mod uret</b> med $90\ \text{omdr/min}$. Krumtappen er $OB=80\ \text{mm}$, plejlstangen $AB=400\ \text{mm}$, og A glider i en vandret føring $50\ \text{mm}$ under O. $\theta$ måles fra lodret opad, mod uret (se figuren).`, r`Find, når $\theta=90^\circ$ (B står lige til venstre for O), stangens vinkelhastighed $\omega_{AB}$ og klingens fart $v_A$ (størrelser).`],
  fig: function () { return figBue(P6, 'd1o6'); },
  calc: function () { return bue(P6); },
  svar: [{ k: 'Wm', lbl: r`$\omega_{AB}$`, u: 'rad/s' }, { k: 'vAm', lbl: r`$v_A$`, u: 'm/s' }],
  hint: 'Først krumtappen (fast akse, nem), så stangen: A kan kun bevæge sig vandret, og det giver den ene ligning, der alene bestemmer ω_AB.',
  los: [S_OM, S_KRUM90, S_GEO90, S_VEL90] },

/* 7 ---------------------------------------------------------------- */
{ lvl: 2, titel: 'Buesaven ved θ = 90°: acceleration',
  tekst: [r`Samme buesav som i opgave 6 ($90\ \text{omdr/min}$, $OB=80\ \text{mm}$, $AB=400\ \text{mm}$, føring $50\ \text{mm}$ under O, $\theta=90^\circ$). Fra opgave 6 er stangens vinkelhastighed $\omega_{AB}=«W|rad/s:4»\ \text{rad/s}$ (med uret, dvs. negativ).`, r`Find stangens vinkelacceleration $\alpha_{AB}$ og klingens acceleration $a_A$ (størrelser).`],
  fig: function () { return figBue(P6, 'd1o7'); },
  calc: function () { return bue(P6); },
  svar: [{ k: 'alm', lbl: r`$\alpha_{AB}$`, u: 'rad/s²' }, { k: 'aAm', lbl: r`$a_A$`, u: 'm/s²' }],
  hint: 'Samme opskrift som til hastigheden, men med to led mere: α × r (vinkelret på stangen) og −ω²r (langs stangen). Igen er det j-ligningen, der kun har én ukendt.',
  los: [S_KRUM90, S_GEO90, S_ACC90] },

/* 8 ---------------------------------------------------------------- */
{ lvl: 3, titel: 'Hvor hurtigt må hjulet dreje? (omvendt opgave)',
  tekst: [r`En buesav har $OB=100\ \text{mm}$, $AB=450\ \text{mm}$ og en vandret føring $100\ \text{mm}$ under O. Konstruktøren vil højst tillade accelerationen $a_A=12\ \text{m/s}^2$ af klingen ved $\theta=90^\circ$ (svinghjulet drejer mod uret med konstant fart).`, r`Hvilket omdrejningstal (omdr/min) giver netop $a_A=12\ \text{m/s}^2$ ved $\theta=90^\circ$? Find også stangens vinkelhastighed $\omega_{AB}$ (størrelse) ved dette omdrejningstal.`],
  fig: function () { return figBue({ n: 60, r: 0.10, l: 0.45, e: 0.10, th: 90 }, 'd1o8'); },
  calc: function () {
    var k1 = bue({ n: 60 / (2 * PI), r: 0.1, l: 0.45, e: 0.1, th: 90 });   /* ω = 1 rad/s */
    var K = k1.aA, w = Math.sqrt(12 / K), k = bue({ n: w * 60 / (2 * PI), r: 0.1, l: 0.45, e: 0.1, th: 90 });
    return { K: K, w: w, amax: 12, kW: 0.1 / k1.dx, kA: Math.pow(0.1 / k1.dx, 3), dx: k1.dx, Wm: k.Wm, W: k.W, al: k.al, aA: k.aA };
  },
  svar: [{ k: 'w', lbl: r`$n$`, u: 'omdr/min' }, { k: 'Wm', lbl: r`$\omega_{AB}$`, u: 'rad/s' }],
  hint: 'Regn hele kæden igennem med ω som bogstav i stedet for et tal. Alle accelerationsled indeholder ω², så a_A = K·ω², hvor K er et tal. Så er det bare at isolere ω.',
  los: [
    { h: 'Strategi: regn med ω som ubekendt',
      hv: r`Vi kender ikke $\omega$, men vi kender det ønskede svar ($a_A=12$). Hastigheder er proportionale med $\omega$ og accelerationer med $\omega^2$ (alle led i (16-14) og (16-19) indeholder $\omega^2$, hvis $\omega_{AB}\propto\omega$ og $\alpha_{AB}\propto\omega^2$). Så gælder $a_A=K\,\omega^2$, hvor $K$ kun afhænger af geometrien.`,
      s: r`Vi finder $K$ ved at regne kæden igennem med bogstaver.` },
    { h: 'Krumtappen og geometrien', f: ['d1_VCROSS', 'd1_ACROSS'],
      hv: r`Ved $\theta=90^\circ$ er $\boldsymbol r_B=-r\boldsymbol i$, og farten er konstant ($\alpha=0$). Føringen ligger $e=r=100$ mm under O, så B ligger $e$ over A.`,
      s: r`$$\boldsymbol v_B=-\omega r\,\boldsymbol j,\qquad \boldsymbol a_B=\omega^2r\,\boldsymbol i,\qquad d_x=\sqrt{l^2-e^2}=«dx|m:4»\ \text{m},\qquad \boldsymbol r_{A/B}=-d_x\boldsymbol i-e\boldsymbol j$$`,
      r: r`$\boldsymbol k\times(-r\boldsymbol i)=-r\boldsymbol j$.` },
    { h: r`Stangens vinkelhastighed udtrykt ved $\omega$`, f: 'd1_RELV',
      hv: r`Som i opgave 6: j-komponenten af (16-16) har kun $\omega_{AB}$ som ukendt, fordi $\boldsymbol v_A$ er vandret.`,
      s: r`$$0=v_{By}-\omega_{AB}\,d_x\ \Rightarrow\ \omega_{AB}=\frac{-\omega r}{d_x}=-\frac{r}{d_x}\,\omega=-«kW|:4»\,\omega$$`,
      r: 'Isolér $\\omega_{AB}$ ved at dividere med $d_x$. Kvotienten $r/d_x$ er et rent tal (m/m).' },
    { h: r`Stangens vinkelacceleration og klingens acceleration udtrykt ved $\omega$`, f: 'd1_RELA',
      hv: r`Som i opgave 7: j-komponenten af (16-19) giver $\alpha_{AB}$, i-komponenten giver $a_A$. Vi bruger, at $\omega_{AB}^2=(r/d_x)^2\omega^2$.`,
      s: [r`$$\alpha_{AB}=\frac{\omega_{AB}^2\,e}{d_x}=\left(\frac{r}{d_x}\right)^3\omega^2=«kA|:4»\,\omega^2$$`,
          r`$$a_A=a_{Bx}+\alpha_{AB}\,e+\omega_{AB}^2\,d_x=\omega^2\left[r+«kA|:4»\cdot r+«kW|:4»^2\cdot d_x\right]=«K|:4»\,\omega^2$$`],
      r: 'Sæt $\\omega^2$ uden for en klamme: alle tre led indeholder $\\omega^2$.',
      n: r`Tjek: ved $60$ omdr/min ($\omega=2\pi$) giver det $K\omega^2=«K|:4»\cdot39{,}48=4{,}89$ m/s²: samme tal som eksamenssættets løsning.` },
    { h: 'Isolér ω og omregn til omdrejninger pr. minut',
      s: r`$$12=«K|:4»\,\omega^2\ \Rightarrow\ \omega=\sqrt{\frac{12}{«K|:4»}}=«w|rad/s:4»\ \text{rad/s}=«w|omdr/min:4»\ \text{omdr/min}$$ $$\omega_{AB}=«kW|:4»\cdot«w|rad/s:4»=«Wm|rad/s:4»\ \text{rad/s}$$`,
      r: r`Kvadratrod på begge sider: $\omega^2=12/K\Rightarrow\omega=\sqrt{12/K}$ (den positive rod, fordi hjulet drejer mod uret). Så ×60/(2π) for omdrejninger pr. minut.`,
      n: 'Tjek: dobbelt omdrejningstal giver fire gange accelerationen, så 12 m/s² (ca. 2,5 gange 4,89) kræver et omdrejningstal ca. 1,57 gange 60 omdr/min, altså ca. 94 omdr/min. Det passer.' }] },

/* 9 ---------------------------------------------------------------- */
{ lvl: 3, titel: 'Buesaven ved θ = 60°: generel stilling',
  tekst: [r`En maskinbuesav har et svinghjul, der drejer jævnt <b>mod uret</b> med $100\ \text{omdr/min}$. Krumtappen er $OB=90\ \text{mm}$, plejlstangen $AB=420\ \text{mm}$, og A glider i en vandret føring $60\ \text{mm}$ under O. $\theta$ måles fra lodret opad, mod uret.`, r`Find, når $\theta=60^\circ$, stangens vinkelhastighed $\omega_{AB}$, stangens vinkelacceleration $\alpha_{AB}$ og klingens acceleration $a_A$ (alle som størrelser). Angiv også drejningsretningen eller retningen i svaret på papir.`],
  fig: function () { return figBue(P9, 'd1o9'); },
  calc: function () { var k = bue(P9); k.Bxm = k.Bx; return k; },
  svar: [{ k: 'Wm', lbl: r`$\omega_{AB}$`, u: 'rad/s' }, { k: 'alm', lbl: r`$\alpha_{AB}$`, u: 'rad/s²' }, { k: 'aAm', lbl: r`$a_A$`, u: 'm/s²' }],
  hint: r`Nu er B hverken lige ved siden af eller over O, så både $r_B$, $v_B$ og $a_B$ har to komponenter, og $\boldsymbol r_{A/B}$ har to komponenter med forskellig størrelse. Opskriften er den samme: j-ligningen først.`,
  los: [
    S_OM,
    { h: 'Krumtappen: B ved θ = 60°', f: ['d1_VCROSS', 'd1_ACROSS'],
      hv: r`Hjulet drejer jævnt om en fast akse i O, så $\alpha=0$. Ved $\theta=60^\circ$ (fra lodret, mod uret) ligger B til venstre for og over O: $\boldsymbol r_B=(-r\sin\theta)\boldsymbol i+(r\cos\theta)\boldsymbol j$.`,
      s: [r`$$\boldsymbol r_B=(«Bx|m:4»\,\boldsymbol i+«By|m:4»\,\boldsymbol j)\ \text{m}$$`,
          r`$$\boldsymbol v_B=\omega\boldsymbol k\times\boldsymbol r_B=\omega\,(B_x\boldsymbol j-B_y\boldsymbol i)=(«vBx|m/s:4»\,\boldsymbol i+«vBy|m/s:4»\,\boldsymbol j)\ \text{m/s}$$`,
          r`$$\boldsymbol a_B=-\omega^2\boldsymbol r_B=(«aBx|m/s²:4»\,\boldsymbol i+«aBy|m/s²:4»\,\boldsymbol j)\ \text{m/s}^2$$`],
      r: r`Sinus og cosinus af $60^\circ$: $\sin60^\circ=0{,}8660$, $\cos60^\circ=0{,}5$. Og $\boldsymbol k\times(x\boldsymbol i+y\boldsymbol j)=x\boldsymbol j-y\boldsymbol i$.`,
      n: 'Tjek: B er til venstre og over O. Hjulet drejer mod uret, så B bevæger sig nedad (og til venstre): begge hastighedskomponenter er negative. Accelerationen peger ind mod O (mod højre og ned).' },
    { h: r`Geometri: $\boldsymbol r_{A/B}$`,
      hv: r`B ligger $B_y+e$ over føringen, og stangen er $l=420$ mm. Her er den lodrette afstand ikke længere lig med $e$.`,
      s: [r`$$d_y=B_y+e=«dy|m:4»\ \text{m},\qquad \varphi=\sin^{-1}\frac{d_y}{l}=«phi|°:4»^\circ$$`,
          r`$$d_x=\sqrt{l^2-d_y^2}=«dx|m:4»\ \text{m},\qquad \boldsymbol r_{A/B}=(«rx|m:4»\,\boldsymbol i+«ry|m:4»\,\boldsymbol j)\ \text{m}$$`],
      r: r`Pythagoras: $d_x=\sqrt{l^2-d_y^2}$. A ligger til venstre for og under B, så begge komponenter er negative.` },
    { h: 'Relativ hastighed', f: 'd1_RELV',
      hv: r`Samme stive stang, så (16-16). A kører vandret: $\boldsymbol v_A=v_A\boldsymbol i$. Nu har $\boldsymbol v_B$ også en $\boldsymbol i$-komponent.`,
      s: [r`$$v_A\boldsymbol i=\boldsymbol v_B+\omega_{AB}\,(r_x\boldsymbol j-r_y\boldsymbol i)=(v_{Bx}+\omega_{AB}\,d_y)\,\boldsymbol i+(v_{By}-\omega_{AB}\,d_x)\,\boldsymbol j$$`,
          r`<b>j-komponent</b>: $$0=v_{By}-\omega_{AB}\,d_x\ \Rightarrow\ \omega_{AB}=\frac{«vBy|m/s:4»}{«dx|m:4»}=«W|rad/s:4»\ \text{rad/s}\ \ («retW»)$$`,
          r`<b>i-komponent</b>: $$v_A=v_{Bx}+\omega_{AB}\,d_y=«vBx|m/s:4»+(«W|rad/s:4»)\cdot«dy|m:4»=«vA|m/s:4»\ \text{m/s}\ \ («retvA»)$$`],
      r: r`Isolér $\omega_{AB}$ i j-ligningen (del med $d_x$), og indsæt i i-ligningen. Pas på fortegn: $\omega_{AB}$ er negativ, så leddet $\omega_{AB}\,d_y$ trækker fra.` },
    { h: 'Relativ acceleration', f: 'd1_RELA',
      hv: r`Samme stang igen, så (16-19). Nu har $\boldsymbol a_B$ to komponenter. $\boldsymbol a_A=a_A\boldsymbol i$, fordi føringen er vandret.`,
      s: [r`$$a_A\boldsymbol i=\boldsymbol a_B+\alpha_{AB}(r_x\boldsymbol j-r_y\boldsymbol i)-\omega_{AB}^2(r_x\boldsymbol i+r_y\boldsymbol j)$$ $$=(a_{Bx}+\alpha_{AB}\,d_y+\omega_{AB}^2d_x)\,\boldsymbol i+(a_{By}-\alpha_{AB}\,d_x+\omega_{AB}^2d_y)\,\boldsymbol j,\qquad \omega_{AB}^2=«W2|:4»$$`,
          r`<b>j-komponent</b>: $$0=a_{By}-\alpha_{AB}\,d_x+\omega_{AB}^2d_y\ \Rightarrow\ \alpha_{AB}=\frac{a_{By}+\omega_{AB}^2d_y}{d_x}=\frac{«aBy|m/s²:4»+«W2|:4»\cdot«dy|m:4»}{«dx|m:4»}=«al|rad/s²:4»\ \text{rad/s}^2\ \ («retAl»)$$`,
          r`<b>i-komponent</b>: $$a_A=a_{Bx}+\alpha_{AB}\,d_y+\omega_{AB}^2d_x=«aBx|m/s²:4»+(«al|rad/s²:4»)\cdot«dy|m:4»+«W2|:4»\cdot«dx|m:4»=«aA|m/s²:4»\ \text{m/s}^2\ \ («retaA»)$$`],
      r: 'Isolér $\\alpha_{AB}$ i den ligning, der kun har den ene ukendt, og indsæt i den anden. Husk, at $\\omega_{AB}^2$ er positiv, selv om $\\omega_{AB}$ er negativ.',
      n: 'Tjek: stangen drejer med uret, og vinkelaccelerationen er også med uret, så drejningen tager til. Krumtappens egen $\\omega^2 r$ er ca. 9,9 m/s², og klingens 9,0 m/s² er af samme størrelsesorden: rimeligt.' }] },

/* 10 ---------------------------------------------------------------- */
{ lvl: 3, eks: true, titel: 'Eksamens-tvilling: maskinbuesaven (hacksaw)',
  tekst: [r`Svinghjulet i en maskinbuesav drejer jævnt <b>mod uret</b> med $90\ \text{omdr/min}$. Krumtappen er $OB=120\ \text{mm}$, plejlstangen $AB=500\ \text{mm}$, og A (klingen) glider i en vandret føring $150\ \text{mm}$ under O. $\theta$ måles fra lodret opad, mod uret.`, r`Find klingens acceleration $\boldsymbol a_A$ og plejlstangens vinkelacceleration $\alpha_{AB}$, når $\theta=90^\circ$ (angiv størrelser her; retning på papir).`],
  fig: function () { return figBue(P10, 'd1o10'); },
  calc: function () { return bue(P10); },
  svar: [{ k: 'aAm', lbl: r`$a_A$`, u: 'm/s²' }, { k: 'alm', lbl: r`$\alpha_{AB}$`, u: 'rad/s²' }],
  hint: 'Samme fire trin som til eksamen: (1) krumtappen v_B og a_B, (2) relativ hastighed giver ω_AB, (3) relativ acceleration giver α_AB og a_A, (4) tjek med IC.',
  los: [S_OM, S_KRUM90, S_GEO90, S_VEL90, S_ACC90,
    { h: 'Svar',
      s: r`$$a_A=«aAm|m/s²:3»\ \text{m/s}^2\ \ («retaA»),\qquad \alpha_{AB}=«alm|rad/s²:3»\ \text{rad/s}^2\ \ («retAl»)$$`,
      n: 'Samme opbygning som eksamensopgaven (A26 opg. 1); kun tallene er nye. I eksamensopgaven (OB = 100 mm, AB = 450 mm, føring 100 mm under O, 60 omdr/min) giver samme metode a_A = 4,89 m/s² og α_AB = 0,467 rad/s².' }] }

  ] };
})();
