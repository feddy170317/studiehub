/* tema09.js · DYN2 tema 09: Skive og stang. 10 opgaver (3 let, 4 mellem, 3 svær), nr. 10 er eksamens-tvilling af opgave 9 i sæt A26
   (skive med hængslet stang: moment M på skiven, find α_skive og α_stang fra hvile). Fortegn: mod uret og mod højre er positive. */
(function () {
'use strict';
var r = String.raw, PI = Math.PI, G = 9.81;

/* formler brugt i løsningerne: [tex, navn, bogreference] (Hibbeler, Engineering Mechanics: Dynamics) */
Object.assign(FORM, {
  d9_ACC:  [r`\boldsymbol a=\boldsymbol a_t+\boldsymbol a_n=\boldsymbol\alpha\times\boldsymbol r-\omega^2\boldsymbol r`, 'Acceleration af et punkt i cirkelbevægelse', '(16-14) s. 335'],
  d9_REL:  [r`\boldsymbol a_B=\boldsymbol a_A+\boldsymbol\alpha\times\boldsymbol r_{B/A}-\omega^2\boldsymbol r_{B/A}`, 'Relativ acceleration, to punkter på samme stive legeme', '(16-19) s. 382'],
  d9_MO:   [r`\textstyle\sum M_O=I_O\,\alpha`, 'Momentligning om fast akse O', '(17-16) s. 443'],
  d9_NEWT: [r`\textstyle\sum F_x=m(a_G)_x,\qquad \sum F_y=m(a_G)_y`, 'Newtons 2. lov for tyngdepunktet G', '(17-17) s. 457'],
  d9_MG:   [r`\textstyle\sum M_G=I_G\,\alpha`, 'Momentligning om tyngdepunktet G', '(17-17) s. 457'],
  d9_ISK:  [r`I_O=\tfrac12\,m\,r^2`, 'Inertimoment, massiv skive om centrum', '(17-1) s. 414 og tabellen bagest i bogen'],
  d9_IST:  [r`I_G=\tfrac1{12}\,m\,L^2`, 'Inertimoment, slank stang om midten', '(17-1) s. 414 og tabellen bagest i bogen'],
  d9_STEI: [r`I=I_G+m\,d^2`, 'Parallelakse-sætningen (Steiner)', '(17-4) s. 419']
});

/* ---------- figurhjælp ---------- */
var COL = { k: '#d63a3a', b: '#0a7fc2', m: '#5a6b7d' };
function mk(i, c) { return '<marker id="' + i + '" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="' + c + '"/></marker>'; }
function svg(id, body) { return '<svg viewBox="0 0 560 260" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif"><defs>' + mk(id + 'm', COL.m) + mk(id + 'k', COL.k) + mk(id + 'b', COL.b) + '</defs>' + body + '</svg>'; }
function sub(a, b) { return a + '<tspan dy="4" font-size="12">' + b + '</tspan>'; }
function tx(x, y, s, c, a) { return '<text x="' + x + '" y="' + y + '" font-size="16" fill="' + (c || '#14202d') + '" text-anchor="' + (a || 'start') + '" font-style="italic">' + s + '</text>'; }
function ar(x1, y1, x2, y2, id, k) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + COL[k] + '" stroke-width="3" marker-end="url(#' + id + k + ')"/>'; }
function dm(x1, y1, x2, y2, id) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + COL.m + '" stroke-width="1.5" marker-start="url(#' + id + 'm)" marker-end="url(#' + id + 'm)"/>'; }
function dash(x1, y1, x2, y2) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + COL.m + '" stroke-width="1" stroke-dasharray="4 3"/>'; }
function disk(cx, cy, R) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="#eef6fc" stroke="#14202d" stroke-width="2"/><circle cx="' + cx + '" cy="' + cy + '" r="5" fill="#14202d"/>'; }
function rod(x, y1, y2) { return '<rect x="' + (x - 6) + '" y="' + y1 + '" width="12" height="' + (y2 - y1) + '" fill="#f6f9fc" stroke="#14202d" stroke-width="2"/>'; }
function dot(x, y, f) { return '<circle cx="' + x + '" cy="' + y + '" r="5" fill="' + (f || '#fff') + '" stroke="#14202d" stroke-width="2"/>'; }
function arc(cx, cy, rr, ccw, id, k) {   /* halvcirkel over centrum; ccw = mod uret */
  var d = ccw ? 'M' + (cx + rr) + ' ' + cy + ' A' + rr + ' ' + rr + ' 0 0 0 ' + (cx - rr) + ' ' + cy : 'M' + (cx - rr) + ' ' + cy + ' A' + rr + ' ' + rr + ' 0 0 1 ' + (cx + rr) + ' ' + cy;
  return '<path d="' + d + '" fill="none" stroke="' + COL[k] + '" stroke-width="3" marker-end="url(#' + id + k + ')"/>';
}
/* skive med stang hængslet nederst (som eksamensopgaven) */
function hf(id, o) {
  var s = disk(190, 70, 52) + rod(190, 122, 232) + dot(190, 122, o.weld ? '#14202d' : '#fff');
  s += dot(190, 177, '#14202d') + tx(198, 92, 'O') + tx(204, 138, 'A') + tx(204, 198, 'G') + tx(206, 240, 'B');
  s += dm(110, 70, 110, 122, id) + tx(102, 101, 'r', null, 'end') + dm(110, 122, 110, 232, id) + tx(102, 182, 'L', null, 'end');
  s += dash(106, 70, 186, 70) + dash(106, 122, 186, 122) + dash(106, 232, 186, 232);
  if (o.M) s += arc(190, 70, 22, true, id, 'k') + tx(190, 63, 'M', COL.k, 'middle');
  if (o.al) s += arc(190, 70, 42, true, id, 'b') + tx(252, 44, sub('α', 'd'), COL.b) + arc(190, 177, 28, false, id, 'b') + tx(232, 158, sub('α', 's'), COL.b);
  if (o.weld) s += tx(300, 130, 'stangen er svejst fast til skiven', COL.m);
  return svg(id, s);
}

var FIG_1 = svg('d9o1', disk(280, 130, 80) + arc(280, 130, 42, true, 'd9o1', 'k') + tx(280, 64, 'M', COL.k, 'middle') + ar(280, 130, 337, 187, 'd9o1', 'm') + tx(322, 164, 'r') + tx(266, 152, 'O', null, 'end') + tx(400, 134, 'm, r'));
var FIG_2 = svg('d9o2', disk(280, 110, 70) + dot(280, 180, '#14202d') + tx(292, 198, 'A') + tx(290, 132, 'O') + dm(240, 110, 240, 180, 'd9o2') + tx(234, 150, 'r', null, 'end') +
  arc(280, 110, 28, true, 'd9o2', 'b') + tx(322, 100, 'α', COL.b) + ar(280, 180, 380, 180, 'd9o2', 'k') + tx(372, 204, sub('a', 'A'), COL.k));
var FIG_3 = svg('d9o3', rod(280, 30, 230) + dot(280, 130, '#14202d') + ar(190, 36, 274, 36, 'd9o3', 'k') + tx(228, 26, 'F', COL.k) + tx(296, 40, 'A') + tx(296, 134, 'G') + tx(296, 234, 'B') +
  dm(350, 30, 350, 230, 'd9o3') + tx(362, 134, 'L') + tx(400, 100, 'glat is, set oppefra') + tx(400, 122, '(ingen friktion)'));
var FIG_4 = hf('d9o4', { al: true });
var FIG_5 = svg('d9o5', disk(280, 110, 70) + dot(280, 180, '#14202d') + tx(292, 200, 'A') + tx(292, 132, 'O') + arc(280, 110, 36, true, 'd9o5', 'k') + tx(280, 62, 'M', COL.k, 'middle') +
  ar(280, 180, 190, 180, 'd9o5', 'k') + tx(214, 204, sub('A', 'x'), COL.k) + dm(330, 110, 330, 180, 'd9o5') + tx(344, 152, 'r') + tx(380, 100, 'kraft fra stangen') + tx(380, 120, 'på skiven'));
