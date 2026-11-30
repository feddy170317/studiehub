/* tema07.js · DYN2 tema 07: Bil på skråplan (energibevarelse + energimetoden for svingning). 10 opgaver (3 let, 4 mellem, 3 svær), nr. 10 er eksamens-tvilling. */
(function () {
'use strict';
var r = String.raw, PI = Math.PI, G = 9.81, RAD = PI / 180;

/* formler brugt i løsningerne: [tex, navn, bogreference] (Hibbeler, Engineering Mechanics: Dynamics) */
Object.assign(FORM, {
  d7_T:     [r`T=\tfrac12\,m\,v_G^2+\tfrac12\,I_G\,\omega^2`, 'Kinetisk energi af et stift legeme', '(18-2) s. 474'],
  d7_TTR:   [r`T=\tfrac12\,m\,v_G^2`, 'Kinetisk energi ved ren translation', '(18-3) s. 475'],
  d7_IDISK: [r`I_G=\tfrac12\,m\,r^2`, 'Inertimoment for en jævn, massiv skive', 'afsnit 17.1 s. 414 (tabel bag i bogen)'],
  d7_IRING: [r`I_G=m\,r^2`, 'Inertimoment for en tynd ring', 'afsnit 17.1 s. 414 (tabel bag i bogen)'],
  d7_ROLL:  [r`v_G=\omega\,r`, 'Rulning uden glidning', 'afsnit 16.4 s. 333'],
  d7_VG:    [r`V_g=W\,y_G`, 'Potentiel energi i tyngdefeltet', '(18-15) s. 495'],
  d7_VE:    [r`V_e=\tfrac12\,k\,s^2`, 'Potentiel energi i en fjeder', '(18-16) s. 495'],
  d7_V:     [r`V=V_g+V_e`, 'Samlet potentiel energi', '(18-17) s. 496'],
  d7_E:     [r`T_1+V_1=T_2+V_2`, 'Energibevarelse (ingen ikke-konservative kræfter)', '(18-18) s. 496'],
  d7_LIGEV: [r`\textstyle\sum F_x=m\,(a_G)_x=0`, 'Kraftligevægt langs planet (a = 0)', 'afsnit 17.3 s. 429'],
  d7_WN:    [r`\omega_n=\sqrt{\dfrac{k}{m}}`, 'Vinkelfrekvens for udæmpet svingning', '(22-2) s. 638'],
  d7_SVING: [r`\ddot x+\omega_n^2\,x=0`, 'Bevægelsesligning for udæmpet svingning', '(22-1) s. 638'],
  d7_F:     [r`f=\dfrac{1}{\tau}=\dfrac{\omega_n}{2\pi}`, 'Egenfrekvens og periode', '(22-14) s. 640'],
  d7_EM:    [r`\tfrac12\,m_{eq}\,\dot x^2+\tfrac12\,k\,x^2=\text{konstant}`, 'Energimetoden: T + V er konstant', '(22-17) s. 651']
});

/* ---------- figurer ---------- */
function defs(id) {
  var s = '<defs>';
  [['r', '#d63a3a'], ['b', '#0a7fc2'], ['g', '#5a6b7d']].forEach(function (c) {
    s += '<marker id="' + id + c[0] + '" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="' + c[1] + '"/></marker>';
  });
  return s + '</defs>';
}
function wheel(cx, cy, rr) {
  return '<circle cx="' + cx + '" cy="' + cy + '" r="' + rr + '" fill="#eef6fc" stroke="#14202d" stroke-width="2"/><line x1="' + cx + '" y1="' + cy + '" x2="' + (cx + rr) + '" y2="' + cy + '" stroke="#14202d" stroke-width="2"/><circle cx="' + cx + '" cy="' + cy + '" r="2.5" fill="#14202d"/>';
}
function spring(x0, x1, y, n) {
  var d = 'M' + x0 + ',' + y + ' L' + (x0 + 14) + ',' + y, w = (x1 - x0 - 28) / n, i;
  for (i = 0; i < n; i++) d += ' L' + (x0 + 14 + w * (i + 0.25)) + ',' + (y - 10) + ' L' + (x0 + 14 + w * (i + 0.75)) + ',' + (y + 10);
  return '<path d="' + d + ' L' + (x1 - 14) + ',' + y + ' L' + x1 + ',' + y + '" fill="none" stroke="#14202d" stroke-width="2"/>';
}
var SV = '<svg viewBox="0 0 560 260" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">';
/* skråplan, 30° (skitse). Lokalt koordinatsystem: x ned ad planet, y vinkelret ind i planet; objekter står ved y<0 */
function slope(id, inner) {
  return SV + defs(id) +
    '<polygon points="60,30 406.4,230 60,230" fill="#f6f9fc" stroke="#14202d" stroke-width="2"/>' +
    '<g transform="translate(60,30) rotate(30)"><rect x="-8" y="-80" width="8" height="80" fill="#c9d4df" stroke="#14202d" stroke-width="2"/>' + inner + '</g>' +
    '<text x="352" y="222" font-size="16" fill="#14202d">φ</text></svg>';
}
function xpil(id, x0, x1) {
  return '<line x1="' + x0 + '" y1="-90" x2="' + x1 + '" y2="-90" stroke="#0a7fc2" stroke-width="2" marker-end="url(#' + id + 'b)"/><text x="' + (x1 + 8) + '" y="-85" font-size="16" fill="#0a7fc2">x</text>';
}
function bil(id, lab) {
  return slope(id, spring(0, 160, -40, 7) +
    '<rect x="160" y="-58" width="150" height="32" rx="5" fill="#eef6fc" stroke="#14202d" stroke-width="2"/>' + wheel(185, -13, 13) + wheel(285, -13, 13) +
    '<line x1="0" y1="0" x2="400" y2="0" stroke="#14202d" stroke-width="2"/>' +
    '<text x="12" y="-52" font-size="15" fill="#14202d">k</text><text x="196" y="-40" font-size="14" fill="#14202d">' + lab + '</text>' + xpil(id, 160, 230));
}
function klods(id) {
  return slope(id, spring(0, 160, -30, 7) +
    '<rect x="160" y="-50" width="60" height="50" fill="#eef6fc" stroke="#14202d" stroke-width="2"/>' +
    '<line x1="0" y1="0" x2="400" y2="0" stroke="#14202d" stroke-width="2"/>' +
    '<text x="12" y="-42" font-size="15" fill="#14202d">k</text><text x="178" y="-20" font-size="15" fill="#14202d">m</text>' + xpil(id, 160, 230));
}
var FIG_KLODS = klods('d7o2');
var FIG_BIL6 = (function () {   /* vogn uden roterende hjul-pointe: samme tegning som bilen, men mærket m */
  return bil('d7o6', 'vogn');
})();
var FIG_BIL8 = bil('d7o8', 'bil');
var FIG_BIL9 = bil('d7o9', 'bil');
var FIG_BIL10 = bil('d7o10', 'bil');
var FIG_VOGN = SV + defs('d7o4') +
  '<line x1="40" y1="200" x2="520" y2="200" stroke="#14202d" stroke-width="2"/>' +
  '<rect x="150" y="110" width="260" height="55" rx="6" fill="#eef6fc" stroke="#14202d" stroke-width="2"/>' +
  wheel(190, 182, 18) + wheel(370, 182, 18) +
  '<text x="230" y="143" font-size="16" fill="#14202d">karosseri</text>' +
  '<line x1="420" y1="130" x2="500" y2="130" stroke="#0a7fc2" stroke-width="2" marker-end="url(#d7o4b)"/><text x="440" y="120" font-size="16" fill="#0a7fc2">v</text>' +
  '<text x="150" y="228" font-size="15" fill="#5a6b7d">fire ens hjul (to ses), hvert m<tspan baseline-shift="sub" font-size="11">w</tspan>, radius r</text></svg>';
var FIG_CYL5 = SV + defs('d7o5') +
  '<polygon points="60,30 406.4,230 60,230" fill="#f6f9fc" stroke="#14202d" stroke-width="2"/>' +
  '<g transform="translate(60,30) rotate(30)"><line x1="0" y1="0" x2="400" y2="0" stroke="#14202d" stroke-width="2"/>' +
  wheel(150, -34, 34) + '<path d="M150,-84 A50,50 0 0 1 200,-34" fill="none" stroke="#0a7fc2" stroke-width="2" marker-end="url(#d7o5b)"/><text x="196" y="-76" font-size="15" fill="#0a7fc2">ω</text>' +
  '<line x1="0" y1="-14" x2="0" y2="-14" /><line x1="150" y1="22" x2="300" y2="22" stroke="#5a6b7d" stroke-width="1.5" marker-start="url(#d7o5g)" marker-end="url(#d7o5g)"/><text x="220" y="42" font-size="15" fill="#5a6b7d">L</text></g>' +
  '<text x="352" y="222" font-size="16" fill="#14202d">φ</text></svg>';
var FIG_CYL7 = SV + defs('d7o7') +
  '<line x1="40" y1="190" x2="520" y2="190" stroke="#14202d" stroke-width="2"/>' +
  '<rect x="40" y="90" width="10" height="100" fill="#c9d4df" stroke="#14202d" stroke-width="2"/>' +
  spring(50, 230, 140, 7) + wheel(290, 140, 50) +
  '<line x1="290" y1="140" x2="290" y2="140"/><text x="130" y="118" font-size="16" fill="#14202d">k</text>' +
  '<line x1="350" y1="140" x2="440" y2="140" stroke="#0a7fc2" stroke-width="2" marker-end="url(#d7o7b)"/><text x="395" y="130" font-size="16" fill="#0a7fc2">x</text>' +
  '<text x="262" y="215" font-size="15" fill="#5a6b7d">ruller uden glidning: m, r</text></svg>';

/* ---------- fælles beregning for "bil på skråplan" (opg 8–10 og eksamensopgaven) ---------- */
function bilCalc(mCar, mw, rot, k, phi, x) {   /* rot = 1,5 for jævne skiver (I=½mr²), 2 for ringe (I=mr²) */
  var meq = mCar + 4 * mw * rot, mtot = mCar + 4 * mw, Fg = mtot * G * Math.sin(phi * RAD);
  var E = Fg * x - 0.5 * k * x * x, v = Math.sqrt(2 * E / meq), wn = Math.sqrt(k / meq);
  return { meq: meq, mtot: mtot, Fg: Fg, Ug: Fg * x, Ue: 0.5 * k * x * x, E: E, v: v, wn: wn, f: wn / (2 * PI), tau: 2 * PI / wn, xeq: Fg / k, vmax: Fg / k * wn };
}

TEMA[6] = {
  kort: 'Skråplan',
  titel: 'Bil på skråplan',
  under: 'Hjul der både kører og drejer, energibevarelse ned ad planet og egenfrekvens med energimetoden.',
  formler: [
    [r`T=\tfrac12 m v_G^2+\tfrac12 I_G\omega^2,\quad v_G=\omega r`, 'Kinetisk energi af rullende legeme (ingen glidning)'],
    [r`I_G=\tfrac12 mr^2\ \text{(skive)},\quad I_G=mr^2\ \text{(ring)}`, 'Inertimoment om tyngdepunktet'],
    [r`m_{eq}=m_{\text{uden hjul}}+\textstyle\sum\big(m_w+I_G/r^2\big)`, 'Ækvivalent masse: det, der skal accelereres'],
    [r`V_g=-W\,x\sin\varphi,\quad V_e=\tfrac12 k x^2`, 'Potentiel energi, x ned ad planet fra ustrakt fjeder'],
    [r`T_1+V_1=T_2+V_2`, 'Energibevarelse: rulning uden glidning udfører intet arbejde'],
    [r`k\,x_{eq}=W\sin\varphi`, 'Ligevægtsforlængelse af fjederen'],
    [r`\omega_n=\sqrt{k/m_{eq}},\quad f=\omega_n/2\pi`, 'Egenfrekvens (m_eq, ikke m_tot)']
  ],
  opg: [

/* ===== 1 · LET · Dåse der ruller ===== */
{ lvl: 1, titel: 'Dåse der ruller hen ad bordet',
  tekst: [r`En tomatdåse regnes som en jævn, massiv cylinder med $m=0{,}40\ \text{kg}$ og $r=0{,}040\ \text{m}$. Den ruller uden at glide hen ad et bord med tyngdepunktsfarten $v=1{,}5\ \text{m/s}$.`,
          r`Find dåsens samlede kinetiske energi, og hvor stor en andel af den der skyldes drejningen.`],
  calc: function () { var m = 0.40, rr = 0.040, v = 1.5, I = 0.5 * m * rr * rr, w = v / rr, Tt = 0.5 * m * v * v, Tr = 0.5 * I * w * w, T = Tt + Tr;
    return { I: I, w: w, Tt: Tt, Tr: Tr, T: T, andel: Tr / T }; },
  svar: [{ k: 'T', lbl: r`$T$`, u: 'J' }, { k: 'andel', lbl: r`andel til drejning`, u: '%' }],
  hint: 'Skub en dåse hen ad bordet uden at den drejer: kun den ene slags energi. Lad den rulle: nu snurrer den også.',
  los: [
    { h: 'Hverdagsbilledet: dåsen både flytter sig og drejer',
      hv: 'Når dåsen ruller, flyttes hele dåsen fremad, og samtidig snurrer den rundt om sin egen akse. Begge dele koster energi. Glider du en dåse uden at den drejer, bruger du kun den første del.' },
    { h: 'Kinetisk energi af et stift legeme', f: 'd7_T',
      hv: r`Dåsen er et stift legeme, der både translaterer og roterer. Bogens (18-2) lægger de to bidrag sammen: $m$ er massen, $v_G$ tyngdepunktets fart, $I_G$ inertimomentet om tyngdepunktet og $\omega$ vinkelhastigheden.`,
      s: r`$$T=\underbrace{\tfrac12 m v_G^2}_{\text{kørsel}}+\underbrace{\tfrac12 I_G\omega^2}_{\text{drejning}}$$` },
    { h: r`Find $\omega$ og $I_G$`, f: ['d7_ROLL', 'd7_IDISK'],
      hv: r`Dåsen ruller uden at glide, så kontaktpunktet mod bordet står stille et øjeblik. Det giver $v_G=\omega r$. Dåsen er en jævn massiv cylinder, så $I_G=\tfrac12mr^2$.`,
      s: r`$$\omega=\frac{v}{r}=\frac{1{,}5}{0{,}040}=«w|rad/s:3»\ \text{rad/s},\qquad I_G=\tfrac12\cdot0{,}40\cdot0{,}040^2=«I|kg·m²:3»\ \text{kg·m}^2$$`,
      r: 'Isolér ω i v = ωr: del begge sider med r.' },
    { h: 'Regn de to energier',
      s: r`$$\tfrac12 m v^2=\tfrac12\cdot0{,}40\cdot1{,}5^2=«Tt|J:3»\ \text{J},\qquad \tfrac12 I_G\omega^2=\tfrac12\cdot«I|kg·m²:3»\cdot«w|rad/s:3»^2=«Tr|J:3»\ \text{J}$$ $$T=«Tt|J:3»+«Tr|J:3»=«T|J:3»\ \text{J}$$`,
      r: 'Kvadrér først, gang bagefter: (1,5)² = 2,25 og 37,5² = 1406,25.' },
    { h: 'Andelen der er drejning',
      s: r`$$\frac{«Tr|J:3»}{«T|J:3»}=«andel|%:1»\ \%$$`,
      n: r`Tjek: $\tfrac12I_G\omega^2=\tfrac14mv^2$, altså halvdelen af kørselsenergien. Dermed er drejningen altid en tredjedel af alt for en massiv cylinder, uanset $m$, $r$ og $v$.` }
  ] },

/* ===== 2 · LET · Klods ned ad glat skråplan med fjeder ===== */
{ lvl: 1, titel: 'Klods og fjeder: hvem giver, hvem tager energi',
  fig: FIG_KLODS,
  tekst: [r`En klods med $m=3{,}0\ \text{kg}$ ligger på et glat skråplan med $\varphi=25^\circ$ og holdes af en fjeder med $k=120\ \text{N/m}$ ind mod en støtte. Fjederen er ustrakt, og klodsen slippes fra hvile.`,
          r`Efter $x=0{,}15\ \text{m}$ ned ad planet: find energien tyngden har afgivet, energien fjederen har optaget, og klodsens fart.`],
  calc: function () { var m = 3.0, phi = 25, k = 120, x = 0.15, Ug = m * G * x * Math.sin(phi * RAD), Ue = 0.5 * k * x * x, T = Ug - Ue;
    return { Ug: Ug, Ue: Ue, T: T, v: Math.sqrt(2 * T / m) }; },
  svar: [{ k: 'Ug', lbl: r`tyngdens energi`, u: 'J' }, { k: 'Ue', lbl: r`fjederens energi`, u: 'J' }, { k: 'v', lbl: r`$v$`, u: 'm/s' }],
  hint: 'Tænk på en rutsjebane med en elastik bagved: nedturen giver fart, elastikken tager noget af den tilbage.',
  los: [
    { h: 'Hvilke energier er i spil?', f: ['d7_VG', 'd7_VE'],
      hv: r`Planet er glat, så der er ingen friktion, og klodsen glider (ingen rulning). Kun tyngden og fjederen virker, og begge er konservative kræfter. $W=mg$ er vægten, $y_G$ er højden, $k$ er fjederstivheden og $s$ er fjederens forlængelse.`,
      s: r`Klodsen er gået $x$ ned ad planet, så den er faldet højden $x\sin\varphi$. Fjederen er strakt $s=x$.` },
    { h: 'Tyngdens energi',
      s: r`$$W\,x\sin\varphi=3{,}0\cdot9{,}81\cdot0{,}15\cdot\sin25^\circ=«Ug|J:3»\ \text{J}$$`,
      n: 'Tjek: en kasse på 3 kg, der falder ca. 6 cm lodret, afgiver ca. 1,9 J. Det passer.' },
    { h: 'Fjederens energi', f: 'd7_VE',
      s: r`$$\tfrac12 k x^2=\tfrac12\cdot120\cdot0{,}15^2=«Ue|J:3»\ \text{J}$$`,
      r: 'Kvadrér afstanden før du ganger: 0,15² = 0,0225.' },
    { h: 'Energibalance og fart', f: 'd7_E',
      hv: r`Klodsen starter i hvile ($T_1=0$). Det, tyngden giver og fjederen ikke tager, bliver til bevægelsesenergi $T_2=\tfrac12mv^2$.`,
      s: r`$$0+0=\tfrac12 m v^2-Wx\sin\varphi+\tfrac12kx^2\ \Rightarrow\ \tfrac12\cdot3{,}0\,v^2=«Ug|J:3»-«Ue|J:3»=«T|J:3»\ \text{J}$$ $$v=\sqrt{\frac{2\cdot«T|J:3»}{3{,}0}}=«v|m/s:3»\ \text{m/s}$$`,
      r: 'Isolér v: gang med 2, del med m, tag kvadratroden på begge sider.' }
  ] },

/* ===== 3 · LET · Egenfrekvens ===== */
{ lvl: 1, titel: 'Kasse på fjeder: egenfrekvens og periode',
  tekst: [r`En kasse med $m=2{,}5\ \text{kg}$ hænger i en fjeder med $k=400\ \text{N/m}$ og sættes i små svingninger.`,
          r`Find vinkelfrekvensen, egenfrekvensen og perioden.`],
  calc: function () { var m = 2.5, k = 400, wn = Math.sqrt(k / m); return { wn: wn, f: wn / (2 * PI), tau: 2 * PI / wn }; },
  svar: [{ k: 'wn', lbl: r`$\omega_n$`, u: 'rad/s' }, { k: 'f', lbl: r`$f$`, u: 'Hz' }, { k: 'tau', lbl: r`$\tau$`, u: 's' }],
  hint: 'En stiv fjeder og en let kasse svinger hurtigt. En blød fjeder og en tung kasse svinger langsomt.',
  los: [
    { h: 'Hvorfor svinger den?', f: 'd7_SVING',
      hv: r`Trækker du kassen ned og slipper, skubber fjederen den tilbage, og den overskyder. Fjederkraften er proportional med udbøjningen, og det giver bevægelsesligningen $\ddot x+\omega_n^2x=0$.` },
    { h: 'Vinkelfrekvens', f: 'd7_WN',
      hv: r`Fra bevægelsesligningen følger $\omega_n=\sqrt{k/m}$, hvor $k$ er fjederstivheden (N/m) og $m$ den svingende masse (kg).`,
      s: r`$$\omega_n=\sqrt{\frac{400}{2{,}5}}=\sqrt{160}=«wn|rad/s:3»\ \text{rad/s}$$`,
      r: 'Del først, tag så kvadratrod. N/m = kg/s², så roden giver 1/s.' },
    { h: 'Egenfrekvens og periode', f: 'd7_F',
      hv: r`$\omega_n$ er vinkler pr. sekund, og én svingning er $2\pi$ radianer. Frekvensen $f$ er svingninger pr. sekund, og perioden $\tau$ er tiden for én svingning.`,
      s: r`$$f=\frac{\omega_n}{2\pi}=\frac{«wn|rad/s:3»}{2\pi}=«f|Hz:3»\ \text{Hz},\qquad \tau=\frac1f=«tau|s:3»\ \text{s}$$`,
      n: 'Tjek: ca. to svingninger i sekundet passer til en let kasse og en fjeder af denne stivhed.' }
  ] },

/* ===== 4 · MELLEM · Vogn med fire hjul ===== */
{ lvl: 2, titel: 'Vogn med fire hjul: ækvivalent masse',
  fig: FIG_VOGN,
  tekst: [r`En legetøjsvogn kører på et vandret gulv. Karosseriet vejer $6{,}0\ \text{kg}$ uden hjul. Hvert af de fire hjul er en jævn skive med $m_w=0{,}50\ \text{kg}$ og $r=0{,}040\ \text{m}$. Intet glider, og farten er $v=2{,}0\ \text{m/s}$.`,
          r`Find den ækvivalente masse $m_{eq}$ (den masse, der skal til for at give hele vognens kinetiske energi som $\tfrac12m_{eq}v^2$), vognens samlede kinetiske energi og hvor mange procent mere energi hjulenes drejning koster.`],
  calc: function () { var mk = 6.0, mw = 0.5, v = 2.0, meq = mk + 4 * 1.5 * mw, mtot = mk + 4 * mw, T = 0.5 * meq * v * v, Tn = 0.5 * mtot * v * v;
    return { meq: meq, mtot: mtot, T: T, Tn: Tn, extra: (T - Tn) / Tn }; },
  svar: [{ k: 'meq', lbl: r`$m_{eq}$`, u: 'kg' }, { k: 'T', lbl: r`$T$`, u: 'J' }, { k: 'extra', lbl: r`ekstra energi`, u: '%' }],
  hint: 'Et hjul, der både kører og drejer, er sværere at sætte i gang end et, der kun glider.',
  los: [
    { h: 'Ét hjul', f: ['d7_T', 'd7_ROLL', 'd7_IDISK'],
      hv: r`Hjulet både translaterer med $v$ og roterer med $\omega=v/r$ (ingen glidning). Det er en jævn skive, så $I_G=\tfrac12m_wr^2$.`,
      s: r`$$T_w=\tfrac12m_wv^2+\tfrac12\cdot\tfrac12m_wr^2\Big(\frac vr\Big)^2=\tfrac12m_wv^2+\tfrac14m_wv^2=\tfrac12\cdot\tfrac32\,m_w\,v^2$$`,
      r: r`Led med $r^2$ og $1/r^2$ forkorter hinanden: $r^2\cdot(v/r)^2=v^2$. Hjulradius er altså ligegyldig.`,
      n: 'Et hjul tæller som 1,5 gange sin masse.' },
    { h: 'Hele vognen',
      hv: 'Karosseriet translaterer kun (det drejer ikke), og alle fire hjul bidrager ens.',
      s: r`$$T=\tfrac12\Big(m_{karosseri}+4\cdot\tfrac32m_w\Big)v^2\ \Rightarrow\ m_{eq}=6{,}0+4\cdot1{,}5\cdot0{,}50=«meq|kg:3»\ \text{kg}$$` },
    { h: 'Kinetisk energi', f: 'd7_TTR',
      s: r`$$T=\tfrac12\,m_{eq}\,v^2=\tfrac12\cdot«meq|kg:3»\cdot2{,}0^2=«T|J:3»\ \text{J}$$` },
    { h: 'Hvad koster drejningen?',
      hv: r`Uden drejning ville vognen blot vægte $m_{tot}=6{,}0+4\cdot0{,}50=«mtot|kg:3»\ \text{kg}$, og energien var $\tfrac12m_{tot}v^2=«Tn|J:3»\ \text{J}$.`,
      s: r`$$\frac{«T|J:3»-«Tn|J:3»}{«Tn|J:3»}=«extra|%:1»\ \%$$`,
      n: 'Tjek: meq er større end mtot, fordi hjulene også drejer. Det er altid tilfældet for rullende legemer.' }
  ] },

/* ===== 5 · MELLEM · Cylinder ned ad skråplan ===== */
{ lvl: 2, titel: 'Cylinder ruller ned ad skråplan',
  fig: FIG_CYL5,
  tekst: [r`En jævn, massiv cylinder med radius $r=0{,}15\ \text{m}$ slippes fra hvile på et skråplan med $\varphi=20^\circ$ og ruller uden at glide $L=2{,}0\ \text{m}$ ned ad planet. Massen er ukendt.`,
          r`Find tyngdepunktets fart efter de $2{,}0\ \text{m}$ og accelerationen (konstant). Hvilken fart ville en klods, der glider uden friktion, have?`],
  calc: function () { var L = 2.0, phi = 20, s = Math.sin(phi * RAD), v = Math.sqrt(4 / 3 * G * L * s);
    return { s: s, v: v, a: v * v / (2 * L), vglid: Math.sqrt(2 * G * L * s) }; },
  svar: [{ k: 'v', lbl: r`$v$`, u: 'm/s' }, { k: 'a', lbl: r`$a$`, u: 'm/s²' }, { k: 'vglid', lbl: r`$v_{glid}$`, u: 'm/s' }],
  hint: 'Cylinderen får lige så meget energi af tyngden som en glidende klods, men skal bruge noget af det på at dreje.',
  los: [
    { h: 'Vælg metoden: energi', f: 'd7_E',
      hv: r`Vi kender strækningen, ikke tiden, og vil have farten. Så er energi det nemme valg. Ved rulning uden glidning arbejder friktionen ikke (kontaktpunktet står stille), så kun tyngden arbejder: $T_1+V_1=T_2+V_2$.`,
      s: r`Start: $T_1=0$. Sæt $V_1=0$ i startpunktet. Efter $L$ er tyngdepunktet faldet $L\sin\varphi$, så $V_2=-mgL\sin\varphi$.` },
    { h: 'Kinetisk energi af cylinderen', f: ['d7_T', 'd7_ROLL', 'd7_IDISK'],
      hv: r`Cylinderen kører og drejer. Med $\omega=v/r$ og $I_G=\tfrac12mr^2$ bliver $r$ forkortet væk.`,
      s: r`$$T_2=\tfrac12mv^2+\tfrac12\cdot\tfrac12mr^2\Big(\frac vr\Big)^2=\tfrac34\,m\,v^2$$` },
    { h: 'Energibalance og fart', f: 'd7_E',
      s: r`$$0+0=\tfrac34mv^2-mgL\sin\varphi\ \Rightarrow\ v=\sqrt{\tfrac43\,g\,L\sin\varphi}=\sqrt{\tfrac43\cdot9{,}81\cdot2{,}0\cdot«s|:4»}=«v|m/s:3»\ \text{m/s}$$`,
      r: 'Massen m står i alle led og forkortes ud. Gang med 4/3 og tag kvadratroden.' },
    { h: 'Accelerationen',
      hv: r`Konstant acceleration fra hvile giver $v^2=2aL$ (rettlinet bevægelse).`,
      s: r`$$a=\frac{v^2}{2L}=\frac{«v|m/s:3»^2}{2\cdot2{,}0}=«a|m/s²:3»\ \text{m/s}^2$$`,
      n: r`Tjek: $a=\tfrac23g\sin\varphi$. Det er to tredjedele af, hvad en glidende klods får.` },
    { h: 'Sammenligning med glidning',
      s: r`Uden rulning er $T_2=\tfrac12mv^2$, så $v=\sqrt{2gL\sin\varphi}=«vglid|m/s:3»\ \text{m/s}$.`,
      n: 'Rulleren er langsommere, fordi en tredjedel af energien går til at dreje cylinderen.' }
  ] },

/* ===== 6 · MELLEM · Vogn og fjeder: ligevægt og maksimal forlængelse ===== */
{ lvl: 2, titel: 'Vogn i fjeder: ligevægt, vendepunkt og største fart',
  fig: FIG_BIL6,
  tekst: [r`En vogn med total masse $m=12\ \text{kg}$ (hjulene regnes lette og ruller friktionsfrit) holdes af en fjeder med $k=800\ \text{N/m}$ på et skråplan med $\varphi=35^\circ$. Fjederen er ustrakt, og vognen slippes fra hvile. $x$ måles ned ad planet.`,
          r`Find ligevægtsforlængelsen $x_{eq}$, den største forlængelse $x_{maks}$ og vognens største fart.`],
  calc: function () { var m = 12, k = 800, phi = 35, Fg = m * G * Math.sin(phi * RAD), xeq = Fg / k, xmax = 2 * Fg / k, wn = Math.sqrt(k / m);
    return { Fg: Fg, xeq: xeq, xmax: xmax, wn: wn, vmax: Math.sqrt(2 * (Fg * xeq - 0.5 * k * xeq * xeq) / m) }; },
  svar: [{ k: 'xeq', lbl: r`$x_{eq}$`, u: 'mm' }, { k: 'xmax', lbl: r`$x_{maks}$`, u: 'mm' }, { k: 'vmax', lbl: r`$v_{maks}$`, u: 'm/s' }],
  hint: 'Som en gynge: hvor ville den hænge i ro, og hvor ender den, når den bliver sluppet fra toppen?',
  los: [
    { h: 'Ligevægt: hvor ville vognen hænge i ro?', f: 'd7_LIGEV',
      hv: r`I ligevægt er accelerationen nul, så fjederkraften $kx_{eq}$ holder præcis tyngdekomposanten ned ad planet $mg\sin\varphi$ i ro.`,
      s: r`$$W\sin\varphi=12\cdot9{,}81\cdot\sin35^\circ=«Fg|N:1»\ \text{N},\qquad x_{eq}=\frac{«Fg|N:1»}{800}=«xeq|mm:1»\ \text{mm}$$`,
      r: 'Isolér x_eq i k·x_eq = W sin φ: del med k.' },
    { h: 'Vendepunktet: energi uden fart', f: 'd7_E',
      hv: r`Vognen starter i hvile, og i det nederste punkt vender den, så farten er nul igen: $T_1=T_2=0$. Så må den potentielle energi være ens i de to punkter.`,
      s: r`$$0=-W\,x_{maks}\sin\varphi+\tfrac12k\,x_{maks}^2\ \Rightarrow\ x_{maks}=\frac{2W\sin\varphi}{k}=«xmax|mm:1»\ \text{mm}$$`,
      r: r`Sæt $x$ uden for parentes og forkort den ene $x$ (løsningen $x=0$ er startpunktet).`,
      n: r`$x_{maks}=2x_{eq}$: svingningen går lige langt over og under ligevægten.` },
    { h: 'Største fart ved ligevægten',
      hv: r`Farten er størst, hvor kraften er nul, altså i $x_{eq}$. Energibalance fra start til $x_{eq}$ giver farten.`,
      s: r`$$\tfrac12mv^2=W\,x_{eq}\sin\varphi-\tfrac12kx_{eq}^2=\tfrac12kx_{eq}^2\ \Rightarrow\ v_{maks}=x_{eq}\sqrt{\frac km}=«xeq|m:4»\cdot«wn|rad/s:3»=«vmax|m/s:3»\ \text{m/s}$$`,
      n: r`Her bruger vi $W\sin\varphi=kx_{eq}$ fra ligevægten.` }
  ] },

/* ===== 7 · MELLEM · Energimetoden ===== */
{ lvl: 2, titel: 'Rullende cylinder i fjeder: energimetoden',
  fig: FIG_CYL7,
  tekst: [r`En jævn massiv cylinder med $m=8{,}0\ \text{kg}$ og $r=0{,}20\ \text{m}$ ruller uden at glide på et vandret plan. Akslen er forbundet til en væg med en fjeder $k=600\ \text{N/m}$. Cylinderen trækkes lidt til siden og slippes.`,
          r`Brug energimetoden til at finde den ækvivalente masse, vinkelfrekvensen og egenfrekvensen for de små svingninger.`],
  calc: function () { var m = 8, k = 600, meq = 1.5 * m, wn = Math.sqrt(k / meq); return { meq: meq, wn: wn, f: wn / (2 * PI), f0: Math.sqrt(k / m) / (2 * PI) }; },
  svar: [{ k: 'meq', lbl: r`$m_{eq}$`, u: 'kg' }, { k: 'wn', lbl: r`$\omega_n$`, u: 'rad/s' }, { k: 'f', lbl: r`$f$`, u: 'Hz' }],
  hint: 'Cylinderen er en træg svinger, fordi den både skal flyttes og drejes.',
  los: [
    { h: 'Skriv T og V som funktion af x', f: ['d7_T', 'd7_ROLL', 'd7_IDISK'],
      hv: r`$x$ er aksens forskydning fra ligevægt. Cylinderen ruller uden glidning, så $\omega=\dot x/r$, og $I_G=\tfrac12mr^2$.`,
      s: r`$$T=\tfrac12m\dot x^2+\tfrac12\cdot\tfrac12mr^2\Big(\frac{\dot x}{r}\Big)^2=\tfrac12\cdot\tfrac32m\,\dot x^2,\qquad V=\tfrac12kx^2$$`,
      n: 'Planet er vandret, så tyngden ændrer ikke højden, og V_g er konstant.' },
    { h: 'Energimetoden: T + V er konstant', f: 'd7_EM',
      hv: r`Ingen friktion arbejder, og tyngden er uden betydning, så den samlede energi er bevaret. Bogens (22-17) skriver det som $\tfrac12m_{eq}\dot x^2+\tfrac12kx^2=\text{konstant}$.`,
      s: r`Sammenligner vi med $T=\tfrac12\cdot\tfrac32m\,\dot x^2$ ses $m_{eq}=\tfrac32m=1{,}5\cdot8{,}0=«meq|kg:3»\ \text{kg}$.` },
    { h: 'Differentiér og find ω', f: ['d7_SVING', 'd7_WN'],
      hv: r`Konstant energi betyder, at tidsafledede er nul. Så fås svingningsligningen direkte.`,
      s: r`$$\frac{d}{dt}\Big(\tfrac12m_{eq}\dot x^2+\tfrac12kx^2\Big)=\dot x\,(m_{eq}\ddot x+kx)=0\ \Rightarrow\ \ddot x+\frac{k}{m_{eq}}x=0$$ $$\omega_n=\sqrt{\frac{k}{m_{eq}}}=\sqrt{\frac{600}{«meq|kg:3»}}=«wn|rad/s:3»\ \text{rad/s}$$`,
      r: r`Kædereglen: $\tfrac{d}{dt}\dot x^2=2\dot x\ddot x$. Divider med $\dot x$ (som ikke er nul hele tiden).` },
    { h: 'Egenfrekvens', f: 'd7_F',
      s: r`$$f=\frac{\omega_n}{2\pi}=«f|Hz:3»\ \text{Hz}$$`,
      n: r`Tjek: en fjeder med samme $k$ og en glidende klods på $8{,}0\ \text{kg}$ ville give $«f0|Hz:3»\ \text{Hz}$. Rulning gør den langsommere.` }
  ] },

/* ===== 8 · SVÆR · Omvendt: find hjulmasse ud fra målt frekvens ===== */
{ lvl: 3, titel: 'Omvendt opgave: hjulmassen ud fra målt frekvens',
  fig: FIG_BIL8,
  tekst: [r`En bil står på et skråplan med $\varphi=25^\circ$ og holdes af en fjeder $k=600\ \text{N/m}$. Karosseriet vejer $8{,}0\ \text{kg}$ uden hjul. De fire ens hjul er jævne skiver med ukendt masse $m$. Intet glider.`,
          r`En måling viser, at bilen svinger med egenfrekvensen $f=1{,}00\ \text{Hz}$. Find $m$. Bilen slippes derefter fra hvile med ustrakt fjeder: find farten efter $0{,}15\ \text{m}$ ned ad planet.`],
  calc: function () { var k = 600, phi = 25, mk = 8, f = 1.0, wn = 2 * PI * f, meq = k / (wn * wn), m = (meq - mk) / 6, mtot = mk + 4 * m, x = 0.15,
      Ug = mtot * G * x * Math.sin(phi * RAD), Ue = 0.5 * k * x * x, E = Ug - Ue;
    return { wn: wn, meq: meq, m: m, mtot: mtot, Ug: Ug, Ue: Ue, E: E, v: Math.sqrt(2 * E / meq) }; },
  svar: [{ k: 'm', lbl: r`$m$ (ét hjul)`, u: 'kg' }, { k: 'v', lbl: r`$v$`, u: 'm/s' }],
  hint: 'Frekvensen afslører, hvor meget bilen virker som en træg masse. Træk karosseriets del fra, og resten er hjulene.',
  los: [
    { h: 'Ækvivalent masse udtrykt ved hjulmassen', f: ['d7_T', 'd7_ROLL', 'd7_IDISK'],
      hv: r`Hvert hjul tæller som $\tfrac32m$ i den kinetiske energi (kørsel plus drejning, jævn skive), og $r$ forkorter ud. Karosseriet translaterer kun.`,
      s: r`$$m_{eq}=8{,}0+4\cdot\tfrac32\,m=8{,}0+6\,m$$` },
    { h: 'Frekvensen giver m_eq', f: ['d7_F', 'd7_WN'],
      hv: r`Egenfrekvensen er $f=\tfrac1{2\pi}\sqrt{k/m_{eq}}$, og vi kender både $f$ og $k$. Isolér $m_{eq}$.`,
      s: r`$$\omega_n=2\pi f=«wn|rad/s:3»\ \text{rad/s},\qquad m_{eq}=\frac{k}{\omega_n^2}=\frac{600}{«wn|rad/s:3»^2}=«meq|kg:3»\ \text{kg}$$`,
      r: r`Fra $\omega_n=\sqrt{k/m_{eq}}$: kvadrér begge sider og byt om på $m_{eq}$ og $\omega_n^2$.` },
    { h: 'Hjulmassen',
      s: r`$$«meq|kg:3»=8{,}0+6\,m\ \Rightarrow\ m=\frac{«meq|kg:3»-8{,}0}{6}=«m|kg:3»\ \text{kg}$$`,
      r: 'Træk 8,0 fra på begge sider, og del så med 6.' },
    { h: 'Samlet vægt, der trækkes ned ad planet',
      hv: r`Tyngden virker på alle fire hjul, hele massen: $m_{tot}$ (ikke $m_{eq}$). Rotation påvirker ikke vægten.`,
      s: r`$$m_{tot}=8{,}0+4\cdot«m|kg:3»=«mtot|kg:3»\ \text{kg}$$` },
    { h: 'Energibevarelse efter 0,15 m', f: ['d7_VG', 'd7_VE', 'd7_E'],
      hv: r`Start i hvile med ustrakt fjeder. Rulning uden glidning udfører intet arbejde. Tyngden giver $m_{tot}gx\sin\varphi$, fjederen tager $\tfrac12kx^2$.`,
      s: r`$$m_{tot}\,g\,x\sin\varphi=«Ug|J:3»\ \text{J},\quad \tfrac12kx^2=«Ue|J:3»\ \text{J}\ \Rightarrow\ \tfrac12\,m_{eq}\,v^2=«E|J:3»\ \text{J}$$ $$v=\sqrt{\frac{2\cdot«E|J:3»}{«meq|kg:3»}}=«v|m/s:3»\ \text{m/s}$$`,
      n: r`Det er $m_{eq}$, der står i den kinetiske energi, og $m_{tot}$, der står i tyngdens bidrag.` }
  ] },

/* ===== 9 · SVÆR · Hjul som tynde ringe ===== */
{ lvl: 3, titel: 'Bil med ringhjul: fart, ligevægt og egenfrekvens',
  fig: FIG_BIL9,
  tekst: [r`En bil på et skråplan med $\varphi=20^\circ$ holdes af en fjeder $k=350\ \text{N/m}$. Karosseriet vejer $10m$, og de fire hjul er <b>tynde ringe</b> ($I_G=mr^2$) med masse $m=0{,}80\ \text{kg}$ hver. Intet glider. Bilen slippes fra hvile med ustrakt fjeder.`,
          r`Find farten efter $x=0{,}12\ \text{m}$ ned ad planet, ligevægtsforlængelsen $x_{eq}$ og egenfrekvensen. Kontrollér, at farten ligger under den største fart $x_{eq}\,\omega_n$.`],
  calc: function () { var m = 0.8, b = bilCalc(10 * m, m, 2, 350, 20, 0.12);
    return { meq: b.meq, mtot: b.mtot, Fg: b.Fg, Ug: b.Ug, Ue: b.Ue, E: b.E, v: b.v, xeq: b.xeq, wn: b.wn, f: b.f, vmax: b.vmax }; },
  svar: [{ k: 'v', lbl: r`$v$`, u: 'm/s' }, { k: 'xeq', lbl: r`$x_{eq}$`, u: 'mm' }, { k: 'f', lbl: r`$f$`, u: 'Hz' }],
  hint: 'En ring har al sin masse yderst, så den er endnu sværere at få til at dreje end en skive.',
  los: [
    { h: 'Ækvivalent masse med ringhjul', f: ['d7_T', 'd7_ROLL', 'd7_IRING'],
      hv: r`For en ring er $I_G=mr^2$. Hjulet kører og drejer med $\omega=v/r$, og $r$ forkorter igen.`,
      s: r`$$T_w=\tfrac12mv^2+\tfrac12\,mr^2\Big(\frac vr\Big)^2=\tfrac12\cdot2m\,v^2\ \Rightarrow\ m_{eq}=10\cdot0{,}80+4\cdot2\cdot0{,}80=«meq|kg:3»\ \text{kg}$$`,
      n: 'Ringe tæller som 2 gange deres masse mod 1,5 for skiver.' },
    { h: 'Samlet vægt',
      s: r`$$m_{tot}=10m+4m=14\cdot0{,}80=«mtot|kg:3»\ \text{kg},\qquad W\sin\varphi=«mtot|kg:3»\cdot9{,}81\cdot\sin20^\circ=«Fg|N:2»\ \text{N}$$` },
    { h: 'Energibevarelse', f: ['d7_VG', 'd7_VE', 'd7_E'],
      hv: r`Rulning uden glidning udfører intet arbejde, fra hvile med ustrakt fjeder: $0=\tfrac12m_{eq}v^2-W x\sin\varphi+\tfrac12kx^2$.`,
      s: r`$$\tfrac12m_{eq}v^2=«Ug|J:3»-«Ue|J:3»=«E|J:3»\ \text{J}\ \Rightarrow\ v=\sqrt{\frac{2\cdot«E|J:3»}{«meq|kg:3»}}=«v|m/s:3»\ \text{m/s}$$` },
    { h: 'Ligevægtsforlængelse', f: 'd7_LIGEV',
      s: r`$$x_{eq}=\frac{W\sin\varphi}{k}=\frac{«Fg|N:2»}{350}=«xeq|mm:1»\ \text{mm}$$` },
    { h: 'Egenfrekvens', f: ['d7_EM', 'd7_WN', 'd7_F'],
      hv: r`Energimetoden om ligevægten: tyngden flytter kun ligevægtspunktet, så der står en fjeder og $m_{eq}$ (ikke $m_{tot}$).`,
      s: r`$$\omega_n=\sqrt{\frac{350}{«meq|kg:3»}}=«wn|rad/s:3»\ \text{rad/s},\qquad f=\frac{\omega_n}{2\pi}=«f|Hz:3»\ \text{Hz}$$` },
    { h: 'Tjek mod største fart',
      s: r`$$v_{maks}=x_{eq}\,\omega_n=«xeq|m:4»\cdot«wn|rad/s:3»=«vmax|m/s:3»\ \text{m/s}>«v|m/s:3»\ \text{m/s}$$`,
      n: r`Ligevægten ligger ved $x_{eq}=«xeq|mm:1»$ mm, så bilen er allerede lige forbi den ved $0{,}12$ m. Farten er derfor tæt på det maksimale, men stadig lidt under.` }
  ] },

/* ===== 10 · EKSAMENS-TVILLING ===== */
{ lvl: 3, eks: true, titel: 'Bil på skråplan (eksamens-tvilling)',
  fig: FIG_BIL10,
  tekst: [r`Bilen har massen $m_{car}=10m$ uden sine fire hjul. Hvert hjul er en jævn skive med massen $m=1{,}20\ \text{kg}$ og radius $r=0{,}012\ \text{m}$. En fjeder $k=650\ \text{N/m}$ holder bilen fast til en støtte på et skråplan med $\varphi=35^\circ$. Bilen slippes fra hvile med ustrakt fjeder, og intet glider.`,
          r`a) Find bilens fart efter $0{,}150\ \text{m}$ ned ad planet. b) Find egenfrekvensen for små svingninger om ligevægten.`],
  calc: function () { var b = bilCalc(12, 1.2, 1.5, 650, 35, 0.15); return b; },
  svar: [{ k: 'v', lbl: r`$v$ efter 0,150 m`, u: 'm/s' }, { k: 'f', lbl: r`$f$`, u: 'Hz' }],
  hint: 'Hjulene både kører og drejer, så bilen opfører sig tungere, end vægten siger. Hjulradius skal ikke bruges.',
  los: [
    { h: '1 · Kinetisk energi og ækvivalent masse', f: ['d7_T', 'd7_ROLL', 'd7_IDISK'],
      hv: r`Karosseriet translaterer kun. Hvert hjul både translaterer og roterer med $\omega=v/r$ (ingen glidning), og er en jævn skive: $I_G=\tfrac12mr^2$. $r$ forkortes ud.`,
      s: r`$$T_w=\tfrac12mv^2+\tfrac12\cdot\tfrac12mr^2\Big(\frac vr\Big)^2=\tfrac12\cdot\tfrac32m\,v^2$$ $$m_{eq}=10\cdot1{,}20+4\cdot1{,}5\cdot1{,}20=«meq|kg:3»\ \text{kg}$$`,
      n: 'Vægten, der trækkes ned ad planet, er derimod m_tot (næste trin).' },
    { h: 'Samlet masse og tyngdens komposant', f: 'd7_VG',
      hv: r`Tyngden virker på alle massedele, også hjulene, og roterende masse vejer ikke mere: $m_{tot}=10m+4m$. Højden $y_G=-x\sin\varphi$ med $x$ ned ad planet.`,
      s: r`$$m_{tot}=14\cdot1{,}20=«mtot|kg:3»\ \text{kg},\qquad W\sin\varphi=«mtot|kg:3»\cdot9{,}81\cdot\sin35^\circ=«Fg|N:2»\ \text{N}$$` },
    { h: '2 · (a) Energibevarelse', f: ['d7_VE', 'd7_V', 'd7_E'],
      hv: r`Start i hvile og med ustrakt fjeder: $T_1=0$, $V_1=0$. Rulning uden glidning udfører intet arbejde, så der er ingen ikke-konservative kræfter.`,
      s: r`$$0=\tfrac12m_{eq}v^2-W\sin\varphi\cdot x+\tfrac12kx^2$$ $$W\sin\varphi\cdot x=«Ug|J:3»\ \text{J},\qquad \tfrac12kx^2=\tfrac12\cdot650\cdot0{,}150^2=«Ue|J:3»\ \text{J}$$ $$v=\sqrt{\frac{2\,(«Ug|J:3»-«Ue|J:3»)}{«meq|kg:3»}}=«v|m/s:3»\ \text{m/s}$$`,
      r: 'Flyt leddene over, gang med 2, del med m_eq og tag kvadratroden.' },
    { h: '3 · (b) Ligevægt og energimetode', f: ['d7_LIGEV', 'd7_EM'],
      hv: r`Om ligevægten $x_{eq}=W\sin\varphi/k$ måles udbøjningen $\xi$. Tyngdens led og fjederens forspænding går ud mod hinanden, og tilbage står $\tfrac12m_{eq}\dot\xi^2+\tfrac12k\xi^2=\text{konstant}$.`,
      s: r`$$x_{eq}=\frac{«Fg|N:2»}{650}=«xeq|mm:1»\ \text{mm}\quad\text{(bruges til tjek)}$$` },
    { h: 'Vinkelfrekvens og egenfrekvens', f: ['d7_SVING', 'd7_WN', 'd7_F'],
      hv: r`Differentiér energien og divider med $\dot\xi$: $\ddot\xi+\tfrac{k}{m_{eq}}\xi=0$. Bemærk, at $m_{eq}$ står her, ikke $m_{tot}$.`,
      s: r`$$\omega_n=\sqrt{\frac{650}{«meq|kg:3»}}=«wn|rad/s:3»\ \text{rad/s},\qquad f=\frac{\omega_n}{2\pi}=«f|Hz:3»\ \text{Hz}$$` },
    { h: '4 · Tjek',
      s: r`$$v_{maks}=x_{eq}\,\omega_n=«xeq|m:4»\cdot«wn|rad/s:3»=«vmax|m/s:3»\ \text{m/s}>«v|m/s:3»\ \text{m/s}$$`,
      n: 'Farten ved 0,150 m ligger under den største fart (som er ved ligevægten), som den skal. Hjulradius er ikke brugt.' }
  ] }
  ]
};
})();
