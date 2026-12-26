/* Tusindfryd: 2. klasse som hæfte (Basis og Avanceret), 80 sider i 10 dele á 8 sider, 16–20 delopgaver pr. side.
   Basis følger Fælles Mål for 2. klasse (tal til 100 og begyndende hundreder, plus og minus med to cifre, 2-, 5- og 10-tabellen,
   klokken, måling, figurer, penge og diagrammer). Avanceret svarer til Australian Curriculum v9 Year 2 / Excel Start Up Maths Year 2:
   tal til 1.000, pladsværdi, veksling, gange som rækker, brøker, klokken på 5 minutter, kort og ruter, flere trin og algoritmer.
   De gamle sider fra 40-siders bogen (m2_<k>) genbruges som Basis-id, så flueben og eksempelvideoer følger med. */
(function(){
const TF=(typeof window!=='undefined'?window:globalThis).TF;
const {rnd,pick,sample,shuffle,fmt,art,q,uniq}=TF;
const G=TF.MG,X=TF.AV3G,AV=TF.AV;
const H=TF.dHaefte('m2');
const {PB,PA,side,side2,NT,BO}=H;
const mk=(name,f)=>{Object.defineProperty(f,'name',{value:name});return f};
const NAV=['Alma','Noah','Ida','Oscar','Freja','Karl','Liv','Malthe','Asta','Viggo','Ella','Aksel','Amina','Yusuf','Mira','Omar','Sofia','Ali','Nanna','Emil','Leyla','Jonas','Aya','Mikkel','Zainab','Lucas','Maja','Hassan'];
const navn=()=>pick(NAV);
const navne2=()=>sample(NAV,2);
/* Forkerte tal i nærheden af svaret */
const wr=(ans,step=1,n=3,min=0)=>{
  const c=[ans+step,ans-step,ans+2*step,ans-2*step,ans+10,ans-10,ans+1,ans-1,ans+5,ans-5,ans+3*step,ans+100,ans-100];
  const s=String(ans);if(s.length>1){const r=+s.split('').reverse().join('');if(r!==ans)c.push(r,r)}
  const g=uniq(c.filter(v=>v>=min&&v!==ans&&Number.isInteger(v)));
  return shuffle(g).slice(0,n);
};
/* Hurtige opgave-byggere, alle med ledetråd */
const NUM=(p,a,h,o={})=>q.num(p,a,Object.assign({hint:h},o));
const MC=(p,a,w,h,o={})=>{w=uniq(w.map(String)).filter(x=>x!==String(a));return q.mc(p,a,w,Object.assign({hint:h},o))};
const MCN=(p,a,h,o={},step=1)=>q.mc(p,fmt(a),wr(a,step).map(v=>fmt(v)),Object.assign({hint:h},o));
const ar=G.ar;
/* Stil op på papir */
const PAP=(a,b,op,hint,ans)=>q.num('Stil op og regn',ans,{paper:true,visual:art.column([a,b],op),hint});
/* En bank: [niveau, spørgsmål, rigtigt, forkert…, ledetråd] (sidste element er ledetråden; evt. {visual}) */
const bank=(name,items)=>mk(name,(L,t,seen)=>{
  const pool=items.filter(i=>i[0]<=L),top=pool.filter(i=>i[0]===L);
  const fresh=a=>a.filter(i=>!(seen&&seen.has(i[1])));
  const from=fresh(top).length&&Math.random()<.7?fresh(top):fresh(pool).length?fresh(pool):pool;
  const it=pick(from),o=it.slice(2);let ex={};if(typeof o[o.length-1]==='object'&&!Array.isArray(o[o.length-1]))ex=o.pop();const h=o.pop();
  const x=MC(it[1],o[0],o.slice(1),h,ex);if(seen)seen.add(it[1]);return x;
});
const pl=['klistermærker','kugler','sten','æbler','bøger','bolde','kort','perler','bamser','bolsjer','blyanter','muslinger','kastanjer','klodser'];
const eksp=(a,op,b)=>`${a} ${op} ${b} = ?`;
const rows=(r,c,e)=>`<div class="emo cnt">${Array.from({length:r},()=>e.repeat(c)).join('<br>')}</div>`;
const tbl=(head,rowsArr,askCell)=>`<table class="tbl"><tr>${head.map(h=>`<th>${h}</th>`).join('')}</tr>${rowsArr.map(r=>`<tr>${r.map((c,i)=>`<${i?'td':'th'}${c==='?'?' class="ask"':''}>${c}</${i?'td':'th'}>`).join('')}</tr>`).join('')}</table>`;
const ejer=n=>n+(/[sxz]$/i.test(n)?"'":'s');
const M2={};

/* ================= TAL ================= */
/* Hundredtavlen: nabotal og skridt */
M2.hundredtavle=mk('hundredtavle',(L)=>{
  if(L===1){
    const r=rnd(1,8),c=rnd(1,8),n=r*10+c+1,at=pick([[-10,0,1],[10,2,1],[-1,1,0],[1,1,2]]);
    const cells=[[n-11,n-10,n-9],[n-1,n,n+1],[n+9,n+10,n+11]];
    const hide=at[0];let ans;
    const rowsA=cells.map((row,ri)=>row.map((v,ci)=>{
      const ortho=(ri===0&&ci===1&&hide===-10)||(ri===2&&ci===1&&hide===10)||(ri===1&&ci===0&&hide===-1)||(ri===1&&ci===2&&hide===1);
      if(ortho){ans=v;return '?'}return v}));
    return NUM('Her er en bid af hundredtavlen. Hvilket tal skal stå, hvor der er et spørgsmålstegn?',ans,'Et felt ned er 10 mere. Et felt til højre er 1 mere.',{visual:`<table class="tbl">${rowsA.map(r=>`<tr>${r.map(c=>`<td${c==='?'?' class="ask"':''}>${c}</td>`).join('')}</tr>`).join('')}</table>`,skill:'tal'});
  }
  for(let k=0;k<60;k++){
    const n=rnd(1,100),d=rnd(L===2?0:1,L===2?3:2)*pick([-1,1]),e=L===2?0:rnd(1,3)*pick([-1,1]);
    const m=n+10*d+e,row=Math.floor((n-1)/10),mr=Math.floor((m-1)/10);
    if(m<1||m>100||(L===2&&d===0)||(L===3&&e===0)||mr!==row+d)continue;
    if(L===2)return NUM(`Du står på ${n} i hundredtavlen. Du går ${Math.abs(d)} felt${Math.abs(d)>1?'er':''} ${d>0?'ned':'op'}. Hvilket tal står du på nu?`,m,'Et felt ned er 10 mere. Et felt op er 10 mindre.',{skill:'tal'});
    return NUM(`Du står på ${n} i hundredtavlen. Du går ${Math.abs(d)} felt${Math.abs(d)>1?'er':''} ${d>0?'ned':'op'} og ${Math.abs(e)} felt${Math.abs(e)>1?'er':''} mod ${e>0?'højre':'venstre'}. Hvilket tal står du på nu?`,m,'Tag ét skridt ad gangen. Ned er 10 mere, op er 10 mindre, højre er 1 mere og venstre er 1 mindre.',{skill:'tal'});
  }
  return NUM('Du står på 45 i hundredtavlen. Du går 1 felt ned. Hvilket tal står du på nu?',55,'Et felt ned er 10 mere.',{skill:'tal'});
});
/* Hvilken tier eller hvilket hundrede er tættest */
M2.naboTier=mk('naboTier',(L)=>{
  if(L===1){const t=rnd(1,8)*10,n=t+rnd(1,9);return MC(`Mellem hvilke to tiere ligger ${n}?`,`${t} og ${t+10}`,[`${t-10} og ${t}`,`${t+10} og ${t+20}`,`${t+20} og ${t+30}`],'Find den tier, der er lige under tallet, og den næste tier.',{skill:'tal'})}
  if(L===2){const t=rnd(1,8)*10,o=pick([1,2,3,4,6,7,8,9]),n=t+o;return NUM(`Hvilken tier ligger ${n} tættest på?`,o<5?t:t+10,'Kig på enerne. Er de 4 eller færre, er tieren under tættest. Ellers er den næste tættest.',{skill:'tal'})}
  const h=rnd(1,8)*100,r=pick([10,20,30,40,60,70,80,90]),n=h+r+rnd(0,9);return NUM(`Hvilket hundrede ligger ${n} tættest på?`,r<50?h:h+100,'Kig på tierne. Er de under 50, er hundredet under tættest. Ellers er det næste hundrede tættest.',{skill:'tal'});
});
/* Tegnene <, > og = */
M2.tegn=mk('tegn',(L)=>{
  let a,b,eqA,eqB;
  if(L===1){a=rnd(11,99);b=Math.min(99,Math.max(10,pick([a,a+pick([-10,-1,1,10,-9,9]),rnd(11,99)])));eqA=a;eqB=b}
  else if(L===2){const t=rnd(1,9),o=rnd(1,9);a=t*10+o;b=Math.min(99,Math.max(10,pick([a,a+pick([-10,-1,1,10]),a+pick([-9,9])])));eqA=`${t*10} + ${o}`;eqB=b}
  else{const x=rnd(1,9)*100,y=rnd(0,9)*10,z=rnd(y?0:1,9);a=x+y+z;b=pick([a,a+pick([-10,10,-1,1,-100,100])]);b=Math.min(999,Math.max(100,b));eqA=`${x} + ${y+z}`;eqB=b}
  const ans=a<b?'<':a>b?'>':'=';
  return q.mc('Hvilket tegn passer?',ans,['<','>','='].filter(x=>x!==ans),{count:3,eq:`${eqA} ? ${eqB}`,noEval:true,hint:`${L>1?'Regn først plusstykket ud. ':''}Tegnet åbner munden mod det største tal. Er de lige store, bruger du =. ${L===3?'Se først på hundrederne, så på tierne og til sidst på enerne.':'Se først på tierne, og se på enerne, hvis tierne er ens.'}`,skill:'tal'});
});
/* Ordn tal */
M2.ordn=mk('ordn',(L)=>{
  const hi=L===3?999:99,lo=L===3?100:10,k=L===1?3:4;
  let a=[];while(a.length<k){a.push(rnd(lo,hi));a=uniq(a)}
  const up=Math.random()<.6,s=a.slice().sort((x,y)=>up?x-y:y-x),txt=r=>r.join(', '),right=txt(s),w=new Set();
  w.add(txt(s.slice().reverse()));
  for(let i=0;i<s.length-1&&w.size<3;i++){const t=s.slice();[t[i],t[i+1]]=[t[i+1],t[i]];w.add(txt(t))}
  for(let g=0;w.size<3&&g<30;g++){const t=shuffle(s);if(txt(t)!==right)w.add(txt(t))}
  return MC(`Hvilken række står fra <b>${up?'mindst til størst':'størst til mindst'}</b>?`,right,[...w],'Se først på tierne (i tal med tre cifre først på hundrederne). Det tal med færrest er det mindste. Er de ens, så se på næste plads.',{skill:'tal'});
});
/* Tiere og enere veksles */
M2.veksl=mk('veksl',(L)=>{
  if(L===1){const t=rnd(2,9);return Math.random()<.5?NUM(`Hvor mange enere er der i ${t} tiere?`,t*10,'Hver tier er 10 enere. Tæl i tiere.',{skill:'tal'}):NUM(`Hvor mange tiere er der i ${t*10}?`,t,'Hvor mange gange kan du tage 10 fra?',{skill:'tal'})}
  const t=rnd(2,8),o=rnd(1,9);
  if(L===2)return NUM(`${t} tiere og ${o} enere. Hvor mange enere er det i alt?`,t*10+o,'Tæl tierne i tiere, og læg enerne til.',{skill:'tal'});
  return NUM(`Tallet ${(t+1)*10+o} er det samme som ${t} tiere og hvor mange enere?`,10+o,'Tag en tier og veksl den til 10 enere. Hvor mange enere er der så?',{skill:'tal'});
});
M2.vekslHun=mk('vekslHun',(L)=>{
  const h=rnd(2,8),t=rnd(1,9),o=rnd(1,9);
  if(L===1)return Math.random()<.5?NUM(`Hvor mange tiere er der i ${h} hundreder?`,h*10,'Et hundrede er 10 tiere.',{skill:'tal'}):NUM(`${h} hundreder og ${t} tiere. Hvor mange tiere er det i alt?`,h*10+t,'Et hundrede er 10 tiere. Veksl først hundrederne.',{skill:'tal'});
  if(L===2)return NUM(`Tallet ${h*100+t*10+o} har ${h} hundreder. Hvor mange tiere er der i alt, hvis du veksler alle hundrederne til tiere?`,h*10+t,'Et hundrede er 10 tiere. Læg tierne til.',{skill:'tal'});
  return NUM(`Tallet ${(h+1)*100+t*10} er det samme som ${h} hundreder og hvor mange tiere?`,10+t,'Veksl ét hundrede til 10 tiere.',{skill:'tal'});
});
/* Lav tal af cifre */
M2.lavTal=mk('lavTal',(L)=>{
  if(L===1){const [a,b]=sample([2,3,4,5,6,7,8,9],2),big=Math.random()<.5;return NUM(`Du har to cifre: ${a} og ${b}. Hvad er det ${big?'største':'mindste'} tal, du kan lave med dem?`,big?Math.max(a,b)*10+Math.min(a,b):Math.min(a,b)*10+Math.max(a,b),big?'Sæt det største ciffer på tiernes plads.':'Sæt det mindste ciffer på tiernes plads.',{skill:'tal'})}
  const d=sample([1,2,3,4,5,6,7,8,9],3).sort((x,y)=>x-y);
  if(L===2){const big=Math.random()<.5;return NUM(`Du har tre cifre: ${shuffle(d).join(', ')}. Hvad er det ${big?'største':'mindste'} tal, du kan lave med dem?`,big?+d.slice().reverse().join(''):+d.join(''),big?'Sæt det største ciffer forrest, så det næststørste.':'Sæt det mindste ciffer forrest, så det næstmindste.',{skill:'tal'})}
  const z=[0,d[0],d[1]],sh=shuffle(z);return NUM(`Du har cifrene ${sh.join(', ')}. Hvad er det mindste tal på tre cifre, du kan lave? Tallet må ikke starte med 0.`,+`${d[0]}0${d[1]}`,'Et tal må ikke starte med 0. Sæt det mindste ciffer, der ikke er 0, forrest, og sæt så 0.',{skill:'tal'});
});
/* Tæl i spring med hul */
const springHul=(name,stepsByL)=>mk(name,(L)=>{
  const st=pick(stepsByL[Math.min(L,stepsByL.length)-1]),len=5,lim=Math.max(st>=100?1000:100,st*(len+1)),down=Math.random()<(L===1?.15:.4);
  const start=down?st*rnd(len,Math.floor(lim/st)):st*rnd(0,Math.max(0,Math.floor((lim-st*len)/st)));
  const seq=Array.from({length:len},(_,i)=>down?start-i*st:start+i*st);
  const hole=L===1&&Math.random()<.5?len-1:rnd(1,len-1);
  const show=seq.map((v,i)=>i===hole?'?':fmt(v));
  return NUM('Hvilket tal mangler?',seq[hole],`Hvor meget ${down?'falder':'stiger'} tallene hver gang? Se på to tal, der står ved siden af hinanden.`,{eq:show.join(', '),noEval:true,skill:'tal'});
});
M2.springB=springHul('springB',[[2,5,10],[2,5,10],[2,5,10]]);
M2.springA=springHul('springA',[[2,3,5,10],[3,4,20,25],[3,4,25,50,100]]);
const springFind=(name,steps)=>mk(name,(L)=>{
  const st=pick(steps),lim=[2,5,10].includes(st)?100:10*st,mult=v=>v%st===0; /* højst 10 spring på 3, 4, 6 og 8 */
  if(L===1||L===2){
    const yes=L===1,ok=st*rnd(1,Math.floor(lim/st)),others=[];while(others.length<3){const v=rnd(1,lim);if(yes?!mult(v):mult(v)&&v>0)others.push(v);}
    const uo=uniq(others);while(uo.length<3){const v=rnd(1,lim);if(yes?!mult(v):(mult(v)&&v>0))uo.push(v)}
    if(yes)return MC(`Du tæller i spring på ${st} fra 0. Hvilket tal nævner du?`,ok,uniq(uo).slice(0,3),`Tæl i spring på ${st}, og se, hvilket af tallene der kommer med.`,{skill:'tal'});
    const bad=rnd(1,lim);let b2=bad;while(mult(b2))b2=rnd(1,lim);
    const good=uniq([st*rnd(1,Math.floor(lim/st)),st*rnd(1,Math.floor(lim/st)),st*rnd(1,Math.floor(lim/st))]);while(good.length<3){const g=st*rnd(1,Math.floor(lim/st));if(!good.includes(g))good.push(g)}
    return MC(`Du tæller i spring på ${st} fra 0. Hvilket tal nævner du <b>ikke</b>?`,b2,good.slice(0,3),`Tæl i spring på ${st}. Tre af tallene kommer med, ét gør ikke.`,{skill:'tal'});
  }
  const k=rnd(3,10);return NUM(`Du tæller i spring på ${st} fra 0. Hvor mange spring tager du, før du er nået til ${st*k}?`,k,`Tæl på fingrene, hvor mange gange du lægger ${st} til.`,{skill:'tal'});
});
M2.findB=springFind('findB',[2,5,10]);
M2.findA=springFind('findA',[3,4,6,8]);
/* Lige og ulige */
M2.ligeNaeste=mk('ligeNaeste',(L)=>{
  const par=Math.random()<.5?'lige':'ulige',p=par==='lige'?0:1;
  if(L===1){const s=p+2*rnd(0,8),seq=Array.from({length:5},(_,i)=>s+2*i);return NUM(`Hvilket tal kommer nu i rækken af ${par} tal?`,s+10,`Hvert ${par} tal er 2 større end det forrige.`,{eq:seq.join(', ')+', ?',noEval:true,skill:'tal'})}
  if(L===2){const n=rnd(10,95),o=(n%2===p)?n+2:n+1;return NUM(`Hvilket ${par} tal kommer lige efter ${n}?`,o,`Sig det næste tal. Er det ${par}? Ellers tag ét til.`,{skill:'tal'})}
  let n=rnd(11,98);if(n%2!==p)n++;return NUM(`Hvilket ${par} tal ligger mellem ${n-1} og ${n+1}?`,n,`Tallet ligger i midten, så det er 1 mere end det første tal.`,{skill:'tal'});
});
M2.ligeBank=bank('ligeBank',[
  [1,'12 klodser deles i to lige store bunker. Er der noget til overs?','Nej','Ja','Det kan man ikke se','Kun hvis bunkerne er store','Tæl to og to. Bliver der nogen alene?'],
  [1,'Ida har 7 kager og deler dem i to lige store bunker. Hvor mange kager er der til overs?','1','0','2','3','Del kagerne to og to.'],
  [1,'Hvilket tal er et ulige tal?','9','8','6','10','Et ulige tal kan ikke deles i to lige store bunker.'],
  [1,'Hvilket tal er et lige tal?','14','13','15','11','Et lige tal kan deles i to lige store bunker.'],
  [2,'Hvilket ciffer kan et lige tal ende på?','4','3','5','9','Tænk på de lige tal: 2, 4, 6, 8, 10.'],
  [2,'Hvilket ciffer kan et ulige tal ende på?','7','2','4','8','Tænk på de ulige tal: 1, 3, 5, 7, 9.'],
  [2,'Hvad giver et lige tal plus 1?','Et ulige tal','Et lige tal','Altid 10','Altid 0','Prøv med 4 + 1 og 8 + 1.'],
  [2,'Hvad giver et ulige tal plus 1?','Et lige tal','Et ulige tal','Altid 100','Altid 2','Prøv med 3 + 1 og 7 + 1.'],
  [2,'3 børn har 2 fødder hver. Er antallet af fødder lige eller ulige?','Lige','Ulige','Hverken eller','Begge dele','Tæl fødderne to og to. Bliver der én alene?'],
  [3,'Hvad giver to lige tal lagt sammen?','Et lige tal','Et ulige tal','Et tal over 100','Altid 0','Prøv med 4 + 6 og 2 + 8.'],
  [3,'Hvad giver to ulige tal lagt sammen?','Et lige tal','Et ulige tal','Altid 10','Et tal under 5','Prøv med 3 + 5 og 7 + 9.'],
  [3,'Hvad giver et lige tal plus et ulige tal?','Et ulige tal','Et lige tal','Altid 10','Altid 0','Prøv med 4 + 3 og 6 + 5.'],
  [3,'Kan 15 sokker blive til par, uden at der er én til overs?','Nej, for 15 er et ulige tal','Ja, for 15 er et lige tal','Ja, det kan alle tal','Nej, for 15 er et lige tal','Tæl sokkerne to og to. Bliver der én alene?'],
]);
M2.talFoer=mk('talFoer',(L)=>{
  const hi=L===1?99:999,n=rnd(L===1?11:101,hi-1),d=pick(L===3?[1,10,100]:L===2?[1,10]:[1,10]),up=Math.random()<.5;
  const dn=d,m=up?n+dn:n-dn;if(m<1||m>999)return M2.talFoer(L);
  return NUM(`Hvad er ${dn} ${up?'mere':'mindre'} end ${n}?`,m,dn===1?`Tæl ${up?'ét frem':'ét tilbage'}.`:dn===10?(Math.floor(n/100)!==Math.floor(m/100)?`Tænk i tiere: ${n} har ${Math.floor(n/10)} hele tiere. Hvor mange er der, når der er én tier ${up?'mere':'mindre'}? Enerne er de samme.`:`Der er én tier ${up?'mere':'mindre'}. Enerne er de samme.`):`Der er ét hundrede ${up?'mere':'mindre'}. Tierne og enerne er de samme.`,{skill:'tal'});
});

/* ================= PLUS OG MINUS ================= */
const DR=['Noah','Oscar','Karl','Malthe','Viggo','Aksel','Omar','Yusuf','Ali','Emil','Jonas','Mikkel','Lucas','Hassan'];
const PI=['Alma','Ida','Freja','Liv','Asta','Ella','Amina','Mira','Sofia','Nanna','Leyla','Aya','Zainab','Maja'];
/* Hele tiere og tiere plus/minus */
M2.tiereReg=mk('tiereReg',(L)=>{
  if(L===1){const a=rnd(1,6)*10,b=rnd(1,9-a/10+1)*10,up=Math.random()<.55;return up?ar(1,eksp(a,'+',b),a+b,{step:10,hint:'Tænk i tiere: hvor mange tiere er der i alt?',skill:'plus'}):ar(1,eksp(a+b,'−',b),a,{step:10,hint:'Tænk i tiere: hvor mange tiere er der tilbage?',skill:'minus'})}
  if(L===2){const up=Math.random()<.5,t=rnd(1,5)*10;if(up){const a=rnd(11,59);return ar(2,eksp(a,'+',t),a+t,{step:10,hint:a+t>99?`Regn i tiere: Hvad er ${Math.floor(a/10)} tiere + ${t/10} tiere? Enerne er de samme.`:'Kun tierne ændrer sig. Enerne er de samme.',skill:'plus'})}const a=rnd(t+11,99);return ar(2,eksp(a,'−',t),a-t,{step:10,hint:'Kun tierne ændrer sig. Enerne er de samme.',skill:'minus'})}
  const a=rnd(1,3)*10,b=rnd(1,3)*10,c=rnd(1,3)*10;return ar(3,`${a} + ${b} + ${c} = ?`,a+b+c,{step:10,hint:'Læg tierne sammen to ad gangen.',skill:'plus'});
});
const tHint=(a,op,b)=>`Regn i tiere: Hvor mange tiere er ${a/10} tiere ${op} ${b/10} ${b===10?'tier':'tiere'}?`;
M2.tiereRegA=mk('tiereRegA',(L)=>{
  if(L===1){const a=rnd(1,6)*100,b=rnd(1,9-a/100)*100;return Math.random()<.5?ar(1,eksp(a,'+',b),a+b,{step:100,hint:'Tænk i hundreder: hvor mange hundreder er der i alt?',skill:'plus'}):ar(1,eksp(a+b,'−',b),a,{step:100,hint:'Tænk i hundreder: hvor mange hundreder er der tilbage?',skill:'minus'})}
  if(L===2){const a=rnd(11,89)*10,b=rnd(1,8)*10;return Math.random()<.5?ar(2,eksp(a,'+',b),a+b,{step:10,hint:tHint(a,'+',b),skill:'plus'}):ar(2,eksp(a+b,'−',b),a,{step:10,hint:tHint(a+b,'−',b),skill:'minus'})}
  const a=rnd(1,8)*100+rnd(1,9)*10+rnd(1,9),b=rnd(1,9-Math.floor(a/100))*100;return Math.random()<.5?ar(3,eksp(a,'+',b),a+b,{step:100,hint:'Kun hundrederne ændrer sig. Tiere og enere bliver stående.',skill:'plus'}):ar(3,eksp(a+b,'−',b),a,{step:100,hint:'Kun hundrederne ændrer sig. Tiere og enere bliver stående.',skill:'minus'});
});
/* Regnestrategier */
M2.strat=mk('strat',(L)=>{
  if(L===1){const a=rnd(3,9);if(Math.random()<.5)return NUM(`Du ved, at ${a} + ${a} = ${2*a}. Hvad er ${a} + ${a+1}?`,2*a+1,'Svaret er 1 større end det dobbelte. Læg 1 til.',{skill:'plus'});return NUM(`Du ved, at ${a+1} + ${a+1} = ${2*a+2}. Hvad er ${a} + ${a+1}?`,2*a+1,'Svaret er 1 mindre end det dobbelte af det store tal.',{skill:'plus'})}
  if(L===2){const a=rnd(6,9),b=rnd(11-a,9),r=b-(10-a);if(Math.random()<.5)return NUM(`Regn ${a} + ${b} i to skridt. Først ${a} + ${10-a} = 10. Hvor meget er der tilbage af ${b}?`,r,`Du har brugt ${10-a} af tallet ${b}. Hvor meget er der så tilbage?`,{skill:'plus'});return NUM(`Regn ${a} + ${b} i to skridt. Først ${a} + ${10-a} = 10, og så 10 + ${r}. Hvad er svaret?`,a+b,`Læg ${r} til 10.`,{skill:'plus'})}
  const a=rnd(2,7)*10+rnd(5,9),up=10-a%10,b=rnd(up+1,9),r=b-up;return Math.random()<.5?NUM(`Regn ${a} + ${b} i to skridt. Først ${a} + ${up} = ${a+up}. Hvor meget er der tilbage af ${b}?`,r,`Du har brugt ${up} af tallet ${b}. Hvor meget er der så tilbage?`,{skill:'plus'}):NUM(`Regn ${a} + ${b} i to skridt. Først ${a} + ${up} = ${a+up}. Læg så de sidste ${r} til. Hvad er svaret?`,a+b,`Læg ${r} til ${a+up}.`,{skill:'plus'});
});
M2.stratA=mk('stratA',(L)=>{
  const f=rnd(0,2);
  if(L===1){const a=rnd(2,7)*10+rnd(1,4),b=rnd(1,5)*10+rnd(1,4);if(f===0)return NUM(`Regn ${a} + ${b} ved at dele tallene i tiere og enere. Læg først tierne sammen. Hvad er ${a-a%10} + ${b-b%10}?`,Math.floor(a/10)*10+Math.floor(b/10)*10,`Tænk i tiere: ${Math.floor(a/10)} tiere og ${Math.floor(b/10)} ${b<20?'tier':'tiere'}.`,{skill:'plus'});if(f===1)return NUM(`Regn ${a} + ${b} ved at dele tallene i tiere og enere. Læg enerne sammen. Hvad er ${a%10} + ${b%10}?`,a%10+b%10,'Kig kun på enerne i de to tal.',{skill:'plus'});return NUM(`Regn ${a} + ${b} ved at dele tallene i tiere og enere. Hvad er svaret?`,a+b,'Læg først tierne sammen og så enerne. Læg til sidst de to svar sammen.',{skill:'plus'})}
  if(L===2){const a=rnd(2,7)*10+9,b=rnd(12,48);if(f===0)return NUM(`Regn ${a} + ${b} ved at lægge ${a+1} til ${b} og trække 1 fra. Hvad er ${a+1} + ${b}?`,a+1+b,`Læg ${a+1} og ${b} sammen. Det er lettere, fordi ${a+1} er hele tiere.`,{skill:'plus'});if(f===1)return NUM(`Du ved, at ${a+1} + ${b} = ${a+1+b}. Hvad er ${a} + ${b}?`,a+b,`${a} er 1 mindre end ${a+1}. Så svaret er også 1 mindre.`,{skill:'plus'});const c=rnd(2,7)*10+8;return NUM(`Du ved, at ${c+2} + ${b} = ${c+2+b}. Hvad er ${c} + ${b}?`,c+b,`${c} er 2 mindre end ${c+2}. Så svaret er også 2 mindre.`,{skill:'plus'})}
  const a=rnd(6,9)*10+rnd(2,6),b=rnd(2,5)*10+rnd(a%10+1,9),bt=Math.floor(b/10)*10;if(f===0)return NUM(`Regn ${a} − ${b} ved at hoppe baglæns. Først trækker du ${bt} fra. Hvad er ${a} − ${bt}?`,a-bt,'Træk kun tierne i det lille tal fra.',{skill:'minus'});if(f===1)return NUM(`Regn ${a} − ${b}. Først ${a} − ${bt} = ${a-bt}. Så trækker du ${b%10} fra. Hvad er svaret?`,a-b,`Træk ${b%10} fra ${a-bt}.`,{skill:'minus'});return NUM(`Hvad er ${a} − ${b}? Hop baglæns: først tierne, så enerne.`,a-b,'Træk først tierne fra og så enerne.',{skill:'minus'});
});
/* Regnehistorier */
M2.hPlus=mk('hPlus',(L)=>{
  const n=navn(),m=pick(NAV.filter(x=>x!==n)),t=pick(pl),f=rnd(0,3);
  let a,b;if(L===1){a=rnd(3,11);b=rnd(2,20-a)}else if(L===2){a=rnd(11,59);b=rnd(10,99-a)}else{a=rnd(25,69);b=rnd(15,98-a)}
  const o={paper:L===3,skill:'plus'};
  if(f===0)return NUM(`${n} har ${a} ${t} og får ${b} mere. Hvor mange ${t} har ${n} nu?`,a+b,'Her kommer der noget til. Læg de to tal sammen.',o);
  if(f===1)return NUM(`${n} har ${a} ${t}. ${m} har ${b} ${t}. Hvor mange ${t} har de i alt?`,a+b,'Hvor mange er der, når de lægges sammen?',o);
  if(f===2)return NUM(`I en kasse ligger der ${a} ${t}. Der kommer ${b} ${t} mere i kassen. Hvor mange ${t} er der nu?`,a+b,'Her kommer der noget til. Læg de to tal sammen.',o);
  return NUM(`${n} samler ${t}. I går fandt ${n} ${a}, og i dag fandt ${n} ${b}. Hvor mange ${t} har ${n} fundet i alt?`,a+b,'Hvor mange er der i alt i de to dage?',o);
});
M2.hMinus=mk('hMinus',(L)=>{
  const n=navn(),m=pick(NAV.filter(x=>x!==n)),t=pick(pl),f=rnd(0,3);
  let a,b;if(L===1){a=rnd(8,20);b=rnd(2,a-2)}else if(L===2){a=rnd(31,99);b=rnd(10,a-11)}else{a=rnd(51,99);b=rnd(a%10+1,a-12)}
  const o={paper:L===3,skill:'minus'};
  if(f===0)return NUM(`${n} har ${a} ${t} og giver ${b} væk. Hvor mange ${t} har ${n} tilbage?`,a-b,`Her forsvinder der noget. Træk det fra det, ${n} havde.`,o);
  if(f===1)return NUM(`${n} har ${a} ${t}. ${m} har ${b} ${t}. Hvor mange flere ${t} har ${n} end ${m}?`,a-b,'Find forskellen. Træk det mindste tal fra det største.',o);
  if(f===2)return NUM(`Der skal være ${a} ${t} i en kasse. Der er kun ${b}. Hvor mange ${t} mangler der?`,a-b,'Hvor langt er der fra det, der er, op til det, der skal være?',o);
  return NUM(`${a} børn er på legepladsen. ${b} børn går ind i ${b<26?'klassen':'skolen'}. Hvor mange børn er der nu på legepladsen?`,a-b,'Her forsvinder der nogle. Træk dem fra.',o);
});
M2.hUbek=mk('hUbek',(L)=>{
  const n=navn(),t=pick(pl),f=rnd(0,2);
  let a,b;if(L===1){a=rnd(3,12);b=rnd(2,20-a)}else if(L===2){a=rnd(11,59);b=rnd(10,99-a)}else{a=rnd(21,69);b=rnd(12,98-a)}
  const o={skill:f===1?'minus':'plus',paper:L===3};
  if(f===0)return NUM(`${n} havde nogle ${t}, fik ${b} mere og har nu ${a+b}. Hvor mange ${t} havde ${n} først?`,a,`Gå baglæns. Hvad skal du trække fra det, ${n} har nu?`,Object.assign(o,{skill:'minus'}));
  if(f===1)return NUM(`${n} havde nogle ${t}, gav ${b} væk og har nu ${a} tilbage. Hvor mange ${t} havde ${n} først?`,a+b,'Gå baglæns. Læg det tilbage, som blev givet væk.',Object.assign(o,{skill:'plus'}));
  return NUM(`${n} har ${a} kr. En ting koster ${a+b} kr. Hvor mange kr. mangler ${n}?`,b,'Hvor mange kr. er der fra det, du har, op til prisen?',Object.assign(o,{suffix:'kr.',skill:'minus'}));
});
M2.hTrin=mk('hTrin',(L)=>{
  const n=navn(),t=pick(pl),f=rnd(0,3);
  if(L===1){const a=rnd(8,14),b=rnd(2,5),c=rnd(2,5);if(f<2)return NUM(`${n} har ${a} ${t}. ${n} får ${b} mere og giver så ${c} væk. Hvor mange ${t} har ${n} nu?`,a+b-c,'Tag ét trin ad gangen. Først kommer der flere. Så forsvinder der nogle.',{skill:'plus'});return NUM(`${n} har tre poser med ${a}, ${b} og ${c} ${t}. Hvor mange ${t} er der i alt?`,a+b+c,'Læg to tal sammen først. Læg så det sidste til.',{skill:'plus'})}
  if(L===2){const b=rnd(10,25),c=rnd(10,25),a=Math.max(rnd(40,70),b+c+rnd(2,15));if(f===0)return NUM(`${n} har ${a} kr. ${n} køber en bog til ${Math.max(b,c)} kr. og en is til ${Math.min(b,c)} kr. Hvor mange kr. har ${n} tilbage?`,a-b-c,`Find først, hvad ${n} har brugt i alt. Træk det så fra de ${a} kr.`,{suffix:'kr.',skill:'minus',paper:true});if(f===1)return NUM(`En bus har ${a} passagerer. Ved første stop stiger ${b} af. Ved næste stop stiger ${c} på. Hvor mange er der i bussen nu?`,a-b+c,'Træk dem fra, der stiger af, og læg dem til, der stiger på.',{skill:'minus',paper:true});return NUM(`${n} har tre æsker med ${a}, ${b} og ${c} ${t}. Hvor mange ${t} er der i alt?`,a+b+c,'Læg to tal sammen først. Læg så det sidste til.',{skill:'plus',paper:true})}
  const a=rnd(60,99),b=rnd(12,29),c=rnd(12,29);if(f===0)return NUM(`${n} har ${a} kr. ${n} bruger ${b} kr. i kiosken og ${c} kr. hos bageren. Hvor mange kr. har ${n} tilbage?`,a-b-c,`Find først, hvad ${n} har brugt i alt. Træk det så fra de ${a} kr.`,{suffix:'kr.',skill:'minus',paper:true});if(f===1)return NUM(`${n} har ${a-b} ${t}. ${n} får ${b} mere og giver derefter ${c} væk. Hvor mange ${t} har ${n} nu?`,a-c,'Tag ét trin ad gangen.',{skill:'minus',paper:true});return NUM(`I et tog sidder der ${a} personer. Ved stationen stiger ${b} af, og ${c} stiger på. Hvor mange personer sidder der i toget nu?`,a-b+c,'Træk dem fra, der stiger af, og læg dem til, der stiger på.',{skill:'minus',paper:true});
});
M2.hAlder=mk('hAlder',(L)=>{
  const f=rnd(0,2),a=L===1?rnd(4,9):L===2?rnd(20,59):rnd(100,125),b=L===1?rnd(1,4):L===2?rnd(3,15):rnd(10,25),x=pick(DR),y=pick(PI);
  if(L===1)return f===0?NUM(`${x} er ${a} år. ${y} er ${b} år ældre end ${x}. Hvor gammel er ${y}?`,a+b,'Ældre betyder, at du lægger til.',{skill:'plus',suffix:'år'}):f===1?NUM(`${y} er ${a+b} år. ${x} er ${b} år yngre end ${y}. Hvor gammel er ${x}?`,a,'Yngre betyder, at du trækker fra.',{skill:'minus',suffix:'år'}):NUM(`${x} er ${a+b} år, og ${y} er ${a} år. Hvor mange år er der mellem dem?`,b,'Find forskellen mellem de to tal.',{skill:'minus',suffix:'år'});
  /* Små tal er tårne, for børn er ikke 40 cm høje */
  if(L===2)return f===0?NUM(`${x} bygger et tårn på ${a+b} cm. ${ejer(y)} tårn er ${b} cm lavere. Hvor højt er ${ejer(y)} tårn?`,a,'Lavere betyder, at du trækker fra.',{skill:'minus',suffix:'cm'}):f===1?NUM(`${y} bygger et tårn på ${a} cm. ${ejer(x)} tårn er ${b} cm højere. Hvor højt er ${ejer(x)} tårn?`,a+b,'Højere betyder, at du lægger til.',{skill:'plus',suffix:'cm'}):NUM(`${x} bygger et tårn på ${a+b} cm. ${y} bygger et tårn på ${a} cm. Hvor mange cm højere er ${ejer(x)} tårn?`,b,'Find forskellen mellem de to tal.',{skill:'minus',suffix:'cm'});
  return f===0?NUM(`${x} er ${a+b} cm høj. ${y} er ${b} cm lavere end ${x}. Hvor høj er ${y}?`,a,'Lavere betyder, at du trækker fra.',{skill:'minus',suffix:'cm',paper:true}):f===1?NUM(`${y} er ${a} cm høj. ${x} er ${b} cm højere end ${y}. Hvor høj er ${x}?`,a+b,'Højere betyder, at du lægger til.',{skill:'plus',suffix:'cm',paper:true}):NUM(`${x} er ${a+b} cm høj, og ${y} er ${a} cm høj. Hvor mange cm højere er ${x}?`,b,'Find forskellen mellem de to tal.',{skill:'minus',suffix:'cm',paper:true});
});
/* Plus og minus på papir */
M2.papPlus=mk('papPlus',(L)=>{
  if(L===1){const a=rnd(2,6)*10+rnd(5,9),b=rnd(1,3)*10+rnd(10-a%10,9);return PAP(a,b,'+','Læg enerne sammen først. Er de 10 eller mere, så skriv en lille 1 over tierne.',a+b)}
  if(L===2){const a=rnd(105,589),b=rnd(21,69);return PAP(a,b,'+','Skriv tallene under hinanden: enere under enere og tiere under tiere. Husk menten.',a+b)}
  const a=rnd(120,589),b=rnd(113,399);return PAP(a,b,'+','Start med enerne. Husk menten, når en kolonne bliver 10 eller mere.',a+b);
});
const laan=(a,b)=>{const at=Math.floor(a/10)%10,e=a%10<b%10,t=at-(e?1:0)<Math.floor(b/10)%10;
  return e&&at===0?'Der er ikke enere nok, og der er ingen tiere at låne. Lån en hundreder, og veksl den til 10 tiere. Lån så én af tierne til enerne.':
    e&&t?'Der er ikke enere nok. Lån en tier. Så er der heller ikke tiere nok. Lån en hundreder.':
    e?'Der er ikke enere nok. Lån en tier, og veksl den til 10 enere.':
    t?'Der er enere nok, men ikke tiere nok. Lån en hundreder, og veksl den til 10 tiere.':'Der er nok af alle. Træk først enerne fra, så tierne og til sidst hundrederne.'};
M2.papMinus=mk('papMinus',(L)=>{
  if(L===1){const a=rnd(4,9)*10+rnd(0,5),b=rnd(1,3)*10+rnd(a%10+1,9);return PAP(a,b,'−','Der er ikke enere nok. Lån en tier fra naboen, så den bliver til 10 enere.',a-b)}
  if(L===2){const a=rnd(205,889),b=rnd(21,79);return PAP(a,b,'−',laan(a,b),a-b)}
  const a=rnd(410,985),b=rnd(112,399);return PAP(a,b,'−',laan(a,b),a-b);
});
/* Hvor mange mangler til 100 eller 1.000 */
M2.til100=mk('til100',(L)=>{
  if(L===1){const a=rnd(1,9)*10;return ar(1,`${a} + ? = 100`,100-a,{step:10,hint:'Tænk i tiere. Hvor mange tiere mangler der op til 100?',skill:'plus'})}
  if(L===2){const a=10*rnd(1,8)+rnd(1,9);return NUM(`Hvor meget mangler der fra ${a} op til 100?`,100-a,'Gå op til næste tier først. Så er der kun hele tiere tilbage.',{eq:`${a} + ? = 100`,noEval:true,skill:'plus'})}
  const a=rnd(1,9)*100;return ar(3,`${a} + ? = 1.000`,1000-a,{step:100,hint:'Tænk i hundreder. Hvor mange hundreder mangler der op til 1.000?',skill:'plus'});
});

/* ================= GANGE OG DELING ================= */
const HV=[['hund','hunde',4,'ben'],['kat','katte',4,'poter'],['cykel','cykler',2,'hjul'],['bil','biler',4,'hjul'],['hånd','hænder',5,'fingre'],['trekant','trekanter',3,'hjørner'],['firkant','firkanter',4,'hjørner'],['edderkop','edderkopper',8,'ben'],['myre','myrer',6,'ben'],['fugl','fugle',2,'ben'],['terning','terninger',6,'sider'],['mariehøne','mariehøns',6,'ben'],['kanin','kaniner',2,'ører']];
/* Gange i hverdagen */
const hverdag=(name,pool)=>mk(name,(L)=>{
  const [,pls,k,unit]=pick(pool),n=rnd(2,L===1?5:9);
  if(L===1||L===2)return NUM(`Hvor mange ${unit} er der på ${n} ${pls}?`,n*k,`Hver af dem har ${k} ${unit}. Tæl i spring på ${k}.`,{eq:`${n} × ${k} = ?`,noEval:true,skill:'gd'});
  const [sg,pls2,k2,unit2]=pick(pool);const m=rnd(2,8);
  return NUM(`Der er ${m*k2} ${unit2} i alt. Hver ${sg} har ${k2} ${unit2}. Hvor mange ${pls2} er der?`,m,`Tæl i spring på ${k2}, til du når ${m*k2}. Hvor mange spring tager du?`,{skill:'gd'});
});
M2.hverdagB=hverdag('hverdagB',HV.filter(p=>[2,5,10].includes(p[2])));
M2.hverdagA=hverdag('hverdagA',HV.filter(p=>[3,4,5].includes(p[2])));
/* Rækker af ting */
M2.raekke=mk('raekke',(L)=>{
  const r=rnd(2,L===1?4:5);let c=rnd(L>1&&r===2?3:2,L===1?5:L===2?5:10);if(L===3&&c===r)c++; /* 2 × 2 = 2 + 2 ville give to rigtige svar */
  const e=pick(['🍎','⭐','🌸','🐞','🍓','🐝']);
  if(L===1)return NUM('Hvor mange er der i alt?',r*c,`Der er ${r} rækker. Hvor mange er der i hver række? Tæl i spring.`,{visual:rows(r,c,e),skill:'gd'});
  if(L===2)return MC('Hvilket regnestykke passer til billedet?',`${r} × ${c}`,[`${r} + ${c}`,`${r+1} × ${c}`,`${r} × ${c+1}`],'Hvor mange rækker er der, og hvor mange er der i hver række?',{visual:rows(r,c,e),skill:'gd'});
  return MC(`Billedet viser ${r} × ${c}. Hvilket regnestykke giver det samme?`,`${c} × ${r}`,[`${c} + ${r}`,`${c} × ${r+1}`,`${r} × ${c+1}`],'Drej billedet på siden. Hvor mange rækker er der så?',{visual:rows(r,c,e),skill:'gd'});
});
/* Gentagen plus */
M2.gentagen=mk('gentagen',(L)=>{
  const a=L===1?rnd(2,5):pick([2,3,4,5,10]),k=rnd(2,L===1?4:6);
  if(L===1)return NUM(`${Array(k).fill(a).join(' + ')} = ?`.replace(/^/,'Regn ud: '),a*k,'Læg et tal ad gangen, eller tæl i spring.',{skill:'gd'});
  if(L===2)return NUM('Skriv svaret på gangestykket',a*k,`Tag ${k} spring på ${a}. Hvor lander du?`,{eq:`${Array(k).fill(a).join(' + ')} = ${k} × ${a} = ?`,noEval:true,skill:'gd'});
  return NUM('Find tallet, der mangler',k,`Tæl i spring på ${a}, til du når ${a*k}.`,{eq:`${a} × ? = ${a*k}`,noEval:true,skill:'gd'});
});
/* Tabeller */
const tab=(name,set)=>mk(name,(L,t)=>{
  const a=pick(set),b=L===1?rnd(1,5):L===2?rnd(1,10):rnd(3,10),prod=a*b;
  if(L===3&&Math.random()<.4)return NUM('Find tallet, der mangler',b,`Tæl i spring på ${a}, til du når ${prod}.`,{eq:`${a} × ? = ${prod}`,noEval:true,skill:'gd'});
  const [x,y]=Math.random()<.5?[a,b]:[b,a];
  return ar(L,`${x} × ${y} = ?`,prod,{step:a,hint:`Tag ${b} spring på ${a}. Hvor lander du?`,skill:'gd'});
});
M2.t2=tab('t2',[2]);M2.t5=tab('t5',[5]);M2.t10=tab('t10',[10]);M2.t25=tab('t25',[2,5,10]);
M2.t3=tab('t3',[3]);M2.t4=tab('t4',[4]);M2.t34=tab('t34',[3,4]);M2.t2345=tab('t2345',[2,3,4,5,10]);
/* Hvilket tal står i tabellen */
M2.iTabel=mk('iTabel',(L)=>{
  const set=L===1?[2,5,10]:[2,3,4,5,10],a=pick(set),k=rnd(2,10),ok=a*k,w=new Set();
  while(w.size<3){const v=ok+pick([-2,-1,1,2,3,-3]);if(v>0&&v%a!==0)w.add(v)}
  if(L<3)return MC(`Hvilket af tallene står i ${a}-tabellen?`,ok,[...w],`Tæl i spring på ${a}. Kommer tallet med?`,{skill:'gd'});
/* Svaret er et fælles tal i de to tabeller, og de forkerte tal står kun i den ene */
  const b=pick(set.filter(x=>x!==a));let f=a;while(f%b)f+=a;if(f*2<=10*Math.min(a,b)&&Math.random()<.5)f*=2;
  const kun=uniq([1,2,3,4,5,6,7,8,9,10].reduce((r,n)=>r.concat(a*n,b*n),[])).filter(v=>(v%a===0)!==(v%b===0));
  return MC(`Hvilket tal står i både ${a}-tabellen og ${b}-tabellen?`,f,sample(kun,3),`Tæl i spring på ${a}, og skriv tallene ned. Tæl så i spring på ${b}. Hvilket tal kommer med begge gange?`,{skill:'gd'});
});
/* Deling */
M2.delHist=mk('delHist',(L)=>{
  const set=L===1?[2,5,10]:[2,3,4,5,10],d=pick(set),a=rnd(2,L===1?5:10),n=d*a,t=pick(pl),x=navn(),f=rnd(0,2);
  if(f===0)return NUM(`${x} deler ${n} ${t} lige mellem ${d} børn. Hvor mange ${t} får hvert barn?`,a,`Del ${n} i ${d} lige store bunker. Tænk gange: ${d} × ? = ${n}.`,{skill:'gd'});
  if(f===1)return NUM(`${n} ${t} skal i poser med ${d} i hver. Hvor mange poser bliver der?`,a,`Hvor mange gange kan du tage ${d} fra ${n}?`,{skill:'gd'});
  return NUM(`${n} børn skal i hold med ${d} børn på hvert hold. Hvor mange hold bliver der?`,a,`Hvor mange gange kan du tage ${d} fra ${n}?`,{skill:'gd'});
});
M2.delTal=mk('delTal',(L)=>{
  const set=L===1?[2,5,10]:L===2?[2,3,4,5,10]:[2,3,4,5,10],d=pick(set),a=rnd(2,L===1?5:10),n=d*a;
  if(L===3&&Math.random()<.4)return NUM('Find tallet, der mangler',n,`Der er ${d} bunker med ${a} i hver. Hvor mange er det i alt? Tænk gange: ${d} × ${a}.`,{eq:`? : ${d} = ${a}`,noEval:true,skill:'gd'});
  return ar(L,`${n} : ${d} = ?`,a,{step:1,hint:`Tænk gange: ${d} × ? = ${n}.`,skill:'gd'});
});
M2.omvendt=mk('omvendt',(L)=>{
  const set=[2,3,4,5,10],a=pick(set);let b=rnd(2,10);if(L===2&&b===a)b=a===10?9:a+1;const p=a*b;
  if(L===1)return NUM(`Du ved, at ${a} × ${b} = ${p}. Hvad er ${p} : ${a}?`,b,'Deling er det omvendte af gange.',{eq:`${p} : ${a} = ?`,noEval:true,skill:'gd'});
  if(L===2)return MC(`Hvilke to stykker hører sammen med ${a} × ${b} = ${p}?`,`${p} : ${a} = ${b} og ${p} : ${b} = ${a}`,[`${p} : ${a} = ${b} og ${p} : ${b} = ${b}`,`${p} − ${a} = ${b} og ${p} : ${b} = ${a}`,`${p} : ${b} = ${b} og ${p} : ${a} = ${a}`],`Når du deler ${p} med det ene tal, får du det andet tal.`,{skill:'gd'});
  return NUM(`Du ved, at ${a} × ${b} = ${p}. Hvad er ${a} × ${b+1}?`,p+a,`Du får én gang ${a} mere. Læg ${a} til ${p}.`,{skill:'gd'});
});
/* Dobbelt og halv */
M2.dobbelt=mk('dobbelt',(L)=>{
  const f=rnd(0,1),n=L===1?rnd(2,10):L===2?rnd(11,40):rnd(41,100);
  if(f===0)return NUM(`Hvad er dobbelt så meget som ${n}?`,2*n,'Dobbelt er det samme som at lægge tallet til sig selv.',{eq:`${n} + ${n} = ?`,noEval:true,skill:'plus'});
  const h=L===1?2*rnd(1,5):2*rnd(6,25);return NUM(`Hvad er halvdelen af ${h}?`,h/2,`Del ${h} i to lige store bunker. Hvor mange er der i den ene bunke?`,{skill:'gd'});
});

/* ================= TID ================= */
const klokOrd=TF.klokOrd,NT_=['','et','to','tre','fire','fem','seks','syv','otte','ni','ti','elleve','tolv'];
M2.klokKvart=mk('klokKvart',G.klokLektion([15,45]));
M2.klokHele=mk('klokHele',(L,t,seen)=>G.klokHalv(L,t,seen));
M2.klok5B=mk('klok5B',G.klokLektion([5,10,20,25,35,40,50,55]));
M2.klokAlle=mk('klokAlle',G.klokLektion([0,15,30,45]));
M2.klokPlus=mk('klokPlus',(L)=>{
  const h=rnd(1,11),x=navn();
  if(L===1){const d=rnd(1,3);return MC(`Klokken er ${klokOrd(h,0)}. Hvad er klokken om ${d} ${d>1?'timer':'time'}?`,klokOrd(h+d>12?h+d-12:h+d,0),[klokOrd(h>1?h-1:12,0),klokOrd(h+d+1>12?h+d+1-12:h+d+1,0),klokOrd(h,30)].filter((v,i,a)=>true),'Læg timerne til på uret. Tæl frem på urskiven.',{skill:'tid'})}
  if(L===2){const m=pick([0,30]);return MC(`Klokken er ${klokOrd(h,m)}. Hvad er klokken om en halv time?`,klokOrd(m===0?h:h%12+1,m===0?30:0),[klokOrd(h,m===0?0:30),klokOrd(h%12+1,30),klokOrd(h>1?h-1:12,m)],'En halv time er 30 minutter. Hvor står den lange viser så?',{skill:'tid'})}
  const m=pick([15,45]),end=m===15?45:15,eh=m===15?h:h%12+1;return MC(`${x} begynder at læse klokken ${klokOrd(h,m)} og læser i en halv time. Hvad er klokken så?`,klokOrd(eh,end),[klokOrd(h,m),klokOrd(h%12+1,m),klokOrd(h%12+1,30)],'Læg 30 minutter til. Tæl to kvarter frem.',{skill:'tid'});
});
const tidB=bank('tidB',[
  [1,'Hvor mange minutter er en time?','60','30','100','12','Den lange viser går hele vejen rundt på en time.'],
  [1,'Hvor mange dage er der i en uge?','7','5','10','12','Sig ugens dage fra mandag til søndag.'],
  [1,'Hvor mange timer er et døgn?','24','12','60','7','Et døgn er en hel dag og en hel nat.'],
  [1,'Hvor mange måneder er et år?','12','10','7','52','Sig årets måneder fra januar til december.'],
  [1,'Hvad varer længst?','En ferie','Et klap','Et nys','Et blink','Tænk på noget, der varer flere dage.'],
  [2,'Hvor mange minutter er en halv time?','30','15','60','45','En halv time er det halve af en hel time.'],
  [2,'Hvor mange minutter er et kvarter?','15','10','25','45','Et kvarter er en fjerdedel af en time.'],
  [2,'Hvilken årstid kommer efter efteråret?','Vinter','Sommer','Forår','Efterår','Sig årstiderne i rækkefølge, og start med forår.'],
  [2,'Hvor mange dage har februar normalt?','28','30','31','24','Februar er den korteste måned.'],
  [2,'Hvilken af disse måneder har 30 dage?','April','Januar','Marts','Maj','Tæl på knoerne: månederne, der falder i fordybningerne mellem knoerne, har 30 dage. Kun februar er kortere.'],
  [3,'Hvor mange uger er der cirka i et år?','52','12','30','365','Et år har 12 måneder, og hver måned har lidt mere end 4 uger. Så det er lidt mere end 48.'],
  [3,'Hvor mange sekunder er et minut?','60','100','30','24','Sekundviseren går hele vejen rundt på et minut.'],
  [3,'Hvor mange dage har et normalt år?','365','300','360','12','Det er lidt mere end 52 uger.'],
]);
M2.tidB=tidB;
M2.dagSkift=mk('dagSkift',(L)=>{
  const D=['mandag','tirsdag','onsdag','torsdag','fredag','lørdag','søndag'],i=rnd(0,6);
  const opts=L===1?[[1,'i morgen'],[-1,'i går']]:L===2?[[2,'i overmorgen'],[-2,'i forgårs'],[3,'om 3 dage']]:[[5,'om 5 dage'],[-4,'for 4 dage siden'],[6,'om 6 dage'],[9,'om 9 dage']];
  const [d,txt]=pick(opts),r=((i+d)%7+7)%7;
  return MC(`I dag er det ${D[i]}. Hvilken dag ${d<0?'var':'er'} det ${txt}?`,D[r],[D[(r+1)%7],D[(r+6)%7],D[(r+2)%7]],'Sig ugens dage i rækkefølge, og tæl frem eller tilbage.',{skill:'tid'});
});
M2.klokMin=mk('klokMin',(L)=>{
  if(L===1){const h=rnd(1,11),p=pick([[0,15],[0,30],[30,60],[15,30]]);return NUM(`Hvor mange minutter går der fra klokken ${klokOrd(h,p[0])} til klokken ${klokOrd(p[1]===60?h+1:h,p[1]%60)}?`,p[1]-p[0],'Tæl på urskiven: 15 minutter for hvert kvarter.',{skill:'tid',suffix:'min.'})}
  if(L===2){const k=rnd(2,4);return NUM(`${k>3?'En udflugt':'En film'} varer ${k} timer. Hvor mange minutter er det?`,k*60,'Hver time er 60 minutter. Tæl i spring på 60.',{skill:'tid',suffix:'min.'})}
  const a=rnd(2,5);return NUM(`Hvor mange minutter er ${a} kvarter?`,a*15,'Tæl i spring på 15.',{skill:'tid',suffix:'min.'});
});
M2.klokHjul=mk('klokHjul',(L)=>{
  const h=rnd(1,12),m=pick([0,15,30,45]);
  return MC('Hvad viser det digitale ur? Hvad er klokken?',klokOrd(h,m),[klokOrd(h,(m+30)%60),klokOrd(h%12+1,m),klokOrd(h>1?h-1:12,m)],'Tallene før kolonet er timerne. Tallene efter er minutterne.',{eq:`${h}:${String(m).padStart(2,'0')}`,noEval:true,skill:'tid'});
});

/* ================= MÅLING ================= */
M2.maalValg=bank('maalValg',[
  [1,'Hvad bruger du til at måle, hvor lang en blyant er?','En lineal','En vægt','Et termometer','Et målebæger','Længde måler du med noget, der har cm på.'],
  [1,'Hvad bruger du til at måle, hvor tung en pose æbler er?','En vægt','En lineal','Et termometer','Et ur','Tænk på, hvad man står på eller lægger tingene på i en butik.'],
  [1,'Hvad bruger du til at måle, hvor varmt det er ude?','Et termometer','En vægt','En lineal','Et målebæger','Det viser grader.'],
  [1,'Hvad bruger du til at måle, hvor meget mælk der er i en kande?','Et målebæger','En lineal','Et termometer','Et ur','Det har streger med liter eller dl.'],
  [1,'Hvad måler vi længde i?','cm og m','kg og g','liter og dl','grader','Tænk på en lineal og et målebånd.'],
  [1,'Hvad måler vi vægt i?','kg og g','cm og m','liter og dl','grader','Tænk på en vægt i køkkenet.'],
  [2,'Hvilken enhed bruger vi, når vi måler, hvor meget der er i en flaske?','liter og dl','cm og m','kg og g','minutter','Tænk på en flaske sodavand.'],
  [2,'Hvilken enhed passer bedst til, hvor lang en bil er?','m','cm','kg','dl','En bil er cirka 4 store skridt lang.'],
  [2,'Hvilken enhed passer bedst til, hvor tung en elefant er?','kg','g','cm','dl','En elefant er meget tung.'],
  [2,'Hvilken enhed passer bedst til, hvor meget vand der er i et glas?','dl','kg','m','cm','Et glas rummer ikke så meget som en hel liter.'],
  [3,'Hvor mange cm er en meter?','100','10','1.000','60','Tænk på en meterstok. Hvor mange cm er der på den?'],
  [3,'Hvor mange gram er et kilogram?','1.000','100','10','60','Et kilogram er det samme som 10 poser med 100 gram i hver.'],
  [3,'Hvor mange dl er en liter?','10','100','60','1.000','En liter mælk fylder 5 glas med 2 dl i hvert.'],
]);
const maalHistOf=(name,kinds)=>mk(name,(L)=>{
  const x=navn(),f=pick(kinds);
  if(f===0){const a=rnd(3,L===1?9:20),b=rnd(1,a-1);return NUM(`Et bånd er ${a} m langt. ${x} klipper ${b} m af. Hvor langt er båndet nu?`,a-b,'Her bliver båndet kortere. Træk fra.',{suffix:'m',skill:'minus'})}
  if(f===1){const a=rnd(2,L===1?6:9),b=rnd(2,L===1?5:9);return NUM(`${x} køber ${a} kg gulerødder og ${b} kg kartofler. Hvor mange kg er det i alt?`,a+b,'Læg de to vægte sammen.',{suffix:'kg',skill:'plus'})}
  if(f===2){const a=rnd(2,L===1?5:9),b=rnd(2,L===1?4:8);return NUM(`En kande rummer ${a} liter. En spand rummer ${b} liter mere end kanden. Hvor mange liter rummer spanden?`,a+b,'Mere betyder, at du lægger til.',{suffix:'liter',skill:'plus'})}
  if(f===3){const a=rnd(L===1?8:4,18),b=rnd(2,L===1?7:9);return NUM(`Om morgenen er det ${a} grader. Om middagen er det ${b} grader varmere. Hvor mange grader er det om middagen?`,a+b,'Varmere betyder, at du lægger til.',{suffix:'grader',skill:'plus'})}
  const a=rnd(5,9),b=rnd(2,a-1);return NUM(`Der er ${a} dl vand i en flaske. ${x} drikker ${b} dl. Hvor mange dl er der tilbage?`,a-b,'Træk det, der er drukket, fra.',{suffix:'dl',skill:'minus'});
});
M2.maalHist=maalHistOf('maalHist',[0,1,2,3,4]);M2.hLaengde=maalHistOf('hLaengde',[0]);M2.hVaegt=maalHistOf('hVaegt',[1]);M2.hRum=maalHistOf('hRum',[2,4]);M2.hTemp=maalHistOf('hTemp',[3]);
M2.kgg=mk('kgg',(L)=>{
  if(L===1){const a=rnd(2,9);return NUM(`Hvor mange gram er ${a} kg?`,a*1000,'1 kg er 1.000 g. Tæl i tusinder.',{suffix:'g',skill:'form'})}
  if(L===2){const a=rnd(2,9);return NUM(`Hvor mange kg er ${fmt(a*1000)} g?`,a,'1.000 g er 1 kg.',{suffix:'kg',skill:'form'})}
  const a=rnd(1,5);return NUM(`Hvor mange gram er ${a} kg og 500 g?`,a*1000+500,`Lav først ${a} kg om til gram. Læg så 500 til.`,{suffix:'g',skill:'form'});
});
/* Vægt i rækkefølge med hele kg og hele hundreder gram (den fælles ordnMasse bruger 1,5 kg og 1.200 g på niveau 3) */
M2.ordnVaegt=mk('ordnVaegt',(L)=>{
  const g=sample([1,2,3,4,5,6,7,8,9],L===3?2:L).map(v=>[v*100,v*100+' g']),kg=sample([1,2,3,4,5],L===1?2:2).map(v=>[v*1000,v+' kg']);
  const s=g.concat(kg).sort((a,b)=>a[0]-b[0]),up=L<3||Math.random()<.5;if(!up)s.reverse();
  const txt=r=>r.map(v=>v[1]).join(', ');
  return MC(`Hvilken række går fra <b>${up?'lettest til tungest':'tungest til lettest'}</b>?`,txt(s),TF.AV3forkerte(s,txt(s),txt),'1 kg er 1.000 g. Alt med g er her lettere end 1 kg.',{skill:'form'});
});
M2.cmm=mk('cmm',(L)=>{
  if(L===1){const a=rnd(2,9);return NUM(`Hvor mange cm er ${a} m?`,a*100,'1 meter er 100 cm. Tæl i hundreder.',{suffix:'cm',skill:'form'})}
  if(L===2){const a=rnd(2,9);return NUM(`Hvor mange meter er ${a*100} cm?`,a,'100 cm er 1 meter.',{suffix:'m',skill:'form'})}
  const a=rnd(1,4),b=pick([10,20,25,30,40,50,60,75]);return NUM(`Hvor mange cm er ${a} m og ${b} cm?`,a*100+b,`Lav først ${a} m om til cm. Læg så ${b} til.`,{suffix:'cm',skill:'form'});
});
M2.dlLiter=mk('dlLiter',(L)=>{
  if(L===1){const a=rnd(2,9);return NUM(`Hvor mange dl er ${a} liter?`,a*10,'1 liter er 10 dl. Tæl i tiere.',{suffix:'dl',skill:'form'})}
  if(L===2){const a=rnd(2,9);return NUM(`Hvor mange liter er ${a*10} dl?`,a,'10 dl er 1 liter.',{suffix:'liter',skill:'form'})}
  const k=rnd(3,6),d=pick([2,5]);return NUM(`Du hælder ${k} glas med ${d} dl i en kande. Hvor mange dl er der i kanden?`,k*d,`Tæl i spring på ${d}.`,{suffix:'dl',skill:'gd'});
});
M2.rektOmkreds=mk('rektOmkreds',(L)=>{
  const a=rnd(3,L===1?6:9),b=rnd(2,a-1);
  if(L===1)return NUM(`Et rektangel er ${a} cm langt og ${b} cm bredt. Hvad er omkredsen?`,2*(a+b),'Omkredsen er alle fire sider lagt sammen: to lange og to korte.',{visual:art.rect(a,b,a,b,'cm'),suffix:'cm',skill:'form'});
  if(L===2)return NUM(`Et kvadrat har sider på ${a} cm. Hvad er omkredsen?`,4*a,'Et kvadrat har fire lige lange sider. Læg dem alle fire sammen.',{suffix:'cm',skill:'form'});
  return NUM(`Omkredsen af et rektangel er ${2*(a+b)} cm. Den lange side er ${a} cm. Hvor lang er den korte side?`,b,'Træk de to lange sider fra omkredsen. Del resten i to.',{suffix:'cm',skill:'form'});
});
M2.rektAreal=mk('rektAreal',(L)=>{
  const a=rnd(2,L===1?5:8),b=rnd(2,L===1?4:5);
  if(L===1)return NUM('Hvor mange felter dækker rektanglet?',a*b,'Tæl felterne i en række. Gang med antallet af rækker.',{visual:art.grid(a,b),skill:'gd'});
  if(L===2)return NUM(`Et rektangel har ${b} rækker med ${a} felter i hver. Hvad er arealet?`,a*b,'Gange: antal rækker gange felter i hver række.',{suffix:'felter',skill:'gd'});
  return NUM(`Et rektangel har arealet ${a*b} felter. Der er ${b} rækker. Hvor mange felter er der i hver række?`,a,'Del arealet med antallet af rækker.',{suffix:'felter',skill:'gd'});
});
M2.termHist=mk('termHist',(L)=>{
  const up=Math.random()<.5,a=rnd(up?2:9,L===1?15:22);let d=rnd(2,up?(L===1?6:9):9);if(!up&&a-d===1)d--;const r=up?a+d:a-d;
  return NUM(`Termometeret viser ${a} grader. Så bliver det ${d} grader ${up?'varmere':'koldere'}. Hvad viser det nu?`,r,up?'Varmere betyder, at du går op ad skalaen.':'Koldere betyder, at du går ned ad skalaen.',{suffix:'grader',skill:'form'});
});
/* ================= GEOMETRI ================= */
const FIG={trekant:[3,'trekant'],kvadrat:[4,'kvadrat'],rektangel:[4,'rektangel'],femkant:[5,'femkant'],sekskant:[6,'sekskant']};
M2.figTael=mk('figTael',(L)=>{
  const k=pick(Object.keys(FIG)),n=FIG[k][0];
  if(L===1)return NUM('Hvor mange sider har figuren?',n,'Tæl de lige streger langs kanten.',{visual:art.shape(k),skill:'form'});
  if(L===2)return NUM('Hvor mange hjørner har figuren?',n,'Hjørnerne er de steder, hvor to sider mødes.',{visual:art.shape(k),skill:'form'});
  const t=pick([3,4,5,6]),nm={3:'trekant',4:'firkant',5:'femkant',6:'sekskant'};return MC(`Hvad hedder en figur med ${t} hjørner?`,nm[t],Object.values(nm).filter(v=>v!==nm[t]),'Navnet siger, hvor mange hjørner figuren har.',{skill:'form'});
});
M2.figBank=bank('figBank',[
  [1,'Hvilken figur er helt rund?','Cirklen','Kvadratet','Trekanten','Rektanglet','Den har ingen hjørner og ingen lige sider.'],
  [1,'Hvor mange sider har et kvadrat?','4','3','5','6','Tæl siderne på et vindue eller på en flise.'],
  [1,'Hvor mange sider har en trekant?','3','4','5','2','Lyt til ordet: tre-kant.'],
  [2,'Hvad er særligt ved et kvadrat?','Alle fire sider er lige lange','Det har tre hjørner','Det er helt rundt','Det har fem sider','Tegn et kvadrat og mål siderne.'],
  [2,'Hvad er forskellen på et kvadrat og et rektangel?','Et kvadrat har fire lige lange sider','Et kvadrat har tre sider','Et rektangel er rundt','Et rektangel har fem hjørner','Mål siderne på de to figurer.'],
  [2,'Hvor mange hjørner har en femkant?','5','4','6','10','Lyt til ordet: fem-kant. Den har lige så mange hjørner som sider.'],
  [3,'Hvor mange rette vinkler har et rektangel?','4','2','0','3','Tænk på hjørnerne på et stykke papir.'],
  [3,'Hvilken figur har ingen rette vinkler?','Trekant med tre lige lange sider','Kvadrat','Rektangel','Trekant med én ret vinkel','En ret vinkel er som hjørnet på et ark papir. Tegn figurerne, og se på hjørnerne.'],
]);
M2.rumBank=bank('rumBank',[
  [1,'Hvilken figur kan rulle?','Kuglen','Terningen','Pyramiden','Kassen','Tænk på en bold.'],
  [1,'Hvilken figur ligner en terning?','En kube','En kugle','En kegle','En cylinder','En terning har seks lige store flader.'],
  [1,'Hvilken figur ligner en dåse tomater?','En cylinder','En kugle','En pyramide','En kube','Den er rund i begge ender.'],
  [2,'Hvor mange flader har en terning?','6','4','8','12','Tæl: top, bund og fire sider.'],
  [2,'Hvor mange hjørner har en terning?','8','6','4','12','Tæl hjørnerne foroven og forneden.'],
  [2,'Hvilken af disse rumfigurer har en spids?','Keglen','Kuglen','Cylinderen','Terningen','Tænk på en isvaffel.'],
  [2,'Hvilken figur har en flad bund og kommer op i en spids?','Pyramiden','Kuglen','Cylinderen','Kassen','Siderne er trekanter, der mødes i toppen.'],
  [3,'Hvor mange kanter har en terning?','12','6','8','4','Tæl kanterne foroven, forneden og lodret.'],
  [3,'Hvilken figur har to runde flader og én krum flade?','Cylinderen','Keglen','Kuglen','Pyramiden','Tænk på en dåse.'],
]);
M2.spejlRaekke=mk('spejlRaekke',(L)=>{
  const E=['🔴','🔵','🟡','🟢','🟣','🟠'],k=L===1?2:L===2?3:4,a=sample(E,k),rev=a.slice().reverse().join('');
  const w=new Set();for(let g=0;w.size<3&&g<30;g++){const s=shuffle(a).join('');if(s!==rev)w.add(s)}w.add(a.join(''));
  return MC('Der står et spejl lige efter rækken. Hvad ser du i spejlet?',rev,[...w].filter(v=>v!==rev),'Det, der står tættest på spejlet, står også tættest på i spejlbilledet.',{eq:a.join('')+' | spejl',noEval:true,skill:'form'});
});
const UR=(h,rigtig,forkert,hint)=>[3,`Klokken er ${TF.klokOrd(h,0)}. Hvilken vinkel danner viserne?`,rigtig,...forkert,hint,{visual:art.clock(h,0)}];
const RET='En ret vinkel',SPIDS='En spids vinkel',STUMP='En stump vinkel',INGEN='Ingen vinkel';
M2.vinkelBank=bank('vinkelBank',[
  [1,'En ret vinkel ser ud som hjørnet på …','et stykke papir','en cirkel','en bold','en snor','En ret vinkel er som hjørnet i et kvadrat. Hvilken ting har den slags hjørner?'],
  [1,'Hvor mange rette vinkler har et kvadrat?','4','2','0','3','Tæl hjørnerne.'],
  [1,'Hvor mange vinkler har en trekant?','3','4','2','5','Der er én vinkel i hvert hjørne.'],
  [1,'Hvilken figur har fire rette vinkler?','Et rektangel','En trekant','En cirkel','En femkant','En ret vinkel er som hjørnet på et ark papir.'],
  [2,'Hvad kalder vi en vinkel, der er mindre end en ret vinkel?','Spids','Stump','Lige','Rund','Den ligner et smalt stykke pizza.'],
  [2,'Hvad kalder vi en vinkel, der er større end en ret vinkel?','Stump','Spids','Ret','Smal','Den åbner mere end hjørnet på et ark.'],
  [2,'Hvilket hjørne er en ret vinkel?','Et hjørne på en bog','Spidsen på en pil','Spidsen på en isvaffel','Spidsen på et stykke pizza','En ret vinkel er som hjørnet i et kvadrat.'],
  UR(3,RET,[SPIDS,STUMP,INGEN],'Viserne peger på 12 og 3. Passer hjørnet på et ark papir ind mellem dem?'),
  UR(9,RET,[SPIDS,STUMP,INGEN],'Viserne peger på 12 og 9. Passer hjørnet på et ark papir ind mellem dem?'),
  UR(1,SPIDS,[RET,STUMP,INGEN],'Viserne peger på 12 og 1. Er der mindre eller mere plads mellem dem end i hjørnet på et ark papir?'),
  UR(5,STUMP,[RET,SPIDS,INGEN],'Viserne peger på 12 og 5. Er der mindre eller mere plads mellem dem end i hjørnet på et ark papir?'),
]);
/* ================= PENGE ================= */
M2.moenterKombi=mk('moenterKombi',(L)=>{
  const set=L===1?[1,2,5]:[1,2,5,10,20],pickCoins=()=>pose(set,rnd(2,L===1?3:4)),sumC=a=>a.reduce((x,y)=>x+y,0);
  const base=pickCoins(),tot=sumC(base),txt=a=>a.slice().sort((x,y)=>y-x).map(v=>`${v} kr.`).join(' + ');
  const w=new Set();let g=0;while(w.size<3&&g++<80){const c=pickCoins();if(sumC(c)!==tot)w.add(txt(c))}
  return MC(`Hvilke mønter giver ${tot} kr.?`,txt(base),[...w],'Læg værdierne sammen. Start med de største mønter.',{skill:'penge'});
});
const pose=(vals,n)=>Array.from({length:n},()=>pick(vals));
M2.moenterAntal=mk('moenterAntal',(L)=>{
  const v=pick(L===1?[2,5,10]:L===2?[2,5,10,20]:[2,5,10,20,50]),k=rnd(2,L===1?6:L===2&&v===20?5:10);
  return NUM(`Hvor mange ${v}-${v===50?'kronesedler':'kroner'} skal du bruge for at få ${v*k} kr.?`,k,`Tæl i spring på ${v}, til du når ${v*k}.`,{skill:'penge'});
});
M2.prisHist=mk('prisHist',(L)=>{
  const x=navn(),f=rnd(0,2),a=L===1?rnd(5,15):rnd(20,60),b=L===1?rnd(3,9):rnd(10,35);
  if(f===0)return NUM(`${x} har ${a} kr. ${x} køber en ting til ${Math.min(b,a-1)} kr. Hvor mange kr. har ${x} tilbage?`,a-Math.min(b,a-1),'Træk prisen fra det, du har.',{suffix:'kr.',skill:'minus'});
  if(f===1)return NUM(`${a+b<25?'En is':a+b<50?'Et blad':'En bog'} koster ${a+b} kr. ${x} har ${a} kr. Hvor mange kr. mangler ${x}?`,b,'Hvor langt er der fra det, du har, op til prisen?',{suffix:'kr.',skill:'minus'});
  const k=rnd(2,5),p=pick([2,5,10]);return NUM(`${x} sparer ${p} kr. hver uge. Hvor mange kr. har ${x} efter ${k} uger?`,p*k,`Tæl i spring på ${p}.`,{suffix:'kr.',skill:'gd'});
});
M2.sparegris=mk('sparegris',(L)=>{
  const x=navn(),a=rnd(2,6)*10,b=rnd(2,6)*10,c=rnd(1,4)*10;
  if(L===1)return NUM(`${x} har ${a} kr. og får ${b} kr. i gave. Hvor mange kr. har ${x} i alt?`,a+b,'Læg tierne sammen.',{suffix:'kr.',skill:'plus'});
  if(L===2)return NUM(`${x} har ${a+b} kr. i sin sparegris. ${x} køber en bog til ${c} kr. Hvor mange kr. er der tilbage?`,a+b-c,'Træk prisen fra.',{suffix:'kr.',skill:'minus'});
  return NUM(`${x} sparer ${a} kr. i januar, ${b} kr. i februar og ${c} kr. i marts. Hvor mange kr. er det i alt?`,a+b+c,'Læg først to af tallene sammen. Læg så det sidste til.',{suffix:'kr.',skill:'plus'});
});
/* ================= DATA OG CHANCE ================= */
const FRUGT=['æble','banan','appelsin','pære','jordbær'],DYRS=['kat','hund','kanin','fisk','fugl'];
M2.tabelLaes=mk('tabelLaes',(L)=>{
  const set=sample(FRUGT,L===1?3:4),vals=set.map(()=>rnd(2,L===3?12:9)),head=['Frugt','Antal børn'];
  const tb=`<table class="tbl"><tr><th>Frugt</th><th>Antal børn</th></tr>${set.map((s,i)=>`<tr><th>${s}</th><td>${vals[i]}</td></tr>`).join('')}</table>`;
  const i=rnd(0,set.length-1),f=rnd(0,L===1?1:3),u=new Set(vals).size===vals.length;
  if(f===0)return NUM(`Hvor mange børn har valgt ${set[i]} som yndlingsfrugt?`,vals[i],'Find rækken med frugten, og læs tallet.',{visual:tb,skill:'data'});
  if(f===1||!u)return NUM('Hvor mange børn har valgt i alt?',vals.reduce((a,b)=>a+b,0),'Læg alle tallene i tabellen sammen.',{visual:tb,skill:'data'});
  if(f===2){const mx=Math.max(...vals);return MC('Hvilken frugt har flest børn valgt?',set[vals.indexOf(mx)],set.filter((_,j)=>vals[j]!==mx),'Find det største tal i tabellen.',{visual:tb,skill:'data'})}
  const j=(i+1)%set.length,big=vals[i]>vals[j]?i:j,sm=big===i?j:i;return NUM(`Hvor mange flere børn har valgt ${set[big]} end ${set[sm]}?`,vals[big]-vals[sm],'Find de to tal og træk det mindste fra det største.',{visual:tb,skill:'data'});
});
M2.tabelFlere=mk('tabelFlere',(L)=>{
  const opts=['Pizza','Pasta','Fiskefrikadeller'],klasse=()=>{for(;;){const k=opts.map(()=>rnd(3,L===3?12:10));if(k[0]+k[1]+k[2]<=26)return k}},a=klasse(),b=klasse(); /* højst 26 børn i en klasse */
  const tb=`<table class="tbl"><tr><th>Mad</th><th>2.a</th><th>2.b</th></tr>${opts.map((o,i)=>`<tr><th>${o}</th><td>${a[i]}</td><td>${b[i]}</td></tr>`).join('')}</table>`;
  const f=rnd(0,3),i=rnd(0,2),sa=a.reduce((x,y)=>x+y,0),sb=b.reduce((x,y)=>x+y,0);
  if(f===0)return NUM(`Hvor mange børn i 2.b har valgt ${opts[i].toLowerCase()}?`,b[i],'Find rækken med maden og søjlen 2.b.',{visual:tb,skill:'data'});
  if(f===1)return NUM(`Hvor mange børn i alt har valgt ${opts[i].toLowerCase()}, når du lægger de to klasser sammen?`,a[i]+b[i],'Læg de to tal i rækken sammen.',{visual:tb,skill:'data'});
  if(f===2)return NUM('Alle børn har valgt én ret. Hvor mange børn er der i 2.a?',sa,'Læg alle tallene i søjlen 2.a sammen.',{visual:tb,skill:'data'});
  return sa===sb?NUM('Alle børn har valgt én ret. Hvor mange børn er der i 2.b?',sb,'Læg alle tallene i søjlen 2.b sammen.',{visual:tb,skill:'data'}):MC('Alle børn har valgt én ret. Hvilken klasse har flest børn?',sa>sb?'2.a':'2.b',[sa>sb?'2.b':'2.a','Lige mange'],'Læg tallene i hver søjle sammen, og sammenlign.',{visual:tb,skill:'data',count:3});
});
M2.chanceBank=bank('chanceBank',[
  [1,'Du slår en terning. Kan du få 7?','Nej, det er umuligt','Ja, det er sikkert','Ja, det er muligt','Kun hvis du er heldig','Hvilke tal står der på en terning?'],
  [1,'Solen står op i morgen. Hvor sikkert er det?','Sikkert','Umuligt','Usandsynligt','Kun et gæt','Det sker hver eneste dag.'],
  [1,'En kat får vinger og flyver. Hvor sandsynligt er det?','Umuligt','Sikkert','Meget sandsynligt','Muligt','Katte kan ikke flyve.'],
  [1,'Du slår en terning. Kan du få 3?','Ja, det er muligt','Nej, det er umuligt','Det er sikkert','Det kan kun ske i spil','Hvilke tal står der på en terning?'],
  [2,'En pose har 9 røde kugler og 1 blå. Hvilken farve får du mest sandsynligt?','Rød','Blå','De er lige sandsynlige','Ingen af dem','Hvilken farve er der flest af?'],
  [2,'En pose har 5 gule og 5 grønne kugler. Hvilken farve får du mest sandsynligt?','De er lige sandsynlige','Gul','Grøn','Ingen af dem','Er der lige mange af hver farve?'],
  [2,'Du trækker en kugle fra en pose med kun røde kugler. Hvilken farve får du?','Rød, det er sikkert','Blå','Gul','Det kan man ikke vide','Der er kun én farve i posen.'],
  [2,'Du slår en terning. Hvad er mest sandsynligt?','At få et tal fra 1 til 6','At få 6','At få 1','At få 7','Hvilke tal står der på en terning?'],
  [3,'Du slår en terning. Hvor mange forskellige tal kan du få?','6','5','12','1','Se på terningens sider.'],
  [3,'Et lykkehjul har 4 lige store felter: 3 røde og 1 blåt. Hvilken farve stopper hjulet oftest på?','Rød','Blå','De er lige sandsynlige','Ingen af dem','Hvilken farve fylder mest på hjulet?'],
  [3,'Du slår en terning. Hvilket udsagn er rigtigt?','Tallene 1 og 6 er lige sandsynlige','Du får altid 6','Du får oftere 1 end 6','Du kan få 0','Tænk på, hvor mange sider der er med hvert tal.'],
]);
const HJUL=[['røde','Rød','#e5484d'],['blå','Blå','#3b82f6'],['gule','Gul','#ffd84d']];
const hjulSvg=f=>{const n=f.length,p=i=>{const v=2*Math.PI*i/n;return `${(80+70*Math.sin(v)).toFixed(1)} ${(84-70*Math.cos(v)).toFixed(1)}`};
  return `<svg class="art hjul" width="170" viewBox="0 0 160 162" role="img" aria-hidden="true">${f.map((c,i)=>`<path d="M80 84 L${p(i)} A70 70 0 0 1 ${p(i+1)} Z" fill="${HJUL[c][2]}" stroke="#22402a" stroke-width="2.5" stroke-linejoin="round"/>`).join('')}<circle cx="80" cy="84" r="7" fill="#22402a"/><path d="M70 2 H90 L80 22 Z" fill="#22402a"/></svg>`};
M2.lykkehjul=mk('lykkehjul',(L)=>{
  const n=L===1?4:L===2?6:8,c=[0,0,0],felter=[];
  for(let i=0;i<n;i++){const k=i<3?i:rnd(0,2);c[k]++;felter.push(k)}
  const visual=hjulSvg(shuffle(felter)),i=rnd(0,2),mx=Math.max(...c),best=c.indexOf(mx);
  if(L<3||Math.random()<.5)return NUM(`Lykkehjulet har ${n} lige store felter. Hvor mange felter er ${HJUL[i][0]}?`,c[i],'Tæl felterne med den farve.',{visual,skill:'data'});
  if(c.filter(v=>v===mx).length>1)return NUM('Hvor mange felter er der i alt på lykkehjulet?',n,'Sæt en finger på det felt, du starter med. Tæl så hele vejen rundt.',{visual,skill:'data'});
  return MC('Hvilken farve stopper lykkehjulet oftest på?',HJUL[best][1],HJUL.filter((_,j)=>j!==best).map(x=>x[1]),'Felterne er lige store. Hvilken farve har flest felter?',{visual,skill:'data'});
});
/* ================= BRØKER OG ALGORITMER (Avanceret) ================= */
M2.brokBank=bank('brokBank',[
  [1,'Du deler en pizza i 2 lige store stykker. Hvad hedder hvert stykke?','En halv','En kvart','En ottendedel','En hel','Tæl stykkerne. Hvad kalder du det, når to deler lige?'],
  [1,'Du deler en kage i 4 lige store stykker. Hvad hedder hvert stykke?','En fjerdedel','En halv','En tredjedel','En ottendedel','Tæl stykkerne. Navnet passer til antallet.'],
  [1,'Du deler en kage i 3 lige store stykker. Hvad hedder hvert stykke?','En tredjedel','En fjerdedel','En halv','En ottendedel','Tæl stykkerne. Navnet passer til antallet.'],
  [2,'Du deler en pizza i 8 lige store stykker. Hvad hedder hvert stykke?','En ottendedel','En fjerdedel','En halv','En tredjedel','Tæl stykkerne. Navnet passer til antallet.'],
  [2,'Hvor mange fjerdedele er der i en hel?','4','2','8','3','Tegn en pizza, og del den i fjerdedele. Tæl stykkerne.'],
  [2,'Hvor mange ottendedele er der i en hel?','8','4','2','10','Tegn en pizza, og del den i ottendedele. Tæl stykkerne.'],
  [2,'Hvor mange tredjedele er der i en hel?','3','2','4','6','Tegn en pizza, og del den i tredjedele. Tæl stykkerne.'],
  [3,'Hvor mange fjerdedele er en halv?','2','1','4','3','Del en hel i 4 og tag det halve.'],
  [3,'Hvor mange ottendedele er en halv?','4','2','8','3','Del en hel i 8 og tag det halve.'],
  [3,'Hvilken er størst: en halv, en fjerdedel eller en ottendedel?','En halv','En fjerdedel','En ottendedel','De er lige store','Jo færre stykker en hel er delt i, desto større er hvert stykke.'],
  [3,'To fjerdedele af en pizza er det samme som …','en halv','en ottendedel','en tredjedel','en hel','Tegn en pizza delt i fire, og farvelæg to stykker.'],
]);
M2.brokAntal=mk('brokAntal',(L)=>{
  const names={2:'halvdelen',3:'en tredjedel',4:'en fjerdedel',8:'en ottendedel'},d=pick(L===1?[2,4]:L===2?[2,3,4]:[2,3,4,8]),a=rnd(2,L===3&&d<8?6:5),n=d*a;
  if(L===3&&d>2&&Math.random()<.4){const k=rnd(2,Math.min(3,d-1));return NUM(`Hvad er ${k===2?'to':'tre'} ${d===4?'fjerdedele':d===3?'tredjedele':d===8?'ottendedele':'halve'} af ${n}?`,k*a,`Find først en ${d===4?'fjerdedel':d===3?'tredjedel':d===8?'ottendedel':'halv'} af ${n}. Gang så med ${k}.`,{skill:'gd'})}
  return NUM(`Hvad er ${names[d]} af ${n}?`,a,`Del ${n} i ${d} lige store dele.`,{skill:'gd'});
});
M2.algo=mk('algo',(L)=>{
  const a=rnd(2,9);
  if(L===1){const b=rnd(2,5);return NUM(`Start med ${a}. Læg ${b} til. Hvad får du?`,a+b,'Tag ét trin ad gangen, og skriv tallet ned hver gang.',{skill:'plus'})}
  if(L===2){const b=rnd(2,6);return NUM(`Start med ${a}. Læg ${b} til. Fordobl så tallet. Hvad får du?`,2*(a+b),'Tag ét trin ad gangen. Fordobl betyder, at du lægger tallet til sig selv.',{skill:'plus'})}
  const b=rnd(1,Math.min(4,a-1));return NUM(`Start med ${a*2}. Tag halvdelen. Træk så ${b} fra. Læg til sidst 10 til. Hvad får du?`,a-b+10,'Tag ét trin ad gangen, og skriv tallet ned hver gang.',{skill:'plus'});
});
M2.maskine=mk('maskine',(L)=>{
  const k=rnd(2,L===1?5:9),a=rnd(3,L===1?15:9);
  if(L===1)return NUM(`En talmaskine lægger ${k} til. Hvad kommer ud, når ${a} kommer ind?`,a+k,`Læg ${k} til ${a}.`,{skill:'plus'});
  if(L===2)return NUM(`En talmaskine ganger med 2 og lægger så ${k} til. Hvad kommer ud, når ${a} kommer ind?`,2*a+k,`Gang først ${a} med 2. Læg så ${k} til.`,{skill:'plus'});
  const out=2*a+k;return NUM(`Maskinen ganger med 2 og lægger så ${k} til. Der kom ${out} ud. Hvad kom der ind?`,a,`Gå baglæns: træk ${k} fra, og del så med 2.`,{skill:'plus'});
});
/* ================= KORT OG RUTER ================= */
M2.kortRute=mk('kortRute',(L)=>{
  const V=[['op',0,-1],['ned',0,1]],Hh=[['til højre',1,0],['til venstre',-1,0]],x0=rnd(1,4),y0=rnd(1,4),steps=[];let x=x0,y=y0;
  const mv=(arr)=>{for(let g=0;g<30;g++){const [nm,dx,dy]=pick(arr),k=rnd(1,L===3?3:2);if(x+dx*k>=1&&x+dx*k<=5&&y+dy*k>=1&&y+dy*k<=5){x+=dx*k;y+=dy*k;steps.push(`${k} felt${k>1?'er':''} ${nm}`);return}}};
  if(L===1)mv(pick([V,Hh]));else{mv(V);mv(Hh)}
  const cell=(c,r)=>String.fromCharCode(64+c)+r,rowsA=[];
  const g=`<table class="tbl gref"><tr><th></th>${[1,2,3,4,5].map(c=>`<th>${String.fromCharCode(64+c)}</th>`).join('')}</tr>${[1,2,3,4,5].map(r=>`<tr><th>${r}</th>${[1,2,3,4,5].map(c=>`<td>${c===x0&&r===y0?'🚩':''}</td>`).join('')}</tr>`).join('')}</table>`;
  return MC(`Du starter ved flaget 🚩 på ${cell(x0,y0)}. Du går ${steps.join(' og ')}. Hvor lander du?`,cell(x,y),shuffle([[x+1,y],[x-1,y],[x,y+1],[x,y-1],[x===5?4:x+1,y===5?4:y+1]].filter(([c,r])=>c>0&&c<6&&r>0&&r<6&&(c!==x||r!==y)).map(([c,r])=>cell(c,r)).filter((v,i,a)=>a.indexOf(v)===i)).slice(0,3),'Tag ét skridt ad gangen på kortet. Bogstavet viser søjlen, og tallet viser rækken.',{visual:g,skill:'form'});
});

/* Tal i ord: begge veje */
M2.talOrd2=mk('talOrd2',(L)=>{
  const hi=L===1?39:L===2?99:999,n=rnd(L===3?101:L===1?13:21,hi),ord=TF.talord(n);
  const rev=+String(n).split('').reverse().join('');
  if(Math.random()<.5){
    const w=uniq([rev,n+10,n-10,n+1,n-1].filter(v=>v>0&&v!==n&&(L===3||v<100)));
    return MC(`Hvilket tal er <b>${ord}</b>?`,n,w.slice(0,3),'Del ordet i tiere og enere. Hvad står der først, og hvad står der til sidst?',{skill:'tal'});
  }
  const w=uniq([rev,n+10,n-10,n+1,n-1].filter(v=>v>0&&v!==n&&(L===3||v<100))).slice(0,3).map(v=>TF.talord(v));
  return MC(`Hvordan siger man <b>${n}</b>?`,ord,w,'Sig tallet langsomt højt. Husk, at enerne kommer før tierne i ordet (fx syv-og-tyve).',{skill:'tal'});
});

/* ================= SIDERNE ================= */
const T=G.tabel,Dv=G.divT;
/* De fælles opgavetyper går op til 4. klasse på niveau 3. Her trækkes der om, til opgaven passer til 2. klasse:
   gange og dele i 2-, 3-, 4-, 5- og 10-tabellen, og tal til 1.000. Navnet følger med, så siderne stadig kender opgavetypen. */
const kun=(name,gen,ok,ret)=>mk(name,(L,t,seen)=>{let x;for(let i=0;i<500;i++){x=gen(L,t,seen);if(ok(x,tal(x.prompt),L))break}return ret?ret(x):x});
const tal=p=>(String(p).replace(/<[^>]+>/g,'').replace(/(\d)\.(?=\d{3})/g,'$1').match(/\d+/g)||[]).map(Number);
const TAB=[2,3,4,5,10],iTab=(a,b)=>a<=10&&b<=10&&(TAB.includes(a)||TAB.includes(b));
const V={
  areal:kun('areal',G.areal,(x,n,L)=>L<3||x.answer<=50&&/(\D|^)(4|5|10) cm/.test(String(x.visual))&&[4,5,10].some(d=>x.answer%d===0&&x.answer/d<=10)),
  omkreds:kun('omkreds',G.omkreds,x=>x.answer<=60),
  styk:kun('styk',G.styk,(x,[a,k,b],L)=>L===1||[5,10].includes(k/a)&&a!==b),
  kalender:kun('kalender',G.kalender,(x,[a],L)=>L<3||(/døgn/.test(x.prompt)?a===2:a<=(/uger/.test(x.prompt)?5:4))),
  tekst5:kun('tekst5',G.tekst5,(x,n)=>iTab(n[0],n[1])),
  tekst6:kun('tekst6',G.tekst6,(x,n)=>TAB.includes(n[1])),
  gange2c:kun('gange2c',G.gange2c,x=>x.answer<=200&&/(^|\D)[2-5]\D/.test(x.eq)),
  talmaskine:kun('talmaskine',AV.talmaskine,(x,n,L)=>{const ind=n[n.length-1];return L===3||x.kind!=='num'||ind<=10||x.answer<=2*ind||x.answer===10*ind||ind===20}),
  overslag:kun('overslag',X.overslag,x=>tal(x.answer)[0]<=1000),
  regel:kun('regel',X.regel,x=>{const s=tal(x.eq),d=Math.abs(s[1]-s[0]);return Math.max(...s)<=100&&(s[2]===2*s[1]||TAB.includes(d))&&(x.kind!=='num'||x.answer<=100)}),
  multipla:kun('multipla',X.multipla,(x,n,L)=>L!==2||n[1]<=4),
  restHistorie:kun('restHistorie',X.restHistorie,(x,n)=>n[1]<=5),
  kanterHjoerner:kun('kanterHjoerner',X.kanterHjoerner,x=>!!x.visual),
  brokOrd:kun('brokOrd',X.brokOrd,x=>!/hedder tallet/.test(x.prompt)&&!/>(5|6|10)<\/(span><\/span|i><\/span)>/.test(x.prompt),x=>Object.assign(x,{hint:'Det øverste tal siger, hvor mange dele du har. Det nederste siger, hvor mange dele det hele er delt i.'}))
};
/* ---- Del 1: Tal ---- */
side2('m2_te','te','Tal til 100','Hundreder, tiere og enere','tal',
  [[G.tiereEnere,1,3,5],[M2.veksl,1,3,5],[G.tiere100,1,2,4],[M2.talFoer,1,1,4]],
  [[G.hundreder,1,3,5],[M2.vekslHun,1,3,5],[X.kugleramme,1,1,4],[X.udvid,1,1,4],[X.vaerdi,1,1,4]]);
side2('m2_to','to','Tal i ord til 100','Tal i ord og som sum','tal',
  [[G.talOrd,1,2,5],[M2.talOrd2,1,2,5],[M2.lavTal,1,1,4],[M2.talFoer,1,1,3]],
  [[G.talOrd,3,3,5],[M2.talOrd2,3,3,5],[X.udvid,1,1,5],[X.cifreTal,1,1,5]]);
side2('m2_hu','hu','Hundreder','Pladsværdi til 999','tal',
  [[G.hundreder,1,2,5],[M2.talFoer,2,2,5],[M2.naboTier,1,3,5],[M2.tegn,3,3,5]],
  [[G.hundreder,3,3,5],[M2.vekslHun,1,3,5],[X.vaerdi,1,1,5],[X.tegnSml,1,1,5]]);
side2('m2_ts','ts','Tæl i spring','Spring og regler','tal',
  [[M2.springB,1,3,6],[M2.findB,1,3,5],[G.raekker,1,1,5],[M2.ligeNaeste,1,1,4]],
  [[M2.springA,1,3,5],[M2.findA,1,3,5],[G.raekker,3,3,5],[X.springTael,1,1,5]]);
side2('m2_lu','lu','Lige og ulige tal','Lige, ulige og regler','tal',
  [[G.ligeUlige,1,2,6],[M2.ligeNaeste,1,3,5],[M2.ligeBank,1,2,5],[G.raekker,2,2,4]],
  [[AV.ligeRegler,1,3,5],[G.ligeUlige,3,3,5],[M2.ligeBank,3,3,5],[M2.ligeNaeste,3,3,5]]);
side2('m2_tl','tl','Tallinjen','Tallinjen til 1.000','tal',
  [[G.talLinje,1,2,6],[M2.naboTier,1,2,5],[M2.talFoer,1,1,5],[M2.ordn,1,1,4]],
  [[G.talLinje,3,3,5],[M2.naboTier,3,3,5],[X.afrund2,1,1,5],[X.springTael,1,1,5]]);
side2(null,'ht','Hundredtavlen','Hundredtavlen og tusindtavlen','tal',
  [[M2.hundredtavle,1,3,6],[M2.talFoer,1,1,5],[G.tiere100,1,2,5],[M2.tegn,1,1,4]],
  [[M2.hundredtavle,3,3,6],[M2.talFoer,3,3,5],[X.springTael,1,1,5],[M2.naboTier,3,3,4]]);
side2(null,'sm','Største og mindste tal','Sammenlign og ordn tal til 1.000','tal',
  [[M2.tegn,1,2,5],[M2.ordn,1,2,5],[G.stoerst,1,1,5],[G.sammenlign,2,3,5]],
  [[M2.tegn,3,3,5],[M2.ordn,3,3,5],[X.ordnTal,1,1,5],[X.cifreTal,1,1,5]]);
/* ---- Del 2: Talvenner, lighed og historier ---- */
side2('m2_ve','ve','Talvenner til 20 og 100','Talvenner til 100 og 1.000','plus',
  [[G.venner,1,3,6],[G.plus20,1,2,5],[G.minus20,1,2,5],[M2.til100,1,2,5]],
  [[M2.til100,3,3,6],[G.venner,3,3,5],[X.hjul,1,1,5],[X.magisk,1,1,4]]);
side2('m2_ti','ti','10 mere og 10 mindre','10 og 100 mere og mindre','auto',
  [[G.tiere100,1,3,6],[M2.talFoer,1,2,5],[M2.tiereReg,1,2,5],[M2.hundredtavle,2,2,4]],
  [[M2.talFoer,3,3,5],[M2.tiereRegA,1,3,6],[X.springTael,1,1,5],[X.minusMoenster,1,1,4]]);
side2('m2_ma','ma','Det manglende tal','Det ubekendte tal','auto',
  [[G.mangler,1,2,6],[M2.hUbek,1,1,5],[G.venner,1,2,5],[G.lighed,1,1,4]],
  [[AV.ubekendt,1,1,6],[G.mangler,3,3,5],[X.tegnMangler,1,1,5],[M2.hUbek,3,3,4]]);
side2('m2_li','li','Lighedstegnet','Balance og lighedstegn','auto',
  [[G.lighed,1,2,6],[G.mangler,2,2,5],[M2.tegn,2,2,5],[G.plus20,1,1,4]],
  [[G.lighed,3,3,6],[AV.ubekendt,1,1,5],[X.tegnSml,3,3,5],[X.tegnMangler,1,1,4]]);
side2('m2_dh','dh','Dobbelt og halv','Dobbelt, halv og næsten dobbelt','auto',
  [[G.dobbeltHalv,1,2,6],[M2.dobbelt,1,2,5],[M2.strat,1,1,5],[G.plus20,1,1,5]],
  [[G.dobbeltHalv,3,3,5],[M2.dobbelt,3,3,5],[AV.brokAfAntal,1,1,5],[M2.stratA,1,1,5]]);
side2(null,'p20','Plus til 20 med tierovergang','Hovedregning: plus','plus',
  [[G.plus20,1,3,6],[M2.strat,2,2,5],[G.venner,1,2,5],[M2.hPlus,1,1,5]],
  [[M2.stratA,1,2,6],[X.hovedregning,1,1,5],[X.hop,1,1,5],[M2.hPlus,2,2,5]]);
side2(null,'m20','Minus til 20 med tierovergang','Hovedregning: minus','minus',
  [[G.minus20,1,3,6],[M2.hMinus,1,1,5],[G.venner,2,2,5],[G.lighed,2,2,4]],
  [[M2.stratA,3,3,6],[X.minusMoenster,1,1,5],[X.kontrol,1,1,5],[M2.hMinus,2,2,5]]);
side2('m2_rh','rh','Regnehistorier','Regnehistorier i flere trin','auto',
  [[G.tekst2,1,2,6],[M2.hPlus,1,2,5],[M2.hMinus,1,2,5],[M2.hUbek,1,1,4]],
  [[M2.hTrin,1,3,7],[M2.hAlder,1,3,6],[G.tekst2,3,3,4],[M2.hUbek,3,3,3]]);
/* ---- Del 3: Plus ---- */
side2('m2_21p','21p','Plus: to cifre og et ciffer','Plus med mente','plus',
  [[G.to1p,1,3,6],[M2.strat,3,3,5],[G.mangler,2,2,4],[M2.hPlus,2,2,5]],
  [[G.to1p,3,3,5],[M2.papPlus,1,1,5],[X.hop,1,2,5],[M2.stratA,1,2,5]]);
side2('m2_22p','22p','Plus med to cifre','Plus med to og tre cifre','plus',
  [[G.to2p,1,2,6],[M2.tiereReg,2,2,4],[G.tekst2,2,2,5],[M2.hPlus,2,2,5]],
  [[M2.papPlus,2,3,6],[G.to2p,3,3,5],[G.tre_p,1,1,5],[V.overslag,1,1,5]]);
side2(null,'p10','Plus med tiere','Hop på tallinjen','plus',
  [[M2.tiereReg,1,3,6],[G.tiere100,2,3,5],[G.to2p,1,1,5],[G.venner,3,3,4]],
  [[X.hop,1,2,6],[M2.tiereRegA,1,3,5],[X.hovedregning,1,1,5],[M2.stratA,2,2,5]]);
side2(null,'pm','Plus med tre tal','Plus med tre tal og overslag','plus',
  [[G.plus20,3,3,5],[G.to1p,3,3,5],[G.tre_tre,1,1,5],[M2.hTrin,1,1,5]],
  [[G.tre_tre,1,2,6],[X.magisk,1,1,5],[M2.hTrin,2,2,5],[G.tilsammen,3,3,5]]);
side2(null,'pv','Plus på tallinjen','Plus med hundreder','plus',
  [[X.hop,1,1,5],[G.talLinje,2,2,5],[M2.strat,3,3,5],[G.to2p,1,1,5]],
  [[M2.tiereRegA,3,3,5],[G.tre_p,1,2,5],[G.hundreder,3,3,5],[X.hjul,1,1,5]]);
side2(null,'ph','Plus-historier','Plus-historier i flere trin','plus',
  [[M2.hPlus,1,3,6],[G.tekst2,1,2,5],[M2.hAlder,1,1,5],[G.tilsammen,1,2,5]],
  [[M2.hTrin,2,3,6],[M2.hUbek,3,3,5],[G.tekst3,1,1,5],[M2.hAlder,2,3,5]]);
side2(null,'pk','Kontrollér med minus','Plus og minus hænger sammen','plus',
  [[X.kontrol,1,1,5],[G.mangler,1,2,5],[M2.hUbek,2,2,5],[G.lighed,2,3,5]],
  [[AV.ubekendt,1,1,6],[X.kontrol,2,3,5],[M2.til100,2,3,5],[M2.hUbek,3,3,4]]);
side2(null,'pr','Blandede plus-stykker','Plus: repetition','plus',
  [[G.to1p,1,3,5],[G.to2p,1,3,5],[G.plus20,2,3,5],[M2.tiereReg,1,3,5]],
  [[M2.papPlus,1,3,5],[X.hop,2,2,5],[X.hovedregning,1,1,5],[G.tre_tre,1,2,5]]);
/* ---- Del 4: Minus ---- */
side2('m2_21m','21m','Minus: to cifre og et ciffer','Minus med veksling','minus',
  [[G.to1m,1,3,6],[G.minus20,2,3,5],[M2.hMinus,2,2,5],[G.mangler,3,3,4]],
  [[M2.papMinus,1,1,5],[G.to1m,3,3,5],[M2.stratA,3,3,5],[X.hop,2,2,5]]);
side2('m2_22m','22m','Minus med to cifre','Minus med to og tre cifre','minus',
  [[G.to2m,1,2,6],[M2.tiereReg,2,2,5],[M2.hMinus,2,2,5],[M2.til100,2,2,4]],
  [[M2.papMinus,2,3,6],[G.to2m,3,3,5],[G.tre_m,1,1,5],[X.kontrol,1,2,5]]);
side2(null,'mt','Minus med tiere','Minus-mønstre','minus',
  [[M2.tiereReg,1,3,6],[G.tiere100,1,3,5],[G.venner,2,2,5],[G.to1m,1,1,5]],
  [[M2.tiereRegA,1,3,6],[X.minusMoenster,1,1,5],[G.raekker,2,3,5],[X.hovedregning,1,1,5]]);
side2(null,'mh','Minus-historier','Minus-historier i flere trin','minus',
  [[M2.hMinus,1,3,6],[G.tekst2,1,2,5],[M2.hAlder,1,1,5],[M2.prisHist,1,1,5]],
  [[M2.hTrin,2,3,6],[M2.hUbek,3,3,5],[M2.hAlder,2,3,5],[M2.prisHist,3,3,4]]);
side2(null,'mf','Hvor mange flere?','Forskellen mellem to tal','minus',
  [[M2.hMinus,1,2,5],[G.flest,2,3,5],[M2.hAlder,1,2,5],[G.diagram,2,2,5]],
  [[AV.ubekendt,1,1,5],[M2.hAlder,3,3,5],[G.diagram,3,3,5],[G.to2m,3,3,5]]);
side2(null,'mk','Kontrollér med plus','Kontrol og overslag','minus',
  [[X.kontrol,1,1,6],[G.to1m,2,3,5],[G.to2m,1,2,5],[G.mangler,2,2,4]],
  [[X.kontrol,2,3,5],[V.overslag,1,2,5],[X.afrund2,1,1,5],[G.afrund,1,2,5]]);
side2(null,'pmm','Plus og minus blandet','Plus og minus: repetition','auto',
  [[G.to2p,1,2,5],[G.to2m,1,2,5],[G.minus20,2,3,5],[M2.hTrin,1,1,5]],
  [[M2.papPlus,2,3,5],[M2.papMinus,2,3,5],[M2.stratA,1,3,5],[X.hovedregning,1,1,5]]);
side2('m2_rv','rv','Hvilket regnestykke?','Hvilket regnestykke?','auto',
  [[G.regnestykkeValg,1,3,6],[M2.hMinus,1,2,5],[M2.hUbek,1,2,5],[M2.hPlus,1,2,4]],
  [[G.regnestykkeValg,3,3,6],[M2.hAlder,3,3,5],[M2.hTrin,2,3,5],[V.tekst5,1,1,4]]);
/* ---- Del 5: Gange ---- */
side2('m2_gb','gb','Gange med billeder','Gange med rækker','gd',
  [[G.grupper,1,3,6],[M2.raekke,1,3,6],[M2.gentagen,1,1,4],[M2.hverdagB,1,1,4]],
  [[M2.raekke,3,3,5],[X.rækker,1,1,5],[X.gentagenPlus,1,2,5],[M2.hverdagA,1,2,5]]);
side2(null,'gr','Gange som gentagen plus','Gange er ens grupper','gd',
  [[M2.gentagen,1,3,6],[G.grupper,2,3,5],[M2.hverdagB,2,2,5],[M2.dobbelt,1,1,4]],
  [[G.grupper,3,3,5],[M2.gentagen,3,3,5],[M2.hverdagA,3,3,5],[X.gange01,1,1,5]]);
side2(null,'t2','2-tabellen','2- og 3-tabellen','gd',
  [[M2.t2,1,3,6],[M2.hverdagB,1,1,5],[M2.findB,1,1,5],[M2.dobbelt,1,1,4]],
  [[M2.t3,1,3,6],[M2.t2,3,3,5],[M2.findA,1,1,5],[X.multipla2,1,1,5]]);
side2(null,'t5','5-tabellen','4- og 5-tabellen','gd',
  [[M2.t5,1,3,6],[M2.findB,1,2,5],[M2.moenterAntal,1,1,5],[M2.springB,1,1,4]],
  [[M2.t4,1,3,6],[M2.t5,3,3,5],[X.gitter,1,1,5],[V.multipla,1,1,5]]);
side2(null,'t10','10-tabellen','10-tabellen og store tal','gd',
  [[M2.t10,1,3,6],[G.tiere100,1,1,5],[M2.tiereReg,1,1,5],[M2.moenterAntal,2,2,4]],
  [[AV.gange10,1,1,6],[M2.t10,3,3,5],[V.gange2c,1,1,5],[X.gange01,2,2,4]]);
side2('m2_t25','t25','2-, 5- og 10-tabellen','2-, 3-, 4-, 5- og 10-tabellen','gd',
  [[M2.t25,1,3,7],[M2.iTabel,1,2,5],[M2.hverdagB,2,3,5],[M2.springB,2,2,4]],
  [[M2.t2345,1,3,7],[M2.iTabel,3,3,5],[M2.hverdagA,2,3,4],[X.gitter,1,1,5]]);
side2(null,'gh','Gange-historier','Gange-historier','gd',
  [[V.tekst5,1,1,6],[M2.hverdagB,2,3,5],[V.styk,1,1,5],[G.kombinatorik,1,1,4]],
  [[V.tekst5,1,1,6],[V.styk,1,2,5],[G.kombinatorik,1,2,5],[M2.hverdagA,3,3,4]]);
side2(null,'gx','Gange og mønstre','Kvadrater og mønstre','gd',
  [[G.moenster,1,2,5],[M2.springB,2,3,5],[M2.dobbelt,2,2,5],[M2.t25,3,3,5]],
  [[X.kvadrat,1,1,5],[V.multipla,1,2,5],[G.moenster,3,3,5],[V.regel,1,1,5]]);

/* ---- Del 6: Deling og dele af en helhed ---- */
side2('m2_dl','dl','Del lige over','Deling og grupper','gd',
  [[G.deling,1,3,6],[M2.delHist,1,1,5],[M2.delTal,1,1,5],[V.tekst6,1,1,4]],
  [[G.deling,3,3,5],[M2.delHist,3,3,5],[X.gentagenMinus,1,1,5],[X.omvendt,1,1,5]]);
side2(null,'dg','Del i grupper','Hvor mange i hver gruppe?','gd',
  [[M2.delHist,2,3,6],[V.tekst6,1,2,5],[M2.delTal,2,3,5],[G.grupper,1,1,4]],
  [[M2.delTal,3,3,6],[V.restHistorie,1,1,5],[V.tekst6,3,3,5],[X.omvendt,1,1,4]]);
side2(null,'dd','Del med 2, 5 og 10','Del med 3 og 4','gd',
  [[M2.delTal,1,3,6],[M2.omvendt,1,1,5],[Dv([2,5,10]),1,3,5],[M2.dobbelt,1,2,4]],
  [[Dv([3,4]),1,3,6],[M2.omvendt,2,3,5],[X.omvendt,1,1,5],[M2.delTal,3,3,4]]);
side2(null,'hv','Halvdelen','Halve og kvarte','gd',
  [[G.dobbeltHalv,1,2,6],[M2.dobbelt,2,2,5],[AV.brokAfAntal,1,1,5],[G.delKende,1,1,4]],
  [[M2.brokAntal,1,2,6],[AV.brokFigur,1,1,5],[M2.brokBank,1,2,5],[V.brokOrd,1,1,4]]);
side2(null,'bf','Lige store dele','Halve, kvarte og ottendedele','tal',
  [[G.delKende,1,1,5],[AV.brokFigur,1,1,4],[M2.brokBank,1,2,5],[M2.brokAntal,1,1,4],[G.dobbeltHalv,1,1,3]],
  [[M2.brokBank,2,3,6],[V.brokOrd,1,1,5],[M2.brokAntal,2,3,5],[G.brokStorst,1,1,4]]);
side2(null,'bt','Halve og fjerdedele af antal','Tredjedele og ottendedele','gd',
  [[M2.brokAntal,1,1,6],[AV.brokAfAntal,1,1,5],[M2.dobbelt,1,1,5],[M2.delTal,1,1,4]],
  [[M2.brokAntal,2,3,6],[M2.brokBank,2,3,5],[G.brokAfTal,1,1,5],[V.brokOrd,1,1,5]]);
side2(null,'dt','Dele-historier','Dele med rest','gd',
  [[V.tekst6,1,2,6],[M2.delHist,1,3,5],[G.deling,1,2,5],[M2.hverdagB,3,3,4]],
  [[V.restHistorie,1,2,6],[G.rest,1,1,5],[M2.delHist,3,3,5],[V.tekst6,3,3,4]]);
side2(null,'dr','Repetition: gange og dele','Repetition: gange og dele','gd',
  [[M2.t25,1,3,5],[M2.delTal,1,3,5],[G.grupper,1,3,5],[M2.omvendt,1,2,5]],
  [[M2.t2345,2,3,5],[M2.delTal,3,3,5],[X.omvendt,1,1,5],[X.tegnMangler,1,1,5]]);
/* ---- Del 7: Tid ---- */
side2('m2_kv','kv','Kvart over og kvart i','Klokken på 5 minutter','tid',
  [[M2.klokKvart,1,3,6],[M2.klokHele,1,2,5],[M2.klokPlus,1,2,5],[M2.klokHjul,1,2,5]],
  [[G.klok5,1,3,6],[G.anyMin,1,1,5],[M2.klokPlus,3,3,5],[M2.klokMin,1,1,4]]);
side2('m2_k5','k5','Fem minutter ad gangen','Hvor mange minutter?','tid',
  [[M2.klok5B,1,3,6],[M2.klokAlle,1,2,5],[M2.klokHjul,2,2,4],[M2.klokMin,1,1,5]],
  [[X.minutterMellem,1,1,6],[G.varighed,1,2,5],[M2.klokMin,2,3,5],[G.klok5,2,2,4]]);
side2(null,'kh','Hele og halve timer','Før og efter middag','tid',
  [[G.klokHalv,1,3,6],[M2.klokPlus,1,2,5],[M2.klokHjul,1,1,5],[M2.klokMin,1,1,4]],
  [[G.digital,1,3,6],[M2.klokPlus,2,3,5],[G.anyMin,1,2,5],[G.varighed,1,1,4]]);
side2(null,'kd','Klokken og dagen','Tid og enheder','tid',
  [[M2.tidB,1,2,6],[M2.dagSkift,1,1,5],[M2.klokPlus,1,1,5],[M2.klokHjul,1,1,4]],
  [[M2.tidB,3,3,6],[M2.klokMin,2,3,5],[G.digital,2,3,5],[M2.dagSkift,3,3,4]]);
side2('m2_ku','ku','Kalenderen','Kalenderregning','tid',
  [[G.kalenderLaes,1,2,6],[V.kalender,1,2,5],[M2.dagSkift,1,2,5],[M2.tidB,2,2,4]],
  [[G.kalenderLaes,3,3,5],[X.dageMellem,1,3,6],[V.kalender,3,3,5],[M2.dagSkift,3,3,4]]);
side2(null,'ka','Ugedage og måneder','Årets gang','tid',
  [[V.kalender,1,2,6],[M2.dagSkift,1,2,5],[M2.tidB,1,2,5],[G.aarstid,1,1,4]],
  [[V.kalender,3,3,5],[X.dageMellem,1,2,5],[G.kalenderLaes,2,3,5],[M2.tidB,3,3,5]]);
side2(null,'kt','Hvor lang tid?','Varighed','tid',
  [[M2.klokMin,1,2,6],[G.varighed,1,1,5],[M2.tidB,2,3,5],[M2.klokPlus,2,3,4]],
  [[G.varighed,2,3,6],[X.minutterMellem,1,2,5],[X.koreplan,1,1,5],[M2.klokMin,3,3,4]]);
side2(null,'kr','Repetition: tid','Repetition: tid','tid',
  [[M2.klokKvart,2,3,5],[M2.klok5B,1,2,5],[V.kalender,1,2,5],[M2.klokMin,1,2,5]],
  [[G.klok5,3,3,5],[G.varighed,3,3,5],[X.dageMellem,2,3,5],[G.digital,3,3,5]]);
/* ---- Del 8: Måling ---- */
side2('m2_cm','cm','Centimeter og meter','Centimeter, meter og millimeter','form',
  [[G.cmM,1,3,6],[G.laengdeMaal,1,2,5],[M2.maalValg,1,2,5],[M2.cmm,1,2,4]],
  [[X.lineal,1,1,6],[M2.cmm,1,3,5],[X.enhedVal,1,1,5],[X.mmCm,1,1,5]]);
side2('m2_sk','sk','Hvad passer bedst?','Skøn og mål','form',
  [[G.skoen,1,2,6],[M2.maalValg,2,3,5],[M2.maalHist,1,1,5],[G.laengdeMaal,1,1,4]],
  [[AV.skoenAntal,1,3,6],[G.skoen,3,3,5],[X.enhedVal,1,3,5],[M2.maalValg,3,3,5]]);
side2('m2_vs','vs','Vægt i kilo','Kilogram og gram','form',
  [[G.vaegtSkaal,1,3,6],[G.tungest,1,1,5],[M2.hVaegt,1,1,5],[X.ordnMasse,1,1,4]],
  [[G.vaegt,1,3,6],[M2.kgg,1,3,5],[M2.ordnVaegt,1,3,5],[G.vaegtSkaal,3,3,4]]);
side2('m2_rm','rm','Liter og deciliter','Liter, deciliter og milliliter','form',
  [[G.rumfang,1,3,6],[M2.dlLiter,1,2,5],[M2.hRum,1,1,5],[M2.maalValg,2,3,4]],
  [[M2.dlLiter,1,3,6],[X.ml,1,1,5],[G.rumfang,3,3,5],[X.enhedVal,2,2,4]]);
side2('m2_tm','tm','Termometeret','Grader og temperatur','form',
  [[G.termometer,1,2,6],[M2.termHist,1,2,6],[M2.maalValg,1,1,4],[M2.hTemp,1,1,4]],
  [[M2.termHist,2,3,6],[G.termometer,3,3,5],[M2.hTemp,3,3,5],[M2.maalValg,2,3,4]]);
side2('m2_om','om','Omkreds','Omkreds','form',
  [[G.omkreds2,1,2,6],[M2.rektOmkreds,1,2,5],[V.omkreds,1,1,5],[M2.figTael,1,1,4]],
  [[M2.rektOmkreds,3,3,6],[G.omkreds2,3,3,5],[V.omkreds,2,2,5],[M2.hLaengde,2,3,4]]);
side2('m2_ar','ar','Areal','Areal','form',
  [[G.arealFig,1,2,6],[M2.rektAreal,1,2,6],[V.areal,1,1,5],[M2.gentagen,1,1,3]],
  [[M2.rektAreal,3,3,6],[G.arealFig,3,3,5],[V.areal,2,3,5],[X.kubik,1,1,4]]);
side2(null,'ml','Måle-historier','Måle-historier','form',
  [[M2.maalHist,1,3,6],[M2.termHist,1,1,5],[M2.cmm,1,1,5],[M2.dlLiter,1,1,4]],
  [[M2.maalHist,3,3,6],[M2.kgg,2,3,5],[M2.cmm,3,3,5],[M2.dlLiter,3,3,4]]);
/* ---- Del 9: Geometri og kort ---- */
side2('m2_vi','vi','Rette vinkler','Vinkler og drejninger','form',
  [[G.vinkler,1,2,6],[M2.vinkelBank,1,2,5],[X.vinkelSml,1,1,5],[G.figurer,1,1,4]],
  [[AV.omgang,1,3,6],[M2.vinkelBank,3,3,5],[X.vinkelSml,2,2,5],[G.vinkler,3,3,5]]);
side2('m2_fh','fh','Figurer og hjørner','Figurernes egenskaber','form',
  [[G.figurer,1,2,6],[M2.figTael,1,3,6],[M2.figBank,1,2,5],[M2.vinkelBank,1,1,3]],
  [[X.polygon,1,2,6],[X.firkant,1,1,5],[M2.figBank,3,3,5],[M2.figTael,3,3,5]]);
side2('m2_rf','rf','Rumlige figurer','Flader, kanter og hjørner','form',
  [[G.former3d,1,2,6],[M2.rumBank,1,2,6],[G.figurer,3,3,4],[V.kanterHjoerner,1,1,4]],
  [[G.former3d,3,3,5],[V.kanterHjoerner,1,2,5],[M2.rumBank,3,3,5],[X.udfold,1,1,5]]);
side2('m2_sy','sy','Spejling','Spejling og flytning','form',
  [[G.symmetri,1,2,6],[M2.spejlRaekke,1,3,6],[G.moenster,1,2,5],[G.udenfor,1,2,3]],
  [[G.symmetri,3,3,5],[M2.spejlRaekke,3,3,5],[X.flytning,1,1,6],[X.udfold,1,1,4]]);
side2(null,'kl','Byg med klodser','Klodsfigurer','form',
  [[X.klodsTael,1,1,6],[X.klodsByg,1,1,5],[X.klodsMatch,1,1,4],[M2.rumBank,1,1,5]],
  [[X.klodsSet,1,1,5],[X.klodsFarve,1,1,4],[X.kubik,1,1,5],[X.klodsTael,3,3,6]]);
side2(null,'mo','Mønstre','Talmønstre og regler','tal',
  [[G.moenster,1,3,6],[M2.springB,1,3,5],[G.udenfor,1,3,5],[G.raekker,1,2,4]],
  [[V.regel,1,2,6],[V.talmaskine,1,3,5],[M2.springA,2,3,5],[G.moenster,3,3,4]]);
side2(null,'kk','Hvor er den?','Kort og ruter','form',
  [[G.placering,1,2,6],[M2.kortRute,1,2,6],[G.udenfor,1,2,4],[G.symmetri,1,1,4]],
  [[M2.kortRute,3,3,6],[X.gitterRef,1,3,5],[X.kompas,1,3,5],[G.placering,3,3,4]]);
side2(null,'al','Repetition: figurer og rum','Algoritmer og talmaskiner','form',
  [[G.figurer,2,3,5],[G.former3d,2,3,5],[G.symmetri,2,3,5],[G.vinkler,1,2,5]],
  [[M2.algo,1,3,6],[M2.maskine,1,3,6],[V.talmaskine,1,3,5],[V.regel,2,3,4]]);
/* ---- Del 10: Penge, data og chance ---- */
side2('m2_pe','pe','Penge','Mønter og sedler','penge',
  [[G.taelPenge,1,2,6],[G.penge0,1,2,5],[M2.moenterKombi,1,2,5],[M2.moenterAntal,1,2,4]],
  [[G.taelPenge,3,3,6],[M2.moenterKombi,3,3,5],[M2.moenterAntal,3,3,5],[G.oere,1,1,5]]);
side2('m2_bp','bp','Byttepenge','Byttepenge og priser','penge',
  [[G.byttepenge,1,3,6],[G.raad,1,2,5],[M2.prisHist,1,2,5],[G.tilsammen,1,1,4]],
  [[G.byttepenge,3,3,5],[G.raad,3,3,5],[G.tilsammen,2,3,5],[M2.sparegris,2,3,5]]);
side2(null,'pq','Penge-historier','Penge og regning','penge',
  [[M2.prisHist,1,3,6],[M2.sparegris,1,2,5],[G.tilsammen,1,2,5],[V.styk,1,1,4]],
  [[M2.sparegris,3,3,5],[V.styk,1,2,5],[X.pengeGD,1,1,5],[G.tilsammen,3,3,5]]);
side2('m2_sd','sd','Søjlediagrammer','Søjlediagrammer og spørgsmål','data',
  [[G.diagram,1,2,6],[M2.tabelLaes,1,2,6],[G.flest,1,2,4],[G.taellestreger,1,1,4]],
  [[G.diagram,3,3,6],[M2.tabelFlere,1,3,6],[X.todelt,1,1,5],[M2.tabelLaes,3,3,4]]);
side2('m2_pt','pt','Billeddiagrammer','Billeddiagrammer','data',
  [[G.piktogram,1,2,6],[G.taellestreger,1,2,5],[M2.tabelLaes,1,1,5],[G.diagram,1,1,4]],
  [[G.piktogram,3,3,6],[X.todelt,1,1,5],[M2.tabelFlere,1,2,5],[G.taellestreger,3,3,4]]);
side2('m2_tb','tb','Tællestreger og tabeller','Skøn og tabeller','data',
  [[G.taellestreger,1,3,6],[M2.tabelLaes,1,3,6],[G.piktogram,1,1,4],[G.diagram,1,1,4]],
  [[AV.skoenAntal,1,3,6],[M2.tabelFlere,2,3,6],[G.taellestreger,3,3,4],[V.overslag,1,1,4]]);
side2('m2_ch','ch','Chance','Chance og muligheder','data',
  [[G.chance,1,2,6],[M2.chanceBank,1,2,6],[M2.lykkehjul,1,2,5],[G.kombinatorik,1,1,3]],
  [[X.chanceOrd,1,3,6],[M2.chanceBank,3,3,5],[M2.lykkehjul,3,3,5],[G.kombinatorik,1,3,5]]);
side2(null,'rp','Den store blandede side','Den store blandede side','auto',
  [[G.tekst2,2,2,4],[M2.t25,2,2,4],[M2.delTal,2,2,4],[M2.klokKvart,2,2,4],[G.taelPenge,2,2,4],[G.symmetri,2,2,4]],
  [[M2.hTrin,3,3,4],[M2.t2345,3,3,4],[G.varighed,3,3,4],[X.klodsTael,1,2,4],[M2.kortRute,3,3,4],[G.byttepenge,3,3,4]]);

TF.regHaefte(PB,PA,{sid:'mat',grade:2,old:'g2',id:'g2',prefix:'m2',title:'2. klasse',
  temaB:'Tal til 100, plus og minus, 2-, 5- og 10-tabellen, klokken, måling, figurer, penge og diagrammer',
  temaA:'Tal til 1.000, veksling, tabeller og rækker, brøker, klokken på 5 minutter, kort og ruter, data og chance'});
TF.MH[2]={B:PB,A:PA};
TF.M2G=M2;
})();

/* Tusindfryd: Natur/teknologi 2. klasse som års-hæfte (80 sider i hvert spor, Basis og Avanceret).
   10 dele á 8 sider: 1 Opdag · 2 Lær fagordene · 3 Øv · 4 Sortér og sammenlign · 5 Undersøg som en forsker ·
   6 Aflæs tabeller og målinger · 7 Hav det sjovt · 8 Skriv selv og repetition.
   Basis følger Fælles Mål for natur/teknologi efter 2. klasse; Avanceret er sværere (i stil med Australian Curriculum v9, Science Year 2).
   Opgavetyperne bygges af små tekstbanker pr. del og spor (se mkPool). Alt indhold er selvskrevet. */
(function(){
const TF=(typeof window!=='undefined'?window:globalThis).TF;
const {pick,sample,shuffle,q}=TF;
const named=(f,n)=>{Object.defineProperty(f,'name',{value:n});return f};
const em=e=>e?{bigEmoji:e}:{};
/* Vælg et emne på niveau L (ellers alle op til L), helst et der ikke er brugt på siden */
const choose=(items,L,seen)=>{const un=c=>seen?c.filter(i=>!seen.has(i.k)):c;
  let c=un(items.filter(i=>i.l===L));if(!c.length)c=un(items.filter(i=>i.l<=L));if(!c.length)c=un(items.filter(i=>i.l<=L+1));if(!c.length)c=un(items);if(!c.length)c=items.filter(i=>i.l<=L).length?items.filter(i=>i.l<=L):items;
  const it=pick(c);if(seen)seen.add(it.k);return it};
const mkq=(p,r,w,h,x,e)=>q.mc(p,r,w,Object.assign({hint:h,explain:x||''},em(e)));
/* Rækkerne i en bank skrives som tekst med | imellem felterne */
const cut=s=>s.split('|');

/* En pool = alle banker til én del i ét spor. raw: {f,t,s,g,c,x,b} */
const mkPool=(id,raw)=>{
  const P={id};
  /* f: fakta  "type+niveau|spørgsmål|rigtigt|forkert|forkert|forkert|ledetråd|forklaring|emoji"
     type: o = opdag/øv, f = forudsig, u = udstyr og forsøg, k = forklar */
  P.F=(raw.f||[]).map((s,i)=>{const a=cut(s);return {k:id+'f'+i,i,t:a[0][0],l:+a[0][1],p:a[1],r:a[2],w:[a[3],a[4],a[5]],h:a[6],x:a[7]||'',e:a[8]||''}});
  /* t: fagord  "niveau|ord|forklaring|ledetråd|ord,ord"  (sidste felt: andre fagord, der også kan passe, og som derfor ikke må være forkerte svar) */
  P.T=(raw.t||[]).map((s,i)=>{const a=cut(s);return {k:id+'t'+i,i,l:+a[0],o:a[1],d:a[2],h:a[3],ex:(a[4]||'').split(',')}});
  /* s: sandt/falsk  "niveau|udsagn|j eller n|ledetråd|forklaring|emoji" */
  P.S=(raw.s||[]).map((s,i)=>{const a=cut(s);return {k:id+'s'+i,i,l:+a[0],p:a[1],j:a[2]==='j',h:a[3],x:a[4]||'',e:a[5]||''}});
  /* g: gåder  "niveau|gåde|svar|forkert|forkert|forkert|ledetråd" */
  P.G=(raw.g||[]).map((s,i)=>{const a=cut(s);return {k:id+'g'+i,i,l:+a[0],p:a[1],r:a[2],w:[a[3],a[4],a[5]],h:a[6],x:a[7]||''}});
  /* c: sortering  {l,g:[[gruppe,beskrivelse,'ord,ord,ord,ord']]} */
  P.C=(raw.c||[]).map((c,i)=>({k:id+'c'+i,i,l:c.l,g:c.g.map(g=>[g[0],g[1],g[2].split(',')])}));
  /* b: tabeller  [niveau,titel,spm flest,spm færrest,spm værdi med {},rækker,enhed,'forskel'?]  række = [navn,tal,navnet i spørgsmålet?,navnet i regneopgaver?]. 'forskel' = tal, det ikke giver mening at lægge sammen (grader, puls, decibel, længder) */
  P.B=(raw.b||[]).map((b,i)=>({k:id+'b'+i,i,l:b[0],t:b[1],mx:b[2],mn:b[3],vq:b[4],rows:b[5],u:b[6]||'',d:b[7]==='forskel'}));
  /* x: tekst {h,r,qs:[…som f]} */
  P.X=raw.x?{h:raw.x.h,r:raw.x.r,e:raw.x.e||'',qs:raw.x.qs.map((s,i)=>{const a=cut(s);return {k:id+'x'+i,l:+a[0],p:a[1],r:a[2],w:[a[3],a[4],a[5]],h:a[6],x:a[7]||''}})}:null;
  return P;
};

/* ---------- Opgavetyper ---------- */
/* Fakta: tags = typebogstaver, half = 0/1 deler banken i to »opgavetyper« */
const fakta=(P,tags,half,nm)=>{const items=P.F.filter(i=>tags.includes(i.t)&&(half==null||i.i%2===half));
  const f=named((L,t,seen)=>{const i=choose(items,L,seen);return mkq(i.p,i.r,i.w,i.h,i.x,i.e)},nm||`fk_${P.id}_${tags}${half==null?'':half}`);
  f.pool=L=>items.filter(i=>i.l<=L).length;return f};
const ordForkl=(P,half)=>{const items=P.T.filter(i=>half==null||i.i%2===half);
  return named((L,t,seen)=>{const i=choose(items,L,seen);return mkq(`Hvad betyder ordet <b>${i.o}</b>?`,i.d,sample(P.T.filter(x=>x!==i&&!i.ex.includes(x.o)).map(x=>x.d),3),i.h,`${i.o}: ${i.d}.`)},`ofk_${P.id}${half==null?'':half}`)};
const forklOrd=(P,half)=>{const items=P.T.filter(i=>half==null||i.i%2===half);
  return named((L,t,seen)=>{const i=choose(items,L,seen);return mkq(`Hvilket ord passer? <b>»${i.d}«</b>`,i.o,sample(P.T.filter(x=>x!==i&&!i.ex.includes(x.o)).map(x=>x.o),3),i.h,`${i.o}: ${i.d}.`)},`fko_${P.id}${half==null?'':half}`)};
const sandFalsk=(P,half)=>{const items=P.S.filter(i=>half==null||i.i%2===half);
  return named((L,t,seen)=>{const i=choose(items,L,seen);return mkq(`<b>Sandt eller falsk?</b> ${i.p}`,i.j?'Sandt':'Falsk',[i.j?'Falsk':'Sandt'],i.h,i.x,i.e)},`sf_${P.id}${half==null?'':half}`)};
const gaade=(P,half)=>{const items=P.G.filter(i=>half==null||i.i%2===half);
  return named((L,t,seen)=>{const i=choose(items,L,seen);return mkq(`<b>Gæt gåden.</b> ${i.p}`,i.r,i.w,i.h,i.x||`Svaret er ${i.r}.`)},`gd_${P.id}${half==null?'':half}`)};
const sortHoer=P=>named((L,t,seen)=>{const c=pick(P.C.filter(x=>x.l<=L).length?P.C.filter(x=>x.l<=L):P.C);let g,it;for(let n=0;n<8;n++){g=pick(c.g);it=pick(g[2]);if(!seen||!seen.has('sh'+it))break}if(seen)seen.add('sh'+it);
  const o=c.g.filter(x=>x!==g).map(x=>x[0]);
  return mkq(`Hvor hører <b>${/ /.test(it)?'»'+it+'«':it}</b> til?`,g[0],o.length>3?sample(o,3):o,`Tænk på, hvad hver gruppe er: ${c.g.map(x=>`${x[0]} = ${x[1]}`).join('; ')}.`,`${it[0].toUpperCase()+it.slice(1)} hører til gruppen »${g[0]}«.`)},`sh_${P.id}`);
const sortUdenfor=P=>named((L,t,seen)=>{const c=pick(P.C.filter(x=>x.l<=L).length?P.C.filter(x=>x.l<=L):P.C);let g,other,it,three;for(let n=0;n<8;n++){g=pick(c.g.filter(x=>x[2].length>=3));other=pick(c.g.filter(x=>x!==g));it=pick(other[2]);three=sample(g[2],3);if(!seen||!seen.has('su'+it))break}if(seen)seen.add('su'+it);
  return mkq(`Tre af disse hører til gruppen <b>»${g[0]}«</b>. Hvilken hører <b>ikke</b> til?`,it,three,`Gruppen er: ${g[1]}. Tjek ordene ét ad gangen.`,`${it[0].toUpperCase()+it.slice(1)} hører til gruppen »${other[0]}«.`)},`su_${P.id}`);
/* Tabeller: søjler med tal. mode 'l' = aflæs (flest, færrest, værdi), 'r' = regn (forskel, sum, hvor mange flere) */
const tabHtml=b=>{const mx=Math.max(...b.rows.map(r=>r[1])),k=Math.min(18,Math.floor(150/mx*1)||1);
  return `<table class="tab" style="margin:.4em auto;border-collapse:collapse;text-align:left"><caption style="font-weight:700;padding:.2em">${b.t}</caption>${b.rows.map(r=>`<tr><td style="padding:.15em .6em;border-bottom:1px solid #ccc">${r[0]}</td><td style="padding:.15em .6em;border-bottom:1px solid #ccc"><span style="display:inline-block;height:.9em;width:${r[1]*k}px;max-width:150px;background:#7cc576;border-radius:3px"></span></td><td style="padding:.15em .6em;border-bottom:1px solid #ccc;font-weight:700">${r[1]}${b.u?' '+b.u:''}</td></tr>`).join('')}</table>`};
const numWrong=(v,n)=>{const c=[v+1,v-1,v+2,v-2,v+3,v+10,v-3].filter(x=>x>=0&&x!==v);return sample(c.slice(0,6),3)};
const tabel=(P,mode)=>named((L,t,seen)=>{const b=choose(P.B,L,seen),r=b.rows;let m;
  const tot=r.reduce((s,x)=>s+x[1],0);let pk=mode==='l'?pick([0,1,2,2]):b.d?3:pick([3,4,5]);if(pk===5&&tot>200)pk=4;
  const vis=tabHtml(b);
  if(pk===0){const mx=Math.max(...r.map(x=>x[1])),w=r.filter(x=>x[1]===mx);if(w.length===1)return Object.assign(mkq(b.mx,w[0][0],sample(r.filter(x=>x[1]!==mx).map(x=>x[0]),3),'Find den længste søjle og det største tal.','',''),{visual:vis})}
  if(pk===1){const mn=Math.min(...r.map(x=>x[1])),w=r.filter(x=>x[1]===mn);if(w.length===1)return Object.assign(mkq(b.mn,w[0][0],sample(r.filter(x=>x[1]!==mn).map(x=>x[0]),3),'Find den korteste søjle og det mindste tal.','',''),{visual:vis})}
  if(pk<=2){const x=pick(r);return Object.assign(mkq(b.vq.replace('{}',x[2]||x[0]),String(x[1]),numWrong(x[1]).map(String),`Find rækken med »${x[0]}«, og læs tallet i den.`,'',''),{visual:vis})}
  const two=sample(r,2),a=two[0],c=two[1],nv=x=>x[3]||x[0];if(pk===4&&a[1]+c[1]>300)pk=3;
  if(pk===3){const d=Math.abs(a[1]-c[1]);if(d>0)return Object.assign(mkq(`Hvad er forskellen mellem tallet for <b>${nv(a)}</b> og tallet for <b>${nv(c)}</b>?`,String(d),numWrong(d).map(String),'Læs begge tal. Træk det mindste fra det største.','',''),{visual:vis})}
  if(pk===4){const s=a[1]+c[1];return Object.assign(mkq(`Læg tallene for <b>${nv(a)}</b> og <b>${nv(c)}</b> sammen. Hvad får du?`,String(s),numWrong(s).map(String),'Læs begge tal i tabellen, og læg dem sammen.','',''),{visual:vis})}
  return Object.assign(mkq('Læg alle tallene i tabellen sammen. Hvad får du?',String(tot),numWrong(tot).map(String),'Læg tallene sammen ét ad gangen, fra toppen og ned.','',''),{visual:vis})},`tb_${P.id}${mode}`);
/* Tekst: hele tekstdelen med alle spørgsmål (læseskærm først) */
const tekst=P=>{const X=P.X,qs=()=>X.qs.map(x=>Object.assign(mkq(x.p,x.r,x.w,x.h,x.x,''),{reading:`<b>${X.h}</b><br>${X.r}`,rtype:'l',story:{part:P.id}}));
  const f=named((L,t,seen)=>pick(qs()),'tekst_'+P.id);f.chunk=L=>qs();return f};
/* Skriv selv */
const skriv=SK=>named((L,t,seen)=>{const s=SK,av=L>=3;
  return {kind:'skriv',prompt:`<b>Skriv selv.</b> ${s.p}`,answer:'(skriv selv)',min:av?20:10,checks:[...s.b,...(av?s.a:[]),'Jeg har læst min tekst højt for mig selv.'],
    hint:av?'Skriv mindst 20 ord. Gå tjeklisten igennem til sidst.':'Skriv mindst 10 ord. Gå tjeklisten igennem til sidst.',explain:''}},'skriv_'+SK.p);

const {PB,PA,side2,NT}=TF.dHaefte('n2',()=>null);
/* Én del: 8 sider. pb/pa = pools, ti = titler [8 par: Basis, Avanceret], ids = gamle Basis-id'er pr. side, sk = [skriv Basis, skriv Avanceret] */
const del=(c,skill,pb,pa,ti,ids,sk,p6)=>{const B6=p6||pb; /* p6: egen pool til side 6 i Basis */
  const B=pb,A=pa;
  const S=(i,bs,as)=>side2(ids[i]||null,c+(i+1),ti[i][0],ti[i][1],skill,bs,as);
  const sbk=skriv(sk[0]),sak=skriv(sk[1]);
  /* 1 Opdag */
  S(0,[[tekst(B),1,2,5],[fakta(B,'o',0),1,2,4],[sandFalsk(B,0),1,2,3]],[[tekst(A),3,3,5],[fakta(A,'o',0),3,3,4],[sandFalsk(A,0),3,3,3]]);
  /* 2 Lær fagordene */
  S(1,[[ordForkl(B,0),1,2,4],[forklOrd(B,0),1,2,4],[ordForkl(B,1),1,2,2],[forklOrd(B,1),1,2,2]],[[ordForkl(A,0),3,3,4],[forklOrd(A,0),3,3,4],[ordForkl(A,1),3,3,2],[forklOrd(A,1),3,3,2]]);
  /* 3 Øv */
  S(2,[[fakta(B,'o',1),1,2,5],[fakta(B,'o',0),1,2,4],[forklOrd(B),1,2,3]],[[fakta(A,'o',1),3,3,5],[fakta(A,'o',0),3,3,4],[ordForkl(A),3,3,3]]);
  /* 4 Sortér og sammenlign */
  S(3,[[sortHoer(B),1,2,5],[sortUdenfor(B),1,2,4],[fakta(B,'o',1),1,2,3]],[[sortHoer(A),3,3,5],[sortUdenfor(A),3,3,4],[fakta(A,'o',1),3,3,3]]);
  /* 5 Undersøg som en forsker */
  S(4,[[fakta(B,'f'),1,2,3],[fakta(B,'u'),1,2,3],[fakta(B,'k'),1,2,3],[fakta(B,'o',1),1,2,4]],[[fakta(A,'f'),3,3,3],[fakta(A,'u'),3,3,3],[fakta(A,'k'),3,3,3],[fakta(A,'o',1),3,3,4]]);
  /* 6 Aflæs */
  S(5,[[tabel(B6,'l'),1,2,5],[tabel(B6,'r'),1,2,4],p6?[fakta(B6,'o'),1,2,4]:[fakta(B,'o',0),1,2,3]],[[tabel(A,'l'),3,3,5],[tabel(A,'r'),3,3,4],[fakta(A,'o',0),3,3,3]]);
  /* 7 Hav det sjovt */
  S(6,[[gaade(B),1,2,4],[sandFalsk(B,1),1,2,4],[forklOrd(B,1),1,2,4]],[[gaade(A),3,3,4],[sandFalsk(A,1),3,3,4],[ordForkl(A,1),3,3,4]]);
  /* 8 Skriv selv og repetition */
  S(7,[[sbk,1,2,1,NT],[fakta(B,'o',1),1,2,4],[sortHoer(B),1,2,3],[tabel(B,'l'),1,2,3],[sandFalsk(B,1),1,2,3]],[[sak,3,3,1,NT],[fakta(A,'o',1),3,3,4],[sortHoer(A),3,3,3],[tabel(A,'l'),3,3,3],[sandFalsk(A,1),3,3,3]]);
};
/* ===== Del 1: Livets gang (Basis: livscyklus · Avanceret: vækst og forandring) ===== */
{const B=mkPool('a1B',{
f:['o1|Hvad starter en sommerfugls liv som?|Et æg|En puppe|En sommerfugl|Et frø|Sommerfuglen lægger noget lille og rundt på et blad.|Sommerfuglen lægger æg. Ud af ægget kommer en larve.|🦋',
'o1|Hvad kalder man det lille dyr, der kommer ud af sommerfuglens æg?|En larve|En haletudse|En puppe|En spire|Den spiser mange blade og bliver større og større.||🐛',
'o2|Hvad sker der med larven, før den bliver til en sommerfugl?|Den bliver til en puppe|Den bliver til et nyt æg|Den bliver til et frø|Den bliver til en fisk|Larven hviler og forandrer sig inde i en hård skal.',
'o2|Hvilken rækkefølge er rigtig for en sommerfugl?|Æg, larve, puppe, sommerfugl|Æg, puppe, larve, sommerfugl|Larve, æg, sommerfugl, puppe|Puppe, larve, æg, sommerfugl|Ægget er først, og sommerfuglen er sidst. Larven kommer før puppen.',
'o1|Hvad kalder man frøens unge i vandet?|En haletudse|En killing|En puppe|En hvalp|Den har en hale, som en fisk.||🐸',
'o1|Hvor lægger frøen sine æg?|I vandet|Oppe i et træ|Dybt nede i jorden|På en varm sten|Frøens unger skal bruge vand lige fra starten.',
'o2|Hvad bliver en haletudse til?|En frø|En fisk|En larve|En slange|Den får først ben, og så forsvinder halen.',
'o2|Hvad får haletudsen først, når den vokser?|Bagben|Vinger|Fjer|Skæl|Den skal bruge dem til at hoppe med.|Først kommer bagbenene, så forbenene.',
'o1|Hvad skal et frø have for at spire?|Vand og varme|Sand og tørre sten|Sne og is|Lyd og musik|Tænk på, hvad du hælder på en plante i vindueskarmen.',
'o1|Hvad sidder i jorden og suger vand op til planten?|Roden|Blomsten|Bladet|Frøet|Det er den del, der sidder nederst på planten.',
'o2|Hvad laver en blomst, så der kan komme nye planter?|Frø|Rødder|Æg|Sne|Man kan lægge dem i jorden i foråret.',
'o2|Hvad sker der, når et frø spirer?|Der kommer en rod og et skud|Frøet bliver til en stor sten|Frøet bliver til et lille dyr|Frøet bliver til noget vand|Tænk på et billede af en bønne, der spirer i et glas.',
'o1|Hvad spiser en stor frø?|Insekter|Sten og sand|Mælk|Græs|Den fanger små dyr med sin lange tunge.||🐸',
'o2|Hvad gør en voksen sommerfugl, så der kommer nye sommerfugle?|Den lægger nye æg|Den bliver til en puppe|Den bliver til en larve|Den bliver til et frø|Livet går rundt i en ring.',
'f1|Forudsig: Du lægger en bønne i våd jord i et lyst vindue. Hvad sker der efter nogle dage?|Bønnen begynder at spire|Bønnen bliver til en sten|Bønnen bliver til sand|Bønnen forsvinder helt|Tænk på, hvad frøet får: vand, jord og varme.',
'f1|Forudsig: Du lægger en bønne på et stykke tørt papir. Hvad sker der?|Den spirer ikke|Den bliver en stor plante|Den bliver til en blomst|Den begynder at vokse|Hvad er det, bønnen mangler?',
'f2|Forudsig: En larve får masser af friske blade at spise. Hvad sker der med larven?|Den vokser og bliver stor|Den bliver mindre og mindre|Den bliver til et frø|Den bliver til en haletudse|Mad giver kræfter til at vokse.',
'u1|Du vil se en bønne spire. Hvad skal du bruge sammen med en voksen?|En bønne, vat og vand|En bønne, salt og sten|En bønne og et tørt stykke ost|En bønne og en tom skål|Frøet skal have noget blødt at ligge i og noget at drikke.',
'u1|Hvor skal glasset med bønnen stå, så bønnen kan spire?|På en lys vindueskarm|Inde i en kold fryser|Ude i hård frost|På bunden af en spand vand|Den skal stå lunt, og den nye spire skal have lys.',
'u2|Hvad gør du hver dag, mens bønnen spirer?|Kigger og tegner, hvad der sker|Putter den ind i køleskabet|Gemmer den i en lukket skuffe|Hælder saft på den hver dag|En forsker skriver og tegner det, hun ser.',
'k1|Hvorfor skal bønnen have vand for at spire?|Frøet skal have vand for at vågne|Frøet skal være helt tørt for at vågne|Frøet kan ikke lide vand eller jord|Vand gør frøet til en lille sten|Tænk på, hvad du selv skal have, når du er tørstig.',
'k2|Hvorfor vokser larven hurtigt?|Den spiser mange blade|Den sover hele dagen|Den gemmer sig i en sten|Den drikker kun saft|Mad giver kræfter og gør kroppen større.',
'k2|Hvorfor er puppen vigtig for sommerfuglen?|Her bliver larven til en sommerfugl|Her lægger larven mange æg|Her lærer larven at svømme rundt|Her bliver larven til et frø|Puppen er et hvilested, hvor der sker noget stort.'],
t:['1|spire|lille ny plante, der er kommet op af et frø|Tænk på, hvad der sker med en bønne i vådt vat.','1|larve|lille, blødt dyr, der kommer ud af en sommerfugls æg|Den spiser mange blade.','2|puppe|hvilested, hvor larven bliver til en sommerfugl|Larven er pakket ind og hviler.','2|haletudse|frøens unge, der lever i vandet|Den har hale og tager svømmetag.','1|rod|den del af planten, der sidder i jorden|Den suger vand op.','1|blomst|den del af planten, der laver frø|Bierne elsker at besøge den.','2|livscyklus|rækken af ændringer fra æg eller frø og rundt igen|Livet går rundt i en ring.','2|forvandling|når et dyr bliver helt anderledes, mens det vokser|Larven bliver til noget helt andet.'],
s:['1|En sommerfugl begynder som et æg.|j|Hvad lægger sommerfuglen på et blad?|Sommerfuglen lægger æg, og ud af ægget kommer en larve.|🦋','1|En haletudse har ben og kan hoppe på land.|n|En haletudse bor i vandet og har en hale.|Haletudsen får først ben senere.','2|Et frø kan blive til en ny plante.|j|Tænk på en bønne i en urtepotte.|','2|Larven bliver til en puppe, og så bliver puppen til en sommerfugl.|j|Husk rækkefølgen: æg, larve, puppe, sommerfugl.','1|Roden sidder øverst på planten.|n|Hvor sidder rødderne på et træ?|Roden sidder nede i jorden.','1|Frøen lægger sine æg i vandet.|j|Tænk på, hvor haletudserne bor.|','2|En sommerfugl er først en puppe og så en larve.|n|Hvad kommer der ud af ægget?|Larven kommer før puppen.','2|Når et frø spirer, kommer der en rod og et skud.|j|Spiren vokser både nedad og opad.|'],
g:['1|Jeg er lille og rund. Jeg bliver lagt på et blad, og jeg bliver til en larve. Hvad er jeg?|Et sommerfugleæg|Et frø|En lille sten|En bold|Larven kommer ud af mig.','1|Jeg har en hale og bor i vandet. Jeg bliver til en frø. Hvad er jeg?|En haletudse|En lille sæl|En fisk|En puppe|Jeg er frøens unge.','2|Jeg sidder i jorden og drikker vand til planten. Hvad er jeg?|Roden|Bladet|Blomsten|Stænglen|Jeg sidder nederst.','2|Jeg er pakket ind og hviler, mens jeg forvandler mig til en sommerfugl. Hvad er jeg?|En puppe|En larve|En haletudse|Et æg|Jeg kommer efter larven.','1|Jeg er lille og grøn og kommer op af jorden. Jeg er et frø, der er vågnet. Hvad er jeg?|En spire|En sten|En larve|En bi|Jeg er begyndelsen til en ny plante.'],
c:[{l:1,g:[['Sommerfugl','ord om sommerfuglens liv','larve,puppe,vinger,følehorn'],['Frøen (dyret)','ord om frøens liv','haletudse,kvække,frøæg,springe']]},{l:2,g:[['Planter','ting, der vokser op af et frø','solsikke,ært,radise,græskar'],['Dyr','levende væsner, der spiser og kan bevæge sig','høne,sommerfugl,tudse,krokodille']]}],
b:[[1,'Frø der spirede (ud af 10)','Hvilket frø spirede der flest af?','Hvilket frø spirede der færrest af?','Hvor mange {}-frø spirede?',[['bønne',8],['ært',6],['solsikke',9],['radise',7]]],[2,'Bønnen vokser','Hvilken dag er bønnen højest?','Hvilken dag er bønnen lavest?','Hvor høj er bønnen på {}?',[['dag 1',2],['dag 3',4],['dag 5',7],['dag 7',11]],'cm','forskel'],[2,'Sommerfugle i haven','Hvilken dag så Selma flest sommerfugle?','Hvilken dag så Selma færrest sommerfugle?','Hvor mange sommerfugle så Selma {}?',[['mandag',3],['tirsdag',5],['onsdag',2],['torsdag',6],['fredag',4]]]],
x:{h:'Fra frø til blomst',r:'Mille har lagt et frø i en potte. Hver dag giver hun det lidt vand. Efter en uge kommer der en lille spire op af jorden. Spiren har en rod, der vokser ned i jorden. Snart får planten blade, og efter nogle måneder kommer der en gul blomst. Når blomsten er blevet gammel, kommer der nye frø i den.',qs:['1|Hvad gav Mille frøet hver dag?|Vand|Mælk|Saft|Sand|Hun hældte det i potten.','1|Hvad kom op af jorden efter en uge?|En spire|En larve|En sten|En fugl|Læs sætningen om ugen igen.','1|Hvor vokser roden hen?|Ned i jorden|Op i luften|Ind i blomsten|Ud i vandet|Hvor sidder rødder?','2|Hvilken farve fik blomsten?|Gul|Rød|Blå|Hvid|Find ordet blomst i teksten.','2|Hvad kommer der i den gamle blomst?|Nye frø|Nye rødder|Nye larver|Nye sten|Tænk på, hvordan livet går rundt.']}});
const A=mkPool('a1A',{
f:['o3|Hvad er en hønes livscyklus?|Æg, kylling, høne|Æg, larve, høne|Kylling, æg, larve|Høne, puppe, kylling|En høne starter ikke som en larve.|Hønen lægger et æg, og ud af ægget kommer en kylling, der bliver en høne.|🐔',
'o3|Hvor lang tid tager det omtrent, før et hønseæg klækker, når hønen ruger på det?|Tre uger|Tre dage|Tre måneder|Tre år|Tænk på, at det er mere end 14 dage og under to måneder.|Det tager omkring 21 dage.',
'o3|Hvilket dyr har en livscyklus med æg, larve, puppe og voksen?|En bi|En høne|En hund|En kat|Det er et insekt, der laver honning.',
'o3|Hvad er forskellen på en larve og en voksen sommerfugl?|Larven har ikke vinger, men sommerfuglen har|Larven kan flyve, men sommerfuglen kan ikke|Larven har store vinger, og sommerfuglen har små|Larven har ingen mund, og sommerfuglen har to|Tænk på, hvordan larven bevæger sig.',
'o3|Et menneske får først mælketænder og senere nye tænder. Hvad er det et eksempel på?|At kroppen forandrer sig, mens man vokser|At man bliver mindre og mindre, når man bliver gammel|At tænderne er et frø|At tænderne bliver til æg|Tænk på hvad der sker, når man bliver større.',
'o3|Et egetræ starter som et frø. Hvad hedder frøet?|Et agern|Et æg|En kogle|En ært|Egetræets frugt kan man finde i skoven om efteråret.',
'o3|Hvordan kan man se, hvor gammelt et træ er, når det er fældet?|Ved at tælle årringene i stammen|Ved at måle bladene|Ved at veje roden og stammen|Ved at lugte til barken|Se på cirklerne, der sidder inde i stammen.',
'o3|En solsikke var 20 cm høj i uge 1 og 35 cm i uge 2. Hvor meget voksede den?|15 cm|10 cm|55 cm|20 cm|Find forskellen på de to målinger.',
'o3|Hvad er et pattedyrs unge afhængig af i starten?|Mælk fra moren|Blade fra et træ|Sand fra stranden|Frø fra en blomst|Moren giver ungerne noget at drikke.',
'o3|Hvorfor ligner en larve ikke sin mor?|Den forandrer sig meget, mens den vokser|Den er en helt anden slags dyr|Den får aldrig nye ben eller hoved|Den bliver aldrig voksen|Larven går gennem flere stadier.',
'f3|Forudsig: To ens bønner står i samme jord. Den ene står lyst, den anden i et mørkt skab. Hvad sker der efter en uge?|Den i mørket er bleg og lang|Begge er ens|Den i mørket er den kraftigste|Den i lyset dør først|Planter vil gerne have lys, men prøv at forestille dig mørket.',
'f3|Forudsig: Du vander den ene plante hver dag og den anden slet ikke. Hvad sker der?|Den uden vand visner|Begge vokser lige meget|Den uden vand vokser hurtigst|Den med vand visner først|Planter har brug for vand for at leve.',
'f3|Forudsig: En larve får ikke noget at spise i flere dage. Hvad sker der?|Den vokser ikke, og den bliver svag|Den bliver til en sommerfugl med det samme|Den bliver hurtigt dobbelt så stor|Den bliver til et æg|Mad giver energi til at vokse.',
'u3|Du vil måle, hvor meget en bønneplante vokser. Hvad skal du bruge?|En lineal og en tabel|Et ur og en stor pose|En vægt og en spand|En saks og et lim|Planten måles i centimeter.',
'u3|Hvor ofte bør du måle planten for at se, hvor hurtigt den vokser?|Hver dag på samme tid|Kun én gang i et helt år|Kun når det regner|Aldrig, bare gæt|En fair test måler på samme måde hver gang.',
'u3|Du vil teste, om lys betyder noget for en plante. Hvad skal være ens i begge potter?|Jord, vand og slags frø|Lyset|Stedet med mest sol|Planternes størrelse til sidst|Kun én ting må være forskellig.',
'k3|Hvorfor vokser en plante hurtigere, når det er varmt?|Varmen hjælper planten i gang|Varmen gør planten kold|Varmen tørrer rødderne ud med det samme|Varmen gør bladene til frø|Hvornår vokser græsset mest: om sommeren eller om vinteren?',
'k3|Hvorfor bliver en haletudse til en frø?|Det hører med til dens livscyklus|Den bliver kold og skifter dyr|Den spiser frøet af planter|Den vil gerne have mange ben|Alle frøer gør det samme.',
'k3|Hvorfor har en puppe ikke brug for mad?|Kroppen forandrer sig, og den hviler|Den kan spise gennem skallen|Den har spist hele livet|Puppen er et lille æg, som bliver koldt|Hvad foregår der inde i puppen?'],
t:['3|livscyklus|rækken af stadier fra æg eller frø til voksen og videre til nye æg|Tænk på, hvordan livet går rundt.','3|vækst|at blive større og tungere over tid|Man måler det med en lineal eller en vægt.','3|forplantning|når planter og dyr får nye unger eller frø|Det er sådan, at livet fortsætter.','3|forvandling|når et dyr går fra larve til helt anderledes voksen|Kroppen skifter form flere gange.','3|bestøvning|når støv fra en blomst flyttes til en anden, så der kan komme frø|Bier og sommerfugle hjælper til.','3|yngel|små fisk, der lige er kommet ud af æggene|De er meget små og bor i vandet.','3|frugt|den del af planten, som har frøene inde i sig|Æbler og bær hører til dem.','3|stadie|et trin i et dyrs eller en plantes liv|Der er fire trin for en sommerfugl.'],
s:['3|Alle dyr får unger, der ligner dem fra første dag.|n|Tænk på en larve og en sommerfugl.|Nogle dyr forandrer sig meget.','3|Et agern kan blive til et stort egetræ.|j|Tænk på, hvor eg vokser fra.|','3|En sommerfugl har fire stadier i sit liv.|j|Æg, larve, puppe og voksen.|','3|Bier bestøver blomster, når de samler nektar.|j|Hvad fører de rundt med på kroppen?|','3|En killing kommer ud af et æg, ligesom en kylling.|n|Hvor vokser killinger, før de bliver født?|En killing vokser inde i moren.','3|Vækst er, at man bliver større over tid.|j|Tænk på dig selv fra baby til nu.|','3|En haletudse bliver til en fisk.|n|Hvad bliver haletudser til?|Den bliver til en frø.','3|En plante uden lys og vand vokser lige så godt som en med.|n|Hvad har planten brug for?|Planten har brug for lys og vand.'],
g:['3|Jeg bliver lagt i en rede, og jeg bliver til en kylling. Hvad er jeg?|Et æg|En puppe|Et frø|En larve|Jeg er rund og har en skal.','3|Jeg er en helt ung fisk. Jeg er meget lille, og jeg kommer ud af et æg i vandet. Hvad er jeg?|Yngel|Kylling|Puppe|Killing|Jeg er ung og lever i vand.','3|Jeg er et insekt, men jeg ligner ikke min mor. Jeg har mange ben og spiser blade. Hvad er jeg?|En larve|En bi|Et æg|En sommerfugl|Jeg skal blive til en sommerfugl.','3|Jeg sidder inde i et æble, og man kan lægge mig i jorden. Hvad er jeg?|Et frø|En rod|Et blad|En larve|Jeg kan blive til et træ.'],
c:[{l:3,g:[['Æg','ting, der begynder som et æg','høne,tudse,sommerfugl,krokodille'],['Plantefrø','ting, der begynder som et frø i jorden','bønne,solsikke,eg,ært']]},{l:3,g:[['Larve','ting, man kan se på larven','mange ben,tygger blade,ingen vinger'],['Sommerfugl','ting, man kan se på sommerfuglen','har vinger,drikker nektar,kan flyve']]}],
b:[[3,'Solsikkens højde','Hvilken uge er solsikken højest?','Hvilken uge er solsikken lavest?','Hvor høj er solsikken {}?',[['uge 1',12],['uge 2',27],['uge 3',48],['uge 4',75],['uge 5',110]],'cm','forskel'],[3,'Haletudser i dammen','Hvilken måned var der flest haletudser?','Hvilken måned var der færrest haletudser?','Hvor mange haletudser var der i {}?',[['marts',40],['april',85],['maj',60],['juni',30]]],[3,'Kyllinger på gården','Hvilket år blev der flest kyllinger?','Hvilket år blev der færrest kyllinger?','Hvor mange kyllinger blev der i {}?',[['2021',24],['2022',31],['2023',18],['2024',27]]]],
x:{h:'Fra æg til høne',r:'Hønen lægger et æg. Hvis hønen ruger på ægget i cirka tre uger, klækker en kylling. Kyllingen er dækket af bløde dun, og den kan gå med det samme. Efter nogle uger vokser fjerene frem, og efter fem måneder er kyllingen en voksen høne. Hanen og hønen kan så få nye unger. Sådan går livet rundt i en livscyklus.',qs:['3|Hvor lang tid ruger hønen på ægget?|Cirka tre uger|Cirka tre dage|Cirka tre måneder|Cirka tre år|Find ordet ruger i teksten.','3|Hvad dækker kyllingen, når den kommer ud?|Bløde dun|Hårde skæl|Tykke fjer|Lang pels|Læs sætningen om kyllingen igen.','3|Hvornår er kyllingen en voksen høne?|Efter fem måneder|Efter fem uger og to dage|Efter fem uger|Efter fem år|Læs, hvad der sker efter nogle uger.','3|Hvad kan den voksne høne og hane få?|Nye unger|Nye skæl|Nye pelse|Nye rødder|Tænk på, hvordan livet går rundt.','3|Hvad kalder man rækken af stadier fra æg til høne og videre?|En livscyklus|En vækstplan|En lang rod|En puppe|Læs den sidste sætning i teksten.']}});
del('a','ndyr',B,A,[['Opdag: Fra frø til blomst','Opdag: Livet vokser og forandrer sig'],['Fagord: livets gang','Fagord: vækst og forandring'],['Livets kredsløb','Livscyklusser: høne, bi og menneske'],['Sortér: sommerfugl og frø','Sortér og sammenlign livscyklusser'],['Undersøg som en forsker: Bønnen spirer','Undersøg som en forsker: Hvad får planten til at vokse?'],['Aflæs: Bønnen vokser','Aflæs: Vækst i tabeller'],['Hav det sjovt: Gåder om liv','Hav det sjovt: Gåder om liv og vækst'],['Skriv selv: Mit dyr forandrer sig','Skriv selv: Forandring og vækst']],[null,null,'n2_lc',null,null,null,null,null],
[{p:'Skriv om en sommerfugl eller en frø. Hvordan ser dyret ud, når det er lille, og når det er stort?',b:['Jeg har skrevet mindst to ting om, hvordan dyret forandrer sig.','Hver sætning starter med stort bogstav og slutter med punktum.']},{p:'Skriv om et dyr eller en plante, der forandrer sig, mens den vokser. Brug mindst tre fagord, fx larve, puppe eller livscyklus.',b:['Jeg har skrevet, hvad der sker først, og hvad der sker bagefter.','Hver sætning starter med stort bogstav og slutter med punktum.'],a:['Jeg har brugt mindst tre fagord fra denne del.','Jeg har forklaret, hvorfor forandringen sker.']}]);}
/* ===== Del 10: Rummet og verdenshjørner (Basis) · Jorden i rummet (Avanceret) ===== */
{const B=mkPool('j10B',{
f:['o1|Hvad er Solen?|En stjerne|En planet|En måne|En stor sky|Den lyser og varmer.|Solen er en stjerne.|☀️',
'o1|Hvad kredser om Solen?|Planeterne|Skyerne på himlen|Fuglene|Bølgerne|Jorden er en af dem.',
'o2|Hvor mange planeter er der i vores solsystem?|Otte|Tre|Tolv|Tyve|Tæl: Merkur, Venus, Jorden, Mars og så videre.',
'o2|Hvilken planet bor vi på?|Jorden|Mars|Venus|Jupiter|Du står på den lige nu.||🌍',
'o1|Hvad kredser om Jorden?|Månen|Solen|Mars|En sky|Den lyser om natten.||🌙',
'o1|Hvornår er det dag?|Når vores side af Jorden vender mod Solen|Når Månen vender hele dagen mod os|Når Jorden står helt stille|Når det regner meget|Solen lyser på os.',
'o2|Hvorfor bliver det nat?|Jorden drejer, så vi vender væk fra Solen|Solen slukkes af en stor sky|Månen stiller sig foran Solen hver aften|Skyerne dækker hele himlen|Jorden drejer rundt.',
'o2|Hvor lang tid tager det for Jorden at dreje én gang rundt?|Et døgn|En uge|En måned|Et år|Det er dag og nat tilsammen.',
'o1|Hvad ser man på himlen om natten?|Stjerner og Månen|Solen|Regnbuer og tordenskyer|Højhuse|Det er mørkt, og der er små lys.',
'o1|Hvilken retning står Solen op i?|Øst|Vest|Nord|Syd|Om morgenen står den lavt i denne retning.',
'o2|Hvilken retning går Solen ned i?|Vest|Øst|Nord|Syd|Det er om aftenen.',
'o2|Hvilke fire verdenshjørner findes der?|Nord, øst, syd og vest|Op, ned, frem og tilbage|Rød, grøn, blå og gul|Nu, snart, senere og aldrig|Man finder dem på et kompas.||🧭',
'o1|Hvad viser et kompas?|Hvor nord er|Hvad klokken er|Hvor varmt det er|Hvor tung man er|Nålen drejer sig.',
'o1|Hvilken planet er størst?|Jupiter|Merkur|Mars og Venus|Jorden|Den er kæmpestor og har en rød plet.',
'o2|Hvad er en stjerne?|En stor, lysende gaskugle|En lille grå sten i rummet|En kold planet uden lys|En måne, der kredser om Jorden|Solen er en af dem.',
'o2|Hvor lang tid tager det Månen at gå en tur om Jorden?|Cirka en måned|Cirka en dag|Cirka et år|Cirka en time og et kvarter|Tænk på et tidsrum, der minder om ordet måne.',
'f1|Forudsig: Du står i solen om morgenen med ryggen mod Solen. Hvor falder din skygge?|Foran dig|Bag dig|Op i luften|Ind i jorden|Skyggen falder væk fra lyset.',
'f1|Forudsig: Du ser på Månen i tre uger. Hvad sker der?|Den ændrer form|Den bliver til Solen|Den forsvinder for altid|Den bliver rød hver nat|Månen ser forskellig ud fra dag til dag.',
'f2|Forudsig: Du drejer en globus, mens en lommelygte lyser på den. Hvad sker der?|Der bliver skiftevis dag og nat|Det bliver altid dag på hele bolden|Det bliver altid nat overalt|Intet sker overhovedet|Lyset rammer kun den ene side.',
'u1|Du vil finde nord med et kompas. Hvad gør du?|Holder kompasset fladt og venter på nålen|Ryster det og løber den vej, du selv vil|Holder det på hovedet og kigger|Smider det ned i vand og venter|Nålen peger mod nord.',
'u1|Hvad bruger du til at vise Solen og Jorden sammen med en voksen?|En lampe og en bold|En magnet, et søm og en snor|En stol og en tyk bog|En sten og en saks|Lampen er Solen, bolden er Jorden.',
'u2|Hvad kan du skrive ned for at følge Månen?|Hvordan den ser ud hver aften|Hvad du spiste til aftensmad|Hvor høj du er i dag|Hvilke sko du har på|En forsker tegner det, hun ser.',
'k1|Hvorfor er det mørkt om natten?|Vi vender væk fra Solen|Solen er gået ud for i dag|Månen er kold og hvid|Stjernerne slukker ét efter ét|Jorden drejer.',
'k2|Hvorfor ser Månen ud til at ændre form?|Vi ser forskellige dele af den oplyste side|Månen bliver mindre og vokser så langsomt igen|Skyerne skjuler en del af den|Månen skifter farve hver nat|Solen lyser på den fra forskellige sider.',
'k2|Hvorfor er planeterne ikke stjerner?|De lyser ikke selv|De er for store|De er for gamle og små|De er for varme|Hvem lyser selv?'],
t:['1|planet|stor klode, der kredser om en stjerne|Jorden er en.','1|måne|klode, der kredser om en planet|Vores lyser om natten.','2|solsystem|Solen og alt det, der kredser om den|Planeterne hører til det.','2|døgn|tid fra en solopgang til den næste|Det er 24 timer.','1|kompas|instrument, der viser, hvor nord er|Nålen peger.','1|stjerne|stor lysende gaskugle i rummet|Solen er en af dem.','2|kredse|at gå en rundtur om noget igen og igen|Jorden gør det om Solen.','2|verdenshjørne|en af retningerne nord, øst, syd og vest|Man finder dem på et kompas.'],
s:['1|Solen er en stjerne.|j|Hvad lyser og varmer?|','1|Månen er en planet.|n|Hvad kredser Månen om?|Månen kredser om Jorden.','2|Jorden drejer rundt og giver dag og nat.|j|Tænk på en globus.|','2|Solen går op i vest.|n|Hvor står den op?|Solen står op i øst.','1|Et kompas viser, hvor nord er.|j|Hvad peger nålen på?|','1|Planeter kredser om Solen.|j|Tænk på solsystemet.|','2|Der er ni verdenshjørner.|n|Tæl dem på et kompas.|Der er fire hovedhjørner.','2|Månen lyser selv.|n|Hvem lyser selv?|Månen kaster Solens lys tilbage.'],
g:['1|Jeg er en stor, gul stjerne og giver lys og varme. Hvad er jeg?|Solen|Månen|Jorden|Mars|Jorden kredser om mig.','1|Jeg kredser om Jorden og lyser om natten, men får mit lys fra Solen. Hvad er jeg?|Månen|Solen|Mars|En lampe|Nogle gange er jeg rund, og andre gange er jeg smal.','2|Jeg peger mod nord. Hvad er jeg?|Et kompas|Et ur|En lineal|En vægt|Man tager mig med på vandretur.','2|Jeg er den planet, vi bor på. Hvad er jeg?|Jorden|Mars|Venus|Saturn|Her er der liv.','1|Jeg har ringe om mig og er en planet. Hvad er jeg?|Saturn|Jorden|Månen|Solen|Mine ringe er af is og sten.'],
c:[{l:1,g:[['Dag','ting, man ser om dagen','Solen,blå himmel,solskin,regnbue'],['Nat','ting, man ser om natten','fuldmåne,stjerner,mørke,stjerneskud']]},{l:2,g:[['Nord og syd','ting, der hører til nord og syd (op og ned på kortet)','nordpolen,sydpolen,middagssolen,Nordstjernen'],['Øst og vest','ting, der hører til øst og vest (Solen tidligt og sent på dagen)','solopgang,solnedgang,morgensolen,aftensolen']]}],
b:[[1,'Børnenes yndlingsplanet','Hvilken planet kan flest børn bedst lide?','Hvilken planet kan færrest børn bedst lide?','Hvor mange børn kan bedst lide {}?',[['Jorden',6],['Mars',9],['Saturn',11],['Jupiter',4]]],[2,'Dagslys i året','Hvilken af månederne i tabellen har den længste dag?','Hvilken af månederne i tabellen har den korteste dag?','Hvor mange timer lys er der i {}?',[['december',7],['marts',12],['juni',17],['september',13]],'timer','forskel'],[2,'Kompasset i skolegården','Hvilken retning pegede flest børn i?','Hvilken retning pegede færrest børn i?','Hvor mange børn pegede mod {}?',[['nord',5],['øst',8],['syd',6],['vest',4]]]],
x:{h:'Natten og dagen',r:'Mia sidder i haven om aftenen. Solen går ned i vest, og himlen bliver mørk. Mia kan se Månen og mange stjerner. Hendes far siger, at Jorden drejer rundt. Når Danmark vender væk fra Solen, er det nat. Om morgenen står Solen op i øst.',qs:['1|Hvor sidder Mia?|I haven|På en bakke|I skolen|På stranden|Læs første sætning.','1|Hvor går Solen ned?|I vest|I øst|I nord|I syd|Læs anden sætning.','1|Hvad kan Mia se på himlen?|Månen og stjerner|Solen og skyer|En regnbue og skyer|Et fly|Læs tredje sætning.','2|Hvad drejer rundt, ifølge faren?|Jorden|Månen|Solen|Stjernerne|Læs fjerde sætning.','2|Hvor står Solen op om morgenen?|I øst|I vest|I nord|I syd|Læs den sidste sætning.']}});
const A=mkPool('j10A',{
f:['o3|Hvor lang tid tager det Jorden at gå én gang rundt om Solen?|Et år|Et døgn|En måned|En uge|Det er længere end en årstid.',
'o3|Hvad kalder man Jordens drejning om sig selv?|Rotation|Bane|Månefase|Årstid|Ordet minder om at rotere.',
'o3|Hvad giver dag og nat?|Jordens rotation|Månens bane om Jorden|Den stærke vind på himlen|Skyernes flytning|Hvad drejer rundt om sig selv?',
'o3|Hvorfor er det sommer i Danmark i juni?|Jorden hælder, så Solen står højt|Jorden er tættest på Solen|Månen er helt tæt på Jorden|Der er flere skyer på himlen|Tænk på, hvordan Jorden hælder.',
'o3|Hvornår står Solen højest på himlen i Danmark?|Midt på dagen om sommeren|Om morgenen om vinteren|Om natten midt i vinteren|Om aftenen om vinteren|Tænk på den længste dag.',
'o3|Hvad sker der med skyggens længde, når Solen står højere?|Den bliver kortere|Den bliver længere|Den forsvinder for altid|Den bliver rød|Prøv med en lommelygte over en pind.',
'o3|Hvad kalder man de forskellige former, Månen ser ud som?|Månefaser|Planeter og stjerner|Skyer|Årstider|Fuldmåne og nymåne hører til dem.',
'o3|Hvor lang tid tager det cirka at gå gennem alle månefaser?|Omkring en måned|Omkring en dag og en nat|Omkring et år|Omkring en uge|Det er omtrent som en kalendermåned.',
'o3|Hvad er et himmellegeme?|Noget i rummet, fx en planet eller en stjerne|Noget i skoven, fx et dyr eller et træ|Noget i havet, fx en fisk eller et skib|Noget i huset, fx en stol eller et bord|Tænk på, hvad der er på himlen.',
'o3|Hvilken retning går Solen op i set fra Danmark?|Øst|Vest|Nord|Syd|Om morgenen står den lavt i denne retning.',
'f3|Forudsig: Du måler en skygge kl. 9, kl. 12 og kl. 15. Hvornår er den kortest?|Kl. 12|Kl. 9|Kl. 15|De er lige lange|Solen står højest midt på dagen.',
'f3|Forudsig: Du lyser med en lommelygte på en bold i et mørkt rum og drejer bolden. Hvad sker der?|Lyset rammer forskellige steder skiftevis|Hele bolden er altid oplyst|Hele bolden er altid helt mørk|Lyset forsvinder lige med det samme|Lyset lyser kun på den ene halvdel.',
'f3|Forudsig: Du tegner Månen hver aften i to uger. Hvad ser du?|Den ændrer sig fra dag til dag|Den ser altid ens ud hver nat|Den forsvinder for altid efter en uge|Den får ringe om natten|Månefaserne skifter.',
'u3|Hvad skal du bruge for at måle en skygges længde?|En lineal eller et målebånd|Et termometer eller et ur|En vægt og en skål|Et ur alene uden tal|Længde måles i centimeter.',
'u3|Hvordan kan du vise, hvorfor der er dag og nat?|Bruge en lampe og en globus, der drejer|Bruge en ske og en kop|Bruge en saks og en kniv|Bruge et ur og en kalender på væggen|Lampen er Solen.',
'u3|Hvad skal være ens, når du måler skyggen flere gange i løbet af dagen?|Pinden og stedet|Tidspunktet|Skyggens længde|Solens placering|Kun tiden må ændre sig.',
'k3|Hvorfor skifter årstiderne?|Jorden hælder, mens den går rundt om Solen|Solen flytter sig frem og tilbage|Månen skubber til Jorden hver dag|Skyerne ændrer sig hele tiden|Jorden går rundt om Solen på et år.',
'k3|Hvorfor er skyggen længst om morgenen?|Solen står lavt|Solen er tættere på|Solen er varm|Månen skinner|Står Solen lavt eller højt?',
'k3|Hvorfor ændrer Månens udseende sig?|Vi ser forskellige dele af den oplyste side|Månen bliver større og mindre, når det er koldt|Skyerne dækker den helt hver nat|Månen skifter farve hver nat|Månen går rundt om Jorden.'],
t:['3|rotation|Jordens drejning om sig selv|Den giver dag og nat.','3|bane|den vej, en planet følger rundt om Solen|Jordens tager et år.','3|årstid|forår, sommer, efterår eller vinter|De skifter, fordi Jorden hælder.','3|månefase|Månens udseende på himlen|Fx fuldmåne og nymåne.','3|solhøjde|hvor højt Solen står på himlen|Den er størst midt på dagen om sommeren.','3|himmellegeme|noget i rummet, fx en planet eller en stjerne|Solen er et.','3|døgn|tiden for én rotation af Jorden|Det er 24 timer.','3|år|tiden for én tur rundt om Solen|Det er 365 dage.'],
s:['3|Jorden bruger et år på at gå rundt om Solen.|j|Tænk på, hvad man kalder én tur.|','3|Månen bruger et døgn på at gå rundt om Jorden.|n|Hvor lang tid tager det?|Månen bruger omkring en måned.','3|Skyggen er kortest midt på dagen.|j|Solen står højest.|','3|Årstider skyldes, at Solen skifter størrelse.|n|Hvad hælder?|Årstider skyldes, at Jorden hælder.','3|Rotation er Jordens drejning om sig selv.|j|Det giver dag og nat.|','3|Månen lyser selv som Solen.|n|Hvem lyser selv?|Månen kaster Solens lys tilbage.','3|En planet kredser om en stjerne.|j|Tænk på Jorden og Solen.|','3|Et døgn er 24 timer.|j|Dag og nat sammen.|'],
g:['3|Jeg er Jordens drejning om sig selv og giver dag og nat. Hvad er jeg?|Rotationen|Banen|Månens bane|Vinteren|Jeg tager et døgn.','3|Jeg er den vej, Jorden følger om Solen på et år. Hvad er jeg?|Banen|Dagen|Natten|Skyggen|Jeg ligner næsten en cirkel.','3|Jeg skifter fra nymåne til fuldmåne og tilbage. Hvad er jeg?|Månens faser|Solens sider|Jordens ringe|Himlens farver|Jeg kommer hver måned.','3|Jeg varer 24 timer. Hvad er jeg?|Et døgn|Et år|En uge|En måned|Jeg er dag og nat.'],
c:[{l:3,g:[['Rotation','Jorden drejer om sig selv','dag,nat,solopgang,solnedgang'],['Bane om Solen','Jorden går rundt om Solen','sommer,vinter,efterår,forår']]},{l:3,g:[['Stjerner','laver selv lys','Solen,Sirius,Nordstjernen,Vega'],['Planeter','kredser om en stjerne','Jorden,Mars,Venus,Saturn']]}],
b:[[3,'Skyggen i skolegården','Hvornår var skyggen længst?','Hvornår var skyggen kortest?','Hvor lang var skyggen {}?',[['kl. 9',160],['kl. 11',90],['kl. 13',70],['kl. 15',120]],'cm','forskel'],[3,'Dagens længde i året','Hvilken af månederne i tabellen har den længste dag?','Hvilken af månederne i tabellen har den korteste dag?','Hvor mange timers dagslys er der i {}?',[['januar',7],['april',14],['juli',17],['oktober',10]],'timer','forskel'],[3,'Afstand til Solen','Hvilken af planeterne i tabellen er længst fra Solen?','Hvilken af planeterne i tabellen er tættest på Solen?','Hvor mange millioner km er {} fra Solen?',[['Merkur',58],['Jorden',150],['Mars',228],['Jupiter',778]],'mio. km','forskel']],
x:{h:'En skygge hele dagen',r:'Anna og Jonas måler en skygge i skolegården. Kl. 9 er skyggen 160 cm lang. Kl. 12 er den kun 70 cm. Kl. 15 er den 120 cm. De skriver tallene i en tabel. Læreren forklarer, at Solen står højest midt på dagen, så skyggen er kortest. Det skyldes, at Jorden drejer.',qs:['3|Hvor lang er skyggen kl. 9?|160 cm|70 cm|120 cm|90 cm|Læs anden sætning.','3|Hvornår er skyggen kortest?|Kl. 12|Kl. 9|Kl. 15|Kl. 18|Læs tredje sætning.','3|Hvorfor er skyggen kortest midt på dagen?|Solen står højest|Solen står lavest|Det er nat|Månen er oppe|Læs den næstsidste sætning.','3|Hvad gør børnene med tallene?|Skriver dem i en tabel|Smider dem ud med det samme|Maler dem på en væg|Synger dem højt for klassen|Læs femte sætning.','3|Hvad skyldes skiftet i skyggens længde?|Jordens drejning|Månens drejning|Vindens kraft|Skyernes flytning|Læs den sidste sætning.']}});
del('j','njord',B,A,[['Opdag: Solen, Månen og Jorden','Opdag: Jorden i rummet'],['Fagord: rummet','Fagord: Jorden og Solen'],['Solsystemet','Jorden, Solen og Månen'],['Dag, nat og Månen','Sortér: rotation og bane'],['Undersøg som en forsker: Verdenshjørner','Undersøg som en forsker: Skyggens længde'],['Aflæs: Solen og kompasset','Aflæs: Skygger og dagslys'],['Hav det sjovt: Rumgåder','Hav det sjovt: Gæt himmellegemet'],['Skriv selv: En tur i rummet','Skriv selv: Dag, nat og årstider']],[null,null,'n2_so','n2_dn','n2_ko',null,null,null],
[{p:'Skriv om en tur i rummet. Hvilke planeter besøger du, og hvad ser du?',b:['Jeg har skrevet mindst to ting om rummet.','Jeg har skrevet navnet på mindst én planet.']},{p:'Forklar, hvorfor der er dag og nat, og hvorfor der er forskellige årstider. Brug fagordene rotation og bane.',b:['Jeg har forklaret, hvorfor der er dag og nat.','Hver sætning starter med stort bogstav og slutter med punktum.'],a:['Jeg har brugt fagordene rotation og bane.','Jeg har forklaret, hvorfor årstiderne skifter.']}]);}
/* ===== Del 2: Planter og fødekæder (Basis) · Jordens ressourcer (Avanceret) ===== */
{const B=mkPool('b2B',{
f:['o1|Hvad skal en plante bruge for at vokse?|Vand, lys og jord|Kun mørke og sne|Sten, sand og sukker|Mælk og saft|Tænk på, hvad du giver en plante i vindueskarmen.|Planter har brug for vand, lys og næring fra jorden.|🌿',
'o1|Hvad suger planten vand op med?|Roden|Blomsten|Bladene|Frugten|Den sidder nede i jorden.',
'o2|Hvad bruger bladene til at lave mad?|Sollys|Sand og sten|Sne|Salt|Bladene står i lyset.',
'o2|Hvad kalder man den del, der holder planten oppe?|Stænglen|Roden|Blomsten|Frøet|Det er det lange stykke midt på planten.',
'o1|Hvad spiser en hare?|Planter|Andre dyr|Sten|Plastik|Haren spiser grønt.||🐇',
'o1|Hvad spiser en ræv mest af?|Små dyr|Kun græs|Kun blade|Sand og sten|Ræven jager om natten.||🦊',
'o2|Hvad er en fødekæde?|Hvem der spiser hvem|Hvem der bor sammen|Hvem der sover mest|Hvem der løber hurtigst|Se på pilene: hvem spiser hvem?',
'o2|Hvad står først i en fødekæde?|En plante|Et rovdyr|En mus|En ræv|Planter laver deres egen mad.',
'o1|Hvad spiser en mus fra marken?|Korn|Fisk|Plastik|Kød|Tænk på, hvad der vokser i marken.||🐭',
'o1|Hvilken fødekæde er rigtig?|Græs → hare → ræv|Ræv → hare → græs|Hare → græs → ræv|Ræv → græs → hare|Pilen peger mod den, der spiser.',
'o2|Hvad spiser uglen?|Mus|Græs|Blade|Bær|Uglen jager om natten.||🦉',
'o2|Hvem er en planteæder?|Koen|Ræven|Uglen|Ulven|Den spiser kun planter.||🐮',
'o1|Hvad spiser koen?|Græs|Kød|Fisk|Sten|Koen går på marken.',
'o1|Hvad får planten fra jorden?|Vand og næring|Sne og sand|Lys og lyd|Luft og store sten|Det kommer op gennem roden.',
'o2|Hvem er et rovdyr?|Ulven|Haren|Koen|Rådyret|Det spiser andre dyr.',
'o2|Hvad sker der med en plante, der ikke får lys?|Den visner|Den bliver stærk|Den får frugt|Den vokser stort|Planter bruger lys til at lave mad.',
'f1|Forudsig: To ens planter. Den ene får vand hver dag, den anden slet ikke. Hvad sker der?|Den uden vand visner|Begge vokser lige godt|Den uden vand vokser mest|Den med vand visner|Planter drikker vand gennem roden.',
'f1|Forudsig: En plante står i et vindue, og en anden står i et mørkt skab. Hvad sker der med den i skabet?|Den bliver bleg og slap|Den bliver mere grøn|Den vokser mest af alle|Den får flest blomster|Planter bruger lys til at lave mad.',
'f2|Forudsig: En fødekæde er græs, mus og ugle. Hvad sker der med uglerne, hvis alle mus forsvinder?|De får mindre at spise|De får mere at spise|De begynder at spise græs|Ingenting ændrer sig|Uglen spiser mus.',
'u1|Du vil se, hvordan vand flytter op i en plante. Hvad skal du bruge sammen med en voksen?|En blomst og farvet vand|En blomst og sand|En blomst og en lille sten|En blomst og tørt papir|Stænglen skal stå i noget flydende.',
'u1|Du vil se, om en plante har brug for lys. Hvad gør du?|Stiller to planter forskellige steder|Hælder lige meget vand på begge|Maler bladene helt sorte|Klipper roden af begge to|De skal være ens, undtagen i én ting.',
'u2|Hvad måler du med en lineal, når du undersøger en plante?|Hvor høj den er|Hvor tung den er|Hvor varm den er|Hvor sulten den er|Hvilken enhed passer til længde?',
'k1|Hvorfor kan en plante ikke vokse uden vand?|Den skal have vand for at leve|Den vil helst være tør|Vand gør bladene til hård sten|Vand er kun til at lege med|Hvad skal du selv have for at leve?',
'k2|Hvorfor er græs vigtigt i en fødekæde?|Mange dyr spiser det|Det kan løbe hurtigt|Det spiser andre planter|Det lever af kød|Hvem spiser græs?',
'k2|Hvorfor står planten først i en fødekæde?|Den laver sin egen mad|Den løber hurtigst|Den spiser kød hver dag|Den er den farligste|Dyr får deres mad fra planter, og planterne kommer først.'],
t:['1|stængel|den del af planten, der holder den oppe|Den sidder mellem roden og bladene.','1|blad|den del af planten, der fanger lyset|Det er som regel grønt.','2|næring|stoffer i jorden, som planten bruger til at vokse|Roden henter det op sammen med vand.','2|fødekæde|række af planter og dyr, hvor den ene bliver spist af den næste|Fx græs, hare og ræv.','1|planteæder|dyr, der kun spiser planter|Koen er en af dem.','1|rovdyr|dyr, der jager og spiser andre dyr|Ræven er et eksempel.|altæder','2|byttedyr|dyr, der bliver spist af et andet dyr|Haren er det for ræven.','2|altæder|dyr, der både spiser planter og dyr|Mennesket og grisen er det.'],
s:['1|Planter har brug for vand og lys.|j|Tænk på planten i vindueskarmen.|','1|En ræv spiser kun græs.|n|Er ræven et rovdyr?|Ræven jager små dyr.','2|En fødekæde på land starter med en plante.|j|Hvem laver sin egen mad?|','2|En ko er et rovdyr.|n|Spiser koen kød?|Koen er en planteæder.','1|Roden suger vand op fra jorden.|j|Hvor sidder roden?|','1|Haren spiser ræve.|n|Hvem jager hvem?|Ræven jager haren.','2|En altæder spiser både planter og dyr.|j|Alt betyder både og.|','2|Planter kan leve hele livet uden lys.|n|Husk, hvad bladene laver.|Planter har brug for lys.'],
g:['1|Jeg er grøn og vokser på marken. Koen elsker mig. Hvad er jeg?|Græs|En sten|En bold|En fisk|Koen spiser mig hele dagen.','1|Jeg er et dyr med lange ører. Jeg spiser græs. Hvad er jeg?|En hare|En ræv|En ugle|En fisk|Jeg hopper hurtigt.','2|Jeg jager mus om natten og flyver lydløst. Hvad er jeg?|En ugle|En hare|En ko|En sommerfugl|Jeg siger »tu-hu«.','2|Jeg suger vand op fra jorden og sidder under planten. Hvad er jeg?|Roden|Blomsten|Bladet|Stænglen|Jeg er skjult under jorden.','1|Jeg er gul og stor som en sol, og bierne besøger mig. Hvad er jeg?|En solsikke|En ært|En kartoffel|Et træ|Mine kerner er mad for fuglene.'],
c:[{l:1,g:[['Planteæder','dyr, der spiser planter','ko,hare,rådyr,får'],['Rovdyr','dyr, der spiser andre dyr','ræv,ugle,ulv,løve']]},{l:2,g:[['Græsplanter','planter, der vokser som græs på marker','hvede,byg,havre,rug'],['Træer','høje planter med træ i stammen','eg,bøg,gran,birk']]}],
b:[[1,'Dyr på turen','Hvilket dyr så Ida flest af?','Hvilket dyr så Ida færrest af?','Hvor mange {} så Ida?',[['harer',4],['rådyr',2],['egern',6],['ræve',1]]],[2,'Planterne efter tre uger','Hvilken plante blev højest?','Hvilken plante blev lavest?','Hvor høj blev {}?',[['bønnen',14],['ærten',9],['solsikken',20],['radisen',6]],'cm'],[2,'Hvad spiser dyrene?','Hvilken slags mad er der flest dyr, der spiser?','Hvilken slags mad er der færrest dyr, der spiser?','Hvor mange dyr spiser {}?',[['blade',7],['kød',3],['frø',5],['græs',9]]]],
x:{h:'På marken',r:'På marken vokser der højt græs. Haren spiser græsset. Om natten kommer ræven og jager haren. Når ræven er mæt, går den hjem til sin hule. Nede i jorden suger græssets rødder vand og næring op.',qs:['1|Hvad vokser på marken?|Højt græs|Små træer|Store sten|Gule roser|Læs første sætning.','1|Hvem spiser græsset?|Haren|Ræven|Musen|Uglen|Læs anden sætning.','1|Hvem jager haren?|Ræven|Koen|Uglen|Egernet|Hvem kommer om natten?','2|Hvor går ræven hen, når den er mæt?|Hjem til sin hule|Op i et højt træ|Ud på den store mark|Ned i en dyb sø|Find ordet mæt.','2|Hvad suger græssets rødder op?|Vand og næring|Sne og sand|Lys og lyd|Luft og store sten|Læs den sidste sætning.']}});
const A=mkPool('b2A',{
f:['o3|Hvilken ting er en ressource fra naturen?|Vand fra jorden|En cykel|En mobiltelefon|Et brætspil|En ressource er noget, som man ikke selv har lavet.|En ressource er noget, naturen giver os, fx vand, jord og træ.',
'o3|Hvad bruger mennesker ofte træ fra skoven til?|At bygge huse og lave møbler|At lave vand og sne|At lave sten og grus til veje|At lave sand og salt|Tænk på bordet og stolene derhjemme.',
'o3|Hvordan kan du spare vand, når du børster tænder?|Lukke for hanen, mens du børster|Lade vandet løbe hele tiden|Bruge meget varmt vand hele tiden|Fylde vasken helt op|Hvornår behøver man egentlig vand?',
'o3|Hvad sker der, hvis man fælder træer og ikke planter nye?|Der bliver færre træer og mindre skov|Der bliver flere træer og mere skov|Skoven bliver af sig selv til en sø|Skoven bliver til en mark med det samme|Hvad sker der, hvis man tager noget og ikke giver noget tilbage?',
'o3|Hvad er kompost?|Jord lavet af madrester og blade|Sne lavet af is og vand|Sand fra en lang strand|En slags plastik fra butikken|Tænk på, hvad der sker med de blade, der falder af træerne.',
'o3|Hvad kan regnvand bruges til i haven?|At vande planter|At lave sten|At varme huset op|At tænde lys|Planterne er tørstige.',
'o3|Hvorfor er det vigtigt at plante nye træer?|Så der også er træ i fremtiden|Så træerne kan løbe væk|Så der bliver mere sne i skoven|Så jorden bliver til vand|Tænk på børnene, der kommer efter os.',
'o3|Hvilken ressource kan blive brugt op, hvis man bruger for meget?|Rent drikkevand|Lyset fra solen|Vinden fra havet|Tyngdekraften|Tænk på noget, man skal rense for at kunne drikke.',
'o3|Hvor kommer drikkevand i Danmark fra?|Fra grundvand i jorden|Fra havet ved stranden|Fra skyerne i en slange|Fra en fabrik for sne|Det pumpes op fra under jorden.',
'o3|Hvorfor kan jorden blive dårlig, hvis man dyrker de samme planter i mange år?|Planterne bruger næringen op|Planterne giver for meget næring|Jorden bliver til vand|Jorden bliver til sne|Hvad henter roden ud af jorden?',
'f3|Forudsig: En plante i en lille potte får 5 dl vand hver dag. Hvad sker der?|Vandet løber over, og planten kan rådne|Planten vokser dobbelt så hurtigt|Planten bliver helt tør|Planten bliver til en sten|For meget vand kan også være dårligt.',
'f3|Forudsig: Du lægger madrester og blade i en kompostbeholder. Hvad sker der efter flere måneder?|Det bliver til ny, mørk jord|Det bliver til hård, grå sten|Det bliver til lyst sand|Det bliver til kold sne|Tænk på, hvad skoven gør med nedfaldne blade.',
'f3|Forudsig: En hane drypper én dråbe hvert sekund hele dagen. Hvad sker der?|Der løber meget vand ud|Der løber ingenting|Der løber kun en teskefuld|Hanen lukker sig selv|Hvor mange dråber bliver det på en dag?',
'u3|Du vil se, hvor meget vand en hane spilder, når den drypper. Hvad skal du bruge?|En spand og et måleglas|Et ur og en stor lineal|En vægt og en tang|En saks og en snor|Du skal opsamle og måle vandet.',
'u3|Hvordan kan du teste, om jord kan holde på vand?|Hælde vand på jord og måle, hvad der løber igennem|Lægge jorden i solen og se, om den bliver varm|Blande jorden med sne og vand|Bruge en saks på jorden og vente|Du skal se, hvor meget vand der kommer ud nedenunder.',
'u3|Du tester to slags jord: sand og havejord. Hvad skal være ens?|Mængden af jord og mængden af vand|Slagsen af jord og slagsen af vand|Farven på vandet og dagen i ugen|Alt skal være forskelligt|Kun ét må være forskelligt: slags jord.',
'k3|Hvorfor må man ikke bruge uendeligt meget vand?|Der er kun lidt rent drikkevand|Vand bliver aldrig til regn|Vand er altid gratis|Vand kan slet ikke findes i naturen|Drikkevand skal først renses.',
'k3|Hvorfor er kompost godt for planter?|Det giver jorden næring|Det gør planterne røde|Det gør jorden helt hvid|Det gør jorden til sne|Hvad henter roden op af jorden?',
'k3|Hvorfor planter man nye træer, når man fælder?|Så der stadig er skov og træ|Så træerne bliver til sten|Så vandet forsvinder ud af jorden|Så jorden bliver hård|Hvad sker der med skoven, hvis man kun fælder?'],
t:['3|ressource|noget fra naturen, som mennesker bruger|Vand, jord og træ er eksempler.|grundvand,tømmer,næringsstoffer','3|tømmer|træ, der bruges til at bygge med|Det er stammer fra skoven.','3|kompost|jord lavet af madrester og blade|Det rådner og bliver til jord.','3|bæredygtighed|at bruge naturen, så der også er nok i fremtiden|Man må ikke tage mere, end der kommer igen.','3|spild|at bruge mere, end man behøver|Det sker, når vandet løber uden at blive brugt.','3|genplante|at plante nye træer der, hvor man har fældet|Så skoven kan vokse op igen.','3|grundvand|vand, der findes dybt nede i jorden|Det pumpes op til hanerne.','3|næringsstoffer|stoffer i jorden, som planterne bruger|Roden suger dem op sammen med vand.'],
s:['3|Alt vand på jorden er rent drikkevand.|n|Hvad med havet?|Havvand er salt og kan ikke drikkes.','3|Træ er en ressource fra naturen.|j|Tænk på skoven.|','3|Kompost er jord lavet af madrester og blade.|j|Det rådner og bliver til jord.|','3|Det er fint at lade vandet løbe, mens man børster tænder.|n|Skal man bruge vand hele tiden?|Man kan spare vand ved at lukke for hanen.','3|Skove giver os træ og er også hjem for dyr.|j|Hvem bor i skoven?|','3|Når man bruger mindre vand, sparer man på en ressource.|j|Tænk på, hvad der er til rådighed.|','3|Jord kan aldrig blive dårlig, selv om man dyrker den hele tiden.|n|Hvad bruger planterne af jorden?|Planterne bruger næringen op.','3|Man kan bruge regnvand til at vande planter.|j|Tænk på en regntønde i haven.|'],
g:['3|Jeg er en stor plante med bark på stammen. Man laver borde og stole af mig. Hvad er jeg?|Et træ|En sten|En sky|En pære|Jeg vokser i skoven.','3|Jeg bliver lavet af madrester og blade og gør jorden fed. Hvad er jeg?|Kompost|Sandkasse|Sne|Papir|Jeg kommer fra rådne ting.','3|Jeg falder fra himlen og fylder søer og floder. Hvad er jeg?|Regn|Sand|Mel|Støv|Man tager paraply, når jeg kommer.','3|Jeg kommer ud af hanen, og du skal spare på mig. Hvad er jeg?|Vand|Luft|Sne|Mælk|Jeg er klar og kan drikkes.'],
c:[{l:3,g:[['Fra naturen','ting, som naturen giver os','træ,vand,jord,sten'],['Lavet af mennesker','ting, som mennesker har fremstillet','bil,cykel,telefon,computer']]},{l:3,g:[['Spar vand','ting, der sparer på vand','kort bad,lukke for hanen,regnvand i tønde,fuld vaskemaskine'],['Spild vand','ting, der spilder vand','lade hanen løbe,dryppende hane,lang tid i bad,tom vaskemaskine']]}],
b:[[3,'Vandforbrug på en dag','Hvad bruger familien mest vand til?','Hvad bruger familien mindst vand til?','Hvor mange liter bruges til {}?',[['bad',120],['toilet',90],['opvask',30],['tøjvask',50]],'l'],[3,'Træer plantet','Hvilket år blev der plantet flest træer?','Hvilket år blev der plantet færrest træer?','Hvor mange træer blev plantet i {}?',[['2021',120],['2022',150],['2023',90],['2024',180]]],[3,'Kompost fra haven','Hvilken måned blev der lavet mest kompost?','Hvilken måned blev der lavet mindst kompost?','Hvor mange kilo kompost blev der lavet i {}?',[['april',12],['maj',18],['juni',25],['juli',30]],'kg']],
x:{h:'Skoven og os',r:'Skoven giver os træ. Af træ kan man bygge huse og lave papir. Når man fælder et træ, planter skovfogeden et nyt. Det tager mange år, før et nyt træ er stort. Derfor skal vi bruge træ med omtanke. Gammelt papir kan komme i en genbrugscontainer og blive til nyt papir.',qs:['3|Hvad kan man lave af træ?|Huse og papir|Vand og jord|Sten og sand|Plastik og glas|Læs anden sætning.','3|Hvem planter nye træer?|Skovfogeden|Bageren ved torvet|Lægen|Piloten|Læs tredje sætning.','3|Hvorfor skal vi bruge træ med omtanke?|Det tager mange år at få store træer|Træer vokser på én nat|Træ vokser lige så hurtigt som græs|Træ kan ikke bruges til noget|Se på sætningen før.','3|Hvad sker der med gammelt papir i en genbrugscontainer?|Det kan blive til nyt papir|Det bliver til sand og sten|Det bliver til vand|Det bliver til luft|Læs den sidste sætning.','3|Hvor lang tid tager det, før et nyt træ er stort?|Mange år|Nogle få dage|Én time|Én nat|Læs fjerde sætning.']}});
del('b','ndyr',B,A,[['Opdag: Hvad skal en plante bruge?','Opdag: Naturens ressourcer'],['Fagord: planter og fødekæder','Fagord: ressourcer'],['Fødekæder','Vand, jord og træ'],['Sortér: Hvad spiser dyret?','Sortér: natur og spar'],['Undersøg som en forsker: Træer og planter','Undersøg som en forsker: Spar på vandet'],['Aflæs: Dyr og planter i tal','Aflæs: Forbrug i tabeller'],['Hav det sjovt: Planter og dyr','Hav det sjovt: Gåder om naturen'],['Skriv selv: En fødekæde','Skriv selv: Pas på naturen']],[null,null,'n2_fk','n2_fo','n2_tr',null,null,null],
[{p:'Skriv en fødekæde med tre led. Fortæl, hvem der spiser hvem.',b:['Jeg har skrevet en fødekæde med mindst tre led.','Jeg har skrevet, hvem der spiser hvem.']},{p:'Skriv om, hvordan man kan spare på vand, jord eller træ derhjemme. Skriv mindst tre gode råd.',b:['Jeg har skrevet mindst tre råd.','Hver sætning starter med stort bogstav og slutter med punktum.'],a:['Jeg har brugt ordet ressource.','Jeg har forklaret, hvorfor rådene hjælper.']}]);}
/* ===== Del 3: Dyr i skov, sø og hav (Basis) · Dyr og deres levesteder (Avanceret) ===== */
{const B=mkPool('c3B',{
f:['o1|Hvilket dyr bor i skoven?|Rådyret|Hajen|Søstjernen|Krabben|Tænk på, hvor der er træer.|Rådyret bor i skoven.|🦌',
'o1|Hvad har en fugl på kroppen?|Fjer|Pels|Skæl|Pigge|Tænk på, hvad der er i en dyne.|Fugle har fjer.|🐦',
'o2|Hvad har en fisk på kroppen?|Skæl|Fjer|Pels|Pigge|Fisken er glat og glinsende.|Fisk har skæl.|🐟',
'o2|Hvad kalder man dyr, der har pels og giver mælk til ungerne?|Pattedyr|Fugle|Fisk|Insekter|Din kat og din hund hører til dem.',
'o1|Hvor mange ben har en edderkop?|Otte|Seks|Fire|Ti|En edderkop har flere ben end et insekt.|Edderkopper har otte ben.|🕷️',
'o1|Hvor mange ben har et insekt?|Seks|Fire|Otte|To|Tænk på en bille eller en bi: tre ben på hver side.|Alle insekter har seks ben.|🐞',
'o2|Hvilket dyr er et pattedyr, selvom det bor i havet?|Hvalen|Hajen|Torsken|Krabben|Det trækker vejret med lunger og giver mælk.||🐋',
'o2|Hvilket dyr er ikke en fisk?|Delfinen|Torsken i havet|Hajen|Laksen|Den trækker vejret med lunger.||🐬',
'o1|Hvad bruger fisken til at trække vejret?|Gæller|Lunger|Næse|Næb|Fisken bor i vandet.',
'o1|Hvad bruger frøen til at hoppe med?|Bagbenene|Den lange hale|Vingerne|Næbbet|De er lange og stærke.||🐸',
'o2|Hvilken dyregruppe lægger æg med hård skal?|Fugle|Pattedyr|Fisk|Insekter|Hønen lægger dem.',
'o2|Hvad hedder dyr, der kun lever i vand og har gæller?|Fisk|Fugle|Pattedyr|Krybdyr|Tænk på en torsk.',
'o1|Hvor bor en søstjerne?|I havet|I skoven|På marken|I et hus|Hvor er der salt vand?',
'o1|Hvad spiser egernet?|Nødder og frø|Fisk og små krebsdyr|Kød og ben|Sten og sand|Tænk på, hvad der falder fra træerne.||🐿️',
'o2|Hvilket dyr sover vinteren over i skoven?|Pindsvinet|Rådyret|Ræven|Haren på marken|Det sover i en dyne af blade.',
'o2|Hvilket dyr har pigge på ryggen?|Pindsvinet|Ræven|Rådyret|Haren på marken|Piggene beskytter mod fjender.||🦔',
'f1|Forudsig: Du løfter en sten i skoven. Hvad finder du mest sandsynligt under den?|Biller og regnorme|Hvaler og hajer|Elefanter og aber|Krabber og fisk fra havet|Tænk på små dyr, der kan lide mørkt og fugtigt.',
'f1|Forudsig: Du kigger i vandkanten ved en sø. Hvilket dyr ser du mest sandsynligt?|En and|En kamel|En isbjørn|En elefant|Tænk på, hvor der er vand og plads.',
'f2|Forudsig: Du lægger et æble ud i skoven. Hvad sker der efter nogle dage?|Dyr har spist af det|Æblet er blevet en sten|Æblet er blevet en blomst|Æblet er helt uændret|Skoven er fuld af sultne dyr.',
'u1|Du vil finde små dyr i skoven. Hvad skal du bruge sammen med en voksen?|En lup og en lille bøtte|En stor kniv og en kost|En tung hammer og en sav|En hård bold og en pind|Små dyr er svære at se uden forstørrelsesglas.',
'u1|Hvad gør du med dyrene, når du er færdig med at undersøge dem?|Sætter dem forsigtigt tilbage|Tager dem med hjem i lommen|Gemmer dem i en lukket æske|Lader dem ligge i solen|Dyrene bor der, hvor du fandt dem.',
'u2|Hvad kan du skrive i en tabel om dyrene i skoven?|Hvor mange du ser af hver slags|Hvad du har spist til frokost|Hvad dine sko hedder og koster|Hvor tung din taske er i dag|En forsker tæller det, hun ser.',
'k1|Hvorfor har pindsvinet pigge?|For at beskytte sig mod fjender|For at kunne flyve højt op|For at kunne svømme hurtigt|For at kunne klatre i træer|Hvad vil en ræv helst undgå at bide i?',
'k2|Hvorfor har fisken gæller?|De hjælper den med at trække vejret|De hjælper den med at gå på land|De hjælper den med at flyve|De hjælper den med at spise og drikke|Fisken bor i vandet.',
'k2|Hvorfor har fugle fjer?|De holder varmen og hjælper dem med at flyve|De bruges til at tygge maden med|De bruges til at grave i jorden|De bruges til at svømme under vand|Tænk på, hvordan en fugl bevæger sig.'],
t:['1|pattedyr|dyr, der giver mælk til ungerne|Din hund hører til dem.','1|fugl|dyr med fjer og næb|De fleste kan flyve.','2|fisk|dyr, der bor i vand og trækker vejret med gæller|Torsken er en af dem.','2|insekt|dyr med seks ben|Bien og billen er det.','1|levested|det sted, hvor et dyr bor|Skov, sø og hav er eksempler.','1|gæller|det, fisken trækker vejret med|De sidder ved hovedet.','2|rygrad|række af knogler langs ryggen|Fisk, fugle og pattedyr har den.','2|dvale|lang søvn om vinteren, hvor dyret sparer kræfter|Pindsvinet gør det.'],
s:['1|En delfin er en fisk.|n|Delfiner trækker vejret med lunger.|Delfinen er et pattedyr.|🐬','1|En fugl har fjer.|j|Tænk på en pude.|','2|Alle insekter har seks ben.|j|Tæl benene på en bi.|','2|En edderkop er et insekt.|n|Tæl benene på edderkoppen.|Edderkoppen har otte ben.|🕷️','1|Fisk bor i vand.|j|Hvor svømmer torsken?|','1|Pindsvinet har pigge.|j|Tænk på, hvad det gør, når en ræv kommer.|','2|Hvaler lægger æg på stranden.|n|Hvaler er pattedyr.|En hval får levende unger.','2|Frøer kan leve både på land og i vand.|j|Tænk på haletudsen og den voksne frø.|'],
g:['1|Jeg er et lille dyr med pigge. Jeg sover om vinteren. Hvad er jeg?|Et pindsvin|En ræv|En ugle|En lille hare|Jeg krøller mig sammen til en bold.','1|Jeg svømmer i havet, men jeg er et pattedyr. Jeg er stor. Hvad er jeg?|En hval|En haj|En torsk|En krabbe|Jeg trækker vejret med lunger.','2|Jeg har otte ben og spinder et net. Hvad er jeg?|En edderkop|En bi|En lille myre|En bille|Jeg fanger fluer.','2|Jeg har fjer og næb, men kan ikke flyve. Jeg bor ved Sydpolen. Hvad er jeg?|En pingvin|En ugle|En gul and|En ørn|Jeg svømmer godt.','1|Jeg hopper rundt ved søen og kvækker. Hvad er jeg?|En frø|En fisk|En and|En ræv|Jeg startede som en haletudse.'],
c:[{l:1,g:[['Skov','dyr, der bor i skoven','ræv,egern,rådyr,ugle'],['Sø','dyr, der bor i en sø','haletudse,gedde,karpe,aborre'],['Hav','dyr, der bor i havet','torsk,sæl,krabbe,søstjerne']]},{l:2,g:[['Pattedyr','dyr, der giver deres unger mælk','hest,kat,hval,flagermus'],['Fugle','dyr med fjer og næb','svane,spurv,pingvin,høne'],['Fisk','dyr med gæller og skæl','torsk,gedde,sild,laks']]}],
b:[[1,'Dyr set på en skovtur','Hvilket dyr så Omar flest af?','Hvilket dyr så Omar færrest af?','Hvor mange {} så Omar?',[['egern',5],['rådyr',2],['ræve',1],['fugle',8]]],[2,'Dyr i søen','Hvilket dyr var der flest af?','Hvilket dyr var der færrest af?','Hvor mange {} var der?',[['ænder',9],['svaner',4],['frøer',6],['fisk',12]]],[2,'Dyr på stranden','Hvilket dyr fandt børnene flest af?','Hvilket dyr fandt børnene færrest af?','Hvor mange {} fandt børnene?',[['muslinger',11],['krabber',3],['søstjerner',2],['snegle',7]]]],
x:{h:'Under stenen',r:'Sofie løfter en sten i skoven. Under stenen sidder en bille og to regnorme. Billen har seks ben, men regnormen har ingen ben. Dyrene kan lide mørke og fugtige steder. Sofie lægger stenen forsigtigt tilbage.',qs:['1|Hvor løfter Sofie en sten?|I skoven|På stranden|I havet|I byen|Læs den første sætning.','1|Hvor mange regnorme sidder under stenen?|To|Én|Tre|Fire|Læs anden sætning.','1|Hvor mange ben har billen?|Seks|Fire|Otte|Ingen|Læs tredje sætning.','2|Hvad kan dyrene lide?|Mørke og fugtige steder|Lyse og tørre steder på en klippe|Varme og tørre steder|Høje steder i træerne|Find ordet fugtige.','2|Hvad gør Sofie til sidst?|Lægger stenen forsigtigt tilbage|Tager billen med hjem i en æske|Kaster stenen langt ud i søen|Går hjem uden at kigge nærmere|Læs den sidste sætning.']}});
const A=mkPool('c3A',{
f:['o3|Hvorfor er isbjørnen hvid?|Så den er svær at se i sneen|Så den kan flyve højt op|Så den kan svømme hurtigt|Så den er varm at røre ved|Tænk på, hvordan sneen ser ud.|Det kaldes kamuflage.|🐻‍❄️',
'o3|Hvilken tilpasning har en fisk til livet i vand?|Gæller, så den kan trække vejret|Vinger, så den kan flyve|Ører, så den kan løbe|Pels, så den kan græsse på marken|Tænk på, hvordan en fisk trækker vejret.',
'o3|Hvorfor flyver trækfugle sydpå om efteråret?|Der er mere mad og varmere|Der er mere sne og kulde|De vil gerne i skole|De er trætte af at flyve rundt her|Tænk på, hvad der er mangel på om vinteren.',
'o3|Hvad er dvale?|En lang søvn om vinteren, hvor dyret sparer energi|En kort lur om natten, hvor dyret er vågent|En måde at flyve sydpå på|En slags mad, som dyr får om vinteren|Pindsvinet gør det.',
'o3|Hvorfor har ørkenkamelen brede fødder?|Så den ikke synker ned i sandet|Så den kan svømme i havet|Så den kan klatre op i træer|Så den kan flyve over bjerge|Tænk på, hvordan du går i løst sand.',
'o3|Hvilket dyr er godt tilpasset kolde områder?|Isbjørnen|Løven|Kamelen|Den høje giraf|Det har tykt pelslag og et lag fedt.',
'o3|Hvordan er frøen tilpasset livet ved vand?|Den har svømmehud mellem tæerne|Den har fjer på benene|Den har pigge på maven|Den har horn på hovedet og halen|Hvad hjælper dig, når du svømmer?',
'o3|Hvorfor har ugler store øjne?|Så de kan se i mørke|Så de kan se i solen|Så de kan lugte|Så de kan svømme|De jager om natten.',
'o3|Hvilket sted passer til en regnorm?|Fugtig jord|En tør ørken|Et koldt hav|Et højt træ|Regnorme tørrer let ud.',
'o3|Hvad kalder man et dyr, der både spiser planter og dyr?|Altæder|Planteæder|Rovdyr|Nedbryder|Mennesket er et eksempel.',
'f3|Forudsig: En hare har hvid pels om vinteren. Hvor er den sværest at få øje på?|I sneen|På brun jord|I grønt græs|På en rød mur|Hvidt og hvidt ligner hinanden.',
'f3|Forudsig: Du sætter en kasse med fugtigt løv og en tør kasse ud. Hvor finder du flest regnorme?|I det fugtige løv|I den tørre kasse|Lige mange begge steder|Ingen steder|Regnorme tørrer let ud.',
'f3|Forudsig: Du hænger fuglefrø ud i haven om vinteren. Hvad sker der?|Fuglene kommer og spiser|Der kommer kun fisk|Der kommer slet ingen dyr|Frøene bliver til blomster|Fuglene mangler mad om vinteren.',
'u3|Du vil tælle dyr i et fast område i en skov. Hvad skal du bruge?|En ramme og en tabel|Et ur og en pose|En skovl og et net|En hammer og en snor|Du tæller kun i et afgrænset område.',
'u3|Du vil finde ud af, hvilke dyr der lever i jorden. Hvad kan du gøre sammen med en voksen?|Tage en jordprøve og se på den med lup|Hælde vand i søen og vente|Plukke blomster og kaste med sten|Kaste med sten i en vandpyt|Tag lidt jord og se nøje efter.',
'u3|Hvad skal du gøre for at kunne sammenligne dine tællinger?|Tælle på samme måde og samme tid hver gang|Tælle forskelligt hver gang|Kun gætte på tallet og skrive det|Aldrig skrive tallene ned bagefter|En fair test gentages ens.',
'k3|Hvorfor går pindsvinet i dvale om vinteren?|Der er næsten ingen mad|Det kan godt lide at ligge i sne|Det har for meget mad|Det vil flyve sydpå|Hvad mangler der om vinteren?',
'k3|Hvorfor kan en gedde ikke leve på land?|Den har gæller og ikke lunger|Den er for sulten til at gå|Den er for stor til at gå|Den har for få ben til at gå|Hvordan trækker den vejret?',
'k3|Hvorfor har rovfugle skarpe kløer?|De kan fange og holde fast i byttet|De skal grave dybe huller i jorden|De skal gå på sne og is|De skal klatre op i høje træer|Hvad gør en ørn med en mus?'],
t:['3|tilpasning|noget på kroppen, der passer til dyrets levested|Fx tyk pels i kulde.','3|kamuflage|farver, der gør dyret svært at se|Isbjørnen har det i sneen.','3|trækfugl|fugl, der flytter til varmere lande om efteråret|Storken er et eksempel.','3|dvale|lang søvn om vinteren, hvor dyret sparer energi|Pindsvinet gør det.','3|levested|stedet, hvor et dyr bor og finder mad|Fx en skov eller en sø.','3|føde|det, et dyr spiser|Det er det, dyret finder og æder hver dag.','3|skjulested|et sted, hvor et dyr kan gemme sig|Fx under en sten eller i en hule.','3|miljø|alt, der er omkring et dyr eller en plante|Fx vand, luft og andre dyr.'],
s:['3|Alle dyr kan leve alle steder.|n|Kan en fisk leve på land?|Dyr er tilpasset bestemte steder.','3|Kamuflage gør, at dyr er svære at se.|j|Tænk på isbjørnen i sneen.|','3|Trækfugle bliver i Danmark hele vinteren.|n|Hvorfor hedder de trækfugle?|De trækker sydpå.','3|Dvale er en lang søvn om vinteren.|j|Pindsvinet sover.|','3|Isbjørne bor i varme lande.|n|Hvor er der sne?|Isbjørne bor i det kolde nord.','3|Dyr har kroppe, der passer til deres levested.|j|Tænk på fiskens gæller.|','3|Regnorme trives bedst i tørt sand.|n|Hvor tørrer de ud?|De trives i fugtig jord.','3|En padde kan leve både i vand og på land.|j|Tænk på frøen.|'],
g:['3|Jeg har store øjne og jager om natten. Hvad er jeg?|En ugle|En svane|En ko|En fisk|Jeg siger »tu-hu«.','3|Jeg bliver hvid om vinteren, så ræven ikke kan se mig i sneen. Hvad er jeg?|En snehare|En ko|En and|En stor torsk|Jeg skifter pels.','3|Jeg flyver sydpå om efteråret og kommer tilbage om foråret. Hvad er jeg?|En trækfugl|En fisk|Et pindsvin|En regnorm|Jeg har vinger.','3|Jeg sover hele vinteren i en dyne af blade. Hvad er jeg?|Et pindsvin|En ræv|En ugle|Et lille rådyr|Jeg har pigge.'],
c:[{l:3,g:[['Dvale','dyr, der sover vinteren over','pindsvin,flagermus,snog,hasselmus'],['Trækker bort','fugle, der flyver til varme lande','svale,stork,gøg,vibe'],['Vågen hele vinteren','dyr, der bliver i Danmark og ikke sover vinteren over','ræv,rådyr,ugle,hare']]},{l:3,g:[['Ørken','dyr, der er tilpasset varme og tørre steder','kamel,skorpion,ørkenræv,slange'],['Polarområde','dyr, der er tilpasset kulde og sne','isbjørn,pingvin,hvalros,rensdyr']]}],
b:[[3,'Fugle ved foderbrættet','Hvilken fugl kom flest gange?','Hvilken fugl kom færrest gange?','Hvor mange gange kom {}?',[['musvit',14,'musvitten'],['skade',5,'skaden'],['solsort',9,'solsorten'],['spurv',17,'spurven']]],[3,'Dyr i en skov','Hvilket dyr blev set flest gange?','Hvilket dyr blev set færrest gange?','Hvor mange gange blev {} set?',[['egern',12],['rådyr',7],['ræve',3],['harer',9],['pindsvin',4]]],[3,'Dyr i havet på en time','Hvilket dyr blev set flest gange?','Hvilket dyr blev set færrest gange?','Hvor mange gange blev {} set?',[['sild',40],['torsk',16],['krabber',25],['vandmænd',32]]]],
x:{h:'Pindsvinets vinter',r:'Om efteråret spiser pindsvinet masser af regnorme og biller. Det bygger en rede af blade under en busk. Når det bliver koldt, går pindsvinet i dvale. Pulsen bliver langsom, og kroppen bruger meget lidt energi. Først når det bliver varmt igen, vågner pindsvinet.',qs:['3|Hvad spiser pindsvinet om efteråret?|Regnorme og biller|Nødder og frø|Fisk og krabber fra havet|Græs og blade|Læs første sætning.','3|Hvor bygger pindsvinet en rede?|Under en busk|I et højt træ|I en sø|I en hule i havet|Læs anden sætning.','3|Hvad sker der med pulsen i dvale?|Den bliver langsom|Den bliver meget hurtig|Den bliver væk|Den bliver kold|Find ordet pulsen i teksten.','3|Hvad bruger kroppen meget lidt af i dvale?|Energi|Sne|Plads|Farver|Læs sætningen før den sidste.','3|Hvornår vågner pindsvinet?|Når det bliver varmt igen|Når det begynder at sne|Når det bliver nat igen|Når det regner meget|Læs den sidste sætning.']}});
del('c','ndyr',B,A,[['Opdag: Dyr i skoven','Opdag: Dyr og deres levesteder'],['Fagord: dyrene','Fagord: tilpasning'],['Dyregrupper','Dyr og tilpasning'],['Sortér: skov, sø og hav','Sortér: dvale, træk og kulde'],['Undersøg som en forsker: Under stenen','Undersøg som en forsker: Hvem bor her?'],['Aflæs: Dyr på tur','Aflæs: Dyretællinger'],['Hav det sjovt: Dyregåder','Hav det sjovt: Gæt dyret'],['Skriv selv: Et dyr i skoven','Skriv selv: Et dyr og dets hjem']],[null,null,'n2_dg',null,null,null,null,null],
[{p:'Skriv om et dyr fra skoven, søen eller havet. Hvad har det på kroppen, og hvad spiser det?',b:['Jeg har skrevet, hvad dyret har på kroppen.','Jeg har skrevet, hvad dyret spiser.']},{p:'Skriv om, hvordan et dyr er tilpasset sit levested. Brug fagord som tilpasning, levested eller kamuflage.',b:['Jeg har skrevet, hvor dyret bor.','Hver sætning starter med stort bogstav og slutter med punktum.'],a:['Jeg har brugt mindst to fagord.','Jeg har forklaret, hvorfor kroppen passer til stedet.']}]);}
/* ===== Del 4: Kroppen (Basis) · Kroppen i bevægelse og kræfter (Avanceret) ===== */
{const B=mkPool('d4B',{
f:['o1|Hvad pumper blodet rundt i kroppen?|Hjertet|Lungerne|Maven|Hjernen|Du kan mærke det banke i brystet.|Hjertet er en stærk muskel.|🫀',
'o1|Hvad bruger du til at trække vejret?|Lungerne|Hjertet|Tænderne|Knoglerne|De sidder inde i brystkassen.||🫁',
'o2|Hvad holder kroppen oppe og beskytter hjerte og lunger?|Skelettet|Musklerne|Huden|Maven|Det er alle kroppens knogler.',
'o2|Hvad gør musklerne?|De får kroppen til at bevæge sig|De smager på maden i munden|De tænker for dig hele dagen|De fordøjer maden i maven|Du bruger dem, når du løber.',
'o1|Hvad beskytter hjernen?|Kraniet|Hjertet|Maven|Huden|Det er den hårde knogle om hovedet.',
'o1|Hvad styrer hele kroppen og lader dig tænke?|Hjernen|Hjertet|Maven|Lungerne|Den sidder i hovedet.||🧠',
'o2|Hvad sker der med dit hjerte, når du løber?|Det slår hurtigere|Det stopper|Det slår langsommere|Det flytter sig|Mærk på brystet efter en løbetur.',
'o2|Hvilken del af kroppen tager imod maden først?|Munden|Maven|Lungerne|Hjertet|Maden kommer ind gennem den.',
'o1|Hvilken sans bruger du øjnene til?|Synet|Hørelsen|Smagen|Lugten|Du ser med dem.||👀',
'o1|Hvad bruger du ørerne til?|At høre|At se|At smage|At lugte|De fanger lyd.||👂',
'o2|Hvilken sans bruger du næsen til?|Lugtesansen|Synssansen|Hørelsen|Smagssansen|Den fanger duften af nybagt brød.||👃',
'o2|Hvad sidder på tungen og kan smage?|Smagsløg|Tænder|Knogler|Store muskler|Små prikker, der kan smage sødt og surt.',
'o1|Hvor mange sanser har vi?|Fem|Tre|To|Ti|Se, høre, lugte, smage og en mere.',
'o1|Hvad mærker du med huden?|Varmt og koldt|Lyd og toner|Smag og lugt|Farver og lys|Du mærker det med fingrene.',
'o2|Hvad hedder den længste knogle i kroppen?|Lårbenet|Kraniet|Ribbenet|Fingerknoglen|Den sidder i benet.',
'o2|Hvad får blodet med rundt i kroppen?|Ilt|Sand|Lyd|Sne|Det kommer fra lungerne.',
'f1|Forudsig: Du løber hurtigt i et minut. Hvad sker der med din puls?|Den bliver hurtigere|Den bliver langsommere|Den stopper|Den bliver kold|Kroppen skal have mere ilt.',
'f1|Forudsig: Du holder vejret et øjeblik. Hvad får du brug for bagefter?|At trække vejret|At få flere tænder|At blive høj|At sove|Lungerne skal have luft.',
'f2|Forudsig: Du lukker øjnene og lugter til en appelsin. Kan du kende den?|Ja, med næsen|Nej, ingen kan kende den|Ja, med ørerne|Ja, med tungen|Næsen lugter uden øjnene.',
'u1|Du vil mærke din puls. Hvor på kroppen kan du føle den?|På halsen eller håndleddet|På knæet eller hælen|På den store tå og foden|På albuen eller skulderen|Mærk, hvor blodet banker.',
'u1|Hvad bruger du til at måle, hvor længe du tæller pulsen?|Et ur|En lineal|En vægt|Et termometer|Tid måles med et særligt instrument.',
'u2|Hvad gør du for at finde pulsen i hvile?|Sidder stille et minut først|Løber en tur først|Hopper på stedet i et minut|Råber højt og stamper|Pulsen er lavest, når man hviler.',
'k1|Hvorfor banker hjertet hurtigere, når du løber?|Musklerne har brug for mere ilt|Hjertet er sur og vred|Hjertet vil have mere mad|Hjertet vil gerne sove og hvile sig|Hvad skal musklerne have, når de arbejder?',
'k2|Hvorfor har vi et skelet?|Det holder os oppe og beskytter os|Det gør os kolde og trætte|Det gør os sultne og sure|Det laver lyd, når vi går og løber|Uden det ville du ligne en vandmand.',
'k2|Hvorfor har vi to ører?|Så vi kan høre, hvor lyden kommer fra|Så vi ikke fryser, når det bliver vinter|Så vi kan smage meget mere|Så vi kan lugte meget mere|Hvad hjælper dig at finde en lyd i rummet?'],
t:['1|hjerte|muskel, der pumper blod rundt i kroppen|Det banker i dit bryst.|muskel','1|lunge|del af kroppen, vi trækker vejret med|Vi har to.','2|skelet|alle kroppens knogler|Det holder dig oppe.|knogle','2|puls|hjertets slag, som man kan mærke på håndleddet|Man tæller slagene i et minut.','1|muskel|del af kroppen, der kan trække sig sammen og bevæge os|Du bruger dem, når du løber.|hjerte','1|sans|det, vi bruger til at opfatte verden, fx syn og hørelse|Vi har fem.','2|knogle|hård del inde i kroppen, der holder os oppe|Skelettet er lavet af dem.|skelet','2|blod|væsken, der løber rundt i kroppen og bærer ilt|Det er rødt.'],
s:['1|Hjertet pumper blod rundt i kroppen.|j|Hvad banker i dit bryst?|','1|Lungerne bruges til at spise.|n|Hvad bruger man lungerne til?|Lungerne bruges til at trække vejret.','2|Skelettet beskytter hjernen og hjertet.|j|Kraniet og ribbenene er en del af det.|','2|Man har kun to sanser.|n|Tæl: se, høre, lugte, smage, mærke.|Vi har fem sanser.','1|Musklerne hjælper kroppen med at bevæge sig.|j|Du bruger dem, når du løber.|','1|Man hører med næsen.|n|Hvad fanger lyden?|Man hører med ørerne.','2|Pulsen er hurtigere efter en løbetur.|j|Hjertet skal pumpe mere blod.|','2|Hjernen sidder i maven.|n|Hvor sidder kraniet?|Hjernen sidder i hovedet.'],
g:['1|Jeg banker i dit bryst, og jeg pumper blod. Hvad er jeg?|Hjertet|Lungen|Mavesækken|Foden|Mærk på brystet.','1|Jeg sidder i hovedet og styrer kroppen. Hvad er jeg?|Hjernen|Hjertet|Maven|Tåen|Du tænker med mig.','2|Vi er alle dine knogler og holder dig oppe. Hvad er vi?|Skelettet|Musklerne|Lungerne|Tænderne|Vi sidder inde i kroppen.','2|Vi er to, og vi fanger lyd. Hvad er vi?|Ørerne|Øjnene|Næseborene|Tungerne|Du hører med os.','1|Jeg sidder midt i ansigtet og kan lugte. Hvad er jeg?|Næsen|Munden|Øret|Hagen|Jeg løber, når du er forkølet.'],
c:[{l:1,g:[['Øjnene','vi ser med dem','en regnbue,en stjerne,en tegning,solen'],['Ørerne','vi hører med dem','musik,et råb,regnens plasken,lyden af en klokke'],['Næsen','vi lugter med den','duften af en blomst,duften af nybagt brød,lugten af røg,lugten af sure sokker']]},{l:2,g:[['Knogler','dele af skelettet','kranie,ribben,lårben,rygrad'],['Organer','dele, der arbejder inde i kroppen','hjerte,lunge,mave,hjerne']]}],
b:[[1,'Pulsen på et minut','Hvornår er pulsen højest?','Hvornår er pulsen lavest?','Hvad er pulsen {}?',[['i hvile',70,'','pulsen i hvile'],['efter gang',90,'','pulsen efter gang'],['efter løb',130,'','pulsen efter løb'],['efter hop',110,'','pulsen efter hop']],'','forskel'],[2,'Børnenes yndlingssans','Hvilken sans kan flest børn bedst lide?','Hvilken sans kan færrest børn bedst lide?','Hvor mange børn kan bedst lide {}?',[['synet',9],['hørelsen',7],['smagen',11],['lugten',3]]],[2,'Tusind skridt på en dag','Hvem gik flest skridt?','Hvem gik færrest skridt?','Hvor mange tusind skridt gik {}?',[['Aya',5],['Noah',8],['Liam',6],['Sara',9]]]],
x:{h:'Emils løbetur',r:'Emil løber en tur i skoven. Hans hjerte banker hurtigt, og han trækker vejret dybt. Musklerne i benene arbejder hårdt. Bagefter sætter han sig ned og hviler. Så banker hjertet langsommere igen.',qs:['1|Hvor løber Emil?|I skoven|På stranden|I haven|I skolen|Læs første sætning.','1|Hvad banker hurtigt?|Hjertet|Maven|Hovedet|Næsen|Læs anden sætning.','1|Hvad arbejder hårdt?|Musklerne i benene|Øjnene og øjenvipperne|Ørerne på hovedet|Tænderne i munden|Læs tredje sætning.','2|Hvad gør Emil bagefter?|Hviler|Løber videre|Spiser is|Sover|Læs sætningen med bagefter.','2|Hvad sker der med hjertet, når han hviler?|Det banker langsommere|Det banker meget hurtigere|Det stopper|Det forsvinder|Læs den sidste sætning.']}});
const A=mkPool('d4A',{
f:['o3|Hvad er en kraft?|Et skub eller et træk|En slags lyd eller larm|En lysende farve|En slags mad eller drikke|Tænk på, hvad du gør ved en dør.|En kraft kan få noget til at bevæge sig.',
'o3|Du går foran og har en slæde efter dig i en snor. Hvilken kraft bruger du?|Du bruger et træk|Du bruger et skub|Du bruger et lys|Du bruger en lyd|Hvilken vej bevæger slæden sig i forhold til dig?',
'o3|Hvad er et led i kroppen?|Stedet, hvor to knogler mødes|En stor muskel i låret|En slags hud på knæet|Et sted i maven og tarmene|Knæet er et eksempel.',
'o3|Hvilket af disse led bevæger sig mest som et hængsel?|Knæet|Skulderen|Hoften|Håndleddet|Det kan bøje og strække, men ikke dreje meget.',
'o3|Hvorfor kan man ikke bøje en knogle?|Knoglen er hård, så bøjningen sker i leddet|Knoglen er blød, men huden holder den lige|Knoglen er hul, så den bøjer let|Knoglen er af gummi og skum|Hvor sidder bøjningen?',
'o3|Hvad trækker dig ned mod jorden, når du hopper?|Tyngdekraften|Friktionen|Det kraftige skub|Vinden|Den virker på alt på jorden.',
'o3|Hvad sker der med en bold, der ruller på græs?|Friktionen bremser den|Den ruller for evigt og altid|Den bliver til sten|Den flyver|Græs gnider mod bolden.',
'o3|Hvad gør musklerne, når de arbejder?|De trækker sig sammen|De bliver til knogler|De bliver kolde|De holder op med at virke|Tænk på, hvad din arm gør, når den bøjes.',
'o3|Hvad sker der, når musklen på forsiden af overarmen trækker sig sammen?|Armen bøjes|Armen flyver væk|Armen bliver kort for evigt|Armen bliver til knogle|Du bruger dem, når du løfter en bog.',
'o3|Hvorfor er det nemmere at gå på is med sko, der har dybe mønstre?|Der er mere friktion|Der er mindre tyngdekraft|Isen bliver varm|Skoene er lette|Hvad hjælper mod at glide?',
'f3|Forudsig: Du skubber en bold og en tung sten med samme kraft. Hvad ruller længst?|Bolden|Stenen|Begge lige langt|Ingen af dem|Hvad er let og rundt?',
'f3|Forudsig: Du ruller en bold på græs og på glat is. Hvor ruller den længst?|På isen|På græsset|Lige langt|Slet ikke|Is er mere glat, så der er mindre friktion.',
'f3|Forudsig: Tre børn trækker i et reb mod ét barn. Hvem vinder?|De tre børn|Det ene barn|Ingen|Rebet går i stykker|Flere kræfter lægges sammen.',
'u3|Du vil måle, hvor langt en bold ruller. Hvad bruger du?|Et målebånd|Et ur|Et termometer|En vægt|Længde måles i meter og centimeter.',
'u3|Du vil teste friktion. Hvordan kan du få en klods til at glide langs flere slags underlag?|Trække den over hvert underlag med samme kraft|Kaste den så langt, du kan, og måle med et bånd|Hælde saft på den og vente|Sætte den i en kasse uden at trække|Du skal gøre det samme hver gang.',
'u3|Hvad skal være ens, når du tester forskellige underlag?|Klodsen og trækket|Underlaget|Farven på klodsen|Størrelsen på rummet|Kun underlaget må være forskelligt.',
'k3|Hvorfor ruller bolden længere på isen?|Der er mindre friktion|Isen er helt varm|Isen trækker bolden til sig|Isen er meget tung|Friktion bremser bevægelse.',
'k3|Hvorfor kan vi bøje knæene?|Knoglerne mødes i et led|Knæet er blødt hele vejen|Knæet er hult|Knoglerne er bløde|Hvor mødes to knogler?',
'k3|Hvorfor falder en bold ned, når du kaster den op?|Tyngdekraften trækker den mod jorden|Bolden bliver meget træt|Bolden vil gerne hjem igen|Luften skubber bolden langsomt ned|Hvad trækker alt mod jorden?'],
t:['3|kraft|et skub eller et træk|Den får ting til at flytte sig.|skub,træk,tyngdekraft','3|skub|en kraft, der flytter noget væk fra dig|Du bruger det, når du åbner en tung dør udad.|kraft','3|træk|en kraft, der flytter noget hen mod dig|Du bruger det, når du åbner en skuffe.|kraft,tyngdekraft','3|friktion|kraft, der bremser, når to ting gnider mod hinanden|Den gør, at en bold stopper på græs.|kraft','3|led|stedet, hvor to knogler mødes|Knæet og albuen er eksempler.','3|tyngdekraft|kraft, der trækker alt mod jorden|Den får ting til at falde ned.|kraft,træk','3|bevægelse|når noget skifter sted eller retning|En bold, der ruller, er et eksempel.','3|newton|enhed for kraft|Den er opkaldt efter en forsker.'],
s:['3|Et skub er en kraft.|j|Tænk på at skubbe en vogn.|','3|Friktion får ting til at glide hurtigere.|n|Hvad gør friktion ved en bold?|Friktion bremser.','3|Tyngdekraften trækker alt mod jorden.|j|Hvorfor falder ting ned?|','3|Et led er stedet, hvor to knogler mødes.|j|Tænk på knæet.|','3|Man kan ikke mærke kræfter.|n|Mærk, når du skubber en tung ting.|Man kan mærke kræfter, fx når man skubber.','3|Muskler kan trække, men ikke skubbe.|j|Tænk på, hvordan du bøjer og strækker armen.|','3|Sko med dybe mønstre giver mere friktion.|j|Hvad hjælper mod at glide?|','3|En bold i luften har ingen tyngdekraft på sig.|n|Hvorfor falder bolden ned igen?|Tyngdekraften virker altid.'],
g:['3|Jeg trækker alt mod jorden. Hvad er jeg?|Tyngdekraften|Friktionen|Den stærke vind|Lyset|Jeg får æbler til at falde.','3|Jeg bremser, når to ting gnider mod hinanden. Hvad er jeg?|Friktion|Tyngdekraft|Varme|Lyd|Jeg er stor på sandpapir.','3|Jeg er stedet, hvor to knogler mødes. Hvad er jeg?|Et led|En muskel|En hud|En tand|Knæet er et af mig.','3|Jeg er et skub eller et træk. Hvad er jeg?|En kraft|En lyd|En farve|En duft|Jeg får ting til at bevæge sig.'],
c:[{l:3,g:[['Skub','man skubber væk fra sig','køre en trillebør,sparke til en bold,lukke en skuffe,give fart på en gynge'],['Træk','man trækker hen mod sig','åbne en skuffe,hejse et flag,hive i en snor,få en slæde efter sig i et reb']]},{l:3,g:[['Mere friktion','underlag med meget friktion','græs,ru asfalt,gummi,sandpapir'],['Mindre friktion','underlag med lidt friktion','is,sæbe,olie,våde fliser']]}],
b:[[3,'Boldens rulning','Hvilket underlag rullede bolden længst på?','Hvilket underlag rullede bolden kortest på?','Hvor langt rullede bolden på {}?',[['græs',6],['sand',2],['is',15],['asfalt',10]],'m','forskel'],[3,'Kast med en bold','Hvem kastede længst?','Hvem kastede kortest?','Hvor langt kastede {}?',[['Alma',12],['Jonas',15],['Nour',9],['Elias',11]],'m','forskel'],[3,'Træk i en klods','Hvilket underlag kræver mest træk?','Hvilket underlag kræver mindst træk?','Hvor mange newton skal der til på {}?',[['gulv',4],['tæppe',9],['sandpapir',12],['plast',2]],'N','forskel']],
x:{h:'Kræfter på legepladsen',r:'På legepladsen bruger børnene kræfter hele tiden. Når Maja skubber gyngen, bevæger den sig frem. Når Ali trækker i rebet, kommer vognen hen til ham. På rutsjebanen er der lidt friktion, så man ikke glider for hurtigt. Tyngdekraften trækker børnene ned ad banen.',qs:['3|Hvad gør Maja ved gyngen?|Skubber|Trækker|Maler|Spiser|Læs anden sætning.','3|Hvad gør Ali?|Trækker i rebet|Skubber den store gynge|Kaster bolden|Cykler|Læs tredje sætning.','3|Hvorfor glider man ikke for hurtigt?|Der er lidt friktion|Der er ingen tyngdekraft|Der er ingen luft|Banen er varm|Læs sætningen om rutsjebanen.','3|Hvad trækker børnene ned ad banen?|Tyngdekraften|Friktionen|Det kraftige skub|Vinden|Læs den sidste sætning.','3|Hvilken kraft bruger Ali, når han får vognen hen til sig?|Et træk|Et skub|Et lys|En lyd|Hvad gør Ali med rebet?']}});
del('d','nkrop',B,A,[['Opdag: Hjerte og lunger','Opdag: Kroppen i bevægelse'],['Fagord: kroppen','Fagord: kræfter'],['Inde i kroppen','Kræfter og led'],['Sortér: Sanserne','Sortér: skub, træk og friktion'],['Undersøg som en forsker: Puls','Undersøg som en forsker: Friktion'],['Aflæs: Pulsen og sanserne','Aflæs: Kræfter og målinger'],['Hav det sjovt: Gæt kropsdelen','Hav det sjovt: Gæt kraften'],['Skriv selv: Når jeg løber','Skriv selv: Kræfter i min leg']],[null,null,'n2_kr','n2_sa',null,null,null,null],
[{p:'Skriv om, hvad der sker i din krop, når du løber. Brug ordene hjerte, lunger og muskler.',b:['Jeg har brugt ordene hjerte, lunger og muskler.','Jeg har skrevet, hvad der sker med pulsen.']},{p:'Skriv om en leg, hvor du bruger skub, træk og friktion. Forklar, hvad kræfterne gør.',b:['Jeg har skrevet, hvad legen hedder.','Hver sætning starter med stort bogstav og slutter med punktum.'],a:['Jeg har brugt mindst to af ordene skub, træk og friktion.','Jeg har forklaret, hvad kraften får til at ske.']}]);}
/* ===== Del 5: Sundhed og tænder (Basis) · Sundhed og måling (Avanceret) ===== */
{const B=mkPool('e5B',{
f:['o1|Hvor mange gange om dagen skal man børste tænder?|To gange|Aldrig|Hver uge|Kun i weekenden|Både morgen og aften.',
'o1|Hvad er sundt at drikke, når man er tørstig?|Vand|Sodavand|Saft|Kakao|Det kommer ud af hanen.||💧',
'o2|Hvilken mad er sund at spise hver dag?|Grøntsager og frugt|Slik og kager|Chips og kold sodavand|Is og lakrids|Det vokser på marken eller i træerne.',
'o2|Hvad skader tænderne mest?|Sukker|Vand|Gulerødder|Mælk|Det er sødt.',
'o1|Hvad bruger man til at børste tænder?|Tandbørste og tandpasta|Vaskebørste og sæbe|Kam og vand|Svamp og shampoo i badet|Man har den i munden.||🪥',
'o1|Hvad kalder man de første tænder, børn får?|Mælketænder|Sukkertænder|Voksentænder|Grøntænder|De falder ud, når man bliver seks eller syv år.',
'o2|Hvad gør tandlægen?|Tjekker tænderne|Måler vægt|Syr tøj og knapper|Klipper hår|Man går dertil et par gange om året.',
'o2|Hvorfor er søvn vigtig?|Kroppen hviler og vokser|Kroppen bliver helt kold|Man bliver mindre og mindre|Maden forsvinder fra køleskabet|Du er træt uden den.',
'o1|Hvad skal man gøre, før man spiser?|Vaske hænder|Hoppe|Synge en sang|Løbe|Der kan sidde bakterier på hænderne.',
'o1|Hvad er sundt at spise?|Æblet|Slikkepinden|Kagen|Chipsen|Det vokser på et træ.||🍎',
'o2|Hvor mange timer sover et skolebarn gerne om natten?|Ti timer|To timer|Fire timer|Tyve timer|Det er næsten halvdelen af et døgn.',
'o2|Hvad får man af at bevæge sig hver dag?|Stærke muskler og et godt hjerte|Svage knogler og dårlig ryg|Flere huller i tænderne|Længere negle og længere hår|Idræt er sundt.',
'f1|Forudsig: Du glemmer at børste tænder i flere uger. Hvad kan der ske?|Der kommer huller i tænderne|Tænderne bliver til guld|Tænderne bliver større|Tænderne forsvinder med det samme|Sukker og bakterier skader tænderne.',
'f1|Forudsig: Du vasker ikke hænder, før du spiser. Hvad kan der ske?|Du kan blive syg|Du bliver stærkere|Du bliver højere|Ingenting kan ske|Der kan sidde bakterier på hænderne.',
'f2|Forudsig: Du løber ti minutter hver dag i en måned. Hvad sker der med din kondition?|Den bliver bedre|Den bliver dårligere|Den forsvinder|Den bliver til en sten|Kroppen bliver stærkere af at træne.',
'u1|Du vil teste, hvor længe du børster tænder. Hvad bruger du?|Et timeglas eller et ur|En lineal eller en kam|En vægt eller en kande|Et termometer eller en tang|Tid måles med et særligt instrument.',
'u1|Hvad skriver du i en tabel over en uge med sunde vaner?|Hvor mange dage du børstede tænder|Hvad dine sko hedder og koster|Hvor høj din far er i dag|Hvad bilen hedder derhjemme|Du tæller dage med en sund vane.',
'u2|Hvor længe bør man børste tænder?|To minutter|To sekunder|To timer|To dage|Det er lidt kortere end en almindelig sang.',
'k1|Hvorfor skal man børste tænder?|For at fjerne mad og bakterier|For at gøre dem røde og lyse|For at gøre dem bløde og bøjelige|For at gøre dem mindre og kortere|Hvad bliver siddende efter maden?',
'k2|Hvorfor er det sundt at spise frugt og grønt?|Det giver kroppen vitaminer|Det gør tænderne helt sorte|Det gør kroppen meget sulten|Det gør huden helt grøn|Kroppen har brug for mange slags mad.',
'k2|Hvorfor skal man vaske hænder?|For at fjerne bakterier|For at gøre hænderne små|For at tørre op|For at lave lyd|Hvad kan sidde på hænder?'],
t:['1|mælketand|en af de første tænder, man får som barn|De falder ud, når man bliver seks eller syv.','1|sukker|noget sødt, som er dårligt for tænderne|Det er i slik og sodavand.','2|bakterie|lille levende ting, man ikke kan se|Den kan give huller i tænder.','2|hygiejne|at holde sig ren for at holde sig rask|Det er at vaske hænder og børste tænder.','1|kost|den mad, man spiser|Den skal være sund.','1|tandlæge|en person, der passer på tænderne|Man går til undersøgelse et par gange om året.','2|vitamin|stof i mad, som kroppen har brug for|Frugt og grønt har meget af det.','2|kondition|hvor godt hjerte og lunger kan klare at arbejde|Man får den bedre af at træne.'],
s:['1|Man skal børste tænder to gange om dagen.|j|Tænk på morgen og aften.|','1|Slik er sundt at spise hver dag.|n|Hvad er sukker?|Slik skal man kun spise sjældent.','2|Bakterier kan give huller i tænderne.|j|Hvad kan sidde på tænderne?|','2|Man bliver stærk af at sove for lidt.|n|Hvornår hviler kroppen?|Man har brug for søvn.','1|Vand er sundt at drikke.|j|Hvad er bedst, når man er tørstig?|','1|Man behøver ikke vaske hænder.|n|Hvad kan der sidde på hænderne?|Man skal vaske hænder.','2|Frugt og grønt indeholder vitaminer.|j|Hvad har kroppen brug for?|','2|Voksentænder kommer før mælketænder.|n|Hvilke tænder får man først?|Mælketænder kommer først.'],
g:['1|Jeg er rund og rød og vokser på et træ. Du må gerne spise mig hver dag. Hvad er jeg?|Et æble|En bold|Et stykke slik|En kage|Jeg er frugt.','1|Jeg bruges to gange om dagen i munden og har børster. Hvad er jeg?|En tandbørste|En kam til håret|En ske til suppe|En sko til foden|Jeg skal give tænderne et bad.','2|Jeg kommer ud af hanen og er sund at drikke. Hvad er jeg?|Vand|Saft|Cola|Sodavand|Jeg er klar og har ingen farve.','2|Vi falder ud, når du er cirka seks år. Hvad er vi?|Mælketænder|Lange negle|Hår|Øjne|Vi sidder i munden.','1|Jeg er hvid og sidder i munden og tygger. Hvad er jeg?|En tand|En negl|En fod|Et øre|Tandlægen kigger på mig.'],
c:[{l:1,g:[['Sundt','mad, der er sund hver dag','æble,gulerod,vand,fuldkornsbrød'],['Usundt','mad, man kun skal spise sjældent','slik,chips,sodavand,kage']]},{l:2,g:[['Godt for tænderne','ting, der passer på tænderne','tandbørste,tandtråd,vand,tandlæge'],['Dårligt for tænderne','ting, der skader tænderne','sukker,lakrids,saft,karamel']]}],
b:[[1,'Frugt i klassen','Hvilken frugt spiste klassen mest af?','Hvilken frugt spiste klassen mindst af?','Hvor mange stykker {} spiste klassen?',[['æbler',12],['bananer',9],['pærer',4],['appelsiner',7]]],[2,'Søvn om natten','Hvem sov længst?','Hvem sov kortest?','Hvor mange timer sov {}?',[['Ida',10],['Karl',9],['Zara',11],['Omar',8]],'timer'],[2,'Drikkevand i klassen','Hvilken dag drak klassen mest vand?','Hvilken dag drak klassen mindst vand?','Hvor mange glas drak klassen {}?',[['mandag',14],['tirsdag',18],['onsdag',11],['torsdag',20]]]],
x:{h:'Hos tandlægen',r:'Aisha skal til tandlægen. Tandlægen tjekker hendes tænder med et lille spejl. Der er ingen huller. Aisha børster tænder to gange om dagen. Til sidst får hun en ballon, fordi hun var så sej.',qs:['1|Hvor skal Aisha hen?|Til tandlægen|Til bageren|Til biografen|Til lægen|Læs første sætning.','1|Hvad bruger tandlægen til at kigge?|Et lille spejl|En stor hammer|En saks|En ske|Læs anden sætning.','1|Hvor mange huller er der?|Ingen|To|Fem|Ti|Læs tredje sætning.','2|Hvor tit børster Aisha tænder?|To gange om dagen|Én gang om ugen eller mindre|Aldrig|Hver time|Læs fjerde sætning.','2|Hvad får Aisha til sidst?|En ballon|En stor kage|En bog|En sko|Læs den sidste sætning.']}});
const A=mkPool('e5A',{
f:['o3|Hvilken enhed bruger man til at måle, hvor længe man sover?|Timer|Meter|Kilo|Grader|Tænk på tid.',
'o3|Hvad måles i kilo?|Hvor tung man er|Hvor høj man er|Hvor varm man er|Hvor længe man sover|Det er det, en vægt viser.',
'o3|Hvad måles i centimeter?|Hvor høj man er|Hvor tung man er|Hvor varm man er|Hvor meget man drikker|Det er det, en lineal viser.',
'o3|Hvad måler et termometer?|Temperatur|Højde og længde|Vægt|Tid|Det viser, om det er varmt eller koldt.',
'o3|Hvor meget vand bør et barn cirka drikke hver dag?|Omkring en til to liter|Omkring ti liter|Omkring en teskefuld|Omkring hundrede liter hver dag|Det er nogle flasker.',
'o3|Hvad er en vane?|Noget, man gør igen og igen|Noget, man kun gør én gang|En slags sygdom, man får|En slags mad, man spiser|At børste tænder hver dag er en.',
'o3|Hvorfor måler man pulsen i et helt minut?|Så man kan sammenligne|Så den bliver højere|Så den bliver lavere|Så den helt forsvinder|Alle skal måle lige længe.',
'o3|Hvad sker der med hvilepulsen, når konditionen bliver bedre?|Den bliver lavere|Den bliver højere|Hjertet stopper|Hjertet banker uden blod|Et trænet hjerte pumper mere ved hvert slag.',
'o3|Hvad bruger man en tabel til?|At samle tal, så man kan sammenligne|At male flotte billeder af alle tallene|At lave lyd med tal|At bage kager med tal|Rækker og søjler gør tal nemme at læse.',
'o3|Hvorfor er det vigtigt at sove nok?|Kroppen og hjernen kan hvile og vokse|Kroppen bliver helt kold og stiv|Man bliver mindre og mindre|Man bliver sulten og sur|Hvordan har du det efter for lidt søvn?',
'f3|Forudsig: Du måler din puls i hvile og efter 20 hop. Hvornår er den højest?|Efter hoppene|I hvile|Lige højt begge gange|Hverken eller|Hjertet arbejder mest, når du bevæger dig.',
'f3|Forudsig: Du sover seks timer i én uge og ti timer i en anden. Hvilken uge er du mest frisk?|Ugen med ti timer|Ugen med seks timer|Lige frisk begge uger|Ingen af ugerne|Hvornår får kroppen mest hvile?',
'f3|Forudsig: Du tæller, hvor mange glas vand du drikker i en uge. Hvad kan du bruge tallene til?|At se, om du drikker nok|At se, hvor høj du er|At måle din puls|At se, hvor gammel du er|Tallene handler om, hvor meget du drikker.',
'u3|Du vil måle en puls. Hvad skal du bruge?|Et ur og dine fingre|En lineal og en tallerken|En vægt og en skål|Et termometer og en kande|Du tæller slag i et minut.',
'u3|Hvordan laver du en rimelig sammenligning af pulsen før og efter hop?|Måler lige længe hver gang|Måler kort i hvile og længe efter hop|Gætter|Måler kun efter hop|Brug samme tid begge gange.',
'u3|Hvad gør du med dine resultater?|Skriver dem i en tabel|Smider dem ud med det samme|Synger dem højt for klassen|Maler dem på en væg|Så kan du se og sammenligne dem.',
'k3|Hvorfor bliver pulsen højere efter motion?|Musklerne skal bruge mere ilt|Hjertet bliver træt af at banke|Blodet bliver koldt og tykt|Lungerne bliver små og bløde|Hvad skal musklerne have, når de arbejder?',
'k3|Hvorfor skal man drikke nok vand?|Kroppen har brug for væske|Vand gør huden blå|Vand er det eneste, der er sundt|Vand gør tænder sorte|Kroppen mister vand, når man sveder.',
'k3|Hvorfor skal man måle flere gange?|Så man kan se, om resultatet passer|Så tallet bliver rigtig stort|Så man kan gætte sig frem|Så man kan blive helt træt|Gentagelse gør en måling mere pålidelig.'],
t:['3|måling|at finde et tal for, hvor meget eller hvor langt noget er|Du bruger en lineal eller en vægt.','3|enhed|det, man måler i, fx cm eller kg|Længde har en, vægt har en anden.','3|tabel|rækker og søjler med tal og navne|Man bruger den til at sammenligne.','3|puls|hjertets slag pr. minut|Den kan mærkes på håndleddet.','3|vane|noget, man gør igen og igen|Fx at børste tænder hver aften.','3|kondition|hvor godt hjerte og lunger kan klare at arbejde|Man får den bedre af at træne.','3|væske|noget flydende, som vand og saft|Kroppen har brug for den hver dag.','3|søvn|hvile, hvor kroppen og hjernen genopbygges|Et skolebarn har brug for omkring ti timer.'],
s:['3|Pulsen måles i slag pr. minut.|j|Hvor længe tæller man?|','3|Et termometer måler tid.|n|Hvad hedder instrumentet til tid?|Et ur måler tid.','3|Man kan bruge en tabel til at sammenligne tal.|j|Tænk på rækker og søjler.|','3|Børn sover mindre end voksne.|n|Hvem har brug for mest søvn?|Børn sover mere end voksne.','3|Kondition er, hvor godt hjerte og lunger kan klare at arbejde.|j|Tænk på at løbe.|','3|Man måler vægt i meter.|n|Hvad måler meter?|Vægt måles i kilo.','3|En vane er noget, man gør igen og igen.|j|Tænk på at børste tænder.|','3|Hvilepuls måles, når man løber.|n|Hvile betyder at slappe af.|Hvilepulsen måles, når man sidder stille.'],
g:['3|Jeg måler temperaturen. Hvad er jeg?|Et termometer|En lang lineal|Et ur|En vægt|Jeg viser grader.','3|Jeg viser, hvad klokken er. Hvad er jeg?|Et ur|Et termometer|En vægt|En lineal|Jeg måler tid.','3|Jeg viser, hvor tungt noget er. Hvad er jeg?|En vægt|Et ur|En lineal|En bold|Jeg bruger kilo.','3|Jeg har rækker og søjler og samler resultater. Hvad er jeg?|En tabel|En bog|En kasse|En sang|Jeg gør tal nemme at læse.'],
c:[{l:3,g:[['Måler tid','ting, man måler tid med','ur,stopur,timeglas,solur'],['Måler længde','ting, man måler længde med','lineal,målebånd,tommestok,meterstok']]},{l:3,g:[['Sunde vaner','vaner, der er gode for kroppen','sove nok,drikke vand,bevæge sig,børste tænder'],['Usunde vaner','vaner, der ikke er gode for kroppen','spise meget slik,sove for lidt,aldrig motion,springe tandbørsten over']]}],
b:[[3,'Puls i hvile og efter motion','Hvornår er pulsen højest?','Hvornår er pulsen lavest?','Hvad er pulsen {}?',[['i hvile',72,'','pulsen i hvile'],['efter gang',88,'','pulsen efter gang'],['efter løb',140,'','pulsen efter løb'],['efter cykling',120,'','pulsen efter cykling']],'','forskel'],[3,'Søvn en uge','Hvilken dag sov Selma længst?','Hvilken dag sov Selma kortest?','Hvor mange timer sov Selma {}?',[['mandag',9],['tirsdag',10],['onsdag',8],['torsdag',11],['fredag',7]],'timer'],[3,'Højde i klassen','Hvem er højest?','Hvem er lavest?','Hvor høj er {}?',[['Aya',128],['Liam',132],['Maja',125],['Omar',130]],'cm','forskel']],
x:{h:'Pulsmåling i gymnastik',r:'I gymnastik måler klassen sin puls. Først sidder børnene stille i et minut. Alis hvilepuls er 72 slag. Derefter løber de rundt i tre minutter. Alis puls er nu 140 slag. Børnene skriver tallene i en tabel og sammenligner dem.',qs:['3|Hvad gør børnene først?|Sidder stille|Løber|Tegner|Spiser frokost|Læs anden sætning.','3|Hvad er Alis hvilepuls?|72 slag|140 slag|12 slag|50 slag|Læs tredje sætning.','3|Hvor længe løber de?|Tre minutter|Tre sekunder|Tre timer|Tre dage|Læs fjerde sætning.','3|Hvad er Alis puls efter løbeturen?|140 slag|72 slag|20 slag|100 slag|Læs femte sætning.','3|Hvad gør børnene med tallene?|Skriver dem i en tabel|Smider dem ud med det samme|Synger dem højt for klassen|Maler dem på en væg|Læs den sidste sætning.']}});
del('e','nkrop',B,A,[['Opdag: Sund mad','Opdag: Mål din sundhed'],['Fagord: sundhed og tænder','Fagord: måling'],['Tænderne','Sundhed og måling'],['Sund mad og gode vaner','Sortér: sunde vaner og enheder'],['Undersøg som en forsker: Pas på tænderne','Undersøg som en forsker: Pulsen'],['Aflæs: Sunde vaner','Aflæs: Tabeller om kroppen'],['Hav det sjovt: Sunde gåder','Hav det sjovt: Mål og vej'],['Skriv selv: En sund dag','Skriv selv: Min sunde uge']],[null,null,'n2_ta','n2_su',null,null,null,null],
[{p:'Skriv om en sund dag. Hvad spiser og drikker du, og hvornår børster du tænder?',b:['Jeg har skrevet mindst to sunde ting.','Jeg har skrevet, hvornår jeg børster tænder.']},{p:'Skriv om en uge med sunde vaner. Hvad vil du måle, og hvilken enhed bruger du?',b:['Jeg har skrevet, hvad jeg vil måle.','Hver sætning starter med stort bogstav og slutter med punktum.'],a:['Jeg har skrevet en enhed, fx timer eller liter.','Jeg har forklaret, hvorfor målingen er nyttig.']}]);}
/* ===== Del 6: Vand og vejr (Basis) · Vand og vejr: måle med enheder (Avanceret) ===== */
{const B=mkPool('f6B',{
f:['o1|Hvad er is?|Frosset vand|Varm luft og damp|Salt|Sand|Det er hårdt og koldt.||🧊',
'o1|Hvad sker der med is i solen?|Den smelter|Den bliver hårdere|Den bliver til sand|Den bliver sort|Solen er varm.',
'o2|Hvad kalder man vand, der er blevet til en luftart?|Vanddamp|Is|Sne og hagl|Regn|Det kommer op i luften, når en vandpyt tørrer.',
'o2|Hvad sker der med vand, når det bliver koldere end nul grader?|Det bliver til is|Det bliver til damp|Det forsvinder|Det bliver til sand|Det fryser.',
'o1|Hvad kalder man vand, der falder fra skyerne?|Regn|Sand|Støv|Jord|Man tager paraply på.||🌧️',
'o1|Hvad er sne?|Små krystaller af is|Hvidt sand|Koldt sukker og salt|Hvidt støv|Det falder om vinteren.||❄️',
'o2|Hvilket instrument måler temperatur?|Termometer|Vindmåler|Lineal|Køkkenvægt|Det viser grader.||🌡️',
'o2|Ved hvor mange grader fryser vand?|Nul grader|Tyve grader|Halvtreds grader|Hundrede grader|Hvad viser termometret, når der er is på søen?',
'o1|Hvad viser en vejrhane?|Hvorfra vinden kommer|Hvad klokken er|Hvor varmt det er|Hvor meget det regner|Den drejer rundt på taget.',
'o1|Hvad bruger man til at måle regn?|Et regnmål|Et ur|En vægt|Et termometer|Det er et glas, der står ude.',
'o2|Hvad er skyer lavet af?|Små vanddråber|Vat og uld|Røg og støv|Sand og sten|Tænk på, hvad der falder ned fra dem.',
'o2|Hvad sker der med vand i en kedel, der koger?|Det bliver til damp|Det bliver til is|Det bliver til sand|Det bliver til sne|Man ser noget stige op fra kedlen.',
'o1|I hvilken årstid er det som regel koldest?|Vinter|Sommer|Efterår|Forår|Der kan komme sne.',
'o1|Hvad kan solen gøre ved en vandpyt?|Tørre den ud|Gøre den til is|Gøre den til sne|Gøre den dybere|Vandet bliver til damp.',
'o2|Hvilke tre former kan vand have?|Is, vand og damp|Is, sne og hagl|Regn, sne og tåge|Sand, vand og luft|Fast, flydende og som luft.',
'o2|Hvad er en regnbue?|Lys, der brydes i vanddråber|Et maleri på himlen|En slags sky af sne|En slags vind og storm|Den kommer, når solen skinner, og det regner.||🌈',
'f1|Forudsig: Du sætter en kop vand i fryseren. Hvad sker der?|Vandet bliver til is|Vandet bliver til damp|Vandet forsvinder|Vandet bliver varmt|Fryseren er meget kold.',
'f1|Forudsig: Du lægger en isterning i din hånd. Hvad sker der?|Den smelter|Den bliver større|Den bliver hårdere|Den bliver til sten|Hånden er varm.',
'f2|Forudsig: Du sætter et glas vand på en varm radiator i nogle dage. Hvad sker der?|Der bliver mindre vand|Der bliver mere vand|Det bliver til is|Det bliver til sand og støv|Noget af vandet bliver til damp.',
'u1|Du vil måle, hvor meget det regner. Hvad sætter du ud?|Et glas med streger på|Et ur med visere|En vægt med en viser|En kam og en børste|Regnen samles i det.',
'u1|Du vil måle temperaturen ude. Hvad bruger du?|Et termometer|En lang lineal|Et ur|En vægt|Det viser grader.',
'u2|Hvad gør du hver dag, når du følger vejret?|Skriver tallene i en tabel|Glemmer dem igen|Gemmer dem i lommen og glemmer|Kigger kun ud af vinduet|En forsker skriver sine målinger ned.',
'k1|Hvorfor smelter isen i solen?|Solen gør den varm|Solen gør den kold|Isen vil smelte|Isen er træt|Hvad gør varme ved is?',
'k2|Hvorfor kommer der dug på en kold flaske?|Damp fra luften bliver til vand|Flasken lækker lidt vand|Flasken sveder sukker ud|Flasken laver is inde i sig|Hvad sker der med damp, der rammer noget koldt?',
'k2|Hvorfor er der skyer?|Damp er blevet til små vanddråber|Der er røg fra bålet nede på jorden|Der er is på himlen|Der er sand i luften|Tænk på, hvad der sker med damp, når den bliver kold.'],
t:['1|smelte|at is bliver til vand|Det sker, når det bliver varmt.','1|is|vand, der er frosset og hårdt|Den ligger i fryseren.','2|damp|vand som luftart, man ikke kan se|Det kommer op i luften, når en vandpyt tørrer.','2|temperatur|hvor varmt eller koldt noget er|Man måler den i grader.','1|fryse|at vand bliver til is|Det sker, når det er meget koldt.','1|vejr|om det regner, blæser eller er solskin|Man kigger ud ad vinduet.','2|termometer|instrument, der måler temperatur|Der står tal på.','2|fordampe|at vand bliver til damp|Det sker, når vandet bliver varmt.'],
s:['1|Is er frosset vand.|j|Hvad sker der med vand i fryseren?|','1|Damp er is.|n|Er damp hård og kold?|Damp er vand som luft.','2|Vand fryser ved nul grader.|j|Hvad viser termometret, når der er is?|','2|Skyer er lavet af sand.|n|Hvad er skyer lavet af?|Skyer er lavet af små vanddråber.','1|Sne falder om sommeren.|n|Hvornår er det koldt?|Sne falder, når det er koldt.','1|Et termometer måler temperatur.|j|Hvad viser det?|','2|Når is smelter, bliver det til vand.|j|Tænk på en isterning i solen.|','2|Vand kan være is, vand og damp.|j|Tænk på tre former.|'],
g:['1|Jeg er hvid og kold og falder om vinteren. Hvad er jeg?|Sne|Regn|Sand|Mel|Man kan lave snemænd af mig.','1|Jeg falder fra skyerne og fylder vandpytter. Hvad er jeg?|Regn|Sne|Is|Sand|Man tager gummistøvler på.','2|Jeg er vand, der er frosset. Hvad er jeg?|Is|Damp|Regn|Tåge|Jeg smelter i solen.','2|Jeg kommer, når vand bliver meget varmt, og jeg stiger op i luften. Hvad er jeg?|Damp|Is|Sne|Sand|Jeg er vand som luftart.','1|Jeg måler, hvor varmt det er. Hvad er jeg?|Et termometer|Et ur|En vægt|En lang lineal|Jeg viser grader.'],
c:[{l:1,g:[['Fast','vand som is','isterning,istap,sne,hagl'],['Flydende','vand som væske','regn,havvand,vandpyt,flodvand']]},{l:2,g:[['Varmt vejr','ting, der hører til varmt vejr','sol,solcreme,badetøj,sommerhede'],['Koldt vejr','ting, der hører til koldt vejr','sne,vanter,hue,frost']]}],
b:[[1,'Regn i en uge','Hvilken dag regnede det mest?','Hvilken dag regnede det mindst?','Hvor mange mm regnede det {}?',[['mandag',5],['tirsdag',12],['onsdag',2],['torsdag',8]],'mm'],[2,'Temperaturen i en uge','Hvilken dag var varmest?','Hvilken dag var koldest?','Hvor mange grader var der {}?',[['mandag',12],['tirsdag',15],['onsdag',9],['torsdag',17],['fredag',11]],'grader','forskel'],[2,'Vejret i en måned','Hvilket vejr var der flest dage af?','Hvilket vejr var der færrest dage af?','Hvor mange dage var der {}?',[['solskin',12],['regn',8],['skyer',7],['sne',3]]]],
x:{h:'Isterningen',r:'Mikkel tager en isterning ud af fryseren. Den er hård og kold. Han lægger den i en skål i solen. Efter lidt tid er isterningen blevet mindre, og der er vand i skålen. Til sidst er der kun vand i skålen.',qs:['1|Hvor tager Mikkel isterningen fra?|Fryseren|Køleskabet|Haven|Tasken|Læs første sætning.','1|Hvordan er isterningen i starten?|Hård og kold|Blød og varm|Våd og varm|Gul og sød|Læs anden sætning.','1|Hvor lægger han isterningen?|I solen|I fryseren|I skyggen|I vasken|Læs tredje sætning.','2|Hvad sker der efter lidt tid?|Isterningen bliver mindre|Isterningen bliver større|Isterningen bliver rød|Isterningen bliver til sne|Læs fjerde sætning.','2|Hvad er der i skålen til sidst?|Vand|Is|Sne|Sand|Læs den sidste sætning.']}});
const A=mkPool('f6A',{
f:['o3|Hvilken enhed bruger man til temperatur?|Grader Celsius|Meter og centimeter|Kilo og gram|Liter og deciliter|Der står et lille tal og en grad.',
'o3|Hvilken enhed bruger man til nedbør?|Millimeter|Kilo|Timer og minutter|Grader|Regnen samles i et glas med streger.',
'o3|Hvilken enhed bruger man til mængden af vand i en flaske?|Liter|Meter|Gram|Grader|Tænk på en sodavandsflaske.',
'o3|Hvad kalder man det, når vand bliver til damp?|Fordampning|Frysning|Smeltning|Pakning|Tænk på en pyt, der tørrer ud.',
'o3|Hvad kalder man det, når damp bliver til vanddråber?|Kondensering|Fordampning|Frysning|Smeltning|Dug på et koldt glas er et eksempel.',
'o3|Hvad hedder vandets rejse fra hav til sky til regn og tilbage?|Vandets kredsløb|Vandets dans|Regnrunden|Havets tur|Det går rundt som en ring.',
'o3|Hvad er tåge?|Små vanddråber tæt ved jorden|Røg fra et stort bål|Hvidt sand og støv|Frosne stenbrokker i luften|Den er som en sky, men nede ved jorden.',
'o3|Hvor mange deciliter er der i en liter?|Ti|Én|Hundrede|Tusind|Tænk på ti små glas, der fylder en kande.',
'o3|Hvad sker der med vand ved minusgrader?|Det fryser til is|Det bliver til damp|Det bliver varmt|Det bliver til sand|Under nul er det frost.',
'o3|Hvad bruges et regnmål til?|At måle, hvor meget det regner|At måle, hvor hårdt det blæser|At måle, hvor varmt det er|At måle tiden på dagen|Regnen samles i glasset.',
'f3|Forudsig: Du lader en skål vand stå åbent i et varmt rum i en uge. Hvad sker der?|Vandstanden bliver lavere|Vandstanden bliver højere|Vandstanden er den samme|Skålen fyldes af is|Vand fordamper langsomt.',
'f3|Forudsig: Du sætter et koldt glas ind i en varm stue. Hvad sætter sig på glasset?|Små vanddråber|Sne og is|Røg og støv|Sand og sten|Damp i luften rammer det kolde glas.',
'f3|Forudsig: En vandpyt er 4 mm dyb en morgen. Hvad sker der, hvis solen skinner hele dagen?|Pytten bliver lavere|Pytten bliver dybere|Pytten bliver til is|Pytten bliver til sand|Vandet fordamper.',
'u3|Du vil måle regn i en uge. Hvad skal du bruge?|Et regnmål og en tabel|Et ur og en tung pose|En vægt og en saks|En skovl og en spand|Regnmålet har streger i millimeter.',
'u3|Hvordan måler du temperatur på en fair måde?|Samme sted og samme tidspunkt hver dag|På forskellige steder hver gang|Kun nogle dage og ikke andre|Uden termometer og uden ur|Det skal være ens hver gang.',
'u3|Du vil undersøge, hvor hurtigt is smelter i en varm og en kold skål. Hvad skal være ens?|Mængden af is|Temperaturen i skålen|Dagen|Navnet på skålen|Kun varmen må være forskellig.',
'k3|Hvorfor bliver der skyer?|Vanddamp stiger op og bliver til små dråber|Havet løfter sig op i luften|Vinden skaber is på himlen|Støv samles på himlen i store skyer|Den varme luft er let.',
'k3|Hvorfor regner det?|Dråberne i skyerne bliver for tunge|Skyerne bliver sultne og tomme|Skyerne bliver kolde og hvide|Solen presser vandet ud af skyen|Hvad sker der, når noget bliver for tungt?',
'k3|Hvorfor kan man ikke se vanddamp?|Det er en usynlig gas|Den er for stor til at ses|Den er hvid som mælk|Den er hård som sten|Man ser kun vand, når det bliver til dråber.'],
t:['3|grad Celsius|enhed for temperatur|Termometeret viser den.','3|millimeter|enhed for nedbør og små længder|Regnmålet viser den.','3|liter|enhed for mængden af en væske|En flaske mælk rummer en.','3|nedbør|regn, sne eller hagl, der falder|Man måler den i millimeter.','3|fordampning|når vand bliver til damp|Det sker, når en pyt tørrer ud.','3|kondensering|når damp bliver til vanddråber|Det sker på et koldt glas.','3|kredsløb|noget, der går rundt og rundt|Vandet gør det mellem hav, sky og jord.','3|tåge|små vanddråber tæt ved jorden|Man ser dårligt i den.'],
s:['3|Temperatur måles i grader Celsius.|j|Hvad viser et termometer?|','3|Nedbør måles i liter pr. kilometer.|n|Hvilken enhed passer til regn?|Nedbør måles i millimeter.','3|Vandets kredsløb handler om, hvordan vand flytter sig rundt.|j|Tænk på havet, skyerne og regnen.|','3|Fordampning er, når damp bliver til vand.|n|Hvad er det modsatte?|Fordampning er, når vand bliver til damp.','3|Tåge er små vanddråber i luften tæt ved jorden.|j|Tænk på en sky nede ved jorden.|','3|En liter er mindre end en deciliter.|n|Hvor mange dl er en liter?|En liter er ti deciliter.','3|Regn kommer fra skyer med mange vanddråber.|j|Tænk på skyernes dråber.|','3|Et termometer måler regn.|n|Hvad hedder instrumentet til regn?|Regn måles med regnmål.'],
g:['3|Jeg er en måleenhed for regn. Jeg er meget lille. Hvad er jeg?|Millimeter|Liter|Kilo|Meter og kilometer|Jeg står på regnmålet.','3|Jeg viser temperaturen. Hvad er jeg?|Termometret|Regnmålet|Det store ur|Linealen|Jeg har tal og en tynd stang.','3|Jeg er damp, der er blevet til dråber på ruden. Hvad er jeg?|Kondens|Regn|Sne|Is|Jeg kommer, når det er koldt og fugtigt.','3|Jeg er vandets lange rejse fra hav til sky og tilbage. Hvad er jeg?|Vandets kredsløb|En flod|En sø|En kasse|Jeg går rundt og rundt.'],
c:[{l:3,g:[['Fordampning','vand bliver til damp','tøj tørrer på snoren,en pyt tørrer ud,vand koger i en kedel,vandet i en skål bliver mindre dag for dag'],['Kondens','damp bliver til vand','dug på et glas,dug på græs,dråber på spejlet,tåge']]},{l:3,g:[['Temperatur','måles i grader','varme,kulde,frost,hede'],['Nedbør','måles i millimeter','regn,sne,hagl,slud']]}],
b:[[3,'Nedbør i en uge','Hvilken dag var nedbøren størst?','Hvilken dag var nedbøren mindst?','Hvor mange millimeter faldt der {}?',[['mandag',4],['tirsdag',12],['onsdag',7],['torsdag',2],['fredag',9]],'mm'],[3,'Temperatur hver tredje time','Hvornår var det varmest?','Hvornår var det koldest?','Hvad var temperaturen {}?',[['kl. 8',8],['kl. 11',14],['kl. 14',19],['kl. 17',15],['kl. 20',10]],'grader','forskel'],[3,'Vand i flasker','Hvilken beholder rummer mest vand?','Hvilken beholder rummer mindst vand?','Hvor mange deciliter rummer {}?',[['lille flaske',3,'den lille flaske'],['mellemstor flaske',5,'den mellemstore flaske'],['stor flaske',10,'den store flaske'],['kande',15,'kanden']],'dl']],
x:{h:'Vandets rejse',r:'Solen varmer havet, og noget af vandet bliver til damp. Dampen stiger op og bliver kold. Så bliver den til små dråber i skyerne. Når dråberne er store nok, falder de som regn. Regnen løber i floder tilbage til havet. Det kaldes vandets kredsløb.',qs:['3|Hvad varmer havet?|Solen|Vinden|Månen|Regnen|Læs første sætning.','3|Hvad bliver vandet til, når det varmes?|Damp|Is|Sand|Sne|Læs første sætning igen.','3|Hvad sker der i skyerne?|Dampen bliver til dråber|Dråberne bliver til sten|Skyerne bliver til hav|Der kommer is|Læs sætningen om skyerne.','3|Hvordan kommer vandet tilbage til havet?|Gennem floder|Gennem vinden|Gennem sandet|Gennem bjergene|Læs næstsidste sætning.','3|Hvad hedder hele rejsen?|Vandets kredsløb|Vandets dans|Regnrunden|Havets tur|Læs den sidste sætning.']}});
del('f','njord',B,A,[['Opdag: Vand er overalt','Opdag: Vandets kredsløb'],['Fagord: vand og vejr','Fagord: måle vejret'],['Vand i naturen','Vand og vejr'],['Sortér: fast eller flydende','Sortér: fordampning og kondens'],['Undersøg som en forsker: Mål og undersøg','Undersøg som en forsker: Mål regn og temperatur'],['Aflæs: Vejret','Aflæs: Vejret i tabeller'],['Hav det sjovt: Vejrgåder','Hav det sjovt: Gæt vejret'],['Skriv selv: Mit vejr','Skriv selv: En vejrrapport']],[null,null,'n2_vn',null,'n2_mm',null,null,null],
[{p:'Skriv om, hvordan vejret er i dag. Er det varmt eller koldt, og regner det?',b:['Jeg har skrevet mindst to ting om vejret.','Hver sætning starter med stort bogstav og slutter med punktum.']},{p:'Skriv en vejrrapport for en dag. Skriv temperatur og nedbør med de rigtige enheder.',b:['Jeg har skrevet, hvordan vejret er.','Hver sætning starter med stort bogstav og slutter med punktum.'],a:['Jeg har skrevet en temperatur i grader og en nedbør i millimeter.','Jeg har brugt mindst ét fagord fra denne del.']}]);}
/* ===== Del 7: Stoffer og materialer (Basis) · Blandinger og materialer (Avanceret) ===== */
{const B=mkPool('g7B',{
f:['o1|Hvad er et søm lavet af?|Metal|Træ|Glas|Papir|Det er hårdt og blankt.',
'o1|Hvilket materiale er gennemsigtigt?|Glas|Træ|Metal|Sten|Man kan kigge igennem det.',
'o2|Hvad er et vindue lavet af?|Glas|Papir|Tøj|Gummi|Man kan se igennem det.',
'o2|Hvad er et cykeldæk lavet af?|Gummi|Glas|Papir|Sten|Det kan give sig lidt, og det er sort.',
'o1|Hvad er en stol ofte lavet af?|Træ|Sne|Vand|Luft|Det kommer fra skoven.',
'o1|Hvad er sand?|Mange små sten|Flydende vand og olie|Luft|Is|Man kan lave sandslotte af det.',
'o2|Hvilket materiale flyder på vand?|Træ|En sten|En nøgle|En mønt|Tænk på en pind i en vandpyt.',
'o2|Hvilket materiale kan blive til papir?|Træ|Metal|Glas|Sten|Det vokser i skoven.',
'o1|Hvad er hårdt?|En sten|En svamp|En sky|En pude|Du kan ikke trykke den sammen.',
'o1|Hvad er blødt?|En pude|En sten|En skruenøgle|En mønt|Du kan trykke den sammen.',
'o2|Hvad er mælk i et glas?|En væske|Et fast stof|En gas|Et metal|Den kan hældes.',
'o2|Hvad er luft?|En gas|En væske|Et fast stof|Et metal|Man kan ikke se den, men den fylder.',
'o1|Hvad sker der med en svamp, når du trykker på den?|Den bliver trykket sammen|Den bliver meget hårdere|Den bliver til vand|Den bliver til sten|Svampe er bløde.',
'o1|Hvad er en gryde ofte lavet af?|Metal|Papir|Sne|Tøj|Den kan tåle varme.',
'o2|Hvorfor har en gryde ofte håndtag af træ eller plast?|De bliver ikke så varme|De er flottere at se på|De er tungere at holde|De kan flyde i vand|Tænk på, hvad du rører ved, mens den er varm.',
'o2|Hvilket materiale bruger man til at lave tøj?|Stof|Sten|Glas|Beton|Det er blødt og kan sys.',
'f1|Forudsig: Du lægger en sten og et stykke træ i et kar med vand. Hvad sker der?|Stenen synker, og træet flyder|Begge flyder|Begge synker|Træet synker, og stenen flyder|Tænk på, hvad der er tungt.',
'f1|Forudsig: Du trykker på en svamp og slipper. Hvad sker der?|Den bliver trykket sammen og vokser igen|Den bliver hård og giver sig aldrig mere|Den knuses i små stykker|Den bliver til vand og damp|Svampe er bløde og fjedrende.',
'f2|Forudsig: En stålske og en træske står i en varm suppe. Hvilken er varmest at røre ved?|Stålskeen|Træskeen|Begge lige varme|Ingen af dem|Metal leder varme godt.',
'u1|Du vil teste, om ting flyder eller synker. Hvad skal du bruge?|Et kar med vand og forskellige ting|Et ur og en lampe i et mørkt rum|En saks og en kniv|En lampe og en bold|Du skal kunne se, hvad der sker.',
'u1|Hvad gør du først, før du lægger tingen i vandet?|Gætter, om den flyder eller synker|Smider den væk uden at kigge|Maler den og tørrer den|Spiser den med det samme|En forsker forudsiger først.',
'u2|Hvordan kan du finde ud af, om et materiale er hårdt eller blødt?|Trykker let på det|Smager på det|Smider det langt ud i søen|Lyser på det|Prøv med fingrene.',
'k1|Hvorfor flyder træ på vand?|Det er let i forhold til vandet|Det er meget tungt i forhold til vand|Det er lavet af metal og jern|Det er lavet af tunge sten|Tænk på, at træ ikke synker.',
'k2|Hvorfor er vinduer lavet af glas?|Man kan se igennem glas|Glas er blødt som en svamp|Glas er varmt|Glas kan spises|Hvad vil du kunne se gennem et vindue?',
'k2|Hvorfor er regntøj lavet af plast?|Plast slipper ikke vand igennem|Plast er flydende som vand|Plast kan spises og drikkes|Plast er altid sort og tung|Hvad skal tøjet holde ude?'],
t:['1|materiale|det, en ting er lavet af|Fx træ, glas og metal.','1|hård|noget fast, der ikke giver sig, når man trykker på det|Fx en sten.','2|blød|noget fast, der giver sig, når man trykker på det|Fx en pude.','2|gennemsigtig|noget, man kan se igennem|Fx en rude.','1|flyde|at blive oven på vandet|Træ gør det.','1|synke|at gå ned til bunden af vandet|En sten gør det.','2|væske|noget, der kan hældes|Vand og mælk er eksempler.','2|gas|noget, man ikke kan se, og som fylder rummet|Det er det, vi trækker ind i lungerne.'],
s:['1|Et vindue er lavet af glas.|j|Hvad kan man se igennem?|','1|En sten flyder på vand.|n|Tænk på sten, der kastes i en sø.|Stenen synker.','2|Luft er en væske.|n|Kan man hælde luft?|Luft er en gas.','2|Vand er en væske.|j|Man kan hælde det.|','1|En svamp er blød.|j|Prøv at trykke på den.|','1|Træ kan flyde på vand.|j|Tænk på en pind i en sø.|','2|Metal er gennemsigtigt.|n|Kan man se gennem en gryde?|Metal er ikke gennemsigtigt.','2|Man kan se igennem glas.|j|Tænk på et vindue.|'],
g:['1|Jeg er hård og tung og ligger på stranden. Hvad er jeg?|En sten|En svamp|En sky|En pude|Man kan kaste med mig.','1|Jeg er blød og bruges til at vaske op. Hvad er jeg?|En svamp|En stor sten|En ske|En bold|Jeg suger vand.','2|Jeg er gennemsigtig, og du drikker af mig. Hvad er jeg?|Et glas|En sten|En træklods|En sko|Man kan se igennem mig.','2|Jeg er blank og hård, og jern er en slags af mig. Hvad er jeg?|Metal|Gummi|Glas|Papir|Gryder laves af mig.','1|Jeg har rødder og grene og står i skoven. Hvad er jeg?|Et træ|En sten|Et glas|En sky|Jeg har også en stamme.'],
c:[{l:1,g:[['Hårdt','materialer, der er hårde','sten,metal,glas,træ'],['Blødt','materialer, der er bløde','svamp,pude,uld,vat']]},{l:2,g:[['Flyder','ting, der flyder på vand','træ,kork,blad,pind'],['Synker','ting, der synker i vand','sten,nøgle,mønt,jernklods']]}],
b:[[1,'Hvad er tingene lavet af?','Hvilket materiale er der flest ting af?','Hvilket materiale er der færrest ting af?','Hvor mange ting er lavet af {}?',[['træ',7],['plast',9],['metal',5],['glas',3]]],[2,'Ting i materialekassen','Hvilket materiale er der mest af?','Hvilket materiale er der mindst af?','Hvor mange ting er der af {}?',[['papir',10],['stof',6],['træ',8],['gummi',3]]],[2,'Hvad vejer tingene?','Hvilken ting er tungest?','Hvilken ting er lettest?','Hvor mange gram vejer {}?',[['en sten',200],['en prop',5],['en nøgle',20],['en bog',150]],'g']],
x:{h:'Flyder eller synker?',r:'Hanna og Viktor laver et forsøg. De fylder et kar med vand. Først lægger de en prop i vandet. Proppen flyder. Så lægger de en nøgle i. Nøglen synker ned til bunden. Hanna skriver resultatet i en tabel.',qs:['1|Hvad fylder de i karret?|Vand|Sand|Mel|Mælk|Læs anden sætning.','1|Hvad lægger de først i vandet?|En prop|En nøgle|En sten|En skål|Læs tredje sætning.','1|Hvad sker der med proppen?|Den flyder|Den synker|Den smelter|Den forsvinder|Læs fjerde sætning.','2|Hvad sker der med nøglen?|Den synker|Den flyder|Den smelter|Den springer|Læs sætningen om nøglen.','2|Hvem skriver resultatet i tabellen?|Hanna|Viktor|Læreren|Moren|Læs den sidste sætning.']}});
const A=mkPool('g7A',{
f:['o3|Hvad er en blanding?|Flere ting, der er rørt sammen|Noget, der kun er ét ensartet stof|Noget, der er frosset og hårdt|Noget, der er varmt og stort|Fx sand og vand.',
'o3|Hvad sker der med salt, der røres ud i vand?|Det opløses|Det bliver til sten|Det flyder|Det bliver til olie|Tænk på saltvand i havet.',
'o3|Hvad sker der med sand i vand?|Det synker til bunden|Det opløses i vandet|Det bliver til salt|Det flyder oven på|Sandkorn er tunge.',
'o3|Hvad kan du bruge til at adskille sand og vand?|Et filter|En magnet|En lineal|En vægt|Det har små huller, der kun lukker vand igennem.',
'o3|Hvad kan du bruge til at adskille store og små sten?|En si|Et glas|Et lys|En kam|De små falder igennem hullerne.',
'o3|Hvilken blanding kan man ikke skille ad med en si?|Salt opløst i vand|Sand og vand|Sten og sand i en spand|Linser og ris|I en af dem kan man ikke se kornene mere.',
'o3|Hvad er en egenskab ved et materiale?|Noget, man kan sige om det, fx hårdt eller blødt|Hvor mange der har købt det i butikken|Hvem der fandt det først|Hvad det koster i butikken|Tænk på ord som blød, tung og gennemsigtig.',
'o3|Hvorfor er gummi godt til regntøj?|Det er vandtæt|Det er gennemsigtigt|Det er tungt|Det kan flyve|Tænk på, hvad regntøj skal holde ude.',
'o3|Hvad får man, hvis man blander gul og blå maling?|Grøn|Rød|Lilla|Orange|Tænk på græs.',
'o3|Hvad sker der, når man blander olie og vand?|Olien flyder ovenpå|De bliver til ét stof|Olien opløses|Vandet forsvinder|Olie er lettere end vand.',
'f3|Forudsig: Du rører en spiseske sukker ud i varmt vand. Hvad sker der?|Sukkeret opløses|Sukkeret bliver til sten|Sukkeret flyder|Sukkeret bliver til sand|Tænk på sukker i te.',
'f3|Forudsig: Du hælder sand og vand gennem et kaffefilter. Hvad er tilbage i filteret?|Sandet|Vandet|Sukkeret|Luften|Filteret holder små korn tilbage.',
'f3|Forudsig: Du hælder olie i et glas vand. Hvad sker der?|Olien samler sig ovenpå|Olien synker til bunden|Olien opløses|Vandet bliver til olie|Olie er lettere end vand.',
'u3|Du vil se, om salt opløses i vand. Hvad skal du bruge?|Salt, vand, et glas og en ske|Sand og et tændt stearinlys|En sten og en lineal|Et ur og en tung vægt|Du skal kunne røre rundt.',
'u3|Hvordan kan du få saltet tilbage fra saltvand sammen med en voksen?|Lade vandet fordampe|Hælde meget mere vand i|Fryse det|Hælde det i havet|Når vandet er væk, bliver saltet tilbage.',
'u3|Hvad gør du for at se, om noget opløses?|Rører rundt og ser, om det forsvinder|Slår på glasset og lytter|Lader det ligge tørt og venter|Måler det med en lang lineal|Tænk på sukker i te.',
'k3|Hvorfor kan man ikke se salt i saltvand?|Det er opløst i vandet|Det er forsvundet for evigt|Det er blevet til sten|Det er flydt væk|Små stykker salt har fordelt sig i vandet.',
'k3|Hvorfor synker sand i vand?|Det er tungere end vand|Det er lettere end vand|Det opløses|Det flyder|Hvad sker der med noget tungt i vand?',
'k3|Hvorfor bruger man filter til kaffe?|Det holder grumset tilbage|Det gør kaffen sød|Det gør kaffen kold|Det gør kaffen til rent vand|Filteret har små huller.'],
t:['3|blanding|flere ting, der er rørt sammen|Fx sand og vand.','3|opløse|at et stof blander sig helt ud i en væske|Fx salt i vand.','3|sigte|at skille store korn fra små med en si|Mel sigtes inden bagning.','3|filtrere|at skille faste stoffer fra en væske med et filter|Fx kaffe.','3|kombinere|at sætte ting sammen|Man kombinerer materialer, når man laver noget nyt.','3|materiale|det, en ting er lavet af|Fx træ eller gummi.','3|bundfald|det, der synker til bunden i en væske|Sandet i et glas vand.','3|egenskab|noget, man kan sige om et materiale|Fx hård, blød eller gennemsigtig.'],
s:['3|Salt kan opløses i vand.|j|Tænk på havet.|','3|Sand kan opløses i vand.|n|Hvad ligger på bunden?|Sand opløses ikke.','3|Olie og vand blander sig ikke.|j|Hvad flyder ovenpå?|','3|Et filter kan holde små korn tilbage.|j|Tænk på kaffefilteret.|','3|En blanding er altid kun ét stof.|n|Hvad betyder blanding?|En blanding er flere stoffer.','3|Gul og blå maling giver grøn.|j|Tænk på græs.|','3|Man kan se opløst salt i vandet.|n|Hvad sker der med saltet?|Opløst salt kan ikke ses.','3|Materialer har forskellige egenskaber.|j|Tænk på glas og gummi.|'],
g:['3|Jeg bruges til at skille store korn fra små. Hvad er jeg?|En si|En ske|En kniv|En tallerken|Mel går igennem mig.','3|Jeg flyder oven på vand og blander mig ikke. Hvad er jeg?|Olie|Salt|Sukker|Mel|Jeg bruges i panden.','3|Jeg er hvid, og du kan strø mig på dit æg. Jeg bliver opløst i vand. Hvad er jeg?|Salt|Sand|Olie|Sten|Der er meget af mig i havet.','3|Jeg er gul og blå blandet sammen og lig græs. Hvad er jeg?|Grøn|Rød|Sort|Hvid|Jeg er en farve.'],
c:[{l:3,g:[['Opløses i vand','blander sig helt ud i vandet','salt,sukker,honning,bolsje'],['Opløses ikke','blander sig ikke ud i vandet','sand,sten,olie,jern']]},{l:3,g:[['Hård og tung','materialer, der er hårde','sten,metal,beton,glas'],['Blød og let','materialer, der er bløde','vat,svamp,uld,skum']]}],
b:[[3,'Opløst i 100 ml vand','Hvilket stof blev der opløst mest af?','Hvilket stof blev der opløst mindst af?','Hvor mange gram {} blev opløst?',[['salt',36],['sukker',200],['natron',10]],'g'],[3,'Efter sigten','Hvad blev der mest af?','Hvad blev der mindst af?','Hvor mange gram blev der af {}?',[['store sten',120],['små sten',80],['sand',200],['støv',15]],'g'],[3,'Materialer i klassen','Hvilket materiale er der flest ting af?','Hvilket materiale er der færrest ting af?','Hvor mange ting er lavet af {}?',[['plast',18],['træ',14],['metal',9],['glas',6]]]],
x:{h:'Salt i vand',r:'Frida rører en teskefuld salt ud i et glas vand. Efter lidt tid kan hun ikke se saltet mere. Saltet er opløst i vandet. Hun smager på vandet sammen med sin mor og mærker, at det er salt. Hun hælder vandet i en tallerken og lader det stå i solen. Efter nogle dage er vandet væk, og saltet ligger tilbage.',qs:['3|Hvad rører Frida ud i vandet?|Salt|Sukker|Sand|Mel|Læs første sætning.','3|Hvorfor kan hun ikke se saltet?|Det er opløst|Det er væk for evigt|Det er blevet til sten|Det er blevet til olie|Læs sætningen om opløst.','3|Hvad mærker hun, når hun smager?|At vandet er salt|At vandet er sødt|At vandet er surt|At vandet er koldt|Læs den fjerde sætning.','3|Hvad sker der med vandet i solen?|Det fordamper|Det bliver til salt|Det bliver til sand|Det bliver til is|Læs den sidste sætning. Hvor er vandet blevet af?','3|Hvad ligger tilbage på tallerkenen?|Saltet|Sandet|Sukkeret|Olien|Læs den sidste sætning.']}});
del('g','nstof',B,A,[['Opdag: Hvad er det lavet af?','Opdag: Blandinger'],['Fagord: stoffer og materialer','Fagord: blandinger'],['Materialer','Blandinger og materialer'],['Sortér: hårdt og blødt','Sortér: opløses eller ej'],['Undersøg som en forsker: Flyder eller synker?','Undersøg som en forsker: Salt og sand i vand'],['Aflæs: Materialer i tal','Aflæs: Opløsning og sigte'],['Hav det sjovt: Materialegåder','Hav det sjovt: Gæt blandingen'],['Skriv selv: Min yndlingsting','Skriv selv: Et forsøg med blandinger']],[null,null,'n2_ma',null,null,null,null,null],
[{p:'Skriv om en ting, du kan lide. Hvad er den lavet af, og er den hård eller blød?',b:['Jeg har skrevet, hvad tingen er lavet af.','Jeg har skrevet, om den er hård eller blød.']},{p:'Skriv om et forsøg med en blanding. Hvad blandede du, og hvad skete der?',b:['Jeg har skrevet, hvad jeg blandede.','Hver sætning starter med stort bogstav og slutter med punktum.'],a:['Jeg har brugt et fagord, fx opløse eller blanding.','Jeg har forklaret, hvorfor det skete.']}]);}
/* ===== Del 8: Lys, lyd og magneter (Basis) · Magneter, lyd og lys som kræfter (Avanceret) ===== */
{const B=mkPool('h8B',{
f:['o1|Hvad skal der til, for at du kan se noget?|Lys|Lyd|Kulde|Vind|Uden det er alt mørkt.',
'o1|Hvad er en skygge?|Et sted, hvor lyset er stoppet|Et sted med meget ekstra lys|En slags lampe på loftet|En slags lyd i luften|Den følger efter dig i solen.',
'o2|Hvornår er din skygge længst?|Om morgenen og aftenen|Midt på dagen om sommeren|Om natten|Aldrig|Solen står lavt.',
'o2|Hvad gør en magnet?|Trækker i jern|Trækker i træ|Trækker i glas|Trækker i papir|Den kan tiltrække søm.||🧲',
'o1|Hvilken ting tiltrækkes af en magnet?|Et jernsøm|En træklods|En gummibold|Et stykke papir|Den er lavet af jern.',
'o1|Hvad har en magnet to af?|Poler|Ører|Ben|Øjne|En ved nord og en ved syd.',
'o2|Hvad sker der, når to ens poler mødes?|De skubber hinanden væk|De klistrer sammen|De bliver til tungt jern|De bliver tavse|Prøv det med to magneter.',
'o2|Hvad sker der, når to forskellige poler mødes?|De trækker hinanden til sig|De skubber hinanden helt væk|De forsvinder|De bliver varme|Nord og syd passer sammen.',
'o1|Hvad kommer lyd fra?|Noget, der vibrerer|Noget, der står stille|Noget, der er koldt|Noget, der er hvidt|Trommeskindet dirrer, når du slår.',
'o1|Hvad er en stille lyd?|En hvisken|Et råb|Et stort brag|En sirene|Du hvisker i et øre.',
'o2|Hvilken ting er en lyskilde?|Solen|Månen|Et spejl|En sten|Den laver selv lys.',
'o2|Hvad sker der med lyden, når man kommer langt væk?|Den bliver svagere|Den bliver stærkere|Den skifter farve|Den bliver til lys|Prøv at gå væk fra en radio.',
'o1|Hvad er mørkt?|Når der ikke er lys|Når solen skinner|Når lampen er tændt|Når det er sommer|Du kan ikke se noget.',
'o1|Hvad sker der, når du slår på en tromme?|Den giver lyd|Den bliver varm|Den flyver|Den smelter|Trommeskindet bevæger sig.',
'o2|Hvad bruger man en lampe til?|At lave lys|At lave lyd|At lave kulde|At lave vind|Den lyser i mørket.',
'o2|Hvad kan en magnet ikke tiltrække?|En træklods|Et jernsøm|En stålskrue|En papirclips|Den kan kun tiltrække visse metaller.',
'f1|Forudsig: Du holder en magnet over en papirclips og en gummibold. Hvad sker der?|Papirclipsen hopper op til magneten|Gummibolden hopper op til magneten|Begge hopper op til magneten|Ingen af dem rører sig overhovedet|Magneten tiltrækker jern og stål.',
'f1|Forudsig: Du står i solen. Hvad kommer der bag dig på jorden?|En skygge|Et hul|En vandpyt|En isflage|Din krop stopper lyset.',
'f2|Forudsig: Du holder en lommelygte tæt på en hånd og så langt væk. Hvornår er skyggen størst?|Når lampen er tæt på|Når lampen er langt væk|Skyggen er altid lige stor|Der er ingen skygge|Prøv med din hånd og en lommelygte.',
'u1|Du vil finde ud af, hvad en magnet tiltrækker. Hvad skal du bruge?|En magnet og forskellige ting|Et ur og en ske til suppe|En lineal og en vægt|Et termometer og en pind|Prøv med hver ting for sig.',
'u1|Hvad gør du for at lave en skygge?|Stiller noget foran en lampe|Slukker alle lamper i rummet|Lukker øjnene|Hælder vand på lampen|Lyset skal stoppes af noget.',
'u2|Hvad gør du for at få en lyd fra en tromme højere?|Slår hårdere|Slår svagere|Holder for trommen|Lader den stå|Hvad gør en høj lyd?',
'k1|Hvorfor kan man ikke se i mørke?|Der er intet lys|Øjnene er lukkede for evigt|Mørke er sort|Der er for meget lys|Hvad skal der til, for at man kan se?',
'k2|Hvorfor sidder køleskabsmagneter fast på køleskabet?|Køleskabet er af jern eller stål|Køleskabet er klistret på ydersiden|Køleskabet er lavet af blødt træ|Magneterne er altid varme|Hvilket materiale tiltrækker magneter?',
'k2|Hvorfor hører man lyd bedre tæt på?|Lyden bliver svagere, jo længere den går|Lyden bliver farvet af luften|Øjnene hjælper med at høre|Det er altid ens, uanset afstand|Lyden breder sig og bliver tyndere.'],
t:['1|lys|det, der gør, at vi kan se|Solen og lamper giver det.|lyskilde','1|lyd|det, vi kan høre|Den kommer, når noget vibrerer.','2|skygge|et mørkt sted, hvor lyset er stoppet|Den følger dig i solen.','2|lyskilde|noget, der selv laver lys|Solen og en lampe er eksempler.|lys','1|magnet|ting, der kan trække i jern|Den sidder på køleskabet.','1|tiltrække|at trække hen mod sig|Det gør en magnet ved et søm.','2|vibrere|at ryste hurtigt frem og tilbage|Det gør en tromme, når du slår på den.','2|pol|enden af en magnet, hvor kraften er størst|Der er en nordpol og en sydpol.'],
s:['1|Lys kommer fra solen.|j|Hvad varmer og lyser på himlen?|','1|Man kan se uden lys.|n|Kan du se i et helt mørkt rum?|Man kan ikke se uden lys.','2|En magnet tiltrækker alle metaller.|n|Prøv at tænke på en guldring.|Magneter tiltrækker kun nogle metaller, fx jern.','2|Månen er en lyskilde.|n|Lyser Månen selv?|Månen kaster solens lys tilbage.','1|En skygge opstår, når noget stopper lyset.|j|Tænk på din skygge i solen.|','1|To magneter kan skubbe hinanden væk.|j|Tænk på ens poler.|','2|En tromme laver lyd, fordi den vibrerer.|j|Hvad gør trommeskindet?|','2|Lyd kan høres, men ikke ses.|j|Kan man tegne en lyd?|'],
g:['1|Jeg kommer fra solen og lampen, og jeg lader dig se. Hvad er jeg?|Lys|Lyd|Kulde|Vind|Uden mig er der mørkt.','1|Jeg følger dig i solen, men jeg er kun mørk. Hvad er jeg?|En skygge|En lampe|En stor sten|En sky|Jeg bliver længere, når solen går ned.','2|Jeg kan trække i søm og papirclips. Hvad er jeg?|En magnet|En stor sten|En ske|En bold|Jeg har to poler.','2|Du hører mig, når en tromme dirrer. Hvad er jeg?|Lyd|Lys|Skygge|Vind|Jeg går gennem luften.','1|Jeg er en lyskilde, der lyser på himlen om dagen. Hvad er jeg?|Solen|Månen|En sky|En fugl|Jeg varmer også.'],
c:[{l:1,g:[['Lyskilder','ting, der selv laver lys','solen,en lampe,et stearinlys,en lommelygte'],['Ikke lyskilder','ting, der ikke selv laver lys','en sten,en stol,en bog,en sko']]},{l:2,g:[['Magnetisk','ting, en magnet tiltrækker','jernsøm,papirclips,stålskrue,jernbolt'],['Ikke magnetisk','ting, en magnet ikke tiltrækker','blyant,gummibold,glas,træklods']]}],
b:[[1,'Lyde i klassen','Hvilken lyd hørte børnene flest gange?','Hvilken lyd hørte børnene færrest gange?','Hvor mange gange hørte børnene {}?',[['en dør',8],['en blyant',5],['en stol',11],['en klokke',2]]],[2,'Magnetforsøget','Hvilken ting holdt magneten flest af?','Hvilken ting holdt magneten færrest af?','Hvor mange {} holdt magneten?',[['papirclips',9],['søm',6],['hårnåle',2],['skruer',7]]],[2,'Skyggens længde','Hvornår er skyggen længst?','Hvornår er skyggen kortest?','Hvor lang er skyggen {}?',[['kl. 8',90],['kl. 10',60],['kl. 12',30],['kl. 15',70]],'cm','forskel']],
x:{h:'Skygger i haven',r:'Om morgenen står Sofia i haven. Solen står lavt, og hendes skygge er lang. Ved middagstid står solen højt. Nu er skyggen kort. Sofia tegner skyggen med kridt. Når solen går ned, forsvinder skyggen.',qs:['1|Hvor står Sofia?|I haven|På skolen|På stranden|På gaden|Læs første sætning.','1|Hvordan er skyggen om morgenen?|Lang|Kort|Rød|Væk|Læs anden sætning.','1|Hvordan er skyggen ved middagstid?|Kort|Lang|Blå|Rund|Læs fjerde sætning.','2|Hvad tegner Sofia skyggen med?|Kridt|Maling|Blyant|Kul|Læs femte sætning.','2|Hvad sker der, når solen går ned?|Skyggen forsvinder|Skyggen bliver større|Skyggen bliver til sne|Skyggen bliver rød|Læs den sidste sætning.']}});
const A=mkPool('h8A',{
f:['o3|Hvad sker der, når to nordpoler mødes?|De frastøder hinanden|De tiltrækker hinanden|De bliver til jern|De bliver usynlige|Ens poler passer ikke sammen.',
'o3|Hvilket af disse materialer er magnetisk?|Jern|Gummi|Glas|Træ|Tænk på, hvad et søm er lavet af.',
'o3|Kan en magnet virke gennem et stykke papir?|Ja, kraften går gennem papiret|Nej, aldrig gennem noget som helst|Kun hvis det er helt mørkt|Kun hvis det er under vand|Prøv en papirclips på den anden side.',
'o3|Hvad får en tone til at blive højere?|Hurtigere vibrationer|Langsommere vibrationer|Mere vand|Mindre lys|Tænk på en lys og en dyb tone på en guitar.',
'o3|Hvad bruger man et spejl til?|At kaste lyset tilbage|At lave lyd og toner|At lave magnetisme|At fryse vand til is|Du kan se dig selv i det.',
'o3|Hvorfor lyser Månen om natten?|Den kaster solens lys tilbage|Den er en lampe|Den brænder|Den får lys fra Jorden hele tiden|Månen laver ikke selv lys.',
'o3|Hvad kan lyd bevæge sig gennem?|Luft, vand og faste ting|Kun tomt rum og lys|Kun lys og varme|Kun luft og ingenting andet|Tænk på, at man kan høre under vand.',
'o3|Hvad gør en skygge større?|At flytte lyskilden tættere på|At flytte lyskilden længere væk|At slukke lyset|At skifte farve på tingen|Prøv med en lommelygte og en hånd.',
'o3|Hvilken af disse ting laver selv lys?|Et stearinlys|Månen|Et rundt spejl|En sten|Den kaster ikke bare lys tilbage.',
'o3|Hvad er rigtigt om en magnets poler?|En magnet har altid to poler|En magnet har kun én pol|En magnet har tre poler i alt|En magnet har ingen poler|Nord og syd hører sammen.',
'f3|Forudsig: Du holder to magneter med nordpol mod nordpol. Hvad mærker du?|De skubber hinanden væk|De trækker hinanden sammen|De bliver varme|Du mærker ingenting|Ens poler frastøder.',
'f3|Forudsig: Du lægger en papirclips på et tyndt stykke træ og holder en magnet under. Hvad sker der?|Clipsen bevæger sig med magneten|Clipsen springer væk|Clipsen forsvinder med det samme|Clipsen bliver varm|Magneter virker gennem tynde materialer.',
'f3|Forudsig: Du strammer et gummibånd og slår på det. Hvordan er tonen i forhold til et løst bånd?|Højere|Dybere|Lige så dyb|Der er ingen lyd|Stram vibrerer hurtigere.',
'u3|Hvordan tester du, om en magnet virker gennem forskellige materialer?|Prøver papir, træ og metal imellem|Prøver kun metal og ingenting andet|Ser kun på magneten og venter|Kaster magneten mod væggen|Hold magneten på den anden side.',
'u3|Hvad tæller du for at se, hvor stærk en magnet er?|Hvor mange papirclips den kan holde|Hvor høj den er i alt|Hvor gammel den er|Hvilken farve den har udenpå|Jo flere, jo stærkere.',
'u3|Du vil se, hvordan skyggen ændrer sig. Hvad flytter du?|Lampen tættere på og længere væk|Bordet længere væk fra døren|Gulvet i hele rummet|Loftet op og ned|Prøv at flytte lyskilden og se på skyggen.',
'k3|Hvorfor kan en magnet løfte et søm?|Der er en kraft mellem dem|Sømmet er et lille lys|Sømmet er blødt og varmt|Magneten er altid varm|Magnetisk kraft virker på afstand.',
'k3|Hvorfor giver en stram guitarstreng en højere tone?|Den vibrerer hurtigere|Den vibrerer langsommere|Den er varm|Den er blød|Hvad sker der med hastigheden?',
'k3|Hvorfor kan man se sig selv i et spejl?|Spejlet kaster lyset tilbage|Spejlet laver sit eget lys|Spejlet sluger lyset ind|Spejlet laver lyd og toner|Lyset rammer dig og så spejlet.'],
t:['3|tiltrække|at trække hen mod sig|En magnet gør det ved jern.','3|frastøde|at skubbe væk fra sig|Ens poler gør det ved hinanden.','3|magnetisk|noget, en magnet kan tiltrække|Jern er det.','3|vibration|hurtig rysten frem og tilbage|Den laver lyd.','3|lyskilde|noget, der selv laver lys|Solen er en.','3|reflektere|at kaste lys tilbage|Et spejl gør det.','3|skygge|et mørkt sted bag noget, der stopper lyset|Den bliver længere, når solen står lavt.','3|tonehøjde|hvor høj eller dyb en tone er|Hurtige vibrationer giver en høj en.'],
s:['3|Ens poler på to magneter frastøder hinanden.|j|Tænk på nord mod nord.|','3|En magnet tiltrækker alle metaller.|n|Prøv at tænke på en guldring.|Kun nogle metaller, fx jern.','3|Lyd kan bevæge sig gennem luft.|j|Tænk på, hvordan du hører en ven.|','3|Månen laver selv lys.|n|Hvad lyser Månen med?|Månen kaster solens lys tilbage.','3|Hurtigere vibrationer giver en højere tone.|j|Tænk på en stram streng.|','3|En skygge opstår, når lyset passerer gennem alt.|n|Hvad gør en skygge?|En skygge opstår, når noget stopper lyset.','3|Lys kan reflekteres af et spejl.|j|Tænk på at se dig selv.|','3|Lyd kan bevæge sig gennem tomt rum.|n|Hvad har lyd brug for?|Lyd skal bruge luft, vand eller faste ting.'],
g:['3|Jeg trækker i jern, og jeg har en nordpol og en sydpol. Hvad er jeg?|En magnet|En lampe|En ske|En stor sten|Jeg sidder på køleskabet.','3|Jeg opstår, når lyset ikke kan komme igennem. Hvad er jeg?|En skygge|En lampe|En magnet|En tone|Jeg følger dig i solen.','3|Jeg bliver højere, når en streng vibrerer hurtigere. Hvad er jeg?|Tonen|Lyset|Skyggen|Kraften|Jeg høres.','3|Jeg sender lyset tilbage til dine øjne. Hvad er jeg?|Et spejl|En sten|En ske|En lampe|Du kan se dig selv i mig.'],
c:[{l:3,g:[['Magnetisk','tiltrækkes af en magnet','jernsøm,papirclips,stålskrue,jernbolt'],['Ikke magnetisk','tiltrækkes ikke af en magnet','træklods,gummibold,glasflaske,plastikkop']]},{l:3,g:[['Lyskilde','laver selv lys','sol,lommelygte,stearinlys,pære'],['Reflekterer','kaster lys tilbage','spejl,måne,cykelrefleks,sølvpapir']]}],
b:[[3,'Papirclips på magneten','Hvilken magnet holdt flest clips?','Hvilken magnet holdt færrest clips?','Hvor mange clips holdt {}?',[['lille magnet',8,'den lille magnet'],['stor magnet',22,'den store magnet'],['ringmagnet',15,'ringmagneten'],['stavmagnet',12,'stavmagneten']]],[3,'Skyggens længde','Hvornår er skyggen længst?','Hvornår er skyggen kortest?','Hvor lang er skyggen {}?',[['kl. 8',140],['kl. 10',80],['kl. 12',40],['kl. 14',70],['kl. 16',120]],'cm','forskel'],[3,'Lydens styrke','Hvilken lyd er kraftigst?','Hvilken lyd er svagest?','Hvor mange decibel har {}?',[['hvisken',30,'en hvisken'],['samtale',60,'en samtale'],['støvsuger',75,'en støvsuger'],['rockkoncert',110,'en rockkoncert']],'dB','forskel']],
x:{h:'Magnetforsøget',r:'Lars undersøger magneter. Han holder en magnet over papirclips, og fem hopper op. Så lægger han en tyk bog imellem. Nu hopper kun to clips op. Når han holder to magneter med samme pol mod hinanden, skubber de fra hinanden. Lars skriver tallene i en tabel.',qs:['3|Hvor mange clips hopper op først?|Fem|To|Ti|Tre|Læs anden sætning.','3|Hvad lægger han imellem?|En tyk bog|En stor kniv|En glasplade|En træskål|Læs tredje sætning.','3|Hvad sker der, når den tykke bog ligger imellem?|Færre clips hopper op|Flere clips hopper op|Magneten bliver varm|Clipsene bliver til træ|Læs fjerde sætning.','3|Hvad sker der med to ens poler?|De skubber fra hinanden|De trækker sammen igen|De bliver meget varme|De forsvinder helt|Læs femte sætning.','3|Hvad gør Lars med tallene?|Skriver dem i en tabel|Smider dem ud med det samme|Synger dem højt for klassen|Maler dem på en væg|Læs den sidste sætning.']}});
del('h','nstof',B,A,[['Opdag: Lys og skygger','Opdag: Kræfter på afstand'],['Fagord: lys, lyd og magneter','Fagord: magneter, lyd og lys'],['Lys og lyd','Magneter, lyd og lys'],['Sortér: lyskilder','Sortér: magnetisk eller ej'],['Undersøg som en forsker: Magneter','Undersøg som en forsker: Hvor stærk er magneten?'],['Aflæs: Skygger og magneter','Aflæs: Tabeller om kræfter'],['Hav det sjovt: Gåder om lys og lyd','Hav det sjovt: Gæt kraften og lyset'],['Skriv selv: Min skygge','Skriv selv: Et magnetforsøg']],[null,null,'n2_ll',null,null,null,null,null],
[{p:'Skriv om din skygge. Hvornår er den lang, og hvornår er den kort?',b:['Jeg har skrevet, hvornår skyggen er lang.','Jeg har skrevet, hvornår skyggen er kort.']},{p:'Skriv om et forsøg med en magnet. Hvad undersøgte du, og hvad skete der?',b:['Jeg har skrevet, hvad jeg undersøgte.','Hver sætning starter med stort bogstav og slutter med punktum.'],a:['Jeg har brugt et fagord, fx tiltrække eller pol.','Jeg har forklaret, hvorfor det skete.']}]);}
/* ===== Del 9: Strøm, affald og genbrug (Basis) · Energi og ressourcer (Avanceret) ===== */
{const B=mkPool('i9B',{
f:['o1|Hvad skal der til, for at et batteri kan få en pære til at lyse?|En ledning, der går i ring|Mere vand i et glas|Mere sand og en spand|Mere sne i en kasse|Strømmen skal kunne løbe hele vejen rundt.',
'o1|Hvad giver strøm i en lommelygte?|Et batteri|En sten|Et stykke træ|En prop|Det er lille og kan skiftes.|Batteriet giver strøm.|🔋',
'o2|Hvad kalder man den lukkede vej, som strømmen løber rundt i?|Et kredsløb|En kasse|En lang bro|En port|Det er en ring uden huller.',
'o2|Hvilket materiale leder strøm?|Metal|Gummi|Plast|Træ|Ledninger er lavet af det indeni.',
'o1|Hvad sker der, når man slukker lyset?|Strømmen bliver afbrudt|Strømmen løber hurtigere|Lampen bliver varm|Pæren vokser|Kontakten åbner kredsløbet.',
'o1|Hvad må man ikke stikke ned i en stikkontakt?|Fingre og ting|En stikprop|En billedramme|En lampe|Det er farligt!',
'o2|Hvilket materiale leder ikke strøm?|Gummi|Kobber|Jern|Sølv|Det bruges om ledningerne udenpå.',
'o2|Hvad er en kontakt?|Noget, der tænder og slukker strømmen|Noget, der laver lys og varme|En slags batteri med ledning|En slags ledning i en væg|Du trykker på den, når du går ind i et rum.',
'o1|Hvilken skraldespand skal en avis i?|Papir|Glas|Madaffald|Metal|Det er lavet af træ.|Aviser skal i papircontaineren.|📰',
'o1|Hvor skal en tom glasflaske hen?|I glascontaineren|I madaffaldet|I papircontaineren|Ud i naturen|Den kan smeltes om til nyt glas.',
'o2|Hvad er genbrug?|At bruge noget igen eller lave det om til noget nyt|At smide det væk og købe noget nyt i butikken|At grave det ned i jorden|At brænde det af i et stort bål|Tænk på, at noget får et nyt liv.',
'o2|Hvor skal bananskaller hen?|I madaffaldet|I glascontaineren|I papircontaineren|I metalcontaineren|Det er rester fra mad.',
'o1|Hvad kan man gøre for at spare strøm?|Slukke lyset, når man går|Tænde alle lamper|Lade tv-et stå tændt|Lade køleskabet stå åbent|Hvad bruger strøm uden at hjælpe nogen?',
'o1|Hvilken energi kommer fra solen?|Lys og varme|Kun lyd|Kun is og vand|Kun sne|Den skinner og varmer.',
'o2|Hvad giver dig energi?|Mad|Sten|Sand|Plast|Du får det til frokost.',
'o2|Hvad giver energi til en bil?|Benzin eller strøm|Sand eller grus|Is og sne|Papir og pap|Bilen skal bruge noget, der kan brændes eller lagres.',
'f1|Forudsig: Du forbinder et batteri og en pære med to ledninger i en ring. Hvad sker der?|Pæren lyser|Pæren går i stykker|Intet|Batteriet vokser|Strømmen kan løbe hele vejen rundt.',
'f1|Forudsig: Du tager den ene ledning af. Hvad sker der med pæren?|Den slukker|Den lyser stærkere|Den bliver større|Den begynder at synge|Hvad sker der med ringen?',
'f2|Forudsig: Du sætter en træpind i kredsløbet i stedet for en ledning. Hvad sker der med pæren?|Den lyser ikke|Den lyser stærkere|Den lyser lidt mere|Den går i stykker|Træ leder ikke strøm.',
'u1|Du vil bygge et simpelt kredsløb. Hvad skal du bruge sammen med en voksen?|Et batteri, en pære og ledninger|En magnet, et søm og en snor|Et ur og en lineal|Sand og vand i en spand|Strømmen skal have en vej rundt.',
'u1|Hvad vil du teste med forskellige ting i kredsløbet?|Om tingen leder strøm|Om tingen er sød|Om tingen er gammel|Om tingen er stor eller lille|Hvis pæren lyser, leder tingen strøm.',
'u2|Hvad bruger du til strøm i forsøget?|Et lille batteri|Stikkontakten|En ledning fra loftet|Et tordenvejr|Brug aldrig stikkontakten til forsøg.',
'k1|Hvorfor lyser pæren ikke, hvis kredsløbet er åbent?|Strømmen kan ikke løbe hele vejen rundt|Pæren er for kold til at lyse|Pæren er for lille og for tung|Batteriet er for stort til pæren|Hvad skal der til, for at strømmen kan løbe?',
'k2|Hvorfor er ledninger dækket af plast?|Plast leder ikke strøm og beskytter|Plast gør dem flotte og farverige|Plast gør dem tunge og tykke|Plast gør dem varme og bløde|Tænk på, hvad plast ikke kan.',
'k2|Hvorfor sorterer man affald?|Så ting kan blive brugt igen|Så skraldespanden bliver tung|Så der bliver mere skrald|Så det lugter mere|Tænk på, hvad glas og papir kan blive til.'],
t:['1|batteri|ting, der kan give strøm|Det sidder i en lommelygte.|energi','1|pære|ting, der lyser, når strømmen går igennem|Den sidder i en lampe.','2|ledning|tråd, som strømmen løber igennem|Den er ofte dækket af plast.','2|kredsløb|lukket vej, som strømmen løber rundt i|Det skal være en ring uden huller.','1|affald|ting, vi smider ud|Det kommer i skraldespanden.','1|genbrug|at bruge noget igen eller lave det til noget nyt|Det er godt for naturen.','2|kontakt|noget, der tænder og slukker strømmen|Du trykker på den ved døren.','2|energi|det, der får ting til at bevæge sig eller lyse|Mad giver dig det.|batteri,kontakt'],
s:['1|Et batteri kan give strøm til en pære.|j|Tænk på en lommelygte.|','1|Man må stikke fingre i en stikkontakt.|n|Er det farligt?|Det er livsfarligt.','2|Metal leder strøm.|j|Hvad er ledninger lavet af indeni?|','2|Plast leder strøm godt.|n|Hvad er ledninger dækket af?|Plast leder ikke strøm.','1|Aviser skal i papircontaineren.|j|Hvad er en avis lavet af?|','1|Bananskaller skal i glascontaineren.|n|Hvad er en bananskal?|Bananskaller er madaffald.','2|Genbrug betyder at bruge ting igen.|j|Tænk på, at noget får et nyt liv.|','2|Solen giver os lys og varme.|j|Tænk på en solrig dag.|'],
g:['1|Jeg giver strøm til lommelygten. Hvad er jeg?|Et batteri|En sten|En ske|En lang kam|Jeg er rund eller aflang.','1|Jeg lyser, når strømmen går igennem mig. Hvad er jeg?|En pære|En sten|En ske|En bold|Jeg sidder i lampen.','2|Jeg kan tænde og slukke for strømmen. Hvad er jeg?|En kontakt|En sten|En ske|En stor kop|Du trykker på mig, når du går ind i et rum.','2|Jeg er af metal indeni, og strømmen løber igennem mig. Hvad er jeg?|En ledning|En sten|En svamp|En stor skål|Jeg forbinder batteriet og pæren.','1|Du putter aviser i mig. Hvad er jeg?|En papircontainer|Et stort køleskab|En stor seng|Et bord|Jeg står ved genbrugspladsen.'],
c:[{l:1,g:[['Papir','affald, der skal i beholderen til papir','avis,kuvert,brev,tegnepapir'],['Glas','affald, der skal i beholderen til glas','syltetøjsglas,honningglas,marmeladeglas,vinflaske'],['Madaffald','affald, der skal i beholderen til madaffald','bananskal,æbleskræl,kaffegrums,æggeskaller']]},{l:2,g:[['Leder strøm','materialer, der leder strøm','kobber,jern,sølv,stål'],['Leder ikke strøm','materialer, der ikke leder strøm','gummi,plast,træ,glas']]}],
b:[[1,'Skrald i klassen (poser)','Hvilken slags skrald var der mest af?','Hvilken slags skrald var der mindst af?','Hvor mange poser var der af {}?',[['papir',12],['madaffald',8],['plast',5],['glas',2]]],[2,'Pæren lyste (10 forsøg)','Hvem fik pæren til at lyse flest gange?','Hvem fik pæren til at lyse færrest gange?','Hvor mange gange fik {} pæren til at lyse?',[['Aya',10],['Noah',7],['Liam',6],['Sara',9]]],[2,'Lamper tændt i huset','Hvilket rum har flest lamper tændt?','Hvilket rum har færrest lamper tændt?','Hvor mange lamper er tændt i {}?',[['stuen',5],['køkkenet',3],['soveværelset',2],['gangen',1]]]],
x:{h:'Omars lommelygte',r:'Omars lommelygte virker ikke. Han åbner den og ser, at batteriet er tomt. Hans far giver ham et nyt batteri. Omar sætter det i og trykker på kontakten. Nu lyser pæren. Omar lægger det gamle batteri i en særlig affaldsboks.',qs:['1|Hvad er der galt med lommelygten?|Batteriet er tomt|Pæren er blå|Den er helt våd|Den er for stor|Læs anden sætning.','1|Hvem giver Omar et nyt batteri?|Hans far|Hans mor|Hans lærer|Hans ven|Læs tredje sætning.','1|Hvad trykker Omar på?|Kontakten|Dørklokken|Tasten|Uret|Læs fjerde sætning.','2|Hvad sker der nu?|Pæren lyser|Pæren bliver sort|Pæren falder ned|Pæren smelter|Læs femte sætning.','2|Hvor lægger han det gamle batteri?|I en særlig affaldsboks|I vasken sammen med opvasken|I haven under et træ|I køleskabet ved mælken|Læs den sidste sætning.']}});
const A=mkPool('i9A',{
f:['o3|Hvad laver en vindmølle?|Strøm af vindens kraft|Vand af vindens kraft|Lys af sne og is|Varme af is og sne|Vingerne drejer rundt.',
'o3|Hvad laver en solcelle?|Strøm af solens lys|Strøm af regn og torden|Vind af solens varme|Sne af sol og regn|Den sidder ofte på et tag.',
'o3|Hvilken energi bliver aldrig brugt op?|Solens lys|Kul|Olie fra jorden|Naturgas|Solen skinner hver dag.',
'o3|Hvilken energi findes kun i begrænset mængde?|Olie|Vind|Solskin|Bølger|Den pumpes op fra undergrunden.',
'o3|Hvad kan du gøre for at spare strøm?|Slukke apparater, du ikke bruger|Tænde alle lamper|Lade køleskabet stå åbent hele natten|Lade tv-et være tændt om natten|Hvad bruger strøm uden at gøre nytte?',
'o3|Hvorfor sorterer man affald?|Så ting kan blive til nye ting|Så der bliver mere skrald|Så skraldespanden bliver tung|Så skraldemanden kan holde fri|Glas og papir kan bruges igen.',
'o3|Hvor lang tid tager det for en plastikflaske at forsvinde i naturen?|Mange hundrede år|Én dag|Én uge eller mindre|Én måned|Plast rådner meget langsomt.',
'o3|Hvad bliver gamle aviser genbrugt til?|Nyt papir|Glas|Metaldåser|Plast|Tænk på, hvad aviser er lavet af.',
'o3|Hvad sker der med madaffald i en kompost?|Det rådner og bliver til jord|Det bliver til glas igen|Det bliver til metal igen|Det bliver til hård plast|Tænk på, hvad der sker med faldne blade.',
'o3|Hvad kan familien læse på elregningen?|Hvor meget strøm de har brugt|Hvor meget vand de har brugt|Hvor varmt det har været ude|Hvor mange gæster de har haft|El er et andet ord for det, der får lampen til at lyse.',
'f3|Forudsig: Du stiller en solcelle i skygge og i solen. Hvornår giver den mest strøm?|I solen|I skyggen|Lige meget|Slet ikke|Solcellen skal have lys.',
'f3|Forudsig: Der er ingen vind en dag. Hvad sker der med en vindmølle?|Den laver ingen strøm|Den laver mere strøm|Den bliver til en solcelle|Den flyver væk|Møllen drejer, når det blæser.',
'f3|Forudsig: En familie slukker alle lamper, de ikke bruger, i en måned. Hvad sker der med strømregningen?|Den bliver mindre|Den bliver større|Den er den samme|Den bliver til vand|Mindre strømforbrug koster mindre.',
'u3|Hvordan kan du måle, hvor meget affald din familie laver på en uge?|Veje eller tælle poser og skrive det i en tabel|Kigge ned i skraldespanden og gætte hver dag|Kun tælle om mandagen|Smide det ud uden at tælle|Du skal skrive tallene ned.',
'u3|Hvad skal være ens, når du tester flere pærer med samme batteri?|Batteriet og ledningerne|Pæren med lyset|Størrelsen på pæren|Farven på pæren|Kun ét må ændres: pæren.',
'u3|Hvordan tester du, om et materiale leder strøm?|Sætter det i et kredsløb og ser, om pæren lyser|Lægger det i vand og ser, om det flyder|Vejer det på en vægt|Lugter til det og venter|Pæren viser, om strømmen går igennem.',
'k3|Hvorfor er sol og vind gode energikilder?|De bliver aldrig brugt op|De er altid kolde og våde|De er tunge og store|De kan lægges i flasker|Tænk på, om solen og vinden kan slippe op.',
'k3|Hvorfor skal man ikke smide batterier i skraldespanden?|De indeholder stoffer, der skader naturen|De er for tunge til skraldespanden|De kan flyve ud af spanden|De er for små og lette|Hvad kan der sive ud af et batteri?',
'k3|Hvorfor er genbrug godt for naturen?|Der skal tages mindre fra naturen|Der kommer mere skrald i naturen|Der kommer mere sne i naturen|Der bliver flere sten og sand|Man bruger det samme igen.'],
t:['3|energi|det, der får ting til at bevæge sig, lyse og varme|Mad og strøm giver det.|vedvarende energi,solcelle,vindmølle','3|vedvarende energi|energi, der ikke bliver brugt op|Sol og vind er eksempler.|energi','3|vindmølle|maskine, der laver strøm af vinden|Den har store vinger.','3|solcelle|plade, der laver strøm af solens lys|Den sidder ofte på et tag.','3|strømforbrug|hvor meget el en familie bruger|Det står på regningen.','3|sortere|at dele ting op i grupper|Fx papir, glas og metal.','3|genbruge|at bruge igen eller lave om til noget nyt|Fx gamle aviser.','3|rådne|at gå i stykker og blive til jord|Det sker med madrester.'],
s:['3|Vindmøller laver strøm af vind.|j|Hvad drejer vingerne?|','3|Olie bliver aldrig brugt op.|n|Hvor meget olie er der?|Olie findes kun i begrænset mængde.','3|Solceller laver strøm af lys.|j|Hvad kommer fra solen?|','3|Batterier skal i skraldespanden med restaffald.|n|Hvad skal man gøre med batterier?|De skal afleveres, så de kan genbruges.','3|Man kan spare strøm ved at slukke lys, man ikke bruger.|j|Tænk på et tomt rum.|','3|Plastik forsvinder hurtigt i naturen.|n|Hvor længe ligger en flaske?|Plastik forsvinder meget langsomt.','3|Glas kan genbruges mange gange.|j|Tænk på, at glas kan smeltes om.|','3|Strømforbrug er, hvor meget strøm man bruger.|j|Ordet siger det næsten selv.|'],
g:['3|Jeg drejer rundt i vinden og laver strøm. Hvad er jeg?|En vindmølle|En solcelle|Et batteri|En stor pære|Jeg har store vinger.','3|Jeg ligger på taget og laver strøm af lys. Hvad er jeg?|En solcelle|En vindmølle|En pære|En kasse|Jeg skal have sol.','3|Du putter aviser og reklamer i mig. Hvad er jeg?|En papircontainer|En glascontainer|Et stort køleskab|En vaskemaskine|Jeg står ved genbrugspladsen.','3|Jeg er det, der får ting til at lyse, varme og bevæge sig. Hvad er jeg?|Energi|Sand|Sne og is|Støv|Mad giver mig til din krop.'],
c:[{l:3,g:[['Vedvarende','bliver aldrig brugt op','sol,vind,bølger,vand fra floder'],['Bliver brugt op','findes kun i begrænset mængde','olie,kul,naturgas,benzin']]},{l:3,g:[['Papir','affald, der skal i beholderen til papir','avis,kuvert,brev,reklame'],['Metal','affald, der skal i beholderen til metal','dåse,gryde,ståltråd,dåseåbner'],['Glas','affald, der skal i beholderen til glas','honningglas,syltetøjsglas,vinflaske,marmeladeglas']]}],
b:[[3,'Strøm fra solceller','Hvilken måned gav solcellerne mest strøm?','Hvilken måned gav solcellerne mindst strøm?','Hvor mange kWh gav solcellerne i {}?',[['marts',120],['maj',280],['juli',350],['oktober',90]],'kWh'],[3,'Affald i et hjem','Hvilken slags affald var der mest af?','Hvilken slags affald var der mindst af?','Hvor mange kilo var der af {}?',[['restaffald',20],['papir',12],['plast',6],['glas',9]],'kg'],[3,'Strømforbrug pr. dag','Hvilket apparat bruger mest strøm?','Hvilket apparat bruger mindst strøm?','Hvor mange enheder bruger {} pr. dag?',[['køleskab',8,'køleskabet'],['tv',3,'tv\'et'],['computer',5,'computeren'],['lamper',4,'lamperne']],'enheder']],
x:{h:'Vindmøllen',r:'Ved havet står der mange vindmøller. Når vinden blæser, drejer vingerne rundt. Møllen laver strøm til husene i byen. Vind er en vedvarende energikilde, fordi den ikke bliver brugt op. Når der ikke er vind, kan solceller og batterier hjælpe.',qs:['3|Hvor står vindmøllerne?|Ved havet|I skoven|I byen|På et tag|Læs første sætning.','3|Hvad får vingerne til at dreje?|Vinden|Regnen|Solen|Sneen|Læs anden sætning.','3|Hvad laver møllen?|Strøm|Vand|Sne|Mad|Læs tredje sætning.','3|Hvorfor er vind vedvarende?|Den bliver ikke brugt op|Den er altid varm og blød|Den er tung og stor|Den er rød og varm|Læs fjerde sætning.','3|Hvad kan hjælpe, når der ikke er vind?|Solceller og batterier|Sand og sten i kasser|Is og sne i bunker|Træ og papir|Læs den sidste sætning.']}});
/* side 6 (Basis) handler om affald; resten af delen handler mest om strøm */
const AFB=mkPool('i9af',{
f:['o1|Hvad betyder det at sortere affald?|At lægge hver slags i sin egen spand|At smide alt i den samme spand|At grave affaldet ned i haven|At gemme affaldet under sengen|Tænk på spandene derhjemme.',
'o1|Hvor skal en æggeskal hen?|I beholderen til madaffald|I papir|I glas|I plast|Den kommer fra mad.',
'o1|Hvor skal et tomt syltetøjsglas hen?|I glas|I papir|I madaffald|I tekstil|Hvad er det lavet af?',
'o1|Hvad gør du med en flaske, der er pant på?|Afleverer den i en pantautomat|Smider den ud i naturen|Lægger den i madaffald|Knuser den på fortovet|Du får penge tilbage.',
'o1|Hvor skal et brugt batteri hen?|I en særlig kasse til batterier|I beholderen til madaffald|I papir|Ud i naturen|Der er stoffer i, som kan skade naturen.',
'o2|Hvad kan gamle aviser blive til?|Nyt papir|Nyt glas|Nye dåser|Nye batterier|Hvad er en avis lavet af?',
'o2|Hvad sker der med en metaldåse, der bliver sorteret?|Den bliver smeltet og lavet til noget nyt|Den bliver gravet ned og bliver til jord|Den bliver til papir|Den bliver til jord på en uge|Metal kan blive flydende, når det er meget varmt.',
'o2|Hvad kan madaffald blive til?|Biogas og gødning|Nyt glas|Nye dåser og søm|Plastflasker|Det kan hjælpe planter med at gro.'],
b:[[1,'Skrald i klassen (poser)','Hvilken slags skrald var der mest af?','Hvilken slags skrald var der mindst af?','Hvor mange poser var der af {}?',[['papir',12],['madaffald',8],['plast',5],['glas',2]]],[1,'Skrald samlet i skoven (stykker)','Hvilken slags skrald fandt klassen mest af?','Hvilken slags skrald fandt klassen mindst af?','Hvor mange stykker fandt klassen af {}?',[['plast',14],['papir',9],['metal',6],['glas',3]]],[2,'Pant på en uge','Hvad afleverede familien flest af?','Hvad afleverede familien færrest af?','Hvor mange {} afleverede familien?',[['dåser',11],['plastflasker',8],['små glasflasker',5],['store glasflasker',2]]]]});
del('i','nstof',B,A,[['Opdag: Strøm i hverdagen','Opdag: Energi i hverdagen'],['Fagord: strøm og affald','Fagord: energi og genbrug'],['Strøm og batterier','Energi og ressourcer'],['Leder det strøm?','Sortér: vedvarende eller brugt op'],['Undersøg som en forsker: Pære og batteri','Undersøg som en forsker: Leder det strøm?'],['Aflæs: Affald og genbrug','Aflæs: Strøm og affald i tal'],['Hav det sjovt: Hvad giver energi?','Hav det sjovt: Gæt energien'],['Skriv selv: Jeg sorterer affald','Skriv selv: Spar og genbrug']],[null,null,'n2_st','n2_le',null,'n2_af','n2_en',null],
[{p:'Skriv om, hvordan din familie sorterer affald. Hvilke ting kommer i hvilke spande?',b:['Jeg har skrevet mindst to slags affald.','Jeg har skrevet, hvor hver slags affald skal hen.']},{p:'Skriv om, hvordan din familie kan spare strøm og genbruge mere. Skriv mindst tre forslag.',b:['Jeg har skrevet mindst tre forslag.','Hver sætning starter med stort bogstav og slutter med punktum.'],a:['Jeg har brugt et fagord, fx energi eller genbruge.','Jeg har forklaret, hvorfor forslagene hjælper naturen.']}],AFB);}
TF.regHaefte(PB,PA,{sid:'nat',grade:2,old:'ng2',id:'ng2',prefix:'n2',title:'2. klasse',temaB:'Liv, krop, stoffer og rummet',temaA:'Avanceret: vækst, ressourcer, kræfter, materialer og målinger'});
TF.NH[2]={B:PB,A:PA};
})();

/* Tusindfryd: Læsning 2. klasse som hæfte (Basis og Avanceret), 10 dele á 8 sider, 80 sider i hvert spor.
   Faget læsning er IKKE dansk: her læser barnet tekster og forstår dem (på linjen, mellem linjerne, bag linjerne), øver ord og ordforråd,
   læsestrategier og skriver selv om det, det har læst.
   Rytmen i hver del: Tekst 1 · Læs ord hurtigt · Ordforråd · Tekst 2 · Mellem linjerne · Læsestrategier · Hav det sjovt · Skriv selv og repetition.
   Teksterne og opgaverne er selvskrevne. Basis = Fælles Mål for 2. klasse (korte tekster, på og mellem linjerne, ordforråd, eventyr).
   Avanceret = som Year 2 reading: længere tekster, bag linjerne, fagtekster med overskrifter, sammenligning, udtryk. */
(function(){
const TF=(typeof window!=='undefined'?window:globalThis).TF;
const {pick,sample,shuffle,q,uniq}=TF;
const LG=TF.LGEN,LA=TF.LAES,T=LG.T;
const mk=(nm,f)=>{Object.defineProperty(f,'name',{value:nm});return f};
const key=x=>[x.prompt,x.eq,x.visual,x.answer].join('|');
const rd=t=>`<p>${t}</p>`;
const pe=LG.pe,mark=LA.mark;
/* Vælg et element fra en bank [d, …]: helst sværhed = L, derefter lavere, aldrig set før i afsnittet */
const strip=s=>String(s).replace(/<[^>]+>/g,'');
const grp=x=>{const p=strip(x.prompt);return (x.rtype||'')+p.split(' ')[0]+(/fakta/.test(p)?'F':/fantasi/.test(p)?'X':'')+(/modsatte/.test(p)?'M':'')};
/* Det rigtige svar må ikke være det længste: byt det korteste forkerte svar ud med et forkert svar fra et tilsvarende spørgsmål */
const bal=(x,pool)=>{
  if(!x||x.kind!=='mc'||x.options.length<3||!pool||!pool.length)return x;
  const A=x.answer,len=A.length;
  if(!x.options.every(o=>o===A||o.length<len))return x;
  for(const min of [len,len-2]){
    const c=shuffle(pool.filter(w=>w!==A&&!x.options.includes(w)&&w.length>=min&&w.length<=len+14));
    if(c.length){const wr=x.options.filter(o=>o!==A).sort((a,b)=>a.length-b.length);wr[0]=c[0];x.options=[A,...wr];return x}
  }
  return x;
};
const balBank=(x,items,make,filter)=>{
  if(!x||x.kind!=='mc'||x.options.length<3)return x;
  const g=grp(x),P=[];
  items.filter(i=>!filter||filter(i)).forEach(i=>{try{const y=make(i);if(y.kind==='mc'&&grp(y)===g)P.push(...y.options.filter(o=>o!==y.answer))}catch(e){}});
  return bal(x,uniq(P));
};
const pickB=(items,L,seen,make,filter)=>{
  let pool=items.filter(i=>i[0]<=L&&(!filter||filter(i)));
  if(pool.length<5)pool=items.filter(i=>!filter||filter(i));
  const order=[...shuffle(pool.filter(i=>i[0]===L)),...shuffle(pool.filter(i=>i[0]!==L))];
  let res=null;
  for(const i of order){const x=make(i);if(!seen||!seen.has(key(x))){res=x;break}}
  if(!res)res=make(order[0]);
  return balBank(res,items,make,filter);
};
/* Samme regel for egne tekster: forkerte svar hentes fra tilsvarende spørgsmål i samme tekst */
const balLane=lane=>{
  const P={},ALL=[];
  [1,2,3].forEach(L=>lane.levels[L].forEach(p=>p[1].forEach(it=>{const t=it[0].split(':')[0],g=t+((it[1]||'Hvad').split(' ')[0]);(P[g]=P[g]||[]).push(it[3],it[4],it[5]);ALL.push(it[3],it[4],it[5])})));
  const f=x=>x&&x.kind==='mc'?bal(bal(x,P[grp(x)]),ALL):x;
  return Object.assign({},lane,{build:L=>lane.build(L).map(f),gen:(L,t,s)=>f(lane.gen(L,t,s)),chunk:L=>lane.chunk(L).map(f)});
};
/* Elementerne i en bank får et løbenummer; en halv bank = hvert andet element (så to dele ikke får de samme opgaver) */
const halfOf=(items,s)=>{items.forEach((it,i)=>{if(it.ix==null)it.ix=i});return it=>it.ix%2===s%2};
/* ------------------------------------------------------------------ */
/* Læsetekster                                                         */
/* ------------------------------------------------------------------ */
const tale=LA.tale;
const TX={};

TX.skole1=tale('h2_1a','Ny i klassen',{
1:[[`Ali er ny i 2. klasse. Han kender ingen. Han står alene ved døren og er lidt nervøs. Så kommer Sofie hen til ham. »Vil du lege med os?« spørger hun. Ali smiler. Nu har han en ven.`,[
 ['l','Hvem er ny i klassen?','Ali','Sofie','Læreren','Mads'],
 ['l','Hvor står Ali?','Ved døren','Ved tavlen','Ved vinduet','Ved bordet'],
 ['o:nervøs','','Lidt bange og urolig','Meget sulten','Rigtig glad','Helt træt','Nervøs er man, når man er lidt bange for det, der skal ske.'],
 ['l','Hvad spørger Sofie om?','Om Ali vil lege med dem','Om Ali vil gå hjem','Om Ali har en bold','Om Ali kan læse'],
 ['m','Hvorfor smiler Ali til sidst?','Han har fået en ven','Han har fået en gave','Han skal have fri','Han har vundet et spil'],
 ['m','Hvordan har Ali det først på dagen?','Han er nervøs','Han er vred','Han er stolt','Han keder sig'],
]]],
2:[[`Ali er ny i 2.b. Hans familie er lige flyttet til byen, og han kender ikke et eneste barn. Om morgenen står han alene ved garderoben og kigger ned i gulvet. Hjertet banker hurtigt. Så kommer en pige hen til ham. »Jeg hedder Sofie,« siger hun. »Vil du sidde ved siden af mig?« Ali nikker. I frikvarteret viser Sofie ham, hvor man kan spille bold. Da klokken ringer, er Ali slet ikke nervøs mere.`,[
 ['l','Hvorfor kender Ali ingen?','Han er lige flyttet til byen','Han har været syg længe','Han kom for sent i dag','Han har glemt de andre'],
 ['l','Hvad hedder pigen, der kommer hen til Ali?','Sofie','Selma','Signe','Sara'],
 ['o:garderoben','','Stedet, hvor man hænger sit tøj','Stedet, hvor man spiser frokost','Stedet, hvor man læser højt','Stedet, hvor bolde bliver gemt','En garderobe er et sted, hvor man hænger jakker og lægger sko.'],
 ['m','Hvorfor kigger Ali ned i gulvet?','Han er genert og nervøs','Han har tabt sin blyant','Han er træt af at stå op','Han kan godt lide gulvet'],
 ['m','Hvad viser Sofie ham i frikvarteret?','Hvor man kan spille bold','Hvor man kan købe mad','Hvor cyklerne står','Hvor læreren sidder'],
 ['m','Hvordan kan man se, at Ali har det bedre til sidst?','Han er ikke nervøs mere','Han er gået hjem fra skole','Han er begyndt at græde','Han er faldet i søvn'],
]]],
3:[[`Ali havde glædet sig og været bange på samme tid. Hans familie var lige flyttet til byen, og nu skulle han begynde i en ny skole. Han stod ved garderoben og stirrede ned i sine sko. Alle de andre børn grinede og snakkede højt. Ingen lagde mærke til ham.
Pludselig stod en pige foran ham. »Jeg hedder Sofie,« sagde hun. »Du kan sidde ved siden af mig, hvis du vil. Der er en ledig plads.« Ali kunne næsten ikke svare, for han havde en klump i halsen. Men han nikkede.
I frikvarteret viste Sofie ham, hvor man kunne spille bold. Da klokken ringede, opdagede Ali, at hans mave ikke længere var stram. »Det var slet ikke så slemt,« tænkte han.`,[
 ['o:stirrede','','Kiggede længe og stift','Skubbede til noget','Gemte noget væk','Pudsede noget rent','At stirre er at kigge på noget uden at se væk.'],
 ['m','Hvad betyder det, at Ali »havde glædet sig og været bange på samme tid«?','Han havde to følelser på én gang','Han var kun glad for dagen','Han var kun bange for dagen','Han havde ikke tænkt på skolen'],
 ['l','Hvorfor kunne Ali sidde ved siden af Sofie?','Der var en ledig plads','Hun havde spurgt læreren','Hendes ven var syg i dag','Han havde bedt om det'],
 ['m','Hvorfor havde Ali en klump i halsen?','Han var nervøs og blev rørt','Han havde spist for hurtigt','Han var forkølet og hostede','Han skulle til at synge'],
 ['m','Hvad betyder det, at Alis mave »ikke længere var stram«?','Han var ikke nervøs mere','Han var blevet meget sulten','Han havde fået ondt i maven','Han var blevet for træt'],
 ['b','Hvad kan man lære af historien?','Et venligt ord kan hjælpe en, der er ny','Man skal ikke skifte skole','Man skal gemme sig, når man er bange','Man skal tie i frikvarteret','Sofie var venlig mod Ali. Så blev hans første dag meget bedre.'],
]]]});

TX.skole2=tale('h2_1b','Skolens bibliotek',{
1:[[`På skolens bibliotek står der mange bøger. De står på hylder. Nogle bøger har historier i. Andre bøger fortæller fakta. Man kan låne en bog med hjem. Så skal man aflevere den igen om to uger.`,[
 ['l','Hvor står bøgerne?','På hylder','På borde','I kasser','På gulvet'],
 ['l','Hvor længe må man have bogen med hjem?','To uger','To dage','To måneder','To timer'],
 ['o:låne','','Tage noget med hjem og aflevere det igen','Købe noget i en butik','Tabe noget på vejen','Gemme noget i et skab','At låne noget er at have det et stykke tid og give det tilbage.'],
 ['l','Hvilke slags bøger er der?','Både historier og fakta','Kun billedbøger','Kun bøger om dyr','Kun skolebøger'],
 ['m','Hvorfor skal man aflevere bogen igen?','Så andre også kan låne den','Så den bliver gammel','Så man kan købe en ny','Så den kan blive vasket'],
 ['m','Hvilken bog skal man vælge for at vide noget om heste?','En bog med fakta','En bog med historier','En bog uden billeder','En bog på engelsk'],
]]],
2:[[`Sådan finder du en bog
På skolens bibliotek står bøgerne på hylder. Bøger med historier står for sig selv. Bøger med fakta står et andet sted. Fakta er ting, som er sande. De fortæller for eksempel om dyr, rummet eller byer. På hver bog sidder en lille seddel med et nummer. Nummeret fortæller, hvor bogen hører hjemme.
Kan du ikke finde en bog, kan du spørge bibliotekaren. Hun hjælper dig gerne.`,[
 ['l','Hvor står bøgerne med historier?','For sig selv','Sammen med fakta','Ved indgangen','Under bordene'],
 ['o:fakta','','Ting, som er sande','Ting, man finder på','Ting, som er gamle','Ting, som er sjove','Fakta er ting, man kan tjekke og vide, er rigtige.'],
 ['l','Hvad fortæller nummeret på sedlen?','Hvor bogen hører hjemme','Hvor gammel bogen er','Hvem der har skrevet den','Hvor mange sider den har'],
 ['m','Hvorfor har bøgerne et nummer?','Så man kan finde dem igen','Så de bliver pænere','Så man kan tælle sider','Så bibliotekaren kan sove'],
 ['m','Hvilken bog skal man vælge for at lære noget om månen?','En bog med fakta','En bog med historier','En bog om heste','En bog med sange'],
 ['m','Hvem kan hjælpe, hvis man ikke kan finde bogen?','Bibliotekaren','Naboen','Kokken','Postbuddet'],
]]],
3:[[`Skolens bibliotek
På et bibliotek er bøgerne sat i en bestemt orden, så man kan finde dem. Bøger med historier kaldes skønlitteratur. Bøger, der fortæller om virkelige ting, kaldes faglitteratur.
Sådan er bøgerne sorteret
Hver faglitteraturbog har et nummer på ryggen. Bøger om dyr har ét nummer, og bøger om sport har et andet. Når bøger om det samme emne står sammen, er det nemt at finde dem. Skønlitteraturen står i alfabetisk orden efter forfatterens efternavn.
Sådan låner du
Du viser dit lånerkort til bibliotekaren. Hun skriver på computeren, at du har lånt bogen. Du skal aflevere den til tiden, så andre også kan få glæde af den.`,[
 ['o:sorteret','','Sat i en bestemt orden','Smidt væk i en kasse','Pakket ind i papir','Malet med farver','At sortere er at lægge ting i orden, så ting, der hører sammen, kommer samlet.'],
 ['l','Hvad kaldes bøger, der fortæller om virkelige ting?','Faglitteratur','Skønlitteratur','Billedbøger','Eventyr'],
 ['m','Hvorfor står bøger om det samme emne sammen?','Så de er nemme at finde','Så de fylder mindre','Så de bliver mere spændende','Så ingen kan låne dem'],
 ['l','Hvordan står skønlitteraturen?','I alfabetisk orden efter efternavn','Efter bogens farve','Efter hvor tykke bøgerne er','Efter hvem der har lånt dem'],
 ['m','Hvorfor skal man aflevere bogen til tiden?','Så andre også kan låne den','Så bogen bliver glad','Så man selv kan låne flere','Så bibliotekaren får fri'],
 ['m','Hvad handler afsnittet »Sådan er bøgerne sorteret« mest om?','Hvordan man kan finde bøgerne','Hvordan man låner en bog','Hvem der skriver bøger','Hvordan man læser hurtigt'],
]]]});

TX.slot=tale('h2_2b','Et rigtigt slot',{
1:[[`For mange år siden boede konger og riddere på slotte. Slottet havde tykke mure af sten. Rundt om slottet var der en grav med vand. Man kom kun ind over en bro. Når der kom fjender, løftede man broen op.`,[
 ['l','Hvem boede på slottene?','Konger og riddere','Bønder og fiskere','Lærere og børn','Bagere og smede'],
 ['l','Hvad var murene lavet af?','Sten','Træ','Glas','Papir'],
 ['o:fjender','','Dem, der vil gøre skade','Dem, der kommer på besøg','Dem, der bringer gaver','Dem, der bager brød','En fjende er en, der vil gøre én ondt.'],
 ['l','Hvad var der rundt om slottet?','En grav med vand','En stor skov','En høj bakke','En lang vej'],
 ['m','Hvorfor løftede man broen op, når der kom fjender?','Så de ikke kunne komme ind','Så der kunne sejle både forbi','Så man kunne fiske','Så broen kunne tørre'],
 ['m','Hvorfor var murene så tykke?','De skulle beskytte dem, der boede der','De skulle se pæne ud','De skulle holde regnen ude','De skulle gøre slottet lille'],
]]],
2:[[`Et slot i gamle dage
For mange hundrede år siden byggede man slotte for at beskytte kongen og hans folk. Slottet havde tykke mure af sten og høje tårne. Fra tårnet kunne vagterne se langt væk og opdage fjender i god tid. Rundt om slottet lå en voldgrav fyldt med vand. Man kunne kun komme ind over en vindebro. Når der var fare, trak man broen op med kæder.
I dag bor der ikke riddere på slottene. Mange er blevet til museer, hvor man kan se, hvordan folk levede dengang.`,[
 ['l','Hvorfor byggede man slotte?','For at beskytte kongen og hans folk','For at have et sted at lege','For at gemme guld og sølv','For at dyrke grøntsager'],
 ['o:voldgrav','','En grav med vand rundt om slottet','En vej op til tårnet','Et rum under jorden','En høj mur af jord','Vold betyder en høj kant af jord. En voldgrav er en grav, der er fyldt med vand.'],
 ['m','Hvorfor stod vagterne i tårnet?','Så de kunne se fjenderne langt væk','Så de kunne sove lidt','Så de kunne spise i fred','Så de kunne se fuglene'],
 ['m','Hvad gjorde man ved vindebroen, når der var fare?','Man trak den op med kæder','Man malede den rød','Man gik hen over den','Man tog den med hjem'],
 ['l','Hvad er mange af slottene blevet til i dag?','Museer','Skoler','Butikker','Flyvepladser'],
 ['m','Hvad kan man se på et slotsmuseum?','Hvordan folk levede for længe siden','Hvordan man bygger et fly','Hvordan man bager brød i dag','Hvordan man bruger en telefon'],
]]],
3:[[`Slottets forsvar
Et middelalderslot skulle ikke kun være et hjem. Det skulle også være en fæstning, som kunne holde fjenderne ude. Derfor tænkte bygmestrene på alt.
Murene og tårnene
Murene var flere meter tykke og lavet af sten, så de ikke kunne brænde. Fra de høje tårne kunne vagterne spotte fjenderne, længe før de nåede frem. Øverst i muren var der små huller, hvor bueskytterne kunne skyde, uden at fjenderne kunne ramme dem.
Vand og bro
Rundt om slottet lå en dyb voldgrav. Den var svær at krydse, og den holdt stigerne væk fra murene. Eneste vej ind gik over en vindebro, der kunne hejses op, hvis der var fare.`,[
 ['o:fæstning','','Et stærkt sted, som kan forsvares','Et sted, hvor man holder fest','Et sted, hvor man sover','Et sted, hvor man sælger mad','En fæstning er bygget til at kunne holde fjender ude.'],
 ['m','Hvorfor var murene lavet af sten og ikke af træ?','Stenen kunne ikke brænde','Træ var meget dyrt','Sten er lettere at bære','Sten er mere farverig'],
 ['o:spotte','','Opdage og få øje på','Lave grin med','Bygge op igen','Gemme sig for','At spotte noget er at få øje på det langt væk.'],
 ['m','Hvorfor var der små huller øverst i muren?','Så bueskytterne kunne skyde i skjul','Så luften kunne komme ind','Så fuglene kunne bygge rede','Så lyset kunne komme ind'],
 ['m','Hvorfor var voldgraven en god idé?','Fjenderne kunne ikke komme tæt på murene','Børnene kunne lege i vandet','Slottet fik flere fisk','Der kom mere lys ind'],
 ['b','Hvad vil teksten fortælle os?','Slottene var bygget med mange smarte forsvar','Slotte var kedelige at bo i','Man bygger ikke slotte mere','Kongen var bange for fisk','Teksten fortæller om mure, tårne, voldgrav og bro. Alt sammen skulle holde fjenderne ude.'],
]]]});

TX.uld=tale('h2_3b','Fra får til trøje',{
1:[[`Fåret har en tyk pels af uld. Om foråret klipper bonden den af. Det gør ikke ondt. Ulden bliver vasket og lavet til garn. Af garn kan man strikke en varm trøje.`,[
 ['l','Hvad har fåret på kroppen?','Uld','Fjer','Skæl','Hår som en hund'],
 ['l','Hvornår klipper bonden ulden af?','Om foråret','Om vinteren','Om natten','Hver dag'],
 ['o:garn','','Tynde tråde, man kan strikke med','Et stort net til fiskeri','En slags sæbe','Et stykke læder','Garn er lange tråde lavet af fx uld.'],
 ['l','Hvad bliver garn brugt til?','At strikke en trøje','At bage et brød','At bygge et hus','At skrive et brev'],
 ['m','Hvorfor gør det ikke ondt at klippe ulden af?','Ulden har ingen følelse i sig','Fåret er stærkt','Bonden bruger en stor kniv','Fåret er bange'],
 ['m','Hvorfor kan man bruge uld til en varm trøje?','Ulden er tyk og holder på varmen','Ulden er meget tung','Ulden er rød','Ulden er våd'],
]]],
2:[[`Sådan bliver uld til en trøje
Om foråret klipper bonden fårene. Fåret får det ikke koldt, for der kommer ny uld igen. Først vasker man ulden, så den bliver ren. Så kæmmer man den, så trådene ligger pænt. Derefter bliver ulden spundet til garn. Garnet kan man farve med mange farver. Til sidst strikker man garnet til en trøje, en hue eller et par vanter.`,[
 ['l','Hvad gør man først med ulden efter klipningen?','Man vasker den','Man farver den','Man strikker den','Man spinder den'],
 ['o:kæmmer','','Trækker den glat, så trådene ligger ens','Skærer den i små stykker','Lægger den i vand','Smider den væk','Man kæmmer sit hår. Man kæmmer også uld, så den bliver glat.'],
 ['m','Hvorfor fryser fåret ikke, når ulden er klippet af?','Der kommer ny uld igen','Fåret får en trøje på','Det er altid varmt','Fåret går ind i huset'],
 ['l','Hvad bliver ulden spundet til?','Garn','Papir','Mel','Reb af jern'],
 ['m','Hvad sker der lige før, man strikker?','Garnet bliver farvet','Fåret bliver klippet','Ulden bliver vasket første gang','Trøjen bliver solgt'],
 ['m','Hvilken ting kan man ikke lave af garn?','En kop','En hue','Et par vanter','En trøje'],
]]],
3:[[`Uld, en klog gave fra naturen
Fåret bærer sin uld hele året, så den kan holde både kulde og regn ude. Alligevel klipper bonden den af en gang om året, som regel om foråret. Hvis ulden ikke blev klippet, ville fåret blive for varmt om sommeren.
Fra pels til garn
Først skal ulden vaskes, for den er fuld af snavs og fedt fra fåret. Derefter kæmmes den, så alle trådene ligger i samme retning. Så bliver den spundet, altså snoet sammen til lange tråde. Det er garn. Garnet kan farves med farver fra planter, for eksempel løg og brændenælder.
Ulden er god at have på
Uld kan holde på varmen, selv hvis den bliver lidt våd. Derfor er uldtøj godt til vinterture og til dem, der arbejder udenfor.`,[
 ['m','Hvorfor klipper bonden ulden af om foråret?','Så fåret ikke bliver for varmt om sommeren','Så der kan komme sne på fåret','Så fåret kan blive vasket','Så bonden kan lege med den'],
 ['o:spundet','','Snoet sammen til lange tråde','Skåret i små stykker','Vasket i varmt vand','Pakket ind i papir','At spinde uld er at sno de små tråde sammen til garn.'],
 ['l','Hvad kan man farve garnet med?','Farver fra planter','Kun sort maling','Mælk og sukker','Sand fra stranden'],
 ['m','Hvorfor skal ulden vaskes?','Den er fuld af snavs og fedt','Den er for lille','Den er for tør','Den er for tynd'],
 ['m','Hvorfor er uldtøj godt til dem, der arbejder udenfor?','Det holder på varmen, selvom det er lidt vådt','Det er meget let at vaske','Det er billigt at købe','Det er altid hvidt'],
 ['b','Hvorfor har overskriften ordene »en klog gave fra naturen«?','Uld er nyttig, og fåret gør ingen skade for den','Fåret har lært at strikke','Naturen giver kun uld','Uld kan tale'],
]]]});

TX.bamse=tale('h2_4a','Bamse er væk',{
1:[[`Bamse er Idas hund. En dag er han væk. Ida kalder: »Bamse! Bamse!« Ingen hund kommer. Ida går ud i haven. Der sidder Bamse under et træ. Han har en stor kæp i munden. Ida griner og giver ham en klap.`,[
 ['l','Hvem er Bamse?','Idas hund','Idas kat','Idas bror','Idas ven'],
 ['l','Hvor sidder Bamse?','Under et træ','Oppe i et træ','Ved vejen','Inde i huset'],
 ['o:kæp','','Et stykke træ, man kan lege med','En stor sten','En lille kage','Et stykke papir','En kæp er en tynd gren af et træ.'],
 ['l','Hvad har Bamse i munden?','En stor kæp','En bold','En sko','En bone'],
 ['m','Hvordan har Ida det, før hun finder Bamse?','Hun er bekymret','Hun er sur','Hun er træt','Hun er sulten'],
 ['m','Hvorfor griner Ida til sidst?','Bamse er i haven med sin kæp','Bamse har spist hendes mad','Bamse kan tale','Bamse har taget hendes hat'],
]]],
2:[[`Ida kunne ikke finde Bamse nogen steder. Hun så under sofaen, bag døren og i kurven. Han var der ikke. Hendes hjerte begyndte at banke hurtigt. »Bamse!« råbte hun, og hun kaldte lige så højt, som hun kunne. Så hørte hun en lille lyd ude fra haven. Hun løb ud. Dér sad Bamse under æbletræet. Han gravede et hul og havde jord på hele snuden. Ida lo højt. »Du er en skøn hund,« sagde hun, »men du skal ikke gemme dig!«`,[
 ['l','Hvor leder Ida først efter Bamse?','Under sofaen, bag døren og i kurven','I haven og på vejen','I skolen og på legepladsen','I garagen og i skuret'],
 ['o:snuden','','Hundens næse og mund','Hundens hale','Hundens ører','Hundens poter','Snuden er den forreste del af en hunds ansigt.'],
 ['m','Hvorfor banker Idas hjerte hurtigt?','Hun er bange for, at Bamse er væk','Hun har løbet en lang tur','Hun er glad for sin hund','Hun er sulten og træt'],
 ['l','Hvad laver Bamse i haven?','Han graver et hul','Han sover i en kurv','Han spiser sin mad','Han leger med en bold'],
 ['m','Hvordan kan man se, at Bamse har gravet?','Han har jord på hele snuden','Han har en bold i munden','Han ligger i sin kurv','Han har et nyt halsbånd på'],
 ['m','Hvorfor lo Ida højt?','Hun var lettet og syntes, han var sjov','Hun var vred på ham','Hun var meget bange','Hun var ked af det'],
]]],
3:[[`Ida tømte hele huset for steder at lede. Hun så under sofaen, bag døren, i vaskerummet og i Bamses kurv. Ingen hund. Hendes hjerte hamrede, og der kom en klump i halsen. Hvad nu, hvis han var løbet ud på vejen?
»Bamse!« råbte hun, så højt hun kunne. Først var der stille. Så hørte hun en svag skraben fra haven. Hun styrtede ud. Under det store æbletræ sad Bamse og gravede for fuld kraft. Jorden fløj om ørerne på ham, og hele hans snude var sort af mudder.
Ida lod sig falde ned i græsset og lo, så tårerne trillede. »Du er heldig, at du er så sød,« sagde hun og kløede ham bag ørerne. »Næste gang siger du bare til, når du vil grave.«`,[
 ['o:hamrede','','Bankede kraftigt og hurtigt','Blev helt stille','Sad fast i halsen','Svævede væk','Når hjertet hamrer, banker det meget hårdt, fordi man er bange eller har travlt.'],
 ['m','Hvad var Ida bange for?','At Bamse var løbet ud på vejen','At Bamse havde spist kagen','At Bamse var syg','At Bamse ville bide hende'],
 ['m','Hvordan ved vi, at Bamse var ivrig efter at grave?','Jorden fløj om ørerne på ham','Han lå og sov','Han stod stille og lyttede','Han løb væk fra haven'],
 ['m','Hvorfor lo Ida, så tårerne trillede?','Hun var meget lettet og syntes, han så sjov ud','Hun var meget vred på hunden','Hun var ked af, at haven var ødelagt','Hun havde tabt sine nøgler'],
 ['o:kløede','','Gnavede let med fingrene','Slog hårdt med hånden','Børstede med en børste','Vaskede med vand','At klø er at gnide let med fingrene på huden.'],
 ['b','Hvad viser slutningen om Ida?','Hun er glad for sin hund, selvom den er uartig','Hun vil ikke have en hund mere','Hun er ligeglad med Bamse','Hun vil have en kat i stedet'],
]]]});

TX.pindsvin=tale('h2_4b','Pindsvinet',{
1:[[`Pindsvinet har pigge på ryggen. Det spiser snegle og orme. Når det er farligt, ruller det sig sammen til en kugle. Om vinteren sover pindsvinet i en bunke af blade. Det vågner først, når det bliver forår.`,[
 ['l','Hvad har pindsvinet på ryggen?','Pigge','Fjer','Pels','Skæl'],
 ['l','Hvad spiser pindsvinet?','Snegle og orme','Frø og nødder','Fisk og krebs','Græs og blomster'],
 ['o:kugle','','Noget rundt som en bold','Noget fladt som et ark','Noget spidst som en nål','Noget langt som en stige','En kugle er rund, ligesom en bold.'],
 ['l','Hvor sover pindsvinet om vinteren?','I en bunke blade','I et hul i vandet','I et træ','Ude på marken'],
 ['m','Hvorfor ruller pindsvinet sig sammen?','For at beskytte sig','For at lege','For at sove','For at finde mad'],
 ['m','Hvornår vågner pindsvinet igen?','Når det bliver forår','Når det sner','Når det er midnat','Når solen går ned'],
]]],
2:[[`Pindsvinets vinter
Pindsvinet har omkring seks tusind pigge på ryggen. Når en ræv kommer for tæt på, ruller pindsvinet sig sammen til en kugle, så piggene stikker ud til alle sider. Om sommeren spiser pindsvinet snegle, orme og biller. Det spiser meget og bliver tykt. Når det bliver koldt, finder pindsvinet en bunke af blade og grene og kravler ind. Dér sover det hele vinteren uden at spise. Det lever af det fedt, det har lagt sig til om sommeren.`,[
 ['l','Hvor mange pigge har et pindsvin?','Omkring seks tusind','Omkring seks hundrede','Omkring seks','Omkring seks millioner'],
 ['m','Hvorfor ruller pindsvinet sig sammen, når en ræv kommer?','Så piggene beskytter det','Så det kan sove','Så det kan lege','Så det kan se bedre'],
 ['o:fedt','','Det, kroppen kan leve af, når der ikke er mad','Det, man køber i en butik','Det, der gør pigge hårde','Det, man drikker på varme dage','Kroppens fedt kan bruges som mad, når pindsvinet sover.'],
 ['m','Hvorfor spiser pindsvinet så meget om sommeren?','Det skal være tykt til vinteren','Det er altid sulten','Det vil blive større end en ræv','Det har ikke andet at lave'],
 ['l','Hvor sover pindsvinet om vinteren?','I en bunke af blade og grene','I et hul under en sø','I en kasse hos mennesker','I et træs top'],
 ['m','Hvad sker der, hvis pindsvinet ikke har lagt fedt på?','Det har svært ved at klare vinteren','Det bliver et nyt dyr','Det spiser mere om vinteren','Det flytter til varme lande'],
]]],
3:[[`Pindsvinet: pigge og dvale
Hvem er pindsvinet?
Pindsvinet er et lille pattedyr med omkring seks tusind pigge på ryggen. Piggene er egentlig hår, der er blevet hårde og spidse. Pindsvinet er mest vågen om natten og leder efter snegle, orme og biller.
Beskyttelse
Når pindsvinet bliver bange, ruller det sig sammen i en kugle. Så er det kun piggene, fjenden kan se. Ræve og ugler giver ofte op.
Vinterdvale
Om efteråret spiser pindsvinet så meget, som det kan. Derefter bygger det en rede af løv. Her går det i dvale. Hjertet slår langsommere, og pindsvinet bruger næsten ingen energi. Det lever af sit fedt, til det bliver forår.`,[
 ['o:dvale','','En dyb søvn, hvor kroppen bruger lidt energi','En lang rejse til et varmt land','En leg med andre pindsvin','En hurtig løbetur','Dvale er en slags vintersøvn, hvor dyret næsten ikke bruger energi.'],
 ['l','Hvad er pindsvinets pigge egentlig?','Hår, der er blevet hårde og spidse','Små tænder','Tynde grene','Skæl, der er vokset ud'],
 ['m','Hvorfor kan man sjældent se pindsvin om dagen?','De er mest vågne om natten','De bor under vand','De er bange for sollys','De sover hele året'],
 ['m','Hvorfor giver ræve og ugler ofte op?','De kan ikke komme forbi piggene','De er ikke sultne','De kan ikke se kuglen','De er bange for lyden'],
 ['m','Hvorfor spiser pindsvinet så meget om efteråret?','Fedtet skal række hele vinteren','Det vil være større end sine venner','Det kan lide at spise','Det skal bygge en rede af maden'],
 ['b','Hvad viser teksten om pindsvinet?','Det har gode måder at klare farer og kulde på','Det er farligt for andre dyr','Det bor kun i skove','Det er bange for mørke'],
]]]});

TX.stork=tale('h2_5b','Når storken rejser',{
1:[[`Storken bor i Danmark om sommeren. Den bygger en stor rede på et tag. Her får den unger. Om efteråret bliver det koldt. Så flyver storken til Afrika. Næste forår kommer den tilbage.`,[
 ['l','Hvor bor storken om sommeren?','I Danmark','I Afrika','I Norge','På havet'],
 ['l','Hvor bygger storken sin rede?','På et tag','I et hul i jorden','Under vandet','I en hule'],
 ['o:unger','','Børn af et dyr','Venner af et dyr','Ben af et dyr','Fjer af et dyr','Dyrebørn kaldes unger.'],
 ['l','Hvornår flyver storken til Afrika?','Om efteråret','Om foråret','Om sommeren','Midt om natten'],
 ['m','Hvorfor flyver storken væk om efteråret?','Det bliver koldt, og maden forsvinder','Den er træt af redens tag','Den vil møde sine venner','Den vil lære at svømme'],
 ['m','Hvad sker der om foråret?','Storken kommer tilbage','Storken bygger rede i Afrika','Storken sover i sin rede','Storken forlader Danmark for altid'],
]]],
2:[[`Trækfuglen storken
Storken er en trækfugl. Det betyder, at den flytter, når årstiden skifter. Om sommeren bor den i Danmark. Her bygger den en stor rede af grene på et tag eller i et højt træ. Hunnen lægger æg, og to til fire unger kommer ud. Når det bliver efterår, er der ikke så meget mad. Så samler storkene sig i flokke og flyver mange tusind kilometer til Afrika. Her er der varmt hele året. Om foråret flyver de hjem igen.`,[
 ['o:trækfugl','','En fugl, der flytter, når årstiden skifter','En fugl, der aldrig flyver','En fugl, der bor på et tag','En fugl, der kun spiser fisk','En trækfugl trækker af sted, når det bliver koldt, og kommer igen om foråret.'],
 ['l','Hvor bygger storken sin rede?','På et tag eller i et højt træ','I et hul i jorden','Under en bro','På en stor sten'],
 ['m','Hvorfor flyver storkene til Afrika?','Der er varmt og mere mad','Der er flere tage at bo på','Der er færre fugle','Der er ingen vinter i Danmark'],
 ['l','Hvor mange unger kan der komme ud af æggene?','To til fire','Ti til tyve','Én hver gang','Hundrede'],
 ['m','Hvorfor samler storkene sig i flokke, før de flyver?','De skal flyve sammen på den lange tur','De vil spise sammen','De vil bygge en ny rede','De vil kæmpe mod hinanden'],
 ['m','Hvad kan man sige om storkens liv?','Den bor to steder i løbet af et år','Den bor altid det samme sted','Den bor kun i Afrika','Den bor på havet'],
]]],
3:[[`Storkens lange rejse
Hvorfor trækker storken?
Storken spiser frøer, mus og orme. Om vinteren er jorden i Danmark hård og kold, og der er næsten ingen mad. Derfor flyver storken af sted, så den kan overleve.
Rejsen
Storken flyver mange tusind kilometer. Den bruger meget lidt energi, for den svæver på varm luft, der stiger op fra jorden. Den kan ikke flyve over store hav, så den følger landjorden og rejser rundt om havene. Turen tager flere uger. Undervejs hviler storkene i store flokke.
Hjemme igen
Om foråret vender storkene tilbage til den samme rede. Hannen kommer ofte først. Når hunnen er kommet, reparerer de reden sammen. Så venter de på æggene.`,[
 ['m','Hvorfor kan storken ikke blive i Danmark om vinteren?','Der er næsten ingen mad','Der er for mange mennesker','Redens tag er væk','Der er ikke noget vand'],
 ['o:svæver','','Flyver stille uden at baske meget med vingerne','Falder hurtigt mod jorden','Svømmer under vandet','Løber hen ad jorden','At svæve er at flyve rolig og let, uden at bruge mange kræfter.'],
 ['m','Hvorfor følger storken landjorden?','Den kan ikke flyve over store hav','Den vil se byerne','Den kan lide at se træer','Den er bange for fisk'],
 ['l','Hvem kommer ofte først tilbage til reden?','Hannen','Hunnen','Ungerne','Naboen'],
 ['m','Hvad gør storkene, når de er kommet tilbage?','De reparerer reden sammen','De bygger en helt ny rede i Afrika','De flyver straks væk igen','De lægger æg i græsset'],
 ['b','Hvad kan overskriften »Storkens lange rejse« fortælle os?','Rejsen er lang, og den er vigtig for storken','Storken rejser for at blive klogere','Storken tager på ferie hvert år','Rejser er farlige for alle dyr'],
]]]});

TX.brod=tale('h2_6b','Fra korn til brød',{
1:[[`Bonden sår korn på marken. Kornet vokser hele sommeren. Om efteråret høster bonden det. På en mølle bliver kornet til mel. Bageren blander mel og vand og bager brød. Nu kan vi spise det.`,[
 ['l','Hvad sår bonden på marken?','Korn','Kartofler','Æbler','Blomster'],
 ['l','Hvornår høster bonden kornet?','Om efteråret','Om vinteren','Om foråret','Hver morgen'],
 ['o:høster','','Tager det, der er vokset, ind fra marken','Planter nye frø i jorden','Vander planterne med en slange','Klipper græsset kort','At høste er at samle det ind, der er vokset.'],
 ['l','Hvad bliver kornet til på møllen?','Mel','Sukker','Mælk','Salt'],
 ['m','Hvem bager brødet?','Bageren','Bonden','Fiskeren','Slagteren'],
 ['m','Hvad sker der først?','Bonden sår kornet','Bageren bager brød','Kornet bliver til mel','Vi spiser brødet'],
]]],
2:[[`Fra korn til brød
Det begynder på marken. Om foråret sår bonden korn, fx hvede eller rug. Kornet vokser og bliver gult og tørt. Når det er modent, kører en stor mejetærsker over marken og høster kornet. Kornet bliver kørt til en mølle. Her knuser to store sten eller valser kornet til mel. Bageren blander melet med vand, gær og salt. Det bliver til en dej, som skal stå og hæve. Til sidst kommer dejen ind i ovnen, og brødet bliver bagt.`,[
 ['l','Hvad kører over marken, når kornet er modent?','En mejetærsker','En lastbil med mel','En traktor med vand','En stor ovn'],
 ['o:hæve','','Blive større og luftig','Blive varm og tør','Blive hård som sten','Blive helt flydende','Dejen hæver, fordi gæren laver små luftbobler i den.'],
 ['m','Hvad sker der med kornet på møllen?','Det bliver knust til mel','Det bliver sået i jorden','Det bliver malet gult','Det bliver sendt til Afrika'],
 ['m','Hvorfor kommer dejen ind i ovnen til sidst?','Så den bliver bagt til brød','Så den bliver kold','Så den kan hæve','Så den bliver våd'],
 ['l','Hvad blander bageren melet med?','Vand, gær og salt','Mælk og smør','Sukker og kakao','Ost og skinke'],
 ['m','Hvilken ting nævnes ikke i teksten?','Sukker','Mel','Vand','Gær'],
]]],
3:[[`Brødets lange vej
På marken
Kornet såes om foråret, og det vokser hele sommeren. Når kornet er modent, har det en gylden farve. Det er tid til høst. En mejetærsker kører hen over marken, skærer kornet og slår kernerne ud af aksene. Halmen, der er tilbage, kan bruges som foder eller strøelse til dyr.
På møllen
Kernerne bliver kørt til en mølle. Her knuser store valser kornet til mel. Fuldkornsmel indeholder hele kernen, så det har flere fibre og vitaminer end hvidt mel.
Hos bageren
Bageren blander mel med vand, gær og salt. Gær er små levende svampe, der gør, at dejen hæver. Dejen skal hæve i flere timer, før den kommer ind i en varm ovn. Så bliver den til et lunt, duftende brød.`,[
 ['o:valser','','Store ruller, der presser kornet flad','Små kasser til mel','Høje siloer til korn','Skarpe knive til halm','Valser er store ruller, som presser eller maler noget.'],
 ['l','Hvad bruges halmen til?','Foder eller strøelse til dyr','Mel til brød','Gær til dej','Pynt til huset'],
 ['m','Hvorfor har fuldkornsmel flere fibre end hvidt mel?','Det indeholder hele kernen','Det er lavet af et andet korn','Det er malet i længere tid','Der er tilsat sukker'],
 ['m','Hvad sker der med dejen, fordi der er gær i?','Den bliver luftig og stor','Den bliver lille og hård','Den bliver sur og grøn','Den bliver til mel'],
 ['m','Hvorfor kaldes gær »levende svampe«?','Gær er små organismer, der vokser i dejen','Gær vokser på træer','Gær er lavet af mel','Gær er en slags sten'],
 ['b','Hvad vil overskriften »Brødets lange vej« fortælle os?','Der er mange trin, før man kan spise brød','Brød bliver kørt langt væk','Brød er svært at bage','Bageren går langt hver dag'],
]]]});

TX.telt=tale('h2_7a','Natten i teltet',{
1:[[`Emil og Aisha sover i telt i haven. Det er mørkt. De har en lommelygte. Pludselig hører de en lyd. Knæk! Hjertet banker. Aisha tænder lygten. Det er bare et lille pindsvin. Så falder de i søvn.`,[
 ['l','Hvor sover Emil og Aisha?','I et telt i haven','I et hus i skoven','I deres senge','Hos mormor'],
 ['l','Hvad har de med?','En lommelygte','En computer','En bold','En guitar'],
 ['o:lyd','','Noget, man hører','Noget, man ser','Noget, man smager','Noget, man mærker','Lyd er noget, man hører med ørerne.'],
 ['l','Hvad var det, der lavede lyden?','Et lille pindsvin','En stor hund','Et menneske','En fugl'],
 ['m','Hvorfor banker deres hjerte?','De bliver bange','De er meget sultne','De har løbet langt','De er blevet kolde'],
 ['m','Hvorfor kan de falde i søvn til sidst?','De ved nu, at der ikke er fare','De er blevet sultne','De har fået ny lygte','De har spist kage'],
]]],
2:[[`Det var mørkt i teltet. Emil og Aisha lå tæt ved siden af hinanden i deres sovepose. »Kan du se stjernerne?« hviskede Aisha. De kiggede op gennem det lille vindue i teltet. Så hørte de en lyd udenfor. Knæk, knæk, knæk. Emil holdt vejret. »Hvad er det?« hviskede han. Aisha tændte lommelygten og åbnede teltet. Der lå et lille pindsvin og snuste til græsset. De begyndte at fnise. »Så er vi ikke alene,« sagde Aisha. Kort efter faldt de i søvn.`,[
 ['l','Hvad kan de se gennem det lille vindue?','Stjernerne','Månen og solen','Pindsvinet','Haven og huset'],
 ['o:hviskede','','Talte meget stille','Råbte meget højt','Sang en sang','Grinede højt','At hviske er at tale så stille, at kun én kan høre det.'],
 ['m','Hvorfor holdt Emil vejret?','Han var bange og lyttede','Han skulle dykke','Han ville tælle','Han var ved at sove'],
 ['l','Hvad lå udenfor teltet?','Et lille pindsvin','Et stort træ','En hund','En bold'],
 ['m','Hvorfor begyndte de at fnise?','De var lettede, da de så, hvad det var','De var vrede på pindsvinet','De var bange for mørke','De havde glemt lygten'],
 ['m','Hvad mener Aisha med »Så er vi ikke alene«?','Der er et dyr i nærheden','De skal ikke sove','Mor er kommet med','De er faret vild'],
]]],
3:[[`Teltet var mørkt og varmt, og det duftede af græs og sovepose. Emil og Aisha lå side om side og kiggede op i det lille net, der var teltets vindue. Stjernerne blinkede som små, lysende prikker. »Tænk, at nogle af dem er sole langt, langt væk,« hviskede Aisha.
Pludselig lød et knæk lige uden for teltet. Så et til. Emil holdt vejret, og hans hjerte hamrede. »Det må være et monster,« sagde han med spagfærdig stemme. Aisha rakte ud efter lommelygten og åbnede lynlåsen helt langsomt. Lyset ramte et lille, pigget væsen, der snusede i græsset. Pindsvinet ænsede dem slet ikke.
Børnene lo, så teltet rystede. »Et monster med pigge!« fnisede Emil. De lå længe og lyttede til pindsvinets små skridt. Så blev de trætte, og stjernerne forsvandt, mens de faldt i søvn.`,[
 ['o:spagfærdig','','Usikker og ræd','Høj og tydelig','Vred og skarp','Glad og stolt','En spagfærdig stemme er svag og rystende, fordi man er bange.'],
 ['m','Hvorfor tror Emil, at det er et monster?','Han er bange og kan ikke se, hvad der laver lyden','Han har set et monster før','Han har læst om monstre','Aisha har fortalt ham det'],
 ['o:ænsede','','Lagde mærke til','Spiste','Gemte sig for','Legede med','At ænse noget er at lægge mærke til det. Pindsvinet var ligeglad med børnene.'],
 ['m','Hvorfor rystede teltet?','Børnene lo højt','Pindsvinet løb ind i det','Vinden blæste hårdt','Teltet blev revet ned'],
 ['m','Hvad betyder det, at »stjernerne forsvandt, mens de faldt i søvn«?','De lukkede øjnene, så de ikke kunne se dem','Stjernerne faldt ned på jorden','Det blev lyst af solen','Børnene gik ud i haven'],
 ['b','Hvad viser historien om at være bange?','Det, man er bange for, er ofte ufarligt','Man skal aldrig sove ude','Man skal altid have en lygte','Dyr er altid farlige'],
]]]});

TX.maane=tale('h2_7b','Månen',{
1:[[`Månen er en stor, rund klode. Den ligger højt oppe på himlen. Månen lyser ikke selv. Den får sit lys fra solen. Nogle nætter ser man hele månen. Andre nætter ser man kun en tynd bue.`,[
 ['l','Hvor er månen?','Højt oppe på himlen','Nede i havet','Inde i skoven','På en mark'],
 ['l','Hvor får månen sit lys fra?','Fra solen','Fra stjernerne','Fra jorden','Fra lamper'],
 ['o:klode','','Noget rundt som en bold','Noget fladt som et ark','Noget spidst som en nål','Noget stort som et hus','En klode er rund som en bold.'],
 ['l','Hvad ser man nogle nætter?','Hele månen','Ingen stjerner','Kun solen','En stor sky'],
 ['m','Hvornår kan man se månen bedst?','Når det er mørkt','Når solen står højt','Når det regner','Når det er frokost'],
 ['m','Hvorfor ser månen ikke altid ens ud?','Vi ser forskellige dele af den, der er oplyst','Den bliver vasket hver nat','Den er bange for solen','Den går i seng'],
]]],
2:[[`Månen
Månen drejer rundt om Jorden. Det tager omkring en måned. Månen er en klode af sten. Den lyser ikke selv, men solen skinner på den. Derfor kan vi se den om natten. Nogle gange ser vi hele månen. Det kaldes fuldmåne. Andre gange ser vi kun en tynd bue. På månen er der ingen luft og intet vand. I 1969 gik de første mennesker på månen. Dér så de store huller, der hedder kratere.`,[
 ['l','Hvor lang tid tager det, før månen har været rundt om Jorden?','Omkring en måned','Omkring en uge','Omkring et år','Omkring en dag'],
 ['o:fuldmåne','','Når hele månen er lys','Når månen er helt væk','Når månen er rød','Når månen er lille','Når man kan se hele den runde måne, hedder det fuldmåne.'],
 ['m','Hvorfor kan vi se månen om natten?','Solen skinner på den','Den er en stor lampe','Den er lavet af is','Den lyser af sig selv'],
 ['l','Hvad hedder de store huller på månen?','Kratere','Søer','Bjerge','Huler'],
 ['m','Hvorfor kan der ikke bo dyr og planter på månen?','Der er ingen luft og intet vand','Der er alt for mange mennesker','Der er for varmt i skyggen','Der er for mange fugle'],
 ['m','Hvad skete der i 1969?','De første mennesker gik på månen','Månen blev opdaget','Månen faldt ned','Solen slukkede'],
]]],
3:[[`Månen, Jordens nabo
Hvad er månen?
Månen er en klode af sten, der kredser om Jorden. Den er omkring fire gange mindre end Jorden. Månen lyser ikke selv. Vi kan kun se den, fordi den kaster solens lys tilbage mod os.
Månens former
Månen ser ikke ens ud hver nat. Når solen kun lyser en lille del af den side, vi kan se, ser vi en tynd bue. Når hele siden er lys, er det fuldmåne. Når vi slet ikke kan se den, er det nymåne. Det tager omkring en måned fra den ene fuldmåne til den næste.
Månens overflade
Månen er dækket af støv og stenhuller, der hedder kratere. De er opstået, når meteorer har ramt månen. Fordi der ingen luft er, vil et fodspor på månen ligge der i mange år.`,[
 ['o:kredser','','Bevæger sig i en rundt bane om noget','Står helt stille på ét sted','Falder hurtigt mod jorden','Lyser kraftigt i mørket','At kredse er at bevæge sig i en cirkel om noget andet.'],
 ['m','Hvorfor ser vi nogle nætter kun en tynd bue?','Solen lyser kun en lille del af månen, vi kan se','Månen er gået i stykker','Månen er flyttet langt væk','En sky dækker hele himlen'],
 ['l','Hvad hedder det, når vi slet ikke kan se månen?','Nymåne','Fuldmåne','Halvmåne','Solmåne'],
 ['m','Hvad er årsagen til, at der er kratere på månen?','Meteorer har ramt den','Vandet har gravet dem','Mennesker har sprængt dem','Vinden har blæst dem ud'],
 ['m','Hvorfor bliver et fodspor på månen liggende i mange år?','Der er ingen vind og luft, der kan viske det ud','Månen er meget kold','Fodsporet er lavet af guld','Ingen går på månen'],
 ['b','Hvorfor kalder teksten månen »Jordens nabo«?','Den er det himmellegeme, der er tættest på os','Der bor mennesker på den','Den er lige så stor som Jorden','Den ligger lige ved siden af solen'],
]]]});


TX.bonne=tale('h2_8b','Fra frø til bønne',{
1:[[`Et frø er lille og hårdt. Man lægger det i jorden og giver det vand. Så kommer der en rod. Roden vokser ned i jorden. En lille spire vokser op mod lyset. Til sidst er der en stor plante.`,[
 ['l','Hvad lægger man i jorden?','Et frø','En sten','En kartoffel','Et æble'],
 ['l','Hvad får frøet at drikke?','Vand','Saft','Mælk','Te'],
 ['o:spire','','En lille ny plante, der kommer op af frøet','En stor gammel plante','Et dyr i jorden','En sten i haven','En spire er den første lille plante, der vokser ud af et frø.'],
 ['l','Hvilken vej vokser roden?','Ned i jorden','Op mod himlen','Ud til siden i luften','Ind i huset'],
 ['m','Hvorfor vokser spiren op mod lyset?','Planter har brug for lys','Spiren er bange for jord','Spiren vil se fuglene','Spiren vil gemme sig'],
 ['m','Hvad sker der først?','Man lægger frøet i jorden','Der er en stor plante','Spiren kommer op','Man spiser planten'],
]]],
2:[[`Sådan vokser en bønne
Prøv selv: Læg en tør bønne i et glas med fugtig vat. Sæt glasset i vindueskarmen. Efter nogle dage sker der noget. Bønnen bliver blød og tykkere, fordi den drikker vand. Så sprækker skallen, og en lille hvid rod kommer ud. Roden vokser nedad. Kort efter kommer en spire, der vokser opad mod lyset. Plantens første blade foldes ud. Nu kan du plante den i en potte med jord. Husk at give den vand og lys.`,[
 ['l','Hvad skal man lægge bønnen i, i forsøget?','Et glas med fugtig vat','En kasse med sand','En skål med olie','Et tørt glas'],
 ['m','Hvorfor bliver bønnen tykkere?','Den drikker vand','Den får mere lys','Den får mere jord','Den bliver varm'],
 ['o:fugtig','','Lidt våd','Meget tør','Helt hård','Ret kold','Fugtig betyder, at noget er lidt vådt, men ikke dryppende.'],
 ['l','Hvad kommer først ud af bønnen?','En lille hvid rod','De første blade','En blomst','En ny bønne'],
 ['m','Hvilken vej vokser spiren?','Opad mod lyset','Nedad mod jorden','Ud til siden','Slet ikke'],
 ['m','Hvad har planten brug for for at vokse?','Vand og lys','Sukker og saft','Kun mørke','Kun varme'],
]]],
3:[[`Frøets forvandling
Hvad sker der i et frø?
Et frø ser dødt ud, men inde i skallen sover en lille plante og noget mad, den kan leve af. Frøet venter på de rigtige forhold. Der skal være vand, varme og luft.
Spiringen
Når frøet kommer i fugtig jord, suger det vand til sig. Skallen sprækker, og en rod vokser ud. Roden søger nedad, for den skal finde vand og holde planten fast. Derefter vokser stænglen opad mod lyset.
Bladene
De første blade foldes ud. Bladene bruger lyset til at lave mad til planten. Når planten er stor nok, får den blomster. Blomsterne bliver til bælge med nye bønner. Så er kredsløbet begyndt forfra.`,[
 ['o:spiringen','','Når et frø begynder at vokse','Når en plante bliver klippet','Når planten lægger sig til at sove','Når frøet bliver spist','Spiring er den tid, hvor et frø begynder at blive til en plante.'],
 ['l','Hvad har et frø brug for for at vokse?','Vand, varme og luft','Sand, sne og vind','Kun lys','Kun jord'],
 ['m','Hvorfor vokser roden nedad?','Den skal finde vand og holde planten fast','Den vil væk fra lyset','Den vil møde andre rødder','Den vil gemme sig'],
 ['m','Hvad bruger bladene lyset til?','At lave mad til planten','At holde planten varm','At tiltrække dyr','At få planten til at sove'],
 ['m','Hvorfor kalder teksten det et »kredsløb«?','Det begynder forfra, når nye bønner kommer','Planten går i en cirkel','Frøene er runde','Bønnen er meget stor'],
 ['b','Hvad vil overskriften »Frøets forvandling« sige?','Et lille frø bliver til noget helt andet','Frøet skifter farve','Frøet forsvinder','Frøet bliver et dyr'],
]]]});

TX.guitar=tale('h2_9b','Sådan lyder en guitar',{
1:[[`En guitar har seks strenge. Når man spiller på strengen, ryster den. Rystelserne laver lyd. Guitaren har en stor hul krop. Den gør lyden højere. Nogle strenge er tykke. De laver dybe toner. Andre er tynde og laver lyse toner.`,[
 ['l','Hvor mange strenge har en guitar?','Seks','To','Ti','Tolv'],
 ['l','Hvad laver lyden?','Strengen, der ryster','Træet, der står stille','Maling på guitaren','En stor sten'],
 ['o:toner','','Lyde med en bestemt højde','Billeder på en væg','Slag på en tromme','Ord i en bog','En tone kan være høj eller dyb, ligesom når man synger.'],
 ['l','Hvad gør den store hule krop?','Den gør lyden højere','Den gør lyden dybere','Den holder strengene fast','Den gør guitaren tung'],
 ['m','Hvilke strenge laver de dybe toner?','De tykke','De tynde','De korte','De røde'],
 ['m','Hvad sker der, hvis man holder fast i strengen?','Der kommer ingen lyd','Lyden bliver højere','Guitaren går i stykker','Strengen bliver tyk'],
]]],
2:[[`Lyd er rystelser
Alle lyde kommer af noget, der ryster. På en guitar er det strengene. Når man slår på en streng, svinger den hurtigt frem og tilbage. Rystelserne bevæger luften, og luften bringer lyden til vores ører. Guitaren har en stor, hul krop af træ. Den får luften indeni til at ryste med og gør lyden stærkere. Tykke strenge svinger langsomt og giver dybe toner. Tynde strenge svinger hurtigt og giver lyse toner. Man kan mærke rystelserne, hvis man rører let ved strengen.`,[
 ['l','Hvad bringer lyden til vores ører?','Luften','Vandet','Træet','Lyset'],
 ['o:svinger','','Bevæger sig hurtigt frem og tilbage','Står helt stille','Falder ned på jorden','Bliver varm','En streng, der svinger, bevæger sig frem og tilbage mange gange i sekundet.'],
 ['m','Hvorfor har guitaren en stor hul krop?','Den gør lyden stærkere','Den ser pæn ud','Den holder strengene kolde','Den gør guitaren let at tabe'],
 ['m','Hvad sker der med tykke strenge?','De svinger langsomt og giver dybe toner','De svinger hurtigt og giver lyse toner','De svinger slet ikke','De bliver tyndere'],
 ['m','Hvordan kan man mærke, at en streng ryster?','Man rører let ved den','Man kigger på den','Man dufter til den','Man smager på den'],
 ['m','Hvad ville der ske, hvis der ingen luft var?','Man ville ikke kunne høre lyden','Lyden ville blive højere','Strengene ville være tykke','Guitaren ville være tung'],
]]],
3:[[`Hvordan laver en guitar lyd?
Lyd er rystelser
Alle lyde kommer af noget, der ryster. Når man slår på en guitarstreng, svinger den hurtigt frem og tilbage. Rystelserne skubber til luften, så der opstår små bølger i luften, kaldet lydbølger. De bevæger sig ud til vores ører, og vi hører en lyd.
Hvorfor er der en hul krop?
En streng alene giver kun en svag lyd, fordi den er så tynd. Men guitarens træ-krop svinger med, og den store hulhed indeni forstærker lyden. Derfor lyder en guitar meget kraftigere end en streng, der er spændt ud over en kasse af pap.
Høj og dyb tone
Længden og tykkelsen af strengen afgør tonen. Korte, tynde strenge svinger hurtigt og giver høje toner. Lange, tykke strenge svinger langsomt og giver dybe toner.`,[
 ['o:lydbølger','','Små bevægelser i luften, der bærer lyden','Lyde fra havets bølger','Lamper, der lyser i bølger','Lange snore af træ','Lydbølger er rystelser, der bevæger sig gennem luften.'],
 ['m','Hvorfor kan vi høre guitaren, selvom vi står langt væk?','Lydbølger bevæger sig gennem luften til vores ører','Guitaren sender radiosignaler','Strengene kan lyse i mørket','Vi kan mærke guitaren på huden'],
 ['m','Hvad gør den hule krop ved lyden?','Den forstærker lyden','Den dæmper lyden','Den ændrer farven','Den skjuler lyden'],
 ['l','Hvilke strenge giver høje toner?','De korte og tynde','De lange og tykke','De, der ikke ryster','De, der er gamle'],
 ['m','Hvorfor lyder en streng alene svagt?','Den kan ikke skubbe nok luft','Den er for kold','Den er lavet af plastik','Den er for farvet'],
 ['b','Hvilket af disse udsagn er sandt ifølge teksten?','Lyd kræver noget, der ryster','Lyd findes kun i musik','Lyd er altid høj','Lyd kommer fra lys'],
]]]});

TX.hav1=tale('h2_10a','Sommerferie ved havet',{
1:[[`Det er sommer. Familien Hansen er ved havet. Mille og Karl leger på stranden. De bygger et stort slot af sand. Så kommer en bølge. Slottet falder sammen. Børnene griner og bygger et nyt, endnu større slot.`,[
 ['l','Hvor er familien Hansen?','Ved havet','I skoven','I byen','På en mark'],
 ['l','Hvad bygger børnene?','Et slot af sand','Et hus af træ','En båd af papir','En bil af sten'],
 ['o:bølge','','Vand, der ruller ind mod stranden','En stor fisk','Et sted med meget sand','En stærk vind','En bølge er en bevægelse i vandet, der kommer ind mod land.'],
 ['m','Hvorfor falder slottet sammen?','Bølgen kommer og tager det','Børnene sparker til det','Det bliver for varmt','Det er lavet af sten'],
 ['m','Hvordan har børnene det, selvom slottet falder?','De er glade og prøver igen','De er meget triste','De er sure på hinanden','De går hjem'],
 ['m','Hvad gør de bagefter?','De bygger et nyt, større slot','De går hjem og sover','De svømmer ud i havet','De spiser is'],
]]],
2:[[`Familien Hansen havde lejet et lille sommerhus lige ved havet. Mille og Karl var nede på stranden, før de var færdige med morgenmaden. »Kom nu!« råbte Karl. De byggede et kæmpe slot med tårne og en voldgrav. Pludselig kom en stor bølge og skyllede ind over det hele. Slottet blev til en lille bunke våd sand. Karl blev først stum, men så begyndte han at le. »Nu bygger vi et, der er endnu større og længere fra vandet,« sagde Mille. De flyttede hele byggeriet op til de tørre klitter.`,[
 ['l','Hvor boede familien Hansen?','I et lille sommerhus ved havet','I et stort hotel','I et telt','I en campingvogn'],
 ['o:voldgrav','','En grav med vand rundt om slottet','En høj mur om slottet','En bro til slottet','Et tårn på slottet','Vold betyder en høj kant af jord. En voldgrav er en grav rundt om et slot.'],
 ['m','Hvad tror du, Karl følte, da slottet faldt sammen?','Han blev først overrasket og ked af det','Han blev meget vred på bølgen','Han blev helt ligeglad','Han blev stolt af bølgen'],
 ['m','Hvorfor flyttede de slottet op til klitterne?','Så bølgerne ikke kunne tage det igen','Så de kunne se havet','Så de kunne få skygge','Så de kunne finde skaller'],
 ['l','Hvem foreslog et endnu større slot?','Mille','Karl','Mor','Far'],
 ['m','Hvad viser det om Mille, at hun foreslog et nyt slot?','Hun giver ikke op, når noget går galt','Hun vil gerne hjem','Hun er træt af at lege','Hun er sur på Karl'],
]]],
3:[[`Familien Hansen havde lejet et lille sommerhus, så tæt på havet, at man kunne høre bølgerne om natten. Allerede før morgenmaden var Mille og Karl nede på stranden. »Kom nu!« råbte Karl, og han løb med spanden i hånden.
De byggede et kæmpe slot med fire tårne og en dyb voldgrav. Da de endelig var færdige med det yderste tårn, kom en uventet bølge og skyllede ind over det hele. Slottet blev til en bunke våd sand. Karl stod og stirrede. Så begyndte hans mundvige at krølle. »Det var da en fed bølge!« grinede han.
»Vi bygger et endnu større slot, og denne gang placerer vi det højt oppe ved klitterne,« sagde Mille. Hun trak sin bror med sig. De havde lært noget: Havet var stærkere end sandet, men de var lige så stædige som bølgerne.`,[
 ['o:uventet','','Noget man ikke havde regnet med','Noget man havde ventet længe','Noget meget gammelt','Noget man har prøvet før','Uventet betyder, at det kommer som en overraskelse.'],
 ['m','Hvad betyder det, at »hans mundvige begyndte at krølle«?','Han var ved at smile','Han var ved at græde','Han var ved at råbe','Han var ved at gabe'],
 ['m','Hvorfor placerede de det nye slot højt oppe ved klitterne?','Så bølgerne ikke kan nå det','Så de kan se havet bedre','Så de kan få solskin','Så de kan lege i skygge'],
 ['m','Hvordan reagerede Karl, da slottet faldt sammen?','Først stirrede han, derefter grinede han','Han græd højt og længe','Han råbte ad bølgen','Han gik hjem alene'],
 ['m','Hvad mener teksten med, at de var »lige så stædige som bølgerne«?','De giver ikke op og prøver igen og igen','De er meget våde','De er meget stærke','De er vrede på havet'],
 ['b','Hvad kan man lære af teksten?','Man kan prøve igen, selvom noget går galt','Man skal ikke bygge slotte','Man skal blive hjemme, når der er bølger','Havet er altid venligt'],
]]]});

TX.krabbe=tale('h2_10b','Krabben på stranden',{
1:[[`Krabben bor i havet og på stranden. Den har ti ben. To af dem er store klosakse. Krabben går sidelæns. Den har en hård skal på ryggen. Skallen beskytter den. Når krabben vokser, får den en ny skal.`,[
 ['l','Hvor mange ben har krabben?','Ti','To','Fire','Otte'],
 ['l','Hvordan går krabben?','Sidelæns','Baglæns','Lige frem','På to ben'],
 ['o:klosakse','','Store ben, som kan klemme','Små vinger til at flyve','Lange hår på kroppen','Skarpe tænder i munden','Klosaksene bruger krabben til at holde fast og klemme med.'],
 ['l','Hvad har krabben på ryggen?','En hård skal','Bløde fjer','Tykke pigge','Lang pels'],
 ['m','Hvorfor har krabben en hård skal?','Den beskytter krabben','Den gør krabben let','Den gør krabben farvet','Den holder krabben varm'],
 ['m','Hvad sker der, når krabben vokser?','Den får en ny skal','Den mister sine ben','Den bliver rød','Den svømmer væk'],
]]],
2:[[`Strandkrabben
Strandkrabben bor i havet ved kysten. Den har en hård, grøn skal på ryggen og ti ben. De to forreste ben er klosakse, som krabben bruger til at fange mad og forsvare sig med. Krabben går sidelæns. Den spiser små dyr og planter og alt det, den kan finde. Skallen kan ikke vokse med. Når krabben bliver for stor til sin skal, kravler den ud af den. Så vokser en ny, blød skal frem, som hurtigt bliver hård.`,[
 ['l','Hvilken farve har strandkrabbens skal?','Grøn','Rød','Gul','Blå'],
 ['o:forsvare','','Beskytte sig mod fare','Gemme sig for fiskene','Lede efter mad','Grave et hul','At forsvare sig er at kæmpe imod, hvis nogen angriber.'],
 ['m','Hvorfor kravler krabben ud af sin skal?','Den er blevet for stor til den','Den vil lege','Den er sulten','Den skal sove'],
 ['l','Hvad bruger krabben klosaksene til?','At fange mad og forsvare sig','At grave i sandet','At svømme hurtigt','At lave en rede'],
 ['m','Hvad kan man sige om krabbens nye skal?','Den er først blød og bliver så hård','Den er altid hård','Den er altid blød','Den er altid rød'],
 ['m','Hvad spiser krabben?','Små dyr og planter','Kun fisk','Kun sten','Kun is'],
]]],
3:[[`Strandkrabben: et dyr med skal
Kroppen
Strandkrabben har en hård skal, der dækker hele kroppen. Den har ti ben. De to forreste er kraftige klosakse. De andre otte bruger krabben til at gå på, og den går sidelæns. Det er nemmere, fordi benene bøjer til siden.
Skallen
Skallen vokser ikke med krabben. Derfor må krabben skifte skal, når den er blevet for stor. Den kravler ud af den gamle skal og venter, mens en ny, blød skal hærder. I den tid er krabben meget sårbar, så den gemmer sig under sten og tang.
Maden
Krabben spiser næsten alt: små dyr, planter og døde dyr. Dermed hjælper den med at rydde op på havbunden.`,[
 ['o:sårbar','','Let at skade','Meget stærk','Meget hurtig','Rigtig sulten','Sårbar er man, når man let kan blive skadet. Den bløde skal beskytter ikke ret godt.'],
 ['l','Hvor mange ben bruger krabben til at gå på?','Otte','To','Ti','Seks'],
 ['m','Hvorfor går krabben sidelæns?','Dens ben bøjer til siden','Den kan ikke se fremad','Den er bange for fisk','Den har kun ét øje'],
 ['m','Hvorfor gemmer krabben sig, når den har skiftet skal?','Den nye skal er blød, og den kan let blive skadet','Den er flov over sin nye skal','Den vil sove længe','Den er bange for lyset'],
 ['m','Hvordan hjælper krabben havet?','Den rydder op ved at spise døde dyr','Den bygger huse til fiskene','Den gør vandet varmt','Den maler sandet'],
 ['b','Hvad vil teksten fortælle om krabben?','Den er godt bygget til sit liv i havet','Den er farlig for børn','Den kan flyve','Den er det største dyr i havet'],
]]]});


/* ------------------------------------------------------------------ */
/* Banker til ord og ordforråd                                         */
/* ------------------------------------------------------------------ */
/* Ordgrupper til »Hvilket ord hører ikke til?«: [navn, gruppe, ord …] */
const CAT=[
['Dyr på gården','dyr','ko','gris','hest','får','ged','høne','and','gås'],
['Dyr i skoven','dyr','ræv','hjort','egern','grævling','pindsvin','hare','mår','ugle'],
['Dyr i havet','dyr','hval','sæl','krabbe','søstjerne','haj','torsk','vandmand','delfin'],
['Fugle','dyr','spurv','stork','svane','måge','krage','ørn','drossel','mejse'],
['Insekter','dyr','bi','flue','myre','bille','sommerfugl','græshoppe','hveps','mariehøne'],
['Frugt','mad','æble','pære','banan','blomme','kirsebær','appelsin','jordbær','citron'],
['Grøntsager','mad','gulerod','kartoffel','løg','agurk','tomat','kål','ært','radise'],
['Drikke','mad','mælk','juice','saft','vand','kakao','te','kaffe','sodavand'],
['Tøj','ting','trøje','bukser','kjole','hue','vanter','sokker','jakke','tørklæde'],
['Møbler','ting','stol','bord','seng','sofa','skab','reol','hylde','skrivebord'],
['Ting i køkkenet','ting','gryde','kniv','gaffel','ske','tallerken','kop','pande','glas'],
['Ting i skolen','ting','blyant','viskelæder','lineal','saks','lim','bog','tavle','pennalhus'],
['Ting, der kører eller flyver','ting','bil','tog','cykel','bus','fly','skib','traktor','lastbil'],
['Legetøj','ting','bold','dukke','bamse','klods','puslespil','drage','hoppetov','rutsjebane'],
['Vejr','natur','regn','sne','sol','storm','tåge','torden','hagl','blæst'],
['Planter','natur','rose','tulipan','solsikke','græs','busk','træ','mos','bregne'],
['Tid','tid','forår','sommer','efterår','vinter','morgen','aften','nat','middag'],
['Familie','folk','mor','far','søster','bror','mormor','farfar','onkel','tante'],
['Kroppen','krop','arm','ben','hånd','fod','knæ','albue','hals','finger'],
['Farver','farve','rød','blå','grøn','gul','lilla','orange','sort','hvid'],
['Musikinstrumenter','musik','guitar','tromme','klaver','violin','fløjte','trompet','harmonika','xylofon'],
['Sport','sport','fodbold','håndbold','svømning','tennis','gymnastik','badminton','løb','skøjteløb'],
['Steder i byen','sted','skole','bibliotek','butik','bageri','station','park','kirke','svømmehal'],
];
/* Sammensatte ord: [sværhed, ord, en/et, første del, anden del, del (0–9)]. Ordet er altid første del + anden del. */
const COMP=[
[1,'skoletaske','en','skole','taske',0],[1,'skolegård','en','skole','gård',0],[2,'frikvarter','et','fri','kvarter',0],[2,'klasseværelse','et','klasse','værelse',0],[3,'tavlekridt','et','tavle','kridt',0],
[1,'vindebro','en','vinde','bro',1],[2,'voldgrav','en','vold','grav',1],[1,'borggård','en','borg','gård',1],[2,'tårnrum','et','tårn','rum',1],[3,'kongekrone','en','konge','krone',1],
[1,'regnfrakke','en','regn','frakke',2],[1,'strikhue','en','strik','hue',2],[2,'uldtrøje','en','uld','trøje',2],[2,'sommerkjole','en','sommer','kjole',2],[3,'halstørklæde','et','hals','tørklæde',2],
[1,'hundekurv','en','hunde','kurv',3],[1,'kattekilling','en','katte','killing',3],[2,'dyrehave','en','dyre','have',3],[2,'kaninbur','et','kanin','bur',3],[3,'hestesko','en','heste','sko',3],
[1,'fuglerede','en','fugle','rede',4],[1,'andedam','en','ande','dam',4],[2,'svanehals','en','svane','hals',4],[2,'fuglefrø','et','fugle','frø',4],[3,'storkerede','en','storke','rede',4],
[1,'kornmark','en','korn','mark',5],[1,'havregrød','en','havre','grød',5],[2,'mælkekande','en','mælke','kande',5],[2,'æbletræ','et','æble','træ',5],[3,'brødkniv','en','brød','kniv',5],
[1,'sovepose','en','sove','pose',6],[1,'måneskin','et','måne','skin',6],[2,'lommelygte','en','lomme','lygte',6],[2,'natlampe','en','nat','lampe',6],[3,'stjernehimmel','en','stjerne','himmel',6],
[1,'frøpose','en','frø','pose',7],[1,'vandkande','en','vand','kande',7],[2,'blomsterbed','et','blomster','bed',7],[2,'havelåge','en','have','låge',7],[3,'græsplæne','en','græs','plæne',7],
[1,'sangbog','en','sang','bog',8],[1,'musiktime','en','musik','time',8],[2,'guitarstreng','en','guitar','streng',8],[2,'trommestikke','en','tromme','stikke',8],[3,'fløjtetone','en','fløjte','tone',8],
[1,'sandslot','et','sand','slot',9],[1,'badedragt','en','bade','dragt',9],[2,'strandkrabbe','en','strand','krabbe',9],[2,'solbrille','en','sol','brille',9],[3,'havbund','en','hav','bund',9],
];
/* Ord i sætning (tema pr. del): [sværhed, sætning, ord, rigtigt, forkert ×3, forklaring?] */
const ORDI=[
[ /* 1 Skole og venner */
[1,'Klassen sidder stille og lytter til læreren.','lytter','Hører godt efter','Taler meget højt','Går rundt i klassen','Sover lidt'],
[1,'Mads er sulten og tager sin madpakke frem.','madpakke','Mad, man har med hjemmefra','En pakke med gaver','En kasse med bøger','En taske med tøj'],
[1,'Ida er glad, for hun har fået en ny ven.','ven','En, man kan lide at lege med','En, man ikke kender','En, man er sur på','En, man skal passe'],
[2,'Ali er genert og tør ikke sige noget.','genert','Lidt sky over for andre','Meget sulten','Rigtig glad','Helt rolig'],
[2,'Børnene kom for sent, fordi bussen var forsinket.','forsinket','Kom senere, end den skulle','Kørte meget hurtigt','Var fuld af børn','Var gået i stykker'],
[2,'Læreren roste Sofie for hendes flotte tegning.','roste','Sagde noget pænt om den','Tegnede ovenpå den','Smed den ud','Gemte den væk'],
[3,'Sofie er hjælpsom, så hun viste Ali rundt.','hjælpsom','Vil gerne hjælpe andre','Vil kun hjælpe sig selv','Kan ikke lide andre','Er meget doven'],
[3,'Børnene var spændte og kunne næsten ikke sidde stille.','spændte','Fulde af forventning','Meget trætte','Helt ligeglade','Lidt kede af det'],
],
[ /* 2 Slotte */
[1,'Kongen bor i et stort slot med mange værelser.','slot','Et meget stort hus til en konge','En lille hytte i skoven','Et skib på havet','En stald til heste'],
[1,'Ridderen havde en skinnende rustning.','rustning','Tøj af metal, der beskytter','En blød pyjamas','En hat af halm','En stor taske'],
[1,'En vagt stod ved porten og passede på.','vagt','En, der passer på noget','En, der laver mad','En, der synger sange','En, der sover'],
[2,'Prinsessen var bedrøvet, for hun savnede sin mor.','savnede','Ville gerne have hende hos sig','Var vred på hende','Havde glemt hende','Lo ad hende'],
[2,'Det gamle slot var kæmpestort, og gangene var uendelige.','uendelige','Så lange, at de ikke ville slutte','Så korte, at de var væk','Så smalle, at man ikke kunne gå','Så pæne, at alle ville se dem'],
[2,'Kokken tilberedte en stor middag til gæsterne.','tilberedte','Lavede mad','Spiste op','Vaskede op','Købte ind'],
[3,'Kongen var retfærdig og behandlede alle ens.','retfærdig','Fair og ens over for alle','Streng og vred','Bange og genert','Rig og fin'],
[3,'Dronningen havde et uventet besøg af en fremmed rejsende.','uventet','Noget, man ikke havde regnet med','Noget, man havde ventet i lang tid','Noget, der var meget gammelt','Noget, der var meget dyrt'],
],
[ /* 3 Tøj */
[1,'Hun tog sin varme jakke på, for det var koldt.','varme','Som holder en lun','Som er meget tynd','Som er meget tung','Som er helt våd'],
[1,'Hans bukser var for korte, så han fik et nyt par.','par','To ting, der hører sammen','En stor bunke','Et stykke papir','En lille pose'],
[1,'Tøjet er vådt, så vi hænger det til tørre.','tørre','Blive fri for vand','Blive meget snavset','Blive meget stort','Blive rødt'],
[2,'Jeg skal prøve kjolen, for jeg ved ikke, om den passer.','passer','Er lige stor nok','Er for dyr','Er for gammel','Er for farvet'],
[2,'Trøjen var sjusket og havde huller over det hele.','sjusket','Slidt og ikke pæn','Ny og fin','Rød og blød','Varm og tung'],
[2,'Kejseren var stolt af sit tøj og viste det frem.','stolt','Glad for noget, man selv ejer eller har gjort','Bange for noget','Sur over noget','Træt af noget'],
[3,'Silken var pragtfuld og skinnede som guld.','pragtfuld','Meget flot og imponerende','Meget billig','Meget tung','Meget kedelig'],
[3,'Garnet var af høj kvalitet og holdt i mange år.','kvalitet','Hvor godt noget er lavet','Hvor stort noget er','Hvor meget noget koster','Hvor gammelt noget er'],
],
[ /* 4 Dyr */
[1,'En hvalp er lille og leger hele dagen.','hvalp','En ung hund','En gammel hest','En stor fugl','En vild kat'],
[1,'Katten snurrer, når man kæler for den.','kæler','Klapper og nusser','Råber ad','Løber efter','Giver mad'],
[1,'Hunden gøer højt, når postbuddet kommer.','gøer','Siger vuf-vuf','Siger mjav','Siger prrr','Siger kvak'],
[2,'Kaninen er sky og gemmer sig i sit hus.','sky','Bange for at komme frem','Meget stor','Rigtig vred','Altid sulten'],
[2,'Pindsvinet søger ly under en stor bunke blade.','ly','Beskyttelse mod vejr og fare','Mad til vinteren','Et sted at lege','En ven at tale med'],
[2,'Dyrlægen undersøgte hunden og gav den medicin.','undersøgte','Tjekkede, om den var rask','Skældte ud','Tog med hjem','Malede på'],
[3,'Ræven er snu og narrer ofte de andre dyr.','snu','Klog på en lidt lusket måde','Stærk og vred','Træt og doven','Glad og venlig'],
[3,'Hesten var utålmodig og stampede i jorden.','utålmodig','Ville gerne af sted med det samme','Var meget træt','Ville helst blive','Var helt tryg'],
],
[ /* 5 Fugle */
[1,'Svalen bygger sin rede af mudder og strå.','rede','Fuglens hjem','Fuglens mad','Fuglens vinge','Fuglens æg'],
[1,'Fuglen fløj højt op i luften.','luften','Det, vi trækker vejret i','Det, vi går på','Det, vi drikker','Det, vi spiser'],
[1,'Ællingen kvækkede højt, da den var sulten.','kvækkede','Lavede en lyd som en and','Sang en smuk sang','Hviskede stille','Råbte som en løve'],
[2,'Fuglene samlede sig i flokke, før de rejste.','flokke','Grupper af mange dyr sammen','Små stykker mad','Stærke vinde','Høje træer'],
[2,'Stormen var voldsom, og fuglene søgte ly.','voldsom','Meget kraftig','Meget stille','Meget varm','Meget lys'],
[2,'Ællingen var ensom, for ingen ville lege med den.','ensom','Alene og ked af det','Stolt og glad','Træt og sulten','Hurtig og stærk'],
[3,'Storken var en trofast gæst og kom hvert forår til samme rede.','trofast','Kommer altid igen og svigter ikke','Kommer kun én gang','Er altid for sent','Glemmer hurtigt'],
[3,'Svanen svævede elegant hen over søen.','elegant','Smukt og let','Støjende og vildt','Langsomt og tungt','Mørkt og farligt'],
],
[ /* 6 Gården og maden */
[1,'Bonden fodrer køerne, når han kommer ind i stalden.','fodrer','Giver mad til','Klapper på','Jager væk','Maler på'],
[1,'Melet bliver blandet med vand til en dej.','dej','Blød masse, man bager af','Hård sten','Kold mælk','Tør jord'],
[1,'Det dufter dejligt af friskbagt brød.','dufter','Lugter pænt','Larmer højt','Lyser kraftigt','Smager af sand'],
[2,'Kornet er modent og klar til at blive høstet.','modent','Færdigt og klar til at tage ind','Helt nyt og grønt','Helt tomt','Meget tungt'],
[2,'Bonden var travl i høsten og arbejdede fra morgen til aften.','travl','Har meget at lave','Har ingenting at lave','Er meget syg','Er meget glad'],
[2,'Klods-Hans red på en gedebuk, og alle grinede af ham.','gedebuk','En han-ged','En lille hest','En grå ko','En stor hund'],
[3,'Marken var frodig, og kornet stod højt og tæt.','frodig','Fuld af grønt og liv','Tør og gold','Kold og snedækket','Våd og mudret'],
[3,'Bageren var omhyggelig og målte alt nøjagtigt af.','omhyggelig','Gør tingene grundigt og med omtanke','Gør tingene hurtigt og sjusket','Gør kun lidt','Glemmer alt'],
],
[ /* 7 Natten og rummet */
[1,'Det er mørkt, så vi tænder en lommelygte.','lommelygte','En lille lampe, man kan have med','Et stort lys i loftet','En lampe, der står på bordet','En lygte på en bil'],
[1,'Stjernerne blinker på nattehimlen.','blinker','Tænder og slukker hurtigt','Falder ned','Bliver meget store','Bliver helt sorte'],
[1,'Månen lyser svagt, fordi det er en tynd bue.','svagt','Ikke ret kraftigt','Meget stærkt','Meget varmt','Meget højt'],
[2,'Børnene hviskede, så de ikke skulle vække nogen.','vække','Få nogen til at vågne','Få nogen til at sove','Få nogen til at løbe','Få nogen til at synge'],
[2,'Det knagede i træerne, og børnene blev urolige.','urolige','Ikke rolige, lidt bange','Meget glade','Meget trætte','Rigtig stolte'],
[2,'En raket skød op mod himlen med kæmpe fart.','raket','Et køretøj, der kan flyve ud i rummet','En lille båd','En stor bil','En høj bygning'],
[3,'Astronauten svævede vægtløst rundt i rumskibet.','vægtløst','Uden at føle tyngde','Meget tungt','Med meget stor fart','I helt mørke'],
[3,'Stjernehimlen var uendelig, og man kunne ikke se, hvor den sluttede.','uendelig','Uden ende','Helt tæt på','Lille og rund','Meget varm'],
],
[ /* 8 Haven */
[1,'Hun vander blomsterne hver morgen.','vander','Giver vand til','Klipper af','Maler','Tæller'],
[1,'Bien suger nektar af blomsten og flyver hjem.','nektar','Sød saft i blomster','Hård jord','Stor sten','Kold sne'],
[1,'Frøet spirer, og en lille plante kommer op.','spirer','Begynder at vokse','Falder ned','Bliver spist','Bliver kold'],
[2,'Haven var fuld af ukrudt, som skulle fjernes.','ukrudt','Planter, man ikke vil have','Flotte roser','Små frugter','Høje træer'],
[2,'Tommelise var bitte lille, kun en tommelfinger høj.','bitte','Meget lille og sød','Meget stor','Helt tom','Højt oppe'],
[2,'Der voksede en pragtfuld rose i hjørnet af haven.','pragtfuld','Meget smuk','Meget lille','Meget gammel','Meget tør'],
[3,'Skrubtudsen var grim og klæbrig, men den var venlig.','klæbrig','Fugtig, så noget sætter sig fast','Tør og støvet','Hård og kold','Stor og tung'],
[3,'Planten var skrøbelig og knækkede let i blæsten.','skrøbelig','Let at gå i stykker','Meget kraftig','Meget farverig','Meget tung'],
],
[ /* 9 Musik */
[1,'Hun synger en sang med sin smukke stemme.','stemme','Det, man bruger, når man taler eller synger','En bog med sange','En stor trommestik','En lille klokke'],
[1,'Et kor synger højt, så alle kan høre det.','kor','En gruppe, der synger sammen','Et hus til musik','En stor guitar','Et bord med mad'],
[1,'Fløjten giver en lys og klar tone.','tone','En lyd med en bestemt højde','En slags træ','En slags dans','En ny sang'],
[2,'Børnene klappede i takt med musikken.','takt','Den faste rytme i musik','Et stort rum','En lille stol','En blød pude'],
[2,'Publikum klappede begejstret efter koncerten.','publikum','Dem, der sidder og lytter til en optræden','Dem, der spiller instrumenter','Dem, der sælger billetter','Dem, der gør rent'],
[2,'Nattergalen sang så smukt, at kejseren blev rørt.','rørt','Berørt af følelser','Meget vred','Meget træt','Meget sulten'],
[3,'Musikken var harmonisk, og de forskellige toner passede godt sammen.','harmonisk','Hvor tingene passer godt sammen','Hvor alt er meget højt','Hvor alt er helt stille','Hvor alt er hurtigt'],
[3,'Sangerinden improviserede og fandt på tonerne, mens hun sang.','improviserede','Fandt på, mens hun gjorde det','Læste fra et papir','Stod helt stille','Sang meget sagte'],
],
[ /* 10 Havet og ferien */
[1,'Vi bader i havet, når solen skinner.','bader','Svømmer og leger i vandet','Går en lang tur','Sover i sandet','Spiser is'],
[1,'Hun fandt en smuk musling på stranden.','musling','Et dyr med to skaller','En stor sten','En lille fisk','En grøn plante'],
[1,'Bølgerne ruller ind mod kysten.','kysten','Landet, hvor det møder havet','Midten af en skov','Toppen af et bjerg','Bunden af en sø'],
[2,'Vandet var så klart, at vi kunne se bunden.','klart','Gennemsigtigt og rent','Mørkt og beskidt','Rødt og koldt','Varmt og tykt'],
[2,'Fiskeren sejlede ud tidligt om morgenen for at fange fisk.','sejlede','Rejste i en båd','Gik på land','Fløj højt op','Gravede et hul'],
[2,'Havet var oprørt, og bølgerne var enorme.','oprørt','Urolig og vild','Stille og blank','Kold og frossen','Grøn og klar'],
[3,'Tidevand gør, at stranden bliver bredere, når havet trækker sig tilbage.','tidevand','At havet stiger og falder hver dag','En stor storm','En stærk vind','En lang bro'],
[3,'Krabben er sårbar, når den skifter skal.','sårbar','Let at skade','Meget hurtig','Meget stærk','Meget sulten'],
],
];
/* Ord, der betyder det samme (s) eller det modsatte (m): [sværhed, type, ord, rigtigt, forkert ×3] */
const REL=[
[1,'s','glad','fornøjet','sur','sulten','træt'],
[1,'s','bange','ræd','modig','sulten','glad'],
[1,'s','stor','kæmpe','lille','tynd','kort'],
[1,'s','hurtig','rap','langsom','stille','træt'],
[2,'s','at begynde','at starte','at slutte','at vente','at sove'],
[2,'s','at råbe','at skrige','at hviske','at synge','at tie'],
[2,'s','smuk','køn','grim','kold','tung'],
[2,'s','tit','ofte','sjældent','aldrig','engang'],
[2,'s','at gå en tur','at spadsere','at løbe','at hoppe','at sove'],
[3,'s','vred','gal','rolig','glad','stille'],
[3,'s','forsigtig','påpasselig','vild','hurtig','høj'],
[3,'s','pludselig','med det samme','langsomt','altid','aldrig'],
[3,'s','nysgerrig','videlysten','ligeglad','forsigtig','tavs'],
[1,'m','varm','kold','våd','blød','stor'],
[1,'m','op','ned','ud','ind','hen'],
[1,'m','dag','nat','aften','morgen','middag'],
[1,'m','tung','let','stor','lang','høj'],
[2,'m','at åbne','at lukke','at tænde','at slukke','at hoppe'],
[2,'m','sjælden','almindelig','fin','dyr','sjov'],
[2,'m','at købe','at sælge','at spare','at tabe','at finde'],
[2,'m','tidlig','sen','hurtig','tung','kold'],
[2,'m','rigtig','forkert','sjov','stor','venlig'],
[3,'m','modig','fej','nysgerrig','sulten','stolt'],
[3,'m','at tilføje','at fjerne','at samle','at lave','at male'],
[3,'m','begyndelse','slutning','midte','kant','side'],
[3,'m','synlig','usynlig','farlig','nyttig','sikker'],
[3,'m','flov','stolt','vred','sulten','træt'],
[3,'m','sårbar','stærk','stille','kold','smal'],
];
/* Faste udtryk (Avanceret): [sværhed, udtryk, betydning, forkert ×3, sætning med udtrykket] */
const UDTRYK=[
[2,'at have sommerfugle i maven','at være nervøs og spændt','at have spist alt for meget til frokost','at kunne rigtig godt lide at fange insekter','at have ondt i halsen og i hovedet','Før forestillingen havde Ida sommerfugle i maven.'],
[2,'det øser ned','det regner meget kraftigt','det regner kun en lille smule','det sner stille og roligt ned','det blæser helt roligt udenfor','Vi blev våde, for det øsede ned.'],
[2,'at tage benene på nakken','at løbe hurtigt af sted','at tage et langt og varmt bad','at gå meget langsomt og roligt','at lægge sig ned for at hvile','Da hunden gøede, tog drengen benene på nakken.'],
[2,'at slå to fluer med ét smæk','at klare to ting på én gang','at slå efter fluer med hånden','at slå to gange i træk','at lave en høj og voldsom lyd','Jeg kan slå to fluer med ét smæk og tage posten med til købmanden.'],
[2,'at have en god næse for noget','at være god til at opdage noget','at have en meget stor næse','at have en kold og våd næse','at kunne lugte dårligt i dag','Hun har en god næse for at finde svampe i skoven.'],
[3,'at gå som katten om den varme grød','at undgå at tale om det vigtigste','at lege med katten i køkkenet','at lave grød til alle i klassen','at gå meget langsomt og stille','Stop med at gå som katten om den varme grød. Sig, hvad der skete!'],
[3,'at have is i maven','at være rolig, selvom noget er svært','at have spist alt for meget is','at fryse meget og ryste af kulde','at være bange for at blive set','Målmanden havde is i maven, da straffesparket kom.'],
[3,'at lægge kortene på bordet','at sige ærligt, hvordan det hænger sammen','at spille kort med nogen på bordet','at rydde bordet efter maden','at gemme sine kort for de andre','Til sidst lagde Emil kortene på bordet og fortalte hele sandheden.'],
[3,'at tage munden for fuld','at love mere, end man kan klare','at spise alt for meget på én gang','at tale rigtig højt til nogen','at være meget sulten efter skole','Han tog munden for fuld, da han lovede at bygge hele huset selv.'],
[3,'at bide i det sure æble','at gøre noget svært, man helst vil undgå','at spise et æble, der er surt','at blive sur på sin bedste ven','at få ondt i tænderne af sukker','Hun måtte bide i det sure æble og sige undskyld.'],
[3,'at have en finger med i spillet','at være med til at bestemme','at spille et brætspil med fingrene','at have en skade på sin hånd','at være dygtig til at spille spil','Mon ikke kokken har en finger med i spillet, når der bliver serveret kage?'],
[2,'at blive til grin','at blive grinet af af alle','at få en rigtig sjov idé','at lave en vittighed til andre','at få mange nye venner','Kejseren blev til grin, da han gik rundt uden tøj.'],
[2,'at være helt oppe at køre','at være meget ivrig og ophidset','at køre i en bil i lang tid','at være meget træt efter en tur','at være helt rolig og tryg','Børnene var helt oppe at køre dagen før ferien.'],
[2,'at holde hovedet koldt','at være rolig og tænke sig om','at fryse om hovedet i vinterkulden','at tage en hue på i regnvejr','at blive meget vred på andre','Selvom alle råbte, holdt hun hovedet koldt.'],
[3,'at stå med hatten i hånden','at være nødt til at bede om hjælp','at tage hatten af, når man hilser','at være en meget høflig gæst','at have købt en splinterny hat','Han måtte stå med hatten i hånden og bede sin nabo om hjælp.'],
[3,'at gå over åen efter vand','at gøre noget besværligt, der er nemt','at gå en tur langs åen om aftenen','at hente vand til planterne','at lære at svømme i en å','At cykle en omvej for at låne en ske er at gå over åen efter vand.'],
];
/* Ord med flere betydninger (Avanceret): [sværhed, ord, sætning, rigtigt, forkert ×3] */
const FLER=[
[2,'blad','Træet har grønne blade.','Den flade, grønne del af en plante','Et hæfte med tekst og billeder','En flad sten','En kniv uden skaft'],
[2,'blad','Mor læser et blad om dyr.','Et hæfte med tekst og billeder','Den flade, grønne del af en plante','Et stykke af et træ','En slags frugt'],
[2,'is','Jeg får en is med chokolade.','Noget koldt og sødt, man spiser','Vand, der er frosset hårdt','Noget, der er varmt','En sø med fisk'],
[2,'is','Der er tyk is på søen.','Vand, der er frosset hårdt','Noget koldt og sødt, man spiser','En lille båd','En sne, der smelter'],
[3,'skål','Jeg spiser havregryn af en skål.','Noget, man spiser af','Noget, man siger, når man hæver glasset','En lille sø','En slags hat'],
[3,'skål','Vi hævede glassene og sagde: »Skål!«','Noget, man siger, når man skåler sammen','Noget, man spiser af','En stor krukke','En drikkedunk'],
[3,'strøm','Der er stærk strøm i åen.','Vand, der bevæger sig i én retning','Det, der får lamper til at lyse','En slags snor','En form for tæppe'],
[3,'strøm','Lampen virker ikke, for der er ikke strøm.','Det, der får lamper til at lyse','Vand, der bevæger sig i én retning','En slags sten','Et stort hus'],
[3,'rejse','Vi skal rejse til Spanien i sommer.','Tage på tur langt væk','Sætte op, så det står','Tage tøj af','Løbe hurtigt rundt'],
[3,'rejse','Vi skal rejse teltet, før det bliver mørkt.','Sætte op, så det står','Tage på tur langt væk','Pakke ned i en taske','Vaske rent'],
[3,'mine','Det er mine sko, ikke dine.','Noget, der tilhører mig','Et sted, hvor man graver ting ud af jorden','Et stort vindue','En slags sæbe'],
[3,'mine','De gravede kul op i en mine.','Et sted, hvor man graver ting ud af jorden','Noget, der tilhører mig','En stor sø','Et lille hus'],
[2,'lyst','Jeg har lyst til en is.','At man gerne vil have noget','At det ikke er mørkt','At man er meget træt','At man er helt tom'],
[2,'lyst','Det er lyst langt ud på aftenen om sommeren.','At det ikke er mørkt','At man gerne vil have noget','At det er koldt','At det regner'],
[3,'kasse','Jeg betaler ved kassen i butikken.','Stedet, hvor man betaler','En ting, man kan have ting i','En lille bil','En stor bold'],
[3,'kasse','Legetøjet ligger i en kasse under sengen.','En ting, man kan have ting i','Stedet, hvor man betaler','Et stort tæppe','En skuffe på en bil'],
[3,'prøve','Vi har en prøve i morgen.','En opgave, hvor man viser, hvad man kan','At teste noget af','At vaske tøj','At male et billede'],
[3,'prøve','Må jeg prøve din cykel?','At teste noget af','En opgave, hvor man viser, hvad man kan','At skrive i en bog','At købe noget nyt'],
[3,'fyr','Skibene sejler efter fyret.','Et tårn med lys, der viser skibene vej','En dreng eller mand','En slags fisk','En høj hat'],
[3,'fyr','En fyr fra klassen kom på besøg.','En dreng eller mand','Et tårn med lys, der viser skibene vej','En slags træ','En kasse'],
];


/* ------------------------------------------------------------------ */
/* Små tekster til læsestrategier og mellem linjerne                   */
/* ------------------------------------------------------------------ */
/* [sværhed, tekst, spørgsmål, rigtigt, forkert ×3, forklaring?] */
const MELLEM=[
[1,'Mor tager paraply og regnjakke på. Hun går ud ad døren.','Hvordan er vejret nok?','Det regner','Det er varmt','Det sner','Det er stille'],
[1,'Bo tager sin badedragt og et håndklæde med. Han går mod svømmehallen.','Hvad skal Bo nok?','Svømme','Spise frokost','Læse en bog','Sove'],
[1,'Kattens skål er tom. Katten står ved køleskabet og mjaver.','Hvad vil katten nok have?','Mad','Legetøj','En seng','Et bad'],
[1,'Ida har en stor kage med lys på. Alle synger for hende.','Hvad er det for en dag?','Idas fødselsdag','En almindelig tirsdag','Juleaften','Første skoledag'],
[1,'Det er mørkt udenfor, og stjernerne skinner. Far siger godnat.','Hvad tid på dagen er det?','Aften','Morgen','Middag','Frokost'],
[1,'Emil tager huen og vanterne på. Hans næse er helt rød.','Hvilken årstid er det nok?','Vinter','Sommer','Forår','Sensommer'],
[2,'Sofie sidder alene og kigger på sine sko. Hun har ikke sagt et ord hele dagen.','Hvordan har Sofie det nok?','Hun er ked af det','Hun er glad','Hun er sulten','Hun er stolt'],
[2,'Hanna smider sin taske på gulvet og smækker med døren. »Det er ikke fair!« råber hun.','Hvordan har Hanna det?','Hun er vred','Hun er træt','Hun er glad','Hun er bange'],
[2,'Anders tog tre kiks mere, selvom han var mæt. Så lagde han hånden på maven og stønnede.','Hvorfor stønnede Anders?','Han havde spist for meget','Han var sulten','Han var bange','Han skulle sove'],
[2,'Alle børnene stod i kø ved gyngen. Lise stillede sig bagest og ventede på sin tur.','Hvad kan man sige om Lise?','Hun er tålmodig','Hun er sur','Hun er stolt','Hun er sulten'],
[2,'Bussen holdt stille, og chaufføren kiggede på sit ur. Børnene stod og frøs.','Hvad venter de nok på?','At bussen skal køre','At det skal regne','At skolen åbner','At mor kommer'],
[2,'Min cykel har en flad forhjul. Jeg tager pumpen ud af skuret.','Hvad skal jeg nok gøre?','Pumpe luft i hjulet','Male cyklen','Sælge cyklen','Sætte lys på'],
[3,'Nora kiggede på sin tomme sparegris. »Næste gang tænker jeg mig om,« mumlede hun.','Hvad er der nok sket?','Hun har brugt alle sine penge','Hun har fundet penge','Hun har fået ny sparegris','Hun har glemt sin taske'],
[3,'Dommeren løftede armen og blæste i fløjten. Spillerne stoppede og kiggede ned i græsset.','Hvad er der nok sket?','Nogen har brudt reglerne','Kampen er vundet','Det begynder at regne','Bolden er sprunget'],
[3,'Mormor smilede og rakte Omar en kop kakao. »Så er det nok godt, at du kom herind,« sagde hun. Omars vanter var stive af is.','Hvorfor har Omar brug for kakao?','Han har frosset','Han har ondt i halsen','Han er sulten','Han har tørst'],
[3,'Frederik stod længe foran spejlet og rettede på sit slips. Så tog han en dyb indånding.','Hvordan har Frederik det nok?','Nervøs før noget vigtigt','Glad for at sove','Sur på spejlet','Træt af slips'],
[3,'Biblioteket var næsten tomt. Bibliotekaren lukkede computeren og tog sin jakke på.','Hvad tid er det nok?','Tæt på lukketid','Midt på dagen','Tidlig morgen','Frokosttid'],
[3,'Lærke havde tegnet i to timer, og alle blyanterne var kortere end før. Hun smilede stolt til sit billede.','Hvad viser det om Lærke?','Hun er udholdende','Hun er dovn','Hun er bange','Hun er sulten'],
];
const FOELELSE=[
[1,'Lukas har tabt sin is på jorden. Han ser ned på den.','Lukas','Ked af det','Glad','Stolt','Træt'],
[1,'Mia får en stor pakke. Hun hopper og klapper.','Mia','Glad','Sur','Bange','Træt'],
[1,'Det tordner højt. Karl gemmer sig under dynen.','Karl','Bange','Glad','Stolt','Sulten'],
[1,'Far kommer for sent. Freja står alene og kigger på uret.','Freja','Utålmodig','Glad','Sulten','Stolt'],
[1,'Ella fik at vide, at hun har vundet løbet. Hun smiler stort.','Ella','Stolt','Bange','Ked af det','Sur'],
[1,'Oskar skal sige noget foran hele klassen. Hans hænder ryster.','Oskar','Nervøs','Glad','Sur','Træt'],
[2,'Lærke kiggede ned i gulvet, da læreren spurgte, hvem der havde ødelagt vinduet. Hendes kinder blev røde.','Lærke','Skamfuld','Glad','Stolt','Sulten'],
[2,'Aisha hviskede »tak« og kramede sin veninde. Der var tårer i hendes øjne, men hun smilede.','Aisha','Rørt','Vred','Bange','Ligeglad'],
[2,'Jonas stampede i gulvet, smækkede med bogen og råbte: »Det er ikke fair!«','Jonas','Vred','Rolig','Træt','Stolt'],
[2,'Dagen efter, at Noah mistede sin kat, sad han i vindueskarmen og kiggede ud i timevis.','Noah','Sorgfuld','Spændt','Stolt','Rasende'],
[2,'Sara havde kørt cykel uden støttehjul for første gang. Hun løftede armene over hovedet.','Sara','Stolt og glad','Nervøs','Sur','Træt'],
[2,'Alle de andre børn havde fået invitationen til festen. Kasper stod alene med tomme hænder.','Kasper','Skuffet og ensom','Glad','Stolt','Ligeglad'],
[3,'Simon tog en dyb indånding og trådte op på scenen. Han glemte næsten at trække vejret, da han så alle ansigterne.','Simon','Nervøs før optrædenen','Rolig og sikker','Træt af at vente','Sulten efter mad'],
[3,'Selma holdt bogen tæt ind til brystet. »Den er min,« hviskede hun. »Du må ikke tage den.«','Selma','Beskyttende og urolig','Glad og tryg','Ligeglad og kold','Sulten og træt'],
[3,'Efter kampen sad holdet stille i omklædningsrummet. Ingen sagde noget, og alle kiggede ned.','Holdet','Bedrøvet efter et nederlag','Glad for sejren','Spændt på næste kamp','Trætte af at spille'],
[3,'Maja åbnede brevet langsomt. Så skreg hun og dansede rundt i stuen.','Maja','Overlykkelig','Bange','Vred','Forvirret'],
[3,'Victor rynkede panden og bed sig i læben. Han forstod ikke, hvorfor regnestykket blev ved med at give det forkerte svar.','Victor','Frustreret','Stolt','Glad','Søvnig'],
[3,'Ali blev ved med at kigge på døren. Hver gang den gik op, løftede han hovedet. Men det var aldrig hans far.','Ali','Længselsfuld og skuffet','Sulten og glad','Vred og stolt','Træt og ligeglad'],
];
const AARSAG=[
[1,'Emil tager varme sokker på, for gulvet er koldt.','Hvorfor tager Emil varme sokker på?','Gulvet er koldt','Han skal i seng','Han har fødselsdag','Han skal ud at cykle'],
[1,'Hunden gøer, fordi nogen ringer på døren.','Hvorfor gøer hunden?','Der er nogen ved døren','Den er sulten','Den er træt','Den er glad'],
[1,'Mia sidder indenfor, for det regner ude.','Hvorfor sidder Mia indenfor?','Det regner','Hun er syg','Hun har ingen sko','Hun er træt'],
[1,'Mads spiser sin madpakke, for han er sulten.','Hvorfor spiser Mads?','Han er sulten','Han skal i skole','Han er træt','Han er vred'],
[1,'Isen smelter, fordi solen skinner varmt.','Hvorfor smelter isen?','Solen er varm','Det sner','Det er nat','Det er vinter'],
[1,'Ida tænder lyset, fordi det er mørkt i stuen.','Hvorfor tænder Ida lyset?','Det er mørkt','Hun er sulten','Hun vil danse','Hun skal sove'],
[2,'Pindsvinet har spist meget hele efteråret. Nu bygger det en rede af blade.','Hvorfor har pindsvinet spist så meget?','Det skal leve af fedtet om vinteren','Det er meget grådigt','Det vil være størst','Det skal på besøg'],
[2,'Bonden køber en ny traktor, for den gamle er gået i stykker.','Hvorfor køber bonden en ny traktor?','Den gamle er i stykker','Han vil have flere dyr','Han skal på ferie','Han kan lide farven'],
[2,'Der var kun to sæder i bilen, så Liv måtte blive hjemme.','Hvorfor måtte Liv blive hjemme?','Der var ikke plads til hende','Hun var syg','Hun ville ikke med','Hun skulle passe katten'],
[2,'Fordi Sofie havde glemt sin madpakke, delte Ali sin med hende.','Hvorfor delte Ali sin madpakke?','Sofie havde ingen mad','Ali havde for meget','Det var tirsdag','Ali ville være først'],
[2,'Børnene stod på række i garderoben. Ude i gården lød et højt brag, og alle løb mod vinduet.','Hvorfor løb børnene mod vinduet?','De hørte et højt brag','De ville se på regnen','De skulle ud at lege','De skulle hjem'],
[2,'Træerne var fulde af sne, og søen var frosset. Alle tog skøjter på.','Hvorfor tog de skøjter på?','Søen var frosset','Det var sommer','Det regnede','Skøjterne var nye'],
[3,'Bølgerne var meget høje, og flaget på stranden var rødt. Livredderen bad alle om at komme op på land.','Hvorfor skulle alle op på land?','Det var farligt at bade','Der var kommet en hval','Det var frokosttid','Solen var gået ned'],
[3,'Der var ingen grøn i parken i januar. Græsset var brunt, og træerne havde ingen blade.','Hvorfor er træerne uden blade?','Det er vinter','Der var for meget regn','Fuglene har spist dem','Træerne er døde'],
[3,'Storkene samlede sig i flokke på marken. Næste dag var de væk.','Hvorfor forsvandt storkene?','De rejste til varmere lande','De blev fanget','De mistede reden','De sov i et træ'],
[3,'Lise vandede kun kaktussen en gang om måneden. Den var den eneste plante, der stadig var grøn efter ferien.','Hvorfor klarede kaktussen sig?','Den kan klare sig med lidt vand','Den fik mest sol','Den var størst','Den var lavet af plastik'],
[3,'Efter koncerten stod Elias i kø for at få tegnet autograf. »Hun er min yndlingssanger,« sagde han.','Hvorfor stod Elias i kø?','Han ville møde sin yndlingssanger','Han ville købe slik','Han skulle på toilettet','Han skulle hjem'],
[3,'Mikkel fik en femmer for sin opgave. Han havde læst hver aften i en hel uge.','Hvorfor fik Mikkel en god karakter?','Han havde øvet sig','Han var heldig','Han var dygtigst','Han havde fået hjælp'],
];
const FORUDSIG=[
[1,'Mor har tændt ovnen og rørt en dej. Der står mel på bordet.','Hvad sker der nok bagefter?','Mor bager en kage','Mor går en tur','Mor skal sove','Mor maler væggen'],
[1,'Bo har pakket sin taske og taget sin jakke på. Bussen holder udenfor.','Hvad sker der nok bagefter?','Bo tager bussen','Bo går i seng','Bo bager boller','Bo ser fjernsyn'],
[1,'Himlen er helt sort, og vinden blæser hårdt. Der kommer et stort lyn.','Hvad sker der nok bagefter?','Det begynder at tordne','Det bliver sommer','Det begynder at sne','Solen skinner'],
[1,'Katten sidder helt stille og kigger på musehullet. Den vrikker med halen.','Hvad gør katten nok?','Springer efter musen','Går i seng','Spiser en kage','Drikker mælk'],
[1,'Ida har bygget et højt tårn af klodser. Så kommer lillebroren løbende.','Hvad sker der nok?','Tårnet vælter','Tårnet bliver højere','Tårnet bliver rødt','Ida går hjem'],
[1,'Emma holder en stor ballon. Hun trykker på den med en nål.','Hvad sker der?','Ballonen springer','Ballonen bliver større','Ballonen flyver væk','Ballonen bliver rød'],
[2,'Anton har glemt at lære sine lektier. Læreren kalder hans navn op.','Hvad sker der nok bagefter?','Anton bliver nervøs','Anton får en gave','Anton går hjem','Anton hopper rundt'],
[2,'Det har regnet i flere dage. Åen er blevet bredere og dybere, og vandet løber op over kanten.','Hvad kan der ske?','Marken bliver oversvømmet','Det bliver tørvejr','Åen bliver til is','Fiskene forsvinder'],
[2,'Børnene har samlet en stor bunke af grene og papir. Far finder tændstikker frem.','Hvad sker der nok?','De tænder et bål','De bygger en båd','De maler et billede','De går på biblioteket'],
[2,'Ællingen kigger ned i vandet og ser en smuk hvid fugl. Den lægger hovedet på skrå.','Hvad opdager ællingen nok?','At den selv er en svane','At den er en and','At den er en ræv','At den er bange'],
[2,'Fodboldholdet har trænet hver dag i en måned. Nu stiller de op til finalen.','Hvad kan der nok ske?','De spiller bedre end før','De glemmer reglerne','De mister bolden','De går hjem'],
[2,'Der er et stykke fedt i fuglehuset. Meisen sidder på en gren tæt ved og ser på det.','Hvad gør meisen nok?','Flyver ned og spiser','Falder i søvn','Bygger en rede','Går væk'],
[3,'Dronningen lagde en ært under tyve madrasser. Prinsessen skulle sove på dem alle.','Hvad sker der om morgenen?','Prinsessen har ikke sovet godt','Prinsessen har sovet fint','Ærten er væk','Dronningen er sur'],
[3,'Maja har sparet sammen i et halvt år. I dag står der en cykel i butiksvinduet, som hun længe har ønsket sig.','Hvad vil Maja nok gøre?','Købe cyklen','Give pengene væk','Gå forbi butikken','Købe en hat'],
[3,'Forsøget viste, at planterne i vindueskarmen voksede mod lyset. Plantens skygge falder nu den anden vej.','Hvad vil planten gøre, hvis man vender den?','Vokse mod lyset igen','Stoppe med at vokse','Visne med det samme','Blive rød'],
[3,'Isbjørnen står på isflagen, som bliver mindre og mindre. Sulten kigger den ud over vandet.','Hvad kan der nok ske?','Den må svømme efter mad eller nyt land','Den får en ny isflage','Den går på ferie','Den bliver glad'],
[3,'Alle sagde, at Oskar aldrig ville nå målet. Men Oskar løb og løb. Hans ben gjorde ondt, men han stoppede ikke.','Hvad sker der nok til sidst?','Oskar når i mål','Oskar giver op','Oskar går hjem','Oskar begynder at græde'],
[3,'Snedkeren havde savet alle brædderne og slebet dem glatte. Nu lagde han dem i rækker og tog sit værktøj.','Hvad bygger han nok?','Noget, der skal samles af brædderne','Noget af papir','Noget af sten','Noget af is'],
];
/* [sværhed, tekst, rigtig overskrift, (forkerte overskrifter)] — mangler de forkerte, hentes de fra andre tekster */
const OVERSKRIFT=[
[1,'Bamse er en lille hund. Han elsker at lege med bolden. Hver dag løber han rundt i haven.','Bamse leger i haven'],
[1,'Mor står tidligt op. Hun laver kaffe og smører madpakker. Så vækker hun børnene.','En travl morgen'],
[1,'Sneen falder stille ned. Børnene tager huer og vanter på. De bygger en stor snemand.','Vi bygger en snemand'],
[2,'Pindsvinet samler blade og grene. Det bygger en rede og kravler ind. Nu sover det til foråret.','Pindsvinets vintersøvn','Pindsvinet leger om foråret','Pindsvinet fanger en mus','Pindsvinets fødselsdag'],
[2,'En lup får ting til at se større ud. Man bruger den til at se på insekter og planter.','Sådan virker en lup','Sådan bygger man en bil','Sådan laver man mad','Sådan svømmer man'],
[2,'Ali havde aldrig prøvet at ride. Alligevel steg han op på hesten. Først rystede han, men snart smilede han.','Alis første ridetur','Alis hund bliver væk','Alis fødselsdag','Alis dag i skolen'],
[2,'Stormen rev tagsten af huset. Træer væltede, og vandet steg i havnen. Hele byen var uden strøm.','Stormen rammer byen','En stille sommerdag','Vi laver pandekager','Skolens fest'],
[3,'Kun få dyr kan leve i ørkenen. Kamelen kan gå i dagevis uden vand. Den lagrer fedt i sin pukkel og bruger det som mad.','Kamelen klarer ørkenen','Alle dyr elsker varme','Hvorfor kamelen er grim','En rejse til Afrika','Kamelen er en god ven'],
[3,'Alle sagde, at det var umuligt at nå toppen. Men Emma ville ikke give op. Skridt for skridt kom hun højere op, og til sidst stod hun på bjergets top.','Emma giver ikke op','Et bjerg i Norge','Emma er bange for højder','Hvordan man køber støvler','Dagen, hvor Emma blev syg'],
[3,'Bierne danser for at fortælle hinanden, hvor blomsterne står. Dansen viser både retning og afstand. Så ved de andre bier, hvor de skal flyve hen.','Bien fortæller med en dans','Bierne laver honning af sukker','Bierne sover om vinteren','Bierne er farlige','Hvordan man bliver stukket'],
[3,'Før i tiden skrev man breve i hånden og sendte dem med posten. Det kunne tage flere dage. I dag kan man sende en besked, og den er fremme på et øjeblik.','Før og nu: sådan sender vi beskeder','Postbuddets lange tur','Hvorfor man skal skrive pænt','Det bedste papir','Telefonen bliver ødelagt'],
];
/* [sværhed, tekst, hvem handler det mest om (rigtig), (forkerte)] */
const HOVED=[
[1,'Mille bager boller. Hun blander mel og vand. Mor hjælper med at tænde ovnen.','Mille','Mor','Ovnen','Mel'],
[1,'Karl har en rød bold. Han sparker den højt op i luften. Hunden løber efter den.','Karl','Hunden','Bolden','Luften'],
[1,'Mormor har strikket en hue. Ida prøver den. Den passer perfekt.','Ida','Mormor','Huen','Bukserne'],
[2,'Pindsvinet kravlede ud af sin rede. Det var forår, og solen skinnede. Det var sultent og ledte efter snegle.','Pindsvinet','Solen','Sneglen','Foråret'],
[2,'Lærke har glemt sine gymnastiksko. Hun spørger sin ven Ali, om hun må låne et par. Ali finder et par sko i sin taske.','Lærke','Ali','Skoene','Læreren'],
[2,'Klods-Hans red på sin gedebuk til slottet. Alle lo af ham. Men Klods-Hans svarede kvikt, og prinsessen blev glad.','Klods-Hans','Prinsessen','Gedebukken','Slottet'],
[2,'Kaptajn Ida stod ved roret og kiggede mod horisonten. Hendes mandskab holdt skibet på kurs. Stormen nærmede sig.','Kaptajn Ida','Mandskabet','Stormen','Skibet'],
[3,'Mens de andre grinede, trak Nanna sig stille tilbage. Hun tænkte på, hvordan hun kunne hjælpe Oskar, der stod alene. Så rakte hun ham sin hånd.','Nanna','Oskar','De andre børn','Hånden'],
[3,'Dommeren fløjtede, og kampen begyndte. Alle fulgte med i bolden. Men det var målmanden, Jonas, der reddede holdet gang på gang.','Jonas','Dommeren','Bolden','Publikum'],
[3,'Bibliotekaren Hanne elskede sit arbejde. Hun kendte alle børnene ved navn og vidste, hvad de gerne ville læse. Hver dag lagde hun nye bøger frem.','Hanne','Børnene','Bøgerne','Biblioteket'],
];
/* [sværhed, tekst, problem, løsning] — de forkerte svar hentes fra de andre tekster */
const PROBLOES=[
[1,'Bo har tabt sin bold ned i brønden. Far henter en lang stang og fisker den op.','Bolden er faldet i brønden','Far henter en stang og fisker den op'],
[1,'Ida kan ikke nå kagen på hylden. Hun henter en skammel og stiller sig op på den.','Ida kan ikke nå kagen','Hun bruger en skammel'],
[1,'Det regner, og Mads har ingen paraply. Så låner han sin søsters.','Mads har ingen paraply','Han låner sin søsters'],
[2,'Katten er kravlet op i træet og tør ikke komme ned. Brandmanden kommer med en stige og henter den.','Katten tør ikke komme ned','Brandmanden henter den med en stige'],
[2,'Børnene har ingen bold at spille med. De propper sokker sammen og binder dem sammen til en bold.','De har ingen bold','De laver en bold af sokker'],
[2,'Sofie har glemt sine nøgler, og der er ingen hjemme. Hun går til naboen og ringer til mor.','Sofie har glemt sine nøgler','Hun ringer til mor fra naboen'],
[2,'Planterne i vindueskarmen visner. Emil opdager, at han har glemt at vande dem. Nu vander han hver dag.','Planterne visner','Han vander dem hver dag'],
[3,'Tommelise kunne ikke komme væk fra tudsen. Så bed hun fiskene om at gnave stilken over, så hun kunne flyde afsted på et blad.','Tommelise er fanget af tudsen','Fiskene gnaver stilken over, og hun flyder væk'],
[3,'Isbrydernes motor holdt op med at virke midt i den frosne sund. Besætningen tog værktøj frem og fik gang i den efter en nat.','Skibets motor holder op i isen','Besætningen reparerer den i løbet af natten'],
[3,'Klassen havde ikke penge nok til turen. De solgte hjemmebagte boller på torvet og fik pengene sammen på en uge.','Klassen mangler penge til turen','De sælger boller og tjener pengene'],
];
/* [sværhed, fire sætninger i rigtig rækkefølge] */
const RAEKKE=[
[1,['Bo står op.','Bo spiser morgenmad.','Bo tager sin taske.','Bo går i skole.']],
[1,['Mor køber mel.','Mor blander dejen.','Mor bager brødet.','Vi spiser brødet.']],
[1,['Frøet kommer i jorden.','Frøet får vand.','Der kommer en spire.','Der kommer en blomst.']],
[2,['Ida tager sine sko på.','Hun tager jakken på.','Hun låser døren.','Hun går ned ad vejen.']],
[2,['Bonden sår kornet.','Kornet vokser hele sommeren.','Bonden høster kornet.','Kornet bliver til mel.']],
[2,['Ællingen kommer ud af ægget.','De andre dyr er onde ved den.','Den løber væk og er alene hele vinteren.','Om foråret ser den, at den er en svane.']],
[2,['Det begynder at regne.','Børnene løber ind.','De tager tørt tøj på.','De drikker varm kakao.']],
[3,['Kejseren hører om det usynlige stof.','Han sender sin minister for at se det.','Ministeren ser intet, men lyver.','Kejseren går i optog uden tøj.']],
[3,['Pindsvinet spiser meget om efteråret.','Det bygger en rede af blade.','Det går i dvale i vinterhalvåret.','Det vågner, når foråret kommer.']],
[3,['Forskeren sætter en hypotese op.','Hun laver et forsøg.','Hun skriver resultaterne ned.','Hun fortæller, hvad hun har lært.']],
];
/* Fakta eller fantasi: [sværhed, sætning, f (fakta) eller x (fantasi)] */
const FF=[
[1,'En kat har fire ben.','f'],[1,'Hunde kan tale som mennesker.','x'],[1,'Solen er en stjerne.','f'],[1,'En ko kan flyve.','x'],
[1,'Fisk kan trække vejret under vandet.','f'],[1,'En snemand kan løbe en tur.','x'],[1,'Vand er vådt.','f'],[1,'Drager spyer ild i virkeligheden.','x'],
[1,'Man kan se stjerner om natten.','f'],[1,'Træer kan synge en sang.','x'],[1,'Jorden går rundt om solen.','f'],[1,'Heksen red på sin kost.','x'],
[2,'Pindsvin går i dvale om vinteren.','f'],[2,'En prinsesse kan mærke en ært under tyve madrasser.','x'],[2,'Storke trækker til Afrika om efteråret.','f'],[2,'Tommelise sov i en nøddeskal.','x'],
[2,'Månen lyser, fordi solen skinner på den.','f'],[2,'Kejseren går usynlig rundt i byen.','x'],[2,'Bier laver honning.','f'],[2,'En tinsoldat kan elske en danserinde.','x'],
[2,'En krabbe går sidelæns.','f'],[2,'Fuglene i skoven kan stå i kø ved bageren.','x'],[2,'Frø bliver til planter, når de får vand og lys.','f'],[2,'Et æble kan skrige, når man bider i det.','x'],
[3,'Havet dækker mere end halvdelen af Jordens overflade.','f'],[3,'Nattergalen er en maskine, der synger af sig selv.','x'],[3,'Lyd kan ikke bevæge sig gennem det tomme rum.','f'],[3,'En ælling kan ændre sig til en svane på en nat.','x'],
[3,'Planter bruger lys til at lave mad.','f'],[3,'Månen blev samlet op af et barn med en snor.','x'],[3,'En guitarstreng laver lyd, når den svinger.','f'],[3,'Trolde bliver til sten, når solen skinner på dem.','x'],
[3,'Uld kommer fra får.','f'],[3,'Et slot kan gå på to ben og lede efter sin konge.','x'],[3,'Fisk trækker vejret med gæller.','f'],[3,'Den, der kan se det usynlige stof, er klogere end alle andre.','x'],
];
/* Budskab (Avanceret): [sværhed, tekst, hvad vil historien sige (rigtig), forkerte ×3] */
const BUDSKAB=[
[2,'Haren løb hurtigt og lagde sig til at sove. Skildpadden gik langsomt hele vejen og vandt løbet.','Man skal ikke give op, og hurtig er ikke altid bedst','Skildpadder er altid hurtigere end alle harer','Man skal altid lægge sig til at sove midt i en kamp','Et løb er altid kedeligt for dem, der vinder'],
[2,'Ida lånte Sofies blyant og mistede den. Hun fortalte det med det samme og tilbød at give en ny. Sofie smilede og sagde tak, fordi hun var ærlig.','Det er godt at være ærlig, også når noget er gået galt','Man skal aldrig låne ting af sine venner og veninder','Blyanter er så dyre, at man altid bør passe på dem','Man skal skynde sig at gemme, hvis man har tabt noget'],
[2,'Alle grinede af den lille fugl, fordi den ikke kunne flyve højt. Men den var den eneste, der kunne synge. Til sidst lyttede alle.','Alle er gode til noget forskelligt, og det er værd at se','Små fugle er altid svagere end alle de store fugle','Man skal altid prøve at flyve så højt som de andre','Det er bedst ikke at synge, hvis nogen kan høre det'],
[2,'Karl ville ikke dele sin is. Så ville ingen lege med ham. Til sidst gav han en bid til alle, og pludselig havde han mange venner.','At dele med andre kan gøre os til gode venner','Is er det allerbedste, man kan spise om sommeren','Man skal aldrig give noget væk, som man selv ejer','Man skal løbe hurtigt væk, når andre vil have noget'],
[3,'Kejseren ville ikke indrømme, at han ikke kunne se stoffet. Alle andre sagde det samme af frygt. Kun barnet sagde sandheden.','Det kan kræve mod at sige sandheden højt','Man skal altid have helt nyt tøj på hver dag','Børn skal være stille, når de voksne taler sammen','Man skal tro på alt, hvad de voksne siger til en'],
[3,'Lille Ali var bange for vandet. Hver dag kom han lidt længere ud. Efter en måned svømmede han hele vejen over.','Små skridt hver dag kan føre til store resultater','Man skal aldrig prøve at svømme, før man er stor','Vand er altid et farligt sted for alle børn og voksne','Man skal holde sig væk fra alt nyt og ukendt'],
[3,'Marie skændtes med sin bedste veninde og blev ved med at være sur. En dag skrev hun et lille kort: »Undskyld.« Så blev de venner igen.','Et enkelt undskyld kan redde et venskab','Man skal skændes mere for at blive bedre venner','Man skal skrive breve til alle sine veninder hver dag','Veninder skændes aldrig, hvis de kender hinanden godt'],
[3,'Stormen rev træer ned og skadede mange huse. Naboerne kom ud og hjalp hinanden med at rydde op. Efter nogle dage var gaden som ny.','Når vi hjælper hinanden, kan vi klare svære ting','Storme kommer aldrig til de byer, hvor folk bor','Man klarer sig bedst ved at bo helt alene i et hus','Huse kan altid bygges på en enkelt eftermiddag'],
[3,'Tinsoldaten havde kun ét ben, men han stod lige og standhaftigt. Han gav aldrig op, selv da han blev kastet i ilden.','Man kan være modig, selvom man er anderledes','Man skal have to ben for at kunne være soldat','Soldater skal altid stå stille og aldrig røre sig','Ild er farligt, så legetøj skal holdes langt væk'],
[2,'Mia ville gerne vinde en medalje. Hun trænede hver dag, men vandt ikke. Alligevel var hun glad, fordi hun havde gjort sit bedste.','Det vigtigste er at gøre sit bedste','Man skal altid vinde, ellers har man tabt helt','Træning er spild af tid, hvis man ikke vinder','Medaljer er pæne, og derfor skal man vinde dem'],
[3,'Nu var det den lille mus, der fandt en måde at redde løven på. Den gnavede rebet over. Løven havde aldrig troet, at en lille mus kunne hjælpe.','Selv de små kan gøre en stor forskel for andre','Løver er svage, og derfor skal de hjælpes af mus','Mus er farlige dyr, som man skal holde sig fra','Man skal altid slås, hvis nogen er i vejen'],
[3,'Familien lod bilen stå og tog cyklen i en uge. Det var lidt besværligt, men de så mange flere ting og følte sig sundere.','Små valg kan gøre en forskel for os selv og andre','Biler er altid dårlige, og man bør aldrig køre i dem','Man skal aldrig køre nogen steder, hvis det er langt','Cykler er så dyre, at de færreste kan eje dem'],
];
/* Sammenlign to tekster (Avanceret): [sværhed, tekst A, tekst B, spørgsmål, rigtigt, forkerte ×3] */
const SAMMEN=[
[3,'Pindsvinet sover hele vinteren. Det bor i en rede af blade og lever af sit fedt.','Bjørnen sover også om vinteren. Den ligger i en hule og lever af sit fedt.','Hvad har de to dyr til fælles?','De sover om vinteren og lever af fedt','De bor begge i en rede af blade og grene','De bor begge i en hule under en stor sten','De spiser begge snegle, orme og insekter'],
[3,'Storken flyver til Afrika om efteråret. Den kommer tilbage til Danmark om foråret.','Svalen flyver også til Afrika om efteråret. Den bygger sin rede af mudder under tage.','Hvad er forskellen på storken og svalen?','De bygger rede på forskellige måder','Kun den ene af dem er en trækfugl','Kun den ene af dem bor i Danmark om sommeren','Kun den ene af dem kan flyve over havet'],
[3,'Guitaren har seks strenge og en stor hul krop. Man spiller på strengene med fingrene.','Trommen har ingen strenge. Man slår på den med to trommestikker.','Hvad er den store forskel på de to instrumenter?','Guitaren har strenge, og trommen bliver slået på','Kun guitaren kan lave en lyd, man kan høre','Kun trommen er et instrument, man kan spille på','De er begge instrumenter med mange strenge'],
[3,'Månen er en klode af sten. Den lyser ikke selv, men kaster solens lys tilbage.','Solen er en stor stjerne. Den lyser selv og er meget varm.','Hvad kan man sige om månen og solen?','Solen lyser selv, men månen kaster lyset tilbage','De lyser begge af sig selv hele døgnet','De er begge stjerner, der er langt væk fra Jorden','De er begge kolde kloder af sten og støv'],
[3,'Mejetærskeren kører over marken og høster kornet. Det går hurtigt.','Før i tiden skar bønderne kornet med le. Det tog mange dage.','Hvad er forskellen på de to tekster?','Mejetærskeren er meget hurtigere end leen','De handler om to forskellige slags korn','Kun den ene tekst handler om at bage brød','De handler begge om, hvordan man kører en maskine'],
[3,'Krabben går sidelæns og har en hård skal. Den bor ved havet.','Sneglen har et hus på ryggen. Den bevæger sig meget langsomt.','Hvad har krabben og sneglen til fælles?','Begge har noget hårdt, der beskytter dem','Begge går sidelæns og bevæger sig hurtigt','Begge bor i havet og kan svømme godt','Begge har ti ben og to store klosakse'],
];
/* Læsegåder: [sværhed, gåde, svar, forkerte ×3] */
const GAADE=[
[1,'Jeg har fire ben, men kan ikke gå. Man sidder på mig. Hvad er jeg?','En stol','En hest','En bil','En mus'],
[1,'Jeg er rund og kan trille. Man sparker til mig. Hvad er jeg?','En bold','En kasse','En bog','En sko'],
[1,'Jeg er gul og lyser på himlen om dagen. Hvad er jeg?','Solen','Månen','En blomst','En lampe'],
[1,'Jeg har to hjul og et sæde. Man træder i mine pedaler. Hvad er jeg?','En cykel','En bil','En bus','Et tog'],
[1,'Jeg er hvid og kold. Jeg falder fra himlen om vinteren. Hvad er jeg?','Sne','Regn','Sand','Mel'],
[1,'Jeg siger mjav og drikker mælk. Hvad er jeg?','En kat','En hund','En ko','En mus'],
[2,'Jeg har blade, men er ikke en plante. Man åbner mig og læser i mig. Hvad er jeg?','En bog','Et træ','En blomst','En paraply'],
[2,'Jeg bliver våd, når jeg tørrer andre. Hvad er jeg?','Et håndklæde','Et badekar','Et glas','En svamp'],
[2,'Jeg har en krone, men er ikke en konge. Jeg vokser på marken og er gul om sommeren. Hvad er jeg?','En solsikke','En rose','En tulipan','En gulerod'],
[2,'Jeg har mange strenge og en stor hul krop. Man spiller på mig. Hvad er jeg?','En guitar','En tromme','En fløjte','En bold'],
[2,'Jeg går rundt, men kommer aldrig nogen steder hen. Jeg viser dig, hvad klokken er. Hvad er jeg?','Et ur','En bil','En cykel','Et tog'],
[2,'Jeg har ti ben, går sidelæns og bor ved havet. Hvad er jeg?','En krabbe','En fisk','En snegl','En måge'],
[2,'Jeg lever i havet, har otte arme og kan ændre farve. Hvad er jeg?','En blæksprutte','En hval','En krabbe','En haj'],
[2,'Jeg er lille, hård og brun. Man planter mig i jorden, og så vokser der et stort træ. Hvad er jeg?','Et agern','En sten','En ært','En ærtebælg'],
[3,'Jeg bliver større, jo mere du tager fra mig. Hvad er jeg?','Et hul','En ballon','En sky','En kage'],
[3,'Jeg har en ryg, men ingen ben. Jeg har sider, men ingen arme. Man åbner mig, og så fortæller jeg. Hvad er jeg?','En bog','En stol','En sofa','En kasse'],
[3,'Jeg kan flyve uden vinger og græde uden øjne. Hvor jeg kommer, bliver det mørkt. Hvad er jeg?','En sky','En fugl','En drage','En flue'],
[3,'Jeg er let som en fjer, men selv den stærkeste mand kan ikke holde mig mere end et par minutter. Hvad er jeg?','Åndedrættet','En skygge','En sky','En sten'],
[3,'Jeg har byer, men ingen huse. Jeg har bjerge, men ingen træer. Jeg har vand, men ingen fisk. Hvad er jeg?','Et landkort','Et maleri','En drøm','Et spil'],
[3,'Jeg falder om vinteren, men jeg slår mig aldrig. Jeg kan ligge på tagene og smelter om foråret. Hvad er jeg?','Sne','Regn','Hagl','Tåge'],
];
/* Find sætningen, der ikke passer ind: [sværhed, [tre sætninger, der hører sammen], sætningen, der ikke passer] */
const FEJL=[
[1,['Mor står op.','Hun laver morgenmad.','Hun smører madpakker.'],'Fisken svømmer i havet.'],
[1,['Katten sover i kurven.','Den har blød pels.','Den snorker lidt.'],'Bilen kører hurtigt.'],
[1,['Det regner i dag.','Børnene har regntøj på.','De hopper i vandpytterne.'],'Isen smager af jordbær.'],
[1,['Bo har en rød bold.','Han sparker den højt.','Hunden løber efter den.'],'Bagerens brød er varmt.'],
[2,['Pindsvinet bygger en rede.','Den er lavet af blade og grene.','Her sover det hele vinteren.'],'Pindsvinet kører bus til byen.'],
[2,['Storken bor i Danmark om sommeren.','Den bygger rede på et tag.','Om efteråret flyver den til Afrika.'],'Torsken fanger mange mus.'],
[2,['Bonden sår korn på marken.','Kornet vokser hele sommeren.','Om efteråret bliver det høstet.'],'Stjernerne hænger i skoven.'],
[2,['Sofie åbner bogen.','Hun læser en spændende historie.','Hun vender siden om.'],'Hun børster sin hest.'],
[2,['Ali og Mads bygger et sandslot.','De graver en voldgrav.','De pynter med muslingeskaller.'],'De spiser rundstykker i stuen.'],
[3,['Månen kredser om Jorden.','Den får sit lys fra solen.','Dens overflade er fuld af kratere.'],'Månen er lavet af ost og flyver fra by til by.'],
[3,['Krabben har en hård skal.','Den skifter skal, når den bliver for stor.','Den nye skal er blød først.'],'Krabben spiller guitar på stranden.'],
[3,['Gæren får dejen til at hæve.','Dejen skal stå et par timer.','Så bliver den bagt i ovnen.'],'Dejen bliver gul af mælk, og så kører den hjem.'],
[3,['Guitarens strenge ryster.','Rystelserne bliver til lyd.','Den hule krop gør lyden stærkere.'],'Den store hule krop bruges til at gemme penge.'],
[3,['Frøet kommer i jorden.','Det får vand og lys.','Der vokser en lille spire.'],'Spiren sender breve til frøet.'],
];
/* Et ord passer ikke ind: [sværhed, sætning, det forkerte ord] */
const FORKERT=[
[1,'Jeg drikker et glas sten.','sten'],[1,'Katten spiser sit tag.','tag'],[1,'Bilen kører på to vinger.','vinger'],[1,'Solen skinner, og børnene spiser en sko.','sko'],
[1,'Vi spiser en bold til frokost.','bold'],[1,'Hunden bager en kage i skoven.','bager'],[1,'Jeg læser en lampe, før jeg skal sove.','lampe'],[1,'Mor skærer brødet med en blyant.','blyant'],
[2,'Børnene spiser deres madpakke i sommerfuglen.','sommerfuglen'],[2,'Pindsvinet sover i en reol af blade.','reol'],[2,'Bonden kører sin traktor over sko.','sko'],[2,'Fuglen synger en sang med sit hår.','hår'],
[2,'Vi sejler på havet i en stol.','stol'],[2,'Bageren bager brød af mel og sten.','sten'],[2,'Jeg bruger en saks til at flyve.','flyve'],[2,'Vi lytter til musikken med vores næser.','næser'],
[3,'Frøet spiser vand og lys og bliver til en cykel.','cykel'],[3,'Lyden bevæger sig gennem luften som en let sten.','sten'],
];
/* Læs og gør: [sværhed, instruktion, spørgsmål, rigtigt, forkerte ×3] */
const GOER=[
[1,'Tag en blyant. Tegn en cirkel. Tegn to øjne og en mund i cirklen.','Hvad har du tegnet?','Et ansigt','En bil','Et hus','Et træ'],
[1,'Tæl til tre. Klap i hænderne to gange. Stamp med foden en gang.','Hvor mange gange klapper du?','To','Én','Tre','Fire'],
[1,'Tag en rød og en blå blyant. Tegn en blå sol og en rød sky.','Hvilken farve har solen?','Blå','Rød','Gul','Grøn'],
[1,'Stil dig op. Løft højre arm. Sæt dig ned igen.','Hvad gør du først?','Stiller mig op','Sætter mig ned','Løfter armen','Løber en tur'],
[2,'Fold et stykke papir på midten. Fold det på midten en gang til. Klip et hjørne af. Fold det ud.','Hvor mange dele er papiret foldet i, før du klipper?','Fire','To','Seks','Otte'],
[2,'Tegn en firkant. Tegn et trekantet tag. Tegn en dør. Tegn tre vinduer.','Hvad har du tegnet?','Et hus','En bil','Et træ','En bro'],
[2,'Tag 10 klodser. Giv 3 til din ven. Spis ingen. Giv 2 til din bror.','Hvor mange har du tilbage?','Fem','Syv','Tre','Otte'],
[2,'Skriv dit navn. Understreg første bogstav. Skriv det samme navn bagfra.','Hvad skal du gøre med første bogstav?','Understrege det','Slette det','Gøre det rødt','Skrive det stort'],
[3,'Tag et papir og skriv tallene 1 til 5. Sæt en cirkel om de lige tal. Sæt en streg under de ulige.','Hvilke tal har en cirkel om sig?','2 og 4','1 og 3','1, 3 og 5','2, 4 og 5'],
[3,'Tegn en vandret streg. Tegn en lodret streg, der krydser den på midten. Tegn en cirkel i hver af de fire hjørner.','Hvad har du tegnet?','Et kors med fire cirkler','En trekant','Et hjerte','En blomst'],
[3,'Læg tre blyanter i en række. Flyt den midterste til højre. Læg en viskelæder yderst til venstre.','Hvad ligger længst til venstre?','Viskelæderet','En blyant','Den midterste blyant','Intet'],
[3,'Foran dig står fem kopper på række. Hæld vand i nummer 2 og 4. Tag nummer 1 væk.','Hvilke kopper er nu fyldt og stadig på bordet?','2 og 4','1 og 3','3 og 5','2, 3 og 5'],
];
/* Sætning og billede: [sværhed, sætning, emojis] */
const SB=[
[1,'Katten sover i sin kurv.','🐱💤🧺'],[1,'Hunden løber efter en bold.','🐶⚽🏃'],[1,'Solen skinner på det blå hav.','☀️🌊'],[1,'Børnene bygger en snemand.','👧❄️⛄'],
[1,'Fuglen sidder i et grønt træ.','🐦🌳'],[1,'Mor bager en stor kage.','👩🍰🔥'],[1,'Bilen holder ved en rød lampe.','🚗🔴'],[1,'Fisken svømmer i en skål.','🐟🫧'],
[2,'Pigen cykler hjem i regnvejr.','👧🚲🌧️'],[2,'Drengen spiser en is i parken.','👦🍦🌳'],[2,'Bageren tager friske boller ud af ovnen.','🥖🔥'],[2,'Tre fugle flyver over huset.','🐦🐦🐦🏠'],
[2,'Koen står på marken og spiser græs.','🐮🌾'],[2,'Børnene sejler i en lille båd.','🧒⛵🌊'],[2,'Det sner, og alle har huer på.','❄️🧢'],[2,'Barnet holder en rød ballon.','🧒🎈'],
[3,'Natten er mørk, og månen skinner over det stille hav.','🌙🌊🌃'],[3,'Bonden kører sin traktor hen over den gule mark.','🧑‍🌾🚜🌾'],[3,'Stormen får træerne til at bøje sig.','🌪️🌳💨'],[3,'Astronauten svæver i rummet ved siden af månen.','🧑‍🚀🌙✨'],
[3,'To børn læser sammen i en blød sofa under et tæppe.','👧👦📖🛋️'],[3,'Svanen svømmer rundt i søen om foråret.','🦢🌷💧'],[3,'Kokken dækker bord med brød og frugt.','🧑‍🍳🍞🍎'],[3,'Pindsvinet ruller sig sammen, da ræven kommer.','🦔🦊'],
];


/* ------------------------------------------------------------------ */
/* Opgavetyper                                                         */
/* ------------------------------------------------------------------ */
const {rnd}=TF;
const WORDS=uniq([...CAT.flatMap(c=>c.slice(2)),...COMP.map(c=>c[1])]);
const like=(w,n,tight)=>{
  let c=WORDS.filter(x=>x!==w&&x[0]===w[0]&&Math.abs(x.length-w.length)<=(tight?1:2));
  if(c.length<n)c=WORDS.filter(x=>x!==w&&x[0]===w[0]);
  const r=shuffle(c).slice(0,n);
  if(r.length<n)r.push(...sample(WORDS.filter(x=>x!==w&&!r.includes(x)),n-r.length));
  return r;
};
const RAEKKE_HINT='Peg på hvert ord med fingeren, og gå langsomt række for række.';
/* Hvor mange gange står ordet i rækken? */
const tael=mk('tael',L=>{
  const w=pick(WORDS),len=L===1?6:L===2?8:10,k=rnd(2,L===1?3:4),others=like(w,3,L>=3);
  const row=shuffle([...Array(k).fill(w),...Array.from({length:len-k},()=>pick(others))]);
  const wr=uniq([k-1,k+1,k+2,k-2].filter(x=>x>=0&&x!==k)).slice(0,3);
  return q.mc(`Hvor mange gange står ordet <b class="laesord">${w}</b> i rækken?<div class="laesord">${row.join(' &nbsp; ')}</div>`,String(k),wr.map(String),{noRead:true,hint:'Sæt en lille streg for hvert ord, der er helt ens med det første. Ord, der ligner, tæller ikke.'});
});
/* Hvilket ord er anderledes? */
const anderledes=mk('anderledes',L=>{
  const w=pick(WORDS),odd=like(w,1,L>=3)[0],len=L===1?5:L===2?6:8;
  const row=Array(len).fill(w);row[rnd(0,len-1)]=odd;
  let wr=sample(WORDS.filter(x=>x!==w&&x!==odd&&(L>=2?x[0]===odd[0]:true)),3);if(wr.length<3)wr=wr.concat(sample(WORDS.filter(x=>x!==w&&x!==odd&&!wr.includes(x)),3-wr.length));
  return q.mc(`Ét ord i rækken er anderledes end de andre. Hvilket?<div class="laesord">${row.join(' &nbsp; ')}</div>`,odd,wr,{noRead:true,hint:RAEKKE_HINT+' Hvilket ord er ikke helt ens med de andre?'});
});
/* Hvilket ord hører ikke til? */
const hoererTil=mk('hoererTil',L=>{
  const c=pick(CAT),same=CAT.filter(x=>x!==c&&x[1]===c[1]),diff=CAT.filter(x=>x[1]!==c[1]);
  const o=pick(L>=3&&same.length?same:diff),out=pick(o.slice(2));
  const ws=sample(c.slice(2).filter(x=>!o.includes(x)),3);
  return q.mc(`Tre af ordene hører sammen. Hvilket ord hører ikke med?`,out,ws,{noRead:true,visual:undefined,hint:'Sig ordene langsomt. Hvad har tre af dem til fælles?',reading:undefined});
});
/* Sammensatte ord (del 0–9) */
const sammenOrd=p=>mk('sammenOrd',(L,t,seen)=>pickB(COMP,L,seen,i=>{
  const [,ord,ar,a,b]=i,o=COMP.filter(x=>x!==i&&x[3]!==a&&x[4]!==b);
  const o1=pick(o),o2=pick(o),o3=pick(o);
  if(L<=1){
    const wr=uniq([`${a} + ${o1[4]}`,`${o2[3]} + ${b}`,`${b} + ${a}`,`${o3[3]} + ${o3[4]}`]).filter(x=>x!==`${a} + ${b}`);
    return q.mc(`Læs ordet: <b class="laesord">${ord}</b>. Hvilke to ord er det lavet af?`,`${a} + ${b}`,wr,{noRead:true,hint:'Sig ordet langsomt og find stedet, hvor det kan deles i to ord, der selv giver mening.'});
  }
  if(L===2){
    const wr=uniq([b+a,a+o1[4],o2[3]+b,o3[3]+o3[4]]).filter(x=>x!==ord);
    return q.mc(`Sæt ordene sammen: <b>${a}</b> + <b>${b}</b>. Hvilket ord får du?`,ord,wr,{noRead:true,hint:'Det første ord kommer først, og det andet kommer bagefter. Sig ordet højt.'});
  }
  return q.mc(`Hvad er ${ar} <b>${ord}</b> en slags?`,b,uniq([a,o1[4],o2[4],o3[4]]).filter(x=>x!==b),{noRead:true,hint:'I et sammensat ord fortæller det sidste ord, hvad tingen er.'});
},p==null?null:i=>i[5]===p));
/* Sætning og billede */
const saetBillede=mk('saetBillede',(L,t,seen)=>pickB(SB,L,seen,i=>{
  const o=sample(SB.filter(x=>x!==i&&x[2]!==i[2]),3);
  return q.mc(`Læs sætningen: <b class="laesord">${i[1]}</b> Hvilke billeder passer?`,pe(i[2]),o.map(x=>pe(x[2])),{art:true,noRead:true,hint:'Læs sætningen to gange. Find ting i billederne, som sætningen nævner.'});
}));
/* Ord i sætning (tema pr. del) */
const ordI=p=>mk('ordI',(L,t,seen)=>pickB(ORDI[p],L,seen,i=>q.mc(`Hvad betyder <b>${i[2]}</b> her?`,i[3],[i[4],i[5],i[6]],{reading:rd(mark(i[1],i[2])),rtype:'o',word:i[2],hint:'Læs hele sætningen igen. Hvilket svar giver mening lige dér?',explain:i[7]||''})));
const REL_TXT={s:w=>`Hvilket ord eller udtryk betyder næsten det samme som <b>${w}</b>?`,m:w=>`Hvad er det modsatte af <b>${w}</b>?`};
const rel=(nm,t)=>mk(nm,(L,tt,seen)=>pickB(REL,L,seen,i=>q.mc(REL_TXT[t](i[2]),i[3],[i[4],i[5],i[6]],{rtype:'o',word:i[2],hint:t==='s'?'Sig ordet i en sætning. Hvilket andet ord kan stå på samme plads og betyde det samme?':'Tænk på en sætning med ordet. Hvad ville man sige, hvis man mente det helt modsatte?'}),i=>i[1]===t));
const lignende=rel('lignende','s'),modsat=rel('modsat','m');
const udtryk=s=>mk('udtryk',(L,t,seen)=>pickB(UDTRYK,L,seen,i=>q.mc(`Hvad betyder udtrykket <b>${i[1]}</b>?`,i[2],[i[3],i[4],i[5]],{reading:rd(i[6]),rtype:'o',hint:'Læs sætningen. Tænk på, hvad der sker, og ikke på ordene hver for sig.'}),s==null?null:halfOf(UDTRYK,s)));
const flerBetyd=s=>mk('flerBetyd',(L,t,seen)=>pickB(FLER,L,seen,i=>q.mc(`Hvad betyder <b>${i[1]}</b> i sætningen?`,i[3],[i[4],i[5],i[6]],{reading:rd(i[2]),rtype:'o',word:i[1],hint:'Nogle ord kan betyde to ting. Læs sætningen, og se, hvilken betydning der passer.'}),s==null?null:halfOf(FLER,s)));
/* De gamle baner (ordbogen m.m.) som opgavetyper med egne navne */
const ordOb=mk('ordOb',(L,t,s)=>LG.ob.gen(L,t,s)),ordHu=mk('ordHu',(L,t,s)=>LG.hu.gen(L,t,s));
const dict=LG.dict;
let pend=null;
const dpool=()=>uniq(Object.values(TF.ORDBOG).flat().flatMap(w=>[w[2],w[3],w[4]]));
const dbal=x=>bal(x,dpool());
const dictMC=mk('dictMC',(L,t,s)=>dbal(dict.gen(L,t,s)));
dictMC.chunk=L=>{const b=dict.build(L);pend=b.slice(8);return b.slice(0,8).map(dbal).map(x=>(x.hint=x.hint||'Tænk på, om du har hørt ordet før. Hvilket svar passer bedst?',x))};
const dictDef=mk('dictDef',(L,t,s)=>dict.gen(L,t,s));
dictDef.chunk=L=>{const r=pend||dict.build(L).slice(8);pend=null;return r.map(x=>(x.hint=x.hint||'Brug ordet i en sætning inde i hovedet. Hvad betyder det så?',x))};
/* Små tekster med ét spørgsmål */
const miniMC=(nm,bank,rtype,hint,pr)=>s=>mk(nm,(L,t,seen)=>pickB(bank,L,seen,i=>q.mc(pr?pr(i):i[2],i[3],[i[4],i[5],i[6]],{reading:rd(i[1]),rtype,hint,explain:i[7]||''}),s==null?null:halfOf(bank,s)));
const mellem=miniMC('mellem',MELLEM,'m','Svaret står ikke direkte. Tænk over, hvad der står, og hvad det fortæller om.');
const foelelse=miniMC('foelelse',FOELELSE,'m','Hvad gør personen, og hvordan føler man sig, når man gør sådan?',i=>`Hvordan har <b>${i[2]}</b> det?`);
const aarsag=miniMC('aarsag',AARSAG,'m','Find det, der sker, og spørg: Hvad var grunden?');
const forudsig=miniMC('forudsig',FORUDSIG,'m','Tænk på, hvad der plejer at ske efter det, der står i teksten.');
const laesOgGoer=miniMC('laesOgGoer',GOER,'l','Gør det, der står, et trin ad gangen. Brug fingeren, eller tegn på et papir.');
const hovedperson=(L,t,seen)=>pickB(HOVED,L,seen,i=>q.mc('Hvem handler teksten mest om?',i[2],[i[3],i[4],i[5]],{reading:rd(i[1]),rtype:'l',hint:'Hvem gør det meste i teksten? Det er hovedpersonen.'}));
Object.defineProperty(hovedperson,'name',{value:'hovedperson'});
const overskrift=mk('overskrift',(L,t,seen)=>pickB(OVERSKRIFT,L,seen,i=>{
  const wr=i.length>=6?i.slice(3):sample(OVERSKRIFT.filter(x=>x!==i&&x[2]!==i[2]).map(x=>x[2]),3);
  return q.mc('Hvilken overskrift passer bedst til teksten?',i[2],wr,{reading:rd(i[1]),rtype:'b',hint:'Tænk på, hvad hele teksten handler om, ikke kun den første sætning.'});
}));
const probLoes=mk('probLoes',(L,t,seen)=>pickB(PROBLOES,L,seen,i=>{
  const prob=Math.random()<.5,ix=prob?2:3,o=sample(PROBLOES.filter(x=>x!==i).map(x=>x[ix]),3);
  return q.mc(prob?'Hvad er problemet i teksten?':'Hvordan bliver problemet løst?',i[ix],o,{reading:rd(i[1]),rtype:'m',hint:prob?'Hvad går galt, eller hvad mangler personen?':'Hvad gør personerne, så det går godt igen?'});
}));
const raekke=mk('raekke',(L,t,seen)=>pickB(RAEKKE,L,seen,i=>{
  const s=i[1];
  if(L>=3){
    const idx=shuffle([0,1,2,3]),lab='ABCD',txt=idx.map((k,j)=>`<p><b>${lab[j]}.</b> ${s[k]}</p>`).join('');
    const corr=[0,1,2,3].map(k=>lab[idx.indexOf(k)]).join(' – ');
    const wr=new Set();while(wr.size<3){const p=shuffle([...lab]).join(' – ');if(p!==corr)wr.add(p)}
    return q.mc('Sætningerne står i en blandet rækkefølge. Hvilken rækkefølge er rigtig?',corr,[...wr],{reading:txt,rtype:'m',hint:'Find først den sætning, der må komme allerførst, og den, der må komme til sidst.'});
  }
  const txt=s.map(x=>`<p>${x}</p>`).join('');
  if(L===1)return q.mc('Hvad sker FØRST?',s[0],s.slice(1),{reading:txt,rtype:'l',hint:'Læs teksten. Hvad sker, før alt det andet begynder?'});
  const k=rnd(0,2);
  return q.mc(`Hvad sker lige EFTER: »${s[k]}«?`,s[k+1],s.filter((x,j)=>j!==k+1),{reading:txt,rtype:'l',hint:'Find den sætning i teksten og se, hvad der står lige under.'});
}));
const ffTxt={f:'Fakta',x:'Fantasi'};
const faktaFantasi=mk('faktaFantasi',(L,t,seen)=>pickB(FF,L,seen,i=>{
  const h='Fakta er det, der er sandt i virkeligheden. Fantasi er det, man kan finde på i eventyr og historier.';
  if(L<=1)return q.mc(`Er det fakta eller fantasi? <b>${i[1]}</b>`,ffTxt[i[2]],[ffTxt[i[2]==='f'?'x':'f']],{count:2,rtype:'l',hint:h,noRead:false});
  const want=i[2],opp=want==='f'?'x':'f',pool=FF.filter(x=>x[2]===opp&&x[0]<=Math.max(L,2));
  const o=sample(pool,3).map(x=>x[1]);
  return q.mc(`Hvilken af sætningerne er ${want==='f'?'fakta':'fantasi'}?`,i[1],o,{rtype:'l',hint:h});
}));
const budskab=s=>mk('budskab',(L,t,seen)=>pickB(BUDSKAB,L,seen,i=>q.mc('Hvad vil historien gerne fortælle os?',i[2],[i[3],i[4],i[5]],{reading:rd(i[1]),rtype:'b',hint:'Tænk på, hvad personerne lærer, og hvad du selv kan bruge det til.'}),s==null?null:halfOf(BUDSKAB,s)));
const sammenlign=mk('sammenlign',(L,t,seen)=>pickB(SAMMEN,L,seen,i=>q.mc(i[3],i[4],[i[5],i[6],i[7]],{reading:`<p><b>Tekst A</b></p>${rd(i[1])}<p><b>Tekst B</b></p>${rd(i[2])}`,rtype:'m',hint:'Læs begge tekster. Hvad står i begge, og hvad står kun i den ene?'})));
const gaade=mk('gaade',(L,t,seen)=>pickB(GAADE,L,seen,i=>q.mc('Læs gåden. Hvad er svaret?',i[2],[i[3],i[4],i[5]],{reading:rd(i[1]),rtype:'m',hint:'Tænk på hver ledetråd for sig. Hvad passer på alle?'})));
const findFejl=mk('findFejl',(L,t,seen)=>pickB(FEJL,L,seen,i=>{
  const ss=[...i[1]],at=rnd(1,3);ss.splice(at,0,i[2]);
  return q.mc(`Én sætning i teksten, der begynder med »${i[1][0]}«, passer ikke ind. Hvilken?`,`Sætning ${at+1}`,[1,2,3,4].filter(x=>x!==at+1).map(x=>`Sætning ${x}`),{reading:ss.map((x,j)=>`<p><b>${j+1}.</b> ${x}</p>`).join(''),rtype:'m',hint:'Hvad handler de fleste af sætningerne om? Hvilken sætning handler om noget andet?'});
}));
const findForkert=mk('findForkert',(L,t,seen)=>pickB(FORKERT,L,seen,i=>{
  const ws=i[1].replace(/[.,!?»«]/g,'').split(' ').filter(w=>w.length>=3&&w!==i[2]);
  return q.mc(`Et ord passer slet ikke ind i sætningen »${i[1].slice(0,18)}…«. Hvilket?`,i[2],sample(ws,3),{reading:rd(i[1]),rtype:'m',hint:'Læs sætningen langsomt. Giver hvert ord mening, eller er der noget, der lyder helt forkert?'});
}));
const la=mk('laTekst',(L,t,s)=>TF.OLDL.d_la.gen(L,t,s));
la.chunk=L=>TF.OLDL.d_la.chunk(Math.min(L,2));
const microQ=mk('microQ',(L,t,s)=>LG.microQ(L,t,s));
/* Skriv selv */
const SKRIV=[
 {p:'Skriv om en ny ven i klassen. Hvordan mødtes I, og hvad gør I sammen?',b:['Jeg har skrevet mindst tre sætninger.','Hver sætning starter med stort bogstav.'],a:['Jeg har skrevet, hvordan jeg havde det.','Jeg har brugt mindst to ord, der beskriver, hvordan min ven er.']},
 {p:'Du er prinsesse eller prins på et slot. Skriv om din dag. Hvad ser du?',b:['Jeg har brugt mindst to ord om slottet.','Hver sætning slutter med punktum.'],a:['Jeg har brugt et ord, jeg har lært i denne del.','Jeg har skrevet, hvad jeg tænker, og ikke kun, hvad jeg gør.']},
 {p:'Skriv om dit yndlingstøj. Hvorfor kan du lide det?',b:['Jeg har skrevet mindst to ting om tøjet.','Jeg har skrevet hvorfor, med ordet fordi.'],a:['Jeg har beskrevet tøjet med mindst tre ord.','Jeg har skrevet noget fra teksten om uld.']},
 {p:'Skriv om et dyr, du kender eller drømmer om. Hvad kan det gøre?',b:['Jeg har skrevet dyrets navn.','Jeg har skrevet mindst to ting, dyret gør.'],a:['Jeg har skrevet både fakta og noget, jeg selv har tænkt.','Jeg har brugt mindst to forskellige udsagnsord.']},
 {p:'Skriv om en fugl, du har set. Hvor var den, og hvad lavede den?',b:['Jeg har skrevet, hvor fuglen var.','Jeg har skrevet, hvad den gjorde.'],a:['Jeg har beskrevet fuglen med farver og former.','Jeg har skrevet, hvad jeg lærte om fugle i teksten.']},
 {p:'Skriv, hvad du spiser, før din mad bliver til. Tænk på marken, møllen og bageren.',b:['Jeg har skrevet mindst tre trin.','Jeg har brugt ordene først, så og til sidst.'],a:['Jeg har forklaret, hvorfor hvert trin er nødvendigt.','Jeg har brugt mindst to ord fra teksten om brød.']},
 {p:'Skriv om en nat, hvor du var lidt bange, eller hvor noget spændende skete.',b:['Jeg har skrevet, hvad jeg hørte eller så.','Jeg har skrevet, hvordan jeg havde det.'],a:['Jeg har skrevet, hvad der skete til sidst.','Jeg har brugt et ord, der fortæller en følelse.']},
 {p:'Skriv om en plante, du vil dyrke. Hvad skal den have, for at den kan vokse?',b:['Jeg har skrevet mindst to ting, planten skal have.','Jeg har skrevet, hvad planten hedder.'],a:['Jeg har skrevet i den rigtige rækkefølge.','Jeg har brugt mindst to ord fra teksten om bønner.']},
 {p:'Skriv om en lyd, du godt kan lide, eller et instrument. Hvordan lyder det?',b:['Jeg har skrevet, hvordan lyden er.','Jeg har skrevet, hvor jeg hører den.'],a:['Jeg har forklaret, hvordan lyden bliver til.','Jeg har brugt mindst to ord, der beskriver en lyd.']},
 {p:'Skriv om en tur til havet. Hvad så og lavede du? Brug, hvad du har lært i hele hæftet.',b:['Jeg har skrevet mindst fem sætninger.','Jeg har læst min tekst højt og rettet fejl.'],a:['Jeg har brugt et fast udtryk eller et sammensat ord.','Min tekst har en begyndelse, en midte og en slutning.']},
];
const skriv=d=>mk('skriv',L=>{const s=SKRIV[d],av=L>=3;
  return {kind:'skriv',prompt:`<b>Skriv selv.</b> ${s.p}`,answer:'(skriv selv)',min:av?30:15,checks:[...s.b,...(av?s.a:[]),'Jeg har læst min tekst højt for mig selv.'],
    hint:av?'Skriv mindst 30 ord. Gå tjeklisten igennem til sidst.':'Skriv mindst 15 ord. Gå tjeklisten igennem til sidst.',explain:''}});


/* ------------------------------------------------------------------ */
/* Siderne                                                             */
/* ------------------------------------------------------------------ */
Object.keys(TX).forEach(k=>{TX[k]=balLane(TX[k])});
const {PB,PA,side,side2,NT,BO,sk}=TF.dHaefte('l2',skriv);
const nq=lane=>{const l=lane.levels||{};return Math.min(6,...[1,2,3].flatMap(L=>(l[L]||[]).map(p=>p[1].length)))};
const eventyr=id=>{const l=T(id);return l};
/* [tekst 1, tekst 2, gammelt id for tekst 1, gammelt id for tekst 2, gammelt id for ordforråd, titel på delen] */
const DELE=[
 [TX.skole1,TX.skole2,null,'l2_lf','l2_hb','Skole og venner'],
 [eventyr('prins'),TX.slot,'l2_pr',null,'l2_ob','Slotte og prinsesser'],
 [eventyr('kejser'),TX.uld,'l2_ke',null,'l2_fr','Tøj og klæder'],
 [TX.bamse,TX.pindsvin,null,'l2_lf2','l2_hb2','Dyr tæt på os'],
 [eventyr('aelling'),TX.stork,'l2_ae',null,'l2_ob2','Fugle'],
 [eventyr('klods'),TX.brod,'l2_kh',null,'l2_fr2','Gården og maden'],
 [TX.telt,TX.maane,null,'l2_lf3','l2_hb3','Natten og himlen'],
 [eventyr('tommel'),TX.bonne,'l2_tl',null,'l2_ob3','Haven og planter'],
 [eventyr('natter'),TX.guitar,'l2_na',null,'l2_fr3','Musik og lyd'],
 [TX.hav1,TX.krabbe,null,null,'l2_mx','Havet og ferien'],
];
const STR=[[overskrift,'Giv teksten en overskrift'],[forudsig(),"Gæt, hvad der sker bagefter"],[raekke,'Hvad sker først og sidst?'],[hovedperson,'Hvem er hovedpersonen?'],[probLoes,'Problem og løsning'],[faktaFantasi,'Fakta eller fantasi?']];
const P2T=['Sammensatte ord','Find ordet i rækken','Ord, der ligner hinanden','Hvad hører sammen?','Ord og billeder','Sammensatte ord: hvad er det en slags?','Hurtig læsning af lange ord','Find det anderledes ord','Ord i grupper','Læs hurtigt og præcist'];
const P7T=['Læsegåder','Find fejlen i teksten','Læs og gør','Hvilket ord passer ikke?','Læsegåder','Læs og gør','Find fejlen i teksten','Hvilket ord passer ikke?','Læsegåder','Find fejlen og løs gåder'];
const P8T=['Min nye ven','Mit slot','Mit yndlingstøj','Mit dyr','En fugl, jeg har set','Fra mark til mad','En nat med lyde','Min plante','En lyd, jeg kan lide','En tur til havet'];
DELE.forEach(([t1,t2,id1,id2,id3,navn],ix)=>{
  const p=ix,n=ix+1,h=p%2;
  const n1=nq(t1),n2=nq(t2),r1=Math.max(12-n1,4),r2=Math.max(12-n2,4);
  const T1=TF.hTekst(t1),T2=TF.hTekst(t2);
  /* 1 Tekst 1 */
  side(id1,`${n}a`,`Tekst 1: ${t1.title}`,'lfor',[[T1,1,2,n1],[ordI(p),1,2,Math.ceil(r1/2)],[faktaFantasi,1,2,Math.floor(r1/2)]],[[budskab(h),3,3,3]]);
  /* 2 Læs ord hurtigt */
  const lo=p>=5?2:1,w=[[3,3,4,3],[3,4,3,3],[4,3,3,3],[3,3,3,4]][p%4];
  side(null,`${n}b`,`Læs ord hurtigt: ${P2T[p]}`,'lafk',[[tael,lo,2,w[0]],[anderledes,lo,2,w[1]],[sammenOrd(p),lo,2,w[2]],[hoererTil,lo,2,w[3]],[saetBillede,lo,2,3]]);
  /* 3 Ordforråd */
  const ordTitle=`Ordforråd: ${navn}`;
  if(id3==='l2_ob'||id3==='l2_ob2'||id3==='l2_ob3')side(id3,`${n}c`,`Ordbogen: ${navn}`,'lord',[[dictMC,1,2,8],[dictDef,1,2,8,NT]],[[udtryk(h),3,3,3]]);
  else if(id3==='l2_hb'||id3==='l2_hb2'||id3==='l2_hb3')side(id3,`${n}c`,`Hvad betyder ordet? ${navn}`,'lord',[[ordOb,1,2,5],[ordI(p),1,2,4],[lignende,1,2,3]],[[flerBetyd(h),3,3,3]]);
  else if(id3==='l2_mx')side(id3,`${n}c`,`Ord og tekster: ${navn}`,'lord',[[ordOb,1,2,4],[ordHu,1,2,3],[ordI(p),1,2,3],[modsat,1,2,3]],[[flerBetyd(h),3,3,3]]);
  else side(id3,`${n}c`,`Find det rigtige ord: ${navn}`,'lord',[[ordHu,1,2,4],[ordI(p),1,2,4],[modsat,1,2,4]],[[udtryk(h),3,3,3]]);
  /* 4 Tekst 2 */
  const sec4=[[T2,1,2,n2],[overskrift,1,2,Math.ceil(r2/2)],[ordI(p),1,2,Math.floor(r2/2)]];
  if(id2)sec4.push(BO(la,1,2,3));
  side(id2,`${n}d`,`Tekst 2: ${t2.title}`,'lfor',sec4,[[sammenlign,3,3,3]]);
  /* 5 Læs mellem linjerne */
  const sec5=[[mellem(h),1,2,4],[foelelse(h),1,2,4],[aarsag(h),1,2,4]];
  if(p===0)sec5.push(BO(microQ,2,2,3));
  side(p===0?'l2_mq':null,`${n}e`,`Læs mellem linjerne: ${navn}`,'lfor',sec5,[[forudsig(h),3,3,3]]);
  /* 6 Læsestrategier */
  const [s1,t6]=STR[p%6],[s2]=STR[(p+1)%6],[s3]=STR[(p+2)%6];
  side(null,`${n}f`,`Læsestrategi: ${t6}`,'lfor',[[s1,1,2,5],[s2,1,2,4],[s3,1,2,4]],[[budskab((h+1)%2),3,3,3]]);
  /* 7 Hav det sjovt */
  const secs7=[[gaade,1,2,4],[findFejl,1,2,4],[findForkert,1,2,3],[laesOgGoer(),1,2,3]];
  side(null,`${n}g`,`Hav det sjovt: ${P7T[p]}`,'lfor',secs7);
  /* 8 Skriv selv og repetition */
  const [s3b]=STR[(p+3)%6];
  side(null,`${n}h`,`Skriv selv: ${P8T[p]}`,'lfor',[sk(p),[ordI(p),1,2,4],[mellem((h+1)%2),1,2,4],[s3b,1,2,4]],[[udtryk((h+1)%2),3,3,3]]);
});
TF.regHaefte(PB,PA,{sid:'laes',grade:2,old:'lg2',id:'lg2',prefix:'l2',title:'2. klasse',temaB:'Læs og forstå: tekster, ord og eventyr',temaA:'Avanceret læsning: bag linjerne, fagtekster og udtryk'});
TF.LH[2]={B:PB,A:PA};
})();

/* Tusindfryd: Dansk 2. klasse som hæfte i stil med Excel Grammar & Punctuation Year 2 (Basis og Avanceret).
   Fabrikken (opgavetyperne) ligger i 05f_a_dansklib.js. Her er 2.-klassens tekster, banker, nye opgavetyper og sider.
   10 dele á 8 sider: Tekst 1 · lær reglen · øv · Tekst 2 · øv mere · Ret fejlene · Hav det sjovt · Skriv selv.
   Teksterne og opgaverne er selvskrevne. */
(function(){
const TF=(typeof window!=="undefined"?window:globalThis).TF;
const OLD=TF.OLDL,DG=TF.DGEN,{pick,sample,shuffle,q,uniq}=TF;
/* ---------- Teksterne ---------- */
const TX=[
[{titel:'Første skoledag',s:['@Amina ^går i #skole i #dag.','%Hun ^har en ~ny #taske på #ryggen.','@Mads ^venter ved #døren.','%Han ^smiler til @Amina.','#Læreren ^kalder på #børnene.','#Klassen ^synger en ~glad #sang.']},
 {titel:'I klassen',s:['@Selma ^sidder ved et ~gult #bord.','%Hun ^tegner en ~stor #sol.','@Bjørn ^skriver %sit #navn på #papiret.','#Læreren ^deler #blyanter ud.','^Kan %du ^se #tavlen?','Hvor ~fin #tegningen ^er!']}],
[{titel:'Gyngen',s:['@Laura ^leger på #legepladsen.','%Hun ^gynger højt op i #luften.','^Vil %du ^gynge med %mig?','^Pas på #hovedet!','Hvor ~sjov #gyngen ^er!','@Rasmus ^løber hen til @Laura.']},
 {titel:'Rutsjebanen',s:['@Nanna ^klatrer op ad #stigen.','^Tør %du ^rutsje ned?','%Jeg ^tør godt!','@Nanna ^suser ned ad #rutsjebanen.','Hvor ~hurtig #rutsjebanen ^er!','^Skal %vi ^spille #bold?']}],
[{titel:'Katten Pelle',s:['@Ella ^har en ~grå #kat.','#Katten ^hedder @Pelle.','@Pelle ^elsker #fisk og #mælk.','%Den ^sover på en ~blød #pude.','@Pelle ^jager #mus om #natten.','@Ella ^kysser @Pelle på #hovedet.']},
 {titel:'Hos dyrlægen',s:['På #mandag ^kommer @Yusuf til #dyrlægen.','%Han ^har %sin ~lille #hund med.','#Hunden ^hedder @Bamse.','#Dyrlægen ^hedder @Hanne.','@Hanne ^lytter på #hjertet.','@Bamse ^får en ~sød #kiks.']}],
[{titel:'Hos købmanden',s:['@Signe og %hendes #far ^går ind i #butikken.','%De ^køber #æbler, #bananer og #brød.','#Brødet ^er ~varmt.','#Damen ^pakker #varerne i en #pose.','@Signe ^bærer ~tunge #poser.','%Hun ^får en ~sød #bolle.']},
 {titel:'På torvet',s:['På #torvet ^står en ~gammel #mand.','%Han ^sælger ~røde #jordbær.','@Karl ^køber et #kilo.','#Manden ^lægger #bærrene i en #kurv.','#Kurven ^er ~fuld af #bær.','@Karl ^smager på et ~sødt #bær.']}],
[{titel:'Regnvejr',s:['I #dag ^falder #regnen.','@Zainab ^tager %sin ~gule #regnfrakke på.','%Hun ^hopper i en ~stor #vandpyt.','#Gummistøvlerne ^bliver ~våde.','Over #byen ^står en ~flot #regnbue.','@Zainab ^drikker ~varm #kakao i #køkkenet.']},
 {titel:'Inde i stuen',s:['Inde i #stuen ^spiller #børnene #brætspil.','@Victor ^bygger et #tårn af #legoklodser.','@Maja ^tegner en ~lang #regnorm.','#Fodbolden ^ligger under #sofabordet.','%De ^spiser #boller med #ost.','#Mor ^bager ~lune #pandekager.']}],
[{titel:'Cirkus',s:['#Klovnen ^hopper ind i #manegen.','%Han ^spiller på en ~lille #tromme.','#Børnene ^griner højt.','@Oliver ^klapper og ^råber.','#Løven ^springer gennem en ~stor #ring.','@Nora ^synes, at #klovnen ^er ~sjov.']},
 {titel:'Efter cirkus',s:['I går ^var @Elias i #cirkus.','%Han ^så en #tryllekunstner.','#Kunstneren ^tog en ~hvid #kanin op af en #hat.','@Elias ^klappede højt.','#Klovnen ^faldt på #næsen.','Bagefter ^fik %de en ~stor #is.']}],
[{titel:'En tur i skoven',s:['I #skoven ^er #bladene ~gule og ~røde.','@Aksel ^finder en ~stor #svamp.','#Svampen ^er ~hvid og ~blød.','%Han ^ser et ~lille #egern.','#Egernet ^har en ~lang #hale.','#Luften ^er ~kold, men ~frisk.']},
 {titel:'Natten i skoven',s:['#Natten ^er ~mørk og ~rolig.','@Liva ^lytter til en ~gammel #ugle.','#Uglen ^er ~klog.','%Hendes ~lille #lygte ^lyser.','#Træerne ^er ~høje og ~sorte.','@Liva ^er ~modig.']}],
[{titel:'Fødselsdagen',s:['@Tobias ^fylder syv #år i #dag.','»%Jeg ^har ^fået en ~rød #cykel,« ^siger @Tobias.','»#Cyklen ^er ~flot,« ^siger %hans #ven @Omar.','#Mor ^har ^bagt en ~stor #kage.','#Gæsterne ^synger for @Tobias.','#Gæsterne ^spiser #kage og ^drikker #saft.']},
 {titel:'Gaverne',s:['@Clara ^giver @Tobias en ~lille #pakke.','»Tak, %den ^er ~fin,« ^siger @Tobias.','»^Vil %du ^lege med %mig?« ^spørger @Omar.','»Ja, %vi ^kan ^bygge en #hule,« ^svarer @Clara.','%De ^bygger #hulen af #puder.','@Tobias ^er ~glad for %sine #gaver.']}],
[{titel:'Hvalpene',s:['#Hunden ^hedder @Molly.','%Hun ^har ~hvide #poter og en ~våd #mund.','#Hvalpene ^bor hjemme i en ~stor #kurv.','@Esra ^hjælper #hunden med #maden.','#Hvalpene ^drikker #mælk af en ~lille #skål.','@Esra ^holder en ~lille #hvalp i %sin #hånd.']},
 {titel:'Hos mormor',s:['@Pil ^går hjem til %sin #mormor.','#Mormor ^har en ~hvid #kat.','#Katten ^sidder på en ~gul #stol.','@Pil ^får ~varm #mælk og et #stykke #kage.','#Mormor ^fortæller en ~sjov #historie.','%De ^griner begge to.']}],
[{titel:'På biblioteket',s:['@August ^låner en ~spændende #bog.','#Bøgerne ^står i ~lange #rækker.','#Bibliotekaren ^hedder @Mille.','%Hun ^finder en #bog om #katte.','@August ^sidder i en ~blød #sofa.','%Han ^læser en #historie om en ~modig #løve.']},
 {titel:'Sommerferien',s:['@Ali og %hans #familie ^rejser til #havet.','%De ^bader i den ~kolde #sø.','@Ali ^samler ~smukke #sten.','#Solen ^skinner på #sandet.','%Han ^bygger et #slot af #sand.','#Bølgerne ^tager #slottet.']}],
];
const PERSON={Amina:'f',Mads:'m',Selma:'f',Bjørn:'m',Laura:'f',Rasmus:'m',Nanna:'f',Ella:'f',Yusuf:'m',Hanne:'f',Signe:'f',Karl:'m',Zainab:'f',Victor:'m',Maja:'f',Oliver:'m',Nora:'f',Elias:'m',Aksel:'m',Liva:'f',Tobias:'m',Omar:'m',Clara:'f',Esra:'f',Pil:'f',August:'m',Mille:'f',Ali:'m'};
const COMP={legepladsen:'lege+pladsen',rutsjebanen:'rutsje+banen',dyrlægen:'dyr+lægen',jordbær:'jord+bær',regnfrakke:'regn+frakke',vandpyt:'vand+pyt',gummistøvlerne:'gummi+støvlerne',regnbue:'regn+bue',brætspil:'bræt+spil',legoklodser:'lego+klodser',regnorm:'regn+orm',fodbolden:'fod+bolden',sofabordet:'sofa+bordet',pandekager:'pande+kager',tryllekunstner:'trylle+kunstner',mormor:'mor+mor'};
const COMPTVIV=/^(bibliotekaren|familie|bagefter|hjemme|cirkus)$/i;
/* ---------- Ordbanker til 2. klasse ---------- */
const SAETT=[['Hunden løber efter bolden.','f'],['Mor laver mad.','f'],['Jeg har en rød cykel.','f'],['Solen skinner i dag.','f'],['Vi spiser is.','f'],['Katten sover i kurven.','f'],
['Hvor bor du?','s'],['Kan du cykle?','s'],['Hvad hedder din hund?','s'],['Hvem har min taske?','s'],['Vil du lege med?','s'],['Er det din bold?','s'],
['Hvor er det flot!','u'],['Sikke en stor hund!','u'],['Av, det gør ondt!','u'],['Hurra, jeg vandt!','u'],['Hvor er du sjov!','u'],['Hold da op, en stor fisk!','u'],
['Kom her!','b'],['Luk døren!','b'],['Giv mig bolden!','b'],['Vask dine hænder!','b'],['Sæt dig ned!','b'],['Hold dig fast!','b']];
const SPOERG=[['___ hedder du? – Jeg hedder Amina.','Hvad',['Hvem','Hvor','Hvornår']],['___ bor du? – Jeg bor i Aarhus.','Hvor',['Hvem','Hvad','Hvornår']],['___ er din bedste ven? – Det er Mads.','Hvem',['Hvor','Hvornår','Hvorfor']],['___ kommer bussen? – Klokken otte.','Hvornår',['Hvor','Hvem','Hvad']],['___ er du glad? – Fordi jeg har fødselsdag.','Hvorfor',['Hvornår','Hvor','Hvem']],['___ har du i tasken? – En madpakke.','Hvad',['Hvem','Hvor','Hvorfor']],['___ har malet billedet? – Det har Signe.','Hvem',['Hvor','Hvornår','Hvad']],['___ ligger skolen? – Ved siden af kirken.','Hvor',['Hvem','Hvad','Hvornår']],['___ græder du? – Fordi jeg slog mit knæ.','Hvorfor',['Hvem','Hvor','Hvad']],['___ starter filmen? – Om en time.','Hvornår',['Hvor','Hvem','Hvorfor']],['___ skal vi spise? – Pasta.','Hvad',['Hvem','Hvor','Hvorfor']],['___ laver man en snemand? – Man ruller kugler af sne.','Hvordan',['Hvem','Hvornår','Hvorfor']]];
const GAADE=[['Den er gul og sur.','en citron',['en banan','et æble','en appelsin']],['Den er grå og stor og har en lang snabel.','en elefant',['en mus','en hval','en hest']],['Den er hvid og kold og falder fra himlen.','sne',['regn','sand','mel']],['Den er rød og rund og vokser på et træ.','et æble',['en tomat','en citron','en banan']],['Den er blød og varm og siger mjav.','en kat',['en hund','en kanin','en ko']],['Den er lille og stribet og siger bzzz.','en bi',['en kat','en hest','en mus']],['Den er høj og plettet og har en lang hals.','en giraf',['en hest','en ko','en ged']],['Den er kold og sød og smelter i solen.','en is',['en kage','en bolle','et æble']],['Den er sort og hvid og kan ikke flyve.','en pingvin',['en ørn','en ugle','en svane']],['Den er lille og grå og elsker ost.','en mus',['en kat','en elefant','en hest']],['Den har fire ben og siger muh.','en ko',['en gris','en hund','en kat']],['Den er grøn og hopper og siger kvæk.','en frø',['en slange','en fisk','en hest']]];
const STUMT=[['🐶','Vores ___ gør højt.','hund',['hunn','hunt','hunnd']],['👄','Åbn din ___.','mund',['munn','munt','munnd']],['🧊','Isen er ___.','kold',['kol','kolt','koll']],['🦷','Jeg har tabt en ___.','tand',['tan','tant','tann']],['💧','Jeg drikker et glas ___.','vand',['van','vant','vann']],['🏖️','Vi leger i ___.','sand',['san','sant','sann']],['💍','Ringen er af ___.','guld',['gul','gulld','guldd']],['✋','Jeg har fem fingre på min ___.','hånd',['hån','hånnd','hont']],
['🐋','En ___ er et stort dyr i havet.','hval',['val','vall','hwal']],['🐕','En ___ er en lille hund.','hvalp',['valp','hvallp','valb']],['⚪','Sneen er ___.','hvid',['hvit','vit','hwid']],['🐝','En ___ kan stikke.','hvep',['vep','hwep','hvepp']],['😴','Jeg skal ___ mig lidt.','hvile',['vile','hwile','hvilee']],
['🏠','Vi går ___ efter skole.','hjem',['jem','hjemm','jemm']],['❤️','Mit ___ banker hurtigt.','hjerte',['jerte','hjærte','hjerde']],['🛞','Cyklen har et ___.','hjul',['jul','hjuul','jull']],['⛑️','Jeg har en ___ på, når jeg cykler.','hjelm',['jelm','hjellm','hjælm']],['🧠','Man tænker med sin ___.','hjerne',['jerne','hjærne','hjerrne']]];
const DOBK=[['🐱','To ___ sover på sofaen.','katte',['kate','kattee','kaate']],['☕','Jeg har to ___.','kopper',['koper','koppere','kobber']],['🧦','Mine ___ er hullede.','sokker',['soker','sokere','sokkr']],['🥁','Han slår på en ___.','tromme',['trome','trommee','tromm']],['🍞','Jeg spiser en ___ med ost.','bolle',['bole','bollee','bolee']],['🌞','Om ___ er det varmt.','sommeren',['someren','sommren','sommerren']],['💦','Anden svømmer i ___.','dammen',['damen','damm','dammmen']],['🚌','Vi tager ___ til skole.','bussen',['busen','busseen','bussn']],['🍽️','Maden ligger på en ___.','tallerken',['talerken','tallerkn','tallerkenn']],['🪜','Vi går op ad en ___.','trappe',['trape','trappee','trapppe']],['📦','Legetøjet ligger i en ___.','kasse',['kase','kassee','kaasse']],['👓','Far tager sine ___ på.','briller',['briler','brilller','brillar']]];
const IG=[['farlig','Det er ___ at løbe ud på vejen.'],['dejlig','Sikke en ___ dag!'],['hurtig','Geparden er meget ___.'],['venlig','Naboen er sød og ___.'],['modig','Ridderen var ___ og kæmpede mod dragen.'],['tørstig','Efter løbeturen var jeg ___.'],['rolig','Vær ___, hunden bider ikke.'],['heldig','Du var ___ at vinde.'],['kedelig','Filmen var lang og ___.'],['flittig','Myren er ___ og arbejder hele dagen.']];
const LISTE=[['Amina har','æbler pærer bananer blommer druer','i sin taske'],['I zoo så vi','løver aber elefanter zebraer giraffer',''],['I skoven bor der','ræve harer egern ugler hjorte',''],['Til festen fik vi','saft kage boller is slik',''],['Mads pakker','sko sokker bukser trøjer huer','i kufferten'],['I haven vokser der','roser tulipaner solsikker gulerødder kartofler',''],['Min lillebror kan lide','biler tog dinosaurer fodbold pandekager','']];
const SAMLE=[['får','flok',1],['fugle','flok',1],['spillere','hold',1],['elever','klasse',1],['blomster','buket',1],['sko','par',1],['fisk','stime',2],['bier','sværm',2],['køer','hjord',2],['bananer','klase',2],['træer','skov',2],['ulve','flok',2],['blade','bunke',2],['hvalpe','kuld',3],['killinger','kuld',3],['musikere','orkester',3],['nøgler','bundt',3],['druer','klase',3]];
const SKRIV=[
 {p:'Skriv om din første skoledag. Hvad lavede du?',b:['Hver sætning starter med stort bogstav.','Hver sætning slutter med punktum.'],a:['Jeg har skrevet mindst ét navn med stort bogstav.','Mine sætninger starter ikke alle med det samme ord.']},
 {p:'Du er på legepladsen. Skriv, hvad du siger til en ven.',b:['Jeg har skrevet mindst ét spørgsmål med spørgsmålstegn.','Jeg har skrevet mindst ét udråb med udråbstegn.'],a:['Jeg har brugt både punktum, spørgsmålstegn og udråbstegn.','Jeg har skrevet en befaling, fx »Kom og leg med!«']},
 {p:'Skriv om et kæledyr, du kender eller drømmer om. Hvad hedder det?',b:['Dyrets navn har stort bogstav.','Jeg har skrevet en ugedag med lille bogstav.'],a:['Jeg har brugt mindst tre forskellige navneord.','Jeg har brugt både et egennavn og et fællesnavn.']},
 {p:'Skriv om en tur til købmanden. Hvad køber du?',b:['Jeg har skrevet mindst to ting i flertal.','Jeg har tjekket en og et foran mine navneord.'],a:['Jeg har brugt mindst ét ord i bestemt form, fx brødet.','Jeg har skrevet en opremsning med komma, fx æbler, pærer og bananer.']},
 {p:'Skriv om en regnvejrsdag. Brug sammensatte ord, fx regnfrakke og vandpyt.',b:['Jeg har brugt mindst to sammensatte ord.','Mine sammensatte ord er skrevet i ét ord.'],a:['Jeg har brugt en samlebetegnelse, fx tøj eller legetøj.','Jeg har skrevet en sætning med og, men eller fordi.']},
 {p:'Skriv om en dag i cirkus. Skriv i datid.',b:['Mine udsagnsord står i datid, fx så og legede.','Hver sætning har et udsagnsord.'],a:['Jeg har brugt mindst tre udsagnsord, der skifter vokal, fx fik, sprang og tog.','Jeg har skrevet en sætning med fordi.']},
 {p:'Beskriv en tur i skoven. Hvordan ser der ud?',b:['Jeg har brugt mindst tre tillægsord.','Jeg har tjekket endelserne, fx en stor sten og et stort træ.'],a:['Jeg har brugt et tillægsord i gradbøjning, fx højere eller højest.','Jeg har brugt et par modsatte ord, fx lys og mørk.']},
 {p:'Skriv om din fødselsdag. Hvem kom, og hvad fik du?',b:['Jeg har brugt han, hun eller de i stedet for navnene.','Jeg har ikke skrevet det samme navn i hver sætning.'],a:['Jeg har brugt både han og ham, eller hun og hende.','Jeg har skrevet, hvad nogen sagde, mellem » og «.']},
 {p:'Skriv en lille samtale mellem to dyr.',b:['Det, dyrene siger, står mellem » og «.','Jeg har brugt et sige-ord, fx sagde eller spurgte.'],a:['Jeg har brugt mindst tre forskellige sige-ord.','Jeg har skrevet en opremsning med komma.']},
 {p:'Skriv om en sommerferie. Hvad så og lavede du?',b:['Jeg har læst teksten igennem og tjekket stavningen.','Jeg har tjekket ord med stumme bogstaver, fx hvid og hjem.'],a:['Jeg har tjekket dobbelte konsonanter, fx sommer og sidder.','Jeg har brugt mindst ét navneord, ét udsagnsord og ét tillægsord, som jeg kan pege på.']},
];
const G=TF.DLIB({TX,PERSON,COMP,COMPTVIV,SKRIV,banks:{SAETT,SPOERG,GAADE,STUMT,DOBK,IG,LISTE,SAMLE}});
const {MK,parse,join,SS,TXS,HARQ,UMRK,NAVNE,reading,KN,er,brugbar,tryk,trykSammen,trykReplik,KLN,klasse,GRUND,hvorforStort,retTegn,subjVerb,hvemHvad,helSaetning,helS,raekke,hulOrd,TYPN,saetType,TEGNN,slutTegn,spoergeord,spoergsmaal,faelEgen,ugedage,gaade,NOUNS,enEt,navneTabel,dyrFlertal,emojiSammen,sammenDel,samle,stedSkift,ejeSted,erstat,tillForm,beskriv,VERBS,verbForm,datid,nutidDatid,emojiVerb,replik,sigeord,hvemSiger,komma,kommaMC,boble,stavFejl,staveVal,retFejl,fStav,fArtikel,fNavne,fPron,fAdj,fVerb,fSammen,stumt,dobKons,igLig,taleS,udtrykS,mc,cnt,mk,cap,lc}=G;
/* ---------- Egne opgavetyper til 2. klasse ---------- */
/* Skriv selv: 12 ord i Basis, 25 i Avanceret */
const skriv=d=>mk('skriv',L=>{const s=SKRIV[d],av=L>=3;
  return {kind:'skriv',prompt:`<b>Skriv selv.</b> ${s.p}`,answer:'(skriv selv)',min:av?25:12,checks:[...s.b,...(av?s.a:[]),'Jeg har læst min tekst højt for mig selv.'],
    hint:av?'Skriv mindst 25 ord. Gå tjeklisten igennem til sidst.':'Skriv mindst 12 ord. Gå tjeklisten igennem til sidst.',explain:''}});
/* Ret fejlene: nye fejlformer, der passer til 2.-klassens tekster */
const NF2={poser:'pose',æbler:'æble',bananer:'banan',blyanter:'blyante',børnene:'barnene',bøgerne:'bøgene',bladene:'blader',poter:'pote',hvalpe:'hvalper',rækker:'række',katte:'katter',puder:'pude',gaver:'gave',træerne:'træene',varerne:'varene',gæsterne:'gæstene',bølgerne:'bølgene',boller:'bollere',bærrene:'bærene',gummistøvlerne:'gummistøvlene',legoklodser:'legoklodse',pandekager:'pandekage',sten:'stene',jordbær:'jordbærer',bær:'bærer'};
const fNavne2=t=>{if(t.k!=='n')return null;const r=NF2[lc(t.w)]||fNavne(t);return r&&/^[A-ZÆØÅ]/.test(t.w)?cap(r):r};
const AF2={lille:'små',små:'lille',gamle:'gammel',gammel:'gamle',flot:'flotte',grå:null,spændende:null};
const fAdj2=t=>{if(t.k!=='t')return null;const w=lc(t.w);return w in AF2?AF2[w]:fAdj(t)};
/* Hører ikke med / samlebetegnelse */
const KAT={frugt:['æble','pære','banan','appelsin','jordbær','blomme'],dyr:['hest','ko','gris','kat','hund','mus','får'],tøj:['trøje','bukser','sko','hue','sokker','jakke','kjole'],køretøjer:['bil','cykel','tog','bus','båd','fly'],farver:['rød','blå','gul','grøn','sort','hvid'],møbler:['stol','bord','seng','sofa','skab'],kropsdele:['hånd','fod','næse','øre','mund','arm'],legetøj:['bold','dukke','bamse','klodser','puslespil'],madvarer:['brød','ost','mælk','smør','æg'],skolesager:['blyant','lineal','saks','viskelæder','tavle'],vejr:['regn','sne','sol','vind','torden'],grøntsager:['gulerod','agurk','kartoffel','løg','broccoli']};
const KK=Object.keys(KAT);
const udenfor=mk('udenfor',L=>{const [a,b]=sample(KK,2),it=sample(KAT[a],3),x=pick(KAT[b]);
  return mc('Hvilket ord hører <b>ikke</b> med sammen med de andre?',x,it,L===1?3:4,{hint:'Find de ord, der hører sammen. Hvilket ord passer ikke ind?'})});
const kategori=mk('kategori',L=>{const a=pick(KK),it=sample(KAT[a],3);
  const p=`Hvad er samlebetegnelsen for <b>${it.join(', ')}</b>?`,h='Find ét ord, der passer på alle tingene. Hvad er de alle sammen?';
  return L>=3?q.text(p+' Skriv ordet.',a,{hint:h}):mc(p,a,KK.filter(x=>x!==a),cnt(L),{hint:h})});
/* Og, men og fordi */
const BI=[['Mor bager en kage, ___ far laver kaffe.','og'],['Vi tegner et hus, ___ vi maler det rødt.','og'],['Ida har en bold, ___ Mads har en cykel.','og'],['Jeg tager sko på, ___ jeg går ud.','og'],
['Jeg vil gerne lege ude, ___ det regner.','men'],['Sara er lille, ___ hun er meget stærk.','men'],['Vi ville gå en tur, ___ det var for koldt.','men'],['Ali kan lide is, ___ han kan ikke lide kage.','men'],
['Ali smiler, ___ han har fået en gave.','fordi'],['Mira tager en jakke på, ___ det er koldt.','fordi'],['Vi går hjem, ___ det begynder at regne.','fordi'],['Ella græder, ___ hun har slået sit knæ.','fordi'],['Mads er træt, ___ han er stået tidligt op.','fordi']];
const bindeord=mk('bindeord',L=>{const it=L===1?BI.filter(x=>x[1]!=='fordi'):BI,[s,a]=pick(it),p=`Hvilket ord passer bedst? <i>${s.replace('___','<span class="gap">?</span>')}</i>`,
  h='Og lægger to ting sammen. Men viser, at noget går imod. Fordi giver en grund.';
  return L>=3?q.text(p.replace('passer bedst?','passer bedst? Skriv det.'),a,{hint:'Lægger sætningen to ting sammen, viser den noget, der går imod, eller giver den en grund? Læs begge dele af sætningen.'}):mc(p,a,['og','men','fordi'],L===1?2:3,{hint:h})});
/* Datid i Avanceret: uden førnutid */
const datidSkriv=mk('datidSkriv',L=>{const v=pick(VERBS),n=pick(['Mira','Noah','Ida','Malik','Sofie','Emil']);
  return q.text(`Skriv udsagnsordet i datid. <i>I går <span class="gap">?</span> ${n} ${v.c}.</i> (at ${v.inf})`,v.da,{hint:'Det skete i går. Nogle udsagnsord skifter vokal, andre får -ede eller -te til sidst.'})});
const tidsSkift=mk('tidsSkift',L=>{const irr=VERBS.filter(x=>x.irr),v=pick(irr),n=pick(['Mira','Noah','Ida','Malik','Sofie','Emil']),ov=sample(VERBS.filter(x=>x!==v&&x.nu!==v.nu),3);
  const ret=`${n} ${v.da} ${v.c}.`,wr=ov.map(x=>`${n} ${x.nu} ${x.c}.`);
  return mc('Hvilken sætning står i datid?',ret,wr,4,{hint:'Datid er det, der skete før. Se på udsagnsordet i hver sætning.'})});
/* Alfabetisk orden: hele rækken */
const ALFG=[['bil','bog','bus','båd'],['kat','ko','kage','kop'],['sol','sko','ske','sok'],['hest','hat','hus','hund'],['mus','mor','måne','mund'],['tog','tand','tiger','tromme'],['abe','bil','dyr','fisk'],['gris','hest','is','kat'],['ost','pil','ræv','sol'],['and','bi','kat','nål','ske']];
const srt=a=>[...a].sort((x,y)=>x.localeCompare(y,'da'));
const alfRaekke=mk('alfRaekke',L=>{const g=pick(L===1?ALFG.slice(6):L===2?ALFG.slice(0,6):ALFG),ws=sample(g,L===1?3:4),right=srt(ws).join(', ');
  const wr=uniq([...Array(14)].map(()=>shuffle(ws).join(', '))).filter(x=>x!==right).slice(0,3);
  return mc('Hvilken række står i alfabetisk orden?',right,wr,wr.length+1,{hint:'Se på det første bogstav i hvert ord. Er de ens, så se på det næste bogstav.'})});
/* Modsatte ord og ord, der ligner hinanden (Avanceret) */
const MODS=[['varm','kold'],['våd','tør'],['tung','let'],['lang','kort'],['tyk','tynd'],['blød','hård'],['mørk','lys'],['ung','gammel'],['fuld','tom'],['høj','lav'],['åben','lukket'],['hurtig','langsom'],['glad','trist'],['stærk','svag'],['sød','sur']];
const modsatSkriv=mk('modsatSkriv',L=>{const p=pick(MODS),sw=Math.random()<.5,[a,b]=sw?p:[p[1],p[0]];
  return q.text(`Skriv det modsatte af <b>${a}</b>.`,b,{hint:'Tænk på det ord, der betyder det helt andet. Hvad er det modsatte?'})});
const SYNA=[['glad','munter',['trist','sur','træt']],['smuk','flot',['grim','kedelig','dum']],['hurtig','rask',['langsom','doven','tung']],['stor','kæmpe',['lille','tynd','kort']],['sjov','morsom',['sur','kedelig','farlig']],['kigge','se',['høre','sove','løbe']],['snakke','tale',['tie','spise','sove']],['begynde','starte',['slutte','stoppe','hvile']],['hoppe','springe',['sidde','ligge','stå']],['bange','ræd',['modig','vred','glad']],['lille','bitte',['stor','kæmpe','tyk']],['dejlig','god',['dårlig','farlig','sur']]];
const synAv=mk('synAv',L=>{const [a,b,w]=pick(SYNA);return mc(`Hvilket ord betyder næsten det samme som <b>${a}</b>?`,b,w,4,{hint:'Tænk på et ord, du kan bruge i stedet for. Sætningen skal betyde det samme.'})});
/* Stumme bogstaver: tre bogstavgrupper */
const stumtF=(nm,re,h)=>mk(nm,L=>{const [e,s,a,w]=pick(STUMT.filter(x=>re.test(x[2]))),vis=`<div class="emo">${e}</div>`,p=`<i>${s.replace('___','<span class="gap">?</span>')}</i>`;
  return L>=3?q.text(`Skriv ordet, der mangler. ${p}`,a,{visual:vis,hint:h}):mc(`Hvilket ord er stavet rigtigt? ${p}`,a,w,L===1?2:4,{visual:vis,hint:h})});
const stumtD=stumtF('stumtD',/d$/,'Der står et d til sidst i ordet, som man ikke kan høre.');
const stumtHv=stumtF('stumtHv',/^hv/,'Ordet starter med hv. Man hører kun v-lyden.');
const stumtHj=stumtF('stumtHj',/^hj/,'Ordet starter med hj. Man hører kun j-lyden.');
const {PB,PA,side,NT,BO,D,Tt,U,sk}=TF.dHaefte('d2',skriv);
const dl=OLD;
/* Del 1: Sætninger · Skolen */
side(null,'s1','Tekst 1: Første skoledag','dgram',[[hvorforStort(Tt(0,0)),1,2,3],[tryk('e',Tt(0,0)),1,2,3],[retTegn(Tt(0,0)),1,1,3],[hvemHvad(Tt(0,0)),1,2,3]],[[klasse(Tt(0,0)),3,3,4]]);
side(null,'s2','Hvad er en sætning?','dgram',[[helS,1,2,4],[hvemHvad(D(0)),1,2,4],[raekke(),1,1,4],[retTegn(D(0)),1,1,3]],[[hulOrd(D(0)),3,3,4]]);
side(null,'s3','Sæt ordene i rækkefølge','dgram',[[raekke(),1,2,5],[helS,1,2,4],[hvemHvad(),2,2,4],[retTegn(),1,2,3]],[[bindeord,3,3,4]]);
side(null,'s4','Tekst 2: I klassen','dgram',[[hvorforStort(Tt(0,1)),1,2,3],[tryk('e',Tt(0,1)),1,2,3],[hvemHvad(Tt(0,1)),1,2,3],[retTegn(Tt(0,1)),1,2,3]],[[klasse(Tt(0,1)),3,3,4]]);
side('d2_sb','s5','Stort bogstav og punktum','dgram',[[retTegn(),1,2,4],[hvorforStort(D(0)),1,2,4],BO(DG.stortBog,1,2,4),[helS,2,2,4]],[[klasse(D(0)),3,3,4],[faelEgen(D(0)),3,3,3]]);
side(null,'s6','Ret fejlene','dstav',[[retTegn(),2,2,4],[retFejl('stav',fStav,D(0)),1,1,3],[helS,1,2,4],[hvemHvad(),1,2,4]],[[retFejl('artikel',fArtikel,U(0)),3,3,3]]);
side(null,'s7','Hav det sjovt: Mangler der et ord?','dgram',[[hulOrd(D(0)),1,2,5],[raekke(),2,2,4],[helS,1,2,4],[hvorforStort(),1,2,4]],[[staveVal(D(0)),3,3,3]]);
side(null,'s8','Skriv selv: Min skoledag','dgram',[sk(0),[retTegn(),1,2,3],[hvemHvad(),2,2,4],[raekke(),1,2,4],[hulOrd(U(0)),1,2,4]],[[klasse(U(0)),3,3,4]]);
/* Del 2: Sætningstyper · Legepladsen */
side(null,'t1','Tekst 1: Gyngen','dgram',[[slutTegn(Tt(1,0)),1,2,4],[retTegn(Tt(1,0)),1,2,3],[saetType,1,2,4],[hvorforStort(Tt(1,0)),1,2,3]],[[tryk('u',Tt(1,0)),3,3,3]]);
side('d2_te','t2','Punktum, spørgsmålstegn og udråbstegn','dgram',[BO(dl.d_te.gen,1,2,4),[slutTegn(),1,2,5],[saetType,1,2,4],[spoergeord,1,2,4]],[[spoergsmaal(),3,3,3]]);
side(null,'t3','Lav et spørgsmål','dgram',[[spoergsmaal(),1,2,4],[spoergeord,1,2,4],[slutTegn(),2,2,4],[retTegn(D(1)),1,2,3]],[[hulOrd(D(1)),3,3,3]]);
side(null,'t4','Tekst 2: Rutsjebanen','dgram',[[slutTegn(Tt(1,1)),1,2,4],[retTegn(Tt(1,1)),1,2,3],[saetType,2,2,4],[hvorforStort(Tt(1,1)),1,2,3]],[[spoergsmaal(D(1)),3,3,3]]);
side(null,'t5','Spørgeord','dgram',[[spoergeord,1,2,5],[spoergsmaal(),1,2,4],[saetType,2,2,4],[hulOrd(D(1)),1,2,3]],[[klasse(D(1)),3,3,3]]);
side(null,'t6','Ret fejlene','dstav',[[retTegn(U(1)),2,2,4],[retFejl('stav',fStav,U(1)),1,1,3],[slutTegn(),2,2,4],[saetType,1,2,4]],[[retFejl('artikel',fArtikel,U(1)),3,3,3]]);
side(null,'t7','Hav det sjovt: Gæt hvad det er','dord',[[gaade,1,2,5],[spoergeord,1,2,4],[raekke(D(1)),1,2,4]],[[udenfor,3,3,4]]);
side(null,'t8','Skriv selv: Hvad siger du på legepladsen?','dgram',[sk(1),[retTegn(),1,2,3],[saetType,1,2,4],[spoergeord,1,2,4],[slutTegn(),2,2,4]],[[hulOrd(U(1)),3,3,4]]);
/* Del 3: Navneord og navne · Kæledyr */
side(null,'n1','Tekst 1: Katten Pelle','dgram',[[tryk('n',Tt(2,0)),1,2,3],[tryk('e',Tt(2,0)),1,2,3],[faelEgen(Tt(2,0)),1,2,2],[hvorforStort(Tt(2,0)),1,2,3],[tryk('f',Tt(2,0)),1,2,2]],[[klasse(Tt(2,0)),3,3,3]]);
side(null,'n2','Fællesnavne og egennavne','dgram',[[faelEgen(D(2)),1,2,5],BO(DG.stortBog,1,2,4),[tryk('f',D(2)),1,2,3],[ugedage,1,1,4]],[[klasse(D(2)),3,3,4]]);
side('d2_ok','n3','Navneord, udsagnsord og tillægsord','dgram',[BO(dl.d_ok.gen,1,2,5),[klasse(D(2)),1,2,4],[tryk('n',D(2)),1,2,3],[tryk('t',D(2)),1,2,3]],[[tryk('u',D(2)),3,3,3],[hulOrd(D(2)),3,3,3]]);
side(null,'n4','Tekst 2: Hos dyrlægen','dgram',[[tryk('n',Tt(2,1)),1,2,3],[tryk('f',Tt(2,1)),1,2,3],[faelEgen(Tt(2,1)),1,2,3],[hulOrd(Tt(2,1)),1,2,3]],[[klasse(Tt(2,1)),3,3,4]]);
side('d2_fo','n5','Find ordklassen','dgram',[BO(DG.findOrdklasse,1,2,5),[klasse(U(2)),1,2,4],[tryk('n',U(2)),1,2,3],[hulOrd(D(2)),1,2,4]],[[tryk('u',U(2)),3,3,3]]);
side(null,'n6','Ret fejlene','dgram',[[retTegn(D(2)),2,2,4],[retFejl('stav',fStav,D(2)),1,1,3],[ugedage,2,2,4],BO(DG.stortBog,2,2,4)],[[hvorforStort(D(2)),3,3,4],[retFejl('artikel',fArtikel,U(2)),3,3,3]]);
side(null,'n7','Hav det sjovt: Dyregåder','dord',[[gaade,1,2,5],[faelEgen(),1,2,4],[tryk('n',D(2)),2,2,3],[ugedage,1,2,4]],[[udenfor,3,3,4]]);
side(null,'n8','Skriv selv: Mit kæledyr','dgram',[sk(2),[tryk('e',U(2)),1,2,3],[ugedage,1,2,4],[klasse(U(2)),1,2,4],[faelEgen(),1,2,4]],[[hulOrd(U(2)),3,3,4]]);
/* Del 4: En, et, ental, flertal og bestemt form · Købmanden */
side(null,'f1','Tekst 1: Hos købmanden','dgram',[[tryk('n',Tt(3,0)),1,2,3],[enEt,1,2,4],[dl.d_fl.gen,1,2,4],[hulOrd(Tt(3,0)),1,2,3]],[[retFejl('artikel',fArtikel,Tt(3,0)),3,3,3]]);
side(null,'f2','En eller et','dgram',[[enEt,1,2,5],BO(DG.bestemt,1,2,4),[retFejl('artikel',fArtikel,U(3)),1,1,3],[tryk('n',D(3)),1,2,3]],[[hulOrd(D(3)),3,3,3]]);
side('d2_fl','f3','Ental og flertal','dgram',[[dl.d_fl.gen,1,2,5],[navneTabel,1,2,4],[enEt,2,2,4],[dyrFlertal,1,2,3]],[[tryk('n',D(3)),3,3,3]]);
side(null,'f4','Tekst 2: På torvet','dgram',[[tryk('n',Tt(3,1)),1,2,3],[DG.bestemt,1,2,4],[dl.d_fl.gen,1,2,4],[hulOrd(Tt(3,1)),1,2,3]],[[retFejl('navne',fNavne2,Tt(3,1)),3,3,3]]);
side('d2_be','f5','Bestemt form','dgram',[[DG.bestemt,1,2,5],[navneTabel,1,2,5],[dl.d_fl.gen,2,2,4]],[[hulOrd(D(3)),3,3,3],[udenfor,3,3,3]]);
side(null,'f6','Ret fejlene','dgram',[[retFejl('navne',fNavne2,D(3)),1,2,3],[retFejl('artikel',fArtikel,U(3)),1,2,3],[navneTabel,2,2,4],[enEt,1,1,4]],[[tryk('n',U(3)),3,3,3]]);
side(null,'f7','Hav det sjovt: Mange dyr','dgram',[[dyrFlertal,1,2,5],[dl.d_fl.gen,1,2,4],[navneTabel,1,2,4],[enEt,1,2,4]],[[udenfor,3,3,4]]);
side(null,'f8','Skriv selv: En tur til købmanden','dgram',[sk(3),[navneTabel,1,2,4],[enEt,1,2,4],[dl.d_fl.gen,1,2,4],BO(DG.bestemt,2,2,4)],[[kommaMC,3,3,4]]);
/* Del 5: Sammensatte ord og samlebetegnelser · Regnvejr */
side(null,'o1','Tekst 1: Regnvejr','dord',[[trykSammen(Tt(4,0)),1,2,3],[samle,1,2,4],[sammenDel,1,2,4],[hulOrd(Tt(4,0)),1,2,3]],[[retFejl('sammen',fSammen,Tt(4,0)),3,3,3]]);
side('d2_sa','o2','Sammensatte ord','dord',[[dl.d_sa.gen,1,2,5],[sammenDel,1,2,4],[emojiSammen,1,2,4],[trykSammen(U(4)),1,2,3]],[[kategori,3,3,3]]);
side(null,'o3','Samlebetegnelser','dord',[[kategori,1,2,5],[samle,1,2,4],[udenfor,1,2,3],[trykSammen(D(4)),1,1,3]]);
side(null,'o4','Tekst 2: Inde i stuen','dord',[[trykSammen(Tt(4,1)),1,2,3],[samle,1,2,4],[sammenDel,1,2,4],[hulOrd(Tt(4,1)),1,2,3]],[[retFejl('sammen',fSammen,Tt(4,1)),3,3,3]]);
side(null,'o5','Hvad hører sammen?','dord',[[udenfor,1,2,5],[kategori,1,2,4],[dl.d_sa.gen,1,2,4],[tryk('n',D(4)),1,2,3]],[[bindeord,3,3,4]]);
side(null,'o6','Ret fejlene','dstav',[[retFejl('sammen',fSammen,U(4)),1,2,3],[retFejl('stav',fStav,D(4)),1,1,3],[dl.d_sa.gen,2,2,4],[samle,1,2,4]],[[udenfor,3,3,3]]);
side(null,'o7','Hav det sjovt: Billedord','dord',[[emojiSammen,1,2,6],[samle,1,2,4],[sammenDel,2,2,4]],[[kategori,3,3,4]]);
side(null,'o8','Skriv selv: En regnvejrsdag','dord',[sk(4),[emojiSammen,1,2,4],[samle,1,2,4],[kategori,1,2,4],[trykSammen(),1,2,3]],[[bindeord,3,3,4]]);
/* Del 6: Udsagnsord, nutid og datid · Cirkus */
side(null,'v1','Tekst 1: Cirkus','dgram',[[tryk('u',Tt(5,0)),1,2,3],BO(nutidDatid,1,2,4),BO(verbForm,1,2,4),[hulOrd(Tt(5,0)),1,2,3],[klasse(Tt(5,0)),1,2,3]],[[datidSkriv,3,3,4]]);
side(null,'v2','Hvad gør de?','dgram',[[tryk('u',U(5)),1,2,3],BO(verbForm,1,2,5),[klasse(U(5)),1,2,4],[emojiVerb,1,1,4]],[[datidSkriv,3,3,3],[tidsSkift,3,3,3]]);
side('d2_da','v3','Nutid og datid','dgram',[[datid,1,2,5],BO(nutidDatid,1,2,4),BO(verbForm,1,2,4)],[[datidSkriv,3,3,4],[tidsSkift,3,3,4]]);
side(null,'v4','Tekst 2: Efter cirkus','dgram',[[tryk('u',Tt(5,1)),1,2,3],BO(nutidDatid,1,2,4),[hulOrd(Tt(5,1)),1,2,3],BO(verbForm,1,2,4)],[[datidSkriv,3,3,4],[retFejl('verb',fVerb,Tt(5,1)),3,3,3]]);
side(null,'v5','Udsagnsord, der skifter vokal','dgram',[BO(verbForm,2,2,5),[datid,2,2,4],[emojiVerb,1,2,4]],[[datidSkriv,3,3,5],[tidsSkift,3,3,4]]);
side(null,'v6','Ret fejlene','dgram',[[retFejl('verb',fVerb,D(5)),1,2,3],[datid,1,2,4],BO(verbForm,1,2,4),[retFejl('stav',fStav,D(5)),1,1,3]],[[datidSkriv,3,3,3]]);
side(null,'v7','Hav det sjovt: Pantomime','dgram',[[emojiVerb,1,2,6],[tryk('u',D(5)),1,2,3],BO(nutidDatid,1,2,4)],[[datidSkriv,3,3,4],[tidsSkift,3,3,3]]);
side(null,'v8','Skriv selv: En dag i cirkus','dgram',[sk(5),[datid,1,2,4],BO(verbForm,1,2,4),[retFejl('verb',fVerb,U(5)),1,2,3],[emojiVerb,1,2,3]],[[datidSkriv,3,3,4]]);
/* Del 7: Tillægsord, modsatte ord og ord, der ligner hinanden · Skoven */
side(null,'a1','Tekst 1: En tur i skoven','dgram',[[tryk('t',Tt(6,0)),1,2,3],[tillForm,1,2,4],[hulOrd(Tt(6,0)),1,2,3],[klasse(Tt(6,0)),2,2,3]],[[retFejl('adj',fAdj2,Tt(6,0)),3,3,3]]);
side('d2_mo','a2','Modsatte ord','dord',[BO(dl.d_mo.gen,1,2,6),[beskriv,1,2,4],[tryk('t',D(6)),1,2,3],[klasse(D(6)),2,2,3]],[[modsatSkriv,3,3,4]]);
side('d2_tl','a3','Stor, stort og store','dgram',[[tillForm,1,2,5],[retFejl('adj',fAdj2,D(6)),1,1,3],[beskriv,1,2,4],BO(DG.tillaeg,1,2,4)],[[tryk('t',U(6)),3,3,3]]);
side(null,'a4','Tekst 2: Natten i skoven','dgram',[[tryk('t',Tt(6,1)),1,2,3],[tillForm,1,2,4],[hulOrd(Tt(6,1)),1,2,3],[klasse(Tt(6,1)),2,2,3]],[[retFejl('adj',fAdj2,Tt(6,1)),3,3,3]]);
side('d2_gr','a5','Større og størst','dgram',[[dl.d_gr.gen,1,2,5],BO(dl.d_mo.gen,1,2,4),[tillForm,2,2,4]],[[beskriv,3,3,4],[retFejl('adj',fAdj2,D(6)),3,3,3]]);
side(null,'a6','Ret fejlene','dgram',[[retFejl('adj',fAdj2,U(6)),1,2,3],[dl.d_gr.gen,2,2,4],[tillForm,1,2,4],[retFejl('stav',fStav,D(6)),1,1,3]],[[modsatSkriv,3,3,3]]);
side('d2_sy','a7','Hav det sjovt: Ord, der ligner hinanden','dord',[BO(dl.d_sy.gen,1,2,6),[gaade,1,2,5],[beskriv,1,2,4]],[[synAv,3,3,5],[modsatSkriv,3,3,3]]);
side(null,'a8','Skriv selv: En tur i skoven','dgram',[sk(6),[tillForm,1,2,4],[dl.d_gr.gen,1,2,4],[tryk('t',U(6)),1,2,3],[beskriv,1,2,4]],[[synAv,3,3,3]]);
/* Del 8: Stedord, replikker og komma · Fødselsdagen */
side(null,'p1','Tekst 1: Fødselsdagen','dgram',[[trykReplik(Tt(7,0)),1,2,2],[hvemSiger(Tt(7,0)),1,2,2],[tryk('p',Tt(7,0)),1,2,3],[sigeord,1,2,3],[replik,1,2,3]],[[taleS,3,3,3]]);
side(null,'p2','Han, hun og de','dgram',[[stedSkift('s'),1,2,5],[tryk('p',D(7)),1,2,3],[erstat(),1,2,4],[klasse(D(7)),1,2,3]],[[ejeSted,3,3,4]]);
side(null,'p3','Mig, dig, ham og hende','dgram',[[stedSkift('o'),1,2,5],[stedSkift('s'),2,2,4],[tryk('p',U(7)),1,2,3],[klasse(U(7)),2,2,3]],[[erstat(),3,3,4]]);
side(null,'p4','Tekst 2: Gaverne','dgram',[[trykReplik(Tt(7,1)),1,2,2],[hvemSiger(Tt(7,1)),1,2,3],[tryk('p',Tt(7,1)),1,2,3],[stedSkift('o'),1,2,3],[sigeord,1,2,2]],[[replik,3,3,3]]);
side(null,'p5','Komma i opremsninger','dgram',[[komma,1,1,4],[kommaMC,1,1,4],[sigeord,1,2,4],[replik,1,2,4]],[[taleS,3,3,3]]);
side(null,'p6','Ret fejlene','dgram',[[komma,1,1,3],[retFejl('pron',fPron,U(7)),1,2,3],[replik,1,2,4],[retFejl('stav',fStav,U(7)),1,1,3]],[[stedSkift('o'),3,3,4]]);
side(null,'p7','Hav det sjovt: Hvem siger det?','dord',[[boble,1,2,5],[sigeord,1,2,4],[bindeord,1,2,3]],[[hvemSiger(D(7)),3,3,4],[erstat(),3,3,3]]);
side(null,'p8','Skriv selv: Min fødselsdag','dgram',[sk(7),[stedSkift('s'),1,2,4],[replik,1,2,4],[komma,1,1,3],[sigeord,1,2,4]],[[bindeord,3,3,3]]);
/* Del 9: Stumme bogstaver · Hunden og hvalpene */
side(null,'z1','Tekst 1: Hvalpene','dstav',[[retFejl('stav',fStav,Tt(8,0)),1,2,3],[staveVal(Tt(8,0)),1,2,4],[hulOrd(Tt(8,0)),1,2,3],[tryk('n',Tt(8,0)),1,2,3]],[[tryk('t',Tt(8,0)),3,3,3]]);
side('d2_sd','z2','Stumt d','dstav',[[stumtD,1,2,5],BO(dl.d_sd.gen,1,2,5),[staveVal(),1,2,4]],[[DG.skrivOrd,3,3,4]]);
side('d2_hv','z3','Ord med hv','dstav',[[stumtHv,1,2,4],BO(dl.d_hv.gen,1,2,5),[staveVal(),1,2,4],[spoergeord,1,1,3]],[[DG.skrivOrd,3,3,3]]);
side(null,'z4','Tekst 2: Hos mormor','dstav',[[retFejl('stav',fStav,Tt(8,1)),1,2,2],[staveVal(Tt(8,1)),1,2,3],[hulOrd(Tt(8,1)),1,2,4],[tryk('u',Tt(8,1)),1,2,3],[tryk('n',Tt(8,1)),1,2,2]],[[tryk('t',Tt(8,1)),3,3,3]]);
side('d2_hj','z5','hj, sj og skj','dstav',[[stumtHj,1,2,4],BO(dl.d_hj.gen,1,2,5),[staveVal(U(8)),1,2,4],[retFejl('stav',fStav,U(8)),1,2,3]],[[DG.skrivOrd,3,3,3]]);
side(null,'z6','Ret fejlene','dstav',[[retFejl('stav',fStav),1,2,4],[retFejl('adj',fAdj2),1,2,3],[retFejl('verb',fVerb),1,2,3],[staveVal(),2,2,4]],[[retFejl('navne',fNavne2),3,3,3]]);
side('d2_so','z7','Hav det sjovt: Skriv ordet','dstav',[BO(DG.skrivOrd,1,2,6),[stumt,1,2,4],[emojiSammen,1,2,4]],[[DG.skrivOrd,3,3,5]]);
side(null,'z8','Skriv selv: To dyr, der snakker','dstav',[sk(8),[stumt,1,2,4],[staveVal(),1,2,4],[hulOrd(),1,2,4],[retFejl('stav',fStav),1,2,3]],[[bindeord,3,3,3]]);
/* Del 10: Dobbelte bogstaver, alfabetet og repetition · Biblioteket og stranden */
side(null,'y1','Tekst 1: På biblioteket','dstav',[[retFejl('stav',fStav,Tt(9,0)),1,2,3],[staveVal(Tt(9,0)),1,2,4],[hulOrd(Tt(9,0)),1,2,3],[tryk('n',Tt(9,0)),1,2,3]],[[tryk('t',Tt(9,0)),3,3,3]]);
side('d2_do','y2','Dobbelte bogstaver','dstav',[[dobKons,1,2,5],BO(dl.d_do.gen,1,2,5),[staveVal(U(9)),1,2,4],[retFejl('stav',fStav,U(9)),1,2,3]],[[DG.skrivOrd,3,3,3]]);
side('d2_ao','y3','Alfabetisk orden','dlyd',[BO(DG.alfOrden,1,2,6),[alfRaekke,1,2,5],[staveVal(D(9)),1,2,3]],[[DG.alfOrden,3,3,5]]);
side(null,'y4','Tekst 2: Sommerferien','dstav',[[retFejl('stav',fStav,Tt(9,1)),1,2,3],[staveVal(Tt(9,1)),1,2,4],[hulOrd(Tt(9,1)),1,2,3],[tryk('u',Tt(9,1)),1,2,3]],[[tryk('t',Tt(9,1)),3,3,3]]);
side('d2_fa','y5','Stavefælder','dstav',[[igLig,1,2,5],BO(dl.d_fa.gen,1,1,5),[staveVal(),1,2,4],[navneTabel,1,2,4]],[[DG.skrivOrd,3,3,4]]);
side(null,'y6','Ret fejlene','dstav',[[retFejl('stav',fStav,D(9)),1,2,4],[retFejl('adj',fAdj2,D(9)),1,2,3],[retFejl('navne',fNavne2,D(9)),1,2,3],[staveVal(),2,2,4]],[[alfRaekke,3,3,3]]);
side('d2_ud','y7','Hav det sjovt: Sjove udtryk','dord',[[udtrykS,2,2,5],[beskriv,1,2,4],BO(dl.d_sy.gen,1,2,4),[gaade,1,2,4]],[[synAv,3,3,4]]);
side(null,'y8','Skriv selv og den store repetition','dgram',[sk(9),[klasse(),2,2,4],[retTegn(),2,2,3],[hulOrd(),1,2,4],[tillForm,1,2,4],[datid,1,2,4]],[[bindeord,3,3,3]]);

TF.regHaefte(PB,PA,{sid:'dan',grade:2,old:'dg2',id:'dg2',prefix:'d2',title:'2. klasse',temaB:'Sprog: sætninger, ordklasser, tegn og stavning',temaA:'Avanceret sprog: ordklasser, bøjning, replikker og stavning'});
const ALLS=G.ALLS;
TF.DH[2]={B:PB,A:PA,TX,ALLS,stavFejl};
})();

/* Tusindfryd: Engelsk 2. klasse som hæfte i stil med Excel Grammar & Punctuation (Basis og Avanceret).
   Fabrikken (opgavetyperne) ligger i 05g_a_englib.js. Her er 2.-klassens tekster, skriveopgaver, egne opgavetyper og sider.
   Basis = dansk skoleengelsk på A1-niveau (ord med billeder, korte sætninger, små tekster med oversættelse).
   Avanceret = engelsk grammatik på modersmålsniveau (som Excel Year 2): navneord, udsagnsord, tillægsord, tider, tegn.
   Teksterne og opgaverne er selvskrevne. */
(function(){
const TF=(typeof window!=="undefined"?window:globalThis).TF;
const OLD=TF.OLDL,{pick,sample,uniq}=TF;
/* ---------- Teksterne ---------- */
/* Basis: korte A1-tekster med dansk oversættelse (da) og forståelsesspørgsmål (q) */
const TB=[
[{titel:'This is me',s:['%I ^am @Freja.','%I ^am seven.','%My #mum ^is @Sofie.','%My #dad ^is @Karl.','%I ^have a ~little #brother.','%He ^is ~funny.'],
  da:['Jeg er Freja.','Jeg er syv år.','Min mor hedder Sofie.','Min far hedder Karl.','Jeg har en lillebror.','Han er sjov.'],
  q:[['How old is Freja?','Seven',['Six','Eight','Nine']],['Who is Karl?','Her dad',['Her brother','Her mum','Her teacher']],['What is her brother like?','Funny',['Big','Tall','Sad']]]},
 {titel:'My grandparents',s:['%I ^love %my #grandma and #grandpa.','%They ^live in a ~small #house.','#Grandma ^is ~kind.','#Grandpa ^is ~tall.','%We ^eat #cake on @Sunday.','%I ^love %my #family.'],
  da:['Jeg elsker min bedstemor og bedstefar.','De bor i et lille hus.','Bedstemor er sød.','Bedstefar er høj.','Vi spiser kage om søndagen.','Jeg elsker min familie.'],
  q:[['Who is tall?','Grandpa',['Grandma','Mum','Dad']],['What do they eat on Sunday?','Cake',['Bread','Apples','Pizza']],['What kind of house do they have?','A small house',['A big house','A red house','A new house']]]}],
[{titel:'My school bag',s:['%I ^have a ~blue #bag.','There ^are two #books in %my #bag.','%I ^have a #pencil and a #ruler.','%I ^have an #eraser too.','%My #bag ^is not ~heavy.','%I ^love %my #bag.'],
  da:['Jeg har en blå taske.','Der er to bøger i min taske.','Jeg har en blyant og en lineal.','Jeg har også et viskelæder.','Min taske er ikke tung.','Jeg elsker min taske.'],
  q:[['What colour is the bag?','Blue',['Red','Green','Yellow']],['How many books are in the bag?','Two',['One','Three','Four']],['Which two things are in the bag too?','A pencil and a ruler',['A ball and a ruler','A pencil and a cake','Two rulers']]]},
 {titel:'Our class',s:['%We ^are in @Class @Two.','%Our #teacher ^is @Mrs @Berg.','%She ^is ~kind.','%We ^are twenty #children.','%We ^read #books and ^sing #songs.','%I ^love %my #school.'],
  da:['Vi går i anden klasse.','Vores lærer hedder fru Berg.','Hun er sød.','Vi er tyve børn.','Vi læser bøger og synger sange.','Jeg elsker min skole.'],
  q:[['Who is the teacher?','Mrs Berg',['Mrs Two','Mr Berg','The class']],['How many children are in the class?','Twenty',['Ten','Twelve','Thirty']],['What do the children do?','They read and sing',['They play football','They eat cake','They swim']]]}],
[{titel:'My clothes',s:['%I ^wear a ~red #jumper.','%My #trousers ^are ~blue.','%My #socks ^are ~yellow.','%I ^have ~new #shoes.','%They ^are ~white.','%I ^like %my #clothes.'],
  da:['Jeg har en rød trøje på.','Mine bukser er blå.','Mine sokker er gule.','Jeg har nye sko.','De er hvide.','Jeg kan lide mit tøj.'],
  q:[['What colour is the jumper?','Red',['Blue','Yellow','White']],['What colour are the socks?','Yellow',['Red','Blue','White']],['What colour are the new shoes?','White',['Black','Red','Blue']]]},
 {titel:'The rainbow',s:['A #rainbow ^has many #colours.','%I ^see ~red and ~orange.','%I ^see ~yellow and ~green.','%I ^see ~blue and ~purple.','@Aya ^loves the #rainbow.'],
  da:['En regnbue har mange farver.','Jeg ser rød og orange.','Jeg ser gul og grøn.','Jeg ser blå og lilla.','Aya elsker regnbuen.'],
  q:[['Who loves the rainbow?','Aya',['Freja','Mum','Grandpa']],['Which two colours do I see first?','Red and orange',['Blue and purple','Yellow and green','Pink and black']],['What does a rainbow have?','Many colours',['Many animals','Many books','Many shoes']]]}],
[{titel:'On the farm',s:['%I ^see a ~big #cow.','The #cow ^says moo.','Two #pigs ^are in the #mud.','The ~white #hen ^has five #eggs.','The #horse ^eats #grass.','@Viggo ^loves the #farm.'],
  da:['Jeg ser en stor ko.','Koen siger muh.','To grise er i mudderet.','Den hvide høne har fem æg.','Hesten spiser græs.','Viggo elsker gården.'],
  q:[['What does the cow say?','Moo',['Oink','Quack','Baa']],['Where are the two pigs?','In the mud',['In the pond','In the barn','In the grass']],['What does the horse eat?','Grass',['Eggs','Apples','Bread']]]},
 {titel:'At the zoo',s:['@Nanna ^goes to the #zoo.','%She ^sees a ~tall #giraffe.','The #monkeys ^eat #bananas.','The #penguins ^swim in the #water.','A ~big #lion ^sleeps in the #sun.','%She ^takes ~many #photos.'],
  da:['Nanna tager i zoologisk have.','Hun ser en høj giraf.','Aberne spiser bananer.','Pingvinerne svømmer i vandet.','En stor løve sover i solen.','Hun tager mange billeder.'],
  q:[['Who goes to the zoo?','Nanna',['Mum','Viggo','The monkey']],['What do the monkeys eat?','Bananas',['Apples','Grass','Fish']],['Where does the lion sleep?','In the sun',['In the water','In a tree','In a box']]]}],
[{titel:'Breakfast',s:['%I ^eat #breakfast at home.','%I ^have #bread and #cheese.','%My #sister ^drinks #milk.','%My #brother ^has an #egg.','%We ^are ~hungry.','The #food ^is ~yummy.'],
  da:['Jeg spiser morgenmad derhjemme.','Jeg har brød og ost.','Min søster drikker mælk.','Min bror har et æg.','Vi er sultne.','Maden er lækker.'],
  q:[['What does the sister drink?','Milk',['Juice','Water','Tea']],['What does the brother have?','An egg',['A banana','Some cheese','Some bread']],['How is the food?','Yummy',['Cold','Hot','Bad']]]},
 {titel:'At the market',s:['@Yusuf ^goes to the #market.','%He ^buys ~red #apples.','%He ^buys a ~big #cake.','The #cake ^is for %his #mum.','%She ^loves #cake.','@Yusuf ^is ~happy.'],
  da:['Yusuf går på markedet.','Han køber røde æbler.','Han køber en stor kage.','Kagen er til hans mor.','Hun elsker kage.','Yusuf er glad.'],
  q:[['What does Yusuf buy?','Apples and a cake',['Bread and cheese','A cake and milk','Apples and an egg']],['Who is the cake for?','His mum',['His dad','His sister','Yusuf']],['How does Yusuf feel?','Happy',['Sad','Tired','Hungry']]]}],
[{titel:'My body',s:['%I ^have two #eyes and two #ears.','%I ^have one #nose and one #mouth.','%I ^have two #arms and two #legs.','%I ^clap %my #hands.','%I ^stamp %my #feet.','%I ^am ~happy.'],
  da:['Jeg har to øjne og to ører.','Jeg har én næse og én mund.','Jeg har to arme og to ben.','Jeg klapper i hænderne.','Jeg stamper med fødderne.','Jeg er glad.'],
  q:[['How many ears do I have?','Two',['One','Three','Four']],['What do I clap?','My hands',['My feet','My nose','My eyes']],['How do I feel?','Happy',['Sad','Tired','Angry']]]},
 {titel:'A bad day',s:['@Elias ^is ~sad.','%His #tooth ^hurts.','%His #mum ^gives %him a #hug.','%They ^go to the #dentist.','The #dentist ^is ~kind.','Now @Elias ^is ~happy.'],
  da:['Elias er ked af det.','Hans tand gør ondt.','Hans mor giver ham et kram.','De går til tandlægen.','Tandlægen er sød.','Nu er Elias glad.'],
  q:[['Why is Elias sad?','His tooth hurts',['He is hungry','He lost his bag','He is tired']],['Who gives Elias a hug?','His mum',['His dad','The dentist','His sister']],['How does Elias feel at the end?','Happy',['Sad','Angry','Scared']]]}],
[{titel:'My week',s:['@Monday ^is a ~long #day.','On @Tuesday %I ^play #football.','On @Wednesday %I ^see %my #friend.','On @Saturday %we ^go to the #beach.','On @Sunday %we ^eat #pancakes.','%I ^love the #weekend.'],
  da:['Mandag er en lang dag.','Tirsdag spiller jeg fodbold.','Onsdag ser jeg min ven.','Lørdag tager vi på stranden.','Søndag spiser vi pandekager.','Jeg elsker weekenden.'],
  q:[['What do I do on Tuesday?','Play football',['Go to the beach','Eat pancakes','See my friend']],['When do we go to the beach?','On Saturday',['On Sunday','On Monday','On Tuesday']],['What do we eat on Sunday?','Pancakes',['Cake','Bread','Apples']]]},
 {titel:'My birthday',s:['%My #birthday ^is in @May.','%I ^am eight.','@Noor ^is %my ~best #friend.','%Her #birthday ^is in @June.','%We ^have a #party for %our #friends.','%It ^is a ~big #party.'],
  da:['Min fødselsdag er i maj.','Jeg er otte år.','Noor er min bedste ven.','Hendes fødselsdag er i juni.','Vi holder fest for vores venner.','Det er en stor fest.'],
  q:[['When is my birthday?','In May',['In June','In March','In April']],["When is Noor's birthday?",'In June',['In May','In July','In August']],['What is big?','The party',['The cake','The house','The friend']]]}],
[{titel:'My room',s:['%My #room ^is ~small.','%My #bed ^is under the #window.','%My #teddy ^is on the #bed.','%My #books ^are in the #box.','The #cat ^is under the #chair.','%I ^love %my #room.'],
  da:['Mit værelse er lille.','Min seng står under vinduet.','Min bamse ligger på sengen.','Mine bøger er i kassen.','Katten er under stolen.','Jeg elsker mit værelse.'],
  q:[['Where is the teddy?','On the bed',['Under the bed','In the box','Under the chair']],['Where are the books?','In the box',['On the bed','Under the window','On the chair']],['Where is the cat?','Under the chair',['In the box','On the bed','Under the window']]]},
 {titel:'Who is it?',s:['Who ^is at the #door?','%It ^is %my #friend @Maja.','What ^is in %her #hand?','%It ^is a #present!','Who ^is %it for?','%It ^is for %me!'],
  da:['Hvem står ved døren?','Det er min ven Maja.','Hvad har hun i hånden?','Det er en gave!','Hvem er den til?','Den er til mig!'],
  q:[['Who is at the door?','Maja',['Mum','Noor','Dad']],['What does she have in her hand?','A present',['A book','A cake','A ball']],['Who is the present for?','Me',['Maja','Mum','The teacher']]]}],
[{titel:'Big and small',s:['The #elephant ^is ~big.','The #mouse ^is ~small.','The #giraffe ^is ~tall.','The #rabbit ^is ~short.','The #cheetah ^is ~fast.','The #snail ^is ~slow.'],
  da:['Elefanten er stor.','Musen er lille.','Giraffen er høj.','Kaninen er lav.','Geparden er hurtig.','Sneglen er langsom.'],
  q:[['Which animal is small?','The mouse',['The elephant','The giraffe','The cheetah']],['Which animal is fast?','The cheetah',['The snail','The rabbit','The elephant']],['Which animal is slow?','The snail',['The mouse','The giraffe','The cheetah']]]},
 {titel:'At the playground',s:['@Malik ^runs to the #playground.','%He ^climbs a ~tall #tree.','%His #friend ^jumps over a #rope.','%They ^run and ^jump.','The #children ^clap.','%They ^are ~happy.'],
  da:['Malik løber hen til legepladsen.','Han klatrer op i et højt træ.','Hans ven springer over et reb.','De løber og hopper.','Børnene klapper.','De er glade.'],
  q:[['Who climbs a tree?','Malik',['His friend','The children','His mum']],['What does his friend jump over?','A rope',['A tree','A ball','A box']],['How do they feel?','Happy',['Tired','Sad','Cold']]]}],
[{titel:'A rainy day',s:['The #weather ^is ~rainy.','%I ^wear ~yellow #boots.','%I ^have a ~blue #umbrella.','The #wind ^is ~strong.','%We ^jump in the #puddles.','%It ^is ~fun.'],
  da:['Vejret er regnfuldt.','Jeg har gule gummistøvler på.','Jeg har en blå paraply.','Vinden er stærk.','Vi hopper i vandpytterne.','Det er sjovt.'],
  q:[['What colour are the boots?','Yellow',['Blue','Red','Green']],['What do I have?','A blue umbrella',['A yellow hat','A red coat','A green bag']],['What do we jump in?','The puddles',['The sea','The snow','The leaves']]]},
 {titel:'Snow!',s:['%It ^is ~cold.','@Jonas ^sees #snow.','%He ^makes a ~big #snowman.','The #snowman ^has a ~red #scarf.','@Jonas ^drinks ~hot #chocolate.','%He ^loves #winter.'],
  da:['Det er koldt.','Jonas ser sne.','Han bygger en stor snemand.','Snemanden har et rødt halstørklæde.','Jonas drikker varm kakao.','Han elsker vinter.'],
  q:[['What does Jonas make?','A snowman',['A snowball','A sandcastle','A house']],['What colour is the scarf?','Red',['Blue','Green','White']],['What does Jonas drink?','Hot chocolate',['Cold milk','Hot tea','Juice']]]}],
];
/* Avanceret: længere tekster på modersmålsniveau */
const TA=[
[{titel:'The New Girl',s:['@Priya ^starts at a ~new #school in @September.','%She ^does not ^know anyone in the #class.','@Mr @Hansen ^asks @Jonas to ^show %her the #playground.','@Jonas ^shows %her the ~big #slide and the ~old #tree.','At #lunch, %they ^sit together with @Ida and @Malik.','By the #end of the #day, @Priya ^has three ~new #friends.'],
  q:[['When does Priya start at her new school?','In September',['On Monday','In May','At lunch']],['Who shows Priya the playground?','Jonas',['Mr Hansen','Ida','Malik']],['How many new friends does Priya have at the end of the day?','Three',['Two','Four','One']]]},
 {titel:'Sports Day',s:['Every @June, @Hillside @School ^has a #sports #day.','The #children ^run, ^jump and ^throw #beanbags.','@Oskar ^wins the #sack #race in front of the #crowd.','%His #sister @Aisha ^comes second in the ~long #race.','The #teachers ^clap and ^cheer for every #team.','Every #child ^gets a ~gold #sticker.'],
  q:[['When is Sports Day at Hillside School?','Every June',['Every May','Every Friday','Every day']],['Who wins the sack race?','Oskar',['Aisha','The teachers','Hillside']],['What does every child get?','A gold sticker',['A silver medal','A big trophy','A red ribbon']]]}],
[{titel:'The Market',s:['@Amir ^visits the #market in @Odense with %his #aunt.','A ~friendly #man ^sells ~fresh #eggs and a ~huge #cheese.','%His #stall ^is ~full of #fruit and #vegetables.','@Amir ^buys an #orange, a #lemon and a ~juicy #pear.','%His #aunt ^pays with a ~shiny #coin.','%They ^carry the #bags to the #car.'],
  q:[['Where is the market?','In Odense',['In Aarhus','In Denmark','At school']],['What does the friendly man sell?','Eggs and cheese',['Fish and bread','Fruit only','Bags and coins']],['Who pays for the fruit?',"Amir's aunt",['Amir','The friendly man',"Amir's dad"]]]},
 {titel:'The Little Library',s:['@Sofie ^finds a ~tiny #library on %her #street.','The #library ^is a ~wooden #box with a ~glass #door.','There ^are ~old #books, #comics and an #atlas inside.','@Sofie ^takes a #book about #dinosaurs.','%She ^leaves a #comic for the next #reader.','@Mrs @Jensen, %her #neighbour, ^smiles at %her.'],
  q:[['Where does Sofie find the library?','On her street',['At school','In a shop','In a park']],['What does Sofie take?','A book about dinosaurs',['A comic about robots','An atlas of Europe','A box of pencils']],['What does she leave for the next reader?','A comic',['A book','An atlas','A map']]]}],
[{titel:'The Pet Show',s:['At the #pet #show, @Zainab ^shows %her ~fluffy ~white #rabbit.','@Lukas ^brings a ~tiny #hamster in a ~little #cage.','%His #hamster ^is the ~smallest #pet at the #show.',"@Zainab's #rabbit ^is ~bigger than %his #hamster.",'The ~biggest #pet ^is a ~brown #dog called @Biscuit.','@Biscuit ^wins the ~best #prize of the #day.'],
  q:[['What is the smallest pet at the show?','The hamster',['The rabbit','The dog','The mouse']],['Which pet is the biggest?','The dog',['The rabbit','The hamster','The cat']],['What is the dog called?','Biscuit',['Fluffy','Zainab','Lukas']]]},
 {titel:'The Race',s:['@Mikkel ^is ~taller than %his ~little #sister @Laura.','But @Laura ^is ~faster than %him.','%They ^race round the #park on the ~hottest #day of the #year.','@Laura ^runs the ~fastest #lap and ^wins the #race.','@Mikkel ^is ~tired, but %he ^has the ~biggest #smile.','%They ^drink ~cold #water and ^laugh.'],
  q:[['Who is taller?','Mikkel',['Laura','Their dad','The teacher']],['Who wins the race?','Laura',['Mikkel','Nobody','Their mum']],['What is the weather like?','Very hot',['Very cold','Rainy','Windy']]]}],
[{titel:'The Farm Shop',s:['@Nina ^helps %her #uncle on the #farm.','%They ^pick ~ripe #tomatoes and ~sweet #strawberries.','%They ^collect ~fresh #eggs from the ~noisy #hens.','Three ~hungry #sheep ^eat the #leaves of a ~tall #tree.','Two #foxes ^watch from behind the #bushes.','The #children ^carry ~heavy #boxes to the #shop.'],
  q:[['Who does Nina help?','Her uncle',['Her aunt','Her mum','Her dad']],['What do they pick?','Tomatoes and strawberries',['Apples and pears','Carrots and peas','Lemons and oranges']],['How many sheep are there?','Three',['Two','Four','Five']]]},
 {titel:'Night at the Beach',s:['At #night, the #beach ^is ~quiet.','Small #crabs ^crawl between the ~big #rocks.','Two ~tiny #mice ^hide under a ~wet #log.','Many #stars ^shine above the #waves.','Three #dogs ^sniff the ~cold #sand.','The #children ^sleep in %their #tents.'],
  q:[['When is the beach quiet?','At night',['At lunch','In the morning','On Monday']],['Where do the crabs crawl?','Between the rocks',['Under a log','Over the tents','Into the waves']],['Where do the tiny mice hide?','Under a wet log',['In the sand','In a tent','Between the rocks']]]}],
[{titel:'Saturday Morning',s:['@Dad ^makes ~fluffy #pancakes for #breakfast every @Saturday.','%He ^cracks the #eggs and ^stirs the ~thick #batter.','@Emil ^watches and ^licks the #spoon.','%His #sister ^sets the #table with ~clean #plates.','%They ^eat, ^laugh and ^talk together.','The #cat ^waits under the #table for a #bite.'],
  q:[['When does Dad make pancakes?','Every Saturday',['Every Sunday','Every morning','Every Friday']],['Who licks the spoon?','Emil',['Dad','The cat','His sister']],['Where does the cat wait?','Under the table',['On the table','At the door','In the box']]]},
 {titel:'The Bakery',s:['@Mrs @Rossi ^bakes ~fresh #bread every #morning.','%She ^carries the ~hot #loaves to the #shop.','The #customers ^wait outside the #door.','The #children ^buy ~warm #rolls on %their #way to #school.','@Mr @Rossi ^washes the #trays and ^tidies the #kitchen.','The ~old #bakery ^smells ~wonderful on a ~cold #morning.'],
  q:[['Who bakes the bread?','Mrs Rossi',['Mr Rossi','The children','The customers']],['Where do the customers wait?','Outside the door',['Inside the shop','In the kitchen','At school']],['When do the children buy rolls?','On their way to school',['After school','At lunch','At night']]]}],
[{titel:'The Snow Day',s:['Yesterday, the #school ^was ~closed because of the #snow.','@Alma ^woke up early and ^looked out of the #window.','The #garden ^was ~white and ~silent.','%She ^put on %her #boots and ^ran outside.','%She ^built a #snowman with %her #brother.','%They ^were ~cold, but %they ^were ~happy.'],
  q:[['Why was the school closed?','Because of the snow',['Because it was Sunday','Because of the rain','Because Alma was ill']],['What did Alma do first?','She woke up and looked out',['She built a snowman','She put on boots','She ate breakfast']],['What did they build?','A snowman',['A snow castle','A snow fort','A sandcastle']]]},
 {titel:'Last Summer',s:['Last #summer, @Hassan ^went to @Spain with %his #family.','%They ^stayed in a ~small #hotel by the #sea.','Every #day, %they ^swam in the ~warm #water.','@Hassan ^found a ~pink #shell on the #beach.','%He ^gave %it to %his #mum.','%It ^was the ~best #holiday of %his ~whole #life!'],
  q:[['Where did Hassan go?','To Spain',['To Denmark','To Odense','To London']],['What did Hassan find?','A pink shell',['A red crab','A blue ball','A gold coin']],['Who got the shell?','His mum',['His dad','His sister','His teacher']]]}],
[{titel:'The Lost Dog',s:['@Karim ^has a ~brown #dog called @Pepper.','%He ^takes %her for a #walk every #day.','Yesterday, @Pepper ^ran after a #squirrel.','@Karim ^shouted %her #name, but %she ^did not ^stop.','%His #neighbour ^found %her in the #park.','@Karim ^gave %him a ~big #hug.'],
  q:[['What is the dog called?','Pepper',['Karim','Squirrel','Biscuit']],['Why did Karim shout the dog\'s name?','The dog ran after a squirrel',['The dog jumped in a pond','The dog ate his lunch','The dog hid under a car']],['Who found the dog?','His neighbour',['His sister','His dad','A policeman']]]},
 {titel:'Our Class Garden',s:['%We ^have a ~small #garden at #school.','@Mrs @Lund ^teaches %us how to ^plant #seeds.','%She ^tells %us to ^water %them every #day.','@Ida and @Viggo ^care for the #sunflowers.','%They ^measure %them with a #ruler.','%We ^are ~proud of %our #garden.'],
  q:[['Who teaches the class to plant seeds?','Mrs Lund',['Ida','Viggo','Mrs Hansen']],['How often do they water the seeds?','Every day',['Every week','Every month','Once a year']],['What do Ida and Viggo care for?','The sunflowers',['The seeds','The ruler','The school']]]}],
[{titel:'Welcome!',s:['Welcome to @Oak @Park @School, everyone!','^Hang %your #coat on the #hook by the #door.','Where ^is %your ~new #classroom, @Amalie?','%It ^is next to the #library and the #hall.','Please ^walk in the #corridor and ^do not ^run!','How ~exciting %this ^is for a ~new #pupil!'],
  q:[['Where does the child hang the coat?','On the hook',['In the bag','On the desk','In the library']],['Where is the classroom?','Next to the library',['Next to the hall','Behind the school','Under the stairs']],['Which sentence is a question?','Where is your new classroom, Amalie?',['Welcome to Oak Park School, everyone!','Please walk in the corridor and do not run!','It is next to the library and the hall.']]]},
 {titel:'Zoo Quiz',s:['What ^is the ~tallest #animal in the #zoo?','The #giraffe ^is the ~tallest #animal of all.','^Look at %its ~long #neck and %its ~spotty #coat!','^Can %you ^see the ~baby #elephant behind the #fence?','%It ^drinks ~fresh #water from a ~big #pool.','What a ~huge #splash the ~baby #elephant ^makes!'],
  q:[['What is the tallest animal?','The giraffe',['The elephant','The zebra','The lion']],['What does the baby elephant drink from?','A big pool',['A small bucket','A river','A glass']],['Which sentence is a command?','Look at its long neck and its spotty coat!',['Can you see the baby elephant behind the fence?','What a huge splash the baby elephant makes!','The giraffe is the tallest animal of all.']]]}],
[{titel:'Picnic Plans',s:['@Tilde ^wants a #picnic, but the #sky ^is ~grey.','%She ^packs #sandwiches, #apples, #crisps and #juice.','@Malte ^brings a #blanket because the #grass ^is ~wet.','%They ^eat on the #porch, so %they ^stay ~dry.','Soon the #rain ^stops, and the #sun ^comes out.','%They ^run to the #park and ^eat #cake.'],
  q:[['Why does Malte bring a blanket?','Because the grass is wet',['Because it is cold','Because he is tired','Because it is windy']],['Where do they eat first?','On the porch',['In the park','At school','In the car']],['What happens after the rain stops?','The sun comes out',['The wind blows','It snows','It gets dark']]]},
 {titel:'The Toy Shop',s:['In the #toy #shop, @Johan ^sees #robots, #kites, #puzzles and #cars.','%He ^wants a ~blue #robot, but %it ^is ~expensive.','%His #dad ^says no because %they ^have ~little #money.','So @Johan ^chooses a ~cheap #kite.','%He ^flies %it in the #park, and %it ^goes ~high.','%He ^is ~happy because the #wind ^is ~strong.'],
  q:[['Why can Johan not have the robot?','It is expensive',['It is too big','It is broken','It is blue']],['What does Johan choose?','A cheap kite',['A blue robot','A puzzle','A red car']],['Why is Johan happy?','The wind is strong',['The kite is blue','The shop is open','His dad is rich']]]}],
[{titel:'The Secret Door',s:['“%I ^found a ~tiny #door in the #wall!” ^shouted @Freddy.',"“%It ^isn't ~open, so %we ^need a #key,” ^said @Luna.",'“%I ^have a ~gold #key,” ^whispered @Freddy.','“^Can %we ^open %it?” ^asked @Luna.',"“%I ^don't ^know, but %we ^can ^try!” ^said @Freddy.",'Inside ^was a ~little #room full of #books.'],
  q:[['Where does Freddy find the door?','In the wall',['In the floor','Under a tree','In a cave']],['Who has the gold key?','Freddy',['Luna','Nobody','Their teacher']],['What is inside the door?','A little room full of books',['A tiny garden full of toys','A dark cave full of bats','A small box full of coins']]]},
 {titel:'The Pirate Map',s:["“%We ^can't ^find the #treasure,” ^sighed @Wilma.",'“^Look at the #map!” ^cried @Noah.','“The #treasure ^is under the ~old #palm #tree,” ^said @Wilma.',"“%It ^isn't there under the #palm #tree!” ^shouted @Noah.","“%We ^didn't ^look under the ~big #rock,” ^said @Wilma.",'Under the #rock, %they ^found a ~wooden #chest!'],
  q:[['What can Wilma and Noah not find?','The treasure',['The map','The palm tree','The rock']],['Where is the treasure on the map?','Under the old palm tree',['Behind the big rock','In a wooden chest','Next to the sea']],['What do they find under the rock?','A wooden chest',['A gold coin','A golden key','A pirate hat']]]}],
];
/* ---------- Skriv selv ---------- */
const SKB=[
 {p:'Skriv på engelsk om dig selv og din familie. Start fx med: I am … My mum is …',c:['Jeg har skrevet mindst to sætninger.','Hver sætning starter med stort bogstav og slutter med punktum.','Jeg har skrevet I med stort bogstav.']},
 {p:'Skriv på engelsk om tingene i din skoletaske, fx I have a pencil. Brug a og an.',c:['Jeg har brugt a eller an foran mine navneord.','Hver sætning slutter med punktum.']},
 {p:'Skriv på engelsk om dit tøj og deres farver, fx I wear a red jumper.',c:['Jeg har brugt mindst to farver.','Jeg har brugt am, is eller are.']},
 {p:'Skriv på engelsk om to dyr, fx I see two cows. The cow is big.',c:['Jeg har skrevet mindst ét dyr i flertal med -s.','Jeg har brugt is eller are.']},
 {p:'Skriv på engelsk om mad, du kan lide, fx I like pizza. I have an apple.',c:['Jeg har brugt I like eller I have.','Hver sætning starter med stort bogstav.']},
 {p:'Skriv på engelsk, hvordan du har det, og hvad du kan med din krop, fx I am happy. I clap my hands.',c:['Jeg har skrevet mindst et ord for en følelse.','Jeg har brugt I, my eller me.']},
 {p:'Skriv på engelsk om din uge, fx On Monday I … My birthday is in …',c:['Ugedage og måneder starter med stort bogstav.','Jeg har skrevet mindst to sætninger.']},
 {p:'Skriv på engelsk om dit værelse. Hvor står tingene? Fx My bed is under the window.',c:['Jeg har brugt in, on eller under.','Hver sætning slutter med punktum.']},
 {p:'Skriv på engelsk om to ting eller dyr, der er modsætninger, fx The elephant is big. The mouse is small.',c:['Jeg har brugt to modsatte ord.','Jeg har brugt is eller are.']},
 {p:'Skriv på engelsk om vejret i dag, og hvad du har på, fx It is cold. I wear a hat.',c:['Jeg har brugt mindst ét tillægsord.','Jeg har brugt It is eller I wear.']},
];
const SKA=[
 {p:'Write about yourself and your family. Who is in it, and what are they like?',c:['Every sentence starts with a capital letter and ends with a full stop.','I always write I as a capital letter.','I have used at least one name with a capital letter.']},
 {p:'Write about your classroom or your school bag. What can you see?',c:['I have used a and an correctly.','I have used at least two nouns.']},
 {p:'Write about a pet or an animal. Say what it looks like. Use adjectives.',c:['I have used at least three adjectives.','I have used -er or -est at least once.']},
 {p:'Write about some animals you like. Say where they live.',c:['I have used at least two plural nouns.','I have used -s or -es the right way.']},
 {p:'Write about what you and your family do every weekend.',c:['My verbs agree with the subject, e.g. she plays, they play.','I have used at least three verbs.']},
 {p:'Write about something you did last weekend. Use the past tense.',c:['All my verbs are in the past tense.','I have used was or were at least once.']},
 {p:'Write about a friend. Use he or she instead of the name.',c:['I have used at least three pronouns, e.g. he, she, they, his or her.','Every sentence starts with a capital letter.']},
 {p:'Write three questions to ask a new child in your class. Then write two rules for the classroom.',c:['My questions end with a question mark.','I have written at least one command.']},
 {p:'Write about two things you like and one thing you do not like. Use and, but or because.',c:['I have used at least two joining words.','I have used a comma in a list.']},
 {p:'Write a very short story with two people talking.',c:['The spoken words are inside speech marks.','I have used at least one short form with an apostrophe, e.g. don\'t or I\'m.']},
];
const G=TF.ELIB({TB,TA,SKB,SKA,banks:{
  BOYS:['Oskar','Viggo','Malik','Elias','Yusuf','Jonas'],
  PL3:[['cat','cats'],['book','books'],['house','houses'],['bus','buses'],['box','boxes'],['dish','dishes'],['watch','watches'],['fox','foxes'],['brush','brushes'],['glass','glasses'],['church','churches'],['baby','babies'],['story','stories'],['party','parties'],['puppy','puppies'],['berry','berries'],['lady','ladies'],['toy','toys'],['day','days'],['monkey','monkeys'],['key','keys'],['child','children'],['mouse','mice'],['man','men'],['woman','women'],['foot','feet'],['tooth','teeth'],['sheep','sheep'],['fish','fish']],
  BE3:[['Yesterday I ___ at the zoo.','was',['were','am','are']],['We ___ in the garden now.','are',['is','am','was']],['The dog ___ asleep last night.','was',['were','are','am']],['The children ___ at school yesterday.','were',['was','is','am']],['My mum ___ a nurse.','is',['are','am','were']],['The cats ___ on the sofa.','are',['is','am','was']],['I ___ nine years old.','am',['is','are','was']],['You ___ my best friend.','are',['is','am','was']],['Tom and Mia ___ happy yesterday.','were',['was','are','is']],['It ___ cold last week.','was',['were','are','is']]],
  AGR3:[
   [3,'My sister ___ football on Saturdays.','plays','play','playing','playes'],
   [3,'The dogs ___ in the garden.','run','runs','running','runned'],
   [3,'Tom ___ a red bike.','has','have','haves','having'],
   [3,'We ___ lunch at school.','eat','eats','eating','eated'],
   [3,'The baby ___ a lot.','sleeps','sleep','sleeping','sleepes'],
   [3,'My friends ___ me every day.','visit','visits','visiting','visited'],
   [3,'She always ___ her hands.','washes','wash','washs','washing'],
   [3,'The bird ___ in the tree.','sings','sing','singing','sang'],
   [3,'Mum and Dad ___ to work.','walk','walks','walking','walkes'],
   [3,'The teacher ___ a story every day.','reads','read','reading','readed'],
   [3,'He ___ his teeth twice a day.','brushes','brush','brushs','brushing'],
   [3,'The girls ___ a new game.','have','has','haves','having']],
  COMPS:[['big','bigger','biggest','An elephant is ___ than a horse.','The whale is the ___ animal in the sea.'],['tall','taller','tallest','A giraffe is ___ than a zebra.','The ___ tree in the park is an oak.'],['fast','faster','fastest','A car is ___ than a bike.','The cheetah is the ___ animal on land.'],['small','smaller','smallest','A mouse is ___ than a cat.','The ant is the ___ animal in the garden.'],['hot','hotter','hottest','Summer is ___ than winter.','July is the ___ month of the year.'],['happy','happier','happiest','Tom is ___ than before.','It was the ___ day of my life.'],['funny','funnier','funniest','This joke is ___ than that one.','Dad tells the ___ jokes.'],['old','older','oldest','My brother is ___ than me.','Grandpa is the ___ person in our family.'],['long','longer','longest','A snake is ___ than a worm.','This is the ___ road in town.'],['good','better','best','My drawing is ___ than last week.','This is the ___ pizza in town.'],['bad','worse','worst','Today is ___ than yesterday.','That was the ___ film I have seen.'],['cold','colder','coldest','Winter is ___ than autumn.','January is the ___ month.']],
  ADJP3:[['a lemon','sour',['sweet','soft','warm']],['a feather','light',['heavy','hard','loud']],['a rock','hard',['soft','fluffy','light']],['thunder','loud',['quiet','soft','tiny']],['a library','quiet',['noisy','loud','wild']],['a kitten','fluffy',['scaly','prickly','slimy']],['a snail','slow',['fast','tall','loud']],['an elephant','huge',['tiny','thin','short']],['ice','cold',['hot','warm','dry']],['honey','sticky',['crunchy','dry','fizzy']],['a cheetah','fast',['slow','heavy','shy']],['a tiny ant','small',['huge','tall','loud']]],
  CONTR:[['I am',"I'm",1],['it is',"it's",1],['do not',"don't",1],['cannot',"can't",1],['is not',"isn't",1],['you are',"you're",2],['we are',"we're",2],['he is',"he's",2],['she is',"she's",2],['they are',"they're",2],['did not',"didn't",2],['was not',"wasn't",2],['let us',"let's",3],['I have',"I've",3],['we will',"we'll",3]],
  SPA:[['because','I stayed home ___ I was ill.',['becuase','becos','becouse']],['friend','Sam is my best ___.',['freind','frend','friand']],['said','“Hello,” ___ Mum.',['sed','sayed','siad']],['people','There were lots of ___ at the beach.',['peple','poeple','peeple']],['house','We live in a big ___.',['hous','howse','haus']],['school','I walk to ___ every day.',['skool','scool','shool']],['again','Please say it ___.',['agen','agane','agin']],['water','Can I have some ___?',['watter','wotar','warter']],['their','The kids put on ___ coats.',['thier','ther','theyr']],['could','I ___ not see the stars.',['cud','coud','culd']],['would','She ___ like a drink.',['wud','woud','wuld']],['every','___ day we go for a walk.',['evry','evary','everey']]],
  LINES:[['Hello','!','Mia'],['Where is my hat','?','Oskar'],['I am hungry',',','Noor'],['Look at the big dog','!','Ben'],['Can I play too','?','Aya'],['It is time for bed',',','Dad'],['Help','!','Malik'],['What a nice day','!','Grandma'],['Do you like pizza','?','Elias'],['My name is Ida',',','Ida']]
}});
const {mk,mc,tx,en,GAP,strict,cap,ALLB,ALLA,SS,fStav,fCap,fArt,fPlur,fAgree,fPast,fPron,fAdj,fMix,retFejl,tryk,trykReplik,klasse,whyCap,capPick,retTegn,sentType,slutTegn,aAn,plural,pluralPick,thereIs,amIsAre,haveHas,agree3,verbS,act,comp,compPick,adjPick,pron,poss,contr,speech,saidWord,whoSays,joinS,prepPos,komma,kommaMC,ordG,stavG,oddOne,oppB,gaadeB,synonym,compound,spellA,oversaet,laes,hulOrd,raekke,qWord,qMake,conj,BOYS,GIRLS,NAMES,DAYS,MONTHS,AN1,A1,ADJA,GRP,sForm,engMis,FAM,SCHOOL,ANIM,FOOD,ROOM,WEATHER}=G;
const {PB,PA,side,NT,BO,T,D,U,skB,skA}=TF.eHaefte('e2',skriv_());
const E=OLD,EG=TF.EGEN;
/* ---------- Egne ordlister (Basis) ---------- */
const COL=[['red','rød','🔴'],['blue','blå','🔵'],['green','grøn','🟢'],['yellow','gul','🟡'],['orange','orange','🟠'],['purple','lilla','🟣'],['brown','brun','🟤'],['black','sort','⚫'],['white','hvid','⚪'],['pink','lyserød','🌸']];
const CLO=[['hat','hat','🧢'],['coat','jakke','🧥'],['dress','kjole','👗'],['shoes','sko','👟'],['socks','sokker','🧦'],['trousers','bukser','👖'],['shirt','skjorte','👕'],['scarf','halstørklæde','🧣'],['gloves','handsker','🧤'],['boots','støvler','🥾']];
const BOD=[['head','hoved','🙂'],['eye','øje','👁️'],['ear','øre','👂'],['nose','næse','👃'],['mouth','mund','👄'],['hand','hånd','✋'],['arm','arm','💪'],['leg','ben','🦵'],['foot','fod','🦶'],['tooth','tand','🦷']];
const FEL=EG.FEEL;
const WD=[['Monday','mandag'],['Tuesday','tirsdag'],['Wednesday','onsdag'],['Thursday','torsdag'],['Friday','fredag'],['Saturday','lørdag'],['Sunday','søndag']];
const MD=['januar','februar','marts','april','maj','juni','juli','august','september','oktober','november','december'];
const MON=MONTHS.map((m,i)=>[m,MD[i]]);
const ordDa=(nm,list)=>mk('ord_'+nm,L=>{const it=pick(list),o=list.filter(x=>x!==it).map(x=>x[0]);
  return mc(`Hvad hedder <b>${it[1]}</b> på engelsk?`,it[0],o,L===1?3:4,{hint:'Sig ordet højt på dansk, og tænk på, hvordan det lyder på engelsk. Husk stort begyndelsesbogstav.'})});
const W1=ordG('fam',FAM),W2=ordG('school',SCHOOL),W3=ordG('anim',ANIM),W4=ordG('food',FOOD),WCOL=ordG('col',COL),WCLO=ordG('clo',CLO),WBOD=ordG('bod',BOD),WFEL=ordG('feel',FEL),WROOM=ordG('room',ROOM),WWEA=ordG('weather',WEATHER),WWD=ordDa('wd',WD),WMN=ordDa('mn',MON);
const S1=stavG('fam',FAM),S2=stavG('school',SCHOOL),S3=stavG('anim',ANIM),S4=stavG('food',FOOD),SCOL=stavG('col',COL),SCLO=stavG('clo',CLO),SBOD=stavG('bod',BOD),SFEL=stavG('feel',FEL),SROOM=stavG('room',ROOM),SWEA=stavG('weather',WEATHER);
/* ---------- Egne opgavetyper (Basis) ---------- */
const ONES=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'];
const TENS=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
const numW=n=>n===100?'one hundred':n<20?ONES[n]:TENS[Math.floor(n/10)]+(n%10?'-'+ONES[n%10]:'');
const rn=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const tal=mk('tal',L=>{
  const t=pick(L===1?['a','b','c']:['a','b','b','c']);
  if(t==='c'){const s=pick([10,10,5,2]),st=s*rn(1,L===1?3:5),a=[st,st+s,st+2*s],ans=st+3*s;
    return mc(`Hvilket tal kommer nu? ${en(a.map(numW).join(', ')+', '+GAP)}`,numW(ans),[numW(ans+s),numW(ans-s),numW(ans+1),numW(ans-1),numW(ans+2*s)].filter(x=>x!==numW(ans)),L===1?3:4,{hint:'Tæl videre i samme spring. Hvor meget lægger man til hver gang?'})}
  const n=L===1?rn(3,20):rn(21,99),sw=Number(String(n).split('').reverse().join('')),hint='Tallene 13 til 19 ender på -teen. Tierne (20, 30, 40 …) ender på -ty. Mellem tierne sætter man en bindestreg.';
  if(t==='a'){const wr=[n+1,n-1,n+10,n-10,sw].filter(x=>x>0&&x<=100&&x!==n);
    return mc(`Hvilket tal er <b>${numW(n)}</b>?`,String(n),wr.map(String),L===1?3:4,{hint})}
  const wr=[numW(n+1),numW(n-1),n>=13&&n<=19?TENS[n-10]:(n+10<=100?numW(n+10):numW(n-2)),n>20?numW(n-10):numW(n+2),numW(sw)].filter(x=>x!==numW(n));
  return mc(`Hvordan skriver man <b>${n}</b> med bogstaver?`,numW(n),wr,L===1?3:4,{hint})});
const dagG=mk('dagG',L=>{
  const t=pick(['d','k','m']);
  if(t==='m'){const i=rn(0,11),a=MONTHS[(i+1)%12];return mc(`Hvilken måned kommer efter <b>${MONTHS[i]}</b>?`,a,MONTHS.filter(x=>x!==a),L===1?3:4,{hint:'Sig årets måneder i rækkefølge fra januar. Hvilken kommer lige efter?'})}
  const i=rn(0,6),after=t==='d',a=WD[(i+(after?1:6))%7][0];
  return mc(`Hvilken dag kommer ${after?'efter':'før'} <b>${WD[i][0]}</b>?`,a,WD.map(x=>x[0]).filter(x=>x!==a),L===1?3:4,{hint:`Sig ugens dage i rækkefølge fra mandag. Hvilken kommer lige ${after?'efter':'før'}?`})});
const prepS=strict([
[1,'The cat is ___ the box. (i kassen)','in','on','under','behind'],
[1,'The book is ___ the table. (på bordet)','on','in','under','behind'],
[1,'The ball is ___ the chair. (under stolen)','under','on','in','next to'],
[1,'The bird is ___ the tree. (i træet)','in','under','on','behind'],
[1,'The cup is ___ the table. (på bordet)','on','under','in','behind'],
[1,'The dog is ___ the bed. (under sengen)','under','in','on','next to'],
[2,'The bag is ___ the door. (bag døren)','behind','in','on','under'],
[2,'The lamp is ___ the bed. (ved siden af sengen)','next to','in','on','under'],
[2,'The teddy is ___ the box. (i kassen)','in','behind','under','next to'],
[2,'The shoes are ___ the sofa. (under sofaen)','under','on','in','next to'],
],'prepS','Hvilket ord passer?','Tænk på, hvor tingen er: ovenpå, inde i, nedenunder, bagved eller ved siden af? Læs det danske i parentesen.');
/* ---------- Egne opgavetyper (Avanceret) ---------- */
const nounType2=(o={})=>mk('nounType2',L=>{
  const by={c:[],p:[]};SS(o,L).forEach(s=>s.toks.forEach((t,i)=>{if(t.k==='n'||t.k==='e')by[t.k==='e'?'p':'c'].push([s,i])}));
  const k=pick(Object.keys(by).filter(x=>by[x].length)),[s,i]=pick(by[k]),N={c:'A common noun',p:'A proper noun'};
  const vis=s.toks.map((x,j)=>j===i?`<u><b>${x.w}</b></u>`:x.w).join(' ').replace(/ ([.,!?”])/g,'$1').replace(/“ /g,'“');
  return mc(`What kind of noun is the underlined word? ${en(vis)}`,N[k],Object.values(N),2,{hint:'Navne på bestemte personer, steder, dage og måneder har stort bogstav. Almindelige navneord er ting, dyr og personer i almindelighed.'})});
const NN=['table','garden','teacher','bridge','sandwich','puppy','bucket','window','castle','blanket','farmer','kitchen'],VV=['carry','arrive','borrow','collect','invite','chase','explore','gobble','squeeze','tiptoe'],AA=['shiny','quiet','tiny','brave','sticky','heavy','clever','gentle','fluffy','cheerful'];
const wordClass=mk('wordClass',L=>{
  const K={noun:NN,verb:VV,adjective:AA},k=pick(Object.keys(K)),a=pick(K[k]),others=Object.keys(K).filter(x=>x!==k),wr=[...sample(K[others[0]],1),...sample(K[others[1]],1),pick(K[pick(others)])];
  return mc(`Which of these words is ${k==='adjective'?'an':'a'} <b>${k}</b>?`,a,uniq(wr).filter(x=>x!==a),4,{hint:'Navneord er personer, dyr, steder og ting. Verber er det, man gør. Adjektiver beskriver et navneord.'})});
const aAn2=mk('aAn2',L=>{
  if(Math.random()<.5){const vow=Math.random()<.5,[w,e]=pick(vow?AN1:A1);return mc(`Choose <b>a</b> or <b>an</b>. ${en(`${GAP} ${w}`)}`,vow?'an':'a',['a','an'],2,{bigEmoji:e,hint:'Det er lyden i begyndelsen af ordet, der tæller. Starter ordet med a, e, i, o eller u, bruger man den ene form. Ellers den anden.'})}
  const [ad,ar]=pick(ADJA),[w,e]=pick([...AN1,...A1]);return mc(`Choose <b>a</b> or <b>an</b>. ${en(`${GAP} ${ad} ${w}`)}`,ar,['a','an'],2,{bigEmoji:e,hint:'Se på det ord, der kommer lige efter. Det er ikke altid navneordet, der står først.'})});
const PV=[['walk','walked','to school',0],['jump','jumped','on the bed',0],['play','played','football',0],['clap','clapped','loudly',0],['hop','hopped','over the log',0],['stop','stopped','at the gate',0],['carry','carried','a heavy box',0],['cry','cried','at the sad film',0],['bake','baked','a cake',0],['smile','smiled','at me',0],['dance','danced','at the party',0],['tidy','tidied','the room',0],['go','went','to the park',1],['see','saw','a fox',1],['eat','ate','an apple',1],['run','ran','to the bus',1],['make','made','a card',1],['have','had','a snack',1],['take','took','a photo',1],['come','came','home',1],['get','got','a prize',1],['sit','sat','on the grass',1],['give','gave','me a hug',1],['find','found','a coin',1],['swim','swam','in the lake',1],['write','wrote','a story',1],['drink','drank','some milk',1]];
const PT=['Yesterday','Last week','Yesterday','Last Saturday'];
const pastA=mk('pastA',L=>{const v=pick(PV);return tx(`Write the verb in the past tense. ${en(`${pick(PT)} ${pick(NAMES)} ${GAP} ${v[2]}. (${v[0]})`)}`,v[1],{hint:'Det skete i går eller før. Regelmæssige udsagnsord får -ed (eller -d, -ied, eller en dobbelt konsonant). Nogle få skifter helt form.'})});
const pastPick=mk('pastPick',L=>{const v=pick(PV),b=v[0],p=v[1],wr=uniq([b,sForm(b),b+'ing',b+'ed',b.replace(/e$/,'')+'ed',b+'d']).filter(x=>x!==p);
  return mc(`Choose the correct word. ${en(`${pick(PT)} ${pick(NAMES)} ${GAP} ${v[2]}.`)}`,p,wr,4,{hint:'Det skete i går eller før. Hvilken form af udsagnsordet fortæller om noget, der er sket?'})});
const wasWere=strict([
[3,'Yesterday I ___ at the beach.','was','were','is','are'],
[3,'The children ___ happy at the party.','were','was','is','am'],
[3,'My dad ___ tired last night.','was','were','are','am'],
[3,'Last week we ___ at my gran\'s house.','were','was','is','am'],
[3,'The cat ___ asleep on the sofa.','was','were','are','am'],
[3,'You ___ very quiet yesterday.','were','was','is','am'],
[3,'The apples ___ red and juicy.','were','was','is','am'],
[3,'It ___ a sunny day on Saturday.','was','were','are','am'],
[3,'Mia and Ben ___ late for school.','were','was','is','am'],
[3,'She ___ at the shop an hour ago.','was','were','are','am'],
],'wasWere','Choose the correct word.','Det skete i går eller før. Handler det om én person eller ting, eller om flere? Der er ét ord til én og ét til flere.');
const tenseA=mk('tenseA',L=>{const v=pick(PV),pres=Math.random()<.5,s=`${pick(NAMES)} ${pres?sForm(v[0]):v[1]} ${v[2]}.`;
  return mc(`Is this sentence in the present tense or the past tense? ${en(s)}`,pres?'Present':'Past',['Present','Past'],2,{hint:'Sker det nu eller tit? Eller er det allerede sket? Se på udsagnsordets form.'})});
const PRA=[['Tom','he'],['Mia','she'],['my dad','he'],['my mum','she'],['the ball','it'],['the cake','it'],['Tom and Mia','they'],['the girls','they'],['my sister and I','we'],['the boys','they']];
const PRV=[['likes','like','pizza'],['has','have','a red bike'],['plays','play','football'],['eats','eat','an apple'],['walks','walk','to school']];
const pronA=mk('pronA',L=>{const [r,a]=pick(PRA),pl=/^(they|we)$/.test(a),v=pick(PRV);
  return mc(`Which pronoun can replace <b>${r}</b>? ${en(`${cap(r)} ${pl?v[1]:v[0]} ${v[2]}.`)}`,a,['he','she','it','they','we'].filter(x=>x!==a),4,{hint:'Er det en dreng, en pige, en ting eller flere? Og er du selv med?'})});
const possA=strict([
[3,'Mia has a bike. It is ___ bike.','her','his','their','my'],
[3,'Tom has a hat. It is ___ hat.','his','her','their','my'],
[3,'Tom and Ben have a dog. It is ___ dog.','their','his','her','my'],
[3,'I have a cat. ___ cat is black.','My','Your','His','Her'],
[3,'You have a kite. ___ kite is red.','Your','My','His','Her'],
[3,'We have a house. It is ___ house.','our','their','your','his'],
[3,'Anna has a book. ___ book is new.','Her','His','Their','Our'],
[3,'The boys have a ball. ___ ball is old.','Their','His','Her','My'],
[3,'Dad has a car. It is ___ car.','his','her','their','your'],
[3,'Mum has a bag. It is ___ bag.','her','his','their','our'],
],'possA','Choose the correct word.','Hvem ejer tingen? Er det én dreng, én pige, flere personer eller dig selv?');
const aposA=strict([
[3,'This is ___ ball.',"Sam's",'Sams',"Sams'","Sam'is"],
[3,'The ___ tail is long.',"dog's",'dogs',"dog'es",'dogss'],
[3,'Where is ___ coat?',"Mia's",'Mias',"Mia'is","Mias'"],
[3,'Which sentence is correct?','The cats are asleep.',"The cat's are asleep.","The cats' are asleep.","The cats's are asleep."],
[3,'Which sentence is correct?',"Ali's bag is blue.",'Alis bag is blue.',"Ali'es bag is blue.","Alis' bag is blue."],
[3,'Which sentence is correct?','I have two books.',"I have two book's.","I have two books'.",'I have two bookes.'],
[3,'The ___ nest is in the tree.',"bird's",'birds','birdes',"birds's"],
[3,'Which sentence is correct?','The boys play football.',"The boy's play football.","The boys' play football.","The boyes play football."],
],'aposA','Choose the correct one.','Apostrof og s viser, at én ejer noget. Flertal med -s får slet ingen apostrof.');
const conjA=strict([
[3,'Tom likes apples, ___ he does not like pears.','but','and','because','or'],
[3,'We stayed inside ___ it was raining.','because','but','so','or'],
[3,'It was raining, ___ we took an umbrella.','so','but','because','or'],
[3,'Is it a cat ___ a dog?','or','and','because','so'],
[3,'Mia sings ___ Ben plays the drums.','and','but','because','or'],
[3,'I was tired, ___ I went to bed.','so','but','because','or'],
[3,'I wanted to swim, ___ the water was too cold.','but','and','so','because'],
[3,'She smiled ___ she was happy.','because','but','so','or'],
[3,'Wear a coat, ___ you will be cold.','or','and','because','so'],
[3,'Sam is small, ___ he is very strong.','but','and','so','because'],
[3,'The shop was closed, ___ we went home.','so','but','because','or'],
[3,'___ the bell rang, we went outside.','When','But','Because','Or'],
],'conjA','Choose the best joining word.','Læs sætningen med hvert ord. Lægger det noget til, viser det en modsætning, giver det en grund, en følge eller et valg?');
const riddleY=strict([
[3,'I am yellow and long. Monkeys love me.','a banana','an apple','a lemon','a carrot'],
[3,'I have four legs and I say moo.','a cow','a dog','a duck','a pig'],
[3,'I am white and cold. I fall from the sky in winter.','snow','rain','sand','milk'],
[3,'You wear me on your feet. I am soft and warm.','socks','a hat','gloves','a scarf'],
[3,'I have pages and a cover. You read me.','a book','a bag','a bed','a ball'],
[3,'I am hot and bright. I shine in the sky in the day.','the sun','the moon','a star','a lamp'],
[3,'I have two wheels and pedals.','a bike','a car','a bus','a boat'],
[3,'I tell you the time, and I have hands.','a clock','a book','a chair','a bag'],
[3,'I have a long neck and spots. I eat leaves from tall trees.','a giraffe','a zebra','a lion','a pig'],
[3,'I am small and I live in a hive. I make honey.','a bee','a bird','a fly','an ant'],
],'riddleY','Solve the riddle.','Læs ét ord ad gangen. Hvad passer på det hele?');
const wordParts2=strict([
[3,'Which word means "not happy"?','unhappy','dishappy','nohappy','imhappy'],
[3,'Which word means "not kind"?','unkind','dikind','nokind','imkind'],
[3,'Which word means "full of care"?','careful','careless','uncare','discare'],
[3,'Which word means "without a home"?','homeless','homeful','unhome','dishome'],
[3,'Which word means "full of joy"?','joyful','joyless','unjoy','dijoy'],
[3,'Which word means "to open a lock"?','unlock','dislock','inlock','nolock'],
[3,'Which word means "not tidy"?','untidy','distidy','notidy','imtidy'],
[3,'Which word means "full of colour"?','colourful','colourless','uncolour','colourous'],
[3,'Which word means "without a cloud"?','cloudless','cloudful','uncloud','discloud'],
[3,'Which word means "full of help"?','helpful','helpless','unhelp','dishelp'],
],'wordParts2','','Un- betyder ikke. -ful betyder fuld af. -less betyder uden.');
const oddA=mk('oddA',L=>{const ks=Object.keys(GRP),g=pick(ks),o=pick(ks.filter(k=>k!==g)),ws=sample(GRP[g],3),odd=pick(GRP[o]);
  return mc(`Which word does not belong with the others? ${en([...ws,odd].sort().join(', '))}`,odd,ws,4,{hint:'Find ud af, hvad tre af ordene har til fælles.'})});
/* ---------- Skriv selv (10 opgaver pr. spor) ---------- */
function skriv_(){return d=>mk('skriv',L=>{const av=L>=3,s=(av?SKA:SKB)[d];
  return {kind:'skriv',prompt:av?`<b>Write now.</b> ${s.p}`:`<b>Skriv selv.</b> ${s.p}`,answer:'(skriv selv)',min:av?25:6,checks:[...s.c,av?'I have read my text aloud to myself.':'Jeg har læst min tekst højt for mig selv.'],
    hint:av?'Skriv mindst 25 ord. Gå tjeklisten igennem til sidst.':'Skriv mindst 6 ord på engelsk. Gå tjeklisten igennem til sidst.',explain:''}})}
/* ---------- Del 1: Om mig og min familie ---------- */
side(0,1,null,'Text 1: This is me','Text 1: The New Girl','elaes',[[laes(T(0,0)),1,2,3],[oversaet(T(0,0)),1,2,4],[tryk('e',T(0,0)),1,2,3],[W1,1,2,3]],[[laes(T(0,0)),3],[tryk('e',T(0,0)),3],[whyCap(T(0,0)),4],[retTegn(T(0,0)),3]]);
side(0,2,'e2_be','I am, you are, he is','Capital letters','esaet',[[amIsAre,1,2,5],BO(E.e_be,1,2,4),[W1,1,2,4]],[[capPick,4],[whyCap(D(0)),4],[retTegn(D(0)),4],[tryk('e',D(0)),3]]);
side(0,3,null,'My family','Full stops and question marks','eord',[[W1,1,2,5],[S1,1,2,4],[amIsAre,1,2,4],[oversaet(D(0)),2,2,3]],[[slutTegn(D(0)),5],[retTegn(U(0)),4],[sentType,3]]);
side(0,4,null,'Text 2: My grandparents','Text 2: Sports Day','elaes',[[laes(T(0,1)),1,2,3],[oversaet(T(0,1)),1,2,4],[tryk('n',T(0,1)),1,2,3],[hulOrd(T(0,1)),1,2,3]],[[laes(T(0,1)),3],[tryk('e',T(0,1)),3],[whyCap(T(0,1)),4],[hulOrd(T(0,1)),4]]);
side(0,5,null,'I have a family','Names and the word I','esaet',[[haveHas,1,2,5],[capPick,1,2,4],[pron,1,1,3]],[[capPick,4],[tryk('e',D(0)),3],[whyCap(D(0)),3],[retTegn(D(0)),4]]);
side(0,6,null,'Fix the mistakes','Proofread','esaet',[[retTegn(D(0)),1,2,3],[retFejl('cap',fCap,D(0)),1,2,3],[amIsAre,2,2,4],[haveHas,1,2,4]],[[retFejl('cap',fCap,D(0)),3],[retFejl('stav',fStav,D(0)),3],[retTegn(U(0)),3],[slutTegn(D(0)),4]]);
side(0,7,null,'Have fun: Who is who?','Have fun: Riddles','eord',[[gaadeB,1,2,4],[oddOne,1,2,4],[W1,2,2,4],[raekke(D(0)),1,2,3]],[[riddleY,4],[oddA,4],[raekke(U(0)),4]]);
side(0,8,null,'Write: My family','Write now: My family','esaet',[skB(0),[amIsAre,1,2,4],[capPick,1,2,4],[haveHas,1,2,4],[retTegn(U(0)),1,2,3]],[skA(0),[retTegn(U(0)),3],[capPick,4],[slutTegn(U(0)),4],[raekke(U(0)),3]]);
/* Del 2: I skole */
side(1,1,null,'Text 1: My school bag','Text 1: The Market','elaes',[[laes(T(1,0)),1,2,3],[oversaet(T(1,0)),1,2,4],[tryk('n',T(1,0)),1,2,3],[aAn,1,1,4]],[[laes(T(1,0)),3],[tryk('f',T(1,0)),3],[nounType2(T(1,0)),4],[aAn2,3]]);
side(1,2,'e2_aa','a or an','Common and proper nouns','esaet',[[aAn,1,2,6],BO(E.e_aa,1,1,4),[W2,1,2,4]],[[tryk('f',D(1)),3],[nounType2(D(1)),4],[tryk('e',D(1)),3],[capPick,3]]);
side(1,3,'e2_nu','Numbers to 100','Using a and an','eord',[[tal,1,2,6],BO(E.e_ta,1,2,4),[EG.countEn,1,2,3]],[[aAn2,6],[nounType2(U(1)),4],[wordClass,3]]);
side(1,4,null,'Text 2: Our class','Text 2: The Little Library','elaes',[[laes(T(1,1)),1,2,3],[oversaet(T(1,1)),1,2,4],[tryk('n',T(1,1)),1,2,3],[hulOrd(T(1,1)),1,2,3]],[[laes(T(1,1)),3],[tryk('n',T(1,1)),3],[nounType2(T(1,1)),3],[hulOrd(T(1,1)),4]]);
side(1,5,null,'School things','Nouns and word classes','eord',[[W2,1,2,5],[S2,1,1,3],[aAn,2,2,4]],[[klasse(D(1)),5],[wordClass,4],[tryk('n',U(1)),3]]);
side(1,6,null,'Fix the mistakes','Proofread','esaet',[[retFejl('art',fArt,D(1)),1,2,3],[retFejl('cap',fCap,D(1)),1,2,3],[aAn,2,2,4]],[[retFejl('art',fArt,U(1)),3],[retFejl('stav',fStav,D(1)),3],[retFejl('cap',fCap,D(1)),3],[aAn2,3]]);
side(1,7,null,'Have fun: Odd one out','Have fun: Word puzzles','eord',[[oddOne,1,2,5],[gaadeB,1,2,4],[W2,2,2,4]],[[compound,4],[oddA,4],[riddleY,4]]);
side(1,8,null,'Write: My school bag','Write now: My classroom','esaet',[skB(1),[aAn,1,2,4],[W2,1,2,4],[tryk('n',U(1)),1,2,3]],[skA(1),[nounType2(U(1)),4],[aAn2,4],[wordClass,4]]);
/* Del 3: Farver og tøj */
side(2,1,null,'Text 1: My clothes','Text 1: The Pet Show','elaes',[[laes(T(2,0)),1,2,3],[oversaet(T(2,0)),1,2,4],[tryk('t',T(2,0)),1,2,3],[WCOL,1,2,3]],[[laes(T(2,0)),3],[tryk('t',T(2,0)),3],[adjPick,4],[klasse(T(2,0)),3]]);
side(2,2,'e2_cl','Clothes','Adjectives','eord',[BO(E.e_tj,1,2,4),[WCLO,1,2,5],[tryk('t',D(2)),1,2,3]],[[tryk('t',D(2)),4],[adjPick,4],[klasse(D(2)),4]]);
side(2,3,'e2_co','Colours','Comparing: -er and -est','eord',[BO(E.e_fa,1,2,4),[WCOL,1,2,4],[EG.colourOf,1,2,4]],[[comp,5],[compPick,4],[adjPick,3]]);
side(2,4,null,'Text 2: The rainbow','Text 2: The Race','elaes',[[laes(T(2,1)),1,2,3],[oversaet(T(2,1)),1,2,4],[tryk('t',T(2,1)),1,2,3],[hulOrd(T(2,1)),1,2,3]],[[laes(T(2,1)),3],[tryk('t',T(2,1)),3],[comp,4],[hulOrd(T(2,1)),4]]);
side(2,5,null,'Spell the colours','Good, better, best','eord',[[SCOL,1,2,5],[SCLO,1,2,4],[WCOL,2,2,4]],[[compPick,5],[comp,4],[synonym,3]]);
side(2,6,null,'Fix the mistakes','Proofread','esaet',[[retFejl('stav',fStav,D(2)),1,2,3],[retTegn(D(2)),1,2,3],[WCLO,2,2,4]],[[retFejl('adj',fAdj,D(2)),3],[retFejl('stav',fStav,D(2)),3],[compPick,4]]);
side(2,7,null,'Have fun: Opposites','Have fun: Opposites and synonyms','eord',[[oppB,1,2,5],[gaadeB,1,2,4],[oddOne,1,2,4]],[[synonym,5],[oppB,4],[riddleY,4]]);
side(2,8,null,'Write: My clothes','Write now: A pet','esaet',[skB(2),[tryk('t',U(2)),1,2,3],[WCLO,1,2,4],[adjPick,1,2,4]],[skA(2),[comp,4],[adjPick,4],[tryk('t',U(2)),3]]);
/* Del 4: Dyr og flertal */
side(3,1,null,'Text 1: On the farm','Text 1: The Farm Shop','elaes',[[laes(T(3,0)),1,2,3],[oversaet(T(3,0)),1,2,4],[tryk('n',T(3,0)),1,2,3],[plural,1,1,4]],[[laes(T(3,0)),3],[tryk('n',T(3,0)),3],[plural,4],[nounType2(T(3,0)),3]]);
side(3,2,'e2_pl','More than one','Plurals: -s and -es','esaet',[[plural,1,2,6],BO(E.e_fl,1,2,4),[W3,1,2,4]],[[plural,6],[pluralPick,4],[tryk('n',D(3)),3]]);
side(3,3,'e2_an','Animals','Plurals: -ies and tricky ones','eord',[BO(E.e_dy,1,2,4),[W3,1,2,5],[S3,1,2,4]],[[pluralPick,5],[plural,4],[retFejl('plur',fPlur,D(3)),3]]);
side(3,4,null,'Text 2: At the zoo','Text 2: Night at the Beach','elaes',[[laes(T(3,1)),1,2,3],[oversaet(T(3,1)),1,2,4],[tryk('n',T(3,1)),1,2,3],[hulOrd(T(3,1)),1,2,3]],[[laes(T(3,1)),3],[tryk('n',T(3,1)),3],[plural,4],[hulOrd(T(3,1)),4]]);
side(3,5,null,'There is, there are','There is, there are','esaet',[[amIsAre,1,2,4],[plural,1,2,4],[thereIs,1,2,4]],[[thereIs,4],[amIsAre,4],[plural,4]]);
side(3,6,null,'Fix the mistakes','Proofread','esaet',[[retFejl('plur',fPlur,D(3)),1,2,3],[plural,2,2,4],[amIsAre,1,2,4]],[[retFejl('plur',fPlur,D(3)),3],[retFejl('stav',fStav,D(3)),3],[retFejl('agree',fAgree,D(3)),3]]);
side(3,7,null,'Have fun: Animal riddles','Have fun: Riddles and plurals','eord',[[gaadeB,1,2,5],[oddOne,1,2,4],[plural,1,2,4]],[[riddleY,4],[oddA,4],[pluralPick,3]]);
side(3,8,null,'Write: Animals','Write now: Animals I like','esaet',[skB(3),[plural,1,2,4],[thereIs,1,2,4],[S3,1,2,4]],[skA(3),[plural,4],[pluralPick,4],[thereIs,4]]);
/* Del 5: Mad og udsagnsord */
side(4,1,null,'Text 1: Breakfast','Text 1: Saturday Morning','elaes',[[laes(T(4,0)),1,2,3],[oversaet(T(4,0)),1,2,4],[tryk('u',T(4,0)),1,2,3],[verbS,1,1,4]],[[laes(T(4,0)),3],[tryk('u',T(4,0)),3],[verbS,4],[klasse(T(4,0)),3]]);
side(4,2,'e2_hh','have or has','Verbs: doing words','esaet',[[haveHas,1,2,6],BO(E.e_hh,1,2,4),[W4,1,2,4]],[[tryk('u',D(4)),4],[klasse(D(4)),4],[wordClass,4]]);
side(4,3,'e2_fo','Food','Verbs: he plays, they play','eord',[BO(E.e_mt,1,2,4),[W4,1,2,5],[S4,1,2,4]],[[verbS,5],[agree3,5],[retFejl('agree',fAgree,D(4)),3]]);
side(4,4,null,'Text 2: At the market','Text 2: The Bakery','elaes',[[laes(T(4,1)),1,2,3],[oversaet(T(4,1)),1,2,4],[tryk('u',T(4,1)),1,2,3],[hulOrd(T(4,1)),1,2,3]],[[laes(T(4,1)),3],[tryk('u',T(4,1)),3],[agree3,4],[hulOrd(T(4,1)),4]]);
side(4,5,null,'I like, she likes','Subject and verb agreement','esaet',[[verbS,1,2,6],[haveHas,1,2,4],[act,1,2,4]],[[agree3,5],[verbS,4],[amIsAre,3]]);
side(4,6,null,'Fix the mistakes','Proofread','esaet',[[retFejl('agree',fAgree,D(4)),1,2,3],[verbS,1,2,4],[retFejl('stav',fStav,D(4)),1,1,3]],[[retFejl('agree',fAgree,U(4)),3],[retFejl('stav',fStav,D(4)),3],[agree3,4]]);
side(4,7,null,'Have fun: Yummy words','Have fun: Word building','eord',[[W4,1,2,5],[gaadeB,1,2,4],[oddOne,1,2,4]],[[compound,4],[riddleY,4],[oddA,4]]);
side(4,8,null,'Write: My favourite food','Write now: My weekend','esaet',[skB(4),[verbS,1,2,4],[haveHas,1,2,4],[tryk('u',U(4)),1,2,3]],[skA(4),[verbS,4],[agree3,4],[wordClass,4]]);
/* Del 6: Krop og følelser, datid */
side(5,1,null,'Text 1: My body','Text 1: The Snow Day','elaes',[[laes(T(5,0)),1,2,3],[oversaet(T(5,0)),1,2,4],[tryk('n',T(5,0)),1,2,3],[WBOD,1,2,3]],[[laes(T(5,0)),3],[tryk('u',T(5,0)),3],[pastA,4],[tenseA,3]]);
side(5,2,'e2_fe','Feelings','was and were','eord',[[WFEL,1,2,5],[SFEL,1,2,4],[amIsAre,1,2,4]],[[wasWere,6],[amIsAre,4],[tenseA,3]]);
side(5,3,'e2_bo','My body','Past tense: -ed','eord',[BO(E.e_kr,1,2,4),[WBOD,1,2,5],[SBOD,1,2,4]],[[pastA,5],[pastPick,4],[tenseA,3]]);
side(5,4,null,'Text 2: A bad day','Text 2: Last Summer','elaes',[[laes(T(5,1)),1,2,3],[oversaet(T(5,1)),1,2,4],[tryk('t',T(5,1)),1,2,3],[hulOrd(T(5,1)),1,2,3]],[[laes(T(5,1)),3],[tryk('u',T(5,1)),3],[pastPick,4],[hulOrd(T(5,1)),4]]);
side(5,5,null,'Body words','Irregular past verbs','eord',[[WBOD,1,2,5],[SBOD,2,2,4],[WFEL,2,2,4]],[[pastPick,6],[pastA,4],[tenseA,3]]);
side(5,6,null,'Fix the mistakes','Proofread','esaet',[[retFejl('stav',fStav,D(5)),1,2,3],[retTegn(D(5)),1,2,3],[amIsAre,1,2,4]],[[retFejl('past',fPast,D(5)),4],[retFejl('stav',fStav,D(5)),3],[pastPick,4]]);
side(5,7,null,'Have fun: Head to toe','Have fun: Word fun','eord',[[WBOD,1,2,5],[gaadeB,1,2,4],[oddOne,1,2,4]],[[riddleY,4],[synonym,4],[wordParts2,4]]);
side(5,8,null,'Write: Feelings and body','Write now: Last weekend','esaet',[skB(5),[amIsAre,1,2,4],[WFEL,1,2,4],[tryk('t',U(5)),1,2,3]],[skA(5),[pastA,4],[wasWere,4],[tenseA,4]]);
/* Del 7: Dage, venner og stedord */
side(6,1,null,'Text 1: My week','Text 1: The Lost Dog','elaes',[[laes(T(6,0)),1,2,3],[oversaet(T(6,0)),1,2,4],[tryk('e',T(6,0)),1,2,3],[dagG,1,1,4]],[[laes(T(6,0)),3],[tryk('p',T(6,0)),3],[pronA,4],[klasse(T(6,0)),3]]);
side(6,2,'e2_dm','Days and months','Pronouns: he, she, it, they','eord',[BO(E.e_dg,1,2,4),[dagG,1,2,5],[WWD,1,2,4]],[[pronA,6],[tryk('p',D(6)),4],[klasse(D(6)),3]]);
side(6,3,'e2_pr','he, she, it, they','Pronouns: my, your, his, her','esaet',[[pron,1,2,6],[tryk('p',D(6)),1,2,3],[W1,1,2,4]],[[possA,6],[pronA,4],[retFejl('pron',fPron,D(6)),3]]);
side(6,4,null,'Text 2: My birthday','Text 2: Our Class Garden','elaes',[[laes(T(6,1)),1,2,3],[oversaet(T(6,1)),1,2,4],[tryk('p',T(6,1)),1,2,3],[hulOrd(T(6,1)),1,2,3]],[[laes(T(6,1)),3],[tryk('p',T(6,1)),3],[possA,4],[hulOrd(T(6,1)),4]]);
side(6,5,'e2_my','my and your','Names and pronouns','esaet',[[poss,1,2,6],[pron,1,2,4],[WMN,1,2,4]],[[pronA,5],[possA,4],[tryk('p',D(6)),3]]);
side(6,6,null,'Fix the mistakes','Proofread','esaet',[[retFejl('pron',fPron,D(6)),1,2,3],[pron,1,2,4],[poss,1,2,4]],[[retFejl('pron',fPron,D(6)),4],[retFejl('stav',fStav,D(6)),3],[aposA,4]]);
side(6,7,null,'Have fun: Who is it?','Have fun: Apostrophes','eord',[[gaadeB,1,2,4],[WMN,1,2,4],[oddOne,1,2,4]],[[aposA,5],[riddleY,4],[synonym,3]]);
side(6,8,null,'Write: My week','Write now: A friend','esaet',[skB(6),[pron,1,2,4],[poss,1,2,4],[dagG,1,2,4]],[skA(6),[pronA,4],[possA,4],[aposA,4]]);
/* Del 8: Derhjemme og spørgsmål */
side(7,1,null,'Text 1: My room','Text 1: Welcome!','elaes',[[laes(T(7,0)),1,2,3],[oversaet(T(7,0)),1,2,4],[prepPos(T(7,0)),1,2,4],[prepS,1,1,4]],[[laes(T(7,0)),3],[sentType,4],[slutTegn(T(7,0)),4],[tryk('u',T(7,0)),3]]);
side(7,2,'e2_oi','on, in, under','Statements, questions and commands','esaet',[BO(E.e_pr,1,2,4),[prepS,1,2,5],[prepPos(D(7)),1,2,4]],[[sentType,6],[slutTegn(D(7)),5],[retTegn(D(7)),3]]);
side(7,3,'e2_qw','Question words','Question marks and exclamation marks','esaet',[[qWord,1,2,6],BO(E.e_sp,1,2,4),[WROOM,1,2,4]],[[slutTegn(U(7)),6],[sentType,4],[retTegn(U(7)),3]]);
side(7,4,null,'Text 2: Who is it?','Text 2: Zoo Quiz','elaes',[[laes(T(7,1)),1,2,3],[oversaet(T(7,1)),1,2,4],[slutTegn(T(7,1)),1,2,4],[hulOrd(T(7,1)),1,2,3]],[[laes(T(7,1)),3],[sentType,4],[hulOrd(T(7,1)),4],[slutTegn(T(7,1)),3]]);
side(7,5,null,'Room words','Making questions','eord',[[WROOM,1,2,5],[SROOM,1,2,4],[prepS,1,2,4]],[[qMake,5],[qWord,4],[sentType,3]]);
side(7,6,null,'Fix the mistakes','Proofread','esaet',[[retTegn(D(7)),1,2,3],[retFejl('cap',fCap,D(7)),1,2,3],[slutTegn(U(7)),2,2,4]],[[retTegn(D(7)),3],[retFejl('stav',fStav,D(7)),3],[retFejl('agree',fAgree,D(7)),3],[qMake,3]]);
side(7,7,null,'Have fun: Quiz time','Have fun: Question challenge','eord',[[qWord,1,2,4],[gaadeB,1,2,4],[oddOne,1,2,4]],[[qWord,4],[riddleY,4],[sentType,4]]);
side(7,8,null,'Write: My room','Write now: Questions and rules','esaet',[skB(7),[prepS,1,2,4],[qWord,1,2,4],[slutTegn(U(7)),1,2,4]],[skA(7),[sentType,4],[qMake,4],[slutTegn(U(7)),4]]);
/* Del 9: Leg, modsætninger og bindeord */
side(8,1,null,'Text 1: Big and small','Text 1: Picnic Plans','elaes',[[laes(T(8,0)),1,2,3],[oversaet(T(8,0)),1,2,4],[tryk('t',T(8,0)),1,2,3],[oppB,1,2,4]],[[laes(T(8,0)),3],[conjA,4],[joinS,3],[komma,3]]);
side(8,2,'e2_op','Opposites','and, but, because, so','eord',[[EG.opp,1,2,5],[oppB,1,2,4],[tryk('t',D(8)),1,2,3]],[[conjA,6],[joinS,5],[komma,3]]);
side(8,3,'e2_ac','Actions','Joining sentences','eord',[[act,1,2,6],[verbS,1,2,4],[oversaet(D(8)),2,2,3]],[[joinS,6],[conjA,5],[retTegn(D(8)),3]]);
side(8,4,null,'Text 2: At the playground','Text 2: The Toy Shop','elaes',[[laes(T(8,1)),1,2,3],[oversaet(T(8,1)),1,2,4],[tryk('u',T(8,1)),1,2,3],[hulOrd(T(8,1)),1,2,3]],[[laes(T(8,1)),3],[conjA,4],[hulOrd(T(8,1)),4],[komma,3]]);
side(8,5,null,'and and but','Commas in lists','esaet',[[conj,1,2,5],[komma,1,2,4],[oppB,1,2,4]],[[komma,5],[kommaMC,5],[conjA,3]]);
side(8,6,null,'Fix the mistakes','Proofread','esaet',[[retTegn(D(8)),1,2,3],[retFejl('stav',fStav,D(8)),1,2,3],[act,1,2,4]],[[retTegn(D(8)),3],[retFejl('stav',fStav,D(8)),3],[retFejl('mix',fMix,D(8)),3],[komma,3]]);
side(8,7,null,'Have fun: Move!','Have fun: Joining and spelling','eord',[[gaadeB,1,2,4],[oddOne,1,2,4],[act,1,2,5]],[[riddleY,4],[compound,4],[synonym,4]]);
side(8,8,null,'Write: Opposites','Write now: Likes and dislikes','esaet',[skB(8),[oppB,1,2,4],[act,1,2,4],[conj,1,2,4]],[skA(8),[conjA,4],[komma,4],[joinS,4]]);
/* Del 10: Vejr, historier og den store repetition */
side(9,1,'e2_rd','Read and answer','Text 1: The Secret Door','elaes',[[laes(T(9,0)),1,2,3],[oversaet(T(9,0)),1,2,4],[tryk('t',T(9,0)),1,2,3],[WWEA,1,2,3]],[[laes(T(9,0)),3],[trykReplik(T(9,0)),3],[whoSays(T(9,0)),3],[saidWord,4]]);
side(9,2,null,'Weather','Speech marks','eord',[[WWEA,1,2,6],[SWEA,1,2,4],[oppB,1,2,4]],[[speech,6],[trykReplik(D(9)),3],[whoSays(D(9)),4]]);
side(9,3,null,'Winter and summer','Contractions','eord',[[WWEA,1,2,5],[SWEA,1,2,4],[act,1,2,4]],[[contr,6],[speech,3],[whoSays(U(9)),3]]);
side(9,4,null,'Text 2: Snow!','Text 2: The Pirate Map','elaes',[[laes(T(9,1)),1,2,3],[oversaet(T(9,1)),1,2,4],[tryk('t',T(9,1)),1,2,3],[hulOrd(T(9,1)),1,2,3]],[[laes(T(9,1)),3],[trykReplik(T(9,1)),3],[whoSays(T(9,1)),3],[hulOrd(T(9,1)),4]]);
side(9,5,'e2_ts','Translate','Said-words','esaet',[[oversaet(U(9)),1,2,5],[oversaet(D(9)),1,2,4],[raekke(D(9)),1,2,3]],[[saidWord,6],[speech,4],[contr,3]]);
side(9,6,null,'Fix the mistakes','Proofread','esaet',[[retTegn(U(9)),1,2,3],[retFejl('stav',fStav,U(9)),1,2,4],[oversaet(D(9)),2,2,3]],[[retFejl('mix',fMix,U(9)),4],[retTegn(U(9)),3],[spellA,4]]);
side(9,7,null,'Have fun: Weather riddles','Have fun: Spelling bee','eord',[[gaadeB,1,2,4],[oddOne,1,2,4],[WWEA,1,2,5]],[[spellA,5],[wordParts2,4],[compound,4]]);
side(9,8,null,'Write and the big review','Write now and the big review','esaet',[skB(9),[amIsAre,1,2,3],[plural,1,2,3],[verbS,1,2,3],[pron,1,2,3]],[skA(9),[agree3,3],[pastPick,3],[pronA,3],[conjA,3],[contr,3]]);

TF.regHaefte(PB,PA,{sid:'eng',grade:2,old:'eg2',id:'eg2',prefix:'e2',title:'2. klasse',temaB:'Around me: ord med billeder, små sætninger og korte tekster',temaA:'Grammar and punctuation: ordklasser, datid, tegn og stavning på engelsk'});
TF.EH[2]={B:PB,A:PA,TB,TA,ALLB,ALLA};
})();

TF.KL.klar[2]=true;