var FIG_6 = svg('d9o6', '<rect x="200" y="30" width="180" height="50" rx="4" fill="#eef6fc" stroke="#14202d" stroke-width="2"/><circle cx="235" cy="92" r="11" fill="#f6f9fc" stroke="#14202d" stroke-width="2"/><circle cx="345" cy="92" r="11" fill="#f6f9fc" stroke="#14202d" stroke-width="2"/>' +
  rod(290, 80, 235) + dot(290, 80, '#fff') + dot(290, 158, '#14202d') + tx(304, 106, 'A') + tx(306, 162, 'G') + tx(306, 240, 'B') + ar(380, 55, 470, 55, 'd9o6', 'k') + tx(420, 44, sub('a', 'A'), COL.k) +
  dm(250, 80, 250, 235, 'd9o6') + tx(242, 162, 'L', null, 'end') + tx(400, 150, 'vogn, accelererer', COL.m) + tx(400, 172, 'stang hænger lodret'));
var FIG_7 = hf('d9o7', { M: true, weld: true });
var FIG_8 = hf('d9o8', { M: true, al: true });
var FIG_9 = svg('d9o9', disk(160, 95, 58) + dot(218, 95, '#fff') + rod(218, 95, 240) + dot(218, 168, '#14202d') + tx(166, 118, 'O') + tx(232, 90, 'A') + tx(232, 172, 'G') + tx(232, 246, 'B') +
  arc(160, 95, 26, true, 'd9o9', 'k') + tx(160, 56, 'M', COL.k, 'middle') + dm(160, 26, 218, 26, 'd9o9') + tx(189, 18, 'r', null, 'middle') + dash(160, 26, 160, 95) + dash(218, 26, 218, 95) +
  dm(280, 95, 280, 240, 'd9o9') + tx(292, 172, 'L') + tx(330, 120, 'stangen hænger i skivens') + tx(330, 142, 'kant, A er ud for O'));
var FIG_10 = hf('d9o10', { M: true });

/* ---------- fælles regnekerne for skive + hængslet stang (vandrette hængselkraft Ax, stangen hænger lodret fra A nederst på skiven) ---------- */
function H(md, rr, ms, L, M) {
  var IO = 0.5 * md * rr * rr, IG = ms * L * L / 12, h = L / 2;
  var c1 = ms * rr, c2 = ms * h, q = h / IG, k = 1 + c2 * q, c = c1 / k;
  var ad = M / (IO + rr * c), Ax = c * ad, as = -q * Ax;
  var aA = rr * ad, aG = aA + h * as, aB = aA + L * as;
  var d = rr + h;
  return { IO: IO, IG: IG, h: h, c1: c1, c2: c2, q: q, k: k, c: c, rc: rr * c, den: IO + rr * c, ad: ad, as: as, Ax: Ax, aA: aA, aG: aG, aB: aB,
    a0: M / IO, aw: M / (IO + IG + ms * d * d), Iw: IO + IG + ms * d * d, Ms: ms * aG };
}

