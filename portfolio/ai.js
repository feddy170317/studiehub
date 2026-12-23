// AI as a tool: two meshing gears (me and AI) and a calculation with a mistake to find.
{
const $ = s => document.querySelector(s), l = () => document.documentElement.lang === 'en' ? 1 : 0, still = matchMedia('(prefers-reduced-motion:reduce)').matches;

/* 1. The gears. a:1 = the AI gear is in mesh. */
const STEP = [
 {t:['Kravene','The requirements'], d:['Hvad skal maskinen kunne, og hvad må aldrig ske? Det skriver jeg ned først.','What must the machine do, and what must never happen? I write that down first.']},
 {t:['Metode og antagelser','Method and assumptions'], d:['Jeg tegner kræfterne, vælger metoden i lærebogen og noterer hver antagelse med kilde.','I draw the forces, pick the method from the textbook and note every assumption with its source.']},
 {a:1, t:['Byg og prøv af','Build and try out'], d:['AI skriver kode, samler overblik og prøver varianter. Flere agenter kan arbejde samtidig.','AI writes code, gathers the overview and tries variants. Several agents can work at once.']},
 {a:1, t:['Led efter fejl','Hunt for errors'], d:['En ny AI, der ikke har set arbejdet før, leder efter forkerte enheder, gamle tal og huller.','A fresh AI that has not seen the work before looks for wrong units, outdated figures and gaps.']},
 {t:['Regn efter','Check the figures'], d:['Tallene skal passe med bog, datablad eller måling. Gør de ikke det, går jeg et trin tilbage.','The figures must agree with the book, a data sheet or a measurement. If not, I go back a step.']},
 {t:['Beslut','Decide'], d:['Jeg vælger og skriver begrundelsen i en log. Jeg skal kunne forklare hvert tal bagefter.','I choose and log the reason. I must be able to explain every figure afterwards.']},
];
const M = 13, Z = [48,16], R = Z.map(z => z*M/2), CX = 330, CY = 330, AX = CX+R[0]+R[1], OUT = 46, P = 360/Z[1];
function gear(z) { // involute teeth, 20 degrees, a tooth centred on angle 0
  const r = z*M/2, rb = r*Math.cos(Math.PI/9), ra = r+M, rf = r-1.25*M, inv = a => Math.tan(a)-a, half = Math.PI/2/z*.97 + inv(Math.PI/9), p = [];
  for (let i = 0; i < z; i++) { const c = i*2*Math.PI/z, f = []; for (let k = 0; k <= 5; k++) { const q = Math.max(rf,rb)+(ra-Math.max(rf,rb))*k/5; f.push([q, half-inv(Math.acos(Math.min(1,rb/q)))]); }
    p.push([rf,c-f[0][1]*1.12], ...f.map(([q,a]) => [q,c-a]), ...f.reverse().map(([q,a]) => [q,c+a]), [rf,c+f[5][1]*1.12]); }
  return 'M' + p.map(([q,a]) => (q*Math.cos(a)).toFixed(1)+' '+(q*Math.sin(a)).toFixed(1)).join('L') + 'Z';
}
const ring = (r,x=0,y=0) => `M${x-r} ${y}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0Z`, HOLE = 50, HR = 200;
const holes = STEP.map((s,i) => [HR*Math.cos(-i*Math.PI/3), HR*Math.sin(-i*Math.PI/3)]);
const big = gear(Z[0]) + holes.map(h => ring(HOLE,...h)).join('') + 'M-15 -58.1A60 60 0 1 0 15 -58.1V-78H-15Z', small = gear(Z[1]);
$('#gears').innerHTML = `<defs><path id="g-me" fill-rule="evenodd" d="${big}"/><path id="g-ai" d="${small}"/></defs>
<g class="ai"><g class="edge">${[14,10,6,2].map(y => `<g transform="translate(0 ${y})"><use class="r1" href="#g-ai"/></g>`).join('')}</g><use class="r1 face" href="#g-ai"/><circle class="rim" r="66"/><text y="17">AI</text></g>
<g transform="translate(${CX} ${CY})"><g class="edge">${[14,10,6,2].map(y => `<g transform="translate(0 ${y})"><use class="r0" href="#g-me"/></g>`).join('')}</g><g class="r0"><use class="face" href="#g-me"/><circle class="rim" r="268"/><circle class="rim" r="112"/>${holes.map((h,i) => `<g class="no${STEP[i].a?' a':''}" data-i="${i}" transform="translate(${h[0].toFixed(1)} ${h[1].toFixed(1)})"><circle r="${HOLE}"/><text y="14">${i+1}</text></g>`).join('')}</g><text class="mig" y="12"></text></g>`;
const svg = $('#gears'), aiG = svg.querySelector('.ai'), r0 = svg.querySelectorAll('.r0'), r1 = svg.querySelectorAll('.r1'), nos = [...svg.querySelectorAll('.no')], list = $('#loop'), stat = $('#mesh');
let th = 0, to = 0, on = 0, e = 0, ph = P/2, from = P/2, k = 0, cur = 0, raf = 0, last = 0, tour = 0, grab = null;
const mesh = () => P/2 - th*Z[0]/Z[1];
function paint() {
  const x = AX + OUT*(1-e); aiG.setAttribute('transform', `translate(${x.toFixed(2)} ${CY})`);
  r0.forEach(n => n.setAttribute('transform', `rotate(${th.toFixed(3)})`)); r1.forEach(n => n.setAttribute('transform', `rotate(${ph.toFixed(3)})`));
  nos.forEach(n => n.lastChild.setAttribute('transform', `rotate(${(-th).toFixed(2)})`));
}
function tick(t) {
  const dt = Math.min(40, t-last || 16); last = t;
  if (on && e === 0) { from = ph; k = Math.round((ph-mesh())/P)*P; }
  e = on ? Math.min(1, e+dt/420) : Math.max(0, e-dt/420);
  if (grab === null && (on ? e === 1 : e === 0)) { const d = to-th, v = Math.max(.02, Math.min(.11, Math.abs(d)*.006))*dt; th = Math.abs(d) <= v ? to : th+Math.sign(d)*v; }
  if (e > 0) { const g = mesh()+k; ph = on && e < .5 ? from+(g-from)*e*2 : g; }
  paint(); raf = grab !== null || th !== to || e !== on ? requestAnimationFrame(tick) : 0;
}
const run = () => { if (still) { e = on; th = to; ph = mesh(); paint(); } else if (!raf) { last = 0; raf = requestAnimationFrame(tick); } };
function mark(i) { cur = i; on = STEP[i].a ? 1 : 0; [...list.children].forEach((b,n) => b.setAttribute('aria-pressed', n === i)); nos.forEach((n,j) => n.classList.toggle('on', j === i)); svg.classList.toggle('in', !!on); stat.textContent = (on ? ['AI er koblet ind','AI is engaged'] : ['AI er koblet ud','AI is disengaged'])[l()]; stat.className = on ? 'in' : ''; }
function go(i) { mark(i); const w = i*60; to = w + Math.round((th-w)/360)*360; run(); if (list.scrollWidth > list.clientWidth+4) { const b = list.children[i]; list.scrollTo({left:b.offsetLeft-(list.clientWidth-b.offsetWidth)/2, behavior:still?'auto':'smooth'}); } }
const stop = () => { clearInterval(tour); tour = 0; $('#run').textContent = ['Kør hele processen','Run the whole process'][l()]; };
function start() { clearInterval(tour); go(0); $('#run').textContent = ['Stop','Stop'][l()]; tour = setInterval(() => cur < 5 ? go(cur+1) : stop(), 2600); }
$('#run').onclick = () => tour ? stop() : start();
list.onclick = ev => { const b = ev.target.closest('button'); if (b) { stop(); go([...list.children].indexOf(b)); } };
const ang = ev => { const r = svg.getBoundingClientRect(), s = r.width/svg.viewBox.baseVal.width; return Math.atan2(ev.clientY-r.top-CY*s, ev.clientX-r.left-CX*s)*180/Math.PI; };
svg.onpointerdown = ev => { if (!ev.target.closest('.r0')) return; stop(); grab = {a:ang(ev), n:ev.target.closest('.no'), m:0}; svg.setPointerCapture(ev.pointerId); run(); };
svg.onpointermove = ev => { if (!grab) return; let d = ang(ev)-grab.a; d -= Math.round(d/360)*360; grab.a += d; grab.m += Math.abs(d); if (grab.m < 2) return; th += d; to = th; const i = ((Math.round(th/60)%6)+6)%6; if (i !== cur) mark(i); if (still) { e = on; ph = mesh(); paint(); } };
svg.onpointerup = svg.onpointercancel = () => { if (!grab) return; const g = grab; grab = null; go(g.m < 2 && g.n ? +g.n.dataset.i : cur); };
new IntersectionObserver((es,o) => es.forEach(x => { if (x.isIntersecting) { o.disconnect(); if (!still) start(); } }), {threshold:.6}).observe(svg);

/* 2. Find the mistake. A made-up example: 4 kN in the middle of 300 mm, shaft d = 25 mm, Re = 235 MPa, requirement n = 1.5. Right: W = 1534 mm3, 196 MPa, n = 1.2. */
const LINE = [
 {h:['Bøjningsmoment','Bending moment'], f:['M = F · L / 4 = 4.000 · 300 / 4 = 300.000 Nmm','M = F · L / 4 = 4,000 · 300 / 4 = 300,000 Nmm'], s:['Den holder. En kraft midt mellem to lejer giver F · L / 4.','That one holds. A force midway between two bearings gives F · L / 4.']},
 {h:['Modstandsmoment','Section modulus'], f:['W = π · d³ / 16 = π · 25³ / 16 = 3.068 mm³','W = π · d³ / 16 = π · 25³ / 16 = 3,068 mm³'], g:['W = π · d³ / 32 = π · 25³ / 32 = 1.534 mm³','W = π · d³ / 32 = π · 25³ / 32 = 1,534 mm³'], s:['Fundet. π · d³ / 16 gælder vridning. Ved bøjning er det π · d³ / 32, så spændingen er dobbelt så stor, og akslen dumper.','Found it. π · d³ / 16 is for torsion. In bending it is π · d³ / 32, so the stress is twice as high and the shaft fails.']},
 {h:['Bøjningsspænding','Bending stress'], f:['σ = M / W = 300.000 / 3.068 = 98 MPa','σ = M / W = 300,000 / 3,068 = 98 MPa'], g:['σ = M / W = 300.000 / 1.534 = 196 MPa','σ = M / W = 300,000 / 1,534 = 196 MPa'], s:['Divisionen er rigtig. Men er tallet, den dividerer med, også?','The division is right. But is the number it divides by?']},
 {h:['Sikkerhed','Safety factor'], f:['n = 235 / 98 = 2,4. Akslen er godkendt.','n = 235 / 98 = 2.4. The shaft is approved.'], g:['n = 235 / 196 = 1,2. Under kravet på 1,5.','n = 235 / 196 = 1.2. Below the requirement of 1.5.'], s:['Den følger bare af linjen før. Fejlen ligger tidligere.','It only follows from the line before. The mistake is earlier.']},
];
let hit = -1, found = false; const lines = $('#lines');
function sum() { const L = l(); lines.innerHTML = LINE.map((x,i) => `<button class="${found && x.g ? 'fix' : hit === i ? 'fine' : ''}"${found ? ' disabled' : ''}><b>${x.h[L]}</b><span>${found && x.g ? `<s>${x.f[L]}</s>${x.g[L]}` : x.f[L]}</span></button>`).join('');
  $('#say').textContent = found ? LINE[1].s[L] : hit >= 0 ? LINE[hit].s[L] : ['Én af de fire linjer er forkert. Klik på den.','One of the four lines is wrong. Click it.'][L]; $('#say').className = found ? 'won' : ''; $('#again').hidden = !found; $('#beam').setAttribute('class', found ? 'bad' : ''); }
lines.onclick = ev => { const b = ev.target.closest('button'); if (!b || found) return; hit = [...lines.children].indexOf(b); found = hit === 1; sum(); if (found) $('#again').focus({preventScroll:true}); else lines.children[hit].focus({preventScroll:true}); };
$('#again').onclick = () => { hit = -1; found = false; sum(); lines.firstChild.focus({preventScroll:true}); };

function draw() { const L = l(); list.innerHTML = STEP.map((s,i) => `<button class="${s.a?'a':''}"><i>${i+1}</i><b>${s.t[L]}<em>${s.a ? 'AI' : ['Mig','Me'][L]}</em></b><span>${s.d[L]}</span></button>`).join(''); svg.querySelector('.mig').textContent = ['Mig','Me'][L]; mark(cur); $('#run').textContent = tour ? 'Stop' : ['Kør hele processen','Run the whole process'][L]; sum(); }
addEventListener('lang', draw); draw(); paint();
}
