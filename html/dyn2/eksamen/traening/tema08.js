/* tema08.js · DYN2 tema 8: Stang med fjeder og dæmper. 10 opgaver (3 let, 4 mellem, 3 svær), nr. 10 er eksamens-tvilling. */
(function () {
'use strict';
var r = String.raw, PI = Math.PI;

/* formler brugt i løsningerne: [tex, navn, bogreference] */
Object.assign(FORM, {
  d8_NEWT:  [r`\textstyle\sum M_B=I_B\,\ddot\theta`, 'Momentligningen for rotation om en fast akse', '(17-16) s. 443'],
  d8_STEI:  [r`I_B=I_G+m\,d^2`, 'Parallelakse-sætningen (Steiner)', '(17-4) s. 419'],
  d8_IROD:  [r`I_G=\tfrac1{12}\,m\,L^2`, 'Inertimoment for en slank stang om tyngdepunktet', 'tabel bag i bogen (slank stang, 1/12)'],
  d8_HOOKE: [r`F_s=k\,s`, 'Fjederkraft = stivhed gange udstrækning', 'fjederkraften, afsnit 14.3 s. 197'],
  d8_DAMP:  [r`F_d=c\,\dot x`, 'Dæmperkraft = dæmpning gange hastighed', '(22-26) s. 661'],
  d8_ODE:   [r`m\ddot x+c\dot x+k x=0`, 'Svingningsligning med viskos dæmpning', '(22-27) s. 661'],
  d8_ROD:   [r`\lambda_{1,2}=-\dfrac{c}{2m}\pm\sqrt{\left(\dfrac{c}{2m}\right)^2-\dfrac km}`, 'Rødder i den karakteristiske ligning', '(22-28) s. 662'],
  d8_WN:    [r`\omega_n=\sqrt{\dfrac km}`, 'Udæmpet egenfrekvens', '(22-2) s. 638'],
  d8_CC:    [r`c_c=2m\sqrt{\dfrac km}=2m\,\omega_n`, 'Kritisk dæmpning', '(22-29) s. 662'],
  d8_ZETA:  [r`\zeta=\dfrac{c}{c_c}`, 'Dæmpningsforhold (definition ved kritisk dæmpning)', 'definition ved (22-29) s. 662'],
  d8_WD:    [r`\omega_d=\sqrt{\dfrac km-\left(\dfrac c{2m}\right)^2}=\omega_n\sqrt{1-\zeta^2}`, 'Dæmpet egenfrekvens', '(22-33) s. 663'],
  d8_TD:    [r`\tau_d=\dfrac{2\pi}{\omega_d}`, 'Dæmpet periode', '(22-34) s. 663'],
  d8_SOL:   [r`x=D\left[e^{-(c/2m)t}\sin(\omega_d t+\phi)\right]`, 'Underdæmpet svingning: aftagende sinus', '(22-32) s. 663']
});

/* ---------- figurer ---------- */
function stang(p) {
  var x0 = 50, s = 460 / p.L, y = 100, h = 14, g = 205, i, o;
  function X(m) { return (x0 + m * s).toFixed(1); }
  o = '<svg viewBox="0 0 560 260" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="15">' +
    '<defs><marker id="' + p.id + 'pil" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#5a6b7d"/></marker></defs>';
  o += '<line x1="20" y1="' + g + '" x2="540" y2="' + g + '" stroke="#14202d" stroke-width="2"/>';
  for (i = 0; i < 26; i++) o += '<line x1="' + (24 + i * 20) + '" y1="' + g + '" x2="' + (14 + i * 20) + '" y2="' + (g + 7) + '" stroke="#5a6b7d"/>';
  if (p.B != null) o += '<polygon points="' + X(p.B) + ',' + (y + h) + ' ' + (+X(p.B) - 16) + ',' + g + ' ' + (+X(p.B) + 16) + ',' + g + '" fill="#f6f9fc" stroke="#14202d" stroke-width="2"/>';
  o += '<rect x="' + X(0) + '" y="' + y + '" width="' + (p.L * s).toFixed(1) + '" height="' + h + '" fill="#eef6fc" stroke="#14202d" stroke-width="2"/>';
  if (p.B != null) o += '<circle cx="' + X(p.B) + '" cy="' + (y + h / 2) + '" r="5" fill="#fff" stroke="#14202d" stroke-width="2"/>';
  if (p.spr != null) { var xs = +X(p.spr); o += '<path d="M' + xs + ' ' + (y + h) + ' v10 l9 8 l-18 16 l18 16 l-18 16 l18 16 l-9 8 v1" fill="none" stroke="#14202d" stroke-width="2"/>'; }
  if (p.dmp != null) { var xd = +X(p.dmp); o += '<line x1="' + xd + '" y1="' + (y + h) + '" x2="' + xd + '" y2="175" stroke="#14202d" stroke-width="2"/><line x1="' + (xd - 7) + '" y1="175" x2="' + (xd + 7) + '" y2="175" stroke="#14202d" stroke-width="2"/>' +
    '<path d="M' + (xd - 10) + ' 150 v40 h20 v-40" fill="#f6f9fc" stroke="#14202d" stroke-width="2"/><line x1="' + xd + '" y1="190" x2="' + xd + '" y2="' + g + '" stroke="#14202d" stroke-width="2"/>'; }
  if (p.mass) o += '<rect x="' + (+X(p.L) - 26) + '" y="' + (y - 26) + '" width="26" height="26" fill="#d9e6f2" stroke="#14202d" stroke-width="2"/><text x="' + (+X(p.L) - 13) + '" y="' + (y - 32) + '" text-anchor="middle" fill="#14202d">' + p.mass + '</text>';
  (p.pts || []).forEach(function (q) { o += '<text x="' + X(q[0]) + '" y="' + (y - 8) + '" text-anchor="middle" font-weight="700" fill="#14202d">' + q[1] + '</text>'; });
  if (p.G != null) o += '<circle cx="' + X(p.G) + '" cy="' + (y + h / 2) + '" r="3.5" fill="#14202d"/><text x="' + X(p.G) + '" y="' + (y - 26) + '" text-anchor="middle" fill="#14202d">G</text>';
  (p.lab || []).forEach(function (q) { o += '<text x="' + X(q[0]) + '" y="226" text-anchor="middle" fill="#14202d">' + q[1] + '</text>'; });
  (p.dims || []).forEach(function (q) {
    o += '<line x1="' + X(q[0]) + '" y1="232" x2="' + X(q[0]) + '" y2="246" stroke="#5a6b7d"/><line x1="' + X(q[1]) + '" y1="232" x2="' + X(q[1]) + '" y2="246" stroke="#5a6b7d"/>' +
      '<line x1="' + X(q[0]) + '" y1="240" x2="' + X(q[1]) + '" y2="240" stroke="#5a6b7d" marker-start="url(#' + p.id + 'pil)" marker-end="url(#' + p.id + 'pil)"/>' +
      '<text x="' + ((+X(q[0]) + +X(q[1])) / 2).toFixed(1) + '" y="258" text-anchor="middle" fill="#5a6b7d">' + q[2] + '</text>';
  });
  return o + '</svg>';
}

var FIG_MSD = '<svg viewBox="0 0 560 260" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="15">' +
  '<line x1="40" y1="190" x2="530" y2="190" stroke="#14202d" stroke-width="2"/>' +
  '<line x1="60" y1="60" x2="60" y2="190" stroke="#14202d" stroke-width="3"/>' +
  '<path d="M60 95 h40 l8 -14 l16 28 l16 -28 l16 28 l16 -28 l8 14 h70" fill="none" stroke="#14202d" stroke-width="2"/>' +
  '<line x1="60" y1="150" x2="250" y2="150" stroke="#14202d" stroke-width="2"/><path d="M200 138 h-60 v24 h60" fill="#f6f9fc" stroke="#14202d" stroke-width="2"/><line x1="200" y1="150" x2="250" y2="150" stroke="#14202d" stroke-width="2"/><line x1="200" y1="132" x2="200" y2="168" stroke="#14202d" stroke-width="2"/>' +
  '<rect x="250" y="70" width="110" height="120" fill="#d9e6f2" stroke="#14202d" stroke-width="2"/><text x="305" y="136" text-anchor="middle" fill="#14202d">m = 2 kg</text>' +
  '<text x="130" y="68" text-anchor="middle" fill="#14202d">k = 800 N/m</text><text x="170" y="184" text-anchor="middle" fill="#14202d" dy="-0">c = 20 N·s/m</text>' +
  '<line x1="380" y1="130" x2="470" y2="130" stroke="#0a7fc2" stroke-width="2.5" marker-end="url(#d8o1pil)"/><text x="425" y="120" text-anchor="middle" fill="#0a7fc2">x</text>' +
  '<defs><marker id="d8o1pil" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#0a7fc2"/></marker></defs></svg>';

var FIG_2 = stang({ id: 'd8o2', L: 0.8, B: 0.2, G: 0.4, pts: [[0, 'A'], [0.2, 'B'], [0.8, 'D']], dims: [[0, 0.2, '0,2 m'], [0.2, 0.4, '0,2 m'], [0.4, 0.8, '0,4 m']] });
var FIG_4 = stang({ id: 'd8o4', L: 0.8, B: 0.25, spr: 0, dmp: 0.65, pts: [[0, 'A'], [0.25, 'B'], [0.65, 'C']], lab: [[0, 'k = 2000 N/m'], [0.65, 'c = 100 N·s/m']], dims: [[0, 0.25, '0,25 m'], [0.25, 0.65, '0,40 m']] });
var FIG_5 = stang({ id: 'd8o5', L: 0.9, B: 0.15, G: 0.45, spr: 0, dmp: 0.4, pts: [[0, 'A'], [0.15, 'B'], [0.4, 'C'], [0.9, 'D']], lab: [[0, 'k = 4000 N/m'], [0.4, 'c = 160 N·s/m']], dims: [[0, 0.15, '0,15 m'], [0.15, 0.4, '0,25 m'], [0.4, 0.9, '0,50 m']] });
var FIG_7 = stang({ id: 'd8o7', L: 0.8, B: 0.2, G: 0.4, spr: 0, dmp: 0.4, pts: [[0, 'A'], [0.2, 'B'], [0.4, 'C'], [0.8, 'D']], lab: [[0, 'k = 2400 N/m'], [0.4, 'c = 160 N·s/m']], dims: [[0, 0.2, '0,2 m'], [0.2, 0.4, '0,2 m'], [0.4, 0.8, '0,4 m']] });
var FIG_8 = stang({ id: 'd8o8', L: 0.8, B: 0.2, G: 0.4, spr: 0, dmp: 0.8, pts: [[0, 'A'], [0.2, 'B'], [0.8, 'D']], lab: [[0, 'k = 8000 N/m'], [0.8, 'c = ?']], dims: [[0, 0.2, '0,2 m'], [0.2, 0.8, '0,6 m']] });
var FIG_9 = stang({ id: 'd8o9', L: 1.0, B: 0, G: 0.5, spr: 0.8, dmp: 0.35, mass: '3 kg', pts: [[0, 'O']], lab: [[0.8, 'k = 1500 N/m'], [0.35, 'c = 120 N·s/m, x = ?']], dims: [[0, 0.8, '0,8 m'], [0.8, 1.0, '0,2 m']] });
var FIG_10 = stang({ id: 'd8o10', L: 0.8, B: 0.2, G: 0.4, spr: 0, dmp: 0.4, pts: [[0, 'A'], [0.2, 'B'], [0.4, 'C'], [0.8, 'D']], lab: [[0, 'k = 4800 N/m'], [0.4, 'c = 250 N·s/m']], dims: [[0, 0.2, '0,2 m'], [0.2, 0.4, '0,2 m'], [0.4, 0.8, '0,4 m']] });

/* ---------- opgaverne ---------- */
TEMA[7] = {
  kort: 'Fjeder og dæmper',
  titel: 'Stang med fjeder og dæmper',
  under: 'Fra dæmpningsforhold og Steiner til en vippende stang: er den underdæmpet, hvor lang er perioden, og hvor skal dæmperen sidde for at være kritisk?',
  formler: [
    [r`I_B=I_G+m\,d^2,\quad I_G=\tfrac1{12}mL^2`, 'Inertimoment om hængslet B (Steiner og slank stang)'],
    [r`k_t=k\,a^2,\qquad c_t=c\,a^2`, 'Fjeder og dæmper på armen a virker som drejefjeder og drejedæmper'],
    [r`I_B\,\ddot\theta+c_t\dot\theta+k_t\theta=0`, 'Bevægelsesligningen for små udsving (22-27 med I_B, c_t, k_t)'],
    [r`\omega_n=\sqrt{k_t/I_B},\quad c_c=2I_B\omega_n`, 'Egenfrekvens og kritisk dæmpning (22-2, 22-29)'],
    [r`\zeta=\dfrac{c_t}{c_c}`, 'Dæmpningsforhold: under 1 betyder underdæmpet'],
    [r`\omega_d=\omega_n\sqrt{1-\zeta^2},\quad \tau_d=\dfrac{2\pi}{\omega_d}`, 'Dæmpet egenfrekvens og periode (22-33, 22-34)'],
    [r`c\,d'^2=c_c\ \Rightarrow\ d'=\sqrt{c_c/c}`, 'Dæmperens afstand fra B, så svingningen er kritisk dæmpet']
  ],
  opg: [

/* ===== 1 · Fjeder-masse-dæmper (let) ===== */
{ lvl: 1, titel: 'Støddæmperen på en vogn',
  tekst: [r`En vogn på $m=2\ \text{kg}$ kan rulle uden gnidning. Den holdes af en fjeder med $k=800\ \text{N/m}$ og en oliedæmper med $c=20\ \text{N\,s/m}$ (som en lille bilstøddæmper).`,
          r`Find egenfrekvensen $\omega_n$, den kritiske dæmpning $c_c$ og dæmpningsforholdet $\zeta$.`],
  fig: FIG_MSD,
  calc: function () { var m = 2, k = 800, c = 20; var wn = Math.sqrt(k / m), cc = 2 * m * wn; return { wn: wn, cc: cc, zeta: c / cc }; },
  svar: [{ k: 'wn', lbl: r`$\omega_n$`, u: 'rad/s' }, { k: 'cc', lbl: r`$c_c$`, u: 'N·s/m' }, { k: 'zeta', lbl: r`$\zeta$`, u: '' }],
  hint: 'Når du trykker en bils hjørne ned og slipper, vipper den lidt og falder til ro. Støddæmperen bestemmer, hvor hurtigt. Først finder vi egenfrekvensen, så den dæmpning, hvor bilen netop ikke vipper over, og til sidst, hvor stor en brøkdel af den vi har.',
  los: [
    { h: 'Egenfrekvensen: hvor hurtigt ville vognen svinge uden dæmper?', f: 'd8_WN',
      hv: r`Uden dæmper er det kun fjederen ($k$) og massen ($m$), der afgør tempoet. En stiv fjeder og en let vogn svinger hurtigt. Derfor står $k$ under og $m$ over i formlen, så at $\omega_n$ stiger med $k$ og falder med $m$.`,
      s: r`$$\omega_n=\sqrt{\frac km}=\sqrt{\frac{800}{2}}=\sqrt{400}=«wn|rad/s»\ \text{rad/s}$$`,
      r: 'Kvadratrod: 400 = 20 · 20, så roden er 20.', n: 'Enhed: (N/m)/kg = (kg·m/s²/m)/kg = 1/s², så roden giver rad/s ✓.' },
    { h: 'Kritisk dæmpning: den mindste dæmpning, hvor vognen slet ikke svinger', f: 'd8_CC',
      hv: r`$c_c$ er en tærskel. Er dæmperen svagere end $c_c$, svinger vognen frem og tilbage. Er den stærkere, kryber den langsomt tilbage. Præcis ved $c_c$ er den hurtigst tilbage uden at svinge over.`,
      s: r`$$c_c=2m\,\omega_n=2\cdot2\cdot«wn|rad/s»=«cc|N·s/m»\ \text{N\,s/m}$$` },
    { h: 'Dæmpningsforholdet: hvor stor en del af tærsklen har vi?', f: 'd8_ZETA',
      hv: r`$\zeta$ måler vores dæmper op mod den kritiske. $\zeta<1$ betyder, at vi er under tærsklen, og at vognen derfor svinger (underdæmpet).`,
      s: r`$$\zeta=\frac{c}{c_c}=\frac{20}{«cc|N·s/m»}=«zeta»$$`,
      n: r`$\zeta=0{,}25<1$, så vognen svinger, men udsvingene dør hurtigt ud.` }
  ] },

/* ===== 2 · Steiner (let) ===== */
{ lvl: 1, titel: 'Inertimoment om hængslet',
  tekst: [r`En homogen stang $AD$ har længden $L=0{,}8\ \text{m}$ og massen $m=12\ \text{kg}$ (som en vippeplanke). Den er hængslet i $B$, $0{,}2\ \text{m}$ fra $A$. Tyngdepunktet $G$ ligger midt på stangen.`,
          r`Find inertimomentet $I_G$ om tyngdepunktet og $I_B$ om hængslet.`],
  fig: FIG_2,
  calc: function () { var L = 0.8, m = 12, d = 0.4 - 0.2; var IG = m * L * L / 12; return { d: d, IG: IG, IB: IG + m * d * d }; },
  svar: [{ k: 'IG', lbl: r`$I_G$`, u: 'kg·m²' }, { k: 'IB', lbl: r`$I_B$`, u: 'kg·m²' }],
  hint: 'En dør er let at svinge, når massen sidder tæt på hængslerne, og tung, når den sidder langt fra. Jo længere massen er fra drejepunktet, jo mere træghed. Derfor skal vi starte med stangen om midten og så flytte aksen.',
  los: [
    { h: 'Inertimoment om stangens midte', f: 'd8_IROD',
      hv: r`For en slank homogen stang er tabelværdien om tyngdepunktet $\frac1{12}mL^2$. Den gælder, fordi stangen er tynd i forhold til længden og massen er jævnt fordelt.`,
      s: r`$$I_G=\frac1{12}\cdot12\cdot0{,}8^2=«IG|kg·m²:3»\ \text{kg\,m}^2$$`,
      r: 'Først potens: 0,8² = 0,64. Derefter 12/12 = 1.' },
    { h: 'Afstanden fra tyngdepunktet til hængslet',
      hv: r`G ligger midt på stangen, $0{,}4\ \text{m}$ fra $A$. Hængslet B er $0{,}2\ \text{m}$ fra $A$. Afstanden mellem dem er forskellen.`,
      s: r`$$d=0{,}4-0{,}2=«d|m:2»\ \text{m}$$` },
    { h: 'Flyt aksen fra G til B', f: 'd8_STEI',
      hv: r`Steiner må bruges, når den nye akse er parallel med aksen gennem $G$. Her er begge vinkelrette på stangen. Leddet $md^2$ er den ekstra "tæthed" ved at massen nu sidder $d$ væk fra aksen.`,
      s: r`$$I_B=I_G+m\,d^2=«IG|kg·m²:3»+12\cdot0{,}2^2=«IG|kg·m²:3»+0{,}48=«IB|kg·m²:3»\ \text{kg\,m}^2$$`,
      r: '0,2² = 0,04 og 12 · 0,04 = 0,48. Læg til.',
      n: r`Tjek: $I_B$ skal være større end $I_G$, for $md^2\ge0$ ✓.` }
  ] },

/* ===== 3 · Dæmpet periode (let) ===== */
{ lvl: 1, titel: 'Gynge med luftmodstand',
  tekst: [r`En gynge har uden luftmodstand egenfrekvensen $\omega_n=12\ \text{rad/s}$. Med luftmodstand er dæmpningsforholdet $\zeta=0{,}2$.`,
          r`Find den dæmpede egenfrekvens $\omega_d$, den dæmpede periode $\tau_d$ og den udæmpede periode $\tau_n$.`],
  calc: function () { var wn = 12, z = 0.2; var wd = wn * Math.sqrt(1 - z * z); return { wd: wd, taud: 2 * PI / wd, taun: 2 * PI / wn }; },
  svar: [{ k: 'wd', lbl: r`$\omega_d$`, u: 'rad/s' }, { k: 'taud', lbl: r`$\tau_d$`, u: 's' }, { k: 'taun', lbl: r`$\tau_n$`, u: 's' }],
  hint: 'En gynge svinger langsommere, hvis man bremses af luft, men kun lidt. Perioden er tiden for ét helt frem og tilbage.',
  los: [
    { h: 'Dæmpet egenfrekvens', f: 'd8_WD',
      hv: r`Dæmpning tager lidt af tempoet. Når vi kender $\omega_n$ og $\zeta$, bruger vi formlens anden udgave. Under rodtegnet står $1-\zeta^2$, som er lidt under 1, så $\omega_d$ bliver lidt under $\omega_n$.`,
      s: r`$$\omega_d=\omega_n\sqrt{1-\zeta^2}=12\sqrt{1-0{,}2^2}=12\sqrt{0{,}96}=«wd|rad/s:4»\ \text{rad/s}$$`,
      r: '0,2² = 0,04, og 1 − 0,04 = 0,96. Tag så kvadratroden (≈ 0,9798) og gang med 12.' },
    { h: 'Periode ud fra vinkelfrekvens', f: 'd8_TD',
      hv: r`Én hel svingning svarer til $2\pi$ radianer. Når vinkelfrekvensen er $\omega_d$ radianer pr. sekund, er tiden for en svingning $2\pi/\omega_d$.`,
      s: r`$$\tau_d=\frac{2\pi}{\omega_d}=\frac{2\pi}{«wd|rad/s:4»}=«taud|s:4»\ \text{s}$$` },
    { h: 'Sammenlign med perioden uden dæmpning',
      s: r`$$\tau_n=\frac{2\pi}{\omega_n}=\frac{2\pi}{12}=«taun|s:4»\ \text{s}$$`,
      n: r`Tjek: $\tau_d>\tau_n$ (dæmpning gør svingningen langsommere) ✓. Forskellen er kun ca. 2 %, fordi $\zeta$ er lille.` }
  ] },

/* ===== 4 · Arm: drejefjeder og drejedæmper (mellem) ===== */
{ lvl: 2, titel: 'Armen skal med i anden',
  tekst: [r`En stang er hængslet i $B$. En fjeder $k=2000\ \text{N/m}$ sidder i $A$, $0{,}25\ \text{m}$ til venstre for $B$. En dæmper $c=100\ \text{N\,s/m}$ sidder i $C$, $0{,}40\ \text{m}$ til højre for $B$. Stangens inertimoment om $B$ er $I_B=0{,}8\ \text{kg\,m}^2$. Stangen er vandret i ligevægt, og udsvingene er små.`,
          r`Find drejestivheden $k_t$, drejedæmpningen $c_t$, den kritiske drejedæmpning $c_c$ og dæmpningsforholdet $\zeta$.`],
  fig: FIG_4,
  calc: function () { var k = 2000, c = 100, a = 0.25, b = 0.40, IB = 0.8; var kt = k * a * a, ct = c * b * b, wn = Math.sqrt(kt / IB), cc = 2 * IB * wn; return { kt: kt, ct: ct, wn: wn, cc: cc, zeta: ct / cc }; },
  svar: [{ k: 'kt', lbl: r`$k_t$`, u: 'N·m/rad' }, { k: 'ct', lbl: r`$c_t$`, u: 'N·m·s/rad' }, { k: 'cc', lbl: r`$c_c$`, u: 'N·m·s/rad' }, { k: 'zeta', lbl: r`$\zeta$`, u: '' }],
  hint: 'Tænk på en vippe: en voksen tæt på hængslet og et barn langt ude. Kraften tæller mere, jo længere ude den sidder. Både kraften og momentarmen vokser med afstanden, så afstanden kommer med i anden.',
  los: [
    { h: 'Fjederens moment om B', f: 'd8_HOOKE',
      hv: r`Drejes stangen en lille vinkel $\theta$, bevæger $A$ sig lodret et stykke $a\theta$, hvor $a=0{,}25\ \text{m}$ er armen. Så er fjederen strakt $s=a\theta$, og kraften er $F_s=k\,a\theta$. Moment = kraft gange arm, så fjedermomentet om $B$ er $k\,a\theta\cdot a$.`,
      s: r`$$M_{fjeder}=k\,a^2\,\theta\ \Rightarrow\ k_t=k\,a^2=2000\cdot0{,}25^2=«kt|N·m/rad:4»\ \text{N\,m/rad}$$`,
      r: '0,25² = 0,0625 og 2000 · 0,0625 = 125.',
      n: 'Enheden N·m/rad er moment pr. vinkel: det er en drejefjeders stivhed.' },
    { h: 'Dæmperens moment om B', f: 'd8_DAMP',
      hv: r`Dæmperen i $C$ får farten $b\dot\theta$ med armen $b=0{,}40\ \text{m}$. Kraften er $c\,b\dot\theta$ og momentet er den gange armen $b$ igen. Samme regel som for fjederen.`,
      s: r`$$c_t=c\,b^2=100\cdot0{,}40^2=«ct|N·m·s/rad:4»\ \text{N\,m\,s/rad}$$`,
      r: '0,40² = 0,16.' },
    { h: 'Egenfrekvens og kritisk dæmpning for den drejende stang', f: ['d8_WN', 'd8_CC'],
      hv: r`Stangen drejer ligesom en masse på en fjeder. Vi bytter blot $m\to I_B$, $k\to k_t$ og $c\to c_t$. Så gælder (22-2) og (22-29) uændret.`,
      s: r`$$\omega_n=\sqrt{\frac{k_t}{I_B}}=\sqrt{\frac{«kt|N·m/rad:4»}{0{,}8}}=«wn|rad/s:4»\ \text{rad/s}$$ $$c_c=2I_B\omega_n=2\cdot0{,}8\cdot«wn|rad/s:4»=«cc|N·m·s/rad:4»\ \text{N\,m\,s/rad}$$` },
    { h: 'Dæmpningsforholdet', f: 'd8_ZETA',
      s: r`$$\zeta=\frac{c_t}{c_c}=\frac{«ct|N·m·s/rad:4»}{«cc|N·m·s/rad:4»}=«zeta»$$`,
      n: r`$\zeta<1$: underdæmpet. Husk at sammenligne $c_t$ med $c_c$, ikke den rå $c=100$ med $c_c$. De har forskellige enheder.` }
  ] },

/* ===== 5 · Bevægelsesligning for stangen (mellem) ===== */
{ lvl: 2, titel: 'Stangens bevægelsesligning',
  tekst: [r`En homogen stang $AD$ ($L=0{,}9\ \text{m}$, $m=18\ \text{kg}$) er hængslet i $B$, $0{,}15\ \text{m}$ fra $A$. Fjederen $k=4000\ \text{N/m}$ sidder i $A$. Dæmperen $c=160\ \text{N\,s/m}$ sidder i $C$, $0{,}25\ \text{m}$ til højre for $B$. Ligevægt med $AD$ vandret og små udsving $\theta$ om $B$. Tyngden holdes af fjederens forspænding.`,
          r`Find $I_B$, $k_t$, $c_t$ og egenfrekvensen $\omega_n$, så bevægelsesligningen $I_B\ddot\theta+c_t\dot\theta+k_t\theta=0$ kan opstilles.`],
  fig: FIG_5,
  calc: function () { var L = 0.9, m = 18, k = 4000, c = 160, a = 0.15, b = 0.25; var dG = L / 2 - a; var IG = m * L * L / 12, IB = IG + m * dG * dG; var kt = k * a * a, ct = c * b * b; return { dG: dG, IG: IG, IB: IB, kt: kt, ct: ct, wn: Math.sqrt(kt / IB) }; },
  svar: [{ k: 'IB', lbl: r`$I_B$`, u: 'kg·m²' }, { k: 'kt', lbl: r`$k_t$`, u: 'N·m/rad' }, { k: 'ct', lbl: r`$c_t$`, u: 'N·m·s/rad' }, { k: 'wn', lbl: r`$\omega_n$`, u: 'rad/s' }],
  hint: 'Tegn et lille udsving og se på, hvad hver del gør: stangens træghed, fjederens genoprettende moment og dæmperens bremsende moment. Det er tre led i ét moment-regnskab om B.',
  los: [
    { h: 'Tyngdepunktet og afstanden til hængslet',
      hv: r`Stangen er homogen, så $G$ ligger midt på den, $L/2=0{,}45\ \text{m}$ fra $A$. Hængslet er $0{,}15\ \text{m}$ fra $A$.`,
      s: r`$$d=\frac L2-0{,}15=0{,}45-0{,}15=«dG|m:3»\ \text{m}$$` },
    { h: 'Inertimoment om B', f: ['d8_IROD', 'd8_STEI'],
      hv: r`Først stangen om $G$ (tabel), derefter flyttes aksen til $B$ med Steiner.`,
      s: r`$$I_G=\frac1{12}\cdot18\cdot0{,}9^2=«IG|kg·m²:4»\ \text{kg\,m}^2$$ $$I_B=I_G+m\,d^2=«IG|kg·m²:4»+18\cdot0{,}30^2=«IG|kg·m²:4»+1{,}62=«IB|kg·m²:4»\ \text{kg\,m}^2$$`,
      r: '0,9² = 0,81 og 18 · 0,81/12 = 1,215. 0,30² = 0,09 og 18 · 0,09 = 1,62.' },
    { h: 'Momentet fra fjeder og dæmper', f: ['d8_HOOKE', 'd8_DAMP'],
      hv: r`Fjederen i $A$ har armen $0{,}15\ \text{m}$, dæmperen i $C$ har armen $0{,}25\ \text{m}$. Kraft gange arm, og kraften selv vokser med armen: derfor armen i anden.`,
      s: r`$$k_t=k\,a^2=4000\cdot0{,}15^2=«kt|N·m/rad:4»\ \text{N\,m/rad}$$ $$c_t=c\,b^2=160\cdot0{,}25^2=«ct|N·m·s/rad:4»\ \text{N\,m\,s/rad}$$`,
      n: 'Fjederen og dæmperen sidder ikke lige langt fra B, så de to arme er forskellige. Det er den fælde, man skal passe på.' },
    { h: 'Moment-regnskab om B: bevægelsesligningen', f: 'd8_NEWT',
      hv: r`Hængslet B er en fast akse, så (17-16) gælder. Tyngden og fjederens forspænding ophæver hinanden i ligevægten. Tilbage er kun de to tillægsmomenter fra fjeder og dæmper, som begge virker mod bevægelsen.`,
      s: r`$$-k_t\theta-c_t\dot\theta=I_B\ddot\theta\ \Rightarrow\ «IB|kg·m²:4»\,\ddot\theta+«ct|N·m·s/rad:3»\,\dot\theta+«kt|N·m/rad:3»\,\theta=0$$`,
      r: 'Flyt alle led over på samme side, så ligningen får formen 0 = …' },
    { h: 'Egenfrekvens', f: 'd8_WN',
      s: r`$$\omega_n=\sqrt{\frac{k_t}{I_B}}=\sqrt{\frac{«kt|N·m/rad:4»}{«IB|kg·m²:4»}}=«wn|rad/s:4»\ \text{rad/s}$$` }
  ] },

/* ===== 6 · Rødderne og ζ (mellem) ===== */
{ lvl: 2, titel: 'Er rødderne komplekse?',
  tekst: [r`En stang svinger om et hængsel efter ligningen $1{,}5\,\ddot\theta+9\,\dot\theta+150\,\theta=0$ (størrelserne er $I_B=1{,}5\ \text{kg\,m}^2$, $c_t=9\ \text{N\,m\,s/rad}$ og $k_t=150\ \text{N\,m/rad}$).`,
          r`Find størrelsen $c_t/(2I_B)$ i rødderne, $\omega_d$ og dæmpningsforholdet $\zeta$. Vis, at rødderne er komplekse.`],
  calc: function () { var I = 1.5, c = 9, k = 150; var al = c / (2 * I), disc = al * al - k / I; var wn = Math.sqrt(k / I), cc = 2 * I * wn; return { al: al, disc: disc, wd: Math.sqrt(-disc), wn: wn, cc: cc, zeta: c / cc }; },
  svar: [{ k: 'al', lbl: r`$c_t/(2I_B)$`, u: 'rad/s' }, { k: 'wd', lbl: r`$\omega_d$`, u: 'rad/s' }, { k: 'zeta', lbl: r`$\zeta$`, u: '' }],
  hint: 'Svinger en dørlukker frem og tilbage, eller kryber døren bare lukket? Det afgør tegnet under kvadratroden i rødderne: negativt betyder svingning.',
  los: [
    { h: 'Sæt ligningen op på bogens form', f: 'd8_ODE',
      hv: r`Ligningen har samme form som (22-27), bare med $I_B$ i stedet for $m$, $c_t$ i stedet for $c$ og $k_t$ i stedet for $k$. Så må bogens rødder (22-28) bruges med samme bytte.`,
      s: r`$$m\to1{,}5,\qquad c\to9,\qquad k\to150$$` },
    { h: 'Rødderne', f: 'd8_ROD',
      hv: r`Man prøver løsningen $\theta=e^{\lambda t}$. Så bliver ligningen til en andengradsligning i $\lambda$, og (22-28) er dens løsningsformel.`,
      s: r`$$\frac{c}{2m}=\frac{9}{2\cdot1{,}5}=«al|rad/s:3»\ \text{s}^{-1},\qquad \left(\frac{c}{2m}\right)^2-\frac km=«al|rad/s:3»^2-\frac{150}{1{,}5}=9-100=-91$$`,
      r: r`Fortegnet under kvadratroden afgør typen: negativ betyder, at roden er imaginær, så rødderne er komplekse (et par $\lambda=-3\pm j\,9{,}54$). Det er en svingning.` },
    { h: 'Den dæmpede frekvens er rodens imaginære del', f: 'd8_WD',
      hv: r`Rødderne er $\lambda=-\frac{c}{2m}\pm j\sqrt{-\text{(under rodtegnet)}}$. Den imaginære del er svingningens vinkelfrekvens, altså $\omega_d$ (22-33).`,
      s: r`$$\omega_d=\sqrt{\frac km-\left(\frac c{2m}\right)^2}=\sqrt{100-9}=«wd|rad/s:4»\ \text{rad/s}$$`,
      n: 'Realdelen −3 giver den aftagende e-funktion i (22-32), imaginærdelen giver sinus.' },
    { h: 'Dæmpningsforholdet', f: ['d8_WN', 'd8_CC', 'd8_ZETA'],
      s: r`$$\omega_n=\sqrt{\frac{150}{1{,}5}}=«wn|rad/s:3»\ \text{rad/s},\qquad c_c=2\cdot1{,}5\cdot«wn|rad/s:3»=«cc|N·m·s/rad:3»,\qquad \zeta=\frac{9}{«cc|N·m·s/rad:3»}=«zeta»$$`,
      n: r`Tjek: $\omega_d=\omega_n\sqrt{1-\zeta^2}=10\sqrt{1-0{,}09}=9{,}54$ ✓. Samme tal, to veje.` }
  ] },

/* ===== 7 · Kritisk dæmpning: flyt dæmperen (mellem) ===== */
{ lvl: 2, titel: 'Hvor skal dæmperen sidde?',
  tekst: [r`Stangen $AD$ ($L=0{,}8\ \text{m}$) er hængslet i $B$, $0{,}2\ \text{m}$ fra $A$. Fjederen $k=2400\ \text{N/m}$ sidder i $A$ og dæmperen $c=160\ \text{N\,s/m}$ i $C$, $0{,}2\ \text{m}$ til højre for $B$. Stangens inertimoment om $B$ er $I_B=1{,}5\ \text{kg\,m}^2$.`,
          r`Find dæmpningsforholdet $\zeta$ og den kritiske drejedæmpning $c_c$. Dæmperen flyttes nu til $C'$, så stangen er kritisk dæmpet. Hvor langt fra $B$ ($d'$) skal $C'$ sidde?`],
  fig: FIG_7,
  calc: function () { var k = 2400, c = 160, a = 0.2, b = 0.2, IB = 1.5; var kt = k * a * a, ct = c * b * b, wn = Math.sqrt(kt / IB), cc = 2 * IB * wn; return { kt: kt, ct: ct, wn: wn, cc: cc, zeta: ct / cc, dp: Math.sqrt(cc / c) }; },
  svar: [{ k: 'zeta', lbl: r`$\zeta$`, u: '' }, { k: 'cc', lbl: r`$c_c$`, u: 'N·m·s/rad' }, { k: 'dp', lbl: r`$d'$`, u: 'm' }],
  hint: 'Tænk på en dørlukker: sætter man dæmperen længere ude på døren, bremser den mere. Spørgsmålet er hvor langt ud, før den bremser lige præcis nok til ikke at svinge.',
  los: [
    { h: 'Drejestivhed og drejedæmpning som i eksamensopgaven', f: ['d8_HOOKE', 'd8_DAMP'],
      hv: r`Begge sidder $0{,}2\ \text{m}$ fra $B$. Kraft gange arm, og kraften vokser med armen, så armen indgår i anden.`,
      s: r`$$k_t=2400\cdot0{,}2^2=«kt|N·m/rad:3»\ \text{N\,m/rad},\qquad c_t=160\cdot0{,}2^2=«ct|N·m·s/rad:3»\ \text{N\,m\,s/rad}$$` },
    { h: 'Kritisk dæmpning', f: ['d8_WN', 'd8_CC'],
      hv: r`Stangen er som en masse på en fjeder, med $I_B$, $k_t$ og $c_t$ i stedet for $m$, $k$ og $c$.`,
      s: r`$$\omega_n=\sqrt{\frac{«kt|N·m/rad:3»}{1{,}5}}=«wn|rad/s:3»\ \text{rad/s},\qquad c_c=2I_B\omega_n=2\cdot1{,}5\cdot«wn|rad/s:3»=«cc|N·m·s/rad:3»\ \text{N\,m\,s/rad}$$` },
    { h: 'Dæmpningsforholdet', f: 'd8_ZETA',
      s: r`$$\zeta=\frac{c_t}{c_c}=\frac{«ct|N·m·s/rad:3»}{«cc|N·m·s/rad:3»}=«zeta»$$`,
      n: r`$\zeta<1$: underdæmpet. Vi mangler en faktor $1/\zeta\approx4$ i dæmpning.` },
    { h: 'Flyt dæmperen til C′', f: 'd8_DAMP',
      hv: r`Drejedæmpningen er $c\,d'^2$. Vi vil have den til at være lig med $c_c$. Dæmperen $c$ er den samme, kun afstanden ændres.`,
      s: r`$$c\,d'^2=c_c\ \Rightarrow\ d'=\sqrt{\frac{c_c}{c}}=\sqrt{\frac{«cc|N·m·s/rad:3»}{160}}=«dp|m:3»\ \text{m}$$`,
      r: 'Isolér $d\'^2$ ved at dele med $c$, og tag så kvadratroden på begge sider (den positive rod, afstand er positiv).',
      n: r`Tjek: $D$ ligger $0{,}6\ \text{m}$ fra $B$, og $d'<0{,}6$, så $C'$ kan ligge på stangen ✓. Afstanden skal altså vokse med faktor $\sqrt{1/\zeta}$ fra de $0{,}2\ \text{m}$.` }
  ] },

/* ===== 8 · Omvendt opgave: find c ud fra målt periode (svær) ===== */
{ lvl: 3, titel: 'Hvilken dæmper har vi? Målt periode',
  tekst: [r`Stangen $AD$ ($L=0{,}8\ \text{m}$, $m=24\ \text{kg}$, homogen) er hængslet i $B$, $0{,}2\ \text{m}$ fra $A$. Fjederen $k=8000\ \text{N/m}$ sidder i $A$. En ukendt dæmper $c$ sidder i enden $D$, $0{,}6\ \text{m}$ fra $B$. Ved en måling svinger stangen med den dæmpede periode $\tau_d=0{,}60\ \text{s}$. Ligevægt vandret og små udsving.`,
          r`Find $\omega_n$, dæmpningsforholdet $\zeta$ og dæmperens størrelse $c$.`],
  fig: FIG_8,
  calc: function () { var L = 0.8, m = 24, k = 8000, a = 0.2, b = 0.6, td = 0.6; var dG = L / 2 - a, IG = m * L * L / 12, IB = IG + m * dG * dG; var kt = k * a * a, wn = Math.sqrt(kt / IB), wd = 2 * PI / td, z = Math.sqrt(1 - (wd / wn) * (wd / wn)), cc = 2 * IB * wn, ct = z * cc; return { IG: IG, IB: IB, kt: kt, wn: wn, wd: wd, zeta: z, cc: cc, ct: ct, c: ct / (b * b) }; },
  svar: [{ k: 'wn', lbl: r`$\omega_n$`, u: 'rad/s' }, { k: 'zeta', lbl: r`$\zeta$`, u: '' }, { k: 'c', lbl: r`$c$`, u: 'N·s/m' }],
  hint: 'Her går vi baglæns: perioden er målt, og dæmperen er ukendt. Først hvad stangen ville gøre uden dæmper (kun geometri og fjeder), så hvor meget den målte periode afviger, og af det regnes dæmpningen.',
  los: [
    { h: 'Inertimoment om B', f: ['d8_IROD', 'd8_STEI'],
      hv: r`Stangen er homogen: $G$ ligger $0{,}4\ \text{m}$ fra $A$, altså $0{,}2\ \text{m}$ fra $B$.`,
      s: r`$$I_G=\frac1{12}\cdot24\cdot0{,}8^2=«IG|kg·m²:4»,\qquad I_B=I_G+24\cdot0{,}2^2=«IG|kg·m²:4»+0{,}96=«IB|kg·m²:4»\ \text{kg\,m}^2$$` },
    { h: 'Drejestivhed og egenfrekvens', f: ['d8_HOOKE', 'd8_WN'],
      s: r`$$k_t=k\,a^2=8000\cdot0{,}2^2=«kt|N·m/rad:4»\ \text{N\,m/rad},\qquad \omega_n=\sqrt{\frac{k_t}{I_B}}=\sqrt{\frac{«kt|N·m/rad:4»}{«IB|kg·m²:4»}}=«wn|rad/s:4»\ \text{rad/s}$$` },
    { h: 'Dæmpet frekvens ud fra målingen', f: 'd8_TD',
      hv: r`Perioden er målt til $0{,}60\ \text{s}$. Vend formlen om: $\omega_d=2\pi/\tau_d$.`,
      s: r`$$\omega_d=\frac{2\pi}{0{,}60}=«wd|rad/s:4»\ \text{rad/s}$$`,
      n: r`$\omega_d<\omega_n$, som det skal være ✓ (hvis $\omega_d$ var større, er der regnet forkert).` },
    { h: 'Isolér dæmpningsforholdet', f: 'd8_WD',
      hv: r`I $\omega_d=\omega_n\sqrt{1-\zeta^2}$ kender vi nu både $\omega_d$ og $\omega_n$. Den eneste ubekendte er $\zeta$.`,
      s: r`$$\left(\frac{\omega_d}{\omega_n}\right)^2=1-\zeta^2\ \Rightarrow\ \zeta=\sqrt{1-\left(\frac{«wd|rad/s:4»}{«wn|rad/s:4»}\right)^2}=«zeta»$$`,
      r: 'Kvadrér begge sider for at komme af med kvadratroden, flyt $\\zeta^2$ over, og tag roden igen.' },
    { h: 'Fra ζ til drejedæmpningen', f: ['d8_CC', 'd8_ZETA'],
      s: r`$$c_c=2I_B\omega_n=«cc|N·m·s/rad:4»\ \text{N\,m\,s/rad},\qquad c_t=\zeta\,c_c=«ct|N·m·s/rad:4»\ \text{N\,m\,s/rad}$$`,
      r: 'Definitionen $\\zeta=c_t/c_c$ isoleres: gang med $c_c$.' },
    { h: 'Fra drejedæmpning til selve dæmperen', f: 'd8_DAMP',
      hv: r`Dæmperen sidder $0{,}6\ \text{m}$ fra $B$, så $c_t=c\,b^2$ med $b=0{,}6\ \text{m}$.`,
      s: r`$$c=\frac{c_t}{b^2}=\frac{«ct|N·m·s/rad:4»}{0{,}6^2}=«c|N·s/m:4»\ \text{N\,s/m}$$`,
      r: 'Del med $b^2=0{,}36$.' }
  ] },

/* ===== 9 · Stang med klods, ønsket ζ (svær) ===== */
{ lvl: 3, titel: 'Ønsket dæmpning med klods på enden',
  tekst: [r`En homogen stang ($L=1{,}0\ \text{m}$, $m=8\ \text{kg}$) er hængslet i enden $O$. På den frie ende sidder en klods, som regnes som en punktmasse på $3\ \text{kg}$. Fjederen $k=1500\ \text{N/m}$ sidder $0{,}8\ \text{m}$ fra $O$. En dæmper $c=120\ \text{N\,s/m}$ skal placeres i afstanden $x$ fra $O$, så dæmpningsforholdet bliver $\zeta=0{,}5$. Ligevægt vandret og små udsving.`,
          r`Find $I_O$, den ønskede drejedæmpning $c_t$, afstanden $x$ og den dæmpede periode $\tau_d$.`],
  fig: FIG_9,
  calc: function () { var L = 1, m = 8, mk = 3, k = 1500, a = 0.8, c = 120, z = 0.5; var IO = m * L * L / 12 + m * 0.25 + mk * L * L, kt = k * a * a, wn = Math.sqrt(kt / IO), cc = 2 * IO * wn, ct = z * cc, x = Math.sqrt(ct / c), wd = wn * Math.sqrt(1 - z * z); return { IO: IO, kt: kt, wn: wn, cc: cc, ct: ct, x: x, wd: wd, taud: 2 * PI / wd }; },
  svar: [{ k: 'IO', lbl: r`$I_O$`, u: 'kg·m²' }, { k: 'ct', lbl: r`$c_t$`, u: 'N·m·s/rad' }, { k: 'x', lbl: r`$x$`, u: 'm' }, { k: 'taud', lbl: r`$\tau_d$`, u: 's' }],
  hint: 'Klodsen langt ude gør stangen meget tung at svinge, fordi afstanden indgår i anden. Alt, hvad vi skal bruge, er samme gang som før, bare med to bidrag til inertimomentet.',
  los: [
    { h: 'Inertimoment om O: stang og klods hver for sig', f: ['d8_IROD', 'd8_STEI'],
      hv: r`Inertimomenter om samme akse kan lægges sammen. Stangen: Steiner fra midten ($0{,}5\ \text{m}$ fra $O$). Klodsen er en punktmasse, så den har ingen egen $I_G$, kun $m\,d^2$ med $d=1{,}0\ \text{m}$.`,
      s: r`$$I_{stang}=\frac1{12}\cdot8\cdot1^2+8\cdot0{,}5^2=0{,}667+2{,}0=2{,}667\ \text{kg\,m}^2$$ $$I_{klods}=3\cdot1{,}0^2=3{,}0\ \text{kg\,m}^2$$ $$I_O=I_{stang}+I_{klods}=«IO|kg·m²:4»\ \text{kg\,m}^2$$`,
      n: 'Klodsen fylder mere end halvdelen, fordi den sidder længst ude.' },
    { h: 'Drejestivhed, egenfrekvens og kritisk dæmpning', f: ['d8_HOOKE', 'd8_WN', 'd8_CC'],
      s: r`$$k_t=1500\cdot0{,}8^2=«kt|N·m/rad:4»\ \text{N\,m/rad},\qquad \omega_n=\sqrt{\frac{«kt|N·m/rad:4»}{«IO|kg·m²:4»}}=«wn|rad/s:4»\ \text{rad/s}$$ $$c_c=2I_O\omega_n=«cc|N·m·s/rad:4»\ \text{N\,m\,s/rad}$$` },
    { h: 'Den ønskede drejedæmpning', f: 'd8_ZETA',
      hv: r`Vi vil have $\zeta=0{,}5$, så $c_t=\zeta\,c_c$.`,
      s: r`$$c_t=0{,}5\cdot«cc|N·m·s/rad:4»=«ct|N·m·s/rad:4»\ \text{N\,m\,s/rad}$$` },
    { h: 'Hvor skal dæmperen sidde?', f: 'd8_DAMP',
      hv: r`Dæmperen har fast størrelse $c=120\ \text{N\,s/m}$, og drejedæmpningen er $c\,x^2$. Vi søger altså afstanden $x$, der giver den ønskede $c_t$.`,
      s: r`$$c\,x^2=c_t\ \Rightarrow\ x=\sqrt{\frac{c_t}{c}}=\sqrt{\frac{«ct|N·m·s/rad:4»}{120}}=«x|m:3»\ \text{m}$$`,
      n: r`Tjek: $x<L=1{,}0\ \text{m}$, så dæmperen kan sidde på stangen ✓.` },
    { h: 'Den dæmpede periode', f: ['d8_WD', 'd8_TD'],
      s: r`$$\omega_d=\omega_n\sqrt{1-\zeta^2}=«wn|rad/s:4»\sqrt{1-0{,}5^2}=«wd|rad/s:4»\ \text{rad/s},\qquad \tau_d=\frac{2\pi}{\omega_d}=«taud|s:4»\ \text{s}$$` }
  ] },

/* ===== 10 · Eksamens-tvilling (svær) ===== */
{ lvl: 3, eks: true, titel: 'Stang med fjeder og dæmper (eksamens-tvilling)',
  tekst: [r`Den homogene stang $AD$ ($L=0{,}8\ \text{m}$, $m=40\ \text{kg}$) drejer om hængslet $B$, $0{,}2\ \text{m}$ fra $A$. Fjederen $k=4800\ \text{N/m}$ sidder i $A$, og dæmperen $c=250\ \text{N\,s/m}$ sidder i $C$, $0{,}2\ \text{m}$ til højre for $B$. Stangen er i ligevægt, når $AD$ er vandret, og udsvingene er små.`,
          r`a) Vis, at systemet er underdæmpet, ved at finde $\zeta$. b) Find den dæmpede periode $\tau_d$. c) Dæmperen flyttes til $C'$, så systemet bliver kritisk dæmpet. Find afstanden $d'$ fra $B$ til $C'$.`],
  fig: FIG_10,
  calc: function () { var L = 0.8, m = 40, k = 4800, c = 250, a = 0.2, b = 0.2; var dG = L / 2 - a, IG = m * L * L / 12, IB = IG + m * dG * dG; var kt = k * a * a, ct = c * b * b, wn = Math.sqrt(kt / IB), cc = 2 * IB * wn, z = ct / cc, wd = wn * Math.sqrt(1 - z * z); return { dG: dG, IG: IG, IB: IB, kt: kt, ct: ct, wn: wn, cc: cc, zeta: z, wd: wd, taud: 2 * PI / wd, dp: Math.sqrt(cc / c) }; },
  svar: [{ k: 'IB', lbl: r`$I_B$`, u: 'kg·m²' }, { k: 'zeta', lbl: r`$\zeta$`, u: '' }, { k: 'taud', lbl: r`$\tau_d$`, u: 's' }, { k: 'dp', lbl: r`$d'$`, u: 'm' }],
  hint: 'Samme gang som i eksamensopgaven: først inertimomentet om hængslet, så fjeder og dæmper som drejestivhed og drejedæmpning (armen i anden), så ζ. Derefter periode og til sidst afstanden, der gør dæmpningen kritisk.',
  los: [
    { h: 'Bevægelsesligning for stangen om B', f: 'd8_NEWT',
      hv: r`Hængslet $B$ er en fast akse, så momentligningen om $B$ må bruges. Tyngden holdes af fjederens forspænding, og de to ophæver hinanden. Tilbage er kun fjederens og dæmperens momenter, som begge virker mod bevægelsen.`,
      s: r`$$-k\,(a\theta)\,a-c\,(b\dot\theta)\,b=I_B\ddot\theta\ \Rightarrow\ I_B\ddot\theta+c\,b^2\dot\theta+k\,a^2\theta=0$$ med $a=b=0{,}2\ \text{m}$.`,
      n: 'Fjederen strækkes aθ og dæmperen får farten bθ̇. Begge arme er 0,2 m her.' },
    { h: 'Inertimoment om B', f: ['d8_IROD', 'd8_STEI'],
      hv: r`$G$ ligger midt på stangen, $0{,}4\ \text{m}$ fra $A$, altså $0{,}2\ \text{m}$ til højre for $B$.`,
      s: r`$$I_G=\frac1{12}\cdot40\cdot0{,}8^2=«IG|kg·m²:4»,\qquad I_B=I_G+m\,d^2=«IG|kg·m²:4»+40\cdot0{,}2^2=«IB|kg·m²:4»\ \text{kg\,m}^2$$`,
      r: '0,8² = 0,64 og 40 · 0,64/12 = 2,133. 0,2² = 0,04 og 40 · 0,04 = 1,6.' },
    { h: 'Drejestivhed og drejedæmpning', f: ['d8_HOOKE', 'd8_DAMP'],
      s: r`$$k_t=4800\cdot0{,}2^2=«kt|N·m/rad:4»\ \text{N\,m/rad},\qquad c_t=250\cdot0{,}2^2=«ct|N·m·s/rad:4»\ \text{N\,m\,s/rad}$$` },
    { h: 'a) Dæmpningsforholdet', f: ['d8_WN', 'd8_CC', 'd8_ZETA'],
      hv: r`For at vise, at det svinger, skal $\zeta$ være mindre end 1. Det er forholdet mellem vores dæmpning og den kritiske.`,
      s: r`$$\omega_n=\sqrt{\frac{«kt|N·m/rad:4»}{«IB|kg·m²:4»}}=«wn|rad/s:4»\ \text{rad/s},\qquad c_c=2I_B\omega_n=«cc|N·m·s/rad:4»\ \text{N\,m\,s/rad}$$ $$\zeta=\frac{c_t}{c_c}=\frac{«ct|N·m·s/rad:4»}{«cc|N·m·s/rad:4»}=«zeta»<1\ \Rightarrow\ \text{underdæmpet}$$`,
      n: r`Samme tjek via rødderne (22-28): $c_t^2-4k_tI_B<0$.` },
    { h: 'b) Dæmpet periode', f: ['d8_WD', 'd8_TD'],
      s: r`$$\omega_d=\omega_n\sqrt{1-\zeta^2}=«wn|rad/s:4»\sqrt{1-«zeta|:4»^2}=«wd|rad/s:4»\ \text{rad/s},\qquad \tau_d=\frac{2\pi}{\omega_d}=«taud|s:4»\ \text{s}$$`,
      n: r`Tjek: uden dæmper ville perioden være $2\pi/\omega_n$, lidt kortere ✓ (dæmpning gør svingningen langsommere).` },
    { h: "c) Flyt dæmperen til C′", f: 'd8_DAMP',
      hv: r`Drejedæmpningen er $c\,d'^2$. Den skal nå $c_c$, mens $c$ er den samme.`,
      s: r`$$c\,d'^2=c_c\ \Rightarrow\ d'=\sqrt{\frac{c_c}{c}}=\sqrt{\frac{«cc|N·m·s/rad:4»}{250}}=«dp|m:3»\ \text{m}$$`,
      n: r`Tjek: $D$ ligger $0{,}6\ \text{m}$ fra $B$, og $d'<0{,}6$, så $C'$ kan ligge på stangen ✓.` }
  ] }

  ]
};
})();
