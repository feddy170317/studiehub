/* tema10.js · DYN2 tema 10: Stang med tre fjedre. 10 opgaver (3 let, 4 mellem, 3 svær), nr. 10 er eksamens-tvilling (A26 opg. 10). */
(function () {
'use strict';
var r = String.raw, PI = Math.PI;

/* formler brugt i løsningerne: [tex, navn, bogreference] */
Object.assign(FORM, {
  d10_ISTAV: [r`I_G=\tfrac1{12}\,mL^2`, 'Inertimoment for en slank stang om tyngdepunktet', '(17-3) s. 415 og tabellen bag i bogen'],
  d10_STEI:  [r`I_O=I_G+m\,d^2`, 'Parallelakse-sætningen (Steiner)', '(17-4) s. 419'],
  d10_SMALL: [r`s\approx d\,\theta\qquad(\theta\ \text{i radianer})`, 'Små vinkler: en fjeders længdeændring = arm · vinkel', 'sin θ ≈ θ, jf. afsnit 22.1 s. 638'],
  d10_HOOKE: [r`F=k\,s`, 'Fjederkraft: stivhed gange længdeændring', 'jf. (18-16) s. 495'],
  d10_MOM:   [r`M=F\,d`, 'Moment om en akse = kraft gange vinkelret arm', 'jf. (17-16) s. 443'],
  d10_FJEN:  [r`V_e=\tfrac12\,k\,s^2`, 'Potentiel energi i en fjeder', '(18-16) s. 495'],
  d10_TROT:  [r`T=\tfrac12\,I_O\,\omega^2`, 'Kinetisk energi ved rotation om fast akse O', '(18-5) s. 475'],
  d10_TV:    [r`T+V=\text{konstant}\ \Rightarrow\ \dfrac{d}{dt}(T+V)=0`, 'Energibevarelse (konservative kræfter)', '(18-19) s. 496 og (22-17) s. 651'],
  d10_NEWT:  [r`\sum M_O=I_O\,\alpha`, 'Momentligning om den faste akse O', '(17-16) s. 443'],
  d10_KTOT:  [r`K=\sum_i k_i\,d_i^{\,2}`, 'Samlet drejestivhed fra flere fjedre med hver sin arm', 'af (18-16) s. 495, summeret'],
  d10_OMEGA: [r`\ddot\theta+\omega_n^2\,\theta=0,\qquad \omega_n=\sqrt{\dfrac{K}{I_O}}`, 'Fri udæmpet svingning (rotationsudgave)', '(22-1) og (22-2) s. 638'],
  d10_TAU:   [r`\tau=\dfrac{2\pi}{\omega_n}`, 'Egenperiode', '(22-12) s. 640'],
  d10_FREK:  [r`f=\dfrac1\tau=\dfrac{\omega_n}{2\pi}`, 'Egenfrekvens', '(22-14) s. 640']
});

/* ---------- figurgenerator: stang med akse O og lodrette fjedre ----------
   id: unikt præfiks, p: aksens placering som andel af L fra venstre ende,
   sp: [{ f: placering (andel), dir: 'u'|'d', lbl: armens mærkat, row: 0|1 }], ekstra: [{ a, b, lbl, row }] ekstra målkæder */
function rodFig(id, p, sp, ekstra, topL) {
  var x0 = 60, len = 440, y = 130, xo = x0 + len * p, s = '';
  s += '<svg viewBox="0 0 560 260" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">';
  s += '<defs><marker id="' + id + 'pil" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="#5a6b7d"/></marker></defs>';
  function dim(xa, xb, yy, lbl) {
    return '<line x1="' + xa + '" y1="' + yy + '" x2="' + xb + '" y2="' + yy + '" stroke="#5a6b7d" stroke-width="1.2" marker-start="url(#' + id + 'pil)" marker-end="url(#' + id + 'pil)"/>' +
      '<text x="' + ((xa + xb) / 2) + '" y="' + (yy - 5) + '" text-anchor="middle" font-size="14" fill="#5a6b7d">' + lbl + '</text>';
  }
  function zig(x, ya, yb) {
    var sg = yb > ya ? 1 : -1, tot = Math.abs(yb - ya), st = tot * 0.2, seg = (tot - 2 * st) / 8, d = 'M' + x + ',' + ya + ' L' + x + ',' + (ya + sg * st), i;
    for (i = 0; i < 8; i++) d += ' L' + (x + (i % 2 ? -9 : 9)) + ',' + (ya + sg * (st + seg * (i + 0.5)));
    d += ' L' + x + ',' + (yb - sg * st) + ' L' + x + ',' + yb;
    return '<path d="' + d + '" fill="none" stroke="#14202d" stroke-width="2"/>';
  }
  /* fjedre */
  sp.forEach(function (q) {
    var x = x0 + len * q.f, y1 = q.dir === 'u' ? 40 : 190;
    s += zig(x, y, y1);
    s += '<line x1="' + (x - 20) + '" y1="' + y1 + '" x2="' + (x + 20) + '" y2="' + y1 + '" stroke="#14202d" stroke-width="2"/>';
    s += '<text x="' + (x + 16) + '" y="' + ((y + y1) / 2 + 5) + '" font-size="16" font-style="italic" fill="#14202d">k</text>';
  });
  /* stang */
  s += '<rect x="' + x0 + '" y="' + (y - 9) + '" width="' + len + '" height="18" fill="#eef6fc" stroke="#14202d" stroke-width="2"/>';
  s += '<circle cx="' + (x0 + len / 2) + '" cy="' + y + '" r="3.5" fill="#14202d"/>';
  /* akse O */
  s += '<polygon points="' + xo + ',' + y + ' ' + (xo - 14) + ',' + (y + 30) + ' ' + (xo + 14) + ',' + (y + 30) + '" fill="#f6f9fc" stroke="#14202d" stroke-width="2"/>';
  s += '<line x1="' + (xo - 24) + '" y1="' + (y + 30) + '" x2="' + (xo + 24) + '" y2="' + (y + 30) + '" stroke="#14202d" stroke-width="2"/>';
  s += '<circle cx="' + xo + '" cy="' + y + '" r="4.5" fill="#fff" stroke="#14202d" stroke-width="2"/>';
  s += '<text x="' + (xo + (p > 0.9 ? -30 : 20)) + '" y="' + (y + 26) + '" font-size="16" font-weight="600" fill="#14202d">O</text>';
  s += '<text x="' + (x0 + len / 2 + 8) + '" y="' + (y - 14) + '" font-size="15" fill="#14202d">G</text>';
  /* mål */
  s += dim(x0, x0 + len, 18, topL || 'L');
  sp.forEach(function (q) {
    if (q.lbl) s += dim(Math.min(xo, x0 + len * q.f), Math.max(xo, x0 + len * q.f), 222 + 22 * (q.row || 0), q.lbl);
  });
  (ekstra || []).forEach(function (e) { s += dim(x0 + len * e.a, x0 + len * e.b, 222 + 22 * (e.row || 0), e.lbl); });
  return s + '</svg>';
}

var FIG_PLANKE = rodFig('d10o1', 0, [], [{ a: 0, b: 0.5, lbl: 'd = L/2', row: 0 }]);
var FIG_ARM = rodFig('d10o2', 0, [{ f: 0.6, dir: 'd', lbl: 'd', row: 0 }]);
var FIG_ENDE = rodFig('d10o4', 0, [{ f: 1, dir: 'd', lbl: 'L', row: 0 }]);
var FIG_FORSKUDT = rodFig('d10o5', 0.25, [{ f: 1, dir: 'd', lbl: '3L/4', row: 0 }], [{ a: 0, b: 0.25, lbl: 'L/4', row: 0 }]);
var FIG_TO = rodFig('d10o6', 0, [{ f: 0.5, dir: 'd', lbl: 'L/2', row: 0 }, { f: 1, dir: 'd', lbl: 'L', row: 1 }]);
var FIG_TRE = rodFig('d10o7', 0.25, [{ f: 0, dir: 'u', lbl: 'L/4', row: 0 }, { f: 0.5, dir: 'd', lbl: 'L/4', row: 0 }, { f: 1, dir: 'd', lbl: '3L/4', row: 1 }]);
var FIG_TREL3 = rodFig('d10o8', 1 / 3, [{ f: 0, dir: 'u', lbl: 'L/3', row: 0 }, { f: 0.5, dir: 'd', lbl: 'L/6', row: 0 }, { f: 1, dir: 'd', lbl: '2L/3', row: 1 }]);

TEMA[9] = {
  kort: 'Tre fjedre',
  titel: 'Stang med tre fjedre',
  under: 'En stang svinger om en akse og holdes af fjedre i forskellig afstand. Du bygger bevægelsesligningen med både energimetoden og Newton og finder egenperioden.',
  formler: [
    [r`I_O=\tfrac1{12}mL^2+m\,d^2`, 'Inertimoment om O: slank stang om G plus Steiner-led (17-4)'],
    [r`s\approx d\,\theta,\qquad V_e=\tfrac12 ks^2`, 'En fjeder i afstanden d fra O: længdeændring og energi (18-16)'],
    [r`K=\sum k_i\,d_i^{\,2}`, 'Samlet drejestivhed: hver fjeder tæller med arm i anden'],
    [r`T=\tfrac12 I_O\dot\theta^2,\quad \tfrac{d}{dt}(T+V)=0`, 'Energimetoden (18-5), (22-17)'],
    [r`\sum M_O=I_O\ddot\theta`, 'Newton om fast akse (17-16)'],
    [r`I_O\ddot\theta+K\theta=0\ \Rightarrow\ \omega_n=\sqrt{K/I_O}`, 'Bevægelsesligning og egenfrekvens (22-1), (22-2)'],
    [r`\tau=\dfrac{2\pi}{\omega_n},\quad f=\dfrac1\tau`, 'Egenperiode og -frekvens (22-12), (22-14)']
  ],
  opg: [
  /* ======================= 1 · LET · inertimoment ======================= */
  { lvl: 1, titel: 'Planke, der drejer om enden',
    tekst: [r`En jævn, slank planke (en vippe) har længden $L=2{,}0\ \text{m}$ og massen $m=6{,}0\ \text{kg}$. Den kan dreje om en vandret akse O gennem den ene ende.`,
            r`Find stangens inertimoment $I_G$ om tyngdepunktet og $I_O$ om aksen O.`],
    fig: FIG_PLANKE,
    calc: function () { var m = 6, L = 2; var IG = m * L * L / 12, d = L / 2, IO = IG + m * d * d; return { IG: IG, d: d, IO: IO, ratio: IO / IG }; },
    svar: [{ k: 'IG', lbl: r`$I_G$`, u: 'kg·m²' }, { k: 'IO', lbl: r`$I_O$`, u: 'kg·m²' }],
    hint: 'Prøv at dreje en lang pind midt på og derefter i enden. Det er meget tungere at få i gang i enden, fordi massen sidder længere væk fra aksen.',
    los: [
      { h: 'Hverdagsbilledet: hvorfor er det "tungere" at dreje om enden?',
        hv: r`Inertimomentet siger, hvor svært et legeme er at sætte i rotation. Masse tæt på aksen betyder næsten ingenting, masse langt væk tæller meget, fordi afstanden indgår i anden. Om enden sidder al massen "ude", om midten sidder halvdelen på hver side tæt på.`,
        s: r`Vi skal først finde $I_G$ (om tyngdepunktet, midt på stangen) og så flytte aksen ud til enden.` },
      { h: r`Inertimoment om tyngdepunktet $I_G$`, f: 'd10_ISTAV',
        hv: r`Stangen er jævn og slank (tyk som en pind, ikke som en klods), så tabellen bag i bogen gælder. $m$ er stangens masse og $L$ dens længde.`,
        s: r`$$I_G=\tfrac1{12}\cdot6{,}0\cdot2{,}0^2=\tfrac1{12}\cdot24=«IG|kg·m²»\ \text{kg}\!\cdot\!\text{m}^2$$`,
        r: r`Først $L^2=2{,}0\cdot2{,}0=4{,}0$, så $6{,}0\cdot4{,}0=24$, og til sidst divideres med 12.` },
      { h: 'Flyt aksen til enden med parallelakse-sætningen', f: 'd10_STEI',
        hv: r`Steiners sætning bruges, når aksen ikke går gennem tyngdepunktet. $d$ er afstanden fra tyngdepunktet G til den nye akse O. Her ligger G midt på stangen, så $d=L/2=«d|m»\ \text{m}$.`,
        s: r`$$I_O=I_G+md^2=«IG|kg·m²»+6{,}0\cdot«d|m»^2=«IO|kg·m²»\ \text{kg}\!\cdot\!\text{m}^2$$`,
        r: 'Enheden er kg·m² overalt, så de to led kan lægges sammen.',
        n: r`Tjek: $I_O=\tfrac13mL^2$ for en stang drejet om enden. Det er 4 gange $I_G$ (forholdet er «ratio|:3»). Det passer med billedet: enden er tungere at dreje om.` }] },

  /* ======================= 2 · LET · én fjeder, arm og moment ======================= */
  { lvl: 1, titel: 'Fjeder i afstand fra aksen',
    tekst: [r`En stang kan dreje om O. En fjeder med stivheden $k=800\ \text{N/m}$ sidder i afstanden $d=0{,}30\ \text{m}$ fra O og er spændt, når stangen er vandret (ligevægt). Stangen drejes den lille vinkel $\theta=3{,}0^\circ$ fra ligevægten.`,
            r`Find fjederens længdeændring $s$, den ekstra fjederkraft $F$, dens moment $M$ om O og drejestivheden $K=M/\theta$.`],
    fig: FIG_ARM,
    calc: function () { var k = 800, d = 0.30, th = 3 * PI / 180; var s = d * th, F = k * s, M = F * d, K = k * d * d; return { th: th, s: s, F: F, M: M, K: K, Kth: K * th }; },
    svar: [{ k: 's', lbl: r`$s$`, u: 'mm' }, { k: 'F', lbl: r`$F$`, u: 'N' }, { k: 'M', lbl: r`$M$`, u: 'N·m' }, { k: 'K', lbl: r`$K$`, u: 'N·m/rad' }],
    hint: 'Tænk på en døråbner med fjeder: jo længere fra hængslet fjederen sidder, jo mere strækkes den, når døren åbnes.',
    los: [
      { h: 'Vinklen skal i radianer',
        hv: r`Formlerne for små vinkler bygger på, at vinklen måles i radianer (buelængde / radius). Grader kan ikke bruges direkte.`,
        s: r`$$\theta=3{,}0^\circ\cdot\frac{\pi}{180^\circ}=«th|:4»\ \text{rad}$$`,
        r: 'Omregning: 180° er π rad, så gang med π/180.' },
      { h: 'Fjederens længdeændring', f: 'd10_SMALL',
        hv: r`Spidsen af stangen ved fjederen bevæger sig på en lille cirkelbue med radius $d$. Er vinklen lille, er buen næsten et lodret stykke, og dets længde er afstanden gange vinklen. Det er fjederens sammentrykning (eller strækning) $s$.`,
        s: r`$$s=d\,\theta=0{,}30\cdot«th|:4»=«s|mm:3»\ \text{mm}$$` },
      { h: 'Ekstra fjederkraft', f: 'd10_HOOKE',
        hv: r`En fjeder giver kraft i forhold til sin længdeændring. $k$ er stivheden (hvor mange newton pr. meter), og $s$ er ændringen fra ligevægt. Forspændingen i ligevægten tager vi ikke med her.`,
        s: r`$$F=k\,s=800\cdot«s|:4»=«F|N:3»\ \text{N}$$` },
      { h: 'Moment om O', f: 'd10_MOM',
        hv: r`Kraften virker lodret i afstanden $d$ fra O, så armen er netop $d$.`,
        s: r`$$M=F\,d=«F|N:3»\cdot0{,}30=«M|N·m:3»\ \text{N}\!\cdot\!\text{m}$$` },
      { h: 'Drejestivhed $K$', f: 'd10_KTOT',
        hv: r`$K$ fortæller, hvor mange newtonmeter fjederen giver pr. radian udsving. Sætter vi $s=d\theta$ og $F=ks$ ind i $M=Fd$, får vi $M=kd^2\,\theta$, altså $K=kd^2$.`,
        s: r`$$K=k\,d^2=800\cdot0{,}30^2=«K|N·m/rad:3»\ \text{N}\!\cdot\!\text{m/rad}$$`,
        n: r`Tjek: $K\cdot\theta=«K|:3»\cdot«th|:4»=«Kth|:3»\ \text{N}\!\cdot\!\text{m}$, og det er det samme som $M$. Bemærk, at afstanden indgår i <b>anden</b>: den virker både som arm for kraften og som længdeændring.` }] },

  /* ======================= 3 · LET · rotationssvingning ======================= */
  { lvl: 1, titel: 'Svingning af en drejeskive',
    tekst: [r`En skive har inertimomentet $I_O=0{,}50\ \text{kg}\!\cdot\!\text{m}^2$ om sin akse og holdes af fjedre, der tilsammen giver drejestivheden $K=180\ \text{N}\!\cdot\!\text{m/rad}$. Bevægelsesligningen for en lille vinkel $\theta$ er $I_O\ddot\theta+K\theta=0$.`,
            r`Find vinkelfrekvensen $\omega_n$, egenfrekvensen $f$ og egenperioden $\tau$.`],
    calc: function () { var I = 0.5, K = 180; var wn = Math.sqrt(K / I), tau = 2 * PI / wn; return { wn: wn, f: 1 / tau, tau: tau, c: K / I }; },
    svar: [{ k: 'wn', lbl: r`$\omega_n$`, u: 'rad/s' }, { k: 'f', lbl: r`$f$`, u: 'Hz' }, { k: 'tau', lbl: r`$\tau$`, u: 's' }],
    hint: 'En gynge: tung gynge og blød ophængning giver langsomme sving; let gynge og stiv ophængning giver hurtige.',
    los: [
      { h: 'Skriv ligningen på standardform', f: 'd10_OMEGA',
        hv: r`Standardformen for en fri udæmpet svingning er $\ddot\theta+\omega_n^2\theta=0$: vinkelacceleration plus et tal gange vinklen er nul. Vores ligning har $I_O$ foran $\ddot\theta$, så vi deler igennem med $I_O$.`,
        s: r`$$\ddot\theta+\frac{K}{I_O}\,\theta=0\quad\Rightarrow\quad\omega_n^2=\frac{K}{I_O}=\frac{180}{0{,}50}=«c|:4»\ \text{s}^{-2}$$`,
        r: 'Divider begge sider af ligningen med samme tal (I_O), så den ene faktor står alene.' },
      { h: r`Træk kvadratroden: $\omega_n$`,
        s: r`$$\omega_n=\sqrt{«c|:4»}=«wn|rad/s:3»\ \text{rad/s}$$`,
        r: 'Kvadratrod på begge sider fjerner "i anden". Tallet foran θ er altid ω_n i anden.' },
      { h: 'Periode og frekvens', f: ['d10_TAU', 'd10_FREK'],
        hv: r`Én hel svingning svarer til $2\pi$ radianer. Med vinkelfrekvensen $\omega_n$ rad pr. sekund tager det $2\pi/\omega_n$ sekunder: det er perioden $\tau$. Frekvensen er svingninger pr. sekund, altså $1/\tau$.`,
        s: r`$$\tau=\frac{2\pi}{\omega_n}=\frac{2\pi}{«wn|rad/s:3»}=«tau|s:3»\ \text{s},\qquad f=\frac1\tau=«f|Hz:3»\ \text{Hz}$$`,
        n: 'Tjek: ca. 3 svingninger i sekundet, rimeligt for en stiv fjeder og en let skive.' }] },

  /* ======================= 4 · MELLEM · energimetoden, én fjeder ======================= */
  { lvl: 2, titel: 'Energimetoden: én fjeder i enden',
    tekst: [r`En jævn, slank stang ($m=3{,}0\ \text{kg}$, $L=0{,}80\ \text{m}$) drejer frit om en vandret akse O i venstre ende. En fjeder ($k=1500\ \text{N/m}$) står lodret i højre ende. I ligevægt er stangen vandret. Små svingninger.`,
            r`Opstil energien, find $I_O$ og drejestivheden $K$, og find $\omega_n$ og $\tau$.`],
    fig: FIG_ENDE,
    calc: function () { var m = 3, L = 0.8, k = 1500; var IG = m * L * L / 12, IO = IG + m * (L / 2) * (L / 2), K = k * L * L, wn = Math.sqrt(K / IO); return { IG: IG, IO: IO, K: K, c: K / IO, wn: wn, tau: 2 * PI / wn }; },
    svar: [{ k: 'IO', lbl: r`$I_O$`, u: 'kg·m²' }, { k: 'K', lbl: r`$K$`, u: 'N·m/rad' }, { k: 'wn', lbl: r`$\omega_n$`, u: 'rad/s' }, { k: 'tau', lbl: r`$\tau$`, u: 's' }],
    hint: 'En klap på et hængsel med en fjeder i kanten. Energi går frem og tilbage mellem bevægelse og fjeder, og summen ændrer sig ikke.',
    los: [
      { h: 'Hvad er energien i systemet?',
        hv: r`Stangen drejer om O og svinger frem og tilbage. Der er ingen gnidning, så energien bevares: bevægelsesenergi i stangen plus potentiel energi i fjederen er konstant. Tyngden og fjederens forspænding i ligevægten går ud mod hinanden, så vi måler vinklen $\theta$ fra den vandrette ligevægt og kan lade dem ude af regningen.`,
        s: r`Det giver to led: $T$ (bevægelse) og $V$ (fjeder). Vi finder dem ét ad gangen.` },
      { h: r`Inertimoment $I_O$`, f: ['d10_ISTAV', 'd10_STEI'],
        hv: r`Stangen er slank og jævn, og aksen er i enden, så $d=L/2$ mellem G og O.`,
        s: r`$$I_O=\tfrac1{12}mL^2+m\left(\tfrac L2\right)^2=\tfrac13mL^2=\tfrac13\cdot3{,}0\cdot0{,}80^2=«IO|kg·m²:3»\ \text{kg}\!\cdot\!\text{m}^2$$`,
        r: r`$\tfrac1{12}+\tfrac14=\tfrac1{12}+\tfrac3{12}=\tfrac4{12}=\tfrac13$.` },
      { h: 'Kinetisk energi', f: 'd10_TROT',
        hv: r`Stangen drejer om en fast akse, så hele bevægelsen er rotation om O. $\dot\theta$ er vinkelhastigheden $\omega$.`,
        s: r`$$T=\tfrac12I_O\dot\theta^2$$` },
      { h: 'Fjederens energi', f: ['d10_SMALL', 'd10_FJEN'],
        hv: r`Fjederen sidder i afstanden $L$ fra O, så den ændrer længde med $s=L\theta$ (lille vinkel).`,
        s: r`$$V=\tfrac12k s^2=\tfrac12k(L\theta)^2=\tfrac12\,\underbrace{kL^2}_{K}\,\theta^2,\qquad K=1500\cdot0{,}80^2=«K|N·m/rad:3»\ \text{N}\!\cdot\!\text{m/rad}$$` },
      { h: 'Energien er konstant: differentiér', f: 'd10_TV',
        hv: r`$T+V$ er konstant i tiden, så dens tidsafledte er nul.`,
        s: r`$$\tfrac12I_O\dot\theta^2+\tfrac12K\theta^2=\text{konst.}\ \Rightarrow\ I_O\dot\theta\ddot\theta+K\theta\dot\theta=0\ \Rightarrow\ I_O\ddot\theta+K\theta=0$$`,
        r: r`Kædereglen: $\frac{d}{dt}\tfrac12\dot\theta^2=\dot\theta\ddot\theta$. Derefter forkortes $\dot\theta$ væk (det er ikke nul hele tiden).` },
      { h: 'Egenfrekvens og periode', f: ['d10_OMEGA', 'd10_TAU'],
        hv: r`Tallet foran $\theta$, når $\ddot\theta$ står alene, er $\omega_n^2$.`,
        s: r`$$\omega_n^2=\frac{K}{I_O}=\frac{«K|:4»}{«IO|:4»}=«c|:4»\ \text{s}^{-2}\ \Rightarrow\ \omega_n=«wn|rad/s:3»\ \text{rad/s},\quad\tau=\frac{2\pi}{\omega_n}=«tau|s:3»\ \text{s}$$`,
        n: r`Tjek: $\omega_n^2=\dfrac{kL^2}{\tfrac13mL^2}=3k/m$. $L$ forkorter ud, og kun $k$ og $m$ er tilbage.` }] },

  /* ======================= 5 · MELLEM · forskudt akse ======================= */
  { lvl: 2, titel: 'Aksen flyttes ind: Steiner og arm',
    tekst: [r`En jævn, slank stang ($m=2{,}4\ \text{kg}$, $L=1{,}2\ \text{m}$) drejer om en vandret akse O i afstanden $L/4$ fra venstre ende. Én fjeder ($k=900\ \text{N/m}$) står lodret under højre ende. I ligevægt er stangen vandret. Små svingninger.`,
            r`Find $I_O$, $K$, $\omega_n$ og $\tau$.`],
    fig: FIG_FORSKUDT,
    calc: function () { var m = 2.4, L = 1.2, k = 900; var d = L / 2 - L / 4; var IO = m * L * L / 12 + m * d * d, arm = 0.75 * L, K = k * arm * arm, wn = Math.sqrt(K / IO); return { d: d, IO: IO, arm: arm, K: K, c: K / IO, wn: wn, tau: 2 * PI / wn }; },
    svar: [{ k: 'IO', lbl: r`$I_O$`, u: 'kg·m²' }, { k: 'K', lbl: r`$K$`, u: 'N·m/rad' }, { k: 'wn', lbl: r`$\omega_n$`, u: 'rad/s' }, { k: 'tau', lbl: r`$\tau$`, u: 's' }],
    hint: 'Aksen er ikke længere i enden og ikke i midten. Hvor langt er der fra aksen til tyngdepunktet, og hvor langt til fjederen?',
    los: [
      { h: 'Afstand fra aksen til tyngdepunktet',
        hv: r`Stangens tyngdepunkt G ligger midt på stangen, $L/2$ fra venstre ende. Aksen O ligger $L/4$ fra venstre ende. Afstanden mellem dem er forskellen.`,
        s: r`$$d=\frac L2-\frac L4=\frac L4=«d|m:3»\ \text{m}$$` },
      { h: r`Inertimoment $I_O$`, f: ['d10_ISTAV', 'd10_STEI'],
        hv: r`Først $I_G$ om midten, så flyttes aksen med Steiner. Afstanden er $d=L/4$.`,
        s: r`$$I_O=\tfrac1{12}mL^2+m\left(\tfrac L4\right)^2=\left(\tfrac1{12}+\tfrac1{16}\right)mL^2=\tfrac7{48}mL^2=«IO|kg·m²:3»\ \text{kg}\!\cdot\!\text{m}^2$$`,
        r: r`Fællesnævner 48: $\tfrac1{12}=\tfrac4{48}$ og $\tfrac1{16}=\tfrac3{48}$, summen er $\tfrac7{48}$.` },
      { h: 'Fjederens arm og drejestivhed', f: ['d10_SMALL', 'd10_KTOT'],
        hv: r`Fjederen sidder under højre ende, $L-L/4=\tfrac34L$ fra aksen. Armen er målt fra <b>aksen</b>, ikke fra stangens ende.`,
        s: r`$$d_f=\tfrac34L=«arm|m:3»\ \text{m},\qquad K=k\,d_f^2=900\cdot«arm|:3»^2=«K|N·m/rad:3»\ \text{N}\!\cdot\!\text{m/rad}$$` },
      { h: 'Energi giver bevægelsesligningen', f: ['d10_TROT', 'd10_FJEN', 'd10_TV'],
        hv: r`Samme opskrift som før: $T=\tfrac12I_O\dot\theta^2$ og $V=\tfrac12K\theta^2$ med $s=d_f\theta$. Differentieres summen, fås $I_O\ddot\theta+K\theta=0$.`,
        s: r`$$I_O\ddot\theta+K\theta=0\ \Rightarrow\ \omega_n^2=\frac{K}{I_O}=\frac{«K|:4»}{«IO|:4»}=«c|:4»\ \text{s}^{-2}$$` },
      { h: 'Egenfrekvens og periode', f: 'd10_TAU',
        s: r`$$\omega_n=«wn|rad/s:3»\ \text{rad/s},\qquad\tau=\frac{2\pi}{\omega_n}=«tau|s:3»\ \text{s}$$`,
        n: r`Tjek: $\omega_n^2=\dfrac{\tfrac9{16}kL^2}{\tfrac7{48}mL^2}=\dfrac{27}{7}\dfrac km$. $L$ forkorter ud igen.` }] },

  /* ======================= 6 · MELLEM · Newton, to fjedre ======================= */
  { lvl: 2, titel: 'Newton: moment fra to fjedre',
    tekst: [r`En jævn, slank stang ($m=4{,}0\ \text{kg}$, $L=1{,}5\ \text{m}$) drejer om O i venstre ende. To ens fjedre ($k=500\ \text{N/m}$) står lodret under stangen, den ene på midten og den anden i højre ende. I ligevægt er stangen vandret. Stangen holdes i vinklen $\theta_0=2{,}0^\circ$ og slippes.`,
            r`Brug momentligningen om O. Find $K$, den begyndende vinkelacceleration $\alpha_0$ (størrelse) og $\omega_n$.`],
    fig: FIG_TO,
    calc: function () { var m = 4, L = 1.5, k = 500, th0 = 2 * PI / 180; var IO = m * L * L / 3, K = k * (L / 2) * (L / 2) + k * L * L, al = K * th0 / IO; return { th0: th0, IO: IO, Mm: k * (L / 2) * (L / 2) * th0, Mh: k * L * L * th0, K: K, Mtot: K * th0, al: al, c: K / IO, wn: Math.sqrt(K / IO) }; },
    svar: [{ k: 'K', lbl: r`$K$`, u: 'N·m/rad' }, { k: 'al', lbl: r`$\alpha_0$`, u: 'rad/s²' }, { k: 'wn', lbl: r`$\omega_n$`, u: 'rad/s' }],
    hint: 'Tegn kun de kræfter, der er ekstra i forhold til ligevægten. Resten (tyngde, forspænding, leje) giver intet moment om O.',
    los: [
      { h: 'Fritlegemediagram: hvilke kræfter giver moment om O?',
        hv: r`Stangen er frigjort fra O og fjedrene. Lejekraften i O har ingen arm om O, så den giver intet moment. Tyngden og fjedrenes forspænding holder stangen vandret i ligevægten og går ud mod hinanden, så de forsvinder. Tilbage er kun de <b>ekstra</b> fjederkræfter fra drejningen $\theta$: de skubber (eller trækker) altid stangen tilbage mod ligevægten.`,
        s: r`Ekstra kraft i midterfjederen: $F_m=k\,\tfrac L2\theta$. Ekstra kraft i højre fjeder: $F_h=k\,L\,\theta$. (Længdeændring = arm · θ.)`,
        r: r`Fjederen skal blive i den stilling, hvor længdeændringen er lille: $s\approx d\theta$ for små vinkler.` },
      { h: 'Moment af hver fjeder om O', f: ['d10_SMALL', 'd10_MOM'],
        hv: r`Hver kraft virker lodret i sin fjeders afstand fra O, så armen er netop afstanden. Begge momenter virker mod drejningen.`,
        s: r`$$M_m=F_m\cdot\tfrac L2=k\left(\tfrac L2\right)^2\theta,\qquad M_h=F_h\cdot L=kL^2\,\theta$$` },
      { h: 'Momentligning om O', f: 'd10_NEWT',
        hv: r`Stangen drejer om en fast akse, så momentet om O er lig inertimomentet gange vinkelaccelerationen. Fjedermomenterne er restituerende, så de får minus.`,
        s: r`$$-\left[k\left(\tfrac L2\right)^2+kL^2\right]\theta=I_O\ddot\theta\ \Rightarrow\ I_O\ddot\theta+K\theta=0,\quad K=\tfrac54kL^2=«K|N·m/rad:3»\ \text{N}\!\cdot\!\text{m/rad}$$`,
        r: r`$\left(\tfrac L2\right)^2=\tfrac{L^2}{4}$, så $\tfrac14+1=\tfrac54$.` },
      { h: r`Inertimoment om O og $\alpha_0$`, f: ['d10_ISTAV', 'd10_STEI'],
        hv: r`Aksen er i enden: $I_O=\tfrac13mL^2$. Begyndende vinkelacceleration fås af momentligningen med $\theta=\theta_0$ (vinklen i radianer: $\theta_0=«th0|:4»$ rad).`,
        s: r`$$I_O=\tfrac13\cdot4{,}0\cdot1{,}5^2=«IO|kg·m²:3»\ \text{kg}\!\cdot\!\text{m}^2,\qquad|\alpha_0|=\frac{K\theta_0}{I_O}=\frac{«K|:4»\cdot«th0|:4»}{«IO|:4»}=«al|rad/s²:3»\ \text{rad/s}^2$$` },
      { h: 'Egenfrekvens', f: 'd10_OMEGA',
        s: r`$$\omega_n=\sqrt{\frac{K}{I_O}}=\sqrt{«c|:4»}=«wn|rad/s:3»\ \text{rad/s}$$`,
        n: r`Tjek: $\omega_n^2=\dfrac{\tfrac54kL^2}{\tfrac13mL^2}=\dfrac{15}{4}\dfrac km$. Højre fjeder giver 4 af de 5 dele, fordi dens arm er dobbelt så lang.` }] },

  /* ======================= 7 · MELLEM · tre fjedre, stivhed ======================= */
  { lvl: 2, titel: 'Tre fjedre: hvem giver mest stivhed?',
    tekst: [r`En stang ($L=1{,}6\ \text{m}$) drejer om O i afstanden $L/4$ fra venstre ende. Tre ens fjedre ($k=250\ \text{N/m}$) sidder i venstre ende, på midten og i højre ende. I ligevægt er stangen vandret. Stangen drejes $\theta=1{,}5^\circ$.`,
            r`Find den samlede drejestivhed $K$, højre fjeders andel af $K$ (i procent) og det samlede tilbagedrejende moment $M$ om O.`],
    fig: FIG_TRE,
    calc: function () { var L = 1.6, k = 250, th = 1.5 * PI / 180; var a1 = L / 4, a2 = L / 4, a3 = 3 * L / 4; var K1 = k * a1 * a1, K2 = k * a2 * a2, K3 = k * a3 * a3, K = K1 + K2 + K3; return { a1: a1, a3: a3, K1: K1, K2: K2, K3: K3, th: th, K: K, andel: K3 / K, M: K * th }; },
    svar: [{ k: 'K', lbl: r`$K$`, u: 'N·m/rad' }, { k: 'andel', lbl: r`andel (højre fjeder)`, u: '%' }, { k: 'M', lbl: r`$M$`, u: 'N·m' }],
    hint: 'Armen står i anden. En fjeder, der er tre gange så langt væk, tæller ikke tre gange, men ni gange så meget.',
    los: [
      { h: 'Armene fra O til hver fjeder', f: 'd10_SMALL',
        hv: r`Aksen ligger $L/4$ fra venstre ende. Venstre fjeder sidder i selve enden, så der er $L/4$ til den. Midterfjederen sidder $L/2$ fra enden: $L/2-L/4=L/4$ til O (på den anden side). Højre fjeder sidder $L-L/4=3L/4$ fra O. For små vinkler er hver fjeders længdeændring arm gange $\theta$.`,
        s: r`$$d_1=\tfrac L4=«a1|m:3»\ \text{m},\quad d_2=\tfrac L4=«a1|m:3»\ \text{m},\quad d_3=\tfrac{3L}4=«a3|m:3»\ \text{m}$$` },
      { h: 'Bidrag fra hver fjeder', f: ['d10_FJEN', 'd10_KTOT'],
        hv: r`Fjederenergien er $\tfrac12k(d_i\theta)^2=\tfrac12(k d_i^2)\theta^2$. Hver fjeder bidrager derfor med $k\,d_i^2$ til $K$, og bidragene lægges sammen, fordi energierne lægges sammen.`,
        s: r`$$K_1=kd_1^2=«K1|N·m/rad:3»,\quad K_2=«K2|N·m/rad:3»,\quad K_3=kd_3^2=«K3|N·m/rad:3»\ \text{N}\!\cdot\!\text{m/rad}$$ $$K=K_1+K_2+K_3=«K|N·m/rad:3»\ \text{N}\!\cdot\!\text{m/rad}$$`,
        r: r`Fælles faktor: $K=kL^2\left(\tfrac1{16}+\tfrac1{16}+\tfrac9{16}\right)=\tfrac{11}{16}kL^2$.` },
      { h: 'Højre fjeders andel',
        s: r`$$\frac{K_3}{K}=\frac{«K3|:4»}{«K|:4»}=«andel|%:3»\ \%$$`,
        r: 'Andel = del divideret med helhed, ganget med 100 for procent.',
        n: r`Tjek: $\tfrac{9}{11}\approx82\ \%$. Højre fjeder dominerer, fordi armen står i anden.` },
      { h: 'Samlet moment', f: 'd10_MOM',
        hv: r`Det samlede tilbagedrejende moment om O er $K$ gange vinklen. Vinklen skal være i radianer: $\theta=«th|:4»$ rad.`,
        s: r`$$M=K\,\theta=«K|:4»\cdot«th|:4»=«M|N·m:3»\ \text{N}\!\cdot\!\text{m}$$`,
        n: 'Momentet skal være størrelsesordenen nogle få N·m for så lille en vinkel og så bløde fjedre.' }] },

  /* ======================= 8 · SVÆR · aksen i L/3 ======================= */
  { lvl: 3, titel: 'Tre fjedre, aksen i L/3',
    tekst: [r`En jævn, slank stang ($m=5{,}0\ \text{kg}$, $L=1{,}5\ \text{m}$) drejer frit om en vandret akse O i afstanden $L/3$ fra venstre ende. Tre ens fjedre ($k=1200\ \text{N/m}$) sidder i venstre ende, på midten og i højre ende. I ligevægt er stangen vandret. Små svingninger.`,
            r`Find $I_O$, $K$, $\omega_n$ og egenperioden $\tau$ (energimetoden).`],
    fig: FIG_TREL3,
    calc: function () { var m = 5, L = 1.5, k = 1200; var d = L / 2 - L / 3; var IO = m * L * L / 12 + m * d * d; var a1 = L / 3, a2 = L / 2 - L / 3, a3 = 2 * L / 3; var K = k * (a1 * a1 + a2 * a2 + a3 * a3); var wn = Math.sqrt(K / IO); return { d: d, IO: IO, a1: a1, a2: a2, a3: a3, K: K, c: K / IO, wn: wn, tau: 2 * PI / wn }; },
    svar: [{ k: 'IO', lbl: r`$I_O$`, u: 'kg·m²' }, { k: 'K', lbl: r`$K$`, u: 'N·m/rad' }, { k: 'wn', lbl: r`$\omega_n$`, u: 'rad/s' }, { k: 'tau', lbl: r`$\tau$`, u: 's' }],
    hint: 'Samme opskrift som til eksamen, men aksen sidder et andet sted. Mål alle afstande fra O, aldrig fra stangens ende.',
    los: [
      { h: 'Afstande fra O',
        hv: r`Alle arme måles fra aksen. Aksen er $L/3$ fra venstre ende, så venstre fjeder har armen $L/3$, midterfjederen ($L/2$ fra enden) har $L/2-L/3=L/6$, og højre fjeder har $L-L/3=2L/3$. Tyngdepunktet G er $L/2-L/3=L/6$ fra O.`,
        s: r`$$d_1=\tfrac L3=«a1|m:3»\ \text{m},\quad d_2=\tfrac L6=«a2|m:3»\ \text{m},\quad d_3=\tfrac{2L}3=«a3|m:3»\ \text{m},\quad d=\tfrac L6=«d|m:3»\ \text{m}$$` },
      { h: r`Inertimoment $I_O$`, f: ['d10_ISTAV', 'd10_STEI'],
        hv: r`Stangen er slank og jævn. Steiner flytter aksen fra G til O i afstanden $d=L/6$.`,
        s: r`$$I_O=\tfrac1{12}mL^2+m\left(\tfrac L6\right)^2=\left(\tfrac1{12}+\tfrac1{36}\right)mL^2=\tfrac19mL^2=«IO|kg·m²:3»\ \text{kg}\!\cdot\!\text{m}^2$$`,
        r: r`Fællesnævner 36: $\tfrac3{36}+\tfrac1{36}=\tfrac4{36}=\tfrac19$.` },
      { h: 'Energien', f: ['d10_TROT', 'd10_FJEN', 'd10_KTOT'],
        hv: r`Hver fjeder har længdeændringen $s_i=d_i\theta$ ($\theta$ målt fra den vandrette ligevægt, så tyngde og forspænding forsvinder).`,
        s: r`$$T=\tfrac12I_O\dot\theta^2,\qquad V=\tfrac12k\left(d_1^2+d_2^2+d_3^2\right)\theta^2=\tfrac12K\theta^2$$ $$K=k\left(\tfrac1{9}+\tfrac1{36}+\tfrac49\right)L^2=\tfrac{21}{36}kL^2=\tfrac7{12}kL^2=«K|N·m/rad:3»\ \text{N}\!\cdot\!\text{m/rad}$$`,
        r: r`Fællesnævner 36: $\tfrac4{36}+\tfrac1{36}+\tfrac{16}{36}=\tfrac{21}{36}$.` },
      { h: 'Differentiér energien', f: 'd10_TV',
        hv: r`$T+V$ er konstant, så den afledte er nul.`,
        s: r`$$I_O\dot\theta\ddot\theta+K\theta\dot\theta=0\ \Rightarrow\ I_O\ddot\theta+K\theta=0\ \Rightarrow\ \omega_n^2=\frac{K}{I_O}=\frac{«K|:4»}{«IO|:4»}=«c|:4»\ \text{s}^{-2}$$` },
      { h: 'Egenfrekvens og periode', f: ['d10_OMEGA', 'd10_TAU'],
        s: r`$$\omega_n=«wn|rad/s:3»\ \text{rad/s},\qquad\tau=\frac{2\pi}{\omega_n}=«tau|s:3»\ \text{s}$$`,
        n: r`Tjek: $\omega_n^2=\dfrac{\tfrac7{12}kL^2}{\tfrac19mL^2}=\dfrac{21}{4}\dfrac km$. $L$ forkorter ud. Tal i hånden: $5{,}25\cdot1200/5{,}0=1260$.` }] },

  /* ======================= 9 · SVÆR · omvendt opgave ======================= */
  { lvl: 3, titel: 'Omvendt: find fjederstivheden fra en målt periode',
    tekst: [r`En jævn, slank stang ($m=6{,}0\ \text{kg}$, $L=1{,}4\ \text{m}$) drejer om en akse O i afstanden $L/4$ fra venstre ende. Tre ens fjedre med ukendt stivhed $k$ sidder i venstre ende, på midten og i højre ende (som i opgave 7). I ligevægt er stangen vandret. Man måler egenperioden $\tau=0{,}25\ \text{s}$.`,
            r`Find $\omega_n$, fjederstivheden $k$ og den største kraft i højre fjeder, hvis stangen svinger med vinkelamplituden $\theta_0=2{,}0^\circ$.`],
    fig: FIG_TRE,
    calc: function () { var m = 6, L = 1.4, tau = 0.25, th0 = 2 * PI / 180; var wn = 2 * PI / tau, IO = 7 / 48 * m * L * L, Kfak = 11 / 16 * L * L; var k = wn * wn * IO / Kfak; var arm = 0.75 * L; return { wn: wn, IO: IO, Kfak: Kfak, c: wn * wn, k: k, th0: th0, arm: arm, s: arm * th0, F: k * arm * th0 }; },
    svar: [{ k: 'wn', lbl: r`$\omega_n$`, u: 'rad/s' }, { k: 'k', lbl: r`$k$`, u: 'N/m' }, { k: 'F', lbl: r`$F_{\max}$ (højre fjeder)`, u: 'N' }],
    hint: 'Samme ligning som før, men læst baglæns: perioden giver ω_n, og ω_n i anden er K/I_O, hvoraf k kan isoleres.',
    los: [
      { h: 'Fra periode til vinkelfrekvens', f: 'd10_TAU',
        hv: r`Perioden er målt, så vi starter bagfra. $\tau=2\pi/\omega_n$ kan vendes om til $\omega_n=2\pi/\tau$.`,
        s: r`$$\omega_n=\frac{2\pi}{\tau}=\frac{2\pi}{0{,}25}=«wn|rad/s:4»\ \text{rad/s}\ \Rightarrow\ \omega_n^2=«c|:4»\ \text{s}^{-2}$$`,
        r: 'Isolér ω_n: gang begge sider med ω_n og divider med τ.' },
      { h: r`Inertimoment og stivhed udtrykt med $k$`, f: ['d10_STEI', 'd10_KTOT'],
        hv: r`Geometrien er den samme som i opgave 7 og eksamensopgaven: aksen $L/4$ fra venstre ende, arme $L/4$, $L/4$ og $3L/4$. Derfor $I_O=\tfrac7{48}mL^2$ og $K=\tfrac{11}{16}kL^2$.`,
        s: r`$$I_O=\tfrac7{48}\cdot6{,}0\cdot1{,}4^2=«IO|kg·m²:3»\ \text{kg}\!\cdot\!\text{m}^2,\qquad K=\tfrac{11}{16}\,L^2\,k=«Kfak|m²:4»\,k$$`,
        r: r`$I_O$ regnes med tal, men $K$ beholder $k$ som ubekendt: $K=0{,}6875\cdot1{,}96\,k$.` },
      { h: r`Isolér $k$ fra $\omega_n^2=K/I_O$`, f: 'd10_OMEGA',
        hv: r`Bevægelsesligningen er $I_O\ddot\theta+K\theta=0$, så $\omega_n^2=K/I_O$. Vi kender $\omega_n$ og $I_O$, og $K$ indeholder den ukendte $k$.`,
        s: r`$$\omega_n^2=\frac{«Kfak|:4»\,k}{I_O}\ \Rightarrow\ k=\frac{\omega_n^2\,I_O}{\tfrac{11}{16}L^2}=\frac{«c|:4»\cdot«IO|:4»}{«Kfak|:4»}=«k|N/m:3»\ \text{N/m}$$`,
        r: 'Gang begge sider med I_O, og divider med tallet foran k.',
        n: r`Tjek: samme ligning som $\omega_n^2=\tfrac{33}{7}\tfrac km$, dvs. $k=\tfrac7{33}m\omega_n^2$.` },
      { h: 'Største kraft i højre fjeder', f: ['d10_SMALL', 'd10_HOOKE'],
        hv: r`Udsvinget er størst, når $\theta=\theta_0$ (vinklen i radianer: $«th0|:4»$ rad). Højre fjeder er $3L/4=«arm|m:3»\ \text{m}$ fra O.`,
        s: r`$$s=d_3\theta_0=«arm|:3»\cdot«th0|:4»=«s|mm:3»\ \text{mm},\qquad F_{\max}=k\,s=«k|:4»\cdot«s|:4»=«F|N:3»\ \text{N}$$`,
        n: 'Kraften er den ekstra kraft ud over forspændingen i ligevægten.' }] },

  /* ======================= 10 · EKSAMENS-TVILLING ======================= */
  { lvl: 3, eks: true, titel: 'Eksamens-tvilling: stang med tre fjedre',
    tekst: [r`En jævn, slank stang med længden $L=1{,}2\ \text{m}$ og massen $m=4{,}0\ \text{kg}$ drejer frit om en vandret akse O i afstanden $L/4$ fra venstre ende. Tre ens fjedre med stivheden $k=600\ \text{N/m}$ sidder i venstre ende, på midten og i højre ende. I ligevægt er stangen vandret. Små svingninger.`,
            r`a) Opstil bevægelsesligningen med energimetoden. b) Opstil den med et fritlegemediagram (Newton). c) Find egenperioden. Find tallene $I_O$, $K$, $\omega_n^2$ (tallet foran $\theta$ i ligningen $\ddot\theta+\omega_n^2\theta=0$), $\omega_n$, $\tau$ og forholdet $\tau/\sqrt{m/k}$.`],
    fig: FIG_TRE,
    calc: function () { var m = 4, L = 1.2, k = 600; var IO = 7 / 48 * m * L * L, K = 11 / 16 * k * L * L, c = K / IO, wn = Math.sqrt(c), tau = 2 * PI / wn; return { a1: L / 4, a3: 3 * L / 4, IO: IO, K: K, c: c, wn: wn, tau: tau, fak: tau / Math.sqrt(m / k), mk: Math.sqrt(m / k) }; },
    svar: [{ k: 'IO', lbl: r`$I_O$`, u: 'kg·m²' }, { k: 'K', lbl: r`$K$`, u: 'N·m/rad' }, { k: 'c', lbl: r`$\omega_n^2$ (i s$^{-2}$)`, u: '' }, { k: 'wn', lbl: r`$\omega_n$`, u: 'rad/s' }, { k: 'tau', lbl: r`$\tau$`, u: 's' }, { k: 'fak', lbl: r`$\tau/\sqrt{m/k}$`, u: '' }],
    hint: 'To veje til samme ligning: energien (kinetisk plus fjeder er konstant) og momentet om O. Fjederen længst væk dominerer, fordi armen står i anden.',
    los: [
      { h: 'Armene fra O', f: 'd10_SMALL',
        hv: r`Aksen er $L/4$ fra venstre ende. Venstre fjeder: $L/4$ til O. Midterfjeder ($L/2$ fra enden): $L/2-L/4=L/4$ på den anden side af O. Højre fjeder: $L-L/4=3L/4$. Fjedrene er ens og ligger i ligevægt udstrakte, så vi regner kun med det ekstra fra drejningen $\theta$ målt fra den vandrette ligevægt. Tyngde og forspænding går ud mod hinanden og tæller ikke.`,
        s: r`$$s_1=\tfrac L4\theta,\quad s_2=\tfrac L4\theta,\quad s_3=\tfrac{3L}4\theta,\qquad\tfrac L4=«a1|m:3»\ \text{m},\ \tfrac{3L}4=«a3|m:3»\ \text{m}$$` },
      { h: r`Inertimoment $I_O$`, f: ['d10_ISTAV', 'd10_STEI'],
        hv: r`G ligger $L/2-L/4=L/4$ fra O, så Steiner-leddet er $m(L/4)^2$.`,
        s: r`$$I_O=\tfrac1{12}mL^2+m\left(\tfrac L4\right)^2=\left(\tfrac4{48}+\tfrac3{48}\right)mL^2=\tfrac7{48}mL^2=«IO|kg·m²:3»\ \text{kg}\!\cdot\!\text{m}^2$$` },
      { h: '(a) Energimetoden: opstil T og V', f: ['d10_TROT', 'd10_FJEN', 'd10_TV'],
        hv: r`Der er ingen gnidning, så $T+V$ er konstant. $T$ er rotationsenergi om O, $V$ er summen af de tre fjederenergier (tyngde og forspænding er trukket fra, når $\theta$ måles fra ligevægten).`,
        s: r`$$T=\tfrac12I_O\dot\theta^2,\qquad V=\tfrac12k\left(\tfrac L4\theta\right)^2+\tfrac12k\left(\tfrac L4\theta\right)^2+\tfrac12k\left(\tfrac{3L}4\theta\right)^2=\tfrac12\cdot\tfrac{11}{16}kL^2\,\theta^2$$`,
        r: r`$\tfrac1{16}+\tfrac1{16}+\tfrac9{16}=\tfrac{11}{16}$. Armen i anden: $(3L/4)^2=\tfrac9{16}L^2$.` },
      { h: '(a) Differentiér og forkort', f: 'd10_TV',
        s: r`$$\tfrac12I_O\dot\theta^2+\tfrac12K\theta^2=\text{konst.}\ \Rightarrow\ I_O\ddot\theta+K\theta=0,\qquad K=\tfrac{11}{16}kL^2=«K|N·m/rad:3»\ \text{N}\!\cdot\!\text{m/rad}$$ $$\tfrac7{48}mL^2\,\ddot\theta+\tfrac{11}{16}kL^2\,\theta=0$$`,
        r: r`Kædereglen på $\dot\theta^2$ giver $2\dot\theta\ddot\theta$, og $\dot\theta$ forkortes væk.` },
      { h: '(b) Newton: fritlegemediagram og moment om O', f: ['d10_NEWT', 'd10_MOM'],
        hv: r`Frisæt stangen. Lejekræfterne i O har ingen arm. Tyngden og forspændingen går ud mod hinanden i ligevægten. Kun de ekstra fjederkræfter $F_i=k\,d_i\theta$ giver moment, og de virker alle tilbagedrejende (venstre fjeder sidder på den anden side af O, men stangen drejer dér den modsatte vej, så også dens moment er restituerende).`,
        s: r`$$\sum M_O=-k\tfrac L4\theta\cdot\tfrac L4-k\tfrac L4\theta\cdot\tfrac L4-k\tfrac{3L}4\theta\cdot\tfrac{3L}4=I_O\ddot\theta$$ $$-\tfrac{11}{16}kL^2\theta=\tfrac7{48}mL^2\ddot\theta\ \Rightarrow\ \tfrac7{48}mL^2\ddot\theta+\tfrac{11}{16}kL^2\theta=0$$`,
        n: 'Samme ligning som med energimetoden. To uafhængige veje, ét resultat: det er et godt tjek.' },
      { h: '(c) Egenfrekvens', f: 'd10_OMEGA',
        hv: r`Divider ligningen med tallet foran $\ddot\theta$, så $\ddot\theta$ står alene. Tallet foran $\theta$ er så $\omega_n^2$. $L^2$ forkorter ud.`,
        s: r`$$\ddot\theta+\underbrace{\frac{\tfrac{11}{16}k}{\tfrac7{48}m}}_{\omega_n^2}\theta=0,\qquad\omega_n^2=\frac{33}{7}\frac km=\frac{«K|:4»}{«IO|:4»}=«c|:4»\ \text{s}^{-2}$$ $$\omega_n=\sqrt{\tfrac{33}7}\sqrt{\tfrac km}=«wn|rad/s:4»\ \text{rad/s}$$`,
        r: r`Brøk i brøk: $\dfrac{11/16}{7/48}=\dfrac{11}{16}\cdot\dfrac{48}{7}=\dfrac{33}{7}$.` },
      { h: '(c) Egenperioden', f: 'd10_TAU',
        s: r`$$\tau=\frac{2\pi}{\omega_n}=\frac{2\pi}{\sqrt{33/7}}\sqrt{\frac mk}=«fak|:4»\cdot\sqrt{\frac mk}$$ Med tal: $\sqrt{m/k}=\sqrt{4{,}0/600}=«mk|:4»\ \text{s}$, så $$\tau=«tau|s:4»\ \text{s}$$`,
        n: r`Tjek: $2\pi/\sqrt{33/7}=2{,}89$, og det er præcis eksamensfacit $\tau=2{,}89\sqrt{m/k}$. Enheden $\sqrt{\text{kg}/(\text{N/m})}=\text{s}$ passer.` }] }
  ]
};
})();