/* ============================================================== */
TEMA[8] = {
  kort: 'Skive og stang',
  titel: 'Skive med hængslet stang',
  under: 'To legemer i et hængsel: hver sin vinkelacceleration, hver sine ligninger, og kun hængselkraften forbinder dem. Fra hvile er alt tangentielt.',
  formler: [
    [r`I_O=\tfrac12 m r^2,\qquad I_G=\tfrac1{12}mL^2`, 'Inertimoment: massiv skive om centrum, slank stang om midten'],
    [r`\textstyle\sum M_O=I_O\,\alpha`, 'Skive på fast akse O: momentligning om aksen'],
    [r`\boldsymbol a_B=\boldsymbol a_A+\boldsymbol\alpha\times\boldsymbol r_{B/A}-\omega^2\boldsymbol r_{B/A}`, 'Relativ acceleration; fra hvile (ω = 0) er alt tangentielt'],
    [r`\textstyle\sum F_x=m(a_G)_x,\quad \sum M_G=I_G\,\alpha`, 'Stang i generel plan bevægelse: kraft og moment om tyngdepunktet'],
    [r`I=I_G+m d^2`, 'Parallelakse-sætningen (når stangen er svejst fast til skiven)'],
    [r`\boldsymbol k\times\boldsymbol i=\boldsymbol j,\quad \boldsymbol k\times\boldsymbol j=-\boldsymbol i`, 'Krydsprodukt med akseretningen (mod uret = +k)'],
    [r`\alpha_d=\dfrac{M}{I_O+\tfrac14 m_s r^2},\ \ \alpha_s=-\dfrac{3r}{2L}\,\alpha_d`, 'Resultatet for hængslet stang under skiven (stang nederst, fra hvile)']
  ],
  opg: [

/* ====================== 1 · LET: skive om fast akse ====================== */
{ lvl: 1, titel: 'Karrusellen sættes i gang',
  tekst: [r`En lille massiv karrusel (en cirkulær skive) har massen $m=25\ \text{kg}$ og radius $r=0{,}60\ \text{m}$. Den kan dreje frit om den lodrette midterakse $O$ og står stille. Du lægger et moment $M=18\ \text{N m}$ på den, mod uret set oppefra.`,
          r`Find skivens inertimoment $I_O$ og vinkelaccelerationen $\alpha$ lige efter start.`],
  fig: FIG_1,
  calc: function () { var m = 25, rr = 0.6, M = 18, IO = 0.5 * m * rr * rr; return { IO: IO, al: M / IO }; },
  svar: [{ k: 'IO', lbl: r`$I_O$`, u: 'kg·m²' }, { k: 'al', lbl: r`$\alpha$`, u: 'rad/s²' }],
  hint: 'En tung og bred karrusel er svær at sætte i gang. Inertimomentet er tallet, der fortæller, hvor svær den er at dreje.',
  los: [
    { h: 'Inertimomentet: hvor modvillig skiven er mod at dreje', f: 'd9_ISK',
      hv: r`Masse langt fra aksen er sværere at få til at dreje end masse tæt på aksen, og det samler inertimomentet i ét tal. Skiven er massiv og drejer om midten, så vi bruger bogens (og tabellens) værdi for en massiv skive. Symbolerne: $m$ er massen, $r$ er radius.`,
      s: r`$$I_O=\tfrac12 m r^2=\tfrac12\cdot25\cdot0{,}60^2=«IO|kg·m²:3»\ \text{kg m}^2$$`,
      r: r`Regn potensen først: $0{,}60^2=0{,}36$. Derefter ganges $\tfrac12\cdot25\cdot0{,}36$.` },
    { h: 'Bevægelsesligningen for en skive på fast akse', f: 'd9_MO',
      hv: r`Skiven drejer om ét fast punkt $O$, og vi tager momenter om netop $O$. Lejekraften i $O$ og vægten virker i selve aksen og har arm nul, så de giver intet moment. Tilbage er kun $M$. Symbolerne: $\alpha$ er vinkelaccelerationen, $I_O$ er inertimomentet om $O$.`,
      s: r`$$M=I_O\,\alpha\ \Rightarrow\ \alpha=\frac{M}{I_O}=\frac{18}{«IO|kg·m²:3»}=«al|rad/s²:3»\ \text{rad/s}^2$$`,
      r: 'Isolér α: del begge sider af lighedstegnet med I_O.',
      n: r`Tjek: $\text{N m}/\text{kg m}^2=\text{rad/s}^2$, fordi $1\ \text{N}=1\ \text{kg m/s}^2$. Efter 1 s drejer skiven med ca. «al|rad/s:2» rad/s, altså knap én omdrejning på 1,5 s. Rimeligt for en let karrusel.` }
  ] },

/* ====================== 2 · LET: tangential og normal acceleration ====================== */
{ lvl: 1, titel: 'Cykelhjulet sættes i gang',
  tekst: [r`Et cykelhjul med radius $r=0{,}35\ \text{m}$ står stille og får vinkelaccelerationen $\alpha=6{,}0\ \text{rad/s}^2$ (mod uret). Punktet $A$ sidder nederst på hjulet.`,
          r`Find a) $A$'s acceleration $a_0$ lige ved start, og b) normalaccelerationen $a_n$ og den samlede acceleration $a$ på det tidspunkt, hvor hjulet drejer med $\omega=4{,}0\ \text{rad/s}$ (α er stadig $6{,}0\ \text{rad/s}^2$).`],
  fig: FIG_2,
  calc: function () { var rr = 0.35, al = 6, om = 4; var a0 = al * rr, an = om * om * rr; return { a0: a0, an: an, a: Math.hypot(a0, an) }; },
  svar: [{ k: 'a0', lbl: r`$a_0$ (start)`, u: 'm/s²' }, { k: 'an', lbl: r`$a_n$`, u: 'm/s²' }, { k: 'a', lbl: r`$a$ (samlet)`, u: 'm/s²' }],
  hint: 'Et skub på pedalen får først hjulets kant til at skyde fremad langs omkredsen. Først når hjulet drejer, mærkes der et træk indad mod midten.',
  los: [
    { h: 'Ved start: hjulet står stille', f: 'd9_ACC',
      hv: r`Et punkt på en cirkel har to acceleration-led: $\alpha\times r$ langs omkredsen (tangentielt: farten ændrer sig) og $-\omega^2 r$ mod midten (normalt: retningen ændrer sig). Starter hjulet fra hvile, er $\omega=0$, så normaldelen forsvinder helt. Symbolerne: $\alpha$ er vinkelaccelerationen, $\omega$ vinkelhastigheden, $r$ afstanden fra midten.`,
      s: r`$$a_0=\alpha\,r=6{,}0\cdot0{,}35=«a0|m/s²:3»\ \text{m/s}^2$$`,
      r: r`Størrelsen af $\boldsymbol\alpha\times\boldsymbol r$ er $\alpha r$, fordi $\boldsymbol\alpha$ peger ud af papiret og $\boldsymbol r$ ligger i papirets plan (vinkelret).`,
      n: 'Retning: hjulet drejer mod uret, så punktet nederst bevæger sig mod højre (ligesom en cykel, der kører frem). Accelerationen peger altså mod højre.' },
    { h: 'Senere: hjulet drejer med ω = 4,0 rad/s', f: 'd9_ACC',
      hv: r`Nu er $\omega\neq0$, så normalleddet $\omega^2 r$ kommer på. Tangentialleddet $\alpha r$ er uændret, for α er stadig 6,0.`,
      s: r`$$a_n=\omega^2 r=4{,}0^2\cdot0{,}35=«an|m/s²:3»\ \text{m/s}^2\quad\text{(opad mod }O\text{)}$$`,
      r: r`Kvadrér ω først ($4{,}0^2=16$), derefter gang med $r$.` },
    { h: 'Samlet acceleration',
      hv: r`$a_t$ (langs omkredsen) og $a_n$ (mod midten) står vinkelret på hinanden. To vinkelrette led lægges sammen med Pythagoras.`,
      s: r`$$a=\sqrt{a_t^2+a_n^2}=\sqrt{«a0|m/s²:3»^2+«an|m/s²:3»^2}=«a|m/s²:3»\ \text{m/s}^2$$`,
      r: 'Pythagoras: kvadratroden af summen af kvadraterne på de to vinkelrette dele.',
      n: 'Tjek: den samlede acceleration er større end hvert af leddene, og normalleddet vokser med ω² og vinder efterhånden over tangentialleddet.' }
  ] },

/* ====================== 3 · LET: stang med skub i enden ====================== */
{ lvl: 1, titel: 'Skub i enden af en stang på is',
  tekst: [r`En slank, homogen stang $AB$ ligger på glat is (set oppefra, så vægten er uden betydning). Massen er $m=4{,}0\ \text{kg}$ og længden $L=1{,}2\ \text{m}$. Stangen ligger stille, da du giver enden $A$ et vandret skub $F=20\ \text{N}$ vinkelret på stangen.`,
          r`Find tyngdepunktets acceleration $a_G$, stangens vinkelacceleration (størrelsen $\alpha$) og accelerationen $a_A$ af enden $A$, lige efter skubbet starter.`],
  fig: FIG_3,
  calc: function () { var m = 4, L = 1.2, F = 20; var IG = m * L * L / 12, aG = F / m, al = F * (L / 2) / IG; return { IG: IG, aG: aG, al: al, aA: aG + al * L / 2 }; },
  svar: [{ k: 'aG', lbl: r`$a_G$`, u: 'm/s²' }, { k: 'al', lbl: r`$\alpha$ (størrelse)`, u: 'rad/s²' }, { k: 'aA', lbl: r`$a_A$`, u: 'm/s²' }],
  hint: 'Skub en lineal i den ene ende på et glat bord: den flytter sig OG begynder at dreje. Kraften styrer, hvor tyngdepunktet flytter sig, momentet styrer drejningen.',
  los: [
    { h: 'Tyngdepunktet flytter sig, som om al kraft virkede dér', f: 'd9_NEWT',
      hv: r`Newtons 2. lov gælder for tyngdepunktet $G$ uanset, hvor på legemet kraften sidder. Der er kun én vandret kraft, $F$. Symbolerne: $m$ er massen, $(a_G)_x$ er $G$'s acceleration i kraftens retning.`,
      s: r`$$F=m\,a_G\ \Rightarrow\ a_G=\frac{F}{m}=\frac{20}{4{,}0}=«aG|m/s²:3»\ \text{m/s}^2$$`,
      r: 'Isolér a_G: del begge sider med m.' },
    { h: 'Inertimomentet om tyngdepunktet', f: 'd9_IST',
      hv: r`Stangen er slank og homogen, og vi regner omkring midten $G$, så vi bruger tabelværdien for en slank stang. $L$ er stangens længde.`,
      s: r`$$I_G=\tfrac1{12}mL^2=\tfrac1{12}\cdot4{,}0\cdot1{,}2^2=«IG|kg·m²:3»\ \text{kg m}^2$$` },
    { h: 'Momentligningen om G', f: 'd9_MG',
      hv: r`Kraften $F$ sidder i enden $A$, altså $L/2$ fra $G$, og trækker på tværs af stangen. Den har derfor momentet $F\cdot L/2$ om $G$ (kraft gange vinkelret arm). Skubbet til højre i toppen drejer stangen med uret.`,
      s: r`$$F\cdot\frac L2=I_G\,\alpha\ \Rightarrow\ \alpha=\frac{F\,L/2}{I_G}=\frac{20\cdot0{,}60}{«IG|kg·m²:3»}=«al|rad/s²:3»\ \text{rad/s}^2\ \ (\text{med uret})$$`,
      r: 'Isolér α: del begge sider med I_G. Armen er L/2 = 0,60 m.' },
    { h: 'Enden A: tyngdepunktets acceleration plus drejningens bidrag', f: 'd9_REL',
      hv: r`$A$ og $G$ sidder på samme stive legeme, så $\boldsymbol a_A=\boldsymbol a_G+\boldsymbol\alpha\times\boldsymbol r_{A/G}$ (ω er 0 fra hvile). $A$ ligger $L/2$ over $G$. Når stangen drejer med uret, bevæger toppen sig mod højre, altså samme vej som $a_G$. Begge led lægges derfor sammen.`,
      s: r`$$a_A=a_G+\alpha\,\frac L2=«aG|m/s²:3»+«al|rad/s²:3»\cdot0{,}60=«aA|m/s²:3»\ \text{m/s}^2$$`,
      n: 'Tjek: den ende, du skubber i, accelererer mest. Den anden ende (B) får a_G − α·L/2, her negativt, så den bevæger sig baglæns. Stangen svinger om et punkt mellem G og B.' }
  ] },

/* ====================== 4 · MELLEM: kinematik af skive og stang ====================== */
{ lvl: 2, titel: 'Fra hvile: hvor accelererer stangens punkter?',
  tekst: [r`En skive (radius $r=0{,}40\ \text{m}$) drejer om $O$. En stang $AB$ ($L=0{,}80\ \text{m}$) hænger lodret fra skivens nederste punkt $A$ i et hængsel. Hele systemet starter fra hvile, og skiven har vinkelaccelerationen $\alpha_d=5{,}0\ \text{rad/s}^2$ (mod uret), mens stangen har $\alpha_s=3{,}0\ \text{rad/s}^2$ <b>med uret</b>.`,
          r`Regn $x$ positiv mod højre. Find $a_A$, tyngdepunktets acceleration $a_G$ og endens acceleration $a_B$ (med fortegn), samt afstanden $s_0$ fra $A$ til det punkt på stangen, der lige ved start står stille.`],
  fig: FIG_4,
  calc: function () { var rr = 0.4, L = 0.8, ad = 5, as = -3; var aA = rr * ad; return { aA: aA, aG: aA + L / 2 * as, aB: aA + L * as, s0: aA / Math.abs(as) }; },
  svar: [{ k: 'aA', lbl: r`$a_A$`, u: 'm/s²' }, { k: 'aG', lbl: r`$a_G$`, u: 'm/s²' }, { k: 'aB', lbl: r`$a_B$`, u: 'm/s²' }, { k: 's0', lbl: r`$s_0$`, u: 'm' }],
  hint: 'Tænk på en svingende kæde: toppen bliver rykket, og resten halter efter eller bevæger sig modsat. Der må være et sted imellem, hvor intet sker.',
  los: [
    { h: 'Aftal retninger og afstandsvektorer',
      hv: r`Fortegn skal være på plads, før vi regner. Vi bruger $\boldsymbol i$ mod højre, $\boldsymbol j$ opad og $\boldsymbol k$ ud af papiret (mod uret er positivt). Skiven drejer mod uret: $\alpha_d=+5{,}0\,\boldsymbol k$. Stangen drejer med uret: $\alpha_s=-3{,}0\,\boldsymbol k$. Fra hvile er $\omega=0$ for begge, så alle acceleration-led er tangentielle.`,
      s: r`$\boldsymbol r_{A/O}=-0{,}40\,\boldsymbol j$ (A ligger r under O), $\ \boldsymbol r_{G/A}=-0{,}40\,\boldsymbol j$, $\ \boldsymbol r_{B/A}=-0{,}80\,\boldsymbol j$.`,
      r: r`Krydsprodukt med $\boldsymbol k$ (højrehåndsreglen): $\boldsymbol k\times\boldsymbol j=-\boldsymbol i$, så $\boldsymbol k\times(-\boldsymbol j)=+\boldsymbol i$.` },
    { h: 'Punktet A er et punkt på skiven', f: 'd9_ACC',
      hv: r`$A$ sidder på skiven, som drejer om det faste punkt $O$. Så gælder cirkelbevægelsens formel med $\omega=0$.`,
      s: r`$$\boldsymbol a_A=\alpha_d\boldsymbol k\times(-r\,\boldsymbol j)=r\,\alpha_d\,\boldsymbol i\ \Rightarrow\ a_A=0{,}40\cdot5{,}0=«aA|m/s²:3»\ \text{m/s}^2$$`,
      n: 'Positivt tal: bunden af en skive, der drejer mod uret, flytter sig mod højre.' },
    { h: 'Stangens tyngdepunkt og ende: relativ acceleration', f: 'd9_REL',
      hv: r`$G$ og $B$ sidder på stangen, hvis led $A$ vi allerede kender. Fra hvile er $\boldsymbol a_B=\boldsymbol a_A+\alpha_s\boldsymbol k\times\boldsymbol r_{B/A}$. Stangen har sit eget $\alpha_s$, fordi hængslet lader den dreje uafhængigt af skiven.`,
      s: [r`$$a_G=a_A+\alpha_s\cdot\frac L2=«aA|m/s²:3»+(-3{,}0)\cdot0{,}40=«aG|m/s²:3»\ \text{m/s}^2$$`,
          r`$$a_B=a_A+\alpha_s\cdot L=«aA|m/s²:3»+(-3{,}0)\cdot0{,}80=«aB|m/s²:3»\ \text{m/s}^2$$`],
      r: r`$\alpha_s\boldsymbol k\times(-d\,\boldsymbol j)=\alpha_s d\,\boldsymbol i$ med $\alpha_s=-3{,}0$: et negativt tal betyder, at bidraget peger mod venstre.`,
      n: 'Tjek: toppen (A) går mod højre, bunden (B) mod venstre, og midten ligger imellem. Accelerationen aftager lineært langs stangen.' },
    { h: 'Hvor står stangen stille?',
      hv: r`Accelerationen langs stangen er $a(s)=a_A+\alpha_s\,s$, hvor $s$ måles fra $A$ nedad. Den er nul, hvor de to led udligner hinanden.`,
      s: r`$$a_A+\alpha_s s_0=0\ \Rightarrow\ s_0=\frac{a_A}{|\alpha_s|}=\frac{«aA|m/s²:3»}{3{,}0}=«s0|m:3»\ \text{m}$$`,
      r: 'Sæt udtrykket lig nul og isolér s_0: flyt leddet med s_0 over på den anden side og del med tallet foran.',
      n: r`Tjek: $s_0<L=0{,}80$ m, så punktet ligger inde på stangen.` }
  ] },

/* ====================== 5 · MELLEM: skiven med en kendt hængselkraft ====================== */
{ lvl: 2, titel: 'Skiven med bremsende hængselkraft',
  tekst: [r`En skive med massen $m_d=6{,}0\ \text{kg}$ og radius $r=0{,}30\ \text{m}$ drejer frit om $O$ og står stille. Der virker et moment $M=9{,}0\ \text{N m}$ mod uret. I det nederste punkt $A$ trækker en hængslet stang skiven <b>mod venstre</b> med den vandrette kraft $A_x=12\ \text{N}$ (stangen modsætter sig, at $A$ rykker mod højre).`,
          r`Find skivens vinkelacceleration $\alpha_d$ lige ved start, accelerationen $a_A$ af punktet $A$, og den kraft $A_{x,0}$, der netop ville holde skiven i ro.`],
  fig: FIG_5,
  calc: function () { var md = 6, rr = 0.3, M = 9, Ax = 12; var IO = 0.5 * md * rr * rr, ad = (M - rr * Ax) / IO; return { IO: IO, Mx: rr * Ax, ad: ad, aA: rr * ad, Ax0: M / rr }; },
  svar: [{ k: 'ad', lbl: r`$\alpha_d$`, u: 'rad/s²' }, { k: 'aA', lbl: r`$a_A$`, u: 'm/s²' }, { k: 'Ax0', lbl: r`$A_{x,0}$`, u: 'N' }],
  hint: 'Du skubber rundt på et gammelt rundkørsel-legepladsredskab, mens en ven holder igen i kanten. Resultatet afhænger af skubbet minus venne-trækket.',
  los: [
    { h: 'Fritlegemediagram af skiven',
      hv: r`Vi tegner kun skiven og de kræfter, der virker på den: momentet $M$ (mod uret), hængselkraften $A_x$ til venstre i $A$, vægten og lejekraften i $O$. De to sidste virker i selve aksen $O$ og har arm nul om $O$.`,
      s: r`$A_x$ virker i punktet $A$, der ligger $r=0{,}30$ m lodret under $O$. Armen er $r$, og kraften peger mod venstre: den prøver at dreje skiven <b>med uret</b>, altså mod $M$.`,
      r: r`Moment = kraft gange vinkelret arm. Mod uret er positivt, så $A_x$ giver momentet $-r\,A_x$.` },
    { h: 'Inertimomentet om O', f: 'd9_ISK',
      hv: 'Skiven er massiv og drejer om midten, så vi bruger tabelværdien for en massiv skive.',
      s: r`$$I_O=\tfrac12 m_d r^2=\tfrac12\cdot6{,}0\cdot0{,}30^2=«IO|kg·m²:3»\ \text{kg m}^2$$` },
    { h: 'Momentligningen om O', f: 'd9_MO',
      hv: r`Skiven drejer om et fast punkt, så vi tager momenter om $O$. Her er kun to momenter: $+M$ og $-r\,A_x$ (se fritlegemediagrammet).`,
      s: r`$$M-r\,A_x=I_O\,\alpha_d\ \Rightarrow\ \alpha_d=\frac{M-r\,A_x}{I_O}=\frac{9{,}0-0{,}30\cdot12}{«IO|kg·m²:3»}=\frac{9{,}0-«Mx|:3»}{«IO|kg·m²:3»}=«ad|rad/s²:3»\ \text{rad/s}^2$$`,
      r: 'Isolér α_d: del begge sider med I_O. Husk at regne produktet r·A_x ud, før du trækker fra.' },
    { h: 'Accelerationen af A', f: 'd9_ACC',
      hv: r`$A$ er et punkt på skiven, og fra hvile er $\omega=0$, så kun $\alpha\times r$ er tilbage.`,
      s: r`$$a_A=r\,\alpha_d=0{,}30\cdot«ad|rad/s²:3»=«aA|m/s²:3»\ \text{m/s}^2\ \ (\text{mod højre})$$` },
    { h: 'Hvilken kraft holder skiven i ro?',
      hv: r`Skiven er i ro, når $\alpha_d=0$. Så skal de to momenter udligne hinanden.`,
      s: r`$$M-r\,A_{x,0}=0\ \Rightarrow\ A_{x,0}=\frac{M}{r}=\frac{9{,}0}{0{,}30}=«Ax0|N:3»\ \text{N}$$`,
      n: r`Tjek: $12\ \text{N}<«Ax0|N:3»\ \text{N}$, så stangen holder ikke helt igen, og skiven accelererer positivt (mod uret) som beregnet.` }
  ] },

/* ====================== 6 · MELLEM: stang hængt i accelererende punkt ====================== */
{ lvl: 2, titel: 'Stang hængt i en accelererende vogn',
  tekst: [r`En homogen stang $AB$ ($m=3{,}0\ \text{kg}$, $L=0{,}90\ \text{m}$) hænger lodret i et frit hængsel $A$ under en vogn. Systemet er i hvile, da vognen (og dermed $A$) får den vandrette acceleration $a_A=3{,}0\ \text{m/s}^2$ mod højre.`,
          r`Find stangens vinkelacceleration $\alpha$ (mod uret positiv), hængselkraften $A_x$ på stangen og tyngdepunktets acceleration $a_G$ lige ved start.`],
  fig: FIG_6,
  calc: function () { var m = 3, L = 0.9, aA = 3, IG = m * L * L / 12, h = L / 2; var k = 1 + m * h * h / IG, Ax = m * aA / k, as = -h * Ax / IG; return { IG: IG, k: k, Ax: Ax, as: as, aG: aA + h * as }; },
  svar: [{ k: 'as', lbl: r`$\alpha$`, u: 'rad/s²' }, { k: 'Ax', lbl: r`$A_x$`, u: 'N' }, { k: 'aG', lbl: r`$a_G$`, u: 'm/s²' }],
  hint: 'Når en bus speeder, svinger en snor med en ting nedenunder bagud. Her er det en stang, der halter bagud, og dens midte følger kun delvist med.',
  los: [
    { h: 'Kinematik: accelerationen af tyngdepunktet', f: 'd9_REL',
      hv: r`Vi kender $\boldsymbol a_A$, men $G$ sidder på stangen og kan accelerere anderledes. Fra hvile er $\omega=0$, så $\boldsymbol a_G=\boldsymbol a_A+\alpha\,\boldsymbol k\times\boldsymbol r_{G/A}$ med $\boldsymbol r_{G/A}=-\tfrac L2\boldsymbol j$.`,
      s: r`$$a_{Gx}=a_A+\alpha\cdot\frac L2=3{,}0+0{,}45\,\alpha$$ Lodret: $a_{Gy}=0$ (ingen centripetal-led fra hvile).`,
      r: r`$\boldsymbol k\times(-\boldsymbol j)=+\boldsymbol i$, så $\alpha$ (mod uret positiv) giver et tillæg mod højre.` },
    { h: 'Kinetik: kraftligningen', f: 'd9_NEWT',
      hv: r`Frit stanglegeme: hængselkraften $A_x$ vandret (frit hængsel, så den kan kun bære, ikke dreje) og vægten og $A_y$ lodret. Vandret er kun $A_x$ tilbage.`,
      s: r`$$A_x=m\,a_{Gx}=3{,}0\,(3{,}0+0{,}45\,\alpha)$$` },
    { h: 'Kinetik: momentligningen om G', f: ['d9_MG', 'd9_IST'],
      hv: r`Vi tager momenter om $G$, så vægten ikke spiller med. $A_x$ virker i $A$, $L/2=0{,}45$ m <i>over</i> $G$, og trækker mod højre. Det drejer stangen <b>med uret</b>, altså negativt. $A_y$ går lodret gennem $G$ og har arm nul.`,
      s: r`$$-\frac L2\,A_x=I_G\,\alpha,\qquad I_G=\tfrac1{12}mL^2=«IG|kg·m²:3»\ \text{kg m}^2$$ Isolér $\alpha$ ved at dividere med $I_G$.` },
    { h: 'Løs: to ligninger, to ubekendte',
      hv: r`Momentligningen giver $\alpha$ udtrykt ved $A_x$. Det sættes ind i kraftligningen, så kun $A_x$ er tilbage.`,
      s: [r`$$\alpha=-\frac{L/2}{I_G}A_x\ \Rightarrow\ A_x=m a_A+m\frac L2\cdot\left(-\frac{L/2}{I_G}A_x\right)=m a_A-\frac{mL^2}{4I_G}A_x$$`,
          r`$$A_x\left(1+\frac{mL^2}{4I_G}\right)=m a_A,\qquad 1+\frac{mL^2}{4I_G}=«k|:3»\ \Rightarrow\ A_x=\frac{3{,}0\cdot3{,}0}{«k|:3»}=«Ax|N:3»\ \text{N}$$`,
          r`$$\alpha=-\frac{0{,}45}{«IG|kg·m²:3»}\cdot«Ax|N:3»=«as|rad/s²:3»\ \text{rad/s}^2\ \ (\text{med uret})$$`],
      r: 'Saml alle led med A_x på venstre side (sæt A_x uden for parentes), og del med parentesen. Med I_G = mL²/12 bliver parentesen præcis 1 + 3 = 4.' },
    { h: 'Tyngdepunktets acceleration og tjek',
      s: r`$$a_G=3{,}0+0{,}45\cdot(«as|rad/s²:3»)=«aG|m/s²:3»\ \text{m/s}^2\quad\text{og}\quad m\,a_G=«Ax|N:3»\ \text{N}=A_x\ \checkmark$$`,
      n: 'Tjek: kun en fjerdedel af vognens acceleration når stangens midte, fordi stangen drejer med uret og lader bunden halte bagefter. Kraftligningen og momentligningen giver samme A_x.' }
  ] },

/* ====================== 7 · MELLEM: stang svejst til skiven ====================== */
{ lvl: 2, titel: 'Stangen svejset fast til skiven',
  tekst: [r`Skive: $m_d=8{,}0\ \text{kg}$, $r=0{,}40\ \text{m}$, kan dreje om $O$. En slank stang $AB$ ($m_s=6{,}0\ \text{kg}$, $L=0{,}80\ \text{m}$) er nu <b>svejset fast</b> til skivens nederste punkt $A$ og hænger lodret under skiven. Systemet står stille, da et moment $M=24\ \text{N m}$ lægges på skiven.`,
          r`Find systemets samlede inertimoment $I_{tot}$ om $O$, vinkelaccelerationen $\alpha$ lige ved start, og til sammenligning vinkelaccelerationen $\alpha_0$ for skiven alene (uden stang).`],
  fig: FIG_7,
  calc: function () { var h = H(8, 0.4, 6, 0.8, 24); return { IO: h.IO, IG: h.IG, d: 0.8, Is: h.IG + 6 * 0.64, It: h.Iw, al: 24 / h.Iw, a0: h.a0 }; },
  svar: [{ k: 'It', lbl: r`$I_{tot}$`, u: 'kg·m²' }, { k: 'al', lbl: r`$\alpha$`, u: 'rad/s²' }, { k: 'a0', lbl: r`$\alpha_0$ (uden stang)`, u: 'rad/s²' }],
  hint: 'En tung skive med en lang pind på er sværere at dreje end skiven alene. Pinden bidrager mest, fordi dens masse sidder langt fra aksen.',
  los: [
    { h: 'Ét stift legeme: ét α',
      hv: r`Når stangen er svejst fast, kan den ikke dreje i forhold til skiven. Skive og stang er så ét stift legeme med fælles vinkelacceleration $\alpha$ og fælles drejeakse $O$.`,
      s: r`Vægten af skive og stang virker langs den lodrette linje gennem $O$ (stangens $G$ ligger lige under $O$), så de giver intet moment om $O$. Kun $M$ drejer systemet.` },
    { h: 'Skivens inertimoment', f: 'd9_ISK',
      s: r`$$I_{O,skive}=\tfrac12m_dr^2=\tfrac12\cdot8{,}0\cdot0{,}40^2=«IO|kg·m²:3»\ \text{kg m}^2$$` },
    { h: 'Stangens inertimoment om O', f: ['d9_IST', 'd9_STEI'],
      hv: r`Tabellen giver kun $I_G$ om stangens midte. Aksen $O$ ligger længere oppe. Parallelakse-sætningen flytter inertimomentet fra $G$ til $O$: man lægger $m\,d^2$ til, hvor $d$ er afstanden mellem de to parallelle akser.`,
      s: r`$$I_G=\tfrac1{12}m_sL^2=«IG|kg·m²:3»,\qquad d=r+\frac L2=0{,}40+0{,}40=«d|m:3»\ \text{m}$$ $$I_{O,stang}=I_G+m_sd^2=«IG|kg·m²:3»+6{,}0\cdot0{,}80^2=«Is|kg·m²:3»\ \text{kg m}^2$$`,
      r: 'Inertimomenter om samme akse lægges simpelthen sammen. Husk at kvadrere d først.' },
    { h: 'Momentligningen om O', f: 'd9_MO',
      hv: r`Hele det svejste legeme drejer om det faste punkt $O$. Inertimomenterne om $O$ lægges sammen.`,
      s: r`$$I_{tot}=I_{O,skive}+I_{O,stang}=«IO|kg·m²:3»+«Is|kg·m²:3»=«It|kg·m²:3»\ \text{kg m}^2$$ $$\alpha=\frac{M}{I_{tot}}=\frac{24}{«It|kg·m²:3»}=«al|rad/s²:3»\ \text{rad/s}^2$$` },
    { h: 'Sammenlign med skiven alene', f: 'd9_MO',
      s: r`$$\alpha_0=\frac{M}{I_O}=\frac{24}{«IO|kg·m²:3»}=«a0|rad/s²:3»\ \text{rad/s}^2$$`,
      n: r`Tjek: $\alpha<\alpha_0$, så stangen gør systemet langsommere at dreje. Husk tallet, for den <b>hængslede</b> stang vil ligge imellem de to (se senere opgaver).` }
  ] },

/* ====================== 8 · SVÆR: omvendt opgave ====================== */
{ lvl: 3, titel: 'Hvilket moment giver den ønskede acceleration?',
  tekst: [r`En skive ($m_d=10\ \text{kg}$, $r=0{,}50\ \text{m}$) drejer om $O$. En slank stang $AB$ ($m_s=8{,}0\ \text{kg}$, $L=1{,}2\ \text{m}$) er hængslet frit til skivens nederste punkt $A$ og hænger lodret. Systemet er i hvile. Skiven skal have vinkelaccelerationen $\alpha_d=5{,}0\ \text{rad/s}^2$ (mod uret) lige ved start.`,
          r`Find stangens vinkelacceleration $\alpha_s$ (mod uret positiv), hængselkraften $A_x$ og det moment $M$, der skal lægges på skiven.`],
  fig: FIG_8,
  calc: function () { var h = H(10, 0.5, 8, 1.2, 0), ad = 5, Ax = h.c * ad; return { IO: h.IO, IG: h.IG, k: h.k, c: h.c, Ax: Ax, as: -h.q * Ax, aG: 0.5 * ad + h.h * (-h.q * Ax), M: h.IO * ad + 0.5 * Ax }; },
  svar: [{ k: 'as', lbl: r`$\alpha_s$`, u: 'rad/s²' }, { k: 'Ax', lbl: r`$A_x$`, u: 'N' }, { k: 'M', lbl: r`$M$`, u: 'N·m' }],
  hint: 'Her kender du resultatet og skal finde årsagen, så du arbejder bagfra: først hvad stangen gør, bagefter hvad skiven kræver.',
  los: [
    { h: 'Kinematik: A følger skiven, G følger A og stangens drejning', f: 'd9_REL',
      hv: r`$A$ sidder på skiven, så $a_A=r\,\alpha_d$ mod højre (fra hvile). Stangens tyngdepunkt ligger $L/2$ under $A$: $a_{Gx}=a_A+\alpha_s\cdot L/2$. $\alpha_s$ kender vi ikke endnu.`,
      s: r`$$a_A=r\alpha_d=0{,}50\cdot5{,}0=2{,}5\ \text{m/s}^2,\qquad a_{Gx}=2{,}5+0{,}60\,\alpha_s$$` },
    { h: 'Stangens to ligninger', f: ['d9_NEWT', 'd9_MG', 'd9_IST'],
      hv: r`Stangen er frit hængslet, så kun $A_x$ (vandret) kan trække i den. Momentet om $G$: $A_x$ sidder $L/2$ over $G$ og trækker mod højre, det drejer med uret.`,
      s: [r`$$A_x=m_s\,a_{Gx}=8{,}0\,(2{,}5+0{,}60\,\alpha_s)$$`,
          r`$$-\frac L2A_x=I_G\alpha_s\ \Rightarrow\ \alpha_s=-\frac{0{,}60}{I_G}A_x,\qquad I_G=\tfrac1{12}\cdot8{,}0\cdot1{,}2^2=«IG|kg·m²:3»\ \text{kg m}^2$$`] },
    { h: 'Eliminér α_s og find A_x',
      hv: r`To ligninger med de to ubekendte $A_x$ og $\alpha_s$. Indsæt $\alpha_s$ fra momentligningen i kraftligningen.`,
      s: [r`$$A_x=m_sr\alpha_d-\frac{m_sL^2}{4I_G}A_x\ \Rightarrow\ A_x\left(1+\frac{m_sL^2}{4I_G}\right)=m_sr\alpha_d$$`,
          r`$$1+\frac{m_sL^2}{4I_G}=«k|:3»\ \Rightarrow\ A_x=\frac{8{,}0\cdot0{,}50\cdot5{,}0}{«k|:3»}=«Ax|N:3»\ \text{N}$$`,
          r`$$\alpha_s=-\frac{0{,}60}{«IG|kg·m²:3»}\cdot«Ax|N:3»=«as|rad/s²:3»\ \text{rad/s}^2\ \ (\text{med uret})$$`],
      r: 'Sæt A_x uden for parentes og del. Parentesen er 1 + 3 = 4, fordi I_G = m_sL²/12.',
      n: r`Tjek: $m_sa_{Gx}=8{,}0\cdot(2{,}5+0{,}60\cdot(«as|rad/s²:3»))=«Ax|N:3»\ \text{N}$ giver det samme $A_x$.` },
    { h: 'Skiven: momentligningen giver M', f: ['d9_MO', 'd9_ISK'],
      hv: r`Nu kender vi alt på skiven undtagen $M$. Hængselkraften på skiven er $A_x$ mod venstre (Newtons 3. lov: stangen får $A_x$ mod højre), og den har momentet $-r\,A_x$ om $O$.`,
      s: r`$$M-r\,A_x=I_O\,\alpha_d,\qquad I_O=\tfrac12\cdot10\cdot0{,}50^2=«IO|kg·m²:3»\ \text{kg m}^2$$ $$M=I_O\alpha_d+r\,A_x=«IO|kg·m²:3»\cdot5{,}0+0{,}50\cdot«Ax|N:3»=«M|N·m:3»\ \text{N m}$$`,
      r: 'Isolér M: flyt leddet −r·A_x over på højre side, så skifter det fortegn.',
      n: 'Tjek: momentet er større end I_O·α_d alene, fordi stangen trækker tilbage i skiven og M også må overvinde stangen.' }
  ] },

/* ====================== 9 · SVÆR: stang hængt i skivens kant ====================== */
{ lvl: 3, titel: 'Stang hængt fra skivens kant',
  tekst: [r`En skive ($m_d=10\ \text{kg}$, $r=0{,}50\ \text{m}$) kan dreje om $O$. En slank stang $AB$ ($m_s=6{,}0\ \text{kg}$, $L=1{,}0\ \text{m}$) hænger lodret fra et frit hængsel $A$ på skivens kant, vandret ud for $O$ (A ligger $r$ til højre for $O$). Systemet er i hvile, og skiven påvirkes af $M=60\ \text{N m}$ mod uret.`,
          r`Find skivens vinkelacceleration $\alpha_d$, stangens vinkelacceleration $\alpha_s$ og den lodrette hængselkraft $A_y$ på stangen lige ved start. Find desuden det moment $M_0$, der netop holder systemet i ro. Regn $g=9{,}81\ \text{m/s}^2$.`],
  fig: FIG_9,
  calc: function () { var md = 10, rr = 0.5, ms = 6, M = 60; var IO = 0.5 * md * rr * rr, M0 = ms * G * rr, ad = (M - M0) / (IO + ms * rr * rr); return { IO: IO, M0: M0, den: IO + ms * rr * rr, ad: ad, as: 0, Ay: ms * (G + rr * ad), aA: rr * ad }; },
  svar: [{ k: 'ad', lbl: r`$\alpha_d$`, u: 'rad/s²' }, { k: 'as', lbl: r`$\alpha_s$`, u: 'rad/s²', abs: 0.05 }, { k: 'Ay', lbl: r`$A_y$`, u: 'N' }, { k: 'M0', lbl: r`$M_0$`, u: 'N·m' }],
  hint: 'Når A ligger ud for midten, rykker hængslet lodret op, ikke vandret. Stangen bliver løftet som en hængende vægt, og den har ingen grund til at begynde at dreje.',
  los: [
    { h: 'Kinematik: A rykker lodret', f: 'd9_REL',
      hv: r`$A$ sidder på skiven, nu med $\boldsymbol r_{A/O}=+r\,\boldsymbol i$. Fra hvile er $\boldsymbol a_A=\alpha_d\boldsymbol k\times r\boldsymbol i=r\alpha_d\,\boldsymbol j$: lodret opad for mod uret. Stangens tyngdepunkt ligger $L/2$ under $A$, så $\boldsymbol a_G=\boldsymbol a_A+\alpha_s\boldsymbol k\times(-\tfrac L2\boldsymbol j)$.`,
      s: r`$$(a_G)_x=\frac L2\alpha_s,\qquad (a_G)_y=r\,\alpha_d$$`,
      r: r`$\boldsymbol k\times\boldsymbol i=\boldsymbol j$ og $\boldsymbol k\times(-\boldsymbol j)=\boldsymbol i$.` },
    { h: 'Stangen: vandret og moment om G viser, at α_s = 0', f: ['d9_NEWT', 'd9_MG'],
      hv: r`Vandret virker kun $A_x$ på stangen. Momentet om $G$ kommer kun fra $A_x$ (armen er $L/2$ lodret), for $A_y$ og vægten går lodret gennem $G$ og har arm nul.`,
      s: [r`$$A_x=m_s(a_G)_x=m_s\frac L2\alpha_s,\qquad -\frac L2A_x=I_G\alpha_s$$`,
          r`$$-\frac{m_sL^2}{4}\alpha_s=I_G\alpha_s\ \Rightarrow\ \left(I_G+\frac{m_sL^2}{4}\right)\alpha_s=0\ \Rightarrow\ \alpha_s=0,\ A_x=0$$`],
      r: 'Parentesen er en positiv sum af to positive tal, så den kan ikke være nul. Så skal α_s være nul.',
      n: 'Stangen translaterer lodret, og hængselkraften er kun lodret. Ingen vandret kraft, ingen drejning.' },
    { h: 'Stangen: lodret kraftligning', f: 'd9_NEWT',
      hv: r`Lodret virker hængselkraften $A_y$ opad og vægten $m_sg$ nedad, og $G$ accelererer opad med $(a_G)_y=r\alpha_d$.`,
      s: r`$$A_y-m_sg=m_s\,r\,\alpha_d\ \Rightarrow\ A_y=m_s(g+r\,\alpha_d)$$` },
    { h: 'Skiven: momentligning om O', f: ['d9_MO', 'd9_ISK'],
      hv: r`Stangen trækker skiven nedad med $A_y$ i $A$, som ligger $r$ vandret fra $O$. Momentet er $-r\,A_y$ (med uret). Skivens egen vægt og lejekraften går gennem $O$.`,
      s: [r`$$M-r\,A_y=I_O\,\alpha_d,\qquad I_O=\tfrac12\cdot10\cdot0{,}50^2=«IO|kg·m²:3»\ \text{kg m}^2$$`,
          r`$$M-r\,m_s g-m_sr^2\alpha_d=I_O\alpha_d\ \Rightarrow\ \alpha_d=\frac{M-m_sgr}{I_O+m_sr^2}=\frac{60-«M0|N·m:3»}{«den|kg·m²:3»}=«ad|rad/s²:3»\ \text{rad/s}^2$$`],
      r: r`Indsæt $A_y$ fra stangen, saml alle led med $\alpha_d$ på samme side og del med summen.` },
    { h: 'A_y og hvilemomentet',
      s: [r`$$A_y=m_s(g+r\alpha_d)=6{,}0\cdot(9{,}81+0{,}50\cdot«ad|rad/s²:3»)=«Ay|N:3»\ \text{N}$$`,
          r`$$\alpha_d=0\ \Rightarrow\ M_0=m_sg\,r=6{,}0\cdot9{,}81\cdot0{,}50=«M0|N·m:3»\ \text{N m}$$`],
      n: r`Tjek: $M=60>M_0$, så skiven accelererer positivt og $A_y>m_sg=58{,}9$ N: hængslet må trække hårdere end stangens vægt for at løfte den.` }
  ] },

/* ====================== 10 · EKSAMENS-TVILLING ====================== */
{ lvl: 3, eks: true, titel: 'Eksamen: skive med hængslet stang (nye tal)',
  tekst: [r`Skiven ($m_{disk}=12{,}0\ \text{kg}$, $r=0{,}40\ \text{m}$) kan dreje frit om $O$. Den slanke stang $AB$ ($m_{rod}=8{,}0\ \text{kg}$, længde $2r=0{,}80\ \text{m}$) er hængslet frit til skiven i det nederste punkt $A$. Systemet er i hvile med stangen lodret, og skiven påvirkes af momentet $M=16{,}0\ \text{N m}$ mod uret.`,
          r`Find skivens vinkelacceleration $\alpha_{disk}$ og stangens vinkelacceleration $\alpha_{rod}$ lige ved start (mod uret positiv).`],
  fig: FIG_10,
  calc: function () { var h = H(12, 0.4, 8, 0.8, 16); return { IO: h.IO, IG: h.IG, c1: h.c1, c2: h.c2, q: h.q, k: h.k, c: h.c, rc: h.rc, den: h.den, ad: h.ad, as: h.as, Ax: h.Ax, aG: h.aG, a0: h.a0, aw: h.aw, Iw: h.Iw }; },
  svar: [{ k: 'ad', lbl: r`$\alpha_{disk}$`, u: 'rad/s²' }, { k: 'as', lbl: r`$\alpha_{rod}$`, u: 'rad/s²' }],
  hint: 'Hængslet lader stangen dreje uafhængigt af skiven. Fra hvile sker alt vandret, og kun hængselkraften A_x forbinder de to legemer.',
  los: [
    { h: 'Plan: fire trin, som til eksamen',
      s: r`1) Kinematik fra hvile ($\omega=0$): $\boldsymbol a_A$ og $\boldsymbol a_G$. 2) Kinetik: skiven og stangen hver for sig. 3) Løs de tre ligninger med de tre ubekendte $\alpha_d$, $\alpha_s$, $A_x$. 4) Tjek mod grænsetilfælde.` },
    { h: 'Kinematik: A på skiven, G på stangen', f: ['d9_ACC', 'd9_REL'],
      hv: r`Fra hvile er $\omega=0$ for begge legemer, så alle led er tangentielle. $A$ sidder på skiven ($\boldsymbol r_{A/O}=-r\boldsymbol j$). Stangen har sit eget $\alpha_s$, fordi hængslet lader den dreje frit, og $\boldsymbol r_{G/A}=-\tfrac L2\boldsymbol j$.`,
      s: [r`$$\boldsymbol a_A=\alpha_d\boldsymbol k\times(-r\boldsymbol j)=r\,\alpha_d\,\boldsymbol i=0{,}40\,\alpha_d\,\boldsymbol i$$`,
          r`$$\boldsymbol a_G=\boldsymbol a_A+\alpha_s\boldsymbol k\times\left(-\tfrac L2\boldsymbol j\right)=(0{,}40\,\alpha_d+0{,}40\,\alpha_s)\,\boldsymbol i$$`],
      r: r`$\boldsymbol k\times(-\boldsymbol j)=+\boldsymbol i$ (højrehåndsreglen). Lodret er $a_{Gy}=0$.` },
    { h: 'Inertimomenter', f: ['d9_ISK', 'd9_IST'],
      s: r`$$I_O=\tfrac12m_{disk}r^2=\tfrac12\cdot12{,}0\cdot0{,}40^2=«IO|kg·m²:3»\ \text{kg m}^2,\qquad I_G=\tfrac1{12}m_{rod}L^2=\tfrac1{12}\cdot8{,}0\cdot0{,}80^2=«IG|kg·m²:3»\ \text{kg m}^2$$` },
    { h: 'Kinetik: skiven (fast akse O)', f: 'd9_MO',
      hv: r`Skiven drejer om det faste punkt $O$. Hængselkraften fra stangen virker på skiven med $A_x$ mod venstre i $A$ (Newtons 3. lov) og har armen $r$. Det drejer skiven med uret, altså negativt.`,
      s: r`$$M-r\,A_x=I_O\,\alpha_d\ \Rightarrow\ 16{,}0-0{,}40\,A_x=«IO|kg·m²:3»\,\alpha_d\qquad(1)$$` },
    { h: 'Kinetik: stangen (generel plan bevægelse)', f: ['d9_NEWT', 'd9_MG'],
      hv: r`Stangen både flytter sig og drejer, så vi bruger kraft og moment om tyngdepunktet $G$. Vandret virker kun $A_x$ mod højre. $A_x$ sidder $L/2$ over $G$, trækker mod højre og drejer stangen <b>med uret</b>. $A_y$ og vægten går gennem $G$ og har arm nul.`,
      s: [r`$$A_x=m_{rod}(a_G)_x=«c1|:3»\,\alpha_d+«c2|:3»\,\alpha_s\qquad(2)$$`,
          r`$$-\frac L2A_x=I_G\alpha_s\ \Rightarrow\ \alpha_s=-\frac{0{,}40}{«IG|kg·m²:3»}A_x=-«q|:3»\,A_x\qquad(3)$$`],
      r: 'Ligning (2): gang massen ind i parentesen. Ligning (3): isolér α_s ved at dividere med I_G.' },
    { h: 'Løs de tre ligninger',
      hv: r`Tre ligninger, tre ubekendte. Vi eliminerer først $\alpha_s$ ved at sætte (3) ind i (2), så kommer $A_x$ udtrykt ved $\alpha_d$, og det sættes ind i (1).`,
      s: [r`$$A_x=«c1|:3»\,\alpha_d-«c2|:3»\cdot«q|:3»\,A_x\ \Rightarrow\ A_x\,(1+«c2|:3»\cdot«q|:3»)=«c1|:3»\,\alpha_d\ \Rightarrow\ A_x=\frac{«c1|:3»}{«k|:3»}\alpha_d=«c|:3»\,\alpha_d$$`,
          r`$$16{,}0-0{,}40\cdot«c|:3»\,\alpha_d=«IO|kg·m²:3»\,\alpha_d\ \Rightarrow\ \alpha_d=\frac{16{,}0}{«IO|kg·m²:3»+«rc|:3»}=\frac{16{,}0}{«den|kg·m²:3»}=«ad|rad/s²:3»\ \text{rad/s}^2$$`,
          r`$$A_x=«c|:3»\cdot«ad|rad/s²:3»=«Ax|N:3»\ \text{N},\qquad \alpha_s=-«q|:3»\cdot«Ax|N:3»=«as|rad/s²:3»\ \text{rad/s}^2$$`],
      r: 'Sæt A_x uden for parentes og del. Sæt derefter ind i (1), flyt leddet med α_d over til højre side, og del med summen af koefficienterne.' },
    { h: 'Svar og tjek',
      s: r`$$\boxed{\alpha_{disk}=«ad|rad/s²:3»\ \text{rad/s}^2\ (\text{mod uret})},\qquad \boxed{\alpha_{rod}=«as|rad/s²:3»\ \text{rad/s}^2\ (\text{med uret})}$$`,
      n: r`Tjek 1: uden stang ville skiven få $M/I_O=«a0|rad/s²:3»$ rad/s²; med stangen svejst fast kun $«aw|rad/s²:3»$ rad/s². Den hængslede ligger imellem de to ($«ad|rad/s²:3»$). Tjek 2: $(a_G)_x=0{,}40\cdot«ad|rad/s²:3»+0{,}40\cdot(«as|rad/s²:3»)=«aG|m/s²:3»$ m/s², og $m_{rod}a_G=«Ax|N:3»\ \text{N}=A_x$. Det passer. Stangen drejer modsat skiven: toppen rives mod højre, og resten halter efter.` }
  ] }

  ]
};
})();
