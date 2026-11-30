/* tema05.js · DYN2 tema 5: Bil med forhjulstræk. 10 opgaver (3 let, 4 mellem, 3 svær), nr. 10 er eksamens-tvilling af A26 opgave 5 (Truck). */
(function () {
'use strict';
var r = String.raw, PI = Math.PI, g = 9.81;

/* formler brugt i løsningerne: [tex, navn, bogreference] */
Object.assign(FORM, {
  d5_ROLL:  [r`v_G=\omega r,\qquad a_G=\alpha r`, 'Rulning uden glidning: navets hastighed og acceleration', '(16-17) s. 358, differentieret giver a_G'],
  d5_KONST: [r`v=v_0+a_c t`, 'Konstant acceleration', '(12-4) s. 28'],
  d5_IK:    [r`I_G=m\,k_G^2`, 'Inertimoment ud fra inertiradius', '(17-5) s. 419'],
  d5_NEWT:  [r`\textstyle\sum F_x=m(a_G)_x,\quad \sum F_y=m(a_G)_y,\quad \sum M_G=I_G\,\alpha`, 'Bevægelsesligningerne for generel plan bevægelse (hjulet)', '(17-17) s. 457'],
  d5_TRANS: [r`\textstyle\sum F_x=m(a_G)_x,\quad \sum F_y=m(a_G)_y,\quad \sum M_G=0`, 'Bevægelsesligningerne for ren translation (karosseriet)', '(17-12) s. 430'],
  d5_FRIK:  [r`F\le\mu_s N`, 'Friktionsloven: friktionen kan højst blive μ gange normalkraften', 'Coulomb-friktion, Hibbeler kap. 13 (uden eget ligningsnummer)']
});

/* ---------- SVG-hjælpere ---------- */
var COL = { r: '#d63a3a', b: '#0a7fc2', m: '#5a6b7d' };
function SV(id, inner) {
  function mk(s, c) { return '<marker id="' + id + s + '" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="' + c + '"/></marker>'; }
  return '<svg viewBox="0 0 560 260" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif"><defs>' + mk('r', COL.r) + mk('b', COL.b) + mk('m', COL.m) + '</defs>' + inner + '</svg>';
}
function AR(id, x1, y1, x2, y2, k) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + COL[k] + '" stroke-width="3" marker-end="url(#' + id + k + ')"/>'; }
function DM(id, x1, y1, x2, y2) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + COL.m + '" stroke-width="1.3" marker-start="url(#' + id + 'm)" marker-end="url(#' + id + 'm)"/>'; }
function DS(x1, y1, x2, y2) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + COL.m + '" stroke-width="1" stroke-dasharray="4 3"/>'; }
function TX(x, y, s, c, a, sz) {
  s = String(s).replace(/_(\w)/g, '<tspan dy="4" font-size="11">$1</tspan><tspan dy="-4">&#8203;</tspan>');
  return '<text x="' + x + '" y="' + y + '" fill="' + (c || '#14202d') + '" font-size="' + (sz || 15) + '" text-anchor="' + (a || 'middle') + '">' + s + '</text>';
}
/* momentpil: cw = med uret */
function ARC(id, cx, cy, rad, k, cw) {
  var dx = rad * 0.87, dy = rad * 0.5, x1 = cx - dx, x2 = cx + dx, y = cy - dy;
  var d = cw ? 'M' + x1 + ',' + y + ' A' + rad + ',' + rad + ' 0 0 1 ' + x2 + ',' + y : 'M' + x2 + ',' + y + ' A' + rad + ',' + rad + ' 0 0 0 ' + x1 + ',' + y;
  return '<path d="' + d + '" fill="none" stroke="' + COL[k] + '" stroke-width="3" marker-end="url(#' + id + k + ')"/>';
}
var GR = function (y, x1, x2) { return '<line x1="' + x1 + '" y1="' + y + '" x2="' + x2 + '" y2="' + y + '" stroke="#14202d" stroke-width="2"/>'; };
var STROKE = 'stroke="#14202d" stroke-width="2"';

/* ---------- figurer ---------- */
/* hjul med bevægelse til højre (opg. 1) */
var FIG_RUL = SV('d5o1', '<circle cx="250" cy="120" r="80" fill="#eef6fc" ' + STROKE + '/><circle cx="250" cy="120" r="5" fill="#14202d"/>' + GR(200, 80, 480) +
  AR('d5o1', 255, 120, 345, 120, 'b') + TX(380, 126, 'v_G', COL.b, 'start', 16) +
  DM('d5o1', 250, 120, 250, 200) + TX(262, 170, 'r', '#5a6b7d', 'start') + ARC('d5o1', 250, 125, 36, 'b', true) + TX(250, 78, '\u03C9', COL.b, 'middle', 16) +
  TX(250, 232, 'Punktet mod vejen står stille et øjeblik', '#5a6b7d', 'middle', 14));
/* trommel på fast aksel (opg. 2) */
var FIG_TROM = SV('d5o2', '<circle cx="280" cy="125" r="85" fill="#eef6fc" ' + STROKE + '/><circle cx="280" cy="125" r="62" fill="#f6f9fc" stroke="#5a6b7d" stroke-width="1" stroke-dasharray="4 3"/>' +
  '<circle cx="280" cy="125" r="6" fill="#14202d"/>' + TX(268, 150, 'G', '#14202d', 'end') + ARC('d5o2', 280, 125, 40, 'r', true) + TX(280, 57, 'M', COL.r, 'middle', 16) +
  DM('d5o2', 280, 125, 342, 125) + TX(312, 144, 'k_G', '#5a6b7d', 'middle', 14) +
  TX(280, 245, 'Fast aksel gennem G, trommelen drejer rundt', '#5a6b7d', 'middle', 14));
/* karosseri med fire nav (opg. 3) */
var FIG_KAR = SV('d5o3', '<rect x="110" y="70" width="340" height="70" rx="10" fill="#f6f9fc" ' + STROKE + '/><circle cx="280" cy="105" r="5" fill="#14202d"/>' + TX(292, 100, 'G_c', '#14202d', 'start') +
  '<circle cx="150" cy="180" r="5" fill="#14202d"/><circle cx="410" cy="180" r="5" fill="#14202d"/><line x1="150" y1="140" x2="150" y2="180" ' + STROKE + '/><line x1="410" y1="140" x2="410" y2="180" ' + STROKE + '/>' +
  AR('d5o3', 410, 180, 480, 180, 'r') + TX(480, 202, 'H_f', COL.r, 'middle', 16) + AR('d5o3', 150, 180, 80, 180, 'r') + TX(80, 202, 'H_r', COL.r, 'middle', 16) +
  AR('d5o3', 300, 40, 400, 40, 'b') + TX(350, 30, 'a', COL.b, 'middle', 16) +
  TX(280, 240, 'Kræfter fra et hjul på karosseriet (pr. hjul)', '#5a6b7d', 'middle', 14));
/* frit hjul, fritlegemediagram (opg. 4) */
var FIG_FRIT = SV('d5o4', '<circle cx="280" cy="115" r="75" fill="#eef6fc" ' + STROKE + '/><circle cx="280" cy="115" r="5" fill="#14202d"/>' + GR(190, 120, 440) +
  AR('d5o4', 284, 115, 380, 115, 'r') + TX(392, 121, 'H_r', COL.r, 'start', 16) +
  AR('d5o4', 280, 190, 190, 190, 'r') + TX(180, 184, 'F_r', COL.r, 'end', 16) +
  AR('d5o4', 258, 117, 258, 165, 'r') + TX(244, 168, 'V', COL.r, 'end', 14) + AR('d5o4', 302, 117, 302, 165, 'r') + TX(309, 150, 'm_w g', COL.r, 'start', 12) +
  AR('d5o4', 280, 245, 280, 194, 'r') + TX(292, 240, 'N_r', COL.r, 'start', 14) +
  AR('d5o4', 270, 30, 350, 30, 'b') + TX(360, 36, 'a', COL.b, 'start', 16) + ARC('d5o4', 280, 78, 26, 'b', true) + TX(322, 72, '\u03B1', COL.b, 'start', 14));
