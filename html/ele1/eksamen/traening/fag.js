/* fag.js · én fælles motor (træningsside, tavle og tavle-bibliotek) til flere fag.
   Faget vælges med ?fag=dyn2 / ?fag=mem1 (uden parameter: ele1). Hvert fags opgavedata (TEMA, FORM, GRUND)
   ligger i fagets egen mappe og indlæses herfra. Skal indlæses EFTER ../assets/ele.js (num, Cx) og FØR tavle.js. */
(function () {
'use strict';
var PI = Math.PI;
var ELE = { '': 1, 'V': 1, 'A': 1, 'Ω': 1, 'W': 1, 'VA': 1, 'var': 1, 'F': 1, 'H': 1, 's': 1, 'C': 1, 'J': 1, 'Hz': 1, '°': 1, 'rad': 1, 'rad/s': 1,
  'mA': 1e-3, 'µA': 1e-6, 'mV': 1e-3, 'kΩ': 1e3, 'MΩ': 1e6, 'µF': 1e-6, 'nF': 1e-9, 'mF': 1e-3, 'mH': 1e-3, 'ms': 1e-3, 'µs': 1e-6, 'mC': 1e-3, 'µC': 1e-6, 'mJ': 1e-3,
  'kW': 1e3, 'kVA': 1e3, 'kvar': 1e3, 'kHz': 1e3 };
/* mekanik: facit gemmes i SI-grundenheder (N, m, Pa, kg, s, rad); enheden i svar/«k|enhed» omregner */
var MEK = { '': 1, '%': 0.01, '°': 1, 'rad': 1,
  'N': 1, 'kN': 1e3, 'MN': 1e6, 'N·m': 1, 'kN·m': 1e3, 'N·mm': 1e-3, 'N/m': 1, 'kN/m': 1e3, 'N/mm': 1e3, 'N·s/m': 1, 'N·m·s/rad': 1, 'N·m/rad': 1,
  'Pa': 1, 'kPa': 1e3, 'MPa': 1e6, 'GPa': 1e9, 'bar': 1e5,
  'm': 1, 'cm': 1e-2, 'mm': 1e-3, 'µm': 1e-6, 'm²': 1, 'cm²': 1e-4, 'mm²': 1e-6, 'm³': 1, 'mm³': 1e-9, 'cm³': 1e-6, 'm⁴': 1, 'mm⁴': 1e-12, 'cm⁴': 1e-8,
  'm/s': 1, 'km/h': 1 / 3.6, 'm/s²': 1, 'rad/s': 1, 'rad/s²': 1, 'omdr/min': 2 * PI / 60, 'Hz': 1,
  'kg': 1, 'g': 1e-3, 'kg·m²': 1, 'kg/m': 1, 'kg/m³': 1,
  's': 1, 'ms': 1e-3, 'min': 60, 'h': 3600,
  'J': 1, 'kJ': 1e3, 'W': 1, 'kW': 1e3,
  'mio. omdr.': 1e6, 'omdr.': 1 };
function tema(n) { var a = []; for (var i = 1; i <= n; i++) a.push('tema' + (i < 10 ? '0' : '') + i + '.js'); return a; }
function mk() { var u = {}, k; for (k in MEK) u[k] = MEK[k]; return u; }
var FAGE = {
  ele1: { navn: 'ELE1', dir: '', data: ['opgaver.js', 'opgaver_2026.js', 'los_1.js', 'los_2.js', 'los_3.js', 'los_4.js', 'los_5.js'], unit: ELE, rms: true, spm: 'Spm.', store: 'ele1eks_v1',
    deck: function (n) { return '../spm' + n + '/index.html'; }, oversigt: '../index.html', bog: 'Hambley' },
  dyn2: { navn: 'DYN2', dir: '../../../dyn2/eksamen/traening/', data: ['opgaver.js'].concat(tema(10)), unit: mk(), spm: 'Opg.', store: 'dyn2eks_v1',
    deck: function (n) { return '../../../dyn2/eksamen/opg' + (n < 10 ? '0' : '') + n + '/'; }, oversigt: '../../../dyn2/eksamen/index.html', bog: 'Hibbeler' },
  mem1: { navn: 'MEM1', dir: '../../../mem1/praesentation/traening/', data: ['opgaver.js'].concat(tema(9)), unit: mk(), spm: 'Spm.', store: 'mem1eks_v1',
    deck: function (n) { return '../../../mem1/praesentation/spm' + n + '/'; }, oversigt: '../../../mem1/praesentation/index.html', bog: 'Hamrock' }
};
var id = (new URLSearchParams(location.search).get('fag') || 'ele1').toLowerCase();
if (!FAGE[id]) id = 'ele1';
var F = window.FAG = FAGE[id];
F.id = id;
F.q = id === 'ele1' ? '' : 'fag=' + id;
/* link til en af motorens sider, med faget bevaret: F.url('tavle.html', 't=1&o=2') */
F.url = function (side, params) { var p = [F.q, params].filter(Boolean).join('&'); var h = side.split('#'); return h[0] + (p ? '?' + p : '') + (h[1] ? '#' + h[1] : ''); };
F.data.forEach(function (f) { document.write('<script src="' + F.dir + f + '?v=20261218a"><\/script>'); });
})();
