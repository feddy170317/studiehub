/* tema03.js · MEM1 tema 3: Akseldimensionering (bøjning + vridning, ækvivalente momenter T_e og M_e). 10 opgaver (3 let, 4 mellem, 3 svær), nr. 10 er eksamens-tvilling. */
(function () {
'use strict';
var r = String.raw, PI = Math.PI;
/* formler brugt i løsningerne: [tex, navn, bogreference]. Hamrock, Fundamentals of Machine Elements, kap. 11. */
Object.assign(FORM, {
  m3_SIG:  [r`\sigma_x=\dfrac{Mc}{I}`, 'Bøjespænding i yderfiberen', '(11.1) s. 265'],
  m3_TAU:  [r`\tau_{xy}=\dfrac{Tc}{J}`, 'Vridningsspænding i overfladen', '(11.2) s. 265'],
  m3_GEO:  [r`c=\dfrac d2,\qquad I=\dfrac{\pi d^4}{64},\qquad J=\dfrac{\pi d^4}{32}`, 'Massiv rund aksel: c, I og J', '(11.3) s. 265'],
  m3_SIG4: [r`\sigma_x=\dfrac{32M}{\pi d^3}`, 'Bøjespænding, massiv aksel', '(11.4) s. 265'],
  m3_TAU5: [r`\tau_{xy}=\dfrac{16T}{\pi d^3}`, 'Vridningsspænding, massiv aksel', '(11.5) s. 265'],
  m3_HOV:  [r`\sigma_1,\sigma_2=\dfrac{\sigma_x}{2}\pm\sqrt{\left(\dfrac{\sigma_x}{2}\right)^2+\tau_{xy}^2}`, 'Hovedspændinger (Mohrs cirkel)', '(11.6) s. 265'],
  m3_HOV7: [r`\sigma_1,\sigma_2=\dfrac{16}{\pi d^3}\Big[M\pm\sqrt{M^2+T^2}\Big]`, 'Hovedspændinger udtrykt ved M og T', '(11.7) s. 265'],
  m3_TMAX: [r`\tau_1,\tau_2=\pm\dfrac{16}{\pi d^3}\sqrt{M^2+T^2}`, 'Største forskydningsspænding', '(11.9) s. 265'],
  m3_TE:   [r`T_e=\sqrt{M^2+T^2}\quad\Rightarrow\quad\tau_{max}=\dfrac{16\,T_e}{\pi d^3}`, 'Ækvivalent vridningsmoment (indsæt i (11.9))', 'afledt af (11.9) s. 265'],
  m3_ME:   [r`M_e=\tfrac12\Big(M+\sqrt{M^2+T^2}\Big)\quad\Rightarrow\quad\sigma_1=\dfrac{32\,M_e}{\pi d^3}`, 'Ækvivalent bøjningsmoment (indsæt i (11.7))', 'afledt af (11.7) s. 265'],
  m3_TILL: [r`\tau_{till}=\dfrac{S_y}{2\,n_s}`, 'Tilladelig forskydningsspænding ved Tresca', 'af (11.14) s. 265'],
  m3_TRES: [r`\dfrac{32\sqrt{M^2+T^2}}{\pi d^3}=\dfrac{S_y}{n_s}`, 'Tresca (MSST): ligevægt mellem last og styrke', '(11.15) s. 265'],
  m3_DTR:  [r`d=\left(\dfrac{32\,n_s}{\pi S_y}\sqrt{M^2+T^2}\right)^{1/3}`, 'Diameter efter Tresca', '(11.16) s. 266'],
  m3_NTR:  [r`n_s=\dfrac{\pi d^3S_y}{32\sqrt{M^2+T^2}}`, 'Sikkerhedsfaktor efter Tresca', '(11.17) s. 266'],
  m3_VM:   [r`\dfrac{16}{\pi d^3}\left(4M^2+3T^2\right)^{1/2}=\dfrac{S_y}{n_s}`, 'von Mises: ligevægt mellem last og styrke', '(11.11) s. 265'],
  m3_DVM:  [r`d=\left(\dfrac{32\,n_s}{\pi S_y}\sqrt{M^2+\tfrac34T^2}\right)^{1/3}`, 'Diameter efter von Mises', '(11.12) s. 265'],
  m3_NVM:  [r`n_s=\dfrac{\pi d^3S_y}{32\sqrt{M^2+\tfrac34T^2}}`, 'Sikkerhedsfaktor efter von Mises', '(11.13) s. 265'],
  m3_PTW:  [r`P=T\,\omega,\qquad \omega=\dfrac{2\pi N}{60}`, 'Effekt, moment og omdrejningstal (N i omdr/min)', 'grundformel, jf. afsnit 11.2 s. 265']
});

/* ---------- figurer ---------- */
function mk(p) {
  return '<defs>' +
    '<marker id="' + p + 'pr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#d63a3a"/></marker>' +
    '<marker id="' + p + 'pb" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#0a7fc2"/></marker>' +
    '<marker id="' + p + 'pg" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#5a6b7d"/></marker></defs>';
}
function figAksel(p) {
  return '<svg viewBox="0 0 560 260" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">' + mk(p) +
    '<rect x="100" y="110" width="360" height="40" fill="#eef6fc" stroke="#14202d" stroke-width="2"/>' +
    '<path d="M130 150 L110 185 L150 185 Z M430 150 L410 185 L450 185 Z" fill="#f6f9fc" stroke="#14202d" stroke-width="2"/>' +
    '<line x1="95" y1="185" x2="465" y2="185" stroke="#14202d" stroke-width="2"/>' +
    '<line x1="280" y1="40" x2="280" y2="106" stroke="#d63a3a" stroke-width="3" marker-end="url(#' + p + 'pr)"/>' +
    '<text x="300" y="58" font-size="15" fill="#d63a3a">last, giver bøjning M</text>' +
    '<circle cx="280" cy="110" r="5" fill="#d63a3a"/><text x="300" y="98" font-size="14" fill="#14202d">kritisk punkt i yderfiberen</text>' +
    '<path d="M474 98 Q512 130 474 162" fill="none" stroke="#0a7fc2" stroke-width="3" marker-end="url(#' + p + 'pb)"/>' +
    '<text x="508" y="134" font-size="16" fill="#0a7fc2">T</text>' +
    '<line x1="72" y1="110" x2="72" y2="150" stroke="#5a6b7d" stroke-width="1.5" marker-start="url(#' + p + 'pg)" marker-end="url(#' + p + 'pg)"/>' +
    '<text x="52" y="135" font-size="16" fill="#5a6b7d">d</text>' +
    '<text x="280" y="225" text-anchor="middle" font-size="14" fill="#5a6b7d">massiv rund aksel i to lejer; M og T virker samtidig</text></svg>';
}
function figLast(p) {
  return '<svg viewBox="0 0 560 260" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">' + mk(p) +
    '<rect x="100" y="95" width="360" height="30" fill="#eef6fc" stroke="#14202d" stroke-width="2"/>' +
    '<path d="M100 125 L84 155 L116 155 Z M460 125 L444 155 L476 155 Z" fill="#f6f9fc" stroke="#14202d" stroke-width="2"/>' +
    '<text x="100" y="178" text-anchor="middle" font-size="16" fill="#14202d">A</text><text x="460" y="178" text-anchor="middle" font-size="16" fill="#14202d">B</text>' +
    '<line x1="235" y1="30" x2="235" y2="91" stroke="#d63a3a" stroke-width="3" marker-end="url(#' + p + 'pr)"/>' +
    '<text x="247" y="52" font-size="15" fill="#d63a3a">F = 4 kN (tandhjul)</text>' +
    '<line x1="100" y1="205" x2="235" y2="205" stroke="#5a6b7d" stroke-width="1.5" marker-start="url(#' + p + 'pg)" marker-end="url(#' + p + 'pg)"/>' +
    '<text x="167" y="226" text-anchor="middle" font-size="15" fill="#5a6b7d">a = 150 mm</text>' +
    '<line x1="235" y1="205" x2="460" y2="205" stroke="#5a6b7d" stroke-width="1.5" marker-start="url(#' + p + 'pg)" marker-end="url(#' + p + 'pg)"/>' +
    '<text x="347" y="226" text-anchor="middle" font-size="15" fill="#5a6b7d">b = 250 mm</text>' +
    '<path d="M474 85 Q512 110 474 135" fill="none" stroke="#0a7fc2" stroke-width="3" marker-end="url(#' + p + 'pb)"/>' +
    '<text x="508" y="114" font-size="16" fill="#0a7fc2">T</text></svg>';
}
function figMohr(p, R) {
  var sx = R.sx, tx = R.txy, Rr = R.tmax, s1 = R.s1, s2 = R.s2;
  var s = Math.min(300 / s1, 100 / Rr), x0 = 90 + (s2 < 0 ? -s2 * s : 0), y0 = 130;
  var X = function (v) { return (x0 + v * s).toFixed(1); }, Y = function (v) { return (y0 - v * s).toFixed(1); };
  return '<svg viewBox="0 0 560 260" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">' + mk(p) +
    '<line x1="40" y1="' + y0 + '" x2="520" y2="' + y0 + '" stroke="#5a6b7d" stroke-width="1.5" marker-end="url(#' + p + 'pg)"/>' +
    '<text x="522" y="' + (y0 + 20) + '" font-size="15" fill="#5a6b7d">σ</text>' +
    '<line x1="' + x0 + '" y1="248" x2="' + x0 + '" y2="12" stroke="#5a6b7d" stroke-width="1.5" marker-end="url(#' + p + 'pg)"/>' +
    '<text x="' + (x0 + 8) + '" y="20" font-size="15" fill="#5a6b7d">τ</text>' +
    '<circle cx="' + X(sx / 2) + '" cy="' + y0 + '" r="' + (Rr * s).toFixed(1) + '" fill="#eef6fc" stroke="#14202d" stroke-width="2"/>' +
    '<line x1="' + X(sx) + '" y1="' + Y(tx) + '" x2="' + X(0) + '" y2="' + Y(-tx) + '" stroke="#14202d" stroke-width="1.5"/>' +
    '<circle cx="' + X(sx) + '" cy="' + Y(tx) + '" r="5" fill="#d63a3a"/><text x="' + (+X(sx) + 8) + '" y="' + (+Y(tx) - 6) + '" font-size="15" fill="#d63a3a">(σx, τxy)</text>' +
    '<circle cx="' + X(0) + '" cy="' + Y(-tx) + '" r="5" fill="#d63a3a"/><text x="' + (+X(0) - 8) + '" y="' + (+Y(-tx) + 18) + '" text-anchor="end" font-size="15" fill="#d63a3a">(0, −τxy)</text>' +
    '<circle cx="' + X(s1) + '" cy="' + y0 + '" r="5" fill="#0a7fc2"/><text x="' + (+X(s1) - 8) + '" y="' + (y0 + 20) + '" text-anchor="end" font-size="15" fill="#0a7fc2">σ1</text>' +
    '<circle cx="' + X(s2) + '" cy="' + y0 + '" r="5" fill="#0a7fc2"/><text x="' + (+X(s2) - 6) + '" y="' + (y0 - 8) + '" text-anchor="end" font-size="15" fill="#0a7fc2">σ2</text>' +
    '<line x1="' + X(sx / 2) + '" y1="' + y0 + '" x2="' + X(sx / 2) + '" y2="' + Y(Rr) + '" stroke="#0a7fc2" stroke-width="2" stroke-dasharray="5 4"/>' +
    '<text x="' + (+X(sx / 2) - 8) + '" y="' + (+Y(Rr / 2) + 5) + '" text-anchor="end" font-size="15" fill="#0a7fc2">R = τmax</text></svg>';
}
function Tq(M, T) { return Math.sqrt(M * M + T * T); }

TEMA[2] = {
  kort: 'Aksel',
  titel: 'Akseldimensionering: bøjning plus vridning',
  under: 'Du lærer at pakke bøjning og vridning sammen i ét ækvivalent moment (T_e og M_e) og finde akslens mindste diameter ud fra en tilladelig spænding eller en sikkerhedsfaktor.',
  formler: [
    [r`\sigma_x=\dfrac{32M}{\pi d^3},\qquad \tau_{xy}=\dfrac{16T}{\pi d^3}`, 'Spændinger i yderfiberen (11.4)–(11.5)'],
    [r`T_e=\sqrt{M^2+T^2}`, 'Ækvivalent vridningsmoment: samme τ_max som rent moment T_e'],
    [r`M_e=\tfrac12\big(M+\sqrt{M^2+T^2}\big)`, 'Ækvivalent bøjningsmoment: samme σ_1 som rent moment M_e'],
    [r`d=\sqrt[3]{\dfrac{16\,T_e}{\pi\,\tau_{till}}}`, 'Mindste diameter efter Tresca ud fra τ_till'],
    [r`d=\left(\dfrac{32\,n_s}{\pi S_y}\sqrt{M^2+T^2}\right)^{1/3}`, 'Diameter ud fra sikkerhedsfaktor, Tresca (11.16)'],
    [r`d=\left(\dfrac{32\,n_s}{\pi S_y}\sqrt{M^2+\tfrac34T^2}\right)^{1/3}`, 'Diameter ud fra sikkerhedsfaktor, von Mises (11.12)'],
    [r`\tau_{till}=\dfrac{S_y}{2n_s}`, 'Tilladelig forskydning ved Tresca'],
    [r`P=T\omega,\quad \omega=\dfrac{2\pi N}{60}`, 'Moment ud fra effekt og omdrejningstal']
  ],
  opg: [
/* 1 */ { lvl: 1, titel: 'Spændinger i yderfiberen af en aksel',
  tekst: [r`En massiv rund aksel med diameteren $d=40\ \text{mm}$ bærer et konstant bøjningsmoment $M=400\ \mathrm{N\cdot m}$ og overfører samtidig et vridningsmoment $T=300\ \mathrm{N\cdot m}$.`, r`Find bøjespændingen $\sigma_x$ og vridningsspændingen $\tau_{xy}$ i yderfiberen (det kritiske punkt).`],
  fig: function () { return figAksel('m3o1'); },
  calc: function () { var d = 0.04, M = 400, T = 300, c = d / 2, I = PI * Math.pow(d, 4) / 64, J = PI * Math.pow(d, 4) / 32;
    return { d: d, c: c, I: I, J: J, sx: M * c / I, txy: T * c / J }; },
  svar: [{ k: 'sx', lbl: r`$\sigma_x$`, u: 'MPa' }, { k: 'txy', lbl: r`$\tau_{xy}$`, u: 'MPa' }],
  hint: 'Tænk på en kost, du både bøjer og vrider rundt: yderst på træet strækkes og snurres fibrene mest. Der sidder det kritiske punkt.',
  los: [
    { h: 'Hvor er akslen mest belastet?',
      hv: 'Tænk på at bøje og vride et kosteskaft. Midt i træet sker der næsten ingenting, men yderst på overfladen strækkes og vrides fibrene mest. Både bøjespændingen og vridningsspændingen vokser med afstanden fra centrum, så de er størst helt ude i overfladen. Det er derfor, vi regner i yderfiberen, hvor $c=d/2$ er afstanden fra centrum.' },
    { h: r`Find $c$, $I$ og $J$ for den massive aksel`, f: 'm3_GEO',
      hv: r`$I$ er inertimomentet (modstand mod bøjning) og $J$ det polære inertimoment (modstand mod vridning). For en massiv cirkel har bogen formlerne færdige. Her er $c$ den yderste radius.`,
      s: r`$$c=\frac{d}{2}=\frac{40}{2}=«c|mm:3»\ \text{mm}$$ $$I=\frac{\pi\cdot40^4}{64}=«I|mm⁴:4»\ \text{mm}^4,\qquad J=\frac{\pi\cdot40^4}{32}=«J|mm⁴:4»\ \text{mm}^4$$`,
      r: r`Potens: $40^4=40\cdot40\cdot40\cdot40=2\,560\,000$. Derefter ganges med $\pi$ og divideres med 64 (eller 32).`,
      n: 'Tjek: J er præcis dobbelt så stor som I for en massiv cirkel.' },
    { h: r`Bøjespænding $\sigma_x$`, f: 'm3_SIG',
      hv: r`Bøjningsmomentet $M$ vil strække og trykke akslens fibre. Formlen siger: spænding $=$ moment $\cdot$ afstand fra centrum divideret med inertimoment. Moment skal stå i N·mm, når længder er i mm og spænding i MPa.`,
      s: r`$M=400\ \mathrm{N\cdot m}=400\,000\ \mathrm{N\cdot mm}$. $$\sigma_x=\frac{Mc}{I}=\frac{400\,000\cdot20}{«I|mm⁴:4»}=«sx|MPa:4»\ \text{MPa}$$`,
      r: 'Enhedsomregning: 1 N·m = 1000 N·mm. N/mm² er det samme som MPa.' },
    { h: r`Vridningsspænding $\tau_{xy}$`, f: 'm3_TAU',
      hv: r`Samme idé som for bøjning, men nu med vridningsmomentet $T$ og det polære inertimoment $J$. Vridningsspændingen er størst i overfladen, så vi bruger samme $c$.`,
      s: r`$T=300\ \mathrm{N\cdot m}=300\,000\ \mathrm{N\cdot mm}$. $$\tau_{xy}=\frac{Tc}{J}=\frac{300\,000\cdot20}{«J|mm⁴:4»}=«txy|MPa:4»\ \text{MPa}$$` },
    { h: 'Kontrol med de færdige formler', f: ['m3_SIG4', 'm3_TAU5'],
      hv: r`Med $I=\pi d^4/64$, $J=\pi d^4/32$ og $c=d/2$ forkortes bogens formler til $32M/(\pi d^3)$ og $16T/(\pi d^3)$. De giver det samme.`,
      s: r`$$\sigma_x=\frac{32\cdot400\,000}{\pi\cdot40^3}=«sx|MPa:4»\ \text{MPa},\qquad \tau_{xy}=\frac{16\cdot300\,000}{\pi\cdot40^3}=«txy|MPa:4»\ \text{MPa}$$`,
      n: 'Tjek: bøjespændingen er over dobbelt så stor som vridningsspændingen, fordi M er større end T, og fordi 32 er dobbelt så stor som 16.' }] },

/* 2 */ { lvl: 1, titel: 'Ækvivalent vridnings- og bøjningsmoment',
  tekst: [r`En aksel bærer et bøjningsmoment $M=600\ \mathrm{N\cdot m}$ og et vridningsmoment $T=800\ \mathrm{N\cdot m}$ samtidig.`, r`Find det ækvivalente vridningsmoment $T_e$ og det ækvivalente bøjningsmoment $M_e$.`],
  calc: function () { var M = 600, T = 800, Te = Tq(M, T); return { Te: Te, Me: 0.5 * (M + Te) }; },
  svar: [{ k: 'Te', lbl: r`$T_e$`, u: 'N·m' }, { k: 'Me', lbl: r`$M_e$`, u: 'N·m' }],
  hint: 'Tænk på afstanden på et kort: 600 m mod øst og 800 m mod nord. Hvor langt er der i luftlinje?',
  los: [
    { h: 'Hverdagsbillede: Pythagoras',
      hv: 'Går du 600 m mod øst og 800 m mod nord, er luftlinjen 1000 m. Bøjning og vridning virker i hver sin "retning" i spændingsplanet (Mohrs cirkel), og akslen mærker den skrå vej, altså hypotenusen. Det er hele ideen bag det ækvivalente moment.' },
    { h: r`Ækvivalent vridningsmoment $T_e$`, f: 'm3_TE',
      hv: r`$T_e$ er det rene vridningsmoment, som ville give akslen samme største forskydningsspænding $\tau_{max}$ som kombinationen af $M$ og $T$. Det følger af (11.9), hvor $\sqrt{M^2+T^2}$ står i tælleren.`,
      s: r`$$T_e=\sqrt{M^2+T^2}=\sqrt{600^2+800^2}=\sqrt{360\,000+640\,000}=«Te|N·m:4»\ \mathrm{N\cdot m}$$`,
      r: 'Kvadratrod: tallet, der ganget med sig selv giver 1 000 000, er 1000. Først kvadreres hvert tal, så lægges de sammen, til sidst tages roden.',
      n: 'Tjek: T_e er altid større end både M og T, men mindre end M + T (600 + 800 = 1400).' },
    { h: r`Ækvivalent bøjningsmoment $M_e$`, f: 'm3_ME',
      hv: r`$M_e$ er det rene bøjningsmoment, der giver samme største hovedspænding $\sigma_1$ (11.7). Det er gennemsnittet af $M$ og $T_e$, og det bruges for sprøde materialer, hvor trækspændingen afgør bruddet.`,
      s: r`$$M_e=\tfrac12\left(M+T_e\right)=\tfrac12\left(600+1000\right)=«Me|N·m:4»\ \mathrm{N\cdot m}$$`,
      r: 'Gennemsnit: læg de to tal sammen og del med 2. Vi genbruger T_e fra forrige trin i stedet for at tage kvadratroden igen.',
      n: r`Tjek: $M_e\ge M$ altid, fordi vridningen øger den største trækspænding.` }] },

/* 3 */ { lvl: 1, titel: 'Mindste diameter for en aksel i ren vridning',
  tekst: [r`En massiv aksel overfører et rent vridningsmoment $T=200\ \mathrm{N\cdot m}$ (ingen bøjning). Den tilladelige forskydningsspænding er $\tau_{till}=40\ \text{MPa}$.`, r`Find den mindste diameter $d$.`],
  calc: function () { var T = 200, tt = 40e6, d3 = 16 * T / (PI * tt); return { d3: d3, d: Math.cbrt(d3) }; },
  svar: [{ k: 'd', lbl: r`$d$`, u: 'mm' }],
  hint: 'Tænk på at vride en skruetrækker rundt: jo tykkere skaft, jo mere moment tåler det. Vi skal finde den tykkelse, der lige akkurat holder.',
  los: [
    { h: 'Hvad er kravet?',
      hv: r`Akslen er stærk nok, hvis forskydningsspændingen i overfladen ikke overstiger den tilladte: $\tau_{xy}\le\tau_{till}$. Den mindste diameter findes, når spændingen lige akkurat er lig med den tilladte.` },
    { h: 'Vridningsspændingen for en massiv aksel', f: 'm3_TAU5',
      hv: 'Formlen (11.5) er (11.2) med indsat c = d/2 og J = πd⁴/32. Her er T vridningsmomentet, og d er den ubekendte diameter.',
      s: r`$$\tau_{xy}=\frac{16\,T}{\pi d^3}=\tau_{till}$$` },
    { h: r`Isolér $d$`,
      s: r`$T=200\ \mathrm{N\cdot m}=200\,000\ \mathrm{N\cdot mm}$ og $\tau_{till}=40\ \text{N/mm}^2$. $$d^3=\frac{16\,T}{\pi\,\tau_{till}}=\frac{16\cdot200\,000}{\pi\cdot40}=«d3|mm³:5»\ \text{mm}^3$$ $$d=\sqrt[3]{«d3|mm³:5»}=«d|mm:4»\ \text{mm}$$`,
      r: ['Isolér $d^3$: gang begge sider med $d^3$ og divider med $\\tau_{till}$, så står $d^3=16T/(\\pi\\tau_{till})$.', 'Tredjerod: den ubekendte står i tredje potens, så tag tredjeroden på begge sider.', 'Enheder: N·mm divideret med N/mm² giver mm³. MPa er det samme som N/mm².'],
      n: 'Tjek: ca. 29 mm er en realistisk akseldiameter til 200 N·m. Glemmer du at omregne N·m til N·mm, bliver d ti gange for lille.' }] },

/* 4 */ { lvl: 2, titel: 'Mohrs cirkel for akslens kritiske punkt',
  tekst: [r`En massiv aksel med $d=35\ \text{mm}$ bærer $M=350\ \mathrm{N\cdot m}$ og $T=250\ \mathrm{N\cdot m}$. I yderfiberen er $\sigma_y=0$.`, r`Find $\sigma_x$, $\tau_{xy}$, den største forskydningsspænding $\tau_{max}$ (radius i Mohrs cirkel) og den største hovedspænding $\sigma_1$.`],
  fig: function (R) { return figMohr('m3o4', R); },
  calc: function () { var d = 0.035, M = 350, T = 250, sx = 32 * M / (PI * d * d * d), txy = 16 * T / (PI * d * d * d), Rr = Math.sqrt(Math.pow(sx / 2, 2) + txy * txy);
    return { sx: sx, txy: txy, mid: sx / 2, tmax: Rr, s1: sx / 2 + Rr, s2: sx / 2 - Rr, Te: Tq(M, T), tkon: 16 * Tq(M, T) / (PI * d * d * d) }; },
  svar: [{ k: 'sx', lbl: r`$\sigma_x$`, u: 'MPa' }, { k: 'txy', lbl: r`$\tau_{xy}$`, u: 'MPa' }, { k: 'tmax', lbl: r`$\tau_{max}$`, u: 'MPa' }, { k: 's1', lbl: r`$\sigma_1$`, u: 'MPa' }],
  hint: 'Mohrs cirkel: midten ligger ved halvdelen af σx, og radius er hypotenusen i en retvinklet trekant med kateterne σx/2 og τxy.',
  los: [
    { h: 'Spændingerne i yderfiberen', f: ['m3_SIG4', 'm3_TAU5'],
      hv: r`Punktet i yderfiberen i bøjningsplanet har både bøjespænding og vridningsspænding. $\sigma_y=0$, fordi overfladen er fri for last på tværs. Vi bruger de færdige formler for en massiv aksel (med $d$ i mm og momenter i N·mm).`,
      s: r`$M=350\,000\ \mathrm{N\cdot mm}$, $T=250\,000\ \mathrm{N\cdot mm}$. $$\sigma_x=\frac{32\cdot350\,000}{\pi\cdot35^3}=«sx|MPa:4»\ \text{MPa},\qquad \tau_{xy}=\frac{16\cdot250\,000}{\pi\cdot35^3}=«txy|MPa:4»\ \text{MPa}$$`,
      r: r`$35^3=35\cdot35\cdot35=42\,875$.` },
    { h: 'Mohrs cirkel: midte og radius', f: 'm3_HOV',
      hv: r`For et element med $\sigma_x$, $\sigma_y=0$ og $\tau_{xy}$ ligger cirklens midte ved $\sigma_x/2$ på $\sigma$-aksen. Radius er hypotenusen i trekanten med kateterne $\sigma_x/2$ og $\tau_{xy}$ (Pythagoras). Radius er netop den største forskydningsspænding.`,
      s: r`$$\frac{\sigma_x}{2}=«mid|MPa:4»\ \text{MPa}$$ $$\tau_{max}=R=\sqrt{\left(\frac{\sigma_x}{2}\right)^2+\tau_{xy}^2}=\sqrt{«mid|MPa:4»^2+«txy|MPa:4»^2}=«tmax|MPa:4»\ \text{MPa}$$`,
      r: 'Kvadrér begge katetre, læg dem sammen og tag kvadratroden.' },
    { h: r`Hovedspændingerne $\sigma_1$ og $\sigma_2$`, f: 'm3_HOV',
      hv: r`Cirklen skærer $\sigma$-aksen to steder: midten plus radius (største træk, $\sigma_1$) og midten minus radius ($\sigma_2$, her en lille trykspænding).`,
      s: r`$$\sigma_1=\frac{\sigma_x}{2}+R=«mid|MPa:4»+«tmax|MPa:4»=«s1|MPa:4»\ \text{MPa}$$ $$\sigma_2=\frac{\sigma_x}{2}-R=«s2|MPa:3»\ \text{MPa}$$`,
      n: r`$\sigma_1$ er større end $\sigma_x$: vridningen øger den største trækspænding.` },
    { h: 'Kontrol med bogens kortform', f: 'm3_TMAX',
      hv: r`Fordi $\sigma_x/2$ og $\tau_{xy}$ har samme faktor $16/(\pi d^3)$ (da $J=2I$), kan radius skrives som $\frac{16}{\pi d^3}\sqrt{M^2+T^2}$.`,
      s: r`$$T_e=\sqrt{350^2+250^2}=«Te|N·m:4»\ \mathrm{N\cdot m},\qquad \tau_{max}=\frac{16\cdot«Te|N·mm:6»}{\pi\cdot35^3}=«tkon|MPa:4»\ \text{MPa}$$`,
      n: 'Samme tal som Mohr-radius. Pythagoras i Mohrs cirkel er blevet til Pythagoras i momenterne.' }] },

/* 5 */ { lvl: 2, titel: 'Moment fra tandhjul og effekt, derefter T_e',
  tekst: [r`Et tandhjul sidder på en aksel i to lejer A og B (se figur). Akslen er $L=400\ \text{mm}$ lang. Tandhjulet påvirker akslen med den samlede tværkraft $F=4\ \text{kN}$ i afstand $a=150\ \text{mm}$ fra leje A (og $b=250\ \text{mm}$ fra B). Akslen overfører effekten $P=20\ \text{kW}$ ved $N=1200\ \text{omdr/min}$.`, r`Find det største bøjningsmoment $M$ (under tandhjulet), vridningsmomentet $T$ og det ækvivalente vridningsmoment $T_e$.`],
  fig: function () { return figLast('m3o5'); },
  calc: function () { var F = 4000, a = 0.15, b = 0.25, L = 0.4, P = 20000, N = 1200, w = 2 * PI * N / 60, RB = F * a / L, M = RB * b, T = P / w;
    return { w: w, RB: RB, RA: F - RB, M: M, T: T, Te: Tq(M, T) }; },
  svar: [{ k: 'M', lbl: r`$M$`, u: 'N·m' }, { k: 'T', lbl: r`$T$`, u: 'N·m' }, { k: 'Te', lbl: r`$T_e$`, u: 'N·m' }],
  hint: 'Tænk på en vippe med en person: jo tættere personen sidder på den ene ende, jo mere af vægten bærer den ende. Bøjningsmomentet er størst lige under kraften.',
  los: [
    { h: 'Lejekræfter ud fra momentligevægt',
      hv: r`Akslen står stille, så summen af momenter om leje A må være nul. Kraften $F$ virker $a$ fra A, og leje B (kraft $R_B$) virker $L$ fra A. Vi skriver momenterne om A og isolerer $R_B$.`,
      s: r`$$R_B\cdot L=F\cdot a\ \Rightarrow\ R_B=\frac{F\,a}{L}=\frac{4000\cdot0{,}15}{0{,}40}=«RB|N:4»\ \text{N}$$ $$R_A=F-R_B=4000-«RB|N:4»=«RA|N:4»\ \text{N}$$`,
      r: 'Isolér R_B: del begge sider med L = 0,40 m. Lodret ligevægt giver R_A = F − R_B.' },
    { h: 'Største bøjningsmoment',
      hv: 'Bøjningsmomentet vokser lineært fra et leje og topper under kraften. Fra B ser vi på stykket b: momentet i snittet under tandhjulet er lejekraften gange afstanden.',
      s: r`$$M=R_B\cdot b=«RB|N:4»\cdot0{,}25=«M|N·m:4»\ \mathrm{N\cdot m}$$`,
      n: r`Kontrol fra A-siden: $R_A\cdot a=«RA|N:4»\cdot0{,}15=«M|N·m:4»\ \mathrm{N\cdot m}$. Samme tal.` },
    { h: 'Vridningsmoment fra effekten', f: 'm3_PTW',
      hv: r`Effekt er moment gange vinkelhastighed. Vi kender effekten og omdrejningstallet, så momentet er effekten divideret med vinkelhastigheden. N skal omregnes fra omdr/min til rad/s: én omdrejning er $2\pi$ rad, og én minut er 60 s.`,
      s: r`$$\omega=\frac{2\pi\cdot1200}{60}=«w|rad/s:4»\ \text{rad/s}$$ $$T=\frac{P}{\omega}=\frac{20\,000}{«w|rad/s:4»}=«T|N·m:4»\ \mathrm{N\cdot m}$$`,
      r: 'Effekt i W (20 kW = 20 000 W) og ω i rad/s giver T i N·m.' },
    { h: r`Ækvivalent vridningsmoment`, f: 'm3_TE',
      hv: r`Nu kender vi både $M$ og $T$ i det kritiske snit, så vi kan pakke dem sammen til ét moment.`,
      s: r`$$T_e=\sqrt{M^2+T^2}=\sqrt{«M|N·m:4»^2+«T|N·m:4»^2}=«Te|N·m:4»\ \mathrm{N\cdot m}$$`,
      n: 'Tjek: T_e er lidt større end det største af M og T.' }] },

/* 6 */ { lvl: 2, titel: 'Mindste diameter med Tresca, og valg af standardmål',
  tekst: [r`En massiv stålaksel bærer et konstant bøjningsmoment $M=500\ \mathrm{N\cdot m}$ og et vridningsmoment $T=350\ \mathrm{N\cdot m}$. Den tilladelige forskydningsspænding er $\tau_{till}=60\ \text{MPa}$. Brug kriteriet for maksimal forskydningsspænding (Tresca).`, r`Find $T_e$, den mindste diameter $d$ og den næste hele millimeter $d_v$, som du vælger.`],
  fig: function () { return figAksel('m3o6'); },
  calc: function () { var M = 500, T = 350, tt = 60e6, Te = Tq(M, T), d3 = 16 * Te / (PI * tt), d = Math.cbrt(d3), dv = Math.ceil(d * 1000 - 1e-9) / 1000;
    return { Te: Te, d3: d3, d: d, dv: dv, tv: 16 * Te / (PI * Math.pow(dv, 3)) }; },
  svar: [{ k: 'Te', lbl: r`$T_e$`, u: 'N·m' }, { k: 'd', lbl: r`$d_{min}$`, u: 'mm' }, { k: 'dv', lbl: r`$d_v$`, u: 'mm' }],
  hint: 'Samme tankegang som i opgave 3, men nu skal bøjningen med: først pakkes M og T sammen til ét vridningsmoment, så dimensioneres som ved ren vridning.',
  los: [
    { h: r`Pak $M$ og $T$ sammen`, f: 'm3_TE',
      hv: r`Bøjning og vridning virker i samme punkt. Tresca siger, at flydning styres af den største forskydningsspænding, og den er $\tau_{max}=\frac{16}{\pi d^3}\sqrt{M^2+T^2}$ (11.9). Alt efter kvadratroden kalder vi $T_e$.`,
      s: r`$$T_e=\sqrt{500^2+350^2}=\sqrt{250\,000+122\,500}=«Te|N·m:4»\ \mathrm{N\cdot m}=«Te|N·mm:6»\ \mathrm{N\cdot mm}$$`,
      r: 'Omregn N·m til N·mm ved at gange med 1000, så MPa og mm passer sammen.' },
    { h: 'Kravet til forskydningsspændingen', f: ['m3_TMAX', 'm3_TE'],
      hv: r`Spændingen $\tau_{max}$ må højst være $\tau_{till}$. Mindste diameter findes ved lighedstegn: $\frac{16\,T_e}{\pi d^3}=\tau_{till}$.`,
      s: r`$$d^3=\frac{16\,T_e}{\pi\,\tau_{till}}=\frac{16\cdot«Te|N·mm:6»}{\pi\cdot60}=«d3|mm³:5»\ \text{mm}^3$$` },
    { h: r`Tag tredjeroden`,
      s: r`$$d_{min}=\sqrt[3]{«d3|mm³:5»}=«d|mm:4»\ \text{mm}$$`,
      r: 'Tredjerod fjerner potensen 3 fra d.' },
    { h: 'Vælg et standardmål',
      hv: r`Den beregnede diameter er et minimum. Runder vi ned, overskrides $\tau_{till}$, så vi runder op til næste hele millimeter.`,
      s: r`$$d_v=«dv|mm:3»\ \text{mm}$$ Kontrol: $$\tau_{max}=\frac{16\cdot«Te|N·mm:6»}{\pi\cdot«dv|mm:3»^3}=«tv|MPa:4»\ \text{MPa}\le60\ \text{MPa}$$`,
      n: 'Tjek: spændingen ved det valgte mål er lidt under den tilladte.' }] },

/* 7 */ { lvl: 2, titel: 'Sikkerhedsfaktor for en given aksel (Tresca og von Mises)',
  tekst: [r`En massiv aksel af stål med flydespændingen $S_y=350\ \text{MPa}$ har diameteren $d=45\ \text{mm}$. Den bærer $M=900\ \mathrm{N\cdot m}$ og $T=700\ \mathrm{N\cdot m}$.`, r`Find sikkerhedsfaktoren $n_s$ efter Tresca og efter von Mises.`],
  calc: function () { var d = 0.045, Sy = 350e6, M = 900, T = 700, A = Tq(M, T), B = Math.sqrt(M * M + 0.75 * T * T);
    return { A: A, B: B, nt: PI * d * d * d * Sy / (32 * A), nv: PI * d * d * d * Sy / (32 * B) }; },
  svar: [{ k: 'nt', lbl: r`$n_s$ (Tresca)`, u: '' }, { k: 'nv', lbl: r`$n_s$ (von Mises)`, u: '' }],
  hint: 'Sikkerhedsfaktoren er forholdet mellem det, akslen kan tåle (flydning), og det, den udsættes for. Er den 1, er du lige ved grænsen.',
  los: [
    { h: 'Tresca: lastleddet', f: 'm3_NTR',
      hv: r`Formel (11.17) er (11.15) isoleret for $n_s$: styrken $S_y$ divideres med spændingsniveauet $\frac{32}{\pi d^3}\sqrt{M^2+T^2}$. Først regner vi kvadratroden.`,
      s: r`$$\sqrt{M^2+T^2}=\sqrt{900^2+700^2}=«A|N·m:5»\ \mathrm{N\cdot m}=«A|N·mm:7»\ \mathrm{N\cdot mm}$$`,
      r: 'N·m til N·mm: gang med 1000.' },
    { h: r`Sæt ind i (11.17)`,
      s: r`$$n_s=\frac{\pi d^3S_y}{32\sqrt{M^2+T^2}}=\frac{\pi\cdot45^3\cdot350}{32\cdot«A|N·mm:7»}=«nt:4»$$`,
      r: r`$45^3=91\,125$. Enheder: $\text{mm}^3\cdot\text{N/mm}^2$ giver N·mm, som går op med nævnerens N·mm, så $n_s$ er et rent tal.`,
      n: 'Tjek: n_s > 1, så akslen holder med en vis margen mod flydning.' },
    { h: 'von Mises: lastleddet', f: 'm3_NVM',
      hv: r`Von Mises regner med $\sqrt{M^2+\tfrac34T^2}$ i stedet, fordi den kombinerer spændingerne som $\sqrt{\sigma^2+3\tau^2}$. Formlen er (11.13).`,
      s: r`$$\sqrt{M^2+\tfrac34T^2}=\sqrt{900^2+0{,}75\cdot700^2}=«B|N·m:5»\ \mathrm{N\cdot m}=«B|N·mm:7»\ \mathrm{N\cdot mm}$$ $$n_s=\frac{\pi\cdot45^3\cdot350}{32\cdot«B|N·mm:7»}=«nv:4»$$`,
      n: 'Tjek: von Mises giver en lidt større sikkerhedsfaktor, fordi den er mindre konservativ end Tresca.' }] },

/* 8 */ { lvl: 3, titel: 'Diameter ud fra sikkerhedsfaktor: Tresca og von Mises',
  tekst: [r`Et gearaksel af stål har $S_y=420\ \text{MPa}$ og skal have sikkerhedsfaktoren $n_s=2{,}0$ mod flydning. I det kritiske snit er $M=1200\ \mathrm{N\cdot m}$ og $T=900\ \mathrm{N\cdot m}$.`, r`Find (a) $\tau_{till}$ efter Tresca, (b) mindste diameter efter Tresca og (c) mindste diameter efter von Mises.`],
  fig: function () { return figAksel('m3o8'); },
  calc: function () { var Sy = 420e6, ns = 2, M = 1200, T = 900, A = Tq(M, T), B = Math.sqrt(M * M + 0.75 * T * T);
    return { tt: Sy / (2 * ns), A: A, B: B, dt: Math.cbrt(32 * ns * A / (PI * Sy)), dv: Math.cbrt(32 * ns * B / (PI * Sy)), tkon: 16 * A / (PI * Math.pow(Math.cbrt(32 * ns * A / (PI * Sy)), 3)) }; },
  svar: [{ k: 'tt', lbl: r`$\tau_{till}$`, u: 'MPa' }, { k: 'dt', lbl: r`$d$ (Tresca)`, u: 'mm' }, { k: 'dv', lbl: r`$d$ (von Mises)`, u: 'mm' }],
  hint: 'Når sikkerhedsfaktoren er givet i stedet for en tilladelig spænding, bruger du bogens ns-formel direkte: flydespændingen divideret med n_s er det, du må udnytte.',
  los: [
    { h: r`Tilladelig forskydningsspænding ud fra $S_y$ og $n_s$`, f: 'm3_TILL',
      hv: r`Tresca siger, at flydning sker i forskydning ved $S_y/2$ (halvdelen af trækflydningen). Med sikkerhedsfaktoren $n_s$ må vi højst udnytte $S_y/(2n_s)$. Det er (11.14)–(11.15) omskrevet.`,
      s: r`$$\tau_{till}=\frac{S_y}{2\,n_s}=\frac{420}{2\cdot2{,}0}=«tt|MPa:4»\ \text{MPa}$$` },
    { h: 'Mindste diameter efter Tresca', f: 'm3_DTR',
      hv: r`Bogens (11.16) er $d=\sqrt[3]{16T_e/(\pi\tau_{till})}$ med $\tau_{till}=S_y/(2n_s)$ indsat. Først $\sqrt{M^2+T^2}$.`,
      s: r`$$\sqrt{M^2+T^2}=\sqrt{1200^2+900^2}=«A|N·m:5»\ \mathrm{N\cdot m}=«A|N·mm:7»\ \mathrm{N\cdot mm}$$ $$d=\left(\frac{32\cdot2{,}0}{\pi\cdot420}\cdot«A|N·mm:7»\right)^{1/3}=«dt|mm:4»\ \text{mm}$$`,
      r: ['Regn først brøken og gang med N·mm-tallet; tag derefter tredjeroden af resultatet.', 'Enheder: N·mm divideret med N/mm² giver mm³, og tredjeroden af mm³ er mm.'],
      n: 'Kontrol: med τ_max = 16·T_e/(π d³) = «tkon|MPa:4» MPa, som netop er τ_till.' },
    { h: 'Mindste diameter efter von Mises', f: 'm3_DVM',
      hv: r`Von Mises bruger $\sqrt{M^2+\tfrac34T^2}$ (11.12). Samme idé, andet lastled.`,
      s: r`$$\sqrt{M^2+\tfrac34T^2}=\sqrt{1200^2+0{,}75\cdot900^2}=«B|N·m:5»\ \mathrm{N\cdot m}=«B|N·mm:7»\ \mathrm{N\cdot mm}$$ $$d=\left(\frac{32\cdot2{,}0}{\pi\cdot420}\cdot«B|N·mm:7»\right)^{1/3}=«dv|mm:4»\ \text{mm}$$`,
      n: 'Tjek: von Mises giver en lidt mindre diameter end Tresca. Tresca er den mest konservative af de to.' }] },

/* 9 */ { lvl: 3, titel: 'Omvendt opgave: største moment og effekt for en given aksel',
  tekst: [r`En stålaksel har den faste diameter $d=50\ \text{mm}$ og tilladelig forskydningsspænding $\tau_{till}=70\ \text{MPa}$ (Tresca). Bøjningsmomentet er konstant $M=1000\ \mathrm{N\cdot m}$.`, r`Find det største ækvivalente vridningsmoment $T_{e,max}$, det største vridningsmoment $T_{max}$, akslen må overføre, og den tilsvarende effekt $P_{max}$ ved $N=500\ \text{omdr/min}$.`],
  fig: function () { return figAksel('m3o9'); },
  calc: function () { var d = 0.05, tt = 70e6, M = 1000, N = 500, Temax = PI * d * d * d * tt / 16, Tmax = Math.sqrt(Temax * Temax - M * M), w = 2 * PI * N / 60;
    return { Temax: Temax, Tmax: Tmax, w: w, P: Tmax * w }; },
  svar: [{ k: 'Temax', lbl: r`$T_{e,max}$`, u: 'N·m' }, { k: 'Tmax', lbl: r`$T_{max}$`, u: 'N·m' }, { k: 'P', lbl: r`$P_{max}$`, u: 'kW' }],
  hint: 'Vend den normale opgave om: akslen er fastlagt, og spændingen skal netop ramme grænsen. Så er det T_e, der ligger fast, og du bruger Pythagoras baglæns for at finde T.',
  los: [
    { h: r`Største $T_e$ ud fra grænsen`, f: 'm3_TE',
      hv: r`Er akslen fuldt udnyttet, er $\tau_{max}=\frac{16\,T_e}{\pi d^3}=\tau_{till}$. Nu er $d$ kendt og $T_e$ ubekendt, så vi isolerer $T_e$ i stedet for $d$.`,
      s: r`$$T_{e,max}=\frac{\pi d^3\tau_{till}}{16}=\frac{\pi\cdot50^3\cdot70}{16}=«Temax|N·mm:6»\ \mathrm{N\cdot mm}=«Temax|N·m:5»\ \mathrm{N\cdot m}$$`,
      r: r`Isolér $T_e$: gang begge sider med $\pi d^3/16$ (modsat af at isolere $d$). $50^3=125\,000$.` },
    { h: r`Pythagoras baglæns: find $T_{max}$`,
      hv: r`Fra $T_e=\sqrt{M^2+T^2}$ følger, at $T_e^2=M^2+T^2$. Vi kender $T_e$ (grænsen) og $M$, og vi isolerer $T$. Kvadrerer vi først, forsvinder kvadratroden.`,
      s: r`$$T_{max}=\sqrt{T_{e,max}^2-M^2}=\sqrt{«Temax|N·m:5»^2-1000^2}=«Tmax|N·m:5»\ \mathrm{N\cdot m}$$`,
      r: 'Kvadrér begge sider, træk M² fra, tag kvadratroden. Det er den retvinklede trekant, hvor T_e er hypotenusen og M det ene katete.',
      n: r`Tjek: $T_{max}<T_{e,max}$, fordi hypotenusen altid er den længste side. Uden bøjning kunne akslen overføre hele $T_{e,max}$.` },
    { h: 'Effekten', f: 'm3_PTW',
      hv: r`Effekt er moment gange vinkelhastighed. Vinkelhastigheden findes ud fra omdrejningstallet.`,
      s: r`$$\omega=\frac{2\pi\cdot500}{60}=«w|rad/s:4»\ \text{rad/s}$$ $$P_{max}=T_{max}\,\omega=«Tmax|N·m:5»\cdot«w|rad/s:4»=«P|kW:4»\ \text{kW}$$`,
      r: 'N·m gange rad/s giver W; del med 1000 for kW.' }] },

/* 10 */ { lvl: 3, eks: true, titel: 'Eksamen: dimensionering af transmissionsaksel',
  tekst: [r`En transmissionsaksel overfører et torsionsmoment $T=350\ \mathrm{N\cdot m}$ og er samtidig udsat for et konstant bøjningsmoment $M=550\ \mathrm{N\cdot m}$. Den tilladelige forskydningsspænding er $\tau_{till}=45\ \text{MPa}$.`, r`Bestem den nødvendige mindste diameter $d$ for en massiv aksel ved anvendelse af det ækvivalente torsionsmoment $T_e$ og kriteriet for maksimal forskydningsspænding. Vælg derefter næste hele mm $d_v$. Kontrollér med spændingerne $\sigma_x$ og $\tau_{xy}$ ved $d_{min}$, og find $\tau_{max}$ med Mohr. Find til sidst det ækvivalente bøjningsmoment $M_e$ og $\sigma_1$ ved $d_{min}$.`],
  fig: function () { return figAksel('m3o10'); },
  calc: function () { var M = 550, T = 350, tt = 45e6, Te = Tq(M, T), d3 = 16 * Te / (PI * tt), d = Math.cbrt(d3), dv = Math.ceil(d * 1000 - 1e-9) / 1000, sx = 32 * M / (PI * d3), txy = 16 * T / (PI * d3), Me = 0.5 * (M + Te);
    return { Te: Te, d3: d3, d: d, dv: dv, sx: sx, txy: txy, tmax: Math.sqrt(sx * sx / 4 + txy * txy), Me: Me, s1: 32 * Me / (PI * d3) }; },
  svar: [{ k: 'Te', lbl: r`$T_e$`, u: 'N·m' }, { k: 'd', lbl: r`$d_{min}$`, u: 'mm' }, { k: 'dv', lbl: r`$d_v$`, u: 'mm' }, { k: 'sx', lbl: r`$\sigma_x$ ved $d_{min}$`, u: 'MPa' }, { k: 'txy', lbl: r`$\tau_{xy}$ ved $d_{min}$`, u: 'MPa' }, { k: 'tmax', lbl: r`$\tau_{max}$ (Mohr)`, u: 'MPa' }, { k: 'Me', lbl: r`$M_e$`, u: 'N·m' }, { k: 's1', lbl: r`$\sigma_1$ ved $d_{min}$`, u: 'MPa' }],
  hint: 'Pythagoras først (M og T som kateter, T_e som hypotenuse), så tredjerod. Husk N·m til N·mm, og at 37–42 mm er den realistiske størrelsesorden for en aksel som denne.',
  los: [
    { h: 'Hvad bliver vi bedt om, og hvor sidder det kritiske punkt?',
      hv: r`Bøjningsspændingen er størst i yderfiberen i bøjningsplanet, og vridningsspændingen er størst på hele overfladen. Dér mødes de i samme punkt med $\sigma_x$ (bøjning), $\tau_{xy}$ (vridning) og $\sigma_y=0$. Vi dimensionerer derfor efter kombinationen, ikke for hver for sig.` },
    { h: r`Ækvivalent vridningsmoment $T_e$`, f: 'm3_TE',
      hv: r`Mohrs cirkel har radius $R=\sqrt{(\sigma_x/2)^2+\tau_{xy}^2}$. Fordi $\sigma_x/2$ og $\tau_{xy}$ har samme forfaktor $16/(\pi d^3)$ (da $J=2I$), kan den sættes uden for roden, og $\sqrt{M^2+T^2}$ er et moment: det vridningsmoment, der alene ville give samme $\tau_{max}$.`,
      s: r`$$T_e=\sqrt{M^2+T^2}=\sqrt{550^2+350^2}=\sqrt{302\,500+122\,500}=«Te|N·m:4»\ \mathrm{N\cdot m}=«Te|N·mm:6»\ \mathrm{N\cdot mm}$$`,
      r: 'Hypotenusen i trekanten med M og T som kateter. N·m til N·mm: gang med 1000.' },
    { h: r`Mindste diameter efter Tresca`, f: ['m3_TMAX', 'm3_TE'],
      hv: r`Tresca siger, at duktilt materiale flyder, når $\tau_{max}$ når grænsen. Mindste diameter findes ved $\tau_{max}=\tau_{till}$, altså $\frac{16\,T_e}{\pi d^3}=\tau_{till}$. $M_e$ bruges ikke her; den hører til normalspændingshypotesen for sprødt materiale.`,
      s: r`$$d^3=\frac{16\,T_e}{\pi\,\tau_{till}}=\frac{16\cdot«Te|N·mm:6»}{\pi\cdot45}=«d3|mm³:5»\ \text{mm}^3$$ $$d_{min}=\sqrt[3]{«d3|mm³:5»}=«d|mm:4»\ \text{mm}$$`,
      r: ['Isolér $d^3$ ved at gange med $d^3$ og dividere med $\\tau_{till}$.', 'Tredjerod på begge sider. N·mm / (N/mm²) = mm³, så svaret er i mm.'],
      n: 'Tjek: glemmer du ×1000, får du en tandstiker på ca. 4 mm.' },
    { h: 'Standardmål',
      hv: r`Den beregnede diameter er et minimum. Runder vi ned, bliver $\tau_{max}$ større end $\tau_{till}$, så vi runder op.`,
      s: r`$$d_v=«dv|mm:3»\ \text{mm}$$` },
    { h: r`Kontrol: spændingerne ved $d_{min}$`, f: ['m3_SIG4', 'm3_TAU5'],
      hv: r`Vi regner spændingerne i yderfiberen ud, så vi kan se, at Mohr giver præcis den tilladte værdi.`,
      s: r`$$\sigma_x=\frac{32\,M}{\pi d^3}=\frac{32\cdot550\,000}{\pi\cdot«d3|mm³:5»}=«sx|MPa:4»\ \text{MPa}$$ $$\tau_{xy}=\frac{16\,T}{\pi d^3}=\frac{16\cdot350\,000}{\pi\cdot«d3|mm³:5»}=«txy|MPa:4»\ \text{MPa}$$` },
    { h: 'Kontrol med Mohr', f: 'm3_HOV',
      hv: r`Radius i Mohrs cirkel er den største forskydningsspænding. Den skal være præcis $\tau_{till}$ ved $d_{min}$.`,
      s: r`$$\tau_{max}=\sqrt{\left(\frac{\sigma_x}{2}\right)^2+\tau_{xy}^2}=\sqrt{\left(\frac{«sx|MPa:4»}{2}\right)^2+«txy|MPa:4»^2}=«tmax|MPa:4»\ \text{MPa}=\tau_{till}\ \checkmark$$` },
    { h: r`Ækvivalent bøjningsmoment $M_e$ og $\sigma_1$`, f: ['m3_ME', 'm3_HOV7'],
      hv: r`Samme trick for den største hovedspænding: $\sigma_1=\frac{\sigma_x}{2}+R=\frac{16}{\pi d^3}\left(M+\sqrt{M^2+T^2}\right)=\frac{32}{\pi d^3}M_e$. $M_e$ er det rene bøjningsmoment, der giver samme $\sigma_1$. Det bruges for sprøde materialer (Rankine).`,
      s: r`$$M_e=\tfrac12\left(M+T_e\right)=\tfrac12\left(550+«Te|N·m:4»\right)=«Me|N·m:4»\ \mathrm{N\cdot m}$$ $$\sigma_1=\frac{32\,M_e}{\pi d^3}=\frac{32\cdot«Me|N·mm:6»}{\pi\cdot«d3|mm³:5»}=«s1|MPa:4»\ \text{MPa}$$`,
      n: 'Tjek: M_e er større end M, og σ1 er større end σx, fordi vridningen øger den største trækspænding. Statisk beregning er et første skøn: for en roterende aksel skal udmattelse (Goodman) og kærvfaktorer ind.' }] }
  ]
};
})();