/* drivhjul, fritlegemediagram (opg. 5) */
var FIG_DRIV = SV('d5o5', '<circle cx="280" cy="115" r="75" fill="#eef6fc" ' + STROKE + '/><circle cx="280" cy="115" r="5" fill="#14202d"/>' + GR(190, 120, 440) +
  AR('d5o5', 276, 115, 190, 115, 'r') + TX(180, 121, 'H_f', COL.r, 'end', 16) +
  AR('d5o5', 280, 190, 370, 190, 'r') + TX(380, 184, 'F_f', COL.r, 'start', 16) +
  ARC('d5o5', 280, 160, 26, 'r', true) + TX(318, 142, 'M', COL.r, 'middle', 16) +
  AR('d5o5', 280, 245, 280, 194, 'r') + TX(292, 240, 'N_f', COL.r, 'start', 14) +
  AR('d5o5', 270, 30, 350, 30, 'b') + TX(360, 36, 'a', COL.b, 'start', 16));
/* karosseri, kræfter og mål (opg. 6) */
var FIG_KROP = SV('d5o6', '<rect x="100" y="60" width="360" height="70" rx="10" fill="#f6f9fc" ' + STROKE + '/><circle cx="300" cy="95" r="5" fill="#14202d"/>' + TX(312, 90, 'G_c', '#14202d', 'start') +
  '<line x1="130" y1="130" x2="130" y2="180" ' + STROKE + '/><line x1="430" y1="130" x2="430" y2="180" ' + STROKE + '/><circle cx="130" cy="180" r="5" fill="#14202d"/><circle cx="430" cy="180" r="5" fill="#14202d"/>' +
  AR('d5o6', 130, 228, 130, 186, 'r') + TX(116, 216, 'V_r', COL.r, 'end', 15) + AR('d5o6', 430, 228, 430, 186, 'r') + TX(444, 216, 'V_f', COL.r, 'start', 15) +
  AR('d5o6', 130, 180, 70, 180, 'r') + TX(70, 200, 'H_r', COL.r, 'middle', 15) + AR('d5o6', 430, 180, 500, 180, 'r') + TX(500, 200, 'H_f', COL.r, 'middle', 15) +
  ARC('d5o6', 478, 160, 22, 'r', false) + TX(478, 124, 'M', COL.r, 'middle', 15) +
  AR('d5o6', 300, 99, 300, 150, 'r') + TX(312, 152, 'm_c g/2', COL.r, 'start', 14) +
  DS(300, 95, 300, 20) + DS(130, 180, 130, 20) + DS(430, 180, 430, 20) + DM('d5o6', 130, 26, 300, 26) + TX(215, 20, 'l_1', '#5a6b7d', 'middle', 14) + DM('d5o6', 300, 26, 430, 26) + TX(365, 20, 'l_2', '#5a6b7d', 'middle', 14) +
  DM('d5o6', 22, 95, 22, 180) + DS(22, 95, 296, 95) + DS(22, 180, 126, 180) + TX(36, 142, '0,40 m', '#5a6b7d', 'start', 13) +
  AR('d5o6', 230, 252, 330, 252, 'b') + TX(345, 256, 'a', COL.b, 'start', 15));
/* hele bilen som ét legeme (opg. 7) */
var FIG_HEL = SV('d5o7', '<rect x="90" y="70" width="380" height="75" rx="12" fill="#f6f9fc" ' + STROKE + '/>' +
  '<circle cx="140" cy="176" r="30" fill="#eef6fc" ' + STROKE + '/><circle cx="420" cy="176" r="30" fill="#eef6fc" ' + STROKE + '/>' + GR(206, 60, 500) +
  '<circle cx="277" cy="110" r="5" fill="#14202d"/>' + TX(289, 104, 'G', '#14202d', 'start') + AR('d5o7', 277, 114, 277, 160, 'r') + TX(289, 160, 'm g', COL.r, 'start', 14) +
  AR('d5o7', 140, 250, 140, 209, 'r') + TX(126, 240, 'N_r', COL.r, 'end', 15) + AR('d5o7', 420, 250, 420, 209, 'r') + TX(434, 240, 'N_f', COL.r, 'start', 15) +
  AR('d5o7', 420, 206, 490, 206, 'r') + TX(494, 198, 'F', COL.r, 'start', 15) +
  DS(140, 176, 140, 36) + DS(420, 176, 420, 36) + DS(277, 100, 277, 36) + DM('d5o7', 140, 42, 277, 42) + TX(208, 34, 'l_1 = 1,40 m', '#5a6b7d', 'middle', 14) + DM('d5o7', 277, 42, 420, 42) + TX(348, 34, 'l_2 = 1,30 m', '#5a6b7d', 'middle', 14) +
  DS(500, 110, 277, 110) + DM('d5o7', 520, 206, 520, 110) + TX(530, 160, 'h', '#5a6b7d', 'start', 15) + DS(500, 206, 520, 206) + DS(500, 110, 520, 110) +
  AR('d5o7', 190, 232, 280, 232, 'b') + TX(292, 238, 'a', COL.b, 'start', 15));
/* bil med mål (opg. 8, 9, 10): t = tekster, drev = 'F' eller 'R' */
function FIG_BIL(id, t, drev) {
  var xG = Math.round(130 + 300 * t.l1v / (t.l1v + t.l2v)), xd = drev === 'F' ? 430 : 130, xf = drev === 'F' ? 130 : 430;
  return SV(id, '<rect x="85" y="68" width="390" height="72" rx="12" fill="#f6f9fc" ' + STROKE + '/>' +
    '<circle cx="130" cy="186" r="34" fill="#eef6fc" ' + STROKE + '/><circle cx="430" cy="186" r="34" fill="#eef6fc" ' + STROKE + '/>' + GR(220, 60, 500) +
    '<circle cx="' + xG + '" cy="108" r="5" fill="#14202d"/>' + TX(xG + 12, 102, 'G', '#14202d', 'start') +
    TX(142, 210, 'B', '#5a6b7d', 'middle', 13) + TX(442, 210, 'A', '#5a6b7d', 'middle', 13) +
    ARC(id, xd, 200, 18, 'r', true) + TX(xd - 46, 168, 'M', COL.r, 'middle', 14) +
    DS(130, 186, 130, 232) + DS(430, 186, 430, 232) + DS(xG, 112, xG, 232) +
    DM(id, 130, 244, xG, 244) + TX((130 + xG) / 2, 240, t.l1, '#5a6b7d', 'middle', 14) + DM(id, xG, 244, 430, 244) + TX((xG + 430) / 2, 240, t.l2, '#5a6b7d', 'middle', 14) +
    DS(480, 108, xG + 8, 108) + DS(480, 220, 530, 220) + DS(480, 108, 530, 108) + DM(id, 520, 220, 520, 108) + TX(530, 168, 'h', '#5a6b7d', 'start', 15) +
    DM(id, 40, 186, 40, 220) + DS(40, 186, 96, 186) + TX(50, 207, 'r', '#5a6b7d', 'start', 14) +
    AR(id, 210, 32, 310, 32, 'b') + TX(322, 38, 'a', COL.b, 'start', 15));
}
var FIG_8 = FIG_BIL('d5o8', { l1: 'l_1 = 1,30 m', l2: 'l_2 = 1,50 m', l1v: 1.30, l2v: 1.50 }, 'R');
var FIG_9 = FIG_BIL('d5o9', { l1: 'l_1 = 1,55 m', l2: 'l_2 = 1,25 m', l1v: 1.55, l2v: 1.25 }, 'F');
var FIG_10 = FIG_BIL('d5o10', { l1: 'l_1 = 1,60 m', l2: 'l_2 = 1,40 m', l1v: 1.60, l2v: 1.40 }, 'F');

