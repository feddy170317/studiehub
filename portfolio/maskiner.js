// Engineering cases: clickable drawings, overload test, break test and the gripping tong.
{
const $ = s => document.querySelector(s), l = () => document.documentElement.lang === 'en' ? 1 : 0;
const num = (v,d) => v.toLocaleString(l() ? 'en' : 'da', {minimumFractionDigits:d, maximumFractionDigits:d});
const press = (box,i) => [...box.children].forEach((b,k) => b.setAttribute('aria-pressed', k === i));

/* 1. Drawings. b: box on the sheet in % [x, y, w, h]. p: centre of the number in % of the box, 0 = just left of it. All values are from the project report and the drawings. */
const SHEETS = [
 {f:'teg_aksel', n:['Mellemaksel','Intermediate shaft'], h:[
  {b:[7.4,18.6,15.6,27], p:[17,64], t:['Lejesæde Ø25 k6','Bearing seat Ø25 k6'], d:['Lejets inderring roterer med akslen, så den skal sidde fast. Med k6 er akslen 2 til 15 µm større end Ø25. Fladen har Ra 0,8.','The inner ring turns with the shaft, so it needs a tight fit. With k6 the shaft is 2 to 15 µm larger than Ø25. The surface is Ra 0.8.']},
  {b:[6.4,54.4,6.8,3.4], p:0, t:['Kast højst 0,01 mm','Run-out 0.01 mm at most'], d:['Skulderen måles mod begge lejesæder, A og B. Slår den mere, kommer lejet til at sidde skævt.','The shoulder is measured against both bearing seats, A and B. Any more run-out and the bearing sits crooked.']},
  {b:[24,56,25.2,27.5], p:[70,47], t:['Kilenot 8 N9','Keyway 8 N9'], d:['Pasfederen overfører momentet fra tandhjulet til akslen. Noten følger DIN 6885 og må højst ligge 0,05 mm skævt for midten.','The key carries the torque from the gear to the shaft. The keyway follows DIN 6885 and may be at most 0.05 mm off centre.']},
  {b:[61.6,26.6,20,19], p:[75,50], t:['Det svageste sted','The weakest point'], d:['Kilenoten i Ø22 bestemmer akslens levetid. Sikkerheden mod udmattelse er 2,14, og kravet er 1,5.','The keyway in Ø22 decides the life of the shaft. The safety factor against fatigue is 2.14. The requirement is 1.5.']},
  {b:[5.8,86.8,43.5,2.8], p:0, t:['42CrMo4+QT','42CrMo4+QT'], d:['Sejhærdet stål med en flydespænding på mindst 750 MPa. Lejer og pasfedre bestemmer diametrene, så styrken er rigelig.','Quenched and tempered steel with a yield strength of at least 750 MPa. Bearings and keys set the diameters, so there is strength to spare.']}]},
 {f:'teg_tandhjul', n:['Tandhjul z72','Gear z72'], h:[
  {b:[75.4,9.2,20.4,23.2], p:[-5,84], t:['Modul 2 og 72 tænder','Module 2 and 72 teeth'], d:['Drevet har 18 tænder, så udvekslingen er 4. Akselafstanden er 90 mm og må højst afvige 0,02 mm.','The pinion has 18 teeth, so the ratio is 4. The centre distance is 90 mm and may deviate by 0.02 mm at most.']},
  {b:[54.6,68.6,7.4,4], t:['27 mm bred krans','27 mm face width'], d:['Bredden holder trykket på tandflanken nede. Flanken har den laveste sikkerhed i hele drivlinjen: 1,52 i drift mod et krav på 1,5.','The width keeps the pressure on the tooth flank down. The flank has the lowest safety factor in the whole drivetrain: 1.52 in service against a requirement of 1.5.']},
  {b:[5.8,81.8,44.2,4.4], p:0, t:['Indsatshærdet 58–64 HRC','Case-hardened 58–64 HRC'], d:['Hård overflade og sej kerne i 20MnCr5. Boring og not dækkes af, så kun tænderne bliver hærdet, og flankerne slibes bagefter.','Hard surface and tough core in 20MnCr5. The bore and keyway are masked so only the teeth are hardened, and the flanks are ground afterwards.']},
  {b:[64.4,14.6,5.6,6], p:[130,50], t:['Kast og parallelitet','Run-out and parallelism'], d:['Endefladen må slå 0,02 mm mod boringen og skal være parallel inden for 0,02 mm. Det holder tænderne i lige indgreb.','The end face may run out by 0.02 mm against the bore and must be parallel within 0.02 mm. That keeps the teeth meshing squarely.']}]},
 {f:'teg_gearkasse', n:['Gearkasse i snit','Gearbox section'], h:[
  {b:[18,71.4,14,12.8], t:['Glidenavet er sikringen','The slip hub is the fuse'], d:['Det glider ved overlast og beskytter alt efter sig. Her på indgangsakslen er momentet en fjerdedel, så navet kan være lille.','It slips on overload and protects everything after it. Here on the input shaft the torque is a quarter, so the hub can be small.']},
  {b:[33,45,14.2,6], t:['Leje 6405','Bearing 6405'], d:['Bærer kædetrækket, der hænger uden for huset, op til 7,2 kN. Den statiske sikkerhed er 2,68.','Carries the chain pull that hangs outside the housing, up to 7.2 kN. The static safety factor is 2.68.']},
  {b:[21.4,55.8,31.4,7.2], t:['Tandtrin 18 til 72','Gear stage 18 to 72'], d:['Drevet er fræset direkte i indgangsakslen. Trinnet gearer 4 gange ned, og hele drivlinjen gearer 80 gange.','The pinion is cut directly into the input shaft. The stage gears down 4 times, and the whole drivetrain 80 times.']},
  {b:[14.4,45.8,40.4,25.2], t:['Støbt hus','Cast housing'], d:['Kuglegrafitjernet EN-GJS-400-18-LT er valgt til kulde. To styrestifter lægger låget på plads, før skruerne spændes.','The ductile iron EN-GJS-400-18-LT is chosen for the cold. Two dowel pins locate the cover before the screws are tightened.']},
  {b:[34.2,33.2,11.8,10.8], t:['Dobbelt kædehjul','Double sprocket'], d:['Trækker for- og baghjul med hver sin kæde. Begge hjul kører lige hurtigt, uden differentiale.','Drives the front and rear wheel with a chain each. Both wheels turn at the same speed, without a differential.']}]},
];
let sh = 0, hot = -1; const tabs = $('#teg-tabs'), board = $('#board'), spots = $('#spots'), all = $('#teg-all');
board.insertAdjacentHTML('afterbegin', `<div id="pan">${SHEETS.map(s => `<img src="media/${s.f}.webp" width="2600" height="1839" loading="lazy" draggable="false" alt="">`).join('')}<div id="dots"></div></div>`);
const pan = $('#pan'), dots = $('#dots');
function place() {
  const W = board.clientWidth, H = board.clientHeight; if (!W) return; const w = Math.min(W, H*2600/1839), h = w*1839/2600; pan.style.width = w + 'px';
  let k = 1, x = (W-w)/2, y = (H-h)/2;
  if (hot >= 0) { const [a,b,c,d] = SHEETS[sh].h[hot].b; k = Math.max(1.25, Math.min(3.4*Math.max(1,560/w), .8*W/(c/100*w), .72*H/(d/100*h))); const into = (p,s,V) => s < V ? (V-s)/2 : Math.min(0, Math.max(V-s, p)); x = into(W/2-(a+c/2)/100*w*k, w*k, W); y = into(H/2-(b+d/2)/100*h*k, h*k, H); }
  pan.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scale(${k.toFixed(3)})`; pan.style.setProperty('--k', k);
}
function mark() { [...pan.querySelectorAll('img')].forEach((e,i) => { e.classList.toggle('up', i === sh); e.alt = i === sh ? SHEETS[i].n[l()] : ''; }); press(tabs, sh); press(spots, hot); press(dots, hot); all.hidden = hot < 0; board.classList.toggle('zoom', hot >= 0); place(); }
function sheets() {
  const L = l(); tabs.innerHTML = SHEETS.map(s => `<button>${s.n[L]}</button>`).join('');
  spots.innerHTML = SHEETS[sh].h.map((h,i) => `<button><i>${i+1}</i><b>${h.t[L]}</b><span>${h.d[L]}</span></button>`).join('');
  dots.innerHTML = SHEETS[sh].h.map((h,i) => `<button tabindex="-1" aria-hidden="true" style="left:${h.b[0]}%;top:${h.b[1]}%;width:${h.b[2]}%;height:${h.b[3]}%"><i${h.p === 0 ? ' class="ud"' : h.p ? ` style="left:${h.p[0]}%;top:${h.p[1]}%"` : ''}>${i+1}</i></button>`).join(''); mark();
}
const at = (box,e) => [...box.children].indexOf(e.target.closest('button'));
const spot = i => { hot = i === hot ? -1 : i; mark(); const b = spots.children[i]; if (b && spots.scrollWidth > spots.clientWidth + 4) spots.scrollTo({left:b.offsetLeft-(spots.clientWidth-b.offsetWidth)/2, behavior:'smooth'}); };
tabs.onclick = e => { const i = at(tabs,e); if (i >= 0) { sh = i; hot = -1; sheets(); spots.scrollLeft = 0; tabs.children[i].focus({preventScroll:true}); } };
spots.onclick = e => { const i = at(spots,e); if (i >= 0) spot(i); }; dots.onclick = e => { const i = at(dots,e); if (i >= 0) spot(i); };
all.onclick = () => { hot = -1; mark(); }; new ResizeObserver(place).observe(board);

/* 2. Overload. n at 139 Nm from the report, scaled with the torque. The hub slips at 138.2 Nm at the latest, the motor can give 269.5 Nm. */
const PART = [[['Pasfeder i kædehjul z15','Key in sprocket z15'],1.88],[['Pasfeder i kædehjul z30','Key in sprocket z30'],2.13],[['Kæde','Chain'],3.91],[['Tandfod','Tooth root'],4.06],[['Mellemaksel','Intermediate shaft'],4.07]];
const tq = $('#tq'), hub = $('#hub');
function load() {
  const L = l(), T = +tq.value, slip = hub.checked && T > 138.2, M = slip ? 138.2 : T, n = PART.map(p => p[1]*139/M);
  $('#tq-out').textContent = num(T,0) + ' Nm'; $('#sh-out').textContent = num(M,0) + ' Nm';
  $('#parts').innerHTML = PART.map((p,i) => `<li class="${n[i]<1?'broke':n[i]<1.5?'thin':''}"><span>${p[0][L]}</span><i><u style="width:${Math.min(100,100/n[i]/1.1).toFixed(1)}%"></u></i><b>n ${n[i] >= 10 ? '> 10' : '= ' + num(n[i],2)}</b></li>`).join('');
  $('#verdict').textContent = (slip ? ['Glidenavet glider. Resten af drivlinjen får højst 138 Nm, og alle dele holder kravet på 1,5.','The hub slips. The rest of the drivetrain gets 138 Nm at most, and every part meets the requirement of 1.5.']
    : n[0] < 1 ? ['Uden glidenav flyder forbindelsen i kædehjulet z15, før motoren når sit maksimum. Derfor sidder navet der.','Without the hub the joint in sprocket z15 yields before the motor reaches its maximum. That is why the hub is there.']
    : n[0] < 1.5 ? ['Alt holder endnu, men pasfederen i z15 er under kravet på 1,5.','Everything still holds, but the key in z15 is below the requirement of 1.5.']
    : ['Alle dele holder kravet på 1,5.','Every part meets the requirement of 1.5.'])[L];
}
tq.oninput = hub.onchange = load; $('#cases').onclick = e => { const b = e.target.closest('button'); if (b) { tq.value = b.dataset.t; load(); } };

/* 3. Fume extraction */
const SHOW = [
 {f:'ud_arm', s:[1600,527], t:['Idéen','The idea'], d:['Loddedampen suges ind lige ved emnet. Armens egen profil er luftkanalen, så der ikke hænger en slange i synsfeltet.','The solder fumes are drawn in right at the work. The arm’s own profile is the air duct, so no hose hangs in the field of view.']},
 {f:'ud_cfd', s:[1500,844], o:'0 50%', t:['Luften simuleret','The air simulated'], d:['Autodesk CFD viser farten gennem sugehovedet. Den topper ved 4,87 m/s i halsen. For hele armen ligger simuleringens luftmængde 23 % over håndberegningen.','Autodesk CFD shows the speed through the suction head, peaking at 4.87 m/s in the neck. For the whole arm the simulated flow is 23% above the hand calculation.']},
 {f:'ud_sugehoved', s:[1500,1125], t:['Printet','Printed'], d:['Sugehovedet er 3D-printet i PETG, der leder statisk elektricitet væk, så det kan bruges tæt på elektronik.','The suction head is 3D-printed in PETG that leads static electricity away, so it can be used close to electronics.']},
 {f:'ud_brud', s:[1300,1232], t:['Brudt med vilje','Broken on purpose'], d:['To arme blev belastet i trin på 5 Nm. De brød ved 25 og 30 Nm, begge ved indstikket, hvor spændingerne samler sig.','Two arms were loaded in steps of 5 Nm. They broke at 25 and 30 Nm, both at the insert where the stresses concentrate.']},
];
let pic = 0; const show = $('#show');
function fume() { const L = l(); show.innerHTML = SHOW.map(s => `<button><b>${s.t[L]}</b><span>${s.d[L]}</span></button>`).join(''); view(); }
function view() { press(show, pic); [...$('#shot').children].forEach((e,i) => { e.classList.toggle('up', i === pic); e.alt = i === pic ? SHOW[i].t[l()] : ''; }); }
$('#shot').innerHTML = SHOW.map(s => `<img src="media/${s.f}.webp" width="${s.s[0]}" height="${s.s[1]}" loading="lazy" alt=""${s.o ? ` style="object-position:${s.o}"` : ''}>`).join('');
show.onclick = e => { const i = at(show,e); if (i >= 0) { pic = i; view(); } };

/* 4. Gripping tong. Geometry in mm. N: total grip force in kN at 800 kg, from the calculation appendix. */
const W8 = 7.845, TONG = [{N:18.967,bx:501,by:339,ey:678,kx:470,ky:996,hy:1258,o:-1010},{N:39.789,bx:816,by:380,ey:904,kx:500,ky:1225,hy:1330,o:1010}];
const arm = g => [1,-1].map(s => `<path d="M0 0L${s*g.bx} ${g.by}L0 ${g.ey}L${-s*g.kx} ${g.ky}L${-s*440} ${g.hy+60}"/>`).join('');
$('#tongs').innerHTML = TONG.map((g,i) => { const a = 90 + g.N*11; return `<g id="tong${i}" transform="translate(${g.o} 190)"><path class="hook" d="M0 -190V0"/><g class="blk"><rect x="-400" y="${g.hy-60}" width="800" height="640"/><text y="${g.hy+300}">800 kg</text></g><g class="arms">${arm(g)}</g>${[1,-1].map(s => `<path class="jaw" d="M${s*420} ${g.hy-50}V${g.hy+90}"/><path class="force" d="M${s*(470+a)} ${g.hy+20}H${s*480}m${s*70} -46l${-s*70} 46l${s*70} 46"/>`).join('')}${[[0,0],[g.bx,g.by],[-g.bx,g.by],[0,g.ey]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="24"/>`).join('')}</g>`; }).join('');
const mu = $('#mu');
function grip() {
  const L = l(), m = +mu.value; $('#mu-out').textContent = num(m,2);
  TONG.forEach((g,i) => { const s = m*g.N/W8, st = s < 1 ? 0 : s < 2 ? 1 : 2; $('#tong'+i).setAttribute('class', ['drop','weak','ok'][st]); const o = $('#res'+i); o.className = ['drop','weak','ok'][st]; o.querySelector('b').textContent = num(Math.floor(s*10)/10,1) + (L ? '× safety' : ' × sikkerhed'); o.querySelector('span').textContent = [['Taber klodsen','Drops the block'],['Holder, men under kravet på 2','Holds, but below the requirement of 2'],['Godkendt','Approved']][st][L]; });
}
mu.oninput = grip; $('#wets').onclick = e => { const b = e.target.closest('button'); if (b) { mu.value = b.dataset.m; grip(); } };

const draw = () => { sheets(); load(); fume(); grip(); }; addEventListener('lang', draw); draw();
}
