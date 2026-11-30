/* opgaver.js · DYN2 eksamenstræning: 10 temaer (ét pr. opgave i eksamenssæt A26) × 10 progressive opgaver.
   Selve opgaverne ligger i temaNN.js (TEMA[N-1] = {...}). Motoren er fælles: ../../../ele1/eksamen/traening/ (?fag=dyn2).
   calc() regner facit i SI-enheder. «nøgle|enhed» i teksten erstattes af det regnede tal. Bog: Hibbeler, Engineering Mechanics: Dynamics. */
(function () {
'use strict';
var r = String.raw;
var KORT = ['Buesav', 'Slidset led', 'Muffer', 'Wiren brister', 'Forhjulstræk', 'Stang og cylinder', 'Skråplan', 'Fjeder og dæmper', 'Skive og stang', 'Tre fjedre'];
window.TEMA = KORT.map(function (k) { return { kort: k, titel: k, under: 'Opgaverne til dette tema er på vej.', formler: [], opg: [] }; });
window.FORM = window.FORM || {};
window.LOS = window.LOS || {};
/* grundformler til tavlens ∑ Formler (ud over temaernes egne formelkort) */
window.GRUND = [
  [r`v_B=v_A+\omega\times r_{B/A}`, 'Relativ hastighed mellem to punkter på samme stive legeme'],
  [r`a_B=a_A+\alpha\times r_{B/A}-\omega^2 r_{B/A}`, 'Relativ acceleration: tangential- og normalled'],
  [r`a_t=\alpha r,\quad a_n=\omega^2 r=\dfrac{v^2}{r}`, 'Tangential- og normalacceleration i cirkelbevægelse'],
  [r`\textstyle\sum F_x=m(a_G)_x,\ \sum F_y=m(a_G)_y,\ \sum M_G=I_G\alpha`, 'Bevægelsesligningerne for et stift legeme i planen'],
  [r`I_O=I_G+md^2`, 'Parallelakse-sætningen (Steiner)'],
  [r`I_G=\tfrac1{12}mL^2,\quad I_G=\tfrac12 mr^2`, 'Slank stang om midten, massiv skive om centrum'],
  [r`T_1+\textstyle\sum U_{1-2}=T_2`, 'Arbejde-energi-princippet'],
  [r`T=\tfrac12 mv_G^2+\tfrac12 I_G\omega^2`, 'Kinetisk energi af et stift legeme'],
  [r`V_g=Wy,\quad V_e=\tfrac12 ks^2`, 'Potentiel energi: tyngde og fjeder'],
  [r`\omega_n=\sqrt{k/m},\quad f=\dfrac{\omega_n}{2\pi},\quad \tau=\dfrac1f`, 'Udæmpet egensvingning'],
  [r`\zeta=\dfrac{c}{c_c},\quad c_c=2m\omega_n,\quad \omega_d=\omega_n\sqrt{1-\zeta^2}`, 'Dæmpningsforhold og dæmpet egenfrekvens']];
})();
