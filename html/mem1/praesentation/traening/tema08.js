/* tema08.js · MEM1 tema 8: Lamelkobling (konstant tryk og konstant slid). 10 opgaver (3 let, 4 mellem, 3 svær), nr. 10 er eksamens-tvilling. */
(function () {
'use strict';
var r = String.raw, PI = Math.PI;

/* formler brugt i løsningerne: [tex, navn, bogreference]. Bog: Hamrock, Fundamentals of Machine Elements, kap. 18 */
Object.assign(FORM, {
  m8_RING: [r`dA=(r\,d\theta)\,dr,\qquad dP=p\,dA=p\,r\,d\theta\,dr`, 'Ringelement: areal og normalkraft', '(18.3)–(18.4) s. 522'],
  m8_TINT: [r`T=\int r\,dF=\int\mu r\,dP=\iint \mu\,p\,r^2\,dr\,d\theta`, 'Moment som sum af friktionskraft gange arm', '(18.5) s. 522'],
  m8_PP:   [r`P_p=\pi p_o\,(r_o^2-r_i^2)`, 'Aksialkraft ved konstant tryk', '(18.6) s. 522'],
  m8_TP:   [r`T_p=\dfrac{2\pi\mu p_o}{3}\,(r_o^3-r_i^3)=\dfrac{2\mu P_p\,(r_o^3-r_i^3)}{3\,(r_o^2-r_i^2)}`, 'Moment ved konstant tryk', '(18.7) s. 522'],
  m8_PC:   [r`p=\dfrac{c}{r}`, 'Konstant slid: trykket er omvendt proportionalt med radius', '(18.9) s. 523'],
  m8_C:    [r`c=p_{max}\,r_i`, 'Konstanten c bestemmes ved inderradius', '(18.11) s. 523'],
  m8_PW:   [r`P_w=2\pi p_{max}\,r_i\,(r_o-r_i)`, 'Aksialkraft ved konstant slid', '(18.12) s. 523'],
  m8_TW:   [r`T_w=\pi\mu\,r_i\,p_{max}\,(r_o^2-r_i^2)`, 'Moment ved konstant slid, udtrykt med maks. tryk', '(18.14) s. 523'],
  m8_ARM:  [r`T_w=P_w\,r_m=\dfrac{\mu P_w\,(r_o+r_i)}{2}`, 'Moment ved konstant slid, udtrykt med kraften (middelradius)', '(18.15) s. 523'],
  m8_BETA: [r`\beta=\dfrac{r_i}{r_o}`, 'Radiusforhold', '(18.18) s. 524'],
  m8_TBW:  [r`\bar T_w=\dfrac{T_w}{2\mu P_w r_o}=\dfrac{1+\beta}{4}`, 'Dimensionsløst moment, konstant slid', '(18.16) s. 523'],
  m8_TBP:  [r`\bar T_p=\dfrac{T_p}{2\mu P_p r_o}=\dfrac{1-\beta^3}{3\,(1-\beta^2)}`, 'Dimensionsløst moment, konstant tryk', '(18.17) s. 523'],
  m8_N:    [r`T_{tot}=N\,T_{\text{én flade}}=N\,\mu\,F\,\dfrac{r_o+r_i}{2}`, 'N friktionsflader: samme kraft går gennem hele pakken (bogens faktor $\gamma$)', '(18.22) s. 524'],
  m8_PEFF: [r`P=T\,\omega,\qquad \omega=\dfrac{2\pi n}{60}`, 'Effekt, moment og omdrejningstal (n i omdr/min)', 'grundformel, jf. kap. 18 s. 522']
});

/* ---------- figurer ---------- */
/* ringformet friktionsflade set ovenfra. p = markerpræfiks, rm = tegn middelradius */
function mkRing(p, rm) {
  return '<svg viewBox="0 0 560 260" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">' +
    '<defs><marker id="' + p + 'pil" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#5a6b7d"/></marker></defs>' +
    '<circle cx="200" cy="130" r="105" fill="#eef6fc" stroke="#14202d" stroke-width="2"/>' +
    '<circle cx="200" cy="130" r="50" fill="#ffffff" stroke="#14202d" stroke-width="2"/>' +
    (rm ? '<circle cx="200" cy="130" r="77.5" fill="none" stroke="#0a7fc2" stroke-width="1.6" stroke-dasharray="6 4"/>' : '') +
    '<circle cx="200" cy="130" r="3" fill="#14202d"/>' +
    '<line x1="200" y1="130" x2="305" y2="130" stroke="#5a6b7d" stroke-width="1.4" marker-end="url(#' + p + 'pil)"/>' +
    '<line x1="200" y1="150" x2="250" y2="150" stroke="#5a6b7d" stroke-width="1.4" marker-end="url(#' + p + 'pil)"/>' +
    '<text x="224" y="180" font-size="15" fill="#14202d">r<tspan font-size="11" dy="3">i</tspan></text>' +
    '<text x="312" y="135" font-size="15" fill="#14202d">r<tspan font-size="11" dy="3">o</tspan></text>' +
    (rm ? '<text x="330" y="60" font-size="15" fill="#0a7fc2">stiplet: middelradius r<tspan font-size="11" dy="3">m</tspan></text>' : '') +
    '<text x="345" y="190" font-size="15" fill="#14202d">Aksialkraft F presser</text>' +
    '<text x="345" y="210" font-size="15" fill="#14202d">fladerne sammen</text>' +
    '<text x="345" y="150" font-size="15" fill="#14202d">(set langs akslen)</text>' +
    '</svg>';
}
/* lamelstak set fra siden: 4 staalplader, 3 belagte lameller, 6 friktionsflader */
var K = 1.8, X = function (x) { return Math.round(280 + (x - 214) * K); };
var FIG_STAK = '<svg viewBox="0 0 560 260" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">' +
  '<defs><marker id="m8o2pil" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#d63a3a"/></marker></defs>' +
  [140, 184, 228, 272].map(function (x) { return '<rect x="' + X(x) + '" y="60" width="' + (16 * K) + '" height="120" fill="#f6f9fc" stroke="#14202d" stroke-width="2"/>'; }).join('') +
  [156, 200, 244].map(function (x) { return '<rect x="' + X(x) + '" y="72" width="' + (28 * K) + '" height="96" fill="#cfe6f7" stroke="#14202d" stroke-width="2"/>'; }).join('') +
  [156, 184, 200, 228, 244, 272].map(function (x, i) { return '<circle cx="' + X(x) + '" cy="212" r="11" fill="#fff" stroke="#5a6b7d" stroke-width="1.2"/><text x="' + X(x) + '" y="217" font-size="13" text-anchor="middle" fill="#14202d">' + (i + 1) + '</text>'; }).join('') +
  '<line x1="85" y1="120" x2="140" y2="120" stroke="#d63a3a" stroke-width="3" marker-end="url(#m8o2pil)"/>' +
  '<line x1="475" y1="120" x2="420" y2="120" stroke="#d63a3a" stroke-width="3" marker-end="url(#m8o2pil)"/>' +
  '<text x="80" y="108" font-size="16" fill="#d63a3a">F</text><text x="470" y="108" font-size="16" fill="#d63a3a">F</text>' +
  '<text x="280" y="40" font-size="15" text-anchor="middle" fill="#14202d">4 stålplader (lyse) og 3 belagte lameller (blå)</text>' +
  '<text x="280" y="250" font-size="14" text-anchor="middle" fill="#5a6b7d">de nummererede cirkler er friktionsfladerne</text>' +
  '</svg>';
/* trykfordeling over radius. p = markerpræfiks */
function mkPR(p) {
  return '<svg viewBox="0 0 560 260" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">' +
    '<defs><marker id="' + p + 'pil" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#5a6b7d"/></marker></defs>' +
    '<line x1="80" y1="220" x2="500" y2="220" stroke="#5a6b7d" stroke-width="1.4" marker-end="url(#' + p + 'pil)"/>' +
    '<line x1="80" y1="220" x2="80" y2="30" stroke="#5a6b7d" stroke-width="1.4" marker-end="url(#' + p + 'pil)"/>' +
    '<text x="505" y="225" font-size="15" fill="#14202d">r</text><text x="60" y="40" font-size="15" fill="#14202d">p</text>' +
    '<line x1="140" y1="214" x2="140" y2="226" stroke="#14202d" stroke-width="1.5"/><text x="140" y="244" font-size="15" text-anchor="middle" fill="#14202d">r<tspan font-size="11" dy="3">i</tspan></text>' +
    '<line x1="440" y1="214" x2="440" y2="226" stroke="#14202d" stroke-width="1.5"/><text x="440" y="244" font-size="15" text-anchor="middle" fill="#14202d">r<tspan font-size="11" dy="3">o</tspan></text>' +
    '<path d="M140,70 L140,220 L440,220 L440,70 z" fill="none" stroke="none"/>' +
    '<polyline fill="none" stroke="#0a7fc2" stroke-width="2.4" points="' + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function (k) { var x = 140 + 30 * k, rr = 1 + k / 10; return x + ',' + (220 - 150 / rr); }).join(' ') + '"/>' +
    '<line x1="140" y1="132" x2="440" y2="132" stroke="#14202d" stroke-width="2" stroke-dasharray="7 4"/>' +
    '<text x="290" y="48" font-size="15" fill="#0a7fc2">konstant slid: p = c/r</text>' +
    '<text x="160" y="124" font-size="15" fill="#14202d">konstant tryk</text>' +
    '<text x="146" y="62" font-size="15" fill="#0a7fc2">p<tspan font-size="11" dy="3">max</tspan> ved r<tspan font-size="11" dy="3">i</tspan></text>' +
    '</svg>';
}

TEMA[7] = {
  kort: 'Lamelkobling', titel: 'Lamelkobling: konstant tryk og konstant slid',
  under: 'Moment, aksialkraft, antal friktionsflader og maksimalt tryk i en lamelkobling, og hvorfor man regner med konstant slid.',
  formler: [
    [r`T_w=N\,\mu\,F\,\dfrac{r_o+r_i}{2}`, 'Moment ved konstant slid, N friktionsflader (18.15)/(18.22)'],
    [r`p_{max}=\dfrac{F}{2\pi\,r_i\,(r_o-r_i)}`, 'Maksimalt tryk ved konstant slid, sidder ved $r_i$ (18.12)'],
    [r`p\,r=\text{konst.}=p_{max}\,r_i`, 'Konstant slid: trykket falder som 1/r (18.9), (18.11)'],
    [r`p=\dfrac{F}{\pi\,(r_o^2-r_i^2)}`, 'Konstant tryk: trykket er ens overalt (18.6)'],
    [r`T_p=N\,\dfrac{2\mu F\,(r_o^3-r_i^3)}{3\,(r_o^2-r_i^2)}`, 'Moment ved konstant tryk (18.7)'],
    [r`N=2\cdot(\text{belagte lameller})`, 'Antal friktionsflader: hver belagt lamel har to flader'],
    [r`P=T\,\omega,\ \ \omega=\dfrac{2\pi n}{60}`, 'Overført effekt']
  ],
  opg: [
/* ---------------------------------------------------------------- 1 */
{ lvl: 1, titel: 'Moment fra én friktionsflade',
  tekst: [r`En enkelt ringformet friktionsflade i en kobling har indre radius $r_i=40\ \text{mm}$ og ydre radius $r_o=80\ \text{mm}$. Friktionskoefficienten er $\mu=0{,}25$, og fladerne presses sammen af den aksiale kraft $F=1500\ \text{N}$. Koblingen er indkørt, så der gælder konstant slid.`,
          r`Find middelradius $r_m$ og det moment $T$, som fladen kan overføre.`],
  fig: mkRing('m8o1', true),
  calc: function () { var ri = 0.04, ro = 0.08, mu = 0.25, F = 1500; var rm = (ro + ri) / 2; var Ff = mu * F; return { rm: rm, Ff: Ff, T: Ff * rm }; },
  svar: [{ k: 'rm', lbl: r`$r_m$`, u: 'mm' }, { k: 'T', lbl: r`$T$`, u: 'N·m' }],
  hint: 'Tænk på en skruenøgle: momentet er en kraft gange en arm. Her er kraften friktionen, og armen er cirka midt på ringen.',
  los: [
    { h: 'Hverdagsbilledet: kraft gange arm',
      hv: 'Når du strammer en møtrik med en skruenøgle, er momentet kraften gange længden af nøglen. I en kobling er det friktionen mellem fladerne, der trækker i en ring rundt om akslen. Jo længere ude friktionen sidder, jo mere moment giver den.',
      s: r`Friktionskraften er $\mu$ gange den kraft, der presser fladerne sammen: $$F_f=\mu F=0{,}25\cdot1500=«Ff|N:4»\ \text{N}$$` },
    { h: 'Hvor sidder armen?', f: 'm8_ARM',
      hv: r`Trykket er ikke ens over hele ringen, men fordeler sig, så sliddet er det samme overalt (konstant slid). Det regnestykke ender med en enkel regel: friktionen virker som en samlet kraft i <b>middelradius</b> $r_m=(r_o+r_i)/2$. Bogen kalder aksialkraften $P_w$; vi kalder den $F$. $\mu$ er friktionskoefficienten, $r_o$ og $r_i$ ydre og indre radius.`,
      s: [r`$$r_m=\frac{r_o+r_i}{2}=\frac{80+40}{2}=«rm|mm:3»\ \text{mm}$$`, r`Omregnet til meter: $r_m=0{,}060\ \text{m}$.`],
      r: 'Gennemsnit af to tal: læg dem sammen og del med to. Omregning mm til m: del med 1000.' },
    { h: 'Momentet', f: 'm8_ARM',
      hv: 'Moment er kraft gange arm, så vi ganger friktionskraften med middelradius.',
      s: r`$$T=\mu F\,r_m=«Ff|N:4»\cdot0{,}060=«T|N·m:4»\ \text{N}\!\cdot\!\text{m}$$`,
      n: 'Tjek: 22,5 N·m svarer til ca. 22,5 N i enden af en nøgle på en meter. Det er et lille moment, som passer til én flade med moderat kraft.' }] },

/* ---------------------------------------------------------------- 2 */
{ lvl: 1, titel: 'Hvor mange friktionsflader har pakken?',
  tekst: [r`En våd lamelkobling i en motorcykel består af en pakke med $4$ stålplader og $3$ lameller, der er belagt med friktionsmateriale på begge sider. De sidder skiftevis, stål ved begge ender (se figuren). Friktionskoefficienten med olie er $\mu=0{,}12$. Aksialkraften er $F=2400\ \text{N}$, $r_i=45\ \text{mm}$ og $r_o=65\ \text{mm}$. Der gælder konstant slid.`,
          r`Find antallet af friktionsflader $N$ og det samlede moment $T$.`],
  fig: FIG_STAK,
  calc: function () { var ri = 0.045, ro = 0.065, mu = 0.12, F = 2400, lam = 3; var N = 2 * lam; var rm = (ro + ri) / 2; var T1 = mu * F * rm; return { N: N, rm: rm, T1: T1, T: N * T1 }; },
  svar: [{ k: 'N', lbl: r`$N$`, u: '' }, { k: 'T', lbl: r`$T$`, u: 'N·m' }],
  hint: 'Tæl berøringsfladerne, ikke pladerne. Tænk på en stak mønter og pap imellem: hver gang to ting rører hinanden, er det én flade.',
  los: [
    { h: 'Tæl friktionsfladerne',
      hv: 'Friktion opstår kun, hvor to dele rører hinanden og kan glide mod hinanden. Hver belagt lamel er klemt mellem to stålplader og har derfor to berøringsflader, én på hvert side. Det er en vigtig skelnen: N er antal <i>flader</i>, ikke antal plader.',
      s: r`3 lameller gange 2 flader hver: $$N=2\cdot3=«N|:0»$$ I figuren er de nummereret 1 til 6.`,
      r: 'Tælleregel: tæl kontaktstederne mellem pladerne. 7 plader (4 stål og 3 lameller) i en række har 6 mellemrum, altså 6 flader.' },
    { h: 'Moment fra én flade', f: 'm8_ARM',
      hv: r`Hver flade er en ring med de samme radier og den samme aksialkraft $F$, fordi kraften går hele vejen gennem pakken (som når du klemmer en stak mønter). Dermed overfører hver flade det samme moment. Konstant slid giver arm $r_m=(r_o+r_i)/2$.`,
      s: [r`$$r_m=\frac{65+45}{2}=«rm|mm:3»\ \text{mm}$$`, r`$$T_1=\mu F\,r_m=0{,}12\cdot2400\cdot0{,}055=«T1|N·m:4»\ \text{N}\!\cdot\!\text{m}$$`],
      r: 'Omregn mm til m (del med 1000), så N · m giver N·m.' },
    { h: 'Læg fladernes momenter sammen', f: 'm8_N',
      hv: r`Alle $N$ flader hjælper til i samme retning, så momenterne lægges sammen. Det er sådan, man får stort moment i en lille koblingsdiameter.`,
      s: r`$$T=N\,T_1=«N|:0»\cdot«T1|N·m:4»=«T|N·m:4»\ \text{N}\!\cdot\!\text{m}$$`,
      n: 'Tjek: 6 flader giver 6 gange momentet fra én flade. Ca. 95 N·m er realistisk for en motorcykelkobling.' }] },

/* ---------------------------------------------------------------- 3 */
{ lvl: 1, titel: 'Trykket ved konstant tryk',
  tekst: [r`En splinterny kobling med plan flade og stive plader har konstant tryk $p_o$ over hele ringen. Inderradius $r_i=50\ \text{mm}$, yderradius $r_o=100\ \text{mm}$, aksialkraft $F=4500\ \text{N}$.`,
          r`Find ringens areal $A$ og trykket $p_o$.`],
  fig: mkRing('m8o3', false),
  calc: function () { var ri = 0.05, ro = 0.1, F = 4500; var A = PI * (ro * ro - ri * ri); return { A: A, p: F / A }; },
  svar: [{ k: 'A', lbl: r`$A$`, u: 'mm²' }, { k: 'p', lbl: r`$p_o$`, u: 'MPa' }],
  hint: 'Tryk er kraft fordelt på et areal. Tænk på en højhælet sko: samme kraft, lille areal, højt tryk. Her skal du bruge arealet af ringen, ikke af hele cirklen.',
  los: [
    { h: 'Arealet af ringen',
      hv: 'Kraften virker kun på ringen mellem $r_i$ og $r_o$. Hullet i midten (der, hvor akslen sidder) tager ingen kraft. Arealet er derfor den store cirkel minus den lille cirkel.',
      s: r`$$A=\pi r_o^2-\pi r_i^2=\pi\,(r_o^2-r_i^2)=\pi\,(100^2-50^2)=\pi\cdot7500=«A|mm²:5»\ \text{mm}^2$$`,
      r: 'Sæt π uden for parentes: πa − πb = π(a − b). Kvadrér hvert tal og træk fra hinanden.' },
    { h: 'Aksialkraften og trykket', f: 'm8_PP',
      hv: r`Hvis trykket $p_o$ er ens overalt, er kraften bare tryk gange areal: $P_p=p_o\cdot A$. Bogens (18.6) er netop dette, hvor $A=\pi(r_o^2-r_i^2)$. Vi kender kraften og vil have trykket, så vi isolerer $p_o$.`,
      s: r`$$p_o=\frac{F}{\pi\,(r_o^2-r_i^2)}=\frac{4500\ \text{N}}{«A|mm²:5»\ \text{mm}^2}=«p|MPa:3»\ \text{N/mm}^2=«p|MPa:3»\ \text{MPa}$$`,
      r: 'Isolér p: del begge sider med arealet. Husk, at N/mm² er det samme som MPa.',
      n: 'Tjek: ca. 0,19 MPa er et lavt tryk (en cykeldæks lufttryk er ca. 0,3 MPa), så belægningen har let ved at holde.' }] },

/* ---------------------------------------------------------------- 4 */
{ lvl: 2, titel: 'Maksimalt tryk ved konstant slid',
  tekst: [r`Efter indkøring er en kobling slidt til konstant slid, så trykket er $p=c/r$. $r_i=60\ \text{mm}$, $r_o=110\ \text{mm}$ og $F=6000\ \text{N}$.`,
          r`Find det maksimale tryk $p_{max}$ og trykket ved den ydre kant $p(r_o)$.`],
  fig: mkPR('m8o4'),
  calc: function () { var ri = 0.06, ro = 0.11, F = 6000; var pmax = F / (2 * PI * ri * (ro - ri)); var c = pmax * ri; return { pmax: pmax, c: c, po: c / ro, A: PI * (ro * ro - ri * ri), pp: F / (PI * (ro * ro - ri * ri)) }; },
  svar: [{ k: 'pmax', lbl: r`$p_{max}$`, u: 'MPa' }, { k: 'po', lbl: r`$p(r_o)$`, u: 'MPa' }],
  hint: 'Tænk på en gammel sko: hælen slides, til slidet er ens overalt. Hvor på ringen er glidevejen kortest, og hvor sidder så det højeste tryk?',
  los: [
    { h: 'Hvorfor trykket falder udad',
      hv: 'Ydersiden af ringen glider længere pr. omdrejning (omkreds $2\pi r$) end indersiden. Er trykket ens, slides ydersiden hurtigst. Efter indkøring har den bøjet sig, indtil sliddet er ens, og det sker, når tryk gange radius er konstant. Derfor har trykket sin største værdi ved den mindste radius.',
      f: 'm8_PC', s: r`$$p=\frac{c}{r}\ \Rightarrow\ p_{max}\ \text{ved}\ r=r_i,\qquad c=p_{max}\,r_i$$`, n: 'Trykket er størst inderst og falder jævnt udad, som den blå kurve i figuren.' },
    { h: 'Aksialkraften som sum af tryk gange areal', f: ['m8_PW', 'm8_C'],
      hv: r`Hele aksialkraften er summen af tryk gange areal for alle ringelementer. Med $p=c/r$ og elementets areal $2\pi r\,dr$ forsvinder $r$: $\int_{r_i}^{r_o}\frac cr\,2\pi r\,dr=2\pi c\,(r_o-r_i)$. Indsættes $c=p_{max}r_i$, fås bogens (18.12).`,
      s: r`$$F=2\pi p_{max}\,r_i\,(r_o-r_i)\ \Rightarrow\ p_{max}=\frac{F}{2\pi\,r_i\,(r_o-r_i)}=\frac{6000}{2\pi\cdot60\cdot50}=«pmax|MPa:4»\ \text{MPa}$$`,
      r: 'Isolér p_max: del begge sider med alt det andet. mm og N giver N/mm² = MPa.' },
    { h: 'Trykket ved ydersiden', f: ['m8_C', 'm8_PC'],
      hv: r`Nu kender vi $c=p_{max}r_i$, og $p=c/r$ gælder for alle radier, også $r_o$.`,
      s: r`$$p(r_o)=\frac{p_{max}\,r_i}{r_o}=«pmax|MPa:4»\cdot\frac{60}{110}=«po|MPa:4»\ \text{MPa}$$`,
      n: r`Tjek: trykket ved ydersiden er mindre end $p_{max}$ i forholdet $r_i/r_o=0{,}55$. Til sammenligning ville konstant tryk give $«pp|MPa:3»$ MPa overalt; $p_{max}$ ved konstant slid er altså højere end dette gennemsnit.` }] },

/* ---------------------------------------------------------------- 5 */
{ lvl: 2, titel: 'Fra maksimaltryk til moment',
  tekst: [r`En kobling med $N=2$ friktionsflader skal køre med et maksimalt tryk på $p_{max}=0{,}8\ \text{MPa}$ ved indersiden (konstant slid). $r_i=50\ \text{mm}$, $r_o=90\ \text{mm}$, $\mu=0{,}35$.`,
          r`Find aksialkraften $F$, momentet fra én flade $T_1$ og det samlede moment $T$. Kontrollér $T_1$ ad to veje.`],
  fig: mkRing('m8o5', true),
  calc: function () { var ri = 0.05, ro = 0.09, mu = 0.35, pm = 0.8e6, N = 2; var F = 2 * PI * pm * ri * (ro - ri); var T1 = PI * mu * ri * pm * (ro * ro - ri * ri); var T1b = mu * F * (ro + ri) / 2; return { F: F, T1: T1, T1b: T1b, T: N * T1 }; },
  svar: [{ k: 'F', lbl: r`$F$`, u: 'N' }, { k: 'T1', lbl: r`$T_1$`, u: 'N·m' }, { k: 'T', lbl: r`$T$`, u: 'N·m' }],
  hint: 'Maksimaltrykket sidder inderst. Først skal du bruge det til at finde den samlede kraft på ringen. Så er resten kraft gange arm.',
  los: [
    { h: 'Aksialkraften ud fra maksimaltrykket', f: 'm8_PW',
      hv: r`Ved konstant slid hænger $p_{max}$ og kraften sammen via (18.12). Vi kender $p_{max}$ og vil have kraften, så vi regner den direkte.`,
      s: r`$$F=2\pi p_{max}\,r_i\,(r_o-r_i)=2\pi\cdot0{,}8\cdot50\cdot40=«F|N:5»\ \text{N}$$`,
      r: 'MPa = N/mm², så med mm for radierne får vi N direkte.' },
    { h: 'Moment fra én flade, første vej', f: 'm8_TW',
      hv: r`Bogens (18.14) giver momentet direkte ud fra $p_{max}$, uden at gå om kraften.`,
      s: r`Radier i meter, $p_{max}=0{,}8\cdot10^6$ Pa: $$T_1=\pi\mu\,r_i\,p_{max}\,(r_o^2-r_i^2)=\pi\cdot0{,}35\cdot0{,}05\cdot0{,}8\cdot10^6\cdot(0{,}09^2-0{,}05^2)=«T1|N·m:4»\ \text{N}\!\cdot\!\text{m}$$` },
    { h: 'Samme moment, anden vej (kontrol)', f: 'm8_ARM',
      hv: r`Er kraften kendt, kan vi i stedet bruge middelradius-formlen (18.15). De to formler er den samme viden skrevet forskelligt, så de skal give samme tal.`,
      s: r`$$T_1=\mu F\,\frac{r_o+r_i}{2}=0{,}35\cdot«F|N:5»\cdot0{,}070=«T1b|N·m:4»\ \text{N}\!\cdot\!\text{m}$$`,
      n: 'De to veje stemmer. Fanger du forskel, er der regnet forkert med enhederne (mm mod m).' },
    { h: 'Alle fladerne', f: 'm8_N',
      hv: 'Samme kraft går gennem begge flader, så momentet fordobles.',
      s: r`$$T=N\,T_1=2\cdot«T1|N·m:4»=«T|N·m:4»\ \text{N}\!\cdot\!\text{m}$$` }] },

/* ---------------------------------------------------------------- 6 */
{ lvl: 2, titel: 'Konstant tryk eller konstant slid: hvem giver mest moment?',
  tekst: [r`En kobling med én flade har $r_i=30\ \text{mm}$, $r_o=90\ \text{mm}$, $\mu=0{,}30$ og $F=5000\ \text{N}$.`,
          r`Find momentet med konstant tryk $T_p$ og med konstant slid $T_w$, og find $T_w$ som procent af $T_p$.`],
  fig: mkPR('m8o6'),
  calc: function () { var ri = 0.03, ro = 0.09, mu = 0.3, F = 5000; var Tp = (2 / 3) * mu * F * (Math.pow(ro, 3) - Math.pow(ri, 3)) / (ro * ro - ri * ri); var Tw = mu * F * (ro + ri) / 2; return { Tp: Tp, Tw: Tw, rp: Tp / (mu * F), rw: (ro + ri) / 2, ratio: Tw / Tp }; },
  svar: [{ k: 'Tp', lbl: r`$T_p$`, u: 'N·m' }, { k: 'Tw', lbl: r`$T_w$`, u: 'N·m' }, { k: 'ratio', lbl: r`$T_w/T_p$`, u: '%' }],
  hint: 'Konstant tryk lægger mere tryk langt ude, hvor armen er lang. Hvilken model giver så det største moment?',
  los: [
    { h: 'Konstant tryk: den effektive arm', f: 'm8_TP',
      hv: r`I en ny kobling er trykket ens overalt, så mere af kraften sidder langt ude, hvor armen er lang. Bogens (18.7) giver momentet med $P_p=F$. Vi bruger kraft-formen, fordi vi kender $F$ og ikke $p_o$.`,
      s: r`$$T_p=\frac{2\mu F\,(r_o^3-r_i^3)}{3\,(r_o^2-r_i^2)}=\frac{2\cdot0{,}30\cdot5000\cdot(90^3-30^3)}{3\,(90^2-30^2)}\ \text{N}\!\cdot\!\text{mm}$$ Den effektive arm er $\frac23\frac{r_o^3-r_i^3}{r_o^2-r_i^2}=«rp|mm:4»\ \text{mm}$, så $$T_p=\mu F\cdot«rp|mm:4»\ \text{mm}=«Tp|N·m:4»\ \text{N}\!\cdot\!\text{m}$$`,
      r: 'Brøk gange brøk: tæller gange tæller, nævner gange nævner. Kubikerne regnes først: 90³ = 729000 og 30³ = 27000.' },
    { h: 'Konstant slid: middelradius', f: 'm8_ARM',
      hv: 'Efter indkøring er sliddet ens overalt, trykket er flyttet indad, og den effektive arm er bare middelradius.',
      s: r`$$T_w=\mu F\,\frac{r_o+r_i}{2}=0{,}30\cdot5000\cdot0{,}060=«Tw|N·m:4»\ \text{N}\!\cdot\!\text{m}$$` },
    { h: 'Sammenligning',
      hv: r`Forholdet fortæller, hvor meget lavere den konservative model ligger.`,
      s: r`$$\frac{T_w}{T_p}=\frac{«Tw|N·m:4»}{«Tp|N·m:4»}=«ratio|%:3»\ \%$$`,
      n: r`Tjek: konstant slid giver altid <b>mindst</b> moment ved samme $F$, og man dimensionerer efter den (på den sikre side). Bogens dimensionsløse form (18.16) og (18.17) viser det samme: $\bar T_w=(1+\beta)/4$ og $\bar T_p=(1-\beta^3)/[3(1-\beta^2)]$ med $\beta=r_i/r_o=1/3$.` }] },

/* ---------------------------------------------------------------- 7 */
{ lvl: 2, titel: 'Omvendt: hvilken klemkraft skal fjederen give?',
  tekst: [r`En kobling skal overføre motormomentet $T_m=250\ \text{N}\!\cdot\!\text{m}$ med en sikkerhedsfaktor $1{,}5$ (dimensionerende moment $=1{,}5\cdot T_m$). Pakken har $N=6$ friktionsflader, $\mu=0{,}30$, $r_i=55\ \text{mm}$ og $r_o=95\ \text{mm}$. Konstant slid.`,
          r`Find den nødvendige aksialkraft $F$ og det maksimale tryk $p_{max}$ ved indersiden.`],
  fig: mkRing('m8o7', true),
  calc: function () { var ri = 0.055, ro = 0.095, mu = 0.3, N = 6, Tm = 250, S = 1.5; var Td = S * Tm; var rm = (ro + ri) / 2; var F = Td / (N * mu * rm); return { Td: Td, rm: rm, F: F, pmax: F / (2 * PI * ri * (ro - ri)) }; },
  svar: [{ k: 'F', lbl: r`$F$`, u: 'N' }, { k: 'pmax', lbl: r`$p_{max}$`, u: 'MPa' }],
  hint: 'Samme formel som før, men nu er momentet kendt og kraften ukendt. Isolér kraften. Husk sikkerhedsfaktoren først.',
  los: [
    { h: 'Dimensionerende moment',
      hv: 'En kobling skal kunne holde til lidt mere end motorens nominelle moment, f.eks. ved stød og slid. Vi ganger derfor med sikkerhedsfaktoren, før vi dimensionerer.',
      s: r`$$T_d=1{,}5\cdot250=«Td|N·m:4»\ \text{N}\!\cdot\!\text{m}$$` },
    { h: 'Isolér kraften', f: 'm8_N',
      hv: r`Momentformlen for $N$ flader med konstant slid er $T=N\mu F\,r_m$. $T$ er nu kendt, og $F$ søges.`,
      s: [r`$$r_m=\frac{95+55}{2}=«rm|mm:3»\ \text{mm}$$`, r`$$F=\frac{T_d}{N\,\mu\,r_m}=\frac{«Td|N·m:4»}{6\cdot0{,}30\cdot0{,}075}=«F|N:4»\ \text{N}$$`],
      r: 'Isolér F: del begge sider med N, μ og r_m. Radius i meter, så N·m delt med m giver N.' },
    { h: 'Maksimalt tryk', f: 'm8_PW',
      hv: r`Spørgsmålet er, om belægningen kan tåle trykket. Ved konstant slid sidder det højeste tryk ved $r_i$, og kraften $F$ går gennem hver flade i pakken, så trykket er det samme på hver.`,
      s: r`$$p_{max}=\frac{F}{2\pi\,r_i\,(r_o-r_i)}=\frac{«F|N:4»}{2\pi\cdot55\cdot40}=«pmax|MPa:3»\ \text{MPa}$$`,
      n: 'Tjek: ca. 0,2 MPa ligger langt under det, en almindelig belægning kan tåle (typisk 0,3 til 1 MPa), så designet er acceptabelt.' }] },

/* ---------------------------------------------------------------- 8 */
{ lvl: 3, titel: 'Belægningens tilladte tryk bestemmer momentet',
  tekst: [r`En våd lamelkobling i et automatgear har $N=6$ friktionsflader, $\mu=0{,}12$, $r_i=50\ \text{mm}$ og $r_o=80\ \text{mm}$. Belægningen tåler maksimalt $p_{max}=0{,}9\ \text{MPa}$. Konstant slid. Koblingen kører med $n=2000\ \text{omdr/min}$.`,
          r`Find den største aksialkraft $F_{max}$, det største moment $T_{max}$ og den effekt, koblingen så kan overføre.`],
  fig: mkRing('m8o8', true),
  calc: function () { var ri = 0.05, ro = 0.08, mu = 0.12, N = 6, pm = 0.9e6, n = 2000; var F = 2 * PI * pm * ri * (ro - ri); var rm = (ro + ri) / 2; var T = N * mu * F * rm; var om = 2 * PI * n / 60; return { F: F, rm: rm, T: T, om: om, P: T * om }; },
  svar: [{ k: 'F', lbl: r`$F_{max}$`, u: 'N' }, { k: 'T', lbl: r`$T_{max}$`, u: 'N·m' }, { k: 'P', lbl: r`$P$`, u: 'kW' }],
  hint: 'Det er trykket, der sætter loftet. Start med belægningens højeste tryk, og find kraften, der netop giver det. Så følger momentet og effekten.',
  los: [
    { h: 'Den største kraft, belægningen tåler', f: 'm8_PW',
      hv: r`Ved konstant slid sidder det højeste tryk ved $r_i$. Når det rammer belægningens grænse, kan kraften ikke blive større. Så vi bruger (18.12) baglæns: grænsen for $p_{max}$ giver grænsen for $F$.`,
      s: r`Med $p_{max}=0{,}9\ \text{MPa}=0{,}9\ \text{N/mm}^2$ og radier i mm: $$F_{max}=2\pi p_{max}\,r_i\,(r_o-r_i)=2\pi\cdot0{,}9\cdot50\cdot30=«F|N:5»\ \text{N}$$`,
      r: 'Enheder: MPa = N/mm², og N/mm² gange mm gange mm giver N.' },
    { h: 'Største moment', f: 'm8_N',
      hv: r`Nu kender vi kraften. Pakken har $N$ flader med arm $r_m=(r_o+r_i)/2$, og $\mu$ er lavt, fordi olien smører.`,
      s: [r`$$r_m=\frac{80+50}{2}=«rm|mm:3»\ \text{mm}$$`, r`$$T_{max}=N\,\mu\,F_{max}\,r_m=6\cdot0{,}12\cdot«F|N:5»\cdot0{,}065=«T|N·m:4»\ \text{N}\!\cdot\!\text{m}$$`] },
    { h: 'Effekten', f: 'm8_PEFF',
      hv: r`Effekt er moment gange vinkelhastighed. $n$ er i omdrejninger i minuttet, og én omdrejning er $2\pi$ rad, så vi dividerer med 60 for at få sekunder.`,
      s: r`$$\omega=\frac{2\pi\cdot2000}{60}=«om|rad/s:4»\ \text{rad/s},\qquad P=T\,\omega=«T|N·m:4»\cdot«om|rad/s:4»=«P|kW:3»\ \text{kW}$$`,
      n: 'Tjek: 2000 omdr/min er ca. 209 rad/s. 80 kW er rimeligt for et automatgear i en kraftig bil.' }] },

/* ---------------------------------------------------------------- 9 */
{ lvl: 3, titel: 'Hvor mange friktionsflader skal der til?',
  tekst: [r`En kobling skal overføre $T_m=320\ \text{N}\!\cdot\!\text{m}$ med sikkerhedsfaktor $1{,}4$. Fjederen kan højst give $F=3500\ \text{N}$. Friktionskoefficienten er $\mu=0{,}28$, $r_i=60\ \text{mm}$, $r_o=100\ \text{mm}$, konstant slid. Belægningen tåler højst $0{,}6\ \text{MPa}$.`,
          r`Find det mindste antal flader $N_{krav}$ (som tal med decimaler), vælg det næste hele antal $N$, og find den kraft $F_N$, der med dette $N$ netop giver det dimensionerende moment, samt $p_{max}$ ved denne kraft.`],
  fig: mkRing('m8o9', true),
  calc: function () { var ri = 0.06, ro = 0.1, mu = 0.28, Fmax = 3500, Td = 1.4 * 320; var rm = (ro + ri) / 2; var Nk = Td / (mu * Fmax * rm); var N = Math.ceil(Nk); var F = Td / (N * mu * rm); return { Td: Td, rm: rm, Nk: Nk, N: N, F: F, pmax: F / (2 * PI * ri * (ro - ri)) }; },
  svar: [{ k: 'Nk', lbl: r`$N_{krav}$`, u: '' }, { k: 'N', lbl: r`$N$`, u: '' }, { k: 'F', lbl: r`$F_N$`, u: 'N' }, { k: 'pmax', lbl: r`$p_{max}$`, u: 'MPa' }],
  hint: 'Kraften er begrænset, så antallet af flader må gøre arbejdet. Find først, hvor mange flader den fulde kraft kræver, og afrund op: aldrig ned, for så mangler der moment.',
  los: [
    { h: 'Dimensionerende moment og middelradius',
      hv: 'Som før ganger vi med sikkerhedsfaktoren, og armen er middelradius ved konstant slid.',
      s: [r`$$T_d=1{,}4\cdot320=«Td|N·m:4»\ \text{N}\!\cdot\!\text{m}$$`, r`$$r_m=\frac{100+60}{2}=«rm|mm:3»\ \text{mm}$$`] },
    { h: 'Antal flader ved fuld kraft', f: 'm8_N',
      hv: r`Med den størst mulige kraft $F=3500$ N giver hver flade $\mu F r_m$. Det samlede moment skal mindst være $T_d$. Vi isolerer $N$ fra $T=N\mu F r_m$.`,
      s: r`$$N_{krav}=\frac{T_d}{\mu\,F\,r_m}=\frac{«Td|N·m:4»}{0{,}28\cdot3500\cdot0{,}080}=«Nk|:4»$$`,
      r: 'Isolér N: del begge sider med μ, F og r_m.' },
    { h: 'Vælg et helt antal',
      hv: r`Man kan ikke have 5,7 flader. Runder vi ned til 5, mangler der moment, så vi runder <b>op</b>. En kobling med skiftevis stål og lamel giver et lige antal flader, og 6 er lige.`,
      s: r`$$N=«N|:0»$$`,
      n: 'Afrund altid op, når antal skal opfylde et krav om mindst.' },
    { h: 'Kraften, der nu skal til', f: 'm8_N',
      hv: r`Med 6 flader behøves ikke hele fjederkraften. Vi isolerer $F$ og får den kraft, der lige præcis giver $T_d$.`,
      s: r`$$F_N=\frac{T_d}{N\,\mu\,r_m}=\frac{«Td|N·m:4»}{6\cdot0{,}28\cdot0{,}080}=«F|N:4»\ \text{N}$$` },
    { h: 'Tjek trykket mod grænsen', f: 'm8_PW',
      hv: r`Trykket ved indersiden må ikke overskride belægningens $0{,}6$ MPa.`,
      s: r`$$p_{max}=\frac{F_N}{2\pi\,r_i\,(r_o-r_i)}=\frac{«F|N:4»}{2\pi\cdot60\cdot40}=«pmax|MPa:3»\ \text{MPa}<0{,}6\ \text{MPa}$$`,
      n: 'Tjek: kraften er under fjederens maksimum (3500 N), og trykket er under grænsen. Designet er OK.' }] },

/* --------------------------------------------------------------- 10 */
{ lvl: 3, eks: true, titel: 'Eksamens-tvilling: flerskivet kobling, konstant slid',
  tekst: [r`En flerskivet kobling med $N=6$ aktive friktionsflader arbejder under antagelsen om konstant slid. Den indvendige radius er $r_i=45\ \text{mm}$, den udvendige radius er $r_o=85\ \text{mm}$, og friktionskoefficienten er $\mu=0{,}25$.`,
          r`Beregn det overførte moment $T$ ved en aksial klemkraft $F=3200\ \text{N}$. Find også middelradius $r_m$, momentet med konstant tryk til sammenligning ($T_p$), og det maksimale tryk $p_{max}$ ved indersiden.`],
  fig: mkRing('m8o10', true),
  calc: function () { var ri = 0.045, ro = 0.085, mu = 0.25, N = 6, F = 3200; var rm = (ro + ri) / 2; var Tw = N * mu * F * rm; var reff = (2 / 3) * (Math.pow(ro, 3) - Math.pow(ri, 3)) / (ro * ro - ri * ri); var Tp = N * mu * F * reff; return { rm: rm, Tw: Tw, reff: reff, Tp: Tp, ratio: Tw / Tp, pmax: F / (2 * PI * ri * (ro - ri)) }; },
  svar: [{ k: 'rm', lbl: r`$r_m$`, u: 'mm' }, { k: 'Tw', lbl: r`$T$ (konstant slid)`, u: 'N·m' }, { k: 'Tp', lbl: r`$T_p$ (konstant tryk)`, u: 'N·m' }, { k: 'pmax', lbl: r`$p_{max}$`, u: 'MPa' }],
  hint: 'Samme fire trin som i eksamensopgaven: middelradius, moment ved konstant slid, sammenligning med konstant tryk, maksimalt tryk ved indersiden. N flader giver N gange momentet.',
  los: [
    { h: 'Middelradius', f: 'm8_ARM',
      hv: r`Ved konstant slid er trykket $p=c/r$ og ender med, at friktionen virker som en samlet kraft i middelradius. Det er derfor den arm, momentformlen bruger. $r_o$ og $r_i$ er ydre og indre radius.`,
      s: r`$$r_m=\frac{r_o+r_i}{2}=\frac{85+45}{2}=«rm|mm:3»\ \text{mm}$$` },
    { h: 'Moment ved konstant slid', f: ['m8_ARM', 'm8_N'],
      hv: r`Hver flade overfører $\mu F r_m$, og den samme kraft $F$ går gennem hele pakken. Med $N$ flader lægges momenterne sammen. Konstant slid er den dimensionerende (konservative) antagelse.`,
      s: r`Brug mm og N, og omregn til N·m til sidst: $$T=N\mu F\,r_m=6\cdot0{,}25\cdot3200\cdot65=«Tw|N·mm:6»\ \text{N}\!\cdot\!\text{mm}=«Tw|N·m:4»\ \text{N}\!\cdot\!\text{m}$$`,
      r: 'Omregning: 1 N·m = 1000 N·mm. Del med 1000.',
      n: 'Tjek: kun $r_m$ må bruges, ikke $r_o$ (så ville momentet blive overvurderet).' },
    { h: 'Sammenligning: konstant tryk', f: 'm8_TP',
      hv: r`Ved konstant tryk sidder mere af kraften langt ude, så momentet bliver større. Bogens (18.7) giver den effektive arm $\tfrac23\frac{r_o^3-r_i^3}{r_o^2-r_i^2}$, som vi sætter ind i stedet for $r_m$.`,
      s: r`$$r_{eff}=\frac23\cdot\frac{85^3-45^3}{85^2-45^2}=«reff|mm:4»\ \text{mm},\qquad T_p=N\mu F\,r_{eff}=«Tp|N·m:4»\ \text{N}\!\cdot\!\text{m}$$ Forholdet er $T/T_p=«ratio|%:3»\ \%$.`,
      n: 'Konstant slid giver lidt mindre moment og er derfor konservativ.' },
    { h: 'Maksimalt tryk ved indersiden', f: 'm8_PW',
      hv: r`Belægningen skal tåle det højeste tryk. Ved konstant slid sidder det ved $r_i$, ikke ved $r_o$. Kraften $F$ er den samme for hver flade, så trykket er det samme på alle.`,
      s: r`$$p_{max}=\frac{F}{2\pi\,r_i\,(r_o-r_i)}=\frac{3200}{2\pi\cdot45\cdot40}=«pmax|MPa:4»\ \text{MPa}$$`,
      r: 'N og mm giver N/mm², og det er MPa.',
      n: 'Tjek: omkring 0,28 MPa ligger inden for, hvad en almindelig belægning tåler.' }] }
  ]
};
})();
