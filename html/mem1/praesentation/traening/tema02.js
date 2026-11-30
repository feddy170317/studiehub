/* tema02.js · MEM1 tema 02: Tykvæggede trykbeholdere (Lamés ligninger). 10 opgaver (3 let, 4 mellem, 3 svær), nr. 10 er eksamens-tvilling.
   Bog: Hamrock, Fundamentals of Machine Elements, kap. 10 (og kap. 6 til flydekriterier). */
(function () {
'use strict';
var r = String.raw, PI = Math.PI;
/* hjælpere (SI) */
function Kk(ri, ro, p) { return p * ri * ri / (ro * ro - ri * ri); }
function stR(ri, ro, p, x) { return Kk(ri, ro, p) * (1 + ro * ro / (x * x)); }
function srR(ri, ro, p, x) { return Kk(ri, ro, p) * (1 - ro * ro / (x * x)); }
function stmax(ri, ro, p) { return p * (ro * ro + ri * ri) / (ro * ro - ri * ri); }
function vm(a, b, c) { return Math.sqrt(0.5 * ((a - b) * (a - b) + (b - c) * (b - c) + (c - a) * (c - a))); }

/* formler brugt i løsningerne */
Object.assign(FORM, {
  m2_TYND:  [r`\dfrac{d_i}{t_h}>40\ \to\ \text{tyndvægget},\qquad \dfrac{d_i}{t_h}<40\ \to\ \text{tykvægget}`, 'Grænsen mellem tyndt og tykt rør', '(10.1)–(10.2) s. 245'],
  m2_THIN:  [r`\sigma_{\theta,avg}=\dfrac{p_i\,r_i}{t_h}`, 'Tyndvægget: omkredsspænding', '(10.3) s. 245'],
  m2_THINZ: [r`\sigma_z=\dfrac{p_i\,r}{2\,t_h}`, 'Tyndvægget: aksialspænding i en cylinder med lukkede ender', '(10.6) s. 246'],
  m2_LAMER: [r`\sigma_r=\dfrac{p_i r_i^2}{r_o^2-r_i^2}\left(1-\dfrac{r_o^2}{r^2}\right)`, 'Lamé: radialspænding (kun indvendigt tryk)', '(10.23) s. 248'],
  m2_LAMET: [r`\sigma_\theta=\dfrac{p_i r_i^2}{r_o^2-r_i^2}\left(1+\dfrac{r_o^2}{r^2}\right)`, 'Lamé: omkredsspænding (kun indvendigt tryk)', '(10.24) s. 248'],
  m2_LAMER2:[r`\sigma_r=\dfrac{p_ir_i^2-p_or_o^2+(p_o-p_i)\left(\dfrac{r_or_i}{r}\right)^2}{r_o^2-r_i^2}`, 'Lamé: radialspænding med både indvendigt og udvendigt tryk', '(10.20) s. 248'],
  m2_LAMET2:[r`\sigma_\theta=\dfrac{p_ir_i^2-p_or_o^2-\left(\dfrac{r_ir_o}{r}\right)^2(p_o-p_i)}{r_o^2-r_i^2}`, 'Lamé: omkredsspænding med både indvendigt og udvendigt tryk', '(10.22) s. 248'],
  m2_SRMAX: [r`\sigma_{r,max}=-p_i`, 'Største radialspænding: trykket selv (med minus)', '(10.25) s. 249'],
  m2_STMAX: [r`\sigma_{\theta,max}=p_i\,\dfrac{r_o^2+r_i^2}{r_o^2-r_i^2}`, 'Største omkredsspænding, ved indervæggen', '(10.26) s. 249'],
  m2_DELTA: [r`\delta_r=\dfrac{p_i\,r_i}{E}\left(\dfrac{r_o^2+r_i^2}{r_o^2-r_i^2}+\nu\right)`, 'Radial udvidelse af indervæggen (åbne ender)', '(10.28) s. 249'],
  m2_SIGZ:  [r`\sigma_z=\dfrac{p_i\,r_i^2}{r_o^2-r_i^2}`, 'Aksialspænding i tykvægget cylinder med lukkede ender (kraftligevægt på låget)', 'afledt af kraftligevægt, jf. (10.6) s. 246'],
  m2_TRESCA:[r`\sigma_1-\sigma_3=\dfrac{S_y}{n_s},\qquad \tau_{max}=\dfrac{\sigma_1-\sigma_3}{2}`, 'Største forskydningsspænding (MSST/Tresca)', '(6.8) s. 144'],
  m2_VM:    [r`\sigma_e=\tfrac1{\sqrt2}\left[(\sigma_1-\sigma_2)^2+(\sigma_2-\sigma_3)^2+(\sigma_3-\sigma_1)^2\right]^{1/2}=\dfrac{S_y}{n_s}`, 'von Mises-spænding (DET)', '(6.11) s. 145']
});

/* ---------- figurer ---------- */
function ts(a, b) { return a + '<tspan baseline-shift="sub" font-size="11">' + b + '</tspan>'; }
function ring(po, id) {
  var cx = 140, cy = 130, R = 95, rr = 56, a, s = '', c, sn, ang = [45, 90, 135, 225, 270, 315];
  s += '<svg viewBox="0 0 560 260" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">';
  s += '<defs><marker id="' + id + 'p" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#d63a3a"/></marker>' +
       '<marker id="' + id + 'b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#0a7fc2"/></marker>' +
       '<marker id="' + id + 'm" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#5a6b7d"/></marker></defs>';
  s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="#eef6fc" stroke="#14202d" stroke-width="2"/>';
  s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + rr + '" fill="#ffffff" stroke="#14202d" stroke-width="2"/>';
  for (a = 0; a < 6; a++) {
    c = Math.cos(ang[a] * PI / 180); sn = Math.sin(ang[a] * PI / 180);
    s += '<line x1="' + (cx + 24 * c) + '" y1="' + (cy + 24 * sn) + '" x2="' + (cx + (rr - 3) * c) + '" y2="' + (cy + (rr - 3) * sn) + '" stroke="#d63a3a" stroke-width="2" marker-end="url(#' + id + 'p)"/>';
    if (po) s += '<line x1="' + (cx + (R + 30) * c) + '" y1="' + (cy + (R + 30) * sn) + '" x2="' + (cx + (R + 3) * c) + '" y2="' + (cy + (R + 3) * sn) + '" stroke="#d63a3a" stroke-width="2" marker-end="url(#' + id + 'p)"/>';
  }
  s += '<line x1="' + cx + '" y1="' + cy + '" x2="' + (cx - rr + 1) + '" y2="' + cy + '" stroke="#5a6b7d" stroke-width="1.2" marker-end="url(#' + id + 'm)"/>';
  s += '<line x1="' + cx + '" y1="' + cy + '" x2="' + (cx + R - 1) + '" y2="' + cy + '" stroke="#5a6b7d" stroke-width="1.2" marker-end="url(#' + id + 'm)"/>';
  s += '<text x="' + (cx - 34) + '" y="' + (cy - 7) + '" font-size="15" fill="#14202d">' + ts('r', 'i') + '</text>';
  s += '<text x="' + (cx + 66) + '" y="' + (cy - 7) + '" font-size="15" fill="#14202d">' + ts('r', 'o') + '</text>';
  s += '<text x="330" y="204" font-size="14" fill="#d63a3a">' + ts('p', 'i') + ': indvendigt tryk (røde pile i hullet)</text>';
  if (po) s += '<text x="330" y="222" font-size="14" fill="#d63a3a">' + ts('p', 'o') + ': udvendigt tryk (røde pile udenfor)</text>';
  /* element i væggen */
  s += '<text x="330" y="40" font-size="15" fill="#14202d" font-weight="600">Element i væggen</text>';
  s += '<rect x="420" y="100" width="60" height="60" fill="#f6f9fc" stroke="#14202d" stroke-width="2"/>';
  s += '<line x1="334" y1="130" x2="416" y2="130" stroke="#d63a3a" stroke-width="2" marker-end="url(#' + id + 'p)"/>';
  s += '<line x1="484" y1="130" x2="546" y2="130" stroke="#d63a3a" stroke-width="2" marker-end="url(#' + id + 'p)"/>';
  s += '<line x1="450" y1="64" x2="450" y2="96" stroke="#0a7fc2" stroke-width="2" marker-end="url(#' + id + 'b)"/>';
  s += '<line x1="450" y1="196" x2="450" y2="164" stroke="#0a7fc2" stroke-width="2" marker-end="url(#' + id + 'b)"/>';
  s += '<text x="334" y="122" font-size="14" fill="#d63a3a">' + ts('σ', 'r') + ' radialt</text>';
  s += '<text x="462" y="76" font-size="14" fill="#0a7fc2">' + ts('σ', 'θ') + ' rundt</text>';
  s += '<text x="330" y="250" font-size="12" fill="#5a6b7d">Kun r afgør spændingen (aksesymmetri)</text>';
  return s + '</svg>';
}
var FIG_RING = ring(false, 't2a'), FIG_RING_PO = ring(true, 't2b');
function graf(ri, ro, p) {
  var x0 = 80, x1 = 470, yT = 44, yB = 200, i, n = 40, x;
  var vmax = stR(ri, ro, p, ri), vmin = srR(ri, ro, p, ri), k = (yB - yT) / (vmax - vmin);
  function X(rv) { return x0 + (rv - ri) / (ro - ri) * (x1 - x0); }
  function Y(v) { return yT + (vmax - v) * k; }
  function f1(v) { return (v / 1e6).toFixed(1).replace('.', ','); }
  var a = '', b = '';
  for (i = 0; i <= n; i++) { x = ri + (ro - ri) * i / n; a += X(x).toFixed(1) + ',' + Y(stR(ri, ro, p, x)).toFixed(1) + ' '; b += X(x).toFixed(1) + ',' + Y(srR(ri, ro, p, x)).toFixed(1) + ' '; }
  var s = '<svg viewBox="0 0 560 260" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">';
  s += '<line x1="' + x0 + '" y1="' + Y(0).toFixed(1) + '" x2="520" y2="' + Y(0).toFixed(1) + '" stroke="#5a6b7d" stroke-width="1"/>';
  s += '<line x1="' + x0 + '" y1="' + yT + '" x2="' + x0 + '" y2="' + yB + '" stroke="#5a6b7d" stroke-width="1"/>';
  s += '<line x1="' + x1 + '" y1="' + yT + '" x2="' + x1 + '" y2="' + yB + '" stroke="#5a6b7d" stroke-width="1" stroke-dasharray="4 3"/>';
  s += '<polyline points="' + a + '" fill="none" stroke="#0a7fc2" stroke-width="2.5"/><polyline points="' + b + '" fill="none" stroke="#d63a3a" stroke-width="2.5"/>';
  s += '<text x="' + (x0 + 8) + '" y="24" font-size="14" fill="#0a7fc2">' + ts('σ', 'θ') + '(' + ts('r', 'i') + ') = ' + f1(vmax) + ' MPa</text>';
  s += '<text x="' + (x1 + 8) + '" y="' + (Y(stR(ri, ro, p, ro)) + 5).toFixed(1) + '" font-size="13" fill="#0a7fc2">' + f1(stR(ri, ro, p, ro)) + '</text>';
  s += '<text x="' + (x0 + 8) + '" y="' + (Y(vmin) + 14).toFixed(1) + '" font-size="14" fill="#d63a3a">' + ts('σ', 'r') + '(' + ts('r', 'i') + ') = ' + f1(vmin) + ' MPa</text>';
  s += '<text x="' + (x1 + 8) + '" y="' + (Y(0) + 5).toFixed(1) + '" font-size="13" fill="#d63a3a">0</text>';
  s += '<text x="' + (x0 - 12) + '" y="241" font-size="14" fill="#14202d">' + ts('r', 'i') + ' = ' + Math.round(ri * 1000) + ' mm</text>';
  s += '<text x="' + (x1 - 40) + '" y="241" font-size="14" fill="#14202d">' + ts('r', 'o') + ' = ' + Math.round(ro * 1000) + ' mm</text>';
  s += '<text x="215" y="256" font-size="13" fill="#5a6b7d">radius r gennem væggen (blå: omkreds, rød: radial)</text>';
  return s + '</svg>';
}

TEMA[1] = {
  kort: 'Trykbeholder',
  titel: 'Tykvæggede trykbeholdere (Lamés ligninger)',
  under: 'Hvordan spændingen falder gennem væggen i et tykt rør med indvendigt tryk: omkredsspænding, radialspænding og hvor det er værst.',
  formler: [
    [r`\sigma_\theta=\dfrac{p_ir_i^2}{r_o^2-r_i^2}\left(1+\dfrac{r_o^2}{r^2}\right)`, 'Lamé: omkredsspænding (10.24)'],
    [r`\sigma_r=\dfrac{p_ir_i^2}{r_o^2-r_i^2}\left(1-\dfrac{r_o^2}{r^2}\right)`, 'Lamé: radialspænding (10.23)'],
    [r`\sigma_{\theta,max}=p_i\dfrac{r_o^2+r_i^2}{r_o^2-r_i^2},\quad \sigma_{r}(r_i)=-p_i`, 'Maksimum ved indervæggen (10.26), (10.25)'],
    [r`\sigma_{\theta,avg}=\dfrac{p_ir_i}{t_h},\quad \dfrac{d_i}{t_h}>40`, 'Tyndvægget tilnærmelse (10.3) og grænsen (10.1)'],
    [r`\sigma_z=\dfrac{p_ir_i^2}{r_o^2-r_i^2}`, 'Aksialspænding med lukkede ender (kraftligevægt)'],
    [r`\tau_{max}=\dfrac{\sigma_\theta-\sigma_r}{2},\quad \sigma_1-\sigma_3=\dfrac{S_y}{n_s}`, 'Tresca (6.8)'],
    [r`\sigma_e=\sqrt{\tfrac12\left[(\sigma_1-\sigma_2)^2+(\sigma_2-\sigma_3)^2+(\sigma_3-\sigma_1)^2\right]}`, 'von Mises (6.11)'],
    [r`\delta_r=\dfrac{p_ir_i}{E}\left(\dfrac{r_o^2+r_i^2}{r_o^2-r_i^2}+\nu\right)`, 'Udvidelse af indervæggen (10.28)']],
  opg: [

/* ---------------- 1 · tyndt eller tykt ---------------- */
{ lvl: 1, titel: 'Trykluftstank: tyndt eller tykt rør?',
  tekst: [r`En stålcylinder til trykluft har indvendig diameter $d_i=400\ \text{mm}$ og godstykkelse $t_h=5\ \text{mm}$. Trykket indeni er $p_i=1{,}2\ \text{MPa}$ (12 bar). Cylinderen har lukkede ender.`, r`Find forholdet $d_i/t_h$, omkredsspændingen $\sigma_\theta$ og aksialspændingen $\sigma_z$ med tyndvægsformlerne.`],
  calc: function () { var di = 0.4, th = 0.005, p = 1.2e6, ri = di / 2; return { rat: di / th, sth: p * ri / th, sz: p * ri / (2 * th) }; },
  svar: [{ k: 'rat', lbl: r`$d_i/t_h$`, u: '' }, { k: 'sth', lbl: r`$\sigma_\theta$`, u: 'MPa' }, { k: 'sz', lbl: r`$\sigma_z$`, u: 'MPa' }],
  hint: 'Tænk på en oppustet ballon: gummiet strækkes rundt om omkredsen, og væggen er tynd i forhold til ballonens størrelse.',
  los: [
    { h: 'Hverdagsbillede og valg af model', f: 'm2_TYND',
      hv: 'Pust en cykelslange op: gummiet er meget tyndt i forhold til slangens diameter, så alt gummiet strækkes stort set lige meget. Samme tanke bruger vi på et tyndt rør. Bogen sætter grænsen ved forholdet mellem diameter og godstykkelse.',
      s: r`$$\frac{d_i}{t_h}=\frac{400}{5}=«rat»$$`,
      r: 'Brøk: del tælleren med nævneren. Begge mål er i mm, så enhederne går ud mod hinanden.',
      n: 'Tjek: forholdet er langt over 40, så røret er tyndvægget, og de simple formler må bruges.' },
    { h: 'Omkredsspændingen', f: 'm2_THIN',
      hv: r`Skær røret over på langs i tankerne. Trykket virker på den projicerede flade, og to vægsnit holder igen. Når væggen er tynd, er spændingen jævnt fordelt over tykkelsen. $p_i$ er trykket, $r_i$ indvendig radius og $t_h$ godstykkelsen.`,
      s: r`$r_i=d_i/2=200\ \text{mm}=0{,}2\ \text{m}$ og $t_h=0{,}005\ \text{m}$. $$\sigma_\theta=\frac{1{,}2\cdot0{,}2}{0{,}005}=«sth|MPa:3»\ \text{MPa}$$`,
      r: 'Enhedsomregning: trykket kan stå i MPa, mens radius og tykkelse står i meter. Meter går ud mod meter, så spændingen kommer direkte i MPa.',
      n: 'Tjek: 48 MPa er meget lavere end stålets flydespænding (typisk 250 MPa og opefter).' },
    { h: 'Aksialspændingen', f: 'm2_THINZ',
      hv: r`Enderne er låg: trykket på låget giver kraften $p_i\pi r^2$, og kun den tynde ring $2\pi r\,t_h$ kan holde fast i den. Dividerer man, får man halvdelen af omkredsspændingen.`,
      s: r`$$\sigma_z=\frac{p_ir_i}{2t_h}=\frac{«sth|MPa:3»}{2}=«sz|MPa:3»\ \text{MPa}$$`,
      n: 'Omkredsspændingen er dobbelt så stor som aksialspændingen. Derfor revner en pølse langs, ikke på tværs.' }] },

/* ---------------- 2 · det fælles niveau K ---------------- */
{ lvl: 1, titel: 'Lamés fælles niveau K',
  tekst: [r`En tykvægget hydraulikcylinder har $r_i=30\ \text{mm}$ og $r_o=50\ \text{mm}$. Det indvendige tryk er $p_i=20\ \text{MPa}$, og der er intet udvendigt tryk.`, r`Beregn størrelsen $K=\dfrac{p_ir_i^2}{r_o^2-r_i^2}$, som både Lamés $\sigma_\theta$ og $\sigma_r$ har som fælles faktor, og find radialspændingen $\sigma_r$ på indersiden.`],
  fig: FIG_RING,
  calc: function () { var ri = 0.03, ro = 0.05, p = 20e6; return { K: Kk(ri, ro, p), sri: srR(ri, ro, p, ri) }; },
  svar: [{ k: 'K', lbl: r`$K$`, u: 'MPa' }, { k: 'sri', lbl: r`$\sigma_r(r_i)$`, u: 'MPa' }],
  hint: 'Tænk på ringe i ringe, som i et løg: faktoren K er grundniveauet, som afstandsleddet 1 ± r_o²/r² så løfter eller sænker.',
  los: [
    { h: 'Kvadrater først', f: ['m2_LAMER', 'm2_LAMET'],
      hv: r`Begge Lamé-formler står i radierne i anden. Hvis du kvadrerer først og husker, at mm² er enheden, undgår du den klassiske fejl at glemme potensen. Brøken før parentesen er ens i begge formler, og den kalder vi $K$.`,
      s: r`$r_i^2=30^2=900\ \text{mm}^2$, $r_o^2=50^2=2500\ \text{mm}^2$ og $r_o^2-r_i^2=2500-900=1600\ \text{mm}^2$.`,
      r: 'Potens: kvadrér både tal og enhed (mm · mm = mm²).' },
    { h: 'Beregn K', f: 'm2_LAMET',
      hv: r`$K$ er tryk gange et geometrisk forhold uden enhed (mm² delt med mm²). Derfor får $K$ enheden MPa, ligesom trykket.`,
      s: r`$$K=\frac{p_ir_i^2}{r_o^2-r_i^2}=\frac{20\cdot900}{1600}=«K|MPa:4»\ \text{MPa}$$`,
      n: 'Tjek: K er mindre end trykket (20 MPa), fordi 900/1600 er mindre end 1.' },
    { h: 'Radialspænding på indersiden', f: ['m2_LAMER', 'm2_SRMAX'],
      hv: r`Ved indersiden er $r=r_i$, så parentesen bliver $1-r_o^2/r_i^2$. Radialspændingen skal ifølge randbetingelsen være lig med minus trykket, og det bruger vi som kontrol.`,
      s: r`$$\sigma_r(r_i)=K\left(1-\frac{2500}{900}\right)=«K|MPa:4»\cdot(1-2{,}778)=«sri|MPa:3»\ \text{MPa}$$`,
      r: 'Fortegn: 1 minus et tal større end 1 er negativt. Radialspændingen er tryk.',
      n: 'Tjek: resultatet er præcis −p_i = −20 MPa. Det er en gratis kontrol af alle dine kvadrater.' }] },

/* ---------------- 3 · maksimum ---------------- */
{ lvl: 1, titel: 'Hvor sidder maksimum?',
  tekst: [r`Et tykvægget rør har $r_i=25\ \text{mm}$ og $r_o=45\ \text{mm}$ og belastes af $p_i=30\ \text{MPa}$ indvendigt (intet udvendigt tryk).`, r`Find den største omkredsspænding $\sigma_{\theta,max}$ og omkredsspændingen på ydersiden $\sigma_\theta(r_o)$.`],
  fig: FIG_RING,
  calc: function () { var ri = 0.025, ro = 0.045, p = 30e6; return { smax: stmax(ri, ro, p), sout: stR(ri, ro, p, ro), K: Kk(ri, ro, p) }; },
  svar: [{ k: 'smax', lbl: r`$\sigma_{\theta,max}$`, u: 'MPa' }, { k: 'sout', lbl: r`$\sigma_\theta(r_o)$`, u: 'MPa' }],
  hint: 'Tænk på en menneskemængde, der skubber udad. Den inderste række vagter får det hårdeste skub.',
  los: [
    { h: 'Maksimum ligger på indersiden', f: 'm2_STMAX',
      hv: r`I $\sigma_\theta$ står $1+r_o^2/r^2$. Dette led er størst, hvor $r$ er mindst, altså ved $r=r_i$. Derfor bruger vi bogens færdige formel for maksimum i stedet for at sætte $r=r_i$ ind i hele Lamé.`,
      s: r`$r_i^2=625\ \text{mm}^2$ og $r_o^2=2025\ \text{mm}^2$. $$\sigma_{\theta,max}=30\cdot\frac{2025+625}{2025-625}=30\cdot\frac{2650}{1400}=«smax|MPa:4»\ \text{MPa}$$`,
      r: 'Læg først sammen (tæller), træk så fra (nævner), og divider til sidst. Enheden mm² går ud i brøken.',
      n: 'Tjek: maksimum er større end trykket (30 MPa). Det er altid tilfældet.' },
    { h: 'Ydersiden', f: 'm2_LAMET',
      hv: r`På ydersiden er $r=r_o$, så $r_o^2/r^2=1$ og parentesen bliver $1+1=2$. Spændingen er derfor to gange fællesniveauet $K$.`,
      s: r`$$K=\frac{30\cdot625}{1400}=«K|MPa:4»\ \text{MPa}\quad\Rightarrow\quad\sigma_\theta(r_o)=2K=«sout|MPa:4»\ \text{MPa}$$`,
      n: 'Tjek: ydersiden har kun omkring halvdelen af indersiden. Væggen arbejder meget ujævnt.' }] },

/* ---------------- 4 · spændingen midt i væggen ---------------- */
{ lvl: 2, titel: 'Spændingen midt i væggen',
  tekst: [r`Et rør har $r_i=30\ \text{mm}$, $r_o=60\ \text{mm}$ og $p_i=40\ \text{MPa}$ indvendigt (intet udvendigt tryk).`, r`Find $\sigma_\theta$ og $\sigma_r$ i radius $r=45\ \text{mm}$ (midt i væggen). Kurverne viser, hvordan begge spændinger varierer gennem væggen.`],
  fig: function (R) { return graf(R.ri, R.ro, R.p); },
  calc: function () { var ri = 0.03, ro = 0.06, p = 40e6, x = 0.045; return { ri: ri, ro: ro, p: p, K: Kk(ri, ro, p), stm: stR(ri, ro, p, x), srm: srR(ri, ro, p, x), sum: stR(ri, ro, p, x) + srR(ri, ro, p, x) }; },
  svar: [{ k: 'stm', lbl: r`$\sigma_\theta(45)$`, u: 'MPa' }, { k: 'srm', lbl: r`$\sigma_r(45)$`, u: 'MPa' }],
  hint: 'Lamé er en spændingsrampe: radialspændingen stiger fra −p_i til 0, og omkredsspændingen falder, så deres sum er konstant.',
  los: [
    { h: 'Fælles niveau K', f: ['m2_LAMET', 'm2_LAMER'],
      hv: r`Begge formler har samme brøk foran parentesen. Den udregner vi én gang og bruger to gange.`,
      s: r`$r_i^2=900$, $r_o^2=3600$, $r_o^2-r_i^2=2700\ \text{mm}^2$. $$K=\frac{40\cdot900}{2700}=«K|MPa:4»\ \text{MPa}$$` },
    { h: 'Afstandsleddet i radius 45 mm', f: 'm2_LAMET',
      hv: r`Afstandsleddet $r_o^2/r^2$ fortæller, hvor langt vi er fra ydersiden. Midt i væggen er $r$ større end $r_i$, så leddet er mindre end ved indersiden, men større end 1.`,
      s: r`$r^2=45^2=2025\ \text{mm}^2$, så $$\frac{r_o^2}{r^2}=\frac{3600}{2025}=1{,}778$$`,
      r: 'Kvadrér radius først, og divider derefter.' },
    { h: 'Omkredsspænding', f: 'm2_LAMET',
      hv: r`Sæt afstandsleddet ind i parentesen med plus: omkredsspændingen er et træk, der vil flække røret.`,
      s: r`$$\sigma_\theta=K\left(1+1{,}778\right)=«K|MPa:4»\cdot2{,}778=«stm|MPa:4»\ \text{MPa}$$` },
    { h: 'Radialspænding', f: 'm2_LAMER',
      hv: r`Samme afstandsled, men med minus i parentesen. Resultatet bliver negativt, fordi radialspændingen er tryk.`,
      s: r`$$\sigma_r=K\left(1-1{,}778\right)=«K|MPa:4»\cdot(-0{,}778)=«srm|MPa:4»\ \text{MPa}$$`,
      r: 'Fortegn: 1 minus 1,778 er negativt.' },
    { h: 'Tjek med summen', n: r`Tjek: $\sigma_\theta+\sigma_r=«sum|MPa:4»$ MPa, og det er $2K$. Summen er konstant gennem hele væggen. Det giver en hurtig kontrol, hvis du kender den ene spænding.` }] },

/* ---------------- 5 · tyndvæg mod Lamé ---------------- */
{ lvl: 2, titel: 'Hvor galt går det med tyndvægsformlen?',
  tekst: [r`En cylinder har $r_i=60\ \text{mm}$, $r_o=75\ \text{mm}$ (godstykkelse $t_h=15\ \text{mm}$) og belastes af $p_i=25\ \text{MPa}$ indvendigt.`, r`Find (a) omkredsspændingen på indersiden med Lamé, (b) tyndvægsformlen $p_ir_i/t_h$ og (c) hvor mange procent tyndvægsformlen ligger for lavt.`],
  fig: FIG_RING,
  calc: function () { var ri = 0.06, ro = 0.075, p = 25e6, th = 0.015, l = stmax(ri, ro, p), t = p * ri / th; return { stl: l, stt: t, fejl: (l - t) / l, rat: 2 * ri / th }; },
  svar: [{ k: 'stl', lbl: r`Lamé $\sigma_\theta(r_i)$`, u: 'MPa' }, { k: 'stt', lbl: 'Tyndvæg', u: 'MPa' }, { k: 'fejl', lbl: 'Afvigelse', u: '%' }],
  hint: 'En kort, tyk muffe er ikke en ballon. Tjek først, om røret overhovedet er tyndvægget.',
  los: [
    { h: 'Er røret tyndvægget?', f: 'm2_TYND',
      hv: r`Tyndvægsformlen forudsætter, at spændingen er jævn gennem væggen. Det er kun rimeligt, når væggen er meget tynd i forhold til diameteren.`,
      s: r`$d_i=2\cdot60=120\ \text{mm}$, så $$\frac{d_i}{t_h}=\frac{120}{15}=«rat»$$`,
      n: 'Tjek: 8 er langt under 40, så røret er tykvægget. Forvent, at tyndvægsformlen afviger.' },
    { h: 'Lamé på indersiden', f: 'm2_STMAX',
      hv: 'Maksimum af omkredsspændingen ligger på indersiden, og her er den præcise formel den rigtige.',
      s: r`$r_i^2=3600$, $r_o^2=5625$ (mm²). $$\sigma_\theta(r_i)=25\cdot\frac{5625+3600}{5625-3600}=25\cdot\frac{9225}{2025}=«stl|MPa:4»\ \text{MPa}$$` },
    { h: 'Tyndvægsformlen', f: 'm2_THIN',
      hv: r`Her bruger vi indvendig radius $r_i$ og godstykkelsen $t_h$, som bogens formel (10.3) siger.`,
      s: r`$$\sigma_{\theta,avg}=\frac{p_ir_i}{t_h}=\frac{25\cdot60}{15}=«stt|MPa:4»\ \text{MPa}$$` },
    { h: 'Afvigelsen',
      hv: 'Vi vil vide, hvor meget for lavt tyndvægsformlen ligger, målt i forhold til den rigtige værdi (Lamé).',
      s: r`$$\frac{\sigma_{Lam\acute{e}}-\sigma_{tynd}}{\sigma_{Lam\acute{e}}}=\frac{«stl|MPa:4»-«stt|MPa:4»}{«stl|MPa:4»}=«fejl|%:3»\ \%$$`,
      r: 'Procent: brøken ganges med 100.',
      n: 'Tyndvægsformlen undervurderer og er derfor usikker på en tykvægget cylinder.' }] },

/* ---------------- 6 · find yderradius ---------------- */
{ lvl: 2, titel: 'Hvor tyk skal væggen være?',
  tekst: [r`En hydraulikcylinder har indvendig radius $r_i=50\ \text{mm}$ og skal tåle $p_i=40\ \text{MPa}$ indvendigt (intet udvendigt tryk). Omkredsspændingen på indersiden må højst være $\sigma_{all}=100\ \text{MPa}$.`, r`Find den mindste yderradius $r_o$ og den nødvendige godstykkelse $t_h=r_o-r_i$.`],
  fig: FIG_RING,
  calc: function () { var ri = 0.05, p = 40e6, s = 100e6, ro = ri * Math.sqrt((s + p) / (s - p)); return { ro: ro, th: ro - ri, q: (s + p) / (s - p) }; },
  svar: [{ k: 'ro', lbl: r`$r_o$`, u: 'mm' }, { k: 'th', lbl: r`$t_h$`, u: 'mm' }],
  hint: 'Omvendt opgave: først skal formlen for maksimum løses for den ukendte yderradius.',
  los: [
    { h: 'Opstil kravet', f: 'm2_STMAX',
      hv: r`Kritisk sted er indersiden, og dér skal omkredsspændingen netop nå den tilladte værdi. Ukendt er $r_o$.`,
      s: r`$$\sigma_{all}=p_i\,\frac{r_o^2+r_i^2}{r_o^2-r_i^2}\quad\Rightarrow\quad 100=40\,\frac{r_o^2+2500}{r_o^2-2500}$$` },
    { h: r`Isolér $r_o$`,
      s: r`Gang med nævneren: $\sigma_{all}(r_o^2-r_i^2)=p_i(r_o^2+r_i^2)$. Saml $r_o^2$ på venstre side: $$r_o^2(\sigma_{all}-p_i)=r_i^2(\sigma_{all}+p_i)\quad\Rightarrow\quad r_o=r_i\sqrt{\frac{\sigma_{all}+p_i}{\sigma_{all}-p_i}}$$`,
      r: ['Gang over kors: en brøk fjernes ved at gange med nævneren på begge sider.', 'Samle led: led med samme ubekendte flyttes til samme side og sættes uden for parentes.'],
      n: 'Tjek: kravet kan kun opfyldes, hvis σ_all er større end p_i. Ellers står der kvadratrod af et negativt tal, og ingen godstykkelse er nok.' },
    { h: 'Indsæt tal',
      s: r`$$r_o=50\sqrt{\frac{100+40}{100-40}}=50\sqrt{«q»}=«ro|mm:4»\ \text{mm}$$ $$t_h=r_o-r_i=«ro|mm:4»-50=«th|mm:3»\ \text{mm}$$`,
      r: 'Kvadratrod: tag kvadratroden af brøken, og gang med r_i.',
      n: 'Tjek: godstykkelsen er over halvdelen af r_i, så røret er tykvægget, og Lamé er rigtig at bruge.' }] },

/* ---------------- 7 · udvendigt tryk ---------------- */
{ lvl: 2, titel: 'Udvendigt tryk giver aflastning',
  tekst: [r`Et rør har $r_i=30\ \text{mm}$ og $r_o=50\ \text{mm}$ og er neddykket, så der er $p_o=15\ \text{MPa}$ udvendigt. Indvendigt er trykket $p_i=60\ \text{MPa}$.`, r`Find omkredsspændingen $\sigma_\theta$ på indersiden og på ydersiden. Bemærk, at (10.23)-(10.24) ikke gælder, når $p_o\neq0$.`],
  fig: FIG_RING_PO,
  calc: function () {
    var ri = 0.03, ro = 0.05, pi = 60e6, po = 15e6, d = ro * ro - ri * ri;
    function st(x) { return (pi * ri * ri - po * ro * ro - Math.pow(ri * ro / x, 2) * (po - pi)) / d; }
    function sr(x) { return (pi * ri * ri - po * ro * ro + (po - pi) * Math.pow(ro * ri / x, 2)) / d; }
    return { sti: st(ri), sto: st(ro), sri: sr(ri), sro: sr(ro), uden: stmax(ri, ro, pi) };
  },
  svar: [{ k: 'sti', lbl: r`$\sigma_\theta(r_i)$`, u: 'MPa' }, { k: 'sto', lbl: r`$\sigma_\theta(r_o)$`, u: 'MPa' }],
  hint: 'Tryk udefra klemmer røret sammen og virker modsat trykket indefra. Resultatet burde blive lavere end uden ydre tryk.',
  los: [
    { h: 'Brug den fulde Lamé', f: ['m2_LAMET2', 'm2_LAMER2'],
      hv: r`Randbetingelserne er nu $\sigma_r(r_i)=-p_i$ og $\sigma_r(r_o)=-p_o$. (10.22) er den generelle omkredsspænding med begge tryk, og (10.20) er radialspændingen.`,
      s: r`$r_i^2=900$, $r_o^2=2500$, $r_o^2-r_i^2=1600\ \text{mm}^2$. Tryk i MPa: $p_i=60$, $p_o=15$.` },
    { h: 'Indersiden, r = r_i', f: 'm2_LAMET2',
      hv: r`Ved $r=r_i$ bliver $(r_ir_o/r)^2=r_o^2$, så leddet med parentesen forenkles.`,
      s: r`$$\sigma_\theta(r_i)=\frac{60\cdot900-15\cdot2500-2500\,(15-60)}{1600}=\frac{54000-37500+112500}{1600}=«sti|MPa:4»\ \text{MPa}$$`,
      r: 'Fortegn: minus gange (15−60) = minus gange −45 = +112 500.',
      n: r`Til sammenligning med $p_o=0$: $\sigma_\theta(r_i)=«uden|MPa:4»$ MPa. Ydre tryk aflaster altså indersiden.` },
    { h: 'Ydersiden, r = r_o', f: 'm2_LAMET2',
      hv: r`Ved $r=r_o$ bliver $(r_ir_o/r)^2=r_i^2$.`,
      s: r`$$\sigma_\theta(r_o)=\frac{54000-37500-900\,(15-60)}{1600}=\frac{16500+40500}{1600}=«sto|MPa:4»\ \text{MPa}$$`,
      n: r`Tjek: radialspændingen er $\sigma_r(r_i)=«sri|MPa:3»$ MPa og $\sigma_r(r_o)=«sro|MPa:3»$ MPa, altså de to tryk med minus foran.` }] },

/* ---------------- 8 · lukkede ender, Tresca og von Mises ---------------- */
{ lvl: 3, titel: 'Flydning: Tresca og von Mises',
  tekst: [r`En cylinder med lukkede ender har $r_i=35\ \text{mm}$, $r_o=55\ \text{mm}$ og $p_i=45\ \text{MPa}$ indvendigt (intet udvendigt tryk). Materialets flydespænding er $S_y=350\ \text{MPa}$.`, r`Find (a) $\sigma_\theta$ og $\sigma_r$ på indersiden, (b) aksialspændingen $\sigma_z$, (c) den største forskydningsspænding $\tau_{max}$, (d) von Mises-spændingen $\sigma_e$ og (e) sikkerhedsfaktoren mod flydning efter Tresca og von Mises.`],
  fig: FIG_RING,
  calc: function () {
    var ri = 0.035, ro = 0.055, p = 45e6, Sy = 350e6, st = stmax(ri, ro, p), sr = -p, sz = Kk(ri, ro, p), se = vm(st, sz, sr);
    return { sti: st, sri: sr, sz: sz, tau: (st - sr) / 2, se: se, nsT: Sy / (st - sr), nsV: Sy / se };
  },
  svar: [{ k: 'sti', lbl: r`$\sigma_\theta(r_i)$`, u: 'MPa' }, { k: 'sz', lbl: r`$\sigma_z$`, u: 'MPa' }, { k: 'tau', lbl: r`$\tau_{max}$`, u: 'MPa' }, { k: 'se', lbl: r`$\sigma_e$`, u: 'MPa' }, { k: 'nsT', lbl: r`$n_s$ (Tresca)`, u: '' }, { k: 'nsV', lbl: r`$n_s$ (von Mises)`, u: '' }],
  hint: 'Tre hovedspændinger: rundt (træk), langs røret (træk) og gennem væggen (tryk). Den største forskel mellem dem afgør flydningen.',
  los: [
    { h: 'Omkredsspænding og radialspænding på indersiden', f: ['m2_STMAX', 'm2_SRMAX'],
      hv: 'Indersiden er det kritiske sted. Maksimum af omkredsspændingen kommer direkte af (10.26), og radialspændingen er lig minus trykket.',
      s: r`$r_i^2=1225$, $r_o^2=3025$, $r_o^2-r_i^2=1800\ \text{mm}^2$. $$\sigma_\theta=45\cdot\frac{3025+1225}{1800}=«sti|MPa:4»\ \text{MPa},\qquad\sigma_r=-45\ \text{MPa}$$` },
    { h: 'Aksialspænding med lukkede ender', f: 'm2_SIGZ',
      hv: r`Trykket virker på hele låget (areal $\pi r_i^2$). Kraften holdes af ringen mellem $r_i$ og $r_o$ (areal $\pi(r_o^2-r_i^2)$). Så er spændingen kraft divideret med areal.`,
      s: r`$$\sigma_z=\frac{p_i\pi r_i^2}{\pi(r_o^2-r_i^2)}=\frac{45\cdot1225}{1800}=«sz|MPa:4»\ \text{MPa}$$`,
      r: r`$\pi$ forkortes væk i brøken, fordi det står både i tæller og nævner.`,
      n: r`Tjek: $\sigma_z$ er lig $K$ fra de tidligere opgaver, og den er konstant gennem væggen.` },
    { h: 'Hovedspændinger og Tresca', f: 'm2_TRESCA',
      hv: r`Hovedspændingerne ordnes efter størrelse: $\sigma_1=\sigma_\theta$ (størst), $\sigma_2=\sigma_z$, $\sigma_3=\sigma_r$ (mindst, negativ). Tresca ser på forskellen mellem største og mindste.`,
      s: r`$$\tau_{max}=\frac{\sigma_\theta-\sigma_r}{2}=\frac{«sti|MPa:4»+45}{2}=«tau|MPa:4»\ \text{MPa}$$ $$n_s=\frac{S_y}{\sigma_1-\sigma_3}=\frac{350}{«sti|MPa:4»+45}=«nsT:3»$$`,
      r: 'Pas på fortegn: at trække −45 fra betyder at lægge 45 til.' },
    { h: 'von Mises', f: 'm2_VM',
      hv: r`Von Mises tager alle tre spændinger med og er den mere præcise vurdering for duktile materialer. Vi kalder det en ækvivalent spænding $\sigma_e$ og sammenligner den med $S_y$.`,
      s: r`$$\sigma_e=\sqrt{\tfrac12\left[(\sigma_\theta-\sigma_z)^2+(\sigma_z-\sigma_r)^2+(\sigma_r-\sigma_\theta)^2\right]}=«se|MPa:4»\ \text{MPa}$$ $$n_s=\frac{S_y}{\sigma_e}=\frac{350}{«se|MPa:4»}=«nsV:3»$$`,
      n: 'Tjek: von Mises giver en lidt højere sikkerhedsfaktor end Tresca, fordi Tresca er det mest forsigtige kriterium.' }] },

/* ---------------- 9 · omvendt: største tryk og udvidelse ---------------- */
{ lvl: 3, titel: 'Største tryk og udvidelse',
  tekst: [r`En stålcylinder med åbne ender har $r_i=30\ \text{mm}$ og $r_o=50\ \text{mm}$. Stålet har $S_y=400\ \text{MPa}$, $E=210\ \text{GPa}$ og $\nu=0{,}3$. Sikkerhedsfaktoren mod flydning skal være $n_s=2$ efter Tresca.`, r`Find det største indvendige tryk $p_{i,max}$, omkredsspændingen på indersiden ved dette tryk og indervæggens radiale udvidelse $\delta_r$.`],
  fig: FIG_RING,
  calc: function () {
    var ri = 0.03, ro = 0.05, Sy = 400e6, ns = 2, E = 210e9, nu = 0.3, d = ro * ro - ri * ri;
    var p = (Sy / ns) * d / (2 * ro * ro), dr = p * ri / E * ((ro * ro + ri * ri) / d + nu);
    return { pmax: p, sti: stmax(ri, ro, p), dr: dr, diff: Sy / ns };
  },
  svar: [{ k: 'pmax', lbl: r`$p_{i,max}$`, u: 'MPa' }, { k: 'sti', lbl: r`$\sigma_\theta(r_i)$`, u: 'MPa' }, { k: 'dr', lbl: r`$\delta_r$`, u: 'µm' }],
  hint: 'Vend opgaven om: sæt den tilladte spændingsforskel ind i Tresca, og løs for trykket.',
  los: [
    { h: 'Hovedspændinger ved åbne ender', f: ['m2_STMAX', 'm2_SRMAX'],
      hv: r`Med åbne ender er $\sigma_z=0$. Så er den største hovedspænding $\sigma_1=\sigma_\theta$ og den mindste $\sigma_3=\sigma_r=-p_i$ på indersiden.`,
      s: r`$$\sigma_1-\sigma_3=\sigma_\theta-\sigma_r=p_i\frac{r_o^2+r_i^2}{r_o^2-r_i^2}+p_i=p_i\,\frac{2r_o^2}{r_o^2-r_i^2}$$`,
      r: 'Fællesnævner: skriv p_i som p_i·(r_o²−r_i²)/(r_o²−r_i²), og læg tællerne sammen.' },
    { h: 'Tresca giver trykket', f: 'm2_TRESCA',
      hv: r`Tresca kræver $\sigma_1-\sigma_3\le S_y/n_s$. Grænsen nås, når der er lighed.`,
      s: r`$S_y/n_s=400/2=«diff|MPa:3»\ \text{MPa}$. $r_o^2=2500$, $r_o^2-r_i^2=1600\ \text{mm}^2$. $$p_{i,max}=\frac{S_y}{n_s}\cdot\frac{r_o^2-r_i^2}{2r_o^2}=«diff|MPa:3»\cdot\frac{1600}{5000}=«pmax|MPa:3»\ \text{MPa}$$`,
      r: 'Isolér p_i: divider begge sider med faktoren 2r_o²/(r_o²−r_i²), så den vendes på hovedet.' },
    { h: 'Omkredsspænding ved dette tryk', f: 'm2_STMAX',
      hv: 'Samme formel som før, nu med det fundne tryk.',
      s: r`$$\sigma_\theta(r_i)=«pmax|MPa:3»\cdot\frac{2500+900}{1600}=«sti|MPa:4»\ \text{MPa}$$`,
      n: r`Tjek: $\sigma_\theta-\sigma_r=«sti|MPa:4»+«pmax|MPa:3»=200$ MPa, altså netop $S_y/n_s$.` },
    { h: 'Udvidelse af indervæggen', f: 'm2_DELTA',
      hv: r`Udvidelsen følger af Hookes lov i to retninger: omkredstøjningen er $\delta_r/r_i$, og $\nu$ medtager effekten af radialspændingen. (10.28) gælder for åbne ender.`,
      s: r`Enheder i N og m: $p_i=«pmax|Pa:4»$ Pa, $r_i=0{,}03$ m, $E=210\cdot10^9$ Pa. $$\delta_r=\frac{p_ir_i}{E}\left(\frac{3400}{1600}+0{,}3\right)=«dr|µm:3»\ \mu\text{m}$$`,
      r: 'Enhedsomregning: 1 m = 10⁶ µm, så 2,2·10⁻⁵ m er 22 µm.',
      n: 'Tjek: knap en fyrretyvendedel af en millimeter. Lille, men afgørende for tætninger og pasninger.' }] },

/* ---------------- 10 · eksamens-tvilling ---------------- */
{ lvl: 3, eks: true, titel: 'Eksamen: tykvægget hydraulikcylinder',
  tekst: [r`En tykvægget hydraulikcylinder har en indvendig radius $r_i=50\ \text{mm}$ og en udvendig radius $r_o=75\ \text{mm}$. Cylinderen udsættes for et indvendigt tryk $p_i=60\ \text{MPa}$, mens det udvendige overtryk er nul ($p_o=0$).`, r`<b>(b)</b> Beregn omkredsspændingen $\sigma_\theta$ og radialspændingen $\sigma_r$ på den indvendige overflade $r=r_i$.`, r`<b>Til sidst, som i fremlæggelsen:</b> find også $\sigma_\theta$ på ydersiden, tyndvægsestimatet $p_ir_i/t_h$ og dets afvigelse, den største forskydningsspænding $\tau_{max}$, von Mises-spændingen $\sigma_e$ (lukkede ender) og sikkerhedsfaktoren, når $S_y=350\ \text{MPa}$.`],
  fig: FIG_RING,
  calc: function () {
    var ri = 0.05, ro = 0.075, p = 60e6, Sy = 350e6, th = ro - ri, sti = stmax(ri, ro, p), sri = -p, sz = Kk(ri, ro, p), thin = p * ri / th, se = vm(sti, sz, sri);
    return { K: Kk(ri, ro, p), sti: sti, sri: sri, sto: stR(ri, ro, p, ro), thin: thin, fejl: (sti - thin) / sti, tau: (sti - sri) / 2, sz: sz, se: se, ns: Sy / se, q: ro * ro / (ri * ri) };
  },
  svar: [{ k: 'sti', lbl: r`$\sigma_\theta(r_i)$`, u: 'MPa' }, { k: 'sri', lbl: r`$\sigma_r(r_i)$`, u: 'MPa' }, { k: 'sto', lbl: r`$\sigma_\theta(r_o)$`, u: 'MPa' }, { k: 'thin', lbl: 'Tyndvæg', u: 'MPa' }, { k: 'fejl', lbl: 'Afvigelse', u: '%' }, { k: 'tau', lbl: r`$\tau_{max}$`, u: 'MPa' }, { k: 'se', lbl: r`$\sigma_e$`, u: 'MPa' }, { k: 'ns', lbl: r`$n_s$`, u: '' }],
  hint: 'Samme rækkefølge som til eksamen: kvadrater og fælles niveau, afstandsleddet ved indersiden, så plus og minus i parentesen.',
  los: [
    { h: 'Kvadrater og fælles niveau K', f: ['m2_LAMET', 'm2_LAMER'],
      hv: r`Vi har indvendigt tryk og intet udvendigt, så (10.23) og (10.24) gælder. Begge formler har samme brøk foran parentesen. Den udregner vi én gang.`,
      s: r`$r_i^2=50^2=2500\ \text{mm}^2$, $r_o^2=75^2=5625\ \text{mm}^2$, $r_o^2-r_i^2=3125\ \text{mm}^2$. $$K=\frac{p_ir_i^2}{r_o^2-r_i^2}=\frac{60\cdot2500}{3125}=«K|MPa:4»\ \text{MPa}$$`,
      r: 'Potens først: kvadrér radierne, så mm² er enheden. Brøken mm²/mm² har ingen enhed, så K får enheden MPa.' },
    { h: 'Afstandsleddet ved r = r_i',
      hv: r`Randen $r=r_i$ er indersiden. Her er $r_o^2/r^2=r_o^2/r_i^2$, og det er leddet, der adskiller et tykt rør fra et tyndt.`,
      s: r`$$\frac{r_o^2}{r_i^2}=\frac{5625}{2500}=«q»$$` },
    { h: 'Omkredsspænding', f: ['m2_LAMET', 'm2_STMAX'],
      hv: 'I parentesen er der plus, så omkredsspændingen er et træk og samtidig maksimum for hele væggen.',
      s: r`$$\sigma_\theta(r_i)=K\left(1+\frac{r_o^2}{r_i^2}\right)=«K|MPa:4»\cdot(1+«q»)=«sti|MPa:4»\ \text{MPa}$$`,
      n: r`Kontrol med (10.26): $60\cdot\frac{5625+2500}{3125}=«sti|MPa:4»$ MPa. Samme tal.` },
    { h: 'Radialspænding', f: ['m2_LAMER', 'm2_SRMAX'],
      hv: 'I parentesen er der minus, og resultatet er negativt, fordi radialspændingen er tryk.',
      s: r`$$\sigma_r(r_i)=K\left(1-\frac{r_o^2}{r_i^2}\right)=«K|MPa:4»\cdot(1-«q»)=«sri|MPa:4»\ \text{MPa}$$`,
      n: r`Tjek: resultatet er præcis $-p_i=-60$ MPa. Det er randbetingelsen, og det er en gratis kontrol.` },
    { h: 'Ydersiden til sammenligning', f: 'm2_LAMET',
      hv: r`Ved $r=r_o$ er afstandsleddet 1, så parentesen er $1+1=2$.`,
      s: r`$$\sigma_\theta(r_o)=2K=«sto|MPa:4»\ \text{MPa}$$`,
      n: 'Ydersiden bærer kun omkring 62 % af indersiden. Væggen arbejder ujævnt.' },
    { h: 'Tyndvægsestimat til kontrol', f: ['m2_THIN', 'm2_TYND'],
      hv: r`Tyndvægsformlen forudsætter $d_i/t_h>40$. Her er $t_h=75-50=25$ mm, så $d_i/t_h=100/25=4$. Langt fra tyndvægget, så vi forventer en afvigelse.`,
      s: r`$$\sigma_{\theta,avg}=\frac{60\cdot50}{25}=«thin|MPa:4»\ \text{MPa}$$ $$\text{afvigelse}=\frac{«sti|MPa:4»-«thin|MPa:4»}{«sti|MPa:4»}=«fejl|%:3»\ \%$$`,
      n: 'Tyndvægsformlen ligger for lavt, altså på den usikre side.' },
    { h: 'Største forskydningsspænding', f: 'm2_TRESCA',
      hv: r`Hovedspændingerne ved indersiden er $\sigma_\theta$ (træk) og $\sigma_r$ (tryk). Forskydningsspændingen er halvdelen af forskellen mellem største og mindste.`,
      s: r`$$\tau_{max}=\frac{\sigma_\theta-\sigma_r}{2}=\frac{«sti|MPa:4»+60}{2}=«tau|MPa:4»\ \text{MPa}$$`,
      r: 'Minus gange minus: at trække en negativ værdi fra er det samme som at lægge den positive til.' },
    { h: 'von Mises med lukkede ender', f: ['m2_SIGZ', 'm2_VM'],
      hv: r`Med lukkede ender kommer en tredje hovedspænding, aksialspændingen $\sigma_z=K$ (kraftligevægt på låget). Von Mises kræver alle tre.`,
      s: r`$\sigma_z=«sz|MPa:4»$ MPa. $$\sigma_e=\sqrt{\tfrac12\left[(\sigma_\theta-\sigma_z)^2+(\sigma_z-\sigma_r)^2+(\sigma_r-\sigma_\theta)^2\right]}=«se|MPa:4»\ \text{MPa}$$ $$n_s=\frac{S_y}{\sigma_e}=\frac{350}{«se|MPa:4»}=«ns:3»$$`,
      n: 'Tjek: sikkerhedsfaktoren er under 2, så beholderen er ikke overdimensioneret.' }] }

  ]
};
})();
