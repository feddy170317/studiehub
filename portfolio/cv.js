// CV road: the robot clears snow as you scroll.
{
const $ = s => document.querySelector(s), still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const HUB = 'https://feddy170317.github.io/studiehub/';
const l = () => document.documentElement.lang === 'en' ? 1 : 0;

// y: year, r: role, w: where, d: text, f: key figures, sub: projects. All texts are [dansk, engelsk].
const ROAD = [
 {land:['Danmark, 2025 til nu','Denmark, 2025 to now']},
 {y:['2025–nu','2025–now'], r:['Maskiningeniør, 3. semester','Mechanical engineering, 3rd semester'], w:['VIA University College, Horsens','VIA University College, Horsens'],
  sub:[[['Drivlinje til en snerydningsrobot','Drivetrain for a snow-clearing robot'],['3. semester. Tandhjul, aksler, lejer, kæder og glidenav, regnet i Mathcad og tegnet i Inventor.','3rd semester. Gears, shafts, bearings, chains and slip hub, calculated in Mathcad and drawn in Inventor.'],'#sag-drivlinje'],
       [['Udsugning i en mikroskoparm','Fume extraction in a microscope arm'],['2. semester. Strømningssimulering, 3D-printet prototype, målinger og brudtest.','2nd semester. Flow simulation, 3D-printed prototype, measurements and break test.'],'#sag-udsugning'],
       [['Gribetang til 800 kg beton','Gripping tong for 800 kg of concrete'],['1. semester. Statik, materialevalg og CAD. Dertil værkstedskursus med drejebænk, fræser og svejsning.','1st semester. Statics, material selection and CAD, plus a workshop course with lathe, mill and welding.'],'#sag-gribetang']]},
 {y:['2025–nu','2025–now'], r:['Operatør, elektronikproduktion','Operator, electronics production'], w:['Terma A/S','Terma A/S'],
  d:['Jeg monterer og kontrollerer print og elektronik, finder fejl og dokumenterer afvigelser. Sammen med ingeniørerne er jeg også med til at indkøre nye produkter (NPI), gennemføre ændringer (ECR/ECO) og kontrollere det første emne (FAI).','I assemble and inspect circuit boards and electronics, trace faults and document deviations. With the engineers I also help introduce new products (NPI), carry out changes (ECR/ECO) and inspect the first article (FAI).'],
  f:[['IPC-A-610',['standarden, jeg kontrollerer efter','the standard I inspect to']]]},
 {land:['New Zealand, 2020 til 2025','New Zealand, 2020 to 2025']},
 {y:['2024–2025','2024–2025'], r:['Process Optimization Consultant','Process Optimization Consultant'], w:['OneStaff, Tauranga','OneStaff, Tauranga'],
  d:['På en opgave hos trappeproducenten Top Flyte Stairs analyserede jeg produktionsdata, lagde arbejdsgangene om og indførte løbende forbedringer efter LEAN. Jeg stod for lokation 2, som byggede udendørs trapper og klargjorde ordrer på terrasser.','On assignment at the stair manufacturer Top Flyte Stairs I analysed production data, reorganised the workflow and introduced continuous improvement based on LEAN. I ran site 2, which built outdoor stairs and prepared decking orders.'],
  a:['Læs anbefalingen fra Top Flyte Stairs','Read the recommendation from Top Flyte Stairs'], doc:1,
  f:[[['40 min','40 min'],['kortere produktionstid hver uge','less production time every week']],[['9 %','9%'],['mindre spild af råmaterialer','less raw material wasted']]]},
 {y:['okt. 2023 – apr. 2024','Oct 2023 – Apr 2024'], r:['Fitness Operations Coordinator','Fitness Operations Coordinator'], w:['Auckland University of Technology (AUT)','Auckland University of Technology (AUT)'],
  d:['Jeg ledede den daglige drift: rekruttering, vagtplaner, opfølgning og budget. Da halvdelen af centret måtte lukke på grund af asbest, tegnede jeg den nye indretning og planerne for el og netværk.','I ran daily operations: hiring, rosters, performance and budget. When asbestos closed half the gym, I drew the new floor layout and the electrical and network plans.'],
  a:['Læs, hvad min daglige leder skrev om det','Read what my day-to-day manager wrote about it'], doc:0,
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
 [['Konstruktion','Design'],['Inventor og Fusion. Maskintegninger med pasninger, overflader og geometriske tolerancer efter ISO. 3D-print.','Inventor and Fusion. Machine drawings with fits, surfaces and geometric tolerances to ISO. 3D printing.']],
 [['Beregning','Calculation'],['Mathcad. Statik, styrkelære, dynamik og maskinelementer, også udmattelse og lejers levetid. Autodesk CFD.','Mathcad. Statics, strength of materials, dynamics and machine elements, including fatigue and bearing life. Autodesk CFD.']],
 [['Materialer og værksted','Materials and workshop'],['Materialevalg i Granta EduPack. Værkstedskursus med drejebænk, fræser, svejsning og pladearbejde.','Material selection in Granta EduPack. Workshop course with lathe, mill, welding and sheet metal.']],
 [['Produktion og kvalitet','Production and quality'],['IPC-A-610, LEAN, indkøring af nye produkter, ændringsstyring, produktionsplanlægning og logistik','IPC-A-610, LEAN, new product introduction, change control, production planning and logistics']],
 [['Ledelse','Management'],['Projekt- og teamledelse, budgetstyring, dataanalyse i Excel og Power Automate','Project and team management, budgeting, data analysis in Excel and Power Automate']],
 [['AI og kode','AI and code'],['Claude Code, Python, JavaScript og Git til beregning, kontrol og simulering','Claude Code, Python, JavaScript and Git for calculation, checking and simulation']],
 [['Sprog','Languages'],['Dansk er mit modersmål. Engelsk taler jeg flydende efter fem år i New Zealand.','Danish is my first language. I am fluent in English after five years in New Zealand.']],
];

const list = $('#road-list'), lane = $('#lane'), bot = $('#lane-bot'), snow = $('#lane-snow');
function draw() {
  const L = l(), t = a => Array.isArray(a) ? a[L] : a;
  list.innerHTML = ROAD.map(e => e.land ? `<li class="land"><h3>${t(e.land)}</h3></li>` : `<li class="stop"><b class="yr">${t(e.y)}</b><div class="job"><h4>${t(e.r)}</h4><p class="at">${t(e.w)}</p>${e.d?`<p>${t(e.d)}</p>`:''}${e.a?`<p><a href="#anbefaling" data-doc="${e.doc}">${t(e.a)}</a></p>`:''}${e.sub?`<dl>${e.sub.map(s=>`<div><dt>${s[2]?`<a href="${s[2]}">${t(s[0])}</a>`:t(s[0])}</dt><dd>${t(s[1])}</dd></div>`).join('')}</dl>`:''}</div>${e.f?`<div class="fig">${e.f.map(f=>`<p><b>${t(f[0])}</b>${t(f[1])}</p>`).join('')}</div>`:''}</li>`).join('');
  $('#skills').innerHTML = SKILLS.map(s => `<div><dt>${t(s[0])}</dt><dd>${t(s[1])}</dd></div>`).join('');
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
addEventListener('scroll', drive, {passive:true}); new ResizeObserver(() => { drive(); }).observe(lane); bot.onload = drive;

addEventListener('lang', draw); draw(); y = goal; put();

// menu on small screens
const nav = $('nav'), mb = $('#menu'), menu = o => { nav.classList.toggle('open', o); mb.setAttribute('aria-expanded', o); };
mb.onclick = () => menu(!nav.classList.contains('open')); nav.onclick = e => { if (e.target.closest('a')) menu(false); };
addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { menu(false); mb.focus(); } }); addEventListener('click', e => { if (!e.target.closest('header')) menu(false); });
}
