/* Tusindfryd: Matematik 0. klasse som hæfte (Basis og Avanceret), 10 dele á 8 sider.
   Basis = børnehaveklassens kompetenceområder (Fælles Mål): tal og mængder til 10 og sidst på året til 20, tælle,
   før/efter, flest/færrest, former, mønstre, placering, sammenligne længde/vægt/rumfang, enkle plus- og minus-historier,
   talvenner, mønter, ugedage og årstider, tællestreger og billeddiagrammer.
   Avanceret = (Australian Curriculum v9 Foundation / Excel Start Up Maths Foundation, men sværere): tal til 30,
   tiere og enere, plus og minus med tegn, dele i lige grupper, halv, flere 2D/3D-navne, mønstre med regel,
   måle med ikke-standard enheder, hele timer på uret, sortere og data.
   Børnene kan ikke læse endnu: alt fagligt står i prompt (læses op), korte sætninger, mange billeder, 2–3 svar på niveau 1. */
(function(){
const TF=(typeof window!=='undefined'?window:globalThis).TF;
const {rnd,pick,sample,shuffle,uniq,q,art}=TF,G=TF.MG;
const H=TF.dHaefte('m0',()=>null);
const {PB,PA,side2,NT}=H;
const GEN=TF.M0G={};
const nm=(n,f)=>{Object.defineProperty(f,'name',{value:'m0_'+n});GEN[n]=f;return f};
const cap=s=>s[0].toUpperCase()+s.slice(1);
const NAV=['Alma','Noah','Ida','Oscar','Freja','Karl','Liv','Malthe','Asta','Viggo','Ella','Aksel','Amina','Yusuf','Mille','Sami','Lærke','Omar','Sofia','Jonas','Nanna','Ali','Maja','Elias','Zainab','Lukas','Selma','Mikkel'];
const two=()=>sample(NAV,2);
/* [billede, flertal, bestemt flertal] */
const ITEM=[['🍎','æbler','æblerne'],['⭐','stjerner','stjernerne'],['🍓','jordbær','jordbærrene'],['🐟','fisk','fiskene'],['🚗','biler','bilerne'],['⚽','bolde','boldene'],['🦆','ænder','ænderne'],['🐝','bier','bierne'],['🎈','balloner','ballonerne'],['🍪','småkager','småkagerne'],['🐸','frøer','frøerne'],['🐢','skildpadder','skildpadderne'],['🦋','sommerfugle','sommerfuglene'],['🌸','blomster','blomsterne'],['🍌','bananer','bananerne'],['🐱','killinger','killingerne'],['🐶','hvalpe','hvalpene'],['🚲','cykler','cyklerne'],['🧁','muffins','muffinsene'],['🐞','mariehøns','mariehønsene'],['🥕','gulerødder','gulerødderne'],['🍐','pærer','pærerne'],['🐰','kaniner','kaninerne'],['🦀','krabber','krabberne'],['🐧','pingviner','pingvinerne']];
/* Tingene skal passe til handlingen: man giver ikke krabber væk, og småkager sætter sig ikke */
const ting=s=>ITEM.filter(x=>s.includes(x[0]));
const MAD=ting('🍎🍓🍪🍌🧁🥕🍐'),DEL=ting('🍎🍓🍪🍌🧁🥕🍐⚽🎈🌸'),KURV=ting('🍎🍓🍪🍌🧁🥕🍐⚽🌸'),SID=ting('🐸🦋🐱🐶🐞🐰🦆'),KOM=ting('🐟🚗🦆🐝🐸🐢🦋🐱🐶🚲🐞🐰🦀🐧');
const intet=e=>e==='🍎'||e==='🍓';
const navnRk=(N,h)=>`<div style="display:flex;gap:10px;align-items:center;margin:4px 0"><b style="font-size:18px;min-width:66px">${N}</b>${h}</div>`;
const pe=e=>`<span class="pe">${e}</span>`;
/* Tingens navn i bestemt form, fordi oplæsningen springer emojis over; »anden« lyder som talordet, så 🦆 er ikke med */
const best=e=>TF.EMN[e][1],STED=ITEM.filter(x=>x[0]!=='🦆');
const big=e=>`<div class="emo">${e}</div>`;
const rkL=l=>`<div class="rk">${l.map(x=>`<span>${x}</span>`).join('')}</div>`;
const rk=(n,e)=>rkL(Array.from({length:n},()=>e));
const rk2=(a,b,e,s='+',e2)=>`<div class="rk2">${rk(a,e)}<b>${s}</b>${rk(b,e2||e)}</div>`;
/* Ti-ramme: 2 rækker á 5 (eller 1 række á 5 ved total=5) */
const cellS='width:38px;height:38px;border:2px solid #22402a40;border-radius:6px;font-size:27px;line-height:34px;text-align:center;box-sizing:border-box';
const ramme=(n,e='🔴',total=10)=>`<div style="display:inline-grid;grid-template-columns:repeat(5,38px);gap:3px;padding:6px;border:3px solid #22402a;border-radius:10px;background:#fffdf4">${Array.from({length:total},(_,i)=>`<span style="${cellS}">${i<n?e:''}</span>`).join('')}</div>`;
const rammer=(n,e)=>`<div style="display:flex;gap:10px;flex-wrap:wrap;align-items:flex-start">${Array.from({length:Math.ceil(n/10)},(_,i)=>ramme(Math.min(10,n-i*10),e)).join('')}</div>`;
const near=(a,lo,hi)=>shuffle([a-1,a+1,a-2,a+2,a-3,a+3].filter(v=>v>=lo&&v<=hi));
/* Svar med tal: niveau 1 = klik (3 muligheder), niveau 2 = ofte klik, niveau 3 = oftest skriv selv */
const tal=(p,a,L,hint,o={},lo=0,hi=a+3)=>{
  const w=near(a,lo,hi),useMc=L===1||(L===2&&Math.random()<.5)||(L===3&&Math.random()<.15);
  if(useMc&&w.length>=2)return q.mc(p,a,w.slice(0,L===1?2:3),Object.assign({hint,count:L===1?3:4},o));
  return q.num(p,a,Object.assign({hint},o));
};
const mc=(p,c,w,L,hint,o={})=>q.mc(p,c,shuffle(uniq(w.map(String)).filter(x=>x!==String(c))),Object.assign({hint,count:L===1?3:4},o));
const jn=(p,yes,L,hint,o={})=>q.mc(p,yes?'Ja':'Nej',[yes?'Nej':'Ja'],Object.assign({hint,count:2},o));
const R3=(L,a,b,c)=>L===1?a:L===2?b:c;
/* Bank: [niveau, prompt, rigtigt, [forkerte], ledetråd, {ekstra}] eller en funktion, der giver en sådan række */
const bank=(n,items)=>nm(n,(L)=>{
  const pool=items.filter(it=>typeof it==='function'||it[0]<=L),top=pool.filter(it=>typeof it==='function'||it[0]===L);
  let it=(top.length&&Math.random()<.6)?pick(top):pick(pool);if(typeof it==='function')it=it(L);
  return mc(it[1],it[2],it[3],L,it[4],it[5]||{});
});

/* ================= Tælle og se ================= */
const tael=(n,R)=>nm(n,(L)=>{const [a,b]=R[L-1],k=rnd(a,b),[e,pl,best]=pick(ITEM);
  return tal(pick([`Hvor mange ${pl} er der?`,`Tæl ${best}. Hvor mange er der?`]),k,L,'Peg på hver enkelt, mens du tæller. Sig tallene højt.',{visual:rk(k,e)},1,b+1)});
/* R: [mindste, største antal, der skal tælles, og højst så mange af de andre]; altid mindst 2 af hver slags */
const taelKun=(n,R)=>nm(n,(L)=>{const [a,b,c]=R[L-1],[A,B]=sample(ITEM,2),x=rnd(a,b),y=rnd(2,c),l=shuffle([...Array(x).fill(A[0]),...Array(y).fill(B[0])]);
  return tal(`Her er både ${A[1]} og ${B[1]}. Hvor mange ${A[1]} er der?`,x,L,`Tæl kun ${A[2]}. Spring ${B[2]} over.`,{visual:rkL(l)},1,x+y+1)});
const findN=(n,R)=>nm(n,(L)=>{const [a,b]=R[L-1],k=rnd(a,b),[e,pl]=pick(ITEM),w=near(k,1,b+2);
  return mc(`Find billedet med ${k} ${pl}.`,rk(k,e),w.map(v=>rk(v,e)),L,'Tæl billederne et ad gangen. Hvilket billede har lige så mange?',{art:true})});
const rammeTael=nm('rammeTael',(L)=>{const e=pick(['🔴','🔵','🟡','🟢']),tot=L===1?5:10,k=rnd(1,tot-1),hj=k>5?'Den øverste række er fuld. Den er 5. Tæl videre derfra.':'Peg på hver prik, mens du tæller. De tomme felter skal du ikke tælle med.';
  if(L<3||Math.random()<.4)return tal('Hvor mange prikker er der i rammen?',k,L,hj,{visual:ramme(k,e,tot)},1,tot);
  return tal('Hvor mange felter er tomme?',tot-k,L,'Tæl de tomme felter, eller tæl op fra de fyldte til 10.',{visual:ramme(k,e,tot)},1,tot);});
const DICE='⚀⚁⚂⚃⚄⚅';
const terning=nm('terning',(L)=>{const k=rnd(1,6);
  if(L===1)return tal('Hvor mange prikker viser terningen?',k,L,'Tæl prikkerne på terningen.',{visual:big(DICE[k-1])},1,6);
  if(L===2)return mc(`Hvilken terning viser ${k}?`,pe(DICE[k-1]),near(k,1,6).slice(0,3).map(v=>pe(DICE[v-1])),L,'Tæl prikkerne på hver terning.',{art:true});
  const a=rnd(1,6),b=rnd(1,6);return tal('Du slår to terninger. Hvor mange prikker er der i alt?',a+b,L,'Tæl prikkerne på den første, og tæl så videre på den næste.',{visual:big(DICE[a-1]+' '+DICE[b-1])},2,12);});
const ligeMange=nm('ligeMange',(L)=>{const [A,B]=sample(ITEM,2),a=rnd(1,L===1?5:L===2?8:10),eq=Math.random()<.4;let b=eq?a:rnd(1,L===1?5:L===2?8:10);if(!eq&&b===a)b=a%5+1;
  const vis=`<div class="rk2">${rk(a,A[0])}${rk(b,B[0])}</div>`;
  if(L===1)return jn(`Er der lige mange ${A[1]} og ${B[1]}?`,a===b,L,'Peg på ét af hvert, to og to. Er der nogen tilovers?',{visual:vis});
  if(a===b)return jn(`Er der lige mange ${A[1]} og ${B[1]}?`,true,L,'Tæl hver slags for sig. Får du det samme tal?',{visual:vis});
  const x=a>b?A:B,y=a>b?B:A;return tal(`Hvor mange flere ${x[1]} end ${y[1]} er der?`,Math.abs(a-b),L,TF.parVink(x[1],y[1],Math.min(a,b)),{visual:vis,skill:'minus'},1,10);});

/* ================= Tal i rækkefølge ================= */
const efter=(n,R)=>nm(n,(L)=>{const mx=R[L-1],k=rnd(1,mx-1),f=L===1?rnd(0,1):rnd(0,2);
  if(f===0)return tal(`Hvilket tal kommer lige efter ${k}?`,k+1,L,'Tæl ét frem: sig tallet og så det næste.',{},0,mx+1);
  if(f===1&&k>1)return tal(`Hvilket tal kommer lige før ${k}?`,k-1,L,'Tæl ét tilbage.',{},0,mx);
  const m=rnd(2,mx-1);return tal(`Hvilket tal ligger mellem ${m-1} og ${m+1}?`,m,L,'Sig tallene i rækkefølge. Hvilket tal er i midten?',{},0,mx+1)});
/* hop: siderne »Tæl i hop« springer altid; hoppene begynder på et tal i tabellen (0, 5, 10 …), aldrig fx 4, 9, 14 */
const raekkeMangler=(n,mx,hop)=>nm(n,(L)=>{
  const st=hop||(L===3&&mx>=8&&Math.random()<.6)?pick(hop?[2,2,5,5,10]:[2,5].filter(s=>s*4<=mx)):1,down=L>=2&&Math.random()<.4&&st===1;
  const len=5,start=down?rnd(len,mx):st*rnd(0,Math.max(0,Math.floor((mx-(len-1)*st)/st)));
  const seq=Array.from({length:len},(_,i)=>down?start-i:start+i*st),hole=rnd(1,len-2),ans=seq[hole];
  const vis=`<div class="pat" style="font-size:32px;letter-spacing:2px">${seq.map((v,i)=>i===hole?'<b>?</b>':v).join(', ')}</div>`;
  const hint=st>1?`Tallene springer ${st} ad gangen. Se på de to tal ved siden af hullet.`:down?'Tallene bliver mindre for hver gang. Tæl baglæns.':'Tallene bliver ét større for hver gang. Sig rækken højt.';
  return tal('Hvilket tal mangler i rækken?',ans,L,hint,{visual:vis},0,mx+2)});
const storst=(n,R)=>nm(n,(L)=>{const mx=R[L-1],big_=Math.random()<.5;
  if(L===1){const a=rnd(0,mx),b=a===mx?a-1:a+rnd(1,Math.min(3,mx-a));return mc(`Hvilket tal er ${big_?'størst':'mindst'}: ${a} eller ${b}?`,big_?Math.max(a,b):Math.min(a,b),[big_?Math.min(a,b):Math.max(a,b)],L,big_?'Tæl fra nul. Det tal, du kommer til sidst, er størst.':'Tæl fra nul. Det tal, du kommer til først, er mindst.')}
  const s=sample(Array.from({length:mx+1},(_,i)=>i),3),ans=big_?Math.max(...s):Math.min(...s);
  return mc(`Hvilket tal er ${big_?'størst':'mindst'}: ${s.join(', ')}?`,ans,s.filter(v=>v!==ans),L,big_?'Tæl fra nul. Det tal, du kommer til sidst, er størst.':'Tæl fra nul. Det tal, du kommer til først, er mindst.')});
const tegn=nm('tegn',(L)=>{const a=rnd(0,L===1?10:L===2?20:30),b=Math.random()<.2?a:Math.max(0,Math.min(L===1?10:L===2?20:30,a+pick([-5,-3,-2,-1,1,2,3,5])));
  const s=a>b?'>':a<b?'<':'=',ans=`${a} ${s} ${b}`;
  return mc('Krokodillen vil have det største tal. Munden vender mod det største. Er tallene ens, skal der stå et lighedstegn. Hvad er rigtigt?',ans,[`${a} > ${b}`,`${a} < ${b}`,`${a} = ${b}`],L,'Munden åbner mod det tal, der er størst. Lighedstegnet er to lige streger.',{count:3})});
/* Over 10: hver femte streg er længere, og 10, 20 og 30 står på linjen, så man ikke skal tælle 29 ens streger */
const linje=(mx,v)=>{if(mx<=10)return art.numberline(0,mx,1,v);
  const d=mx>20?17:20,W=mx*d+44;let b=`<line x1="14" y1="42" x2="${W-14}" y2="42" stroke="#22402a" stroke-width="3"/>`;
  for(let i=0;i<=mx;i++){const x=22+i*d,h=i%10===0?15:i%5===0?12:6;b+=`<line x1="${x}" y1="${42-h}" x2="${x}" y2="${42+h}" stroke="#22402a" stroke-width="${i%5===0?3:2}"/>`;
    if(i%10===0)b+=`<text x="${x}" y="79" text-anchor="middle" font-size="21" font-weight="700" fill="#22402a">${i===v?'?':i}</text>`;
    if(i===v)b+=`<path d="M${x} 24 l-9 -17 h18z" fill="#d6402b"/>`}
  return `<svg class="art" width="${W}" viewBox="0 0 ${W} 86" role="img" aria-hidden="true" style="width:100%;max-width:${W}px">${b}</svg>`};
const talLinjeQ=(n,R)=>nm(n,(L)=>{const mx=R[L-1],v=rnd(1,mx-1),op=Math.ceil(v/10)*10,ned=mx>10&&v%10>=7;
  return tal('Hvilket tal peger pilen på?',v,L,ned?`Find ${op} på linjen. Tæl så én streg tilbage ad gangen, til du når pilen.`:`Start ved ${mx>10?op-10:0}. Hver streg er ét mere. Tæl, til du når pilen.`,{visual:linje(mx,v),skill:'tal'},0,mx)});
const hoerTal=(n,R)=>nm(n,(L)=>{const mx=R[L-1],k=rnd(0,mx);
  return mc(`Find tallet ${k===1?'én':TF.talord(k)}.`,k,near(k,0,mx+1),L,k?'Sig tallet langsomt, og tæl op, til du hører det igen.':'Det tal betyder, at der ikke er nogen.')});
const ordenN=nm('ordenN',(L)=>{const n=L===1?4:5,l=sample(ITEM,n).map(x=>x[0]),i=rnd(0,n-1),ORD=['første','anden','tredje','fjerde','femte'];
  const w=shuffle([...Array(n).keys()].filter(x=>x!==i)).slice(0,3).map(j=>pe(l[j]));
  return mc(`Hvilket billede er nummer ${i+1} i rækken? Rækken starter ved pilen.`,pe(l[i]),w,L,'Tæl fra start: første, anden, tredje …',{art:true,visual:`<div class="ko"><b>start →</b>${l.map(e=>`<span>${e}</span>`).join('')}</div>`})});

/* ================= Regning ================= */
/* [ting, der passer til historien, historien] */
const PLUS=[[KOM,(N,M,a,b,p)=>`Der er ${a} ${p}. Der kommer ${b} til. Hvor mange ${p} er der nu?`],
  [DEL,(N,M,a,b,p)=>`${N} har ${a} ${p}. ${M} giver ${N} ${b} ${p} mere. Hvor mange ${p} har ${N} nu?`],
  [KURV,(N,M,a,b,p)=>`I en kurv er der ${a} ${p}. I en anden kurv er der ${b} ${p}. Hvor mange ${p} er der i alt?`],
  [ITEM,(N,M,a,b,p)=>`${N} tegner ${a} ${p}. ${M} tegner ${b} ${p}. Hvor mange ${p} har de tegnet i alt?`],
  [SID,(N,M,a,b,p)=>`Der sidder ${a} ${p} i en række. ${b} ${p} sætter sig også. Hvor mange er der nu?`]];
const MINUS=[[KOM,(N,M,a,b,p)=>`Der er ${a} ${p}. ${b} af dem forsvinder. Hvor mange ${p} er der tilbage?`],
  [DEL,(N,M,a,b,p)=>`${N} har ${a} ${p}. ${N} giver ${b} til ${M}. Hvor mange ${p} har ${N} tilbage?`],
  [ITEM,(N,M,a,b,p)=>`${N} tegner ${a} ${p}, men visker ${b} ud. Hvor mange ${p} er der tilbage?`],
  [KURV,(N,M,a,b,p)=>`Der er ${a} ${p} på et bord. ${N} tager ${b}. Hvor mange ${p} er der tilbage?`]];
const rkAf=(a,b,e)=>`<div class="rk">${Array.from({length:a},(_,i)=>`<span style="${i>=a-b?'opacity:.25':''}">${e}</span>`).join('')}</div>`;
const hist=(n,op,R)=>nm(n,(L)=>{const mx=R[L-1],[N,M]=two(),pl=op==='p'||(op==='pm'&&Math.random()<.5);
  if(L===3&&Math.random()<.4){ /* sammenligning: flere / færre */
    const [e,p]=pick(DEL),a=rnd(2,mx-3),b=rnd(1,Math.min(5,mx-a)),mere=op==='p'||(op!=='m'&&Math.random()<.5)||a<=b;
    return tal(`${N} har ${a} ${p}. ${M} har ${b} ${mere?(b===1?'mere':'flere'):'færre'} end ${N}. Hvor mange ${p} har ${M}?`,mere?a+b:a-b,L,mere?`${M} har lige så mange som ${N} og ${b} til. Læg til.`:`${M} har ikke helt så mange som ${N}. Træk ${b} fra.`,{skill:mere?'plus':'minus',visual:`<div>${navnRk(N,rk(a,e))}${navnRk(M,'<b style="font-size:28px">?</b>')}</div>`},0,mx+3)}
  if(pl){const a=rnd(2,mx-1),b=rnd(1,mx-a),[I,f]=pick(PLUS),[e,p]=pick(I);return tal(f(N,M,a,b,p),a+b,L,'Læg de to bunker sammen. Tæl dem alle, eller tæl videre fra den første bunke.',{skill:'plus',visual:rk2(a,b,e)},0,mx+2)}
  const a=rnd(3,mx),b=rnd(1,a-1),[I,f]=pick(MINUS),[e,p]=pick(I);return tal(f(N,M,a,b,p),a-b,L,'De blege på billedet er væk. Tæl dem, der er tilbage.',{skill:'minus',visual:rkAf(a,b,e)},0,mx+1)});
const regn=(n,op,R)=>nm(n,(L)=>{const mx=R[L-1],pl=op==='p'||(op==='pm'&&Math.random()<.5);
  if(pl){const a=rnd(1,mx-1),b=rnd(1,mx-a);
    if(L===3&&mx>=8&&a+b<mx&&Math.random()<.4){const c=rnd(1,Math.min(4,mx-a-b));return tal(`Hvad er ${a} plus ${b} plus ${c}?`,a+b+c,L,'Læg to tal sammen først. Læg så det sidste til.',{eq:`${a} + ${b} + ${c} = ?`,skill:'plus'},0,mx+3)}
    return tal(`Hvad er ${a} plus ${b}?`,a+b,L,'Start ved det største tal, og tæl videre.',{eq:`${a} + ${b} = ?`,skill:'plus',visual:L<3?art.dots(a,b,'+'):''},0,mx+2)}
  const a=rnd(2,mx),b=rnd(1,a-1);
  return tal(`Hvad er ${a} minus ${b}?`,a-b,L,'Start ved det første tal, og tæl baglæns.',{eq:`${a} − ${b} = ?`,skill:'minus',visual:L<3?art.dots(a-b,b,'−'):''},0,mx+1)});
/* Over 10 mangler der højst 5, så man kan tælle skridtene på fingrene */
const mgl=(n,op,R)=>nm(n,(L)=>{const mx=R[L-1];
  if(op==='p'||(op==='pm'&&Math.random()<.5)){const s=rnd(3,mx),a=rnd(s>10?s-5:1,s-1);
    return tal(`Hvilket tal mangler? ${a} + ? = ${s}`,s-a,L,`Start ved ${a}. Hvor mange skridt skal du tælle op for at nå ${s}?`,{eq:`${a} + ? = ${s}`,skill:'plus',visual:art.dots(a,null)},0,mx)}
  const a=rnd(3,mx),b=rnd(1,a>10?5:a-1);return tal(`Hvilket tal mangler? ${a} − ? = ${a-b}`,b,L,`Start ved ${a}. Hvor mange skridt skal du tælle ned for at nå ${a-b}?`,{eq:`${a} − ? = ${a-b}`,skill:'minus'},0,mx)});
const venne=(n,tot)=>nm(n,(L)=>{const a=rnd(tot>10?11:1,tot-1),e=pick(['🔴','🔵','🟡','🟢']);
  if(L===1)return tal(`Rammen skal være fuld. Hvor mange mangler der for at nå ${tot}?`,tot-a,L,'Tæl de tomme felter.',{visual:ramme(a,e,tot),skill:'plus'},1,tot);
  if(L===2)return tal(`${a} plus hvad er ${tot}?`,tot-a,L,tot>10?'Tæl de tomme felter i rammen.':`Du skal op til ${tot}. Hvor langt er der?`,{eq:`${a} + ? = ${tot}`,visual:tot>10?ramme(a,e,tot):'',skill:'plus'},0,tot);
  const x=rnd(tot>10?11:1,tot-1),ans=`${x} og ${tot-x}`,w=[];for(let i=0;i<8;i++){const y=rnd(tot>10?11:1,tot-2),z=tot-y+pick([-2,-1,1,2]);if(y+z!==tot&&z>0)w.push(`${y} og ${z}`)}
  return mc(`Hvilke to tal giver ${tot}, når du lægger dem sammen?`,ans,w,L,`Læg de to tal sammen, ét par ad gangen. Får du ${tot}?`,{skill:'plus'})});
const tegnQ=(n,mx)=>nm(n,(L)=>{const pl=Math.random()<.5,m=R3(L,Math.min(mx,6),Math.min(mx,10),mx),a=pl?rnd(1,m-1):rnd(2,m),b=pl?rnd(1,m-a):rnd(1,a-1),c=pl?a+b:a-b;
  return mc(`Hvilket tegn mangler? ${a} ? ${b} = ${c}`,pl?'plus (+)':'minus (−)',[pl?'minus (−)':'plus (+)'],L,'Se på svaret. Er det større eller mindre end det første tal?',{eq:`${a} ? ${b} = ${c}`,skill:pl?'plus':'minus',count:2})});
const merMindre=(n,mx)=>nm(n,(L)=>{const a=rnd(2,mx-1),b=rnd(1,Math.min(3,L+1)),mere=Math.random()<.55||a-b<0;
  return tal(`Hvad er ${b} ${mere?'mere':'mindre'} end ${a}?`,mere?a+b:a-b,L,mere?`Mere betyder, at du skal tælle frem. Start ved ${a}.`:`Mindre betyder, at du skal tælle tilbage. Start ved ${a}.`,{skill:mere?'plus':'minus'},0,mx+3)});
const dobbelt=nm('dobbelt',(L)=>{const [e,p]=pick(ITEM),a=rnd(1,L===1?4:L===2?7:10);
  if(L===1)return tal(`Dobbelt så mange er to ens bunker. Her er ${a} ${p}. Hvor mange ${p} er der i to ens bunker?`,2*a,L,'Tæl bunken to gange: først én bunke og så en bunke til.',{visual:rk(a,e),skill:'plus'},0,2*a+3);
  if(L===2||Math.random()<.5)return tal(`Hvad er det dobbelte af ${a}?`,2*a,L,'Det dobbelte er det samme tal to gange.',{eq:`${a} + ${a} = ?`,skill:'plus'},0,2*a+3);
  return tal(`Hvad er halvdelen af ${2*a}?`,a,L,'Del i to lige store bunker. Hvor mange er der i hver?',{skill:'gd'},0,a+4)});
const halvQ=nm('halvQ',(L)=>{const [e,p]=pick(DEL),en=intet(e)?'ét':'én',a=rnd(1,L===1?3:L===2?5:10),[N,M]=two();
  if(L===1)return tal(`${N} og ${M} deler ${2*a} ${p} lige. Hvor mange får hver?`,a,L,`Giv ${en} til hver. Bliv ved, til der ikke er flere.`,{visual:rk(2*a,e),skill:'gd'},1,a+3);
  if(L===2)return tal(`${2*a} ${p} bliver delt i to lige store bunker. Hvor mange er der i hver bunke?`,a,L,`Læg ${en} i hver bunke. Bliv ved, til der ikke er flere.`,{visual:rk(2*a,e),skill:'gd'},1,a+3);
  return tal(`Hvad er halvdelen af ${2*a}?`,a,L,'Del i to lige store bunker. Hvor mange er der i hver?',{skill:'gd'},0,a+4)});
const fordel=nm('fordel',(L)=>{const [e,p]=pick(DEL),en=intet(e)?'ét':'én',[N,M]=two(),k=pick(L===1?[2]:L===2?[2,3]:[2,3,4,5]),per=rnd(1,L===3?4:3),tot=k*per;
  if(L<3||Math.random()<.5)return tal(`${tot} ${p} skal deles lige mellem ${k} børn. Hvor mange får hvert barn?`,per,L,`Giv ${en} til hvert barn. Bliv ved, til der ikke er flere.`,{visual:`<div>${rk(tot,e)}<div style="font-size:30px">${'🧒'.repeat(k)}</div></div>`,skill:'gd'},1,per+3);
  const lige=Math.random()<.5,a=rnd(2,7),b=lige?a:a+(a>3&&Math.random()<.5?-1:1)*rnd(1,2);
  return jn(`${N} og ${M} deler ${a+b} ${p}. ${N} får ${a}, og ${M} får ${b}. Er det lige fordelt?`,lige,L,'Lige fordelt betyder, at de får lige mange.',{visual:`<div>${navnRk(N,rk(a,e))}${navnRk(M,rk(b,e))}</div>`,skill:'gd'})});
const GRP=[['poser','pose','🍎🍌🍐🥕⚽'],['kasser','kasse','🍎🍌🍐🥕⚽'],['tallerkener','tallerken','🍎🍓🍪🧁'],['æsker','æske','🍓🍪🧁']];
const grupperQ=nm('grupperQ',(L)=>{const [c,c1,I]=pick(GRP),[e,p]=pick(ting(I)),g=rnd(2,L===1?3:5),per=pick(L===1?[1,2]:[2,3,5]);
  return tal(`Der er ${g} ${c} med ${per} ${p} i hver. Hvor mange ${p} er der i alt?`.replace(/(tallerkener.*) i hver/,'$1 på hver'),g*per,L,`Tæl én ${c1} ad gangen, og læg tallene sammen.`,{visual:art.things(g,per,e),skill:'plus'},1,g*per+4)});
const vaelgStyk=nm('vaelgStyk',(L)=>{const [N]=two(),[e,p]=pick(DEL),pl=Math.random()<.5,a=rnd(3,9),b=rnd(1,Math.min(4,pl?12-a:a-1,a-1)),c=pl?a+b:a-b;
  const txt=pl?`${N} har ${a} ${p}. Så får ${N} ${b} mere.`:`${N} har ${a} ${p}. ${b} af dem forsvinder.`,ans=`${a} ${pl?'+':'−'} ${b}`;
  return mc(`${txt} Hvilket regnestykke passer?`,ans,[`${a} ${pl?'−':'+'} ${b}`,pl?`${a+1} + ${b}`:`${a-1} − ${b}`,`${a} ${pl?'+':'−'} ${b+1}`],L,pl?'Der kommer flere. Hvilket tegn bruger du, når der kommer flere?':'Der forsvinder nogle. Hvilket tegn bruger du, når noget forsvinder?',{visual:pl?rk2(a,b,e):rkAf(a,b,e),skill:pl?'plus':'minus'})});
const kobling=nm('kobling',(L)=>{const a=rnd(2,L===3?9:7),b=rnd(1,Math.min(5,a-1)),s=a+b;
  const ans=`${a} + ${b} = ${s}`,w=[`${s} − ${b} = ${a}`,`${a} − ${b} = ${a-b}`,`${s} + ${b} = ${s+b}`];
  return mc(`Hvilket regnestykke har ${s} som svar og bruger plus?`,ans,w.filter((x,i)=>i!==0),L,'Se på svaret til sidst i regnestykket. Er der plus i det?',{skill:'plus',count:3})});
const sammeSvar=nm('sammeSvar',(L)=>{const a=rnd(1,5),b=rnd(1,5),s=a+b,c=rnd(0,s),d=s-c;
  return tal(`Begge sider skal give det samme: ${a} + ${b} = ${c} + ?`,d,L,'Regn først den venstre side. Hvad skal den højre side så give?',{eq:`${a} + ${b} = ${c} + ?`,skill:'plus'},0,10)});
const plusNul=bank('plusNul',[[1,'Hvad er 5 plus 0?','5',['0','6','50'],'At lægge nul til gør ingenting. Tallet bliver ved med at være det samme.'],
  [1,'Hvad er 7 minus 0?','7',['0','6','70'],'At trække nul fra ændrer ikke på tallet.'],
  [2,'Hvad er 4 minus 4?','0',['4','8','1'],'Tager du alle væk, hvor mange er der så tilbage?'],
  [2,'Hvad er 0 plus 6?','6',['0','60','5'],'Du lægger ingenting til seks.'],
  [3,'Hvad er 9 minus 9 plus 3?','3',['9','12','6'],'Regn fra venstre mod højre. Hvad er 9 minus 9 først?'],
  [3,'Hvad er 10 minus 10?','0',['10','20','1'],'Tager du alle ti væk, hvad er der så tilbage?']]);

/* ================= Tiere og enere ================= */
const tiereRamme=(n,R)=>nm(n,(L)=>{const [a,b]=R[L-1],k=rnd(a,b),e=pick(['🔴','🔵','🟡','🟢','⭐']);
  return tal('Der er ti i en fuld ramme. Hvor mange er der i alt?',k,L,'Tæl de fulde rammer som 10, 20 … og tæl så resten.',{visual:rammer(k,e),skill:'tal'},1,k+3)});
const klodserTE=(n,mx)=>nm(n,(L)=>{const v=rnd(10,mx),t=Math.floor(v/10),o=v%10;
  return tal(`Hvilket tal viser ${o?'klodserne':t>1?'stængerne':'stangen'}?`,v,L,o?'Hver lang stang er 10. Hver lille klods er 1. Tæl stængerne først.':t>1?'Hver lang stang er 10. Tæl i tiere.':'Tæl de små felter i stangen.',{visual:art.base10(0,t,o),skill:'tal'},1,mx)});
const tiEn=(n,mx)=>nm(n,(L)=>{const v=rnd(10,mx),T=Math.floor(v/10),O=v%10,f=L===1?0:rnd(0,3);
  if(f===0||v<10)return tal(`${T} ${T===1?'tier':'tiere'} og ${O} ${O===1?'ener':'enere'} er det samme som hvilket tal?`,v,L,'Tiere først: 10, 20 … Læg så enerne til.',{skill:'tal'},1,mx+3);
  if(f===1)return tal(`Hvor mange tiere er der i ${v}?`,T,L,'Tallets første ciffer fortæller, hvor mange tiere der er.',{skill:'tal'},0,mx/10+2);
  if(f===2)return tal(`${v} er ${T} ${T===1?'tier':'tiere'} og hvor mange enere?`,O,L,'Tallets sidste ciffer fortæller, hvor mange enere der er.',{skill:'tal'},0,9);
  return mc(`Hvilket tal er ${T} ${T===1?'tier':'tiere'} og ${O} ${O===1?'ener':'enere'}?`,v,[O*10+T,v+10,v-1,v+1].filter(x=>x>0&&x!==v),L,'Tiere står først, og enere står til sidst.',{skill:'tal'})});
const tiPlus=(n,mx)=>nm(n,(L)=>{const T=rnd(1,Math.floor(mx/10)-1),O=rnd(1,9),f=rnd(0,L===1?0:1);
  if(f===0)return tal(`Hvad er ${T*10} plus ${O}?`,T*10+O,L,T>1?`${T*10} er ${T} hele tiere. Tæl enerne videre derfra.`:'10 er en hel tier. Tæl enerne videre derfra.',{eq:`${T*10} + ${O} = ?`,skill:'plus'},1,mx+2);
  return tal(`${T*10+O} er ${T*10} og hvor mange mere?`,O,L,`Tag ${T*10} væk fra ${T*10+O}. Hvad er der tilbage?`,{eq:`${T*10} + ? = ${T*10+O}`,skill:'plus'},1,10)});
const tiAfstand=nm('tiAfstand',(L)=>{const v=rnd(1,L===3?27:17),up=Math.random()<.5;
  return mc(`Hvilket tal er 10 ${up?'mere':'mindre'} end ${v+(up?0:10)}?`,up?v+10:v,[v+(up?0:10)+(up?1:-1),up?v+9:v+1,v+11].map(x=>Math.max(0,x)),L,'Når du lægger 10 til eller trækker 10 fra, er det kun tieren, der ændrer sig.',{skill:'tal'})});

/* ================= Former ================= */
const FLAD={cirkel:['en cirkel',0],trekant:['en trekant',3],kvadrat:['et kvadrat',4],rektangel:['et rektangel',4],femkant:['en femkant',5],sekskant:['en sekskant',6],ottekant:['en ottekant',8]};
const poolF=L=>L===1?['cirkel','trekant','kvadrat']:L===2?['cirkel','trekant','kvadrat','rektangel']:['cirkel','trekant','kvadrat','rektangel','femkant','sekskant'];
/* Et kvadrat er også et rektangel, og en terning er også en kasse: de må ikke begge være et rigtigt svar */
const formNavn=nm('formNavn',(L)=>{const p=poolF(L),n=pick(p);
  return mc('Hvad hedder figuren?',cap(n),p.filter(x=>x!==n&&!(n==='kvadrat'&&x==='rektangel')).map(cap),L,n==='kvadrat'||n==='rektangel'?'Figuren har fire hjørner. Er alle siderne lige lange, eller er to af dem længere?':'Tæl siderne og hjørnerne. Er figuren rund, eller har den hjørner?',{visual:art.shape(n),skill:'form'})});
const FHINT={cirkel:'Den er helt rund og har ingen hjørner.',trekant:'Den har tre hjørner. Tæl hjørnerne på figurerne.',kvadrat:'Den har fire hjørner, og alle siderne er lige lange.',rektangel:'Den har fire hjørner, og to af siderne er længere end de andre.',femkant:'Den har fem hjørner. Tæl hjørnerne på figurerne.',sekskant:'Den har seks hjørner. Tæl hjørnerne på figurerne.'};
const formFind=nm('formFind',(L)=>{const p=poolF(L),n=pick(p),w=p.filter(x=>x!==n&&!(n==='rektangel'&&x==='kvadrat'));if(w.length<3&&L>1)w.push('femkant');
  return mc(`Find ${FLAD[n][0]}.`,art.shape(n),w.map(x=>art.shape(x)),L,FHINT[n],{art:true,skill:'form'})});
const hjoerner=nm('hjoerner',(L)=>{const n=pick(L===1?['trekant','kvadrat']:L===2?['trekant','kvadrat','rektangel','femkant']:['trekant','kvadrat','femkant','sekskant','ottekant']),w=pick(['hjørner','sider']);
  return tal(`Hvor mange ${w} har ${FLAD[n][0]}?`,FLAD[n][1],L,w==='sider'?'Tæl siderne rundt, én ad gangen. Sæt en finger på startstedet.':'Et hjørne er der, hvor to sider mødes. Tæl dem rundt.',{visual:art.shape(n),skill:'form'},0,9)});
const F3=[['kugle','kugle'],['terning','kube'],['cylinder','cylinder'],['kegle','kegle'],['kasse','kasse'],['pyramide','pyramide']];
const F3H={kugle:'Figuren er rund hele vejen rundt og kan trille alle steder hen.',terning:'Figuren har seks flader. De er alle lige store.',cylinder:'Figuren har en cirkel i hver ende.',kegle:'Figuren har én spids og en rund bund.',kasse:'Figuren har seks flader. De er ikke alle lige store.',pyramide:'Siderne er trekanter, der mødes i en spids.'};
const form3d=nm('form3d',(L)=>{const p=L===1?F3.slice(0,4):F3,[n,k]=pick(p);
  return mc('Hvad hedder figuren?',cap(n),p.filter(x=>x[0]!==n&&!(n==='terning'&&x[0]==='kasse')).map(x=>cap(x[0])),L,F3H[n],{visual:art.shape(k),skill:'form'})});
const VER={kugle:['⚽','🏀','🌍','🍊'],terning:['🎲','🧊'],cylinder:['🥫','🔋','🧻'],kegle:['🍦'],kasse:['📦','🎁']};
const formHverdag=nm('formHverdag',(L)=>{const ks=Object.keys(VER),n=pick(L===1?['kugle','terning','cylinder','kasse']:ks),e=pick(VER[n]),ud=n==='terning'?'kasse':n==='kasse'?'terning':pick(['terning','kasse']);
  return mc(`Hvilken figur ligner det her? ${e}`,cap(n),ks.filter(x=>x!==n&&x!==ud).map(cap),L,'Se på tingens form. Er den rund, har den en spids, eller har den flade sider?',{bigEmoji:e,skill:'form'})});
const TR=nm('trille',(L)=>{const r=Math.random()<.5,k=r?pick(['kugle','cylinder','kegle']):pick(['terning','kasse','pyramide']);
  const ans=cap(k),w=r?['terning','kasse','pyramide']:['kugle','cylinder','kegle'];
  return mc(`Hvilken figur kan ${r?'trille':'IKKE trille'}?`,ans,w.map(cap),L,r?'Figurer med en rund side kan trille.':'Figurer med kun flade sider vil blive liggende.',{skill:'form',count:L===1?2:4})});
const taelFormer=(n,R)=>nm(n,(L)=>{const mx=R[L-1],S=[['🔴','cirkler'],['🔺','trekanter'],['🟦','kvadrater'],['🟩','kvadrater']].slice(0,3),ks=sample([['🔴','cirkler'],['🔺','trekanter'],['🟦','kvadrater']],L===1?2:3);
  const cnt=ks.map(()=>rnd(1,Math.max(2,Math.floor(mx/2)))),l=shuffle(ks.flatMap((k,i)=>Array(cnt[i]).fill(k[0]))),i=rnd(0,ks.length-1);
  return tal(`Hvor mange ${ks[i][1]} er der?`,cnt[i],L,'Tæl kun én slags figur ad gangen.',{visual:rkL(l),skill:'form'},1,mx+2)});
/* Den retvinklede trekant har to forskellige korte sider (70 og 125), så den ikke selv kan foldes */
const SKTRE=TF.svg(160,160,'<polygon points="45,15 45,140 115,140" fill="#8fd0f2" stroke="#22402a" stroke-width="4"/>','shape');
const foldQ=nm('foldQ',(L)=>{const s=pick(['hjerte','kvadrat','cirkel','rektangel']);
  return mc('Du folder en figur på midten, så de to halvdele dækker hinanden helt. Hvilken figur kan du folde sådan?',art.shape(s),[art.shape('parallelogram'),SKTRE],L,'Tænk, at du folder langs en streg. Ligger kanterne lige oven på hinanden?',{art:true,skill:'form',count:L===1?2:3})});
/* Avanceret: vælg den halvdel, der mangler. (Antal symmetriakser hører til i de større klasser) */
const spejlHalv=nm('spejlHalv',()=>G.symmetri(2));
const dele2=nm('dele2',(L)=>{const sym=Math.random()<.5,x=sym?100:rnd(0,1)?60:140;
  const f=`<svg class="art" width="200" viewBox="0 0 200 110" aria-hidden="true"><rect x="10" y="10" width="180" height="90" fill="#ffe28a" stroke="#22402a" stroke-width="4"/><line x1="${x}" y1="10" x2="${x}" y2="100" stroke="#d6402b" stroke-width="5" stroke-dasharray="8 5"/></svg>`;
  return jn('Den røde streg deler figuren i to dele. Er de to dele lige store?',sym,L,'Er den ene del større end den anden? Se, om stregen er midt i figuren.',{visual:f,skill:'form'})});

/* ================= Mønstre ================= */
const SETS=[['🔴','🔵','🟡','🟢'],['🔺','🟦','⭕','⭐'],['🐶','🐱','🐭','🐸'],['👏','🦶','🙌','👂'],['🍎','🍌','🍓','🍇'],['☀️','☁️','🌧️','❄️']];
const PER=L=>L===1?['AB']:L===2?['AAB','ABB','ABC','AB']:['AABB','ABBC','AABC','ABCB','ABC'];
const moenstQ=(n,mode)=>nm(n,(L)=>{const set=sample(pick(SETS),4),per=pick(mode==='ab'?['AB']:PER(L)),ks=[...new Set(per)],map={};ks.forEach((k,i)=>map[k]=set[i]);
  const len=L===1?5:L===2?rnd(6,8):rnd(8,10),seq=Array.from({length:len},(_,i)=>map[per[i%per.length]]),sp=x=>`<span class="pe">${x}</span>`;
  const mid=L>=2&&Math.random()<.4,hole=mid?rnd(2,len-2):len,ans=mid?seq[hole]:map[per[len%per.length]];
  const vis=`<div class="pat">${seq.map((x,i)=>i===hole?'<b>?</b>':sp(x)).join('')}${mid?'':'<b>?</b>'}</div>`;
  return mc(mid?'Hvilket billede mangler i mønstret?':'Hvad kommer så i mønstret?',sp(ans),set.filter(x=>x!==ans).map(sp),L,'Find den del, som gentager sig igen og igen. Sig den højt.',{visual:vis,art:true,skill:'tal'})});
const MNAVN={'🔴':'røde cirkler','🔵':'blå cirkler','🟡':'gule cirkler','🟢':'grønne cirkler','🔺':'trekanter','🟦':'firkanter','⭕':'ringe','⭐':'stjerner','🐶':'hunde','🐱':'katte','🐭':'mus','🐸':'frøer','👏':'hænder, der klapper,','🦶':'fødder','🙌':'løftede hænder','👂':'ører','🍎':'æbler','🍌':'bananer','🍓':'jordbær','🍇':'klaser vindruer','☀️':'sole','☁️':'skyer','❄️':'snefnug'};
/* 🌧️ er ikke med: en regnsky er også en sky */
const moenstTael=nm('moenstTael',(L)=>{const set=sample(pick(SETS).filter(x=>MNAVN[x]),3),per=pick(L===1?['AB']:['AB','AAB','ABC']),ks=[...new Set(per)],map={};ks.forEach((k,i)=>map[k]=set[i]);
  const len=L===1?rnd(4,8):rnd(per.length*2,8),seq=Array.from({length:len},(_,i)=>map[per[i%per.length]]),t=pick(ks),c=seq.filter(x=>x===map[t]).length;
  return tal(`Hvor mange ${MNAVN[map[t]]} ${map[t]} er der i mønstret?`,c,L,'Peg på hvert billede i rækken, og tæl kun dem, der ser sådan ud.',{visual:`<div class="pat">${seq.map(x=>`<span class="pe">${x}</span>`).join('')}</div>`,skill:'tal'},1,len)});
/* Det forkerte billede kommer først på plads 5, så mønstret er vist to gange; før det kan rækken selv være et nyt mønster */
const moenstFejl=nm('moenstFejl',(L)=>{const set=sample(pick(SETS),3),len=L===1?6:8,seq=Array.from({length:len},(_,i)=>set[i%2]),k=rnd(4,len-1);seq[k]=set[2];
  return mc('Ét billede passer ikke ind i mønstret. Hvilket?',pe(set[2]),[pe(set[0]),pe(set[1])],L,'Mønstret skifter mellem to billeder. Hvilket billede kommer kun én gang?',{visual:`<div class="pat">${seq.map(pe).join('')}</div>`,art:true,skill:'tal'})});
const moenstPeriode=nm('moenstPeriode',(L)=>{const set=sample(pick(SETS),3),per=pick(['AB','AAB','ABC','ABBC'].slice(0,L===2?3:4)),ks=[...new Set(per)],map={};ks.forEach((k,i)=>map[k]=set[i]);
  const seq=Array.from({length:per.length*3},(_,i)=>map[per[i%per.length]]);
  return tal('Der er et stykke, som gentager sig i mønstret. Hvor mange billeder er der i det stykke?',per.length,L,'Find det sted, hvor mønstret begynder forfra. Tæl billederne før det.',{visual:`<div class="pat">${seq.map(pe).join('')}</div>`,skill:'tal'},1,6)});
const voksFig=nm('voksFig',(L)=>{const st=L===3?pick([1,2]):1,a=rnd(1,2),e=pick(['🟦','🍎','⭐','🔵']),k=[a,a+st,a+2*st];
  const vis=`<div class="pat" style="display:flex;gap:20px;align-items:flex-end;flex-wrap:wrap">${k.map(v=>`<span style="font-size:28px">${rk(v,e)}</span>`).join('')}<b>?</b></div>`;
  return tal(`Hver figur har flere end den før. Hvor mange er der i den næste figur?`,a+3*st,L,`Hvor mange kommer der til hver gang? Se på forskellen mellem figurerne.`,{visual:vis,skill:'tal'},1,a+3*st+3)});

/* ================= Placering ================= */
const raekkeQ=nm('raekkeQ',(L)=>{const n=L===1?3:5,l=sample(STED,n).map(x=>x[0]),vis=`<div class="ko">${l.map(e=>`<span>${e}</span>`).join('')}</div>`,i=rnd(0,n-1);
  const f=L===1?rnd(0,1):rnd(0,3);
  if(f===0||(f===1&&n===3&&false)){const left=Math.random()<.5,a=left?0:n-1;return mc(`Hvilket billede står yderst til ${left?'venstre':'højre'}?`,pe(l[a]),l.filter((_,j)=>j!==a).map(pe),L,'Venstre er den side, hvor vi begynder at læse. Højre er den anden side.',{visual:vis,art:true,skill:'form'})}
  if(f===1){const j=rnd(1,n-2);return mc(`Hvilket billede står i midten?`,pe(l[Math.floor(n/2)]),l.filter((_,x)=>x!==Math.floor(n/2)).map(pe),L,'I midten er der lige mange på hver side.',{visual:vis,art:true,skill:'form'})}
  if(f===2){const j=rnd(1,n-2);return mc(`Hvilket billede står mellem ${best(l[j-1])} og ${best(l[j+1])}? ${l[j-1]} ${l[j+1]}`,pe(l[j]),l.filter((_,x)=>x!==j).map(pe),L,'Find de to billeder i rækken. Hvad står mellem dem?',{visual:vis,art:true,skill:'form'})}
  const j=rnd(0,n-2),r=Math.random()<.5;if(r)return mc(`Hvilket billede står lige til højre for ${best(l[j])}? ${l[j]}`,pe(l[j+1]),l.filter((_,x)=>x!==j+1&&x!==j).map(pe),L,'Find billedet først. Gå så ét skridt mod højre.',{visual:vis,art:true,skill:'form'});
  const k=rnd(1,n-1);return mc(`Hvilket billede står lige til venstre for ${best(l[k])}? ${l[k]}`,pe(l[k-1]),l.filter((_,x)=>x!==k-1&&x!==k).map(pe),L,'Find billedet først. Gå så ét skridt mod venstre.',{visual:vis,art:true,skill:'form'})});
const stakQ=nm('stakQ',(L)=>{const l=sample(STED,L===1?3:4).map(x=>x[0]),vis=`<div style="display:flex;flex-direction:column;align-items:center;font-size:42px;line-height:1.15">${l.map(e=>`<span>${e}</span>`).join('')}</div>`,n=l.length;
  const f=rnd(0,L===1?1:3);
  if(f===0){const i=rnd(1,n-1);return mc(`Hvad er lige over ${best(l[i])}? ${l[i]}`,pe(l[i-1]),l.filter((_,x)=>x!==i-1&&x!==i).map(pe),L,'Over betyder højere oppe i billedet.',{visual:vis,art:true,skill:'form'})}
  if(f===1){const i=rnd(0,n-2);return mc(`Hvad er lige under ${best(l[i])}? ${l[i]}`,pe(l[i+1]),l.filter((_,x)=>x!==i+1&&x!==i).map(pe),L,'Under betyder længere nede i billedet.',{visual:vis,art:true,skill:'form'})}
  if(f===2){const t=Math.random()<.5;return mc(`Hvad er ${t?'øverst':'nederst'}?`,pe(t?l[0]:l[n-1]),l.filter((_,x)=>x!==(t?0:n-1)).map(pe),L,t?'Øverst er det, der er højest oppe.':'Nederst er det, der er længst nede.',{visual:vis,art:true,skill:'form'})}
  const i=rnd(1,n-2);return mc(`Hvad er mellem ${best(l[i-1])} og ${best(l[i+1])}? ${l[i-1]} ${l[i+1]}`,pe(l[i]),l.filter((_,x)=>x!==i).map(pe),L,'Find de to billeder. Hvad er der imellem dem?',{visual:vis,art:true,skill:'form'})});
const koeQ=nm('koeQ',(L)=>{const [N1,N2,N3]=sample(['🧒','👧','👦','🧑','👩','👨'],3),l=sample(['🐶','🐱','🐰','🐻','🐸'],L===1?3:4),vis=`<div class="ko"><b>🚪</b>${l.map(e=>`<span>${e}</span>`).join('')}</div>`,n=l.length;
  const i=rnd(0,n-1),f=Math.random()<.5;
  if(i===n-1||(f&&i>0)){return mc(`Dyrene står i kø ved døren. Hvem står lige foran ${best(l[i])} ${l[i]}, tættere på døren?`,pe(l[i-1]),l.filter((_,x)=>x!==i-1&&x!==i).map(pe),L,'Foran er den, der er tættere på døren.',{visual:vis,art:true,skill:'form'})}
  return mc(`Dyrene står i kø ved døren. Hvem står lige bagved ${best(l[i])} ${l[i]}, længere væk fra døren?`,pe(l[i+1]),l.filter((_,x)=>x!==i+1&&x!==i).map(pe),L,'Bagved er den, der er længere væk fra døren.',{visual:vis,art:true,skill:'form'})});
const dybdeQ=nm('dybdeQ',(L)=>{const l=sample(['🌳','🏠','🐕','🚗','🐄','⛺'],3),vis=`<div style="display:flex;flex-direction:column;align-items:center;gap:0;font-size:44px;line-height:1.1;background:#e9f4d8;border-radius:12px;padding:8px 18px">${l.map((e,i)=>`<span style="font-size:${28+i*10}px">${e}</span>`).join('')}<small style="font-size:13px;color:#555">nærmest dig</small></div>`;
  if(Math.random()<.5)return mc(`Billedet viser tre ting. Det nederste er tættest på dig. Hvad står foran den ting, der er i midten?`,pe(l[2]),[pe(l[0])],L,'Foran er tættere på dig. Se længere ned i billedet.',{visual:vis,art:true,skill:'form',count:2});
  return mc(`Billedet viser tre ting. Det nederste er tættest på dig. Hvad står bagved den ting, der er i midten?`,pe(l[0]),[pe(l[2])],L,'Bagved er længere væk fra dig. Se længere op i billedet.',{visual:vis,art:true,skill:'form',count:2})});

/* ================= Måling ================= */
const COL=[['røde','#e04a3a'],['blå','#3f6fe0'],['grønne','#2ea56a'],['gule','#f2b81c']];
const stolpe=nm('stolpe',(L)=>{const k=L===1?2:L===2?3:4,cs=sample(COL,k),vals=sample([2,3,4,5,6,7,8,9],k),vert=Math.random()<.5,mx=Math.random()<.5;
  const a=vals.indexOf(mx?Math.max(...vals):Math.min(...vals));
  const bars=vert?`<div style="display:flex;gap:14px;align-items:flex-end;height:130px;padding:0 8px;border-bottom:4px solid #22402a">${cs.map((c,i)=>`<div style="width:42px;height:${vals[i]*13}px;background:${c[1]};border-radius:6px 6px 0 0"></div>`).join('')}</div>`
    :`<div style="display:flex;flex-direction:column;gap:8px;border-left:4px solid #22402a;padding:4px 0">${cs.map((c,i)=>`<div style="height:24px;width:${vals[i]*28}px;background:${c[1]};border-radius:0 6px 6px 0"></div>`).join('')}</div>`;
  const w=vert?(mx?'højest':'lavest'):(mx?'længst':'kortest');
  return mc(`Hvilken ${vert?'søjle':'bjælke'} er ${w}?`,`Den ${cs[a][0]}`,cs.filter((_,i)=>i!==a).map(c=>`Den ${c[0]}`),L,vert?'Se, hvor højt hver søjle når op. Alle står på samme linje.':'Se, hvor langt hver bjælke når ud. De starter alle ved den samme streg.',{visual:bars,skill:'form'})});
const stoerrelse=nm('stoerrelse',(L)=>{const [e,p]=pick(ITEM),k=L===1?2:3,sz=sample([22,34,50,68],k),pos=['til venstre','i midten','til højre'],mx=Math.random()<.5,a=sz.indexOf(mx?Math.max(...sz):Math.min(...sz)),P=k===2?['til venstre','til højre']:pos;
  return mc(`Her er ${k===2?'to':'tre'} ${p}. ${intet(e)?'Hvilket':'Hvilken'} er ${mx?'størst':'mindst'}?`,cap(P[a]),P.filter((_,i)=>i!==a).map(cap),L,`Se, hvad der fylder ${mx?'mest':'mindst'}.`,{visual:`<div style="display:flex;gap:18px;align-items:flex-end">${sz.map(s=>`<span style="font-size:${s}px;line-height:1">${e}</span>`).join('')}</div>`,skill:'form'})});
const enhed=(w,h)=>`<span style="display:inline-block;width:${w}px;height:${h}px;background:#7fb2ee;border:2px solid #22402a;box-sizing:border-box"></span>`;
const staenger=(k,col)=>`<div style="height:26px;width:${k*34}px;background:${col};border:3px solid #22402a;border-radius:6px;box-sizing:border-box"></div><div style="display:flex;margin-bottom:8px">${Array.from({length:k},()=>enhed(34,26)).join('')}</div>`;
const maalMed=nm('maalMed',(L)=>{const [c1,c2]=sample(COL,2),a=rnd(2,9);let b=rnd(2,9);while(b===a)b=rnd(2,9);
  if(L===1)return tal(`Hvor mange klodser lang er den ${c1[0]} stang?`,a,L,'Tæl klodserne under stangen, én ad gangen.',{visual:`<div>${staenger(a,c1[1])}</div>`,skill:'form'},1,10);
  const vis=`<div>${staenger(a,c1[1])}${staenger(b,c2[1])}</div>`,mx=Math.random()<.5;
  if(L===2)return mc(`Hvilken stang er ${mx?'længst':'kortest'}, den ${c1[0]} eller den ${c2[0]}?`,`Den ${((a>b)===mx?c1:c2)[0]}`,[`Den ${((a>b)===mx?c2:c1)[0]}`],L,`Tæl klodserne under hver stang. Den ${mx?'længste':'korteste'} har ${mx?'flest':'færrest'} klodser.`,{visual:vis,skill:'form',count:2});
  return tal(`Den ${(a>b?c1:c2)[0]} stang er længst. Hvor mange klodser længere er den end den ${(a>b?c2:c1)[0]}?`,Math.abs(a-b),L,'Tæl klodserne under hver stang. Træk det mindste tal fra det største.',{visual:vis,skill:'minus'},1,10)});
const SK=(l,r,t)=>{const y1=70+18*t,y2=70-18*t,cont=(c,x,y)=>{const rows=typeof c==='string'?[...c.matchAll(/./gu)].map(m=>m[0]):c;const lines=[];const o=rows.length%3;if(o)lines.push(rows.slice(0,o).join(''));for(let i=o;i<rows.length;i+=3)lines.push(rows.slice(i,i+3).join(''));/* fuld række nederst, så intet svæver */return lines.map((s,i)=>`<text x="${x}" y="${y-8-(lines.length-1-i)*34}" font-size="32" text-anchor="middle">${s}</text>`).join('')};
  return TF.svg(300,170,`<polygon points="150,100 125,158 175,158" fill="#8a5526" stroke="#22402a" stroke-width="3"/><line x1="40" y1="${y1}" x2="260" y2="${y2}" stroke="#22402a" stroke-width="7" stroke-linecap="round"/><line x1="12" y1="${y1+4}" x2="128" y2="${y1+4}" stroke="#22402a" stroke-width="5" stroke-linecap="round"/><line x1="172" y1="${y2+4}" x2="288" y2="${y2+4}" stroke="#22402a" stroke-width="5" stroke-linecap="round"/>${cont(l,70,y1+4)}${cont(r,230,y2+4)}`,'skaal')};
const TUNGP=[['🐘','🐭'],['🚗','⚽'],['🏠','🍎'],['🐴','🐱'],['🍉','🍒'],['🚌','🚲'],['🐻','🐦'],['📦','🪶']];
const skaalQ=nm('skaalQ',(L)=>{
  if(L===1){const [h,l]=pick(TUNGP),left=Math.random()<.5;
    return mc('Vægten viser, hvad der er tungest. Hvilken side er tungest?',left?'Venstre side':'Højre side',[left?'Højre side':'Venstre side'],L,'Den tunge side af vægten går ned.',{visual:SK(left?h:l,left?l:h,left?1:-1),skill:'form',count:2})}
  const [e,pl]=pick([['🍎','æblet'],['🍌','bananen'],['🍐','pæren'],['⚽','bolden'],['🧸','bamsen']]),n=rnd(2,6);
  if(L===2)return tal(`Vægten er i balance. ${cap(pl)} vejer lige så meget som klodserne. Hvor mange klodser vejer ${pl}?`,n,L,'I balance betyder, at begge sider vejer lige meget. Tæl klodserne.',{visual:SK(e,'🧱'.repeat(n),0),skill:'form'},1,8);
  const m=rnd(1,5),k=rnd(m+1,6);
  return tal(`Æblet vejer ${m} klodser. Bamsen vejer ${k} klodser. Hvor mange klodser mere vejer bamsen end æblet?`,k-m,L,`Hvor langt er der fra ${m} op til ${k}?`,{visual:SK('🍎','🧱'.repeat(m),0)+SK('🧸','🧱'.repeat(k),0),skill:'minus'},1,6)});
const glas=lv=>`<svg class="art" viewBox="0 0 70 100" aria-hidden="true" style="width:70px"><rect x="12" y="${88-lv*18}" width="46" height="${lv*18}" fill="#7fb2ee"/><path d="M10 10v78h50v-78" fill="none" stroke="#22402a" stroke-width="4"/></svg>`;
const fyldQ=nm('fyldQ',(L)=>{
  if(L===3){const a=rnd(2,8);let b=rnd(2,8);while(b===a)b=rnd(2,8);
    return tal(`En kande fyldes af ${a} glas vand. En skål fyldes af ${b} glas vand. Hvor mange glas mere rummer ${a>b?'kanden':'skålen'} end ${a>b?'skålen':'kanden'}?`,Math.abs(a-b),L,`Hvor langt er der fra ${Math.min(a,b)} op til ${Math.max(a,b)}?`,{skill:'minus'},1,10)}
  const k=L===1?2:3,lv=sample([1,2,3,4],k),mx=Math.random()<.5,a=lv.indexOf(mx?Math.max(...lv):Math.min(...lv)),vis=`<div style="display:flex;gap:18px;align-items:flex-end">${lv.map((v,i)=>`<div style="text-align:center">${glas(v)}<b style="font-size:22px">${i+1}</b></div>`).join('')}</div>`;
  return mc(`Der er ${k} glas med vand. De er nummereret. Hvilket glas har ${mx?'mest':'mindst'} vand i?`,`Glas ${a+1}`,lv.map((_,i)=>`Glas ${i+1}`).filter((_,i)=>i!==a),L,'Se, hvor højt vandet står i hvert glas.',{visual:vis,skill:'form'})});
const tungLet=bank('tungLet',[[1,'Er en elefant tung eller let? 🐘','Tung',['Let'],'Tænk på, om du kan løfte den.',{count:2}],[1,'Er en fjer let eller tung? 🪶','Let',['Tung'],'Tænk på, om du kan blæse den væk.',{count:2}],
  [1,'Er en bil tung eller let? 🚗','Tung',['Let'],'Tænk på, om du kan løfte den.',{count:2}],[1,'Er en sommerfugl let eller tung? 🦋','Let',['Tung'],'Tænk på, om du kan mærke den, når den lander på din hånd.',{count:2}],
  [2,'Hvad er tungest: et æble eller en bil? 🍎 🚗','En bil',['Et æble'],'Prøv at forestille dig at løfte dem begge.',{count:2}],[2,'Hvad er lettest: en elefant eller en mus? 🐘 🐭','En mus',['En elefant'],'Hvem kan du let løfte med en hånd?',{count:2}],
  [3,'Hvad er tungest: en hest, en kat eller en mus? 🐴 🐱 🐭','En hest',['En kat','En mus'],'Forestil dig, at du løfter dem. Hvem kan du slet ikke løfte?'],[3,'Hvad er lettest: en bus, en cykel eller et løbehjul? 🚌 🚲 🛴','Et løbehjul',['En bus','En cykel'],'Hvilken af de tre kan du nemmest løfte?']]);
const laengdeHv=bank('laengdeHv',[[1,'Hvad er længst: en slange eller en larve? 🐍 🐛','En slange',['En larve'],'Tænk på, hvem der fylder mest i længden.',{count:2}],[1,'Hvad er kortest: en bus eller en cykel? 🚌 🚲','En cykel',['En bus'],'Hvad fylder mindst på vejen?',{count:2}],
  [2,'Hvad er højest: et træ eller en tulipan? 🌳 🌷','Et træ',['En tulipan'],'Hvad skal du kigge op for at se toppen af?',{count:2}],[2,'Hvad er højest: et hus eller en hund? 🏠 🐕','Et hus',['En hund'],'Hvad skal du kigge op for at se toppen af?',{count:2}],
  [3,'Hvad er længst: et tog, en bil eller en cykel? 🚂 🚗 🚲','Et tog',['En bil','En cykel'],'Tænk på, hvilken der har flest vogne eller sæder efter hinanden.'],[3,'Hvad er kortest: en bus, en bil eller et løbehjul? 🚌 🚗 🛴','Et løbehjul',['En bus','En bil'],'Hvad fylder mindst på vejen?']]);
const mestVand=bank('mestVand',[[1,'Hvad kan rumme mest vand: en spand eller en ske? 🪣 🥄','En spand',['En ske'],'Hvad kan du hælde mest vand i?',{count:2}],[1,'Hvad kan rumme mindst vand: et badekar eller et glas? 🛁 🥛','Et glas',['Et badekar'],'Hvad kan du hælde mindst vand i?',{count:2}],
  [2,'Hvad kan rumme mest vand: et glas, en spand eller en ske? 🥛 🪣 🥄','En spand',['Et glas','En ske'],'Hvad er størst indeni?'],[2,'Hvad kan rumme mindst vand: et badekar, et glas eller en spand? 🛁 🥛 🪣','Et glas',['Et badekar','En spand'],'Hvad er mindst indeni?'],
  [3,'Du hælder vand fra en fuld kande over i et glas. Glasset bliver fuldt, og der er stadig vand i kanden. Hvad rummer mest?','Kanden',['Glasset'],'Alt vandet var i kanden først. Kunne det hele være i glasset?',{count:2}]]);

/* ================= Tid ================= */
const DAGE=['mandag','tirsdag','onsdag','torsdag','fredag','lørdag','søndag'];
const ugedag=(n,mode)=>nm(n,(L)=>{const i=rnd(0,6),ND=d=>cap(DAGE[(d+7)%7]);
  if(mode==='ny'||L===3){const k=rnd(2,4),f=rnd(0,2);
    if(f===0)return mc(`I dag er det ${DAGE[i]}. Hvilken dag er det om ${k} dage?`,ND(i+k),[ND(i+k+1),ND(i+k-1),ND(i+k+2)],L,'Tæl dagene frem med fingrene. Start med dagen efter i dag.',{skill:'tid'});
    if(f===1)return mc(`I dag er det ${DAGE[i]}. Hvilken dag var det i forgårs?`,ND(i-2),[ND(i-1),ND(i-3),ND(i+1)],L,'Tæl to dage tilbage fra i dag.',{skill:'tid'});
    return tal('Hvor mange dage er der i en uge?',7,L,'Sig ugens dage fra mandag til søndag, og tæl dem.',{skill:'tid'},3,10)}
  if(L===1){const f=Math.random()<.5;return mc(`Hvilken dag kommer lige ${f?'efter':'før'} ${DAGE[i]}?`,ND(i+(f?1:-1)),[ND(i+(f?2:-2)),ND(i+3),ND(i-3)],L,'Sig ugens dage i rækkefølge: mandag, tirsdag …',{skill:'tid'})}
  const f=rnd(0,1);if(f===0)return mc(`Hvilken dag ligger mellem ${DAGE[i]} og ${DAGE[(i+2)%7]}?`,ND(i+1),[ND(i+2),ND(i+3),ND(i-1)],L,'Sig dagene i rækkefølge, og find den i midten.',{skill:'tid'});
  return mc('Hvilken dag kommer lige efter fredag?','Lørdag',['Torsdag','Søndag','Mandag'],L,'Sig ugens dage i rækkefølge: mandag, tirsdag, onsdag, torsdag, fredag …',{skill:'tid'})});
const ugeBank=bank('ugeBank',[[1,'Hvilke dage har du fri fra skole? Weekenden er …','Lørdag og søndag',['Mandag og tirsdag','Onsdag og torsdag'],'Weekenden kommer lige efter fredag.',{skill:'tid'}],
  [1,'Hvor mange dage er der i weekenden?','2',['1','3','5'],'Weekenden har lørdag og søndag.',{skill:'tid'}],
  [2,'Hvilken dag kommer lige efter weekenden?','Mandag',['Fredag','Tirsdag','Torsdag'],'Efter søndag begynder en ny uge.',{skill:'tid'}],
  [2,'Hvilken dag er den sidste dag i skoleugen?','Fredag',['Mandag','Lørdag','Onsdag'],'Efter den dag har du fri.',{skill:'tid'}],
  [3,'Hvor mange skoledage er der i en uge, hvis du har fri i weekenden?','5',['2','7','6'],'Tæl fra mandag til fredag.',{skill:'tid'}],
  [3,'I dag er det fredag. Hvor mange dage er der til mandag?','3',['1','2','4'],'Tæl lørdag, søndag, mandag.',{skill:'tid'}]]);
const AARS=[['forår','🌷'],['sommer','☀️'],['efterår','🍂'],['vinter','❄️']];
const aarFakt=bank('aarFakt',[
  [1,'Det sner, og børnene render på slæde. Hvilken årstid er det? ❄️','Vinter',['Sommer','Forår'],'Tænk på, hvornår det er koldt nok til sne.'],
  [1,'Vi bader i havet og spiser is. Hvilken årstid er det? ☀️','Sommer',['Vinter','Efterår'],'Tænk på, hvornår solen varmer mest.'],
  [1,'Bladene falder ned fra træerne. Hvilken årstid er det? 🍂','Efterår',['Forår','Vinter'],'Tænk på, hvornår bladene bliver gule og røde.'],
  [1,'Blomsterne springer ud, og fuglene synger. Hvilken årstid er det? 🌷','Forår',['Efterår','Vinter'],'Tænk på, hvornår det bliver varmere efter vinteren.'],
  [2,'Hvilken årstid kommer lige efter sommer?','Efterår',['Forår','Vinter','Sommer'],'Sig årstiderne: forår, sommer, efterår, vinter.'],
  [2,'Hvilken årstid kommer lige efter vinter?','Forår',['Sommer','Efterår','Vinter'],'Sig årstiderne i rækkefølge.'],
  [2,'Hvornår tager du vanter og varmt tøj på? 🧤','Om vinteren',['Om sommeren','Om foråret'],'Tænk på, hvornår det er koldest.'],
  [3,'Hvor mange årstider er der på et år?','4',['2','3','12'],'Sig dem: forår, sommer, efterår, vinter.'],
  [3,'Hvilken årstid kommer lige før efteråret?','Sommer',['Vinter','Forår','Efterår'],'Sig årstiderne i rækkefølge, og find den før.'],
  [3,'Hvornår høster vi æbler og kartofler? 🍎','Om efteråret',['Om vinteren','Om foråret'],'Tænk på, hvornår frugterne er modne efter sommeren.']]);
const MND=['januar','februar','marts','april','maj','juni','juli','august','september','oktober','november','december'];
const maanedQ=nm('maanedQ',(L)=>{const m=rnd(0,11),M=i=>cap(MND[(i+12)%12]),f=rnd(0,3);
  if(f===0)return mc(`Hvilken måned kommer lige efter ${MND[m]}?`,M(m+1),[M(m+2),M(m-1),M(m+3)],L,'Sig månederne i rækkefølge. Efter den sidste begynder året forfra.',{skill:'tid'});
  if(f===1)return mc(`Hvilken måned kommer lige før ${MND[m]}?`,M(m-1),[M(m+1),M(m-2),M(m+2)],L,'Sig månederne i rækkefølge. Efter den sidste begynder året forfra.',{skill:'tid'});
  if(f===2)return tal('Hvor mange måneder er der på et år?',12,L,'Tæl dem fra januar til december.',{skill:'tid'},6,15);
  return mc('Hvilken måned holder vi jul i?','December',['Juni','Marts','Oktober'],L,'Det er den sidste måned på året.',{skill:'tid'})});
/* Årstid ud fra måneden (Avanceret). Ledetråden nævner årstiden lige før svaret; rækkefølgen er som i AARS */
const AARV=AARS.map(x=>({forår:'Vinteren er december, januar og februar. Hvilken årstid kommer bagefter?',sommer:'Foråret er marts, april og maj. Hvilken årstid kommer bagefter?',efterår:'Sommeren er juni, juli og august. Hvilken årstid kommer bagefter?',vinter:'Efteråret er september, oktober og november. Hvilken årstid kommer bagefter?'})[x[0].toLowerCase()]);
const aarMd=nm('aarMd',(L)=>{const m=rnd(0,11),a=AARS[[3,3,0,0,0,1,1,1,2,2,2,3][m]],t=x=>`${x[1]} ${cap(x[0])}`;
  return mc(`Hvilken årstid er det i ${MND[m]}?`,t(a),AARS.filter(x=>x!==a).map(t),L,AARV[AARS.indexOf(a)],{skill:'tid'})});
const dagBank=bank('dagBank',[[1,'Du børster tænder, før du går i seng. Hvornår på dagen er det? 🌙','Om aftenen',['Om morgenen','Ved frokost'],'Hvornår på dagen går du i seng?'],
  [1,'Du spiser morgenmad. Hvornår på dagen er det? 🥣','Om morgenen',['Om aftenen','Om natten'],'Tænk på, hvornår du lige er stået op.'],
  [1,'Solen er højest på himlen, og vi spiser frokost. Hvornår er det? 🌞','Midt på dagen',['Om natten','Om morgenen'],'Frokosten ligger mellem morgenmad og aftensmad.'],
  [1,'Stjernerne lyser, og du sover. Hvornår er det? ⭐','Om natten',['Midt på dagen','Om morgenen'],'Tænk på, hvornår det er mørkt udenfor.'],
  [2,'Hvad sker først på dagen: at stå op eller at gå i seng?','At stå op',['At gå i seng'],'Tænk på, hvad du gør, når du vågner.',{count:2}],
  [2,'Hvad sker sidst på dagen: aftensmad eller morgenmad?','Aftensmad',['Morgenmad'],'Tænk på, hvornår det bliver mørkt.',{count:2}],
  [2,'Du har sovet hele natten. Hvad sker nu? 🌅','Det bliver morgen',['Det bliver aften','Det bliver nat'],'Tænk på, hvornår solen står op.'],
  [3,'Sæt dem i rækkefølge: morgen, aften, middag. Hvad kommer midt imellem?','Middag',['Morgen','Aften'],'Morgen er først, og aften er sidst.'],
  [3,'Hvad kommer lige efter aftenen?','Natten',['Morgenen','Middagen'],'Tænk på, hvornår du sover.'],
  [3,'Hvad kommer først på dagen: morgen, middag eller aften?','Morgen',['Middag','Aften'],'Tænk på, hvornår du står op.']]);
const uretQ=nm('uretQ',(L)=>{const h=rnd(1,12),T=x=>`Klokken er ${x}`;
  if(L===1||Math.random()<.5)return mc('Den lange viser peger på 12. Hvad er klokken?',T(h),near(h,1,12).slice(0,3).map(T),L,'Den korte viser peger på timen. Se, hvilket tal den peger på.',{visual:art.clock(h,0),skill:'tid'});
  return mc(`Hvilket ur viser klokken ${h}?`,art.clock(h,0),near(h,1,12).slice(0,3).map(x=>art.clock(x,0)),L,'Den lange viser skal pege på 12. Den korte viser skal pege på timen.',{art:true,skill:'tid'})});
const urLang=bank('urLang',[[1,'Uret har to visere. Hvilken viser timerne: den korte eller den lange? 🕐','Den korte',['Den lange'],'Den, der flytter sig langsomst.',{count:2}],
  [2,'Hvor mange timer er der på en dag og en nat?','24',['12','60','7'],'Tænk på, at uret går rundt to gange.',{skill:'tid'}],
  [2,'Hvor mange minutter er der på en time?','60',['12','24','10'],'Den lange viser skal hele vejen rundt.',{skill:'tid'}],
  [3,'Hvis den lange viser peger på 12, og den korte på 3, hvad er så klokken?','Klokken er 3',['Klokken er 12','Klokken er 6','Klokken er 9'],'Den korte viser fortæller timen.',{skill:'tid'}]]);

/* ================= Penge ================= */
const mHint=l=>l.every(x=>x===l[0])?(l[0]===1?'Hver mønt er 1 krone. Tæl mønterne.':`Mønterne er ens. Tæl ${l[0]} ad gangen, én gang for hver mønt.`):'Begynd med de mønter, der er mest værd. Læg så de andre til.';
const moentVaerdi=nm('moentVaerdi',(L)=>{
  if(L===1){const v=pick([1,2,5]);return tal('Hvor mange kroner er mønten værd?',v,L,'Læs tallet på mønten.',{visual:art.money([v]),suffix:'kr.',skill:'penge'},1,6)}
  if(L===2){const v=pick([[1,2],[2,2],[5,1],[5,2],[5,5],[1,1,2],[2,2,1]]);return tal('Hvor mange kroner er der i alt?',v.reduce((a,b)=>a+b,0),L,mHint(v),{visual:art.money(v),suffix:'kr.',skill:'penge'},2,14)}
  let l;do l=Array.from({length:rnd(2,4)},()=>pick([1,2,5,10]));while(l.reduce((a,b)=>a+b,0)>30);return tal('Hvor mange kroner er der i alt?',l.reduce((a,b)=>a+b,0),L,mHint(l),{visual:art.money(l),suffix:'kr.',skill:'penge'},3,30)});
const moentKoeb=nm('moentKoeb',(L)=>{const [N]=two(),thing=pick([['🍭','en slikkepind'],['🍎','et æble'],['🎈','en ballon'],['✏️','en blyant'],['🍪','en småkage']]);
  if(L===1){const price=rnd(1,5),have=pick([1,2,5]),ok=have>=price;
    return jn(`${N} vil købe ${thing[1]} ${thing[0]}, som koster ${price} kr. ${N} har denne mønt. Er der nok penge?`,ok,L,'Er mønten mindst lige så meget værd som prisen?',{visual:art.money([have]),skill:'penge'})}
  if(L===2){const price=rnd(3,9),lst=[[5,2,1],[5,1,1,1],[2,2,2,1],[5,5],[2,2,1],[5,2],[2,2,2]],ok=lst.filter(x=>x.reduce((a,b)=>a+b,0)===price),use=ok.length?pick(ok):[5,2,2],pr=use.reduce((a,b)=>a+b,0);
    const w=lst.filter(x=>x.reduce((a,b)=>a+b,0)!==pr);
    return mc(`${thing[0]} ${cap(thing[1])} koster ${pr} kr. Hvilke penge passer præcis?`,art.money(use),sample(w,3).map(x=>art.money(x)),L,'Tæl hver bunke penge. Hvilken bunke giver præcis prisen?',{art:true,skill:'penge'})}
  const price=rnd(2,9),pay=price<5?pick([5,10]):10;
  return tal(`${N} køber ${thing[1]} ${thing[0]} til ${price} kr. ${N} betaler med ${pay} kr. Hvor mange kroner får ${N} tilbage?`,pay-price,L,'Træk prisen fra det, du betaler med.',{eq:`${pay} − ${price} = ?`,skill:'minus'},0,10)});

/* ================= Data ================= */
const FRU=[['🍎','æbler'],['🍌','bananer'],['🍓','jordbær'],['🍊','appelsiner']];
/* Søjlediagram, hvor hvert tal står på aksen (art.bars springer over de ulige tal) */
const soejler=(lab,vals)=>{const top=Math.max(6,...vals),W=320,H=40+top*19+30,base=H-32,bw=(W-60)/lab.length,C=['#f2543d','#2ea56a','#3f6fe0'];let b='';
  for(let v=0;v<=top;v++){const y=base-v*19;b+=`<line x1="40" y1="${y}" x2="${W-6}" y2="${y}" stroke="#22402a33" stroke-width="1"/><text x="32" y="${y+5}" text-anchor="end" font-size="15" font-weight="700" fill="#22402a">${v}</text>`}
  lab.forEach((l,i)=>{const x=44+i*bw;b+=`<rect x="${x+bw*.2}" y="${base-vals[i]*19}" width="${bw*.6}" height="${vals[i]*19}" rx="3" fill="${C[i%3]}"/><text x="${x+bw/2}" y="${base+26}" text-anchor="middle" font-size="22">${l}</text>`});
  return TF.svg(W,H,b,'bars')};
const soejleQ=nm('soejleQ',(L)=>{const k=L===1?2:3,fr=sample(FRU,k),vals=sample([1,2,3,4,5,6,7,8],k),mx=Math.max(...vals),f=L===1?0:rnd(0,2);
  const vis=soejler(fr.map(x=>x[0]),vals),o={visual:vis,skill:'data'},i=rnd(0,k-1);
  if(f===0){const m=Math.random()<.5,a=vals.indexOf(m?mx:Math.min(...vals));return mc(`Børnene har valgt frugt. Hvilken frugt har ${m?'flest':'færrest'} stemmer?`,cap(fr[a][1]),fr.filter((_,j)=>j!==a).map(x=>cap(x[1])),L,`Se, hvilken søjle der er ${m?'højest':'lavest'}.`,o)}
  if(f===1)return tal(`Hvor mange børn har valgt ${fr[i][1]}?`,vals[i],L,`Find søjlen med ${fr[i][1]}. Hvilket tal når den op til?`,o,0,10);
  const j=(i+1)%k,[x,y]=vals[i]>vals[j]?[i,j]:[j,i];return tal(`Hvor mange flere har valgt ${fr[x][1]} end ${fr[y][1]}?`,vals[x]-vals[y],L,`Find søjlen med ${fr[x][1]} og søjlen med ${fr[y][1]}. Hvor meget højere er den ene?`,Object.assign({},o,{skill:'minus'}),0,10)});
/* Tællestreger i en tabel, i alt højst 20 (Avanceret) */
const FRU2=FRU.concat([['🍐','pærer']]);
const streger=n=>{let b='',x=8;for(let g=0;g<Math.ceil(n/5);g++){const k=Math.min(5,n-g*5);for(let i=0;i<Math.min(4,k);i++)b+=`<line x1="${x+i*9}" y1="6" x2="${x+i*9}" y2="40" stroke="#22402a" stroke-width="3.5" stroke-linecap="round"/>`;
  if(k===5)b+=`<line x1="${x-6}" y1="34" x2="${x+33}" y2="12" stroke="#d6402b" stroke-width="3.5" stroke-linecap="round"/>`;x+=50}return TF.svg(Math.max(x,30),46,b,'tally')};
const flereAf=(vals,fr,i,L,o,h)=>{const j=(i+1)%3,[x,y]=vals[i]>vals[j]?[i,j]:[j,i];return tal(`Børnene har stemt om frugt. Hvor mange flere har valgt ${fr[x][1]} end ${fr[y][1]}?`,vals[x]-vals[y],L,h(fr[x][1],fr[y][1]),Object.assign({},o,{skill:'minus'}),0,12)};
const taelTabel=nm('taelTabel',(L)=>{const fr=sample(FRU2,3),a=rnd(2,8),b=rnd(2,7),vals=shuffle([a,b,rnd(1,Math.min(7,20-a-b))]),i=rnd(0,2),f=L===1?0:rnd(0,L===2?1:2);
  const o={visual:`<table class="tb">${fr.map((x,j)=>`<tr><td>${x[0]} ${cap(x[1])}</td><td>${streger(vals[j])}</td></tr>`).join('')}</table>`,skill:'data'};
  if(f===1&&vals[i]!==vals[(i+1)%3])return flereAf(vals,fr,i,L,o,(x,y)=>`Tæl stregerne ud for ${x} og ud for ${y}. Hvor stor er forskellen?`);
  if(f===2)return tal('Børnene har stemt om frugt. Hvor mange streger er der i alt?',vals.reduce((x,y)=>x+y,0),L,'Tæl stregerne i hver række. Læg så de tre tal sammen.',Object.assign({},o,{skill:'plus'}),1,23);
  return tal(`Børnene har stemt om frugt. Hvor mange har valgt ${fr[i][1]}?`,vals[i],L,vals[i]<=5?`Find rækken med ${fr[i][1]}. Tæl stregerne, én ad gangen.${vals[i]===5?' Husk stregen på tværs.':''}`:`Find rækken med ${fr[i][1]}. Et bundt med en streg på tværs er 5. Tæl videre derfra.`,o,1,12)});
/* Billeddiagram, hvor hvert ansigt er 2 børn, i alt højst 20 (Avanceret) */
const billedDia=nm('billedDia',(L)=>{const fr=sample(FRU2,3),a=rnd(1,4),b=rnd(1,4),n=shuffle([a,b,rnd(1,Math.min(4,10-a-b))]),vals=n.map(x=>2*x),i=rnd(0,2),f=L===1?0:rnd(0,L===2?1:2);
  const o={visual:`<div class="pk">${fr.map((x,j)=>`<div style="grid-template-columns:142px 1fr"><b>${x[0]} ${cap(x[1])}</b><span>${'🙂'.repeat(n[j])}</span></div>`).join('')}<small>🙂 = 2 børn</small></div>`,skill:'data'};
  if(f===1&&n[i]!==n[(i+1)%3])return flereAf(vals,fr,i,L,o,(x,y)=>`Find rækken med ${x} og rækken med ${y}. Husk, at hvert ansigt er 2 børn.`);
  if(f===2)return tal('Børnene har stemt om frugt. Hvor mange børn har stemt i alt?',vals.reduce((x,y)=>x+y,0),L,'Hvert ansigt er 2 børn. Tæl alle ansigterne i toere: 2, 4, 6 …',Object.assign({},o,{skill:'plus'}),1,23);
  return tal(`Børnene har stemt om frugt. Hvor mange børn har valgt ${fr[i][1]}?`,vals[i],L,`Find rækken med ${fr[i][1]}. Hvert ansigt er 2 børn. Tæl i toere: 2, 4, 6 …`,o,1,12)});
const FAR=[['🔴','røde'],['🔵','blå'],['🟡','gule'],['🟢','grønne']];
const sortFarve=(n,R)=>nm(n,(L)=>{const mx=R[L-1],ks=sample(FAR,L===1?2:3),cnt=ks.map(()=>rnd(1,Math.max(2,Math.floor(mx/ks.length)+1))),l=shuffle(ks.flatMap((k,i)=>Array(cnt[i]).fill(k[0]))),i=rnd(0,ks.length-1);
  const f=L===3?rnd(0,1):0;
  if(f===1)return tal('Hvor mange kugler er der i alt?',l.length,L,'Tæl dem alle sammen, én ad gangen.',{visual:rkL(l),skill:'data'},1,mx+4);
  return tal(`Sorter kuglerne efter farve. Hvor mange er ${ks[i][1]}?`,cnt[i],L,'Tæl kun de kugler, der har den farve.',{visual:rkL(l),skill:'data'},1,mx+3)});
const KAT=[['Frugt',['🍎','🍌','🍓','🍇','🍐','🍊']],['Dyr',['🐶','🐱','🐘','🦁','🐟','🐦']],['Køretøjer',['🚗','🚲','🚌','✈️','🚂','🛵']],['Tøj',['👕','🧦','👖','🧢','🧤','👗']]];
const sorterGrp=nm('sorterGrp',(L)=>{const ks=sample(KAT,L===1?2:3),k=pick(ks),e=pick(k[1]);
  return mc(`Hvilken gruppe hører det her til? ${e}`,k[0],ks.filter(x=>x!==k).map(x=>x[0]),L,'Tænk på, hvad billedet viser. Hvad kalder man den slags ting?',{bigEmoji:e,skill:'data'})});
const passerTil=nm('passerTil',(L)=>{const [k,...r]=sample(KAT,3),t=sample(k[1],3),a=t[2],o=sample(k[1].filter(x=>!t.includes(x)),1)[0];
  return mc(`Her er en gruppe: ${t.slice(0,2).map(x=>TF.EMN[x][0]+' '+x).join(' og ')}. Hvilket billede hører også til gruppen?`,pe(o),r.map(x=>pe(pick(x[1]))),L,'Find det, som de to billeder har til fælles.',{art:true,skill:'data'})});
const kanDet=bank('kanDet',[[1,'Solen står op i morgen. Er det sikkert, muligt eller umuligt? ☀️','Sikkert',['Muligt','Umuligt'],'Det sker hver dag.'],
  [1,'En hund kan flyve som en fugl. Er det sikkert, muligt eller umuligt? 🐶','Umuligt',['Sikkert','Muligt'],'Tænk på, om en hund har vinger.'],
  [1,'Det regner i morgen. Er det sikkert, muligt eller umuligt? 🌧️','Muligt',['Sikkert','Umuligt'],'Ved vi helt sikkert, hvordan vejret bliver i morgen?'],
  [1,'Du kan trylle med dine øjne. Er det sikkert, muligt eller umuligt?','Umuligt',['Sikkert','Muligt'],'Tænk på, om det kan lade sig gøre i virkeligheden.'],
  [2,'Du slår en terning. Kan du få 7? Er det sikkert, muligt eller umuligt? 🎲','Umuligt',['Sikkert','Muligt'],'Se på, hvilke tal en terning har.'],
  [2,'Du slår en terning. Kan du få 4? Er det sikkert, muligt eller umuligt? 🎲','Muligt',['Sikkert','Umuligt'],'Er 4 et af tallene på en terning?'],
  [2,'Du kaster en mønt. Den lander på plat eller på krone. Er det sikkert, muligt eller umuligt? 🪙','Sikkert',['Muligt','Umuligt'],'Der er kun de to sider.'],
  [3,'Alle kugler i posen er røde. Du trækker en kugle. Hvad er sikkert? 🔴','At den er rød',['At den er blå','At den er stor'],'Hvis der kun er røde, hvad må du så få?'],
  [3,'I posen er der 5 røde og 1 blå kugle. Du trækker en kugle uden at kigge. Hvilken farve er det mest sandsynligt, at du får?','Rød',['Blå','Grøn'],'Hvilken farve er der flest af?',{visual:rkL([...'🔴🔴🔴🔴🔴🔵']),skill:'data'}],
  [3,'Posen har kun blå kugler. Kan du trække en rød? Sikkert, muligt eller umuligt?','Umuligt',['Sikkert','Muligt'],'Er der nogen røde kugler i posen?']]);

/* ================= Flere opgavetyper ================= */
const treTal=(n,mx)=>nm(n,(L)=>{const a=rnd(1,4),b=rnd(1,4),c=rnd(1,Math.max(1,Math.min(5,mx-a-b))),[N]=two();
  return tal(`Hvad er ${a} plus ${b} plus ${c}?`,a+b+c,L,'Læg to tal sammen først. Læg så det sidste tal til.',{eq:`${a} + ${b} + ${c} = ?`,skill:'plus'},0,mx+3)});
const udenfor0=nm('udenfor0',(L)=>{const [X,Y]=sample(KAT,2),k=L===1?3:4,xs=sample(X[1],k-1),y=pick(Y[1]),l=shuffle([...xs,y]);
  return mc(`${L===1?'To':'Tre'} af billederne hører sammen. Hvilket billede passer ikke ind?`,pe(y),xs.map(pe),L,'Find det, som de fleste af billederne har til fælles.',{visual:`<div class="pat">${l.map(pe).join('')}</div>`,art:true,skill:'data'})});
const talHverdag=bank('talHverdag',[[1,'Hvor mange øjne har du? 👀','2',['1','3','4'],'Kig i spejlet og tæl.',{skill:'tal'}],[1,'Hvor mange fingre har du på én hånd? ✋','5',['4','10','6'],'Tæl dem på din egen hånd.',{skill:'tal'}],
  [1,'Hvor mange ben har en hund? 🐶','4',['2','6','3'],'Tænk på en hund, der står stille.',{skill:'tal'}],[1,'Hvor mange hjul har en cykel? 🚲','2',['4','3','1'],'Tænk på en cykel, der holder ved dit hus.',{skill:'tal'}],
  [1,'Hvor mange ører har du?','2',['1','3','4'],'Rør ved dem.',{skill:'tal'}],[1,'Hvor mange ben har en fugl? 🐦','2',['4','1','3'],'Tænk på en fugl, der sidder på en gren.',{skill:'tal'}],
  [2,'Hvor mange hjul har en bil? 🚗','4',['2','3','6'],'Tænk på en bil set fra siden. Husk de to, du ikke kan se.',{skill:'tal'}],[2,'Hvor mange fingre har du på begge hænder? 🙌','10',['5','8','12'],'Tæl fem på den ene og fem på den anden.',{skill:'tal'}],
  [2,'Hvor mange ben har en edderkop? 🕷️','8',['6','4','10'],'Den har fire ben på hver side.',{skill:'tal'}],[2,'Hvor mange dage er der i en uge?','7',['5','6','10'],'Sig dagene fra mandag til søndag.',{skill:'tal'}],
  [3,'Hvor mange ben har to hunde? 🐶🐶','8',['4','6','10'],'En hund har fire ben. Læg dem sammen for to hunde.',{skill:'tal'}],[3,'Hvor mange tæer har du på begge fødder? 🦶🦶','10',['5','8','20'],'Tæl dem på den ene fod, og tæl dem så på den anden.',{skill:'tal'}],
  [3,'Hvor mange hjul har tre cykler? 🚲🚲🚲','6',['3','5','8'],'En cykel har to hjul. Læg dem sammen tre gange.',{skill:'tal'}]]);
const hverdag=bank('hverdag',[[1,'Hvad sker først: du tager sko på, eller du går ud? 👟','Du tager sko på',['Du går ud'],'Hvad gør du inde i gangen, før du går ud?',{count:2}],
  [1,'Hvad sker først: du vasker hænder, eller du spiser? 🧼','Du vasker hænder',['Du spiser'],'Hænder skal være rene, før du spiser.',{count:2}],
  [1,'Hvad sker sidst: du sover, eller du tager nattøj på? 🌙','Du sover',['Du tager nattøj på'],'Man tager nattøj på, før man lægger sig.',{count:2}],
  [1,'Hvad sker først: du børster tænder, eller du går i seng?','Du børster tænder',['Du går i seng'],'Tænder skal være rene, før du sover.',{count:2}],
  [2,'Hvad sker først: en kage bages, eller en kage spises? 🎂','Den bages',['Den spises'],'Man skal have kagen, før man kan spise den.',{count:2}],
  [2,'Hvad sker sidst: et frø bliver til en blomst, eller du planter frøet? 🌱','Frøet bliver til en blomst',['Du planter frøet'],'Frøet skal i jorden, før det vokser.',{count:2}],
  [2,'Hvilken tid på dagen kommer lige efter frokost?','Eftermiddag',['Morgen','Nat'],'Tænk på dagens rækkefølge.'],
  [3,'Sæt i rækkefølge: du vågner, du spiser aftensmad, du går i skole. Hvad sker i midten?','Du går i skole',['Du vågner','Du spiser aftensmad'],'Skoledagen begynder efter morgenmaden og slutter, før du spiser aftensmad.'],
  [3,'Sæt i rækkefølge: du tager sko på, du går ud, du tager strømper på. Hvad sker først?','Du tager strømper på',['Du går ud','Du tager sko på'],'Hvad skal du have på, før du kan gå ud?'],
  [3,'I går var det mandag. Hvilken dag er det i dag?','Tirsdag',['Onsdag','Søndag'],'I dag er dagen lige efter i går.']]);

/* Instanser */
const tael5=tael('tael5',[[1,3],[2,4],[3,5]]),tael10=tael('tael10',[[3,6],[5,8],[7,10]]),tael20=tael('tael20',[[8,14],[10,18],[12,20]]),tael30=tael('tael30',[[14,22],[18,26],[22,30]]);
const taelKun5=taelKun('taelKun5',[[2,4,3],[2,5,4],[3,6,4]]),taelKun10=taelKun('taelKun10',[[4,7,3],[5,9,4],[6,10,5]]),taelKun20=taelKun('taelKun20',[[8,13,3],[10,16,4],[12,18,5]]);
const findN5=findN('findN5',[[1,3],[2,5],[3,5]]),findN10=findN('findN10',[[4,7],[6,10],[7,10]]),findN20=findN('findN20',[[8,12],[10,16],[12,20]]);
const hoerTal5=hoerTal('hoerTal5',[3,5,5]),hoerTal10=hoerTal('hoerTal10',[8,10,10]),hoerTal20=hoerTal('hoerTal20',[10,15,20]);
const efter5=efter('efter5',[4,5,6]),efter10=efter('efter10',[7,10,10]),efter20=efter('efter20',[10,20,20]),efter30=efter('efter30',[20,30,30]);
const rm5=raekkeMangler('rm5',5),rm10=raekkeMangler('rm10',10),rm20=raekkeMangler('rm20',20),rm30=raekkeMangler('rm30',30),rmSkip=raekkeMangler('rmSkip',30,true);
const storst5=storst('storst5',[5,8,10]),storst10=storst('storst10',[10,10,10]),storst20=storst('storst20',[10,15,20]),storst30=storst('storst30',[10,20,30]);
const tlinje5=talLinjeQ('tlinje5',[5,10,10]),tlinje10=talLinjeQ('tlinje10',[10,10,10]),tlinje20=talLinjeQ('tlinje20',[10,20,20]),tlinje30=talLinjeQ('tlinje30',[10,20,30]);
const hP5=hist('hP5','p',[4,5,6]),hP6=hist('hP6','p',[5,6,8]),hP8=hist('hP8','p',[6,8,10]),hP10=hist('hP10','p',[8,10,10]),hP20=hist('hP20','p',[10,14,20]);
const hM5=hist('hM5','m',[4,5,6]),hM6=hist('hM6','m',[5,6,8]),hM10=hist('hM10','m',[8,10,10]),hM20=hist('hM20','m',[10,14,20]);
const hPM6=hist('hPM6','pm',[5,6,8]),hPM10=hist('hPM10','pm',[8,10,10]),hPM20=hist('hPM20','pm',[10,14,20]);
const regnP5=regn('regnP5','p',[4,5,6]),regnP6=regn('regnP6','p',[5,6,8]),regnP8=regn('regnP8','p',[6,8,10]),regnP10=regn('regnP10','p',[6,10,10]),regnP20=regn('regnP20','p',[10,14,20]);
const regnM5=regn('regnM5','m',[4,5,6]),regnM6=regn('regnM6','m',[5,6,8]),regnM8=regn('regnM8','m',[6,8,10]),regnM10=regn('regnM10','m',[6,10,10]),regnM20=regn('regnM20','m',[10,14,20]);
const regnPM6=regn('regnPM6','pm',[5,6,8]),regnPM10=regn('regnPM10','pm',[8,10,10]),regnPM20=regn('regnPM20','pm',[10,14,20]);
const mglP5=mgl('mglP5','p',[4,5,6]),mglP8=mgl('mglP8','p',[6,8,10]),mglP10=mgl('mglP10','p',[8,10,10]),mglP20=mgl('mglP20','p',[10,14,20]);
const mglM5=mgl('mglM5','m',[4,5,6]),mglM8=mgl('mglM8','m',[6,8,10]),mglM10=mgl('mglM10','m',[8,10,10]),mglM20=mgl('mglM20','m',[10,14,20]);
const mglPM6=mgl('mglPM6','pm',[5,6,8]),mglPM20=mgl('mglPM20','pm',[10,14,20]);
const venne5=venne('venne5',5),venne10=venne('venne10',10),venne20=venne('venne20',20);
const tegn6=tegnQ('tegn6',6),tegn10=tegnQ('tegn10',10);
const mm8=merMindre('mm8',8),mm20=merMindre('mm20',20),mm30=merMindre('mm30',30);
const tre10=treTal('tre10',10),tre20=treTal('tre20',20);
const tiereR20=tiereRamme('tiereR20',[[11,14],[12,18],[15,20]]),tiereR30=tiereRamme('tiereR30',[[14,20],[18,26],[22,30]]);
const klod20=klodserTE('klod20',20),klod30=klodserTE('klod30',30);
const tiEn20=tiEn('tiEn20',20),tiEn30=tiEn('tiEn30',30);
const tiPlus20=tiPlus('tiPlus20',20),tiPlus30=tiPlus('tiPlus30',30);
const moenstAB=moenstQ('moenstAB','ab'),moenstX=moenstQ('moenstX','x'),moenstY=moenstQ('moenstY','x'),moenst3=moenstQ('moenst3','x');
const taelF=taelFormer('taelF',[4,6,8]);
const sf10=sortFarve('sf10',[6,10,12]),sf20=sortFarve('sf20',[10,14,20]);
const ugedagB=ugedag('ugedagB'),ugedagA=ugedag('ugedagA','ny');

/* ================= Siderne ================= */
const P=(id,k,tB,tA,skill,b,a)=>side2(id,k,tB,tA,skill,b,a);
const T0P=G.tekst0(false),T0M=G.tekst0(true);
/* Del 1: Tæl og se */
P('m0_t5','t5','Tæl til 5','Tæl til 10 og 20','tal',[[tael5,1,2,5],[G.findAntal,1,1,4],[taelKun5,1,2,4],[rammeTael,1,1,4]],[[tael10,2,3,4],[taelKun10,2,3,4],[terning,1,3,4],[tael20,1,3,4]]);
P('m0_fb','fb','Find billedet','Find tallet','tal',[[findN5,1,2,5],[ligeMange,1,1,4],[hoerTal5,1,2,4],[G.taelle,1,1,4]],[[findN10,2,3,5],[hoerTal10,2,3,4],[findN20,2,3,4],[terning,2,2,4]]);
P('m0_fe','fe','Før og efter','Før, efter og mellem','tal',[[efter5,1,2,5],[G.foerEfter,1,1,4],[rm5,1,2,4],[tlinje5,1,2,4]],[[efter30,1,3,5],[rm20,1,3,5],[tegn,1,3,4],[storst30,1,3,4]]);
P('m0_fl','fl','Flest og færrest','Flere og færre','tal',[[G.flest,1,1,5],[ligeMange,1,2,4],[storst5,1,2,4],[tael5,1,1,4]],[[G.flest,3,3,5],[ligeMange,3,3,4],[mm20,1,3,4],[storst20,1,3,4]]);
P('m0_os','os','Hvem er nummer 1?','Første, anden, tredje','tal',[[ordenN,1,1,5],[G.ordenstal,1,1,4],[taelKun5,1,1,4],[hoerTal5,1,1,4]],[[ordenN,3,3,5],[hoerTal10,2,3,4],[koeQ,1,3,4],[raekkeQ,2,3,4]]);
P(null,'pr','Prikker og tal','Terninger og dobbelt','tal',[[terning,1,2,5],[rammeTael,1,1,4],[tael5,1,2,4],[taelKun5,2,2,4]],[[terning,3,3,5],[rammeTael,3,3,4],[dobbelt,1,3,4],[tael10,1,3,4]]);
P(null,'ma','Mange eller få','Tæl i hop','tal',[[ligeMange,1,2,5],[G.flest,1,2,4],[taelKun5,1,2,4],[findN5,1,2,4]],[[rmSkip,3,3,5],[grupperQ,1,3,5],[dobbelt,1,3,4],[terning,1,2,4]]);
P(null,'r1','Repetition: tal og tælle','Repetition: tal til 30','tal',[[tael5,1,2,4],[findN5,1,2,4],[efter5,1,2,4],[G.flest,1,2,4],[G.sammenlign,1,1,4]],[[tael20,2,3,4],[efter30,2,3,4],[tegn,2,3,4],[rm30,2,3,4],[hoerTal20,2,3,4]]);
/* Del 2: Tal til 10 */
P('m0_t10','t10','Tæl til 10','Tæl til 20','tal',[[tael10,1,2,5],[taelKun10,1,2,4],[findN10,1,2,4],[rammeTael,2,2,4]],[[tael20,1,3,5],[tiereR20,1,3,4],[taelKun20,1,3,4],[hoerTal20,1,3,4]]);
P('m0_sm','sm','Største og mindste tal','Større end og mindre end','tal',[[G.sammenlign,1,1,5],[storst10,1,2,5],[G.taelle,2,2,4],[efter10,1,2,4]],[[tegn,1,3,5],[storst30,1,3,5],[mm30,1,3,4],[efter30,1,3,4]]);
P('m0_tl','tl','Tallinjen','Tallinjen til 30','tal',[[tlinje10,1,2,5],[G.talLinje,1,1,4],[efter10,1,2,4],[rm10,1,2,4]],[[tlinje30,1,3,5],[rm30,1,3,5],[tiAfstand,1,3,4],[efter30,1,3,3]]);
P(null,'nr','Hvilket tal mangler?','Tal i rækkefølge','tal',[[rm10,1,2,5],[efter10,1,2,5],[hoerTal10,1,2,4],[G.foerEfter,1,1,4]],[[rmSkip,3,3,5],[rm20,1,3,5],[efter20,1,3,4],[tegn,1,3,4]]);
P(null,'hv','Tal i hverdagen','Tal i hverdagen og i hop','tal',[[talHverdag,1,2,6],[taelKun10,1,2,4],[findN10,1,2,4],[G.taelle,2,2,4]],[[talHverdag,3,3,6],[dobbelt,1,3,4],[grupperQ,1,3,4],[tael20,1,3,4]]);
P('m0_db','db','Dobbelt','Dobbelt og halv','tal',[[dobbelt,1,2,5],[G.dobbeltHalv,1,1,5],[regnP5,1,2,4],[tael5,1,2,4]],[[dobbelt,3,3,5],[halvQ,1,3,5],[fordel,1,3,4],[grupperQ,1,3,4]]);
P(null,'par','Par og lige mange','Tæl i toere, femmere og tiere','tal',[[ligeMange,1,2,5],[tael10,1,2,5],[findN5,1,2,4],[rammeTael,1,2,4]],[[rmSkip,3,3,5],[grupperQ,1,3,5],[dobbelt,1,3,4],[terning,3,3,4]]);
P(null,'r2','Repetition: tal til 10','Repetition: tal til 30','tal',[[tael10,1,2,4],[efter10,1,2,4],[storst10,1,2,4],[rm10,1,2,4],[G.sammenlign,1,1,4]],[[tael20,2,3,4],[efter30,2,3,4],[tegn,2,3,4],[rm30,2,3,4],[tlinje30,2,3,4]]);
/* Del 3: Plus */
P('m0_pb','pb','Plus med billeder','Plus til 10','plus',[[hP5,1,2,5],[G.plus10,1,1,5],[regnP5,1,2,4],[mglP5,1,2,4]],[[regnP10,1,3,5],[mglP10,1,3,5],[tegn10,1,3,4],[vaelgStyk,1,3,4]]);
P('m0_hp','hp','Plus-historier','Plus-historier til 10','plus',[[hP6,1,2,6],[T0P,1,1,5],[regnP6,1,2,5]],[[hP10,1,3,6],[vaelgStyk,1,3,5],[grupperQ,1,3,5]]);
P('m0_p10','p10','Plus til 10','Plus til 20','plus',[[G.plus10,1,2,5],[regnP8,1,2,5],[mglP8,1,2,5],[hP6,2,2,4]],[[G.plus20,1,2,5],[regnP20,1,3,5],[mglP20,1,3,5],[hP20,1,3,4]]);
P(null,'pf','Plus med klodser','Plus med tegn','plus',[[regnP5,1,2,5],[mglP5,1,2,5],[hP5,1,2,4],[G.plus10,1,2,4]],[[tegn10,1,3,5],[vaelgStyk,1,3,5],[kobling,1,3,4],[sammeSvar,1,3,4]]);
P('m0_v5','v5','Talvenner til 5','Talvenner til 10 hurtigt','plus',[[venne5,1,2,6],[G.venner5,1,1,5],[mglP5,1,2,4],[rammeTael,1,1,4]],[[venne10,1,3,6],[mglP10,1,3,5],[sammeSvar,1,3,4],[rammeTael,3,3,4]]);
P('m0_v10','v10','Talvenner til 10','Talvenner til 20','plus',[[venne10,1,2,6],[G.venner,1,1,5],[rammeTael,2,2,4],[mglP8,1,2,4]],[[venne20,1,3,6],[tiPlus20,1,3,5],[mglP20,1,3,5],[sammeSvar,1,3,4]]);
P(null,'p3','Plus blandet','Tre tal og dobbelt','plus',[[hP8,1,2,5],[regnP10,1,2,5],[mglP8,1,2,4],[T0P,2,2,4]],[[tre10,1,3,5],[dobbelt,1,3,4],[hP20,1,3,5],[plusNul,1,3,4]]);
P(null,'r3','Repetition: plus','Repetition: plus til 20','plus',[[regnP5,1,2,4],[hP6,1,2,4],[mglP8,1,2,4],[venne5,1,2,4],[G.venner5,1,1,4]],[[regnP20,2,3,4],[hP20,2,3,4],[mglP20,2,3,4],[venne20,2,3,4],[tre20,2,3,4]]);
/* Del 4: Minus */
P('m0_mb','mb','Minus med billeder','Minus til 10 med tegn','minus',[[hM5,1,2,5],[G.minus10,1,1,5],[regnM5,1,2,5],[mglM5,1,2,4]],[[regnM10,1,3,5],[mglM10,1,3,5],[tegn10,1,3,4],[vaelgStyk,1,3,4]]);
P('m0_hm','hm','Minus-historier','Minus-historier til 10','minus',[[hM6,1,2,6],[T0M,1,1,5],[regnM6,1,2,5]],[[hM10,1,3,6],[vaelgStyk,1,3,5],[fordel,1,3,5]]);
P('m0_m10','m10','Minus til 10','Minus til 20','minus',[[G.minus10,1,2,5],[regnM8,1,2,5],[mglM8,1,2,5],[hM6,2,2,4]],[[G.minus20,1,2,5],[regnM20,1,3,5],[mglM20,1,3,5],[hM20,1,3,4]]);
P(null,'mf','Tag væk','Mere og mindre','minus',[[regnM5,1,2,5],[mglM5,1,2,5],[hM5,1,2,4],[G.minus10,1,2,4]],[[mm20,1,3,5],[sammeSvar,1,3,4],[plusNul,1,3,5],[kobling,1,3,4]]);
P('m0_ph','ph','Plus- og minus-historier','Hvilket regnestykke?','auto',[[hPM6,1,2,6],[regnPM6,1,2,5],[tegn6,1,2,5]],[[vaelgStyk,1,3,5],[hPM10,1,3,6],[tegn10,1,3,5]]);
P(null,'pm','Plus eller minus?','Plus, minus og lighed','auto',[[tegn6,1,2,6],[regnPM6,1,2,5],[mglPM6,1,2,5]],[[sammeSvar,1,3,5],[G.lighed,1,1,5],[mglPM20,1,3,5],[kobling,1,3,4]]);
P(null,'mx','Hvor mange mangler?','Regning til 20','auto',[[mglM5,1,2,4],[mglP5,1,2,4],[venne5,1,2,4],[mm8,1,2,5]],[[regnPM20,1,3,6],[hPM20,1,3,6],[mm20,1,3,5]]);
P(null,'r4','Repetition: regning','Repetition: regning til 20','auto',[[regnP5,1,2,4],[regnM5,1,2,4],[hPM6,1,2,4],[tegn6,1,2,4],[mglPM6,1,2,4]],[[regnPM10,2,3,4],[hPM10,2,3,4],[tegn10,2,3,4],[dobbelt,2,3,4],[mglPM20,2,3,4]]);
/* Del 5: Former */
P('m0_fo','fo','Former','Flade former','form',[[formNavn,1,2,5],[formFind,1,2,5],[G.former0,1,1,4],[taelF,1,2,4]],[[hjoerner,1,3,5],[formNavn,3,3,4],[formFind,3,3,4],[taelF,3,3,4]]);
P('m0_fs','fs','Former og sider','Hjørner og sider','form',[[hjoerner,1,2,5],[formNavn,1,2,5],[G.former0,2,2,4],[formFind,1,1,4]],[[hjoerner,3,3,6],[G.former0,3,3,5],[dele2,1,3,4],[foldQ,1,3,4]]);
P('m0_rf','rf','Kugle, terning og kegle','3D-figurer','form',[[form3d,1,2,5],[formHverdag,1,2,5],[G.former3d,1,1,4],[TR,1,1,4]],[[form3d,3,3,5],[formHverdag,3,3,5],[TR,3,3,5],[G.former3d,3,3,4]]);
P('m0_sy','sy','Spejlbilleder','Symmetri og halve figurer','form',[[G.symmetri,1,1,6],[foldQ,1,1,5],[dele2,1,1,5]],[[spejlHalv,1,3,4],[foldQ,3,3,4],[dele2,3,3,4],[halvQ,1,3,5]]);
P('m0_uf','uf','Hvad passer ikke ind?','Hvad hører sammen?','data',[[udenfor0,1,2,6],[sorterGrp,1,2,5],[sf10,1,1,5]],[[passerTil,1,3,6],[udenfor0,3,3,5],[sorterGrp,3,3,5]]);
P(null,'fg','Figurer i billedet','Flere figurer','form',[[taelF,1,2,6],[formFind,1,2,5],[formNavn,1,1,5]],[[dele2,3,3,5],[hjoerner,3,3,5],[form3d,3,3,4],[foldQ,3,3,4]]);
P(null,'f3','Ting med form','Ting med form: rulle eller ej','form',[[formHverdag,1,2,6],[TR,1,2,5],[form3d,1,1,5]],[[formHverdag,3,3,5],[TR,3,3,5],[G.former3d,3,3,5],[hjoerner,3,3,4]]);
P(null,'r5','Repetition: former','Repetition: figurer','form',[[formNavn,1,2,4],[formFind,1,2,4],[form3d,1,2,4],[hjoerner,1,2,4],[taelF,1,2,4]],[[hjoerner,3,3,4],[form3d,3,3,4],[foldQ,3,3,4],[dele2,3,3,4],[TR,3,3,4]]);
/* Del 6: Mønstre og placering */
P('m0_mo','mo','Mønstre','Mønstre med regel','tal',[[moenstAB,1,2,6],[G.moenster,1,1,5],[moenstTael,1,2,5]],[[moenst3,3,3,6],[moenstPeriode,2,3,5],[moenstFejl,1,3,5]]);
P('m0_m2','m2','Flere mønstre','Voksende mønstre','tal',[[moenstX,1,2,6],[moenstFejl,1,2,5],[G.moenster,2,2,5]],[[voksFig,1,3,6],[rm20,1,3,5],[rmSkip,3,3,5]]);
P('m0_pl','pl','Over og under','Placering i billeder','form',[[stakQ,1,2,6],[raekkeQ,1,2,6],[G.placering,1,1,4]],[[stakQ,3,3,5],[raekkeQ,3,3,5],[koeQ,1,3,5],[dybdeQ,1,3,4]]);
P('m0_vh','vh','Venstre og højre','Hvem står hvor?','form',[[raekkeQ,1,2,6],[G.placering,2,2,5],[stakQ,1,2,5]],[[dybdeQ,1,3,5],[koeQ,3,3,5],[raekkeQ,3,3,5],[stakQ,3,3,4]]);
P(null,'fv','Foran og bagved','Foran, bagved og i kø','form',[[koeQ,1,2,6],[dybdeQ,1,2,5],[ordenN,1,1,5]],[[koeQ,3,3,5],[dybdeQ,3,3,5],[ordenN,3,3,5],[stakQ,3,3,4]]);
P(null,'ro','Rute og retning','Rute og retning på kortet','form',[[G.placering,1,2,8],[raekkeQ,1,2,5],[stakQ,2,2,4]],[[G.placering,3,3,8],[koeQ,3,3,5],[dybdeQ,3,3,4]]);
P(null,'ml','Mønstre med lyd og krop','Mønstre med tal','tal',[[moenstY,1,2,6],[moenstTael,1,2,5],[moenstFejl,1,2,5]],[[rm30,1,3,5],[voksFig,3,3,5],[moenstPeriode,3,3,5],[rmSkip,3,3,4]]);
P(null,'r6','Repetition: mønstre og placering','Repetition: mønstre og placering','form',[[moenstAB,1,2,4],[moenstFejl,1,2,4],[raekkeQ,1,2,4],[stakQ,1,2,4],[koeQ,1,2,4]],[[moenst3,3,3,4],[voksFig,2,3,4],[dybdeQ,2,3,4],[koeQ,3,3,4],[raekkeQ,3,3,4]]);
/* Del 7: Måling */
P('m0_kl','kl','Hvor lang er den?','Måle med klodser','form',[[G.laengdeMaal,1,1,6],[maalMed,1,2,5],[stolpe,1,2,5]],[[maalMed,3,3,5],[G.laengdeMaal,3,3,5],[laengdeHv,3,3,4],[stolpe,3,3,4]]);
P('m0_lo','lo','Længst og kortest','Højere og længere','form',[[G.laengst,1,1,6],[stolpe,1,2,6],[laengdeHv,1,2,5]],[[G.laengst,3,3,5],[stolpe,3,3,5],[laengdeHv,3,3,4],[stoerrelse,3,3,4]]);
P('m0_vg','vg','Hvad vejer mest?','Tung og let','form',[[G.tungest,1,1,6],[tungLet,1,2,6],[skaalQ,1,1,5]],[[tungLet,3,3,6],[skaalQ,3,3,6],[laengdeHv,3,3,4]]);
P('m0_vs','vs','Vægtskålen','Vægten i balance','form',[[skaalQ,1,2,8],[tungLet,1,2,4],[G.tungest,1,1,4]],[[skaalQ,3,3,8],[tungLet,3,3,5],[dobbelt,1,3,4]]);
P('m0_rm','rm','Hvad kan der være mest i?','Mere eller mindre vand','form',[[G.rumfang,1,1,5],[mestVand,1,2,5],[fyldQ,1,2,6]],[[fyldQ,3,3,6],[mestVand,3,3,5],[stoerrelse,3,3,5]]);
P(null,'st','Stor og lille','Højere og lavere','form',[[stoerrelse,1,2,6],[stolpe,1,2,6],[laengdeHv,1,2,5]],[[stoerrelse,3,3,6],[stolpe,3,3,5],[maalMed,2,3,5]]);
P(null,'mh','Måle med klodser og skridt','Måle med forskellige enheder','form',[[maalMed,1,2,8],[G.laengdeMaal,1,1,5],[stolpe,1,1,4]],[[maalMed,3,3,6],[fyldQ,3,3,5],[skaalQ,3,3,5]]);
P(null,'r7','Repetition: måling','Repetition: måling','form',[[maalMed,1,2,4],[stolpe,1,2,4],[skaalQ,1,2,4],[fyldQ,1,2,4],[tungLet,1,2,4]],[[maalMed,3,3,4],[stolpe,3,3,4],[skaalQ,3,3,4],[fyldQ,3,3,4],[stoerrelse,3,3,4]]);
/* Del 8: Tal til 20 */
P('m0_t20','t20','Tallene op til 20','Tallene op til 30','tal',[[tael20,1,2,5],[tiereR20,1,2,5],[G.tal20,1,1,4],[hoerTal20,1,2,4]],[[tael30,1,3,5],[tiereR30,1,3,5],[klod30,1,3,5],[tiEn30,1,3,4]]);
P('m0_tt','tt','Tæl til 20','Tæl til 30','tal',[[taelKun20,1,2,5],[efter20,1,2,5],[rm20,1,2,5],[tael20,2,2,4]],[[tael30,3,3,5],[efter30,1,3,5],[rm30,1,3,5],[rmSkip,3,3,4]]);
P(null,'te','En tier og lidt til','Tiere og enere','tal',[[tiPlus20,1,2,6],[klod20,1,2,5],[G.tal20,1,2,5]],[[tiEn30,1,3,6],[klod30,1,3,5],[tiPlus30,1,3,5]]);
P(null,'tb','Tæl i bunker med ti','Tiere','tal',[[tiereR20,1,2,6],[taelKun20,1,2,5],[klod20,1,2,5]],[[G.tiere100,1,1,5],[tiAfstand,1,3,5],[tiEn30,1,3,5],[tiereR30,1,3,4]]);
P(null,'tn','Tallinjen til 20','Tallinjen til 30','tal',[[tlinje20,1,2,6],[efter20,1,2,5],[hoerTal20,1,2,5]],[[tlinje30,1,3,6],[rm30,1,3,5],[mm30,1,3,5]]);
P(null,'tf','Før, efter og mellem','Hop på tallinjen','tal',[[efter20,1,2,6],[rm20,1,2,5],[storst20,1,2,5]],[[efter30,1,3,5],[rmSkip,3,3,6],[tiAfstand,1,3,5]]);
P(null,'sm2','Større og mindre til 20','Større, mindre eller lige','tal',[[storst20,1,2,6],[mm8,1,2,5],[tlinje20,1,2,5]],[[tegn,1,3,6],[storst30,1,3,5],[mm30,1,3,5]]);
P(null,'r8','Repetition: tal til 20','Repetition: tal til 30','tal',[[tael20,1,2,4],[efter20,1,2,4],[storst20,1,2,4],[tiPlus20,1,2,4],[tiereR20,1,2,4]],[[tael30,3,3,4],[efter30,3,3,4],[tegn,3,3,4],[tiEn30,3,3,4],[rm30,3,3,4]]);
/* Del 9: Tid og penge */
P('m0_ud','ud','Ugens dage','Hvilken dag?','tid',[[ugedagB,1,2,8],[ugeBank,1,2,6],[aarFakt,1,1,3]],[[ugedagA,1,3,6],[ugeBank,3,3,5],[maanedQ,1,3,5]]);
P('m0_aa','aa','Årstiderne','Årstider og måneder','tid',[[aarFakt,1,2,8],[G.aarstid,1,1,5],[tael5,1,1,3]],[[aarFakt,3,3,6],[maanedQ,1,3,6],[aarMd,1,3,4]]);
P(null,'dn','Dag og nat','Morgen, middag og aften','tid',[[dagBank,1,2,8],[hverdag,1,2,8]],[[dagBank,3,3,6],[hverdag,3,3,6],[ugeBank,3,3,4]]);
P(null,'ur','Uret','Hele timer på uret','tid',[[uretQ,1,1,8],[urLang,1,2,4],[dagBank,1,1,4]],[[uretQ,2,3,8],[urLang,3,3,4],[G.klokHalv,1,1,5]]);
P('m0_pe','pe','Tæl penge','Tæl penge til 30','penge',[[G.penge0,1,1,6],[moentVaerdi,1,2,8],[moentKoeb,1,1,3]],[[moentVaerdi,3,3,6],[G.penge0,2,2,5],[moentKoeb,3,3,5]]);
P(null,'mk','Mønterne','Mønter og kroner','penge',[[moentVaerdi,1,1,6],[moentKoeb,1,1,6],[G.penge0,1,1,4]],[[moentVaerdi,2,3,6],[moentKoeb,2,2,5],[regnP10,2,3,5]]);
P(null,'ko','Køb med mønter','Byttepenge','penge',[[moentKoeb,1,2,8],[moentVaerdi,2,2,8]],[[moentKoeb,3,3,8],[moentVaerdi,3,3,8]]);
P(null,'r9','Repetition: tid og penge','Repetition: tid og penge','tid',[[ugedagB,1,2,4],[aarFakt,1,2,4],[dagBank,1,2,4],[moentVaerdi,1,2,4],[uretQ,1,1,4]],[[ugedagA,3,3,4],[maanedQ,3,3,4],[uretQ,3,3,4],[moentKoeb,3,3,4],[hverdag,3,3,4]]);
/* Del 10: Data og blandet */
P('m0_ts','ts','Tællestreger','Tællestreger og tabeller','data',[[G.taellestreger,1,1,8],[sf10,1,2,6],[soejleQ,1,1,3]],[[taelTabel,1,3,6],[sf20,2,3,6],[soejleQ,2,3,4]]);
P('m0_pt','pt','Billeddiagrammer','Søjlediagrammer','data',[[G.piktogram,1,1,8],[soejleQ,1,1,6],[sf10,1,1,3]],[[soejleQ,2,3,8],[billedDia,1,3,6],[sf20,2,3,3]]);
P('m0_ch','ch','Kan det ske?','Sikkert, muligt eller umuligt','data',[[G.chance,1,1,6],[kanDet,1,2,8],[sorterGrp,1,1,3]],[[kanDet,3,3,6],[G.chance,3,3,6],[sf20,3,3,4]]);
P(null,'so','Sorter efter farve','Sorter og tæl','data',[[sf10,1,2,8],[sorterGrp,1,2,8]],[[sf20,3,3,8],[passerTil,1,3,8]]);
P(null,'sg','Hvilken gruppe?','Sorteringsregler','data',[[sorterGrp,1,2,8],[udenfor0,1,2,8]],[[passerTil,1,3,6],[udenfor0,3,3,6],[sorterGrp,3,3,4]]);
P(null,'dl','Del lige','Halvdelen','gd',[[fordel,1,2,8],[halvQ,1,2,6],[dele2,1,1,4]],[[fordel,3,3,6],[halvQ,3,3,6],[dobbelt,3,3,5],[dele2,3,3,3]]);
P(null,'bl','Blandet: tal og regning','Blandet: tal og regning til 20','auto',[[tael10,1,2,4],[regnP8,1,2,4],[regnM8,1,2,4],[hPM6,1,2,4],[efter10,1,2,4]],[[tael30,3,3,4],[regnPM20,3,3,4],[hPM20,3,3,4],[tegn,3,3,4],[tiEn30,3,3,4]]);
P(null,'r10','Den store afslutning','Den store afslutning','auto',[[tael10,1,2,3],[formNavn,1,2,3],[moenstAB,1,2,3],[skaalQ,1,2,3],[ugedagB,1,2,3],[moentVaerdi,1,2,3],[soejleQ,1,1,3]],[[tael30,3,3,3],[hjoerner,3,3,3],[moenst3,3,3,3],[maalMed,3,3,3],[ugedagA,3,3,3],[moentKoeb,3,3,3],[soejleQ,3,3,3]]);

TF.regHaefte(PB,PA,{sid:'mat',grade:0,old:'g0',id:'g0',prefix:'m0',title:'0. klasse',temaB:'Tal til 10 og 20, plus og minus med billeder, former, mønstre, måling, tid og penge, tællestreger',temaA:'Tal til 30, tiere og enere, plus og minus med tegn, dele lige og halv, former, mønstre med regel, måling, ur, sortering og data'});
TF.MH[0]={B:PB,A:PA};
})();

/* Tusindfryd: Natur/teknologi 0. klasse som hæfte (Basis og Avanceret), 10 dele á 8 sider.
   Barnet kan endnu ikke læse: al viden står i prompt og svarmuligheder (læses op), med emojis og dyrefotos.
   Basis = børnehaveklassens natur og naturfaglige fænomener (dyr, krop, sund mad, årstider og vejr, planter, flyde/synke,
   magneter, materialer, affald, dag og nat, sol og måne).
   Avanceret = som Foundation i Australian Curriculum v9 Science, sværere: levende/ikke-levende, hvad dyr og planter har brug for,
   kropsdele og deres funktion, skyggen og solen, vejrændringer, materialers egenskaber, skubbe og trække, lyde, bevægelse.
   Rytme i hver del: Opdag · Lær ordene · Øv · Sortér og sammenlign · Undersøg som en forsker · Øv mere · Hav det sjovt · Tegn og fortæl.
   Alt indhold er selvskrevet. Opgavetyper laves af små fabrikker (BK, JN, GR, UD, TL) ud fra tekstlinjer. */
(function(){
const TF=(typeof window!=='undefined'?window:globalThis).TF;
const {pick,sample,shuffle,q}=TF;
const NG=TF.NGEN;
const mkn=(nm,f)=>{Object.defineProperty(f,'name',{value:nm});return f};
const vis=e=>!e?{}:e.startsWith('foto:')?{foto:e.slice(5)}:{bigEmoji:e};
const key=(p,a)=>[p,'','',a].join('|');
/* Linjeformat: 'niveau|spørgsmål|rigtigt svar|forkert;forkert;forkert|ledetråd|emoji (eller foto:navn)' */
const parse=s=>{const p=s.split('|');return {l:+p[0],p:p[1],a:p[2],w:p[3].split(';').filter(Boolean),h:p[4],e:(p[5]||'').trim()}};
const choose=(items,L,seen,kf)=>{const pool=items.filter(i=>i.l<=L),isNew=i=>!seen||!seen.has(kf(i));let fresh=pool.filter(isNew);if(!fresh.length)fresh=items.filter(i=>i.l<=L+1&&isNew(i));const from=fresh.length?fresh:pool,top=from.filter(i=>i.l===L);
  return top.length&&Math.random()<.6?pick(top):pick(from)};
/* De længste forkerte svar vælges først, så det rigtige ikke kan gættes som det længste */
const longest=(w,n,a)=>{const s=shuffle(w).sort((x,y)=>y.length-x.length);return s.slice(0,n)};
/* Almindeligt flervalgsspørgsmål. På niveau 1 kun 3 muligheder. */
const BK=(nm,lines)=>{const items=lines.map(parse);
  const g=mkn(nm,(L,t,seen)=>{const i=choose(items,L,seen,x=>key(x.p,x.a));
    return q.mc(i.p,i.a,longest(i.w,Math.min(L===1?2:3,i.w.length),i.a),Object.assign({hint:i.h},vis(i.e)))});
  g.pool=L=>items.filter(i=>i.l<=L).length;return g};
/* Sandt eller falsk: 'niveau|påstand|J eller N|ledetråd|emoji' */
const JN=(nm,lines)=>{const items=lines.map(s=>{const p=s.split('|');return {l:+p[0],p:p[1],a:p[2]==='J'?'Sandt':'Falsk',h:p[3],e:(p[4]||'').trim()}});
  const g=mkn(nm,(L,t,seen)=>{const i=choose(items,L,seen,x=>key('Er det sandt eller falsk? '+x.p,x.a));
    return q.mc('Er det sandt eller falsk? '+i.p,i.a,[i.a==='Sandt'?'Falsk':'Sandt'],Object.assign({hint:i.h,count:2},vis(i.e)))});
  g.pool=L=>items.filter(i=>i.l<=L).length;return g};
/* Sortér: grupper [navn, ledetråd, ['emoji ord', …]]. GR: hvor hører tingen til? UD: hvad passer ikke ind? */
/* »emoji ord~Gruppe~Gruppe«: de nævnte grupper kan også passe på tingen og må ikke være forkerte svar til den */
const split=s=>{const k=s.indexOf(' '),x=s.slice(k+1).split('~');return [s.slice(0,k),x[0],x.slice(1)]};
const GR=(nm,tmpl,groups)=>mkn(nm,(L,t,seen)=>{
  let g,it,k=0;do{g=pick(groups);it=split(pick(g[2]));k++}while(seen&&seen.has(key(tmpl(it[1]),g[0]))&&k<10);
  const others=groups.filter(x=>x!==g&&!it[2].includes(x[0])).map(x=>x[0]);
  return q.mc(tmpl(it[1]),g[0],sample(others,L===1?2:3),{hint:g[1],bigEmoji:it[0]})});
const UD=(nm,groups,txt0)=>mkn(nm,(L,t,seen)=>{const sp=g=>g[3]||txt0||'Hvilken ting passer ikke ind?';
  let g,o,three,odd,k=0;do{g=pick(groups);o=pick(groups.filter(x=>x!==g));three=sample(g[2],3).map(split);odd=split(pick(o[2]));k++}while(seen&&seen.has(key(sp(g),odd[1]))&&k<12);
  const all=shuffle([...three,odd]);
  return q.mc(sp(g),odd[1],three.map(x=>x[1]),{hint:g[1],visual:`<div class="emo">${all.map(x=>x[0]).join(' ')}</div>`,count:4})});
/* Tæl: [emoji, flertal] — barnet tæller emojis */
const TL=(nm,list,mx)=>mkn(nm,(L,t,seen)=>{const [e,n]=pick(list),k=1+Math.floor(Math.random()*(L===1?Math.min(mx,5):mx));
  const w=[];for(let j=Math.max(1,k-2);j<=k+2&&w.length<4;j++)if(j!==k)w.push(j);
  return q.mc(`Hvor mange ${n} kan du tælle?`,String(k),w.map(String).slice(0,L===1?2:3),{visual:`<div class="emo">${e.repeat(k)}</div>`,hint:'Peg på hver ting med fingeren, og sig tallene højt: 1, 2, 3 …'})});
/* Et NGEN-baneskift: på niveau 1 højst 3 muligheder, og et nyt navn (så Basis og Avanceret ikke deler opgavetype) */
const W=g=>mkn('w_'+g.name,(L,t,seen)=>{const x=g(L,t,seen);
  if(L===1&&x.kind==='mc'&&x.options.length>3){x.options=[x.answer,...sample(x.options.filter(o=>o!==x.answer),2)];x.count=3}return x});
/* Dyrefotos: [navn, ledetråd] */
const FOT=(nm,list,tx)=>mkn(nm,(L,t,seen)=>{let a,k=0;do{a=pick(list);k++}while(seen&&seen.has(key(tx,a[0]))&&k<10);
  return q.mc(tx,a[0],sample(list.filter(x=>x!==a).map(x=>x[0]),L===1?2:3),{foto:a[0],hint:a[1]})});
/* Skriv selv: tegn og fortæl. Lavt min (0. klasse). */
const SK=[
 ['Tegn dit yndlingsdyr. Sig, hvad det hedder, og hvor det bor. Skriv et par ord.','Skriv en sætning om dit dyr: Hvad spiser det, og hvor bor det?'],
 ['Tegn dyrets hjem. Sig, hvad dyret spiser. Skriv et par ord.','Skriv en sætning om, hvor et dyr bor, og hvad det spiser.'],
 ['Tegn en plante. Sig, hvad den skal have for at vokse. Skriv et par ord.','Skriv to ting, en plante skal have for at vokse.'],
 ['Tegn dig selv. Peg på dine øjne, ører og næse. Skriv et par ord.','Skriv, hvad du bruger dine øjne, ører og næse til.'],
 ['Tegn dit yndlingsmåltid. Sig, hvorfor det er sundt. Skriv et par ord.','Skriv en sætning om, hvorfor man skal børste tænder.'],
 ['Tegn vejret i dag. Sig, hvad du skal have på. Skriv et par ord.','Skriv en sætning om vejret i dag og om, hvad du har på.'],
 ['Tegn din yndlingsårstid. Sig, hvad der sker i naturen. Skriv et par ord.','Skriv to ting, der sker i naturen i din yndlingsårstid.'],
 ['Tegn Solen om dagen og Månen om natten. Sig, hvad du kan se. Skriv et par ord.','Skriv en sætning om, hvad der er forskelligt på dagen og om natten.'],
 ['Tegn noget, der flyder, og noget, der synker. Skriv et par ord.','Skriv en sætning om en ting, der flyder, og en ting, der synker.'],
 ['Tegn en ting af træ, en af metal og en af plastik. Sig, hvilken skraldespand de skal i. Skriv et par ord.','Skriv om en ting. Hvad er den lavet af, og hvordan kan man bruge den igen?']];
const skriv=d=>mkn('skriv'+d,L=>{const av=L>=3;
  return {kind:'skriv',prompt:`<b>Tegn og fortæl.</b> ${SK[d][av?1:0]}`,answer:'(skriv selv)',min:av?5:3,
    checks:av?['Jeg har tegnet eller tænkt på noget. 🎨','Jeg har skrevet mine ord. ✏️','Jeg har læst det højt for en voksen. 🗣️','Mine ord passer til opgaven. ✅']:['Jeg har tegnet en tegning. 🎨','Jeg har fortalt en voksen om den. 🗣️','Jeg har skrevet et par ord. ✏️'],
    hint:av?'Skriv mindst 5 ord. Tegn først, hvis det hjælper.':'Skriv mindst 3 ord. Du må gerne tegne først og skrive bagefter.',explain:''}});
const H=TF.dHaefte('n0',skriv),{PB,PA,side2,sk}=H;
const side=(...a)=>side2(...a);
/* ===== Del 1: Dyr og deres unger (Basis) · Levende og ikke-levende dyr (Avanceret) ===== */
const fotoDyr=FOT('fotoDyr',[['hund','Dyret logrer med halen og siger vov.'],['kat','Dyret spinder, siger mjav og fanger mus.'],['ko','Dyret siger muh og giver os mælk.'],['hest','Man kan ride på dyret. Det vrinsker.'],['hare','Dyret har lange ører og hopper hurtigt.'],['mariehøne','Det er et lille rødt dyr med sorte prikker.'],['ræv','Dyret er rødt, har en busket hale og bor i skoven.'],['egern','Dyret klatrer i træer og samler nødder.'],['pindsvin','Dyret har pigge og ruller sig sammen til en kugle.'],['delfin','Dyret svømmer i havet og springer op af vandet.'],['elefant','Dyret har en lang snabel og store ører.'],['mus','Dyret er lille, siger pip og har en lang, tynd hale.'],['solsort','Fuglen er sort og har et gult næb. Den synger flot.'],['stork','Fuglen har lange røde ben og et langt næb.'],['ugle','Fuglen har store øjne og er vågen om natten.'],['svane','Fuglen er stor og hvid og svømmer på en sø.'],['pingvin','Fuglen kan ikke flyve. Den bor, hvor der er is.'],['høne','Fuglen siger kluk og lægger æg.'],['frø','Dyret er grønt, hopper og siger kvæk.'],['bi','Dyret summer og laver honning.'],['sommerfugl','Dyret har farverige vinger og flyver fra blomst til blomst.'],['edderkop','Dyret har otte ben og laver et spind.']],'Hvilket dyr kan du se på fotoet?');
const dyrLyd=BK('dyrLyd',[
'1|Hvad siger koen?|Muh|Mjav;Vov|Koen går på marken og giver mælk.|🐮',
'1|Hvad siger hunden?|Vov|Muh;Mjav|Hunden logrer med halen.|🐶',
'1|Hvad siger katten?|Mjav|Vov;Øf;Tut tut|Katten spinder, når den er glad.|🐱',
'1|Hvad siger grisen?|Øf|Mjav;Muh|Grisen er lyserød og ligger i mudder.|🐷',
'1|Hvad siger fåret?|Mæh|Vov;Kluk|Fåret har uld, som man kan strikke af.|🐑',
'1|Hvad siger hønen?|Kluk|Muh;Pip;Brøl|Hønen lægger æg.|🐔',
'1|Hvad siger anden?|Rap rap|Mjav;Øf|Anden svømmer på en sø.|🦆',
'1|Hvad siger frøen?|Kvæk|Mæh;Vov;Pip|Frøen hopper og bor ved en sø.|🐸',
'2|Hvad siger hesten?|Vrinsk|Muh;Mæh;Kvæk|Man kan ride på hesten.|🐴',
'2|Hvad siger uglen?|Uhu|Mjav;Kvæk|Uglen er vågen om natten.|🦉',
'2|Hvad siger musen?|Pip|Muh;Vov|Musen er lille og har en lang, tynd hale.|🐭',
'2|Hvad siger bien?|Bzzz|Mjav;Vov|Bien flyver fra blomst til blomst.|🐝']);
const ung1=W(NG.dyrUnge);
const gaaFly=GR('dyrBev',w=>`Hvordan kommer ${w} rundt?`,[
['Går på land','Kig på billedet. Har dyret ben, som det går på?',['🐄 en ko','🐴 en hest','🐕 en hund','🐇 en hare','🐘 en elefant','🦒 en giraf']],
['Flyver','Kig på billedet. Har dyret vinger?',['🐦 en fugl','🦋 en sommerfugl','🐝 en bi','🦉 en ugle','🦅 en ørn','🪰 en flue']],
['Svømmer','Kig på billedet. Bor dyret i vandet?',['🐟 en fisk','🐬 en delfin','🐋 en hval','🦈 en haj','🐠 en klovnefisk','🦭 en sæl']]]);
const dyrType=UD('dyrType',[
['fugle','Tre af dem har fjer og to ben.',['🐔 en høne','🦆 en and','🦉 en ugle','🐧 en pingvin','🦅 en ørn']],
['fisk','Tre af dem bor i vandet og har finner.',['🐟 en torsk','🦈 en haj','🐠 en klovnefisk','🐡 en kuglefisk']],
['insekter','Tre af dem er små og har seks ben.',['🐝 en bi','🦋 en sommerfugl','🐞 en mariehøne','🐜 en myre']],
['pattedyr','Tre af dem har pels og fire ben.',['🐶 en hund','🐱 en kat','🐴 en hest','🐰 en kanin','🐮 en ko']]]);
const dyrTael=TL('dyrTael',[['🐶','hunde'],['🐱','katte'],['🐟','fisk'],['🐦','fugle'],['🐞','mariehøns'],['🐄','køer'],['🐝','bier'],['🐸','frøer']],8);
const dyrForsog=BK('dyrForsog',[
'1|Gæt først. Du stiller en skål vand ud i haven. Hvem tror du kommer og drikker?|Fuglene|Fiskene;Elefanterne|Tænk på, hvem der flyver rundt i haven og er tørstig.|🐦',
'1|Gæt først. En voksen løfter en sten i haven. Hvad tror du, der sidder under?|En regnorm|En elefant;En løve|Tænk på et lille dyr, der kan lide mørke og fugt.|🪱',
'1|Gæt først. Du kigger på en blomst. Hvilket dyr tror du kommer på besøg?|En bi|En haj;En ko|Dyret summer og samler sød saft fra blomsten.|🌼',
'1|Du har kigget på en snegl, der kravler. Hvad skete der bag den?|Den lavede et vådt spor|Den lavede en lyd;Den blev rød;Den lavede et stort hul|Tænk på, hvad man kan se på jorden, når sneglen er kravlet forbi.|🐌',
'1|Gæt først. Du går en tur ved en sø med en voksen. Hvem tror du svømmer på vandet?|En and|En ko;En hest|Dyret siger rap rap og har svømmehud.|🦆',
'1|Du har lagt frø på et fuglebræt. Hvem kom og spiste dem?|Fugle|Fisk;Heste|Tænk på dyr med et lille næb.|🌻',
'2|Gæt først. Du tæller benene på en myre. Hvor mange tror du, den har?|6|2;10|Se på en bi eller en flue. De har lige så mange ben som en myre.|🐜',
'2|Du har set en kat og en fugl. Hvem har fjer?|Fuglen|Katten;Begge|Tænk på, hvad der dækker kroppen på en kat.|🐦',
'2|Gæt først. Du kigger på en regnorm på et vådt fortov. Har den ben?|Nej|Ja, fire;Ja, seks|Se godt efter. Hvordan kommer ormen frem?|🪱',
'2|Du har set et pindsvin. Hvad har det på ryggen?|Pigge|Fjer;Skæl;Vinger|Dyret ruller sig sammen, så ingen kan tage det.|🦔']);
const dyrGaade=BK('dyrGaade',[
'1|Jeg har pels og siger mjav. Hvem er jeg?|En kat|En hund;En ko|Jeg spinder, når jeg er glad.|🐱',
'1|Jeg har fire ben og siger muh. Hvem er jeg?|En ko|En kat;En høne|Jeg giver mælk.|🐮',
'1|Jeg bor i vandet og har finner. Hvem er jeg?|En fisk|En fugl;En hund|Jeg kan ikke gå på land.|🐟',
'1|Jeg har vinger og siger kluk. Hvem er jeg?|En høne|En ko;En gris|Jeg lægger æg.|🐔',
'1|Jeg er lille, grøn og hopper. Jeg siger kvæk. Hvem er jeg?|En frø|En fisk;En hest|Jeg bor ved en sø.|🐸',
'1|Jeg er lille og rød med sorte prikker. Hvem er jeg?|En mariehøne|En flue;En hest;En sommerfugl|Jeg er en lille bille med prikker på ryggen.|🐞',
'2|Jeg har otte ben og laver et spind. Hvem er jeg?|En edderkop|En bi;En myre;En skildpadde|Jeg fanger fluer i mit net.|🕷️',
'2|Jeg har pigge og ruller mig sammen. Hvem er jeg?|Et pindsvin|En kat;Et egern;Et vildsvin|Jeg går ud om natten og spiser snegle.|🦔',
'2|Jeg har en snabel og store ører. Hvem er jeg?|En elefant|En mus;En hest;En krokodille|Jeg er det største dyr på land.|🐘',
'2|Jeg flyver om natten og har store øjne. Hvem er jeg?|En ugle|En høne;En and|Jeg siger uhu.|🦉']);
const dyrJN=JN('dyrJN',[
'1|En hund har fire ben.|J|Tæl benene på en hund, du har set.|🐶',
'1|En fisk kan gå i skole.|N|Tænk på, hvor fisk bor.|🐟',
'1|En kat siger mjav.|J|Tænk på en kat, der vil have mad.|🐱',
'1|En ko giver mælk.|J|Tænk på, hvad vi drikker til morgenmad.|🐮',
'1|En høne har fire ben.|N|Tæl benene på en fugl.|🐔',
'1|En kylling er ungen af en høne.|J|Tænk på æg, der klækkes.|🐥',
'1|En hvalp er ungen af en kat.|N|Tænk på, hvem der siger vov.|🐶',
'1|En sommerfugl har vinger.|J|Tænk på, hvordan den kommer fra blomst til blomst.|🦋',
'2|En edderkop er et insekt.|N|Tæl benene. Insekter har ikke så mange.|🕷️',
'2|En delfin er en fisk.|N|Delfinen kommer op for at trække vejret.|🐬',
'2|En flagermus kan flyve.|J|Tænk på et dyr, der hænger med hovedet nedad.|🦇',
'2|Alle fugle kan flyve.|N|Tænk på pingvinen.|🐧']);
/* ---- Avanceret ---- */
const levIkke=GR('levIkke',w=>`Er ${w} levende eller ikke levende?`,[
['Levende','Kan den vokse, spise eller få unger?',['🐶 en hund','🌷 en blomst','🐟 en fisk','🌳 et træ','🐝 en bi','🐌 en snegl','🍄 en paddehat']],
['Ikke levende','Kan den vokse eller få unger? Tænk på, om den kan spise.',['🪨 en sten','🚗 en bil','⚽ en bold','🧸 en bamse','🪑 en stol','📱 en telefon','🧱 en mursten']]]);
const levUd=UD('levUd',[
['levende','Tre af dem er levende. De kan vokse.',['🐶 en hund','🌷 en blomst','🐟 en fisk','🌳 et træ','🐝 en bi']],
['ikke levende','Tre af dem er lavet af mennesker eller er ikke levende.',['🪨 en sten','🚗 en bil','⚽ en bold','🪑 en stol','📱 en telefon']]],'Hvilken ting hører ikke sammen med de andre?');
const levTegn=BK('levTegn',[
'3|Hvad kan alle levende ting?|Vokse|Flyve;Løbe;Synge|En lille plante bliver til en stor plante. Hvad sker der med den?|🌱',
'3|Hvad skal alle levende dyr have?|Mad og vand|Slik og saft;Tøj og sko;Bøger og blyanter|Tænk på, hvad du selv har brug for hver dag.|🐕',
'3|Hvad kan en sten ikke?|Vokse|Ligge stille;Være grå;Være hård|Stenen får aldrig unger og bliver ikke større.|🪨',
'3|Hvad kan levende ting få?|Unger|Batterier;Hjul;Ledninger|En hund kan få hvalpe. Hvad kan en bil få?|🐶',
'3|Hvad skal planter have for at leve?|Vand og lys|Mad fra en skål;Sko;Et tæppe|Tænk på, hvad du giver en blomst i vindueskarmen.|🌻',
'3|Hvad sker der med en levende ting, der ikke får vand?|Den dør|Den bliver stærkere;Den vokser hurtigere;Den får flere unger|Prøv at tænke på en blomst, som man glemmer at vande.|🥀',
'3|Hvorfor er en bil ikke levende?|Den kan ikke vokse|Den er stor;Den er hård;Den har fire hjul|Kan en bil få unger eller blive større af sig selv?|🚗',
'3|Hvad gør levende ting, når de er sultne?|Spiser eller suger næring|Sover i en kasse;Tænder et lys;Kører en tur;Skriver og regner i hånden|Planter suger vand med rødderne. Dyr spiser mad.|🍽️']);
const dyrBehov=BK('dyrBehov',[
'3|Hvad skal en kanin have hver dag?|Mad, vand og et sted at bo|En bold, et tæppe og en hue;Slik, saft og kiks;Bare en stor bold|Tænk på, hvad dit kæledyr skal have.|🐰',
'3|Hvorfor skal en fisk have rent vand?|Den trækker vejret i vandet|Den vil løbe rundt på land;Den sover i sengen;Den kan flyve|Fisken har gæller, ikke lunger.|🐠',
'3|Hvad bruger fugle til at bygge rede?|Kviste og strå|Sten og sand;Papir og tape;Plastik og snor|Se på en rede. Hvad er den flettet af?|🪺',
'3|Hvorfor har dyr brug for ly?|For at holde sig tørre og trygge|For at få en ny kam;For at kunne tælle til ti;For at lege i regnen hele dagen|Tænk på, hvor du går hen, når det regner.|🏠',
'3|Hvad drikker en hvalp først, når den er lille?|Mælk fra sin mor|Saftevand;Sodavand;Te med sukker|Alle pattedyrsunger får mælk.|🐶',
'3|Hvad skal en hund have for at kunne trække vejret?|Luft|Sand;Sne;Mælk|Du trækker også vejret hele tiden. Det er noget, du ikke kan se.|💨',
'3|Hvor sover en fugleunge?|I reden|I en seng;I et æble;I en skuffe|Det er en lille kurv af kviste i et træ.|🪺',
'3|Hvad skal du give et kæledyr, når det er tørstigt?|Frisk vand|Slik;Sodavand;Sand|Det er det samme, du selv drikker, når du er tørstig.|💧']);
const dyrDele=BK('dyrDele',[
'3|Hvad bruger en fisk finnerne til?|At svømme|At løbe;At synge;At klatre i træer|Finner er som små årer i vandet.|🐟',
'3|Hvad bruger en fugl vingerne til?|At flyve|At svømme;At grave;At klatre|Når den basker med vingerne, løfter den sig.|🐦',
'3|Hvad bruger et egern halen til?|At holde balancen|At grave huller i jorden;At synge med;At fange fisk i søen|Halen hjælper egernet, når det løber på en gren.|🐿️',
'3|Hvad bruger en ko halen til?|At jage fluer væk|At flyve;At grave huller;At fange fisk|Hvad plejer at sidde og kilde på koen?|🐄',
'3|Hvad bruger en ugle de store øjne til?|At se i mørke|At lugte;At smage;At høre musik|Uglen er vågen om natten.|🦉',
'3|Hvad bruger en kat knurhårene til?|At mærke, hvor der er plads|At høre, hvor musen er;At svømme med i vandet;At smage på maden|Katten mærker med dem, om den kan komme gennem et hul.|🐱',
'3|Hvad bruger en elefant snablen til?|At drikke og gribe med|At flyve højt med;At synge og danse;At gå hurtigt på|Snablen er både næse og hånd.|🐘',
'3|Hvad bruger en frø de lange bagben til?|At hoppe|At flyve;At grave;At klatre|Tænk på, hvordan frøen kommer fra et blad til et andet.|🐸',
'3|Hvad bruger en and svømmefødderne til?|At svømme|At flyve;At grave;At klatre|Forestil dig en hånd med hud mellem fingrene.|🦆']);
const dyrForsogA=BK('dyrForsogA',[
'3|Gæt først. Du lægger en snegl på en tør klud og en våd klud, og en voksen kigger med. Hvor tror du, den kravler hen?|Til den våde klud|Til den tørre klud;Ingen af dem|Sneglen har blød hud, der ikke må tørre ud.|🐌',
'3|Du lægger et stykke æble ud i haven. Efter lidt tid kommer der besøg. Hvem tror du kommer først?|Fluer og myrer|Hajer;Elefanter;Krokodiller og hvaler|Små dyr kan lugte mad langt væk.|🍎',
'3|Du kigger på en myrebakke i fem minutter. Hvad ser du myrerne gøre?|Bære ting hjem|Sove alle sammen;Danse i rundkreds;Skrive breve|Se godt efter, hvad myrerne slæber på.|🐜',
'3|Gæt først. Hvor lever en regnorm bedst?|I fugtig jord|På tør asfalt;I en varm ovn;På en høj sten|En regnorm har brug for fugt, ellers tørrer den ud.|🪱',
'3|Du vil undersøge, om bier bedst kan lide gule eller røde blomster. Hvad skal du gøre?|Tælle bier ved begge slags|Plukke alle blomsterne;Fange bierne i en krukke;Gætte uden at kigge|En forsker kigger og tæller og skriver det ned.|🐝',
'3|Du har kigget på en mariehøne gennem en lup. Hvor mange ben har den?|Seks|Fire;Otte;Ti|Alle insekter har lige mange ben. Tæl dem på en bi.|🔍',
'3|Du sætter to fuglekasser op. Den ene har et hul, og den anden er helt lukket. Hvilken flytter fuglene ind i?|Den med hul|Den helt lukkede;Ingen af dem|Fuglene skal kunne komme ind og ud.|🏠',
'3|Du kigger efter dyr i skoven om natten med en voksen og en lommelygte. Hvilket dyr tror du, du ser?|En ugle|En høne;En ko;En andeunge|Dyret har store øjne og er vågent, mens andre sover.|🔦',
'3|Du har tegnet, hvad en fugl spiser på en uge. Hvad har du gjort?|Observeret|Gættet;Sovet;Malet;Fantaseret|Du har set på fuglen og tegnet, hvad du så.|📝',
'3|Du står ved dammen med en voksen og kaster havregryn i vandet. Hvem kommer?|Ænderne|Køerne;Hestene;Løverne|Dyrene svømmer og har næb.|🌾']);
const dyrGaadeA=BK('dyrGaadeA',[
'3|Jeg har otte ben, men er ikke et insekt. Jeg laver et net. Hvem er jeg?|En edderkop|En bi;En myre;En flue;En guldsmed|Insekter har kun seks ben. Jeg har flere.|🕸️',
'3|Jeg er et pattedyr, men jeg kan flyve. Jeg hænger med hovedet nedad. Hvem er jeg?|En flagermus|En fugl;En sommerfugl;En bi|Jeg har pels og sover om dagen.|🦇',
'3|Jeg er lille og blød og spiser blade. Jeg bliver til en sommerfugl. Hvem er jeg?|En larve|En haletudse;En kylling;En hvalp|Jeg pakker mig ind og bliver til noget andet.|🐛',
'3|Jeg er en fugl, men jeg kan ikke flyve. Jeg bor, hvor der er is og sne. Hvem er jeg?|En pingvin|En høne;En ugle;En ørn;En flamingo|Jeg svømmer godt.|🐧',
'3|Jeg bor i havet og trækker vejret i luften. Jeg er ikke en fisk. Hvem er jeg?|En delfin|En haj;En torsk;En krabbe|Jeg kommer op til overfladen for at få luft.|🐬',
'3|Jeg har pigge og går ud om natten. Jeg sover hele vinteren. Hvem er jeg?|Et pindsvin|Et egern;En hare;En kat;Et vildsvin|Jeg ruller mig sammen, hvis jeg bliver bange.|🦔',
'3|Jeg har hale og bor i vand. Jeg bliver til en frø. Hvem er jeg?|En haletudse|En fisk;En snegl;En and;En søstjerne|Jeg får ben, når jeg bliver større.|🐸',
'3|Jeg har seks ben og vinger og laver honning. Hvem er jeg?|En bi|En flue;En myre;En edderkop|Jeg bor i en stor kube med mange søstre.|🍯',
'3|Jeg er rød, har en busket hale og bor i en hule i skoven. Hvem er jeg?|En ræv|En ulv;Et egern;En hund|Jeg er i familie med hunden.|🦊',
'3|Jeg samler nødder, klatrer i træer og har en busket hale. Hvem er jeg?|Et egern|En ræv;En mus;En kat;Et pindsvin|Jeg gemmer min mad til vinteren.|🐿️']);
const dyrJNA=JN('dyrJNA',[
'3|En mariehøne er en bille.|J|Den har seks ben og to par vinger.|🐞',
'3|Alle dyr lægger æg.|N|Tænk på en ko og en hund.|🐄',
'3|En flagermus er en fugl.|N|Flagermusen har pels og får unger, som drikker mælk.|🦇',
'3|Dyr skal have mad og vand for at leve.|J|Tænk på, hvad du selv får hver dag.|🥣',
'3|En sten kan vokse langsomt ligesom en plante.|N|Kan en sten spise eller få unger?|🪨',
'3|Nogle dyr sover hele vinteren.|J|Tænk på pindsvinet og frøen.|🦔',
'3|En edderkop har seks ben.|N|Tæl benene på en edderkop. Der er flere.|🕷️',
'3|Fugle har tænder.|N|Se på en fugls næb.|🐦',
'3|Hvaler er pattedyr.|J|Hvalen får levende unger, som drikker mælk.|🐋',
'3|En bil er levende, fordi den kan køre.|N|Kan en bil få unger eller vokse?|🚗']);
const dyrVaekst=BK('dyrVaekst',[
'3|Hvad kommer ud af et hønseæg?|En kylling|En and;En hvalp;En kalv|Æggene ligger i reden og bliver ruget.|🥚',
'3|Hvad bliver en haletudse til?|En frø|En fisk;En slange;En and|Den mister halen og får ben.|🐸',
'3|Hvad bliver en larve til?|En sommerfugl|En regnorm;En edderkop;En fugl;En skildpadde|Larven pakker sig ind i en puppe først.|🦋',
'3|Hvad bliver en kalv til?|En ko|En hest;En gris;Et får|Kalven drikker mælk af sin mor.|🐮',
'3|Hvad bliver et føl til?|En hest|En ko;En kat;Et lam;En hvalp|Man kan ride på den voksne.|🐴',
'3|Hvad bliver en hvalp til?|En hund|En kat;En ræv;En ko;En kalv|Den leger med bolde og logrer.|🐕',
'3|Hvad bliver en ælling til?|En and|En høne;En gås;En svane|Den svømmer efter sin mor på søen.|🦆',
'3|Hvad drikker en lille hvalp?|Mælk fra sin mor|Saft;Vand med sukker;Sodavand;Vand fra en vandhane|Alle pattedyr får det af deres mor.|🍼']);
side2(null,'a1','Opdag: Dyr','Levende eller ikke levende?','ndyr',[[fotoDyr,1,2,5],[W(NG.dyrNavn),1,2,4],[dyrLyd,1,2,4]],[[levIkke,3,3,5],[levTegn,3,3,4],[levUd,3,3,4]]);
side2(null,'a2','Lær ordene: Dyr og lyde','Hvad har dyr brug for?','ndyr',[[dyrLyd,1,2,5],[fotoDyr,1,2,4],[ung1,1,2,4]],[[dyrBehov,3,3,5],[levUd,3,3,4],[dyrVaekst,3,3,4]]);
side2('n0_du','a3','Dyreunger','Dyrenes kropsdele','ndyr',[[ung1,1,2,5],[W(NG.dyrNavn),1,2,4],[dyrLyd,1,2,3]],[[dyrDele,3,3,5],[dyrBehov,3,3,4],[levIkke,3,3,4]]);
side2('n0_dd','a4','Pels, fjer eller skæl?','Fra unge til voksen','ndyr',[[W(NG.dyrDaekke),1,2,5],[gaaFly,1,2,4],[dyrType,1,2,4]],[[dyrVaekst,3,3,5],[levTegn,3,3,4],[dyrDele,3,3,4]]);
side2(null,'a5','Undersøg som en forsker: Dyr i haven','Undersøg som en forsker: Hvad gør dyr?','ndyr',[[dyrForsog,1,2,6],[fotoDyr,1,2,4],[W(NG.dyrNavn),1,2,3]],[[dyrForsogA,3,3,6],[levIkke,3,3,4],[dyrBehov,3,3,4]]);
side2('n0_dn','a6','Hvilket dyr er det?','Hvad kan dyr?','ndyr',[[W(NG.dyrBen),1,2,5],[dyrTael,1,2,4],[gaaFly,1,2,4]],[[dyrDele,3,3,5],[dyrVaekst,3,3,4],[levUd,3,3,4]]);
side2('n0_be','a7','Hav det sjovt: Dyregåder','Hav det sjovt: Gåder og sandt eller falsk','ndyr',[[dyrGaade,1,2,5],[dyrJN,1,2,5],[dyrLyd,1,2,3]],[[dyrGaadeA,3,3,5],[dyrJNA,3,3,5],[levIkke,3,3,3]]);
side2(null,'a8','Tegn og fortæl: Mit dyr','Tegn og fortæl: Mit dyr','ndyr',[sk(0),[ung1,1,2,3],[W(NG.dyrDaekke),1,2,3],[dyrType,1,2,3],[fotoDyr,1,2,3]],[sk(0),[levTegn,3,3,4],[dyrBehov,3,3,4],[dyrJNA,3,3,3]]);
/* ===== Del 2: Hvor dyr bor og hvad de spiser (Basis) · Dyrenes hjem, mad og behov (Avanceret) ===== */
const hjemW=W(NG.dyrHjem),foedeW=W(NG.dyrFoede);
const borFoto=BK('borFoto',[
'1|Hvor bor dyret på fotoet?|På en bondegård|I havet;I skoven;I en sandkasse|Vi får mælk af dyret, og der bor også høns.|foto:ko',
'1|Hvor bor dyret på fotoet?|I skoven|På en bondegård;I havet|Det er et vildt dyr med en busket hale.|foto:ræv',
'1|Hvor bor dyret på fotoet?|I havet|I skoven;På en bondegård|Dyret har finner og kan springe op af vandet.|foto:delfin',
'1|Hvor bor dyret på fotoet?|Hos mennesker|Ude i havet;I en myretue|Dyret får en kurv og en skål med mad af os.|foto:kat',
'1|Hvor bor dyret på fotoet?|På en sø|I en hule;På en mark|Dyret er hvidt og svømmer på vandet.|foto:svane',
'1|Hvor bor dyret på fotoet?|I haven|I havet;På en sø|Du kan finde det under en sten eller i en blomst.|foto:mariehøne',
'2|Hvor bor dyret på fotoet?|Hvor der er is og sne|Ude i en varm ørken;På en bondegård;I en grøn skov|Dyret har ikke brug for varmt tøj, fordi det har fjer og fedt.|foto:pingvin',
'2|Hvor bor dyret på fotoet?|På en mark|I havet;På en sø;I en fuglekasse|Dyret har lange ører og kan løbe hurtigt.|foto:hare',
'2|Hvor bor dyret på fotoet?|I skoven|I havet;På en bondegård|Dyret har pigge og går ud om natten.|foto:pindsvin',
'2|Hvor bor dyret på fotoet?|På savannen|I havet;I haven;I en fuglekasse|Dyret er stort og grå og har en lang snabel.|foto:elefant']);
const hjemGR=GR('hjemGR',w=>`Hvor bor ${w}?`,[
['På en bondegård','Tænk på, hvor man kan klappe dyr og samle æg.',['🐄 en ko','🐖 en gris','🐑 et får','🐔 en høne','🐴 en hest']],
['I skoven','Tænk på dyr, der bor mellem træerne.',['🦊 en ræv','🦌 et rådyr','🐿️ et egern','🦉 en ugle','🦔 et pindsvin']],
['I havet','Tænk på dyr, der svømmer i saltvand.',['🐟 en fisk','🐬 en delfin','🦈 en haj','🐋 en hval','🐙 en blæksprutte']]]);
const hjemUD=UD('hjemUD',[
['på bondegården','Tre af dem bor på en bondegård.',['🐄 en ko','🐖 en gris','🐑 et får','🐔 en høne']],
['i skoven','Tre af dem bor i skoven.',['🦊 en ræv','🦌 et rådyr','🐿️ et egern','🦉 en ugle']],
['i havet','Tre af dem bor i vandet.',['🐟 en fisk','🐬 en delfin','🦈 en haj','🐋 en hval']],
['i varme lande','Tre af dem bor, hvor det er varmt og tørt.',['🐘 en elefant','🦁 en løve','🦒 en giraf','🐪 en kamel']]],'Hvilket dyr bor ikke sammen med de andre?');
const dyrBo=BK('dyrBo',[
'1|Hvad hedder fuglens hjem?|En rede|Et hul;En hytte|Fuglen bygger det af kviste og strå i et træ.|🪺',
'1|Hvor sover hesten om natten?|I en stald|I en rede;I et spind|Det er et stort hus på bondegården.|🐴',
'1|Hvad hedder bienes hjem?|En kube|En stald;En rede|Bierne bor mange sammen og laver honning.|🐝',
'1|Hvor bor hunden?|I et hundehus eller hos mennesker|I en rede højt oppe i et træ;I et hul på havets bund|Hunden hører til os og vogter huset.|🐕',
'1|Hvad bor ræven i?|En hule|En stald;En kube|Hulen er et hul i jorden, hvor ungerne ligger.|🦊',
'1|Hvad bor en edderkop i?|Et spind|En stald;En kube|Det er et net af tråde, den selv har lavet.|🕷️',
'2|Hvad hedder myrernes hjem?|En tue|En kube;En stald|Det er en stor bunke af jord og pinde.|🐜',
'2|Hvad bor en snegl i?|Et hus på ryggen|En rede i et træ;Et hul i jorden;En bikube|Den bærer sit hus med sig.|🐌',
'2|Hvor bor en frø?|Ved en sø|I en kube;I en stald|Den skal være i nærheden af vand.|🐸',
'2|Hvor bor en grævling?|I en hule i jorden|I en rede i et træ;I et spind;I en stald|Den graver store gange under jorden.|🦡']);
const spis=BK('spis',[
'1|Hvad spiser koen?|Græs|Fisk;Kød|Koen går på marken og tygger hele dagen.|🐮',
'1|Hvad spiser kaninen?|Gulerødder|Fisk og kød;Kager|Kaninen har lange tænder og små kløer.|🐰',
'1|Hvad spiser kattene gerne?|Fisk|Græs;Hø|Katten mjaver i køkkenet, når den kan lugte maden.|🐱',
'1|Hvad spiser bien?|Saft fra blomster|Fisk fra havet;Kød og æg|Bien flyver fra blomst til blomst.|🐝',
'1|Hvad spiser hønen?|Korn|Is og kage;Slik|Hønen pikker rundt på jorden efter små ting.|🐔',
'1|Hvad spiser aben gerne?|Bananer|Kød;Sten;Æg og ost|Aben bor i træerne.|🐵',
'1|Hvad spiser en gris?|Alt muligt|Kun græs;Kun fisk;Kun æbler|Grisen er ikke kræsen.|🐷',
'1|Hvad spiser hesten?|Hø og græs|Fisk og rejer;Kød|Hesten står på marken eller i stalden.|🐴',
'2|Hvad spiser en løve?|Kød|Græs;Frugt|Løven jager på savannen.|🦁',
'2|Hvad spiser en panda?|Bambus|Fisk;Kød;Is og kage|Den sidder og tygger grønne stængler.|🐼',
'2|Hvad spiser en sommerfugl?|Saft fra blomster|Kød fra andre dyr;Fisk fra søen|Den har en lang snabel som et sugerør.|🦋',
'2|Hvad spiser et egern?|Nødder og kogler|Fisk og rejer;Kød og ben|Det samler dem til vinteren.|🐿️']);
const foedeGR=GR('foedeGR',w=>`Hvad spiser ${w} mest?`,[
['Planter','Dyret går og tygger. Det har flade tænder.',['🐄 en ko','🐴 en hest','🐑 et får','🐰 en kanin','🦒 en giraf']],
['Kød og fisk','Dyret har spidse tænder og jager.',['🦁 en løve','🐱 en kat','🦊 en ræv','🐬 en delfin','🦈 en haj']]]);
const dyrForsogB=BK('dyrForsogB',[
'1|Gæt først. Du hænger et fuglebræt op med frø. Hvem tror du kommer?|Små fugle|Store hajer;Små heste|Dyrene har et lille næb og kan lide korn.|🌻',
'1|Du har set på fugle ved fuglebrættet. Hvad gjorde de?|De spiste frøene|De lavede en rede i den;De sov hele dagen;De byggede en snemand|Se, hvad der sker med frøene.|🐦',
'1|Gæt først. Du lægger en gulerod ud til en kanin. Hvad gør den?|Spiser den|Maler den;Skriver på den|Kaninen elsker at gnaske.|🥕',
'1|Gæt først. Du sætter en skål vand ud til fuglene. Hvad sker der?|De drikker og bader|De spiser skålen;De kører væk i bil|Fuglene er tørstige, og nogle gange har de lyst til et bad.|💧',
'1|Du har fodret ænder med havregryn. Hvad gjorde andene?|Svømmede hen og spiste det|Fløj væk med det samme;Lagde sig til at sove|Ænderne kan lide korn og kommer hurtigt, når de ser mad.|🦆',
'1|Gæt først. Du kigger efter dyr under en sten i haven med en voksen. Hvad finder du?|Små dyr som regnorme|Store dyr som elefanter;Fisk som torsk|Tænk på dyr, der kan være i mørke og fugt.|🪨',
'2|Gæt først. Du stiller to skåle ud: Én med frø og én med kød. Hvilken skål spiser en spurv af?|Skålen med frø|Skålen med kød;Begge|Spurven er en lille fugl med et kort næb.|🐦',
'2|Gæt først. Du kigger efter flagermus med en voksen. Hvornår flyver de?|Når det bliver mørkt|Midt på dagen;Når solen skinner|Flagermusene sover, når solen skinner.|🦇',
'2|Gæt først. Hvem tror du kommer først til et æblestykke på jorden?|Fluer og myrer|Haj og hval;Giraf og elefant|De er små og kan lugte mad langt væk.|🍎',
'2|Du har kigget på et myrebo. Hvad gør myrerne?|Bærer mad hjem|Sover hele dagen;Spiller bold|Se, hvad de slæber rundt med.|🐜']);
const gaadeB=BK('gaadeB',[
'1|Jeg bor i en rede og kan flyve. Hvem er jeg?|En fugl|En fisk;En ko|Jeg har fjer og et næb.|🐦',
'1|Jeg bor på en bondegård og giver mælk. Hvem er jeg?|En ko|En fisk;En hund|Jeg spiser græs.|🐮',
'1|Jeg bor i havet og har store finner. Hvem er jeg?|En hval|En ræv;En hest|Jeg er meget stor.|🐋',
'1|Jeg bor i en hule i skoven og er rød. Hvem er jeg?|En ræv|En fisk;En ko|Jeg har en busket hale.|🦊',
'1|Jeg bor i en kube og laver honning. Hvem er jeg?|En bi|En ko;En hund|Jeg summer fra blomst til blomst.|🐝',
'1|Jeg bor i et net, jeg selv har vævet. Hvem er jeg?|En edderkop|En fugl;En ko;En skildpadde|Jeg har otte ben.|🕷️',
'2|Jeg har et hus på ryggen og er langsom. Hvem er jeg?|En snegl|En hare;En hest;En græshoppe|Jeg efterlader et vådt spor.|🐌',
'2|Jeg bor ved en sø og hopper. Jeg siger kvæk. Hvem er jeg?|En frø|En ko;En kat|Jeg er grøn og glat.|🐸',
'2|Jeg bor i en tue med mange andre. Hvem er jeg?|En myre|En ko;En fugl|Vi har seks ben og arbejder hårdt.|🐜',
'2|Jeg bor i jorden og graver gange. Hvem er jeg?|En muldvarp|En fisk;En fugl;En krokodille|Jeg ser dårligt og skubber jord op i små bunker.|']);
const jnB=JN('jnB',[
'1|Fisken bor i havet.|J|Tænk på, hvor man fisker.|🐟',
'1|Koen bor i et træ.|N|Koen er stor og tung.|🐮',
'1|Fuglen bor i en rede.|J|Tænk på, hvad der sidder oppe i træet.|🪺',
'1|Hajen bor på en bondegård.|N|Hajen er en stor fisk.|🦈',
'1|Grisen bor på en bondegård.|J|Tænk på, hvor du ser grise.|🐷',
'1|Bien bor i en kube.|J|Der bor mange bier sammen.|🐝',
'1|Løven spiser græs.|N|Løven har store spidse tænder.|🦁',
'1|Kaninen spiser gulerødder.|J|Kaninen elsker at gnaske.|🐰',
'2|Pingvinen bor, hvor der er is.|J|Tænk på, hvor det er koldt.|🐧',
'2|Kamelen bor i ørkenen.|J|Tænk på, hvor der er meget sand.|🐪',
'2|Aben bor i havet.|N|Aben kan klatre.|🐵',
'2|Hesten spiser kød.|N|Hesten tygger hø og græs.|🐴']);
/* ---- Avanceret ---- */
const habGR=GR('habGR',w=>`Hvor lever ${w}?`,[
['I havet','Dyret svømmer i saltvand.',['🐋 en hval~Ved Nordpolen~Ved Sydpolen','🦈 en haj','🐙 en blæksprutte','🦀 en krabbe','🦭 en sæl~Ved Nordpolen~Ved Sydpolen','🐠 en klovnefisk']],
['I skoven','Dyret bor mellem træerne.',['🦌 et rådyr','🐿️ et egern','🦊 en ræv','🦉 en ugle','🐗 et vildsvin']],
['På savannen','Dyret bor, hvor der er varmt og græs.',['🦁 en løve~I ørkenen','🦒 en giraf~I ørkenen','🐘 en elefant~I ørkenen','🦓 en zebra~I ørkenen']],
['I ørkenen','Dyret kan klare sig, hvor der er meget sand og næsten ingen regn.',['🐪 en kamel~På savannen']],
['Ved Nordpolen','Dyret bor på isen og jager sæler.',['🐻‍❄️ en isbjørn~I havet~Ved Sydpolen']],
['Ved Sydpolen','Fuglen bor, hvor der er is og sne, og den kan ikke flyve.',['🐧 en pingvin~I havet~Ved Nordpolen']]]);
const foodGR=GR('foodGR',w=>`Er ${w} en planteæder, et rovdyr eller en altæder?`,[
['Planteæder','Dyret spiser kun planter.',['🐄 en ko','🐴 en hest','🦒 en giraf','🐰 en kanin','🐘 en elefant']],
['Rovdyr','Dyret jager andre dyr og spiser dem.',['🦁 en løve','🐯 en tiger','🦈 en haj','🦉 en ugle','🐍 en slange']],
['Altæder','Dyret spiser både planter og andre dyr.',['🐻 en bjørn','🐷 en gris','🐔 en høne','🦝 en vaskebjørn','🐜 en myre']]]);
const hjemBehov=BK('hjemBehov',[
'3|Hvorfor bor fisk i vand?|De trækker vejret i vand|De kan ikke lide sand;De er bange for jorden;De spiser kun vand|Fisken har gæller, ikke lunger.|🐟',
'3|Hvorfor bygger fugle rede?|Til æg og unger|Til is og sne;Til mus og katte;Til vand og fisk|Der skal være et trygt sted til de små.|🪺',
'3|Hvorfor bor isbjørne, hvor der er is?|De er gode til kulde|De hader at være varme;De kan ikke svømme;De spiser kun is|Isbjørnen har tyk pels og et tykt lag fedt.|🐻‍❄️',
'3|Hvorfor bor kameler i ørkenen?|De kan klare tørke|De hader vand;De kan ikke gå på græs;De kan ikke lide sol|De kan gå i mange dage uden at drikke.|🐪',
'3|Hvad finder en ko på marken?|Græs og vand|Fisk og tang;Sne og is;Nødder og kogler|Tænk på, hvad koen går og tygger.|🐄',
'3|Hvorfor har en frø brug for vand?|Den lægger sine æg i vand|Den spiser sand;Den er bange for græs;Den vil ikke have ben|Haletudserne lever i vand først.|🐸',
'3|Hvad finder et egern i skoven?|Nødder og kogler|Fisk og tang;Bananer og ris;Slik og kager|Egernet gemmer dem til vinteren.|🐿️',
'3|Hvorfor bor bier i en kube?|For at have et trygt hjem|For at kunne fange fisk;For at blive våde;For at kunne svømme|Mange bier bor sammen og holder varmen.|🐝']);
const foedeKaede=BK('foedeKaede',[
'3|Hvem spiser græsset på marken?|Koen|Ræven;Uglen;Hajen|Dyret går på fire ben og giver mælk.|🌱',
'3|Hvem spiser musen?|Uglen|Koen;Hesten;Hvalen|Fuglen har store øjne og jager om natten.|🐭',
'3|Hvem spiser fluen?|Edderkoppen|Koen;Hesten;Elefanten|Den fanger den i sit net.|🪰',
'3|Hvem spiser de små fisk i søen?|En stor fisk eller en fugl|En ko eller en hest;En mariehøne eller en bi;En larve på et blad|Tænk på, hvem der bor ved vand og fanger noget at spise.|🐟',
'3|Hvad spiser en larve?|Blade|Kød;Fisk;Sten|Den sidder på en plante og gnasker.|🐛',
'3|Hvad spiser en sommerfugl?|Saft fra blomster|Fisk fra havet;Kød og ben;Nødder og sten|Den suger med en lang snabel.|🦋',
'3|Hvem spiser regnormen?|Solsorten|Koen;Hesten;Hvalen|Fuglen trækker den op af jorden.|🪱',
'3|Hvad får en plante fra solen?|Lys til at lave mad|Mælk til at drikke;Vand til rødderne;Jord til at stå i|Planterne fanger det med bladene.|☀️']);
const dyrBoA=BK('dyrBoA',[
'3|Hvad bruger ræven sin hule til?|Til at sove og have unger|Til at gemme sne og is;Til at svømme rundt i;Til at lægge æg i|Hulen er et trygt sted, der er varmt og tørt.|🦊',
'3|Hvad bruger bæveren til at bygge sin dæmning?|Grene og mudder|Papir og tape;Glas og jern;Plastik og snor|Bæveren fælder træer med sine tænder.|🦫',
'3|Hvorfor har snegle et hus?|For at skjule sig og holde sig fugtig|For at blive hurtig og stærk;For at kunne flyve og svømme;For at have et sted til sine sko|Sneglen kan trække sig helt ind.|🐌',
'3|Hvorfor har fugle fjer?|For at flyve og holde varmen|For at kunne grave dybe huller;For at spise med dem;For at kunne lugte godt|Fjerene er lette og varme.|🪶',
'3|Hvorfor har en fisk skæl?|For at beskytte kroppen|For at kunne gå på land;For at flyve over vandet;For at se bedre|Skællene er som en rustning.|🐟',
'3|Hvad gør dyr, når det bliver koldt?|Nogle sover vinteren væk|De bygger snemænd;De tager et varmt bad;De tager handsker på|Tænk på pindsvinet.|❄️',
'3|Hvad gør svalerne om efteråret?|Flyver sydpå til varmen|Sover i jorden;Svømmer væk;Graver sig ned i sandet|De flyver langt for at finde mad.|🐦',
'3|Hvad kalder man et dyr, der kun spiser planter?|Planteæder|Rovdyr;Altæder;Fiskeæder;Insektæder|Det er navnet på dyr som koen og hesten.|🐄']);
const dyrForsogA2=BK('dyrForsogA2',[
'3|Gæt først. Du stiller en skål med korn og en skål med kød ud for spurvene. Hvilken skål spiser de af?|Kornet|Kødet;Begge lige meget|Spurven er en lille fugl med et kort, tykt næb.|🌾',
'3|Du vil se, hvor mange fugle der kommer til et fuglebræt. Hvad skal du gøre?|Tælle dem hver dag|Gætte på et tal;Fange dem alle;Lukke øjnene|En forsker tæller og skriver ned.|🔢',
'3|Gæt først. Hvor finder du flest små dyr: under en sten i skyggen eller på en tør vej i solen?|Under stenen|På den tørre vej;Det er ens|Mange små dyr kan ikke tåle at tørre ud.|🪨',
'3|Du stiller to skåle vand ud. Den ene står i skyggen, den anden i solen. Hvad sker der med vandet efter en dag?|Der er mindre i skålen i solen|Der er lige meget i begge;Der er mere i skålen i solen;Vandet er blevet til sand|Solens varme får vandet til at fordampe.|☀️',
'3|Du kigger på en snegl i ti minutter og skriver ned, hvad den gør. Hvad har du lavet?|En undersøgelse|En ny gætteleg;En sang om dyr;En ny regel|Du har fundet ud af noget ved at kigge godt efter.|🐌',
'3|Du sætter en myre på et stykke papir. Hvad gør den?|Løber rundt for at finde mad|Lægger sig til at sove med det samme;Flyver op i loftet;Skriver sit eget navn|Husk at sætte den forsigtigt tilbage.|🐜',
'3|Du har fodret en and med brød og med havregryn. Hvad er bedst for anden?|Havregryn|Brød;Det er det samme|Brød kan gøre ænderne syge og forurene vandet.|🦆',
'3|Gæt først. Hvem kommer først til en skål med marmelade i haven?|Hvepse og fluer|Elefanter;Hajer;Køer og heste|De elsker sukker og kan lugte det.|🍯']);
const jnA2=JN('jnA2',[
'3|En ko er en planteæder.|J|Tænk på, hvad koen går og tygger på marken.|🐄',
'3|En løve er en planteæder.|N|Løven jager andre dyr.|🦁',
'3|Alle fisk bor i saltvand.|N|Nogle fisk bor i søer og åer.|🐟',
'3|Honningbier bor mange sammen.|J|Tænk på en kube.|🐝',
'3|Ræven bor i en rede.|N|Reden er til fugle.|🦊',
'3|En bjørn spiser både planter og kød.|J|Den spiser bær og fisk.|🐻',
'3|Alle dyr har brug for mad.|J|Tænk på, hvad du selv får.|🍽️',
'3|Isbjørne bor i ørkenen.|N|Isbjørnen har tyk pels.|🐻‍❄️',
'3|En frø lægger æg i vand.|J|Haletudserne lever i vand.|🐸',
'3|Dyr kan leve uden vand.|N|Alle levende ting har brug for vand.|💧']);
side2(null,'b1','Opdag: Hvor bor dyrene?','Hvor lever dyr?','ndyr',[[hjemW,1,2,5],[borFoto,1,2,4],[hjemGR,1,2,4]],[[habGR,3,3,5],[hjemBehov,3,3,4],[foedeKaede,3,3,4]]);
side2('n0_bo','b2','Lær ordene: Dyrenes hjem','Hvorfor bor dyr der?','ndyr',[[dyrBo,1,2,5],[borFoto,1,2,4],[hjemUD,1,2,4]],[[hjemBehov,3,3,5],[habGR,3,3,4],[dyrBoA,3,3,4]]);
side2('n0_fo','b3','Hvad spiser dyrene?','Hvem spiser hvad?','ndyr',[[foedeW,1,2,5],[spis,1,2,4],[foedeGR,1,2,4]],[[foodGR,3,3,5],[foedeKaede,3,3,4],[hjemBehov,3,3,4]]);
side2(null,'b4','Sortér: Gård, skov og hav','Planteæder, rovdyr eller altæder?','ndyr',[[hjemUD,1,2,5],[hjemGR,1,2,4],[dyrBo,1,2,4]],[[foodGR,3,3,5],[habGR,3,3,4],[dyrBoA,3,3,4]]);
side2(null,'b5','Undersøg som en forsker: Fuglefoder','Undersøg som en forsker: Dyr og mad','ndyr',[[dyrForsogB,1,2,6],[spis,1,2,4],[borFoto,1,2,3]],[[dyrForsogA2,3,3,6],[foodGR,3,3,4],[foedeKaede,3,3,4]]);
side2(null,'b6','Øv mere: Hvem spiser hvad?','Øv mere: Dyrenes behov','ndyr',[[foedeW,1,2,5],[spis,1,2,4],[hjemW,1,2,4]],[[foedeKaede,3,3,5],[dyrBoA,3,3,4],[hjemBehov,3,3,4]]);
side2(null,'b7','Hav det sjovt: Hvem bor her?','Hav det sjovt: Gåder og sandt eller falsk','ndyr',[[gaadeB,1,2,5],[jnB,1,2,5],[dyrBo,1,2,3]],[[dyrGaadeA,3,3,5],[jnA2,3,3,5],[habGR,3,3,3]]);
side2(null,'b8','Tegn og fortæl: Dyrets hjem','Tegn og fortæl: Dyrets hjem','ndyr',[sk(1),[hjemUD,1,2,3],[foedeGR,1,2,3],[jnB,1,2,3],[hjemW,1,2,3]],[sk(1),[foodGR,3,3,4],[hjemBehov,3,3,4],[jnA2,3,3,3]]);
/* ===== Del 3: Planter og frø (Basis) · Planternes dele og behov (Avanceret) ===== */
const plantDele=BK('plantDele',[
'1|Hvad sidder nede i jorden og holder planten fast?|Rødderne|Blomsten;Bladene|Man kan ikke se dem, for de er under jorden.|🌱',
'1|Hvad er grønt og sidder på stilken?|Bladene|Rødderne;Frøet|De fanger lyset fra solen.|🍃',
'1|Hvad er farverigt og dufter godt?|Blomsten|Roden;Stilken|Bierne kommer og besøger den.|🌸',
'1|Hvad kalder man den lange, tynde del, som blomsten sidder på?|Stilken|Roden;Frøet;Bladet|Den bærer planten oppe.|🌿',
'1|Hvad kommer ud af et frø?|En lille plante|Et dyr;En sten;En sommerfugl|Når frøet får vand, bliver det til noget grønt.|🌱',
'1|Hvor sidder blomsten på planten?|Øverst|Nederst i jorden;Under stenen|Se på en solsikke. Den kigger op mod himlen.|🌻',
'1|Hvad suger vand op fra jorden?|Rødderne|Blomsten;Frugten|De er som små sugerør.|💧',
'1|Hvad kan man putte i jorden for at få en blomst?|Et frø|En sten;En mønt|Det er lille og ligger i en pose.|🌰',
'2|Hvad er et frø?|Begyndelsen på en ny plante|En lille sten;Et lille dyr;Maden på et dyrs tallerken|Man putter det i jorden, og så vokser der noget.|🫘',
'2|Hvad kommer efter blomsten på et æbletræ?|Et æble|En kartoffel;En gulerod|Æblet vokser, hvor blomsten sad.|🍎',
'2|Hvad hedder den høje del på et træ?|Stammen|Roden;Blomsten|Den er brun og hård.|🌳',
'2|Hvad hedder de grønne ting på et træ om sommeren?|Blade|Fjer;Skæl;Rødder|De falder af om efteråret.|🍂']);
const froe=BK('froe',[
'1|Hvad skal du gøre for at få et frø til at vokse?|Lægge det i jord og give vand|Lægge det i fryseren om natten;Male det med rød maling;Gemme det i en skuffe|Planter drikker, ligesom du.|🌱',
'1|Hvad skal en plante have for at vokse?|Vand og lys|Slik og saft;Sne og is|Tænk på, hvor man sætter en plante derhjemme.|☀️',
'1|Hvad sker der, hvis en plante ikke får vand?|Den bliver slap|Den bliver stærk;Den bliver blå|Bladene hænger.|🥀',
'1|Hvor vokser gulerødder?|Nede i jorden|Oppe i træet;Ude i havet|Man skal trække dem op.|🥕',
'1|Hvad vokser på et æbletræ?|Æbler|Kartofler;Gulerødder|Man plukker dem om efteråret.|🍎',
'1|Hvad sætter bierne sig på?|Blomster|Sten;Sko;Skorstene|De samler sød saft.|🐝',
'1|Hvad kan du gøre med en solsikkekerne?|Så den i jorden|Lægge den i badet;Male med den|Der kommer en stor gul blomst.|🌻',
'1|Hvor skal en blomst stå for at få lys?|Ved et vindue|I et mørkt skab;Under sengen|Tænk på, hvor der er lyst indenfor.|🪟',
'2|Hvad hedder en lille ny plante, der er kommet op af frøet?|En spire|En sten;En fisk;En sommerfugl|Den er lille, grøn og skrøbelig.|🌱',
'2|Hvad gør solen for planten?|Giver lys til at vokse|Giver mælk til at drikke;Giver varmt tøj|Planter drejer sig mod den.|☀️',
'2|Hvad skal du gøre ved en plante, der er tør?|Give den vand|Give den slik;Give den en trøje|Jorden er tør og stiv.|🚿',
'2|Hvad kan et frø blive til?|Et stort træ|En stor fisk;En flot sten;En lille fugl|Æbletræet starter også som noget meget småt.|🌳']);
const plantSpis=GR('plantSpis',w=>`Hvilken del af planten spiser vi, når vi spiser ${w}?`,[
['Roden','Tænk på, hvor den vokser: nede i mørket under jorden.',['🥕 gulerødder','🍠 søde kartofler','🌱 radiser','🌱 pastinakker']],
['Bladene','Tænk på noget grønt og tyndt, som man kan rive i stykker.',['🥬 salat','🍃 spinat','🌿 persille']],
['Frugten','Tænk på noget saftigt, som vokser, hvor blomsten sad.',['🍎 æbler','🍓 jordbær','🍅 tomater','🍌 bananer']]]);
const plantUD=UD('plantUD',[
['blomster','Tre af dem er blomster.',['🌹 en rose','🌻 en solsikke','🌷 en tulipan','🌼 en margerit']],
['frugter','Tre af dem er frugter.',['🍎 et æble','🍌 en banan','🍓 et jordbær','🍊 en appelsin']],
['grøntsager','Tre af dem er grøntsager.',['🥕 en gulerod','🥦 en broccoli','🥒 en agurk','🌽 en majskolbe']],
['træer','Tre af dem er træer.',['🌳 et løvtræ','🌲 et nåletræ','🌴 en palme']]]);
const blomstTael=TL('blomstTael',[['🌸','blomster'],['🌻','solsikker'],['🌷','tulipaner'],['🍎','æbler'],['🌳','træer'],['🍓','jordbær']],8);
const plantForsogB=BK('plantForsogB',[
'1|Gæt først. Du sår karse i en skål med vand og vat. Hvad sker der efter få dage?|Der kommer små grønne spirer|Der kommer små røde fisk;Der kommer sne og is|Se hver dag, om der sker noget.|🌱',
'1|Du har sat en blomst i vindueskarmen og en i et mørkt skab. Hvilken har det bedst?|Den i vinduet|Den i skabet;Det er ens|Planten har brug for lys.|🪟',
'1|Gæt først. Du glemmer at vande en plante i en uge. Hvad sker der?|Den bliver slap og tør|Den bliver større og stærkere;Den får en ny blomst|Tænk på, hvad du selv har brug for hver dag.|🥀',
'1|Du har sat en bønne i en glaskrukke med vådt køkkenrulle. Hvad ser du efter nogle dage?|En lille rod og en spire|En sten og en skal;En lille haletudse|Frøet vågner, når det bliver vådt.|🫘',
'1|Gæt først. Du lægger et frø i en tør skål og et frø i en våd skål. Hvilket frø spirer?|Det våde|Det tørre;Ingen af dem|Frøet skal have noget at drikke.|💧',
'1|Du har vandet en plante hver dag. Hvad skete der?|Den voksede|Den blev mindre;Den fik ben|Den fik det, den havde brug for.|🌿',
'2|Gæt først. Du sætter en plante ved vinduet. Hvilken vej drejer bladene?|Mod lyset|Væk fra lyset;Ned i jorden|Planten vil have så meget sol som muligt.|🪴',
'2|Du måler en plante med en lineal hver uge. Hvad finder du ud af?|Hvor meget den vokser|Hvor tung den er;Hvad den hedder;Hvad den kan lide|Du måler, hvor høj den er.|📏',
'2|Gæt først. Du planter to bønner: én i sand og én i jord. Hvilken vokser bedst?|Den i jord|Den i sand;Det er ens|Jorden er fuld af næring.|🌱',
'2|Du kigger på et frø med en lup. Hvad ser du?|En lille skal|En lille fisk;Et lille hus|Frøet er pakket godt ind.|🔍']);
const gaadeP=BK('gaadeP',[
'1|Jeg er gul og stor og kigger mod solen. Hvem er jeg?|En solsikke|En gulerod;En fisk;En kartoffel|Jeg har mange små kerner i midten.|🌻',
'1|Jeg er rød og rund og vokser på et træ. Hvem er jeg?|Et æble|En gulerod;En sten|Du kan bide i mig.|🍎',
'1|Jeg er orange og vokser nede i jorden. Hvem er jeg?|En gulerod|Et æble;En banan;En rødbede|Kaninen elsker mig.|🥕',
'1|Jeg er grøn og har en lang stilk. Jeg har blade. Hvem er jeg?|En plante|En fisk;En bold;En sommerfugl|Jeg trives i en urtepotte.|🪴',
'1|Jeg er lille og ligger i en pose. Jeg bliver til en plante. Hvem er jeg?|Et frø|En sten;En mønt|Jeg skal i jorden.|🌰',
'1|Jeg er høj og har mange blade og en tyk stamme. Hvem er jeg?|Et træ|En blomst;En sten|Fugle bor i mig.|🌳',
'2|Jeg er rød og vokser på jorden i haven. Jeg smager sødt. Hvem er jeg?|Et jordbær|En gulerod;En kartoffel|Jeg er lille og har små kerner udenpå.|🍓',
'2|Jeg er lang og gul og bliver spist af aber. Hvem er jeg?|En banan|En agurk;Et æble|Du skræller mig.|🍌']);
const jnP=JN('jnP',[
'1|Planter drikker vand.|J|Tænk på, hvad du gør med en blomst.|🪴',
'1|En grøn plante kan leve længe uden lys.|N|Den bruger lyset til at lave mad.|🌱',
'1|Rødderne sidder oppe i luften.|N|Rødder sidder under jorden.|🌿',
'1|Et frø kan blive til en plante.|J|Tænk på en solsikkekerne.|🌰',
'1|Bier kan lide blomster.|J|De samler sød saft fra dem.|🐝',
'1|Et æble vokser nede i jorden.|N|Æbler vokser på et træ.|🍎',
'2|Alle planter har blomster.|N|Et nåletræ har kogler.|🌲',
'2|Blade er grønne om sommeren.|J|Se på træerne udenfor.|🍃',
'2|Planter har brug for sne for at vokse.|N|Planter har brug for lys og vand.|❄️',
'2|Gulerødder er rødder.|J|Hvor vokser de?|🥕']);
/* ---- Avanceret ---- */
const plantDeleA=BK('plantDeleA',[
'3|Hvad bruger planten rødderne til?|At suge vand op og holde fast|At fange lyset fra solen;At lokke bier til sig;At lave nye frø|De er nede i jorden.|🌱',
'3|Hvad bruger planten bladene til?|At fange lys og lave mad|At suge vand op;At holde fast i jorden;At lokke bierne til|Bladene vender mod solen.|🍃',
'3|Hvad bruger planten stilken til?|At bære planten og transportere vand|At fange insekter og spise dem;At lave frø til næste år;At drikke regnen|Stilken er som et sugerør.|🌿',
'3|Hvad bruger planten blomsten til?|At lave frø|At suge vand;At holde fast;At kunne gå|Bierne hjælper den med det.|🌸',
'3|Hvad har et frø brug for for at spire?|Vand og varme|Sne og kulde;Sand og sten;Støj og musik|Du putter det i våd jord.|🫘',
'3|Hvad hedder den første lille plante, der kommer op af et frø?|En spire|Et blad;En rod;En blomst|Den er tynd og lysegrøn.|🌱',
'3|Hvad hjælper bierne planten med?|At lave frø|At suge vand;At vokse mere sol;At få ben|Bierne flytter støv mellem blomsterne.|🐝',
'3|Hvad kalder man de små kerner i et æble?|Frø|Rødder;Blade;Stilke|Man kan så dem for at få et nyt træ.|🍎']);
const plantBehovA=BK('plantBehovA',[
'3|Hvad får en plante fra solen?|Lys|Mad i en skål;Sne;Vand|Den bruger det til at lave sin egen mad.|☀️',
'3|Hvad får en plante fra jorden?|Vand og næring|Lys og skygge;Is og sne;Støj og musik|Rødderne suger det op.|🌍',
'3|Hvad sker der med en plante i et mørkt skab?|Den bliver bleg og svag|Den bliver stærk;Den bliver blå;Den får flere blomster|Planten kan ikke lave mad uden lys.|🌑',
'3|Hvorfor bøjer en plante sig mod vinduet?|Den vil have mere lys|Den vil kigge ud;Den er bange;Den er sulten efter mad|Planten søger efter noget fra solen.|🪴',
'3|Hvad gør du, hvis jorden i potten er tør?|Giver planten vand|Giver den mere lys;Flytter den ned i kælderen;Giver den slik|Planter drikker gennem rødderne.|🚿',
'3|Hvorfor skal en plante have rigelig plads til rødderne?|De skal kunne vokse|De skal kunne sove;De skal kunne flyve;De skal kunne synge|Rødderne bliver større.|🪴',
'3|Hvad sker der med en plante, der får for meget vand?|Rødderne kan rådne|Den vokser hurtigere;Den får flere blomster;Den bliver mere grøn|Rødderne har også brug for luft.|💦',
'3|Hvilken luftart bruger planter, når de laver mad?|Kuldioxid|Ilt;Helium;Damp|Du puster den ud, og planten bruger den.|💨']);
const plantSpisA=GR('plantSpisA',w=>`Hvilken del af planten er ${w}?`,[
['Roden','Planten vokser i mørke under jorden.',['🥕 en gulerod','🍠 en sød kartoffel','🌱 en radise','🌱 en pastinak']],
['Bladene','Planten har store flade grønne dele.',['🥬 salat','🍃 spinat','🌿 basilikum','🥗 grønkål']],
['Frugten','Planten har lavet noget saftigt, der har frø i.',['🍎 et æble','🍅 en tomat','🍊 en appelsin','🥒 en agurk']],
['Frøet','Planten har lavet små hårde kerner, der kan blive til nye planter.',['🫛 ærter','🌽 majs','🌻 en solsikkekerne']]]);
const froeA=BK('froeA',[
'3|Hvordan rejser et frø fra en mælkebøtte?|Med vinden|Med en bil;Med en fisk;På en cykel|De små flyvende paraplyer bærer frøene.|🌬️',
'3|Hvem hjælper bærbuskens frø med at komme langt omkring?|Fuglene|Fiskene;Hvalerne;Snemændene|De spiser bærrene, flyver et andet sted hen og klatter frøene ud.|🐦',
'3|Hvad hedder det, når et frø begynder at vokse?|At spire|At sove;At falde;At smelte|Der kommer en lille rod og en lille top.|🌱',
'3|Hvorfor har mange frø en hård skal?|For at beskytte frøet|For at smage godt;For at være pænt;For at lyse op|Skallen holder det tørt og trygt.|🌰',
'3|Hvad gør egern med nødder?|Gemmer dem, og nogle vokser|Spiser dem alle med det samme;Maler dem røde;Kaster dem i søen|Egernet glemmer nogle af dem i jorden.|🐿️',
'3|Hvor mange frø er der i en solsikke?|Mange hundrede|Kun ét;Slet ingen;To eller tre|Man kan spise dem.|🌻',
'3|I hvilken årstid sår man ofte frø?|Om foråret|Om vinteren;Om efteråret|Jorden er varm og våd, og dagene bliver lysere.|🌷',
'3|Hvad skal et frø have, før det kan spire?|Vand|Sne;Sand;Is|Det skal blive blødt.|💧']);
const plantUDA=UD('plantUDA',[
['planter','Tre af dem er levende planter.',['🌷 en tulipan','🌳 et træ','🌻 en solsikke','🌿 en urt']],
['ting lavet af mennesker','Tre af dem er lavet af mennesker.',['🪑 en stol','🧱 en mursten','⚽ en bold','🚲 en cykel']]]);
const plantForsogA=BK('plantForsogA',[
'3|Du vil se, om bønner vokser bedst i lys eller mørke. Hvad skal være ens for begge bønner?|Vand og jord|Mængden af lys;Hvor de står;Ingenting|Kun én ting skal være forskellig. Hvilken?|🫘',
'3|Gæt først. Du sætter en plante i skyggen og en i solen. Hvilken vokser mest?|Den i solen|Den i skyggen;Det er ens;Ingen af dem|Planter laver mad ud af sollys.|☀️',
'3|Du måler to planter hver uge. Hvad skal du skrive ned?|Hvor høje de er|Hvad de hedder;Hvor gamle du er;Hvilken farve din trøje har|Brug en lineal.|📏',
'3|Du gætter først og kigger så efter. Hvad kalder man dit gæt?|En forudsigelse|En konklusion;Et resultat;En regel|Du siger, hvad du tror der sker.|🤔',
'3|Efter en uge er spirerne i lyset grønne, og dem i mørke er bleggule. Hvad finder du ud af?|Planter har brug for lys|Planter vil gerne have mørke;Planter har ikke brug for noget;Planter kan lide sne|Se på forskellen mellem de to.|🌱',
'3|Du vil se, hvor lang tid et frø er om at spire. Hvad skal du have ved siden af krukken?|Et ur eller en kalender|En saks eller en kam;En kasse med låg;En limstift|Du skal tælle dage.|📅',
'3|Gæt først. Du lægger et frø i våd jord og et frø på et tørt stykke papir. Hvilket spirer?|Det i jorden|Det på papiret;Begge to;Ingen af dem|Et frø skal have vand for at spire.|🌰',
'3|Du skriver ned, hvad du ser hver dag. Hvad kalder man det?|At føre dagbog over forsøget|At skrive et langt eventyr;At synge en sang;At tegne en bil|Så kan du se, hvad der sker.|📓']);
const gaadeA3=BK('gaadeA3',[
'3|Jeg er en del af planten og sidder under jorden. Jeg suger vand. Hvem er jeg?|Roden|Blomsten;Bladet;Frugten|Jeg holder planten fast.|🌱',
'3|Jeg er grøn og fanger lys. Hvem er jeg?|Bladet|Roden;Frøet;Stilken|Jeg sidder på en gren eller en stilk.|🍃',
'3|Jeg er farverig og dufter. Bierne elsker mig. Hvem er jeg?|Blomsten|Roden;Stammen;Barken|Jeg hjælper planten med at lave frø.|🌸',
'3|Jeg er lille og hård, og jeg bliver til en ny plante. Hvem er jeg?|Frøet|Roden;Bladet;Stilken|Du kan ofte finde mig i frugten.|🌰',
'3|Jeg er høj og tyk og holder træet oppe. Hvem er jeg?|Stammen|Roden;Bladet;Frugten|Jeg er brun og hård.|🌳',
'3|Jeg er rød og saftig, og jeg har små frø udenpå. Hvem er jeg?|Et jordbær|En gulerod;En kartoffel;En ært|Jeg er sød og vokser lavt ved jorden.|🍓']);
const jnA3=JN('jnA3',[
'3|Planter laver deres egen mad.|J|Planterne bruger lys, vand og luft.|🌿',
'3|Rødder suger vand op fra jorden.|J|Tænk på sugerør.|🌱',
'3|En kartoffel er en rod.|N|Kartoflen er en knold. Den har øjne, som nye stængler vokser ud af.|🥔',
'3|Planter kan vokse uden vand.|N|Tænk på en blomst, man glemmer at vande.|🥀',
'3|Frø kan flyve med vinden.|J|Tænk på mælkebøtter.|🌬️',
'3|Alle planter har røde blomster.|N|Tænk på blomsterne på en eng.|🌼',
'3|Træer er levende.|J|De vokser og får frø.|🌳',
'3|Bier hjælper planter med at lave frø.|J|De flytter støv fra blomst til blomst.|🐝']);
side2(null,'c1','Opdag: Planter','Planternes dele','ndyr',[[plantDele,1,2,5],[plantUD,1,2,4],[blomstTael,1,2,4]],[[plantDeleA,3,3,5],[plantUDA,3,3,4],[plantSpisA,3,3,4]]);
side2(null,'c2','Lær ordene: Rod, stilk og blad','Hvad planter skal have','ndyr',[[plantDele,1,2,5],[froe,1,2,4],[plantSpis,1,2,4]],[[plantBehovA,3,3,5],[plantDeleA,3,3,4],[plantUDA,3,3,4]]);
side2('n0_pv','c3','Planter vokser','Frø og spirer','ndyr',[[froe,1,2,5],[plantDele,1,2,4],[blomstTael,1,2,4]],[[froeA,3,3,5],[plantBehovA,3,3,4],[plantSpisA,3,3,4]]);
side2(null,'c4','Sortér: Blomst, frugt og grønt','Hvilken del spiser vi?','ndyr',[[plantUD,1,2,5],[plantSpis,1,2,4],[froe,1,2,4]],[[plantSpisA,3,3,5],[plantDeleA,3,3,4],[froeA,3,3,4]]);
side2(null,'c5','Undersøg som en forsker: Karse spirer','Undersøg som en forsker: Lys og vand','ndyr',[[plantForsogB,1,2,6],[plantDele,1,2,4],[froe,1,2,3]],[[plantForsogA,3,3,6],[plantBehovA,3,3,4],[froeA,3,3,4]]);
side2(null,'c6','Øv mere: Fra frø til plante','Øv mere: Planter og lys','ndyr',[[froe,1,2,5],[plantSpis,1,2,4],[plantUD,1,2,4]],[[plantBehovA,3,3,5],[froeA,3,3,4],[plantSpisA,3,3,4]]);
side2(null,'c7','Hav det sjovt: Hvem er jeg?','Hav det sjovt: Gåder og sandt eller falsk','ndyr',[[gaadeP,1,2,5],[jnP,1,2,5],[blomstTael,1,2,3]],[[gaadeA3,3,3,5],[jnA3,3,3,5],[plantUDA,3,3,3]]);
side2(null,'c8','Tegn og fortæl: Min plante','Tegn og fortæl: Min plante','ndyr',[sk(2),[plantDele,1,2,3],[plantUD,1,2,3],[jnP,1,2,3],[froe,1,2,3]],[sk(2),[plantBehovA,3,3,4],[plantDeleA,3,3,4],[jnA3,3,3,3]]);
/* ===== Del 4: Kroppen og sanserne (Basis) · Kroppens dele og sanser (Avanceret) ===== */
const kropsdelW=W(NG.kropsdel),sansW=W(NG.sans),kropsTalW=W(NG.kropsTal);
const sansGR=GR('sansGR',w=>`Hvad bruger du, når du skal ${w}?`,[
['Øjnene','Du har to af dem, og de kan blinke.',['🌈 se en regnbue','🦋 se en sommerfugl','🎨 se farver','⭐ se stjernerne']],
['Ørerne','De sidder på siden af hovedet.',['🎵 høre musik','🔔 høre en klokke','🐦 høre en fugl synge','🚑 høre en sirene']],
['Næsen','Den sidder midt i ansigtet.',['🌸 lugte til en blomst','🍞 lugte nybagt brød','🍳 lugte stegt æg']],
['Tungen','Den sidder i munden.',['🍦 smage på en is','🍋 smage på en citron','🍫 smage på chokolade']],
['Huden','Den sidder uden på hele kroppen.',['🧸 mærke, at bamsen er blød','🧊 mærke, at isterningen er kold~Tungen','🛁 mærke, at badevandet er varmt']]]);
const kropFunk=BK('kropFunk',[
'1|Hvad bruger du øjnene til?|At se|At høre;At smage|Du bruger dem, når du læser en bog.|👁️',
'1|Hvad bruger du ørerne til?|At høre|At se;At lugte|Du bruger dem, når nogen kalder på dig.|👂',
'1|Hvad bruger du næsen til?|At lugte|At høre;At se|Du bruger den, når du lugter til en blomst.|👃',
'1|Hvad bruger du munden til?|At spise og tale|At se og høre;At gå og løbe|Du bruger den, når du spiser en bolle.|👄',
'1|Hvad bruger du hænderne til?|At gribe og røre|At lugte og se;At høre|Du tager fat med dem.|✋',
'1|Hvad bruger du benene til?|At gå og løbe|At se og høre;At smage|Du bruger dem, når du går i skole.|🦵',
'1|Hvad bruger du tænderne til?|At tygge|At høre;At se|De sidder i munden.|🦷',
'1|Hvad gør hjertet?|Pumper blodet rundt|Tygger maden;Tænker og drømmer|Læg hånden på brystet. Mærk, at det banker.|❤️',
'2|Hvad gør hjernen?|Tænker og styrer kroppen|Pumper blodet rundt;Tygger al maden i munden|Den sidder i hovedet.|🧠',
'2|Hvad gør lungerne?|Tager luft ind|Tygger maden;Pumper blod|Du bruger dem, når du puster.|🫁',
'2|Hvad gør maven?|Fordøjer maden|Hører lyde;Ser billeder|Maden går dertil, når du har slugt den.|🍽️',
'2|Hvad gør huden?|Beskytter kroppen|Pumper blodet;Tænker og drømmer|Den dækker dig udenpå.|🧍']);
const kropUD=UD('kropUD',[
['hovedet','Tre af dem sidder på hovedet.',['👁️ et øje','👂 et øre','👃 en næse','👄 en mund']],
['armen','Tre af dem hører til armen og hånden.',['💪 en arm','✋ en hånd','☝️ en finger','👍 en tommelfinger']],
['benet','Tre af dem hører til benet og foden.',['🦵 et ben','🦶 en fod','👣 nogle fodspor']]]);
const kropForsogB=BK('kropForsogB',[
'1|Gæt først. Du lukker øjnene, og en voksen klapper i hænderne. Hvad kan du?|Høre, hvor lyden kommer fra|Se, hvilken farve lyden har;Smage på lyden|Brug de ører, du har.|👂',
'1|Du holder for næsen og smager på et stykke æble. Hvad sker der med smagen?|Den bliver svagere|Den bliver stærkere;Den bliver blå|Næsen og tungen arbejder sammen.|👃',
'1|Gæt først. En voksen lægger en bamse i en pose. Du mærker på den uden at kigge. Hvad kan du mærke?|At den er blød|At den er rød;At den siger noget|Brug huden på fingrene.|🧸',
'1|Du tæller dine fingre på begge hænder. Hvor mange er der?|Ti|Fem;Otte|Tæl en hånd, og tæl så den anden.|🖐️',
'1|Gæt først. Du lægger din hånd på brystet. Hvad mærker du?|Hjertet banker|Maven spiser;Hovedet synger|Det banker i takt, hele dagen.|❤️',
'1|Du løber rundt på legepladsen. Hvad sker der med hjertet?|Det banker hurtigere|Det stopper;Det bliver koldt|Mærk efter, når du er forpustet.|🏃',
'2|Gæt først. Du lukker øjnene og lugter til tre ting. Hvad kan du gætte?|Hvad det er|Hvor tungt det er;Hvad farven er|Brug det, der sidder midt i ansigtet.|🍋',
'2|Du kigger i et spejl. Hvad er det, du ser?|Dig selv|En anden;Ingen|Spejlet kaster lys tilbage.|🪞',
'2|Gæt først. Du lægger hånden på halsen og siger aaaa. Hvad mærker du?|Det vibrerer|Det er koldt;Det er hårdt|Lyd er noget, der dirrer.|🎤',
'2|Du kigger på dine fingeraftryk med en lup. Hvad ser du?|Små streger og buer|Små fisk og bobler;Bogstaver og tal|Alle har deres egne.|🔍']);
const gaadeK=BK('gaadeK',[
'1|Jeg sidder på hovedet, og du ser med mig. Hvem er jeg?|Øjet|Øret;Næsen|Jeg er rundt og kan blinke.|👁️',
'1|Jeg sidder på siden af hovedet og hører. Hvem er jeg?|Øret|Øjet;Munden|Der er to af mig.|👂',
'1|Jeg sidder midt i ansigtet og lugter. Hvem er jeg?|Næsen|Øret;Munden|Jeg kan løbe, når du er forkølet.|👃',
'1|Jeg er i munden og smager. Hvem er jeg?|Tungen|Næsen;Øret|Jeg er rød og kan række ud.|👅',
'1|Jeg er hvid og sidder i munden. Du børster mig. Hvem er jeg?|Tanden|Tungen;Næsen|Jeg tygger maden.|🦷',
'1|Vi er ti, og vi sidder på hænderne. Hvem er vi?|Fingrene|Tæerne;Ørerne|Du bruger os, når du tegner.|🖐️',
'2|Jeg pumper blod og banker. Hvem er jeg?|Hjertet|Maven;Hjernen|Jeg sidder i brystet.|❤️',
'2|Jeg sidder i hovedet og tænker. Hvem er jeg?|Hjernen|Hjertet;Maven|Jeg styrer hele kroppen.|🧠']);
const jnK=JN('jnK',[
'1|Vi har to øjne.|J|Se i spejlet.|👀',
'1|Vi har fem ører.|N|Tæl ørerne på siden af hovedet.|👂',
'1|Vi har ti fingre i alt.|J|Tæl begge hænder.|🖐️',
'1|Vi hører med næsen.|N|Næsen bruger du til noget andet.|👃',
'1|Vi smager med tungen.|J|Tænk på, hvor du smager en is.|👅',
'1|Vi har ti tæer i alt.|J|Tæl begge fødder.|🦶',
'2|Hjertet sidder i hovedet.|N|Læg hånden, hvor det banker.|❤️',
'2|Huden dækker hele kroppen.|J|Den sidder udenpå.|🧍']);
/* ---- Avanceret ---- */
const sansA=GR('sansA',w=>`Hvilken sans bruger du, når du ${w}?`,[
['Synet','Du bruger noget i hovedet, der kan blinke.',['🦋 ser en sommerfugl','📖 læser en bog','⭐ kigger på stjernerne','🌈 ser en regnbue']],
['Hørelsen','Du bruger noget på siden af hovedet.',['🌧️ hører regnen','🎵 lytter til en sang','🚪 hører en dør smække','🗣️ hører din ven kalde']],
['Lugtesansen','Du bruger noget midt i ansigtet.',['🌸 lugter til en blomst','💨 lugter røg','🍞 lugter nybagt brød','🧴 lugter til parfume']],
['Smagssansen','Du bruger noget i munden.',['🍋 smager på en citron','🥔 smager på saltede chips','🍦 smager på en is','🍬 smager på sukker']],
['Følesansen','Du bruger noget, der dækker hele kroppen.',['🐱 mærker, at katten er blød','🧊 mærker, at isterningen er kold','📌 mærker en spids nål','☔ mærker regn på armen']]]);
const kropFunkA=BK('kropFunkA',[
'3|Hvorfor har vi to øjne?|For at kunne se dybde|For at kunne se bagud;For at høre bedre;For at kunne spise|To øjne giver to billeder. Hjernen sætter dem sammen.|👀',
'3|Hvad gør pupillen i øjet?|Lukker lys ind|Lukker lyd ind;Smager;Lugter|Den bliver lille i kraftigt lys.|👁️',
'3|Hvad gør den yderste del af øret, som du kan se?|Fanger lyd|Fanger lys;Fanger lugt;Fanger smag|Den ligner en tragt.|👂',
'3|Hvad gør musklerne?|Får kroppen til at bevæge sig|Pumper luften ud af ørerne;Tygger maden i stykker;Får håret til at vokse|Du bruger dem, når du kaster en bold.|💪',
'3|Hvad gør skelettet?|Holder kroppen oppe|Pumper blodet;Tænker og drømmer;Smager på maden|Det er alle dine knogler.|🦴',
'3|Hvad gør hjertet?|Pumper blodet rundt i kroppen|Tager luft ind og puster ud;Tænker og styrer kroppen;Tygger maden i stykker|Det slår hele livet.|❤️',
'3|Hvad gør lungerne?|Tager luft ind, og ilt kommer i blodet|Pumper blodet rundt i benene;Tygger maden i små stykker;Fanger lyde og sender dem videre|Du bruger dem hele tiden, også når du sover.|🫁',
'3|Hvad hjælper tungen med foruden at smage?|At tale og skubbe maden rundt|At høre, hvad andre siger;At lugte til blomster;At se farver og lys|Du bruger den, når du siger »l«.|👅']);
const kropJNA=JN('kropJNA',[
'3|Man trækker vejret med lungerne.|J|Tænk på, hvad der sker i brystet, når du puster.|🫁',
'3|Hjernen sidder i maven.|N|Den tænker, og den sidder oppe.|🧠',
'3|Hjertet er en muskel.|J|Det trækker sig sammen og slapper af.|❤️',
'3|Man hører med øjnene.|N|Hvad bruger du til at høre?|👁️',
'3|Når du løber, banker hjertet hurtigere.|J|Din krop skal bruge mere ilt.|🏃',
'3|Huden holder vand ude af kroppen.|J|Tænk på, hvad der sker, når du er i bad.|🧍',
'3|Alle mennesker har samme fingeraftryk.|N|Man kan kende folk på deres fingeraftryk.|☝️',
'3|Tænder er knogler.|N|Tænder har et lag emalje yderst. Det har knogler ikke.|🦷']);
const kropForsogA=BK('kropForsogA',[
'3|Du lægger to fingre på halsen og mærker pulsen. Hvad mærker du?|Hjertet, der pumper blod|Maven, der rumler;Tungen, der bevæger sig;Hjernen, der tænker|Mærk efter et let bank.|❤️',
'3|Gæt først. Du løber på stedet i et minut. Hvad sker der med pulsen?|Den bliver hurtigere|Den bliver langsommere;Den stopper;Den ændrer sig ikke|Din krop skal bruge mere luft.|🏃',
'3|Du måler, hvor mange gange du ånder ind på ét minut. Hvad skal du bruge?|Et ur|En lineal;En vægt;En saks|Du skal tælle, mens tiden går.|⏱️',
'3|Gæt først. Du lukker det ene øje og prøver at tage fat i en blyant. Hvad sker der?|Det er sværere at ramme|Det er lettere at ramme;Det er helt det samme;Blyanten bliver usynlig|To øjne hjælper med at se, hvor langt der er.|✏️',
'3|Du smager på æble og løg med lukkede øjne og holder for næsen. Hvad sker der?|Det er svært at kende forskel|Det smager stærkere end før;Det smager af chokolade;Tungen bliver følelsesløs|Næsen er med i smagen.|🧅',
'3|Gæt først. Du holder en isterning i hånden. Hvad mærker du med huden?|Kulde|Lyd;Duft;Farve|Huden mærker, om noget er varmt eller koldt.|🧊',
'3|Du måler din højde på en væg i september og igen i marts. Hvad ser du?|Du er blevet højere|Du er blevet kortere;Det er det samme;Du har fået længere næse|Børn vokser hele tiden.|📏',
'3|Du lytter efter lyde i en stille stue i et minut og skriver dem ned. Hvad har du gjort?|Observeret med ørerne|Gættet på vejret i morgen;Målt med en lineal;Malet en stue|Du har brugt en sans til at undersøge.|📝']);
const gaadeA4=BK('gaadeA4',[
'3|Jeg pumper blod og er en stærk muskel. Hvem er jeg?|Hjertet|Hjernen;Maven;Lungen|Jeg banker hele livet.|❤️',
'3|Jeg sidder i hovedet og styrer det hele. Hvem er jeg?|Hjernen|Hjertet;Maven;Lungen|Jeg modtager det, du ser og hører.|🧠',
'3|Vi er to og tager luft ind. Hvem er vi?|Lungerne|Nyrerne;Øjnene;Tænderne|Vi sidder i brystet.|🫁',
'3|Jeg holder kroppen oppe, og jeg er mange knogler. Hvem er jeg?|Skelettet|Huden;Maven;Hjertet|Jeg ligger inde i dig.|🦴',
'3|Jeg dækker hele kroppen og kan mærke varme og kulde. Hvem er jeg?|Huden|Skelettet;Maven;Hjertet|Jeg sidder udenpå.|🧍',
'3|Jeg bruger lys til at give dig et billede. Hvem er jeg?|Øjet|Øret;Tungen;Huden|Du kan blinke med mig.|👁️']);
side2('n0_kd','d1','Opdag: Min krop','Kroppens dele','nkrop',[[kropsdelW,1,2,5],[kropFunk,1,2,4],[kropUD,1,2,4]],[[kropFunkA,3,3,5],[kropJNA,3,3,4],[sansA,3,3,4]]);
side2(null,'d2','Lær ordene: Hoved, arm og ben','Hvad gør kroppens dele?','nkrop',[[kropFunk,1,2,5],[kropsdelW,1,2,4],[kropUD,1,2,4]],[[kropFunkA,3,3,5],[gaadeA4,3,3,4],[kropJNA,3,3,4]]);
side2('n0_sa','d3','Mine sanser','Sansernes arbejde','nkrop',[[sansW,1,2,5],[sansGR,1,2,4],[kropFunk,1,2,4]],[[sansA,3,3,5],[kropFunkA,3,3,4],[kropJNA,3,3,4]]);
side2(null,'d4','Sortér: Hvad bruger du?','Hvilken sans bruger du?','nkrop',[[sansGR,1,2,5],[kropUD,1,2,4],[sansW,1,2,4]],[[sansA,3,3,5],[kropJNA,3,3,4],[kropFunkA,3,3,4]]);
side2(null,'d5','Undersøg som en forsker: Mine sanser','Undersøg som en forsker: Kroppen','nkrop',[[kropForsogB,1,2,6],[sansGR,1,2,4],[kropFunk,1,2,3]],[[kropForsogA,3,3,6],[sansA,3,3,4],[kropFunkA,3,3,4]]);
side2('n0_kt','d6','Tal på kroppen','Hjertet, lungerne og skelettet','nkrop',[[kropsTalW,1,2,5],[kropsdelW,1,2,4],[kropFunk,1,2,4]],[[kropFunkA,3,3,5],[gaadeA4,3,3,4],[kropJNA,3,3,4]]);
side2(null,'d7','Hav det sjovt: Hvem er jeg?','Hav det sjovt: Gåder og sandt eller falsk','nkrop',[[gaadeK,1,2,5],[jnK,1,2,5],[sansGR,1,2,3]],[[gaadeA4,3,3,5],[kropJNA,3,3,5],[sansA,3,3,3]]);
side2(null,'d8','Tegn og fortæl: Mig selv','Tegn og fortæl: Mig selv','nkrop',[sk(3),[kropsdelW,1,2,3],[sansGR,1,2,3],[jnK,1,2,3],[kropFunk,1,2,3]],[sk(3),[sansA,3,3,4],[kropFunkA,3,3,4],[kropJNA,3,3,3]]);
/* ===== Del 5: Sund mad og tænder (Basis) · Mad, tænder og gode vaner (Avanceret) ===== */
const sundGR=GR('sundGR',w=>`Hvor tit må man spise ${w}?`,[
['Hver dag','Det er mad, der gør dig stærk og fuld af energi.',['🥕 gulerødder','🍎 æbler','🥦 broccoli','🍞 rugbrød','🍌 bananer']],
['Kun en gang imellem','Det er mad, der er meget sødt eller fedt og er til fest.',['🍬 slik','🍰 kage','🍟 pommes frites','🍫 chokolade','🍭 en slikkepind']]]);
const sundBK=BK('sundBK',[
'1|Hvad er sundt at spise hver dag?|Frugt og grønt|Slik og kage;Chips og sodavand|Tænk på det, der vokser i haven.|🍎',
'1|Hvad er bedst at drikke, når du er tørstig?|Vand|Saft;Sodavand|Det er helt uden sukker.|💧',
'1|Hvad er en god madpakke?|Rugbrød og grønt|Slik og kage;Chips og sodavand|Tænk på noget, der gør dig mæt og stærk.|🥪',
'1|Hvad har kroppen brug for om natten?|Søvn|Slik;Skærm|Du lukker øjnene i din seng.|😴',
'1|Hvad gør dig stærk?|At lege og bevæge dig|At sidde stille hele dagen;At spise slik|Tænk på det, du gør på legepladsen.|🤸',
'1|Hvad skal du gøre, før du spiser?|Vaske hænder|Spise en kage;Tage hue på|Det fjerner snavs og bakterier.|🧼',
'1|Hvad skal du gøre, når du har været på toilettet?|Vaske hænder|Spise en kage;Tage hue på|Brug vand og sæbe.|🚽',
'1|Hvor mange gange om dagen børster du tænder?|To gange|Aldrig;Kun til jul|Om morgenen og om aftenen.|🪥',
'2|Hvad skal du gøre, når du hoster?|Hoste i ærmet|Hoste i hånden;Hoste på en ven|Så sender du ikke bakterier videre.|🤧',
'2|Hvad hjælper, når du er træt om aftenen?|At gå i seng|At drikke cola;At spille på skærm|Kroppen skal hvile.|🛏️',
'2|Hvad er en sund frugt?|En banan|En slikkepind;En chokoladebar|Den har en gul skal.|🍌',
'2|Hvilken drik er bedst for dine tænder?|Vand|Saft;Sodavand|Den har ikke sukker.|🦷']);
const taenderBK=BK('taenderBK',[
'1|Hvad bruger du til at børste tænder?|Tandbørste og tandpasta|Shampoo og en hårbørste;En våd svamp;En klud og vand|Den sidder i et glas på badeværelset.|🪥',
'1|Hvad bruger du tænderne til?|At tygge|At lugte;At høre|Du bruger dem til mad.|🦷',
'1|Hvem passer på dine tænder, når du er til tjek?|Tandlægen|Bageren;Postbuddet|Det er en, der kigger i din mund.|🧑‍⚕️',
'1|Hvad kalder man de første tænder?|Mælketænder|Ostetænder;Stentænder;Sukkertænder|Du får dem som baby.|🦷',
'1|Hvad sker der, når en mælketand bliver løs?|Den falder ud, og en ny kommer|Den bliver til en guldtand;Den vokser fast igen|Det er sjovt at vente på tandfeen.|😁',
'1|Hvad er godt for tænderne?|Vand og gulerødder|Slik og kage;Sodavand og saft|Tænk på det sunde.|🥕',
'1|Hvad er skidt for tænderne?|Slik|Vand;Æbler|Det er sødt og klistrer.|🍬',
'2|Hvor længe skal du børste tænder?|To minutter|Ti sekunder;En time|Tæl langsomt til hundrede og tyve.|⏱️',
'2|Hvad hjælper tænderne mod huller?|Børste to gange om dagen|Spise slik hver aften;Drikke saft hele dagen|Så fjerner du madrester.|🪥',
'2|Hvor mange mælketænder har et barn, når alle er kommet?|Tyve|Ti;Halvtreds|Der er ti foroven og ti forneden.|🪞']);
const sundForsogB=BK('sundForsogB',[
'1|Gæt først. En voksen strør glimmer på dine hænder. Du giver hånd til en ven. Hvad sker der?|Glimmeret flytter sig|Glimmeret forsvinder;Glimmeret bliver til slik|Bakterier flytter sig på samme måde.|✨',
'1|Du vasker glimmer af med vand og sæbe. Hvad sker der?|Det går af|Det bliver større;Det bliver blåt|Sæben hjælper med at fjerne snavs.|🧼',
'1|Gæt først. Du kigger på dine tænder i spejlet. Hvilken farve har de?|Hvide|Blå;Røde;Grønne|De er pæne, hvis du børster dem.|🪞',
'1|Du tæller, hvor mange grønne ting du spiser på en dag. Hvad gør du?|Skriver det ned|Smider det væk;Lader som ingenting|Du tæller og tegner.|🥦',
'1|Gæt først. Du løber rundt på legepladsen i fem minutter. Hvordan har du det bagefter?|Varm og forpustet|Kold og stille;Kold og sulten|Din krop arbejder hårdt.|🏃',
'1|Du drikker et glas vand efter at have leget. Hvad føles det som?|Lækkert og forfriskende|Beskidt og klistret;Surt som en citron|Kroppen mangler vand.|💧',
'2|Gæt først. Du børster tænder med tandpasta. Hvad fjerner børsten?|Madrester|Tænderne;Tungen|Børsten kradser lidt på overfladen.|🪥',
'2|Du spørger fem venner, hvilken frugt de bedst kan lide. Hvad gør du bagefter?|Tæller og tegner det|Smider svarene væk;Spiser al frugten|Du kan lave en søjle for hver frugt.|📊']);
const gaadeS=BK('gaadeS',[
'1|Jeg er rund og rød og vokser på et træ. Hvem er jeg?|Et æble|En gulerod;En kage|Du kan spise mig, og jeg er sund.|🍎',
'1|Jeg er gul og lang og skal skrælles. Hvem er jeg?|En banan|En agurk;En gulerod|Aberne elsker mig.|🍌',
'1|Jeg er orange, og kaninen kan lide mig. Hvem er jeg?|En gulerod|Et æble;En tomat|Jeg vokser i jorden.|🥕',
'1|Jeg er kold og klar og ikke sød. Hvem er jeg?|Vand|Saft;Sodavand|Du drikker mig, når du er tørstig.|💧',
'1|Jeg bliver brugt to gange om dagen og står i et glas. Hvem er jeg?|Tandbørsten|Vandhanen;Hårbørsten|Jeg skal med tandpasta.|🪥',
'1|Jeg gør dine hænder rene sammen med vand. Hvem er jeg?|Sæben|Tandbørsten;Kammen|Jeg skummer og lugter godt.|🧼',
'2|Jeg er hvid og kommer fra koen. Hvem er jeg?|Mælken|Saften;Vandet|Jeg gør tænderne stærke.|🥛',
'2|Jeg er brun og lavet af korn. Hvem er jeg?|Brød|Ost;Skinke;Agurk|Man kan smøre smør på mig.|🍞']);
const jnS=JN('jnS',[
'1|Man skal børste tænder to gange om dagen.|J|Om morgenen og om aftenen.|🪥',
'1|Slik er sundt at spise hver dag.|N|Det er sødt og kan give huller.|🍬',
'1|Vand er godt at drikke.|J|Der er ikke sukker i.|💧',
'1|Man skal vaske hænder efter toilettet.|J|Bakterier fra hænderne kan gøre dig syg.|🚽',
'1|Man skal sove hele natten.|J|Kroppen hviler og vokser.|😴',
'1|Frugt og grønt gør os stærke.|J|Tænk på vitaminer.|🍓',
'2|Sodavand er godt for tænderne.|N|Der er meget sukker i.|🥤',
'2|Man må gerne hoste på sin ven.|N|Bakterier flyver rundt.|🤧']);
/* ---- Avanceret ---- */
const madGR=GR('madGR',w=>`Hvilken slags mad er ${w}?`,[
['Frugt og grønt','Det vokser på planter, træer eller i jorden.',['🍎 et æble','🥕 en gulerod','🥦 broccoli','🍌 en banan','🍅 en tomat']],
['Brød og korn','Det er lavet af mel eller korn.',['🍞 rugbrød','🍝 pasta','🥣 havregryn','🍚 ris']],
['Mælk og æg','Det kommer fra dyr som koen og hønen.',['🥛 mælk','🧀 ost','🥚 et æg','🧈 smør']],
['Kød og fisk','Det kommer fra dyr, der har gået på land eller svømmet i vandet.',['🍗 kylling','🐟 laks','🥩 oksekød','🍤 rejer']]]);
const kostA=BK('kostA',[
'3|Hvorfor har kroppen brug for mad?|For at få energi og vokse|For at blive tørstig og kold;For at få hul i tænderne;For at kunne flyve|Maden er brændstof til kroppen.|🍽️',
'3|Hvorfor skal man drikke vand hver dag?|Så kroppen får det vand, den mangler|Så man bliver større hver time;Så man kan flyve højt;Så man får flere tænder|Når du sveder, mister du vand.|💧',
'3|Hvad skal man spise lidt af?|Slik og kage|Frugt og grønt;Brød og mælk;Vand og æg|Det er til fest.|🍰',
'3|Hvorfor er grøntsager godt for kroppen?|De har vitaminer|De har meget sukker;De er sjove at kaste;De er meget tunge|De hjælper kroppen med at være rask.|🥦',
'3|Hvorfor er mælk godt for knoglerne?|Den har kalk|Den er hvid;Den er kold;Den har sukker|Kalk gør dem stærke.|🥛',
'3|Hvad hjælper brød og pasta kroppen med?|At få energi|At få hår;At få tænder;At få øjne|Du bliver mæt og kan lege længe.|🍞',
'3|Hvorfor skal du spise morgenmad?|For at have energi til dagen|For at blive mere sulten;For at kunne falde i søvn;For at spare på maden|Du har ikke fået mad hele natten.|🥣',
'3|Hvad sker der, hvis man spiser for meget sukker?|Man kan få huller i tænderne|Man bliver meget stærkere;Man får længere arme og ben;Man bliver aldrig træt mere|Bakterier elsker sukker.|🍬']);
const taendA=BK('taendA',[
'3|Hvad er de hårde, hvide ting i din mund?|Tænder|Knogler;Negle;Tunger|De bider og tygger.|🦷',
'3|Hvorfor falder mælketænderne ud?|Der kommer nye tænder|De er for gamle;De er for små;Tandlægen vil have dem|De blivende tænder skubber dem ud.|😁',
'3|Hvad gør fortænderne?|Bider maden over|Maler maden;Smager på maden;Lugter til maden|Du bruger dem til et æble.|🍎',
'3|Hvad gør kindtænderne?|Maler maden i stykker|Skærer maden over;Smager på maden;Holder på tungen|De er brede og flade.|🦷',
'3|Hvad skaber bakterierne i munden af sukker?|Syre, der giver huller|Vitaminer og salt;Tandpasta med smag;Spyt og vand|Syren æder af tanden.|🦠',
'3|Hvorfor bruger man fluor i tandpasta?|Det gør tænderne stærke|Det gør tænderne grønne;Det smager af slik;Det skummer mest|Det er et særligt stof.|🪥',
'3|Hvornår skal man børste tænder?|Om morgenen og før man sover|Hver anden uge om søndagen;Kun til jul og til påske;Når man har feber|To gange hver dag.|⏰',
'3|Hvad kan du gøre, hvis du ikke kan børste efter et måltid?|Skylle munden med vand|Spise et stykke slik;Drikke en sodavand;Bide i en blyant|Vand skyller madresterne væk.|💦']);
const hygiejneA=BK('hygiejneA',[
'3|Hvorfor vasker man hænder med sæbe?|Sæben fjerner bakterier|Sæben gør vandet varmt;Sæben giver hænderne farve;Sæben er hård|Vand alene fjerner ikke alt.|🧼',
'3|Hvor længe skal man vaske hænder?|Cirka tyve sekunder|Et halvt sekund;Cirka en hel time;Mindst ti minutter|Det er lige så længe, som det tager at synge en kort fødselsdagssang to gange.|⏱️',
'3|Hvorfor skal man sove nok?|Kroppen hviler og vokser|Man bliver mere sulten;Man bliver mindre;Man får større sko|Hjernen og kroppen bliver klar til næste dag.|😴',
'3|Hvorfor skal man bevæge sig hver dag?|Det gør kroppen stærk|Det gør tænderne grønne;Det gør huden blå;Det gør knoglerne bløde|Musklerne bliver stærkere, når man bruger dem.|🤸',
'3|Hvad hjælper, når man har brug for hvile?|At lukke øjnene og slappe af|At løbe en tur rundt om huset;At spille høj musik;At drikke en stor sodavand|Kroppen skal være stille.|🛌',
'3|Hvorfor bruger man hue, når det er koldt?|Så hovedet holder varmen|Så man kan se bedre;Så man kan høre bedre;Så man ser pænere ud|Huen dækker håret og ørerne.|🥶',
'3|Hvad skal man gøre, hvis man kommer til skade?|Fortælle en voksen|Gemme det for alle;Løbe væk hjemmefra;Tage tøjet af|En voksen kan hjælpe.|🩹',
'3|Hvorfor skal man smøre sig ind i solcreme?|Huden kan blive solbrændt|Huden kan blive kold;Man bliver mere sulten;Man bliver højere|Solens stråler kan skade huden.|🧴']);
const sundForsogA=BK('sundForsogA',[
'3|Gæt først. En voksen strør glimmer på din hånd. Du giver hånd til fem børn. Hvor er glimmeret bagefter?|På alle hænderne|Kun på den første;Slet ingen steder;Kun på gulvet|Bakterier flytter sig på samme måde.|✨',
'3|Du måler, hvor længe du børster tænder med et stopur. Hvad skal tiden være?|To minutter|Ti sekunder;En halv time;En hel time|Hold uret og tæl.|⏱️',
'3|Gæt først. Du tæller dine hjerteslag, før og efter du har hoppet. Hvornår er der flest?|Efter hoppet|Før hoppet;Det er det samme;Aldrig|Kroppen arbejder hårdt, når du bruger musklerne.|❤️',
'3|Du skriver, hvad du spiser i en dag. Hvad kan du se?|Hvor meget sundt og usundt du spiser|Hvad din bedste ven spiser;Hvor høj du er blevet;Hvor mange skridt du har gået|Du laver en liste.|📝',
'3|Du sammenligner to skåle: én med vand og én med sodavand. Hvad er forskellen?|Sodavand har meget sukker|Vand har meget sukker;Der er ingen forskel;Vand er brunt og sødt|Læs på sodavandsflasken, hvor meget sukker der står.|🥤',
'3|Gæt først. Du puster på et spejl. Hvad sker der?|Det dugger|Det bliver blåt;Det går i stykker;Det bliver varmt|Der er vanddamp i vejrtrækningen.|🪞',
'3|Du måler, hvor mange gange du ånder ind på ét minut, i hvile og efter at have løbet. Hvornår ånder du flest gange?|Efter at have løbet|Når du sidder stille;Det er det samme;Når du ligger ned|Din krop skal bruge mere ilt.|🏃',
'3|Du lægger et stykke brød på en tallerken i ugevis. Hvad ser du til sidst?|Skimmel|Glimmer;Sne;Blomster|Det er ikke sundt at spise gammelt brød.|🍞']);
const gaadeA5=BK('gaadeA5',[
'3|Jeg er hård og hvid og sidder i munden. Jeg har rødder. Hvem er jeg?|En tand|En negl;Et hår;En finger|Jeg bider og tygger.|🦷',
'3|Jeg findes i mælk og gør knoglerne stærke. Hvad er jeg?|Kalk|Slik;Salt;Sukker|Jeg er også i ost.|🥛',
'3|Vi er gule, lange og søde og vokser i varme lande. Hvad er vi?|Bananer|Agurker;Gulerødder;Peberfrugter|Du skræller os.|🍌',
'3|Vi er bittesmå og kan gøre dig syg. Hvad er vi?|Bakterier|Vitaminer;Frugter;Tænder|Man kan ikke se os med øjnene.|🦠',
'3|Når du er forkølet, kan du hoste i mig. Hvad er jeg?|Ærmet|Sokken;Skoen;Hatten|Jeg er en del af tøjet på armen.|🤧',
'3|Jeg bruges efter toilettet og før maden. Jeg skummer. Hvad er jeg?|Sæbe|Slik;Mælk;Tandpasta|Jeg fjerner snavs.|🧼']);
const jnA5=JN('jnA5',[
'3|Sukker kan give huller i tænderne.|J|Bakterier gør sukker til syre.|🍬',
'3|Kroppen kan klare sig uden vand i en uge.|N|Kroppen har brug for vand hele tiden.|💧',
'3|Grøntsager indeholder vitaminer.|J|De hjælper kroppen med at være rask.|🥦',
'3|Mælketænder er de første tænder.|J|Du får dem som baby.|🦷',
'3|Det er sundt at spise slik hver dag.|N|Slik skal være en undtagelse.|🍭',
'3|Det er godt at børste tænder.|J|Så får bakterierne mindre at spise.|🪥',
'3|Man skal vaske hænder, før man spiser.|J|Du har rørt ved mange ting i dag.|🧼',
'3|Man behøver ikke at sove, hvis man er stærk.|N|Alle har brug for søvn.|😴']);
side2('n0_su','e1','Opdag: Sund og glad','Hvad kroppen skal have','nkrop',[[sundBK,1,2,5],[sundGR,1,2,4],[taenderBK,1,2,4]],[[kostA,3,3,5],[madGR,3,3,4],[hygiejneA,3,3,4]]);
side2(null,'e2','Lær ordene: Mad og tænder','Madens grupper','nkrop',[[sundGR,1,2,5],[sundBK,1,2,4],[taenderBK,1,2,4]],[[madGR,3,3,5],[kostA,3,3,4],[taendA,3,3,4]]);
side2(null,'e3','Tandbørstning','Tænder og tandpleje','nkrop',[[taenderBK,1,2,5],[sundBK,1,2,4],[jnS,1,2,4]],[[taendA,3,3,5],[hygiejneA,3,3,4],[jnA5,3,3,4]]);
side2(null,'e4','Sortér: Sundt og sødt','Sortér maden','nkrop',[[sundGR,1,2,5],[taenderBK,1,2,4],[sundBK,1,2,4]],[[madGR,3,3,5],[kostA,3,3,4],[taendA,3,3,4]]);
side2(null,'e5','Undersøg som en forsker: Rene hænder','Undersøg som en forsker: Krop og vaner','nkrop',[[sundForsogB,1,2,6],[sundBK,1,2,4],[taenderBK,1,2,3]],[[sundForsogA,3,3,6],[hygiejneA,3,3,4],[kostA,3,3,4]]);
side2(null,'e6','Øv mere: Gode vaner','Øv mere: Sov, bevæg og vask','nkrop',[[sundBK,1,2,5],[taenderBK,1,2,4],[sundGR,1,2,4]],[[hygiejneA,3,3,5],[taendA,3,3,4],[madGR,3,3,4]]);
side2(null,'e7','Hav det sjovt: Sunde gåder','Hav det sjovt: Gåder og sandt eller falsk','nkrop',[[gaadeS,1,2,5],[jnS,1,2,5],[sundGR,1,2,3]],[[gaadeA5,3,3,5],[jnA5,3,3,5],[madGR,3,3,3]]);
side2(null,'e8','Tegn og fortæl: Sund mad','Tegn og fortæl: Sund mad','nkrop',[sk(4),[sundBK,1,2,3],[sundGR,1,2,3],[jnS,1,2,3],[taenderBK,1,2,3]],[sk(4),[kostA,3,3,4],[madGR,3,3,4],[jnA5,3,3,3]]);
/* ===== Del 6: Vejret og tøj til vejret (Basis) · Vejret i dag og i morgen (Avanceret) ===== */
const vejrEmojiW=W(NG.vejrEmoji),toejW=W(NG.toej);
const toejGR=GR('toejGR',w=>`Hvad skal du have på, når ${w}?`,[
['Regntøj','Tænk på noget, der holder dig tør.',['🌧️ det regner','☔ der er store vandpytter','⛈️ det tordner og regner']],
['Varmt tøj','Tænk på noget, der holder dig varm.',['❄️ det sner','🥶 det er frostvejr','🌨️ der er sne ude']],
['Let tøj','Tænk på noget, der er tyndt og luftigt.',['☀️ solen skinner varmt','🏖️ du skal på stranden','🌞 det er en varm sommerdag']]]);
const vejrBK=BK('vejrBK',[
'1|Hvad kommer ned fra skyerne, når det regner?|Regndråber|Snefnug;Sandkorn;Små stjerner|De er våde og kolde.|🌧️',
'1|Hvad kommer ned fra himlen, når det sner?|Snefnug|Regndråber;Blade|Man kan lave en snemand af dem.|❄️',
'1|Hvad giver varme og lys?|Solen|Månen;Skyen|Den står højt på himlen om dagen.|☀️',
'1|Hvad sker der, når det blæser?|Træerne bevæger sig|Alt står stille;Himlen bliver grøn|Se på bladene.|💨',
'1|Hvad kan man se efter regn og sol?|En regnbue|En stjerne;En måne|Den har mange farver.|🌈',
'1|Hvad bruger du, når det regner?|En paraply|Solbriller;En hat af strå|Du holder den over hovedet.|☂️',
'1|Hvad er tåge?|Skyer tæt ved jorden|Sne, der er smeltet;Røg fra en bil|Man kan ikke se ret langt.|🌫️',
'1|Hvad siger tordenen?|Brag|Pip;Mjav|Den er høj, og den kommer efter lynet.|⛈️',
'2|Hvad bruger man til at se, om det er varmt eller koldt?|Et termometer|En lang lineal;Et kompas;En køkkenvægt|Det viser grader.|🌡️',
'2|Hvad viser en vindpose?|Hvor vinden blæser hen|Hvor varmt det er ude;Hvad klokken er|Den peger væk fra vinden.|💨',
'2|Hvad er en vandpyt?|Regnvand på jorden|Sne oppe på et tag;En lille sky|Du kan hoppe i den med gummistøvler.|💦',
'2|Hvad sker der med en vandpyt, når solen skinner?|Den bliver mindre|Den bliver større;Den bliver til sand|Vandet bliver til damp og flyver op.|☀️']);
const vejrUD=UD('vejrUD',[
['sommertøj','Tre af dem bruger man, når det er varmt.',['🩳 shorts','🕶️ solbriller','👙 badetøj','🧴 solcreme']],
['vintertøj','Tre af dem bruger man, når det er koldt.',['🧤 vanter','🧣 et halstørklæde','🧦 uldsokker','⛸️ skøjter']],
['regnvejr','Tre af dem hører til regnvejr.',['☂️ en paraply','🌧️ en regnsky','💧 en regndråbe']]],'Hvad passer ikke til de andre?');
const vejrTael=TL('vejrTael',[['☀️','sole'],['💧','regndråber'],['❄️','snefnug'],['☁️','skyer'],['🌈','regnbuer'],['⚡','lyn']],8);
const vejrForsogB=BK('vejrForsogB',[
'1|Gæt først. Du stiller en spand ud i regnen. Hvad sker der?|Der kommer vand i den|Der kommer sand i den;Den flyver væk|Regn falder ned fra skyerne.|🪣',
'1|Du hænger en våd sok ud i solen. Hvad sker der?|Den bliver tør|Den bliver våd;Den bliver rød|Solen gør vandet til damp.|🧦',
'1|Gæt først. Du blæser på et stykke papir. Hvad sker der?|Det flytter sig|Det bliver rødt;Det bliver tungt|Din ånde er en lille vind.|📄',
'1|Du tager en snebold med ind i huset. Hvad sker der?|Den smelter til vand|Den bliver større;Den bliver til en sten|Det er varmt indenfor.|⛄',
'1|Gæt først. Du går udenfor en solrig dag uden hat. Hvordan føles det?|Varmt|Koldt som is;Vådt og klistret|Solens stråler varmer huden.|🌞',
'2|Det er vinter. Du kigger på et termometer ude og et inde. Hvor er det koldest?|Ude|Inde;Det er det samme|Husene er opvarmede.|🌡️',
'2|Gæt først. Du lader en isterning ligge i en skål i solen. Hvad sker der?|Den smelter|Den bliver større;Den bliver sort|Solens varme får is til at smelte.|🧊',
'2|Du tegner vejret hver dag i en uge. Hvad har du lavet?|En vejrkalender|En fødselsdagssang;Et brev;En leg|Du kan se, hvordan vejret har ændret sig.|📅',
'2|Gæt først. Du blæser sæbebobler. Hvilken vej flyver de, hvis vinden blæser mod øst?|Mod øst|Mod vest;Op i skyerne|Vinden tager dem med.|🫧']);
const gaadeV=BK('gaadeV',[
'1|Jeg skinner og giver varme. Hvem er jeg?|Solen|Månen;Regnen|Jeg står højt på himlen om dagen.|☀️',
'1|Jeg er hvid og kold og falder ned om vinteren. Hvem er jeg?|Sne|Regn;Sol|Du kan lave snemænd af mig.|❄️',
'1|Jeg er blød og hvid og svæver på himlen. Hvem er jeg?|En sky|En fugl;En sten|Jeg kan give regn.|☁️',
'1|Jeg har mange farver og kommer efter regn. Hvem er jeg?|En regnbue|En paraply;En sky|Jeg står som en bue på himlen.|🌈',
'1|Jeg gør dig våd, men dyrene og planterne elsker mig. Hvem er jeg?|Regnen|Solen;Sneen|Jeg kommer i dråber.|🌧️',
'1|Man kan høre mig, men ikke se mig. Jeg får træerne til at bøje sig. Hvem er jeg?|Vinden|Solen;Regnen|Jeg blæser forbi.|💨',
'2|Jeg viser, hvor varmt det er. Hvem er jeg?|Termometeret|Linealen;Vægten;Regnmåleren|Jeg har tal og en lille rød streg.|🌡️',
'2|Jeg skræmmer med et brag, efter at et lys har blinket. Hvem er jeg?|Tordenen|Vinden;Tågen;Regnen|Jeg kommer efter lynet.|⛈️']);
const jnV=JN('jnV',[
'1|Solen skinner om natten.|N|Hvornår er det mørkt?|🌙',
'1|Det regner fra skyerne.|J|Se på de grå skyer.|🌧️',
'1|Man har badetøj på, når det sner.|N|Er det varmt eller koldt, når det sner?|🏊',
'1|Man bruger paraply, når det regner.|J|Du vil gerne holde dig tør.|☂️',
'1|Sne er varm.|N|Hvad sker der, hvis du holder en snebold?|❄️',
'1|En regnbue har mange farver.|J|Tænk på rød, gul og blå.|🌈',
'2|Det er tit koldere om natten end om dagen.|J|Solen skinner ikke om natten.|🌙',
'2|Sne er frosset vand.|J|Tænk på, hvad der sker, når sne smelter.|⛄']);
/* ---- Avanceret ---- */
const vejrA=BK('vejrA',[
'3|Hvad er vejret, når der er mørke skyer og regndråber?|Regnvejr|Solskin;Snevejr;Tåge|Tænk på, hvad skyerne indeholder.|🌧️',
'3|Hvad sker der med vejret fra morgen til aften?|Det kan skifte|Det er altid ens;Det er kun regn;Det er kun sne|Se ud ad vinduet både morgen og aften.|🌦️',
'3|Hvad hedder det, når nogen fortæller, hvordan vejret bliver i morgen?|En vejrudsigt|En regnmåler;En vindmølle;Et termometer|Man ser den i fjernsynet eller på telefonen.|📺',
'3|Hvad er vind?|Luft, der bevæger sig|Skyer, der sover;Vand, der løber;Træer, der vokser|Du kan mærke den på kinden.|💨',
'3|Hvad falder der fra skyen i stedet for regn, når det er frost?|Sne|Støv;Sand;Blade|Oppe i skyen bliver vandet til små iskrystaller.|❄️',
'3|Hvorfor kommer regnbuen?|Sollys bliver delt i farver i regndråber|Skyerne maler med farver på himlen;Lynet laver lange striber;Månen lyser på skyerne om dagen|Solen skal skinne gennem dråberne.|🌈',
'3|Hvad hedder det, når vandpytten tørrer ind i solen?|Fordampning|Frysning;Smeltning;Kondensering|Vandet bliver til damp og stiger op.|☀️',
'3|Hvad er skyfrit vejr?|Der er ingen skyer på himlen|Der er kun sorte skyer;Der er tåge over det hele;Det sner uden at det blæser|Der er kun blå himmel.|☀️']);
const vejrGRA=GR('vejrGRA',w=>`Hvilket vejr hører sammen med ${w}?`,[
['Regn','Vandet falder i dråber.',['🌧️ mørke skyer og dryp','☂️ en paraply','☔ vådt på gaden','💦 en vandpyt på fortovet']],
['Sne','Vandet falder i små, hvide fnug.',['🛷 en kælk','⛷️ en skitur','🌨️ en helt hvid have om vinteren','⛄ en rund mand med gulerodsnæse']],
['Sol','Der er varmt og lyst.',['😎 mørke briller','🏖️ en dag på stranden','🌞 en varm sommerdag','🧍 en tydelig skygge']],
['Vind','Noget bevæger sig, selv om man ikke kan se hvorfor.',['🪁 en drage','🌪️ en storm','🍃 blade, der flyver rundt','⛵ en sejlbåd']]]);
const toejA=BK('toejA',[
'3|Hvorfor har man gummistøvler på, når det regner?|For at holde fødderne tørre|For at være varm;For at kunne løbe hurtigt;For at blive højere|Vand kan ikke komme ind.|🌧️',
'3|Hvorfor har man hue og vanter på, når det er frost?|For at holde varmen|For at ligne en snemand;For at blive våd;For at kunne se bedre|Kroppen mister varme, når det er koldt udenfor.|🧤',
'3|Hvorfor har man solbriller på?|For at beskytte øjnene mod stærkt lys|For at kunne se bedre i mørke om natten;For at kunne høre bedre;For at holde næsen varm|Solen kan være for skarp.|🕶️',
'3|Hvorfor tager man solcreme på?|For at beskytte huden|For at blive våd;For at blive stærk;For at få varmen|Solen kan brænde.|🧴',
'3|Hvorfor har man refleksvest på i mørke?|For at blive set|For at holde varmen;For at se pæn ud;For at løbe hurtigere|Bilerne skal kunne se dig.|🦺',
'3|Hvorfor har man flere lag tøj på om vinteren?|Luft mellem lagene holder på varmen|Tøjet bliver tungt og vådt;Man kan løbe hurtigere i det;Så ser man meget større ud|Luften er en god varmeholder.|🧥',
'3|Hvorfor skal man have kasket på en varm dag?|For at beskytte hovedet mod solen|For at holde regnen væk fra håret;For at kunne høre bedre;For at ørerne bliver kolde|Solen er stærk på hovedet.|🧢',
'3|Hvad kan man gøre, hvis man bliver for varm?|Tage tøj af og drikke vand|Tage en tyk jakke og hue på;Sidde midt i solen;Løbe en lang tur|Kroppen skal køles ned.|🥵']);
const vejrForsogA=BK('vejrForsogA',[
'3|Du måler temperaturen ude hver morgen i en uge. Hvad skal du bruge?|Et termometer|En lang lineal;Et kompas;En køkkenvægt|Det viser grader.|🌡️',
'3|Gæt først. Du stiller en spand ud i regn i en time. Hvad kan du måle?|Hvor meget det har regnet|Hvor varmt det er;Hvor hurtig vinden er;Hvor høj skyen er|Brug en lineal i spanden.|🪣',
'3|Gæt først. Du blæser på en våd tavle. Hvad sker der med tavlen?|Den tørrer hurtigere|Den fryser til is;Den bliver mere våd;Den skifter farve|Vinden fører dampen væk.|💨',
'3|Du hænger to våde klude op: den ene i solen, den anden i skyggen. Hvilken bliver først tør?|Den i solen|Den i skyggen;Ingen|Varme får vand til at fordampe.|☀️',
'3|Du laver en vindmåler af papir på en pind. Hvad ser du, hvis det blæser meget?|Den drejer hurtigt rundt|Den står helt stille;Den bliver varm;Den begynder at lyse|Mere vind giver flere drejninger.|🌬️',
'3|Du tegner vejret i en kalender i en måned. Hvad kan du finde ud af?|Hvor mange dage der var sol|Hvad klokken var;Hvor mange venner du har;Hvad du fik at spise|Tæl solene.|📅',
'3|Gæt først. Du sætter en isterning i solen og en i skyggen. Hvilken smelter hurtigst?|Den i solen|Den i skyggen;Ingen|Solen varmer mest.|🧊',
'3|Du lægger en våd klud på radiatoren. Hvad sker der?|Den bliver tør|Den bliver koldere;Den fryser;Den bliver stor|Varme gør vand til damp.|🌡️']);
const gaadeA6=BK('gaadeA6',[
'3|Jeg falder som små, hvide fnug om vinteren og smelter i din hånd. Hvem er jeg?|Sne|Regn;Hagl;Tåge|Jeg er vand, der er frosset.|❄️',
'3|Jeg falder fra skyen som små, hårde klumper af is. Hvem er jeg?|Hagl|Regn;Tåge;Sne|Det gør lidt ondt at få mig i hovedet.|🌨️',
'3|Jeg er luft, der bevæger sig. Hvem er jeg?|Vinden|Skyen;Regnen;Solen|Du kan mærke mig, men ikke se mig.|🌬️',
'3|Jeg er en stor lyd efter et lys på himlen. Hvem er jeg?|Torden|Vind;Regn;Sne|Lyset kaldes lyn.|⛈️',
'3|Jeg viser, hvor varmt det er, og har en skala. Hvem er jeg?|Et termometer|Et stopur;Et målebånd;Et kompas|Jeg viser grader.|🌡️',
'3|Jeg er en lang bue med mange farver. Hvem er jeg?|En regnbue|En sky;En paraply;En sol|Man ser mig, når solen skinner, og det regner.|🌈']);
const jnA6=JN('jnA6',[
'3|Vejret er det samme hver dag.|N|Se ud ad vinduet i morgen.|🌦️',
'3|Regn kommer fra skyerne.|J|Skyerne er fyldt med vanddråber.|🌧️',
'3|Når sne smelter, bliver den til vand.|J|Tænk på en snemand i solen.|⛄',
'3|Vinden kan flytte skyerne.|J|Skyerne driver hen over himlen.|🌬️',
'3|Det er altid varmest om natten.|N|Solen varmer jorden om dagen.|🌙',
'3|Man kan måle temperatur med et termometer.|J|Det har en skala med tal.|🌡️',
'3|Solen er en stjerne, der giver os lys og varme.|J|Den er langt væk, men meget varm.|☀️',
'3|Tordenen kommer, før lynet lyser.|N|Lynet ses først, fordi lyset er hurtigere end lyden.|⚡']);
side2('n0_ve','f1','Opdag: Vejret','Vejret i dag','njord',[[vejrEmojiW,1,2,5],[vejrBK,1,2,4],[vejrTael,1,2,4]],[[vejrA,3,3,5],[vejrGRA,3,3,4],[jnA6,3,3,4]]);
side2(null,'f2','Lær ordene: Regn, sne og sol','Vejrets ord','njord',[[vejrBK,1,2,5],[vejrEmojiW,1,2,4],[vejrTael,1,2,4]],[[vejrGRA,3,3,5],[vejrA,3,3,4],[gaadeA6,3,3,4]]);
side2('n0_tv','f3','Tøj til vejret','Hvorfor det tøj?','njord',[[toejW,1,2,5],[toejGR,1,2,4],[vejrUD,1,2,4]],[[toejA,3,3,5],[vejrGRA,3,3,4],[vejrA,3,3,4]]);
side2(null,'f4','Sortér: Regntøj, vintertøj og sommertøj','Sortér vejret','njord',[[toejGR,1,2,5],[vejrUD,1,2,4],[vejrBK,1,2,4]],[[vejrGRA,3,3,5],[toejA,3,3,4],[jnA6,3,3,4]]);
side2(null,'f5','Undersøg som en forsker: Vejret','Undersøg som en forsker: Vejret','njord',[[vejrForsogB,1,2,6],[vejrBK,1,2,4],[toejGR,1,2,3]],[[vejrForsogA,3,3,6],[vejrA,3,3,4],[toejA,3,3,4]]);
side2(null,'f6','Øv mere: Hvad skal du have på?','Øv mere: Vejr og tøj','njord',[[toejW,1,2,5],[toejGR,1,2,4],[vejrEmojiW,1,2,4]],[[toejA,3,3,5],[vejrGRA,3,3,4],[vejrA,3,3,4]]);
side2(null,'f7','Hav det sjovt: Vejrgåder','Hav det sjovt: Gåder og sandt eller falsk','njord',[[gaadeV,1,2,5],[jnV,1,2,5],[vejrTael,1,2,3]],[[gaadeA6,3,3,5],[jnA6,3,3,5],[vejrGRA,3,3,3]]);
side2(null,'f8','Tegn og fortæl: Vejret i dag','Tegn og fortæl: Vejret i dag','njord',[sk(5),[vejrBK,1,2,3],[toejGR,1,2,3],[jnV,1,2,3],[vejrEmojiW,1,2,3]],[sk(5),[vejrA,3,3,4],[toejA,3,3,4],[jnA6,3,3,3]]);
/* ===== Del 7: Årstiderne (Basis) · Naturen skifter med årstiderne (Avanceret) ===== */
const aarEventW=W(NG.aarEvent),dyrVinterW=W(NG.dyrVinter);
const aarGR=GR('aarGR',w=>`Hvilken årstid passer til, at du ${w}?`,[
['Forår','Tænk på nye blomster og unger, og det bliver varmere.',['🌷 ser tulipaner i haven','🐑 ser nyfødte lam','🌱 sår frø i haven','🌳 ser træerne springe ud']],
['Sommer','Tænk på varme dage og lange aftener.',['🏖️ bader i havet','🍦 spiser is på stranden~Forår','🍓 plukker jordbær','🧴 smører dig ind i solcreme~Forår']],
['Efterår','Tænk på blade, der falder, og mørkere dage.',['🍂 samler kastanjer','🎃 skærer et græskar','🍁 ser røde blade','🍄 finder svampe i skoven~Sommer']],
['Vinter','Tænk på kulde og sne.',['⛄ laver en snemand','🛷 kælker','🎄 pynter juletræ','🧤 tager vanter på']]]);
const aarBK=BK('aarBK',[
'1|Hvilken årstid kommer efter vinteren?|Forår|Sommer;Efterår|Blomsterne kommer frem.|🌷',
'1|I hvilken årstid er det varmest?|Sommer|Vinter;Efterår|Man bader i havet.|☀️',
'1|I hvilken årstid er det koldest?|Vinter|Sommer;Forår|Der kan komme sne.|❄️',
'1|I hvilken årstid falder bladene af træerne?|Efterår|Forår;Sommer|Bladene er røde og gule.|🍂',
'1|Hvor mange årstider er der?|Fire|To;Ti;Syv|Forår, sommer, efterår og vinter.|🔢',
'1|Hvilken årstid kommer efter sommer?|Efterår|Forår;Vinter|Kastanjerne falder.|🌰',
'1|I hvilken årstid fejrer vi jul?|Vinter|Sommer;Forår|Det er koldt og mørkt.|🎄',
'1|I hvilken årstid blomstrer påskeliljerne?|Forår|Efterår;Vinter|Dagene bliver varmere.|🌼',
'2|Hvornår er dagene længst?|Om sommeren|Om vinteren;Om efteråret|Solen går ned meget sent.|🌅',
'2|Hvornår er dagene kortest?|Om vinteren|Om sommeren;Om foråret|Det er mørkt, når du går hjem.|🌙',
'2|Hvilken årstid kommer efter efteråret?|Vinter|Sommer;Forår|Så kan der komme sne.|❄️',
'2|Hvad kommer efter foråret?|Sommer|Vinter;Efterår|Solen står højt.|🌞']);
const aarUD=UD('aarUD',[
['sommer','Tre af dem hører til varmt vejr.',['🏖️ en strand','🍦 en is','🩳 shorts','🕶️ solbriller']],
['vinter','Tre af dem hører til sne og kulde.',['⛄ en snemand','🛷 en kælk','🧣 et halstørklæde','🧤 vanter']],
['efterår','Tre af dem hører til bladene, der falder.',['🍂 visne blade','🌰 en kastanje','🍄 en svamp','🎃 et græskar']],
['forår','Tre af dem hører til nye planter og unger.',['🌷 en tulipan','🐣 en kylling','🐑 et lam','🌱 en spire']]],'Hvilken ting hører ikke til samme årstid?');
const aarTael=TL('aarTael',[['🎃','græskar'],['🌷','tulipaner'],['⛄','snemænd'],['☀️','sole'],['🌰','kastanjer'],['🍄','svampe']],8);
const aarForsogB=BK('aarForsogB',[
'1|Gæt først. Du går en tur i skoven om efteråret. Hvad ser du på jorden?|Blade|Sne;Blomster|Træerne taber bladene.|🍂',
'1|Du kigger på et bøgetræ i skolegården hver måned. Hvad ser du om vinteren?|Der er ingen blade|Der er mange blade;Der er blomster|Træet hviler.|🌳',
'1|Gæt først. Hvad sker der med et træ om foråret?|Der kommer nye blade|Det bliver helt gult;Det taber sine blade|Knopperne springer ud.|🌱',
'1|Du kigger efter dyr om vinteren. Hvad kan du se mange af?|Fugle ved fuglebrættet|Sommerfugle på blomster;Bier i græsset|Mange fugle bliver i landet.|🐦',
'1|Gæt først. Du tegner et træ for hver årstid. Hvad ændrer sig?|Bladene|Stammen;Rødderne|Se på træet. Hvad er det, der sidder yderst på grenene?|🎨',
'1|Du samler kastanjer og blade om efteråret. Hvad har du fundet?|Ting fra efteråret|Ting fra foråret;Ting fra sommeren|Det er tid til at samle.|🌰',
'2|Gæt først. Du måler, hvor længe solen skinner midt på sommeren og midt på vinteren. Hvornår skinner den længst?|Om sommeren|Om vinteren;Det er ens|Dagene er længst.|⏱️',
'2|Du laver en årstidskalender med et billede hver måned. Hvad finder du ud af?|Hvordan naturen ændrer sig|Hvor gammel du bliver næste år;Hvad du skal spise|Du ser, hvordan årstiderne skifter.|📅']);
const gaadeAa=BK('gaadeAa',[
'1|Jeg er varm og lys. Man bader i havet i mig. Hvem er jeg?|Sommer|Vinter;Efterår|Dagene er lange.|🏖️',
'1|Jeg er kold. Der kan komme sne. Hvem er jeg?|Vinter|Sommer;Forår|Man kælker i mig.|⛄',
'1|Jeg har røde og gule blade. Hvem er jeg?|Efterår|Forår;Sommer|Man samler kastanjer.|🍂',
'1|Jeg har nye blomster og små lam. Hvem er jeg?|Forår|Vinter;Efterår|Dagene bliver længere.|🌷',
'1|Jeg er et dyr, der sover hele vinteren og har pigge. Hvem er jeg?|Pindsvinet|Hunden;Katten;Flagermusen|Jeg ruller mig sammen.|🦔',
'1|Jeg er en fugl, der flyver sydpå om efteråret og kommer tilbage om foråret. Hvem er jeg?|Storken|Hønen;Anden;Pingvinen|Jeg har lange røde ben.|🐦',
'2|Jeg er et træ uden blade om vinteren. Hvem er jeg?|Et løvtræ|Et nåletræ;En blomst|Mine blade falder af om efteråret.|🌳',
'2|Jeg er grøn hele året og har nåle. Hvem er jeg?|Et nåletræ|Et løvtræ;En blomst;Et ahorn-træ|Jeg bliver pyntet til jul.|🎄']);
const jnAa=JN('jnAa',[
'1|Det er koldest om sommeren.|N|Hvornår bader man i havet?|🏖️',
'1|Bladene falder af om efteråret.|J|Tænk på kastanjetræet.|🍂',
'1|Man kan lave en snemand om sommeren.|N|Er der sne om sommeren?|⛄',
'1|Der er fire årstider.|J|Forår, sommer, efterår og vinter.|🔢',
'1|Påskeliljer blomstrer om foråret.|J|Det er tid til nye blomster.|🌼',
'1|Pindsvinet sover om vinteren.|J|Det er koldt, og der er lidt mad.|🦔',
'2|Dagene er længst om sommeren.|J|Det er lyst om aftenen.|🌅',
'2|Om efteråret bliver dagene længere og længere.|N|Det bliver mørkere tidligere.|🍁']);
/* ---- Avanceret ---- */
const aarA=BK('aarA',[
'3|Hvad sker der i naturen om foråret?|Planter spirer, og dyr får unger|Træerne taber alle deres blade;Alt bliver dækket af sne;Dyrene går i dvale|Det bliver varmere og lysere.|🌱',
'3|Hvad sker der i naturen om sommeren?|Planter blomstrer, og bær modnes|Alle blade falder af træerne;Alt er dækket af sne og is;Storken flyver sydpå|Det er varmt og lyst.|🍓',
'3|Hvad sker der med bladene om efteråret?|De skifter farve og falder af|De bliver større og grønnere;De bliver til blomster;De får små torne|Træerne gør sig klar til vinteren.|🍁',
'3|Hvad sker der i naturen om vinteren?|Mange planter hviler|Mange planter blomstrer;Bierne flyver mest;Alle dyr får unger|Det er koldt og mørkt.|❄️',
'3|Hvorfor er der flere timer lys om sommeren?|Jorden hælder, så solen står højt|Solen bliver større;Månen er væk;Solen kommer tættere på os om sommeren|Jordens akse hælder.|🌍',
'3|Hvilken måned kommer efter januar?|Februar|Marts;December;April|Det er den korteste måned.|📅',
'3|Hvilken måned kommer før juni?|Maj|April;Juli;Marts|Foråret går mod sin slutning.|📅',
'3|Hvor mange måneder er der i et år?|Tolv|Seks;Otte;Tyve|Tæl dem på en kalender.|🗓️']);
const aarGRA=GR('aarGRA',w=>`I hvilken årstid ${w}?`,[
['Forår','Dagene bliver længere, og naturen vågner.',['🌷 blomstrer tulipanerne','🐑 bliver lammene født','🐦 kommer storken tilbage','🌱 spirer frøene']],
['Sommer','Det er lyst og varmt hele dagen.',['🍓 er jordbær modne','🏖️ bader man i havet','🐝 summer bierne mest~Forår','☀️ er dagene længst']],
['Efterår','Det bliver mørkere, og bladene skifter farve.',['🍂 falder bladene af','🌰 modner kastanjerne','🍄 vokser der flest svampe i skoven','🐿️ gemmer egern nødder']],
['Vinter','Det er koldt, og dagene er korte.',['❄️ falder sneen','🦔 sover pindsvinet','🎄 holder man jul','⛸️ fryser søerne til']]]);
const dyrVinterA=BK('dyrVinterA',[
'3|Hvad gør pindsvinet om vinteren?|Sover i dvale|Flyver sydpå;Leger i sneen;Bader i havet|Det har lagt fedt til på kroppen.|🦔',
'3|Hvad gør storken om efteråret?|Flyver til varmere lande|Sover i dvale i en hule;Graver sig ned i sandet;Bliver hvid|Den er en trækfugl.|🐦',
'3|Hvad gør egernet om efteråret?|Gemmer nødder til vinteren|Sover hele efteråret;Flyver til varmere lande;Bygger snemand|Det glemmer nogle af dem.|🐿️',
'3|Hvad gør rådyret om vinteren?|Er vågent og leder efter mad|Sover i dvale i en varm hule;Flyver sydpå til varmen;Graver sig ned i jorden|Det kan klare kulden.|🦌',
'3|Hvad gør frøen om vinteren?|Sover i mudder|Flyver sydpå;Svømmer til havet;Bygger en rede|Den gemmer sig for kulden.|🐸',
'3|Hvorfor får sneharen hvid pels om vinteren?|Så den ikke kan ses i sneen|Så den bliver mæt hurtigere;Så den kan flyve;Så den ser pænere ud|Sneen er hvid.|🐇',
'3|Hvad gør bjørnen om vinteren?|Sover længe i sin hule|Flyver sydpå til varmen;Bader i det kolde hav;Bygger en rede|Den har spist meget i efteråret.|🐻',
'3|Hvorfor flyver mange fugle sydpå?|Der er mere mad i det varme|De vil have ferie;De er bange for sneen;De vil se det store hav|Om vinteren er der ikke så mange insekter.|🦅']);
const aarForsogA=BK('aarForsogA',[
'3|Du tager et billede af samme træ hver måned. Hvad ser du?|Træet ændrer sig over året|Træet er ens hele året;Træet får flere ben;Træet flytter sig|Billederne viser, hvordan årstiderne skifter.|📷',
'3|Du lægger et grønt og et gult blad ved siden af hinanden. Hvilket sidder tit på træet om sommeren?|Det grønne|Det gule;Begge to|Bladene skifter farve om efteråret.|🍃',
'3|Du måler, hvornår solen går ned, hver uge. Hvad finder du ud af?|Solen går ned på forskellige tidspunkter|Solen går ned på samme tid hver dag;Solen går slet ikke ned om vinteren;Solen går ned midt på dagen|Dagene bliver længere eller kortere.|🌅',
'3|Du måler temperaturen ude hver måned. I hvilken måned er den højest?|Juli eller august|December eller januar;Februar eller marts;November|Det er sommer.|🌡️',
'3|Gæt først. Du lægger et blad på bordet i en uge. Hvad sker der?|Det bliver tørt og krøllet|Det bliver større og grønt;Det bliver helt blåt;Det får rødder|Bladet mister sit vand.|🍂',
'3|Du tæller blomster i haven i april og juli. Hvor er der flest?|I juli|I april;Det er ens|Mange blomster blomstrer om sommeren.|🌸',
'3|Du følger en snemand, der står i solen. Hvad sker der med den?|Den smelter|Den vokser;Den bliver rød;Den danser|Solen varmer.|⛄',
'3|Du skriver ned hver dag, om du ser fugle i haven. Hvad kalder man det?|At tælle og observere|At gætte og håbe;At sove længe;At male et billede|Du undersøger.|📝']);
const gaadeA7=BK('gaadeA7',[
'3|Jeg er en årstid med korte, mørke dage og kulde. Hvem er jeg?|Vinteren|Sommeren;Foråret;Efteråret|Det er også tid til jul.|❄️',
'3|Jeg er en årstid, hvor naturen vågner. Hvem er jeg?|Foråret|Vinteren;Efteråret;Sommeren|Dagene bliver længere.|🌱',
'3|Jeg er en årstid med de længste dage. Hvem er jeg?|Sommeren|Vinteren;Foråret;Efteråret|Solen står højt.|☀️',
'3|Jeg er en årstid, hvor bladene falder. Hvem er jeg?|Efteråret|Foråret;Sommeren;Vinteren|Det er kastanjetid.|🍂',
'3|Jeg er et træ, der mister alle bladene hvert efterår. Hvem er jeg?|Et løvtræ|Et nåletræ;En busk;En blomst|En eg og en bøg er sådan.|🌳',
'3|Jeg er et dyr, der er hvidt om vinteren og brunt om sommeren. Hvem er jeg?|En snehare|En grævling;En hund;En ko|Jeg har lange ører og bor blandt andet i Norge.|🐇']);
const jnA7=JN('jnA7',[
'3|Alle træer mister bladene om efteråret.|N|Tænk på juletræet.|🌲',
'3|Nogle dyr sover om vinteren.|J|Tænk på pindsvinet og bjørnen.|🦔',
'3|Dagene er længst om vinteren.|N|Solen står lavt om vinteren.|🌙',
'3|Der er tolv måneder i et år.|J|Tæl dem på en kalender.|📅',
'3|Mange fugle flyver sydpå om efteråret.|J|Der er mere mad i de varme lande.|🐦',
'3|Det er altid sommer i Danmark.|N|Vi har fire årstider.|🇩🇰',
'3|Foråret kommer efter vinteren.|J|Dagene bliver varmere.|🌷',
'3|Solen går op og ned på samme tid hele året.|N|Dagene bliver længere og kortere.|🌅']);
side2('n0_aa','g1','Opdag: Årstiderne','Årstider og måneder','njord',[[aarEventW,1,2,5],[aarBK,1,2,4],[aarTael,1,2,4]],[[aarA,3,3,5],[aarGRA,3,3,4],[jnA7,3,3,4]]);
side2(null,'g2','Lær ordene: Forår, sommer, efterår og vinter','Hvad sker der i naturen?','njord',[[aarBK,1,2,5],[aarGR,1,2,4],[aarEventW,1,2,4]],[[aarA,3,3,5],[aarGRA,3,3,4],[gaadeA7,3,3,4]]);
side2('n0_vi','g3','Dyr om vinteren','Dyr og årstider','njord',[[dyrVinterW,1,2,5],[aarBK,1,2,4],[aarUD,1,2,4]],[[dyrVinterA,3,3,5],[aarA,3,3,4],[jnA7,3,3,4]]);
side2(null,'g4','Sortér: Hvilken årstid?','Hvilken årstid er det?','njord',[[aarGR,1,2,5],[aarUD,1,2,4],[aarEventW,1,2,4]],[[aarGRA,3,3,5],[dyrVinterA,3,3,4],[aarA,3,3,4]]);
side2(null,'g5','Undersøg som en forsker: Træet i skolegården','Undersøg som en forsker: Årstiderne','njord',[[aarForsogB,1,2,6],[aarBK,1,2,4],[aarGR,1,2,3]],[[aarForsogA,3,3,6],[aarGRA,3,3,4],[aarA,3,3,4]]);
side2(null,'g6','Øv mere: Årstiderne','Øv mere: Dyr og planter hele året','njord',[[aarEventW,1,2,5],[aarGR,1,2,4],[dyrVinterW,1,2,4]],[[dyrVinterA,3,3,5],[aarGRA,3,3,4],[aarA,3,3,4]]);
side2(null,'g7','Hav det sjovt: Årstidsgåder','Hav det sjovt: Gåder og sandt eller falsk','njord',[[gaadeAa,1,2,5],[jnAa,1,2,5],[aarTael,1,2,3]],[[gaadeA7,3,3,5],[jnA7,3,3,5],[aarGRA,3,3,3]]);
side2(null,'g8','Tegn og fortæl: Min årstid','Tegn og fortæl: Min årstid','njord',[sk(6),[aarBK,1,2,3],[aarGR,1,2,3],[jnAa,1,2,3],[aarUD,1,2,3]],[sk(6),[aarA,3,3,4],[aarGRA,3,3,4],[jnA7,3,3,3]]);
/* ===== Del 8: Dag og nat, sol og måne (Basis) · Solen, skyggen og døgnet (Avanceret) ===== */
const dagW=W(NG.dagNat0);
const dagGR=GR('dagGR',w=>`Sker det om dagen eller om natten, at ${w}?`,[
['Om dagen','Tænk på, når det er lyst, og solen er på himlen.',['☀️ solen skinner','🏫 du er i skole','🍽️ du spiser frokost','🛝 du leger på legepladsen']],
['Om natten','Tænk på, når det er mørkt, og de fleste sover.',['🌙 månen lyser','⭐ stjernerne ses','😴 du sover i din seng','🦉 uglen jager']]]);
const dagBK=BK('dagBK',[
'1|Hvornår skinner solen?|Om dagen|Om natten;Når du sover|Det er lyst udenfor.|☀️',
'1|Hvad kan du se på himlen om natten?|Månen og stjernerne|Solen og en regnbue;Kun blå himmel|Det er mørkt, og der er små lys.|🌙',
'1|Hvad gør de fleste mennesker om natten?|Sover|Spiser frokost;Går i skole|Man ligger i sin seng.|😴',
'1|Hvor står solen op?|I øst|I vest;I syd|Det er den vej, hvor morgenen kommer fra.|🌅',
'1|Hvor går solen ned?|I vest|I øst;I nord|Det er modsat, hvor den står op.|🌇',
'1|Hvad lyser om natten på himlen?|Stjernerne|Regnbuen;Solen;En sort sky|De er små og blinker.|⭐',
'1|Hvilket dyr er vågent om natten?|Uglen|Hønen;Koen|Den har store øjne.|🦉',
'1|Hvornår spiser du morgenmad?|Om morgenen|Om natten;Om aftenen|Når du lige er stået op.|🥣',
'1|Hvad bruger du til at se i mørke?|En lommelygte|En ske;En bold;En stor kikkert|Den lyser, når du tænder den.|🔦',
'2|Hvad kalder man dagen og natten tilsammen?|Et døgn|En uge;En time|Det er fireogtyve timer.|⏰',
'2|Hvor får månen sit lys fra?|Fra Solen|Fra Jorden;Fra en lampe;Fra en stor ild inde i den|Den kaster sollyset tilbage.|🌕',
'2|Hvad er solen?|En stjerne|En planet;En sten;En stor lampe|Den er meget varm og langt væk.|☀️']);
const dagUD=UD('dagUD',[
['dag','Tre af dem hører til dagen.',['☀️ solen','🏫 en skole','🍽️ en frokost','🌈 en regnbue'],'Hvad hører ikke til dagen?'],
['nat','Tre af dem hører til natten.',['🌙 månen','⭐ en stjerne','🛏️ en seng','🦉 en ugle'],'Hvad hører ikke til natten?']],'Hvad passer ikke ind?');
const dagForsogB=BK('dagForsogB',[
'1|Gæt først. Du tænder en lommelygte og holder en bold foran. Hvad ser du på væggen?|En skygge|En regnbue;En stjerne|Bolden stopper lyset.|🔦',
'1|Du går ud en stjerneklar aften med en voksen. Hvad ser du?|Små lys på himlen|Solen;En regnbue;Store lyn på marken|Der er mange af dem.|🌌',
'1|Gæt først. Du tænder en lampe i et mørkt rum. Hvad sker der?|Der bliver lyst|Der bliver mørkere;Det bliver koldt|Lampen sender lys ud.|💡',
'1|Du kigger op på månen. Hvilken form kan den have?|Rund eller en tynd bue|Firkantet som en kasse;Trekantet som en pyramide|Den ser forskellig ud fra nat til nat.|🌙',
'1|Gæt først. Du står med ansigtet mod solen. Hvad kan du se på jorden bag dig?|Din skygge|En regnbue;En sky|Du står i vejen for lyset.|🧍',
'1|Du tegner solen om morgenen og midt på dagen. Hvad er forskellen?|Den står højere midt på dagen|Den er blå midt på dagen;Den er væk midt på dagen|Solen står op, og så kravler den op ad himlen.|🎨',
'2|Gæt først. Du laver en skygge med din hånd og flytter lommelygten tættere på. Hvad sker der?|Skyggen bliver større|Skyggen forsvinder;Skyggen bliver mindre|Mere lys bliver stoppet.|🖐️',
'2|Du tæller timer lys en vinterdag og en sommerdag. Hvornår er der flest?|Om sommeren|Om vinteren;Det er ens|Solen er oppe længere.|⏱️']);
const gaadeD=BK('gaadeD',[
'1|Jeg skinner om dagen og er varm. Hvem er jeg?|Solen|Månen;Stjernen|Jeg er gul.|☀️',
'1|Jeg lyser om natten og er rund eller en bue. Hvem er jeg?|Månen|Solen;En sky|Jeg skifter form.|🌙',
'1|Vi er små lys, der blinker om natten. Hvem er vi?|Stjernerne|Skyerne;Fuglene;Lommelygterne|Vi er langt væk.|⭐',
'1|Jeg står i dit værelse, og du ligger i mig om natten. Hvem er jeg?|En seng|En stol;En lampe|Jeg har en pude og en dyne.|🛏️',
'1|Jeg er vågen om natten og siger uhu. Hvem er jeg?|Uglen|Hønen;Koen|Jeg har store øjne.|🦉',
'1|Jeg følger efter dig, når solen skinner. Hvem er jeg?|Din skygge|Din ven;Din mor;Din storebror|Jeg følger dig overalt.|🧍',
'2|Jeg viser, hvad klokken er. Jeg har visere. Hvem er jeg?|Uret|Linealen;Termometeret|Jeg tikker.|⏰',
'2|Jeg er dagens første måltid. Hvem er jeg?|Morgenmaden|Aftensmaden;Frokosten|Jeg kommer efter nattens søvn.|🥣']);
const jnD=JN('jnD',[
'1|Månen skinner om natten.|J|Se op på himlen, når det er mørkt.|🌙',
'1|Solen står op i vest.|N|Den står op i øst.|🌅',
'1|Man kan se stjerner om natten.|J|Hvis himlen er klar.|⭐',
'1|De fleste mennesker sover om dagen.|N|Det er om natten, vi sover.|😴',
'1|Solen er varm.|J|Tænk på en solrig dag.|☀️',
'1|Månen er en stjerne.|N|Månen er stor og rund og går rundt om Jorden.|🌕',
'2|Uglen er vågen om natten.|J|Dens øjne er store.|🦉',
'2|Et døgn er fireogtyve timer.|J|Dag og nat sammen.|⏰']);
/* ---- Avanceret ---- */
const skyggeA=BK('skyggeA',[
'3|Hvornår får du en skygge?|Når noget stopper lyset|Når det er helt mørkt;Når du bader;Når det regner|Du står i vejen for solen.|🧍',
'3|Hvornår er din skygge længst?|Om morgenen og om aftenen|Midt på dagen;Midt om natten;Når det er overskyet|Solen står lavt.|🌅',
'3|Hvornår er din skygge kortest?|Midt på dagen|Om morgenen;Om aftenen;Om natten;Lige efter solnedgang|Solen står højt.|☀️',
'3|Hvorfor kan man ikke se sin skygge om natten?|Der er ikke noget stærkt lys|Skyggen sover;Skyggen er blå;Man er for lille;Skyggen er gået hjem for natten|Skyggen kræver lys.|🌙',
'3|Hvad sker der med skyggen, hvis lyset kommer tættere på tingen?|Skyggen bliver større|Skyggen forsvinder;Skyggen bliver mindre;Skyggen bliver rød|Mere lys stoppes.|🔦',
'3|Hvilken vej peger skyggen, når solen er i øst?|Mod vest|Mod øst;Mod syd;Op i luften|Skyggen er altid på den modsatte side.|🧍',
'3|Hvad gør en skygge, når du løber?|Den løber med|Den bliver stående;Den forsvinder;Den flyver|Den følger din krop.|🏃',
'3|Hvilket materiale lader ikke lys komme igennem?|Træ|Klart glas;Klar plastik;Luft|Du kan ikke se igennem det.|🪵']);
const solA=BK('solA',[
'3|Hvad er solen?|En stjerne|En planet;En måne;En sky;En stor lampe|Den er meget varm og langt væk.|☀️',
'3|Hvorfor er det lyst om dagen?|Solen skinner på os|Månen skinner;Lamperne er tændt;Stjernerne er tændt|Vi drejer ind mod solen.|🌞',
'3|Hvorfor bliver det nat?|Jorden drejer, så vi vender væk fra solen|Solen slukker;Månen dækker solen;Skyerne er sorte;Månen kommer ind foran Solen og lukker den|Jorden drejer en gang rundt på et døgn.|🌍',
'3|Hvor lang tid tager det for Jorden at dreje en gang rundt?|Et døgn|En time;En måned;Et år|Dag og nat.|🌍',
'3|Hvad får vi fra solen?|Lys og varme|Mælk og ost;Vand og sne;Mad og drikke|Planterne bruger det.|☀️',
'3|Hvorfor må man ikke kigge direkte på solen?|Det skader øjnene|Den er for kold;Den er for lille;Den er blå|Den er meget kraftig.|🕶️',
'3|Hvad er skygge?|Et sted, hvor lyset ikke kommer hen|Et sted med meget lys;Et sted med varm vind;Et sted, hvor lyset er ekstra stærkt|Noget står i vejen.|🌳',
'3|Hvornår er solen højest på himlen?|Midt på dagen|Om morgenen;Om natten;Om aftenen;Lige efter solnedgang|Så er din skygge kortest.|☀️']);
const maaneA=BK('maaneA',[
'3|Hvad lyser månen med?|Sollys, der kastes tilbage|En stor lampe med strøm;Sit eget lys;En ild, der brænder|Den er ikke en lampe.|🌕',
'3|Hvor lang tid er månen om at gå rundt om Jorden?|Cirka en måned|Cirka et helt år;Cirka én time;Én dag|Derfor hedder det måned.|🌙',
'3|Hvorfor ser månen forskellig ud fra nat til nat?|Vi ser ikke altid lige meget af den lyse side|Den bliver større og mindre som en ballon;En stor sky spiser en bid af den hver nat;Den skifter farve fra nat til nat|Solen lyser kun på en del af den.|🌓',
'3|Hvad hedder månen, når den er helt rund?|Fuldmåne|Nymåne;Halvmåne;Stjerne|Den lyser meget.|🌕',
'3|Hvad finder man på månen?|Kratere og støv|Vand og planter;Fisk og dyr;Skove og floder|Den har huller og klipper.|🌑',
'3|Hvem har gået på månen?|Astronauter|Dyr;Børn;Politi;Skoleelever|De tog til månen med en raket.|👨‍🚀',
'3|Hvad hedder de små lys på himlen om natten?|Stjerner|Lommelygter;Skyer;Fugle|De er solens fjerne slægtninge.|⭐',
'3|Hvilket lys er stærkest?|Solen|Månen;En stjerne;En lommelygte|Den gør det lyst om dagen.|☀️']);
const dagForsogA=BK('dagForsogA',[
'3|Du tegner din skygge med kridt kl. 9 og kl. 12. Hvad ser du?|Skyggen er kortere kl. 12|Skyggen er længere kl. 12;Den er helt ens;Den er væk|Solen er højest midt på dagen.|🖍️',
'3|Gæt først. Du holder en bold foran en lommelygte. Hvilken form har skyggen?|Rund|Firkantet;Trekantet;Stjerneformet|Skyggen har samme form som tingen.|🔦',
'3|Du holder en lampe tæt på og langt væk fra en bamse. Hvornår er skyggen størst?|Når lampen er tæt på|Når lampen er langt væk;Det er ens;Den er altid væk|Tæt lys gør skyggen stor.|🧸',
'3|Du måler skyggen af en pind hver time. Hvad skal du bruge?|En lineal|En vægt;Et termometer;Et kompas|Du måler, hvor lang den er.|📏',
'3|Gæt først. Du kigger på månen i fire nætter. Hvad ser du?|Den ændrer form|Den er altid ens;Den er blå;Den er væk|Den går gennem faser.|🌙',
'3|Du spørger fem venner, hvornår de går i seng. Hvad kan du gøre med svarene?|Tælle og tegne|Glemme dem;Smide dem ud;Gemme dem i en skuffe|Du kan lave et diagram.|📊',
'3|Gæt først. Du lyser på en globus med en lommelygte i et mørkt rum. Hvad ligner det?|Dag på den ene side og nat på den anden|Dag på hele Jorden på én gang;Nat på hele Jorden på én gang;Regn på den ene side og sne på den anden|Lyset rammer kun halvdelen.|🌍',
'3|Du skriver ned, hvornår solen står op og går ned i en uge. Hvad kalder man det?|At observere|At gætte tal;At synge;At male|Du undersøger naturen.|📝']);
const gaadeA8=BK('gaadeA8',[
'3|Jeg er en stjerne, jeg giver lys og varme, og jeg er langt væk. Hvem er jeg?|Solen|Månen;Jorden;Mars|Jorden går rundt om mig.|☀️',
'3|Jeg lyser ikke selv, men reflekterer sollys. Jeg går rundt om Jorden. Hvem er jeg?|Månen|Solen;En stjerne;En planet|Jeg ser forskellig ud fra nat til nat.|🌙',
'3|Jeg opstår, når noget stopper lyset. Hvem er jeg?|En skygge|Et lys;En sky;En tåge|Du kan se mig på jorden i solskin.|🧍',
'3|Jeg er fireogtyve timer lang. Hvem er jeg?|Et døgn|En time;En uge;En måned|Dag og nat.|⏰',
'3|Jeg drejer en gang rundt hver dag og gør dag og nat. Hvem er jeg?|Jorden|Månen;Solen;Mars;Regnbuen|Du bor på mig.|🌍',
'3|Vi er mange og blinker, men er meget langt væk. Hvem er vi?|Stjernerne|Lamperne;Skyerne;Planeterne|Vi er andre sole.|⭐']);
const jnA8=JN('jnA8',[
'3|Solen er en stjerne.|J|Den er den stjerne, der er os nærmest.|☀️',
'3|Månen lyser selv.|N|Den kaster solens lys tilbage.|🌙',
'3|Skyggen er længst midt på dagen.|N|Solen står højt.|🧍',
'3|Det bliver nat, fordi Jorden drejer.|J|Vi vender væk fra solen.|🌍',
'3|Man kan se sin skygge i mørke.|N|Skyggen kræver lys.|🌙',
'3|Månen går rundt om Jorden.|J|Cirka en gang om måneden.|🌕',
'3|Astronauter har gået på månen.|J|De tog derop i en raket.|👨‍🚀',
'3|Stjernerne er tæt på Jorden.|N|De er meget, meget langt væk.|⭐']);
side2(null,'h1','Opdag: Dag og nat','Solen og skyggen','njord',[[dagW,1,2,5],[dagBK,1,2,4],[dagGR,1,2,4]],[[solA,3,3,5],[skyggeA,3,3,4],[jnA8,3,3,4]]);
side2('n0_dt','h2','Lær ordene: Sol, måne og stjerner','Solen, månen og stjernerne','njord',[[dagBK,1,2,5],[dagUD,1,2,4],[dagW,1,2,4]],[[solA,3,3,5],[maaneA,3,3,4],[gaadeA8,3,3,4]]);
side2(null,'h3','Dag eller nat?','Dag og nat','njord',[[dagGR,1,2,5],[dagBK,1,2,4],[dagUD,1,2,4]],[[solA,3,3,5],[skyggeA,3,3,4],[maaneA,3,3,4]]);
side2(null,'h4','Sortér: Sol og måne','Sortér: Lys og skygge','njord',[[dagUD,1,2,5],[dagGR,1,2,4],[dagBK,1,2,4]],[[skyggeA,3,3,5],[solA,3,3,4],[jnA8,3,3,4]]);
side2(null,'h5','Undersøg som en forsker: Skygger','Undersøg som en forsker: Skygger og lys','njord',[[dagForsogB,1,2,6],[dagBK,1,2,4],[dagGR,1,2,3]],[[dagForsogA,3,3,6],[skyggeA,3,3,4],[solA,3,3,4]]);
side2(null,'h6','Øv mere: Dag og nat','Øv mere: Månen','njord',[[dagW,1,2,5],[dagGR,1,2,4],[dagBK,1,2,4]],[[maaneA,3,3,5],[solA,3,3,4],[skyggeA,3,3,4]]);
side2(null,'h7','Hav det sjovt: Gåder om himlen','Hav det sjovt: Gåder og sandt eller falsk','njord',[[gaadeD,1,2,5],[jnD,1,2,5],[dagUD,1,2,3]],[[gaadeA8,3,3,5],[jnA8,3,3,5],[maaneA,3,3,3]]);
side2(null,'h8','Tegn og fortæl: Dag og nat','Tegn og fortæl: Dag og nat','njord',[sk(7),[dagBK,1,2,3],[dagGR,1,2,3],[jnD,1,2,3],[dagUD,1,2,3]],[sk(7),[solA,3,3,4],[maaneA,3,3,4],[jnA8,3,3,3]]);
/* ===== Del 9: Flyde, synke, magneter, lys og lyd (Basis) · Skubbe, trække, lyde og bevægelse (Avanceret) ===== */
const flydW=W(NG.flyd),magnetW=W(NG.magnet);
const flydGR=GR('flydGR',w=>`Flyder eller synker ${w} i vand?`,[
['Flyder','Det er let og har luft i sig, eller det er lavet af træ.',['🪵 en træklods','🦆 en badeand','🍎 et æble','🏐 en bold','🍁 et blad','🛶 en lille båd']],
['Synker','Det er tungt for sin størrelse, og det er tit af sten eller metal.',['🪨 en sten','🪙 en mønt','🔑 en nøgle','✂️ en saks','🔩 en skrue','⚓ et anker']]]);
const magnetGR=GR('magnetGR',w=>`Hænger ${w} fast på en magnet?`,[
['Ja','Tænk på ting af jern og stål, fx søm.',['🔩 en skrue','📎 en papirclips','🔧 en skruenøgle','🍳 en jernpande','🧷 en sikkerhedsnål']],
['Nej','Tænk på ting af træ, plastik, papir eller glas.',['✏️ en blyant','🧸 en bamse','📄 et papir','🪟 en rude','🪥 en tandbørste','🍁 et blad']]]);
const stofBK=BK('stofBK',[
'1|Hvad gør en magnet?|Trækker i ting af jern|Trækker i alt;Trækker i glas og træ;Skubber til alle ting|Den kan tage søm op fra bordet.|🧲',
'1|Hvad kan en magnet tage op?|En papirclips|En blyant;Et stykke papir|Tænk på noget lille af stål.|📎',
'1|Hvad bruger du til at se i mørke?|En lommelygte|Et stort spejl;En blyant|Den giver lys, når du tænder.|🔦',
'1|Hvad bruger du ørerne til?|At høre lyde|At se farver;At lugte|Du hører med dem.|👂',
'1|Hvad bruger du til at lave en kraftig lyd?|En trompet|En pude;En bamse;Et stykke tøj|Du blæser i den.|🎺',
'1|Hvilken lyd er kraftigst?|En brandbil|En mus;En hvisken;En slumrende kat|Den bruger sirenen.|🚒',
'1|Hvad sker der, når du slår på en tromme?|Det siger bum|Det bliver mørkt;Det bliver koldt|Du hører en lyd.|🥁',
'1|Hvad skal du gøre, hvis du vil have lys i et mørkt rum?|Tænde en lampe|Slukke lyset;Lukke øjnene|Der skal være lys i rummet.|💡',
'2|Hvad sker der med en træklods i vand?|Den flyder|Den synker;Den forsvinder|Træ er let.|🪵',
'2|Hvad sker der med en sten i vand?|Den synker|Den flyder;Den smelter|Den er tung.|🪨',
'2|Hvad kan en magnet trække på afstand?|Et søm|En fjer;Et stykke papir|Den virker, selv uden at røre.|🧲',
'2|Hvad laver lyden i en guitar?|Strengene dirrer|Skyerne svæver;Træet bliver varmt|Du plukker i dem.|🎸']);
const lysBK=BK('lysBK',[
'1|Hvad skal du gøre, hvis du vil have lys i et mørkt rum?|Tænde en lampe|Slukke lyset;Lukke øjnene|Der skal være lys i rummet.|💡',
'1|Hvad giver lys om dagen?|Solen|En sten;Et træ;En bold|Den er varm og står på himlen.|☀️',
'1|Hvad bruger du til at lave en kraftig lyd?|En trompet|En pude;En bamse;Et stykke tøj|Du blæser i den.|🎺',
'1|Hvad sker der, når du slår på en tromme?|Det siger bum|Det bliver mørkt;Det bliver koldt|Du hører en lyd.|🥁',
'1|Du holder hånden foran en lommelygte. Hvad ser du på væggen?|En skygge|En regnbue;En stjerne|Hånden stopper lyset.|🖐️',
'2|Hvad laver lyden i en guitar?|Strengene dirrer|Skyerne svæver;Træet bliver varmt|Du plukker i dem.|🎸',
'2|Hvad ser du først, når det er tordenvejr?|Lynet|Braget;Regnbuen|Lys er hurtigere end lyd.|⚡',
'2|En brandbil kører langt væk. Hvad sker der med lyden?|Den bliver svagere|Den bliver højere;Den bliver til lys|Tænk på en ven, der råber langt væk.|🚒',
'2|Hvilken ting giver selv lys?|Et stearinlys|En sten;En bog;En kold ske|Der er en flamme.|🕯️',
'2|Hvad sker der med skindet, når du slår på en tromme?|Det ryster|Det smelter;Det bliver koldt|Læg hånden på det, og mærk efter.|🥁',
'2|Hvilken lyd er stille?|En hvisken|En brandbil;En trompet;Et kæmpe tordenbrag|Du skal tæt på for at høre den.|🤫']);
const stofForsogB=BK('stofForsogB',[
'1|Gæt først. Du lægger en kork og en sten i en balje vand. Hvad sker der?|Korken flyder, og stenen synker|Korken synker, og stenen flyder;Begge flyder;Begge synker|Den ene er let, den anden er tung.|🪣',
'1|Du holder en magnet ind mod en papirclips. Hvad sker der?|Clipsen hænger fast|Clipsen bliver rød;Clipsen flyver væk|Magneten trækker i den.|🧲',
'1|Gæt først. Du lægger en nøgle og en badeand i vand. Hvad sker der?|Nøglen synker, og badeanden flyder|Nøglen flyder, og badeanden synker;Begge flyder;Begge synker|Metal er tungt.|🔑',
'1|Du holder magneten ind mod en blyant. Hvad sker der?|Ingenting|Blyanten hænger fast;Blyanten flyver|Blyanten er af træ.|✏️',
'1|Gæt først. Du tænder en lommelygte og holder hånden foran. Hvad ser du?|En skygge|En regnbue;En stjerne|Hånden stopper lyset.|🔦',
'1|Du slår på en tromme med en pind. Hvad hører du?|En lyd|Intet;En duft|Trommen dirrer.|🥁',
'2|Gæt først. Du lægger en tom plastikflaske med låg og en fyldt flaske i vand. Hvilken flyder?|Den tomme|Den fyldte;Begge|Tænk på, hvad der er inde i flasken.|💧',
'2|Du trækker en magnet hen over sand med små jernstykker. Hvad sker der?|Jernstykkerne følger magneten|Sandet følger med magneten rundt;Der sker slet ingenting;Sandet bliver blåt|Magneten trækker i jern.|🧲',
'2|Gæt først. Du lægger din finger let på halsen, mens du synger. Hvad mærker du?|Noget dirrer|Noget bliver koldt;Noget bliver rødt|Lyd er noget, der dirrer.|🎤',
'2|Du lukker øjnene, og en voksen larmer. Hvad kan du gætte?|Hvad lyden er|Hvilken farve den har;Hvad den smager|Brug ørerne.|👂']);
const gaadeF=BK('gaadeF',[
'1|Jeg trækker i søm og ting af jern. Hvem er jeg?|En magnet|En sten;En bold;En badeand|Jeg har to ender.|🧲',
'1|Jeg lyser, når du tænder mig. Du bruger mig i mørke. Hvem er jeg?|En lommelygte|En ske;En blyant;Et par vanter|Jeg har batterier.|🔦',
'1|Jeg flyder, siger rap og er gul. Hvem er jeg?|En badeand|En sten;En nøgle|Jeg bor i badekarret.|🦆',
'1|Jeg er tung og grå og synker i vand. Hvem er jeg?|En sten|En fjer;En badeand|Jeg ligger på stranden.|🪨',
'1|Jeg laver lyd, når du slår på mig. Hvem er jeg?|En tromme|En pude;En bamse;Et viskestykke|Jeg siger bum.|🥁',
'1|Jeg er rund og hopper og flyder i vand. Hvem er jeg?|En bold|En sten;En mønt;En nøgle|Du sparker til mig.|⚽',
'2|Jeg er lavet af metal og synker. Du låser med mig. Hvem er jeg?|En nøgle|En bold;En fjer;En ballon|Jeg passer i en lås.|🔑',
'2|Jeg gør lys til en skygge. Hvem er jeg?|En ting, der står i vejen|En lampe, der er tændt;En stjerne på himlen|Lyset kan ikke komme igennem.|🧍']);
const jnF=JN('jnF',[
'1|En sten flyder.|N|Tænk på, hvad der sker, når du kaster en sten i søen.|🪨',
'1|En kork flyder.|J|Den er let.|🍾',
'1|En magnet trækker i en papirclips.|J|Clipsen er lavet af stål.|🧲',
'1|En magnet trækker i et stykke papir.|N|Papir er ikke af jern.|📄',
'1|Man kan høre med ørerne.|J|De sidder på hovedet.|👂',
'1|En lommelygte giver lys.|J|Du tænder den i mørke.|🔦',
'2|En tom flaske flyder.|J|Der er luft i den.|🍼',
'2|En mønt flyder.|N|Den er tung og af metal.|🪙']);
/* ---- Avanceret ---- */
const skubGR=GR('skubGR',w=>`Skubber eller trækker man, når man ${w}?`,[
['Skubber','Du presser væk fra dig.',['🚪 åbner en dør væk fra sig','🛒 kører med en indkøbsvogn foran sig','👶 går med en barnevogn foran sig','🛎️ ringer på en dørklokke']],
['Trækker','Du hiver hen mod dig.',['🗄️ åbner en skuffe','🛷 har en kælk i snor efter sig','🌱 hiver ukrudt op af jorden','🎣 hiver en fisk op af vandet']]]);
const bevaegA=BK('bevaegA',[
'3|Hvad får en bold til at rulle?|Et skub|At den ligger stille;Et kys;Et lys|Man skal sparke til den.|⚽',
'3|Hvad gør en bold, hvis du skubber hårdere?|Den ruller længere og hurtigere|Den ruller kortere og langsommere;Den bliver tungere;Den bliver flad og stille|Mere kraft giver mere fart.|⚽',
'3|Hvad sker der med en cykel, hvis du holder op med at træde?|Den sagtner farten|Den kører hurtigere;Den flyver;Den bliver rød|Gnidning bremser.|🚲',
'3|Hvorfor glider en kælk godt på sne?|Der er lidt gnidning|Der er meget gnidning;Den er tung;Den er rød|Sneen er glat.|🛷',
'3|Hvad sker der, når du slipper en bold?|Den falder mod jorden|Den flyver op;Den bliver siddende i luften;Den bliver væk|Jorden trækker i den.|🏀',
'3|Hvad kalder man kraften, der trækker ting mod jorden?|Tyngdekraften|Magnetkraften;Vindkraften;Musklerne|Du kan mærke den, når du hopper.|🌍',
'3|Hvad er hurtigst?|En gepard|En skildpadde;En snegl;En ko|Den løber hurtigere end en bil i byen.|🐆',
'3|Hvad hjælper med at flytte en tung kasse?|Hjul|En fjer;Et papir;En sky|Rullende ting kræver mindre kraft.|📦']);
const lydA=BK('lydA',[
'3|Hvad er lyd?|Små svingninger i luften|Små lysglimt på himlen;Vand, der drypper;Varme fra solen|Du kan mærke dem på halsen, når du taler.|🔊',
'3|Hvad sker der med en guitarstreng, når den lyder?|Den dirrer|Den står stille;Den smelter;Den bliver blå|Du kan se det, hvis du kigger tæt.|🎸',
'3|Hvad er det modsatte af en kraftig lyd?|En svag lyd|En rund lyd;En varm lyd;En sød lyd|Tænk på, når du hvisker.|🤫',
'3|Hvad kalder man en lav og brummende lyd?|Dyb|Skarp;Tynd;Høj|Tænk på en tromme.|🥁',
'3|Hvad er hurtigst: lyd eller lys?|Lys|Lyd;De er lige hurtige;Ingen af dem|Man ser lynet, før man hører tordenen.|⚡',
'3|Hvad laver en trommestik?|Får trommen til at dirre|Gør trommen blød og varm;Gør trommen kold;Gør trommen stille|Du slår på den.|🥁',
'3|Hvad sker der med lyden, hvis du holder for ørerne?|Lyden bliver svagere|Lyden bliver højere;Lyden forsvinder helt;Lyden bliver rød|Du lukker for lydens vej.|🙉',
'3|Hvilket dyr laver høje lyde, som vi næsten ikke kan høre?|Flagermusen|Regnormen;Guldfisken;Sneglen|Den bruger lyd til at finde vej om natten.|🦇']);
const stofA=BK('stofA',[
'3|Hvorfor flyder en stor plastikbold?|Den har luft inde i sig|Den er meget tung;Den er rød;Den er fyldt med sand|Luft er let.|🏐',
'3|Hvorfor synker en mønt?|Den er tung for sin størrelse|Den har meget luft inde i sig;Den er lavet af træ;Den er meget let|Den er lavet af metal.|🪙',
'3|Hvad sker der med en lerkugle, der bliver lavet til en båd?|Den kan komme til at flyde|Den bliver til en hård sten;Den synker hver eneste gang;Den bliver større|Formen kan holde luft nede i båden.|🛶',
'3|Hvad slags ting trækker en magnet i?|Ting af jern|Ting af træ;Ting af plastik;Ting af glas|Du finder jern i søm.|🧲',
'3|Hvor er en magnet stærkest?|I enderne|På midten;På bagsiden;I hele luften|Prøv at lægge papirclips på den.|🧲',
'3|Hvad kan en magnet trække igennem?|Papir|Intet;Tykt jern;En stor sten|Papir er tyndt.|🧲',
'3|Hvad hedder de to ender på en magnet?|Poler|Hjørner;Ben;Hoveder|Nordpol og sydpol.|🧲',
'3|Hvad sker der, hvis du holder to magneter med de samme poler mod hinanden?|De skubber hinanden væk|De hænger fast i hinanden;De bliver røde og varme;De smelter sammen til én|Ens poler frastøder.|🧲']);
const stofForsogA=BK('stofForsogA',[
'3|Gæt først. Du lægger en lille klump ler og en lerbåd i vand. Hvad sker der?|Lerbåden flyder, og klumpen synker|Lerbåden synker, og klumpen flyder;Begge flyder;Begge synker|Formen betyder noget.|🛶',
'3|Du holder en magnet over en blanding af sand og jernspåner. Hvad sker der?|Jernspånerne hænger fast|Sandet hænger fast;Alt hænger fast;Sandet hopper op i luften|Magneten trækker kun i jern.|🧲',
'3|Du banker med en blyant på bordet og på en pude. Hvor er lyden kraftigst?|På bordet|På puden;Det er ens|Hårde ting giver mere lyd.|✏️',
'3|Gæt først. Du skubber en bil på bordet og på et tæppe. Hvor kører den længst?|På bordet|På tæppet;Det er ens|Tæppet bremser med gnidning.|🚗',
'3|Du holder en lommelygte bag et stykke karton og bag et stykke klart plastik. Hvor kommer lys igennem?|Gennem det klare plastik|Gennem det tykke karton;Gennem dem begge to;Gennem ingen af dem|Man kan se igennem klart plastik.|🔦',
'3|Gæt først. Du stiller en skål vand på en højttaler, der spiller. Hvad ser du?|Vandet dirrer|Vandet fryser;Vandet koger;Vandet bliver blåt|Lyd er svingninger.|🔊',
'3|Du måler, hvor langt en bold ruller efter et lille og et stort skub. Hvad skal være ens?|Bolden og underlaget|Hvem der kigger på;Hvilken dag det er;Farven på bolden|Kun skubbet skal være forskelligt.|⚽',
'3|Du tæller, hvor mange papirclips en magnet kan løfte. Hvad kalder man det?|At måle styrken|At gætte farven;At male;At tælle penge|Du undersøger, hvor stærk den er.|🧲']);
const gaadeA9=BK('gaadeA9',[
'3|Jeg trækker ting af jern til mig, uden at røre dem. Hvem er jeg?|En magnet|En sten;En fjer;En gummibold|Jeg har en nordpol og en sydpol.|🧲',
'3|Jeg opstår, når noget dirrer, og jeg bevæger mig gennem luften. Hvem er jeg?|Lyd|Lys;Varme;Kulde|Du hører mig.|🔊',
'3|Jeg bremser dine ting, når de glider. Hvem er jeg?|Gnidning|Tyngdekraft;Lys;Solskin|Jeg er stor på gummi og lille på is.|🛼',
'3|Jeg trækker alt mod jorden. Hvem er jeg?|Tyngdekraften|Magnetkraften;Vinden;Solen|Jeg gør, at ting falder ned.|🌍',
'3|Jeg sidder i et skab og åbnes ved at trække. Hvem er jeg?|En skuffe|En sten;En sky;Et vindue|Du hiver i håndtaget.|🗄️',
'3|Jeg er lavet af gummi og fyldt med luft. Jeg flyder på vand. Hvem er jeg?|En ballon|En glaskugle;En mønt;En nøgle|Du puster mig op til en fødselsdag.|🎈']);
const jnA9=JN('jnA9',[
'3|Man skubber, når man trykker væk fra sig.|J|Tænk på en indkøbsvogn.|🛒',
'3|En magnet trækker i alle ting.|N|Den trækker kun i ting af jern og stål.|🧲',
'3|Lyd kan gå gennem luft.|J|Du hører din ven, selv om der er luft imellem.|🔊',
'3|En stor båd af stål kan flyde.|J|Den har luft inde i sig.|🚢',
'3|Tyngdekraften trækker ting opad.|N|Når du slipper en bold, falder den.|🌍',
'3|En bold ruller længere på et glat gulv end på græs.|J|Græs bremser mere.|⚽',
'3|Man kan høre lyd i et lufttomt rum.|N|Lyd skal have noget at gå igennem.|🔇',
'3|Lyd kommer fra noget, der dirrer.|J|Tænk på en guitarstreng.|🎸']);
side2('n0_fs','i1','Opdag: Flyder eller synker?','Flyder eller synker?','nstof',[[flydW,1,2,5],[flydGR,1,2,4],[stofBK,1,2,4]],[[stofA,3,3,5],[skubGR,3,3,4],[jnA9,3,3,4]]);
side2(null,'i2','Lær ordene: Magneter','Magneter og kræfter','nstof',[[magnetW,1,2,5],[magnetGR,1,2,4],[stofBK,1,2,4]],[[stofA,3,3,5],[gaadeA9,3,3,4],[bevaegA,3,3,4]]);
side2(null,'i3','Flyd og synk','Skubbe og trække','nstof',[[flydGR,1,2,5],[flydW,1,2,4],[stofBK,1,2,4]],[[skubGR,3,3,5],[bevaegA,3,3,4],[jnA9,3,3,4]]);
side2(null,'i4','Sortér: Magnet eller ej?','Sortér: Skub eller træk?','nstof',[[magnetGR,1,2,5],[flydGR,1,2,4],[magnetW,1,2,4]],[[skubGR,3,3,5],[stofA,3,3,4],[bevaegA,3,3,4]]);
side2(null,'i5','Undersøg som en forsker: Flyd, synk og magnet','Undersøg som en forsker: Kræfter og lyd','nstof',[[stofForsogB,1,2,6],[flydGR,1,2,4],[magnetGR,1,2,3]],[[stofForsogA,3,3,6],[bevaegA,3,3,4],[lydA,3,3,4]]);
side2('n0_lt','i6','Lys og lyd','Lyde','nstof',[[lysBK,1,2,8],[W(NG.lysLyd),1,2,5]],[[lydA,3,3,5],[bevaegA,3,3,4],[stofA,3,3,4]]);
side2(null,'i7','Hav det sjovt: Magnetgåder','Hav det sjovt: Gåder og sandt eller falsk','nstof',[[gaadeF,1,2,5],[jnF,1,2,5],[magnetGR,1,2,3]],[[gaadeA9,3,3,5],[jnA9,3,3,5],[skubGR,3,3,3]]);
side2(null,'i8','Tegn og fortæl: Flyder eller synker?','Tegn og fortæl: Flyder eller synker?','nstof',[sk(8),[flydGR,1,2,3],[magnetGR,1,2,3],[jnF,1,2,3],[stofBK,1,2,3]],[sk(8),[stofA,3,3,4],[lydA,3,3,4],[jnA9,3,3,3]]);
/* ===== Del 10: Materialer og affald (Basis) · Materialers egenskaber og genbrug (Avanceret) ===== */
const materialeW=W(NG.materiale),affaldW=W(NG.affald);
const matGR=GR('matGR',w=>`Hvad er ${w} oftest lavet af?`,[
['Træ','Det kan være brunt og få splinter.',['🪑 en spisebordsstol','✏️ en blyant','🥢 spisepinde','🪵 en brændeklods']],
['Metal','Det er hårdt, koldt og kan skinne.',['🥄 en ske','🔑 en nøgle','📎 en papirclips','🔩 en skrue']],
['Plastik','Det er let og kan have mange farver.',['🪥 en tandbørste','🖊️ en kuglepen','🛟 en badering','🧴 en shampooflaske']],
['Glas','Det er hårdt og glat, og det går i skår, hvis det falder.',['🪟 en rude','🪞 et spejl','🍾 en vinflaske']],
['Papir','Det er tyndt og kan rives i stykker.',['📰 en avis','📖 en bog','✉️ en kuvert','🎁 indpakning til en gave']],
['Stof','Det er blødt og bøjeligt.',['👕 en T-shirt','🧦 en sok','🧣 et tørklæde','🧤 en vante']]]);
const matUD=UD('matUD',[
['træ','Tre af dem er lavet af træ.',['🪑 en stol','✏️ en blyant','🥢 spisepinde','🪵 en brændeklods']],
['metal','Tre af dem er lavet af metal.',['🥄 en ske','🔑 en nøgle','📎 en papirclips','🔩 en skrue']],
['plastik','Tre af dem er lavet af plastik.',['🪥 en tandbørste','🛟 en badering','🖊️ en kuglepen','🧴 en shampooflaske']],
['glas','Tre af dem er lavet af glas.',['🪟 et vindue','🫙 et syltetøjsglas','🪞 et spejl','🍷 et glas']]],'Hvilken ting er lavet af noget andet end de andre?');
const egenskabBK=BK('egenskabBK',[
'1|Er en sten hård eller blød?|Hård|Blød|Tryk på den med fingeren.|🪨',
'1|Er en bamse hård eller blød?|Blød|Hård|Du kan lide at kramme den.|🧸',
'1|Er en pude hård eller blød?|Blød|Hård|Du lægger hovedet på den.|🛏️',
'1|Er et vindue hårdt eller blødt?|Hårdt|Blødt|Det er lavet af glas.|🪟',
'1|Kan man se igennem et vindue?|Ja|Nej|Tænk på, hvad du kigger ud igennem.|🪟',
'1|Kan man se igennem en træklods?|Nej|Ja|Tænk på træ.|🪵',
'1|Er en gummiand blød eller hård?|Blød|Hård|Du kan klemme den.|🦆',
'1|Er en ske hård eller blød?|Hård|Blød|Den er lavet af metal.|🥄',
'2|Hvad kan man bøje?|En elastik|En sten;En mursten;En tallerken|Den er blød og bøjelig.|',
'2|Hvad suger vand og bliver blødt?|Papir|Metal;Glas|Vandet siver ind i det.|💧',
'2|Hvad kan gå i stykker, hvis det falder?|Et glas|En bold;En bamse|Det er skrøbeligt.|🥛',
'2|Hvad er blødt og varmt om vinteren?|En uldtrøje|En sten;En ske;En gryde|Den er strikket af uld.|🧶']);
const affaldGR=GR('affaldGR',w=>`Hvor skal ${w} sorteres?`,[
['Madaffald','Det kan blive til jord og gødning.',['🍌 bananskræl','🍎 et æbleskrog','🥔 kartoffelskræl','☕ kaffegrums']],
['Papir','Det er tyndt, og det kan rives.',['📰 en avis','📄 en gammel tegning','✉️ en kuvert','🗞️ et reklameblad']],
['Plast','Det er let, og det kan være blødt eller hårdt.',['🧴 en shampooflaske','🧴 en tom flaske fra opvaskemiddel','🧴 en tom sæbeflaske']],
['Glas','Man kan se igennem det, og det er hårdt.',['🫙 et syltetøjsglas','🍾 en tom vinflaske','🍯 et honningglas']],
['Metal','Det er hårdt og kan være koldt.',['🥫 en konservesdåse','🥄 en gammel ske','🔩 en gammel skrue']]]);
const affaldBK=BK('affaldBK',[
'1|Hvor smider man skrald?|I skraldespanden|På gulvet i gangen;Ude i skoven|Det skal ikke ligge i naturen.|🗑️',
'1|Hvad skal man gøre med skrald i naturen?|Tage det med hjem|Lade det ligge;Kaste det i søen;Grave det ned|Dyr kan komme til skade.|🌲',
'1|Hvad skal man gøre med en tom flaske?|Aflevere den til genbrug|Smide den ude i skoven;Gemme den i sengen|Den kan blive til noget nyt.|🍾',
'1|Hvad kan man gøre med gammelt tøj, der er helt?|Give det videre|Smide det i havet;Brænde det|Andre kan bruge det.|👕',
'1|Hvad kan man bruge mange gange i stedet for en plasticpose?|En stofpose|En papirspose;En ny plasticpose|Man kan vaske den.|🛍️',
'1|Hvad skal man gøre med batterier?|Aflevere dem på genbrugspladsen|Smide dem i skoven;Putte dem i skraldespanden|De er farlige.|🔋',
'2|Hvad sker der med madaffald, der bliver sorteret?|Det bliver til gødning|Det bliver til plastik;Det bliver til glas|Det kan give nye planter jord.|🌱',
'2|Hvorfor sorterer vi skrald?|Så det kan blive til nye ting|Så det bliver meget tungt;Så det lugter grimt|Man bruger materialet igen.|♻️']);
const matForsogB=BK('matForsogB',[
'1|Gæt først. Du dypper en svamp i vand. Hvad sker der?|Den suger vandet|Den bliver rød;Den bliver hård|Svampen kan holde vand.|🧽',
'1|Du lægger en stor sten og en lille træklods i vand. Hvad sker der?|Stenen synker, og klodsen flyder|Stenen flyder, og klodsen synker;Begge flyder;Begge synker|Træ er let.|🪵',
'1|Gæt først. Du prøver at bøje en ske og en elastik. Hvilken er lettest at bøje?|Elastikken|Skeen;De er lige lette|Tænk på, hvad der er blødt og gummiagtigt.|🥄',
'1|Du slår på en træklods og på en metalske. Hvad hører du?|To forskellige lyde|To helt ens lyde;Slet ingen lyde|Materialerne er forskellige.|🥄',
'1|Gæt først. Du lægger et stykke papir og en plastikfolie i vand. Hvad sker der med papiret?|Det bliver blødt|Det bliver hårdt;Det bliver til sten|Papir suger vand.|📄',
'1|Du kigger igennem glas og igennem pap. Hvilket kan du se igennem?|Glasset|Pappet;Begge to|Man kan se, hvad der er bagved.|🔍',
'2|Du lader en banan ligge på bordet i mange dage. Hvad sker der?|Den bliver brun og blød|Den bliver hård som sten;Den bliver blå|Madaffald rådner.|🍌',
'2|Gæt først. Du holder en magnet over et søm og en træske. Hvad sker der?|Magneten trækker i sømmet|Magneten trækker i træskeen;Der sker ingenting|Sømmet er af jern.|🧲']);
const gaadeM=BK('gaadeM',[
'1|Jeg er hård og kold, og du spiser med mig. Jeg er af metal. Hvem er jeg?|En ske|En bamse;Et glas|Du tager mig i munden med suppen.|🥄',
'1|Du kan se igennem mig, og jeg kan gå i stykker. Hvem er jeg?|Et glas|En træklods;En pude|Du drikker af mig.|🥛',
'1|Jeg er blød og varm, og jeg har ærmer. Hvem er jeg?|En trøje|En sten;En ske;En flaske|Jeg er af stof.|🧥',
'1|Jeg er lavet af papir, og du læser i mig. Hvem er jeg?|En bog|En ske;En bold|Jeg har sider.|📖',
'1|Jeg er lavet af træ, og du skriver med mig. Hvem er jeg?|En blyant|En ske;En bold;En bog|Du spidser mig.|✏️',
'1|Jeg er en lille klods af plastik, og du kan bygge med mig. Hvem er jeg?|En legoklods|En sten;En mursten;En gaffel|Mange af mig kan blive til et tårn.|',
'2|Jeg er en dåse af metal, som kan blive til noget nyt. Hvem er jeg?|En sodavandsdåse|En vinflaske;En gammel bog;En sok|Jeg skal sorteres.|🥫',
'2|Jeg er madrester og bliver til jord. Hvem er jeg?|Madaffald|En avis;En dåse;En vinflaske|Jeg skal i den brune spand.|🍌']);
const jnM=JN('jnM',[
'1|En ske er ofte lavet af metal.|J|Den er hård og kold.|🥄',
'1|Man kan se igennem en mursten.|N|Den er af ler og hård.|🧱',
'1|En bamse er blød.|J|Du kan kramme den.|🧸',
'1|Plastik skal i papircontaineren.|N|Papir og plast er ikke det samme.|🧴',
'1|Man skal sortere affald.|J|Så kan det blive brugt igen.|♻️',
'1|Man må smide skrald i skoven.|N|Dyrene kan blive syge.|🌲',
'2|Glas skal i glascontaineren.|J|Glasflasker skal ikke i restaffald.|🍾',
'2|En træklods er blød som en pude.|N|Træ er hårdt.|🪵']);
/* ---- Avanceret ---- */
const egenskabA=GR('egenskabA',w=>`Hvilken egenskab har ${w}?`,[
['Hård','Tryk på den med fingeren. Den giver sig ikke.',['🪨 en sten','🔩 en skrue','🧱 en mursten','🍳 en jernpande']],
['Blød','Den kan trykkes sammen med fingeren.',['🧸 en bamse~Bøjelig','🛏️ en madras~Bøjelig','🧽 en svamp~Bøjelig','🧶 et nøgle garn~Bøjelig']],
['Gennemsigtig','Kig på det. Du kan se, hvad der er bagved.',['🪟 en rude~Hård','👓 et brilleglas~Hård','🔍 et forstørrelsesglas~Hård','🫙 et syltetøjsglas~Hård']],
['Bøjelig','Tag fat i begge ender. De kan nå hinanden, uden at noget går i stykker.',['🎀 et bånd~Blød','🧵 en sytråd~Blød','🪢 et reb~Blød','📄 et ark papir~Blød']]]);
const hvorforMat=BK('hvorforMat',[
'3|Hvorfor er vinduer lavet af glas?|Man kan se igennem det|Det er blødt;Det er varmt;Det er billigt at male|Man skal kunne kigge ud.|🪟',
'3|Hvorfor er en cykelhjelm hård udenpå?|Den beskytter hovedet|Den er lettere at male;Den kan flyde;Den skal være tung|Hovedet skal ikke slå mod asfalten.|🚴',
'3|Hvorfor er en pude blød?|Så man kan ligge godt|Så den kan flyde;Så den kan lyse;Så den er let at finde|Du lægger hovedet på den.|🛏️',
'3|Hvorfor er en regnjakke lavet af plastik?|Vand kan ikke komme igennem|Den lugter godt;Den er varm som en ovn;Den kan lyse i mørke|Den holder dig tør.|🧥',
'3|Hvorfor er en gryde lavet af metal?|Metal tåler varmen|Metal er blødt;Metal flyder;Metal kan ikke varmes|Gryden står på komfuret.|🍳',
'3|Hvorfor er en bog lavet af papir?|Man kan skrive og trykke på det|Det er hårdt som en sten;Det kan flyde på vandet;Det smager godt i en suppe|Siderne er tynde.|📖',
'3|Hvorfor er dækket på en cykel lavet af gummi?|Det giver et godt greb|Det er hårdt som glas;Det kan flyde på vand;Det gør cyklen tung|Det skal ikke glide på vejen.|🚲',
'3|Hvorfor har sko såler af gummi?|De giver godt greb|De er tunge;De lyser i mørke;De holder på vandet|Man må ikke skride.|👟']);
const genbrugA=BK('genbrugA',[
'3|Hvad kalder man det, at man bruger noget igen?|Genbrug|Skrald;Forurening;Madspild|Man sorterer, så det kan blive til nyt.|♻️',
'3|Hvad kan en gammel avis blive til?|Nyt papir|En ny dåse;En sten;Et glas|Det bliver blødt og lavet om.|📰',
'3|Hvad kan en plastikflaske blive til?|Ny plastik|Nye æbler;Nyt glas;Ny sne|Den smeltes og laves om.|🧴',
'3|Hvad kan en glasflaske blive til?|En ny glasflaske|En ny avis;En ny plastikpose;En ny træstol|Glas kan smeltes igen og igen.|🍾',
'3|Hvorfor skal man ikke smide plastik i havet?|Dyr kan spise det eller blive fanget|Det bliver til sand på bunden;Det gør vandet varmere;Det får fiskene til at vokse|Havdyr forveksler det med mad.|🐢',
'3|Hvad skal man gøre med madrester, man ikke kan spise?|Putte dem i madaffald|Smide dem i havet;Smide dem i skoven;Gemme dem i lommen|Det kan blive til biogas.|🍌',
'3|Hvad hedder det, når man bruger mindre og køber mindre?|At spare|At smide ud;At spilde;At brænde|Man tænker sig om, før man køber.|💡',
'3|Hvad kan man gøre for at passe på naturen?|Samle skrald op|Smide skrald;Tænde bål i skoven;Fælde alle træerne|Naturen skal være ren for dyrene.|🌍']);
const matForsogA=BK('matForsogA',[
'3|Du vil se, hvilket materiale der suger mest vand: papir, plastik eller stof. Hvad skal være ens?|Mængden af vand|Farven på tingene;Hvem der kigger på;Hvilken dag det er|Kun materialet skal være forskelligt.|💧',
'3|Gæt først. Du dypper en svamp, en træklods og en sten i vand og lader dem tørre. Hvad suger mest?|Svampen|Stenen;Træklodsen|Tænk på, hvad man vasker op med.|🧽',
'3|Du bøjer en pind, en tråd og en ske. Hvilken kan du bøje mest?|Tråden|Skeen;Pinden|Den er tynd og blød.|🧵',
'3|Gæt først. Du lægger metal, træ og plast i solen. Hvilken bliver varmest at røre ved?|Metallet|Træet;Plasten;De bliver lige varme|Metal leder varmen godt.|☀️',
'3|Du skriver, hvilke ting i klassen der er hårde og bløde. Hvad kalder man det?|At sortere|At gætte;At synge;At male|Du deler dem i to grupper.|📝',
'3|Du lægger en mønt og en træklods i en balje vand. Hvad sker der?|Mønten synker, og klodsen flyder|Mønten flyder, og klodsen synker;Begge flyder;Begge synker|Metal er tungt for sin størrelse. Træ er let for sin størrelse.|🪙',
'3|Gæt først. Du slår på en træklods og på en metalske. Hvad klinger mest?|Metalskeen|Træklodsen;Det er ens|Hårde, tætte ting klinger.|🔔',
'3|Du lader tre ting ligge ude i regnen i en uge. Hvad sker der med papiret?|Det bliver blødt og går i stykker|Det bliver hårdt som sten;Det bliver stærkere end før;Det bliver til plastik|Papir kan ikke tåle vand.|☔']);
const gaadeA10=BK('gaadeA10',[
'3|Jeg er hård og skinnende, og jeg hænger fast på en magnet. Jeg er af jern. Hvem er jeg?|En skrue|En træklods;En bamse;En plastikbold|Jeg sidder i planker.|🔩',
'3|Du kan se igennem mig, og jeg skal sorteres i glascontaineren. Hvem er jeg?|En glasflaske|En plastikflaske;En avis;En bananskræl|Jeg er hård og skrøbelig.|🍾',
'3|Jeg er blød, men jeg suger vand. Du bruger mig i køkkenet. Hvem er jeg?|En svamp|En sten;En ske;En mønt|Jeg har mange huller.|🧽',
'3|Når gamle ting bliver til noget nyt, hvad kalder man det?|Genbrug|Spild;Skrald;Støj|Det sker med papir, glas, metal og plast, når vi sorterer.|♻️',
'3|Jeg er lavet af træ, jeg er hård, og jeg bruges i skolen. Hvem er jeg?|En blyant|En svamp;En sok;En ballon|Jeg skal spidses.|✏️',
'3|Jeg er lavet af gummi og kan udvide mig, når jeg bliver pustet op. Hvem er jeg?|En ballon|En sten;En ske;En bog|Jeg kan flyve, hvis jeg har gas i.|🎈']);
const jnA10=JN('jnA10',[
'3|Glas er gennemsigtigt.|J|Man kan se igennem det.|🪟',
'3|Alle metaller er bløde.|N|Tænk på en skrue.|🔩',
'3|Gummi kan bøjes og trækkes ud.|J|Tænk på en elastik.|',
'3|Papir kan holde til regn uden at blive blødt.|N|Papir suger vand.|📄',
'3|Plastik er et naturligt materiale.|N|Plastik er lavet af mennesker.|🧴',
'3|Genbrug betyder, at man bruger noget igen.|J|Det kan blive til nyt.|♻️',
'3|Træ kommer fra træer.|J|Man fælder dem og saver dem ud.|🌳',
'3|Metal kan smeltes og bruges igen.|J|Det sker med dåser.|🥫']);
side2('n0_ma','j1','Opdag: Hvad er det lavet af?','Materialers egenskaber','nstof',[[materialeW,1,2,5],[matGR,1,2,4],[egenskabBK,1,2,4]],[[egenskabA,3,3,5],[hvorforMat,3,3,4],[jnA10,3,3,4]]);
side2(null,'j2','Lær ordene: Træ, metal og plastik','Hård, blød og gennemsigtig','nstof',[[matGR,1,2,5],[egenskabBK,1,2,4],[materialeW,1,2,4]],[[egenskabA,3,3,5],[gaadeA10,3,3,4],[hvorforMat,3,3,4]]);
side2(null,'j3','Hård eller blød?','Hvorfor det materiale?','nstof',[[egenskabBK,1,2,5],[matUD,1,2,4],[matGR,1,2,4]],[[hvorforMat,3,3,5],[egenskabA,3,3,4],[jnA10,3,3,4]]);
side2(null,'j4','Sortér: Af hvad er det lavet?','Sortér: Egenskaber','nstof',[[matUD,1,2,5],[matGR,1,2,4],[egenskabBK,1,2,4]],[[egenskabA,3,3,5],[hvorforMat,3,3,4],[gaadeA10,3,3,4]]);
side2(null,'j5','Undersøg som en forsker: Hvad suger vand?','Undersøg som en forsker: Materialer','nstof',[[matForsogB,1,2,6],[egenskabBK,1,2,4],[matGR,1,2,3]],[[matForsogA,3,3,6],[egenskabA,3,3,4],[hvorforMat,3,3,4]]);
side2('n0_af','j6','Sortér affaldet','Genbrug og affald','nstof',[[affaldGR,1,2,5],[affaldW,1,2,4],[affaldBK,1,2,4]],[[genbrugA,3,3,5],[hvorforMat,3,3,4],[jnA10,3,3,4]]);
side2(null,'j7','Hav det sjovt: Materiale-gåder','Hav det sjovt: Gåder og sandt eller falsk','nstof',[[gaadeM,1,2,5],[jnM,1,2,5],[affaldGR,1,2,3]],[[gaadeA10,3,3,5],[jnA10,3,3,5],[egenskabA,3,3,3]]);
side2(null,'j8','Tegn og fortæl: Sortér skraldet','Tegn og fortæl: Sortér skraldet','nstof',[sk(9),[affaldGR,1,2,3],[matGR,1,2,3],[jnM,1,2,3],[affaldBK,1,2,3]],[sk(9),[genbrugA,3,3,4],[egenskabA,3,3,4],[jnA10,3,3,3]]);
TF.regHaefte(PB,PA,{sid:'nat',grade:0,old:'ng0',id:'ng0',prefix:'n0',title:'0. klasse',
  temaB:'Natur: dyr og planter, kroppen, vejret og årstiderne, stoffer og materialer',
  temaA:'Avanceret natur: levende ting, kroppen, vejret, solen og skyggen, kræfter og materialer'});
TF.NH[0]={B:PB,A:PA};
})();

/* Tusindfryd: Læsning 0. klasse som hæfte (Basis og Avanceret), 10 dele á 8 sider.
   Del = et tema. Siderne: 1 Læs ordene · 2 Læs og find · 3 Ord der ligner hinanden · 4 Læs sætningen · 5 Læs og gør ·
   6 Lille tekst · 7 Hav det sjovt · 8 Repetition. Basis ≈ børnehaveklassens sproglige opmærksomhed og de første ord,
   Avanceret ≈ Foundation/Reception reading (sammensatte ord, længere sætninger, små tekster, rækkefølge).
   Ordene, sætningerne og teksterne er selvskrevne. Det barnet skal læse, står i prompt med noRead eller i reading. */
(function(){
const TF=(typeof window!=='undefined'?window:globalThis).TF;
const {pick,sample,shuffle,q,rnd,uniq}=TF;
const nm=(f,n)=>(Object.defineProperty(f,'name',{value:n}),f);
const pe=e=>`<span class="pe">${e}</span>`;
const lines=s=>s.trim().split('\n').map(x=>x.trim()).filter(Boolean).map(x=>x.split('|'));
const FOR=['lafk','lfor','lord'];

/* ---------- Ordforråd og temaer ---------- */
const TH=[];
const GW=[];           /* alle ord: {w,art,e,n,th} */
const parseW=(s,th)=>s.split(';').map(x=>x.trim()).filter(Boolean).map(x=>{const p=x.split(' ').filter(Boolean);const n=+p.pop(),e=p.pop();const art=p.length>1?p.pop():'';return {w:p.join(' '),art,e,n,th}});
const GRP={
 dyr:'kat hund ko gris hest and høne fisk fugl kanin ugle bi får løve',
 mad:'is brød ost æg kage æble banan mælk suppe pizza',
 tøj:'sko sok hat trøje bukser kjole jakke hue vanter',
 køretøj:'bil bus tog fly båd cykel lastbil',
 krop:'hånd fod øje næse mund øre hår tå',
 hjem:'seng stol bord lampe dør sofa vindue',
 legetøj:'bold dukke klods bamse drage',
 farve:'rød blå grøn gul lilla',
 vejr:'regn sne vind sky tåge torden',
 natur:'træ blomst græs busk sten',
 familie:'mor far bror søster mormor morfar'};
const GR=Object.fromEntries(Object.entries(GRP).map(([k,v])=>[k,v.split(' ')]));
const byEmoji=e=>GW.find(x=>x.e===e);

const wordsFor=(T,L)=>{
  const a=T.W;let n=L<=1?[1]:L===2?(Math.random()<.65?[2]:[1]):(Math.random()<.75?[3]:[2]);
  let p=a.filter(w=>n.includes(w.n));if(!p.length)p=a.filter(w=>w.n<=Math.max(...n));return p.length?p:a};
const distract=(T,a,k,L)=>{
  const own=shuffle(T.W.filter(w=>w.e!==a.e&&w.w!==a.w)),oth=shuffle(GW.filter(w=>w.e!==a.e&&w.w!==a.w&&w.th!==T.id));
  const mix=L<=1?own.concat(oth):[...own.slice(0,2),...oth,...own.slice(2)];
  const out=[];for(const w of mix){if(!out.some(o=>o.e===w.e||o.w===w.w))out.push(w);if(out.length>=k)break}return out};
const full=w=>(w.art?w.art+' ':'')+w.w;

/* Ord, der ligner: små ændringer af et ord (ikke rigtige svar, kun noget, der ligner) */
const SIM={b:'dp',d:'bp',p:'bd',m:'n',n:'mu',u:'nv',a:'eo',e:'ao',o:'aå',i:'jl',l:'i',s:'z',t:'f',f:'t',g:'q',æ:'eø',ø:'oæ',å:'ao',y:'iu',h:'n',k:'h',r:'n',v:'wu'};
const VOK='aeiouyæøå';
const mutations=(w,L)=>{const out=new Set();
  for(let i=0;i<w.length;i++){const c=w[i];
    for(const r of (SIM[c]||''))out.add(w.slice(0,i)+r+w.slice(i+1));
    if(i===0&&w.length>2)for(const r of 'bhklmpstv')if(r!==c)out.add(r+w.slice(1));
    if(VOK.includes(c))for(const r of 'aeiou')if(r!==c)out.add(w.slice(0,i)+r+w.slice(i+1));
    if(i<w.length-1&&w[i]!==w[i+1])out.add(w.slice(0,i)+w[i+1]+w[i]+w.slice(i+2));
    if(w.length>3)out.add(w.slice(0,i)+w.slice(i+1));
    if(!VOK.includes(c))out.add(w.slice(0,i+1)+c+w.slice(i+1));
  }
  out.delete(w);return [...out].filter(x=>x.length>=2);};
const looks=(w,k,L)=>{const m=mutations(w,L);
  let pref=L<=1?m.filter(x=>x[0]!==w[0]):m.filter(x=>x[0]===w[0]&&Math.abs(x.length-w.length)<=1);
  if(pref.length<k)pref=m;
  const out=sample(pref,k);if(out.length<k)out.push(...sample(m.filter(x=>!out.includes(x)),k-out.length));return out};

/* ---------- Opgavetyper (fabrikker: hver tager et tema T og giver gen(L,t,seen)) ---------- */
const ordBillede=T=>nm(L=>{const a=pick(wordsFor(T,L)),o=distract(T,a,L<=1?2:3,L);
  return q.mc(`Læs ordet: <b class="laesord">${a.w}</b>. Hvilket billede passer?`,pe(a.e),o.map(w=>pe(w.e)),{art:true,noRead:true,count:L<=1?3:4,skill:'lafk',
    hint:'Læs ordet langsomt, lyd for lyd. Hvilket billede ser du for dig?',explain:`Der står ${full(a)}.`})},'ordBillede');
const billedOrd=T=>nm(L=>{const a=pick(wordsFor(T,L));let wr;
  if(L>=3)wr=looks(a.w,3,L);else if(L===2){const o=distract(T,a,3,L).map(w=>w.w);const same=looks(a.w,1,2);wr=[...same,...o.filter(x=>!same.includes(x)).slice(0,2)]}else wr=distract(T,a,2,L).map(w=>w.w);
  return q.mc('Hvilket ord passer til billedet? Læs alle ordene.',a.w,wr,{bigEmoji:a.e,noRead:true,count:L<=1?3:4,skill:'lafk',
    hint:'Sig, hvad billedet er. Læs så hvert ord langsomt, og find det, der passer.',explain:`Billedet viser ${full(a)}.`})},'billedOrd');
const jaNejOrd=T=>nm(L=>{const a=pick(wordsFor(T,L)),ok=Math.random()<.5;
  const b=ok?a.w:(L<=1?distract(T,a,1,L)[0].w:looks(a.w,1,L)[0]);
  return q.mc(`Står der det, du ser? <b class="laesord">${b}</b>`,ok?'Ja':'Nej',[ok?'Nej':'Ja'],{count:2,bigEmoji:a.e,noRead:true,skill:'lafk',
    hint:'Sig, hvad billedet er. Læs så ordet langsomt, lyd for lyd. Er det det samme?',explain:`Billedet viser ${full(a)}.`})},'jaNejOrd');
const ensOrd=T=>nm(L=>{const a=pick(wordsFor(T,L));
  return q.mc(`Find det ord, der er helt ens: <b class="laesord">${a.w}</b>`,a.w,looks(a.w,L<=1?2:3,L),{noRead:true,count:L<=1?3:4,skill:'lafk',
    hint:'Læs det første ord bogstav for bogstav. Hvilket ord har de samme bogstaver i samme rækkefølge?'})},'ensOrd');
const ligner=T=>nm(L=>{const a=pick(wordsFor(T,Math.max(L,2)));
  return q.mc('Hvilket ord passer til billedet? Nogle ord ligner hinanden.',a.w,looks(a.w,3,Math.max(L,2)),{bigEmoji:a.e,noRead:true,skill:'lafk',
    hint:'Sig, hvad billedet er. Læs så ordene langsomt. Kig på hvert bogstav.',explain:`Der skal stå ${a.w}.`})},'ligner');
const taelOrd=T=>nm(L=>{const a=pick(wordsFor(T,L)),len=L<=1?5:L===2?6:7,k=rnd(1,L<=1?3:4);
  const others=T.W.filter(w=>w.w!==a.w);
  const row=shuffle([...Array(k).fill(a.w),...Array.from({length:len-k},()=>pick(others).w)]);
  const wr=[1,2,3,4,5].filter(x=>x!==k&&Math.abs(x-k)<=2).map(String);
  return q.mc(`Hvor mange gange står ordet <b class="laesord">${a.w}</b> i rækken?<br><span class="laesord">${row.join(' ')}</span>`,String(k),sample(wr,L<=1?2:3),{noRead:true,count:L<=1?3:4,skill:'lafk',
    hint:'Læs ét ord ad gangen, og peg med fingeren. Tæl hver gang, det er det rigtige ord.',explain:`Ordet ${a.w} står ${k} gange.`})},'taelOrd');
const ikkeMed=T=>nm(L=>{const gk=pick(T.gr),g=sample(GR[gk],L<=1?2:3),TÆT={legetøj:['køretøj','hjem'],køretøj:['legetøj'],hjem:['legetøj'],vejr:['mad','natur'],mad:['vejr'],natur:['vejr']},ok=Object.keys(GR).filter(k=>k!==gk&&!(TÆT[gk]||[]).includes(k)),odd=pick(GR[pick(ok)]);
  return q.mc(`Læs ordene. Hvilket ord passer ikke med de andre?<br><span class="laesord">${shuffle([...g,odd]).join(' – ')}</span>`,odd,g,{noRead:true,count:L<=1?3:4,skill:'lord',
    hint:'Læs alle ordene. Hvilke ord hører sammen, og hvilket er et andet slags ord?',explain:`De andre hører sammen.`})},'ikkeMed');

const saetJa=T=>nm(L=>{const [e,t,f]=pick(T.S),ok=Math.random()<.5;
  return q.mc(`Passer sætningen til billedet? <b class="laesord">${ok?t:f}</b>`,ok?'Ja':'Nej',[ok?'Nej':'Ja'],{count:2,bigEmoji:e,noRead:true,skill:'lfor',
    hint:'Se på billedet. Læs så sætningen langsomt, og tænk: er det rigtigt?',explain:ok?'':`Det passer bedre: ${t}`})},'saetJa');
const saetJaLang=T=>nm(L=>{const [e,t,f]=pick(T.S2),ok=Math.random()<.5;
  return q.mc(`Passer sætningen til billedet? <b class="laesord">${ok?t:f}</b>`,ok?'Ja':'Nej',[ok?'Nej':'Ja'],{count:2,bigEmoji:e,noRead:true,skill:'lfor',
    hint:'Se på billedet. Læs hele sætningen helt til sidst, og tjek hvert ord.',explain:ok?'':`Det passer bedre: ${t}`})},'saetJaLang');
const saetVaelg=(key,nmn,name)=>T=>nm(L=>{const S=T[key],i=rnd(0,S.length-1),[e,t,f]=S[i],o=S.filter((_,j)=>j!==i);
  const wr=[...new Set([f,...shuffle(o).flatMap(x=>Math.random()<.5?[x[1],x[2]]:[x[2],x[1]])])].filter(x=>x!==t);
  return q.mc('Hvilken sætning passer til billedet? Læs dem alle.',t,wr.slice(0,L<=1?2:3),{bigEmoji:e,noRead:true,count:L<=1?3:4,skill:'lfor',
    hint:'Se på billedet. Læs én sætning ad gangen, og tænk: passer den?'})},name);
const saetVaelgB=saetVaelg('S','','saetVaelg'),saetVaelgA=saetVaelg('S2','','saetVaelgLang');

/* De første hyppige ord: jeg, er, en, og, på, i, det … */
const HF=lines(`
🐱|Det er ___ kat.|en|og|på|er
🏠|Det er ___ hus.|et|og|på|er
🐶|Hunden er ___ haven.|i|og|en|det
☀️|___ er varmt.|Det|Og|På|En
😀|Jeg ___ glad.|er|og|en|på
🐱🐶|Katten ___ hunden leger.|og|er|på|en
🛏️|Katten sover ___ sengen.|på|og|er|en
🚗|Bilen kører ___ vejen.|på|og|en|er
🍎|Jeg har ___ æble.|et|en|og|på
🍌|Jeg har ___ banan.|en|et|og|på
🏫|Jeg er ___ skolen.|i|og|en|er
🐟|Fisken er ___ vandet.|i|og|en|er
❄️|___ sner.|Det|Og|På|En
🌧️|___ regner.|Det|Og|En|På
👩👨|Mor ___ far kommer.|og|er|på|en
🎈|Ballonen er ___ luften.|i|og|en|er
🍰|Det er ___ kage.|en|og|på|er
🌳|Fuglen sidder ___ træet.|i|og|en|er
🪑|Bamsen sidder ___ stolen.|på|og|en|er
🚲|Jeg har ___ cykel.|en|et|og|på`);
const hulSight=T=>nm(L=>{const [e,s,r,...w]=pick(HF);
  return q.mc(`Hvilket ord mangler? <b class="laesord">${s.replace('___','<span class="gap">___</span>')}</b>`,r,w,{bigEmoji:e,noRead:true,count:L<=1?3:4,skill:'lafk',
    hint:'Læs sætningen langsomt. Prøv de små ord ét for ét i hullet. Hvilket lyder rigtigt?'})},'hulSight');
const hulOrd=T=>nm(L=>{const [s,r,...w]=pick(T.H);
  return q.mc(`Hvilket ord mangler? <b class="laesord">${s.replace('___','<span class="gap">___</span>')}</b>`,r,w,{noRead:true,skill:'lord',
    hint:'Læs hele sætningen. Prøv hvert ord i hullet. Hvilket giver mening?'})},'hulOrd');

/* Læs og gør */
const laesGoer=T=>nm(L=>{const [c,r,...w]=pick(T.C);
  return q.mc(`Læs og gør: <b class="laesord">${c}</b>`,pe(r),sample(w,L<=1?2:3).map(pe),{art:true,noRead:true,count:L<=1?3:4,skill:'lfor',
    hint:'Læs opgaven langsomt. Hvad skal du finde? Se på alle billederne.'})},'laesGoer');
const laesGoer2=T=>nm(L=>{const [c,r,...w]=pick(T.C2);
  return q.mc(`Læs og gør: <b class="laesord">${c}</b>`,pe(r),sample(w,3).map(pe),{art:true,noRead:true,skill:'lfor',
    hint:'Læs hele opgaven. Der er flere ting, billedet skal passe til. Tjek dem én ad gangen.'})},'laesGoer2');
const FARV=['rød','blå','grøn','gul'],FP=['røde','blå','grønne','gule'],FN=['rødt','blåt','grønt','gult'];
const FSH=[['cirkel','cirkler','en',['🔴','🔵','🟢','🟡']],['firkant','firkanter','en',['🟥','🟦','🟩','🟨']],['hjerte','hjerter','et',['❤️','💙','💚','💛']]];
const TALN=['','en','to','tre','fire'];
const farveAntal=T=>nm(L=>{const si=rnd(0,2),ci=rnd(0,3),k=rnd(2,4),sh=FSH[si],em=sh[3];
  const txt=`${TALN[k]} ${FP[ci]} ${sh[1]}`,right=em[ci].repeat(k);
  const cs=[0,1,2,3].filter(c=>c!==ci),wr=[em[pick(cs)].repeat(k),em[ci].repeat(k===2?3:k-1),FSH[(si+1)%3][3][ci].repeat(k)];
  return q.mc(`Læs og find: <b class="laesord">${txt}</b>`,pe(right),wr.map(pe),{art:true,noRead:true,skill:'lfor',
    hint:'Læs tre ting: hvor mange, hvilken farve og hvilken form. Tjek dem én ad gangen.'})},'farveAntal');
const farveform=T=>nm(L=>TF.LGEN.farveform(Math.min(L,2)),'farveform');

/* Små tekster: tale (hTekst) og enkeltspørgsmål (microQ) */
const SPEC=rows=>rows.map(r=>({t:r[0],q:r[1].map(x=>{const p=x.split('|');return {ty:p[0],qu:p[1],r:p[2],w:p.slice(3,6)}})}));
const levelsOf=specs=>{const mk=lv=>specs.map(sp=>[sp.t,sp.q.filter(x=>lv>=3?true:lv===2?(x.ty==='l'||x===sp.q.find(y=>y.ty==='m')):x.ty==='l').map(x=>[x.ty,x.qu,x.r,...x.w])]);
  return {1:mk(1),2:mk(2),3:mk(3)}};
const makeTale=(id,title,specs)=>TF.hTekst(TF.LAES.tale(id,title,levelsOf(specs)));
const microQ=key=>T=>nm(L=>{const sp=pick(T[key]),m=L>=3&&Math.random()<.6,pool=sp.q.filter(x=>m?x.ty==='m':x.ty==='l'),x=pick(pool.length?pool:sp.q);
  return q.mc(x.qu,x.r,x.w,{reading:`<p>${sp.t}</p>`,rtype:x.ty,skill:'lfor',
    hint:x.ty==='m'?'Svaret står ikke direkte. Tænk over, hvad teksten fortæller.':'Kig i teksten igen. Svaret står der.'})},'microQ');

/* Gåder: tekst med ledetråde, svar = ét ord */
const gaade=(key,asWord,name)=>T=>nm(L=>{const [t,r,...w]=pick(T[key]);
  const get=x=>GW.find(g=>g.w===x);
  const ra=get(r),ws=w.map(get);
  if(asWord)return q.mc(`Læs gåden. Hvad er det? <b class="laesord">${t}</b>`,r,w,{noRead:true,count:L<=2?3:4,skill:'lfor',
    hint:'Læs gåden langsomt. Hvilket ord passer til alle ledetrådene?'});
  return q.mc(`Læs gåden. Hvad er det? <b class="laesord">${t}</b>`,pe(ra.e),ws.map(x=>pe(x.e)),{art:true,noRead:true,count:L<=1?3:4,skill:'lfor',
    hint:'Læs gåden langsomt. Hvilket billede passer til alle ledetrådene?'})},name);

/* Rækkefølge i en lille historie */
const raekke=T=>nm(L=>{const st=pick(T.R),kind=pick([[0,'Hvad sker først?'],[2,'Hvad sker til sidst?'],[1,'Hvad sker midt i historien?']]);
  return q.mc(kind[1],st[kind[0]],st.filter((_,i)=>i!==kind[0]),{reading:`<p>${shuffle(st).join(' ')}</p>`,rtype:'m',skill:'lfor',
    hint:'Læs alle tre sætninger. Hvad må ske først? Hvad kan først ske bagefter?'})},'raekke');

/* Sammensatte ord */
const splitK=k=>{const [ab,e]=k.split(' ');const [a,b]=ab.split('+');return {a,b,e,w:a+b}};
const delOrd=T=>nm(L=>{const ks=T.K.map(splitK),k=pick(ks),oth=ks.filter(x=>x!==k).concat(TH.filter(t=>t!==T).flatMap(t=>t.K.map(splitK)));
  const o=shuffle(oth),wr=uniq([`${k.a} + ${pick(o).b}`,`${pick(o).a} + ${k.b}`,`${k.b} + ${k.a}`,`${pick(o).a} + ${pick(o).b}`]).filter(x=>x!==`${k.a} + ${k.b}`);
  return q.mc(`Læs ordet: <b class="laesord">${k.w}</b>. Hvilke to ord er gemt i det?`,`${k.a} + ${k.b}`,wr.slice(0,3),{bigEmoji:k.e,noRead:true,skill:'lord',
    hint:'Læs ordet langsomt. Hvor holder det første ord op, og hvor starter det næste?',explain:`${k.w} er ${k.a} og ${k.b} sat sammen.`})},'delOrd');
const saetSammen=T=>nm(L=>{const ks=T.K.map(splitK),k=pick(ks),oth=TH.flatMap(t=>t.K.map(splitK)).filter(x=>x.w!==k.w);
  const wr=uniq([k.b+k.a,k.a+pick(oth).b,pick(oth).a+k.b]).filter(x=>x!==k.w);
  return q.mc(`Sæt de to ord sammen: <b class="laesord">${k.a}</b> + <b class="laesord">${k.b}</b>. Hvilket ord får du?`,k.w,wr.slice(0,3),{bigEmoji:k.e,noRead:true,skill:'lord',
    hint:'Sig det første ord og lige efter det andet ord uden pause. Hvad hører du?'})},'saetSammen');
/* Hvad betyder ordet? */
const betyder=T=>nm(L=>{const [w,r,...f]=pick(T.M);
  return q.mc(`Læs ordet: <b class="laesord">${w}</b>. Hvad betyder det?`,r,f,{noRead:true,skill:'lord',
    hint:'Læs ordet, og tænk på, hvor du har set eller hørt det. Hvilken forklaring passer bedst?'})},'betyder');

/* Et tema: ord, sætninger, kommandoer, hul-sætninger, gåder, sammensatte ord, historier, ordforklaringer og tekster */
const theme=o=>{const T={id:o.id,name:o.name,gr:o.gr,W:parseW(o.W,o.id),S:lines(o.S),S2:lines(o.S2),C:lines(o.C),C2:lines(o.C2),H:lines(o.H),G:lines(o.G),K:o.K,R:o.R,M:lines(o.M),
  TB:SPEC(o.TB),TA:SPEC(o.TA)};TH.push(T);GW.push(...T.W);return T};

/* ---------- Del 1: Dyr ---------- */
theme({id:'dyr',name:'Dyr',gr:['dyr'],
W:'kat en 🐱 1;ko en 🐮 1;gris en 🐷 1;hund en 🐶 1;hest en 🐴 1;and en 🦆 1;får et 🐑 1;fisk en 🐟 1;bi en 🐝 1;høne en 🐔 2;kanin en 🐰 2;fugl en 🐦 2;ugle en 🦉 2;løve en 🦁 2;kylling en 🐥 2;giraf en 🦒 2;elefant en 🐘 3;pingvin en 🐧 3;edderkop en 🕷️ 3;sommerfugl en 🦋 3;skildpadde en 🐢 3;krokodille en 🐊 3',
S:`
🐱|Katten sover.|Katten flyver.
🐶|Hunden gør vuf.|Hunden gør muh.
🐮|Koen gør muh.|Koen gør mjav.
🐷|Grisen er lyserød.|Grisen er blå.
🐟|Fisken svømmer.|Fisken løber.
🐦|Fuglen kan flyve.|Fuglen kan køre bil.
🐰|Kaninen hopper.|Kaninen svømmer.
🐔|Hønen lægger æg.|Hønen lægger sten.
🐘|Elefanten er stor.|Elefanten er lille.
🐝|Bien summer.|Bien gør vuf.`,
S2:`
🐱|Katten drikker mælk af en skål.|Katten drikker mælk af en sko.
🐶|Hunden løber efter bolden i haven.|Hunden løber efter bolden i havet.
🐮|Koen står på marken og æder græs.|Koen står på marken og æder sten.
🐰|Kaninen har lange ører og spiser en gulerod.|Kaninen har lange ører og spiser en pizza.
🐟|Fisken svømmer rundt i vandet.|Fisken løber rundt på vejen.
🐢|Skildpadden går meget langsomt.|Skildpadden går meget hurtigt.
🦋|Sommerfuglen har fire store vinger.|Sommerfuglen har fire store hjul.
🐘|Elefanten har en lang snabel.|Elefanten har en snabel og ingen ører.
🐧|Pingvinen har sort og hvid fjerdragt.|Pingvinen har rød og grøn fjerdragt.`,
C:`
Find dyret, der siger muh.|🐮|🐷|🐶|🐱
Find dyret, der siger mjav.|🐱|🐮|🐴|🐟
Find dyret, der bor i vandet.|🐟|🐶|🐮|🐴
Find dyret, der kan flyve.|🐦|🐮|🐟|🐷
Find dyret, der giver mælk.|🐮|🐔|🐟|🐱
Find dyret, der siger vuf.|🐶|🐷|🐔|🐴
Find dyret med lange ører.|🐰|🐱|🐟|🐔`,
C2:`
Find dyret, der er lille, har lange ører og hopper.|🐰|🐘|🐷|🐴
Find dyret, der bor på gården og lægger æg.|🐔|🐮|🐴|🐟
Find dyret, der er stort og grå og har en lang snabel.|🐘|🐷|🐴|🐮
Find dyret, der er sort og hvid og ikke kan flyve.|🐧|🐦|🦉|🦋
Find dyret, der kan flyve, men ikke er en fugl.|🦋|🐧|🐔|🐢
Find dyret, der går langsomt og har et skjold på ryggen.|🐢|🐰|🐶|🐱`,
H:`
Koen æder ___ på marken.|græs|sten|bøger|sko
Fuglen bygger en rede i ___.|træet|vandet|bilen|sengen
Hunden gemmer en ___ i haven.|knogle|trøje|bil|lampe
Fisken har ___ og kan svømme.|finner|vinger|hjul|hænder
Hønen sidder på sit ___.|æg|ur|tog|bord
Katten drikker ___ af skålen.|mælk|sand|sten|ild`,
G:`
Jeg siger muh og giver mælk. Hvem er jeg?|ko|hund|kat|gris
Jeg siger vuf og logrer med halen. Hvem er jeg?|hund|ko|fisk|høne
Jeg har fjer og lægger æg. Jeg bor på en gård. Hvem er jeg?|høne|gris|hest|fisk
Jeg bor i vand og har finner. Hvem er jeg?|fisk|hest|kat|ko
Jeg har uld og siger mæ. Hvem er jeg?|får|gris|hest|kat
Jeg er stor og grå og har en lang snabel. Hvem er jeg?|elefant|giraf|løve|pingvin
Jeg er gul og sort, og jeg summer. Hvem er jeg?|bi|kat|ko|fisk`,
K:['sommer+fugl 🦋','pind+svin 🦔','ko+stald 🐮','honning+bi 🐝'],
R:[['Mor stiller en skål med mad til katten.','Katten spiser al maden.','Katten slikker sig om munden.'],['Hønen sidder på sit æg.','Ægget revner.','En lille kylling kigger ud.'],['Bonden åbner stalddøren.','Koen går ud på marken.','Koen æder frisk græs.']],
M:`
rede|Et hjem, som en fugl bygger|Et tæppe, man sover under|Et bord, man spiser ved|En kasse, man har legetøj i
hale|Den lange del bagest på et dyr|Den del af dyret, der ser|Den del af dyret, der spiser|Den del, der sidder på hovedet
stald|Et hus til dyr på en gård|Et hus til biler i en by|Et hus til børn, der leger|Et hus til skoletasker`,
TB:[['Mia har en kat. Katten hedder Pus. Pus sover i en kurv.',['l|Hvem har en kat?|Mia|Pus|Mor|Far','l|Hvad hedder katten?|Pus|Mia|Kurv|Mis','l|Hvor sover Pus?|I en kurv|I en seng|I en sko|På et bord','m|Hvad gør Pus, når den er træt?|Den sover|Den løber|Den svømmer|Den synger','m|Hvilket dyr er Pus?|En kat|En hund|En fisk|En ko']],
['Ole har en hund. Hunden er stor og brun. Ole og hunden leger med en bold.',['l|Hvad har Ole?|En hund|En kat|En fisk|En ko','l|Hvilken farve er hunden?|Brun|Blå|Grøn|Lyserød','l|Hvad leger de med?|En bold|En bil|En dukke|En kage','m|Hvad kan hunden gøre med bolden?|Løbe efter den|Spise den|Sove i den|Male den','m|Hvordan har Ole det nok?|Glad|Ked af det|Sur|Bange']]],
TA:[['Det er lørdag, og Sofie er på bondegården. Hun giver grisene mad i en spand. Bagefter henter hun æg i hønsegården. Alle æggene skal i en kurv.',['l|Hvilken dag er det?|Lørdag|Søndag|Mandag|Fredag','l|Hvem giver Sofie mad?|Grisene|Hestene|Fiskene|Kaninerne','l|Hvad henter hun bagefter?|Æg|Mælk|Brød|Hø','l|Hvad skal æggene i?|En kurv|En spand|En pose|En kasse','m|Hvem har lagt æggene?|Hønsene|Grisene|Sofie|Kaninerne','m|Hvorfor skal grisene have mad?|De er sultne|De er trætte|De skal i seng|De skal rutsje','m|Hvad har Sofie nok på fødderne?|Gummistøvler|Skøjter|Svømmefødder|Tøfler']],
['Zakariya går tur med sin hund Bella. Pludselig stopper Bella og snuser ved en busk. Under busken ligger et lille pindsvin, der er rullet sammen. Zakariya trækker forsigtigt Bella væk.',['l|Hvad hedder hunden?|Bella|Zakariya|Pindsvin|Busk','l|Hvor snuser Bella?|Ved en busk|Ved en bil|Ved et hus|Ved en bænk','l|Hvad ligger under busken?|Et pindsvin|En kat|En fugl|En mus','l|Hvem trækker Bella væk?|Zakariya|Pindsvinet|Mor|En nabo','m|Hvorfor er pindsvinet rullet sammen?|Det er bange|Det er sultent|Det vil lege|Det er glad','m|Hvorfor trækker Zakariya Bella væk?|Hun må ikke gøre pindsvinet bange|Hun skal hjem og spise|Han vil løbe hurtigere|Han er træt','m|Hvad er et pindsvin for et dyr?|Et dyr med pigge|Et dyr med vinger|Et dyr med finner|Et dyr med snabel']]]});

/* ---------- Del 2: Familie ---------- */
theme({id:'fam',name:'Familie',gr:['familie'],
W:'mor en 👩 1;far en 👨 1;pige en 👧 1;dreng en 👦 1;baby en 👶 1;barn et 🧒 1;smil et 😊 1;mormor en 👵 2;morfar en 👴 2;familie en 👪 2;kram et 🤗 2;gave en 🎁 2;fødselsdag en 🎂 3;tvillinger 👯 3;søskende 👧👦 3;bedsteforældre 👴👵 3;børnehave en 🏫 3',
S:`
👩|Mor smiler.|Mor græder.
👨|Far er en voksen.|Far er et barn.
👶|Babyen er lille.|Babyen er stor.
👧|Det er en pige.|Det er en dreng.
👦|Det er en dreng.|Det er en pige.
👵|Mormor er gammel.|Mormor er kun et år.
🤗|De krammer.|De slås.
🎁|Det er en gave.|Det er en bil.
🎂|Der er lys på kagen.|Der er sne på kagen.
😊|Hun smiler.|Hun græder.`,
S2:`
👪|Der er fire personer i familien.|Der er ti personer i familien.
👴|Morfar er gammel og har hvidt hår.|Morfar er ung og har sort hår.
👵|Mormor er gammel og har hvidt hår.|Mormor er meget ung og har rødt hår.
🎂|Kagen er stor, og der er lys på.|Kagen er lille, og der er sne på.
🎁|Gaven er pakket ind og har en sløjfe.|Gaven er ikke pakket ind og har et hjul.
🤗|De giver hinanden et stort kram.|De kaster en bold til hinanden.
👶|Babyen er meget lille og kan ikke gå endnu.|Babyen er meget stor og kan løbe hurtigt.
👯|To tvillinger står ved siden af hinanden.|Fem tvillinger står ved siden af hinanden.
🏫|Skolen er et stort hus med mange vinduer.|Skolen er en lille båd uden vinduer.`,
C:`
Find den, der er en baby.|👶|👴|👩|👦
Find gaven.|🎁|🎂|🏫|👪
Find kagen.|🎂|🎁|👶|🤗
Find mormor.|👵|👴|👨|👶
Find et kram.|🤗|😊|🎁|🎂
Find morfar.|👴|👵|👦|👶
Find pigen.|👧|👦|👨|👶`,
C2:`
Find familien med fire personer.|👪|👯|👩|👶
Find det, man får til sin fødselsdag og pakker ud.|🎁|🏫|👴|🤗
Find det, man kan blæse lys ud på.|🎂|🎁|👪|😊
Find det, man giver med armene.|🤗|🎁|🎂|🏫
Find billedet med to, der ligner hinanden.|👯|👶|👵|🎁
Find den, der er gammel, har hvidt hår og er en kvinde.|👵|👴|👧|👶`,
H:`
Mor læser en ___ for mig.|historie|sten|bil|stol
Jeg giver mormor et stort ___.|kram|bord|hus|ur
Far laver ___ til os alle.|mad|sne|sten|tog
På min fødselsdag får jeg en ___.|gave|sten|bus|sky
Babyen sover i sin ___.|seng|bil|bog|sko
Mormor og morfar er mine ___.|bedsteforældre|søskende|venner|lærere`,
G:`
Jeg er den mindste i familien og kan ikke gå endnu. Hvem er jeg?|baby|far|mor|pige
Jeg er mors mor. Hvem er jeg?|mormor|morfar|far|baby
Jeg er mors far. Hvem er jeg?|morfar|mormor|mor|dreng
Jeg er pakket ind og har en sløjfe. Hvem er jeg?|gave|kage|mormor|baby
Jeg har lys på og bliver spist til en fødselsdag. Hvem er jeg?|kage|gave|baby|kram
Man giver mig med armene, og jeg er varm. Hvem er jeg?|kram|gave|kage|smil`,
K:['fødsels+dag 🎂','bedste+mor 👵','barne+vogn 👶','gave+bånd 🎁'],
R:[['Mor tænder lysene på kagen.','Alle synger fødselsdagssangen.','Mia blæser lysene ud.'],['Far vækker børnene.','Børnene børster tænder.','Familien spiser morgenmad.'],['Mormor pakker en gave ind.','Mormor giver gaven til Lars.','Lars pakker gaven ud.']],
M:`
søskende|Dine brødre og søstre|Dine onkler og tanter|Dine bedsteforældre|Børnene i din klasse
tvillinger|To søskende, der er født samme dag|To børn, der har samme navn|To børn, der bor i samme by|To børn, der går i samme klasse
fødselsdag|Den dag, man blev født|Den dag, man får ferie|Den dag, man skal i skole|Den dag, man klipper hår`,
TB:[['Ida har en lillebror. Han hedder Karl. Karl er et år.',['l|Hvem har en lillebror?|Ida|Karl|Mor|Far','l|Hvad hedder lillebror?|Karl|Ida|Bo|Mik','l|Hvor gammel er Karl?|Et år|Fem år|Ti år|Tre år','m|Hvem er størst, Ida eller Karl?|Ida|Karl|De er lige store|Ingen af dem','m|Kan Karl gå i skole endnu?|Nej|Ja|Ja, hver dag|Ja, om lørdagen']],
['Far bager en kage. Mor pynter med lys. Det er Annas fødselsdag i dag.',['l|Hvem bager kagen?|Far|Mor|Anna|Mormor','l|Hvem pynter med lys?|Mor|Far|Anna|Mormor','l|Hvis fødselsdag er det?|Annas|Mors|Fars|Mormors','m|Hvad får Anna nok i dag?|Gaver|Lektier|Sne|Tandpine','m|Hvordan har Anna det nok?|Glad|Ked af det|Sur|Træt']]],
TA:[['Det er søndag. Mormor og morfar kommer på besøg. De har en pakke med til Noah. Noah rækker armene ud og giver dem et stort kram.',['l|Hvilken dag er det?|Søndag|Lørdag|Mandag|Tirsdag','l|Hvem kommer på besøg?|Mormor og morfar|Mor og far|Far og en onkel|Venner fra skolen','l|Hvad har de med til Noah?|En pakke|En kat|En kage|En cykel','l|Hvad giver Noah dem?|Et stort kram|En gave|En tegning|Et brev','m|Hvorfor giver Noah dem et kram?|Han er glad for at se dem|Han er sur på dem|Han fryser|Han skal i seng','m|Hvad er der nok i pakken?|En gave til Noah|Mad til hunden|Tøj til mormor|Sand til haven','m|Hvad er mormor og morfar for Noah?|Hans bedsteforældre|Hans lærere|Hans naboer|Hans venner']],
['Alma og Jonas er tvillinger. De fylder seks år i dag. Mor har bagt en stor kage med seks lys. Først skal de blæse lysene ud, og så må de ønske sig noget.',['l|Hvor gamle bliver Alma og Jonas?|Seks år|Fem år|Syv år|Otte år','l|Hvem har bagt kagen?|Mor|Far|Mormor|Jonas','l|Hvor mange lys er der på kagen?|Seks|Fem|Syv|Fire','l|Hvad skal de gøre først?|Blæse lysene ud|Ønske sig noget|Spise kagen|Pakke gaver ud','m|Hvad betyder det, at de er tvillinger?|De er født samme dag|De har samme sko|De hedder det samme|De er venner','m|Hvorfor er der seks lys på kagen?|De fylder seks år|Mor kan godt lide lys|Der er seks gæster|De får seks gaver']]]});

/* ---------- Del 3: Mad og drikke ---------- */
theme({id:'mad',name:'Mad og drikke',gr:['mad'],
W:'is en 🍦 1;ost en 🧀 1;æg et 🥚 1;brød et 🍞 1;kage en 🍰 1;æble et 🍎 2;banan en 🍌 2;mælk en 🥛 2;pizza en 🍕 2;suppe en 🍲 2;gulerod en 🥕 2;jordbær et 🍓 2;pære en 🍐 2;kartoffel en 🥔 3;appelsin en 🍊 3;vandmelon en 🍉 3;spaghetti en 🍝 3;chokolade en 🍫 3;pandekage en 🥞 3',
S:`
🍦|Isen er kold.|Isen er varm.
🍎|Æblet er rødt.|Æblet er blåt.
🍌|Bananen er gul.|Bananen er sort.
🥛|Mælken er hvid.|Mælken er rød.
🍕|Det er en pizza.|Det er en kage.
🍞|Brødet er godt.|Brødet er en bil.
🥕|Guleroden er orange.|Guleroden er lilla.
🍓|Jordbæret er rødt.|Jordbæret er grønt.
🧀|Osten er gul.|Osten er sort.
🥚|Ægget er hvidt.|Ægget er blåt.`,
S2:`
🍦|Isen er kold og sød.|Isen er varm og sur.
🍎|Æblet er rødt og vokser på et træ.|Æblet er blåt og vokser på en vej.
🍌|Bananen er gul og har en skal.|Bananen er blå og har et hjul.
🥕|Guleroden er orange og vokser i jorden.|Guleroden er lilla og vokser i en sø.
🍉|Vandmelonen er grøn udenpå og rød indeni.|Vandmelonen er rød udenpå og grøn indeni.
🍰|Kagen har fløde og et jordbær på toppen.|Kagen har sne og en sko på toppen.
🍕|Pizzaen er rund og har ost på.|Pizzaen er firkantet og har sand på.
🍫|Chokoladen er brun og sød.|Chokoladen er grøn og sur.
🥞|Pandekagerne er runde og flade.|Pandekagerne er runde og høje som et tårn.`,
C:`
Find det, der er kold og sød.|🍦|🍲|🍞|🥔
Find det, der er rødt og rundt.|🍎|🍌|🥛|🥕
Find det, der er gult og buet.|🍌|🍎|🍓|🍐
Find det, man drikker.|🥛|🍞|🧀|🍰
Find det, der er hvidt og kommer fra en høne.|🥚|🍓|🥕|🍌
Find det, der er orange og vokser i jorden.|🥕|🍐|🍓|🧀
Find det, man spiser med ske og er varmt.|🍲|🍦|🍞|🍎`,
C2:`
Find det, der er rødt og har små kerner udenpå.|🍓|🍎|🍌|🥛
Find det, der er grønt udenpå og rødt indeni.|🍉|🍎|🍊|🍌
Find det, der er rundt, har ost på og bages i en ovn.|🍕|🍦|🥞|🍫
Find det, der er flade og runde og vendes i panden.|🥞|🍕|🍞|🍰
Find det, der er langt og tyndt og spises med gaffel.|🍝|🍲|🥔|🍉
Find det, der er brunt og sødt og smelter i munden.|🍫|🥔|🧀|🍞`,
H:`
Jeg drikker et glas ___.|mælk|sand|sne|ild
Jeg smører min mad på et stykke ___.|brød|sten|papir|træ
Isen smelter, når solen er ___.|varm|kold|grøn|høj
Jeg skærer æblet med en ___.|kniv|sok|bog|hat
Pandekagerne bliver vendt i en ___.|pande|kop|seng|hat
Vi spiser suppen med en ___.|ske|bog|sko|sten`,
G:`
Jeg er kold og sød og spises med en ske eller i en vaffel. Hvad er jeg?|is|suppe|brød|æg
Jeg er rød og vokser på et træ. Hvad er jeg?|æble|banan|gulerod|ost
Jeg er gul og har en skal, du ikke kan spise. Hvad er jeg?|banan|æble|pære|ost
Jeg er hvid, og du drikker mig. Hvad er jeg?|mælk|ost|brød|kage
Jeg er orange og vokser i jorden. Hvad er jeg?|gulerod|appelsin|banan|æble
Jeg er rund, har ost på og bliver bagt. Hvad er jeg?|pizza|is|suppe|pære`,
K:['pande+kage 🥞','jord+bær 🍓','vand+melon 🍉','æble+kage 🍰'],
R:[['Mor tager brød og ost frem.','Mor smører en mad.','Børnene spiser maden.'],['Far hælder mel og mælk i en skål.','Far steger pandekagerne på panden.','Alle spiser pandekager med sukker.'],['Alma køber en is i kiosken.','Hun tager den ud af papiret.','Hun slikker på den kolde is.']],
M:`
sulten|Man har lyst til at spise noget|Man har lyst til at sove|Man har lyst til at lege|Man har lyst til at synge
sød|Smager af sukker|Smager af salt|Smager af sten|Smager af vand
frokost|Måltidet midt på dagen|Måltidet om natten|Måltidet før morgenen|Måltidet i bilen`,
TB:[['Bo spiser en gul banan. Han giver en bid til sin lillesøster. Hun smiler.',['l|Hvad spiser Bo?|En banan|Et æble|En is|En kage','l|Hvem får en bid?|Hans lillesøster|Hans far|Hans hund|Hans lærer','l|Hvad gør hun?|Hun smiler|Hun græder|Hun sover|Hun løber','m|Hvordan er Bo nok?|Sød|Streng|Sur|Bange','m|Hvad smager bananen nok af?|Sødt|Surt|Salt|Skarpt']],
['Mia får en ny is. Det er en varm dag. Isen smelter hurtigt.',['l|Hvad får Mia?|En ny is|En ny sko|En ny bog|En ny hat','l|Hvordan er dagen?|Varm|Kold|Sne|Mørk','l|Hvad gør isen?|Den smelter|Den springer|Den synger|Den flyver','m|Hvad skal Mia gøre hurtigt?|Spise isen|Tage en jakke på|Gå i seng|Tegne en sol','m|Hvorfor smelter isen?|Det er varmt|Det er koldt|Den er blå|Den er gammel']]],
TA:[['Det er morgen, og Karim står i køkkenet. Han skærer et æble i både og lægger det på en tallerken. Så hælder han mælk i et glas. Nu er morgenmaden klar.',['l|Hvor står Karim?|I køkkenet|I haven|På gaden|I skolen','l|Hvad skærer han?|Et æble|En pære|Et brød|En ost','l|Hvad hælder han i glasset?|Mælk|Saft|Vand|Kakao','l|Hvad er klar til sidst?|Morgenmaden|Frokosten|Aftensmaden|Kagen','m|Hvilken tid på dagen er det?|Morgen|Aften|Nat|Eftermiddag','m|Hvad skal Karim nok gøre nu?|Spise morgenmad|Gå i seng|Bage en kage|Gå i svømmehal','m|Hvorfor skærer han æblet i både?|Det er nemt at spise|Det skal i bilen|Det skal males|Det skal i seng']],
['Til frokost har Emilie en madpakke med. Der er en rugbrødsmad med ost og en lille gulerod. Hun glemmer sit drikkevand, så hun må låne en kop af sin ven. Han deler gerne.',['l|Hvad har Emilie med?|En madpakke|En kuffert|En kage|En bold','l|Hvad er der på rugbrødsmaden?|Ost|Pølse|Jordbær|Honning','l|Hvad glemmer Emilie?|Sit drikkevand|Sin madpakke|Sin taske|Sin ven','l|Hvem låner hun en kop af?|Sin ven|Sin lærer|Sin mor|Sin bror','m|Hvorfor må hun låne en kop?|Hun har ikke noget at drikke|Hun vil have en gave|Hun er sulten|Hun vil male','m|Hvad er vennen nok for en?|En venlig ven|En sur ven|En bange ven|En fræk ven','m|Hvornår spiser de madpakken?|Midt på dagen|Midt om natten|Før solen står op|Efter aftensmaden']]]});

/* ---------- Del 4: Legepladsen og leg ---------- */
theme({id:'leg',name:'Legepladsen og leg',gr:['legetøj'],
W:'bold en ⚽ 1;klods en 🧱 1;drage en 🪁 1;spil et 🎲 1;bog en 📖 1;bamse en 🧸 2;cykel en 🚲 2;tromme en 🥁 2;saks en ✂️ 2;blyant en ✏️ 2;ballon en 🎈 2;puslespil et 🧩 3;skateboard et 🛹 3;sandkasse en 🏖️ 3;karrusel en 🎠 3;pariserhjul et 🎡 3',
S:`
⚽|Bolden ruller.|Bolden synger.
🧸|Bamsen er blød.|Bamsen er hård som sten.
🎈|Ballonen flyver op.|Ballonen er en fisk.
🪁|Dragen flyver i vinden.|Dragen sover i en seng.
🚲|Cyklen har to hjul.|Cyklen har fem hjul.
🎲|Man kaster med terningen.|Man spiser terningen.
🥁|Trommen siger bum.|Trommen siger mjav.
📖|Man kan læse bogen.|Man kan drikke bogen.
✂️|Saksen klipper.|Saksen synger.`,
S2:`
⚽|Børnene spiller bold på banen.|Børnene spiller bold i badet.
🧸|Bamsen sidder i sengen og smiler.|Bamsen sidder i en bil og flyver.
🎈|Ballonen er fyldt med luft og flyver op.|Ballonen er fyldt med sten og flyver op.
🪁|Dragen flyver højt oppe i vinden.|Dragen ligger på bunden af havet.
🧩|Puslespillet har mange små brikker.|Puslespillet har kun én stor brik.
🛹|Man står på skateboardet og triller.|Man spiser skateboardet med en ske.
🥁|Man slår på trommen med to pinde.|Man blæser i trommen med et sugerør.
🎡|Pariserhjulet er højt og drejer rundt.|Pariserhjulet er lavt og står på bunden af en sø.
🚲|Cyklen har et styr, to hjul og en sadel.|Cyklen har ti hjul og ingen sadel.`,
C:`
Find det, man sparker til.|⚽|🧸|📖|✂️
Find det, man kan læse i.|📖|⚽|🥁|🧱
Find det, der flyver i vinden.|🪁|🧱|🎲|🚲
Find det, man sidder på og cykler på.|🚲|🧸|⚽|🎈
Find det, man klipper med.|✂️|✏️|📖|🎈
Find det, man tegner med.|✏️|✂️|⚽|🥁
Find det, man slår på.|🥁|🧸|📖|🎈
Find det, man kan kramme og sove med.|🧸|⚽|🎲|🪁`,
C2:`
Find det, der har to hjul, og som man træder rundt på.|🚲|🛹|🧩|⚽
Find det, der har mange små brikker, som skal passe sammen.|🧩|🎲|⚽|📖
Find det, der er fyldt med luft, og som flyver op, hvis man slipper det.|🎈|⚽|🧱|🥁
Find det, man står på og triller af sted på.|🛹|🚲|🧩|⚽
Find det, der er højt og drejer rundt.|🎡|🎠|🧱|🎲
Find det, man kaster med og tæller prikkerne på.|🎲|⚽|🧱|🥁`,
H:`
Jeg sparker til ___.|bolden|bamsen|bogen|saksen
Vi bygger et tårn af ___.|klodser|vand|luft|sne
Dragen flyver højt i ___.|luften|vandet|jorden|sengen
Jeg tegner med en ___.|blyant|sko|bold|bamse
Jeg gynger højt op i ___.|luften|sandet|vandet|jorden
Vi bygger en borg af ___.|sand|ild|luft|lyd`,
G:`
Jeg er rund, og man sparker til mig. Hvad er jeg?|bold|bog|klods|bamse
Jeg flyver i vinden og har en lang hale. Hvad er jeg?|drage|bold|cykel|bog
Jeg er blød, og man krammer mig, før man sover. Hvad er jeg?|bamse|klods|saks|tromme
Jeg har to hjul og en sadel. Hvad er jeg?|cykel|bold|drage|klods
Man klipper med mig. Hvad er jeg?|saks|blyant|bog|tromme
Man slår på mig, og jeg siger bum. Hvad er jeg?|tromme|bamse|bold|drage`,
K:['sand+kasse 🏖️','fod+bold ⚽','cykel+hjelm 🚲','lege+plads 🎠'],
R:[['Emil henter sin bold.','Emil løber ud på banen.','Emil sparker bolden i mål.'],['Alma puster en ballon op.','Ballonen bliver stor og rund.','Alma slipper ballonen, og den flyver væk.'],['Noor bygger et tårn af klodser.','Tårnet bliver højere og højere.','Tårnet vælter med et brag.']],
M:`
gynge|Noget, man sidder på og svinger i|Noget, man spiser til frokost|Noget, man tegner med|Noget, man tager på fødderne
terning|Noget, man kaster i et spil|Noget, man drikker af|Noget, man cykler på|Noget, man tegner på
sandkasse|En kasse fuld af sand, man leger i|En kasse fuld af bøger|En kasse fuld af sko|En kasse fuld af vand`,
TB:[['Karl har en rød bold. Han sparker den til Mia. Mia griner.',['l|Hvilken farve har bolden?|Rød|Blå|Grøn|Gul','l|Hvem sparker bolden?|Karl|Mia|Far|Mor','l|Hvad gør Mia?|Hun griner|Hun sover|Hun synger|Hun græder','m|Hvad leger de?|De spiller bold|De bager kage|De tegner|De sover','m|Hvem får bolden af Karl?|Mia|Mor|Hunden|Far']],
['Nanna kommer på legepladsen. Hun går hen til gyngen. Hun gynger højt op i luften.',['l|Hvor kommer Nanna hen?|På legepladsen|Til svømmehallen|I skoven|På biblioteket','l|Hvor går hun hen?|Til gyngen|Til sandkassen|Til hegnet|Til bilen','l|Hvor højt gynger hun?|Højt op i luften|Ned i sandet|Under en seng|Ind i huset','m|Hvad sidder Nanna på?|Gyngen|Et træ|En bil|En hest','m|Hvordan har Nanna det nok?|Glad|Ked af det|Sur|Bange']]],
TA:[['Det er frikvarter. Yusuf og Selma leger med en stor ballon. De må ikke lade den røre jorden. Pludselig kommer et vindpust, og ballonen flyver op på taget.',['l|Hvornår er det?|Frikvarter|Natten|Weekend|Ferie','l|Hvad leger de med?|En ballon|En bold|En drage|En terning','l|Hvad må ballonen ikke røre?|Jorden|Taget|Træet|Hegnet','l|Hvor flyver ballonen hen?|Op på taget|Ind i skolen|Ned i vandet|Hen til hunden','m|Hvorfor fløj ballonen op på taget?|Der kom et vindpust|Yusuf kastede den|Den var tung|Den ville sove','m|Hvad sker der nok, hvis ballonen rører jorden?|De har tabt legen|De vinder legen|Den bliver til en bold|De får en gave','m|Hvor er de nok?|På skolens legeplads|I en svømmehal|På en bondegård|I en biograf']],
['Lærke og Mikkel bygger en hule af tæpper og puder. Under tæppet har de en lommelygte og en bog. Lærke læser højt, og Mikkel lytter. Udenfor regner det.',['l|Hvad bygger de?|En hule|Et slot|En båd|Et tog','l|Hvad har de under tæppet?|En lommelygte og en bog|En bold og en kage|En hund og en kat|En cykel og en hat','l|Hvem læser højt?|Lærke|Mikkel|Mor|Far','l|Hvordan er vejret udenfor?|Det regner|Det sner|Solen skinner|Det blæser','m|Hvorfor leger de nok inde?|Det regner|Det er varmt|De er trætte|De har ikke legetøj','m|Hvorfor har de en lommelygte?|Det er mørkt i hulen|De vil male|De vil sove|De vil spise','m|Hvad gør Mikkel, mens Lærke læser?|Han lytter|Han tegner|Han spiller bold|Han synger']]]});

/* ---------- Del 5: Tøj og vejr ---------- */
theme({id:'toej',name:'Tøj og vejr',gr:['tøj','vejr'],
W:'sko en 👟 1;sok en 🧦 1;hat en 🎩 1;sol en ☀️ 1;regn en 🌧️ 1;sne en ❄️ 1;sky en ☁️ 1;vind en 💨 1;kjole en 👗 2;bukser 👖 2;trøje en 👕 2;jakke en 🧥 2;vanter 🧤 2;halstørklæde et 🧣 3;paraply en ☂️ 3;regnbue en 🌈 3;snemand en ⛄ 3;solbriller 🕶️ 3;tordenvejr et ⛈️ 3;gummistøvler 👢 3',
S:`
☀️|Solen skinner.|Solen sner.
🌧️|Det regner.|Det sner.
❄️|Det sner.|Det er varmt.
👟|Det er en sko.|Det er en hat.
🧦|Sokken er på foden.|Sokken er på hovedet.
🎩|Hatten er på hovedet.|Hatten er på foden.
☂️|Paraplyen holder regnen ude.|Paraplyen er en fisk.
🧣|Halstørklædet er varmt.|Halstørklædet er koldt som is.
🌈|Regnbuen har mange farver.|Regnbuen har kun én farve.
⛄|Snemanden er lavet af sne.|Snemanden er lavet af ost.`,
S2:`
☀️|Solen skinner, og det er varmt.|Solen skinner, og det sner.
🌧️|Det regner, så jeg tager regntøj på.|Det regner, så jeg bruger solcreme.
❄️|Det sner, så vi laver en snemand.|Det sner, så vi bader i havet.
🧤|Jeg har vanter på, når det er koldt.|Jeg har vanter på på mine tæer.
⛈️|Der er torden og lyn på himlen.|Der er sne og blomster på himlen.
🕶️|Solbrillerne beskytter mine øjne mod solen.|Solbrillerne beskytter mine fødder mod regnen.
👢|Jeg hopper i vandpytterne med mine gummistøvler.|Jeg bruger gummistøvlerne som en hat.
🌈|Regnbuen kommer, når solen skinner i regnen.|Regnbuen kommer, når det sner om natten.
🧣|Halstørklædet holder min hals varm.|Halstørklædet holder mit knæ koldt.`,
C:`
Find det, man har på hovedet.|🎩|👟|🧦|👖
Find det, man har på fødderne.|👟|🎩|🧥|🧤
Find det, der falder fra himlen, når det er koldt.|❄️|☀️|💨|🌈
Find det, der skinner.|☀️|🌧️|❄️|☁️
Find det, man har på hænderne.|🧤|🧦|🎩|👖
Find det, der falder som dråber, når det regner.|🌧️|☀️|❄️|🌈
Find det, man bruger, når det regner.|☂️|🕶️|🧣|🌈`,
C2:`
Find det, man har om halsen, når det er koldt og sner.|🧣|🕶️|👗|☀️
Find det, man har på, når solen skinner kraftigt.|🕶️|🧣|🧤|⛄
Find det, der kommer, når solen skinner i regnen.|🌈|⛈️|⛄|🧣
Find det, der er lavet af sne og har en gulerod til næse.|⛄|🌈|☂️|🧣
Find det, der gør fødderne varme, og som man har inde i skoen.|🧦|🕶️|🎩|☂️
Find det, der lyner og tordner.|⛈️|☁️|🌈|⛄`,
H:`
Når det regner, tager jeg en ___ med.|paraply|sol|sandkasse|drage
Når det sner, tager jeg ___ på.|vanter|badetøj|solbriller|sandaler
Når solen skinner, tager jeg ___ på.|solbriller|vanter|halstørklæde|støvler
Jeg har ___ på mine fødder.|sokker|vanter|hat|briller
Det blæser, så min hat ___ væk.|flyver|spiser|synger|sover
Når det er koldt, tager jeg en ___ på.|jakke|badedragt|sol|sky`,
G:`
Jeg skinner på himlen og giver varme. Hvad er jeg?|sol|sne|regn|sky
Jeg falder fra himlen og er hvid og kold. Hvad er jeg?|sne|regn|sol|vind
Jeg falder som små dråber fra himlen. Hvad er jeg?|regn|sne|sol|vind
Jeg er en stor farverig bue på himlen, når sol og regn mødes. Hvad er jeg?|regnbue|sky|sol|paraply
Man har mig på hovedet. Hvad er jeg?|hat|sko|sok|jakke
Man har mig på sine fødder, og jeg er blød og varm. Hvad er jeg?|sok|sko|hat|vanter
Man holder mig over hovedet, så regnen ikke rammer mig. Hvad er jeg?|paraply|sko|sok|sne`,
K:['regn+bue 🌈','sne+mand ⛄','sol+briller 🕶️','gummi+støvler 👢'],
R:[['Det begynder at regne.','Jonas tager sin regnjakke på.','Jonas går ud og hopper i vandpytter.'],['Solen skinner på sneen.','Sneen smelter og bliver til vand.','Vandet løber væk ned ad gaden.'],['Mia tager vanter på.','Hun går ud i sneen.','Hun laver en stor snemand.']],
M:`
regntøj|Tøj, man har på, når det regner|Tøj, man har på i sengen|Tøj, man har på til fest|Tøj, man har på i badekarret
tordenvejr|Vejr med torden og lyn|Vejr med meget sne|Vejr med blid sol|Vejr uden en eneste sky
blæsende|Når der er meget vind|Når der er meget sne|Når der er meget sol|Når der er meget regn`,
TB:[['Det er koldt i dag. Ali tager sin hue og sine vanter på. Så går han ud i sneen.',['l|Hvordan er vejret?|Koldt|Varmt|Hedt|Stille','l|Hvad tager Ali på?|Hue og vanter|Hat og briller|Kjole og sko|Badebukser','l|Hvor går han hen?|Ud i sneen|Ind i huset|Ned i vandet|Op i træet','m|Hvorfor tager Ali vanter på?|Hans hænder må ikke fryse|Han vil løbe hurtigt|Han skal i bad|Han skal sove','m|Hvilken årstid er det nok?|Vinter|Sommer|Forår|Efterår']],
['Solen skinner. Freja tager sine solbriller på. Hun spiser en is på bænken.',['l|Hvad gør solen?|Den skinner|Den sner|Den regner|Den sover','l|Hvad tager Freja på?|Solbriller|En hue|Vanter|Støvler','l|Hvad spiser hun?|En is|En kage|Et brød|En suppe','m|Hvorfor spiser hun nok is?|Det er varmt|Det er koldt|Det sner|Det er nat','m|Hvilken årstid er det nok?|Sommer|Vinter|Efterår|Sneen kommer']]],
TA:[['Oscar kigger ud af vinduet. Himlen er mørk, og vinden får træerne til at svaje. Pludselig lyner det, og det tordner højt. Oscar trækker gardinet for og tænder en lampe.',['l|Hvad gør Oscar først?|Kigger ud af vinduet|Går i seng|Spiser aftensmad|Cykler hjem','l|Hvordan er himlen?|Mørk|Lys|Rød|Blå','l|Hvad får vinden træerne til at gøre?|Svaje|Gro|Synge|Blive grønne','l|Hvad gør Oscar til sidst?|Trækker gardinet for og tænder en lampe|Går ud i regnen|Slukker alle lamper|Åbner vinduet','m|Hvad slags vejr er det?|Tordenvejr|Solskin|Snevejr|Stille vejr','m|Hvorfor trækker Oscar gardinet for?|Han er nok bange for lynet|Han vil have mere lys|Han vil se på stjernerne|Han vil male vinduet','m|Hvorfor tænder han en lampe?|Der er mørkt derinde|Han vil have det koldt|Han vil sove|Han vil bage']],
['I morges lå der sne over hele byen. Sara tog sin varme jakke, sin hue og sine støvler på. Hun og hendes lillebror lavede en snemand med en gulerod til næse. Til sidst frøs de, så de gik ind og drak varm kakao.',['l|Hvad lå der over byen?|Sne|Regn|Sand|Blade','l|Hvem lavede hun en snemand sammen med?|Sin lillebror|Sin mormor|Sin hund|Sin lærer','l|Hvad havde snemanden til næse?|En gulerod|En banan|En sten|En pind','l|Hvad drak de til sidst?|Varm kakao|Koldt vand|Mælk|Saft','m|Hvorfor gik de ind til sidst?|De frøs|De skulle i skole|De var bange|De ville sove','m|Hvilken årstid er det nok?|Vinter|Sommer|Forår|Efterår','m|Hvorfor tog hun støvler på?|For at holde fødderne tørre og varme|For at kunne svømme|For at kunne flyve|For at se bedre']]]});

/* ---------- Del 6: Derhjemme ---------- */
theme({id:'hjem',name:'Derhjemme',gr:['hjem'],
W:'seng en 🛏️ 1;stol en 🪑 1;lampe en 💡 1;dør en 🚪 1;kop en ☕ 1;ske en 🥄 1;bad et 🛁 1;ur et ⌚ 1;nøgle en 🔑 1;hus et 🏠 1;sofa en 🛋️ 2;telefon en 📱 2;gaffel en 🍴 2;fjernsyn et 📺 2;toilet et 🚽 2;computer en 💻 3;tandbørste en 🪥 3;lommelygte en 🔦 3;vækkeur et ⏰ 3;bruser en 🚿 3',
S:`
🛏️|Sengen er blød.|Sengen er en fisk.
🪑|Man sidder på en stol.|Man sidder på en sky.
💡|Lampen lyser.|Lampen svømmer.
🚪|Man går ud ad døren.|Man spiser døren.
☕|Der er kakao i koppen.|Der er en bil i koppen.
🥄|Man spiser med en ske.|Man cykler med en ske.
🛁|Man vasker sig i badet.|Man sover i badet.
⌚|Uret viser tiden.|Uret kan synge.
🔑|Nøglen åbner døren.|Nøglen er en kage.
🏠|Det er et hus.|Det er en båd.`,
S2:`
🛋️|Sofaen er blød, og man kan sidde i den.|Sofaen er hård, og man kan spise den.
📱|Telefonen ringer, når nogen ringer.|Telefonen ringer, når den spiser.
📺|Vi ser film på fjernsynet.|Vi ser film i en kop.
🪥|Jeg børster tænder med tandbørsten.|Jeg børster mine knæ med tandbørsten.
🔦|Man holder lommelygten i hånden og lyser.|Man holder lommelygten i munden og spiser.
⏰|Vækkeuret ringer, så vi kan vågne.|Vækkeuret ringer, så vi kan lave kage.
🚿|Vandet løber fra bruseren.|Isen løber fra bruseren.
💻|Man skriver på computeren.|Man drikker computeren.
🍴|Gaflen har fire spidser.|Gaflen har fire hjul.`,
C:`
Find det, man sover i.|🛏️|🪑|🥄|🚿
Find det, man spiser suppe med.|🥄|🔑|💡|⌚
Find det, man drikker af.|☕|🥄|💡|🔑
Find det, der lyser.|💡|🛏️|🪑|🚪
Find det, man åbner døren med.|🔑|🥄|☕|⌚
Find det, der viser, hvad klokken er.|⌚|🪑|💡|🥄
Find det, man sidder på.|🪑|🚪|💡|🥄
Find det, man vasker sig i.|🛁|🛏️|🪑|🚪`,
C2:`
Find det, der ringer, og som man kan holde i hånden.|📱|💻|🔑|🚪
Find det, man ser film på.|📺|🛁|🥄|🔑
Find det, man kan bære med sig og lyse med i mørket.|🔦|💡|⏰|🛁
Find det, der ringer om morgenen og vækker dig.|⏰|🛁|🪑|🥄
Find det, man børster tænder med.|🪥|🥄|🍴|🔑
Find det, der er blødt og har plads til flere, når man ser tv.|🛋️|🪑|🚪|🔑`,
H:`
Jeg putter mig i min ___ om natten.|seng|dør|ske|nøgle
Mor åbner ___ med nøglen.|døren|sengen|koppen|uret
Jeg drikker kakao af en ___.|kop|lampe|stol|nøgle
Vi sidder ved ___ og spiser aftensmad.|bordet|sengen|badet|lampen
Jeg børster tænder med en ___.|tandbørste|gaffel|nøgle|ske
Når det er mørkt, tænder jeg en ___.|lampe|stol|gaffel|nøgle`,
G:`
Man sover i mig, og jeg er blød. Hvad er jeg?|seng|stol|kop|ur
Man sidder på mig ved bordet. Hvad er jeg?|stol|lampe|kop|ske
Jeg lyser, når man tænder mig. Hvad er jeg?|lampe|stol|seng|ske
Man åbner mig med en nøgle. Hvad er jeg?|dør|kop|stol|seng
Jeg viser tiden og har to visere. Hvad er jeg?|ur|ske|kop|seng
Man drikker af mig og kan hælde kakao i mig. Hvad er jeg?|kop|ske|stol|lampe
Man bruger mig til at ringe til andre. Hvad er jeg?|telefon|stol|ske|seng`,
K:['tand+børste 🪥','bad+værelse 🛁','lomme+lygte 🔦','vække+ur ⏰'],
R:[['Mor tænder lampen.','Mor tager bogen frem.','Mor læser højt for Ella.'],['Jonas står op.','Jonas børster tænder.','Jonas tager sko på og går i skole.'],['Far hælder kakao i koppen.','Mia blæser på kakaoen.','Mia drikker kakaoen.']],
M:`
værelse|Et rum i et hus|En sko til en fod|En bog med billeder|En bil med tre hjul
køleskab|Et skab, hvor maden holdes kold|Et skab, hvor tøjet bliver varmt|Et skab, hvor legetøjet sover|Et skab, hvor bøgerne bliver vasket
gæst|En, der er på besøg|En, der laver mad|En, der klipper hår|En, der kører bus`,
TB:[['Liv står op. Hun børster tænder. Så spiser hun morgenmad.',['l|Hvem står op?|Liv|Mor|Far|Bo','l|Hvad gør hun så?|Børster tænder|Spiser kage|Går i seng|Ser tv','l|Hvad spiser hun?|Morgenmad|Aftensmad|En pizza|Frokost','m|Hvilken tid på dagen er det?|Morgen|Aften|Nat|Eftermiddag','m|Hvorfor børster Liv tænder?|For at have rene tænder|For at blive større|For at kunne synge|For at få en gave']],
['Det er aften. Far læser en bog for Sam. Sam gaber og lukker øjnene.',['l|Hvem læser højt?|Far|Mor|Sam|Læreren','l|Hvad læser Far?|En bog|En avis|Et brev|En regning','l|Hvad gør Sam?|Gaber og lukker øjnene|Løber rundt|Spiser en is|Cykler','m|Hvad skal Sam nok til at gøre?|Sove|Spise frokost|Gå i skole|Lege udenfor','m|Hvorfor gaber Sam?|Han er træt|Han er sulten|Han er sur|Han fryser']]],
TA:[['Mikkel vågner, fordi vækkeuret ringer. Han trækker dynen af og går ud på badeværelset. Der børster han tænder og vasker sit ansigt. Bagefter går han ned i køkkenet, hvor mor har lavet havregrød.',['l|Hvorfor vågner Mikkel?|Vækkeuret ringer|Mor råber|Hunden gør|Der er torden','l|Hvor går han hen først?|Badeværelset|Køkkenet|Haven|Garagen','l|Hvad vasker han?|Sit ansigt|Sine sko|Sin cykel|Sin bamse','l|Hvad har mor lavet?|Havregrød|Pandekager|Suppe|Pasta','m|Hvilken tid på dagen er det?|Morgen|Aften|Nat|Eftermiddag','m|Hvorfor har mor nok lavet havregrød?|Det er morgenmad|Det er aftensmad|Det er en fest|Det er en gave','m|Hvad gør Mikkel nok bagefter?|Spiser morgenmad|Går i seng|Ser en film|Bager kage']],
['Der er mørkt i stuen, og alle sover. Pludselig hører Hanne en lyd fra køkkenet. Hun tager sin lommelygte og går stille derud. Det er bare katten, der har væltet en kop.',['l|Hvor er der mørkt?|I stuen|I haven|I bilen|I skolen','l|Hvor kommer lyden fra?|Fra køkkenet|Fra haven|Fra loftet|Fra bilen','l|Hvad tager Hanne med?|En lommelygte|En bold|En paraply|En bog','l|Hvem havde væltet koppen?|Katten|Hunden|Hanne|Vinden','m|Hvordan har Hanne det nok, før hun ser katten?|Lidt bange|Meget glad|Sur|Sulten','m|Hvornår er det nok?|Om natten|Om morgenen|Til frokost|Efter skole','m|Hvorfor går Hanne stille?|Hun vil ikke vække de andre|Hun skal sove|Hun er træt|Hun leger skjul']]]});

/* ---------- Del 7: Kroppen og følelser ---------- */
theme({id:'krop',name:'Kroppen og følelser',gr:['krop'],
W:'hånd en ✋ 1;fod en 🦶 1;øje et 👁️ 1;øre et 👂 1;næse en 👃 1;mund en 👄 1;tand en 🦷 1;syg 🤒 1;glad 😀 1;trist 😢 2;vred 😠 2;bange 😨 2;træt 😴 2;knogle en 🦴 2;hjerne en 🧠 2;tommelfinger en 👍 3;muskler 💪 3;overrasket 😮 3;forkølet 🤧 3',
S:`
✋|Hånden har fem fingre.|Hånden har ti fingre.
👁️|Man ser med øjet.|Man hører med øjet.
👂|Man hører med øret.|Man ser med øret.
👃|Man dufter med næsen.|Man spiser med næsen.
👄|Man spiser med munden.|Man ser med munden.
🦶|Man går på fødderne.|Man går på hænderne.
😀|Han er glad.|Han er ked af det.
😢|Hun er ked af det.|Hun er glad.
😴|Han er træt.|Han løber et maraton.
🤒|Hun er syg.|Hun er rask og løber.`,
S2:`
😠|Han er vred og rynker panden.|Han er glad og danser rundt.
😨|Hun er bange og gemmer sig.|Hun er glad og synger højt.
😴|Han er træt og lukker øjnene.|Han er frisk og løber rundt.
🤒|Hun har feber og ligger i sengen.|Hun har det godt og løber ude.
🧠|Hjernen sidder inde i hovedet.|Hjernen sidder inde i foden.
💪|Han har store muskler på armene.|Han har store muskler på ørerne.
🦴|Knoglen er hård og hvid.|Knoglen er blød og rød.
😮|Hun er overrasket og åbner munden.|Hun er sur og lukker munden helt.
👍|Tommelfingeren peger opad.|Tommelfingeren peger ned i gulvet.`,
C:`
Find det, man hører med.|👂|👁️|👃|👄
Find det, man ser med.|👁️|👂|👃|🦶
Find det, man dufter med.|👃|👂|👁️|✋
Find det, man spiser med.|👄|👂|👁️|🦶
Find den, der er glad.|😀|😢|😴|🤒
Find den, der er ked af det.|😢|😀|😴|😮
Find det, man går på.|🦶|✋|👂|👃
Find den, der er træt.|😴|😀|😠|😮`,
C2:`
Find den, der er vred.|😠|😀|😴|😮
Find den, der er bange.|😨|😀|😴|🤒
Find det, man tygger med.|🦷|👂|👃|✋
Find det, der sidder inde i hovedet og tænker.|🧠|🦴|💪|🦷
Find den, der er syg og har feber.|🤒|😀|😴|😮
Find det, man viser, når man siger godt.|👍|🦶|👃|😴`,
H:`
Jeg hører med mine ___.|ører|fødder|hænder|tænder
Jeg ser med mine ___.|øjne|ører|fødder|hænder
Jeg børster mine ___ om morgenen.|tænder|ører|knæ|albuer
Når jeg er glad, ___ jeg.|smiler|græder|sover|bider
Når jeg er træt, vil jeg ___.|sove|løbe|hoppe|danse
Jeg vasker mine ___ før maden.|hænder|sko|bøger|biler`,
G:`
Jeg sidder midt i dit ansigt, og du dufter med mig. Hvad er jeg?|næse|øre|øje|mund
Du hører med mig. Hvad er jeg?|øre|næse|øje|fod
Jeg har fem fingre. Hvad er jeg?|hånd|fod|øre|mund
Du går på mig, og jeg bor i din sko. Hvad er jeg?|fod|hånd|øre|næse
Jeg er hvid og sidder i munden. Man børster mig. Hvad er jeg?|tand|øje|næse|fod
Jeg bor inde i dit hoved og tænker. Hvad er jeg?|hjerne|tand|knogle|næse`,
K:['tand+læge 🦷','tommel+finger 👍','fod+aftryk 🦶','hånd+vask 🧼'],
R:[['Ida er syg og har feber.','Mor giver Ida medicin.','Ida får det bedre.'],['Sam falder og slår sit knæ.','Mor sætter et plaster på.','Sam kan løbe igen.'],['Jeg bliver træt.','Jeg lægger mig i sengen.','Jeg lukker øjnene og sover.']],
M:`
ked af det|Når man er trist og vil græde|Når man er glad og vil danse|Når man er sulten og vil spise|Når man er træt og vil sove
rask|Man er ikke syg|Man har feber|Man har ondt i maven|Man ligger i sengen
forkølet|Man har snue og hoster|Man har stærke muskler|Man har lange ben|Man har nye sko`,
TB:[['Tim er glad. Han har fået en ny bold. Han smiler hele dagen.',['l|Hvordan er Tim?|Glad|Ked af det|Vred|Bange','l|Hvad har Tim fået?|En ny bold|En ny cykel|En ny hat|En ny bog','l|Hvad gør han hele dagen?|Smiler|Græder|Sover|Slås','m|Hvorfor er Tim glad?|Han har fået en gave|Han har tabt sin bold|Han er syg|Han er træt','m|Hvad skal Tim nok med bolden?|Lege|Spise|Sove|Vaske']],
['Ella er syg. Hun ligger i sengen. Mor giver hende varm te.',['l|Hvordan er Ella?|Syg|Rask|Glad|Vred','l|Hvor ligger hun?|I sengen|På gulvet|I haven|I bilen','l|Hvad giver mor hende?|Varm te|Is|Pizza|Kage','m|Hvorfor er mor god ved Ella?|Hun vil gerne hjælpe|Hun er vred|Hun er træt|Hun skal i skole','m|Skal Ella i skole i dag?|Nej|Ja|Ja, på cykel|Hun løber derhen']]],
TA:[['Lasse ramte sin fod mod en sten. Det gjorde meget ondt, og han begyndte at græde. Mor kom løbende og gav ham et kram. Så kom der et plaster på tåen.',['l|Hvad ramte Lasse sin fod mod?|En sten|En bold|Et træ|En stol','l|Hvad begyndte han at gøre?|Græde|Grine|Synge|Sove','l|Hvem kom løbende?|Mor|Far|Hunden|Læreren','l|Hvad kom der på tåen?|Et plaster|En sok|En sko|En bold','m|Hvorfor græd Lasse?|Det gjorde ondt|Han var sulten|Han ville lege|Han var træt','m|Hvorfor gav mor ham et kram?|For at trøste ham|For at vække ham|For at skælde ud|For at løbe fra ham','m|Hvordan har Lasse det nok til sidst?|Bedre|Værre|Vred|Sulten']],
['Nora var bange for at gå til tandlægen. Hun holdt fast i mors hånd hele vejen. Men tandlægen var venlig og viste hende et lille spejl. Nora havde ikke et eneste hul i tænderne.',['l|Hvad var Nora bange for at gå til?|Tandlægen|Lægen|Læreren|Naboen','l|Hvad holdt hun fast i?|Mors hånd|Sin bamse|En bold|Et tæppe','l|Hvad viste tandlægen hende?|Et lille spejl|En bold|Et billede|En bog','l|Hvor mange huller havde Nora?|Ingen|Et|To|Mange','m|Hvorfor holdt Nora fast i mors hånd?|Hun var bange|Hun var glad|Hun var træt|Hun ville danse','m|Hvorfor havde Nora ikke huller?|Hun børstede nok tænder|Hun spiste kun slik|Hun glemte tandlægen|Hun havde ikke tænder','m|Hvordan har Nora det nok til sidst?|Lettet og glad|Bange|Vred|Ked af det']]]});

/* ---------- Del 8: Farver og former ---------- */
theme({id:'farve',name:'Farver og former',gr:['farve'],
W:'rød 🔴 1;blå 🔵 1;grøn 🟢 1;gul 🟡 1;lilla 🟣 1;sort ⚫ 1;hvid ⚪ 1;orange 🟠 2;brun 🟤 2;cirkel en ⭕ 2;firkant en 🟥 2;trekant en 🔺 2;stjerne en ⭐ 2;hjerte et ❤️ 2;diamant en 💎 3;ottekant en 🛑 3;farveblyant en 🖍️ 3;malerpensel en 🖌️ 3',
S:`
🔴|Cirklen er rød.|Cirklen er grøn.
🔵|Cirklen er blå.|Cirklen er gul.
🟢|Cirklen er grøn.|Cirklen er lilla.
🟡|Cirklen er gul.|Cirklen er sort.
🟥|Firkanten er rød.|Firkanten er blå.
🔺|Trekanten har tre hjørner.|Trekanten har fem hjørner.
⭐|Stjernen er gul.|Stjernen er grøn.
❤️|Hjertet er rødt.|Hjertet er blåt.
⚪|Cirklen er hvid.|Cirklen er sort.
⚫|Cirklen er sort.|Cirklen er hvid.`,
S2:`
🔺|Trekanten er rød og har tre hjørner.|Trekanten er rød og har fire hjørner.
🛑|Ottekanten er rød og har otte sider.|Ottekanten er rød og har tre sider.
⭐|Stjernen er gul og har spidser.|Stjernen er gul og er helt rund.
❤️|Hjertet er rødt og har en spids forneden.|Hjertet er rødt og har fire hjørner.
💎|Diamanten er blå og skinner.|Diamanten er sort og skinner slet ikke.
🟠|Den orange cirkel er rund.|Den orange cirkel har fire hjørner.
🟣|Den lilla cirkel er rund.|Den lilla cirkel har tre hjørner.
🟥|Den røde firkant har fire hjørner.|Den røde firkant har tre hjørner.
🖍️|Man tegner og farver med en farveblyant.|Man spiser suppe med en farveblyant.`,
C:`
Find den røde cirkel.|🔴|🔵|🟢|🟡
Find den blå cirkel.|🔵|🔴|🟢|🟡
Find den grønne cirkel.|🟢|🔴|🔵|🟡
Find den gule cirkel.|🟡|🔴|🔵|🟢
Find stjernen.|⭐|❤️|🔺|🟥
Find hjertet.|❤️|⭐|🔺|🟥
Find trekanten.|🔺|⭐|❤️|🟥
Find firkanten.|🟥|⭐|❤️|🔺`,
C2:`
Find den form, der har tre hjørner.|🔺|🟥|❤️|🔴
Find den form, der har fire hjørner og er rød.|🟥|🔺|🔴|❤️
Find den form, der er helt rund og lilla.|🟣|🔴|🟤|🟠
Find den farve, man får, når man blander rød og gul.|🟠|🟢|🟣|🔵
Find den farve, man får, når man blander blå og gul.|🟢|🟠|🟣|🔴
Find den form, der er rød og har otte sider.|🛑|🟥|🔺|❤️`,
H:`
Himlen er ___ en solskinsdag.|blå|grøn|sort|lilla
Græsset er ___.|grønt|blåt|lilla|sort
Solen er ___.|gul|blå|grøn|lilla
Sne er ___.|hvid|grøn|rød|sort
En trekant har ___ hjørner.|tre|fem|ti|syv
En firkant har ___ hjørner.|fire|tre|seks|ti`,
G:`
Jeg er rød og har otte sider. Du ser mig på vejen. Hvad er jeg?|ottekant|trekant|cirkel|stjerne
Jeg er rund, og jeg har ingen hjørner. Hvad er jeg?|cirkel|trekant|firkant|stjerne
Jeg har tre hjørner og tre sider. Hvad er jeg?|trekant|cirkel|firkant|hjerte
Jeg har fire hjørner og fire sider. Hvad er jeg?|firkant|trekant|cirkel|hjerte
Jeg er gul og skinner på nattehimlen. Hvad er jeg?|stjerne|firkant|hjerte|trekant
Jeg er rødt, og jeg betyder, at man holder af en. Hvad er jeg?|hjerte|stjerne|cirkel|trekant`,
K:['farve+blyant 🖍️','maler+pensel 🖌️','tre+kant 🔺','fire+kant 🟥'],
R:[['Ida tager en pensel.','Ida maler en blå himmel.','Ida hænger billedet op.'],['Jeg blander rød og gul maling.','Jeg får en orange farve.','Jeg maler en solnedgang.'],['Mia tegner en cirkel.','Hun farver den rød.','Hun klipper den ud.']],
M:`
hjørne|Stedet, hvor to sider mødes|Midten af en cirkel|Det mørke sted under en seng|En lille plet med maling
blande|Lægge to ting sammen, så de bliver ét|Putte noget i en kasse|Skære noget i stykker|Smide noget væk
tegne|Lave et billede med en blyant|Lave suppe i en gryde|Klippe papir med en saks|Slå på en tromme`,
TB:[['Mia maler en stor sol. Solen er gul. Hun maler også en blå himmel.',['l|Hvad maler Mia?|En sol|En bil|En kat|Et hus','l|Hvilken farve er solen?|Gul|Rød|Grøn|Lilla','l|Hvilken farve har himlen?|Blå|Grøn|Sort|Brun','m|Hvad bruger Mia?|Maling|Sne|Mad|Sand','m|Hvordan er dagen på billedet?|Solrig|Regnfuld|Snefyldt|Mørk']],
['Jonas har en æske med tre former. Der er en cirkel, en firkant og en trekant. Cirklen er rød.',['l|Hvor mange former er der?|Tre|To|Fem|Ti','l|Hvilken farve har cirklen?|Rød|Blå|Grøn|Gul','l|Hvad er der i æsken?|Former|Sand|Mad|Sko','m|Hvilken form har ingen hjørner?|Cirklen|Firkanten|Trekanten|Ingen af dem','m|Hvilken form har tre hjørner?|Trekanten|Cirklen|Firkanten|Stjernen']]],
TA:[['Maja blander gul og blå maling på papir. Først bliver farven grøn. Så tilføjer hun mere gul, og nu bliver farven lysegrøn. Hun maler et stort græsstrå.',['l|Hvad blander Maja?|Gul og blå maling|Rød og gul maling|Hvid og sort maling|Rød og blå maling','l|Hvilken farve bliver det først?|Grøn|Orange|Lilla|Brun','l|Hvad tilføjer hun?|Mere gul|Mere blå|Mere rød|Vand','l|Hvad maler hun?|Et græsstrå|En sol|En bil|Et hus','m|Hvorfor bliver farven lysere?|Hun tilføjer gul|Hun tilføjer sort|Hun tilføjer sten|Hun tilføjer sand','m|Hvad maler Maja nok med?|En pensel|En ske|En sko|En sok','m|Hvilken farve har græs?|Grøn|Lilla|Rød|Sort']],
['På vejen står et rødt lys. Det er rundt og sidder højt oppe. Alle biler skal holde stille. Når lyset bliver grønt, må de køre videre.',['l|Hvilken farve har lyset først?|Rødt|Grønt|Blåt|Gult','l|Hvad skal bilerne?|Holde stille|Køre hurtigt|Sove|Flyve','l|Hvornår må de køre videre?|Når lyset bliver grønt|Når lyset bliver blåt|Når solen går ned|Når det regner','l|Hvor sidder lyset?|Højt oppe|Nede på jorden|Under bilen|I haven','m|Hvad er det for et lys?|Et trafiklys|Et stearinlys|En lommelygte|En lampe','m|Hvorfor skal bilerne holde stille?|Så ingen kommer til skade|Fordi de er trætte|Fordi de er sultne|Fordi det regner','m|Hvilken farve betyder, at man må gå?|Grøn|Rød|Sort|Lilla']]]});

/* ---------- Del 9: Skov og have ---------- */
theme({id:'natur',name:'Skov og have',gr:['natur'],
W:'træ et 🌳 1;blad et 🍃 1;ræv en 🦊 1;frø et 🌱 1;hav et 🌊 1;ild en 🔥 1;blomst en 🌸 2;svamp en 🍄 2;bjerg et ⛰️ 2;kaktus en 🌵 2;palme en 🌴 2;skov en 🌲 2;vulkan en 🌋 3;solnedgang en 🌅 3;vandfald et 🏞️ 3;tulipan en 🌷 3;jordklode en 🌍 3',
S:`
🌳|Træet er højt.|Træet er lille som en myre.
🍃|Bladet er grønt.|Bladet er blåt.
🦊|Ræven er rød.|Ræven er grøn.
🌸|Blomsten dufter.|Blomsten spiser.
🍄|Svampen vokser i skoven.|Svampen vokser i en bil.
🌊|Havet er vådt.|Havet er tørt.
🔥|Ilden er varm.|Ilden er kold.
🌵|Kaktussen har torne.|Kaktussen har fjer.
⛰️|Bjerget er højt.|Bjerget er lavt som en sok.`,
S2:`
🌴|Palmen vokser, hvor det er varmt.|Palmen vokser, hvor det altid sner.
🌋|Vulkanen kan sprøjte lava og røg ud.|Vulkanen kan sprøjte kage og saft ud.
🌅|Solen går ned, og himlen bliver rød.|Solen går ned, og himlen bliver grøn.
🏞️|Der er en sø og et bjerg på billedet.|Der er en bil og en by på billedet.
🌷|Tulipanen har en lang stilk og røde blade.|Tulipanen har ben og en hale.
🌲|Granen er høj og grøn og har nåle.|Granen er lav og blå og har pels.
🌍|Jorden er rund og blå og grøn.|Jorden er firkantet og lyserød.
🦊|Ræven er rød og har en busket hale.|Ræven er grøn og har en lang snabel.
🍄|Svampen har en hat og en fod.|Svampen har fire hjul og en hat.`,
C:`
Find det, der er et træ.|🌳|🍃|🌸|🦊
Find det, der dufter og er en blomst.|🌸|🌳|🍄|🔥
Find det, der brænder.|🔥|🌊|🌳|🍃
Find dyret.|🦊|🌳|🍄|🌸
Find det, der er vådt og stort.|🌊|🔥|🌵|⛰️
Find det, der har torne.|🌵|🌸|🍃|🌳
Find det, der er højt og har sne på toppen.|⛰️|🌊|🍄|🌱
Find den lille plante, der lige er kommet op af jorden.|🌱|🌳|⛰️|🔥`,
C2:`
Find den plante, der vokser i ørkenen.|🌵|🌲|🌷|🍄
Find det, der kan sprøjte lava.|🌋|⛰️|🌊|🌳
Find det, der vokser i skoven og har en hat.|🍄|🌸|🌲|🌱
Find det, man ser, når solen går ned.|🌅|🌊|🌲|🌷
Find det, der er hele verden.|🌍|🌊|⛰️|🌳
Find det røde dyr med busket hale.|🦊|🌵|🌴|🍄`,
H:`
Bladene på træet er ___.|grønne|blå|lilla|firkantede
Bien suger honning fra en ___.|blomst|sten|sko|bil
Ræven bor i en ___.|hule|bil|skole|seng
Fuglen synger højt i ___.|træet|bilen|vandet|badet
Man kan plukke svampe i ___.|skoven|havet|byen|svømmehallen
Det er varmt, når ilden ___.|brænder|sover|går|dufter`,
G:`
Jeg er høj og grøn og har blade. Fuglene bor i mig. Hvad er jeg?|træ|ræv|hav|ild
Jeg dufter og er smuk. Bien kan lide mig. Hvad er jeg?|blomst|ild|hav|svamp
Jeg er rød, har en busket hale og bor i skoven. Hvad er jeg?|ræv|svamp|blomst|træ
Jeg er varm og lyser og brænder. Hvad er jeg?|ild|hav|blad|svamp
Jeg er stort, blåt og salt. Hvad er jeg?|hav|ild|træ|blomst
Jeg har torne og vokser i ørkenen. Hvad er jeg?|kaktus|palme|tulipan|svamp`,
K:['sol+nedgang 🌅','vand+fald 🏞️','jord+klode 🌍','blomster+bed 🌷'],
R:[['Frøet kommer i jorden.','Det får vand og sol.','Der vokser en blomst op.'],['Børnene går ind i skoven.','De finder en svamp.','De tager svampen med hjem.'],['Solen går ned.','Det bliver mørkt.','Stjernerne tænder på himlen.']],
M:`
skov|Et stort sted med mange træer|Et stort sted med mange biler|Et stort sted med mange huse|Et stort sted med mange bøger
frø|Det lille, der bliver til en plante|Det lille, der bliver til en bil|Det lille, der bliver til en sky|Det lille, der bliver til en sko
lava|Smeltet sten, der kommer ud af en vulkan|Koldt vand fra et bjerg|Hvid sne fra himlen|Sand fra en strand`,
TB:[['Ida går i skoven. Hun ser et stort træ. Et lille egern sidder på en gren.',['l|Hvor går Ida?|I skoven|På en vej|I en by|På en strand','l|Hvad ser hun?|Et stort træ|En stor bil|En stor kage|Et stort hus','l|Hvad sidder på grenen?|Et egern|En kat|En hund|En fisk','m|Hvad gør egernet nok?|Leder efter nødder|Læser en bog|Kører bil|Sover i en seng','m|Hvilket sted er det?|Et sted med mange træer|Et sted med mange biler|Et sted med meget sand|Et sted med mange butikker']],
['Hos mormor er der en have. Der vokser røde blomster. En bi summer rundt om dem.',['l|Hvor er der en have?|Hos mormor|Hos far|I skolen|I skoven','l|Hvilken farve har blomsterne?|Røde|Blå|Sorte|Hvide','l|Hvem summer rundt?|En bi|En myre|En fisk|En kat','m|Hvad vil bien have?|Honning fra blomsterne|Mælk|Brød|Is','m|Hvad gør blomsterne for bien?|De giver den mad|De skræmmer den|De gør den våd|De gør den træt']]],
TA:[['Det er blevet efterår. Bladene på træerne skifter farve til gul og rød. Vinden blæser, og bladene falder ned på jorden. Selma samler de smukkeste blade i en pose.',['l|Hvilken årstid er det?|Efterår|Forår|Sommer|Vinter','l|Hvilke farver får bladene?|Gul og rød|Blå og lilla|Sort og hvid|Lyserød og blå','l|Hvad får bladene til at falde?|Vinden|Regnen|Solen|En fugl','l|Hvad samler Selma?|De smukkeste blade|Svampe|Sten|Blomster','m|Hvorfor skifter bladene farve?|Det er efterår|Det er nat|Det er sommer|Det er morgen','m|Hvad kan Selma bruge bladene til?|At lave et billede|At spise dem|At drikke dem|At køre i dem','m|Hvordan er vejret nok?|Blæsende|Hedt|Snevejr|Tordenvejr']],
['Frederik og hans far går op ad et højt bjerg. Efter flere timer når de toppen. Der er stille, og luften er kold. De kan se hele dalen langt nede under sig.',['l|Hvem går op ad bjerget?|Frederik og hans far|Frederik og hans mor|Far og en hund|Mor og far','l|Efter hvor lang tid når de toppen?|Flere timer|Få minutter|Et sekund|Flere uger','l|Hvordan er luften?|Kold|Varm|Hed|Våd','l|Hvad kan de se?|Hele dalen|Et slot|En kæmpe sø|En bil','m|Hvorfor er luften kold?|De er højt oppe|De er i en ovn|De er under vandet|De er i en sauna','m|Hvordan har de det nok, da de når toppen?|Stolte|Kede af det|Vrede|Sure','m|Hvorfor er der stille deroppe?|Der er ingen biler eller byer|Der er mange mennesker|Der er en koncert|Der er torden']]]});

/* ---------- Del 10: I byen og på rejse ---------- */
theme({id:'by',name:'I byen og på rejse',gr:['køretøj'],
W:'bil en 🚗 1;bus en 🚌 1;tog et 🚂 1;fly et ✈️ 1;båd en ⛵ 1;vej en 🛣️ 1;bro en 🌉 1;by en 🏙️ 1;lastbil en 🚚 2;taxa en 🚕 2;butik en 🏪 2;traktor en 🚜 2;brandbil en 🚒 3;ambulance en 🚑 3;politibil en 🚓 3;lyskryds et 🚦 3;hospital et 🏥 3',
S:`
🚗|Bilen kører på vejen.|Bilen svømmer i havet.
🚌|Bussen er stor.|Bussen er lille som en mus.
🚂|Toget kører på skinner.|Toget flyver i luften.
✈️|Flyet flyver højt.|Flyet kører under jorden.
⛵|Båden sejler.|Båden kører på vejen.
🚒|Brandbilen er rød.|Brandbilen er lyserød.
🚑|Ambulancen hjælper syge.|Ambulancen sælger is.
🚜|Traktoren er stor.|Traktoren er lille som en bold.`,
S2:`
🚌|Bussen stopper, så børnene kan stige på.|Bussen stopper, så fiskene kan stige på.
🚂|Toget kører hurtigt gennem landskabet.|Toget kører hurtigt gennem et stort hav.
✈️|Flyet letter og flyver op i skyerne.|Flyet letter og dykker ned i havet.
🚒|Brandbilen kører hurtigt, når der er brand.|Brandbilen kører hurtigt, når der er is.
🚑|Ambulancen kører syge mennesker til hospitalet.|Ambulancen kører æbler til hospitalet.
🚦|Når lyset er grønt, må bilerne køre.|Når lyset er rødt, må bilerne køre.
🏥|På hospitalet hjælper lægerne syge mennesker.|På hospitalet bager lægerne boller til alle.
🚜|Traktoren kører på marken og pløjer.|Traktoren kører på himlen og regner.
🌉|Broen går hen over vandet.|Broen går hen under vandet og er af sne.`,
C:`
Find det, der flyver.|✈️|🚗|🚂|⛵
Find det, der sejler.|⛵|🚗|🚂|🚌
Find det, der kører på skinner.|🚂|🚌|🚗|⛵
Find det, man kører i med mange andre.|🚌|🚗|⛵|🛣️
Find det, der hjælper, når der er ild.|🚒|🚌|🚂|⛵
Find det, man kører på.|🛣️|⛵|✈️|🏙️
Find det, man kører over vandet på.|🌉|🛣️|🚦|🏪
Find det, der er stort og bruges på en mark.|🚜|🚓|🚑|🚕`,
C2:`
Find det, der står rødt og stopper bilerne.|🚦|🚜|🌉|🏪
Find det, der kører syge til lægen.|🚑|🚒|🚕|🚚
Find det, hvor man køber mad og ting.|🏪|🏥|🌉|🚦
Find det, der tager mange med og flyver over havet.|✈️|🚌|🚂|🚜
Find det, der er gult, og som man kan bestille.|🚕|🚒|🚑|🚓
Find det, hvor syge bliver raske.|🏥|🏪|🌉|🚦`,
H:`
Bilen kører på ___.|vejen|vandet|skyen|sneen
Toget kører på ___.|skinner|vand|sand|græs
Flyet flyver højt i ___.|luften|vandet|jorden|sandet
Vi stopper, når lyset er ___.|rødt|grønt|blåt|lilla
Brandbilen kører hurtigt til ___.|branden|isen|sengen|bageren
Vi går over vejen, når lyset er ___.|grønt|rødt|sort|blåt`,
G:`
Jeg har fire hjul og kører på vejen. Hvad er jeg?|bil|fly|båd|tog
Jeg flyver højt oppe over skyerne. Hvad er jeg?|fly|bil|båd|bus
Jeg sejler på vandet. Hvad er jeg?|båd|bil|tog|bus
Jeg kører på skinner og er lang. Hvad er jeg?|tog|bil|fly|båd
Jeg er rød og hjælper, når det brænder. Hvad er jeg?|brandbil|ambulance|politibil|bus
Jeg er stor og tager mange børn med. Hvad er jeg?|bus|bil|fly|båd
Jeg kører syge mennesker til hospitalet. Hvad er jeg?|ambulance|brandbil|bus|taxa`,
K:['brand+bil 🚒','luft+havn ✈️','trafik+lys 🚦','last+bil 🚚'],
R:[['Familien kommer til lufthavnen.','Flyet letter.','Familien lander i et varmt land.'],['Mor stiger på bussen.','Bussen kører gennem byen.','Mor stiger af ved skolen.'],['Lyset bliver rødt.','Bilerne stopper.','Lyset bliver grønt, og bilerne kører.']],
M:`
lufthavn|Et sted, hvor fly letter og lander|Et sted, hvor tog holder|Et sted, hvor biler vaskes|Et sted, hvor både bygges
chauffør|En, der kører en bus eller en bil|En, der bager brød|En, der klipper hår|En, der maler huse
passager|En, der rejser med bus, tog eller fly|En, der sælger is|En, der bygger huse|En, der passer dyr`,
TB:[['Sofie tager bussen i skole. Bussen er fuld af børn. Hun sidder ved vinduet.',['l|Hvad tager Sofie?|Bussen|Toget|Flyet|Båden','l|Hvem er der mange af i bussen?|Børn|Hunde|Biler|Fisk','l|Hvor sidder hun?|Ved vinduet|Ved døren|På gulvet|På taget','m|Hvor skal Sofie hen?|I skole|På ferie|I biografen|Til tandlægen','m|Hvorfor sidder hun ved vinduet?|Hun kan se ud|Hun er sur|Hun er bange|Hun sover']],
['Far kører bilen. Mor sidder ved siden af ham. Børnene er bagi og ser ud af vinduet.',['l|Hvem kører bilen?|Far|Mor|Børnene|Hunden','l|Hvem sidder ved siden af ham?|Mor|Børnene|En bamse|En ven','l|Hvor sidder børnene?|Bagi|Foran|På taget|Under bilen','m|Hvad gør børnene nok?|Ser på landskabet|Sover under bilen|Bager kage|Maler huse','m|Hvad skal alle have på?|Sikkerhedsbælte|Hat|Skøjter|Svømmefødder']]],
TA:[['Lufthavnen er stor og larmende. Familien Karlsen står i kø for at aflevere deres kufferter. Så skal de igennem sikkerheden. Til sidst sætter de sig ved udgangen og venter på, at flyet bliver klar.',['l|Hvordan er lufthavnen?|Stor og larmende|Lille og stille|Mørk og tom|Grøn og rolig','l|Hvad afleverer familien?|Kufferter|Cykler|Biler|Dyr','l|Hvor sætter de sig til sidst?|Ved udgangen|Ved indgangen|I en bus|I et tog','l|Hvem står i kø?|Familien Karlsen|Familien Nielsen|Børnene alene|Lærerne','m|Hvorfor tager de kufferter med?|De skal på rejse|De skal i skole|De skal i svømmehal|De skal i biografen','m|Hvad venter de på?|At flyet bliver klar|At det bliver nat|At bussen kommer|At det holder op med at regne','m|Hvordan har børnene det nok?|Spændte|Trætte af ferien|Bange for biler|Sure på mor']],
['Brandbilen kører med blå lys og høj sirene. Alle bilerne kører ind til siden. Brandmændene springer ud og ruller en lang slange ud. Snart er ilden slukket.',['l|Hvordan er brandbilens lys?|Blå|Grønne|Lilla|Gule','l|Hvad gør bilerne?|Kører ind til siden|Kører hurtigere|Sover|Tuder','l|Hvad ruller brandmændene ud?|En lang slange|Et tæppe|En stor bold|En seng','l|Hvad sker der snart?|Ilden slukkes|Det sner|Det bliver nat|Bilen brænder','m|Hvorfor kører bilerne ind til siden?|Brandbilen skal forbi|De er trætte|De skal sove|De er tomme','m|Hvorfor bruger de en slange?|For at sprøjte vand på ilden|For at vande blomsterne|For at lege|For at binde bilen','m|Hvad gør brandmændene nok bagefter?|Kører hjem til brandstationen|Går i biografen|Spiller bold|Maler huset']]]});

/* ---------- Siderne ---------- */
const {PB,PA,side2}=TF.dHaefte('l0',()=>null);
const OLD=[
 {1:'l0_ob',2:'l0_bo',3:'l0_bo2',4:'l0_sj',5:'l0_ff',6:'l0_mq',8:'l0_mx'},
 {1:'l0_ob2',2:'l0_jn',4:'l0_sj2',6:'l0_mq2'},
 {1:'l0_ob3',3:'l0_bo3',4:'l0_sj3',6:'l0_mq3'},
 {1:'l0_ob4',3:'l0_bo4',2:'l0_jn2'},{},{},{},{2:'l0_ff2',5:'l0_ff3'},{},{}];
const TIT={
 1:['Læs ordene','Længere ord'],2:['Læs og find','Ord og betydning'],3:['Ord der ligner hinanden','Kig godt efter'],
 4:['Læs sætningen','Længere sætninger'],5:['Læs og gør','Læs og gør, trin for trin'],6:['Lille tekst','Tekst med spørgsmål'],
 7:['Hav det sjovt: gåder','Hav det sjovt: gåder og historier'],8:['Repetition','Repetition']};
TH.forEach((T,ti)=>{
  const F={oB:ordBillede(T),bO:billedOrd(T),jN:jaNejOrd(T),en:ensOrd(T),lig:ligner(T),tael:taelOrd(T),ikke:ikkeMed(T),
    sJ:saetJa(T),sJ2:saetJaLang(T),sV:saetVaelgB(T),sV2:saetVaelgA(T),hS:hulSight(T),hO:hulOrd(T),c1:laesGoer(T),c2:laesGoer2(T),
    mB:microQ('TB')(T),mA:microQ('TA')(T),gB:gaade('G',false,'gaade')(T),gA:gaade('G',true,'gaadeOrd')(T),rk:raekke(T),
    dO:delOrd(T),sS:saetSammen(T),bt:betyder(T)};
  const tB=makeTale(`h0b${ti+1}`,T.name,T.TB),tA=makeTale(`h0a${ti+1}`,T.name,T.TA);
  const farve=ti===7;
  const P=(kind,skill,b,a)=>{const t=TIT[kind],nmT=T.name,k=`${ti+1}_${kind}`;
    side2((OLD[ti]||{})[kind]||null,k,`${t[0]}: ${nmT}`,`${t[1]}: ${nmT}`,skill,b,a)};
  P(1,'lafk',[[F.oB,1,2,5],[F.bO,1,2,4],[F.jN,1,2,3],[F.en,1,2,2]],
    [[F.oB,3,3,4],[F.bO,3,3,4],[F.en,3,3,2],[F.dO,2,3,4],[F.sS,2,3,3]]);
  P(2,'lafk',[[F.bO,1,2,4],[F.oB,1,2,4],[F.tael,1,2,3],[F.ikke,1,2,3]],
    [[F.tael,3,3,3],[F.ikke,3,3,3],[F.bt,2,3,3],[F.dO,2,3,3],[F.bO,3,3,3]]);
  P(3,'lafk',[[F.en,1,2,4],[F.lig,1,2,4],[F.jN,1,2,3],[F.tael,1,2,3]],
    [[F.lig,3,3,4],[F.en,3,3,3],[F.sS,2,3,3],[F.jN,3,3,3],[F.bt,2,3,3]]);
  P(4,'lfor',[[F.sJ,1,2,5],[F.sV,1,2,4],[F.hS,1,2,4]],
    [[F.sJ2,2,3,4],[F.sV2,2,3,4],[F.hO,2,3,4],[F.hS,3,3,2]]);
  P(5,'lfor',[[F.c1,1,2,5],[F.oB,1,2,3],[F.sJ,1,2,4],farve?[farveform(T),1,2,3]:[F.jN,1,2,2]],
    [[F.c2,2,3,5],[F.sV2,2,3,3],[F.hO,2,3,3],farve?[farveAntal(T),2,3,4]:[F.bO,3,3,3]]);
  P(6,'lfor',[[tB,1,3,3],[F.mB,1,3,4],[F.sJ,1,2,3],[F.hS,1,2,3]],
    [[tA,2,3,4],[F.mA,2,3,3],[F.rk,2,3,4],[F.hO,2,3,3]]);
  P(7,'lfor',[[F.gB,1,2,5],[F.ikke,1,2,4],[F.oB,1,2,3],[F.bO,1,2,3]],
    [[F.gA,2,3,5],[F.rk,2,3,4],[F.ikke,3,3,3],[F.bt,2,3,3]]);
  P(8,'lfor',[[F.oB,1,2,3],[F.bO,1,2,3],[F.sJ,1,2,3],[F.c1,1,2,2],[F.mB,1,2,2],[F.ikke,1,2,2]],
    [[F.bO,3,3,2],[F.sV2,2,3,3],[F.hO,2,3,3],[F.rk,2,3,2],[F.gA,2,3,2],[F.mA,2,3,2],[F.dO,2,3,2]]);
});
TF.regHaefte(PB,PA,{sid:'laes',grade:0,old:'lg0',id:'lg0',prefix:'l0',title:'0. klasse',
  temaB:'De første ord og sætninger: dyr, familie, mad, leg, vejr, hjem, kroppen, farver, naturen og byen',
  temaA:'Længere ord, sætninger og små tekster: dyr, familie, mad, leg, vejr, hjem, kroppen, farver, naturen og byen'});
TF.LH[0]={B:PB,A:PA};TF.LTH0=TH;
})();

/* Tusindfryd: Dansk 0. klasse som hæfte (Basis og Avanceret).
   Fabrikken ligger i 05f_a_dansklib.js; her er 0.-klassens tekster, skriveopgaver, egne opgavetyper og sider.
   Barnet kan endnu ikke læse: alt, der skal læses op, står i prompt og svarmuligheder, og næsten alle opgaver har billeder.
   Basis = børnehaveklassens sproglige opmærksomhed (rim, stavelser, lyde, bogstaver, små ord, ordforråd).
   Avanceret = læse og skrive lydrette ord, sætninger, stort og punktum, en/et, ting-ord og gøre-ord.
   10 dele á 8 sider: Tekst 1 · lær reglen · øv · Tekst 2 · øv mere · Find fejlen · Hav det sjovt · Skriv selv.
   Teksterne og opgaverne er selvskrevne. */
(function(){
const TF=(typeof window!=="undefined"?window:globalThis).TF;
const {pick,sample,shuffle,q,uniq}=TF;
const W=TF.W;
/* ---------- Teksterne: 4–5 bittesmå sætninger á 2–5 lydrette ord, mest til at lytte og pege ---------- */
const TX=[
[{titel:'Ida',s:['@Ida ^er ~glad.','%Hun ^har en #taske.','I #tasken ^er en #bog.','@Ida ^læser i #bogen.','%Hun ^ser en #bi.']},
 {titel:'Bo',s:['@Bo ^har en ~rød #hat.','%Han ^ser en #kat.','#Katten ^er ~sort.','@Bo ^giver #katten #ost.','#Katten ^siger mjav.']}],
[{titel:'Sol og is',s:['#Solen ^er ~gul.','@Sofie ^har en #is.','%Hun ^spiser #isen.','#Isen ^er ~sød.','@Sofie ^siger tak.']},
 {titel:'Mus i huset',s:['En #mus ^bor i et #hul.','#Musen ^er ~lille.','@Max ^ser #musen.','%Han ^giver #musen en #ost.','#Musen ^siger pip.']}],
[{titel:'Fisk i åen',s:['@Ali ^er ved #åen.','%Han ^fanger en #fisk.','#Fisken ^er ~stor.','@Ali ^slipper #fisken ud.','#Fisken ^svømmer væk.']},
 {titel:'Toget',s:['Et #tog ^kører.','@Mia ^er med #toget.','%Hun ^har en #bamse.','#Bamsen ^hedder @Bob.','@Mia ^kysser #bamsen.']}],
[{titel:'Rim',s:['En #kat ^har en #hat.','En #ko ^har en #sko.','En #sol ^skinner på en #stol.','En #bi ^ser en #ski.']},
 {titel:'Rimdyr',s:['En #mus ^bor i et #hus.','En #pil ^ligger på en #bil.','En #hund ^har en ~stor #mund.','En #and ^sidder på #sand.']}],
[{titel:'På stranden',s:['@Ole ^er på #stranden.','%Han ^bygger et #slot.','@Ole ^ser en #krabbe.','#Krabben ^løber væk.','%Han ^griner.']},
 {titel:'Ugle i træet',s:['En #ugle ^sidder i et #træ.','#Uglen ^er ~vågen.','%Den ^ser en #mus.','@Aya ^ser #uglen.','#Uglen ^flyver væk.']}],
[{titel:'Tre børn',s:['@Ida, @Bo og @Mia ^leger.','@Bo ^hopper.','@Mia ^løber.','@Ida ^synger.','%De ^er ~glade.']},
 {titel:'Hunden Karl',s:['#Hunden ^hedder @Karl.','@Karl ^bor hos @Omar.','%Han ^siger vov.','@Omar ^giver @Karl en #kage.','@Karl ^er ~glad.']}],
[{titel:'Farver',s:['#Æblet ^er ~rødt.','En #banan ^er ~gul.','#Græs ^er ~grønt.','#Himlen ^er ~blå.','#Sne ^er ~hvid.']},
 {titel:'Stor og lille',s:['#Elefanten ^er ~stor.','#Musen ^er ~lille.','#Isen ^er ~kold.','#Suppen ^er ~varm.','@Emma ^er ~glad.']}],
[{titel:'Legepladsen',s:['@Omar ^sidder på #bænken.','#Bolden ^ligger under #bænken.','En #fugl ^flyver over #legepladsen.','@Emma ^står ved #gyngen.','%Hun ^gynger.']},
 {titel:'Dagens gang',s:['Først ^vasker @Noah #hænder.','Så ^spiser %han #mad.','Bagefter ^børster %han #tænder.','Til sidst ^sover %han.']}],
[{titel:'Hund og kat',s:['#Hunden ^løber.','#Katten ^hopper.','@Lise ^ser #dyrene.','%Hun ^griner.','#Dyrene ^leger.']},
 {titel:'Mor og far',s:['#Mor ^bager en #kage.','#Far ^spiser #kagen.','#Kagen ^er ~god.','@Pia ^vil ^have mere.']}],
[{titel:'Alfabetet',s:['@Ida ^synger #alfabetet.','%Hun ^kan A, B og C.','@Bo ^kan D, E og F.','Der ^er mange #bogstaver.']},
 {titel:'Festen',s:['@Bo ^har #fest.','Der ^er #balloner og #kage.','@Pia ^giver @Bo en #gave.','@Bo ^siger tak.']}],
];
const PERSON={Ida:'f',Bo:'m',Sofie:'f',Max:'m',Ali:'m',Mia:'f',Bob:'m',Ole:'m',Aya:'f',Karl:'m',Omar:'m',Emma:'f',Noah:'m',Lise:'f',Pia:'f'};
/* Skriv selv: pb/cb = Basis (opgave, tjekliste med billeder), pa/ca = Avanceret. min = antal ord */
const SKRIV=[
 {pb:'Skriv dit navn. Tegn også et billede af dig selv.',cb:['Jeg har skrevet mit navn. ✏️','Mit navn starter med et stort bogstav. 🔠','Jeg har skrevet bogstaverne ét ad gangen. 🐢'],
  pa:'Skriv en lille sætning om dig selv, fx »Jeg hedder Ida.«',ca:['Sætningen starter med stort bogstav. 🔠','Der er punktum til sidst. ⚫','Mit navn står med stort. 🧒'],minA:3},
 {pb:'Skriv første bogstav og et ord, der starter med s. Tænk på sol, sok eller sko.',cb:['Jeg har skrevet et s. 🐍','Jeg har skrevet et ord, der starter med s. ☀️','Jeg har sagt ordet højt, mens jeg skrev. 🗣️'],
  pa:'Skriv tre ord, der starter med samme lyd som sol.',ca:['Alle tre ord starter med s. ☀️','Jeg har tegnet et billede ved hvert ord. 🎨','Jeg har skrevet ordene med små bogstaver. 🔡'],minA:3},
 {pb:'Tænk på et dyr med to klap, fx abe eller ugle. Skriv ordet.',cb:['Jeg har klappet ordet. 👏','Jeg har skrevet dyrets navn. 🐵','Jeg har skrevet bogstaverne ét ad gangen. 🐢'],
  pa:'Skriv tre ord med ét klap og tre ord med to klap. Lav en liste.',ca:['Jeg har klappet hvert ord, før jeg skrev det. 👏','Der er både ord med ét og med to klap. 1️⃣2️⃣','Jeg har skrevet en ny linje til hvert ord. 📝'],minA:3},
 {pb:'Skriv et ord, der rimer på hus. Tænk på mus.',cb:['Mit ord rimer på hus. 🏠','Jeg har sagt begge ord højt. 🗣️','Jeg har skrevet ordet med små bogstaver. 🔡'],
  pa:'Skriv to par ord, der rimer, fx kat og hat.',ca:['Hvert par rimer. 🎵','Jeg har skrevet fire ord i alt. 4️⃣','Jeg har sagt parrene højt. 🗣️'],minA:4},
 {pb:'Skriv et lille ord med tre bogstaver, fx sol, bil eller kat.',cb:['Mit ord har tre bogstaver. 3️⃣','Jeg har skrevet ét bogstav ad gangen. 🐢','Jeg har sagt ordet højt. 🗣️'],
  pa:'Skriv tre små ord, og sæt en prik under hver vokal.',ca:['Jeg har skrevet tre ord. 3️⃣','Jeg har fundet vokalerne i hvert ord. 🔴','Jeg har skrevet ordene med små bogstaver. 🔡'],minA:3},
 {pb:'Skriv navnet på en ven. Husk det store bogstav.',cb:['Navnet starter med et stort bogstav. 🔠','Jeg har skrevet bogstaverne ét ad gangen. 🐢','Jeg har sagt navnet højt. 🗣️'],
  pa:'Skriv en sætning om en ven. Brug vennens navn.',ca:['Sætningen starter med stort bogstav. 🔠','Navnet står med stort. 🧒','Der er punktum til sidst. ⚫'],minA:3},
 {pb:'Skriv navnet på en farve. Tegn noget i den farve.',cb:['Jeg har skrevet en farve. 🎨','Jeg har tegnet noget i farven. 🖍️','Jeg har sagt farven højt. 🗣️'],
  pa:'Skriv to sætninger: en om en farve og en om to modsatte ord, fx stor og lille.',ca:['Der er to sætninger. 2️⃣','Hver sætning starter med stort bogstav. 🔠','Der er punktum til sidst. ⚫'],minA:6},
 {pb:'Skriv et ord, der fortæller, hvor din taske er: over, under eller ved siden af.',cb:['Jeg har skrevet over, under eller ved. 🎒','Jeg har tegnet, hvor tasken står. ✏️','Jeg har sagt ordet højt. 🗣️'],
  pa:'Skriv en sætning om, hvor noget er. Brug over eller under.',ca:['Sætningen starter med stort bogstav. 🔠','Jeg har brugt over eller under. ⬆️⬇️','Der er punktum til sidst. ⚫'],minA:3},
 {pb:'Skriv et ord for noget, du gør i dag: løber, leger eller sover.',cb:['Jeg har skrevet et gøre-ord. 🏃','Jeg har sagt ordet højt. 🗣️','Jeg har tegnet, hvad jeg gør. ✏️'],
  pa:'Skriv tre korte sætninger om dig selv: Jeg har …, jeg ser …, jeg kan …',ca:['Der er tre sætninger. 3️⃣','Hver sætning starter med stort bogstav. 🔠','Hver sætning slutter med punktum. ⚫'],minA:9},
 {pb:'Skriv første bogstav i dit navn og to ord, du kan lide.',cb:['Jeg har skrevet det første bogstav i mit navn. 🔠','Jeg har skrevet to ord. 2️⃣','Jeg har sagt ordene højt. 🗣️'],
  pa:'Skriv en lille tekst på tre sætninger om en dag, du kan lide.',ca:['Der er tre sætninger. 3️⃣','Hver sætning starter med stort og slutter med punktum. 🔠⚫','Jeg har tjekket, at ordene står i rækkefølge. ➡️'],minA:9},
];
const G=TF.DLIB({TX,PERSON,SKRIV});
const {cap,lc,mk,mc,SS,TXS,HARQ,NAVNE,PUN,join,ALLS,retTegn,retFejl}=G;
const skriv=d=>mk('skriv',L=>{const s=SKRIV[d],av=L>=3;
  return {kind:'skriv',prompt:`<b>Skriv selv.</b> ${av?s.pa:s.pb}`,answer:'(skriv selv)',min:av?(s.minA||3):(s.minB||1),
    checks:[...(av?s.ca:s.cb),av?'Jeg har læst min tekst højt for mig selv. 👂':'Jeg har vist det til en voksen. 👀'],
    hint:av?'Sig det højt, før du skriver det. Gå tjeklisten igennem til sidst.':'Sig ordet højt, og skriv det bogstav for bogstav.',explain:''}});

/* ---------- Ordbanker: [ord, emoji, stavelser, en/et] ---------- */
const pe=e=>`<span class="pe">${e}</span>`;
const ALF='abcdefghijklmnopqrstuvwxyzæøå'.split(''),VOK='aeiouyæøå'.split('');
const KON=ALF.filter(x=>!VOK.includes(x)&&!'cqwxz'.includes(x));
const COMMON=ALF.filter(x=>!'qwxz'.includes(x));
const WD=[
['is','🍦',1,'en'],['ko','🐮',1,'en'],['bi','🐝',1,'en'],['sol','☀️',1,'en'],['hus','🏠',1,'et'],['kat','🐱',1,'en'],['mus','🐭',1,'en'],['ost','🧀',1,'en'],['bil','🚗',1,'en'],['ski','🎿',1,'en'],['hat','🎩',1,'en'],['pil','🏹',1,'en'],['sok','🧦',1,'en'],['sko','👟',1,'en'],['bog','📖',1,'en'],['tog','🚂',1,'et'],['bus','🚌',1,'en'],['ben','🦵',1,'et'],['ræv','🦊',1,'en'],['kop','☕',1,'en'],['lys','🕯️',1,'et'],['gris','🐷',1,'en'],['bold','⚽',1,'en'],['seng','🛏️',1,'en'],['tand','🦷',1,'en'],['mund','👄',1,'en'],['hund','🐶',1,'en'],['and','🦆',1,'en'],['træ','🌳',1,'et'],['frø','🐸',1,'en'],['dør','🚪',1,'en'],['hånd','✋',1,'en'],['fod','🦶',1,'en'],['skib','🚢',1,'et'],['fisk','🐟',1,'en'],['hest','🐴',1,'en'],['fugl','🐦',1,'en'],['hval','🐋',1,'en'],['blomst','🌸',1,'en'],['bjørn','🐻',1,'en'],['ur','⌚',1,'et'],
['abe','🐵',2,'en'],['ugle','🦉',2,'en'],['kage','🍰',2,'en'],['æble','🍎',2,'et'],['pære','🍐',2,'en'],['måne','🌙',2,'en'],['næse','👃',2,'en'],['øre','👂',2,'et'],['løve','🦁',2,'en'],['gave','🎁',2,'en'],['tiger','🐯',2,'en'],['panda','🐼',2,'en'],['kanin','🐰',2,'en'],['banan','🍌',2,'en'],['cykel','🚲',2,'en'],['nøgle','🔑',2,'en'],['stjerne','⭐',2,'en'],['ballon','🎈',2,'en'],['citron','🍋',2,'en'],['tomat','🍅',2,'en'],['tromme','🥁',2,'en'],['guitar','🎸',2,'en'],['hjerte','❤️',2,'et'],['bamse','🧸',2,'en'],['taske','🎒',2,'en'],['lampe','💡',2,'en'],['pizza','🍕',2,'en'],['melon','🍉',2,'en'],['kaktus','🌵',2,'en'],['krabbe','🦀',2,'en'],['pindsvin','🦔',2,'et'],['raket','🚀',2,'en'],['giraf','🦒',2,'en'],['slange','🐍',2,'en'],['pingvin','🐧',2,'en'],['agurk','🥒',2,'en'],['traktor','🚜',2,'en'],['sofa','🛋️',2,'en'],['skole','🏫',2,'en'],['jordbær','🍓',2,'et'],['regnbue','🌈',2,'en'],
['elefant','🐘',3,'en'],['paraply','☂️',3,'en'],['sommerfugl','🦋',3,'en'],['skildpadde','🐢',3,'en'],['gulerod','🥕',3,'en'],['edderkop','🕷️',3,'en'],['appelsin','🍊',3,'en'],['ananas','🍍',3,'en'],['kartoffel','🥔',3,'en'],['telefon','📱',3,'en'],['kamera','📷',3,'et'],['dinosaur','🦖',3,'en'],['computer','💻',3,'en'],
['krokodille','🐊',4,'en'],['chokolade','🍫',4,'en'],['helikopter','🚁',4,'en'],['ambulance','🚑',4,'en'],['motorcykel','🏍️',4,'en']];
const BYW={};WD.forEach(x=>BYW[x[0]]=x);
const EX={stol:'🪑',sten:'🪨',dreng:'👦',sand:'🏖️',jakke:'🧥',bukser:'👖',kjole:'👗',kasket:'🧢'};
const emo=w=>BYW[w]?BYW[w][1]:EX[w]||'❓';
const pw=x=>`${pe(x[1])} ${x[0]}`,pwx=w=>`${pe(emo(w))} ${w}`,ae=x=>`${x[3]} ${x[0]}`;
/* Ord, hvor første bogstav ikke er den lyd, man hører (er = »ær«, en/et, jeg = »jaj«), bruges ikke i lydopgaverne */
const okFirst=w=>!/^(c|ch|hj|hv|q|x|z)/i.test(w)&&!/^(er|en|et|eller|jeg|det|de|der)$/i.test(w);
const FL=WD.filter(x=>okFirst(x[0]));
const LYD1=['is','ko','bi','sol','hus','kat','mus','ost','bil','hat','pil','sok','sko','bus','ben','kop','lys','ski'].map(x=>BYW[x]);
const LYDR=[...LYD1,...['gris','seng','abe','kage','måne','pære','gave','bamse','lampe','sofa','taske','tiger','panda'].map(x=>BYW[x])];
const UL=['is','ko','bi','sol','hus','kat','mus','ost','bil','ski','hat','pil','sok','sko','bus','ben','kop','lys','gris','træ','frø','fisk','hest','skib'].map(x=>BYW[x]);
const NAVNE0=['Ida','Bo','Sofie','Max','Ali','Mia','Ole','Aya','Omar','Emma','Noah','Lise','Pia','Mads','Luna','Yusuf','Anna','Karl','Eva','Tim','Zoe','Sara','Liv','Alma'];
const near={k:'g',g:'k',t:'d',d:'t',p:'b',b:'p',f:'v',v:'f',m:'n',n:'m',l:'r',r:'l',s:'z'};
const letterWr=(a,n,L)=>{const w=[];if(L>=3&&near[a])w.push(near[a]);return uniq([...w,...sample(ALF.filter(x=>x!==a),6)]).filter(x=>x!==a).slice(0,n)};
const bigL=l=>`<div class="emo bogst">${l}</div>`;
const gapW=(w,i)=>`<b class="gapw">${w.slice(0,i)}<span class="gap">_</span>${w.slice(i+1)}</b>`;
const SIDST=w=>w[w.length-1];
const tx=(o,f)=>{const p=SS(o).filter(f);return p.length?p:ALLS.filter(f)};
const show=t=>t.k==='e'?t.w:lc(t.w);
/* Billeder til en sætning: navne giver en dreng eller pige, kendte ting og dyr giver deres emoji */
const bildeStr=str=>{const out=[];String(str).replace(/[.,!?]/g,'').split(' ').forEach(w=>{if(!w)return;const l=w.toLowerCase();
  if(/^[A-ZÆØÅ]/.test(w)&&(PERSON[w]||NAVNE0.includes(w))){const e=PERSON[w]==='f'?'👧':PERSON[w]==='m'?'👦':'🧒';if(!out.includes(e))out.push(e);return}
  for(const st of [l,l.slice(0,-1),l.slice(0,-2),l.slice(0,-3)]){if(st.length>=2&&(BYW[st]||EX[st])){const e=emo(st);if(!out.includes(e))out.push(e);break}}});
  return out.slice(0,3).join(' ')};
const bilde=s=>{const b=bildeStr(s.plain);return b?{bigEmoji:b}:{}};
const groupBy=(arr,f)=>{const g={};arr.forEach(x=>(g[f(x)]=g[f(x)]||[]).push(x));return g};

/* ---------- Bogstaver ---------- */
const bogstavLyd=mk('bogstavLyd',L=>{
  const pool=L===3?ALF:COMMON.filter(x=>!'æøå'.includes(x)),a=pick(pool),stor=L===1||(L===3&&Math.random()<.35),f=x=>stor?x.toUpperCase():x;
  const wr='bdpq'.includes(a)&&L>=2?'bdpq'.split('').filter(x=>x!==a):sample(pool.filter(x=>x!==a),3);
  return mc('Hvilket bogstav er det? Sig dets navn.',f(a),wr.map(f),4,{visual:bigL(f(a)),hint:'Kender du bogstavet fra dit navn eller fra alfabetsangen? Sig bogstavernes navne i rækkefølge, indtil du kommer til det.',explain:`Det er bogstavet ${f(a)}.`});
});
const storLilleG=mk('storLilleG',L=>{
  const a=pick(L===1?COMMON.filter(x=>!'æøå'.includes(x)):ALF),ned=L===1||(L===3&&Math.random()<.5),f=x=>ned?x:x.toUpperCase();
  const wr=sample(ALF.filter(x=>x!==a),3);
  return mc(ned?`Hvilket <b>lille</b> bogstav hører sammen med det store?`:`Hvilket <b>store</b> bogstav hører sammen med det lille?`,ned?a:a.toUpperCase(),wr.map(x=>ned?x:x.toUpperCase()),4,{visual:bigL(ned?a.toUpperCase():a),hint:'Store og små bogstaver har samme navn. Nogle ligner hinanden, andre skal du lære.',explain:`${a.toUpperCase()} og ${a} er det samme bogstav.`});
});
const bogstavFind=mk('bogstavFind',L=>{
  const pool=L===3?ALF:COMMON.filter(x=>!'æøå'.includes(x)),a=pick(pool),stor=L===1,f=x=>stor?x.toUpperCase():x;
  const wr='bdpq'.includes(a)&&L>=2?'bdp'.split('').filter(x=>x!==a):sample(pool.filter(x=>x!==a),3);
  return mc(`Tryk på bogstavet <b>${f(a)}</b>.`,f(a),wr.map(f),4,{hint:'Sig bogstavets navn. Hvilket af bogstaverne ligner det, du hører?'});
});
const navnOpg=mk('navnOpg',L=>{
  const n=pick(NAVNE0),r=Math.random();
  if(L===1||(L===2&&r<.4))return mc(`Hvilket bogstav starter navnet <b>${n}</b> med?`,n[0],sample(COMMON.filter(x=>x!==n[0].toLowerCase()),3).map(x=>x.toUpperCase()),4,{hint:'Sig navnet langsomt. Hvilken lyd kommer først?',explain:`${n} starter med ${n[0]}.`});
  if(L===2){const o=NAVNE0.filter(x=>x[0]!==n[0]);return mc(`Hvilket navn starter med bogstavet <b>${n[0]}</b>?`,n,sample(o,3),4,{hint:'Sig hvert navn langsomt. Hvilket navn starter med den lyd?',explain:`${n} starter med ${n[0]}.`})}
  const sidst=n[n.length-1];return mc(`Hvilket bogstav står til sidst i navnet <b>${n}</b>?`,sidst,sample(ALF.filter(x=>x!==sidst),3),4,{hint:'Sig navnet langsomt og lyt efter den sidste lyd.',explain:`${n} slutter med ${sidst}.`});
});

/* ---------- Lyde ---------- */
const forLyd=mk('forLyd',L=>{
  const x=pick(L===1?FL.filter(y=>y[2]===1&&y[0].length<=4):L===2?FL.filter(y=>y[2]<=2):FL),a=x[0][0];
  return mc(`Her er ${ae(x)}. Hvilken lyd starter ordet med?`,a,letterWr(a,3,L),4,{bigEmoji:x[1],hint:'Sig ordet langsomt. Hvilken lyd hører du allerførst?',explain:`${x[0]} starter med ${a}.`});
});
const lydBillede=mk('lydBillede',L=>{
  const pool=L===1?FL.filter(y=>y[2]===1):FL,g=groupBy(pool,y=>y[0][0]),a=pick(Object.keys(g)),x=pick(g[a]);
  let wr=sample(pool.filter(y=>y[0][0]!==a),4);
  if(L>=3&&near[a]){const nb=pool.filter(y=>y[0][0]===near[a]);if(nb.length)wr=[pick(nb),...wr]}
  return mc(`Hvilket billede starter med lyden <b>${a}</b>?`,pw(x),uniq(wr.map(pw)),L===1?3:4,{art:true,hint:'Sig navnet på hvert billede. Hvilket starter med den lyd?'});
});
const sammeForlyd=mk('sammeForlyd',L=>{
  const pool=L===1?FL.filter(y=>y[2]===1):FL,g=groupBy(pool,y=>y[0][0]),ok=Object.values(g).filter(a=>a.length>=2),[a,b]=sample(pick(ok),2);
  const wr=sample(pool.filter(y=>y[0][0]!==a[0][0]),3);
  return mc(`Hvilket ord starter med samme lyd som ${pe(a[1])} <b>${a[0]}</b>?`,pw(b),wr.map(pw),L===1?3:4,{art:true,hint:'Sig det første ord. Hvilken lyd starter det med? Sig så de andre ord.'});
});
const sidsteLyd=mk('sidsteLyd',L=>{
  const x=pick(UL),a=SIDST(x[0]);
  return mc(`Her er ${ae(x)}. Hvilken lyd hører du til sidst?`,a,letterWr(a,3,L),4,{bigEmoji:x[1],hint:'Sig ordet langsomt. Hvilken lyd kommer til allersidst?',explain:`${x[0]} slutter med ${a}.`});
});
const sidsteBillede=mk('sidsteBillede',L=>{
  const g=groupBy(UL,y=>SIDST(y[0])),a=pick(Object.keys(g)),x=pick(g[a]);
  const wr=sample(UL.filter(y=>SIDST(y[0])!==a),4);
  return mc(`Hvilket billede slutter med lyden <b>${a}</b>?`,pw(x),wr.map(pw),L===1?3:4,{art:true,hint:'Sig navnet på hvert billede, og lyt til den sidste lyd.'});
});
const lydBlandet=mk('lydBlandet',L=>Math.random()<.5?forLyd(L):sidsteLyd(L));
const stavelser=mk('stavelser',L=>{
  const x=pick(WD.filter(y=>L===1?y[2]<=2:L===2?y[2]<=3:y[2]>=2)),n=x[2];
  return mc(`Klap ordet <b>${x[0]}</b>. Hvor mange klap er der?`,String(n),['1','2','3','4','5'].filter(y=>+y!==n&&+y<=n+2),L===1?3:4,{bigEmoji:x[1],hint:'Klap ordet langsomt. Hvert klap er en del af ordet. Tæl klappene.',explain:`${x[0]} har ${n} klap.`});
});
const klapFlest=mk('klapFlest',L=>{
  const flest=L!==2||Math.random()<.5;let ws;
  for(let k=0;k<40;k++){ws=sample(WD.filter(y=>L===1?y[2]<=3:true),L===1?3:4);if(new Set(ws.map(y=>y[2])).size===ws.length)break}
  if(new Set(ws.map(y=>y[2])).size<ws.length)ws=[BYW.is,BYW.banan,BYW.elefant];
  const srt=[...ws].sort((a,b)=>a[2]-b[2]),svar=flest?srt[srt.length-1]:srt[0];
  return mc(`Klap hvert ord. Hvilket ord har ${flest?'<b>flest</b>':'<b>færrest</b>'} klap?`,pw(svar),ws.filter(y=>y!==svar).map(pw),ws.length,{art:true,hint:'Klap ét ord ad gangen, og husk antallet. Hvilket ord fik flest eller færrest klap?'});
});

/* ---------- Rim ---------- */
const RIM=[['hus','mus'],['hat','kat'],['sol','stol'],['ko','sko'],['bi','ski'],['is','gris'],['bil','pil'],['hund','mund'],['ben','sten'],['seng','dreng'],['and','sand']];
const rimG=mk('rimG',L=>{
  const p=pick(RIM),fl=Math.random()<.5,a=fl?p[1]:p[0],b=fl?p[0]:p[1],wr=sample(RIM.filter(r=>r!==p).flat(),4);
  if(L>=3)return mc(`Hvilket ord rimer på <b>${a}</b>? Sig ordene højt.`,b,wr,4,{bigEmoji:emo(a),hint:'Rim lyder ens til sidst. Sig ordet og hvert svar, og lyt efter slutningen.',explain:`${a} og ${b} rimer.`});
  return mc(`Hvad rimer på ${pe(emo(a))} <b>${a}</b>? Sig begge ord højt.`,pwx(b),wr.slice(0,L===1?2:3).map(pwx),L===1?3:4,{art:true,hint:'Rim lyder ens til sidst. Sig ordet og hvert billede, og lyt efter slutningen.',explain:`${a} og ${b} rimer.`});
});
const rimJaNej=mk('rimJaNej',L=>{
  const p=pick(RIM),ja=Math.random()<.5;let a=p[0],b=ja?p[1]:pick(RIM.filter(r=>r!==p).flat());if(Math.random()<.5)[a,b]=[b,a];
  return mc(`Rimer <b>${a}</b> og <b>${b}</b>? Sig dem højt.`,ja?'Ja':'Nej',[ja?'Nej':'Ja'],2,{visual:`<div class="emo">${emo(a)} ${emo(b)}</div>`,hint:'Rim lyder ens til sidst, som i hat og kat. Lyt efter slutningen af de to ord.',explain:ja?`${a} og ${b} rimer.`:`${a} og ${b} rimer ikke.`});
});
const rimIkke=mk('rimIkke',L=>{
  const p=pick(RIM),o=pick(RIM.filter(r=>r!==p)),c=pick(o),ws=shuffle([...p,c]);
  return mc('To af ordene rimer. Hvilket ord rimer <b>ikke</b> på de andre?',pwx(c),ws.filter(w=>w!==c).map(pwx),3,{art:true,hint:'Sig alle tre ord. Hvilke to lyder ens til sidst? Det sidste ord er det, der ikke passer.',explain:`${p[0]} og ${p[1]} rimer.`});
});
const rimTekst=(o={})=>mk('rimTekst',L=>{
  const f=s=>RIM.some(r=>r.every(w=>s.ws.some(t=>lc(t.w)===w))),pool=tx(o,f),s=pick(pool),r=RIM.find(rr=>rr.every(w=>s.ws.some(t=>lc(t.w)===w))),ws=uniq(s.ws.map(show));
  const ord=r.slice().sort((a,b)=>ws.indexOf(a)-ws.indexOf(b)),ret=`${ord[0]} og ${ord[1]}`,wr=[];
  ws.forEach((a,i)=>ws.forEach((b,j)=>{if(i<j&&!(r.includes(a)&&r.includes(b)))wr.push(`${a} og ${b}`)}));
  return mc(`Hør: <i>${s.plain}</i> Hvilke to ord rimer?`,ret,wr,L===1?3:4,Object.assign(bilde(s),{hint:'Sig sætningen langsomt. Hvilke to ord lyder ens til sidst?',explain:`${r[0]} og ${r[1]} rimer.`}));
});

/* ---------- Bogstaver i ord ---------- */
const manglerG=mk('manglerG',L=>{
  const x=pick(L===1?LYD1:L===2?WD.filter(y=>y[0].length>=3&&y[0].length<=5):WD.filter(y=>y[0].length>=4)),o=x[0],idx=[...o].map((c,i)=>i);
  let cand=L===1?[0]:L===2?idx.filter(i=>VOK.includes(o[i])):idx;if(!cand.length)cand=idx;
  const i=pick(cand),c=o[i],pool=VOK.includes(c)?VOK.filter(y=>y!==c):KON.filter(y=>y!==c);
  return mc(`${L<3?`Hør ordet <b>${o}</b>. `:''}Hvilket bogstav mangler? ${gapW(o,i)}`,c,sample(pool,3),4,{bigEmoji:x[1],hint:'Sig ordet langsomt, og lyt efter hver lyd. Hvilken lyd mangler?',explain:`Ordet er ${o}.`});
});
const taelBog=mk('taelBog',L=>{
  const nm=Math.random()<.3,x=nm?[pick(NAVNE0),'🧒']:pick(WD.filter(y=>L===1?y[0].length<=4:L===2?y[0].length<=6:true)),n=x[0].length;
  const wr=uniq([n-1,n+1,n+2,n-2].filter(v=>v>=1&&v!==n)).map(String);
  return mc(`Hvor mange bogstaver er der i ${nm?'navnet':'ordet'} <b>${x[0]}</b>? Peg på ét bogstav ad gangen.`,String(n),wr,4,{bigEmoji:x[1],hint:'Peg på bogstaverne et ad gangen og tæl dem. Husk at tælle alle.',explain:`${x[0]} har ${n} bogstaver.`});
});
const laengstG=mk('laengstG',L=>{
  let ws;for(let k=0;k<60;k++){ws=sample(WD,L===1?3:4);const ls=ws.map(y=>y[0].length).sort((a,b)=>b-a);if(ls[0]-ls[1]>=(L===1?3:1))break}
  const m=Math.max(...ws.map(y=>y[0].length)),a=ws.find(y=>y[0].length===m);
  if(ws.filter(y=>y[0].length===m).length>1)ws=[BYW.is,BYW.sol,BYW.elefant];
  const svar=ws.find(y=>y[0].length===Math.max(...ws.map(z=>z[0].length)));
  return mc('Hvilket ord er <b>længst</b>? Tæl bogstaverne i hvert ord.',pw(svar),ws.filter(y=>y!==svar).map(pw),ws.length,{art:true,hint:'Tæl bogstaverne i hvert ord. Det med flest bogstaver er længst.'});
});
const skrivForste=mk('skrivForste',L=>{
  const x=pick(L===1?LYD1:L===2?FL.filter(y=>y[2]<=2):FL);
  return q.text(`Her er ${ae(x)}. Skriv det første bogstav i ordet.`,x[0][0],{bigEmoji:x[1],hint:'Sig ordet langsomt. Hvilken lyd hører du først? Skriv bogstavet for den lyd.',explain:`${x[0]} starter med ${x[0][0]}.`});
});
const skrivOrdG=mk('skrivOrdG',L=>{
  const x=pick(L===1?LYD1.filter(y=>y[0].length<=3):L===2?LYDR.filter(y=>y[0].length<=5):LYDR.concat(WD.filter(y=>y[2]===2&&y[0].length<=6&&okFirst(y[0]))));
  return q.text(`Hvad er det? ${L<3?`Det starter med ${x[0][0]}. `:''}Skriv ordet.`,x[0],{bigEmoji:x[1],hint:'Sig ordet langsomt, og skriv lyd for lyd. Hvilket bogstav hører til hver lyd?',explain:`Ordet staves ${x[0]}.`});
});
const vokalG=mk('vokalG',L=>{
  if(L===1){const a=pick(VOK.filter(x=>x!=='y')),k=sample(KON,3);return mc('Hvilket bogstav er en <b>vokal</b>?',a,k,4,{hint:'Vokaler er a, e, i, o, u, y, æ, ø og å. Resten er konsonanter.',explain:'Vokalerne er a, e, i, o, u, y, æ, ø og å.'})}
  if(L===2){const k=pick(KON),v=sample(VOK.filter(x=>x!=='y'),3);return mc('Hvilket bogstav er <b>ikke</b> en vokal?',k,v,4,{hint:'Vokaler er a, e, i, o, u, y, æ, ø og å. Hvilket bogstav hører ikke til dem?',explain:`${k} er en konsonant.`})}
  const x=pick(WD.filter(y=>y[0].length>=3&&y[0].length<=7)),n=[...x[0]].filter(c=>VOK.includes(c)).length;
  return mc(`Hvor mange vokaler er der i ordet <b>${x[0]}</b>?`,String(n),['0','1','2','3','4'].filter(y=>+y!==n&&+y<=n+2),4,{bigEmoji:x[1],hint:'Vokaler er a, e, i, o, u, y, æ, ø og å. Tæl dem i ordet.',explain:`${x[0]} har ${n} vokaler.`});
});
const bdpBogstav=mk('bdpBogstav',L=>{
  const a=pick(['b','d','p']),stor=Math.random()<.4,f=x=>stor?x.toUpperCase():x,wr=(L>=3?['b','d','p','q']:['b','d','p']).filter(x=>x!==a);
  return mc('Hvilket bogstav er det? Se godt efter.',f(a),wr.map(f),L>=3?4:3,{visual:bigL(f(a)),hint:'b har en stok og en mave til højre. d har maven til venstre. p har stokken nedad.',explain:`Det er bogstavet ${f(a)}.`});
});
const bdpOrd=mk('bdpOrd',L=>{
  const pool=WD.filter(y=>/[bdp]/.test(y[0])&&y[0].length<=(L===1?4:8)),x=pick(pool),o=x[0],idx=[...o].map((c,i)=>i).filter(i=>'bdp'.includes(o[i])),i=L===1&&'bdp'.includes(o[0])?0:pick(idx),c=o[i];
  return mc(`${L<3?`Hør ordet <b>${o}</b>. `:''}Hvilket bogstav mangler? ${gapW(o,i)}`,c,['b','d','p'].filter(y=>y!==c),3,{bigEmoji:x[1],hint:'b har en stok og en mave til højre. d har maven til venstre. p har stokken nedad.',explain:`Ordet er ${o}.`});
});
const alfG=mk('alfG',L=>{
  if(L===1){const i=Math.floor(Math.random()*20),a=ALF[i];return mc(`Hvilket bogstav kommer <b>efter</b> ${a}?`,ALF[i+1],sample(ALF.filter(x=>x!==ALF[i+1]&&x!==a),3),4,{hint:'Syng alfabetet fra a, og stop ved bogstavet.',explain:`Efter ${a} kommer ${ALF[i+1]}.`})}
  if(L===2){const i=1+Math.floor(Math.random()*20),a=ALF[i];return mc(`Hvilket bogstav kommer <b>før</b> ${a}?`,ALF[i-1],sample(ALF.filter(x=>x!==ALF[i-1]&&x!==a),3),4,{hint:'Syng alfabetet fra a, og stop lige før bogstavet.',explain:`Før ${a} kommer ${ALF[i-1]}.`})}
  const i=1+Math.floor(Math.random()*22),r=ALF.slice(i-1,i+3).map((x,j)=>j===1?`<span class="gap">_</span>`:x).join(' ');
  return mc(`Hvilket bogstav mangler i rækken? <b class="gapw">${r}</b>`,ALF[i],sample(ALF.filter(x=>x!==ALF[i]),3),4,{hint:'Syng alfabetet, og lyt efter, hvilket bogstav der mangler.',explain:`Der mangler ${ALF[i]}.`});
});
const alfOrdenG=mk('alfOrdenG',L=>{
  const forst=L<3||Math.random()<.5;let ws;
  if(L<3){ws=null;for(let k=0;k<50&&!ws;k++){const a=sample(WD.filter(y=>y[0].length<=6),L===1?3:4);if(new Set(a.map(y=>y[0][0])).size===a.length)ws=a}}
  else{const g=Object.values(groupBy(WD.filter(y=>y[0][0]==='b'||y[0][0]==='s'||y[0][0]==='k'||y[0][0]==='h'||y[0][0]==='p'),y=>y[0][0])).map(a=>sample(a,4));ws=null;for(const a of shuffle(g)){const b=sample(a,3);if(new Set(b.map(y=>y[0][1])).size===3){ws=b;break}}}
  if(!ws)ws=[BYW.bil,BYW.kat,BYW.sol];
  const srt=[...ws].sort((a,b)=>a[0].localeCompare(b[0],'da')),svar=forst?srt[0]:srt[srt.length-1];
  return mc(`Hvilket ord står <b>${forst?'først':'sidst'}</b> i alfabetet?`,pw(svar),ws.filter(y=>y!==svar).map(pw),ws.length,{art:true,hint:L<3?'Se på det første bogstav i hvert ord. Hvilket kommer først eller sidst i alfabetet?':'Ordene starter med samme bogstav. Se på det andet bogstav.'});
});

/* ---------- Ordforråd ---------- */
const MOD=[['stor','🐘','lille','🐭'],['varm','🔥','kold','🧊'],['op','⬆️','ned','⬇️'],['glad','😊','ked','😢'],['dag','☀️','nat','🌙'],['hurtig','🐆','langsom','🐢'],['tung','🪨','let','🪶'],['åben','🔓','lukket','🔒'],['lys','💡','mørk','🌑'],['våd','💦','tør','🏜️']];
const MOD3=[['lang','kort'],['tyk','tynd'],['blød','hård'],['ren','beskidt'],['ung','gammel'],['rig','fattig'],['foran','bagved'],['inde','ude']];
const modsat=mk('modsat',L=>{
  const p=pick(MOD),fl=Math.random()<.5,a=fl?p[2]:p[0],b=fl?p[0]:p[2],e=fl?p[3]:p[1];
  const andre=MOD.filter(r=>r!==p).flatMap(r=>[r[0],r[2]]);
  if(L>=3&&Math.random()<.5){const r=pick(MOD3),f2=Math.random()<.5,x=f2?r[1]:r[0],y=f2?r[0]:r[1];return mc(`Hvad er det modsatte af <b>${x}</b>?`,y,sample(MOD3.filter(z=>z!==r).flat(),3),4,{hint:'Tænk på en ting, der er det stik modsatte. Hvad kalder du den?',explain:`${x} og ${y} er modsætninger.`})}
  return mc(`Hvad er det modsatte af <b>${a}</b>?`,b,sample(andre,3),L===1?3:4,{bigEmoji:e,hint:'Det modsatte er det stik modsatte. Tænk på noget, der er helt anderledes.',explain:`${a} og ${b} er modsætninger.`});
});
const FARVE=[['rød','🔴'],['blå','🔵'],['grøn','🟢'],['gul','🟡'],['orange','🟠'],['lilla','🟣'],['sort','⚫'],['hvid','⚪'],['brun','🟤']];
const FT=[['et æble','🍎','rød'],['en banan','🍌','gul'],['en tomat','🍅','rød'],['en citron','🍋','gul'],['en gulerod','🥕','orange'],['sne','❄️','hvid'],['græs','🌿','grøn'],['en frø','🐸','grøn'],['solen','☀️','gul'],['en drue','🍇','lilla'],['en bjørn','🐻','brun'],['en agurk','🥒','grøn'],['mælk','🥛','hvid'],['en appelsin','🍊','orange'],['et jordbær','🍓','rød'],['en brandbil','🚒','rød']];
const farveG=mk('farveG',L=>{
  const [t,e,f]=pick(L===1?FT.slice(0,10):FT),cf=c=>`${pe(c[1])} ${c[0]}`,fa=FARVE.find(c=>c[0]===f);
  return mc(`Hvilken farve har <b>${t}</b>?`,cf(fa),FARVE.filter(c=>c[0]!==f).slice(0).sort(()=>Math.random()-.5).slice(0,3).map(cf),L===1?3:4,{bigEmoji:e,art:true,hint:'Se godt på billedet. Hvilken farve er det mest?'});
});
const KAT={dyr:['kat','hund','ko','gris','hest','mus','fugl','ræv','frø','bi','hval','bjørn'],frugt:['æble','pære','banan','citron','melon','jordbær','appelsin','ananas'],'køretøjer':['bil','bus','tog','cykel','skib','traktor','helikopter','ambulance'],'tøj':['sok','sko','hat','jakke','bukser','kjole'],mad:['is','kage','pizza','ost','chokolade'],'dele af kroppen':['næse','øre','hånd','fod','mund','ben','tand']};
const KLAB={dyr:'et dyr',frugt:'frugt','køretøjer':'noget, man kan køre i','tøj':'tøj',mad:'mad','dele af kroppen':'en del af kroppen'};
const kategori=mk('kategori',L=>{
  const ks=Object.keys(KAT),k=pick(ks),andre=ks.filter(x=>x!==k);
  if(L===1){const o=sample(andre,3).map(x=>pick(KAT[x]));return mc(`Hvilket billede er ${KLAB[k]}?`,pwx(pick(KAT[k])),o.map(pwx),4,{art:true,hint:'Sig navnet på hvert billede. Hvilket hører til?'})}
  if(L===2){const tre=sample(KAT[k],3),c=pick(KAT[pick(andre)]),ws=[...tre,c];return mc('Tre af billederne hører sammen. Hvilket billede hører <b>ikke</b> med?',pwx(c),tre.map(pwx),4,{art:true,hint:'Sig navnet på alle billederne. Hvad er tre af dem? Hvilket er noget andet?'})}
  const tre=sample(KAT[k],3);return mc(`Hvad er ${tre.join(', ')}?`,Object.keys(KLAB).includes(k)?k:k,sample(andre,3),4,{hint:'Tænk på, hvad de tre alle er. Hvad hører de sammen i? Se på mulighederne.',explain:`De er alle sammen ${KLAB[k]}.`});
});
const VR=[['😴','sover'],['🏃','løber'],['🍽️','spiser'],['💃','danser'],['🏊','svømmer'],['🎤','synger'],['📖','læser'],['🚴','cykler'],['😂','griner'],['😢','græder'],['🦘','hopper'],['✍️','skriver']];
const hvadGor=mk('hvadGor',L=>{
  const [e,v]=pick(VR),wr=VR.filter(x=>x[1]!==v).map(x=>x[1]);
  if(L>=3){const n=pick(NAVNE0);return mc(`Hvilket gøre-ord passer? <i>${n} <span class="gap">?</span>.</i>`,v,sample(wr,3),4,{bigEmoji:e,hint:'Se på billedet. Hvad gør personen? Sig det som et gøre-ord.',explain:`${n} ${v}.`})}
  return mc('Hvad gør hun?',`Hun ${v}`,sample(wr,L===1?2:3).map(x=>`Hun ${x}`),L===1?3:4,{bigEmoji:e,hint:'Se på billedet. Hvad gør man på det?'});
});
/* ---------- Over/under, før/efter ---------- */
const SCN=[['⚽','bolden','🪑','stolen'],['🐦','fuglen','🌳','træet'],['🐱','katten','🛏️','sengen'],['🐭','musen','🧀','osten'],['🎩','hatten','🐶','hunden'],['🍎','æblet','🍽️','tallerkenen'],['🐸','frøen','🪨','stenen'],['🎈','ballonen','🏠','huset'],['☂️','paraplyen','🪑','stolen']];
const overUnder=mk('overUnder',L=>{
  const [ea,a,eb,b]=pick(SCN),ty=pick(['over','under','side']),st='<div class="emo" style="font-size:56px;line-height:1.15">',
    vis=ty==='over'?`${st}${ea}<br>${eb}</div>`:ty==='under'?`${st}${eb}<br>${ea}</div>`:`${st}${ea} ${eb}</div>`;
  if(L>=3&&ty!=='side'){const top=ty==='over';return mc(top?'Se på billedet. Hvad er <b>øverst</b>?':'Se på billedet. Hvad er <b>nederst</b>?',top?a:b,[top?b:a,...sample(SCN.map(x=>x[1]).filter(x=>x!==a&&x!==b),2)],3,{visual:vis,hint:'Se på billedet. Øverst er oppe, og nederst er nede.'})}
  const lab={over:`over ${b}`,under:`under ${b}`,side:`ved siden af ${b}`};
  return mc(`Se på billedet. Hvor er <b>${a}</b>?`,lab[ty],Object.keys(lab).filter(k=>k!==ty).map(k=>lab[k]),3,{visual:vis,hint:'Er den ene ting oppe, nede eller ved siden af? Se godt på billedet.',explain:`Billedet viser, at ${a} er ${lab[ty]}.`});
});
const SEQ=[['🥚','ægget','🐣','kyllingen'],['🌱','frøet','🌷','blomsten'],['🐛','larven','🦋','sommerfuglen'],['👶','babyen','🧒','barnet'],['🌅','morgenen','🌙','natten'],['🥣','morgenmaden','🍝','aftensmaden']];
const TRI=[['🥚','ægget','🐣','kyllingen','🐔','hønen'],['🌱','frøet','🌿','planten','🌷','blomsten'],['🌅','morgenen','☀️','middagen','🌙','natten']];
const foerEfter=mk('foerEfter',L=>{
  if(L>=3){const t=pick(TRI),i=pick([0,1,2]),k=['først','i midten','sidst'];const vis=`<div class="emo" style="font-size:56px">${t[0]} ${t[2]} ${t[4]}</div>`;
    return mc(`Hvad kommer <b>${k[i]}</b>? Tænk på, hvad der sker i rækkefølge.`,t[i*2+1],[0,1,2].filter(j=>j!==i).map(j=>t[j*2+1]),3,{visual:vis,hint:'Tænk på, hvad der sker først, hvad der sker bagefter, og hvad der sker til sidst.'})}
  const s=pick(SEQ),fst=Math.random()<.5;
  return mc(`Hvad sker <b>${fst?'først':'bagefter'}</b>?`,fst?s[1]:s[3],[fst?s[3]:s[1]],2,{visual:`<div class="emo" style="font-size:64px">${s[0]} ${s[2]}</div>`,hint:'Tænk på, hvad der sker først, og hvad der sker bagefter.'});
});
const DAGE=['mandag','tirsdag','onsdag','torsdag','fredag','lørdag','søndag'];
const dagG=mk('dagG',L=>{
  if(L===1){const i=Math.floor(Math.random()*6);return mc(`Hvilken dag kommer <b>efter</b> ${DAGE[i]}?`,DAGE[i+1],sample(DAGE.filter(x=>x!==DAGE[i+1]&&x!==DAGE[i]),3),4,{hint:'Sig ugens dage i rækkefølge, og stop ved dagen.'})}
  if(L===2){const i=1+Math.floor(Math.random()*6);return mc(`Hvilken dag kommer <b>før</b> ${DAGE[i]}?`,DAGE[i-1],sample(DAGE.filter(x=>x!==DAGE[i-1]&&x!==DAGE[i]),3),4,{hint:'Sig ugens dage i rækkefølge, og stop lige før dagen.'})}
  const i=1+Math.floor(Math.random()*5);return mc(`Hvilken dag ligger <b>mellem</b> ${DAGE[i-1]} og ${DAGE[i+1]}?`,DAGE[i],sample(DAGE.filter(x=>x!==DAGE[i]),3),4,{hint:'Sig ugens dage i rækkefølge. Hvilken dag ligger midt imellem?'});
});

/* ---------- Lyt og svar ---------- */
const MOOD=[['glad','😊'],['ked','😢'],['træt','😴'],['sulten','😋'],['bange','😨'],['vred','😠']];
const FOOD=['is','kage','banan','æble','pære','pizza','melon'];
const COLA=[['rød','rødt'],['blå','blåt'],['grøn','grønt'],['gul','gult']];
const lytSaet=mk('lytSaet',L=>{
  const ns=sample(NAVNE0,6),[n1,n2]=ns;
  if(L===1&&Math.random()<.3||(L===2&&Math.random()<.2)){const [a,e]=pick(MOOD);return mc(`Hør: <i>${n1} er ${a}.</i> Hvordan er ${n1}?`,`${pe(e)} ${a}`,MOOD.filter(m=>m[0]!==a).map(m=>`${pe(m[1])} ${m[0]}`),L===1?3:4,{art:true,hint:'Lyt efter det ord, der siger, hvordan personen har det.'})}
  const vb=pick(['har','ser','spiser']),pool=vb==='spiser'?FOOD.map(x=>BYW[x]):WD.filter(x=>x[2]<=2&&x[0].length<=5&&!FOOD.includes(x[0]));
  const [w1,w2]=sample(pool,2);
  if(L===1){const hvem=Math.random()<.5,s=`${n1} ${vb} ${ae(w1)}.`;
    return hvem?mc(`Hør: <i>${s}</i> Hvem ${vb} ${ae(w1)}?`,n1,ns.slice(1,4),4,{bigEmoji:w1[1],hint:'Lyt efter navnet i sætningen.'}):mc(`Hør: <i>${s}</i> Hvad ${vb} ${n1}?`,pw(w1),sample(pool.filter(x=>x!==w1),3).map(pw),4,{art:true,hint:'Lyt efter, hvad personen har, ser eller spiser.'})}
  if(L===2){const s=`${n1} ${vb} ${ae(w1)}. ${n2} ${vb} ${ae(w2)}.`,hvem=Math.random()<.5;
    return hvem?mc(`Hør: <i>${s}</i> Hvem ${vb} ${ae(w2)}?`,n2,[n1,...ns.slice(2,5)],4,{bigEmoji:w1[1]+' '+w2[1],hint:'Lyt efter begge sætninger. Hvem hører til tingen?'}):mc(`Hør: <i>${s}</i> Hvad ${vb} ${n1}?`,pw(w1),[pw(w2),...sample(pool.filter(x=>x!==w1&&x!==w2),2).map(pw)],4,{art:true,hint:'Lyt efter begge sætninger. Hvad hører til personen?'})}
  const tp=pick(WD.filter(x=>x[2]<=2&&x[0].length<=5&&!FOOD.includes(x[0]))),[c1,c2]=sample(COLA,2),f=(x,c)=>x[3]==='en'?c[0]:c[1];
  const s=`${n1} har ${tp[3]} ${f(tp,c1)} ${tp[0]}. ${n2} har ${tp[3]} ${f(tp,c2)} ${tp[0]}.`;
  return mc(`Hør: <i>${s}</i> Hvem har ${tp[3]} ${f(tp,c2)} ${tp[0]}?`,n2,[n1,...ns.slice(2,5)],4,{bigEmoji:tp[1],hint:'Lyt efter farven i hver sætning. Hvem har den farve?'});
});
const KINDQ={e:['Hvem handler det om?','Hvem er det, der gør noget?'],n:['Hvilket ord er en ting, et dyr eller et menneske?','Hvilket af ordene er navnet på noget, man kan se?'],u:['Hvilket ord fortæller, hvad nogen gør?','Hvilket af ordene er noget, man gør?'],t:['Hvilket ord fortæller, hvordan noget er?','Hvilket ord siger noget om, hvordan noget er?']};
const PRON=/^(den|det|de|hun|han|vi|jeg|du|mig|dig|ham|hende|os|dem)$/i;
const lytTekst=(o={})=>mk('lytTekst',L=>{
  const kinds=L===1?['e','n']:L===2?['n','u']:['u','t','n'];
  for(let z=0;z<30;z++){
    const kd=pick(kinds),pool=tx(o,s=>!HARQ(s)&&s.ws.length>=3&&s.toks.some(t=>t.k===kd)),s=pick(pool),t=s.toks.find(x=>x.k===kd);
    if(!t)continue;
    const okW=x=>kd==='e'?x.k==='e':kd==='n'?(x.k==='u'||x.k==='t'||(!x.k&&!PRON.test(x.w)&&x.w.length>=2)):kd==='u'?(x.k==='n'||x.k==='t'||(!x.k&&!PRON.test(x.w)&&x.w.length>=3)):(x.k==='n'||x.k==='u');
    const ans=show(t);let wr=uniq(s.ws.filter(x=>x!==t&&okW(x)).map(show)).filter(x=>x!==ans);
    if(kd==='e')wr=uniq([...wr,...NAVNE.filter(n=>n!==ans)]);
    else wr=uniq([...wr,...ALLS.flatMap(x=>x.ws.filter(y=>okW(y)).map(show))]).filter(x=>x!==ans&&!/^(er|har|og|i|på|en|et)$/.test(x)||false);
    wr=wr.filter(x=>x!==ans);
    if(wr.length<2)continue;
    return mc(`Hør: <i>${s.plain}</i> ${pick(KINDQ[kd])}`,ans,wr,L===1?3:4,Object.assign(kd==='n'?{}:bilde(s),{hint:kd==='e'?'Lyt efter navnet i sætningen. Hvem gør noget?':kd==='n'?'Er det en ting, et dyr eller et menneske? Så er det et ting-ord.':kd==='u'?'Hvad sker der? Det ord fortæller, hvad nogen gør.':'Det ord fortæller, hvordan noget er: stort, lille, rødt eller glad.'}));
  }
  return mc('Hør: <i>Bo har en hat.</i> Hvem handler det om?','Bo',['Ida','Max','Mia'],4,{hint:'Lyt efter navnet i sætningen.'});
});
const KINDL={e:['alle <b>navne</b>','Navne er ord for bestemte personer. De starter med stort.'],n:['alle <b>ting-ord</b>. Det er ord for ting, dyr og mennesker','Er det en ting, et dyr eller et menneske? Så er det et ting-ord.'],u:['alle <b>gøre-ord</b>. Det er ord for noget, man gør','Hvad gør personen? Det ord fortæller, hvad der sker.'],t:['alle <b>hvordan-ord</b>. Det er ord for, hvordan noget er','Ordet fortæller, hvordan noget er: stort, lille, rødt eller glad.']};
const trykK=(k,o={})=>mk('trykK_'+k,L=>{
  const pool=tx(o,s=>!HARQ(s)&&s.toks.some(t=>t.k===k)),s=pick(pool),ss=L>=3&&s.tx.ss[s.si+1]&&s.tx.ss[s.si+1].toks.some(t=>t.k===k)?[s,s.tx.ss[s.si+1]]:[s],toks=ss.flatMap(x=>x.toks);
  const w=W.tryk(`Hør: <i>${ss.map(x=>x.plain).join(' ')}</i> Tryk på ${KINDL[k][0]}.`,toks.map(t=>t.w),toks.map(t=>t.k===k),{hint:KINDL[k][1]});
  return k==='n'?w:Object.assign(w,bilde(ss[0]));
});
const forlydTekst=(o={})=>mk('forlydTekst',L=>{
  const uniqF=(s,t,f)=>s.ws.filter(x=>f(x.w)===f(t.w)).length===1,fst=w=>w[0].toLowerCase();
  const pool=tx(o,s=>!HARQ(s)&&s.ws.length>=3&&s.ws.some(t=>okFirst(t.w)&&uniqF(s,t,fst))),s=pick(pool),t=pick(s.ws.filter(x=>okFirst(x.w)&&uniqF(s,x,fst))),a=fst(t.w);
  const opts=uniq(s.ws.map(show));
  return mc(`Hør: <i>${s.plain}</i> Hvilket ord starter med lyden <b>${a}</b>?`,show(t),opts.filter(x=>x!==show(t)),Math.min(L===1?3:4,opts.length),Object.assign(bilde(s),{hint:'Sig sætningen langsomt. Hvilket ord starter med den lyd?'}));
});
const slutTekst=(o={})=>mk('slutTekst',L=>{
  const OKL='stlnrkpmbf',lst=w=>w[w.length-1].toLowerCase(),uniqL=(s,t)=>s.ws.filter(x=>lst(x.w)===lst(t.w)).length===1;
  const pool=tx(o,s=>!HARQ(s)&&s.ws.length>=3&&s.ws.some(t=>OKL.includes(lst(t.w))&&uniqL(s,t))),s=pick(pool),t=pick(s.ws.filter(x=>OKL.includes(lst(x.w))&&uniqL(s,x))),a=lst(t.w),opts=uniq(s.ws.map(show));
  return mc(`Hør: <i>${s.plain}</i> Hvilket ord slutter med lyden <b>${a}</b>?`,show(t),opts.filter(x=>x!==show(t)),Math.min(4,opts.length),Object.assign(bilde(s),{hint:'Sig sætningen langsomt. Hvilket ord slutter med den lyd?'}));
});
const ordTael=(o={})=>mk('ordTael',L=>{
  let pool=tx(o,s=>!HARQ(s)&&(L===1?s.ws.length<=3:L===2?s.ws.length>=3&&s.ws.length<=4:s.ws.length>=3));if(pool.length<3)pool=SS(o).filter(s=>!HARQ(s));
  const s=pick(pool),n=s.ws.length,fr=pick(['Hvor mange ord er der i sætningen?','Tæl ordene i sætningen. Hvor mange er der?']);
  return mc(`Hør: <i>${s.plain}</i> ${fr}`,String(n),['2','3','4','5','6'].filter(x=>+x!==n&&Math.abs(+x-n)<=2),4,Object.assign(bilde(s),{hint:'Sig sætningen langsomt, og peg på ét ord ad gangen. Tæl, hvor mange gange du peger.',explain:`Der er ${n} ord.`}));
});
const ordPlads=(o={})=>mk('ordPlads',L=>{
  const pool=tx(o,s=>!HARQ(s)&&s.ws.length>=3),s=pick(pool),ws=s.ws.map(show);let spm,ans;
  if(L<3||Math.random()<.4){const fst=Math.random()<.5;spm=`Hvilket ord kommer <b>${fst?'først':'sidst'}</b> i sætningen?`;ans=fst?ws[0]:ws[ws.length-1]}
  else{const i=Math.floor(Math.random()*(ws.length-1));spm=`Hvilket ord kommer lige <b>efter</b> ordet ${ws[i]}?`;ans=ws[i+1]}
  const wr=uniq(ws).filter(x=>x!==ans);
  return mc(`Hør: <i>${s.plain}</i> ${spm}`,ans,wr,Math.min(L===1?3:4,wr.length+1),Object.assign(bilde(s),{hint:'Sig sætningen langsomt. Peg på ordene ét ad gangen.'}));
});
const trykBogstav=mk('trykBogstav',L=>{
  const pool=WD.filter(x=>L===1?x[0].length<=4:L===2?x[0].length<=6:x[0].length>=5&&x[0].length<=9),x=pick(pool),o=x[0],a=pick([...o]);
  const w=W.tryk(`Hør ordet <b>${o}</b>. Tryk på alle bogstaverne <b>${a}</b> i ordet.`,[...o],[...o].map(c=>c===a),{hint:'Sig ordet langsomt. Kig på bogstaverne ét ad gangen. Hvilke er ens med det bogstav, du leder efter?'});
  return Object.assign(w,{bigEmoji:x[1]});
});
const trykVokaler=mk('trykVokaler',L=>{
  const x=pick(WD.filter(y=>L===1?y[0].length<=4:L===2?y[0].length<=6:y[0].length>=5&&y[0].length<=9)),o=x[0];
  const w=W.tryk(`Hør ordet <b>${o}</b>. Tryk på alle <b>vokalerne</b> i ordet.`,[...o],[...o].map(c=>VOK.includes(c)),{hint:'Vokaler er a, e, i, o, u, y, æ, ø og å. Tryk på dem i ordet.'});
  return Object.assign(w,{bigEmoji:x[1]});
});
const fejlBogstav=mk('fejlBogstav',L=>{
  const par=pick([['b','d'],['d','b'],['p','b'],['b','p'],['d','p'],['p','d'],['m','n'],['n','m'],['u','n']]),n=L===1?4:5,i=Math.floor(Math.random()*n),r=[...Array(n)].map((_,j)=>j===i?par[1]:par[0]);
  return mc('Et af bogstaverne er forskelligt fra de andre. Hvilket bogstav er det?',par[1],[par[0]],2,{visual:`<div class="emo cnt" style="letter-spacing:10px">${r.join(' ')}</div>`,hint:'Peg på bogstaverne ét ad gangen. Hvilket bogstav ligner ikke de andre?'});
});
const odd1Lyd=mk('odd1Lyd',L=>{
  const g=Object.values(groupBy(FL,x=>x[0][0])).filter(a=>a.length>=3),t=sample(pick(g),3),a=t[0][0][0],c=pick(FL.filter(x=>x[0][0]!==a));
  return mc('Tre af ordene starter med samme lyd. Hvilket ord starter med en <b>anden</b> lyd?',pw(c),t.map(pw),4,{art:true,hint:'Sig alle ordene højt. Hvilken lyd starter de fleste med? Hvilket ord starter med en anden?',explain:`De andre starter med ${a}.`});
});

/* ---------- Avanceret: læse og skrive lydrette ord, sætninger, en/et, ting-ord og gøre-ord ---------- */
const laesBillede=mk('laesBillede',L=>{
  const pool=L>=3?LYDR:LYD1,x=pick(pool),o=sample(pool.filter(y=>y!==x),3);
  return mc(`Læs ordet: <b class="laesord">${x[0]}</b>. Hvilket billede passer?`,pe(x[1]),o.map(y=>pe(y[1])),4,{art:true,noRead:true,hint:'Sig lydene i ordet én ad gangen, og sæt dem sammen til ét ord.',explain:`Der står ${x[0]}.`});
});
const ligner=(x,pool)=>{const o=pool.filter(y=>y!==x),a=o.filter(y=>y[0].length===x[0].length||y[0][0]===x[0][0]);return sample(uniq([...sample(a,3),...sample(o,3)]),3)};
const hvilketOrd=mk('hvilketOrd',L=>{
  const pool=L>=3?LYDR:LYD1,x=pick(pool),o=ligner(x,pool);
  return mc('Hvilket ord passer til billedet? Læs alle ordene.',x[0],o.map(y=>y[0]),4,{bigEmoji:x[1],noRead:true,hint:'Sig lydene i hvert ord langsomt. Hvilket ord passer til billedet?'});
});
const hulBillede=mk('hulBillede',L=>{
  const x=pick(WD.filter(y=>y[2]<=2&&y[0].length<=5)),n=pick(NAVNE0),s=pick([`${n} har ${x[3]} <span class="gap">?</span>.`,`${n} ser ${x[3]} <span class="gap">?</span>.`,`Se ${x[3]} <span class="gap">?</span>!`]);
  const o=sample(WD.filter(y=>y[3]===x[3]&&y[0]!==x[0]&&y[2]<=2&&y[0].length<=5),3);
  return mc(`Hvilket ord mangler? <i>${s}</i>`,x[0],o.map(y=>y[0]),4,{bigEmoji:x[1],hint:'Se på billedet. Hvad er det? Sig sætningen med ordet i.',explain:`Det er ${ae(x)}.`});
});
const RS3=['Bo har is.','Se en sol.','Ida er glad.','Far kører bil.','Mor bager kage.','Vi spiser is.','Hun ser Bo.','Han har hat.','Katten sover.','Vi leger nu.'];
const raekkeK=(o={})=>mk('raekkeK',L=>{
  const ts=ALLS.filter(s=>!HARQ(s)&&s.ws.length===(L>=3?4:3)&&/[.]$/.test(s.plain)&&!s.toks.some(t=>t.w==='og')).map(s=>s.plain);
  const pool=L>=3?ts:[...RS3,...ts.filter(x=>x.split(' ').length===3)],s=pick(pool),end=s.slice(-1),ws=s.slice(0,-1).split(' '),vis=w=>NAVNE.includes(w)?w:lc(w),V=ws.map(vis);
  let bl;for(let k=0;k<30;k++){bl=shuffle(V);if(bl.join()!==V.join())break}
  const wr=[];for(let k=0;k<80&&wr.length<3;k++){const a=shuffle(V),x=cap(a.join(' '))+end;const xs=NAVNE.includes(a[0])?a.join(' ')+end:x;if(xs!==s&&!wr.includes(xs)&&!/^(en|et) /i.test(xs))wr.push(xs)}
  return mc(`Sæt ordene i den rigtige rækkefølge: <b>${bl.join(' · ')}</b>`,s,wr,4,{noRead:true,bigEmoji:bildeStr(s)||undefined,hint:'Hvem gør noget? Det ord kommer først. Så kommer det, de gør.'});
});
const retSaet=(o={})=>mk('retSaet',L=>{
  const s=pick(tx(o,x=>!HARQ(x)&&x.ws.length<=5&&/[.]$/.test(x.plain))),p=s.plain,fl=x=>x[0].toLowerCase()+x.slice(1);
  const navnInde=s.toks.find((t,i)=>t.k==='e'&&i>0&&!/^[.,]$/.test(t.w));
  const wr=[fl(p),p.slice(0,-1),fl(p.slice(0,-1)),p.slice(0,-1)+'?'];
  if(navnInde)wr.push(p.replace(navnInde.w,fl(navnInde.w)));
  const wr2=uniq(wr).filter(x=>x!==p);
  return mc('Hvilken sætning er skrevet rigtigt?',p,wr2,4,{noRead:true,bigEmoji:bildeStr(p)||undefined,hint:'En sætning starter med stort bogstav og slutter med punktum. Navne skrives også med stort.',explain:'Sætningen starter med stort og slutter med punktum.'});
});
const navnSt=mk('navnSt',L=>{
  const s=pick(ALLS.filter(x=>!HARQ(x)&&x.ws.length>=3&&x.toks.some(t=>t.k==='e')&&/[.]$/.test(x.plain))),n=s.toks.find(t=>t.k==='e'),vis=s.ws.map(t=>lc(t.w)).join(' ')+s.plain.slice(-1);
  const wr=uniq(s.ws.filter(t=>t.k!=='e').map(t=>lc(t.w)));
  return mc(`Hvilket ord skal skrives med stort, fordi det er et navn? <i>${vis}</i>`,lc(n.w),wr,Math.min(4,wr.length+1),{bigEmoji:bildeStr(s.plain)||undefined,hint:'Et navn hører til en bestemt person eller et bestemt dyr. Det skrives med stort bogstav.',explain:`${n.w} er et navn.`});
});
const SPM=[['hvad hedder du','?'],['jeg hedder ida','.'],['pas på','!'],['er du glad','?'],['se en sol','.'],['hold op','!'],['hvor bor du','?'],['bo har en hat','.'],['kom her','!'],['har du en kat','?'],['jeg ser en bil','.'],['stop','!']];
const TEGNL={'.':'et punktum','?':'et spørgsmålstegn','!':'et udråbstegn'};
const punktumG=mk('punktumG',L=>{
  const [s,t]=pick(SPM.filter(x=>L>=3||x[1]!=='!')),keys=['.','?','!'];
  return mc(`Hvad skal der stå til sidst? <i>${cap(s)} <span class="gap">?</span></i>`,TEGNL[t],keys.filter(k=>k!==t).map(k=>TEGNL[k]),3,{hint:'Fortæller sætningen noget? Spørger den om noget? Eller råber den noget?',explain:`Til sidst skal der stå ${TEGNL[t]}.`});
});
const enEtG=mk('enEtG',L=>{
  const x=pick(WD.filter(y=>y[2]<=2&&y[3]===(Math.random()<.45?'et':'en')&&y[0].length<=7));
  if(L>=3&&Math.random()<.4){const o=pick(WD.filter(y=>y[2]===1&&y[0].length<=4));return mc(`Hedder det <b>en</b> eller <b>et</b>? <i><span class="gap">?</span> ${o[0]}</i>`,o[3],[o[3]==='en'?'et':'en'],2,{bigEmoji:o[1],hint:'Sig begge dele højt: en … og et … Hvad lyder rigtigt?'})}
  return mc(`Hedder det <b>en</b> eller <b>et</b>? <i><span class="gap">?</span> ${x[0]}</i>`,x[3],[x[3]==='en'?'et':'en'],2,{bigEmoji:x[1],hint:'Sig begge dele højt: en … og et … Hvad lyder rigtigt?'});
});
const PL=[['kat','katte'],['hund','hunde'],['hest','heste'],['bil','biler'],['ko','køer'],['bi','bier'],['bold','bolde'],['kop','kopper'],['bamse','bamser'],['kage','kager'],['pære','pærer'],['ugle','ugler'],['banan','bananer'],['abe','aber'],['æble','æbler'],['hus','huse'],['bog','bøger'],['tiger','tigre'],['gave','gaver'],['taske','tasker']];
const enFlere=mk('enFlere',L=>{
  const [s,p]=pick(PL),wr=uniq([s+'er',s+'e',s+'r',s+'s',s+'ene',s]).filter(x=>x!==p),e=emo(s);
  if(L>=3)return q.text(`Der er tre. Skriv ordet i flertal: én ${s}, tre …`,p,{visual:`<div class="emo">${e.repeat(3)}</div>`,hint:'Flere af noget får tit en endelse til sidst. Sig det højt: én …, tre …'});
  return mc(`Der er tre. Én ${s}, tre …`,p,wr,4,{visual:`<div class="emo">${e.repeat(3)}</div>`,hint:'Sig det højt: én …, tre … Hvad lyder rigtigt?'});
});
const NING=['hund','bil','sol','kat','bog','is','hus','æble','sko','bold','bamse','kage'],GOER=['løber','spiser','sover','hopper','synger','leger','danser','læser','cykler','griner','svømmer','skriver'],HVOR=['stor','lille','rød','glad','kold','varm','sød','sjov','hurtig','blød'];
const ordSlags=mk('ordSlags',L=>{
  if(L>=3){const k=pick(['t','g','h']),w=k==='t'?pick(NING):k==='g'?pick(GOER):pick(HVOR),ans=k==='t'?'et ting-ord':k==='g'?'et gøre-ord':'et hvordan-ord';
    return mc(`Hvilken slags ord er <b>${w}</b>?`,ans,['et ting-ord','et gøre-ord','et hvordan-ord'].filter(x=>x!==ans),3,{hint:'Er det en ting, et dyr eller et menneske? Er det noget, man gør? Eller fortæller det, hvordan noget er?'})}
  const g=Math.random()<.5;
  if(g)return mc('Hvilket ord er noget, man <b>gør</b>?',pick(GOER),sample(NING,L===1?2:3),L===1?3:4,{hint:'Et gøre-ord er noget, man kan gøre, fx løbe. Sig hvert ord. Hvad kan du gøre?'});
  return mc('Hvilket ord er en <b>ting</b> eller et <b>dyr</b>?',pick(NING),sample(L===1?GOER:[...GOER,...HVOR],L===1?2:3),L===1?3:4,{hint:'Du kan sætte en eller et foran et ting-ord. Prøv med hvert ord.'});
});
const bogstavRaekke=mk('bogstavRaekke',L=>{
  const x=pick(LYDR.filter(y=>y[0].length>=3&&y[0].length<=(L>=3?5:4)&&new Set(y[0]).size===y[0].length)),o=x[0],perms=[];
  for(let k=0;k<60&&perms.length<3;k++){const p=shuffle([...o]).join('');if(p!==o&&!perms.includes(p))perms.push(p)}
  const bl=shuffle([...o]).join(' · ');
  return mc(`Sæt bogstaverne sammen til et ord: <b>${bl}</b>`,o,perms,4,{bigEmoji:x[1],noRead:true,hint:'Se på billedet. Hvad hedder det? Hvilket bogstav starter ordet?'});
});
const stavFejlL=w=>{const r=[];for(let i=0;i<w.length-1;i++){const s=w.slice(0,i)+w[i+1]+w[i]+w.slice(i+2);if(s!==w)r.push(s)}
  if(w.length>=4)r.push(w.slice(0,1)+w.slice(2));r.push(w.replace(/[aeiouyæøå]/,m=>m==='a'?'o':m==='o'?'a':m==='e'?'i':m==='i'?'e':'a'));if(/b/.test(w))r.push(w.replace('b','d'));if(/d/.test(w))r.push(w.replace('d','b'));if(/p/.test(w))r.push(w.replace('p','b'));
  return uniq(r).filter(x=>x!==w&&x.length>=2)};
const staveFejl=mk('staveFejl',L=>{
  const x=pick((L>=3?LYDR:LYD1).filter(y=>y[0].length>=3&&stavFejlL(y[0]).length>=3)),f=sample(stavFejlL(x[0]),3);
  return mc('Hvordan staves ordet? Læs alle muligheder.',x[0],f,4,{bigEmoji:x[1],noRead:true,hint:'Sig lydene i ordet. Hvilken stavemåde passer til billedet og lyden?'});
});
const fLyd=t=>t.k&&t.k!=='e'&&t.w.length>=3&&t.w[1]!==t.w[2]?t.w[0]+t.w[2]+t.w[1]+t.w.slice(3):null;

/* ---------- Siderne ---------- */
const {PB,PA,side,NT,BO,D,Tt,U,sk}=TF.dHaefte('d0',skriv);
const bokL=bogstavLyd,stl=storLilleG,bfd=bogstavFind,nvn=navnOpg,fly=forLyd,lyb=lydBillede,sfl=sammeForlyd,sly=sidsteLyd,slb=sidsteBillede,lbl=lydBlandet,stv=stavelser,klf=klapFlest,rim=rimG,rjn=rimJaNej,rik=rimIkke,man=manglerG,tae=taelBog,lae=laengstG,skF=skrivForste,skO=skrivOrdG,vok=vokalG,bdb=bdpBogstav,bdo=bdpOrd,alf=alfG,alo=alfOrdenG,mod=modsat,far=farveG,kat=kategori,hvg=hvadGor,ouu=overUnder,foe=foerEfter,dag=dagG,lyS=lytSaet,lyT=lytTekst,flT=forlydTekst,slT=slutTekst,oTa=ordTael,oPl=ordPlads,tBo=trykBogstav,tVo=trykVokaler,fjB=fejlBogstav,o1L=odd1Lyd,rimT=rimTekst;
const trK=trykK,lBi=laesBillede,hOr=hvilketOrd,hul=hulBillede,r3=raekkeK(),rSa=retSaet,nSt=navnSt,pkt=punktumG,eEt=enEtG,eFl=enFlere,oSl=ordSlags,bRa=bogstavRaekke,sFe=staveFejl;
const rf=d=>retFejl('lyd',fLyd,D(d));
/* Del 1: Mit navn og bogstaverne · Ida og Bo */
side(null,'s1','Tekst 1: Ida','dgram',[[lyT(Tt(0,0)),1,2,4],[trK('e',Tt(0,0)),1,2,3],[oTa(Tt(0,0)),1,2,3],[flT(Tt(0,0)),1,2,3]],[[trK('n',Tt(0,0)),3,3,3]]);
side('d0_bo','s2','Hvilket bogstav er det?','dlyd',[[bokL,1,2,5],[bfd,1,2,4],[nvn,1,2,4]],[[stl,3,3,4]]);
side(null,'s3','Mit navn','dstav',[[nvn,1,2,5],[tae,1,2,4],[skF,1,2,3],[bokL,1,2,3]],[[nSt,3,3,4]]);
side(null,'s4','Tekst 2: Bo','dgram',[[lyT(Tt(0,1)),1,2,4],[trK('e',Tt(0,1)),1,2,3],[flT(Tt(0,1)),1,2,3],[oPl(Tt(0,1)),1,2,3]],[[hul,3,3,3]]);
side('d0_sl','s5','Store og små bogstaver','dlyd',[[stl,1,2,5],[bokL,1,2,4],[bfd,1,2,4]],[[nSt,3,3,3]]);
side(null,'s6','Find fejlen','dlyd',[[fjB,1,2,5],[o1L,1,2,4],[bdb,1,2,4]],[[retTegn(D(0)),3,3,3],[rf(0),3,3,3]]);
side(null,'s7','Hav det sjovt: Bogstavjagt','dlyd',[[tBo,1,2,5],[stl,1,2,4],[bokL,1,2,4]],[[bRa,3,3,3]]);
side(null,'s8','Skriv selv: Mit navn','dstav',[sk(0),[nvn,1,2,4],[tae,1,2,4],[skF,1,2,4],[tBo,1,2,3]],[[rSa(D(0)),3,3,3]]);
/* Del 2: Første lyd · Sol og is */
side(null,'t1','Tekst 1: Sol og is','dlyd',[[lyT(Tt(1,0)),1,2,3],[flT(Tt(1,0)),1,2,4],[oPl(Tt(1,0)),1,2,3],[trK('n',Tt(1,0)),1,2,3]],[[slT(Tt(1,0)),3,3,3]]);
side('d0_fl','t2','Første lyd','dlyd',[[fly,1,2,5],[lyb,1,2,5],[sfl,1,2,3]],[[hOr,3,3,3]]);
side('d0_sm','t3','Samme første lyd','dlyd',[[sfl,1,2,5],[lyb,1,2,4],[fly,1,2,4]],[[o1L,3,3,3]]);
side(null,'t4','Tekst 2: Mus i huset','dlyd',[[lyT(Tt(1,1)),1,2,3],[flT(Tt(1,1)),1,2,4],[oTa(Tt(1,1)),1,2,3],[trK('e',Tt(1,1)),1,2,3]],[[hul,3,3,3]]);
side('d0_fb','t5','Skriv det første bogstav','dstav',[[skF,1,2,5],[fly,1,2,4],[nvn,1,2,4]],[[skO,3,3,3]]);
side(null,'t6','Find fejlen','dlyd',[[o1L,1,2,5],[fjB,1,2,4],[sfl,1,2,4]],[[rf(1),3,3,3]]);
side('d0_ul2','t7','Hav det sjovt: Hvad hører du?','dlyd',[[lbl,1,2,5],[lyb,1,2,4],[sly,1,2,4]],[[slT(D(1)),3,3,3]]);
side(null,'t8','Skriv selv: Ord med s','dstav',[sk(1),[skF,1,2,4],[skO,1,2,4],[flT(D(1)),1,2,3],[lyb,1,2,4]],[[hul,3,3,3]]);
/* Del 3: Sidste lyd og klap · Fisk og tog */
side(null,'u1','Tekst 1: Fisk i åen','dlyd',[[lyT(Tt(2,0)),1,2,4],[slT(Tt(2,0)),1,2,3],[oTa(Tt(2,0)),1,2,3],[trK('n',Tt(2,0)),1,2,3]],[[trK('u',Tt(2,0)),3,3,3]]);
side('d0_st','u2','Klap stavelserne','dlyd',[[stv,1,2,5],[klf,1,2,4],[tae,1,2,4]],[[sFe,3,3,3]]);
side('d0_ul','u3','Sidste lyd','dlyd',[[sly,1,2,5],[slb,1,2,5],[fly,1,2,3]],[[slT(D(2)),3,3,3]]);
side(null,'u4','Tekst 2: Toget','dlyd',[[lyT(Tt(2,1)),1,2,4],[flT(Tt(2,1)),1,2,3],[oPl(Tt(2,1)),1,2,3],[trK('n',Tt(2,1)),1,2,3]],[[hul,3,3,3]]);
side('d0_tb','u5','Tæl bogstaverne','dlyd',[[tae,1,2,5],[stv,1,2,4],[lae,1,2,4]],[[bRa,3,3,3]]);
side(null,'u6','Find fejlen','dlyd',[[klf,1,2,4],[slb,1,2,4],[o1L,1,2,4]],[[rf(2),3,3,3]]);
side('d0_lo','u7','Hav det sjovt: Længste ord','dlyd',[[lae,1,2,5],[klf,1,2,4],[tae,1,2,4]],[[sFe,3,3,3]]);
side(null,'u8','Skriv selv: Klap og skriv','dstav',[sk(2),[stv,1,2,4],[sly,1,2,4],[skO,1,2,4],[lae,1,2,3]],[[eEt,3,3,3]]);
/* Del 4: Rim · Kat og hat */
side(null,'r1','Tekst 1: Rim','dlyd',[[lyT(Tt(3,0)),1,2,3],[rimT(Tt(3,0)),1,2,4],[oTa(Tt(3,0)),1,2,3],[trK('n',Tt(3,0)),1,2,3]],[[flT(Tt(3,0)),3,3,3]]);
side('d0_rb','r2','Rim med billeder','dlyd',[[rim,1,2,5],[rjn,1,2,4],[rik,1,2,4]],[[hOr,3,3,3]]);
side('d0_ri','r3','Rim','dlyd',[[rim,1,2,5],[rik,1,2,4],[rjn,1,2,4]],[[rimT(D(3)),3,3,4]]);
side(null,'r4','Tekst 2: Rimdyr','dlyd',[[lyT(Tt(3,1)),1,2,3],[rimT(Tt(3,1)),1,2,4],[oTa(Tt(3,1)),1,2,3],[trK('n',Tt(3,1)),1,2,3]],[[hul,3,3,3]]);
side(null,'r5','Rimer det?','dlyd',[[rjn,1,2,5],[rim,1,2,4],[stv,1,2,3]],[[rik,3,3,4]]);
side(null,'r6','Find fejlen','dlyd',[[rik,1,2,5],[o1L,1,2,4],[kat,1,2,4]],[[rf(3),3,3,3]]);
side(null,'r7','Hav det sjovt: Rimlege','dlyd',[[rim,1,2,5],[rjn,1,2,4],[sfl,1,2,4]],[[rimT(U(3)),3,3,3]]);
side(null,'r8','Skriv selv: Et rim','dstav',[sk(3),[rim,1,2,4],[rik,1,2,4],[skO,1,2,4],[rjn,1,2,3]],[[bRa,3,3,3]]);
/* Del 5: Vokaler og små lydrette ord · På stranden */
side(null,'v1','Tekst 1: På stranden','dlyd',[[lyT(Tt(4,0)),1,2,4],[trK('u',Tt(4,0)),1,2,3],[oTa(Tt(4,0)),1,2,3],[flT(Tt(4,0)),1,2,3]],[[hul,3,3,3]]);
side('d0_vo','v2','Vokaler','dlyd',[[vok,1,2,5],[tVo,1,2,4],[man,1,2,4]],[[bRa,3,3,3]]);
side('d0_ma','v3','Hvilket bogstav mangler?','dstav',[[man,1,2,5],[skF,1,2,3],[tBo,1,2,4]],[[sFe,3,3,4]]);
side(null,'v4','Tekst 2: Ugle i træet','dlyd',[[lyT(Tt(4,1)),1,2,4],[trK('n',Tt(4,1)),1,2,3],[flT(Tt(4,1)),1,2,3],[oPl(Tt(4,1)),1,2,3]],[[hul,3,3,3]]);
side('d0_so','v5','Skriv små ord','dstav',[[skO,1,2,5],[man,1,2,4],[tae,1,2,3]],[[hOr,3,3,3]]);
side('d0_ma2','v6','Find bogstavet, der mangler','dstav',[[man,1,2,5],[fjB,1,2,4],[vok,1,2,4]],[[rf(4),3,3,3]]);
side(null,'v7','Hav det sjovt: Bogstavleg','dlyd',[[tBo,1,2,4],[skO,1,2,4],[vok,1,2,4]],[[lBi,3,3,4]]);
side(null,'v8','Skriv selv: Et lille ord','dstav',[sk(4),[skO,1,2,4],[man,1,2,4],[tae,1,2,4],[vok,1,2,3]],[[sFe,3,3,3]]);
/* Del 6: Store og små bogstaver, navne · Tre børn */
side(null,'n1','Tekst 1: Tre børn','dgram',[[lyT(Tt(5,0)),1,2,4],[trK('e',Tt(5,0)),1,2,3],[trK('u',Tt(5,0)),1,2,3],[oTa(Tt(5,0)),1,2,3]],[[nSt,3,3,3]]);
side('d0_sl2','n2','Små og store bogstaver','dlyd',[[stl,1,2,5],[bokL,1,2,4],[nvn,1,2,4]],[[nSt,3,3,4]]);
side(null,'n3','Navne starter med stort','dgram',[[nvn,1,2,5],[trK('e',D(5)),1,2,4],[stl,1,2,4]],[[nSt,3,3,4],[retTegn(D(5)),3,3,3]]);
side(null,'n4','Tekst 2: Hunden Karl','dgram',[[lyT(Tt(5,1)),1,2,4],[trK('e',Tt(5,1)),1,2,3],[flT(Tt(5,1)),1,2,3],[oTa(Tt(5,1)),1,2,3]],[[rSa(Tt(5,1)),3,3,3]]);
side(null,'n5','Stort eller småt?','dlyd',[[stl,1,2,5],[bfd,1,2,4],[bokL,1,2,4]],[[rSa(D(5)),3,3,4]]);
side(null,'n6','Find fejlen','dlyd',[[fjB,1,2,4],[stl,1,2,4],[nvn,1,2,4]],[[retTegn(D(5)),3,3,3]]);
side(null,'n7','Hav det sjovt: Hvem er det?','dgram',[[lyS,1,2,5],[nvn,1,2,4],[tBo,1,2,4]],[[pkt,3,3,3]]);
side(null,'n8','Skriv selv: En ven','dstav',[sk(5),[nvn,1,2,4],[stl,1,2,4],[skF,1,2,4],[tae,1,2,3]],[[rSa(D(5)),3,3,3]]);
/* Del 7: Ordforråd: farver og modsætninger · Farver */
side(null,'o1','Tekst 1: Farver','dord',[[lyT(Tt(6,0)),1,2,4],[trK('t',Tt(6,0)),1,2,3],[far,1,2,3],[oTa(Tt(6,0)),1,2,3]],[[hul,3,3,3]]);
side(null,'o2','Farver','dord',[[far,1,2,6],[kat,1,2,4],[trK('t',D(6)),1,2,3]],[[oSl,3,3,4]]);
side(null,'o3','Modsatte ord','dord',[[mod,1,2,6],[trK('t',D(6)),1,2,3],[far,1,2,3]],[[oSl,3,3,3]]);
side(null,'o4','Tekst 2: Stor og lille','dord',[[lyT(Tt(6,1)),1,2,4],[trK('t',Tt(6,1)),1,2,3],[mod,1,2,3],[oPl(Tt(6,1)),1,2,3]],[[hul,3,3,3]]);
side(null,'o5','Hvad er det?','dord',[[kat,1,2,5],[hvg,1,2,4],[mod,1,2,4]],[[oSl,3,3,4]]);
side(null,'o6','Find fejlen','dord',[[kat,1,2,5],[o1L,1,2,4],[mod,1,2,4]],[[rf(6),3,3,3]]);
side(null,'o7','Hav det sjovt: Farvejagt','dord',[[far,1,2,5],[mod,1,2,4],[hvg,1,2,4]],[[eEt,3,3,3]]);
side(null,'o8','Skriv selv: Farver og modsætninger','dord',[sk(6),[far,1,2,4],[mod,1,2,4],[kat,1,2,4],[hvg,1,2,3]],[[rSa(D(6)),3,3,3]]);
/* Del 8: Over og under, før og efter · Legepladsen */
side(null,'f1','Tekst 1: Legepladsen','dord',[[lyT(Tt(7,0)),1,2,4],[ouu,1,2,4],[trK('n',Tt(7,0)),1,2,3],[oTa(Tt(7,0)),1,2,3]],[[hul,3,3,3]]);
side(null,'f2','Over og under','dord',[[ouu,1,2,6],[mod,1,2,3],[kat,1,2,3]],[[oSl,3,3,4]]);
side(null,'f3','Først og bagefter','dord',[[foe,1,2,5],[dag,1,2,4],[hvg,1,2,3]],[[r3,3,3,4]]);
side(null,'f4','Tekst 2: Dagens gang','dord',[[lyT(Tt(7,1)),1,2,4],[foe,1,2,3],[oPl(Tt(7,1)),1,2,3],[trK('u',Tt(7,1)),1,2,3]],[[hul,3,3,3]]);
side(null,'f5','Ugens dage','dord',[[dag,1,2,5],[foe,1,2,4],[ouu,1,2,3]],[[pkt,3,3,3]]);
side(null,'f6','Find fejlen','dord',[[ouu,1,2,4],[foe,1,2,4],[o1L,1,2,4]],[[rf(7),3,3,3]]);
side(null,'f7','Hav det sjovt: Hvor er den?','dord',[[ouu,1,2,5],[dag,1,2,4],[foe,1,2,4]],[[r3,3,3,3]]);
side(null,'f8','Skriv selv: Hvor er tasken?','dord',[sk(7),[ouu,1,2,4],[foe,1,2,4],[dag,1,2,4],[skO,1,2,3]],[[rSa(D(7)),3,3,3]]);
/* Del 9: Lyt og svar, ting-ord og gøre-ord · Hund og kat */
side(null,'g1','Tekst 1: Hund og kat','dgram',[[lyT(Tt(8,0)),1,2,4],[trK('e',Tt(8,0)),1,2,3],[trK('u',Tt(8,0)),1,2,3],[oTa(Tt(8,0)),1,2,3]],[[trK('n',Tt(8,0)),3,3,3]]);
side(null,'g2','Hvad gør de?','dgram',[[hvg,1,2,5],[oSl,1,2,4],[lyS,1,2,4]],[[trK('u',D(8)),3,3,3]]);
side(null,'g3','Ting og gøre-ord','dgram',[[oSl,1,2,5],[trK('n',D(8)),1,2,3],[hvg,1,2,4]],[[trK('u',D(8)),3,3,3],[eEt,3,3,3]]);
side(null,'g4','Tekst 2: Mor og far','dgram',[[lyT(Tt(8,1)),1,2,4],[trK('n',Tt(8,1)),1,2,3],[trK('u',Tt(8,1)),1,2,3],[oPl(Tt(8,1)),1,2,3]],[[hul,3,3,3]]);
side(null,'g5','Lyt og svar','dgram',[[lyS,1,2,5],[oTa(D(8)),1,2,4],[oPl(D(8)),1,2,4]],[[eFl,3,3,4]]);
side(null,'g6','Find fejlen','dgram',[[oSl,1,2,4],[kat,1,2,4],[o1L,1,2,4]],[[rf(8),3,3,3],[retTegn(D(8)),3,3,3]]);
side(null,'g7','Hav det sjovt: Hvem gør hvad?','dgram',[[hvg,1,2,5],[lyS,1,2,4],[oSl,1,2,4]],[[eFl,3,3,3]]);
side(null,'g8','Skriv selv: Mig selv','dgram',[sk(8),[hvg,1,2,4],[lyS,1,2,4],[oSl,1,2,4],[oTa(D(8)),1,2,3]],[[rSa(D(8)),3,3,3]]);
/* Del 10: Alfabetet, b, d og p, repetition · Festen */
side(null,'z1','Tekst 1: Alfabetet','dlyd',[[lyT(Tt(9,0)),1,2,4],[trK('e',Tt(9,0)),1,2,3],[oTa(Tt(9,0)),1,2,3],[flT(Tt(9,0)),1,2,3]],[[hul,3,3,3]]);
side('d0_al','z2','Alfabetet','dlyd',[[alf,1,2,5],[alo,1,2,4],[bokL,1,2,4]],[[bRa,3,3,3]]);
side(null,'z3','Alfabetisk rækkefølge','dlyd',[[alo,1,2,5],[alf,1,2,4],[fly,1,2,4]],[[sFe,3,3,3]]);
side(null,'z4','Tekst 2: Festen','dlyd',[[lyT(Tt(9,1)),1,2,4],[trK('u',Tt(9,1)),1,2,3],[flT(Tt(9,1)),1,2,3],[oPl(Tt(9,1)),1,2,3]],[[hul,3,3,3]]);
side('d0_bd','z5','b, d og p','dlyd',[[bdb,1,2,5],[bdo,1,2,5],[bokL,1,2,3]],[[lBi,3,3,3]]);
side(null,'z6','Find fejlen','dlyd',[[fjB,1,2,4],[bdb,1,2,4],[bdo,1,2,4]],[[rf(9),3,3,3],[retTegn(D(9)),3,3,3]]);
side(null,'z7','Hav det sjovt: Den store lydquiz','dlyd',[[lbl,1,2,4],[rim,1,2,4],[stv,1,2,4],[kat,1,2,4]],[[hOr,3,3,3]]);
side('d0_sk','z8','Skriv selv og den store repetition','dstav',[sk(9),[skO,1,2,4],[skF,1,2,3],[man,1,2,4],[rjn,1,2,3]],[[rSa(D(9)),3,3,3]]);

TF.regHaefte(PB,PA,{sid:'dan',grade:0,old:'dg0',id:'dg0',prefix:'d0',title:'0. klasse',temaB:'Børnehaveklassens sprog: lyde, bogstaver, rim, klap og små ord',temaA:'Avanceret sprog: læse og skrive små ord og korte sætninger'});
TF.D0=TF.DH[0]={B:PB,A:PA,TX,ALLS,stavFejl:stavFejlL};
})();

/* Tusindfryd: Engelsk 0. klasse som hæfte (Basis og Avanceret).
   Barnet kan endnu ikke læse: alt, der arbejdes med, står i selve opgaveteksten (som læses op) og i svarmulighederne (læses op ved tryk på højttaleren),
   og næsten alt har billeder (emoji). Basis = de allerførste engelske ord med billeder (danske opgavetekster).
   Avanceret = modersmålsniveau som Excel Foundation: engelske opgavetekster, bogstaver og lyde, rim, sight words, store bogstaver, punktum,
   navneord og udsagnsord, ental og flertal, bygge en sætning. Al tekst er selvskrevet. */
(function(){
const TF=(typeof window!=="undefined"?window:globalThis).TF;
const {pick,sample,shuffle,q,uniq,rnd}=TF,W=TF.W;
const mk=(nm,f)=>{Object.defineProperty(f,'name',{value:nm});return f};
const cap=w=>w[0].toUpperCase()+w.slice(1),lc=w=>w.toLowerCase();
const PUN=/^[.,!?:;“”]$/;
const GAP='<span class="gap">?</span>';
const en=s=>`<i>${s}</i>`;
const wd=w=>`<b>${w}</b><span hidden>.</span>`;
const mc=(prompt,ans,wr,count,o={})=>{const w=uniq(wr.map(String)).filter(x=>x!==String(ans));const n=Math.min(count,w.length+1);return q.mc(prompt,ans,sample(w,n-1),Object.assign({},o,{count:n}))};
const LS=s=>s.split(';').map(r=>r.split('|'));
const lab=x=>`${x[2]} ${x[0]}`;
const MASS=new Set(['bread','milk','cake','cheese','pizza','ice cream','juice']),PLUR=new Set(['grapes','trousers','gloves','boots','glasses']);
const A=w=>MASS.has(w)||PLUR.has(w)?w:(/^[aeiou]/.test(w)?'an ':'a ')+w;

/* ---------- Teksterne ---------- */
/* Basis: bittesmå tekster (3-4 sætninger á 2-4 ord) med dansk oversættelse (da), billeder (em) og tre forståelsesspørgsmål (q) */
const TB=[
[{titel:'Hello!',s:['Hello!','%I ^am @Mia.','%I ^am ~happy.','Goodbye!'],da:['Hej!','Jeg er Mia.','Jeg er glad.','Farvel!'],em:['👋','👧','😀','👋🏠'],
  q:[['Hvad hedder pigen?','Mia',['Sam','Tom','Ella']],['Hvordan har Mia det?','happy',['sad','angry','tired']],['Hvad siger Mia til sidst?','Goodbye',['Hello','Thank you','Please']]]},
 {titel:'Colours',s:['A ~red #ball.','A ~blue #car.','A ~green #frog.','A ~yellow #sun.'],da:['En rød bold.','En blå bil.','En grøn frø.','En gul sol.'],em:['🔴⚽','🔵🚗','🟢🐸','🟡☀️'],
  q:[['Hvilken farve har bolden?','red',['blue','green','yellow']],['Hvad er grønt?','The frog',['The ball','The car','The sun']],['Hvilken farve har bilen?','blue',['red','green','yellow']]]}],
[{titel:'Counting',s:['One #cat.','Two #dogs.','Three #ducks.','Four #pigs.'],da:['En kat.','To hunde.','Tre ænder.','Fire grise.'],em:['🐱','🐶🐶','🦆🦆🦆','🐷🐷🐷🐷'],
  q:[['Hvor mange hunde er der?','two',['one','three','four']],['Hvilket dyr er der tre af?','ducks',['cats','dogs','pigs']],['Hvor mange katte er der?','one',['two','three','four']]]},
 {titel:'Ten balls',s:['%I ^have five #balls.','%You ^have five #balls.','Ten #balls!'],da:['Jeg har fem bolde.','Du har fem bolde.','Ti bolde!'],em:['⚽⚽⚽⚽⚽','⚽⚽⚽⚽⚽','🔟⚽'],
  q:[['Hvor mange bolde har jeg?','five',['four','six','ten']],['Hvor mange bolde er der i alt?','ten',['five','six','nine']],['Hvor mange bolde har du?','five',['three','seven','ten']]]}],
[{titel:'On the farm',s:['%I ^see a #cow.','%I ^see a #pig.','%I ^see a #duck.','%I ^see a #horse.'],da:['Jeg ser en ko.','Jeg ser en gris.','Jeg ser en and.','Jeg ser en hest.'],em:['🐮','🐷','🦆','🐴'],
  q:[['Hvad ser jeg først?','a cow',['a pig','a duck','a horse']],['Hvad ser jeg til sidst?','a horse',['a cow','a pig','a duck']],['Hvilket dyr er lyserødt?','the pig',['the cow','the duck','the horse']]]},
 {titel:'At the zoo',s:['%I ^see a #lion.','%I ^see a #monkey.','%I ^see an #elephant.','%I ^like the #monkey.'],da:['Jeg ser en løve.','Jeg ser en abe.','Jeg ser en elefant.','Jeg kan lide aben.'],em:['🦁','🐵','🐘','🐵❤️'],
  q:[['Hvilket dyr kan jeg lide?','the monkey',['the lion','the elephant','the cow']],['Hvad ser jeg først?','a lion',['a monkey','an elephant','a horse']],['Hvilket dyr er størst?','an elephant',['a lion','a monkey','a duck']]]}],
[{titel:'Lunch',s:['%I ^eat an #apple.','%I ^eat #bread.','%I ^drink #milk.','%I ^like #cake!'],da:['Jeg spiser et æble.','Jeg spiser brød.','Jeg drikker mælk.','Jeg kan lide kage!'],em:['🍎','🍞','🥛','🍰'],
  q:[['Hvad drikker jeg?','milk',['juice','water','tea']],['Hvad spiser jeg først?','an apple',['bread','cake','an egg']],['Hvad kan jeg lide?','cake',['bread','milk','apples']]]},
 {titel:'My family',s:['%This ^is %my #mum.','%This ^is %my #dad.','%This ^is %my #sister.','%I ^love %my #family!'],da:['Det er min mor.','Det er min far.','Det er min søster.','Jeg elsker min familie!'],em:['👩','👨','👧','👨‍👩‍👧‍👦'],
  q:[['Hvem er den første person?','my mum',['my dad','my sister','my grandma']],['Hvem er pigen?','my sister',['my mum','my dad','my brother']],['Hvad elsker jeg?','my family',['my school','my bed','my cat']]]}],
[{titel:'My body',s:['%I ^have two #eyes.','%I ^have a #nose.','%I ^have two #hands.','%I ^can ^clap!'],da:['Jeg har to øjne.','Jeg har en næse.','Jeg har to hænder.','Jeg kan klappe!'],em:['👀','👃','🙌','👏'],
  q:[['Hvor mange øjne har jeg?','two',['one','three','four']],['Hvad har jeg kun én af?','a nose',['eyes','hands','ears']],['Hvad kan jeg gøre?','clap',['run','sing','swim']]]},
 {titel:'My clothes',s:['A ~red #hat.','~Blue #socks.','A ~warm #coat.','%I ^like %my #clothes.'],da:['En rød hat.','Blå strømper.','En varm frakke.','Jeg kan lide mit tøj.'],em:['🔴👒','🔵🧦','🧥','👕'],
  q:[['Hvilken farve har hatten?','red',['blue','green','yellow']],['Hvad er blåt?','the socks',['the hat','the coat','the shirt']],['Hvad er varmt?','the coat',['the hat','the socks','the shirt']]]}],
[{titel:'My toys',s:['%I ^have a #ball.','%I ^have a #kite.','%I ^have a #robot.','%I ^love %my #toys!'],da:['Jeg har en bold.','Jeg har en drage.','Jeg har en robot.','Jeg elsker mit legetøj!'],em:['⚽','🪁','🤖','🧸'],
  q:[['Hvad har jeg først?','a ball',['a kite','a robot','a doll']],['Hvilket legetøj kan flyve?','the kite',['the ball','the robot','the car']],['Hvad elsker jeg?','my toys',['my bed','my school','my dog']]]},
 {titel:'How do I feel?',s:['%I ^am ~happy.','%I ^am ~sad.','%I ^am ~tired.','%I ^am ~hungry.'],da:['Jeg er glad.','Jeg er ked af det.','Jeg er træt.','Jeg er sulten.'],em:['😀','😢','😴','🍽️'],
  q:[['Hvordan har jeg det først?','happy',['sad','tired','angry']],['Hvilket billede viser, at jeg er sad?','😢',['😀','😴','😠']],['Hvordan har jeg det til sidst?','hungry',['happy','sad','tired']]]}],
[{titel:'Go!',s:['%I ^go by #bus.','%I ^go by #train.','%I ^go by #bike.','%We ^go by #car.'],da:['Jeg tager bussen.','Jeg tager toget.','Jeg tager cyklen.','Vi kører i bil.'],em:['🚌','🚆','🚲','🚗'],
  q:[['Hvordan tager jeg først hen?','by bus',['by train','by bike','by car']],['Hvem kører i bil?','we',['I','you','he']],['Hvilket køretøj har to hjul?','a bike',['a bus','a train','a car']]]},
 {titel:'The weather',s:['%It ^is ~sunny.','%It ^is ~rainy.','%It ^is ~snowy.','%It ^is ~windy.'],da:['Det er solrigt.','Det regner.','Det sner.','Det blæser.'],em:['☀️','🌧️','❄️','💨'],
  q:[['Hvilket vejr er der først?','sunny',['rainy','snowy','windy']],['Hvornår skal jeg have paraply?','rainy',['sunny','snowy','windy']],['Hvilket vejr er koldt og hvidt?','snowy',['sunny','rainy','windy']]]}],
[{titel:'Big and small',s:['A ~big #elephant.','A ~small #mouse.','A ~big #bus.','A ~small #car.'],da:['En stor elefant.','En lille mus.','En stor bus.','En lille bil.'],em:['🐘','🐭','🚌','🚗'],
  q:[['Hvilket dyr er lille?','the mouse',['the elephant','the cat','the horse']],['Hvilket køretøj er stort?','the bus',['the car','the bike','the boat']],['Hvilket dyr er stort?','the elephant',['the mouse','the cat','the duck']]]},
 {titel:'I can',s:['%I ^can ^run.','%I ^can ^jump.','%I ^can ^swim.','%I ^can ^sing.'],da:['Jeg kan løbe.','Jeg kan hoppe.','Jeg kan svømme.','Jeg kan synge.'],em:['🏃','🤸','🏊','🎤'],
  q:[['Hvad kan jeg først?','run',['jump','swim','sing']],['Hvad kan jeg til sidst?','sing',['run','jump','swim']],['Hvad kan jeg i vand?','swim',['run','jump','sing']]]}],
[{titel:'At the park',s:['A ~red #kite.','A ~green #tree.','A ~yellow #sun.','A ~white #cloud.'],da:['En rød drage.','Et grønt træ.','En gul sol.','En hvid sky.'],em:['🔴🪁','🟢🌳','🟡☀️','⚪☁️'],
  q:[['Hvilken farve har dragen?','red',['blue','green','yellow']],['Hvad er grønt?','the tree',['the kite','the sun','the cloud']],['Hvad er hvidt?','the cloud',['the kite','the tree','the sun']]]},
 {titel:'My dog',s:['%I ^have a #dog.','%My #dog ^is ~brown.','%I ^love %my #dog.'],da:['Jeg har en hund.','Min hund er brun.','Jeg elsker min hund.'],em:['🐶','🟤🐶','❤️🐶'],
  q:[['Hvad har jeg?','a dog',['a cat','a pig','a cow']],['Hvilken farve har hunden?','brown',['black','white','red']],['Hvor mange hunde har jeg?','one',['two','three','four']]]}],
[{titel:'My day',s:['%I ^get ^up.','%I ^eat #bread.','%I ^go to #school.','%I ^play #ball.'],da:['Jeg står op.','Jeg spiser brød.','Jeg går i skole.','Jeg leger med bold.'],em:['⏰','🍞','🏫','⚽'],
  q:[['Hvad spiser jeg?','bread',['cake','an apple','cheese']],['Hvor går jeg hen?','to school',['to bed','to the shop','to the zoo']],['Hvad leger jeg med?','a ball',['a doll','a kite','a car']]]},
 {titel:'Good night',s:['%I ^am ~tired.','%I ^go to #bed.','%I ^sleep.','Good #night!'],da:['Jeg er træt.','Jeg går i seng.','Jeg sover.','Godnat!'],em:['😴','🛏️','💤','🌙'],
  q:[['Hvordan har jeg det?','tired',['happy','angry','hungry']],['Hvor går jeg hen?','to bed',['to school','to the zoo','to the shop']],['Hvad siger jeg til sidst?','Good night',['Hello','Good morning','Thank you']]]}],
];
/* Avanceret: 4-5 sætninger á 3-6 ord, læses op i opgaven */
const TA=[
[{titel:'Mia and Ben',s:['@Mia ^has a ~red #bag.','@Ben ^has a ~big #ball.','%They ^see a ~little #cat.','The #cat ^is on a #mat.','%They ^like the #cat.'],
  q:[['What colour is the bag?','Red',['Blue','Green','Black']],['Who has the ball?','Ben',['Mia','The cat','Nobody']],['Where is the cat?','On a mat',['In a bag','On a ball','In a box']]]},
 {titel:'The Bus',s:['@Sam ^sees a ~big #bus.','The #bus ^is ~yellow.','@Sam ^gets on the #bus.','The #bus ^goes to #school.','%He ^is ~happy.'],
  q:[['What colour is the bus?','Yellow',['Red','Blue','Green']],['Where does the bus go?','To school',['To the zoo','To the park','To the shop']],['How does Sam feel?','Happy',['Sad','Angry','Tired']]]}],
[{titel:'The Zoo',s:['@Omar ^goes to the #zoo.','%He ^sees a ~tall #giraffe.','The #monkey ^has a #nut.','A #snake ^is in the #sun.','@Omar ^likes the #zoo.'],
  q:[['Where does Omar go?','To the zoo',['To school','To the farm','To the park']],['Which animal is tall?','The giraffe',['The monkey','The snake','The lion']],['What does the monkey have?','A nut',['A ball','A hat','A banana']]]},
 {titel:'The Garden',s:['@Lily ^has a #garden.','A #worm ^is in the #pot.','A #bee ^is on a #rose.','The #sun ^is ~hot.','@Lily ^likes %her #garden.'],
  q:[['Who has a garden?','Lily',['Omar','Ben','Sam']],['Where is the worm?','In the pot',['On the rose','In the sun','On the bee']],['What is hot?','The sun',['The worm','The rose','The pot']]]}],
[{titel:'My Pets',s:['%I ^have a #dog.','%I ^have a #cat.','%My #dog ^is ~brown.','%My #cat ^is ~black.','%They ^play in the #garden.'],
  q:[['What colour is the cat?','Black',['Brown','White','Red']],['What colour is the dog?','Brown',['Black','White','Green']],['Where do they play?','In the garden',['In the house','At school','In the park']]]},
 {titel:'The Box',s:['A #box ^is on the #bed.','@Ella ^opens the #box.','A #hat ^is in the #box.','A #pen ^is in the #box.','@Ella ^likes the #hat.'],
  q:[['Where is the box?','On the bed',['In the hat','On the pen','Under the bed']],['What is in the box?','A hat and a pen',['A cat and a pen','A hat and a book','A ball and a bag']],['Who opens the box?','Ella',['Mia','A cat','Dad']]]}],
[{titel:'The Pig',s:['The ~fat #pig ^sits.','The #pig ^has a #hat.','A #dog ^sits on a #log.','The #sun ^is ~hot.','%They ^nap in the #sun.'],
  q:[['What does the pig have?','A hat',['A log','A bag','A cap']],['Where does the dog sit?','On a log',['In the sun','On a hat','On the pig']],['What do they do in the sun?','They nap',['They run','They swim','They sing']]]},
 {titel:'The Bug',s:['A ~little #bug ^is on a #rug.','The #bug ^can ^run.','The #bug ^can ^hop.','A #hen ^sees the #bug.','The #bug ^hops +away.'],
  q:[['Where is the bug?','On a rug',['In a bag','On a hen','In a hat']],['Who sees the bug?','A hen',['A dog','A pig','A cat']],['What can the bug do?','Run and hop',['Swim and sing','Read and write','Fly and dive']]]}],
[{titel:'Cat and Hat',s:['The #cat ^has a #hat.','The #cat ^sat on a #mat.','A #rat ^sat on the #cat.','The #bat ^is ~fat.','%They ^are ~glad.'],
  q:[['What does the cat have?','A hat',['A bat','A mat','A rat']],['Who sat on the cat?','A rat',['A bat','A dog','A hen']],['Who is fat?','The bat',['The rat','The cat','The hat']]]},
 {titel:'The Frog',s:['A #frog ^sat on a #log.','A #dog ^sat in the #fog.','The #frog ^can ^jump.','The #dog ^can ^run.','%They ^are ~good #friends.'],
  q:[['Where did the frog sit?','On a log',['In the fog','On a dog','In a bag']],['Who sat in the fog?','The dog',['The frog','The cat','The hen']],['What can the frog do?','Jump',['Run','Swim','Sing']]]}],
[{titel:'I Can See',s:['%I ^can ^see a #dog.','%I ^can ^see my #mum.','%I ^like %my #mum.','%My #mum ^is ~kind.','%I ^can ^see the #sun.'],
  q:[['Who is kind?','My mum',['My dog','My dad','My sister']],['What can I see first?','A dog',['My mum','The sun','A cat']],['What can I see last?','The sun',['A dog','My mum','The moon']]]},
 {titel:'My Hat',s:['%This ^is %my #hat.','%It ^is ~red.','%I ^like %my ~red #hat.','%I ^can ^see a ~blue #hat.','%It ^is for @Tom.'],
  q:[['What colour is my hat?','Red',['Blue','Green','Black']],['What colour is the other hat?','Blue',['Red','Green','Yellow']],['Who is the blue hat for?','Tom',['Mia','Sam','Me']]]}],
[{titel:'Playtime',s:['%We ^run in the #park.','@Zara ^jumps on a #log.','@Leo ^kicks the #ball.','@Mia ^claps %her #hands.','%We all ^play.'],
  q:[['Who kicks the ball?','Leo',['Zara','Mia','Sam']],['What does Zara do?','Jumps on a log',['Kicks the ball','Claps her hands','Runs home']],['Where do they run?','In the park',['At school','In the garden','At home']]]},
 {titel:'At Home',s:['@Dad ^cooks #dinner.','@Mum ^reads a #book.','@Ben ^draws a #cat.','The #baby ^sleeps.','%I ^help @Dad.'],
  q:[['Who reads a book?','Mum',['Dad','Ben','The baby']],['What does Ben draw?','A cat',['A dog','A bus','A hat']],['Who sleeps?','The baby',['Dad','Mum','Ben']]]}],
[{titel:'Two Dogs',s:['%I ^see two #dogs.','%I ^see three #cats.','@Ben ^has four #hens.','@Mia ^has five #ducks.','%We ^like all the #pets.'],
  q:[['How many dogs do I see?','Two',['One','Three','Four']],['Who has hens?','Ben',['Mia','I','Mum']],['How many ducks does Mia have?','Five',['Four','Three','Six']]]},
 {titel:'The Farm',s:['The #farm ^has six #pigs.','Seven #hens ^sit in the #sun.','@Omar ^feeds the #cows.','Two #dogs ^run in the #field.','%I ^like the #farm.'],
  q:[['How many pigs are there?','Six',['Five','Seven','Two']],['Where do the hens sit?','In the sun',['In the field','On the farm','In a box']],['Who feeds the cows?','Omar',['Ben','Mia','The dogs']]]}],
[{titel:'My Name',s:['%My #name ^is @Amira.','%I ^live in @Denmark.','%My #friend ^is @Sam.','@Sam and %I ^play #ball.','%We ^like #games.'],
  q:[['What is my name?','Amira',['Sam','Mia','Omar']],['Where do I live?','In Denmark',['In London','In Spain','In Aarhus']],['Who plays ball with me?','Sam',['Ben','Leo','Tom']]]},
 {titel:'Days',s:['On @Monday %I ^go to #school.','On @Tuesday %I ^swim.','On @Friday %I ^play #ball.','On @Sunday %I ^see @Gran.','%I ^love @Sunday.'],
  q:[['What do I do on Tuesday?','Swim',['Play ball','See Gran','Go to school']],['When do I see Gran?','On Sunday',['On Monday','On Friday','On Tuesday']],['Which day do I love?','Sunday',['Monday','Tuesday','Friday']]]}],
[{titel:'The Big Day',s:['@Max ^has a #kite.','The #kite ^is ~red.','The #wind ^is ~strong.','The #kite ^goes +up.','@Max ^is ~happy.'],
  q:[['What does Max have?','A kite',['A ball','A hat','A bike']],['What colour is the kite?','Red',['Blue','Green','Yellow']],['How is the wind?','Strong',['Weak','Warm','Cold']]]},
 {titel:'Bedtime',s:['%It ^is #night.','@Ida ^is ~tired.','@Ida ^gets into #bed.','%She ^hugs %her #bear.','%She ^sleeps.'],
  q:[['Who is tired?','Ida',['Max','Mum','The bear']],['Where does Ida go?','Into bed',['To school','To the park','To the shop']],['What does Ida hug?','Her bear',['Her cat','Her dad','Her pillow']]]}],
];
const MK={'#':'n','@':'e','^':'u','~':'t','%':'p','+':'a'};
const parse=s=>(s.match(/[#@^~%+]?[A-Za-z'-]+|[.,!?:;“”]/g)||[]).map(x=>MK[x[0]]?{w:x.slice(1),k:MK[x[0]]}:{w:x,k:''});
const join=ts=>{let o='';ts.forEach(t=>{const w=typeof t==='string'?t:t.w;if(o&&!/^[.,!?:;”]$/.test(w))o+=' ';o+=w});return o};
const prep=(T,set)=>{const all=[];T.forEach((par,d)=>par.forEach(t=>{t.del=d;t.set=set;t.ss=t.s.map((r,si)=>{const toks=parse(r),x={toks,plain:join(toks),tx:t,si,ws:toks.filter(z=>!PUN.test(z.w)),da:t.da?t.da[si]:null,em:t.em?t.em[si]:null};all.push(x);return x});t.plain=t.ss.map(x=>x.plain).join(' ')}));return all};
const ALLB=prep(TB,'b'),ALLA=prep(TA,'a');
const SSof=(T,o)=>o.tx?T[o.tx[0]][o.tx[1]].ss:o.del!=null?T[o.del].flatMap(t=>t.ss):o.upto!=null?T.slice(0,o.upto+1).flat().flatMap(t=>t.ss):T.flat().flatMap(t=>t.ss);
const TXof=(T,o)=>o.tx?[T[o.tx[0]][o.tx[1]]]:o.del!=null?T[o.del]:o.upto!=null?T.slice(0,o.upto+1).flat():T.flat();
const NAVA=uniq([...ALLA.flatMap(s=>s.toks.filter(t=>t.k==='e').map(t=>t.w)),'I']);

/* ---------- Ordlister: engelsk | dansk | billede ---------- */
const ANIM=LS('cat|en kat|🐱;dog|en hund|🐶;pig|en gris|🐷;cow|en ko|🐮;duck|en and|🦆;fish|en fisk|🐟;bird|en fugl|🐦;horse|en hest|🐴;sheep|et får|🐑;frog|en frø|🐸;mouse|en mus|🐭;rabbit|en kanin|🐰;lion|en løve|🦁;monkey|en abe|🐵;bear|en bjørn|🐻;elephant|en elefant|🐘;giraffe|en giraf|🦒;snake|en slange|🐍;hen|en høne|🐔;bee|en bi|🐝');
const FOOD=LS('apple|et æble|🍎;banana|en banan|🍌;bread|brød|🍞;milk|mælk|🥛;cake|kage|🍰;egg|et æg|🥚;cheese|ost|🧀;pizza|pizza|🍕;ice cream|is|🍦;juice|juice|🧃;carrot|en gulerod|🥕;grapes|vindruer|🍇;orange|en appelsin|🍊;pear|en pære|🍐;strawberry|et jordbær|🍓');
const BODY=LS('eye|et øje|👁️;ear|et øre|👂;nose|en næse|👃;mouth|en mund|👄;hand|en hånd|✋;foot|en fod|🦶;leg|et ben|🦵;arm|en arm|💪;tooth|en tand|🦷;tongue|en tunge|👅');
const TOYS=LS('ball|en bold|⚽;doll|en dukke|🪆;teddy|en bamse|🧸;kite|en drage|🪁;car|en bil|🚗;robot|en robot|🤖;puzzle|et puslespil|🧩;balloon|en ballon|🎈;drum|en tromme|🥁;game|et spil|🎲;train|et tog|🚂;bike|en cykel|🚲');
const FEEL=LS('happy|glad|😀;sad|ked af det|😢;angry|vred|😠;tired|træt|😴;scared|bange|😱;surprised|overrasket|😮;sick|syg|🤒;cold|kold|🥶;hot|varm|🥵;hungry|sulten|🍽️');
const FAM=LS('mum|en mor|👩;dad|en far|👨;sister|en søster|👧;brother|en bror|👦;baby|en baby|👶;grandma|en bedstemor|👵;grandpa|en bedstefar|👴;family|en familie|👨‍👩‍👧‍👦;teacher|en lærer|🧑‍🏫');
const CLOTH=LS('hat|en hat|👒;shoe|en sko|👟;sock|en strømpe|🧦;coat|en frakke|🧥;dress|en kjole|👗;shirt|en t-shirt|👕;trousers|bukser|👖;scarf|et halstørklæde|🧣;gloves|handsker|🧤;boots|støvler|🥾;cap|en kasket|🧢;glasses|briller|👓');
const TRANS=LS('car|en bil|🚗;bus|en bus|🚌;train|et tog|🚆;plane|et fly|✈️;boat|en båd|⛵;bike|en cykel|🚲;ship|et skib|🚢;tractor|en traktor|🚜;taxi|en taxa|🚕;rocket|en raket|🚀;helicopter|en helikopter|🚁;lorry|en lastbil|🚚');
const WEATH=LS('sunny|solrigt|☀️;rainy|regnfuldt|🌧️;snowy|snevejr|❄️;windy|blæsende|💨;cloudy|skyet|☁️;stormy|stormende|⛈️');
const ACT=LS('run|løbe|🏃;jump|hoppe|🤸;swim|svømme|🏊;eat|spise|🍽️;drink|drikke|🥤;sleep|sove|😴;read|læse|📖;sing|synge|🎤;dance|danse|💃;clap|klappe|👏;write|skrive|✍️;walk|gå|🚶;climb|klatre|🧗;paint|male|🎨;cry|græde|😭;cook|lave mad|🧑‍🍳');
const COLS=LS('red|rød|🔴;blue|blå|🔵;green|grøn|🟢;yellow|gul|🟡;orange|orange|🟠;purple|lilla|🟣;black|sort|⚫;white|hvid|⚪;brown|brun|🟤');
const NUM=LS('one|en|1️⃣;two|to|2️⃣;three|tre|3️⃣;four|fire|4️⃣;five|fem|5️⃣;six|seks|6️⃣;seven|syv|7️⃣;eight|otte|8️⃣;nine|ni|9️⃣;ten|ti|🔟');
const OPL=LS('big|stor|🐘;small|lille|🐭;hot|varm|🔥;cold|kold|🧊;happy|glad|😀;sad|ked af det|😢;fast|hurtig|🐇;slow|langsom|🐢;up|op|⬆️;down|ned|⬇️;day|dag|☀️;night|nat|🌙;old|gammel|👴;young|ung|👶');
const HEL=LS('Hello|Hej|👋|Du møder en ven.;Goodbye|Farvel|🚪|Du går hjem fra en fest.;Thank you|Tak|🙏|Du får en gave.;Please|Vær så venlig|🥺|Du beder om en kage.;Good morning|Godmorgen|🌅|Det er morgen.;Good night|Godnat|🌙|Du skal i seng, og det er nat.;Sorry|Undskyld|😔|Du kommer til at støde ind i en ven.;Yes|Ja|✅|En ven spørger, om du vil lege, og du vil.;No|Nej|❌|Du vil ikke have en is.');
const ALLW={sun:'☀️',moon:'🌙',cloud:'☁️',rain:'🌧️',book:'📖',bag:'🎒',star:'⭐'};
[ANIM,FOOD,BODY,TOYS,FEEL,FAM,CLOTH,TRANS,WEATH,ACT,COLS,NUM,OPL].forEach(l=>l.forEach(x=>{if(!ALLW[x[0]])ALLW[x[0]]=x[2]}));
const lab2=w=>ALLW[w]?`${ALLW[w]} ${w}`:w;

/* ---------- Basis: opgavetyper (danske opgavetekster, engelsk læses af engelsk stemme) ---------- */
const n3=L=>L===1?3:4;
const ordB=(L_,nm)=>mk('ord_'+nm,L=>{const it=pick(L_);
  return mc('Hvad hedder det på engelsk?',it[0],L_.filter(x=>x!==it).map(x=>x[0]),n3(L),{bigEmoji:it[2],hint:'Sig det, du ser, på dansk. Tryk på højttaleren ved svarene, og lyt efter, hvilket ord der passer.'})});
const hoerB=(L_,nm)=>mk('hoer_'+nm,L=>{const it=pick(L_);
  return mc(`${wd(it[0])} Hvilket billede er det?`,it[2],L_.filter(x=>x!==it).map(x=>x[2]),n3(L),{hint:'Lyt til ordet igen. Hvad hedder det på dansk? Find så billedet.'})});
const dkB=(L_,nm)=>mk('dk_'+nm,L=>{const it=pick(L_),o={hint:'Sig ordet højt, og tænk på, hvad det hedder på dansk. Hvilket af de danske ord passer?'};if(L===1)o.bigEmoji=it[2];
  return mc(`Hvad betyder ordet? ${wd(it[0])}`,it[1],L_.filter(x=>x!==it).map(x=>x[1]),n3(L),o)});
const saetH=(L_,tpl,nm)=>mk('saet_'+nm,L=>{const it=pick(L_),s=tpl(it)[0];
  return mc(`${en(s)} Hvilket billede passer?`,it[2],L_.filter(x=>x!==it).map(x=>x[2]),n3(L),{hint:'Lyt efter det vigtigste ord i sætningen. Hvad er det på dansk? Find så billedet.'})});
const saetM=(L_,tpl,nm)=>mk('mangl_'+nm,L=>{const it=pick(L_),s=tpl(it)[0],vis=s.replace(new RegExp('\\b'+it[0]+'\\b'),GAP);
  return mc(`Hvilket ord mangler? ${en(vis)}`,it[0],L_.filter(x=>x!==it).map(x=>x[0]),n3(L),{bigEmoji:it[2],hint:'Se på billedet, og sig sætningen med hvert ord for sig. Hvilket ord passer?'})});
const saetD=(L_,tpl,nm)=>mk('daSaet_'+nm,L=>{const it=pick(L_),[s,d]=tpl(it);
  return mc(`${en(s)} Hvad betyder det?`,d,L_.filter(x=>x!==it).map(x=>tpl(x)[1]),n3(L),{hint:'Find de ord, du kender. Hvilken dansk sætning passer?'})});
const fejlB=(L_,nm)=>mk('fejl_'+nm,L=>{const [a,b,c,d,e]=sample(L_,5),bad=`${c[2]} ${d[0]}`,ok=x=>lab(x);
  return mc('Tre af billederne har det rigtige engelske ord. Ét er forkert. Hvilket?',bad,L===1?[ok(a),ok(b)]:[ok(a),ok(b),ok(e)],n3(L),{hint:'Tryk på højttaleren ved hvert svar, og sammenlign med billedet. Hvilket ord passer ikke?'})});
const oddB=(nm,A_,B_)=>mk('odd_'+nm,L=>{const aw=new Set(A_.map(x=>x[0])),odd=pick(B_.filter(x=>!aw.has(x[0]))),ws=sample(A_,L===1?2:3);
  return mc('Hvilket billede passer ikke ind?',lab(odd),ws.map(lab),ws.length+1,{hint:'Se på billederne ét ad gangen. Hvilke af dem hører sammen? Hvilket er anderledes?'})});
const tSee=it=>['I see '+A(it[0])+'.','Jeg ser '+it[1]+'.'],tWear=it=>['I wear '+A(it[0])+'.','Jeg har '+it[1]+' på.'],tHave=it=>['I have '+A(it[0])+'.','Jeg har '+it[1]+'.'];
const tFood=it=>/^(milk|juice)$/.test(it[0])?['I drink '+it[0]+'.','Jeg drikker '+it[1]+'.']:['I eat '+A(it[0])+'.','Jeg spiser '+it[1]+'.'];
const tFam=it=>['I love my '+it[0]+'.','Jeg elsker min '+it[1].replace(/^en /,'')+'.'],tFeel=it=>['I am '+it[0]+'.','Jeg er '+it[1]+'.'],tWeath=it=>['It is '+it[0]+'.',null],tAct=it=>['I can '+it[0]+'.','Jeg kan '+it[1]+'.'];
const kit=(nm,list,tpl,noDa)=>{const K={o:ordB(list,nm),h:hoerB(list,nm),d:dkB(list,nm),f:fejlB(list,nm)};
  if(tpl){K.s=saetH(list,tpl,nm);K.m=saetM(list,tpl,nm);if(!noDa)K.t=saetD(list,tpl,nm)}return K};
const KA=kit('anim',ANIM,tSee),KF=kit('food',FOOD,tFood),KB=kit('body',BODY,tHave),KT=kit('toys',TOYS,tHave),KFe=kit('feel',FEEL,tFeel),KFa=kit('fam',FAM,tFam),KC=kit('cloth',CLOTH,tWear),KTr=kit('trans',TRANS,tSee),KW=kit('weath',WEATH,tWeath,true),KAc=kit('act',ACT,tAct),KCo=kit('col',COLS),KH=kit('hel',HEL),KN=kit('num',NUM),KO=kit('opp',OPL);
const simonB=saetH(ACT,it=>['Simon says '+it[0]+'!'],'simon');
/* Hilsner: situation → engelsk, og engelsk → dansk */
const helloB=mk('helloB',L=>{const it=pick(HEL);
  return mc(`${it[3]} Hvad siger du på engelsk?`,it[0],HEL.filter(x=>x!==it).map(x=>x[0]),n3(L),{bigEmoji:it[2],hint:'Tænk på, hvad du selv ville sige på dansk i den situation. Tryk på højttaleren ved svarene.'})});
const helloD=mk('helloD',L=>{const it=pick(HEL);
  return mc(`Hvad betyder ordet? ${wd(it[0])}`,it[1],HEL.filter(x=>x!==it).map(x=>x[1]),n3(L),{bigEmoji:it[2],hint:'Sig ordet højt. Hvornår bruger man det? Find det danske ord.'})});
/* Farver på ting */
const COLOF=[['an apple','🍎','red'],['a banana','🍌','yellow'],['a frog','🐸','green'],['the sun','☀️','yellow'],['a snowman','⛄','white'],['a carrot','🥕','orange'],['grapes','🍇','purple'],['a strawberry','🍓','red'],['grass','🌱','green'],['a lemon','🍋','yellow'],['the sea','🌊','blue'],['an orange','🍊','orange'],['a pig','🐷','pink'],['a bear','🐻','brown'],['chocolate','🍫','brown'],['a tomato','🍅','red']];
const COLN=['red','blue','green','yellow','orange','purple','black','white','brown','pink'];
const farveT=mk('farveT',L=>{const [a,e,c]=pick(COLOF),v=a==='grapes'?'are':'is';
  return mc(`${en(`What colour ${v} ${a}?`)} Hvad svarer du?`,c,COLN,n3(L),{bigEmoji:e,hint:'Se på billedet. Hvilken farve har det i virkeligheden? Tryk på højttaleren ved svarene.'})});
const oddCol=oddB('col',COLS,ANIM);
/* Tal */
const TING=['🍎','⭐','🐟','🎈','🐞','🚗','🍓','⚽','🌸','🐥'],NW=NUM.map(x=>x[0]);
const talB=mk('talB',L=>{const max=L===1?5:10,n=rnd(1,max),e=pick(TING),o=[];for(let k=1;k<=Math.min(10,max+1);k++)if(k!==n)o.push(NW[k-1]);
  return mc(`${en('How many?')} Hvor mange er der?`,NW[n-1],o,n3(L),{visual:`<div class="emo">${e.repeat(n)}</div>`,hint:'Tæl billederne ét ad gangen med fingeren. Hvad hedder tallet på engelsk? Tryk på højttaleren ved svarene.'})});
const talH=mk('talH',L=>{const max=L===1?5:10,n=rnd(1,max),e=pick(TING),o=[];for(let k=1;k<=Math.min(10,max+1);k++)if(k!==n)o.push(e.repeat(k));
  return mc(`${wd(NW[n-1])} Hvilket billede viser det?`,e.repeat(n),o,n3(L),{hint:'Tæl billederne i hver række. Hvilken række har lige så mange, som ordet siger?'})});
const talN=mk('talN',L=>{const max=L===1?5:10,n=rnd(1,max),o=[];for(let k=1;k<=10;k++)if(k!==n)o.push(String(k));
  return mc(`${wd(NW[n-1])} Hvilket tal er det?`,String(n),o,n3(L),{hint:'Sig tallene i rækkefølge på engelsk, og tæl på fingrene, indtil du hører ordet.'})});
const talR=mk('talR',L=>{const s=rnd(1,L===1?4:6),n=s+3,seq=NW.slice(s-1,s+2).join(', '),o=NW.filter(x=>x!==NW[n-1]);
  return mc(`${en(seq+', ___')} Hvad kommer så?`,NW[n-1],o,n3(L),{hint:'Sig tallene i rækkefølge, og tæl videre på fingrene.'})});
/* Modsætninger */
const oppM=mk('oppM',L=>{const i=rnd(0,6),sw=Math.random()<.5,x=OPL[2*i+(sw?1:0)],y=OPL[2*i+(sw?0:1)];
  return mc(`${wd(x[0])} Hvad er det modsatte?`,y[0],OPL.filter(z=>z!==x&&z!==y).map(z=>z[0]),n3(L),{bigEmoji:x[2],hint:'Tænk på ordet på dansk. Hvad er det modsatte? Find så det engelske ord.'})});
/* Gåder og sjov */
const RB=LS('animal|It says woof.|dog|cat,pig,cow,duck;animal|It says meow.|cat|dog,pig,cow,duck;animal|It says moo.|cow|dog,cat,pig,duck;animal|It says quack.|duck|dog,cat,pig,cow;animal|It says oink.|pig|dog,cat,cow,duck;animal|It has a long neck.|giraffe|pig,cat,duck,frog;animal|It is big and grey. It has a long nose.|elephant|cat,mouse,giraffe,pig;animal|It hops. It has long ears.|rabbit|dog,cow,pig,duck;food|It is yellow. Monkeys like it.|banana|apple,carrot,egg,cheese;food|It is red. It grows on a tree.|apple|banana,carrot,egg,cheese;food|It is orange. Rabbits like it.|carrot|apple,banana,egg,cake;food|It is white. You drink it.|milk|apple,banana,carrot,egg;food|It is for a birthday.|cake|milk,carrot,cheese,juice;clothes|You wear it on your head.|hat|sock,shoe,coat,dress;clothes|You wear them on your hands.|gloves|hat,shoe,coat,dress;clothes|You wear it when it is cold.|coat|dress,shirt,cap,glasses;transport|It has two wheels.|bike|bus,car,train,boat;transport|It goes on water.|boat|car,bus,train,bike;transport|It flies in the sky.|plane|car,bus,boat,bike;body|You see with them.|eye|ear,nose,hand,foot;body|You hear with them.|ear|eye,nose,hand,foot;body|You smell with it.|nose|eye,ear,hand,foot;toys|You kick it.|ball|doll,teddy,kite,robot;toys|It flies in the wind.|kite|ball,doll,robot,car;weather|It is wet. You need an umbrella.|rainy|sunny,snowy,windy,cloudy;weather|It is cold and white.|snowy|sunny,rainy,windy,cloudy;feel|You cry.|sad|happy,angry,tired,scared;feel|You want to sleep.|tired|happy,sad,angry,scared;family|It is my mum’s mum.|grandma|mum,dad,sister,brother');
const gaadeB=(nm,tags)=>mk('gaade_'+nm,L=>{const r=pick(RB.filter(x=>tags.includes(x[0]))),wr=r[3].split(',');
  return mc(`${en(r[1])} Hvad er det?`,lab2(r[2]),wr.map(lab2),n3(L),{hint:'Lyt efter de små ord i gåden. Hvad kan det være? Tryk på højttaleren ved svarene.'})});

/* ---------- Basis: opgavetyper til tekster ---------- */
const tQ=(o={})=>mk('tQ',L=>{const t=pick(TXof(TB,o)),[qq,a,w]=pick(t.q);
  return mc(`${en(t.plain)} ${qq}`,a,w,n3(L),{visual:`<div class="emo">${t.em.join(' ')}</div>`,hint:'Tryk på højttaleren, og lyt til teksten igen. Se på billederne. Hvad spørger spørgsmålet om?'})});
const hoerS=(o={})=>mk('hoerS',L=>{const s=pick(SSof(TB,o)),mine=s.tx.em.filter((e,i)=>i!==s.si&&e!==s.em),nu=e=>e!==s.em&&!e.includes(s.em)&&!s.em.includes(e),alle=uniq(ALLB.map(x=>x.em).filter(e=>nu(e)&&!mine.includes(e)));
  return mc(`${en(s.plain)} Hvilket billede passer?`,s.em,[...shuffle(mine.filter(nu)).slice(0,1),...shuffle(alle)].slice(0,3),n3(L),{hint:'Lyt efter de ord, du kender, og find billedet, der passer.'})});
const hoerD=(o={})=>mk('hoerD',L=>{const s=pick(SSof(TB,o)),mine=s.tx.da.filter((d,i)=>i!==s.si),alle=uniq(ALLB.map(x=>x.da).filter(d=>d!==s.da&&!mine.includes(d)));
  const op={hint:'Find de ord, du kender, og tænk på billedet. Hvilken dansk sætning passer?'};if(L===1)op.bigEmoji=s.em;
  return mc(`${en(s.plain)} Hvad betyder det?`,s.da,[...shuffle(mine),...shuffle(alle)].slice(0,3),n3(L),op)});
const isPl=w=>/[^su]s$/.test(w);
const ADJG=['red blue green yellow white brown','happy sad tired hungry','sunny rainy snowy windy'].map(x=>x.split(' ')),adjg=w=>ADJG.find(g=>g.includes(w.toLowerCase()));
const hulB=(o={})=>mk('hulB',L=>{const pv=(z,j)=>z.toks[j-1]?z.toks[j-1].w:'',ok=(z,j)=>{const x=z.toks[j];return (x.k==='n'&&pv(z,j)!=='an'&&!(pv(z,j)==='a'&&/^[aeiou]/i.test(x.w)))||(x.k==='t'&&adjg(x.w))||(x.k==='u'&&pv(z,j)==='can')},cand=[];
  SSof(TB,o).forEach(s=>s.toks.forEach((x,i)=>{if(ok(s,i))cand.push([s,i])}));
  const [s,i]=pick(cand),t=s.toks[i],pl=isPl(t.w),g=t.k==='t'?adjg(t.w):null,same=g?g.filter(w=>w!==t.w.toLowerCase()):uniq(ALLB.flatMap(z=>z.toks.filter((y,j)=>y.k===t.k&&y.w.toLowerCase()!==t.w.toLowerCase()&&isPl(y.w)===pl&&ok(z,j)).map(y=>y.w.toLowerCase())));
  return mc(`Hvilket ord mangler? ${en(join(s.toks.map((x,j)=>j===i?{w:GAP}:x)))}`,t.w.toLowerCase(),same,n3(L),{bigEmoji:s.em,hint:'Se på billedet, og sig sætningen. Hvilket ord mangler?'})});
const txB=(d,i)=>{const o={tx:[d,i]};return [[tQ(o),1,2,3],[hoerS(o),1,2,3],[hulB(o),1,2,3],[hoerD(o),1,2,3]]};

/* ---------- Avanceret: opgavetyper (engelske opgavetekster, dansk ledetråd) ---------- */
const ALF='abcdefghijklmnopqrstuvwxyz'.split('');
const aLetter=mk('aLetter',L=>{const i=rnd(0,25),l=ALF[i];return mc(`Which capital letter goes with the small letter <b>${l}</b>?`,l.toUpperCase(),sample(ALF.filter(x=>x!==l),3).map(x=>x.toUpperCase()),4,{hint:'Store og små bogstaver ligner nogle gange hinanden. Sig alfabetet, og find bogstavet.'})});
const aLetterS=mk('aLetterS',L=>{const i=rnd(0,25),l=ALF[i];return mc(`Which small letter goes with the capital letter <b>${l.toUpperCase()}</b>?`,l,sample(ALF.filter(x=>x!==l),3),4,{hint:'Store og små bogstaver ligner nogle gange hinanden. Sig alfabetet, og find bogstavet.'})});
const aNext=mk('aNext',L=>{const i=rnd(0,22),seq=ALF.slice(i,i+3).join(', ');return mc(`Which letter comes next? ${en(seq+', ___')}`,ALF[i+3],ALF.filter((x,j)=>j<i||j>i+3).slice(0,26),4,{hint:'Sig alfabetet fra begyndelsen. Hvilket bogstav kommer efter de tre?'})});
/* Begyndelseslyde: [lyd, bogstav, ord og billeder] */
const INR=[['a','a','apple 🍎 ant 🐜 alligator 🐊'],['b','b','ball ⚽ bus 🚌 bed 🛏️ bee 🐝 bat 🦇 bear 🐻 banana 🍌 boat ⛵ book 📖'],['k','c','cat 🐱 car 🚗 cow 🐮 cup ☕ cake 🍰'],['k','k','kite 🪁 key 🔑 king 🤴'],['d','d','dog 🐶 duck 🦆 door 🚪 doll 🪆 drum 🥁'],['e','e','egg 🥚 elephant 🐘 envelope ✉️'],['f','f','fish 🐟 frog 🐸 fork 🍴 flower 🌸 fox 🦊'],['g','g','goat 🐐 gift 🎁 grapes 🍇 guitar 🎸 girl 👧'],['h','h','hat 👒 house 🏠 horse 🐴 hand ✋ hen 🐔'],['j','j','juice 🧃 jar 🫙 jeans 👖 jet ✈️'],['l','l','lion 🦁 leg 🦵 leaf 🍃 lemon 🍋 ladder 🪜'],['m','m','mouse 🐭 moon 🌙 monkey 🐵 milk 🥛 map 🗺️'],['n','n','nose 👃 nest 🪺 nut 🥜 nurse 🧑‍⚕️'],['o','o','octopus 🐙 orange 🍊 olive 🫒'],['p','p','pig 🐷 pen 🖊️ pizza 🍕 pear 🍐 panda 🐼 parrot 🦜'],['r','r','rabbit 🐰 rain 🌧️ ring 💍 robot 🤖 rocket 🚀 rose 🌹'],['s','s','sun ☀️ sock 🧦 snake 🐍 star ⭐ sheep 🐑 spider 🕷️'],['t','t','tree 🌳 tiger 🐯 train 🚂 tent ⛺ taxi 🚕 turtle 🐢'],['v','v','van 🚐 violin 🎻 volcano 🌋'],['w','w','web 🕸️ watch ⌚ whale 🐳 worm 🪱 window 🪟 wolf 🐺'],['z','z','zebra 🦓 zero 0️⃣']];
const INW=INR.flatMap(([s,l,t])=>{const p=t.split(' '),r=[];for(let i=0;i<p.length;i+=2)r.push({w:p[i],e:p[i+1],s,l});return r});
const G1=new Set('a b k d e f g h j l m'.split(' ')),G2=new Set('n o p r s t v w z'.split(' '));
const grp=g=>g===1?INW.filter(x=>G1.has(x.s)):g===2?INW.filter(x=>G2.has(x.s)):INW;
const lw=x=>`${x.e} ${x.w}`;
const aFirst=g=>mk('aFirst'+g,L=>{const x=pick(grp(g)),ok=pick(INW.filter(y=>y.s===x.s&&y!==x)),wr=sample(INW.filter(y=>y.s!==x.s),3);
  return mc(`Which picture starts with the same sound as ${wd(x.w)}`,lw(ok),wr.map(lw),4,{bigEmoji:x.e,hint:'Sig ordet højt, og lyt til den første lyd. Find det billede, der begynder med den samme lyd. Tryk på højttaleren ved svarene.'})});
const aOddS=g=>mk('aOddS'+g,L=>{const x=pick(grp(g)),ws=sample(INW.filter(y=>y.s===x.s),3),odd=pick(INW.filter(y=>y.s!==x.s));
  return mc('Three of these words start with the same sound. Which word starts with a different sound?',lw(odd),ws.map(lw),4,{hint:'Sig hvert ord højt, og lyt til den første lyd. Hvilket ord begynder anderledes end de andre?'})});
const aInitL=g=>mk('aInitL'+g,L=>{const x=pick(grp(g)),wr=uniq(grp(g).filter(y=>y.s!==x.s).map(y=>y.l));
  return mc(`What is the first letter of ${wd(x.w)}`,x.l,wr,4,{bigEmoji:x.e,hint:'Sig ordet langsomt, og lyt til den første lyd. Hvilket bogstav passer til lyden?'})});
const aFirstL=g=>mk('aFirstL'+g,L=>{const x=pick(grp(g)),ok=pick(INW.filter(y=>y.l===x.l)),wr=sample(INW.filter(y=>y.s!==x.s),3);
  return mc(`Which word starts with the letter <b>${x.l}</b>?`,lw(ok),wr.map(lw),4,{hint:'Se på det første bogstav i hvert ord, eller lyt efter den første lyd. Tryk på højttaleren ved svarene.'})});
const aTypeF=g=>mk('aTypeF'+g,L=>{const x=pick(grp(g));
  return q.text(`Write the first letter of ${wd(x.w)}`,x.l,{bigEmoji:x.e,hint:'Sig ordet langsomt, og lyt til den første lyd. Skriv det bogstav, der passer til lyden.'})});
/* Korte ord (CVC) */
const CVC=LS('cat|🐱;dog|🐶;sun|☀️;pig|🐷;hat|👒;bed|🛏️;bus|🚌;cup|☕;pen|🖊️;bug|🐛;hen|🐔;fox|🦊;web|🕸️;van|🚐;map|🗺️;bat|🦇;nut|🥜;pin|📌;box|📦;cap|🧢;leg|🦵;log|🪵');
const FR={cat:'cot,cut',pig:'peg,pug',hat:'hit,hut',bed:'bad,bud',pen:'pin,pan',bug:'bag,big',dog:'dig,dug',cup:'cap,cop',sun:'sin,son',map:'mop,mug'};
const aEndL=mk('aEndL',L=>{const ls=uniq(CVC.map(x=>x[0].slice(-1))).filter(l=>CVC.some(x=>x[0].slice(-1)===l)),l=pick(ls),ok=pick(CVC.filter(x=>x[0].slice(-1)===l)),wr=sample(CVC.filter(x=>x[0].slice(-1)!==l),3);
  return mc(`Which word ends with the letter <b>${l}</b>?`,`${ok[1]} ${ok[0]}`,wr.map(x=>`${x[1]} ${x[0]}`),4,{hint:'Se på det sidste bogstav i hvert ord, eller lyt efter den sidste lyd. Tryk på højttaleren ved svarene.'})});
const aCVCpick=mk('aCVCpick',L=>{const k=pick(Object.keys(FR)),e=CVC.find(x=>x[0]===k)[1];
  return mc('Look at the picture. Which word is it?',k,[...FR[k].split(','),pick(CVC.filter(x=>x[0]!==k).map(x=>x[0]))],4,{bigEmoji:e,hint:'Lyt efter midten af ordet, den korte vokal. Tryk på højttaleren ved svarene, og find det rigtige.'})});
const aCVCfill=mk('aCVCfill',L=>{const x=pick(CVC.filter(y=>/^[^aeiou][aeiou][^aeiou]$/.test(y[0]))),v=x[0][1];
  return mc(`Which letter is missing in <b>${x[0][0]} _ ${x[0][2]}</b>?`,v,'aeiou'.split('').filter(c=>c!==v),4,{bigEmoji:x[1],hint:'Sig ordet langsomt, og lyt efter lyden i midten. Hvilken vokal passer?'})});
const DAW=/^(dag|han|hun|den|det|min|mit|mig|dig|sig|bor|for|med|som|nej|kan|vil|ved|var|der|sin|sit|dem|os)$/;
const aSpellCVC=mk('aSpellCVC',L=>{const x=pick(CVC.filter(y=>/^[^aeiou][aeiou][^aeiou]$/.test(y[0]))),w=x[0],v=w[1],wr=[...'aeiou'.split('').filter(c=>c!==v).slice(0,2).map(c=>w[0]+c+w[2]),w+w[2]].filter(x=>!DAW.test(x));
  return mc('Which spelling is right for the picture?',w,wr,4,{bigEmoji:x[1],hint:'Sig ordet langsomt, lyd for lyd. Hvilket ord ser rigtigt ud? Tryk på højttaleren ved svarene.'})});
const aReadWord=mk('aReadWord',L=>{const k=pick(Object.keys(FR)),e=CVC.find(x=>x[0]===k)[1];
  return mc('Read the words. Which word matches the picture?',k,[...FR[k].split(','),pick(CVC.filter(x=>x[0]!==k).map(x=>x[0]))],4,{bigEmoji:e,noRead:true,hint:'Læs ordene ét ad gangen, lyd for lyd. Hvilket ord passer til billedet?'})});
const aReadPic=mk('aReadPic',L=>{const x=pick(CVC);
  return mc(`Read the word. <b class="laesord">${x[0]}</b> Which picture is it?`,x[1],sample(CVC.filter(y=>y!==x),3).map(y=>y[1]),4,{noRead:true,hint:'Læs ordet lyd for lyd. Hvilket billede passer til ordet?'})});
const aTypeWord=mk('aTypeWord',L=>{const x=pick(CVC);
  return q.text('Write the word for the picture.',x[0],{bigEmoji:x[1],hint:'Sig ordet langsomt, lyd for lyd. Skriv et bogstav for hver lyd.'})});
/* Rim */
const RH=[['at','cat 🐱,hat 👒,bat 🦇,rat 🐀'],['og','dog 🐶,log 🪵,frog 🐸,fog 🌫️'],['en','hen 🐔,pen 🖊️,ten 🔟'],['ee','bee 🐝,tree 🌳,key 🔑'],['ake','cake 🍰,snake 🐍,lake 🏞️'],['ar','car 🚗,star ⭐,jar 🫙'],['ing','ring 💍,king 🤴,wing 🪽'],['oon','moon 🌙,spoon 🥄,balloon 🎈'],['ook','book 📖,hook 🪝,cook 🧑‍🍳'],['air','chair 🪑,bear 🐻,pear 🍐'],['ite','kite 🪁,light 💡,night 🌃'],['eep','sheep 🐑,sleep 😴,jeep 🚙'],['oat','boat ⛵,goat 🐐,coat 🧥'],['ed','bed 🛏️,red 🔴,sled 🛷'],['ouse','house 🏠,mouse 🐭'],['ox','box 📦,fox 🦊']].map(([r,t])=>({r,w:t.split(',').map(x=>{const p=x.split(' ');return {w:p[0],e:p[1],r}})}));
const RW=RH.flatMap(g=>g.w);
const aRhyme=mk('aRhyme',L=>{const g=pick(RH),[x,y]=sample(g.w,2);
  return mc(`Which word rhymes with ${wd(x.w)}`,lw(y),sample(RW.filter(z=>z.r!==g.r),3).map(lw),4,{bigEmoji:x.e,hint:'Ord, der rimer, lyder ens til sidst. Sig ordene højt. Tryk på højttaleren ved svarene.'})});
const aRhymePic=mk('aRhymePic',L=>{const g=pick(RH),[x,y]=sample(g.w,2);
  return mc(`Which picture rhymes with ${wd(x.w)}`,y.e,sample(RW.filter(z=>z.r!==g.r),3).map(z=>z.e),4,{bigEmoji:x.e,hint:'Sig billedernes navne højt. Hvilket slutter med den samme lyd som ordet?'})});
const aRhymeOdd=mk('aRhymeOdd',L=>{const g=pick(RH.filter(z=>z.w.length>=2)),ws=sample(g.w,2),odd=pick(RW.filter(z=>z.r!==g.r));
  return mc('Two of these words rhyme. Which word does not rhyme?',lw(odd),ws.map(lw),3,{hint:'Sig ordene højt og lyt til enden af hvert ord. Hvilket ord lyder anderledes til sidst?'})});
/* Sight words */
const SIGHT=[['I ___ a dog.','see','🐶',['the','is','my']],['I ___ my cat.','like','🐱',['a','is','the']],['The cat ___ big.','is','🐱',['my','a','see']],['I ___ run.','can','🏃',['a','the','my']],['I have ___ cat.','a','🐱',['is','can','see']],['I see ___ dog.','the','🐶',['is','can','like']],['This is ___ bag.','my','🎒',['is','can','see']],['___ like cake.','I','🍰',['The','Is','Can']],['This ___ my mum.','is','👩',['see','can','the']],['We ___ see the sun.','can','☀️',['is','a','my']],['___ dog is big.','The','🐶',['Is','Can','See']],['I ___ my toys.','like','🧸',['the','is','a']],['It ___ my hat.','is','👒',['see','can','a']],['The sun ___ hot.','is','☀️',['my','a','can']],['I can ___ a bird.','see','🐦',['the','is','my']],['I ___ jump and run.','can','🤸',['a','my','the']],['___ ball is red.','My','⚽',['Is','Can','See']]];
const aSight=mk('aSight',L=>{const [s,a,e,w]=pick(SIGHT);
  return mc(`Which word fits? ${en(s.replace('___',GAP))}`,a,w,4,{bigEmoji:e,hint:'Sig sætningen med hvert ord for sig. Hvilket lille ord passer? Tryk på højttaleren ved svarene.'})});
const SF={I:'if,it,in',a:'at,as,am',the:'she,then,this',is:'it,in,if',can:'cat,car,cap',see:'she,set,sit',like:'look,lake,lick',my:'me,may,by'};
const aSightFind=mk('aSightFind',L=>{const k=pick(Object.keys(SF));
  return mc(`Point to the word ${wd(k)}`,k,SF[k].split(','),4,{hint:'Se på bogstaverne i hvert ord. Lyt til ordet igen, og tryk på højttaleren ved svarene.'})});
/* Navneord og udsagnsord */
const NOUNS=[...ANIM,...FOOD.filter(x=>!/ /.test(x[0])),...TOYS,...CLOTH,...TRANS,...BODY],VERBS=ACT;
const aNounVerb=mk('aNounVerb',L=>{const v=Math.random()<.5,x=pick(v?VERBS:NOUNS);
  return mc(`Look at the word ${wd(x[0])} Is it a naming word or a doing word?`,v?'A doing word':'A naming word',[v?'A naming word':'A doing word'],2,{bigEmoji:x[2],hint:'Et navneord er en ting, et dyr eller en person. Et udsagnsord er noget, man gør. Kan man se det, eller kan man gøre det?'})});
const aDoWord=mk('aDoWord',L=>{const v=pick(VERBS),ns=sample(NOUNS,3);
  return mc('Which one is a doing word?',lab(v),ns.map(lab),4,{hint:'Et udsagnsord er noget, man gør. Hvilket af ordene kan man gøre?'})});
const aNameWord=mk('aNameWord',L=>{const n=pick(NOUNS),vs=sample(VERBS,3);
  return mc('Which one is a naming word?',lab(n),vs.map(lab),4,{hint:'Et navneord er en ting, et dyr eller en person. Hvilket af ordene er en ting, et dyr eller en person?'})});
const aActPic=mk('aActPic',L=>{const [v,,e]=pick(VERBS);
  return mc(`Which picture shows ${wd(v)}`,e,sample(VERBS.filter(x=>x[2]!==e),3).map(x=>x[2]),4,{hint:'Hvad gør personen på billedet? Sig det på dansk, og find så det engelske ord.'})});
/* Ental og flertal */
const PLW=LS('cat|cats|🐱;dog|dogs|🐶;pig|pigs|🐷;hen|hens|🐔;cow|cows|🐮;duck|ducks|🦆;frog|frogs|🐸;bee|bees|🐝;bird|birds|🐦;ball|balls|⚽;car|cars|🚗;hat|hats|👒;pen|pens|🖊️;cup|cups|☕;book|books|📖;star|stars|⭐;ring|rings|💍;kite|kites|🪁;bag|bags|🎒;sock|socks|🧦');
const aPlural=mk('aPlural',L=>{const [s,p,e]=pick(PLW),n=rnd(2,5);
  return mc(`${en(`One ${s}, ${['','','two','three','four','five'][n]} ___.`)}`,p,[s,s+"'s",s+'es'],4,{visual:`<div class="emo">${e.repeat(n)}</div>`,hint:'Er der mere end én, får navneordet som regel et -s til sidst. Tryk på højttaleren ved svarene.'})});
const aPluralPick=mk('aPluralPick',L=>{const [s,p,e]=pick(PLW),[s2,p2,e2]=pick(PLW.filter(x=>x[0]!==s)),n=rnd(2,4),many=Math.random()<.5;
  return mc(`Which picture shows ${wd(many?p:'one '+s)}`,many?e.repeat(n):e,[many?e:e.repeat(n),e2.repeat(n),e2],4,{hint:'Et -s til sidst betyder mere end én. Er der kun ét, står der ikke noget -s.'})});
const aOneMany=mk('aOneMany',L=>{const [s,p]=pick(PLW),many=Math.random()<.5;
  return mc(`Look at the word ${wd(many?p:s)} Is it one thing or more than one thing?`,many?'More than one':'One',[many?'One':'More than one'],2,{hint:'Lyt efter lyden til sidst i ordet. Et -s til sidst betyder som regel mere end én.'})});
/* Store bogstaver, punktum og sætninger */
const SENT3=['I see a cat.','Sam has a red hat.','The dog can run.','My mum is kind.','Mia likes the sun.','I like my pig.','Omar can see a bus.','The sun is hot.','Lily has a big dog.','Ben and I play ball.','Zara is my friend.','I can jump and run.','A bee is on the rose.','Leo sees a frog.','The cat is on the mat.','Ida has a red bag.','We like the zoo.','Kai can swim.','Eva has a pet hen.','Tom and I can run.'];
const NMS=['Sam','Mia','Omar','Lily','Ben','Zara','Leo','Ida','Kai','Eva','Tom'];
const lowerFirst=s=>s[0].toLowerCase()+s.slice(1),noStop=s=>s.slice(0,-1),qm=s=>s.slice(0,-1)+'?',capLast=s=>s.replace(/(\w+)\.$/,(m,w)=>cap(w)+'.');
const lowerName=s=>{const n=NMS.find(x=>new RegExp('\\b'+x+'\\b').test(s));return n?s.replace(n,lc(n)):null};
const lowerI=s=>/ I /.test(s)?s.replace(' I ',' i '):null;
const wrongs=s=>{const r=[lowerFirst(s),noStop(s),capLast(s),qm(s),lowerName(s),lowerI(s)].filter(x=>x&&x!==s);return uniq(r)};
const aCapPick=mk('aCapPick',L=>{const s=pick(SENT3);
  return mc('Which sentence is written correctly?',s,wrongs(s),4,{hint:'Et navn, ordet I og det første ord i en sætning starter med stort bogstav. Til sidst står et punktum.'})});
const aFullStop=mk('aFullStop',L=>{const s=pick(SENT3);
  return mc('Which sentence is finished in the right way?',s,[noStop(s),qm(s),s.slice(0,-1)+','],4,{hint:'En sætning, der fortæller noget, slutter med et punktum. Et spørgsmålstegn bruger man, når man spørger.'})});
const aMistake=mk('aMistake',L=>{const s=pick(SENT3),r=wrongs(s),b=pick(r.filter(x=>x!==capLast(s)&&x!==qm(s)).length?r.filter(x=>x!==capLast(s)&&x!==qm(s)):r),ok=sample(SENT3.filter(x=>x!==s),3);
  return mc('Three of these sentences are written correctly. Which sentence has a mistake?',b,ok,4,{hint:'Tjek hver sætning: Starter den med stort bogstav? Har navne og ordet I stort bogstav? Står der punktum til sidst?'})});
const capRet=mk('aCapRet',L=>{const pool=ALLA.filter(s=>s.ws.length<=6),s=pick(pool),fra=s.tx.ss,j=fra.indexOf(s),ss=fra.slice(j,j+2).length===2?fra.slice(j,j+2):fra.slice(-2),ok=ss.map(x=>x.plain).join(' ');
  return W.retStortTegn(ss.map(x=>x.plain),NAVA,{prompt:`Listen. ${en(ok)} Now fix the writing. Tap a word to give it a capital letter. Tap a dot to add a full stop.`,hint:'Det første ord i en sætning, navne og ordet I skal have stort bogstav. Sæt et punktum, når sætningen er færdig.'})});
const aBuildF=(o={})=>mk('aBuild',L=>{const base=o.tx||o.del!=null||o.upto!=null?SSof(TA,o):ALLA,pool=base.filter(s=>s.ws.length>=3&&s.ws.length<=6&&/\.$/.test(s.plain)),s=pick(pool.length?pool:ALLA.filter(x=>x.ws.length<=6)),nav=new Set(NAVA),vis=w=>nav.has(w)?w:lc(w),ws=s.ws.map(t=>vis(t.w)),fm=a=>cap(a.join(' '))+'.';
  const wr=new Set();for(let k=0;k<80&&wr.size<3;k++){const f=fm(shuffle([...ws]));if(f!==s.plain)wr.add(f)}
  let bl=ws;for(let k=0;k<30;k++){bl=shuffle([...ws]);if(bl.join()!==ws.join())break}
  return mc(`Put the words in order to make a sentence: <b>${bl.join(', ')}</b>`,s.plain,[...wr],4,{hint:'Find først det ord, der kan stå først i en sætning. Sig sætningen højt. Giver den mening?'})});
const aTQ=(o={})=>mk('aTQ',L=>{const t=pick(TXof(TA,o)),[qq,a,w]=pick(t.q);
  return mc(`Listen. ${en(t.plain)} ${qq}`,a,w,4,{hint:'Tryk på højttaleren, og lyt til teksten igen. Hvad spørger spørgsmålet om?'})});
const aMissF=(o={})=>mk('aMiss',L=>{const t=pick(TXof(TA,o)),cand=[];t.ss.forEach(s=>s.toks.forEach((x,i)=>{if((x.k==='n'||x.k==='t')&&!(s.toks[i-1]&&s.toks[i-1].w==='an'))cand.push([s,i])}));
  const [s,i]=pick(cand),x=s.toks[i],pl=isPl(x.w),vow=/^[aeiou]/i.test(x.w),same=uniq(ALLA.flatMap(z=>z.toks.filter(y=>y.k===x.k&&y.w!==x.w&&isPl(y.w)===pl&&/^[aeiou]/i.test(y.w)===vow).map(y=>y.w))),near=uniq(t.ss.flatMap(z=>z.toks.filter(y=>y.k===x.k&&y.w!==x.w&&isPl(y.w)===pl&&/^[aeiou]/i.test(y.w)===vow).map(y=>y.w)));
  const wr=[...shuffle(near),...shuffle(same)].slice(0,3),txt=t.ss.map(z=>z===s?join(z.toks.map((y,j)=>j===i?{w:GAP}:y)):z.plain).join(' ');
  return mc(`Listen. ${en(txt)} Which word is missing?`,x.w,wr,4,{hint:'Tryk på højttaleren, og lyt til hele teksten igen. Hvilket ord passer til det, der står i teksten?'})});
const ACTV=new Set('sees see gets goes go opens hops hop sat sits sit runs run hugs sleeps sleep feeds swim play plays jumps jump kicks claps cooks reads draws help nap'.split(' '));
const aTapNamingF=(o={})=>mk('aTapNaming',L=>{const p=SSof(TA,o).filter(s=>s.toks.some(t=>t.k==='n'||t.k==='e')),s=pick(p.length?p:ALLA);
  return W.tryk(`Listen. ${en(s.plain)} Tap the naming words.`,s.toks.map(t=>t.w),s.toks.map(t=>t.k==='n'||t.k==='e'),{hint:'Navneord er ting, dyr og personer. Navne er også navneord. Hvad kan du se eller pege på i sætningen?'})});
const aTapDoingF=(o={})=>mk('aTapDoing',L=>{const ok=s=>s.toks.some(t=>t.k==='u')&&s.toks.every(t=>t.k!=='u'||ACTV.has(t.w.toLowerCase())),p=SSof(TA,o).filter(ok),s=pick(p.length?p:ALLA.filter(ok));
  return W.tryk(`Listen. ${en(s.plain)} Tap the doing words.`,s.toks.map(t=>t.w),s.toks.map(t=>t.k==='u'),{hint:'Udsagnsord fortæller, hvad nogen gør. Hvad gør personen eller dyret i sætningen?'})});
/* Gåder og odd one out */
const RA=[['I have four legs. I say woof.','dog','cat,pig,cow'],['I say meow. I like fish.','cat','dog,pig,cow'],['I am yellow. Monkeys like me.','banana','apple,carrot,pizza'],['I live in the water. I can swim.','fish','cat,pig,hen'],['I give you milk. I say moo.','cow','pig,hen,horse'],['I am hot and yellow. I am in the sky.','sun','moon,cloud,rain'],['I have two wheels. You can ride me.','bike','bus,car,train'],['I am red. I grow on a tree.','apple','banana,carrot,egg'],['You wear me on your head.','hat','sock,shoe,coat'],['I come from a hen.','egg','apple,cake,pizza'],['I hop. I have long ears.','rabbit','dog,cow,pig'],['I have a very long neck.','giraffe','lion,pig,duck'],['I am cold and sweet. You eat me in summer.','ice cream','cake,bread,cheese'],['I can fly. I say tweet.','bird','cat,pig,fish'],['I make honey.','bee','cat,cow,fish'],['You read me. I have pages.','book','bag,hat,ball'],['I say quack.','duck','dog,cow,hen']];
const aRiddle=mk('aRiddle',L=>{const [t,a,w]=pick(RA);
  return mc(`${en(t)} What am I?`,lab2(a),w.split(',').map(lab2),4,{hint:'Lyt efter, hvad gåden fortæller. Hvad kan det være? Tryk på højttaleren ved svarene.'})});
const GRPS=[ANIM,FOOD,TOYS,CLOTH,TRANS,BODY];
const aOdd=mk('aOdd',L=>{const cnt={};GRPS.forEach(g=>g.forEach(x=>cnt[x[0]]=(cnt[x[0]]||0)+1));const ok=g=>g.filter(x=>cnt[x[0]]===1&&!/ /.test(x[0])),gs=sample(GRPS,2),ws=sample(ok(gs[0]),3),odd=pick(ok(gs[1]));
  return mc('Three of these belong together. Which one does not belong?',lab(odd),ws.map(lab),4,{hint:'Hvad har tre af billederne til fælles? Er det dyr, mad, legetøj, tøj, ting, der kører, eller dele af kroppen?'})});

/* ---------- Skriv selv ---------- */
const SKB=[
 {p:'Skriv det engelske ord, du siger, når du møder nogen.',c:['Jeg har skrevet et engelsk ord.','Jeg har skrevet ordet med små bogstaver.']},
 {p:'Skriv et farveord på engelsk. Hvilken farve kan du bedst lide?',c:['Jeg har skrevet et engelsk farveord.']},
 {p:'Skriv et tal på engelsk, fx three eller seven.',c:['Jeg har skrevet et tal med bogstaver.']},
 {p:'Skriv navnet på et dyr på engelsk. Brug billederne i bogen, hvis du er i tvivl.',c:['Jeg har skrevet et engelsk dyrenavn.']},
 {p:'Skriv et engelsk ord for noget, du kan spise eller drikke.',c:['Jeg har skrevet et engelsk ord for mad eller drikke.']},
 {p:'Skriv et engelsk ord for en del af din krop, fx eye eller nose.',c:['Jeg har skrevet et engelsk ord for en del af kroppen.']},
 {p:'Skriv et engelsk ord for noget tøj eller et stykke legetøj.',c:['Jeg har skrevet et engelsk ord for tøj eller legetøj.']},
 {p:'Skriv to engelske ord om, hvordan du har det, eller om vejret, fx happy og sunny.',c:['Jeg har skrevet to engelske ord.'],m:2},
 {p:'Skriv to engelske ord for personer i din familie, fx mum og dad.',c:['Jeg har skrevet to engelske ord for personer.'],m:2},
 {p:'Skriv tre engelske ord, som du kan godt lide.',c:['Jeg har skrevet tre engelske ord.','Jeg har sagt hvert ord højt.'],m:3}];
const SKA=[
 {p:'Write your name like this: My name is ... Use a capital letter for your name.',c:['My name starts with a capital letter.','My sentence ends with a full stop.']},
 {p:'Write a sentence about an animal. Start with: I see a ...',c:['I wrote I with a capital letter.','My sentence ends with a full stop.']},
 {p:'Write a sentence with a naming word and a doing word, for example: The dog can run.',c:['My sentence starts with a capital letter.','I have a naming word and a doing word.']},
 {p:'Write a sentence with two words that rhyme, for example: The cat sat on the mat.',c:['I have two words that rhyme.','My sentence ends with a full stop.']},
 {p:'Write a sentence about your family. Start with: My ...',c:['My sentence starts with a capital letter.','My sentence ends with a full stop.']},
 {p:'Write a sentence with the words I can.',c:['I wrote I with a capital letter.','My sentence ends with a full stop.']},
 {p:'Write a sentence about more than one thing, for example: I see two dogs.',c:['I used a word that ends in -s.','My sentence ends with a full stop.']},
 {p:'Write a sentence about something you like. Start with: I like ...',c:['I wrote I with a capital letter.','My sentence ends with a full stop.']},
 {p:'Write two sentences about your day. Remember capital letters and full stops.',c:['Both sentences start with a capital letter.','Both sentences end with a full stop.'],m:8},
 {p:'Write three sentences about yourself. Use the word my, the word I and a name.',c:['Every sentence starts with a capital letter.','Every sentence ends with a full stop.','My name has a capital letter.'],m:8}];
const skriv=d=>mk('skriv',L=>{const av=L>=3,s=(av?SKA:SKB)[d];
  return {kind:'skriv',prompt:av?`<b>Write now.</b> ${s.p}`:`<b>Skriv selv.</b> ${s.p}`,answer:'(skriv selv)',min:s.m||(av?4:1),checks:[...s.c,av?'I have checked every letter in my words.':'Jeg har kigget på ordet igen og tjekket bogstaverne.',av?'I have read my words aloud to myself.':'Jeg har sagt mit ord højt for mig selv.'],
    hint:av?'Skriv en hel sætning. Start med stort bogstav, og sæt et punktum til sidst. Gå tjeklisten igennem til sidst.':'Skriv ordet på engelsk. Kig i bogen eller på billederne, hvis du er i tvivl. Gå tjeklisten igennem til sidst.',explain:''}});

/* ---------- Siderne ---------- */
const {PB,PA,side,NT,BO,T,D,U,skB,skA}=TF.eHaefte('e0',skriv);
const aTapN=aTapNamingF,aTapD=aTapDoingF,aMiss=aMissF,aBuild=aBuildF;
const aFirst1=aFirst(1),aFirst2=aFirst(2),aFirst0=aFirst(0),aOddS1=aOddS(1),aOddS2=aOddS(2),aOddS0=aOddS(0),aInitL1=aInitL(1),aInitL2=aInitL(2),aFirstL1=aFirstL(1),aFirstL2=aFirstL(2),aTypeF1=aTypeF(1),aTypeF2=aTypeF(2);
const txA=(d,i,tap)=>{const o={tx:[d,i]};return [[aTQ(o),3],[aMiss(o),3],[tap(o),3],[aBuild(o),3]]};
const RBa=(nm,tags)=>gaadeB(nm,tags);
/* Del 1: Hello and colours / Letters A to M */
side(0,1,null,'Text 1: Hello!','Text 1: Mia and Ben','elaes',txB(0,0),txA(0,0,aTapN));
side(0,2,'e0_he','Hello and goodbye','Letters: big and small','esaet',[[helloB,1,2,4],[helloD,1,2,4],[KH.o,1,2,4]],[[aLetter,4],[aLetterS,4],[aNext,4]]);
side(0,3,'e0_co','Colours','First sounds: A to M','eord',[[KCo.o,1,1,4],[KCo.h,1,2,4],[KCo.d,1,2,4]],[[aFirst1,4],[aInitL1,4],[aFirstL1,4]]);
side(0,4,null,'Text 2: Colours','Text 2: The Bus','elaes',txB(0,1),txA(0,1,aTapD));
side(0,5,null,'What colour is it?','More first sounds','eord',[[farveT,1,2,4],[KCo.h,2,2,4],[KCo.o,2,2,4]],[[aOddS1,4],[aTypeF1,4],[aFirst1,4]]);
side(0,6,null,'Fix the mistakes','Fix the mistakes','esaet',[[KCo.f,1,2,4],[helloB,2,2,4],[farveT,2,2,4]],[[aMistake,4],[capRet,4],[aCapPick,4]]);
side(0,7,null,'Have fun: Odd one out','Have fun: Riddles','eord',[[oddCol,1,2,4],[farveT,1,2,4],[KCo.h,1,2,4]],[[aRiddle,4],[aOdd,4],[aFirstL1,4]]);
side(0,8,null,'Write: Hello and colours','Write now: My name','esaet',[skB(0),[helloB,1,2,4],[KCo.o,1,2,4],[farveT,1,2,4]],[skA(0),[aCapPick,3],[capRet,3],[aMistake,3]]);
/* Del 2: Numbers / Letters N to Z */
side(1,1,null,'Text 1: Counting','Text 1: The Zoo','elaes',txB(1,0),txA(1,0,aTapN));
side(1,2,'e0_nu','Numbers 1 to 10','First sounds: N to Z','eord',[[KN.o,1,1,4],[KN.h,1,2,4],[KN.d,1,2,4]],[[aFirst2,4],[aInitL2,4],[aEndL,4]]);
side(1,3,'e0_ct','Count in English','More sounds: N to Z','eord',[[talB,1,2,4],[talH,1,2,4],[talN,1,2,4]],[[aFirstL2,4],[aOddS2,4],[aTypeF2,4]]);
side(1,4,null,'Text 2: Ten balls','Text 2: The Garden','elaes',txB(1,1),txA(1,1,aTapN));
side(1,5,'e0_ct2','Count to 10','Last letters','eord',[[talB,2,2,4],[talR,1,2,4],[talH,2,2,4]],[[aEndL,4],[aFirst2,4],[aLetterS,4]]);
side(1,6,null,'Fix the mistakes','Fix the mistakes','esaet',[[KN.f,1,2,4],[talB,1,2,4],[talN,2,2,4]],[[aMistake,4],[aInitL2,4],[aCapPick,4]]);
side(1,7,null,'Have fun: Number games','Have fun: Sound riddles','eord',[[talR,1,2,4],[talH,1,2,4],[talN,1,2,4]],[[aRiddle,4],[aOdd,4],[aOddS2,4]]);
side(1,8,null,'Write: Numbers','Write now: A sentence with I','esaet',[skB(1),[KN.o,1,2,4],[talB,1,2,4],[talN,1,2,4]],[skA(1),[aFirst0,3],[aEndL,3],[aCapPick,3]]);
/* Del 3: Animals / Naming words */
side(2,1,null,'Text 1: On the farm','Text 1: My Pets','elaes',txB(2,0),txA(2,0,aTapN));
side(2,2,'e0_an','Animals','Naming words','eord',[[KA.o,1,1,4],[KA.h,1,2,4],[KA.d,1,2,4]],[[aNounVerb,4],[aNameWord,4],[aTapN({del:2}),4]]);
side(2,3,null,'Animals: pictures and sentences','Naming words: more','eord',[[KA.h,1,2,4],[KA.s,1,2,4],[KA.o,2,2,4]],[[aTapN({del:2}),4],[aNameWord,4],[aOdd,4]]);
side(2,4,null,'Text 2: At the zoo','Text 2: The Box','elaes',txB(2,1),txA(2,1,aTapD));
side(2,5,'e0_an2','Animals again','Find the naming words','eord',[[KA.d,2,2,4],[KA.m,1,2,4],[KA.t,1,2,4],[KA.s,2,2,3]],[[aNounVerb,4],[aMiss({del:2}),4],[aTapN({del:2}),4]]);
side(2,6,null,'Fix the mistakes','Fix the mistakes','esaet',[[KA.f,1,2,4],[KA.o,2,2,4],[KA.m,1,2,4]],[[aMistake,4],[capRet,4],[aFullStop,4]]);
side(2,7,null,'Have fun: Animal riddles','Have fun: Odd one out','eord',[[RBa('ani',['animal']),1,2,4],[KA.s,1,2,4],[oddB('ani',ANIM,FOOD),1,2,4]],[[aRiddle,4],[aOdd,4],[aNameWord,4]]);
side(2,8,null,'Write: Animals','Write now: I see a ...','esaet',[skB(2),[KA.o,1,2,4],[KA.h,1,2,4],[KA.m,1,2,4]],[skA(2),[aNounVerb,3],[aNameWord,3],[aCapPick,3]]);
/* Del 4: Food and family / Short words */
side(3,1,null,'Text 1: Lunch','Text 1: The Pig','elaes',txB(3,0),txA(3,0,aTapN));
side(3,2,'e0_fo','Food','Short words: cat, dog, sun, pig','eord',[[KF.o,1,1,4],[KF.h,1,2,4],[KF.d,1,2,4]],[[aCVCpick,4],[aCVCfill,4],[aSpellCVC,4]]);
side(3,3,'e0_fa','My family','Read the words','eord',[[KFa.o,1,1,4],[KFa.h,1,2,4],[KFa.d,1,2,4]],[[aReadWord,4],[aReadPic,4],[aCVCpick,4]]);
side(3,4,null,'Text 2: My family','Text 2: The Bug','elaes',txB(3,1),txA(3,1,aTapD));
side(3,5,null,'Food and family','Spell the words','eord',[[KF.s,1,2,4],[KF.m,1,2,4],[KFa.s,1,2,4],[KF.t,1,2,3]],[[aTypeWord,4],[aEndL,4],[aSpellCVC,4]]);
side(3,6,null,'Fix the mistakes','Fix the mistakes','esaet',[[KF.f,1,2,4],[KFa.f,1,2,4],[KF.m,1,2,4]],[[aMistake,4],[aCVCfill,4],[aSpellCVC,4]]);
side(3,7,null,'Have fun: Food riddles','Have fun: Word puzzles','eord',[[RBa('fo',['food','family']),1,2,4],[oddB('fo',FOOD,ANIM),1,2,4],[KFa.h,2,2,4]],[[aRiddle,4],[aOddS0,4],[aRhymeOdd,4]]);
side(3,8,null,'Write: Food','Write now: A short word story','esaet',[skB(3),[KF.o,1,2,4],[KFa.o,1,2,4],[KF.m,1,2,4]],[skA(3),[aCVCpick,3],[aTypeWord,3],[aCapPick,3]]);
/* Del 5: Body and clothes / Rhyming words */
side(4,1,null,'Text 1: My body','Text 1: Cat and Hat','elaes',txB(4,0),txA(4,0,aTapN));
side(4,2,'e0_bo','My body','Rhyming words','eord',[[KB.o,1,1,4],[KB.h,1,2,4],[KB.d,1,2,4]],[[aRhyme,4],[aRhymeOdd,4],[aRhymePic,4]]);
side(4,3,'e0_cl','Clothes','Rhyming pictures','eord',[[KC.o,1,1,4],[KC.h,1,2,4],[KC.d,1,2,4]],[[aRhymePic,4],[aRhyme,4],[aOdd,4]]);
side(4,4,null,'Text 2: My clothes','Text 2: The Frog','elaes',txB(4,1),txA(4,1,aTapD));
side(4,5,null,'Body and clothes','More rhymes','eord',[[KB.s,1,2,4],[KB.m,1,2,4],[KC.s,1,2,4],[KC.t,1,2,3]],[[aRhymeOdd,4],[aReadWord,4],[aTypeWord,4]]);
side(4,6,null,'Fix the mistakes','Fix the mistakes','esaet',[[KB.f,1,2,4],[KC.f,1,2,4],[KB.m,1,2,4]],[[aMistake,4],[aRhyme,4],[aCapPick,4]]);
side(4,7,null,'Have fun: Body riddles','Have fun: Rhyme riddles','eord',[[RBa('bo',['body','clothes']),1,2,4],[oddB('bo',BODY,CLOTH),1,2,4],[KC.h,2,2,4]],[[aRiddle,4],[aRhymeOdd,4],[aOdd,4]]);
side(4,8,null,'Write: Body and clothes','Write now: Rhyming words','esaet',[skB(4),[KB.o,1,2,4],[KC.o,1,2,4],[KC.m,1,2,4]],[skA(4),[aRhyme,3],[aRhymePic,3],[aCapPick,3]]);
/* Del 6: Toys and feelings / Sight words */
side(5,1,null,'Text 1: My toys','Text 1: I Can See','elaes',txB(5,0),txA(5,0,aTapN));
side(5,2,'e0_to','My toys','Sight words','eord',[[KT.o,1,1,4],[KT.h,1,2,4],[KT.d,1,2,4]],[[aSight,4],[aSightFind,4],[aMiss({del:5}),4]]);
side(5,3,'e0_fe','Feelings','Sight words: more','eord',[[KFe.o,1,1,4],[KFe.h,1,2,4],[KFe.d,1,2,4]],[[aSightFind,4],[aSight,4],[aBuild({del:5}),4]]);
side(5,4,null,'Text 2: How do I feel?','Text 2: My Hat','elaes',txB(5,1),txA(5,1,aTapN));
side(5,5,null,'Toys and feelings','Sight words in sentences','eord',[[KT.s,1,2,4],[KT.m,1,2,4],[KFe.s,1,2,4],[KFe.t,1,2,3]],[[aSight,4],[aReadWord,4],[aMiss({del:5}),4]]);
side(5,6,null,'Fix the mistakes','Fix the mistakes','esaet',[[KT.f,1,2,4],[KFe.f,1,2,4],[KT.m,1,2,4]],[[aMistake,4],[aSight,4],[capRet,4]]);
side(5,7,null,'Have fun: Toy riddles','Have fun: Word hunt','eord',[[RBa('to',['toys','feel']),1,2,4],[oddB('to',TOYS,FOOD),1,2,4],[KFe.h,2,2,4]],[[aRiddle,4],[aSightFind,4],[aBuild({upto:5}),4]]);
side(5,8,null,'Write: Toys and feelings','Write now: I can see ...','esaet',[skB(5),[KT.o,1,2,4],[KFe.o,1,2,4],[KFe.m,1,2,4]],[skA(5),[aSight,3],[aSightFind,3],[aCapPick,3]]);
/* Del 7: Transport and weather / Doing words */
side(6,1,null,'Text 1: Go!','Text 1: Playtime','elaes',txB(6,0),txA(6,0,aTapD));
side(6,2,'e0_tr','Transport','Doing words','eord',[[KTr.o,1,1,4],[KTr.h,1,2,4],[KTr.d,1,2,4]],[[aNounVerb,4],[aDoWord,4],[aActPic,4]]);
side(6,3,'e0_we','Weather','Doing words: more','eord',[[KW.o,1,1,4],[KW.h,1,2,4],[KW.d,1,2,4]],[[aTapD({del:6}),4],[aDoWord,4],[aActPic,4]]);
side(6,4,null,'Text 2: The weather','Text 2: At Home','elaes',txB(6,1),txA(6,1,aTapD));
side(6,5,null,'Transport and weather','Doing words in sentences','eord',[[KTr.s,1,2,4],[KTr.m,1,2,4],[KW.s,1,2,4],[KTr.t,1,2,3]],[[aNounVerb,4],[aMiss({del:6}),4],[aBuild({del:6}),4]]);
side(6,6,null,'Fix the mistakes','Fix the mistakes','esaet',[[KTr.f,1,2,4],[KW.f,1,2,4],[KTr.m,1,2,4]],[[aMistake,4],[aTapD({del:6}),4],[aFullStop,4]]);
side(6,7,null,'Have fun: Riddles on the road','Have fun: Doing riddles','eord',[[RBa('tr',['transport','weather']),1,2,4],[oddB('tr',TRANS,ANIM),1,2,4],[KW.h,2,2,4]],[[aRiddle,4],[aOdd,4],[aDoWord,4]]);
side(6,8,null,'Write: Transport and weather','Write now: What I can do','esaet',[skB(6),[KTr.o,1,2,4],[KW.o,1,2,4],[KTr.m,1,2,4]],[skA(6),[aNounVerb,3],[aDoWord,3],[aCapPick,3]]);
/* Del 8: Big and small, actions / One and more than one */
side(7,1,null,'Text 1: Big and small','Text 1: Two Dogs','elaes',txB(7,0),txA(7,0,aTapN));
side(7,2,'e0_op','Big and small','One and more than one','eord',[[KO.o,1,1,4],[KO.h,1,2,4],[oppM,1,2,4]],[[aPlural,4],[aPluralPick,4],[aOneMany,4]]);
side(7,3,'e0_ac','Actions','Plurals: more','eord',[[KAc.o,1,1,4],[KAc.h,1,2,4],[KAc.d,1,2,4]],[[aPlural,4],[aOneMany,4],[aPluralPick,4]]);
side(7,4,null,'Text 2: I can','Text 2: The Farm','elaes',txB(7,1),txA(7,1,aTapD));
side(7,5,null,'Big, small and actions','Plurals in sentences','eord',[[KAc.s,1,2,4],[KAc.m,1,2,4],[KAc.t,1,2,4],[oppM,2,2,3]],[[aMiss({del:7}),4],[aPlural,4],[aTapN({del:7}),4]]);
side(7,6,null,'Fix the mistakes','Fix the mistakes','esaet',[[KO.f,1,2,4],[KAc.f,1,2,4],[KAc.m,1,2,4]],[[aMistake,4],[aPlural,4],[capRet,4]]);
side(7,7,null,'Have fun: Simon says','Have fun: Count the animals','eord',[[simonB,1,2,4],[oppM,1,2,4],[oddB('ac',ACT,ANIM),1,2,4]],[[aRiddle,4],[aPluralPick,4],[aOdd,4]]);
side(7,8,null,'Write: Big and small','Write now: More than one','esaet',[skB(7),[KO.o,1,2,4],[KAc.o,1,2,4],[oppM,1,2,4]],[skA(7),[aPlural,3],[aOneMany,3],[aCapPick,3]]);
/* Del 9: Colours again / Capital letters and full stops */
side(8,1,null,'Text 1: At the park','Text 1: My Name','elaes',txB(8,0),txA(8,0,aTapN));
side(8,2,'e0_wc','What colour is it?','Capital letters','eord',[[farveT,1,2,4],[KCo.h,1,2,4],[KCo.o,1,2,4]],[[aCapPick,4],[aFullStop,4],[capRet,4]]);
side(8,3,'e0_co2','Colours again','Capital letters: more','eord',[[KCo.d,1,2,4],[farveT,2,2,4],[KCo.h,2,2,4]],[[capRet,4],[aCapPick,4],[aMistake,4]]);
side(8,4,null,'Text 2: My dog','Text 2: Days','elaes',txB(8,1),txA(8,1,aTapD));
side(8,5,null,'Colours and pictures','Full stops','eord',[[farveT,1,2,4],[KCo.f,1,2,4],[oddCol,1,2,4]],[[aFullStop,4],[capRet,4],[aMiss({del:8}),4]]);
side(8,6,null,'Fix the mistakes','Fix the mistakes','esaet',[[KCo.f,2,2,4],[farveT,1,2,4],[KCo.o,2,2,4]],[[aMistake,4],[capRet,4],[aCapPick,4]]);
side(8,7,null,'Have fun: Colour riddles','Have fun: Name riddles','eord',[[farveT,1,2,4],[oddCol,1,2,4],[KCo.d,1,2,4]],[[aRiddle,4],[aBuild({del:8}),4],[aOdd,4]]);
side(8,8,null,'Write: My favourite colour','Write now: My name and my day','esaet',[skB(8),[farveT,1,2,4],[KCo.o,1,2,4],[KCo.h,1,2,4]],[skA(8),[aCapPick,3],[aFullStop,3],[capRet,3]]);
/* Del 10: English mix / Build a sentence */
side(9,1,null,'Text 1: My day','Text 1: The Big Day','elaes',txB(9,0),txA(9,0,aTapN));
side(9,2,null,'Animals and food','Build a sentence','eord',[[KA.o,1,2,4],[KF.o,1,2,4],[KA.h,1,2,4]],[[aBuild({upto:9}),4],[aFullStop,4],[aSight,4]]);
side(9,3,null,'Toys and feelings','Build a sentence: more','eord',[[KT.o,1,2,4],[KFe.o,1,2,4],[KT.h,1,2,4]],[[aBuild({upto:9}),4],[aCapPick,4],[aPlural,4]]);
side(9,4,null,'Text 2: Good night','Text 2: Bedtime','elaes',txB(9,1),txA(9,1,aTapD));
side(9,5,null,'Mix: words and sentences','Review: words in a text','eord',[[KA.s,1,2,4],[KF.m,1,2,4],[KT.t,1,2,4]],[[aMiss({upto:9}),4],[aTapN({upto:9}),4],[aTapD({upto:9}),4]]);
side(9,6,null,'Fix the mistakes','Fix the mistakes','esaet',[[KA.f,1,2,4],[KF.f,1,2,4],[KT.f,1,2,4]],[[aMistake,4],[capRet,4],[aSpellCVC,4]]);
side(9,7,null,'Have fun: Mix of riddles','Have fun: Sounds and rhymes','eord',[[RBa('mx',['animal','food','clothes','transport','body','toys','weather','feel','family']),1,2,4],[oddB('mx',ANIM,TOYS),1,2,4],[simonB,1,2,4]],[[aRiddle,4],[aRhymeOdd,4],[aOddS0,4]]);
side(9,8,'e0_mx','Write and the big review','Write now and the big review','esaet',[skB(9),[KA.o,1,2,3],[KF.o,1,2,3],[KT.o,1,2,3],[KFe.o,1,2,3],[KCo.o,1,2,3]],[skA(9),[aCapPick,3],[aPlural,3],[aSight,3],[aRhyme,3],[aFirst0,3]]);

TF.regHaefte(PB,PA,{sid:'eng',grade:0,old:'eg0',id:'eg0',prefix:'e0',title:'0. klasse',temaB:'Hello English! De første ord med billeder: hilsner, farver, tal, dyr, mad og meget mere',temaA:'Letters and sounds: bogstaver, lyde, rim, de første små ord og sætninger på engelsk'});
TF.EH[0]={B:PB,A:PA,TB,TA,ALLB,ALLA};
})();

TF.KL.klar[0]=true;
