/* tema06.js · MEM1 tema 6: Kraftskruer (løftemoment, sænkemoment, selvlåsning, virkningsgrad). 10 opgaver (3 let, 4 mellem, 3 svær), nr. 10 er eksamens-tvilling. */
(function () {
'use strict';
var r = String.raw, PI = Math.PI;
var D2R = PI / 180;

/* Kraftskrue med gevindvinkel: W last, dm middeldiameter, l stigning (lead), mu gevindfriktion, o.thn (rad), o.rcmuc (m) = r_c·mu_c i kraven.
   Alt i SI. Ts er sænkemomentet regnet POSITIVT, når man selv skal dreje for at sænke (bogens T_l har modsat fortegn). */
function K(W, dm, l, mu, o) {
  o = o || {};
  var thn = o.thn || 0, rcmuc = o.rcmuc || 0;
  var ta = l / (PI * dm), c = Math.cos(thn);
  var Tg = W * (dm / 2) * (c * ta + mu) / (c - mu * ta);
  var Tc = W * rcmuc;
  var T = Tg + Tc;
  var Ts = W * ((dm / 2) * (mu - c * ta) / (c + mu * ta) + rcmuc);
  return { ta: ta, a: Math.atan(ta), alpha: Math.atan(ta) / D2R, T0: W * (dm / 2) * ta, Tg: Tg, Tc: Tc, T: T, Ts: Ts, e: W * l / (2 * PI * T), rho: Math.atan(mu) / D2R };
}

/* figur: ét gevindomløb foldet ud til en kile (skråplan) */
var FIG_KILE = '<svg viewBox="0 0 560 260" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">'
  + '<defs><marker id="m6pil" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#5a6b7d"/></marker>'
  + '<marker id="m6pilr" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#d63a3a"/></marker></defs>'
  + '<polygon points="60,200 480,200 480,120" fill="#eef6fc" stroke="#14202d" stroke-width="2"/>'
  + '<path d="M120,200 A60,60 0 0 0 117,187" fill="none" stroke="#14202d" stroke-width="1.5"/>'
  + '<text x="128" y="193" font-size="15" fill="#14202d">α</text>'
  + '<line x1="60" y1="225" x2="480" y2="225" stroke="#5a6b7d" stroke-width="1" marker-start="url(#m6pil)" marker-end="url(#m6pil)"/>'
  + '<text x="270" y="248" font-size="15" text-anchor="middle" fill="#5a6b7d">π·dₘ (omkredsen ved middeldiameteren, én omgang)</text>'
  + '<line x1="505" y1="200" x2="505" y2="120" stroke="#5a6b7d" stroke-width="1" marker-start="url(#m6pil)" marker-end="url(#m6pil)"/>'
  + '<text x="515" y="165" font-size="15" fill="#5a6b7d">l</text>'
  + '<text x="230" y="150" font-size="14" fill="#14202d" transform="rotate(-10 230 150)">gevindet = skråplan</text>'
  + '</svg>';

/* figur: klods på skråplan ved løft (W, P, N, friktion) */
var FIG_KLODS = '<svg viewBox="0 0 560 260" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">'
  + '<defs><marker id="m6kr" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#d63a3a"/></marker></defs>'
  + '<polygon points="40,230 500,230 500,60" fill="#eef6fc" stroke="#14202d" stroke-width="2"/>'
  + '<g transform="translate(290,137.5) rotate(-20)"><rect x="-32" y="-44" width="64" height="44" fill="#f6f9fc" stroke="#14202d" stroke-width="2"/></g>'
  + '<line x1="284" y1="115" x2="284" y2="185" stroke="#d63a3a" stroke-width="2.5" marker-end="url(#m6kr)"/><text x="290" y="190" font-size="16" fill="#d63a3a">W</text>'
  + '<line x1="190" y1="118" x2="250" y2="118" stroke="#d63a3a" stroke-width="2.5" marker-end="url(#m6kr)"/><text x="196" y="110" font-size="16" fill="#d63a3a">P</text>'
  + '<line x1="290" y1="137.5" x2="312" y2="82" stroke="#d63a3a" stroke-width="2.5" marker-end="url(#m6kr)"/><text x="318" y="86" font-size="16" fill="#d63a3a">N</text>'
  + '<line x1="290" y1="137.5" x2="242" y2="155" stroke="#d63a3a" stroke-width="2.5" marker-end="url(#m6kr)"/><text x="236" y="188" text-anchor="end" font-size="16" fill="#d63a3a">μN</text>'
  + '<path d="M120,230 A80,80 0 0 0 118,220" fill="none" stroke="#14202d" stroke-width="1.5"/><text x="128" y="223" font-size="15" fill="#14202d">α</text>'
  + '<text x="340" y="215" font-size="14" fill="#5a6b7d">møtrik og last = klods</text>'
  + '</svg>';

/* figur: håndtag */
var FIG_HAANDTAG = '<svg viewBox="0 0 560 260" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">'
  + '<defs><marker id="m6hp" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#5a6b7d"/></marker>'
  + '<marker id="m6hr" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#d63a3a"/></marker></defs>'
  + '<circle cx="110" cy="130" r="30" fill="#eef6fc" stroke="#14202d" stroke-width="2"/><circle cx="110" cy="130" r="4" fill="#14202d"/>'
  + '<line x1="110" y1="130" x2="460" y2="130" stroke="#14202d" stroke-width="8" stroke-linecap="round"/>'
  + '<line x1="450" y1="125" x2="450" y2="60" stroke="#d63a3a" stroke-width="3" marker-end="url(#m6hr)"/><text x="462" y="85" font-size="16" fill="#d63a3a">F</text>'
  + '<line x1="110" y1="168" x2="450" y2="168" stroke="#5a6b7d" stroke-width="1" marker-start="url(#m6hp)" marker-end="url(#m6hp)"/>'
  + '<text x="280" y="192" font-size="15" text-anchor="middle" fill="#5a6b7d">L (armen: fra skruens akse til hånden)</text>'
  + '<text x="110" y="225" font-size="14" text-anchor="middle" fill="#14202d">skruen set oppefra</text>'
  + '</svg>';

/* formler brugt i løsningerne: [tex, navn, bogreference]. Bogen kalder middeldiameteren d_p; eksamensspørgsmålet d_m (samme størrelse). */
Object.assign(FORM, {
  m6_L:     [r`l=m\,p`, 'Stigning (lead) = antal løb gange delingen', '(16.4) s. 451'],
  m6_ALFA:  [r`\alpha=\tan^{-1}\!\left(\dfrac{l}{\pi d_m}\right)\ \Leftrightarrow\ \tan\alpha=\dfrac{l}{\pi d_m}`, 'Gevindets stigningsvinkel', '(16.3) s. 450'],
  m6_THN:   [r`\theta_n=\tan^{-1}\!\left[\cos\alpha\,\tan\!\left(\dfrac{\beta}{2}\right)\right]`, 'Flankevinklen i normalplanet (trapezgevind)', '(16.6) s. 451'],
  m6_IDEAL: [r`P=W\tan\alpha,\qquad T_0=W\,\dfrac{d_m}{2}\tan\alpha`, 'Friktionsfrit løft (formel (16.10) med μ = 0)', '(16.10) med μ=0, s. 451'],
  m6_VER:   [r`P_n\cos\theta_n\cos\alpha=\mu P_n\sin\alpha+W`, 'Lodret ligevægt for møtrikken ved løft (P_n er normalkraften)', '(16.7) s. 451'],
  m6_NORM:  [r`P_n=\dfrac{W}{\cos\theta_n\cos\alpha-\mu\sin\alpha}`, 'Normalkraften på gevindflanken ved løft', '(16.8) s. 451'],
  m6_MOM:   [r`T=P_n\,\dfrac{d_m}{2}\left(\cos\theta_n\sin\alpha+\mu\cos\alpha\right)+r_c\mu_cW`, 'Løftemoment ud fra normalkraften (sidste led er kravefriktionen)', '(16.9) s. 451'],
  m6_TR:    [r`T=W\left[\dfrac{(d_m/2)\left(\cos\theta_n\tan\alpha+\mu\right)}{\cos\theta_n-\mu\tan\alpha}+r_c\mu_c\right]`, 'Løftemoment (firkantgevind: θ_n = 0, så cos θ_n = 1)', '(16.10) s. 451'],
  m6_TS:    [r`T_l=-W\left[\dfrac{(d_m/2)\left(\mu-\cos\theta_n\tan\alpha\right)}{\cos\theta_n+\mu\tan\alpha}+r_c\mu_c\right]`, 'Sænkemoment (bogens fortegn: negativt = du skal selv dreje)', '(16.13) s. 452'],
  m6_E:     [r`e=\dfrac{Wl}{2\pi T}\times100\,\%`, 'Virkningsgrad: nyttigt arbejde pr. tilført arbejde', '(16.14) s. 452'],
  m6_LAAS:  [r`\mu>\cos\theta_n\tan\alpha=\dfrac{l\cos\theta_n}{\pi d_m}`, 'Betingelse for selvlåsning', '(16.15) s. 453']
});

TEMA[5] = {
  kort: 'Kraftskrue',
  titel: 'Kraftskruer: løft, sænk og selvlåsning',
  under: 'Et gevind er et skråplan med friktion: løftemoment, sænkemoment, selvlåsning og virkningsgrad for firkant- og trapezgevind.',
  formler: [
    [r`l=m\,p,\qquad \tan\alpha=\dfrac{l}{\pi d_m}`, 'Stigning og stigningsvinkel (m = antal løb)'],
    [r`T=W\,\dfrac{d_m}{2}\cdot\dfrac{\tan\alpha+\mu}{1-\mu\tan\alpha}\;\big(+\,r_c\mu_cW\big)`, 'Løftemoment, firkantgevind (valgfri kravefriktion)'],
    [r`T_s=W\,\dfrac{d_m}{2}\cdot\dfrac{\mu-\tan\alpha}{1+\mu\tan\alpha}`, 'Sænkemoment (positivt: du skal selv dreje)'],
    [r`\mu>\tan\alpha\quad(\rho>\alpha)`, 'Selvlåsning: friktionen er større end hældningen'],
    [r`e=\dfrac{Wl}{2\pi T}`, 'Virkningsgrad (selvlåsende firkantskrue: e < 50 %)'],
    [r`\theta_n=\tan^{-1}\!\left[\cos\alpha\tan\tfrac{\beta}{2}\right]`, 'Trapezgevind: cos θ_n i stedet for 1 i alle formler']],
  opg: [

/* ---------------------------------------------------------------- 1 */
{ lvl: 1, titel: 'Vindeltrappen: stigning og stigningsvinkel',
  tekst: [r`Et gevind på en kraftskrue har <b>to løb</b> ($m=2$), delingen $p=3\ \text{mm}$ og middeldiameteren $d_m=24\ \text{mm}$ (bogen kalder den $d_p$).`,
          r`Hvor langt flytter møtrikken sig pr. omdrejning (stigningen $l$), og hvor stor er stigningsvinklen $\alpha$?`],
  fig: FIG_KILE,
  calc: function () { var l = 2 * 3e-3, dm = 24e-3, omk = PI * dm, ta = l / omk; return { l: l, omk: omk, ta: ta, alpha: Math.atan(ta) / D2R }; },
  svar: [{ k: 'l', lbl: r`$l$`, u: 'mm' }, { k: 'alpha', lbl: r`$\alpha$`, u: '°' }],
  hint: 'Tænk på en vindeltrappe: du går én omgang rundt og kommer op i en bestemt højde. Foldet ud er trappen en skråning.',
  los: [
    { h: 'Hvor højt kommer møtrikken pr. omgang?', f: 'm6_L',
      hv: r`Tænk på en vindeltrappe i et tårn. Har den to trapper flettet ind i hinanden (to løb), så kommer du dobbelt så højt op pr. omgang, som afstanden mellem nabotrin viser. Sådan er det også med gevind: $p$ er afstanden mellem to nabogevind, $m$ er antal løb, og $l$ er det, møtrikken faktisk flytter sig, når skruen drejes én gang rundt. Her bruger vi $d_m$ for middeldiameteren (bogen skriver $d_p$, det er den samme størrelse).`,
      s: r`$$l=m\,p=2\cdot3\ \text{mm}=«l|mm:3»\ \text{mm}$$`,
      r: 'Gange: to løb betyder dobbelt så meget pr. omgang.' },
    { h: 'Fold ét omløb ud til en kile', f: 'm6_ALFA',
      hv: r`Skær ét omløb af gevindet over og rul det ud på et bord. Grundlinjen er omkredsen på middeldiameteren, $\pi d_m$, og højden er stigningen $l$. Det er en retvinklet trekant, og vinklen i bunden er stigningsvinklen $\alpha$. Tangens til en vinkel er modstående katete delt med hosliggende katete, så $\tan\alpha=l/(\pi d_m)$.`,
      s: r`Omkreds: $\pi d_m=\pi\cdot24=«omk|mm:4»\ \text{mm}$. $$\tan\alpha=\frac{l}{\pi d_m}=\frac{«l|mm:3»}{«omk|mm:4»}=«ta:3»,\qquad \alpha=\tan^{-1}(«ta:3»)=«alpha|°:3»^\circ$$`,
      r: r`Invers tangens ($\tan^{-1}$) er den vinkel, hvis tangens er brøken. Lommeregneren skal stå i grader (DEG).`,
      n: 'Tjek: gevindvinkler er små, typisk 2 til 10 grader. Skråningen er meget flad. Det er derfor, en lille kraft kan løfte en stor last.' }] },

/* ---------------------------------------------------------------- 2 */
{ lvl: 1, titel: 'Skruetvingen uden friktion',
  tekst: [r`Et gevind i en skruetvinge er enkeltløbet med $d_m=14\ \text{mm}$ og $l=p=2\ \text{mm}$. Skruen presser med lasten $W=4\ \text{kN}$. Se her bort fra friktion ($\mu=0$).`,
          r`Hvor stor er den vandrette kraft $P$ ved middelradius, og hvilket moment $T_0$ skal man dreje med?`],
  fig: FIG_KILE,
  calc: function () { var W = 4e3, dm = 14e-3, l = 2e-3, ta = l / (PI * dm), P = W * ta, T0 = P * dm / 2; return { ta: ta, P: P, T0: T0, rm: dm / 2 }; },
  svar: [{ k: 'P', lbl: r`$P$`, u: 'N' }, { k: 'T0', lbl: r`$T_0$`, u: 'N·m' }],
  hint: 'Skub en tung kasse op ad en glat rampe: jo fladere rampe, jo mindre kraft. Uden friktion er kraften W gange rampens hældning.',
  los: [
    { h: 'Hældningen af gevindets kile', f: 'm6_ALFA',
      hv: r`Gevindet er et skråplan, når ét omløb er foldet ud. Hældningen $\tan\alpha$ er stigningen delt med omkredsen.`,
      s: r`$$\tan\alpha=\frac{l}{\pi d_m}=\frac{2}{\pi\cdot14}=«ta:3»$$`,
      r: 'Mål i samme enhed i tæller og nævner (her mm), så forsvinder enheden.' },
    { h: 'Kraften ved middelradius uden friktion', f: 'm6_IDEAL',
      hv: r`Uden friktion er der kun tre kræfter på klodsen: lasten $W$ nedad, den vandrette kraft $P$ og normalkraften $N$ vinkelret på planet. De tre kræfter danner en lukket retvinklet kraftstrekant, hvor $P/W=\tan\alpha$ (samme trekant som kilen). Det er bogens (16.10) med $\mu=0$.`,
      s: r`$$P=W\tan\alpha=4000\cdot«ta:3»=«P|N:3»\ \text{N}$$`,
      r: 'Isolér P: gang begge sider af P/W = tan α med W.',
      n: 'Tjek: ca. 180 N løfter 400 kg. Så fladt er skråplanet.' },
    { h: 'Fra kraft til moment',
      hv: r`Kraften $P$ virker i omkredsretningen ved middelradius $d_m/2$. Et moment er kraft gange arm, så $T_0=P\cdot d_m/2$.`,
      s: r`$d_m/2=7\ \text{mm}=0{,}007\ \text{m}$. $$T_0=P\cdot\frac{d_m}{2}=«P|N:3»\cdot0{,}007\ \text{m}=«T0|N·m:3»\ \text{N·m}$$`,
      r: 'Enhedsomregning: 1 mm = 0,001 m, så 7 mm = 0,007 m, og N·m er SI-enheden for moment.',
      n: r`Tjek med genvejen $T_0=Wl/(2\pi)=4000\cdot0{,}002/(2\pi)=«T0|N·m:3»\ \text{N·m}$. Samme tal, fordi $\tan\alpha\cdot d_m/2=l/(2\pi)$.` }] },

/* ---------------------------------------------------------------- 3 */
{ lvl: 1, titel: 'Bliver lasten hængende? Selvlåsning',
  tekst: [r`Spindlen i en skruestik har enkeltløbet gevind med $d_m=24\ \text{mm}$, $l=p=3{,}5\ \text{mm}$ og gevindfriktionen $\mu=0{,}12$.`,
          r`Find stigningsvinklen $\alpha$ og friktionsvinklen $\rho$ (defineret ved $\tan\rho=\mu$). Er skruen selvlåsende?`],
  fig: FIG_KILE,
  calc: function () { var dm = 24e-3, l = 3.5e-3, mu = 0.12, ta = l / (PI * dm); return { ta: ta, alpha: Math.atan(ta) / D2R, mu: mu, rho: Math.atan(mu) / D2R }; },
  svar: [{ k: 'alpha', lbl: r`$\alpha$`, u: '°' }, { k: 'rho', lbl: r`$\rho$`, u: '°' }],
  hint: 'Parker en bil på en bakke med håndbremsen på. Den bliver stående, hvis bakken er flad nok i forhold til, hvor godt dæk og asfalt griber.',
  los: [
    { h: 'Stigningsvinklen', f: 'm6_ALFA',
      hv: r`Selvlåsning er et spørgsmål om, hvem der vinder: hældningen (lasten vil glide ned) eller friktionen (gevindet holder fast). Først skal hældningen findes, og det er gevindets stigningsvinkel.`,
      s: r`$$\tan\alpha=\frac{l}{\pi d_m}=\frac{3{,}5}{\pi\cdot24}=«ta:3»,\qquad\alpha=«alpha|°:3»^\circ$$`,
      r: 'Invers tangens, lommeregner i grader.' },
    { h: 'Friktionsvinklen', f: 'm6_LAAS',
      hv: r`Friktionskoefficienten er tangens til en vinkel: $\mu=\tan\rho$. Det er den hældning, hvor en klods lige netop begynder at glide af sig selv. Bogens betingelse (16.15) siger, at skruen er selvlåsende, når $\mu>\tan\alpha$. Det er det samme som $\rho>\alpha$: friktionens glidegrænse er stejlere end gevindets hældning.`,
      s: r`$$\rho=\tan^{-1}(\mu)=\tan^{-1}(0{,}12)=«rho|°:3»^\circ$$`,
      r: 'Tangens og invers tangens ophæver hinanden: tan(tan⁻¹ μ) = μ.' },
    { h: 'Konklusion',
      s: r`$\mu=0{,}12>\tan\alpha=«ta:3»$, og $\rho=«rho|°:3»^\circ>\alpha=«alpha|°:3»^\circ$. Skruen er derfor <b>selvlåsende</b>: slipper du håndtaget, bliver lasten stående.`,
      n: 'Det er derfor, en skruestik holder stykket, selv når du slipper skruen.' }] },

/* ---------------------------------------------------------------- 4 */
{ lvl: 2, titel: 'Løftemomentet med friktion (skruestik)',
  tekst: [r`En skruestik har enkeltløbet firkantgevind med $d_m=18\ \text{mm}$, $l=p=3\ \text{mm}$ og $\mu=0{,}14$. Den skal give spændekraften (lasten) $W=12\ \text{kN}$. Der er ingen kravefriktion.`,
          r`Find momentet $T$ til at dreje skruen, og hvor stor en del af $T$ der går til friktion.`],
  fig: FIG_KLODS,
  calc: function () {
    var W = 12e3, dm = 18e-3, l = 3e-3, mu = 0.14, k = K(W, dm, l, mu), ca = Math.cos(k.a), sa = Math.sin(k.a);
    var N = W / (ca - mu * sa); return { ta: k.ta, alpha: k.alpha, ca: ca, sa: sa, N: N, T: N * (dm / 2) * (sa + mu * ca), T0: k.T0, fr: 1 - k.T0 / k.T, Tk: k.T };
  },
  svar: [{ k: 'T', lbl: r`$T$`, u: 'N·m' }, { k: 'fr', lbl: 'friktionens andel af $T$', u: '%' }],
  hint: 'Når du skubber en kasse op ad en rampe, peger friktionen ned ad rampen og hjælper ikke. Den koster ekstra kraft.',
  los: [
    { h: 'Stigningsvinklen', f: 'm6_ALFA',
      hv: r`Skruen er et skråplan, og vi skal først kende dets vinkel.`,
      s: r`$$\tan\alpha=\frac{l}{\pi d_m}=\frac{3}{\pi\cdot18}=«ta:3»,\qquad\alpha=«alpha|°:3»^\circ$$` },
    { h: 'Normalkraften ud fra lodret ligevægt', f: ['m6_VER', 'm6_NORM'],
      hv: r`Møtrikken er en klods på skråplanet og er i ligevægt, mens vi skubber den langsomt op (ingen acceleration), så kræfterne summer til nul. Lodret holder normalkraften $N$ (bogen kalder den $P_n$) lasten oppe, men friktionen $\mu N$ peger ned ad planet (vi løfter, så klodsen glider op), og dens lodrette del trækker med nedad. Firkantgevind har $\theta_n=0$, så $\cos\theta_n=1$.`,
      s: r`$$N\cos\alpha=\mu N\sin\alpha+W\ \Rightarrow\ N=\frac{W}{\cos\alpha-\mu\sin\alpha}=\frac{12000}{«ca:4»-0{,}14\cdot«sa:4»}=«N|kN:4»\ \text{kN}$$`,
      r: r`Isolér $N$: saml leddene med $N$ på venstre side, sæt $N$ uden for parentes og del med parentesen.`,
      n: 'Tjek: N er lidt større end W, fordi planet er så fladt (cos α er næsten 1).' },
    { h: 'Momentet', f: 'm6_MOM',
      hv: r`Den vandrette kraft, der skal skubbe klodsen op, er summen af normalkraftens vandrette del $N\sin\alpha$ og friktionens vandrette del $\mu N\cos\alpha$. Den virker ved middelradius $d_m/2=9\ \text{mm}=0{,}009\ \text{m}$, så momentet er kraft gange arm.`,
      s: r`$$T=N\,\frac{d_m}{2}\left(\sin\alpha+\mu\cos\alpha\right)=«N|N:4»\cdot0{,}009\cdot\left(«sa:4»+0{,}14\cdot«ca:4»\right)=«T|N·m:3»\ \text{N·m}$$`,
      r: 'Regn først parentesen, så gang tallene sammen. Husk mm til m.' },
    { h: 'Kontrol med den samlede formel og friktionens andel', f: 'm6_TR',
      hv: r`Bogens (16.10) er netop de to trin ovenfor skrevet sammen (del tæller og nævner med $\cos\alpha$). Den bruges, når man vil regne i ét hug. Uden friktion ville momentet kun være $T_0=W\frac{d_m}{2}\tan\alpha$.`,
      s: r`$$T=12000\cdot0{,}009\cdot\frac{«ta:3»+0{,}14}{1-0{,}14\cdot«ta:3»}=«Tk|N·m:3»\ \text{N·m},\qquad T_0=12000\cdot0{,}009\cdot«ta:3»=«T0|N·m:3»\ \text{N·m}$$ $$\text{friktionens andel}=\frac{T-T_0}{T}=«fr|%:3»\ \%$$`,
      n: 'Over halvdelen af momentet går til at overvinde friktion. Det er prisen for en skrue, der holder lasten.' }] },

/* ---------------------------------------------------------------- 5 */
{ lvl: 2, titel: 'Sænkemomentet: holder skruen eller løber den?',
  tekst: [r`En kraftskrue har <b>to løb</b> ($m=2$) med delingen $p=5\ \text{mm}$, middeldiameteren $d_m=20\ \text{mm}$ og $\mu=0{,}08$. Lasten er $W=5\ \text{kN}$, uden krave.`,
          r`Find sænkemomentet $T_s$. Regn det <b>positivt, når du selv skal dreje for at sænke lasten</b>, og negativt, når du skal holde igen. Find også den mindste friktionskoefficient, der ville gøre skruen selvlåsende.`],
  fig: FIG_KLODS,
  calc: function () { var W = 5e3, dm = 20e-3, l = 2 * 5e-3, mu = 0.08, k = K(W, dm, l, mu); return { l: l, ta: k.ta, alpha: k.alpha, Ts: k.Ts, mumin: k.ta, Th: -k.Ts }; },
  svar: [{ k: 'Ts', lbl: r`$T_s$ (positivt = du skal dreje)`, u: 'N·m' }, { k: 'mumin', lbl: r`$\mu_{min}$`, u: '' }],
  hint: 'Skub en kasse ned ad en rampe: er rampen flad, skal du skubbe på. Er den stejl, løber kassen, og du skal holde igen.',
  los: [
    { h: 'Stigning og hældning', f: ['m6_L', 'm6_ALFA'],
      hv: r`To løb betyder, at møtrikken flytter sig dobbelt så langt pr. omgang som delingen. Først derefter kan hældningen regnes.`,
      s: r`$$l=m\,p=2\cdot5=«l|mm:3»\ \text{mm},\qquad\tan\alpha=\frac{l}{\pi d_m}=\frac{10}{\pi\cdot20}=«ta:3»$$` },
    { h: 'Sænkemomentet', f: 'm6_TS',
      hv: r`Ved sænkning glider klodsen ned ad planet, så friktionen peger <i>op</i> ad planet. Det er derfor, fortegnet på $\mu$ skifter i forhold til løft: $\mu-\tan\alpha$ i tælleren og $1+\mu\tan\alpha$ i nævneren. Bogens $T_l$ har modsat fortegn af det, vi regner med her ($T_s=-T_l$, ingen krave): negativt $T_l$ betyder, at du skal dreje.`,
      s: r`$$T_s=W\frac{d_m}{2}\cdot\frac{\mu-\tan\alpha}{1+\mu\tan\alpha}=5000\cdot0{,}010\cdot\frac{0{,}08-«ta:3»}{1+0{,}08\cdot«ta:3»}=«Ts|N·m:3»\ \text{N·m}$$`,
      r: 'Fortegn: er tæller negativ, er hele svaret negativt. 20 mm / 2 = 10 mm = 0,010 m.',
      n: r`Negativt: du skal <b>holde igen</b> med ca. «Th|N·m:3» N·m, ellers skruer lasten sig selv ned.` },
    { h: 'Grænsen for selvlåsning', f: 'm6_LAAS',
      hv: r`Selvlåsning kræver $T_s>0$, altså $\mu>\tan\alpha$. Grænsen er derfor $\mu_{min}=\tan\alpha$.`,
      s: r`$\mu_{min}=\tan\alpha=«mumin:3»$. Her er $\mu=0{,}08<«mumin:3»$, så skruen er <b>ikke</b> selvlåsende.`,
      n: 'En dobbeltløbet skrue har stejlere gevind, og friktionen kan ikke holde den. Den skal bruge en bremse eller en mere friktionsfuld pasning.' }] },

/* ---------------------------------------------------------------- 6 */
{ lvl: 2, titel: 'Virkningsgraden og friktionsvarmen',
  tekst: [r`En skruedonkraft til en bil har enkeltløbet firkantgevind med $d_m=26\ \text{mm}$, $l=p=4\ \text{mm}$ og $\mu=0{,}15$. Lasten er $W=15\ \text{kN}$ (ingen kravefriktion).`,
          r`Find løftemomentet $T$, virkningsgraden $e$ og den friktionsvarme, der opstår pr. omdrejning.`],
  calc: function () { var W = 15e3, dm = 26e-3, l = 4e-3, mu = 0.15, k = K(W, dm, l, mu); return { ta: k.ta, T: k.T, Win: 2 * PI * k.T, Wnyt: W * l, e: k.e, Q: 2 * PI * k.T - W * l }; },
  svar: [{ k: 'T', lbl: r`$T$`, u: 'N·m' }, { k: 'e', lbl: r`$e$`, u: '%' }, { k: 'Q', lbl: 'friktionsvarme pr. omdrejning', u: 'J' }],
  hint: 'Du bruger kræfter på at dreje, men kun en del af arbejdet løfter bilen. Resten bliver til varme i gevindet.',
  los: [
    { h: 'Løftemomentet', f: 'm6_TR',
      hv: r`Vi løfter, så friktionen modvirker, og der er ingen krave ($r_c\mu_c=0$). Gevindet er firkantet, så $\cos\theta_n=1$. Først hældningen: $\tan\alpha=l/(\pi d_m)=4/(\pi\cdot26)=«ta:3»$.`,
      s: r`$$T=W\frac{d_m}{2}\cdot\frac{\tan\alpha+\mu}{1-\mu\tan\alpha}=15000\cdot0{,}013\cdot\frac{«ta:3»+0{,}15}{1-0{,}15\cdot«ta:3»}=«T|N·m:3»\ \text{N·m}$$`,
      r: '26 mm / 2 = 13 mm = 0,013 m.' },
    { h: 'Arbejdet pr. omdrejning',
      hv: r`Drejer du skruen én omgang, drejer momentet $T$ vinklen $2\pi$ rad, så det <b>tilførte arbejde</b> er $2\pi T$ (arbejde = moment gange vinkel). Lasten løftes samtidig stykket $l$, så det <b>nyttige arbejde</b> er $Wl$ (arbejde = kraft gange vej).`,
      s: r`$$W_{ind}=2\pi T=2\pi\cdot«T|N·m:3»=«Win|J:3»\ \text{J},\qquad W_{nyt}=Wl=15000\cdot0{,}004=«Wnyt|J:3»\ \text{J}$$`,
      r: '1 N·m = 1 J. Vinklen skal være i radianer (én omgang = 2π).' },
    { h: 'Virkningsgraden', f: 'm6_E',
      hv: r`Virkningsgraden er forholdet mellem det, du får (nyttigt arbejde), og det, du betaler (tilført arbejde). Det er præcis bogens (16.14).`,
      s: r`$$e=\frac{Wl}{2\pi T}=\frac{«Wnyt|J:3»}{«Win|J:3»}=«e|%:3»\ \%$$`,
      r: 'Brøk til procent: gang med 100, eller brug enheden %.' },
    { h: 'Friktionsvarmen',
      hv: r`Det tilførte arbejde, der ikke løfter lasten, bliver til varme i gevindet.`,
      s: r`$$Q=W_{ind}-W_{nyt}=«Win|J:3»-«Wnyt|J:3»=«Q|J:3»\ \text{J}$$`,
      n: r`Tjek: Skruen er selvlåsende ($\mu=0{,}15>\tan\alpha=«ta:3»$), og så skal virkningsgraden være under 50 %. Det passer.` }] },

/* ---------------------------------------------------------------- 7 */
{ lvl: 2, titel: 'Kraven under presseskruen (aksialleje)',
  tekst: [r`En presseskrue har enkeltløbet firkantgevind med $d_m=24\ \text{mm}$, $l=p=4\ \text{mm}$ og $\mu=0{,}12$. Den bærer lasten $W=9\ \text{kN}$ gennem en krave med middelradius $r_c=18\ \text{mm}$ og kravefriktionen $\mu_c=0{,}10$.`,
          r`Find gevindmomentet, kravemomentet og det samlede moment $T$.`],
  calc: function () { var W = 9e3, dm = 24e-3, l = 4e-3, mu = 0.12, rc = 18e-3, muc = 0.10, k = K(W, dm, l, mu, { rcmuc: rc * muc }); return { ta: k.ta, Tg: k.Tg, Tc: k.Tc, T: k.T, fk: k.Tc / k.T }; },
  svar: [{ k: 'Tg', lbl: 'gevindmomentet', u: 'N·m' }, { k: 'Tc', lbl: 'kravemomentet', u: 'N·m' }, { k: 'T', lbl: r`$T$ i alt`, u: 'N·m' }],
  hint: 'Tænk på en skruetvinge: ud over gevindet skal enden af skruen også glide mod emnet. Den friktion skal du også dreje mod.',
  los: [
    { h: 'Gevindmomentet', f: 'm6_TR',
      hv: r`Bogens (16.10) har to led: det første er gevindets del (kilen med friktion), det andet, $r_c\mu_cW$, er kraven. Vi tager dem hver for sig. Hældning: $\tan\alpha=4/(\pi\cdot24)=«ta:3»$.`,
      s: r`$$T_g=W\frac{d_m}{2}\cdot\frac{\tan\alpha+\mu}{1-\mu\tan\alpha}=9000\cdot0{,}012\cdot\frac{«ta:3»+0{,}12}{1-0{,}12\cdot«ta:3»}=«Tg|N·m:3»\ \text{N·m}$$`,
      r: '24 mm / 2 = 12 mm = 0,012 m.' },
    { h: 'Kravemomentet', f: 'm6_MOM',
      hv: r`Kraven (aksiallejet) presser mod en plade med hele lasten $W$ og friktionen $\mu_c W$ virker ved radius $r_c$. Friktionskraft gange arm er momentet. Bemærk, at kraven ikke har noget skråplan: den kan ikke hjælpe, kun modvirke.`,
      s: r`$$T_c=r_c\,\mu_c\,W=0{,}018\cdot0{,}10\cdot9000=«Tc|N·m:3»\ \text{N·m}$$`,
      r: '18 mm = 0,018 m.' },
    { h: 'Samlet moment',
      hv: r`Momenterne virker begge modsat drejningen og lægges derfor sammen.`,
      s: r`$$T=T_g+T_c=«Tg|N·m:3»+«Tc|N·m:3»=«T|N·m:3»\ \text{N·m}$$`,
      n: r`Kraven tager «fk|%:2» % af momentet. Derfor bruger man kugle- eller rulleleje under kraven på kraftskruer, der skal være lette at dreje.` }] },

/* ---------------------------------------------------------------- 8 */
{ lvl: 3, titel: 'Trapezgevind: flankevinkel og løftemoment',
  tekst: [r`En kraftskrue har trapezgevind (ACME) med gevindvinklen $\beta=29^\circ$ (flankerne hælder $14{,}5^\circ$ til hver side), enkeltløb, $d_m=20\ \text{mm}$, $l=p=4\ \text{mm}$ og $\mu=0{,}10$. Lasten er $W=10\ \text{kN}$, uden krave.`,
          r`Find flankevinklen $\theta_n$ i normalplanet og løftemomentet $T$. Hvor stort var momentet for et firkantgevind med samme mål?`],
  fig: FIG_KILE,
  calc: function () {
    var W = 10e3, dm = 20e-3, l = 4e-3, mu = 0.10, beta = 29 * D2R, ta = l / (PI * dm), a = Math.atan(ta);
    var thn = Math.atan(Math.cos(a) * Math.tan(beta / 2)), kf = K(W, dm, l, mu), kt = K(W, dm, l, mu, { thn: thn });
    return { ta: ta, alpha: a / D2R, thn: thn / D2R, cth: Math.cos(thn), T: kt.T, Tf: kf.T, mumin: Math.cos(thn) * ta };
  },
  svar: [{ k: 'thn', lbl: r`$\theta_n$`, u: '°' }, { k: 'T', lbl: r`$T$ (trapezgevind)`, u: 'N·m' }, { k: 'Tf', lbl: r`$T$ (firkantgevind)`, u: 'N·m' }],
  hint: 'Et skråt gevindflanke virker som en kile i spalten: den presser hårdere mod modstykket end en lodret flade. Mere tryk giver mere friktion.',
  los: [
    { h: 'Stigningsvinklen', f: 'm6_ALFA',
      hv: r`Selve stigningen er den samme som ved firkantgevind. Hældningen: $\tan\alpha=l/(\pi d_m)$.`,
      s: r`$$\tan\alpha=\frac{4}{\pi\cdot20}=«ta:3»,\qquad\alpha=«alpha|°:3»^\circ$$` },
    { h: 'Flankevinklen i normalplanet', f: 'm6_THN',
      hv: r`Er gevindet firkantet, står flankerne vinkelret på aksen, og normalkraften ligger i planet. Er flankerne skrå, løfter normalkraften sig ud af planet med vinklen $\theta_n$. Halv gevindvinkel: $\beta/2=14{,}5^\circ$. Når gevindet også stiger med $\alpha$, bliver den synlige vinkel lidt mindre: derfor faktoren $\cos\alpha$.`,
      s: r`$$\theta_n=\tan^{-1}\!\left[\cos\alpha\,\tan\frac{\beta}{2}\right]=\tan^{-1}\!\left[\cos(«alpha|°:3»^\circ)\cdot\tan14{,}5^\circ\right]=«thn|°:3»^\circ,\qquad\cos\theta_n=«cth:4»$$`,
      r: 'Regn tangens og cosinus af hver vinkel i grader, gang dem, tag så invers tangens.' },
    { h: 'Løftemomentet for trapezgevindet', f: 'm6_TR',
      hv: r`Nu bruger vi bogens (16.10) med $\cos\theta_n$ i tæller og nævner (ikke 1 som ved firkantgevind). Ingen krave. $d_m/2=10\ \text{mm}=0{,}010\ \text{m}$.`,
      s: r`$$T=W\frac{d_m}{2}\cdot\frac{\cos\theta_n\tan\alpha+\mu}{\cos\theta_n-\mu\tan\alpha}=10000\cdot0{,}010\cdot\frac{«cth:4»\cdot«ta:3»+0{,}10}{«cth:4»-0{,}10\cdot«ta:3»}=«T|N·m:4»\ \text{N·m}$$`,
      r: 'Tæller: først produktet, så plus μ. Nævner: først produktet, så træk fra.' },
    { h: 'Sammenligning med firkantgevind og selvlåsning', f: 'm6_LAAS',
      hv: r`Firkantgevind er $\theta_n=0$, altså $\cos\theta_n=1$. Samme formel, samme tal ellers.`,
      s: r`$$T_f=10000\cdot0{,}010\cdot\frac{«ta:3»+0{,}10}{1-0{,}10\cdot«ta:3»}=«Tf|N·m:4»\ \text{N·m}$$ Selvlåsning kræver $\mu>\cos\theta_n\tan\alpha=«mumin:3»$. Her er $\mu=0{,}10$, så trapezgevindet er selvlåsende.`,
      n: 'Trapezgevindet kræver lidt mere moment. Til gengæld er det lettere at fremstille, og friktionen hjælper selvlåsningen.' }] },

/* ---------------------------------------------------------------- 9 */
{ lvl: 3, titel: 'Omvendt: hvor stor last løfter donkraften?',
  tekst: [r`En donkraft har enkeltløbet firkantgevind med $d_m=22\ \text{mm}$, $l=p=4\ \text{mm}$ og $\mu=0{,}11$ (ingen krave). Håndtaget har længden $L=0{,}40\ \text{m}$, og du trækker med $F=150\ \text{N}$ vinkelret på det.`,
          r`Find drejemomentet $T$, den største last $W$, der kan løftes, virkningsgraden $e$ og sænkemomentet $T_s$ ved den last (positivt = du skal selv dreje).`],
  fig: FIG_HAANDTAG,
  calc: function () {
    var F = 150, L = 0.40, dm = 22e-3, l = 4e-3, mu = 0.11, T = F * L, ta = l / (PI * dm);
    var fak = (dm / 2) * (ta + mu) / (1 - mu * ta), W = T / fak, k = K(W, dm, l, mu);
    return { T: T, ta: ta, fak: fak, W: W, e: k.e, Ts: k.Ts, Wnyt: W * l, Win: 2 * PI * T };
  },
  svar: [{ k: 'T', lbl: r`$T$`, u: 'N·m' }, { k: 'W', lbl: r`$W$`, u: 'kN' }, { k: 'e', lbl: r`$e$`, u: '%' }, { k: 'Ts', lbl: r`$T_s$`, u: 'N·m' }],
  hint: 'Her er opgaven vendt om: momentet kender du fra håndtaget, og lasten er det ukendte. Læs formlen bagfra.',
  los: [
    { h: 'Momentet fra håndtaget',
      hv: r`Din kraft virker i enden af håndtaget med armen $L$ til skruens akse, så momentet er kraft gange arm. Vinkelret trækkraft giver den fulde arm.`,
      s: r`$$T=F\cdot L=150\cdot0{,}40=«T|N·m:3»\ \text{N·m}$$` },
    { h: 'Isolér lasten i løftemoment-formlen', f: 'm6_TR',
      hv: r`Løftemomentet er $T=W\cdot K$, hvor $K=\frac{d_m}{2}\cdot\frac{\tan\alpha+\mu}{1-\mu\tan\alpha}$ er en "momentfaktor" i meter, der kun afhænger af skruens geometri og friktion. $W$ står som en faktor uden for, så vi kan dividere med $K$. Hældning: $\tan\alpha=4/(\pi\cdot22)=«ta:3»$.`,
      s: r`$$K=0{,}011\cdot\frac{«ta:3»+0{,}11}{1-0{,}11\cdot«ta:3»}=«fak|mm:4»\ \text{mm}=«fak:4»\ \text{m}$$ $$W=\frac{T}{K}=\frac{«T|N·m:3»}{«fak:4»}=«W|kN:3»\ \text{kN}$$`,
      r: 'Isolér en faktor: del begge sider af T = W·K med K. Enheder: N·m / m = N.',
      n: 'Tjek: ca. 3,3 tons fra 150 N i hånden. Det er donkraftens pointe: en lille kraft på en lang arm løfter en stor last på en kort vej.' },
    { h: 'Virkningsgrad', f: 'm6_E',
      hv: r`Pr. omgang løfter vi $W$ stykket $l$ og drejer momentet $2\pi$ rad.`,
      s: r`$$e=\frac{Wl}{2\pi T}=\frac{«W|N:4»\cdot0{,}004}{2\pi\cdot«T|N·m:3»}=\frac{«Wnyt|J:3»}{«Win|J:3»}=«e|%:3»\ \%$$` },
    { h: 'Sænkemoment og selvlåsning', f: ['m6_TS', 'm6_LAAS'],
      hv: r`Ved sænkning vender friktionen. Positivt $T_s$ betyder, at friktionen holder lasten, og at du selv må dreje for at sænke. Betingelsen er $\mu>\tan\alpha$: $0{,}11>«ta:3»$.`,
      s: r`$$T_s=W\frac{d_m}{2}\cdot\frac{\mu-\tan\alpha}{1+\mu\tan\alpha}=«W|N:4»\cdot0{,}011\cdot\frac{0{,}11-«ta:3»}{1+0{,}11\cdot«ta:3»}=«Ts|N·m:3»\ \text{N·m}$$`,
      n: 'Positivt og selvlåsende: donkraften holder bilen, når du slipper. Tjek: e er under 50 %, som det skal være for en selvlåsende firkantskrue.' }] },

/* ---------------------------------------------------------------- 10 · eksamens-tvilling af spm. 6 (b) */
{ lvl: 3, eks: true, titel: 'Eksamen: kraftskrue med firkantgevind (løft, selvlåsning, virkningsgrad)',
  tekst: [r`En kraftskrue med firkantgevind har middeldiameter $d_m=30\ \text{mm}$, stigning $p=6\ \text{mm}$ (enkeltløb, $l=6\ \text{mm}$) og gevindfriktionskoefficient $\mu=0{,}12$ ($\pi d_m\approx94{,}25\ \text{mm}$).`,
          r`Beregn det torsionsmoment $T$, der kræves for at løfte en last $W=15\ \text{kN}$. Find stigningsvinklens tangens $\tan\alpha$, afgør om skruen er selvlåsende, og find sænkemomentet $T_s$ (positivt = du skal selv dreje), virkningsgraden $e$ og momentet $T_0$ uden friktion.`],
  fig: FIG_KILE,
  calc: function () {
    var W = 15e3, dm = 30e-3, l = 6e-3, mu = 0.12, k = K(W, dm, l, mu);
    return { omk: PI * dm, ta: k.ta, alpha: k.alpha, rho: k.rho, T: k.T, Ts: k.Ts, e: k.e, T0: k.T0, Wd: W * dm / 2, br: (k.ta + mu) / (1 - mu * k.ta), Win: 2 * PI * k.T, Wnyt: W * l, fak: (mu * PI * dm), cnt: l + mu * PI * dm, nv: PI * dm - mu * l, brs: (PI * dm * mu - l) / (PI * dm + mu * l) };
  },
  svar: [{ k: 'ta', lbl: r`$\tan\alpha$`, u: '' }, { k: 'T', lbl: r`$T$ (løft)`, u: 'N·m' }, { k: 'Ts', lbl: r`$T_s$ (sænk)`, u: 'N·m' }, { k: 'e', lbl: r`$e$`, u: '%' }, { k: 'T0', lbl: r`$T_0$ (uden friktion)`, u: 'N·m' }],
  hint: 'Rul gevindet ud til en kile. Friktionen peger ned ad kilen ved løft og op ad kilen ved sænk. Selvlåsning: friktionen er større end hældningen.',
  los: [
    { h: 'Geometri: stigningsvinklen', f: ['m6_L', 'm6_ALFA'],
      hv: r`Enkeltløb betyder $m=1$, så $l=m\,p=p=6\ \text{mm}$. Rul ét omløb ud til en kile: grundlinje $\pi d_m$, højde $l$.`,
      s: r`$$\pi d_m=\pi\cdot30=«omk|mm:4»\ \text{mm},\qquad\tan\alpha=\frac{l}{\pi d_m}=\frac{6}{«omk|mm:4»}=«ta:4»,\qquad\alpha=«alpha|°:3»^\circ$$`,
      r: 'Samme enhed i tæller og nævner (mm), så er tangens et rent tal.' },
    { h: 'Løftemoment', f: 'm6_TR',
      hv: r`Ved løft modvirker friktionen bevægelsen op ad kilen, så den peger ned ad planet. Der nævnes ingen krave i opgaven ($r_c\mu_c=0$), og gevindet er firkantet ($\cos\theta_n=1$). Samme formel kan skrives med $\pi d_m$: $T=\frac{Wd_m}{2}\cdot\frac{l+\pi\mu d_m}{\pi d_m-\mu l}$.`,
      s: r`$W\,d_m/2=15000\cdot15\ \text{mm}=«Wd|N·m:5»\ \text{N·m}$ (15 mm = 0,015 m). $$T=\frac{Wd_m}{2}\cdot\frac{l+\pi\mu d_m}{\pi d_m-\mu l}=«Wd|N·m:5»\cdot\frac{6+«fak|mm:4»}{«omk|mm:4»-0{,}72}=«Wd|N·m:5»\cdot«br:4»=«T|N·m:4»\ \text{N·m}$$`,
      r: 'Brøk af brøk: samme som at dele tæller og nævner med πd_m. Tjek enheder: N·m for moment.',
      n: r`Tjek: $T$ er større end $T_0$, fordi friktionen koster ekstra, og noget over 20 N·m er realistisk for en donkraft med en last på 1,5 tons.` },
    { h: 'Er skruen selvlåsende?', f: 'm6_LAAS',
      hv: r`Selvlåsning betyder, at lasten ikke selv kan dreje skruen tilbage. Betingelsen er, at friktionen er større end hældningen: $\mu>\tan\alpha$. Vi sammenligner begge tal.`,
      s: r`$\mu=0{,}12$ og $\tan\alpha=«ta:4»$. $0{,}12>«ta:4»$, og $\rho=\tan^{-1}(0{,}12)=«rho|°:3»^\circ>\alpha=«alpha|°:3»^\circ$. Skruen er derfor <b>selvlåsende</b>.` },
    { h: 'Sænkemoment', f: 'm6_TS',
      hv: r`Ved sænkning vender friktionen og peger op ad planet, så $\mu$ skifter fortegn i formlen. Bogens $T_l$ har modsat fortegn af $T_s$ ($T_s=-T_l$): positivt $T_s$ betyder, at du skal dreje for at sænke.`,
      s: r`$$T_s=\frac{Wd_m}{2}\cdot\frac{\pi\mu d_m-l}{\pi d_m+\mu l}=«Wd|N·m:5»\cdot\frac{«fak|mm:4»-6}{«omk|mm:4»+0{,}72}=«Wd|N·m:5»\cdot«brs:4»=«Ts|N·m:3»\ \text{N·m}$$`,
      r: 'Tæller og nævner i samme enhed (mm). Positivt tal: selvlåsende, som i trin 3.' },
    { h: 'Virkningsgrad', f: 'm6_E',
      hv: r`Pr. omdrejning løftes lasten $W$ stykket $l$ (nyttigt arbejde), mens momentet $T$ drejer $2\pi$ rad (tilført arbejde).`,
      s: r`$$e=\frac{Wl}{2\pi T}=\frac{15000\cdot0{,}006}{2\pi\cdot«T|N·m:4»}=\frac{«Wnyt|J:3»}{«Win|J:4»}=«e|%:3»\ \%$$`,
      n: 'Under 50 %, som det altid er for en selvlåsende firkantskrue: over halvdelen af arbejdet bliver til friktionsvarme.' },
    { h: 'Moment uden friktion', f: 'm6_IDEAL',
      hv: r`Sætter vi $\mu=0$, falder de to friktionsled væk, og tilbage er kun løftearbejdet.`,
      s: r`$$T_0=W\frac{d_m}{2}\tan\alpha=«Wd|N·m:5»\cdot«ta:4»=«T0|N·m:4»\ \text{N·m}$$`,
      n: r`Friktionen koster altså $T-T_0=«T|N·m:3»-«T0|N·m:3»$ N·m ekstra. Det er prisen for selvlåsning.` }] }

  ]
};
})();
