/* opgaver_2026.js · tema 9 (effektfaktor-kompensering) og 10 (ideel transformer), nye i eksamenssættet 2026.
   Samme format som opgaver.js: calc() giver facit i SI, «nøgle|enhed» i teksten udfyldes fra calc. Pædagogiske løsninger i los_5.js. */
(function () {
'use strict';
var r = String.raw, PI = Math.PI, C = Cx, W = 2 * PI * 50;
var TEMA = window.TEMA;
function pfc(P, Q1, pf2, V, w) { var Q2 = P * Math.tan(Math.acos(pf2)), QC = Q1 - Q2; return { Q2: Q2, QC: QC, C: QC / ((w || W) * V * V) }; }

/* enkel transformer-figur (SVG-streng): venstre kilde, to viklinger m. prikker, last til højre */
function trafo(src, np, ns, load) {
  function coil(x, y0, dir) { var d = 'M' + x + ',' + y0; for (var k = 0; k < 4; k++) d += ' a10,9 0 0,' + (dir > 0 ? 1 : 0) + ' 0,18'; return d; }
  return '<svg class="ckt" viewBox="0 0 640 230" style="max-height:230px">' +
    '<g fill="none" stroke="#14202d" stroke-width="2.2" stroke-linecap="round">' +
    '<polyline points="160,60 60,60 60,90"/><polyline points="60,150 60,180 160,180"/><circle cx="60" cy="120" r="22" fill="#fff"/>' +
    '<path d="M48,120 q6,-12 12,0 t12,0"/>' +
    '<polyline points="160,60 200,60 200,84"/><path d="' + coil(200, 84, 1) + '"/><polyline points="200,156 200,180 160,180"/>' +
    '<line x1="250" y1="70" x2="250" y2="170" stroke-width="3"/><line x1="262" y1="70" x2="262" y2="170" stroke-width="3"/>' +
    '<polyline points="312,84 312,60 470,60"/><path d="' + coil(312, 84, -1) + '"/><polyline points="312,156 312,180 470,180"/>' +
    '<polyline points="470,60 520,60 520,85"/><polyline points="520,155 520,180 470,180"/>' +
    '<rect x="508" y="85" width="24" height="70" fill="#fff4e0"/></g>' +
    '<circle cx="186" cy="80" r="4" fill="#0a7fc2"/><circle cx="326" cy="80" r="4" fill="#0a7fc2"/>' +
    '<g font-family="system-ui,Segoe UI,sans-serif" font-size="15" font-weight="600" fill="#14202d">' +
    '<text x="22" y="125" text-anchor="end">' + '</text><text x="60" y="210" text-anchor="middle">' + src + '</text>' +
    '<text x="170" y="210" text-anchor="middle" fill="#0a7fc2">' + np + '</text><text x="342" y="210" text-anchor="middle" fill="#d97a00">' + ns + '</text>' +
    '<text x="542" y="124">' + load + '</text>' +
    '<text x="120" y="45" fill="#d97a00">I_p →</text><text x="400" y="45" fill="#d97a00">I_s →</text></g></svg>';
}

/* ======================= 9 · Effektfaktor-kompensering ======================= */
TEMA.push({ kort: 'Kompensering', titel: 'Effektfaktor-kompensering', under: 'En kondensator i parallel leverer lastens reaktive effekt lokalt. P er uændret, men strømmen fra nettet falder.',
formler: [
  [r`PF=\cos\theta=\dfrac{P}{|S|}`, 'Effektfaktor. Spole: haltende, kondensator: foranløbende'],
  [r`Q=P\tan\theta`, 'Reaktiv effekt ud fra P og vinklen'],
  [r`I=\dfrac{|S|}{V}=\dfrac{P}{V\cdot PF}`, 'Lav PF giver mere strøm for den samme P'],
  [r`|Q_C|=\omega CV^2=V\,I_C`, 'Kondensatorens (negative) reaktive effekt'],
  [r`C=\dfrac{Q_1-Q_2}{\omega V^2}`, 'Kondensator fra Q før til Q efter (R&K eks. 6.10)']],
opg: [
{ lvl: 1, titel: 'Fra effektfaktor til Q',
  tekst: [r`En motor bruger $P=2000\ \text{W}$ med $PF=0{,}8$ haltende. Find vinklen $\theta$ og den reaktive effekt $Q$.`],
  calc: function () { var th = Math.acos(0.8); return { th: th * 180 / PI, Q: 2000 * Math.tan(th) }; },
  svar: [{ k: 'th', lbl: r`$\theta$`, u: '°' }, { k: 'Q', lbl: r`$Q$`, u: 'var' }],
  hint: 'θ = cos⁻¹(PF). Q er den lodrette side i effekttrekanten: Q = P·tan θ.',
  los: [r`$$\theta=\cos^{-1}0{,}8=«th»^\circ$$`, r`$$Q=P\tan\theta=2000\cdot0{,}75=«Q»\ \text{var}$$`] },
{ lvl: 1, titel: 'Samme P, anden effektfaktor',
  tekst: [r`En last bruger $P=4{,}6\ \text{kW}$ ved $230\ \text{V}$. Find strømmen, når $PF=0{,}8$, og når $PF=1$.`],
  calc: function () { return { I1: 4600 / (230 * 0.8), I2: 4600 / 230 }; },
  svar: [{ k: 'I1', lbl: r`$I_{0,8}$`, u: 'A' }, { k: 'I2', lbl: r`$I_{1}$`, u: 'A' }],
  hint: 'I = P/(V·PF). Lavere PF betyder større strøm for den samme P.',
  los: [r`$$I_{0,8}=\frac{4600}{230\cdot0{,}8}=«I1»\ \text{A},\qquad I_1=\frac{4600}{230}=«I2»\ \text{A}$$`] },
{ lvl: 1, titel: 'Hvor meget Q leverer en kondensator?',
  tekst: [r`En kondensator på $C=50\ \mu\text{F}$ sidder på $230\ \text{V}$, $50\ \text{Hz}$. Find reaktansen, strømmen og den reaktive effekt.`],
  calc: function () { var X = 1 / (W * 50e-6); return { X: X, I: 230 / X, Q: 230 * 230 / X }; },
  svar: [{ k: 'X', lbl: r`$X_C$`, u: 'Ω' }, { k: 'I', lbl: r`$I_C$`, u: 'A' }, { k: 'Q', lbl: r`$|Q_C|$`, u: 'var' }],
  hint: 'X_C = 1/(ωC). Så er I_C = V/X_C og |Q_C| = V·I_C.',
  los: [r`$$X_C=\frac1{314{,}16\cdot50\cdot10^{-6}}=«X»\ \Omega$$`, r`$$I_C=\frac{230}{«X»}=«I»\ \text{A},\qquad|Q_C|=V\,I_C=«Q»\ \text{var}$$`] },
{ lvl: 2, titel: 'RL-lastens effektfaktor',
  tekst: [r`En RL-last ($R=40\ \Omega$ i serie med $L=100\ \text{mH}$) sidder på $230\ \text{V}$, $50\ \text{Hz}$. Find strømmen og effektfaktoren.`],
  fig: [{ p: 'AC:230 V' }, { p: ['R:R\n40 Ω', 'L:L\n100 mH'] }],
  calc: function () { var z = C(40, W * 0.1); return { xl: z.im, z: C.abs(z), I: 230 / C.abs(z), PF: 40 / C.abs(z) }; },
  svar: [{ k: 'I', lbl: r`$I$`, u: 'A' }, { k: 'PF', lbl: r`$PF$`, u: '' }],
  hint: 'Z = R + jωL. PF = R/|Z| for en serie-last.',
  los: [r`$$X_L=314{,}16\cdot0{,}1=«xl»\ \Omega,\quad|Z|=\sqrt{40^2+«xl»^2}=«z»\ \Omega$$`, r`$$I=\frac{230}{«z»}=«I»\ \text{A},\qquad PF=\frac{40}{«z»}=«PF»\ \text{haltende}$$`] },
{ lvl: 2, titel: 'Kondensator til PF = 1',
  tekst: [r`En maskine bruger $P=5\ \text{kW}$ med $PF=0{,}75$ haltende ved $400\ \text{V}$, $50\ \text{Hz}$. Hvor stor kondensator skal sættes parallelt for at få $PF=1$?`],
  calc: function () { var Q1 = 5000 * Math.tan(Math.acos(0.75)); return { Q1: Q1, C: Q1 / (W * 400 * 400) }; },
  svar: [{ k: 'Q1', lbl: r`$Q_1$`, u: 'var' }, { k: 'C', lbl: r`$C$`, u: 'µF' }],
  hint: 'PF = 1 betyder Q₂ = 0. Kondensatoren skal levere hele Q₁.',
  los: [r`$$Q_1=5000\tan(\cos^{-1}0{,}75)=«Q1»\ \text{var}$$`, r`$$C=\frac{Q_1-0}{\omega V^2}=\frac{«Q1»}{314{,}16\cdot400^2}=«C|µF»\ \mu\text{F}$$`] },
{ lvl: 2, titel: 'Kondensator til PF = 0,9',
  tekst: [r`En last bruger $P=1200\ \text{W}$ med $PF=0{,}6$ haltende ved $230\ \text{V}$, $50\ \text{Hz}$. Find $C$, så $PF$ bliver $0{,}9$ haltende.`],
  calc: function () { var Q1 = 1200 * Math.tan(Math.acos(0.6)), x = pfc(1200, Q1, 0.9, 230); return { Q1: Q1, Q2: x.Q2, QC: x.QC, C: x.C }; },
  svar: [{ k: 'Q2', lbl: r`$Q_2$`, u: 'var' }, { k: 'C', lbl: r`$C$`, u: 'µF' }],
  hint: 'Q₁ = P·tan θ₁ og Q₂ = P·tan θ₂. Kondensatoren tager forskellen.',
  los: [r`$$Q_1=1200\cdot\tfrac43=«Q1»\ \text{var},\quad Q_2=1200\tan(\cos^{-1}0{,}9)=«Q2»\ \text{var}$$`, r`$$C=\frac{«Q1»-«Q2»}{314{,}16\cdot230^2}=«C|µF»\ \mu\text{F}$$`] },
{ lvl: 2, titel: 'Strøm og kabeltab før og efter',
  tekst: [r`En last på $P=3\ \text{kW}$ ved $230\ \text{V}$ kompenseres fra $PF=0{,}7$ til $PF=0{,}95$. Find forsyningsstrømmen før og efter, og hvor stor en brøkdel af kabeltabet der er tilbage.`],
  calc: function () { var I1 = 3000 / (230 * 0.7), I2 = 3000 / (230 * 0.95); return { I1: I1, I2: I2, f: (I2 / I1) * (I2 / I1) }; },
  svar: [{ k: 'I1', lbl: r`$I_{før}$`, u: 'A' }, { k: 'I2', lbl: r`$I_{efter}$`, u: 'A' }, { k: 'f', lbl: r`$\text{tab}_{efter}/\text{tab}_{før}$`, u: '' }],
  hint: 'Kabeltabet er I²·R_kabel. Forholdet mellem tabene er derfor (I_efter/I_før)².',
  los: [r`$$I_{før}=\frac{3000}{230\cdot0{,}7}=«I1»\ \text{A},\quad I_{efter}=\frac{3000}{230\cdot0{,}95}=«I2»\ \text{A}$$`, r`$$\frac{\text{tab}_{efter}}{\text{tab}_{før}}=\left(\frac{«I2»}{«I1»}\right)^2=«f»$$`] },
{ lvl: 3, titel: 'For meget kondensator',
  tekst: [r`En last har $P=1000\ \text{W}$ og $Q=800\ \text{var}$ ved $230\ \text{V}$, $50\ \text{Hz}$. Der sættes $C=60\ \mu\text{F}$ parallelt. Find den nye $Q$ og $PF$. Er lasten nu haltende eller foranløbende?`],
  calc: function () { var QC = W * 60e-6 * 230 * 230, Q = 800 - QC; return { QC: QC, Q: Q, PF: 1000 / Math.hypot(1000, Q) }; },
  svar: [{ k: 'Q', lbl: r`$Q_{ny}$`, u: 'var' }, { k: 'PF', lbl: r`$PF$`, u: '' }],
  hint: 'Find |Q_C| = ωCV². Træk den fra 800 var. Bliver Q negativ, er lasten kapacitiv.',
  los: [r`$$|Q_C|=314{,}16\cdot60\cdot10^{-6}\cdot230^2=«QC»\ \text{var}$$`, r`$$Q_{ny}=800-«QC»=«Q»\ \text{var}$$`, r`$$PF=\frac{1000}{\sqrt{1000^2+(«Q»)^2}}=«PF»\ \text{foranløbende}$$`] },
{ lvl: 3, titel: 'Kompensering ud fra R og L',
  tekst: [r`En motor er modelleret som $R=10\ \Omega$ i serie med $L=40\ \text{mH}$ på $230\ \text{V}$, $50\ \text{Hz}$. Find motorens $Q$ og den kondensator, der giver $PF=1$.`],
  fig: [{ p: 'AC:230 V' }, { p: ['R:R\n10 Ω', 'L:L\n40 mH'] }, { p: 'C:C ?' }],
  calc: function () { var z = C(10, W * 0.04), I = 230 / C.abs(z), Q = I * I * z.im; return { xl: z.im, z: C.abs(z), I: I, Q: Q, C: Q / (W * 230 * 230) }; },
  svar: [{ k: 'Q', lbl: r`$Q_1$`, u: 'var' }, { k: 'C', lbl: r`$C$`, u: 'µF' }],
  hint: 'Find I = V/|Z|, så Q = I²·X_L. Ved PF = 1 skal kondensatoren levere hele Q.',
  los: [r`$$X_L=«xl»\ \Omega,\ |Z|=«z»\ \Omega,\ I=«I»\ \text{A}$$`, r`$$Q_1=I^2X_L=«Q»\ \text{var},\qquad C=\frac{Q_1}{\omega V^2}=«C|µF»\ \mu\text{F}$$`] },
{ lvl: 3, eks: true, titel: 'Eksamens-tvilling: RL-last kompenseret til 0,92',
  tekst: [r`Samme opbygning som eksamensspørgsmål 9: $400\ \text{V}$ RMS, $50\ \text{Hz}$, $R=20\ \Omega$ i serie med $L=80\ \text{mH}$. Der skal en kondensator parallelt med forsyningen.`,
          r`Find $I_s$ og $PF$ før, $C$ til $PF=0{,}92$ haltende, kondensatorens strøm og den nye forsyningsstrøm.`],
  fig: [{ p: 'AC:400 V' }, { p: ['R:R\n20 Ω', 'L:L\n80 mH'] }, { p: 'C:C ?' }],
  calc: function () { var z = C(20, W * 0.08), I = 400 / C.abs(z), P = I * I * 20, Q1 = I * I * z.im, x = pfc(P, Q1, 0.92, 400), S2 = Math.hypot(P, x.Q2);
    return { xl: z.im, z: C.abs(z), th: C.arg(z), I: I, P: P, Q1: Q1, S1: 400 * I, PF: P / (400 * I), Q2: x.Q2, QC: x.QC, C: x.C, IC: x.QC / 400, S2: S2, I2: S2 / 400 }; },
  svar: [{ k: 'I', lbl: r`$I_{s,før}$`, u: 'A' }, { k: 'PF', lbl: r`$PF_{før}$`, u: '' }, { k: 'C', lbl: r`$C$`, u: 'µF' }, { k: 'IC', lbl: r`$I_C$`, u: 'A' }, { k: 'I2', lbl: r`$I_{s,efter}$`, u: 'A' }],
  hint: r`(1) $Z=R+j\omega L$. (2) $I=V/|Z|$, $P=I^2R$, $Q_1=I^2X_L$. (3) $Q_2=P\tan(\cos^{-1}0{,}92)$. (4) $C=(Q_1-Q_2)/(\omega V^2)$. (5) $I_s=\sqrt{P^2+Q_2^2}/V$.`,
  los: [r`$$Z=20+j«xl»=«z»\angle«th»^\circ\ \Omega,\quad I_{s}=\frac{400}{«z»}=«I»\ \text{A}$$`, r`$$P=I^2R=«P»\ \text{W},\ Q_1=I^2X_L=«Q1»\ \text{var},\ PF=«PF»$$`,
        r`$$Q_2=«P»\tan(\cos^{-1}0{,}92)=«Q2»\ \text{var},\quad|Q_C|=«QC»\ \text{var}$$`, r`$$C=\frac{«QC»}{314{,}16\cdot400^2}=«C|µF»\ \mu\text{F},\quad I_C=\frac{|Q_C|}{V}=«IC»\ \text{A}$$`,
        r`$$|S|=\sqrt{«P»^2+«Q2»^2}=«S2»\ \text{VA},\quad I_s=\frac{«S2»}{400}=«I2»\ \text{A}$$`] }
]});

/* ======================= 10 · Ideel transformer ======================= */
TEMA.push({ kort: 'Transformer', titel: 'Den ideelle transformer', under: 'Spændingen følger vindingerne, strømmen går omvendt, og effekten går uændret igennem.',
formler: [
  [r`a=\dfrac{N_p}{N_s},\qquad V_s=\dfrac{V_p}{a}`, 'Omsætningsforhold og sekundærspænding (R&K 6.29–6.30)'],
  [r`I_s=a\,I_p`, 'Med I_p ind i prikken og I_s ud af prikken'],
  [r`N_pI_p=N_sI_s`, 'Ampere-vindinger balancerer'],
  [r`Z'=a^2Z_L`, 'Lasten set fra primærsiden (R&K 6.32)'],
  [r`\mathbf S_p=\mathbf S_s`, 'Ideel: ingen tab, samme P, Q og PF på begge sider']],
opg: [
{ lvl: 1, titel: 'Spænding fra vindingstal',
  tekst: [r`En transformer har $N_p=500$ og $N_s=50$. Primærspændingen er $230\ \text{V}$. Find $a$ og $V_s$.`],
  calc: function () { return { a: 10, V: 23 }; },
  svar: [{ k: 'a', lbl: r`$a$`, u: '' }, { k: 'V', lbl: r`$V_s$`, u: 'V' }],
  hint: 'a = N_p/N_s. Spændingen deles med a.',
  los: [r`$$a=\frac{500}{50}=«a»,\qquad V_s=\frac{230}{«a»}=«V»\ \text{V}$$`] },
{ lvl: 1, titel: 'Strømmen på primærsiden',
  tekst: [r`En $230/12\ \text{V}$-transformer leverer $I_s=5\ \text{A}$. Hvor stor er primærstrømmen?`],
  calc: function () { var a = 230 / 12; return { a: a, I: 5 / a }; },
  svar: [{ k: 'I', lbl: r`$I_p$`, u: 'A' }],
  hint: 'Effekten er ens: V_p·I_p = V_s·I_s. Eller: I_p = I_s/a.',
  los: [r`$$a=\frac{230}{12}=«a»$$`, r`$$I_p=\frac{I_s}{a}=\frac{5}{«a»}=«I»\ \text{A}$$ Høj spænding, lille strøm.`] },
{ lvl: 1, titel: 'Hvor mange vindinger?',
  tekst: [r`Man skal bruge $24\ \text{V}$ fra $400\ \text{V}$. Primærviklingen har $N_p=1000$. Hvor mange vindinger skal sekundærviklingen have?`],
  calc: function () { return { N: 1000 * 24 / 400 }; },
  svar: [{ k: 'N', lbl: r`$N_s$`, u: '' }],
  hint: 'Spænding pr. vinding er ens på begge sider.',
  los: [r`$$\frac{V_s}{V_p}=\frac{N_s}{N_p}\Rightarrow N_s=1000\cdot\frac{24}{400}=«N»$$`] },
{ lvl: 2, titel: 'Resistiv last',
  tekst: [r`$V_p=230\ \text{V}$, $a=5$, og sekundærsiden belastes med $R=10\ \Omega$. Find $I_s$, $I_p$ og effekten.`],
  fig: function () { return trafo('230 V', 'N_p', 'N_s', 'R 10 Ω'); },
  calc: function () { var Vs = 46, Is = 4.6; return { Vs: Vs, Is: Is, Ip: Is / 5, P: Vs * Is }; },
  svar: [{ k: 'Is', lbl: r`$I_s$`, u: 'A' }, { k: 'Ip', lbl: r`$I_p$`, u: 'A' }, { k: 'P', lbl: r`$P$`, u: 'W' }],
  hint: 'Find V_s først, så I_s = V_s/R. Gå tilbage over transformeren med I_p = I_s/a.',
  los: [r`$$V_s=\frac{230}{5}=«Vs»\ \text{V},\quad I_s=\frac{«Vs»}{10}=«Is»\ \text{A}$$`, r`$$I_p=\frac{«Is»}{5}=«Ip»\ \text{A},\quad P=V_sI_s=«P»\ \text{W}=V_pI_p\ \checkmark$$`] },
{ lvl: 2, titel: 'Impedans henført til primærsiden',
  tekst: [r`En transformer med $a=4$ belastes med $Z_L=8+j6\ \Omega$. Hvilken impedans ser kilden på primærsiden?`],
  calc: function () { return { R: 128, X: 96, Z: 160 }; },
  svar: [{ k: 'R', lbl: r`$R'$`, u: 'Ω' }, { k: 'X', lbl: r`$X'$`, u: 'Ω' }, { k: 'Z', lbl: r`$|Z'|$`, u: 'Ω' }],
  hint: 'Gang hele Z_L med a² = 16. Vinklen ændres ikke.',
  los: [r`$$Z'=a^2Z_L=16\,(8+j6)=«R»+j«X»\ \Omega$$`, r`$$|Z'|=16\cdot10=«Z»\ \Omega$$`] },
{ lvl: 2, titel: 'Op-transformer',
  tekst: [r`$N_p=100$, $N_s=500$, $V_p=12\ \text{V}$. Sekundærsiden belastes med $1\ \text{k}\Omega$. Find $V_s$, $I_s$ og $I_p$.`],
  calc: function () { return { Vs: 60, Is: 0.06, Ip: 0.3 }; },
  svar: [{ k: 'Vs', lbl: r`$V_s$`, u: 'V' }, { k: 'Is', lbl: r`$I_s$`, u: 'mA' }, { k: 'Ip', lbl: r`$I_p$`, u: 'A' }],
  hint: 'Her er a = 0,2 (mindre end 1). Spændingen går op, og strømmen går ned.',
  los: [r`$$a=\frac{100}{500}=0{,}2,\quad V_s=\frac{12}{0{,}2}=«Vs»\ \text{V}$$`, r`$$I_s=\frac{60}{1000}=«Is|mA»\ \text{mA},\quad I_p=\frac{I_s}{a}=«Ip»\ \text{A}$$`] },
{ lvl: 2, titel: 'P, Q og PF over transformeren',
  tekst: [r`$V_p=230\ \text{V}$, $a=10$, last $Z_L=6+j8\ \Omega$. Find $P$, $Q$ og $PF$. Er de ens på begge sider?`],
  fig: function () { return trafo('230 V', 'a = 10', '', 'Z_L 6+j8 Ω'); },
  calc: function () { var Is = 23 / 10; return { Is: Is, P: Is * Is * 6, Q: Is * Is * 8, PF: 0.6 }; },
  svar: [{ k: 'P', lbl: r`$P$`, u: 'W' }, { k: 'Q', lbl: r`$Q$`, u: 'var' }, { k: 'PF', lbl: r`$PF$`, u: '' }],
  hint: 'V_s = 23 V og |Z_L| = 10 Ω. P = I²R og Q = I²X.',
  los: [r`$$I_s=\frac{23}{10}=«Is»\ \text{A}$$`, r`$$P=«Is»^2\cdot6=«P»\ \text{W},\quad Q=«Is»^2\cdot8=«Q»\ \text{var},\quad PF=0{,}6$$`, r`Ja: en ideel transformer har ingen tab, så P, Q og PF er ens på begge sider.`] },
{ lvl: 3, titel: 'Tilpasning til maksimal effekt',
  tekst: [r`En forstærker med indre modstand $R_g=800\ \Omega$ og $V_g=20\ \text{V}$ RMS skal drive en højttaler på $8\ \Omega$. Find det $a$, der giver maksimal effekt, og effekten i højttaleren.`],
  calc: function () { var a = Math.sqrt(800 / 8), Ip = 20 / 1600; return { a: a, Ip: Ip, P: Ip * Ip * 800 }; },
  svar: [{ k: 'a', lbl: r`$a$`, u: '' }, { k: 'P', lbl: r`$P_L$`, u: 'W' }],
  hint: 'Maksimal effekt, når kilden ser sin egen modstand: a²·8 = 800.',
  los: [r`$$a^2\cdot8=800\Rightarrow a=«a»$$`, r`$$I_p=\frac{20}{800+800}=«Ip|mA»\ \text{mA},\quad P_L=I_p^2\cdot800=«P»\ \text{W}$$`] },
{ lvl: 3, titel: 'Kilde med seriemodstand',
  tekst: [r`En kilde $V_g=230\ \text{V}$ med $R_g=50\ \Omega$ i serie fødes ind i en transformer med $a=10$. Lasten er $R=2\ \Omega$. Find $I_p$, $V_s$ og effekten i lasten.`],
  calc: function () { var Zp = 200, Ip = 230 / 250, Vp = Ip * Zp; return { Ip: Ip, Vp: Vp, Vs: Vp / 10, Is: Ip * 10, P: Ip * 10 * Ip * 10 * 2 }; },
  svar: [{ k: 'Ip', lbl: r`$I_p$`, u: 'A' }, { k: 'Vs', lbl: r`$V_s$`, u: 'V' }, { k: 'P', lbl: r`$P_L$`, u: 'W' }],
  hint: 'Flyt lasten over på primærsiden: R′ = a²·2 = 200 Ω. Så er det bare en spændingsdeler.',
  los: [r`$$R'=100\cdot2=200\ \Omega,\quad I_p=\frac{230}{50+200}=«Ip»\ \text{A}$$`, r`$$V_p=«Ip»\cdot200=«Vp»\ \text{V},\quad V_s=«Vs»\ \text{V},\quad I_s=«Is»\ \text{A}$$`, r`$$P_L=I_s^2\cdot2=«P»\ \text{W}$$`] },
{ lvl: 3, eks: true, titel: 'Eksamens-tvilling: transformer med RL-last',
  tekst: [r`Samme opbygning som eksamensspørgsmål 10: $V_p=400\ \text{V}$ RMS, $50\ \text{Hz}$, $N_p=800$, $N_s=200$. Last: $R=12\ \Omega$ i serie med $L=30\ \text{mH}$. Ideel transformer, prikker øverst.`,
          r`Find $a$, $V_s$, $I_s$, $I_p$, $Z'$ og $P$, $Q$, $|S|$ og $PF$.`],
  fig: function () { return trafo('400 V', '800', '200', '12 Ω + 30 mH'); },
  calc: function () { var a = 4, Vs = 100, z = C(12, W * 0.03), Is = Vs / C.abs(z), Ip = Is / a, P = Is * Is * 12, Q = Is * Is * z.im;
    return { a: a, Vs: Vs, xl: z.im, z: C.abs(z), th: C.arg(z), Is: Is, Ip: Ip, Rp: 16 * 12, Xp: 16 * z.im, Zp: 16 * C.abs(z), P: P, Q: Q, S: Vs * Is, PF: P / (Vs * Is) }; },
  svar: [{ k: 'Vs', lbl: r`$V_s$`, u: 'V' }, { k: 'Is', lbl: r`$I_s$`, u: 'A' }, { k: 'Ip', lbl: r`$I_p$`, u: 'A' }, { k: 'Zp', lbl: r`$|Z'|$`, u: 'Ω' }, { k: 'P', lbl: r`$P$`, u: 'W' }, { k: 'Q', lbl: r`$Q$`, u: 'var' }, { k: 'PF', lbl: r`$PF$`, u: '' }],
  hint: r`(1) $a=800/200$. (2) $V_s=V_p/a$. (3) $Z_L=R+j\omega L$, $I_s=V_s/Z_L$. (4) $I_p=I_s/a$. (5) $Z'=a^2Z_L$. (6) $\mathbf S=\mathbf V_s\mathbf I_s^*$.`,
  los: [r`$$a=\frac{800}{200}=«a»,\qquad V_s=\frac{400}{«a»}=«Vs»\ \text{V}$$`, r`$$Z_L=12+j«xl»=«z»\angle«th»^\circ\ \Omega,\quad I_s=\frac{«Vs»}{«z»}=«Is»\ \text{A}$$`,
        r`$$I_p=\frac{«Is»}{«a»}=«Ip»\ \text{A},\qquad Z'=16\,Z_L=«Rp»+j«Xp»\ \Omega\ (|Z'|=«Zp»\ \Omega)$$`, r`$$P=I_s^2R=«P»\ \text{W},\ Q=I_s^2X_L=«Q»\ \text{var},\ |S|=«S»\ \text{VA},\ PF=«PF»$$`] }
]});
})();
