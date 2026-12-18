/* los_5.js · Pædagogiske løsninger tema 9 (effektfaktor-kompensering) og 10 (ideel transformer), nye i 2026-sættet.
   Se los_1.js for format. Bogreferencer: Rizzoni og Kearns, Fundamentals of Electrical Engineering, 2. udg. */
(function () {
'use strict';
var r = String.raw;
var F = window.FORM = window.FORM || {};
F.QTAN = [r`Q=P\tan\theta,\qquad \theta=\cos^{-1}(PF)`, 'Reaktiv effekt ud fra P og effektfaktor', 'effekttrekanten, s. 312–313'];
F.IPF  = [r`I_{rms}=\dfrac{|S|}{V_{rms}}=\dfrac{P}{V_{rms}\cdot PF}`, 'Strøm ud fra effekt og effektfaktor', '(6.21) s. 307'];
F.QC   = [r`Q_C=-\omega C\,V_{rms}^2=-\dfrac{V_{rms}^2}{X_C}`, 'Kondensatorens reaktive effekt (negativ)', '(6.27) s. 312 med Z = −jX_C'];
F.PFC  = [r`C=\dfrac{Q_1-Q_2}{\omega V_{rms}^2}`, 'Kondensator til effektfaktorkorrektion', 'eksempel 6.10, s. 322–323'];
F.PYT  = [r`|S|=\sqrt{P^2+Q^2}`, 'Effekttrekantens hypotenuse', 'effekttrekanten, s. 312–313'];
F.TRN  = [r`N=\dfrac{n_2}{n_1},\qquad a=\dfrac{N_p}{N_s}=\dfrac1N`, 'Omsætningsforhold', '(6.29) s. 329'];
F.TRV  = [r`\mathbf V_2=N\mathbf V_1\ \Leftrightarrow\ V_s=\dfrac{V_p}{a}`, 'Spænding over en ideel transformer', '(6.30) s. 330'];
F.TRI  = [r`\mathbf I_2=\dfrac{\mathbf I_1}{N}\ \Leftrightarrow\ I_s=a\,I_p`, 'Strøm over en ideel transformer', '(6.30) s. 330'];
F.TRS  = [r`\mathbf S_1=\mathbf V_1\mathbf I_1^*=\mathbf V_2\mathbf I_2^*=\mathbf S_2`, 'Ideel transformer: samme komplekse effekt på begge sider', '(6.31) s. 330'];
F.TRZ  = [r`Z'=\dfrac{\mathbf V_p}{\mathbf I_p}=a^2Z_L=\dfrac{Z_L}{N^2}`, 'Impedans henført til primærsiden', '(6.32) s. 331'];
F.MAXP = [r`R_L=R_T\ \ (\text{maksimal effekt})`, 'Maksimal effektoverførsel', '(6.45) s. 344'];
window.LOS = window.LOS || {};

/* ======================= 9 · Effektfaktor-kompensering ======================= */
LOS[9] = [
/* 1 */ [
  { h: 'Find vinklen ud fra effektfaktoren', f: 'PF',
    hv: r`Effektfaktoren er cosinus til vinklen i effekttrekanten. Kender vi PF, finder vi vinklen med den omvendte cosinus.`,
    s: r`$$\theta=\cos^{-1}(0{,}8)=«th»^\circ$$`, r: 'Lommeregneren skal stå i grader (DEG), ellers får du radianer (0,6435).' },
  { h: 'Find Q i effekttrekanten', f: 'QTAN',
    hv: r`I en retvinklet trekant er den modstående side lig den hosliggende gange tan. Her er P den vandrette side og Q den lodrette.`,
    s: r`$$Q=2000\cdot\tan«th»^\circ=2000\cdot0{,}75=«Q»\ \text{var}$$`, n: 'Haltende PF betyder induktiv last, så Q er positiv.' }],
/* 2 */ [
  { h: 'Strøm ud fra P og PF', f: 'IPF',
    hv: r`Kablet skal bære hele den tilsyneladende effekt $|S|=P/PF$. Strømmen er $|S|$ divideret med spændingen.`,
    s: r`$$I_{0,8}=\frac{4600}{230\cdot0{,}8}=\frac{4600}{184}=«I1»\ \text{A}$$` },
  { h: 'Samme P ved PF = 1',
    s: r`$$I_1=\frac{4600}{230\cdot1}=«I2»\ \text{A}$$`, n: 'Samme nyttige effekt, men 25 % mere strøm ved PF = 0,8. Det er derfor, elselskaberne vil have høj PF.' }],
/* 3 */ [
  { h: 'Kondensatorens reaktans', f: ['OMEGA', 'ZC'],
    s: r`$$\omega=2\pi\cdot50=314{,}16\ \text{rad/s},\qquad X_C=\frac1{\omega C}=\frac1{314{,}16\cdot50\cdot10^{-6}}=«X»\ \Omega$$`, r: 'µ betyder 10⁻⁶. Skriv 50 µF som 50·10⁻⁶ F.' },
  { h: 'Strømmen (Ohms lov med reaktansen)', f: 'OHMAC',
    s: r`$$I_C=\frac{V}{X_C}=\frac{230}{«X»}=«I»\ \text{A}$$` },
  { h: 'Den reaktive effekt', f: 'QC',
    hv: r`En kondensator bruger ingen middeleffekt. Al dens effekt er reaktiv og negativ: den <i>leverer</i> var.`,
    s: r`$$|Q_C|=V\,I_C=230\cdot«I»=«Q»\ \text{var}\qquad(Q_C=-«Q»\ \text{var})$$` }],
/* 4 */ [
  { h: 'Impedansen af RL-lasten', f: ['ZL', 'ZRX', 'REKPOL'],
    s: r`$$X_L=\omega L=314{,}16\cdot0{,}1=«xl»\ \Omega,\qquad|Z|=\sqrt{40^2+«xl»^2}=«z»\ \Omega$$` },
  { h: 'Strømmen', f: 'OHMAC',
    s: r`$$I=\frac{V}{|Z|}=\frac{230}{«z»}=«I»\ \text{A}$$` },
  { h: 'Effektfaktoren', f: 'PF',
    hv: r`I en serieforbindelse er $\cos\theta_Z=R/|Z|$: den vandrette side divideret med hypotenusen i impedanstrekanten.`,
    s: r`$$PF=\frac{R}{|Z|}=\frac{40}{«z»}=«PF»\ \text{haltende}$$`, n: 'Haltende, fordi lasten har en spole: strømmen kommer efter spændingen.' }],
/* 5 */ [
  { h: 'Lastens reaktive effekt Q₁', f: 'QTAN',
    s: r`$$\theta_1=\cos^{-1}0{,}75=41{,}41^\circ,\qquad Q_1=5000\tan41{,}41^\circ=«Q1»\ \text{var}$$` },
  { h: 'Ønsket Q₂', hv: r`PF = 1 betyder $\theta_2=0$, altså $Q_2=0$. Kondensatoren skal levere hele $Q_1$.`, s: r`$$Q_2=0$$` },
  { h: 'Kapacitansen', f: 'PFC',
    hv: r`Kondensatoren sidder parallelt med forsyningen, så den har hele $V=400$ V over sig. Dens $|Q_C|=\omega CV^2$ skal være lig $Q_1-Q_2$.`,
    s: r`$$C=\frac{«Q1»-0}{314{,}16\cdot400^2}=«C|µF»\ \mu\text{F}$$`, r: 'Husk at kvadrere spændingen: 400² = 160 000.' }],
/* 6 */ [
  { h: 'Q før', f: 'QTAN', s: r`$$\theta_1=\cos^{-1}0{,}6=53{,}13^\circ,\quad Q_1=1200\tan53{,}13^\circ=1200\cdot\tfrac43=«Q1»\ \text{var}$$` },
  { h: 'Q efter', f: 'QTAN', s: r`$$\theta_2=\cos^{-1}0{,}9=25{,}84^\circ,\quad Q_2=1200\tan25{,}84^\circ=«Q2»\ \text{var}$$`,
    n: 'P er den samme før og efter. Kun den lodrette side i trekanten bliver kortere.' },
  { h: 'Kondensatoren tager forskellen', f: 'PFC',
    s: r`$$|Q_C|=«Q1»-«Q2»=«QC»\ \text{var},\qquad C=\frac{«QC»}{314{,}16\cdot230^2}=«C|µF»\ \mu\text{F}$$` }],
/* 7 */ [
  { h: 'Strøm før', f: 'IPF', s: r`$$I_{før}=\frac{3000}{230\cdot0{,}7}=«I1»\ \text{A}$$` },
  { h: 'Strøm efter', f: 'IPF', s: r`$$I_{efter}=\frac{3000}{230\cdot0{,}95}=«I2»\ \text{A}$$` },
  { h: 'Kabeltabet', f: 'P17',
    hv: r`Tabet i kablet er $I^2R_{kabel}$. Kabelmodstanden er den samme, så tabet skalerer med $I^2$.`,
    s: r`$$\frac{\text{tab}_{efter}}{\text{tab}_{før}}=\left(\frac{«I2»}{«I1»}\right)^2=\left(\frac{0{,}7}{0{,}95}\right)^2=«f»$$`, n: 'Godt halvdelen af tabet er tilbage, altså næsten en halvering.' }],
/* 8 */ [
  { h: 'Kondensatorens Q', f: 'QC', s: r`$$|Q_C|=\omega CV^2=314{,}16\cdot60\cdot10^{-6}\cdot230^2=«QC»\ \text{var}$$` },
  { h: 'Ny samlet Q', hv: r`Reaktive effekter i parallel lægges sammen med fortegn: lastens +800 var og kondensatorens −«QC» var.`,
    s: r`$$Q_{ny}=800-«QC»=«Q»\ \text{var}$$` },
  { h: 'Ny PF', f: ['PYT', 'PF'],
    s: r`$$|S|=\sqrt{1000^2+(«Q»)^2},\qquad PF=\frac{1000}{|S|}=«PF»$$`,
    n: 'Q er nu negativ: lasten er overkompenseret og foranløbende (kapacitiv). Mere C er ikke altid bedre.' }],
/* 9 */ [
  { h: 'Motorens impedans', f: ['ZL', 'REKPOL'], s: r`$$X_L=314{,}16\cdot0{,}04=«xl»\ \Omega,\quad|Z|=\sqrt{10^2+«xl»^2}=«z»\ \Omega$$` },
  { h: 'Strøm og Q', f: ['OHMAC', 'SI2Z'],
    s: r`$$I=\frac{230}{«z»}=«I»\ \text{A},\qquad Q_1=I^2X_L=«I»^2\cdot«xl»=«Q»\ \text{var}$$` },
  { h: 'Kondensator til PF = 1', f: 'PFC', s: r`$$C=\frac{Q_1}{\omega V^2}=\frac{«Q»}{314{,}16\cdot230^2}=«C|µF»\ \mu\text{F}$$`,
    n: r`Genvej: ved PF = 1 gælder $C=L/|Z|^2=0{,}04/«z»^2$. Det giver det samme.` }],
/* 10 */ [
  { h: 'Lastens impedans', f: ['ZL', 'ZRX', 'REKPOL'],
    s: r`$$X_L=314{,}16\cdot0{,}08=«xl»\ \Omega,\qquad Z=20+j«xl»=«z»\angle«th»^\circ\ \Omega$$` },
  { h: 'Strøm før kompensering', f: 'OHMAC', s: r`$$I_s=\frac{400}{«z»}=«I»\ \text{A}$$` },
  { h: 'P, Q, S og PF før', f: ['SI2Z', 'PF'],
    s: r`$$P=I^2R=«P»\ \text{W},\quad Q_1=I^2X_L=«Q1»\ \text{var},\quad|S|=VI=«S1»\ \text{VA},\quad PF=«PF»$$` },
  { h: 'Q efter, og kondensatoren', f: ['QTAN', 'PFC'],
    s: r`$$Q_2=«P»\tan(\cos^{-1}0{,}92)=«Q2»\ \text{var},\quad|Q_C|=«QC»\ \text{var}$$`,
    hv: 'P er uændret. Kondensatoren skal kun skære Q ned fra Q₁ til Q₂.' },
  { h: 'Kapacitans og kondensatorstrøm', f: ['PFC', 'QC'],
    s: r`$$C=\frac{«QC»}{314{,}16\cdot400^2}=«C|µF»\ \mu\text{F},\qquad I_C=\frac{|Q_C|}{V}=«IC»\ \text{A}$$` },
  { h: 'Ny forsyningsstrøm', f: ['PYT', 'IPF'],
    s: r`$$|S|=\sqrt{«P»^2+«Q2»^2}=«S2»\ \text{VA},\qquad I_s=\frac{«S2»}{400}=«I2»\ \text{A}$$`,
    n: 'RL-grenen har stadig samme spænding, strøm og P. Kun strømmen fra nettet er mindre.' }]
];

/* ======================= 10 · Ideel transformer ======================= */
LOS[10] = [
/* 1 */ [
  { h: 'Omsætningsforholdet', f: 'TRN', s: r`$$a=\frac{N_p}{N_s}=\frac{500}{50}=«a»$$` },
  { h: 'Sekundærspændingen', f: 'TRV',
    hv: 'Fluxen i kernen er fælles, så hver vinding får den samme spænding. Ti gange færre vindinger giver ti gange mindre spænding.',
    s: r`$$V_s=\frac{V_p}{a}=\frac{230}{«a»}=«V»\ \text{V}$$` }],
/* 2 */ [
  { h: 'Omsætningsforholdet fra spændingerne', f: 'TRV', s: r`$$a=\frac{V_p}{V_s}=\frac{230}{12}=«a»$$` },
  { h: 'Primærstrømmen', f: ['TRI', 'TRS'],
    hv: 'Effekten ind er lig effekten ud. Når spændingen er a gange større på primærsiden, må strømmen være a gange mindre.',
    s: r`$$I_p=\frac{I_s}{a}=\frac{5}{«a»}=«I»\ \text{A}$$`, n: r`Tjek: $230\cdot«I»=60\ \text{W}=12\cdot5$ ✓` }],
/* 3 */ [
  { h: 'Spænding pr. vinding er ens', f: 'TRV',
    s: r`$$\frac{V_s}{V_p}=\frac{N_s}{N_p}\ \Rightarrow\ N_s=N_p\,\frac{V_s}{V_p}=1000\cdot\frac{24}{400}=«N»$$` }],
/* 4 */ [
  { h: 'Sekundærspændingen', f: 'TRV', s: r`$$V_s=\frac{230}{5}=«Vs»\ \text{V}$$` },
  { h: 'Sekundærstrømmen', f: 'OHM', s: r`$$I_s=\frac{V_s}{R}=\frac{«Vs»}{10}=«Is»\ \text{A}$$` },
  { h: 'Primærstrømmen', f: 'TRI', s: r`$$I_p=\frac{I_s}{a}=\frac{«Is»}{5}=«Ip»\ \text{A}$$` },
  { h: 'Effekten', f: ['P17', 'TRS'], s: r`$$P=V_sI_s=«Vs»\cdot«Is»=«P»\ \text{W}$$`, n: r`Tjek på primærsiden: $230\cdot«Ip»=«P»\ \text{W}$ ✓` }],
/* 5 */ [
  { h: 'Henfør lasten', f: 'TRZ',
    hv: r`Kilden ser $V_p/I_p$. Spændingen er a gange større og strømmen a gange mindre end på sekundærsiden, så impedansen bliver $a\cdot a=a^2$ gange større.`,
    s: r`$$Z'=a^2Z_L=4^2(8+j6)=16\cdot8+j\,16\cdot6=«R»+j«X»\ \Omega$$` },
  { h: 'Størrelsen', f: 'REKPOL', s: r`$$|Z'|=\sqrt{128^2+96^2}=«Z»\ \Omega=16\cdot|Z_L|$$`, n: 'Vinklen (36,9°) er den samme. Transformeren ændrer kun størrelsen.' }],
/* 6 */ [
  { h: 'Omsætningsforhold under 1', f: 'TRN', s: r`$$a=\frac{100}{500}=0{,}2$$`, n: 'a < 1 betyder op-transformer.' },
  { h: 'Spænding og strøm på sekundærsiden', f: ['TRV', 'OHM'], s: r`$$V_s=\frac{12}{0{,}2}=«Vs»\ \text{V},\qquad I_s=\frac{60}{1000}=«Is|mA»\ \text{mA}$$` },
  { h: 'Primærstrømmen', f: 'TRI', s: r`$$I_p=\frac{I_s}{a}=\frac{0{,}06}{0{,}2}=«Ip»\ \text{A}$$`, n: r`Tjek: $12\cdot0{,}3=3{,}6\ \text{W}=60\cdot0{,}06$ ✓` }],
/* 7 */ [
  { h: 'Sekundærspænding og strøm', f: ['TRV', 'OHMAC'], s: r`$$V_s=23\ \text{V},\quad|Z_L|=\sqrt{6^2+8^2}=10\ \Omega,\quad I_s=«Is»\ \text{A}$$` },
  { h: 'P og Q i lasten', f: 'SI2Z', s: r`$$P=I_s^2R=«Is»^2\cdot6=«P»\ \text{W},\qquad Q=I_s^2X=«Is»^2\cdot8=«Q»\ \text{var}$$` },
  { h: 'PF og primærsiden', f: ['PF', 'TRS'], s: r`$$PF=\frac{6}{10}=«PF»\ \text{haltende}$$`,
    hv: 'En ideel transformer har ingen tab og ingen magnetiseringsstrøm. Den kan hverken bruge P eller lagre Q, så alt går uændret igennem.', n: 'P, Q og PF er ens på begge sider.' }],
/* 8 */ [
  { h: 'Betingelse for maksimal effekt', f: ['MAXP', 'TRZ'],
    hv: 'Kilden afgiver mest effekt, når lasten den ser er lig dens egen modstand. Transformeren kan få 8 Ω til at ligne 800 Ω.',
    s: r`$$a^2\cdot8=800\ \Rightarrow\ a=\sqrt{100}=«a»$$` },
  { h: 'Strømmen på primærsiden', f: 'OHM', s: r`$$I_p=\frac{20}{800+800}=«Ip|mA»\ \text{mA}$$` },
  { h: 'Effekten i højttaleren', f: ['P17', 'TRS'], s: r`$$P_L=I_p^2R'=0{,}0125^2\cdot800=«P»\ \text{W}$$`, n: 'Samme effekt kommer ud i 8 Ω-højttaleren, fordi transformeren er tabsfri.' }],
/* 9 */ [
  { h: 'Henfør lasten til primærsiden', f: 'TRZ', s: r`$$R'=a^2R=100\cdot2=200\ \Omega$$` },
  { h: 'Primærstrøm (spændingsdeler)', f: ['SER', 'OHM'], s: r`$$I_p=\frac{230}{50+200}=«Ip»\ \text{A},\qquad V_p=I_pR'=«Vp»\ \text{V}$$` },
  { h: 'Tilbage til sekundærsiden', f: ['TRV', 'TRI'], s: r`$$V_s=\frac{«Vp»}{10}=«Vs»\ \text{V},\qquad I_s=10\cdot«Ip»=«Is»\ \text{A}$$` },
  { h: 'Effekten i lasten', f: 'P17', s: r`$$P_L=I_s^2R=«Is»^2\cdot2=«P»\ \text{W}$$`, n: r`Tjek: $I_p^2R'=«Ip»^2\cdot200$ giver det samme ✓` }],
/* 10 */ [
  { h: 'Omsætningsforhold og sekundærspænding', f: ['TRN', 'TRV'], s: r`$$a=\frac{800}{200}=«a»,\qquad\mathbf V_s=\frac{400\angle0^\circ}{«a»}=«Vs»\angle0^\circ\ \text{V}$$` },
  { h: 'Lastens impedans', f: ['ZL', 'REKPOL'], s: r`$$X_L=314{,}16\cdot0{,}03=«xl»\ \Omega,\qquad Z_L=12+j«xl»=«z»\angle«th»^\circ\ \Omega$$` },
  { h: 'Sekundærstrømmen', f: ['OHMAC', 'DIV'], s: r`$$\mathbf I_s=\frac{«Vs»\angle0^\circ}{«z»\angle«th»^\circ}=«Is»\angle{-«th»}^\circ\ \text{A}$$` },
  { h: 'Primærstrømmen', f: 'TRI', hv: r`$I_p$ ind i prikken og $I_s$ ud af prikken, så de er i fase.`, s: r`$$\mathbf I_p=\frac{\mathbf I_s}{a}=«Ip»\angle{-«th»}^\circ\ \text{A}$$` },
  { h: 'Impedans set fra primærsiden', f: 'TRZ', s: r`$$Z'=a^2Z_L=16\,(12+j«xl»)=«Rp»+j«Xp»\ \Omega,\quad|Z'|=«Zp»\ \Omega$$`, n: r`Tjek: $400/«Zp»=«Ip»\ \text{A}$ ✓` },
  { h: 'Effekt på begge sider', f: ['SI2Z', 'PF', 'TRS'], s: r`$$P=I_s^2R=«P»\ \text{W},\quad Q=I_s^2X_L=«Q»\ \text{var},\quad|S|=V_sI_s=«S»\ \text{VA},\quad PF=«PF»$$`,
    n: 'Det samme på primærsiden: 400 V gange I_p giver samme |S|, og vinklen er den samme.' }]
];
})();
