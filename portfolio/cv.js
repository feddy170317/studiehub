// CV road (the robot clears snow as you scroll) and the recommendation letter.
{
const $ = s => document.querySelector(s), still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const HUB = 'https://feddy170317.github.io/studiehub/';
const l = () => document.documentElement.lang === 'en' ? 1 : 0;

// y: year, r: role, w: where, d: text, f: key figures, sub: projects. All texts are [dansk, engelsk].
const ROAD = [
 {land:['Danmark, 2025 til nu','Denmark, 2025 to now']},
 {y:['2025–nu','2025–now'], r:['Maskiningeniør, 3. semester','Mechanical engineering, 3rd semester'], w:['VIA University College, Horsens','VIA University College, Horsens'],
  sub:[[['Autonom snerydningsrobot, efterår 2026','Autonomous snow-clearing robot, autumn 2026'],['Gruppe på tre. Drivlinje til en 4WD-robot med plov: tandhjul, aksler, lejer, kæde og slipkobling, beregnet og modelleret i CAD.','Group of three. Drivetrain for a 4WD plough robot: gears, shafts, bearings, chain and slip clutch, calculated and modelled in CAD.']],
       [['Udsugning i en mikroskoparm, forår 2026','Fume extraction inside a microscope arm, spring 2026'],['Projekt med en virksomhed. Armen bliver selv luftkanalen. Strømningssimulering, 3D-printet prototype og en fysisk brudtest ved ca. 312 N.','Company project. The arm itself becomes the air duct. Flow simulation, 3D-printed prototype and a physical break test at about 312 N.']],
       [['Oplægget “AI som studiemakker”','The talk “AI as a study partner”'],['For produktionsteknologer: hvordan studerende og undervisere kan bruge AI inden for reglerne.','For the production technology programme: how students and teachers can use AI within the rules.'],HUB+'ai-foredrag/']]},
 {y:['2025–nu','2025–now'], r:['Operatør, elektronikproduktion','Operator, electronics production'], w:['Terma A/S','Terma A/S'],
  d:['Jeg monterer og kontrollerer print og elektronik, finder fejl og dokumenterer afvigelser. Jeg taler tæt med teknikere og ingeniører om at gøre nye designs klar til produktion.','I assemble and inspect circuit boards and electronics, trace faults and document deviations. I work closely with technicians and engineers on getting new designs ready for production.'],
  f:[['IPC-A-610',['standarden, jeg kontrollerer efter','the standard I inspect to']]]},
 {land:['New Zealand, 2020 til 2025','New Zealand, 2020 to 2025']},
 {y:['2024–2025','2024–2025'], r:['Process Optimization Consultant','Process Optimization Consultant'], w:['OneStaff, udlejet til trappeproducenten Top Flyte Stairs, Tauranga','OneStaff, on assignment at the stair manufacturer Top Flyte Stairs, Tauranga'],
  d:['Jeg analyserede produktionsdata, lagde arbejdsgangene om og indførte løbende forbedringer efter LEAN. Jeg stod for lokation 2, som byggede udendørs trapper og klargjorde ordrer på terrasser.','I analysed production data, reorganised the workflow and introduced continuous improvement based on LEAN. I ran site 2, which built outdoor stairs and prepared decking orders.'],
  f:[[['40 min','40 min'],['kortere produktionstid hver uge','less production time every week']],[['9 %','9%'],['mindre spild af råmaterialer','less raw material wasted']]]},
 {y:['2023–2024','2023–2024'], r:['Fitness Operations Coordinator','Fitness Operations Coordinator'], w:['Auckland University of Technology (AUT)','Auckland University of Technology (AUT)'],
  d:['Jeg ledede den daglige drift: rekruttering, vagtplaner, opfølgning og budget. Da halvdelen af centret måtte lukke på grund af asbest, tegnede jeg den nye indretning og planerne for el og netværk.','I ran daily operations: hiring, rosters, performance and budget. When asbestos closed half the gym, I drew the new floor layout and the electrical and network plans.'],
  a:['Læs, hvad min chef skrev om det','Read what my manager wrote about it'],
  f:[['15',['medarbejdere','employees']],[['450.000','450,000'],['NZD i årligt driftsbudget','NZD annual operating budget']]]},
 {y:['2020–2023','2020–2023'], r:['Holdtræning, centerledelse og egne klienter','Group fitness, club management and own clients'], w:['AUT Millennium, Snap Fitness 24/7 og selvstændig, Auckland','AUT Millennium, Snap Fitness 24/7 and self-employed, Auckland'],
  d:['Først leder af holdtræningen på AUT Millennium, siden daglig leder af Snap Fitness i Mt Roskill.','First Group Fitness Manager at AUT Millennium, then Club Manager at Snap Fitness Mt Roskill.']},
 {land:['Danmark, 2015 til 2020','Denmark, 2015 to 2020']},
 {y:['2018–2020','2018–2020'], r:['Kandidat i human fysiologi','MSc in Human Physiology'], w:['Københavns Universitet','University of Copenhagen'],
  d:['Speciale om nervesignalerne til musklernes blodkar (MSNA) ved forhøjet blodtryk.','Thesis on the nerve signals to the blood vessels in muscle (MSNA) in hypertension.']},
 {y:['2015–2018','2015–2018'], r:['Bachelor i idræt','BSc in Sports Science'], w:['Aalborg Universitet','Aalborg University'],
  d:['Bachelorprojekt om, hvordan træning dæmper smerte (exercise-induced hypoalgesia).','Thesis on how exercise dampens pain (exercise-induced hypoalgesia).']},
];
const SKILLS = [
 [['Konstruktion og 3D','Design and 3D'],['Fusion, Inventor, Blender, 3D-print','Fusion, Inventor, Blender, 3D printing']],
 [['Beregning','Calculation'],['Mathcad, strømnings- og styrkesimulering','Mathcad, flow and strength simulation']],
 [['AI og kode','AI and code'],['Claude Code, JavaScript, Three.js, Python, Firebase, Git','Claude Code, JavaScript, Three.js, Python, Firebase, Git']],
 [['Produktion og kvalitet','Production and quality'],['LEAN, produktionsplanlægning, supply chain og logistik, IPC-A-610, kvalitetssikring','LEAN, production planning, supply chain and logistics, IPC-A-610, quality assurance']],
 [['Ledelse og drift','Management and operations'],['Projekt- og teamledelse, budgetstyring, dataanalyse i Excel og Power Automate','Project and team management, budgeting, data analysis in Excel and Power Automate']],
 [['Sprog','Languages'],['Dansk er mit modersmål. Engelsk taler jeg flydende efter fem år i New Zealand.','Danish is my first language. I am fluent in English after five years in New Zealand.']],
];
// t: headline, q: quote (the English one is word for word), m: marks on the letter in % [left, top, width, height]
const H = 1.71, QUOTES = [
 {t:['Med kort varsel','At short notice'], q:['… vi måtte lukke halvdelen af vores center på grund af asbestsanering med meget kort varsel.','… required to close half our gym due to asbestos remediation with very short notice.'], m:[[34.03,43.76,52.19,H],[11.8,45.85,6.24,H]]},
 {t:['Tegninger til håndværkerne','Drawings for the contractors'], q:['… meget detaljerede plantegninger til entreprenørerne inden for stramme deadlines … også el- og netværksplaner.','… highly detailed layouts to pass to the contractors within tight deadlines … electrical and network design plans.'], m:[[31.39,47.94,53.25,H],[11.8,50.03,13.25,H],[11.8,52.12,42.74,H]]},
 {t:['Resultatet','The result'], q:['… en markant bedre fordeling i brugen af udstyret og bedre medlemsengagement takket være den gennemtænkte indretning.','… a significantly improved distribution of equipment usage and member engagement owing to the thoughtful layout.'], m:[[59.09,54.21,20.07,H],[11.8,56.3,75,H]]},
 {t:['Nysgerrig','Inquisitive'], q:['Hans nysgerrige natur udfordrer os til hele tiden at søge forbedringer.','His inquisitive nature challenges us to continuously seek to improve.'], m:[[51.17,60.49,31.41,H],[11.8,62.6,25.23,H]]},
 {t:['Arbejdsmoral','Work ethic'], q:['Jeg ville ansætte Frederik igen på et øjeblik; han har en utrolig arbejdsmoral.','I would hire Frederik back in a heartbeat; he has an incredible work ethic.'], m:[[11.8,68.87,60.71,H]]},
];

const list = $('#road-list'), lane = $('#lane'), bot = $('#lane-bot'), snow = $('#lane-snow'), desk = $('#desk'), paper = $('#paper'), quotes = $('#quotes'), all = $('#whole');
let sel = -1;
function draw() {
  const L = l(), t = a => Array.isArray(a) ? a[L] : a;
  list.innerHTML = ROAD.map(e => e.land ? `<li class="land"><h3>${t(e.land)}</h3></li>` : `<li class="stop"><b class="yr">${t(e.y)}</b><div class="job"><h4>${t(e.r)}</h4><p class="at">${t(e.w)}</p>${e.d?`<p>${t(e.d)}</p>`:''}${e.a?`<p><a href="#anbefaling">${t(e.a)}</a></p>`:''}${e.sub?`<dl>${e.sub.map(s=>`<div><dt>${s[2]?`<a href="${s[2]}">${t(s[0])}</a>`:t(s[0])}</dt><dd>${t(s[1])}</dd></div>`).join('')}</dl>`:''}</div>${e.f?`<div class="fig">${e.f.map(f=>`<p><b>${t(f[0])}</b>${t(f[1])}</p>`).join('')}</div>`:''}</li>`).join('');
  $('#skills').innerHTML = SKILLS.map(s => `<div><dt>${t(s[0])}</dt><dd>${t(s[1])}</dd></div>`).join('');
  quotes.innerHTML = QUOTES.map((q,i) => `<button id="q${i}" data-q="${i}" aria-pressed="${i===sel}"><b>${t(q.t)}</b><span>“${t(q.q)}”</span></button>`).join('');
  document.querySelectorAll('[data-cv]').forEach(a => a.href = `media/CV_Frederik_Rasmussen_${L?'EN':'DA'}.pdf`);
  drive();
}

// road
let y = 0, goal = 0, run = 0;
const put = () => { const w = lane.clientWidth, f = y.toFixed(1); snow.style.clipPath = `polygon(0 ${f}px,100% ${(y-w*.27).toFixed(1)}px,100% 100%,0 100%)`; bot.style.transform = `translateY(${(y-bot.offsetHeight+w*.03).toFixed(1)}px)`; };
const step = () => { y += (goal-y)*.16; if (Math.abs(goal-y) < .4) { y = goal; run = 0; } put(); if (run) run = requestAnimationFrame(step); };
function drive() {
  const r = lane.getBoundingClientRect(), min = bot.offsetHeight * 1.05; goal = Math.min(r.height - 2, Math.max(min, innerHeight*.62 - r.top));
  if (still || r.bottom < -400 || r.top > innerHeight + 400) { y = goal; put(); } else if (!run) run = requestAnimationFrame(step);
}
addEventListener('scroll', drive, {passive:true}); new ResizeObserver(() => { drive(); lay(); }).observe(lane); bot.onload = drive;

// letter
$('#marks').innerHTML = QUOTES.map((q,i) => q.m.map((m,k) => `<i data-q="${i}" style="left:${m[0]}%;top:${m[1]-.15}%;width:${m[2]}%;height:${m[3]+.3}%;transition-delay:${k*.18+.25}s"></i>`).join('')).join('');
function lay() {
  const W = desk.clientWidth, D = desk.clientHeight, ratio = 1890/1608, pw = Math.min(W*.88, D*.93/ratio), ph = pw*ratio; paper.style.width = pw + 'px';
  let k = 1, x = (W-pw)/2, v = (D-ph)/2, rot = -1.6;
  if (sel >= 0) { const m = QUOTES[sel].m, top = m[0][1], end = m[m.length-1][1]+H;
    k = W*.95/(pw*.79); rot = 0; x = W/2 - .497*pw*k; v = D*.46 - (top+end)/200*ph*k; v = Math.min(24, Math.max(D-24-ph*k, v)); }
  paper.style.transform = `translate(${x.toFixed(1)}px,${v.toFixed(1)}px) scale(${k.toFixed(3)}) rotate(${rot}deg)`;
}
function pick(i) { sel = i; desk.classList.toggle('zoom', i >= 0); quotes.querySelectorAll('button').forEach((b,k) => b.setAttribute('aria-pressed', k === i)); $('#marks').querySelectorAll('i').forEach(m => m.classList.toggle('on', +m.dataset.q === i)); all.hidden = i < 0; lay(); }
const slide = i => { if (quotes.scrollWidth > quotes.clientWidth + 4) { const b = quotes.children[i]; busy = Date.now() + 700; quotes.scrollTo({left:b.offsetLeft - (quotes.clientWidth-b.offsetWidth)/2, behavior:still?'auto':'smooth'}); } };
let busy = 0, hand = 0; for (const e of ['touchstart','pointerdown','wheel']) quotes.addEventListener(e, () => hand = 1, {passive:true});
quotes.onclick = e => { const b = e.target.closest('button'); if (!b) return; const i = +b.dataset.q; if (i === sel) return pick(-1); pick(i); slide(i); };
quotes.onscroll = () => { if (!hand || Date.now() < busy || quotes.scrollWidth <= quotes.clientWidth + 4) return; const mid = quotes.scrollLeft + quotes.clientWidth/2; let best = 0, d = 1e9; [...quotes.children].forEach((b,i) => { const g = Math.abs(b.offsetLeft + b.offsetWidth/2 - mid); if (g < d) { d = g; best = i; } }); if (best !== sel) pick(best); };
$('#marks').onclick = e => { const m = e.target.closest('i'); if (m) { pick(+m.dataset.q); slide(+m.dataset.q); } };
all.onclick = () => { pick(-1); quotes.children[0].focus({preventScroll:true}); };
new ResizeObserver(lay).observe(desk);
addEventListener('lang', draw); draw(); pick(-1); y = goal; put();

// menu on small screens
const nav = $('nav'), mb = $('#menu'), menu = o => { nav.classList.toggle('open', o); mb.setAttribute('aria-expanded', o); };
mb.onclick = () => menu(!nav.classList.contains('open')); nav.onclick = e => { if (e.target.closest('a')) menu(false); };
addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { menu(false); mb.focus(); } }); addEventListener('click', e => { if (!e.target.closest('header')) menu(false); });
}