/* ---------- fælles regnemodel: bil med to par hjul, ét par drevet, karosseri i translation ---------- */
/* p: a, mc, mw, r, k, l1 (G til baghjul B), l2 (G til forhjul A), h (G over vejen). Alle tal pr. hjul (halv bil) */
function bil(p) {
  var R = {}, I = p.mw * p.k * p.k, al = p.a / p.r, S = p.mc * g / 2, hn = p.h - p.r;
  R.I = I; R.al = al; R.S = S; R.hn = hn;
  R.Ffri = I * al / p.r;                 /* friktion på det frie hjul */
  R.Hfri = p.mw * p.a + R.Ffri;          /* navkraft på det frie hjul */
  R.Hdr = R.Hfri + p.mc * p.a / 2;       /* navkraft på det drevne hjul (karosseriets kraftligning) */
  R.Fdr = R.Hdr + p.mw * p.a;            /* friktion på det drevne hjul */
  R.M = R.Fdr * p.r + I * al;            /* drivmoment pr. drevet hjul */
  R.dH = R.Hdr - R.Hfri;                 /* = mc a / 2 */
  R.Vf = (p.l1 * S - hn * R.dH - R.M) / (p.l1 + p.l2);
  R.Vr = S - R.Vf;
  R.Nf = R.Vf + p.mw * g; R.Nr = R.Vr + p.mw * g;
  R.Nfstat = p.l1 * S / (p.l1 + p.l2);   /* lodret navkraft foran ved a = 0 */
  R.Vrstat = S - R.Nfstat;
  R.mu = R.Fdr / (p.drev === 'R' ? R.Nr : R.Nf);
  return R;
}
var P10 = { a: 2.40, mc: 1500, mw: 18, r: 0.32, k: 0.22, l1: 1.60, l2: 1.40, h: 0.80, drev: 'F' };
var P8 = { a: 2.50, mc: 1400, mw: 18, r: 0.31, k: 0.21, l1: 1.30, l2: 1.50, h: 0.70, drev: 'R' };
var P9 = { mc: 1600, mw: 22, r: 0.33, k: 0.23, l1: 1.55, l2: 1.25, h: 0.65, mu: 0.25 };

