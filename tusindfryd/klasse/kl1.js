/* Tusindfryd: 1. klasse som to hæfter (Basis og Avanceret) á 80 sider i 10 dele.
   Basis følger Fælles Mål for 1. klasse: tal til 20 og så til 100, plus og minus til 20, figurer, måling, tid, penge, data og chance.
   Avanceret ligger tæt på Australian Curriculum v9 Year 1 / Excel Start Up Maths Year 1: tal til 120, spring i 2, 5 og 10,
   strategier til 20, halve og kvarte, lige store grupper, kvart over og kvart i, positioner og ruter, chance-ord og data med spørgsmål.
   De gamle sider-id'er (m1_t20 …) er Basis-sider med samme emne, så flueben og eksempelvideoer følger med.
   Al tekst er skrevet til at blive læst op: viden står i spørgsmålet, ikke i en læsetekst. */
(function(){
const TF=(typeof window!=='undefined'?window:globalThis).TF;
const {rnd,pick,sample,shuffle,fmt,art,q,distract,uniq}=TF,G=TF.MG,AV=TF.AV;
const {PB,PA,side,side2,NT,BO}=TF.dHaefte('m1');
const ar=G.ar,svg=TF.svg;
const cap=s=>s[0].toUpperCase()+s.slice(1);
const NAV=['Alma','Noah','Ida','Oscar','Freja','Karl','Liv','Malthe','Asta','Viggo','Ella','Aksel','Amina','Yusuf','Nora','Sami','Mia','Ali','Selma','Emil','Lukas','Zeinab','Jonas','Mathilde'];
const navne=n=>sample(NAV,n);
/* Ting at tælle: [emoji, flertal, ental med ubestemt artikel] */
const OBJ=[['🍎','æbler','et æble'],['⭐','stjerner','en stjerne'],['🌸','blomster','en blomst'],['🐞','mariehøns','en mariehøne'],['🍓','jordbær','et jordbær'],['🐟','fisk','en fisk'],['🚗','biler','en bil'],['⚽','bolde','en bold'],['🦆','ænder','en and'],['🐝','bier','en bi'],['🍪','småkager','en småkage'],['🎈','balloner','en ballon'],['🐸','frøer','en frø'],['🦋','sommerfugle','en sommerfugl'],['🐢','skildpadder','en skildpadde'],['🍌','bananer','en banan'],['🎁','gaver','en gave'],['🐱','katte','en kat']];
/* TING kan man eje, give væk og dele (ingen frøer eller katte i gave); KURV kan ligge i en kurv eller en pose; DYRE er dyr */
const DYRE=OBJ.filter(o=>/🐞|🐟|🦆|🐝|🐸|🦋|🐢|🐱/u.test(o[0])),TING=OBJ.filter(o=>!DYRE.includes(o)),KURV=OBJ.filter(o=>/🍎|🍓|🍪|🍌|⚽|🎁/u.test(o[0]));
const rk=(n,e)=>`<div class="rk">${Array.from({length:n},()=>`<span>${e}</span>`).join('')}</div>`;
const rk2=(a,ea,b,eb,mid)=>`<div class="rk2">${rk(a,ea)}${mid?`<b>${mid}</b>`:''}${rk(b,eb)}</div>`;
/* Én række pr. person, med navn foran: bruges, når to mængder skal sammenlignes */
const rkN=(rows,e)=>`<table class="tb">${rows.map(([n,k])=>`<tr><td style="font-size:15px;padding:4px 6px">${n}</td><td style="padding:4px 6px">${rk(k,e)}</td></tr>`).join('')}</table>`;
const nm=(name,f)=>{Object.defineProperty(f,'name',{value:name});return f};
const OK=(a,b)=>a===b;
/* Rigtigt svar skal ikke være det længste: bland rækkefølgen i bankerne er ikke nok, så banker skrives med lige lange svar */
const ent=(e,n)=>Array(n).fill(e).join('');

/* Bank af flervalgsopgaver: [niveau, spørgsmål, rigtigt, [forkerte], ledetråd, {ekstra}] */
const mcb=(name,items)=>nm(name,(L,t,seen)=>{
  const key=i=>[typeof i[1]==='function'?'':i[1],'',(i[5]&&i[5].visual)||'',i[2]].join('|');
  let pool=items.filter(i=>i[0]<=L);const fresh=pool.filter(i=>!seen||!seen.has(key(i)));if(fresh.length)pool=fresh;
  const top=pool.filter(i=>i[0]===L),it=(top.length&&Math.random()<.6)?pick(top):pick(pool);
  const wr=typeof it[3]==='function'?it[3]():it[3];
  return q.mc(typeof it[1]==='function'?it[1]():it[1],it[2],shuffle(wr),Object.assign({hint:it[4]},it[5]||{}));
});
/* Samme, men med tal som svar (skriv selv): [niveau, spørgsmål, svar, ledetråd, {ekstra}] */
const numb=(name,items)=>nm(name,(L)=>{
  const pool=items.filter(i=>i[0]<=L),top=pool.filter(i=>i[0]===L),it=(top.length&&Math.random()<.6)?pick(top):pick(pool);
  return q.num(it[1],it[2],Object.assign({hint:it[3]},it[4]||{}));
});
/* To tal i en tilfældig rækkefølge, med et ja/nej-svar */
const jn=(prompt,ok,o)=>q.mc(prompt,ok?'Ja':'Nej',[ok?'Nej':'Ja'],Object.assign({count:2},o));
const fi=(n)=>Array.from({length:n},(_,i)=>i);
const rg=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);

/* ---------- Regnestykker: lidt, hurtigt, i mange former ---------- */
/* gen(L,t) giver [a,b]; opgaven vises som a + b = ? (nogle gange som klik) */
const PL=(name,gen,hint,dots)=>nm(name,(L,t)=>{const [a,b]=gen(L,t||0);return ar(L,`${a} + ${b} = ?`,a+b,{hint,visual:dots&&L===1?art.dots(a,b,'+'):'',skill:'plus'})});
const MI=(name,gen,hint,dots)=>nm(name,(L,t)=>{const [a,b]=gen(L,t||0);return ar(L,`${a} − ${b} = ?`,a-b,{hint,visual:dots&&L===1?art.dots(a-b,b,'−'):'',skill:'minus'})});
/* Det manglende tal: a + ? = s, ? + b = s, s − ? = a eller ? − a = b */
const MA=(name,gen,forms,hint)=>nm(name,(L,t)=>{const [a,b]=gen(L,t||0),s=a+b,f=pick(forms);
  if(f===0)return ar(L,`${a} + ? = ${s}`,b,{hint:hint||'Hvor mange mangler der fra det første tal op til resultatet?',skill:'plus'});
  if(f===1)return ar(L,`? + ${b} = ${s}`,a,{hint:hint||'Hvor mange mangler der fra det andet tal op til resultatet?',skill:'plus'});
  if(f===2)return ar(L,`${s} − ? = ${a}`,b,{hint:'Hvor mange skal du tage væk fra det store tal for at nå resultatet?',skill:'minus'});
  return ar(L,`? − ${a} = ${b}`,s,{hint:'Tallet, du leder efter, er større end begge de andre. Læg dem sammen.',skill:'minus'})});

/* ---------- Regnehistorier ---------- */
const HINT_H={plus:'Der kommer flere til. Så skal du lægge sammen.',minus:'Der forsvinder noget. Så skal du trække fra.',sammen:'Hvor mange er der i alt? Læg de to mængder sammen.',flere:'Sammenlign de to mængder. Hvor mange er der ekstra i den største?',mangler:'Hvor mange skal der lægges til, før du har nok?',dobbelt:'Dobbelt betyder to lige store mængder.',ligeDel:'Del lige over i to lige store bunker.'};
const hist=(name,kinds,mx)=>nm(name,(L)=>{
  const k=pick(kinds),m=mx[Math.min(L,mx.length)-1],[n1,n2]=navne(2),[e,pl]=pick(TING),vis=(a,b,mid)=>a+b<=20?rk2(a,e,b,e,mid):'';
  if(k==='plus'){const a=rnd(2,m-2),b=rnd(1,m-a);return q.num(`${n1} har ${a} ${pl}. ${n2} giver ${n1} ${b} ${pl} mere. Hvor mange ${pl} har ${n1} nu?`,a+b,{visual:vis(a,b,'+'),hint:HINT_H.plus,skill:'plus'})}
  if(k==='minus'){const a=rnd(3,m),b=rnd(1,a-1);return q.num(`${n1} har ${a} ${pl}. ${n1} giver ${b} af dem til ${n2}. Hvor mange ${pl} har ${n1} tilbage?`,a-b,{visual:a<=20?rk(a,e):'',hint:HINT_H.minus,skill:'minus'})}
  if(k==='sammen'){const a=rnd(2,m-2),b=rnd(1,m-a);return q.num(`${n1} har ${a} ${pl}, og ${n2} har ${b} ${pl}. Hvor mange ${pl} har de tilsammen?`,a+b,{visual:vis(a,b,'+'),hint:HINT_H.sammen,skill:'plus'})}
  if(k==='flere'){const b=rnd(1,Math.floor(m/2)),a=rnd(b+1,m);return q.num(`${n1} har ${a} ${pl}, og ${n2} har ${b} ${pl}. Hvor mange flere ${pl} har ${n1} end ${n2}?`,a-b,{visual:a+b<=30?rkN([[n1,a],[n2,b]],e):'',hint:HINT_H.flere,skill:'minus'})}
  if(k==='mangler'){const a=rnd(2,m-2),b=rnd(1,m-a);return q.num(`${n1} har ${a} ${pl}, men skal bruge ${a+b}. Hvor mange ${pl} mangler ${n1}?`,b,{hint:HINT_H.mangler,skill:'minus'})}
  if(k==='dobbelt'){const a=rnd(2,Math.floor(m/2));return q.num(`${n1} har ${a} ${pl}. ${n2} har dobbelt så mange. Hvor mange ${pl} har ${n2}?`,2*a,{visual:rk(a,e),hint:HINT_H.dobbelt,skill:'plus'})}
  const a=rnd(1,Math.floor(m/2));return q.num(`${n1} og ${n2} deler ${2*a} ${pl} lige. Hvor mange ${pl} får hver?`,a,{visual:rk(2*a,e),hint:HINT_H.ligeDel,skill:'gd'});
});

/* ---------- Tegninger ---------- */
/* Tiramme: to rækker med fem felter. n prikker, op til to rammer */
const ramme=(n)=>{const fr=n>10?2:1;let b='';
  for(let f=0;f<fr;f++){const x0=4+f*162;for(let i=0;i<10;i++){const r=Math.floor(i/5),c=i%5,on=f*10+i<n;
    b+=`<rect x="${x0+c*30}" y="${4+r*30}" width="30" height="30" fill="#fffdf4" stroke="#22402a" stroke-width="2"/>${on?`<circle cx="${x0+c*30+15}" cy="${19+r*30}" r="10" fill="${f?'#3f6fe0':'#e3402f'}"/>`:''}`}}
  return svg(fr*162+4,68,b,'ramme')};
/* Hundredetavle: rækker á ti tal, ét felt kan skjules (?) eller farves */
const tavle=(r0,rows,hide,mark)=>{let b='';
  for(let r=0;r<rows;r++)for(let c=0;c<10;c++){const v=(r0+r)*10+c+1,x=4+c*30,y=4+r*26,h=v===hide,m=v===mark;
    b+=`<rect x="${x}" y="${y}" width="30" height="26" fill="${h?'#ffc933':m?'#9bd7a8':'#fffdf4'}" stroke="#22402a66" stroke-width="1.5"/><text x="${x+15}" y="${y+18}" text-anchor="middle" font-size="14" font-weight="700" fill="#22402a">${h?'?':v}</text>`}
  return svg(308,rows*26+8,b,'tavle')};
/* Tallinje med pil: from..to i spring på step */
const linje=(a,b,step,mark)=>art.numberline(a,b,step,mark);
/* Tællestreger */
const tally=n=>{let b='',x=6;for(let g=0;g<Math.floor(n/5);g++){for(let i=0;i<4;i++)b+=`<line x1="${x+i*9}" y1="6" x2="${x+i*9}" y2="34" stroke="#22402a" stroke-width="3" stroke-linecap="round"/>`;b+=`<line x1="${x-4}" y1="30" x2="${x+34}" y2="10" stroke="#22402a" stroke-width="3" stroke-linecap="round"/>`;x+=48}
  for(let i=0;i<n%5;i++)b+=`<line x1="${x+i*9}" y1="6" x2="${x+i*9}" y2="34" stroke="#22402a" stroke-width="3" stroke-linecap="round"/>`;
  return svg(Math.max(x+(n%5)*9+8,50),40,b,'tally')};

/* ===================== Del 1: Tal til 20 / Tal til 120 ===================== */
const talord=TF.talord;
/* Talrække med et tal, der mangler eller kommer næste. c pr. niveau: {st:[spring],hi:største tal,len,dn:sandsynlighed for nedad,hole:sandsynlighed for hul} */
const SEQ=(name,cfg)=>nm(name,(L)=>{
  const c=cfg[Math.min(L,cfg.length)-1],s=pick(c.st),down=Math.random()<(c.dn||0),len=c.len||4,hole=Math.random()<(c.hole||0),off=(c.off||0)%s,span=s*len;
  let a;
  if(!down){const mk=Math.max(0,Math.floor((c.hi-span-off)/s));a=off+s*rnd(0,mk)}
  else{const lo=Math.ceil((span-off)/s),hk=Math.max(lo,Math.floor((c.hi-off)/s));a=off+s*rnd(lo,hk)}
  const seq=fi(len+1).map(i=>down?a-i*s:a+i*s),h=hole?rnd(1,len-1):len,ans=seq[h];
  return q.num(hole?'Hvilket tal mangler i rækken?':'Hvilket tal kommer nu?',ans,{eq:seq.map((v,i)=>i===h?'?':v).join(', '),noEval:true,skill:'tal',hint:`Se på de to første tal. Hvor meget ${down?'falder':'stiger'} de hver gang?`});
});
const tiRamme=nm('tiRamme',(L)=>{
  if(L===1){const n=rnd(1,10);return q.num('Hvor mange prikker er der i rammen?',n,{visual:ramme(n),skill:'tal',hint:'Der er fem felter i hver række. Tæl prikkerne én ad gangen.'})}
  if(L===2){const n=rnd(11,20);return q.num('Hvor mange prikker er der i de to rammer?',n,{visual:ramme(n),skill:'tal',hint:'Den første ramme er fuld. Hvor mange prikker er der i den anden?'})}
  const k=Math.random()<.5?10:20,n=rnd(k===10?3:11,k-1);
  return q.num(`Hvor mange prikker mangler, før ${k===10?'rammen':'de to rammer'} er fuld${k===10?'':'e'}?`,k-n,{visual:ramme(n),skill:'tal',hint:'Tæl de tomme felter i den ramme, der ikke er fuld.'});
});
const hundredTavle=nm('hundredTavle',(L)=>{
  const mx=L===1?4:L===2?8:7,r0=rnd(0,mx-1),rows=3; /* tavlen slutter ved 100 */
  if(L<3){const rk=rnd(0,2),hide=(r0+rk)*10+rnd(1,10);return q.num('Hvilket tal skjuler sig bag spørgsmålstegnet?',hide,{visual:tavle(r0,rows,hide),skill:'tal',hint:`Se på tallene ved siden af og ${rk===0?'under':rk===1?'over og under':'over'}. Hvor meget skifter tallet fra felt til felt?`})}
  const n=(r0)*10+rnd(1,8),down=rnd(1,2),right=rnd(1,2);
  return q.num(`Du står på ${n} i tavlen. Du går ${down===1?'ét felt':'to felter'} ned og ${right===1?'ét felt':'to felter'} til højre. Hvilket tal står du på nu?`,n+10*down+right,{visual:tavle(r0,4,0,n),skill:'tal',hint:'Ét felt ned giver 10 mere. Ét felt til højre giver 1 mere.'});
});
const hundredTavle120=nm('hundredTavle120',(L)=>{
  const r0=rnd(L===1?7:0,L===1?9:9),rows=3,v=(r0+rnd(0,2))*10+rnd(1,10);
  if(L<3)return q.num('Hvilket tal skjuler sig bag spørgsmålstegnet?',v,{visual:tavle(r0,rows,v),skill:'tal',hint:'Tallene bliver 1 større for hvert felt til højre og 10 større for hvert felt ned.'});
  const n=rnd(61,99),k=pick([-2,-1,1,2]);
  return q.num(`Du står på ${n}. Du går ${Math.abs(k)} felt${Math.abs(k)>1?'er':''} ${k>0?'ned':'op'} i tavlen. Hvilket tal står du på nu?`,n+10*k,{visual:tavle(Math.floor(n/10)-2,5,0,n),skill:'tal',hint:`Hvert felt ${k>0?'ned':'op'} ændrer tallet med 10.`});
});
const klods120=nm('klods120',(L)=>{
  let t=rnd(0,L===1?1:2),o=rnd(0,9);if(100+t*10+o>120){t=2;o=0}const n=100+t*10+o;
  if(L<3)return q.num('Hvilket tal viser klodserne? Den store plade er 100.',n,{visual:art.base10(1,t,o),skill:'tal',hint:'Pladen er 100, hver stang er 10, og hver lille klods er 1.'});
  return q.num(`1 hundrede, ${t} tiere og ${o} enere er tallet:`,n,{skill:'tal',hint:'Hundreder, tiere og enere skrives efter hinanden. Tænk på pladsernes værdi.'});
});
const efter120=nm('efter120',(L)=>{
  const n=rnd(95,118),f=rnd(0,L-1);
  if(f===0)return q.num(`Hvilket tal kommer lige efter ${n}?`,n+1,{skill:'tal',hint:'Tæl ét frem.'});
  if(f===1)return q.num(`Hvilket tal kommer lige før ${n+1}?`,n,{skill:'tal',hint:'Tæl ét tilbage.'});
  return q.num(`Hvilket tal ligger mellem ${n-1} og ${n+1}?`,n,{skill:'tal',hint:'Tallet ligger lige midt imellem de to.'});
});
const tiere120=nm('tiere120',(L)=>{
  const n=rnd(101,119);
  if(L===1){const f=rnd(0,2),t=Math.floor(n/10)%10,o=n%10;
    if(f===0)return q.mc(`Hvor mange <b>hundreder</b> er der i ${n}?`,'1',['0','2','10'],{skill:'tal',hint:'Det første ciffer fortæller, hvor mange hundreder der er.'});
    return q.mc(`Hvilket ciffer står på <b>${f===1?'tiernes':'enernes'}</b> plads i ${n}?`,String(f===1?t:o),uniq([f===1?o:t,(f===1?t:o)+1,(f===1?t:o)+2,5,7].filter(v=>v<10&&v!==(f===1?t:o))).slice(0,3).map(String),{skill:'tal',hint:'Først kommer hundreder, så tiere og til sidst enere.'})}
  if(L===2)return Math.random()<.5?q.num(`Hvor mange <b>tiere</b> er der i ${n}, når du ikke tæller hundredet med?`,Math.floor((n-100)/10),{skill:'tal',hint:'Træk 100 fra. Hvor mange hele tiere er der i resten?'}):q.num(`Hvor mange <b>enere</b> er der i ${n}, når du ikke tæller hundredet og tierne med?`,n%10,{skill:'tal',hint:'Enerne er det sidste ciffer.'});
  const t=Math.floor((n-100)/10),o=n%10;
  return q.mc(`Hvilket regnestykke viser tallet ${n}?`,`100 + ${t*10} + ${o}`,TF.uniq([`100 + ${t} + ${o}`,`10 + ${t*10} + ${o}`,`100 + ${o*10} + ${t}`,`${t*10} + ${o}`,`100 + ${t*10} + ${o+1}`]).filter(e=>e.split(' + ').reduce((x,y)=>x+ +y,0)!==n).slice(0,3),{skill:'tal',hint:'Tallet består af 100, så tiere og så enere.'});
});
/* Tal i ord */
const tallOrdMC=nm('tallOrdMC',(L)=>{
  const n=L===1?rnd(0,12):L===2?rnd(11,20):rnd(20,50),w=talord(n);
  const wr=uniq([n+1,n-1,n<20?(n%10)*10:n+10,n>0?n+2:3].filter(v=>v>=0&&v!==n&&v<=60)).map(talord).filter(x=>x!==w);
  return q.mc(`Hvordan skriver man <b>${n}</b> med bogstaver?`,w,wr.slice(0,3),{skill:'tal',hint:'Sig tallet højt, og find det ord, du hører.'});
});
const ordTilCifre=nm('ordTilCifre',(L)=>{
  const set=L===1?[2,3,4,5,6,7,8,9,10,11,12]:[13,14,15,16,17,18,19,20,30,40,50],n=pick(set),w=talord(n);
  const conf={13:30,14:40,15:50,16:60,17:70,18:80,19:90,30:13,40:14,50:15};
  const wr=uniq([conf[n],n+1,n-1,n+10,(n%10)*10+Math.floor(n/10)].filter(v=>v>0&&v!==n&&v<100)).slice(0,3);
  return q.mc(`Hvilket tal hedder <b>${w}</b>?`,n,wr,{skill:'tal',hint:L===1?'Sig tallet højt for dig selv, og tæl op til det.':n===13||n===30?'Pas på: tretten og tredive lyder næsten ens.':n===14||n===40?'Pas på: fjorten og fyrre lyder næsten ens.':n<20?'Tæl op fra ti: elleve, tolv, tretten … Stop, når du siger ordet.':'Tæl i tiere: ti, tyve, tredive … Stop, når du siger ordet.'});
});
const antalOrd=nm('antalOrd',(L)=>{
  const n=rnd(L===1?2:8,L===1?10:20),[e,pl]=pick(OBJ),w=talord(n);
  return q.mc(`Hvor mange ${pl} er der? Vælg ordet.`,w,uniq([n-1,n+1,n+2,n-2].filter(v=>v>0)).map(talord).filter(x=>x!==w).slice(0,3),{visual:rk(n,e),skill:'tal',hint:'Tæl dem først. Find så det ord, der passer til tallet.'});
});
const ord120=nm('ord120',(L)=>{
  const n=rnd(100,120),w=talord(n),hint=n===100?'Et hundrede skrives med tre cifre. Der er ingen tiere og ingen enere.':'Hvor mange hundreder, tiere og enere er der? Skriv de tre cifre ved siden af hinanden.';
  if(L===1){const wr=uniq([n+10,n-10,n+1,n-1,n===100?10:n-100].filter(v=>v>0&&v!==n)).slice(0,3);return q.mc(`Hvilket tal hedder <b>${w}</b>?`,n,wr,{skill:'tal',hint})}
  if(L===2)return q.num(`Skriv tallet <b>${w}</b> med cifre`,n,{skill:'tal',hint});
  const wr=uniq([n+1,n-1,n+10,n-10].filter(v=>v>=100&&v<=130&&v!==n)).map(talord);return q.mc(`Hvordan skriver man <b>${n}</b> med bogstaver?`,w,wr.slice(0,3),{skill:'tal',hint:n===100?'Der er ét hundrede og ikke mere.':'Sig hundrede først. Hvilket tal er der så tilbage?'});
});
const ordStoerst=nm('ordStoerst',(L)=>{
  const a=rnd(10,L===1?30:99);let b=rnd(10,L===1?30:99);while(b===a)b=rnd(10,L===1?30:99);
  const big=Math.random()<.5,v=big?Math.max(a,b):Math.min(a,b);
  return q.mc(`Hvilket tal er ${big?'<b>størst</b>':'<b>mindst</b>'}: ${talord(a)} eller ${talord(b)}?`,talord(v),[talord(a+b-v)],{count:2,skill:'tal',hint:'Skriv tallene med cifre først. Så er det nemt at se.'});
});
const talOrd99=nm('talOrd99',(L)=>{
  const n=rnd(L===1?21:60,L===1?59:99),w=talord(n),hint=n%10?'Du hører eneren først, men tieren skal skrives først.':'Tallet har ingen enere. Tæl i tiere, til du når ordet.';
  if(L<3||Math.random()<.5)return q.num(`Skriv tallet <b>${w}</b> med cifre`,n,{skill:'tal',hint});
  const wr=uniq([(n%10)*10+Math.floor(n/10),n+10,n-10,n%10===9?n-1:n+1].filter(v=>v>=20&&v<100&&v!==n));
  return q.mc(`Hvilket tal hedder <b>${w}</b>?`,n,wr.slice(0,3),{skill:'tal',hint});
});
const ordRegn=nm('ordRegn',(L)=>{
  const a=rnd(2,L===1?9:12),b=rnd(1,L===1?9:12),op=Math.random()<.5||a<=b?'plus':'minus';
  const s=op==='plus'?a+b:a-b,w=talord(s);
  return q.mc(`Hvad er ${talord(a)} ${op} ${talord(b)}? Vælg ordet.`,w,uniq([s+1,s-1,s+2,s-2].filter(v=>v>=0&&v!==s)).map(talord).slice(0,3),{skill:op==='plus'?'plus':'minus',hint:'Skriv regnestykket med cifre først. Regn så, og find ordet.'});
});
/* Tallinje */
const hopLinje=nm('hopLinje',(L)=>{
  const mx=L===1?10:20,back=L===3&&Math.random()<.5,k=rnd(1,L===1?4:6),s=back?rnd(k,mx):rnd(0,mx-k),e=back?s-k:s+k;
  return q.num(`Du står på ${s} og hopper ${k} skridt ${back?'tilbage':'frem'}. Hvor lander du?`,e,{visual:linje(0,mx,1,s),skill:'tal',hint:`Hop ét skridt ad gangen ${back?'mod venstre':'mod højre'}, og tæl højt.`});
});
const pilNabo=nm('pilNabo',(L)=>{
  const mx=L===1?10:20,v=rnd(1,mx-1),f=rnd(0,1);
  return q.num(`Pilen peger på et tal. Hvilket tal ligger lige ${f?'efter':'før'}?`,f?v+1:v-1,{visual:linje(0,mx,1,v),skill:'tal',hint:'Find først, hvilket tal pilen peger på. Gå så ét skridt.'});
});
const mellemTal=nm('mellemTal',(L)=>{
  const mx=L===1?10:20,a=rnd(0,mx-2);
  return q.num(`Hvilket tal ligger midt imellem ${a} og ${a+2}?`,a+1,{visual:linje(0,mx,1,a+1),skill:'tal',hint:'Tallet ligger mellem de to, med ét skridt til hver side.'});
});
/* A: tallinje med spring */
const linje120=nm('linje120',(L)=>{
  const [a,b,st]=L===1?[0,20,2]:L===2?[0,100,10]:pick([[100,120,2],[100,120,5],[0,120,10]]),n=Math.round((b-a)/st),v=a+rnd(1,n-1)*st;
  return q.num('Hvilket tal peger pilen på?',v,{visual:linje(a,b,st,v),skill:'tal',hint:`Tæl stregerne fra det første tal. Hver streg er ${st} mere.`});
});
const springLinje=nm('springLinje',(L)=>{
  const s=pick(L===1?[2,5]:[2,5,10]),mx=L===1?20:s===2?(L===2?20:30):L===2?50:s===5?60:100,k=rnd(1,L===3?4:3),st=rnd(0,Math.floor((mx-k*s)/s))*s,dn=L===3&&st>=k*s&&Math.random()<.4,e=dn?st-k*s:st+k*s;
  return q.num(`Du står på ${st} og hopper ${k===1?'1 gang':k+' gange'} i spring på ${s} ${dn?'tilbage':'frem'}. Hvor lander du?`,e,{visual:linje(0,mx,s,st),skill:'tal',hint:`Hvert hop er ${s}. Hop ét ad gangen, og tæl, hvor mange hop du har taget.`});
});
const halvVejs=nm('halvVejs',(L)=>{
  /* Højst 120, som er talområdet i 1. klasse Avanceret */
  const g=L===1?10:L===2?pick([10,20]):pick([5,20,30]),a=g===5?rnd(1,18)*5:rnd(L===1?0:1,Math.floor((120-2*g)/g/(L===1?2:1)))*g,m=a+g;
  return q.num(`Hvilket tal ligger midt imellem ${a} og ${a+2*g}?`,m,{visual:linje(a,a+2*g,g,m),skill:'tal',hint:`Hop lige langt fra ${a} og fra ${a+2*g}. Hvilket tal lander begge hop på?`});
});
const hopTilbage=nm('hopTilbage',(L)=>{
  const s=pick([2,5,10]),k=rnd(2,4),start=s*rnd(k,Math.min(10,k+(L===1?3:L===2?5:7)));
  return q.num(`Du står på ${start} og hopper ${k} gange tilbage i spring på ${s}. Hvilket tal lander du på?`,start-k*s,{skill:'tal',hint:`Træk ${s} fra ad gangen. Tæl, hvor mange hop du har taget.`});
});
/* Sammenligning */
const stoerstTre=nm('stoerstTre',(L)=>{
  const mx=L===1?10:20,n=L===1?3:4,s=new Set();while(s.size<n)s.add(rnd(0,mx));const a=[...s],big=Math.random()<.5,v=big?Math.max(...a):Math.min(...a);
  return q.mc(`Hvilket tal er ${big?'<b>størst</b>':'<b>mindst</b>'}?`,v,a.filter(x=>x!==v),{count:n,skill:'tal',hint:big?'Find det tal, der ligger længst til højre på tallinjen.':'Find det tal, der ligger længst til venstre på tallinjen.'});
});
const storreEnd=nm('storreEnd',(L)=>{
  const mx=L===1?10:20,a=rnd(0,mx);let b=rnd(0,mx);while(b===a)b=rnd(0,mx);const big=Math.random()<.5,ok=big?a>b:a<b;
  return jn(`Er ${a} ${big?'større':'mindre'} end ${b}?`,ok,{skill:'tal',hint:'Tæl op fra nul. Det tal, du siger først, er det mindste.'});
});
const ordnTal=nm('ordnTal',(L)=>{
  const mx=L===1?10:20,n=L===1?3:4,s=new Set();while(s.size<n)s.add(rnd(0,mx));const a=[...s],up=Math.random()<.5,srt=a.slice().sort((x,y)=>up?x-y:y-x);
  const wr=[];let g=0;while(wr.length<3&&g++<40){const w=shuffle(a);if(w.join()!==srt.join()&&!wr.some(x=>x.join()===w.join()))wr.push(w)}
  return q.mc(`Hvilken række går fra ${up?'<b>mindst til størst</b>':'<b>størst til mindst</b>'}?`,srt.join(', '),wr.map(x=>x.join(', ')),{skill:'tal',hint:up?'Start med det mindste tal. Hvilket tal er næstmindst?':'Start med det største tal. Hvilket tal er næststørst?'});
});
const tegnSml=nm('tegnSml',(L)=>{
  const mx=L===1?20:L===2?100:120,lo=L===3?60:0;let a=rnd(lo,mx),b;
  if(Math.random()<.2)b=a;else if(L>1&&Math.random()<.5&&a>=10){b=a-a%10+rnd(0,9);}else b=rnd(lo,mx);
  const sym=a>b?'>':a<b?'<':'=';
  return q.mc(`Hvilket tegn passer? ${a} ___ ${b}`,sym,['<','>','='].filter(x=>x!==sym),{count:3,skill:'tal',hint:'Tegnet åbner mod det største tal. Er tallene ens, bruger du lighedstegnet.'});
});
const ordnTal120=nm('ordnTal120',(L)=>{
  const n=4,lo=L===1?20:L===2?60:90,hi=L===1?60:L===2?120:120,s=new Set();while(s.size<n)s.add(rnd(lo,hi));const a=[...s],up=Math.random()<.5,srt=a.slice().sort((x,y)=>up?x-y:y-x);
  const wr=[];let g=0;while(wr.length<3&&g++<40){const w=shuffle(a);if(w.join()!==srt.join()&&!wr.some(x=>x.join()===w.join()))wr.push(w)}
  return q.mc(`Hvilken række går fra ${up?'<b>mindst til størst</b>':'<b>størst til mindst</b>'}?`,srt.join(', '),wr.map(x=>x.join(', ')),{skill:'tal',hint:'Sammenlign først tierne. Er tierne ens, så sammenlign enerne.'});
});
const stoerstTiere=nm('stoerstTiere',(L)=>{
  const t=rnd(1,L===1?5:11),a=t*10+rnd(0,9);let b=t*10+rnd(0,9);while(b===a)b=t*10+rnd(0,9);const big=Math.random()<.5,v=big?Math.max(a,b):Math.min(a,b);
  return q.mc(`Tallene har lige mange tiere. Hvilket tal er ${big?'<b>størst</b>':'<b>mindst</b>'}: ${a} eller ${b}?`,v,[a+b-v],{count:2,skill:'tal',hint:'Når tierne er ens, er det enerne, der afgør det.'});
});
/* Ordenstal */
const ORDN=['første','anden','tredje','fjerde','femte','sjette','syvende','ottende','niende','tiende'];
const ordTal=nm('ordTal',(L)=>{
  const n=rnd(L===1?1:3,L===1?5:10),w=ORDN[n-1];
  return q.mc(`Hvilket tal passer til <b>${w}</b>?`,n,uniq([n+1,n-1,n+2,n-2].filter(v=>v>0&&v<=10)).slice(0,3),{skill:'tal',hint:'Første er nummer 1, anden er nummer 2. Tæl op i rækken.'});
});
const ORDET=['første','andet','tredje','fjerde','femte','sjette','syvende'];
const ordPlads=nm('ordPlads',(L)=>{
  const k=L===1?5:L===2?6:7,l=sample(OBJ,k).map(o=>o[0]),i=rnd(0,k-1),from=Math.random()<.5,idx=from?i:k-1-i;
  /* Rækken står altid ens: start til venstre og enden til højre. Svaret fra den modsatte ende er med, når det er et andet billede */
  const w=uniq([l[k-1-idx],...shuffle(l)]).filter(e=>e!==l[idx]).slice(0,3);
  return q.mc(`Hvad er det <b>${ORDET[i]}</b> billede, når du tæller <b>${from?'fra start':'fra enden'}</b>?`,`<span class="pe">${l[idx]}</span>`,w.map(e=>`<span class="pe">${e}</span>`),{art:true,visual:`<div class="ko"><b>start →</b>${l.map(e=>`<span>${e}</span>`).join('')}<b>← enden</b></div>`,skill:'tal',hint:from?'Begynd ved start, og peg på ét billede ad gangen: første, andet, tredje …':'Begynd ved enden, og peg på ét billede ad gangen: første, andet, tredje …'});
});
const koeHvem=nm('koeHvem',(L)=>{
  const [a,b,c]=navne(3);
  if(L===1)return q.mc(`${a} står foran ${b}. ${b} står foran ${c}. Hvem står <b>først</b>?`,a,[b,c],{count:3,skill:'tal',hint:'Tegn tre streger i en række. Hvem står længst fremme?'});
  if(L===2)return q.mc(`${a} står foran ${b}. ${b} står foran ${c}. Hvem er <b>nummer to</b> i køen?`,b,[a,c],{count:3,skill:'tal',hint:'Skriv navnene i den rigtige rækkefølge, og tæl: første, anden …'});
  return q.mc(`${a} er nummer to. ${b} står lige bag ${a}. ${c} er nummer et. Hvem er <b>nummer tre</b>?`,b,[a,c],{count:3,skill:'tal',hint:'Sæt navnene på plads ét ad gangen. Hvem er nummer et?'});
});
const ordPlus=nm('ordPlus',(L)=>{
  const n=rnd(1,L===1?5:8),w=uniq([n-1,n-2,n+1,n+2].filter(v=>v>=0&&v<10&&v!==n)).slice(0,3).map(v=>ORDN[v]);
  return q.mc(`Du er <b>${ORDN[n-1]}</b> i køen. Hvilken plads har den, der står lige bag dig?`,ORDN[n],w,{skill:'tal',hint:'Den, der står bag dig, er den næste i rækken.'});
});
const ordHuller=nm('ordHuller',(L)=>{
  const k=rnd(4,L===1?6:9),n=rnd(2,k-1);
  return q.num(`I køen er ${k} børn. Hvor mange børn står der foran barn nummer ${n}?`,n-1,{skill:'tal',hint:'Tæl dem foran med fingrene: første, anden … Stop, når du når barnet selv.'});
});
/* Lige og ulige */
const parLige=nm('parLige',(L)=>{
  const n=rnd(2,L===1?10:20),[e,pl]=pick(DYRE);
  return q.mc(`Er der et <b>lige</b> eller et <b>ulige</b> antal ${pl}?`,n%2?'Ulige':'Lige',[n%2?'Lige':'Ulige'],{count:2,visual:`<div class="par">${fi(Math.ceil(n/2)).map(i=>`<span>${ent(`<i class="emo-s">${e}</i>`,Math.min(2,n-2*i))}</span>`).join('')}</div>`,skill:'tal',hint:'De står sammen to og to. Er der én, der står alene?'});
});
const hvilketLige=nm('hvilketLige',(L)=>{
  const mx=L===1?10:20,even=Math.random()<.5,mk=p=>{let v;do v=rnd(1,mx);while(v%2!==p);return v},ans=mk(even?0:1),w=new Set();while(w.size<3)w.add(mk(even?1:0));
  return q.mc(`Hvilket tal er ${even?'<b>lige</b>':'<b>ulige</b>'}?`,ans,[...w],{skill:'tal',hint:'Lige tal ender på 0, 2, 4, 6 eller 8.'});
});
const ligeNaeste=nm('ligeNaeste',(L)=>{
  const even=Math.random()<.5,s=(even?2:1)+2*rnd(0,3),seq=[s,s+2,s+4];
  return q.num(`Hvilket tal kommer nu? ${even?'Lige':'Ulige'} tal i rækkefølge.`,s+6,{eq:seq.join(', ')+', ?',noEval:true,skill:'tal',hint:'Hop to ad gangen. Du bliver ved med at ramme '+(even?'lige':'ulige')+' tal.'});
});
const ligeMakker=nm('ligeMakker',(L)=>{
  const n=rnd(3,L===1?9:19),a=rnd(1,3),[n1,n2]=navne(2);
  if(n%2)return q.mc(`${n} børn skal finde en makker. Går det op?`,'Nej, ét barn bliver alene',['Ja, alle får en makker'],{count:2,skill:'tal',hint:'Lav par to og to. Er der nogen tilbage?'});
  return q.mc(`${n} børn skal finde en makker. Går det op?`,'Ja, alle får en makker',['Nej, ét barn bliver alene'],{count:2,skill:'tal',hint:'Lav par to og to. Er der nogen tilbage?'});
});
/* A: lige og ulige */
const ligeSum=nm('ligeSum',(L)=>{
  const a=rnd(1,L===1?9:15),b=rnd(1,L===1?9:15),s=a+b;
  return q.mc(`Er ${a} + ${b} et lige eller et ulige tal?`,s%2?'Ulige':'Lige',[s%2?'Lige':'Ulige'],{count:2,skill:'tal',hint:'Regn ud, og se på det sidste ciffer. Lige tal ender på 0, 2, 4, 6 eller 8.'});
});
const ligeDobbelt=nm('ligeDobbelt',(L)=>{
  const a=rnd(2,L===1?9:25);
  return q.mc(`Hvad er et dobbelt tal altid: lige eller ulige? Prøv med ${a} + ${a}.`,'Lige',['Ulige'],{count:2,skill:'tal',hint:'Et dobbelt tal kan altid deles i to lige store dele.'});
});
const ligeHalv=nm('ligeHalv',(L)=>{
  const n=rnd(2,L===1?20:30),even=n%2===0;
  return q.mc(`Kan du dele ${n} klodser i to lige store bunker?`,even?'Ja, uden rest':'Nej, der bliver én tilbage',[even?'Nej, der bliver én tilbage':'Ja, uden rest'],{count:2,skill:'tal',hint:'Lige tal kan deles i to lige store bunker. Ulige tal kan ikke.'});
});
const ligeRaekke=nm('ligeRaekke',(L)=>{
  const mx=L===1?20:L===2?50:100,k=rnd(1,mx/2-4),even=Math.random()<.5,a=even?2*k:2*k+1,w=rnd(0,1);
  return q.mc(`Hvilket tal passer ind i rækken? ${a}, ${a+2}, ___, ${a+6}`,a+4,[a+3,a+5,a+1],{skill:'tal',hint:'Rækken hopper to ad gangen.'});
});
/* Rækker og spring */
const TALREK=SEQ('talRaekker1',[{st:[1],hi:10,len:4,hole:.3},{st:[1,2],hi:20,len:4,dn:.3,hole:.4},{st:[1,2,10],hi:60,len:4,dn:.3,hole:.5}]);
const SPRING=SEQ('spring2510',[{st:[2],hi:20,len:4,hole:.3},{st:[2,5],hi:50,len:4,hole:.4},{st:[2,5,10],hi:100,len:4,dn:.3,hole:.5}]);
const SPRING2=SEQ('spring2',[{st:[2],hi:20,len:4,hole:.3,off:0},{st:[2],hi:40,len:5,hole:.5,dn:.3},{st:[2],hi:100,len:5,hole:.5,dn:.4}]);
const SPRING5=SEQ('spring5',[{st:[5],hi:30,len:4,hole:.3},{st:[5],hi:60,len:5,hole:.5},{st:[5],hi:100,len:5,hole:.5,dn:.4}]);
const SPRING10=SEQ('spring10',[{st:[10],hi:50,len:4,hole:.3},{st:[10],hi:100,len:5,hole:.5},{st:[10],hi:120,len:5,hole:.5,dn:.4}]);
const SPRING10E=SEQ('spring10e',[{st:[10],hi:70,len:4,hole:.3,off:3},{st:[10],hi:100,len:4,hole:.5,off:7}]);
const NED=SEQ('taelNed',[{st:[1],hi:10,len:4,dn:1,hole:0},{st:[1],hi:20,len:4,dn:1,hole:.4},{st:[1,2],hi:20,len:4,dn:1,hole:.5}]);
const tiHaender=nm('tiHaender',(L)=>{
  const k=rnd(2,L===1?5:9);
  return q.num(`Hver hånd har fem fingre. Hvor mange fingre har ${k} hænder?`,5*k,{visual:`<div class="emo cnt">${ent('✋',k)}</div>`,skill:'tal',hint:'Tæl i spring på fem: 5, 10, 15 …'});
});
const parSko=nm('parSko',(L)=>{
  const k=rnd(2,L===1?6:10);
  return q.num(`Hvert barn har to sko på. Hvor mange sko har ${k} børn på?`,2*k,{visual:art.things(k,2,'👟'),skill:'tal',hint:'Tæl i spring på to: 2, 4, 6 …'});
});
const tiCent=nm('tiCent',(L)=>{
  const k=rnd(2,L===1?5:9),[n]=navne(1);
  return q.num(`${n} har ${k} tiere. Hvor mange er det i alt?`,10*k,{visual:art.base10(0,k,0),skill:'tal',hint:'Tæl i tiere: 10, 20, 30 …'});
});
/* Før, efter, mellem; ét mere og ti mere */
const nabo=nm('nabo',(L)=>{
  const mx=L===1?10:20,n=rnd(1,mx-1),f=rnd(0,2);
  if(f===0)return q.num(`Hvilket tal kommer lige efter ${n}?`,n+1,{skill:'tal',hint:'Tæl ét frem.'});
  if(f===1)return q.num(`Hvilket tal kommer lige før ${n+1}?`,n,{skill:'tal',hint:'Tæl ét tilbage.'});
  return q.num(`Hvilket tal ligger mellem ${n-1} og ${n+1}?`,n,{skill:'tal',hint:'Tallet ligger lige midt imellem de to.'});
});
const tomt=nm('tomt',(L)=>{
  const mx=L===1?10:20,n=rnd(0,mx-3),seq=[n,n+1,n+2,n+3],h=rnd(0,3);
  return q.num('Hvilket tal mangler?',seq[h],{eq:seq.map((v,i)=>i===h?'?':v).join(', '),noEval:true,skill:'tal',hint:'Tallene stiger med 1 hver gang.'});
});
const enMere=nm('enMere',(L)=>{
  const n=rnd(L===1?10:60,L===1?60:119),up=Math.random()<.5;
  return q.num(`Hvad er <b>én ${up?'mere':'mindre'}</b> end ${n}?`,up?n+1:n-1,{eq:`${n} ${up?'+':'−'} 1 = ?`,skill:up?'plus':'minus',hint:up?'Tæl ét frem.':'Tæl ét tilbage.'});
});
/* Ledetråden »kun tierne ændrer sig« passer ikke, når man går over 100 */
const over100=(n,k,up)=>up&&n<100&&n+k>=100?`Tæl i tiere fra ${n}. Husk, at 10 tiere er 100.`:!up&&n>=100&&n-k<100?`Tæl tilbage i tiere fra ${n}. 100 er det samme som 10 tiere.`:'Kun tierne ændrer sig. Enerne bliver stående.';
const tiMere=nm('tiMere',(L)=>{
  const up=Math.random()<.5,n=up?rnd(1,L===1?80:110):rnd(11,L===1?99:120);
  return q.num(`Hvad er <b>ti ${up?'mere':'mindre'}</b> end ${n}?`,up?n+10:n-10,{eq:`${n} ${up?'+':'−'} 10 = ?`,skill:up?'plus':'minus',hint:over100(n,10,up)});
});
const tiVej=nm('tiVej',(L)=>{
  const n=rnd(11,L===1?60:90);return q.mc(`Hvilket tal står lige <b>under</b> ${n} i hundredetavlen?`,n+10,[n+1,n+9,n-10],{skill:'tal',hint:'Ét felt ned i tavlen betyder ti mere.'});
});
const enMereB=nm('enMereB',(L)=>{
  const up=Math.random()<.5,n=up?rnd(0,L===1?9:19):rnd(1,L===1?10:20);
  return q.num(`Hvad er <b>én ${up?'mere':'mindre'}</b> end ${n}?`,up?n+1:n-1,{eq:`${n} ${up?'+':'−'} 1 = ?`,skill:up?'plus':'minus',hint:up?'Tæl ét frem.':'Tæl ét tilbage.'});
});
const tiMereB=nm('tiMereB',(L)=>{
  const up=L===1||Math.random()<.5,n=up?rnd(0,10):rnd(10,20);
  return q.num(`Hvad er <b>ti ${up?'mere':'mindre'}</b> end ${n}?`,up?n+10:n-10,{eq:`${n} ${up?'+':'−'} 10 = ?`,skill:up?'plus':'minus',hint:up?'Læg en hel tier til. Tæl 10 frem.':'Træk en hel tier fra. Tæl 10 tilbage.'});
});
const mellemOrd=nm('mellemOrd',(L)=>{
  const a=rnd(1,5),b=rnd(a+2,L===1?8:10),[n1,n2]=navne(2);
  return q.num(`${n1} er nummer ${a} i køen, og ${n2} er nummer ${b}. Hvor mange børn står der imellem dem?`,b-a-1,{skill:'tal',hint:'Tæl kun dem, der står mellem de to. Tæl ikke de to børn selv med.'});
});
const storreMed=nm('storreMed',(L)=>{
  const k=L===1?rnd(1,5):pick(L===2?[5,10]:[5,10,20]),a=rnd(2,L===1?15:k===5?45:L===2?60:80),up=Math.random()<.5&&a>k;
  return q.num(`Hvilket tal er ${k} ${up?'mindre':'større'} end ${a}?`,up?a-k:a+k,{eq:`${a} ${up?'−':'+'} ${k} = ?`,skill:up?'minus':'plus',hint:up?'Gå tilbage på tallinjen.':'Gå frem på tallinjen.'});
});

side2('m1_t20','t1','Tal til 20','Tal til 120','tal',
  [[G.taelle,2,3,5],[tiRamme,1,3,5],[G.tal20,1,2,5],[nabo,1,2,5]],
  [[klods120,1,3,5],[hundredTavle120,1,3,5],[efter120,1,3,5],[tiere120,1,3,5]]);
side2('m1_to','t2','Tal i ord','Tal i ord til 120','tal',
  [[G.talOrd,1,1,5],[tallOrdMC,1,2,5],[ordTilCifre,1,2,5],[antalOrd,1,2,5]],
  [[ord120,1,3,5],[talOrd99,1,3,5],[ordStoerst,1,3,5],[ordRegn,1,3,5]]);
side2('m1_tl','t3','Tallinjen','Tallinjen og spring','tal',
  [[G.talLinje,1,2,5],[hopLinje,1,3,5],[pilNabo,1,2,5],[mellemTal,1,2,5]],
  [[springLinje,1,3,5],[halvVejs,1,3,5],[hopTilbage,1,3,5],[linje120,1,3,5]]);
side2('m1_st','t4','Størst og mindst','Sammenlign tal','tal',
  [[G.sammenlign,1,2,5],[stoerstTre,1,2,5],[storreEnd,1,2,5],[ordnTal,1,2,5]],
  [[tegnSml,1,3,5],[ordnTal120,1,3,5],[stoerstTiere,1,3,5],[storreMed,1,3,5]]);
side2('m1_os','t5','Første, anden og tredje','Ordenstal og rækkefølge','tal',
  [[G.ordenstal,1,2,5],[ordTal,1,2,5],[ordPlus,1,2,5],[koeHvem,1,2,5]],
  [[ordPlads,1,3,5],[ordHuller,1,3,5],[koeHvem,3,3,5],[mellemOrd,1,3,5]]);
side2('m1_lu','t6','Lige og ulige tal','Par og lige tal','tal',
  [[G.ligeUlige,1,2,5],[parLige,1,2,5],[hvilketLige,1,2,5],[ligeNaeste,1,2,5]],
  [[ligeSum,1,3,5],[ligeHalv,1,3,5],[ligeRaekke,1,3,5],[ligeMakker,1,3,5]]);
side2('m1_tr','t7','Talrækker','Spring i 2, 5 og 10','tal',
  [[G.raekker,1,1,5],[TALREK,1,2,5],[NED,1,3,5],[tomt,1,2,5]],
  [[SPRING2,1,3,4],[SPRING5,1,3,4],[SPRING10,1,3,4],[parSko,1,3,4],[tiHaender,1,3,4]]);
side2(null,'t8','Før, efter og mellem','Én mere og ti mere','tal',
  [[nabo,1,2,5],[G.foerEfter,1,2,5],[enMereB,1,2,5],[tiMereB,1,2,5]],
  [[enMere,1,3,5],[tiMere,1,3,5],[tiVej,1,3,5],[hundredTavle,2,3,5]]);

/* ===================== Del 2: Plus og minus til 10 / Strategier ===================== */
const manglerPlus=MA('manglerPlus',(L)=>{const mx=L===1?6:10,a=rnd(1,mx-1),b=rnd(1,mx-a);return [a,b]},[0,1]);
const manglerMinus=MA('manglerMinus',(L)=>{const mx=L===1?8:10,a=rnd(1,mx-1),b=rnd(1,mx-a);return [a,b]},[2,3]);
const manglerBillede=nm('manglerBillede',(L)=>{
  const s=rnd(3,L===1?6:L===2?10:12),a=rnd(1,s-1),[e,pl]=pick(KURV);
  return q.num(`Der er ${s} ${pl} i alt. ${a} ligger i kurven, og resten ligger udenfor. Hvor mange ligger udenfor?`,s-a,{visual:rk(s,e),skill:'minus',hint:'Tag dem i kurven væk fra alle sammen. Hvor mange er der tilbage?'});
});
const manglerTegn=nm('manglerTegn',(L)=>{
  const mx=L===1?10:L===2?15:20,plus=Math.random()<.5,a=rnd(plus?1:3,plus?mx-1:mx),b=rnd(1,plus?mx-a:a-1),c=plus?a+b:a-b;
  return q.mc('Hvilket regnetegn mangler?',plus?'+':'−',[plus?'−':'+'],{eq:`${a} ? ${b} = ${c}`,noEval:true,count:2,skill:plus?'plus':'minus',hint:'Bliver tallet større eller mindre? Så ved du, om der skal plus eller minus.'});
});
const manglerOmvendt=nm('manglerOmvendt',(L)=>{
  const mx=L===1?10:L===2?15:20,a=rnd(2,mx-2),b=rnd(1,mx-a),s=a+b,f=rnd(0,2);
  if(f===0)return ar(L,`${s} = ${a} + ?`,b,{noEval:true,skill:'plus',hint:'Hvor mange mangler der fra det lille tal op til det store?'});
  if(f===1)return ar(L,`${s} = ? + ${b}`,a,{noEval:true,skill:'plus',hint:'Hvor mange mangler der fra det lille tal op til det store?'});
  return ar(L,`${a} = ${s} − ?`,b,{noEval:true,skill:'minus',hint:'Hvor mange skal du tage fra det store tal for at nå det lille?'});
});
const manglerTre=nm('manglerTre',(L)=>{
  const mx=L===1?10:L===2?15:20,a=rnd(1,Math.floor(mx/3)+1),c=rnd(1,Math.floor(mx/3)+1),b=rnd(1,mx-a-c);
  return ar(L,`${a} + ? + ${c} = ${a+b+c}`,b,{noEval:true,skill:'plus',hint:'Læg de to tal sammen, du kender. Hvor mange mangler der så op til resultatet?'});
});
const manglerTil20=MA('manglerTil20',(L)=>{const mx=L===1?12:L===2?16:20,a=rnd(2,mx-2),b=rnd(1,mx-a);return [a,b]},[0,1,2,3]);
const plusBillede=nm('plusBillede',(L)=>{
  const mx=L===1?6:L===2?8:10,a=rnd(1,mx-1),b=rnd(1,mx-a),[e,pl]=pick(OBJ);
  return q.num(`Hvor mange ${pl} er der i alt?`,a+b,{visual:rk2(a,e,b,e,'+'),eq:`${a} + ${b} = ?`,skill:'plus',hint:'Tæl den første række, og tæl så videre i den næste.'});
});
const findSum=nm('findSum',(L)=>{
  const s=rnd(4,L===1?8:10),mk=t=>{const a=rnd(1,t-1);return [a,t-a]},c=mk(s),w=uniq([s-2,s-1,s+1,s+2].filter(v=>v>=2&&v<=12)).slice(0,3).map(t=>{const [x,y]=mk(t);return `${x} + ${y}`});
  return q.mc(`Hvilket regnestykke giver ${s}?`,`${c[0]} + ${c[1]}`,w,{skill:'plus',hint:'Regn hvert stykke ud, og sammenlign med det tal, du leder efter.'});
});
const histPlus10=hist('histPlus10',['plus','sammen'],[6,8,10]);
const histPlusA=hist('histPlusA',['plus','sammen','dobbelt'],[10,12,14]);
const taelVidere=nm('taelVidere',(L)=>{
  const sm=rnd(2,L===1?3:L===2?4:5),big=rnd(L===1?5:6,L===1?7:9);
  const [a,b]=Math.random()<.5?[sm,big]:[big,sm];
  return q.num(`Hvad er ${a} + ${b}? Start ved det største tal, og tæl videre.`,a+b,{eq:`${a} + ${b} = ?`,skill:'plus',hint:`Start ved ${big}, og tæl ${sm} frem på fingrene.`});
});
const naerDobbelt=nm('naerDobbelt',(L)=>{
  const d=rnd(L===1?3:5,L===1?6:L===2?8:9),up=Math.random()<.5,b=up?d+1:d-1;
  if(L<3)return q.num(`Det dobbelte af ${d} er ${2*d}. Hvad er ${d} + ${b}?`,d+b,{eq:`${d} + ${b} = ?`,skill:'plus',hint:`Det er næsten ${d} + ${d}. Er det ét mere eller ét mindre?`});
  return q.num(`Brug dobbelt til at regne ${d} + ${b}.`,d+b,{eq:`${d} + ${b} = ?`,skill:'plus',hint:'Find det dobbelte af det mindste tal, og se, hvor langt der er til det andet.'});
});
const byttePlus=nm('byttePlus',(L)=>{
  let a=rnd(2,7),b=rnd(1,8-a>0?8-a:2);if(a===b)b=a+1;
  if(L<3)return q.mc(`Hvilket regnestykke giver det samme som ${a} + ${b}?`,`${b} + ${a}`,[`${a} + ${b+1}`,`${a+1} + ${b}`,a>b?`${a} − ${b}`:`${a+1} + ${b+1}`],{skill:'plus',hint:'Når du lægger sammen, må du gerne bytte om på tallene. Find de samme tal.'});
  let c=rnd(1,4);if(c===a)c=c%4+1; /* ellers er det samme stykke */
  return q.mc(`Hvilket regnestykke giver det samme som ${a} + ${b} + ${c}?`,`${c} + ${b} + ${a}`,[`${a} + ${b} + ${c+1}`,`${a} + ${b+1} + ${c}`,`${a+1} + ${b} + ${c}`],{skill:'plus',hint:'Når du lægger sammen, må du gerne bytte om på tallene. Find de samme tre tal.'});
});
const taelOp=nm('taelOp',(L)=>{
  const mx=L===1?10:L===2?15:20,a=rnd(1,mx-3),b=rnd(a+2,Math.min(mx,a+(L===1?4:L===2?6:8)));
  return q.num(`Tæl op fra ${a} til ${b}. Hvor mange hop er det?`,b-a,{visual:linje(0,mx,1,a),eq:`${b} − ${a} = ?`,skill:'minus',hint:'Hop ét skridt ad gangen på tallinjen, og tæl hoppene.'});
});
const taelNedMinus=nm('taelNedMinus',(L)=>{
  const b=rnd(1,L===1?3:L===2?4:5),a=rnd(b+2,L===1?10:L===2?15:20);
  return q.num(`Tæl ${b} tilbage fra ${a}. Hvilket tal lander du på?`,a-b,{visual:linje(0,L===1?10:L===2?15:20,1,a),eq:`${a} − ${b} = ?`,skill:'minus',hint:'Hop ét skridt ad gangen mod venstre på tallinjen.'});
});
const faerre=nm('faerre',(L)=>{
  const b=rnd(1,L===1?3:5),a=rnd(b+1,L===1?10:L===2?15:20);
  return q.num(`Hvilket tal er ${b} mindre end ${a}?`,a-b,{eq:`${a} − ${b} = ?`,skill:'minus',hint:'Mindre end betyder, at du skal gå tilbage på tallinjen.'});
});
const histMinus10=hist('histMinus10',['minus','flere'],[6,8,10]);
const histForskel=hist('histForskel',['flere','mangler','minus'],[10,12,15]);
const findDiff=nm('findDiff',(L)=>{
  const d=rnd(1,L===1?5:7),mk=(t)=>{const a=rnd(t+1,10);return [a,a-t]},c=mk(d),w=uniq([d-1,d+1,d+2,d-2].filter(v=>v>=0&&v<=9&&v!==d)).slice(0,3).map(t=>{const a=rnd(t+1,10);return `${a} − ${a-t}`});
  return q.mc(`Hvilket regnestykke giver ${d}?`,`${c[0]} − ${c[1]}`,w,{skill:'minus',hint:'Regn hvert stykke ud, og find det, der passer.'});
});
const minusBillede=nm('minusBillede',(L)=>{
  const mx=L===1?6:L===2?8:10,a=rnd(3,mx),b=rnd(1,a-1),[e,pl]=pick(TING);
  return q.num(`Der er ${a} ${pl}. ${b} af dem tages væk. Hvor mange er der tilbage?`,a-b,{visual:rk(a,e),eq:`${a} − ${b} = ?`,skill:'minus',hint:'Stryg dem, der tages væk, og tæl resten.'});
});
const venneValg=nm('venneValg',(L)=>{
  const a=rnd(1,9);
  if(L===1||Math.random()<.5)return q.mc(`Hvilket tal er ven med ${a}? Sammen giver de 10.`,10-a,uniq([a,10-a+1,10-a-1,a+1,10-a+2].filter(v=>v>=0&&v<=10&&v!==10-a)).slice(0,3),{skill:'plus',hint:'Hvor mange mangler der, før du har 10? Brug fingrene.'});
  const w=uniq([a+1,a+2,a-1].filter(v=>v>=1&&v<=9)).slice(0,3).map(v=>`${a} + ${v}`);
  return q.mc('Hvilket regnestykke giver 10?',`${a} + ${10-a}`,w.filter(x=>x!==`${a} + ${10-a}`),{skill:'plus',hint:'Regn hvert stykke ud. Hvilket giver 10?'});
});
const vennerTil20=nm('vennerTil20',(L)=>{
  if(L===3){const a=rnd(1,9)*10;return ar(L,`${a} + ? = 100`,100-a,{skill:'plus',step:10,hint:'Tænk i hele tiere. Hvor mange tiere mangler der?'})}
  const a=L===1?rnd(11,19):rnd(1,19);return ar(L,`${a} + ? = 20`,20-a,{skill:'plus',hint:'Hvor langt er der op til 20?'});
});
const vennerTre=nm('vennerTre',(L)=>{
  const a=rnd(1,9),c=rnd(1,L===1?5:L===2?9:10),arr=shuffle([a,10-a,c]);
  return q.num('Find de to tiervenner først. Hvad er summen af de tre tal?',10+c,{eq:`${arr[0]} + ${arr[1]} + ${arr[2]} = ?`,skill:'plus',hint:'To af tallene giver 10 sammen. Læg dem først, og læg så det sidste til.'});
});
const pasIkke=nm('pasIkke',(L)=>{
  const k=rnd(2,8),pairs=sample(rg(1,9),3).map(a=>`${a} + ${10-a}`),bad=rnd(1,9),c=rnd(1,9),w=`${bad} + ${c!==10-bad?c:(c===9?8:c+1)}`;
  return q.mc('Hvilket regnestykke giver <b>ikke</b> 10?',w,pairs.filter(x=>x!==w),{skill:'plus',hint:'Regn hver af dem ud. Tre af dem giver 10.'});
});
const histMangler=hist('histMangler',['mangler'],[10,15,20]);
const dobbeltBillede=nm('dobbeltBillede',(L)=>{
  const n=rnd(1,L===1?4:L===2?6:9),[e,pl]=pick(KURV),[nv]=navne(1);
  return q.num(`${nv} har ${n} ${pl} i hver kurv. Hvor mange ${pl} er der i to kurve?`,2*n,{visual:rk2(n,e,n,e,'+'),eq:`${n} + ${n} = ?`,skill:'plus',hint:'To kurve med lige mange er det samme tal to gange.'});
});
const halvBillede=nm('halvBillede',(L)=>{
  const k=rnd(1,L===1?4:L===2?6:10),[e,pl]=pick(KURV),[nv]=navne(1);
  return q.num(`${nv} deler ${2*k} ${pl} lige i to kurve. Hvor mange er der i hver kurv?`,k,{visual:rk(2*k,e),skill:'gd',hint:'Del dem i to lige store bunker, én i hver bunke ad gangen.'});
});
const histDobbelt=hist('histDobbelt',['dobbelt','ligeDel'],[4,6,10]);
const histDobbeltA=hist('histDobbeltA',['dobbelt','ligeDel','plus'],[10,16,20]);
const dobbeltA=nm('dobbeltA',(L)=>{
  const a=rnd(L===1?6:L===2?11:15,L===1?10:L===2?15:25);
  return q.num(`Hvad er det dobbelte af ${a}?`,2*a,{eq:`${a} + ${a} = ?`,skill:'plus',hint:a<10?'Dobbelt betyder det samme tal to gange.':a%10?'Dobbelt betyder det samme tal to gange. Tag tierne for sig og enerne for sig.':'Dobbelt betyder det samme tal to gange. Tæl i tiere.'});
});
const halvA=nm('halvA',(L)=>{
  const a=rnd(L===1?3:L===2?6:11,L===1?10:L===2?15:25);
  return q.num(`Hvad er halvdelen af ${2*a}?`,a,{skill:'gd',hint:a>=10&&Math.floor(a/5)%2===0?'Del tallet i to lige store dele. Tag halvdelen af tierne og halvdelen af enerne.':`Hvilket tal skal du lægge sammen med sig selv for at få ${2*a}?`});
});
const tvilling=nm('tvilling',(L)=>{
  const v=rnd(L===1?2:4,L===1?8:L===2?10:14);
  return q.num('To ens tal giver tilsammen resultatet. Find tallet.',v,{eq:`? + ? = ${2*v}`,noEval:true,skill:'plus',hint:'De to tal er ens. Del resultatet i to lige store dele.'});
});
const sandF=(name,mx)=>nm(name,(L)=>{
  const a=rnd(1,mx-1),b=rnd(1,mx-a),mn=Math.random()<.5&&L>1&&a>b,r=mn?a-b:a+b,ok=Math.random()<.5,sh=ok?r:Math.max(0,r+pick([-2,-1,1,2]));
  return jn('Er regnestykket sandt?',sh===r,{eq:`${a} ${mn?'−':'+'} ${b} = ${sh}`,noEval:true,skill:mn?'minus':'plus',hint:'Regn venstre side ud. Er svaret det samme som tallet bagefter?'});
});
const sandFalsk=sandF('sandFalsk',10),sandFalskA=sandF('sandFalskA',20);
const lighedMC=nm('lighedMC',(L)=>{
  const s=rnd(4,L===1?8:10),mk=t=>{const a=rnd(1,t-1);return `${a} + ${t-a}`},c=mk(s);let c2=mk(s),g=0;while(c2===c&&g++<10)c2=mk(s);
  const w=uniq([s-1,s+1,s+2,s-2].filter(v=>v>=2)).slice(0,3).map(mk);
  return q.mc(`Hvilket regnestykke har samme værdi som ${c}?`,c2===c?`${s-1} + 1`:c2,w,{skill:'plus',hint:'Regn begge sider ud. De skal give det samme.'});
});
const lighedTegn=nm('lighedTegn',(L)=>{
  const a=rnd(1,6),b=rnd(1,5),c=rnd(2,L===1?9:12),s=a+b,sym=s>c?'>':s<c?'<':'=';
  return q.mc(`Hvilket tegn passer? ${a} + ${b} ___ ${c}`,sym,['<','>','='].filter(x=>x!==sym),{count:3,skill:'plus',hint:'Regn venstre side ud. Sammenlign så med tallet til højre.'});
});
const balance=nm('balance',(L)=>{
  const mx=L===1?12:L===2?16:20,a=rnd(2,mx-3),b=rnd(1,mx-a),c=rnd(1,a+b-1);
  return ar(L,`${a} + ${b} = ${c} + ?`,a+b-c,{noEval:true,skill:'plus',hint:'Regn den side ud, hvor der ikke mangler noget. Hvor mange skal den anden side så have?'});
});
const lighedMinus=nm('lighedMinus',(L)=>{
  const mx=L===1?12:L===2?16:20,s=rnd(6,mx),d=rnd(1,s-3),c=rnd(1,s-d-1);
  return ar(L,`${s} − ${d} = ${c} + ?`,s-d-c,{noEval:true,skill:'minus',hint:'Regn minusstykket ud først. Hvor mange mangler der så til højre?'});
});
/* Regnefamilier */
const famNum=(name,mxs)=>nm(name,(L)=>{
  const mx=mxs[L-1],a=rnd(1,mx-2),b=rnd(1,mx-a),s=a+b,f=rnd(0,1);
  return q.num(`Du ved, at ${a} + ${b} = ${s}. Hvad er ${s} − ${f?b:a}?`,f?a:b,{eq:`${s} − ${f?b:a} = ?`,skill:'minus',hint:'Plus og minus hører sammen. Hvad skal du lægge til for at nå det store tal?'});
});
const famMC=(name,mxs)=>nm(name,(L)=>{
  const mx=mxs[L-1],a=rnd(1,mx-2),b=rnd(1,mx-a),s=a+b,f=rnd(0,1),ok=f?`${s} − ${b} = ${a}`:`${s} − ${a} = ${b}`;
  return q.mc(`Hvilket regnestykke hører til familien ${a}, ${b} og ${s}?`,ok,[`${a} + ${s} = ${b}`,`${b} − ${s} = ${a}`,`${a} − ${b} = ${s}`].filter(x=>x!==ok),{skill:'minus',hint:'Det største tal i familien er altid det første i et minusstykke eller resultatet i et plusstykke.'});
});
const famIkke=(name,mxs)=>nm(name,(L)=>{
  const mx=mxs[L-1],a=rnd(1,mx-2);let b=rnd(1,mx-a),gb=0;while(b===a&&mx-a>1&&gb++<20)b=rnd(1,mx-a);const s=a+b;let x,g=0;do x=s+rnd(1,6);while((x===a+s||x===b+s||x===a+b||x-s===a||x-s===b||x===a+b+s)&&g++<30);
  const o=shuffle([a,b,s,x]);
  return q.mc('Hvilket tal passer <b>ikke</b> ind i regnefamilien?',x,[a,b,s],{eq:o.join(', '),noEval:true,skill:'plus',hint:'To af tallene giver det tredje, når du lægger dem sammen. Hvilket tal er med i ingen af dem?'});
});
const famTekst=nm('famTekst',(L)=>{
  const mx=L===1?6:L===2?8:10,a=rnd(2,mx-2),b=rnd(1,mx-a),[n1]=navne(1),[,pl]=pick(TING),s=a+b;
  return q.mc(`${n1} har ${a} ${pl} og får ${b} mere, så er der ${s}. Hvilket minusstykke hører til historien?`,`${s} − ${b} = ${a}`,[`${a} − ${b} = ${s}`,`${s} − ${a} = ${s}`,`${b} − ${s} = ${a}`],{skill:'minus',hint:'Minusstykket starter med det store tal, og det, du tager væk, er et af de små.'});
});
const famFejl=nm('famFejl',(L)=>{
  const mx=L===1?10:L===2?15:20,a=rnd(2,mx-3);let b=rnd(1,mx-a),gb=0;while(b===a&&gb++<20)b=rnd(1,mx-a);if(b===a)b=a===1?2:a-1;const s=a+b,all=[`${a} + ${b} = ${s}`,`${b} + ${a} = ${s}`,`${s} − ${a} = ${b}`,`${s} − ${b} = ${a}`],bad=`${a} − ${b} = ${s}`;
  return q.mc(`Hvilket stykke passer <b>ikke</b> til familien ${a}, ${b} og ${s}?`,bad,sample(all,3),{skill:'plus',hint:'Tre stykker er sande. Regn dem ud, og find det, der ikke passer.'});
});
const ordTegn=nm('ordTegn',(L)=>{
  const [n1]=navne(1),[,pl]=pick(TING),a=rnd(4,L===1?8:10),k=rnd(0,3);
  const t=[['får flere','plus'],['giver nogle væk','minus'],['finder flere','plus'],['mister nogle','minus']][k];
  return q.mc(`${n1} har ${a} ${pl}. ${n1} ${t[0]}. Skal du bruge plus eller minus?`,t[1]==='plus'?'Plus':'Minus',[t[1]==='plus'?'Minus':'Plus'],{count:2,skill:t[1],hint:'Bliver der flere eller færre?'});
});
const tegnB=nm('tegnB',(L)=>{
  const plus=Math.random()<.5,mx=10,a=rnd(plus?1:3,plus?mx-1:mx),b=rnd(1,plus?mx-a:a-1),c=plus?a+b:a-b;
  return q.mc('Vælg tegnet, der gør regnestykket rigtigt.',plus?'+':'−',[plus?'−':'+'],{eq:`${a} ? ${b} = ${c}`,noEval:true,count:2,skill:plus?'plus':'minus',hint:'Er resultatet større end det første tal, eller er det mindre?'});
});
const histBlandet10=hist('histBlandet10',['plus','minus','sammen','flere'],[6,8,10]);
const histBlandetA=hist('histBlandetA',['plus','minus','sammen','flere','mangler'],[10,14,20]);
const tegnTo=nm('tegnTo',(L)=>{
  for(let g=0;g<60;g++){
    const mx=L===1?10:L===2?14:20,a=rnd(3,mx),b=rnd(1,6),c=rnd(1,6),s1=Math.random()<.5?1:-1,s2=Math.random()<.5?1:-1,r=a+s1*b+s2*c;
    if(r<0||r>mx+3)continue;
    const combos=[[1,1],[1,-1],[-1,1],[-1,-1]],val=combos.filter(([x,y])=>a+x*b+y*c===r);
    if(val.length!==1||a+s1*b<0)continue;
    const nmn=([x,y])=>`${x>0?'+':'−'} og ${y>0?'+':'−'}`;
    return q.mc('Hvilke tegn mangler?',nmn([s1,s2]),combos.filter(([x,y])=>x!==s1||y!==s2).map(nmn),{eq:`${a} ? ${b} ? ${c} = ${r}`,noEval:true,skill:'plus',hint:'Prøv de fire muligheder, og regn fra venstre mod højre.'});
  }
  return q.mc('Hvilket tegn mangler?','+',['−'],{eq:'3 ? 2 = 5',noEval:true,count:2,skill:'plus',hint:'Bliver tallet større?'});
});
const valgStykke=nm('valgStykke',(L)=>{
  const k=L<3?rnd(0,3):rnd(0,6),[n1,n2]=navne(2),[e,pl]=pick(k===4||k===5?KURV:TING);
  const mx=L===1?10:L===2?14:20;
  const stk=(r,w)=>q.mc('Hvilket regnestykke passer til historien?',r,w.filter(x=>x!==r).slice(0,3),{skill:/−/.test(r)?'minus':/[×:]/.test(r)?'gd':'plus',hint:null});
  let x;
  if(k===0){const a=rnd(3,mx-2),b=rnd(1,mx-a);x=q.mc(`${n1} har ${a} ${pl}. ${n2} giver ${n1} ${b} ${pl} mere. Hvilket regnestykke passer?`,`${a} + ${b}`,[`${a} − ${b}`,`${a} + ${b+1}`,`${a+1} + ${b}`].filter(v=>!(v.includes('−')&&a<=b)),{skill:'plus',hint:'Der kommer flere til. Hvilket tegn bruger du, når der kommer flere?'})}
  else if(k===1){const a=rnd(4,mx),b=rnd(1,a-1);x=q.mc(`${n1} har ${a} ${pl}. ${n1} giver ${b} væk. Hvilket regnestykke passer?`,`${a} − ${b}`,[`${a} + ${b}`,`${a} − ${b+1}`,`${a-1} − ${b}`].filter(v=>!/− 0$/.test(v)),{skill:'minus',hint:'Der bliver færre. Hvilket tegn bruger du, når der bliver færre?'})}
  else if(k===2){const a=rnd(3,mx-2),b=rnd(1,mx-a);x=q.mc(`${n1} har ${a} ${pl}, og ${n2} har ${b} ${pl}. Hvor mange er der tilsammen? Hvilket regnestykke passer?`,`${a} + ${b}`,[`${a} − ${b}`,`${a} + ${b+1}`,`${a+1} + ${b+1}`].filter(v=>!(v.includes('−')&&a<=b)),{skill:'plus',hint:'Tilsammen betyder, at du lægger de to mængder sammen.'})}
  else if(k===3){const b=rnd(1,Math.floor(mx/2)),a=rnd(b+1,mx);x=q.mc(`${n1} har ${a} ${pl}, og ${n2} har ${b} ${pl}. Hvor mange flere har ${n1}? Hvilket regnestykke passer?`,`${a} − ${b}`,[`${a} + ${b}`,`${b} + ${b}`,`${a} − ${a}`],{skill:'minus',hint:'Forskellen mellem to mængder finder du ved at trække fra.'})}
  else if(k===4||k===5){const g=rnd(2,4),p=rnd(g===2?3:2,5);x=q.mc(`${n1} har ${g} poser med ${p} ${pl} i hver. Hvilket regnestykke passer?`,`${g} × ${p}`,[`${g} + ${p}`,`${p} − ${g}`,`${g*p} : ${p}`].filter(v=>!v.includes('−')||p>g),{skill:'gd',hint:'Der er lige mange i hver pose. Hvordan finder du ud af, hvor mange der er i alt?'})}
  else{const g=rnd(2,4),p=rnd(g===2?3:2,5);x=q.mc(`${g*p} ${pl} deles lige mellem ${g} børn. Hvilket regnestykke passer?`,`${g*p} : ${g}`,[`${g*p} × ${g}`,`${g*p} − ${g}`,`${g*p} + ${g}`],{skill:'gd',hint:g*p===10&&g===2?'Deles lige betyder, at hver får lige mange. Når 6 bliver delt mellem 2, skriver vi 6 : 2.':'Deles lige betyder, at hver får lige mange. Når 10 bliver delt mellem 2, skriver vi 10 : 2.'})}
  return x;
});
const famNumB=famNum('famNumB',[6,8,10]),famNumA=famNum('famNumA',[12,16,20]);
const famMCB=famMC('famMCB',[6,8,10]),famMCA=famMC('famMCA',[12,16,20]);
const famIkkeB=famIkke('famIkkeB',[6,8,10]),famIkkeA=famIkke('famIkkeA',[12,16,20]);
const histSammenA=hist('histSammenA',['sammen','flere'],[12,16,20]),histMinusA=hist('histMinusA',['minus','mangler'],[12,16,20]);

side2('m1_ma','a1','Det manglende tal','Det manglende tal og tegnet','plus',
  [[G.mangler,1,2,5],[manglerPlus,1,3,5],[manglerMinus,1,3,5],[manglerBillede,1,3,5]],
  [[manglerTegn,1,3,5],[manglerOmvendt,1,3,5],[manglerTre,1,3,5],[manglerTil20,1,3,5]]);
side2('m1_p10','a2','Plus til 10','Plus: tæl videre og næsten dobbelt','plus',
  [[G.plus10,1,2,5],[plusBillede,1,3,5],[histPlus10,1,3,5],[findSum,1,3,5]],
  [[taelVidere,1,3,5],[naerDobbelt,1,3,5],[byttePlus,1,3,5],[histPlusA,1,3,5]]);
side2('m1_m10','a3','Minus til 10','Minus: tæl op og tæl ned','minus',
  [[G.minus10,1,2,5],[minusBillede,1,3,5],[histMinus10,1,3,5],[findDiff,1,3,5]],
  [[taelOp,1,3,5],[taelNedMinus,1,3,5],[faerre,1,3,5],[histForskel,1,3,5]]);
side2('m1_v10','a4','Talvenner til 10','Tiervenner og venner til 20','plus',
  [[G.venner5,1,2,5],[G.venner,1,1,5],[venneValg,1,3,5],[tiRamme,3,3,5]],
  [[vennerTil20,1,3,5],[vennerTre,1,3,5],[pasIkke,1,3,5],[histMangler,1,3,5]]);
side2('m1_db','a5','Dobbelt og halv','Dobbelt og halvdelen','auto',
  [[G.dobbeltHalv,1,2,5],[dobbeltBillede,1,3,5],[halvBillede,1,3,5],[histDobbelt,1,3,5]],
  [[dobbeltA,1,3,5],[halvA,1,3,5],[tvilling,1,3,5],[histDobbeltA,1,3,5]]);
side2('m1_li','a6','Lighedstegnet','Lighedstegnet og balance','auto',
  [[G.lighed,1,2,5],[sandFalsk,1,3,5],[lighedMC,1,3,5],[lighedTegn,1,3,5]],
  [[balance,1,3,5],[lighedMinus,1,3,5],[sandFalskA,1,3,5],[tegnTo,1,3,5]]);
side2(null,'a7','Regnefamilier','Regnefamilier til 20','auto',
  [[famNumB,1,3,5],[famMCB,1,3,5],[famIkkeB,1,3,5],[famTekst,1,3,5]],
  [[famNumA,1,3,5],[famMCA,1,3,5],[famIkkeA,1,3,5],[famFejl,1,3,5]]);
side2(null,'a8','Plus eller minus?','Plus og minus: hvilket regnestykke?','auto',
  [[ordTegn,1,3,5],[tegnB,1,3,5],[histBlandet10,1,3,5],[valgStykke,1,2,5]],
  [[histBlandetA,1,3,5],[histSammenA,1,3,5],[histMinusA,1,3,5],[valgStykke,3,3,5]]);

/* ===================== Del 3: Plus og minus til 20 ===================== */
const E=(name,fn)=>nm(name,(L,t)=>{const [eq,ans,hint,skill,o]=fn(L,t||0);return ar(L,eq,ans,Object.assign({hint,skill:skill||'plus'},o||{}))});
const plusUnder=E('plusUnder',(L)=>{const a=rnd(11,17),b=rnd(1,19-a);return [`${a} + ${b} = ?`,a+b,'Læg kun enerne sammen. Tierne bliver stående.']});
const plusOver10=E('plusOver10',(L)=>{const a=rnd(3,9),b=rnd(11-a,9);return [`${a} + ${b} = ?`,a+b,`Fyld op til 10 først. Hvor mange mangler ${a} for at nå 10?`]});
const minusUnder=E('minusUnder',(L)=>{const a=rnd(11,19),b=rnd(1,a%10);return [`${a} − ${b} = ?`,a-b,'Træk kun fra enerne. Tierne bliver stående.','minus']});
const minusOver10=E('minusOver10',(L)=>{const a=rnd(11,18),b=rnd(a%10+1,9);return [`${a} − ${b} = ?`,a-b,'Gå først ned til 10. Træk så resten fra.','minus']});
const histPlus20=hist('histPlus20',['plus','sammen'],[14,17,20]),histMinus20=hist('histMinus20',['minus','flere'],[14,17,20]);
const plus20Stor=E('plus20Stor',(L)=>{const a=rnd(5,12),b=rnd(Math.max(5,11-a),20-a);return [`${a} + ${b} = ?`,a+b,a>9||b>9?'Læg enerne sammen først. Husk så tierne.':'Del det ene tal, så du kommer op på 10 først.']});
const minus20Stor=E('minus20Stor',(L)=>{const a=rnd(13,20),b=rnd(Math.max(3,a%10+1),9);return [`${a} − ${b} = ?`,a-b,a===20?`20 er to tiere. Træk ${b} fra den ene tier.`:'Træk ned til 10 først, og træk så resten fra.','minus']});
const histMinusA2=hist('histMinusA2',['minus','mangler','flere'],[15,18,20]);
const pmMix=E('pmMix',(L)=>{if(Math.random()<.5){const a=rnd(2,14),b=rnd(1,Math.min(9,20-a));return [`${a} + ${b} = ?`,a+b,'Plus: læg sammen. Fyld op til 10, hvis det hjælper.']}const a=rnd(8,20),b=rnd(1,Math.min(9,a-1));return [`${a} − ${b} = ?`,a-b,'Minus: træk fra. Gå ned til 10 først, hvis det hjælper.','minus']});
const pmMixA=E('pmMixA',(L)=>{const a=rnd(6,16),b=rnd(2,6),c=rnd(1,5);if(Math.random()<.5)return [`${a} + ${b} − ${c} = ?`,a+b-c,'Regn fra venstre mod højre, ét stykke ad gangen.'];return [`${a} − ${b} + ${c} = ?`,a-b+c,'Regn fra venstre mod højre, ét stykke ad gangen.','minus']});
const sandF20=sandF('sandF20',20);
const hopTi=nm('hopTi',(L)=>{
  const a=rnd(6,9),b=rnd(11-a,9),t=10-a;
  if(L===1)return q.num(`Du skal regne ${a} + ${b}. Først hopper du ${t} op til 10. Hvor mange hop er der tilbage af ${b}?`,b-t,{skill:'plus',hint:`Du har brugt ${t} af ${b}. Hvor mange er der tilbage?`});
  if(L===2)return q.num(`${a} + ${t} = 10. Hvad er ${a} + ${b}?`,a+b,{skill:'plus',eq:`${a} + ${b} = ?`,hint:'Læg det, der var tilbage af det andet tal, oven i 10.'});
  const c=rnd(12,17),d=rnd(c%10+1,9);return q.num(`${c} − ${c-10} = 10. Hvad er ${c} − ${d}?`,c-d,{skill:'minus',eq:`${c} − ${d} = ?`,hint:'Du står på 10. Hvor mange mangler du at trække fra?'});
});
const viaTi=nm('viaTi',(L)=>{
  const a=rnd(6,9),b=rnd(11-a,9),t=10-a;
  return q.num(`Hvad er ${a} + ${b}? Del ${b} i ${t} og ${b-t}.`,a+b,{skill:'plus',eq:`${a} + ${b} = ?`,hint:`Først ${a} + ${t} = 10. Læg så resten af ${b} til.`});
});
const viaTiMinus=nm('viaTiMinus',(L)=>{
  const a=rnd(12,18),b=rnd(a%10+1,9),t=a-10;
  return q.num(`Hvad er ${a} − ${b}? Del ${b} i ${t} og ${b-t}.`,a-b,{skill:'minus',eq:`${a} − ${b} = ?`,hint:`Først ${a} − ${t} = 10. Træk så resten af ${b} fra.`});
});
const plusTre=E('plusTre',(L)=>{const mx=L===1?10:L===2?14:20,a=rnd(1,Math.floor(mx/3)+1),b=rnd(1,Math.floor(mx/3)+1),c=rnd(1,Math.max(1,mx-a-b));return [`${a} + ${b} + ${c} = ?`,a+b+c,'Læg de to første sammen, og læg så det sidste til.',null,{visual:L===1?art.dots(a,b,'+'):''}]});
const plusTre20=E('plusTre20',(L)=>{
  /* Mindst hver anden gang giver to af tallene 10 sammen */
  let a=rnd(2,8),b=rnd(2,8),c=rnd(2,Math.max(2,20-a-b));if(Math.random()<.6)[a,b,c]=shuffle([a,10-a,rnd(2,9)]);
  const ti=a+b===10||a+c===10||b+c===10;
  return [`${a} + ${b} + ${c} = ?`,a+b+c,ti?'Find to tal, der giver 10 sammen, og læg dem først.':'Læg de to første sammen, og læg så det sidste til.']});
const treGrupper=nm('treGrupper',(L)=>{
  const mx=L===1?4:L===2?5:7,a=rnd(1,mx),b=rnd(1,mx),c=rnd(1,mx),[e,pl]=pick(OBJ);
  return q.num(`Hvor mange ${pl} er der i alt i de tre rækker?`,a+b+c,{visual:`<div class="rk2">${rk(a,e)}<b>+</b>${rk(b,e)}<b>+</b>${rk(c,e)}</div>`,skill:'plus',hint:'Tæl række for række, og læg tallene sammen.'});
});
const histTre=(name,mx)=>nm(name,(L)=>{
  const [n1,n2,n3]=navne(3),[,pl]=pick(TING),m=mx[Math.min(L,mx.length)-1],a=rnd(1,Math.floor(m/3)+1),b=rnd(1,Math.floor(m/3)+1),c=rnd(1,Math.max(1,m-a-b));
  return q.num(`${n1} har ${a} ${pl}, ${n2} har ${b} ${pl}, og ${n3} har ${c} ${pl}. Hvor mange ${pl} har de tilsammen?`,a+b+c,{skill:'plus',hint:'Læg dem alle tre sammen. Tag to ad gangen.'});
});
const histTreB=histTre('histTreB',[8,12,16]),histTreA=histTre('histTreA',[14,18,20]);
const histBlandet20=hist('histBlandet20',['plus','minus','sammen','flere','mangler'],[12,16,20]);
const toTrin=nm('toTrin',(L)=>{
  const [n1,n2]=navne(2),[,pl]=pick(TING),a=rnd(5,12),b=rnd(2,6),c=rnd(1,5);
  if(Math.random()<.5)return q.num(`${n1} har ${a} ${pl}. ${n1} får ${b} mere af ${n2} og giver så ${c} væk. Hvor mange har ${n1} nu?`,a+b-c,{skill:'plus',hint:'Regn i to trin: først det, der kommer til, så det, der går fra.'});
  return q.num(`${n1} har ${a+c} ${pl}. ${n1} giver ${c} til ${n2} og får ${b} nye. Hvor mange har ${n1} nu?`,a+b,{skill:'plus',hint:'Regn i to trin: først det, der går fra, så det, der kommer til.'});
});
const forskelOrd=(name,mx)=>nm(name,(L)=>{
  const m=mx[Math.min(L,mx.length)-1],b=rnd(1,Math.floor(m/2)),a=rnd(b+1,m);
  return q.num(`Hvor meget større er ${a} end ${b}?`,a-b,{eq:`${a} − ${b} = ?`,skill:'minus',hint:'Hvor langt er der fra det lille tal op til det store? Tæl hoppene.'});
});
const forskelB=forskelOrd('forskelB',[8,12,16]),forskel20=forskelOrd('forskel20',[14,17,20]);
const histFlereB=hist('histFlereB',['flere'],[8,12,16]);
side2('m1_p20','h1','Plus til 20','Plus til 20 med strategier','plus',
  [[G.plus20,1,2,5],[plusUnder,1,3,5],[plusOver10,1,3,5],[histPlus20,1,3,5]],
  [[plus20Stor,1,3,5],[taelVidere,3,3,5],[naerDobbelt,3,3,5],[histPlusA,1,3,5]]);
side2('m1_m20','h2','Minus til 20','Minus til 20 med strategier','minus',
  [[G.minus20,1,2,5],[minusUnder,1,3,5],[minusOver10,1,3,5],[histMinus20,1,3,5]],
  [[minus20Stor,1,3,5],[taelOp,3,3,5],[taelNedMinus,3,3,5],[histMinusA2,1,3,5]]);
side2('m1_pm','h3','Plus og minus til 20','Blandede regnestykker til 20','auto',
  [[pmMix,1,3,5],[sandF20,1,3,5],[manglerTil20,1,2,5],[histBlandet20,1,3,5]],
  [[pmMixA,1,3,5],[tegnTo,1,3,5],[balance,1,3,5],[lighedMinus,1,3,5]]);
side2(null,'h4','Hop over 10','Gennem 10 i to hop','auto',
  [[hopTi,1,3,5],[plusOver10,1,3,5],[minusOver10,1,3,5],[hopLinje,2,3,5]],
  [[viaTi,1,3,5],[viaTiMinus,1,3,5],[manglerTil20,1,3,5],[vennerTre,1,3,5]]);
side2('m1_p3','h5','Plus med tre tal','Tre tal og tiervenner','plus',
  [[G.plus10,3,3,5],[plusTre,1,3,5],[treGrupper,1,3,5],[histTreB,1,3,5]],
  [[plusTre20,1,3,5],[manglerTre,1,3,5],[histTreA,1,3,5],[vennerTre,1,3,5]]);
side2('m1_rh','h6','Regnehistorier','Regnehistorier med flere trin','auto',
  [[histPlus20,1,3,5],[histMinus20,1,3,5],[histBlandet20,1,3,5],[valgStykke,1,2,5]],
  [[toTrin,1,3,5],[histBlandetA,1,3,5],[histDobbeltA,1,3,5],[histForskel,1,3,5]]);
side2('m1_rv','h7','Hvilket regnestykke?','Hvilket regnestykke? Også gange og dele','auto',
  [[valgStykke,1,2,5],[ordTegn,1,3,5],[tegnB,1,3,5],[histFlereB,1,3,5]],
  [[valgStykke,3,3,5],[manglerTegn,1,3,5],[histSammenA,1,3,5],[histMinusA,1,3,5]]);
side2(null,'h8','Hvor mange flere?','Forskel og sammenligning','minus',
  [[G.flest,1,2,5],[forskelB,1,3,5],[histFlereB,1,3,5],[faerre,1,3,5]],
  [[forskel20,1,3,5],[storreMed,2,3,5],[taelOp,1,2,5],[histForskel,1,3,5]]);

/* ===================== Del 4: Tal til 100 ===================== */
const tiEnSpm=nm('tiEnSpm',(L)=>{
  const n=rnd(11,99),t=Math.floor(n/10),o=n%10,f=rnd(0,L===1?1:2);
  if(f===0)return q.num(`Klodserne viser ${n}. Hvor mange <b>tiere</b> er der?`,t,{skill:'tal',visual:art.base10(0,t,o),hint:'Hver lang stang er en tier. Tæl de lange stænger.'});
  if(f===1)return q.num(`Klodserne viser ${n}. Hvor mange <b>løse enere</b> er der?`,o,{skill:'tal',visual:art.base10(0,t,o),hint:'De løse enere er de små klodser. Tæl dem.'});
  return q.num(`${t} tiere og ${o} enere er tallet:`,n,{skill:'tal',hint:'Tiere først, så enere. Skriv de to cifre efter hinanden.'});
});
const udvidB=nm('udvidB',(L)=>{
  const n=rnd(11,99),t=Math.floor(n/10)*10,o=n%10,w=uniq([`${t} + ${o+10}`.replace(/^(\d+) \+ (\d+)$/,(m,a,b)=>+b>=10?`${a} + ${b}`:m),`${o*10} + ${t/10}`,`${t+10} + ${o}`,`${t/10} + ${o}`]).filter(x=>x!==`${t} + ${o}`);
  return q.mc(`Hvilket regnestykke viser tallet ${n}?`,`${t} + ${o}`,w.slice(0,3),{skill:'tal',hint:'Tallet er delt i tiere og enere. Tiere først.'});
});
const tavleNabo=nm('tavleNabo',(L)=>{
  const n=rnd(12,88),dirs=L===1?[['til højre for',1],['til venstre for',-1]]:L===2?[['til højre for',1],['til venstre for',-1],['lige over',-10],['lige under',10]]:[['skråt ned til højre for',11],['skråt ned til venstre for',9],['skråt op til højre for',-9],['skråt op til venstre for',-11]];
  const [w,d]=pick(dirs);let m=n;if(n%10===0||n%10===9){m=n+1+(n%10===9?-2:0)}
  const v=m+d;if(v<1||v>100)return tavleNabo(L);
  return q.num(`Hvilket tal står ${w} ${m} i hundredetavlen?`,v,{skill:'tal',visual:tavle(Math.floor((m-1)/10)-1<0?0:Math.floor((m-1)/10)-1,3,0,m),hint:'Se på tavlen. Et felt ned er 10 mere, og et felt til højre er 1 mere.'});
});
const tiMere100=nm('tiMere100',(L)=>{const up=Math.random()<.5,k=L===3?pick([20,30]):10,n=up?rnd(1,L===1?70:99-k):rnd(k+1,L===1?60:99);return q.num(`Hvad er ${k} ${up?'mere':'mindre'} end ${n}?`,up?n+k:n-k,{eq:`${n} ${up?'+':'−'} ${k} = ?`,skill:up?'plus':'minus',hint:'Kun tierne ændrer sig. Enerne bliver stående.'})});
const enMere100=nm('enMere100',(L)=>{const up=Math.random()<.5,n=rnd(L===1?11:19,L===3?98:89)+(L>1&&Math.random()<.5?0:0),m=n%10===0&&!up?n+1:n;return q.num(`Hvad er <b>én ${up?'mere':'mindre'}</b> end ${m}?`,up?m+1:m-1,{eq:`${m} ${up?'+':'−'} 1 = ?`,skill:up?'plus':'minus',hint:up?'Tæl ét frem. Pas på, når enerne er 9.':'Tæl ét tilbage. Pas på, når enerne er 0.'})});
const storre100=nm('storre100',(L)=>{
  const a=rnd(10,99);let b=L===1?rnd(10,99):a-a%10+rnd(0,9);if(b===a)b=a>10?a-1:a+1;const big=Math.random()<.5,ok=big?a>b:a<b;
  return jn(`Er ${a} ${big?'større':'mindre'} end ${b}?`,ok,{skill:'tal',hint:'Se først på tierne. Er de ens, så se på enerne.'});
});
const ordnTal100=nm('ordnTal100',(L)=>{
  const n=L===1?3:4,s=new Set();while(s.size<n)s.add(rnd(10,99));const a=[...s],up=Math.random()<.5,srt=a.slice().sort((x,y)=>up?x-y:y-x);
  const wr=[];let g=0;while(wr.length<3&&g++<40){const w=shuffle(a);if(w.join()!==srt.join()&&!wr.some(x=>x.join()===w.join()))wr.push(w)}
  return q.mc(`Hvilken række går fra ${up?'<b>mindst til størst</b>':'<b>størst til mindst</b>'}?`,srt.join(', '),wr.map(x=>x.join(', ')),{skill:'tal',hint:'Sammenlign tierne først, så enerne.'});
});
const tegnRegn=nm('tegnRegn',(L)=>{
  /* Summen er højst 50, og tallet til højre ligger tæt på summen */
  const b=L<3?rnd(1,L===1?5:9):pick([10,20,rnd(1,9)]),a=rnd(10,L===1?25:50-b),s=a+b,c=Math.random()<.25?s:s+pick([-10,-5,-3,-2,-1,1,2,3,5,10]),sym=s>c?'>':s<c?'<':'=';
  return q.mc(`Regn først, og vælg så tegnet: ${a} + ${b} ___ ${c}`,sym,['<','>','='].filter(x=>x!==sym),{count:3,skill:'tal',hint:'Regn venstre side ud. Sammenlign så de to tal.'});
});
const taettest=nm('taettest',(L)=>{
  const g=pick([10,20,50]),t=rnd(1,Math.floor(100/g)-1)*g,n=t+pick([-1,1,-2,2,-3,3])*(g===10?1:2),opts=[t,t+g,t-g,t+2*g].filter(v=>v>=0&&v<=100);
  return q.mc(`Hvilket tal ligger tættest på ${n}?`,t,opts.filter(v=>v!==t).slice(0,3),{skill:'tal',hint:'Find ud af, hvilket tal der er færrest skridt fra.'});
});
const tiPlus=E('tiPlus',(L)=>{const a=rnd(1,L===1?5:9)*10,b=rnd(1,Math.min(5,10-a/10))*10;return [`${a} + ${b} = ?`,a+b,'Tæl tiere: hvor mange tiere er der i alt?']});
const tiMinus=E('tiMinus',(L)=>{const a=rnd(2,L===1?6:10)*10,b=rnd(1,a/10-1)*10;return [`${a} − ${b} = ?`,a-b,'Tæl tiere: hvor mange tiere er der tilbage?','minus']});
const tiPlusEn=E('tiPlusEn',(L)=>{const a=rnd(1,9)*10,b=rnd(1,9);return Math.random()<.5?[`${a} + ${b} = ?`,a+b,'Tierne bliver stående. Sæt enerne på enernes plads.']:[`${a+b} − ${b} = ?`,a,'Træk enerne fra. Så er der kun tiere tilbage.','minus']});
const tiMangler=E('tiMangler',(L)=>{const a=rnd(1,7)*10,b=rnd(1,9-a/10+1)*10,s=a+b;return Math.random()<.5?[`${a} + ? = ${s}`,b,'Hvor mange tiere mangler der?']:[`${s} − ? = ${a}`,b,'Hvor mange tiere skal tages væk?','minus']});
const histTiere=nm('histTiere',(L)=>{
  const [n1,n2]=navne(2),a=rnd(1,6)*10,b=rnd(1,Math.min(4,9-a/10))*10,f=rnd(0,1);
  return f?q.num(`${n1} har ${a+b} kr. ${n1} bruger ${b} kr. Hvor mange kr. er der tilbage?`,a,{skill:'minus',suffix:'kr.',hint:`Tænk i tiere: ${TF.ental((a+b)/10+' tiere')} minus ${TF.ental(b/10+' tiere')}.`}):q.num(`${n1} har ${a} kr., og ${n2} har ${b} kr. Hvor mange kr. har de tilsammen?`,a+b,{skill:'plus',suffix:'kr.',hint:'Læg tierne sammen.'});
});
const tierPlusEn=E('tierPlusEn',(L)=>{
  /* Trin 1: hele tiere. Trin 2 og 3: også enere, uden at enerne går over 10. Summen er højst 50 */
  const b=L===1?pick([10,20]):L===2?rnd(11,14):rnd(11,24),o=rnd(1,9-b%10),t=rnd(1,Math.max(1,4-Math.floor(b/10))),a=t*10+o,x=a+b;
  return Math.random()<.5?[`${a} + ${b} = ?`,x,L===1?'Læg tierne sammen. Enerne bliver stående.':'Læg tiere til tiere. Læg så enere til enere.']:[`${x} − ${b} = ?`,a,L===1?'Træk tierne fra. Enerne bliver stående.':'Træk tierne fra, og træk så enerne fra.','minus']});
const talOrdSkift=nm('talOrdSkift',(L)=>{
  const n=rnd(21,89),up=Math.random()<.5;
  return q.num(`Hvad er 10 ${up?'mere':'mindre'} end ${talord(n)}? Skriv med cifre.`,up?n+10:n-10,{skill:'tal',hint:'Skriv først tallet med cifre. Ændr så tierne.'});
});
const tierHundrede=nm('tierHundrede',(L)=>{
  const t=rnd(2,10);
  return q.mc(`Hvor mange tiere skal der til for at nå ${t*10}?`,t,uniq([t+1,t-1,10,t*10]).filter(x=>x!==t&&x>0).slice(0,3),{skill:'tal',hint:'Tæl i tiere: 10, 20, 30 … Hvor mange gange tæller du?'});
});
const talPaaTiere=nm('talPaaTiere',(L)=>{
  const n=rnd(1,L===1?5:9)*10+rnd(L===1?1:0,9);
  return q.mc(`Mellem hvilke to hele tiere ligger ${n}?`,`${Math.floor(n/10)*10} og ${Math.floor(n/10)*10+10}`,[`${Math.floor(n/10)*10+10} og ${Math.floor(n/10)*10+20}`,`${Math.floor(n/10)*10-10} og ${Math.floor(n/10)*10}`,`${Math.floor(n/10)*10+10} og ${Math.floor(n/10)*10+30}`],{skill:'tal',hint:'Se på tierne i tallet. Den næste tier er 10 mere.'});
});

side2('m1_te','f1','Tiere og enere','Tiere, enere og hundrede','tal',
  [[G.tiereEnere,1,2,5],[tiEnSpm,1,3,5],[udvidB,1,3,5],[tiRamme,2,2,5]],
  [[klods120,1,3,5],[tiere120,1,3,5],[talPaaTiere,1,3,5],[tierHundrede,1,3,5]]);
side2('m1_ti','f2','Tæl i tiere','Tæl i tiere og spring','auto',
  [[G.tiere100,1,2,5],[tiCent,1,3,5],[SPRING10,1,2,5],[tierHundrede,1,3,5]],
  [[SPRING10E,1,2,5],[SPRING10,3,3,5],[tiHaender,2,3,5],[tiMere,1,3,5]]);
side2(null,'f3','Hundredetavlen','Hundredetavlen: mønstre','tal',
  [[hundredTavle,1,3,5],[tavleNabo,1,2,5],[tiVej,1,2,5],[enMere100,1,3,5]],
  [[hundredTavle120,1,3,5],[tavleNabo,3,3,5],[efter120,1,3,5],[taettest,1,3,5]]);
side2(null,'f4','10 mere og 10 mindre','Én mere, ti mere, 20 mere','auto',
  [[G.tiere100,2,2,5],[tiMere100,1,2,5],[enMere100,1,2,5],[tiVej,1,3,5]],
  [[tiMere100,3,3,5],[enMere,1,3,5],[tierPlusEn,1,3,5],[talOrdSkift,1,3,5]]);
side2(null,'f5','Tal i ord til 100','Tal i ord og regning','tal',
  [[G.talOrd,2,2,5],[talOrd99,1,2,5],[tallOrdMC,3,3,5],[antalOrd,2,2,5]],
  [[ord120,2,3,5],[ordRegn,2,3,5],[talOrdSkift,1,3,5],[ordStoerst,3,3,5]]);
side2(null,'f6','Sammenlign tal til 100','Sammenlign og find det nærmeste','tal',
  [[G.sammenlign,3,3,5],[storre100,1,3,5],[stoerstTiere,1,2,5],[ordnTal100,1,3,5]],
  [[tegnSml,1,3,5],[tegnRegn,1,3,5],[taettest,1,3,5],[ordnTal120,1,3,5]]);
side2(null,'f7','Hele tiere: plus og minus','Plus og minus med tiere','auto',
  [[tiPlus,1,3,5],[tiMinus,1,3,5],[tiPlusEn,1,3,5],[tiMangler,1,3,5]],
  [[tierPlusEn,1,3,5],[histTiere,1,3,5],[tiMangler,3,3,5],[G.to1p,1,1,5]]);
side2(null,'f8','Tal til 100: blandet','Tal til 120: blandet','tal',
  [[G.tiereEnere,2,2,5],[hundredTavle,2,3,5],[tiMere100,2,2,5],[ordnTal100,2,3,5]],
  [[ordnTal120,3,3,5],[hundredTavle120,2,3,5],[klods120,3,3,5],[SPRING5,2,3,5]]);

/* ===================== Del 5: Figurer og mønstre ===================== */
const F2=['cirkel','trekant','kvadrat','rektangel','femkant','sekskant'],FS={cirkel:0,trekant:3,kvadrat:4,rektangel:4,femkant:5,sekskant:6,ottekant:8};
const formNavn=nm('formNavn',(L)=>{
  /* Et kvadrat er også et rektangel, så rektangel er aldrig et forkert svar til et kvadrat */
  const set=L===1?F2.slice(1,6):F2.concat(['ottekant']),n=pick(set),w=sample(set.filter(x=>x!==n&&!(n==='kvadrat'&&x==='rektangel')),3);
  if(L===3&&Math.random()<.6){const m=pick(['trekant','femkant','sekskant','ottekant']),k=FS[m];
    return q.mc(`En figur har ${k} sider og ${k} hjørner. Hvad hedder den?`,m,sample(['trekant','firkant','femkant','sekskant','ottekant','cirkel'].filter(x=>x!==m),3),{skill:'form',hint:'Tegn figuren. Navnet fortæller, hvor mange kanter den har.'})}
  return q.mc('Hvad hedder figuren?',n,w,{visual:art.shape(n),skill:'form',hint:'Tæl siderne og hjørnerne.'});
});
const hjoerner=nm('hjoerner',(L)=>{
  const set=L===1?['trekant','kvadrat','rektangel']:L===2?['femkant','sekskant','trekant','kvadrat']:['cirkel','ottekant','sekskant','femkant','rektangel'],n=pick(set),h=rnd(0,1),c=n==='cirkel';
  return q.num(`Hvor mange ${h?'hjørner':c?'<b>lige</b> sider':'sider'} har ${c?'en cirkel':(/kvadrat|rektangel/.test(n)?'et ':'en ')+n}?`,FS[n],{visual:art.shape(n),skill:'form',hint:c?(h?'Kan du finde et hjørne på en cirkel? Kør fingeren rundt.':'Kør fingeren rundt langs kanten. Er der noget sted, hvor den er helt lige?'):h?'Et hjørne er der, hvor to sider mødes. Tæl dem rundt.':'Hold en finger der, hvor du starter. Tæl så siderne rundt.'});
});
const formHverdag=mcb('formHverdag',[
  [1,'Hvilken form har en hel pizza, når du ser den oppefra?','Cirkel',['Trekant','Kvadrat','Femkant'],'Den har ingen hjørner og er rund hele vejen rundt.'],
  [1,'Hvilken form har en mønt 🪙, set forfra?','Cirkel',['Kvadrat','Trekant','Rektangel'],'Kig på kanten. Er der hjørner?'],
  [1,'Hvilken form har et skakbræt?','Kvadrat',['Cirkel','Trekant','Femkant'],'Alle sider er lige lange, og der er fire hjørner.'],
  [1,'Hvilken form har en dør? 🚪','Rektangel',['Cirkel','Trekant','Sekskant'],'To sider er lange, og to sider er korte.'],
  [1,'Hvilken form har et advarselsskilt? ⚠️','Trekant',['Cirkel','Kvadrat','Rektangel'],'Tæl hjørnerne på skiltet.'],
  [2,'Hvilken form har et stopskilt? 🛑','Ottekant',['Sekskant','Femkant','Kvadrat'],'Tæl siderne rundt.'],
  [2,'Hvilken form har hullerne i en bikube? 🐝','Sekskant',['Femkant','Ottekant','Trekant'],'Hullerne passer tæt sammen. De har flere sider end en femkant og færre end en ottekant.'],
  [2,'Et stykke ost 🧀 er skåret som en kile. Hvilken form har det, set ovenfra?','Trekant',['Cirkel','Kvadrat','Femkant'],'Det er spidst i den ene ende. Tæl hjørnerne.'],
]);
/* Tegninger til klip og saml: figuren er blå, og klippet er stiplet */
const kl='fill="#8fd0f2" stroke="#22402a" stroke-width="4"',st='stroke="#d6402b" stroke-width="4" stroke-dasharray="7 5"';
const KLIP={trekanter:svg(180,130,`<polygon points="14,14 14,114 114,114" ${kl}/><polygon points="66,14 166,14 166,114" ${kl}/>`,'klip'),
  diagonal:svg(130,130,`<rect x="12" y="12" width="106" height="106" ${kl}/><line x1="12" y1="118" x2="118" y2="12" ${st}/>`,'klip'),
  midt:svg(180,120,`<rect x="12" y="12" width="156" height="96" ${kl}/><line x1="12" y1="60" x2="168" y2="60" ${st}/>`,'klip'),
  sekskant:svg(150,150,(()=>{const p=fi(6).map(i=>[75+66*Math.cos(i*Math.PI/3),75+66*Math.sin(i*Math.PI/3)].map(v=>+v.toFixed(1)));return `<polygon points="${p.map(x=>x.join(',')).join(' ')}" ${kl}/>`+p.map(x=>`<line x1="75" y1="75" x2="${x[0]}" y2="${x[1]}" ${st}/>`).join('')})(),'klip'),
  toKvadrater:svg(180,90,`<rect x="8" y="12" width="66" height="66" ${kl}/><rect x="104" y="12" width="66" height="66" ${kl}/>`,'klip'),
  fireKvadrater:svg(150,150,[[8,8],[84,8],[8,84],[84,84]].map(([x,y])=>`<rect x="${x}" y="${y}" width="56" height="56" ${kl}/>`).join(''),'klip')};
const formSammen=mcb('formSammen',[
  [1,'To ens trekanter skubbes sammen, så de lange sider rører hinanden. Hvilken figur bliver det?','Kvadrat',['Cirkel','Sekskant','Ottekant'],'Læg de lange sider mod hinanden i tankerne. Hvor mange hjørner er der så?',{visual:KLIP.trekanter}],
  [1,'Du klipper langs den stiplede linje. Hvilke figurer får du?','To trekanter',['To cirkler','To kvadrater','To femkanter'],'Se på den ene halvdel. Hvor mange hjørner har den?',{visual:KLIP.diagonal}],
  [2,'Du klipper figuren over langs den stiplede linje. Hvilke figurer får du?','To rektangler',['To trekanter','To cirkler','To sekskanter'],'Se på den ene halvdel. Hvor mange hjørner har den?',{visual:KLIP.midt}],
  [2,'Hvor mange trekanter deler de stiplede linjer figuren i?','Seks',['Fire','Fem','Otte'],'Sæt en finger på én trekant, og tæl rundt.',{visual:KLIP.sekskant}],
  [3,'To lige store kvadrater skubbes helt sammen, side om side. Hvilken figur bliver det?','Rektangel',['Kvadrat','Trekant','Sekskant'],'Tegn dem helt op ad hinanden. Er alle siderne lige lange?',{visual:KLIP.toKvadrater}],
  [3,'De fire lige store figurer skubbes helt sammen til én stor figur. Hvilken figur bliver det?','Kvadrat',['Cirkel','Trekant','Ottekant'],'Tegn dem helt op ad hinanden. Er siderne lige lange?',{visual:KLIP.fireKvadrater}],
]);
const taelEgenskab=nm('taelEgenskab',(L)=>{
  const k=rnd(0,2),names=sample(['trekant','kvadrat','cirkel','rektangel','femkant','sekskant'],5);
  const want=k===0?4:k===1?3:0,w=k===0?'fire hjørner':k===1?'tre hjørner':'ingen hjørner';
  const c=names.filter(n=>FS[n]===want).length;
  return q.num(`Her er figurerne ${names.join(', ')}. Hvor mange af dem har ${w}?`,c,{skill:'form',hint:'Gå figurerne igennem én ad gangen, og tæl hjørnerne.'});
});
const rumHverdag=mcb('rumHverdag',[
  [1,'Hvilken form har en fodbold? ⚽','Kugle',['Terning','Cylinder','Kegle'],'Den er rund fra alle sider.'],
  [1,'Hvilken form har en konservesdåse? 🥫','Cylinder',['Kugle','Kegle','Terning'],'Den har to runde flader og en krum side.'],
  [1,'Hvilken form har den her? 🎲','Terning',['Kugle','Cylinder','Kegle'],'Alle fladerne er kvadrater.'],
  [1,'Hvilken form har en isvaffel? 🍦','Kegle',['Kugle','Cylinder','Terning'],'Den er spids i den ene ende og rund i den anden.'],
  [2,'Hvilken form har en skoæske? 📦','Kasse',['Kugle','Cylinder','Kegle'],'Den har rektangler som flader.'],
  [2,'Hvilken form har en lille, spids festhat? 🥳','Kegle',['Terning','Cylinder','Kasse'],'Den har en spids foroven og en rund åbning forneden.'],
  [2,'Hvilken form har en toiletrulle? 🧻','Cylinder',['Kegle','Kasse','Kugle'],'Den har to runde ender og en krum side.'],
  [3,'Hvilken figur har en firkantet bund og fire trekantede sider?','Pyramide',['Kegle','Kasse','Terning'],'Siderne mødes i en spids foroven. I Egypten står der nogle meget store.'],
]);
const rumEgenskab=mcb('rumEgenskab',[
  [1,'Hvilken figur kan <b>trille</b>?','Kugle',['Terning','Kasse','Pyramide'],'Den skal være rund hele vejen.'],
  [1,'Hvilken figur kan <b>ikke</b> trille?','Terning',['Kugle','Cylinder','Kegle'],'Alle dens sider er flade.'],
  [1,'Hvilken figur kan du stable højt?','Terning',['Kugle','Kegle','Pyramide'],'Den skal have flade sider foroven og forneden.'],
  [2,'Hvor mange flade, runde ender har en cylinder?','To',['Én','Tre','Ingen'],'Kig på en dåse. Hvad er øverst og nederst?'],
  [2,'Hvilken figur har en spids?','Kegle',['Cylinder','Terning','Kugle'],'Tænk på en isvaffel.'],
  [2,'Hvilken figur ligner både en dåse og et rør?','Cylinder',['Kugle','Kegle','Kasse'],'Den er rund og lige.'],
  [3,'Hvor mange kvadratiske flader har en terning?','Seks',['Fire','Otte','Tolv'],'Tæl fladerne foroven, forneden og rundt om.'],
  [3,'Hvilken figur har trekantede sider og en firkantet bund?','Pyramide',['Terning','Cylinder','Kugle'],'Den har en bund og sider, der mødes i en spids.'],
]);
const rumKend=mcb('rumKend',[
  [1,'Hvilken figur har seks ens kvadrater som flader?','Terning',['Kasse','Pyramide','Kegle'],'Alle kanter er lige lange.'],
  [1,'Hvilken figur har kun én flad flade og en spids?','Kegle',['Cylinder','Terning','Kugle'],'Tænk på en isvaffel.'],
  [2,'Hvilken figur har ingen hjørner og ingen kanter?','Kugle',['Terning','Kasse','Pyramide'],'Den er rund på alle sider.'],
  [2,'Hvilken figur har to runde flader og en krum side?','Cylinder',['Kegle','Kugle','Kasse'],'Tænk på en dåse.'],
  [3,'Hvilken figur har 8 hjørner og 6 flader?','Kasse',['Pyramide','Cylinder','Kegle'],'Tæl hjørnerne på en skoæske.'],
  [3,'Hvilken figur har 5 hjørner?','Pyramide',['Terning','Kegle','Cylinder'],'Den har fire hjørner i bunden og ét i spidsen.'],
]);
const rumSammen=mcb('rumSammen',[
  [1,'Du stabler tre terninger oven på hinanden. Hvilken figur ligner det?','Et tårn',['En kugle','En kegle','En cylinder'],'Tegn det. Bliver det højt eller bredt?'],
  [2,'Du lægger 2 klodser ved siden af hinanden og 2 klodser oven på dem. Hvor mange lag er der?','To lag',['Fire lag','Tre lag','Ét lag'],'Hvor mange klodser står oven på hinanden?'],
  [2,'Du skærer en terning over på midten, så de to dele er lige store. Hvilke figurer får du?','To kasser',['To kugler','To pyramider','To kegler'],'Tænk på en pakke smør, du skærer midt over.'],
  [3,'Du sætter en kegle oven på en cylinder. Hvad ligner det?','En raket',['En bold','En terning','En pyramide'],'Den er lang og rund, og den er spids foroven. Hvad kan flyve og ser sådan ud?'],
]);
const spejlBogstav=mcb('spejlBogstav',[
  [1,'Hvilket bogstav ser ens ud i et spejl, hvis spejlet står lodret midt på?','A',['F','G','R'],'Fold bogstavet på midten. Passer de to halvdele?'],
  [1,'Hvilket bogstav ser ens ud i et spejl, hvis spejlet står lodret midt på?','M',['K','P','R'],'Fold bogstavet på midten. Passer de to halvdele?'],
  [1,'Hvilket bogstav ser <b>ikke</b> ens ud i et lodret spejl?','F',['A','M','T'],'Fold bogstavet på midten. Passer de to halvdele?'],
  [2,'Hvilket bogstav er symmetrisk?','H',['L','N','Z'],'Fold bogstavet på midten.'],
  [2,'Hvilket bogstav er symmetrisk?','O',['S','G','J'],'Fold bogstavet, og se, om halvdelene passer.'],
  [3,'Hvilket bogstav har <b>to</b> symmetriakser?','H',['A','T','V'],'Fold bogstavet både på langs og på tværs.'],
  [3,'Hvilket bogstav har <b>to</b> symmetriakser?','O',['A','T','V'],'Prøv at folde det på langs og på tværs.'],
]);
/* Huse set forfra: kun det første har to ens halvdele */
const hus=(d,vin,sk)=>svg(120,120,`${sk?'<rect x="82" y="14" width="14" height="34" fill="#b0704a" stroke="#22402a" stroke-width="3"/>':''}<polygon points="60,10 108,54 12,54" fill="#e07a5f" stroke="#22402a" stroke-width="3"/><rect x="20" y="54" width="80" height="58" fill="#ffe28a" stroke="#22402a" stroke-width="3"/><rect x="${d}" y="78" width="20" height="34" fill="#7a5230" stroke="#22402a" stroke-width="3"/>${vin.map(x=>`<rect x="${x}" y="62" width="14" height="14" fill="#8fd0f2" stroke="#22402a" stroke-width="3"/>`).join('')}`,'hus');
const spejlDyr=mcb('spejlDyr',[
  [1,'Hvilket billede har <b>to ens halvdele</b>, når du folder det på midten?','Sommerfugl 🦋',['Snegl 🐌','Haj 🦈','Slange 🐍'],'Er den venstre side lige som den højre?'],
  [1,'Hvilket billede har <b>to ens halvdele</b>, når du folder det på midten?','Hjerte ❤️',['Sko 👟','Hammer 🔨','Nøgle 🔑'],'Fold det i tankerne. Passer halvdelene oven på hinanden?'],
  [2,'Hvilket billede har <b>ikke</b> to ens halvdele?','Hånd ✋',['Smiley 😀','Stjerne ⭐','Træ 🎄'],'Fold det på midten i tankerne. Passer halvdelene?'],
  [2,'Hvilket hus har <b>to ens halvdele</b>?',hus(50,[26,80],false),[hus(50,[26,80],true),hus(26,[52,80],false),hus(50,[26],false)],'Se på skorsten, dør og vinduer. Er der det samme på begge sider?',{art:true}],
  [3,'Du folder et papirhjerte, så de to halvdele passer. Hvad kalder vi linjen, du folder om?','Symmetrilinje',['Bølgelinje','Tallinje','Stiplet linje'],'Når to halvdele er ens som i et spejl, har figuren symmetri.'],
]);
/* Kun 0 og 8 har to ens halvdele. 1 er ikke med, for appens ettal har et flag til venstre */
const symTal=mcb('symTal',[
  [1,'Hvilket tal har <b>to ens halvdele</b>, når du folder det på langs?','8',['2','3','7'],'Er venstre og højre halvdel ens?'],
  [1,'Hvilket tal har <b>to ens halvdele</b>, når du folder det på langs?','0',['2','4','7'],'Er venstre og højre halvdel ens?'],
  [1,'Hvilket tal har <b>to ens halvdele</b>, når du folder det på langs?','8',['4','5','6'],'Er venstre og højre halvdel ens?'],
  [2,'Hvilket tal ser <b>ens</b> ud i et spejl, der står ved siden af?','0',['3','6','9'],'Er venstre og højre halvdel ens?'],
  [2,'Hvilket tal har <b>ikke</b> to ens halvdele, når du folder det på langs?','2',['0','8'],'Fold hvert tal i tankerne. Passer halvdelene oven på hinanden?',{count:3}],
  [2,'Hvilket tal har <b>ikke</b> to ens halvdele, når du folder det på langs?','7',['0','8'],'Fold hvert tal i tankerne. Passer halvdelene oven på hinanden?',{count:3}],
  [3,'Du folder et tal på langs, så venstre side lægger sig på højre side. Hvilket tal passer?','8',['5','6','9'],'Er venstre og højre halvdel ens?'],
  [3,'Hvilket tal ser ens ud i et spejl, der står ved siden af?','88',['22','55','77'],'Begge cifre skal have to ens halvdele.'],
]);
const symAkser=mcb('symAkser',[
  [1,'Hvor mange symmetrilinjer har en cirkel?','Uendeligt mange',['Én','To','Fire'],'Du kan folde en cirkel på mange måder.',{visual:art.shape('cirkel')}],
  [1,'Hvor mange symmetrilinjer har et hjerte?','Én',['To','Tre','Fire'],'På hvor mange måder kan du folde hjertet, så halvdelene passer?',{visual:art.shape('hjerte')}],
  [2,'Hvor mange symmetrilinjer har et kvadrat?','Fire',['Én','To','Seks'],'Fold både på langs, på tværs og på skrå.',{visual:art.shape('kvadrat')}],
  [2,'Hvor mange symmetrilinjer har det her rektangel?','To',['Én','Fire','Seks'],'Fold på langs og på tværs. Passer det, når du folder på skrå?',{visual:art.shape('rektangel')}],
  [3,'Hvor mange symmetrilinjer har en trekant med tre lige lange sider?','Tre',['Én','To','Seks'],'Fold fra hvert hjørne til midten af den modsatte side.',{visual:art.shape('trekant')}],
]);
/* Et spejl til højre for en pil: pilen drejes d grader (0 = mod højre) */
const spejlPil=d=>svg(250,110,`<g transform="rotate(${d} 60 55)"><path d="M20 55h58" stroke="#3f6fe0" stroke-width="10" stroke-linecap="round"/><polygon points="102,55 74,35 74,75" fill="#3f6fe0"/></g><rect x="122" y="6" width="8" height="98" rx="3" fill="#9ab" stroke="#22402a" stroke-width="2"/><text x="190" y="70" text-anchor="middle" font-size="44" font-weight="800" fill="#d6402b">?</text>`,'spejlpil');
const spejlTegn=mcb('spejlTegn',[
  [1,'Pilen står ved siden af et spejl. Hvilken vej peger pilen <b>i spejlet</b>?','Mod venstre',['Mod højre','Op','Ned'],'Hold en blyant hen mod et spejl. Hvilken vej peger blyanten i spejlet?',{visual:spejlPil(0)}],
  [1,'Pilen peger væk fra spejlet. Hvilken vej peger pilen <b>i spejlet</b>?','Mod højre',['Mod venstre','Op','Ned'],'Spejlet bytter om på højre og venstre, når det står ved siden af.',{visual:spejlPil(180)}],
  [2,'Pilen står ved siden af et spejl. Hvilken vej peger pilen <b>i spejlet</b>?','Op',['Ned','Mod højre','Mod venstre'],'Spejlet står ved siden af. Det bytter kun om på højre og venstre.',{visual:spejlPil(-90)}],
  [2,'En nøgle ligger ved siden af et spejl. Tænderne peger mod højre, hen mod spejlet. Hvilken vej peger de i spejlet?','Mod venstre',['Mod højre','Op','Ned'],'Går du hen mod et spejl, så kommer dit spejlbillede hen mod dig.'],
  [3,'Bogstavet b står ved siden af et spejl. Hvilket bogstav ligner det i spejlet?','d',['p','q','n'],'Maven vender til den anden side. Stregen peger stadig opad.'],
  [3,'Bogstavet p står ved siden af et spejl. Hvilket bogstav ligner det i spejlet?','q',['b','d','g'],'Maven vender til den anden side. Stregen peger stadig nedad.'],
]);
const URET={visual:art.clock(12,0)};
const venstreHoejre=mcb('venstreHoejre',[
  [1,'Se på uret. Hvor står 3-tallet?','Til højre',['Til venstre','Øverst','Nederst'],'Hold hænderne op foran uret. Hvilken hånd er tættest på 3-tallet?',URET],
  [1,'Se på uret. Hvor står 9-tallet?','Til venstre',['Til højre','Øverst','Nederst'],'Hold hænderne op foran uret. Hvilken hånd er tættest på 9-tallet?',URET],
  [1,'Se på uret. Hvor står 6-tallet?','Nederst',['Øverst','Til højre','Til venstre'],'Find 6-tallet, og peg på det.',URET],
  [1,'Du kigger på tavlen. Så vender du dig helt om. Hvor er tavlen nu?','Bag dig',['Foran dig','Til højre','Til venstre'],'Prøv det selv: Kig på noget, og vend dig helt om.'],
  [2,'Du kigger på tavlen. Så drejer du en kvart omgang til højre. Hvad kigger du på nu?','Væggen til højre',['Tavlen','Væggen bagved','Væggen til venstre'],'Rejs dig op, og prøv det selv.'],
  [2,'Du kigger på tavlen. Så drejer du en kvart omgang til venstre. Hvad kigger du på nu?','Væggen til venstre',['Tavlen','Væggen bagved','Væggen til højre'],'Rejs dig op, og prøv det selv.'],
  [2,'Hvad er det modsatte af venstre?','Højre',['Over','Under','Foran'],'Tænk på dine to hænder.'],
  [2,'Hvad er det modsatte af over?','Under',['Højre','Venstre','Foran'],'Tænk på et bord. Hvor kan katten ligge?'],
]);
const kvartomgang=nm('kvartomgang',(L)=>AV.omgang(L));
const ruteGitter=nm('ruteGitter',(L)=>G.placering(Math.min(3,L+1)));
const figFolger=nm('figFolger',(L)=>{
  const st=pick(L===1?[2]:L===2?[2,3]:[3,4,5]),a=rnd(2,4),n=pick([4,5,6]),f=(k)=>a+(k-1)*st,[nv]=navne(1);
  const o=pick([['pinde til en række af huse','tændstikker'],['perler til en række af kæder','perler'],['klodser til et tårn','klodser']]);
  return q.num(`Figur 1 har ${f(1)} ${o[1]}, figur 2 har ${f(2)}, og figur 3 har ${f(3)}. Hvor mange ${o[1]} har figur ${n}?`,f(n),{skill:'tal',hint:'Hvor mange kommer der til, hver gang du går én figur frem?'});
});
const figFolgerHul=nm('figFolgerHul',(L)=>{
  const st=pick(L===1?[1,2]:L===2?[2,3]:[3,4,5]),a=rnd(2,4),n=rnd(5,7);
  return q.num(`Figur 1 har ${a} prikker. Hver ny figur får ${st===1?'1 prik':st+' prikker'} mere. Hvor mange prikker har figur ${n}?`,a+(n-1)*st,{skill:'tal',hint:'Tæl op: figur 2, figur 3 … læg det samme til hver gang.'});
});
const moenstreRegel=mcb('moenstreRegel',[
  [1,'Se på mønstret: 🔴🔵🔴🔵. Hvad er reglen?','Skiftevis rød og blå',['Altid rød','Tre røde og en blå','Kun blå'],'Se, hvad der gentager sig.'],
  [2,'Se på mønstret: 🔴🔴🔵🔴🔴🔵. Hvilken farve kommer efter to røde?','Blå',['Rød','Gul','Grøn'],'Find det stykke, der gentager sig.'],
  [2,'Se på mønstret: ⭐🌙🌙⭐🌙🌙. Hvor mange måner er der mellem to stjerner?','To',['Én','Tre','Fire'],'Se på stykket, der gentager sig.'],
  [3,'Se på mønstret: 🔺🔵🔵🟡🔺🔵🔵🟡. Hvor mange figurer er der i ét stykke, der gentager sig?','Fire',['Tre','To','Fem'],'Find, hvor mønstret begynder forfra.'],
  [3,'Mønstret er 1, 3, 5, 7. Hvad er reglen?','Læg 2 til',['Læg 1 til','Læg 3 til','Træk 2 fra'],'Hvor meget skifter tallene fra det ene til det næste?'],
]);
const taelFelterB=nm('taelFelterB',(L)=>G.arealFig(1));
const arealStr=nm('arealStr',(L)=>G.arealFig(Math.min(3,L+1)));
const felterRekt=nm('felterRekt',(L)=>{
  const w=rnd(2,L===1?4:6),h=rnd(2,L===1?3:5);
  return q.num(`Rektanglet er ${w} felter bredt og ${h} felter højt. Hvor mange felter dækker det?`,w*h,{visual:art.grid(w,h),skill:'form',hint:'Tæl felterne i den første række. Læg lige så mange til for hver række mere.'});
});
/* Areal, som et barn på 7 år kan tælle: felterne vises altid, og siderne er højst 5 */
const arealTael=nm('arealTael',(L)=>{
  const w=rnd(2,L<3?4:5),h=rnd(2,L<3?3:4),hint='Tæl felterne i én række. Læg lige så mange til for hver række mere.';
  if(L<3)return q.num('Hvor mange felter dækker figuren?',w*h,{visual:art.grid(w,h),suffix:'felter',skill:'form',hint});
  return q.num('Arealet er det, figuren dækker. Hvor mange felter er det?',w*h,{visual:art.grid(w,h),suffix:'felter',skill:'form',hint});
});
const raekkeFelter=nm('raekkeFelter',(L)=>{
  const w=rnd(2,5),h=rnd(2,4);
  return q.num(`Hvor mange felter er der i hver række, når figuren har ${h} lige store rækker og ${w*h} felter i alt?`,w,{visual:art.grid(w,h),skill:'gd',hint:'Del felterne ligeligt mellem rækkerne.'});
});
const storstAreal=nm('storstAreal',(L)=>{
  const P=[[2,2],[2,3],[3,3],[2,4],[3,4],[4,4],[2,5],[3,5]],[x,y]=sample(P,2);if(x[0]*x[1]===y[0]*y[1])return storstAreal(L);
  const big=x[0]*x[1]>y[0]*y[1]?x:y,sm=big===x?y:x,most=Math.random()<.5,r=most?big:sm,w=most?sm:big;
  return q.mc(`Hvilken figur dækker ${most?'flest':'færrest'} felter?`,art.grid(...r),[art.grid(...w)],{art:true,count:2,skill:'form',hint:'Tæl felterne i hver figur.'});
});
const SLAGS=[['🍎','🍌','🍐','🍓','🍊'],['🐶','🐱','🐰','🐸','🐷'],['🚗','🚲','🚌','🚂','🚒'],['👕','👖','🧦','🧤','🧥'],['🔨','✂️','🔧','🖍️','🪛']];
const sortRegel=nm('sortRegel',(L)=>{
  const f=rnd(0,2);
  if(f===0){const t=L===1?2:10,et=L===1&&Math.random()<.5,ws=sample(L>1?rg(1,9).map(x=>x*t):et?[2,4,6,8]:[10,12,14,16,18],3); /* alle fire tal har lige mange cifre, så kun lige/ulige skiller dem ad */ /* ikke femmere: 5, 10, 20 og 12 kunne også være »det ulige tal« */
    let x;do x=L>1?rnd(11,89):et?rnd(3,9):rnd(11,19);while(x%t===0);return q.mc('Hvilket tal passer <b>ikke</b> ind?',x,ws,{skill:'tal',hint:L===1?'Er tallene lige eller ulige?':`Tæl i spring på ${t}. Hvilket tal er ikke med?`})}
  const [a,b]=sample(SLAGS,2);
  return q.mc('Hvilken ting passer <b>ikke</b> ind?',pick(b),sample(a,3),{skill:'form',hint:'Hvad er de tre andre? Hvilken er noget helt andet?'});
});
/* »Hvad passer ikke ind?« med tal: spring på 5 og 10 i stedet for gangetabeller */
const udenforSpring=nm('udenforSpring',(L)=>{
  const t=pick([5,10]),ws=sample(rg(2,10).map(x=>x*t),3);let x;do x=rnd(11,t===5?50:99);while(x%t===0);
  return q.mc(`Tre af tallene er med, når du tæller i ${t===10?'tiere':'femmere'}. Hvilket tal er <b>ikke</b> med?`,x,ws,{skill:'tal',hint:t===10?'Tæl i tiere: 10, 20, 30 …':'Tæl i femmere: 5, 10, 15 …'});
});
const sorter=nm('sorter',(L)=>{
  const arr=sample(['trekant','kvadrat','cirkel','rektangel','femkant','sekskant'],5),hj=arr.filter(x=>FS[x]>=4).length;
  return q.num(`Her er fem figurer: ${arr.join(', ')}. Hvor mange af dem har <b>fire eller flere</b> hjørner?`,hj,{skill:'form',hint:'Tegn figurerne, eller tænk på dem én ad gangen. Tæl hjørnerne.'});
});
const lige2=nm('lige2',(L)=>{
  /* Delt lige på midten, eller tydeligt skævt (højst 30 % til den ene side) */
  const eq=Math.random()<.5,p=eq?.5:pick([.2,.25,.3,.7,.75,.8]),f=rnd(0,2),fy='fill="#8fd0f2" stroke="#22402a" stroke-width="4"',ln='stroke="#d6402b" stroke-width="4" stroke-dasharray="7 5"';
  const vis=f===0?svg(220,100,`<rect x="10" y="10" width="200" height="80" ${fy}/><line x1="${10+200*p}" y1="10" x2="${10+200*p}" y2="90" ${ln}/>`,'del')
    :f===1?svg(160,160,`<rect x="10" y="10" width="140" height="140" ${fy}/><line x1="10" y1="${10+140*p}" x2="150" y2="${10+140*p}" ${ln}/>`,'del')
    :(()=>{const x=10+140*p,h=Math.sqrt(70*70-(x-80)*(x-80));return svg(160,160,`<circle cx="80" cy="80" r="70" ${fy}/><line x1="${x}" y1="${(80-h).toFixed(1)}" x2="${x}" y2="${(80+h).toFixed(1)}" ${ln}/>`,'del')})();
  return jn('Er figuren delt i to <b>lige store</b> dele?',eq,{visual:vis,skill:'form',hint:'Hvis du klipper langs linjen, kan du så lægge de to dele oven på hinanden?'});
});
const delFarve=nm('delFarve',(L)=>{
  const k=pick(L===1?[[1,2,'Halvdelen'],[2,4,'Halvdelen'],[2,2,'Hele figuren'],[1,4,'En fjerdedel']]:[[1,2,'Halvdelen'],[1,4,'En fjerdedel'],[3,4,'Tre fjerdedele'],[2,4,'Halvdelen'],[4,4,'Hele figuren']]),cs=['Halvdelen','En fjerdedel','Tre fjerdedele','Hele figuren'];
  return q.mc('Hvor stor en del af figuren er farvet gul?',k[2],cs.filter(x=>x!==k[2]),{visual:art.frac(k[0],k[1],Math.random()<.5?'bar':'round'),skill:'form',hint:'Tæl alle dele, og tæl så de gule.'});
});
const halvAfAntal=nm('halvAfAntal',(L)=>{
  const k=rnd(1,L===1?4:6),[e,pl]=pick(TING);
  return q.num(`Der er ${2*k} ${pl}. Du tager <b>halvdelen</b>. Hvor mange tager du?`,k,{visual:rk(2*k,e),skill:'gd',hint:'Del dem i to lige store bunker.'});
});
const kvartAfAntal=nm('kvartAfAntal',(L)=>{
  const k=rnd(1,L===1?3:5),[e,pl]=pick(TING),h=Math.random()<.5;
  return q.num(`Der er ${4*k} ${pl}. Du tager ${h?'en <b>fjerdedel</b>':'<b>halvdelen</b>'}. Hvor mange tager du?`,h?k:2*k,{visual:rk(4*k,e),skill:'gd',hint:h?'Del dem i fire lige store bunker. Hvor mange er der i en bunke?':'Del dem i to lige store bunker.'});
});
const ordDel=mcb('ordDel',[
  [1,'Du deler en pizza i to lige store stykker. Hvad kalder vi ét stykke?','En halv',['En kvart','En hel','En tredjedel'],'To lige store dele giver halve.'],
  [1,'Du deler en pizza i fire lige store stykker. Hvad kalder vi ét stykke?','En fjerdedel',['En halv','En hel','En tiendedel'],'Fire lige store dele giver fjerdedele.'],
  [2,'Hvor mange fjerdedele er der i en hel?','Fire',['To','Tre','Seks'],'Del en pizza i fjerdedele, og tæl.'],
  [2,'Hvor mange halve er der i en hel?','To',['Én','Fire','Tre'],'Del en pizza på midten.'],
  [3,'To fjerdedele er lige så meget som …','En halv',['En hel','En fjerdedel','Tre fjerdedele'],'Læg to af de små stykker sammen.'],
  [3,'Hvilken del er størst?','En halv',['En fjerdedel','En ottendedel','En tiendedel'],'Jo flere dele der skal til en hel, jo mindre er hver del.'],
]);
const brokKvart=nm('brokKvart',(L)=>AV.brokFigur(Math.min(L,2)));

side2('m1_fi','g1','Figurer','Figurer og deres sider','form',
  [[G.former0,1,2,5],[hjoerner,1,2,5],[formHverdag,1,3,5],[G.figurer,1,2,5]],
  [[formNavn,1,3,5],[hjoerner,3,3,5],[formSammen,1,3,5],[taelEgenskab,1,3,5]]);
side2('m1_rf','g2','Rumlige figurer','Rumlige figurer og deres egenskaber','form',
  [[G.former3d,1,2,5],[rumHverdag,1,3,5],[rumEgenskab,1,3,5],[G.figurer,3,3,5]],
  [[G.former3d,3,3,5],[rumKend,1,3,5],[rumSammen,1,3,5],[rumHverdag,3,3,5]]);
side2('m1_sy','g3','Symmetri','Spejling og symmetri','form',
  [[G.symmetri,1,2,5],[spejlBogstav,1,2,5],[spejlDyr,1,3,5],[symTal,1,3,5]],
  [[G.symmetri,3,3,5],[symAkser,1,3,5],[spejlBogstav,3,3,5],[spejlTegn,1,3,5]]);
side2('m1_pl','g4','Over, under, venstre og højre','Positioner, retninger og ruter','form',
  [[G.placering,1,2,5],[venstreHoejre,1,2,5],[ruteGitter,1,2,5],[G.udenfor,1,1,5]],
  [[G.placering,3,3,5],[kvartomgang,1,3,5],[ruteGitter,3,3,5],[venstreHoejre,2,2,5]]);
side2('m1_mo','g5','Figurfølger','Figurfølger og regler','tal',
  [[G.moenster,1,2,5],[moenstreRegel,1,2,5],[figFolgerHul,1,2,5],[figFolger,1,2,5]],
  [[G.moenster,3,3,5],[moenstreRegel,3,3,5],[figFolger,3,3,5],[figFolgerHul,3,3,5]]);
side2('m1_ar','g6','Tæl felterne','Areal med felter','form',
  [[G.arealFig,1,1,5],[felterRekt,1,2,5],[storstAreal,1,2,5],[arealTael,1,1,5]],
  [[G.arealFig,2,2,5],[felterRekt,3,3,5],[raekkeFelter,1,3,5],[arealTael,3,3,5]]);
side2('m1_uf','g7','Hvad passer ikke ind?','Sortér og find reglen','form',
  [[G.udenfor,1,2,5],[sortRegel,1,2,5],[sorter,1,2,5],[formHverdag,1,2,5]],
  [[sortRegel,3,3,5],[udenforSpring,3,3,5],[taelEgenskab,3,3,5],[sorter,3,3,5]]);
side2(null,'g8','Dele i lige store dele','Halve og kvarte','form',
  [[lige2,1,3,5],[halvAfAntal,1,3,5],[delFarve,1,1,5],[halvBillede,1,3,5]],
  [[delFarve,2,3,5],[kvartAfAntal,1,3,5],[ordDel,1,3,5],[brokKvart,1,2,5]]);

/* ===================== Del 6: Måling ===================== */
const maalLinjal=nm('maalLinjal',(L)=>{
  const n=rnd(2,L===1?8:12),from=L===3?rnd(1,3):0;
  return q.num(from?`Blyanten starter ved ${from}. Hvor lang er den?`:'Hvor lang er blyanten?',n,{visual:art.maal(n,from,'cm'),suffix:'cm',skill:'form',hint:from?'Træk startpunktet fra det tal, hvor spidsen ender.':'Blyanten starter ved 0. Se, hvor spidsen ender.'});
});
const laengdeSum=nm('laengdeSum',(L)=>{
  const a=rnd(2,L===1?8:12),b=rnd(2,L===1?8:12),f=rnd(0,1),[n1]=navne(1);
  if(f===0)return q.num(`${n1} har et bånd på ${a} cm og et bånd på ${b} cm. Hvor langt er de to bånd sammen?`,a+b,{suffix:'cm',skill:'plus',hint:'Læg de to længder sammen.'});
  const x=Math.max(a,b)+1,y=Math.min(a,b);return q.num(`Et reb er ${x} cm. Et andet reb er ${y} cm. Hvor mange cm længere er det første?`,x-y,{suffix:'cm',skill:'minus',hint:'Træk den korteste længde fra den længste.'});
});
const klodsMaal=nm('klodsMaal',(L)=>{
  const n=rnd(2,L===1?8:12),d=rnd(2,L===1?3:5),[nv]=navne(1);
  return q.num(`${nv} måler en bog med klodser. Bogen er ${n} klodser lang. En anden bog er ${d} klodser længere. Hvor mange klodser lang er den anden bog?`,n+d,{suffix:'klodser',skill:'plus',hint:'Længere betyder, at du skal lægge til.'});
});
const laengdeBank=mcb('laengdeBank',[
  [1,'Hvad er <b>længst</b>?','En cykel 🚲',['En blyant ✏️','Et viskelæder','En tandbørste 🪥'],'Tænk på, hvad du kan sidde på.'],
  [1,'Hvad er <b>kortest</b>?','En blyantstump',['En ny blyant','En lineal','En kæp'],'Tænk på, hvad der er brugt op.'],
  [1,'Hvad er højest?','Et hus',['En busk','En stol','Et barn'],'Tænk på, hvor stort det er.'],
  [2,'Hvad er <b>længere</b> end en lineal?','Et bord',['Et viskelæder','En klods','En negl'],'En lineal er cirka 30 cm. Hvad er længere?'],
  [2,'Hvad er <b>kortere</b> end din hånd?','Et viskelæder',['En stol','En cykel','En seng'],'Hold hånden op ved siden af tingen.'],
  [2,'Du vil måle, hvor lang en bog er. Hvad bruger du?','En lineal',['En vægt','Et ur','En kande'],'Hvilket redskab kan måle længde?'],
  [3,'En kæp er 40 cm. En anden er 25 cm. Hvilken er længst?','Den på 40 cm',['Den på 25 cm','De er lige lange','Det kan man ikke se'],'Sammenlign tallene: hvilket er størst?'],
]);
const laengdeOrd=nm('laengdeOrd',(L)=>{
  const k=L===1?3:4,ls=sample(rg(2,12),k),srt=ls.slice().sort((a,b)=>a-b);
  const wr=[];let g=0;while(wr.length<3&&g++<40){const w=shuffle(ls);if(w.join()!==srt.join()&&!wr.some(x=>x.join()===w.join()))wr.push(w)}
  return q.mc(`Fire strimler måler ${ls.join(' cm, ')} cm. Hvilken række går fra kortest til længst?`.replace('Fire',k===3?'Tre':'Fire'),srt.join(', '),wr.map(x=>x.join(', ')),{skill:'form',hint:'Find den korteste først. Hvilken er den næstkorteste?'});
});
const enhedBank=mcb('enhedBank',[
  [1,'Hvad måler du <b>længde</b> i?','Centimeter',['Kilo','Liter','Minutter'],'Det er det, der står på en lineal.'],
  [1,'Hvad måler du <b>vægt</b> i?','Kilo',['Centimeter','Liter','Timer'],'En pose mel vejer 1 af dem.'],
  [1,'Du måler, hvor meget saft der er i en kande. Hvad måler du i?','Liter',['Centimeter','Kilo','Dage'],'Det bruger man også til mælk.'],
  [2,'Hvad måler du <b>tid</b> i?','Timer',['Liter','Centimeter','Kilo'],'Det står på et ur.'],
  [2,'Hvilken enhed passer til en snegls længde?','Centimeter',['Liter','Kilo','Timer'],'Det er et lille dyr, så brug den mindste længdeenhed.'],
  [3,'Hvilken enhed passer til en hests vægt?','Kilo',['Gram','Centimeter','Liter'],'En hest er meget tung. Hvilken enhed er stor?'],
  [3,'Hvilken enhed passer til en flaske sodavand?','Liter',['Kilo','Meter','Timer'],'Det er noget, du drikker.'],
]);
const tungBank=mcb('tungBank',[
  [1,'Hvad er <b>tungest</b>?','En elefant 🐘',['En mus 🐁','En kat 🐈','En fugl 🐦'],'Hvem af dem kan du slet ikke løfte?'],
  [1,'Hvad er <b>lettest</b>?','En fjer 🪶',['En sten 🪨','En bog 📕','Et æble 🍎'],'Hvad kan blæse væk?'],
  [1,'Hvad er <b>tungere</b> end et æble?','En melon',['En ært','En fjer','Et sandkorn'],'Hold dem i hver sin hånd i tankerne.'],
  [2,'En kasse vejer 3 kg. En anden vejer 5 kg. Hvilken er tungest?','Den på 5 kg',['Den på 3 kg','De vejer det samme','Det kan man ikke se'],'Sammenlign tallene.'],
  [2,'Hvilket redskab bruger du til at veje en pose mel?','En vægt',['En lineal','Et ur','En kande'],'Hvad viser, hvor tung noget er?'],
  [3,'Der er to sten. Hver sten vejer 2 kg. Hvor meget vejer de tilsammen?','4 kg',['2 kg','3 kg','6 kg'],'Læg vægten af de to sten sammen.'],
  [3,'Du har en pose æbler. Du spiser to af æblerne. Hvad sker der med posens vægt?','Den bliver mindre',['Den bliver større','Den ændrer sig ikke','Den er nul'],'Hvad sker der, når noget tages væk?'],
]);
const kiloSum=nm('kiloSum',(L)=>{
  const k=rnd(2,L===1?4:6),w=rnd(1,L===1?3:5),[nv]=navne(1);
  return q.num(`${nv} køber ${k} poser mel. Hver pose vejer ${w} kg. Hvor mange kg mel køber ${nv}?`,k*w,{suffix:'kg',skill:'gd',hint:'Læg vægten sammen, én pose ad gangen.'});
});
const vaegtLige=nm('vaegtLige',(L)=>{
  const a=rnd(2,L===1?6:9),b=rnd(1,a-1),[n1]=navne(1);
  return q.num(`På vægtens ene side ligger ${a} kg. På den anden ligger ${b} kg. Hvor mange kg mangler på den lette side, før vægten er i balance?`,a-b,{suffix:'kg',skill:'minus',hint:'Hvor langt er der fra det lille tal op til det store?'});
});
const literBank=mcb('literBank',[
  [1,'Hvad kan der være <b>mest</b> i?','En spand',['Et glas','En ske','En kop'],'Tænk på, hvad der er størst.'],
  [1,'Hvad kan der være <b>mindst</b> i?','En teske',['En spand','Et badekar','En kande'],'Tænk på, hvad der er mindst.'],
  [1,'Hvad måler du mælk i?','Liter',['Centimeter','Kilo','Dage'],'Det står på mælkekartonen.'],
  [2,'En mælkekarton rummer 1 liter. Hvor mange liter er 3 kartoner?','3 liter',['1 liter','2 liter','4 liter'],'Læg dem sammen.'],
  [2,'Et glas rummer 2 dl. Fem glas fylder 1 liter. Hvor mange dl er 1 liter?','10 dl',['2 dl','5 dl','100 dl'],'Tæl 2 dl for hvert glas: 2, 4, 6 …'],
  [2,'Hvad er <b>mest</b>: 1 liter eller 5 dl?','1 liter',['5 dl','Det er lige meget','Det kan man ikke vide'],'En liter er 10 dl. Hvad er størst: 10 dl eller 5 dl?'],
  [3,'Hvilken enhed er størst?','Liter',['Deciliter','Teskefuld','Skefuld'],'Tænk på, hvor mange af de små enheder der skal til for at fylde en stor kande.'],
]);
const literTael=nm('literTael',(L)=>{
  const k=rnd(2,L===1?4:6),[nv]=navne(1);
  if(L<3)return q.num(`${nv} har ${k} flasker. Hver rummer 1 liter. Hvor mange liter er der i alt?`,k,{suffix:'liter',skill:'plus',hint:'Én flaske er en liter. Hvor mange flasker er der?'});
  return q.num(`Et glas rummer 2 dl. Hvor mange dl rummer ${k} glas?`,2*k,{suffix:'dl',skill:'gd',hint:'Læg 2 til ad gangen, og tæl glassene.'});
});
const dlLiter=nm('dlLiter',(L)=>{
  const f=rnd(0,1),k=rnd(2,L===1?4:5);
  return f?q.num(`1 liter er 10 dl. Hvor mange dl er ${k} liter?`,k*10,{suffix:'dl',skill:'gd',hint:'Tæl i tiere, én tier for hver liter.'}):q.num(`1 liter er 10 dl. Hvor mange liter er ${k*10} dl?`,k,{suffix:'liter',skill:'gd',hint:`Tæl i tiere op til ${k*10}. Hvor mange tiere er der?`});
});
const skoenBank=mcb('skoenBank',[
  [1,'Hvor høj er et barn i 1. klasse? Cirka …','120 cm',['12 cm','2 m','20 m'],'Du er højere end en stol, men lavere end en dør.'],
  [1,'Hvor lang er en blyant? Cirka …','15 cm',['1 cm','150 cm','2 m'],'Den kan ligge i din hånd.'],
  [1,'Hvor meget vejer en pose sukker? Cirka …','1 kg',['10 g','10 kg','100 kg'],'Du kan løfte den med en hånd.'],
  [2,'Hvor meget vejer et æble? Cirka …','150 g',['15 kg','1 g','2 kg'],'Det er lettere end en pose sukker.'],
  [2,'Hvor meget kan en spand rumme? Cirka …','10 liter',['1 dl','100 liter','2 dl'],'Du kan bære den fyldt, men den er tung.'],
  [2,'Hvor lang tid tager det at børste tænder? Cirka …','2 minutter',['2 timer','2 sekunder','2 dage'],'Det går hurtigt, men ikke i et øjeblik.'],
  [3,'Hvor høj er en dør? Cirka …','2 m',['20 cm','20 m','2 cm'],'En voksen kan gå igennem uden at bøje sig.'],
  [3,'Hvor lang tid tager en skoledag? Cirka …','6 timer',['6 minutter','6 dage','60 timer'],'Du er i skole, til det er eftermiddag.'],
]);
const hvilkenEnhed=mcb('hvilkenEnhed',[
  [1,'Du vil måle, hvor høj du er. Hvad bruger du?','Et målebånd',['En vægt','Et ur','En kande'],'Det er noget, du kan rulle ud.'],
  [1,'Du vil veje en kat. Hvad bruger du?','En vægt',['En lineal','Et ur','En kande'],'Det viser kilo.'],
  [1,'Du vil vide, hvor længe en film varer. Hvad bruger du?','Et ur',['En vægt','En lineal','En kande'],'Det viser timer og minutter.'],
  [2,'Du vil måle saft til en kande. Hvad bruger du?','Et målebæger',['En lineal','En vægt','Et ur'],'Det har streger med deciliter.'],
  [2,'Du vil måle, hvor varmt der er ude. Hvad bruger du?','Et termometer',['En vægt','Et ur','En lineal'],'Det viser grader.'],
  [3,'Du vil måle en tyk bog. Hvilken længdeenhed passer bedst?','Centimeter',['Kilometer','Liter','Kilo'],'Bogen er ikke lang som en vej.'],
]);
const tidEnhed=mcb('tidEnhed',[
  [1,'Hvad varer længst?','En dag',['En time','Et minut','Et sekund'],'Tænk på, hvor mange timer der er i den.'],
  [1,'Hvad varer kortest?','Et sekund',['En time','Et minut','En dag'],'Det er tiden for et klap.'],
  [2,'Hvor mange minutter er en time?','60',['10','24','100'],'Det er lige så mange, som der er på urskiven rundt.'],
  [2,'Hvor mange timer er et døgn?','24',['12','60','100'],'Tæl både dag og nat.'],
  [3,'Hvilken tid passer til at spise et måltid?','20 minutter',['20 sekunder','20 timer','20 dage'],'Du sidder ved bordet et stykke tid.'],
]);
const termo=nm('termo',(L)=>G.termometer(Math.min(L,2)));
const maalBlandet=mcb('maalBlandet',[
  [1,'Hvilken enhed bruger du, når du måler, <b>hvor lang</b> en snor er?','Centimeter',['Kilo','Liter','Dage'],'Det står på en lineal.'],
  [1,'Hvilken enhed bruger du, når du måler, <b>hvor tungt</b> noget er?','Kilo',['Centimeter','Liter','Timer'],'Det står på en vægt.'],
  [2,'En flaske rummer 1 liter. Hvor mange liter er 5 flasker?','5 liter',['1 liter','4 liter','50 liter'],'Læg dem sammen.'],
  [2,'En snor er 8 cm. Du klipper 3 cm af. Hvor lang er den nu?','5 cm',['11 cm','3 cm','8 cm'],'Træk fra.'],
  [3,'Hvad er tungest: 3 kg eller 300 g?','3 kg',['300 g','Det er det samme','Det kan man ikke se'],'Et kilo er 1000 g. Hvad er mest?'],
]);

side2('m1_la','m1','Hvor lang er den?','Længde i klodser og centimeter','form',
  [[G.laengdeMaal,1,2,5],[maalLinjal,1,2,5],[laengdeSum,1,2,5],[klodsMaal,1,3,5]],
  [[G.laengdeMaal,3,3,5],[maalLinjal,3,3,5],[laengdeSum,3,3,5],[klodsMaal,3,3,5]]);
side2(null,'m2','Mål med lineal','Mål og sammenlign','form',
  [[maalLinjal,1,3,5],[laengdeBank,1,2,5],[laengdeOrd,1,2,5],[G.laengst,1,2,5]],
  [[laengdeBank,3,3,5],[laengdeOrd,3,3,5],[G.laengst,3,3,5],[laengdeSum,2,3,5]]);
side2(null,'m3','Længst og kortest','Ordn efter længde','form',
  [[G.laengst,1,2,5],[laengdeBank,1,1,5],[laengdeOrd,1,1,5],[enhedBank,1,1,5]],
  [[G.laengst,3,3,5],[laengdeBank,2,3,5],[laengdeOrd,3,3,5],[enhedBank,2,3,5]]);
side2('m1_vs','m4','Vægtskålen','Vægt og balance','form',
  [[G.vaegtSkaal,1,2,5],[G.tungest,1,2,5],[tungBank,1,2,5],[vaegtLige,1,2,5]],
  [[G.vaegtSkaal,3,3,5],[tungBank,3,3,5],[vaegtLige,3,3,5],[kiloSum,1,3,5]]);
side2(null,'m5','Tungt og let','Vægt: skøn og regn','form',
  [[tungBank,1,3,5],[kiloSum,1,2,5],[G.tungest,1,2,5],[skoenBank,1,1,5]],
  [[kiloSum,3,3,5],[skoenBank,2,3,5],[tungBank,2,2,5],[G.vaegtSkaal,2,2,5]]);
side2('m1_rm','m6','Liter og deciliter','Rumfang: liter og deciliter','form',
  [[G.rumfang,1,2,5],[literBank,1,2,5],[literTael,1,2,5],[dlLiter,1,1,5]],
  [[G.rumfang,2,2,5],[literBank,3,3,5],[literTael,3,3,5],[dlLiter,2,3,5]]);
side2('m1_sk','m7','Hvad passer bedst?','Skøn og vælg enhed','form',
  [[G.skoen,1,2,5],[skoenBank,1,2,5],[hvilkenEnhed,1,2,5],[enhedBank,1,2,5]],
  [[skoenBank,3,3,5],[hvilkenEnhed,3,3,5],[enhedBank,3,3,5],[tidEnhed,1,3,5]]);
side2(null,'m8','Måling: blandet','Måling: blandet','form',
  [[maalBlandet,1,2,5],[termo,1,2,5],[tidEnhed,1,2,5],[G.laengdeMaal,2,2,5]],
  [[maalBlandet,3,3,5],[G.termometer,2,2,5],[tidEnhed,3,3,5],[laengdeSum,3,3,5]]);

/* ===================== Del 7: Tid ===================== */
const klokHel=nm('klokHel',G.klokLektion([0],(h,m)=>'Når den lange viser peger på 12, er det en hel time.'));
const klokKvart=nm('klokKvart',G.klokLektion([15,45],(h,m)=>m===15?'Kvart over betyder, at der er gået en kvart time.':'Kvart i betyder, at der mangler en kvart time til næste time.'));
const klokAlle=nm('klokAlle',G.klokLektion([0,15,30,45]));
const klokMinut5=nm('klokMinut5',G.klokLektion([5,10,20,25,35,40,50,55]));
const klokDigital=(name,mins)=>nm(name,(L)=>{
  const h=rnd(1,12),m=pick(mins),mm=String(m).padStart(2,'0'),t=`${h}:${mm}`,wr=uniq([`${h}:${m===0?'30':'00'}`,`${h%12+1}:${mm}`,`${h>1?h-1:12}:${mm}`,`${h}:${m===15?'45':m===45?'15':'30'}`]).filter(x=>x!==t);
  if(L===1)return q.mc('Hvad viser uret med cifre?',t,wr.slice(0,3),{visual:art.clock(h,m),skill:'tid',hint:'Den korte viser fortæller timen. Den lange viser fortæller minutterne.'});
  return q.mc(`Find uret, der viser ${t}`,art.clock(h,m),uniq(wr).slice(0,3).map(x=>{const [a,b]=x.split(':').map(Number);return art.clock(a,b)}),{art:true,skill:'tid',hint:'Se først på den korte viser, og se så på den lange.'});
});
const digitalB=klokDigital('digitalB',[0,30]),digitalA=klokDigital('digitalA',[0,15,30,45]);
const timeEfter=nm('timeEfter',(L)=>{
  const h=rnd(1,12),k=rnd(1,L===1?2:L===2?4:6),r=(h+k-1)%12+1,[nv]=navne(1);
  return q.num(`Klokken er ${h}. Hvad er klokken om ${k} ${k===1?'time':'timer'}? Skriv tallet.`,r,{skill:'tid',visual:art.clock(h,0),hint:'Tæl timerne frem på urskiven.'});
});
const timeFoer=nm('timeFoer',(L)=>{
  const h=rnd(1,12),k=rnd(1,L===1?2:L===2?4:6),r=((h-k-1)%12+12)%12+1;
  return q.num(`Klokken er ${h}. Hvad var klokken for ${k} ${k===1?'time':'timer'} siden? Skriv tallet.`,r,{skill:'tid',visual:art.clock(h,0),hint:'Tæl timerne tilbage på urskiven.'});
});
const halvTid=nm('halvTid',(L)=>{
  const h=rnd(1,12),n=h%12+1;
  if(L===1)return q.mc(`Hvad betyder, at klokken er <b>${G_halv(h)}</b>?`,'En halv time før '+N_(n),['En halv time efter '+N_(n),'En hel time efter '+N_(h),'Lige præcis '+N_(n)],{skill:'tid',hint:`${cap(G_halv(h))} er mellem ${N_(h)} og ${N_(n)}.`});
  const f=rnd(0,3),k=rnd(1,4);
  if(f===0)return q.num('Hvor mange minutter er en halv time?',30,{skill:'tid',hint:'En hel time er 60 minutter. Del i to lige store dele.'});
  if(f===1)return q.num(`Klokken er ${G_halv(h)}. Hvad er klokken om en halv time? Skriv tallet.`,n,{skill:'tid',visual:art.clock(h,30),hint:'Den lange viser går en halv omgang og ender på 12. Hvilken time er det så?'});
  if(f===2)return q.mc(`Klokken er ${N_(h)}. Hvad er klokken om en halv time?`,cap(G_halv(h)),[cap(G_halv((h+10)%12+1)),cap(G_halv(n)),cap(N_(n))],{skill:'tid',visual:art.clock(h,0),hint:'Den lange viser går en halv omgang. Hvilken hel time er på vej?'});
  return q.num(`Hvor mange halve timer er der i ${k===1?'1 time':k+' timer'}?`,2*k,{skill:'tid',hint:'Hver hel time er delt i to halve.'});
});
const N12=['','et','to','tre','fire','fem','seks','syv','otte','ni','ti','elleve','tolv'];
function N_(h){return N12[h]}function G_halv(h){return 'halv '+N12[h%12+1]}
const dagBank=mcb('dagBank',[
  [1,'Hvad sker først på en dag?','Morgenmad',['Aftensmad','Sengetid','Frokost'],'Tænk på, hvornår du står op.'],
  [1,'Hvad sker sidst på en dag?','Sengetid',['Morgenmad','Frokost','Skole'],'Tænk på, hvornår du lukker øjnene.'],
  [1,'Hvornår er det mørkt, så man kan se stjernerne?','Om natten',['Om morgenen','Ved middag','Om formiddagen'],'Tænk på, hvornår du sover.'],
  [1,'Hvornår spiser du frokost?','Midt på dagen',['Om natten','Lige efter solopgang','Meget sent om aftenen'],'Det er omkring klokken 12.'],
  [2,'Hvilket måltid er det sidste, før du går i seng?','Aftensmad',['Morgenmad','Frokost','Madpakken'],'Sig dagens måltider i rækkefølge.'],
  [2,'Hvad kommer efter eftermiddagen?','Aftenen',['Morgenen','Formiddagen','Natten'],'Tænk på dagens rækkefølge.'],
  [2,'Hvad kommer lige før morgenen?','Natten',['Aftenen','Middagen','Eftermiddagen'],'Hvornår ligger du og sover?'],
  [3,'Hvad varer længst?','Én dag',['Én time','Ti minutter','Ét minut'],'Tæl, hvor mange timer der er i en dag.'],
]);
const foerEfterBank=mcb('foerEfterBank',[
  [1,'Du tager sko på, før du går ud. Hvad kommer først?','Sko på',['Gå ud','Komme hjem','Spise aftensmad'],'Tænk på, hvad du gør først.'],
  [1,'Du spiser maden, før du vasker op. Hvad kommer sidst?','Vaske op',['Spise maden','Dække bord','Lave mad'],'Hvad gør du til sidst?'],
  [2,'Kagen røres, bages og spises. Hvad kommer til sidst?','Den spises',['Den røres','Den bages'],'Sig de tre ting i rækkefølge.',{count:3}],
  [2,'Hvad kommer efter fredag?','Lørdag',['Torsdag','Søndag','Mandag'],'Tæl videre i ugen.'],
  [3,'Hvad sker først på en dag: solen står op, eller solen går ned?','Solen står op',['Solen går ned','De sker samtidig','Ingen af dem'],'Tænk på en dag fra morgen til aften.'],
]);
const ugedag=nm('ugedag',(L)=>{
  const D=['mandag','tirsdag','onsdag','torsdag','fredag','lørdag','søndag'],i=rnd(0,6);
  if(L===1){const e=Math.random()<.5;return q.mc(`Hvilken dag kommer lige ${e?'efter':'før'} <b>${D[i]}</b>?`,D[(i+(e?1:6))%7],sample(D.filter((_,j)=>j!==(i+(e?1:6))%7&&j!==i),3),{skill:'tid',hint:`Sig ugens dage i rækkefølge fra begyndelsen. ${e?'Gå ét frem':'Gå ét tilbage'}.`})}
  const k=rnd(2,L===2?3:5),e=Math.random()<.5,r=(i+(e?k:7-k))%7;
  return q.mc(`Hvilken dag er det ${k} dage ${e?'efter':'før'} <b>${D[i]}</b>?`,D[r],sample(D.filter((_,j)=>j!==r),3),{skill:'tid',hint:'Tæl dagene én ad gangen på fingrene.'});
});
const ugeBank=mcb('ugeBank',[
  [1,'Hvor mange dage er der i en uge?','Syv',['Fem','Seks','Ti'],'Sig dagene fra mandag til søndag og tæl.'],
  [1,'Hvilke dage kalder vi weekenden?','Lørdag og søndag',['Mandag og tirsdag','Torsdag og fredag','Onsdag og torsdag'],'Det er de to dage uden skole.'],
  [1,'Hvilken dag er den første i ugen?','Mandag',['Søndag','Fredag','Onsdag'],'Skoleugen starter med den.'],
  [2,'Hvor mange skoledage er der i en uge?','Fem',['Seks','Syv','Fire'],'Tæl mandag til fredag.'],
  [2,'Mandag er den første dag i ugen. Hvilken dag er nummer fire?','Torsdag',['Onsdag','Fredag','Lørdag'],'Tæl dagene på fingrene fra mandag.'],
  [3,'Hvor mange dage er der i to uger?','14',['7','12','21'],'Læg to uger sammen.'],
  [3,'I dag er det onsdag. Hvor mange dage er der til søndag?','4',['3','5','6'],'Tæl torsdag, fredag, lørdag og søndag.'],
]);
const MAAN=['januar','februar','marts','april','maj','juni','juli','august','september','oktober','november','december'];
const maanedGen=nm('maanedGen',(L)=>{
  const i=rnd(0,11);
  if(L===1){const e=Math.random()<.5,r=(i+(e?1:11))%12;return q.mc(`Hvilken måned kommer lige ${e?'efter':'før'} <b>${MAAN[i]}</b>?`,MAAN[r],sample(MAAN.filter((_,j)=>j!==r&&j!==i),3),{skill:'tid',hint:'Sig årets måneder i rækkefølge fra begyndelsen, og find stedet i rækken.'})}
  const k=rnd(2,L===2?3:5),r=(i+k)%12;
  return q.mc(`Hvilken måned er det ${k} måneder efter <b>${MAAN[i]}</b>?`,MAAN[r],sample(MAAN.filter((_,j)=>j!==r),3),{skill:'tid',hint:'Tæl månederne frem, én ad gangen.'});
});
const aarBank=mcb('aarBank',[
  [1,'Hvor mange måneder er der i et år?','12',['10','7','24'],'Sig månederne fra januar til december.'],
  [1,'Hvilken måned er første måned i året?','Januar',['Marts','December','August'],'Året begynder efter nytår.'],
  [1,'Hvilken måned er sidste måned i året?','December',['November','Januar','Juli'],'Julen er i den.'],
  [2,'I hvilken måned har skolerne sommerferie hele måneden?','Juli',['Februar','November','Marts'],'Det er midt på sommeren.'],
  [2,'Hvilken måned har færrest dage?','Februar',['Januar','Maj','Juli'],'Det er den korteste måned.'],
  [3,'Hvor mange dage har februar normalt?','28',['30','31','24'],'Det er færre end alle de andre måneder.'],
  [3,'Hvilke måneder har 30 dage?','April, juni, september og november',['Januar, marts og maj','Juli og august','Februar og december'],'Tæl månederne på dine knoer. De korte måneder ligger mellem knoerne.'],
]);
const datoGen=nm('datoGen',(L)=>{
  const D=['mandag','tirsdag','onsdag','torsdag','fredag','lørdag','søndag'],i=rnd(0,6),d=rnd(1,L===1?10:20);
  if(L===1)return q.mc(`Den ${d}. er en <b>${D[i]}</b>. Hvilken dag er den ${d+1}.?`,D[(i+1)%7],sample(D.filter((_,j)=>j!==(i+1)%7),3),{skill:'tid',hint:'Gå én dag frem i ugen.'});
  return q.mc(`Den ${d}. er en <b>${D[i]}</b>. Hvilken dag er den ${d+7}.?`,D[i],sample(D.filter((_,j)=>j!==i),3),{skill:'tid',hint:'Der er syv dage i en uge. Hvad sker der efter en hel uge?'});
});
const datoUge=nm('datoUge',(L)=>{
  /* Den nye dato er højst den 28., så den findes i alle måneder */
  const k=rnd(1,L===3?3:2),d=rnd(1,Math.min(L===1?10:20,28-7*k));
  return q.num(`I dag er det den ${d}. Hvilken dato er det om ${k} ${k===1?'uge':'uger'}?`,d+7*k,{skill:'tid',hint:'En uge er 7 dage. Læg 7 til for hver uge.'});
});
/* Dage, timer, minutter og måneder, som kan tælles i 1. klasse (den fælles kalender-opgave går op til 9 timer og 9 år) */
const tidTal=nm('tidTal',(L)=>{
  const f=rnd(0,3),a=rnd(1,f===0?4:2);
  if(f===0)return q.num(`Hvor mange dage er der i ${a===1?'1 uge':a+' uger'}?`,a*7,{skill:'tid',hint:'Tæl dagene fra mandag til søndag, og læg lige så mange til for hver uge mere.'});
  if(f===1)return q.num(`Hvor mange timer er der i ${a} døgn?`,a*24,{skill:'tid',hint:'Uret går to gange rundt på et døgn. Der er 12 timer i hver omgang.'});
  if(f===2)return q.num(`Hvor mange minutter er der i ${a===1?'1 time':a+' timer'}?`,a*60,{skill:'tid',hint:'Fra et tal til det næste på uret er der 5 minutter. Tæl hele vejen rundt.'});
  return q.num(`Hvor mange måneder er der i ${a} år?`,a*12,{skill:'tid',hint:'Sig månederne fra januar til december, og tæl dem.'});
});
/* Hvor længe varer det? Korte tider i kvarterer og hele eller halve timer */
const pauseTid=nm('pauseTid',(L)=>{
  const h=rnd(8,13),a=pick([0,15,30]),d=pick(a===30?[15,30]:a===15?[15,30]:[15,30,45]),t=(x)=>`${Math.floor(x/60)}:${String(x%60).padStart(2,'0')}`,s=h*60+a;
  return q.num(`Pausen starter klokken ${t(s)} og slutter klokken ${t(s+d)}. Hvor mange minutter varer pausen?`,d,{suffix:'min.',skill:'tid',hint:'Tæl 15 minutter frem ad gangen, til pausen er slut.'});
});
const turTid=nm('turTid',(L)=>{
  const h=rnd(7,14),d=rnd(2,L===1?3:5),m=L===1?0:pick([0,30]),t=x=>`${x}:${m?'30':'00'}`,v=pick(['Turen','Festen','Filmen'].slice(0,d>3?2:3));
  return q.num(`${v} starter klokken ${t(h)} og slutter klokken ${t(h+d)}. Hvor mange timer varer ${v.toLowerCase()}?`,d,{suffix:'timer',skill:'tid',hint:`Tæl én time frem ad gangen fra klokken ${t(h)}.`});
});
const aarstidBank=mcb('aarstidBank',[
  [1,'Hvilken årstid er det, når blade falder af træerne? 🍂','Efterår',['Forår','Sommer','Vinter'],'Det er, når det er blevet køligere efter sommeren.'],
  [1,'Hvilken årstid er det, når sneen ligger? ❄️','Vinter',['Sommer','Efterår','Forår'],'Det er den koldeste tid.'],
  [1,'Hvilken årstid er det, når vi bader i havet? ☀️','Sommer',['Vinter','Efterår','Forår'],'Det er den varmeste tid.'],
  [1,'Hvilken årstid er det, når blomsterne springer ud? 🌷','Forår',['Efterår','Vinter','Sommer'],'Det er, når det bliver varmere igen.'],
  [2,'Hvilken årstid kommer efter vinteren?','Forår',['Sommer','Efterår','Vinter'],'Tænk på årets rækkefølge.'],
  [2,'Hvilken årstid er juli i?','Sommer',['Vinter','Forår','Efterår'],'Tænk på sommerferien.'],
  [2,'Hvilken årstid er december i?','Vinter',['Sommer','Efterår','Forår'],'Julen er i den.'],
  [3,'Hvor mange årstider er der?','Fire',['Tre','Fem','Seks'],'Sig årstiderne højt, og tæl dem på fingrene.'],
  [3,'Hvilken årstid ligger lige før efteråret?','Sommer',['Vinter','Forår','Nytår'],'Sig årstiderne i rækkefølge.'],
]);
const vejrBank=mcb('vejrBank',[
  [1,'Hvad tager du på, når det regner?','Regnjakke',['Badebukser','Solbriller','Sandaler'],'Hvad holder dig tør?'],
  [1,'Hvad tager du på, når det sner?','Varme støvler',['Shorts','Badebukser','Solhat'],'Hvad holder fødderne varme?'],
  [2,'Hvilket vejr passer til sommer?','Sol og varme',['Is og sne','Hård frost','Storm og sne'],'Tænk på, hvornår du kan bade.'],
  [2,'Hvad viser et termometer?','Hvor varmt eller koldt det er',['Hvad klokken er','Hvor tung noget er','Hvor langt noget er'],'Det bruges til at måle grader.'],
  [3,'Hvad sker der med dagene om vinteren?','De bliver korte og mørke',['De bliver lange og lyse','De bliver varme','De forsvinder'],'Hvornår bliver det mørkt om vinteren?'],
]);

side2(null,'k1','Klokken: hele timer','Klokken: hele og halve timer','tid',
  [[klokHel,1,3,5],[timeEfter,1,2,5],[digitalB,1,3,5],[dagBank,1,1,5]],
  [[klokAlle,1,3,5],[digitalA,1,3,5],[timeFoer,2,3,5],[halvTid,1,2,5]]);
side2('m1_kh','k2','Hele og halve timer','Kvart over og kvart i','tid',
  [[G.klokHalv,1,3,5],[digitalB,2,3,5],[timeFoer,1,2,5],[halvTid,1,2,5]],
  [[klokKvart,1,3,5],[klokMinut5,1,1,5],[digitalA,2,3,5],[timeEfter,3,3,5]]);
side2(null,'k3','Det digitale ur','Digitalt ur og analogt ur','tid',
  [[digitalB,1,3,5],[klokHel,2,3,5],[G.klokHalv,2,2,5],[timeEfter,2,3,5]],
  [[digitalA,2,3,5],[klokKvart,2,3,5],[klokMinut5,2,3,5],[turTid,1,2,5]]);
side2(null,'k4','Dagens gang','Før, efter og hvor lang tid','tid',
  [[dagBank,1,3,5],[foerEfterBank,1,2,5],[G.varighed,1,1,5],[tidEnhed,1,2,5]],
  [[foerEfterBank,3,3,5],[pauseTid,2,2,5],[tidEnhed,3,3,5],[turTid,3,3,5]]);
side2(null,'k5','Ugens dage','Ugen og dagene','tid',
  [[ugedag,1,2,5],[ugeBank,1,2,5],[G.kalender,1,1,5],[datoGen,1,1,5]],
  [[ugedag,3,3,5],[ugeBank,3,3,5],[datoGen,2,2,5],[datoUge,1,3,5]]);
side2('m1_ka','k6','Ugedage og måneder','Måneder og årets gang','tid',
  [[maanedGen,1,2,5],[aarBank,1,2,5],[G.kalender,1,2,5],[ugedag,1,1,5]],
  [[maanedGen,3,3,5],[aarBank,3,3,5],[tidTal,1,3,5],[datoUge,2,3,5]]);
side2('m1_ku','k7','Kalenderen','Kalenderen: datoer og uger','tid',
  [[G.kalenderLaes,1,2,5],[datoGen,1,2,5],[datoUge,1,1,5],[ugeBank,1,1,5]],
  [[G.kalenderLaes,3,3,5],[datoGen,2,2,5],[datoUge,3,3,5],[aarBank,2,3,5]]);
side2(null,'k8','Årstiderne','Årstider og vejr','tid',
  [[G.aarstid,1,2,5],[aarstidBank,1,2,5],[vejrBank,1,2,5],[maanedGen,1,1,5]],
  [[aarstidBank,3,3,5],[vejrBank,3,3,5],[aarBank,1,2,5],[maanedGen,2,2,5]]);

/* ===================== Del 8: Penge ===================== */
const poseM=(pool,k)=>fi(k).map(()=>pick(pool));
/* Fjern mønter, til beløbet er til at tælle i 1. klasse */
const hoejst=(l,mx)=>{l=l.slice().sort((a,b)=>a-b);while(l.length>2&&l.reduce((a,b)=>a+b,0)>mx)l.pop();return l};
const moentTael=(name,pools,cnt,mx)=>nm(name,(L)=>{
  const l=hoejst(poseM(pools[Math.min(L,pools.length)-1],rnd(cnt[0],cnt[1]+L-1)),mx[L-1]),s=l.reduce((a,b)=>a+b,0);
  return q.num('Hvor mange kroner er der i alt?',s,{visual:art.money(l),suffix:'kr.',skill:'penge',hint:!l.every(v=>v===l[0])?'Tæl de største først. Tæl så videre med de mindre.':l[0]===1?'Hver mønt er 1 krone. Tæl mønterne.':`Hver ${l[0]>=50?'seddel':'mønt'} er ${l[0]} kroner. Tæl i spring på ${l[0]}.`});
});
const moentTaelB=moentTael('moentTaelB',[[1,2],[1,2,5],[1,2,5,10]],[2,4],[10,20,30]);
const moentTaelA=moentTael('moentTaelA',[[1,2,5,10],[2,5,10,20],[5,10,20,50]],[4,6],[30,50,100]);
const moentVal=mcb('moentVal',[
  [1,'Hvilken mønt er lige så meget værd som fem 1-kroner?','5-krone',['2-krone','10-krone','20-krone'],'Tæl de fem 1-kroner. Find mønten med det tal.'],
  [1,'Hvilken mønt er mest værd?','20-krone',['2-krone','5-krone','1-krone'],'Se på tallet på hver mønt.'],
  [1,'Hvilken mønt er mindst værd?','1-krone',['2-krone','5-krone','10-krone'],'Se på tallet på hver mønt.'],
  [2,'Hvor mange 1-kroner er to 2-kroner værd?','4',['2','3','5'],'Læg de to 2-kroner sammen.'],
  [2,'Hvor mange 2-kroner skal der til for at få 10 kr.?','5',['2','10','4'],'Tæl i spring på to.'],
  [2,'Hvor mange 5-kroner skal der til for at få 10 kr.?','2',['5','1','10'],'Tæl i spring på fem.'],
  [3,'Hvilken mønt har et hul i midten?','5-krone',['10-krone','20-krone','50-øre'],'Se på mønterne i din pung.'],
  [3,'Hvor mange 10-kroner skal der til for at få 50 kr.?','5',['2','10','4'],'Tæl i tiere.'],
]);
const moentAntal=nm('moentAntal',(L)=>{
  const c=pick(L===1?[2,5]:[2,5,10]),k=rnd(2,L===1?4:6);
  return q.num(`Hvor mange kroner er ${k} stk. ${c}-kroner?`,c*k,{visual:art.money(fi(k).map(()=>c)),suffix:'kr.',skill:'penge',hint:`Tæl i spring på ${c}. Løft en finger for hver mønt.`});
});
const giverBeloeb=nm('giverBeloeb',(L)=>{
  const mx=L===1?10:L===2?15:25,target=rnd(5,mx),combos=[[5,2],[5,1,1],[2,2,2],[10,5],[10,2],[5,5],[5,2,2],[10,10],[10,5,2],[10,1],[2,2,1]];
  const sum=c=>c.reduce((a,b)=>a+b,0),good=combos.filter(c=>sum(c)===target),all=combos.filter(c=>sum(c)!==target);
  if(!good.length)return giverBeloeb(L);
  const txt=c=>c.join(' + ');
  return q.mc(`Hvilke mønter giver ${target} kr.?`,txt(pick(good)),sample(all,3).map(txt),{skill:'penge',hint:'Læg tallene sammen for hver mulighed.'});
});
const sedleBank=mcb('sedleBank',[
  [1,'Hvilken seddel er mest værd?','500 kr.',['50 kr.','100 kr.','200 kr.'],'Se på tallet på sedlen.'],
  [1,'Hvilken seddel er mindst værd?','50 kr.',['100 kr.','200 kr.','500 kr.'],'Se på tallet på sedlen.'],
  [1,'Hvilken seddel er mere værd end 50 kr. og mindre værd end 200 kr.?','100 kr.',['50 kr.','200 kr.','500 kr.'],'Stil sedlerne i rækkefølge efter tallene.'],
  [2,'Hvor mange 10-kroner er en 50-kroneseddel værd?','5',['2','10','4'],'Tæl i tiere: 10, 20, 30 …'],
  [2,'Hvor mange 50-kronesedler er en 100-kroneseddel værd?','2',['5','10','1'],'Tæl halvtreds ad gangen.'],
  [2,'Du har en 20-krone og en 10-krone. Hvor meget har du?','30 kr.',['20 kr.','10 kr.','40 kr.'],'Læg tallene sammen.'],
  [3,'Du har to 50-kronesedler. Hvor meget har du?','100 kr.',['50 kr.','200 kr.','150 kr.'],'Læg dem sammen.'],
  [3,'Du har en 100-kroneseddel og en 10-krone. Hvor meget har du?','110 kr.',['100 kr.','101 kr.','200 kr.'],'Læg 10 til 100.'],
  [3,'Du har en 100-kroneseddel og en 50-kroneseddel. Hvor meget har du?','150 kr.',['100 kr.','50 kr.','200 kr.'],'Læg hundrede og halvtreds sammen.'],
]);
const sedleTael=nm('sedleTael',(L)=>{
  /* Mindst én seddel, og højst 100 kr. (trin 3: 120 kr.) */
  const l=L===3?pick([[100,...pick([[5],[10],[20],[10,5],[10,10]])],[50,50,...pick([[5],[10],[20],[10,5],[10,10]])],[50,...pick([[20,5],[20,10,5],[20,20,5],[20,20,10],[20,10,10,5],[20,20,20]])]]):[50,...pick(L===1?[[10],[20],[10,10],[10,20]]:[[50],[10,20],[20,20],[10,10,10],[10,10,20],[20,20,10]])],s=l.reduce((a,b)=>a+b,0);
  return q.num('Hvor mange kroner er der i alt?',s,{suffix:'kr.',skill:'penge',visual:art.money(l),hint:`Start med ${l[1]===50?'sedlerne':'sedlen'}. ${L<3&&l[1]===50?'Læg de to sedler sammen.':L===3?'Læg så mønterne til, den største først.':'Tæl så videre i tiere.'}`});
});
const VAR1=[['en is 🍦',8],['en bold ⚽',12],['et tegneserieblad 📖',10],['en kage 🍰',15],['en lille bil 🚗',7],['en blyant ✏️',3],['et æble 🍎',4],['en bog 📕',18],['en ballon 🎈',5],['en saftevand 🧃',6]];
const prisHist=nm('prisHist',(L)=>{
  const [v,p]=pick(VAR1.filter(x=>x[1]<=(L===1?10:20))),pay=pick([10,20].filter(x=>x>p)),[nv]=navne(1);
  return q.num(`${cap(v)} koster ${p} kr. ${nv} betaler med ${pay} kr. Hvor mange kroner får ${nv} tilbage?`,pay-p,{suffix:'kr.',skill:'minus',hint:'Tæl op fra prisen til det beløb, der betales med.'});
});
const prisSammen=nm('prisSammen',(L)=>{
  const [a,b]=sample(VAR1.filter(x=>x[1]<=(L===1?8:15)),2);
  return q.num(`${cap(a[0])} koster ${a[1]} kr., og ${b[0]} koster ${b[1]} kr. Hvor mange kroner koster de to ting tilsammen?`,a[1]+b[1],{suffix:'kr.',skill:'plus',hint:'Læg de to priser sammen.'});
});
const prisFlere=nm('prisFlere',(L)=>{
  const [a,p]=pick(VAR1.filter(x=>x[1]<=(L===1?5:L===2?8:10))),k=rnd(2,Math.max(2,Math.min(L===1?3:5,Math.floor((L===1?15:L===2?20:30)/p))));
  return q.num(`${cap(a)} koster ${p} kr. Hvad koster ${k} stk.?`,p*k,{suffix:'kr.',skill:'gd',hint:'Skriv prisen én gang for hver ting, og læg tallene sammen.'});
});
const billigst=nm('billigst',(L)=>{
  const k=L===1?2:3,its=sample(VAR1,k),most=Math.random()<.5,sorted=its.slice().sort((a,b)=>a[1]-b[1]),r=most?sorted[k-1]:sorted[0];
  if(its.some((x,i)=>its.some((y,j)=>i!==j&&x[1]===y[1])))return billigst(L);
  return q.mc(`Hvad er ${most?'<b>dyrest</b>':'<b>billigst</b>'}?`,r[0],its.filter(x=>x!==r).map(x=>x[0]),{count:k,visual:`<table class="tb">${its.map(x=>`<tr><td>${x[0]}</td><td>${x[1]} kr.</td></tr>`).join('')}</table>`,skill:'penge',hint:'Sammenlign priserne. Hvilket tal er '+(most?'størst':'mindst')+'?'});
});
const nokPenge=nm('nokPenge',(L)=>{
  const have=rnd(5,L===1?15:30),pr=have+pick([-4,-2,-1,1,2,4]),[v]=pick(VAR1);if(pr<1)return nokPenge(L);
  return jn(`Du har ${have} kr. ${cap(v)} koster ${pr} kr. Har du nok penge?`,have>=pr,{skill:'penge',hint:'Sammenlign de to tal. Er dine penge mindst lige så mange som prisen?'});
});
const sparOp=nm('sparOp',(L)=>{
  const have=rnd(3,L===1?12:20),pr=have+rnd(2,L===1?8:15),[v]=pick(VAR1);
  return q.num(`Du har ${have} kr. og vil købe ${v} til ${pr} kr. Hvor mange kroner mangler du?`,pr-have,{suffix:'kr.',skill:'minus',hint:'Hvor langt er der fra det, du har, op til prisen?'});
});
const lommepenge=nm('lommepenge',(L)=>{
  const w=L===1?rnd(2,5):pick([2,5,10]),k=rnd(2,L===1?4:5),[nv]=navne(1);
  return q.num(`${nv} får ${w} kr. i lommepenge hver uge. Hvor mange kroner har ${nv} fået efter ${k} uger?`,w*k,{suffix:'kr.',skill:'gd',hint:'Skriv beløbet én gang for hver uge, og læg tallene sammen.'});
});
const bytBank=mcb('bytBank',[
  [1,'Du har en 10-krone. Hvor mange 5-kroner kan du bytte den til?','2',['1','5','10'],'Tæl i spring på fem til du når 10.'],
  [1,'Du har en 5-krone og en 1-krone. Hvor mange 1-kroner er det det samme som?','6',['5','2','7'],'Læg de to mønter sammen.'],
  [2,'Du har en 20-krone. Hvor mange 10-kroner kan du bytte den til?','2',['1','5','10'],'Tæl i tiere.'],
  [2,'Du har to 5-kroner. Hvilken mønt har samme værdi?','10-krone',['2-krone','20-krone','1-krone'],'Læg de to 5-kroner sammen.'],
  [2,'Hvilke mønter giver <b>ikke</b> 10 kr.?','5 + 2 + 2',['5 + 5','10','2 + 2 + 2 + 2 + 2'],'Regn dem hver især ud.'],
  [3,'Du vil bytte en 50-kroneseddel til 10-kroner. Hvor mange får du?','5',['2','10','4'],'Tæl i tiere til 50.'],
  [3,'Du har en 20-krone og køber noget til 13 kr. Hvilke mønter kan du få tilbage?','5 + 2',['10 + 5','5 + 5','2 + 2'],'Hvor mange kroner skal du have tilbage?'],
]);
const byttepengeB=nm('byttepengeB',(L)=>G.byttepenge(Math.min(L,2)));
const pengeBlandet=mcb('pengeBlandet',[
  [1,'Hvad bruger du penge til?','At købe ting',['At måle længde','At veje mel','At se tiden'],'Tænk på en butik.'],
  [1,'Hvad kalder vi pengene, du får tilbage?','Byttepenge',['Lommepenge','Gaver','Gebyr'],'Det er pengene, du ikke har brugt.'],
  [2,'Du har 20 kr. og bruger 6 kr. Hvor mange kroner har du tilbage?','14 kr.',['26 kr.','16 kr.','12 kr.'],'Træk fra.'],
  [2,'Du får 5 kr. af mormor og 5 kr. af morfar. Hvor mange kroner er det?','10 kr.',['5 kr.','15 kr.','25 kr.'],'Læg de to beløb sammen.'],
  [3,'Du sparer 5 kr. hver uge. Hvor mange kroner har du efter 4 uger?','20 kr.',['9 kr.','25 kr.','10 kr.'],'Tæl i spring på fem.'],
]);

side2('m1_pe','p1','Tæl penge','Tæl penge','penge',
  [[G.penge0,1,2,5],[moentTaelB,1,3,5],[moentAntal,1,2,5],[moentVal,1,2,5]],
  [[G.taelPenge,1,2,5],[moentTaelA,1,3,5],[moentAntal,3,3,5],[moentVal,3,3,5]]);
side2(null,'p2','Mønter og værdi','Mønter: hvilke og hvor mange','penge',
  [[moentVal,1,3,5],[giverBeloeb,1,2,5],[moentAntal,1,3,5],[G.penge0,2,2,5]],
  [[giverBeloeb,3,3,5],[moentTaelA,2,3,5],[bytBank,1,3,5],[sedleTael,1,2,5]]);
side2(null,'p3','Sedler','Sedler og mønter til 100','penge',
  [[sedleBank,1,2,5],[sedleTael,1,2,5],[moentVal,3,3,5],[G.penge0,1,1,5]],
  [[sedleBank,3,3,5],[sedleTael,3,3,5],[moentTaelA,3,3,5],[bytBank,3,3,5]]);
side2(null,'p4','Hvad koster det?','Priser og regning','penge',
  [[prisSammen,1,2,5],[billigst,1,2,5],[prisFlere,1,2,5],[prisHist,1,1,5]],
  [[prisSammen,3,3,5],[billigst,3,3,5],[prisFlere,3,3,5],[prisHist,3,3,5]]);
side2(null,'p5','Har jeg nok?','Spar op','penge',
  [[nokPenge,1,2,5],[sparOp,1,2,5],[prisSammen,1,1,5],[lommepenge,1,2,5]],
  [[nokPenge,3,3,5],[sparOp,3,3,5],[lommepenge,3,3,5],[pengeBlandet,3,3,5]]);
side2(null,'p6','Byt penge','Byttepenge','penge',
  [[bytBank,1,2,5],[byttepengeB,1,2,5],[prisHist,1,2,5],[pengeBlandet,1,2,5]],
  [[G.byttepenge,2,2,5],[bytBank,3,3,5],[prisHist,3,3,5],[giverBeloeb,3,3,5]]);
side2(null,'p7','Regnehistorier med penge','Penge og flere trin','penge',
  [[prisHist,1,3,5],[prisFlere,1,3,5],[lommepenge,1,3,5],[histTiere,1,1,5]],
  [[histTiere,1,3,5],[sparOp,2,3,5],[prisSammen,2,3,5],[lommepenge,2,3,5]]);
side2(null,'p8','Penge: blandet','Penge: blandet','penge',
  [[pengeBlandet,1,2,5],[moentTaelB,2,3,5],[nokPenge,1,3,5],[billigst,1,3,5]],
  [[pengeBlandet,3,3,5],[moentTaelA,3,3,5],[nokPenge,3,3,5],[billigst,3,3,5]]);

/* ===================== Del 9: Data og chance ===================== */
const KAT=[['Æble',['Æble','Banan','Pære','Appelsin']],['Hund',['Hund','Kat','Kanin','Fisk']],['Rød',['Rød','Blå','Grøn','Gul']],['Fodbold',['Fodbold','Svømning','Dans','Tegning']],['Is',['Is','Pizza','Pandekager','Boller']]];
/* Fjern fra det største tal, til summen kan regnes i 1. klasse */
const kapSum=(v,mx)=>{v=v.slice();while(v.reduce((a,b)=>a+b,0)>mx)v[v.indexOf(Math.max(...v))]--;return v};
/* Søjlediagram, der kan aflæses på en streg: én streg for hver 1. Er navnet en farve, har søjlen den farve; ellers er alle blå */
const SFARVE={'Rød':'#e3402f','Blå':'#3f6fe0','Grøn':'#2ea56a','Gul':'#ffc933'};
const soejler=(lab,v)=>{const W=320,base=172,mx=Math.max(...v),s=Math.min(26,150/mx),bw=(W-60)/lab.length,hv=mx>10?2:1;let b='';
  for(let i=0;i<=mx;i++){const y=(base-i*s).toFixed(1);b+=`<line x1="40" y1="${y}" x2="${W-6}" y2="${y}" stroke="${i%hv?'#22402a26':'#22402a59'}" stroke-width="1"/>`;if(i%hv===0)b+=`<text x="34" y="${(+y+4.5).toFixed(1)}" text-anchor="end" font-size="13" font-weight="600" fill="#22402a">${i}</text>`}
  lab.forEach((l,i)=>{const x=44+i*bw,h=v[i]*s;b+=`<rect x="${(x+bw*.18).toFixed(1)}" y="${(base-h).toFixed(1)}" width="${(bw*.64).toFixed(1)}" height="${h.toFixed(1)}" fill="${SFARVE[l]||'#3f6fe0'}" stroke="#22402a" stroke-width="1.5"/><text x="${(x+bw/2).toFixed(1)}" y="${base+20}" text-anchor="middle" font-size="${lab.length>3&&lab.some(z=>z.length>6)?11:14}" font-weight="700" fill="#22402a">${l}</text>`});
  return svg(W,200,b,'bars')};
const tallyTael=nm('tallyTael',(L)=>{
  const n=rnd(2,L===1?9:L===2?15:24);
  return q.num(`Hvor mange tællestreger er der i alt?${n>5?' Fem streger er et bundt.':''}`,n,{visual:tally(n),skill:'data',hint:n>5?'Tæl bundterne á fem først. Tæl så de enkelte streger.':`Peg på hver streg, mens du tæller.${n===5?' Husk stregen på tværs.':''}`});
});
const tallyVaelg=nm('tallyVaelg',(L)=>{
  const n=rnd(3,L===1?9:15),w=uniq([n+1,n-1,n+5,n-5].filter(v=>v>0&&v!==n)).slice(0,3);
  return q.mc(`Find tællestregerne, der viser ${n}`,tally(n),w.map(tally),{art:true,skill:'data',hint:'Tæl bundterne á fem, og læg de enkelte streger til.'});
});
const tallyHist=nm('tallyHist',(L)=>{
  const [a,b,c]=sample(KAT[rnd(0,4)][1],3),[va,vb,vc]=kapSum([0,0,0].map(()=>rnd(2,L===1?6:12)),L===1?15:L===2?20:30),f=rnd(0,2);
  const tbl=`<table class="tb">${[[a,va],[b,vb],[c,vc]].map(([x,v])=>`<tr><td>${x}</td><td>${tally(v)}</td></tr>`).join('')}</table>`;
  if(f===0)return q.num(`Hvor mange stemte på <b>${a.toLowerCase()}</b>?`,va,{visual:tbl,skill:'data',hint:va>5?'Tæl bundterne á fem, og læg de enkelte streger til.':`Peg på hver streg, mens du tæller.${va===5?' Husk stregen på tværs.':''}`});
  if(f===1)return q.num('Hvor mange stemmer er der i alt?',va+vb+vc,{visual:tbl,skill:'data',hint:'Find antallet i hver række, og læg dem sammen.'});
  const mx=Math.max(va,vb,vc),w=[[a,va],[b,vb],[c,vc]].filter(x=>x[1]===mx);
  if(w.length>1)return tallyHist(L);
  return q.mc('Hvad fik flest stemmer?',w[0][0],[a,b,c].filter(x=>x!==w[0][0]),{count:3,visual:tbl,skill:'data',hint:'Find den række, der har flest streger.'});
});
const tabelLaes=(name,mx,kinds,smx)=>nm(name,(L)=>{
  const m=mx[Math.min(L,mx.length)-1],lab=sample(pick(KAT)[1],L===1?3:4),v=kapSum(lab.map(()=>rnd(1,m)),smx[L-1]),k=pick(kinds),lb=i=>lab[i].toLowerCase();
  const tbl=`<table class="tb">${lab.map((x,i)=>`<tr><td>${x}</td><td>${v[i]}</td></tr>`).join('')}</table>`,i=rnd(0,lab.length-1),mxv=Math.max(...v),mnv=Math.min(...v),om=()=>tabelLaes(name,mx,kinds,smx)(L);
  if(k==='antal')return q.num(`Tabellen viser, hvor mange børn der vælger hvad. Hvor mange vælger <b>${lb(i)}</b>?`,v[i],{visual:tbl,skill:'data',hint:'Find rækken med navnet, og læs tallet.'});
  if(k==='sum')return q.num('Hvor mange børn er der i alt i tabellen?',v.reduce((a,b)=>a+b,0),{visual:tbl,skill:'plus',hint:'Læg alle tallene sammen.'});
  if(k==='flest'||k==='faerrest'){const t=k==='flest'?mxv:mnv;if(v.filter(x=>x===t).length>1)return om();const r=lab[v.indexOf(t)];return q.mc(`Hvad vælger ${k==='flest'?'flest':'færrest'} børn?`,r,lab.filter(x=>x!==r),{count:lab.length,visual:tbl,skill:'data',hint:`Find det ${k==='flest'?'største':'mindste'} tal.`})}
  const j=(i+1)%lab.length;if(v[i]===v[j])return om();
  const big=v[i]>v[j]?i:j,sm=big===i?j:i;return q.num(`Hvor mange flere vælger ${lb(big)} end ${lb(sm)}?`,v[big]-v[sm],{visual:tbl,skill:'minus',hint:`Find tallet ud for ${lb(big)} og tallet ud for ${lb(sm)}. Træk det mindste af dem fra det største.`});
});
const tabelB=tabelLaes('tabelB',[6,9,10],['antal','sum','flest','faerrest'],[12,20,20]);
const tabelA=tabelLaes('tabelA',[10,14,20],['antal','sum','flest','forskel','faerrest'],[20,30,40]);
const soejleLaes=(name,mx,kinds,smx)=>nm(name,(L)=>{
  const m=mx[Math.min(L,mx.length)-1],lab=sample(pick(KAT)[1],L===1?3:4),v=kapSum(lab.map(()=>rnd(1,m)),smx[L-1]),k=pick(kinds),i=rnd(0,lab.length-1),lb=i=>lab[i].toLowerCase();
  const o={visual:soejler(lab,v),skill:'data'},om=()=>soejleLaes(name,mx,kinds,smx)(L);
  if(k==='antal')return q.num(`Hvor mange børn vælger <b>${lb(i)}</b>?`,v[i],Object.assign(o,{hint:'Følg toppen af søjlen ind til tallene til venstre.'}));
  if(k==='sum')return q.num('Hvor mange børn er der i alt?',v.reduce((a,b)=>a+b,0),Object.assign(o,{hint:'Læs hver søjle, og læg tallene sammen.',skill:'plus'}));
  if(k==='flest'){const t=Math.max(...v);if(v.filter(x=>x===t).length>1)return om();const r=lab[v.indexOf(t)];return q.mc('Hvad vælger flest børn?',r,lab.filter(x=>x!==r),Object.assign(o,{count:lab.length,hint:'Den højeste søjle har flest.'}))}
  if(k==='faerrest'){const t=Math.min(...v);if(v.filter(x=>x===t).length>1)return om();const r=lab[v.indexOf(t)];return q.mc('Hvad vælger færrest børn?',r,lab.filter(x=>x!==r),Object.assign(o,{count:lab.length,hint:'Den laveste søjle har færrest.'}))}
  const j=(i+1)%lab.length;if(v[i]===v[j])return om();
  const big=v[i]>v[j]?i:j,sm=big===i?j:i;return q.num(`Hvor mange flere vælger ${lb(big)} end ${lb(sm)}?`,v[big]-v[sm],Object.assign(o,{skill:'minus',hint:'Læs de to søjler, og træk det mindste tal fra det største.'}));
});
const soejleB=soejleLaes('soejleB',[6,8,10],['antal','flest','faerrest','sum'],[12,20,20]);
const soejleA=soejleLaes('soejleA',[8,12,16],['antal','sum','forskel','flest','faerrest'],[20,30,40]);
const pikto=(name,per,mx)=>nm(name,(L)=>{
  const [e,pl]=pick(OBJ),m=mx[Math.min(L,mx.length)-1],k=rnd(2,m),other=sample(OBJ.filter(x=>x[0]!==e),1)[0],k2=rnd(2,m);
  const row=(em,n)=>`<tr><td>${em}</td><td>${ent(em,n)}</td></tr>`;
  const vis=`<div>Hvert billede står for ${per}.</div><table class="tb">${row(e,k)}${row(other[0],k2)}</table>`,f=rnd(0,2);
  if(f===0)return q.num(`Hvor mange ${pl} er der?`,k*per,{visual:vis,skill:'data',hint:per===1?'Tæl billederne ét ad gangen.':`Peg på ét billede ad gangen, og tæl i spring på ${per}.`});
  if(f===1)return q.num(`Hvor mange ${other[1]} er der?`,k2*per,{visual:vis,skill:'data',hint:per===1?'Tæl billederne ét ad gangen.':`Peg på ét billede ad gangen, og tæl i spring på ${per}.`});
  return q.num(`Hvor mange er der af begge dele i alt?`,(k+k2)*per,{visual:vis,skill:'plus',hint:per===1?'Tæl billederne ét ad gangen.':`Peg på ét billede ad gangen, og tæl i spring på ${per}.`});
});
const pikto1=pikto('pikto1',1,[5,7,9]),pikto2=pikto('pikto2',2,[3,5,8]),pikto5=pikto('pikto5',5,[3,4,5]);
/* Dyr i haven: samme slags diagram som den fælles opgave, men med dyrene i flertal, en streg for hver 1 og mindre summer */
const HAVE=[['Ræv','ræve'],['Hare','harer'],['Egern','egern'],['Mus','mus'],['Ugle','ugler'],['Bi','bier']];
const dyrDiagram=(name,k,mx,smx,forsk)=>nm(name,(L)=>{
  const d=sample(HAVE,k),v=kapSum(d.map(()=>rnd(1,mx[L-1])),smx[L-1]),f=rnd(0,forsk?3:2),i=rnd(0,k-1),o={visual:soejler(d.map(x=>x[0]),v),skill:'data'};
  if(f===0)return q.num(`Diagrammet viser dyr i haven. Hvor mange <b>${d[i][1]}</b> er der?`,v[i],Object.assign(o,{hint:'Følg toppen af søjlen ind til tallene til venstre.'}));
  if(f===1)return q.num('Diagrammet viser dyr i haven. Hvor mange dyr er der i alt?',v.reduce((a,b)=>a+b,0),Object.assign(o,{skill:'plus',hint:'Læs hver søjle, og læg tallene sammen.'}));
  if(f===2){const t=Math.max(...v);if(v.filter(x=>x===t).length>1)return dyrDiagram(name,k,mx,smx,forsk)(L);const w=v.indexOf(t);return q.mc('Hvilke dyr er der flest af i haven?',cap(d[w][1]),d.filter((_,j)=>j!==w).map(x=>cap(x[1])),Object.assign(o,{count:k,hint:'Find den højeste søjle.'}))}
  const j=(i+1)%k;if(v[i]===v[j])return dyrDiagram(name,k,mx,smx,forsk)(L);const b=v[i]>v[j]?i:j,s=b===i?j:i;
  return q.num(`Hvor mange flere <b>${d[b][1]}</b> end <b>${d[s][1]}</b> er der?`,v[b]-v[s],Object.assign(o,{skill:'minus',hint:'Læs de to søjler, og træk det mindste tal fra det største.'}));
});
const diagramB=dyrDiagram('diagramB',3,[6,8,8],[12,15,15],false),diagramA=dyrDiagram('diagramA',4,[8,10,12],[20,25,30],true);
const chanceOrd=mcb('chanceOrd',[
  [1,'Solen står op i morgen. Er det sikkert, muligt eller umuligt?','Sikkert',['Muligt','Umuligt'],'Sker det altid, nogle gange eller aldrig?',{count:3}],
  [1,'En terning viser tallet 7. Er det sikkert, muligt eller umuligt?','Umuligt',['Muligt','Sikkert'],'Se på tallene på en terning.',{count:3}],
  [1,'Det regner i morgen. Er det sikkert, muligt eller umuligt?','Muligt',['Sikkert','Umuligt'],'Kan det ske, men behøver ikke ske?',{count:3}],
  [1,'Du slår plat eller krone. Er det sikkert, muligt eller umuligt at få plat?','Muligt',['Sikkert','Umuligt'],'Der er to sider på en mønt.',{count:3}],
  [2,'Du kan flyve uden hjælp. Er det sikkert, muligt eller umuligt?','Umuligt',['Muligt','Sikkert'],'Kan mennesker flyve af sig selv?',{count:3}],
  [2,'Du bliver ét år ældre på din næste fødselsdag. Er det sikkert, muligt eller umuligt?','Sikkert',['Muligt','Umuligt'],'Sker det hvert år?',{count:3}],
  [2,'Du slår en 6\'er med en terning. Er det sikkert, muligt eller umuligt?','Muligt',['Sikkert','Umuligt'],'Der er seks sider, og én af dem er 6.',{count:3}],
  [3,'Du trækker en blå kugle fra en pose med kun røde kugler. Er det sikkert, muligt eller umuligt?','Umuligt',['Muligt','Sikkert'],'Er der nogen blå i posen?',{count:3}],
  [3,'Du trækker en rød kugle fra en pose med kun røde kugler. Er det sikkert, muligt eller umuligt?','Sikkert',['Muligt','Umuligt'],'Er der andre farver i posen?',{count:3}],
]);
const chanceSand=nm('chanceSand',(L)=>{
  const [a,b,c]=sample(FARVE_,3),f=L===1?rnd(0,1):L===2?rnd(0,3):rnd(2,5),N=(n,x)=>`${n} ${n===1?x[1]:x[2]}`,C=x=>cap(x[1]),o=(n,h)=>({count:n,skill:'data',hint:h});
  if(f<2){const s=rnd(1,2),m=rnd(s+2,7),p=shuffle([[m,a],[s,b]]),mest=f===0;
    return q.mc(`En pose har ${N(p[0][0],p[0][1])} og ${N(p[1][0],p[1][1])} ${p[1][0]===1?'kugle':'kugler'}. Du trækker én kugle uden at kigge. Hvilken farve er <b>${mest?'mest':'mindst'} sandsynlig</b>?`,C(mest?a:b),[C(mest?b:a)],o(2,`Hvilken farve er der ${mest?'flest':'færrest'} af?`))}
  if(f===2){const m=rnd(2,5),lige=Math.random()<.5,m2=lige?m:m+pick([1,2]),p=shuffle([[m,a],[m2,b]]),sv=lige?'Lige sandsynligt':`${C(b)} er mere sandsynlig`;
    return q.mc(`En pose har ${N(p[0][0],p[0][1])} og ${N(p[1][0],p[1][1])} kugler. Er det mere sandsynligt at få ${p[0][1][1]} eller ${p[1][1][1]}?`,sv,['Lige sandsynligt',`${C(a)} er mere sandsynlig`,`${C(b)} er mere sandsynlig`].filter(x=>x!==sv),o(3,'Sammenlign, hvor mange kugler der er af hver farve.'))}
  if(f===3){const n=pick([4,6,8]),s=rnd(1,n/2-1),p=shuffle([[n-s,a],[s,b]]),F={'rød':'rødt','blå':'blåt','grøn':'grønt','gul':'gult'},er=([k,x])=>k===1?`1 er ${F[x[1]]}`:`${k} er ${x[2]}`;
    return q.mc(`Et lykkehjul har ${n} lige store felter: ${er(p[0])}, og ${er(p[1])}. Hvilken farve lander hjulet oftest på?`,C(a),[C(b)],o(2,'Hvilken farve har flest felter?'))}
  if(f===4){const s=rnd(1,2),s2=rnd(1,3),m=rnd(4,6),p=shuffle([[m,a],[s,b],[s2,c]]);
    return q.mc(`En pose har ${N(...p[0])}, ${N(...p[1])} og ${N(...p[2])} ${p[2][0]===1?'kugle':'kugler'}. Hvilken farve er mest sandsynlig?`,C(a),[C(b),C(c)],o(3,'Tæl hver farve. Hvilken er der flest af?'))}
  const m=rnd(1,4),ens=Math.random()<.5;if(!ens)return q.mc(`En pose har ${N(m,a)}, ${N(m,b)} og ${N(m+2,c)} kugler. Hvilken farve er mest sandsynlig?`,C(c),[C(a),'De er lige sandsynlige'],o(3,'Er der flere af nogen farve?'));
  return q.mc(`En pose har ${N(m,a)}, ${N(m,b)} og ${N(m,c)} ${m===1?'kugle':'kugler'}. Hvilken farve er mest sandsynlig?`,'De er lige sandsynlige',[C(a),C(b)],o(3,'Er der flere af nogen farve?'));
});
const posenTael=nm('posenTael',(L)=>{
  const cs=sample(FARVE_,3),a=rnd(2,L===1?5:7),b=rnd(1,L===1?4:6),c=L===1?0:rnd(1,4),l=[...Array(a).fill(cs[0][0]),...Array(b).fill(cs[1][0]),...Array(c).fill(cs[2][0])],f=rnd(0,2);
  const vis=`<div class="bag">${shuffle(l).join('')}</div>`;
  if(f===0)return q.num('Hvor mange kugler er der i posen i alt?',a+b+c,{visual:vis,skill:'data',hint:'Tæl kuglerne farve for farve, og læg sammen.'});
  if(f===1)return q.num(`Hvor mange ${cs[0][2]} kugler er der?`,a,{visual:vis,skill:'data',hint:'Tæl kun den ene farve.'});
  if(a===b)return posenTael(L);
  const big=a>b?[cs[0],a,cs[1],b]:[cs[1],b,cs[0],a];return q.num(`Hvor mange flere ${big[0][2]} end ${big[2][2]} kugler er der?`,big[1]-big[3],{visual:vis,skill:'minus',hint:'Tæl begge farver, og find forskellen.'});
});
const FARVE_=[['🔴','rød','røde'],['🔵','blå','blå'],['🟢','grøn','grønne'],['🟡','gul','gule']];
const terningChance=mcb('terningChance',[
  [1,'Hvor mange sider har en terning?','6',['4','8','10'],'Tæl fladerne på en terning.'],
  [1,'Du slår med en terning. Hvilket tal kan du <b>ikke</b> få?','7',['1','4','6'],'Se på tallene på en terning.'],
  [2,'Du slår med en terning. Er det mest sandsynligt at få 6 eller et tal under 6?','Et tal under 6',['6','Det er lige sandsynligt'],'Hvor mange tal er under 6?',{count:3}],
  [2,'Hvor mange tal på en terning er lige?','3',['2','4','6'],'Sig tallene fra 1 til 6 højt. Hvilke af dem er lige?'],
  [3,'Du slår med to terninger. Hvad er den mindste sum, du kan få?','2',['1','3','0'],'Hvad er det mindste tal på hver terning?'],
  [3,'Du slår med to terninger. Hvad er den største sum, du kan få?','12',['6','10','14'],'Hvad er det største tal på hver terning?'],
]);
const stemmer=nm('stemmer',(L)=>{
  const [,lab]=pick(KAT),ls=sample(lab,3),v=kapSum(ls.map(()=>rnd(2,L===1?8:14)),L===1?15:L===2?20:30),f=rnd(0,2);
  const txt=ls.map((x,i)=>`${v[i]} børn stemte på ${x.toLowerCase()}`).join('. ');
  if(f===0)return q.num(`${txt}. Hvor mange børn stemte i alt?`,v.reduce((a,b)=>a+b,0),{skill:'plus',hint:'Læg de tre tal sammen.'});
  const mx=Math.max(...v);if(v.filter(x=>x===mx).length>1)return stemmer(L);const r=ls[v.indexOf(mx)];
  if(f===1)return q.mc(`${txt}. Hvad vandt?`,r,ls.filter(x=>x!==r),{count:3,skill:'data',hint:'Find det højeste tal.'});
  const i=rnd(0,2),j=(i+1)%3;if(v[i]===v[j])return stemmer(L);const bg=v[i]>v[j]?i:j,sm=bg===i?j:i;
  return q.num(`${txt}. Hvor mange flere stemte på ${ls[bg].toLowerCase()} end på ${ls[sm].toLowerCase()}?`,v[bg]-v[sm],{skill:'minus',hint:`Find tallet for ${ls[bg].toLowerCase()} og tallet for ${ls[sm].toLowerCase()}. Træk det mindste af dem fra det største.`});
});
const spoergBank=mcb('spoergBank',[
  [1,'Du vil vide, hvilken frugt klassen kan lide bedst. Hvad gør du?','Spørger alle børn og tæller svarene',['Gætter selv','Spørger kun én','Tæller bordene'],'Du skal have svar fra mange.'],
  [1,'Hvad bruger du til at tælle svar hurtigt?','Tællestreger',['En lineal','En vægt','Et ur'],'Man laver en streg for hvert svar.'],
  [2,'Du spørger 10 børn. 6 vil have is, og resten vil have kage. Hvor mange vil have kage?','4',['6','10','16'],'Træk dem, der vil have is, fra alle sammen.'],
  [2,'Hvilket spørgsmål kan du lave en tabel ud fra?','Hvilken farve kan du bedst lide?',['Hvor gammel er månen?','Hvad er 2 + 2?','Hvad hedder solen?'],'Der skal være flere forskellige svar.'],
  [3,'Klassen har sat én streg for hvert svar. Hvor mange svar er der?','12',['10','8','14'],'Et bundt er fem streger. Tæl bundterne først og så de enkelte streger.',{visual:tally(12)}],
  [3,'Klassen har sat én streg for hvert svar. Hvor mange svar er der?','17',['15','12','20'],'Et bundt er fem streger. Tæl bundterne først og så de enkelte streger.',{visual:tally(17)}],
  [3,'Hvorfor skal alle stemme kun én gang?','Så tallene bliver rigtige',['Så det går hurtigere','Så det bliver sjovere','Så der bliver færre svar'],'Hvad sker der med resultatet, hvis nogen stemmer flere gange?'],
]);
const hvadViser=mcb('hvadViser',[
  [1,'Et diagram viser, hvor mange børn der vælger hvilken frugt. Hvad betyder en høj søjle?','Mange børn vælger den',['Få børn vælger den','Ingen vælger den','Frugten er stor'],'Højde viser antal.'],
  [1,'Hvad kalder vi sådan et diagram?','Søjlediagram',['Cirkeldiagram','Billeddiagram','Tabel'],'Hvad hedder de høje firkanter, der står op?',{visual:soejler(['Æble','Banan','Pære'],[4,2,3])}],
  [1,'Se på diagrammet. Hvad vælger flest børn?','Banan',['Æble','Pære'],'Find den højeste søjle.',{count:3,visual:soejler(['Æble','Banan','Pære'],[2,5,3])}],
  [2,'Hvad kalder vi sådan et diagram?','Billeddiagram',['Søjlediagram','Cirkeldiagram','Tællestreger'],'Hvad er der tegnet i hver række?',{visual:`<table class="tb"><tr><td>Hund</td><td>🐶🐶🐶</td></tr><tr><td>Kat</td><td>🐱🐱🐱🐱</td></tr><tr><td>Kanin</td><td>🐰🐰</td></tr></table>`}],
  [2,'I et billeddiagram står hvert billede for 2. Der er 4 billeder. Hvor mange er det?','8',['4','6','2'],'Tæl i spring på to.'],
  [3,'I et billeddiagram står hvert billede for 10. Der er 4 billeder. Hvor mange er det?','40',['14','4','100'],'Tæl i tiere.'],
]);

side2('m1_ts','d1','Tællestreger','Tællestreger og tabeller','data',
  [[G.taellestreger,1,2,5],[tallyTael,1,2,5],[tallyVaelg,1,2,5],[tallyHist,1,2,5]],
  [[tallyTael,3,3,5],[tallyHist,3,3,5],[tabelA,1,2,5],[spoergBank,3,3,5]]);
side2('m1_sd','d2','Søjlediagrammer','Søjlediagrammer med spørgsmål','data',
  [[G.diagram,1,1,5],[soejleB,1,3,5],[hvadViser,1,2,5],[diagramB,1,1,5]],
  [[soejleA,1,3,5],[diagramA,2,3,5],[hvadViser,3,3,5],[stemmer,2,3,5]]);
side2('m1_pt','d3','Billeddiagrammer','Billeddiagrammer: hvert billede er 2, 5 eller 10','data',
  [[G.piktogram,1,2,5],[pikto1,1,3,5],[hvadViser,1,1,5],[tabelB,1,3,5]],
  [[pikto2,1,3,5],[pikto5,1,3,5],[hvadViser,2,3,5],[G.piktogram,3,3,5]]);
side2(null,'d4','Tabeller','Tabeller og spørgsmål','data',
  [[tabelB,1,3,5],[tallyHist,1,3,5],[stemmer,1,1,5],[soejleB,1,2,5]],
  [[tabelA,1,3,5],[stemmer,1,3,5],[soejleA,2,3,5],[pikto2,1,3,5]]);
side2('m1_ch','d5','Chance','Chance-ord','data',
  [[G.chance,1,1,5],[chanceOrd,1,2,5],[posenTael,1,2,5],[terningChance,1,1,5]],
  [[chanceOrd,3,3,5],[chanceSand,1,3,5],[terningChance,2,3,5],[posenTael,3,3,5]]);
side2(null,'d6','Sikkert, muligt, umuligt','Hvad er mest sandsynligt?','data',
  [[chanceOrd,1,3,5],[G.chance,1,2,5],[chanceSand,1,2,5],[terningChance,1,2,5]],
  [[chanceSand,3,3,5],[G.chance,3,3,5],[terningChance,3,3,5],[chanceOrd,3,3,5]]);
side2(null,'d7','Spørg og tæl','Data: lav en undersøgelse','data',
  [[spoergBank,1,2,5],[stemmer,1,2,5],[tallyHist,1,3,5],[hvadViser,1,2,5]],
  [[spoergBank,3,3,5],[stemmer,3,3,5],[tabelA,2,3,5],[soejleA,2,3,5]]);
side2(null,'d8','Data: blandet','Data og chance: blandet','data',
  [[soejleB,2,3,5],[tabelB,2,3,5],[chanceOrd,2,3,5],[pikto1,2,3,5]],
  [[soejleA,3,3,5],[tabelA,3,3,5],[chanceSand,3,3,5],[pikto5,3,3,5]]);

/* ===================== Del 10: Grupper, gåder og repetition ===================== */
const gruppeTael=(name,mx)=>nm(name,(L)=>{
  const m=mx[Math.min(L,mx.length)-1],g=rnd(2,m[0]),p=rnd(2,m[1]),[e,pl]=pick(KURV),[nv]=navne(1);
  return q.num(`${nv} har ${g} kurve med ${p} ${pl} i hver. Hvor mange ${pl} er der i alt?`,g*p,{visual:art.things(g,p,e),skill:'gd',hint:`Skriv ${p} én gang for hver kurv, og læg tallene sammen.`});
});
const gruppeB=gruppeTael('gruppeB',[[3,3],[4,4],[5,4]]),gruppeA=gruppeTael('gruppeA',[[4,5],[5,5],[6,5]]);
const gentagenPlus=nm('gentagenPlus',(L)=>{
  const g=rnd(2,L===1?4:L===2?5:6),p=rnd(2,L===1?4:5);
  return q.num(`Der er ${g} grupper med ${p} i hver. Hvor mange er der i alt?`,g*p,{eq:Array(g).fill(p).join(' + ')+' = ?',skill:'gd',hint:'Læg tallene sammen, ét ad gangen.'});
});
const hvorMangeGrupper=nm('hvorMangeGrupper',(L)=>{
  const p=pick(L===1?[2,3]:[2,3,4,5]),g=rnd(2,L===1?4:6),[e,pl]=pick(KURV),[nv]=navne(1);
  return q.num(`${nv} har ${g*p} ${pl}. Der skal være ${p} ${pl} i hver pose. Hvor mange poser kan ${nv} fylde?`,g,{visual:rk(g*p,e),skill:'gd',hint:'Lav bunker med lige mange. Hvor mange bunker bliver der?'});
});
const deleLige=nm('deleLige',(L)=>{
  const k=pick(L===1?[2,3]:[2,3,4,5]),p=rnd(2,L===1?4:5),[e,pl]=pick(TING),[nv]=navne(1);
  return q.num(`${nv} deler ${k*p} ${pl} lige mellem ${k} børn. Hvor mange får hvert barn?`,p,{visual:rk(k*p,e),skill:'gd',hint:'Del ud én ad gangen til hvert barn, til der ikke er flere.'});
});
const parHist=nm('parHist',(L)=>{
  const k=rnd(2,L===1?5:9),[nv]=navne(1);
  return q.num(`${nv} har ${k} par handsker. Hvor mange handsker er det?`,2*k,{skill:'gd',hint:'Et par er to. Tæl i spring på to.'});
});
const gaadeTal=nm('gaadeTal',(L)=>{
  const f=rnd(0,L===1?1:3),a=rnd(2,L===1?10:L===2?14:20),b=rnd(1,L===1?6:8);
  if(f===0)return q.num(`Jeg tænker på et tal. Det er ${b} mere end ${a}. Hvilket tal?`,a+b,{skill:'plus',hint:'Mere end betyder, at du skal lægge til.'});
  if(f===1)return q.num(`Jeg tænker på et tal. Det er ${Math.min(b,a-1)} mindre end ${a}. Hvilket tal?`,a-Math.min(b,a-1),{skill:'minus',hint:'Mindre end betyder, at du skal trække fra.'});
  if(f===2)return q.num(`Jeg tænker på et tal. Det er det dobbelte af ${Math.min(a,10)}. Hvilket tal?`,2*Math.min(a,10),{skill:'plus',hint:'Dobbelt betyder det samme tal to gange.'});
  const n=rnd(3,9);return q.num(`Jeg tænker på et tal mellem ${n*2-1} og ${n*2+1}. Det er et lige tal. Hvilket tal?`,n*2,{skill:'tal',hint:'Der er kun ét tal mellem de to. Er det lige?'});
});
const taenkTal=nm('taenkTal',(L)=>{
  const x=rnd(1,L===1?8:L===2?12:15),k=rnd(1,L===1?5:7),plus=Math.random()<.5||x<=k;
  return plus?q.num(`Jeg tænker på et tal. Jeg lægger ${k} til og får ${x+k}. Hvilket tal tænkte jeg på?`,x,{skill:'plus',hint:'Gå baglæns: træk det fra, som blev lagt til.'}):q.num(`Jeg tænker på et tal. Jeg trækker ${k} fra og får ${x-k}. Hvilket tal tænkte jeg på?`,x,{skill:'minus',hint:'Gå baglæns: læg det til, som blev trukket fra.'});
});
const logikRaekke=nm('logikRaekke',(L)=>{
  const [a,b,c,d]=navne(4),hi=Math.random()<.5,w=hi?['højere','højest','lavest']:['hurtigere','hurtigst','langsomst'],k=Math.random()<.5;
  if(L<3)return q.mc(`${a} er ${w[0]} end ${b}. ${b} er ${w[0]} end ${c}. Hvem er ${k?w[1]:w[2]}?`,k?a:c,[b,k?c:a],{count:3,skill:'tal',hint:'Skriv navnene i rækkefølge, og se på begge ender.'});
  return q.mc(`${a} er ${w[0]} end ${b}. ${c} er ${w[0]} end ${a}. ${b} er ${w[0]} end ${d}. Hvem er ${k?w[1]:w[2]}?`,k?c:d,[a,b,k?d:c].filter(x=>x!==(k?c:d)),{count:4,skill:'tal',hint:'Sæt de fire navne i en række ud fra, hvem der er foran hvem.'});
});
const regelGaet=mcb('regelGaet',[
  [1,'Tallene er 2, 4, 6, 8. Hvad er reglen?','Læg 2 til',['Læg 1 til','Læg 3 til','Træk 2 fra'],'Se, hvor meget hvert tal er større end det før.'],
  [1,'Tallene er 10, 20, 30, 40. Hvad er reglen?','Læg 10 til',['Læg 5 til','Læg 20 til','Træk 10 fra'],'Se, hvor meget tallene skifter.'],
  [2,'Tallene er 20, 18, 16, 14. Hvad er reglen?','Træk 2 fra',['Læg 2 til','Træk 4 fra','Træk 1 fra'],'Er tallene større eller mindre for hvert skridt?'],
  [2,'Tallene er 5, 10, 15, 20. Hvad er reglen?','Læg 5 til',['Læg 10 til','Læg 2 til','Træk 5 fra'],'Hvor meget mere er hvert tal?'],
  [3,'Tallene er 1, 2, 4, 8. Hvad bliver det næste tal?','16',['10','12','9'],'Hvert tal er dobbelt af det før.'],
  [3,'Tallene er 100, 90, 80, 70. Hvad bliver det næste tal?','60',['65','50','75'],'Træk 10 fra hver gang.'],
]);
const gaetMellem=nm('gaetMellem',(L)=>{
  const a=rnd(L===1?2:10,L===1?10:60),b=a+rnd(2,L===1?4:10),c=rnd(a+1,b-1);
  return q.mc(`Hvilket tal ligger mellem ${a} og ${b}?`,c,uniq([a-1,b+1,a,b].filter(v=>v>=0&&v!==c)).slice(0,3),{skill:'tal',hint:'Tallet skal være større end det første og mindre end det andet.'});
});
const hverdagsHist=hist('hverdagsHist',['plus','minus','sammen','flere','mangler','dobbelt','ligeDel'],[12,16,20]);

side2(null,'r1','Repetition: tal','Repetition: tal til 120','tal',
  [[tiEnSpm,1,3,5],[hundredTavle,1,2,5],[stoerstTre,1,2,5],[TALREK,1,2,5]],
  [[klods120,2,3,5],[tegnSml,2,3,5],[SPRING5,2,3,5],[efter120,2,3,5]]);
side2(null,'r2','Repetition: plus og minus','Repetition: strategier til 20','auto',
  [[G.plus20,1,2,5],[G.minus20,1,2,5],[famNumB,1,2,5],[histBlandet20,1,2,5]],
  [[pmMixA,2,3,5],[viaTi,2,3,5],[balance,2,3,5],[toTrin,2,3,5]]);
side2(null,'r3','Repetition: former og måling','Repetition: former, mål og dele','form',
  [[G.former0,1,2,5],[G.symmetri,1,2,5],[G.laengdeMaal,1,2,5],[G.rumfang,1,1,5]],
  [[formNavn,2,3,5],[rumKend,2,3,5],[maalLinjal,2,3,5],[kvartAfAntal,2,3,5]]);
side2(null,'r4','Repetition: tid og penge','Repetition: tid og penge','tid',
  [[G.klokHalv,1,2,5],[G.kalenderLaes,1,2,5],[prisHist,1,2,5],[moentTaelB,1,2,5]],
  [[klokKvart,2,3,5],[datoUge,2,3,5],[sparOp,2,3,5],[moentTaelA,2,3,5]]);
side2(null,'r5','Grupper og par','Lige store grupper: gange og dele','gd',
  [[G.grupper,1,1,5],[gruppeB,1,3,5],[parHist,1,3,5],[halvBillede,1,3,5]],
  [[gruppeA,1,3,5],[gentagenPlus,1,3,5],[hvorMangeGrupper,1,3,5],[deleLige,1,3,5]]);
side2(null,'r6','Gæt tallet','Tal-gåder','tal',
  [[gaadeTal,1,2,5],[taenkTal,1,2,5],[gaetMellem,1,2,5],[G.mangler,1,2,5]],
  [[gaadeTal,3,3,5],[taenkTal,3,3,5],[gaetMellem,3,3,5],[tegnTo,2,3,5]]);
side2(null,'r7','Logik og mønstre','Logik og regler','tal',
  [[logikRaekke,1,2,5],[regelGaet,1,2,5],[sortRegel,1,2,5],[famIkkeB,1,2,5]],
  [[logikRaekke,3,3,5],[regelGaet,3,3,5],[sortRegel,3,3,5],[famIkkeA,2,3,5]]);
side2(null,'r8','Afslutning: blandet','Afslutning: blandet','auto',
  [[pmMix,1,3,5],[chanceOrd,1,2,5],[tabelB,1,2,5],[hverdagsHist,1,2,5]],
  [[pmMixA,3,3,5],[chanceSand,3,3,5],[tabelA,3,3,5],[hverdagsHist,3,3,5]]);

TF.regHaefte(PB,PA,{sid:'mat',grade:1,old:'g1',id:'g1',prefix:'m1',title:'1. klasse',temaB:'Tal til 100, plus og minus til 20, former, måling, tid, penge og data',temaA:'Avanceret: tal til 120, strategier, halve og kvarte, lige store grupper, ruter og data'});
TF.MH[1]={B:PB,A:PA};
})();

/* Tusindfryd: Natur/teknologi 1. klasse som hæfte (Basis og Avanceret), 80 sider i 10 dele á 8 sider.
   Basis følger Fælles Mål (natur/teknologi efter 2. kl., 1. kl.-delen), Avanceret er skrevet i stil med Australian Curriculum v9 Science Year 1.
   Rytmen i hver del: 1 Opdag · 2 Lær ordene · 3 Øv · 4 Sortér og sammenlign · 5 Undersøg som en forsker · 6 Øv mere / aflæs · 7 Hav det sjovt · 8 Skriv selv og gentag.
   Al viden står i spørgsmålet (prompt), som bliver læst op. Alt indhold er selvskrevet. */
(function(){
const TF=(typeof window!=='undefined'?window:globalThis).TF;
const {pick,sample,shuffle,q,uniq,mcOf}=TF,N=TF.NGEN,OLD=N.OLD;
const mk=(nm,f)=>{Object.defineProperty(f,'name',{value:nm});return f};
const H=(h,a)=>{a.h=h;return a};
const EQ=(rows,...q)=>{rows.q=q;return rows};
const Q3=(c,w)=>{if(w)c.w=w;return c};
const SKR=[];
const skriv=d=>mk('n1_skriv'+d,L=>{const s=SKR[d],av=L>=3,c=av?s.a:s.b;
  return {kind:'skriv',prompt:`<b>Skriv eller tegn selv.</b> ${c[0]}`,bigEmoji:s.e,answer:'(skriv selv)',min:av?10:5,checks:[...c.slice(1),'Jeg har sagt mine ord højt for mig selv.'],
    hint:av?'Skriv mindst ti ord. Gå tjeklisten igennem til sidst.':'Skriv mindst fem ord. Tegn gerne et billede først. Gå tjeklisten igennem til sidst.',explain:''}});
const T=TF.dHaefte('n1',skriv),{PB,PA,side2,NT}=T;

/* ---------- Små opgavefabrikker ---------- */
const EMO=/^([^\p{L}\d|]{1,16})\|/u;
const split=p=>{const m=p.match(EMO);return m?[m[1],p.slice(m[0].length)]:[null,p]};
const key=(p,a)=>[p,undefined,undefined,a].join('|');
const fresh=(arr,f,seen)=>{const r=seen?arr.filter(x=>!seen.has(f(x))):arr;return r.length?r:arr};
const poolOf=(items,L)=>{let p=items.filter(i=>i[0]<=L);if(L>=3){const t=items.filter(i=>i[0]===3);if(t.length>=4)p=t}return p.length>=3?p:items};
/* Spørgsmålsbank: [niveau, spørgsmål (evt. »🐝|«-billede foran), rigtigt, forkert, forkert, forkert, ledetråd?] */
/* Alle forkerte svar er skrevet til netop det spørgsmål, og mindst ét er omtrent lige så langt som det rigtige */
const bank=(nm,items)=>{(TF.BANKS=TF.BANKS||[]).push(items.filter(i=>i[5]).map(i=>i.slice(0,6)));
  const dh=items.h||'Tænk dig om. Hvad ved du om det?';
  return mk(nm,(L,t,seen)=>{const it=pick(fresh(poolOf(items,L),i=>key(split(i[1])[1],i[2]),seen)),[e,p]=split(it[1]);
    return q.mc(p,it[2],[it[3],it[4],it[5]].filter(Boolean),Object.assign({hint:it[6]||dh,explain:''},e?{bigEmoji:e}:{}))})};
/* Sandt eller falsk: [niveau, påstand, sandt?, ledetråd?] */
const jn=(nm,items)=>{const dh=items.h||'Tænk på, hvad du ved om det. Sig påstanden højt.';
  return mk(nm,(L,t,seen)=>{let p=poolOf(items,L);const w=Math.random()<.5,p2=p.filter(i=>!!i[2]===w);if(p2.length)p=p2;
    const it=pick(fresh(p,i=>key('Sandt eller falsk? '+split(i[1])[1],i[2]?'Sandt':'Falsk'),seen)),[e,s]=split(it[1]);
    return q.mc('Sandt eller falsk? '+s,it[2]?'Sandt':'Falsk',[it[2]?'Falsk':'Sandt'],Object.assign({count:2,hint:it[3]||dh,explain:''},e?{bigEmoji:e}:{}))})};
/* Navneord med artikel (»en ske«, »et spejl«). Flertal, stofnavne og bestemte former står uden */
const ETORD=new Set('får firben rådyr pindsvin egern æble jordbær æbletræ løvtræ nåletræ fyrretræ lærketræ blad græskar juletræ halstørklæde vækkeur øje øre hjerte stearinlys syltetøjsglas vinglas spejl ben snefnug brilleglas yoghurtbæger æbleskrog vindue refleksmærke træ hus bjerg hav føl kid lam æg lyn termometer ansigt stopur kompas klaver'.split(' '));
const UDEN=new Set('salat spinat grønkål persille ærter hvede majs solsikkekerner rødder påske shorts morgenmad hanegal månelys stjerner søvn badning vanter badetøj solbriller gummistøvler regnbukser uldsokker is vand mælk saft honning vanddamp luft vind briller høretelefoner musik hvidløg øjne ører hud lunger solen klokkeklang hundegøen torden rugbrød havregryn fuldkornspasta slik kage pomfritter sodavand tandbørstning håndvask motion broccoli vindruer pasta ris fiskekød kyllingekød nødder glas chokolade boblefolie husholdningsfilm vinduesglas uldgarn tegnepapir bananskræl kartoffelskræl kaffegrums sne jorden efterårsblade korn blæst regn tåge brød ost løb kød juice styrketræning hvile garn papir'.split(' '));
const BEST={sol:'solen',måne:'månen',hav:'havet'};
const art=w=>BEST[w]||(/^(en|et) /.test(w)||UDEN.has(w)||/^(visne|gamle|varm|sol og) |^luften /.test(w)?w:(ETORD.has(w.split(' ').pop())?'et ':'en ')+w);
/* Billede og ord: rækker [emoji, ord] */
const emo=(nm,rows,qN='Hvad er det?',qR='Hvilket billede viser <b>{}</b>?',hN='Se godt på billedet. Sig ordene højt, ét ad gangen.',hR='Sig ordet højt, og kig på hvert billede, ét ad gangen.')=>[
  mk(nm+'N',(L,t,seen)=>{const r=pick(fresh(rows,x=>key(qN,x[1]),seen));return mcOf(qN,r[1],rows.map(x=>x[1]),{bigEmoji:r[0],hint:hN,explain:''})}),
  mk(nm+'R',(L,t,seen)=>{const n=w=>qR.replace('{}',art(w)),r=pick(fresh(rows,x=>key(n(x[1]),x[0]),seen));return mcOf(n(r[1]),r[0],rows.map(x=>x[0]),{count:L>=3?4:3,hint:hR,explain:''})})];
/* Sortering: kategorier [[navn,['emoji|ord',…],spørgsmål?],…]; cats.w = spørgsmålet, når man skal finde gruppen til et ord ({} = ordet med artikel); 4. felt i en kategori = grupper, hvis ord ikke må være forkerte svar til den */
const sorts=(nm,cats,dh)=>{const C=cats.map(c=>[c[0],c[1].map(x=>split(x)),c[2]||`Hvad hører til <b>${c[0]}</b>?`,c[3]||[]]),w=cats.w||'Hvilken gruppe hører <b>{}</b> til?',all=c=>{const mine=new Set(c[1].map(y=>y[1]));return TF.uniq(C.filter(x=>x!==c&&!c[3].includes(x[0])).flatMap(x=>x[1].map(y=>y[1]))).filter(w=>!mine.has(w))};
  dh=dh||cats.h||'Tag ét ord ad gangen. Hvad ved du om det?';
  return [
  mk(nm+'F',(L,t,seen)=>{const c=pick(C),it=pick(c[1]);return q.mc(c[2],it[1],sample(all(c),3),{hint:dh,explain:''})}),
  mk(nm+'O',(L,t,seen)=>{const c=pick(C),o=pick(all(c)),same=sample(TF.uniq(c[1].map(y=>y[1])),3);return q.mc('Hvad passer <b>ikke</b> ind?',o,same,{hint:'Tre af dem hører sammen. Hvilken er anderledes end de andre?',explain:`De andre hører til gruppen »${c[0]}«.`})}),
  mk(nm+'W',(L,t,seen)=>{const c=pick(C),it=pick(c[1]),k=L>=3?4:3,o=sample(C.filter(x=>x!==c&&!x[1].some(y=>y[1]===it[1])).map(x=>x[0]),k-1);return q.mc(w.replace('{}',art(it[1])),c[0],o,Object.assign({hint:dh,explain:''},it[0]?{bigEmoji:it[0]}:{}))})]};
/* Billeddiagram eller tabel: {t:titel, tab:true=tal i tabel, rows:[[emoji,navn,fast tal?]], mx:største tal, sum:false=»i alt« giver ingen mening, q:{a,m,l,d}=egne spørgsmål med {} og {2}} */
const aflaes=(nm,sp)=>mk(nm,(L,t,seen)=>{
  const k=Math.min(sp.rows.length,L<=1?3:L===2?4:5),rows=sample(sp.rows,k),mx=Math.min(sp.mx||99,sp.tab?(L>=3?12:9):(L>=3?7:5));
  const nums=sample([...Array(mx)].map((_,i)=>i+1),k),R=rows.map((r,i)=>({e:r[0],l:r[1],n:r[2]||nums[i]}));
  const vis=sp.tab?`<table style="margin:.4rem auto;border-collapse:collapse;font-size:1.2rem">${R.map(r=>`<tr><td style="border:2px solid #b9d9c0;padding:.25rem .9rem;text-align:left">${r.e} ${r.l}</td><td style="border:2px solid #b9d9c0;padding:.25rem .9rem"><b>${r.n}</b></td></tr>`).join('')}</table>`
    :`<div style="display:inline-block;text-align:left;font-size:1.5rem;line-height:1.75">${R.map(r=>`<div><span style="display:inline-block;width:7.5em;font-size:1rem;font-weight:700">${r.l}</span>${r.e.repeat(r.n)}</div>`).join('')}</div>`;
  const head=`Se på ${sp.tab?'tabellen':'billederne'}: ${sp.t}. `,Q=sp.q||{};
  /* Hver slags spørgsmål har sin egen ledetråd: aflæs, flest, færrest, i alt, flere end */
  const HT=sp.tab?{a:'Find rækken i tabellen, og læs tallet ud for den.',m:'Sammenlign tallene i tabellen. Hvilket tal er størst?',l:'Sammenlign tallene i tabellen. Hvilket tal er mindst?',s:'Læg tallene i alle rækkerne sammen.',d:'Find de to tal, og træk det mindste fra det største.'}
    :{a:'Tæl billederne i rækken. Peg på ét billede ad gangen.',m:'Sammenlign rækkerne. Hvor er der flest billeder?',l:'Sammenlign rækkerne. Hvor er der færrest billeder?',s:'Tæl billederne i alle rækkerne, og læg sammen.',d:'Tæl de to rækker, og træk det mindste tal fra det største.'};
  const num=(n,p)=>{const w=[n-2,n-1,n+1,n+2,n+3].filter(x=>x>=0&&x!==n);return q.mc(p,String(n),sample(w,3).map(String),{visual:vis,hint:HT[f],explain:''})};
  const f=pick((L<=1?['a','a','m']:L===2?['a','m','l','s']:['a','m','l','s','d']).filter(x=>x!=='s'||sp.sum!==false)),srt=R.slice().sort((a,b)=>b.n-a.n);
  /* Rækker, der er steder (»i skoven«), spørges om med »hvor«: »Hvor mange er der i skoven?« */
  const sted=/^(i|ved|på|under|over|hos) /.test(R[0].l);
  if(f==='a'){const r=pick(R);return num(r.n,head+(Q.a?Q.a.replace('{}',r.l):sted?`Hvor mange er der ${r.l}?`:`Hvor mange ${r.l} er der?`))}
  if(f==='m')return q.mc(head+(Q.m||(sted?'Hvor er der flest?':'Hvad er der flest af?')),srt[0].l,R.filter(r=>r!==srt[0]).map(r=>r.l),{visual:vis,hint:HT.m,explain:'',count:4});
  if(f==='l')return q.mc(head+(Q.l||(sted?'Hvor er der færrest?':'Hvad er der færrest af?')),srt[k-1].l,R.filter(r=>r!==srt[k-1]).map(r=>r.l),{visual:vis,hint:HT.l,explain:'',count:4});
  if(f==='s')return num(R.reduce((s,r)=>s+r.n,0),head+'Hvor mange er der i alt?');
  const a=srt[0],b=srt[k-1];return num(a.n-b.n,head+(Q.d?Q.d.replace('{}',a.l).replace('{2}',b.l):sted?`Hvor mange flere er der ${a.l} end ${b.l}?`:`Hvor mange flere ${a.l} end ${b.l} er der?`))});
/* Forsøg: [emoji, gæt-spørgsmål, rigtigt, f, f, f, forklar-spørgsmål, rigtigt, f, f, f] */
const fors=(nm,E)=>[
  mk(nm+'G',(L,t,seen)=>{const e=pick(fresh(E,x=>key('Gæt først. '+x[1],x[2]),seen));return q.mc('Gæt først. '+e[1],e[2],[e[3],e[4],e[5]],{bigEmoji:e[0],hint:'Tænk på noget, du har set eller prøvet før. Et gæt må gerne være forkert.',explain:''})}),
  mk(nm+'F',(L,t,seen)=>{const e=pick(fresh(E,x=>key(x[6],x[7]),seen));return q.mc(e[6],e[7],[e[8],e[9],e[10]],{bigEmoji:e[0],hint:'Tænk på, hvorfor det sker. Hvad ved du om tingene i forsøget?',explain:''})})];
const W=(nm,g,hint)=>mk(nm,(L,t,seen)=>{const x=g(Math.min(L,2),t,seen);if(!x.hint)x.hint=hint;return x});
/* Metode-spørgsmål (fælles for alle dele i hvert spor) */
const METB=bank('n1_metB',H('Tænk på, hvordan en forsker gør.',[
[1,'🔍|Hvad gør en forsker, mens hun prøver noget?','Kigger godt efter','Gætter uden at se','Lukker øjnene','Går sin vej'],
[1,'📝|Hvorfor skriver en forsker ned, hvad hun ser?','Så hun kan huske det','Så ingen kan læse det','Så det bliver sværere','Så det bliver kedeligt'],
[1,'🧑‍🔬|Hvem skal være med, når du prøver et forsøg?','En voksen','Ingen','Kun din dukke','Kun din bamse'],
[1,'🤔|Hvad er et gæt?','Det, jeg tror, der sker','Det, der allerede skete','Et sted at bo','Et stort tal'],
[1,'🧼|Hvad gør du, når forsøget er færdigt?','Rydder op og vasker hænder','Lader alt stå fremme på bordet','Smider alt på gulvet','Gemmer det i tasken'],
[1,'👀|Hvad bruger du til at se godt efter?','Øjnene','Tæerne','Knæene','Albuen'],
[1,'🔬|Hvad hjælper dig med at se små ting tæt på?','En lup','En ske','En hat','En bold'],
[2,'✅|Hvad gør du, hvis det ikke går, som du gættede?','Skriver det ned og undrer mig','Lader som om, det gik rigtigt','Giver op og græder','Ændrer mit gæt bagefter'],
[2,'🔁|Hvorfor prøver man tit forsøget to gange?','For at se, om det sker igen','Fordi man glemte det','Fordi det er farligt','Fordi en god forsker altid har travlt'],
[2,'📏|Hvad bruger du til at måle, hvor langt noget er?','En lineal','Et ur','Et termometer','En vægt'],
[2,'⏱️|Hvad bruger du til at måle, hvor lang tid noget tager?','Et stopur','En lineal','En vægt','Et termometer'],
[2,'🌡️|Hvad bruger du til at måle, hvor varmt noget er?','Et termometer','Et stopur','En lineal','Et forstørrelsesglas']]));
const META=bank('n1_metA',H('Tænk på, hvordan en forsker planlægger og tænker.',[
[2,'Hvad kalder man det, man tror vil ske, før man prøver?','En forudsigelse','En konklusion','Et resultat','En fødselsdagssang'],
[2,'Hvad kalder man det, man ser og måler under forsøget?','En observation','En forudsigelse','Et gæt på i morgen','En regel'],
[3,'Du tester, om en plante vokser bedst i lys eller i mørke. Hvad skal være ens?','Jord og vand','Lyset','Hvor planten står','Ingenting'],
[3,'Hvorfor ændrer man kun én ting ad gangen i et forsøg?','Så man ved, hvad der gør forskellen','Så man slipper for at skrive noget ned','Så det bliver sjovere','Så der er mere at rydde op'],
[3,'Hvad er en god måde at vise tal fra et forsøg?','I en tabel','I en lomme','Ved at gemme dem','Ved at glemme dem'],
[2,'Hvad skriver man i en tabel?','Tal og ord fra forsøget','Navnene på alle sine venner','Kun tegninger','Slet ingenting'],
[3,'Du gættede forkert. Hvad er det vigtigste?','At undre sig og prøve igen','At skynde sig at skjule det for alle','At ændre gættet bagefter','At stoppe for altid'],
[3,'Hvad hedder det, man finder ud af til sidst i et forsøg?','En konklusion','En forudsigelse','En måling','Et spørgsmål'],
[2,'Hvorfor tegner man det, man ser?','Så andre kan se, hvad man fandt','Så papiret bliver fyldt','Så man ikke behøver at kigge efter','Så det bliver sværere'],
[3,'Hvad betyder det at <b>sammenligne</b>?','At se, hvad der er ens og forskelligt','At vælge det største','At tælle til ti','At skrive tallene med pæn håndskrift'],
[2,'Hvad gør du, før du prøver noget nyt?','Spørger en voksen, om det er sikkert','Starter uden at spørge','Gætter hurtigt','Prøver det alene, når ingen ser det'],
[3,'Du måler to gange og får næsten det samme. Hvad kan du sige?','Så kan jeg stole på resultatet','Forsøget er helt forkert','Så må jeg finde på et helt nyt tal','Det er altid tilfældigt']]));

/* ---------- Byg en del (8 sider) af hver sides data ---------- */
const kit=(p,ln,d)=>{const n=`n1_${p}${ln}_`,g={};
  g.opd=bank(n+'opd',d.opd);g.def=bank(n+'def',d.def);g.gaade=bank(n+'gd',d.gaade);g.jn=jn(n+'jn',d.jn);
  [g.eN,g.eR]=emo(n+'e',d.emo,...(d.emo.q||[]));[g.sF,g.sO,g.sW]=sorts(n+'s',d.cats);[g.fG,g.fF]=fors(n+'f',d.exps);
  g.met=ln==='B'?METB:META;g.af=aflaes(n+'af',d.af);g.oev=d.oev.map((o,i)=>typeof o==='function'?o:bank(n+'o'+i,o));return g};
const pages=(g,lo,hi,skk)=>{const S=(x,n)=>[x,lo,hi,n],o2=g.oev[2]||g.oev[0];return [
  [S(g.opd,5),S(g.eN,4),S(g.jn,4)],
  [S(g.def,5),S(g.eR,4),S(g.eN,4)],
  [S(g.oev[0],5),S(g.oev[1],4),S(g.opd,4)],
  [S(g.sW,5),S(g.sF,4),S(g.sO,4)],
  [S(g.fG,5),S(g.fF,4),S(g.met,4)],
  [S(g.af,5),S(o2,4),S(g.def,4)],
  [S(g.gaade,5),S(g.jn,5),S(g.eR,3)],
  [skk,S(g.opd,4),S(g.def,4),S(g.oev[1],4)]]};
/* cfg: p (delnummer), idB (8 gamle id'er eller null), skill (én eller 8), tB/tA (8 titler), B/A: data, p1 og b3 (egne afsnit til side 1 og side 3 i Basis) */
const part=cfg=>{const d=cfg.p-1,gB=kit(cfg.p,'B',cfg.B),gA=kit(cfg.p,'A',cfg.A);SKR[d]={e:cfg.e,b:cfg.B.sk,a:cfg.A.sk};
  const pb=pages(gB,1,2,[skriv(d),1,2,1,NT]),pa=pages(gA,2,3,[skriv(d),3,3,1,NT]);if(cfg.p1)pb[0]=cfg.p1(gB);if(cfg.b3)pb[2]=cfg.b3(gB);
  for(let i=0;i<8;i++)side2(cfg.idB[i],`${cfg.p}${i+1}`,cfg.tB[i],cfg.tA[i],Array.isArray(cfg.skill)?cfg.skill[i]:cfg.skill,pb[i],pa[i])};

/* ===== Del 1: Dyregrupper (Basis) · Ydre træk og hvorfor dyr ser sådan ud (Avanceret) ===== */
const PHO=[['hund','pels',4],['kat','pels',4],['ko','pels',4],['hest','pels',4],['hare','pels',4],['ræv','pels',4],['egern','pels',4],['mus','pels',4],['pindsvin','pigge',4],['elefant','hud',4],
['solsort','fjer',2],['stork','fjer',2],['ugle','fjer',2],['svane','fjer',2],['pingvin','fjer',2],['ørn','fjer',2],['høne','fjer',2],['torsk','skæl',0],['laks','skæl',0],['sild','skæl',0],['snog','skæl',0],['firben','skæl',4],['krokodille','skæl',4],
['frø','hud',4],['salamander','hud',4],['bi',null,6],['myre',null,6],['sommerfugl',null,6],['mariehøne',null,6],['guldsmed',null,6],['edderkop',null,8]];
const PEASY=['hund','kat','ko','hest','hare','ræv','egern','pindsvin','ugle','svane','høne','torsk','laks','frø','bi','myre','sommerfugl','mariehøne','edderkop','elefant'];
const FA=()=>PHO.filter(x=>TF.FOTO&&TF.FOTO[x[0]]);
const fNavn=mk('n1_1B_fnavn',(L,t,seen)=>{const all=FA().map(x=>x[0]),pool=PEASY.filter(n=>all.includes(n)),a=pick(L<=1?pool:all);
  return q.mc('Hvilket dyr er på billedet?',a,sample(pool.filter(x=>x!==a),3),{foto:a,hint:'Kig godt på billedet. Hvor har du set dyret før?',explain:''})});
const fDaek=mk('n1_1B_fdaek',(L,t,seen)=>{const a=pick(FA().filter(x=>x[1]&&(L>=2||['pels','fjer','skæl'].includes(x[1])))),O=a[1]==='pigge'?['fjer','skæl','en skal']:a[1]==='hud'?['pels','fjer','skæl']:['pels','fjer','skæl','pigge'].filter(x=>x!==a[1]);
  return q.mc('Hvad er dyrets krop dækket af?',a[1],sample(O,3),{foto:a[0],hint:'Tænk på, hvad du kan mærke, hvis du rører ved dyret.',explain:a[0]==='pindsvin'?'Pindsvinet har pigge på ryggen.':''})});
const fBen=mk('n1_1B_fben',(L,t,seen)=>{const a=pick(FA().filter(x=>L>=2||[2,4,6].includes(x[2])));
  return q.mc('Hvor mange ben har dyret?',String(a[2]),sample(['0','2','4','6','8'].filter(x=>x!==String(a[2])),3),{foto:a[0],hint:'Tæl benene på billedet. Kan du ikke se nogen, så tænk på, hvordan dyret flytter sig.',explain:''})});
const fGrp=W('n1_1B_grp',OLD.n_gr.gen,'Tænk på, hvad dyret er dækket af, og hvordan det flytter sig.');
part({p:1,e:'🐾',skill:'ndyr',
 idB:['n1_dg','n1_gf',null,null,null,null,null,null],
 tB:['Opdag: dyregrupper','Lær ordene: find dyret i gruppen','Øv: pels, fjer eller skæl?','Sortér og sammenlign dyr','Undersøg som en forsker: fjer og myrer','Billeddiagram: dyr i haven','Hav det sjovt: hvem er jeg?','Skriv selv: mit yndlingsdyr'],
 tA:['Opdag: dyrenes ydre træk','Lær ordene: ord om dyr','Øv: hvorfor ser dyret sådan ud?','Sortér og sammenlign: ben og kropsdele','Undersøg som en forsker: kamuflage','Aflæs tabellen: dyr i skoven','Hav det sjovt: gåder og påstande','Skriv selv: to dyr, der er forskellige'],
 p1:g=>[[fGrp,1,1,4],[fNavn,1,2,3],[fDaek,1,2,3],[fBen,1,2,3]],
 B:{
  opd:H('Tænk på dyret. Hvad ved du om det?',[
   [1,'🐔|Hvad har en høne på kroppen?','Fjer','Pels','Skæl','Pigge'],
   [1,'🐱|Hvad har en kat på kroppen?','Pels','Fjer','Skæl','Pigge'],
   [1,'🐟|Hvad har en fisk på kroppen?','Skæl','Pels','Fjer','Pigge'],
   [1,'🐟|Hvordan flytter en fisk sig?','Den svømmer','Den flyver','Den hopper','Den kravler'],
   [1,'🐝|Hvor mange ben har et insekt?','6','4','8','2'],
   [1,'🕷️|Hvor mange ben har en edderkop?','8','6','4','2'],
   [1,'🐮|Hvad drikker en lille kalv?','Mælk fra sin mor','Saft fra en flaske','Vand fra en sø','Kakao fra en kop'],
   [1,'🦋|Hvad kan en sommerfugl?','Flyve','Svømme','Grave','Løbe stærkt'],
   [2,'🐸|Hvor kan en frø leve?','I vand og på land','Kun i luften','Kun i en hule','Højt oppe i et træ'],
   [2,'🐋|Hvad er en hval?','Et pattedyr','En fisk','En fugl','Et insekt','Tænk på, hvordan hvalens unge får mad.'],
   [2,'🦇|Hvad er en flagermus?','Et pattedyr','En fugl','Et insekt','En fisk','Tænk på, om den har pels, og hvad dens unger drikker.'],
   [2,'🐧|Hvilken slags dyr er en pingvin?','En fugl','En fisk','Et pattedyr','Et krybdyr','Kig på, hvad kroppen er dækket af.'],
   [2,'🐍|Hvad har en slange på kroppen?','Skæl','Pels','Fjer','Pigge']]),
  emo:[['🐶','hund'],['🐱','kat'],['🐮','ko'],['🐴','hest'],['🐷','gris'],['🐑','får'],['🐔','høne'],['🐟','fisk'],['🐝','bi'],['🦋','sommerfugl'],['🐸','frø'],['🐘','elefant'],['🦁','løve']],
  def:H('Tænk på et dyr, du kender, og som passer til ordet.',[
   [1,'Hvad kalder man dyr med fjer?','Fugle','Fisk','Insekter','Pattedyr'],
   [1,'Hvad kalder man dyr, der bor i vand og har gæller?','Fisk','Fugle','Pattedyr','Insekter'],
   [1,'Hvad kalder man dyr med seks ben?','Insekter','Fugle','Fisk','Pattedyr'],
   [1,'Hvad kalder man dyr, der får mælk af deres mor?','Pattedyr','Fisk','Fugle','Insekter'],
   [2,'Hvad er en <b>gælle</b>?','Fiskens måde at trække vejret på','Fuglens måde at flyve på','Hundens måde at lugte på','Koens måde at holde varmen på'],
   [2,'Hvad er en <b>vinge</b>?','Noget fugle flyver med','Noget fisk svømmer med','Noget heste løber på','Noget katte sover i'],
   [2,'Hvad er <b>skæl</b> på en fisk?','Små hårde plader på huden','Lange hår','Bløde fjer, der holder på varmen','Tykke pigge'],
   [2,'Hvad er <b>pels</b>?','Hår på dyrets krop','Fjer på en fugl','Skæl på en fisk','Vinger på et insekt'],
   [2,'Hvad er en <b>unge</b>?','Et dyrs barn','Et dyrs hus','Et dyrs mad','Et dyrs vinge']]),
  oev:[W('n1_1B_o0',N.dyrDaekke,'Tænk på, hvad du kan mærke, hvis du rører ved dyret.'),W('n1_1B_o1',N.dyrBen,'Tæl benene på billedet, eller tænk på, hvordan dyret flytter sig.'),W('n1_1B_o2',N.dyrFoede,'Tænk på, om dyret spiser planter eller andre dyr.')],
  cats:Q3([['et pattedyr',['🐶|hund','🐴|hest','🐮|ko','🐱|kat','🐘|elefant'],'Hvilket dyr er et <b>pattedyr</b>?'],['en fugl',['🐔|høne','🦆|and','🦉|ugle','🦅|ørn','🐧|pingvin'],'Hvilket dyr er en <b>fugl</b>?'],['en fisk',['🐟|torsk','🦈|haj','🐟|sild','🐟|laks'],'Hvilket dyr er en <b>fisk</b>?'],['et insekt',['🐝|bi','🐜|myre','🦋|sommerfugl','🐞|mariehøne','🪰|flue'],'Hvilket dyr er et <b>insekt</b>?']],'Hvad er <b>{}</b>?'),
  exps:[
   ['🪶','Du drypper vand på en fjer. Hvad tror du, der sker?','Vandet preller af','Fjeren suger vandet op','Fjeren bliver til is','Fjeren bliver tung som en sten','Vandet preller af fjeren. Hvorfor er det godt for en fugl?','Så fuglen holder sig tør','Så fuglen kan drikke','Så fuglen bliver tung','Så fuglen bliver tungere at løfte'],
   ['🔍','Du kigger på en myre med en lup og rører den ikke. Hvor mange ben tror du, den har?','6','4','8','2','Myren har seks ben. Hvilken slags dyr er den?','Et insekt','Et pattedyr','En fisk','En fugl'],
   ['🐟','Du ser på en fisk i et akvarium. Hvad bruger fisken til at svømme?','Finner og hale','Vinger og næb','Fødder og tæer','Pels og snabel','Fisken ånder med gæller. Hvor får den luft fra?','Fra vandet','Fra stenene','Fra sandet','Fra lyset'],
   ['🐾','Du leder efter dyr i haven i ti minutter sammen med en voksen. Hvad tror du, du ser flest af?','Små insekter','Elefanter','Store krokodiller','Hvaler','Du så mange små insekter. Hvorfor kan de bo i haven?','De finder mad og et sted at gemme sig','De er bange for byen','De kan bedst lide at bo hos mennesker','De kan ikke lide solen']],
  af:{t:'dyr i haven en dag',rows:[['🐝','bier'],['🦋','sommerfugle'],['🐜','myrer'],['🐞','mariehøns'],['🐛','larver']]},
  gaade:H('Hvad hører sammen med det, dyret har, og det, dyret kan?',[
   [1,'Jeg har fjer og et næb. Jeg lægger æg. Hvem er jeg?','Høne','Hund','Fisk','Ko'],
   [1,'Jeg har skæl og gæller. Jeg bor i vand. Hvem er jeg?','Fisk','Fugl','Kat','Bi'],
   [1,'Jeg har seks ben og fire vinger. Jeg suser rundt om blomster. Hvem er jeg?','Bi','Ko','Fisk','Hest'],
   [1,'Jeg har pels og siger vov. Hvem er jeg?','Hund','Kat','Ko','Høne'],
   [1,'Jeg har fire ben og pels og siger muh. Hvem er jeg?','Ko','Hund','Kat','Gris'],
   [2,'Jeg har otte ben og spinder et net. Hvem er jeg?','Edderkop','Bi','Fisk','Sommerfugl'],
   [2,'Jeg er først en larve. Så bliver jeg til noget med vinger. Hvem er jeg?','Sommerfugl','Hund','Fisk','Regnorm'],
   [2,'Jeg har pigge på ryggen og ruller mig sammen. Hvem er jeg?','Pindsvin','Muldvarp','Hest','And'],
   [2,'Jeg er et pattedyr og bor i havet. Jeg trækker luft ind. Hvem er jeg?','Hval','Torsk','Sild','Haj'],
   [2,'Jeg har fjer, men kan ikke flyve. Jeg bor, hvor der er sne. Hvem er jeg?','Pingvin','Svane','Ugle','Svale']]),
  jn:[[1,'En fisk har fjer.',false],[1,'En hund er et pattedyr.',true],[1,'Et insekt har seks ben.',true],[1,'Alle fugle har fjer.',true],[1,'En kat har skæl.',false],[1,'En edderkop har otte ben.',true],
   [2,'En hval er en fisk.',false,'Tænk på, hvordan hvalens unge får mad.'],[2,'En frø kan leve både i vand og på land.',true],[2,'En flagermus er en fugl.',false],[2,'Fisk trækker vejret med gæller.',true],[2,'En pingvin er en fisk.',false]],
  sk:['Tegn dit yndlingsdyr. Skriv, hvad det hedder, og hvad det er dækket af.','Jeg har tegnet dyret og skrevet dets navn.','Jeg har skrevet, om dyret har pels, fjer eller skæl.']},
 A:{
  opd:H('Tænk på, hvad dyret skal bruge sin krop til.',[
   [2,'🐇|Hvorfor har en hare lange ører?','De hører godt','De holder den varm','De hjælper den med at svømme','De er til at grave med'],
   [2,'🦔|Hvad bruger et pindsvin sine pigge til?','At beskytte sig','At fange fisk','At holde sig varm','At bygge rede'],
   [2,'🐧|Hvorfor har en pingvin tætte fjer?','Så den holder varmen','Så den kan flyve højt','Så den kan grave','Så den bliver rød'],
   [2,'🦉|Hvorfor har en ugle store øjne?','Så den kan se i mørke','Så den kan svømme','Så den kan grave','Så den kan se flot ud'],
   [2,'🐸|Hvad hjælper en frø med at hoppe langt?','Lange bagben','Store vinger','En lang hale','Hårde skæl'],
   [3,'🦎|Hvorfor ligger et firben tit i solen?','Det får varme fra solen','Det vil blive vådt','Det er bange for mørket','Det skal sove','Tænk på, om firbenet selv kan varme sig op.'],
   [3,'🐦|Hvad hjælper en fugl med at flyve?','Vinger og fjer','Finner og skæl','Pels og pigge','Ben og klør'],
   [3,'🐟|Hvorfor er en fisk glat i kroppen?','Så den glider let gennem vandet','Så den kan klatre i træer','Så den kan løbe hurtigt','Så den ikke bliver våd i vandet'],
   [3,'🐞|Hvad kan mariehønens røde skal fortælle andre dyr?','Pas på, jeg smager dårligt','Kom og spis mig','Jeg er en blomst','Se godt på mig, jeg er en giftig svamp'],
   [3,'🐻‍❄️|Hvorfor er isbjørnens pels hvid?','Den er svær at se i sneen','Den gør bjørnen kold','Den gør bjørnen tung','Den hjælper den med at flyve'],
   [3,'🐘|Hvad bruger en elefant sin snabel til?','At drikke, spise og lugte','At slå på store trommer','At grave efter fisk','At svømme dybt']]),
  emo:[['🦎','firben'],['🐢','skildpadde'],['🐊','krokodille'],['🦔','pindsvin'],['🦇','flagermus'],['🐧','pingvin'],['🦉','ugle'],['🐬','delfin'],['🕷️','edderkop'],['🐞','mariehøne']],
  def:H('Tænk på et dyr, der passer til ordet.',[
   [2,'Hvad betyder ordet <b>pattedyr</b>?','Dyr der giver mælk til ungerne','Dyr der lægger æg i vand','Dyr der sover hele vinteren i en hule','Dyr der kun lever i vand'],
   [2,'Hvad betyder <b>kamuflage</b>?','At ligne sine omgivelser og være svær at se','At løbe hurtigt væk','At sove hele dagen','At skifte farve, hver gang man bliver sulten'],
   [2,'Hvad er et <b>rovdyr</b>?','Et dyr, der spiser andre dyr','Et dyr, der kun spiser planter','Et dyr, der kun spiser frugt','Et dyr, der sover hele året'],
   [2,'Hvad bruger et insekt sine <b>følehorn</b> til?','At mærke og lugte','At flyve','At høre og smage','At svømme'],
   [3,'Hvad er en <b>planteæder</b>?','Et dyr, der spiser planter','Et dyr, der spiser andre dyr','Et dyr, der spiser alt','Et dyr, der ikke spiser'],
   [3,'Hvad betyder <b>vekselvarm</b>?','Kroppen bliver varm og kold ligesom luften','Kroppen er altid lige varm','Dyret kan både leve i vand og oppe på land','Dyret sover om vinteren'],
   [3,'Hvad betyder ordet <b>føde</b>?','Det, dyret spiser','Det, dyret bor i','Det, dyret flyver med','Det, dyret lægger'],
   [3,'Hvad er <b>hvirvelløse</b> dyr?','Dyr uden rygrad, fx snegle og orme','Dyr med lang hale','Dyr med rygrad, fx hunde og fugle','Dyr med vinger og fjer']]),
  oev:[[
   [2,'Hvilket dyr har både vinger og pels?','Flagermus','Ugle','Sommerfugl','Høne'],
   [2,'Hvilket dyr har gæller hele livet?','Torsk','Frø','Delfin','Pingvin','Tænk på, hvad dyret trækker vejret med.'],
   [3,'Hvilket dyr har skæl og lægger æg på land?','Firben','Torsk','Delfin','Ræv'],
   [3,'Hvilket dyr er et pattedyr, men bor i havet?','Delfin','Haj','Torsk','Krabbe'],
   [3,'Hvilket dyr starter livet i vand og bor senere også på land?','Frø','Hund','Høne','Hest'],
   [3,'Hvilke dyr har ingen rygrad?','Snegle og orme','Fisk og frøer','Hunde og katte','Ørne og ugler'],
   [3,'Hvad har alle insekter, men ikke edderkopper?','Seks ben','Otte ben','Pels','Finner'],
   [2,'Hvor mange kropsdele har et insekt?','Tre','To','Fire','Syv']],[
   [2,'Hvad har alle levende ting brug for?','Mad og vand','Slik og sodavand','Skærm og strøm','Sko og tøj'],
   [2,'Hvad er levende?','En plante','En isterning','En stol','En bold'],
   [2,'Hvad er <b>ikke</b> levende?','En sten','En frø','En blomst','En snegl'],
   [2,'Hvad trækker hunde, fugle og mennesker vejret med?','Lunger','Gæller','Finner','Skæl'],
   [3,'Hvorfor skal en fugl have mad hver dag?','Maden giver den kraft til at flyve og holde varmen','Maden gør fjerene røde','Maden gør den lettere','Maden gør, at fuglen ikke behøver at sove om natten'],
   [3,'Hvad bruger dyr et skjul til?','At gemme sig for fjender og vejr','At finde nye lande','At øve sig i at synge højt og flot','At gemme deres hat'],
   [3,'Hvad kan levende ting, som en sten ikke kan?','Vokse og få unger','Ligge stille','Være kolde og hårde','Være tunge'],
   [3,'Hvorfor bor fisk i vand?','De kan trække vejret i vand','De er bange for luft','De vil gerne holde sig rene','De kan ikke se']]],
  cats:Q3([['har seks ben',['🐝|bi','🐜|myre','🪰|flue','🐞|mariehøne'],'Hvilket dyr har <b>seks ben</b>?'],['har fire ben',['🐶|hund','🐸|frø','🦎|firben','🐮|ko'],'Hvilket dyr har <b>fire ben</b>?'],['har ingen ben',['🐟|torsk','🐬|delfin','🐍|snog','🐠|tropefisk'],'Hvilket dyr har <b>ingen ben</b>?'],['har to ben',['🐔|høne','🐧|pingvin','🦉|ugle','🦅|ørn'],'Hvilket dyr har <b>to ben</b>?']],'Hvad passer til <b>{}</b>?'),
  exps:[
   ['🎨','Du gemmer ti røde og ti grønne papirbolde i græsset, og din ven leder efter dem. Hvilke bolde tror du, din ven finder først?','De røde','De grønne','Det er lige mange','Ingen af dem','De grønne bolde ligner græsset. Hvad kalder man det, når et dyr ligner sine omgivelser?','Kamuflage','Dvale','Trækfugl','Overvintring'],
   ['🪶','Du drypper vand på en fjer og på et stykke stof. Hvad tror du, der sker?','Vandet preller af fjeren og suges ind i stoffet','Vandet suges ind i fjeren og preller af stoffet','Vandet suges ind i begge dele','Vandet bliver til is på fjeren','Fjerene har et tyndt lag fedt, som vand preller af. Hvem har glæde af det?','En and, der svømmer','En myre, der kravler','En sten på stranden','En fisk i vandet'],
   ['🔍','Du tæller benene på tre dyr i en bog: en bi, en edderkop og en høne. Hvem har flest ben?','Edderkoppen','Bien','Hønen','De har lige mange','Edderkoppen har otte ben, og bien har seks. Hvorfor er edderkoppen ikke et insekt?','Den har otte ben og ikke seks','Den har vinger','Den kan ikke lide at være i solen','Den bor i vand'],
   ['🌡️','Du lægger et sort og et hvidt stykke papir i solen. Hvilket tror du bliver varmest?','Det sorte','Det hvide','De bliver lige varme','Ingen af dem ændrer sig','Hvorfor har mange dyr i kolde lande hvid pels om vinteren?','Den gør dem svære at se i sneen','Den gør, at sneen smelter hurtigere','Den gør dem tungere','Den gør dem hurtigere']],
  af:{t:'dyr, vi så i skoven',tab:true,rows:[['🐿️','egern'],['🦌','rådyr'],['🦊','ræve'],['🐦','fugle'],['🦔','pindsvin']]},
  gaade:H('Brug det, dyret har og kan, til at finde ud af, hvem det er.',[
   [2,'Jeg har ingen ben. Jeg har skæl og gæller. Jeg bor i vand. Hvem er jeg?','Fisk','Kat','Bi','Slange'],
   [2,'Jeg er brun, har en busket hale og samler nødder til vinteren. Hvem er jeg?','Egern','Hare','Ræv','Mus'],
   [3,'Jeg er et pattedyr og kan flyve. Jeg sover med hovedet nedad. Hvem er jeg?','Flagermus','Ugle','Bi','Sommerfugl'],
   [3,'Jeg har tre kropsdele, seks ben og to følehorn. Hvad er jeg?','Et insekt','En edderkop','En fisk','En fugl'],
   [3,'Jeg starter som æg i vand, bliver til en haletudse og så til et dyr med fire ben. Hvem er jeg?','Frø','Fugl','Fisk','Firben'],
   [3,'Jeg er en fugl og kan ikke flyve, men jeg løber meget hurtigt. Hvem er jeg?','Struds','Ørn','Svale','And'],
   [3,'Jeg har otte ben og laver et net. Hvad hedder min dyregruppe?','Edderkoppedyr','Insekter','Pattedyr','Krybdyr']]),
  jn:[[2,'En flagermus er et pattedyr.',true],[2,'Alle dyr, der kan flyve, er fugle.',false,'Tænk på bier og flagermus.'],[2,'Et firben er et krybdyr.',true],[2,'Edderkopper har seks ben.',false],[2,'En frø starter livet som en haletudse.',true],
   [3,'Insekter har tre kropsdele.',true],[3,'En delfin er en fisk, fordi den svømmer.',false],[3,'Fisk trækker vejret under vand med deres gæller.',true],[3,'Pattedyr lægger altid æg.',false,'Tænk på hunde, katte og køer.'],[3,'Alle fugle kan flyve.',false],[3,'En skildpadde er et krybdyr.',true]],
  sk:['Vælg to dyr. Skriv eller tegn, hvad der er ens, og hvad der er forskelligt.','Jeg har skrevet de to dyrs navne.','Jeg har skrevet mindst én ting, der er ens.','Jeg har skrevet mindst én ting, der er forskellig.']}});

/* ===== Del 2: Dyr i Danmark og deres levesteder (Basis) · Hvorfor dyr bor, hvor de bor (Avanceret) ===== */
part({p:2,e:'🌲',skill:'ndyr',
 idB:['n1_dk',null,'n1_bo',null,null,null,null,null],
 tB:['Opdag: dyr i Danmark','Lær ordene: hvor dyr bor','Øv: hvor bor dyret?','Sortér dyrene efter hjem','Undersøg som en forsker: dyr i haven','Billeddiagram: dyr på en tur','Hav det sjovt: hvem bor her?','Skriv selv: et dyrs hjem'],
 tA:['Opdag: levesteder','Lær ordene: levested, føde og skjul','Øv: hvorfor bor dyret der?','Sortér og sammenlign: svømmer, flyver, går','Undersøg som en forsker: fugtigt og tørt','Aflæs tabellen: dyr på forskellige steder','Hav det sjovt: gæt dyret og dets hjem','Skriv selv: et dyr og dets behov'],
 B:{
  opd:H('Tænk på, hvor du har set dyret, og hvad det laver.',[
   [1,'🦔|Hvilket dyr har pigge på ryggen?','Pindsvin','Egern','Hare','Ræv'],
   [1,'🐿️|Hvad spiser et egern gerne?','Nødder og frø','Fisk','Græs og hø','Kage'],
   [1,'🦊|Hvilket dyr har en rød pels og en busket hale?','Ræv','Hare','Mus','Rådyr'],
   [1,'🐇|Hvilken del af en hare er særlig lang?','Ørerne','Halen','Næsen','Maven'],
   [1,'🐝|Hvad laver bierne af blomsternes sødme?','Honning','Mælk','Saft','Sukker'],
   [1,'🦆|Hvor svømmer en and?','I en sø','I et træ','I en hule','I sneen'],
   [1,'🐸|Hvad siger en frø?','Kvæk','Muh','Mjav','Vov'],
   [1,'🦉|Hvornår er en ugle mest vågen?','Om natten','Om morgenen','Ved frokost','Om eftermiddagen'],
   [2,'🐛|Hvad bliver en sommerfugls larve til?','En sommerfugl','En fisk','En fugl','En skildpadde'],
   [2,'🦢|Hvilken stor hvid fugl er Danmarks nationalfugl?','Knopsvanen','Storken','Mågen','Spurven'],
   [2,'🏠|Hvilken fugl kommer tilbage til Danmark om foråret og bygger rede på tage?','Storken','Pingvinen','Hønen','Strudsen'],
   [2,'🌱|Hvilket dyr graver gange under jorden og skubber jord op i bunker?','Muldvarp','Hare','Ræv','Rådyr']]),
  emo:[['🦔','pindsvin'],['🐿️','egern'],['🦊','ræv'],['🐇','hare'],['🦌','rådyr'],['🦆','and'],['🐸','frø'],['🦉','ugle'],['🐝','bi'],['🐞','mariehøne'],['🐌','snegl'],['🦢','svane']],
  def:H('Tænk på et sted, du kender, hvor dyret kunne være.',[
   [1,'Hvad er en <b>skov</b>?','Et sted med mange træer','Et sted med meget sand','Et sted med mange huse','Et sted med mange butikker'],
   [1,'Hvad er en <b>sø</b>?','Vand med land rundt om','Land med vand rundt om','Et højt bjerg','En lang vej'],
   [1,'Hvad kalder man en fugls hjem?','En rede','En stald','En hule','En mark'],
   [1,'Hvad kalder man en kos hjem på en gård?','En stald','En rede','En hule','En kube'],
   [1,'Hvad kalder man biernes hjem?','Et bistade','En stald','En hule i jorden','Et fyrtårn'],
   [2,'Hvad betyder <b>levested</b>?','Stedet, hvor et dyr bor','Tiden, hvor et dyr sover','Et slags tøj','Et dyrs navn'],
   [2,'Hvad betyder <b>vilde dyr</b>?','Dyr, der lever i naturen','Dyr, der kun spiser kød','Dyr, der kun er i zoo','Dyr, der ikke spiser'],
   [2,'Hvad er en <b>mark</b>?','Jord, hvor bonden dyrker korn og grøntsager','Et stort vandløb','Et sted med høje træer, hvor der er en hule','Et hus til dyr'],
   [2,'Hvad er en <b>bondegård</b>?','Et sted med dyr og marker','Et sted med tog og busser','En svømmehal','En butik']]),
  oev:[W('n1_2B_o0',N.dyrHjem,'Tænk på, hvor du har set dyret, eller hvor det kan finde mad og skjul.'),W('n1_2B_o1',N.dyrNavn,'Se godt på billedet. Sig ordene højt, ét ad gangen.'),[
   [1,'🐟|Hvor bor en fisk?','I vand','På en mark','I en lade','I et træ'],
   [1,'🐄|Hvor bor en ko?','På en bondegård','I et højt træ','I havet','I en hule'],
   [1,'🐧|Hvor bor en pingvin?','Hvor der er is og sne','Hvor der er varmt og tørt','I en ørken','I en have'],
   [1,'🐫|Hvor bor en kamel?','I en ørken','På en ø','I sneen','I en skov'],
   [2,'🐜|Hvad bor en myre i?','En myretue','En stald','Et bistade','En sø'],
   [2,'🦇|Hvor sover en flagermus om dagen?','I en hule eller et hult træ','I en rede på en høj skorsten','På en mark','I en have'],
   [2,'🕳️|Hvor bor en muldvarp?','Under jorden','I et træ','Oppe i luften','På et tag'],
   [2,'🦔|Hvor sover et pindsvin om vinteren?','Under blade og kviste','I en rede i et træ','På en mark','På et tag']]],
  cats:Q3([['skoven',['🦊|ræv','🦌|rådyr','🦉|ugle','🦡|grævling'],'Hvilket dyr hører hjemme i <b>skoven</b>?'],['søen',['🐸|frø','🐸|haletudse','🐟|gedde','🐟|aborre'],'Hvilket dyr hører hjemme i <b>søen</b>?'],['havet',['🐋|hval','🐟|torsk','🐬|delfin','🐙|blæksprutte'],'Hvilket dyr hører hjemme i <b>havet</b>?'],['bondegården',['🐄|ko','🐑|får','🐖|gris','🐔|høne'],'Hvilket dyr hører hjemme på <b>bondegården</b>?']],'Hvor hører <b>{}</b> hjemme?'),
  exps:[
   ['🐌','Du lægger en våd og en tør klud i haven om aftenen. Om morgenen kigger du under dem. Hvor tror du, der er flest snegle?','Under den våde klud','Under den tørre klud','Det er lige mange','Der er slet ingen','Sneglene kravlede ind under noget vådt. Hvorfor?','De skal ikke tørre ud','De vil se på stjernerne','De vil have kage','De vil lave rede af kluden'],
   ['🐦','Du hænger et foderbræt op i haven og kigger i ti minutter. Hvilke dyr tror du kommer?','Små fugle','Elefanter','Delfiner','Løver','Fuglene kommer til foderbrættet om vinteren. Hvorfor?','Der er mindre mad i naturen','De vil gerne ses af mennesker','De skal sove i brættet','De skal skifte fjer'],
   ['🕳️','Du kigger efter huller i jorden ved en gammel mur sammen med en voksen. Hvilket dyr kan have gravet et lille hul?','En mus','En fisk','En måge','En hest','Mus graver huller i jorden. Hvorfor?','For at have et sted at gemme sig','For at finde stjerner','For at lege med vinden','For at finde guld og flotte sten'],
   ['🍂','Du løfter et stykke træ i skoven, kigger under det og lægger det pænt tilbage. Hvad tror du, du ser?','Små dyr som biller og orme','Et stort bjerg','Store dyr som køer og heste','En kamel','Du lægger træet tilbage. Hvorfor gør du det?','Så dyrene har deres hjem igen','Så skoven ser pænere ud på et billede','Så træet bliver koldt','Så dyrene kan gå i skole']],
  af:{t:'dyr, vi så på en tur',rows:[['🐿️','egern'],['🦌','rådyr'],['🐦','fugle'],['🐇','harer'],['🐌','snegle']]},
  gaade:H('Hvor bor dyret, og hvad kan det? Brug begge dele.',[
   [1,'Jeg bor i skoven. Jeg har en rød pels og en busket hale. Hvem er jeg?','Ræv','Ko','And','Hest'],
   [1,'Jeg bor i en sø. Jeg har fjer og kan svømme. Hvem er jeg?','And','Ræv','Hare','Mus'],
   [1,'Jeg bor på en bondegård. Jeg siger muh. Hvem er jeg?','Ko','And','Ræv','Ugle'],
   [1,'Jeg bor i haven. Jeg har et hus på ryggen. Hvem er jeg?','Snegl','Bi','Ræv','Hund'],
   [1,'Jeg bor i et træ. Jeg samler nødder til vinteren. Hvem er jeg?','Egern','Frø','Ko','Fisk'],
   [2,'Jeg bor under jorden og skubber jordbunker op. Hvem er jeg?','Muldvarp','Hare','Rådyr','Flagermus'],
   [2,'Jeg bor i et bistade og laver honning. Hvem er jeg?','Bi','Myre','Fisk','Ugle'],
   [2,'Jeg er en stor fugl med lange ben. Jeg bygger rede på et tag. Hvem er jeg?','Stork','Spurv','And','Pingvin'],
   [2,'Jeg bor i en myretue sammen med mange andre. Hvem er jeg?','Myre','Bi','Ræv','Hund']]),
  jn:[[1,'Et egern bor i en sø.',false],[1,'En ræv bor i skoven.',true],[1,'En and kan svømme.',true],[1,'En ko bor i havet.',false],[1,'Et pindsvin har pigge.',true],[1,'En fisk bor på land.',false],
   [2,'Storken bygger rede på et tag eller en stolpe.',true],[2,'En muldvarp bor under jorden.',true],[2,'Alle dyr bor i skoven.',false],[2,'Fugle bygger rede.',true],[2,'Hvaler bor i søerne i Danmark.',false]],
  sk:['Tegn et dyr og dets hjem. Skriv, hvor dyret bor.','Jeg har tegnet dyret og dets hjem.','Jeg har skrevet, hvor dyret bor.']},
 A:{
  opd:H('Tænk på, hvad dyret har brug for, og hvad stedet kan give.',[
   [2,'🐟|Hvorfor kan en fisk ikke bo på land?','Den kan ikke trække vejret i luften','Den er bange for sol','Den kan ikke finde vej uden bølger og tang','Den kan ikke finde sten'],
   [2,'🐫|Hvorfor kan en kamel leve i ørkenen?','Den kan klare sig længe uden vand','Den vil bo i sneen','Den drikker saltvand fra havet hver dag','Den er lavet af sand'],
   [2,'🐻‍❄️|Hvorfor kan en isbjørn bo, hvor der er koldt?','Den har tyk pels og et lag fedt','Den har tynd hud','Den har fjer og sover i en varm hule','Den har vinger'],
   [2,'🦆|Hvorfor har en and svømmehud mellem tæerne?','Så den kan svømme godt','Så den kan flyve højt','Så den kan høre de andre ænder','Så den kan klatre'],
   [2,'🐸|Hvorfor bor frøer tit ved vand?','Deres æg skal ligge i vand','De elsker sne','De kan kun spise tang og fisk','De kan ikke hoppe'],
   [3,'🐿️|Hvad bruger et egern sin hale til i et træ?','At holde balancen','At svømme','At fange insekter','At spise'],
   [3,'🦔|Hvorfor har et pindsvin brug for blade og kviste til vinteren?','Til et varmt sted at sove','Til at bygge en høj rede i et træ','Til at lege med','Til at flyve'],
   [3,'🐦|Hvorfor bygger fugle rede?','Så æg og unger er beskyttede','Så katte lettere kan finde dem','Så de kan finde fisk','Så de kan se stjerner'],
   [3,'🌳|Hvad får et dyr i skoven af træerne?','Skjul og mad','Salt og sand','Is og sne','Sodavand'],
   [3,'🐝|Hvorfor har bier brug for blomster?','De henter nektar og pollen','De bygger huse af dem','De skal bruge farverne til at male','De drikker havvand'],
   [3,'🌊|Hvorfor kan en hval ikke bo i en lille sø?','Der er for lidt plads og mad','Hvalen er bange for søer','Hvalen kan ikke svømme','Hvalen kan kun lide kolde farver']]),
  emo:[['🌲','skov'],['🌊','hav'],['🏜️','ørken'],['🏔️','bjerg'],['🏞️','sø'],['🌾','mark'],['🏠','hus'],['❄️','sne']],
  def:H('Tænk på et dyr og dets hjem. Hvad passer til ordet?',[
   [2,'Hvad betyder <b>levested</b>?','Det sted, hvor et dyr eller en plante bor','Det, et dyr spiser','Den måde, som et dyr flytter sig på om natten','En slags vinge'],
   [2,'Hvad betyder <b>føde</b>?','Det, et dyr spiser','Det, et dyr bor i','Det, et dyr lægger','Det, et dyr hører'],
   [2,'Hvad er et <b>skjul</b>?','Et sted, hvor et dyr kan gemme sig','Et sted, hvor man køber sko','Et sted, hvor der aldrig er dyr','Et sted, hvor man kan se langt omkring'],
   [2,'Hvad er et <b>bo</b>?','Et dyrs hjem, hvor det får unger','Et dyrs mad','Et dyrs spor i sneen om vinteren','Et tykt lag pels'],
   [3,'Hvad betyder <b>tilpasset</b>?','At passe godt til det sted, man bor','At være meget stor','At være helt alene','At flytte til et nyt sted hver eneste dag'],
   [3,'Hvad er <b>natur</b>?','Det, der ikke er lavet af mennesker, fx dyr og planter','Et sted, man køber legetøj','Alt det, mennesker bygger, fx huse, broer og veje','Et tv-program'],
   [3,'Hvad betyder <b>vild</b> om et dyr?','Det lever i naturen og ikke hos mennesker','Det er farligt','Det bor i en stald og får mad af bonden','Det er meget lille'],
   [3,'Hvad kalder man dyr, der er vågne om natten?','Nataktive','Dagaktive','Vandaktive','Sneaktive']]),
  oev:[[
   [2,'Hvilket dyr er tilpasset et liv i havet?','Hval','Ræv','Hest','Hare'],
   [2,'Hvilket dyr er tilpasset et liv i ørkenen?','Kamel','Torsk','And','Hvalros'],
   [2,'Hvilket dyr kan klare sig i sne og is?','Isbjørn','Giraf','Papegøje','Løve'],
   [3,'Hvilket dyr bruger sine kløer til at klatre i træer?','Egern','Frø','Torsk','Ko'],
   [3,'Hvilket dyr har svømmehud og kan både svømme og flyve?','And','Hund','Torsk','Hest'],
   [3,'Hvilket dyr er godt til at grave under jorden?','Muldvarp','Flagermus','Svane','Ugle'],
   [3,'Hvilket dyr har lange ben og en lang hals og spiser blade højt oppe?','Giraf','Frø','Mus','And'],
   [3,'Hvilket dyr kan stå helt stille i en sø og vente på fisk?','Hejre','Kat','Elefant','Ko']],[
   [2,'Hvad skal et dyr bruge for at kunne bo et sted?','Mad, vand og et skjul','Kun en stor sø','Kun en rød sten','Kun andre dyr at lege med'],
   [2,'Hvad gør dyrene, hvis en sø bliver tør?','Finder et nyt sted at bo','Får flere unger i søen','Skifter farve','Bliver i mudderet for altid'],
   [3,'Hvad sker der med dyrene, når man fælder en skov?','De mister deres hjem og mad','De får flere huse','De bliver større','De får mere plads til at lege og løbe'],
   [3,'Hvad kan vi gøre for at hjælpe dyr i haven?','Sætte et insekthotel og fuglefoder op','Slå al græsset ned hver dag','Fælde alle buske','Klippe hækken helt ned, mens fuglene har unger'],
   [3,'Hvorfor flytter nogle fugle sydpå om efteråret?','De finder mere mad og varme','De vil gerne se andre landes byer','De glemte deres rede','De er bange for fjer'],
   [3,'Hvorfor er et hult træ et godt sted for en ugle?','Det giver skjul og et sted til reden','Det gynger, så uglen lettere falder i søvn','Det giver salt','Det giver sand']]],
  cats:Q3([['dyr, der svømmer',['🐟|sild','🐟|laks','🐬|delfin','🐋|hval'],'Hvilket dyr lever i vand og <b>svømmer</b>?'],['dyr, der flyver',['🦅|ørn','🦇|flagermus','🦋|sommerfugl','🐝|bi'],'Hvilket dyr kan <b>flyve</b>?'],['dyr, der går på fire ben',['🐶|hund','🐴|hest','🐮|ko','🦊|ræv'],'Hvilket dyr <b>går på fire ben</b>?'],['dyr, der kravler',['🐛|larve','🐌|snegl','🪱|regnorm','🐜|myre'],'Hvilket lille dyr <b>kravler</b> på jorden?']],'Hvilken gruppe passer <b>{}</b> bedst i?'),
  exps:[
   ['💧','Du lægger to våde klude ud på en solskinsdag: den ene i skyggen og den anden i solen. Hvilken bliver tør først?','Kluden i solen','Kluden i skyggen','De bliver lige hurtigt tørre','Ingen af dem bliver tør','Kluden i solen blev tør først. Hvorfor søger snegle skyggen og det fugtige?','De tørrer let ud i solen','De elsker at blive tørre','De kan kun leve i ørkenen','De spiser skygger'],
   ['🪲','Du lægger et stykke træ i skoven og kigger under det efter en uge. Hvad tror du, du finder?','Små dyr som biller og snegle','Store dyr som elefanter','Store dyr som bjørne og løver','Ingen dyr kan bo i skoven','Under træet er der fugtigt og mørkt. Hvad får dyrene derfra?','Skjul og fugt','Lys og varme','Kun salt','Kun sne'],
   ['🐦','Du tæller fugle ved et foderbræt i ti minutter hver dag i en uge. Hvornår tror du, der kommer flest?','Når det er koldt, og jorden er dækket af sne','Når det er sommer','Når solen skinner, og der er mange insekter i luften','Der kommer lige mange hver dag','Om vinteren er der mindre mad i naturen. Hvad hjælper foderbrættet fuglene med?','At finde mad','At finde vand','At bygge huse','At lære at synge'],
   ['🏠','Du bygger et lille insekthotel af pinde og strå og stiller det i haven. Hvad tror du, der sker i efteråret?','Nogle insekter flytter ind','Der kommer elefanter','Hotellet bliver til et hus','Der kommer hvaler','Insekthotellet giver skjul. Hvorfor har insekter brug for skjul om vinteren?','For at være beskyttet mod kulde','For at kunne lære at flyve hurtigt','For at lave honning','For at spise is']],
  af:{t:'dyr, vi så forskellige steder',tab:true,rows:[['🌲','i skoven'],['🏞️','ved søen'],['🌾','på marken'],['🏡','i haven'],['🌊','ved havet']]},
  gaade:H('Hvor bor dyret, og hvad er det godt til? Brug begge dele.',[
   [2,'Jeg bor i havet og trækker luft ind gennem et blåsehul. Hvem er jeg?','Hval','Torsk','Haj','Krabbe'],
   [2,'Jeg bor i ørkenen og kan gå længe uden vand. Hvem er jeg?','Kamel','Torsk','And','Hvalros'],
   [2,'Jeg bor på en bondegård, giver mælk og siger muh. Hvem er jeg?','Ko','Gris','Får','Hest'],
   [3,'Jeg sover i en hule om dagen og flyver om natten. Hvem er jeg?','Flagermus','Høne','Papegøje','Svale'],
   [3,'Jeg ligger på stenene ved havet og elsker fisk. Jeg har en tyk pels. Hvem er jeg?','Sæl','Ræv','Hare','Ko'],
   [3,'Jeg bygger en dæmning af grene i en å. Hvem er jeg?','Bæver','Svane','Hare','Ugle'],
   [3,'Jeg bor i en myretue og arbejder for dronningen. Hvem er jeg?','Myre','Edderkop','Mariehøne','Frø']]),
  jn:[[2,'Alle dyr kan leve alle steder.',false],[2,'En fisk kan trække vejret under vand.',true],[2,'Et dyr har brug for mad, vand og et skjul.',true],[2,'En isbjørn kan leve i ørkenen.',false],
   [3,'Når en skov bliver fældet, mister dyrene deres hjem.',true],[3,'Et insekthotel giver insekter et sted at gemme sig.',true],[3,'Alle fugle bygger rede i træer.',false],[3,'Dyr er tilpasset det sted, de bor.',true],[3,'En kamel kan gå længe uden at drikke.',true],[3,'Pindsvin lever i havet.',false]],
  sk:['Skriv om et dyr, du kender. Hvor bor det, hvad spiser det, og hvor gemmer det sig?','Jeg har skrevet dyrets navn og hvor det bor.','Jeg har skrevet, hvad dyret spiser.','Jeg har skrevet, hvor dyret gemmer sig eller sover.']}});

/* ===== Del 3: Dyrenes unger og dyr om vinteren (Basis) · Livets gang og årstidernes ændringer for dyr (Avanceret) ===== */
part({p:3,e:'🐣',skill:'ndyr',
 idB:['n1_du',null,null,null,null,null,null,null],
 tB:['Opdag: dyreunger','Lær ordene: ungernes navne','Øv: hvem er ungen?','Sortér ungerne efter mor','Undersøg som en forsker: æg og unger','Billeddiagram: dyr på gården','Hav det sjovt: hvem er jeg?','Skriv selv: en dyreunge'],
 tA:['Opdag: dyrs liv og vækst','Lær ordene: æg, larve og unge','Øv: hvordan vokser dyr op?','Sortér og sammenlign: æg eller levende unger','Undersøg som en forsker: hvad sker der om vinteren?','Aflæs tabellen: dyrene om vinteren','Hav det sjovt: gæt dyret og dets unge','Skriv selv: fra æg til voksen'],
 B:{
  opd:H('Tænk på dyret og dets unge. Hvad kalder man dem?',[
   [1,'🐶|Hvad kalder man en hunds unge?','Hvalp','Kalv','Lam','Føl'],
   [1,'🐱|Hvad kalder man en kats unge?','Killing','Hvalp','Kalv','Kylling'],
   [1,'🐮|Hvad kalder man en kos unge?','Kalv','Lam','Føl','Killing'],
   [1,'🐑|Hvad kalder man et fårs unge?','Lam','Føl','Hvalp','Kalv'],
   [1,'🐴|Hvad kalder man en hests unge?','Føl','Lam','Killing','Kalv'],
   [1,'🐔|Hvad kalder man en hønes unge?','Kylling','Killing','Føl','Hvalp'],
   [1,'🦆|Hvad kalder man en ands unge?','Ælling','Kalv','Lam','Killing'],
   [2,'🐸|Hvad kalder man en frøs unge, der bor i vand?','Haletudse','Larve','Hvalp','Flagermus'],
   [2,'🐖|Hvad kalder man en gris\' unge?','Pattegris','Kalv','Hundehvalp','Føl'],
   [2,'🦋|Hvad kommer ud af et sommerfugleæg?','En larve','En fisk','En kylling','En haletudse'],
   [2,'🥚|Hvilket dyr kommer ud af et hønseæg?','En kylling','En kalv','En killing','Et lam'],
   [2,'🍼|Hvad drikker pattedyrs unger først?','Mælk fra deres mor','Saft fra en flaske','Vand fra en sø','Kakao']]),
  emo:EQ([['🐔','kylling'],['🐶','hvalp'],['🐱','killing'],['🐮','kalv'],['🐑','lam'],['🐴','føl'],['🦆','ælling'],['🐸','haletudse'],['🦋','larve'],['🐖','pattegris'],['🐐','kid']],'Hvad hedder dyrets unge?','Hvilket dyr er mor til <b>{}</b>?','Sig først, hvad dyret hedder. Hvad kalder man dets unge?','Sig ungens navn højt. Hvilket stort dyr ligner den?'),
  def:H('Tænk på et dyr, der passer til ordet.',[
   [1,'Hvad kalder man en kats unge?','Killing','Hvalp','Kalv','Ælling'],
   [1,'Hvad kalder man et æg, der er ved at blive til en kylling?','Et rugeæg','Et påskeæg','En kage','En bold'],
   [1,'Hvem passer på de små unger?','Deres mor og far','Postbudet','Dyrlægen og bonden','Naboens bil'],
   [2,'Hvad betyder <b>rede</b>?','Fuglens hjem til æg og unger','Fuglens mad til vinter og forår','Fiskens gæller','Edderkoppens ben'],
   [2,'Hvad betyder <b>klække</b>?','At komme ud af et æg','At spise et æg','At lægge et æg i reden','At koge et æg'],
   [2,'Hvad betyder <b>larve</b>?','En lille unge af et insekt','En voksen bille med to vinger','En fugl med fjer','En hund uden pels'],
   [2,'Hvad betyder <b>dvale</b>?','At sove hele vinteren','At skifte pels hvert år','At flyve sydpå','At spise meget'],
   [2,'Hvad betyder <b>trækfugl</b>?','En fugl, der flyver til varme lande om efteråret','En fugl, der aldrig flyver','En fugl, der bliver i Danmark hele vinteren','En fugl, der kun er hvid']]),
  oev:[W('n1_3B_o0',N.dyrUnge,'Tænk på, hvilket dyr ungen hører til, og sig ungens navn højt.'),W('n1_3B_o1',N.dyrVinter,'Tænk på, om dyret kan finde mad, når der er sne.'),W('n1_3B_o2',N.livscyklus,'Tænk på, hvad der kommer først, og hvad der kommer bagefter.')],
  cats:Q3([['hundefamilien',['🐶|hvalp','🦊|ræv','🐕|hund','🐺|ulv'],'Hvem hører til <b>hundefamilien</b>?'],['dyr, der lægger æg',['🐔|høne','🐦|solsort','🐟|torsk','🦆|and'],'Hvilket dyr <b>lægger æg</b>?'],['dyr, vi får mælk fra',['🐮|ko','🐑|får','🐐|ged','🐃|bøffel'],'Hvilket dyr kan vi <b>få mælk fra</b>?'],['kattefamilien',['🐱|kat','🦁|løve','🐯|tiger','🐆|leopard'],'Hvem hører til <b>kattefamilien</b>?']]),
  exps:[
   ['🥚','Du kigger på et hønseæg med en voksen. Hvad er der inde i skallen?','Blomme og æggehvide','En lille sten','Fjer og et lille gult næb','En lille mus','Inde i et befrugtet æg kan en kylling vokse. Hvad skal ægget have?','Varme','Is','Sne','Salt'],
   ['🐸','Du ser på frøæg i et glas vand, som din lærer har med. Hvad tror du, der kommer ud af æggene?','Små haletudser','Små fugle','Små katte','Små fisk med fjer','Haletudserne bliver til frøer. Hvor bor de, mens de er små?','I vand','På et tag','I en hule','I sneen'],
   ['🐛','Du ser en larve på et blad med en voksen og rører den ikke. Hvad tror du, den spiser?','Blade','Fisk','Is','Sten','Larven spiser og vokser. Hvad bliver den til til sidst?','En sommerfugl','En skildpadde','En fisk','En mus'],
   ['🐑','Du kigger på billeder af en voksen og en unge. Hvad er forskellen på dem?','Ungen er mindre','Ungen er altid større','Ungen har altid vinger','Ungen har ikke ben','En unge vokser. Hvad skal den bruge for at blive stor?','Mad og tryghed','Kun sne','Kun sten','Et fjernsyn og en seng']],
  af:{t:'dyr på gården',rows:[['🐔','høns'],['🐑','får'],['🐮','køer'],['🐖','grise'],['🐴','heste']]},
  gaade:H('Hvilken unge passer til dyret?',[
   [1,'Jeg er en lille hvid dusk med uld. Jeg siger mæh. Hvem er jeg?','Lam','Kalv','Føl','Killing'],
   [1,'Jeg er gul og lille og siger pip. Jeg kommer ud af et æg. Hvem er jeg?','Kylling','Killing','Kalv','Hvalp'],
   [1,'Jeg er lille og siger mjav. Hvem er jeg?','Killing','Hvalp','Kalv','Ælling'],
   [1,'Jeg er lille og siger vov. Hvem er jeg?','Hvalp','Killing','Føl','Lam'],
   [2,'Jeg bor i vand og har hale. Jeg bliver til en frø. Hvem er jeg?','Haletudse','Kylling','Hundehvalp','Hvalp'],
   [2,'Jeg er lille og brun og svømmer efter min mor på vandet. Hvem er jeg?','Ælling','Kalv','Killing','Føl'],
   [2,'Jeg er først en larve og så en puppe. Hvad bliver jeg til?','Sommerfugl','Regnorm','Hest','Gris']]),
  jn:[[1,'En kalv er en kos unge.',true],[1,'Et lam er en hunds unge.',false],[1,'En killing er en kats unge.',true],[1,'En kylling kommer ud af et æg.',true],[1,'En hvalp er en hests unge.',false],
   [2,'En haletudse bliver til en frø.',true],[2,'En larve bliver til en fisk.',false],[2,'Alle dyr lægger æg.',false],[2,'Pindsvinet sover i dvale om vinteren.',true],[2,'Storken flyver sydpå om efteråret.',true],[2,'Ræven sover hele vinteren.',false]],
  sk:['Tegn en dyreunge og skriv, hvad den hedder, og hvem dens mor er.','Jeg har tegnet en dyreunge.','Jeg har skrevet ungens navn og dens mor.']},
 A:{
  opd:H('Tænk på, hvordan dyret er, når det er lille, og når det er stort.',[
   [2,'🐣|Hvad sker der først i en hønes liv?','Et æg bliver lagt','Hønen bliver voksen','Hønen lægger æg','Kyllingen flyver'],
   [2,'🐸|Hvad har en haletudse, som en voksen frø ikke har?','En hale','Øjne','Hud','En mund'],
   [2,'🐛|Hvad er en puppe?','Et hvilestadie, hvor larven bliver til sommerfugl','En unge med pels','En tom skal, som sommerfuglen har smidt væk','En voksen bi'],
   [2,'🐮|Hvorfor drikker en kalv mælk?','Mælken giver mad og kraft til at vokse','Mælken køler kalven ned, når solen skinner','Mælken gør den grøn','Mælken gør den lille'],
   [3,'🦆|Hvorfor følger ællinger efter deres mor?','Hun beskytter dem og viser, hvor de finder mad','Hun er bange for at svømme alene ude på den store sø','De er bange for vand','De vil sove i vandet'],
   [3,'🐢|Hvorfor graver en skildpadde sine æg ned i sandet?','Sandet beskytter og varmer æggene','Sandet gør skallen blød som en pude','Sandet gør æggene lyse','Så æggene kan flyve'],
   [3,'🐟|Hvorfor lægger en fisk mange æg?','Mange æg bliver spist, så nogle kan overleve','Hun vil have mange venner','Mange æg gør vandet varmere for de andre fisk','Hun glemmer, hvor mange hun har'],
   [3,'🦋|Hvad spiser en larve for at kunne vokse?','Blade','Honning','Fisk','Sten'],
   [3,'🐕|Hvorfor har pattedyrs unger brug for deres mor?','De får mælk og passes','De skal lære at flyve','De skal lære at svømme som fisk','De skal lægge æg'],
   [3,'🥚|Hvad sker der, hvis et æg bliver for koldt?','Ungen kan ikke vokse','Ungen vokser hurtigere','Ægget bliver gult','Ægget bliver til sne'],
   [3,'🐦|Hvorfor sidder en fugl på sine æg?','For at holde dem varme','For at gøre dem hårde','For at vise dem til katten','For at tælle dem']]),
  emo:[['🐛','larve'],['🥚','æg'],['🐥','kylling'],['🐸','frø'],['🦋','sommerfugl'],['🐢','skildpadde'],['🦆','and'],['🐟','fisk']],
  def:H('Tænk på dyrets liv fra lille til stor.',[
   [2,'Hvad betyder <b>klække</b>?','At komme ud af et æg','At spise et æg','At gemme et æg','At lægge et nyt æg i reden'],
   [2,'Hvad betyder <b>vokse</b>?','At blive større','At blive mindre','At sove','At gemme sig'],
   [2,'Hvad er en <b>larve</b>?','Et insekts unge','En fiskeunge','En fugleunge','En frøs voksne form'],
   [2,'Hvad er en <b>puppe</b>?','Et stadie mellem larve og sommerfugl','En lille sommerfugl uden farver på vingerne','Et æg i vand','En lille fisk'],
   [3,'Hvad betyder <b>forvandling</b>?','At en krop ændrer sig meget, fx larve til sommerfugl','At to dyr bytter hule med hinanden, når det bliver vinter','At man flytter hjem','At man spiser mere'],
   [3,'Hvad er <b>yngel</b>?','Fiskens unger','Fuglens unger','Katteunger','Frøens æg'],
   [3,'Hvad betyder <b>dvale</b>?','At dyret sover længe og bruger lidt energi','At dyret løber hurtigt','At dyret samler mad sammen til hele familien','At dyret spiser meget'],
   [3,'Hvad betyder <b>trækfugl</b>?','En fugl, der flyver til varme lande om efteråret','En fugl, der aldrig flyver','En fugl, der bliver i Danmark hele vinteren','En fugl, der bor på en gård']]),
  oev:[[
   [2,'Hvad er rækkefølgen for en sommerfugl?','Æg, larve, puppe, sommerfugl','Larve, æg, sommerfugl, puppe','Puppe, æg, larve, sommerfugl','Sommerfugl, larve, æg, puppe'],
   [2,'Hvad er rækkefølgen for en frø?','Æg, haletudse, frø','Frø, æg, haletudse','Haletudse, frø, æg','Frø, haletudse, æg'],
   [2,'Hvad kommer efter æg hos en høne?','Kylling','Høne','Larve','Haletudse'],
   [3,'Hvilket dyr gennemgår en forvandling?','Sommerfuglen','Skildpadden','Katten','Hesten'],
   [3,'Hvilket dyr føder levende unger?','Kat','Høne','Frø','Edderkop'],
   [3,'Hvilket dyr lægger æg?','Fugl','Hund','Ko','Hest'],
   [3,'Hvilket dyr lægger æg i vand?','Frø','Hund','Ko','Hest'],
   [3,'Hvilken unge ligner slet ikke sin mor?','Larven','Hvalpen','Kalven','Lammet']],[
   [2,'Hvad gør pindsvinet om vinteren?','Sover i dvale','Flyver sydpå','Svømmer i søen','Bygger bro'],
   [2,'Hvorfor flyver storken sydpå?','Den finder mere mad og varme','Den er træt af Danmark','Den kan ikke lide at bo på hustage','Den vil sove i havet'],
   [3,'Hvorfor får hare og ræv tykkere pels om vinteren?','For at holde varmen','For at blive tungere','For at kunne flyve','For at blive grønne'],
   [3,'Hvorfor skifter nogle dyr til hvid pels om vinteren?','Så de er svære at se i sneen','Så de kan flyve','Så de kan svømme','Så de bliver varmere end sne'],
   [3,'Hvad gør egernet om efteråret?','Gemmer nødder til vinteren','Flyver til varme lande','Sover i en sø','Bygger et hus af is'],
   [3,'Hvad er forskellen på dvale og at trække sydpå?','Dvale er søvn, og at trække er at flytte','Dvale er en slags mad, og at trække er en leg','Dvale er at flyve','At trække er at sove'],
   [3,'Hvorfor sover bier ikke i dvale?','De holder varmen sammen i bistadet','De kan ikke sove','De flyver til Afrika om efteråret','De er altid sultne'],
   [3,'Hvilket dyr kan du se hele vinteren i haven?','Solsort','Stork','Svale','Frø']]],
  cats:Q3([['lægger æg på land',['🐔|høne','🦉|ugle','🐢|skildpadde','🦋|sommerfugl'],'Hvilket dyr <b>lægger æg på land</b>?'],['lægger æg i vand',['🐸|frø','🐟|torsk','🐟|laks','🐠|tropefisk'],'Hvilket dyr <b>lægger æg i vand</b>?'],['føder unger på land',['🐶|hund','🐮|ko','🐱|kat','🦔|pindsvin'],'Hvilket dyr <b>føder unger på land</b>?'],['føder unger i havet',['🐬|delfin','🐋|blåhval','spækhugger','kaskelothval'],'Hvilket dyr <b>føder unger i havet</b>?']],'Hvad passer til <b>{}</b>?'),
  exps:[
   ['🥚','Du lægger et rugeæg i en varm kasse og et i en kold kasse (en voksen styrer det). Hvilket æg kan blive til en kylling?','Det i den varme kasse','Det i den kolde kasse','Begge to','Ingen af dem','Ægget skal holdes varmt. Hvem sørger for det i naturen?','Hønen, der sidder på det','Månen, der lyser på det om natten','Vinden','Solen alene'],
   ['🐛','Du ser på billeder af en sommerfugls liv. Hvilket trin kommer lige efter larven?','Puppen','Ægget','Sommerfuglen','Haletudsen','Larven bliver en puppe. Hvorfor kalder man det en forvandling?','Kroppen ændrer sig meget','Larven bliver bare større','Larven skifter navn','Larven flytter'],
   ['🦔','Du stiller en kasse med blade og kviste ud i haven til efteråret. Hvem tror du flytter ind?','Et pindsvin','En elefant','En krokodille','En kamel','Pindsvinet bruger bladene som seng. Hvorfor?','Det holder på varmen','Det skal bygge et hus til sine venner','Det er et legetøj','Det skal flyve'],
   ['🐦','Du tæller svaler på en tråd i august og igen i november. Hvad tror du, du ser?','Færre i november','Flere i november','Lige mange','Kun hvide svaler','Svalerne er rejst. Hvorfor?','Der er ikke nok insekter om vinteren','De er sultne efter sne','De vil gerne se elefanterne i Afrika','De skal i skole']],
  af:{t:'dyr om vinteren i en park',tab:true,rows:[['🐦','solsorte'],['🐿️','egern'],['🦌','rådyr'],['🐇','harer'],['🦊','ræve']]},
  gaade:H('Læs, hvad dyret gør, og hvordan det ser ud.',[
   [2,'Jeg er den lille unge af en frø og bor i vand med hale. Hvem er jeg?','Haletudse','Pattegris','Killing','Hvalp'],
   [2,'Jeg sover hele vinteren, og jeg har pigge. Hvem er jeg?','Pindsvin','Hare','Flagermus','Egern'],
   [3,'Jeg flyver sydpå om efteråret og har lange røde ben. Hvem er jeg?','Stork','Spurv','Mus','Ræv'],
   [3,'Jeg er først et æg, så en larve, så en puppe. Hvem er jeg?','Sommerfugl','Fugl','Skildpadde','Hund'],
   [3,'Jeg gemmer nødder i jorden til vinteren. Hvem er jeg?','Egern','Frø','Ugle','Fisk'],
   [3,'Jeg sover om dagen med hovedet nedad og flyver om natten. Min unge får mælk. Hvem er jeg?','Flagermus','Ugle','Sommerfugl','Pindsvin'],
   [2,'Jeg er gul og pibende og kommer ud af et æg. Hvem er jeg?','Kylling','Killing','Kalv','Hvalp']]),
  jn:[[2,'En sommerfugl er først en larve.',true],[2,'Pattedyr lægger æg i vand.',false],[2,'Fugle sidder på deres æg for at holde dem varme.',true],[2,'En haletudse har ben, når den er helt ny.',false],
   [3,'Alle dyr sover hele vinteren.',false],[3,'Nogle dyr får tykkere pels om vinteren.',true],[3,'Egern gemmer mad til vinteren.',true],[3,'En larve ligner sin voksne sommerfugl.',false],[3,'Fisk lægger æg i vand.',true],[3,'Trækfugle flyver mod nord om efteråret.',false]],
  sk:['Vælg et dyr og skriv eller tegn, hvordan det vokser op fra æg eller unge til voksen.','Jeg har skrevet dyrets navn.','Jeg har vist mindst to trin i dyrets liv.','Jeg har sat trinene i den rigtige rækkefølge.']}});

/* ===== Del 4: Planter, frø, træer og blade (Basis) · Planters behov, dele og ændringer (Avanceret) ===== */
part({p:4,e:'🌱',skill:'ndyr',
 idB:['n1_pd',null,'n1_lc','n1_ps',null,null,null,null],
 tB:['Opdag: planternes dele','Lær ordene: frø, rod og blad','Øv: fra frø til blomst','Sortér: hvad spiser vi af planten?','Undersøg som en forsker: frø og vand','Billeddiagram: træer og blade','Hav det sjovt: gæt planten','Skriv selv: min plante'],
 tA:['Opdag: hvad en plante har brug for','Lær ordene: fagord om planter','Øv: hvad gør planternes dele?','Sortér og sammenlign planter','Undersøg som en forsker: lys og vand','Aflæs tabellen: planten vokser','Hav det sjovt: påstande om planter','Skriv selv: en plantes vækst'],
 B:{
  opd:H('Tænk på en plante, du kender. Hvad har den?',[
   [1,'🌻|Hvor sidder rødderne på en plante?','Nede i jorden','Oppe i blomsten','På bladene','I luften'],
   [1,'🌱|Hvad skal en plante have for at vokse?','Vand og lys','Mælk og saft','Sand og sten','Slik og salt'],
   [1,'🍎|Hvad vokser der på et æbletræ?','Æbler','Bananer','Kartofler','Gulerødder'],
   [1,'🥕|Hvor vokser gulerødder?','Nede i jorden','Oppe i træerne','I vandet','På taget'],
   [1,'🍃|Hvilken farve har bladene oftest om sommeren?','Grønne','Blå','Sorte','Lilla'],
   [1,'🌰|Hvad kommer en plante fra?','Et frø','Et æg','En sten','En sky'],
   [1,'🐝|Hvad henter bierne i blomsterne?','Nektar','Mælk','Sten','Vand'],
   [1,'🥀|Hvad sker der med en plante, der ikke får vand?','Den visner','Den vokser hurtigere','Den bliver blå','Den får flere blade'],
   [2,'🌳|Hvad hedder den tykke del af et træ, som holder det oppe?','Stammen','Roden','Frøet','Blomsten'],
   [2,'🍂|Hvad sker der med mange træers blade om efteråret?','De falder af','De bliver til sne','De flyver sydpå','De bliver til frugter'],
   [2,'🌲|Hvilket træ har nåle i stedet for blade?','Gran','Eg','Bøg','Æble'],
   [2,'🌷|Hvad kommer efter blomsten på en plante?','Frø eller frugt','En fisk','En sten','Nåle eller kogler']]),
  emo:[['🌸','blomst'],['🌳','træ'],['🍁','blad'],['🌰','nød'],['🌱','spire'],['🥕','gulerod'],['🍎','æble'],['🌽','majs'],['🍅','tomat'],['🌻','solsikke'],['🍄','svamp'],['🌲','gran']],
  def:H('Tænk på planten og dens dele.',[
   [1,'Hvad er et <b>frø</b>?','Noget, en ny plante kan vokse af','Noget, en fisk spiser','Noget, man skriver med','Noget, en plante smider væk om natten'],
   [1,'Hvad gør <b>rødderne</b>?','Suger vand op og holder planten fast','Laver blomster','Fanger fisk','Fanger lys fra solen og laver planternes mad'],
   [1,'Hvad er en <b>blomst</b>?','Den farvede del af en plante','Det grønne på en gren','Et dyrs hjem','Den del, der sidder nede i jorden'],
   [2,'Hvad er <b>stilken</b>?','Den lange del, der bærer bladene og blomsten','Den flade del, der fanger lyset fra solen','Plantens rod','En lille fisk'],
   [2,'Hvad betyder <b>spire</b>?','En lille ny plante, der kommer op af et frø','En stor sten','En gammel gren','Et gammelt blad, der falder ned fra et træ'],
   [2,'Hvad betyder <b>løvfældende</b> træ?','Et træ, der taber bladene om efteråret','Et træ, der aldrig vokser','Et træ uden rødder','Et træ, der er grønt og har nåle hele året'],
   [2,'Hvad er <b>frugt</b>?','Den del, der gemmer frøene, fx et æble','Et grønt blad','Den del, der suger vand op af jorden','En stilk'],
   [2,'Hvad er et <b>bær</b>?','En lille saftig frugt, fx et jordbær','En stor sten','Et slags blad','En rod, man kan spise, fx en gulerod']]),
  oev:[W('n1_4B_o0',N.plantBehov,'Tænk på en plante, du har set. Hvad har den på sig, og hvad skal den have?'),W('n1_4B_o1',N.livscyklus,'Tænk på, hvad der kommer først, og hvad der kommer bagefter.'),W('n1_4B_o2',N.plantDel,'Tænk på, om det vokser nede i jorden eller oppe i luften.')],
  cats:Q3([['roden',['🥕|gulerod','🌱|radise','🍠|rødbede','🥕|pastinak'],'Hvor er det <b>roden</b>, vi spiser?'],['frugten',['🍎|æble','🍅|tomat','🍓|jordbær','🥒|agurk'],'Hvor er det <b>frugten</b>, vi spiser?'],['bladene',['🥬|salat','🥬|spinat','🥬|grønkål','🌿|persille'],'Hvor er det <b>bladene</b>, vi spiser?'],['frøene',['🫛|ærter','🌾|hvede','🌽|majs','🌻|solsikkekerner'],'Hvor er det <b>frøene</b>, vi spiser?']],'Hvilken del spiser vi af <b>{}</b>?'),
  exps:[
   ['🌰','Du lægger en bønne i fugtig jord i et bæger og stiller det på et vindue. Hvad tror du, der sker efter nogle dage?','Der kommer en lille spire','Bønnen bliver til en sten','Bønnen bliver til en fugl','Der sker ikke noget som helst','Bønnen får vand og varme. Hvad kommer først op?','Roden og så spiren','Blomsten','Frugten','Et blad med frugter'],
   ['💧','Du har to planter. Den ene får vand hver dag, den anden får ikke noget. Hvad sker der efter en uge?','Den uden vand visner','Den uden vand vokser mest','De bliver begge til sten','Begge bliver blå','Planten uden vand visner. Hvorfor?','Planter har brug for vand','Planter vil have mælk','Planter vil helst stå i skygge','Planter er bange for lys'],
   ['🍂','Du samler blade i skoven en dag i efteråret og lægger dem i en række. Hvad kan du se?','De har forskellige former og farver','De er alle blå','De er lige store og har samme farve','De har alle ben','Bladene falder af træerne om efteråret. Hvorfor?','Træet hviler om vinteren','Træet vil flyve','Træet vil have sne','Træet har fået nok blade'],
   ['🌱','Du måler en bønneplante med en lineal hver dag i en uge. Hvad tror du, der sker med målet?','Det bliver større','Det bliver mindre','Det er det samme hele ugen','Planten forsvinder','Planten bliver højere. Hvad er det, planten gør?','Vokser','Sover','Flyver','Svømmer']],
  af:{t:'træer i en park',rows:[['🌲','graner'],['🌳','egetræer'],['🌳','bøgetræer'],['🌳','birketræer'],['🍎','æbletræer']]},
  gaade:H('Tænk på planten og dens frugt eller blomst.',[
   [1,'Jeg er gul og stor og kigger mod solen. Hvem er jeg?','Solsikke','Rødbede','Tomat','Salat'],
   [1,'Jeg er rød og rund og vokser på et træ. Hvem er jeg?','Æble','Gulerod','Sten','Fisk'],
   [1,'Jeg er orange og vokser i jorden. Kaniner kan lide mig. Hvem er jeg?','Gulerod','Æble','Banan','Jordbær'],
   [1,'Jeg er grøn og sidder på et træ. Om efteråret falder jeg af. Hvem er jeg?','Blad','Sten','Fisk','Frø'],
   [2,'Jeg er lille og hård. Af mig kan der vokse en plante. Hvem er jeg?','Frø','Sten','Blad','Gren'],
   [2,'Jeg er grøn hele året og har nåle. Hvem er jeg?','Gran','Eg','Bøg','Birk'],
   [2,'Jeg sidder under jorden og suger vand. Hvem er jeg?','Rod','Blomst','Blad','Frugt']]),
  jn:[[1,'Planter har brug for vand og lys.',true],[1,'Rødder sidder oppe i luften.',false],[1,'Et frø kan blive til en plante.',true],[1,'Alle blade er røde.',false],[1,'Gulerødder vokser nede i jorden.',true],
   [2,'Et æble er en frugt.',true],[2,'Gran har nåle.',true],[2,'Alle træer taber bladene om efteråret.',false],[2,'Man kan spise bladene af salat.',true],[2,'En plante kan leve godt uden lys.',false],[2,'En spire kommer op af et frø.',true]],
  sk:['Tegn en plante med rod, stilk, blad og blomst. Skriv, hvad delene hedder.','Jeg har tegnet en plante.','Jeg har skrevet navnene på mindst tre dele.']},
 A:{
  opd:H('Tænk på, hvad planten får, og hvad den gør med det.',[
   [2,'🌞|Hvad bruger planten solens lys til?','At lave sin egen mad','At få varme fødder','At holde jorden varm','At svømme'],
   [2,'💧|Hvad suger planter op med rødderne?','Vand','Lys','Sne','Sand'],
   [2,'🌸|Hvorfor har blomster flotte farver og duft?','De lokker bier og sommerfugle til','De vil være pæne til fest','De holder regnen væk fra resten af planten','De skal gøre jorden varm'],
   [2,'🌰|Hvad har et frø brug for for at spire?','Vand og varme','Kun sne','Kun sten','Kun mørke og tørke'],
   [3,'🍃|Hvad gør bladene for planten?','Fanger lys og laver mad','Suger vand op','Lokker bier til','Holder den fast i jorden'],
   [3,'🌿|Hvorfor bøjer en plante i vindueskarmen sig mod vinduet?','Den vokser mod lyset','Den vil kigge ud','Den er bange for mørket','Vinden skubber den'],
   [3,'🐝|Hvad flytter bier fra blomst til blomst?','Pollen','Sten','Regnvand','Salt'],
   [3,'🍎|Hvad er der inde i et æble?','Frø','Fisk','Sten','Sne'],
   [3,'🌳|Hvorfor har et træ en tyk stamme?','Den holder træet oppe og leder vand op','Den skal gemme dyr','Den er bare pæn','Den er blød, så træet kan bøje sig i vinden'],
   [3,'🍂|Hvorfor mister mange træer bladene om efteråret?','Dagene bliver korte og kolde','Træerne er sultne','De vil lege med vinden','Træerne giver plads til fuglenes reder'],
   [3,'🌱|Hvad er det første, der vokser ud af et frø?','En lille rod','Et æble','En blomst','Et stort blad']]),
  emo:[['🌱','spire'],['🌰','nød'],['🪴','potteplante'],['🌳','løvtræ'],['🌲','nåletræ'],['🌼','blomst'],['🍂','efterårsblade'],['🌾','korn']],
  def:H('Tænk på en plante, du kender. Hvad passer til ordet?',[
   [2,'Hvad betyder <b>spire</b>?','At et frø begynder at vokse','At en blomst folder sig ud','At et blad falder af','At man spiser en plante'],
   [2,'Hvad betyder <b>vokse</b>?','At blive større over tid','At blive mindre','At skifte farve fra gul til rød','At ligge på jorden'],
   [2,'Hvad er <b>pollen</b>?','Støv fra blomster, som bier flytter','Saft fra stilken, som dyr drikker','En slags sne','Et frø i jorden'],
   [2,'Hvad er <b>nektar</b>?','Sød saft i blomster','Tørt støv på blade','En sten','Et blad'],
   [3,'Hvad betyder <b>bestøve</b>?','At føre pollen fra blomst til blomst','At flytte en blomst til en ny potte','At plukke en blomst','At grave en blomst op'],
   [3,'Hvad er <b>fotosyntese</b> et svært ord for?','At planter laver mad af lys, vand og luft','At planter taber bladene, når det bliver koldt','At planter får unger','At planter flytter'],
   [3,'Hvad er <b>bark</b>?','Træets beskyttende yderside','Træets lange, tynde grene','Træets frø','Træets blomst'],
   [3,'Hvad er et <b>løvtræ</b>?','Et træ med brede blade','Et træ, der er grønt hele året','Et træ uden rødder','Et træ uden stamme']]),
  oev:[[
   [2,'Hvad gør roden?','Suger vand og holder planten fast','Laver blomster','Fanger lys','Laver frø og lokker bier til sig'],
   [2,'Hvad gør stilken?','Bærer bladene og leder vand op','Fanger insekter','Suger vand op af jorden og laver frø','Laver rødder'],
   [2,'Hvad gør blomsten?','Gør, at planten kan få frø','Suger vand','Holder planten fast','Fanger lys og laver planternes mad'],
   [3,'Hvad sker der med en plante uden lys?','Den bliver bleg og svag','Den bliver stærkere','Den vokser hurtigere og bliver grøn','Den får flere blomster'],
   [3,'Hvad sker der med en plante, der får for lidt vand?','Bladene hænger og visner','Den vokser dobbelt så hurtigt','Den bliver til en sten','Den får vinger'],
   [3,'Hvad får et frø til at spire?','Vand og varme','Kun lys','Kun kulde','Kun luft uden vand'],
   [3,'Hvad bruger planter, når de laver mad?','Lys, vand og luft','Sten og sne','Salt og sand','Mælk, saft og honning'],
   [3,'Hvor kommer frøene fra på en blomst?','Fra blomsten, efter bierne har været der','Fra rødderne','Fra jorden alene','Fra bladene, når de falder ned om efteråret']],[
   [2,'Hvilken del af planten spiser vi, når vi spiser en gulerod?','Roden','Blomsten','Frøene','Stilken'],
   [2,'Hvilken del spiser vi, når vi spiser salat?','Bladene','Roden','Frugten','Frøene'],
   [2,'Hvilken del spiser vi, når vi spiser broccoli?','Blomsten','Rødderne','Bladene','Frøene'],
   [3,'Hvilken del spiser vi, når vi spiser ærter?','Frøene','Roden','Blomsten','Stilken'],
   [3,'Hvilken del spiser vi, når vi spiser rabarber?','Stilkene','Rødderne','Frøene','Blomsten'],
   [3,'Hvilken del er en tomat?','En frugt med frø','En rod med blade','Et blad','En stilk'],
   [3,'Hvad bruger vi hvedekorn til?','Mel til brød','Saft til at drikke','Mælk','Sten']]],
  cats:Q3([['løvtræer',['🌳|eg','🌳|bøg','🌳|birk','🍎|æbletræ'],'Hvad er et <b>løvtræ</b>?'],['nåletræer',['🌲|gran','🌲|fyrretræ','🌲|ædelgran','🌲|lærketræ'],'Hvad er et <b>nåletræ</b>?'],['dele under jorden',['🥕|gulerod','🥔|kartoffel','🌱|radise','🌱|rødder'],'Hvilken plantedel sidder <b>nede i jorden</b>?',['løvtræer','nåletræer']],['dele over jorden',['🍁|blad','🌸|blomst','🌿|stilk','🍎|frugt'],'Hvilken plantedel sidder <b>over jorden</b>?',['løvtræer','nåletræer']]]),
  exps:[
   ['🌱','Du sætter to bønner i jord. Den ene står i lyset, og den anden i en mørk skuffe. Begge får vand. Hvad tror du, der sker?','Bønnen i lyset bliver grøn og stærk','Bønnen i lyset visner','Bønnen i skuffen bliver høj og mørkegrøn','Ingen af dem vokser','Bønnen i skuffen er bleg og svag. Hvad mangler den?','Lys','Is','Sand','Salt'],
   ['🌿','Du sætter en hvid blomst i vand med blå farve. Hvad tror du, der sker efter en dag?','Blomsten får blå ender','Blomsten bliver rød','Blomsten bliver til sten','Blomsten falder sammen med det samme','Farven er suget op gennem stilken. Hvad viser det?','At vand kan stige op gennem planten','At blomster elsker farver','At blade kan skifte farve om natten','At stilken er tom'],
   ['🌰','Du lægger tre frø i en våd serviet og tre i en tør. Hvilke frø spirer først?','De i den våde serviet','De i den tørre serviet','De spirer lige hurtigt','Ingen spirer','Frø spirer, når de får vand. Hvad kalder vi det, vi gættede før?','En forudsigelse','En fejl','En konklusion på forsøget','Et træ'],
   ['📏','Du måler din bønneplante hver anden dag og skriver tallene i en tabel. Hvad kan tabellen vise?','Hvor meget planten vokser','Hvor mange fisk der er','Hvor tung potten er blevet','Hvem der har fødselsdag','Planten voksede mest første uge. Hvad kan det betyde?','Den fik lys og vand','Den var bange','Den ville flyve','Den fik for lidt vand']],
  af:{t:'planter i skolehaven',tab:true,rows:[['🌷','tulipaner'],['🌻','solsikker'],['🥕','gulerødder'],['🥬','salathoveder'],['🌹','roser']]},
  gaade:H('Tænk på, hvilken plante eller hvilken del af planten der taler.',[
   [2,'Jeg er en høj plante med gule kronblade og et stort hoved med mange kerner. Hvem er jeg?','Solsikke','Gran','Salat','Radise'],
   [2,'Jeg er et træ, som beholder mine nåle hele året. Hvem er jeg?','Gran','Bøg','Eg','Birk'],
   [3,'Jeg lokker bier med duft og farve. Hvad er jeg?','Blomst','Sten','Rod','Stamme'],
   [3,'Jeg er under jorden og suger vand. Hvad er jeg?','Rod','Blomst','Blad','Frugt'],
   [3,'Jeg er lille, og der kan vokse en plante ud af mig. Hvad er jeg?','Frø','Sten','Fisk','Nål'],
   [3,'Jeg laver mad af lys. Hvem er jeg?','Bladet','Roden','Stammen','Blomsten'],
   [3,'Jeg falder af træet om efteråret og er ofte gul eller rød. Hvad er jeg?','Blad','Frugt','Rod','Frø']]),
  jn:[[2,'Planter har brug for lys.',true],[2,'Bier hjælper planter med at få frø.',true],[2,'En sten kan spire som et frø.',false],[2,'Bladene fanger lys.',true],
   [3,'De fleste planter spiser små dyr for at få mad.',false,'Tænk på, hvad bladene bruger lyset til.'],[3,'Nåletræer har nåle i stedet for blade.',true],[3,'En plante kan vokse uden vand i flere måneder.',false],[3,'Roden suger vand op fra jorden.',true],[3,'Et frø er en plante, der er blevet voksen.',false],[3,'Løvtræer taber bladene om efteråret.',true]],
  sk:['Skriv eller tegn, hvordan et frø bliver til en plante. Vis mindst tre trin.','Jeg har tegnet eller skrevet frøet.','Jeg har vist mindst tre trin.','Jeg har sat trinene i den rigtige rækkefølge.']}});

/* ===== Del 5: Årstider, måneder og dag og nat (Basis) · Ændringer i himmel og landskab (Avanceret) ===== */
part({p:5,e:'🍂',skill:'njord',
 idB:[null,null,'n1_md',null,null,null,null,null],
 tB:['Opdag: de fire årstider','Lær ordene: årstider og måneder','Øv: måneder og årstider','Sortér: hvad hører til hvilken årstid?','Undersøg som en forsker: dag og nat','Billeddiagram: vejret i en måned','Hav det sjovt: gæt årstiden','Skriv selv: min yndlingsårstid'],
 tA:['Opdag: sol, måne og stjerner','Lær ordene: døgn, år og skygge','Øv: hvorfor skifter dag og nat?','Sortér og sammenlign: dag, nat og årstid','Undersøg som en forsker: skyggen og solen','Aflæs tabellen: lyse timer','Hav det sjovt: påstande om himlen','Skriv selv: en dag og en nat'],
 B:{
  opd:H('Tænk på, hvad du ser og gør i årstiden.',[
   [1,'🌸|Hvilken årstid kommer efter vinteren?','Forår','Sommer','Efterår','Jul'],
   [1,'☀️|I hvilken årstid er det oftest varmest?','Sommer','Vinter','Forår','Efterår'],
   [1,'🍂|I hvilken årstid falder bladene af træerne?','Efterår','Sommer','Forår','Vinter'],
   [1,'☃️|I hvilken årstid er det koldest?','Vinter','Sommer','Efterår','Forår'],
   [1,'🏖️|Hvad gør vi tit om sommeren?','Bader i havet','Kælker','Løber på skøjter','Bygger snemænd'],
   [1,'⛄|Hvad kan vi bygge, når der er sne?','En snemand','Et sandslot','En blomst','En svømmehal'],
   [1,'🌰|Hvad samler vi om efteråret?','Kastanjer','Jordbær','Påskeæg','Muslinger'],
   [2,'📅|Hvor mange årstider er der?','Fire','Tre','To','Seks'],
   [2,'🎄|I hvilken måned er det jul?','December','Oktober','Marts','August'],
   [2,'🐣|I hvilken årstid får mange dyr unger?','Forår','Vinter','Efterår'],
   [2,'🌅|Hvornår er dagene længst i Danmark?','Om sommeren','Om vinteren','Om efteråret','Om foråret']]),
  emo:[['☀️','sol'],['🍂','visne blade'],['❄️','snefnug'],['🌙','måne'],['⛄','snemand'],['🌈','regnbue'],['🎃','græskar'],['🏖️','strand'],['🌷','tulipan'],['🌰','kastanje'],['🎄','juletræ']],
  def:H('Tænk på, hvad du ser og gør i den årstid eller tid.',[
   [1,'Hvad er et <b>døgn</b>?','En dag og en nat sammen','En uge','En måned','En hel uge med skoledage'],
   [1,'Hvad er et <b>år</b>?','Tolv måneder','Fireogtyve timer','Tre måneder','To timer'],
   [1,'Hvad er en <b>måned</b>?','Ca. fire uger','Én dag','Halvtreds dage','Fem minutter'],
   [1,'Hvilken måned kommer efter januar?','Februar','Marts','December','April'],
   [2,'Hvad er en <b>uge</b>?','Syv dage','Tre dage','Ti dage','Tolv dage'],
   [2,'Hvad betyder <b>solopgang</b>?','Når solen kommer op om morgenen','Når solen står højest midt på dagen','Når solen er væk i en uge','Når solen er kold'],
   [2,'Hvad kalder man tiden, hvor man har fri fra skole?','Ferie','Prøve','Madpakke','Time'],
   [2,'Hvad betyder <b>efterår</b>?','Årstiden mellem sommer og vinter','Årstiden mellem vinter og sommer','Årstiden med flest blomster','Årstiden med længst dag']]),
  oev:[W('n1_5B_o0',N.maaned,'Sig årets måneder i rækkefølge: januar, februar og så videre.'),W('n1_5B_o1',N.aarEvent,'Tænk på, hvad du ser og gør i hver årstid.'),W('n1_5B_o2',N.dagNat0,'Tænk på, hvad du ved om dagen, natten, ugen og året.')],
  cats:Q3([['forår',['🌷|tulipan','🐣|kylling','🌱|spire','🐥|påske'],'Hvad passer bedst til <b>foråret</b>?'],['sommer',['🏖️|strand','🍓|jordbær','🍦|isvaffel','🩳|shorts'],'Hvad passer bedst til <b>sommeren</b>?'],['efterår',['🍂|visne blade','🌰|kastanje','🍄|svamp','🎃|græskar'],'Hvad passer bedst til <b>efteråret</b>?'],['vinter',['⛄|snemand','🛷|kælk','🎄|juletræ','🧣|halstørklæde'],'Hvad passer bedst til <b>vinteren</b>?']],'Hvilken årstid passer bedst til <b>{}</b>?'),
  exps:[
   ['🌞','Du ser på solen kl. 12 og kl. 18 en sommerdag. Hvornår står solen højest?','Kl. 12','Kl. 18','Det er det samme','Solen er væk begge gange','Solen står højest midt på dagen. Hvad sker der med den hen på aftenen?','Den går ned','Den bliver til sne','Den bliver til en måne','Den bliver blå'],
   ['🌡️','Du ser på et termometer ude hver morgen i en uge i vinter. Hvad tror du, du ser?','Små tal, tæt på nul','Store tal, tæt på hundrede','Tal på 50','Ingen tal','Termometeret viser små tal om vinteren. Hvad betyder det?','Det er koldt','Det er varmt','Det er sommer','Det er nat'],
   ['🍂','Du samler blade fra fire træer en dag i oktober. Hvad tror du, du ser?','Gule, røde og brune blade','Kun blå blade','Lysegrønne blade og små knopper','Kun grønne blade','Bladene falder af om efteråret. Hvorfor?','Træerne gør sig klar til vinteren','Træerne vil have mere regn og vind','Træerne er sultne','Træerne er varme'],
   ['⏱️','Du spørger, hvor længe det er lyst en dag i december og en dag i juni. Hvad tror du?','Længst lyst i juni','Længst lyst i december','Lige lang tid','Det er altid mørkt','Om sommeren er dagene lange. Hvad er der om vinteren?','Korte dage og lange nætter','Dage uden aften','Lange dage og korte nætter','Ingen nat']],
  af:{t:'vejret i en måned',sum:false,rows:[['☀️','solskinsdage'],['🌧️','regndage'],['☁️','overskyede dage'],['❄️','snedage'],['💨','blæsende dage']]},
  gaade:H('Hvad hører med til årstiden?',[
   [1,'Jeg er kold og hvid og falder fra himlen om vinteren. Hvad er jeg?','Sne','Regn','Sand','Mel'],
   [1,'Jeg er årstiden, hvor det er varmt, og vi bader. Hvem er jeg?','Sommer','Vinter','Efterår','Forår'],
   [1,'Jeg er årstiden, hvor bladene falder af. Hvem er jeg?','Efterår','Forår','Sommer','Vinter'],
   [1,'Jeg er årstiden, hvor påskeliljerne kommer. Hvem er jeg?','Forår','Efterår','Vinter','Sommer'],
   [2,'Jeg lyser om natten og skifter form. Hvem er jeg?','Månen','Solen','Skyen','Regnbuen','Tænk på, hvad du kan se på himlen.'],
   [2,'Jeg lyser om dagen og varmer. Hvem er jeg?','Solen','Månen','Stjernen','Sneen','Tænk på, hvad du kan se på himlen.'],
   [2,'Jeg er en måned om sommeren og starter med j. Hvem er jeg?','Juli','Marts','Oktober','December']]),
  jn:[[1,'Der er fire årstider.',true],[1,'Det sner tit om sommeren.',false],[1,'Solen skinner om dagen.',true],[1,'Man kan se stjerner om natten.',true],[1,'Bladene falder af om foråret.',false],
   [2,'December er en vintermåned.',true],[2,'Juli er en vintermåned.',false],[2,'Et døgn er 24 timer.',true],[2,'Dagene er længst om vinteren.',false],[2,'Der er tolv måneder i et år.',true],[2,'Efteråret kommer før sommeren.',false]],
  sk:['Tegn din yndlingsårstid. Skriv, hvad du kan lide ved den.','Jeg har tegnet årstiden.','Jeg har skrevet årstidens navn og én ting, jeg kan lide.']},
 A:{
  opd:H('Tænk på, hvad du ved om solen og månen.',[
   [2,'🌅|Hvor står solen op?','I øst','I vest','I nord','Under jorden'],
   [2,'🌇|Hvor går solen ned?','I vest','I øst','I nord','I havet'],
   [2,'🌙|Hvorfor kan vi se månen om natten?','Solen lyser på den','Den er en lampe','Den brænder','Den er lavet af lys'],
   [2,'⭐|Hvorfor kan vi ikke se stjernerne om dagen?','Solens lys er for stærkt','Stjernerne er slukkede','De er flyttet','Stjernerne er fløjet om bag månen'],
   [3,'🌍|Hvorfor bliver det nat?','Jorden drejer, og vi vender væk fra solen','Skyerne samler sig hver aften og lukker lyset ude','Månen dækker solen','Skyerne bliver sorte'],
   [3,'🌓|Hvad sker der med månens form i løbet af en måned?','Den skifter mellem tynd og rund','Den skifter mellem blå og grøn','Den bliver firkantet','Den forsvinder for evigt'],
   [3,'🕰️|Hvor lang tid tager det for Jorden at dreje en gang rundt om sig selv?','Et døgn','En måned','Et år','En time'],
   [3,'🗓️|Hvor lang tid tager det for Jorden at gå en gang rundt om solen?','Et år','Et døgn','En måned','En uge'],
   [3,'🍁|Hvorfor er dagene korte om vinteren?','Jorden hælder, så vi får mindre lys','Solen sover længere','Solen er længere væk fra Danmark om dagen','Vinden blæser lyset væk'],
   [3,'🌫️|Hvad kalder man en dag med tykke skyer over hele himlen?','Overskyet','Klart vejr','Stjerneklart','Solskin'],
   [3,'☀️|Hvorfor er det varmere om sommeren?','Solens stråler rammer jorden mere direkte','Månen lyser kraftigere om dagen end om natten','Månen varmer','Skyerne er varme']]),
  emo:[['🌞','sol'],['🌙','måne'],['⭐','stjerne'],['☁️','sky'],['🌍','jorden'],['🌈','regnbue'],['🚀','raket'],['🔭','stjernekikkert']],
  def:H('Tænk på himlen. Hvad sker der der?',[
   [2,'Hvad betyder <b>solopgang</b>?','Når solen kommer op over horisonten','Når solen er helt væk','Når solen står højest midt på dagen','Når solen er kold'],
   [2,'Hvad er en <b>skygge</b>?','Et mørkt sted, hvor lyset ikke kommer til','Et lyst sted','En lampe','Et varmt sted, hvor solen skinner hele dagen'],
   [2,'Hvad er et <b>døgn</b>?','24 timer','12 timer','7 dage','30 dage'],
   [3,'Hvad betyder <b>horisonten</b>?','Linjen, hvor himlen møder jorden','En høj bjergtop','En stjerne','Vejen, som solen følger over himlen'],
   [3,'Hvad er et <b>år</b> for Jorden?','Tiden, den bruger på at gå rundt om solen','Tiden, den bruger på at dreje rundt','Tiden fra morgen til aften','Tiden, månen bruger på at gå rundt om jorden'],
   [3,'Hvad er et <b>kompas</b>?','Et redskab, der viser nord','Et redskab, der måler vind','Et termometer','En lup','Tænk på, hvad man bruger, når man skal finde vej.'],
   [3,'Hvad betyder <b>dagslængde</b>?','Hvor længe det er lyst om dagen','Hvor længe man sover','Hvor varmt det bliver midt på dagen','Hvor langt solen er væk'],
   [3,'Hvad er en <b>stjerne</b>?','En stor, lysende sol langt væk','En lille lampe','En lille klode af is og sten tæt på os','En sneflage']]),
  oev:[[
   [2,'Hvornår er din skygge længst?','Tidligt om morgenen eller sent om aftenen','Når du står midt under en lampe klokken tolv','Midt om natten','Når solen står højest'],
   [2,'Hvor står solen midt på dagen i Danmark?','Mod syd','Mod nord','Under jorden','Rundt om os'],
   [3,'Hvornår er din skygge kortest?','Midt på dagen','Om aftenen','Om morgenen','Når du lige er stået op'],
   [3,'Hvad sker der med din skygge, når solen står lavt?','Den bliver lang','Den bliver kort','Den forsvinder','Den bliver rød'],
   [3,'Hvor står solen om aftenen?','Lavt i vest','Højt i øst','Under jorden','Lige over dig'],
   [3,'Hvilken vej går skyggen, når solen står i øst?','Mod vest','Mod øst','Op i luften','Ned i jorden'],
   [3,'Hvad bruger man til at måle skyggens længde?','En lineal eller et målebånd','Et termometer','Et forstørrelsesglas','Et stopur']],[
   [2,'Hvad sker der med dagene fra december til juni?','De bliver længere','De bliver kortere','De bliver helt ens','De forsvinder'],
   [2,'Hvad sker der med dagene fra juni til december?','De bliver kortere','De bliver længere','De bliver helt ens','De forsvinder'],
   [3,'Hvornår er der flest timer med lys?','Om sommeren','Om vinteren','Om natten','Om efteråret'],
   [3,'Hvorfor tager vi mere tøj på om vinteren?','Det er koldere, fordi solen står lavt','Fordi månen skygger for solen hele vinteren','Fordi solen er blå','Fordi der er sne hele året'],
   [3,'Hvad kan man se i skoven om foråret?','Nye blade og blomster','Kun nøgne grene med sne','Kun gule blade','Kun mørke nætter'],
   [3,'Hvad sker der med træerne om efteråret?','Bladene skifter farve og falder af','Der kommer sne på alle blade','De bliver til sten','De får nye knopper og grønne blade'],
   [3,'Hvorfor sover nogle dyr om vinteren?','Der er lidt mad, og det er koldt','De er trætte af sommeren','De skal gemme sig for den varme sol','De er bange for blomster']]],
  cats:Q3([['om morgenen',['🌅|solopgang','🥣|morgenmad','🐓|hanegal','⏰|vækkeur'],'Hvad passer bedst til <b>morgenen</b>?'],['om natten',['🌙|månelys','⭐|stjerner','😴|søvn','🦉|en vågen ugle'],'Hvad passer bedst til <b>natten</b>?'],['på varme dage',['🏖️|en strandtur','🍦|isvaffel','🩳|shorts','🏊|badning'],'Hvad passer til <b>varme dage</b>?'],['på kolde dage',['⛄|snemand','🧤|vanter','🧣|halstørklæde','🛷|kælk'],'Hvad passer til <b>kolde dage</b>?']],'Hvornår passer <b>{}</b> bedst?'),
  exps:[
   ['📏','Du sætter en pind i jorden og måler skyggen om morgenen, ved frokost og om eftermiddagen. Hvornår er skyggen kortest?','Ved frokost','Om morgenen','Om eftermiddagen','Den er altid lige lang','Skyggen er kortest, når solen står højt. Hvorfor ændrer skyggen sig?','Solen flytter sig på himlen','Skyggen bliver slidt af lyset','Jorden bliver tykkere','Vinden skubber skyggen'],
   ['🔦','Du lyser på en klods med en lommelygte. Først fra oven og så fra siden. Hvornår er skyggen længst?','Når lyset kommer fra siden','Når lampen er slukket','Når lyset kommer oppe fra loftet','Der kommer ingen skygge','Når lyset kommer lavt fra siden, bliver skyggen lang. Hvad ligner det?','Solen tidligt om morgenen','Solen midt på dagen','Midt om natten','Lampen i loftet lige over dig'],
   ['🌍','Du drejer en globus og lyser på den med en lampe. Hvad ser du?','Den ene side er lys, den anden er mørk','Hele globussen er lys','Hele globussen er mørk','Den ene side er rød, og den anden er blå','Lyset rammer kun den ene halvdel. Hvad ligner det?','Dag og nat','Sommer og vinter','Regn og sne','Is og damp'],
   ['🌡️','Du ser på et termometer kl. 8, 12 og 16 en solskinsdag. Hvornår tror du, det viser flest grader?','Midt på dagen eller tidligt på eftermiddagen','Lige når solen er ved at gå ned bag horisonten','Midt om natten','Det viser altid det samme','Solen har varmet i flere timer. Du skrev tallene i en tabel. Hvad viser den?','Hvordan temperaturen ændrer sig','Hvor mange mennesker der bor i en by','Hvilket dyr der er størst','Hvor mange kroner man har']],
  af:{t:'timer med dagslys på en dag i Danmark',tab:true,sum:false,q:{a:'Hvor mange timer er det lyst en dag i {}?',m:'Hvilken af månederne i tabellen har den længste dag?',l:'Hvilken af månederne i tabellen har den korteste dag?',d:'Hvor mange timer længere er dagen i {} end i {2}?'},rows:[['❄️','december',7],['🌱','marts',12],['☀️','juni',17],['🍂','september',13],['🌨️','november',8]]},
  gaade:H('Tænk på himlen og tiden.',[
   [2,'Jeg er tæt på jorden og lyser om natten. Jeg skifter form. Hvem er jeg?','Månen','Solen','Skyen','Stjernen'],
   [2,'Jeg står op i øst, går ned i vest og giver dagslys. Hvem er jeg?','Solen','Månen','Skyen','Regnbuen'],
   [3,'Jeg varer 24 timer. Hvad er jeg?','Et døgn','En uge','En måned','Et år'],
   [3,'Jeg er lang om morgenen og kort ved middag. Hvem er jeg?','Skyggen','Solen','Månen','Stjernen'],
   [3,'Jeg er en stor sol langt væk, men ser lille ud om natten. Hvem er jeg?','En stjerne','En satellit','En flyver','En lampe'],
   [3,'Jeg er en årstid med korte dage og kulde. Hvem er jeg?','Vinter','Sommer','Forår','Efterår'],
   [3,'Jeg viser, hvor nord er. Hvem er jeg?','Kompas','Ur','Termometer','Lup','Tænk på, hvad man bruger, når man skal finde vej.']]),
  jn:[[2,'Solen står op i øst.',true],[2,'Månen laver sit eget lys.',false,'Tænk på, hvad der lyser på månen.'],[2,'Skyggen er længst midt på dagen.',false],[2,'Vi har dag, når vi vender mod solen.',true],
   [3,'Der er flere timer med lys om sommeren end om vinteren.',true],[3,'Jorden drejer rundt om sig selv på et døgn.',true],[3,'Solen går rundt om Jorden hver dag.',false],[3,'Stjernerne er væk om dagen.',false,'Tænk på, om vi kan se dem, når solen skinner.'],[3,'Månen skifter udseende i løbet af en måned.',true],[3,'Skyggen bliver kortere, når solen står højt.',true]],
  sk:['Skriv eller tegn, hvad der sker på himlen fra morgen til aften og om natten.','Jeg har skrevet eller tegnet solen.','Jeg har skrevet eller tegnet månen eller stjernerne.','Jeg har vist, at dagen bliver til nat.']}});

/* ===== Del 6: Vejret og vand (Basis) · Vejret i hverdagen og vand, der skifter form (Avanceret) ===== */
part({p:6,e:'🌧️',skill:'njord',
 idB:['n1_ve',null,'n1_vt',null,null,null,null,null],
 tB:['Opdag: vejret','Lær ordene: vejrord','Øv: vand, is og damp','Sortér: tøj til vejret','Undersøg som en forsker: is og sol','Billeddiagram: regn og sol','Hav det sjovt: gæt vejret','Skriv selv: vejret i dag'],
 tA:['Opdag: vejret i hverdagen','Lær ordene: fagord om vejr og vand','Øv: hvad sker der med vandet?','Sortér og sammenlign: fast, flydende eller luft','Undersøg som en forsker: varme og kulde','Aflæs tabellen: temperatur og regn','Hav det sjovt: påstande om vejret','Skriv selv: en forsøgsdagbog'],
 B:{
  opd:H('Kig ud ad vinduet i tankerne. Hvordan er vejret?',[
   [1,'🌧️|Hvad falder fra himlen, når det regner?','Vand','Sand','Sne','Sten'],
   [1,'☀️|Hvad lyser på himlen om dagen?','Solen','Lynet','Sneen','Tågen'],
   [1,'❄️|Hvad falder, når det er rigtig koldt?','Sne','Regn','Sand','Blade'],
   [1,'🌈|Hvornår kan man se en regnbue?','Når solen skinner, og det regner','Når det er nat','Når det tordner, og himlen er sort','Når det er tåge'],
   [1,'⛈️|Hvad kommer efter lynet?','Torden','Sne','Regnbue','Sol'],
   [1,'💨|Hvad bevæger træernes grene i storm?','Vinden','Månen','Sneen','Skyggen'],
   [1,'☁️|Hvad er skyer lavet af?','Små vanddråber','Bomuld','Røg fra skorstene','Sand'],
   [1,'🌫️|Hvad er tåge?','En sky tæt ved jorden','Røg fra en skorsten i byen','En stor regnbue','En vind'],
   [2,'🌡️|Hvad måler et termometer?','Hvor varmt eller koldt det er','Hvor hurtigt vinden blæser','Hvor meget det regner','Hvor mange dage der er til weekend'],
   [2,'☔|Hvad skal du have med, når der er regn?','Paraply eller regntøj','Solbriller alene','Solcreme og en badebold','Skøjter'],
   [2,'⛄|Hvad sker der, når sneen kommer ind i en varm stue?','Den smelter til vand','Den bliver til sten','Den bliver til sand','Den bliver varm og hård'],
   [2,'🌊|Hvad hedder det, når vand bliver til damp og stiger op?','Fordampning','Frysning','Smeltning','Forbrænding']]),
  emo:[['☀️','sol'],['🌧️','regn'],['❄️','sne'],['🌩️','lyn'],['🌫️','tåge'],['💨','blæst'],['☁️','sky'],['🌈','regnbue'],['☂️','paraply'],['🌡️','termometer'],['🧊','is'],['💧','vanddråbe']],
  def:H('Tænk på, hvordan vejret føles eller ser ud.',[
   [1,'Hvad betyder <b>regn</b>?','Vand, der falder fra skyerne','Sne, der smelter','Vind, der blæser','Vand, der løber ned ad en bakke'],
   [1,'Hvad er <b>is</b>?','Vand, der er frosset','Vand, der er varmt','Luft, der blæser hen over vandet','Luft, der er kold'],
   [1,'Hvad er <b>damp</b>?','Vand, der er blevet til en luftart','Vand, der er frosset','Sne på en mark','Røg, der kommer fra et bål'],
   [1,'Hvad er <b>sne</b>?','Små iskrystaller, der falder fra skyerne','Små stykker papir, der blæser i vinden','Hvidt sand','Kold vind'],
   [2,'Hvad betyder <b>smelte</b>?','At is bliver til vand','At vand bliver til is','At damp bliver til sne','At vand bliver til sand'],
   [2,'Hvad betyder <b>fryse</b>?','At vand bliver til is','At is bliver til vand','At damp bliver varmt','At sne bliver til regn'],
   [2,'Hvad er en <b>storm</b>?','Meget kraftig vind','Svag vind','Lidt regn','Mange små snefnug'],
   [2,'Hvad betyder <b>skyet</b>?','Der er mange skyer på himlen','Der er ingen skyer','Det regner altid','Himlen er blå fra morgen til aften']]),
  oev:[W('n1_6B_o0',N.vandTilstand,'Tænk på, om det er varmt eller koldt, og hvad vand gør i varme og kulde.'),W('n1_6B_o1',N.vejrEmoji,'Se på billedet. Hvordan er vejret?'),W('n1_6B_o2',N.toej,'Tænk på, hvad du ville have på uden for, og hvad der holder dig tør eller varm.')],
  cats:Q3([['ting til sommer',['👙|badetøj','🩳|shorts','🧢|kasket','😎|solbriller'],'Hvad er godt at have på <b>om sommeren</b>?'],['ting til regnvejr',['☂️|paraply','gummistøvler','regnjakke','regnbukser'],'Hvad er godt at have <b>i regnvejr</b>?'],['vintertøj',['🧤|vanter','🧣|halstørklæde','flyverdragt','🧦|uldsokker'],'Hvad er godt at have på <b>i frostvejr</b>?'],['ting, der viser vejret',['🌡️|termometer','regnmåler','vindpose','vejrhane'],'Hvad kan <b>vise os vejret</b>?']]),
  exps:[
   ['🧊','Du sætter en isterning i en skål i solen og en i skygge. Hvilken tror du smelter først?','Den i solen','Den i skyggen','De smelter lige hurtigt','Ingen af dem smelter','Isen i solen smeltede hurtigst. Hvorfor?','Solen gør den varm','Solen gør den kold','Solen gør den hård','Solen blæser på den'],
   ['💧','Du sætter en skål med vand i fryseren natten over (med en voksen). Hvad tror du, du ser om morgenen?','Vandet er blevet til is','Vandet er varmt','Skålen er tom','Vandet er blevet til sand','Vandet frøs. Hvorfor?','Det er koldt nok i fryseren','Det er varmt i fryseren','Der er for lidt lys i fryseren','Der er sne i fryseren'],
   ['☔','Du holder en tallerken over en gryde med varmt vand med en voksen. Hvad tror du, der kommer på tallerkenen?','Små vanddråber','Sne','Sand','En tyk skorpe af salt','Dampen blev til dråber på den kolde tallerken. Hvad ligner det?','Skyer, der bliver til regn','Sne i en ørken','Sand, der blæser hen over stranden','Vind i et træ'],
   ['🌂','Du holder en paraply og en bog i regnen i et minut (med en voksen). Hvad sker der med bogen?','Den bliver våd, hvis den ikke er under paraplyen','Den bliver til sne','Den bliver tør, fordi vandet preller af papiret','Den bliver tørret af regnen','Paraplyen holder regnen væk. Hvorfor er det?','Den er tæt, så vandet løber af','Den er tung','Den er varm','Den suger alt vandet ind i stoffet']],
  af:{t:'vejret i en måned',sum:false,rows:[['☀️','solskinsdage'],['🌧️','regndage'],['☁️','overskyede dage'],['💨','blæsende dage'],['❄️','snedage']]},
  gaade:H('Tænk på vejret og vand.',[
   [1,'Jeg er kold og hvid og falder fra himlen. Jeg kan blive til snemænd. Hvad er jeg?','Sne','Regn','Sand','Tåge'],
   [1,'Jeg er en bue i mange farver, når solen skinner efter regn. Hvad er jeg?','Regnbue','Månelys','Tåge','Storm'],
   [1,'Jeg kommer, når der er lyn. Jeg siger bum. Hvad er jeg?','Torden','Sne','Tåge','Solskin'],
   [1,'Jeg er vand, der er frosset. Hvad er jeg?','Is','Damp','Regn','Tåge'],
   [2,'Jeg stiger op fra en gryde med kogende vand. Hvad er jeg?','Damp','Is','Sne','Sand'],
   [2,'Jeg er skyer lige ved jorden. Hvad er jeg?','Tåge','Sne','Regn','Vind'],
   [2,'Jeg blæser og kan flytte skyer og blade. Hvem er jeg?','Vinden','Regnen','Sneen','Solen']]),
  jn:[[1,'Når det regner, falder der vand.',true],[1,'Sneen er varm.',false],[1,'Is er vand, der er frosset.',true],[1,'Solen er koldere end sne.',false],[1,'Man kan se en regnbue uden sol.',false],
   [2,'Is smelter, når det bliver varmt.',true],[2,'Damp er vand, der er blevet til en luftart.',true],[2,'Skyer er lavet af sten.',false],[2,'Vand fryser ved nul grader.',true],[2,'Tåge er en sky tæt ved jorden.',true],[2,'Vinden kan man altid se.',false]],
  sk:['Tegn vejret i dag. Skriv, hvordan det er.','Jeg har tegnet vejret.','Jeg har skrevet et ord om vejret, fx sol, regn eller sne.']},
 A:{
  opd:H('Tænk på, hvordan vejret ændrer, hvad vi gør.',[
   [2,'🌧️|Hvorfor tager vi regntøj på, når det regner?','Så vi ikke bliver våde og kolde','Så vi kan høre regnen meget bedre','Så regnen holder op','Fordi det er pænt'],
   [2,'☀️|Hvorfor bruger vi solcreme om sommeren?','Den beskytter huden mod solens stråler','Den køler os ned, så vi ikke sveder i varmen','Den gør os usynlige','Den gør os hurtigere'],
   [2,'🧤|Hvorfor tager vi vanter på, når det er koldt?','Så hænderne holder varmen','Så vi kan svømme','Så vi kan kaste snebolde meget længere','Så vi kan høre bedre'],
   [2,'💨|Hvad er det, når luften bevæger sig?','Vind','Regn','Sne','Tåge'],
   [3,'🌡️|Hvad betyder det, at termometeret viser flere grader?','Det er blevet varmere','Det er blevet koldere','Det regner mere','Det blæser mere'],
   [3,'☁️|Hvordan bliver en sky til regn?','Dråberne bliver tunge og falder ned','Skyen bliver varm','Vinden river skyen i små stykker','Skyen bliver til sne i en ørken'],
   [3,'🌊|Hvor kommer en stor del af regnen fra?','Havet og søerne, der fordamper','Fra vandhanerne i vores huse','Fra sneen i ørkenen','Fra rummet'],
   [3,'⛈️|Hvorfor ser vi lynet før, vi hører tordenen?','Lyset er hurtigere end lyden','Lyden er hurtigere end lyset','Lynet er større','Tordenen er blød'],
   [3,'🏖️|Hvorfor bliver sandet varmt i solen?','Solen sender varme til det','Sandet er lavet af ild','Sandet får varme fra bølgerne','Vinden laver varme'],
   [3,'❄️|Hvorfor bliver vand til is i frostvejr?','Det bliver koldere end nul grader','Det bliver rørt rundt af den kolde vind','Det bliver tungt','Det bliver til sand'],
   [3,'🌫️|Hvorfor kan det være svært at køre bil i tåge?','Man kan ikke se langt','Der er for meget lys','Bilen kan ikke køre i fugtig luft','Bilen bliver tung']]),
  emo:[['🌡️','termometer'],['☂️','paraply'],['🌩️','lyn'],['🧊','isterning'],['♨️','varm damp'],['🌬️','vind'],['🌈','regnbue'],['⛅','sol og skyer']],
  def:H('Tænk på, hvad ordet betyder for vejret.',[
   [2,'Hvad betyder <b>smelte</b>?','At noget fast bliver flydende, fordi det bliver varmt','At noget flydende bliver fast, fordi det bliver koldt','At noget bliver tungt','At noget bliver mørkt'],
   [2,'Hvad betyder <b>fryse</b> om vand?','At vand bliver til is','At is bliver til damp','At sne bliver til regn','At vand bliver varmt'],
   [2,'Hvad betyder <b>fordampe</b>?','At vand bliver til damp og stiger op i luften','At vand bliver til is','At vand bliver til sand','At damp bliver til små dråber på et koldt vindue'],
   [2,'Hvad er <b>temperatur</b>?','Hvor varmt eller koldt noget er','Hvor meget plads noget fylder i luften','Hvor langt noget er','Hvor hurtigt noget er'],
   [3,'Hvad er <b>frostvejr</b>?','Vejr, hvor temperaturen er under nul','Vejr med meget regn','Vejr, hvor solen skinner hele dagen','Vejr med mange skyer'],
   [3,'Hvad er <b>nedbør</b>?','Regn, sne eller hagl, der falder fra skyerne','Skyer, tåge eller røg, der driver over himlen','Varme fra jorden','Tåge i en dal'],
   [3,'Hvad er en <b>vejrudsigt</b>?','En melding om, hvordan vejret bliver','En gammel sang','Et billede af en sky','En kalender med billeder af alle årstider'],
   [3,'Hvad betyder <b>kondensere</b>?','At damp bliver til små vanddråber','At vand bliver til usynlig damp','At vand bliver til is','At sne bliver til damp']]),
  oev:[[
   [2,'Hvad sker der med vand, når det bliver meget koldt?','Det bliver til is','Det bliver til damp','Det bliver til sand','Det bliver varmt'],
   [2,'Hvad sker der med vand, når det bliver meget varmt?','Det bliver til damp','Det bliver til is','Det bliver til sne','Det bliver til sand'],
   [2,'Hvad sker der med is, når det bliver varmt?','Den smelter til vand','Den bliver til sand','Den bliver til støv','Den bliver hårdere'],
   [3,'Hvilken form har is?','Fast','Flydende','En luftart','Tåge'],
   [3,'Hvilken form har vand i en kop?','Flydende','Fast','En luftart','Sne'],
   [3,'Hvilken form har damp?','En luftart','Fast','Flydende','Is'],
   [3,'Hvad sker der med en vandpyt, når solen skinner?','Vandet fordamper og bliver til damp','Vandet synker ned og bliver til sten','Vandet bliver til is','Vandet bliver koldere'],
   [3,'Hvorfor dugger et koldt glas udenpå?','Dampen i luften bliver til dråber','Glasset er revnet, så vandet løber ud','Vandet bliver til sand','Glasset sveder fra indersiden']],[
   [2,'Hvad måler et termometer?','Temperatur','Vægt','Længde','Tidspunkt'],
   [2,'Hvad måler en regnmåler?','Hvor meget det har regnet','Hvor hurtigt det har blæst','Hvor tungt noget er','Hvor langt vinden blæser'],
   [3,'Hvad måler en vindpose?','Hvilken vej vinden blæser','Hvor mange fugle der flyver','Hvor meget det regner','Hvor høj en sky er'],
   [3,'Hvad bruger man i en vejrudsigt til at vise vejret?','Tegn og tal','Kun sange','Kun lugte','Lange eventyr'],
   [3,'Hvad hjælper en vejrudsigt os med?','At vælge tøj og planlægge dagen','At lave regn','At stoppe vinden','At bestemme, om det skal være sol'],
   [3,'Hvad gør bønder, når der er tørke?','Vander markerne','Slukker for solen','Bygger snemænd','Samler is'],
   [3,'Hvad gør vi, når vejret er stormfuldt?','Bliver indendørs og er forsigtige','Går en lang tur nede ved havet','Cykler hurtigt','Går ud på en bro'],
   [3,'Hvorfor skal man bruge hjelm og lys på cyklen, når det er mørkt og regner?','Så man kan ses og er sikker','Så cyklen ikke bliver våd af regnen','Så regnen forsvinder','Så man er hurtigere']]],
  cats:Q3([['fast form',['🧊|is','🪨|sten','🪵|brændeknude','🧱|mursten'],'Hvad er i <b>fast form</b>?'],['flydende form',['💧|vand','🥛|mælk','🧃|saft','🍯|honning'],'Hvad er i <b>flydende form</b>?'],['luftart',['♨️|vanddamp','💨|luft','🎈|luften i en ballon','🌬️|vind'],'Hvad er en <b>luftart</b>?']],'Hvilken form har <b>{}</b>?'),
  exps:[
   ['🧊','Du lægger en isterning i en varm og en kold skål med vand. Hvilken smelter hurtigst?','Den i det varme vand','Den i det kolde vand','De smelter lige hurtigt','Ingen smelter','Isen i det varme vand smeltede først. Hvorfor?','Varme får is til at smelte hurtigere','Kulde får is til at smelte hurtigere','Kulde gør is varm','Vand gør is til sand'],
   ['🥛','Du fylder to bægre med vand. Det ene sætter du i fryseren, og det andet står på bordet. Hvad tror du, der sker?','Vandet i fryseren bliver til is','Vandet på bordet begynder at koge','Ingen af dem bliver til is','Vandet på bordet bliver til is','Vand fryser, når det er koldt nok. Hvad sker der med isen, når den kommer ud i stuen?','Den smelter','Den bliver koldere','Den bliver til sand','Den bliver til sne'],
   ['♨️','Du ser på en gryde med kogende vand sammen med en voksen. Hvad tror du, der stiger op?','Damp','Sne','Sand','Is','Vandet er blevet så varmt, at det bliver til damp. Hvad er damp?','Vand som luftart','Vand som grus','Vand som sand','Vand som sne'],
   ['🌧️','Du sætter en bøtte ud i regnvejr og måler vandet med en lineal efter en dag. Hvad tror du, du kan se?','Der er regnvand i bøtten','Der er sne i bøtten','Der er sand i bøtten','Bøtten er tom, selv i regn','Du kan se, hvor meget det har regnet. Hvad kalder man det, du har lavet?','En måling','Et gæt','En gåde','En historie']],
  af:{t:'vejret i en måned',tab:true,mx:8,sum:false,rows:[['☀️','solskinsdage'],['🌧️','regndage'],['❄️','frostdage'],['💨','blæsende dage'],['☁️','overskyede dage']]},
  gaade:H('Tænk på vandets former og på vejret.',[
   [2,'Jeg er vand, der er blevet fast, fordi det er koldt. Hvad er jeg?','Is','Damp','Regn','Tåge'],
   [2,'Jeg er vand, der er blevet til en luftart, fordi det er varmt. Hvad er jeg?','Damp','Is','Sne','Vandpyt'],
   [3,'Jeg viser, hvor varmt det er. Hvem er jeg?','Termometer','Regnmåler','Lineal','Vægt'],
   [3,'Jeg er skyer lige over jorden. Jeg gør det svært at se langt. Hvad er jeg?','Tåge','Sne','Storm','Regnbue'],
   [3,'Jeg er luft, der bevæger sig. Hvad er jeg?','Vind','Regn','Sne','Damp'],
   [3,'Jeg falder fra skyerne, når dråberne er blevet tunge. Hvad er jeg?','Regn','Sne alene','Damp','Tåge'],
   [3,'Jeg fortæller, hvordan vejret bliver i morgen. Hvad er jeg?','Vejrudsigt','Gåde','Sang','Vejrhane']]),
  jn:[[2,'Is er vand i fast form.',true],[2,'Damp er vand i fast form.',false],[2,'Når is smelter, bliver det til vand.',true],[2,'Vand fryser ved ti grader over nul.',false],
   [3,'Når vand fordamper, bliver det til en luftart.',true],[3,'Regnen kommer fra skyer med vanddråber.',true],[3,'Termometeret måler, hvor meget det regner.',false],[3,'Vind er luft, der bevæger sig.',true],[3,'Tåge er vanddråber i luften tæt ved jorden.',true],[3,'Sne er frosne regndråber, der aldrig smelter.',false]],
  sk:['Lav en forsøgsdagbog om is. Skriv, hvad du gættede, hvad du så, og hvorfor det skete.','Jeg har skrevet mit gæt.','Jeg har skrevet, hvad jeg så.','Jeg har skrevet, hvorfor det skete.']}});

/* ===== Del 7: Kroppen og sanserne (Basis) · Kroppens dele, sanser og hvad de bruges til (Avanceret) ===== */
part({p:7,e:'🧍',skill:'nkrop',
 idB:[null,'n1_sa','n1_kr',null,null,null,null,null],
 tB:['Opdag: min krop','Lær ordene: sanserne','Øv: inde i kroppen','Sortér: sanser og kropsdele','Undersøg som en forsker: sanserne','Billeddiagram: klistermærker','Hav det sjovt: gæt kropsdelen','Skriv selv: min krop'],
 tA:['Opdag: kroppens dele og opgaver','Lær ordene: organer og sanser','Øv: hvad gør kroppens dele?','Sortér og sammenlign sanser','Undersøg som en forsker: puls og vejrtrækning','Aflæs tabellen: kroppens tal','Hav det sjovt: påstande om kroppen','Skriv selv: en sans'],
 B:{
  opd:H('Tænk på din egen krop. Hvad bruger du?',[
   [1,'👁️|Hvad bruger du til at se?','Øjnene','Ørerne','Næsen','Hænderne'],
   [1,'👂|Hvad bruger du til at høre?','Ørerne','Øjnene','Næsen','Munden'],
   [1,'👃|Hvad bruger du til at lugte?','Næsen','Øjnene','Ørerne','Knæene'],
   [1,'👅|Hvad bruger du til at smage?','Tungen','Næsen','Ørerne','Albuen'],
   [1,'✋|Hvad bruger du til at mærke, om noget er blødt?','Hænderne og huden','Næsen og tungen','Øjnene','Tungen'],
   [1,'🦵|Hvor mange ben har et menneske?','2','1','3','4'],
   [1,'🖐️|Hvor mange fingre er der på en hånd?','5','4','6','10'],
   [1,'🦷|Hvad bruger du til at tygge?','Tænderne','Ørerne','Fødderne','Øjnene'],
   [2,'❤️|Hvad pumper blodet rundt i kroppen?','Hjertet','Maven','Hjernen','Lungerne'],
   [2,'🫁|Hvad bruger du til at trække vejret?','Lungerne','Skelettet','Hjertet','Knæene'],
   [2,'🧠|Hvad tænker du med?','Hjernen','Hjertet','Maven','Hånden'],
   [2,'🦴|Hvad holder kroppen oppe indeni?','Skelettet','Blodet','Neglene','Tungen']]),
  emo:[['👁️','øje'],['👂','øre'],['👃','næse'],['👄','mund'],['✋','hånd'],['🦶','fod'],['🦷','tand'],['👅','tunge'],['💪','arm'],['🦵','ben'],['🙂','ansigt'],['🧠','hjerne']],
  def:H('Tænk på din krop. Hvad bruger du den del til?',[
   [1,'Hvad kalder man dine fem sanser: syn, hørelse, lugt, smag og …?','Føle','Tale','Gå','Sove'],
   [1,'Hvad er <b>huden</b>?','Kroppens yderside','Kroppens indre','Kroppens knogler','En sans'],
   [1,'Hvad er <b>skelettet</b>?','Alle knoglerne i kroppen','Alle musklerne','De bløde dele inde i maven','Alle tænderne'],
   [1,'Hvad er et <b>øre</b>?','Det, vi hører med','Det, vi ser med','Det, vi lugter med','Det, vi smager med'],
   [2,'Hvad er <b>musklerne</b> godt til?','At få kroppen til at bevæge sig','At sende tanker rundt i kroppen','At høre lyde','At smage'],
   [2,'Hvad er <b>blod</b>?','Det røde i kroppen, som hjertet pumper rundt','Det hvide i øjnene','Det klare vand i øjnene, når vi er kede af det','Det grå i hjernen'],
   [2,'Hvad betyder <b>sans</b>?','Noget, vi bruger til at opdage verden','Noget, vi spiser','Noget, vi har på, når vi skal ud','Noget, vi bygger'],
   [2,'Hvad er <b>lunger</b>?','De dele, vi trækker vejret med','De dele, vi hører lyde med','De dele, vi tygger med','De dele, vi hopper med']]),
  oev:[W('n1_7B_o0',N.kropsdel,'Se godt på billedet. Hvad hedder den del på din egen krop?'),W('n1_7B_o1',N.sans,'Tænk på, hvilken del af kroppen du bruger til det.'),W('n1_7B_o2',N.organ,'Tænk på, hvad delen gør for kroppen hver dag.')],
  cats:Q3([['at se',['👁️|øje','🕶️|solbriller','👓|briller','🔭|kikkert'],'Hvad hører bedst sammen med <b>at se</b>?'],['at høre',['👂|øre','🎧|høretelefoner','🔔|klokke','🎵|musik'],'Hvad hører bedst sammen med <b>at høre</b>?'],['at smage og lugte',['👅|tunge','👃|næse','🧄|hvidløg','🍋|citron'],'Hvad hører bedst sammen med <b>at smage og lugte</b>?'],['at føle',['✋|hånd','☝️|fingerspids','🪶|blød fjer','🌵|kaktus'],'Hvad hører bedst sammen med <b>at føle</b> på noget?']],'Hvad hører bedst sammen med <b>{}</b>?'),
  exps:[
   ['👂','Du lukker øjnene, og din ven banker på bordet bag dig. Hvad kan du gøre?','Høre lyden','Se lyden','Lugte lyden','Smage lyden','Du hørte lyden med ørerne. Hvordan kunne du vide, hvor lyden kom fra?','Ørerne sidder på hver side af hovedet','Ørerne sender selv lyde ud i rummet','Ørerne kan lugte','Ørerne smager'],
   ['👃','Du lukker øjnene, og en voksen holder en appelsin og et løg frem. Hvad tror du, du kan gøre?','Kende dem på lugten','Smage dem uden at åbne munden','Se dem uden øjne','Høre dem tale','Du kendte dem på lugten. Hvilken sans brugte du?','Lugtesansen','Synssansen','Høresansen','Smagssansen'],
   ['✋','Du stikker hånden i en pose og mærker på tre ting uden at se. Hvad tror du, du kan finde ud af?','Om de er bløde eller hårde','Hvilken farve de har','Hvad de smager af','Hvem der har lagt dem i posen','Du mærkede med hænderne. Hvilken sans er det?','Følesansen','Synssansen','Smagssansen','Høresansen'],
   ['❤️','Du løber på stedet i ét minut og lægger så hånden på brystet. Hvad tror du, du mærker?','Hjertet slår hurtigere','Hjertet står stille','Hjertet er helt væk','Hjertet slår langsommere end før','Hjertet slår hurtigere, når du bevæger dig. Hvorfor?','Kroppen skal bruge mere energi','Hjertet vil gerne sove','Hjertet vil flytte','Kroppen har brug for mere tøj på']],
  af:{t:'klistermærker på tavlen',rows:[['👁️','øjne'],['👂','ører'],['👃','næser'],['✋','hænder'],['🦶','fødder']]},
  gaade:H('Hvilken del af kroppen er det?',[
   [1,'Jeg sidder midt i dit ansigt. Du lugter med mig. Hvad er jeg?','Næsen','Øjet','Øret','Munden'],
   [1,'Jeg sidder på siden af dit hoved. Du hører med mig. Hvad er jeg?','Øret','Øjet','Næsen','Hånden'],
   [1,'Du ser med mig. Jeg kan blinke. Hvad er jeg?','Øjet','Øret','Næsen','Munden'],
   [1,'Jeg er inde i din mund og kan smage. Hvad er jeg?','Tungen','Næsen','Tanden','Øret'],
   [2,'Jeg slår hele dit liv og pumper blod. Hvad er jeg?','Hjertet','Maven','Lungerne','Hjernen'],
   [2,'Jeg sidder i dit hoved og styrer din krop. Hvad er jeg?','Hjernen','Hjertet','Maven','Hånden'],
   [2,'Jeg er alle dine knogler tilsammen. Hvad er jeg?','Skelettet','Musklerne','Blodet','Huden']]),
  jn:[[1,'Man ser med ørerne.',false],[1,'Man lugter med næsen.',true],[1,'Man har ti fingre på to hænder.',true],[1,'Man har to ører.',true],[1,'Tungen kan smage.',true],
   [2,'Hjertet sidder i hovedet.',false],[2,'Skelettet holder kroppen oppe.',true],[2,'Hjernen styrer kroppen.',true],[2,'Man trækker vejret med maven.',false,'Tænk på, hvad der fyldes med luft.'],[2,'Huden dækker kroppen udenpå.',true],[2,'Blodet er helt hvidt.',false]],
  sk:['Tegn dig selv og skriv navnene på tre kropsdele.','Jeg har tegnet mig selv.','Jeg har skrevet tre kropsdele.']},
 A:{
  opd:H('Tænk på, hvad kroppen gør, og hvilken del der gør det.',[
   [2,'👃|Hvad sker der, når du lugter til en blomst?','Næsen sender besked til hjernen','Næsen spiser duften','Hjertet lugter','Næsen sender luft op til øjnene'],
   [2,'👅|Hvad kan tungen smage?','Sødt, surt, salt og bittert','Varmt, koldt, blødt og hårdt','Kun salt','Kun varme'],
   [2,'👂|Hvad rammer ørerne, når der er lyd?','Svingninger i luften','Små stykker af støv','Smag','Varme'],
   [2,'👁️|Hvad hjælper øjnene med at se?','Lys','Lyd','Smag','Duft'],
   [3,'🧠|Hvad gør hjernen med det, du ser og hører?','Den fortolker det og beslutter, hvad du gør','Den gemmer det som mad','Den sender det til hjertet som mad','Den glemmer det med det samme og venter på noget nyt'],
   [3,'🫁|Hvad tager kroppen op fra luften, når du trækker vejret?','Ilt','Sne','Vand','Sand'],
   [3,'❤️|Hvorfor har kroppen brug for blod?','Det fører ilt og næring rundt','Det gør huden rød','Det gør hår længere','Det holder kroppen lige og stiv'],
   [3,'🦴|Hvorfor har kroppen et skelet?','Det holder os oppe og beskytter organerne','Det laver vores hud','Det gør os varme og hjælper os med at sove','Det laver lyde'],
   [3,'🍽️|Hvad gør maven med maden?','Nedbryder den, så kroppen kan bruge den','Gemmer den for altid','Sender den videre op til lungerne','Sender den til hjernen som den er'],
   [3,'🖐️|Hvilken sans bruger man til at mærke varme og kulde?','Følesansen','Lugtesansen','Synssansen','Høresansen'],
   [3,'💪|Hvad sker der med musklerne, når du bruger dem meget?','De bliver stærkere','De forsvinder','De bliver til knogler','De bliver små']]),
  emo:[['🧠','hjerne'],['❤️','hjerte'],['🫁','lunger'],['🦴','knogle'],['💪','muskel'],['👂','øre'],['🦷','tand'],['👀','øjne']],
  def:H('Tænk på, hvad ordet har med din krop at gøre.',[
   [2,'Hvad er et <b>organ</b>?','En del af kroppen med en bestemt opgave','Et instrument','En dag, hvor kroppen skal hvile sig','Et tøjstykke'],
   [2,'Hvad betyder <b>puls</b>?','Hjertets slag, som man kan mærke','Den luft, som man puster ud igen','En slags lyd','Et tal på uret'],
   [2,'Hvad betyder <b>ånde</b>?','At tage luft ind og puste luft ud','At spise mad','At lukke øjnene og falde i søvn','At løbe'],
   [3,'Hvad er <b>ilt</b>?','Et stof i luften, som vi har brug for','En slags is','En slags mad','Et stof, der kun findes nede i jorden'],
   [3,'Hvad er <b>fordøjelse</b>?','At maden bliver nedbrudt i kroppen','At kroppen bliver træt efter en løbetur','At maden bliver sat i køleskab','At maden bliver købt'],
   [3,'Hvad er <b>nerver</b>?','Tynde tråde, der sender beskeder til hjernen','Tynde knogler','Tykke muskler','Hårde knogler, der holder kroppen oprejst'],
   [3,'Hvad betyder <b>sanse</b>?','At opdage noget med syn, hørelse, lugt, smag eller følelse','At tænke på noget sjovt, man har oplevet for længe siden','At spise','At tegne'],
   [3,'Hvad er <b>trommehinden</b>?','Den tynde hinde i øret, som lyd får til at svinge','Den bløde del af øret, som man kan sætte øreringe i','En del af tungen','En del af næsen']]),
  oev:[[
   [2,'Hvad gør hjertet?','Pumper blod rundt','Tygger maden','Fordøjer al maden','Lugter'],
   [2,'Hvad gør lungerne?','Tager luft ind og ud','Pumper blod','Nedbryder mad','Får håret til at gro'],
   [2,'Hvad gør maven?','Nedbryder maden','Pumper blod','Tager luft ind','Tænker og drømmer'],
   [3,'Hvad gør hjernen?','Styrer og tænker','Tygger al maden','Nedbryder mad','Tager luft ind'],
   [3,'Hvad gør musklerne?','Får kroppen til at bevæge sig','Tager luft ind','Laver blod','Sender beskeder til hjernen'],
   [3,'Hvad gør huden?','Beskytter kroppen udenpå','Får blodet til at løbe','Pumper blod','Nedbryder mad'],
   [3,'Hvad gør tænderne?','Tygger maden i små stykker','Får kroppen til at løbe hurtigt','Tager luft ind','Styrer kroppen'],
   [3,'Hvad gør skelettet?','Holder kroppen oppe','Nedbryder mad','Pumper blod','Fordøjer al maden']],[
   [2,'Hvilken sans bruger du til at opdage, om et bad er varmt?','Følesansen','Synssansen','Høresansen','Lugtesansen'],
   [2,'Hvilken sans bruger du til at opdage, at en citron er sur?','Smagssansen','Synssansen','Følesansen','Høresansen'],
   [3,'Hvilken sans bruger du, når du hører en brandalarm?','Høresansen','Synssansen','Smagssansen','Følesansen'],
   [3,'Hvilken sans bruger du, når du ser et billede?','Synssansen','Høresansen','Lugtesansen','Smagssansen'],
   [3,'Maden brænder på i køkkenet, og du er i et andet rum. Hvilken sans advarer dig først?','Lugtesansen','Følesansen','Synssansen','Smagssansen'],
   [3,'Hvorfor er sanserne vigtige?','De fortæller os, hvad der sker omkring os','De gør os sultne','De gør os trætte','De holder kroppen varm hele vinteren igennem'],
   [3,'Hvad sker der, hvis du lukker øjnene?','Du kan ikke bruge synet, men de andre sanser virker','Alle sanser stopper','Du mister høresansen','Du kan ikke høre noget, før du åbner øjnene igen'],
   [3,'Hvorfor skal man passe på sine ører ved høj musik?','Høj lyd kan skade høresansen','Musik gør ørerne store','Musik gør dem kolde','Høj musik kan give ondt i tænderne']]],
  cats:Q3([['dele, vi sanser med',['👁️|øjne','👂|ører','👃|næse','🖐️|hud'],'Hvad <b>sanser</b> vi med?'],['organer inde i kroppen',['❤️|hjerte','🫁|lunger','🧠|hjerne','mave'],'Hvilket <b>organ</b> sidder <b>inde i</b> kroppen?'],['ting, der lyser',['☀️|solen','💡|lampe','⭐|stjerne','🕯️|stearinlys'],'Hvad <b>lyser</b>?'],['lyde',['🔔|klokkeklang','🐶|hundegøen','🎵|sang','⛈️|torden'],'Hvad er en <b>lyd</b>?']]),
  exps:[
   ['❤️','Du sidder stille og mærker din puls i et minut. Så hopper du 20 gange og mærker igen. Hvornår tror du, pulsen er hurtigst?','Efter du har hoppet','Lige når du er vågnet om morgenen','Den er altid ens','Pulsen forsvinder','Pulsen er hurtigere efter motion. Hvorfor?','Musklerne har brug for mere ilt','Hjertet er bange','Hjertet vil lege','Musklerne har brug for mere mad'],
   ['🫁','Du lægger en hånd på maven og trækker vejret langsomt ind og ud. Hvad tror du, der sker med maven?','Den hæver sig, når du trækker vejret ind','Den bliver mindre, når du trækker vejret ind','Den forsvinder','Den bliver helt stille','Lungerne fyldes med luft. Hvad er det, der kommer ind?','Luft med ilt','Damp fra maven','Vand','Sand'],
   ['👅','Du smager på en citron, en sukkerknald og et saltkorn med en voksen. Hvad kan din tunge mærke?','Sur, sød og salt','Varm, kold og blød','Kun sød','Ingen forskel','Tungen kan smage forskellige ting. Hvilken sans er det?','Smagssansen','Lugtesansen','Høresansen','Følesansen'],
   ['🔊','Du holder fingeren let på halsen og siger aaa. Hvad tror du, du mærker?','Små svingninger','Et hårdt slag','Sand','Ingenting','Lyd laves af svingninger. Hvad bruger du til at høre dem?','Ørerne','Fødderne','Albuerne','Neglene']],
  af:{t:'børn på skolen',tab:true,sum:false,rows:[['👓','børn med briller'],['🧢','børn med kasket'],['🦷','børn med en løs tand'],['🧤','børn med vanter'],['🎒','børn med rød taske']]},
  gaade:H('Tænk på, hvad delen gør i kroppen.',[
   [2,'Jeg sender besked til hjernen, når du rører noget varmt. Hvad er jeg?','Nerver','Knogler','Negle','Tænder'],
   [2,'Jeg tager ilt ind og puster luft ud. Hvad er jeg?','Lunger','Mave','Hjerte','Tunge'],
   [3,'Jeg slår hele tiden, også når du sover, og hurtigere, når du løber. Hvad er jeg?','Hjertet','Hjernen','Maven','Lungerne'],
   [3,'Jeg er kroppens største organ og dækker det hele. Hvad er jeg?','Huden','Hjertet','Maven','Hjernen'],
   [3,'Jeg fortæller dig, om maden er sød eller sur. Hvad er jeg?','Smagssansen','Lugtesansen','Høresansen','Følesansen'],
   [3,'Jeg opfanger lyd og sender den til hjernen. Hvad er jeg?','Øret','Øjet','Næsen','Tungen'],
   [3,'Jeg beskytter hjernen og er en del af skelettet. Hvad er jeg?','Kraniet','Neglen','Tungen','Hjertet']]),
  jn:[[2,'Man har fem sanser.',true],[2,'Hjertet pumper blod rundt i kroppen.',true],[2,'Lungerne tygger maden.',false],[2,'Huden er et organ.',true],
   [3,'Pulsen bliver hurtigere, når man løber.',true],[3,'Hjernen sidder i maven.',false],[3,'Man bruger ilt fra luften til at få energi.',true],[3,'Musklerne bliver stærkere, når man bruger dem.',true],[3,'Man kan slet ikke smage noget, når næsen er stoppet.',false,'Tænk på, om man kan smage, når man har en forkølet næse.'],[3,'Nerverne sender beskeder til hjernen.',true]],
  sk:['Vælg en sans. Skriv eller tegn, hvilken del af kroppen du bruger, og hvad du opdager.','Jeg har skrevet sansens navn.','Jeg har skrevet, hvilken kropsdel jeg bruger.','Jeg har givet et eksempel på, hvad jeg opdager.']}});

/* ===== Del 8: Sund mad, bevægelse og søvn (Basis) · Hvad kroppen har brug for (Avanceret) ===== */
part({p:8,e:'🍎',skill:'nkrop',
 idB:['n1_su',null,null,null,null,null,null,null],
 tB:['Opdag: sund og rask','Lær ordene: mad og bevægelse','Øv: sund mad','Sortér: sundt og usundt','Undersøg som en forsker: hænder og bakterier','Billeddiagram: madpakken','Hav det sjovt: gæt maden','Skriv selv: min madpakke'],
 tA:['Opdag: hvad kroppen har brug for','Lær ordene: energi, vitaminer og hvile','Øv: hvorfor er det sundt?','Sortér og sammenlign mad og vaner','Undersøg som en forsker: puls og motion','Aflæs tabellen: en uges motion','Hav det sjovt: påstande om sundhed','Skriv selv: en sund dag'],
 B:{
  opd:H('Tænk på, hvad der er godt for din krop.',[
   [1,'🍎|Hvad er sundt at spise hver dag?','Frugt og grønt','Kiks og kakao','Chips','Kage'],
   [1,'🪥|Hvornår skal du børste tænder?','Morgen og aften','Kun til jul','Kun når de gør ondt','En gang om ugen'],
   [1,'🚰|Hvad er bedst at drikke, når du er tørstig?','Vand','Sodavand','Saft med sukker','Energidrik'],
   [1,'😴|Hvad har kroppen brug for om natten?','Søvn','Slik','Skærm','Støj'],
   [1,'🏃|Hvad gør dig stærk og glad?','At lege og bevæge dig','At sidde stille hele dagen','At spise slik','At sove i skolen'],
   [1,'🥪|Hvad er en god madpakke?','Rugbrød, grønt og frugt','Kage og slik','Chips og sodavand','Franskbrød, saft og kiks'],
   [1,'🧼|Hvad gør du, når du har været på toilettet?','Vasker hænder','Spiser en kage','Løber ud med det samme','Tager hue på'],
   [1,'🚲|Hvad gør du, før du cykler?','Tager cykelhjelm på','Tager solbriller af','Spiser en is','Tager hjemmesko på'],
   [2,'🤧|Hvad gør du, når du hoster?','Hoster i ærmet','Hoster på en ven','Hoster ned i maden','Hoster ind i hånden og giver hånd'],
   [2,'🦷|Hvor længe skal du børste tænder?','Cirka to minutter','Cirka ti sekunder','Cirka tyve minutter','En time'],
   [2,'🥦|Hvilken mad er grøntsager?','Gulerødder og broccoli','Pizza og pølser','Slik og kiks','Pandekager og boller'],
   [2,'🏃‍♀️|Hvor meget skal børn bevæge sig hver dag?','Mindst en time','Fem minutter','Ti minutter om ugen','Slet ikke']]),
  emo:[['🍎','æble'],['🥕','gulerod'],['🍌','banan'],['🥦','broccoli'],['🍞','brød'],['🥛','mælk'],['🧀','ost'],['🚰','vand'],['🍬','slik'],['🍟','pomfritter'],['🏃','løb'],['🪥','tandbørste']],
  def:H('Tænk på, hvad du spiser, og hvad der er godt for dig.',[
   [1,'Hvad betyder <b>sund</b> mad?','Mad, der er god for kroppen','Mad, der kun smager sødt','Mad, der er lavet i ovnen','Mad, der er billig'],
   [1,'Hvad er <b>frugt</b>?','Fx æbler og bananer','Fx brød og kage','Fx fisk og frikadeller','Fx pølser og pizza'],
   [1,'Hvad er <b>grønt</b>?','Fx gulerødder og agurk','Fx rugbrød og leverpostej','Fx slik og chokolade','Fx saft og sodavand'],
   [1,'Hvad er en <b>madpakke</b>?','Mad, man tager med i skole','En pakke med legetøj','En pakke med bøger','En pakke, man får med posten'],
   [2,'Hvad betyder <b>bakterier</b>?','Små levende ting, vi ikke kan se uden mikroskop','Store kryb, som man kan se med det blotte øje','Slags vand','Slags sne'],
   [2,'Hvad betyder <b>hvile</b>?','At slappe af og lade kroppen få ro','At løbe stærkt','At spise meget','At lege tagfat ude i frikvarteret'],
   [2,'Hvad er <b>energi</b>?','Kraft til at bevæge sig og tænke','En slags sne','En slags dyr','En pose til at bære mad hjem i'],
   [2,'Hvad betyder <b>motion</b>?','At bevæge kroppen, så den bliver stærk','At sidde stille','At spise meget, så man bliver mæt','At se tv']]),
  oev:[W('n1_8B_o0',N.sund,'Tænk på, hvad der er godt for din krop og dit helbred.'),W('n1_8B_o1',N.taender,'Tænk på, hvordan man passer på sine tænder.'),W('n1_8B_o2',N.sund,'Tænk på, hvad der er godt for din krop og dit helbred.')],
  cats:Q3([['mad med fuldkorn',['🍞|rugbrød','🥣|havregryn','🥖|fuldkornsbolle','🍝|fuldkornspasta'],'Hvad er <b>mad med fuldkorn</b>?'],['usundt, hvis man får meget',['🍬|slik','🍰|kage','🍟|pomfritter','🥤|sodavand'],'Hvad er <b>usundt</b>, hvis man får meget af det?'],['gode vaner',['🪥|tandbørstning','🧼|håndvask','😴|søvn','🏃|motion'],'Hvad er en <b>god vane</b> hver dag?',['mad med fuldkorn','frugt og grønt']],['frugt og grønt',['🍌|banan','🥦|broccoli','🍅|tomat','🍇|vindruer'],'Hvad hører til <b>frugt og grønt</b>?']]),
  exps:[
   ['🧼','Du kigger på dine hænder og vasker dem så med sæbe og vand i 20 sekunder. Hvad sker der med snavs og bakterier?','De bliver skyllet væk','De sætter sig bedre fast','De bliver til sne','De bliver blå','Bakterier kan gøre os syge. Hvorfor vasker vi hænder, før vi spiser?','For at fjerne bakterier','For at få kolde hænder','For at gøre huden mørkere','For at blive tørstige'],
   ['🏃','Du tæller, hvor mange gange du kan hoppe på ét minut. Så hviler du og prøver igen. Hvad tror du, der sker, når du hopper meget?','Du bliver varm og forpustet','Du bliver kold og fryser','Du bliver til is','Du bliver usynlig','Du blev forpustet. Hvad gør kroppen, når du bruger dine muskler?','Hjertet slår hurtigere','Håret vokser','Hjertet holder en lang pause','Hjernen sover'],
   ['🦷','Du putter et hårdkogt æg i cola og et i vand i en nat (med en voksen). Hvad tror du, du ser?','Ægget i cola får brun farve','Ægget i vand får brun farve','Begge bliver blå','Ingen forandring','Cola farver skallen. Hvad kan sodavand gøre ved tænder?','Misfarve og give huller','Gøre dem blå','Gøre dem stærke og hvide','Gøre dem længere'],
   ['🥕','Du skal prøve tre slags grønt, du ikke kender. Hvad er en god måde at gøre det på?','Tage en lille bid af hver slags','Skynde dig at spise det hele','Spise alt på én gang','Gemme maden i lommen','Man kan lære at kunne lide mad ved at smage mange gange. Hvad kan man gøre?','Prøve igen en anden dag','Aldrig prøve igen','Nøjes med at spise dessert','Kun drikke saft']],
  af:{t:'hvad børnene har i madpakken',rows:[['🍎','æbler'],['🥕','gulerødder'],['🍞','rugbrødsmadder'],['🧀','ostestykker'],['🍌','bananer']]},
  gaade:H('Tænk på mad og sund kost.',[
   [1,'Jeg er rød eller grøn og vokser på et træ. Jeg er sund. Hvad er jeg?','Æble','Slik','Sodavand','Kage'],
   [1,'Jeg er orange og vokser i jorden. Jeg er sund og knasende. Hvad er jeg?','Gulerod','Pølse','Kiks','Æggekage'],
   [1,'Jeg er gul og skal skrælles. Aber elsker mig. Hvad er jeg?','Banan','Æble','Tomat','Agurk'],
   [1,'Jeg er klar og kold og slukker tørsten. Hvad er jeg?','Vand','Sodavand','Saft','Cola'],
   [2,'Jeg er hvid, og du kan drikke mig. Jeg kommer fra en ko. Hvad er jeg?','Mælk','Saft','Sne','Honning'],
   [2,'Jeg er dit første måltid om morgenen. Hvad er jeg?','Morgenmad','Frokost','Aftensmad','Natmad'],
   [2,'Du bruger mig to gange om dagen i munden. Hvad er jeg?','Tandbørste','Gaffel','Vaskeklud','Kam']]),
  jn:[[1,'Man skal drikke vand.',true],[1,'Slik er sundt at spise hver dag.',false],[1,'Man skal børste tænder to gange om dagen.',true],[1,'Man skal vaske hænder før maden.',true],[1,'Man behøver aldrig sove.',false],
   [2,'Frugt og grønt er godt for kroppen.',true],[2,'Man skal sidde stille hele dagen for at være sund.',false],[2,'Sodavand er godt for tænderne.',false],[2,'Motion gør musklerne stærke.',true],[2,'Børn skal sove mange timer om natten.',true],[2,'Bakterier kan gøre os syge.',true]],
  sk:['Tegn din madpakke. Skriv, hvad der er i den.','Jeg har tegnet madpakken.','Jeg har skrevet mindst tre ting, der er i den.']},
 A:{
  opd:H('Tænk på, hvad kroppen får af maden og af at bevæge sig.',[
   [2,'🍞|Hvorfor har kroppen brug for mad?','Maden giver energi og byggesten','Maden gør huden grøn','Maden gør, at vi ikke skal sove','Maden gør os usynlige'],
   [2,'🥛|Hvorfor er mælk godt for børn?','Den har stoffer, der gør knoglerne stærke','Den gør tænderne røde','Den gør, at man ikke behøver at spise aftensmad','Den gør os kolde'],
   [2,'🥦|Hvorfor skal vi spise grøntsager?','De har vitaminer, der er gode for kroppen','De har meget sukker, som tænderne har godt af','De gør os usynlige','De gør os tørstige'],
   [2,'🚰|Hvorfor skal vi drikke vand?','Kroppen består mest af vand og skal have mere','Vand gør os stive','Vand har mange vitaminer, som gør os meget høje','Vand gør os sultne'],
   [3,'🏃|Hvad sker der med puls og vejrtrækning, når du løber?','De bliver hurtigere','De bliver langsommere','De stopper','De bliver ens'],
   [3,'😴|Hvorfor er søvn vigtig?','Kroppen hviler og vokser, mens vi sover','Vi får flere tænder','Vi bliver sultne','Kroppen glemmer alt, hvad vi har lært'],
   [3,'🧼|Hvorfor skal man vaske hænder?','For at fjerne bakterier','For at gøre huden tykkere','For at få lange negle','For at blive glatte'],
   [3,'🍬|Hvad kan for meget sukker gøre ved tænderne?','Give huller','Gøre dem stærkere','Gøre dem længere','Gøre dem hvidere'],
   [3,'🍽️|Hvorfor skal man spise varieret?','Kroppen har brug for mange forskellige stoffer','Kroppen kan kun tåle den samme mad én gang','Så man ikke bliver tørstig','Så man kan sove længere'],
   [3,'🧴|Hvorfor bruger man solcreme?','Den beskytter huden mod solens stråler','Den gør, at man kan se bedre i solen','Den gør os mørke','Den fjerner lyset'],
   [3,'🪥|Hvorfor børster vi tænder om aftenen?','Så bakterierne ikke gør hul i tænderne om natten','Så tænderne bliver længere','Så tandpastaen ikke bliver for gammel til at bruge','Så vi kan sove uden tænder']]),
  emo:[['🥗','salat'],['🥩','kød'],['🐟','fisk'],['🍞','brød'],['🥜','nødder'],['🧃','juice'],['🏋️','styrketræning'],['🛌','hvile']],
  def:H('Tænk på, hvad ordet har med din krop at gøre.',[
   [2,'Hvad er <b>vitaminer</b>?','Stoffer i mad, som kroppen har brug for','Farver, som man kommer i slik og sodavand','En slags dyr','En slags legetøj'],
   [2,'Hvad betyder <b>varieret kost</b>?','At spise mange forskellige slags mad','At spise det samme hver dag','At spise kun søde ting','At spise tre store måltider om dagen'],
   [2,'Hvad er <b>energi</b>?','Kraft til at bevæge sig og tænke','En slags sne','En pose til at bære mad hjem i','En farve'],
   [3,'Hvad er <b>kulhydrater</b> i mad?','Stoffer, der giver energi, fx i brød og pasta','Bittesmå dyr, der lever i maden og gør os syge','En slags gift','En slags legetøj'],
   [3,'Hvad er <b>protein</b> godt for?','At opbygge muskler','At gøre os lyse','At gøre os kolde','At holde tænderne hvide'],
   [3,'Hvad betyder <b>forebygge</b>?','At gøre noget, så noget dårligt ikke sker','At spise slik','At sove længe','At vente med at gøre noget, til det er for sent'],
   [3,'Hvad er en <b>vane</b>?','Noget, man gør igen og igen','Noget, man gør en gang','Noget, man aldrig gør','Noget, man kun gør på sin fødselsdag'],
   [3,'Hvad er <b>kondition</b>?','At kunne bevæge sig længe uden at blive for træt','At være meget lille','At være meget tung','At kunne løfte den tungeste ting i hele klassen']]),
  oev:[[
   [2,'Hvilken mad giver kroppen mange vitaminer?','Frugt og grønt','Slik og kage','Chips og sodavand','Is og kiks'],
   [2,'Hvilken mad er godt for dine muskler?','Æg, fisk og kød','Saft og bolsjer','Sodavand','Kiks alene'],
   [2,'Hvilken mad er god til knoglerne?','Mælk og ost','Saft og is','Slik','Chips'],
   [3,'Hvilken drik er bedst til tænderne?','Vand','Cola','Saft med sukker','Energidrik'],
   [3,'Hvilken slags mad skal man spise mindst af?','Slik og søde sager','Kartofler og ris','Grønt','Fuldkornsbrød'],
   [3,'Hvad er fuldkornsbrød godt for?','Det mætter og er godt for maven','Det gør tænderne blå','Det gør håret langt','Det gør, at man ikke behøver vand'],
   [3,'Hvorfor skal man spise morgenmad?','Kroppen får energi til dagen','Man bliver mindre','Man bliver tørstig','Kroppen skal ikke sove så meget'],
   [3,'Hvad betyder det at være mæt?','At have spist nok','At være træt','At være tørstig','At have spist for lidt']],[
   [2,'Hvad sker der med hjertet, når du er i bevægelse?','Det slår hurtigere','Det stopper','Det bliver lille','Det slår langsommere'],
   [2,'Hvorfor bliver man varm, når man løber?','Musklerne arbejder og laver varme','Solen skinner altid','Man har for meget tøj','Musklerne holder pause og bliver bløde'],
   [3,'Hvad er godt at gøre efter motion?','Drikke vand og hvile','Spise slik','Gå ud i kulde uden tøj','Løbe videre i timer'],
   [3,'Hvad kan man gøre for at passe på sine tænder?','Børste dem og kun spise lidt sukker','Spise slik mellem alle måltiderne','Skylle munden i saft hver aften','Aldrig tage til tandlægen'],
   [3,'Hvad kan for meget skærmtid gøre?','Gøre os trætte og urolige','Gøre os mætte','Gøre os hurtige','Give os stærkere muskler'],
   [3,'Hvad hjælper dig at falde i søvn?','Ro og ingen skærm før sengetid','En spændende film lige før sengetid','Høj støj','Meget lys'],
   [3,'Hvorfor er det godt at lege udenfor?','Frisk luft og bevægelse gør kroppen glad','Frisk luft gør, at man ikke behøver at spise','Så man bliver sulten','Så man ikke skal sove'],
   [3,'Hvad gør tandlægen?','Hjælper os med at have sunde tænder','Skærer håret','Giver os briller, når vi ser dårligt','Bager brød']]],
  cats:Q3([['mad af korn',['🍞|rugbrød','🍝|pasta','🍚|ris','🥣|havregryn'],'Hvilken mad er <b>lavet af korn</b>?'],['mad med meget protein',['🥚|æg','🐟|fiskekød','🍗|kyllingekød','🥜|nødder'],'Hvad har <b>meget protein</b>?'],['frugt og grønt',['🫑|peberfrugt','🥕|gulerod','🥦|broccoli','🍓|jordbær'],'Hvad hører til <b>frugt og grønt</b>?'],['ting, der skader tænderne',['🍬|slik','🥤|sodavand','🍭|slikkepind','🍫|chokolade'],'Hvad <b>skader tænderne</b>, hvis man får for meget?']]),
  exps:[
   ['⏱️','Du måler din puls i 15 sekunder, mens du sidder, og igen lige efter du har løbet i 1 minut. Hvornår er pulsen højest?','Efter at have løbet','Lige når du er vågnet','Den er den samme','Den forsvinder','Pulsen steg, da du løb. Hvad betyder det?','Hjertet pumper mere blod til musklerne','Hjertet holder en pause, mens du løber','Hjertet er sultent','Hjertet er blevet lille'],
   ['🥤','Du lægger et stykke kridt af kalk i eddike og et i vand i et døgn med en voksen. Hvad tror du, der sker?','Kridtet i eddike får bobler og bliver blødt','Kridtet i vand får bobler','Begge bliver til sand','Kridtet i vand bliver til skum og forsvinder','Eddike er en syre, og kridt er kalk ligesom tænder. Hvad kan syre fra sukker gøre ved tænder?','Give huller','Gøre dem hvide','Gøre dem stærke','Gøre dem lange'],
   ['😴','Du skriver, hvornår du går i seng og står op i en uge. Hvad kan du regne ud?','Hvor mange timer du sover','Hvor højt du kan synge','Hvor langt du kan løbe','Hvor mange tænder du har','Børn i din alder har brug for mange timers søvn. Hvorfor?','Kroppen vokser og hviler, mens vi sover','Så man ikke bliver sulten','Så man bliver tør','Så man kan nå at drømme noget sjovt hver nat'],
   ['🧼','Du drysser peber på en skål vand og dypper så en finger med sæbe i. Hvad tror du, der sker med peberen?','Den flytter sig væk fra sæben','Den bliver til sne','Den bliver til sæbe','Den synker til bunds med det samme','Sæben ændrer vandet, så peberen flytter sig. Hvad får sæbe til at fjerne snavs?','Den løsner fedt og snavs','Den gør vandet hårdt og koldt','Den gør hænder kolde','Den gør dem tørre']],
  af:{t:'børn i skolegården',tab:true,rows:[['🏃','løbere'],['🚴','cyklister'],['⚽','boldspillere'],['🛝','rutsjebørn'],['🤸','hoppebørn']]},
  gaade:H('Tænk på kost, vaner og kroppen.',[
   [2,'Jeg er små stoffer i frugt og grønt, som hjælper kroppen med at holde sig rask. Hvad er jeg?','Vitaminer','Sten','Bakterier','Sand'],
   [2,'Jeg er noget, du gør hver aften i seng. Kroppen hviler. Hvad er jeg?','Søvn','Løb','Mad','Leg'],
   [3,'Jeg er noget, der giver huller, hvis du spiser for meget af mig. Hvad er jeg?','Sukker','Kartofler','Mælk','Salat'],
   [3,'Jeg er en lille ting, du bruger til at rense tænder. Hvad er jeg?','Tandbørste','Gaffel','Kost','Hårbørste'],
   [3,'Jeg er noget, du gør, når du bevæger dig, så musklerne bliver stærke. Hvad er jeg?','Motion','Hvile','Søvn','Fordøjelse'],
   [3,'Jeg er dit hjertes slag. Du kan mærke mig på håndleddet. Hvad er jeg?','Puls','Blod','Muskel','Ånde'],
   [3,'Jeg er en daglig vane, hvor du vasker hænder efter toilettet. Hvad er jeg?','Hygiejne','Madpakke','Slik','Leg']]),
  jn:[[2,'Grønt og frugt har vitaminer.',true],[2,'Sodavand er godt at drikke hver dag.',false],[2,'Kroppen har brug for søvn.',true],[2,'Man behøver ikke vaske hænder.',false],
   [3,'Motion gør hjertet stærkt.',true],[3,'Man skal kun spise én slags mad.',false],[3,'Sukker kan give huller i tænderne.',true],[3,'Man kan blive syg af bakterier.',true],[3,'Vand er det bedste at drikke, når man er tørstig.',true],[3,'Man bliver stærk af at ligge i sofaen hele dagen.',false]],
  sk:['Skriv eller tegn en sund dag. Skriv, hvad du spiser, hvordan du bevæger dig, og hvornår du sover.','Jeg har skrevet, hvad jeg spiser.','Jeg har skrevet, hvordan jeg bevæger mig.','Jeg har skrevet, hvornår jeg sover.']}});

/* ===== Del 9: Materialer, flyde og synke, magneter (Basis) · Materialers egenskaber, ændringer og kræfter (Avanceret) ===== */
part({p:9,e:'🧲',skill:'nstof',
 idB:['n1_ma',null,'n1_fs',null,'n1_mg',null,null,null],
 tB:['Opdag: materialer','Lær ordene: hårdt, blødt og glat','Øv: flyder eller synker?','Sortér efter materiale','Undersøg som en forsker: magneter','Billeddiagram: hvad hænger fast?','Hav det sjovt: gæt tingen','Skriv selv: min ting'],
 tA:['Opdag: materialers egenskaber','Lær ordene: egenskaber og ændringer','Øv: hvad sker der, når vi blander og varmer?','Sortér og sammenlign materialer','Undersøg som en forsker: skub og træk','Aflæs tabellen: ting i materialekassen','Hav det sjovt: påstande om materialer','Skriv selv: et forsøg med materialer'],
 B:{
  opd:H('Tænk på tingen. Hvad er den lavet af?',[
   [1,'🥄|Hvad er en ske ofte lavet af?','Metal','Glas','Papir','Stof'],
   [1,'🪟|Hvad er et vindue lavet af?','Glas','Træ','Stof','Pap'],
   [1,'✏️|Hvad er en blyant lavet af?','Træ','Metal','Glas','Stof'],
   [1,'🧸|Hvad er en bamse lavet af?','Stof','Metal','Glas','Sten'],
   [1,'📖|Hvad er en bog lavet af?','Papir','Metal','Glas','Gummi'],
   [1,'🎈|Hvad er en ballon lavet af?','Gummi','Glas','Træ','Metal'],
   [1,'🪥|Hvad er en tandbørste ofte lavet af?','Plast','Glas','Sten','Papir'],
   [1,'🥫|Hvad er en konservesdåse lavet af?','Metal','Papir','Stof','Træ'],
   [2,'🔑|Hvilket materiale er hårdt og kan lede strøm?','Metal','Stof','Gummi','Papir'],
   [2,'🧱|Hvilket materiale bruger man til at bygge huse?','Mursten og træ','Papir og stof','Is alene','Sne alene'],
   [2,'🧦|Hvilket materiale er blødt og varmt?','Uld','Glas','Metal','Sten'],
   [2,'🪨|Hvilket materiale er hårdt og tungt?','Sten','Stof','Papir','Skum']]),
  emo:[['🥄','ske'],['🔑','nøgle'],['🪟','vindue'],['✏️','blyant'],['🧦','sok'],['📖','bog'],['🎈','ballon'],['🪥','tandbørste'],['🥫','dåse'],['📦','papkasse'],['🪨','sten'],['🧸','bamse']],
  def:H('Tænk på noget, du kender, som er sådan.',[
   [1,'Hvad betyder <b>hård</b>?','Noget, man ikke kan trykke ind','Noget, man kan se igennem','Noget, der giver sig, når man trykker','Noget, der er koldt'],
   [1,'Hvad betyder <b>blød</b>?','Noget, man kan trykke ind','Noget, der ikke giver sig','Noget, der er tungt','Noget, der er varmt'],
   [1,'Hvad betyder <b>glat</b>?','Noget, der er jævnt at røre ved','Noget, der har mange små huller','Noget, der er varmt','Noget, der er blåt'],
   [1,'Hvad betyder <b>gennemsigtig</b>?','Noget, man kan se igennem','Noget, man ikke kan se igennem','Noget, der er blødt','Noget, der er hårdt'],
   [2,'Hvad er et <b>materiale</b>?','Det, en ting er lavet af','Det, man spiser','Det, man betaler for noget','Det, man drømmer'],
   [2,'Hvad betyder <b>ru</b>?','Noget, der er ujævnt at røre ved','Noget, der er glat som et spejl','Noget, der er blødt','Noget, der er koldt'],
   [2,'Hvad betyder <b>bøjelig</b>?','Noget, man kan bøje, uden at det går i stykker','Noget, man ikke kan bøje','Noget, der knækker, så snart man rører ved det','Noget, der er tungt'],
   [2,'Hvad er en <b>magnet</b>?','Noget, der kan trække i jern','Noget, der kan flyve','Noget, der kan smelte sten','Noget, der kan synge']]),
  oev:[W('n1_9B_o0',N.materiale,'Tænk på, hvordan tingen føles, når du rører ved den.'),W('n1_9B_o1',N.flyd,'Tænk på, om tingen er let eller tung for sin størrelse, og om der er luft i den.'),W('n1_9B_o2',N.magnet,'Tænk på, om tingen er lavet af jern eller stål.')],
  cats:Q3([['metal',['🥄|ske','🔑|nøgle','📎|papirclips','🥫|konservesdåse'],'Hvad er oftest lavet af <b>metal</b>?'],['træ',['✏️|blyant','🪵|brændeknude','🥢|spisepinde','🚪|dør'],'Hvad er oftest lavet af <b>træ</b>?'],['stof',['🧦|sok','👕|T-shirt','🧸|bamse','🧣|halstørklæde'],'Hvad er oftest lavet af <b>stof</b>?'],['glas',['🪟|rude','🫙|syltetøjsglas','🍷|vinglas','🪞|spejl'],'Hvad er oftest lavet af <b>glas</b>?']],'Hvad er <b>{}</b> oftest lavet af?'),
  exps:[
   ['🧲','Du holder en magnet hen til en papirclips, en blyant og et søm. Hvad tror du, magneten tager fat i?','Papirclipsen og sømmet','Blyanten og sømmet','Ingen af dem','Alle tre ens','Magneten tog fat i papirclipsen. Hvad er papirclips lavet af?','Metal med jern','Plastik med farve','Glas','Papir'],
   ['🛁','Du lægger en kork, en sten og et æble i en balje vand. Hvad tror du, der sker?','Korken og æblet flyder, og stenen synker','Stenen og korken flyder, og æblet synker','Alle tre synker','Kun stenen flyder','Stenen synker. Hvorfor?','Den er tung for sin størrelse','Den er let og hul','Den er lavet af luft','Den er kold og har skarpe kanter'],
   ['🧊','Du lægger en isterning i vand og i en tom skål. Hvad tror du, der sker i vandet?','Isterningen flyder','Isterningen synker','Isterningen bliver sort','Isterningen forsvinder med det samme','Isen flyder i vand. Hvad er is lavet af?','Frosset vand, der er lettere end vand','Vand med luft, der er tungere end vand','Jern','Sand'],
   ['📄','Du holder et ark papir og en papirkugle op i luften og slipper dem på samme tid. Hvad tror du, der sker?','Kuglen rammer gulvet først','Arket rammer gulvet først','Kuglen svæver længere tid','Ingen af dem falder','Kuglen falder hurtigere. Hvorfor?','Luften bremser arket mere','Kuglen er lavet af tungere papir','Arket er tungere','Gulvet trækker i arket']],
  af:{t:'hvad magneten tog fat i',rows:[['📎','papirclips'],['🔩','jernskruer'],['📌','tegnestifter'],['✂️','sakse'],['🔗','jernkæder']]},
  gaade:H('Tænk på materialet og tingen.',[
   [1,'Jeg er lavet af glas. Du kigger ud gennem mig. Hvad er jeg?','Vindue','Loft','Bord','Stol'],
   [1,'Jeg er lavet af træ, og du skriver med mig. Hvad er jeg?','Blyant','Saks','Hammer','Kniv'],
   [1,'Jeg er blød, lavet af stof, og du sover med mig. Hvad er jeg?','Bamse','Sten','Bil','Hammer'],
   [1,'Jeg er af metal, og du spiser suppe med mig. Hvad er jeg?','Ske','Blyant','Bog','Bold'],
   [2,'Jeg er rund og af gummi. Jeg hopper. Hvad er jeg?','Bold','Sten','Bog','Stol'],
   [2,'Jeg trækker i jern. Hvad er jeg?','Magnet','Ballon','Lup','Bold'],
   [2,'Jeg flyder på vandet, og man kan sejle i mig. Hvad er jeg?','Båd','Sten','Nøgle','Sko']]),
  jn:[[1,'En blyant er lavet af træ.',true],[1,'En ske er ofte lavet af metal.',true],[1,'Glas er blødt.',false],[1,'En sten flyder i vand.',false],[1,'En kork flyder i vand.',true],
   [2,'En magnet kan tage fat i træ.',false],[2,'En magnet kan tage fat i en papirclips.',true],[2,'Gummi kan strækkes.',true],[2,'Papir er lavet af metal.',false],[2,'Man kan se igennem klart glas.',true],[2,'Alle metaller bliver trukket af en magnet.',false]],
  sk:['Tegn en ting, og skriv, hvad den er lavet af, og om den er hård eller blød.','Jeg har tegnet en ting.','Jeg har skrevet, hvad den er lavet af, og om den er hård eller blød.']},
 A:{
  opd:H('Tænk på, hvordan materialet føles, og hvad det kan bruges til.',[
   [2,'🧊|Hvad sker der med en isterning på et varmt bord?','Den smelter','Den bliver hård','Den bliver til sand','Den flyver'],
   [2,'🥛|Hvad sker der, når man blander kakaopulver i mælk?','Pulveret blander sig med mælken og farver den','Mælken bliver til is','Pulveret bliver til sten','Pulveret flyder ovenpå og bliver til is'],
   [2,'🍫|Hvad sker der med chokolade i en varm hånd?','Den bliver blød og smelter','Den bliver hårdere','Den bliver kold og stiv','Den bliver til sten'],
   [2,'🧈|Hvad sker der med smør i en varm pande?','Det smelter','Det bliver til is','Det bliver til sten','Det bliver fast'],
   [3,'🌡️|Hvad sker der med de fleste ting, når de bliver varme?','De fylder lidt mere','De bliver tungere i luft','De bliver til sne','De bliver kolde'],
   [3,'🧂|Hvad sker der med salt i vand?','Det opløses og er der stadig','Det synker og bliver til sten','Det bliver til sukker','Det bliver til sand'],
   [3,'🪨|Hvorfor bruger vi sten til at bygge veje og huse?','Sten er hårdt og holder længe','Sten flyder på vand','Sten er bløde og lette at bøje','Sten er farvet'],
   [3,'🧴|Hvorfor er flasker ofte lavet af plast?','Plast er let og går ikke i stykker så let','Plast er det tungeste materiale, der findes','Plast er varmt','Plast kan spises'],
   [3,'🧶|Hvorfor er uld godt til vintertøj?','Det holder på varmen','Det gør os kolde','Det er hårdt','Det er gennemsigtigt'],
   [3,'🔨|Hvorfor er en hammer lavet af metal og ikke af skum?','Metal er hårdt og stærkt','Skum er hårdere','Skum er alt for dyrt at købe','Skum er tungere'],
   [3,'🪟|Hvorfor er vinduer lavet af glas?','Man kan se igennem det','Det er let som luft','Det er varmt','Det er blødt og let at bøje']]),
  emo:[['🪟','rude'],['🪵','brændeknude'],['🪨','sten'],['🧽','svamp'],['🧊','is'],['💧','vand'],['🧶','garn'],['📄','papir'],['🔩','metalskrue']],
  def:H('Tænk på, hvad ordet fortæller om materialet.',[
   [2,'Hvad betyder <b>egenskab</b>?','Noget, et materiale er, fx hårdt eller blødt','Noget, man spiser','Noget, man kan høre, fx en klokke eller en fugl','Noget, man bygger'],
   [2,'Hvad betyder <b>opløse</b>?','At noget blandes helt ud i en væske','At noget synker til bunds og bliver liggende','At noget forsvinder helt','At noget bliver tungt'],
   [2,'Hvad betyder <b>smelte</b>?','At noget fast bliver flydende ved varme','At noget går i stykker','At noget bliver tungere','At noget flydende bliver til is i kulde'],
   [2,'Hvad betyder <b>størkne</b>?','At noget flydende bliver fast ved kulde','At noget fast bliver flydende','At noget bliver til damp','At noget går i mange små stykker'],
   [3,'Hvad betyder <b>blande</b>?','At røre to ting sammen','At skille to ting ad igen','At varme noget','At spise noget'],
   [3,'Hvad er et <b>gennemsigtigt</b> materiale?','Et, man kan se igennem','Et, man ikke kan se igennem','Et, der er rødt','Et, der er tungt'],
   [3,'Hvad betyder <b>stærk</b> om et materiale?','Det kan klare meget uden at gå i stykker','Det går i stykker, så snart man taber det','Det er varmt','Det er farvet'],
   [3,'Hvad er en <b>kraft</b>?','Et skub eller et træk','En farve','En vægt eller et mål','En smag']]),
  oev:[[
   [2,'Hvad sker der med sukker i varm te?','Det opløses','Det bliver til sten','Det bliver blåt','Det forsvinder og kommer ikke igen'],
   [2,'Hvad sker der med sand i vand?','Det synker til bunds','Det opløses helt','Det flyder oven på vandet','Det bliver til sukker'],
   [2,'Hvad sker der med sne i en varm hånd?','Den smelter til vand','Den bliver til sten','Den bliver til sand','Den bliver varm og hvid'],
   [3,'Hvad sker der, når man blander rød og gul maling?','Det bliver orange','Det bliver grønt','Det bliver lyserødt','Det bliver sort'],
   [3,'Hvad sker der, når man blander olie og vand?','De blander sig ikke og lægger sig i lag','De blander sig helt','Olien synker til bunds og bliver til vand','De bliver til sukker'],
   [3,'Hvad sker der med ler, når det bliver bagt i en ovn?','Det bliver hårdt','Det bliver blødt','Det bliver til vand','Det bliver til gummi'],
   [3,'Hvad sker der med vand, der kommer i fryseren?','Det bliver til is','Det bliver til damp','Det bliver varmt','Det bliver til sukker'],
   [3,'Hvad sker der med et æg, når det bliver kogt?','Det bliver hårdt','Det bliver til damp','Det bliver blødere','Det bliver til sand']],[
   [2,'Hvad gør et skub?','Får noget til at bevæge sig væk fra dig','Får noget til at smelte','Får noget til at stoppe for evigt','Får noget til at komme hen mod dig'],
   [2,'Hvad gør et træk?','Får noget til at komme tættere på dig','Får noget til at bevæge sig væk','Får noget til at smelte','Får noget til at blive liggende stille'],
   [3,'Hvad sker der, hvis du skubber en bold hårdere?','Den ruller længere og hurtigere','Den ruller baglæns','Den ruller kortere og langsommere','Den bliver blød'],
   [3,'Hvorfor ruller en bil længere på et glat gulv end på et ru gulv?','Der er mindre gnidning','Der er mere gnidning','Bilen er tungere','Der er mere luft i hjulene'],
   [3,'Hvorfor er det lettere at trække en tom vogn end en fuld?','Den fulde vogn er tungere','Den tomme er tungere','Den tomme vogn har flere hjul','Den tomme er hård'],
   [3,'Hvad sker der, når man skubber til noget, der står stille?','Det begynder at bevæge sig','Det bliver helt sikkert tungere','Det bliver blødt','Det bliver varmt'],
   [3,'Hvad gør en magnet, der kommer tæt på en papirclips?','Trækker i den','Skubber den væk i luften','Smelter den','Farver den'],
   [3,'Hvorfor kan en skråning få en bold til at rulle ned?','Tyngdekraften trækker bolden nedad','Skråningen er varm','Vinden skubber altid bolde nedad','Bolden vil hjem']]],
  cats:Q3([['blødt og gennemsigtigt',['boblefolie','husholdningsfilm','klar plastpose','klar plasthandske'],'Hvad er <b>blødt</b>, og man kan <b>se igennem</b> det?'],['hårdt og gennemsigtigt',['🪟|vinduesglas','👓|brilleglas','🫙|syltetøjsglas','🍷|vinglas'],'Hvad er <b>hårdt</b>, og man kan <b>se igennem</b> det?'],['blødt, ikke gennemsigtigt',['🧸|bamse','🧽|svamp','🛏️|dyne','🧶|uldgarn'],'Hvad er <b>blødt</b>, og man kan <b>ikke</b> se igennem det?'],['hårdt, ikke gennemsigtigt',['🪨|sten','🔩|metalskrue','🧱|mursten','🪵|brændeknude'],'Hvad er <b>hårdt</b>, og man kan <b>ikke</b> se igennem det?']]),
  exps:[
   ['🧊','Du sætter to isterninger ud: den ene i skyggen og den anden i solen. Hvilken tror du, smelter hurtigst?','Den i solen','Den i skyggen','De smelter lige hurtigt','Ingen smelter','Isen i solen smeltede først. Hvorfor?','Solen gav varme','Solen gav kulde','Skyggen gav varme','Vinden gav sne'],
   ['🥄','Du rører en teskefuld sukker, salt og sand ud i hvert sit glas vand. Hvad tror du, du ikke kan se mere bagefter?','Sukker og salt','Sand og salt','Alle tre','Ingen','Sukkeret og saltet kan ikke ses mere, men sandet ligger i bunden. Hvad kalder man det, at sukker blandes helt ud i vandet?','At opløse','At fryse','At størkne','At flyve'],
   ['🚗','Du skubber en legetøjsbil ned ad et skråt bræt med og uden et stykke sandpapir på. Hvor ruller den længst?','På det glatte bræt','Lige langt på dem begge','På det ru sandpapir','Den ruller ikke','Sandpapiret bremsede bilen. Hvad kalder man det, der bremser?','Gnidning','Lys','Lyd','Magnetisme'],
   ['🧲','Du holder en magnet hen til forskellige ting: en nål, en sten og en mønt. Hvad tror du, magneten kan tage fat i?','Nålen','Stenen','Mønten','Alle tre','Magneten trækker i jern og stål. Hvad er nålen lavet af?','Stål','Plast','Træ','Glas']],
  af:{t:'ting i skolens materialekasse',tab:true,rows:[['🪵','træklodser'],['🔩','metalskruer'],['🧶','uldnøgler'],['🪟','glasplader'],['🧱','mursten']]},
  gaade:H('Tænk på materialet og hvad der sker.',[
   [2,'Jeg er vand, der er blevet fast. Varme får mig til at smelte. Hvad er jeg?','Is','Damp','Regn','Sand'],
   [2,'Jeg er blød og suger vand. Hvad er jeg?','Svamp','Sten','Glas','Metal'],
   [3,'Jeg er et skub eller et træk. Hvad er jeg?','En kraft','En lyd','En farve','En smag'],
   [3,'Jeg bremser en bold, der ruller på græs. Hvad er jeg?','Gnidning','Tyngdekraft','Lyd','Magnet'],
   [3,'Sukker blander sig helt ud i vand, så man ikke kan se det. Hvad sker der med sukkeret?','Det opløses','Det fryser','Det størkner','Det flyver'],
   [3,'Smør bliver blødt i varme og hårdt i kulde. Hvad kalder man det?','At smelte og størkne','At synke og flyde','At ruste og knække','At koge og fordampe'],
   [3,'Jeg er et materiale, man kan se igennem. Hvad er jeg?','Glas','Træ','Sten','Pap']]),
  jn:[[2,'Salt opløses i vand.',true],[2,'Sand opløses i vand.',false],[2,'Is er fast, og vand er flydende.',true],[2,'Alle materialer er bløde.',false],
   [3,'Gnidning gør, at ting bremser.',true],[3,'En magnet kan trække i træ.',false],[3,'Når man blander olie og vand, blander de sig helt.',false],[3,'Chokolade smelter, når den bliver varm.',true],[3,'Et skub kan få en stille ting til at bevæge sig.',true],[3,'Tunge ting er altid de hårdeste.',false]],
  sk:['Beskriv et forsøg, du har lavet med materialer. Skriv, hvad du gættede, og hvad der skete.','Jeg har skrevet, hvad jeg gjorde.','Jeg har skrevet mit gæt.','Jeg har skrevet, hvad der skete.']}});

/* ===== Del 10: Redskaber, affald og genbrug, lys og lyd (Basis) · Lys og lyd, og at passe på jorden (Avanceret) ===== */
part({p:10,e:'♻️',skill:'nstof',b3:g=>[[g.oev[0],1,2,9],[g.oev[2],1,2,4]],
 idB:['n1_re',null,'n1_ly','n1_af',null,null,null,null],
 tB:['Opdag: redskaber','Lær ordene: hvad bruger vi det til?','Øv: lys og skygge','Sortér affaldet','Undersøg som en forsker: genbrug','Billeddiagram: affald i en uge','Hav det sjovt: gæt redskabet','Skriv selv: noget at genbruge'],
 tA:['Opdag: lys og lyd','Lær ordene: lyskilde, svinge og høj lyd','Øv: hvordan laves og rejser lyd?','Sortér og sammenlign lys og lyd','Undersøg som en forsker: lyd og skygge','Aflæs tabellen: instrumenter','Hav det sjovt: påstande om lys og lyd','Skriv selv: min undersøgelse af lyd'],
 B:{
  opd:H('Tænk på, hvad redskabet bruges til hjemme eller i skolen.',[
   [1,'🔨|Hvad bruger man en hammer til?','At slå søm i','At klippe papir','At feje gulvet','At måle varme'],
   [1,'✂️|Hvad bruger man en saks til?','At klippe papir','At slå søm i','At grave i jorden','At se langt væk'],
   [1,'🧹|Hvad bruger man en kost til?','At feje gulvet','At save træ','At tegne lige streger','At veje mel'],
   [1,'📏|Hvad bruger man en lineal til?','At måle og tegne lige streger','At klippe','At veje mel og sukker til en kage','At grave'],
   [1,'🔍|Hvad bruger man en lup til?','At se små ting tæt på','At se langt væk','At høre svage lyde bedre','At veje ting'],
   [1,'🔭|Hvad bruger man en kikkert til?','At se ting langt væk','At se små ting tæt på','At måle tid','At veje ting'],
   [1,'⏱️|Hvad bruger man et stopur til?','At tage tid','At måle varme','At veje mel','At feje'],
   [1,'🌡️|Hvad bruger man et termometer til?','At måle, hvor varmt det er','At tage tid','At måle, hvor langt der er','At klippe'],
   [2,'🪚|Hvad bruger man en sav til?','At save træ over','At slå søm i','At skrue skruer i','At feje'],
   [2,'🧭|Hvad bruger man et kompas til?','At finde nord','At måle varme','At se langt væk','At klippe papir'],
   [2,'⚖️|Hvad bruger man en vægt til?','At veje ting','At måle tid','At se langt væk','At klippe papir'],
   [2,'⛏️|Hvad bruger man en spade til?','At grave i jorden','At klippe papir','At slå søm i brædder','At se langt væk']]),
  emo:[['🔨','hammer'],['✂️','saks'],['🧹','kost'],['📏','lineal'],['🔍','lup'],['🔭','kikkert'],['⏱️','stopur'],['🌡️','termometer'],['🪚','sav'],['🧭','kompas'],['⚖️','vægt'],['🪣','spand']],
  def:H('Tænk på, hvad der sker med tingene, når vi er færdige med dem.',[
   [1,'Hvad er et <b>redskab</b>?','Noget, man bruger til at gøre et arbejde','Noget, man tager på, når man skal i skole','Noget, man sover i','Noget, man synger','Tænk på en hammer og en saks. Hvad har man dem til?'],
   [1,'Hvad er <b>affald</b>?','Ting, vi smider ud','Ting, vi spiser','Ting, vi leger med','Ting, vi sover i'],
   [1,'Hvad betyder <b>genbrug</b>?','At bruge noget igen','At smide noget ud','At købe noget nyt','At gemme noget længe'],
   [1,'Hvad betyder <b>sortere</b>?','At lægge ting i grupper','At smide ting ud','At løbe hurtigt','At blande alting sammen'],
   [2,'Hvad er <b>pant</b>?','Penge, man får tilbage for en flaske','Penge, man betaler for at køre med bus','En slags dyr','En slags vind'],
   [2,'Hvad er <b>madaffald</b>?','Rester fra mad, fx bananskræl','Papir og pap','Glas og dåser','Gamle aviser, blade og breve'],
   [2,'Hvad er <b>teknologi</b>?','Ting og ideer, mennesker har lavet for at hjælpe os','Dyr i skoven','Planter i haven','Sten og planter, som vi finder ude i naturen','Tænk på en cykel, en lampe og en telefon.'],
   [2,'Hvad er et <b>værktøj</b>?','Et redskab til at lave noget med','Et stykke tøj til at arbejde i','En plante i haven','En slags mad','Tænk på en hammer og en sav.']]),
  oev:[H('Tænk på, hvor lyset kommer fra, og hvad der står i vejen for det.',[
   [1,'🧍|Hvad er en skygge?','Et sted, hvor lyset ikke kan komme hen','Et billede i et spejl','Et sted, hvor lyset er ekstra stærkt og varmt','En våd plet på jorden'],
   [1,'🔦|Hvordan løber lyset fra en lommelygte?','Lige ud','Rundt om hjørner','I store buer','Baglæns'],
   [1,'🖐️|Du holder hånden foran en lampe. Hvad ser du på væggen?','En skygge af hånden','En regnbue','Et spejl','Ingenting, for lyset går igennem hånden'],
   [1,'🌙|Hvorfor har du ingen skygge i et helt mørkt rum?','Der er intet lys at stå i vejen for','Skyggen er gået ud','Dine øjne kan ikke se noget, der er gråt','Skyggen er blevet hvid'],
   [1,'⚽|Hvilken form har skyggen af en bold på væggen?','Rund','Firkantet','Trekantet','Som en stjerne'],
   [1,'💡|Hvilken af tingene laver selv lys?','En tændt lampe','Et stort vindue','En hvid væg','En blank ske'],
   [1,'😎|Hvad må du aldrig gøre, når solen skinner?','Kigge lige ind i solen','Lege med en bold på græsset','Kigge på din skygge','Tage solhat på','Tænk på, hvad der kan skade dine øjne.'],
   [2,'🌅|Hvornår er din skygge længst?','Om morgenen, når solen står lavt','Midt på dagen, når solen står højt','Når det er overskyet','Når lyset er slukket'],
   [2,'🌞|Hvornår er din skygge kortest?','Midt på dagen, når solen står højest','Tidligt om morgenen','Midt om natten, når månen lyser klart','Lige før solen går ned'],
   [2,'🧸|Du flytter en bamse tættere på lampen. Hvad sker der med skyggen på væggen?','Den bliver større','Den bliver mindre','Den forsvinder','Den får farver'],
   [2,'🧸|Du flytter en bamse tættere på væggen. Hvad sker der med skyggen på væggen?','Den bliver mindre','Den bliver større','Den bliver gul','Den forsvinder'],
   [2,'🌳|Solen skinner på den ene side af et træ. Hvor er skyggen?','På den anden side af træet','På samme side som solen','Oppe i toppen af træets grene','Hele vejen rundt om træet'],
   [2,'🪟|Hvilken ting går lyset lige igennem?','Et klart vindue','En trædør','En lukket æske','En sten'],
   [2,'☁️|Hvorfor er din skygge svag, når det er overskyet?','Skyerne spreder solens lys','Der er for meget lys til skygger','Skyggen sover','Jorden er våd']]),W('n1_10B_o1',N.affald,'Tænk på, hvad tingen er lavet af, og hvilken kasse den hører til.'),W('n1_10B_o2',N.lysLyd,'Tænk på, hvad du ved om lys og lyd.')],
  cats:Q3([['papir',['📰|avis','📄|tegnepapir','✉️|kuvert','📚|gamle ugeblade'],'Hvad skal sorteres som <b>papir</b>?'],['plast',['🧴|plastflaske','🥤|yoghurtbæger','plastpose','plastbakke'],'Hvad skal sorteres som <b>plast</b>?'],['glas og metal',['🫙|syltetøjsglas','🥫|konservesdåse','🍾|vinflaske','🥄|metalske'],'Hvad skal sorteres som <b>glas eller metal</b>?'],['madaffald',['🍌|bananskræl','🍎|æbleskrog','🥔|kartoffelskræl','☕|kaffegrums'],'Hvad skal sorteres som <b>madaffald</b>?']],'Hvordan skal <b>{}</b> sorteres?'),
  exps:[
   ['♻️','Du har et tomt yoghurtbæger. Du kan smide det ud, eller du kan bruge det igen til frø. Hvad er bedst for naturen?','Bruge det igen','Smide det i skoven','Brænde det','Gemme det i fryseren','Du brugte bægeret igen. Hvorfor er det godt?','Der bliver mindre affald','Det bliver mere affald','Bægeret bliver stærkere','Det bliver koldere'],
   ['🔦','Du lyser med en lommelygte på en bog og på et stykke glas i et mørkt rum. Hvad tror du, der sker?','Lyset går igennem glasset, men ikke bogen','Lyset går igennem bogen, men ikke glasset','Lyset går ikke igennem noget','Lyset går kun igennem sten','Glas lukker lyset igennem. Hvad kalder man det?','Gennemsigtigt','Magnetisk','Blødt','Tungt'],
   ['🔊','Du spænder en elastik rundt om en æske, slår på elastikken og lytter. Hvad tror du, du hører?','En lyd','Ingen lyd','Duft','Smag','Elastikken svinger og laver lyd. Hvad sker der, hvis du holder fast i den?','Lyden stopper','Lyden bliver højere','Lyden bliver til lys','Lyden bliver til vand'],
   ['🧰','Du skal skrue en skrue i et bræt. Hvilket redskab vælger du?','Skruetrækker','Målebånd','Kost','Termometer','Skruetrækkeren passer til skruen. Hvorfor vælger man redskab med omtanke?','Så arbejdet bliver nemt og sikkert','Så redskabet bliver pænt','Så man bruger mere tid','Så redskabet kan ligge længere i skuffen']],
  af:{t:'affald i en uge',rows:[['📰','aviser'],['🧴','plastflasker'],['🍌','bananskræller'],['🥫','dåser'],['🫙','glas']]},
  gaade:H('Tænk på redskabet og hvad det bruges til.',[
   [1,'Jeg klipper papir. Hvad er jeg?','Saks','Hammer','Kost','Lup'],
   [1,'Jeg slår søm i. Hvad er jeg?','Hammer','Saks','Spand','Lup'],
   [1,'Jeg fejer gulvet. Hvad er jeg?','Kost','Hammer','Saks','Lineal'],
   [1,'Jeg gør små ting store. Hvad er jeg?','Lup','Kikkert','Hammer','Spand'],
   [2,'Jeg ser langt væk. Hvad er jeg?','Kikkert','Lineal','Kost','Saks'],
   [2,'Jeg viser tiden, og du kan trykke start og stop. Hvad er jeg?','Stopur','Lineal','Saks','Hammer'],
   [2,'Jeg viser, hvor nord er. Hvad er jeg?','Kompas','Hammer','Termometer','Lup']]),
  jn:[[1,'Man bruger en saks til at klippe.',true],[1,'Man fejer med en hammer.',false],[1,'Papir kan sorteres og blive til nyt papir.',true],[1,'Man skal smide affald i naturen.',false],[1,'En lup gør små ting større.',true],
   [2,'Genbrug er godt for naturen.',true],[2,'Batterier hører til i madaffald.',false],[2,'Et termometer måler, hvor varmt det er.',true],[2,'Man må ikke sortere affald.',false],[2,'Glas kan smeltes og blive til nyt glas.',true],[2,'En kikkert får ting langt væk til at se ud, som om de er tæt på.',true]],
  sk:['Find noget, du kan genbruge, fx en æske. Tegn det og skriv, hvad du vil bruge det til.','Jeg har tegnet tingen.','Jeg har skrevet, hvad jeg vil bruge den til.']},
 A:{
  opd:H('Tænk på, hvordan lys og lyd opstår, og hvad de gør.',[
   [2,'☀️|Hvad kalder man noget, der selv laver lys?','En lyskilde','En skygge','En spejling','En tåge'],
   [2,'🔦|Hvad er en lommelygte?','En lyskilde','En lydkilde','En skygge','En magnet'],
   [2,'🔔|Hvad sker der, når man slår på en klokke?','Den svinger og laver lyd','Den laver lys','Den bliver varm uden at svinge','Den bliver blød'],
   [2,'🎸|Hvad sker der, når man trækker i en guitarstreng?','Strengen svinger og laver lyd','Strengen bliver kortere og varm','Strengen laver lys','Strengen forsvinder'],
   [3,'🪞|Hvad sker der med lys, der rammer et spejl?','Det bliver kastet tilbage','Det bliver til lyd','Det bliver suget op af glasset','Det bliver til sne'],
   [3,'🧍|Hvornår får man en skygge?','Når noget står i vejen for lyset','Når man sover','Når man lukker øjnene','Når man står i et helt mørkt rum'],
   [3,'🔊|Hvad bevæger sig fra en lydkilde til dit øre?','Svingninger i luften','Små stykker af støv','Vand','Sne'],
   [3,'⚡|Hvorfor hører vi tordenen efter, at vi har set lynet?','Lyden er langsommere end lyset','Lyden er hurtigere end lyset','Lyden skal først op og vende ved skyerne','Tordenen kommer først'],
   [3,'📣|Hvad sker der med lyden, når man kommer langt væk?','Den bliver svagere','Den bliver højere','Den bliver til lys','Den forsvinder aldrig'],
   [3,'🧤|Hvilket materiale holder lyden godt tilbage?','Tykt stof og skum','Tyndt glas','Metal','En tynd metalplade'],
   [3,'🕶️|Hvorfor har man solbriller på?','De skærmer for for stærkt lys','De gør solen koldere','De gør, at man kan se om natten','De gør lyd højere']]),
  emo:[['💡','elpære'],['🔔','klokke'],['🎸','guitar'],['🥁','tromme'],['🪞','spejl'],['🔦','lommelygte'],['🎧','høretelefoner'],['🎹','klaver']],
  def:H('Tænk på, hvad der sker med lyset eller lyden.',[
   [2,'Hvad betyder <b>svinge</b>?','At bevæge sig frem og tilbage hurtigt','At dreje rundt og rundt på det samme sted','At blive varm','At blive kold'],
   [2,'Hvad er en <b>lydkilde</b>?','Noget, der laver lyd','Noget, der laver lys','Noget, der laver varme','Noget, der laver sne'],
   [2,'Hvad er en <b>lyskilde</b>?','Noget, der laver sit eget lys','Noget, der laver lyd','Noget, der laver sne','Noget, der kaster en lang skygge'],
   [3,'Hvad betyder <b>høj lyd</b>?','Stærk lyd, der kan høres langt væk','En lyd om natten','En svag lyd, som man kun kan høre tæt på','En lyd uden svingninger'],
   [3,'Hvad betyder <b>lys tone</b>?','En tone med hurtige svingninger','En tone med langsomme svingninger','En tone uden lyd','En tone, der er høj i volumen'],
   [3,'Hvad betyder <b>reflektere</b>?','At kaste lys tilbage','At sluge lys','At lade lyset gå igennem','At lukke lyset ude'],
   [3,'Hvad er <b>gennemsigtigt</b>?','Noget, lyset kan gå igennem','Noget, lyset ikke kan gå igennem','Noget, der laver lyd','Noget, der er varmt'],
   [3,'Hvad er et <b>ekko</b>?','Lyd, der kastes tilbage fra en væg','En lyd uden svingninger','Lyd, der er for svag til, at man kan høre den','En slags farve']]),
  oev:[[
   [2,'Hvordan laver man en lyd med en elastik?','Man spænder den og slår på den','Man fryser den','Man varmer den','Man lægger den stille på bordet'],
   [2,'Hvad sker der med en tromme, når man slår på den?','Skindet svinger og laver lyd','Den laver lys','Skindet bliver blødt og smelter','Den bliver kold'],
   [3,'Hvad sker der med lyden, hvis du holder fast i en klokke?','Den stopper','Den bliver højere','Den bliver til lys','Den bliver til vand'],
   [3,'Hvilken lyd er kraftigst?','En brandbil med udrykning','En mus, der piber','En cykel, der ruller forbi','Et blad, der falder'],
   [3,'Hvor kan lyd ikke bevæge sig?','I et tomrum uden luft','I luft','I vand','Gennem en dør af træ'],
   [3,'Hvad kan man gøre for at høre svagere lyde?','Lytte meget tæt på og være helt stille','Tale højt sammen med alle de andre i rummet','Tage høretelefoner af og løbe','Lukke øjnene og klappe'],
   [3,'Hvorfor kan man tale med en ven gennem to dåser og en snor?','Svingningerne går gennem snoren','Snoren laver lys','Dåsen laver lyd','Snoren trækker luften over til dåsen'],
   [3,'Hvad bruges ører til?','At opfange lyd','At opfange lys','At opfange smag','At opfange lugt']],[
   [2,'Hvad sker der med din skygge, når solen går lavt?','Den bliver længere','Den bliver kortere','Den forsvinder','Den bliver blå'],
   [2,'Hvilken ting kan man ikke se igennem?','En trædør','Et glas','En klar plastflaske','Et vindue'],
   [3,'Hvad sker der med skyggen af en bold, når lampen kommer tættere på bolden?','Skyggen bliver større','Skyggen bliver mindre','Skyggen forsvinder','Skyggen bliver rød'],
   [3,'Hvad sker der, når lys rammer et spejl?','Det kastes tilbage','Det bliver til sne','Det bliver til lyd','Det forsvinder'],
   [3,'Hvilket af disse laver sit eget lys?','Solen','Månen','Et spejl','En sten'],
   [3,'Hvorfor kan vi se månen?','Den kaster solens lys tilbage','Den laver sit eget lys','Den er en lampe','Den bliver varmet op af jorden'],
   [3,'Hvad gør en lup med lys?','Samler lyset, så ting ser større ud','Slukker lyset','Spreder lyset, så ting ser mindre ud','Laver mørke'],
   [3,'Hvad sker der med lys, når det går gennem et prisme?','Det deles i farver','Det bliver til lyd','Det forsvinder','Det bliver koldt']]],
  cats:Q3([['lyskilder',['☀️|solen','💡|elpære','🔦|lommelygte','🕯️|stearinlys'],'Hvad er en <b>lyskilde</b>?'],['lydkilder',['🔔|klokke','🥁|tromme','🎸|guitar','🐶|hund'],'Hvad er en <b>lydkilde</b>?'],['gennemsigtige ting',['🪟|vindue','🫙|syltetøjsglas','🥽|dykkerbrille','klar flaske'],'Hvad er <b>gennemsigtigt</b>?'],['ting, der kaster lys tilbage',['🪞|spejl','cykelrefleks','🦺|refleksvest','refleksmærke'],'Hvad er lavet til at <b>kaste lys tilbage</b>?']]),
  exps:[
   ['🔔','Du slår på en skål med en ske og lægger så fingeren på skålen. Hvad tror du, der sker?','Lyden stopper','Lyden bliver højere','Skålen smelter','Lyden bliver til lys','Skålen svinger, når den laver lyd. Hvad sker der, når du holder den?','Svingningerne stopper','Skålen svinger hurtigere','Skålen bliver varm','Skålen laver lys'],
   ['🔦','Du holder en bold mellem en lampe og en væg. Så flytter du bolden tættere på lampen. Hvad sker der med skyggen?','Den bliver større','Den bliver mindre','Den forsvinder','Den bliver gul','Når bolden kommer nær lyset, bliver skyggen stor. Hvad kan du bruge en skygge til?','At vise, hvor lyset kommer fra','At smage','At finde ud af, hvor tung bolden er','At måle varme'],
   ['🎶','Du lægger en hånd over en klokke, slår på den og lytter. Så fjerner du hånden. Hvad tror du, der sker?','Lyden bliver højere, når hånden er væk','Lyden bliver svagere, når hånden er væk','Lyden stopper altid','Lyden bliver til lys','Hånden dæmper svingningerne. Hvorfor er det?','Hånden stopper klokkens bevægelse','Hånden gør klokken meget tungere','Hånden giver varme','Hånden laver lyd'],
   ['🪞','Du lyser med en lommelygte på et spejl i et mørkt rum. Hvad tror du, der sker med lyset?','Det kastes tilbage fra spejlet','Det går igennem spejlet','Det bliver til lyd','Det bliver suget ind i spejlet','Spejlet kaster lyset tilbage. Hvad kan du se på væggen?','En lysplet','En skygge af lyd','Ingenting','En lugt']],
  af:{t:'instrumenter i musiklokalet',tab:true,rows:[['🔔','klokker'],['🥁','trommer'],['🎸','guitarer'],['🎹','klaverer'],['🎷','saxofoner']]},
  gaade:H('Tænk på, hvad det er, og hvad det kan.',[
   [2,'Jeg laver lys. Du kan tænde og slukke for mig. Hvad er jeg?','Lampe','Spejl','Sten','Klokke'],
   [2,'Jeg svinger og laver en lyd, når man slår på mig. Hvad er jeg?','Klokke','Spejl','Lampe','Vindue'],
   [3,'Jeg kaster lyset tilbage, så du kan se dig selv. Hvad er jeg?','Spejl','Vindue','Træ','Klokke'],
   [3,'Jeg opstår, når noget står i vejen for lyset. Hvad er jeg?','Skygge','Lyd','Regnbue','Lys'],
   [3,'Jeg er en lyd, der kastes tilbage fra en væg. Hvad er jeg?','Ekko','Lys','Skygge','Damp'],
   [3,'Jeg gør, at flasker kan blive til nye flasker. Hvad er jeg?','Genbrug','Spild','Affald','Støj'],
   [3,'Jeg er noget, man kan sende gennem en snor mellem to dåser. Hvad er jeg?','Lyd','Lys','Varme','Vand']]),
  jn:[[2,'Solen er en lyskilde.',true],[2,'Månen laver sit eget lys.',false],[2,'Lyd laves af svingninger.',true],[2,'Lys kan gå igennem en trædør.',false],
   [3,'Lyd kan bevæge sig gennem luft, vand og faste ting.',true],[3,'Lyd kan bevæge sig i et tomrum.',false],[3,'Lyset er hurtigere end lyden.',true],[3,'En skygge opstår, når noget står i vejen for lyset.',true],[3,'Et spejl laver sit eget lys.',false],[3,'Genbrug kan spare på jordens ressourcer.',true]],
  sk:['Undersøg lyd. Vælg tre ting, der laver lyd. Skriv, hvordan du får dem til at lave lyd, og om lyden er høj eller lav.','Jeg har skrevet tre ting.','Jeg har skrevet, hvordan jeg lavede lyden.','Jeg har skrevet, om lyden er høj eller lav.']}});

TF.regHaefte(PB,PA,{sid:'nat',grade:1,old:'ng1',id:'ng1',prefix:'n1',title:'1. klasse',temaB:'Dyr og planter, kroppen, vejret og stoffer',temaA:'Levende ting, vejret, materialer, lys og lyd'});
TF.NH[1]={B:PB,A:PA};
})();

/* Tusindfryd: Læsning 1. klasse som hæfte (Basis og Avanceret), 10 dele á 8 sider.
   Rytme i hver del: Tekst 1 · Læs ordene hurtigt · Ordforråd · Tekst 2 · Læs mellem linjerne · Læsestrategier · Hav det sjovt · Skriv selv.
   Basis følger Fælles Mål for 1. kl. (lydrette og hyppige ord, korte sætninger, små tekster). Avanceret svarer til Year 1 reading og er sværere
   (længere tekster, mellem linjerne, ordforråd i sammenhæng, rækkefølge, hovedperson og problem, fagtekst). Alt indhold er selvskrevet. */
(function(){
const TF=(typeof window!=='undefined'?window:globalThis).TF;
const {pick,sample,shuffle,q,uniq}=TF,G=TF.LGEN,pe=G.pe;
const mk=(nm,f)=>{Object.defineProperty(f,'name',{value:nm});return f};
const mc=(prompt,ans,wr,count,o={})=>{const w=uniq(wr.map(String)).filter(x=>x!==String(ans));const n=Math.min(count,w.length+1);return q.mc(prompt,ans,sample(w,n-1),Object.assign({},o,{count:n}))};
const cnt=L=>L===1?2:L===2?3:4;
const rd=t=>`<p>${t}</p>`;
const lw=w=>`<b class="laesord">${w}</b>`;
const wrapG=(nm,f,h,skill)=>mk(nm,(L,t,s)=>{const x=f(L,t,s);if(!x.hint)x.hint=h;x.skill=skill||x.skill||'lafk';return x});
/* Opgavetype ud fra en bank: [niveau, …]; niveau ≤ L, oftest præcis L */
const fromBank=(nm,bank,f)=>mk(nm,L=>{const pool=bank.filter(i=>i[0]<=L),top=pool.filter(i=>i[0]===L);return f(pick(top.length&&Math.random()<.65?top:pool),L)});

/* ---------- Læs ordene (lafk): læses aldrig op ---------- */
const oB=wrapG('l1_ordBillede',G.ordBillede,'Læs ordet bogstav for bogstav. Sig det langsomt. Hvad ser du for dig?');
const bO=wrapG('l1_billedOrd',G.billedOrd,'Se på billedet, og sig ordet. Læs så hvert ord langsomt. Hvilket begynder og slutter ens?');
const jN=wrapG('l1_jaNej',G.jaNej,'Læs ordet langsomt. Sig, hvad billedet viser. Er det de samme ord?');
const fF=wrapG('l1_farveform',G.farveform,'Læs først farven, så formen. Find billedet, der har begge dele.');
const sJ=wrapG('l1_saetJaNej',G.saetJaNej,'Læs hele sætningen. Se så på billedet. Passer de sammen?','lfor');

const SAME=[
[1,['hus','hun','hud','hur']],[1,['kat','kar','kam','kan']],[1,['bil','bid','bin','bit']],[1,['sol','sul','sal','søl']],[1,['dag','dug','dig','dog']],[1,['fod','fed','fad','fyd']],
[1,['tog','tag','tug','tig']],[1,['bog','bag','big','bug']],[1,['ven','vin','van','vun']],[1,['mus','mas','mis','møs']],[1,['bus','bos','bis','bas']],[1,['kop','kap','kup','kip']],
[2,['skole','skolen','skoler','skale']],[2,['banan','bonan','banen','banon']],[2,['cykel','cykle','sykel','cyker']],[2,['kage','kager','kagen','kave']],[2,['blomst','blomt','blomsk','bromst']],
[2,['hjerte','hjærte','hjerde','hjerne']],[2,['stjerne','stjenne','stjerre','stjerme']],[2,['bamse','bomse','bamle','tamse']],[2,['lampe','lamse','lompe','tampe']],[2,['fugl','fugt','fogl','figl']],
[3,['elefant','elefent','eleflant','elefanr']],[3,['sommerfugl','sommerfogl','sommerfugt','somerfugl']],[3,['kartoffel','kartofel','kartoffal','kartoffeln']],[3,['flyvemaskine','flyvemasgine','flyvemaskene','flyvmaskine']],
[3,['chokolade','chokolede','sjokolade','chokalade']],[3,['legeplads','legeplats','lejeplads','legepladt']],[3,['fødselsdag','fødselsdac','fødselsdang','fodselsdag']],[3,['regnfrakke','regnfrokke','rengfrakke','regnfrakkr']],
];
const sameSet=L=>pick(SAME.filter(x=>x[0]===Math.min(L,3)))[1];
const sammeOrd=mk('l1_sammeOrd',L=>{const s=sameSet(L),a=L===1?pick(s.slice(0,2)):s[0];
  return mc(`Se godt efter. Hvilket ord er helt det samme som ${lw(a)}?`,a,s,cnt(L)+(L===1?1:0),{skill:'lafk',noRead:true,hint:'Læs hvert ord langsomt. Se på første bogstav, så på sidste bogstav.',explain:`Der står ${a}.`})});
const POS=['Det første ord','Det andet ord','Det tredje ord','Det fjerde ord'];
const skiller=mk('l1_skiller',L=>{const s=sameSet(L),a=s[0],b=pick(s.filter(x=>x!==a)),i=Math.floor(Math.random()*4),row=[0,1,2,3].map(j=>j===i?b:a);
  return mc('Tre af ordene er ens. Hvilket ord er et andet?',POS[i],POS,cnt(L)+(L===1?1:0),{skill:'lafk',noRead:true,visual:`<div class="laesrk">${row.map(lw).join('  ')}</div>`,hint:'Læs ordene ét for ét, og sammenlign dem med det første. Hvilket er ikke helt det samme?',explain:`Der står ${b} dér, de andre er ${a}.`})});

/* Sætninger og billeder: [niveau, sætning, billede]. Hvert billede bruges kun én gang. */
const SB=[
[1,'Fisken svømmer.','🐟'],[1,'Fuglen synger.','🐦'],[1,'Bilen kører.','🚗'],[1,'Toget kører.','🚂'],[1,'Bien flyver.','🐝'],[1,'Bananen er gul.','🍌'],[1,'Hesten løber.','🐴'],[1,'Frøen hopper.','🐸'],
[1,'Isen er kold.','🍦'],[1,'Det sner.','❄️'],[1,'Solen skinner.','☀️'],[1,'Det regner.','🌧️'],[1,'Jeg har en bog.','📖'],[1,'Der er tre æbler.','🍎🍎🍎'],[1,'Musen spiser ost.','🧀'],[1,'Koen siger muh.','🐮'],
[2,'Bamsen sidder på en stol.','🧸'],[2,'Pigen cykler hjem.','🚲'],[2,'Drengen sparker til bolden.','⚽'],[2,'Ællingen svømmer i søen.','🦆'],[2,'Mor bager en kage.','🎂'],[2,'Barnet har en rød ballon.','🎈'],
[2,'Vi plukker jordbær.','🍓'],[2,'Skildpadden går langsomt.','🐢'],[2,'Edderkoppen spinder et net.','🕷️'],[2,'Et fly letter fra jorden.','✈️'],[2,'Månen skinner om natten.','🌙'],[2,'Sommerfuglen sidder på en blomst.','🦋'],
[3,'Brandmanden kører i en rød bil med sirene.','🚒'],[3,'Pingvinen går på isen og fryser ikke.','🐧'],[3,'Pigen klipper papir med en saks.','✂️'],[3,'Pigen spiller på sit klaver.','🎹'],
[3,'Kaktussen vokser i den varme ørken.','🌵'],[3,'Giraffen strækker halsen op efter bladene.','🦒'],[3,'Astronauten flyver ud i rummet.','🚀'],[3,'Regnbuen står over marken.','🌈'],
];
const saetBillede=mk('l1_saetBillede',L=>{const a=pick(SB.filter(x=>x[0]===Math.min(L,3))),o=sample(SB.filter(x=>x[2]!==a[2]&&x[0]<=Math.max(L,2)),4).map(x=>x[2]);
  return mc(`Læs sætningen. Hvilket billede passer? ${lw(a[1])}`,pe(a[2]),o.map(pe),cnt(L)+(L===1?1:0),{skill:'lafk',noRead:true,art:true,hint:'Læs sætningen langsomt, ét ord ad gangen. Se så på billederne, og vælg det, der passer til alle ordene.'})});

const SY=[['kat',1],['hund',1],['bil',1],['bog',1],['blomst',1],['banan',2],['skole',2],['cykel',2],['æble',2],['lampe',2],['tiger',2],['sommer',2],['elefant',3],['kartoffel',3],['telefon',3],['paraply',3],['kænguru',3],['sommerfugl',3],
['fødselsdag',3],['appelsin',3],['gulerod',3],['edderkop',3],['legeplads',3],['dinosaur',3],['chokolade',4],['krokodille',4],['helikopter',4],['bibliotek',4],['fodboldspiller',4],['cykelhjelm',3]];
const stavelser=mk('l1_stavelser',L=>{const a=pick(SY.filter(x=>L>=3||x[1]<=3));
  return mc(`Læs ordet langsomt: ${lw(a[0])}. Klap ordet. Hvor mange stavelser har det?`,a[1],[1,2,3,4].filter(x=>x!==a[1]),3,{skill:'lafk',noRead:true,hint:'Sig ordet i små stykker og klap for hvert stykke. Tæl klapperne.',explain:`${a[0]} har ${a[1]} stavelser.`})});

const LO=[[1,'solbrille','🕶️'],[1,'regnbue','🌈'],[1,'sneman','⛄'],[1,'fodbold','⚽'],[1,'brandbil','🚒'],[1,'skolebus','🚌'],[1,'solsikke','🌻'],[1,'jordbær','🍓'],
[2,'flyvemaskine','✈️'],[2,'lommelygte','🔦'],[2,'postkasse','📮'],[2,'cykelhjelm','⛑️'],[2,'sommerfugl','🦋'],[2,'tordenvejr','⛈️'],[2,'fødselsdagskage','🎂'],[2,'ishockey','🏒'],[2,'badebukser','🩳'],[2,'snefnug','🌨️'],
[3,'rumraket','🚀'],[3,'skildpadde','🐢'],[3,'badekar','🛁'],[3,'tandlæge','🦷'],[3,'dinosaurus','🦖'],[3,'bogreol','📚'],[3,'sovepose','🛌']];
const langtOrd=mk('l1_langtOrd',L=>{const a=pick(LO.filter(x=>x[0]===Math.min(L,3))),o=sample(LO.filter(x=>x[2]!==a[2]),4).map(x=>x[2]);
  return mc(`Læs det lange ord: ${lw(a[1])}. Hvilket billede passer?`,pe(a[2]),o.map(pe),cnt(L)+(L===1?1:0),{skill:'lafk',noRead:true,art:true,hint:'Del ordet i to små ord. Læs hver del for sig, og læs så begge dele sammen.'})});

const DL=[[1,'sol','brille'],[1,'regn','bue'],[1,'sne','mand'],[1,'fod','bold'],[1,'brand','bil'],[1,'hånd','bold'],[1,'børne','have'],[1,'sol','hat'],
[2,'cykel','hjelm'],[2,'tand','børste'],[2,'lomme','lygte'],[2,'post','kasse'],[2,'bade','bukser'],[2,'sne','fnug'],[2,'fødsels','dag'],[2,'spise','bord'],
[3,'mad','pakke'],[3,'skole','taske'],[3,'regn','frakke'],[3,'vand','pyt'],[3,'bog','hylde'],[3,'sove','pose'],[3,'lege','plads'],[3,'sommer','fugl']];
const ordDele=mk('l1_ordDele',L=>{const a=pick(DL.filter(x=>x[0]===Math.min(L,3))),r=`${a[1]} + ${a[2]}`,bs=sample(DL.filter(x=>x!==a),6),w=[];
  bs.forEach((b,i)=>{const s=i%2?`${a[1]} + ${b[2]}`:`${b[1]} + ${a[2]}`;if(s!==r)w.push(s)});
  return mc(`Hvilke to ord er ${lw(a[1]+a[2])} lavet af?`,r,w,cnt(L)+(L===1?1:0),{skill:'lord',noRead:true,hint:'Læs det lange ord, og find stedet, hvor du kan dele det i to ord, der giver mening hver for sig.'})});

const RIM=[[1,'mus','hus',['kat','sol','bil']],[1,'kat','hat',['hund','bog','fisk']],[1,'sol','stol',['kat','hus','mus']],[1,'ko','sko',['hat','bil','sol']],[1,'ske','te',['hat','mus','bog']],[1,'ben','sten',['kat','bil','hus']],
[1,'bil','smil',['mus','tog','hat']],[1,'bog','krog',['hus','sol','fisk']],
[2,'bage','tage',['kage','stol','bold']],[2,'måne','låne',['sol','stjerne','bamse']],[2,'lampe','rampe',['hjerte','banan','kage']],[2,'natten','katten',['dagen','stjernen','månen']],[2,'hjerte','smerte',['blomst','skole','cykel']],
[2,'sommer','kommer',['vinter','forår','efterår']],[2,'tasken','flasken',['bogen','skolen','hatten']],[2,'regn','tegn',['sne','vind','sol']],
[3,'kasse','tasse',['kage','kopper','flaske']],[3,'stjerne','gerne',['måne','planet','solen']],[3,'ugle','kugle',['ulven','dyret','natten']],[3,'slange','stange',['skildpadde','krokodille','edderkop']],[3,'bolle','rolle',['banan','skole','kage']],[3,'hylde','fylde',['bogen','stolen','sofaen']]];
const rim=mk('l1_rim',L=>{const a=pick(RIM.filter(x=>x[0]===Math.min(L,3)));
  return mc(`Hvilket ord rimer på ${lw(a[1])}?`,a[2],a[3],cnt(L)+(L===1?1:0),{skill:'lafk',noRead:true,hint:'Sig begge ord højt. Lyder enden af dem ens?',explain:`${a[1]} og ${a[2]} rimer.`})});

/* ---------- Ordforråd (lord) ---------- */
const mark=(t,w)=>TF.LAES.mark(t,w);
const OBX=(nm,bank,n4)=>fromBank(nm,bank,(i,L)=>mc(`Hvad betyder ${lw(i[1])} her?`,i[3],[i[4],i[5],i[6]],n4?4:(L<2?3:4),{skill:'lord',reading:rd(mark(i[2],i[1])),rtype:'o',word:i[1],hint:'Læs hele sætningen igen. Hvilken forklaring passer til resten af sætningen?'}));
const OB=[
[1,'glad','Mia er glad for sin nye bold.','I godt humør','Meget træt','Lidt bange','Rigtig sulten'],
[1,'sulten','Ida er sulten og vil have mad.','Har lyst til mad','Har lyst til søvn','Har lyst til leg','Har lyst til sang'],
[1,'træt','Mads er træt og gaber højt.','Har brug for søvn','Har brug for mad','Har brug for leg','Har brug for hjælp'],
[1,'bange','Katten er bange for tordenvejret.','Ræd for noget','Glad for noget','Sur over noget','Træt af noget'],
[1,'hurtig','Geparden er hurtig.','Løber meget stærkt','Sover meget længe','Spiser meget mad','Hopper meget højt'],
[1,'gemme','Liv vil gemme sin skat i haven.','Skjule det for andre','Vise det til andre','Spise det op igen','Smide det i skraldet'],
[1,'tom','Kassen er helt tom.','Der er ikke noget i','Der er mange ting i','Der er noget varmt i','Der er en kat i'],
[1,'kigge','Ali vil kigge ud af vinduet.','Se på noget','Høre på noget','Lugte til noget','Smage på noget'],
[1,'grinede','Vi grinede højt af den sjove film.','Lo','Græd','Råbte','Sang'],
[1,'bage','Mor vil bage boller i ovnen.','Lave mad i ovnen','Vaske tøj i ovnen','Tegne i ovnen','Sove i ovnen'],
[1,'hoppe','Frøen kan hoppe langt.','Springe op fra jorden','Ligge helt stille','Spise sin mad','Sove i sengen'],
[1,'ven','Sam er min bedste ven.','En, man holder af','En, man ikke kender','En, man er sur på','En, man aldrig ser'],
[2,'Skynd dig','Skynd dig, ellers kommer vi for sent!','Gør det hurtigt','Gør det langsomt','Gør det stille','Gør det forkert'],
[2,'modig','Rasmus var modig og hoppede i vandet.','Tør godt gøre det','Tør slet ikke gøre det','Er meget sulten nu','Har lyst til at sove'],
[2,'Pludselig','Pludselig lød der et højt bump.','Helt uventet','Helt stille','Meget langsomt','Meget sjældent'],
[2,'nysgerrig','Katten er nysgerrig og kigger i alle skabene.','Vil gerne vide mere','Er meget søvnig','Er rigtig sur','Er helt rolig'],
[2,'værelse','Ida rydder op på sit værelse.','Et rum i et hus','En bil på en vej','Et dyr i en skov','En mark med korn'],
[2,'rolig','Hunden var rolig og lå helt stille.','Uden uro og larm','Meget vred og høj','Fuld af energi','Meget sulten og sur'],
[2,'pakke','Mor vil pakke gaven ind i papir.','Lægge ind i noget','Tage ud af noget','Gå i stykker med noget','Male med noget'],
[2,'smuk','Blomsten er smuk og dufter dejligt.','Dejlig at se på','Svær at finde','Farlig at røre','Tung at løfte'],
[2,'fryser','Jeg fryser, når det er vinter og sne.','Har det meget koldt','Har det meget varmt','Har det meget travlt','Har det meget sjovt'],
[2,'lede','Alle hjælper med at lede efter nøglen.','Søge efter noget','Gemme noget','Købe noget','Male noget'],
[2,'besøge','I weekenden vil vi besøge farmor.','Gå hen til nogen','Gå væk fra nogen','Gemme sig for nogen','Hoppe over nogen'],
[3,'forsigtig','Vær forsigtig, når du bærer glasset.','Passe godt på','Løbe hurtigt','Gøre det i en fart','Råbe højt'],
[3,'sjælden','En sne i juli er sjælden.','Noget, der næsten aldrig sker','Noget, der sker hver dag','Noget, der er meget stort','Noget, der er meget gammelt'],
[3,'forskrækket','Hunden blev forskrækket af den høje lyd.','Blev bange et øjeblik','Blev meget glad','Blev meget sulten','Blev meget træt'],
[3,'udmattet','Efter løbet var Sofie helt udmattet.','Meget, meget træt','Meget, meget glad','Meget, meget sulten','Meget, meget vred'],
[3,'tøvede','Han tøvede ved kanten og turde ikke hoppe.','Ventede, fordi han var usikker','Sprang uden at tænke','Løb hurtigt væk','Grinede meget højt'],
[3,'stolt','Noah er stolt af sin tegning.','Glad for noget, man har lavet','Bange for noget, man har set','Sur over noget, man har fået','Træt af noget, man har gjort'],
[3,'hvisker','Hun hvisker, så ingen andre kan høre det.','Taler meget lavt','Taler meget højt','Synger en sang','Råber til nogen'],
[3,'rejse','Vi skal rejse til Spanien i sommer.','Tage langt væk','Blive hjemme længe','Gå i seng tidligt','Tegne et kort'],
];
const OBA=[
[2,'spændt','Noah var så spændt, at han ikke kunne sove aftenen før turen.','Fuld af forventning','Fuld af vrede','Fuld af sult','Fuld af kulde'],
[2,'usikker','Lisa var usikker på, om hun kunne cykle uden støttehjul.','Ikke helt sikker','Helt sikker','Meget vred','Meget træt'],
[2,'tålmodig','Far var tålmodig og ventede, mens Sofus fandt sine sko.','Kan vente roligt','Giver op med det samme','Bliver hurtigt vred','Går sin vej'],
[2,'opdagede','Pludselig opdagede Alma en lille dør i muren.','Så noget for første gang','Malede noget om','Byggede noget nyt','Smed noget væk'],
[2,'besluttede','Klassen besluttede at lave en kage til læreren.','Bestemte sig for noget','Glemte noget helt','Spiste noget op','Ledte efter noget'],
[2,'forklarede','Læreren forklarede, hvordan man regner plus.','Fortalte hvordan noget virker','Gemte noget væk','Legede med noget','Smagte på noget'],
[2,'forsvandt','Solen forsvandt bag en stor sky.','Kunne ikke ses mere','Blev meget større','Blev meget varmere','Kom tættere på'],
[2,'trøstede','Mia trøstede sin lillebror, da han faldt.','Hjalp en, der var ked af det','Lo af en, der var ked af det','Gik fra en, der var ked af det','Skældte ud på en, der var ked af det'],
[2,'bekymret','Mor så bekymret ud, fordi Ali var sent hjemme.','Urolig for noget','Glad for noget','Stolt af noget','Træt af noget'],
[2,'nøjes','Vi må nøjes med en enkelt is i dag.','Tage lidt og ikke mere','Tage alt, hvad man vil','Slet ikke tage noget','Give det hele væk'],
[3,'ihærdig','Selma er ihærdig og øver sig hver eneste dag.','Giver ikke op','Holder pause hele tiden','Glemmer alt hurtigt','Er ligeglad med alt'],
[3,'forvirret','Efter den lange tur var Kim forvirret og vidste ikke, hvor han var.','Rodet i hovedet','Meget sulten','Ret tilfreds','Ganske stolt'],
[3,'rigelig','Der er rigelig med mad til alle gæsterne.','Mere end nok','Alt for lidt','Slet ikke nok','Kun lige nok'],
[3,'nedtrykt','Oskar er nedtrykt, fordi hans ven flyttede.','Ked af det og trist','Glad og fuld af energi','Sur og meget vred','Bange og meget forsigtig'],
[3,'sammenligne','Vi vil sammenligne de to hunde. Den ene er stor, den anden er lille.','Se, hvad der er ens og forskelligt','Tælle, hvor mange der er','Vaske dem begge to','Gætte, hvad de hedder'],
[3,'bemærkede','Ingen bemærkede, at Noor havde fået ny frisure.','Lagde mærke til noget','Glemte at sige noget','Ønskede sig noget','Ændrede på noget'],
[3,'oplevelse','Turen til dyrehaven var en dejlig oplevelse.','Noget, man er med til','Noget, man køber i en kiosk','Noget, man bygger af klodser','Noget, man skriver i en bog'],
[3,'opfinder','En opfinder finder på nye ting, fx en robot, der støvsuger.','Én, der finder på noget nyt','Én, der sælger gamle ting','Én, der rydder op i huse','Én, der kører en bus'],
[3,'gentage','Læreren bad Yusuf om at gentage sætningen.','Sige noget en gang til','Skrive noget helt nyt','Slette noget fra tavlen','Tegne noget andet'],
[3,'smugle','Ingen måtte smugle slik ind i biografen.','Tage med i hemmelighed','Give væk til alle','Købe i en butik','Spise med det samme'],
[3,'skifte','Ida vil skifte sin hue ud med en varm én.','Tage noget andet i stedet','Tage noget ekstra på','Tage alt af','Tage noget i stykker'],
[3,'skænkede','Mormor skænkede saft op i glassene.','Hældte noget i et glas','Tørrede glassene af','Købte nye glas','Gemte glassene væk'],
[3,'uvejr','Det blev uvejr, og vinden rev i træerne.','Meget dårligt vejr','Meget varmt vejr','Meget stille vejr','Meget lyst vejr'],
[3,'rastløse','Efter tre timer i bilen var børnene rastløse.','Kunne ikke sidde stille','Havde det helt roligt','Var faldet i søvn','Spiste deres mad'],
[3,'tålmodighed','Det kræver tålmodighed at vente på, at frøet bliver til en plante.','At kunne vente uden at blive utålmodig','At kunne løbe meget hurtigt','At kunne læse meget højt','At kunne tegne meget flot'],
];
const hbQ=OBX('l1_ordBet',OB),hbA=OBX('l1_ordBetA',OBA,true);
/* Hvilket ord passer? */
const HF=[
[1,'Katten drikker _.','mælk','sten','bil','sko'],[1,'Jeg har sko på mine _.','fødder','øjne','ører','hænder'],[1,'Solen _ om dagen.','skinner','sover','kører','synger'],
[1,'Fuglen kan _.','flyve','køre','bage','læse'],[1,'Vi spiser suppe med en _.','ske','sok','bog','stol'],[1,'Om natten sover vi i vores _.','seng','bil','hat','bold'],
[1,'Hunden siger _.','vuf','mjav','muh','kykkeliky'],[1,'Jeg tager en jakke på, fordi det er _.','koldt','varmt','sjovt','blåt'],[1,'Mor skærer brødet med en _.','kniv','sko','hat','bold'],
[1,'Barnet drikker saft af et _.','glas','hus','tog','ur'],[1,'Vi børster tænderne med en _.','tandbørste','sko','paraply','kniv'],[1,'Bilen har fire _.','hjul','ben','vinger','arme'],
[1,'En hund har fire _.','ben','hjul','vinger','hænder'],[1,'Kaninen elsker at spise _.','gulerødder','sten','sæbe','sand'],
[2,'Hun tager en _ på, fordi det regner.','regnjakke','badedragt','solhat','sandal'],[2,'Jeg bruger en _ til at klippe papir.','saks','ske','gaffel','paraply'],[2,'Piloten _ flyet over havet.','styrer','spiser','maler','sover'],
[2,'Bageren _ brød hver morgen.','bager','maler','synger','fejer'],[2,'Vi _ snemænd, når der er sne.','bygger','spiser','kører','sover'],[2,'Fisken har _ og kan svømme.','finner','vinger','hjul','horn'],
[2,'Jeg læser en spændende _ før sengetid.','bog','sten','sko','kage'],[2,'Tandlægen kigger på mine _.','tænder','sko','briller','hænder'],[2,'Brandmanden slukker _ med vand.','ilden','bogen','kagen','cyklen'],
[2,'Bien kan _, hvis man generer den.','stikke','synge','bage','tegne'],[2,'Mormor _ en trøje med garn og strikkepinde.','strikker','spiser','cykler','svømmer'],[2,'Vi går på biblioteket for at låne _.','bøger','sko','kager','balloner'],
[2,'Når man er syg, går man til _.','lægen','bageren','slagteren','biografen'],
[3,'Han var så _, at han slet ikke kunne sidde stille.','urolig','rolig','stille','træt'],[3,'Det var en _ aften, så vi kunne se mange stjerner.','klar','tåget','regnfuld','skyet'],
[3,'Tom blev _, da han så den store hund komme løbende.','forskrækket','tilfreds','træt','stolt'],[3,'Kokken _ i suppen, så den ikke brændte på.','rørte','sov','sang','malede'],
[3,'Det er farligt at gå ud på _ is.','tynd','tyk','varm','blød'],[3,'Vi bor på landet og har både køer og _.','grise','krokodiller','pingviner','løver'],
[3,'Efter regnen kom der en smuk _ på himlen.','regnbue','snemand','drage','rumraket'],[3,'Han tog sin _ med på hytten, så han kunne se i mørket.','lommelygte','badebold','paraply','cykelhjelm'],
[3,'Nede ved siden af bor min _. Hun er min mors mor.','mormor','farfar','tante','onkel'],[3,'Det bliver mørkt klokken fem, for det er _.','vinter','sommer','forår','juli'],
];
const HFA=[
[2,'Hun _ sig under dynen, fordi hun var bange.','gemte','vaskede','hoppede','bagte'],[2,'Det var så _ i huset, at man kunne høre en knappenål falde.','stille','larmende','varmt','gult'],
[2,'Han var _ for at se, hvad der var i pakken.','nysgerrig','ligeglad','sulten','døv'],[2,'Isen _ og blev til vand, da solen skinnede.','smeltede','sprang','faldt','sov'],
[2,'Regnormen graver gange, så der kommer _ ned til rødderne.','luft','sne','glas','is'],[2,'Planter skal have vand og lys for at kunne _.','vokse','synge','løbe','tegne'],
[2,'Fuglen byggede en _ af grene og strå.','rede','bro','skål','stige'],[2,'Badet var så _, at Tuva måtte lade koldt vand løbe til.','varmt','tørt','blåt','stille'],
[2,'Efter en lang dag med leg faldt børnene hurtigt i _.','søvn','sne','skole','bad'],[2,'Bageren _ dejen, så den blev glat og blød.','ælter','svømmer','maler','kører'],
[2,'Kaptajnen _ skibet roligt gennem stormen.','styrede','tegnede','bagte','strikkede'],[2,'Fordi vejen var glat, kørte bilerne _.','langsomt','højt','gult','sødt'],
[3,'Mor sagde: »Jeg er så _! Nu har jeg ikke sovet i to nætter.«','udmattet','nysgerrig','stolt','overrasket'],[3,'Hun tøvede, men til sidst _ hun at springe.','turde','glemte','smagte','tegnede'],
[3,'Fårene gik rundt på marken og _ græs.','åd','bagte','kørte','tegnede'],[3,'Hun fandt en gammel _ på loftet, fuld af breve.','kuffert','kage','paraply','svamp'],
[3,'Bjørnen sover hele vinteren i sit _.','hi','bad','sofa','kasse'],[3,'Byen var så _, at man næsten ikke kunne komme forbi på fortovet.','overfyldt','tom','blå','stille'],
[3,'Efter at have løbet hele dagen var vi _ og faldt om i sengen.','trætte','kolde','blå','rolige'],[3,'Fordi læreren er _, forklarer hun tingene én ad gangen.','tålmodig','vred','sur','bange'],
[3,'Hun er så _, at hun altid hjælper de andre.','hjælpsom','doven','sur','bange'],[3,'Efter det lange løb fik de en _ i form af en medalje.','belønning','regning','lektie','stemme'],
[3,'Lyset gik ud, så hele huset var _.','mørkt','lyst','højt','sødt'],[3,'Mor bad mig kigge i køleskabet efter _.','mælk','sand','sne','sten'],
[3,'Han var ikke bange, men helt _, fordi han ikke ville gøre noget forkert.','forsigtig','fræk','sulten','kold'],[3,'Skolen skal være en tryg _, hvor alle har det godt.','plads','sky','kage','sko'],
];
const hfQ=(nm,bank,four)=>fromBank(nm,bank,(i,L)=>mc(`Hvilket ord passer ind? <i>${i[1].replace('_','<span class="gap">?</span>')}</i>`,i[2],[i[3],i[4],i[5]],four?4:(L<2?3:4),{skill:'lord',hint:'Læs hele sætningen med hvert ord i hullet. Hvilket giver mening?',explain:`${i[1].replace('_',i[2])}`}));
const hf=hfQ('l1_findOrd',HF),hfA=hfQ('l1_findOrdA',HFA,true);
/* Modsatte og beslægtede ord */
const MO=[[1,'stor','lille',['grøn','tyk','hurtig']],[1,'varm','kold',['våd','blød','sød']],[1,'op','ned',['ud','ind','hen']],[1,'åben','lukket',['stor','blød','sur']],[1,'tung','let',['høj','tyk','kold']],
[1,'glad','ked',['sur','søvnig','sulten']],[1,'dag','nat',['sol','måne','tid']],[1,'tør','våd',['kold','kort','sur']],[1,'lang','kort',['tung','stor','smal']],[1,'høj','lav',['tyk','kort','tung']],
[2,'ny','gammel',['stor','tyk','våd']],[2,'fuld','tom',['våd','tyk','sur']],[2,'sød','sur',['lang','kold','blød']],[2,'blød','hård',['varm','våd','sød']],[2,'tyk','tynd',['tung','kort','lav']],
[2,'ren','beskidt',['våd','kold','sød']],[2,'sen','tidlig',['kort','lav','langsom']],[2,'første','sidste',['store','korte','mange']],[2,'mange','få',['nye','tunge','varme']],[2,'hurtig','langsom',['lille','åben','varm']],
[3,'modig','fej',['stærk','stor','høj']],[3,'rolig','urolig',['stille','kold','sød']],[3,'sjælden','almindelig',['smuk','dyr','kold']],[3,'billig','dyr',['gammel','stor','våd']],[3,'begynde','slutte',['skrive','synge','tegne']],[3,'ankomme','forlade',['komme','rejse','køre']]];
const modsat=fromBank('l1_modsat',MO,(i,L)=>mc(`Hvad er det modsatte af ${lw(i[1])}?`,i[2],i[3],cnt(L)+1,{skill:'lord',hint:'Tænk på noget, der er helt anderledes end ordet. Hvilket ord ville du bruge som det modsatte?'}));
const SYN=[[2,'glad','fornøjet',['sur','ked','træt']],[2,'bange','ræd',['sulten','stolt','vred']],[2,'smuk','køn',['grim','lille','kold']],[2,'stor','kæmpe',['lille','tynd','kort']],[2,'lille','bitte',['stor','tung','høj']],
[2,'grine','le',['græde','sove','råbe']],[2,'kigge','se',['høre','tale','spise']],[2,'hus','bolig',['bil','have','mark']],[2,'begynde','starte',['stoppe','slutte','vente']],[2,'ofte','tit',['aldrig','sjældent','nogen gange']],
[3,'vred','gal',['glad','træt','sulten']],[3,'træt','udmattet',['frisk','rolig','kold']],[3,'råbe','skrige',['hviske','synge','tale stille']],[3,'gå','vandre',['løbe','stå','ligge']],[3,'hurtig','rask',['sløv','stille','langsom']],
[3,'sund','rask',['syg','svag','kold']],[3,'alene','ensom',['sammen','glad','stor']],[3,'rejse','tage på tur',['blive hjemme','sove længe','spise brød']],[3,'finde','opdage',['miste','glemme','gemme']],[3,'sur','vred',['glad','sød','tør']]];
const syn=fromBank('l1_syn',SYN,(i,L)=>mc(`Hvilket ord betyder næsten det samme som ${lw(i[1])}?`,i[2],i[3],4,{skill:'lord',hint:'Sig begge ord i en sætning. Betyder de næsten det samme?'}));
/* Hvad hører sammen? */
const CAT={dyr:['hund','kat','hest','ko','gris','får','and'],frugt:['æble','pære','banan','drue','appelsin','kirsebær'],tøj:['trøje','bukser','sok','hue','jakke','handske'],farver:['rød','blå','grøn','gul','lilla','orange'],
køretøjer:['bil','bus','tog','cykel','fly','båd'],legetøj:['bold','bamse','dukke','klods','drage','sparkecykel'],møbler:['stol','bord','seng','sofa','hylde','skab'],vejr:['regn','sne','sol','vind','torden','tåge'],
kropsdele:['hånd','fod','næse','øje','øre','mund'],mad:['brød','ost','suppe','pasta','kage','ris'],skolesager:['blyant','bog','saks','lineal','viskelæder','tavle'],grøntsager:['gulerod','agurk','kål','løg','broccoli','majs']};
const CK=Object.keys(CAT);
const ordUden=mk('l1_ordUden',L=>{const c=pick(CK),o=pick(CK.filter(x=>x!==c)),w=sample(CAT[c],3),a=pick(CAT[o]);
  const opts=shuffle([...w,a]);
  return mc('Tre af ordene hører sammen. Hvilket ord hører ikke med?',a,w,L===1?3:4,{skill:'lord',visual:`<div class="laesrk">${opts.map(lw).join('  ')}</div>`,noRead:true,hint:'Læs alle ordene. Hvilke tre kan du samle under ét navn? Hvad er så tilbage?'})});
const KN={dyr:'dyr',frugt:'frugter',tøj:'tøj',farver:'farver',køretøjer:'køretøjer',legetøj:'legetøj',møbler:'møbler',vejr:'vejr',kropsdele:'dele af kroppen',mad:'mad',skolesager:'ting i skolen',grøntsager:'grøntsager'};
const kategori=mk('l1_kategori',L=>{const c=pick(CK),w=sample(CAT[c],3),wr=sample(CK.filter(x=>x!==c),3);
  return mc(`Hvad kalder man ${w.join(', ')}?`,KN[c],wr.map(x=>KN[x]),4,{skill:'lord',hint:'Tænk på, hvad ordene har tilfælles. Hvor kan du finde dem, eller hvad bruger man dem til?'})});

/* ---------- Læseforståelse (lfor): små tekster med spørgsmål ---------- */
const RH={l:'Kig i teksten igen. Svaret står der. Find det sted, spørgsmålet handler om.',m:'Svaret står ikke direkte. Tænk over, hvad der sker i teksten, og hvad det betyder.'};
const rq=(prompt,text,r,w,rtype,count,hint)=>mc(prompt,r,w,count,{skill:'lfor',reading:rd(text),rtype,hint:hint||RH[rtype]||RH.m});
const nc=L=>L<2?3:4;
const SC=[['Ida','bager boller','i køkkenet','om søndagen'],['Omar','spiller fodbold','på banen','efter skole'],['Freja','læser en bog','i sofaen','om aftenen'],['Noah','cykler rundt','i parken','om morgenen'],
['Sara','tegner en hest','ved bordet','i dag'],['Emil','leger med sin hund','i haven','om lørdagen'],['Yasmin','køber en is','ved kiosken','i går'],['Viktor','bygger et tårn','i klassen','i formiddags'],
['Laura','svømmer','i svømmehallen','om onsdagen'],['Karim','plukker æbler','i farmors have','om efteråret'],['Maja','synger en sang','på scenen','til festen'],['Oscar','fodrer ænderne','ved søen','om sommeren'],
['Mille','maler et billede','i skolen','i eftermiddags'],['Jonas','går tur med hunden','i skoven','om eftermiddagen'],['Aisha','bager en kage','hos mormor','til jul'],['Lasse','kører på sin cykel','på vejen','om fredagen'],
['Nanna','strikker en hue','i lænestolen','om vinteren'],['Hassan','leger gemmeleg','på legepladsen','i frikvarteret']];
const hvemHvor=mk('l1_hvemHvor',L=>{const s=pick(SC),k=pick([0,1,2,3]),t=`${s[0]} ${s[1]} ${s[2]} ${s[3]}.`;
  const P=['Hvem handler teksten om?',`Hvad gør ${s[0]}?`,'Hvor sker det?','Hvornår sker det?'][k],r=s[k===0?0:k],w=SC.map(x=>x[k]).filter(x=>x!==r);
  return rq(P,t,r,sample(uniq(w),3),'l',nc(L),'Find ordet i teksten: hvem, hvad, hvor eller hvornår? Læs sætningen langsomt.')});
const SCA=[['Selma','Hun','vander blomsterne','på altanen','hver morgen','fordi de ellers tørrer ud'],['Karim','Han','stiller sin cykel','ved cykelstativet','efter skole','fordi den ikke må spærre vejen'],
['Tilde','Hun','tager sin varme jakke på','i entreen','før turen','fordi det er koldt udenfor'],['Bo','Han','børster tænder','på badeværelset','hver aften','fordi tænderne skal holde sig sunde'],
['Aisha','Hun','læser højt','for sin lillebror','før sengetid','fordi han gerne vil høre en historie'],['Magnus','Han','hænger sit tøj op','på knagerækken','efter gymnastik','fordi det er blevet svedigt'],
['Nanna','Hun','fodrer fuglene','i haven','om vinteren','fordi de ikke kan finde mad i sneen'],['Jonas','Han','låner en bog','på biblioteket','hver torsdag','fordi han elsker at læse'],
['Mira','Hun','hjælper mormor','i køkkenet','om søndagen','fordi mormor skal lave mad til mange'],['Rasmus','Han','tager hjelm på','i indkørslen','før turen','fordi hovedet skal beskyttes'],
['Yasmin','Hun','spørger læreren','i klassen','efter timen','fordi hun ikke forstod opgaven'],['Elias','Han','sparer sammen','i sin sparegris','hver uge','fordi han drømmer om en ny cykel'],
['Liv','Hun','tager gummistøvler på','i gangen','om morgenen','fordi der er store vandpytter'],['Omar','Han','rydder op','på sit værelse','i weekenden','fordi der er rod på gulvet'],
['Freja','Hun','øver sig på klaveret','i stuen','hver eftermiddag','fordi hun skal spille til en koncert'],['Hassan','Han','slukker lyset','i værelset','om natten','fordi han vil sove'],
['Cecilie','Hun','venter','ved busstoppestedet','om morgenen','fordi bussen kører klokken otte']];
const up=s=>s[0].toUpperCase()+s.slice(1);
const hvemHvorA=mk('l1_hvemHvorA',L=>{const s=pick(SCA),k=pick([0,1,2,3]),t=`${s[0]} ${s[2]} ${s[3]} ${s[4]}. ${s[1]} gør det, ${s[5]}.`;
  const P=[`Hvad gør ${s[0]}?`,'Hvor sker det?','Hvornår sker det?',`Hvorfor gør ${s[0]} det?`][k],f=x=>k===3?up(x):x,idx=k+2,r=f(s[idx]),w=SCA.map(x=>f(x[idx])).filter(x=>x!==r);
  return rq(P,t,r,sample(uniq(w),3),k===3?'m':'l',4,k===3?'Find ordet »fordi« i teksten. Hvad står der efter det?':'Find ordene i teksten, der svarer på spørgsmålet. Læs begge sætninger.')});
/* Mellem linjerne: [niveau, tekst, spørgsmål, rigtigt, forkert ×3] */
const BM=[
[1,'Ida tager regnjakke og gummistøvler på. Hun tager også en paraply med.','Hvordan er vejret nok?','Det regner','Solen skinner','Det er meget varmt','Det sner'],
[1,'Bo gaber højt og gnider sine øjne. Klokken er ni om aftenen.','Hvad vil Bo nok gerne?','Sove','Løbe en tur','Spille bold','Tegne'],
[1,'Mormor tager sin hat og sin taske. Hun tager også nøglerne fra bordet.','Hvad skal mormor nok?','Gå ud','Gå i seng','Bage en kage','Vaske op'],
[1,'Hunden står ved døren og logrer. Den har sin snor i munden.','Hvad vil hunden gerne?','Gå en tur','Spise kage','Sove i kurven','Lege med katten'],
[1,'Sofie tænder lyset og tager en bog. Hun kravler ned under dynen.','Hvor er Sofie nok?','I sin seng','I skolen','I haven','I bilen'],
[2,'Alma har hænderne fulde af snavs og græs. Hun smiler og viser mor en lille regnorm.','Hvor har Alma nok været?','Ude i haven','Ude i bilen','I badekarret','På biblioteket'],
[2,'Der er krummer på bordet, og kagefadet er tomt. Katten sidder ved siden af og slikker sig om munden.','Hvem har nok spist kagen?','Katten','Hunden','Far','Mor'],
[2,'Rasmus får en pakke. Han river papiret af og råber: »Hurra! Den er lige, hvad jeg ville have!«','Hvordan har Rasmus det?','Glad','Bange','Sur','Træt'],
[2,'Det er mørkt, og børnene sidder rundt om bålet. De steger pølser og synger en sang.','Hvornår er det nok?','Om aftenen','Om morgenen','Til frokost','Midt på dagen'],
[2,'Tobias ser på uret. Så løber han ud af døren uden sin jakke. Bussen kører om to minutter.','Hvorfor løber Tobias?','Han vil nå bussen','Han vil lege','Han fryser','Han er sulten'],
[2,'Katten står på tæerne og strækker poterne op mod bordet. Der ligger en fisk på tallerkenen.','Hvad vil katten gerne?','Tage fisken','Sove på bordet','Tegne fisken','Lege med bolden'],
[2,'Frida har lukket sin bog og sukker. »Nu er historien slut,« siger hun. »Jeg ville gerne have læst mere.«','Hvordan har Frida det?','Ked af, at den er slut','Bange for historien','Sur på sin mor','Glad for at stoppe'],
[2,'Løven brøler, og alle de små dyr løber væk. Kun musen bliver stående.','Hvem tør mest?','Musen','Løven','De andre dyr','Ingen af dem'],
[3,'Ali stiller sig ved kanten af vippen og kigger ned. Han trækker vejret dybt. »Det er sikkert ikke så højt,« siger han.','Hvordan har Ali det nok?','Lidt nervøs','Meget sulten','Helt ligeglad','Meget træt'],
[3,'Mor leder efter sine briller overalt. Til sidst kigger Lise på mors næse og begynder at grine.','Hvor er brillerne?','På mors næse','I mors taske','Under sofaen','I køleskabet'],
[3,'Alle børnene hopper i vandpytterne. Kun Jonas står stille og holder sine nye hvide sko væk fra vandet.','Hvorfor står Jonas stille?','Han vil ikke have snavsede sko','Han kan ikke lide børn','Han har ondt i benet','Han er bange for vand'],
[3,'Bussen er tom, bortset fra en dreng bagerst. Han har en stor taske og kigger hele tiden på uret.','Hvad tror du, han skal?','Nå noget i tide','Sove i bussen','Lege i parken','Købe is'],
[3,'»Nej, nej, nej!« råber Mia. Hun holder en kiks i hånden, og resten af isen ligger på fortovet.','Hvad er der sket?','Isen er faldet ned','Isen er spist op','Isen er blevet kold','Mia har lavet en ny is'],
[3,'Sebastian ruller ærmerne op og finder en svamp og en spand. Der står sæbevand på gulvet.','Hvad skal Sebastian nok?','Vaske gulvet','Bage brød','Spille bold','Gå en tur'],
[3,'Klassen er helt stille. Alle sidder med bøjede hoveder og skriver. Læreren går rundt og kigger.','Hvad sker der nok?','De skriver en prøve','De har frikvarter','De ser en film','De synger'],
[3,'Pil kommer ind ad døren med røde kinder og hue på sned. Hun har sne på vanterne.','Hvor har Pil nok været?','Ude i sneen','Inde i badet','I biografen','På stranden'],
];
const AM=[
[2,'Zainab sidder med blyanten i munden og stirrer på papiret. Hun har skrevet ét ord, og så har hun strøget det ud igen.','Hvordan har Zainab det nok med opgaven?','Hun synes, den er svær','Hun synes, den er let','Hun er allerede færdig','Hun glæder sig til frokost'],
[2,'Oliver ruller tre snebolde og stabler dem. Han finder en gulerod og to sten og løber ind efter en hue.','Hvad bygger Oliver?','En snemand','Et slot','Et hus af klodser','En hytte'],
[2,'Der er en lang kø ved isbilen. Alle står og kigger op på skiltet, og solen bager.','Hvad er det for en dag?','En varm sommerdag','En kold vinterdag','En regnfuld dag','En stormfuld nat'],
[2,'Emil har slået sit knæ, og der løber blod. Mor henter en pude og et rent plaster.','Hvad gør mor?','Hjælper Emil','Skælder Emil ud','Går fra Emil','Leger med Emil'],
[2,'Mor tager en gryde frem og fylder den med vand. Hun tænder for kogepladen og finder pastaen.','Hvad skal der være til aftensmad?','Pasta','Rugbrød og pålæg','Salat','Is'],
[2,'Isak puster og pruster, da han kommer op på toppen af bakken. Så sætter han sig ned og drikker af sin flaske.','Hvorfor puster Isak?','Han har gået op ad bakken','Han har været i bad','Han har sovet længe','Han har spist is'],
[3,'Alle gæsterne står stille, da lyset går ud. Så hører man mange fødder, og der bliver råbt: »Overraskelse!«','Hvad er der nok tale om?','En overraskelsesfest','Et strømsvigt','En brand','En skoletime'],
[3,'Karl har glemt sin madpakke. Da pausen kommer, ser Selma det og deler sit rugbrød med ham.','Hvordan er Selma?','Hjælpsom','Streng','Fej','Sur'],
[3,'Løven sov i skyggen, da en lille mus løb over hans pote. Løven vågnede og løftede poten, men musen bad om nåde. Løven lo og lod den gå.','Hvorfor lod løven musen gå?','Han ville skåne den lille mus','Han turde ikke røre den','Han var for sulten til at jage','Han ville tage den med hjem'],
[3,'Fie rejste sig tidligt, tog sin tykke trøje på og tændte for varmen. Ved vinduet var der små blomster af is.','Hvilken årstid er det?','Vinter','Sommer','Forår','Sensommer'],
[3,'Vilma stod med tårer i øjnene og kiggede på sine tegninger. Papiret var blevet til en blød klump, fordi det havde ligget ude i regnen.','Hvad er der sket?','Tegningerne er blevet våde','Tegningerne er blevet taget','Vilma har tegnet for meget','Læreren har rettet dem'],
[3,'Karim bankede forsigtigt på døren. Ingen svarede. Han tog en dyb indånding og bankede igen, nu højere.','Hvad vil Karim?','Have nogen til at åbne','Gå hjem','Øve sig i at synge','Gemme sig'],
[3,'Hele ugen havde Asta øvet sig på sangen. Da hun trådte op på scenen, rystede hendes hænder, men hun åbnede munden og sang.','Hvordan viste Asta, at hun var modig?','Hun sang, selvom hun var nervøs','Hun råbte til publikum','Hun løb fra scenen','Hun glemte at øve sig'],
[3,'Toget var forsinket, og perronen var fuld af folk, der kiggede på deres ure. Nogle sukkede højt.','Hvordan har folk det nok?','De er lidt utålmodige','De er meget glade','De er helt søvnige','De er meget sultne'],
[3,'Bjørn pakkede tre bøger, en lommelygte og en hue i rygsækken. »Så er jeg klar til hytten,« sagde han.','Hvad skal Bjørn nok?','Overnatte i en hytte','Besøge en skole','Til svømning','I biografen'],
[3,'Siden Lukas flyttede, ser Frida hver dag på sin telefon, om han har skrevet. Hun smiler, når der kommer en besked.','Hvordan har Frida det med Lukas?','Hun savner ham','Hun er sur på ham','Hun har glemt ham','Hun er bange for ham'],
[3,'Lars trækker i dørhåndtaget, men døren går ikke op. Han kigger på skiltet. Der står »Lukket«.','Hvorfor kan Lars ikke komme ind?','Butikken har lukket','Han har glemt nøglen','Døren er for tung','Han er for lille'],
[3,'Kamma bad om en hund hver jul. I år lå der en snor og en skål i en lille pakke. Hun hoppede af glæde og løb ud i gården.','Hvad håber Kamma at finde i gården?','En hvalp','En cykel','En hest','Et akvarium'],
[3,'Der er sat balloner op, og et stort banner hænger over døren. På bordet står en kage med tallet syv.','Hvad fejrer de nok?','En fødselsdag','En jul','En eksamen','Et nytår'],
[3,'Hunden Rex løber rundt i stuen og gør. Ude i køkkenet bliver der lavet steg, og duften breder sig.','Hvad vil Rex gerne?','Have noget at spise','Gå i seng','Lege med bold','Se tv'],
];
const bankL=(nm,bank,rtype,hint,c)=>fromBank(nm,bank,(i,L)=>rq(i[2],i[1],i[3],[i[4],i[5],i[6]],rtype,c||nc(L),hint));
const mellem=bankL('l1_mellem',BM,'m'),mellemA=bankL('l1_mellemA',AM,'m',null,4);
/* Overskrift */
const OV=[
['Hunden gør højt. Den vil gerne ud. Mia tager snoren og går en lang tur.','En tur med hunden','En kat på taget','Bagedag hos mormor','En sur dag'],
['Mor tager mel og æg. Hun rører en dej og sætter den i ovnen. Snart dufter der af boller.','Mor bager boller','Mor maler et hus','Mor går i skoven','Mor rydder op'],
['Det er koldt, og der falder sne. Børnene tager vanter på og ruller en stor snebold.','Leg i sneen','En dag på stranden','Tur til zoo','En regnvejrsdag'],
['Lasse har en bold og en bane. Han sparker til bolden, og den flyver ind i nettet. Mål!','Fodbold','Svømning','Skak','Malerarbejde'],
['Fuglen har bygget en rede i træet. Der ligger fire små æg i den. Snart kommer ungerne ud.','En fuglerede','En bil på vej','En kage i ovnen','Et hus af sten'],
['Aisha tager sin tandbørste og lidt tandpasta. Hun børster i to minutter. Så smiler hun i spejlet.','Tænder børstes','En tur til byen','Et løb i skoven','En ny kjole'],
['I zoo bor der aber, løver og pingviner. Aben hopper rundt, og løven brøler højt.','En dag i zoo','En tur til bageren','Et skoleprojekt','Et besøg ved søen'],
['Mads har malet et stort billede. Det er et rødt hus med en gul sol. Han hænger det op på væggen.','Et billede, Mads har malet','En lang togtur','Den tabte madpakke','Klassens frikvarter'],
['Bussen kommer, og børnene stiger ind. De sætter sig, og bussen kører mod skolen.','Med bussen til skole','Til svømning i hallen','Fiskeri ved søen','Hjemme hos farfar'],
['Det er nat. Månen skinner, og stjernerne glimter. Uglen sidder i træet og lytter.','En nat i skoven','En varm sommerdag','Hos tandlægen','En fest med kage'],
['Søs har tabt sin handske. Hun leder i tasken og under bænken. Til sidst finder hun den i hætten.','Den tabte handske','En ny cykel','En stor kage','Et farligt dyr'],
['Børnene står i en lang række. De skal ud at svømme. Alle har håndklæde og badetøj med.','Svømning','En togtur','Fødselsdag','Madlavning'],
['Katten ligger i solen og spinder. Den lukker øjnene og strækker poterne. Her er dejligt varmt.','En tilfreds kat','En vred hund','En bange mus','En våd fugl'],
['Far skruer en hylde op på væggen. Han bruger en boremaskine og skruer. Så sætter han bøgerne på hylden.','Far sætter en hylde op','Far bager en kage','Far går en tur','Far køber en bil'],
];
const OVA=[
['Hver morgen cykler Sara forbi det gamle hus. En dag opdager hun, at der er lys i vinduet. Nogen er flyttet ind. Hun vinker, og en dreng vinker tilbage.','Den nye nabo','Et hus uden dør','En lang cykeltur','En mørk nat'],
['Fuglene flyver mod syd, når det bliver koldt. De flyver i en stor trekant og skiftes til at flyve forrest. På den måde bliver ingen for trætte.','Fuglenes lange rejse','En kold sommerdag','Sådan bygger man et hus','Fuglene i buret'],
['Johan vil gerne have en cykel, men den koster 800 kroner. Han sparer sammen hver uge og gemmer lommepengene i en dåse. Efter tre måneder kan han endelig købe den.','At spare op til noget','En tur i bilen','En dyr gave','Et tabt kort'],
['Regnormen har ingen øjne og ingen ører. Alligevel mærker den, når jorden ryster. Så graver den sig dybere ned.','Regnormens særlige sanser','Den store regnorm','En dag i skolen','Ormen på krogen'],
['Maja og Ali skændtes om legetøjet, indtil de begge blev kede af det. Så sagde Maja undskyld, og Ali smilede. Nu leger de sammen igen.','Venner bliver gode igen','En tur på stranden','Et nyt legetøj','To bange børn'],
['Da lyset gik ud, tændte Emil sin lommelygte. Han fandt stearinlys i skabet og satte dem på bordet. Nu var stuen hyggelig i stedet for mørk.','Når strømmen går','En gave til mor','Tryllekunstneren','Sne på vejen'],
['Honningbien danser for at fortælle de andre, hvor blomsterne er. Dansen viser både vej og afstand. Mange bier kan derfor finde blomsterne hurtigt.','Biernes dans','Et honningglas','En bi uden vinger','Hvordan man laver mad'],
['Thea var ved at give op. Hun havde prøvet at binde sløjfe ti gange. Så hjalp farmor hende, og pludselig lykkedes det.','Thea lærer at binde sløjfe','Thea køber nye sko','Farmors store hat','En dag ved havet'],
['Vinden blæste, og drager fyldte himlen. Karl holdt godt fast i snoren, mens hans drage steg højere og højere. Til sidst var den kun en lille plet.','Karls drage','En storm på havet','Et forsvundet legetøj','En dag på kontoret'],
['Brandbilen kører med blink og sirene. Brandmændene tager slanger og hjelme på. De slukker ilden, før den spreder sig.','Brandmændene på arbejde','En bagerbil','En ferie ved søen','Børnenes tegnetime'],
['Smeden slår på det varme jern. Gnisterne sprøjter. Når jernet er koldt, er skoen færdig til hesten.','Smeden og hesteskoen','Fisker på havet','En gammel klokke','Bageren i byen'],
['Der er mange regler i et spil. Man skal slå med terningen og flytte brikken. Den første, der kommer i mål, har vundet.','Sådan spiller man et brætspil','En tur til skoven','Bageren bager','En sovende kat'],
];
const overskrift=mk('l1_overskrift',L=>{const i=pick(OV);return rq('Hvilken overskrift passer bedst til teksten?',i[0],i[1],[i[2],i[3],i[4]],'m',nc(L),'Hvad handler hele teksten om? Overskriften skal passe til alle sætningerne, ikke kun til én.')});
const overskriftA=mk('l1_overskriftA',L=>{const i=pick(OVA);return rq('Hvilken overskrift passer bedst til teksten?',i[0],i[1],[i[2],i[3],i[4]],'m',4,'Hvad handler hele teksten om? Overskriften skal passe til alle sætningerne, ikke kun til én.')});
/* Gæt, hvad der sker */
const GS=[
['Ida bærer et glas med saft. Hun snubler over sin sko.','Saften vælter','Ida synger en sang','Ida tager en bold','Saften bliver varm'],
['Himlen bliver helt sort. Det blæser kraftigt, og de første dråber falder.','Det begynder at regne','Solen skinner stærkt','Det bliver midt på dagen','Fuglene synger højt'],
['Katten kigger på musen. Den bøjer sig ned og gør sig klar.','Katten hopper efter musen','Katten falder i søvn','Katten drikker mælk','Musen flyver væk'],
['Mor tænder for kogepladen og sætter en gryde med vand på. Vandet begynder at boble.','Vandet koger','Vandet bliver til is','Mor går i seng','Gryden flyver væk'],
['Ali står på en stol og rækker op efter kagen. Stolen vipper.','Ali falder måske ned','Ali tegner en kat','Ali sover på stolen','Stolen bliver til en bil'],
['Bussen holder ved stoppestedet. Døren går op, og børnene står klar.','Børnene stiger på','Bussen flyver væk','Børnene går i seng','Bussen bliver til en båd'],
['Lars blæser alle sine kræfter ind i ballonen. Den bliver større og større.','Ballonen springer måske','Ballonen bliver mindre','Ballonen bliver til sne','Lars falder i søvn'],
['Solen er gået ned, og det bliver mørkt. Børnene gaber og gnider øjnene.','De skal snart sove','De skal i skole','De skal have frokost','De skal ud at lege'],
['Pigen fylder spanden med sand. Hun vender den om på stranden og løfter den.','Der står en sandkage','Der kommer en bil','Der kommer sne','Der kommer en storm'],
['Mia trykker på dørklokken. Nogen går hen mod døren indenfor.','Døren åbnes','Mia går i seng','Det begynder at sne','Klokken falder af'],
['Hunden har fundet en pølse. Den sniger sig væk, så ingen ser det.','Hunden spiser pølsen','Hunden læser en bog','Hunden bager en kage','Hunden cykler hjem'],
['Anna holder en tændstik og tænder et lys. Lyset begynder at brænde.','Der bliver lyst i rummet','Der bliver mørkt','Lyset bliver til is','Lyset hopper væk'],
];
const GSA=[
['Sofus har glemt sin cykelhjelm. Han cykler hurtigt ned ad bakken. Foran ham ligger en stor sten.','Han kan komme til skade','Han kan nå hjem tidligt','Han får en is','Han skal i svømmehal'],
['Børnene har samlet mange blade og kogler. Nu får de papir, lim og farver. Læreren siger: »Vi skal lave noget kunst.«','De laver et billede af blade','De skal i svømmehal','De skal bage boller','De skal ud at løbe'],
['Det har regnet i tre dage. Floden er blevet bred og brun, og vandet står helt oppe ved broen.','Floden løber måske over','Floden bliver meget lille','Floden tørrer ud','Floden fryser til'],
['Lærke har aftalt at mødes med sin ven klokken tre. Nu er klokken kvart over tre. Hun står og kigger efter ham.','Hun ringer måske til ham','Hun går i seng','Hun begynder at bage','Hun tager i skole'],
['Nik fandt en lille fugl i haven. Den kunne ikke flyve, og dens vinge hang skævt. Han tog den forsigtigt op.','Han henter en voksen til at hjælpe','Han kaster fuglen væk','Han maler fuglen blå','Han lader den ligge'],
['Hele klassen står ved busstoppestedet med madpakker og rygsække. Læreren tæller børnene to gange.','De skal på tur','De skal have eksamen','De skal til tandlæge','De skal sove hjemme'],
['Den lille ælling ser på sit spejlbillede i søen. Alle de andre er gule, men den er grå. Den hænger med hovedet.','Den bliver ked af det','Den bliver meget stolt','Den bliver til en hund','Den flyver til Mars'],
['Lone har glemt at give planten vand i to uger. Bladene er brune og hænger slapt. Nu lægger hun mærke til det.','Hun giver den vand','Hun smider den i søen','Hun maler den rød','Hun sætter den i sneen'],
['Mormor har strikket en tyk trøje til Aksel. Den er alt for stor. Aksel trækker den over hovedet og kigger i spejlet.','Han takker mormor alligevel','Han skælder mormor ud','Han smider trøjen væk','Han gemmer sig under sengen'],
['Det er blevet aften på campingpladsen. Børnene har samlet pinde, og far har fundet tændstikker. Mor siger: »Husk pølserne.«','De laver bål og steger pølser','De går i skole','De sejler på havet','De pakker en kuffert'],
['Marie står i døren med sin kuffert. Hun kigger på sin søster og begynder at græde. Bilen venter udenfor.','Hun skal rejse væk','Hun er lige kommet hjem','Hun skal i seng','Hun skal bage'],
['Bageren hælder dejen i formen og sætter den i ovnen. Han stiller uret på tredive minutter. Så vasker han sine hænder.','Brødet bliver bagt færdigt','Dejen bliver til glas','Ovnen smelter','Bageren bliver til brød'],
];
const gaet=mk('l1_gaet',L=>{const i=pick(GS);return rq('Hvad sker der nu? Gæt ud fra teksten.',i[0],i[1],[i[2],i[3],i[4]],'m',nc(L),'Tænk på det, der lige er sket. Hvad kommer så bagefter?')});
const gaetA=mk('l1_gaetA',L=>{const i=pick(GSA);return rq('Hvad sker der nu? Gæt ud fra teksten.',i[0],i[1],[i[2],i[3],i[4]],'m',4,'Tænk på det, der lige er sket. Hvad kommer så bagefter?')});
/* Rækkefølge */
const SEQ=[
['Frøet bliver lagt i jorden.','Frøet får vand.','Der kommer en lille spire.','Spiren bliver til en blomst.'],['Mia hælder mel i skålen.','Hun rører dejen.','Hun sætter bollerne i ovnen.','Bollerne dufter dejligt.'],
['Det begynder at regne.','Vandpytterne bliver store.','Omar hopper i en vandpyt.','Hans sko bliver våde.'],['Solen står op.','Hanen galer.','Bonden går ud i stalden.','Han malker koen.'],
['Aya finder en lille kat.','Hun giver den mælk.','Hun spørger, om hun må beholde den.','Mor siger ja.'],['Ole cykler hurtigt ned ad bakken.','Han rammer en sten.','Han falder af cyklen.','Han får et plaster på knæet.'],
['De ruller tre snebolde.','De stabler boldene oven på hinanden.','De sætter en hat på toppen.','Så er snemanden færdig.'],['Hanna går ind i butikken.','Hun lægger æbler i kurven.','Hun betaler ved kassen.','Hun går hjem med sin pose.'],
['Dragen sover i sin hule.','En ridder kommer ind.','Dragen vågner og brøler.','Ridderen løber væk.'],['Ali sætter sig i bussen.','Bussen kører af sted.','Ali trykker på stopknappen.','Bussen standser, og Ali går ud.'],
['Jonas tager en bog ned fra hylden.','Han sætter sig i sofaen.','Han læser en lang historie.','Til sidst falder han i søvn.'],['Ællingen kommer ud af ægget.','Den lærer at svømme.','Den vokser og bliver stor.','Til sidst er den en smuk svane.'],
['Liv tager sit tøj af.','Hun hopper i badekarret.','Hun vasker sit hår.','Bagefter tørrer hun sig i et håndklæde.'],['Emil lægger en pose popcorn i mikroovnen.','Det begynder at poppe.','Posen bliver stor og rund.','Emil åbner posen og spiser.'],
];
const foerst=mk('l1_foerst',L=>{const s=pick(SEQ),mix=shuffle([...s]),k=pick([0,3]);
  return mc(k===0?'Teksten er rodet. Hvad sker først?':'Teksten er rodet. Hvad sker til sidst?',s[k],s.filter((x,i)=>i!==k),nc(L),{skill:'lfor',reading:mix.map(rd).join(''),rtype:'m',hint:k===0?'Hvad må ske, før noget andet kan ske? Find den sætning.':'Hvad er slutningen på det hele? Find den sætning, som ikke kan efterfølges af noget andet.'})});
const LET='ABCD';
const raekke=mk('l1_raekke',L=>{const s=pick(SEQ),idx=shuffle([0,1,2,3]),ord=[0,1,2,3].map(k=>LET[idx.indexOf(k)]).join(', ');
  const all=new Set([ord]);while(all.size<4){all.add(shuffle(LET.split('')).join(', '))}
  return mc('Teksten er rodet. Hvilken rækkefølge er rigtig?',ord,[...all].filter(x=>x!==ord),4,{skill:'lfor',reading:idx.map((p,j)=>`<p><b>${LET[j]}.</b> ${s[p]}</p>`).join(''),rtype:'m',hint:'Find først det, der sker først. Find så det, der sker til sidst. Sæt de to i midten ind imellem.'})});
/* Hovedperson og problem */
const HP=[
['Ida har mistet sin yndlingsbamse i parken. Hun leder overalt og begynder at græde. Til sidst finder en gammel dame bamsen på bænken og giver den tilbage.','Ida',['Damen','Bamsen','Parken'],'Ida har mistet sin bamse',['Ida er faldet i søen','Ida har glemt sin madpakke','Ida har fået en ny bamse'],'En dame finder bamsen',['Ida køber en ny bamse','Bamsen går selv hjem','Mor finder den i skabet']],
['Noah skal holde fremlæggelse i klassen og er meget nervøs. Han øver sig foran spejlet hver aften. Da dagen kommer, går det godt, og alle klapper.','Noah',['Læreren','Klassen','Spejlet'],'Noah er nervøs for sin fremlæggelse',['Noah har mistet sin taske','Noah kan ikke finde klassen','Noah har glemt sin madpakke'],'Han øver sig hver aften',['Han bliver hjemme den dag','Læreren gør den for ham','Han springer den over']],
['Leo og hans lillebror skændes om den sidste kiks. Mor tager kiksen og deler den i to lige store stykker. Nu er de begge glade.','Leo',['Mor','Lillebror','Kiksen'],'De skændes om den sidste kiks',['De har mistet deres kiks','Kiksen er blevet våd','Mor har glemt at købe kiks'],'Mor deler kiksen i to',['Leo spiser hele kiksen','De får hver en ny pakke','Kiksen bliver smidt væk']],
['Pingvinen Pip kan ikke flyve som de andre fugle. Han er ked af det, men så opdager han, at han er rigtig god til at svømme. Nu er han stolt.','Pip',['De andre fugle','Havet','Pingvinens mor'],'Pip kan ikke flyve',['Pip er faret vild','Pip har mistet sin fisk','Pip fryser meget'],'Pip opdager, at han kan svømme godt',['Pip lærer at flyve','En ørn hjælper ham','Pip flytter til en anden fugl']],
['Selma har glemt sin nøgle og står ude i regnen. Hun ringer på hos naboen, som lader hende vente indenfor, til mor kommer hjem.','Selma',['Naboen','Mor','Nøglen'],'Selma har glemt sin nøgle',['Selma har mistet sin paraply','Selma er faldet på cyklen','Selma kan ikke finde sin hund'],'Naboen lader hende komme ind',['Selma bryder ind i huset','Selma venter hele natten','Selma går i svømmehallen']],
['Karl vil bygge en robot af pap, men limen virker ikke. Hans storesøster viser ham, hvordan man bruger tape i stedet. Så holder robotten.','Karl',['Storesøsteren','Robotten','Limen'],'Limen virker ikke',['Papiret er for stort','Karl har ikke tid','Robotten er for tung'],'Karl bruger tape',['Karl køber en ny robot','Karl giver op','Søsteren gør det hele selv']],
['Bo er alene hjemme, og det tordner højt. Han bliver bange og kravler under dynen. Til sidst kommer mor hjem og holder om ham.','Bo',['Mor','Tordenen','Dynen'],'Bo er bange for tordenen',['Bo kan ikke finde sin sko','Bo har ondt i maven','Bo er sulten'],'Mor kommer hjem',['Tordenen stopper ikke','Bo går i skole','Bo ringer til bageren']],
['Dilara har en ny cykel, men hun kan ikke finde balancen. Hun falder tre gange. Farfar løber ved siden af og holder i sadlen, til hun kan selv.','Dilara',['Farfar','Cyklen','Sadlen'],'Dilara kan ikke finde balancen',['Dilara har punkteret','Dilara har glemt sin hjelm','Cyklen er for dyr'],'Farfar holder i sadlen',['Dilara får en rulleskøjte','Dilara går i stedet','Farfar tager cyklen']],
['Marius har en fodbold med hul i, så den bliver slap. Han bliver sur, indtil hans far finder et lappesæt. Sammen lapper de hullet, og bolden fyldes med luft.','Marius',['Far','Bolden','Lappesættet'],'Fodbolden har et hul',['Fodbolden er væk','Fodbolden er for stor','Marius har ingen venner'],'Far og Marius lapper hullet',['Marius køber en ny bold','Bolden bliver smidt ud','Marius spiller uden bold']],
['Tilde er ny i byen og kender ingen. Hun sidder alene i frikvarteret, men en pige spørger, om hun vil lege med. Nu har Tilde fået en veninde.','Tilde',['Pigen','Læreren','Byen'],'Tilde kender ingen',['Tilde er faret vild','Tilde har mistet sin taske','Tilde er syg'],'En pige spørger, om hun vil lege med',['Tilde flytter tilbage','Tilde sidder alene hele dagen','Læreren skælder ud']],
];
const hovedperson=mk('l1_hovedperson',L=>{const i=pick(HP),k=pick([0,1,2]);
  const P=['Hvem er hovedpersonen i historien?','Hvad er problemet i historien?','Hvordan bliver problemet løst?'][k];
  return rq(P,i[0],i[1+2*k],i[2+2*k],'m',4,['Hvem handler hele historien om?','Hvad går galt i starten af historien?','Hvad sker der til sidst, så alt bliver godt igen?'][k])});
/* Fagtekst og sandt/falsk */
const FT=[
['Bier samler nektar fra blomster. Nektar bliver til honning i bistadet. En bifamilie arbejder sammen, for en enkelt bi kan ikke lave meget honning alene.','Hvad bliver nektar til i bistadet?','Honning','Sukker','Voks','Mælk','l'],
['Pindsvinet sover hele vinteren. Det kalder man vinterdvale. Før vinteren spiser det meget, så det får et tykt lag fedt.','Hvorfor spiser pindsvinet meget før vinteren?','Det skal have fedt til vinterdvalen','Det er sulten af at sove','Det skal dele maden med andre','Det vil blive hurtigere','m'],
['En regnorm har ingen ben og ingen øjne. Den spiser blade og jord. Når den graver gange, kommer der luft ned i jorden.','Hvad får jorden, når regnormen graver?','Luft','Sne','Sten','Lys','l'],
['Jorden drejer rundt om solen, og det tager et helt år. Samtidig drejer Jorden rundt om sig selv, og det tager et døgn.','Hvor lang tid tager det, at Jorden drejer rundt om sig selv?','Et døgn','Et år','En uge','En time','l'],
['Tænder er hårde. De bider og tygger maden. Man skal børste tænder to gange om dagen, så de ikke får huller.','Hvor ofte skal man børste tænder?','To gange om dagen','Én gang om ugen','Kun om søndagen','Hver time','l'],
['Når solen varmer havet, bliver noget af vandet til damp. Dampen stiger op og bliver til skyer. Når skyerne bliver tunge, falder vandet ned som regn.','Hvad sker der, når skyerne bliver tunge?','Det regner','Solen kommer frem','Havet tørrer ud','Dampen bliver til sne','l'],
['Bladene på træerne indeholder et grønt stof. Om efteråret forsvinder det grønne, og bladene bliver gule og røde. Til sidst falder bladene af.','Hvorfor bliver bladene gule om efteråret?','Det grønne stof forsvinder','De får for meget vand','De bliver malet af vinden','Solen brænder dem','m'],
['Frøer lægger deres æg i vand. Af æggene kommer haletudser. Haletudserne får ben og bliver til frøer.','Hvad kommer der ud af frøens æg?','Haletudser','Små fisk','Små frøer med ben','Snegle','l'],
['Fyrtårne står ved havet. Deres lys viser skibene vej i mørket. Lyset kan ses langt væk.','Hvad bruges fyrtårnets lys til?','At vise skibe vej','At lyse op i en have','At varme havet','At skræmme fisk','l'],
['Isbjørnen bor i Arktis. Den har tyk pels og et lag fedt, så den ikke fryser. Den spiser mest sæler.','Hvorfor fryser isbjørnen ikke?','Den har tyk pels og fedt','Den bor i en varm hule','Den har en jakke på','Den bevæger sig hele tiden','m'],
['Papir laves af træ. Træet bliver knust til en grød. Af grøden bliver der til sidst papir.','Hvad bliver papir lavet af?','Træ','Sten','Glas','Jern','l'],
['Hjertet pumper blodet rundt i kroppen. Når vi løber, banker hjertet hurtigere. Musklerne skal nemlig have mere ilt.','Hvorfor banker hjertet hurtigere, når vi løber?','Musklerne skal have mere ilt','Vi er bange','Hjertet er træt','Vi har spist for meget','m'],
['Vikingerne sejlede i lange skibe. Skibene havde et stort sejl, og mange roede med årer. De sejlede langt væk for at handle.','Hvad brugte vikingerne, når der ikke var vind?','Årer','Motorer','Hjul','Vinger','m'],
['En sommerfugl starter som et lille æg. Af ægget kommer en larve, som spiser mange blade. Larven bliver til en puppe, og til sidst kommer en sommerfugl ud.','Hvad kommer der ud af ægget?','En larve','En puppe','En sommerfugl','En bi','l'],
];
const fakta=mk('l1_fakta',L=>{const i=pick(FT);return rq(i[1],i[0],i[2],[i[3],i[4],i[5]],i[6],4,i[6]==='m'?'Svaret står ikke direkte. Find sætningen, der fortæller, hvad der sker, og tænk over, hvorfor.':'Find sætningen i fagteksten, der svarer på spørgsmålet.')});
const SF=[
['Pindsvinet sover hele vinteren. Før vinteren spiser det meget.','Pindsvinet sover om vinteren.','Sandt'],['Pindsvinet sover hele vinteren. Før vinteren spiser det meget.','Pindsvinet spiser ikke noget før vinteren.','Falsk'],
['Pindsvinet sover hele vinteren. Før vinteren spiser det meget.','Pindsvinet har otte unger.','Det står ikke i teksten'],['Sofie har en lille hund, der hedder Bamse. Hver dag går de en tur i skoven.','Bamse er en kat.','Falsk'],
['Sofie har en lille hund, der hedder Bamse. Hver dag går de en tur i skoven.','Sofie og Bamse går tur hver dag.','Sandt'],['Sofie har en lille hund, der hedder Bamse. Hver dag går de en tur i skoven.','Bamse er sort.','Det står ikke i teksten'],
['Det regnede hele dagen. Børnene blev inde og spillede brætspil.','Børnene var ude hele dagen.','Falsk'],['Det regnede hele dagen. Børnene blev inde og spillede brætspil.','Børnene spillede brætspil.','Sandt'],
['Det regnede hele dagen. Børnene blev inde og spillede brætspil.','Børnene vandt spillet.','Det står ikke i teksten'],['Månen lyser ikke selv. Den kaster solens lys tilbage mod Jorden.','Månen lyser af sig selv.','Falsk'],
['Månen lyser ikke selv. Den kaster solens lys tilbage mod Jorden.','Månen kaster solens lys tilbage.','Sandt'],['Månen lyser ikke selv. Den kaster solens lys tilbage mod Jorden.','Månen er meget langt væk.','Det står ikke i teksten'],
['Der er seks æg i kurven. Tre af dem er brune, og tre er hvide.','Der er flere hvide end brune æg.','Falsk'],['Der er seks æg i kurven. Tre af dem er brune, og tre er hvide.','Der er seks æg i alt.','Sandt'],
['Der er seks æg i kurven. Tre af dem er brune, og tre er hvide.','Æggene kommer fra en høne.','Det står ikke i teksten'],
];
const sandFalsk=mk('l1_sandFalsk',L=>{const i=pick(SF);return mc(`Læs teksten. ${i[1]}`,i[2],['Sandt','Falsk','Det står ikke i teksten'],3,{skill:'lfor',reading:rd(i[0]),rtype:'l',hint:'Find sætningen i teksten, der handler om det samme. Står der det samme, noget andet, eller slet ikke noget?'})});

/* ---------- Hav det sjovt: læs og gør, find fejlen, gåder ---------- */
const LG=[
[1,'Find dyret, der siger mjav.','🐱',['🐶','🐮','🐸']],[1,'Find dyret, der siger muh.','🐮',['🐶','🐷','🐴']],[1,'Find noget, man kan køre i.','🚗',['🍎','📖','🐟']],
[1,'Find noget, man kan spise.','🍎',['🧸','👟','🚗']],[1,'Find noget, der er varmt og lyser på himlen.','☀️',['🌙','❄️','🌧️']],[1,'Find noget, der kan flyve.','✈️',['🚗','🐟','🐢']],
[1,'Find dyret, der bor i vand.','🐟',['🐶','🐴','🐘']],[1,'Find det, man har på fødderne.','👟',['🎩','🧤','👕']],[1,'Find noget, man læser i.','📖',['⚽','🍎','🚗']],
[1,'Find noget koldt og hvidt.','❄️',['☀️','🔥','🌹']],[1,'Find dyret, der siger kvæk.','🐸',['🐱','🐮','🐴']],[1,'Find noget, man spiller med.','⚽',['🍎','📖','🦷']],
[2,'Find den røde frugt.','🍎',['🍌','🍋','🍇']],[2,'Find det gule dyr.','🐥',['🐸','🐷','🐘']],[2,'Find det grønne dyr.','🐸',['🐥','🐷','🐘']],[2,'Peg på tre æbler.','🍎🍎🍎',['🍎🍎','🍎','🍎🍎🍎🍎']],
[2,'Find dyret med lang hals.','🦒',['🐘','🐭','🐢']],[2,'Find dyret med snabel.','🐘',['🦒','🐭','🐢']],[2,'Find noget, man bruger, når det regner.','☂️',['🕶️','⚽','🍦']],[2,'Find noget, man bruger til at se tiden.','⌚',['🔑','📖','🍎']],
[2,'Find noget, man kan låse op med.','🔑',['⌚','📖','🍎']],[2,'Find noget, man bruger i badet.','🛁',['🚗','⚽','🍎']],[2,'Find noget, man hører musik med.','🎧',['🥄','🧢','🍎']],
[3,'Find dyret, der har to ben og kan svømme på isen.','🐧',['🐘','🦒','🐢']],[3,'Find noget, der både er rundt og gult og kan spises.','🍋',['🍎','🍇','🍓']],[3,'Find dyret, der bærer sit hus på ryggen.','🐢',['🐘','🦒','🐧']],
[3,'Find noget, der står på himlen efter regn og har mange farver.','🌈',['☀️','🌙','❄️']],[3,'Find noget, man bruger til at klippe med.','✂️',['🔑','⌚','🥄']],
];
const laesGoer=(nm,lo)=>fromBank(nm,LG.filter(x=>x[0]>=lo),(i,L)=>mc(`Læs og gør: ${lw(i[1])}`,pe(i[2]),i[3].map(pe),Math.max(3,cnt(L)+(lo===1?1:0)),{skill:'lfor',noRead:true,art:true,hint:'Læs hele sætningen langsomt. Hvilke ord fortæller dig, hvad du skal lede efter?'}));
const laesGoerB=laesGoer('l1_laesGoer',1),laesGoerA=laesGoer('l1_laesGoerA',2);
const FS=[
[1,'Hunden siger mjav hver dag.','mjav','En hund siger vuf.'],[1,'Solen skinner om natten.','natten','Solen skinner om dagen.'],[1,'Jeg spiser suppe med en gaffel.','gaffel','Suppe spiser man med en ske.'],
[1,'Fuglen svømmer højt i luften.','svømmer','En fugl flyver i luften.'],[1,'Jeg har sko på mine hænder.','hænder','Sko har man på fødderne.'],[1,'Bilen drikker mælk hver morgen.','drikker','En bil drikker ikke.'],
[1,'Vi bager en kage i fryseren.','fryseren','Man bager kage i ovnen.'],[1,'Isen er varm og lækker.','varm','Is er kold.'],[1,'Koen siger kykkeliky hver morgen.','kykkeliky','Koen siger muh.'],
[1,'Det sner, så vi tager badetøj på.','badetøj','Når det sner, tager man varmt tøj på.'],[1,'Jeg børster tænder med en ske.','ske','Man børster tænder med en tandbørste.'],[1,'Frøen flyver fra blad til blad.','flyver','Frøen hopper.'],
[2,'Mor læser en bog med fødderne.','fødderne','Man læser med øjnene.'],[2,'Fiskene løber rundt i vandet.','løber','Fisk svømmer.'],[2,'Vi sejler i et tog over havet.','tog','Man sejler i en båd.'],
[2,'Jeg tager solbriller på, fordi det regner.','solbriller','Når det regner, tager man regntøj på.'],[2,'Bonden malker sin hest hver morgen.','hest','Man malker en ko.'],[2,'Månen skinner klarest midt på dagen.','dagen','Månen ses om natten.'],
[3,'Sneen er varm, så børnene bygger en snemand.','varm','Sne er kold.'],[3,'Bien samler mælk fra blomsterne og laver honning.','mælk','Bier samler nektar.'],[3,'Frøen lægger sine æg på land og får børn, der hedder haletudser.','land','Frøer lægger æg i vand.'],
[3,'Man bruger en saks til at skrive med.','saks','Man skriver med en blyant.'],[3,'Elefanten er et lille dyr med en lang snabel.','lille','Elefanten er et meget stort dyr.'],[3,'Jorden drejer rundt om månen, og det tager et år.','månen','Jorden drejer om solen.'],
[3,'Man børster tænder to gange om dagen, så de ikke får bumser.','bumser','Tænderne kan få huller.'],[3,'Vikingerne sejlede rundt i lange fly.','fly','Vikingerne sejlede i skibe.'],
];
/* Ord, der også kunne være »forkerte« (fx Koen i »Koen siger kykkeliky«), må ikke være svarmuligheder */
const FSUD={'Hunden siger mjav hver dag.':['Hunden'],'Solen skinner om natten.':['Solen'],'Jeg spiser suppe med en gaffel.':['suppe','spiser'],
'Fuglen svømmer højt i luften.':['Fuglen','luften'],'Jeg har sko på mine hænder.':['sko'],'Bilen drikker mælk hver morgen.':['Bilen','mælk'],
'Vi bager en kage i fryseren.':['bager','kage'],'Isen er varm og lækker.':['Isen'],'Koen siger kykkeliky hver morgen.':['Koen'],
'Det sner, så vi tager badetøj på.':['sner'],'Jeg børster tænder med en ske.':['børster','tænder'],'Frøen flyver fra blad til blad.':['Frøen'],
'Mor læser en bog med fødderne.':['læser','bog'],'Fiskene løber rundt i vandet.':['Fiskene','vandet'],'Vi sejler i et tog over havet.':['sejler','havet'],
'Jeg tager solbriller på, fordi det regner.':['regner'],'Bonden malker sin hest hver morgen.':['malker'],'Månen skinner klarest midt på dagen.':['Månen','klarest'],
'Sneen er varm, så børnene bygger en snemand.':['Sneen','snemand'],'Bien samler mælk fra blomsterne og laver honning.':['Bien','honning'],
'Frøen lægger sine æg på land og får børn, der hedder haletudser.':['Frøen','haletudser'],'Man bruger en saks til at skrive med.':['skrive'],
'Elefanten er et lille dyr med en lang snabel.':['Elefanten','snabel'],'Jorden drejer rundt om månen, og det tager et år.':['Jorden','år'],
'Man børster tænder to gange om dagen, så de ikke får bumser.':['tænder'],'Vikingerne sejlede rundt i lange fly.':['Vikingerne','sejlede']};
const fejlSaet=(nm,lo,four)=>fromBank(nm,FS.filter(x=>x[0]>=lo),(i,L)=>{const ws=uniq(i[1].replace(/[.!?,]/g,'').split(' ')).filter(w=>w!==i[2]&&w.length>1&&!(FSUD[i[1]]||[]).includes(w));
  return mc(`Et ord passer ikke ind i sætningen. Find det. ${lw(i[1])}`,i[2],ws,four?4:Math.max(3,cnt(L)),{skill:'lfor',noRead:true,rtype:'m',hint:'Læs sætningen langsomt. Hvilket ord får den til at lyde mærkelig?',explain:i[3]})});
const fejlB=fejlSaet('l1_fejlSaet',1),fejlA=fejlSaet('l1_fejlSaetA',2,true);
const GD=[
[1,'Jeg er gul og rund. Jeg skinner om dagen.','Solen',['Månen','Bilen','Fisken']],[1,'Jeg siger mjav. Jeg elsker mælk.','En kat',['En hund','En ko','En fugl']],
[1,'Jeg har fire hjul. Jeg kører på vejen.','En bil',['En fisk','En bold','En sko']],[1,'Jeg er kold og sød. Du slikker på mig.','En is',['En sko','En bog','En suppe']],
[1,'Jeg har blade og en tyk stamme. Fuglene bor i mig.','Et træ',['En sten','En bil','En bold']],[1,'Jeg har to vinger og kan synge.','En fugl',['En fisk','En bil','En sten']],
[2,'Jeg har tal og to visere. Du kan se, hvad klokken er.','Et ur',['En bog','En lampe','En kop']],[2,'Jeg har sider og bogstaver. Du læser i mig.','En bog',['En sko','En stol','En bold']],
[2,'Jeg er rund og hvid. Man kan sparke til mig.','En fodbold',['En banan','En sko','En bog']],[2,'Jeg falder fra himlen, og du bliver våd.','Regn',['Sol','Månen','Et blad']],
[2,'Jeg har otte ben og laver et net.','En edderkop',['En bi','En fisk','En kat']],[2,'Jeg er lang og gul. Aben elsker mig.','En banan',['En citron','Et æble','En bold']],
[2,'Jeg har en snabel og store ører.','En elefant',['En mus','En giraf','En hund']],[3,'Jeg har tænder, men jeg kan ikke bide. Du bruger mig i håret.','En kam',['En hund','En ske','En kop']],
[3,'Jeg bliver større, jo mere du tager fra mig.','Et hul',['En kage','En bog','En pose']],[3,'Jeg løber, men har ingen ben. Jeg kan blive til is.','Vand',['En hest','En bil','Et tog']],
[3,'Jeg har en hals, men intet hoved. Du fylder mig med saft.','En flaske',['En giraf','En kat','En bog']],[3,'Jeg har mange sider, men du kan ikke spise mig. Du kan låne mig på biblioteket.','En bog',['En kage','En tallerken','En avis med ost']],
[3,'Jeg bliver våd, når jeg tørrer dig. Jeg hænger på badeværelset.','Et håndklæde',['En sko','En kop','En bold']],[3,'Jeg lyser i mørket og står på et bord. Du tænder mig med en kontakt.','En lampe',['En stol','En sko','En bog']],
];
const gaadeQ=(nm,lo,hi,four)=>fromBank(nm,GD.filter(x=>x[0]>=lo&&x[0]<=hi),(i,L)=>mc('Hvad er det?',i[2],i[3],four?4:nc(L),{skill:'lfor',reading:rd(i[1]),rtype:'m',hint:'Læs gåden igen. Hvilke ord fortæller dig mest om, hvad det er?'}));
const gaadeB=gaadeQ('l1_gaade',1,2),gaadeA=gaadeQ('l1_gaadeA',2,3,true);

/* ---------- Skriv selv ---------- */
const SKR=[
['Skriv om din skole. Hvad kan du godt lide?','Jeg har skrevet, hvad jeg kan lide.','Jeg har skrevet mindst én hel sætning.','Jeg har skrevet, hvorfor jeg kan lide det.','Jeg har brugt ordet »fordi«.'],
['Skriv om dit yndlingsdyr. Hvad hedder det, og hvad kan det?','Dyrets navn står med stort bogstav.','Jeg har skrevet, hvad dyret kan.','Jeg har skrevet, hvordan dyret ser ud.','Jeg har brugt mindst tre tillægsord.'],
['Skriv, hvad du godt kan lide at spise.','Jeg har skrevet mindst to slags mad.','Min sætning slutter med punktum.','Jeg har skrevet, hvorfor jeg kan lide maden.','Jeg har brugt både »og« og »men«.'],
['Skriv om vejret i dag. Hvad tager du på?','Jeg har skrevet, hvordan vejret er.','Min sætning starter med stort bogstav.','Jeg har skrevet, hvad jeg kan lave i det vejr.','Jeg har skrevet mindst to sætninger.'],
['Skriv om en i din familie.','Jeg har skrevet personens navn med stort bogstav.','Jeg har skrevet mindst én hel sætning.','Jeg har skrevet, hvad vi laver sammen.','Jeg har skrevet, hvad jeg godt kan lide ved personen.'],
['Skriv om en tur i skoven eller på stranden.','Jeg har skrevet, hvor jeg var.','Jeg har skrevet mindst én hel sætning.','Jeg har skrevet, hvad jeg så og hørte.','Jeg har brugt ord fra teksten, jeg har læst.'],
['Skriv om en fest, du har været til.','Jeg har skrevet, hvem der var med.','Min sætning slutter med punktum.','Jeg har skrevet, hvad vi spiste og legede.','Jeg har skrevet både begyndelse og slutning.'],
['Skriv om en leg eller en sport, du kan lide.','Jeg har skrevet, hvad legen hedder.','Jeg har skrevet mindst én hel sætning.','Jeg har skrevet, hvordan man gør.','Jeg har skrevet, hvem man leger med.'],
['Skriv om en tur med bus eller tog.','Jeg har skrevet, hvor jeg skulle hen.','Min sætning starter med stort bogstav.','Jeg har skrevet, hvad jeg så ud af vinduet.','Jeg har skrevet mindst to sætninger.'],
['Skriv om et eventyrdyr, du selv finder på.','Jeg har skrevet dyrets navn.','Jeg har skrevet mindst én hel sætning.','Jeg har skrevet, hvad dyret kan, som ingen andre kan.','Jeg har skrevet en lille historie med begyndelse og slutning.'],
];
const skriv=d=>mk('skriv',L=>{const s=SKR[d],av=L>=3;
  return {kind:'skriv',skill:'lfor',prompt:`<b>Skriv selv.</b> ${s[0]}`,answer:'(skriv selv)',min:av?8:5,checks:[s[1],s[2],...(av?[s[3],s[4]]:[]),'Jeg har læst min tekst højt for mig selv.'],
    hint:av?'Skriv mindst 8 ord. Gå tjeklisten igennem til sidst.':'Skriv mindst 5 ord. Gå tjeklisten igennem til sidst.',explain:''}});

/* ---------- Tekster ---------- */
const TQ={};
const talen=(id,t,cuts)=>{const [title,ss,qs]=t,lv={};[1,2,3].forEach(L=>{const k=cuts[L-1];lv[L]=[[ss.slice(0,k).join(' '),qs.filter(x=>x[0]<=k).map(x=>x.slice(1))]]});
  return TF.LAES.tale(id,title,lv)};

/* Basis: 6 sætninger; niveau 1–3 viser 4, 5 og 6 sætninger. [krævede sætninger, type, spørgsmål, rigtigt, forkert ×3, forklaring?] */
const BT=[
['Første skoledag',['Amir skal i skole i dag.','Han har en ny taske på ryggen.','I tasken ligger en madpakke og en blyant.','Ved døren står læreren og smiler.','Hun hedder Karen og har en grøn trøje på.','Amir sætter sig ved et bord ved siden af Ella.'],[
[1,'l','Hvem skal i skole i dag?','Amir','Ella','Karen','Mor'],[2,'l','Hvad har Amir på ryggen?','En ny taske','En grøn trøje','En madpakke','En blyant'],[2,'m','Hvordan har Amir det nok?','Han glæder sig','Han er sur','Han er syg','Han keder sig'],
[3,'l','Hvad ligger i tasken?','En madpakke og en blyant','En bold og en bog','Et æble og en saks','En trøje og en hue'],[4,'l','Hvem står ved døren?','Læreren','Ella','Mor','Amir'],[5,'l','Hvilken farve har Karens trøje?','Grøn','Rød','Blå','Gul'],
[6,'m','Hvem er Ella nok?','En i klassen','Amirs lærer','Amirs mor','Skolens hund'],[3,'o:madpakke','','Mad, man tager med til skole','Et sted at sove','En slags sko','En bog om mad']]],
['Frikvarter',['Klokken ringer, og det er frikvarter.','Alle børnene løber ud på skolegården.','Selma og Bo spiller bold.','Bo sparker bolden højt op i luften.','Bolden lander på taget, og Bo bliver ked af det.','Så henter pedellen en stige og tager bolden ned.'],[
[1,'l','Hvad sker der, da klokken ringer?','Det bliver frikvarter','Det bliver nat','Skolen lukker','Børnene spiser'],[2,'l','Hvor løber børnene hen?','Ud på skolegården','Hjem til mor','Ind i klassen','Op på taget'],[3,'l','Hvad spiller Selma og Bo?','Bold','Kort','Skak','Musik'],
[4,'l','Hvor højt sparker Bo bolden?','Højt op i luften','Ind i målet','Ned i en vandpyt','Over til Selma'],[5,'l','Hvor lander bolden?','På taget','I målet','I en vandpyt','I et træ'],[5,'m','Hvorfor bliver Bo ked af det?','Han kan ikke nå bolden','Han har tabt spillet','Selma er gået','Han har ondt i foden'],
[6,'l','Hvem henter bolden ned?','Pedellen','Selma','Læreren','Bo'],[2,'o:frikvarter','','En pause mellem timerne','En lang ferie','En time med regning','En tur i skoven']]],
['Katten Mille',['Mille er en lille grå kat.','Hun bor hos Ayan og hans mor.','Mille elsker at sove i en kurv ved vinduet.','Hver morgen får hun mælk i en blå skål.','En dag sidder en fugl på vindueskarmen.','Mille spidser ørerne og kigger, men fuglen flyver væk.'],[
[1,'l','Hvad hedder katten?','Mille','Ayan','Fugl','Mor'],[1,'l','Hvilken farve er katten?','Grå','Sort','Hvid','Gul'],[2,'l','Hvem bor Mille hos?','Ayan og hans mor','Ayan og hans far','Kun Ayan','En dame i byen'],
[3,'l','Hvor sover Mille?','I en kurv ved vinduet','I en seng','På sofaen','Under bordet'],[4,'l','Hvad får hun hver morgen?','Mælk i en blå skål','Fisk i en rød skål','Vand i et glas','Brød med ost'],[6,'m','Hvorfor spidser Mille ørerne?','Hun hører og ser fuglen','Hun er bange for kurven','Hun er sulten','Hun vil sove'],
[6,'m','Hvad vil Mille nok gerne med fuglen?','Fange den','Give den mælk','Sove sammen med den','Tegne den'],[3,'o:elsker','','Holder meget af','Er bange for','Er træt af','Ser aldrig']]],
['Tur i zoo',['Klassen skal i zoo i dag.','Alle har madpakke og drikkedunk med.','Først ser de på aberne, som hopper rundt i træerne.','Så kommer de til løven, der brøler højt.','Selma holder sig for ørerne og griner.','Til sidst får de en is ved udgangen.'],[
[1,'l','Hvor skal klassen hen?','I zoo','I skoven','På stranden','I biografen'],[2,'l','Hvad har alle med?','Madpakke og drikkedunk','Bold og cykel','Bøger og blyanter','Is og saft'],[3,'l','Hvad ser de først?','Aberne','Løven','Isen','Elefanterne'],
[4,'l','Hvad gør løven?','Brøler højt','Sover i skyggen','Hopper i træer','Spiser en is'],[5,'m','Hvorfor holder Selma sig for ørerne?','Brølet er højt','Hun fryser','Hun er sulten','Hun har ondt'],[4,'o:brøler','','Larmer med dyb stemme','Spiser meget hurtigt','Hopper højt','Sover roligt'],
[6,'l','Hvad får de til sidst?','En is','En kage','En bold','En bog'],[6,'m','Hvordan har børnene det nok?','De har haft en god dag','De er bange hele dagen','De er sure','De keder sig']]],
['Boller hos mormor',['Mormor står i køkkenet og bager.','Hun har mel på næsen og et blåt forklæde på.','Karim og Liv hjælper med at ælte dejen.','Så sætter mormor bollerne i ovnen.','Snart dufter hele huset af friskbagte boller.','Børnene spiser tre boller hver med smør.'],[
[1,'l','Hvem bager?','Mormor','Karim','Liv','Mor'],[2,'l','Hvad har mormor på næsen?','Mel','Maling','Sne','Smør'],[2,'l','Hvad slags forklæde har hun på?','Et blåt','Et rødt','Et gult','Et grønt'],
[3,'l','Hvem hjælper med dejen?','Karim og Liv','Mormor og far','Kun Karim','Kun Liv'],[4,'l','Hvor sætter mormor bollerne?','I ovnen','I køleskabet','På bordet','I skabet'],[5,'l','Hvad dufter huset af?','Friskbagte boller','Fisk','Maling','Blomster'],
[6,'l','Hvor mange boller får hvert barn?','Tre','To','Fire','Én'],[3,'o:ælte','','Trykke og folde dejen','Skære dejen i stykker','Smage på dejen','Hælde dejen ud']]],
['Pandekager',['Det er søndag, og far laver pandekager.','Han blander mel, æg og mælk i en stor skål.','Så varmer han panden og hælder lidt dej på.','Dejen bliver gylden, og pandekagen skal vendes.','Far kaster den højt op i luften.','Pandekagen lander på gulvet, og hele familien griner.'],[
[1,'l','Hvem laver pandekager?','Far','Mor','Mormor','Ida'],[1,'l','Hvilken dag er det?','Søndag','Mandag','Fredag','Lørdag'],[2,'l','Hvad blander far i skålen?','Mel, æg og mælk','Sukker og salt','Vand og saft','Ost og smør'],
[3,'l','Hvad hælder han på panden?','Dej','Saft','Sand','Mælk'],[4,'o:gylden','','Lysebrun som guld','Helt sort','Hvid som sne','Rød som en rose'],[5,'l','Hvor højt kaster far pandekagen?','Højt op i luften','Ud ad vinduet','Ned i skålen','Over til Ida'],
[6,'m','Hvorfor griner familien?','Pandekagen faldt ned','De har spist for meget','Far har glemt mel','Panden er varm'],[6,'m','Hvad skal far nok gøre bagefter?','Lave en ny pandekage','Gå i seng','Vaske bilen','Købe is']]],
['Regn',['Det regner i dag.','Zainab tager sin gule regnjakke på.','Hun finder også sine røde gummistøvler.','Udenfor er der store vandpytter.','Zainab hopper i den største vandpyt.','Vandet sprøjter op, og hun bliver helt våd.'],[
[1,'l','Hvordan er vejret?','Det regner','Solen skinner','Det sner','Det blæser'],[2,'l','Hvad tager Zainab på?','En gul regnjakke','En rød hue','En blå trøje','En grøn kjole'],[3,'l','Hvilken farve har gummistøvlerne?','Røde','Gule','Blå','Grønne'],
[4,'l','Hvad er der udenfor?','Store vandpytter','Meget sne','Mange blade','Tørt græs'],[5,'l','Hvor hopper hun?','I den største vandpyt','Ind i huset','På sofaen','I badekarret'],[6,'m','Hvorfor bliver hun våd?','Vandet sprøjter op','Hun glemmer sin jakke','Hun går i bad','Det sner'],
[6,'m','Hvordan har Zainab det nok?','Glad','Ked af det','Bange','Træt og sur'],[4,'o:vandpytter','','Små søer af regnvand på jorden','Store bjerge','Høje træer','Varme kopper']]],
['Sne',['I nat har det sneet.','Nu er hele haven hvid.','Mads og Ella tager varmt tøj på.','De ruller en stor snebold og en mindre.','De sætter dem oven på hinanden og lægger en gulerod som næse.','»Nu har vi en snemand!« råber Ella.'],[
[1,'l','Hvornår sneede det?','I nat','I går middag','I morges','I sidste uge'],[2,'l','Hvilken farve er haven?','Hvid','Grøn','Gul','Blå'],[3,'l','Hvad tager børnene på?','Varmt tøj','Badetøj','Skjorter','Sandaler'],
[4,'l','Hvad ruller de?','To snebolde','To kager','En bold','En kasse'],[5,'l','Hvad bruger de som næse?','En gulerod','En sten','En pind','En kæp'],[6,'l','Hvem råber?','Ella','Mads','Mor','Læreren'],
[5,'m','Hvorfor skal den store snebold nederst?','Den skal bære den lille','Den er pænest','Den er koldest','Den er hvidest'],[6,'m','Hvordan har børnene det nok?','De er glade','De er syge','De er sultne','De er sure']]],
['Lillebror',['Aya har en lillebror, der hedder Sam.','Sam er to år og kan lige gå.','Han tager altid Ayas bamse.','Aya bliver sur og råber: »Giv mig den!«','Sam begynder at græde.','Så giver Aya ham et knus og lader ham beholde bamsen en time.'],[
[1,'l','Hvad hedder lillebror?','Sam','Aya','Ali','Ole'],[2,'l','Hvor gammel er Sam?','To år','Fem år','Syv år','Ét år'],[3,'l','Hvad tager Sam altid?','Ayas bamse','Ayas bog','Ayas sko','Ayas bold'],
[4,'l','Hvad råber Aya?','Giv mig den!','Tag den!','Kom her!','Hold op!'],[4,'o:sur','','Vred og i dårligt humør','Meget glad','Meget træt','Meget bange'],[5,'m','Hvorfor græder Sam?','Aya råber ad ham','Han har ondt i foden','Han er sulten','Han er alene'],
[6,'m','Hvorfor giver Aya ham bamsen?','Hun vil gerne trøste ham','Hun er træt af bamsen','Hun skal i skole','Hun har fået en ny'],[6,'l','Hvor længe må Sam have bamsen?','En time','En dag','Et minut','En uge']]],
['Hos farfar',['Farfar bor i et lille hus med have.','I dag besøger Oscar ham.','De sidder på bænken og drikker saft.','Farfar fortæller om dengang, han var dreng.','Han havde en hest, som hed Blis.','Oscar smiler og vil gerne høre mere.'],[
[1,'l','Hvor bor farfar?','I et lille hus med have','I en lejlighed','På en gård','På et skib'],[2,'l','Hvem besøger farfar?','Oscar','Ali','Mor','Læreren'],[3,'l','Hvad drikker de?','Saft','Mælk','Te','Kaffe'],
[3,'l','Hvor sidder de?','På bænken','I sofaen','I bilen','På gulvet'],[4,'l','Hvad fortæller farfar om?','Da han var dreng','Sin nye bil','En rejse til månen','Sit arbejde i dag'],[5,'l','Hvad hed hesten?','Blis','Bamse','Oscar','Fido'],
[6,'m','Hvordan synes Oscar, at besøget er?','Hyggeligt','Kedeligt','Farligt','Koldt'],[6,'m','Hvad vil Oscar nok gøre bagefter?','Bede farfar fortælle mere','Gå i seng med det samme','Lege med bamser','Regne lektier']]],
['Strandturen',['Familien tager til stranden.','Solen skinner, og vandet er blåt.','Noor bygger et slot af sand.','Hendes bror graver en grav rundt om slottet.','Så kommer en stor bølge og fylder graven med vand.','Slottet står stadig, og børnene jubler.'],[
[1,'l','Hvor tager familien hen?','Til stranden','Til skoven','Til byen','Til bageren'],[2,'l','Hvordan er vejret?','Solen skinner','Det regner','Det sner','Det tordner'],[3,'l','Hvad bygger Noor?','Et slot af sand','Et hus af klodser','En snemand','En bro'],
[4,'l','Hvad graver hendes bror?','En grav rundt om slottet','Et hul til en skat','En vej','En kanal til havet'],[5,'l','Hvad fylder graven med vand?','En stor bølge','Regnen','En spand','Børnene'],[6,'m','Hvorfor jubler børnene?','Slottet står stadig','De skal hjem','De har fundet en skat','Det regner'],
[6,'m','Hvad hjalp slottet nok?','Graven tog vandet','Solen tørrede det','Noor holdt det','Der var en mur'],[5,'o:bølge','','En stor vandrulle på havet','En lille sten','En blød pude','En kold is']]],
['Skoven',['Børnene går en tur i skoven.','Træerne er høje, og der er mørkt og stille.','Lasse finder en kogle og en pind.','Pludselig hører de en høj lyd fra et træ.','Det er en ugle, der skriger højt.','Alle kigger op og ser dens store gule øjne.'],[
[1,'l','Hvor går børnene hen?','I skoven','På marken','Til stranden','Til legepladsen'],[2,'l','Hvordan er der i skoven?','Mørkt og stille','Lyst og larmende','Varmt og tørt','Koldt og snavset'],[3,'l','Hvad finder Lasse?','En kogle og en pind','En sten og en bog','En bold og en kasse','En fugl og en kat'],
[4,'l','Hvad hører de?','En høj lyd fra et træ','En bil','En sang','Et tog'],[5,'l','Hvilket dyr er det?','En ugle','En ræv','Et egern','En kat'],[6,'l','Hvilken farve har dens øjne?','Gule','Grønne','Blå','Sorte'],
[6,'m','Hvordan har børnene det nok?','De er spændte','De sover','De er sure','De er sultne'],[2,'o:stille','','Uden lyd','Meget stærkt','Meget hurtigt','Meget koldt']]],
['Fødselsdag',['I dag har Tuva fødselsdag.','Hun fylder syv år.','Mor har bagt en stor chokoladekage.','Gæsterne kommer, og hver især har en gave med.','Alle synger fødselsdagssangen.','Tuva puster alle lysene ud i ét åndedrag.'],[
[1,'l','Hvem har fødselsdag?','Tuva','Mor','Ali','Læreren'],[2,'l','Hvor gammel bliver Tuva?','Syv år','Seks år','Otte år','Fem år'],[3,'l','Hvad har mor bagt?','En chokoladekage','En gulerodskage','Boller','Pandekager'],
[4,'l','Hvad har gæsterne med?','En gave hver','En kage hver','En bold til alle','Ingenting'],[4,'o:gæsterne','','De, der kommer på besøg','De, der bager','De, der rydder op','De, der sover'],[5,'l','Hvad synger de?','Fødselsdagssangen','En julesang','En vuggevise','Et rim'],
[6,'l','Hvad gør Tuva til sidst?','Puster lysene ud','Åbner gaverne','Går i seng','Danser'],[6,'m','Hvordan har Tuva det nok?','Glad','Sur','Syg','Bange']]],
['Jul',['Det er juleaften.','Familien står rundt om juletræet og synger.','Træet er pyntet med røde kugler og lys.','Bagefter får alle risengrød med en mandel i.','Jonas finder mandlen og får en marcipangris.','Han deler den med sin søster.'],[
[1,'l','Hvilken aften er det?','Juleaften','Nytårsaften','Fastelavn','Påskeaften'],[2,'l','Hvad står familien rundt om?','Juletræet','Bordet','Sofaen','Bilen'],[3,'l','Hvordan er træet pyntet?','Med røde kugler og lys','Med blomster','Med balloner','Med sne'],
[4,'l','Hvad får de at spise?','Risengrød','Pizza','Pandekager','Fisk'],[5,'l','Hvem finder mandlen?','Jonas','Hans søster','Mor','Far'],[5,'l','Hvad får Jonas?','En marcipangris','En bold','En cykel','En bog'],
[6,'m','Hvad viser det, at Jonas deler?','Han er rar','Han er sur','Han er sulten','Han er træt'],[6,'m','Hvordan er stemningen nok?','Hyggelig','Trist','Vred','Kedelig']]],
['Fodbold',['Omar har fodboldtræning i dag.','Han tager sine støvler og sin trøje med.','Træneren stiller seks kegler op på banen.','Børnene skal dribble mellem keglerne.','Omar er hurtigst og rammer ikke en eneste kegle.','Træneren klapper og siger: »Flot gået!«'],[
[1,'l','Hvad skal Omar i dag?','Til fodboldtræning','Til svømning','I skole','Til tandlæge'],[2,'l','Hvad tager han med?','Støvler og trøje','Cykel og hjelm','Ketsjer og bold','Håndklæde'],[3,'l','Hvor mange kegler stiller træneren op?','Seks','Tre','Ti','Otte'],
[4,'l','Hvad skal børnene gøre?','Dribble mellem keglerne','Løbe rundt om banen','Sparke hårdt mod målet','Hoppe over keglerne'],[4,'o:dribble','','Føre bolden med fødderne','Sparke bolden væk','Gribe bolden','Tabe bolden'],[5,'l','Hvem er hurtigst?','Omar','Træneren','Et andet barn','Ingen'],
[6,'m','Hvorfor klapper træneren?','Omar gør det godt','Træningen er slut','Der er mål','Det regner'],[6,'m','Hvordan har Omar det nok?','Stolt','Ked af det','Bange','Sur']]],
['Svømning',['Tirsdag har Liva svømning.','Hun tager badetøj og et håndklæde i tasken.','I hallen skal alle tage et brusebad først.','Så hopper de i det varme vand.','Livas bedste ven, Bo, kan allerede svømme på ryggen.','Liva øver sig, og snart kan hun også.'],[
[1,'l','Hvilken dag har Liva svømning?','Tirsdag','Mandag','Torsdag','Fredag'],[2,'l','Hvad tager hun med?','Badetøj og håndklæde','Cykel og hue','Sko og bold','Bog og blyant'],[3,'l','Hvad skal alle gøre først?','Tage et brusebad','Hoppe i vandet','Spise en bolle','Tage sko på'],
[3,'o:brusebad','','At vaske sig under vandet','At hoppe i vand','At tørre sig','At spise is'],[4,'l','Hvordan er vandet?','Varmt','Koldt','Frosset','Beskidt'],[5,'l','Hvad kan Bo?','Svømme på ryggen','Dykke','Hoppe på hovedet','Ro en båd'],
[6,'m','Hvad gør Liva for at blive bedre?','Hun øver sig','Hun giver op','Hun går hjem','Hun spiser mere'],[6,'m','Hvordan har Liva det nok til sidst?','Glad og stolt','Sur','Syg','Bange']]],
['Bussen',['Hver morgen tager Emil bussen til skole.','Han står ved stoppestedet sammen med sin ven Karim.','Bussen er gul og har store vinduer.','Emil viser sit buskort til chaufføren.','De sætter sig bagerst og kigger ud ad vinduet.','Efter ti minutter trykker Karim på stopknappen.'],[
[1,'l','Hvad tager Emil hver morgen?','Bussen til skole','Cyklen til skole','Toget til byen','Bilen med mor'],[2,'l','Hvem står sammen med Emil?','Karim','Ali','Oscar','Mads'],[3,'l','Hvilken farve er bussen?','Gul','Rød','Blå','Hvid'],
[4,'l','Hvad viser Emil chaufføren?','Sit buskort','Sin bog','Sin madpakke','Sin taske'],[4,'o:chaufføren','','Den, der kører bussen','Den, der sælger is','Den, der bager brød','Den, der maler biler'],[5,'l','Hvor sætter de sig?','Bagerst','Forrest','Ved døren','På gulvet'],
[6,'l','Hvad trykker Karim på?','Stopknappen','Dørklokken','En lampe','Et ur'],[6,'m','Hvorfor trykker Karim på knappen?','Bussen skal standse','Bussen skal køre hurtigere','Han skal ringe','Han vil have lys']]],
['Brandbilen',['Brandbilen holder foran skolen.','Børnene må komme tæt på.','Brandmanden hedder Peter og har en gul hjelm på.','Han viser dem en lang slange.','»Slangen bruger vi til at slukke ild med,« siger han.','Så må hvert barn prøve at tage hjelmen på.'],[
[1,'l','Hvor holder brandbilen?','Foran skolen','Ved biblioteket','Ved søen','I skoven'],[2,'l','Hvad må børnene?','Komme tæt på','Køre bilen','Slukke ild','Tage slangen med'],[3,'l','Hvad hedder brandmanden?','Peter','Paul','Palle','Peder'],
[3,'l','Hvilken hjelm har han?','En gul','En rød','En blå','En grøn'],[4,'l','Hvad viser han dem?','En lang slange','En stige','En bold','En kasse'],[5,'l','Hvad bruger man slangen til?','At slukke ild med','At vande blomster','At køre børn','At male vægge'],
[6,'m','Hvad synes børnene nok om besøget?','At det er spændende','At det er kedeligt','At det er farligt','At det er koldt'],[6,'l','Hvad må hvert barn prøve?','At tage hjelmen på','At køre bilen','At holde slangen','At trykke på sirenen']]],
['Dragen',['I et højt bjerg bor en lille drage.','Den hedder Gnist og er grøn.','Gnist kan blæse ild, men kun en lille smule.','De andre drager griner af ham.','En dag er der mørkt i hulen, og de andre kan ikke se.','Gnist tænder et lille bål, og nu kan alle se.'],[
[1,'l','Hvor bor dragen?','I et højt bjerg','I en skov','I et slot','I en sø'],[2,'l','Hvad hedder dragen?','Gnist','Pip','Bjørn','Flamme'],[2,'l','Hvilken farve har han?','Grøn','Rød','Blå','Gul'],
[3,'l','Hvor meget ild kan han blæse?','Kun en lille smule','Meget stor ild','Slet ingen','En hel skov'],[4,'l','Hvad gør de andre drager?','Griner af ham','Hjælper ham','Går hjem','Synger'],[5,'l','Hvad sker der i hulen?','Det bliver mørkt','Der kommer sne','Der bliver varmt','Der kommer vand'],
[6,'m','Hvorfor er Gnists lille ild god?','Alle kan se i mørket','Den smelter bjerget','Den skræmmer hulen','Den laver mad'],[6,'m','Hvad har Gnist nok lært?','At han er god til noget','At han skal skjule sig','At ild er farlig','At bjerge er høje']]],
['Robotten',['Mads har bygget en robot af pap og tape.','Den hedder Bip og har to store øjne af knapper.','Bip kan ikke gå, men Mads kan skubbe den.','Mads lader som om, at Bip kan tale.','»Goddag!« siger Bip med en dyb stemme.','Lillesøster Maja griner og klapper.'],[
[1,'l','Hvad har Mads bygget?','En robot af pap og tape','Et slot af sand','Et fly af træ','En bil af ler'],[2,'l','Hvad hedder robotten?','Bip','Bop','Mads','Maja'],[2,'l','Hvad er øjnene lavet af?','Knapper','Sten','Perler','Papir'],
[3,'l','Hvordan kommer robotten rundt?','Mads skubber den','Den går selv','Den flyver','Den kører på hjul'],[4,'l','Hvad lader Mads som om?','At Bip kan tale','At Bip kan flyve','At Bip kan løbe','At Bip kan synge'],[5,'l','Hvad siger Bip?','Goddag!','Farvel!','Hurra!','Hej hej!'],
[6,'m','Hvem siger egentlig »Goddag«?','Mads','Maja','Bip','Mor'],[6,'m','Hvordan har Maja det nok?','Hun synes, det er sjovt','Hun er bange','Hun er sur','Hun er træt']]],
];

/* Avanceret: 8 sætninger; niveau 1–3 viser 6, 7 og 8 sætninger */
const AT=[
['Ny i klassen',['Det er mandag morgen, og Amira står ved døren til 1.b.','Hun er lige flyttet til byen og kender ingen.','Hendes mave føles som en sten.','Læreren, Peter, smiler og viser hende en plads ved vinduet.','Ved siden af sidder en dreng med briller, som hedder Jonas.','I frikvarteret spørger han, om hun vil spille kort.','Amira nikker, og stenen i maven bliver lidt mindre.','Da klokken ringer, ønsker hun næsten, at pausen var længere.'],[
[1,'l','Hvilken klasse går Amira i?','1.b','1.a','2.b','3.b'],[2,'l','Hvorfor kender Amira ingen?','Hun er lige flyttet til byen','Hun er syg','Hun kommer for sent','Hun er ny lærer'],[3,'m','Hvorfor føles hendes mave som en sten?','Hun er nervøs','Hun har spist for meget','Hun har ondt i halsen','Hun er meget sulten'],
[4,'l','Hvor får Amira en plads?','Ved vinduet','Ved døren','Bagerst','Ved tavlen'],[5,'l','Hvem sidder ved siden af hende?','Jonas','Peter','Læreren','En pige'],[6,'l','Hvad spørger Jonas om?','Om hun vil spille kort','Om hun vil have en is','Om hun kan lide skolen','Om hun vil gå hjem'],
[7,'m','Hvad betyder det, at stenen bliver mindre?','Hun bliver mindre nervøs','Hun bliver meget syg','Hun bliver sulten','Hun finder en sten'],[8,'m','Hvorfor ønsker hun, at pausen var længere?','Hun hygger sig','Hun er træt','Hun skal på toilettet','Hun har glemt sin taske'],[6,'b','Hvad handler historien om?','At det kan blive godt at starte på ny','At man aldrig skal flytte','At kort er sjove','At læreren er streng']]],
['Sådan bliver en bog til',['En bog begynder med en idé i hovedet på en forfatter.','Forfatteren skriver historien, og det kan tage mange måneder.','Derefter læser en redaktør teksten og kommer med forslag.','En tegner laver billederne, så bogen bliver spændende at kigge i.','Når teksten og billederne er færdige, sender man dem til et trykkeri.','Trykkeriet bruger store maskiner til at printe siderne.','Siderne bliver bundet sammen og får et omslag.','Til sidst kører bøgerne ud til butikker og biblioteker.'],[
[1,'l','Hvor begynder en bog?','Med en idé','Med et trykkeri','Med en tegning','Med en butik'],[2,'l','Hvem skriver historien?','Forfatteren','Redaktøren','Tegneren','Bibliotekaren'],[3,'l','Hvad gør redaktøren?','Læser teksten og kommer med forslag','Tegner billederne','Printer siderne','Kører bøgerne ud'],
[3,'o:redaktør','','En, der hjælper med at gøre teksten bedre','En, der kører busser','En, der bager boller','En, der fisker'],[4,'m','Hvorfor er der billeder i bogen?','Så den bliver spændende at kigge i','Så den bliver tungere','Så den kan stå op','Så den ikke går i stykker'],[5,'l','Hvor sender man teksten og billederne hen?','Til et trykkeri','Til en butik','Til et bibliotek','Til en skole'],
[6,'l','Hvad bruger trykkeriet?','Store maskiner','Små blyanter','Sakse','Lime'],[7,'l','Hvad sker der med siderne?','De bliver bundet sammen','De bliver smidt ud','De bliver malet','De bliver klippet i stykker'],[8,'m','Hvorfor kører bøgerne ud til biblioteker?','Så man kan låne dem','Så de kan få nye billeder','Så de kan blive skrevet','Så de kan blive gemt']]],
['Ræven i haven',['Hver nat hører Mikkel en lyd i haven.','Han kigger ud ad vinduet, men ser kun mørke.','En aften sætter han en lommelygte i vindueskarmen.','Pludselig lyser to gule øjne i lyset.','Det er en lille ræv, som leder efter mad.','Den snuser til komposten og finder en gammel æbleskrog.','Mikkel holder vejret, for han vil ikke skræmme den.','Næste aften lægger han en bolle ud, og ræven kommer igen.'],[
[1,'l','Hvad hører Mikkel hver nat?','En lyd i haven','En sang','En klokke','Et tog'],[2,'l','Hvad ser han, da han kigger ud?','Kun mørke','En ræv','En kat','En mand'],[3,'l','Hvad sætter han i vindueskarmen?','En lommelygte','En lampe','Et stearinlys','En bold'],
[4,'l','Hvad lyser i lyset?','To gule øjne','To røde lys','En hvid pels','En lang hale'],[5,'l','Hvad leder ræven efter?','Mad','En ven','Sin hule','En kat'],[6,'l','Hvad finder den?','En æbleskrog','En fisk','En pølse','En bolle'],
[7,'m','Hvorfor holder Mikkel vejret?','Han vil ikke skræmme ræven','Han er forkølet','Han er træt','Han har ondt'],[8,'m','Hvorfor lægger han en bolle ud?','Han vil have ræven til at komme igen','Han vil af med bollen','Han er sulten','Han vil have en kat'],[8,'b','Hvad viser historien om Mikkel?','Han er nysgerrig og rar mod dyr','Han er bange for mørke','Han er sur på ræve','Han hader haver']]],
['Pindsvinet',['Pindsvinet er et lille dyr med mange pigge på ryggen.','Når det bliver bange, ruller det sig sammen til en kugle.','Piggene stikker ud til alle sider og beskytter dyret.','Pindsvinet kommer ud om aftenen og natten.','Det spiser snegle, orme og biller.','Om efteråret samler det blade og græs til et vinterhi.','Så sover det hele vinteren, og det kalder man vinterdvale.','Først når foråret kommer, vågner pindsvinet igen.'],[
[1,'l','Hvad har pindsvinet på ryggen?','Pigge','Fjer','Pels','Skæl'],[2,'l','Hvad gør det, når det bliver bange?','Ruller sig sammen','Løber væk','Klatrer i et træ','Svømmer'],[3,'m','Hvorfor er piggene vigtige?','De beskytter dyret','De holder det varmt','De hjælper det at flyve','De gør det hurtigt'],
[4,'l','Hvornår kommer pindsvinet ud?','Om aftenen og natten','Om morgenen','Midt på dagen','Kun i sne'],[5,'l','Hvad spiser pindsvinet?','Snegle, orme og biller','Gulerødder og kål','Fisk og kød','Brød og ost'],[6,'l','Hvad samler det om efteråret?','Blade og græs','Sten og pinde','Æbler og nødder','Penge og bøger'],
[6,'o:vinterhi','','Et sted at sove om vinteren','En ret mad','Et dyr med pigge','Et træ'],[7,'l','Hvad kalder man det, at det sover hele vinteren?','Vinterdvale','Natteleg','Forårsdvale','Dagdrøm'],[8,'m','Hvornår vågner pindsvinet?','Når foråret kommer','Når det sner','Når det er jul','Når det er nat']]],
['Sofies bagedag',['Sofie har sat sig for at bage en kage til sin fars fødselsdag.','Hun finder opskriften i en gammel kogebog.','Der skal bruges mel, sukker, æg, smør og kakao.','Hun vejer alt omhyggeligt og rører det sammen i en stor skål.','Pludselig opdager hun, at hun har glemt at tænde ovnen.','Hun skynder sig at skubbe formen ind, selvom ovnen kun er lunken.','Efter en time kommer kagen ud, men den er flad som en pandekage.','Sofie og far griner og spiser den med flødeskum alligevel.'],[
[1,'l','Hvem skal kagen være til?','Sofies far','Sofies mor','Sofies ven','Sofies lærer'],[2,'l','Hvor finder hun opskriften?','I en gammel kogebog','På internettet','Hos naboen','I en avis'],[3,'l','Hvad skal der bruges til kagen?','Mel, sukker, æg, smør og kakao','Kun mel og vand','Æbler og kanel','Ost og skinke'],
[4,'o:omhyggeligt','','Med stor omtanke','Meget hurtigt','Uden at kigge','Med lukkede øjne'],[5,'l','Hvad har hun glemt?','At tænde ovnen','At købe mel','At vaske hænder','At ringe til far'],[6,'m','Hvorfor bliver kagen flad?','Ovnen var ikke varm nok','Der var for meget flødeskum','Skålen var for stor','Sofie var for sulten'],
[7,'m','Hvad betyder det, at den er flad som en pandekage?','Den er meget fladt bagt','Den er meget høj','Den er rund som en bold','Den er blå'],[8,'m','Hvordan tager Sofie og far det?','De tager det med et smil','De bliver vrede','De kaster kagen ud','De græder'],[8,'b','Hvad kan man lære af historien?','Det går an, at ting ikke bliver perfekte','Man skal aldrig bage','Man skal altid bage alene','Kage skal være flad']]],
['Fra korn til brød',['Brød begynder som korn på en mark.','Bonden sår kornet om foråret, og det vokser hele sommeren.','Om efteråret høster en mejetærsker kornet.','Kornet bliver kørt til en mølle.','I møllen bliver kornene malet til mel.','Bageren blander melet med vand, gær og salt.','Dejen skal hæve i flere timer, før den kommer i ovnen.','Når brødet er bagt, kan det blive solgt i butikkerne.'],[
[1,'l','Hvor begynder brød?','Som korn på en mark','Som mel i en pose','Som dej i en skål','Som gær i en æske'],[2,'l','Hvornår sår bonden kornet?','Om foråret','Om efteråret','Om vinteren','Om natten'],[3,'l','Hvad høster kornet?','En mejetærsker','En bager','En mølle','En lastbil'],
[3,'o:høster','','Samler det, der er vokset','Planter nyt korn','Maler mel','Bager brød'],[4,'l','Hvor kører kornet hen?','Til en mølle','Til en skole','Til et bibliotek','Til en bager'],[5,'l','Hvad bliver kornene malet til?','Mel','Sukker','Salt','Gær'],
[6,'l','Hvad blander bageren melet med?','Vand, gær og salt','Mælk og smør','Sukker og kakao','Æg og olie'],[7,'m','Hvorfor skal dejen hæve?','Så brødet bliver luftigt','Så det bliver blåt','Så det bliver koldt','Så det kan fryses'],[8,'m','Hvorfor kommer brødet i butikkerne til sidst?','Så folk kan købe det','Så bonden kan så det','Så møllen kan male det','Så det kan hæve']]],
['Stormen',['Det blæste voldsomt, og træerne bøjede sig i alle retninger.','Ida og hendes lillebror sad i stuen og lyttede til stormen.','Pludselig gik lyset ud, og huset blev helt mørkt.','Lillebror begyndte at græde.','Ida fandt lommelygten og satte sig ved ham.','Hun fortalte en historie om en modig mus, der ikke var bange for vinden.','Lidt efter kom lyset tilbage, og stormen løjede af.','Lillebror smilede og spurgte, om hun ikke kunne fortælle en historie mere.'],[
[1,'l','Hvad skete der med træerne?','De bøjede sig i alle retninger','De væltede alle sammen','De blev grønne','De blev hvide'],[2,'l','Hvor sad børnene?','I stuen','I haven','I kælderen','I bilen'],[3,'l','Hvad skete der pludselig?','Lyset gik ud','Det begyndte at sne','Døren gik op','Hunden gøede'],
[4,'m','Hvorfor græder lillebror?','Han er bange for mørket','Han er sulten','Han har ondt i foden','Han er træt'],[5,'l','Hvad fandt Ida?','Lommelygten','Et stearinlys','En bog','En bamse'],[6,'l','Hvad fortalte hun om?','En modig mus','En stor ulv','En bange kat','En drage'],
[7,'m','Hvad betyder det, at stormen løjede af?','Den blev svagere','Den blev stærkere','Den blev varm','Den blev lysere'],[8,'m','Hvad viser det, at lillebror vil høre mere?','Han er blevet tryg','Han er blevet sur','Han har glemt alt','Han er blevet sulten'],[5,'b','Hvordan er Ida som storesøster?','Hun passer på sin lillebror','Hun driller ham','Hun er ligeglad','Hun løber væk']]],
['Hvorfor regner det?',['Regn begynder i havet, i søer og i åer.','Solen varmer vandet, så noget af det bliver til usynlig damp.','Dampen stiger op i luften, hvor det er koldere.','Oppe i højden bliver dampen til små vanddråber.','Mange dråber sammen danner en sky.','Når dråberne bliver for tunge, falder de ned som regn.','Regnen løber ned i åer og floder og ender igen i havet.','Sådan går vandet rundt i et kredsløb, som aldrig stopper.'],[
[1,'l','Hvor begynder regn?','I havet, i søer og i åer','I skyerne','I bjergene','I ørkenen'],[2,'l','Hvad sker der, når solen varmer vandet?','Noget bliver til damp','Det fryser til is','Det bliver blåt','Det forsvinder for altid'],[2,'o:usynlig','','Man kan ikke se den','Meget stor','Meget varm','Meget stærk'],
[3,'l','Hvor stiger dampen hen?','Op i luften','Ned i jorden','Ud i havet','Ind i huse'],[4,'l','Hvad bliver dampen til oppe i højden?','Små vanddråber','Store sten','Sne','Lyn'],[5,'l','Hvad danner mange dråber sammen?','En sky','En sø','En bølge','En vind'],
[6,'m','Hvorfor falder dråberne ned?','De bliver for tunge','De bliver for lette','De bliver varme','De bliver blå'],[7,'l','Hvor ender regnen til sidst?','I havet','I skyerne','På bjergene','I sneen'],[8,'m','Hvad betyder det, at vandet går i et kredsløb?','Det kommer rundt og begynder igen','Det stopper helt','Det bliver til sne','Det flyver væk for altid']]],
['Mormors gamle kuffert',['På loftet hos mormor står en gammel brun kuffert.','Noor har aldrig set den åbnet.','I dag spørger hun, om hun må kigge i den.','Mormor løfter låget, og en duft af lavendel breder sig.','Indeni ligger breve, et foto og en lille træfigur af en fugl.','Mormor fortæller, at kufferten fulgte hende, da hun som barn rejste til Danmark.','Fuglen fik hun af sin bedstemor, før hun tog af sted.','Noor holder fuglen forsigtigt og lover at passe på den.'],[
[1,'l','Hvor står kufferten?','På loftet','I kælderen','I stuen','I garagen'],[2,'l','Hvad har Noor aldrig set?','Kufferten åbnet','Mormors hus','En fugl','Et foto'],[3,'l','Hvad spørger Noor om?','Om hun må kigge i den','Om hun må have den','Om hun må tage den med','Om hun må male den'],
[4,'l','Hvad breder sig, da låget løftes?','En duft af lavendel','En lyd af musik','En sky af støv','En lugt af fisk'],[5,'l','Hvad ligger i kufferten?','Breve, et foto og en træfugl','Sko og tøj','Penge og guld','Bøger og blyanter'],[6,'m','Hvorfor er kufferten vigtig for mormor?','Den var med, da hun rejste til Danmark','Den er ny','Den er tom','Den er gul'],
[7,'l','Hvem gav mormor fuglen?','Hendes bedstemor','Hendes mor','Hendes veninde','Hendes lærer'],[8,'m','Hvorfor lover Noor at passe på fuglen?','Hun forstår, at den betyder meget','Hun vil sælge den','Hun er bange for den','Hun vil male den'],[8,'b','Hvad fortæller historien om gamle ting?','De kan rumme minder','De skal smides ud','De er altid dyre','De må aldrig åbnes']]],
['Fuglenes rede',['Mange fugle bygger en rede, når de skal have unger.','Reden er et lunt sted, hvor æggene kan ligge trygt.','Fuglene bruger grene, strå, mos og fjer.','Nogle fugle bygger højt oppe i et træ, andre på jorden.','Hunnen lægger æggene og ligger på dem for at holde dem varme.','Efter nogle uger klækkes æggene, og ungerne kommer ud.','Forældrene henter mad til ungerne mange gange hver dag.','Når ungerne er store nok, forlader de reden og lærer at flyve.'],[
[1,'l','Hvornår bygger fugle en rede?','Når de skal have unger','Når det sner','Når de sover','Når de er sultne'],[2,'l','Hvad skal reden være for æggene?','Et lunt og trygt sted','Et koldt sted','Et vådt sted','Et støjende sted'],[3,'l','Hvad bruger fuglene til reden?','Grene, strå, mos og fjer','Sten og sand','Papir og glas','Jern og træ'],
[4,'l','Hvor bygger nogle fugle?','Højt oppe i et træ','Kun i havet','I et hus','Under vand'],[5,'m','Hvorfor ligger hunnen på æggene?','For at holde dem varme','For at gemme dem','For at flytte dem','For at spise dem'],[6,'o:klækkes','','Æggene går i stykker, og ungerne kommer ud','Æggene bliver spist','Æggene bliver hvide','Æggene flyver'],
[6,'l','Hvad sker der efter nogle uger?','Æggene klækkes','Reden falder ned','Fuglene flyver væk','Ungerne bliver hvide'],[7,'l','Hvad henter forældrene?','Mad til ungerne','Penge','Sne','Sand'],[8,'m','Hvorfor forlader ungerne reden til sidst?','De er store nok til at flyve','De er sure','De fryser','De har spist alt']]],
['Fundet på stranden',['Ali og hans far går tur langs stranden efter en storm.','Havet har skyllet tang og muslingeskaller op på sandet.','Pludselig ser Ali noget blåt, der glimter i solen.','Det er en flaske med en rullet seddel indeni.','Han får proppen ud og trækker sedlen forsigtigt ud.','På papiret står der med store bogstaver: »Hej! Jeg hedder Elsa og bor i Norge.«','Under teksten står der et telefonnummer og en tegning af en sol.','Ali skynder sig hjem for at skrive et svar til Elsa.'],[
[1,'l','Hvornår går de tur?','Efter en storm','Før en storm','Midt i en snestorm','Før solopgang'],[2,'l','Hvad har havet skyllet op?','Tang og muslingeskaller','Sten og træ','Biler og cykler','Fisk og krabber'],[3,'l','Hvad ser Ali?','Noget blåt, der glimter','En stor sten','En død fisk','En rød bold'],
[3,'o:glimter','','Skinner og blinker','Lugter dårligt','Larmer højt','Er meget tungt'],[4,'l','Hvad er det?','En flaske med en seddel','En mus','En bold','En kasse'],[5,'l','Hvad gør Ali ved flasken?','Får proppen ud','Smadrer den','Smider den væk','Fylder den med vand'],
[6,'l','Hvor bor Elsa?','I Norge','I Sverige','I Danmark','I Tyskland'],[7,'m','Hvorfor står der et telefonnummer?','Så man kan kontakte Elsa','Så man kan bestille pizza','Så man kan vinde en pris','Så man kan ringe til politiet'],[8,'m','Hvorfor skynder Ali sig hjem?','Han vil svare Elsa','Han er bange for flasken','Han er sulten','Han skal sove']]],
['Hvorfor bliver bladene gule?',['Om sommeren er bladene på træerne grønne.','Den grønne farve kommer fra et stof, der hedder bladgrønt.','Bladgrønt hjælper træet med at lave mad af lys og luft.','Om efteråret bliver dagene kortere, og der kommer mindre lys.','Så holder træet op med at lave bladgrønt.','Når det grønne forsvinder, kan man se de gule og røde farver, som hele tiden var der.','Til sidst tørrer bladene ud og falder af.','Om foråret vokser der nye grønne blade frem.'],[
[1,'l','Hvilken farve har bladene om sommeren?','Grøn','Gul','Rød','Blå'],[2,'l','Hvad hedder stoffet, der giver farven?','Bladgrønt','Bladgult','Bladrødt','Bladsaft'],[3,'l','Hvad hjælper bladgrønt træet med?','At lave mad af lys og luft','At blive højere','At få rødder','At lave sne'],
[4,'l','Hvad sker der om efteråret?','Dagene bliver kortere','Dagene bliver længere','Det bliver varmere','Det bliver meget lyst'],[5,'m','Hvorfor holder træet op med at lave bladgrønt?','Der kommer mindre lys','Det bliver for varmt','Det er sulten','Det får for meget vand'],[6,'m','Hvorfor kan man se de gule og røde farver?','Det grønne er forsvundet','Træet maler bladene','Solen farver dem','Regnen vasker dem'],
[7,'o:tørrer','','Bliver helt tørre','Bliver våde','Bliver store','Bliver grønne'],[7,'l','Hvad sker der til sidst?','Bladene falder af','Bladene bliver grønne','Træet flytter','Bladene vokser'],[8,'l','Hvad sker der om foråret?','Der vokser nye grønne blade','Træet falder','Det sner','Bladene bliver røde']]],
['Overraskelsen',['Hele ugen har Alma set, at mor og far hvisker sammen.','Når hun kommer ind i stuen, holder de straks op.','Alma er nysgerrig og prøver at lytte ved døren.','Fredag aften bliver hun bedt om at tage sine fine sko på.','De kører i bil, og hun må ikke se, hvor de skal hen.','Mor binder et tørklæde for hendes øjne.','Da bilen stopper, tager far tørklædet af.','Foran hende står hele klassen med balloner og råber: »Tillykke!«'],[
[1,'l','Hvad ser Alma mor og far gøre?','Hviske sammen','Danse sammen','Skændes','Sove'],[2,'m','Hvorfor holder de op, når Alma kommer?','De vil ikke, at hun hører det','De er trætte','De skal sove','De har glemt det'],[3,'l','Hvad gør Alma ved døren?','Prøver at lytte','Banker på','Åbner den','Maler den'],
[4,'l','Hvad skal Alma tage på?','Sine fine sko','Sin regnjakke','Sin badedragt','Sin hue'],[5,'l','Hvordan kommer de af sted?','I bil','Med tog','Til fods','På cykel'],[6,'l','Hvad binder mor for hendes øjne?','Et tørklæde','En hue','En sok','En snor'],
[7,'m','Hvorfor tager far tørklædet af?','Nu er de fremme','Alma er blevet træt','Han er vred','Det er blevet mørkt'],[8,'m','Hvad er det for en fest?','En overraskelsesfest for Alma','En skolefest for lærerne','En julefest','En svømmefest'],[8,'b','Hvorfor var mor og far så hemmelighedsfulde?','De ville give Alma en overraskelse','De var vrede på hende','De skulle skilles','De var bange']]],
['Sådan fejrer man fastelavn',['Fastelavn fejres i februar eller marts, før påsken.','Børn klæder sig ud som prinsesser, pirater og dyr.','De slår katten af tønden, og det er en gammel skik.','Tønden er fyldt med slik og hænger i et reb.','Den, der slår bunden ud af tønden, bliver kattekonge eller kattedronning.','Den, der slår den sidste planke ned, bliver tøndekonge eller tøndedronning.','Bagefter spiser man fastelavnsboller med creme og glasur.','I gamle dage var tønden fyldt med en levende kat, men i dag er der kun slik i.'],[
[1,'l','Hvornår fejres fastelavn?','I februar eller marts','I december','I juli','I september'],[2,'l','Hvad klæder børn sig ud som?','Prinsesser, pirater og dyr','Lærere og læger','Kun som dyr','Kun som spøgelser'],[3,'l','Hvad slår man af tønden?','Katten','Hunden','Kaninen','Musen'],
[3,'o:skik','','En gammel måde at gøre noget på','En ny leg','Et dyr','En sang'],[4,'l','Hvad er tønden fyldt med?','Slik','Legetøj','Penge','Mel'],[5,'l','Hvem bliver kattekonge?','Den, der slår bunden ud','Den, der er klædt ud som kat','Den, der er størst','Den, der er først'],
[6,'l','Hvem bliver tøndekonge?','Den, der slår den sidste planke ned','Den, der slår først','Den, der slår hårdest','Den, der løber hurtigst'],[7,'l','Hvad spiser man bagefter?','Fastelavnsboller','Pandekager','Risengrød','Is'],[8,'m','Hvad har ændret sig siden gamle dage?','Der er kun slik i tønden','Tønden er meget større','Tønden er blevet blå','Man slår ikke længere']]],
['Finalen',['Det er finaledag, og hallen er fyldt med tilskuere.','Noahs hold fører med et mål, men der er kun ét minut tilbage.','Pludselig får modstanderne et straffespark.','Noah står i målet og mærker hjertet banke.','Han kigger på bolden, trækker vejret og kaster sig til højre.','Bolden rammer hans handsker, og han redder den.','Dommeren fløjter af, og Noahs hold har vundet.','Holdkammeraterne løber hen til ham og løfter ham op på skuldrene.'],[
[1,'l','Hvorfor er hallen fyldt?','Det er finaledag','Det er børnefest','Der er cirkus','Der er skoledag'],[2,'l','Hvem fører med et mål?','Noahs hold','Modstanderne','Ingen','Dommeren'],[3,'l','Hvad får modstanderne?','Et straffespark','Et frispark','Et hjørnespark','Et indkast'],
[4,'l','Hvor står Noah?','I målet','På banen','På bænken','Ved dommeren'],[4,'m','Hvorfor banker hans hjerte?','Han er spændt','Han er syg','Han er sulten','Han er kold'],[5,'l','Hvilken vej kaster han sig?','Til højre','Til venstre','Bagud','Op'],
[6,'l','Hvad gør Noah med bolden?','Redder den','Taber den','Sparker den','Gemmer den'],[7,'m','Hvad betyder det, at dommeren fløjter af?','Kampen er slut','Kampen begynder','Spillet står stille','Bolden er væk'],[8,'m','Hvorfor løfter de ham op?','De er glade for hans redning','De vil flytte ham','De er vrede','Han er såret']]],
['Hvorfor skal vi bevæge os?',['Kroppen er lavet til at bevæge sig.','Når vi løber, hopper og cykler, bliver musklerne stærkere.','Hjertet er også en muskel, og den bliver også stærkere.','Man kan mærke, at hjertet banker hurtigere, når man har løbet.','Bevægelse hjælper også med at sove godt om natten.','Mange børn bliver glade, når de leger udenfor, fordi kroppen laver glædesstoffer.','Børn bør bevæge sig mindst en time hver dag.','Det kan være leg, sport eller en rask gåtur til skole.'],[
[1,'l','Hvad er kroppen lavet til?','At bevæge sig','At sidde stille','At sove hele dagen','At spise'],[2,'l','Hvad bliver stærkere, når vi bevæger os?','Musklerne','Tænderne','Håret','Neglene'],[3,'l','Hvad er hjertet også?','En muskel','En knogle','En lunge','En sene'],
[3,'o:muskel','','Noget i kroppen, der kan trække sig sammen','Et sted man sover','En slags mad','En knogle i foden'],[4,'m','Hvorfor banker hjertet hurtigere?','Det arbejder hårdere','Det sover','Det er sultent','Det er koldt'],[5,'l','Hvad hjælper bevægelse med?','At sove godt','At læse hurtigt','At tabe tænder','At blive højere'],
[6,'m','Hvorfor bliver man glad af at lege udenfor?','Kroppen laver glædesstoffer','Solen maler os gule','Regnen gør os glade','Vi får mere mad'],[7,'l','Hvor meget bør børn bevæge sig?','Mindst en time hver dag','Fem minutter om ugen','Kun i weekenden','Aldrig'],[8,'l','Hvad kan bevægelse være?','Leg, sport eller en gåtur','Kun fodbold','Kun svømning','Kun at løbe']]],
['Den forsvundne cykel',['Tirsdag morgen står Kamma ved cykelstativet foran skolen.','Hendes røde cykel er væk!','Hun kigger rundt og finder kun låsen på jorden.','Hun løber ind til læreren og fortæller, hvad der er sket.','Læreren ringer til politiet, og to betjente kommer.','De spørger, om nogen har set noget.','Så rækker en dreng fra 2. klasse hånden op og siger, at han så en stor dreng tage en rød cykel.','Betjentene finder cyklen nede ved stationen, og Kamma får den igen.'],[
[1,'l','Hvor står Kamma?','Ved cykelstativet','Ved stationen','Ved vejen','Ved legepladsen'],[2,'l','Hvilken farve har hendes cykel?','Rød','Blå','Grøn','Gul'],[3,'l','Hvad finder hun på jorden?','Låsen','Cyklen','Nøglen','En hjelm'],
[4,'l','Hvem fortæller hun det til?','Læreren','Sin mor','Sin ven','Betjenten'],[5,'l','Hvem kommer?','To betjente','En brandmand','En læge','En buschauffør'],[6,'m','Hvorfor spørger betjentene, om nogen har set noget?','De vil finde ud af, hvem der tog cyklen','De vil have kaffe','De vil lege','De vil vise deres bil'],
[7,'l','Hvem har set noget?','En dreng fra 2. klasse','En lærer','En mor','En pige fra 1. klasse'],[8,'l','Hvor finder betjentene cyklen?','Ved stationen','I skolen','I skoven','Ved havnen'],[8,'b','Hvad viser historien?','Det kan hjælpe at fortælle, hvad man har set','Man skal aldrig gå i skole','Cykler forsvinder altid','Politiet er bange']]],
['Sådan virker et trafiklys',['Et trafiklys hjælper bilerne og fodgængerne med at komme sikkert over vejen.','Det har tre farver: rød, gul og grøn.','Rødt lys betyder, at bilerne skal stoppe.','Når lyset er grønt, må bilerne køre.','Gult lys kommer imellem og fortæller, at skiftet er på vej.','Fodgængerne har deres egne lys med en rød og en grøn mand.','Man skal altid vente på den grønne mand, før man går over vejen.','På den måde bliver der færre ulykker.'],[
[1,'l','Hvad hjælper et trafiklys med?','At komme sikkert over vejen','At køre hurtigere','At parkere','At se længere'],[1,'o:fodgængerne','','De, der går til fods','De, der kører bil','De, der flyver','De, der sejler'],[2,'l','Hvor mange farver har det?','Tre','To','Fire','Fem'],
[3,'l','Hvad betyder rødt lys?','Bilerne skal stoppe','Bilerne skal køre','Bilerne skal dreje','Bilerne skal tude'],[4,'l','Hvad betyder grønt lys?','Bilerne må køre','Bilerne skal vente','Man skal gå','Man skal sove'],[5,'m','Hvad fortæller det gule lys?','Skiftet er på vej','Man skal køre hurtigere','Man skal parkere','Nu er det nat'],
[6,'l','Hvad har fodgængerne?','Egne lys med en rød og en grøn mand','Ingen lys','Kun et rødt lys','Et blåt lys'],[7,'m','Hvorfor skal man vente på den grønne mand?','Så bilerne er stoppet','Så man kan få fri','Så man får tid til at spise','Så man bliver større'],[8,'m','Hvorfor bliver der færre ulykker?','Alle følger de samme regler','Der er færre biler','Der er flere veje','Bilerne er mindre']]],
['Dragen i bjerget',['I et bjerg langt mod nord bor en drage, der hedder Embla.','Folk i landsbyen tror, at hun er farlig, og de tør ikke gå forbi bjerget.','En dag forvilder lille Karl sig derop, mens han leder efter sin hund.','Han bliver bange, da han ser to store gule øjne i mørket.','Men Embla spørger blot, om han har det godt.','Hun fortæller, at hun er ensom, fordi alle løber væk fra hende.','Karl lover at fortælle landsbyen, at hun er venlig.','Næste dag kommer folk med kager og blomster til dragens hule.'],[
[1,'l','Hvad hedder dragen?','Embla','Gnist','Pip','Karl'],[2,'m','Hvorfor tør folk ikke gå forbi bjerget?','De tror, at dragen er farlig','De fryser','De har travlt','De ejer bjerget'],[3,'l','Hvorfor kommer Karl op til bjerget?','Han leder efter sin hund','Han vil besøge dragen','Han skal på tur','Han vil klatre'],
[4,'l','Hvad ser han i mørket?','To store gule øjne','En stor ild','En mørk skygge','En hvid sky'],[5,'l','Hvad spørger Embla om?','Om han har det godt','Om han vil spise','Om han vil flyve','Om han vil gå'],[6,'m','Hvorfor er Embla ensom?','Alle løber væk fra hende','Hun er syg','Hun er gammel','Hun bor i et slot'],
[7,'l','Hvad lover Karl?','At fortælle, at hun er venlig','At besøge hende hver dag','At flytte til bjerget','At bygge en hule'],[8,'m','Hvad viser kagerne og blomsterne?','Folk har ændret mening om dragen','Folk vil sælge ting','Folk er sultne','Folk har fødselsdag'],[8,'b','Hvad lærer vi af historien?','Man skal ikke dømme nogen, før man kender dem','Drager er farlige','Hunde er kloge','Bjerge er høje']]],
['Månen og Jorden',['Månen er Jordens nærmeste nabo i rummet.','Den bevæger sig i en bane rundt om Jorden.','En tur rundt tager omkring en måned.','Månen har ikke noget eget lys, men kaster solens lys tilbage.','Derfor ser vi Månen forskellig ud fra nat til nat.','Nogle nætter ser vi kun en tynd skive, andre nætter er hele Månen rund.','Der er hverken luft eller vand på Månen.','I 1969 landede de første mennesker på Månen, og de efterlod fodspor i støvet.'],[
[1,'l','Hvad er Månen for Jorden?','Den nærmeste nabo i rummet','En stjerne','En planet','En sol'],[2,'l','Hvad gør Månen?','Bevæger sig rundt om Jorden','Står stille','Flyver væk','Bliver til en sol'],[2,'o:bane','','Den vej noget følger rundt om noget','En stor sten','En slags mad','En bil'],
[3,'l','Hvor lang tid tager en tur rundt?','Omkring en måned','Én dag','Ét år','Én time'],[4,'m','Hvorfor kan vi se Månen?','Den kaster solens lys tilbage','Den har en lampe','Den er stor','Den er varm'],[6,'l','Hvordan ser Månen ud nogle nætter?','Som en tynd skive','Som en terning','Som en stjerne','Som en sol'],
[7,'l','Hvad er der ikke på Månen?','Luft og vand','Sten','Støv','Fodspor'],[8,'l','Hvad efterlod de første mennesker?','Fodspor i støvet','Et flag af guld','En bil','En hytte'],[8,'l','Hvilket år landede de første mennesker på Månen?','1969','1869','1999','2019']]],
];

const TLB=BT.map((t,i)=>talen('x1b'+i,t,[4,5,6])),TLA=AT.map((t,i)=>talen('x1a'+i,t,[6,7,8]));
/* Svaret må ikke kunne gættes som det længste: træk igen, hvis det rigtige svar er strengt længst */
const stx=h=>String(h||'').replace(/<[^>]+>/g,'').trim();
const laengst=x=>{if(!x||x.kind!=='mc'||!x.options||x.options.length<3)return false;const a=stx(x.answer);if(a.length<6)return false;return a.length>Math.max(...x.options.filter(o=>o!==x.answer).map(o=>stx(o).length))};
const NL=f=>{const g=mk(f.name,(L,t,s)=>{let x;for(let i=0;i<4;i++){x=f(L,t,s);if(!laengst(x))break}return x});return g};
const GN0={oB,bO,jN,fF,sJ,sO:sammeOrd,skiller,saetBillede,langtOrd,rim,stavelser,ordDele,hbQ,hf,modsat,ordUden,hbA,hfA,syn,kategori,hH:hvemHvor,hHA:hvemHvorA,mellem,mellemA,overskrift,overskriftA,gaet,gaetA,foerst,raekke,hovedperson,fakta,sandFalsk,laesGoerB,laesGoerA,fejlB,fejlA,gaadeB,gaadeA};
const GN={};Object.keys(GN0).forEach(k=>{GN[k]=NL(GN0[k])});
const {PB,PA,side2,NT,sk}=TF.dHaefte('l1',skriv);
/* spec: 'navn,lo,hi,n' eller [lane,lo,hi,n] for tekst */
const SX=(s,d,tr)=>{if(typeof s!=='string')return s;const [n,lo,hi,k]=s.split(',');
  const g=n==='T0'||n==='T1'?TF.hTekst((tr==='b'?TLB:TLA)[2*d+(n==='T1'?1:0)]):GN[n];if(!g)throw new Error('ukendt opgavetype '+n);return [g,+lo,+hi,+k]};
const NM={overskrift:'Overskrifter',gaet:'Gæt, hvad der sker',foerst:'Rækkefølge',hH:'Hvem, hvad, hvor og hvornår',raekke:'Rækkefølge i teksten',hovedperson:'Hovedperson og problem',fakta:'Fagtekst: find svaret',overskriftA:'Overskrifter',gaetA:'Gæt, hvad der sker',hHA:'Hvem, hvad, hvor og hvorfor'};
const TEMA=['Skolen','Dyr','Mad og køkken','Vejret','Familien','Ude i naturen','Fest og højtid','Leg og sport','By og trafik','Eventyr og fantasi'];
const W2B=['oB,1,2,4','bO,1,2,4','sJ,1,2,4','fF,1,2,4','jN,1,2,4','langtOrd,1,2,4','saetBillede,1,2,4','rim,1,2,4','sO,1,2,4','skiller,1,2,4'];
const T2B=['Læs ordet','Hvilket ord passer?','Passer sætningen?','Læs og find','Står der det, du ser?','Lange ord','Svære ord','Ord, der rimer','Ord, der ligner hinanden','Læs ordene hurtigt'];
const P2B=[['oB,1,2,5','bO,1,2,4','jN,1,2,4'],['bO,1,2,5','sO,1,2,4','oB,2,2,4'],['sJ,1,2,5','saetBillede,1,2,4','jN,1,2,4'],['fF,1,2,4','oB,1,2,4','skiller,1,2,4'],['jN,1,2,5','skiller,1,2,4','bO,1,2,4'],
 ['oB,2,3,4','langtOrd,1,2,5','sO,1,2,4'],['bO,2,3,5','sO,2,2,4','saetBillede,1,2,4'],['rim,1,2,5','sO,1,2,4','skiller,1,2,4'],['saetBillede,1,2,5','langtOrd,1,2,4','jN,1,2,4'],['oB,2,3,4','bO,2,3,4','saetBillede,2,2,4','rim,1,2,3']];
const P2A=[['sO,2,3,4','stavelser,2,3,4','langtOrd,2,3,4'],['skiller,2,3,4','ordDele,2,3,4','saetBillede,2,3,4'],['rim,2,3,4','stavelser,2,3,4','sO,2,3,4'],['langtOrd,2,3,4','saetBillede,2,3,4','ordDele,2,3,4'],['stavelser,2,3,4','sO,2,3,4','rim,2,3,4'],
 ['ordDele,2,3,4','skiller,2,3,4','stavelser,2,3,4'],['langtOrd,3,3,4','rim,2,3,4','ordDele,2,3,4'],['saetBillede,3,3,4','stavelser,2,3,4','langtOrd,2,3,4'],['sO,3,3,4','ordDele,2,3,4','rim,2,3,4'],['stavelser,3,3,4','langtOrd,3,3,4','skiller,3,3,4','saetBillede,3,3,3']];
const T2A=['Se godt efter','Ord, der ligner hinanden','Rim og stavelser','Billeder og lange ord','Stavelser og rim','Ord i to dele','Sammensatte ord','Hurtig læsning','Sætninger og billeder','Læs ordene uden at fejle'];
const P3B=[['hbQ,1,2,5','modsat,1,2,4','ordUden,1,2,3'],['hf,1,2,5','hbQ,1,2,4','ordUden,1,2,3'],['hbQ,1,2,4','modsat,1,2,5','hf,1,2,4'],['hf,1,2,5','ordUden,1,2,4','modsat,1,2,3'],['modsat,1,2,5','hbQ,1,2,4','hf,1,2,3'],
 ['ordUden,1,2,5','hf,1,2,4','hbQ,1,2,3'],['hbQ,2,3,5','hf,2,3,4','modsat,2,3,3'],['hf,2,3,5','modsat,2,3,4','ordUden,2,3,3'],['modsat,2,3,5','hbQ,2,3,4','ordUden,2,3,3'],['hbQ,2,3,4','hf,2,3,4','modsat,2,3,3','ordUden,2,3,3']];
const P3A=[['hbA,2,3,5','syn,2,3,4','kategori,2,3,3'],['hfA,2,3,5','hbA,2,3,4','kategori,2,3,3'],['syn,2,3,5','hfA,2,3,4','hbA,2,3,4'],['hbA,2,3,5','kategori,2,3,4','syn,2,3,3'],['hfA,2,3,5','syn,2,3,4','hbA,2,3,3'],
 ['kategori,2,3,5','hbA,2,3,4','hfA,2,3,3'],['hbA,3,3,5','hfA,3,3,4','syn,3,3,3'],['hfA,3,3,5','syn,3,3,4','kategori,3,3,3'],['syn,3,3,5','hbA,3,3,4','kategori,3,3,3'],['hbA,3,3,4','hfA,3,3,4','syn,3,3,3','kategori,3,3,3']];
const T3B=['Hvad betyder ordet?','Find det rigtige ord','Ord i sætninger','Hvilket ord mangler?','Modsatte ord','Hvad hører sammen?','Ord i tekster','Find ordet','Ordgrupper','Ordforråd: repetition'];
const T3A=['Ordforråd i sammenhæng','Ordet, der passer','Næsten samme betydning','Ord og grupper','Nye ord','Hvad kalder man dem?','Ord fra tekster','Find det bedste ord','Ordforråd for de dygtige','Ordforråd: repetition'];
const ORDB=['modsat','hf','hbQ','ordUden','modsat','hf','hbQ','ordUden','modsat','hf'],X2B=['skiller','saetBillede','sO','oB','bO','jN','rim','langtOrd','saetBillede','oB'];
const ORDA=['syn','hfA','hbA','kategori','syn','hfA','hbA','kategori','syn','hfA'],X2A=['sO','stavelser','langtOrd','ordDele','skiller','rim','sO','saetBillede','stavelser','langtOrd'];
const X1B=['oB','jN','bO','saetBillede','sO','skiller','langtOrd','fF','rim','oB'],X1A=['stavelser','sO','ordDele','langtOrd','rim','skiller','saetBillede','stavelser','sO','ordDele'];
const T5B=['Læs og svar','Små tekster','Find svaret i teksten','Læs og tænk','Læs mellem linjerne','Hvad tænker de?','Hvem har gjort det?','Hvorfor sker det?','Hvad mener de?','Mellem linjerne igen'];
const T5A=['Mellem linjerne','Hvad betyder det?','Læs og tænk efter','Sandt eller falsk?','Hvorfor gør de det?','Tænk dig om','Hvad føler de?','Hvad skete der?','Læs og slut','Mellem linjerne: repetition'];
const RB=['overskrift','gaet','foerst','hH'],RA=['raekke','hovedperson','fakta','overskriftA','gaetA','hHA'];
const FB=['laesGoerB','fejlB','gaadeB'],FA=['laesGoerA','fejlA','gaadeA'];
const FBN=['Læs og gør','Find fejlen','Gåder'],FAN=['Læs og gør','Find fejlen','Gåder'];
const REPB=['hH','hbQ','mellem','hf','overskrift','modsat'],REPA=['hHA','hbA','mellemA','hfA','overskriftA','syn'];
const SKT=['Min skole','Mit yndlingsdyr','Min mad','Vejret i dag','Min familie','En tur i naturen','En fest','En leg eller sport','En tur med bus eller tog','Et eventyrdyr'];
const OLD2=['l1_ob','l1_bo','l1_sj','l1_ff','l1_jn','l1_ob2','l1_bo2'],OLD3=['l1_hb','l1_fr','l1_hb2','l1_fr2'],OLD5=['l1_mq','l1_mq2','l1_mq3','l1_mq4','l1_mq5'];
const OLD1={0:'l1_lf',1:'l1_lf3'},OLD4={0:'l1_lf2'};
const lo=(s,a,b)=>s.split(',').slice(0,1).concat([a,b]).join(',');
for(let d=0;d<10;d++){
  const K=c=>`${d+1}${c}`,mkL=(arr,tr)=>arr.map(s=>SX(s,d,tr));
  const t0B=BT[2*d][0],t1B=BT[2*d+1][0],t0A=AT[2*d][0],t1A=AT[2*d+1][0];
  /* 1 Tekst 1 */
  side2(OLD1[d]||null,K('a'),`Tekst 1: ${t0B}`,`Tekst 1: ${t0A}`,'lfor',
    mkL([`T0,1,2,5`,'hH,1,2,4',`${X1B[d]},1,2,4`],'b'),mkL([`T0,2,3,6`,'hHA,2,3,4',`${X1A[d]},2,3,3`],'a'));
  /* 2 Læs ordene hurtigt */
  side2(OLD2[d]||null,K('b'),T2B[d],T2A[d],'lafk',mkL(P2B[d],'b'),mkL(P2A[d],'a'));
  /* 3 Ordforråd */
  side2(OLD3[d]||null,K('c'),T3B[d],T3A[d],'lord',mkL(P3B[d],'b'),mkL(P3A[d],'a'));
  /* 4 Tekst 2 */
  side2(OLD4[d]||null,K('d'),`Tekst 2: ${t1B}`,`Tekst 2: ${t1A}`,'lfor',
    mkL([`T1,1,2,5`,`${ORDB[d]},1,2,4`,`${X2B[d]},1,2,4`],'b'),mkL([`T1,2,3,6`,`${ORDA[d]},2,3,4`,`${X2A[d]},2,3,3`],'a'));
  /* 5 Læs mellem linjerne */
  side2(OLD5[d]||null,K('e'),T5B[d],T5A[d],'lfor',
    mkL(['mellem,1,2,6','sJ,1,2,3','hH,1,2,4'],'b'),mkL(['mellemA,2,3,6','sandFalsk,2,3,4','hHA,2,3,3'],'a'));
  /* 6 Læsestrategier */
  const sb=[RB[d%4],RB[(d+1)%4],RB[(d+2)%4]],sa=[RA[d%6],RA[(d+2)%6],RA[(d+4)%6]];
  side2(null,K('f'),`Læsestrategier: ${NM[sb[0]]}`,`Læsestrategier: ${NM[sa[0]]}`,'lfor',
    mkL([`${sb[0]},1,2,5`,`${sb[1]},1,2,4`,`${sb[2]},1,2,4`],'b'),mkL([`${sa[0]},2,3,5`,`${sa[1]},2,3,4`,`${sa[2]},2,3,4`],'a'));
  /* 7 Hav det sjovt */
  const fb=[FB[d%3],FB[(d+1)%3],FB[(d+2)%3]],fa=[FA[d%3],FA[(d+1)%3],FA[(d+2)%3]];
  side2(null,K('g'),`Hav det sjovt: ${FBN[d%3]}`,`Hav det sjovt: ${FAN[d%3]}`,'lfor',
    mkL([`${fb[0]},1,2,5`,`${fb[1]},1,2,4`,`${fb[2]},1,2,4`],'b'),mkL([`${fa[0]},2,3,5`,`${fa[1]},2,3,4`,`${fa[2]},2,3,4`],'a'));
  /* 8 Skriv selv og repetition */
  const rb=[REPB[d%6],REPB[(d+2)%6],REPB[(d+4)%6]],ra=[REPA[d%6],REPA[(d+2)%6],REPA[(d+4)%6]];
  side2(d===9?'l1_mx':null,K('h'),`Skriv selv: ${SKT[d]}`,`Skriv selv: ${SKT[d]}`,'lfor',
    [sk(d),...mkL([`${rb[0]},1,2,4`,`${rb[1]},1,2,4`,`${rb[2]},1,2,4`],'b')],[sk(d),...mkL([`${ra[0]},2,3,4`,`${ra[1]},2,3,4`,`${ra[2]},2,3,4`],'a')]);
}
TF.regHaefte(PB,PA,{sid:'laes',grade:1,old:'lg1',id:'lg1',prefix:'l1',title:'1. klasse',temaB:'Læs ord, sætninger og små tekster: skole, dyr, mad, vejret, familie, natur, fest, leg, by og eventyr',temaA:'Længere tekster, fagtekster og læsestrategier: rækkefølge, hovedperson, problem og ordforråd i sammenhæng'});
TF.LH[1]={B:PB,A:PA};
})();

/* Tusindfryd: Dansk 1. klasse som hæfter i stil med Excel Grammar & Punctuation Year 1 (Basis og Avanceret).
   Fabrikken (opgavetyperne) ligger i 05f_a_dansklib.js. Her er 1.-klassens tekster, egne opgavetyper og sider.
   10 dele á 8 sider: Tekst 1 · lær reglen · øv · Tekst 2 · øv mere · Ret fejlene · Hav det sjovt · Skriv selv.
   Teksterne og opgaverne er selvskrevne. */
(function(){
const TF=(typeof window!=="undefined"?window:globalThis).TF;
const OLD=TF.OLDL,DG=TF.DGEN,W=TF.W;
const {pick,sample,shuffle,q,uniq}=TF;
const cap=w=>w[0].toUpperCase()+w.slice(1),lc=w=>w.toLowerCase();
const mk=(nm,f)=>{Object.defineProperty(f,'name',{value:nm});return f};
/* ---------- Teksterne ---------- */
const TX=[
[{titel:'Min familie',s:['%Jeg ^hedder @Ali.','#Mor ^bager en ~stor #kage.','#Far ^læser en #bog.','@Ali ^har en ~lille #søster.','#Søsteren ^hedder @Mia.','%Vi ^elsker #hunden @Bob.']},
 {titel:'Hos mormor',s:['@Ali og @Mia ^besøger #mormor.','#Mormor ^bor i et ~lille #hus.','%Hun ^har en ~sød #kat.','#Katten ^hedder @Pus.','@Mia ^klapper #katten.','@Ali ^spiser en ~varm #bolle.']}],
[{titel:'Min hund',s:['@Sara ^har en ~sort #hund.','#Hunden ^hedder @Max.','@Max ^løber i #haven.','%Han ^henter en ~rød #bold.','@Sara ^kaster #bolden.','#Hunden ^er ~glad.']},
 {titel:'Fiskene',s:['@Emil ^har #fisk i en ~stor #skål.','#Fiskene ^svømmer rundt.','#Guldfisken ^er ~gul og ~sød.','@Emil ^giver #fiskene #mad.','%De ^æder ~små #korn.','@Emil ^kigger på #fiskene.']}],
[{titel:'Gyngen',s:['@Liv ^løber hen til #gyngen.','%Hun ^sætter %sig på #sædet.','@Noah ^skubber #gyngen.','#Gyngen ^går op og ned.','@Liv ^griner højt.','%Hun ^elsker #gyngen.']},
 {titel:'Sandkassen',s:['@Yusuf ^graver i #sandkassen.','%Han ^bygger et ~stort #slot.','@Maja ^henter #vand i en ~gul #spand.','%Hun ^hælder #vandet i #graven.','#Slottet ^bliver ~vådt og ~flot.','#Børnene ^er ~glade.']}],
[{titel:'Morgenmad',s:['@Nanna ^spiser #morgenmad.','%Hun ^drikker ~kold #mælk.','#Brødet ^er ~varmt.','#Mor ^skærer en ~rød #tomat.','@Nanna ^smører #brødet med #ost.','#Osten ^er ~god.']},
 {titel:'Frugt',s:['@Oskar ^køber #frugt i #butikken.','%Han ^tager en ~gul #banan.','#Æblet ^er ~rødt og ~sødt.','@Oskar ^skræller #bananen.','%Han ^spiser #frugten.','#Maven ^er ~mæt.']}],
[{titel:'Klassen',s:['@Amina ^går i #skole.','%Hun ^har en ~ny #taske.','#Tasken ^er ~blå.','#Læreren ^hedder @Karl.','#Klassen ^synger en #sang.','@Amina ^tegner en ~stor #sol.']},
 {titel:'Frikvarter',s:['#Klokken ^ringer til #frikvarter.','#Børnene ^løber ud i #gården.','@Lukas ^har en ~rød #bold.','%Han ^spiller #bold med @Emil.','@Emil ^sparker #bolden langt.','#Bolden ^flyver over #hegnet.']}],
[{titel:'Stranden',s:['@Selma ^tager til #stranden.','#Solen ^skinner på #sandet.','%Hun ^har en ~blå #badedragt.','@Selma ^bygger en #borg.','#Bølgen ^vasker #borgen væk.','%Hun ^griner og ^hopper.']},
 {titel:'Is og bad',s:['@Karim ^køber en ~kold #is.','%Han ^slikker #isen.','#Isen ^smelter i #solen.','@Karim ^løber ud i #vandet.','#Vandet ^er ~koldt.','%Han ^svømmer som en #fisk.']}],
[{titel:'Regnvejr',s:['#Himlen ^er ~grå i dag.','#Regnen ^falder fra ~mørke #skyer.','@Ida ^tager %sin ~gule #frakke på.','%Hun ^hopper i en ~våd #vandpyt.','#Støvlerne ^er ~røde.','@Ida ^smiler til #regnen.']},
 {titel:'Solskin',s:['#Solen ^er ~varm og ~gul.','@Jonas ^tager en ~tynd #trøje på.','%Han ^drikker ~kold #saft.','#Græsset ^er ~grønt og ~blødt.','@Jonas ^lægger %sig i #skyggen.','#Dagen ^er ~lang og ~lys.']}],
[{titel:'Fødselsdag',s:['@Emma ^fylder syv #år.','^Kommer %du til #festen?','#Gæsterne ^kommer med #gaver.','Hvor ^er #kagen?','#Kagen ^står på #bordet.','Hvor ^er #kagen ~flot!']},
 {titel:'Gaverne',s:['@Emma ^åbner en ~stor #gave.','Hvad ^er der i #pakken?','Det ^er en ~ny #cykel!','Tak for #gaven!','#Gæsterne ^synger en #sang.','^Må %jeg ^få et #stykke #kage?']}],
[{titel:'Sneen',s:['#Natten ^er ~kold og ~stille.','#Sneen ^falder ned på #taget.','@Maja ^bygger en ~stor #snemand.','#Snemanden ^får en #gulerod som #næse.','%Han ^har en ~sort #hat.','@Maja ^tager #vanter på.']},
 {titel:'Kælken',s:['@Oskar ^henter %sin #kælk.','#Bakken ^er ~stejl og ~glat.','%Han ^suser ned ad #bakken.','#Sneboldene ^flyver gennem #luften.','@Oskar ^drikker ~varm #kakao.','#Julemanden ^kommer snart.']}],
[{titel:'I zoo',s:['@Lukas ^går i #zoo med #klassen.','%Han ^ser en ~høj #giraf.','#Giraffen ^har en ~lang #hals.','#Aben ^hænger i et #træ.','@Lukas ^kigger på #løven.','#Løven ^har en ~stor #manke.']},
 {titel:'Pingvinerne',s:['#Pingvinerne ^bor ved #havet.','%De ^kan ikke ^flyve.','%De ^har ~hvide #maver.','@Selma ^kigger på #hvalen.','#Hvalen ^er ~stor og ~grå.','#Dyrepasseren ^giver #fisk til %dem.']}],
];
const PERSON={Ali:'m',Mia:'f',Sara:'f',Max:'m',Emil:'m',Liv:'f',Noah:'m',Yusuf:'m',Maja:'f',Nanna:'f',Oskar:'m',Amina:'f',Karl:'m',Lukas:'m',Selma:'f',Karim:'m',Ida:'f',Jonas:'m',Emma:'f'};
const COMP={mormor:'mor+mor',guldfisken:'guld+fisken',sandkassen:'sand+kassen',vandpyt:'vand+pyt',morgenmad:'morgen+mad',snemand:'sne+mand',snemanden:'sne+manden',gulerod:'gule+rod',sneboldene:'sne+boldene',julemanden:'jule+manden',badedragt:'bade+dragt',dyrepasseren:'dyre+passeren',frikvarter:'fri+kvarter'};
const COMPTVIV=/^(alligevel|bagefter|herfra)$/i;
const SKRIV=[
 {e:'👨‍👩‍👧',p:'Skriv en sætning om din familie.',b:['Min sætning starter med stort bogstav.','Min sætning slutter med punktum.'],a:['Jeg har skrevet et navn med stort bogstav.','Jeg har skrevet mindst to sætninger.']},
 {e:'🐶🐱',p:'Skriv om dit yndlingsdyr. Hvad hedder det? Hvad kan det?',b:['Jeg har skrevet, hvad dyret gør (udsagnsord).','Dyrets navn starter med stort bogstav.'],a:['Jeg har skrevet mindst tre sætninger.','Jeg har skrevet et ord med hv, hj eller stumt d og tjekket det.']},
 {e:'🛝',p:'Skriv en sætning om legepladsen. Hvad leger du med?',b:['Jeg har skrevet mellemrum mellem alle ordene.','Min sætning slutter med punktum.'],a:['Jeg har skrevet mindst tre sætninger.','Jeg har brugt både et navneord og et udsagnsord.']},
 {e:'🍎🥛',p:'Skriv, hvad du kan lide at spise og drikke.',b:['Jeg har skrevet ordene lyd for lyd.','Hver sætning starter med stort bogstav.'],a:['Jeg har skrevet mindst tre sætninger.','Jeg har brugt både en og et rigtigt.']},
 {e:'🏫',p:'Skriv om din klasse. Hvad hedder din lærer?',b:['Navne har stort bogstav.','Jeg har skrevet en eller et foran et navneord.'],a:['Jeg har skrevet mindst tre sætninger.','Jeg har skrevet et ord i flertal, fx børnene.']},
 {e:'🏖️',p:'Skriv om en dag ved stranden. Hvad gør du?',b:['Jeg har skrevet, hvad jeg gør (udsagnsord).','Min sætning slutter med punktum.'],a:['Jeg har skrevet mindst tre sætninger.','Jeg har brugt mindst to udsagnsord.']},
 {e:'🌧️☀️',p:'Skriv om vejret i dag. Hvordan er det?',b:['Jeg har skrevet et ord, der fortæller, hvordan vejret er.','Min sætning starter med stort bogstav.'],a:['Jeg har brugt mindst to tillægsord.','Jeg har skrevet mindst tre sætninger.']},
 {e:'🎂🎁',p:'Skriv, hvad du ønsker dig til din fødselsdag.',b:['Jeg har skrevet en hel sætning.','Min sætning slutter med punktum.'],a:['Jeg har skrevet et spørgsmål med spørgsmålstegn.','Jeg har skrevet et udråb med udråbstegn.']},
 {e:'⛄',p:'Skriv om en snemand. Brug et sammensat ord, fx snemand eller vanter.',b:['Jeg har skrevet et sammensat ord i ét ord.','Min sætning slutter med punktum.'],a:['Jeg har skrevet mindst tre sætninger.','Jeg har brugt et ord i bestemt form, fx snemanden.']},
 {e:'🦁🐧',p:'Skriv om dit yndlingsdyr i zoo. Hvad ser du?',b:['Jeg har skrevet dyrets navn rigtigt.','Jeg har læst min sætning højt.'],a:['Jeg har skrevet mindst tre sætninger.','Jeg har tjekket stavningen af et ord med hv eller hj.']},
];
/* ---------- Egne ordbanker til 1. klasse (bruges af fabrikken) ---------- */
const SAETT=[['Ali har en rød bil.','f'],['Mia ser en kat.','f'],['Hunden løber i haven.','f'],['Mor bager en kage.','f'],['Solen skinner.','f'],['Vi spiser is.','f'],['Far læser en bog.','f'],['Fuglen synger.','f'],
['Hvem er du?','s'],['Hvor bor du?','s'],['Har du en hund?','s'],['Hvad spiser du?','s'],['Kan du cykle?','s'],['Hvor er kagen?','s'],['Hvem kommer til festen?','s'],['Vil du lege?','s'],
['Hvor er det flot!','u'],['Av, min fod!','u'],['Hurra, jeg har vundet!','u'],['Sikke en stor is!','u'],['Hvor er du sød!','u'],['Det er min bold!','u'],['Hold da op!','u'],
['Kom her!','b'],['Sæt dig ned!','b'],['Luk døren!','b']];
const SPOERG=[['___ hedder du? – Ali.','Hvad',['Hvem','Hvor','Hvornår']],['___ er din ven? – Noah.','Hvem',['Hvor','Hvornår','Hvad']],['___ bor du? – I Horsens.','Hvor',['Hvem','Hvad','Hvornår']],['___ kommer bussen? – Klokken otte.','Hvornår',['Hvor','Hvem','Hvad']],['___ græder du? – Jeg slog mit knæ.','Hvorfor',['Hvornår','Hvor','Hvem']],['___ spiser vi? – Pizza.','Hvad',['Hvem','Hvor','Hvorfor']],['___ har bagt kagen? – Mor.','Hvem',['Hvor','Hvornår','Hvad']],['___ ligger Odense? – På Fyn.','Hvor',['Hvem','Hvad','Hvornår']],['___ starter filmen? – Om lidt.','Hvornår',['Hvor','Hvem','Hvad']],['___ vil du have at drikke? – Saft.','Hvad',['Hvem','Hvor','Hvornår']]];
const STUMT=[['🐋','En ___ svømmer i havet.','hval',['val','hvall','wal']],['🏠','Jeg går ___ fra skole.','hjem',['jem','hjæm','jemm']],['❤️','Mit ___ banker.','hjerte',['jerte','hjærte','jærte']],['🐶','Min ___ hedder Max.','hund',['hun','hunt','hunnd']],['👄','Jeg har en ___.','mund',['mun','munt','munnd']],['🦷','Jeg har en ___.','tand',['tan','tant','tannd']],['⚪','Sneen er ___.','hvid',['vid','hvit','vit']],['🛞','Cyklen har to ___.','hjul',['jul','hjull','hul']],['🔥','Bålet har en varm ___.','ild',['il','ilt','ill']],['🧊','Isen er ___.','kold',['kol','kolt','koll']],['🌍','Danmark er et ___.','land',['lan','lant','lannd']],['👨','Far er en stor ___.','mand',['man','mant','mannd']],['🐕','Hunden fik seks ___.','hvalpe',['valpe','hvalbe','vallpe']]];
const DOBK=[['🐱','Der sidder to ___ på taget.','katte',['kate','kattee','kaate']],['☕','Vi drikker af to ___.','kopper',['koper','koppere','kobber']],['🧦','Mine ___ er våde.','sokker',['soker','sokere','sooker']],['🎩','Han har to ___ på.','hatte',['hate','hattee','haate']],['🥁','Jeg slår på min ___.','tromme',['trome','tromm','trommme']],['🎈','Den røde ___ flyver væk.','ballon',['balon','ballonn','ballom']],['🌞','Om ___ er det varmt.','sommeren',['someren','somren','sommerren']],['🍞','Vi spiser ___ til morgenmad.','boller',['boler','bolder','bollere']],['🦆','Ænderne svømmer i ___.','dammen',['damen','dammenn','dammmen']]];
const GAADE=[['Den er gul og sød, og aberne elsker den.','en banan',['en citron','et æble','en pære']],['Den er stor og grå og har en lang snabel.','en elefant',['en giraf','en pingvin','en kamel']],['Den har fire ben og siger muh.','en ko',['en gris','en and','en kat']],['Den siger mjav og fanger mus.','en kat',['en hund','en ko','en fisk']],['Den er rød og rund og vokser på et træ.','et æble',['en bil','en bold','en bog']],['Den er hvid og kold og falder fra himlen om vinteren.','sne',['regn','sand','mel']],['Den lyser om dagen og er gul og varm.','solen',['månen','en lampe','en stjerne']],['Den svømmer, har et næb og siger rap.','en and',['en fisk','en kat','en ko']],['Den har hjul og en klokke, og man cykler på den.','en cykel',['en bil','en bold','en bog']],['Den er lille og stribet og suser rundt mellem blomster.','en bi',['en fisk','en hund','en ko']],['Den er grøn og hopper og siger kvæk.','en frø',['en kat','en fugl','en bil']],['Man bruger den til at børste tænder med.','en tandbørste',['en blyant','en gaffel','en kam']]];
const PERS=[['Mads','Mads','han','ham'],['Sara','Sara','hun','hende'],['far','far','han','ham'],['mor','mor','hun','hende'],['Sara og Mads','Sara og Mads','de','dem'],['børnene','børnene','de','dem'],['Sara og jeg','Sara og mig','vi','os'],['far og jeg','far og mig','vi','os']];
const SUBF=['___ spiller bold.','___ cykler til skole.','___ bager en kage.','___ læser en bog.','___ bygger en hule.','___ leger i haven.'];
const G=TF.DLIB({TX,PERSON,COMP,COMPTVIV,SKRIV,banks:{SAETT,SPOERG,STUMT,DOBK,GAADE,PERS,SUBF}});
const {SS,tryk,trykSammen,hvorforStort,retTegn,hvemHvad,raekke,hulOrd,klasse,slutTegn,spoergeord,spoergsmaal,faelEgen,gaade,emojiSammen,sammenDel,stedSkift,erstat,retFejl,fStav,fArtikel,fVerb,fNavne,fSammen,staveVal,stumt,dobKons,stavFejl,ALLS,mc,strict}=G;
const emo=e=>`<div class="emo">${e}</div>`,pe=e=>`<span class="pe">${e}</span>`;
/* Billedord (ord, emoji, niveau 1–3) og antal stavelser */
const WB=DG.W.filter(w=>w[0]!=='ske');
const LY=WB.filter(w=>w[2]===1),W2=WB.filter(w=>w[2]===2),W3=WB.filter(w=>w[2]===3);
const SY2='måne næse pære ugle kage æble banan cykel stjerne nøgle abe løve kanin tiger panda gave ballon jordbær regnbue raket pingvin giraf slange citron agurk tomat tromme guitar hjerte'.split(' ');
const SY3='elefant paraply sommerfugl skildpadde edderkop appelsin ananas gulerod kartoffel telefon kamera'.split(' ');
const syl=w=>w==='krokodille'?4:SY3.includes(w)?3:SY2.includes(w)?2:1;
const SW=WB.map(w=>[w[0],w[1],syl(w[0])]);
const wr=(nm,g,hint)=>mk(nm,(L,t,s)=>{const x=g(L,t,s);x.hint=typeof hint==='function'?hint(x,L):hint;return x});
/* ---------- Bogstaver og lyde ---------- */
const bogst=wr('bogst',DG.bogstav,'Sig bogstavets lyd for dig selv. Kig på formen.');
const stlille=wr('stlille',DG.storLille,'Det store og det lille bogstav er det samme bogstav. Kig på formen.');
const forl=wr('forl',DG.forlyd,'Sig ordet langsomt. Hvilken lyd hører du først?');
const udl=wr('udl',DG.udlyd,'Sig ordet langsomt. Hvilken lyd hører du til sidst?');
const saml=wr('saml',DG.sammeLyd,'Sig begge ord højt. Hører du den samme lyd først?');
const rimB=wr('rimB',DG.rimBillede,'Sig begge ord højt. Lyder enden ens?');
const mang=wr('mang',DG.mangler,'Sig ordet langsomt, lyd for lyd. Hvilken lyd mangler?');
const skrivFor=wr('skrivFor',DG.forbogstav,'Sig ordet langsomt. Hvilken lyd kommer først?');
const taelBog=wr('taelBog',DG.taelBogstaver,'Peg på ét bogstav ad gangen, og tæl med.');
const skrivSidst=mk('skrivSidst',L=>{const [w,e]=pick(WB.filter(x=>x[2]===1&&x[0].length>=2&&!/(nd|ld|rd)$/.test(x[0])));
  return q.text('Skriv det sidste bogstav i ordet.',w.slice(-1),{bigEmoji:e,explain:`Ordet er ${w}. Det slutter med ${w.slice(-1)}.`,hint:'Sig ordet langsomt. Hvilken lyd hører du til sidst?'})});
const VK='aeiouyæøå'.split(''),KS='bdfghjklmnprstv'.split('');
const vokal=mk('vokal',L=>{
  if(L>=3){const [w]=pick(WB.filter(x=>VK.includes(x[0][0]))),o=sample(WB.filter(x=>!VK.includes(x[0][0])&&x[2]<=2),3).map(x=>x[0]);
    return mc('Hvilket ord starter med en <b>vokal</b>?',w,o,4,{hint:'Vokaler er lyde, du kan synge længe. Se på det første bogstav i hvert ord.',explain:'Vokalerne er a, e, i, o, u, y, æ, ø og å.'})}
  const v=Math.random()<.5,a=v?pick(L===1?'aeiou'.split(''):VK):pick(KS),o=sample(v?KS:(L===1?'aeiou'.split(''):VK),3);
  return mc(`Hvilket bogstav er en <b>${v?'vokal':'konsonant'}</b>?`,a,o,4,{hint:'Vokaler er lyde, du kan synge længe uden at lukke munden. Konsonanter er korte lyde.',explain:'Vokalerne er a, e, i, o, u, y, æ, ø og å. Resten er konsonanter.'});
});
const vokalTael=mk('vokalTael',L=>{const [w,e]=pick(WB.filter(x=>x[0].length>=3&&x[2]<=2)),n=[...w].filter(c=>VK.includes(c)).length;
  return q.num(`Hvor mange vokaler er der i ordet <b>${w}</b>?`,n,{bigEmoji:e,noEval:true,hint:'Gå bogstav for bogstav. Tæl a, e, i, o, u, y, æ, ø og å, og spring de andre over.',explain:`I ${w} er der ${n} vokaler.`})});
const alf=wr('alf',OLD.d_al.gen,'Sig alfabetet stille for dig selv fra begyndelsen, og stop, hvor du skal.');
const ALFU='ABCDEFGHIJKLMNOPQRSTUVWXYZÆØÅ'.split('');
const alfNabo=mk('alfNabo',L=>{const len=L===1?4:5,s=pick([...Array(ALFU.length-len+1).keys()]),g=L===1?pick([1,2]):pick([1,2,3]),rk=ALFU.slice(s,s+len),a=rk[g];
  const wrg=ALFU.filter((x,i)=>Math.abs(i-(s+g))<=4&&!rk.includes(x));
  return mc(`Hvilket bogstav mangler i rækken? <b>${rk.map((x,i)=>i===g?'_':x).join(' ')}</b>`,a,wrg,4,{hint:'Sig alfabetet fra det første bogstav i rækken. Hvilket bogstav springer du over?'})});
const alfOrden=DG.alfOrden;
/* ---------- Rim og stavelser ---------- */
const RG=[['hus','mus','lus','krus'],['kat','hat','rat','mat'],['bil','pil','fil','smil'],['tand','vand','sand','land'],['fisk','disk','frisk'],['hest','fest','vest','test'],['seng','dreng','streng'],['ring','ting','kring','sving'],['is','gris','pris','mis'],['bog','krog','tog'],['bi','ski','fri','ti'],['kop','top','pop'],['bold','kold','hold'],['mor','bror','stor'],['dag','slag','sag'],['kage','bage','tage']];
const rimPaa=mk('rimPaa',L=>{const g=pick(RG),[a,b]=sample(g,2),o=sample(RG.filter(x=>x!==g).flat(),3);
  return mc(`Hvilket ord rimer på <b>${a}</b>?`,b,o,L===1?3:4,{hint:'Sig begge ord højt. Skal de lyde ens til sidst?',explain:`${a} og ${b} rimer.`})});
const rimIkke=mk('rimIkke',L=>{const gs=RG.filter(x=>x.length>=(L===1?3:4)),g=pick(gs.length?gs:RG),k=L===1?2:3,r=sample(g,k),odd=pick(RG.filter(x=>x!==g).flat());
  return mc('Nogle af ordene rimer. Hvilket ord rimer <b>ikke</b>?',odd,r,k+1,{hint:'Sig alle ordene højt. Hvilket ord har en anden slutning end de andre?',explain:`${r.join(', ')} rimer. ${odd} rimer ikke på dem.`})});
const NT_=['','én','to','tre','fire'];
const stavTael=mk('stavTael',L=>{const [w,e,n]=pick(SW.filter(x=>L===1?x[2]<=2:L===2?x[2]<=3:x[2]>=2));
  return q.num(`Klap ordet i takt. Hvor mange stavelser har ordet <b>${w}</b>?`,n,{bigEmoji:e,noEval:true,hint:'Sig ordet langsomt, og klap, hver gang munden åbner sig til en ny lyd-bid.',explain:`Ordet ${w} har ${n} stavelse${n>1?'r':''}.`})});
const stavFind=mk('stavFind',L=>{const mx=L===1?2:L===2?3:4,n=pick([...Array(mx).keys()].map(x=>x+1)),[w,e]=pick(SW.filter(x=>x[2]===n)),o=sample(SW.filter(x=>x[2]!==n&&x[2]<=mx),3);
  return mc(`Hvilket ord har <b>${NT_[n]}</b> stavelse${n>1?'r':''}?`,`${pe(e)} ${w}`,o.map(x=>`${pe(x[1])} ${x[0]}`),4,{art:true,hint:'Sig hvert ord langsomt, og klap stavelserne. Hvilket ord passer til tallet?'})});
/* ---------- Skrive og stave ord ---------- */
const skrivO=mk('skrivO',L=>{const pool=L===1?LY:L===2?W2:[...W2,...W3].filter(w=>w[0].length<=8),[w,e]=pick(pool);
  return q.text('Hvad hedder det? Skriv ordet.',w,{bigEmoji:e,explain:`Ordet staves ${w}.`,hint:L===1?`Sig ordet langsomt, og skriv én lyd ad gangen. Det starter med ${w[0]}.`:'Sig ordet langsomt, og skriv én lyd ad gangen.'})});
const ALLW=new Set(DG.W.map(w=>w[0])),STOP=new Set('bel sul sol tog dog hun han kan ham ren hen ski ske sæl hid hed hud dig mig sig hat het kam kom'.split(' '));
const CONF={b:'p',p:'b',d:'t',t:'d',g:'k',k:'g',m:'n',n:'m',f:'v',v:'f'};
const stavKand1=w=>{const c=[];[...w].forEach((ch,i)=>{
  if('aeiou'.includes(ch))'aeiou'.split('').filter(x=>x!==ch).forEach(x=>c.push(w.slice(0,i)+x+w.slice(i+1)));
  else if(CONF[ch]&&i>0)c.push(w.slice(0,i)+CONF[ch]+w.slice(i+1));
  if(!'aeiouyæøå'.includes(ch)&&i>0)c.push(w.slice(0,i+1)+ch+w.slice(i+1))});
  if(w.length>3)c.push(w.slice(0,-1));
  return uniq(c).filter(x=>x!==w&&!ALLW.has(x)&&!STOP.has(x))};
const stavRigtig=mk('stavRigtig',L=>{const pool=L===1?LY:L===2?W2:[...W2,...W3].filter(w=>w[0].length<=8),[w,e]=pick(pool);
  return mc('Hvordan staves ordet? Sig det langsomt.',w,sample(stavKand1(w),3),L===1?3:4,{bigEmoji:e,noRead:true,hint:'Sig ordet langsomt, og lyt efter hver lyd. Læs hver mulighed, og se, om alle lydene er med.',explain:`Det staves ${w}.`})});
const ordBillede=mk('ordBillede',L=>{const pool=L===1?LY:L===2?[...LY,...W2]:[...W2,...W3].filter(w=>w[0].length<=9),[w,e]=pick(pool);
  const lig=WB.filter(x=>x[0]!==w&&x[1]!==e&&(x[0][0]===w[0]||Math.abs(x[0].length-w.length)<=(L===1?3:1))),ov=lig.length>=3?lig:WB.filter(x=>x[0]!==w&&x[1]!==e);
  return mc('Læs ordene. Hvilket ord passer til billedet?',w,sample(ov,3).map(x=>x[0]),L===1?3:4,{bigEmoji:e,noRead:true,hint:'Læs ét ord ad gangen, lyd for lyd. Hvilket ord passer til billedet?'})});
const SBI=[['Mia ser en kat.','🐱'],['Ali kører en bil.','🚗'],['Far spiser en is.','🍦'],['Mor bager en kage.','🍰'],['Sara har en bold.','⚽'],['Noah læser en bog.','📖'],['Liv drikker mælk.','🥛'],['Emil ser solen.','☀️'],['Yusuf har en hat.','🎩'],['Nanna ser en fisk.','🐟'],['Maja har en cykel.','🚲'],['Oskar spiser en banan.','🍌'],['Selma ser et tog.','🚂'],['Karim har en hund.','🐶'],['Ida ser en stjerne.','⭐'],['Jonas har en gave.','🎁'],['Emma ser en ugle.','🦉'],['Lukas bygger et hus.','🏠'],['Amina tegner en blomst.','🌸'],['Far har en nøgle.','🔑']];
const SBP=[['🐱🥛','Katten drikker mælk.',['Hunden drikker mælk.','Katten spiser en fisk.','Musen drikker mælk.']],['🐶⚽','Hunden leger med en bold.',['Katten leger med en bold.','Hunden leger med en pind.','Hunden sover i en kurv.']],['👧🚲','Pigen cykler.',['Drengen cykler.','Pigen kører bil.','Pigen går i skole.']],['👦🍦','Drengen spiser en is.',['Pigen spiser en is.','Drengen spiser en kage.','Drengen drikker mælk.']],['🐮🌳','Koen står under et træ.',['Koen står under en sol.','Hesten står under et træ.','Koen sover i en seng.']],['👧🎈','Pigen holder en ballon.',['Drengen holder en ballon.','Pigen holder en bold.','Pigen kaster en ballon.']],['🐦🌳','Fuglen sidder i et træ.',['Fisken sidder i et træ.','Fuglen svømmer i havet.','Fuglen sidder på et hus.']],['👨🚗','Far kører en bil.',['Mor kører en bil.','Far cykler på en cykel.','Far kører et tog.']],['🐟🌊','Fisken svømmer i havet.',['Fuglen svømmer i havet.','Fisken sidder i et træ.','Fisken svømmer på land.']],['👩🍰','Mor bager en kage.',['Far bager en kage.','Mor spiser en kage.','Mor bager et brød.']]];
const saetBillede=mk('saetBillede',L=>{
  if(L>=3){const [e,s,w]=pick(SBP);return mc('Læs sætningerne. Hvilken sætning passer til billedet?',s,w,4,{visual:emo(e),noRead:true,hint:'Læs hver sætning langsomt. Hvem er med på billedet, og hvad sker der?'})}
  const [s,e]=pick(SBI),o=sample(SBI.filter(x=>x[1]!==e),L===1?2:3).map(x=>pe(x[1]));
  return mc(`Læs sætningen. Hvilket billede passer? <i>${s}</i>`,pe(e),o,L===1?3:4,{noRead:true,art:true,hint:'Læs sætningen ét ord ad gangen. Hvad er der i sætningen? Find det på billederne.'})});
const CAT=[['dyr',[['🐶','hund'],['🐱','kat'],['🐴','hest'],['🐷','gris'],['🐮','ko'],['🐭','mus'],['🦆','and']]],['mad',[['🍎','æble'],['🍌','banan'],['🍰','kage'],['🧀','ost'],['🍦','is'],['🍓','jordbær'],['🥕','gulerod']]],['køretøjer',[['🚗','bil'],['🚂','tog'],['✈️','fly'],['🚲','cykel'],['⛵','båd'],['🚌','bus']]],['tøj',[['🧦','sok'],['👟','sko'],['🎩','hat'],['🧤','vante'],['👕','trøje']]],['legetøj',[['⚽','bold'],['🧸','bamse'],['🪁','drage'],['🎈','ballon'],['🧩','puslespil']]],['ting i klassen',[['✏️','blyant'],['📖','bog'],['🎒','taske'],['✂️','saks'],['🪑','stol']]]];
const udenFor=mk('udenFor',L=>{const [nm,items]=pick(CAT),r=sample(items,3),[oc,oi]=pick(CAT.filter(c=>c[0]!==nm)),o=pick(oi);
  if(L>=3)return mc('Læs ordene. Hvilket ord passer ikke ind?',o[1],r.map(x=>x[1]),4,{noRead:true,hint:'Tænk på, hvad tre af ordene har tilfælles. Hvilket ord hører ikke med?',explain:`De tre andre er ${nm}.`});
  return mc('Hvilket ord passer ikke ind?',`${pe(o[0])} ${o[1]}`,r.map(x=>`${pe(x[0])} ${x[1]}`),4,{art:true,hint:'Tænk på, hvad tre af tingene har tilfælles. Hvilken hører ikke med?',explain:`De tre andre er ${nm}.`})});
/* ---------- Sætninger og tegn ---------- */
const helS1=strict(TF.bank([
[1,'Hvilken er en hel sætning?','Mia løber.','Mia den.','Løber hurtig.','En stor.'],
[1,'Hvilken er en hel sætning?','Mor bager boller.','Mor boller.','Bager i.','Boller og.'],
[1,'Hvilken er en hel sætning?','Vi spiser is.','Is vi.','Spiser på.','Vi og is.'],
[1,'Hvordan starter en sætning?','Med stort bogstav','Med lille bogstav','Med et tal','Med et punktum'],
[1,'Hvad står der til sidst i en sætning, der fortæller noget?','Et punktum','Et komma','Et stort bogstav','Ingenting'],
[1,'Hvilken sætning er skrevet rigtigt?','Ali har en bil.','ali har en bil.','Ali har en bil','ali har en bil'],
[1,'Hvilken sætning er skrevet rigtigt?','Hunden løber.','hunden løber.','hunden Løber.','Hunden løber'],
[2,'Hvilken er en hel sætning?','Katten sover på sofaen.','Katten på sofaen.','Sover på sofaen.','På den bløde sofa.'],
[2,'Hvilken er en hel sætning?','Ida cykler til skole.','Ida til skole.','Cykler til skole.','Til skolen i dag.'],
[2,'Hvilken er en hel sætning?','Fuglen bygger en rede.','En rede i træet.','Fuglen i træet.','Bygger en rede.'],
[2,'Hvad skal en hel sætning have?','Nogen, der gør noget','Mindst ti ord','Et navn','Et spørgsmålstegn'],
[3,'Hvad mangler der i »Den store hund i haven.«?','Et udsagnsord','Et navneord','Et tillægsord','Et stort bogstav'],
[3,'Hvad mangler der i »Mia og Ali.«?','Et udsagnsord','Et stort bogstav','Et navn','Et punktum'],
[3,'Hvilken er en hel sætning?','Katten drikker mælk.','Katten og mælk.','Drikker mælk.','Den hvide kat.'],
[3,'Hvilken er en hel sætning?','Far kører bilen.','Far og bilen.','Kører bilen.','Den røde bil.'],
[3,'Hvilken sætning er skrevet rigtigt?','Er du glad?','er du glad?','Er du glad.','er du glad'],
[3,'Hvilken er en hel sætning?','Mor drikker kaffe.','Mor og kaffe.','Drikker kaffe.','Den varme kaffe.'],
[3,'Hvilken er en hel sætning?','Katten sover.','Katten og hunden.','Den lille kat.','I haven.'],
[3,'Hvad mangler der i »Spiser en rød is.«?','Nogen, der spiser','Et udsagnsord','Et punktum','Et stort bogstav'],
]),'helS1','Læs sætningen højt. Hvem er med, og hvad sker der? Hvordan begynder og slutter en sætning, du selv skriver?');
const UTVIV=/^(Det er min bold|Hvor er du sød|Hvor er det flot)/;
const TN={f:'Fortælling',s:'Spørgsmål',u:'Udråb'};
const saetTyp=mk('saetTyp',L=>{const ty=L===1?['f','s']:['f','s','u'],[s,t]=pick(SAETT.filter(x=>ty.includes(x[1])&&(L<3||!UTVIV.test(x[0]))));
  return mc(`Hvad slags sætning er det? <i>${L>=3?s.slice(0,-1):s}</i>`,TN[t],ty.map(x=>TN[x]),ty.length,{hint:L>=3?'Tænk på, hvilket tegn der skal stå til sidst. Fortæller den, spørger den, eller råber den?':'Fortæller sætningen noget, spørger den om noget, eller råber den? Se på tegnet til sidst.'})});
const tegn=wr('tegn',OLD.d_te.gen,'Fortæller sætningen noget, spørger den, eller råber den? Læs den højt.');
const stortNavn=wr('stortNavn',DG.stortBog,'Navne på personer, dyr, byer og lande starter med stort bogstav.');
const trykNavn=(o={})=>mk('trykNavn',L=>{const pool=SS(o).filter(s=>s.toks.some(t=>t.k==='e'));let ss;
  if(L>=3){const s=pick(pool),nx=s.tx.ss[s.si+1]||s.tx.ss[s.si-1];ss=nx?(nx.si>s.si?[s,nx]:[nx,s]):[s]}else ss=[pick(pool)];
  const toks=ss.flatMap(s=>s.toks);
  return W.tryk(`Tryk på alle <b>navne</b> i ${ss.length>1?'teksten':'sætningen'}.`,toks.map(t=>t.w),toks.map(t=>t.k==='e'),{hint:'Navne på personer og dyr starter altid med stort bogstav, også midt i en sætning.'})});
/* ---------- En/et, ental og flertal ---------- */
const EE=[['🏠','hus','et'],['🚗','bil','en'],['🐱','kat','en'],['🍎','æble','et'],['🪑','stol','en'],['📖','bog','en'],['🚂','tog','et'],['🐟','fisk','en'],['🌳','træ','et'],['☀️','sol','en'],['🐴','hest','en'],['🍰','kage','en'],['🦆','and','en'],['🐘','elefant','en'],['🎁','gave','en'],['🐶','hund','en'],['🛏️','seng','en'],['🍌','banan','en'],['🎈','ballon','en'],['⌚','ur','et'],['🧦','sok','en'],['🔑','nøgle','en'],['🐭','mus','en'],['🎩','hat','en'],['⭐','stjerne','en'],['🌸','blomst','en'],['🚲','cykel','en'],['🪁','drage','en'],['🥚','æg','et'],['🐑','får','et'],['👁️','øje','et'],['👂','øre','et'],['📺','fjernsyn','et'],['🛞','hjul','et'],['🏰','slot','et'],['🚢','skib','et'],['🧸','bamse','en'],['🥕','gulerod','en']];
const flip=a=>a==='en'?'et':'en';
const enEt1=mk('enEt1',L=>{
  if(L>=3){const it=sample(EE,3),ret=it.map(x=>`${x[2]} ${x[1]}`).join(' · '),
    wrg=uniq([0,1,2].map(i=>it.map((x,j)=>`${j===i?flip(x[2]):x[2]} ${x[1]}`).join(' · '))).filter(x=>x!==ret);
    return mc('Hvilken række er rigtig?',ret,wrg,4,{hint:'Tjek ét ord ad gangen. Sig det højt: en … eller et … Hvad lyder rigtigt?'})}
  const [e,w,a]=pick(EE);
  return mc(`Hedder det <b>en</b> eller <b>et</b>? <i><span class="gap">?</span> ${w}</i>`,a,['en','et'],2,{bigEmoji:e,hint:'Sig begge dele højt: en … og et … Hvad lyder rigtigt?',explain:`Det hedder ${a} ${w}.`})});
const FLE=[['🚗','bil','biler'],['☕','kop','kopper'],['👧','pige','piger'],['🌸','blomst','blomster'],['⭐','stjerne','stjerner'],['🍌','banan','bananer'],['🎈','ballon','balloner'],['🚲','cykel','cykler'],['🧦','sok','sokker'],['🍐','pære','pærer'],['🍅','tomat','tomater'],['🥁','tromme','trommer'],['🎁','gave','gaver'],['🐴','hest','heste'],['🐱','kat','katte'],['🐶','hund','hunde'],['🐷','gris','grise'],['🪑','stol','stole'],['⚽','bold','bolde'],['👦','dreng','drenge'],['🛏️','seng','senge'],['🎩','hat','hatte'],['🏠','hus','huse'],['🐦','fugl','fugle'],['🦊','ræv','ræve'],['🐻','bjørn','bjørne']];
const FLI=[['🐮','ko','køer'],['📖','bog','bøger'],['👶','barn','børn'],['🦶','fod','fødder'],['🧔','mand','mænd'],['🦷','tand','tænder'],['✋','hånd','hænder'],['🪿','gås','gæs'],['🐟','fisk','fisk'],['🐭','mus','mus'],['🥚','æg','æg'],['👁️','øje','øjne']];
const flertal1=mk('flertal1',L=>{
  if(L>=3){const [e,s,p]=pick(FLI);return q.text(`Der er fire. Skriv ordet i flertal: én ${s}, fire …`,p,{visual:emo(e.repeat(4)),hint:'Nogle ord ændrer sig helt i flertal, og nogle hedder det samme i ental og flertal. Sig: én …, to …'})}
  const [e,s,p]=pick(FLE),k=L===1?2:3,w=uniq([p.endsWith('er')?s+'e':s+'er',s+'s',s,p.endsWith('er')?s+'ere':s+'ee']).filter(x=>x!==p);
  return mc(`Én ${s}, ${k===2?'to':'tre'} …`,p,w,L===1?3:4,{visual:emo(e.repeat(k)),hint:'Sig det højt: én …, to … Hvad lyder rigtigt?',explain:`Én ${s}, flere ${p}.`})});
const entalFl=mk('entalFl',L=>{const [e,s,p]=pick(FLE),k=Math.random()<.5?1:3;
  return mc('Hvilket ord passer til billedet?',k===1?s:p,[k===1?p:s],2,{visual:emo(e.repeat(k)),hint:'Tæl tingene på billedet. Er der én eller flere? Flere ting får -er eller -e til sidst.'})});
/* ---------- Ordklasser ---------- */
const NO=[['🐶','hund'],['🚗','bil'],['🐱','kat'],['🏠','hus'],['📖','bog'],['☀️','sol'],['🍰','kage'],['⚽','bold'],['🐟','fisk'],['🍎','æble'],['🪑','stol'],['🐴','hest'],['🌸','blomst'],['🚂','tog']];
const UO=[['🏃','løbe'],['🍽️','spise'],['🦘','hoppe'],['😴','sove'],['🧸','lege'],['🎤','synge'],['📖','læse'],['✏️','tegne'],['🚴','cykle'],['💃','danse'],['🏊','svømme'],['🧁','bage'],['😂','grine'],['👀','kigge'],['🎨','male']];
const TO=['stor','rød','sød','glad','kold','varm','hurtig','lille','blød','grøn'];
const nuOrd=mk('nuOrd',L=>{
  const NA='Navneord',UA='Udsagnsord',TA='Tillægsord',h=L>=3?'Navneord er ting, dyr og mennesker: sæt en eller et foran. Udsagnsord er noget, man gør: sæt at foran. Tillægsord fortæller, hvordan noget er.':'Navneord er ting, dyr og mennesker: sæt en eller et foran. Udsagnsord er noget, man gør: sæt at foran.';
  if(L>=2&&Math.random()<.5){const k=L>=3?pick(['n','u','t']):pick(['n','u']),src=k==='n'?NO.map(x=>x[1]):k==='u'?UO.map(x=>x[1]):TO,a=pick(src),oth=[...(k==='n'?[]:NO.map(x=>x[1])),...(k==='u'?[]:UO.map(x=>x[1])),...(k==='t'||L<3?[]:TO)];
    return mc(`Hvilket ord er et <b>${k==='n'?'navneord':k==='u'?'udsagnsord':'tillægsord'}</b>?`,a,sample(oth.filter(x=>x!==a),3),4,{hint:h})}
  const k=L>=3?pick(['n','u','t']):pick(['n','u']),it=k==='n'?pick(NO):k==='u'?pick(UO):[null,pick(TO)],opts=L>=3?[NA,UA,TA]:[NA,UA];
  return mc(`Hvad er ordet <b>${it[1]}</b>?`,k==='n'?NA:k==='u'?UA:TA,opts,opts.length,Object.assign({hint:h},it[0]?{bigEmoji:it[0]}:{}))});
const VB=[['🏃','løber'],['🍽️','spiser'],['🦘','hopper'],['😴','sover'],['🧸','leger'],['🎤','synger'],['📖','læser'],['✏️','tegner'],['🚴','cykler'],['💃','danser'],['🏊','svømmer'],['🧁','bager'],['😂','griner'],['👀','kigger'],['🎨','maler'],['👏','klapper'],['🥤','drikker']];
const PAR=[['hopper','hoppede','🦘','hoppe','på trampolinen'],['leger','legede','🧸','lege','med en bil'],['tegner','tegnede','✏️','tegne','en hest'],['cykler','cyklede','🚴','cykle','til skole'],['danser','dansede','💃','danse','til musik'],['bygger','byggede','🏰','bygge','et slot'],['kaster','kastede','⚾','kaste','en bold'],['griner','grinede','😂','grine','højt'],['klapper','klappede','👏','klappe','af klovnen'],['spiller','spillede','⚽','spille','fodbold'],['maler','malede','🎨','male','et billede'],['vinker','vinkede','👋','vinke','til mormor'],['fisker','fiskede','🎣','fiske','i søen'],['vasker','vaskede','🧼','vaske','sine hænder'],['svømmer','svømmede','🏊','svømme','i havet'],['lytter','lyttede','👂','lytte','til musik'],['smiler','smilede','😊','smile','til mor']];
const NM=['Mia','Ida','Sara','Liv','Ali','Noah','Emil','Oskar'];
const verbBillede=mk('verbBillede',L=>{
  if(L>=3){const p=pick(PAR),o=sample(PAR.filter(x=>x!==p),3).map(x=>x[1]);return mc('Hvad gjorde barnet i går? Det skete før.',p[1],o,4,{bigEmoji:p[2],hint:'Det skete i går. Udsagnsordet ender på -ede, når noget er sket før.'})}
  const [e,v]=pick(VB);return mc('Hvad gør barnet?',v,sample(VB.filter(x=>x[0]!==e),L===1?2:3).map(x=>x[1]),L===1?3:4,{bigEmoji:e,hint:'Se på billedet. Hvad sker der? Udsagnsordet fortæller, hvad barnet gør.'})});
const datidEde=mk('datidEde',L=>{const p=pick(PAR),n=pick(NM),vis=`I dag ${p[0]} ${n} ${p[4]}. I går <span class="gap">?</span> ${n} ${p[4]}.`;
  if(L>=3)return q.text(`Skriv udsagnsordet i datid. <i>${vis}</i> (at ${p[3]})`,p[1],{hint:'Det skete i går. Tag udsagnsordet i navnemåde, og sæt -ede sidst i ordet.'});
  return mc(`Hvilket ord passer? <i>${vis}</i>`,p[1],[p[0],p[3],p[3]+'t'],L===1?3:4,{hint:'Det skete i går. Udsagnsordet ender på -ede, når noget er sket før.'})});
const tidMC=mk('tidMC',L=>{const p=pick(PAR),n=pick(NM),nu=Math.random()<.5,N='Nutid (det sker nu)',Da='Datid (det skete før)';
  return mc(`Står sætningen i nutid eller datid? <i>${n} ${nu?p[0]:p[1]} ${p[4]}.</i>`,nu?N:Da,[N,Da],2,{hint:'Ender udsagnsordet på -r, eller ender det på -ede? Sker det nu, eller skete det i går?'})});
/* ---------- Modsætninger og ord, der ligner ---------- */
const MOD=[['varm','kold','🔥'],['stor','lille','🐘'],['hurtig','langsom','🐆'],['tung','let','🪨'],['våd','tør','🌧️'],['dag','nat','☀️'],['glad','trist','😀'],['åben','lukket','🔓'],['op','ned','⬆️'],['ung','gammel','👶'],['blød','hård','🛏️'],['sød','sur','🍬'],['ren','beskidt','🧼'],['høj','lav','🗼']];
const MFR=[['Ilden','varm','Isen','kold'],['Elefanten','stor','Musen','lille'],['Skildpadden','langsom','Geparden','hurtig'],['Stenen','tung','Fjeren','let'],['Sneen','hvid','Kullet','sort'],['Citronen','sur','Honningen','sød'],['Havet','vådt','Sandet','tørt'],['Dagen','lys','Natten','mørk']];
const ALLM=MOD.flatMap(x=>[x[0],x[1]]);
const modsatB=mk('modsatB',L=>{
  if(L>=3){const f=pick(MFR),rev=Math.random()<.5,[s1,a1,s2,a2]=f,[A,B]=rev?[[s2,a2],[s1,a1]]:[[s1,a1],[s2,a2]],ans=B[1];
    return mc(`${A[0]} er ${A[1]}. ${B[0]} er <span class="gap">?</span>.`,ans,sample(['glad','rød','fin','lang','trist','ny','gul','tyk'].filter(x=>x!==ans&&x!==A[1]),3),4,{hint:'Hvad er det modsatte af det første ord? Sig begge sætninger højt.'})}
  const m=pick(MOD),sw=Math.random()<.5,[a,b]=sw?[m[1],m[0]]:[m[0],m[1]],o=sample(ALLM.filter(x=>x!==a&&x!==b),3);
  return mc(`Hvad er det modsatte af <b>${a}</b>?`,b,o,L===1?3:4,Object.assign({hint:'Tænk på noget, der er helt anderledes. Sig begge ord højt.'},L===1&&!sw?{bigEmoji:m[2]}:{}))});
const modsat=wr('modsat',OLD.d_mo.gen,'Tænk på noget, der er helt anderledes. Sig begge ord højt.');
const synonym=wr('synonym',OLD.d_sy.gen,'Tænk på et andet ord, der kan stå i stedet, og som betyder det samme.');
const sammenOrd=wr('sammenOrd',OLD.d_sa.gen,'Sig begge ord, og sæt dem sammen til ét ord.');
const bestemt=wr('bestemt',DG.bestemt,'Se på en eller et. Den bestemte form får -en eller -et sidst i ordet.');
const findU=DG.findOrdklasse;
/* ---------- Skriv selv ---------- */
const skriv=d=>mk('skriv',L=>{const s=SKRIV[d],av=L>=3;
  return {kind:'skriv',prompt:`<b>Skriv selv.</b> ${s.p}`,visual:emo(s.e),answer:'(skriv selv)',min:av?10:4,checks:[...s.b,...(av?s.a:[]),'Jeg har læst min tekst højt for mig selv.'],
    hint:av?'Skriv mindst ti ord. Gå tjeklisten igennem til sidst.':'Skriv mindst fire ord. Gå tjeklisten igennem til sidst.',explain:''}});
const {PB,PA,side,NT,BO,D,Tt,U,sk}=TF.dHaefte('d1',skriv);
/* Del 1: Min familie · sætningen og navne */
side(null,'a1','Tekst 1: Min familie','dgram',[[hvorforStort(Tt(0,0)),1,2,3],[trykNavn(Tt(0,0)),1,2,3],[retTegn(Tt(0,0)),1,1,3],[hvemHvad(Tt(0,0)),1,2,3]],[[raekke(Tt(0,0)),3,3,3],[tryk('u',Tt(0,0)),3,3,3]]);
side('d1_sb','a2','Navne skrives med stort','dgram',[BO(stortNavn,1,2,4),[trykNavn(D(0)),1,2,3],[hvorforStort(D(0)),1,2,3],[retTegn(D(0)),1,2,3]],[[faelEgen(D(0)),3,3,4],[tryk('n',D(0)),3,3,3]]);
side(null,'a3','Hvad er en sætning?','dgram',[[helS1,1,2,5],[raekke(D(0)),1,2,4],[retTegn(),1,2,4]],[[hulOrd(D(0)),3,3,4]]);
side(null,'a4','Tekst 2: Hos mormor','dgram',[[hvorforStort(Tt(0,1)),1,2,3],[trykNavn(Tt(0,1)),1,2,3],[retTegn(Tt(0,1)),1,1,3],[hvemHvad(Tt(0,1)),1,2,3]],[[spoergsmaal(Tt(0,1)),3,3,3],[tryk('t',Tt(0,1)),3,3,3]]);
side(null,'a5','Sæt ordene i rækkefølge','dgram',[[raekke(),1,2,5],[helS1,1,2,4],[hvemHvad(),1,2,4]],[[hulOrd(),3,3,4],[stedSkift('s'),3,3,4],[erstat(),3,3,3]]);
side(null,'a6','Ret fejlene','dstav',[[retTegn(D(0)),1,2,4],[retFejl('stav',fStav,D(0)),1,2,3],[helS1,1,2,3],[hvemHvad(D(0)),1,2,3]],[[retFejl('artikel',fArtikel,D(0)),3,3,3]]);
side(null,'a7','Hav det sjovt: Læs og find billedet','dgram',[[saetBillede,1,2,5],[ordBillede,1,2,4],[gaade,1,2,4]],[[udenFor,3,3,4]]);
side(null,'a8','Skriv selv: Min familie','dgram',[sk(0),[retTegn(),1,2,3],[helS1,1,2,3],[raekke(),1,2,4],[hvemHvad(),1,2,3]]);
/* Del 2: Kæledyr · bogstaver, vokaler og konsonanter, første og sidste lyd */
side(null,'b1','Tekst 1: Min hund','dgram',[[tryk('n',Tt(1,0)),1,2,3],[tryk('u',Tt(1,0)),1,2,3],[hulOrd(Tt(1,0)),1,2,3],[hvorforStort(Tt(1,0)),1,2,3]],[[tryk('t',Tt(1,0)),3,3,3],[tryk('p',Tt(1,0)),3,3,3]]);
side(null,'b2','Bogstaver og lyde','dlyd',[BO(bogst,1,2,4),BO(stlille,1,2,4),BO(forl,1,2,4),BO(udl,1,2,4)],[[skrivFor,3,3,4],[skrivSidst,3,3,4],[alfNabo,3,3,4]]);
side('d1_vo','b3','Vokaler og konsonanter','dlyd',[[vokal,1,2,5],BO(forl,1,2,4),BO(udl,1,2,4)],[[vokalTael,3,3,5],[mang,3,3,4]]);
side(null,'b4','Tekst 2: Fiskene','dgram',[[tryk('n',Tt(1,1)),1,2,3],[tryk('u',Tt(1,1)),1,2,3],[hulOrd(Tt(1,1)),1,2,3],[raekke(Tt(1,1)),1,2,3]],[[klasse(Tt(1,1)),3,3,3],[hvemHvad(Tt(1,1)),3,3,3]]);
side('d1_sm','b5','Samme lyd','dlyd',[BO(saml,1,2,5),BO(forl,1,2,4),BO(udl,1,2,4)],[[skrivFor,3,3,4],[skrivSidst,3,3,4],[ordBillede,3,3,4]]);
side(null,'b6','Ret fejlene','dstav',[[retFejl('stav',fStav,D(1)),1,2,4],[retTegn(D(1)),1,2,3],[vokal,1,2,4],BO(skrivFor,1,1,3)],[[retFejl('artikel',fArtikel,D(1)),3,3,3]]);
side(null,'b7','Hav det sjovt: Dyr og lyde','dlyd',[[gaade,1,2,5],[udenFor,1,2,4],[ordBillede,1,2,4]],[[saetBillede,3,3,4]]);
side(null,'b8','Skriv selv: Mit dyr','dgram',[sk(1),[retTegn(),1,2,3],[vokal,1,2,3],[hvemHvad(),1,2,3],BO(forl,1,2,3)],[[skrivFor,3,3,3],[hulOrd(),3,3,3]]);
/* Del 3: Legepladsen · rim og stavelser */
side(null,'c1','Tekst 1: Gyngen','dgram',[[tryk('n',Tt(2,0)),1,2,3],[tryk('u',Tt(2,0)),1,2,3],[hvemHvad(Tt(2,0)),1,2,3],[raekke(Tt(2,0)),1,2,3]],[[tryk('p',Tt(2,0)),3,3,3],[klasse(Tt(2,0)),3,3,3]]);
side('d1_ri','c2','Rim','dlyd',[BO(rimB,1,2,5),[rimPaa,1,2,5],[rimIkke,1,2,4]],[[ordBillede,3,3,4],[stavRigtig,3,3,4]]);
side('d1_st','c3','Stavelser','dlyd',[[stavTael,1,2,5],[stavFind,1,2,4],[taelBog,1,2,4]],[[skrivO,3,3,4]]);
side(null,'c4','Tekst 2: Sandkassen','dgram',[[tryk('n',Tt(2,1)),1,2,3],[tryk('u',Tt(2,1)),1,2,3],[hulOrd(Tt(2,1)),1,2,3],[retTegn(Tt(2,1)),1,1,3]],[[raekke(Tt(2,1)),3,3,3],[tryk('t',Tt(2,1)),3,3,3]]);
side(null,'c5','Rim og stavelser','dlyd',[[rimIkke,1,2,4],[stavTael,1,2,4],[stavFind,1,2,4]],[[vokalTael,3,3,4],[rimPaa,3,3,4]]);
side(null,'c6','Ret fejlene','dstav',[[retFejl('stav',fStav,D(2)),1,2,4],[retTegn(D(2)),1,2,3],[helS1,1,2,3],[stavRigtig,1,2,3]],[[retFejl('artikel',fArtikel,D(2)),3,3,3]]);
side(null,'c7','Hav det sjovt: Rimdans','dlyd',[BO(rimB,1,2,4),[gaade,1,2,4],[udenFor,1,2,4]],[[saetBillede,3,3,4],[rimIkke,3,3,4]]);
side(null,'c8','Skriv selv: På legepladsen','dgram',[sk(2),[retTegn(),1,2,3],[stavTael,1,2,3],[hvemHvad(),1,2,3],[helS1,1,2,3]]);
/* Del 4: Mad · lydrette ord, bogstav der mangler, skriv ordet */
side(null,'d1','Tekst 1: Morgenmad','dgram',[[tryk('n',Tt(3,0)),1,2,3],[tryk('u',Tt(3,0)),1,2,3],[hulOrd(Tt(3,0)),1,2,3],[hvemHvad(Tt(3,0)),1,2,3]],[[trykSammen(Tt(3,0)),3,3,3],[tryk('t',Tt(3,0)),3,3,3]]);
side('d1_lr','d2','Lydrette ord','dstav',[[skrivO,1,2,5],[stavRigtig,1,2,4],BO(skrivFor,1,1,3),BO(skrivSidst,1,1,3)],[[mang,3,3,4],[ordBillede,3,3,4]]);
side('d1_ma','d3','Bogstav, der mangler','dstav',[[mang,1,2,5],[stavRigtig,1,2,4],[taelBog,1,2,4]],[[vokalTael,3,3,4]]);
side(null,'d4','Tekst 2: Frugt','dgram',[[tryk('n',Tt(3,1)),1,2,3],[tryk('u',Tt(3,1)),1,2,3],[hulOrd(Tt(3,1)),1,2,3],[raekke(Tt(3,1)),1,2,3]],[[tryk('t',Tt(3,1)),3,3,3],[klasse(Tt(3,1)),3,3,3]]);
side('d1_so','d5','Skriv ordet','dstav',[[skrivO,1,2,5],[mang,1,2,4],[stavRigtig,1,2,4]],[[stavFind,3,3,4]]);
side(null,'d6','Ret fejlene','dstav',[[retFejl('stav',fStav,D(3)),1,2,4],[retTegn(D(3)),1,2,3],[stavRigtig,1,2,3],[mang,1,2,3]],[[retFejl('artikel',fArtikel,D(3)),3,3,3]]);
side('d1_tb','d7','Hav det sjovt: Tæl bogstaverne','dstav',[[taelBog,1,2,5],[ordBillede,1,2,4],[gaade,1,2,4]],[[skrivSidst,3,3,4],[stavTael,3,3,4]]);
side(null,'d8','Skriv selv: Mad og drikke','dgram',[sk(3),[skrivO,1,2,3],[mang,1,2,3],[retTegn(),1,2,3],[hvemHvad(),1,2,3]]);
/* Del 5: Klassen · en og et, ental og flertal */
side(null,'e1','Tekst 1: Klassen','dgram',[[tryk('n',Tt(4,0)),1,2,3],[tryk('u',Tt(4,0)),1,2,3],[hulOrd(Tt(4,0)),1,2,3],[enEt1,1,2,3]],[[tryk('t',Tt(4,0)),3,3,3],[retFejl('artikel',fArtikel,Tt(4,0)),3,3,3]]);
side('d1_ee','e2','En eller et','dgram',[[enEt1,1,2,6],BO(entalFl,1,2,4),[hulOrd(D(4)),1,2,3]],[[bestemt,3,3,4],[retFejl('artikel',fArtikel,D(4)),3,3,3]]);
side('d1_ef','e3','Ental og flertal','dgram',[[flertal1,1,2,5],BO(entalFl,1,2,5),[enEt1,1,2,3]],[[tryk('p',D(4)),3,3,3],[stedSkift('s'),3,3,4],[klasse(D(4)),3,3,4]]);
side(null,'e4','Tekst 2: Frikvarter','dgram',[[tryk('n',Tt(4,1)),1,2,3],[tryk('u',Tt(4,1)),1,2,3],[hulOrd(Tt(4,1)),1,2,3],[hvemHvad(Tt(4,1)),1,2,3]],[[tryk('p',Tt(4,1)),3,3,3],[raekke(Tt(4,1)),3,3,3]]);
side(null,'e5','Én og flere','dgram',[[flertal1,1,2,5],[enEt1,1,2,4],BO(entalFl,1,2,4)],[[bestemt,3,3,4]]);
side(null,'e6','Ret fejlene','dgram',[[retFejl('artikel',fArtikel,D(4)),1,2,3],[retFejl('stav',fStav,D(4)),1,2,3],[retTegn(D(4)),1,2,3],[enEt1,1,2,3]],[[raekke(D(4)),3,3,3]]);
side(null,'e7','Hav det sjovt: Mange ting','dgram',[[flertal1,1,2,4],[udenFor,1,2,4],[gaade,1,2,4]],[[saetBillede,3,3,4]]);
side(null,'e8','Skriv selv: Min klasse','dgram',[sk(4),[enEt1,1,2,3],[flertal1,1,2,3],[retTegn(),1,2,3],[hvemHvad(),1,2,3]]);
/* Del 6: Stranden · navneord og udsagnsord */
side(null,'f1','Tekst 1: Stranden','dgram',[[tryk('n',Tt(5,0)),1,2,3],[tryk('u',Tt(5,0)),1,2,3],[hulOrd(Tt(5,0)),1,2,3],[klasse(Tt(5,0)),1,1,3]],[[tryk('t',Tt(5,0)),3,3,3]]);
side('d1_nu','f2','Navneord og udsagnsord','dgram',[[nuOrd,1,2,6],[verbBillede,1,2,4],[klasse(D(5)),1,1,3]],[[tryk('t',D(5)),3,3,4],[tryk('p',D(5)),3,3,3]]);
side('d1_fu','f3','Find udsagnsordet','dgram',[[findU,1,2,5],[nuOrd,1,2,4],[tryk('u',D(5)),1,2,3]],[[klasse(D(5)),3,3,4]]);
side(null,'f4','Tekst 2: Is og bad','dgram',[[tryk('n',Tt(5,1)),1,2,3],[tryk('u',Tt(5,1)),1,2,3],[hulOrd(Tt(5,1)),1,2,3],[hvemHvad(Tt(5,1)),1,2,3]],[[klasse(Tt(5,1)),3,3,3],[datidEde,3,3,3]]);
side(null,'f5','Hvad gør de?','dgram',[[verbBillede,1,2,5],[nuOrd,1,2,4],[hvemHvad(),1,2,4]],[[datidEde,3,3,4],[stedSkift('s'),3,3,4]]);
side(null,'f6','Ret fejlene','dstav',[[retTegn(D(5)),1,2,3],[retFejl('stav',fStav,D(5)),1,2,3],[nuOrd,1,2,3],[findU,1,2,3]],[[retFejl('verb',fVerb,D(5)),3,3,3]]);
side(null,'f7','Hav det sjovt: Pantomime','dgram',[[verbBillede,1,2,5],[gaade,1,2,4],[udenFor,1,2,4]],[[tidMC,3,3,4]]);
side(null,'f8','Skriv selv: En dag ved stranden','dgram',[sk(5),[nuOrd,1,2,3],[findU,1,2,3],[retTegn(),1,2,3],[verbBillede,1,2,3]]);
/* Del 7: Vejret · modsætninger og tillægsord */
side(null,'g1','Tekst 1: Regnvejr','dgram',[[tryk('n',Tt(6,0)),1,2,3],[tryk('u',Tt(6,0)),1,2,3],[hulOrd(Tt(6,0)),1,2,3],[hvorforStort(Tt(6,0)),1,2,3]],[[tryk('t',Tt(6,0)),3,3,3],[klasse(Tt(6,0)),3,3,3]]);
side('d1_mo','g2','Modsatte ord','dord',[[modsatB,1,2,6],BO(modsat,1,2,4),BO(udenFor,1,2,3)],[[tryk('t',D(6)),3,3,4],[klasse(D(6)),3,3,4]]);
side('d1_sy','g3','Ord, der ligner hinanden','dord',[BO(synonym,1,2,5),[modsatB,1,2,4],[ordBillede,1,2,3]],[[hulOrd(D(6)),3,3,4],[nuOrd,3,3,3]]);
side(null,'g4','Tekst 2: Solskin','dgram',[[tryk('n',Tt(6,1)),1,2,3],[tryk('u',Tt(6,1)),1,2,3],[hulOrd(Tt(6,1)),1,2,3],[raekke(Tt(6,1)),1,2,3]],[[tryk('t',Tt(6,1)),3,3,3],[klasse(Tt(6,1)),3,3,3]]);
side(null,'g5','Hvordan er det?','dord',[[modsatB,1,2,5],[hulOrd(D(6)),1,2,4],BO(modsat,1,2,4)],[[tryk('t',D(6)),3,3,4],[klasse(D(6)),3,3,3]]);
side(null,'g6','Ret fejlene','dstav',[[retTegn(D(6)),1,2,3],[retFejl('stav',fStav,D(6)),1,2,3],[modsatB,1,2,3],[hvemHvad(D(6)),1,2,3]],[[retFejl('verb',fVerb,D(6)),3,3,3]]);
side(null,'g7','Hav det sjovt: Det modsatte','dord',[[modsatB,1,2,5],[gaade,1,2,4],[udenFor,1,2,4]],[[saetBillede,3,3,4]]);
side(null,'g8','Skriv selv: Vejret i dag','dgram',[sk(6),[modsatB,1,2,3],[hulOrd(),1,2,3],[retTegn(),1,2,3],[nuOrd,1,2,3]]);
/* Del 8: Fødselsdag · fortælle, spørge og udråbe */
side(null,'h1','Tekst 1: Fødselsdag','dgram',[[slutTegn(Tt(7,0)),1,2,4],[retTegn(Tt(7,0)),1,2,3],[saetTyp,1,2,4],[hvorforStort(Tt(7,0)),1,2,3]],[[spoergsmaal(Tt(7,0)),3,3,3]]);
side('d1_te','h2','Punktum og spørgsmålstegn','dgram',[BO(tegn,1,2,5),[slutTegn(),1,2,4],[saetTyp,1,2,4]],[[spoergeord,3,3,4]]);
side(null,'h3','Spørgsmål','dgram',[[spoergeord,1,2,5],[saetTyp,1,2,4],[slutTegn(D(7)),1,2,4]],[[spoergsmaal(D(7)),3,3,4]]);
side(null,'h4','Tekst 2: Gaverne','dgram',[[slutTegn(Tt(7,1)),1,2,4],[retTegn(Tt(7,1)),1,2,3],[saetTyp,1,2,4],[hvorforStort(Tt(7,1)),1,2,3]],[[hulOrd(Tt(7,1)),3,3,3]]);
side(null,'h5','Udråb','dgram',[[saetTyp,1,2,5],[slutTegn(),1,2,5],BO(tegn,1,2,3)],[[spoergsmaal(),3,3,4]]);
side(null,'h6','Ret fejlene','dgram',[[retTegn(D(7)),1,2,4],[retFejl('stav',fStav,D(7)),1,2,3],[slutTegn(),1,2,3],[saetTyp,1,2,3]],[[raekke(D(7)),3,3,3]]);
side(null,'h7','Hav det sjovt: Gæt og spørg','dgram',[[gaade,1,2,4],[saetBillede,1,2,4],[spoergeord,1,2,4]],[[ordBillede,3,3,4]]);
side(null,'h8','Skriv selv: Min fødselsdag','dgram',[sk(7),[retTegn(),1,2,3],[saetTyp,1,2,3],[slutTegn(),1,2,3],[spoergeord,1,2,3]]);
/* Del 9: Vinter · sammensatte ord og bestemt form */
side(null,'i1','Tekst 1: Sneen','dord',[[trykSammen(Tt(8,0)),1,2,3],[tryk('n',Tt(8,0)),1,2,3],[tryk('u',Tt(8,0)),1,2,3],[hulOrd(Tt(8,0)),1,2,3]],[[sammenDel,3,3,3]]);
side('d1_sa','i2','Sammensatte ord','dord',[[sammenOrd,1,2,5],[emojiSammen,1,2,5],[sammenDel,1,2,4]],[[trykSammen(D(8)),3,3,3]]);
side('d1_be','i3','Bestemt form','dgram',[[bestemt,1,2,5],[enEt1,1,2,4],[tryk('n',D(8)),1,2,3]],[[retFejl('navne',fNavne,D(8)),3,3,3]]);
side(null,'i4','Tekst 2: Kælken','dord',[[trykSammen(Tt(8,1)),1,2,3],[tryk('n',Tt(8,1)),1,2,3],[tryk('u',Tt(8,1)),1,2,3],[hulOrd(Tt(8,1)),1,2,3]],[[tryk('t',Tt(8,1)),3,3,3]]);
side(null,'i5','Sæt ord sammen','dord',[[emojiSammen,1,2,5],[sammenOrd,1,2,4],[sammenDel,1,2,4]],[[bestemt,3,3,4]]);
side(null,'i6','Ret fejlene','dstav',[[retFejl('sammen',fSammen,D(8)),1,2,3],[retTegn(D(8)),1,2,3],[retFejl('stav',fStav,D(8)),1,2,3],[bestemt,1,2,4]],[[retFejl('artikel',fArtikel,D(8)),3,3,3]]);
side(null,'i7','Hav det sjovt: Billedord','dord',[[emojiSammen,1,2,5],[gaade,1,2,4],[sammenOrd,1,2,4]],[[saetBillede,3,3,4]]);
side(null,'i8','Skriv selv: En snemand','dord',[sk(8),[emojiSammen,1,2,3],[bestemt,1,2,3],[retTegn(),1,2,3],[sammenDel,1,2,3]]);
/* Del 10: Zoo · alfabetet, alfabetisk orden og stumme bogstaver */
side(null,'j1','Tekst 1: I zoo','dgram',[[tryk('n',Tt(9,0)),1,2,3],[tryk('u',Tt(9,0)),1,2,3],[hulOrd(Tt(9,0)),1,2,3],[hvemHvad(Tt(9,0)),1,2,3]],[[tryk('t',Tt(9,0)),3,3,3],[klasse(Tt(9,0)),3,3,3]]);
side('d1_al','j2','Alfabetet','dlyd',[[alf,1,2,5],[alfNabo,1,2,5],BO(stlille,1,2,4)],[[skrivFor,3,3,4],[skrivSidst,3,3,4]]);
side('d1_ao','j3','Alfabetisk orden','dlyd',[[alfOrden,1,1,5],[alf,1,2,4],[alfNabo,1,2,4]],[[mang,3,3,4]]);
side(null,'j4','Tekst 2: Pingvinerne','dgram',[[tryk('n',Tt(9,1)),1,2,3],[tryk('u',Tt(9,1)),1,2,3],[hulOrd(Tt(9,1)),1,2,3],[hvorforStort(Tt(9,1)),1,2,3]],[[tryk('t',Tt(9,1)),3,3,3],[tryk('p',Tt(9,1)),3,3,3]]);
side(null,'j5','Stumme bogstaver','dstav',[[stumt,1,2,5],[stavRigtig,1,2,4],[mang,1,2,4]],[[dobKons,3,3,4]]);
side(null,'j6','Ret fejlene','dstav',[[retFejl('stav',fStav,D(9)),1,2,4],[retTegn(D(9)),1,2,3],[stumt,1,2,3],[helS1,1,2,3]],[[staveVal(D(9)),3,3,3]]);
side(null,'j7','Hav det sjovt: Ordjagt','dlyd',[[alfOrden,1,1,4],[gaade,1,2,4],[stumt,1,2,4]],[[ordBillede,3,3,4]]);
side(null,'j8','Skriv selv og den store repetition','dgram',[sk(9),[helS1,1,2,3],[nuOrd,1,2,3],[flertal1,1,2,3],[enEt1,1,2,3],[modsatB,1,2,3]]);

TF.regHaefte(PB,PA,{sid:'dan',grade:1,old:'dg1',id:'dg1',prefix:'d1',title:'1. klasse',temaB:'Sprog: bogstaver og lyde, ord og sætninger',temaA:'Avanceret sprog: ordklasser, sætningstyper, stedord og stavning'});
TF.DH[1]={B:PB,A:PA,TX,ALLS,stavFejl};
})();

/* Tusindfryd: Engelsk 1. klasse som hæfte i stil med Excel Grammar & Punctuation (Basis og Avanceret).
   Fabrikken (opgavetyperne) ligger i 05g_a_englib.js. Her er 1.-klassens tekster, egne opgavetyper, skriveopgaver og sider.
   Basis = de første engelske ord (pre-A1): danske opgavetekster, billeder til næsten alt, små sætninger som »I have a cat«.
   Avanceret = modersmålsniveau som Excel Year 1: engelske opgavetekster, dansk hint, store bogstaver, tegn, ordklasser, a/an, -s, and, -ed og stavning.
   Teksterne og opgaverne er selvskrevne. */
(function(){
const TF=(typeof window!=="undefined"?window:globalThis).TF;
const OLD=TF.OLDL,EG=TF.EGEN;
const {pick,sample,shuffle,uniq,rnd}=TF;
/* ---------- Teksterne ---------- */
/* Basis: 5 meget korte sætninger (2-5 ord) med dansk oversættelse (da) og tre forståelsesspørgsmål (q) */
const TB=[
[{titel:'Hello!',s:['Hello, %I ^am @Ida.','%I ^am six.','%My ~nice #mum ^is here.','Say #hello to %her!','Goodbye, @Ida!'],
  da:['Hej, jeg er Ida.','Jeg er seks.','Min søde mor er her.','Sig hej til hende!','Farvel, Ida!'],
  q:[['Who is six?','Ida',['Mum','Mads','Selma']],['Who is here?',"Ida's mum",["Ida's dad","Ida's dog","Ida's friend"]],['What do we say at the end?','Goodbye',['Hello','Thanks','Sorry']]]},
 {titel:'My family',s:['%I ^have a #mum.','%I ^have a #dad.','%My #brother ^is @Jonas.','%He ^is ~big.','%I ^love %my #family.'],
  da:['Jeg har en mor.','Jeg har en far.','Min bror er Jonas.','Han er stor.','Jeg elsker min familie.'],
  q:[['Who is Jonas?','My brother',['My dad','My mum','My dog']],['Is Jonas big or little?','Big',['Little','Small','Tiny']],['What do I love?','My family',['My bike','My cat','My school']]]}],
[{titel:'My colours',s:['%I ^have a ~red #ball.','%I ^have a ~blue #hat.','%My #bag ^is ~green.','%I ^like ~yellow.','%I ^see a ~pink #pig.'],
  da:['Jeg har en rød bold.','Jeg har en blå hat.','Min taske er grøn.','Jeg kan lide gul.','Jeg ser en lyserød gris.'],
  q:[['What colour is the ball?','Red',['Blue','Green','Yellow']],['What is blue?','The hat',['The ball','The bag','The pig']],['What colour is the bag?','Green',['Red','Pink','Yellow']]]},
 {titel:'Count with me',s:['%I ^see one #cat.','%I ^see two #dogs.','%I ^see three #birds.','%I ^see four #fish.','%I ^see five #ducks.'],
  da:['Jeg ser en kat.','Jeg ser to hunde.','Jeg ser tre fugle.','Jeg ser fire fisk.','Jeg ser fem ænder.'],
  q:[['How many dogs do I see?','Two',['One','Three','Four']],['What do I see three of?','Birds',['Cats','Dogs','Ducks']],['How many fish do I see?','Four',['Five','Three','Two']]]}],
[{titel:'Farm animals',s:['%I ^see a #cow.','The #cow ^is ~big.','%I ^see a #pig.','The #pig ^is ~pink.','%I ^like %them.'],
  da:['Jeg ser en ko.','Koen er stor.','Jeg ser en gris.','Grisen er lyserød.','Jeg kan lide dem.'],
  q:[['What is big?','The cow',['The pig','The duck','The hen']],['What colour is the pig?','Pink',['Brown','Black','White']],['Which animals do I see?','A cow and a pig',['A cat and a dog','A hen and a duck','A horse and a sheep']]]},
 {titel:'My dog',s:['%I ^have a #dog.','%He ^is ~little.','%His #name ^is @Bobo.','@Bobo ^can run.','@Bobo ^can jump.'],
  da:['Jeg har en hund.','Han er lille.','Han hedder Bobo.','Bobo kan løbe.','Bobo kan hoppe.'],
  q:[['What is the dog called?','Bobo',['Rex','Max','Bella']],['What can Bobo do?','Run and jump',['Fly and swim','Sing and dance','Read and write']],['Is the dog big?','No, he is little',['Yes, he is big','Yes, he is tall','No, he is old']]]}],
[{titel:'My face',s:['%I ^have two #eyes.','%I ^see with %my #eyes.','%I ^have two #ears.','%I ^hear with %my #ears.','%I ^have a ~little #nose.'],
  da:['Jeg har to øjne.','Jeg ser med mine øjne.','Jeg har to ører.','Jeg hører med mine ører.','Jeg har en lille næse.'],
  q:[['What do I see with?','My eyes',['My ears','My nose','My hands']],['What do I hear with?','My ears',['My eyes','My nose','My feet']],['What is little?','My nose',['My eyes','My ears','My mouth']]]},
 {titel:'Clap your hands',s:['%My #hand ^is ~small.','%I ^clap %my #hands.','%I ^stamp %my #feet.','%I ^touch %my #nose.','%I ^smile with %my #mouth.'],
  da:['Min hånd er lille.','Jeg klapper i hænderne.','Jeg stamper med fødderne.','Jeg rører min næse.','Jeg smiler med min mund.'],
  q:[['What do I clap?','My hands',['My feet','My nose','My eyes']],['What do I touch?','My nose',['My ears','My head','My mouth']],['What do I stamp?','My feet',['My hands','My legs','My arms']]]}],
[{titel:'I like food',s:['%I ^like #apples.','%I ^like #bread.','%I ^like #cheese.','%My #mum ^likes #cake.','%We ^drink #milk.'],
  da:['Jeg kan lide æbler.','Jeg kan lide brød.','Jeg kan lide ost.','Min mor kan lide kage.','Vi drikker mælk.'],
  q:[['What does my mum like?','Cake',['Bread','Cheese','Apples']],['What do we drink?','Milk',['Juice','Water','Tea']],['Do I like bread?','Yes',['No','Only cake','Only milk']]]},
 {titel:'Lunch',s:['%I ^have a #sandwich.','%I ^have an #egg.','@Selma ^has a #banana.','%She ^drinks #juice.','%It ^is ~yummy!'],
  da:['Jeg har en sandwich.','Jeg har et æg.','Selma har en banan.','Hun drikker juice.','Det er lækkert!'],
  q:[['What does Selma have?','A banana',['A sandwich','An egg','An apple']],['What does Selma drink?','Juice',['Milk','Water','Tea']],['What do I have?','A sandwich and an egg',['A banana and juice','A cake and milk','An apple and bread']]]}],
[{titel:'My school bag',s:['%I ^have a ~red #bag.','%I ^have a #pencil.','%I ^have a #ruler.','%I ^have a #book.','%I ^like %my #school.'],
  da:['Jeg har en rød taske.','Jeg har en blyant.','Jeg har en lineal.','Jeg har en bog.','Jeg kan lide min skole.'],
  q:[['What is red?','The bag',['The pencil','The ruler','The book']],['What do I like?','My school',['My bag','My ruler','My book']],['Do I have a ruler?','Yes',['No','Only a pencil','Only a book']]]},
 {titel:'In class',s:['%My #teacher ^is @Mads.','%He ^has a ~big #book.','%We ^read.','%We ^write.','%We ^sing a #song.'],
  da:['Min lærer hedder Mads.','Han har en stor bog.','Vi læser.','Vi skriver.','Vi synger en sang.'],
  q:[['Who is Mads?','My teacher',['My dad','My brother','My friend']],['What do we sing?','A song',['A book','A pencil','A story']],['What does Mads have?','A big book',['A red bag','A small ruler','A new pen']]]}],
[{titel:'How do I feel?',s:['%I ^am ~happy.','%My #sister ^is ~sad.','%My #dad ^is ~tired.','%My #dog ^is ~hungry.','%We ^are #friends.'],
  da:['Jeg er glad.','Min søster er ked af det.','Min far er træt.','Min hund er sulten.','Vi er venner.'],
  q:[['Who is sad?','My sister',['My dad','My dog','I']],['Who is hungry?','My dog',['My dad','My sister','I']],['How is my dad?','Tired',['Happy','Sad','Hungry']]]},
 {titel:'I can',s:['%I ^can swim.','%I ^can jump.','%I ^can dance.','%I ^can sing.','%I ^cannot fly.'],
  da:['Jeg kan svømme.','Jeg kan hoppe.','Jeg kan danse.','Jeg kan synge.','Jeg kan ikke flyve.'],
  q:[['Can I swim?','Yes',['No','Only at night','Only in winter']],['What can I not do?','Fly',['Swim','Dance','Sing']],['Can I dance?','Yes',['No','Not at all','Only with Dad']]]}],
[{titel:'My clothes',s:['%I ^wear a ~red #hat.','%I ^wear ~blue #trousers.','%I ^wear a #coat.','%My #shoes ^are ~black.','%I ^like %my #clothes.'],
  da:['Jeg har en rød hat på.','Jeg har blå bukser på.','Jeg har en frakke på.','Mine sko er sorte.','Jeg kan lide mit tøj.'],
  q:[['What is red?','My hat',['My coat','My trousers','My shoes']],['What colour are the trousers?','Blue',['Red','Green','Black']],['What colour are the shoes?','Black',['Blue','Brown','White']]]},
 {titel:'The weather',s:['%It ^is ~sunny.','%It ^is ~warm.','%I ^see the #sun.','Then %it ^rains.','%I ^get %my #umbrella.'],
  da:['Det er solskin.','Det er varmt.','Jeg ser solen.','Så regner det.','Jeg henter min paraply.'],
  q:[['What is the weather first?','Sunny',['Rainy','Snowy','Windy']],['What do I see?','The sun',['The rain','The snow','The wind']],['What do I get?','My umbrella',['My hat','My coat','My scarf']]]}],
[{titel:'My week',s:['%It ^is @Monday.','%I ^go to #school.','On @Saturday %I ^play.','On @Sunday %I ^sleep.','%I ^like @Saturday.'],
  da:['Det er mandag.','Jeg går i skole.','Om lørdagen leger jeg.','Om søndagen sover jeg.','Jeg kan lide lørdag.'],
  q:[['What day is it?','Monday',['Tuesday','Friday','Sunday']],['When do I play?','On Saturday',['On Monday','On Sunday','On Friday']],['What do I do on Sunday?','I sleep',['I play','I go to school','I run']]]},
 {titel:'Going places',s:['%I ^go by #bus.','%My #dad ^goes by #bike.','%My #mum ^goes by #car.','@Grandpa ^goes by #train.','%We ^like #trips.'],
  da:['Jeg tager bussen.','Min far cykler.','Min mor kører i bil.','Bedstefar tager toget.','Vi kan lide ture.'],
  q:[['How does my dad go?','By bike',['By bus','By car','By train']],['Who goes by train?','Grandpa',['Mum','Dad','I']],['How do I go?','By bus',['By car','By bike','By boat']]]}],
[{titel:'Opposites',s:['The #elephant ^is ~big.','The #mouse ^is ~small.','The #sun ^is ~hot.','The #ice ^is ~cold.','The #turtle ^is ~slow.'],
  da:['Elefanten er stor.','Musen er lille.','Solen er varm.','Isen er kold.','Skildpadden er langsom.'],
  q:[['What is small?','The mouse',['The elephant','The sun','The ice']],['What is hot?','The sun',['The ice','The mouse','The turtle']],['What is slow?','The turtle',['The elephant','The mouse','The sun']]]},
 {titel:'An apple and a cat',s:['%I ^have an #apple.','%I ^have an #egg.','%I ^have a #cake.','%I ^see an #owl.','%I ^see a #cat.'],
  da:['Jeg har et æble.','Jeg har et æg.','Jeg har en kage.','Jeg ser en ugle.','Jeg ser en kat.'],
  q:[['What do I see?','An owl and a cat',['A cake and an egg','A cow and a cat','A pig and an owl']],['Do I have an egg?','Yes',['No','Only a cake','Only an apple']],['What do I have?','An apple, an egg and a cake',['An owl and a cat','A cat and a cake','An egg and an owl']]]}],
];
/* Avanceret: 4-6 sætninger á 4-9 ord, mærket som i 3. klasse (kun navneord, navne, udsagnsord og tillægsord) */
const TA=[
[{titel:'My Name Is Nora',s:['My #name ^is @Nora.','I ^live in @Denmark.','My ~little #brother ^is @Emil.','We ^play in the #garden on @Saturday.','I ^like my ~new #bike.','@Emil ^wants a ~blue #bike.'],
  q:[['What is the girl called?','Nora',['Emil','Denmark','Saturday']],['Who is Emil?','Her brother',['Her dad','Her cousin','Her teacher']],['When do they play in the garden?','On Saturday',['On Monday','On Friday','On Sunday']]]},
 {titel:'Selma and the Rabbit',s:['@Selma ^has a ~fluffy #rabbit.','Its #name ^is @Biscuit.','@Biscuit ^eats #carrots and #lettuce.','The #rabbit ^hops in the #garden.','@Selma ^gives it ~fresh #water.','I ^think @Biscuit ^is ~lucky.'],
  q:[['What is the rabbit called?','Biscuit',['Selma','Carrot','Lettuce']],['What does Biscuit eat?','Carrots and lettuce',['Fish and chips','Bread and milk','Apples and cake']],['Who gives the rabbit water?','Selma',['Biscuit','Mum','Emil']]]}],
[{titel:'Do You Like Pizza?',s:['What ^is your ~favourite #food?','I ^love ~cheesy #pizza!','@Yusuf ^likes ~hot #pasta.','Do you ^like #soup?','No, it ^is too ~hot!','@Aisha ^eats ~sweet #grapes.'],
  q:[['What does Yusuf like?','Hot pasta',['Sweet grapes','Hot soup','Cold pizza']],['Who eats sweet grapes?','Aisha',['Yusuf','The cat','Mum']],['Which sentence is a question?','Do you like soup?',['I love cheesy pizza!','Yusuf likes hot pasta.','Aisha eats sweet grapes.']]]},
 {titel:'Where Is My Hat?',s:['Where ^is my ~red #hat?','^Is it under the #bed?','No, it ^is not there.','Who ^has my #hat?','Look, @Dad ^has my #hat!','He ^wears it on his #head!'],
  q:[['What colour is the hat?','Red',['Blue','Green','Black']],['Who has the hat?','Dad',['The cat','Mum','The dog']],['Is the hat under the bed?','No',['Yes','Maybe','Yes, it is red']]]}],
[{titel:'In the Bag',s:['In my #bag ^are a #book and a #pen.','I ^have an #apple and a #sandwich.','@Mads ^has a ~red #ruler.','The #teacher ^has a ~big #box.','We ^put the #things on the #desk.','Then we ^start the #lesson.'],
  q:[['What does Mads have?','A red ruler',['A red box','A big book','A blue pen']],['Who has a big box?','The teacher',['Mads','The class','Mum']],['Where do we put the things?','On the desk',['In the bag','In the box','On the floor']]]},
 {titel:'At the Park',s:['The #park ^has a ~big #slide.','Two #girls ^play on the #swings.','A #boy ^kicks a ~red #ball.','An ~old #man ^sits on the #bench.','A #dog ^runs after a #stick.','The #sun ^shines on the #grass.'],
  q:[['What do the girls play on?','The swings',['The slide','The bench','The grass']],['Who sits on the bench?','An old man',['A boy','Two girls','A dog']],['What does the dog run after?','A stick',['A ball','A boy','A swing']]]}],
[{titel:'A Busy Morning',s:['I ^wake up at seven.','I ^brush my #teeth.','@Dad ^makes ~hot #toast.','@Mum ^drinks ~sweet #tea.','We ^eat and ^talk together.','Then we ^walk to #school.'],
  q:[['What does Dad make?','Toast',['Tea','Eggs','Soup']],['Who drinks tea?','Mum',['Dad','I','The teacher']],['How do they get to school?','They walk',['They run','They cycle','They take a bus']]]},
 {titel:'Playing Outside',s:['We ^run to the #playground.','@Hamza ^climbs the ~tall #tree.','I ^jump over a ~small #puddle.','@Clara ^throws the #ball to @Hamza.','He ^catches it with one #hand.','Then we ^shout and ^laugh.'],
  q:[['Who climbs the tree?','Hamza',['Clara','I','The teacher']],['What does Clara throw?','The ball',['The stick','A shoe','A hat']],['What do they do at the end?','Shout and laugh',['Sing and dance','Read and write','Eat and drink']]]}],
[{titel:'The Big Cake',s:['@Freja ^bakes a ~huge #cake.','It ^has ~soft #icing and ~sweet #berries.','The #kitchen ^smells ~lovely.','Her ~little #sister ^wants a ~big #slice.','The #cake ^is ~delicious.','Now everyone ^is ~happy.'],
  q:[['What is the icing like?','Soft',['Hard','Salty','Sour']],['What does the little sister want?','A big slice',['A tiny crumb','A whole cake','A cold soup']],['How does the kitchen smell?','Lovely',['Horrible','Smoky','Cold']]]},
 {titel:'A Rainy Day',s:['The #sky ^is ~grey and ~dark.','~Big ~wet #drops ^fall on the #roof.','@Oscar ^wears ~yellow #boots.','He ^jumps in the ~deep #puddles.','His ~warm #coat ^is ~soggy.','He ^goes home for ~hot #cocoa.'],
  q:[['What colour are the boots?','Yellow',['Red','Green','Blue']],['Which word describes the puddles?','Deep',['Dry','Tiny','Yellow']],['What does Oscar want at home?','Hot cocoa',['Cold milk','Fresh bread','Warm soup']]]}],
[{titel:'At the Pond',s:['I ^see two #ducks on the #pond.','Three #frogs ^sit on the #logs.','Four #bugs ^crawl on a #leaf.','Six #birds ^sing in the #trees.','@Maja ^counts all the #animals.'],
  q:[['How many frogs sit on the logs?','Three',['Two','Four','Six']],['Where do the birds sing?','In the trees',['On the pond','On the logs','On a leaf']],['Who counts the animals?','Maja',['I','Mum','The teacher']]]},
 {titel:'Boxes of Toys',s:['@Lukas ^has three #boxes of #toys.','One #box ^has ~tiny #cars and #buses.','One #box ^has ~soft #bears.','The last #box ^has ~colourful #books.','He ^puts the #boxes on a #shelf.'],
  q:[['How many boxes does Lukas have?','Three',['Two','Four','Five']],['What is soft?','The bears',['The cars','The buses','The books']],['Where do the boxes go?','On a shelf',['On a bed','In a car','In a bag']]]}],
[{titel:'The Picnic Basket',s:['@Sofia ^packs a ~big #basket.','In it ^is an #apple.','Next to the #apple ^is a #banana.','@Sofia ^puts in an #egg too.','A #bee ^lands on an ~empty #cup.','What an ~odd #lunch!'],
  q:[['What lands on the cup?','A bee',['A bird','A fly','A wasp']],['What does Sofia put in?','An egg',['A cake','A cup','A bee']],['What is next to the apple?','A banana',['An egg','A cake','A cup']]]},
 {titel:'At the Zoo',s:['@Viktor ^sees an #elephant at the #zoo.','An #owl ^sleeps in a #tree.','A ~tall #giraffe ^eats ~green #leaves.','A #monkey ^holds an #orange.','An #ant ^walks on a #log.','@Viktor ^takes a #photo.'],
  q:[['Who sleeps in a tree?','An owl',['An ant','A monkey','A giraffe']],['What does the monkey hold?','An orange',['An egg','An ice cream','A leaf']],['What does the giraffe eat?','Green leaves',['Green grass','Red apples','Tall trees']]]}],
[{titel:'My Best Friend',s:['@Ida ^has a #cat and a #dog.','We ^run and ^jump in the #park.','@Ida ^likes #jam and #bread.','I ^like #cheese and #apples.','We ^laugh and ^play all #day.','She ^is ~kind and ~funny.'],
  q:[['What pets does Ida have?','A cat and a dog',['A cat and a fish','A rabbit and a dog','A bird and a cat']],['What does Ida like to eat?','Jam and bread',['Cheese and apples','Cake and milk','Fish and chips']],['What is Ida like?','Kind and funny',['Shy and tired','Loud and cross','Small and slow']]]},
 {titel:'Rain and Sun',s:['It ^is ~wet and ~windy.','@Malik ^puts on his #coat and #boots.','His #sister ^has a #hat and a #scarf.','They ^splash and ^stamp.','Then the #sun ^comes out.','The #sky ^is ~blue and ~bright.'],
  q:[['What does Malik put on?','His coat and boots',['His hat and scarf','His coat and hat','His boots and scarf']],['What does his sister have?','A hat and a scarf',['A coat and boots','A coat and a hat','Boots and a scarf']],['What is the sky like at the end?','Blue and bright',['Grey and dark','Wet and windy','Dark and cold']]]}],
[{titel:'Yesterday at the Beach',s:['Yesterday we ^walked to the #beach.','@Liva ^jumped into the ~cold #sea.','@Dad ^cooked ~hot #sausages.','I ^climbed on a ~big #rock.','We ^played #games in the #sand.','Then we ^looked at the ~pink #sky.'],
  q:[['Who jumped into the sea?','Liva',['Dad','I','Mum']],['What did Dad cook?','Hot sausages',['Hot toast','Cold chips','Fresh fish']],['What did they play in the sand?','Games',['Football','Tennis','Cards']]]},
 {titel:'The Birthday Party',s:['@Villads ^invited six #friends.','They ^painted ~funny #faces.','@Mum ^baked a ~big #cake.','We ^clapped and ^cheered.','I ^helped with the #candles.','Everyone ^wanted a ~second #slice.'],
  q:[['Who baked the cake?','Mum',['Villads','Dad','I']],['What did they paint?','Faces',['Cakes','Walls','Boxes']],['How many friends did Villads invite?','Six',['Four','Five','Seven']]]}],
[{titel:'The Lost Key',s:['Who ^has the ~old #key?','^Is it in the #kitchen?','No, it ^is not there!','Where ^is @Dad now?','He ^is in the #garden.','The #key ^is in his #pocket!'],
  q:[['Where is Dad?','In the garden',['In the kitchen','In the car','In his pocket']],['Where is the key?','In his pocket',['In the kitchen','In the garden','On the table']],['Is the key in the kitchen?','No',['Yes','Maybe','Yes, it is old']]]},
 {titel:'The Lost Puppy',s:['What ^is that ~small #sound?','Where ^does it come from?','@Karla ^looks under the #bed.','A ~tiny #puppy ^hides there!','Who ^owns this ~little #dog?','It ^belongs to our ~new #neighbour.'],
  q:[['Where does Karla look?','Under the bed',['In the kitchen','Behind the door','On the roof']],['What hides under the bed?','A tiny puppy',['A big cat','A small mouse','A lost shoe']],['Who owns the puppy?','The new neighbour',['Karla','The teacher','Dad']]]}],
];
/* ---------- Skriv selv ---------- */
const SKB=[
 {p:'Skriv på engelsk, hvem du er. Start fx med: Hello! I am …',c:['Jeg har skrevet mindst tre ord.','Jeg har skrevet I med stort bogstav.','Mit navn starter med stort bogstav.']},
 {p:'Skriv på engelsk om farver og tal, fx I have two red balls.',c:['Jeg har brugt mindst én farve på engelsk.','Jeg har brugt mindst ét tal på engelsk.']},
 {p:'Skriv på engelsk om et dyr, du kan lide, fx I see a cow. The cow is big.',c:['Jeg har skrevet navnet på et dyr på engelsk.','Jeg har brugt a eller an foran dyret.']},
 {p:'Skriv på engelsk om din krop, fx I have two eyes.',c:['Jeg har skrevet mindst to ord for kropsdele på engelsk.','Min sætning slutter med punktum.']},
 {p:'Skriv på engelsk om mad, du kan lide, fx I like apples.',c:['Jeg har skrevet I like eller My mum likes.','Jeg har skrevet mindst ét madord på engelsk.']},
 {p:'Skriv på engelsk om tingene i din skoletaske, fx I have a pencil.',c:['Jeg har brugt a eller an foran mine ting.','Jeg har skrevet mindst to ting.']},
 {p:'Skriv på engelsk, hvordan du har det, og hvad du kan, fx I am happy. I can swim.',c:['Jeg har skrevet I am eller I can.','Jeg har skrevet mindst ét følelsesord eller ét udsagnsord.']},
 {p:'Skriv på engelsk om dit tøj eller vejret, fx I wear a red hat. It is sunny.',c:['Jeg har skrevet I wear eller It is.','Jeg har skrevet mindst ét ord for tøj eller vejr.']},
 {p:'Skriv på engelsk om en ugedag, fx On Monday I go to school.',c:['Jeg har skrevet en ugedag med stort bogstav.','Jeg har skrevet, hvordan jeg tager af sted, fx by bus.']},
 {p:'Skriv på engelsk om dig selv: Hello! I am … I have … I like …',c:['Jeg har skrevet mindst tre små sætninger.','Hver sætning starter med stort bogstav.','Jeg har skrevet I med stort bogstav.']},
];
const SKA=[
 {p:'Write four sentences about yourself. Say who you are, where you live and what you like.',c:['Every sentence starts with a capital letter and ends with a full stop.','I always write I as a capital letter.','My name and the name of my town start with capital letters.']},
 {p:'Write two questions and two exclamations. Ask about a pet or a favourite food.',c:['My questions end with a question mark.','My exclamations end with an exclamation mark.','Every sentence starts with a capital letter.']},
 {p:'Write about your bedroom. Name at least five things in it.',c:['I have named at least five things (nouns).','I have used a or an in front of the nouns.','Every sentence ends with a full stop.']},
 {p:'Write about what you do on a school day. Use at least four doing words.',c:['I have used at least four verbs, e.g. wake, eat, walk, play.','Every sentence starts with a capital letter.','I have used a full stop at the end of every sentence.']},
 {p:'Describe a toy or an animal you like. Use describing words.',c:['I have used at least three adjectives, e.g. big, soft or red.','I have named the toy or animal with a noun.','Every sentence ends with a full stop.']},
 {p:'Write about the animals in a zoo or on a farm. Say how many of each.',c:['I have written at least three plurals, e.g. two ducks, three foxes.','I have checked plurals that need -es, e.g. boxes.','Every sentence starts with a capital letter.']},
 {p:'Write about the things you eat or have in your bag. Use a and an.',c:['I have used a before words that start with a consonant sound.','I have used an before words that start with a vowel sound.','Every sentence ends with a full stop.']},
 {p:'Write about two friends and what they do. Join your ideas with and.',c:['I have used and at least three times.','I have used a full stop at the end of every sentence.','Names start with a capital letter.']},
 {p:'Write about what you did yesterday. Use words that end in -ed.',c:['I have used at least three verbs that end in -ed.','I have started with Yesterday.','Every sentence starts with a capital letter.']},
 {p:'Write a short story about a lost thing. Ask who, what and where questions in it.',c:['I have asked at least two questions with who, what or where.','My questions end with a question mark.','I have checked my spelling and my capital letters.']},
];
const skrivF=d=>L=>{const av=L>=3,s=(av?SKA:SKB)[d];
  return {kind:'skriv',prompt:av?`<b>Write now.</b> ${s.p}`:`<b>Skriv selv.</b> ${s.p}`,answer:'(skriv selv)',min:av?12:3,checks:[...s.c,av?'I have read my sentences aloud to myself.':'Jeg har læst mine ord højt for mig selv.'],
    hint:av?'Write at least 12 words. Go through the checklist at the end.':'Skriv mindst 3 ord på engelsk. Gå tjeklisten igennem til sidst.',explain:''}};
/* ---------- Egne ordbanker (1. klasse) ---------- */
/* Sætningstyper: s = fortælling, q = spørgsmål, e = udråb */
const SAET=[['The cat is black.','s'],['I have a red hat.','s'],['Ida is six years old.','s'],['We play in the park.','s'],['My mum is a nurse.','s'],['The dog likes bones.','s'],['It is a sunny day.','s'],['Mads has a new bike.','s'],['The frog can jump.','s'],['We eat lunch at school.','s'],['Dad cooks dinner.','s'],['Selma and I are friends.','s'],
 ['What is your name?','q'],['Where is my bag?','q'],['Who is that girl?','q'],['Is it a dog?','q'],['Can you swim?','q'],['How old are you?','q'],['Do you like cake?','q'],['Where do you live?','q'],['What is in the box?','q'],['Who has my hat?','q'],
 ['What a big dog!','e'],['Wow, I can fly!','e'],['Ouch, that hurts!','e'],['What a lovely day!','e'],['Hooray, we won!','e'],['Oh no, it is raining!','e'],['How big it is!','e']];
const B={BOYS:['Jonas','Mads','Emil','Oscar','Yusuf','Lukas'],SAET,
 CAPF:['My name is {N}.','I am {N}.','{N} is my friend.','I live in {P}.','I like {D}.','{N} and I play.','We go to {P}.','I see {N} on {D}.'],
 PL2:[['box','boxes','📦'],['bus','buses','🚌'],['glass','glasses','🥛'],['dress','dresses','👗'],['watch','watches','⌚'],['fox','foxes','🦊'],['dish','dishes','🍽️'],['brush','brushes','🖌️']],
 PL3:[['cat','cats'],['dog','dogs'],['hat','hats'],['bed','beds'],['pen','pens'],['book','books'],['tree','trees'],['frog','frogs'],['duck','ducks'],['bag','bags'],['box','boxes'],['bus','buses'],['dish','dishes'],['fox','foxes'],['brush','brushes'],['watch','watches'],['glass','glasses'],['dress','dresses'],['peach','peaches'],['kiss','kisses'],['church','churches']],
 AGR3:[[3,'The cat ___ on the mat.','sits','sit','sitting','sitted'],[3,'The cats ___ on the mat.','sit','sits','sitting','sitted'],[3,'My mum ___ a red bag.','has','have','haves','having'],[3,'My friends ___ a big ball.','have','has','haves','having'],[3,'Ida ___ to school.','walks','walk','walking','walkes'],[3,'We ___ in the park.','play','plays','playing','playes'],[3,'The dog ___ a bone.','likes','like','liking','likees'],[3,'The birds ___ in the tree.','sing','sings','singing','singes'],[3,'He ___ his lunch at one.','eats','eat','eating','eated'],[3,'They ___ to the zoo.','go','goes','going','gos'],[3,'The bus ___ at the corner.','stops','stop','stopping','stoped'],[3,'I ___ a dog.','have','has','having','haves'],[3,'Dad ___ the car.','washes','wash','washing','washs'],[3,'The girls ___ a song.','sing','sings','singing','singes']],
 BE3:[['I ___ six years old.','am',['is','are','be']],['She ___ my sister.','is',['am','are','be']],['We ___ in the park.','are',['is','am','be']],['The dog ___ big.','is',['are','am','be']],['The dogs ___ big.','are',['is','am','be']],['You ___ my friend.','are',['is','am','be']],['Mum and Dad ___ at home.','are',['is','am','be']],['It ___ a sunny day.','is',['are','am','be']],['Yesterday I ___ at home.','was',['were','am','is']],['Yesterday we ___ at school.','were',['was','is','am']]],
 ADJP3:[['a lemon','sour',['loud','soft','sweet']],['a snowman','cold',['hot','loud','sour']],['the sun','hot',['cold','wet','soft']],['a feather','light',['heavy','loud','sour']],['a rock','hard',['soft','fluffy','sweet']],['a kitten','soft',['hard','loud','sour']],['an elephant','big',['tiny','cold','sour']],['a mouse','small',['huge','loud','hot']],['a cheetah','fast',['slow','heavy','sour']],['a snail','slow',['fast','loud','hot']],['thunder','loud',['quiet','soft','small']],['the sea','wet',['dry','hard','sour']],['a cake','sweet',['sour','hard','loud']],['ice cream','cold',['hot','loud','dry']],['a giraffe','tall',['short','tiny','round']]],
 CMP:[['sun','flower'],['foot','ball'],['rain','bow'],['bed','room'],['snow','man'],['cup','cake'],['pan','cake'],['star','fish'],['sand','castle'],['tooth','brush'],['book','case'],['butter','fly'],['bath','room'],['air','plane'],['fire','man'],['play','ground'],['tree','house'],['moon','light'],['rain','coat']],
 QW:[['___ is your name? – My name is Ida.','What',['Where','Who','How']],['___ do you live? – In Aarhus.','Where',['What','Who','When']],['___ is your best friend? – Selma.','Who',['Where','What','How']],['___ old are you? – I am six.','How',['What','Who','Where']],['___ is the cat? – On the bed.','Where',['Who','What','How']],['___ is in the box? – A ball.','What',['Who','Where','How']],['___ is my bag? – Under the chair.','Where',['Who','What','How']],['___ many dogs do you have? – Two.','How',['What','Who','Where']],['___ can you see? – A bird.','What',['Who','Where','How']],['___ is the teacher? – Mads.','Who',['Where','What','How']]]};
const G=TF.ELIB({TB,TA,SKB,SKA,banks:B});
const {mk,mc,tx,en,GAP,strict,cap,lc,SS,join,ordG,stavG,laes,hulOrd,raekke,oversaet,tryk,whyCap,capPick,retTegn,retFejl,fStav,fCap,fArt,fAgree,fPast,fPlur,slutTegn,sentType,amIsAre,haveHas,aAn,plural,pluralPick,agree3,adjPick,compound,qWord,gaadeB,oddOne,boble,oppB,act,verbS,qMake,conj,sForm,ALLB,ALLA,GRP,NAMES,ADVL,NUMW,UMRK,PUN,er,KLA,PL1,SPA}=G;
const skriv=d=>mk('skriv',skrivF(d));
const {PB,PA,side,BO,T,D,U,skB,skA}=TF.eHaefte('e1',skriv);
const E=OLD,pe=e=>`<span class="pe">${e}</span>`;
const dd=(l,x)=>l.filter(y=>y!==x);
/* Basis: ordlister [engelsk, dansk, billede] */
const FAMB=[['mum','mor','👩'],['dad','far','👨'],['brother','bror','👦'],['sister','søster','👧'],['baby','baby','👶'],['grandma','bedstemor','👵'],['grandpa','bedstefar','👴'],['family','familie','👨‍👩‍👧‍👦'],['teacher','lærer','🧑‍🏫'],['house','hus','🏠']];
const COLB=[['red','rød','🔴'],['blue','blå','🔵'],['green','grøn','🟢'],['yellow','gul','🟡'],['orange','orange','🟠'],['purple','lilla','🟣'],['black','sort','⚫'],['white','hvid','⚪'],['brown','brun','🟤'],['pink','lyserød','🩷']];
const ANB=[['cat','kat','🐱'],['dog','hund','🐶'],['cow','ko','🐄'],['pig','gris','🐷'],['duck','and','🦆'],['horse','hest','🐴'],['hen','høne','🐔'],['sheep','får','🐑'],['lion','løve','🦁'],['monkey','abe','🐒'],['elephant','elefant','🐘'],['frog','frø','🐸'],['fish','fisk','🐟'],['bird','fugl','🐦'],['rabbit','kanin','🐰'],['mouse','mus','🐭']];
const BOB=[['eye','øje','👁️'],['ear','øre','👂'],['nose','næse','👃'],['mouth','mund','👄'],['hand','hånd','✋'],['foot','fod','🦶'],['leg','ben','🦵'],['arm','arm','💪'],['tooth','tand','🦷'],['finger','finger','👆']];
const FOB=[['apple','æble','🍎'],['banana','banan','🍌'],['bread','brød','🍞'],['cheese','ost','🧀'],['milk','mælk','🥛'],['egg','æg','🥚'],['cake','kage','🍰'],['pizza','pizza','🍕'],['carrot','gulerod','🥕'],['ice cream','is','🍦'],['water','vand','💧'],['chicken','kylling','🍗'],['grapes','vindruer','🍇'],['juice','juice','🧃'],['sandwich','sandwich','🥪']];
const SCB=[['pencil','blyant','✏️'],['book','bog','📖'],['bag','taske','🎒'],['ruler','lineal','📏'],['scissors','saks','✂️'],['crayon','farvekridt','🖍️'],['clock','ur','🕐'],['computer','computer','💻'],['paper','papir','📄'],['chair','stol','🪑'],['bell','klokke','🔔']];
const THB=[['sun','sol','☀️'],['tree','træ','🌳'],['flower','blomst','🌸'],['car','bil','🚗'],['key','nøgle','🔑'],['moon','måne','🌙'],['star','stjerne','⭐'],['ball','bold','⚽'],['door','dør','🚪'],['window','vindue','🪟'],['bed','seng','🛏️'],['lamp','lampe','💡']];
const CLB=[['hat','hat','🎩'],['coat','frakke','🧥'],['shirt','trøje','👕'],['trousers','bukser','👖'],['shoes','sko','👟'],['socks','strømper','🧦'],['dress','kjole','👗'],['gloves','handsker','🧤'],['scarf','halstørklæde','🧣'],['cap','kasket','🧢'],['boots','støvler','🥾']];
const WEB=[['sun','sol','☀️'],['rain','regn','🌧️'],['snow','sne','❄️'],['wind','vind','💨'],['cloud','sky','☁️'],['umbrella','paraply','☂️'],['rainbow','regnbue','🌈'],['snowman','snemand','⛄']];
const TRB=[['car','bil','🚗'],['bus','bus','🚌'],['train','tog','🚂'],['plane','fly','✈️'],['boat','båd','⛵'],['bike','cykel','🚲'],['tractor','traktor','🚜'],['rocket','raket','🚀'],['helicopter','helikopter','🚁'],['ambulance','ambulance','🚑']];
const NW=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty'];
const HV=[['a cat','🐱'],['a dog','🐶'],['a ball','⚽'],['a bike','🚲'],['a hat','🎩'],['an apple','🍎'],['an egg','🥚'],['a book','📖'],['a kite','🪁'],['a teddy','🧸'],['a car','🚗'],['a fish','🐟']];
const TH=[['a pig','🐷'],['a cow','🐄'],['a bus','🚌'],['a house','🏠'],['a tree','🌳'],['a flower','🌸'],['an owl','🦉'],['an ant','🐜'],['an elephant','🐘'],['an orange','🍊']];
const LK=[['apples','🍎'],['cake','🍰'],['milk','🥛'],['pizza','🍕'],['bananas','🍌'],['bread','🍞'],['cheese','🧀'],['ice cream','🍦'],['carrots','🥕'],['grapes','🍇']];
const CAN=[['run','🏃'],['swim','🏊'],['sing','🎤'],['dance','💃'],['jump','🤸'],['read','📖'],['climb','🧗'],['draw','🎨']];
const FEL=[['happy','😀'],['sad','😢'],['angry','😠'],['tired','😴'],['scared','😱'],['hungry','🤤']];
const WR=[['a hat','🎩'],['a coat','🧥'],['a dress','👗'],['shoes','👟'],['socks','🧦'],['gloves','🧤'],['a scarf','🧣'],['a cap','🧢'],['boots','🥾'],['trousers','👖']];
const WT=[['sunny','☀️'],['rainy','🌧️'],['snowy','❄️'],['windy','💨'],['cloudy','☁️'],['stormy','⛈️']];
const BY=[['bus','🚌'],['train','🚂'],['car','🚗'],['bike','🚲'],['boat','⛵'],['plane','✈️']];
const HB=[['two eyes','👀'],['a nose','👃'],['a mouth','👄'],['two ears','👂'],['two hands','🙌'],['two feet','🦶'],['a tooth','🦷'],['two legs','🦵']];
/* Basis: opgavetyper bygget på ordlisterne */
const betG=(nm,l)=>mk('bet_'+nm,L=>{const it=pick(l);return mc(`Hvad betyder dette engelske ord? <b>${it[0]}</b>`,it[1],dd(l,it).map(x=>x[1]),L===1?3:4,Object.assign({hint:'Sig ordet højt. Kender du et dansk ord, der lyder ligesom?'},L===1?{bigEmoji:it[2]}:{}))});
const billG=(nm,l)=>mk('bill_'+nm,L=>{const it=pick(l),o=sample(dd(l,it).filter(x=>x[2]!==it[2]),L===1?2:3);return mc(`Hvilket billede passer til ordet? <b>${it[0]}</b>`,pe(it[2]),o.map(x=>pe(x[2])),o.length+1,{art:true,hint:'Sig ordet højt, og tænk på, hvordan det ser ud.',explain:`${it[0]} betyder ${it[1]}.`})});
const sentG=(nm,st,l)=>mk('sent_'+nm,L=>{const it=pick(l),o=sample(dd(l,it),L===1?2:3);return mc(`Hvad passer til billedet? ${en(st+' '+GAP+'.')}`,it[0],o.map(x=>x[0]),o.length+1,{bigEmoji:it[1],hint:'Se på billedet. Hvad er det? Sig det på engelsk.'})});
const skrivG=(nm,l)=>mk('skrivord_'+nm,L=>{const ok=l.filter(x=>!/ /.test(x[0])&&x[0].length<=7),it=pick(ok);return tx('Skriv ordet på engelsk.',it[0],{bigEmoji:it[2],hint:'Sig ordet langsomt, og skriv lyd for lyd.'})});
const bk=(nm,items,hint)=>mk(nm,L=>{const pool=items.filter(i=>i[0]<=L),x=pick(pool.length?pool:items);return mc(x[1].replace(/___/g,GAP),x[2],x.slice(3,6),L===1?3:4,{hint})});
const hej=bk('hej',[[1,'Hvad siger du, når du møder nogen?','Hello','Goodbye','Sorry','Please'],[1,'Hvad siger du, når du går din vej?','Goodbye','Hello','Thank you','Good morning'],[1,'Hvad betyder <b>Thank you</b>?','Tak','Hej','Farvel','Undskyld'],[1,'Hvad betyder <b>Hello</b>?','Hej','Farvel','Tak','Undskyld'],[1,'Hvad betyder <b>Goodbye</b>?','Farvel','Hej','Tak','Undskyld'],[1,'Hvad betyder <b>Sorry</b>?','Undskyld','Tak','Hej','Farvel'],[2,'Hvad siger du om morgenen?','Good morning','Good night','Goodbye','Thank you'],[2,'Hvad siger du, før du går i seng?','Good night','Good morning','Hello','Please'],[2,'Hvad siger du, når nogen giver dig en gave?','Thank you','Sorry','Goodbye','Good night'],[2,'Hvad svarer du på <b>How are you?</b>','I am fine, thanks.','My name is Ida.','I am six.','It is a dog.'],[2,'Hvad svarer du på <b>What is your name?</b>','My name is Ida.','I am fine.','I have a dog.','It is red.'],[2,'Hvad svarer du på <b>How old are you?</b>','I am six.','I am fine.','My name is Ida.','I have six.'],[2,'Hvad siger du, når du vil bede pænt om noget?','Please','Sorry','Goodbye','Hello'],[1,'Hvad betyder <b>Please</b>?','Vær så venlig','Tak','Hej','Farvel']],'Tænk på, hvornår du siger det på dansk.');
const OS=t=>`Hvilket ord passer? ${en(t)}`;
const opS=bk('opS',[[1,OS('The ice is cold. The sun is ___.'),'hot','small','wet','slow'],[1,OS('The elephant is big. The mouse is ___.'),'small','hot','tall','slow'],[1,OS('The turtle is slow. The cheetah is ___.'),'fast','cold','old','sad'],[1,OS('The boy is happy. The girl is ___.'),'sad','hot','wet','new'],[1,OS('The day is light. The night is ___.'),'dark','tall','fast','happy'],[2,OS('The box is full. The bag is ___.'),'empty','wet','happy','short'],[2,OS('The giraffe is tall. The dog is ___.'),'short','fast','slow','old'],[2,OS("My hat is new. Dad's hat is ___."),'old','small','cold','tall'],[2,OS('The towel is wet. The shirt is ___.'),'dry','dark','sad','empty'],[2,OS('The door is open. The window is ___.'),'closed','happy','tall','hot'],[2,OS('The lion is loud. The mouse is ___.'),'quiet','hot','dry','new']],'Tænk på det modsatte ord. Hvad hedder det på engelsk?');
const GQ=c=>`Hvad er det? ${en(c)}`;
const gaade1=bk('gaade1',[[1,GQ('It says moo.'),'a cow','a dog','a cat','a pig'],[1,GQ('It says woof.'),'a dog','a cow','a duck','a pig'],[1,GQ('It says meow.'),'a cat','a dog','a cow','a horse'],[1,GQ('It says quack.'),'a duck','a cat','a cow','a dog'],[1,GQ('It says oink.'),'a pig','a duck','a cat','a dog'],[1,GQ('It has two wheels.'),'a bike','a boat','a house','a tree'],[1,GQ('You read it.'),'a book','a ball','a hat','a car'],[1,GQ('You sleep in it.'),'a bed','a cup','a bag','a ball'],[1,GQ('It is yellow. You eat it.'),'a banana','an apple','a carrot','a tomato'],[1,GQ('It is white and cold.'),'snow','the sun','a banana','a pig'],[2,GQ('It flies in the sky.'),'a plane','a car','a boat','a pig'],[2,GQ('It is big and grey.'),'an elephant','a mouse','a duck','a hen'],[2,GQ('You wear it on your feet.'),'shoes','a hat','a book','a ball'],[2,GQ('It is hot. It is in the sky.'),'the sun','a fish','a cow','a bike'],[2,GQ('It swims in the sea.'),'a fish','a cow','a hen','a cat'],[2,GQ('You drink it. It is white.'),'milk','a ball','a book','a hat']],'Læs ét ord ad gangen. Hvad passer det hele på?');
const numNext=mk('numNext',L=>{const n=rnd(1,L===1?7:15);return mc(`Hvilket tal kommer nu? ${en(NW[n]+', '+NW[n+1]+', '+GAP)}`,NW[n+2],[NW[n+3],NW[n],NW[n+4],NW[n+1]],L===1?3:4,{hint:'Tæl højt fra begyndelsen. Hvilket tal kommer lige efter det sidste?'})});
const ogFam=ordG('fam',FAMB),ogCol=ordG('col',COLB),ogAn=ordG('an',ANB),ogBo=ordG('bo',BOB),ogFo=ordG('fo',FOB),ogSc=ordG('sc',SCB),ogTh=ordG('th',THB),ogCl=ordG('cl',CLB),ogWe=ordG('we',WEB),ogTr=ordG('tr',TRB);
const btFam=betG('fam',FAMB),btCol=betG('col',COLB),btAn=betG('an',ANB),btBo=betG('bo',BOB),btFo=betG('fo',FOB),btSc=betG('sc',SCB),btTh=betG('th',THB),btCl=betG('cl',CLB),btWe=betG('we',WEB),btTr=betG('tr',TRB);
const biFam=billG('fam',FAMB),biCol=billG('col',COLB),biAn=billG('an',ANB),biBo=billG('bo',BOB),biFo=billG('fo',FOB),biSc=billG('sc',SCB),biTh=billG('th',THB),biCl=billG('cl',CLB),biWe=billG('we',WEB),biTr=billG('tr',TRB);
const skAn=skrivG('an',ANB),skBo=skrivG('bo',BOB),skFo=skrivG('fo',FOB),skSc=skrivG('sc',SCB),skTh=skrivG('th',THB),skCl=skrivG('cl',CLB),skTr=skrivG('tr',TRB),skCol=skrivG('col',COLB);
const sHave=sentG('have','I have',HV),sThis=sentG('this','This is',TH),sLike=sentG('like','I like',LK),sCan=sentG('can','I can',CAN),sFeel=sentG('feel','I am',FEL),sWear=sentG('wear','I wear',WR),sWea=sentG('wea','It is',WT),sBy=sentG('by','I go by',BY),sHb=sentG('hb','I have',HB);
const nr=(nm,g)=>mk(nm,L=>Object.assign(g(L),{noRead:true}));
const stAn=nr('st_an',stavG('an',ANB)),stFo=nr('st_fo',stavG('fo',FOB)),stCl=nr('st_cl',stavG('cl',CLB)),stSc=nr('st_sc',stavG('sc',SCB)),stTh=nr('st_th',stavG('th',THB));
/* ---------- Avanceret: egne opgavetyper (Year 1-niveau) ---------- */
const STA1={s:'A statement',q:'A question',e:'An exclamation'};
const sent1=mk('sent1',L=>{const [s,t]=pick(SAET);return mc(`What kind of sentence is this? ${en(s)}`,STA1[t],Object.values(STA1),3,{hint:'Fortæller sætningen noget? Spørger den om noget? Eller viser den en stærk følelse?'})});
const okSent=mk('okSent',L=>{const [s,t]=pick(SAET.filter(x=>x[1]!=='e')),end=s.slice(-1),body=s.slice(0,-1),w=body.split(' '),wr=[lc(s[0])+s.slice(1),body,t==='q'?body+'.':body+'?'];
  const mid=w.map((x,i)=>i>0&&/^[a-z]{3,}$/.test(x)?i:-1).filter(i=>i>0);if(mid.length){const j=pick(mid);wr.push(w.map((x,i)=>i===j?cap(x):x).join(' ')+end)}
  return mc('Which sentence is written correctly?',s,uniq(wr),4,{hint:'En sætning starter med stort bogstav og slutter med punktum, spørgsmålstegn eller udråbstegn. Små ord midt i sætningen skrives med lille bogstav.'})});
const KW={n:['noun','naming word'],u:['verb','doing word'],t:['adjective','describing word']};
const KH={n:'Navneord er personer, dyr, steder og ting. Navne tæller også med.',u:'Udsagnsord fortæller, hvad nogen gør eller er. Spørg: Hvad kan man gøre?',t:'Tillægsord fortæller, hvordan noget er. Spørg: What is it like?'};
const findKind=(k,o={})=>mk('find_'+k,L=>{
  const isK=t=>k==='n'?(t.k==='n'||t.k==='e'):t.k===k,ok=s=>s.ws.some(isK)&&s.ws.length>=4&&s.ws.filter(t=>t.k&&!isK(t)).length>=2;
  const pool=SS(o,3).filter(ok),s=pick(pool),ans=pick(s.ws.filter(isK)).w,same=new Set(s.ws.filter(isK).map(t=>lc(t.w)));
  let wr=s.ws.filter(t=>t.k&&!isK(t)).map(t=>t.w);
  const fill=s.ws.filter(t=>!t.k&&!ADVL.test(t.w)&&!NUMW.test(t.w)&&!UMRK.test(t.w)&&!/^(I|my|his|her|its|your|our)$/i.test(t.w)&&t.w.length>1).map(t=>lc(t.w));
  wr=uniq([...wr,...fill]).filter(x=>!same.has(lc(x)));
  return mc(`Which word in the sentence is ${k==='t'?'an':'a'} <b>${KW[k][0]}</b> (${KW[k][1]})? ${en(s.plain)}`,ans,wr,4,{hint:KH[k]})});
const klasse1=(o={})=>mk('klasse1',L=>{
  const cand=[];SS(o,3).forEach(s=>s.toks.forEach((t,i)=>{if(['n','e','u','t'].includes(t.k)&&!/'/.test(t.w))cand.push([s,i])}));
  const [s,i]=pick(cand),t=s.toks[i],vis=join(s.toks.map((x,j)=>j===i?{w:`<u><b>${x.w}</b></u>`}:x));
  return mc(`What kind of word is the underlined word? ${en(vis)}`,KLA[t.k],['noun','verb','adjective'],3,{hint:'Er det en person, et dyr, et sted eller en ting? Fortæller det, hvad nogen gør? Eller fortæller det, hvordan noget er?'})});
const NOUNS=['dog','table','apple','tree','river','teacher','shoe','door','garden','pig','kitchen','moon','girl','bus','cup','house'];
const VERBS=['eat','sing','swim','write','climb','sleep','read','dance','run','jump'];
const ADJS=['big','red','happy','small','soft','hot','cold','tall','funny','kind','dark','sweet','loud','slow','fast'];
const isKindG=(nm,ans,w1,w2,pr,h)=>mk('is_'+nm,L=>mc(pr,pick(ans),[...sample(w1,2),pick(w2)],4,{hint:h}));
const isNoun=isKindG('noun',NOUNS,ADJS,VERBS.filter(v=>!['run','jump','sleep','read','dance'].includes(v)),'Which word is a <b>noun</b> (naming word)?',KH.n);
const isVerb=isKindG('verb',VERBS.filter(v=>!['sleep','read'].includes(v)),NOUNS,ADJS,'Which word is a <b>verb</b> (doing word)?',KH.u);
const isAdj=isKindG('adj',ADJS,NOUNS,VERBS.filter(v=>!['run','jump','sleep','read','dance'].includes(v)),'Which word is an <b>adjective</b> (describing word)?',KH.t);
const AAW=['apple','egg','owl','ant','orange','umbrella','elephant','ice cream','insect','octopus','old hat','empty box','angry ant','ugly frog','orange cat','old owl','hour'].filter(x=>x!=='hour');
const AAC=['dog','cat','pig','bus','house','bike','tree','frog','boy','girl','car','book','hat','sun','big apple','red owl','little ant','happy dog','yellow umbrella','new egg','small elephant','huge elephant','blue bike'];
const aAn1=mk('aAn1',L=>{const an=Math.random()<.5,w=pick(an?AAW:AAC),f=pick(['I have ___ @@.','This is ___ @@.','Look at ___ @@!','Mum has ___ @@.','We see ___ @@.','Is that ___ @@?']);
  return mc(`Choose <b>a</b> or <b>an</b>. ${en(f.replace('___',GAP).replace('@@',w))}`,an?'an':'a',['a','an'],2,{hint:'Se på det ord, der kommer lige efter. Starter det med a, e, i, o eller u, hedder det an. Ellers hedder det a.'})});
const JA=[['I like apples. I like pears.','I like apples and pears.',['I like apples and and pears.','I like apples pears and.','I like and apples pears.']],['Selma has a hat. Selma has a scarf.','Selma has a hat and a scarf.',['Selma has a hat and and scarf.','Selma has a hat a scarf and.','Selma and has a hat a scarf.']],['The sun is hot. The sun is yellow.','The sun is hot and yellow.',['The sun is hot and is and yellow.','The sun and is hot yellow.','The sun is and hot yellow.']],['We run. We jump.','We run and jump.',['We run and and jump.','We and run jump.','We run jump and.']],['I see a cow. I see a pig.','I see a cow and a pig.',['I see a cow and and a pig.','I see a cow a pig and.','I see and a cow a pig.']],['Mum eats bread. Mum drinks milk.','Mum eats bread and drinks milk.',['Mum eats bread and and drinks milk.','Mum and eats bread drinks milk.','Mum eats and bread drinks milk.']],['The cat is little. The cat is soft.','The cat is little and soft.',['The cat is little and and soft.','The cat and is little soft.','The cat is and little soft.']],['I have a pen. I have a ruler.','I have a pen and a ruler.',['I have a pen and and a ruler.','I have a pen a ruler and.','I and have a pen a ruler.']],['We sing. We dance.','We sing and dance.',['We sing and and dance.','We and sing dance.','We sing dance and.']],['Dad has a boat. Dad has a car.','Dad has a boat and a car.',['Dad has a boat and and a car.','Dad has a boat a car and.','Dad and has a boat a car.']],['The frog is green. The frog is wet.','The frog is green and wet.',['The frog is green and and wet.','The frog and is green wet.','The frog is and green wet.']],['It is cold. It is dark.','It is cold and dark.',['It is cold and and dark.','It and is cold dark.','It is cold dark and.']],['I eat an apple. I eat an egg.','I eat an apple and an egg.',['I eat an apple and and an egg.','I eat an apple an egg and.','I and eat an apple an egg.']]];
const joinAnd=mk('joinAnd',L=>{const [a,b,w]=pick(JA);return mc(`Join the two sentences with <b>and</b>. ${en(a)}`,b,w,4,{hint:'Ordet and binder to ting sammen. Skriv det kun én gang, og drop de ord, der gentages.'})});
const AG=[['I like cats ___ dogs.','and'],['We sing ___ dance.','and'],['I have a pen ___ a ruler.','and'],['Do you want tea ___ milk?','or'],['Is it a cat ___ a dog?','or'],['Mum ___ Dad are at home.','and'],['Is the ball red ___ blue?','or'],['The sea is blue ___ deep.','and'],['Do you like apples ___ bananas?','or'],['He runs ___ jumps.','and']];
const andGap=mk('andGap',L=>{const [s,a]=pick(AG);return mc(`Which joining word fits? ${en(s.replace('___',GAP))}`,a,['because','so','if','when','but'].filter(x=>x!==a),4,{hint:'Hvad skal ordet gøre: lægge to ting sammen eller give et valg? De andre ord passer ikke i sætningen.'})});
const PV=[['walk','walked','to school'],['jump','jumped','over the log'],['play','played','in the park'],['help','helped','Mum'],['look','looked','at the stars'],['want','wanted','a cake'],['wash','washed','the car'],['paint','painted','a picture'],['climb','climbed','the tree'],['open','opened','the door'],['talk','talked','to a friend'],['cook','cooked','dinner'],['kick','kicked','the ball'],['push','pushed','the box'],['call','called','Dad'],['clean','cleaned','the room'],['listen','listened','to music'],['visit','visited','Grandma'],['start','started','the game'],['count','counted','the stars'],['wait','waited','for the bus']];
const pastEd=mk('pastEd',L=>{const [b,p,c]=pick(PV),n=pick(NAMES);return tx(`Write the verb in the past tense. ${en(`Yesterday ${n} ${GAP} ${c}. (${b})`)}`,p,{hint:'Det skete i går. Mange udsagnsord får -ed i datid.'})});
const pastMC=mk('pastMC',L=>{const [b,p,c]=pick(PV),n=pick(NAMES);return mc(`Which word completes the sentence? ${en(`Yesterday ${n} ${GAP} ${c}.`)}`,p,[b,b+'s',b+'ing'],4,{hint:'Teksten fortæller om i går. Så skal udsagnsordet stå i datid og ende på -ed.'})});
const tense1=mk('tense1',L=>{const [b,p,c]=pick(PV),n=pick(NAMES),now=Math.random()<.5,s=`${n} ${now?sForm(b):p} ${c}.`;return mc(`Is this sentence about now or about the past? ${en(s)}`,now?'Now':'The past',['Now','The past'],2,{hint:'Se på udsagnsordet. Ender det på -ed, er det sket før. Har det -s, sker det nu.'})});
const wh1=mk('wh1',L=>{const [s,a,w]=pick(B.QW);return mc(`Choose the question word. ${en(s.replace('___',GAP))}`,a,w,4,{hint:'Se på svaret efter tankestregen. Er det et navn, et sted, en ting eller en måde?'})});
const qFit=strict([[3,'Answer: "My name is Ida." Which question fits?','What is your name?','Who is your name?','Where is your name?','What your name is?'],[3,'Answer: "I live in Aarhus." Which question fits?','Where do you live?','Who do you live?','What do you live?','Where you live?'],[3,'Answer: "The cat is under the bed." Which question fits?','Where is the cat?','Who is the cat?','When is the cat?','Where the cat is?'],[3,'Answer: "I have a red ball." Which question fits?','What do you have?','Where do you have?','When do you have?','What you have?'],[3,'Answer: "Jonas is six." Which question fits?','How old is Jonas?','Who old is Jonas?','Where is Jonas?','How is old Jonas?'],[3,'Answer: "Mads is in the garden." Which question fits?','Where is Mads?','Who is Mads?','When is Mads?','Where Mads is?'],[3,'Answer: "Selma has my hat." Which question fits?','Who has my hat?','Where has my hat?','What has my hat?','Who my hat has?'],[3,'Answer: "It is a dog." Which question fits?','What is it?','Where is it?','How is it?','What it is?'],[3,'Answer: "The ball is in the box." Which question fits?','Where is the ball?','Who is the ball?','What is in the ball?','Where the ball is?']],'qFit','Choose the question.','Se på svaret. Spørger spørgsmålet om et sted, en person eller en ting? Og står ordene i den rigtige rækkefølge?');
const qAns=strict([[3,'Where is the dog?','In the garden.','Ida.','A bone.','Red.'],[3,'Who is that boy?','He is Jonas.','In the park.','A ball.','It is green.'],[3,'What is in the bag?','A book.','Under the bed.','Mads.','At school.'],[3,'Where do you live?','In Odense.','My mum.','A red car.','Six.'],[3,'Who has my pen?','Selma has it.','On the desk.','Blue.','Yes, I do.'],[3,'What do you eat?','An apple.','In the kitchen.','My dad.','Tomorrow.'],[3,'Where is my hat?','On the chair.','Aisha.','A big one.','Yellow.'],[3,'Who is your teacher?','Mrs Hansen.','In the room.','A pencil.','Very big.'],[3,'What is in the box?','A teddy.','Under the table.','My sister.','At home.'],[3,'Where are the ducks?','On the pond.','Oscar and Ida.','Some bread.','Four.']],'qAns','Choose the answer.','Spørger spørgsmålet om en person, et sted eller en ting? Find det svar, der passer.');
const STV=[['cat',['catt','kat','cet'],'The ___ sat on the mat.'],['dog',['dogg','dok','doog'],'My ___ can run.'],['sun',['sunn','sonn','suun'],'The ___ is hot.'],['bed',['bedd','beed','bedt'],'I go to ___ at eight.'],['hat',['hatt','haat','hatte'],'Dad has a red ___.'],['pig',['pigg','piig','pyg'],'The ___ is pink.'],['big',['bigg','biig','bygg'],'The bus is ___.'],['run',['runn','ruun','rynn'],'I can ___ fast.'],['sit',['sitt','siit','syt'],'Please ___ down.'],['mum',['mumm','muum','mumn'],'My ___ is kind.'],['dad',['dadd','daad','dadt'],'My ___ has a car.'],['box',['boxx','bocks','boks'],'The ___ is empty.'],['cup',['cupp','kup','cuup'],'I drink from a ___.'],['the',['teh','thhe','hte'],'___ cat is black.'],['said',['sed','sayd','siad'],'“Hello,” ___ Mum.'],['was',['wuz','woz','whas'],'It ___ a sunny day.'],['you',['yu','yoo','yuo'],'Can ___ swim?'],['they',['thay','thei','thye'],'___ are my friends.'],['little',['litle','littel','litul'],'A ___ mouse hid.'],['come',['kome','comm','coem'],'Please ___ here.'],['school',['skool','scool','shcool'],'I go to ___ by bus.'],['friend',['freind','frend','frind'],'Ida is my ___.'],['because',['becos','becuse','becaus'],'I smile ___ I am happy.'],['house',['hous','howse','huse'],'We live in a big ___.'],['play',['plai','plae','plei'],'Let us ___ outside.'],['look',['luk','lok','loook'],'___ at that bird!'],['like',['lik','liek','lyke'],'I ___ ice cream.'],['love',['luv','lov','lovve'],'I ___ my dog.'],['my',['mi','mye','mey'],'This is ___ bag.'],['here',['heer','hier','heere'],'Come ___, please.'],['home',['hom','hoem','homm'],'I am at ___.']];
const stav1=mk('stav1',L=>{const [w,wr,f]=pick(STV);return mc(`Which word is spelt correctly? ${en(f.replace('___',GAP))}`,w,wr,4,{noRead:true,hint:'Sig ordet langsomt, og skriv lyd for lyd. Mange engelske ord staves ikke, som de lyder. Hvilket ser rigtigt ud?'})});
const CV=[['cat','🐱'],['dog','🐶'],['pig','🐷'],['sun','☀️'],['bus','🚌'],['hen','🐔'],['fox','🦊'],['hat','🎩'],['bed','🛏️'],['leg','🦵'],['bat','🦇'],['ant','🐜'],['web','🕸️'],['log','🪵'],['pan','🍳'],['van','🚐']];
const cvc=mk('cvc',L=>{const [w,e]=pick(CV),i=w.search(/[aeiou]/),v=w[i];return mc(`Which letter is missing? ${en(w.slice(0,i)+GAP+w.slice(i+1))}`,v,['a','e','i','o','u'].filter(x=>x!==v),4,{bigEmoji:e,hint:'Se på billedet, og sig ordet langsomt. Hvilken lyd står i midten?'})});
const typeWord=mk('typeWord',L=>{const [w,e]=pick(CV);return tx('Write the word for the picture.',w,{bigEmoji:e,hint:'Sig ordet langsomt, og skriv lyd for lyd.'})});
const odd1=mk('odd1',L=>{const ks=Object.keys(GRP),g=pick(ks),o=pick(ks.filter(k=>k!==g)),ws=sample(GRP[g],3),odd=pick(GRP[o]);return mc(`Which word does not belong? ${en(shuffle([...ws,odd]).join(', '))}`,odd,ws,4,{hint:'Find ud af, hvad de fleste ord har til fælles: dyr, mad, farver, skoleting eller noget helt andet.'})});
const riddle1=strict([[3,'I am yellow and long. Monkeys love me.','a banana','an apple','a carrot','a lemon'],[3,'I have four legs and I say woof.','a dog','a cat','a cow','a duck'],[3,'I am white and cold. I fall from the sky in winter.','snow','rain','a cloud','sand'],[3,'I have two wheels. You ride me.','a bike','a car','a bus','a boat'],[3,'I am hot and yellow. I shine in the sky by day.','the sun','the moon','a cloud','a bird'],[3,'You read me. I have pages and a cover.','a book','a ball','a bag','a bed'],[3,'I live in water. I have fins and I can swim.','a fish','a bird','a cat','a pig'],[3,'I am big and grey. I have a long trunk.','an elephant','a mouse','a lion','a horse'],[3,'You wear me on your feet. I come in pairs.','shoes','hats','gloves','scarves'],[3,'I am a bird. I say hoot at night.','an owl','a hen','a duck','a cow'],[3,'I am sweet and cold. You lick me on a hot day.','ice cream','soup','bread','cheese'],[3,'I tell the time. I have two hands.','a clock','a book','a lamp','a chair'],[3,'I am orange. Rabbits like to eat me.','a carrot','a banana','an apple','a cake']],'riddle1','Solve the riddle.','Læs ét ord ad gangen. Hvad passer det hele på?');
const OP1=[['big','small'],['hot','cold'],['up','down'],['happy','sad'],['fast','slow'],['open','shut'],['wet','dry'],['old','new'],['day','night'],['tall','short'],['in','out'],['full','empty']];
const opp1=mk('opp1',L=>{const p=pick(OP1),sw=Math.random()<.5,[a,b]=sw?p:[p[1],p[0]];return mc(`What is the opposite of <b>${a}</b>?`,b,OP1.filter(x=>x!==p).flat(),4,{hint:'Tænk på ordet på dansk. Hvad er det modsatte? Find så det engelske ord.'})});
/* ---------- Siderne ---------- */
const tt=(d,i)=>[`Text ${i+1}: ${TB[d][i].titel}`,`Text ${i+1}: ${TA[d][i].titel}`];
const txB=(d,i)=>[[laes(T(d,i)),1,2,3],[oversaet(T(d,i)),1,2,4],[raekke(T(d,i)),1,2,3],[hulOrd(T(d,i)),1,2,3]];
const txA=(d,i,x)=>[[laes(T(d,i)),3],[x,3],[hulOrd(T(d,i)),3],[raekke(T(d,i)),3]];
/* Del 1: Hello! (Basis) | Store bogstaver og punktum (Avanceret) */
side(0,1,null,...tt(0,0),'elaes',txB(0,0),txA(0,0,whyCap(T(0,0))));
side(0,2,'e1_he','Hello and goodbye','Capital letters','esaet',[BO(E.e_he,1,2,4),[hej,1,2,4],[oversaet(T(0,0)),1,2,3],[whyCap(T(0,0)),1,2,3]],[[capPick,5],[whyCap(D(0)),4],[okSent,4],[retTegn(D(0)),3]]);
side(0,3,'e1_fa','My family','Names and the word I','eord',[[ogFam,1,2,4],[btFam,1,2,4],[biFam,1,2,3],[amIsAre,1,2,3]],[[tryk('e',D(0)),4],[capPick,4],[whyCap(D(0)),4],[retTegn(U(0)),3]]);
side(0,4,null,...tt(0,1),'elaes',txB(0,1),txA(0,1,tryk('e',T(0,1))));
side(0,5,null,'I am, I have','Full stops','esaet',[[amIsAre,1,2,4],[haveHas,1,2,4],[sHave,1,2,4],[capPick,1,2,3]],[[slutTegn(D(0)),5],[okSent,4],[sent1,3],[raekke(D(0)),3]]);
side(0,6,null,'Fix the mistakes','Proofread','esaet',[[retFejl('cap',fCap,D(0)),1,2,3],[retTegn(D(0)),1,2,3],[retFejl('stav',fStav,D(0)),1,2,3],[retFejl('art',fArt,D(0)),1,2,3]],[[retFejl('cap',fCap,D(0)),3],[retTegn(D(0)),3],[retFejl('stav',fStav,D(0)),3],[capPick,3]]);
side(0,7,null,'Have fun: Who is who?','Have fun: Riddles','eord',[[gaade1,1,2,4],[oddOne,1,2,4],[boble,1,2,3],[ogFam,2,2,3]],[[riddle1,4],[odd1,4],[compound,3],[cvc,3]]);
side(0,8,null,'Write: Hello! I am …','Write now: About me','esaet',[skB(0),[hej,1,2,3],[capPick,1,2,3],[retTegn(U(0)),1,2,3]],[skA(0),[capPick,4],[okSent,4],[retTegn(U(0)),3]]);
/* Del 2: Farver og tal | Spørgsmål og udråb */
side(1,1,null,...tt(1,0),'elaes',txB(1,0),txA(1,0,slutTegn(T(1,0))));
side(1,2,'e1_co','Colours','Statements and questions','eord',[BO(E.e_fa,1,2,4),[ogCol,1,2,4],[biCol,1,2,3],[EG.colourOf,1,1,3]],[[sent1,5],[slutTegn(D(1)),4],[okSent,4]]);
side(1,3,'e1_nu','Numbers to 20','Question marks and exclamation marks','eord',[BO(E.e_ta,1,2,5),[numNext,1,2,4],[EG.countEn,1,2,3]],[[slutTegn(U(1)),5],[sent1,4],[retTegn(D(1)),3]]);
side(1,4,null,...tt(1,1),'elaes',txB(1,1),txA(1,1,slutTegn(T(1,1))));
side(1,5,'e1_ct','Count in English','Question and answer','eord',[[EG.countEn,1,2,6],[numNext,1,2,3],BO(E.e_ta,2,2,3)],[[qAns,5],[wh1,4],[qFit,3]]);
side(1,6,null,'Fix the mistakes','Proofread','esaet',[[retFejl('stav',fStav,D(1)),1,2,3],[retFejl('cap',fCap,D(1)),1,2,3],[retTegn(D(1)),1,2,3],[retFejl('agree',fAgree,D(1)),1,2,3]],[[retTegn(D(1)),3],[retFejl('cap',fCap,D(1)),3],[retFejl('stav',fStav,D(1)),3],[okSent,3]]);
side(1,7,'e1_wc','Have fun: What colour is it?','Have fun: Spelling','eord',[[EG.colourOf,1,1,5],[btCol,1,2,3],[oddOne,1,2,3],[skCol,2,2,3]],[[stav1,4],[cvc,4],[typeWord,3],[odd1,3]]);
side(1,8,null,'Write: Colours and numbers','Write now: Questions and exclamations','esaet',[skB(1),[EG.colourOf,1,1,3],[numNext,1,2,3],[ogCol,1,2,3]],[skA(1),[sent1,4],[okSent,4],[qFit,3]]);
/* Del 3: Dyr | Navneord */
side(2,1,null,...tt(2,0),'elaes',txB(2,0),txA(2,0,tryk('n',T(2,0))));
side(2,2,'e1_an','Animals','Nouns','eord',[BO(E.e_dy,1,2,4),[ogAn,1,2,4],[biAn,1,2,3],[btAn,1,2,3]],[[isNoun,5],[tryk('n',D(2)),4],[klasse1(D(2)),4]]);
side(2,3,null,'More than one','Common and proper nouns','esaet',[[plural,1,2,6],BO(E.e_fl,1,2,4),[ogAn,2,2,3]],[[tryk('f',D(2)),4],[tryk('e',D(2)),4],[findKind('n',D(2)),4]]);
side(2,4,null,...tt(2,1),'elaes',txB(2,1),txA(2,1,tryk('n',T(2,1))));
side(2,5,'e1_se','I can see …','Finding nouns','esaet',[[EG.seeSentence,1,1,5],[sThis,1,2,4],[oversaet(T(2,0)),1,2,3]],[[findKind('n',D(2)),5],[klasse1(D(2)),4],[aAn1,3]]);
side(2,6,null,'Fix the mistakes','Proofread','esaet',[[retFejl('stav',fStav,D(2)),1,2,3],[retFejl('cap',fCap,D(2)),1,2,3],[retTegn(D(2)),1,2,3],[retFejl('art',fArt,D(2)),1,2,3]],[[retFejl('stav',fStav,D(2)),3],[retFejl('cap',fCap,D(2)),3],[retFejl('art',fArt,D(2)),3],[retTegn(D(2)),3]]);
side(2,7,null,'Have fun: Animal riddles','Have fun: Word puzzles','eord',[[gaade1,1,2,4],[boble,1,2,4],[skAn,2,2,3],[oddOne,1,2,3]],[[compound,4],[odd1,4],[riddle1,4]]);
side(2,8,null,'Write: My animal','Write now: My bedroom','esaet',[skB(2),[sThis,1,2,3],[plural,1,2,3],[ogAn,1,2,3]],[skA(2),[isNoun,4],[aAn1,4],[klasse1(U(2)),3]]);
/* Del 4: Kroppen | Udsagnsord */
side(3,1,null,...tt(3,0),'elaes',txB(3,0),txA(3,0,tryk('u',T(3,0))));
side(3,2,'e1_bo','My body','Verbs','eord',[BO(E.e_kr,1,2,4),[ogBo,1,2,4],[biBo,1,2,3],[btBo,1,2,3]],[[isVerb,5],[tryk('u',D(3)),4],[klasse1(D(3)),4]]);
side(3,3,null,'I have two …','is, am and are','esaet',[[sHb,1,2,5],[haveHas,1,2,4],[plural,1,2,3]],[[amIsAre,5],[agree3,4],[findKind('u',D(3)),4]]);
side(3,4,null,...tt(3,1),'elaes',txB(3,1),txA(3,1,tryk('u',T(3,1))));
side(3,5,null,'Clap, stamp, touch','Doing words','esaet',[[act,1,2,5],[sCan,1,2,4],[oversaet(T(3,1)),1,2,3]],[[findKind('u',D(3)),4],[agree3,5],[klasse1(U(3)),3]]);
side(3,6,null,'Fix the mistakes','Proofread','esaet',[[retFejl('stav',fStav,D(3)),1,2,3],[retFejl('cap',fCap,D(3)),1,2,3],[retTegn(D(3)),1,2,3],[retFejl('agree',fAgree,D(3)),1,2,3]],[[retFejl('agree',fAgree,D(3)),3],[retFejl('stav',fStav,D(3)),3],[retFejl('cap',fCap,D(3)),3],[amIsAre,3]]);
side(3,7,null,'Have fun: Show me!','Have fun: Spelling','eord',[[skBo,2,2,4],[oddOne,1,2,4],[gaade1,1,2,4]],[[cvc,4],[typeWord,4],[stav1,4]]);
side(3,8,null,'Write: My body','Write now: My school day','esaet',[skB(3),[sHb,1,2,3],[haveHas,1,2,3],[btBo,1,2,3]],[skA(3),[isVerb,4],[agree3,4],[retTegn(U(3)),3]]);
/* Del 5: Mad | Tillægsord */
side(4,1,null,...tt(4,0),'elaes',txB(4,0),txA(4,0,tryk('t',T(4,0))));
side(4,2,'e1_fo','Food','Describing words','eord',[BO(E.e_mt,1,2,4),[ogFo,1,2,4],[biFo,1,2,3],[btFo,1,2,3]],[[isAdj,5],[tryk('t',D(4)),4],[adjPick,4]]);
side(4,3,null,'I like …','Adjectives','esaet',[[sLike,1,2,5],[verbS,1,2,4],[haveHas,1,2,3]],[[adjPick,5],[findKind('t',D(4)),4],[opp1,4]]);
side(4,4,null,...tt(4,1),'elaes',txB(4,1),txA(4,1,tryk('t',T(4,1))));
side(4,5,null,'Food words','Opposites','eord',[[skFo,2,2,3],[btFo,2,2,4],[ogFo,2,2,3],[stFo,1,2,2]],[[opp1,5],[klasse1(D(4)),4],[findKind('t',D(4)),4]]);
side(4,6,null,'Fix the mistakes','Proofread','esaet',[[retFejl('stav',fStav,D(4)),1,2,3],[retFejl('cap',fCap,D(4)),1,2,3],[retTegn(D(4)),1,2,3],[retFejl('agree',fAgree,D(4)),1,2,3]],[[retFejl('stav',fStav,D(4)),3],[retFejl('cap',fCap,D(4)),3],[retFejl('agree',fAgree,D(4)),3],[retTegn(D(4)),3]]);
side(4,7,null,'Have fun: Lunchbox','Have fun: Riddles','eord',[[oddOne,1,2,4],[gaade1,1,2,4],[biFo,2,2,4]],[[riddle1,4],[adjPick,4],[odd1,4]]);
side(4,8,null,'Write: Food I like','Write now: My favourite toy or animal','esaet',[skB(4),[sLike,1,2,3],[btFo,1,2,3],[verbS,1,2,3]],[skA(4),[isAdj,4],[adjPick,4],[klasse1(U(4)),3]]);
/* Del 6: Skole | Flertal */
side(5,1,null,...tt(5,0),'elaes',txB(5,0),txA(5,0,tryk('n',T(5,0))));
side(5,2,'e1_sc','School things','Plurals with -s','eord',[[EG.school,1,2,4],[ogSc,1,2,4],[biSc,1,2,3],[btSc,1,2,3]],[[plural,5],[pluralPick,4],[tryk('n',D(5)),4]]);
side(5,3,'e1_th','Things around me','Plurals with -es','eord',[BO(E.e_ti,1,2,4),[ogTh,1,2,4],[biTh,1,2,3],[btTh,1,2,3]],[[pluralPick,5],[plural,4],[retFejl('plur',fPlur,D(5)),3]]);
side(5,4,null,...tt(5,1),'elaes',txB(5,1),txA(5,1,tryk('n',T(5,1))));
side(5,5,null,'I have a …','One or many?','esaet',[[sHave,1,2,5],[aAn,1,2,4],[haveHas,1,2,3]],[[amIsAre,4],[agree3,4],[plural,4]]);
side(5,6,null,'Fix the mistakes','Proofread','esaet',[[retFejl('stav',fStav,D(5)),1,2,3],[retFejl('cap',fCap,D(5)),1,2,3],[retTegn(D(5)),1,2,3],[retFejl('art',fArt,D(5)),1,2,3]],[[retFejl('plur',fPlur,D(5)),3],[retFejl('stav',fStav,D(5)),3],[retFejl('cap',fCap,D(5)),3],[retTegn(D(5)),3]]);
side(5,7,null,'Have fun: Word detectives','Have fun: Spelling','eord',[[skSc,2,2,3],[skTh,2,2,3],[oddOne,1,2,3],[stSc,1,2,3]],[[compound,4],[stav1,4],[cvc,4]]);
side(5,8,null,'Write: My school bag','Write now: Zoo or farm','esaet',[skB(5),[sHave,1,2,3],[aAn,1,2,3],[btSc,1,2,3]],[skA(5),[plural,4],[pluralPick,4],[findKind('n',D(5)),3]]);
/* Del 7: Følelser og handlinger | a og an */
side(6,1,null,...tt(6,0),'elaes',txB(6,0),txA(6,0,tryk('n',T(6,0))));
side(6,2,'e1_fe','Feelings','a or an','eord',[[EG.feel,1,2,4],[sFeel,1,2,4],[amIsAre,1,2,4]],[[aAn1,6],[retFejl('art',fArt,D(6)),3],[tryk('n',D(6)),3]]);
side(6,3,'e1_ac','Actions','a, an and describing words','eord',[[EG.act,1,2,4],[act,1,2,4],[sCan,1,2,4]],[[aAn1,6],[findKind('n',D(6)),3],[isNoun,3]]);
side(6,4,null,...tt(6,1),'elaes',txB(6,1),txA(6,1,tryk('n',T(6,1))));
side(6,5,null,'I can …','Which one?','esaet',[BO(E.e_ca,1,2,5),[sCan,1,2,4],[oversaet(T(6,1)),1,2,3]],[[aAn1,5],[tryk('n',D(6)),4],[klasse1(D(6)),3]]);
side(6,6,null,'Fix the mistakes','Proofread','esaet',[[retFejl('stav',fStav,D(6)),1,2,3],[retFejl('cap',fCap,D(6)),1,2,3],[retTegn(D(6)),1,2,3],[retFejl('agree',fAgree,D(6)),1,2,3]],[[retFejl('art',fArt,D(6)),3],[retFejl('stav',fStav,D(6)),3],[retFejl('cap',fCap,D(6)),3],[retTegn(D(6)),3]]);
side(6,7,null,'Have fun: Who says it?','Have fun: Riddles','eord',[[act,1,2,4],[boble,1,2,4],[gaade1,1,2,4]],[[riddle1,4],[odd1,4],[typeWord,4]]);
side(6,8,null,'Write: I am … I can …','Write now: Food and my bag','esaet',[skB(6),[sFeel,1,2,3],[sCan,1,2,3],[amIsAre,1,2,3]],[skA(6),[aAn1,4],[retFejl('art',fArt,U(6)),3],[isNoun,3]]);
/* Del 8: Tøj og vejr | Bindeordet and */
side(7,1,null,...tt(7,0),'elaes',txB(7,0),txA(7,0,joinAnd));
side(7,2,'e1_cl','Clothes','Joining with and','eord',[BO(E.e_tj,1,2,4),[ogCl,1,2,4],[biCl,1,2,3],[btCl,1,2,3]],[[joinAnd,6],[andGap,4],[tryk('t',D(7)),3]]);
side(7,3,'e1_we','Weather','And or or?','eord',[[EG.weather,1,2,4],[ogWe,1,2,4],[sWea,1,2,4]],[[andGap,5],[joinAnd,4],[raekke(D(7)),3]]);
side(7,4,null,...tt(7,1),'elaes',txB(7,1),txA(7,1,joinAnd));
side(7,5,null,'I wear …','Longer sentences','esaet',[[sWear,1,2,5],[EG.colourOf,1,1,3],[oversaet(T(7,0)),1,2,4]],[[joinAnd,5],[raekke(D(7)),4],[okSent,3]]);
side(7,6,null,'Fix the mistakes','Proofread','esaet',[[retFejl('stav',fStav,D(7)),1,2,3],[retFejl('cap',fCap,D(7)),1,2,3],[retTegn(D(7)),1,2,3],[retFejl('agree',fAgree,D(7)),1,2,3]],[[retTegn(D(7)),3],[retFejl('cap',fCap,D(7)),3],[retFejl('stav',fStav,D(7)),3],[retFejl('agree',fAgree,D(7)),3]]);
side(7,7,null,'Have fun: Dress the snowman','Have fun: Spelling','eord',[[skCl,2,2,3],[stCl,1,2,3],[oddOne,1,2,3],[gaade1,1,2,4]],[[stav1,4],[cvc,4],[compound,4]]);
side(7,8,null,'Write: Clothes and weather','Write now: Friends and and','esaet',[skB(7),[sWear,1,2,3],[sWea,1,2,3],[btCl,1,2,3]],[skA(7),[joinAnd,4],[andGap,4],[retTegn(U(7)),3]]);
/* Del 9: Dage og transport | Datid med -ed */
side(8,1,null,...tt(8,0),'elaes',txB(8,0),txA(8,0,tryk('u',T(8,0))));
side(8,2,'e1_dy','Days of the week','Yesterday: -ed','eord',[BO(E.e_dg,1,2,6),[hulOrd(T(8,0)),1,2,3],[oversaet(T(8,0)),1,2,3]],[[pastEd,5],[pastMC,4],[tense1,4]]);
side(8,3,'e1_tr','Transport','Now or before?','eord',[[EG.trans,1,2,4],[ogTr,1,2,4],[biTr,1,2,3],[btTr,1,2,3]],[[tense1,5],[pastEd,4],[retFejl('past',fPast,D(8)),3]]);
side(8,4,null,...tt(8,1),'elaes',txB(8,1),txA(8,1,tryk('u',T(8,1))));
side(8,5,null,'I go by …','Past tense verbs','esaet',[[sBy,1,2,5],[oversaet(T(8,1)),1,2,4],[raekke(T(8,1)),1,2,3]],[[pastMC,5],[findKind('u',D(8)),4],[klasse1(D(8)),3]]);
side(8,6,null,'Fix the mistakes','Proofread','esaet',[[retFejl('stav',fStav,D(8)),1,2,3],[retFejl('cap',fCap,D(8)),1,2,3],[retTegn(D(8)),1,2,3],[retFejl('agree',fAgree,D(8)),1,2,3]],[[retFejl('past',fPast,D(8)),3],[retFejl('stav',fStav,D(8)),3],[retFejl('cap',fCap,D(8)),3],[retTegn(D(8)),3]]);
side(8,7,null,'Have fun: Trips','Have fun: Riddles and spelling','eord',[[skTr,2,2,3],[gaade1,1,2,4],[oddOne,1,2,4]],[[riddle1,4],[typeWord,4],[stav1,4]]);
side(8,8,null,'Write: My week','Write now: Yesterday','esaet',[skB(8),[sBy,1,2,3],BO(E.e_dg,1,2,3),[oversaet(U(8)),1,2,3]],[skA(8),[pastEd,4],[tense1,4],[retTegn(U(8)),3]]);
/* Del 10: Modsætninger og a/an | Hvem, hvad og hvor + repetition */
side(9,1,null,...tt(9,0),'elaes',txB(9,0),txA(9,0,wh1));
side(9,2,'e1_op','Opposites','Who, what and where','eord',[[EG.opp,1,2,3],[oppB,1,2,3],[opS,1,2,4],[oversaet(T(9,0)),1,2,3]],[[wh1,6],[qFit,4],[qAns,3]]);
side(9,3,'e1_aa','a or an','Questions and answers','esaet',[BO(E.e_aa,1,1,4),[aAn,1,2,6],[sThis,1,2,3]],[[qAns,5],[qFit,4],[slutTegn(D(9)),3]]);
side(9,4,null,...tt(9,1),'elaes',txB(9,1),txA(9,1,wh1));
side(9,5,null,'Words and sentences','Putting words in order','esaet',[[amIsAre,1,2,3],[haveHas,1,2,3],[sentType,1,2,3],[conj,1,2,3]],[[raekke(D(9)),5],[okSent,4],[sent1,3]]);
side(9,6,null,'Fix the mistakes','Proofread','esaet',[[retFejl('stav',fStav,D(9)),1,2,3],[retFejl('cap',fCap,D(9)),1,2,3],[retTegn(D(9)),1,2,3],[retFejl('art',fArt,D(9)),1,2,3]],[[retFejl('stav',fStav,D(9)),3],[retTegn(D(9)),3],[retFejl('cap',fCap,D(9)),3],[retFejl('agree',fAgree,D(9)),3]]);
side(9,7,null,'Have fun: Word puzzles','Have fun: Spelling bee','eord',[[gaade1,1,2,4],[oddOne,1,2,4],[boble,1,2,4]],[[stav1,4],[cvc,4],[typeWord,4]]);
side(9,8,null,'Write and the big review','Write now and the big review','esaet',[skB(9),[hej,1,2,2],[plural,1,2,2],[amIsAre,1,2,2],[aAn,1,2,2],[sLike,1,2,2]],[skA(9),[capPick,3],[plural,3],[aAn1,3],[pastEd,3],[joinAnd,3]]);

TF.regHaefte(PB,PA,{sid:'eng',grade:1,old:'eg1',id:'eg1',prefix:'e1',title:'1. klasse',temaB:'First words: ord, billeder og små sætninger',temaA:'Grammar and punctuation: store bogstaver, tegn, ordklasser, a/an, flertal og datid'});
TF.EH[1]={B:PB,A:PA,TB,TA,ALLB,ALLA};
})();

TF.KL.klar[1]=true;
