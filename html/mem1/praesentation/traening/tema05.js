/* tema05.js · MEM1 tema 5: Tandhjul og Lewis (modul, delediameter, udveksling, bøjespænding i tanden). 10 opgaver (3 let, 4 mellem, 3 svær), nr. 10 er eksamens-tvilling. */
(function () {
'use strict';
var r = String.raw, PI = Math.PI;
var D20 = Math.tan(20 * PI / 180), C20 = Math.cos(20 * PI / 180);

/* formler brugt i løsningerne: [tex, navn, bogreference]. Bog: Hamrock, Fundamentals of Machine Elements. */
Object.assign(FORM, {
  m5_MOD: [r`m=\dfrac{d}{N}`, 'Modul: delediameter pr. tand', '(14.7) s. 384'],
  m5_PC:  [r`p_c=\dfrac{\pi d}{N}=\pi m`, 'Deling: afstand mellem to tænder målt på delecirklen', '(14.2) s. 381 og (14.8) s. 384'],
  m5_UDV: [r`g_r=\dfrac{\omega_p}{\omega_g}=\dfrac{d_g}{d_p}=\dfrac{N_g}{N_p}`, 'Udveksling (drev p, hjul g)', '(14.19) s. 387'],
  m5_CD:  [r`c_d=\dfrac{d_p+d_g}{2}`, 'Akselafstand', '(14.1) s. 381'],
  m5_MOM: [r`T=W_t\,\dfrac{d}{2}\ \ \Leftrightarrow\ \ W_t=\dfrac{2T}{d}`, 'Tangentialkraft ud fra moment (moment = kraft · arm)', 'momentligevægt, jf. kap. 14.10 s. 400'],
  m5_EFF: [r`P=T\,\omega,\qquad \omega=\dfrac{2\pi n}{60}`, 'Effekt, moment og omdrejningstal (n i omdr/min)', 'grundformel (effekt = moment · vinkelhastighed), anvendt i kap. 14.10 s. 400'],
  m5_W:   [r`W=\dfrac{W_t}{\cos\phi}`, 'Den samlede tandkraft (langs indgrebslinjen)', '(14.49) s. 400'],
  m5_WR:  [r`W_r=W_t\tan\phi`, 'Radialkomposanten', '(14.50) s. 400'],
  m5_BEJ: [r`\sigma_b=\dfrac{W_t\,l\,(t/2)}{b_w\,t^3/12}=\dfrac{6W_t\,l}{b_w\,t^2}`, 'Bøjespænding i tandfoden: tanden som udkraget bjælke', '(14.53) s. 401'],
  m5_PAR: [r`l=\dfrac{t^2}{4x}`, 'Lewis\' parabel: sammenhæng mellem arm l, fodtykkelse t og x', '(14.52) s. 401'],
  m5_LEW: [r`\sigma_b=\dfrac{W_t\,p_d}{b_w\,Y}=\dfrac{W_t}{b\,m\,Y}`, 'Lewis\' ligning (med p_d = 1/m)', '(14.54) s. 401 og (14.9) s. 384'],
  m5_Y:   [r`Y=\dfrac{2\,x\,p_d}{3}=\dfrac{2x}{3m}\ \Rightarrow\ x=\tfrac32\,Y\,m`, 'Lewis\' formfaktor', '(14.55) s. 401'],
  m5_PD:  [r`m=\dfrac{1}{p_d}`, 'Modul og diametral pitch (bogen bruger p_d pr. tomme)', '(14.9) s. 384']
});

/* ---------- figurer ---------- */
var SV = '<svg viewBox="0 0 560 260" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="15">';
function defs(p) {
  return '<defs><marker id="' + p + 'k" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#d63a3a"/></marker>' +
    '<marker id="' + p + 'm" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#5a6b7d"/></marker>' +
    '<marker id="' + p + 'v" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#0a7fc2"/></marker></defs>';
}
/* to tandhjul i indgreb: delecirkler, akselafstand c_d */
function figHjul(p) {
  return SV + defs(p) +
    '<circle cx="150" cy="130" r="58" fill="#eef6fc" stroke="#14202d" stroke-width="2"/><circle cx="150" cy="130" r="58" fill="none" stroke="#14202d" stroke-width="7" stroke-dasharray="7 5" opacity=".35"/>' +
    '<circle cx="323" cy="130" r="115" fill="#f6f9fc" stroke="#14202d" stroke-width="2"/><circle cx="323" cy="130" r="115" fill="none" stroke="#14202d" stroke-width="7" stroke-dasharray="7 5" opacity=".35"/>' +
    '<circle cx="150" cy="130" r="4" fill="#14202d"/><circle cx="323" cy="130" r="4" fill="#14202d"/>' +
    '<line x1="150" y1="130" x2="323" y2="130" stroke="#5a6b7d" stroke-width="1.3" marker-start="url(#' + p + 'm)" marker-end="url(#' + p + 'm)"/>' +
    '<text x="236" y="122" text-anchor="middle" fill="#5a6b7d">c<tspan font-size="11" dy="3">d</tspan></text>' +
    '<text x="150" y="108" text-anchor="middle" fill="#14202d">drev</text><text x="150" y="156" text-anchor="middle" fill="#14202d" font-size="13">N<tspan font-size="10" dy="3">p</tspan><tspan dy="-3">, d</tspan><tspan font-size="10" dy="3">p</tspan></text>' +
    '<text x="323" y="215" text-anchor="middle" fill="#14202d">hjul</text><text x="323" y="233" text-anchor="middle" fill="#14202d" font-size="13">N<tspan font-size="10" dy="3">g</tspan><tspan dy="-3">, d</tspan><tspan font-size="10" dy="3">g</tspan></text>' +
    '<path d="M110 62 A 92 92 0 0 1 190 62" fill="none" stroke="#0a7fc2" stroke-width="2" marker-end="url(#' + p + 'v)" transform="translate(0,6)"/><text x="150" y="42" text-anchor="middle" fill="#0a7fc2">&#969;<tspan font-size="10" dy="3">p</tspan></text>' +
    '<path d="M285 20 A 140 140 0 0 0 365 24" fill="none" stroke="#0a7fc2" stroke-width="2" marker-end="url(#' + p + 'v)" transform="translate(0,2)"/><text x="436" y="40" text-anchor="middle" fill="#0a7fc2">&#969;<tspan font-size="10" dy="3">g</tspan></text>' +
    '</svg>';
}
/* ét tandhjul med moment T og tangentialkraft W_t */
function figMoment(p) {
  return SV + defs(p) +
    '<circle cx="200" cy="120" r="90" fill="#eef6fc" stroke="#14202d" stroke-width="2"/><circle cx="200" cy="120" r="90" fill="none" stroke="#14202d" stroke-width="7" stroke-dasharray="7 5" opacity=".35"/>' +
    '<circle cx="200" cy="120" r="5" fill="#14202d"/>' +
    '<path d="M150 80 A 58 58 0 0 1 250 80" fill="none" stroke="#0a7fc2" stroke-width="2.5" marker-end="url(#' + p + 'v)"/><text x="200" y="104" text-anchor="middle" fill="#0a7fc2" font-size="18">T</text>' +
    '<line x1="290" y1="120" x2="290" y2="205" stroke="#d63a3a" stroke-width="3" marker-end="url(#' + p + 'k)"/>' +
    '<text x="302" y="170" fill="#d63a3a">W<tspan font-size="11" dy="3">t</tspan></text>' +
    '<line x1="110" y1="236" x2="290" y2="236" stroke="#5a6b7d" stroke-width="1.3" marker-start="url(#' + p + 'm)" marker-end="url(#' + p + 'm)"/>' +
    '<line x1="110" y1="212" x2="110" y2="244" stroke="#5a6b7d" stroke-width="1"/><line x1="290" y1="205" x2="290" y2="244" stroke="#5a6b7d" stroke-width="1"/>' +
    '<text x="200" y="228" text-anchor="middle" fill="#5a6b7d">d = m&#183;N</text>' +
    '<line x1="200" y1="120" x2="290" y2="120" stroke="#5a6b7d" stroke-width="1" stroke-dasharray="4 3"/><text x="245" y="112" text-anchor="middle" fill="#5a6b7d" font-size="13">d/2</text>' +
    '</svg>';
}
/* tanden som udkraget bjælke med Lewis-parablen */
function figTand(p) {
  var pts = [], y, k, x0 = 240, yt = 50, yb = 190, hw = 50;
  for (k = 0; k <= 20; k++) { y = yt + (yb - yt) * k / 20; pts.push((x0 - hw * Math.sqrt((y - yt) / (yb - yt))).toFixed(1) + ',' + y.toFixed(1)); }
  var left = pts.join(' ');
  pts = [];
  for (k = 0; k <= 20; k++) { y = yt + (yb - yt) * k / 20; pts.push((x0 + hw * Math.sqrt((y - yt) / (yb - yt))).toFixed(1) + ',' + y.toFixed(1)); }
  var right = pts.join(' ');
  return SV + defs(p) +
    '<rect x="120" y="190" width="240" height="40" fill="#eef6fc" stroke="#14202d" stroke-width="2"/>' +
    '<path d="M190 190 L222 50 L258 50 L290 190 z" fill="#f6f9fc" stroke="#14202d" stroke-width="2"/>' +
    '<polyline points="' + left + '" fill="none" stroke="#0a7fc2" stroke-width="1.8" stroke-dasharray="5 4"/><polyline points="' + right + '" fill="none" stroke="#0a7fc2" stroke-width="1.8" stroke-dasharray="5 4"/>' +
    '<line x1="190" y1="190" x2="290" y2="190" stroke="#14202d" stroke-width="2.5"/>' +
    '<line x1="400" y1="50" x2="262" y2="50" stroke="#d63a3a" stroke-width="3" marker-end="url(#' + p + 'k)"/><text x="410" y="46" fill="#d63a3a">W<tspan font-size="11" dy="3">t</tspan></text>' +
    '<line x1="320" y1="50" x2="320" y2="190" stroke="#5a6b7d" stroke-width="1.3" marker-start="url(#' + p + 'm)" marker-end="url(#' + p + 'm)"/><text x="330" y="125" fill="#5a6b7d">l</text>' +
    '<line x1="190" y1="212" x2="290" y2="212" stroke="#5a6b7d" stroke-width="1.3" marker-start="url(#' + p + 'm)" marker-end="url(#' + p + 'm)"/><text x="240" y="208" text-anchor="middle" fill="#5a6b7d" font-size="14">t</text>' +
    '<text x="150" y="110" text-anchor="middle" fill="#0a7fc2" font-size="13">Lewis-</text><text x="150" y="127" text-anchor="middle" fill="#0a7fc2" font-size="13">parabel</text>' +
    '<text x="372" y="168" fill="#14202d" font-size="13">træk</text><text x="68" y="168" fill="#14202d" font-size="13">tryk</text>' +
    '<text x="240" y="252" text-anchor="middle" fill="#5a6b7d" font-size="13">b = tandbredde (ind i papiret)</text>' +
    '</svg>';
}

TEMA[4] = {
  kort: 'Lewis',
  titel: 'Tandhjul og Lewis',
  under: 'Fra modul og tandtal til delediameter, udveksling og tangentialkraft, og videre til bøjespændingen i tandfoden med Lewis\' ligning.',
  formler: [
    [r`m=\dfrac{d}{N},\qquad p_c=\pi m`, 'Modul og deling: delediameter pr. tand'],
    [r`g_r=\dfrac{\omega_p}{\omega_g}=\dfrac{d_g}{d_p}=\dfrac{N_g}{N_p}`, 'Udveksling'],
    [r`c_d=\dfrac{d_p+d_g}{2}`, 'Akselafstand'],
    [r`P=T\omega,\qquad W_t=\dfrac{2T}{d}`, 'Effekt, moment og tangentialkraft'],
    [r`W=\dfrac{W_t}{\cos\phi},\qquad W_r=W_t\tan\phi`, 'Tandkraften deles i tangential og radial del'],
    [r`\sigma_b=\dfrac{W_t}{b\,m\,Y}`, 'Lewis\' bøjespænding i tandfoden'],
    [r`Y=\dfrac{2x}{3m}\ \Rightarrow\ x=\tfrac32 Ym`, 'Formfaktoren Y afhænger kun af tandens form']],
  opg: [

/* ---------------- 1 ---------------- */
{ lvl: 1, titel: 'Størrelsen på en tand: modul og delediameter',
  tekst: [r`Et tandhjul i en tandhjulspumpe har $N=25$ tænder og modulet $m=3\ \text{mm}$.`, r`Find delediameteren $d$ og delingen $p_c$ (afstanden mellem to tænder målt på delecirklen).`],
  calc: function () { var N = 25, m = 3e-3; return { d: m * N, pc: PI * m }; },
  svar: [{ k: 'd', lbl: r`$d$`, u: 'mm' }, { k: 'pc', lbl: r`$p_c$`, u: 'mm' }],
  hint: 'Tænk på en lineal: modulet fortæller, hvor mange millimeter af delediameteren hver tand "fylder". Så er diameteren bare modul gange antal tænder.',
  los: [
    { h: 'Hvad er modulet?', f: 'm5_MOD',
      hv: r`Modulet er tandens størrelsesmål. Som en skostørrelse: modul 3 betyder, at hver tand fylder 3 mm af delediameteren. Har hjulet 25 tænder, fylder de tilsammen 25 gange så meget. Her er $m$ modulet, $d$ delediameteren (den tænkte cirkel, hvor to hjul ruller på hinanden) og $N$ antal tænder.`,
      s: r`Vi vender formlen om: $m=d/N \Rightarrow d=mN$. $$d=3\ \text{mm}\cdot25=«d|mm»\ \text{mm}$$`,
      r: 'Isolér d: gang begge sider med N, så forsvinder N i nævneren på højre side.',
      n: 'Tjek: delediameteren ligger mellem rodcirklen og tandspidserne, så den er ikke hjulets yderdiameter.' },
    { h: 'Delingen: afstanden fra tand til tand', f: 'm5_PC',
      hv: r`Delecirklens omkreds er $\pi d$. Den skal rumme $N$ tænder, så hver tand får stykket $\pi d/N$. Og $d/N$ er netop modulet, så $p_c=\pi m$.`,
      s: r`$$p_c=\pi m=\pi\cdot3\ \text{mm}=«pc|mm:4»\ \text{mm}$$`,
      r: 'Omkreds = π · diameter. Dele omkredsen i N lige store stykker giver stykkets længde.',
      n: r`Tjek: $N\cdot p_c=25\cdot9{,}425=235{,}6\ \text{mm}=\pi d$. Det passer med omkredsen.` }]
},

/* ---------------- 2 ---------------- */
{ lvl: 1, titel: 'Udveksling: et lille drev på et stort hjul',
  tekst: [r`Et drev med $N_p=18$ tænder sidder på en motor, der kører $n_p=1500\ \text{omdr/min}$. Det driver et hjul med $N_g=54$ tænder. Begge har modulet $m=2{,}5\ \text{mm}$.`, r`Find udvekslingen $g_r$, hjulets omdrejningstal $n_g$ og akselafstanden $c_d$.`],
  fig: function () { return figHjul('m5o2'); },
  calc: function () { var Np = 18, Ng = 54, m = 2.5e-3, wp = 1500 * 2 * PI / 60;
    var g = Ng / Np, dp = m * Np, dg = m * Ng; return { g: g, ng: 1500 * 2 * PI / 60 / g, cd: (dp + dg) / 2, dp: dp, dg: dg }; },
  svar: [{ k: 'g', lbl: r`$g_r$`, u: '' }, { k: 'ng', lbl: r`$n_g$`, u: 'omdr/min' }, { k: 'cd', lbl: r`$c_d$`, u: 'mm' }],
  hint: 'Som gearskift på en cykel: få tænder på det drivende hjul og mange på det drevne giver langsom, men kraftig rotation. Antal tænder er omvendt proportionalt med omdrejningerne.',
  los: [
    { h: 'Udvekslingen ud fra tandtal', f: 'm5_UDV',
      hv: r`Tænderne griber ind i hinanden, så for hver tand, drevet flytter, flytter hjulet også én tand. Derfor forholder omdrejningerne sig omvendt som tandtallene. $p$ står for drevet (pinion), $g$ for hjulet (gear).`,
      s: r`$$g_r=\frac{N_g}{N_p}=\frac{54}{18}=«g»$$`,
      r: 'Et forhold er en division: større tal i tælleren giver en udveksling over 1.' },
    { h: 'Hjulets omdrejningstal', f: 'm5_UDV',
      hv: r`Samme formel, men nu med vinkelhastighederne: $g_r=\omega_p/\omega_g$. Omdrejningstal og vinkelhastighed er proportionale ($\omega=2\pi n/60$), så faktoren $2\pi/60$ forkortes væk, og vi kan regne direkte med omdr/min.`,
      s: r`$$n_g=\frac{n_p}{g_r}=\frac{1500}{3}=«ng|omdr/min:4»\ \text{omdr/min}$$`,
      r: r`Isolér $\omega_g$: gang med $\omega_g$ og divider med $g_r$.`,
      n: 'Tjek: hjulet er det store, så det drejer langsommere end drevet. 500 er under 1500.' },
    { h: 'Akselafstanden', f: ['m5_MOD', 'm5_CD'],
      hv: r`Delecirklerne rører hinanden i ét punkt, så afstanden mellem akslerne er de to radier lagt sammen, altså middelværdien af de to diametre. Diametrene finder vi med $d=mN$.`,
      s: r`$d_p=2{,}5\cdot18=«dp|mm»\ \text{mm}$ og $d_g=2{,}5\cdot54=«dg|mm»\ \text{mm}$. $$c_d=\frac{d_p+d_g}{2}=\frac{45+135}{2}=«cd|mm»\ \text{mm}$$`,
      r: 'Gennemsnit af to tal: læg dem sammen og divider med 2.',
      n: r`Tjek: $d_g/d_p=135/45=3=g_r$. Samme modul gør, at diameterforholdet er lig tandtalsforholdet.` }]
},

/* ---------------- 3 ---------------- */
{ lvl: 1, titel: 'Fra moment til kraft på tanden',
  tekst: [r`Et tandhjul med $N=24$ tænder og modulet $m=2{,}5\ \text{mm}$ overfører et moment $T=48\ \text{N}\cdot\text{m}$.`, r`Find delediameteren $d$ og tangentialkraften $W_t$ på tanden.`],
  fig: function () { return figMoment('m5o3'); },
  calc: function () { var N = 24, m = 2.5e-3, T = 48; var d = m * N; return { d: d, Wt: 2 * T / d }; },
  svar: [{ k: 'd', lbl: r`$d$`, u: 'mm' }, { k: 'Wt', lbl: r`$W_t$`, u: 'N' }],
  hint: 'Som en skruenøgle: moment = kraft · arm. Tanden skubber med armen d/2 fra akslen.',
  los: [
    { h: 'Delediameteren', f: 'm5_MOD',
      hv: r`Tandkraften angriber på delecirklen, så armen til akslen er delecirklens radius. Den finder vi først. $m$ er modulet, $N$ antal tænder.`,
      s: r`$$d=mN=2{,}5\ \text{mm}\cdot24=«d|mm»\ \text{mm}=«d|m:3»\ \text{m}$$`,
      r: 'Enhedsomregning mm → m: del med 1000.' },
    { h: 'Tangentialkraften', f: 'm5_MOM',
      hv: r`Tandkraften har en komposant $W_t$ vinkelret på radius (tangentielt). Kun den giver et moment om akslen. Momentet er kraft gange arm, og armen er $d/2$. $T$ er momentet, $W_t$ den tangentielle kraft.`,
      s: r`Vi isolerer $W_t$: $$W_t=\frac{2T}{d}=\frac{2\cdot48\ \text{N}\cdot\text{m}}{0{,}060\ \text{m}}=«Wt|N:4»\ \text{N}$$`,
      r: r`Isolér $W_t$ i $T=W_t\,d/2$: gang med 2 og divider med $d$.`,
      n: 'Tjek: enheden N·m / m = N. En kraft på 1,6 kN på en tand er rimelig for 48 N·m på et lille hjul.' }]
},

/* ---------------- 4 ---------------- */
{ lvl: 2, titel: 'Fra motoreffekt til tandkraft',
  tekst: [r`En motor yder $P=7{,}5\ \text{kW}$ ved $n=1440\ \text{omdr/min}$ til et drev med delediameter $d=90\ \text{mm}$. Indgrebsvinklen er $\phi=20^\circ$.`, r`Find momentet $T$, tangentialkraften $W_t$, den samlede tandkraft $W$ og radialkraften $W_r$.`],
  fig: function () { return figMoment('m5o4'); },
  calc: function () { var P = 7500, w = 1440 * 2 * PI / 60, d = 0.09; var T = P / w, Wt = 2 * T / d;
    return { w: w, T: T, Wt: Wt, W: Wt / C20, Wr: Wt * D20 }; },
  svar: [{ k: 'T', lbl: r`$T$`, u: 'N·m' }, { k: 'Wt', lbl: r`$W_t$`, u: 'N' }, { k: 'W', lbl: r`$W$`, u: 'N' }, { k: 'Wr', lbl: r`$W_r$`, u: 'N' }],
  hint: 'Effekt er moment gange hastighed. Først omregner du omdrejninger pr. minut til radianer pr. sekund, så er resten kendte klodser.',
  los: [
    { h: 'Vinkelhastigheden i SI-enheder', f: 'm5_EFF',
      hv: r`Effektformlen kræver rad/s. En omdrejning er $2\pi$ rad, og et minut er 60 s. $n$ er omdr/min, $\omega$ vinkelhastigheden.`,
      s: r`$$\omega=\frac{2\pi n}{60}=\frac{2\pi\cdot1440}{60}=«w|rad/s:4»\ \text{rad/s}$$`,
      r: 'Enhedsomregning: omdr/min → rad/s ved at gange med 2π/60.' },
    { h: 'Momentet', f: 'm5_EFF',
      hv: r`Effekt er det arbejde, der leveres pr. sekund: moment gange vinkelhastighed. Vi kender $P$ og $\omega$ og mangler $T$.`,
      s: r`$P=7500\ \text{W}$. $$T=\frac{P}{\omega}=\frac{7500}{150{,}8}=«T|N·m:4»\ \text{N}\cdot\text{m}$$`,
      r: 'Isolér T: divider begge sider med ω. Enhed: W/(rad/s) = N·m.' },
    { h: 'Tangentialkraften', f: 'm5_MOM',
      hv: r`Momentet skal bæres af tandkraftens tangentielle komposant på armen $d/2=0{,}045$ m.`,
      s: r`$$W_t=\frac{2T}{d}=\frac{2\cdot«T|N·m:4»}{0{,}090}=«Wt|N:4»\ \text{N}$$`,
      r: r`Isolér $W_t$ i $T=W_t d/2$.` },
    { h: 'Den samlede kraft og radialkraften', f: ['m5_W', 'm5_WR'],
      hv: r`Kraften mellem tænderne virker langs indgrebslinjen, som hælder $\phi=20^\circ$ i forhold til tangenten. $W_t$ er den vandrette (tangentielle) del, $W_r$ den del, der skubber hjulene fra hinanden. Trekanten $W_t$, $W_r$, $W$ er retvinklet.`,
      s: r`$$W=\frac{W_t}{\cos20^\circ}=\frac{«Wt|N:4»}{0{,}9397}=«W|N:4»\ \text{N}$$ $$W_r=W_t\tan20^\circ=«Wt|N:4»\cdot0{,}3640=«Wr|N:4»\ \text{N}$$`,
      r: 'Retvinklet trekant: hosliggende katete = hypotenuse · cos, modstående katete = hosliggende · tan.',
      n: r`Tjek: $W>W_t$ (hypotenusen er længst), og $W_r$ er ca. 36 % af $W_t$. Lewis bruger kun $W_t$, ikke $W$.` }]
},

/* ---------------- 5 ---------------- */
{ lvl: 2, titel: 'Bøjespændingen i tanden (Lewis)',
  tekst: [r`En tand på et hjul med modulet $m=3\ \text{mm}$ og tandbredden $b=30\ \text{mm}$ bærer tangentialkraften $W_t=2000\ \text{N}$. Lewis-formfaktoren er opgivet til $Y=0{,}29$ (20° indgrebsvinkel, 15 tænder).`, r`Find bøjespændingen $\sigma_b$ i tandfoden og tandens "effektive bøjningsareal" $b\,m\,Y$.`],
  fig: function () { return figTand('m5o5'); },
  calc: function () { var Wt = 2000, b = 0.030, m = 3e-3, Y = 0.29; return { A: b * m * Y, sig: Wt / (b * m * Y) }; },
  svar: [{ k: 'sig', lbl: r`$\sigma_b$`, u: 'MPa' }, { k: 'A', lbl: r`$b\,m\,Y$`, u: 'mm²' }],
  hint: 'Tænk på tommelfingeren, du presser mod en bordkant: den knækker ved roden. Tanden er en kort, tyk udkraget bjælke, og Lewis samler dens form i ét tal, Y.',
  los: [
    { h: 'Tanden er en udkraget bjælke', f: 'm5_BEJ',
      hv: r`Tanden sidder fast i hjulets krop og får en kraft i spidsen. Det er en udkraget bjælke, hvor spændingen er størst i tandfoden (se figuren: træk på den ene side, tryk på den anden). Her er $W_t$ kraften, $l$ armen, $t$ tykkelsen af foden og $b_w$ tandbredden. Vi kender hverken $l$ eller $t$, og det klarer Lewis for os i næste trin.`,
      s: r`Formlen $\sigma_b=Mc/I=6W_tl/(b_wt^2)$ er bjælkeformlen fra spørgsmål 3 på et rektangulært snit $b\times t$.` },
    { h: 'Lewis\' ligning: formen samlet i Y', f: ['m5_LEW', 'm5_PD'],
      hv: r`Lewis indskriver en parabel i tanden og erstatter $l/t^2$ med $1/(4x)$. Ganger man med $m/m$, står tandens form samlet i $Y=2x/(3m)$, og modulet står alene. Så skal vi kun kende kraft, bredde, modul og $Y$. Bogen skriver $p_d=1/m$; vi bruger modulet.`,
      s: r`$b\,m\,Y=30\cdot3\cdot0{,}29=«A|mm²:4»\ \text{mm}^2$. $$\sigma_b=\frac{W_t}{b\,m\,Y}=\frac{2000\ \text{N}}{26{,}1\ \text{mm}^2}=«sig|MPa:4»\ \text{MPa}$$`,
      r: 'Enheder: N/mm² er det samme som MPa, så vi kan regne direkte i mm og N.',
      n: r`Tjek: $Y$ er dimensionsløs, og nævneren er et areal. Vi dividerer en kraft med et areal og får en spænding.` }]
},

/* ---------------- 6 ---------------- */
{ lvl: 2, titel: 'Fra udveksling til tandtal og akselafstand',
  tekst: [r`Et drev med $N_p=20$ tænder og modulet $m=4\ \text{mm}$ skal drive et hjul med udvekslingen $g_r=3{,}5$. Drevet kører $1400\ \text{omdr/min}$.`, r`Find hjulets tandtal $N_g$, dets delediameter $d_g$, akselafstanden $c_d$ og hjulets omdrejningstal $n_g$.`],
  fig: function () { return figHjul('m5o6'); },
  calc: function () { var Np = 20, m = 4e-3, g = 3.5; var Ng = Np * g, dp = m * Np, dg = m * Ng;
    return { Ng: Ng, dg: dg, cd: (dp + dg) / 2, ng: 1400 * 2 * PI / 60 / g, dp: dp }; },
  svar: [{ k: 'Ng', lbl: r`$N_g$`, u: '' }, { k: 'dg', lbl: r`$d_g$`, u: 'mm' }, { k: 'cd', lbl: r`$c_d$`, u: 'mm' }, { k: 'ng', lbl: r`$n_g$`, u: 'omdr/min' }],
  hint: 'To hjul kan kun gribe ind i hinanden, hvis tænderne har samme størrelse, altså samme modul. Så passer hjulets tandtal og diameter direkte til udvekslingen.',
  los: [
    { h: 'Tandtallet på hjulet', f: 'm5_UDV',
      hv: r`Udvekslingen er forholdet mellem tandtallene (drev $p$, hjul $g$). Vi kender $g_r$ og $N_p$ og mangler $N_g$. Et tandtal skal være et helt tal, så kontrollér det.`,
      s: r`$$N_g=g_r\,N_p=3{,}5\cdot20=«Ng»$$`,
      r: r`Isolér $N_g$: gang begge sider med $N_p$.`,
      n: 'Tjek: 70 er et helt tal, så udvekslingen kan lade sig gøre med hele tænder.' },
    { h: 'Delediametrene', f: 'm5_MOD',
      hv: r`Begge hjul har samme modul (ellers kan de ikke gribe ind i hinanden), så $d=mN$ gælder for dem begge.`,
      s: r`$d_p=4\cdot20=«dp|mm»\ \text{mm}$. $$d_g=4\cdot70=«dg|mm»\ \text{mm}$$` },
    { h: 'Akselafstanden', f: 'm5_CD',
      hv: 'Delecirklerne rører hinanden, så akslerne ligger i en afstand af summen af de to radier.',
      s: r`$$c_d=\frac{d_p+d_g}{2}=\frac{80+280}{2}=«cd|mm»\ \text{mm}$$`,
      r: 'Gennemsnit af de to diametre = summen af de to radier.' },
    { h: 'Hjulets omdrejningstal', f: 'm5_UDV',
      hv: r`Samme udveksling, nu på hastigheder: $g_r=\omega_p/\omega_g$.`,
      s: r`$$n_g=\frac{n_p}{g_r}=\frac{1400}{3{,}5}=«ng|omdr/min:4»\ \text{omdr/min}$$`,
      n: 'Tjek: hjulet er større, så det drejer langsommere.' }]
},

/* ---------------- 7 ---------------- */
{ lvl: 2, titel: 'Omvendt: hvor meget må hjulet overføre?',
  tekst: [r`Et hjul har modulet $m=5\ \text{mm}$, tandbredden $b=50\ \text{mm}$, $N=22$ tænder og $Y=0{,}33$. Bøjespændingen i tanden må højst være $\sigma_{tilladt}=120\ \text{MPa}$. Hjulet kører $750\ \text{omdr/min}$.`, r`Find den største tangentialkraft $W_{t,maks}$, det største moment $T_{maks}$ og den største effekt $P_{maks}$, som hjulet kan overføre.`],
  fig: function () { return figTand('m5o7'); },
  calc: function () { var m = 5e-3, b = 0.05, N = 22, Y = 0.33, s = 120e6; var Wt = s * b * m * Y, d = m * N, T = Wt * d / 2, w = 750 * 2 * PI / 60;
    return { Wt: Wt, d: d, T: T, P: T * w, w: w }; },
  svar: [{ k: 'Wt', lbl: r`$W_{t,maks}$`, u: 'kN' }, { k: 'T', lbl: r`$T_{maks}$`, u: 'N·m' }, { k: 'P', lbl: r`$P_{maks}$`, u: 'kW' }],
  hint: 'Gå baglæns: sæt spændingen lig med grænsen og isolér kraften. Derefter kraft → moment → effekt, i modsat rækkefølge af normal regning.',
  los: [
    { h: 'Den største kraft ud fra Lewis', f: 'm5_LEW',
      hv: r`Lewis' ligning gælder lige så godt baglæns: når spændingen netop er på grænsen, er kraften den størst mulige. Vi kender $\sigma$, $b$, $m$ og $Y$ og isolerer $W_t$.`,
      s: r`$$W_{t,maks}=\sigma_{tilladt}\,b\,m\,Y=120\ \text{N/mm}^2\cdot50\cdot5\cdot0{,}33=«Wt|N:4»\ \text{N}=«Wt|kN»\ \text{kN}$$`,
      r: r`Isolér $W_t$ i $\sigma=W_t/(bmY)$: gang begge sider med $bmY$. 1 MPa = 1 N/mm².` },
    { h: 'Delediameter og moment', f: ['m5_MOD', 'm5_MOM'],
      hv: r`Kraften virker på delecirklen, så armen er $d/2$. Først diameteren, så momentet.`,
      s: r`$d=mN=5\cdot22=«d|mm»\ \text{mm}$. $$T_{maks}=W_{t,maks}\,\frac d2=«Wt|N:4»\cdot0{,}055\ \text{m}=«T|N·m:4»\ \text{N}\cdot\text{m}$$`,
      r: 'Enhedsomregning: 110 mm = 0,110 m, så d/2 = 0,055 m.' },
    { h: 'Effekten', f: 'm5_EFF',
      hv: r`Ved $750\ \text{omdr/min}$ er $\omega=2\pi\cdot750/60=«w|rad/s:4»\ \text{rad/s}$. Effekt er moment gange vinkelhastighed.`,
      s: r`$$P_{maks}=T_{maks}\,\omega=«T|N·m:4»\cdot«w|rad/s:4»=«P|kW:4»\ \text{kW}$$`,
      n: 'Tjek: samme hjul og samme tand kan overføre dobbelt så meget effekt ved dobbelt omdrejningstal. Grænsen er kraften, ikke effekten.' }]
},

/* ---------------- 8 ---------------- */
{ lvl: 3, titel: 'Motor, drev og hjul: hvem er svagest?',
  tekst: [r`En motor yder $P=11\ \text{kW}$ ved $960\ \text{omdr/min}$ til et drev med $N_p=22$ tænder. Det driver et hjul med $N_g=66$ tænder. Modul $m=3\ \text{mm}$, tandbredde $b=35\ \text{mm}$. Opgivne formfaktorer: $Y_p=0{,}33$ (drev) og $Y_g=0{,}40$ (hjul).`, r`Find udvekslingen $g_r$, hjulets omdrejningstal $n_g$, tangentialkraften $W_t$ og bøjespændingerne $\sigma_p$ i drevet og $\sigma_g$ i hjulet.`],
  fig: function () { return figHjul('m5o8'); },
  calc: function () { var P = 11000, n = 960, Np = 22, Ng = 66, m = 3e-3, b = 0.035, Yp = 0.33, Yg = 0.40;
    var g = Ng / Np, w = n * 2 * PI / 60, T = P / w, dp = m * Np, Wt = 2 * T / dp;
    return { g: g, ng: w / g, w: w, T: T, dp: dp, Wt: Wt, sp: Wt / (b * m * Yp), sg: Wt / (b * m * Yg), Tg: T * g }; },
  svar: [{ k: 'g', lbl: r`$g_r$`, u: '' }, { k: 'ng', lbl: r`$n_g$`, u: 'omdr/min' }, { k: 'Wt', lbl: r`$W_t$`, u: 'kN' }, { k: 'sp', lbl: r`$\sigma_p$`, u: 'MPa' }, { k: 'sg', lbl: r`$\sigma_g$`, u: 'MPa' }],
  hint: 'Den samme kraft går gennem begge tænder (de rører hinanden). Så er det den tand med den laveste formfaktor, der får den højeste spænding. Det er næsten altid det lille drev.',
  los: [
    { h: 'Udveksling og hjulets hastighed', f: 'm5_UDV',
      hv: r`Tandtal og omdrejninger forholder sig omvendt. Drev $p$, hjul $g$.`,
      s: r`$$g_r=\frac{N_g}{N_p}=\frac{66}{22}=«g»,\qquad n_g=\frac{n_p}{g_r}=\frac{960}{3}=«ng|omdr/min:4»\ \text{omdr/min}$$` },
    { h: 'Moment på drevet', f: 'm5_EFF',
      hv: r`Motoren leverer effekten til drevets aksel. Vi starter med vinkelhastigheden i rad/s og finder derefter momentet.`,
      s: r`$\omega_p=2\pi\cdot960/60=«w|rad/s:4»\ \text{rad/s}$. $$T_p=\frac{P}{\omega_p}=\frac{11000}{100{,}5}=«T|N·m:4»\ \text{N}\cdot\text{m}$$`,
      r: r`Isolér $T$ i $P=T\omega$.` },
    { h: 'Tangentialkraften mellem tænderne', f: ['m5_MOD', 'm5_MOM'],
      hv: r`Kraften på tanden virker på delecirklen. Drevets delediameter er $d_p=mN_p$, og momentet bæres på armen $d_p/2$. Kraften er den samme på drevets og hjulets tand (aktion og reaktion), så vi behøver kun at regne den én gang.`,
      s: r`$d_p=3\cdot22=«dp|mm»\ \text{mm}$. $$W_t=\frac{2T_p}{d_p}=\frac{2\cdot«T|N·m:4»}{0{,}066}=«Wt|N:4»\ \text{N}$$`,
      n: 'Tjek: for hjulet bliver momentet 3 gange så stort, men armen er også 3 gange så lang. Kraften er den samme.' },
    { h: 'Bøjespænding i drevets tand og i hjulets tand', f: 'm5_LEW',
      hv: r`Lewis' ligning bruges på hver tand for sig. $W_t$, $b$ og $m$ er ens; kun formfaktoren $Y$ er forskellig, fordi tandformen afhænger af tandtallet.`,
      s: [r`$$\sigma_p=\frac{W_t}{b\,m\,Y_p}=\frac{«Wt|N:4»}{35\cdot3\cdot0{,}33}=«sp|MPa:4»\ \text{MPa}$$`, r`$$\sigma_g=\frac{W_t}{b\,m\,Y_g}=\frac{«Wt|N:4»}{35\cdot3\cdot0{,}40}=«sg|MPa:4»\ \text{MPa}$$`],
      n: 'Konklusion: drevet har få tænder, smal tandfod og lavt Y, så det har den højeste spænding. Det er det lille hjul, der er kritisk i bøjning.' }]
},

/* ---------------- 9 ---------------- */
{ lvl: 3, titel: 'Vælg modulet',
  tekst: [r`Et drev med $N=20$ tænder ($Y=0{,}32$) skal overføre $T=120\ \text{N}\cdot\text{m}$. Tandbredden vælges som $b=10\,m$. Bøjespændingen må højst være $\sigma_{tilladt}=90\ \text{MPa}$. Standardmoduler (mm): 1; 1,25; 1,5; 2; 2,5; 3; 4; 5; 6; 8; 10.`, r`Find det mindste modul $m_{min}$, som opfylder kravet, det nærmeste standardmodul $m_{std}$ derover og bøjespændingen $\sigma_{std}$ med $m_{std}$.`],
  fig: function () { return figTand('m5o9'); },
  calc: function () { var N = 20, Y = 0.32, T = 120, s = 90e6;
    var mmin = Math.cbrt(2 * T / (10 * N * Y * s));
    var std = [1, 1.25, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].map(function (x) { return x * 1e-3; });
    var ms = std.filter(function (x) { return x >= mmin; })[0];
    var d = ms * N, b = 10 * ms, Wt = 2 * T / d;
    return { mmin: mmin, ms: ms, d: d, b: b, Wt: Wt, sig: Wt / (b * ms * Y) }; },
  svar: [{ k: 'mmin', lbl: r`$m_{min}$`, u: 'mm' }, { k: 'ms', lbl: r`$m_{std}$`, u: 'mm' }, { k: 'sig', lbl: r`$\sigma_{std}$`, u: 'MPa' }],
  hint: 'Modulet står både i kraften (via d = mN) og i Lewis\' nævner (b m Y med b = 10m). Det betyder, at spændingen falder med modulet i tredje potens. Så kan modulet isoleres med en tredjerod.',
  los: [
    { h: 'Skriv spændingen som en funktion af modulet', f: ['m5_MOM', 'm5_MOD', 'm5_LEW'],
      hv: r`Momentet er givet, ikke kraften, og kraften afhænger af modulet via $d=mN$. Vi sætter alt ind i Lewis og ser, hvad der er tilbage.`,
      s: r`$W_t=\dfrac{2T}{d}=\dfrac{2T}{mN}$ og $b=10m$. $$\sigma_b=\frac{W_t}{b\,m\,Y}=\frac{2T/(mN)}{10m\cdot m\cdot Y}=\frac{2T}{10\,N\,Y\,m^3}$$`,
      r: 'Samle potenser: m i nævneren fra W_t, og m · m fra b m, giver m·m·m = m³.' },
    { h: 'Isolér modulet og tag tredjeroden',
      hv: 'Grænsen svarer til, at spændingen netop er lig det tilladte. Større modul giver lavere spænding, så vi leder efter det mindste modul.',
      s: r`$$m^3=\frac{2T}{10\,N\,Y\,\sigma_{tilladt}}=\frac{2\cdot120\ \text{N}\cdot\text{m}}{10\cdot20\cdot0{,}32\cdot90\cdot10^6\ \text{Pa}}\quad\Rightarrow\quad m_{min}=\sqrt[3]{\cdots}=«mmin|mm:4»\ \text{mm}$$`,
      r: 'Isolér m³ ved at gange med m³ og dividere med σ. Tag så tredjeroden på begge sider. Enheder: N·m/Pa = m³.' },
    { h: 'Vælg standardmodul og kontrollér', f: ['m5_MOD', 'm5_MOM', 'm5_LEW'],
      hv: r`Modulet skal være et standardmodul (værktøjerne findes kun i bestemte størrelser), og det skal være mindst $m_{min}$. Det næste i rækken er $m_{std}=«ms|mm»$ mm. Med det regner vi spændingen igennem som normalt.`,
      s: r`$d=mN=«ms|mm»\cdot20=«d|mm»\ \text{mm}$, $b=10m=«b|mm»\ \text{mm}$. $$W_t=\frac{2T}{d}=\frac{2\cdot120}{0{,}080}=«Wt|N:4»\ \text{N},\qquad \sigma_{std}=\frac{W_t}{b\,m\,Y}=\frac{«Wt|N:4»}{40\cdot4\cdot0{,}32}=«sig|MPa:4»\ \text{MPa}$$`,
      n: 'Tjek: spændingen er under 90 MPa, så standardmodulet opfylder kravet. Det er lavere end grænsen, fordi vi rundede modulet op.' }]
},

/* ---------------- 10 · eksamens-tvilling ---------------- */
{ lvl: 3, eks: true, titel: 'Eksamen: Lewis-designopgave',
  tekst: [r`Et cylindrisk tandhjul med modul $m=5\ \text{mm}$, tandbredde $b=50\ \text{mm}$ og 24 tænder overfører en tangentialkraft $W_t=2400\ \text{N}$. Lewis-formfaktoren er $Y=0{,}337$.`, r`Beregn tandens bøjespænding $\sigma_b$. Find også delediameteren $d$, delingen $p_c$ og det overførte moment $T$.`],
  fig: function () { return figTand('m5o10'); },
  calc: function () { var m = 5e-3, b = 0.05, N = 24, Wt = 2400, Y = 0.337;
    var d = m * N, x = 1.5 * Y * m, l = 2.25 * m, t = 2 * Math.sqrt(l * x);
    return { d: d, pc: PI * m, T: Wt * d / 2, A: b * m * Y, sig: Wt / (b * m * Y), x: x, l: l, t: t, sigb: 6 * Wt * l / (b * t * t) }; },
  svar: [{ k: 'd', lbl: r`$d$`, u: 'mm' }, { k: 'pc', lbl: r`$p_c$`, u: 'mm' }, { k: 'T', lbl: r`$T$`, u: 'N·m' }, { k: 'sig', lbl: r`$\sigma_b$`, u: 'MPa' }],
  hint: 'Samme gang som til eksamen: først geometrien (d, p, moment), så Lewis med de opgivne tal, til sidst en kontrol med bjælkeformlen.',
  los: [
    { h: 'Geometri: delediameter og deling', f: ['m5_MOD', 'm5_PC'],
      hv: r`Modulet er tandens størrelse. Med antal tænder $N=24$ kan vi finde delecirklens diameter og afstanden mellem tænderne. $m$ er modulet, $d$ delediameteren, $p_c$ delingen.`,
      s: r`$$d=mN=5\cdot24=«d|mm»\ \text{mm},\qquad p_c=\pi m=\pi\cdot5=«pc|mm:4»\ \text{mm}$$`,
      r: 'Isolér d: gang med N. Delingen er omkredsen delt med antal tænder.' },
    { h: 'Det overførte moment', f: 'm5_MOM',
      hv: r`Tangentialkraften angriber på delecirklen i afstanden $d/2$ fra akslen. Kraft gange arm er momentet.`,
      s: r`$$T=W_t\,\frac d2=2400\ \text{N}\cdot0{,}060\ \text{m}=«T|N·m:4»\ \text{N}\cdot\text{m}$$`,
      n: 'Tjek: N · m = N·m. Momentet er det, der skal bæres af akslen.' },
    { h: 'Lewis\' ligning', f: ['m5_LEW', 'm5_PD'],
      hv: r`Tanden er en udkraget bjælke. Lewis samler tandens form i $Y$, som er opgivet, så spændingen i tandfoden findes ved én indsætning. Vi bruger den tangentielle kraft $W_t$ (ikke den samlede $W$), og $b$ er tandbredden langs akslen, ikke tandens tykkelse.`,
      s: r`$b\,m\,Y=50\cdot5\cdot0{,}337=«A|mm²:4»\ \text{mm}^2$. $$\sigma_b=\frac{W_t}{b\,m\,Y}=\frac{2400}{50\cdot5\cdot0{,}337}=\frac{2400}{«A|mm²:4»}=«sig|MPa:4»\ \text{MPa}$$`,
      r: 'Enheder: N/mm² = MPa. Nævneren er et areal i mm².',
      n: r`Det er en nominel spænding. Dynamikfaktor, kærvvirkning og overlast ($K_v$, $K_o$ osv.) er ikke med.` },
    { h: 'Kontrol: hvad svarer Y til i geometri?', f: ['m5_Y', 'm5_PAR', 'm5_BEJ'],
      hv: r`Hvis Lewis er rigtig, skal bjælkeformlen give samme tal, når vi oversætter $Y$ tilbage til tandens mål. $Y$ fortæller $x$, og parablen forbinder $x$, $l$ og $t$. Med armen $l\approx2{,}25\,m$ (tandhøjden, lasten i spidsen).`,
      s: r`$x=\tfrac32 Ym=1{,}5\cdot0{,}337\cdot5=«x|mm:4»\ \text{mm}$, $l=2{,}25\cdot5=«l|mm:4»\ \text{mm}$. Af $l=t^2/(4x)$ fås $t=2\sqrt{lx}=«t|mm:4»\ \text{mm}$. $$\sigma_b=\frac{6W_tl}{b\,t^2}=\frac{6\cdot2400\cdot«l|mm:4»}{50\cdot«t|mm:4»^2}=«sigb|MPa:4»\ \text{MPa}$$`,
      r: r`Isolér $t$ i $l=t^2/(4x)$: $t^2=4lx$, kvadratrod på begge sider.`,
      n: 'Samme tal som før: Lewis er bjælkeformlen, bare skrevet med modul og formfaktor.' }]
}

  ]
};
})();
