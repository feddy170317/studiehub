/* tema09.js · MEM1 tema 9: Remtræk (fladrem, Euler-Eytelwein). 10 opgaver (3 let, 4 mellem, 3 svær), nr. 10 er eksamens-tvilling.
   Bog: Hamrock, Fundamentals of Machine Elements, kap. 19.2 (Flat Belts). */
(function () {
'use strict';
var r = String.raw, PI = Math.PI, DEG = PI / 180;
/* formler brugt i løsningerne: [tex, navn, bogreference] */
Object.assign(FORM, {
  m9_AB:  [r`AB=\sqrt{c_d^{2}-(r_2-r_1)^{2}}`, 'Længden af den lige rempart mellem skiverne', '(19.1) s. 548'],
  m9_ALF: [r`\sin\alpha=\dfrac{r_2-r_1}{c_d}`, 'Remmens hældningsvinkel (retvinklet trekant mellem akselcentrene)', 'geometri bag (19.3) s. 549'],
  m9_PHI: [r`\phi_1=180^\circ-2\alpha,\qquad \phi_2=180^\circ+2\alpha`, 'Omslutningsvinkel på lille skive (1) og stor skive (2)', '(19.3) s. 549'],
  m9_L:   [r`L=2\,AB+r_1\phi_1\dfrac{\pi}{180}+r_2\phi_2\dfrac{\pi}{180}`, 'Remlængde, åben rem, fra delene', '(19.2) s. 549'],
  m9_LEX: [r`L=\sqrt{(2c_d)^2-(D_2-D_1)^2}+\dfrac{\pi}{2}(D_1+D_2)+\dfrac{\pi(D_2-D_1)}{180}\sin^{-1}\!\dfrac{D_2-D_1}{2c_d}`, 'Remlængde, åben rem, samlet formel', '(19.5) s. 549'],
  m9_FI:  [r`F_i=\dfrac{F_1+F_2}{2}`, 'Forspænding (initial tension) i remmen', '(19.6) s. 549'],
  m9_HP:  [r`h_p=(F_1-F_2)\,u`, 'Overført effekt = kraftforskel gange remhastighed', '(19.7) s. 549'],
  m9_FC:  [r`F_c=m'u^{2}=\dfrac{w'_z}{g}\,u^{2}`, 'Centrifugalkraft i remmen (m′ = masse pr. meter)', '(19.8) s. 549'],
  m9_EYT: [r`\dfrac{F_1-F_c}{F_2-F_c}=e^{\mu\phi\pi/180^\circ}`, 'Remfriktion (Euler-Eytelwein) med centrifugalkraft; φ i grader', '(19.9) s. 549'],
  m9_T:   [r`T=(F_1-F_2)\,r`, 'Moment på skiven = kraftforskel gange radius', 'momentligevægt; jf. (19.7) s. 549'],
  m9_AKS: [r`F_{aksel}=F_1+F_2`, 'Remmens samlede træk på akslen (parallelle parter)', 'kraftligevægt; jf. (19.6) s. 549'],
  m9_OPT: [r`h_p=(F_1-F_c)\Big(1-e^{-\mu\phi\pi/180^\circ}\Big)u,\quad u^*=\sqrt{\dfrac{F_1}{3m'}}`, 'Effekt som funktion af hastighed og dens maksimum', 'afledt af (19.7)–(19.9) s. 549']
});

/* ---------- figurer ---------- */
var PIL = function (id, c) { return '<marker id="' + id + '" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="' + c + '"/></marker>'; };
/* én skive, rem over toppen, parterne hænger lodret nedad; phi vises som bue */
function fSkive(id, vis) {
  var kr = id + 'k', mm = id + 'm', hv = id + 'h';
  return '<svg viewBox="0 0 560 260" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif"><defs>' + PIL(kr, '#d63a3a') + PIL(mm, '#5a6b7d') + PIL(hv, '#0a7fc2') + '</defs>' +
    '<circle cx="280" cy="115" r="62" fill="#eef6fc" stroke="#14202d" stroke-width="2"/><circle cx="280" cy="115" r="4" fill="#14202d"/>' +
    '<path d="M214 115 A66 66 0 0 1 346 115" fill="none" stroke="#14202d" stroke-width="6"/>' +
    '<line x1="214" y1="115" x2="214" y2="235" stroke="#14202d" stroke-width="6"/><line x1="346" y1="115" x2="346" y2="235" stroke="#14202d" stroke-width="6"/>' +
    '<line x1="280" y1="115" x2="338" y2="93" stroke="#5a6b7d" stroke-width="1.5" marker-end="url(#' + mm + ')"/>' +
    '<text x="290" y="90" font-size="16" fill="#5a6b7d" font-style="italic">r</text>' +
    '<path d="M240 115 A40 40 0 0 1 320 115" fill="none" stroke="#5a6b7d" stroke-width="1.2" stroke-dasharray="4 3"/>' +
    '<text x="280" y="148" text-anchor="middle" font-size="16" fill="#5a6b7d">' + (vis || 'φ') + '</text>' +
    '<line x1="190" y1="230" x2="190" y2="185" stroke="#d63a3a" stroke-width="3" marker-start="url(#' + kr + ')"/>' +
    '<text x="180" y="212" text-anchor="end" font-size="17" fill="#d63a3a" font-weight="600">F₁</text><text x="180" y="232" text-anchor="end" font-size="12" fill="#5a6b7d">stram part</text>' +
    '<line x1="372" y1="230" x2="372" y2="205" stroke="#d63a3a" stroke-width="3" marker-start="url(#' + kr + ')"/>' +
    '<text x="384" y="222" font-size="17" fill="#d63a3a" font-weight="600">F₂</text><text x="384" y="242" font-size="12" fill="#5a6b7d">slap part</text>' +
    '<path d="M250 30 A56 56 0 0 1 330 30" fill="none" stroke="#0a7fc2" stroke-width="2.5" marker-end="url(#' + hv + ')"/>' +
    '<text x="352" y="30" font-size="15" fill="#0a7fc2">ω</text></svg>';
}
/* åben rem mellem to skiver */
function fTo(id) {
  var kr = id + 'k', mm = id + 'm';
  var c1x = 120, c2x = 420, cy = 130, r1 = 36, r2 = 82, cd = c2x - c1x, a = Math.asin((r2 - r1) / cd), s = Math.sin(a), c = Math.cos(a);
  var P1 = [c1x - r1 * s, cy - r1 * c], P2 = [c2x - r2 * s, cy - r2 * c], P1b = [P1[0], 2 * cy - P1[1]], P2b = [P2[0], 2 * cy - P2[1]];
  function f(p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }
  return '<svg viewBox="0 0 560 260" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif"><defs>' + PIL(kr, '#5a6b7d') + '</defs>' +
    '<circle cx="' + c1x + '" cy="' + cy + '" r="' + r1 + '" fill="#eef6fc" stroke="#14202d" stroke-width="2"/><circle cx="' + c2x + '" cy="' + cy + '" r="' + r2 + '" fill="#eef6fc" stroke="#14202d" stroke-width="2"/>' +
    '<path d="M' + f(P2) + ' L' + f(P1) + ' A' + r1 + ' ' + r1 + ' 0 0 0 ' + f(P1b) + ' L' + f(P2b) + ' A' + r2 + ' ' + r2 + ' 0 1 0 ' + f(P2) + '" fill="none" stroke="#14202d" stroke-width="5"/>' +
    '<line x1="' + c1x + '" y1="' + cy + '" x2="' + c2x + '" y2="' + cy + '" stroke="#5a6b7d" stroke-width="1.2" stroke-dasharray="6 4"/>' +
    '<circle cx="' + c1x + '" cy="' + cy + '" r="3.5" fill="#14202d"/><circle cx="' + c2x + '" cy="' + cy + '" r="3.5" fill="#14202d"/>' +
    '<line x1="' + c1x + '" y1="' + (cy + 20) + '" x2="' + (c1x - 25) + '" y2="' + (cy + 31) + '" stroke="#5a6b7d" stroke-width="1.2"/><text x="' + (c1x - 48) + '" y="' + (cy + 46) + '" font-size="15" fill="#5a6b7d" font-style="italic">r₁</text>' +
    '<line x1="' + c2x + '" y1="' + cy + '" x2="' + (c2x + 58) + '" y2="' + (cy + 58) + '" stroke="#5a6b7d" stroke-width="1.2" marker-end="url(#' + kr + ')"/><text x="' + (c2x + 40) + '" y="' + (cy + 40) + '" font-size="15" fill="#5a6b7d" font-style="italic">r₂</text>' +
    '<line x1="' + c1x + '" y1="238" x2="' + c2x + '" y2="238" stroke="#5a6b7d" stroke-width="1.2" marker-start="url(#' + kr + ')" marker-end="url(#' + kr + ')"/>' +
    '<line x1="' + c1x + '" y1="' + (cy + 4) + '" x2="' + c1x + '" y2="244" stroke="#5a6b7d" stroke-width="0.8"/><line x1="' + c2x + '" y1="' + (cy + 4) + '" x2="' + c2x + '" y2="244" stroke="#5a6b7d" stroke-width="0.8"/>' +
    '<text x="' + ((c1x + c2x) / 2) + '" y="231" text-anchor="middle" font-size="15" fill="#5a6b7d" font-style="italic">c<tspan font-size="11" dy="3">d</tspan></text>' +
    '<text x="' + (c1x - 30) + '" y="' + (cy - 8) + '" font-size="15" fill="#0a7fc2" font-weight="600">φ₁</text><text x="' + (c2x + 6) + '" y="' + (cy - 14) + '" font-size="15" fill="#0a7fc2" font-weight="600">φ₂</text>' +
    '<text x="' + (c1x - 70) + '" y="' + (cy - 54) + '" font-size="13" fill="#5a6b7d">lille skive</text><text x="' + (c2x - 20) + '" y="' + (cy - 98) + '" font-size="13" fill="#5a6b7d">stor skive</text></svg>';
}
var FIG1 = fSkive('m9a'), FIG3 = fSkive('m9b'), FIG5 = fSkive('m9c'), FIG10 = fSkive('m9d');

TEMA[8] = {
kort: 'Remtræk', titel: 'Fladremstransmission og remfriktion',
under: 'En rem overfører moment, fordi den ene part trækker hårdere end den anden. Hvor stor kan forskellen blive, før remmen glider?',
formler: [
  [r`T=(F_1-F_2)\,r,\qquad h_p=(F_1-F_2)\,u`, 'Moment og effekt ud fra stram og slap part'],
  [r`\dfrac{F_1-F_c}{F_2-F_c}=e^{\mu\phi\pi/180^\circ}`, 'Euler-Eytelwein med centrifugalkraft (φ i grader)'],
  [r`F_c=m'u^{2}`, 'Centrifugalkraft: masse pr. meter gange hastighed i anden'],
  [r`F_i=\dfrac{F_1+F_2}{2}`, 'Forspænding'],
  [r`\phi_{1,2}=180^\circ\mp2\alpha,\quad \sin\alpha=\dfrac{r_2-r_1}{c_d}`, 'Omslutningsvinkler, åben rem'],
  [r`L=\sqrt{(2c_d)^2-(D_2-D_1)^2}+\dfrac{\pi}{2}(D_1+D_2)+\dfrac{\pi(D_2-D_1)}{180}\sin^{-1}\!\dfrac{D_2-D_1}{2c_d}`, 'Remlængde'],
  [r`u^*=\sqrt{\dfrac{F_1}{3m'}}`, 'Hastighed for maksimal effekt']],
opg: [

/* ---------------- 1 ---------------- */
{ lvl: 1, titel: 'Tovtrækning om en skive: moment og effekt',
  tekst: [r`En rem løber over en remskive med radius $r=0{,}10\ \text{m}$. Remmen trækker i den stramme part med $F_1=800\ \text{N}$ og i den slappe part med $F_2=300\ \text{N}$. Remmen løber med hastigheden $u=8{,}0\ \text{m/s}$.`, 'Hvor stort er momentet på skiven, og hvor stor effekt overfører remmen?'],
  fig: FIG1,
  calc: function () { var F1 = 800, F2 = 300, rr = 0.10, u = 8; var T = (F1 - F2) * rr, hp = (F1 - F2) * u; return { T: T, hp: hp, dF: F1 - F2 }; },
  svar: [{ k: 'T', lbl: r`$T$`, u: 'N·m' }, { k: 'hp', lbl: r`$h_p$`, u: 'kW' }],
  hint: 'Tænk på tovtrækning: det er forskellen mellem de to holds træk, der flytter midterlinjen, ikke den ene sides træk alene.',
  los: [
    { h: 'Hvorfor er det kun forskellen, der tæller?', f: 'm9_T',
      hv: r`Remmen trækker skiven rundt med $F_1$ på den ene side og bremser den med $F_2$ på den anden. Som i tovtrækning flytter kun nettokraften $F_1-F_2$ noget. Hver kraft har armen $r$ om skivens centrum, så momentet er kraftforskellen gange radius. $T$ er momentet, $F_1$ og $F_2$ er trækkene i stram og slap part, og $r$ er skivens radius.`,
      s: r`$$F_1-F_2=800-300=«dF|N»\ \text{N}$$` },
    { h: 'Moment', f: 'm9_T',
      hv: 'Samme formel, nu med radius i meter.',
      s: r`$$T=(F_1-F_2)\,r=«dF|N»\ \text{N}\cdot0{,}10\ \text{m}=«T|N·m»\ \text{N·m}$$`,
      r: 'Enhed: N gange m giver N·m. Husk at regne radius i meter, ikke i mm.' },
    { h: 'Effekt', f: 'm9_HP',
      hv: r`Effekt er kraft gange hastighed. Remmen flytter sig med $u$, og den kraft, der arbejder, er forskellen $F_1-F_2$. $h_p$ er effekten og $u$ remhastigheden.`,
      s: r`$$h_p=(F_1-F_2)\,u=«dF|N»\ \text{N}\cdot8{,}0\ \text{m/s}=«hp|W:4»\ \text{W}=«hp|kW»\ \text{kW}$$`,
      r: 'N·m/s er det samme som W. Del med 1000 for at få kW.',
      n: 'Tjek: 4 kW er rimeligt for en lille maskine. Hvis du brugte F₁ alene, ville du få 6,4 kW. Det er for meget, fordi den slappe part trækker tilbage.' }] },

/* ---------------- 2 ---------------- */
{ lvl: 1, titel: 'Remmens vej: omslutningsvinkler på to skiver',
  tekst: [r`En åben rem løber mellem to skiver med diametrene $D_1=100\ \text{mm}$ og $D_2=300\ \text{mm}$. Akselafstanden er $c_d=500\ \text{mm}$.`, 'Find længden af den lige rempart AB og omslutningsvinklerne på den lille og den store skive.'],
  fig: function () { return fTo('m9e'); },
  calc: function () { var r1 = 0.05, r2 = 0.15, cd = 0.5; var al = Math.asin((r2 - r1) / cd); var AB = Math.sqrt(cd * cd - (r2 - r1) * (r2 - r1)); return { r1: r1, r2: r2, dr: r2 - r1, al: al / DEG, AB: AB, p1: 180 - 2 * al / DEG, p2: 180 + 2 * al / DEG }; },
  svar: [{ k: 'AB', lbl: r`$AB$`, u: 'mm' }, { k: 'p1', lbl: r`$\phi_1$`, u: '°' }, { k: 'p2', lbl: r`$\phi_2$`, u: '°' }],
  hint: 'Tænk på et bælte om to forskellige tønder: den store tønde har mere bælte omkring sig end den lille.',
  los: [
    { h: 'Radier og skråning', f: 'm9_ALF',
      hv: r`Remmen ligger ikke vandret, fordi skiverne er forskellig store. Hvis man tegner en linje fra den lille skives centrum parallelt med remmen, opstår en retvinklet trekant med hypotenusen $c_d$ (akselafstanden) og den ene katete $r_2-r_1$ (radiusforskellen). Vinklen $\alpha$ er remmens hældning mod forbindelseslinjen mellem akslerne.`,
      s: r`$r_1=50\ \text{mm}$ og $r_2=150\ \text{mm}$, så $r_2-r_1=«dr|mm»\ \text{mm}$. $$\sin\alpha=\frac{100}{500}=0{,}20\ \Rightarrow\ \alpha=\sin^{-1}(0{,}20)=«al|°:4»^\circ$$`,
      r: r`Omvendt sinus: har du $\sin\alpha=x$, så er $\alpha=\sin^{-1}x$ (sin⁻¹-tasten, regneren i grader).` },
    { h: 'Den lige rempart AB', f: 'm9_AB',
      hv: r`Den lige rempart er den anden katete i samme trekant. Pythagoras giver den, når hypotenusen og den ene katete kendes. $c_d$ er akselafstanden og $r_2-r_1$ radiusforskellen.`,
      s: r`$$AB=\sqrt{c_d^2-(r_2-r_1)^2}=\sqrt{500^2-100^2}=\sqrt{240\,000}=«AB|mm:4»\ \text{mm}$$`,
      r: 'Pythagoras: a² + b² = c², så kateten er kvadratroden af hypotenusen i anden minus den anden katete i anden.',
      n: 'Tjek: AB er lidt kortere end akselafstanden på 500 mm. Det skal den være.' },
    { h: 'Omslutningsvinklerne', f: 'm9_PHI',
      hv: r`Ville de to skiver have været lige store, ville remmen gå vandret og omslutte hver skive $180^\circ$. Skråningen $\alpha$ trækker remmen ind mod den lille skive i begge sider (to gange $\alpha$) og lægger det til den store.`,
      s: r`$$\phi_1=180^\circ-2\alpha=180-2\cdot«al|°:4»=«p1|°:4»^\circ,\qquad \phi_2=180^\circ+2\alpha=«p2|°:4»^\circ$$`,
      n: r`Tjek: $\phi_1+\phi_2=360^\circ$. Den lille skive har den mindste omslutningsvinkel, så det er den, remmen glider på først.` }] },

/* ---------------- 3 ---------------- */
{ lvl: 1, titel: 'Rebet om pullerten: slap part ud fra stram part',
  tekst: [r`En fladrem løber langsomt (så centrifugalkraften kan ses bort fra) over en skive, som den omslutter $\phi=180^\circ$. Friktionskoefficienten mellem rem og skive er $\mu=0{,}30$. Den stramme part trækker med $F_1=1500\ \text{N}$, og remmen er lige ved at glide.`, 'Find kraften $F_2$ i den slappe part og forholdet $F_1/F_2$.'],
  fig: FIG3,
  calc: function () { var F1 = 1500, mu = 0.30, ph = 180; var e = Math.exp(mu * ph * DEG); return { mur: mu * ph * DEG, e: e, F2: F1 / e }; },
  svar: [{ k: 'e', lbl: r`$F_1/F_2$`, u: '' }, { k: 'F2', lbl: r`$F_2$`, u: 'N' }],
  hint: 'En sømand holder et skib med ét reb om en pullert. Hver gang rebet går rundt, kan han holde eksponentielt mere.',
  los: [
    { h: 'Hvorfor en eksponentialfunktion?', f: 'm9_EYT',
      hv: r`Hvert lille stykke rem presses mod skiven af selve remkraften, og friktionen tager en fast procentdel af den. Procent af procent giver eksponentiel vækst, ligesom rebet om pullerten. Remmen glider, når forholdet mellem stram og slap part når $e^{\mu\phi\pi/180^\circ}$. Her er $F_c\approx0$ (langsom rem), så formlen forenkles til $F_1/F_2=e^{\mu\phi\pi/180^\circ}$. $\mu$ er friktionskoefficienten og $\phi$ omslutningsvinklen i grader.`,
      s: r`$$\mu\phi\frac{\pi}{180^\circ}=0{,}30\cdot180\cdot\frac{\pi}{180}=0{,}30\cdot\pi=«mur:4»$$`,
      r: 'Grader til radianer: gang med π/180. Her bliver 180° til π rad. Eksponenten skal være et rent tal uden enhed.' },
    { h: 'Forholdet F₁/F₂',
      s: r`$$\frac{F_1}{F_2}=e^{«mur:4»}=«e:4»$$`,
      r: 'e^x med regnerens e^x-tast.',
      n: 'Tjek: forholdet er større end 1. Det skal det være, fordi den stramme part trækker hårdere.' },
    { h: 'Isolér F₂', f: 'm9_EYT',
      hv: r`Vi kender $F_1$ og forholdet og søger $F_2$.`,
      s: r`$$F_2=\frac{F_1}{e^{\mu\phi\pi/180^\circ}}=\frac{1500}{«e:4»}=«F2|N:4»\ \text{N}$$`,
      r: 'Isolér F₂: gang begge sider med F₂ og del med forholdet, så F₂ = F₁ divideret med forholdet.',
      n: 'Tjek: F₂ er under halvdelen af F₁. Remmen kan altså overføre en kraftforskel på godt 900 N.' }] },

/* ---------------- 4 ---------------- */
{ lvl: 2, titel: 'Fra motoreffekt til remkræfter',
  tekst: [r`En fladrem skal overføre effekten $h_p=7{,}5\ \text{kW}$ ved remhastigheden $u=10\ \text{m/s}$. Omslutningsvinklen er $\phi=170^\circ$ og $\mu=0{,}40$. Centrifugalkraften kan ses bort fra, og remmen er lige ved at glide.`, 'Find $F_1$, $F_2$ og forspændingen $F_i$.'],
  fig: FIG1,
  calc: function () { var P = 7500, u = 10, mu = 0.4, ph = 170; var e = Math.exp(mu * ph * DEG); var dF = P / u; var F2 = dF / (e - 1), F1 = F2 * e; return { dF: dF, mur: mu * ph * DEG, e: e, F2: F2, F1: F1, Fi: (F1 + F2) / 2, aks: F1 + F2 }; },
  svar: [{ k: 'F1', lbl: r`$F_1$`, u: 'N' }, { k: 'F2', lbl: r`$F_2$`, u: 'N' }, { k: 'Fi', lbl: r`$F_i$`, u: 'N' }],
  hint: 'To ubekendte, to oplysninger: effekten giver forskellen F₁ − F₂, friktionen giver forholdet F₁/F₂.',
  los: [
    { h: 'Første oplysning: forskellen', f: 'm9_HP',
      hv: r`Effekten er kraftforskellen gange hastigheden. Vi kender begge dele af højre side, så vi finder $F_1-F_2$.`,
      s: r`$7{,}5\ \text{kW}=7500\ \text{W}$. $$F_1-F_2=\frac{h_p}{u}=\frac{7500}{10}=«dF|N»\ \text{N}$$`,
      r: 'Isolér F₁ − F₂ ved at dividere begge sider med u. Husk kW til W (gang med 1000).' },
    { h: 'Anden oplysning: forholdet', f: 'm9_EYT',
      hv: r`Remmen er lige ved at glide, og $F_c\approx0$. Så er $F_1=F_2\cdot e^{\mu\phi\pi/180^\circ}$.`,
      s: r`$$\mu\phi\frac{\pi}{180}=0{,}40\cdot170\cdot\frac{\pi}{180}=«mur:4»\quad\Rightarrow\quad F_1=F_2\cdot e^{«mur:4»}=«e:4»\,F_2$$` },
    { h: 'To ligninger, to ubekendte',
      s: r`Indsæt $F_1=«e:4»\,F_2$ i $F_1-F_2=«dF|N»$: $$(«e:4»-1)\,F_2=«dF|N»\ \Rightarrow\ F_2=\frac{«dF|N»}{«e:4»-1}=«F2|N:4»\ \text{N}$$ $$F_1=«e:4»\cdot«F2|N:4»=«F1|N:4»\ \text{N}$$`,
      r: 'Substitution: erstat den ene ubekendte med et udtryk i den anden, så der kun er én tilbage. Sæt F₂ uden for parentes: e·F₂ − F₂ = (e − 1)·F₂.',
      n: r`Tjek: $F_1-F_2=«dF|N:4»$ N som krævet.` },
    { h: 'Forspændingen', f: 'm9_FI',
      hv: r`Forspændingen er den ens kraft, remmen monteres med. Når der overføres moment, stiger den ene part og falder den anden, og forspændingen er gennemsnittet. $F_i$ er forspændingen.`,
      s: r`$$F_i=\frac{F_1+F_2}{2}=\frac{«F1|N:4»+«F2|N:4»}{2}=«Fi|N:4»\ \text{N}$$`,
      n: r`Akslen skal bære $F_1+F_2=«aks|N:4»$ N, altså mere end dobbelt så meget som kraftforskellen, der overfører effekten. Det er remtrækkets skjulte pris.` }] },

/* ---------------- 5 ---------------- */
{ lvl: 2, titel: 'Når remmen løber hurtigt: centrifugalkraften',
  tekst: [r`En fladrem har massen $m'=0{,}60\ \text{kg/m}$ og løber med $u=25\ \text{m/s}$ over en skive med radius $r=0{,}25\ \text{m}$ og omslutningsvinklen $\phi=180^\circ$. $\mu=0{,}30$, og remmen tåler maksimalt $F_1=2800\ \text{N}$.`, 'Find centrifugalkraften $F_c$, den mindste slappe part $F_2$ og det maksimale moment $T$.'],
  fig: FIG5,
  calc: function () { var m = 0.6, u = 25, rr = 0.25, mu = 0.3, ph = 180, F1 = 2800; var Fc = m * u * u, e = Math.exp(mu * ph * DEG); var F2 = Fc + (F1 - Fc) / e; var F20 = F1 / e; return { Fc: Fc, mur: mu * ph * DEG, e: e, dn: F1 - Fc, F2: F2, T: (F1 - F2) * rr, T0: (F1 - F20) * rr, F20: F20 }; },
  svar: [{ k: 'Fc', lbl: r`$F_c$`, u: 'N' }, { k: 'F2', lbl: r`$F_2$`, u: 'N' }, { k: 'T', lbl: r`$T$`, u: 'N·m' }],
  hint: 'Tænk på en snor med en bold i enden, der snurres rundt: den vil flyve ud. Remmen vil også, og det tager noget af trykket mod skiven.',
  los: [
    { h: 'Centrifugalkraften', f: 'm9_FC',
      hv: r`Remmen har masse. Når den løber rundt, vil den flyve ud af cirkelbanen og trækker i sig selv med $F_c$. $m'$ er remmens masse pr. meter, og $u$ er remhastigheden.`,
      s: r`$$F_c=m'u^2=0{,}60\cdot25^2=0{,}60\cdot625=«Fc|N:4»\ \text{N}$$`,
      r: 'Hastigheden skal i anden: 25² = 625. Enheden kg/m · m²/s² giver kg·m/s² = N.' },
    { h: 'Euler-Eytelwein med Fc', f: 'm9_EYT',
      hv: r`Centrifugalkraften løfter remmen fra skiven og lægger sig som en ens kraft oven i begge parter. Den giver ikke tryk og dermed ikke friktion. Derfor trækkes den fra begge parter, før forholdet tages. Opgaven siger, at $F_1$ er sat til remmens grænse.`,
      s: r`$$\mu\phi\frac{\pi}{180}=0{,}30\cdot\pi=«mur:4»,\qquad e^{«mur:4»}=«e:4»$$ $$\frac{F_1-F_c}{F_2-F_c}=«e:4»\ \Rightarrow\ \frac{2800-«Fc|N:4»}{F_2-«Fc|N:4»}=«e:4»$$` },
    { h: 'Isolér F₂', f: 'm9_EYT',
      s: r`$$F_2-F_c=\frac{F_1-F_c}{«e:4»}=\frac{«dn|N:4»}{«e:4»}\ \Rightarrow\ F_2=«Fc|N:4»+\frac{«dn|N:4»}{«e:4»}=«F2|N:4»\ \text{N}$$`,
      r: 'Gang begge sider med nævneren F₂ − F_c, og del med forholdet. Læg så F_c til på begge sider.',
      n: r`Uden centrifugalkraft ville $F_2$ kun være $F_1/e^{\mu\phi}=«F20|N:4»$ N. Centrifugalkraften løfter den slappe part, og det koster moment.` },
    { h: 'Momentet', f: 'm9_T',
      hv: 'Momentet bruger forskellen mellem de to parter gange radius.',
      s: r`$$T=(F_1-F_2)\,r=(2800-«F2|N:4»)\cdot0{,}25=«T|N·m:4»\ \text{N·m}$$`,
      n: r`Tjek: uden centrifugalkraft ville momentet være $«T0|N·m:4»$ N·m. Ved 25 m/s er det altså ca. 13 % mindre.` }] },

/* ---------------- 6 ---------------- */
{ lvl: 2, titel: 'Er friktionen nok? mindste friktionskoefficient mod glidning',
  tekst: [r`En remskive med radius $r=0{,}20\ \text{m}$ skal overføre momentet $T=240\ \text{N·m}$. Remmen er monteret med forspændingen $F_i=1400\ \text{N}$ og omslutter $\phi=180^\circ$. Hastigheden er lav ($F_c\approx0$).`, r`Find $F_1$ og $F_2$ under drift og den mindste friktionskoefficient $\mu$, der forhindrer glidning.`],
  fig: FIG1,
  calc: function () { var T = 240, rr = 0.2, Fi = 1400, ph = 180; var dF = T / rr; var F1 = Fi + dF / 2, F2 = Fi - dF / 2; return { dF: dF, F1: F1, F2: F2, ln: Math.log(F1 / F2), mu: Math.log(F1 / F2) / (ph * DEG) }; },
  svar: [{ k: 'F1', lbl: r`$F_1$`, u: 'N' }, { k: 'F2', lbl: r`$F_2$`, u: 'N' }, { k: 'mu', lbl: r`$\mu_{min}$`, u: '' }],
  hint: 'Vi kender forholdet mellem stram og slap part. Hvor meget friktion skal der til for at holde på det?',
  los: [
    { h: 'Kraftforskellen ud fra momentet', f: 'm9_T',
      hv: r`Momentet fortæller os, hvor stor forskel der skal være mellem de to parter.`,
      s: r`$$F_1-F_2=\frac{T}{r}=\frac{240}{0{,}20}=«dF|N»\ \text{N}$$`,
      r: 'Isolér F₁ − F₂ ved at dividere med r.' },
    { h: 'Hvordan deler forspændingen sig?', f: 'm9_FI',
      hv: r`Forspændingen $F_i$ er gennemsnittet af de to parter. Under drift stiger den stramme part lige så meget, som den slappe falder. Derfor ligger $F_1$ og $F_2$ symmetrisk omkring $F_i$, med halvdelen af forskellen på hver side.`,
      s: r`$$F_1=F_i+\frac{F_1-F_2}{2}=1400+\frac{«dF|N»}{2}=«F1|N:4»\ \text{N},\qquad F_2=1400-600=«F2|N:4»\ \text{N}$$`,
      r: r`Fra $F_i=(F_1+F_2)/2$ og $F_1-F_2=\Delta F$ får man to ligninger, som lægges sammen og trækkes fra hinanden.` },
    { h: 'Mindste friktionskoefficient', f: 'm9_EYT',
      hv: r`Remmen glider, hvis forholdet $F_1/F_2$ kræver mere friktion, end der findes. Grænsen er $F_1/F_2=e^{\mu\phi\pi/180^\circ}$, så den mindste $\mu$ får vi ved at sætte lighedstegn og vende formlen om.`,
      s: r`$$\ln\frac{F_1}{F_2}=\mu\phi\frac{\pi}{180}\ \Rightarrow\ \mu=\frac{\ln(«F1|N:4»/«F2|N:4»)}{\pi}=\frac{«ln:4»}{\pi}=«mu:3»$$`,
      r: 'Naturlig logaritme er den omvendte funktion til e^x: ln(e^x) = x. Tag ln på begge sider og isolér μ. 180° er π rad.',
      n: 'Tjek: for ren læder mod stål ligger μ ofte omkring 0,3–0,4, så 0,29 giver næsten ingen sikkerhed. Er remmen fugtig, glider den.' }] },

/* ---------------- 7 ---------------- */
{ lvl: 2, titel: 'Hvor meget koster centrifugalkraften i effekt?',
  tekst: [r`En fladrem med $m'=0{,}50\ \text{kg/m}$ løber over en skive med $\phi=180^\circ$ og $\mu=0{,}35$. Remmen tåler $F_1=3000\ \text{N}$. Remmen kører med $u=30\ \text{m/s}$.`, 'Find den effekt, remmen kan overføre, og sammenlign med den effekt, den ville kunne overføre, hvis centrifugalkraften ikke fandtes.'],
  calc: function () { var m = 0.5, u = 30, mu = 0.35, ph = 180, F1 = 3000; var e = Math.exp(mu * ph * DEG); var Fc = m * u * u; var F2 = Fc + (F1 - Fc) / e, F20 = F1 / e; var P = (F1 - F2) * u, P0 = (F1 - F20) * u; return { Fc: Fc, e: e, F2: F2, F20: F20, P: P, P0: P0, tab: (P0 - P) / P0 }; },
  svar: [{ k: 'P', lbl: r`$h_p$ med $F_c$`, u: 'kW' }, { k: 'P0', lbl: r`$h_p$ uden $F_c$`, u: 'kW' }, { k: 'tab', lbl: 'tab i effekt', u: '%' }],
  hint: 'Jo hurtigere remmen løber, jo mere af dens trækstyrke bruges på at holde sig selv rundt. Hvad er der tilbage til nyttigt arbejde?',
  los: [
    { h: 'Centrifugalkraften og den slappe part', f: ['m9_FC', 'm9_EYT'],
      hv: r`Første skridt er det samme som i opgave 5: først $F_c$, derefter $F_2$ fra Euler-Eytelwein med centrifugalkraft.`,
      s: r`$$F_c=m'u^2=0{,}50\cdot30^2=«Fc|N:4»\ \text{N},\qquad e^{\mu\phi\pi/180}=e^{0{,}35\pi}=«e:4»$$ $$F_2=F_c+\frac{F_1-F_c}{e^{\mu\phi\pi/180}}=«Fc|N:4»+\frac{3000-«Fc|N:4»}{«e:4»}=«F2|N:4»\ \text{N}$$` },
    { h: 'Effekten med centrifugalkraft', f: 'm9_HP',
      hv: r`Effekten er stadig kraftforskellen gange hastigheden, men nu med den $F_2$, der er hævet af centrifugalkraften.`,
      s: r`$$h_p=(F_1-F_2)\,u=(3000-«F2|N:4»)\cdot30=«P|W:4»\ \text{W}=«P|kW:4»\ \text{kW}$$` },
    { h: 'Effekten uden centrifugalkraft', f: ['m9_HP', 'm9_EYT'],
      hv: r`Med $F_c=0$ er $F_2=F_1/e^{\mu\phi\pi/180}$, så kraftforskellen er størst mulig.`,
      s: r`$$F_2=\frac{3000}{«e:4»}=«F20|N:4»\ \text{N}\ \Rightarrow\ h_p=(3000-«F20|N:4»)\cdot30=«P0|kW:4»\ \text{kW}$$` },
    { h: 'Tabet',
      s: r`$$\frac{h_{p,uden}-h_{p,med}}{h_{p,uden}}=\frac{«P0|kW:4»-«P|kW:4»}{«P0|kW:4»}=«tab|%:3»\ \%$$`,
      r: 'Procent: den ændring, der er forsvundet, divideret med udgangspunktet, ganget med 100.',
      n: r`Ved $10\ \text{m/s}$ ville tabet kun være ca. 2 %, fordi $F_c$ vokser med kvadratet på hastigheden: tredobles hastigheden, bliver centrifugalkraften 9 gange så stor.` }] },

/* ---------------- 8 ---------------- */
{ lvl: 3, titel: 'Hurtigst er ikke bedst: hastigheden for maksimal effekt',
  tekst: [r`En fladrem med $m'=0{,}40\ \text{kg/m}$ må højst belastes med $F_1=2500\ \text{N}$. Omslutningsvinklen er $\phi=200^\circ$ og $\mu=0{,}30$. Remmen kan køre med forskellige hastigheder, men $F_1$ holdes altid på grænsen.`, r`Find den hastighed $u^*$, som giver størst effekt, centrifugalkraften der, og den maksimale effekt $h_{p,max}$.`],
  calc: function () { var m = 0.4, mu = 0.3, ph = 200, F1 = 2500; var e = Math.exp(mu * ph * DEG), k = 1 - 1 / e; var us = Math.sqrt(F1 / (3 * m)); var Fc = m * us * us; var P = (F1 - Fc) * k * us; var P20 = (F1 - m * 400) * k * 20, P60 = (F1 - m * 3600) * k * 60; return { mur: mu * ph * DEG, e: e, k: k, us: us, Fc: Fc, P: P, P20: P20, P60: P60 }; },
  svar: [{ k: 'us', lbl: r`$u^*$`, u: 'm/s' }, { k: 'Fc', lbl: r`$F_c$ ved $u^*$`, u: 'N' }, { k: 'P', lbl: r`$h_{p,max}$`, u: 'kW' }],
  hint: 'To modsatrettede effekter: højere hastighed giver mere effekt for samme kraft, men centrifugalkraften æder af kraften. Et sted midt imellem er toppen.',
  los: [
    { h: 'Effekten som funktion af hastigheden', f: ['m9_HP', 'm9_EYT', 'm9_FC'],
      hv: r`Fra (19.9) får vi $F_1-F_2=(F_1-F_c)\,(1-e^{-\mu\phi\pi/180^\circ})$: kraftforskellen er $F_1-F_c$ gange en faktor, der kun afhænger af $\mu$ og $\phi$. Det sættes ind i (19.7), og $F_c=m'u^2$ fra (19.8) skrives ud. Resultatet er en funktion af $u$ alene, fordi $F_1$ er fastholdt.`,
      s: r`$$h_p(u)=(F_1-m'u^2)\,k\,u,\qquad k=1-e^{-\mu\phi\pi/180^\circ}$$ med $\mu\phi\pi/180=0{,}30\cdot200\cdot\pi/180=«mur:4»$ og $k=1-e^{-«mur:4»}=«k:4»$.`,
      r: r`Fra forholdet: $F_2-F_c=(F_1-F_c)e^{-x}$, så $F_1-F_2=(F_1-F_c)(1-e^{-x})$ med $x=\mu\phi\pi/180$.` },
    { h: 'Find toppen: differentiér og sæt lig nul', f: 'm9_OPT',
      hv: r`En funktion har sin største værdi, hvor hældningen er nul. Her er $k$ en konstant, og vi differentierer produktet $F_1u-m'u^3$ led for led.`,
      s: r`$$h_p=k\,(F_1u-m'u^3)\ \Rightarrow\ \frac{dh_p}{du}=k\,(F_1-3m'u^2)=0\ \Rightarrow\ u^*=\sqrt{\frac{F_1}{3m'}}$$ $$u^*=\sqrt{\frac{2500}{3\cdot0{,}40}}=\sqrt{2083{,}3}=«us|m/s:4»\ \text{m/s}$$`,
      r: r`Potensreglen: $d(u)/du=1$ og $d(u^3)/du=3u^2$. Sæt $k(F_1-3m'u^2)=0$, flyt leddet over og tag kvadratroden.`,
      n: r`Tjek: ved $u^*$ er $F_c=F_1/3$: en tredjedel af remmens kapacitet går til centrifugalkraft. (Bemærk: præsentationens slide med $\sqrt{(F_1+F_2)/(3m)}$ passer ikke med bogens sammenhænge. Her bruges $F_1$ fra (19.7)–(19.9).)` },
    { h: 'Centrifugalkraften og effekten ved toppen', f: ['m9_FC', 'm9_HP'],
      s: r`$$F_c=m'u^{*2}=0{,}40\cdot2083{,}3=«Fc|N:4»\ \text{N}\ \left(=\tfrac13\cdot2500\right)$$ $$h_{p,max}=(F_1-F_c)\,k\,u^*=(2500-«Fc|N:4»)\cdot«k:4»\cdot«us|m/s:4»=«P|kW:4»\ \text{kW}$$`,
      n: r`Tjek mod andre hastigheder: ved 20 m/s fås $«P20|kW:3»$ kW og ved 60 m/s kun $«P60|kW:3»$ kW. Toppen er altså rigtig. I praksis begrænser remmens levetid og skivens styrke hastigheden til 20–30 m/s, så $u^*$ er en teoretisk grænse.` }] },

/* ---------------- 9 ---------------- */
{ lvl: 3, titel: 'Åben rem mellem to skiver: længde, vinkel og moment',
  tekst: [r`To skiver med diametrene $D_1=150\ \text{mm}$ og $D_2=450\ \text{mm}$ drives af en åben fladrem. Akselafstanden er $c_d=1{,}20\ \text{m}$. Remmen kører langsomt ($F_c\approx0$), $\mu=0{,}30$, og $F_1=1800\ \text{N}$ er remmens grænse.`, r`Find remlængden $L$ (to måder), omslutningsvinklen $\phi_1$ på den lille skive, den mindste slappe part $F_2$ og det største moment $T_1$ på den lille skive.`],
  fig: function () { return fTo('m9f'); },
  calc: function () { var D1 = 0.15, D2 = 0.45, cd = 1.2, mu = 0.3, F1 = 1800; var r1 = D1 / 2, r2 = D2 / 2; var al = Math.asin((r2 - r1) / cd); var AB = Math.sqrt(cd * cd - (r2 - r1) * (r2 - r1)); var p1 = 180 - 2 * al / DEG, p2 = 180 + 2 * al / DEG; var L2 = 2 * AB + r1 * p1 * DEG + r2 * p2 * DEG; var L5 = Math.sqrt(Math.pow(2 * cd, 2) - Math.pow(D2 - D1, 2)) + PI / 2 * (D1 + D2) + PI * (D2 - D1) / 180 * (Math.asin((D2 - D1) / (2 * cd)) / DEG); var e = Math.exp(mu * p1 * DEG); var F2 = F1 / e; return { dr: r2 - r1, al: al / DEG, AB: AB, p1: p1, p2: p2, a1: r1 * p1 * DEG, a2: r2 * p2 * DEG, L2: L2, L5: L5, mur: mu * p1 * DEG, e: e, F2: F2, T1: (F1 - F2) * r1 }; },
  svar: [{ k: 'L2', lbl: r`$L$`, u: 'm' }, { k: 'p1', lbl: r`$\phi_1$`, u: '°' }, { k: 'F2', lbl: r`$F_2$`, u: 'N' }, { k: 'T1', lbl: r`$T_1$`, u: 'N·m' }],
  hint: 'Remmen glider altid først på den lille skive, fordi den har mindst bælte rundt om sig. Brug dens vinkel.',
  los: [
    { h: 'Geometri: vinkel og lige stykke', f: ['m9_ALF', 'm9_AB', 'm9_PHI'],
      hv: r`Samme trekant som i opgave 2: hypotenusen er $c_d$ og kateten er radiusforskellen $r_2-r_1$.`,
      s: r`$r_1=75\ \text{mm}$, $r_2=225\ \text{mm}$, så $r_2-r_1=«dr|mm»\ \text{mm}$. $$\alpha=\sin^{-1}\frac{150}{1200}=«al|°:4»^\circ,\qquad AB=\sqrt{1200^2-150^2}=«AB|m:5»\ \text{m}$$ $$\phi_1=180-2\alpha=«p1|°:4»^\circ,\qquad \phi_2=180+2\alpha=«p2|°:4»^\circ$$` },
    { h: 'Remlængde, første måde: delene sat sammen', f: 'm9_L',
      hv: r`Remmen består af to lige stykker (øverst og nederst) og to buer, en om hver skive. Bue = radius gange vinkel i radianer, og $\pi/180$ omregner graderne.`,
      s: r`$$L=2\,AB+r_1\phi_1\frac{\pi}{180}+r_2\phi_2\frac{\pi}{180}=2\cdot«AB|m:5»+«a1|m:4»+«a2|m:4»=«L2|m:5»\ \text{m}$$` },
    { h: 'Remlængde, anden måde: den samlede formel', f: 'm9_LEX',
      hv: r`Bogens (19.5) er det samme resultat, men uden mellemregning af $\alpha$. Det er en god kontrol. Her indgår diametrene $D_1$ og $D_2$.`,
      s: r`$$L=\sqrt{2{,}4^2-0{,}30^2}+\frac{\pi}{2}(0{,}60)+\frac{\pi\cdot0{,}30}{180}\sin^{-1}\frac{0{,}30}{2{,}4}=«L5|m:5»\ \text{m}$$`,
      n: 'Tjek: de to metoder giver samme remlængde. (Bemærk: bogens eksempel 19.1 angiver en remlængde, der ikke passer med formlerne (19.2)/(19.5). Beregn selv remlængden, som her.)' },
    { h: 'Slappe part på den lille skive', f: 'm9_EYT',
      hv: r`Remmen glider først, hvor omslutningsvinklen er mindst, altså på den lille skive: $\phi_1$. $F_c\approx0$ (langsom rem), så $F_1/F_2=e^{\mu\phi_1\pi/180^\circ}$.`,
      s: r`$$\mu\phi_1\frac{\pi}{180}=0{,}30\cdot«p1|°:4»\cdot\frac{\pi}{180}=«mur:4»,\qquad e^{«mur:4»}=«e:4»$$ $$F_2=\frac{F_1}{e^{\mu\phi_1\pi/180}}=\frac{1800}{«e:4»}=«F2|N:4»\ \text{N}$$` },
    { h: 'Momentet på den lille skive', f: 'm9_T',
      hv: r`Momentet på den lille skive bruger dens egen radius $r_1$.`,
      s: r`$$T_1=(F_1-F_2)\,r_1=(1800-«F2|N:4»)\cdot0{,}075=«T1|N·m:4»\ \text{N·m}$$`,
      n: r`Tjek: på den store skive er momentet tre gange så stort ($r_2=3r_1$), men det er den lille skive, der bestemmer, hvor meget remmen kan overføre.` }] },

/* ---------------- 10 · eksamens-tvilling ---------------- */
{ lvl: 3, eks: true, titel: 'Eksamen: Fladremstransmission, slap part og moment',
  tekst: [r`En fladremstransmission, der arbejder ved lav hastighed ($F_c\approx0$), har en omslutningsvinkel $\phi=200^\circ$ og en friktionskoefficient $\mu=0{,}30$. Den maksimalt tilladelige remspænding er $F_1=2400\ \text{N}$.`, r`Bestem den minimale kraft i den slappe rempart $F_2$ og det maksimale moment $T$, der overføres af en remskive med radius $r=0{,}15\ \text{m}$.`],
  fig: FIG10,
  calc: function () { var mu = 0.30, ph = 200, F1 = 2400, rr = 0.15; var x = mu * ph * DEG, e = Math.exp(x), F2 = F1 / e; return { x: x, e: e, F2: F2, dF: F1 - F2, T: (F1 - F2) * rr, aks: F1 + F2, Fi: (F1 + F2) / 2 }; },
  svar: [{ k: 'F2', lbl: r`$F_2$`, u: 'N' }, { k: 'T', lbl: r`$T$`, u: 'N·m' }],
  hint: 'Samme billede som rebet om pullerten: kun den kraftforskel, friktionen kan holde, kan overføres. Husk vinklen i radianer.',
  los: [
    { h: 'Hvad er givet, og hvad skal findes?',
      hv: r`Lav hastighed betyder $F_c\approx0$, så centrifugalkraften er ude af billedet. Remmen skal være lige ved at glide, når $F_1$ er på sit maksimum, så $F_2$ er den <i>mindste</i> slappe part, der holder. Givet: $\phi=200^\circ$, $\mu=0{,}30$, $F_1=2400$ N, $r=0{,}15$ m. Søgt: $F_2$ og $T$.` },
    { h: 'Friktionsforstærkningen', f: 'm9_EYT',
      hv: r`Med $F_c=0$ bliver (19.9) til $F_1/F_2=e^{\mu\phi\pi/180^\circ}$. Eksponenten skal være et rent tal: $\phi$ skal i radianer (gang med $\pi/180$), ellers bliver tallet astronomisk.`,
      s: r`$$\mu\phi\frac{\pi}{180}=0{,}30\cdot200\cdot\frac{\pi}{180}=«x:4»,\qquad e^{«x:4»}=«e:4»$$`,
      r: r`Grader til radianer: gang med $\pi/180$. $200^\circ=3{,}491$ rad. Slår du fejlen "200 i stedet for 3,49" i, får du $e^{60}$.` },
    { h: 'Den slappe part', f: 'm9_EYT',
      s: r`$$F_2=\frac{F_1}{e^{\mu\phi\pi/180}}=\frac{2400}{«e:4»}=«F2|N:4»\ \text{N}$$`,
      r: 'Isolér F₂ ved at dividere F₁ med forholdet.',
      n: r`Tjek: $F_2$ er under halvdelen af $F_1$. Havde remmen kun omsluttet $180^\circ$, skulle den slappe part være større.` },
    { h: 'Maksimalt moment', f: 'm9_T',
      hv: r`Momentet bruger forskellen mellem parterne, ikke $F_1$ alene. Radius i meter.`,
      s: r`$$T=(F_1-F_2)\,r=(2400-«F2|N:4»)\cdot0{,}15=«dF|N:4»\cdot0{,}15=«T|N·m:4»\ \text{N·m}$$`,
      n: r`Tjek: ($F_1\cdot r=360$ N·m ville være for stort: det glemmer, at den slappe part trækker tilbage.)` },
    { h: 'Bonus: hvad skal akslen bære?', f: ['m9_FI', 'm9_AKS'],
      hv: r`Remmens to parter er parallelle, så de lægges sammen på akslen. Forspændingen er gennemsnittet.`,
      s: r`$$F_{aksel}=F_1+F_2=«aks|N:4»\ \text{N},\qquad F_i=\frac{F_1+F_2}{2}=«Fi|N:4»\ \text{N}$$`,
      n: 'Akslen bærer mere end dobbelt så meget som den nettokraft, der overfører momentet. Det er remtrækkets skjulte pris.' }] }
]};
})();
