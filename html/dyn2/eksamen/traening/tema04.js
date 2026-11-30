/* tema04.js · DYN2 tema 04: Wiren brister. 10 opgaver (3 let, 4 mellem, 3 svær), nr. 10 er eksamens-tvilling (A26 opg. 4). */
(function () {
'use strict';
var r = String.raw, PI = Math.PI, g = 9.81, DEG = PI / 180;

/* ---------- formler brugt i løsningerne: [tex, navn, bogreference] ---------- */
Object.assign(FORM, {
  d4_NEWT: [r`\textstyle\sum F_x=m(a_G)_x,\quad \sum F_y=m(a_G)_y,\quad \sum M_G=I_G\,\alpha`, 'Bevægelsesligningerne for generel plan bevægelse', '(17-17) s. 457'],
  d4_FIX:  [r`\textstyle\sum F_t=m\alpha r_G,\quad \sum F_n=m\omega^2 r_G,\quad \sum M_O=I_O\,\alpha`, 'Rotation om fast akse O', '(17-16) s. 443'],
  d4_IG:   [r`I_G=\tfrac1{12}\,mL^2\quad(\text{slank stang})`, 'Inertimoment af slank stang om midten', 'bogens inertimoment-tabel, jf. (17-1) s. 414'],
  d4_STEI: [r`I=I_G+m\,d^2`, 'Parallelakse-sætningen (Steiner)', '(17-4) s. 419'],
  d4_ACC:  [r`\boldsymbol a_A=\boldsymbol a_G+\boldsymbol\alpha\times\boldsymbol r_{A/G}-\omega^2\,\boldsymbol r_{A/G}`, 'Relativ acceleration mellem to punkter på samme stive legeme', '(16-19) s. 382']
});

/* ---------- figurer ---------- */
var STK = '#14202d', FL = '#eef6fc', RED = '#d63a3a', BLU = '#0a7fc2', MAAL = '#5a6b7d';
function defs(id) {
  return '<defs><marker id="' + id + 'm" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="' + MAAL + '"/></marker>' +
    '<marker id="' + id + 'r" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="' + RED + '"/></marker></defs>';
}
function svg(id, body) { return '<svg viewBox="0 0 560 260" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="15">' + defs(id) + body + '</svg>'; }
function T(x, y, s, col, anc, extra) { return '<text x="' + x + '" y="' + y + '" fill="' + (col || STK) + '" text-anchor="' + (anc || 'middle') + '"' + (extra || '') + '>' + s + '</text>'; }
function dimH(id, x1, x2, y, lab) {
  return '<line x1="' + x1 + '" y1="' + y + '" x2="' + x2 + '" y2="' + y + '" stroke="' + MAAL + '" stroke-width="1.2" marker-start="url(#' + id + 'm)" marker-end="url(#' + id + 'm)"/>' + T((x1 + x2) / 2, y - 6, lab, MAAL);
}
/* stang med lodrette wirer. o: s (vandret spænd, m), h (lodret fald, m), fa/fb (afstand fra enden til wiren, brøkdel af stangen),
   cut: 'A'|'B'|'' (brudt wire), nowire: ingen wirer, ls: spænd-label, lL: længde-label, lh: fald-label, ins: [tekst] for indrykning, ang: vinkeltekst */
function rodFig(id, o) {
  var s = o.s, h = o.h || 0, sc = Math.min(380 / s, h > 0 ? 100 / h : 99), x0 = (560 - s * sc) / 2 - (o.lh ? 20 : 0), yA = 80;
  var xA = x0, xB = x0 + s * sc, yB = yA + h * sc, fa = o.fa || 0, fb = o.fb || 0;
  function P(f) { return [xA + (xB - xA) * f, yA + (yB - yA) * f]; }
  var pa = P(fa), pb = P(1 - fb), gm = P(0.5), b = '';
  b += '<line x1="20" y1="24" x2="540" y2="24" stroke="' + STK + '" stroke-width="3"/>';
  for (var i = 30; i < 540; i += 16) b += '<line x1="' + i + '" y1="24" x2="' + (i - 9) + '" y2="14" stroke="' + MAAL + '" stroke-width="1.2"/>';
  if (!o.nowire) {
    [['A', pa], ['B', pb]].forEach(function (w) {
      var cut = o.cut === w[0], p = w[1];
      if (!cut) b += '<line x1="' + p[0] + '" y1="24" x2="' + p[0] + '" y2="' + p[1] + '" stroke="' + STK + '" stroke-width="2"/>';
      else {
        b += '<line x1="' + p[0] + '" y1="24" x2="' + p[0] + '" y2="' + (24 + (p[1] - 24) * 0.35) + '" stroke="' + STK + '" stroke-width="2"/>';
        b += '<line x1="' + p[0] + '" y1="' + (p[1] - (p[1] - 24) * 0.2) + '" x2="' + p[0] + '" y2="' + p[1] + '" stroke="' + STK + '" stroke-width="2" stroke-dasharray="3 4"/>';
        b += T(p[0] + 14, 24 + (p[1] - 24) * 0.55 + 5, '✕', RED, 'middle', ' font-size="22" font-weight="700"');
      }
    });
  }
  b += '<line x1="' + xA + '" y1="' + yA + '" x2="' + xB + '" y2="' + yB + '" stroke="' + STK + '" stroke-width="13" stroke-linecap="round"/>';
  b += '<line x1="' + xA + '" y1="' + yA + '" x2="' + xB + '" y2="' + yB + '" stroke="#bcd9ef" stroke-width="9" stroke-linecap="round"/>';
  b += '<circle cx="' + gm[0] + '" cy="' + gm[1] + '" r="5" fill="' + STK + '"/>' + T(gm[0] + 4, gm[1] - 12, 'G', STK, 'middle', ' font-weight="600"');
  var lab = o.nowire ? [['A', xA - 16, yA + 5], ['B', xB + 16, yB + 5]] : [['A', pa[0] - 14, pa[1] + 26], ['B', pb[0] + 14, pb[1] + 26]];
  lab.forEach(function (l) { b += T(l[1], l[2], l[0], STK, 'middle', ' font-weight="600"'); });
  if (!o.nowire) { b += '<circle cx="' + pa[0] + '" cy="' + pa[1] + '" r="4" fill="' + STK + '"/><circle cx="' + pb[0] + '" cy="' + pb[1] + '" r="4" fill="' + STK + '"/>'; }
  var ymax = Math.max(yA, yB);
  if (o.ls) b += dimH(id, xA, xB, ymax + (o.ins ? 104 : 62), o.ls);
  if (o.lL) { var ang = Math.atan2(yB - yA, xB - xA) / DEG; b += '<g transform="translate(' + gm[0] + ',' + gm[1] + ') rotate(' + ang.toFixed(1) + ')">' + T(0, 34, o.lL, MAAL) + '</g>'; }
  if (o.lh) { var xr = xB + 44; b += '<line x1="' + xr + '" y1="' + yA + '" x2="' + xr + '" y2="' + yB + '" stroke="' + MAAL + '" stroke-width="1.2" marker-start="url(#' + id + 'm)" marker-end="url(#' + id + 'm)"/><line x1="' + xA + '" y1="' + yA + '" x2="' + (xr + 6) + '" y2="' + yA + '" stroke="' + MAAL + '" stroke-width="1" stroke-dasharray="4 4"/>' + T(xr + 8, (yA + yB) / 2 + 5, o.lh, MAAL, 'start'); }
  if (o.ang) b += T(xA + 62, yA + 24, o.ang, BLU, 'start');
  if (o.ins) {
    var yi = ymax + 54, d1 = fa * (xB - xA), d2 = fb * (xB - xA);
    b += dimH(id, xA, pa[0], yi, o.ins).replace('y="' + (yi - 6) + '"', 'y="' + (yi + 16) + '"');
    b += dimH(id, pb[0], xB, yi, o.ins).replace('y="' + (yi - 6) + '"', 'y="' + (yi + 16) + '"');
    void d1; void d2;
  }
  return svg(id, b);
}
var FIG1 = rodFig('d4o1', { s: 1.8, nowire: true, ls: 'L = 1,8 m', fa: 0, fb: 0 });
var FIG2 = svg('d4o2',
  '<rect x="60" y="30" width="440" height="200" rx="8" fill="#f6f9fc" stroke="' + MAAL + '" stroke-dasharray="5 5"/>' + T(280, 52, 'glat vandret bord set ovenfra', MAAL) +
  '<line x1="130" y1="150" x2="430" y2="150" stroke="' + STK + '" stroke-width="13" stroke-linecap="round"/><line x1="130" y1="150" x2="430" y2="150" stroke="#bcd9ef" stroke-width="9" stroke-linecap="round"/>' +
  '<circle cx="280" cy="150" r="5" fill="' + STK + '"/>' + T(280, 136, 'G', STK, 'middle', ' font-weight="600"') + T(114, 155, 'A', STK) + T(446, 155, 'B', STK) +
  '<line x1="430" y1="75" x2="430" y2="140" stroke="' + RED + '" stroke-width="3.5" marker-end="url(#d4o2r)"/>' + T(418, 100, 'F = 15 N', RED, 'end') +
  dimH('d4o2', 130, 430, 205, 'L = 1,2 m'));
var FIG3 = svg('d4o3',
  '<polygon points="130,90 112,122 148,122" fill="' + FL + '" stroke="' + STK + '" stroke-width="2"/><line x1="100" y1="124" x2="160" y2="124" stroke="' + STK + '" stroke-width="3"/>' +
  '<line x1="130" y1="90" x2="440" y2="90" stroke="' + STK + '" stroke-width="13" stroke-linecap="round"/><line x1="130" y1="90" x2="440" y2="90" stroke="#bcd9ef" stroke-width="9" stroke-linecap="round"/>' +
  '<circle cx="130" cy="90" r="5" fill="#fff" stroke="' + STK + '" stroke-width="2"/>' + T(130, 72, 'O', STK, 'middle', ' font-weight="600"') + T(285, 72, 'G', STK, 'middle', ' font-weight="600"') + '<circle cx="285" cy="90" r="5" fill="' + STK + '"/>' +
  '<line x1="285" y1="95" x2="285" y2="165" stroke="' + RED + '" stroke-width="3.5" marker-end="url(#d4o3r)"/>' + T(297, 150, 'mg', RED, 'start') +
  T(130, 248, 'Slippes fra hvile i vandret stilling', MAAL, 'start') + dimH('d4o3', 130, 440, 212, 'L = 2,4 m'));
var FIG4 = rodFig('d4o4', { s: 4 * Math.cos(30 * DEG), h: 2, cut: 'B', lL: 'L = 4 m', ang: '30°', ls: '', nowire: false });
var FIG5 = rodFig('d4o5', { s: 3, ls: 'L = 3 m', cut: 'B' });
var FIG6 = rodFig('d4o6', { s: 4, fa: 0.125, fb: 0.125, ls: 'L = 4 m', cut: 'B', ins: '0,5 m' });
var FIG7 = rodFig('d4o7', { s: 3, h: 4, cut: 'A', lL: 'L = 5 m', ls: '3 m', lh: '4 m' });
var FIG8 = rodFig('d4o8', { s: 7.2, h: 5.4, cut: 'B', lL: 'L = 9 m' });
var FIG9 = rodFig('d4o9', { s: 6 * Math.cos(30 * DEG), h: 3, fa: 0.5 / 6, fb: 0, cut: 'B', lL: 'L = 6 m', ang: '30°' });
var FIG10 = rodFig('d4o10', { s: 15, h: 8, cut: 'B', lL: 'L = 17 m', ls: '15 m' });


/* ---------- fælles regning: stang hvor én wire lige er brudt, den hele sidder d (vandret) fra G ---------- */
function rod(m, L, d) {
  var W = m * g, IG = m * L * L / 12, k = m * d * d / IG, T0 = W / (1 + k), al = T0 * d / IG;
  return { W: W, W4: W / 4, IG: IG, d: d, k: k, T: T0, al: al, aG: al * d, T0: W / 2 };
}
/* kinematik-trin. side: 'venstre' | 'hojre' = hvor den hele wire sidder i forhold til G. punkt: tekst om wirepunktet */
function kin(side, punkt) {
  var v = side === 'venstre';
  return { h: 'Kinematik: hvad ved vi om accelerationerne?', f: 'd4_ACC',
    hv: r`Stangen hang stille, så lige efter bruddet er $\omega=0$, og $\omega^2$-leddet i (16-19) forsvinder. Kraften er dog ændret, så accelerationen er ikke nul. Den hele wire er stram og lodret, så ` + punkt + r` kan <i>ikke</i> accelerere lodret: $a_y=0$ dér. Det er den ekstra ligning, der gør opgaven løsbar.`,
    s: r`Wirepunktet ligger $d$ ` + (v ? 'til venstre' : 'til højre') + r` for $G$, så den vandrette komponent af $\boldsymbol r$ er $` + (v ? '-d' : 'd') + r`$. Lodret-komponenten af $\boldsymbol\alpha\times\boldsymbol r$ er $\alpha_z$ gange den vandrette afstand: $$0=a_{Gy}` + (v ? r`+\alpha_z(-d)\ \Rightarrow\ a_{Gy}=\alpha_z\,d` : r`+\alpha_z\,d\ \Rightarrow\ a_{Gy}=-\alpha_z\,d`) + r`$$ G falder altså, og stangen drejer ` + (v ? 'med uret' : 'mod uret') + r`. I størrelser: $$a_G=\alpha\,d$$`,
    r: r`Kryds-produktet i planen: $\alpha\boldsymbol k\times(x\boldsymbol i+y\boldsymbol j)=\alpha x\,\boldsymbol j-\alpha y\,\boldsymbol i$. Den lodrette komponent afhænger kun af den vandrette afstand $x$.`,
    n: r`Det er den <i>vandrette</i> afstand $d$, der tæller, ikke stangens længde. Hældningen kommer ind via $d=\tfrac L2\cos\beta$.` };
}
function kinetik(side) {
  var v = side === 'venstre';
  return [
  { h: 'Fritlegemediagram og to ligninger', f: 'd4_NEWT',
    hv: r`Stangen er et stift legeme i generel plan bevægelse (G accelererer, og stangen drejer), så (17-17) gælder. Kræfter lige efter bruddet: tyngden $mg$ i $G$ (ned) og wirekraften $T$ (op). Intet virker vandret, så G har ingen vandret acceleration. $T$ har armen $d$ om $G$ og drejer stangen ` + (v ? 'med uret' : 'mod uret') + r`. Tyngden har arm nul om $G$.`,
    s: r`Lodret (ned positiv): $$mg-T=m\,a_G$$ Moment om $G$: $$T\,d=I_G\,\alpha$$ Det er tre ubekendte ($T$, $a_G$, $\alpha$) og tre ligninger sammen med $a_G=\alpha d$ fra kinematikken.`,
    r: 'Tre ligninger med tre ubekendte løses ved indsættelse: skriv de to accelerationer med $T$ og sæt ind i kraftligningen.' },
  { h: r`Eliminér $\alpha$ og $a_G$`,
    s: r`Fra momentligningen: $\alpha=\dfrac{T\,d}{I_G}$. Så er $a_G=\alpha d=\dfrac{T\,d^2}{I_G}$. Ind i kraftligningen: $$mg-T=m\,\frac{T\,d^2}{I_G}\ \Rightarrow\ mg=T\left(1+\frac{m\,d^2}{I_G}\right)\ \Rightarrow\ T=\frac{mg}{1+\dfrac{m\,d^2}{I_G}}$$`,
    r: 'Saml leddene med $T$ (sæt $T$ uden for parentes), og divider med parentesen på begge sider.',
    n: r`Brøken $m d^2/I_G$ siger, hvor let stangen drejer i forhold til, hvor let den falder. Jo større den er, jo mindre skal wiren bære.` }
  ];
}
function tal() { return { h: 'Tal ind og tjek', f: 'd4_IG',
  hv: r`Nu mangler kun tallene i SI-enheder. $I_G$ er inertimomentet af den slanke stang om midten.`,
  s: r`$mg=«W|N:1»\ \text{N}$, $I_G=\tfrac1{12}mL^2=«IG|kg·m²:3»\ \text{kg m}^2$, $d=«d|m:3»\ \text{m}$, så $\dfrac{m\,d^2}{I_G}=«k|:3»$. $$T=\frac{«W|N:1»}{1+«k|:3»}=«T|N:1»\ \text{N}$$ Derefter $\alpha=\dfrac{T\,d}{I_G}=«al|rad/s²:3»\ \text{rad/s}^2$ og $a_G=\alpha d=«aG|m/s²:3»\ \text{m/s}^2$.`,
  r: r`Brug SI-enheder hele vejen (kg, m, N): så kommer $\alpha$ ud i rad/s² og $a_G$ i m/s².`,
  n: r`Tjek: før bruddet bar hver wire halvdelen, $mg/2=«T0|N:1»\ \text{N}$. Wiren slækker, så $T$ skal være <i>mindre</i> end det. Og $a_G$ skal være mindre end $g=9{,}81\ \text{m/s}^2$, fordi wiren stadig bremser faldet.` }; }

TEMA[3] = {
  kort: 'Wiren brister', titel: 'Wiren brister: stang i to wirer, den ene klippes',
  under: 'Lige efter bruddet er ω = 0, men α ≠ 0: kinematik (16-19) og kinetik (17-17) sammen, tre ligninger, tre ubekendte.',
  formler: [
    [r`\textstyle\sum F_y=m(a_G)_y,\quad \sum M_G=I_G\,\alpha`, 'Bevægelsesligningerne (17-17) for stangen'],
    [r`I_G=\tfrac1{12}\,mL^2,\qquad I=I_G+md^2`, 'Slank stang og Steiner'],
    [r`\boldsymbol a_A=\boldsymbol a_G+\boldsymbol\alpha\times\boldsymbol r_{A/G}-\omega^2\boldsymbol r_{A/G}`, 'Relativ acceleration (16-19); lige efter bruddet er ω = 0'],
    [r`a_{Ay}=0\ \Rightarrow\ a_G=\alpha\,d`, 'Wiren holder A i samme højde: kobler fald og drejning'],
    [r`T=\dfrac{mg}{1+\dfrac{m\,d^2}{I_G}},\qquad d=\tfrac L2\cos\beta`, 'Wirekraft lige efter bruddet (wirer i enderne)'],
    [r`\beta=0:\ T=\dfrac{mg}{4}\qquad \beta=90^\circ:\ T=mg`, 'Grænsetilfælde til tjek']],
  opg: [
/* 1 */ { lvl: 1, titel: 'Inertimoment af en stang',
  tekst: [r`En jævn, slank stang har massen $m=6\ \text{kg}$ og længden $L=1{,}8\ \text{m}$.`, r`Find inertimomentet $I_G$ om tyngdepunktet og $I_A$ om enden A.`],
  fig: FIG1,
  calc: function () { var m = 6, L = 1.8, IG = m * L * L / 12; return { IG: IG, IA: IG + m * (L / 2) * (L / 2) }; },
  svar: [{ k: 'IG', lbl: r`$I_G$`, u: 'kg·m²' }, { k: 'IA', lbl: r`$I_A$`, u: 'kg·m²' }],
  hint: 'Tænk på en stor gyngeplanke: den er langt lettere at dreje om midten end om den ene ende. Inertimomentet måler netop, hvor svær den er at få til at dreje.',
  los: [
    { h: r`Inertimoment om midten ($G$)`, f: 'd4_IG',
      hv: r`Inertimomentet $I$ er drejningens svar på massen: jo mere masse langt fra aksen, jo større $I$. For en jævn, slank stang om aksen midt på stangen har bogens tabel en færdig formel. $m$ er massen og $L$ længden.`,
      s: r`$$I_G=\frac1{12}\,m\,L^2=\frac1{12}\cdot6\cdot1{,}8^2=«IG|kg·m²:3»\ \text{kg m}^2$$`,
      r: 'Kvadrér først ($1{,}8^2=3{,}24$), gang derefter med 6, og divider med 12.',
      n: 'Enheden er masse gange længde i anden: kg m².' },
    { h: r`Flyt aksen til enden ($A$)`, f: 'd4_STEI',
      hv: r`Aksen i $A$ er parallel med aksen i $G$, så vi må bruge Steiner. $d$ er afstanden mellem de to akser, her $L/2=0{,}9\ \text{m}$. Massen ligger i gennemsnit længere fra aksen, så $I_A$ skal blive større end $I_G$.`,
      s: r`$$I_A=I_G+m\,d^2=«IG|kg·m²:3»+6\cdot0{,}9^2=«IA|kg·m²:3»\ \text{kg m}^2$$`,
      n: r`Tjek med genvejen $I_A=\tfrac13mL^2=\tfrac13\cdot6\cdot1{,}8^2=«IA|kg·m²:3»$ ✓. Enden er fire gange så svær at dreje om som midten.` }] },
/* 2 */ { lvl: 1, titel: 'Stang på glat bord: et skub i enden',
  tekst: [r`En jævn stang ($m=4\ \text{kg}$, $L=1{,}2\ \text{m}$) ligger på et glat vandret bord (set ovenfra, så tyngden er uden betydning). Den hviler, indtil en kraft $F=15\ \text{N}$ vinkelret på stangen rammer enden B.`, r`Find tyngdepunktets acceleration $a_G$ og vinkelaccelerationen $\alpha$ lige efter skubbet.`],
  fig: FIG2,
  calc: function () { var m = 4, L = 1.2, F = 15, IG = m * L * L / 12; return { aG: F / m, al: F * (L / 2) / IG, IG: IG }; },
  svar: [{ k: 'aG', lbl: r`$a_G$`, u: 'm/s²' }, { k: 'al', lbl: r`$\alpha$`, u: 'rad/s²' }],
  hint: 'Skub en blyant på bordet i den ene ende: den flytter sig <i>og</i> drejer. Kraften giver flytningen, momentet giver drejningen.',
  los: [
    { h: 'Hvad virker der på stangen?', f: 'd4_NEWT',
      hv: r`Stangen både flytter sig og drejer, så vi skal bruge begge dele af (17-17): kraftligningen for tyngdepunktet og momentligningen om $G$. Kraften $F$ er den eneste kraft i planen, og den virker i afstanden $L/2$ fra $G$.`,
      s: r`$$F=m\,a_G\qquad\qquad F\cdot\frac L2=I_G\,\alpha$$` },
    { h: 'Tyngdepunktets acceleration',
      s: r`$$a_G=\frac Fm=\frac{15}{4}=«aG|m/s²:3»\ \text{m/s}^2$$`,
      r: 'Isolér $a_G$: divider begge sider med $m$.' },
    { h: 'Vinkelacceleration', f: 'd4_IG',
      hv: r`Momentet om $G$ er kraft gange arm. Armen er $L/2=0{,}6\ \text{m}$. For at dividere med $I_G$ skal vi først kende det.`,
      s: r`$I_G=\frac1{12}\cdot4\cdot1{,}2^2=«IG|kg·m²:3»\ \text{kg m}^2$. $$\alpha=\frac{F\cdot L/2}{I_G}=\frac{15\cdot0{,}6}{«IG|kg·m²:3»}=«al|rad/s²:3»\ \text{rad/s}^2$$`,
      n: 'Moment i N·m divideret med inertimoment i kg m² giver rad/s². Stangen drejer med uret i figuren.' }] },
/* 3 */ { lvl: 1, titel: 'Stang slippes fra vandret om en fast tap',
  tekst: [r`En jævn stang ($m=5\ \text{kg}$, $L=2{,}4\ \text{m}$) kan dreje om en fast tap O i den ene ende. Den slippes fra hvile i vandret stilling.`, r`Find vinkelaccelerationen $\alpha$, tyngdepunktets acceleration $a_G$ og den lodrette tapkraft $O_y$ lige efter slippet.`],
  fig: FIG3,
  calc: function () { var m = 5, L = 2.4, IO = m * L * L / 3, al = m * g * (L / 2) / IO, aG = al * L / 2; return { IO: IO, al: al, aG: aG, Oy: m * (g - aG) }; },
  svar: [{ k: 'al', lbl: r`$\alpha$`, u: 'rad/s²' }, { k: 'aG', lbl: r`$a_G$`, u: 'm/s²' }, { k: 'Oy', lbl: r`$O_y$`, u: 'N' }],
  hint: 'Som en tømmerstamme, der væltes fra vandret: lige i starten er den ikke i fart (ω = 0), men tyngden drejer den straks. Spørgsmålet er, hvor meget tappen holder op.',
  los: [
    { h: 'Inertimoment om tappen', f: ['d4_IG', 'd4_STEI'],
      hv: r`Stangen drejer om $O$, så vi skal bruge $I_O$. Steiner flytter aksen fra $G$ til enden: $d=L/2$.`,
      s: r`$$I_O=\frac1{12}mL^2+m\left(\frac L2\right)^2=\frac13mL^2=\frac13\cdot5\cdot2{,}4^2=«IO|kg·m²:3»\ \text{kg m}^2$$`,
      r: r`Brøkregning: $\frac1{12}+\frac14=\frac1{12}+\frac3{12}=\frac4{12}=\frac13$.` },
    { h: 'Moment om tappen giver α', f: 'd4_FIX',
      hv: r`Fast akse betyder, at vi kan tage moment om $O$ og undgå den ukendte tapkraft: den har arm nul. Kun tyngden $mg$ i $G$ bidrager, med armen $L/2$.`,
      s: r`$$mg\cdot\frac L2=I_O\,\alpha\ \Rightarrow\ \alpha=\frac{5\cdot9{,}81\cdot1{,}2}{«IO|kg·m²:3»}=«al|rad/s²:3»\ \text{rad/s}^2$$`,
      r: r`Isolér $\alpha$ ved at dividere med $I_O$.` },
    { h: 'Tyngdepunktets acceleration og tapkraften', f: 'd4_FIX',
      hv: r`$G$ kører i en cirkel om $O$ med radius $L/2$. Lige efter slippet er $\omega=0$, så der er ingen normalacceleration, kun tangential: $a_G=\alpha\,L/2$ (lodret ned). Så giver kraftligningen lodret tapkraften.`,
      s: r`$$a_G=\alpha\cdot\frac L2=«aG|m/s²:3»\ \text{m/s}^2$$ Lodret (ned positiv): $$mg-O_y=m\,a_G\ \Rightarrow\ O_y=5\,(9{,}81-«aG|m/s²:3»)=«Oy|N:1»\ \text{N}$$`,
      n: r`Tjek: $O_y=mg/4$ og $a_G=\tfrac34g$ for enhver vandret stang. Tappen bærer kun en fjerdedel af vægten, de resterende tre fjerdedele bruges på at accelerere stangen. Husk det til opgave 5.` }] },
/* 4 */ { lvl: 2, titel: 'Kinematik: A holdes i samme højde',
  tekst: [r`En jævn stang AB ($L=4\ \text{m}$) hænger skråt, $30^\circ$ under vandret, med A øverst til venstre og B nederst til højre. Wiren i B er netop brudt, men wiren i A er hel og lodret. Lige efter bruddet er stangen i ro, og den drejer med $\alpha=2{,}0\ \text{rad/s}^2$ <b>med uret</b>. Der virker ingen vandrette kræfter på stangen.`, r`Find tyngdepunktets acceleration $a_G$ (størrelse, den peger lodret ned) og punktet A's vandrette acceleration $a_{Ax}$ (positiv mod højre).`],
  fig: FIG4,
  calc: function () { var L = 4, b = 30 * DEG, al = 2, d = L / 2 * Math.cos(b), e = L / 2 * Math.sin(b); return { d: d, e: e, aG: al * d, aAx: al * e }; },
  svar: [{ k: 'aG', lbl: r`$a_G$ (ned)`, u: 'm/s²' }, { k: 'aAx', lbl: r`$a_{Ax}$ (mod højre)`, u: 'm/s²' }],
  hint: 'Wiren i A er stram og lodret: A kan svinge til siden, men ikke op eller ned. Hvad siger det om, hvordan G må falde, når stangen drejer?',
  los: [
    { h: r`Vektoren fra $G$ til $A$`,
      hv: r`Kinematikken bruger vektoren $\boldsymbol r_{A/G}$ fra $G$ til $A$. $A$ ligger i stangens øvre ende, altså til venstre og over $G$, på halv stangafstand $L/2=2\ \text{m}$ langs stangen.`,
      s: r`$$d=\frac L2\cos30^\circ=«d|m:3»\ \text{m},\qquad e=\frac L2\sin30^\circ=«e|m:3»\ \text{m}$$ $$\boldsymbol r_{A/G}=-d\,\boldsymbol i+e\,\boldsymbol j$$`,
      r: 'Vandret komponent = hypotenuse gange cos, lodret komponent = hypotenuse gange sin.' },
    { h: 'Relativ acceleration med ω = 0', f: 'd4_ACC',
      hv: r`$A$ og $G$ sidder på samme stive legeme, så (16-19) gælder. Stangen er i ro, så $\omega=0$ og det sidste led er nul. Med uret er negativ rotation, så $\boldsymbol\alpha=-2{,}0\,\boldsymbol k\ \text{rad/s}^2$.`,
      s: r`$$\boldsymbol a_A=\boldsymbol a_G+(-2\boldsymbol k)\times(-d\,\boldsymbol i+e\,\boldsymbol j)=\boldsymbol a_G+(2e)\,\boldsymbol i+(2d)\,\boldsymbol j$$ Med $\boldsymbol a_G=a_{Gx}\boldsymbol i+a_{Gy}\boldsymbol j$ og $a_{Gx}=0$ (ingen vandret kraft).`,
      r: r`Kryds-produkt i planen: $\boldsymbol k\times\boldsymbol i=\boldsymbol j$ og $\boldsymbol k\times\boldsymbol j=-\boldsymbol i$. Derfor $(-2\boldsymbol k)\times(-d\boldsymbol i)=2d\,\boldsymbol j$ og $(-2\boldsymbol k)\times(e\boldsymbol j)=2e\,\boldsymbol i$.` },
    { h: 'Bindingen: A kan ikke bevæge sig lodret',
      hv: r`Wiren er lodret og stram og kan ikke blive længere, så $a_{Ay}=0$.`,
      s: r`$$0=a_{Gy}+2d\ \Rightarrow\ a_{Gy}=-2d=-«aG|m/s²:3»\ \text{m/s}^2$$ Minus betyder nedad: $a_G=«aG|m/s²:3»\ \text{m/s}^2$ ned. Vandret: $$a_{Ax}=a_{Gx}+2e=«aAx|m/s²:3»\ \text{m/s}^2\ \text{(mod højre)}$$`,
      n: 'G falder, og A flyttes vandret: begge dele følger af én drejning, fordi stangen er stiv.' }] },
/* 5 */ { lvl: 2, titel: 'Vandret stang i to wirer: den ene brister',
  tekst: [r`En jævn, slank stang ($m=8\ \text{kg}$, $L=3{,}0\ \text{m}$) hænger vandret i to lodrette wirer i hver ende, A og B. Wiren i B brister.`, r`Find wirekraften $T_A$ lige efter bruddet, vinkelaccelerationen $\alpha$ og tyngdepunktets acceleration $a_G$.`],
  fig: FIG5,
  calc: function () { return rod(8, 3, 3 / 2); },
  svar: [{ k: 'T', lbl: r`$T_A$`, u: 'N' }, { k: 'al', lbl: r`$\alpha$`, u: 'rad/s²' }, { k: 'aG', lbl: r`$a_G$`, u: 'm/s²' }],
  hint: 'Tænk på en tømmerstamme i to reb. Klip det ene: den fjerdedel af vægten, du måske kender fra opgave 3, ligger lige om hjørnet.',
  los: [
    { h: 'Før bruddet: hvad bar hver wire?',
      hv: 'Stangen hænger i ro og er symmetrisk, så hver wire bærer halvdelen af vægten. Det er et godt tjekpunkt til sidst.',
      s: r`$$\frac{mg}{2}=\frac{8\cdot9{,}81}{2}=«T0|N:1»\ \text{N}$$` },
    kin('venstre', 'wirepunktet A'),
    kinetik('venstre')[0], kinetik('venstre')[1],
    { h: r`Tal ind: $d=L/2$ og $I_G$`, f: 'd4_IG',
      hv: r`Wirerne sidder i enderne af den vandrette stang, så den vandrette arm er $d=L/2=1{,}5\ \text{m}$.`,
      s: r`$$I_G=\frac1{12}\cdot8\cdot3^2=«IG|kg·m²:3»\ \text{kg m}^2,\qquad \frac{m\,d^2}{I_G}=\frac{8\cdot1{,}5^2}{«IG|kg·m²:3»}=«k|:3»$$` },
    { h: 'Resultater og tjek',
      s: r`$$T_A=\frac{mg}{1+«k|:3»}=«T|N:1»\ \text{N},\quad \alpha=\frac{T_A\,d}{I_G}=«al|rad/s²:3»\ \text{rad/s}^2,\quad a_G=\alpha d=«aG|m/s²:3»\ \text{m/s}^2$$`,
      n: r`Wiren falder fra «T0|N:1» N til «T|N:1» N: præcis $mg/4$ for en vandret stang, helt uafhængigt af $L$ og $m$. Og $a_G=\tfrac34g$, som i opgave 3.` }] },
/* 6 */ { lvl: 2, titel: 'Wirerne sidder indenfor enderne',
  tekst: [r`En jævn, slank stang ($m=12\ \text{kg}$, $L=4{,}0\ \text{m}$) hænger vandret i to lodrette wirer. Wirerne sidder $0{,}5\ \text{m}$ inde fra hver ende. Wiren i B brister.`, r`Find $T_A$ lige efter bruddet, $\alpha$ og $a_G$.`],
  fig: FIG6,
  calc: function () { return rod(12, 4, 4 / 2 - 0.5); },
  svar: [{ k: 'T', lbl: r`$T_A$`, u: 'N' }, { k: 'al', lbl: r`$\alpha$`, u: 'rad/s²' }, { k: 'aG', lbl: r`$a_G$`, u: 'm/s²' }],
  hint: 'Rykker du wiren tættere på midten, bliver armen om G kortere. Bliver stangen så lettere eller sværere at få til at dreje om G?',
  los: [
    { h: 'Armen er ikke længere L/2',
      hv: r`Resultatet $T=mg/(1+md^2/I_G)$ (udledes i de næste trin) gælder for enhver vandret arm $d$ fra $G$ til den hele wire. Nu er wiren ikke i enden, men $0{,}5\ \text{m}$ inde, så armen er $d=L/2-0{,}5$.`,
      s: r`$$d=\frac{4{,}0}{2}-0{,}5=«d|m:3»\ \text{m}$$` },
    kin('venstre', 'wirepunktet A'),
    kinetik('venstre')[0], kinetik('venstre')[1], tal(),
    { h: 'Sammenlign med opgave 5',
      n: r`Armen er kortere, så $m d^2/I_G=«k|:3»$ er mindre end 3, og $T$ bliver <i>større</i> end $mg/4$ (men stadig under $mg/2$). Med kort arm er det sværere at få stangen til at dreje, så den falder ikke så let, og wiren må bære mere.` }] },
/* 7 */ { lvl: 2, titel: 'Skrå stang: den nederste wire holder',
  tekst: [r`En jævn, slank stang ($m=20\ \text{kg}$, $L=5{,}0\ \text{m}$) hænger skråt i to lodrette wirer i enderne. De to wirer sidder $3{,}0\ \text{m}$ fra hinanden, så B hænger lavere end A. Denne gang brister wiren i den <b>øverste</b> ende A, og wiren i den nederste ende B holder.`, r`Find wirekraften $T_B$ lige efter bruddet og $\alpha$.`],
  fig: FIG7,
  calc: function () { var R = rod(20, 5, 3 / 2); R.bet = Math.acos(3 / 5) / DEG; return R; },
  svar: [{ k: 'T', lbl: r`$T_B$`, u: 'N' }, { k: 'al', lbl: r`$\alpha$`, u: 'rad/s²' }],
  hint: 'Spejl tanken fra eksamensopgaven: kun det ene hjørne er skiftet. Hvad bestemmer wirekraften, den lodrette højde eller den vandrette afstand?',
  los: [
    { h: 'Geometri: den vandrette afstand fra G til wiren',
      hv: r`Det er den vandrette afstand, der bestemmer momentarmen om $G$. Wirerne sidder $3{,}0\ \text{m}$ fra hinanden vandret, og $G$ ligger midt imellem.`,
      s: r`$$d=\frac{3{,}0}{2}=«d|m:3»\ \text{m},\qquad \cos\beta=\frac{3}{5}\ \Rightarrow\ \beta=«bet|°:1»^\circ$$`,
      n: r`Lodret forskel mellem A og B er $\sqrt{5^2-3^2}=4\ \text{m}$. Den indgår ikke i $T$.` },
    kin('hojre', 'wirepunktet B'),
    kinetik('hojre')[0], kinetik('hojre')[1],
    { h: 'Tal ind', f: 'd4_IG',
      hv: r`Nu kendes alt i SI-enheder, og $I_G$ er den slanke stangs inertimoment om midten.`,
      s: r`$mg=«W|N:1»\ \text{N}$, $I_G=\frac1{12}\cdot20\cdot5^2=«IG|kg·m²:3»\ \text{kg m}^2$, $\dfrac{m\,d^2}{I_G}=\dfrac{20\cdot1{,}5^2}{«IG|kg·m²:3»}=«k|:3»$. $$T_B=\frac{«W|N:1»}{1+«k|:3»}=«T|N:1»\ \text{N},\qquad \alpha=\frac{T_B\,d}{I_G}=«al|rad/s²:3»\ \text{rad/s}^2$$`,
      n: r`Formlen er symmetrisk i, hvilken ende der er hel; kun drejeretningen skifter. Tjek: $3\cos^2\beta=3\cdot0{,}36=1{,}08=«k|:3»$ ✓ og $T$ er under $mg/2=«T0|N:1»\ \text{N}$.` }] },
/* 8 */ { lvl: 3, titel: 'Omvendt: hvilken hældning gav den målte wirekraft?',
  tekst: [r`En jævn, slank stang ($m=30\ \text{kg}$, $L=9{,}0\ \text{m}$) hænger skråt i to lodrette wirer i enderne. Wiren i B (den nederste) brister. En kraftmåler i wiren i A viser straks efter $T_A=100\ \text{N}$.`, r`Find stangens vinkel $\beta$ til vandret og den vandrette afstand $s$ mellem wirerne.`],
  fig: FIG8,
  calc: function () { var m = 30, L = 9, Tm = 100, c2 = (m * g / Tm - 1) / 3, c = Math.sqrt(c2); return { c2: c2, c: c, beta: Math.acos(c) / DEG, s: L * c, W: m * g, W4: m * g / 4 }; },
  svar: [{ k: 'beta', lbl: r`$\beta$`, u: '°' }, { k: 's', lbl: r`$s$`, u: 'm' }],
  hint: 'Eksamensformlen kan vendes om: kender du T, kan du løse for vinklen. Prøv først at skrive T som en funktion af cos β.',
  los: [
    { h: 'Formlen for wirekraften udtrykt med vinklen', f: ['d4_NEWT', 'd4_ACC'],
      hv: r`Opgaven er opgave 5 til 7 omvendt, så vi starter med den samme løsning: kinematik $a_G=\alpha d$ (fra (16-19) med $\omega=0$ og $a_{Ay}=0$), kinetik $mg-T=ma_G$ og $Td=I_G\alpha$ (fra (17-17)). Det giver $T=mg/(1+md^2/I_G)$ med $d=\tfrac L2\cos\beta$ og $I_G=\tfrac1{12}mL^2$.`,
      s: r`$$\frac{m\,d^2}{I_G}=\frac{m\,\frac{L^2}{4}\cos^2\beta}{\frac1{12}mL^2}=3\cos^2\beta\ \Rightarrow\ T=\frac{mg}{1+3\cos^2\beta}$$`,
      r: 'Massen og længden forkortes ud: $m/m=1$ og $L^2/L^2=1$. Det er derfor, $T$ kun afhænger af hældningen.' },
    { h: r`Isolér $\cos\beta$`,
      hv: r`Vi kender $T$ og $mg$ og søger $\beta$. Gang med nævneren, divider, træk 1 fra og divider med 3.`,
      s: r`$$T\,(1+3\cos^2\beta)=mg\ \Rightarrow\ \cos^2\beta=\frac13\left(\frac{mg}{T}-1\right)=\frac13\left(\frac{«W|N:1»}{100}-1\right)=«c2|:4»$$ $$\cos\beta=\sqrt{«c2|:4»}=«c|:4»\ \Rightarrow\ \beta=\cos^{-1}(«c|:4»)=«beta|°:3»^\circ$$`,
      r: 'Kvadratrod på begge sider (kun den positive rod, da vinklen er mellem 0° og 90°), derefter den omvendte cosinus (cos⁻¹) på lommeregneren i grader.' },
    { h: 'Den vandrette afstand mellem wirerne',
      s: r`$$s=L\cos\beta=9{,}0\cdot«c|:4»=«s|m:3»\ \text{m}$$`,
      n: r`Tjek: $T=100\ \text{N}$ ligger mellem grænserne $mg/4=«W4|N:1»\ \text{N}$ (vandret stang) og $mg=«W|N:1»\ \text{N}$ (lodret stang), så vinklen skal ligge mellem 0° og 90° ✓.` }] },
/* 9 */ { lvl: 3, titel: 'Wiren sidder indenfor enden på en skrå stang',
  tekst: [r`En jævn, slank stang ($m=40\ \text{kg}$, $L=6{,}0\ \text{m}$) hænger i hvile, $30^\circ$ under vandret, med A øverst til venstre. Wiren i A er lodret og sidder $0{,}5\ \text{m}$ <b>inde</b> fra stangens øverste ende (målt langs stangen). Den anden wire, der sidder i den nederste ende B, brister.`, r`Find $T_A$ lige efter bruddet, $\alpha$ og $a_G$.`],
  fig: FIG9,
  calc: function () { var L = 6, b = 30 * DEG, s = L / 2 - 0.5, d = s * Math.cos(b), R = rod(40, L, d); R.s = s; return R; },
  svar: [{ k: 'T', lbl: r`$T_A$`, u: 'N' }, { k: 'al', lbl: r`$\alpha$`, u: 'rad/s²' }, { k: 'aG', lbl: r`$a_G$`, u: 'm/s²' }],
  hint: 'To ting ændres i forhold til eksamensopgaven: wiren sidder ikke i enden, og vinklen er givet. Hvilken afstand skal du bruge, den langs stangen eller den vandrette?',
  los: [
    { h: 'Geometri: vandret arm fra G til wiren',
      hv: r`Wirepunktet ligger $L/2-0{,}5=2{,}5\ \text{m}$ fra $G$ <i>langs</i> stangen. Momentarmen for en lodret kraft er den <i>vandrette</i> komponent af den afstand.`,
      s: r`$$d=\left(\frac L2-0{,}5\right)\cos30^\circ=«s|m:3»\cdot\cos30^\circ=«d|m:3»\ \text{m}$$`,
      r: 'Vandret komponent = afstand langs stangen gange cos (vinklen til vandret).' },
    kin('venstre', 'wirepunktet A'),
    kinetik('venstre')[0], kinetik('venstre')[1], tal(),
    { h: 'Hvad ændrer den indrykkede wire?',
      n: r`$T$ afhænger kun af den vandrette arm $d$. Wirens lodrette placering går ind i $a_{Ax}$, men ikke i $T$, $\alpha$ eller $a_G$. Tjek: $T$ er under $mg/2=«T0|N:1»\ \text{N}$ ✓.` }] },
/* 10 */ { lvl: 3, eks: true, titel: 'Eksamen: stangen i to wirer, B brister (nye tal)',
  tekst: [r`En jævn, slank stang på $65\ \text{kg}$ og $17\ \text{m}$ hænger i to lodrette wirer, der sidder $15\ \text{m}$ fra hinanden. Wiren i B brister pludselig.`, r`Find kraften i wiren i A lige efter bruddet (og vinkelaccelerationen $\alpha$).`],
  fig: FIG10,
  calc: function () { var m = 65, L = 17, s = 15, R = rod(m, L, s / 2); R.h = Math.sqrt(L * L - s * s); R.bet = Math.acos(s / L) / DEG; return R; },
  svar: [{ k: 'T', lbl: r`$T_A$`, u: 'N' }, { k: 'al', lbl: r`$\alpha$`, u: 'rad/s²' }],
  hint: 'Tegn fritlegemet, find den vandrette arm, og husk at wiren i A holder A i samme højde. Er resultatet under mg/2 (og over mg/4)?',
  los: [
    { h: 'Geometri',
      hv: r`Stangen er $17\ \text{m}$, og wirerne er $15\ \text{m}$ fra hinanden vandret. Pythagoras giver højdeforskellen, og G ligger midt på stangen, altså $7{,}5\ \text{m}$ vandret fra A.`,
      s: r`$$h=\sqrt{L^2-s^2}=\sqrt{17^2-15^2}=«h|m:3»\ \text{m},\qquad \cos\beta=\frac{15}{17}\ \Rightarrow\ \beta=«bet|°:2»^\circ$$ $$d=\frac s2=«d|m:3»\ \text{m}$$`,
      r: 'Pythagoras: kateten er kvadratroden af hypotenusen i anden minus den anden katete i anden.' },
    { h: 'Plan',
      s: r`1) Kinematik: $\omega=0$ og $a_{Ay}=0$ giver $a_G=\alpha d$. 2) Kinetik: $\sum F_y=ma_G$ og $\sum M_G=I_G\alpha$. 3) Tre ligninger, tre ubekendte ($T_A$, $a_G$, $\alpha$).` },
    kin('venstre', 'wirepunktet A'),
    kinetik('venstre')[0], kinetik('venstre')[1], tal(),
    { h: 'Grænsetilfælde som tjek',
      n: r`Vandret stang giver $mg/4=«W4|N:1»\ \text{N}$ og lodret stang $mg=«W|N:1»\ \text{N}$. Vores $T_A=«T|N:1»\ \text{N}$ ligger imellem, og under $mg/2=«T0|N:1»\ \text{N}$ (wiren slækkes) ✓.` }] }
  ]
};
})();