TEMA[4] = {
  kort: 'Forhjulstræk',
  titel: 'Bil med forhjulstræk',
  under: 'Hjul der ruller og et karosseri i translation: hjulet isoleres først, så karosseriet, og til sidst finder du lastoverførslen.',
  formler: [
    [r`v_G=\omega r,\qquad a_G=\alpha r`, 'Rulning uden glidning: navet flytter sig lige så langt, som hjulet ruller'],
    [r`I_G=m\,k_G^2`, 'Inertimoment ud fra inertiradius (k_G er givet)'],
    [r`\textstyle\sum F_x=m a_G,\quad \sum F_y=m(a_G)_y,\quad \sum M_G=I_G\,\alpha`, 'Hjulet: generel plan bevægelse, moment om navet G'],
    [r`\textstyle\sum F_x=m a_G,\quad \sum F_y=0,\quad \sum M_G=0`, 'Karosseriet: ren translation, ingen drejning'],
    [r`F_r\,r=I_G\alpha,\qquad H_r-F_r=m_w a`, 'Frit hjul: kun friktionen har arm om navet'],
    [r`M-F_f\,r=I_G\alpha,\qquad F_f-H_f=m_w a`, 'Drevet hjul: drivmoment med uret, friktion fremad'],
    [r`2H_f-2H_r=m_c\,a`, 'Karosseriet vandret (to hjul i hver ende)'],
    [r`F\le\mu_s N`, 'Friktionsgrænsen mod hjulspin']
  ],
  opg: [

/* ======================= 1 · Cykelhjul og rulning ======================= */
{ lvl: 1, titel: 'Cykelhjulet: fra fart til vinkelacceleration',
  tekst: [r`En cykel kommer fra stilstand op på $7\ \text{m/s}$ ($25\ \text{km/h}$) på $4{,}0\ \text{s}$ med konstant acceleration. Hjulene ruller uden at glide, og hjulradius er $r=0{,}34\ \text{m}$.`,
          r`Find cyklens acceleration $a$, hjulets vinkelacceleration $\alpha$ og hjulets vinkelhastighed $\omega$ efter de $4{,}0\ \text{s}$.`],
  fig: FIG_RUL,
  calc: function () { var v = 7, t = 4, rr = 0.34; var a = v / t, al = a / rr, om = v / rr; return { a: a, al: al, om: om, omdr: om / (2 * PI) }; },
  svar: [{ k: 'a', lbl: r`$a$`, u: 'm/s²' }, { k: 'al', lbl: r`$\alpha$`, u: 'rad/s²' }, { k: 'om', lbl: r`$\omega$`, u: 'rad/s' }],
  hint: 'Tænk på cyklens dæk: det stykke dæk, der lige rører asfalten, står stille mod vejen. Hvor langt rykker cyklen sig, når hjulet har drejet én omgang?',
  los: [
    { h: 'Først cyklens acceleration (kun bevægelse langs vejen)', f: 'd5_KONST',
      hv: 'Accelerationen er konstant, og cyklen starter i hvile ($v_0=0$). Så er formlen for konstant acceleration lige til at bruge. Vi kender sluthastigheden og tiden og mangler accelerationen.',
      s: r`$$v=v_0+a\,t\ \Rightarrow\ 7=0+a\cdot4{,}0\ \Rightarrow\ a=\frac{7}{4{,}0}=«a|m/s²:3»\ \text{m/s}^2$$`,
      r: 'Isolér $a$: del begge sider med $t$.' },
    { h: 'Rulning: forbind navets fart med hjulets drejning', f: 'd5_ROLL',
      hv: 'Hverdagsbilleder: når hjulet ruller én hel omgang uden at glide, har cyklen flyttet sig præcis én omkreds $2\\pi r$, og hjulet har drejet $2\\pi$ rad. Fart (hvor hurtigt navet flytter sig) er derfor $\\omega$ gange $r$. Symbolerne: $v_G$ er navets hastighed, $\\omega$ er hjulets vinkelhastighed i rad/s, $r$ er hjulradius. Gælder kun uden glidning.',
      s: r`Radius er konstant, så når fart ændres med tiden, ændres $\omega$ tilsvarende, og $a_G=\alpha r$. Navets acceleration er cyklens, $a_G=a$: $$\alpha=\frac{a}{r}=\frac{«a|m/s²:3»}{0{,}34}=«al|rad/s²:3»\ \text{rad/s}^2$$`,
      r: 'Isolér $\\alpha$ i $a_G=\\alpha r$: del begge sider med $r$. Enheder: (m/s²)/m = 1/s² = rad/s² (rad er bare "ingen enhed").' },
    { h: 'Vinkelhastighed efter 4,0 s', f: 'd5_ROLL',
      hv: 'Samme rulleregel, nu på hastighederne: $v_G=7\\ \\text{m/s}$ efter de 4 s.',
      s: r`$$\omega=\frac{v_G}{r}=\frac{7}{0{,}34}=«om|rad/s:3»\ \text{rad/s}$$`,
      r: 'Isolér $\\omega$: del begge sider med $r$.',
      n: 'Tjek: ' + '«omdr|:3» omdrejninger i sekundet. Et 28-tommers hjul har omkreds ca. 2,1 m, og 7 m/s er så ca. 3,3 omdr./s. Det passer.' }
  ] },

/* ======================= 2 · Vaskemaskinens tromle ======================= */
{ lvl: 1, titel: 'Vaskemaskinetromle: inertimoment og drejemoment',
  tekst: [r`En tromle i en vaskemaskine har massen $m=9{,}0\ \text{kg}$ og inertiradius $k_G=0{,}22\ \text{m}$ om den faste aksel gennem tyngdepunktet $G$. Motoren giver tromlen et konstant moment $M=1{,}8\ \text{N m}$ fra hvile.`,
          r`Find tromlens inertimoment $I_G$ og vinkelaccelerationen $\alpha$.`],
  fig: FIG_TROM,
  calc: function () { var m = 9, k = 0.22, M = 1.8; var I = m * k * k; var al = M / I; return { I: I, al: al, om5: al * 5 }; },
  svar: [{ k: 'I', lbl: r`$I_G$`, u: 'kg·m²' }, { k: 'al', lbl: r`$\alpha$`, u: 'rad/s²' }],
  hint: 'Det er ligesom at skubbe en tung kværnsten: jo længere væk fra aksen massen sidder, desto sværere er den at få til at dreje. Inertiradius er "den afstand, hvor man kan tænke hele massen samlet".',
  los: [
    { h: 'Inertimomentet', f: 'd5_IK',
      hv: 'Inertimomentet $I_G$ måler, hvor svært et legeme er at få til at dreje om $G$. Her er inertiradius $k_G$ givet, og så er sammenhængen simpel: tænk dig, at hele massen sad samlet i afstanden $k_G$ fra aksen. Symbolerne: $m$ er massen, $k_G$ inertiradius.',
      s: r`$$I_G=m\,k_G^2=9{,}0\cdot0{,}22^2=9{,}0\cdot0{,}0484=«I|kg·m²:3»\ \text{kg m}^2$$`,
      r: 'Kvadrér først $0{,}22^2=0{,}0484$ og gang så med massen. Enheden er kg·m².' },
    { h: 'Bevægelsesligningen for rotation', f: 'd5_NEWT',
      hv: 'Aksen gennem $G$ er fast, så $G$ står stille ($a_G=0$) og kun momentligningen $\\sum M_G=I_G\\alpha$ er i spil. Den eneste, der giver moment, er motoren ($M=1{,}8$ N m; tyngde og lejekræfter går gennem aksen og har ingen arm). $\\alpha$ er vinkelaccelerationen i rad/s².',
      s: r`$$M=I_G\alpha\ \Rightarrow\ \alpha=\frac{M}{I_G}=\frac{1{,}8}{«I|kg·m²:3»}=«al|rad/s²:3»\ \text{rad/s}^2$$`,
      r: 'Isolér $\\alpha$: del begge sider med $I_G$.',
      n: 'Tjek: efter 5 s kører tromlen med «om5|rad/s:3» rad/s, altså ca. 2 omdr./s. Fint for et start-spin i en vaskemaskine.' }
  ] },

/* ======================= 3 · Karosseriets kraftligning ======================= */
{ lvl: 1, titel: 'Karosseriet translaterer: kræfterne fra hjulene',
  tekst: [r`En varevogn (karosseri uden hjul) har massen $m_c=900\ \text{kg}$ og accelererer med $a=1{,}5\ \text{m/s}^2$ på vandret vej. Hvert af de to baghjul skubber bagud på karosseriet med $H_r=20\ \text{N}$ (frit hjul). Hvert af de to forhjul trækker karosseriet fremad med $H_f$.`,
          r`Find $H_f$ pr. forhjul og nettokraften på karosseriet.`],
  fig: FIG_KAR,
  calc: function () { var mc = 900, a = 1.5, Hr = 20; var F = mc * a; var Hf = Hr + F / 2; return { F: F, Hf: Hf }; },
  svar: [{ k: 'F', lbl: r`$m_c a$`, u: 'N' }, { k: 'Hf', lbl: r`$H_f$`, u: 'N' }],
  hint: 'Karosseriet er bare en "klods", der trækkes frem. Alle fire hjul rører den, men kun de vandrette kræfter har med accelerationen at gøre.',
  los: [
    { h: 'Hvorfor er det ren translation?', f: 'd5_TRANS',
      hv: 'Karosseriet drejer ikke (vi ser bort fra vip), så $\\alpha=0$ og alle punkter har samme acceleration $a$. Så gælder Newtons 2. lov direkte på hele karosseriet, og $\\sum M_G=0$. Symbolerne: $m_c$ er karosseriets masse (uden hjul), $(a_G)_x=a$.',
      s: r`Nettokraft: $$m_c a=900\cdot1{,}5=«F|N:4»\ \text{N}$$` },
    { h: 'Vandret kraftligning, fire hjul', f: 'd5_TRANS',
      hv: 'Vandret virker kun nav-kræfterne. To forhjul trækker frem ($+H_f$), to baghjul trækker bagud ($-H_r$). Tyngde og lodrette navkræfter er lodrette og kommer ikke med i vandret.',
      s: r`$$\sum F_x=m_c a:\quad 2H_f-2H_r=m_c a\ \Rightarrow\ H_f=H_r+\frac{m_c a}{2}=20+\frac{«F|N:4»}{2}=«Hf|N:4»\ \text{N}$$`,
      r: 'Del hele ligningen med 2, og flyt $2H_r$ over på højre side (fortegnet skifter).',
      n: 'Tjek: næsten hele nettokraften skal komme fra forhjulene, og $H_f\\gg H_r$. Det passer, for baghjulene ruller bare med.' }
  ] },

/* ======================= 4 · Frit baghjul ======================= */
{ lvl: 2, titel: 'Det frie baghjul: friktion og navkraft',
  tekst: [r`Et baghjul ruller frit og skal hele tiden speedes op, fordi bilen accelererer med $a=1{,}6\ \text{m/s}^2$. Hjulet har massen $m_w=15\ \text{kg}$, radius $r=0{,}31\ \text{m}$ og inertiradius $k_G=0{,}24\ \text{m}$. Det rulles uden at glide. Navkraften fra bilen er $H_r$ (fremad), og vejen giver friktionen $F_r$ (bagud).`,
          r`Find $I_G$, $\alpha$, $F_r$ og $H_r$.`],
  fig: FIG_FRIT,
  calc: function () { var mw = 15, k = 0.24, rr = 0.31, a = 1.6; var I = mw * k * k, al = a / rr, Fr = I * al / rr, Hr = mw * a + Fr; return { I: I, al: al, Fr: Fr, Hr: Hr, ma: mw * a }; },
  svar: [{ k: 'I', lbl: r`$I_G$`, u: 'kg·m²' }, { k: 'al', lbl: r`$\alpha$`, u: 'rad/s²' }, { k: 'Fr', lbl: r`$F_r$`, u: 'N' }, { k: 'Hr', lbl: r`$H_r$`, u: 'N' }],
  hint: 'Hvem får et hjul til at dreje, når det ruller? Det er ikke navet (kraften går jo gennem centrum), men vejen, der griber fat i bunden af dæk-kanten.',
  los: [
    { h: 'Inertimoment og vinkelacceleration', f: ['d5_IK', 'd5_ROLL'],
      hv: 'Hjulet ruller uden glidning, så dets vinkelacceleration hænger fast på bilens acceleration ($a_G=\\alpha r$). Inertimomentet findes ud fra den givne inertiradius.',
      s: r`$$I_G=m_wk_G^2=15\cdot0{,}24^2=«I|kg·m²:3»\ \text{kg m}^2,\qquad \alpha=\frac{a}{r}=\frac{1{,}6}{0{,}31}=«al|rad/s²:3»\ \text{rad/s}^2$$` },
    { h: 'Fritlegemediagram for hjulet',
      hv: 'Vi isolerer hjulet. Kræfterne på det er: $H_r$ fra bilen (i navet, fremad), tyngden $m_wg$ og den lodrette navkraft $V_r$ (begge i navet), samt fra vejen normalkraften $N_r$ opad og friktionen $F_r$ bagud i berøringspunktet. Alle kræfter i navet går gennem $G$ og har ingen arm i momentligningen.',
      n: 'Hjulet drejer med uret (bilen kører mod højre), og $a$ peger mod højre.' },
    { h: 'Momentligning om navet: hvad får hjulet til at dreje?', f: 'd5_NEWT',
      hv: 'Om $G$ er det kun friktionen $F_r$, der har en arm ($r$ ned til vejen). $H_r$, $V_r$ og $m_wg$ går gennem $G$, og $N_r$ går også lodret gennem $G$. Friktionen drejer hjulet med uret, i samme retning som $\\alpha$.',
      s: r`$$\sum M_G=I_G\alpha:\quad F_r\,r=I_G\alpha\ \Rightarrow\ F_r=\frac{I_G\alpha}{r}=\frac{«I|kg·m²:3»\cdot«al|rad/s²:3»}{0{,}31}=«Fr|N:3»\ \text{N}$$`,
      r: 'Isolér $F_r$: del begge sider med $r$.' },
    { h: 'Kraftligning i vandret retning', f: 'd5_NEWT',
      hv: 'Hjulets tyngdepunkt $G$ accelererer med $a$ (bilens acceleration), så $\\sum F_x=m_wa$. $H_r$ trækker frem, $F_r$ bremser.',
      s: r`$$H_r-F_r=m_wa\ \Rightarrow\ H_r=m_wa+F_r=15\cdot1{,}6+«Fr|N:3»=«Hr|N:3»\ \text{N}$$`,
      r: 'Flyt $F_r$ over på højre side, så skifter det fortegn.',
      n: 'Tjek: $m_wa=«ma|N:3»$ N går til at flytte hjulet, og resten er friktionen, der får det til at dreje hurtigere.' }
  ] },

/* ======================= 5 · Drevet forhjul ======================= */
{ lvl: 2, titel: 'Det drevne forhjul: friktion og drivmoment',
  tekst: [r`Et forhjul med massen $m_w=16\ \text{kg}$, radius $r=0{,}28\ \text{m}$ og inertiradius $k_G=0{,}19\ \text{m}$ rulles uden at glide, mens bilen accelererer med $a=1{,}8\ \text{m/s}^2$. Navkraften fra karosseriet på hjulet er $H_f=1200\ \text{N}$ (bagud på hjulet). Bilen giver hjulet et drivmoment $M$ (med uret), og vejen giver friktionen $F_f$ fremad.`,
          r`Find $F_f$ og $M$.`],
  fig: FIG_DRIV,
  calc: function () { var mw = 16, k = 0.19, rr = 0.28, a = 1.8, Hf = 1200; var I = mw * k * k, al = a / rr; var Ff = Hf + mw * a; var M = Ff * rr + I * al; return { I: I, al: al, Ff: Ff, M: M, Ial: I * al }; },
  svar: [{ k: 'Ff', lbl: r`$F_f$`, u: 'N' }, { k: 'M', lbl: r`$M$`, u: 'N·m' }],
  hint: 'Se på hjulet som en lille bil på sin egen: gummiet "griber" i vejen og skubber hele bilen fremad. Det er friktionen, der er motorens egentlige skubbekraft.',
  los: [
    { h: 'Tegn kræfterne og find $I_G$ og $\\alpha$', f: ['d5_IK', 'd5_ROLL'],
      hv: 'På hjulet virker: $H_f$ fra karosseriet i navet (bagud, for karosseriet skubbes frem, og så skubber navet tilbage på hjulet), drivmomentet $M$ med uret, friktionen $F_f$ fremad og normalkraften $N_f$ opad. Rulning uden glidning giver $\\alpha=a/r$.',
      s: r`$$I_G=m_wk_G^2=16\cdot0{,}19^2=«I|kg·m²:3»\ \text{kg m}^2,\qquad \alpha=\frac ar=\frac{1{,}8}{0{,}28}=«al|rad/s²:3»\ \text{rad/s}^2$$` },
    { h: 'Vandret kraftligning: find friktionen', f: 'd5_NEWT',
      hv: 'Hjulets tyngdepunkt accelererer fremad med $a$. Fremad virker friktionen $F_f$, bagud virker $H_f$.',
      s: r`$$\sum F_x=m_wa:\quad F_f-H_f=m_wa\ \Rightarrow\ F_f=H_f+m_wa=1200+16\cdot1{,}8=«Ff|N:4»\ \text{N}$$`,
      r: 'Flyt $H_f$ over på højre side.' },
    { h: 'Momentligning om navet: find drivmomentet', f: 'd5_NEWT',
      hv: 'Om $G$ er det $M$ (med uret) og $F_f$ (arm $r$, drejer mod uret, fordi den peger fremad under navet), der giver moment. $\\alpha$ er med uret. Vi regner positiv med uret.',
      s: r`$$\sum M_G=I_G\alpha:\quad M-F_f\,r=I_G\alpha\ \Rightarrow\ M=F_f\,r+I_G\alpha=«Ff|N:4»\cdot0{,}28+«Ial|N·m:3»=«M|N·m:4»\ \text{N m}$$`,
      r: 'Flyt $F_fr$ over på højre side. Husk at gange kraft (N) med arm (m), så får du N·m.',
      n: 'Tjek: næsten alt moment går til at skubbe bilen frem via friktionen ($F_fr$). Kun «Ial|N·m:3» N m bruges på at speede selve hjulet op.' }
  ] },

/* ======================= 6 · Karosseriets momentligning ======================= */
{ lvl: 2, titel: 'Karosseriet: lodrette navkræfter og accelerationen',
  tekst: [r`Karosseriet i en forhjulstrukket bil har massen $m_c=1100\ \text{kg}$ (uden hjul). Tyngdepunktet $G_c$ ligger $l_1=1{,}40\ \text{m}$ foran baghjulsnavene og $l_2=1{,}20\ \text{m}$ bag forhjulsnavene, og alle nav sidder $0{,}40\ \text{m}$ under $G_c$. Pr. hjul er navkræfterne på karosseriet $H_f=900\ \text{N}$ (frem), $H_r=45\ \text{N}$ (tilbage), og forhjulene giver karosseriet reaktionsmomentet $M=310\ \text{N m}$ (mod uret).`,
          r`Brug halvdelen af bilen (to hjul i en side), og find accelerationen $a$ samt de lodrette navkræfter $V_r$ og $V_f$ pr. hjul.`],
  fig: FIG_KROP,
  calc: function () {
    var mc = 1100, l1 = 1.40, l2 = 1.20, hn = 0.40, Hf = 900, Hr = 45, M = 310;
    var a = 2 * (Hf - Hr) / mc, S = mc * g / 2;
    var Vf = (l1 * S - hn * (Hf - Hr) - M) / (l1 + l2), Vr = S - Vf;
    return { a: a, S: S, Vf: Vf, Vr: Vr, dH: Hf - Hr, mom: hn * (Hf - Hr) + M };
  },
  svar: [{ k: 'a', lbl: r`$a$`, u: 'm/s²' }, { k: 'Vr', lbl: r`$V_r$`, u: 'N' }, { k: 'Vf', lbl: r`$V_f$`, u: 'N' }],
  hint: 'Tænk på bilen, når du speeder op: forsædet trykker dig bagud, og fronten "letter". Men bilen vipper ikke, så alle momenter om tyngdepunktet skal gå op.',
  los: [
    { h: 'Vandret: find accelerationen', f: 'd5_TRANS',
      hv: 'Karosseriet translaterer. Vandret virker kun $H_f$ (frem) og $H_r$ (tilbage) fra hvert af de to hjulpar.',
      s: r`$$2H_f-2H_r=m_ca\ \Rightarrow\ a=\frac{2(900-45)}{1100}=«a|m/s²:3»\ \text{m/s}^2$$`,
      r: 'Isolér $a$: del begge sider med $m_c$.' },
    { h: 'Lodret kraftligning (halv bil)', f: 'd5_TRANS',
      hv: 'Lodret accelererer karosseriet ikke, så $\\sum F_y=0$. For halv bil bærer ét baghjul og ét forhjul halvdelen af tyngden.',
      s: r`$$V_r+V_f=\frac{m_cg}{2}=\frac{1100\cdot9{,}81}{2}=«S|N:4»\ \text{N}$$` },
    { h: 'Momentligning om $G_c$ (mod uret positiv)', f: 'd5_TRANS',
      hv: 'Karosseriet drejer ikke, så $\\sum M_{G_c}=0$. Hver kraft giver (arm × kraft): $V_r$ virker op foran for baghjulet, til venstre for $G_c$, og drejer med uret ($-l_1V_r$). $V_f$ ligger til højre for $G_c$ og drejer mod uret ($+l_2V_f$). $H_f$ virker frem 0,40 m <i>under</i> $G_c$ og drejer mod uret ($+0{,}40H_f$), mens $H_r$ virker tilbage under $G_c$ og drejer med uret ($-0{,}40H_r$). Reaktionsmomentet $M$ er mod uret ($+M$).',
      s: [r`$$-l_1V_r+l_2V_f+0{,}40\,(H_f-H_r)+M=0$$`, r`Sæt $V_r=S-V_f$ ind, hvor $S=«S|N:4»$ N: $$-1{,}40\,(S-V_f)+1{,}20V_f+0{,}40\cdot855+310=0$$ $$(1{,}40+1{,}20)V_f=1{,}40\,S-«mom|N·m:4»\ \Rightarrow\ V_f=\frac{1{,}40\cdot«S|N:4»-«mom|N·m:4»}{2{,}60}=«Vf|N:4»\ \text{N}$$`],
      r: 'Indsæt $V_r=S-V_f$, saml $V_f$-leddene og flyt konstanterne over på højre side. Dividér med $2{,}60$.' },
    { h: 'Find $V_r$', s: r`$$V_r=S-V_f=«S|N:4»-«Vf|N:4»=«Vr|N:4»\ \text{N}$$`,
      n: 'Tjek: uden acceleration ville forhjulene bære mest ($V_f=l_1S/(l_1+l_2)$, for $G_c$ ligger nærmest forhjulene). Her bærer baghjulene lidt mere, så accelerationen har flyttet vægt bagud, som den skal.' }
  ] },

/* ======================= 7 · Hele bilen som ét legeme ======================= */
{ lvl: 2, titel: 'Lastoverførsel: hele bilen som ét legeme',
  tekst: [r`En bil med forhjulstræk har den samlede masse $m=1350\ \text{kg}$ (hjulenes masse og inerti ignoreres). Tyngdepunktet $G$ ligger $h=0{,}60\ \text{m}$ over vejen, $l_1=1{,}40\ \text{m}$ foran baghjulene og $l_2=1{,}30\ \text{m}$ bag forhjulene. Bilen accelererer med $a=3{,}0\ \text{m/s}^2$. Vejens normalkræfter på de to forhjul i alt er $N_f$ og på de to baghjul i alt $N_r$.`,
          r`Find $N_f$, $N_r$ og hvor meget accelerationen flytter fra forakslen til bagakslen (sammenlignet med stilstand).`],
  fig: FIG_HEL,
  calc: function () {
    var m = 1350, l1 = 1.40, l2 = 1.30, h = 0.60, a = 3.0;
    var Nf = (l1 * m * g - h * m * a) / (l1 + l2), Nr = m * g - Nf, N0 = l1 * m * g / (l1 + l2);
    return { F: m * a, Nf: Nf, Nr: Nr, N0: N0, dN: N0 - Nf };
  },
  svar: [{ k: 'Nf', lbl: r`$N_f$`, u: 'N' }, { k: 'Nr', lbl: r`$N_r$`, u: 'N' }, { k: 'dN', lbl: r`$N_f(a=0)-N_f$`, u: 'N' }],
  hint: 'Når du speeder op, trykkes du ind i sædet, og bilens næse løfter sig lidt: vægten flytter bagud.',
  los: [
    { h: 'Frit legeme: hele bilen', f: 'd5_TRANS',
      hv: 'Hvis vi ser på hele bilen som ét stift legeme i translation, er de eneste ydre kræfter tyngden $mg$ i $G$ og vejens kræfter på dækkene. Kun den vandrette friktion kan accelerere bilen (ingen luftmodstand), og den virker i vejhøjde, altså $h$ <i>under</i> $G$. Vi kalder den samlede friktion $F$.',
      s: r`Vandret: $\sum F_x=ma\ \Rightarrow\ F=ma=«F|N:4»\ \text{N}$. Lodret: $\sum F_y=0\ \Rightarrow\ N_f+N_r=mg$.` },
    { h: 'Momentligning om $G$ (mod uret positiv)', f: 'd5_TRANS',
      hv: 'Bilen drejer ikke, så $\\sum M_G=0$. $N_r$ virker op til venstre for $G$ og drejer med uret ($-l_1N_r$). $N_f$ er til højre og drejer mod uret ($+l_2N_f$). Friktionen $F$ virker frem, $h$ under $G$, og drejer mod uret ($+hF$).',
      s: r`$$-l_1N_r+l_2N_f+h\,ma=0$$ Sæt $N_r=mg-N_f$: $$-l_1(mg-N_f)+l_2N_f+h\,ma=0\ \Rightarrow\ (l_1+l_2)N_f=l_1mg-h\,ma$$`,
      r: 'Gang parentesen ud, saml $N_f$ på venstre side og resten på højre.' },
    { h: 'Regn tallene', s: r`$$N_f=\frac{1{,}40\cdot1350\cdot9{,}81-0{,}60\cdot1350\cdot3{,}0}{2{,}70}=«Nf|N:4»\ \text{N},\qquad N_r=mg-N_f=«Nr|N:4»\ \text{N}$$`,
      r: 'Regn tælleren ud først (to led), og del så med $l_1+l_2=2{,}70$.' },
    { h: 'Sammenlign med stilstand', s: r`Ved $a=0$ er $N_f=\dfrac{l_1mg}{l_1+l_2}=«N0|N:4»$ N. Forskellen er $\dfrac{h\,ma}{l_1+l_2}=«dN|N:3»$ N.`,
      n: 'Tjek: lastoverførslen vokser med $h$ og $a$. Lav bil giver lille overførsel. Det er præcis derfor, racerbiler er lave. Brug dette som kontrol på eksamensopgavens resultat: tallene skal ligge lidt under og over stilstandsværdierne.' }
  ] },

/* ======================= 8 · Baghjulstræk, fuld opgave ======================= */
{ lvl: 3, titel: 'Baghjulstræk: alle kræfter og momentet',
  tekst: [r`En bil med <b>baghjulstræk</b> accelererer med $a=2{,}50\ \text{m/s}^2$ på vandret vej. Karosseriet vejer $m_c=1400\ \text{kg}$. Hvert af de fire hjul har $r=0{,}31\ \text{m}$, $k_G=0{,}21\ \text{m}$ og $m_w=18\ \text{kg}$. Forhjulene ruller frit, og bilen giver et moment $M$ til hvert baghjul. Ingen glidning, ingen luft- eller rullemodstand. Tyngdepunktet $G_c$ ligger $h=0{,}70\ \text{m}$ over vejen, $l_1=1{,}30\ \text{m}$ foran baghjulsnavene (B) og $l_2=1{,}50\ \text{m}$ bag forhjulsnavene (A).`,
          r`Regn på ét hjul i hver ende (halv bil) og find $H_f$ på forhjulet, $H_r$, $M$ og $V_r$ på baghjulet samt $V_f$ på forhjulet. Find også den friktionskoefficient $\mu$, som baghjulene mindst skal kunne udnytte.`],
  fig: FIG_8,
  calc: function () { var R = bil(P8); return { Hf: R.Hfri, Hr: R.Hdr, Ff: R.Ffri, Fr: R.Fdr, M: R.M, Vr: R.Vr, Vf: R.Vf, mu: R.mu, I: R.I, al: R.al, S: R.S, hn: R.hn, mom: R.hn * R.dH + R.M, Nr: R.Nr, ma: P8.mw * P8.a, mca: P8.mc * P8.a / 2 }; },
  svar: [{ k: 'Hf', lbl: r`$H_f$`, u: 'N' }, { k: 'Hr', lbl: r`$H_r$`, u: 'N' }, { k: 'M', lbl: r`$M$`, u: 'N·m' }, { k: 'Vr', lbl: r`$V_r$`, u: 'N' }, { k: 'Vf', lbl: r`$V_f$`, u: 'N' }, { k: 'mu', lbl: r`$\mu_{min}$`, u: '' }],
  hint: 'Samme tre trin som ved forhjulstræk, men rollerne er byttet: nu er det baghjulene, der ruller med drivmoment, og forhjulene, der bare løber med. Start med det frie hjul, for det kan du regne alene.',
  los: [
    { h: 'Det frie forhjul (A) alene', f: ['d5_IK', 'd5_ROLL', 'd5_NEWT'],
      hv: 'Det frie hjul har kun navkraft, friktion og lodrette kræfter, og $\\alpha=a/r$ er kendt. Så kan vi regne det uden at kende resten af bilen. Friktionen er her den eneste kraft med arm om navet, og den får hjulet til at dreje med uret.',
      s: r`$$I_G=m_wk_G^2=18\cdot0{,}21^2=«I|kg·m²:3»\ \text{kg m}^2,\qquad \alpha=\frac ar=\frac{2{,}50}{0{,}31}=«al|rad/s²:3»\ \text{rad/s}^2$$ $$F_f\,r=I_G\alpha\ \Rightarrow\ F_f=\frac{I_G\alpha}{r}=«Ff|N:3»\ \text{N}$$ $$H_f-F_f=m_wa\ \Rightarrow\ H_f=18\cdot2{,}50+«Ff|N:3»=«Hf|N:4»\ \text{N}$$`,
      r: 'Isolér $F_f$ (del med $r$), og flyt $F_f$ over på højre side i kraftligningen.' },
    { h: 'Karosseriet (translation): find $H_r$ på baghjulet', f: 'd5_TRANS',
      hv: 'Nu er rollerne byttet. Baghjulene trækker karosseriet frem (de er jo drevet), mens de frie forhjul trækker bagud på karosseriet. Karosseriet translaterer: kræfterne fra to forhjul og to baghjul giver tilsammen $m_ca$.',
      s: r`$$2H_r-2H_f=m_ca\ \Rightarrow\ H_r=H_f+\frac{m_ca}{2}=«Hf|N:4»+«mca|N:4»=«Hr|N:4»\ \text{N}$$`,
      r: 'Del ligningen med 2 og flyt $2H_f$ over.' },
    { h: 'Det drevne baghjul (B): friktion og moment', f: 'd5_NEWT',
      hv: 'På baghjulet virker nu $H_r$ <i>bagud</i> (karosseriet skubbes frem, og så skubber navet tilbage), friktionen $F_r$ fremad, og $M$ med uret. Vandret og moment om navet giver friktion og moment.',
      s: r`$$F_r-H_r=m_wa\ \Rightarrow\ F_r=«Hr|N:4»+18\cdot2{,}50=«Fr|N:4»\ \text{N}$$ $$M-F_rr=I_G\alpha\ \Rightarrow\ M=«Fr|N:4»\cdot0{,}31+«I|kg·m²:3»\cdot«al|rad/s²:3»=«M|N·m:4»\ \text{N m}$$`,
      r: 'Flyt det kendte led over på højre side, så skifter det fortegn.' },
    { h: 'Karosseriets lodrette kræfter og momentet om $G_c$', f: 'd5_TRANS',
      hv: 'Navene sidder $h-r=«hn|m:3»$ m under $G_c$. Her gælder nu: $H_r$ virker <i>frem</i> på karosseriet ved baghjulet, $H_f$ virker <i>tilbage</i> ved forhjulet, og $M$ er reaktionsmomentet fra baghjulet (mod uret). Mod uret positiv, og tyngden pr. halv bil er $S=m_cg/2=«S|N:4»$ N.',
      s: r`$$-l_1V_r+l_2V_f+(h-r)(H_r-H_f)+M=0,\qquad V_r+V_f=S$$ $$V_f=\frac{l_1S-(h-r)(H_r-H_f)-M}{l_1+l_2}=\frac{1{,}30\cdot«S|N:4»-«hn|m:3»\cdot«mca|N:4»-«M|N·m:4»}{2{,}80}=«Vf|N:4»\ \text{N}$$ $$V_r=S-V_f=«Vr|N:4»\ \text{N}$$`,
      r: 'Indsæt $V_r=S-V_f$ i momentligningen og isolér $V_f$ (samme algebra som ved forhjulstræk).' },
    { h: 'Hvilken friktion skal baghjulene kunne yde?', f: 'd5_FRIK',
      hv: 'Normalkraften på baghjulet er den lodrette navkraft plus hjulets egen vægt: $N_r=V_r+m_wg$. Friktionen $F_r$ skal ligge under grænsen $\\mu N_r$, ellers spinder hjulet.',
      s: r`$$N_r=«Nr|N:4»\ \text{N},\qquad \mu_{min}=\frac{F_r}{N_r}=\frac{«Fr|N:4»}{«Nr|N:4»}=«mu|:3»$$`,
      n: 'Tjek: tør asfalt har ca. 0,8, så der er masser af margen. Læg mærke til, at $V_r$ og $V_f$ er de samme som ved forhjulstræk: momentligningen indeholder kun summen af nav-kræfterne og $M$, og det er den samme. Det er normalkraften på det drevne hjul, der afgør, hvem der spinder først.' }
  ] },

/* ======================= 9 · Største acceleration ved lav friktion ======================= */
{ lvl: 3, titel: 'Største acceleration på glat vej (omvendt opgave)',
  tekst: [r`En bil med forhjulstræk kører på sne, hvor friktionskoefficienten mellem dæk og vej er $\mu=0{,}25$. Karosseriet vejer $m_c=1600\ \text{kg}$, og hvert af de fire hjul har $r=0{,}33\ \text{m}$, $k_G=0{,}23\ \text{m}$ og $m_w=22\ \text{kg}$. Tyngdepunktet ligger $h=0{,}65\ \text{m}$ over vejen, $l_1=1{,}55\ \text{m}$ foran baghjulsnavene og $l_2=1{,}25\ \text{m}$ bag forhjulsnavene. Baghjulene ruller frit.`,
          r`Find den største acceleration $a_{max}$, forhjulene kan give uden at spinde, og drivmomentet $M$ pr. forhjul ved den acceleration. Regn på halv bil.`],
  fig: FIG_9,
  calc: function () {
    var p = P9, I = p.mw * p.k * p.k, c = I / (p.r * p.r), S = p.mc * g / 2, hn = p.h - p.r;
    var C = 2 * p.mw + c + p.mc / 2, D = (C + c) * p.r;
    var A0 = p.l1 * S / (p.l1 + p.l2), B = (hn * p.mc / 2 + D) / (p.l1 + p.l2);
    var a = p.mu * (A0 + p.mw * g) / (C + p.mu * B);
    var bb = bil({ a: a, mc: p.mc, mw: p.mw, r: p.r, k: p.k, l1: p.l1, l2: p.l2, h: p.h, drev: 'F' });
    return { I: I, c: c, S: S, hn: hn, C: C, D: D, A0: A0, B: B, a: a, M: bb.M, Ff: bb.Fdr, Nf: bb.Nf, mu: bb.mu };
  },
  svar: [{ k: 'a', lbl: r`$a_{max}$`, u: 'm/s²' }, { k: 'M', lbl: r`$M$`, u: 'N·m' }],
  hint: 'Ligesom en bil på is: når friktionen ikke kan følge med, spinder hjulet. Alt i opgaven er proportionalt med a, og det gør friktionsligningen til en almindelig ligning med én ukendt.',
  los: [
    { h: 'Alle hjulkræfter skrevet som faktor gange $a$', f: ['d5_IK', 'd5_ROLL', 'd5_NEWT', 'd5_TRANS'],
      hv: 'Vi vil skrive $F_f$, $M$ og $V_f$ som funktion af $a$. Det frie baghjul: $F_r=I_G\\alpha/r=\\dfrac{I_G}{r^2}a=c\\,a$ med $c=I_G/r^2$. Derefter følger de øvrige kræfter af kraftligningerne i samme rækkefølge som ved en almindelig forhjulstræks-opgave.',
      s: [r`$I_G=m_wk_G^2=22\cdot0{,}23^2=«I|kg·m²:3»$ kg m², $\ c=\dfrac{I_G}{r^2}=«c|kg:3»$ kg (en "ækvivalent masse" for rotationen).`,
          r`$H_r=(m_w+c)a$, $\ H_f=H_r+\dfrac{m_c}{2}a$, $\ F_f=H_f+m_wa=\left(2m_w+c+\dfrac{m_c}{2}\right)a=C\,a$ med $C=«C|kg:4»$ kg.`,
          r`$M=F_fr+I_G\alpha=(C+c)\,r\,a=D\,a$ med $D=«D|:4»$ kg m.`],
      r: 'Hver kraft er en konstant gange $a$, fordi hjulet starter fra hvile og alle sammenhænge er lineære.' },
    { h: 'Lodret navkraft foran som funktion af $a$', f: 'd5_TRANS',
      hv: 'Momentligningen om $G_c$ for karosseriet (som i den almindelige løsning) giver $V_f$. Forskellen på de to hjulpars nav-kræfter er $H_f-H_r=\\tfrac12m_ca$, og $M=Da$.',
      s: r`$$V_f=\frac{l_1S-(h-r)\tfrac12m_ca-M}{l_1+l_2}=A_0-B\,a,\qquad A_0=\frac{l_1S}{l_1+l_2}=«A0|N:4»\ \text{N},\quad B=\frac{(h-r)\tfrac12m_c+D}{l_1+l_2}=«B|kg:4»\ \text{kg}$$`,
      n: 'Her er $S=m_cg/2=«S|N:4»$ N og $h-r=«hn|m:3»$ m.' },
    { h: 'Normalkraft og friktionsgrænse', f: 'd5_FRIK',
      hv: 'Normalkraften på forhjulet er den lodrette navkraft plus hjulets egen vægt, $N_f=V_f+m_wg$. Ved grænsen til hjulspin er $F_f=\\mu N_f$. Begge sider er lineære i $a$, så vi får en ligning med én ukendt.',
      s: r`$$C\,a=\mu\,(A_0+m_wg-B\,a)\ \Rightarrow\ a\,(C+\mu B)=\mu\,(A_0+m_wg)$$ $$a_{max}=\frac{\mu\,(A_0+m_wg)}{C+\mu B}=\frac{0{,}25\,(«A0|N:4»+22\cdot9{,}81)}{«C|kg:4»+0{,}25\cdot«B|kg:4»}=«a|m/s²:3»\ \text{m/s}^2$$`,
      r: 'Gang parentesen ud, saml $a$-leddene på venstre side, og del med faktoren foran $a$.' },
    { h: 'Drivmomentet ved grænsen', s: r`$$M=D\,a_{max}=«D|:4»\cdot«a|m/s²:3»=«M|N·m:4»\ \text{N m}$$`,
      n: 'Tjek: friktionen foran er $F_f=C a=«Ff|N:4»$ N og normalkraften $N_f=«Nf|N:4»$ N. Forholdet $F_f/N_f=«mu|:3»$ er netop $\\mu=0{,}25$. Dermed passer begge sider. På tør asfalt ($\\mu\\approx0{,}8$) er grænsen ca. tre gange større.' }
  ] },

/* ======================= 10 · Eksamens-tvilling ======================= */
{ lvl: 3, eks: true, titel: 'Eksamens-tvilling: bil med forhjulstræk',
  tekst: [r`En bil med forhjulstræk accelererer med $a=2{,}40\ \text{m/s}^2$ på en vandret vej. Karosseriet (uden hjul) vejer $m_c=1500\ \text{kg}$ og har tyngdepunktet $G_c$ i højden $h=0{,}80\ \text{m}$ over vejen. Hvert af de fire hjul har $r=32\ \text{cm}$, $k_G=22\ \text{cm}$ og $m_w=18\ \text{kg}$. Baghjulene ruller frit, og bilen giver et moment $M$ til hvert forhjul. Ingen glidning, ingen luft- eller rullemodstand. Afstanden fra $G_c$ til baghjulsnavene (B) er $l_1=1{,}60\ \text{m}$, og til forhjulsnavene (A) er den $l_2=1{,}40\ \text{m}$.`,
          r`Find $V_r$, $H_r$ på hvert baghjul og $V_f$, $H_f$, $M$ på hvert forhjul.`],
  fig: FIG_10,
  calc: function () { var R = bil(P10); return { Vr: R.Vr, Hr: R.Hfri, Vf: R.Vf, Hf: R.Hdr, M: R.M, I: R.I, al: R.al, Fr: R.Ffri, Ff: R.Fdr, S: R.S, hn: R.hn, mom: R.hn * R.dH + R.M, mca: P10.mc * P10.a / 2, Nfs: R.Nfstat, mu: R.mu, Nf: R.Nf }; },
  svar: [{ k: 'Vr', lbl: r`$V_r$`, u: 'N' }, { k: 'Hr', lbl: r`$H_r$`, u: 'N' }, { k: 'Vf', lbl: r`$V_f$`, u: 'N' }, { k: 'Hf', lbl: r`$H_f$`, u: 'N' }, { k: 'M', lbl: r`$M$`, u: 'N·m' }],
  hint: 'Tre trin, som i opgave 4 til 6: først det frie baghjul (rulning giver friktion og $H_r$), så karosseriet og forhjulet (giver $H_f$ og $M$), til sidst momentligningen om $G_c$ (giver $V_r$ og $V_f$).',
  los: [
    { h: 'Trin 1: baghjulet, inertimoment og vinkelacceleration', f: ['d5_IK', 'd5_ROLL'],
      hv: 'Hjulet ruller uden glidning, så $\\alpha=a/r$. Inertimomentet findes med inertiradius.',
      s: r`$$I_G=m_wk_G^2=18\cdot0{,}22^2=«I|kg·m²:4»\ \text{kg m}^2,\qquad \alpha=\frac{a}{r}=\frac{2{,}40}{0{,}32}=«al|rad/s²:4»\ \text{rad/s}^2$$` },
    { h: 'Trin 1: baghjulet, friktion og $H_r$', f: 'd5_NEWT',
      hv: 'Baghjulet er frit: kun friktionen $F_r$ har arm om navet. Fritlegemediagram: $H_r$ fremad i navet, $F_r$ bagud i berøringspunktet, lodrette kræfter gennem $G$.',
      s: r`$$F_rr=I_G\alpha\ \Rightarrow\ F_r=\frac{I_G\alpha}{r}=«Fr|N:4»\ \text{N}$$ $$H_r-F_r=m_wa\ \Rightarrow\ H_r=18\cdot2{,}40+«Fr|N:4»=«Hr|N:4»\ \text{N}$$`,
      r: 'Isolér $F_r$ ved at dele med $r$. Flyt $F_r$ over i kraftligningen.' },
    { h: 'Trin 2: karosseriet, find $H_f$', f: 'd5_TRANS',
      hv: 'Karosseriet translaterer. Vandret trækker forhjulene frem ($H_f$) og baghjulene bagud ($H_r$), to af hver.',
      s: r`$$2H_f-2H_r=m_ca\ \Rightarrow\ H_f=H_r+\frac{m_ca}{2}=«Hr|N:4»+«mca|N:4»=«Hf|N:4»\ \text{N}$$`,
      r: 'Del med 2 og flyt $2H_r$ over på højre side.' },
    { h: 'Trin 3: forhjulet, friktion og drivmoment', f: 'd5_NEWT',
      hv: 'Forhjulet får $H_f$ <i>bagud</i> på navet, friktionen $F_f$ fremad og drivmomentet $M$ med uret. Så vandret og moment om navet.',
      s: r`$$F_f-H_f=m_wa\ \Rightarrow\ F_f=«Hf|N:4»+18\cdot2{,}40=«Ff|N:4»\ \text{N}$$ $$M-F_fr=I_G\alpha\ \Rightarrow\ M=«Ff|N:4»\cdot0{,}32+«I|kg·m²:4»\cdot«al|rad/s²:4»=«M|N·m:4»\ \text{N m}$$`,
      r: 'Flyt $F_fr$ over på højre side. Kraft i N gange arm i m giver N·m.' },
    { h: 'Trin 4: lodrette kræfter og momentet om $G_c$', f: 'd5_TRANS',
      hv: 'Karosseriet drejer ikke, så $\\sum M_{G_c}=0$. Navene sidder $h-r=«hn|m:3»$ m under $G_c$. $V_r$ er til venstre for $G_c$ (med uret, $-l_1V_r$), $V_f$ til højre (mod uret, $+l_2V_f$). $H_f$ frem og $H_r$ tilbage virker under $G_c$ og drejer mod uret og med uret. $M$ er reaktionsmomentet mod uret. Halv bil: $V_r+V_f=S=«S|N:4»$ N.',
      s: r`$$-l_1V_r+l_2V_f+(h-r)(H_f-H_r)+M=0,\qquad V_r=S-V_f$$ $$V_f=\frac{l_1S-(h-r)(H_f-H_r)-M}{l_1+l_2}=\frac{1{,}60\cdot«S|N:4»-«hn|m:3»\cdot«mca|N:4»-«M|N·m:4»}{3{,}00}=«Vf|N:4»\ \text{N}$$ $$V_r=S-V_f=«Vr|N:4»\ \text{N}$$`,
      r: 'Indsæt $V_r=S-V_f$, saml $V_f$-leddene, flyt resten over og del med $l_1+l_2=3{,}00$.' },
    { h: 'Tjek', f: 'd5_FRIK',
      hv: 'To hurtige tjek fanger de fleste fejl. Først stilstand: ved $a=0$ ville forakslen bære $V_f=l_1S/(l_1+l_2)=«Nfs|N:4»$ N, så accelerationen har flyttet vægt bagud, som den skal. Så friktionen: normalkraften foran er $N_f=V_f+m_wg=«Nf|N:4»$ N.',
      s: r`$$\mu_{min}=\frac{F_f}{N_f}=\frac{«Ff|N:4»}{«Nf|N:4»}=«mu|:3»$$`,
      n: 'Tjek: tør asfalt giver ca. 0,8, så der er ingen hjulspin. Nøgle til metoden: hjulet isoleres først (rulning), karosseriet derefter (translation), og til sidst momentet om $G_c$.' }
  ] }
  ]
};
})();
