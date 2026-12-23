// Portfolio content, language switch, project sheet and compare slider.
{
const HUB = 'https://feddy170317.github.io/studiehub/', M = 'media/';
// t: [dansk, engelsk]. shots: files in media/.
const P = [
 {id:'natteskift', size:'xl', name:'Natteskift 3D', dock:'media/front.webp', vid:'garage.mp4', img:'garage.webp', at:'50% 62%', url:'sep3-natteskift/',
  short:['Kør en sneryddermaskine gennem natten, og skru på den i garagen. Hver komponent slides efter den rigtige fysik.','Drive a snow-clearing machine through the night and work on it in the garage. Every component wears according to real physics.'],
  tech:['Three.js, Blender, CAD','Three.js, Blender, CAD'], shots:['garage.mp4','chase.mp4','garage_x.webp','vejr.webp'],
  what:['Et browserspil, hvor 2.000 m² skal ryddes på fire timer under fem slags vejr. Du kan selv køre eller slå autopiloten til. Motoren kan brænde af, akslen kan knække, og kæden kan springe af. I garagen kan du skille maskinen ad, se hvilke dele der er hårdest belastet, og reparere dem, mens sneen falder udenfor.','A browser game where 2,000 m² must be cleared in four hours in five kinds of weather. Drive yourself or switch on the autopilot. The motor can burn out, the shaft can snap and the chain can jump off. In the garage you take the machine apart, see which parts carry the most load and repair them while the snow keeps falling.'],
  how:['Robotten er gruppens egen CAD-model, eksporteret gennem Blender. Tre AI-agenter byggede modeller, køreverden og garage parallelt. Fysikken blev testet for sig selv med autopiloten, før grafikken kom på.','The robot is the group\'s own CAD model, exported through Blender. Three AI agents built the models, the world and the garage in parallel. The physics was tested on its own with the autopilot before the graphics were added.']},
 {id:'mimbro', size:'l', name:'Mimbro', img:'mimbro.webp', at:'50% 20%', url:'tusindfryd/',
  short:['Øvebøger i matematik, dansk, læsning, natur og engelsk for 0.–7. klasse. Startede som en app til min datter.','Practice books in maths, Danish, reading, science and English for years 0–7. It began as an app for my daughter.'],
  tech:['Vælg “Prøv uden konto”. Appen er på dansk.','Choose “Prøv uden konto” to try it. The app is in Danish.'], shots:['mimbro.webp','mimbro_opg.webp'],
  what:['En bog for hvert klassetrin i hvert fag, delt i korte sider med opgaver, prøver, emblemer og rangmærker. Alt kan læses højt: der ligger over 3.000 lydklip i appen, så børn kan bruge den, før de læser sikkert.','One book for each year in each subject, split into short pages with exercises, tests, badges and ranks. Everything can be read aloud: the app holds over 3,000 sound clips, so children can use it before they read well.'],
  how:['Jeg bestemmer opbygning, niveau og belønninger, og AI laver opgaver, billeder og lyd efter faste regler. Appen er stadig under udvikling.','I decide the structure, level and rewards, and AI produces exercises, pictures and sound to fixed rules. The app is still in development.']},
 {id:'helte', size:'l', name:'HverdagsHelte', img:'helte.webp', at:'50% 0', url:'hverdagshelte/', login:1,
  short:['Vaner bliver til quests. Børn samler XP, streaks og belønninger for lektier og pligter, og de voksne styrer indholdet.','Habits become quests. Children earn XP, streaks and rewards for homework and chores, and the adults control the content.'],
  tech:['Kræver familiekonto. Se billederne her.','Needs a family account. See the pictures here.'], shots:['helte.webp','helte_v.webp'],
  what:['Superheltelivet i en app: quests, niveauer, kæledyr, klistermærker og en butik, hvor point kan byttes til aftaler i familien. Reglen er, at appen belønner og aldrig straffer. XP kan ikke købes. Billederne viser opdigtede helte.','A superhero life in an app: quests, levels, pets, stickers and a shop where points buy family treats. The rule is that the app rewards and never punishes. XP cannot be bought. The pictures show invented heroes.'],
  how:['Før koden lod jeg AI interviewe mig i tre runder og skrev svarene ned som en byggeplan. Derfor er motoren tom, og alt indhold ligger i 21 moduler, som kan slås til og fra uden ny kode.','Before any code I had the AI interview me in three rounds and turned the answers into a build plan. That is why the engine is empty and all content sits in 21 modules that switch on and off without new code.']},
 {id:'lab', name:'Studiehubben', tag:['Studiehubben','Studiehub'], img:'lab.webp', at:'22% 50%', url:'lab/', nm:['Studiehubben: 3D-lab','Studiehub: 3D lab'],
  short:['29 små fysiklaboratorier. Bøj en bjælke til den flyder, og se formlen regne med.','29 small physics labs. Bend a beam until it yields and watch the formula follow.'],
  tech:['Three.js, pensum fra 3. semester','Three.js, third-semester syllabus'], shots:['lab.webp','lab_bj.webp','lab_dc.webp'],
  what:['En del af Studiehubben, som samler alt mit studiemateriale: quizzer, flashcards, korte videoer og 3D-scenarier i maskinelementer, dynamik og elektroteknik. Hvert scenarie viser formlen med dine tal og henviser til kilden.','Part of Studiehub, which gathers all my study material: quizzes, flashcards, short videos and 3D scenarios in machine elements, dynamics and electrical engineering. Each scenario shows the formula with your numbers and points to the source.'],
  how:['Faste opskrifter fortæller AI, hvordan et scenarie eller en quiz skal bygges. Jeg regner tallene efter mod bogen, før noget bliver delt.','Fixed recipes tell the AI how a scenario or quiz must be built. I check the numbers against the book before anything is shared.']},
 {id:'lob', name:'Vilde Væddeløb', img:'lob.webp', url:'vaeddeloeb/',
  short:['Et brætspil i 3D. Vælg et dyr med en særlig evne, og spil sammen fra hver jeres telefon.','A 3D board game. Pick an animal with a special power and play together from your own phones.'],
  tech:['Three.js, Firebase, op til 6 spillere','Three.js, Firebase, up to 6 players'], shots:['lob.webp','lob_v.webp'],
  what:['17 dyr med hver sin evne, terningkast og mønter på banen. Man opretter et rum og sender en kode, eller spiller alene mod computeren.','17 animals with their own powers, dice and coins on the track. Create a room and send a code, or play alone against the computer.'],
  how:['Balancen mellem dyrene er testet med 6.000 simulerede spil. Rummene deles i realtid mellem telefonerne.','The balance between the animals was tested over 6,000 simulated games. Rooms are shared between phones in real time.']},
 {id:'udsugning', tag:['Udsugning','Fume arm'], name:'Udsugning i mikroskoparm', img:'udsugning.webp', at:'30% 50%', url:'terma-eksamen/', nm:['Udsugning i mikroskoparm','Fume-extracting microscope arm'],
  short:['Her startede jeg med 3D i browseren. En interaktiv eksamenspræsentation, hvor man ser loddedampen blive fanget.','Where I started with 3D in the browser. An interactive exam presentation where you watch the solder fumes being caught.'],
  tech:['2. semester, gruppeprojekt','Second semester, group project'], shots:['udsugning.webp','t_render.webp','t_cfd.webp','t_print.webp'],
  what:['En mikroskoparm, hvor armens egen profil er luftkanalen, så dampen fanges ved kilden. Projektet gik fra skitser over strømningssimulering til 3D-print og brudtest.','A microscope arm whose own profile is the air duct, so fumes are caught at the source. The project went from sketches through flow simulation to 3D print and break test.'],
  how:['3D-scenen er enkel: et bord, en arm og lidt røg. Den er med her, fordi den viser, hvor jeg startede.','The 3D scene is simple: a table, an arm and some smoke. It is here because it shows where I started.']},
 {id:'film', tag:['Blender-film','Blender film'], name:'Blender-filmen', img:'film.webp', vid:'film.mp4', url:'sep3-video/', nm:['Blender-film af robotten','Blender film of the robot'],
  short:['104 sekunders film af robotten, der rydder pladsen og skilles ad ned til lejerne.','A 104-second film of the robot clearing the yard and coming apart down to the bearings.'],
  tech:['Blender, bygget af CAD-samlingen','Blender, built from the CAD assembly'], shots:['film.mp4','film_sne.webp','film.webp'],
  what:['Hjulene ruller, ploven skifter side ved hver vending, og snevolden vokser bane for bane. Til sidst springer drivlinjen fra hinanden med navneskilte.','The wheels roll, the plough changes side at every turn and the bank of snow grows lane by lane. At the end the drivetrain comes apart with name tags.'],
  how:['Scenen er styret med Python i Blender, så hver ændring kunne laves om uden at flytte noget i hånden.','The scene is driven by Python in Blender, so each change could be redone without moving anything by hand.']},
 {id:'drivlinje', name:'Drivlinjen i 3D', img:'drivl.webp', at:'20% 60%', url:'sep3-drivlinje/', nm:['Drivlinjen i 3D','The drivetrain in 3D'],
  short:['Tryk på en komponent, og se kræfterne på den. Lavet, så gruppen kunne diskutere samme model.','Tap a component to see the forces on it. Made so the group could discuss the same model.'],
  tech:['Three.js, stykliste, kraftpile','Three.js, parts list, force arrows'], shots:['drivl.webp'],
  what:['Modellen viser kraftens vej fra batteri til hjul, de ti maskindele og kræfterne under rydning eller mod en kantsten.','The model shows the path of force from battery to wheel, the ten machine elements and the forces while clearing or hitting a kerb.'],
  how:['Bygget som et udkast tidligt i projektet, så gruppen havde noget konkret at tage stilling til.','Built as a draft early in the project so the group had something concrete to react to.']},
 {id:'arm', name:'Robotarm KR-6', img:'arm1.webp', at:'38% 50%', url:'robot_arm_web/', nm:['Robotarm med seks led','Six-axis robot arm'],
  short:['Træk kuglen, så finder armen selv vinklerne i alle led.','Drag the ball and the arm works out every joint angle itself.'],
  tech:['Three.js, invers kinematik','Three.js, inverse kinematics'], shots:['arm1.webp','arm.webp'],
  what:['En seksakset robotarm, som kan styres led for led eller ved at pege på et mål.','A six-axis robot arm controlled joint by joint or by pointing at a target.'],
  how:['AI har skrevet kinematikken, og siden viser afstanden til målet, så man selv kan se, om løsningen passer.','AI wrote the kinematics, and the page shows the distance to the target so you can check the solution yourself.']},
 {id:'klinisk', size:'l', name:'Klinisk Dansk', img:'kd.webp', at:'50% 40%', url:'klinisk-dansk/', nm:['Klinisk Dansk','Klinisk Dansk (clinical Danish)'],
  short:['Dansk fagsprog for sygeplejersker med dansk som andetsprog. 15–20 minutter om dagen.','Clinical Danish for nurses with Danish as a second language. 15–20 minutes a day.'],
  tech:['Dansk og engelsk, virker offline','Danish and English, works offline'], shots:['kd.webp'],
  what:['Daglige lektioner efter kropssystem med ordkort, dokumentationssprog, en øvelse i patientnotater og en quiz.','Daily lessons by body system with word cards, documentation language, a patient-note exercise and a quiz.'],
  how:['Hver dag følger samme skabelon med fire øvelser. Derfor kan AI lave en ny dag i samme kvalitet, som så kan læses igennem og rettes.','Every day follows the same template with four exercises, so AI can produce a new day to the same standard, ready to be read through and corrected.']},
 {id:'foredrag', size:'l', name:'AI som studiemakker', img:'talk.webp', url:'ai-foredrag/', nm:['AI som studiemakker','AI as a study partner'],
  short:['Mit oplæg til produktionsteknolog om at bruge AI i studiet og stadig følge reglerne.','My talk for the production technology programme on using AI in your studies and still following the rules.'],
  tech:['12 slides i browseren, på dansk','12 slides in the browser, in Danish'], shots:['talk.webp'],
  what:['Oplægget viser mine egne værktøjer, giver konkrete idéer til hvert fag og gennemgår regler for eksamen, ophavsret og persondata.','The talk shows my own tools, gives concrete ideas for each subject and covers rules for exams, copyright and personal data.'],
  how:['Hovedrådet er at bruge AI som træningsmakker og ikke som ghostwriter, og altid at regne tallene efter.','The main advice is to use AI as a training partner rather than a ghostwriter, and always to check the numbers.']},
];
const LINE = [
 ['udsugning.webp',['Forår 2026','Spring 2026'],['Et bord, en arm og lidt røg. Første 3D-scene i browseren.','A table, an arm and some smoke. First 3D scene in the browser.']],
 ['drivl.webp',['8. oktober','8 October'],['Klikbar model af drivlinjen med kræfter på.','Clickable drivetrain model with forces shown.']],
 ['garage_x.webp',['9. oktober','9 October'],['CAD-samling i Fusion med 69 forskellige dele. Den ses her i garagen.','CAD assembly in Fusion with 69 different parts, seen here in the garage.']],
 ['film_sne.webp',['24. oktober','24 October'],['Film i Blender med rullende hjul og sne.','Blender film with rolling wheels and snow.']],
 ['chase.webp',['5. november','5 November'],['Spil med fysik, garage, vejr og autopilot.','A game with physics, garage, weather and autopilot.']]];
const BARS = [[['Frost','Frost'],99.5],[['Isslag','Black ice'],97.3],[['Let sne','Light snow'],96.9],[['Blandet','Mixed'],57.6],[['Snestorm','Snowstorm'],0]];
const UI = {open:['Åbn projektet','Open project'],how:['Sådan er det lavet','How it was made'],what:['Hvad er det?','What is it?'],login:['Åbn login','Open login'],prev:['Forrige','Previous'],next:['Næste','Next'],copied:['Kopieret','Copied'],copyfail:['Markér adressen ovenfor','Select the address above']};

const $ = s => document.querySelector(s), still = matchMedia('(prefers-reduced-motion:reduce)').matches;
let L = 0; const t = a => a[L], nm = p => p.nm ? t(p.nm) : p.name;
const media = (f, alt, auto) => f.endsWith('.mp4') ? `<video src="${M+f}" poster="${M+f.replace('.mp4','.webp')}" muted loop playsinline preload="none" ${auto?'data-auto':'controls'} aria-label="${alt}"></video>` : `<img src="${M+f}" alt="${alt}" loading="lazy">`;

const see = new IntersectionObserver(es => es.forEach(e => { if (still) return; if (e.isIntersecting) e.target.play().catch(()=>{}); else e.target.pause(); }), {threshold:.25});
function draw() {
  $('#dock').innerHTML = P.slice(0,7).map(p => `<a href="#${p.id}"><img src="${p.dock || M+p.img}" alt="" style="object-position:${p.at||'50% 50%'}">${p.tag ? t(p.tag) : p.name}</a>`).join('');
  document.querySelectorAll('#grid video').forEach(v => see.unobserve(v));
  $('#grid').innerHTML = P.map((p,i) => `<article class="card ${p.size||''}" id="${p.id}"><button class="pic" data-i="${i}" style="--at:${p.at||'50% 50%'}" aria-label="${nm(p)}: ${t(UI.how)}">${media(p.vid||p.img, nm(p), 1)}</button>
   <div class="txt"><h3>${nm(p)}</h3><p>${t(p.short)}</p><small>${t(p.tech)}</small><div class="act"><a href="${HUB+p.url}">${t(p.login?UI.login:UI.open)}</a><button data-i="${i}">${t(UI.how)}</button></div></div></article>`).join('');
  document.querySelectorAll('#grid video').forEach(v => see.observe(v));
  $('#line').innerHTML = LINE.map(l => `<li><img src="${M+l[0]}" alt="" loading="lazy"><b>${t(l[1])}</b><span>${t(l[2])}</span></li>`).join('');
  $('#bars').innerHTML = BARS.map(([n,v]) => `<div class="bar${v<95?' bad':''}"><span>${t(n)}</span><i><u style="width:${v}%"></u></i><b>${v.toLocaleString(L?'en':'da')} %</b></div>`).join('');
}
const fixed = [...document.querySelectorAll('[data-en]')].map(e => [e, e.textContent, e.dataset.en]);
function lang(n) {
  L = n; document.documentElement.lang = n ? 'en' : 'da'; fixed.forEach(([e,da,en]) => e.textContent = n ? en : da);
  $('#da').setAttribute('aria-pressed', !n); $('#en').setAttribute('aria-pressed', !!n); draw(); dispatchEvent(new Event('lang'));
  try { localStorage.setItem('portfolio-lang', n ? 'en' : 'da'); } catch {}
}
$('#da').onclick = () => lang(0); $('#en').onclick = () => lang(1);

const D = $('#sheet');
function sheet(i) {
  const p = P[i], n = p.shots.length;
  $('#sheet-b').innerHTML = `<div class="shots" tabindex="0">${p.shots.map(f => media(f, nm(p))).join('')}</div>${n>1?`<div class="nx"><span id="at">1 / ${n}</span><div><button data-d="-1" aria-label="${t(UI.prev)}">←</button><button data-d="1" aria-label="${t(UI.next)}">→</button></div></div>`:''}
   <div class="more"><h2 id="sheet-t">${nm(p)}</h2><h3>${t(UI.what)}</h3><p>${t(p.what)}</p><h3>${t(UI.how)}</h3><p>${t(p.how)}</p><div class="go"><a class="btn hot" href="${HUB+p.url}">${t(p.login?UI.login:UI.open)}</a></div></div>`;
  const s = $('.shots'), at = () => Math.round(s.scrollLeft / s.clientWidth);
  const go = d => s.scrollTo({left:Math.max(0,Math.min(n-1,at()+d))*s.clientWidth, behavior:still?'auto':'smooth'});
  s.onscroll = () => { if ($('#at')) $('#at').textContent = `${at()+1} / ${n}`; [...s.children].forEach((v,k) => { if (v.pause) k === at() && !still ? v.play().catch(()=>{}) : v.pause(); }); };
  $('#sheet-b').onclick = e => { const b = e.target.closest('[data-d]'); if (b) go(+b.dataset.d); };
  s.onkeydown = e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); go(e.key === 'ArrowRight' ? 1 : -1); } };
  D.showModal(); D.scrollTop = 0; s.onscroll();
}
$('#grid').onclick = e => { const b = e.target.closest('button[data-i]'); if (b) sheet(+b.dataset.i); };
$('#close').onclick = () => D.close(); D.onclick = e => { if (e.target === D) D.close(); };
D.onclose = () => { $('#sheet-b').innerHTML = ''; };

$('#cut-at').oninput = e => $('#cmp').style.setProperty('--x', e.target.value + '%');
$('#copy').onclick = e => { const b = e.currentTarget, say = a => { b.textContent = t(a); setTimeout(() => b.textContent = L ? b.dataset.en : 'Kopiér e-mail', 2200); }; try { navigator.clipboard.writeText('frederikr93@gmail.com').then(() => say(UI.copied), () => say(UI.copyfail)); } catch { say(UI.copyfail); } };

let first = 0; try { first = localStorage.getItem('portfolio-lang') === 'en' ? 1 : 0; } catch {}
lang(first);
}
