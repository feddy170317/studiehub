/* tema01.js · MEM1 tema 1: Søjleknækning (Euler, slankhed, Johnson). 10 opgaver (3 let, 4 mellem, 3 svær), nr. 10 er eksamens-tvilling.
   Bog: Hamrock, Fundamentals of Machine Elements, kap. 9. Bogens r_g (inertiradius) hedder k i eksamensdecket og her.
   Kritisk slankhed følger decket/bogen: (l_e/k)_cr = sqrt(2 pi^2 E / S_y), lign. (9.15). Slides kap. 9 bruger sqrt(pi^2 E / S_y). */
(function () {
'use strict';
var r = String.raw, PI = Math.PI;

/* ---------- hjælpefunktioner (SI: m, N, Pa) ---------- */
function rund(d) { return { I: PI * Math.pow(d, 4) / 64, A: PI * d * d / 4 }; }
function ror(D, d) { return { I: PI * (Math.pow(D, 4) - Math.pow(d, 4)) / 64, A: PI * (D * D - d * d) / 4 }; }
function pE(E, I, Le) { return PI * PI * E * I / (Le * Le); }
function sE(E, sl) { return PI * PI * E / (sl * sl); }
function slc(E, Sy) { return Math.sqrt(2 * PI * PI * E / Sy); }
function sJ(E, Sy, sl) { return Sy - Sy * Sy / (4 * PI * PI * E) * sl * sl; }

/* ---------- figur: søjle med understøtninger. bund: 'pin' | 'fix'; top: 'fri' | 'led'. ---------- */
function FIG(id, bund, top, dimTxt, data) {
  var s = '<svg viewBox="0 0 560 260" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">' +
    '<defs><marker id="' + id + 'p" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#d63a3a"/></marker>' +
    '<marker id="' + id + 'm" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#5a6b7d"/></marker></defs>';
  s += '<rect x="240" y="50" width="20" height="160" fill="#eef6fc" stroke="#14202d" stroke-width="2"/>';
  s += '<line x1="250" y1="6" x2="250" y2="47" stroke="#d63a3a" stroke-width="3" marker-end="url(#' + id + 'p)"/>' +
    '<text x="264" y="30" font-size="17" font-weight="700" fill="#d63a3a">P</text>';
  if (bund === 'fix') {
    s += '<rect x="200" y="210" width="100" height="14" fill="#f6f9fc" stroke="#14202d" stroke-width="2"/>';
    for (var i = 0; i < 8; i++) s += '<line x1="' + (206 + i * 12) + '" y1="224" x2="' + (198 + i * 12) + '" y2="236" stroke="#14202d" stroke-width="1.5"/>';
  } else {
    s += '<path d="M250,210 L232,234 L268,234 z" fill="#f6f9fc" stroke="#14202d" stroke-width="2"/><line x1="216" y1="234" x2="284" y2="234" stroke="#14202d" stroke-width="2"/>';
  }
  if (top === 'led') s += '<circle cx="250" cy="50" r="6" fill="#fff" stroke="#14202d" stroke-width="2"/>';
  s += '<line x1="330" y1="50" x2="330" y2="210" stroke="#5a6b7d" stroke-width="1.5" marker-start="url(#' + id + 'm)" marker-end="url(#' + id + 'm)"/>' +
    '<text x="342" y="136" font-size="15" fill="#5a6b7d">' + dimTxt + '</text>';
  for (var j = 0; j < data.length; j++) s += '<text x="356" y="' + (62 + j * 24) + '" font-size="14" fill="#14202d">' + data[j] + '</text>';
  s += '<text x="40" y="136" font-size="14" fill="#5a6b7d">' + (bund === 'fix' ? 'indspændt' : 'leddet') + '</text>';
  return s + '</svg>';
}
/* tværsnit: ring eller massiv cirkel eller rektangel */
function FIGTV(id, kind, t1, t2) {
  var s = '<svg viewBox="0 0 560 260" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">';
  if (kind === 'ring') {
    s += '<circle cx="200" cy="130" r="90" fill="#eef6fc" stroke="#14202d" stroke-width="2"/><circle cx="200" cy="130" r="72" fill="#fff" stroke="#14202d" stroke-width="2"/>' +
      '<line x1="110" y1="130" x2="290" y2="130" stroke="#5a6b7d" stroke-width="1.2"/><text x="200" y="122" text-anchor="middle" font-size="15" fill="#5a6b7d">D</text>' +
      '<line x1="128" y1="150" x2="272" y2="150" stroke="#0a7fc2" stroke-width="1.2"/><text x="200" y="168" text-anchor="middle" font-size="15" fill="#0a7fc2">d</text>';
  } else {
    s += '<rect x="110" y="95" width="180" height="70" fill="#eef6fc" stroke="#14202d" stroke-width="2"/>' +
      '<text x="200" y="85" text-anchor="middle" font-size="15" fill="#5a6b7d">b</text><text x="302" y="136" font-size="15" fill="#5a6b7d">h</text>';
  }
  s += '<text x="340" y="115" font-size="15" fill="#14202d">' + t1 + '</text><text x="340" y="142" font-size="15" fill="#14202d">' + t2 + '</text>';
  return s + '</svg>';
}

/* formler brugt i løsningerne: [tex, navn, bogreference] */
Object.assign(FORM, {
  m1_PCR: [r`P_{cr}=\dfrac{\pi^2EI}{l_e^2}`, 'Eulers knæklast', '(9.12) s. 231'],
  m1_SIG: [r`\sigma_{cr}=\dfrac{P_{cr}}{A}=\dfrac{\pi^2E}{(l_e/k)^2}`, 'Eulers kritiske spænding', '(9.13) s. 231'],
  m1_LE:  [r`l_e=K\,l`, 'Effektiv længde: K afhænger af understøtningen', 'afsnit 9.4 s. 231'],
  m1_RG:  [r`k=\sqrt{\dfrac IA}\qquad(I=k^2A)`, 'Inertiradius (bogen kalder den r_g)', '(4.14) s. 94'],
  m1_IR:  [r`I=\dfrac{\pi d^4}{64},\qquad A=\dfrac{\pi d^2}{4},\qquad k=\dfrac d4`, 'Massiv rund: inertimoment, areal, inertiradius', '(4.7) s. 91'],
  m1_IRO: [r`I=\dfrac{\pi(D^4-d^4)}{64},\qquad A=\dfrac{\pi(D^2-d^2)}{4}`, 'Rundt rør (ring)', '(4.7) s. 91'],
  m1_IRE: [r`I=\dfrac{bh^3}{12}`, 'Rektangel om aksen gennem tyngdepunktet (h = målt vinkelret på aksen)', '(4.7) s. 91'],
  m1_SA:  [r`\sigma=\dfrac PA`, 'Normalspænding = kraft pr. areal', '(2.7) s. 34'],
  m1_HALV:[r`\sigma_{cr}=\dfrac{S_y}{2}`, 'Overgangskriteriet mellem Euler og Johnson', '(9.14) s. 232'],
  m1_CC:  [r`\left(\dfrac{l_e}{k}\right)_{cr}=\sqrt{\dfrac{2\pi^2E}{S_y}}`, 'Kritisk slankhedsforhold (decket/bogen)', '(9.15) s. 232'],
  m1_JOH: [r`\sigma_{cr}=S_y-\dfrac{S_y^2}{4\pi^2E}\left(\dfrac{l_e}{k}\right)^2`, 'Johnsons parabel (korte søjler)', '(9.16) s. 232']
});

var T01 = {
  kort: 'Søjleknækning',
  titel: 'Søjleknækning: Euler, slankhed og Johnson',
  under: 'Knæklast, kritisk spænding, slankhedsforhold og valget mellem Euler og Johnson, til du kan hele eksamensopgaven.',
  formler: [
    [r`P_{cr}=\dfrac{\pi^2EI}{l_e^2}`, 'Eulers knæklast, l_e = K·l er den effektive længde'],
    [r`\sigma_{cr}=\dfrac{P_{cr}}{A}=\dfrac{\pi^2E}{(l_e/k)^2}`, 'kritisk spænding som funktion af slankheden'],
    [r`k=\sqrt{I/A},\quad k=\dfrac d4\ \text{(massiv rund)}`, 'inertiradius og slankhedsforhold l_e/k'],
    [r`I=\dfrac{\pi d^4}{64},\quad A=\dfrac{\pi d^2}{4}`, 'massiv rund tværsnit'],
    [r`\left(\dfrac{l_e}{k}\right)_{cr}=\sqrt{\dfrac{2\pi^2E}{S_y}}`, 'grænsen mellem Euler (over) og Johnson (under); fra σ_cr = S_y/2'],
    [r`\sigma_{cr}=S_y-\dfrac{S_y^2}{4\pi^2E}\left(\dfrac{l_e}{k}\right)^2`, 'Johnsons parabel for korte søjler'],
    [r`P_y=S_y\,A`, 'flydelast til sammenligning']
  ],
  opg: [
/* ---------------------------------------------------------------- 1 */
  { lvl: 1, titel: 'Knæklast for et tyndt stålstag',
    tekst: [r`Et massivt, rundt stålstag har diameteren $d=12\ \text{mm}$ og er leddet i begge ender. Den effektive længde er $l_e=600\ \text{mm}$ og $E=200\ \text{GPa}$.`,
            r`Find inertimomentet $I$ og Eulers knæklast $P_{cr}$.`],
    fig: FIG('m1o1', 'pin', 'led', 'lₑ = 600 mm', ['d = 12 mm (massiv rund)', 'E = 200 GPa']),
    calc: function () { var d = 0.012, Le = 0.6, E = 200e9, q = rund(d), P = pE(E, q.I, Le); return { I: q.I, Pcr: P, kg: P / 9.81 }; },
    svar: [{ k: 'I', lbl: r`$I$`, u: 'mm⁴' }, { k: 'Pcr', lbl: r`$P_{cr}$`, u: 'kN' }],
    hint: 'Tryk på en tynd lineal fra enderne. Den er lige, til lasten når en bestemt grænse, og så slår den pludselig ud til siden. Den knækker ud, den knuses ikke.',
    los: [
      { h: 'Hvad er knæklasten?', f: 'm1_PCR',
        hv: r`Et slankt stag svigter ikke ved, at materialet giver op, men ved at den lige form bliver ustabil. Eulers formel giver den last, hvor det sker. $E$ er materialets stivhed (modstand mod at blive trykket/bøjet elastisk), $I$ er tværsnittets modstand mod at bøje ud, og $l_e$ er den effektive længde (afstanden mellem bøjningens nulpunkter). Lasten $P_{cr}$ er den kritiske last, "cr" for critical.`,
        s: r`$$P_{cr}=\frac{\pi^2EI}{l_e^2}$$ Vi regner i mm, N og MPa (1 MPa = 1 N/mm²), så $E=200\,000$ MPa og $l_e=600$ mm.`,
        r: 'Hold enhederne samlet: E i N/mm², I i mm⁴ og l i mm giver kraften i N.' },
      { h: 'Inertimomentet for en massiv rund stang', f: 'm1_IR',
        hv: r`Knæklasten kræver $I$. For en massiv cirkel er $I=\pi d^4/64$. Det er 4. potens af diameteren, så en lille ændring af $d$ betyder meget: dobbelt så tyk stang giver 16 gange så stor $I$.`,
        s: r`$$I=\frac{\pi\cdot12^4}{64}=\frac{\pi\cdot20736}{64}=«I|mm⁴»\ \text{mm}^4$$`,
        r: '12⁴ = 12·12·12·12 = 20 736. Gang med π og divider med 64.' },
      { h: 'Sæt ind i Eulers formel', f: 'm1_PCR',
        s: r`$$P_{cr}=\frac{\pi^2\cdot200\,000\cdot«I|mm⁴»}{600^2}=\frac{9{,}870\cdot200\,000\cdot«I|mm⁴»}{360\,000}=«Pcr|N»\ \text{N}=«Pcr|kN»\ \text{kN}$$`,
        r: 'π² ≈ 9,870. Gang tæller sammen, divider med 600² = 360 000.',
        n: r`Tjek: «Pcr|kN» kN svarer til godt «kg|kg:3» kg hængt i staget. Rimeligt for et tyndt stag på 12 mm og 0,6 m.` }] },
/* ---------------------------------------------------------------- 2 */
  { lvl: 1, titel: 'Effektiv længde: samme stang, to understøtninger',
    tekst: [r`En aluminiumsstang har rektangulært tværsnit $b\times h=30\times6\ \text{mm}$, længden $l=800\ \text{mm}$ og $E=70\ \text{GPa}$. Den kan knække om begge tværsnitsakser, men gør det om den <b>svageste</b>.`,
            r`Find $I_{min}$, knæklasten når stangen er leddet i begge ender ($K=1$) og knæklasten når den er indspændt i den ene og fri i den anden ($K=2$, som en flagstang).`],
    fig: FIGTV('m1o2', 'rekt', 'b = 30 mm', 'h = 6 mm'),
    calc: function () { var b = 0.030, h = 0.006, l = 0.8, E = 70e9, I = b * Math.pow(h, 3) / 12, Ist = h * Math.pow(b, 3) / 12;
      return { I: I, Ist: Ist, P1: pE(E, I, l), P2: pE(E, I, 2 * l), fak: pE(E, I, l) / pE(E, I, 2 * l) }; },
    svar: [{ k: 'I', lbl: r`$I_{min}$`, u: 'mm⁴' }, { k: 'P1', lbl: r`$P_{cr}$ ($K=1$)`, u: 'N' }, { k: 'P2', lbl: r`$P_{cr}$ ($K=2$)`, u: 'N' }],
    hint: 'En lineal knækker altid ud i den flade retning. Stangen vælger selv den svageste vej.',
    los: [
      { h: 'Hvilken akse knækker den om?', f: 'm1_IRE',
        hv: r`Eulers formel skal bruge det <b>mindste</b> inertimoment, for søjlen knækker, hvor den er blødest. For et rektangel er $I=\dfrac{bh^3}{12}$, hvor $h$ er målet vinkelret på den akse, man bøjer om. Den tynde retning (6 mm) giver det lille $I$.`,
        s: r`$$I_{min}=\frac{30\cdot6^3}{12}=\frac{30\cdot216}{12}=«I|mm⁴»\ \text{mm}^4,\qquad I_{stærk}=\frac{6\cdot30^3}{12}=«Ist|mm⁴»\ \text{mm}^4$$`,
        r: 'Det lille tal er det afgørende. Det store er 25 gange større, men ikke relevant, for stangen knækker først i den bløde retning.' },
      { h: 'Effektiv længde for de to understøtninger', f: 'm1_LE',
        hv: r`$K$ siger, hvor lang en leddet søjle ville være, hvis den skulle opføre sig på samme måde. Leddet–leddet er referencen, $K=1$. Indspændt–fri er værst: søjlen bøjer som den halve bølge i en leddet søjle af dobbelt længde, så $K=2$.`,
        s: r`$$l_e=1\cdot800=800\ \text{mm},\qquad l_e=2\cdot800=1600\ \text{mm}$$` },
      { h: 'Knæklast med hver længde', f: 'm1_PCR',
        hv: r`Samme formel som før, bare med to forskellige $l_e$. $E=70\,000$ MPa for aluminium.`,
        s: r`$$P_{cr,K=1}=\frac{\pi^2\cdot70\,000\cdot«I|mm⁴»}{800^2}=«P1|N»\ \text{N},\qquad P_{cr,K=2}=\frac{\pi^2\cdot70\,000\cdot«I|mm⁴»}{1600^2}=«P2|N»\ \text{N}$$`,
        n: r`Tjek: $l_e$ i anden i nævneren, så dobbelt længde giver en fjerdedel af lasten (faktor «fak|:3»). Derfor er flagstangen så følsom.` }] },
/* ---------------------------------------------------------------- 3 */
  { lvl: 1, titel: 'Inertiradius og slankhedsforhold for et rør',
    tekst: [r`En stålsøjle er et rundt rør med yderdiameter $D=40\ \text{mm}$ og indre diameter $d=32\ \text{mm}$. Den effektive længde er $l_e=2{,}0\ \text{m}$.`,
            r`Find tværsnitsarealet $A$, inertimomentet $I$, inertiradius $k$ og slankhedsforholdet $l_e/k$.`],
    fig: FIGTV('m1o3', 'ring', 'D = 40 mm', 'd = 32 mm'),
    calc: function () { var q = ror(0.040, 0.032), k = Math.sqrt(q.I / q.A); return { A: q.A, I: q.I, k: k, sl: 2.0 / k }; },
    svar: [{ k: 'A', lbl: r`$A$`, u: 'mm²' }, { k: 'I', lbl: r`$I$`, u: 'mm⁴' }, { k: 'k', lbl: r`$k$`, u: 'mm' }, { k: 'sl', lbl: r`$l_e/k$`, u: '' }],
    hint: 'Et sugerør er stift, fordi materialet sidder langt ude fra midten. Inertiradius er et mål for præcis det: hvor langt ude materialet i gennemsnit sidder.',
    los: [
      { h: 'Areal og inertimoment for ringen', f: 'm1_IRO',
        hv: r`Et rør er en massiv cirkel med et hul. Arealet er derfor yder-cirklen minus hullet, og det samme gælder for $I$. Det er lovligt, fordi $I$ lægges sammen om samme akse.`,
        s: r`$$A=\frac{\pi(40^2-32^2)}{4}=\frac{\pi\cdot576}{4}=«A|mm²»\ \text{mm}^2$$ $$I=\frac{\pi(40^4-32^4)}{64}=\frac{\pi(2\,560\,000-1\,048\,576)}{64}=«I|mm⁴»\ \text{mm}^4$$`,
        r: '40⁴ = 2 560 000 og 32⁴ = 1 048 576. Træk fra hinanden, før du ganger med π/64.' },
      { h: 'Inertiradius', f: 'm1_RG',
        hv: r`$k$ er det tal, der oversætter "areal og inertimoment" til ét længdemål: hvis alt materiale sad samlet i afstanden $k$ fra tyngdepunktet, ville det give samme $I$. Det er det eneste geometrital, slankheden skal bruge.`,
        s: r`$$k=\sqrt{\frac IA}=\sqrt{\frac{«I|mm⁴»}{«A|mm²»}}=«k|mm»\ \text{mm}$$`,
        r: 'Kvadratrod på begge sider af I = k²A: k = √(I/A).' },
      { h: 'Slankhedsforholdet', f: 'm1_SIG',
        hv: r`Slankhedsforholdet $l_e/k$ er søjlens længde målt i "tykkelser". Det er ét tal, der siger, om søjlen er slank (stort tal, Euler) eller kort (småt tal, Johnson).`,
        s: r`$$\frac{l_e}{k}=\frac{2000\ \text{mm}}{«k|mm»\ \text{mm}}=«sl»$$`,
        n: r`Tjek: mm over mm, så tallet er uden enhed. For en massiv rund ville $k=d/4$. For røret er $k$ større end $D/4=10$ mm, fordi materialet sidder tæt på yderkanten.` }] },
/* ---------------------------------------------------------------- 4 */
  { lvl: 2, titel: 'Euler eller Johnson? Stærkt stål flytter grænsen',
    tekst: [r`To søjler med samme slankhed $l_e/k=100$ og samme $E=200\ \text{GPa}$ er lavet af mildt stål ($S_y=250\ \text{MPa}$) og af højstyrkestål ($S_y=700\ \text{MPa}$).`,
            r`Find det kritiske slankhedsforhold $(l_e/k)_{cr}$ for hvert stål, afgør for hver søjle om Euler eller Johnson skal bruges, og find $\sigma_{cr}$ med den rigtige formel.`],
    calc: function () { var E = 200e9, a = 250e6, b = 700e6, sl = 100;
      var ca = slc(E, a), cb = slc(E, b);
      return { ca: ca, cb: cb, sa: sl >= ca ? sE(E, sl) : sJ(E, a, sl), sb: sl >= cb ? sE(E, sl) : sJ(E, b, sl), eul: sE(E, sl), la: Math.sqrt(PI * PI * E / a), lb: Math.sqrt(PI * PI * E / b) }; },
    svar: [{ k: 'ca', lbl: r`$(l_e/k)_{cr}$, mildt`, u: '' }, { k: 'cb', lbl: r`$(l_e/k)_{cr}$, højstyrke`, u: '' }, { k: 'sa', lbl: r`$\sigma_{cr}$, mildt`, u: 'MPa' }, { k: 'sb', lbl: r`$\sigma_{cr}$, højstyrke`, u: 'MPa' }],
    hint: 'Euler siger, at en kortere søjle tåler mere og mere. Men ingen søjle kan tåle mere, end materialet kan bære. Grænsen er der, hvor Euler når halvdelen af flydespændingen.',
    los: [
      { h: 'Hvor går grænsen? Sæt Euler lig med S_y/2', f: ['m1_SIG', 'm1_HALV'],
        hv: r`Euler gælder kun, så længe spændingen ved knækning er lav nok til, at materialet stadig er elastisk. Bogen sætter grænsen ved halvdelen af flydespændingen. Sætter vi Eulers spænding lig $S_y/2$ og isolerer slankheden, får vi grænsen.`,
        s: r`$$\frac{\pi^2E}{(l_e/k)^2}=\frac{S_y}{2}\ \Rightarrow\ (l_e/k)^2=\frac{2\pi^2E}{S_y}\ \Rightarrow\ \left(\frac{l_e}{k}\right)_{cr}=\sqrt{\frac{2\pi^2E}{S_y}}$$`,
        r: 'Isolér: gang begge sider med (l_e/k)² og divider med S_y/2, tag så kvadratroden af begge sider.' },
      { h: 'Grænsen for de to stål', f: 'm1_CC',
        s: r`$$\text{Mildt: }\sqrt{\frac{2\pi^2\cdot200\,000}{250}}=«ca»,\qquad \text{Højstyrke: }\sqrt{\frac{2\pi^2\cdot200\,000}{700}}=«cb»$$`,
        n: 'E er den samme for alle stål, så et stærkere stål ændrer kun S_y i nævneren. Større S_y giver en lavere grænse: Euler begynder tidligere.' },
      { h: 'Vælg formel for hver søjle', f: ['m1_SIG', 'm1_JOH'],
        hv: r`Over grænsen bruges Euler, under grænsen Johnson. Slankheden 100 er under «ca|:3» (mildt stål) og over «cb|:3» (højstyrke).`,
        s: r`Mildt stål: $100<«ca|:3»$, så Johnson: $$\sigma_{cr}=250-\frac{250^2}{4\pi^2\cdot200\,000}\cdot100^2=«sa|MPa»\ \text{MPa}$$ Højstyrkestål: $100>«cb|:3»$, så Euler: $$\sigma_{cr}=\frac{\pi^2\cdot200\,000}{100^2}=«sb|MPa»\ \text{MPa}$$`,
        r: 'Regn Johnsons led for sig: faktoren S_y²/(4π²E) er et lille tal, ganges med 100² = 10 000.',
        n: r`Tjek: Euler ville have givet «eul|MPa:3» MPa også for det milde stål, og det er over $S_y/2=125$ MPa. Derfor er Euler ikke tilladt dér, og Johnson giver den lavere, rigtige værdi. NB: kap. 9-slides bruger $\sqrt{\pi^2E/S_y}$ (uden 2-tallet), altså «la|:3» og «lb|:3». Bogen og eksamensdecket bruger 2-tallet, og det gør vi.` }] },
/* ---------------------------------------------------------------- 5 */
  { lvl: 2, titel: 'Aluminiumsstang: knæklast, spænding og flydelast',
    tekst: [r`En massiv rund aluminiumsstang ($E=70\ \text{GPa}$, $S_y=240\ \text{MPa}$) har $d=25\ \text{mm}$ og er leddet i begge ender med $l_e=1{,}2\ \text{m}$.`,
            r`Find Eulers knæklast $P_{cr}$, den tilsvarende kritiske spænding $\sigma_{cr}$, flydelasten $P_y=S_yA$ og $P_{cr}$ som andel af $P_y$.`],
    fig: FIG('m1o5', 'pin', 'led', 'lₑ = 1,2 m', ['d = 25 mm (massiv rund)', 'E = 70 GPa', 'S<tspan dy="3" font-size="10">y</tspan><tspan dy="-3"> = 240 MPa</tspan>']),
    calc: function () { var q = rund(0.025), Le = 1.2, E = 70e9, Sy = 240e6, P = pE(E, q.I, Le);
      return { I: q.I, A: q.A, Pcr: P, sig: P / q.A, Py: Sy * q.A, andel: P / (Sy * q.A) }; },
    svar: [{ k: 'Pcr', lbl: r`$P_{cr}$`, u: 'kN' }, { k: 'sig', lbl: r`$\sigma_{cr}$`, u: 'MPa' }, { k: 'Py', lbl: r`$P_y$`, u: 'kN' }, { k: 'andel', lbl: r`$P_{cr}/P_y$`, u: '%' }],
    hint: 'Hvad går først: at stangen knækker ud, eller at materialet flyder? Sammenlign de to laster.',
    los: [
      { h: 'Inertimoment og areal', f: 'm1_IR',
        hv: r`Knæklasten bruger $I$, spændingen bruger $A$. Begge følger af diameteren for en massiv cirkel.`,
        s: r`$$I=\frac{\pi\cdot25^4}{64}=«I|mm⁴»\ \text{mm}^4,\qquad A=\frac{\pi\cdot25^2}{4}=«A|mm²»\ \text{mm}^2$$` },
      { h: 'Eulers knæklast', f: 'm1_PCR',
        hv: r`Leddet i begge ender, så $K=1$ og $l_e=l=1200$ mm. Alt regnes i mm, N og MPa.`,
        s: r`$$P_{cr}=\frac{\pi^2\cdot70\,000\cdot«I|mm⁴»}{1200^2}=«Pcr|N»\ \text{N}=«Pcr|kN»\ \text{kN}$$` },
      { h: 'Kritisk spænding', f: 'm1_SA',
        hv: r`Spændingen er lasten delt med tværsnittets areal, her ved den kritiske last.`,
        s: r`$$\sigma_{cr}=\frac{P_{cr}}{A}=\frac{«Pcr|N»}{«A|mm²»}=«sig|MPa»\ \text{MPa}$$`,
        n: r`Tjek: MPa = N/mm². Spændingen er langt under $S_y=240$ MPa. Det er et tegn på, at knækning kommer før flydning.` },
      { h: 'Flydelast og sammenligning', f: 'm1_SA',
        hv: r`Flydelasten er den last, hvor materialet flyder i hele tværsnittet. Det er den største last, en <i>kort</i> stang kunne bære. Sammenlignet med $P_{cr}$ viser den, hvor meget slankheden koster.`,
        s: r`$$P_y=S_yA=240\cdot«A|mm²»=«Py|kN»\ \text{kN},\qquad \frac{P_{cr}}{P_y}=\frac{«Pcr|kN»}{«Py|kN»}=«andel|%:3»\ \%$$`,
        n: 'Staget knækker ved en lille brøkdel af den last, hvor materialet ville flyde. Det er formen, der bestemmer, ikke materialet.' }] },
/* ---------------------------------------------------------------- 6 */
  { lvl: 2, titel: 'Kort søjle: Johnson i stedet for Euler',
    tekst: [r`En massiv rund stålsøjle ($E=200\ \text{GPa}$, $S_y=400\ \text{MPa}$) har $d=30\ \text{mm}$ og effektiv længde $l_e=0{,}6\ \text{m}$ (leddet i begge ender).`,
            r`Find slankheden $l_e/k$, afgør om Euler eller Johnson gælder, og find den rigtige $\sigma_{cr}$ og knæklast $P_{cr}$. Find også den værdi, Euler <i>fejlagtigt</i> ville give.`],
    fig: FIG('m1o6', 'pin', 'led', 'lₑ = 0,6 m', ['d = 30 mm (massiv rund)', 'E = 200 GPa', 'S<tspan dy="3" font-size="10">y</tspan><tspan dy="-3"> = 400 MPa</tspan>']),
    calc: function () { var d = 0.03, Le = 0.6, E = 200e9, Sy = 400e6, q = rund(d), k = d / 4, sl = Le / k, c = slc(E, Sy);
      var sj = sJ(E, Sy, sl); return { k: k, sl: sl, c: c, sj: sj, led: Sy - sj, Pj: sj * q.A, se: sE(E, sl), A: q.A }; },
    svar: [{ k: 'sl', lbl: r`$l_e/k$`, u: '' }, { k: 'sj', lbl: r`$\sigma_{cr}$ (Johnson)`, u: 'MPa' }, { k: 'Pj', lbl: r`$P_{cr}$`, u: 'kN' }, { k: 'se', lbl: r`Euler ville give (forkert)`, u: 'MPa' }],
    hint: 'En kort, tyk søjle kan næsten ikke knække. Euler giver en spænding, der nærmer sig flydespændingen, når søjlen bliver kort. Så passer formlen ikke længere.',
    los: [
      { h: 'Slankhed først', f: ['m1_IR', 'm1_SIG'],
        hv: r`Man skal altid regne slankheden, før man vælger formel. For en massiv rund er $k=d/4$ (ikke $d/2$).`,
        s: r`$$k=\frac{30}{4}=«k|mm»\ \text{mm},\qquad \frac{l_e}{k}=\frac{600}{«k|mm»}=«sl»$$` },
      { h: 'Grænsen og valget', f: 'm1_CC',
        s: r`$$\left(\frac{l_e}{k}\right)_{cr}=\sqrt{\frac{2\pi^2\cdot200\,000}{400}}=«c»$$ $«sl|:3»<«c|:3»$, så søjlen er <b>kort</b>: Johnson.`,
        n: r`Havde man brugt Euler her, ville spændingen blive «se|MPa:3» MPa. Det er over $S_y/2=200$ MPa og ikke til at stole på.` },
      { h: 'Johnsons parabel', f: 'm1_JOH',
        hv: r`Johnsons parabel starter i $S_y$ for slankhed 0 (en meget kort søjle flyder bare) og rører Euler-kurven netop i overgangspunktet. Derfor falder den glat ned mod Euler, når søjlen bliver slankere.`,
        s: r`$$\sigma_{cr}=400-\frac{400^2}{4\pi^2\cdot200\,000}\cdot«sl|:3»^2=400-«led|MPa»=«sj|MPa»\ \text{MPa}$$`,
        r: 'Beregn først faktoren S_y²/(4π²E) = 160 000 / 7 895 684 ≈ 0,02026 og gang den med slankheden i anden.' },
      { h: 'Knæklast', f: 'm1_SA',
        hv: r`Vi kender spændingen ved svigt og arealet, så lasten er spænding gange areal.`,
        s: r`$$A=\frac{\pi\cdot30^2}{4}=«A|mm²»\ \text{mm}^2,\qquad P_{cr}=\sigma_{cr}A=«sj|MPa»\cdot«A|mm²»=«Pj|kN»\ \text{kN}$$`,
        n: 'Johnson-søjlen svigter ved en meget højere spænding end den slanke, fordi den er tæt på at flyde.' }] },
/* ---------------------------------------------------------------- 7 */
  { lvl: 2, titel: 'Stag indspændt i bunden, leddet i toppen',
    tekst: [r`Et massivt, rundt stålstag ($E=200\ \text{GPa}$, $S_y=400\ \text{MPa}$) med $d=40\ \text{mm}$ og længde $l=2{,}4\ \text{m}$ er indspændt i den ene ende og leddet i den anden ($K=0{,}7$).`,
            r`Find $l_e$, slankheden og Eulers knæklast. Hvor mange gange større er knæklasten end for et stag, der er leddet i begge ender ($K=1$)?`],
    fig: FIG('m1o7', 'fix', 'led', 'l = 2,4 m', ['d = 40 mm (massiv rund)', 'K = 0,7 (indsp.–leddet)']),
    calc: function () { var d = 0.04, l = 2.4, E = 200e9, Sy = 400e6, q = rund(d), Le = 0.7 * l, k = d / 4, sl = Le / k;
      var P = pE(E, q.I, Le), P1 = pE(E, q.I, l); return { Le: Le, k: k, sl: sl, c: slc(E, Sy), Pcr: P, sig: P / q.A, fak: P / P1, I: q.I, A: q.A }; },
    svar: [{ k: 'Le', lbl: r`$l_e$`, u: 'mm' }, { k: 'sl', lbl: r`$l_e/k$`, u: '' }, { k: 'Pcr', lbl: r`$P_{cr}$`, u: 'kN' }, { k: 'fak', lbl: r`$P_{cr}$ ift. leddet–leddet`, u: '' }],
    hint: 'Når den ene ende holdes helt fast, hjælper det: bøjningen får mindre plads. Tænk på en fiskestang, der er spændt fast i bunden.',
    los: [
      { h: 'Effektiv længde', f: 'm1_LE',
        hv: r`Indspændt–leddet er stivere end leddet–leddet. Det svarer til en leddet søjle, der er kortere end den rigtige længde. Bogens tilnærmelse er $K\approx0{,}7$.`,
        s: r`$$l_e=K\,l=0{,}7\cdot2400=«Le|mm»\ \text{mm}$$` },
      { h: 'Slankhed og valg af formel', f: ['m1_IR', 'm1_CC'],
        hv: r`Før vi bruger Euler, skal vi tjekke, at søjlen er slank nok.`,
        s: r`$$k=\frac{40}{4}=10\ \text{mm},\qquad \frac{l_e}{k}=\frac{«Le|mm»}{10}=«sl»,\qquad \left(\frac{l_e}{k}\right)_{cr}=\sqrt{\frac{2\pi^2\cdot200\,000}{400}}=«c»$$ $«sl|:3»>«c|:3»$, så Euler er tilladt.` },
      { h: 'Knæklast', f: ['m1_IR', 'm1_PCR'],
        s: r`$$I=\frac{\pi\cdot40^4}{64}=«I|mm⁴»\ \text{mm}^4,\qquad P_{cr}=\frac{\pi^2\cdot200\,000\cdot«I|mm⁴»}{«Le|mm»^2}=«Pcr|kN»\ \text{kN}$$`,
        n: r`Spændingen er $\sigma_{cr}=«sig|MPa»$ MPa, langt under $S_y$.` },
      { h: 'Sammenligning med leddet–leddet', f: 'm1_PCR',
        hv: r`$l_e$ står i anden i nævneren, så forholdet mellem de to laster er $(1/0{,}7)^2$.`,
        s: r`$$\frac{P_{cr}(K=0{,}7)}{P_{cr}(K=1)}=\left(\frac{l}{l_e}\right)^2=\left(\frac{1}{0{,}7}\right)^2=«fak|:3»$$`,
        n: 'Indspændingen i bunden fordobler næsten knæklasten.' }] },
/* ---------------------------------------------------------------- 8 */
  { lvl: 3, titel: 'Omvendt opgave: hvor tyk skal stangen være?',
    tekst: [r`En stålstang ($E=200\ \text{GPa}$, $S_y=400\ \text{MPa}$) skal bære trykkraften $P=20\ \text{kN}$ med en sikkerhedsfaktor $n=3$ mod knækning. Stangen er massiv rund, leddet i begge ender, med $l_e=1{,}5\ \text{m}$.`,
            r`Find den krævede knæklast, det mindste inertimoment, den mindste diameter $d$ og slankheden. Kontroller, at Euler var det rigtige valg.`],
    fig: FIG('m1o8', 'pin', 'led', 'lₑ = 1,5 m', ['P = 20 kN, n = 3', 'E = 200 GPa', 'd = ?']),
    calc: function () { var P = 20e3, n = 3, Le = 1.5, E = 200e9, Sy = 400e6, Pk = n * P, I = Pk * Le * Le / (PI * PI * E), d = Math.pow(64 * I / PI, 0.25), sl = Le / (d / 4);
      return { Pk: Pk, I: I, d: d, sl: sl, c: slc(E, Sy) }; },
    svar: [{ k: 'Pk', lbl: r`krævet $P_{cr}$`, u: 'kN' }, { k: 'I', lbl: r`$I_{min}$`, u: 'mm⁴' }, { k: 'd', lbl: r`$d_{min}$`, u: 'mm' }, { k: 'sl', lbl: r`$l_e/k$`, u: '' }],
    hint: 'Knæklasten skal være tre gange så stor som den last, stangen faktisk udsættes for. Husk at du skal isolere I og derefter d, fordi d står i fjerde potens.',
    los: [
      { h: 'Hvilken last skal stangen kunne tåle uden at knække?', f: 'm1_PCR',
        hv: r`Sikkerhedsfaktoren $n$ betyder, at knæklasten skal være $n$ gange den virkelige last. Så giver små skævheder og uvished ikke svigt.`,
        s: r`$$P_{cr}=n\,P=3\cdot20=«Pk|kN»\ \text{kN}=«Pk|N»\ \text{N}$$` },
      { h: 'Isolér I i Eulers formel', f: 'm1_PCR',
        hv: r`Her kender vi $P_{cr}$, $E$ og $l_e$, men ikke $I$. Eulers formel kan skrives om til $I$.`,
        s: r`$$I=\frac{P_{cr}\,l_e^2}{\pi^2E}=\frac{«Pk|N»\cdot1500^2}{\pi^2\cdot200\,000}=«I|mm⁴»\ \text{mm}^4$$`,
        r: 'Gang begge sider med l_e² og divider med π²E: P·l² = π²EI giver I = P·l²/(π²E).' },
      { h: 'Fra I til diameter', f: 'm1_IR',
        hv: r`For en massiv rund er $I=\pi d^4/64$, så $d$ kan isoleres med en fjerderod.`,
        s: r`$$d=\sqrt[4]{\frac{64\,I}{\pi}}=\sqrt[4]{\frac{64\cdot«I|mm⁴»}{\pi}}=«d|mm»\ \text{mm}$$`,
        r: 'Fjerderod på begge sider: d⁴ = 64I/π giver d = (64I/π)^(1/4). På lommeregneren: opløft til 0,25.' },
      { h: 'Kontrol: er det en Euler-søjle?', f: ['m1_IR', 'm1_CC'],
        hv: r`Vi brugte Euler, så vi skal bevise, at slankheden er over grænsen. Ellers er svaret ugyldigt.`,
        s: r`$$k=\frac d4=\frac{«d|mm»}{4},\qquad \frac{l_e}{k}=«sl»\ >\ \left(\frac{l_e}{k}\right)_{cr}=«c»$$`,
        n: 'Ja, Euler var rigtigt. I praksis vælger man den næste standarddiameter over det regnede tal.' }] },
/* ---------------------------------------------------------------- 9 */
  { lvl: 3, titel: 'Rør indspændt–leddet: kort søjle',
    tekst: [r`En søjle er et rundt stålrør ($E=200\ \text{GPa}$, $S_y=400\ \text{MPa}$) med $D=60\ \text{mm}$ og $d=54\ \text{mm}$. Længden er $l=2{,}1\ \text{m}$, indspændt i den ene ende og leddet i den anden ($K=0{,}7$).`,
            r`Find $l_e$, inertiradius $k$, slankheden, grænsen $(l_e/k)_{cr}$, og afgør Euler eller Johnson. Find derefter den kritiske spænding med den rigtige formel og knæklasten.`],
    fig: FIGTV('m1o9', 'ring', 'D = 60 mm, d = 54 mm', 'l = 2,1 m, K = 0,7'),
    calc: function () { var E = 200e9, Sy = 400e6, q = ror(0.060, 0.054), Le = 0.7 * 2.1, k = Math.sqrt(q.I / q.A), sl = Le / k, c = slc(E, Sy), sj = sJ(E, Sy, sl);
      return { Le: Le, k: k, sl: sl, c: c, sj: sj, Pj: sj * q.A, se: sE(E, sl), A: q.A, I: q.I }; },
    svar: [{ k: 'Le', lbl: r`$l_e$`, u: 'mm' }, { k: 'k', lbl: r`$k$`, u: 'mm' }, { k: 'sl', lbl: r`$l_e/k$`, u: '' }, { k: 'c', lbl: r`$(l_e/k)_{cr}$`, u: '' }, { k: 'sj', lbl: r`$\sigma_{cr}$`, u: 'MPa' }, { k: 'Pj', lbl: r`$P_{cr}$`, u: 'kN' }],
    hint: 'Samme rækkefølge som altid: længde, tværsnit, slankhed, grænse, formel, spænding, last. Rør er stive for deres vægt, så slankheden bliver lav.',
    los: [
      { h: 'Effektiv længde', f: 'm1_LE',
        s: r`$$l_e=K\,l=0{,}7\cdot2100=«Le|mm»\ \text{mm}$$` },
      { h: 'Tværsnittet: A, I og k', f: ['m1_IRO', 'm1_RG'],
        hv: r`Røret er ikke massivt, så $k=d/4$ gælder ikke. Vi må regne $I$ og $A$ for ringen og tage kvadratroden.`,
        s: r`$$A=\frac{\pi(60^2-54^2)}{4}=«A|mm²»\ \text{mm}^2,\qquad I=\frac{\pi(60^4-54^4)}{64}=«I|mm⁴»\ \text{mm}^4$$ $$k=\sqrt{\frac IA}=«k|mm»\ \text{mm}$$` },
      { h: 'Slankhed og grænse', f: ['m1_SIG', 'm1_CC'],
        s: r`$$\frac{l_e}{k}=\frac{«Le|mm»}{«k|mm»}=«sl»,\qquad \left(\frac{l_e}{k}\right)_{cr}=\sqrt{\frac{2\pi^2\cdot200\,000}{400}}=«c»$$ $«sl|:3»<«c|:3»$: kort søjle, Johnson.` },
      { h: 'Johnsons spænding og knæklast', f: ['m1_JOH', 'm1_SA'],
        hv: r`I Johnson-området er parablen den rigtige kurve. Lasten er så spændingen gange arealet.`,
        s: r`$$\sigma_{cr}=400-\frac{400^2}{4\pi^2\cdot200\,000}\cdot«sl|:3»^2=«sj|MPa»\ \text{MPa}$$ $$P_{cr}=\sigma_{cr}A=«sj|MPa»\cdot«A|mm²»=«Pj|kN»\ \text{kN}$$`,
        n: r`Euler ville have givet «se|MPa:3» MPa, mere end $S_y/2$, og ville have overvurderet bæreevnen.` }] },
/* ---------------------------------------------------------------- 10 */
  { lvl: 3, eks: true, titel: 'Eksamens-tvilling: knæklast og Euler/Johnson for rund stålsøjle',
    tekst: [r`En massiv rund stålsøjle, der er leddelt i begge ender ($E=210\ \text{GPa}$, $S_y=355\ \text{MPa}$), har diameteren $d=24\ \text{mm}$ ($I=\dfrac{\pi}{64}d^4=5184\pi\ \text{mm}^4$) og effektiv længde $l_e=1{,}8\ \text{m}$.`,
            r`Beregn den kritiske Euler-knæklast $P_{cr}$, bestem den tilsvarende kritiske spænding, og verificér, om søjlen skal behandles som en Euler- eller Johnson-søjle. Find også flydelasten $P_y$ og sammenlign.`],
    fig: FIG('m1o10', 'pin', 'led', 'lₑ = 1,8 m', ['d = 24 mm (massiv rund)', 'E = 210 GPa', 'S<tspan dy="3" font-size="10">y</tspan><tspan dy="-3"> = 355 MPa</tspan>']),
    calc: function () { var d = 0.024, Le = 1.8, E = 210e9, Sy = 355e6, q = rund(d), P = pE(E, q.I, Le), k = d / 4, sl = Le / k, c = slc(E, Sy);
      return { I: q.I, A: q.A, Pcr: P, sig: P / q.A, k: k, sl: sl, c: c, Py: Sy * q.A, andel: P / (Sy * q.A), cs: Math.sqrt(PI * PI * E / Sy) }; },
    svar: [{ k: 'Pcr', lbl: r`$P_{cr}$`, u: 'kN' }, { k: 'sig', lbl: r`$\sigma_{cr}$`, u: 'MPa' }, { k: 'sl', lbl: r`$l_e/k$`, u: '' }, { k: 'c', lbl: r`$(l_e/k)_{cr}$`, u: '' }, { k: 'Py', lbl: r`$P_y$`, u: 'kN' }],
    hint: 'Samme rækkefølge som eksamensopgaven: knæklast, spænding, slankhed, grænse, dom. Tegn søjlen og skriv tallene på.',
    los: [
      { h: 'Inertimoment og areal', f: 'm1_IR',
        hv: r`Opgaven oplyser $I$. Vi regner det kort efter for at være sikre, og finder arealet, som vi skal bruge til spændingen. Rund massiv: $A=\pi d^2/4$.`,
        s: r`$$I=\frac{\pi\cdot24^4}{64}=\frac{\pi\cdot331\,776}{64}=5184\pi=«I|mm⁴»\ \text{mm}^4,\qquad A=\frac{\pi\cdot24^2}{4}=«A|mm²»\ \text{mm}^2$$`,
        r: '24⁴ = 331 776, og 331 776 / 64 = 5184, så I = 5184π mm⁴. Det er opgavens tal.' },
      { h: 'Eulers knæklast', f: 'm1_PCR',
        hv: r`Leddet i begge ender giver $l_e=1800$ mm. Vi regner i mm, N, MPa. $E=210\,000$ MPa.`,
        s: r`$$P_{cr}=\frac{\pi^2EI}{l_e^2}=\frac{\pi^2\cdot210\,000\cdot«I|mm⁴»}{1800^2}=«Pcr|N»\ \text{N}=«Pcr|kN»\ \text{kN}$$` },
      { h: 'Kritisk spænding', f: 'm1_SA',
        s: r`$$\sigma_{cr}=\frac{P_{cr}}{A}=\frac{«Pcr|N»}{«A|mm²»}=«sig|MPa»\ \text{MPa}$$` },
      { h: 'Slankhed', f: ['m1_RG', 'm1_IR'],
        hv: r`For en massiv rund er $k=\sqrt{I/A}=d/4$.`,
        s: r`$$k=\frac{24}{4}=«k|mm»\ \text{mm},\qquad \frac{l_e}{k}=\frac{1800}{«k|mm»}=«sl»$$` },
      { h: 'Det kritiske slankhedsforhold og dommen', f: ['m1_HALV', 'm1_CC'],
        hv: r`Overgangskriteriet $\sigma_{cr}=S_y/2$ giver grænsen, som sammenlignes med søjlens slankhed.`,
        s: r`$$\left(\frac{l_e}{k}\right)_{cr}=\sqrt{\frac{2\pi^2\cdot210\,000}{355}}=«c»$$ $«sl|:3»>«c|:3»$, så søjlen er <b>lang</b>, og Euler gælder. Kontrol: $\sigma_{cr}=«sig|MPa»$ MPa er under $S_y/2=177{,}5$ MPa.`,
        n: r`Slide-varianten $\sqrt{\pi^2E/S_y}=«cs|:3»$ giver samme konklusion. Bogen og eksamensdecket bruger 2-tallet.` },
      { h: 'Knækning eller flydning?', f: 'm1_SA',
        hv: r`Flydelasten er det, søjlen kunne bære, hvis den var kort. Sammenligningen viser, hvor meget slankheden koster.`,
        s: r`$$P_y=S_yA=355\cdot«A|mm²»=«Py|kN»\ \text{kN},\qquad \frac{P_{cr}}{P_y}=«andel|%:3»\ \%$$`,
        n: 'Konklusion: søjlen knækker ved en brøkdel af flydelasten, så et stærkere stål hjælper ikke. Kun større I eller kortere l_e gør.' }] }
  ]
};
TEMA[0] = T01;
})();
