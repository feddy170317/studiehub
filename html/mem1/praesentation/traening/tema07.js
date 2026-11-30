/* tema07.js · MEM1 tema 7: Heliske trykfjedre. 10 opgaver (3 let, 4 mellem, 3 svær), nr. 10 er eksamens-tvilling. */
(function () {
'use strict';
var r = String.raw, PI = Math.PI;

/* ---------- formler brugt i løsningerne: [tex, navn, bogreference] (Hamrock, Fundamentals of Machine Elements) ---------- */
Object.assign(FORM, {
  m7_C:    [r`C=\dfrac{D}{d}`, 'Fjederindeks: middeldiameter over tråddiameter', '(17.7) s. 495'],
  m7_T:    [r`T=F\cdot\dfrac{D}{2}`, 'Vridningsmomentet i tråden (kraft gange arm D/2)', '(17.4) s. 495'],
  m7_TT:   [r`\tau_{t,max}=\dfrac{Tc}{J}=\dfrac{8FD}{\pi d^3}`, 'Vridningsspænding i tråden', '(17.4) s. 495'],
  m7_TD:   [r`\tau_{d,max}=\dfrac{F}{A}=\dfrac{4F}{\pi d^2}`, 'Direkte forskydningsspænding fra tværkraften', '(17.5) s. 495'],
  m7_KD:   [r`K_d=\dfrac{C+0{,}5}{C},\qquad \tau_{max}=\dfrac{8DK_dF}{\pi d^3}`, 'Faktor for direkte forskydning alene', '(17.8)–(17.9) s. 495'],
  m7_TAUW: [r`\tau_{max}=\dfrac{8DK_wF}{\pi d^3}`, 'Maksimal forskydningsspænding med Wahl-faktor', '(17.10) s. 495'],
  m7_KW:   [r`K_w=\dfrac{4C-1}{4C-4}+\dfrac{0{,}615}{C}`, 'Wahl-faktoren (direkte forskydning og krumning)', '(17.11) s. 496'],
  m7_DEL:  [r`\delta=\dfrac{8FD^3N_a}{Gd^4}`, 'Udbøjning af en helisk trykfjeder', '(17.15) s. 496'],
  m7_K:    [r`k=\dfrac{F}{\delta}=\dfrac{Gd^4}{8D^3N_a}`, 'Fjederkonstanten', '(17.15) s. 496'],
  m7_K18:  [r`k=\dfrac{Gd}{8C^3N_a\left(1+\dfrac{0{,}5}{C^2}\right)}`, 'Fjederkonstant med tværkraftsleddet taget med', '(17.18) s. 496'],
  m7_SSY:  [r`S_{sy}\approx0{,}45\,S_{ut}`, 'Forskydningsflydespænding for fjederstål (tommelfingerregel)', 'MEM1 spm. 7 (eksamensdeck)'],
  m7_NS:   [r`n_s=\dfrac{S_{sy}}{\tau_{max}}`, 'Sikkerhedsfaktor for statisk last', '(17.26) s. 500 med $\tau_a=0$'],
  m7_NT:   [r`N_t=N_a+2,\qquad l_s=N_t\,d`, 'Alle vindinger og blokhøjde (alle vindinger rører)', 'MEM1 spm. 7 (eksamensdeck)'],
  m7_PAR:  [r`k_{par}=k_1+k_2,\qquad F_i=k_i\,\delta`, 'Fjedre i parallel: samme udbøjning, kraften fordeles efter stivhed', 'kap. 17, afsnit 17.1']
});

/* ---------- figurer ---------- */
/* Fjeder set fra siden. p = unikt id-præfiks. o: { F, D, d, inder, hoejde } */
function fjeder(p, o) {
  o = o || {};
  var cx = 170, top = 58, bot = 196, w = 100, n = 6, pit = (bot - top) / n, i, y0, s = '';
  s += '<svg viewBox="0 0 560 260" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">';
  s += '<defs><marker id="' + p + 'pil" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#d63a3a"/></marker>';
  s += '<marker id="' + p + 'mal" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#5a6b7d"/></marker></defs>';
  s += '<rect x="0" y="0" width="560" height="260" fill="#ffffff"/>';
  s += '<line x1="' + (cx - w / 2 - 22) + '" y1="' + (bot + 6) + '" x2="' + (cx + w / 2 + 22) + '" y2="' + (bot + 6) + '" stroke="#14202d" stroke-width="3"/>';
  for (i = 0; i < 7; i++) s += '<line x1="' + (cx - w / 2 - 18 + i * 17) + '" y1="' + (bot + 6) + '" x2="' + (cx - w / 2 - 28 + i * 17) + '" y2="' + (bot + 16) + '" stroke="#5a6b7d" stroke-width="1.5"/>';
  for (i = 0; i < n; i++) {
    y0 = bot - i * pit;
    s += '<line x1="' + (cx + w / 2) + '" y1="' + (y0 - pit / 2) + '" x2="' + (cx - w / 2) + '" y2="' + (y0 - pit) + '" stroke="#8fa3b5" stroke-width="4" stroke-linecap="round"/>';
  }
  for (i = 0; i < n; i++) {
    y0 = bot - i * pit;
    s += '<line x1="' + (cx - w / 2) + '" y1="' + y0 + '" x2="' + (cx + w / 2) + '" y2="' + (y0 - pit / 2) + '" stroke="#14202d" stroke-width="4" stroke-linecap="round"/>';
  }
  s += '<line x1="' + (cx - w / 2 - 18) + '" y1="' + (top - 2) + '" x2="' + (cx + w / 2 + 18) + '" y2="' + (top - 2) + '" stroke="#14202d" stroke-width="3"/>';
  s += '<line x1="' + cx + '" y1="22" x2="' + cx + '" y2="' + (top - 6) + '" stroke="#d63a3a" stroke-width="3" marker-end="url(#' + p + 'pil)"/>';
  s += '<text x="' + (cx + 10) + '" y="34" font-size="16" font-style="italic" fill="#d63a3a">F</text>';
  if (o.D !== false) {
    s += '<line x1="' + (cx - w / 2) + '" y1="' + (bot + 36) + '" x2="' + (cx + w / 2) + '" y2="' + (bot + 36) + '" stroke="#5a6b7d" stroke-width="1.2" marker-start="url(#' + p + 'mal)" marker-end="url(#' + p + 'mal)"/>';
    s += '<line x1="' + (cx - w / 2) + '" y1="' + (bot - 4) + '" x2="' + (cx - w / 2) + '" y2="' + (bot + 40) + '" stroke="#5a6b7d" stroke-width="0.8" stroke-dasharray="3 3"/>';
    s += '<line x1="' + (cx + w / 2) + '" y1="' + (bot - 4) + '" x2="' + (cx + w / 2) + '" y2="' + (bot + 40) + '" stroke="#5a6b7d" stroke-width="0.8" stroke-dasharray="3 3"/>';
    s += '<text x="' + (cx - 28) + '" y="' + (bot + 54) + '" font-size="15" fill="#14202d">D (middel)</text>';
  }
  if (o.hoejde) s += '<text x="' + (cx + w / 2 + 26) + '" y="' + ((top + bot) / 2) + '" font-size="14" fill="#5a6b7d">N</text><text x="' + (cx + w / 2 + 38) + '" y="' + ((top + bot) / 2 + 5) + '" font-size="10" fill="#5a6b7d">a</text><text x="' + (cx + w / 2 + 48) + '" y="' + ((top + bot) / 2) + '" font-size="14" fill="#5a6b7d">aktive vindinger</text>';
  /* trådens tværsnit */
  s += '<text x="330" y="40" font-size="14" fill="#5a6b7d">Snit gennem tråden</text>';
  s += '<circle cx="430" cy="130" r="40" fill="#eef6fc" stroke="#14202d" stroke-width="2"/>';
  s += '<line x1="430" y1="76" x2="430" y2="184" stroke="#5a6b7d" stroke-width="0.8" stroke-dasharray="3 3"/>';
  s += '<line x1="390" y1="130" x2="470" y2="130" stroke="#5a6b7d" stroke-width="1.2" marker-start="url(#' + p + 'mal)" marker-end="url(#' + p + 'mal)"/>';
  s += '<text x="420" y="124" font-size="15" font-style="italic" fill="#14202d">d</text>';
  if (o.inder !== false) {
    s += '<text x="330" y="205" font-size="14" fill="#d63a3a">størst spænding på</text><text x="330" y="224" font-size="14" fill="#d63a3a">indersiden af vindingen</text>';
    s += '<line x1="368" y1="196" x2="396" y2="150" stroke="#d63a3a" stroke-width="1.5" marker-end="url(#' + p + 'pil)"/>';
  }
  s += '</svg>';
  return s;
}

/* Snit gennem tråden: kraft F i aksen, snit D/2 ude, giver moment F·D/2. */
var FIG_SNIT = (function () {
  var p = 'm7o2';
  return '<svg viewBox="0 0 560 260" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">' +
  '<defs><marker id="' + p + 'pil" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#d63a3a"/></marker>' +
  '<marker id="' + p + 'mal" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#5a6b7d"/></marker>' +
  '<marker id="' + p + 'bla" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#0a7fc2"/></marker></defs>' +
  '<rect width="560" height="260" fill="#ffffff"/>' +
  '<line x1="120" y1="20" x2="120" y2="240" stroke="#5a6b7d" stroke-width="1.2" stroke-dasharray="8 4 2 4"/>' +
  '<text x="128" y="36" font-size="14" fill="#5a6b7d">fjederens akse</text>' +
  '<line x1="120" y1="200" x2="120" y2="136" stroke="#d63a3a" stroke-width="3" marker-end="url(#' + p + 'pil)"/>' +
  '<text x="130" y="190" font-size="16" font-style="italic" fill="#d63a3a">F</text>' +
  '<circle cx="330" cy="130" r="26" fill="#eef6fc" stroke="#14202d" stroke-width="2"/>' +
  '<text x="318" y="135" font-size="14" fill="#14202d">tråd</text>' +
  '<line x1="120" y1="236" x2="330" y2="236" stroke="#5a6b7d" stroke-width="1.2" marker-start="url(#' + p + 'mal)" marker-end="url(#' + p + 'mal)"/>' +
  '<text x="200" y="228" font-size="15" font-style="italic" fill="#14202d">D/2</text>' +
  '<line x1="330" y1="156" x2="330" y2="240" stroke="#5a6b7d" stroke-width="0.8" stroke-dasharray="3 3"/>' +
  '<line x1="330" y1="104" x2="330" y2="70" stroke="#d63a3a" stroke-width="3" marker-end="url(#' + p + 'pil)"/>' +
  '<text x="342" y="84" font-size="15" font-style="italic" fill="#d63a3a">V = F</text>' +
  '<path d="M 372 112 A 46 46 0 1 1 372 150" fill="none" stroke="#0a7fc2" stroke-width="3" marker-end="url(#' + p + 'bla)"/>' +
  '<text x="420" y="70" font-size="14" font-style="italic" fill="#0a7fc2">T = F·D/2</text>' +
  '<text x="372" y="210" font-size="14" fill="#5a6b7d">momentet drejer om</text><text x="372" y="228" font-size="14" fill="#5a6b7d">trådens længderetning</text>' +
  '</svg>';
})();

var FIG_F1 = fjeder('m7o1', { inder: false });
var FIG_F2 = fjeder('m7o5');
var FIG_F3 = fjeder('m7o6', { inder: false });
var FIG_F4 = fjeder('m7o7', { inder: false, hoejde: true });
var FIG_F5 = fjeder('m7o8');
var FIG_F6 = fjeder('m7o10', { hoejde: true });

/* to koncentriske fjedre i parallel */
var FIG_PAR = (function () {
  var p = 'm7o9', s, i, n, pit, y0, w, cx = 190, top = 62, bot = 214;
  s = '<svg viewBox="0 0 560 260" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">' +
  '<defs><marker id="' + p + 'pil" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#d63a3a"/></marker>' +
  '<marker id="' + p + 'mal" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#5a6b7d"/></marker></defs>' +
  '<rect width="560" height="260" fill="#ffffff"/>' +
  '<line x1="' + (cx - 90) + '" y1="' + (bot + 6) + '" x2="' + (cx + 90) + '" y2="' + (bot + 6) + '" stroke="#14202d" stroke-width="3"/>' +
  '<line x1="' + (cx - 90) + '" y1="' + (top - 2) + '" x2="' + (cx + 90) + '" y2="' + (top - 2) + '" stroke="#14202d" stroke-width="3"/>' +
  '<line x1="' + cx + '" y1="20" x2="' + cx + '" y2="' + (top - 8) + '" stroke="#d63a3a" stroke-width="3" marker-end="url(#' + p + 'pil)"/>' +
  '<text x="' + (cx + 10) + '" y="34" font-size="16" font-style="italic" fill="#d63a3a">F (i alt)</text>';
  [[100, 6, '#14202d', '#8fa3b5', 4], [62, 7, '#0a7fc2', '#9ec9e6', 3]].forEach(function (c) {
    w = c[0]; n = c[1]; pit = (bot - top) / n;
    for (i = 0; i < n; i++) { y0 = bot - i * pit; s += '<line x1="' + (cx + w / 2) + '" y1="' + (y0 - pit / 2) + '" x2="' + (cx - w / 2) + '" y2="' + (y0 - pit) + '" stroke="' + c[3] + '" stroke-width="' + c[4] + '" stroke-linecap="round"/>'; }
    for (i = 0; i < n; i++) { y0 = bot - i * pit; s += '<line x1="' + (cx - w / 2) + '" y1="' + y0 + '" x2="' + (cx + w / 2) + '" y2="' + (y0 - pit / 2) + '" stroke="' + c[2] + '" stroke-width="' + c[4] + '" stroke-linecap="round"/>'; }
  });
  s += '<text x="' + (cx - 48) + '" y="' + (bot + 34) + '" font-size="14" fill="#14202d">ydre fjeder 1</text>' +
       '<text x="' + (cx + 62) + '" y="' + (bot - 80) + '" font-size="14" fill="#0a7fc2">indre fjeder 2</text>' +
       '<line x1="' + (cx + 60) + '" y1="' + (bot - 84) + '" x2="' + (cx + 20) + '" y2="' + (bot - 100) + '" stroke="#0a7fc2" stroke-width="1.2"/>' +
       '<text x="360" y="60" font-size="14" fill="#5a6b7d">Trykkes lige langt sammen:</text>' +
       '<text x="360" y="80" font-size="15" font-style="italic" fill="#14202d">δ₁ = δ₂ = δ</text>' +
       '<text x="360" y="112" font-size="14" fill="#5a6b7d">Kraften deler sig:</text>' +
       '<text x="360" y="132" font-size="15" font-style="italic" fill="#14202d">F = F₁ + F₂</text>' +
       '<text x="360" y="164" font-size="14" fill="#5a6b7d">Begge har C = D/d = 8</text>' +
       '</svg>';
  return s;
})();

TEMA[6] = {
  kort: 'Fjeder',
  titel: 'Heliske trykfjedre',
  under: 'Fjederindeks og Wahl-faktor, forskydningsspænding i tråden, fjederkonstant og udbøjning. Til sidst en eksamensopgave som spørgsmål 7.',
  formler: [
    [r`C=\dfrac{D}{d}`, 'fjederindeks (D middeldiameter, d tråddiameter)'],
    [r`K_w=\dfrac{4C-1}{4C-4}+\dfrac{0{,}615}{C}`, 'Wahl-faktoren: direkte forskydning og krumning'],
    [r`\tau_{max}=K_w\,\dfrac{8FD}{\pi d^3}`, 'største forskydningsspænding (på indersiden af vindingen)'],
    [r`k=\dfrac{Gd^4}{8D^3N_a}`, 'fjederkonstant: tråden vrides, derfor G (ikke E)'],
    [r`\delta=\dfrac{F}{k}=\dfrac{8FD^3N_a}{Gd^4}`, 'udbøjning'],
    [r`S_{sy}\approx0{,}45\,S_{ut},\quad n_s=\dfrac{S_{sy}}{\tau_{max}}`, 'tilladt spænding og sikkerhedsfaktor'],
    [r`k_{par}=k_1+k_2`, 'to fjedre i parallel: samme udbøjning, stivhederne lægges sammen']
  ],
  opg: [

/* ===================== 1 · Fjederindeks og Wahl-faktor ===================== */
{ lvl: 1, titel: 'Fjederindeks og Wahl-faktor',
  tekst: [r`En lille trykfjeder til en kuglepen er viklet af tråd med diameteren $d=2$ mm. Middeldiameteren (målt til trådens midte) er $D=14$ mm.`,
          r`Find fjederindekset $C$, Wahl-faktoren $K_w$ og faktoren for ren direkte forskydning $K_d$.`],
  fig: FIG_F1,
  calc: function () { var d = 2e-3, D = 14e-3, C = D / d;
    return { C: C, Kw: (4 * C - 1) / (4 * C - 4) + 0.615 / C, Kd: (C + 0.5) / C }; },
  svar: [{ k: 'C', lbl: r`$C$`, u: '' }, { k: 'Kw', lbl: r`$K_w$`, u: '' }, { k: 'Kd', lbl: r`$K_d$`, u: '' }],
  hint: 'Tænk på en kuglepen: er fjederen en tæt, kraftig spiral eller en løs, blød en? Det fortæller forholdet mellem spiralens bredde og trådens tykkelse.',
  los: [
    { h: 'Fjederindekset: hvor "slank" er tråden i forhold til spiralen?', f: 'm7_C',
      hv: r`Fjederindekset er bare et forhold: hvor mange gange tråddiameteren går op i spiralens middeldiameter. Lille $C$ giver en tæt, kraftig spiral (som en fjeder til en lastbil). Stort $C$ giver en løs, blød spiral (som en slinky). Begge længder er målt i mm, så enheden går ud, og $C$ er et rent tal. $D$ er middeldiameteren, altså målt til midten af tråden, ikke yderdiameteren.`,
      s: r`$$C=\frac{D}{d}=\frac{14\ \text{mm}}{2\ \text{mm}}=«C»$$`,
      r: 'Samme enhed i tæller og nævner, så mm / mm = 1.',
      n: 'Tjek: typiske fjedre har $C$ mellem 4 og 12. Vores værdi ligger midt i intervallet.' },
    { h: 'Wahl-faktoren: ekstra spænding fra krumning og direkte forskydning', f: 'm7_KW',
      hv: r`Tråden er ikke lige, men krum, og tværkraften giver desuden en direkte forskydning ovenpå vridningen. Wahl samlede begge effekter i ét tal, som kun afhænger af $C$. Det er en empirisk formel fra bogen, så den bruges, som den står.`,
      s: r`$$K_w=\frac{4C-1}{4C-4}+\frac{0{,}615}{C}=\frac{4\cdot«C»-1}{4\cdot«C»-4}+\frac{0{,}615}{«C»}=\frac{27}{24}+0{,}0879=«Kw:4»$$`,
      r: 'Regn tæller og nævner hver for sig (4·7 − 1 = 27 og 4·7 − 4 = 24), del, og læg så de to brøker sammen.',
      n: r`Tjek: $K_w$ ligger altid over 1. Her lægger Wahl ca. 21 % oven på vridningsspændingen.` },
    { h: 'Faktoren for ren direkte forskydning (til sammenligning)', f: 'm7_KD',
      hv: r`$K_d$ tager kun tværkraften med, ikke krumningen. Den er derfor altid mindre end $K_w$. Til maksimal spænding bruger vi $K_w$.`,
      s: r`$$K_d=\frac{C+0{,}5}{C}=\frac{«C»+0{,}5}{«C»}=«Kd:4»$$`,
      n: 'Forskellen mellem $K_w$ og $K_d$ er netop krumningens bidrag.' }
  ] },

/* ===================== 2 · Vridningsspænding i tråden ===================== */
{ lvl: 1, titel: 'Tråden vrides: moment og spænding',
  tekst: [r`En trykfjeder af tråd med diameteren $d=3$ mm og middeldiameteren $D=24$ mm trykkes sammen med kraften $F=150$ N.`,
          r`Find vridningsmomentet $T$ i tråden, vridningsspændingen $\tau_{t,max}=8FD/(\pi d^3)$ og den direkte forskydningsspænding $\tau_{d,max}$. Ignorér Wahl-faktoren i denne opgave.`],
  fig: FIG_SNIT,
  calc: function () { var F = 150, D = 24e-3, d = 3e-3;
    return { T: F * D / 2, tau0: 8 * F * D / (PI * d * d * d), taud: 4 * F / (PI * d * d) }; },
  svar: [{ k: 'T', lbl: r`$T$`, u: 'N·m' }, { k: 'tau0', lbl: r`$\tau_{t,max}$`, u: 'MPa' }, { k: 'taud', lbl: r`$\tau_{d,max}$`, u: 'MPa' }],
  hint: 'Brug en skruenøgle som billede: kraften sidder langt fra tråden, og det giver et drejende moment på tråden, ikke en bøjning.',
  los: [
    { h: 'Hvorfor vrides tråden? Snit gennem tråden', f: 'm7_T',
      hv: r`Skær tråden over et sted og kig på den ene halvdel af fjederen. Kraften $F$ virker i fjederens akse, men snittet i tråden sidder en halv middeldiameter ude, $D/2$. Præcis som når du skruer med en skruenøgle: kraft gange arm giver et moment. Momentets akse ligger langs trådens længderetning, så tråden bliver <b>vredet</b>, ikke bøjet. Derfor bruger en fjeder forskydningsmodulet $G$ og ikke $E$.`,
      s: r`$$T=F\cdot\frac{D}{2}=150\ \text{N}\cdot\frac{0{,}024\ \text{m}}{2}=«T|N·m:3»\ \text{N·m}$$`,
      r: 'Enhedsomregning: 24 mm = 0,024 m, så N·m kommer ud direkte.',
      n: 'Snittet bærer også selve tværkraften $V=F$. Den giver en direkte forskydning, som vi kommer til nedenfor.' },
    { h: 'Vridningsspændingen i tråden', f: 'm7_TT',
      hv: r`Tråden er en massiv, rund stang, og vridningsformlen $\tau=Tc/J$ gælder for den. Med $c=d/2$ (afstanden til overfladen) og $J=\pi d^4/32$ (polært inertimoment) og $T=FD/2$ falder det sammen til $8FD/(\pi d^3)$. Spændingen er størst ude på trådens overflade.`,
      s: r`$$\tau_{t,max}=\frac{8FD}{\pi d^3}=\frac{8\cdot150\cdot0{,}024}{\pi\cdot(0{,}003)^3}=\frac{28{,}8}{8{,}482\cdot10^{-8}}=«tau0|MPa:1»\ \text{MPa}$$`,
      r: r`$d^3$ betyder $d\cdot d\cdot d$: $0{,}003^3=2{,}7\cdot10^{-8}\ \text{m}^3$. Husk at gange med $\pi$ i nævneren. Pa omregnes til MPa ved at dividere med $10^6$.`,
      n: 'Tjek: 340 MPa er højt, men fjedertråd er hård og tåler langt mere (brudstyrke omkring 1700 MPa).' },
    { h: 'Den direkte forskydningsspænding', f: 'm7_TD',
      hv: r`Tværkraften $V=F$ skal også bæres af trådens tværsnit, som en saks, der klipper. Den er jævnt fordelt over arealet $A=\pi d^2/4$.`,
      s: r`$$\tau_{d,max}=\frac{F}{A}=\frac{4F}{\pi d^2}=\frac{4\cdot150}{\pi\cdot(0{,}003)^2}=«taud|MPa:1»\ \text{MPa}$$`,
      n: r`Den direkte forskydning er kun ca. $d/(2D)=6{,}3\ \%$ af vridningsspændingen. Vridningen dominerer, men begge lægger sig sammen på vindingens inderside (bogens (17.6)).` }
  ] },

/* ===================== 3 · Fjederkonstant og udbøjning ===================== */
{ lvl: 1, titel: 'Fjederkonstant og udbøjning',
  tekst: [r`I en kuglepen sidder en trykfjeder af stål med tråddiameter $d=1{,}2$ mm, middeldiameter $D=10$ mm og $N_a=8$ aktive vindinger. Forskydningsmodulet er $G=79$ GPa.`,
          r`Find fjederkonstanten $k$ og udbøjningen $\delta$, når du trykker på knappen med kraften $F=5$ N.`],
  calc: function () { var d = 1.2e-3, D = 10e-3, Na = 8, G = 79e9, F = 5;
    var k = G * Math.pow(d, 4) / (8 * Math.pow(D, 3) * Na), C = D / d;
    return { k: k, del: F / k, C: C, kfull: G * d / (8 * Math.pow(C, 3) * Na * (1 + 0.5 / (C * C))) }; },
  svar: [{ k: 'k', lbl: r`$k$`, u: 'N/mm' }, { k: 'del', lbl: r`$\delta$`, u: 'mm' }],
  hint: 'Tænk på en slinky: tykkere tråd gør den stivere, større spiral og flere vindinger gør den blødere. Formlen siger præcis det.',
  los: [
    { h: 'Hvad siger fjederkonstanten?', f: 'm7_K',
      hv: r`Fjederkonstanten $k$ er kraften pr. mm sammentrykning, $k=F/\delta$. Tråden vrides, så det er forskydningsmodulet $G$ (stivhed mod vridning) der indgår. $d^4$ står oppe: en lidt tykkere tråd gør fjederen <i>meget</i> stivere. $D^3$ og $N_a$ står nede: en større spiral eller flere vindinger gør den blødere (hver vinding er en lille fjeder i serie). Kun de aktive vindinger tæller, ikke endevindingerne.`,
      s: r`Alt skrives i meter først: $d=1{,}2\cdot10^{-3}$ m og $D=10\cdot10^{-3}$ m, $G=79\cdot10^9$ Pa. $$d^4=(1{,}2\cdot10^{-3})^4=2{,}074\cdot10^{-12}\ \text{m}^4,\qquad D^3=(0{,}01)^3=10^{-6}\ \text{m}^3$$`,
      r: r`Potenser: $(1{,}2\cdot10^{-3})^4=1{,}2^4\cdot10^{-12}=2{,}0736\cdot10^{-12}$.` },
    { h: 'Sæt tal ind i fjederkonstanten', f: 'm7_K',
      s: r`$$k=\frac{Gd^4}{8D^3N_a}=\frac{79\cdot10^9\cdot2{,}074\cdot10^{-12}}{8\cdot10^{-6}\cdot8}=\frac{0{,}1638}{6{,}4\cdot10^{-5}}=«k|N/m:0»\ \text{N/m}=«k|N/mm:2»\ \text{N/mm}$$`,
      r: 'N/m omregnes til N/mm ved at dividere med 1000.',
      n: 'Tjek: ca. 2,6 N/mm betyder, at 1 N trykker fjederen knap 0,4 mm sammen. Det passer til en blød pen-fjeder.' },
    { h: 'Udbøjning ved kraften 5 N', f: 'm7_DEL',
      hv: r`Fjederen er lineær (Hookes lov for fjedre), så udbøjningen er kraften delt med fjederkonstanten.`,
      s: r`$$\delta=\frac{F}{k}=\frac{5\ \text{N}}{«k|N/mm:2»\ \text{N/mm}}=«del|mm:2»\ \text{mm}$$`,
      n: r`Bogens fulde formel (17.18) tager også tværkraftens bidrag med og giver «kfull|N/mm:2» N/mm, altså kun omkring 0,7 % anderledes ved $C=«C|:1»$. Til eksamen bruges den simple formel.` }
  ] },

/* ===================== 4 · Skalering: d^4, D^3 og N_a ===================== */
{ lvl: 2, titel: 'Tykkere tråd, klippet fjeder: hvad sker der med stivheden?',
  tekst: [r`En fjeder har $d=3$ mm, $D=30$ mm, $N_a=12$ og $G=80$ GPa. Find fjederkonstanten $k_0$.`,
          r`Ændring 1: tråden bliver 10 % tykkere ($d=3{,}3$ mm, resten uændret). Find $k_1$ og forholdet $k_1/k_0$.`,
          r`Ændring 2: derefter klippes fjederen midt over, så der kun er $N_a=6$ aktive vindinger tilbage. Find $k_2$.`],
  calc: function () { var G = 80e9, D = 30e-3;
    function kk(d, Na) { return G * Math.pow(d, 4) / (8 * Math.pow(D, 3) * Na); }
    var k0 = kk(3e-3, 12), k1 = kk(3.3e-3, 12), k2 = kk(3.3e-3, 6);
    return { k0: k0, k1: k1, k2: k2, rat: k1 / k0 }; },
  svar: [{ k: 'k0', lbl: r`$k_0$`, u: 'N/mm' }, { k: 'k1', lbl: r`$k_1$`, u: 'N/mm' }, { k: 'rat', lbl: r`$k_1/k_0$`, u: '' }, { k: 'k2', lbl: r`$k_2$`, u: 'N/mm' }],
  hint: 'Et lille ryk i tråddiameteren gør en stor forskel, fordi den står i fjerde potens. At klippe en fjeder over gør resten stivere.',
  los: [
    { h: 'Udgangsfjederen', f: 'm7_K',
      hv: r`Vi bruger fjederkonstanten for en helisk trykfjeder. Alle tal sættes ind i meter og pascal, så $k$ kommer ud i N/m.`,
      s: r`$$k_0=\frac{80\cdot10^9\cdot(0{,}003)^4}{8\cdot(0{,}03)^3\cdot12}=\frac{80\cdot10^9\cdot8{,}1\cdot10^{-11}}{8\cdot2{,}7\cdot10^{-5}\cdot12}=\frac{6{,}48}{2{,}592\cdot10^{-3}}=«k0|N/m:0»\ \text{N/m}=«k0|N/mm:2»\ \text{N/mm}$$` },
    { h: 'Tykkere tråd: $d^4$ slår igennem', f: 'm7_K',
      hv: r`Kun $d$ ændres, så alt andet i formlen er uændret. Derfor kan vi finde forholdet direkte som forholdet mellem tråddiametrene i fjerde.`,
      s: r`$$\frac{k_1}{k_0}=\left(\frac{3{,}3}{3}\right)^4=1{,}1^4=«rat:4»$$ $$k_1=«rat:4»\cdot«k0|N/mm:3»=«k1|N/mm:2»\ \text{N/mm}$$`,
      r: r`Når to størrelser kun adskiller sig i én faktor, kan du dividere dem og lade alt andet forkorte væk: $\frac{Gd_1^4/(\dots)}{Gd_0^4/(\dots)}=(d_1/d_0)^4$.`,
      n: r`10 % tykkere tråd giver omkring 46 % stivere fjeder. Det er $d^4$.` },
    { h: 'Fjederen klippes over: $N_a$ halveres', f: 'm7_K',
      hv: r`$N_a$ står i nævneren. Hver vinding er en lille fjeder, og vindingerne sidder i serie: færre vindinger giver en stivere fjeder. Halveres $N_a$, fordobles $k$.`,
      s: r`$$k_2=\frac{k_1}{6/12}=2\cdot k_1=2\cdot«k1|N/mm:3»=«k2|N/mm:2»\ \text{N/mm}$$`,
      n: 'Tjek: tænk på to fjedre efter hinanden. Hver af dem er dobbelt så stiv som begge samlet, fordi de skal "dele" udbøjningen.' }
  ] },

/* ===================== 5 · Spændingskæden med beregnet Wahl ===================== */
{ lvl: 2, titel: 'Maksimal spænding med beregnet Wahl-faktor',
  tekst: [r`En trykfjeder har $d=3$ mm og $D=21$ mm og belastes med $F=180$ N. Wahl-faktoren er ikke givet, så den skal beregnes.`,
          r`Find fjederindekset $C$, Wahl-faktoren $K_w$, den største forskydningsspænding $\tau_{max}$ og hvor mange procent Wahl-faktoren lægger oven på ren vridning.`],
  fig: FIG_F2,
  calc: function () { var d = 3e-3, D = 21e-3, F = 180, C = D / d;
    var Kw = (4 * C - 1) / (4 * C - 4) + 0.615 / C, t0 = 8 * F * D / (PI * d * d * d);
    return { C: C, Kw: Kw, tau0: t0, tau: Kw * t0, ekstra: Kw - 1 }; },
  svar: [{ k: 'C', lbl: r`$C$`, u: '' }, { k: 'Kw', lbl: r`$K_w$`, u: '' }, { k: 'tau', lbl: r`$\tau_{max}$`, u: 'MPa' }, { k: 'ekstra', lbl: r`Wahl lægger til`, u: '%' }],
  hint: 'Spændingen i tråden er en vridningsspænding. Wahl-faktoren er en forstørrelsesfaktor, som du først skal regne ud af fjederindekset.',
  los: [
    { h: 'Fjederindeks', f: 'm7_C',
      hv: r`Wahl-faktoren afhænger kun af forholdet $D/d$, så det skal vi først bruge.`,
      s: r`$$C=\frac{D}{d}=\frac{21}{3}=«C»$$` },
    { h: 'Wahl-faktoren', f: 'm7_KW',
      hv: r`Ingen $K_w$ er givet, så vi regner den af $C$. Formlen samler direkte forskydning og krumning.`,
      s: r`$$K_w=\frac{4\cdot7-1}{4\cdot7-4}+\frac{0{,}615}{7}=\frac{27}{24}+0{,}0879=«Kw:4»$$` },
    { h: 'Vridningsspænding uden Wahl (kernen)', f: ['m7_TT'],
      hv: r`Det er den "rene" vridning i den lige tråd. Wahl ganges på bagefter. Alle mål i meter, så svaret kommer i Pa.`,
      s: r`$$\frac{8FD}{\pi d^3}=\frac{8\cdot180\cdot0{,}021}{\pi\cdot(0{,}003)^3}=\frac{30{,}24}{8{,}482\cdot10^{-8}}=«tau0|MPa:1»\ \text{MPa}$$` },
    { h: 'Største spænding med Wahl', f: 'm7_TAUW',
      hv: r`På indersiden af vindingen lægger krumningen og den direkte forskydning sig oveni vridningen. Det er dér, en fjeder går i stykker, så det er $\tau_{max}$ vi sammenligner med materialets styrke.`,
      s: r`$$\tau_{max}=K_w\cdot\frac{8FD}{\pi d^3}=«Kw:4»\cdot«tau0|MPa:1»=«tau|MPa:1»\ \text{MPa}$$ Wahl lægger $K_w-1=«ekstra|%:1»\ \%$ til.`,
      r: 'Procent: 1,213 betyder 21,3 % mere end 1.',
      n: 'Til sammenligning lægger Wahl ca. 40 % til ved $C=4$ (tæt vikling) og kun ca. 12 % ved $C=12$.' }
  ] },

/* ===================== 6 · Omvendt: største tilladte kraft ===================== */
{ lvl: 2, titel: 'Hvor meget må fjederen belastes?',
  tekst: [r`En fjeder af fjederstål har $d=5$ mm og $D=40$ mm. Trådens trækstyrke er $S_{ut}=1600$ MPa. Forskydningsflydespændingen regnes som $S_{sy}\approx0{,}45\,S_{ut}$, og der kræves en statisk sikkerhedsfaktor $n_s=1{,}5$.`,
          r`Find den tilladte spænding $\tau_{til}$ og den største kraft $F_{max}$, fjederen må belastes med. Brug den beregnede Wahl-faktor.`],
  fig: FIG_F3,
  calc: function () { var d = 5e-3, D = 40e-3, Sut = 1600e6, ns = 1.5, C = D / d;
    var Ssy = 0.45 * Sut, tt = Ssy / ns, Kw = (4 * C - 1) / (4 * C - 4) + 0.615 / C;
    return { C: C, Ssy: Ssy, tt: tt, Kw: Kw, Fmax: tt * PI * d * d * d / (8 * D * Kw) }; },
  svar: [{ k: 'tt', lbl: r`$\tau_{til}$`, u: 'MPa' }, { k: 'Kw', lbl: r`$K_w$`, u: '' }, { k: 'Fmax', lbl: r`$F_{max}$`, u: 'N' }],
  hint: 'Det er den omvendte opgave: spændingen er kendt (grænsen), og kraften er ukendt. Isolér F i spændingsformlen.',
  los: [
    { h: 'Forskydningsflydespændingen og den tilladte spænding', f: ['m7_SSY', 'm7_NS'],
      hv: r`Tråden vrides, så det er flydespændingen i <i>forskydning</i> ($S_{sy}$), der er grænsen, ikke trækflydespændingen. For fjederstål bruges tommelfingerreglen $S_{sy}\approx0{,}45\,S_{ut}$. Sikkerhedsfaktoren er $n_s=S_{sy}/\tau_{max}$, så den tilladte spænding er $S_{sy}/n_s$.`,
      s: r`$$S_{sy}=0{,}45\cdot1600=«Ssy|MPa:0»\ \text{MPa}\qquad \tau_{til}=\frac{S_{sy}}{n_s}=\frac{«Ssy|MPa:0»}{1{,}5}=«tt|MPa:0»\ \text{MPa}$$`,
      r: 'Isolér $\\tau_{max}$ i $n_s=S_{sy}/\\tau_{max}$: gang begge sider med $\\tau_{max}$ og del med $n_s$.' },
    { h: 'Fjederindeks og Wahl-faktor', f: ['m7_C', 'm7_KW'],
      hv: r`Vi skal bruge $K_w$ i spændingsformlen, og den afhænger af $C$.`,
      s: r`$$C=\frac{40}{5}=«C»,\qquad K_w=\frac{4\cdot8-1}{4\cdot8-4}+\frac{0{,}615}{8}=\frac{31}{28}+0{,}0769=«Kw:4»$$` },
    { h: 'Isolér kraften i spændingsformlen', f: 'm7_TAUW',
      hv: r`Formlen $\tau_{max}=\dfrac{8DK_wF}{\pi d^3}$ har kun $F$ som ukendt, når vi sætter $\tau_{max}=\tau_{til}$. Så er $F$ den største kraft, fjederen kan bære.`,
      s: r`$$F_{max}=\frac{\tau_{til}\,\pi d^3}{8DK_w}=\frac{«tt|MPa:0»\cdot10^6\cdot\pi\cdot(0{,}005)^3}{8\cdot0{,}04\cdot«Kw:4»}=«Fmax|N:0»\ \text{N}$$`,
      r: 'Gang begge sider med $\\pi d^3$ og del med $8DK_w$. Mål i meter og spænding i Pa, så svaret kommer i N.',
      n: r`Tjek: kraften på ca. 50 kg er rimelig for en fjeder med 5 mm tråd.` }
  ] },

/* ===================== 7 · Konstruér fjederen: hvor mange vindinger? ===================== */
{ lvl: 2, titel: 'Hvor mange vindinger skal der til?',
  tekst: [r`Du skal konstruere en fjeder af tråd med $d=2$ mm og $D=16$ mm, $G=79$ GPa. Den skal have fjederkonstanten $k\approx4{,}8$ N/mm.`,
          r`Find antallet af aktive vindinger $N_a$ (regnet uafrundet), vælg det nærmeste hele tal, og find den virkelige fjederkonstant $k_{8}$ for det valgte antal. Find også blokhøjden $l_s$, når fjederen har to endevindinger oveni ($N_t=N_a+2$).`],
  fig: FIG_F4,
  calc: function () { var d = 2e-3, D = 16e-3, G = 79e9, kons = 4.8e3;
    var Na = G * Math.pow(d, 4) / (8 * Math.pow(D, 3) * kons), Nv = Math.round(Na);
    return { Na: Na, Nv: Nv, k8: G * Math.pow(d, 4) / (8 * Math.pow(D, 3) * Nv), Ls: (Nv + 2) * d }; },
  svar: [{ k: 'Na', lbl: r`$N_a$ (uafrundet)`, u: '' }, { k: 'k8', lbl: r`$k$ med valgt $N_a$`, u: 'N/mm' }, { k: 'Ls', lbl: r`$l_s$`, u: 'mm' }],
  hint: 'Vindingerne er små fjedre i serie. Mange vindinger giver en blød fjeder. Isolér antallet i fjederkonstanten.',
  los: [
    { h: 'Isolér $N_a$ i fjederkonstanten', f: 'm7_K',
      hv: r`Fjederkonstanten kender vi, og alle andre størrelser er givet. Kun $N_a$ er ukendt, så vi flytter den ud på den anden side.`,
      s: r`$$k=\frac{Gd^4}{8D^3N_a}\quad\Rightarrow\quad N_a=\frac{Gd^4}{8D^3k}$$`,
      r: r`Gang begge sider med $N_a$ og del med $k$: det, der stod i nævneren, bytter plads med $k$.` },
    { h: 'Sæt tal ind (alt i meter og N/m)', f: 'm7_K',
      s: r`$k=4{,}8\ \text{N/mm}=4800\ \text{N/m}$. $$N_a=\frac{79\cdot10^9\cdot(0{,}002)^4}{8\cdot(0{,}016)^3\cdot4800}=\frac{1{,}264}{8\cdot4{,}096\cdot10^{-6}\cdot4800}=\frac{1{,}264}{0{,}15729}=«Na:4»$$`,
      n: 'Det er ikke et helt tal, og en fjeder kan kun have helt mange vindinger (eller halve). Vi vælger det nærmeste hele tal.' },
    { h: 'Den virkelige fjederkonstant for det valgte antal', f: 'm7_K',
      hv: r`Med $N_a=«Nv|:0»$ vindinger er fjederen en anelse blødere eller stivere end ønsket. Vi regner den faktiske $k$.`,
      s: r`$$k_8=\frac{79\cdot10^9\cdot(0{,}002)^4}{8\cdot(0{,}016)^3\cdot«Nv|:0»}=«k8|N/mm:3»\ \text{N/mm}$$`,
      n: 'Afvigelsen fra de ønskede 4,8 N/mm er under 1 %, så det er helt fint.' },
    { h: 'Blokhøjden', f: 'm7_NT',
      hv: r`Endevindingerne bærer ikke, men de fylder. Fjederen kan højst trykkes sammen, til alle vindinger rører hinanden. Så er højden antal vindinger gange tråddiameter.`,
      s: r`$$N_t=N_a+2=«Nv|:0»+2=10\qquad l_s=N_t\,d=10\cdot2\ \text{mm}=«Ls|mm:0»\ \text{mm}$$`,
      n: 'Fjederens frie længde skal være længere end blokhøjden plus den ønskede vandring.' }
  ] },

/* ===================== 8 · Dimensionér tråden ===================== */
{ lvl: 3, titel: 'Dimensionér tråddiameteren',
  tekst: [r`En trykfjeder med fjederindeks $C=8$ skal bære $F=450$ N. Den tilladte forskydningsspænding er $\tau_{til}=500$ MPa. Brug den beregnede Wahl-faktor.`,
          r`Find den mindste tråddiameter $d_{min}$ og den tilhørende middeldiameter $D=Cd_{min}$. Vælg derefter standardtråden $d=5$ mm med $D=40$ mm og find den virkelige spænding $\tau$ i den. Find til sidst udbøjningen $\delta$, når $N_a=9$ og $G=80$ GPa.`],
  fig: FIG_F5,
  calc: function () { var F = 450, C = 8, tt = 500e6, G = 80e9, Na = 9;
    var Kw = (4 * C - 1) / (4 * C - 4) + 0.615 / C;
    var dmin = Math.sqrt(8 * Kw * F * C / (PI * tt));
    var d = 5e-3, D = 40e-3, tau5 = Kw * 8 * F * D / (PI * d * d * d);
    var k = G * Math.pow(d, 4) / (8 * Math.pow(D, 3) * Na);
    return { Kw: Kw, dmin: dmin, Dmin: C * dmin, tau5: tau5, k: k, del: F / k }; },
  svar: [{ k: 'dmin', lbl: r`$d_{min}$`, u: 'mm' }, { k: 'Dmin', lbl: r`$D$ ved $d_{min}$`, u: 'mm' }, { k: 'tau5', lbl: r`$\tau$ ved $d=5$ mm`, u: 'MPa' }, { k: 'del', lbl: r`$\delta$`, u: 'mm' }],
  hint: 'Her er tråddiameteren ukendt, og den står både direkte i $d^3$ og gemt i $D=Cd$. Sæt $D=Cd$ ind, så ender du med én ukendt.',
  los: [
    { h: 'Wahl-faktoren for $C=8$', f: 'm7_KW',
      hv: r`$C$ er givet, så $K_w$ kan regnes med det samme. Den ændrer sig ikke, når $d$ ændres, så længe $C$ holdes fast.`,
      s: r`$$K_w=\frac{31}{28}+\frac{0{,}615}{8}=«Kw:4»$$` },
    { h: 'Skriv spændingen med $D=Cd$', f: 'm7_TAUW',
      hv: r`I spændingsformlen står $D$ og $d$. Når $C$ er fast, er $D=Cd$, og så kan vi udtrykke alt ved $d$. Det giver en ligning med kun én ukendt.`,
      s: r`$$\tau=\frac{8K_wF\,(Cd)}{\pi d^3}=\frac{8K_wFC}{\pi d^2}$$`,
      r: r`Forkort: $d$ i tælleren og $d^3$ i nævneren giver $d^2$ i nævneren ($d/d^3=1/d^2$).` },
    { h: 'Isolér $d$ og regn', f: 'm7_TAUW',
      hv: r`Sæt $\tau=\tau_{til}$. Så er $d$ den mindste tråd, der lige holder.`,
      s: r`$$d_{min}=\sqrt{\frac{8K_wFC}{\pi\tau_{til}}}=\sqrt{\frac{8\cdot«Kw:4»\cdot450\cdot8}{\pi\cdot500\cdot10^6}}=\sqrt{\frac{3{,}41\cdot10^4}{1{,}571\cdot10^9}}=«dmin|mm:2»\ \text{mm}$$ $$D=Cd_{min}=8\cdot«dmin|mm:2»=«Dmin|mm:1»\ \text{mm}$$`,
      r: r`Isolér $d^2$ og tag kvadratroden på begge sider. Husk at $500\ \text{MPa}=500\cdot10^6$ Pa.` },
    { h: 'Standardtråd $d=5$ mm, $D=40$ mm: den virkelige spænding', f: 'm7_TAUW',
      hv: r`Tråd kan kun købes i bestemte tykkelser. Vi vælger 5 mm (den næste over $d_{min}$) og kontrollerer, at spændingen så ligger under grænsen. $C=40/5=8$ er stadig 8, så $K_w$ er uændret.`,
      s: r`$$\tau=K_w\frac{8FD}{\pi d^3}=«Kw:4»\cdot\frac{8\cdot450\cdot0{,}04}{\pi\cdot(0{,}005)^3}=«tau5|MPa:1»\ \text{MPa}$$`,
      n: 'Tjek: spændingen er under de 500 MPa, så tråden holder med en lille reserve.' },
    { h: 'Udbøjning med $N_a=9$', f: ['m7_K', 'm7_DEL'],
      hv: r`Først fjederkonstanten, så udbøjningen som kraften delt med $k$.`,
      s: r`$$k=\frac{80\cdot10^9\cdot(0{,}005)^4}{8\cdot(0{,}04)^3\cdot9}=\frac{50}{4{,}608\cdot10^{-3}}=«k|N/mm:2»\ \text{N/mm}\qquad\delta=\frac{F}{k}=\frac{450}{«k|N/mm:2»}=«del|mm:1»\ \text{mm}$$`,
      n: 'Tjek: 41 mm vandring kræver en fjeder, der er mindst 41 mm plus blokhøjden lang (11 vindinger · 5 mm = 55 mm). Fri længde bliver dermed mindst ca. 100 mm.' }
  ] },

/* ===================== 9 · To koncentriske fjedre i parallel ===================== */
{ lvl: 3, titel: 'To fjedre inden i hinanden (parallel)',
  tekst: [r`I en ventil sidder en indre fjeder inden i en ydre. Begge trykkes lige langt sammen, og samlet kraft er $F=400$ N. Begge er af fjederstål med $G=80$ GPa og $S_{ut}=1700$ MPa.`,
          r`<b>Ydre fjeder 1:</b> $d=4$ mm, $D=32$ mm, $N_a=8$. <b>Indre fjeder 2:</b> $d=2{,}5$ mm, $D=20$ mm, $N_a=10$. Begge har $C=8$, og $K_w$ regnes af $C$.`,
          r`Find fjederkonstanterne $k_1$ og $k_2$, udbøjningen $\delta$, kraften i hver fjeder, spændingerne $\tau_1$ og $\tau_2$ og sikkerhedsfaktoren $n_s$ for den hårdest belastede ($S_{sy}\approx0{,}45\,S_{ut}$).`],
  fig: FIG_PAR,
  calc: function () { var G = 80e9, F = 400;
    function kk(d, D, Na) { return G * Math.pow(d, 4) / (8 * Math.pow(D, 3) * Na); }
    function tt(Fi, d, D) { var C = D / d, Kw = (4 * C - 1) / (4 * C - 4) + 0.615 / C; return Kw * 8 * Fi * D / (PI * d * d * d); }
    var k1 = kk(4e-3, 32e-3, 8), k2 = kk(2.5e-3, 20e-3, 10), k = k1 + k2, del = F / k;
    var F1 = k1 * del, F2 = k2 * del, tau1 = tt(F1, 4e-3, 32e-3), tau2 = tt(F2, 2.5e-3, 20e-3);
    return { k1: k1, k2: k2, k: k, del: del, F1: F1, F2: F2, tau1: tau1, tau2: tau2, n: 0.45 * 1700e6 / Math.max(tau1, tau2), Kw: (4 * 8 - 1) / (4 * 8 - 4) + 0.615 / 8 }; },
  svar: [{ k: 'k1', lbl: r`$k_1$`, u: 'N/mm' }, { k: 'k2', lbl: r`$k_2$`, u: 'N/mm' }, { k: 'del', lbl: r`$\delta$`, u: 'mm' }, { k: 'tau1', lbl: r`$\tau_1$`, u: 'MPa' }, { k: 'tau2', lbl: r`$\tau_2$`, u: 'MPa' }, { k: 'n', lbl: r`$n_s$`, u: '' }],
  hint: 'To fjedre, der trykkes lige langt sammen, deler kraften: den stiveste tager mest. Find først den fælles udbøjning, så kraften i hver.',
  los: [
    { h: 'Fjederkonstanterne hver for sig', f: 'm7_K',
      hv: r`Hver fjeder har sin egen geometri, så hver får sin egen $k$. Samme formel to gange.`,
      s: r`$$k_1=\frac{80\cdot10^9\cdot(0{,}004)^4}{8\cdot(0{,}032)^3\cdot8}=\frac{20{,}48}{2{,}097\cdot10^{-3}}=«k1|N/mm:2»\ \text{N/mm}$$ $$k_2=\frac{80\cdot10^9\cdot(0{,}0025)^4}{8\cdot(0{,}02)^3\cdot10}=\frac{3{,}125}{6{,}4\cdot10^{-4}}=«k2|N/mm:2»\ \text{N/mm}$$` },
    { h: 'Parallel: stivhederne lægges sammen', f: 'm7_PAR',
      hv: r`Begge fjedre sidder mellem de samme to plader og trykkes lige langt sammen, $\delta_1=\delta_2=\delta$. Kraften deler sig, $F=F_1+F_2=k_1\delta+k_2\delta=(k_1+k_2)\delta$. Fjedrene arbejder altså som én fjeder med stivheden $k_1+k_2$ (ligesom to modstande i parallel, bare omvendt for stivhed).`,
      s: r`$$k=k_1+k_2=«k1|N/mm:2»+«k2|N/mm:2»=«k|N/mm:2»\ \text{N/mm}\qquad \delta=\frac{F}{k}=\frac{400}{«k|N/mm:2»}=«del|mm:1»\ \text{mm}$$`,
      n: 'Forudsætning: begge fjedre har samme frie længde og er ikke gået på blok endnu.' },
    { h: 'Kraften i hver fjeder', f: 'm7_PAR',
      hv: r`Hver fjeder trykkes $\delta$ sammen og tager derfor kraften $k_i\delta$. Den stiveste tager mest.`,
      s: r`$$F_1=k_1\delta=«k1|N/mm:2»\cdot«del|mm:2»=«F1|N:0»\ \text{N},\qquad F_2=k_2\delta=«F2|N:0»\ \text{N}$$`,
      n: r`Tjek: $F_1+F_2=400$ N ✓.` },
    { h: 'Spændingen i hver fjeder', f: ['m7_KW', 'm7_TAUW'],
      hv: r`Begge fjedre har $C=8$, så de har den samme $K_w=«Kw:4»$. Spændingen regnes for hver fjeder med sin egen kraft og sine egne mål.`,
      s: r`$$\tau_1=K_w\frac{8F_1D_1}{\pi d_1^3}=«Kw:4»\cdot\frac{8\cdot«F1|N:1»\cdot0{,}032}{\pi\cdot(0{,}004)^3}=«tau1|MPa:0»\ \text{MPa}$$ $$\tau_2=K_w\frac{8F_2D_2}{\pi d_2^3}=«Kw:4»\cdot\frac{8\cdot«F2|N:1»\cdot0{,}02}{\pi\cdot(0{,}0025)^3}=«tau2|MPa:0»\ \text{MPa}$$`,
      n: 'Den tyndeste fjeder har den højeste spænding, selvom den tager mindst kraft.' },
    { h: 'Sikkerhedsfaktor for den hårdest belastede', f: ['m7_SSY', 'm7_NS'],
      s: r`$$S_{sy}=0{,}45\cdot1700=765\ \text{MPa}\qquad n_s=\frac{S_{sy}}{\tau_{max}}=\frac{765}{«tau2|MPa:0»}=«n:2»$$`,
      n: r`Den indre fjeder bestemmer sikkerheden. Kræves $n_s\ge1{,}5$, er designet lige under grænsen.` }
  ] },

/* ===================== 10 · Eksamens-tvilling (spørgsmål 7, del b) ===================== */
{ lvl: 3, eks: true, titel: 'Eksamen: ventilfjeder, spænding, udbøjning og vurdering',
  tekst: [r`En helisk trykfjeder med tråddiameter $d=5$ mm, middeldiameter $D=45$ mm (fjederindeks $C=9$), $N_a=8$ aktive vindinger og forskydningsmodul $G=80$ GPa belastes med en kraft $F=250$ N. Med $K_w=1{,}16$ beregnes den maksimale forskydningsspænding $\tau$ og fjederens udbøjning $\delta$.`,
          r`Vurdér, om fjederen holder: antag fjederstål med $S_{ut}\approx1700$ MPa og $S_{sy}\approx0{,}45\,S_{ut}$, og find sikkerhedsfaktoren $n_s$. Fjederen har $N_a+2$ vindinger og en fri længde på 90 mm. Hvor meget af vandringen er der tilbage, når den er trykket $\delta$ sammen, før den går på blok?`],
  fig: FIG_F6,
  calc: function () { var d = 5e-3, D = 45e-3, Na = 8, G = 80e9, F = 250, Kw = 1.16, C = D / d;
    var t0 = 8 * F * D / (PI * d * d * d), tau = Kw * t0;
    var k = G * Math.pow(d, 4) / (8 * Math.pow(D, 3) * Na), del = F / k, Ssy = 0.45 * 1700e6;
    var Ls = (Na + 2) * d, L0 = 90e-3;
    return { C: C, KwC: (4 * C - 1) / (4 * C - 4) + 0.615 / C, tau0: t0, tau: tau, k: k, del: del, Ssy: Ssy, n: Ssy / tau, Ls: Ls, res: L0 - Ls - del }; },
  svar: [{ k: 'C', lbl: r`$C$`, u: '' }, { k: 'KwC', lbl: r`$K_w$ (kontrol af den givne)`, u: '' }, { k: 'tau', lbl: r`$\tau$`, u: 'MPa' }, { k: 'k', lbl: r`$k$`, u: 'N/mm' }, { k: 'del', lbl: r`$\delta$`, u: 'mm' }, { k: 'n', lbl: r`$n_s$`, u: '' }, { k: 'res', lbl: r`Vandring tilbage`, u: 'mm' }],
  hint: 'Tag det i den rækkefølge, du ville sige det til censor: først $C$ og tjek af $K_w$, så spændingen, så $k$ og $\\delta$, og til sidst vurderingen.',
  los: [
    { h: 'Fjederindeks og kontrol af den givne Wahl-faktor', f: ['m7_C', 'm7_KW'],
      hv: r`Opgaven giver $K_w=1{,}16$, men det er altid klogt at kontrollere et givet tal. Vi regner $C$ og slår $K_w$ efter i bogens formel.`,
      s: r`$$C=\frac{D}{d}=\frac{45}{5}=«C»\qquad K_w=\frac{4\cdot9-1}{4\cdot9-4}+\frac{0{,}615}{9}=\frac{35}{32}+0{,}0683=«KwC:3»$$`,
      n: r`Den beregnede værdi 1,162 stemmer med de givne 1,16 (afrundet). Vi bruger den givne $K_w=1{,}16$ som opgaven siger.` },
    { h: 'Maksimal forskydningsspænding', f: 'm7_TAUW',
      hv: r`Tråden vrides af momentet $FD/2$, og Wahl-faktoren tager højde for direkte forskydning og krumning på indersiden. Alle mål i meter, så spændingen kommer i Pa. Først den rene vridning, så Wahl oveni.`,
      s: r`$$\frac{8FD}{\pi d^3}=\frac{8\cdot250\cdot0{,}045}{\pi\cdot(0{,}005)^3}=\frac{90}{3{,}927\cdot10^{-7}}=«tau0|MPa:1»\ \text{MPa}$$ $$\tau=K_w\cdot«tau0|MPa:1»=1{,}16\cdot«tau0|MPa:1»=«tau|MPa:1»\ \text{MPa}$$`,
      r: r`$d^3=0{,}005^3=1{,}25\cdot10^{-7}\ \text{m}^3$, og $\pi\cdot1{,}25\cdot10^{-7}=3{,}927\cdot10^{-7}$.`,
      n: 'Tjek: Wahl lægger 16 % til den rene vridning.' },
    { h: 'Fjederkonstant', f: 'm7_K',
      hv: r`Tråden vrides, så forskydningsmodulet $G$ indgår. Kun de aktive vindinger tæller, og de er givet direkte som $N_a=8$.`,
      s: r`$$k=\frac{Gd^4}{8D^3N_a}=\frac{80\cdot10^9\cdot(0{,}005)^4}{8\cdot(0{,}045)^3\cdot8}=\frac{50}{5{,}832\cdot10^{-3}}=«k|N/m:0»\ \text{N/m}=«k|N/mm:2»\ \text{N/mm}$$`,
      r: r`$(0{,}045)^3=9{,}1125\cdot10^{-5}$ og $(0{,}005)^4=6{,}25\cdot10^{-10}$.` },
    { h: 'Udbøjning', f: 'm7_DEL',
      hv: r`Fjederen er lineær, så udbøjningen er kraften delt med fjederkonstanten.`,
      s: r`$$\delta=\frac{F}{k}=\frac{250\ \text{N}}{«k|N/mm:2»\ \text{N/mm}}=«del|mm:1»\ \text{mm}$$` },
    { h: 'Holder fjederen? Sikkerhedsfaktor', f: ['m7_SSY', 'm7_NS'],
      hv: r`Opgaven giver ikke materialet, så vi antager fjederstål med $S_{ut}\approx1700$ MPa. Tråden vrides, så grænsen er flydespændingen i forskydning, ca. 45 % af trækstyrken. Statisk last, så $\tau_a=0$ og $n_s=S_{sy}/\tau_{max}$.`,
      s: r`$$S_{sy}=0{,}45\cdot1700=«Ssy|MPa:0»\ \text{MPa}\qquad n_s=\frac{S_{sy}}{\tau}=\frac{«Ssy|MPa:0»}{«tau|MPa:1»}=«n:2»$$`,
      n: 'Tjek: omkring 2,9 er rigeligt for en statisk fjeder. Ved svingende last skal der regnes udmattelse, og så er den tilladte spænding meget lavere.' },
    { h: 'Er der plads til vandringen?', f: 'm7_NT',
      hv: r`Fjederen går på blok, når alle vindinger rører hinanden. Den frie længde minus blokhøjden er den størst mulige vandring, og vi skal ikke bruge det hele.`,
      s: r`$$N_t=8+2=10,\qquad l_s=N_t\,d=10\cdot5=«Ls|mm:0»\ \text{mm}$$ Vandring til blok: $90-«Ls|mm:0»=40$ mm. Tilbage efter $\delta$: $$40-«del|mm:1»=«res|mm:1»\ \text{mm}$$`,
      n: r`Der er plads, men marginen er ikke stor. Også knækning bør tjekkes: fri længde over middeldiameter er $90/45=2$, og under ca. 4 er en fjeder stabil.` }
  ] }

  ]
};
})();
