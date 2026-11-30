/* tema06.js · DYN2 tema 06: Stang og cylinder. 10 opgaver (3 let, 4 mellem, 3 svær), nr. 10 er eksamens-tvilling til A26 opg. 6. */
(function () {
'use strict';
var r = String.raw, PI = Math.PI, G = 9.81;

/* formler brugt i løsningerne: [tex, navn, bogreference] */
Object.assign(FORM, {
  d6_NEWT: [r`\textstyle\sum F_x=m(a_G)_x,\quad \sum F_y=m(a_G)_y,\quad \sum M_G=I_G\,\alpha`, 'Planbevægelse: Newtons 2. lov for tyngdepunktet og moment om G', '(17-17) s. 457'],
  d6_REL:  [r`\boldsymbol a_B=\boldsymbol a_A+\boldsymbol\alpha\times\boldsymbol r_{B/A}-\omega^2\boldsymbol r_{B/A}`, 'Relativ acceleration for to punkter i samme legeme', '(16-19) s. 382'],
  d6_ROLL: [r`a_C=\alpha\,r\ \ (\text{rulning uden glidning})`, 'Centrums acceleration når hjulet ruller uden at glide', 'afsnit 17.5 s. 457'],
  d6_ISTANG:[r`I_G=\tfrac1{12}\,m\,a^2`, 'Inertimoment for slank stang om tyngdepunktet', 'tabel bag i bogen, jf. (17-1) s. 414'],
  d6_ICYL: [r`I_C=\tfrac12\,m\,r^2`, 'Inertimoment for massiv cylinder om aksen', 'tabel bag i bogen, jf. (17-1) s. 414'],
  d6_IRING:[r`I_C=m\,r^2`, 'Inertimoment for tyndvægget ring om aksen', 'tabel bag i bogen, jf. (17-1) s. 414'],
  d6_W:    [r`W=m\,g,\qquad g=9{,}81\ \text{m/s}^2`, 'Tyngde', 'jf. (17-17) s. 457 med a = g'],
  d6_FRIK: [r`F\le\mu_s\,N\ \ \Rightarrow\ \ \mu_{min}=\dfrac{|F|}{N}`, 'Statisk friktion: mindste friktionskoefficient', 'afsnit 17.5 s. 457']
});

/* ---------- fælles beregning for "stang hængslet til hjul" ----------
   mr,a: stangens masse/længde. vdeg: vinkel fra lodret. mc: legemets masse. k: I_C/(mc r^2) (0,5 massiv, 1 ring).
   Stangen vælter mod venstre, x mod højre, y op, vinkelacceleration mod uret positiv. */
function sys(mr, a, vdeg, mc, k) {
  var v = vdeg * PI / 180, gx = -a / 2 * Math.sin(v), gy = a / 2 * Math.cos(v), IG = mr * a * a / 12, M = (1 + k) * mc;
  var br = IG + mr * gx * gx + M * mr * gy * gy / (M + mr);
  var al = -mr * G * gx / br, aC = mr * gy * al / (mr + M);
  var f = -k * mc * aC, Cx = -M * aC, Cy = mr * (G + gx * al), N = mc * G + Cy;
  return { gx: gx, gy: gy, gxa: Math.abs(gx), IG: IG, M: M, br: br, al: al, aC: aC, f: f, fa: Math.abs(f), Cx: Cx, Cxa: Math.abs(Cx), Cy: Cy,
    N: N, mu: Math.abs(f) / N, aGx: aC - gy * al, aGy: gx * al, mcg: mc * G, mrg: mr * G, W: (mc + mr) * G, dN: mr * Math.abs(gx * al) };
}

/* ---------- figurer ---------- */
function defs(id) {
  var s = '<defs>', c = { g: '#5a6b7d', r: '#d63a3a', b: '#0a7fc2' };
  Object.keys(c).forEach(function (k) {
    s += '<marker id="' + id + k + '" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="' + c[k] + '"/></marker>';
  });
  return s + '</defs>';
}
function arr(id, x1, y1, x2, y2, k, w) {
  var col = { g: '#5a6b7d', r: '#d63a3a', b: '#0a7fc2' }[k];
  return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + col + '" stroke-width="' + (w || 2.5) + '" marker-end="url(#' + id + k + ')"/>';
}
function tx(x, y, s, col, size, anc) { return '<text x="' + x + '" y="' + y + '" fill="' + (col || '#14202d') + '" font-size="' + (size || 15) + '" text-anchor="' + (anc || 'start') + '">' + s + '</text>'; }
function sb(b, s) { return b + '<tspan baseline-shift="sub" font-size="11">' + s + '</tspan>'; }
function ground(x0, x1, y) {
  var s = '<line x1="' + x0 + '" y1="' + y + '" x2="' + x1 + '" y2="' + y + '" stroke="#14202d" stroke-width="2"/>';
  for (var x = x0; x < x1; x += 16) s += '<line x1="' + x + '" y1="' + (y + 12) + '" x2="' + (x + 12) + '" y2="' + y + '" stroke="#5a6b7d" stroke-width="1"/>';
  return s;
}
var SVG0 = '<svg viewBox="0 0 560 260" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">';
/* stang (hængslet i C) på legeme. o: v (grader), body 'cyl'|'ring'|'block'|'fix', lab {v,a,r}, aC, alpha, nog (uden G) */
function rcFig(id, o) {
  var GY = 215, cx = 330, R = 50, L = 150, v = o.v * PI / 180, cyC, s = SVG0 + defs(id);
  s += ground(30, 530, GY);
  if (o.body === 'cyl' || o.body === 'ring') {
    cyC = GY - R;
    s += '<circle cx="' + cx + '" cy="' + cyC + '" r="' + R + '" fill="#eef6fc" stroke="#14202d" stroke-width="2"/>';
    if (o.body === 'ring') s += '<circle cx="' + cx + '" cy="' + cyC + '" r="' + (R - 7) + '" fill="#fff" stroke="#14202d" stroke-width="1"/>';
    s += '<line x1="' + cx + '" y1="' + cyC + '" x2="' + (cx + R * 0.7) + '" y2="' + (cyC + R * 0.7) + '" stroke="#5a6b7d" stroke-width="1.2"/>' + tx(cx + R + 8, cyC + 30, o.lab.r || 'r', '#5a6b7d', 14);
  } else if (o.body === 'block') {
    cyC = GY - 44;
    s += '<rect x="' + (cx - 60) + '" y="' + cyC + '" width="120" height="44" fill="#eef6fc" stroke="#14202d" stroke-width="2"/>' + tx(cx + 44, cyC + 30, o.lab.M || 'M', '#14202d', 15, 'middle');
  } else {
    cyC = GY - 34;
    s += '<polygon points="' + cx + ',' + cyC + ' ' + (cx - 26) + ',' + GY + ' ' + (cx + 26) + ',' + GY + '" fill="#eef6fc" stroke="#14202d" stroke-width="2"/>';
  }
  var px = cx - L * Math.sin(v), py = cyC - L * Math.cos(v), gx = (cx + px) / 2, gy = (cyC + py) / 2;
  s += '<line x1="' + cx + '" y1="' + cyC + '" x2="' + px + '" y2="' + py + '" stroke="#14202d" stroke-width="13" stroke-linecap="round"/>';
  s += '<line x1="' + cx + '" y1="' + cyC + '" x2="' + px + '" y2="' + py + '" stroke="#eef6fc" stroke-width="9" stroke-linecap="round"/>';
  s += '<line x1="' + cx + '" y1="' + cyC + '" x2="' + cx + '" y2="' + (cyC - L - 12) + '" stroke="#5a6b7d" stroke-width="1.2" stroke-dasharray="6 5"/>';
  var ar = 40, ex = cx - ar * Math.sin(v), ey = cyC - ar * Math.cos(v);
  s += '<path d="M' + cx + ',' + (cyC - ar) + ' A' + ar + ',' + ar + ' 0 0 0 ' + ex + ',' + ey + '" fill="none" stroke="#a86b00" stroke-width="2"/>';
  s += tx(cx + 8, cyC - ar - 8, o.lab.v || 'v', '#a86b00', 15);
  s += '<circle cx="' + cx + '" cy="' + cyC + '" r="5" fill="#14202d"/>' + tx(cx + 12, cyC - 8, 'C', '#14202d', 16);
  s += tx(px - 10, py - 6, 'P', '#14202d', 16, 'end');
  if (!o.nog) s += '<circle cx="' + gx + '" cy="' + gy + '" r="4" fill="#d63a3a"/>' + tx(gx + 12, gy + 6, 'G', '#d63a3a', 15);
  s += tx(gx - 36, gy + 24, o.lab.a || 'a', '#5a6b7d', 14, 'end');
  if (o.aC) s += arr(id, cx, GY + 20, cx + 80, GY + 20, 'b', 3) + tx(cx + 40, GY + 40, sb('a', 'C'), '#0a7fc2', 15, 'middle');
  if (o.alpha) s += tx(gx - 36, gy - 4, sb('α', 's') + ' mod uret', '#7b4fc9', 14, 'end');
  if (o.extra) s += o.extra;
  return s + '</svg>';
}
var FIG_HJUL = SVG0 + defs('d6o1') + ground(30, 530, 215) +
  '<circle cx="280" cy="165" r="50" fill="#eef6fc" stroke="#14202d" stroke-width="2"/><circle cx="280" cy="165" r="4" fill="#14202d"/>' +
  '<line x1="280" y1="165" x2="315" y2="130" stroke="#5a6b7d" stroke-width="1.2"/>' + tx(305, 160, 'r', '#5a6b7d', 14) +
  tx(268, 190, 'C', '#14202d', 16) + '<circle cx="280" cy="115" r="4" fill="#d63a3a"/>' + tx(292, 112, 'top', '#d63a3a', 14) +
  arr('d6o1', 280, 165, 370, 165, 'b', 3) + tx(375, 170, sb('a', 'C'), '#0a7fc2', 16) +
  '<path d="M240,150 A42,42 0 0 1 270,127" fill="none" stroke="#7b4fc9" stroke-width="2" marker-end="url(#d6o1b)"/>' + tx(205, 135, 'α', '#7b4fc9', 16) +
  tx(280, 240, 'kontaktpunktet står stille et øjeblik', '#5a6b7d', 13, 'middle') + '</svg>';
var FIG_RULLE = SVG0 + defs('d6o3') + ground(30, 530, 215) +
  '<circle cx="300" cy="165" r="50" fill="#eef6fc" stroke="#14202d" stroke-width="2"/><circle cx="300" cy="165" r="4" fill="#14202d"/>' +
  arr('d6o3', 190, 165, 296, 165, 'r', 3.5) + tx(190, 150, 'P', '#d63a3a', 17) +
  arr('d6o3', 322, 206, 262, 206, 'r', 3.5) + tx(250, 200, 'f', '#d63a3a', 17) +
  '<line x1="300" y1="165" x2="335" y2="130" stroke="#5a6b7d" stroke-width="1.2"/>' + tx(322, 158, 'r', '#5a6b7d', 14) +
  arr('d6o3', 300, 100, 380, 100, 'b', 3) + tx(385, 106, sb('a', 'C'), '#0a7fc2', 16) + '</svg>';
var FIG_6 = SVG0 + defs('d6o6') + ground(30, 530, 215) +
  '<circle cx="300" cy="165" r="50" fill="#eef6fc" stroke="#14202d" stroke-width="2"/><circle cx="300" cy="165" r="5" fill="#14202d"/>' + tx(312, 158, 'C', '#14202d', 16) +
  arr('d6o6', 300, 165, 400, 165, 'r', 3.5) + tx(404, 160, 'H<tspan baseline-shift="sub" font-size="11">x</tspan>', '#d63a3a', 16) +
  arr('d6o6', 300, 70, 300, 158, 'r', 3.5) + tx(312, 100, 'H<tspan baseline-shift="sub" font-size="11">y</tspan>', '#d63a3a', 16) +
  arr('d6o6', 322, 206, 262, 206, 'r', 3.5) + tx(250, 200, 'f', '#d63a3a', 16, 'end') +
  arr('d6o6', 336, 172, 336, 212, 'r', 3) + tx(346, 200, 'm g', '#d63a3a', 14) + '</svg>';

/* ---------- den fulde "seks ligninger"-løsning, genbrugt i opgave 8, 9, 10 ---------- */
function fuld(k) {
  var ring = k === 1, IF = ring ? 'd6_IRING' : 'd6_ICYL', kt = ring ? '1' : r`\tfrac12`, Itxt = ring ? r`I_C=m_c r^2` : r`I_C=\tfrac12 m_c r^2`;
  return [
  { h: 'Fritlegemer, fortegn og de seks ubekendte', f: 'd6_NEWT',
    hv: 'Stangen og cylinderen er to legemer, der kun rører hinanden i hængslet C. Newtons 3. lov: stangen virker på cylinderen med præcis den modsatte kraft af den, cylinderen virker på stangen med. Vi regner $x$ mod højre, $y$ op og vinkelacceleration mod uret som positiv. Stangen vælter mod venstre.',
    s: [r`På stangen virker hængselkraften $C_x,\,C_y$ og tyngden $m_sg$ i $G$. På cylinderen virker $-C_x,\,-C_y$, friktionen $f$ i kontaktpunktet, normalkraften $N$ og tyngden $m_cg$.`,
        r`Ubekendte: $a_C,\ \alpha_s,\ C_x,\ C_y,\ f,\ N$. Det er seks, så vi skal bruge seks ligninger: tre for cylinderen og tre for stangen.`],
    n: 'Tjek: lige efter slip er $\\omega=0$ for begge legemer. Så findes der ingen led med hastighed i anden.' },
  { h: 'Kinematik: stangens tyngdepunkt', f: ['d6_REL'],
    hv: r`Stangens tyngdepunkt $G$ og hængslet $C$ sidder på samme stive stang, så (16-19) kobler $a_G$ til $a_C$. Hængslet følger cylinderens centrum, så stangens $C$ har cylinderens acceleration $a_C$. Da $\omega=0$ forsvinder leddet $\omega^2\boldsymbol r$.`,
    s: [r`Fra $C$ til $G$: $\boldsymbol r_{G/C}=\left(-\tfrac a2\sin v,\ \tfrac a2\cos v\right)=(«gx|m:4»,\ «gy|m:4»)\ \text{m}$.`,
        r`$$\boldsymbol a_G=a_C\,\boldsymbol i+\alpha_s\,\boldsymbol k\times\boldsymbol r_{G/C}\ \Rightarrow\ (a_G)_x=a_C-«gy|m:4»\,\alpha_s,\qquad (a_G)_y=«gx|m:4»\,\alpha_s$$`],
    r: r`Kryds-produktet $\boldsymbol k\times(x\boldsymbol i+y\boldsymbol j)=x\boldsymbol j-y\boldsymbol i$: $\boldsymbol k\times\boldsymbol i=\boldsymbol j$ og $\boldsymbol k\times\boldsymbol j=-\boldsymbol i$.` },
  { h: 'Cylinderen: moment om centrum og rulning', f: ['d6_NEWT', IF, 'd6_ROLL'],
    hv: r`Cylinderens tyngdepunkt er dens centrum $C$. Af alle kræfter er det kun friktionen, der har en arm om $C$ (normalkraft, tyngde og hængselkraft går gennem $C$). Derfor giver friktionen alene cylinderens vinkelacceleration. Rulning uden glidning binder $\alpha_c$ til $a_C$: centrum flytter sig mod højre, og cylinderen drejer med uret, så $\alpha_c=-a_C/r$.`,
    s: [r`$$f\,r=I_C\,\alpha_c=«kt»\,m_c r^2\cdot\left(-\frac{a_C}{r}\right)\ \Rightarrow\ f=-«kt»\,m_c\,a_C$$`.replace('«kt»', kt).replace('«kt»', kt),
        r`Cylinderen er altså trukket mod venstre af friktionen, når den accelererer mod højre.`],
    r: r`$r$ stryges væk: $r$ står i begge sider af ligningen ($r\cdot f$ og $r^2/r$), så radius ender ikke i resultatet.` },
  { h: 'Cylinderen: vandret og lodret', f: 'd6_NEWT',
    hv: r`Cylinderens tyngdepunkt accelererer kun vandret ($a_C$), lodret står den stille. Vi sætter $f$ fra forrige trin ind. Lad $M=(1+k)\,m_c$ være den samlede "effektive masse" med $k=«kk»$.`.replace('«kk»', ring ? '1' : '0{,}5'),
    s: [r`$$\text{vandret: } -C_x+f=m_c a_C\ \Rightarrow\ C_x=f-m_ca_C=-(1+k)\,m_c\,a_C=-M\,a_C,\qquad M=«M|kg:4»\ \text{kg}$$`,
        r`$$\text{lodret: } N-m_cg-C_y=0\ \Rightarrow\ N=m_cg+C_y$$`],
    r: 'Isolér den ukendte kraft ($C_x$ hhv. $N$) og indsæt friktionen fra trin 3.' },
  { h: 'Stangens tre ligninger', f: ['d6_NEWT', 'd6_ISTANG'],
    hv: r`Stangens tyngdepunkt er $G$, så vi bruger (17-17) med momentet om $G$. Hængselkraften $(C_x,C_y)$ angriber i $C$, med arm $\boldsymbol r_{C/G}=-\boldsymbol r_{G/C}=(«gxa|m:4»,\ -«gy|m:4»)$ m fra $G$ (modsat $\boldsymbol r_{G/C}$).`,
    s: [r`$$C_x=m_s(a_G)_x=m_s\,(a_C-g_y\alpha_s),\qquad C_y-m_sg=m_s(a_G)_y=m_s\,g_x\alpha_s$$`,
        r`$$\sum M_G=g_y\,C_x-g_x\,C_y=I_G\,\alpha_s,\qquad I_G=\tfrac1{12}m_sa^2=«IG|kg·m²:4»\ \text{kg·m}^2$$ hvor $g_x=«gx|m:4»$ m og $g_y=«gy|m:4»$ m.`],
    r: r`Moment som kryds-produkt: $M=x\,F_y-y\,F_x$ med armen $(x,y)=\boldsymbol r_{C/G}=(-g_x,-g_y)$. Det giver $-g_xC_y+g_yC_x$.` },
  { h: 'Løs de seks ligninger ved indsættelse',
    hv: r`Vi har nu seks ligninger. Kunsten er at skrive alt ud fra én ubekendt: først $a_C$ ud fra $\alpha_s$, derefter $C_x$ og $C_y$, og til sidst moment-ligningen, som kun indeholder $\alpha_s$.`,
    s: [r`Sæt de to udtryk for $C_x$ lig hinanden: $-M a_C=m_s(a_C-g_y\alpha_s)\ \Rightarrow\ a_C=\dfrac{m_s\,g_y}{m_s+M}\,\alpha_s$.`,
        r`Fra stangens lodrette: $C_y=m_s(g+g_x\alpha_s)$. Sæt $C_x=-Ma_C$ og $C_y$ ind i momentligningen og saml led med $\alpha_s$:`,
        r`$$\alpha_s=\frac{-m_sg\,g_x}{I_G+m_sg_x^2+\dfrac{M\,m_s\,g_y^2}{M+m_s}}=\frac{«mrg|N:4»\cdot«gxa|m:4»}{«br|kg·m²:4»}=«al|rad/s²:4»\ \text{rad/s}^2$$`],
    r: [r`Samme størrelse på begge sider: $-Ma_C=m_s a_C-m_sg_y\alpha_s$, så $a_C(m_s+M)=m_sg_y\alpha_s$.`, r`Nævneren: $I_G+m_sg_x^2+\frac{Mm_sg_y^2}{M+m_s}=«br|kg·m²:4»$ kg·m².`],
    n: r`Tjek: $g_x<0$, så $-g_x>0$ og $\alpha_s>0$ (mod uret). Det passer med, at stangen vælter mod venstre.` },
  { h: 'De øvrige ubekendte', f: 'd6_NEWT',
    hv: 'Nu kendes $\\alpha_s$, og resten følger ved indsættelse i de enkle ligninger.',
    s: [r`$$a_C=\frac{m_sg_y}{m_s+M}\,\alpha_s=«aC|m/s²:4»\ \text{m/s}^2,\qquad f=-«kt»\,m_c\,a_C=-«fa|N:4»\ \text{N}$$`.replace('«kt»', kt),
        r`$$C_x=-M\,a_C=«Cx|N:4»\ \text{N},\qquad C_y=m_s(g+g_x\alpha_s)=«Cy|N:4»\ \text{N},\qquad N=m_cg+C_y=«N|N:4»\ \text{N}$$`] },
  { h: 'Mindste friktionskoefficient', f: 'd6_FRIK',
    hv: r`Underlaget kan højst levere $\mu_sN$ i friktion. For at cylinderen ikke skrider, må det krævede $|f|$ ikke overstige dette. Grænsen er derfor $\mu_{min}=|f|/N$.`,
    s: r`$$\mu_{min}=\frac{|f|}{N}=\frac{«fa|N:4»}{«N|N:4»}=«mu|:3»$$`,
    n: r`Tjek: normalkraften er mindre end hele vægten ($«W|N:4»$ N), fordi stangens $G$ accelererer nedad: $N=W-m_s\cdot|g_x\alpha_s|=«W|N:4»-«dN|N:3»=«N|N:4»$ N.` }
  ];
}

TEMA[5] = {
  kort: 'Stang og cylinder', titel: 'Stang hængslet til en rullende cylinder',
  under: 'To legemer, seks ubekendte: kinematik, friktion og tre plus tre ligninger, til du kan finde mindste friktionskoefficient lige efter slip.',
  formler: [
    [r`\textstyle\sum F_x=m(a_G)_x,\ \ \sum F_y=m(a_G)_y,\ \ \sum M_G=I_G\alpha`, 'Planbevægelse (17-17): tre ligninger pr. legeme'],
    [r`\boldsymbol a_G=a_C\boldsymbol i+\alpha\,\boldsymbol k\times\boldsymbol r_{G/C}-\omega^2\boldsymbol r_{G/C}`, 'Relativ acceleration (16-19). Lige efter slip er $\omega=0$'],
    [r`a_C=\alpha_c\,r`, 'Rulning uden glidning (størrelser)'],
    [r`I_G=\tfrac1{12}m a^2,\quad I_C=\tfrac12 m r^2`, 'Inertimoment: slank stang og massiv cylinder'],
    [r`f=-\tfrac12 m_c\,a_C`, 'Friktion på massiv, rullende cylinder'],
    [r`\alpha_s=\dfrac{-m_sg\,g_x}{I_G+m_sg_x^2+\frac{M\,m_s g_y^2}{M+m_s}}`, 'Stangens vinkelacceleration, $M=(1+k)m_c$'],
    [r`\mu_{min}=\dfrac{|f|}{N}`, 'Mindste statiske friktionskoefficient']
  ],
  opg: [
/* ---------------- 1 ---------------- */
  { lvl: 1, titel: 'Cykelhjul der ruller uden at glide',
    tekst: [r`Et cykelhjul ($r=0{,}35\ \text{m}$) ruller uden at glide hen ad asfalten mod højre. Lige efter start er hjulet i hvile ($\omega=0$), og vinkelaccelerationen er $\alpha=3{,}2\ \text{rad/s}^2$ (med uret).`, 'Find accelerationen af hjulets centrum og af hjulets øverste punkt.'],
    fig: FIG_HJUL,
    calc: function () { var al = 3.2, rr = 0.35; return { aC: al * rr, aTop: 2 * al * rr }; },
    svar: [{ k: 'aC', lbl: r`$a_C$`, u: 'm/s²' }, { k: 'aTop', lbl: r`$a_{top}$`, u: 'm/s²' }],
    hint: 'Tænk på cykeldækket: hvis det ikke skrider, står det punkt, der rører asfalten, stille i et øjeblik. Så må centrum have flyttet sig lige så meget, som hjulet har drejet.',
    los: [
      { h: 'Hverdagsbillede: hjulet skrider ikke', f: 'd6_ROLL',
        hv: r`Hvis dækket ikke skrider, ruller hjulet som et målebånd: for hver omgang, det drejer, flytter centrum sig én omkreds. Det samme gælder for accelerationerne: centrum accelererer $r$ gange hjulets vinkelacceleration.`,
        s: r`$$a_C=\alpha\,r=3{,}2\cdot0{,}35=«aC|m/s²:3»\ \text{m/s}^2$$`,
        r: 'Vinkelacceleration (rad/s²) gange radius (m) giver m/s². Enheden rad er et rent tal og forsvinder.' },
      { h: 'Det øverste punkt', f: 'd6_REL',
        hv: r`Toppen sidder på hjulet, så vi kan bruge relativ acceleration ud fra centrum. Fordi $\omega=0$ er der ingen centripetal-led. Tilbage er $\alpha\times r_{top/C}$, som peger fremad, fordi hjulet drejer med uret og toppen derfor bevæger sig mod højre.`,
        s: r`$$a_{top}=a_C+\alpha\,r=«aC|m/s²:3»+3{,}2\cdot0{,}35=«aTop|m/s²:3»\ \text{m/s}^2$$`,
        r: 'To vektorer med samme retning lægges sammen som almindelige tal.',
        n: 'Tjek: toppen accelererer dobbelt så meget som centrum. Kontaktpunktet med asfalten: $a_C-\\alpha r=0$, så det står stille i accelerationen, når $\\omega=0$.' }] },
/* ---------------- 2 ---------------- */
  { lvl: 1, titel: 'Inertimoment og tyngde: stang og cylinder',
    tekst: [r`En jævn, slank stang ($m_s=0{,}40\ \text{kg}$, længde $a=1{,}00\ \text{m}$) og en massiv cylinder ($m_c=1{,}00\ \text{kg}$, $r=0{,}25\ \text{m}$) skal bruges i en senere beregning.`, r`Find stangens inertimoment $I_G$ om tyngdepunktet, cylinderens $I_C$ om aksen og stangens tyngde $m_sg$.`],
    calc: function () { var m = 0.4, a = 1, mc = 1, rr = 0.25; return { IG: m * a * a / 12, IC: 0.5 * mc * rr * rr, W: m * G }; },
    svar: [{ k: 'IG', lbl: r`$I_G$`, u: 'kg·m²' }, { k: 'IC', lbl: r`$I_C$`, u: 'kg·m²' }, { k: 'W', lbl: r`$m_sg$`, u: 'N' }],
    hint: 'En lang stang er sværere at få til at dreje end en kort. Inertimomentet vokser med længden i anden, så længden tæller mest.',
    los: [
      { h: 'Stangens inertimoment', f: 'd6_ISTANG',
        hv: r`Inertimoment er "drejemasse": jo længere væk massen sidder fra aksen, des sværere er den at få til at dreje. Tabellen i bogen giver færdige formler. Aksen går gennem stangens midte (tyngdepunktet $G$) vinkelret på stangen, og den er slank, så vi bruger $\frac1{12}ma^2$.`,
        s: r`$$I_G=\tfrac1{12}\cdot0{,}40\cdot1{,}00^2=«IG|kg·m²:4»\ \text{kg·m}^2$$`,
        r: 'Kvadrér længden først, gang med massen, og divider med 12.' },
      { h: 'Cylinderens inertimoment', f: 'd6_ICYL',
        hv: r`Aksen går gennem cylinderens centrum, og cylinderen er massiv (fyldt). Massen sidder i gennemsnit tættere på aksen end i en ring, derfor kun den halve værdi af $mr^2$.`,
        s: r`$$I_C=\tfrac12\cdot1{,}00\cdot0{,}25^2=«IC|kg·m²:4»\ \text{kg·m}^2$$`,
        r: '$0{,}25^2=0{,}0625$. Husk at radius står i meter.' },
      { h: 'Stangens tyngde', f: 'd6_W',
        hv: 'Tyngden er den kraft, jorden trækker med, og den virker i stangens tyngdepunkt.',
        s: r`$$m_sg=0{,}40\cdot9{,}81=«W|N:4»\ \text{N}$$`,
        n: 'Tjek: kg gange m/s² er N. En kilo vejer cirka 10 N, og 0,4 kg vejer cirka 4 N.' }] },
/* ---------------- 3 ---------------- */
  { lvl: 1, titel: 'Havevalse der skubbes i aksen',
    tekst: [r`En massiv havevalse ($m=1{,}5\ \text{kg}$, $r=0{,}20\ \text{m}$) skubbes af en vandret kraft $P=6{,}0\ \text{N}$ i centrum og ruller mod højre uden at glide.`, 'Find accelerationen $a_C$, friktionskraftens størrelse $f$ og vinkelaccelerationen $\\alpha$.'],
    fig: FIG_RULLE,
    calc: function () { var m = 1.5, P = 6, rr = 0.2, a = P / (1.5 * m); return { aC: a, f: 0.5 * m * a, al: a / rr }; },
    svar: [{ k: 'aC', lbl: r`$a_C$`, u: 'm/s²' }, { k: 'f', lbl: r`$f$`, u: 'N' }, { k: 'al', lbl: r`$\alpha$`, u: 'rad/s²' }],
    hint: 'Skubbes en dåse i midten, skal underlaget hjælpe med at få den til at dreje. Friktionen er altså ikke bremse, men drejehjælp.',
    los: [
      { h: 'Moment om centrum giver friktionen', f: ['d6_NEWT', 'd6_ICYL', 'd6_ROLL'],
        hv: r`Valsens tyngdepunkt er centrum. Kun friktionen $f$ i kontaktpunktet har en arm ($r$) om centrum, for $P$, tyngden og normalkraften går gennem centrum. Friktionen peger mod venstre og drejer valsen med uret. Rulning uden glidning giver $\alpha=a_C/r$.`,
        s: r`$$f\,r=I_C\,\alpha=\tfrac12 m r^2\cdot\frac{a_C}{r}\ \Rightarrow\ f=\tfrac12\,m\,a_C$$`,
        r: '$r$ stryges væk, fordi det står som faktor på begge sider.' },
      { h: 'Vandret kraftligevægt', f: 'd6_NEWT',
        hv: 'Vandret virker $P$ mod højre og $f$ mod venstre, og de skal tilsammen give $m\\,a_C$.',
        s: r`$$P-f=m\,a_C\ \Rightarrow\ P-\tfrac12 m a_C=m a_C\ \Rightarrow\ a_C=\frac{P}{1{,}5\,m}=\frac{6{,}0}{1{,}5\cdot1{,}5}=«aC|m/s²:4»\ \text{m/s}^2$$`,
        r: 'Saml $a_C$-leddene: $m a_C+\\tfrac12 m a_C=1{,}5\\,m a_C$. Del derefter med $1{,}5\\,m$.' },
      { h: 'Friktion og vinkelacceleration',
        s: r`$$f=\tfrac12\cdot1{,}5\cdot«aC|m/s²:4»=«f|N:4»\ \text{N},\qquad \alpha=\frac{a_C}{r}=\frac{«aC|m/s²:4»}{0{,}20}=«al|rad/s²:4»\ \text{rad/s}^2$$`,
        n: 'Tjek: friktionen er en tredjedel af $P$ (2 N af 6 N). Kun to tredjedele flytter valsen, resten går til at dreje den.' }] },
/* ---------------- 4 ---------------- */
  { lvl: 2, titel: 'Stangens tyngdepunkt lige efter slip',
    tekst: [r`En slank stang $PC$ ($a=0{,}80\ \text{m}$) er hængslet i $C$ til en cylinder, der ruller. Stangen hælder $v=30^\circ$ fra lodret mod venstre. Lige efter slip (hvor $\omega=0$) er cylinderens centrum accelereret med $a_C=1{,}0\ \text{m/s}^2$ mod højre, og stangens vinkelacceleration er $\alpha_s=6{,}0\ \text{rad/s}^2$ (mod uret).`, r`Find størrelsen af tyngdepunktets vandrette og lodrette acceleration $|(a_G)_x|$ og $|(a_G)_y|$ samt den samlede acceleration $a_G$.`],
    fig: rcFig('d6o4', { v: 30, body: 'cyl', lab: { v: '30°', a: 'a = 0,80 m', r: 'r' }, aC: true, alpha: true }),
    calc: function () { var s = sys(0.4, 0.8, 30, 1, 0.5); var v = 30 * PI / 180, gx = -0.4 * Math.sin(v), gy = 0.4 * Math.cos(v), aGx = 1 - gy * 6, aGy = gx * 6; return { gx: gx, gy: gy, gxa: -gx, aGx: aGx, aGxa: Math.abs(aGx), aGy: aGy, aGya: Math.abs(aGy), aG: Math.hypot(aGx, aGy) }; },
    svar: [{ k: 'aGxa', lbl: r`$|(a_G)_x|$`, u: 'm/s²' }, { k: 'aGya', lbl: r`$|(a_G)_y|$`, u: 'm/s²' }, { k: 'aG', lbl: r`$a_G$`, u: 'm/s²' }],
    hint: 'Tænk på en vippe: når hængslet skubbes mod højre, og stangen samtidig vælter mod venstre, trækker de to bevægelser tyngdepunktet i hver sin retning.',
    los: [
      { h: 'Vektor fra hængslet til tyngdepunktet', f: 'd6_REL',
        hv: r`Stangen er jævn, så tyngdepunktet $G$ ligger midt på stangen, $a/2=0{,}40$ m fra $C$. Retningen er $30^\circ$ fra lodret mod venstre, så $x$-delen er negativ og $y$-delen positiv.`,
        s: r`$$\boldsymbol r_{G/C}=\left(-0{,}40\sin30^\circ,\ 0{,}40\cos30^\circ\right)=(«gx|m:4»,\ «gy|m:4»)\ \text{m}$$`,
        r: 'Skråt stykke $L$ med vinkel $v$ fra lodret: vandret del $L\\sin v$, lodret del $L\\cos v$.' },
      { h: 'Relativ acceleration', f: 'd6_REL',
        hv: r`$G$ og $C$ sidder på samme stive stang. Da $\omega=0$ er der kun to bidrag: $C$'s egen acceleration og drejningen $\boldsymbol\alpha\times\boldsymbol r_{G/C}$.`,
        s: [r`$\boldsymbol\alpha_s\times\boldsymbol r_{G/C}=6{,}0\,\boldsymbol k\times(«gx|m:4»\,\boldsymbol i+«gy|m:4»\,\boldsymbol j)=6{,}0\,(«gx|m:4»\,\boldsymbol j-«gy|m:4»\,\boldsymbol i)$`,
            r`$$(a_G)_x=a_C-\alpha_s\,g_y=1{,}0-6{,}0\cdot«gy|m:4»=«aGx|m/s²:4»\ \text{m/s}^2,\qquad (a_G)_y=\alpha_s\,g_x=6{,}0\cdot«gx|m:4»=«aGy|m/s²:4»\ \text{m/s}^2$$`],
        r: r`$\boldsymbol k\times\boldsymbol i=\boldsymbol j$ og $\boldsymbol k\times\boldsymbol j=-\boldsymbol i$. Derfor: $\boldsymbol k\times(x\boldsymbol i+y\boldsymbol j)=x\boldsymbol j-y\boldsymbol i$.`,
        n: 'Begge komponenter er negative: tyngdepunktet accelererer mod venstre og nedad. Stangens drejning trækker mere mod venstre, end cylinderen skubber mod højre.' },
      { h: 'Samlet størrelse',
        s: r`$$a_G=\sqrt{(a_G)_x^2+(a_G)_y^2}=\sqrt{«aGxa|m/s²:4»^2+«aGya|m/s²:4»^2}=«aG|m/s²:4»\ \text{m/s}^2$$`,
        r: 'Pythagoras: kvadrér hver komponent, læg sammen og tag kvadratroden.' }] },
/* ---------------- 5 ---------------- */
  { lvl: 2, titel: 'Stang med fast hængsel slippes',
    tekst: [r`En jævn, slank stang ($m_s=0{,}50\ \text{kg}$, $a=1{,}20\ \text{m}$) er hængslet i det faste punkt $C$ og slippes fra hvile, hvor den hælder $v=50^\circ$ fra lodret.`, r`Brug planbevægelsens ligninger om tyngdepunktet og find stangens vinkelacceleration $\alpha_s$ og hængselkraftens størrelser $|C_x|$ og $C_y$ lige efter slip.`],
    fig: rcFig('d6o5', { v: 50, body: 'fix', lab: { v: '50°', a: 'a = 1,20 m' }, alpha: true }),
    calc: function () { var m = 0.5, a = 1.2, v = 50 * PI / 180, gx = -a / 2 * Math.sin(v), gy = a / 2 * Math.cos(v), IG = m * a * a / 12; var al = -m * G * gx / (IG + m * (gx * gx + gy * gy)); var Cx = -m * gy * al, Cy = m * (G + gx * al); return { gx: gx, gy: gy, IG: IG, den: IG + m * (gx * gx + gy * gy), al: al, aGx: -gy * al, aGy: gx * al, Cx: Cx, Cxa: Math.abs(Cx), Cy: Cy, W: m * G }; },
    svar: [{ k: 'al', lbl: r`$\alpha_s$`, u: 'rad/s²' }, { k: 'Cxa', lbl: r`$|C_x|$`, u: 'N' }, { k: 'Cy', lbl: r`$C_y$`, u: 'N' }],
    hint: 'En kost, der vælter fra lodret, er langsom at starte, men får hurtigt fart. Lige efter slip er det kun tyngden, der drejer den.',
    los: [
      { h: 'Kinematik: fast hængsel betyder $a_C=0$', f: 'd6_REL',
        hv: r`Hængslet er fastholdt, så $a_C=0$. Fra hvile er $\omega=0$. Tyngdepunktet bevæger sig derfor kun på grund af drejningen: $\boldsymbol a_G=\boldsymbol\alpha_s\times\boldsymbol r_{G/C}$.`,
        s: [r`$\boldsymbol r_{G/C}=(-0{,}60\sin50^\circ,\ 0{,}60\cos50^\circ)=(«gx|m:4»,\ «gy|m:4»)\ \text{m}$`, r`$$(a_G)_x=-g_y\,\alpha_s,\qquad (a_G)_y=g_x\,\alpha_s$$`],
        r: r`$\boldsymbol k\times(x\boldsymbol i+y\boldsymbol j)=x\boldsymbol j-y\boldsymbol i$.` },
      { h: 'De tre ligninger om G', f: ['d6_NEWT', 'd6_ISTANG'],
        hv: r`Stangen er et legeme i plan bevægelse. Kræfterne er hængselkraft $(C_x,C_y)$ i $C$ og tyngden $m_sg$ i $G$. Momentet om $G$ kommer kun fra hængselkraften, fordi tyngden går gennem $G$.`,
        s: [r`$$C_x=m_s(a_G)_x=-m_sg_y\alpha_s,\qquad C_y-m_sg=m_s(a_G)_y=m_sg_x\alpha_s$$`,
            r`$$g_y\,C_x-g_x\,C_y=I_G\,\alpha_s,\qquad I_G=\tfrac1{12}m_sa^2=«IG|kg·m²:4»\ \text{kg·m}^2$$`],
        r: r`Moment om $G$ af kraften $(C_x,C_y)$ med arm $(-g_x,-g_y)$: $M=x F_y-yF_x=-g_xC_y+g_yC_x$.` },
      { h: 'Indsæt og løs for $\\alpha_s$',
        hv: 'Moment-ligningen indeholder $C_x$ og $C_y$, men begge er udtrykt ved $\\alpha_s$ fra de to første ligninger. Så er der kun én ubekendt.',
        s: [r`$$g_y(-m_sg_y\alpha_s)-g_x\,m_s(g+g_x\alpha_s)=I_G\alpha_s$$`, r`$$\alpha_s=\frac{-m_s\,g\,g_x}{I_G+m_s(g_x^2+g_y^2)}=\frac{0{,}50\cdot9{,}81\cdot«gx|m:4»\cdot(-1)}{«den|kg·m²:4»}=«al|rad/s²:4»\ \text{rad/s}^2$$`],
        r: r`Sæt $\alpha_s$ uden for parentes og del begge sider med parentesen. Bemærk $g_x^2+g_y^2=(a/2)^2$.`,
        n: r`Tjek med momentligning om det faste punkt: $\alpha_s=\dfrac{3g\sin v}{2a}$. Det giver samme værdi.` },
      { h: 'Hængselkraften', f: 'd6_NEWT',
        s: r`$$C_x=-m_sg_y\alpha_s=«Cx|N:4»\ \text{N},\qquad C_y=m_s(g+g_x\alpha_s)=«Cy|N:4»\ \text{N}$$`,
        n: 'Tjek: $C_y$ er mindre end tyngden (4,91 N), fordi stangens tyngdepunkt accelererer nedad. $C_x$ er negativ: hængslet trækker stangen mod venstre, i faldets retning.' }] },
/* ---------------- 6 ---------------- */
  { lvl: 2, titel: 'Cylinderen får et skub fra et hængsel',
    tekst: [r`En massiv cylinder ($m_c=2{,}0\ \text{kg}$, $r=0{,}20\ \text{m}$) ruller uden at glide på et vandret gulv. Gennem hængslet $C$ påvirkes den af en stang med den vandrette kraft $H_x=2{,}4\ \text{N}$ mod højre og den lodrette kraft $H_y=3{,}0\ \text{N}$ nedad.`, r`Find cylinderens acceleration $a_C$, friktionens størrelse $f$, normalkraften $N$ og den mindste friktionskoefficient $\mu_{min}$.`],
    fig: FIG_6,
    calc: function () { var m = 2, Hx = 2.4, Hy = 3, a = Hx / (1.5 * m), f = 0.5 * m * a, N = m * G + Hy; return { aC: a, f: f, N: N, mcg: m * G, mu: f / N }; },
    svar: [{ k: 'aC', lbl: r`$a_C$`, u: 'm/s²' }, { k: 'f', lbl: r`$f$`, u: 'N' }, { k: 'N', lbl: r`$N$`, u: 'N' }, { k: 'mu', lbl: r`$\mu_{min}$`, u: '', rel: 0.02 }],
    hint: 'Kun én kraft har arm om cylinderens akse, og det er friktionen. Den bestemmer derfor alene, hvor hurtigt cylinderen drejer.',
    los: [
      { h: 'Moment om centrum og rulning', f: ['d6_NEWT', 'd6_ICYL', 'd6_ROLL'],
        hv: r`Hængselkraften, tyngden og normalkraften går alle gennem cylinderens centrum, så de har ingen arm. Kun friktionen $f$ drejer. Rulning giver $\alpha_c=-a_C/r$ (med uret, når $a_C$ peger mod højre).`,
        s: r`$$f\,r=I_C\,\alpha_c=\tfrac12m_cr^2\left(-\frac{a_C}{r}\right)\ \Rightarrow\ f=-\tfrac12\,m_c\,a_C$$`,
        r: 'Minus betyder: friktionen peger mod venstre, når centrum accelererer mod højre.' },
      { h: 'Vandret ligning', f: 'd6_NEWT',
        hv: r`Cylinderens tyngdepunkt er centrum, og det bevæger sig kun vandret. Vandret virker $H_x$ mod højre og friktionen $f$ (negativ, mod venstre).`,
        s: r`$$H_x+f=m_c a_C\ \Rightarrow\ H_x-\tfrac12m_ca_C=m_ca_C\ \Rightarrow\ a_C=\frac{H_x}{1{,}5\,m_c}=\frac{2{,}4}{1{,}5\cdot2{,}0}=«aC|m/s²:4»\ \text{m/s}^2$$`,
        r: '$m_ca_C+\\tfrac12m_ca_C=1{,}5\\,m_ca_C$, derefter division med $1{,}5\\,m_c$.' },
      { h: 'Friktion', s: r`$$|f|=\tfrac12\cdot2{,}0\cdot«aC|m/s²:4»=«f|N:4»\ \text{N}$$` },
      { h: 'Lodret ligning: normalkraften', f: 'd6_NEWT',
        hv: 'Cylinderen accelererer ikke lodret, så summen af lodrette kræfter er nul. Gulvet skubber op med $N$. Tyngden og den nedadrettede hængselkraft trækker ned.',
        s: r`$$N-m_cg-H_y=0\ \Rightarrow\ N=2{,}0\cdot9{,}81+3{,}0=«N|N:4»\ \text{N}$$` },
      { h: 'Mindste friktionskoefficient', f: 'd6_FRIK',
        hv: r`Gulvet skal kunne levere friktionen $|f|$ ud fra normalkraften $N$. Det mindste, det kræver, er $\mu_{min}=|f|/N$.`,
        s: r`$$\mu_{min}=\frac{«f|N:4»}{«N|N:4»}=«mu|:3»$$`,
        n: 'Tjek: værdien er lille og under 0,1. Gummi på asfalt har typisk $\\mu\\approx0{,}7$, så cylinderen ruller uden besvær.' }] },
/* ---------------- 7 ---------------- */
  { lvl: 2, titel: 'Stang på en friktionsfri klods',
    tekst: [r`En jævn, slank stang ($m_s=0{,}50\ \text{kg}$, $a=0{,}90\ \text{m}$) er hængslet i $C$ øverst på en klods ($M=2{,}0\ \text{kg}$), der kan glide uden friktion på et vandret gulv. Stangen hælder $v=35^\circ$ fra lodret mod venstre og slippes fra hvile.`, r`Find stangens vinkelacceleration $\alpha_s$, klodsens acceleration $a_C$ og gulvets normalkraft $N$ lige efter slip.`],
    fig: rcFig('d6o7', { v: 35, body: 'block', lab: { v: '35°', a: 'a = 0,90 m', M: 'M' }, aC: true, alpha: true }),
    calc: function () { var s = sys(0.5, 0.9, 35, 2, 0); /* k=0: ingen rotation, M_eff = klods */ return { gx: s.gx, gxa: s.gxa, gy: s.gy, IG: s.IG, br: s.br, al: s.al, aC: s.aC, Cx: s.Cx, Cy: s.Cy, N: s.N, mrg: s.mrg }; },
    svar: [{ k: 'al', lbl: r`$\alpha_s$`, u: 'rad/s²' }, { k: 'aC', lbl: r`$a_C$`, u: 'm/s²' }, { k: 'N', lbl: r`$N$`, u: 'N' }],
    hint: 'Stangen kan ikke vælte mod venstre uden at skubbe hængslet mod højre. Klodsen er den eneste, der kan flytte sig, og den er uden friktion.',
    los: [
      { h: 'Klodsen', f: 'd6_NEWT',
        hv: r`Klodsen er ét legeme uden rotation. Vandret er hængselkraften på klodsen $-C_x$ (modsat den på stangen), og der er ingen friktion. Lodret er den i ro.`,
        s: r`$$-C_x=M\,a_C\ \Rightarrow\ C_x=-M\,a_C,\qquad N-Mg-C_y=0\ \Rightarrow\ N=Mg+C_y$$` },
      { h: 'Stangens kinematik og ligninger', f: ['d6_REL', 'd6_NEWT', 'd6_ISTANG'],
        hv: r`Hængslet $C$ følger klodsen, så stangens $C$ har accelerationen $a_C$. Med $\omega=0$ giver (16-19) $a_G$ ud fra $a_C$ og $\alpha_s$.`,
        s: [r`$\boldsymbol r_{G/C}=(-0{,}45\sin35^\circ,\ 0{,}45\cos35^\circ)=(«gx|m:4»,\ «gy|m:4»)$ m, og $I_G=\tfrac1{12}\cdot0{,}50\cdot0{,}90^2=«IG|kg·m²:4»$ kg·m².`,
            r`$$C_x=m_s(a_C-g_y\alpha_s),\qquad C_y-m_sg=m_sg_x\alpha_s,\qquad g_yC_x-g_xC_y=I_G\alpha_s$$`] },
      { h: 'Eliminér $a_C$, $C_x$ og $C_y$',
        hv: 'Fire ubekendte ($a_C,\\alpha_s,C_x,C_y$) og fire ligninger. Vi skriver alt ud fra $\\alpha_s$.',
        s: [r`Sæt $C_x=-Ma_C$ lig stangens: $-Ma_C=m_s(a_C-g_y\alpha_s)\ \Rightarrow\ a_C=\dfrac{m_sg_y}{m_s+M}\,\alpha_s$.`,
            r`$$\alpha_s=\frac{-m_sg\,g_x}{I_G+m_sg_x^2+\dfrac{M\,m_s\,g_y^2}{M+m_s}}=\frac{«mrg|N:4»\cdot«gxa|m:4»}{«br|kg·m²:4»}=«al|rad/s²:4»\ \text{rad/s}^2$$`],
        r: r`Saml $a_C$: $-Ma_C-m_sa_C=-m_sg_y\alpha_s$, så $a_C(M+m_s)=m_sg_y\alpha_s$. Indsæt i momentligningen sammen med $C_y=m_s(g+g_x\alpha_s)$ og saml led med $\alpha_s$.` },
      { h: 'Klodsens acceleration og normalkraft',
        s: r`$$a_C=\frac{m_sg_y}{m_s+M}\alpha_s=«aC|m/s²:4»\ \text{m/s}^2,\qquad C_y=m_s(g+g_x\alpha_s)=«Cy|N:4»\ \text{N},\qquad N=Mg+C_y=«N|N:4»\ \text{N}$$`,
        n: 'Tjek: hele systemet vejer $2{,}5\\cdot9{,}81=24{,}5$ N. Normalkraften er lidt mindre, fordi stangens tyngdepunkt accelererer nedad.' }] },
/* ---------------- 8 ---------------- */
  { lvl: 3, titel: 'Tungere stang, stejlere vinkel (massiv cylinder)',
    tekst: [r`En jævn, slank stang ($m_s=0{,}80\ \text{kg}$, $a=1{,}40\ \text{m}$) er frit hængslet i $C$ til en massiv cylinder ($m_c=2{,}0\ \text{kg}$, $r=0{,}15\ \text{m}$) på et vandret gulv. Systemet slippes fra hvile med stangen $v=60^\circ$ fra lodret.`, r`Find (med seks ligninger) cylinderens acceleration $a_C$, stangens vinkelacceleration $\alpha_s$, normalkraften $N$ og den mindste friktionskoefficient $\mu_{min}$, så cylinderen ruller uden at glide lige efter slip.`],
    fig: rcFig('d6o8', { v: 60, body: 'cyl', lab: { v: '60°', a: 'a = 1,40 m', r: 'r = 0,15 m' } }),
    calc: function () { return sys(0.8, 1.4, 60, 2, 0.5); },
    svar: [{ k: 'aC', lbl: r`$a_C$`, u: 'm/s²' }, { k: 'al', lbl: r`$\alpha_s$`, u: 'rad/s²' }, { k: 'N', lbl: r`$N$`, u: 'N' }, { k: 'mu', lbl: r`$\mu_{min}$`, u: '', rel: 0.02 }],
    hint: 'Jo mere stangen hælder, des mere vælter den frem, og des hårdere skubber den til cylinderen. Men en meget tung cylinder står bedre imod.',
    los: fuld(0.5) },
/* ---------------- 9 ---------------- */
  { lvl: 3, titel: 'Tyndvægget ring i stedet for massiv cylinder',
    tekst: [r`Samme opbygning som før, men nu er hjulet en tyndvægget ring ($m_c=1{,}2\ \text{kg}$, $r=0{,}30\ \text{m}$, $I_C=m_cr^2$). Den jævne, slanke stang ($m_s=0{,}50\ \text{kg}$, $a=1{,}00\ \text{m}$) hælder $v=30^\circ$ fra lodret og slippes fra hvile.`, r`Find $a_C$, $\alpha_s$, $N$ og $\mu_{min}$ lige efter slip. Ringen har mere inerti end en massiv cylinder, så friktionen bliver større. Sammenlign selv med en massiv cylinder af samme masse.`],
    fig: rcFig('d6o9', { v: 30, body: 'ring', lab: { v: '30°', a: 'a = 1,00 m', r: 'r = 0,30 m' } }),
    calc: function () { return sys(0.5, 1, 30, 1.2, 1); },
    svar: [{ k: 'aC', lbl: r`$a_C$`, u: 'm/s²' }, { k: 'al', lbl: r`$\alpha_s$`, u: 'rad/s²' }, { k: 'N', lbl: r`$N$`, u: 'N' }, { k: 'mu', lbl: r`$\mu_{min}$`, u: '', rel: 0.02 }],
    hint: 'Det eneste, der ændrer sig fra massiv cylinder, er cylinderens ligning om centrum. Hvad sker der med friktionen, når $I_C$ fordobles?',
    los: fuld(1) },
/* ---------------- 10 ---------------- */
  { lvl: 3, eks: true, titel: 'Stang og cylinder: mindste friktionskoefficient (eksamenstvilling)',
    tekst: [r`En jævn, slank stang $PC$ ($m_{rod}=0{,}60\ \text{kg}$, $a=1{,}20\ \text{m}$) er hængslet frit til en cylinder i $C$ ($m_{cyl}=1{,}50\ \text{kg}$, $r=0{,}30\ \text{m}$) på et vandret underlag. Systemet slippes fra hvile med stangen $v=30^\circ$ fra lodret.`, r`Find den mindste statiske friktionskoefficient $\mu_{min}$, så cylinderen ruller uden at glide lige efter slip. Opstil de seks ligninger for de seks ubekendte $a_C,\ \alpha_s,\ C_x,\ C_y,\ f,\ N$.`],
    fig: rcFig('d6o10', { v: 30, body: 'cyl', lab: { v: 'v = 30°', a: 'a = 1,20 m', r: 'r = 0,30 m' } }),
    calc: function () { return sys(0.6, 1.2, 30, 1.5, 0.5); },
    svar: [{ k: 'mu', lbl: r`$\mu_{min}$`, u: '', rel: 0.02 }, { k: 'aC', lbl: r`$a_C$`, u: 'm/s²' }, { k: 'al', lbl: r`$\alpha_s$`, u: 'rad/s²' }, { k: 'N', lbl: r`$N$`, u: 'N' }],
    hint: 'Tænk i to trin: først hvad stangen kræver af hængslet, så hvad cylinderen kræver af gulvet. Friktionen er kun den del af skubbet, der går til at dreje cylinderen.',
    los: fuld(0.5) }
  ]
};
})();
