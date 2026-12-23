// The pile of letters: pick a sheet, pick a quote, and the letter zooms to it.
{
const $ = s => document.querySelector(s), still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const l = () => document.documentElement.lang === 'en' ? 1 : 0;
// n: writer, k: kind, i: intro, p: pages [file, width, height], x: text column centre and width in %, q: quotes
// quote: t headline, q [dansk, engelsk (word for word)], pg page, m marks in % [left, top, width, height]
const DOCS = [
 {n:['Erin Brown','Erin Brown'], k:['Anbefaling, AUT','Recommendation, AUT'], p:[['brev',1608,1890]], x:[49.7,79],
  i:['Erin er City & South Manager og var min daglige leder på AUT i Auckland. Brevet handler om, da halvdelen af centret måtte lukke.','Erin is City & South Manager and was my day-to-day manager at AUT in Auckland. The letter is about the time half the gym had to close.'], q:[
  {t:['Med kort varsel','At short notice'], q:['… vi måtte lukke halvdelen af vores center på grund af asbestsanering med meget kort varsel.','… required to close half our gym due to asbestos remediation with very short notice.'], m:[[34.03,43.61,52.19,2],[11.8,45.7,6.24,2]]},
  {t:['Tegninger til håndværkerne','Drawings for the contractors'], q:['… meget detaljerede plantegninger til entreprenørerne inden for stramme deadlines … også el- og netværksplaner.','… highly detailed layouts to pass to the contractors within tight deadlines … electrical and network design plans.'], m:[[31.39,47.79,53.25,2],[11.8,49.88,13.25,2],[11.8,51.97,42.74,2]]},
  {t:['Resultatet','The result'], q:['… en markant bedre fordeling i brugen af udstyret og bedre medlemsengagement takket være den gennemtænkte indretning.','… a significantly improved distribution of equipment usage and member engagement owing to the thoughtful layout.'], m:[[59.09,54.06,20.07,2],[11.8,56.15,75,2]]},
  {t:['Nysgerrig','Inquisitive'], q:['Hans nysgerrige natur udfordrer os til hele tiden at søge forbedringer.','His inquisitive nature challenges us to continuously seek to improve.'], m:[[51.17,60.34,31.41,2],[11.8,62.45,25.23,2]]},
  {t:['Arbejdsmoral','Work ethic'], q:['Jeg ville ansætte Frederik igen på et øjeblik; han har en utrolig arbejdsmoral.','I would hire Frederik back in a heartbeat; he has an incredible work ethic.'], m:[[11.8,68.72,60.71,2]]}]},
 {n:['Jacob Beetham','Jacob Beetham'], k:['Anbefaling, Top Flyte Stairs','Recommendation, Top Flyte Stairs'], p:[['brev_topflyte',1600,2071]], x:[49.5,75],
  i:['Jacob arbejder med forretningsudvikling hos trappeproducenten Top Flyte Stairs i Tauranga. Brevet er skrevet, da jeg havde været der en måned.','Jacob works in business development at the stair manufacturer Top Flyte Stairs in Tauranga. He wrote the letter when I had been there for a month.'], q:[
  {t:['40 minutter og 9 %','40 minutes and 9%'], q:['… vi opnåede en bemærkelsesværdig reduktion på 40 minutter om ugen i produktionstid og et fald på 9 % i råmaterialespild.','… we achieved a remarkable 40-minute weekly reduction in manufacturing time and a 9% decrease in raw material waste.'], m:[[30.51,40.42,45.64,1.88],[14.41,42.16,48.8,1.88]]},
  {t:['Finder spildet','Finds the waste'], q:['Trods sin korte tid her viste Frederik en enestående evne til at finde ineffektivitet og gennemføre effektive løsninger.','Despite his short tenure, Frederik demonstrated an exceptional ability to identify inefficiencies and implement effective solutions.'], m:[[54.63,35.19,26.77,1.88],[14.41,36.94,67.71,1.88],[14.41,38.68,8.18,1.88]]},
  {t:['Får holdet med','Brings the team along'], q:['… skabte en kultur med løbende forbedringer og inspirerede holdet til at tage nye arbejdsgange til sig.','… fostered a culture of continuous improvement, inspiring the team to embrace new efficiencies.'], m:[[29.69,45.65,53.53,1.88],[14.41,47.39,21.01,1.88]]},
  {t:['Arbejder selvstændigt','Works independently'], q:['… arbejdede rigtig godt på egen hånd med konstant blik for løbende forbedringer.','… worked very well when left to work by himself with a constant eye for continuous improvement.'], m:[[44.34,50.88,37.51,1.88],[14.41,52.62,38.98,1.88]]},
  {t:['Anbefalingen','The recommendation'], q:['Jeg giver Frederik Rasmussen min varmeste anbefaling til enhver organisation, der søger en drivende og resultatorienteret person.','I highly recommend Frederik Rasmussen to any organization seeking a driven and results-oriented individual.'], m:[[14.41,63.07,65.21,1.88],[14.41,64.82,21.71,1.88]]}]},
 {n:['Erin Brown','Erin Brown'], k:['Personlig udtalelse, AUT','Character reference, AUT'], p:[['brev_erin1',1600,2263],['brev_erin2',1600,2263]], x:[49.7,79],
  i:['En nyere udtalelse på to sider om, hvordan jeg er at arbejde sammen med.','A more recent two-page reference on what I am like to work with.'], q:[
  {t:['Kollega og leder','Colleague and leader'], q:['Frederik var en enestående medarbejder, holdspiller og leder.','Frederik was an exceptional employee, team player and leader.'], m:[[11.8,50.36,52.49,1.63]]},
  {t:['Til at stole på','Reliable'], q:['Han var en, jeg kunne regne med til at tage ansvar for sine opgaver, holde, hvad han lovede, og holde en usædvanligt høj standard.','He was someone I could rely on to take ownership of his responsibilities, follow through on commitments and maintain exceptionally high standards.'], m:[[46.94,53.84,32.76,1.63],[11.8,55.58,65.62,1.63],[11.8,57.32,24.46,1.63]]},
  {t:['Sans for detaljen','Attention to detail'], q:['En af Frederiks største styrker var hans omhyggelige sans for detaljen og hans velovervejede måde at træffe beslutninger på.','One of Frederik\'s greatest strengths was his meticulous attention to detail and his considered approach to decision-making.'], m:[[11.8,63.98,67.5,1.63],[11.8,65.72,34.35,1.63]]},
  {t:['Tænker risici igennem','Thinks through the risks'], q:['Han stillede spørgsmål, vurderede og reflekterede og sikrede, at de rette forhold var overvejet, og at mulige risici og konsekvenser var forstået.','He would question, evaluate and reflect, ensuring the appropriate factors had been considered and that potential risks and consequences were understood.'], m:[[80.11,79.32,2.86,1.63],[11.8,81.06,75.78,1.63],[11.8,82.8,50.16,1.63]]},
  {t:['Integritet','Integrity'], q:['… jeg oplevede Frederik som ærlig, pålidelig og troværdig.','… I found Frederik to be honest, dependable and trustworthy.'], pg:1, m:[[39.37,18.87,38.63,1.63],[11.8,20.61,10.88,1.63]]}]},
 {n:['HR på AUT','HR at AUT'], k:['Bekræftet ansættelse','Confirmation of service'], p:[['brev_hr',1600,1935]], x:[50.2,80],
  i:['Universitetets HR-afdeling bekræfter ansættelsen.','The university\'s HR department confirms the employment.'], q:[
  {t:['Perioden','The period'], q:['… ansat på Auckland University of Technology på fakultetet for sundheds- og miljøvidenskab fra 4. oktober 2023 til 10. april 2024.','… employed by Auckland University of Technology in the Faculty of Health & Environmental Sciences from 4 October 2023 until 10 April 2024.'], m:[[56.32,43.8,31.88,1.87],[11.81,46.09,76.44,1.87],[11.81,48.38,20.78,1.87]]},
  {t:['Stillingen','The position'], q:['Frederik arbejdede som Fitness Operations Co-ordinator på fuld tid.','Frederik worked as a Fitness Operations Co-ordinator in a full-time capacity.'], m:[[11.81,53.07,63.25,1.87]]},
  {t:['Engelsk','English'], q:['… hans engelsk var fremragende i både tale og skrift.','… his spoken and written English were of excellent standard.'], m:[[62.3,57.76,25.94,1.87],[11.81,60.16,23,1.87]]}]},
];
const desk = $('#desk'), tabs = $('#docs'), quotes = $('#quotes'), whole = $('#whole'), turn = $('#turn');
let doc = 0, sel = -1, page = 0, busy = 0, hand = 0;
desk.insertAdjacentHTML('afterbegin', DOCS.map((d,i) => `<div class="paper" data-d="${i}">${d.p.map((p,k) => `<div class="sheet" data-p="${k}"><img src="media/${p[0]}.webp" width="${p[1]}" height="${p[2]}" loading="lazy" draggable="false" alt="">${d.q.map((q,j) => (q.pg||0) !== k ? '' : q.m.map((m,n) => `<i data-q="${j}" style="left:${m[0]}%;top:${m[1]}%;width:${m[2]}%;height:${m[3]}%;transition-delay:${n*.18+.25}s"></i>`).join('')).join('')}</div>`).join('')}</div>`).join(''));
const papers = [...desk.querySelectorAll('.paper')];
// where the sheets behind lie: [x, y, turn] relative to the desk
const PILE = [null,[.17,.03,7],[-.17,.05,-8],[.05,-.05,-3.5]];
function lay() {
  const W = desk.clientWidth, H = desk.clientHeight; if (!W) return;
  papers.forEach((el,i) => {
    const d = DOCS[i], s = (i - doc + DOCS.length) % DOCS.length, r = d.p[0][2]/d.p[0][1], w = Math.min(W*.8, H*.9/r), h = w*r; el.style.width = w + 'px';
    let k = 1, x = (W-w)/2, y = (H-h)/2, a = -1.4;
    if (s) { x += PILE[s][0]*W; y += PILE[s][1]*H; a = PILE[s][2]; }
    else if (sel >= 0) { const m = d.q[sel].m, z = m[m.length-1]; k = W*.95/(w*d.x[1]/100); a = 0; x = W/2 - d.x[0]/100*w*k; y = H*.46 - (m[0][1]+z[1]+z[3])/200*h*k; y = Math.min(24, Math.max(H-24-h*k, y)); }
    el.style.zIndex = DOCS.length - s; el.classList.toggle('front', !s);
    el.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scale(${k.toFixed(3)}) translate(50%,50%) rotate(${a}deg) translate(-50%,-50%)`;
  });
}
function show() {
  const L = l(), d = DOCS[doc];
  desk.classList.toggle('zoom', sel >= 0); whole.hidden = sel < 0; turn.hidden = d.p.length < 2; turn.textContent = [['Vis side 2','Show page 2'],['Vis side 1','Show page 1']][page][L];
  [...quotes.children].forEach((b,i) => b.setAttribute('aria-pressed', i === sel)); [...tabs.children].forEach((b,i) => b.setAttribute('aria-pressed', i === doc));
  papers.forEach((el,i) => el.querySelectorAll('.sheet').forEach((s,k) => { s.classList.toggle('up', k === (i === doc ? page : 0)); s.querySelectorAll('i').forEach(m => m.classList.toggle('on', i === doc && +m.dataset.q === sel)); s.querySelector('img').alt = i === doc && k === page ? `${d.k[L]}: ${d.n[L]}` : ''; }));
  lay();
}
function draw() {
  const L = l(), d = DOCS[doc];
  tabs.innerHTML = DOCS.map((o,i) => `<button id="doc${i}" data-d="${i}"><b>${o.n[L]}</b><span>${o.k[L]}</span></button>`).join('');
  $('#who').textContent = d.i[L];
  quotes.innerHTML = d.q.map((q,i) => `<button id="q${i}" data-q="${i}"><b>${q.t[L]}</b><span>“${q.q[L]}”</span></button>`).join('');
  show();
}
function open(i) { doc = i; sel = -1; page = 0; hand = 0; draw(); quotes.scrollLeft = 0; }
function pick(i) { sel = i; if (i >= 0) page = DOCS[doc].q[i].pg || 0; show(); }
const wide = () => quotes.scrollWidth <= quotes.clientWidth + 4;
const slide = i => { if (wide()) return; const b = quotes.children[i]; busy = Date.now() + 700; quotes.scrollTo({left:b.offsetLeft - (quotes.clientWidth-b.offsetWidth)/2, behavior:still?'auto':'smooth'}); };
tabs.onclick = e => { const b = e.target.closest('button'); if (b) { const i = +b.dataset.d; open(i); tabs.children[i].focus({preventScroll:true}); } };
quotes.onclick = e => { const b = e.target.closest('button'); if (!b) return; const i = +b.dataset.q; if (i === sel && wide()) return pick(-1); pick(i); slide(i); };
for (const e of ['touchstart','pointerdown','wheel']) quotes.addEventListener(e, () => hand = 1, {passive:true});
quotes.onscroll = () => { if (!hand || Date.now() < busy || wide()) return; const mid = quotes.scrollLeft + quotes.clientWidth/2; let best = 0, g = 1e9; [...quotes.children].forEach((b,i) => { const c = Math.abs(b.offsetLeft + b.offsetWidth/2 - mid); if (c < g) { g = c; best = i; } }); if (best !== sel) pick(best); };
desk.onclick = e => { const m = e.target.closest('i'), p = e.target.closest('.paper'); if (!p) return; const i = +p.dataset.d; if (i !== doc) return open(i); if (m) { pick(+m.dataset.q); slide(+m.dataset.q); } };
whole.onclick = () => { pick(-1); quotes.children[0].focus({preventScroll:true}); };
turn.onclick = () => { page = 1 - page; sel = -1; show(); };
addEventListener('click', e => { const a = e.target.closest('a[data-doc]'); if (a) open(+a.dataset.doc); });
new ResizeObserver(lay).observe(desk); addEventListener('lang', draw); draw();
}
