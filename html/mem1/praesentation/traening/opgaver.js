/* opgaver.js · MEM1 eksamenstræning: 9 temaer (den nye eksamensliste med 9 spørgsmål) × 10 progressive opgaver.
   Selve opgaverne ligger i temaNN.js (TEMA[N-1] = {...}). Motoren er fælles: ../../../ele1/eksamen/traening/ (?fag=mem1).
   calc() regner facit i SI-enheder. «nøgle|enhed» i teksten erstattes af det regnede tal. Bog: Hamrock, Fundamentals of Machine Elements. */
(function () {
'use strict';
var r = String.raw;
var KORT = ['Søjleknækning', 'Trykbeholder', 'Aksel', 'Rulleleje', 'Lewis', 'Kraftskrue', 'Fjeder', 'Lamelkobling', 'Remtræk'];
window.TEMA = KORT.map(function (k) { return { kort: k, titel: k, under: 'Opgaverne til dette tema er på vej.', formler: [], opg: [] }; });
window.FORM = window.FORM || {};
window.LOS = window.LOS || {};
/* grundformler til tavlens ∑ Formler (ud over temaernes egne formelkort) */
window.GRUND = [
  [r`\sigma=\dfrac{P}{A}`, 'Normalspænding: kraft pr. areal'],
  [r`\sigma=\dfrac{Mc}{I},\quad \tau=\dfrac{Tr}{J}`, 'Bøjespænding og vridningsspænding'],
  [r`I=\dfrac{\pi d^4}{64},\quad J=\dfrac{\pi d^4}{32}`, 'Inertimoment og polært inertimoment, massiv rund aksel'],
  [r`I=\dfrac{bh^3}{12}`, 'Inertimoment, rektangel om sin tyngdeakse'],
  [r`\sigma_e=\sqrt{\sigma^2+3\tau^2}`, 'von Mises for bøjning plus vridning'],
  [r`n_s=\dfrac{S_y}{\sigma_e}`, 'Sikkerhedsfaktor mod flydning'],
  [r`P=T\omega,\quad \omega=\dfrac{2\pi N}{60}`, 'Effekt, moment og omdrejningstal (N i omdr/min)'],
  [r`k=\dfrac{P}{\delta}`, 'Fjederkonstant: kraft pr. udbøjning'],
  [r`F=\mu N`, 'Coulomb-friktion']];
})();
