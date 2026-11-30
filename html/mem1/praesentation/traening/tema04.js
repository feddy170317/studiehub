/* tema04.js · MEM1 tema 04: Rullelejer, L10-levetid og bæreevne. 10 opgaver (3 let, 4 mellem, 3 svær), nr. 10 er eksamens-tvilling.
   Bog: Hamrock, Schmid & Jacobson, Fundamentals of Machine Elements, kap. 13 (bogen skriver m_k for eksponenten, her kaldt p). */
(function () {
'use strict';
var r = String.raw, PI = Math.PI;
var MIO = 1e6;
/* omdrejninger -> timer (sekunder) ved n omdr/min; calc gemmer tid i sekunder og omdrejninger som antal */
function timer_s(L, n) { return L / (60 * n) * 3600; }
function relfaktor(R) { return 4.48 * Math.pow(Math.log(100 / R), 2 / 3); }

/* ---------- figurer ---------- */
/* snit gennem et kugleleje på en aksel. fr = tekst ved radiallasten, fa = tekst ved aksiallasten (eller null) */
function figLeje(id, fr, fa, rulle) {
  var s = '<svg viewBox="0 0 560 260" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">' +
    '<defs><marker id="' + id + 'k" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#d63a3a"/></marker></defs>' +
    '<rect x="60" y="112" width="440" height="36" fill="#f6f9fc" stroke="#14202d" stroke-width="2"/>' +
    '<text x="470" y="136" font-size="14" fill="#5a6b7d" text-anchor="end">aksel</text>' +
    '<rect x="250" y="96" width="60" height="16" fill="#eef6fc" stroke="#14202d" stroke-width="2"/>' +
    '<rect x="250" y="148" width="60" height="16" fill="#eef6fc" stroke="#14202d" stroke-width="2"/>' +
    (rulle ? '<rect x="262" y="72" width="36" height="24" fill="#fff" stroke="#14202d" stroke-width="2"/><rect x="262" y="164" width="36" height="24" fill="#fff" stroke="#14202d" stroke-width="2"/>'
      : '<circle cx="280" cy="84" r="12" fill="#fff" stroke="#14202d" stroke-width="2"/><circle cx="280" cy="176" r="12" fill="#fff" stroke="#14202d" stroke-width="2"/>') +
    '<rect x="250" y="50" width="60" height="22" fill="#eef6fc" stroke="#14202d" stroke-width="2"/>' +
    '<rect x="250" y="188" width="60" height="22" fill="#eef6fc" stroke="#14202d" stroke-width="2"/>' +
    '<text x="322" y="66" font-size="14" fill="#5a6b7d">yderring</text>' +
    '<text x="322" y="92" font-size="14" fill="#5a6b7d">inderring</text>' +
    '<text x="322" y="182" font-size="14" fill="#5a6b7d">' + (rulle ? 'rulle' : 'kugle') + '</text>' +
    '<line x1="150" y1="20" x2="150" y2="108" stroke="#d63a3a" stroke-width="3" marker-end="url(#' + id + 'k)"/>' +
    '<text x="162" y="40" font-size="16" fill="#d63a3a">' + fr + '</text>';
  if (fa) s += '<line x1="12" y1="130" x2="58" y2="130" stroke="#d63a3a" stroke-width="3" marker-end="url(#' + id + 'k)"/>' +
    '<text x="12" y="96" font-size="16" fill="#d63a3a">' + fa + '</text>';
  return s + '</svg>';
}
/* lastspektrum: tre driftstilstande, bredde = tidsandel, højde = last */
function figSpektrum() {
  var d = [[0.2, 6, 'P₁ = 6 kN', '20 %'], [0.5, 10, 'P₂ = 10 kN', '50 %'], [0.3, 15, 'P₃ = 15 kN', '30 %']];
  var x = 70, s = '<svg viewBox="0 0 560 260" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">' +
    '<line x1="70" y1="20" x2="70" y2="215" stroke="#14202d" stroke-width="2"/><line x1="70" y1="215" x2="520" y2="215" stroke="#14202d" stroke-width="2"/>' +
    '<text x="12" y="30" font-size="14" fill="#5a6b7d">last P</text><text x="520" y="254" font-size="14" fill="#5a6b7d" text-anchor="end">tid (andel af driftstiden)</text>';
  d.forEach(function (b) {
    var w = b[0] * 440, h = b[1] / 15 * 170;
    s += '<rect x="' + x + '" y="' + (215 - h) + '" width="' + w + '" height="' + h + '" fill="#eef6fc" stroke="#0a7fc2" stroke-width="2"/>' +
      '<text x="' + (x + w / 2) + '" y="' + (215 - h - 8) + '" font-size="15" fill="#14202d" text-anchor="middle">' + b[2] + '</text>' +
      '<text x="' + (x + w / 2) + '" y="233" font-size="14" fill="#5a6b7d" text-anchor="middle">' + b[3] + '</text>';
    x += w;
  });
  return s + '</svg>';
}

/* ---------- formler brugt i løsningerne: [tex, navn, bogreference] ---------- */
Object.assign(FORM, {
  m4_L10: [r`L_{10}=\left(\dfrac{C}{P}\right)^{p}`, 'Nominel levetid (90 % overlevelse), i mio. omdrejninger', '(13.82) s. 363'],
  m4_CP:  [r`C=P\,L_{10}^{\,1/p}`, 'Bæreevnen, når levetiden er kendt (levetidsligningen vendt om)', '(13.82) omskrevet, s. 363'],
  m4_TIM: [r`L_{10,h}=\dfrac{10^{6}\,L_{10}}{60\,N_b}`, 'Levetid i timer (N_b i omdr/min, L10 i mio. omdr.)', '(13.84) s. 363'],
  m4_REL: [r`\dfrac{L_R}{L_{10}}=4{,}48\left(\ln\dfrac{100}{R}\right)^{2/3}`, 'Levetid ved pålidelighed R (R i procent)', '(13.83) s. 363'],
  m4_PEQ: [r`P=X\,P_r+Y\,P_a`, 'Ækvivalent last ud fra radial- og aksiallast', '(13.85) s. 364'],
  m4_UI:  [r`U_i=\dfrac{N_i}{N}`, 'Tidsandelen (omdrejningsandelen) ved last nr. i', '(13.89) s. 367'],
  m4_MIN: [r`L_{10}=\dfrac{1}{\dfrac{U_1}{L_{10,1}}+\dfrac{U_2}{L_{10,2}}+\dfrac{U_3}{L_{10,3}}+\cdots}`, 'Levetid ved skiftende last (Miners regel)', '(13.90) s. 367']
});

TEMA[3] = {
  kort: 'Rulleleje',
  titel: 'Levetid og bæreevne for rullelejer',
  under: 'Fra last og katalogets C til levetid i millioner omdrejninger og timer, ækvivalent last, pålidelighed og skiftende last.',
  formler: [
    [r`L_{10}=\left(\dfrac{C}{P}\right)^{p}`, 'Levetid i mio. omdr.; p = 3 for kugler, 10/3 for ruller'],
    [r`L_{10,h}=\dfrac{10^{6}\,L_{10}}{60\,N_b}`, 'Fra mio. omdrejninger til timer (N_b i omdr/min)'],
    [r`P=X\,P_r+Y\,P_a`, 'Ækvivalent last ved radial- og aksiallast'],
    [r`\dfrac{L_R}{L_{10}}=4{,}48\left(\ln\dfrac{100}{R}\right)^{2/3}`, 'Pålidelighed R (procent) over 90 %'],
    [r`L_{10}=\dfrac{1}{\sum U_i/L_{10,i}}`, 'Skiftende last: tidsandele U_i og levetider L_10,i'],
    [r`C=P\,L_{10}^{\,1/p}`, 'Nødvendig bæreevne for en ønsket levetid']],
  opg: [

/* 1 */ { lvl: 1, titel: 'Kuglelejet i cykelnavet',
  tekst: [r`Et sporkugleleje ($p=3$) i et cykelnav er belastet med en ækvivalent last $P=6\ \text{kN}$. Kataloget angiver den grundlæggende dynamiske bæreevne $C=30\ \text{kN}$.`, r`Find den nominelle levetid $L_{10}$ i millioner omdrejninger.`],
  calc: function () { var C = 30e3, P = 6e3, p = 3; var CP = C / P; return { CP: CP, L: Math.pow(CP, p) * MIO }; },
  svar: [{ k: 'L', lbl: r`$L_{10}$`, u: 'mio. omdr.' }],
  hint: 'Tænk på C som lejets "skala": den last, der giver præcis 1 million omdrejninger. Er lasten en femtedel af C, lever lejet meget længere.',
  los: [
    { h: 'Hvad betyder tallene i kataloget?', f: 'm4_L10',
      hv: r`Et rulleleje slides ikke op, det udmattes: hver gang en kugle ruller hen over et punkt på løbebanen, bliver punktet klemt og aflastet, til sidst skaller et stykke af. Ens lejer går i stykker på meget forskellige tidspunkter, så man angiver $L_{10}$: den levetid, som 90 % af lejerne mindst når. Her er $L_{10}$ levetiden i millioner omdrejninger, $C$ er lasten, som lejet kan bære i netop 1 million omdrejninger (står i kataloget), $P$ er den last, lejet faktisk har, og $p$ er eksponenten ($3$ for kugler).`,
      s: r`$$C=30\ \text{kN},\quad P=6\ \text{kN},\quad p=3$$` },
    { h: 'Forholdet C/P',
      hv: 'Formlen bruger kun forholdet mellem bæreevne og last, så enhederne skal være ens i tæller og nævner.',
      s: r`$$\frac{C}{P}=\frac{30\ \text{kN}}{6\ \text{kN}}=«CP|:3»$$`,
      r: 'En brøk med samme enhed over og under brøkstregen går op: kN/kN er et rent tal.' },
    { h: 'Opløft i tredje potens', f: 'm4_L10',
      hv: 'Kugler har punktkontakt, og for den kontaktform viser forsøg, at levetiden falder med lasten i tredje potens.',
      s: r`$$L_{10}=\left(\frac{C}{P}\right)^{3}=«CP|:3»^{3}=«L|mio. omdr.»\ \text{mio. omdr.}$$`,
      r: r`Tredje potens betyder at gange tallet med sig selv tre gange: $a^3=a\cdot a\cdot a$.`,
      n: 'Tjek: C er 5 gange større end P, så levetiden er langt over 1 million omdrejninger (som ville gælde ved P = C). 125 mio. er rimeligt.' }] },

/* 2 */ { lvl: 1, titel: 'Fra omdrejninger til driftstimer',
  tekst: [r`Et leje i en elmotor har den nominelle levetid $L_{10}=450$ mio. omdrejninger. Motoren kører konstant med $N_b=1500$ omdr/min.`, r`Hvor mange driftstimer svarer det til?`],
  calc: function () { var L = 450 * MIO, n = 1500; return { L: L, perT: 60 * n, t: timer_s(L, n) }; },
  svar: [{ k: 't', lbl: r`$L_{10,h}$`, u: 'h' }],
  hint: 'Tæl omdrejninger som penge: har du brugt 450 millioner, og bruger du 90 000 i timen, hvor mange timer rækker de så?',
  los: [
    { h: 'Hvor mange omdrejninger tager lejet pr. time?',
      hv: 'Omdrejningstallet er opgivet pr. minut, men vi vil have timer. En time har 60 minutter, så lejet drejer 60 gange så mange omdrejninger på en time som på et minut.',
      s: r`$$60\cdot N_b=60\cdot1500=«perT|:5»\ \text{omdr. pr. time}$$`,
      r: 'Enhedsomregning: omdr/min · 60 min/time = omdr/time.' },
    { h: 'Del den samlede levetid med omdrejninger pr. time', f: 'm4_TIM',
      hv: r`Levetiden $L_{10}$ står i millioner omdrejninger, derfor gange $10^6$ på, så vi har omdrejninger. Deler vi det samlede antal omdrejninger med antal omdrejninger pr. time, får vi timer. Det er netop (13.84).`,
      s: r`$$L_{10,h}=\frac{10^{6}\cdot450}{60\cdot1500}=\frac{450\cdot10^{6}}{«perT|:5»}=«t|h:4»\ \text{h}$$`,
      r: r`$10^6$ betyder en million. At dele et samlet antal med antal pr. time giver antal timer.`,
      n: 'Tjek: 5000 timer er godt 7 måneder i døgndrift (24 timer · 30 dage = 720 timer/måned). Det passer med en lille elmotor under hård brug.' }] },

/* 3 */ { lvl: 1, titel: 'Kugle- eller rulleleje?',
  tekst: [r`Et kugleleje ($p=3$) og et rulleleje ($p=10/3$) har begge $C=40\ \text{kN}$ og bærer den samme last $P=8\ \text{kN}$.`, r`Find $L_{10}$ for hvert af dem i millioner omdrejninger.`],
  calc: function () { var C = 40e3, P = 8e3; return { CP: C / P, Lk: Math.pow(C / P, 3) * MIO, Lr: Math.pow(C / P, 10 / 3) * MIO }; },
  svar: [{ k: 'Lk', lbl: r`$L_{10}$ kugleleje`, u: 'mio. omdr.' }, { k: 'Lr', lbl: r`$L_{10}$ rulleleje`, u: 'mio. omdr.' }],
  hint: 'Kugler rører løbebanen i et punkt, ruller i en linje. Eksponenten er lidt højere for linjekontakt: C/P er over 1, så en højere eksponent giver en længere levetid.',
  los: [
    { h: 'Samme formel, forskellig eksponent', f: 'm4_L10',
      hv: r`Kuglen har punktkontakt, rullen har linjekontakt. De to kontaktformer får kontaktspændingen til at vokse forskelligt med lasten, og derfor er udmattelseseksponenten forskellig: $p=3$ for kugler og $p=10/3$ for ruller (bogens $m_k$). Resten af formlen er ens.`,
      s: r`$$\frac{C}{P}=\frac{40}{8}=«CP|:3»$$` },
    { h: 'Kuglelejet',
      s: r`$$L_{10,kugle}=«CP|:3»^{3}=«Lk|mio. omdr.»\ \text{mio. omdr.}$$` },
    { h: 'Rullelejet',
      hv: r`Eksponenten $10/3=3{,}333\ldots$ er ikke et helt tal. På lommeregneren taster du $5^{10/3}$ med potensknappen ($y^x$ eller $^\wedge$), ikke med gentagen multiplikation.`,
      s: r`$$L_{10,rulle}=«CP|:3»^{10/3}=«Lr|mio. omdr.»\ \text{mio. omdr.}$$`,
      r: r`$a^{10/3}=a^{3}\cdot a^{1/3}$: tredje potens og så den tredje rod ovenpå.`,
      n: 'Tjek: rullelejet lever lidt længere end kuglelejet ved samme C/P, fordi 5^(10/3) er større end 5^3. Det gælder kun, når C/P er over 1.' }] },

/* 4 */ { lvl: 2, titel: 'Hvor stort et leje skal vi vælge?',
  tekst: [r`En ventilator med $N_b=1500$ omdr/min skal have et sporkugleleje ($p=3$), der lever mindst $20\,000$ timer ($L_{10,h}$). Den ækvivalente last er $P=4\ \text{kN}$.`, r`Find den krævede levetid i millioner omdrejninger og den mindste dynamiske bæreevne $C$, som kataloget skal opfylde.`],
  calc: function () { var n = 1500, t = 20000 * 3600, P = 4e3, p = 3; var L = t / 3600 * 60 * n; return { L: L, C: P * Math.pow(L / MIO, 1 / p) }; },
  svar: [{ k: 'L', lbl: r`krævet $L_{10}$`, u: 'mio. omdr.' }, { k: 'C', lbl: r`$C$`, u: 'kN' }],
  hint: 'Opgaven går baglæns: vi kender levetiden og lasten og leder efter C. Først timerne om til omdrejninger, så tredje rod.',
  los: [
    { h: 'Fra timer til millioner omdrejninger', f: 'm4_TIM',
      hv: r`I eksamensopgaven går vi fra omdrejninger til timer. Her er det omvendt: levetiden er et krav i timer. Vi isolerer $L_{10}$ i (13.84): gang med $60N_b$ og del med $10^6$.`,
      s: r`$$L_{10}=\frac{60\,N_b\cdot L_{10,h}}{10^{6}}=\frac{60\cdot1500\cdot20\,000}{10^{6}}=«L|mio. omdr.»\ \text{mio. omdr.}$$`,
      r: 'Isolér en størrelse: det, der står under brøkstregen, flyttes over og ganges på den anden side.' },
    { h: 'Isolér C i levetidsligningen', f: 'm4_CP',
      hv: r`Levetidsligningen $L_{10}=(C/P)^p$ har $C$ inde i en potens. Vi tager den $p$'te rod på begge sider, det er den modsatte regneoperation af at opløfte i $p$'te, og ganger så med $P$.`,
      s: r`$$\frac{C}{P}=L_{10}^{1/3}\ \Rightarrow\ C=P\cdot L_{10}^{1/3}=4\ \text{kN}\cdot«L|mio. omdr.»^{1/3}=«C|kN:4»\ \text{kN}$$`,
      r: r`Tredje rod: $x^{1/3}$ er det tal, der opløftet i tredje giver $x$. På lommeregneren: $x^{\wedge}(1/3)$.`,
      n: 'Tjek: C/P skal være ca. 12 (12 i tredje er knap 1800). Typiske lejer ligger på C/P mellem 5 og 15, så det er et realistisk valg.' }] },

/* 5 */ { lvl: 2, titel: 'Hvad koster 25 % mere last?',
  tekst: [r`Et sporkugleleje ($p=3$) med $C=60\ \text{kN}$ bærer først $P_1=8\ \text{kN}$. Efter en ombygning stiger lasten til $P_2=10\ \text{kN}$ (25 % mere).`, r`Find $L_{10}$ før og efter og hvor stor en del af den oprindelige levetid, der er tilbage.`],
  calc: function () { var C = 60e3, P1 = 8e3, P2 = 10e3; var L1 = Math.pow(C / P1, 3), L2 = Math.pow(C / P2, 3); return { L1: L1 * MIO, L2: L2 * MIO, del: L2 / L1 }; },
  svar: [{ k: 'L1', lbl: r`$L_{10}$ før`, u: 'mio. omdr.' }, { k: 'L2', lbl: r`$L_{10}$ efter`, u: 'mio. omdr.' }, { k: 'del', lbl: r`$L_2/L_1$`, u: '%' }],
  hint: 'Lasten står i tredje potens. Tænk på, hvor hårdt en lille ekstra last rammer: 1,25 gange mere last er langt mere end 1,25 gange mindre levetid.',
  los: [
    { h: 'Levetid før ombygningen', f: 'm4_L10',
      hv: 'Samme leje og samme formel hele vejen: kun lasten ændrer sig.',
      s: r`$$L_{10,1}=\left(\frac{60}{8}\right)^{3}=7{,}5^{3}=«L1|mio. omdr.»\ \text{mio. omdr.}$$` },
    { h: 'Levetid efter ombygningen', f: 'm4_L10',
      s: r`$$L_{10,2}=\left(\frac{60}{10}\right)^{3}=6^{3}=«L2|mio. omdr.»\ \text{mio. omdr.}$$` },
    { h: 'Sammenlign',
      hv: 'Forholdet viser, hvor følsom levetiden er over for lasten, og det kan vi finde uden at kende C, fordi C forkortes væk.',
      s: r`$$\frac{L_{10,2}}{L_{10,1}}=\frac{(C/P_2)^3}{(C/P_1)^3}=\left(\frac{P_1}{P_2}\right)^{3}=\left(\frac{8}{10}\right)^{3}=«del|%:3»\ \%$$`,
      r: r`Brøk i brøk: $\dfrac{1/a}{1/b}=\dfrac{b}{a}$, så lasterne bytter plads. Og $\left(\dfrac{x}{y}\right)^3=\dfrac{x^3}{y^3}$.`,
      n: 'Tjek: 25 % mere last koster næsten halvdelen af levetiden (knap 49 % færre omdrejninger). Derfor er det vigtigt at bestemme lasten korrekt.' }] },

/* 6 */ { lvl: 2, titel: 'Ækvivalent last: radial og aksial sammen',
  tekst: [r`Et sporkugleleje ($p=3$, $C=28\ \text{kN}$) på en pumpeaksel bærer en radialkraft $P_r=3{,}2\ \text{kN}$ og en aksialkraft $P_a=1{,}5\ \text{kN}$. Fra kataloget er $X=0{,}56$ og $Y=1{,}6$. Akslen drejer med $N_b=1800$ omdr/min.`, r`Find den ækvivalente last $P$, $L_{10}$ i millioner omdrejninger og $L_{10,h}$ i timer.`],
  fig: figLeje('m4o6', 'P<tspan dy="4" font-size="12">r</tspan><tspan dy="-4"> = 3,2 kN</tspan>', 'P<tspan dy="4" font-size="12">a</tspan><tspan dy="-4"> = 1,5 kN</tspan>'),
  calc: function () { var C = 28e3, Pr = 3.2e3, Pa = 1.5e3, X = 0.56, Y = 1.6, n = 1800; var P = X * Pr + Y * Pa; var L = Math.pow(C / P, 3) * MIO; return { P: P, CP: C / P, L: L, t: timer_s(L, n) }; },
  svar: [{ k: 'P', lbl: r`$P$`, u: 'kN' }, { k: 'L', lbl: r`$L_{10}$`, u: 'mio. omdr.' }, { k: 't', lbl: r`$L_{10,h}$`, u: 'h' }],
  hint: 'Lejet mærker både skub på tværs og skub på langs. Katalogets X og Y omregner begge til én tænkt, ren radiallast, så vi kan bruge den almindelige levetidsformel.',
  los: [
    { h: 'Saml de to kræfter til én ækvivalent last', f: 'm4_PEQ',
      hv: r`Levetidsformlen $(C/P)^p$ er opstillet for én ren radiallast. Virker der også en aksialkraft, skal vi finde den ren radiale last, som ville give præcis samme udmattelse. Faktorerne $X$ og $Y$ (fra kataloget) vægter de to kræfter: $P_r$ er radialkraften, $P_a$ aksialkraften. Aksialkraften tæller typisk mere pr. newton, fordi $Y>X$.`,
      s: r`$$P=X\,P_r+Y\,P_a=0{,}56\cdot3{,}2+1{,}6\cdot1{,}5=1{,}792+2{,}400=«P|kN:4»\ \text{kN}$$`,
      r: 'Gang først, læg bagefter sammen: gange før plus og minus. Enhed: kN i begge led, så summen er også i kN.',
      n: 'Tjek: P er større end radialkraften alene (3,2 kN), fordi aksialkraften lægger sig oveni. At bruge P_r alene ville overvurdere levetiden.' },
    { h: 'Levetid i millioner omdrejninger', f: 'm4_L10',
      s: r`$$\frac{C}{P}=\frac{28}{«P|kN:4»}=«CP|:4»,\qquad L_{10}=«CP|:4»^{3}=«L|mio. omdr.:4»\ \text{mio. omdr.}$$`,
      r: 'Brug det uafrundede P videre i regnemaskinen, så afrundingsfejl ikke vokser i tredje potens.' },
    { h: 'Over i timer', f: 'm4_TIM',
      hv: r`Omdrejningstallet er $N_b=1800$ omdr/min, og $60N_b$ er så antallet af omdrejninger pr. time.`,
      s: r`$$L_{10,h}=\frac{10^{6}\cdot«L|mio. omdr.:4»}{60\cdot1800}=«t|h:4»\ \text{h}$$`,
      n: 'Tjek: godt 2700 timer svarer til under et år med 8 timers drift hver dag, så lejet er lille i forhold til opgaven.' }] },

/* 7 */ { lvl: 2, titel: 'Når 90 % overlevelse ikke er nok',
  tekst: [r`Et sporkugleleje ($p=3$) med $C=36\ \text{kN}$ bærer $P=6\ \text{kN}$ ved $N_b=2000$ omdr/min. Kunden kræver en pålidelighed på $R=95\ \%$ i stedet for $90\ \%$.`, r`Find faktoren $L_R/L_{10}$, levetiden $L_R$ i millioner omdrejninger og i timer.`],
  calc: function () { var C = 36e3, P = 6e3, n = 2000, R = 95; var L10 = Math.pow(C / P, 3) * MIO; var a = relfaktor(R); var LR = a * L10; return { L10: L10, a: a, LR: LR, t: timer_s(LR, n) }; },
  svar: [{ k: 'a', lbl: r`$L_R/L_{10}$` }, { k: 'LR', lbl: r`$L_{95}$`, u: 'mio. omdr.' }, { k: 't', lbl: r`$L_{95,h}$`, u: 'h' }],
  hint: 'Vil du være mere sikker på, at lejet holder, må du regne med en kortere levetid. Tallet må altså blive mindre end L10.',
  los: [
    { h: 'Først den almindelige L10', f: 'm4_L10',
      hv: r`$L_{10}$ gælder ved 90 % pålidelighed, og vi skal bruge den som udgangspunkt for at omregne til 95 %.`,
      s: r`$$L_{10}=\left(\frac{36}{6}\right)^{3}=6^{3}=«L10|mio. omdr.»\ \text{mio. omdr.}$$` },
    { h: 'Pålidelighedsfaktoren', f: 'm4_REL',
      hv: r`Levetiden følger en Weibull-fordeling, og (13.83) er en omskrivning af den. $R$ er pålideligheden i procent, her 95. Jo højere $R$, jo mindre bliver $\ln(100/R)$ og dermed faktoren.`,
      s: r`$$\ln\frac{100}{95}=0{,}05129,\qquad \frac{L_R}{L_{10}}=4{,}48\cdot0{,}05129^{2/3}=«a|:3»$$`,
      r: r`Eksponent $2/3$: først kvadrér, så tag den tredje rod (eller tast $x^{\wedge}(2/3)$ direkte).`,
      n: 'Tjek: faktoren skal være under 1 for R over 90 %. Ved R = 90 giver formlen 1,0: ln(100/90) = 0,1054, og 0,1054^(2/3) = 0,223, og 4,48 · 0,223 = 1,0.' },
    { h: 'Levetiden ved 95 % og i timer', f: ['m4_REL', 'm4_TIM'],
      s: r`$$L_{95}=«a|:3»\cdot«L10|mio. omdr.»=«LR|mio. omdr.:4»\ \text{mio. omdr.}$$ $$L_{95,h}=\frac{10^{6}\cdot«LR|mio. omdr.:4»}{60\cdot2000}=«t|h:4»\ \text{h}$$`,
      n: 'Tjek: kravet om 95 % koster 38 % af levetiden. Går man op til 99 %, er faktoren kun ca. 0,21.' }] },

/* 8 */ { lvl: 3, titel: 'Rullelejet til transportbåndet',
  tekst: [r`Et kegleleje (rulleleje, $p=10/3$) på hovedakslen i et transportbånd bærer $P_r=12\ \text{kN}$ og $P_a=4\ \text{kN}$ med $X=0{,}4$ og $Y=1{,}5$. Akslen drejer med $N_b=750$ omdr/min. Lejet skal leve mindst $30\,000$ timer med $95\ \%$ pålidelighed.`, r`Find den ækvivalente last $P$, den krævede $L_{10}$ (90 %) og den mindste bæreevne $C$.`],
  fig: figLeje('m4o8', 'P<tspan dy="4" font-size="12">r</tspan><tspan dy="-4"> = 12 kN</tspan>', 'P<tspan dy="4" font-size="12">a</tspan><tspan dy="-4"> = 4 kN</tspan>', true),
  calc: function () { var Pr = 12e3, Pa = 4e3, X = 0.4, Y = 1.5, n = 750, t = 30000; var P = X * Pr + Y * Pa; var LR = t * 60 * n; var a = relfaktor(95); var L10 = LR / a; return { P: P, LR: LR, a: a, L10: L10, C: P * Math.pow(L10 / MIO, 3 / 10) }; },
  svar: [{ k: 'P', lbl: r`$P$`, u: 'kN' }, { k: 'L10', lbl: r`krævet $L_{10}$`, u: 'mio. omdr.' }, { k: 'C', lbl: r`$C$`, u: 'kN' }],
  hint: 'Tre led i kæde: lasten samles, kravet i timer omregnes til omdrejninger og trækkes tilbage til 90 %, og til sidst isolerer vi C. Husk eksponenten 10/3 for ruller.',
  los: [
    { h: 'Ækvivalent last', f: 'm4_PEQ',
      hv: r`Lejet har både en radial- og en aksialkraft, så vi samler dem med $X$ og $Y$ til én radiallast, som formlerne kan bruge.`,
      s: r`$$P=0{,}4\cdot12+1{,}5\cdot4=4{,}8+6{,}0=«P|kN:4»\ \text{kN}$$` },
    { h: 'Krævet levetid ved 95 %, i millioner omdrejninger', f: 'm4_TIM',
      hv: r`Kravet er opgivet i timer, så vi vender (13.84) og får omdrejninger: gang med $60N_b$ og del med $10^6$.`,
      s: r`$$L_{95}=\frac{60\cdot750\cdot30\,000}{10^{6}}=«LR|mio. omdr.:4»\ \text{mio. omdr.}$$` },
    { h: 'Tilbage til 90 %: det er den, kataloget bruger', f: 'm4_REL',
      hv: r`Kataloget angiver $C$ for 90 % pålidelighed. Derfor skal vi finde den $L_{10}$, der giver $L_{95}$ efter faktor-korrektionen: $L_{95}=a\cdot L_{10}$, så $L_{10}=L_{95}/a$.`,
      s: r`$$a=4{,}48\left(\ln\frac{100}{95}\right)^{2/3}=«a|:3»,\qquad L_{10}=\frac{«LR|mio. omdr.:4»}{«a|:3»}=«L10|mio. omdr.:4»\ \text{mio. omdr.}$$`,
      r: 'Isolér L10: dividér begge sider med faktoren a.',
      n: 'Tjek: den krævede L10 er større end L95. Vi skal købe et leje, der på papiret lever længere, for at være mere sikre på at nå kravet.' },
    { h: 'Isolér C (ruller: p = 10/3)', f: 'm4_CP',
      hv: r`Nu er $L_{10}$ og $P$ kendt, og vi leder efter $C$. Vi løfter begge sider i $1/p=3/10$.`,
      s: r`$$C=P\,L_{10}^{3/10}=«P|kN:4»\ \text{kN}\cdot«L10|mio. omdr.:4»^{0{,}3}=«C|kN:4»\ \text{kN}$$`,
      r: r`$x^{3/10}$ er den tiende rod af $x^3$. På lommeregneren: $x^{\wedge}0{,}3$.`,
      n: 'Tjek: C/P er ca. 10, så det er et normalt katalogleje. Vælg det nærmeste leje i kataloget med en C, der er mindst den fundne værdi.' }] },

/* 9 */ { lvl: 3, titel: 'Skiftende last: tre driftstilstande',
  tekst: [r`Et sporkugleleje ($p=3$, $C=45\ \text{kN}$) i en gearkasse kører ved $N_b=1000$ omdr/min og er belastet efter skemaet i figuren: $P_1=6\ \text{kN}$ i $20\ \%$ af omdrejningerne, $P_2=10\ \text{kN}$ i $50\ \%$ og $P_3=15\ \text{kN}$ i $30\ \%$.`, r`Find den samlede levetid $L_{10}$ i millioner omdrejninger, i timer og den konstante last $P_e$, der ville give samme levetid.`],
  fig: figSpektrum(),
  calc: function () {
    var C = 45e3, P = [6e3, 10e3, 15e3], U = [0.2, 0.5, 0.3], n = 1000;
    var Li = P.map(function (p) { return Math.pow(C / p, 3); });
    var s = 0; for (var i = 0; i < 3; i++) s += U[i] / Li[i];
    var L = 1 / s;
    return { L1: Li[0] * MIO, L2: Li[1] * MIO, L3: Li[2] * MIO, S: s, L: L * MIO, t: timer_s(L * MIO, n), Pe: C / Math.cbrt(L) };
  },
  svar: [{ k: 'L', lbl: r`$L_{10}$`, u: 'mio. omdr.' }, { k: 't', lbl: r`$L_{10,h}$`, u: 'h' }, { k: 'Pe', lbl: r`$P_e$`, u: 'kN' }],
  hint: 'Hver tilstand "bruger op" en andel af lejets liv. Lægges andelene sammen, til de giver 1, er lejet brugt op.',
  los: [
    { h: 'Én levetid for hver tilstand', f: 'm4_L10',
      hv: r`Hvis lejet altid kørte med én af lasterne, kunne vi bruge den almindelige formel. Vi finder derfor først, hvad lejet ville leve under hver last for sig.`,
      s: r`$$L_{10,1}=\left(\frac{45}{6}\right)^3=«L1|mio. omdr.:4»,\quad L_{10,2}=\left(\frac{45}{10}\right)^3=«L2|mio. omdr.:4»,\quad L_{10,3}=\left(\frac{45}{15}\right)^3=«L3|mio. omdr.:4»$$ alle i mio. omdr.` },
    { h: 'Læg delskaderne sammen (Miners regel)', f: ['m4_UI', 'm4_MIN'],
      hv: r`$U_i=N_i/N$ er den andel af alle omdrejninger, lejet kører ved last nr. $i$ (her $0{,}2$, $0{,}5$ og $0{,}3$). Hver omdrejning bruger $1/L_{10,i}$ af lejets liv ved den last. Summen $\sum U_i/L_{10,i}$ er derfor "livsforbruget pr. omdrejning". Levetiden er det omvendte tal.`,
      s: r`$$\sum\frac{U_i}{L_{10,i}}=\frac{0{,}2}{«L1|mio. omdr.:4»}+\frac{0{,}5}{«L2|mio. omdr.:4»}+\frac{0{,}3}{«L3|mio. omdr.:4»}=«S|:4»\ \text{pr. mio. omdr.}$$ $$L_{10}=\frac{1}{«S|:4»}=«L|mio. omdr.:4»\ \text{mio. omdr.}$$`,
      r: 'Gennemsnittet af levetider er ikke det rigtige, fordi lejet bruger liv, ikke år: det er livsforbruget, der lægges sammen, og så tager vi det omvendte.',
      n: 'Tjek: resultatet skal ligge mellem den korteste og den længste af de tre levetider, og trækkes mod den korteste, fordi den tunge tilstand bruger liv hurtigst.' },
    { h: 'Over i timer', f: 'm4_TIM',
      s: r`$$L_{10,h}=\frac{10^{6}\cdot«L|mio. omdr.:4»}{60\cdot1000}=«t|h:4»\ \text{h}$$` },
    { h: 'Den ækvivalente konstante last', f: 'm4_CP',
      hv: r`Spørger du "hvilken enkelt last ville give den samme levetid?", isolerer du $P$ i levetidsligningen: $P_e=C/L_{10}^{1/3}$.`,
      s: r`$$P_e=\frac{45\ \text{kN}}{«L|mio. omdr.:4»^{1/3}}=«Pe|kN:4»\ \text{kN}$$`,
      n: 'Tjek: Pe ligger mellem 6 og 15 kN og over det simple tidsvægtede gennemsnit (10,7 kN), fordi tredje potens straffer de høje laster hårdere.' }] },

/* 10 */ { lvl: 3, eks: true, titel: 'Eksamen: levetid af sporkuglelejet',
  tekst: [r`Et sporkugleleje ($p=3$) er belastet med en ækvivalent radialbelastning $P=6\ \text{kN}$. Den krævede grundlæggende dynamiske bæreevne er $C=48\ \text{kN}$.`, r`Beregn den nominelle $L_{10}$-levetid i millioner omdrejninger og i driftstimer ved $1800$ omdr/min.`],
  fig: figLeje('m4o10', 'P = 6 kN', null),
  calc: function () { var C = 48e3, P = 6e3, p = 3, n = 1800; var L = Math.pow(C / P, p) * MIO; return { CP: C / P, L: L, perT: 60 * n, t: timer_s(L, n) }; },
  svar: [{ k: 'L', lbl: r`$L_{10}$`, u: 'mio. omdr.' }, { k: 't', lbl: r`$L_{10,h}$`, u: 'h' }],
  hint: 'Samme to skridt som i opgave 1 og 2: først C/P i tredje, så omdrejninger om til timer.',
  los: [
    { h: 'Hvad har vi, og hvad skal vi finde?', f: 'm4_L10',
      hv: r`Opgaven giver $P$ (den last, lejet har), $C$ (lastens "skala" fra kataloget) og eksponenten $p=3$ for kugler. $L_{10}$ er den levetid, som 90 % af lejerne mindst når, målt i millioner omdrejninger. Formlen (13.82) giver den direkte.`,
      s: r`$$C=48\ \text{kN},\quad P=6\ \text{kN},\quad p=3,\quad N_b=1800\ \text{omdr/min}$$` },
    { h: '1 · Lastforholdet C/P',
      hv: 'Enhederne skal være ens i tæller og nævner, så kN går op.',
      s: r`$$\frac{C}{P}=\frac{48}{6}=«CP|:3»$$` },
    { h: '2 · Nominel levetid i millioner omdrejninger', f: 'm4_L10',
      s: r`$$L_{10}=\left(\frac{C}{P}\right)^{3}=«CP|:3»^{3}=«L|mio. omdr.:4»\ \text{mio. omdr.}$$`,
      r: r`Tredje potens: $8^3=8\cdot8\cdot8$.`,
      n: 'L10 er i millioner omdrejninger. 512 betyder 512 · 10^6 = 512 000 000 omdrejninger, ikke 512.' },
    { h: '3 · Omregning til driftstimer', f: 'm4_TIM',
      hv: r`Omdrejningstallet er pr. minut. En time har 60 minutter, så lejet drejer $60N_b$ omdrejninger pr. time. Samlet antal omdrejninger delt med omdrejninger pr. time giver timer.`,
      s: r`$$60\,N_b=60\cdot1800=«perT|:6»\ \text{omdr. pr. time},\qquad L_{10,h}=\frac{10^{6}\cdot«L|mio. omdr.:4»}{«perT|:6»}=«t|h:4»\ \text{h}$$`,
      r: 'Enhedsomregning: omdr/min · 60 = omdr/time.',
      n: 'Tjek: glemmer man 60 i nævneren, bliver timetallet 60 gange for stort. 4741 timer er godt 6 måneder i døgndrift, så lejet er ret lille til en maskine med lang levetid.' },
    { h: 'Vurdering',
      hv: r`Hver tiende leje kan svigte før $L_{10}$ (90 % pålidelighed). Skal lejet leve længere, må C vælges større (lasten er i tredje potens): en $C$, der er 25 % større, giver næsten dobbelt levetid ($1{,}25^3\approx1{,}95$).`,
      n: 'Til sammenligning: et rulleleje med samme C og P ville give 8^(10/3) = 1024 mio. omdrejninger.' }] }
  ]
};
})();
