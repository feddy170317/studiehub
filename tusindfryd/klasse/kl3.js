/* Tusindfryd: Natur/teknologi 3. klasse som års-hæfte (Basis og Avanceret), 10 dele á 8 sider.
   Rytme i hver del: 1 Opdag · 2 Lær fagordene · 3 Øv · 4 Sortér og sammenlign · 5 Undersøg som en forsker · 6 Aflæs tabeller og diagrammer · 7 Hav det sjovt · 8 Skriv selv og gentag.
   Alle tekster og opgaver er selvskrevne. Opgavetyperne er små fabrikker, der får deres data fra delene nedenfor. */
(function(){
const TF=(typeof window!=='undefined'?window:globalThis).TF;
const {pick,sample,shuffle,q,uniq,rnd}=TF;
let UID=0;
const nm=(f,p)=>{Object.defineProperty(f,'name',{value:p+(++UID)});return f};
const R=s=>Array.isArray(s)?s:s.trim().split('\n').map(l=>l.trim()).filter(Boolean).map(l=>l.split('|').map(x=>x.trim()));
const cap=s=>s[0].toUpperCase()+s.slice(1);
const key=x=>[x.prompt,x.eq,x.visual,x.answer].join('|');
const first=(rows,seen,mkq)=>{let x;for(const r of shuffle(rows)){x=mkq(r);if(!seen||!seen.has(key(x)))return x}return x};
const tries=(mkq,seen)=>{let x;for(let i=0;i<12;i++){x=mkq();if(!seen||!seen.has(key(x)))return x}return x};
/* Svarmuligheder: 3 på trin 1, ellers 4 */
/* Det rigtige svar må ikke være det længste: vælg forkerte muligheder, så mindst én er lige så lang */
const ln=x=>String(x).replace(/<[^>]+>/g,'').length;
const MC=(p,right,wr,L,hint,o)=>{const c=L===1?3:4,w=shuffle(wr.filter(x=>x&&x!==right));let ch=w.slice(0,c-1);
  if(ch.length&&Math.max(...ch.map(ln))<ln(right)){const rest=w.slice(c-1).sort((a,b)=>ln(b)-ln(a));
    if(rest.length&&ln(rest[0])>Math.min(...ch.map(ln))){const big=rest.filter(x=>ln(x)>=ln(right)),pk=big.length?pick(big):rest[0],i=ch.map(ln).indexOf(Math.min(...ch.map(ln)));ch[i]=pk}}
  return q.mc(p,right,ch,Object.assign({hint,count:c},o))};

/* Bank: rækker »spørgsmål|rigtigt|forkert|forkert|forkert|ledetråd (valgfri)« */
const B=(s,hint,o)=>{const rows=R(s);return nm((L,t,seen)=>first(rows,seen,r=>MC(r[0],r[1],[r[2],r[3],r[4]],L,r[5]||hint,o)),'bank')};
/* Faktatekst med spørgsmål (læses af barnet selv, står i reading) */
const TXT=(text,s,hint)=>{const rows=R(s);return nm((L,t,seen)=>first(rows,seen,r=>MC(r[0],r[1],[r[2],r[3],r[4]],L,r[5]||hint,{reading:`<p>${text}</p>`,rtype:'l'})),'tekst')};
/* Fagord: rækker »ord|forklaring|sætning med ___|ord, der også passer (valgfri, med komma)«. De nævnte ord bliver aldrig forkerte svar til sætningen */
const TERM=s=>{const rows=R(s),ords=rows.map(r=>r[0]);
  const hnt=r=>r[2]?`Prøv ordene i denne sætning: ${r[2]}`:'Læs forklaringen igen, og tænk på et eksempel, du kender.',ud=r=>ords.filter(o=>!(r[3]||'').split(',').includes(o));
  return {
    ord:nm((L,t,seen)=>first(rows,seen,r=>MC(`Hvilket fagord passer? <b>${cap(r[1])}.</b>`,r[0],ords,L,hnt(r))),'tord'),
    def:nm((L,t,seen)=>first(rows,seen,r=>MC(`Hvad betyder fagordet <b>${r[0]}</b>?`,cap(r[1]),rows.map(x=>cap(x[1])),L,'Læs alle forklaringerne, og stryg dem, der handler om noget helt andet.')),'tdef'),
    luk:nm((L,t,seen)=>first(rows.filter(r=>r[2]),seen,r=>MC(`Hvilket fagord mangler? <b>${r[2]}</b>`,r[0],ud(r),L,'Sig sætningen højt med hvert ord, og tænk på, hvad ordet betyder.')),'tluk')};
};
/* Sortér: rækker »ting|gruppe|emoji (valgfri)|grupper, der også passer (valgfri, med komma)«. sv = spørgsmål pr. gruppe, si = tekst, der skal læses først */
const SORT=(s,cp,hint,sv,si)=>{const it=R(s).map(r=>({n:r[0],c:r[1],e:r[2],u:(r[3]||'').split(',')})),ej=(x,c)=>x.c!==c&&!x.u.includes(c),ls=si?{reading:'<p>'+si+'</p>',rtype:'l'}:{},fk=x=>{const o=cats.filter(c=>!x.u.includes(c));return o.length>2?o:cats},sq=c=>(typeof sv==='function'?sv(c):sv&&sv[c])||`Hvilken af disse passer til »<b>${c}</b>«?`,cats=uniq(it.map(x=>x.c)),vis=x=>x.e?{bigEmoji:x.e}:{};
  return {
    find:nm((L,t,seen)=>first(it,seen,x=>MC((cp||'Hvilken gruppe hører <b>{x}</b> til?').replace('{x}',x.n),x.c,fk(x),L,hint,Object.assign(vis(x),ls))),'sfind'),
    vaelg:nm((L,t,seen)=>tries(()=>{const c=pick(cats),r=pick(it.filter(x=>x.c===c)),w=sample(it.filter(x=>ej(x,c)),3).map(x=>x.n);return MC(sq(c),r.n,w,L,hint,ls)},seen),'svaelg'),
    odd:nm((L,t,seen)=>tries(()=>{const c=pick(cats.filter(k=>it.filter(x=>x.c===k).length>=3)),same=sample(it.filter(x=>x.c===c),3).map(x=>x.n),o=pick(it.filter(x=>ej(x,c)));
      return MC(`Hvilken af disse hører <b>ikke</b> med til de andre? <br><small>(Grupper: ${cats.join(' · ')})</small>`,o.n,same,L,'Find de ting, der ligner hinanden. Den, der er anderledes, er svaret.',Object.assign({explain:`De andre hører til gruppen »${c}«.`},ls))},seen),'sodd')};
};
/* Sandt eller falsk: rækker »påstand|S eller F|forklaring« */
const SFG=(s,hint)=>{const rows=R(s);return nm((L,t,seen)=>first(rows,seen,r=>{const t_=r[1]==='S';return q.mc('<b>Sandt eller falsk?</b> '+r[0],t_?'Sandt':'Falsk',[t_?'Falsk':'Sandt'],{count:2,hint:r[3]||hint,explain:r[2]||''})}),'sandt')};
/* Gåder og »Hvem er jeg?«: rækker »ledetråde|svar|forkert|forkert|forkert« */
const GAADE=(s,pre,hint)=>{const rows=R(s);return nm((L,t,seen)=>first(rows,seen,r=>MC(`<b>${pre}</b> ${r[0]}`,r[1],[r[2],r[3],r[4]],L,hint)),'gaade')};

/* Aflæs tabeller, søjlediagrammer og billeddiagrammer (nye tal hver gang) */
const FOR=['border:2px solid #1f9a5d;padding:4px 14px'];
const vTab=(sp,labs,vals)=>`<div style="text-align:center"><b>${sp.tit}</b><table style="margin:6px auto;border-collapse:collapse"><tr><th style="${FOR[0]};background:#e6f5ec">${sp.k0}</th><th style="${FOR[0]};background:#e6f5ec">${sp.k1}</th></tr>${labs.map((l,i)=>`<tr><td style="${FOR[0]}">${l}</td><td style="${FOR[0]};text-align:center">${vals[i]}</td></tr>`).join('')}</table></div>`;
const vBar=(sp,labs,vals)=>{const sc=130/Math.max(...vals);return `<div style="text-align:center"><b>${sp.tit}</b><div style="display:flex;align-items:flex-end;justify-content:center;gap:10px;margin-top:8px;border-bottom:3px solid #555;padding:0 10px">${labs.map((l,i)=>`<div style="display:flex;flex-direction:column;align-items:center;justify-content:flex-end"><span style="font-weight:bold">${vals[i]}</span><div style="width:38px;height:${Math.round(vals[i]*sc)}px;background:#1f9a5d;border-radius:4px 4px 0 0"></div></div>`).join('')}</div><div style="display:flex;justify-content:center;gap:10px;font-size:.8em">${labs.map(l=>`<span style="${labs.some(x=>x.split(' ').some(o=>o.replace(/m/g,'mm').length>7))?'width:38px;padding-bottom:3px;line-height:1.1;writing-mode:vertical-rl;transform:rotate(180deg);display:flex;align-items:center;justify-content:flex-end':'width:38px;text-align:center'}">${l}</span>`).join('')}</div></div>`};
const enh=(sp,s)=>s>1?sp.ting:({fugle:'fugl',timer:'time',minutter:'minut',arter:'art',grader:'grad',planter:'plante',personer:'person'}[sp.ting]||sp.ting);
const vPic=(sp,labs,vals,s)=>`<div style="text-align:center"><b>${sp.tit}</b><table style="margin:6px auto;border-collapse:collapse">${labs.map((l,i)=>`<tr><td style="${FOR[0]}">${l}</td><td style="${FOR[0]};text-align:left">${sp.e.repeat(vals[i]/s)}</td></tr>`).join('')}</table><div>${sp.e} = ${s} ${enh(sp,s)}</div></div>`;
/* f = led med forholdsord, nosum = tallene må ikke lægges sammen (temperatur, puls, samme plante), mix = rækkerne blandes, I = »hvornår var der N?« */
const AFL=(sp,mode,adv)=>nm((L,t,seen)=>tries(()=>{
  const P=sp.pic||{s:[1,2],lo:[1,1],hi:[7,7]},ai=adv?1:0,n=adv?6:5,s=mode==='pic'?P.s[ai]:1,F=sp.f||(l=>(sp.pre||'')+l),ting=sp.ting;let labs=sp.lab.slice(0,n);
  let vals;do{vals=labs.map(()=>mode==='pic'?s*rnd(P.lo[ai],P.hi[ai]):rnd(sp.lo,sp.hi));if(sp.gen)vals=sp.gen(n).map(v=>mode==='pic'?Math.max(s,Math.round(v/s)*s):v)}while(new Set(vals).size<n);if(sp.asc)vals.sort((p,c)=>p-c);if(sp.desc)vals.sort((p,c)=>c-p);
  if(sp.mix){const oo=shuffle(labs.map((_,i)=>i));labs=oo.map(i=>labs[i]);vals=oo.map(i=>vals[i])}
  const vis=(mode==='tab'?vTab:mode==='bar'?vBar:vPic)(sp,labs,vals,s);
  const ser=sp.asc||sp.desc,kinds=(adv?['diff','range','above','sum2','total']:L===1?['max','min','val']:['max','min','val','diff','sum2']).filter(k=>!(sp.nosum&&(k==='sum2'||k==='total'))&&!(ser&&(k==='max'||k==='min'))&&!(sp.nomin&&k==='min')).concat(sp.I?['inv']:[]);
  const bar=mode==='bar',pg=mode==='pic'&&s>1?`Tæl billederne i rækken, og gang med ${s}. `:mode==='pic'?'Tæl billederne i rækken. ':'';
  const kd=pick(kinds),ix=shuffle(labs.map((_,i)=>i)),a=ix[0],b=ix[1],hi=Math.max(...vals),lo=Math.min(...vals),o={visual:vis};
  if(kd==='max')return MC(sp.mx,labs[vals.indexOf(hi)],labs,L,bar?'Find den højeste søjle. Hvad står der under den?':mode==='pic'?'Find den længste række billeder. Hvad står der ud for den?':'Find det største tal i tabellen. Hvilken række står det i?',o);
  if(kd==='min')return MC(sp.mn,labs[vals.indexOf(lo)],labs,L,bar?'Find den laveste søjle. Hvad står der under den?':mode==='pic'?'Find den korteste række billeder. Hvad står der ud for den?':'Find det mindste tal i tabellen. Hvilken række står det i?',o);
  if(kd==='inv')return MC(sp.I(vals[a]),labs[a],labs,L,pg?pg+'Hvilken række passer?':bar?`Find ${vals[a]} over en af søjlerne. Hvad står der under den?`:`Find ${vals[a]} i tabellen. Hvilken række står det i?`,o);
  const num=(p,v,h)=>q.num(p,v,Object.assign({noEval:true,hint:h},o));
  if(kd==='val')return num(sp.V?sp.V(labs[a]):`Hvor mange ${ting} var der ${F(labs[a])}?`,vals[a],pg?'Find rækken med navnet. '+pg.trim():bar?'Find søjlen med navnet under, og aflæs tallet over den.':'Find rækken med navnet, og aflæs tallet.');
  const [x,y]=vals[a]>vals[b]?[a,b]:[b,a];
  if(kd==='diff')return num(sp.D?sp.D(labs[x],labs[y]):`Hvor mange flere ${ting} var der ${F(labs[x])} end ${F(labs[y])}?`,vals[x]-vals[y],pg+'Find begge tal. Træk det mindste fra det største.');
  if(kd==='sum2')return num(sp.S2?sp.S2(labs[a],labs[b]):`Hvor mange ${ting} var der i alt ${F(labs[a])} og ${F(labs[b])}?`,vals[a]+vals[b],pg+'Find de to tal, og læg dem sammen.');
  if(kd==='total')return num(sp.T||`Hvor mange ${ting} var der i alt ${sp.all}?`,vals.reduce((p,c)=>p+c,0),pg+'Læg alle tallene sammen. Tag dem ét ad gangen.');
  if(kd==='range')return num(sp.R||`Hvor stor er forskellen mellem det største og det mindste antal ${ting}?`,hi-lo,pg+'Find det største og det mindste tal. Træk det mindste fra det største.');
  const K=[...vals].sort((p,c)=>p-c)[rnd(0,n-2)];
  return num(sp.kq?sp.kq(K):`${sp.kp[0]} hvor mange ${sp.kp[1]} var der mere end ${K} ${ting}?`,vals.filter(v=>v>K).length,pg+(bar?'Se på søjlerne én ad gangen':'Gå ned ad rækkerne')+`, og sæt et mærke ved hvert tal, der er større end ${K}.`);
},seen),'aflaes');

/* Skriv selv: min. 20 ord i Basis, 30 i Avanceret */
const SK=[];
function skriv(d){const S=SK[d];return nm(L=>({kind:'skriv',prompt:'<b>Skriv selv.</b> '+S.p,answer:'(skriv selv)',min:L>=3?30:20,checks:[...S.b,...(L>=3?S.a:[]),'Jeg har læst min tekst igennem og rettet fejl.'],
  hint:L>=3?'Skriv mindst 30 ord. Brug fagord fra delen, og gå tjeklisten igennem til sidst.':'Skriv mindst 20 ord. Brug nogle af fagordene, og gå tjeklisten igennem til sidst.',explain:''}),'skriv')}
const {PB,PA,side2,NT,sk}=TF.dHaefte('n3',skriv);
const skA=d=>[skriv(d),3,3,1,NT];

/* Fælles opgaver til »Undersøg som en forsker« */
const FORSKB=`Du vil undersøge, om en bønne spirer hurtigere i lys eller i mørke. Hvad skal du gøre ens for begge bønner?|Give dem samme jord og samme mængde vand|Give den ene meget vand og den anden slet intet|Stille dem to helt forskellige steder med forskellig jord|Lade den ene stå i en kasse og den anden i et vindue og vande dem forskelligt|Der må kun være én ting, der er forskellig: lyset.
Hvad kalder man et gæt på, hvad der vil ske, før man laver forsøget?|En hypotese|Et resultat|En konklusion|En fejl|Den kommer FØR forsøget.
Hvornår skriver en forsker sine målinger ned?|Mens forsøget foregår|Aldrig|Kun når alt går galt|Næste år|Tænk på, hvad man ellers kan glemme.
Hvorfor laver man et forsøg flere gange?|For at være mere sikker på resultatet|Fordi det er sjovt|For at få et andet svar|Fordi lærerens ur går forkert|Tænk på, om ét forsøg kan være tilfældigt.
Hvad er et resultat?|Det, du ser og måler i forsøget|Dit gæt før forsøget|En regel, som alle skal følge|En tegning af dig selv|Resultatet kommer, EFTER du har lavet forsøget.
Hvad gør du, hvis resultatet ikke passer med din hypotese?|Skriver resultatet ned og tænker over hvorfor|Retter resultatet, så det passer|Lader som om forsøget ikke fandt sted|Smider papiret ud|En god forsker er ærlig.
Hvem skal være med, når du undersøger noget med varme, ild eller kemikalier?|En voksen|Din legetøjsbamse|Ingen|Kun en ven på din egen alder|Nogle forsøg kan være farlige.
Hvilket redskab bruger du til at måle, hvor lang en plante er?|En lineal|Et termometer|En vægt|Et stopur|Tænk på, hvad man måler med: længde, varme, tyngde eller tid.
Hvilket redskab bruger du til at måle, hvor længe noget varer?|Et stopur|En lineal|Et termometer|En lup|Tænk på, hvad der måler tid.
Hvad hedder det, du finder ud af til sidst i et forsøg?|En konklusion|En hypotese|Et spørgsmål|En overraskelse|Den kommer til allersidst.`;
const FORSKA=`Du vil undersøge, om en bold hopper højere fra en høj tabehøjde. Hvad skal du ændre, og hvad skal være ens?|Ændre højden. Bolden og underlaget skal være ens|Ændre bolden og højden på samme tid|Ændre underlaget og bolden|Ændre alt, så forsøget bliver spændende|I en fair test ændrer man kun én ting ad gangen.
Du tester, om planter vokser bedst i lys eller mørke. Hvad er det, du ændrer med vilje?|Lyset|Mængden af vand|Slagsen af planter|Potternes størrelse|Tænk på, hvad forsøget handler om. Alt andet skal være ens.
Hvad kaldes det, du måler i en fair test?|Resultatet|Det, du ændrer|Det, der skal være ens|Hypotesen|Det er det, du skriver ned i tabellen.
Du tester, hvilket papir der suger mest vand. Du bruger forskellige mængder vand på de tre ark. Hvad er der galt?|Mængden af vand skulle have været ens|Du skulle have brugt flere ark|Papiret skulle have været sort|Der er ikke noget galt|Hvad skal være ens i en fair test?
Hvorfor skal man gentage en måling tre gange og finde et gennemsnit?|For at mindske tilfældige fejl|For at få flere tal i tabellen|Fordi man altid skal bruge tre|For at forsøget varer længere|Tænk på, om én måling kan være lidt forkert.
Eva måler tre gange: 12 cm, 13 cm og 11 cm. Hvad er et godt bud på den rigtige længde?|12 cm|Mindre end 10 cm|Over 20 cm|Det kan man ikke sige|Se på tallet midt imellem de tre.
Hvilken konklusion kan Omar drage? Planten, der fik vand, voksede 8 cm. Planten uden vand voksede 1 cm.|Vand hjalp planten med at vokse|Planter vokser bedst uden vand|Planterne voksede lige meget|Planten uden vand voksede mest|Sammenlign de to tal. Hvad var forskellen?
Hvad er det bedste sted at skrive dine målinger?|I en tabel|På en løs seddel, der kan blive væk|Kun i hovedet|På bagsiden af hånden|Så andre kan se dem og sammenligne dem.
Hvad betyder det, at et forsøg ikke er fair?|Der er mere end én ting, der er forskellig|Man har brugt en lineal og et stopur til at måle|Man har skrevet resultatet ned|Man har haft en voksen med|Tænk på, hvor mange ting man må ændre.
Hvorfor skal man bruge samme måleredskab hver gang?|Så målingerne kan sammenlignes|Fordi det ser pænere ud|Fordi man ikke må låne nye|Så forsøget bliver hurtigere|Tænk på, om to forskellige redskaber måler helt ens.`;
const FB=B(FORSKB,'Tænk på, hvordan en rigtig forsker arbejder.'),FA=B(FORSKA,'Tænk på, hvad der skal være ens, og hvad der må være forskelligt.');

/* En del = 8 sider i hvert spor */
function DEL(d,X){
  const mk=(S,adv)=>{const o={};
    o.tx=S.tx.map(t=>TXT(t[0],t[1],S.th));o.tm=TERM(S.ord);o.so=SORT(S.sort,S.sp,S.sh,S.sv,S.si);
    const oe=R(S.oev),h=Math.ceil(oe.length/2);o.o1=B(oe.slice(0,h),S.th);o.o2=B(oe.slice(h),S.th);o.oa=B(oe,S.th);
    const fo=R(S.fors),g=Math.ceil(fo.length/2);o.f1=B(fo.slice(0,g),'Tænk på, hvad en forsker gør: gæt, undersøg, skriv ned og forklar.');o.f2=B(fo.slice(g),'Tænk på, hvad en forsker gør: gæt, undersøg, skriv ned og forklar.');
    o.ga=GAADE(S.gaade,'Gåde:','Læs ledetrådene igen. Hvilket svar passer til dem alle?');o.sf=SFG(S.sf,S.sfh);o.hv=GAADE(S.hvem,'Hvem er jeg?','Læs ledetrådene igen. Hvilket svar passer til dem alle?');
    o.at=AFL(S.af,'tab',adv);o.ab=AFL(S.af,'bar',adv);o.ap=AFL(S.af,'pic',adv);return o};
  const b=mk(X.B,false),a=mk(X.A,true),T=X.t,TA=X.tA||X.t,I=X.ids||[],k=i=>`d${d}p${i}`;
  const pg=(i,sec,secA,skp)=>side2(I[i-1]||null,k(i),T[i-1],TA[i-1],X.sk,sec,secA);
  pg(1,[[b.tx[0],1,2,4],[b.tx[1],1,2,4],[b.tx[2],1,2,4]],[[a.tx[0],3,3,4],[a.tx[1],3,3,4],[a.o1,3,3,4]]);
  pg(2,[[b.tm.ord,1,2,4],[b.tm.def,1,2,4],[b.tm.luk,1,2,4]],[[a.tm.ord,3,3,4],[a.tm.luk,3,3,4],[a.tm.def,3,3,4]]);
  pg(3,[[b.o1,1,2,5],[b.o2,1,2,5],[b.tm.luk,1,2,3]],[[a.o1,3,3,5],[a.o2,3,3,5],[a.tm.luk,3,3,3]]);
  pg(4,[[b.so.find,1,2,4],[b.so.vaelg,1,2,4],[b.so.odd,1,2,4]],[[a.so.find,3,3,4],[a.so.vaelg,3,3,4],[a.so.odd,3,3,4]]);
  pg(5,[[b.f1,1,2,4],[b.f2,1,2,4],[FB,1,2,4]],[[a.f1,3,3,4],[a.f2,3,3,4],[FA,3,3,4]]);
  pg(6,[[b.at,1,2,4],[b.ab,1,2,4],[b.ap,1,2,4]],[[a.at,3,3,4],[a.ab,3,3,4],[a.ap,3,3,4]]);
  pg(7,[[b.ga,1,2,4],[b.sf,1,2,4],[b.hv,1,2,4]],[[a.ga,3,3,4],[a.sf,3,3,4],[a.hv,3,3,4]]);
  pg(8,[sk(d),[b.oa,1,2,4],[b.tm.ord,1,2,4],[b.so.find,1,2,4]],[skA(d),[a.oa,3,3,4],[a.tm.ord,3,3,4],[a.so.find,3,3,4]]);
}
/* ===== Del 1: Dyrene i verden ===== */
SK[1]={p:'Vælg et dyr, og skriv om det. Skriv, hvilken dyregruppe det hører til, og hvor det bor. Skriv også, hvad der gør det godt til netop det sted.',b:['Jeg har skrevet, hvilken gruppe dyret hører til.','Jeg har skrevet, hvad dyret spiser, og hvor det bor.'],a:['Jeg har skrevet mindst én tilpasning og forklaret, hvorfor den hjælper dyret.','Jeg har brugt mindst tre fagord fra delen.']};
DEL(1,{sk:'ndyr',ids:['n3_ke',null,'n3_bo','n3_pa'],
t:['Opdag: Dyrenes kendetegn','Lær fagordene: Dyr','Øv dig: Dyr i hele verden','Sortér og sammenlign: Pattedyr, fugle og krybdyr','Undersøg som en forsker: Smådyr i haven','Aflæs: Fugle ved foderbrættet','Hav det sjovt: Gæt et dyr','Skriv selv: Mit yndlingsdyr'],
tA:['Opdag: Levende og ikke-levende','Lær fagordene: Nøgler og tilpasning','Øv dig: Tilpasning og habitat','Sortér: Levende eller ikke-levende?','Undersøg som en forsker: Smådyr på skovbunden','Aflæs: Dyr i skoven','Hav det sjovt: Gæt et dyr','Skriv selv: Et dyr og dets sted'],
B:{th:'Tænk på, hvad du ved om dyrene og de steder, de bor.',sh:'Tænk på, hvad dyrets krop er dækket af, og hvordan det får unger.',sfh:'Tænk på, hvad du har lært om dyregrupperne.',
tx:[['Pattedyr har pels eller hår, og de får levende unger, som drikker mælk hos moren. Mennesker er også pattedyr. Hunde, katte, heste og hvaler er pattedyr. Pattedyr trækker vejret med lunger. Selv hvaler og delfiner har lunger og må op til overfladen for at få luft.',`Hvad drikker pattedyrenes unger?|Mælk hos moren|Saft fra planter|Vand fra søen|Honning|Tænk på, hvad en baby får.
Hvilket af disse dyr er et pattedyr?|Hvalen|Frøen|Hajen|Hønen|Se, hvilke dyr teksten nævner.
Hvad bruger pattedyr til at trække vejret?|Lunger|Gæller|Halen|Øjnene|Læs sætningen om luft.
Hvorfor må en hval op til overfladen?|For at få luft|For at få mad|For at sove i solen|For at finde sine unger|Tænk på, hvad lungerne skal bruge.`],
['Fugle har fjer og to ben. De har vinger, og de fleste kan flyve. Fugle lægger æg med hård skal. Moren eller faren ruger på æggene, til ungerne klækkes. Strudsen og pingvinen kan ikke flyve. Pingvinen bruger sine vinger til at svømme med.',`Hvad er en fugls krop dækket af?|Fjer|Pels|Skæl|Pigge|Se på første sætning.
Hvor mange ben har en fugl?|2|4|6|8|Tænk på en høne eller en due.
Hvad kalder man det, når en fugl sidder på sine æg og holder dem varme?|At ruge|At svømme|At flyve|At grave|Find sætningen om æggene.
Hvilken fugl kan ikke flyve?|Pingvinen|Duen|Ørnen|Svalen|Læs de to sidste sætninger.`],
['Krybdyr har tør hud med skæl. De er vekselvarme, så kroppen får samme varme som omgivelserne. Derfor ligger firben og slanger ofte i solen for at blive varme. Padder som frøer og tudser har fugtig hud uden skæl. De lægger deres æg i vand. Ungerne hedder haletudser.',`Hvad er et krybdyrs krop dækket af?|Tør hud med skæl|Fjer|Pels|Fugtig hud uden skæl|Læs første sætning.
Hvorfor ligger et firben i solen?|For at blive varmt|For at blive vådt|For at lægge æg|For at finde mad|Tænk på ordet vekselvarm.
Hvad hedder en frøs unger?|Haletudser|Killinger|Kyllinger|Hvalpe|Find sætningen om ungerne.
Hvor lægger padder deres æg?|I vand|På en gren|Under sneen|I en rede af strå|Find sætningerne om padder.`]],
ord:`pattedyr|dyr med pels, der får levende unger og giver dem mælk|Et ___ som en ko giver mælk til sin kalv.
fugl|dyr med fjer og vinger, der lægger æg med hård skal|En ___ har fjer og lægger æg med hård skal.
krybdyr|dyr med tør hud med skæl, fx slanger og firben|En slange er et ___ og har tør hud med skæl.
padde|dyr med fugtig hud, der lægger æg i vand, fx en frø|En ___ som en frø lægger sine æg i vand.
insekt|lille dyr med seks ben og tre kropsdele|Et ___ har altid seks ben.
rovdyr|dyr, der jager og spiser andre dyr|Ræven er et ___ og jager mus.|pattedyr
planteæder|dyr, der kun spiser planter|Koen er en ___ og spiser græs.
tilpasning|noget, der gør, at dyret passer til stedet, det bor|Isbjørnens tykke pels er en ___ til kulden.
dvale|en lang søvn om vinteren, hvor kroppen bruger meget lidt energi|Pindsvinet ligger i ___ hele vinteren.
vekselvarm|har en kropsvarme, der følger omgivelserne|Et firben er ___ og skal i solen for at blive varmt.`,
oev:`Hvilket dyr bor på savannen i Afrika?|Løven|Isbjørnen|Pindsvinet|Pingvinen|Tænk på det varme græsland.
Hvilket dyr bor, hvor der er is og sne langt mod nord?|Isbjørnen|Giraffen|Elefanten|Kamelen
Hvilket dyr kan klare sig i ørkenen i flere dage uden at drikke?|Kamelen|Hvalen|Isbjørnen|Frøen
Hvorfor har isbjørnen tyk pels og et lag spæk?|Det holder den varm i kulden|Det hjælper den med at flyve|Det gør den god til at klatre|Det hjælper den med at grave
Hvad bruger en giraf sin lange hals til?|At nå blade højt oppe i træerne|At svømme under vandet i søen|At grave dybe huller i jorden|At fange fisk i havet om natten
Hvorfor har en elefant store ører?|De hjælper den med at komme af med varme|De hjælper den med at flyve rundt|De gør den usynlig i skoven|De bruges som åre, når den svømmer
Hvad bruger en pingvin sine vinger til?|At svømme|At flyve højt|At grave|At klatre
Hvilket dyr bor i regnskoven og svinger sig fra gren til gren?|Aben|Isbjørnen|Kamelen|Torsken
Hvilket dyr bor ikke af sig selv i Danmark?|Løven|Ræven|Egernet|Pindsvinet
Hvorfor løber mange dyr på savannen hurtigt?|De kan undslippe rovdyr|De skal nå et tog|De har ikke andet at lave|De skal fange fisk
Hvilket dyr bor i havet, men er et pattedyr?|Hvalen|Torsken|Hajen|Rokken
Hvilket dyr er et krybdyr?|Slangen|Frøen|Ræven|Uglen
Hvilket dyr er et insekt?|Sommerfuglen|Edderkoppen|Sneglen|Frøen|Tæl benene. Insekter har seks.
Hvor mange ben har en edderkop?|8|6|4|10
Hvilket dyr lægger æg?|Hønen|Koen|Hunden|Hesten
Hvilket dyr har skæl?|Torsken|Hunden|Katten|Duen
Hvad er en fødekæde?|En række af, hvem der spiser hvem|En kæde af guld, som man går med|En lang række af dyr, der løber efter hinanden|En liste over alle dyrenes navne|Tænk på, hvem der spiser hvad.
Hvilket dyr er et rovdyr?|Ræven|Koen|Haren|Hesten`,
sort:`koen|pattedyr|🐮
hvalen|pattedyr|🐋
flagermusen|pattedyr|🦇
hønen|fugle|🐔
pingvinen|fugle|🐧
uglen|fugle|🦉
torsken|fisk|🐟
hajen|fisk|🦈
gedden|fisk
slangen|krybdyr|🐍
firbenet|krybdyr|🦎
krokodillen|krybdyr|🐊
frøen|padder|🐸
skrubtudsen|padder
salamanderen|padder
bien|insekter|🐝
sommerfuglen|insekter|🦋
myren|insekter|🐜`,
fors:`Du vil se, hvilke smådyr der bor under en sten i haven. Hvad gør du med dyrene, når du er færdig?|Sætter dem forsigtigt tilbage, hvor du fandt dem|Tager dem med hjem i lommen og gemmer dem|Lægger dem i solen på en varm sten|Giver dem slik og kage at spise|Dyr skal have det godt.
Du gætter på, at fuglene kan lide solsikkefrø bedre end brød. Hvad kalder man dit gæt?|En hypotese|Et resultat|En konklusion|Et redskab|Gættet kommer før forsøget.
Du tæller 12 fugle ved foderbrættet om mandagen og 5 om tirsdagen. Hvad er tallene?|Resultater|Hypoteser|Gæt|Spørgsmål|Det er tal, du fandt ved at tælle.
Du vil se, om snegle foretrækker salat eller kartoffel. En voksen er med. Hvad skal du tælle?|Hvor mange snegle der kommer til hver slags|Hvor høj salaten er blevet i haven|Hvor mange blade der er på træet|Hvad klokken er, når sneglene kommer|Tænk på, hvad forsøget skal vise.
Sneglene fik både salat og kartoffel. De spiste mest af salaten. Hvad er konklusionen?|Sneglene kan lide salat bedre end kartoffel|Sneglene spiser kun om natten, når det er mørkt|Sneglene kan flyve hen til salaten|Salaten voksede på stedet af sig selv|Konklusionen skal passe til resultatet.
Du vil se en regnorm bevæge sig på fugtig jord, og en voksen hjælper. Hvad skal du sørge for?|At den ikke tørrer ud, og at du er forsigtig|At den ligger i solen i en hel time|At den får salt på ryggen|At den bliver kold og tør på jorden|Regnorme skal være fugtige.
Hvorfor tegner du dyret, mens du kigger på det?|Man ser flere detaljer og husker det bedre|Så dyret bliver stille og rolig|Så man kan bytte det med en ven|Så dyret bliver stærkere og større|Tænk på, hvad man opdager, når man tegner.
Du har talt benene på fem dyr og skrevet det i en tabel. Hvad gør du bagefter?|Ser efter mønstre, fx hvilke dyr der har seks ben|Sletter tabellen og starter forfra igen|Gætter på nye tal uden at se efter|Tegner kun halerne på alle dyrene|En tabel kan vise mønstre.`,
gaade:`Jeg har pels og siger »mjav«. Jeg fanger mus.|Katten|Koen|Fuglen|Fisken
Jeg har otte ben og spinder et net.|Edderkoppen|Sommerfuglen|Bien|Myren
Jeg bor i havet, har lunger og giver mine unger mælk.|Hvalen|Torsken|Hajen|Krabben
Jeg har fjer, men kan ikke flyve. Jeg svømmer godt og bor, hvor det er koldt.|Pingvinen|Duen|Svalen|Uglen
Jeg starter som et æg, bliver til en larve og en puppe. Til sidst har jeg vinger.|Sommerfuglen|Frøen|Hønen|Slangen
Jeg er grøn og hopper. Mine unger hedder haletudser.|Frøen|Slangen|Firbenet|Kaninen`,
hvem:`Jeg bor på savannen og har en meget lang hals. Jeg spiser blade fra træernes top.|Giraffen|Løven|Zebraen|Elefanten
Jeg har snabel og store ører. Jeg er det største dyr på land.|Elefanten|Kamelen|Giraffen|Løven
Jeg sover om dagen og jager mus om natten. Jeg har fjer og store øjne.|Uglen|Hønen|Duen|Solsorten
Jeg har pigge på ryggen og ruller mig sammen. Jeg sover hele vinteren.|Pindsvinet|Egernet|Haren|Ræven
Jeg bor i en bikube. Jeg samler nektar og laver honning.|Bien|Myren|Fluen|Hvepsen`,
sf:`Alle fugle kan flyve.|F|Pingvinen og strudsen kan ikke flyve.
Hvaler er pattedyr.|S|De har lunger og giver mælk til ungerne.
En edderkop er et insekt.|F|Den har otte ben. Insekter har seks.
Frøer lægger deres æg i vand.|S|Æggene bliver til haletudser.
Slanger har pels.|F|De har tør hud med skæl.
Mennesker er pattedyr.|S|Vi har hår, og babyer drikker mælk.
Fisk trækker vejret med lunger.|F|Fisk bruger gæller.
Flagermus er fugle.|F|De er pattedyr, der kan flyve.`,
af:{tit:'Fugle ved foderbrættet',k0:'Dag',k1:'Antal fugle',lab:['mandag','tirsdag','onsdag','torsdag','fredag','lørdag'],f:l=>'om '+l+'en',ting:'fugle',lo:2,hi:14,e:'🐦',mx:'På hvilken dag var der flest fugle?',mn:'På hvilken dag var der færrest fugle?',all:'på alle dagene',kp:['På','dage']}},
A:{th:'Tænk på kendetegn, tilpasning og de steder, dyrene bor.',sh:'Tænk på, om tingen vokser, får unger eller frø, og om den engang har haft liv.',sfh:'Tænk på kendetegnene ved levende ting og på tilpasninger.',
tx:[['Forskere deler tingene i verden i levende og ikke-levende. Levende ting har brug for energi, trækker vejret, vokser, mærker omgivelserne og kan få unger eller frø. Et træ flytter sig ikke, men det er levende, for det vokser og laver frø. En ild kan vokse og bevæge sig, men den er ikke levende, for den får ikke unger og spiser ikke. En sten er ikke levende. Et frø ser dødt ud, men det er levende og kan spire, når det får vand.',`Hvorfor er et træ levende, selv om det ikke flytter sig?|Det vokser og laver frø|Det har ben og kan gå rundt|Det kan løbe om natten|Det er meget højt og gammelt|Se på, hvad levende ting kan.
Hvorfor er en ild ikke levende?|Den får ikke unger og spiser ikke|Den er varm og lyser i mørke|Den kan ikke bevæge sig overhovedet|Den kan ikke vokse, selv om den får luft|Sammenlign med listen over, hvad levende ting gør.
Hvad kan et frø, selv om det ser dødt ud?|Spire, når det får vand|Løbe væk, når det bliver mørkt|Spise mad som et lille dyr|Flyve væk fra planten|Læs den sidste sætning.
Hvad hører ikke til kendetegnene ved levende ting?|At de er lavet af sten|At de vokser|At de mærker omgivelserne|At de har brug for energi|Tænk på, hvad en sten kan.`],
['En bestemmelsesnøgle hjælper dig med at finde ud af, hvad et dyr hedder. Du stiller små ja/nej-spørgsmål, fx: Har dyret ben? Har det vinger? Hver gang du svarer, bliver listen over dyr kortere. Til sidst er der kun ét dyr tilbage. Nøglen kan kun bruge kendetegn, man kan se, som antal ben, vinger, skæl eller pels. Dyrene har også tilpasninger. Ræven har en busket hale, der holder den varm, når den sover. Frøens grønne farve hjælper den med at skjule sig mellem planter.',`Hvad sker der med listen over dyr, hver gang du svarer på et spørgsmål i en nøgle?|Den bliver kortere|Den bliver længere|Den skifter navn|Den forsvinder helt|Læs sætningerne midt i teksten.
Hvilken slags spørgsmål bruger man i en bestemmelsesnøgle?|Spørgsmål, man kan svare ja eller nej på|Spørgsmål om, hvor gammelt dyret er|Spørgsmål om, hvad dyret tænker på|Spørgsmål, som kun en forsker kan svare på|Se på eksemplerne i teksten.
Hvad hjælper frøens grønne farve den med?|At skjule sig mellem planter|At holde varmen i kolde nætter|At svømme hurtigere i vandet|At flyve højere end andre dyr|Tænk på, hvad rovdyr ser.
Hvad er en tilpasning?|Noget ved dyret, der hjælper det til at klare sig|Et sted, hvor dyret sover om natten|En slags mad, som dyret spiser ofte|En tegning, som en forsker laver af dyret|Teksten giver to eksempler.`]],
ord:`levende|har brug for energi, vokser og kan få unger eller frø|Et træ er ___, fordi det vokser og laver frø.
ikke-levende|vokser ikke, bruger ikke energi og får ikke unger|En sten er en ___ ting.
kendetegn|noget, der er typisk for en bestemt slags dyr eller ting|Pels er et ___ ved pattedyr.
bestemmelsesnøgle|en række ja/nej-spørgsmål, der hjælper dig med at finde et dyrs navn|Med en ___ kan du finde ud af, hvad en bille hedder.
tilpasning|noget, der gør, at dyret klarer sig godt, hvor det bor|Kamelens lange øjenvipper er en ___ til ørkenens sand.
habitat|det sted i naturen, hvor et dyr eller en plante bor|Skoven er egernets ___.
camouflage|farver og mønstre, der får dyret til at ligne omgivelserne|Den grønne larve er svær at se, for den har ___.
hvirveldyr|dyr med rygsøjle, fx fisk, fugle og pattedyr|Dyr med rygsøjle kaldes ___.
rygsøjle|rækken af knogler i ryggen|En fisk har en ___ af mange små knogler.`,
oev:`Hvad har alle levende ting brug for?|Energi, vand og luft|Kun lys fra en lampe|Kun mad fra butikken|Kun sten og sand|Tænk på, hvad både planter og dyr skal have.
Kan man sige, at en bil er levende, fordi den bevæger sig og bruger benzin?|Nej, den vokser ikke og får ikke unger|Ja, den bruger jo energi og bevæger sig|Ja, den bevæger sig, og det er nok|Ja, den larmer og har brug for brændstof|Tænk på, hvad levende ting kan.
Hvilket spørgsmål i en nøgle kan skille fugle fra pattedyr?|Har dyret fjer?|Er dyret sødt?|Bor dyret langt væk?|Er dyret sjovt?|Brug noget, man kan se.
Du har krabbe, myre, bille og edderkop. Hvilket spørgsmål skiller edderkoppen fra de tre andre?|Har dyret otte ben?|Har dyret ben overhovedet?|Bor dyret altid på land?|Er dyret meget lille i størrelse?|Tæl benene på dem alle.
En ørkenræv har store ører. Hvad bruges de blandt andet til?|At slippe af med varme|At holde dyret varmt om natten|At svømme hurtigt i vandet|At grave dybe huller i jorden|Tænk på, hvor den bor.
Hvorfor er isbjørnens pels hvid?|Den skjuler bjørnen i sne og is|Den holder bjørnen kold om sommeren|Den gør bjørnen let at se for byttet|Den skræmmer fisk væk fra isen|Tænk på det ord, du har lært, om at ligne omgivelserne.
Hvad er camouflage?|Farver, der får dyret til at ligne omgivelserne|Farver, der gør dyret let at se for fjender|Farver, der gør dyret varmt om vinteren|Et sted, hvor dyret sover om natten|Se på ordets betydning.
Hvorfor har en haj en strømlinet krop?|Den kan svømme hurtigt gennem vandet|Den kan flyve højt op i luften|Den kan grave dybe huller i sandet|Den kan gå rundt på land i timevis|Tænk på, hvordan en formet krop glider.
Hvorfor har mange dyr, der er vågne om natten, store øjne?|De kan se bedre i mørke|De kan se langt væk om dagen|De bliver lettere varme|De kan spise flere blade|Tænk på, hvad øjne skal bruge i mørke.
Hvilken tilpasning hjælper en pingvin i det kolde vand?|Et tykt lag fjer og fedt|En tynd pels uden fedt under|Skæl, som dem en fisk har|En lille krop uden noget fedt|Tænk på, hvad der holder varmen.
Hvad er et habitat?|Det sted i naturen, hvor dyret bor og finder, hvad det har brug for|Dyrets yndlingsmad, som det spiser hver eneste dag, når det er sultent|Dyrets unger, som kommer til verden hos moren hvert eneste forår|Dyrets farver, som hjælper det med at skjule sig i skoven|Det er et sted.
Hvilken tilpasning hjælper en and i vand?|Svømmehud mellem tæerne|Skarpe kløer til at klatre|Tykke ben til at løbe|Pigge på ryggen|Tænk på, hvad man bruger til at skubbe vandet.`,
sort:`rosebusken|er levende|🌹
frøet|er levende
edderkoppen|er levende|🕷️
svampen|er levende|🍄
sneglen|er levende|🐌
stenen|har aldrig været levende|🪨
sandet|har aldrig været levende
bilen|har aldrig været levende|🚗
ilden|har aldrig været levende|🔥
vandet|har aldrig været levende|💧
bordpladen af træ|har engang været levende
læderstøvlen|har engang været levende
uldtrøjen|har engang været levende
papiret|har engang været levende`,
sp:'Hvad passer på <b>{x}</b>?',sv:{'er levende':'Hvilken af disse er levende?','har engang været levende':'Hvilken af disse er lavet af noget, der engang var levende?','har aldrig været levende':'Hvilken af disse har aldrig været levende?'},
fors:`Du vil undersøge, hvilke smådyr der bor i løv og i sand. Hvad skal være ens begge steder?|Du leder lige længe og i lige stor mængde jord|Du leder 2 minutter det ene sted og 20 det andet|Du leder kun det ene sted|Du leder kun om natten det ene sted|I en fair test ændrer man kun én ting.
Du finder 12 myrer i løvet og 3 i sandet. Hvad kan du konkludere?|Der var flere myrer i løvet end i sandet|Myrer bor kun i løv og aldrig i sand|Der er ingen myrer i sandet overhovedet|Myrer kan ikke lide at bo i sand|Sammenlign de to tal.
Hvorfor sætter du smådyrene tilbage, når du er færdig?|Så de ikke får det dårligt eller dør|Så de kan nå at spise dig i nat|Fordi de skal have et nyt navn|Fordi de er for tunge at bære hjem|Tænk på, at dyr er levende væsener.
Du vil se, om en bille vælger mørke eller lys. Med en voksen lægger du den i en æske med en lys og en mørk ende. Hvad måler du?|Hvor lang tid billen er i hver ende|Hvor meget billen vejer, når den er træt|Hvor mange ben billen har på hver side|Hvilken farve billen har på ryggen|Tænk på, hvad der viser et valg.
Du undersøger, om biller helst er i lys eller mørke, men du bruger kun én bille én gang. Hvad gør dit resultat mere pålideligt?|At prøve med flere biller og flere gange|At prøve kun én gang til for en sikkerheds skyld|At gætte, hvad resultatet nok bliver|At vælge den største bille og stole på den|Ét resultat kan være tilfældigt.
Hvilket redskab hjælper dig med at se et insekts ben tydeligt?|En lup|En lineal|Et termometer|Et stopur|Tænk på, hvad der forstørrer.
Din tabel viser: bøgetræ 14 smådyr, grantræ 6 smådyr. Hvad kan være en forklaring?|Der er mere skjul og føde i bøgens løv|Bøgen er højere end granen og har flere dyr|Granen er farligere at bo i for dyrene|Smådyr kan tælle, hvor de vil være|Tænk på, hvad smådyr har brug for.
Hvad skal du skrive ned, når du undersøger smådyr?|Sted, tid, antal og hvilke dyr|Kun antallet og ikke noget andet|Kun dyrets navn, så det er nemt|Kun, hvad du synes om dyrene bagefter|Andre skal kunne bruge dine tal.`,
gaade:`Jeg er ikke levende, men jeg er varm og kan sprede mig. Jeg har brug for luft.|Ilden|Sneglen|Svampen|Frøet
Jeg ligner et dødt korn, men jeg er levende. Med vand og jord bliver jeg til en plante.|Frøet|Stenen|Sandet|Ilden
Jeg har en hård skal på ryggen og efterlader slim.|Sneglen|Edderkoppen|Billen|Firbenet
Jeg er grøn, skjuler mig mellem planterne og fanger fluer med min tunge.|Frøen|Fuglen|Kaninen|Hunden
Jeg har otte ben og to kropsdele. Jeg er ikke et insekt.|Edderkoppen|Myren|Bien|Fluen`,
hvem:`Jeg er et hvirveldyr med gæller og skæl. Jeg bor i vand.|Fisken|Hunden|Fuglen|Firbenet
Jeg har seks ben og tre kropsdele: hoved, bryst og bagkrop.|Insektet|Edderkoppen|Hvalen|Frøen
Jeg er en række ja/nej-spørgsmål, der hjælper dig med at finde et dyrs navn.|Bestemmelsesnøglen|Tilpasningen|Habitatet|Camouflagen
Jeg er det sted, hvor et dyr bor og finder mad og skjul.|Habitatet|Nøglen|Kendetegnet|Rygsøjlen`,
sf:`En ild er levende, fordi den vokser og bevæger sig.|F|Den spiser ikke og får ikke unger.
Alle levende ting har brug for energi.|S|Energi får de fra mad eller sollys.
Et frø kan være levende, selv om det ligger helt stille.|S|Det kan spire, når det får vand.
Camouflage gør dyret let at se.|F|Camouflage får dyret til at ligne omgivelserne.
En bestemmelsesnøgle bruger kendetegn, man kan se.|S|Fx ben, vinger, pels eller skæl.
Alle dyr har en rygsøjle.|F|Insekter og edderkopper har ikke.
Fugle og pattedyr er hvirveldyr.|S|De har begge en rygsøjle.
En sten bliver levende, hvis den får vand.|F|En sten kan hverken vokse eller få unger.`,
af:{tit:'Dyr talt i skoven på en tur',k0:'Sted',k1:'Antal dyr',lab:['under stenen','i løvet','på stammen','i buskene','ved vandpytten','i mosset'],pre:'',ting:'dyr',lo:3,hi:24,e:'🐛',mx:'Hvor var der flest dyr?',mn:'Hvor var der færrest dyr?',all:'på alle stederne',kp:['På','steder']}}});
/* ===== Del 2: Fødekæder og dyr om vinteren ===== */
SK[2]={p:'Tegn en fødekæde med mindst tre led, og skriv om den. Skriv, hvem der spiser hvem, og hvad et af dyrene gør om vinteren.',b:['Min fødekæde starter med en plante.','Jeg har skrevet, hvem der spiser hvem.'],a:['Jeg har brugt ordene byttedyr og rovdyr rigtigt.','Jeg har skrevet, hvorfor der skal være flere planter end dyr.']};
DEL(2,{sk:'ndyr',ids:['n3_fk',null,'n3_vi'],
t:['Opdag: Fødekæder','Lær fagordene: Hvem spiser hvem','Øv dig: Dyr om vinteren','Sortér: Planteædere, rovdyr og altædere','Undersøg som en forsker: Fuglefoder','Aflæs: Fugle på foderbrættet','Hav det sjovt: Hvem spiser hvad?','Skriv selv: Min fødekæde'],
tA:['Opdag: Fødenet og energi','Lær fagordene: Producent og forbruger','Øv dig: Hvad hvis et led forsvinder?','Sortér: Producent, forbruger og nedbryder','Undersøg som en forsker: Nedbrydning af blade','Aflæs: Dyr talt i skoven','Hav det sjovt: Hvem spiser hvad?','Skriv selv: Et fødenet'],
B:{th:'Tænk på, hvem der spiser hvem, og hvad dyrene gør om vinteren.',sh:'Tænk på, hvad dyret spiser, og hvordan dets tænder eller næb ser ud.',sfh:'Tænk på, hvad dyrene spiser, og hvad de gør om vinteren.',
tx:[['I naturen spiser dyrene hinanden. Det kalder man en fødekæde. En fødekæde starter altid med en plante, for planter laver deres egen mad af sollys. Græsset bliver spist af en hare. Haren bliver spist af en ræv. Pilen i en fødekæde betyder »bliver spist af«.',`Hvad starter en fødekæde altid med?|En plante|Et rovdyr|En fisk|Et menneske|Læs tredje sætning.
Hvad betyder pilen i en fødekæde?|Bliver spist af|Går hen til|Bor sammen med|Er større end|Læs sidste sætning.
Hvilket dyr bliver haren spist af i teksten?|Ræven|Koen|Uglen|Hunden|Se på fødekæden i teksten.
Hvorfor kan planter lave deres egen mad?|De bruger sollys|De jager|De spiser dyr|De graver i jorden|Læs sætningen om planter.`],
['Dyr, der kun spiser planter, kaldes planteædere. Køer, harer og rådyr er planteædere. Dyr, der spiser andre dyr, kaldes rovdyr. Uglen og løven er rovdyr. Nogle dyr spiser både planter og dyr. De kaldes altædere. Bjørnen, grisen og mennesket er altædere. Tænderne passer til maden: planteædere har flade tænder til at male med, og rovdyr har spidse tænder til at rive kød.',`Hvad spiser en planteæder?|Græs og blade|Mus og fugle|Fisk og krebs|Sten og jord|Læs første sætning.
Hvilket dyr er en altæder?|Bjørnen|Koen|Uglen|Haren|Find sætningen om altædere.
Hvilke tænder har et rovdyr?|Spidse tænder til at rive kød|Flade tænder til at male med|Slet ingen tænder i munden|Tænder, der er lavet af træ|Læs den sidste sætning.
Hvorfor har køer flade tænder?|De skal knuse planter|De skal fange mus|De skal rive kød|De skal grave|Læs den sidste sætning.`],
['Om vinteren er det koldt, og der er lidt mad. Dyrene klarer det på tre måder. Nogle dyr sover vinteren væk. Pindsvinet og flagermusen ligger i dvale. Andre dyr rejser bort. Storken og svalen flyver til Afrika. Resten bliver, hvor de er. Haren har en tykkere pels om vinteren. Egernet har gemt nødder i efteråret og spiser af dem om vinteren.',`Hvor flyver storken hen om vinteren?|Til Afrika|Til Grønland|Ind i skoven|Ned i havet|Find sætningen om storken.
Hvad hedder det, når et dyr sover vinteren væk?|Dvale|Træk|Pels|Rede|Find sætningen om pindsvinet.
Hvorfor gemmer egernet nødder?|Så det har mad om vinteren|Så det kan lege med dem|Så de bliver til pynt|Så de kan tørre|Læs sidste sætning.
Hvilket dyr ligger i dvale?|Pindsvinet|Storken|Egernet|Svalen|Se på tredje og fjerde sætning.`]],
ord:`fødekæde|række af planter og dyr, hvor hver bliver spist af den næste|Græs, hare og ræv er en ___.
planteæder|dyr, der kun spiser planter|Koen er en ___ og spiser græs.
rovdyr|dyr, der jager og spiser andre dyr|Uglen er et ___ og tager mus.
altæder|dyr, der spiser både planter og dyr|Bjørnen er en ___ og spiser både bær og fisk.
byttedyr|dyr, der bliver jaget og spist af et andet dyr|Haren er et ___ for ræven.
trækfugl|fugl, der flyver til varmere lande om vinteren|Storken er en ___ og flyver til Afrika.
dvale|lang søvn om vinteren, hvor kroppen bruger meget lidt energi|Pindsvinet ligger i ___ til foråret.
vinterpels|tyk pels, som nogle dyr får til vinteren|Haren får en tyk ___ i efteråret.
madlager|mad, som dyret gemmer til vinteren|Egernet har et ___ af nødder.
næring|stoffer i maden, som kroppen bruger til at vokse og have energi|Planterne henter ___ i jorden.`,
oev:`Hvem spiser græsset i fødekæden græs → hare → ræv?|Haren|Ræven|Uglen|Musen|Pilen betyder »bliver spist af«.
Hvilken fødekæde er rigtig?|Korn → mus → ugle|Ugle → mus → korn|Mus → korn → ugle|Korn → ugle → mus|Planten står først.
Hvilken fødekæde er rigtig?|Blade → snegl → pindsvin|Pindsvin → snegl → blade|Snegl → blade → pindsvin|Blade → pindsvin → snegl|Planten står først.
Hvad spiser en ugle?|Mus|Græs|Nødder|Blade
Hvad spiser en ko?|Græs|Mus|Fisk|Kød
Hvad er en altæder?|Et dyr, der spiser både planter og dyr|Et dyr, der kun spiser planter og blade|Et dyr, der kun spiser kød og fisk|Et dyr, der slet ikke spiser noget|Ordet »alt« betyder, at dyret spiser det hele.
Hvad sker der, hvis alle planter forsvinder?|Dyrene får ikke mad|Der sker ikke noget|Rovdyrene bliver planteædere|Der kommer flere dyr|Alle fødekæder starter med planter.
Hvad gør pindsvinet om vinteren?|Sover i dvale|Flyver til Afrika|Spiser nødder|Svømmer i søen
Hvad gør svalen om vinteren?|Flyver til varme lande|Ligger i dvale|Bliver i reden|Graver sig ned
Hvad gør egernet om vinteren?|Spiser af sit madlager|Flyver til Afrika|Sover uden at vågne|Svømmer
Hvilket dyr får tykkere pels om vinteren?|Haren|Slangen|Frøen|Fisken
Hvorfor flyver trækfuglene sydpå?|Der er varmere og mere mad|De vil lege med andre fugle|De er trætte af at flyve|De vil male æg|Tænk på maden om vinteren.
Hvilket dyr ligger i dvale?|Flagermusen|Storken|Svalen|Kragen
Hvilket dyr er ikke en trækfugl?|Gråspurven|Storken|Svalen|Gøgen|Tænk på, hvilke fugle man ser i haven om vinteren.
Hvad spiser en bi?|Nektar fra blomster|Mus|Fisk|Kød
Hvorfor har rovdyr spidse tænder?|De skal rive kød|De skal male græs|De skal grave|De skal synge|Tænk på, hvad rovdyr spiser.
Hvad er sandt om en fødekæde?|Den starter med en plante|Den starter med et rovdyr|Den starter med et menneske|Den har ingen pile|Husk, hvad planter kan.`,
sort:`koen|planteæder|🐮
haren|planteæder|🐇
rådyret|planteæder|🦌
hesten|planteæder|🐴
elefanten|planteæder|🐘
uglen|rovdyr|🦉
løven|rovdyr|🦁
hajen|rovdyr|🦈
ørnen|rovdyr|🦅
katten|rovdyr|🐱
bjørnen|altæder|🐻
grisen|altæder|🐷
kragen|altæder
mennesket|altæder`,
fors:`Du vil undersøge, hvilket foder fuglene helst vil have. Du sætter tre slags frø ud i hver sin skål. Hvad skal være ens?|Mængden af frø og stedet, skålene står|Slags frø i hver skål, som du ændrer|Hvor mange fugle du ønsker at se|Ingenting, alt må være forskelligt|I et forsøg skal næsten alt være ens.
Du gætter på, at flest fugle kommer til solsikkefrø. Hvad er det?|En hypotese|Et resultat|En konklusion|Et redskab|Gættet kommer før forsøget.
Du tæller fugle ved skålene i 10 minutter. Hvad bruger du til at holde øje med tiden?|Et stopur|En lineal|Et termometer|En vægt|Tænk på, hvad der måler tid.
Der kom 9 fugle til solsikkefrø og 2 til brød. Hvad er konklusionen?|Fuglene valgte oftest solsikkefrø|Fuglene kan bedst lide brød og kiks|Fuglene vil slet ikke spise noget|Der kom lige mange til begge slags|Sammenlign de to tal.
Hvorfor må du ikke give fuglene salt mad?|Det er dårligt for dem|Det er for dyrt at købe til fuglene|Det er svært at tælle fuglene bagefter|Det smager for godt for fuglene|Tænk på, hvad fuglene tåler.
Du ser en fugl, du ikke kender. Hvad kan hjælpe dig med at finde dens navn?|En bog med billeder og navne|Et termometer, der måler varme|En vægt, der måler tyngde|En skruetrækker, der drejer skruer|Tænk på, hvad man slår op i.
Du kigger fra vinduet, så du ikke skræmmer fuglene. Hvorfor?|Fuglene opfører sig naturligt|Du bliver kold|Fuglene kan lide at være alene|Det er mørkere indenfor|Tænk på, hvad der sker, hvis du står tæt på.
Du skriver i en tabel, hvor mange fugle der kommer hver dag. Hvad kan du bagefter?|Se mønstre og sammenligne dagene|Gætte et nyt resultat uden at måle|Slette tallene fra tabellen|Tegne dyrene større på papiret|En tabel viser mønstre.`,
gaade:`Jeg er et rovdyr med spids snude og busket hale. Jeg spiser mus og harer.|Ræven|Koen|Haren|Hesten
Jeg sover hele vinteren. Jeg har pigge og leder efter snegle om sommeren.|Pindsvinet|Egernet|Ræven|Haren
Jeg er en stor hvid fugl med røde ben. Jeg flyver til Afrika om efteråret.|Storken|Uglen|Duen|Hønen
Jeg gemmer nødder til vinteren. Jeg har en lang busket hale.|Egernet|Pindsvinet|Musen|Haren
Jeg er grøn og står i marken. Haren spiser mig. Jeg er første led i mange fødekæder.|Græsset|Ræven|Uglen|Musen
Jeg flyver om natten og sover hængende om dagen. Om vinteren sover jeg i dvale.|Flagermusen|Uglen|Svalen|Duen`,
hvem:`Jeg spiser både bær, honning og fisk. Jeg har tyk pels og sover i hi om vinteren.|Bjørnen|Koen|Uglen|Hajen
Jeg er en lille brun fugl, der bor tæt på mennesker og bliver i Danmark hele vinteren.|Gråspurven|Storken|Svalen|Gøgen
Jeg er et byttedyr for ræven. Jeg har lange ører og løber hurtigt.|Haren|Ræven|Koen|Kragen
Jeg er et rovdyr i havet med spidse tænder og en stor finne på ryggen.|Hajen|Torsken|Krabben|Sælen
Jeg flyver i flok sydpå om efteråret og bygger rede under tagudhæng.|Svalen|Hønen|Duen|Skaden`,
sf:`En fødekæde starter altid med et rovdyr.|F|Den starter med en plante.
En ko er en planteæder.|S|Den spiser græs.
Ræven spiser græs hver dag.|F|Ræven er et rovdyr og spiser mest små dyr.
Pindsvinet ligger i dvale om vinteren.|S|Det sover til foråret.
Storken bliver i Danmark hele vinteren.|F|Den flyver til Afrika.
Pilen i en fødekæde betyder »bliver spist af«.|S|Pilen peger på den, der spiser.
Planter laver deres egen mad af sollys.|S|Det kaldes fotosyntese.
Alle dyr sover vinteren væk.|F|Mange er vågne, fx rådyr og ræve.
Mennesket er en altæder.|S|Vi spiser både planter og dyr.`,
af:{tit:'Fugle set på foderbrættet i en uge',k0:'Fugl',k1:'Antal',lab:['blåmejser','solsorte','spurve','duer','skader','musvitter'],pre:'',ting:'fugle',lo:2,hi:14,e:'🐦',mx:'Hvilken slags fugl blev der set flest af?',mn:'Hvilken slags fugl blev der set færrest af?',all:'af alle slags',kp:['For','slags fugle'],V:l=>`Hvor mange ${l} blev der set?`,D:(a,b)=>`Hvor mange flere ${a} end ${b} blev der set?`,S2:(a,b)=>`Hvor mange ${a} og ${b} blev der set i alt?`,T:'Hvor mange fugle blev der set i alt?',kq:K=>`Hvor mange slags fugle blev der set mere end ${K} af?`}},
A:{th:'Tænk på, hvordan planter, dyr og nedbrydere hænger sammen.',sh:'Tænk på, om den laver sin egen mad, spiser andre, eller lever af noget dødt.',sfh:'Tænk på, hvordan energi og næring bevæger sig i naturen.',
tx:[['En fødekæde viser én vej gennem naturen. Men de fleste dyr spiser flere slags mad. Derfor hænger fødekæderne sammen i et fødenet. Mus spiser korn og bær. Mus bliver spist af ræven, uglen og hugormen. Planterne kaldes producenter, fordi de selv laver mad af sollys. Dyrene kaldes forbrugere, fordi de spiser andre. Al energi kommer oprindelig fra Solen. Når et dyr bliver spist, går kun en lille del af energien videre. Derfor er der færre rovdyr end planteædere.',`Hvorfor er et fødenet bedre end en fødekæde til at vise naturen?|De fleste dyr spiser flere slags mad|Dyr spiser kun én slags mad hele livet|Det er kortere og nemmere at tegne|Det er pænere at hænge op på væggen|Læs anden sætning.
Hvorfor kaldes planter producenter?|De laver selv mad af sollys|De spiser små dyr om natten|De rejser rundt i hele skoven|De sover hele vinteren igennem|Find ordet producenter i teksten.
Hvor kommer al energi i et fødenet oprindelig fra?|Solen|Jorden|Månen|Vinden|Læs sætningen om energi.
Hvorfor er der færre rovdyr end planteædere?|Kun lidt energi går videre fra led til led|Rovdyr er sjældne, fordi de er så små|Rovdyr kan ikke finde mad om vinteren|Rovdyr sover mere end alle planteædere|Læs de to sidste sætninger.`],
['Nedbrydere er svampe, bakterier og små dyr, der lever af døde planter og dyr. De bryder dem ned til næring i jorden. Planterne tager næringen op igen. Uden nedbrydere ville faldne blade og døde dyr hobe sig op. Regnorme, bakterier og svampe er nedbrydere. Hvis ét led forsvinder fra et fødenet, kan det påvirke alle de andre. Hvis alle harer forsvandt, ville ræven måske spise flere mus, og planterne ville ikke blive spist af harerne.',`Hvad gør nedbrydere?|Bryder døde planter og dyr ned til næring|Jager rovdyr og andre store dyr i skoven om natten|Laver mad af sollys og vand|Sover om vinteren i skjul i jorden|Læs anden sætning.
Hvilket af disse er en nedbryder?|Regnormen|Uglen|Græshoppen|Haren|Find sætningen med eksempler.
Hvad ville der ske uden nedbrydere?|Døde blade og dyr ville hobe sig op|Planterne ville vokse hurtigere|Rovdyrene ville forsvinde med det samme|Intet ville ændre sig|Læs sætningen om faldne blade.
Hvorfor kan det påvirke hele fødenettet, hvis ét led forsvinder?|Dyrene er knyttet til hinanden|Alle dyr er helt ens i naturen|Det gælder kun planter, ikke dyr|Dyrene kan ikke tælle, hvor mange de er|Tænk på, hvad der sker med dem, der spiste leddet.`]],
ord:`producent|plante, der selv laver mad af sollys|Græs er en ___, fordi det laver sin egen mad.
forbruger|dyr, der spiser planter eller andre dyr|Haren er en ___ og spiser planter.
nedbryder|svamp, bakterie eller lille dyr, der lever af døde planter og dyr|En ___ som en regnorm hjælper med at skabe ny næring.
fødenet|flere fødekæder, der hænger sammen|Mus indgår i flere fødekæder, så de er med i et ___.|økosystem
energi|det, kroppen bruger til at bevæge sig og vokse|Dyr får ___ fra maden, så de kan løbe og vokse.
byttedyr|dyr, der bliver jaget og spist af et andet dyr|Musen er et ___ for uglen.
rovdyr|dyr, der jager og spiser andre dyr|Hugormen er et ___ og tager mus.
økosystem|planter, dyr og omgivelser, der hænger sammen|Skoven er et ___ med mange slags planter og dyr.|fødenet
dvale|tilstand om vinteren, hvor kroppen bruger næsten ingen energi|Pindsvinet er i ___ til foråret.`,
oev:`Hvad er en producent i en skov?|Træerne|Ræven|Uglen|Regnormen|Tænk på, hvem der laver mad af sollys.
Hvad er forskellen på en forbruger og en nedbryder?|Forbrugere spiser levende planter eller dyr, nedbrydere lever af døde|Forbrugere laver mad af sollys, mens nedbrydere spiser planteæderne|Nedbrydere jager store rovdyr, mens forbrugere nedbryder jord|Der er ingen forskel, for de gør helt det samme|Tænk på, hvad nedbrydere lever af.
Hvad kan ske, hvis alle rovdyr forsvinder fra et sted?|Planteæderne bliver for mange og æder planterne|Der sker ikke noget som helst med dyrene|Planteæderne forsvinder, fordi de ikke får mad|Planterne holder op med at vokse helt|Tænk på, hvem der holder planteæderne nede.
Fødenet: græs → hare → ræv. Græs → mus → ræv. Græs → mus → ugle. Hvilke dyr bliver musen spist af?|Ræven og uglen|Kun haren og ræven|Kun græsset og haren|Ingen af dem, kun planter|Se på pilene, der peger væk fra musen.
Fødenet: græs → hare → ræv. Græs → mus → ræv. Græs → mus → ugle. Der er ikke flere mus. Hvad kan ræven spise mere af?|Harer|Græs|Ugler|Sten|Hvad spiser ræven ellers?
Hvorfor er der flere planter end planteædere?|Der skal mange planter til at brødføde få dyr|Planter vokser kun om natten, når dyrene sover|Planteædere kan slet ikke spise planter|Planter spiser dyr, derfor er der færre dyr|Tænk på energien i hvert led.
Hvad kan der ske, hvis et giftstof kommer i planterne?|Det kan ende hos rovdyrene i toppen|Det forsvinder af sig selv efter en uge|Det rammer kun planterne og ikke dyr|Det rammer kun nedbryderne nede i jorden|Følg stoffet gennem kæden.
Hvad hjælper nedbryderne planterne med?|At få næring i jorden|At få sollys i løvet om dagen|At få regn om sommeren|At få vind, så de kan sprede frø|Tænk på, hvad der sker med blade, der falder.
Hvad betyder det, at sneglen både er forbruger og byttedyr?|Den spiser planter og bliver spist af pindsvin|Den laver sin egen mad af sollys|Den bliver aldrig spist af andre dyr|Den sover hele året og spiser ikke|Den er begge dele.
Hvorfor sover pindsvinet om vinteren?|Der er næsten ingen insekter at spise|Det er for varmt i vinterhalvåret her|Det vil gerne drømme længe og godt|Det er bange for sne og is|Tænk på, hvad det normalt spiser.
Hvorfor flyver trækfuglene sydpå?|Der er ikke nok føde i Danmark om vinteren|De mister alle fjerene om efteråret|De kan ikke flyve, når der er sne|Der er for lyst i Danmark om vinteren|Tænk på, hvad fuglene spiser.
Hvad er dvale?|Kroppen bruger meget lidt energi, og dyret sover længe|En fugl, der rejser langt sydpå om efteråret|En slags tyk pels, som dyret får til vinter|At gemme nødder og frø i jorden til vinter|Tænk på, hvad pindsvinet gør.`,
sort:`græsset|producent|🌱
egetræet|producent|🌳
tangen|producent
kornet|producent|🌾
haren|forbruger|🐇
ræven|forbruger|🦊
uglen|forbruger|🦉
musen|forbruger|🐭
regnormen|nedbryder|🪱
svampen|nedbryder|🍄
bakterierne|nedbryder`,
fors:`Du vil undersøge, om blade rådner hurtigere i fugtig eller tør jord. Hvad ændrer du?|Kun fugtigheden|Bladenes slags|Mængden af jord|Både fugtighed og bladenes slags|I en fair test ændrer man kun én ting.
Du undersøger, om blade rådner hurtigst i fugtig eller tør jord. Hvad skal være ens i de to krukker?|Jordens mængde, bladenes slags og temperaturen|Hvor fugtig jorden er i krukkerne|Hvem der kigger efter krukkerne|Bladenes tilstand, når forsøget er slut|Alt andet end det, du ændrer, skal være ens.
Du kigger efter bladene i 14 dage og tegner dem. Hvad kalder man det, du har tegnet og skrevet?|Resultater|Hypoteser|Konklusioner|Spørgsmål|Det er det, du fandt ud af ved at kigge.
Bladet i fugtig jord var næsten væk efter 14 dage. Bladet i tør jord var næsten helt. Hvad er konklusionen?|Fugtig jord hjælper nedbryderne|Tør jord hjælper nedbryderne bedst|Blade rådner aldrig i nogen jord|Nedbrydere kan ikke lide jord|Konklusionen skal passe til resultatet.
Du undersøger blade, der rådner. Hvorfor må du ikke smage på jord og svampe?|De kan gøre dig syg|De smager af sten og sand|De er for dyre at købe|De er for varme til at spise|Tænk på sikkerhed.
Du graver efter regnorme med en voksen. Hvad skal du gøre, når du har set på dem?|Sætte ormene tilbage og vaske hænder|Tage ormene med hjem i en æske|Lægge ormene i solen på bordet|Smide ormene væk i skraldespanden|Tænk på dyrene og på dig selv.
Din tabel viser, at 5 krukker med fugtig jord mistede 4 g blad, men 5 krukker med tør jord mistede 1 g. Hvad ser du?|Et mønster: fugtig jord mistede mere|Der er intet mønster i tallene|Tør jord mistede mest af alle krukker|Alle krukker mistede lige meget blad|Sammenlign de to rækker.
Du undersøger, hvor hurtigt blade rådner i jord. Hvorfor bruger du flere krukker og ikke kun én?|For at se, om resultatet går igen|For at få flere krukker at passe|For at slippe for at skrive tabel|Så forsøget bliver pænere at se på|Tænk på, om ét resultat kan være tilfældigt.`,
gaade:`Jeg laver min egen mad af sollys, og dyrene spiser mig. Jeg står først i alle fødenet.|Planten|Rovdyret|Nedbryderen|Hajen
Jeg bor i jorden og spiser døde blade. Jeg er en nedbryder.|Regnormen|Ræven|Uglen|Haren
Jeg spiser både korn og insekter. Ræven og uglen spiser mig.|Musen|Haren|Løven|Hajen
Jeg lever af døde træstammer og kan ikke selv lave mad. Mine hatte står i skovbunden.|Svampen|Egetræet|Græsset|Haren
Jeg er sidste led i en fødekæde. Ingen spiser mig, men jeg spiser mange.|Rovdyret|Planten|Nedbryderen|Frøet`,
hvem:`Jeg spiser græs og blade. Jeg er det første dyr i fødekæden.|Planteæderen|Rovdyret|Nedbryderen|Producenten
Jeg er det, planter og dyr laver sammen i naturen, når de hænger sammen i mange fødekæder.|Fødenettet|Dvalen|Pelsen|Vinteren
Jeg er det sted, hvor en skovs planter og dyr og jord hænger sammen.|Økosystemet|Rovdyret|Tilpasningen|Byttedyret
Jeg er en lang søvn om vinteren, hvor pindsvinet bruger næsten ingen energi.|Dvalen|Fødekæden|Energien|Camouflagen`,
sf:`Al energi i et fødenet kommer oprindelig fra Solen.|S|Planterne fanger sollyset.
Nedbrydere laver mad af sollys.|F|De lever af døde planter og dyr.
Hvis alle harer forsvandt, ville det ikke påvirke ræven.|F|Ræven kunne få sværere ved at finde mad.
En regnorm er en nedbryder.|S|Den spiser døde blade i jorden.
Et fødenet er flere fødekæder, der hænger sammen.|S|De fleste dyr spiser flere slags mad.
Der er flere rovdyr end planteædere i en skov.|F|Der er færre, for energien aftager.
Uden nedbrydere ville døde blade hobe sig op.|S|De skaber ny næring til planterne.
En producent er et dyr, der jager andre dyr.|F|En producent er en plante, der laver mad.`,
af:{tit:'Smådyr talt på skovbunden',k0:'Dyr',k1:'Antal',lab:['bænkebidere','myrer','snegle','regnorme','edderkopper','biller'],pre:'',ting:'dyr',lo:3,hi:26,e:'🐛',mx:'Hvilket dyr blev der talt flest af?',mn:'Hvilket dyr blev der talt færrest af?',all:'af alle slags',kp:['Af','arter'],V:l=>`Hvor mange ${l} blev der talt?`,D:(a,b)=>`Hvor mange flere ${a} end ${b} blev der talt?`,S2:(a,b)=>`Hvor mange ${a} og ${b} blev der talt i alt?`,T:'Hvor mange dyr blev der talt i alt?',kq:K=>`Hvor mange slags dyr blev der talt mere end ${K} af?`}}});
/* ===== Del 3: Planter og danske træer ===== */
SK[3]={p:'Skriv om en plante, du kender, fx et træ, en blomst eller en bønne. Skriv, hvad den har brug for for at vokse, og hvad dens dele gør.',b:['Jeg har skrevet, hvad planten har brug for.','Jeg har skrevet mindst to plantedele og hvad de gør.'],a:['Jeg har forklaret, hvordan planten laver sin egen mad.','Jeg har brugt mindst tre fagord fra delen.']};
DEL(3,{sk:'ndyr',ids:['n3_pl',null,'n3_tr'],
t:['Opdag: Planternes dele og fotosyntese','Lær fagordene: Planter','Øv dig: Danske træer','Sortér: Hvad spiser vi af planten?','Undersøg som en forsker: Bønner spirer','Aflæs: Planters højde','Hav det sjovt: Planter og træer','Skriv selv: Min plante'],
tA:['Opdag: Fotosyntese og planternes liv','Lær fagordene: Planter og frø','Øv dig: Bestøvning og frøspredning','Sortér: Planters dele og opgaver','Undersøg som en forsker: Lys og planter','Aflæs: Plantevækst','Hav det sjovt: Planter','Skriv selv: Et forsøg med planter'],
B:{th:'Tænk på, hvad du ved om planter og træer.',sh:'Tænk på, hvad du spiser, når du smager på det.',sfh:'Tænk på, hvad du har lært om planter og træer.',
tx:[['En plante har rod, stængel, blade og blomst. Roden suger vand og næring op fra jorden og holder planten fast. Stænglen bærer planten og leder vand op til bladene. Bladene fanger sollys. Blomsten laver frø. Når frøene falder i jorden, kan de spire og blive til nye planter.',`Hvad gør roden?|Suger vand op og holder planten fast|Fanger sollys og laver mad|Laver frø til nye planter|Bærer blomsten væk fra planten|Læs anden sætning.
Hvilken del af planten fanger sollys?|Bladene|Roden|Frøene|Jorden|Find sætningen om sollys.
Hvad laver blomsten?|Frø|Rødder|Sollys|Vand|Læs næstsidste sætning.
Hvad kan frøene i jorden blive til?|Nye planter|Sten|Vand|Rødder uden planter|Læs sidste sætning.`],
['Planter laver deres egen mad. Det hedder fotosyntese. Bladene bruger sollys, vand og luft til at lave sukker. Samtidig sender planterne ilt ud i luften. Dyr og mennesker trækker vejret med ilt. Uden planter ville vi ikke have nok ilt. Planterne får vand op gennem rødderne.',`Hvad hedder det, når planten laver sin egen mad?|Fotosyntese|Dvale|Nedbrydning|Fordøjelse|Læs anden sætning.
Hvad bruger bladene til at lave sukker?|Sollys, vand og luft|Mælk og sukker fra køkkenet|Sten og sand fra stranden|Sne og is fra vinteren|Læs tredje sætning.
Hvad sender planterne ud i luften?|Ilt|Støv|Sne|Lugt|Læs fjerde sætning.
Hvorfor har vi brug for planter?|De giver ilt|De giver os varme|De larmer|De holder regnen væk|Find sætningen, der begynder med »Uden planter«.`],
['I Danmark vokser både løvtræer og nåletræer. Løvtræer som bøg, eg og birk har brede blade, der falder af om efteråret. Nåletræer som gran og fyr har nåle, som sidder på hele vinteren. Egetræet har agern, og granen har kogler. Man kan se et træs alder på årringene i stammen. Hver ring er ét år.',`Hvilket træ har nåle?|Granen|Bøgen|Egen|Birken|Find sætningen om nåle.
Hvad har egetræet?|Agern|Kogler|Nåle|Bær|Find sætningen om egetræet og granen.
Hvordan kan man se et træs alder?|Ved at tælle årringene|Ved at måle bladene|Ved at veje stammen|Ved at lugte til barken|Læs de to sidste sætninger.
Hvornår taber løvtræerne bladene?|Om efteråret|Om foråret|Om sommeren|Aldrig|Læs om løvtræer.`]],
ord:`rod|plantens del under jorden, der suger vand op|En plante suger vand op med sin ___.
stængel|plantens del, der bærer bladene og leder vand op|En ___ holder blomsten højt oppe.
blad|plantens del, der fanger sollys|Et grønt ___ på planten fanger sollys.|løvtræ,nåletræ,frø
frø|lille del, der kan blive til en ny plante|Af et ___ kan der vokse en bønneplante.
spire|den første lille plante, der kommer ud af frøet|En lille grøn ___ stikker op af jorden.|stængel
fotosyntese|når planten laver sukker af sollys, vand og luft|Planten laver mad ved ___.
ilt|luftart, som dyr og mennesker trækker vejret med|Planter sender ___ ud i luften.|frø
løvtræ|træ med brede blade, der falder af om efteråret|En bøg er et ___.
nåletræ|træ med nåle, der sidder på hele vinteren|En gran er et ___.
årring|ring i en træstamme, der viser ét år|Hver ___ i en træstub viser ét år.`,
oev:`Hvad skal en plante have for at vokse?|Vand og lys|Mælk og sukker|Sand og sten|Slik og salt|Tænk på, hvad du kan gøre for en plante i vindueskarmen.
Hvad sker der med en plante, der ikke får vand?|Den visner|Den vokser hurtigere|Den bliver blå|Den får flere blade
Hvor sidder rødderne?|Nede i jorden|I blomsten|På bladene|I luften
Hvorfor bøjer en plante sig mod vinduet?|Den vokser mod lyset|Den vil se ud|Den er bange for mørket|Vinden skubber den|Tænk på, hvad bladene skal bruge.
Hvilken del af planten laver frø?|Blomsten|Roden|Stænglen|Jorden
Hvorfor er bladene grønne?|De indeholder et grønt stof, der fanger sollys|De er malet grønne med en pensel|De er kolde om natten, så derfor bliver de grønne|De er fulde af grønt vand|Tænk på, hvad bladene skal gøre.
Hvilket træ har agern?|Egetræet|Granen|Birken|Pilen
Hvilket træ har kogler?|Granen|Bøgen|Egen|Lindetræet
Hvilket træ taber bladene om efteråret?|Bøgen|Granen|Fyrren|Taksen
Hvordan kan du se, hvor gammelt et træ er?|Tælle årringene|Måle højden|Veje bladene|Lugte til træet
Hvad gør bierne ved blomsterne?|Henter nektar og flytter pollen|Bygger rede og sover i den|Sover hele dagen i blomsten|Spiser alle bladene på planten|Tænk på, hvad bierne tager med sig.
Hvilken luftart laver planterne?|Ilt|Støv|Røg|Damp
Hvad skal et frø have for at spire?|Vand og varme|Kun mørke|Kun sne|Kun salt|Tænk på, hvad du gør, når du sår.
Hvor vokser gulerødder?|Nede i jorden|Oppe i træerne|I vandet|På taget
Hvilken plantedel er æblet?|Frugten|Roden|Bladet|Stænglen`,
sort:`gulerod|roden|🥕
radise|roden
rødbede|roden
salat|bladene|🥬
spinat|bladene
grønkål|bladene
æble|frugten|🍎
tomat|frugten|🍅
agurk|frugten|🥒
ærter|frøene|🫛
majs|frøene|🌽
solsikkekerner|frøene|🌻
broccoli|blomsten|🥦
blomkål|blomsten
artiskok|blomsten`,
sp:'Hvilken del af planten spiser vi, når vi spiser <b>{x}</b>?',
fors:`Du lægger bønner i fugtig vat i et glas, og en voksen hjælper. Hvad skal bønnerne have for at spire?|Vand og varme|Kun sne|Kun salt|Intet|Tænk på, hvad frøet skal have.
Du gætter på, at bønner spirer hurtigere i lys end i mørke. Hvad er det?|En hypotese|Et resultat|En konklusion|Et redskab|Gættet kommer før forsøget.
Du har to glas med bønner. Det ene står i lys, det andet i en kasse. Hvad skal være ens?|Vandet, vattet og temperaturen|Hvor meget lys bønnerne får|Hvor mange bønner der spirer|Hvor høje spirerne bliver... 
Du måler bønnens spire hver dag med en lineal. Hvad skriver du i tabellen?|Længden i centimeter|Hvad du tror, at længden bliver|Farven på glasset og bønnen|Navnet på bønnen og dagen|Tænk på, hvad du måler.
To bønner spirer. Efter en uge er spiren i lyset 6 cm, og spiren i mørket er 9 cm og bleg. Hvad ser du?|Spiren i mørket er højere, men bleg|Begge spirer er lige høje og lige gule|Spiren i lyset er højest og grønnest|Ingen af bønnerne er spiret endnu|Sammenlign tallene og farverne.
Hvorfor må du ikke spise de spirede bønner fra forsøget?|De kan være beskidte, og du ved ikke, om de er sikre|De er for røde og for små at spise|De smager af sæbe og sand|De er for høje og tunge til at ligge på en tallerken|Tænk på sikkerhed.
Du skriver ned, at planten døde. Hvad gør du?|Skriver det ærligt og tænker over hvorfor|Retter tallene, så de passer til mit gæt|Skjuler det og siger intet til nogen|Starter forfra og lader som om, der ikke skete noget|En forsker er ærlig.
Hvorfor sår du flere bønner i hvert glas?|Så et tilfældigt resultat ikke narrer dig|Fordi glassene er store nok til flere|Fordi det er sjovt at se på mange|Så der bliver mere mad til alle bønnerne|Tænk på, om én bønne kan være tilfældig.`.replace('|Lyset|Hvor mange du håber spirer|Glassets farve er ligegyldig... ','|Lyset|Hvor mange du håber spirer|Det er ligegyldigt|Det eneste, der må være forskelligt, er lyset.').replace('Hvad hedder et lille træ, der lige er spiret?|Et træ i sin spirefase? |Plante\n',''),
gaade:`Jeg sidder under jorden og suger vand op. Jeg holder planten fast.|Roden|Bladet|Blomsten|Frugten
Jeg er grøn og fanger sollys. Her laver planten sin mad.|Bladet|Roden|Frøet|Stænglen
Jeg er en lille ting, der kan blive til en hel plante, hvis jeg får vand.|Frøet|Stenen|Sandet|Isterningen
Jeg har nåle og kogler og er grøn hele året.|Granen|Bøgen|Egen|Birken
Jeg har agern og taber bladene om efteråret.|Egetræet|Granen|Fyrretræet|Taksen
Jeg er luftarten, som planterne sender ud, og som du skal bruge for at leve.|Ilten|Støvet|Røgen|Dampen`,
hvem:`Jeg er en rød frugt, som vokser på et træ, og jeg kan have et ormehul.|Æblet|Guleroden|Salaten|Radisen
Jeg er den orange rod, kaniner elsker.|Guleroden|Tomaten|Majsen|Ærten
Jeg er en høj gul blomst, der drejer hovedet mod solen.|Solsikken|Rosen|Tulipanen|Bellis
Jeg er en lille grøn ting, der kommer op af frøet.|Spiren|Roden|Frugten|Årringen
Jeg er en cirkel i en træstub. Tæl os alle sammen, så ved du, hvor gammelt træet blev.|Årringen|Roden|Nålen|Koglen`,
sf:`Planter laver deres egen mad af sollys.|S|Det hedder fotosyntese.
Roden fanger sollys.|F|Bladene fanger sollys.
Planter sender ilt ud i luften.|S|Ilten bruger vi til at trække vejret.
En gran taber sine nåle hver vinter.|F|Nålene sidder på hele vinteren.
Man kan tælle årringene for at se et træs alder.|S|Hver ring er ét år.
Et frø kan spire uden vand.|F|Frøet skal have vand.
Bøgetræet er et løvtræ.|S|Det har brede blade.
En tomat er plantens rod.|F|Tomaten er plantens frugt.`,
af:{tit:'Planters højde målt i centimeter',k0:'Plante',k1:'Højde (cm)',lab:['solsikken','bønnen','karsen','ærten','majsen','kløveren'],pre:'',nosum:1,ting:'cm',lo:3,hi:30,pic:{s:[5,5],lo:[1,1],hi:[6,6]},e:'🌱',mx:'Hvilken plante var højest?',mn:'Hvilken plante var lavest?',all:'for alle planterne',kp:['For','planter'],V:l=>`Hvor høj var ${l} i cm?`,D:(a,b)=>`Hvor mange cm højere var ${a} end ${b}?`,R:'Hvor mange cm er der mellem den højeste og den laveste plante?',kq:K=>`Hvor mange planter var højere end ${K} cm?`}},
A:{th:'Tænk på, hvordan planter laver mad, får frø og vokser.',sh:'Tænk på, hvordan dyret eller plantedelen hjælper planten.',sfh:'Tænk på fotosyntese, frø og bestøvning.',
tx:[['I bladene laver planten sukker af vand, kuldioxid og sollys. Det kaldes fotosyntese. Det grønne stof i bladene hedder klorofyl, og det fanger lyset. Sukkeret er plantens mad. Samtidig sender bladet ilt ud. Vandet kommer op gennem rødderne, og kuldioxiden kommer ind gennem små huller i bladene. Uden lys kan planten ikke lave sukker, og den bliver bleg og svag.',`Hvad laver planten sukker af?|Vand, kuldioxid og sollys|Jord, ilt og varme fra et ildsted|Sne, sand og vind fra nord|Mælk, mel og sukker i en skål|Læs første sætning.
Hvad hedder det grønne stof i bladene?|Klorofyl|Kuldioxid|Nektar|Pollen|Læs tredje sætning.
Hvor kommer kuldioxiden ind i planten?|Gennem små huller i bladene|Gennem roden nede i jorden|Gennem blomsten oppe i toppen|Gennem frøet, når det spirer|Læs næstsidste sætning.
Hvad sker der med en plante uden lys?|Den bliver bleg og svag|Den vokser meget hurtigere end før|Den får flere og flere blomster|Den bliver mørkere grøn i bladene|Læs den sidste sætning.`],
['Mange planter har brug for bier og andre insekter. Når en bi henter nektar i en blomst, sætter pollen sig på bien. Bien flyver videre til en anden blomst, og pollen falder af. Det kaldes bestøvning. Først efter bestøvning kan blomsten lave frø. Frøene skal flytte sig væk fra moderplanten. Mælkebøttens frø flyver med vinden. Burre hænger fast i pels. Hasselnødder bliver gemt af egern.',`Hvad kaldes det, når pollen flyttes fra blomst til blomst?|Bestøvning|Fotosyntese|Dvale|Spiring|Læs sætningen om pollen.
Hvad kan blomsten først lave efter bestøvning?|Frø|Rødder|Nåle|Ilt|Find sætningen med »først«.
Hvordan flytter mælkebøttens frø sig?|Med vinden|Med vandet i åen|Med egern, der gemmer dem|Med bier fra blomsterne|Find sætningen om mælkebøtten.
Hvorfor skal frøene flytte sig væk fra moderplanten?|Så de får plads og lys|Så de kan blive fanget|Så de ikke bliver spist af bier|Så de kan blive vasket|Tænk på, hvad frøet skal bruge.`]],
ord:`klorofyl|grønt stof i bladene, der fanger lyset|Bladene er grønne på grund af ___.|fotosyntese
fotosyntese|når planten laver sukker af vand, kuldioxid og lys|Planten laver sin mad ved ___.
pollen|gult støv fra blomsten, der kan give nye frø|Bien har ___ på benene.|nektar
nektar|sød saft i blomsten, som insekter henter|Sommerfuglen drikker ___ fra blomsten.
bestøvning|når pollen flyttes fra en blomst til en anden|Når en bi flytter pollen fra blomst til blomst, hedder det ___.
spiring|når et frø begynder at vokse til en ny plante|Ved ___ kommer først roden ud af frøet.
kuldioxid|luftart, som planter optager gennem bladene|Planter optager ___ fra luften gennem bladene.
frøspredning|når frø bliver flyttet væk fra moderplanten|Når vinden blæser mælkebøttens frø langt væk, hedder det ___.
næring|stoffer i jorden, som planten suger op med roden|Rødderne optager vand og ___ fra jorden.`,
oev:`Hvilke tre ting bruger planten til fotosyntese?|Vand, kuldioxid og lys|Sand, ilt og varme fra jorden|Jord, mælk og sne fra skyerne|Regn, sten og vind fra havet|Tænk på, hvad rødderne og bladene henter.
Hvad producerer planten ved fotosyntese?|Sukker og ilt|Kun vand|Kuldioxid og sne|Sten og jord|Husk, hvad dyr og mennesker bruger.
Hvorfor bliver en plante bleg uden lys?|Der laves ikke klorofyl og sukker|Den får for meget vand af regnen|Den er for varm i værelset|Den kan ikke trække vejret uden lys|Tænk på, hvad lys bruges til.
Hvad sker der, hvis en bi flyver fra blomst til blomst?|Pollen flyttes, og blomsten kan lave frø|Blomsten bliver til en sten med tiden|Blomsten dør med det samme efter bien|Bien bliver selv til nektar i blomsten|Tænk på pollen på bien.
Hvordan flytter bøgens frø sig væk fra træet?|De falder ned, og dyr gemmer nogle af dem andre steder|De graver sig selv ned i jorden med rødderne|De svømmer hen over vandet til den anden bred|De bliver hængende på træet hele livet|Tænk på et egern, der samler til vinteren.
Hvorfor har mælkebøttens frø en lille »faldskærm«?|Så de kan svæve med vinden|Så de kan svømme over søer og åer|Så de kan skræmme dyrene væk|Så de kan grave sig ned i jorden|Tænk på, hvad vinden gør ved lette ting.
Hvorfor hænger burrens frø fast i dyrs pels?|Så dyrene flytter frøene|Så dyrene får noget at spise|Så frøene bliver varme om natten|Så frøene lærer at gå selv|Tænk på, hvem der bærer frøene.
Hvad er fordelen ved, at frøene spredes langt?|De får mere plads og lys|De bliver varmere|De bliver nemmere at finde|De bliver nemmere at spise|Tænk på konkurrence om lys.
Hvad opsuger roden foruden vand?|Næring|Sollys|Grus|Sukker|Tænk på, hvad der er i jorden.
Hvorfor visner en plante, der ikke får vand?|Cellerne mister vand, så planten bliver slap|Den bliver for kold og får frost i bladene|Den får for meget lys og brænder helt|Den får for lidt luft nede ved roden|Tænk på en ballon, der mister luft.
Hvilke planter taber bladene om efteråret?|Løvtræer|Nåletræer|Alle planter|Ingen planter|Tænk på bøg og eg.
Hvorfor sidder nåle på et nåletræ hele vinteren?|De er seje og tåler kulde|De er lavet af metal og kan ikke bøjes|De er spist af dyr hele sommeren|De er klistret fast med harpiks|Tænk på nålenes form og tykkelse.`,
sort:`bien|bestøver blomster|🐝
sommerfuglen|bestøver blomster|🦋
humlebien|bestøver blomster
svirrefluen|bestøver blomster
skovmusen|spreder frø|🐭
egernet|spreder frø|🐿️
fuglene|spreder frø|🐦
bladet|laver mad af lys|🍃
nålene|laver mad af lys
tangen|laver mad af lys`,
sp:'Hvad gør <b>{x}</b>?',sv:{'bestøver blomster':'Hvilken af disse bestøver blomster?','spreder frø':'Hvilken af disse spreder frø?','laver mad af lys':'Hvilken af disse laver mad af lys?'},
fors:`Du vil undersøge, om planter vokser bedst i lys eller mørke. Hvad ændrer du?|Kun lyset|Lyset og vandet|Jorden og vandet|Alt på én gang|I en fair test ændrer man kun én ting.
Du undersøger, om planter vokser bedst i lys eller mørke. Hvad skal være ens for alle planterne?|Vand, jord, potte og temperatur|Hvor meget lys hver plante får om dagen|Placeringen i lys eller i mørke|Hvor høje planterne bliver til sidst|Alt andet end det, du ændrer, skal være ens.
Du måler en plantes højde hver dag i 10 dage. Hvad bruger du?|En lineal og en tabel|Et termometer og et stopur til tiden|Et stopur og en lille vægt|En vægt og et termometer, så man kan måle|Hvad måler længde?
Efter 10 dage har planten i lys 9 grønne blade. Planten i mørke har 3 blege blade. Hvad er konklusionen?|Planten i lys klarede sig bedst|Planten i mørke klarede sig bedst|Begge planter klarede sig lige godt|Lys er skadeligt for planter|Sammenlign bladenes antal og farve.
Du undersøger, om planter vokser bedst i lys eller mørke. Hvorfor har du to planter i lys og to i mørke?|For at se, om resultatet er det samme hver gang|For at få flere planter at passe på|Fordi det ser pænt ud på vindueskarmen|Fordi der skal være et lige antal planter|Ét resultat kan være tilfældigt.
Du undersøger, om en plante får flest blade i lys eller mørke. Hvad er den uafhængige variabel (det, du ændrer)?|Lyset|Antal blade|Vandmængden|Jorden|Tænk på, hvad du selv ændrer.
Du undersøger, om en plante får flest blade i lys eller mørke. Hvad måler du?|Antallet af blade|Mængden af lys|Pottens farve|Mængden af vand i potten|Det er det, du skriver i tabellen.
Du undersøger, om planter vokser bedst i lys eller mørke. Du glemmer at vande den ene plante. Hvad sker der med forsøget?|Det er ikke længere fair|Det bliver bedre og mere sikkert|Det bliver hurtigere at lave|Intet ændrer sig overhovedet|Vand skulle være ens.`,
gaade:`Jeg er grøn og fanger lyset i bladene.|Klorofyllet|Pollen|Nektaren|Roden
Jeg er gult støv, som bien tager med fra blomst til blomst.|Pollen|Klorofyl|Ilt|Nåle
Jeg er det, planten udsender, når den laver sukker. Du bruger mig, når du trækker vejret.|Ilten|Kuldioxiden|Pollen|Nektaren
Jeg er sød saft, som insekterne drikker i blomsten.|Nektar|Pollen|Klorofyl|Jord
Jeg flytter mælkebøttens frø langt væk uden at bruge ben.|Vinden|Regnormen|Bien|Egernet`,
hvem:`Jeg er processen, hvor planten laver sukker af lys, vand og kuldioxid.|Fotosyntesen|Bestøvningen|Spiringen|Dvalen
Jeg sker, når pollen flyttes fra blomst til blomst.|Bestøvningen|Fotosyntesen|Frøspredningen|Nedbrydningen
Jeg er den luftart, planterne tager op gennem bladene og bruger til sukker.|Kuldioxiden|Ilten|Brinten|Heliumet
Jeg er det, der sker, når frøet begynder at vokse.|Spiringen|Bestøvningen|Fotosyntesen|Dvalen`,
sf:`Planter bruger ilt til at lave sukker.|F|De bruger kuldioxid og laver ilt.
Pollen fra én blomst kan bestøve en anden blomst.|S|Det er det, bestøvning er.
Klorofyl gør planten rød.|F|Klorofyl er grønt.
En plante uden lys bliver bleg og svag.|S|Den kan ikke lave sukker.
Alle frø spredes ved, at de falder lige ned under planten.|F|Mange spredes af vind, dyr og vand.
Uden bier ville mange planter få færre frø.|S|Bier flytter pollen.
Frøet skal have vand for at spire.|S|Vand starter spiringen.
Fotosyntese sker i roden.|F|Det sker i bladene.`,
af:{tit:'Et planteforsøg: højde i cm over 6 uger',k0:'Uge',k1:'Højde (cm)',lab:['uge 1','uge 2','uge 3','uge 4','uge 5','uge 6'],asc:1,pre:'i ',nosum:1,ting:'cm',lo:2,hi:36,pic:{s:[5,5],lo:[1,1],hi:[7,7]},e:'🌱',mx:'I hvilken uge var planten højest?',mn:'I hvilken uge var planten lavest?',all:'i de seks uger',kp:['I','uger'],V:l=>`Hvor høj var planten i ${l}?`,D:(a,b)=>`Hvor mange cm voksede planten fra ${b} til ${a}?`,I:v=>`I hvilken uge var planten ${v} cm høj?`,R:'Hvor mange cm voksede planten i alt fra uge 1 til uge 6?',kq:K=>`I hvor mange uger var planten højere end ${K} cm?`}}});
/* ===== Del 4: Kroppens organer ===== */
SK[4]={p:'Vælg et organ, fx hjertet, lungerne eller maven. Skriv, hvad det gør, hvor det sidder, og hvad kroppen ville mangle uden det.',b:['Jeg har skrevet, hvad organet gør.','Jeg har skrevet, hvor i kroppen det sidder.'],a:['Jeg har forklaret, hvordan organet arbejder sammen med et andet organ.','Jeg har brugt mindst tre fagord fra delen.']};
DEL(4,{sk:'nkrop',ids:['n3_kr'],
t:['Opdag: Kroppens organer','Lær fagordene: Kroppen','Øv dig: Hjerte, lunger og mave','Sortér: Hvad arbejder organet med?','Undersøg som en forsker: Puls','Aflæs: Puls efter bevægelse','Hav det sjovt: Kroppen','Skriv selv: Mit organ'],
tA:['Opdag: Skelet og muskler','Lær fagordene: Led, sener og blodkar','Øv dig: Blodomløb og fordøjelse','Sortér: Knogler, muskler, led og organer','Undersøg som en forsker: Puls og motion','Aflæs: Pulsmåling i klassen','Hav det sjovt: Kroppen','Skriv selv: Kroppens samarbejde'],
B:{th:'Tænk på, hvad du ved om kroppens organer.',sh:'Tænk på, hvad kroppen bruger organet til.',sfh:'Tænk på, hvad du har lært om kroppen.',
tx:[['Kroppen består af organer, som hver har sit job. Hjertet pumper blodet rundt. Lungerne tager ilt ind fra luften. Maven og tarmene nedbryder maden. Hjernen styrer kroppen og tænker. Huden beskytter udenpå. Skelettet holder os oppe, og musklerne får os til at bevæge os.',`Hvad gør hjertet?|Pumper blodet rundt|Tager ilt ind fra luften|Nedbryder maden i maven|Styrer tankerne og kroppen|Læs anden sætning.
Hvad tager lungerne ind?|Ilt|Mad|Vand|Sollys|Læs tredje sætning.
Hvilket organ styrer kroppen?|Hjernen|Huden|Maven|Hjertet|Find sætningen om at tænke.
Hvad holder kroppen oppe?|Skelettet|Hjernen|Huden|Maven|Læs sidste sætning.`],
['Blodet løber rundt i kroppen i små rør, der hedder blodkar. Hjertet er en kraftig muskel, der pumper blodet. Blodet henter ilt i lungerne og fører det ud til hele kroppen. Du kan mærke hjertet banke som puls på håndleddet. Når du løber, slår hjertet hurtigere, fordi musklerne har brug for mere ilt.',`Hvad hedder rørene, blodet løber i?|Blodkar|Tarme|Luftrør|Sener|Læs første sætning.
Hvor kan du mærke din puls?|På håndleddet|På neglen|På øreflippen|På hårtotten|Find sætningen om puls.
Hvorfor slår hjertet hurtigere, når du løber?|Musklerne har brug for mere ilt|Hjertet er blevet sultent af at løbe|Blodet er blevet koldt som vand|Lungerne er tomme for luft nu|Læs sidste sætning.
Hvad fører blodet ud til hele kroppen?|Ilt|Sne|Sand|Slik|Læs tredje sætning.`],
['Maden skal nedbrydes, før kroppen kan bruge den. Det starter i munden, hvor tænderne tygger maden. Spyt gør maden blød. Maden går ned gennem spiserøret til maven. I maven bliver maden blandet med mavesaft. Bagefter kommer maden til tarmene, hvor næringen går over i blodet. Det, kroppen ikke kan bruge, forlader kroppen som afføring.',`Hvad sker der først med maden?|Tænderne tygger den|Den kommer i tarmene|Den går i blodet|Den bliver til afføring|Læs anden sætning.
Hvad gør spyttet ved maden?|Gør den blød|Gør den kold|Gør den hård|Gør den blå|Find sætningen om spyt.
Hvad går fra tarmene over i blodet?|Næringen|Afføringen|Spyttet|Luften|Læs sætningen om tarmene.
Hvilken vej går maden efter munden?|Gennem spiserøret|Gennem luftrøret|Gennem et blodkar|Gennem næsen|Læs sætningen lige efter den om spyt.`]],
ord:`organ|del af kroppen, der har et bestemt job|Hjertet er et ___.|hjerte
hjerte|muskel, der pumper blodet rundt|Dit ___ slår hele tiden.|organ
lunger|organer, der tager ilt ind fra luften|Du trækker vejret med dine ___.
hjerne|organ, der styrer kroppen og tænker|Med din ___ kan du huske og tænke.
skelet|alle kroppens knogler|Dit ___ holder kroppen oppe.
muskel|del af kroppen, der kan trække sig sammen og få kroppen til at bevæge sig|En ___ i benet hjælper dig med at løbe.
blodkar|rør, som blodet løber i|Blodet løber rundt i ___.
puls|hjertets slag, som du kan mærke på håndleddet|Efter løb er din ___ høj.
fordøjelse|når kroppen nedbryder maden|Maven og tarmene arbejder med ___.
næring|stoffer i maden, som kroppen kan bruge|Tarmene tager ___ fra maden ind i blodet.`,
oev:`Hvad gør hjertet?|Pumper blodet rundt|Tager ilt ind fra luften|Tygger maden i munden|Styrer tankerne i hovedet|Tænk på, at det er en kraftig muskel.
Hvad gør lungerne?|Tager ilt ind, når vi trækker vejret|Pumper blodet rundt i hele kroppen|Nedbryder maden i maven|Renser blodet og laver tis|Tænk på luften, du trækker ind.
Hvad gør maven?|Blander og nedbryder maden|Styrer tankerne og kroppen|Pumper blodet rundt i kroppen|Tager ilt ind fra luften|Tænk på maden.
Hvad gør hjernen?|Tænker og styrer kroppen|Pumper blodet rundt i kroppen|Nedbryder maden i maven|Fanger lys i øjnene|Tænk på, hvad du bruger, når du tænker.
Hvad gør huden?|Beskytter kroppen udenpå|Tygger maden i munden|Tager ilt ind fra luften|Pumper blodet rundt i kroppen
Hvad gør skelettet?|Holder kroppen oppe|Nedbryder maden i maven|Tager ilt ind fra luften|Styrer tankerne i hovedet
Hvad gør musklerne?|Får kroppen til at bevæge sig|Fanger ilt fra luften|Laver spyt i munden|Laver blod til hele kroppen
Hvor sidder hjertet?|I brystet|I hovedet|I foden|I armen
Hvor sidder hjernen?|I hovedet|I brystet|I maven|I benet
Hvor sidder lungerne?|I brystet|I hovedet|I foden|I hånden
Hvad skal du gøre for at holde hjertet stærkt?|Bevæge dig hver dag|Sidde stille hele dagen|Spise slik|Sove hele dagen
Hvad sker der med din puls, når du løber?|Den bliver hurtigere|Den bliver langsommere|Den forsvinder|Den bliver blå
Hvad gør tænderne?|Tygger maden|Tager ilt ind|Pumper blod|Styrer tankerne
Hvor går maden hen efter spiserøret?|Til maven|Til lungerne|Til hjertet|Til hjernen|Husk madens vej.
Hvor går næringen over i blodet?|I tarmene|I munden|I øjnene|I huden
Hvad er et organ?|En del af kroppen med et bestemt job|En slags mad, man spiser til frokost|Et stykke tøj, man tager på|En slags sygdom, man kan få`,
sort:`lungerne|at trække vejret|🫁|at bringe ilt og næring rundt
næsen|at trække vejret||at bringe ilt og næring rundt
luftrøret|at trække vejret||at bringe ilt og næring rundt
hjertet|at bringe ilt og næring rundt|❤️
blodkarrene|at bringe ilt og næring rundt
blodet|at bringe ilt og næring rundt
maven|at tage maden ind og fordøje den
tarmene|at tage maden ind og fordøje den||at bringe ilt og næring rundt
spiserøret|at tage maden ind og fordøje den||at bringe ilt og næring rundt
musklerne|at bevæge kroppen|💪|at trække vejret,at tage maden ind og fordøje den,at bringe ilt og næring rundt
skelettet|at bevæge kroppen|🦴
leddene|at bevæge kroppen`,
sp:'Hvad arbejder <b>{x}</b> med?',sv:{'at trække vejret':'Hvilken af disse bruger du til at trække vejret?','at bringe ilt og næring rundt':'Hvilken af disse er med til at bringe ilt og næring rundt i kroppen?','at tage maden ind og fordøje den':'Hvilken af disse hører til fordøjelsen?','at bevæge kroppen':'Hvilken af disse får kroppen til at bevæge sig?'},
fors:`Du vil måle din puls. Hvor mærker du den bedst?|På håndleddet|På knæet|På øret|På tungen|Pulsen mærkes, hvor blodkarret ligger tæt ved huden.
Du tæller pulsslag i 15 sekunder og ganger med 4. Hvad får du?|Pulsen pr. minut|Din vægt i kilo|Din højde i centimeter|Din alder i år|15 sekunder × 4 = 60 sekunder.
Du gætter på, at din puls er højere efter 20 hop. Hvad er det?|En hypotese|Et resultat|En konklusion|En måling|Gættet kommer først.
Du tæller dine pulsslag i 15 sekunder. Hvad bruger du til at holde øje med tiden?|Et stopur|En lineal|Et termometer|En vægt|Tænk på, hvad der måler tid.
Din puls i hvile var 80, og efter hop var den 120. Hvad er resultatet?|Pulsen steg med 40|Pulsen faldt|Pulsen var den samme|Pulsen var 200|Træk 80 fra 120.
Hvorfor skal du være helt i ro, før du måler pulsen i hvile?|Så pulsen ikke er hævet af bevægelse|Så du kan sove godt i nat|Så du bliver rigtig sulten|Så du kan løbe hurtigere bagefter|Tænk på, hvad bevægelse gør.
Hvorfor må du ikke løbe, til du er helt udmattet, i et forsøg?|Det kan være usundt, og forsøget skal være sikkert|Fordi lærerne er trætte i dag|Fordi legepladsen er lukket i dag|Fordi pulsen så stopper helt, når man løber så hurtigt|Sikkerhed først, og en voksen skal være med.
Du måler din puls. Hvad kan du gøre, så målingen bliver mere pålidelig?|Måle flere gange og skrive det ned|Gætte tallene uden at måle|Kun måle én gang og stole på den|Tælle uden at bruge et ur|Tænk på, om én måling kan være lidt forkert.`,
gaade:`Jeg er en kraftig muskel i dit bryst. Jeg pumper blodet rundt.|Hjertet|Maven|Lungen|Hjernen
Jeg sidder i dit hoved og styrer hele kroppen.|Hjernen|Hjertet|Maven|Skelettet
Du bruger mig til at trække vejret. Der er to af mig.|Lungerne|Nyrerne|Tænderne|Hænderne
Jeg er kroppens stativ. Jeg består af mange knogler.|Skelettet|Huden|Maven|Blodet
Jeg dækker hele din krop udenpå og beskytter dig.|Huden|Hjertet|Lungerne|Hjernen
Jeg blander og nedbryder din mad.|Maven|Lungen|Hjertet|Øjet`,
hvem:`Jeg er et rør, som hjertet pumper igennem. Jeg findes næsten overalt i kroppen.|Blodkarret|Luftrøret|Spiserøret|Tyndtarmen
Jeg er hjertets slag, som du kan mærke på dit håndled.|Pulsen|Spyttet|Hosten|Nysen
Jeg er den vej, maden går fra munden til maven.|Spiserøret|Luftrøret|Blodåren|Næsen
Jeg er noget, du får af maden, og som kroppen bruger.|Næring|Spyt|Puls|Luft
Jeg får din arm til at bøje, når jeg trækker mig sammen.|Musklen|Knoglen|Huden|Hjernen`,
sf:`Hjertet pumper blodet rundt i kroppen.|S|Hjertet er en kraftig muskel.
Lungerne tager mad ind.|F|Lungerne tager ilt ind fra luften.
Maven blander og nedbryder maden.|S|Mavesaft hjælper til.
Man kan mærke sin puls på håndleddet.|S|Her ligger et blodkar tæt ved huden.
Hjernen sidder i maven.|F|Hjernen sidder i hovedet.
Musklerne får kroppen til at bevæge sig.|S|Musklerne trækker i knoglerne.
Pulsen bliver langsommere, når man løber.|F|Den bliver hurtigere.
Huden beskytter kroppen.|S|Den holder bakterier ude.`,
af:{tit:'Mads\' puls målt i slag pr. minut',k0:'Hvornår',k1:'Puls',gen:n=>[rnd(70,96),rnd(97,112),rnd(118,150),rnd(130,165),rnd(120,155),rnd(115,150)].slice(0,n),lab:['i hvile','efter at gå','efter at hoppe','efter at løbe','efter at cykle','efter at svømme'],pre:'',mix:1,nomin:1,nosum:1,ting:'slag',lo:70,hi:160,pic:{s:[10,10],lo:[7,7],hi:[15,15]},e:'❤️',mx:'Hvornår var pulsen højest?',mn:'Hvornår var pulsen lavest?',all:'ved alle målingerne',kp:['Ved','målinger'],V:l=>`Hvad var pulsen ${l}?`,D:(a,b)=>`Hvor mange slag flere pr. minut var pulsen ${a} end ${b}?`,R:'Hvor stor er forskellen mellem den højeste og den laveste puls?',kq:K=>`Ved hvor mange målinger var pulsen over ${K} slag pr. minut?`}},
A:{th:'Tænk på, hvordan kroppens organer arbejder sammen.',sh:'Tænk på, hvad delen gør for kroppen.',sfh:'Tænk på skelet, muskler, blod og fordøjelse.',
tx:[['Skelettet består af mange knogler. Et voksent menneske har 206 knogler. Knoglerne beskytter organerne: kraniet beskytter hjernen, og ribbenene beskytter hjerte og lunger. Knoglerne mødes i led, fx i knæ og albue. Musklerne sidder fast på knoglerne med sener. En muskel kan kun trække sig sammen. Derfor arbejder musklerne i par. Når biceps trækker sig sammen, bøjes armen. Når triceps trækker sig sammen, strækkes den.',`Hvad beskytter ribbenene?|Hjertet og lungerne|Maven og tarmene i bugen|Hjernen i hovedet|Øjnene i hovedet|Læs sætningen om ribbenene.
Hvad kaldes det sted, hvor to knogler mødes?|Et led|En sene|En muskel|En nerve|Læs sætningen om knæ og albue.
Hvorfor arbejder musklerne i par?|En muskel kan kun trække sig sammen|Muskler kan godt lide at have selskab|De er for små til at arbejde alene|De har ingen sener, der kan trække|Find sætningen lige før »Derfor arbejder musklerne i par«.
Hvad forbinder musklerne med knoglerne?|Sener|Led|Blodkar|Hud|Find sætningen om, hvor musklerne sidder fast.`],
['Hjertet har to sider. Den højre side sender blod til lungerne, hvor blodet får ilt. Den venstre side pumper det iltrige blod ud til hele kroppen. Kar, der fører blod væk fra hjertet, hedder pulsårer. Kar, der fører blod tilbage til hjertet, hedder vener. Pulsen er hjertets slag, som man kan mærke i en pulsåre. Når du løber, slår hjertet hurtigere, og du trækker vejret hurtigere, fordi musklerne har brug for mere ilt.',`Hvor får blodet ilt?|I lungerne|I mavesækken|I hjernen i hovedet|I huden på hænderne|Find sætningen om højre side.
Hvad hedder karrene, der fører blod væk fra hjertet?|Pulsårer|Vener|Tarme|Sener|Find sætningen om blod, der løber væk fra hjertet.
Hvad er pulsen?|Hjertets slag, man kan mærke i en pulsåre|Lungernes størrelse, når man trækker vejret ind|Mavens lyde, når den er sulten og rumler|Hjernens vægt i gram hos et barn|Find sætningen, der begynder med »Pulsen er«.
Hvorfor trækker du vejret hurtigere, når du løber?|Musklerne har brug for mere ilt|Lungerne er kolde og skal varmes op|Du er blevet meget sulten af at løbe|Blodet er tomt for ilt og skal fyldes|Læs den sidste sætning.`]],
ord:`led|sted hvor to knogler mødes og kan bevæge sig i forhold til hinanden|Knæet er et ___.
sene|stærk snor, der binder en muskel fast til en knogle|En ___ forbinder lægmusklen med hælen.
kranium|knogler, der beskytter hjernen|Et hårdt ___ beskytter hjernen.
muskelpar|to muskler, der arbejder modsat hinanden|Biceps og triceps er et ___.
pulsåre|blodkar, der fører blod væk fra hjertet|Pulsen kan mærkes i en ___.
vene|blodkar, der fører blod tilbage til hjertet|Blodet vender tilbage til hjertet gennem en ___.
tyndtarm|lang tarm, hvor næringen går over i blodet|Din ___ optager det meste af næringen.
mavesaft|væske i maven, der hjælper med at nedbryde maden|Maden bliver blandet med ___ i maven.
puls|hjertets slag, som man kan mærke i en pulsåre|Efter løb er din ___ høj.`,
oev:`Hvorfor har vi led i kroppen?|Så knoglerne kan bevæge sig i forhold til hinanden|Så vi kan veje mere, når vi går på vægten|Så vi kan være højere end alle andre|Så blodet kan løbe hurtigere gennem benene|Tænk på, hvad der sker i knæet, når du går.
Hvad sker der med biceps, når du bøjer armen?|Den trækker sig sammen|Den bliver slap og lang|Den forsvinder|Den bliver til knogle|Husk muskelparrene.
Hvorfor sidder triceps modsat biceps?|Så armen kan strækkes igen|Så armen bliver tungere at løfte|Så armen kan svømme hurtigere|Så armen kan blive varm om natten|Tænk på, at en muskel kun kan trække sig sammen.
Hvad kaldes kar, der fører blod væk fra hjertet?|Pulsårer|Vener|Tarme|Sener|Husk, at pulsen mærkes i dem.
Hvilken side af hjertet pumper blod til lungerne?|Højre side|Venstre side|Begge sider hele tiden|Ingen af dem|Husk, hvor blodet får ilt.
Hvad sker der i tyndtarmen?|Næringen går over i blodet|Maden bliver tygget i mundhulen|Luften kommer ind i kroppen|Hjertet pumper blodet rundt|Tænk på, hvor næringen går hen.
Hvorfor er der mavesaft i maven?|Den hjælper med at nedbryde maden|Den gør maden varm, så vi kan tygge|Den gør maden til sukker med det samme|Den holder maven våd, så den ikke tørrer ud|Tænk på fordøjelse.
Hvorfor kan kraniet beskytte hjernen?|Knoglerne er hårde|Hjernen er lille|Kraniet er blødt|Kraniet er fyldt med luft|Tænk på, hvordan en cykelhjelm virker.
Hvad sker der med vejrtrækningen, når du løber?|Du trækker vejret hurtigere|Du trækker vejret langsommere|Du holder op med at trække vejret|Den er den samme|Musklerne har brug for ilt.
Hvad er det, der gør, at blodet kan hente ilt i lungerne?|Ilt fra luften i lungerne går over i blodet|Maden fra maven går over i blodet|Lyset fra øjnene går over i blodet|Spyttet fra munden går over i blodet|Tænk på, hvad lungerne tager ind.
Hvorfor er en høj puls under motion sund?|Hjertet bliver stærkere og får mere ilt ud|Hjertet bliver slap og får mindre ilt ud|Blodet bliver koldt og løber langsomt|Musklerne bliver mindre og svagere af det|Tænk på, at hjertet er en muskel.
Hvilken del af kroppen styrer musklerne?|Hjernen og nerverne|Maven og tarmene|Huden og håret på kroppen|Hjertet og blodkarrene|Tænk på, hvem der sender beskeder.`,
sort:`lårbenet|knogle|🦴
ribbenene|knogle
kraniet|knogle
skinnebenet|knogle
biceps|muskel|💪
triceps|muskel
lægmusklen|muskel
mavemusklen|muskel
nyrerne|organ
lungerne|organ|🫁
maven|organ
leveren|organ
knæet|led
albuen|led
skulderen|led`,
sp:'Hvilken slags del af kroppen er <b>{x}</b>?',sv:{knogle:'Hvilken af disse er en knogle?',muskel:'Hvilken af disse er en muskel?',organ:'Hvilken af disse er et organ inde i kroppen?',led:'Hvilken af disse er et led?'},
fors:`Du vil undersøge, om pulsen stiger mere efter hop end efter gang. Hvad ændrer du?|Typen af bevægelse|Længden på tiden|Din alder|Hvem der tager tid|Kun én ting må ændres.
Du undersøger, om pulsen stiger mest efter hop eller efter gang. Hvad skal være ens begge gange?|Varigheden og måden at tælle pulsen på|Den slags bevægelse, du laver|Hvor meget pulsen stiger bagefter|Farven på det ur, du bruger til tiden|Alt andet end det, du ændrer, skal være ens.
Du undersøger, om pulsen stiger mest efter hop eller efter gang. Hvad måler du?|Pulsen i slag pr. minut|Den slags bevægelse, du laver|Tiden på dagen, hvor du hopper|Skoens størrelse og farve|Det er tallet, du skriver ned.
Din puls i hvile er 82. Efter gang er den 98, og efter hop er den 126. Hvad er konklusionen?|Hop hæver pulsen mere end gang|Gang hæver pulsen mere end hop|Pulsen stiger ikke|Pulsen falder altid|Sammenlign 98 og 126.
Du vil vide, hvor meget pulsen stiger af at hoppe. Hvorfor måler du først pulsen i hvile?|Du skal have noget at sammenligne med|Det er sjovere at starte i ro og mag|Pulsen er så lav, at den ikke tæller|Du bliver sulten af at vente så længe|Tænk på, hvad du vil sammenligne med.
Du skal hoppe og måle din puls i et forsøg. Hvorfor skal en voksen være med?|Så forsøget er sikkert|Fordi børn ikke kan tælle|Fordi kroppen er farlig|Fordi pulsen er hemmelig|Tænk på sikkerhed ved motion.
Du måler din puls efter hop tre gange og regner et gennemsnit ud. Hvorfor?|For at mindske tilfældige fejl|For at få mere tid til at holde pause|For at gøre forsøget meget længere|For at få tre forskellige svar|Én måling kan være lidt forkert.
Du har målt puls i hvile, efter gang og efter hop. Hvad kan du bruge tallene i tabellen til?|At lave et søjlediagram og se mønstre|At slette dem og starte forfra igen|At gætte nye tal, der ligner de gamle|At gemme dem uden nogensinde at se på dem|En tabel kan blive til et diagram.`,
gaade:`Jeg er knoglerne, der beskytter hjernen.|Kraniet|Ribbenene|Rygsøjlen|Låret
Jeg binder en muskel fast til en knogle.|Senen|Leddet|Venen|Huden
Jeg er et rør, som blodet løber i.|Blodkarret|Spiserøret|Luftrøret|Tarmen
Jeg sidder mellem to knogler og lader dem bevæge sig.|Leddet|Senen|Kraniet|Huden
Jeg er det sted, hvor det meste af næringen går over i blodet.|Tyndtarmen|Spiserøret|Luftrøret|Munden`,
hvem:`Jeg sidder på forsiden af overarmen. Når jeg trækker mig sammen, bøjes armen.|Biceps|Triceps|Ribbenet|Kraniet
Jeg er hjertets slag, som du kan mærke i en pulsåre.|Pulsen|Mavesaften|Spyttet|Senen
Jeg er det, der gør maden til næring i maven.|Mavesaften|Pulsen|Kraniet|Leddet
Jeg er to muskler, der arbejder modsat hinanden.|Et muskelpar|Et led|Et kranium|Et blodkar`,
sf:`En muskel kan både trække sig sammen og skubbe.|F|En muskel kan kun trække sig sammen.
Ribbenene beskytter hjertet og lungerne.|S|De danner et bur om brystet.
Pulsårer fører blod væk fra hjertet.|S|Vener fører blod tilbage.
Mavesaft hjælper med at nedbryde maden.|S|Den blandes med maden i maven.
Næringen går over i blodet i munden.|F|Det sker i tarmene.
Sener forbinder knogler med knogler.|F|De forbinder muskler med knogler.
Knæet er et led.|S|Her mødes knoglerne.
Pulsen falder, når man løber.|F|Den stiger.`,
af:{tit:'Pulsmåling i klassen (slag pr. minut)',k0:'Hvornår',k1:'Puls',gen:n=>[rnd(68,95),rnd(96,114),rnd(118,150),rnd(130,170),rnd(120,158),rnd(115,152)].slice(0,n),lab:['i hvile','efter at gå','efter 20 hop','efter at løbe','efter at cykle','efter at svømme'],pre:'',mix:1,nomin:1,nosum:1,ting:'slag',lo:70,hi:170,pic:{s:[10,10],lo:[7,7],hi:[15,16]},e:'❤️',mx:'Hvornår var pulsen højest?',mn:'Hvornår var pulsen lavest?',all:'ved alle målingerne',kp:['Ved','målinger'],V:l=>`Hvad var pulsen ${l}?`,D:(a,b)=>`Hvor mange slag flere pr. minut var pulsen ${a} end ${b}?`,R:'Hvor stor er forskellen mellem den højeste og den laveste puls?',kq:K=>`Ved hvor mange målinger var pulsen over ${K} slag pr. minut?`}}});
/* ===== Del 5: Sundhed og sanser ===== */
SK[5]={p:'Skriv om, hvordan du holder din krop sund. Skriv om mad, bevægelse og søvn, og om en af dine sanser.',b:['Jeg har skrevet mindst to ting, jeg gør for at være sund.','Jeg har skrevet om mindst én sans.'],a:['Jeg har forklaret, hvorfor en af tingene er sund.','Jeg har brugt mindst tre fagord fra delen.']};
DEL(5,{sk:'nkrop',ids:['n3_su',null,'n3_sa'],
t:['Opdag: Sund mad og gode vaner','Lær fagordene: Sundhed og sanser','Øv dig: De fem sanser','Sortér: Madens grupper','Undersøg som en forsker: Smag og lugt','Aflæs: Søvn i timer','Hav det sjovt: Sanser og sundhed','Skriv selv: Sund og stærk'],
tA:['Opdag: Øjet og øret','Lær fagordene: Sanser og nerver','Øv dig: Hjernen og sanserne','Sortér: Hvilken sans?','Undersøg som en forsker: Reaktionstid','Aflæs: Reaktionstid','Hav det sjovt: Sanser','Skriv selv: Mine sanser'],
B:{th:'Tænk på, hvad du ved om sund mad, gode vaner og sanserne.',sh:'Tænk på, hvad maden giver kroppen.',sfh:'Tænk på, hvad du ved om sundhed og sanser.',
tx:[['Kroppen har brug for mad, der giver energi og hjælper den med at vokse. Frugt og grønt giver vitaminer. Brød og kartofler giver energi. Mælk og ost giver stoffer til knogler og tænder. Kød, fisk og æg hjælper musklerne med at vokse. Slik og sodavand har meget sukker og skal kun spises en sjælden gang. Vand er det bedste at drikke.',`Hvad giver frugt og grønt?|Vitaminer|Kun sukker|Kun fedt|Ingenting|Læs anden sætning.
Hvad er det bedste at drikke?|Vand|Sodavand|Saft med sukker|Energidrik|Læs sidste sætning.
Hvad hjælper kød, fisk og æg musklerne med?|At vokse|At blive hvide|At blive små|At sove|Læs sætningen om kød.
Hvad skal man kun spise en sjælden gang?|Slik|Brød|Gulerødder|Mælk|Find sætningen om sukker.`],
['For at holde sig sund skal man børste tænder to gange om dagen. Man skal vaske hænder, før man spiser, og efter toilettet. Børn på din alder skal sove cirka ti timer hver nat. Man skal også bevæge sig mindst en time hver dag. Det gør hjertet og musklerne stærke.',`Hvor tit skal man børste tænder?|To gange om dagen|En gang om måneden|Aldrig|Kun til jul|Læs første sætning.
Hvornår skal man vaske hænder?|Før man spiser og efter toilettet|Kun om lørdagen, når der er bad|Aldrig, for hænder er rene nok|Kun efter at have spist slik|Læs anden sætning.
Hvor længe skal børn bevæge sig hver dag?|Mindst en time|Fem minutter|Ti minutter om ugen|Slet ikke|Læs næstsidste sætning.
Hvor mange timer skal et barn cirka sove?|Ti|To|Fire|Tyve|Læs tredje sætning.`],
['Vi har fem sanser. Med øjnene ser vi, og med ørerne hører vi. Næsen bruger vi til at lugte. Tungen kan for eksempel smage sødt, surt, salt og bittert. Huden mærker, om noget er varmt, koldt, hårdt eller blødt. Sanserne sender beskeder til hjernen, og hjernen forstår dem. Smag og lugt arbejder sammen. Når du er forkølet, smager maden af mindre.',`Hvor mange sanser har vi?|Fem|To|Ti|Tre|Læs første sætning.
Hvad bruger vi til at lugte?|Næsen|Tungen|Ørerne|Øjnene|Find sætningen om lugt.
Hvor sendes sansernes beskeder hen?|Til hjernen|Til maven|Til hjertet|Til fødderne|Læs sætningen om beskeder.
Hvilken sans bruger du, når du mærker, at kakao er varm?|Følesansen|Smagssansen|Lugtesansen|Synet|Læs sætningen om huden.`]],
ord:`vitamin|stof i maden, som kroppen har brug for for at være rask|En gulerod indeholder et vigtigt ___, der er godt for øjnene.
sukker|sødt stof, der er i slik og sodavand|For meget ___ kan give huller i tænderne.
hygiejne|renlighed, der holder bakterier væk|At vaske hænder er god ___.
motion|bevægelse, der gør kroppen stærk|Løb og leg er god ___.
søvn|hvile om natten, hvor kroppen får ny energi|Børn skal have ti timers ___ hver nat.|motion
sans|noget, der giver hjernen besked om verden|Synet er en ___.
smagsløg|små sanseceller på tungen, der smager|Tungen har mange ___.
pupil|det sorte hul midt i øjet, hvor lyset kommer ind|I mørke bliver øjets ___ stor.
hørelse|evnen til at opfatte lyd|Meget høj musik kan skade din ___.|søvn
bakterie|lille levende ting, der kan give sygdom|En ___ er så lille, at du kun kan se den i et mikroskop.`,
oev:`Hvad er sundt at spise hver dag?|Frugt og grønt|Slik|Chips og sodavand|Kage|Tænk på, hvad der giver vitaminer.
Hvornår skal du børste tænder?|Morgen og aften|Kun til jul|Kun når de gør ondt|En gang om ugen
Hvorfor vasker vi hænder, før vi spiser?|For at fjerne bakterier|For at få kolde hænder|For at blive sulten|For at gøre hænderne tørre
Hvad er bedst at drikke, når du er tørstig?|Vand|Cola|Saft med sukker|Energidrik
Hvad har kroppen brug for om natten?|Søvn|Slik|Skærm|Støj
Hvad gør du, når du hoster?|Hoster i ærmet|Hoster på en ven|Hoster ned i maden|Hoster i hånden og giver hånd|Tænk på, hvordan bakterier spredes.
Hvad hjælper, når du er træt om aftenen?|At gå i seng|At drikke cola|At spille på skærm|At spise slik
Hvilken sans bruger du, når du hører en fugl synge?|Hørelsen|Synet|Smagssansen|Lugtesansen
Hvilken sans bruger du, når du slikker på en citron?|Smagssansen|Hørelsen|Synet|Følesansen
Hvilken sans bruger du, når du snuser til en blomst?|Lugtesansen|Smagssansen|Hørelsen|Synet
Hvilken sans bruger du, når du mærker, at en sten er kold?|Følesansen|Synet|Hørelsen|Lugtesansen
Hvilken del af kroppen bruger du til at se?|Øjnene|Ørerne|Næsen|Tungen
Hvad gør du, hvis du ser et gult skilt med et sort lyn?|Holder afstand, for det er farligt|Rører ved det og ser, hvad der sker|Leger ved det sammen med venner|Kravler på det for at se bedre|Tænk på, hvad et lyn betyder.
Hvad kan gøre ondt i ørerne?|Meget høj lyd|Stille musik|En kold sky|En lille snemand
Hvorfor skal du bruge cykelhjelm?|Den beskytter hovedet|Den er pæn|Den er varm|Den gør cyklen hurtig
Hvad er et sundt mellemmåltid?|En gulerod|Chips|En sodavand|En chokoladebar`,
sort:`æble|frugt og grønt|🍎
gulerod|frugt og grønt|🥕
broccoli|frugt og grønt|🥦
agurk|frugt og grønt|🥒
kylling|kød, fisk og æg|🍗
laks|kød, fisk og æg
æg|kød, fisk og æg|🥚
skyr|mælk og ost
feta|mælk og ost
yoghurt|mælk og ost
slik|kun en sjælden gang|🍬
sodavand|kun en sjælden gang
chips|kun en sjælden gang`,sv:{'frugt og grønt':'Hvilken af disse hører til frugt og grønt?','kød, fisk og æg':'Hvilken af disse hører til kød, fisk og æg?','mælk og ost':'Hvilken af disse hører til mælk og ost?','kun en sjælden gang':'Hvilken af disse skal man kun have en sjælden gang?'},
fors:`Du vil undersøge, om man kan smage forskel med lukkede øjne. Hvem skal være med?|En voksen, der finder sikker mad|Ingen, for det kan man selv|Kun en bamse, der kan sidde med|En fremmed, som man lige har mødt|Tænk på allergier.
Du gætter på, at du kan kende æble og pære ved smagen. Hvad er det?|En hypotese|Et resultat|En konklusion|Et redskab|Gættet kommer før forsøget.
Du lukker øjnene og holder dig for næsen. Hvad sker der ofte med smagen?|Det er sværere at kende smagen|Det er lettere at kende smagen|Smagen bliver sød og pæn|Smagen forsvinder aldrig og kommer igen|Smag og lugt hænger sammen.
Du gætter 6 smage med lukkede øjne og skriver, hvor mange du gættede rigtigt. Hvad er tallet?|Et resultat|En hypotese|En konklusion|Et spørgsmål|Tallet kommer, efter du har lavet forsøget.
Hvorfor må du ikke smage på ting, du ikke kender?|Det kan være farligt|Det smager dårligt|Det er for varmt|Det er forbudt at smage|Tænk på sikkerhed.
Hvilken sans bruger du, når du kigger på farve og form?|Synet|Hørelsen|Lugtesansen|Smagssansen|Hvilken sans virker ikke, når det er helt mørkt?
Din ven gættede 5 smage rigtigt, og du gættede 3. Hvem gættede flest?|Din ven|Dig|Begge lige|Ingen|Sammenlign 5 og 3.
Du undersøger, om man kan smage forskel på æble og pære med lukkede øjne. Hvorfor er det en god idé at lade flere prøve?|Så man kan se, om resultatet går igen|Så alle kan få noget at spise|Så forsøget varer meget længere|Så man kan vinde en præmie|Tænk på, om én person kan være tilfældig.`,
gaade:`Jeg sidder i dit hoved og lader dig se.|Øjet|Foden|Hånden|Maven
Jeg lader dig høre lyde. Der er to af mig.|Ørerne|Øjnene|Hænderne|Fødderne
Jeg sidder midt i dit ansigt og lugter.|Næsen|Munden|Øret|Hagen
Jeg sidder i munden og smager sødt og surt.|Tungen|Tanden|Læben|Kinden
Jeg dækker kroppen og mærker varme og kulde.|Huden|Hjertet|Maven|Hjernen
Jeg er det, du skal have ti timer af hver nat.|Søvn|Slik|Skærm|Sodavand`,
hvem:`Jeg er et stof i frugt og grønt, som kroppen har brug for.|Vitaminet|Sukkeret|Støjen|Skyggen
Jeg er den sans, der bruger ørerne.|Hørelsen|Synet|Lugtesansen|Smagssansen
Jeg skummer, når du gnider mig mellem hænderne. Jeg fjerner bakterier.|Sæben|Tandbørsten|Kammen|Håndklædet
Jeg er de små ting på tungen, der smager.|Smagsløgene|Tænderne|Tonsillerne|Hårene`,
sf:`Frugt og grønt er sundt at spise hver dag.|S|De giver vitaminer.
Man skal børste tænder en gang om måneden.|F|To gange om dagen.
Vand er bedst at drikke, når man er tørstig.|S|Det indeholder intet sukker.
Vi har syv sanser.|F|Vi har fem sanser.
Hjernen modtager beskeder fra sanserne.|S|Det sker gennem nerver.
Det er sundt at spise slik hver dag.|F|Slik skal kun spises en sjælden gang.
Det er vigtigt at sove nok.|S|Børn skal have cirka ti timer.
Man smager med ørerne.|F|Man smager med tungen.`,
af:{tit:'Saras søvn i timer',k0:'Nat til',k1:'Timer',lab:['mandag','tirsdag','onsdag','torsdag','fredag','lørdag'],pre:'natten til ',ting:'timer',lo:7,hi:12,e:'😴',mx:'Natten til hvilken dag sov Sara længst?',mn:'Natten til hvilken dag sov Sara kortest?',all:'i alle nætterne',kp:['I','nætter'],V:l=>`Hvor mange timer sov Sara natten til ${l}?`,D:(a,b)=>`Hvor mange timer længere sov Sara natten til ${a} end natten til ${b}?`,S2:(a,b)=>`Hvor mange timer sov Sara i alt natten til ${a} og natten til ${b}?`,T:'Hvor mange timer sov Sara i alt i de nætter?',kq:K=>`I hvor mange nætter sov Sara mere end ${K} timer?`,pic:{s:[1,2],lo:[7,4],hi:[12,7]}}},
A:{th:'Tænk på, hvordan sanserne sender beskeder til hjernen.',sh:'Tænk på, hvilken del af kroppen der arbejder med sansen.',sfh:'Tænk på øjet, øret, nerverne og reaktionstid.',
tx:[['Lyset kommer ind gennem pupillen, som er et sort hul midt i øjet. I mørke bliver pupillen stor, så der kommer mere lys ind. I stærkt lys bliver den lille. Bag i øjet sidder nethinden. Den sender billedet til hjernen gennem synsnerven. Ørerne fanger lyd. Lyden får trommehinden til at vibrere, og små knogler sender vibrationerne videre ind i øret. En nerve sender beskeden til hjernen.',`Hvad sker der med pupillen, når det er mørkt?|Den bliver stor|Den bliver lille|Den bliver rød|Den bliver firkantet|Læs anden og tredje sætning.
Hvad sidder bag i øjet?|Nethinden|Trommehinden|Tungen|Næsen|Find sætningen, der begynder med »Bag i øjet«.
Hvad gør trommehinden, når lyd rammer den?|Vibrerer|Fryser|Smelter|Bliver hård|Læs sætningen lige efter »Ørerne fanger lyd«.
Hvad sender billedet til hjernen?|Synsnerven|Trommehinden|Pupillen|Tungen|Læs sætningen lige efter den om nethinden.`],
['Alle sanser sender beskeder gennem nerver til hjernen. Reaktionstid er den tid, der går, fra du ser eller hører noget, til du gør noget. Man kan måle den ved at gribe en lineal, som en ven slipper. Jo kortere linealen når at falde, før du griber den, jo hurtigere er din reaktion. Træthed og støj kan gøre reaktionstiden længere. Smagsløgene på tungen kan skelne mellem sødt, surt, salt, bittert og umami, som er smagen i fx kød og ost.',`Hvad er reaktionstid?|Tiden fra du ser noget, til du gør noget|Tiden du sover om natten i din seng|Tiden, maden tager at blive varm i ovnen|Tiden du bruger på at tænke på mad|Læs anden sætning.
Hvad betyder det, at linealen faldt kort?|Du reagerede hurtigt|Du reagerede langsomt|Du var ikke med|Linealen var kort|Læs sætningen om lineal.
Hvad kan gøre reaktionstiden længere?|Træthed|Hvile|Motion|God søvn|Find næstsidste sætning.
Hvilke smage kan tungen skelne mellem?|Sødt, surt, salt, bittert og umami|Rødt, blåt, grønt, gult og lilla|Varmt, koldt, vådt, tørt og fugtigt|Hårdt, blødt, ru, glat og blankt|Læs sidste sætning.`]],
ord:`pupil|sort hul midt i øjet, som lader lys komme ind|I mørke bliver øjets ___ stor.
nethinde|lag bag i øjet, der opfanger billedet|Bag i øjet sidder en ___, der opfanger billedet.|synsnerve,nerve
synsnerve|nerve, der sender billedet fra øjet til hjernen|Øjets ___ sender billedet til hjernen.|nethinde,nerve,pupil
trommehinde|tynd hinde i øret, der vibrerer, når lyd rammer den|Når lyd rammer øret, vibrerer en tynd ___.|nerve
vibration|hurtig rystelse frem og tilbage|Lyd er en hurtig ___ i luften.
nerve|tynd tråd, der sender beskeder mellem kroppen og hjernen|En ___ sender beskeder fra huden til hjernen.
reaktionstid|tiden fra du opfatter noget, til du reagerer|Din ___ kan måles med en lineal, der falder.
smagsløg|små sanseceller på tungen, der smager|Tungen smager med sine ___.
lugtesans|evnen til at opfatte dufte|Med din ___ kan du opdage røg, før du ser ilden.|nerve`,
oev:`Hvorfor bliver pupillen stor i mørke?|Der skal komme mere lys ind|Øjet vil lukke sig helt til|Pupillen er sulten efter lys|Øjet bliver koldt i mørket|Tænk på, hvad man gør i et mørkt rum.
Hvorfor bliver pupillen lille i stærkt lys?|Så der ikke kommer for meget lys ind|Så øjet kan se mørkere billeder|Så øjet bliver koldt og trækker sig sammen|Så øjet kan lugte bedre i lys|Tænk på solbriller.
Hvad sender nerverne?|Beskeder mellem kroppen og hjernen|Mad fra munden til maven og tarmene|Luft fra næsen til lungerne og blodet|Vand fra huden til hjernen og hjertet|Tænk på sanserne.
Hvad sker der i øret, når lyd kommer ind?|Trommehinden vibrerer|Øret fryser|Øregangen lukker|Øret begynder at lugte|Lyd er vibrationer.
Hvorfor smager mad af mindre, når du er forkølet?|Lugtesansen virker dårligere|Tungen er faldet af under forkølelsen|Maden er blevet kold i skålen|Øjnene er lukkede, når man spiser|Smag og lugt arbejder sammen.
Hvilken sans bruger du til at mærke, om en overflade er ru?|Følesansen|Synet|Hørelsen|Smagssansen
Hvad sker der med din reaktionstid, når du er meget træt?|Den bliver længere|Den bliver kortere|Den forsvinder|Den bliver et tal|Tænk på, hvordan man føler sig, når man er træt.
Hvorfor kan et barn høre en lyd bag sig, selv om det ikke ser den?|Ørerne opfanger lyden fra alle sider|Øjnene kan se bagud i hovedet|Hjernen kan se rundt om hovedet|Huden hører lyden fra alle sider|Tænk på ørernes opgave.
Hvilken sans advarer dig mod røg, før du ser flammerne?|Lugtesansen|Smagssansen|Hørelsen|Følesansen|Tænk på, hvad man mærker først.
Hvorfor kan man blive svimmel af at dreje rundt?|Balancesansen i øret bliver forvirret|Øjnene bliver for store og tunge|Tungen bliver stiv af at dreje rundt|Hjertet stopper et øjeblik, når man drejer|Tænk på øret.
Hvorfor er det vigtigt, at hjernen kan sammenligne sansernes beskeder?|Så den forstår, hvad der sker omkring os|Så vi får større øjne og ører|Så vi kan sove mere om natten|Så vi kan glemme alt, hvad vi har set|Tænk på, at sanserne arbejder sammen.
Hvorfor bruger man høreværn ved meget høj lyd?|For at beskytte hørelsen|For at høre bedre ting langt væk|For at få varme ører|For at tale højere|Tænk på, hvad meget høj lyd kan gøre.`,
sort:`pupillen|synet|👁️
nethinden|synet
linsen|synet
trommehinden|hørelsen|👂
øregangen|hørelsen
ørebenene|hørelsen
næsen|lugtesansen|👃
næsehulen|lugtesansen
cellerne øverst i næsen|lugtesansen
huden|følesansen|✋
fingerspidserne|følesansen
nerveenderne i huden|følesansen`,
sp:'Hvilken sans arbejder <b>{x}</b> med?',sv:c=>`Hvilken del af kroppen hører til <b>${c}</b>?`,
fors:`Du vil måle reaktionstid med en lineal. Hvad måler du?|Hvor langt linealen når at falde|Hvor tung linealen er i gram|Hvilken farve linealen har på ryggen|Hvad linealen koster i butikken|Jo kortere fald, jo hurtigere reaktion.
Du vil sammenligne reaktionstiden med højre og venstre hånd. Hvad ændrer du?|Hånden|Linealen|Personen|Gulvet|Kun én ting ændres.
Du undersøger, om højre eller venstre hånd griber en lineal hurtigst. Hvad skal være ens begge gange?|Linealen, personen, og hvordan den slippes|Hånden, der griber linealen|Hvor langt linealen når at falde|Hvor mange der ser på imens|Alt andet end det, du ændrer, skal være ens.
Du måler reaktionstid med en lineal, 5 gange med hver hånd. Hvorfor måler du ikke kun én gang?|Én måling kan være tilfældig|Fordi tabellen er stor|Fordi man altid skal bruge 5|Fordi det er pænere|Mange målinger giver sikrere resultat.
Du griber en lineal, der falder. Højre hånd: 14, 12, 15, 13, 11 cm. Venstre hånd: 18, 20, 17, 19, 21 cm. Hvad er konklusionen?|Højre hånd reagerede hurtigere|Venstre hånd reagerede hurtigere|Ingen forskel|Linealen var forkert|Sammenlign tallenes størrelse.
Hvorfor er en lineal et godt redskab til at måle reaktionstid?|Man kan aflæse faldlængden i cm|Den kan lyse, når man tænder den|Den kan summe, når den falder|Den kan måle varme og kulde|Tænk på, hvad man aflæser på linealen.
Du måler din reaktionstid. Hvorfor skal din ven slippe linealen uden at sige til?|Så du ikke kan gætte tidspunktet|Så linealen bliver varm i hånden|Så det er sjovere at være med|Så linealen kan falde meget langt|Tænk på, hvad forsøget måler.
Du griber en lineal, der falder. Hvordan gør du forsøget mest sikkert?|Sidde ned og have en voksen med|Stå på en stol og række op|Løbe rundt, mens man griber|Bruge en glasflaske i stedet for linealen|Tænk på sikkerhed.`,
gaade:`Jeg er det sorte hul i øjet, der bliver stort i mørke.|Pupillen|Nethinden|Linsen|Øjenlåget
Jeg er en tynd hinde i øret, der vibrerer af lyd.|Trommehinden|Nethinden|Pupillen|Tungen
Jeg er en tynd tråd, der sender beskeder til hjernen.|Nerven|Senen|Blodåren|Håret
Jeg er det, der måles, når du griber en lineal.|Reaktionstiden|Højden|Vægten|Farven
Jeg er små sanseceller, der sidder på tungen.|Smagsløgene|Nethinden|Tænderne|Næsen`,
hvem:`Jeg er sansen, der gør, at du kan se billeder.|Synet|Hørelsen|Smagssansen|Følesansen
Jeg er sansen, der bruger næsen og dufte.|Lugtesansen|Synet|Hørelsen|Smagssansen
Jeg er en rystelse, der kan høres som lyd.|Vibrationen|Dvalen|Pupillen|Nerven
Jeg er det lag bag i øjet, der opfanger billedet.|Nethinden|Pupillen|Trommehinden|Tungen`,
sf:`Pupillen bliver stor i mørke.|S|Så kommer der mere lys ind.
Trommehinden sidder i øjet.|F|Den sidder i øret.
Nerver sender beskeder til hjernen.|S|Alle sanser bruger nerver.
En lang reaktionstid betyder, at man reagerer hurtigt.|F|Så reagerer man langsomt.
Nethinden opfanger billedet i øjet.|S|Den sender det videre.
Lyd er vibrationer i luften.|S|De rammer trommehinden.
Smagsløg sidder på hænderne.|F|De sidder på tungen.
Tunge og næse arbejder sammen om smag.|S|Smag og lugt hænger tæt sammen.`,
af:{tit:'Reaktionstid: hvor langt faldt linealen (cm)',k0:'Barn',k1:'Cm',lab:['Ali','Bea','Carl','Dina','Emil','Frida'],pre:'',nosum:1,ting:'cm',lo:6,hi:30,e:'📏',mx:'Hvem lod linealen falde længst?',mn:'Hvem greb hurtigst? Hos det barn faldt linealen kortest.',all:'for alle børnene',kp:['For','børn'],V:l=>`Hvor mange cm faldt linealen for ${l}?`,D:(a,b)=>`Hvor mange cm længere faldt linealen for ${a} end for ${b}?`,R:'Hvor mange cm er der mellem det længste og det korteste fald?',kq:K=>`Hvor mange børn lod linealen falde mere end ${K} cm?`,pic:{s:[2,4],lo:[2,2],hi:[9,7]}}}});
/* ===== Del 6: Stoffer og materialer ===== */
SK[6]={p:'Vælg tre ting i dit hjem. Skriv, hvad de er lavet af, og hvorfor det materiale passer til tingen. Skriv også om vand som fast stof, væske og luftart.',b:['Jeg har skrevet tre ting og deres materialer.','Jeg har skrevet, hvorfor et materiale passer til tingen.'],a:['Jeg har forklaret, hvad der sker med vand, når det smelter eller fordamper.','Jeg har brugt mindst tre fagord fra delen.']};
DEL(6,{sk:'nstof',ids:['n3_ma'],
t:['Opdag: Materialer og deres egenskaber','Lær fagordene: Stoffer','Øv dig: Flyder eller synker?','Sortér: Hvad er det lavet af?','Undersøg som en forsker: Flyd og synk','Aflæs: Materialer i klassen','Hav det sjovt: Materialer','Skriv selv: Tingene i mit hjem'],
tA:['Opdag: Partikler og tilstandsformer','Lær fagordene: Tilstandsændringer','Øv dig: Smelte, fryse og fordampe','Sortér: Fast, flydende eller luftart?','Undersøg som en forsker: Is og salt','Aflæs: Isen smelter','Hav det sjovt: Stoffer','Skriv selv: Vandets former'],
B:{th:'Tænk på materialernes egenskaber og på stoffernes former.',sh:'Tænk på, hvad tingen bruges til, og hvordan den føles.',sfh:'Tænk på materialer, flyd og synk og vandets former.',
tx:[['Alle ting er lavet af materialer. Metal er hårdt og leder varme. Træ er hårdt og kan saves. Plast er let, og den kan formes. Glas er hårdt og gennemsigtigt, men det kan gå i stykker. Gummi kan strækkes og springer tilbage. Stof er blødt og bøjeligt. Man vælger materiale efter, hvad tingen skal bruges til.',`Hvilket materiale kan man se igennem?|Glas|Træ|Metal|Gummi|Find ordet gennemsigtigt.
Hvilket materiale kan strækkes?|Gummi|Metal|Glas|Træ|Find sætningen om at springe tilbage.
Hvorfor laver man gryder af metal?|Metal leder varme|Metal er blødt|Metal kan strækkes|Metal er gennemsigtigt|Læs sætningen om metal.
Hvad vælger man materiale efter?|Hvad tingen skal bruges til|Hvad der er pænest at se på|Hvad der er tungest at løfte|Tilfældigt, hvad man lige har|Læs sidste sætning.`],
['Når du lægger en ting i vand, kan den flyde eller synke. En træklods flyder, og en sten synker. En ting flyder, hvis den er let i forhold til sin størrelse. Skibe af stål flyder, fordi de er hule og fyldt med luft. Et lille søm af jern synker, men et stort skib flyder.',`Hvad flyder i vand?|Træklodsen|Stenen|Sømmet|Mønten|Læs anden sætning.
Hvorfor flyder et stålskib?|Det er hult og fyldt med luft|Det er lavet af træ og let|Det er lille og let at løfte|Det er tungt som en stor sten|Læs næstsidste sætning.
Hvad sker der med en sten i vand?|Den synker|Den flyder|Den smelter|Den bliver til damp|Læs anden sætning.
Hvad er sandt om et søm af jern?|Det synker|Det flyder altid|Det smelter|Det bliver stort|Læs sidste sætning.`],
['Stof findes i tre former: fast, flydende og luftart. En isterning er fast. Vand er flydende. Vanddamp er en luftart. Når is bliver varm, smelter den til vand. Når vand bliver meget koldt, fryser det til is. Når vand koger, bliver det til damp. Damp bliver til vanddråber, når den møder noget koldt.',`Hvilken form har en isterning?|Fast|Flydende|Luftart|Ingen|Læs anden sætning.
Hvad sker der, når is bliver varm?|Den smelter|Den fryser|Den vokser|Den bliver sort|Læs sætningen om varm is.
Hvad er vanddamp?|En luftart|En væske|Et fast stof|En sten|Læs sætningen om damp.
Hvad sker der, når damp møder noget koldt?|Den bliver til vanddråber|Den bliver til sne og falder|Den bliver til sten og synker|Den bliver sort og lugter|Læs sidste sætning.`]],
ord:`materiale|det, en ting er lavet af|Træ er et godt ___ til et bord.|fast stof
egenskab|noget, der kendetegner et materiale, fx hård eller blød|At være hård er en ___ ved metal.
gennemsigtig|man kan se igennem den|En vinduesrude er ___.|materiale,bøjelig
bøjelig|kan bøjes uden at gå i stykker|En gummislange er ___ og kan rulles sammen.|materiale,gennemsigtig
flyde|blive oppe på overfladen af vand|En kork kan ___ på vandet.
synke|falde ned gennem vandet mod bunden|En sten vil ___ i vandet.
fast stof|stof, der har sin egen form|En sten er et ___.|materiale
væske|stof, der kan hældes, og som tager formen af karret|Vand er en ___.
luftart|stof, der fylder hele rummet, fx luft|Vanddamp er en ___.
smelte|blive fra fast til flydende, når det varmes|Is vil ___ i solen.|flyde`,
oev:`Hvad er en blyant ofte lavet af?|Træ|Glas|Gummi|Sten|Tænk på, hvad den holdes af.
Hvad er en vinduesrude lavet af?|Glas|Træ|Gummi|Stof
Hvad er en ballon lavet af?|Gummi|Metal|Glas|Træ
Hvad er en T-shirt lavet af?|Stof|Metal|Glas|Træ
Hvad er en nøgle lavet af?|Metal|Stof|Papir|Gummi
Hvad er en legoklods lavet af?|Plast|Metal|Træ|Glas
Hvilket materiale er bedst til en regnjakke?|Plast, der holder vandet ude|Papir, som man kan skrive på|Stof, der suger vand og bliver tungt|Sukker, der smelter i regnen|Tænk på, at den skal holde vand ude.
Hvilket materiale er bedst til en vinduesrude?|Glas|Træ|Metal|Gummi|Man skal kunne se igennem.
Du lægger en kork i en balje vand. Hvor ender den?|Oppe ved overfladen|Nede på bunden|Midt nede i vandet|Den bliver opløst i vandet|Er kork let eller tungt i forhold til sin størrelse?
Du lægger en mønt i en balje vand. Hvor ender den?|Nede på bunden|Oppe ved overfladen|Midt nede i vandet|Den bliver opløst i vandet|En mønt er af metal. Er metal let eller tungt?
Du lægger et æble i en balje vand. Hvor ender det?|Oppe ved overfladen|Nede på bunden|Midt nede i vandet|Det bliver opløst i vandet|Der er luft inde i frugten.
Hvad sker der med en isterning i solen?|Den smelter|Den fryser|Den bliver til sten|Den bliver tungere
Hvad sker der med vand i fryseren?|Det fryser til is|Det bliver til damp|Det bliver til sten|Det bliver til luft
Hvad sker der med vand, der koger i en gryde?|Det bliver til damp|Det bliver til is|Det bliver til sten|Det bliver til mælk
Hvad sker der med salt i vand, når du rører rundt?|Det opløses|Det bliver til sten|Det flyder altid|Det bliver til damp|Saltet er der stadig, men man kan ikke se det.
Hvilket materiale kan genbruges igen og igen?|Glas|Hår|Sne|Duft`,
sort:`ispinden|træ|🪵
blyanten|træ|✏️
spisepindene|træ|🥢
nøglen|metal|🔑
skeen|metal|🥄
sømmet|metal
legoklodsen|plast
tandbørsten|plast|🪥
yoghurtbægeret|plast
vinduesruden|glas|🪟
spejlet|glas
vinflasken|glas
ballonen|gummi|🎈
viskelæderet|gummi
cykeldækket|gummi
sokken|stof|🧦
T-shirten|stof|👕
viskestykket|stof`,
sp:'Hvad er <b>{x}</b> lavet af?',sv:c=>`Hvilken af disse er lavet af <b>${c}</b>?`,
fors:`Du vil undersøge, hvilke ting der flyder i en balje vand. Hvad gætter du på om en træklods?|At den flyder øverst|At den synker til bunds|At den står stille midt i vandet|At den bliver opløst i vandet|Tænk på, hvad du har set i en balje.
Du undersøger, hvilke ting der flyder i en balje vand. Hvad gør du, før du lægger tingene i vandet?|Gætte på, om de flyder eller synker|Tørre dem i solen og lægge dem væk|Male dem med farver og lak|Give dem navne og tegne dem|Gæt først, og undersøg så.
Du lægger ting i en balje vand og skriver ned, om de flyder. Hvad er det, du skriver?|Resultater|Hypoteser|Spørgsmål|Redskaber|Det er det, du ser.
En ting af plast flød, og en ting af jern sank. Hvad er konklusionen?|Materialet er med til at afgøre, om noget flyder|Alt flyder altid på vand uden undtagelse|Alt synker altid i vand uden undtagelse|Plast er tungere end jern og synker|Sammenlign de to ting.
Du lægger en tom plastikflaske med låg i vandet. Hvad sker der?|Den flyder, for den er fyldt med luft|Den synker straks som en sten|Den smelter ned til en tynd plade|Den bliver til damp med det samme|Luft er let.
Hvorfor må strøm og vand ikke komme i nærheden af hinanden?|Man kan få et farligt stød|Vandet bliver til is med det samme|Tingene kan ikke flyde mere|Vandet får en anden farve|Vand kan lede strømmen hen til dig.
Du undersøger, om træ, plast og metal flyder i vand. Hvad skal være ens?|Vandmængden og tingenes størrelse|Materialet, som tingene er lavet af|Om tingene flyder eller synker|Farverne på tingene i baljen|Tænk på, hvad der ikke må ændres.
Du får et resultat, du ikke havde gættet. Hvad gør du?|Skriver det ned og undrer dig|Retter det til dit gæt|Smider det ud|Lader som om, det aldrig skete|Overraskelser kan være spændende.`,
gaade:`Jeg er hård og gennemsigtig. Man kan se igennem mig, men jeg kan gå i stykker.|Glas|Træ|Metal|Gummi
Jeg er let og kan formes. Meget legetøj og mange flasker er lavet af mig.|Plast|Sten|Glas|Metal
Jeg kan strækkes og springe tilbage. Ballonen er lavet af mig.|Gummi|Metal|Træ|Glas
Jeg er hård og leder varme. Gryder og nøgler er lavet af mig.|Metal|Papir|Stof|Gummi
Jeg er blød og bøjelig. Tøjet er ofte lavet af mig.|Stof|Metal|Glas|Sten
Jeg er fast, men bliver til vand, når jeg bliver varm.|Isen|Stenen|Sandet|Træet`,
hvem:`Jeg kommer fra træer. Du kan tegne på mig.|Papir|Glas|Metal|Gummi
Jeg er et stof, der kan hældes og tager formen af karret.|Væsken|Stenen|Metallet|Papiret
Jeg er en luftart. Jeg stiger op fra gryden, når den koger.|Vanddampen|Isen|Saltet|Olien
Jeg er den form, en isterning har.|Fast|Flydende|Luftart|Damp`,
sf:`Metal er gennemsigtigt.|F|Man kan ikke se igennem metal. Glas er gennemsigtigt.
Træ kan flyde på vand.|S|Det er let i forhold til sin størrelse.
En sten flyder på vand.|F|En sten synker.
Is er et fast stof.|S|Isen har sin egen form.
Vand er en luftart.|F|Vand er flydende. Vanddamp er en luftart.
Et stålskib kan flyde, fordi det er hult.|S|Det er fyldt med luft.
Gummi kan strækkes.|S|Det springer tilbage.
Damp kan blive til vanddråber, når den møder noget koldt.|S|Det ser du på spejlet i et varmt badeværelse.`,
af:{tit:'Ting i klassen fordelt på materiale',k0:'Materiale',k1:'Antal ting',lab:['træ','metal','plast','glas','papir','stof'],pre:'',ting:'ting',lo:2,hi:20,e:'🧱',mx:'Hvilket materiale var der flest ting af?',mn:'Hvilket materiale var der færrest ting af?',all:'i alt',kp:['Af','materialer'],V:l=>`Hvor mange ting var lavet af ${l}?`,D:(a,b)=>`Hvor mange flere ting var lavet af ${a} end af ${b}?`,S2:(a,b)=>`Hvor mange ting var lavet af ${a} og ${b} tilsammen?`,T:'Hvor mange ting var der i alt?',kq:K=>`Af hvor mange materialer var der mere end ${K} ting?`}},
A:{th:'Tænk på partikler og på, hvad varme gør ved stoffer.',sh:'Tænk på, om stoffet har egen form, kan hældes eller fylder hele rummet.',sfh:'Tænk på partikler, smeltning, fordampning og opløsning.',
tx:[['Alt stof er lavet af helt små dele, som man kalder partikler. I et fast stof sidder partiklerne tæt og holder fast i hinanden. De kan kun vibrere på stedet. I en væske kan partiklerne glide forbi hinanden, så væsken kan hældes. I en luftart er partiklerne langt fra hinanden og bevæger sig frit. Derfor fylder luft hele rummet. Varme får partiklerne til at bevæge sig hurtigere.',`Hvad er alt stof lavet af?|Helt små partikler|Kun luft og ingenting andet|Kun vand i forskellige former|Små lysglimt fra solen|Læs første sætning.
Hvordan sidder partiklerne i et fast stof?|Tæt og holder fast i hinanden|Langt fra hinanden|De glider frit forbi hinanden|De er der ikke|Læs anden sætning.
Hvorfor kan man hælde en væske?|Partiklerne kan glide forbi hinanden|Partiklerne sidder helt fast i hinanden|Partiklerne forsvinder, når man hælder|Væsken er så let som luft|Læs om væske.
Hvad gør varme ved partiklerne?|De bevæger sig hurtigere|De sidder helt stille og roligt|De bliver større og tungere|De forsvinder helt og aldeles|Læs den sidste sætning.`],
['Når et fast stof bliver varmt nok, smelter det til en væske. Når en væske bliver kold nok, størkner den. Når en væske bliver varm, fordamper den til en luftart. Når en luftart bliver afkølet, kondenserer den til væske. Is smelter ved 0 grader, og vand koger ved 100 grader. Salt kan opløses i vand. Saltet ser ud til at forsvinde, men det er der stadig. Hvis vandet fordamper, bliver saltet tilbage.',`Hvad kalder man det, når en væske bliver til luftart?|Fordampning|Størkning|Smeltning|Kondensering|Læs tredje sætning.
Ved hvilken temperatur smelter is?|0 grader|50 grader|100 grader|20 grader|Læs sætningen om is.
Hvad sker der med saltet, når det opløses i vand?|Det er der stadig, men man kan ikke se det|Det bliver til vand, og saltet er væk|Det forsvinder helt, når man rører rundt|Det bliver til sukker, når vandet er lunkent|Læs sætningen om salt.
Hvad bliver tilbage, når havvand fordamper?|Salt|Ingenting|Sukker|Sand|Læs sidste sætning.`]],
ord:`partikel|helt lille del, som alt stof er lavet af|En ___ er så lille, at du ikke kan se den.
tilstandsform|om et stof er fast, flydende eller luftart|Fast er én ___, og flydende er en anden.
smelte|gå fra fast til flydende ved varme|Smør vil ___ på en varm pande.|fordampe
størkne|gå fra flydende til fast ved kulde|Vand vil ___ til is i fryseren.
fordampe|gå fra flydende til luftart ved varme|Vandpytten vil ___ i solen.|smelte
kondensere|gå fra luftart til flydende ved afkøling|Dampen vil ___ på det kolde spejl.
smeltepunkt|den temperatur, hvor et fast stof smelter|Vands ___ er 0 grader.
kogepunkt|den temperatur, hvor en væske koger og bliver til damp|Vands ___ er 100 grader.
opløse|blande et stof så fint i en væske, at man ikke kan se det|Du kan ___ sukker i varm te.|smelte`,
oev:`Hvad sker der med partiklerne, når is smelter?|De begynder at glide forbi hinanden|De sidder helt stille og tæt på hinanden|De bliver til sne og falder ned|De bliver større og tungere end før|Tænk på forskellen på fast stof og væske.
Hvorfor fylder en luftart hele rummet?|Partiklerne bevæger sig frit og langt fra hinanden|Partiklerne sidder fast og tæt, men fylder meget|Partiklerne er store og fylder hele rummet ud|Der er ingen partikler i luft, kun tomrum|Tænk på, hvor tæt partiklerne sidder.
Hvad kalder man det, når en væske bliver til fast stof?|Størkning|Smeltning|Fordampning|Opløsning
Hvad kalder man det, når damp bliver til dråber på et koldt spejl?|Kondensering|Fordampning|Smeltning|Størkning|Dampen afkøles.
Hvorfor bliver sukker usynligt i varm te?|Det er opløst|Det er smeltet til sten|Det er forsvundet fra verden|Det er blevet til luft|Det er der stadig, men i meget små dele.
Hvad kan man gøre for at få salt tilbage fra saltvand?|Lade vandet fordampe|Fryse vandet i fryseren|Røre rundt med en ske|Tilføje en masse mere vand|Hvad bliver tilbage, når vandet er væk?
Hvorfor tørrer vasketøjet, når det hænger ude?|Vandet fordamper|Vandet fryser|Vandet bliver til tøj|Vandet bliver tungere|Vand bliver til luftart.
Hvad sker der med et stearinlys, når det brænder?|Stearinen smelter og fordamper|Stearinen bliver til jern og sten|Stearinen bliver til sne og is|Intet sker, lyset forbliver ens|Varmen ændrer stoffet.
Hvilken tilstand har olie ved stuetemperatur?|Flydende|Fast form|Luftart|Damp
Hvilken tilstand har helium i en ballon?|Luftart|Fast|Flydende|Is
Hvad sker der med vand ved 0 grader?|Det kan fryse til is|Det koger og bliver til damp|Det bliver til luft med det samme|Det bliver til olie
Hvad sker der med vand ved 100 grader?|Det koger og bliver til damp|Det fryser og bliver hårdt som is|Det bliver til sne og falder ned|Det bliver til sten i bunden|Tænk på en gryde.`,
sort:`stenen|fast|🪨
jernsømmet|fast
træet|fast
vandet|flydende|💧
mælken|flydende|🥛
olien|flydende
luften|luftart
vanddampen|luftart
ilten|luftart
kuldioxiden|luftart`,
sp:'I hvilken tilstand er <b>{x}</b> ved stuetemperatur?',sv:{fast:'Hvilken af disse er <b>fast</b> ved stuetemperatur?',flydende:'Hvilken af disse er <b>flydende</b> ved stuetemperatur?',luftart:'Hvilken af disse er en <b>luftart</b> ved stuetemperatur?'},
fors:`Du vil undersøge, om en isterning smelter hurtigere på metal eller træ. Hvad ændrer du?|Underlaget|Isterningens størrelse|Rummets temperatur|Hvem der kigger|Kun én ting ændres.
Du undersøger, om en isterning smelter hurtigst på metal eller træ. Hvad skal være ens?|Isterningernes størrelse og temperaturen i rummet|Underlaget, som isterningerne ligger på|Hvilken isterning der smelter først|Farven på bordet og på tallerkenen|Alt andet end underlaget skal være ens.
Du måler, hvor lang tid det tager, før en isterning er helt smeltet. Hvad bruger du?|Et stopur|En lineal|En vægt|Et termometer|Hvad måler tid?
Isterningen smeltede på 4 minutter på metal og 9 minutter på træ. Hvad er konklusionen?|Isen smeltede hurtigst på metal|Isen smeltede hurtigst på træ|Isen smeltede lige hurtigt overalt|Isen smeltede slet ikke på noget|Sammenlign 4 og 9.
En isterning smelter hurtigere på metal end på træ. Hvordan kan man forklare det?|Varmen fra rummet flytter sig hurtigere ind i isen via metallet|Metal er altid koldere end træ, så det sparer isen for varme|Isen bliver slidt af metallets ru overflade, så den smelter|Træ er tungt og presser isen sammen, så den smelter hurtigere|Tænk på, hvad der leder varme bedst.
Du lader en voksen tage varmt vand til at opløse salt. Hvorfor?|Så ingen forbrænder sig|Så vandet bliver koldt|Så saltet kan fryse|Så det går hurtigere at drikke|Sikkerhed med varmt vand.
Du opløser salt i koldt og i lunkent vand og måler tiden, til alt saltet er opløst. Hvad ændrer du?|Vandets temperatur|Saltets mængde i skålene|Skålens størrelse og form|Hvem der rører rundt|Kun én ting ændres.
Du måler, hvor hurtigt salt bliver opløst i vand, og gør det tre gange. Hvorfor?|For at se, om resultatet går igen|For at få mere salt at bruge|For at slippe for at skrive meget|Så vandet kan nå at fordampe helt|Tænk på tilfældigheder.`,
gaade:`Jeg er fast ved 0 grader og flydende ved 10 grader. Hvad er jeg?|Vand|Sten|Træ|Jern
Jeg er det, der sker, når en væske bliver til luftart ved varme.|Fordampning|Størkning|Smeltning|Opløsning
Jeg er det, der sker, når salt forsvinder i vand, men stadig er der.|Opløsning|Fordampning|Størkning|Smeltning
Jeg er de små dele, alt stof er lavet af.|Partiklerne|Planterne|Planeterne|Pillerne
Jeg er en luftart, som du ikke kan se, og som dine lunger bruger.|Ilten|Isen|Stenen|Olien`,
hvem:`Jeg sker, når vand fryser til is.|Størkning|Smeltning|Fordampning|Kondensering
Jeg sker, når damp bliver til dråber på et koldt vindue.|Kondensering|Smeltning|Størkning|Opløsning
Jeg er 0 grader. Jeg er den temperatur, hvor is bliver til vand.|Smeltepunktet|Kogepunktet|Stuetemperaturen|Fordampningen
Jeg er 100 grader. Jeg er den temperatur, hvor vand bobler og bliver til damp.|Kogepunktet|Smeltepunktet|Stuetemperaturen|Størkningen`,
sf:`I et fast stof glider partiklerne frit rundt.|F|De sidder tæt og kan kun vibrere.
En luftart fylder hele rummet.|S|Partiklerne bevæger sig frit.
Is smelter ved 0 grader.|S|Det er smeltepunktet for is.
Når salt opløses i vand, forsvinder det for altid.|F|Det er der stadig.
Fordampning er, når en væske bliver til luftart.|S|Det sker ved varme.
Damp bliver til is, når den kondenserer.|F|Den bliver til væske.
Varme får partiklerne til at bevæge sig hurtigere.|S|Det er derfor, is smelter.
Vand koger ved 50 grader.|F|Vand koger ved 100 grader.`,
af:{tit:'Hvor mange minutter tog det at smelte isterningen?',k0:'Hvor',k1:'Minutter',mix:1,nosum:1,gen:n=>[rnd(3,7),rnd(12,18),rnd(11,17),rnd(8,11),rnd(4,9),rnd(19,24)].slice(0,n),lab:['på metal','på træ','på plast','på sten','i solen','i skyggen'],pre:'',ting:'minutter',lo:3,hi:24,e:'🧊',mx:'Hvor smeltede isterningen langsomst?',mn:'Hvor smeltede isterningen hurtigst?',all:'ved alle forsøg',kp:['Ved','forsøg'],V:l=>`Hvor mange minutter tog det at smelte isterningen ${l}?`,D:(a,b)=>`Hvor mange minutter længere tog det ${a} end ${b}?`,R:'Hvor mange minutter er der mellem den langsomste og den hurtigste?',kq:K=>`Ved hvor mange forsøg tog det mere end ${K} minutter?`,pic:{s:[3,3],lo:[1,1],hi:[7,7]}}}});
/* ===== Del 7: Vand og varme ===== */
SK[7]={p:'Fortæl om vandets rejse fra havet til skyen og tilbage igen. Skriv også om en ting, der er varm, og en ting, der holder på varmen.',b:['Jeg har skrevet, hvad der sker, når vand fordamper og bliver til regn.','Jeg har skrevet om en varm ting eller en varmekilde.'],a:['Jeg har forklaret, hvorfor en isolator holder på varmen.','Jeg har brugt mindst tre fagord fra delen.']};
DEL(7,{sk:'nstof',ids:['n3_vk'],
t:['Opdag: Vandets kredsløb','Lær fagordene: Vand og vejr','Øv dig: Vejret og vandet','Sortér: Hvor er vandet?','Undersøg som en forsker: Regn i en pose','Aflæs: Regn i millimeter','Hav det sjovt: Vand','Skriv selv: Vandets rejse'],
tA:['Opdag: Varme og temperatur','Lær fagordene: Varme','Øv dig: Ledere og isolatorer','Sortér: Kilde, leder eller isolator?','Undersøg som en forsker: Hvilket materiale isolerer bedst?','Aflæs: Vand, der køler af','Hav det sjovt: Varme','Skriv selv: At holde på varmen'],
B:{th:'Tænk på vandets rejse og på vejret.',sh:'Tænk på, hvor vandet er i sin rejse rundt i naturen.',sfh:'Tænk på vandets kredsløb og vejret.',
tx:[['Vandet i naturen går i ring. Solen varmer havet, og vandet fordamper op i luften som damp. Højt oppe er det koldt, så dampen bliver til små vanddråber og danner skyer. Når dråberne bliver store og tunge, falder de som regn. Om vinteren kan det blive til sne. Regnen løber ned i åer og søer og tilbage til havet. Så starter kredsløbet forfra.',`Hvad får vandet til at fordampe?|Solens varme|Månen|Kulden|Vinden alene|Læs anden sætning.
Hvad dannes højt oppe, når dampen bliver kold?|Skyer|Sten|Is i havet|Jord|Læs tredje sætning.
Hvad sker der, når dråberne bliver tunge?|De falder som regn|De bliver til damp|De flyver højere op|De fryser i havet|Læs fjerde sætning.
Hvor løber regnen hen?|Til åer, søer og havet|Op i skyerne igen med det samme|Ind i solen og forsvinder der|Ned i en vulkan og forsvinder|Læs næstsidste sætning.`],
['Vejret er, hvordan det er udenfor lige nu. Det kan være solskin, regn, sne, tåge eller blæst. Vejret måles med termometer, regnmåler og vindmåler. Et termometer måler temperaturen i grader Celsius. Vand fryser ved 0 grader. Meteorologer bruger måleinstrumenter og satellitter til at lave en vejrudsigt, der siger, hvordan vejret bliver.',`Hvad måler et termometer?|Temperaturen|Regnen|Vinden|Tiden|Læs fjerde sætning.
Ved hvor mange grader fryser vand?|0 grader|10 grader|50 grader|100 grader|Læs femte sætning.
Hvad er en vejrudsigt?|En forudsigelse af, hvordan vejret bliver|Et billede af skyer og sol|En måling af tid og dage|En tegning af sne og is, som man selv har lavet|Læs sidste sætning.
Hvad måler en regnmåler?|Hvor meget det har regnet|Hvor varmt det er|Hvor hurtigt vinden blæser|Hvor tungt vandet er|Tænk på navnet.`],
['Vi bruger vand hver dag. Vi drikker det, vasker os, laver mad og skyller ud. I Danmark kommer drikkevandet fra grundvandet, som ligger langt nede i jorden. Vandværket pumper vandet op og sender det til husene i rør. Vi kan spare på vand ved at tage korte brusebade, lukke for hanen, mens vi børster tænder, og kun køre opvaskemaskinen, når den er fuld.',`Hvor kommer vores drikkevand fra?|Fra grundvandet|Fra stjernerne|Fra havet|Fra skyerne direkte|Læs sætningen om drikkevand.
Hvem pumper vandet op og sender det til husene?|Vandværket|Bageren|Skolen|Biblioteket|Læs sætningen om rør.
Hvordan kan du spare på vand?|Lukke for hanen, mens du børster tænder|Lade vandet løbe hele dagen lang|Tage tre bade hver eneste dag|Vande græsset midt om natten|Læs sidste sætning.
Hvad er grundvand?|Vand langt nede i jorden|Vand oppe i skyerne på himlen|Vand i havet nede ved stranden|Vand i fryseren som is|Læs tredje sætning.`]],
ord:`kredsløb|vej, der går i ring, så noget kommer tilbage til start|Vandets ___ går fra hav til sky til regn.
fordampe|blive fra vand til damp ved varme|Vandet vil ___ i solen.
vanddamp|vand, der er blevet til luftart|Når vand koger, bliver det til ___.
sky|samling af små vanddråber højt oppe|Regnen falder ned fra en ___.
nedbør|regn, sne og hagl, der falder ned|Regn og sne kaldes ___.
grundvand|vand langt nede i jorden|Drikkevandet kommer fra ___.|vandværk
vandværk|sted, der pumper rent vand op og sender det til husene|Et ___ sender drikkevand til husene.
temperatur|hvor varmt eller koldt noget er|I dag er der en ___ på 12 grader.
termometer|redskab, der måler temperatur|Man bruger et ___ til at måle, hvor varmt det er.
vejrudsigt|forudsigelse af, hvordan vejret bliver|Jeg ser en ___ i fjernsynet, så jeg ved, om det regner i morgen.|sky`,
oev:`Hvad får vandet i havet til at fordampe?|Solens varme|Månen|Kulden|Sneen|Tænk på, hvad der varmer havet.
Hvad er en sky lavet af?|Små vanddråber|Sne og sten|Luft og sand|Røg|Tænk på, hvad damp bliver til, når det bliver koldt.
Hvad kaldes det, når regn og sne falder ned?|Nedbør|Fordampning|Kondensering|Frost
Hvor kommer sneen fra?|Fra skyer, når det er koldt|Fra havet|Fra jorden|Fra månen
Hvad sker der med en vandpyt i solskin?|Vandet fordamper|Vandet fryser|Vandet bliver til sne|Vandet bliver til mælk
Hvorfor tørrer tøj på snoren?|Vandet fordamper|Vandet fryser|Vandet løber ud af tøjet af sig selv|Tøjet bliver til sne|Tænk på vandets rejse.
Hvilket tal viser frysepunktet for vand?|0 grader|10 grader|50 grader|100 grader
Hvad bruger man til at måle, hvor meget vand der er faldet fra skyerne?|En regnmåler|Et termometer|En vindpose|Et stopur
Hvad bruger man til at se, hvilken vej vinden blæser?|En vindpose|En regnmåler|Et termometer|En vægt
Hvilket tøj skal du have på, når det regner?|Regntøj og gummistøvler|Badetøj og badesko|Solbriller og solhat|Skøjter og hjelm|Hvad holder dig tør?
Hvad er tåge?|Meget lave skyer tæt ved jorden|Sne på jorden|En flod|En slags is
Hvad sker der med regnen, når den falder på jorden?|Noget løber væk og noget siver ned|Alt bliver til damp med det samme|Alt bliver til sne|Det bliver til sten
Hvorfor må man ikke spilde drikkevand?|Det er en dyrebar ressource|Det er giftigt for planter og dyr|Det er for varmt til at spilde|Det kan slet ikke bruges til noget
Hvornår kan man nemt spare på vandet?|Når man børster tænder|Når man sover|Når man leger med bold|Når man leder efter sine sko|Luk for hanen.
Hvad bruger vi vand til derhjemme?|At drikke, vaske og lave mad|Kun til planter i haven og i stuen|Kun til at lege med i baljen|Kun til at fryse til isterninger
Hvor ligger grundvandet?|Langt nede i jorden|Oppe i skyerne|I et glas|I bjergene hele tiden`,
sort:`skyen|i luften|☁️
vanddampen|i luften
tågen|i luften|🌫️
regnen|på vej ned|🌧️
snefaldet|på vej ned|❄️
haglbygen|på vej ned
åen|på jorden
søen|på jorden
havet|på jorden|🌊
grundvandet|i jorden
vandet ved planternes rødder|i jorden
brønden|i jorden`,
sp:'Hvor er <b>{x}</b> i vandets kredsløb?',sv:{'i luften':'Hvilken af disse svæver i luften?','på vej ned':'Hvilken af disse er på vej ned fra skyen?','på jorden':'Hvilken af disse ligger oven på jorden?','i jorden':'Hvilken af disse er nede i jorden?'},
fors:`Du hælder lidt vand i en gennemsigtig pose og hænger den i et solrigt vindue. En voksen hjælper. Hvad tror du, der sker?|Der kommer dråber på indersiden af posen|Posen smelter helt og bliver væk|Vandet bliver til sten i bunden|Posen bliver til is og bliver hård|Tænk på fordampning og kondensering.
Hvad kalder man dit gæt, før du ser efter?|En hypotese|Et resultat|En konklusion|Et spørgsmål|Gættet kommer først.
En pose med lidt vand hænger i vinduet. Du kigger hver time og skriver, hvad du ser. Hvad er det, du skriver?|Resultater|Hypoteser|Gæt|Redskaber|Det er det, du ser.
En lukket pose med lidt vand hang i solen. Der kom dråber på posens inderside. Hvad er konklusionen?|Vandet fordampede og blev til dråber igen|Posen lækkede og vandet løb ud|Solen blev til vand i posen|Vandet forsvandt og kom aldrig tilbage|Passer til vandets kredsløb.
Du vil se vandets kredsløb i en lukket pose med lidt vand. Hvorfor hænger du posen i solen?|Solens varme får vandet til at fordampe|Solen giver posen en flot farve|Solen gør posen koldere end før|Solen gør vandet tungere at bære|Tænk på, hvad varme gør ved vand.
Du vil måle, hvor meget det regner, med en regnmåler. Hvad skal du skrive ned?|Millimeter regn og dagen|Kun navnet på den, der målte|Kun vejret, som det var i går|Intet, for det kan man huske|Tal og dag.
Hvorfor stiller du regnmåleren udenfor, hvor der ikke er træer?|Træer kan skærme for regnen|Træer er farlige for regnmåleren|Regnen falder kun på græs og sand|Træer er varme og tørrer regnen|Tænk på, hvad der falder af bladene.
Du har målt regn i 7 dage og skriver tallene i en tabel. Hvad kan du bagefter?|Se hvilken dag der regnede mest|Gætte på regnen i næste uge uden at se tabellen|Slette den|Tegne solen|En tabel viser mønstre.`,
gaade:`Jeg er små dråber højt oppe på himlen. Jeg kan blive til regn.|Skyen|Sneen|Stenen|Jorden
Jeg er vand, der falder ned fra himlen.|Regnen|Skyen|Solen|Månen
Jeg ligger langt nede i jorden og bliver pumpet op, så vi kan drikke mig.|Grundvandet|Sneen|Skyen|Haglen
Jeg er et redskab, der måler, hvor varmt det er.|Termometeret|Linealen|Vægten|Stopuret
Jeg er hvid og kold og falder om vinteren.|Sneen|Regnen|Tågen|Dampen`,
hvem:`Jeg er det, der sker, når en vandpyt tørrer ud i solen.|Fordampning|Frost|Størkning|Nedbør
Jeg er vandets rejse rundt i naturen.|Kredsløbet|Vejrudsigten|Frostpunktet|Skyen
Jeg er stedet, hvor drikkevand sendes ud til husene.|Vandværket|Brandstationen|Skolen|Biblioteket
Jeg er en forudsigelse af vejret.|Vejrudsigten|Regnmåleren|Skyen|Kredsløbet`,
sf:`Vandet i naturen går i kredsløb.|S|Det starter og slutter samme sted.
Skyer er lavet af sne.|F|Skyer er lavet af små vanddråber.
Solen får vandet til at fordampe.|S|Varmen gør vand til damp.
I Danmark kommer drikkevandet fra grundvandet.|S|Det pumpes op af vandværket.
Regn falder fra jorden og op til skyerne.|F|Regn falder ned fra skyerne.
Man måler regn i grader.|F|Man måler regn i millimeter.
Et termometer måler temperaturen.|S|Den måles i grader Celsius.
Vand fryser ved 100 grader.|F|Vand fryser ved 0 grader.`,
af:{tit:'Regn i millimeter hver dag',k0:'Dag',k1:'Regn (mm)',lab:['mandag','tirsdag','onsdag','torsdag','fredag','lørdag'],f:l=>'om '+l+'en',ting:'mm regn',lo:1,hi:15,e:'🌧️',mx:'På hvilken dag regnede det mest?',mn:'På hvilken dag regnede det mindst?',all:'på alle dagene',kp:['På','dage'],pic:{s:[2,3],lo:[1,1],hi:[7,7]}}},
A:{th:'Tænk på, hvordan varme flytter sig, og hvad der leder eller isolerer.',sh:'Giver tingen selv varme? Eller lader den varmen gå let igennem, eller holder den varmen tilbage?',sfh:'Tænk på varmekilder, ledere og isolatorer.',
tx:[['Varme er energi, der flytter sig fra noget varmt til noget koldt. Varmekilder er fx Solen, ild og en varmeovn. Temperaturen måler man med et termometer i grader Celsius. Når du rører ved en varm kop, flytter varmen sig fra koppen til din hånd. Nogle materialer leder varme godt. De hedder ledere. Metal er en god varmeleder. Andre materialer leder varmen dårligt. De hedder isolatorer. Træ, plast og uld er isolatorer. Derfor har gryder ofte håndtag af træ eller plast.',`Hvilken vej flytter varme sig?|Fra noget varmt til noget koldt|Fra noget koldt til noget varmt|Ingen vej|Kun opad|Læs første sætning.
Hvad kaldes materialer, der leder varme godt?|Ledere|Isolatorer|Kilder|Dråber|Læs om metal.
Hvorfor har gryder ofte håndtag af træ eller plast?|De er isolatorer og bliver ikke så varme|De er pæne at kigge på og lette|De er tunge og stærke nok til gryden|De leder varme godt og bliver varme|Læs de to sidste sætninger.
Hvad måler et termometer?|Temperaturen|Lysmængden i rummet|Tiden på dagen|Vægten af vandet|Find sætningen om grader.`],
['Uld og dun holder på varmen, fordi de indeholder meget luft, som er en dårlig varmeleder. En termokande holder drikken varm, fordi der er tomrum mellem to lag. Hvis man vil undersøge, hvilket materiale der isolerer bedst, kan man pakke varmt vand i forskellige materialer og måle temperaturen hvert 5. minut. Alt andet skal være ens, så det er en fair test. Jo langsommere temperaturen falder, jo bedre isolerer materialet.',`Hvorfor holder uld på varmen?|Der er meget luft i den, og luft leder varme dårligt|Uld er tung og holder varmen nede i huden|Uld leder varme meget godt, så den holder på varmen hele natten|Uld er varm i sig selv, ligesom en varmeovn|Læs første sætning.
Hvad måler man hvert 5. minut?|Temperaturen|Vægten af vandet|Farven på vandet|Lydens styrke|Læs sætningen om at måle.
Hvad betyder det, at temperaturen falder langsomt?|Materialet isolerer godt|Materialet leder varme godt|Der er ingen varme|Vandet er væk|Læs sidste sætning.
Hvad skal være ens i en fair test?|Vandmængden og starttemperaturen|Materialerne, som er det, man ændrer|Hvem der vinder|Resultaterne i tabellen|Læs om fair test.`]],
ord:`varmekilde|noget, der giver varme, fx Solen eller en varmeovn|Solen er en ___.
varmeenergi|energi, der flytter sig fra varmt til koldt|Den varme kaffe giver ___ til den kolde kop.|temperatur
temperatur|mål for, hvor varmt eller koldt noget er|Kaffens ___ er 80 grader.
termometer|redskab, der måler temperatur|Du kan måle vandets temperatur med et ___.
leder|materiale, der lader varme eller strøm gå let igennem|Metal er en god ___ af varme.
isolator|materiale, der holder varmen tilbage|Uld er en god ___.|varmekilde
isolere|holde på varmen, så den ikke slipper ud|Tykt tøj kan ___ kroppen mod kulden.
fordampe|gå fra væske til luftart ved varme|Vandet kan ___ fra en varm kop.
nedbør|regn, sne og hagl, der falder ned|Når dråberne i skyen bliver tunge, falder de som ___.`,
oev:`Hvad er en varmekilde?|Solen|En isterning|Et termometer|En skygge|Tænk på, hvad der giver varme.
Hvorfor føles metal koldere end træ, selv om de har samme temperatur?|Metal leder varmen hurtigere væk fra din hånd|Metal er altid koldere end træ, også i varme rum|Træ er altid varmere end metal, uanset temperaturen|Metal er tungere, så det føles koldere|Tænk på, hvad der leder varme bedst.
Hvad er en god isolator?|Uld|Kobber|Aluminium|Jern|Tænk på en uldhue.
Hvorfor har man dun i dynen?|Dun indeholder luft, som holder på varmen|Dun er så bløde og lækre, at man glemmer kulden|Dun er hvide og pæne i sengen|Dun er lette at vaske i maskinen|Luft leder varme dårligt.
Hvad sker der med varmen, når en kop med varm te står i et koldt rum?|Varmen flytter sig til rummet|Koppen bliver varmere og varmere|Teen bliver til is i koppen|Varmen forsvinder helt fra verden|Varme flytter sig fra varmt til koldt.
Hvad skal du bruge for at måle temperaturen?|Et termometer|Et stopur med visere|En lineal af træ|En vægt til køkkenet
Hvad står 0 grader for?|Vands frysepunkt|Vands kogepunkt|En varm sommerdag|Menneskets temperatur
Hvad står 100 grader for?|Vands kogepunkt|Vands frysepunkt|Menneskets temperatur|En kold dag
Hvilken er den bedste leder af varme?|Kobber|Skumgummi|Plast|Træ
Hvad kan man gøre for at holde sin drik varm længst?|Hælde den i en termokande|Hælde den i en sølvkop|Hælde den i en glasskål|Lade den stå på et metalbord|Hvad holder bedst på varmen?
Hvorfor har en ovnhandske tykt stof?|Stoffet isolerer, så hånden ikke bliver brændt|Det er pænt at se på og passer til køkkenet|Det er tungt og stærkt, så gryden ikke går i stykker, hvis man taber den|Det leder varme godt, så hånden bliver varm|Tænk på isolatorer.
Hvorfor må man ikke røre ved en varm kogeplade?|Man kan brænde sig|Den er for tung|Den er for stor|Den smager dårligt|Varme kan skade huden.`,
sort:`solen|varmekilde|☀️
ilden|varmekilde|🔥
varmeovnen|varmekilde
kaminen|varmekilde
stålskeen|god varmeleder|🥄
kobbertråden|god varmeleder
aluminiumsfolien|god varmeleder
uldhuen|isolator|🧢
træskeen|isolator
plastikbægeret|isolator
skumplasten|isolator`,sv:{varmekilde:'Hvilken af disse er en varmekilde?','god varmeleder':'Hvilken af disse er en god varmeleder?',isolator:'Hvilken af disse er en isolator?'},
fors:`Du vil undersøge, hvilket materiale der isolerer bedst. Du pakker varmt vand i uld, plast og alufolie. Hvad ændrer du?|Materialet|Vandets mængde|Starttemperaturen|Glassets størrelse|Tænk på, hvad forsøget skal sammenligne.
Du undersøger, om uld, plast eller alufolie holder bedst på varmen i et glas varmt vand. Hvad skal være ens for alle glas?|Vandmængden, starttemperaturen og glassets størrelse|Materialet, som du pakker glassene ind i|Temperaturen i glassene, når forsøget er slut|Hvem der kigger på termometeret hele tiden|Alt andet end materialet skal være ens.
Du undersøger, hvilket materiale der holder bedst på varmen i et glas varmt vand. Hvad måler du hvert 5. minut?|Vandets temperatur|Glassets vægt i gram|Pakkens farve og form|Rummets lys, mens man måler|Hvad viser, om materialet holder på varmen?
Tre glas varmt vand er pakket ind. Efter 20 minutter er der 58 grader i det med uld, 45 grader i det med plast og 36 grader i det med alufolie. Hvad er konklusionen?|Uld isolerede bedst|Alufolie isolerede bedst|Plast isolerede bedst|De isolerede lige godt|Det materiale, der holdt på varmen mest, isolerer bedst.
Du undersøger, hvordan varmt vand køler af. Hvorfor skal en voksen hælde vandet op?|Så ingen forbrænder sig|Så vandet bliver koldt|Så vandet bliver mere varmt|Så der bliver mere vand|Tænk på sikkerhed.
Du måler, hvor hurtigt varmt vand køler af. Hvorfor bruger du samme termometer hver gang?|Så målingerne kan sammenlignes|Så termometeret bliver varmt nok|Så man kan spare både tid og penge|Så man kan gætte resultatet bedre|Måleredskabet skal være ens.
Du undersøger, om uld eller plast holder bedst på varmen. Hvorfor er det en god idé at lave forsøget to gange?|For at se, om resultatet går igen|For at få mere vand at arbejde med|For at få andre materialer at prøve|For at have noget at lave i timen|Én måling kan være tilfældig.
Du undersøger, om uld eller plast holder bedst på varmen. Hvad skriver du i tabellen?|Tid og temperatur for hvert materiale|Kun materialernes navne og farver|Kun dit gæt om, hvem der vinder|Kun vejret på den dag, du målte|Tabellen skal have tal.`,
gaade:`Jeg er energi, der flytter sig fra noget varmt til noget koldt.|Varme|Lys|Lyd|Kulde
Jeg er et materiale, der holder på varmen. Du kan få mig som hue.|Uld|Kobber|Aluminium|Jern
Jeg er en god varmeleder. Mange gryder er lavet af mig.|Metal|Træ|Plast|Skum
Jeg er det redskab, der måler temperaturen.|Termometeret|Linealen|Stopuret|Vægten
Jeg er det, der varmer Jorden hver dag.|Solen|Månen|Havet|Vinden`,
hvem:`Jeg er materialer, der lader varmen gå let igennem.|Ledere|Isolatorer|Kilder|Dråber
Jeg er materialer, der holder på varmen.|Isolatorer|Ledere|Kilder|Varmeovne
Jeg kan være Solen, et bål eller en radiator.|En varmekilde|En isolator|En leder|Et termometer
Jeg er enheden, temperaturen måles i.|Grader Celsius|Meter|Kilogram|Sekunder`,
sf:`Varme flytter sig fra koldt til varmt.|F|Varme flytter sig fra varmt til koldt.
Metal er en god leder af varme.|S|Derfor bruger man det i gryder.
Luft leder varme dårligt.|S|Derfor isolerer uld og dun godt.
Et termometer måler tid.|F|Et termometer måler temperatur.
Plast er en god varmeleder.|F|Plast er en isolator.
I en fair test må man ændre flere ting på én gang.|F|Man ændrer kun én ting.|Tænk på, hvad ordet fair betyder: at det er lige for alle.
Solen er en varmekilde.|S|Den sender varme til Jorden.
En termokande holder drikken varm.|S|Den isolerer.`,
af:{tit:'Vandets temperatur, mens det køler af',k0:'Tid',k1:'Grader',lab:['0 min','5 min','10 min','15 min','20 min','25 min'],pre:'',nosum:1,ting:'grader',lo:20,hi:80,desc:1,gen:n=>{let t=rnd(80,90);return [0,1,2,3,4,5].slice(0,n).map(i=>t-=i?rnd(11-i,16-i):0)},pic:{s:[10,10],lo:[2,2],hi:[8,8]},e:'🌡️',mx:'Hvornår var vandet varmest?',mn:'Hvornår var vandet koldest?',all:'ved alle målingerne',kp:['Ved','målinger'],V:l=>`Hvad var temperaturen ved ${l}?`,D:(a,b)=>`Hvor mange grader faldt temperaturen fra ${a} til ${b}?`,I:v=>`Hvornår var vandet ${v} grader varmt?`,R:'Hvor mange grader faldt temperaturen i alt fra første til sidste måling?',kq:K=>`Ved hvor mange målinger var vandet varmere end ${K} grader?`}}});
/* ===== Del 8: Strøm, magneter og teknologi ===== */
SK[8]={p:'Skriv om en ting derhjemme, der bruger strøm, og om en magnet. Skriv, hvordan de virker, og hvad man skal passe på.',b:['Jeg har skrevet om en ting, der bruger strøm.','Jeg har skrevet, hvad man skal passe på med strøm.'],a:['Jeg har forklaret, hvad et kredsløb er, eller hvordan en magnet virker.','Jeg har brugt mindst tre fagord fra delen.']};
DEL(8,{sk:'nstof',ids:['n3_st',null,'n3_mg','n3_te'],
t:['Opdag: Strøm og kredsløb','Lær fagordene: Strøm og magneter','Øv dig: Magneter','Sortér: Teknologi og redskaber','Undersøg som en forsker: Magnetens kraft','Aflæs: Hvad tager magneten?','Hav det sjovt: Strøm og teknologi','Skriv selv: Strøm og magneter'],
tA:['Opdag: Kredsløb og energi','Lær fagordene: Strøm og magnetfelt','Øv dig: Magnetfelt og elektromagnet','Sortér: Leder, isolator eller strømkilde?','Undersøg som en forsker: Magnetens styrke og afstand','Aflæs: Magnetens rækkevidde','Hav det sjovt: Strøm og teknologi','Skriv selv: Hvordan virker det?'],
B:{th:'Tænk på kredsløb, magneter og teknologi.',sh:'Tænk på, hvad tingen bruges til, og hvad den er lavet af.',sfh:'Tænk på strøm, magneter og teknologi.',
tx:[['Strøm kan få en pære til at lyse. For at det virker, skal strømmen kunne løbe hele vejen rundt i et kredsløb. Et kredsløb har et batteri, ledninger og en pære. Hvis kredsløbet er brudt, lyser pæren ikke. En kontakt kan åbne og lukke kredsløbet. Metal leder strøm. Plast, træ og gummi leder ikke. Strøm fra stikkontakten er farlig. Du må aldrig stikke noget ind i en stikkontakt.',`Hvad skal strømmen kunne gøre, for at pæren lyser?|Løbe hele vejen rundt|Stå helt stille og vente|Gå ud i luften og forsvinde|Fryse til is i ledningerne|Læs anden sætning.
Hvad gør en kontakt?|Åbner og lukker kredsløbet|Laver strøm til hele huset|Gemmer strøm til en anden dag|Gør pæren større og lysere|Find sætningen om kontakt.
Hvilket materiale leder strøm?|Metal|Plast|Træ|Gummi|Find sætningen, der begynder med »En kontakt«, og læs den næste.
Hvad gør du, når du ser en stikkontakt?|Lader den være i fred|Stikker en gaffel i den|Putter vand i den|Putter en blyant i den|Læs de to sidste sætninger.`],
['En magnet kan trække i ting af jern og stål. Magneten har to poler: nordpol og sydpol. Ens poler skubber hinanden væk. Forskellige poler trækker mod hinanden. Magneter trækker ikke i træ, plast, glas eller papir. Aluminium er et metal, men en magnet trækker ikke i det. Et kompas har en lille magnet, der peger mod nord.',`Hvad trækker en magnet i?|Jern og stål|Træ|Plast|Glas|Læs første sætning.
Hvad sker der, når to nordpoler mødes?|De skubber hinanden væk|De trækker mod hinanden|De bliver varme|De smelter|Find sætningen om ens poler.
Hvilket metal trækker magneten ikke i?|Aluminium|Jern|Stål|Nikkel|Læs næstsidste sætning.
Hvad peger kompasnålen mod?|Nord|Syd|Øst|Vest|Læs sidste sætning.`],
['Teknologi er ting, som mennesker har opfundet for at gøre livet lettere. Redskaber som hammer, sav og saks er teknologi. Maskiner som cykler og biler er også teknologi. Computere og tablets bruger strøm. En robot er en maskine, der kan udføre opgaver. Mange robotter bruger sensorer til at mærke omgivelserne, fx lys eller afstand. En ingeniør tegner og bygger ting, der løser et problem.',`Hvad er teknologi?|Ting, mennesker har opfundet for at gøre livet lettere|Ting i naturen, som ingen mennesker nogensinde har rørt ved|Kun legetøj, som børn leger med|Kun mad, som man spiser hver dag|Læs første sætning.
Hvad bruger mange robotter til at mærke omgivelserne?|Sensorer|Blade|Rødder|Næb|Læs næstsidste sætning.
Hvad gør en ingeniør?|Tegner og bygger ting, der løser et problem|Fanger fisk i havet hver dag|Bager brød og kager i et bageri|Passer syge mennesker på et hospital|Læs sidste sætning.
Hvilket redskab bruger man til at save træ?|En sav|En saks|En lineal|En ske|Tænk på navnet.`]],
ord:`kredsløb|lukket vej, som strømmen kan løbe rundt i|Pæren lyser, når strømmen kan løbe i et ___.
batteri|ting, der giver strøm til en pære|Når lommelygten ikke lyser, skal den måske have et nyt ___.
kontakt|del, der åbner og lukker kredsløbet|Jeg tænder lampen med en ___.
leder|materiale, der lader strøm gå igennem|Metal er en ___ af strøm.
magnet|ting, der kan trække i jern og stål|En ___ trækker i et søm.
pol|ende af en magnet, hvor kraften er stærkest|Nord er den ene ___ på en magnet, og syd er den anden.
kompas|redskab med en magnetnål, der peger mod nord|Med et ___ kan du finde nord.|redskab
teknologi|ting, mennesker har lavet for at gøre livet lettere|En computer er ___.|redskab
redskab|ting, man bruger til at lave noget med|En hammer er et ___.
sensor|del, der kan mærke fx lys, varme eller afstand|Robotten bruger en ___ til at se afstanden.`,
oev:`Hvad skal en lommelygte have for at lyse?|Batterier|Vand|Sand|Mel|Tænk på, hvad der leverer strøm.
Hvad gør du, når du forlader et rum?|Slukker lyset|Tænder alle lamper|Åbner vinduet helt|Tænder fjernsynet|Tænk på at spare strøm.
Hvilken ting bruger strøm?|Et køleskab|En blyant|En bog|En bold
Hvad sker der, hvis ledningen går i stykker?|Pæren slukker|Pæren lyser mere|Batteriet bliver større|Der sker ingenting|Kredsløbet er brudt.
Hvilket materiale leder strøm?|Metal|Plast|Træ|Gummi
Hvorfor er der plast om en ledning?|Det beskytter mod strømmen|Det gør den tungere og sværere at bære|Det gør den pænere og mere farverig|Det holder den varm og lun|Plast leder ikke strøm.
Hvad trækker en magnet i?|Et søm|En blyant|En glaskugle|Et stykke papir|Tænk på, hvad tingene er lavet af.
Hvad sker der, når to ens poler mødes?|De skubber væk fra hinanden|De trækker mod hinanden og hænger sammen|De bliver varme og begynder at lyse|De smelter sammen til én stor magnet
Hvad sker der, når to forskellige poler mødes?|De trækker mod hinanden|De skubber væk fra hinanden og løber|De forsvinder helt og aldeles|De bliver til to pærer og lyser
Hvilket redskab bruger du til at slå et søm i?|En hammer|En saks|En ske|En lineal|Redskabet er tungt i den ene ende.
Hvilket redskab bruger du til at klippe papir?|En saks|En hammer|En sav|En tang|Redskabet har to blade, der mødes.
Hvilket redskab måler længder?|Et målebånd|Et termometer|Et stopur|En vægt|Hvad ville du bruge til at finde ud af, hvor bredt et bord er?
Hvad er et kompas godt til?|At finde nord|At måle tid|At måle temperatur|At veje mel|Tænk på en, der er gået vild i skoven.
Hvilken energi bliver aldrig brugt op?|Sol og vind|Olie|Kul|Gas|Tænk på, hvad naturen laver igen og igen.
Hvad laver en vindmølle?|Strøm af vinden|Vind af strøm fra stikket|Vand af vind i en å|Varme af sne og is|Tænk på, hvad der får vingerne til at dreje.
Hvad laver et solcellepanel?|Strøm af sollys|Lys af strøm fra stikket|Varme af vand i en gryde|Vind af lys fra solen|Tænk på, hvor panelerne sidder, og hvad de vender op mod.`,
sort:`sømmet|trækkes af en magnet|🔩
papirclipsen|trækkes af en magnet|📎
skruen|trækkes af en magnet
sikkerhedsnålen|trækkes af en magnet
aluminiumsfolien|metal, men trækkes ikke|
sodavandsdåsen|metal, men trækkes ikke
kobbertråden|metal, men trækkes ikke
blyanten|ikke metal|✏️
glasset|ikke metal
legoklodsen|ikke metal
træklodsen|ikke metal`,sv:{'trækkes af en magnet':'Hvilken af disse trækker en magnet i?','metal, men trækkes ikke':'Hvilken af disse er metal, men trækkes <b>ikke</b> af en magnet?','ikke metal':'Hvilken af disse er <b>ikke</b> lavet af metal?'},
fors:`Du vil undersøge, hvilke ting en magnet kan trække i. En voksen hjælper. Hvad er din hypotese om et søm?|Magneten trækker i det|Magneten trækker ikke i det|Sømmet flyder på vandet|Sømmet bliver varmt og rødt|Tænk på, hvad sømmet er lavet af.
Du prøver 8 ting med en magnet og skriver dem i to rækker: trækkes og trækkes ikke. Hvad er det?|Resultater|Hypoteser|Spørgsmål|Redskaber|Det er det, du ser.
Du prøver en magnet på mange ting. Den trak kun i ting af jern og stål. Hvad er konklusionen?|Magneter trækker i jern og stål|Magneter trækker i alt, de kan komme i nærheden af|Magneter trækker i plast og træ|Magneter trækker slet ikke i noget|Konklusionen passer til resultatet.
Du vil se, hvor mange papirclips en magnet kan løfte. Hvad bruger du til at holde styr på tallet?|En tabel|Et termometer|Et stopur|En vægt|Tæl og skriv ned.
Du undersøger, hvor mange papirclips forskellige magneter kan løfte. Hvorfor bruger du samme slags papirclips hver gang?|Så forsøget er rimeligt|Så forsøget tager længere tid|Så magneten bliver svagere|Så tallene bliver tilfældige|Det skal være ens.
Hvorfor må du ikke holde magneter tæt ved mobil eller kreditkort?|De kan blive beskadiget|De kan blive varme og farlige|De bliver tunge og svære at bære|De bliver til guld og sølv|Tænk på, hvad magneter kan påvirke.
Hvorfor må man ikke sætte batterier i munden?|De er farlige at sluge|De smager sødt|De er for store|De er for tunge|Tænk på sikkerhed.
Hvorfor skal en voksen hjælpe med batteri og pære?|Så det er sikkert|Fordi børn ikke kan lide pærer|Fordi pæren er for tung|Fordi batteriet er for lille|Tænk på sikkerhed med strøm.`,
gaade:`Jeg er en lille lysende ting i en lampe. Jeg skal have strøm for at lyse.|Pæren|Batteriet|Kontakten|Ledningen
Jeg kan trække i et søm uden at røre det.|Magneten|Pæren|Bolden|Sneen
Jeg viser, hvor nord er.|Kompasset|Termometeret|Linealen|Stopuret
Jeg åbner og lukker for strømmen.|Kontakten|Batteriet|Pæren|Magneten
Jeg laver strøm af vinden.|Vindmøllen|Solcellen|Kompasset|Lampen`,
hvem:`Jeg er en maskine, der kan udføre opgaver, og jeg har ofte sensorer.|Robotten|Hammeren|Linealen|Kuglepennen
Jeg er den person, der tegner og bygger ting, der løser problemer.|Ingeniøren|Bageren|Fiskeren|Maleren
Jeg giver strøm til en lommelygte.|Batteriet|Kontakten|Pæren|Ledningen
Jeg er en lukket vej, som strømmen kan løbe i.|Kredsløbet|Kompasset|Magneten|Kontakten`,
sf:`En magnet trækker i alt.|F|Magneter trækker kun i jern og stål.
En nordpol og en sydpol trækker mod hinanden.|S|Forskellige poler trækker mod hinanden.
Plast leder strøm godt.|F|Plast leder ikke strøm.
En kontakt kan åbne og lukke et kredsløb.|S|Så kan pæren tændes og slukkes.
Man må gerne stikke en gaffel i en stikkontakt.|F|Det er farligt.
Et kompas peger mod nord.|S|Nålen er en lille magnet.
En vindmølle laver strøm af vinden.|S|Vinden får vingerne til at dreje.
En hammer er en maskine, der bruger strøm.|F|En hammer er et redskab.`,
af:{tit:'Hvad samlede magneten op?',k0:'Slags ting',k1:'Antal',lab:['søm','papirclips','skruer','sikkerhedsnåle','stålkugler','møtrikker'],pre:'',ting:'ting',lo:2,hi:14,e:'🧲',mx:'Hvilken slags ting samlede magneten flest af?',mn:'Hvilken slags ting samlede magneten færrest af?',all:'i alt',kp:['Af','slags ting'],V:l=>`Hvor mange ${l} samlede magneten op?`,D:(a,b)=>`Hvor mange flere ${a} end ${b} samlede magneten op?`,S2:(a,b)=>`Hvor mange ${a} og ${b} samlede magneten op i alt?`,T:'Hvor mange ting samlede magneten op i alt?',kq:K=>`Af hvor mange slags blev der samlet mere end ${K} op?`}},
A:{th:'Tænk på, hvordan strøm løber, og hvordan magneter virker.',sh:'Tænk på, om tingen lader strømmen gå igennem, stopper den eller laver den.',sfh:'Tænk på kredsløb, ledere, isolatorer og magnetfelt.',
tx:[['I et kredsløb løber strøm fra batteriets ene pol gennem ledningen og pæren og tilbage til den anden pol. Med en kontakt kan man bryde kredsløbet. Sætter man to pærer efter hinanden i samme kredsløb, deler de energien, og begge lyser svagere. Ledere som kobber lader strømmen gå let igennem, mens isolatorer som plast stopper den. Et batteri har kun en vis mængde energi. Når den er brugt, er batteriet fladt.',`Hvad sker der, hvis man sætter to pærer efter hinanden i samme kredsløb?|De lyser begge svagere|De lyser begge kraftigere|Kun den ene lyser|Begge slukkes|Læs tredje sætning.
Hvad stopper strømmen?|En isolator|En leder af strøm|Kobbertråden|Batteriet i lommelygten|Læs fjerde sætning.
Hvad gør en kontakt?|Bryder eller lukker kredsløbet|Laver strøm til hele huset|Gør pæren større og lysere|Gemmer strøm til senere brug i en pose|Læs anden sætning.
Hvad betyder det, at et batteri er fladt?|Dets energi er brugt|Det er blevet tyndt og skrøbeligt|Det er blevet koldt og stift|Det er blevet nyt og glat|Læs de to sidste sætninger.`],
['Alle magneter har en nordpol og en sydpol. Magnetens kraft er stærkest ved polerne. Kraften virker gennem luft, papir og tyndt stof, men den bliver svagere, jo længere væk man kommer. Området omkring magneten, hvor kraften virker, kaldes magnetfeltet. En elektromagnet laves af en ledning, der er viklet om et jernstykke og forbundet til et batteri. Når strømmen er tændt, bliver jernet en magnet. Slukker man for strømmen, mister den sin kraft.',`Hvor er en magnet stærkest?|Ved polerne|I midten|Overalt lige meget|Ved navnet|Læs anden sætning.
Hvad sker der med magnetens kraft, når afstanden vokser?|Den bliver svagere|Den bliver stærkere|Den er den samme|Den skifter farve|Læs tredje sætning.
Hvad kaldes området, hvor magnetens kraft virker?|Magnetfeltet|Elektromagneten|Kontakten|Kredsløbet|Læs fjerde sætning.
Hvad sker der med en elektromagnet, når strømmen slukkes?|Den mister sin kraft|Den bliver stærkere og stærkere|Den bliver til sten med det samme|Den bliver varm og begynder at lyse|Læs sidste sætning.`]],
ord:`kredsløb|lukket vej, som strømmen kan løbe rundt i|Strømmen løber rundt i et ___.
leder|materiale, der lader strøm gå let igennem|Kobber er en god ___.|elektromagnet
isolator|materiale, der stopper strømmen|Plast om en ledning er en ___.
kontakt|del, der åbner og lukker et kredsløb|Med en ___ kan man tænde pæren.
seriekobling|pærer sat efter hinanden i samme kredsløb|Ved en ___ lyser pærerne svagere.
magnetfelt|området omkring en magnet, hvor kraften virker|Jernspåner kan vise en magnets ___.|pol
elektromagnet|magnet, der laves med strøm i en ledning om jern|En ___ er kun magnetisk, når strømmen er tændt.
pol|ende af en magnet med størst kraft|Hver ende af en magnet kaldes en ___.|elektromagnet
sensor|del, der kan måle eller mærke lys, varme eller afstand|En robot bruger en ___ til at opdage vægge.`,
oev:`Hvorfor lyser to pærer svagere i serie end én pære alene?|De deler energien|Batteriet er fladt|Ledningen er for lang|Pærerne er store|Tænk på, at energien skal fordeles.
Hvad sker der, hvis en ledning i kredsløbet er knækket?|Strømmen kan ikke løbe, og pæren slukker|Pæren lyser stærkere, fordi der er mere plads|Batteriet vokser, fordi strømmen samles|Intet sker, for strøm løber altid videre|Kredsløbet er brudt.
Hvorfor er plast brugt om en ledning?|Det er en isolator, der beskytter|Det leder strøm bedre end metal gør|Det er billigt, men leder strøm|Det er blødt og leder varme|Tænk på sikkerhed.
Hvad er en god leder af strøm?|Kobber|Plastik|Træ|Glas|Tænk på ledninger.
Hvorfor tager man fat i et stik og ikke i ledningen, når man trækker det ud?|Så ledningen ikke går i stykker|Fordi stikket er pænere at holde|Fordi det er varmt at røre ved|Fordi ledningen er for tung at trække i|Tænk på, hvad der kan gå i stykker.
Hvor er en magnet stærkest?|Ved polerne|I midten|Alle steder lige|Udenfor magnetfeltet|Tænk på, hvor jernspåner samler sig.
Hvad sker der med en magnets kraft, når man går længere væk?|Den bliver svagere|Den bliver stærkere|Den holder op med at virke|Den bliver til lys|Tænk på magnetfeltet.
Hvad får en elektromagnet til at virke?|Strøm i ledningen|Vand i ledningen og stikket|Sollys fra vinduet i stuen|Vind fra en stor blæser|Tænk på ordet »elektro«.
Hvad er forskellen på en almindelig magnet og en elektromagnet?|Elektromagneten kan slås til og fra|En almindelig magnet kan slås til og fra|De er helt ens|Elektromagneten er altid svagere|Tænk på batteriet.
Hvad er en fordel ved sol- og vindenergi?|De bliver ikke brugt op|De giver kun lys om natten|De er helt gratis at bygge|De fylder meget lidt|Tænk på, hvor energien kommer fra.
Hvilket forskel på en robot og et redskab?|En robot kan udføre opgaver selv|En robot er altid billigere end et redskab|Et redskab bruger altid strøm og batterier|En robot er altid lille nok til en lomme|Tænk på, hvem der bestemmer.
Hvad bruger en robot sensorer til?|At mærke lys, afstand eller varme|At tygge og sluge maden for robotten|At lave rød farve til sine ører|At gemme strøm til om natten i en sæk|Tænk på sanser.`.replace('Hvilket forskel på','Hvad er forskellen på'),
sort:`kobbertråden|leder strøm|
stålskeen|leder strøm
aluminiumsfolien|leder strøm
jernsømmet|leder strøm
gummihandsken|isolerer mod strøm
plastlinealen|isolerer mod strøm
træpinden|isolerer mod strøm
glasstangen|isolerer mod strøm
batteriet|giver strøm|🔋|leder strøm
solcellen|giver strøm
vindmøllen|giver strøm`,sv:{'leder strøm':'Hvilken af disse leder strøm godt?','isolerer mod strøm':'Hvilken af disse isolerer mod strøm?','giver strøm':'Hvilken af disse kan give strøm til en pære?'},sp:'Hvad gør <b>{x}</b>?',
fors:`Du vil undersøge, hvordan afstand påvirker en magnets kraft. Hvad ændrer du?|Afstanden mellem magnet og papirclips|Magnetens størrelse og farve på bordet|Papirclipsenes antal i æsken|Hvem der kigger på forsøget|Kun én ting ændres.
Du undersøger, hvor mange papirclips en magnet løfter fra forskellige afstande. Hvad skal være ens hver gang?|Samme magnet og samme slags papirclips|Afstanden mellem magnet og papirclips|Resultatet, når forsøget er slut|Hvor mange papirclips der bliver løftet|Alt andet end afstanden skal være ens.
Du undersøger, om en magnets kraft bliver svagere, når den er længere væk. Hvad måler du?|Hvor mange papirclips magneten løfter|Afstanden mellem magnet og papirclips|Magnetens farve og størrelse|Hvor højt det lyder, når den slipper|Det er det, du tæller.
En magnet løfter 9 papirclips fra 0 cm, 5 papirclips fra 2 cm og 1 papirclips fra 4 cm. Hvad er konklusionen?|Jo længere væk, jo svagere kraft|Jo længere væk, jo stærkere kraft|Afstanden er ligegyldig|Magneten er ødelagt|Sammenlign tallene.
Du måler, hvor mange papirclips en magnet kan løfte. Hvorfor gentager du målingen flere gange?|For at se, om resultatet går igen|For at spilde en masse tid i timen|For at få større og pænere tal|For at ændre magneten undervejs i forsøget|Én måling kan være tilfældig.
Du bygger et kredsløb med en pære. Hvorfor må du ikke bruge strøm fra stikkontakten?|Det er farligt, så vi bruger batterier|Den er for langsom til at lave forsøg med|Den er for tung at flytte rundt|Den har ikke strøm nok til forsøget|Tænk på sikkerhed.
Du vil bygge en elektromagnet med en ledning, et jernstykke og et batteri. Hvem skal hjælpe?|En voksen|Ingen|Kun en ven|Kun en robot|Tænk på sikkerhed og varme.
Hvad tegner du, før du bygger dit kredsløb?|Et diagram over, hvordan delene sidder|Et dyr, som er kommet forbi|En by med mange huse i|Et landskab med bjerge og søer og skov|En plan viser, hvordan det skal bygges.`.replace('|Den har ikke nok strøm...|','|Den har ikke strøm nok|'),
gaade:`Jeg kan trække i jern uden at røre det. Jeg har to poler.|Magneten|Pæren|Kontakten|Termometeret
Jeg er et stof, der stopper strøm. Du finder mig om ledninger.|Plast|Kobber|Jern|Aluminium
Jeg er en del af et kredsløb og giver energi.|Batteriet|Kontakten|Ledningen|Pæren
Jeg er området omkring en magnet, hvor kraften virker.|Magnetfeltet|Elektromagneten|Kredsløbet|Isolatoren
Jeg er en ledning, der er viklet om et søm. Jeg tiltrækker kun jern, når der er strøm.|Elektromagneten|Pæren|Kompasset|Termometeret`,
hvem:`Jeg er en måde at sætte pærer efter hinanden i samme kredsløb.|Seriekobling|Elektromagnet|Magnetfelt|Pol
Jeg er en del, som kan måle fx lys eller afstand i en robot.|Sensoren|Batteriet|Hammeren|Kompasset
Jeg er et materiale, der lader strømmen gå let igennem.|En leder|En isolator|En pol|Et felt
Jeg er en elektrisk komponent, der åbner og lukker for strømmen.|Kontakten|Pæren|Batteriet|Magneten`,
sf:`To pærer i serie lyser svagere end én alene.|S|De deler energien.
Gummi er en god leder af strøm.|F|Gummi er en isolator.
Magnetens kraft er stærkest ved polerne.|S|Her samler jernspåner sig.
En elektromagnet bliver ved med at virke, selv om man slukker for strømmen.|F|Den mister sin kraft.
Magnetfeltet er området omkring magneten, hvor kraften virker.|S|Det kan man se med jernfilspåner.
Et batteri kan blive fladt.|S|Så er dets energi brugt.
Kobber er en isolator.|F|Kobber er en god leder.
En sensor kan måle lys og afstand.|S|Robotter bruger dem.`,
af:{tit:'Hvor mange papirclips løftede magneten?',k0:'Afstand',k1:'Papirclips',lab:['0 cm','1 cm','2 cm','3 cm','4 cm','5 cm'],pre:'',nosum:1,I:v=>`Ved hvilken afstand løftede magneten ${v} papirclips?`,ting:'papirclips',lo:0+1,hi:14,desc:1,pic:{s:[2,2],lo:[1,1],hi:[7,7]},e:'📎',mx:'Ved hvilken afstand løftede magneten flest papirclips?',mn:'Ved hvilken afstand løftede magneten færrest papirclips?',all:'ved alle afstandene',kp:['Ved','afstande'],V:l=>`Hvor mange papirclips løftede magneten ved ${l}?`,D:(a,b)=>`Hvor mange flere papirclips løftede magneten ved ${a} end ved ${b}?`,R:'Hvor stor er forskellen mellem det største og det mindste antal papirclips?',kq:K=>`Ved hvor mange afstande løftede magneten mere end ${K} papirclips?`}}});
/* ===== Del 9: Jorden og rummet ===== */
SK[9]={p:'Forestil dig, at du er en astronaut på vej gennem solsystemet. Skriv om Solen, planeterne og Jorden, og om hvorfor vi har dag og nat.',b:['Jeg har skrevet mindst to planeter ved navn.','Jeg har skrevet, hvorfor vi har dag og nat.'],a:['Jeg har forklaret, hvordan Jordens rotation giver dag og nat.','Jeg har brugt mindst tre fagord fra delen.']};
DEL(9,{sk:'njord',ids:['n3_so',null,'n3_aa'],
t:['Opdag: Solsystemet og planeterne','Lær fagordene: Rummet','Øv dig: Jorden og årstiderne','Sortér: Planeter og himmellegemer','Undersøg som en forsker: Jorden og solen med lommelygte','Aflæs: Timer med sol','Hav det sjovt: Rummet','Skriv selv: En rejse i rummet'],
tA:['Opdag: Jordens rotation og dag og nat','Lær fagordene: Rotation og skygger','Øv dig: Solens bane og skygger','Sortér: Døgn, måned eller år?','Undersøg som en forsker: Skygger gennem dagen','Aflæs: Skyggens længde','Hav det sjovt: Rummet','Skriv selv: Hvorfor er det nat?'],
B:{th:'Tænk på, hvad du ved om solsystemet.',sh:'Tænk på, hvad du ved om planeternes størrelse og afstand til Solen.',sfh:'Tænk på, hvad du ved om solsystemet.',
tx:[['Solen er en stjerne. Otte planeter bevæger sig rundt om Solen. Rækkefølgen fra Solen er Merkur, Venus, Jorden, Mars, Jupiter, Saturn, Uranus og Neptun. Jorden er den tredje planet. De fire planeder nærmest Solen er klippeplaneder. Jupiter og Saturn er store gasplaneder. Saturn har store ringe. Mars kaldes den røde planet. Månen kredser om Jorden.'.replace(/planeder/g,'planeter'),`Hvad er Solen?|En stjerne|En planet|En måne|En sky|Læs første sætning.
Hvilket nummer fra Solen er Jorden?|Nummer tre|Nummer et|Nummer fem|Nummer otte|Læs sætningen om Jorden.
Hvilken planet har store ringe?|Saturn|Mars|Venus|Merkur|Find sætningen om ringe.
Hvad kredser om Jorden?|Månen|Solen|Mars|Saturn|Læs sidste sætning.`],
['Jorden drejer rundt om sig selv en gang hvert døgn. Når vores side vender mod Solen, er det dag. Når den vender væk, er det nat. Jorden bevæger sig også rundt om Solen. Det tager et år. Jordens akse hælder lidt. Derfor får vi årstider. Om sommeren hælder Danmark mod Solen, og dagene er lange. Om vinteren hælder Danmark væk, og dagene er korte.',`Hvor lang tid tager det Jorden at dreje en gang rundt om sig selv?|Et døgn|Et år|En måned|En uge|Læs første sætning.
Hvorfor er det nat?|Vores side vender væk fra Solen|Solen slukker og tænder igen i morgen|Månen skjuler Solen helt om natten|Skyerne er blevet så tykke|Læs sætningen om nat.
Hvor lang tid tager det Jorden at komme rundt om Solen?|Et år|Et døgn|En måned|En uge|Læs sætningen om at bevæge sig rundt om Solen.
Hvorfor får vi årstider?|Jordens akse hælder|Solen bliver større og mindre|Månen skifter|Skyerne rejser|Læs sætningen om aksen.`],
['Månen lyser ikke selv. Den kaster sollys tilbage. Månen kredser om Jorden på cirka en måned. Fra Jorden ser vi forskellige dele af den oplyste side, så Månen ser ud til at skifte form. Det kaldes månefaser. Solen står op i øst og går ned i vest. Midt på dagen står den mod syd. Et kompas viser, hvor nord er.',`Lyser Månen selv?|Nej, den kaster sollys tilbage|Ja, den er en stjerne som Solen|Ja, den har lamper, der lyser hver nat|Nej, den bruger strøm fra Jorden|Læs anden sætning.
Hvor står Solen op?|I øst|I vest|I nord|I syd|Find sætningen, der begynder med »Solen«.
Hvad kaldes det, at Månen ser ud til at skifte form?|Månefaser|Årstider|Dag og nat|Kredsløb|Læs fjerde og femte sætning.
Hvor står Solen midt på dagen i Danmark?|Mod syd|Mod nord|Mod øst|Mod vest|Læs næstsidste sætning.`]],
ord:`stjerne|stor gaskugle, der lyser selv|Solen er en ___.
planet|stor kugle, der kredser om en stjerne|Jorden er en ___.
måne|himmellegeme, der kredser om en planet|Jorden har én ___, der kredser om den.
solsystem|Solen og alt det, der kredser om den|Jorden er en del af vores ___.
kredse|bevæge sig rundt om noget i en bane|Månen vil ___ om Jorden.
døgn|24 timer, dag og nat sammen|Jorden bruger et ___ på at dreje rundt.
akse|tænkt linje gennem Jorden fra pol til pol|Jordens ___ hælder lidt til den ene side.
årstid|forår, sommer, efterår eller vinter|Sommer er en ___.
månefase|den form, som Månen ser ud til at have|Fuldmåne er en ___.|måne
verdenshjørne|retning: nord, syd, øst eller vest|Syd er et ___.`,
oev:`Hvad er Solen?|En stjerne|En planet|En måne|En komet|Tænk på, at den lyser selv.
Hvilken planet bor vi på?|Jorden|Mars|Venus|Saturn|Tænk på, hvor Danmark ligger.
Hvilken planet kaldes den røde planet?|Mars|Venus|Jupiter|Neptun
Hvilken planet er størst?|Jupiter|Jorden|Mars|Merkur
Hvilken planet er nærmest Solen?|Merkur|Neptun|Saturn|Mars
Hvilken planet har store ringe?|Saturn|Mars|Venus|Merkur
Hvad kredser om Jorden?|Månen|Solen|Mars|Saturn
Hvor lang tid tager det Jorden at dreje en gang rundt om sig selv?|Et døgn|Et år|En måned|En time
Hvor lang tid tager det Jorden at komme en gang rundt om Solen?|Et år|Et døgn|En måned|En uge
Hvad kommer efter sommer?|Efterår|Vinter|Forår|Sommer igen|Hvilken årstid er det, når bladene falder af træerne?
Hvilken årstid har de korteste dage i Danmark?|Vinter|Sommer|Forår|Efterår|Hvornår er det mørkt, når du går i skole?
Hvilken årstid har de længste dage i Danmark?|Sommer|Vinter|Efterår|Forår|Hvornår er det lyst, når du går i seng?
Hvilken måned er den første i året?|Januar|Marts|Juni|December|Hvilken måned begynder lige efter nytårsaften?
Hvilken retning går Solen ned i?|Vest|Øst|Nord|Syd|Solen går ned modsat det sted, den står op.
Hvilken retning viser et kompas?|Nord|Syd|Øst|Vest|På et kort er det retningen opad.
Hvorfor ser Månen ud til at skifte form?|Vi ser forskellige dele af den oplyste side|Månen smelter lidt hver dag og vokser så igen|Månen vokser og skrumper som en ballon|Skyerne dækker den en bid ad gangen|Tænk på, at Månen kredser om Jorden.`,
sort:`Merkur|klippeplanet|
Venus|klippeplanet
Jorden|klippeplanet|🌍
Mars|klippeplanet|
Jupiter|gasplanet
Saturn|gasplanet|🪐
Uranus|gasplanet
Neptun|gasplanet
Solen|ikke en planet|☀️
Månen|ikke en planet|🌙
stjernen Sirius|ikke en planet|⭐`,sv:{klippeplanet:'Hvilken af disse er en klippeplanet?',gasplanet:'Hvilken af disse er en gasplanet?','ikke en planet':'Hvilken af disse er <b>ikke</b> en planet?'},
fors:`Du vil lave en model af Jorden og Solen med en globus og en lommelygte i et mørkt rum. Hvad forestiller lommelygten?|Solen|Månen|Mars|Jorden|Lommelygten lyser.
En lommelygte lyser på en globus, som Solen lyser på Jorden. Du drejer globussen langsomt. Hvad viser det?|At Jorden drejer rundt om sig selv|At Månen kredser om Jorden hver dag|At Solen går ned for natten|At Mars drejer rundt om Solen|Hvad gør Jorden hvert døgn?
En lommelygte lyser på en globus, som Solen lyser på Jorden. Hvor på globussen er det dag?|På den side, der vender mod lyset|På hele globussen på samme tid|På den side, der vender væk fra lyset|Ingen steder på hele globussen|Tænk på, hvornår det er lyst hos dig.
En lommelygte lyser på en globus, som Solen lyser på Jorden. Du drejer Danmark væk fra lyset. Hvad bliver det i Danmark?|Nat|Sommer|Dag|Forår|Tænk på, hvad der sker, når stedet ikke får lys.
Hvorfor må du aldrig kigge direkte på Solen?|Det kan skade øjnene|Det er kedeligt|Det gør Solen mindre|Det gør dig forkølet|Tænk på sikkerhed.
Du viser dag og nat med en globus og en lommelygte. Hvad kalder man sådan en opstilling?|En model|En konklusion|En hypotese|En måling|Den ligner virkeligheden, men er meget mindre.
Du lyser på en globus og skriver, at lyset kun ramte den ene side. Hvad er det, du skriver?|Et resultat|En hypotese|Et spørgsmål|Et redskab|Det er, hvad du så.
Hvorfor bruger forskerne modeller?|Fordi rummet er for stort til at prøve|Fordi de er sjove at lege med hver dag|Fordi de er meget billigere end alt andet|Fordi de ikke tør tage ud i rummet|Tænk på, at man ikke kan flytte planeter.`,
gaade:`Jeg er en stjerne. Jeg giver Jorden lys og varme.|Solen|Månen|Mars|Saturn
Jeg er en planet med store ringe.|Saturn|Mars|Jorden|Venus
Jeg kredser om Jorden og lyser ved at kaste sollys tilbage.|Månen|Solen|Mars|Jupiter
Jeg er den røde planet.|Mars|Jorden|Venus|Merkur
Jeg er den tredje planet og den eneste med liv, vi kender.|Jorden|Venus|Mars|Jupiter
Jeg er den største planet, og jeg er lavet af gas.|Jupiter|Merkur|Jorden|Mars`,
hvem:`Jeg er en ting, der kredser om en planet.|En måne|En stjerne|En sol|En komet
Jeg er den tur rundt om Solen, som Jorden bruger et år på.|Kredsløbet|Rotationen|Fasen|Retningen
Jeg er den retning, Solen står i midt på dagen i Danmark.|Syd|Nord|Øst|Vest
Jeg er Månens skiftende form.|Månefaserne|Årstiderne|Døgnet|Aksen
Jeg er en retning, hvor Solen står op.|Øst|Vest|Nord|Syd`,
sf:`Solen er en planet.|F|Solen er en stjerne.
Jorden er den tredje planet fra Solen.|S|Merkur og Venus er nærmere.
Månen lyser selv.|F|Den kaster sollys tilbage.
Et døgn er den tid, Jorden bruger på at dreje rundt om sig selv.|S|Det er 24 timer.
Der er ti planeter i solsystemet.|F|Der er otte.
Solen står op i vest.|F|Solen står op i øst.
Jordens akse hælder, og det giver årstider.|S|Hældningen ændrer, hvor meget sollys vi får.
Saturn har store ringe.|S|De består af is og sten.`,
af:{tit:'Timer med solskin hver dag',k0:'Dag',k1:'Timer',lab:['mandag','tirsdag','onsdag','torsdag','fredag','lørdag'],f:l=>'om '+l+'en',ting:'timer',lo:0,hi:12,e:'☀️',mx:'På hvilken dag var der flest timer med sol?',mn:'På hvilken dag var der færrest timer med sol?',all:'på alle dagene',kp:['På','dage'],V:l=>`Hvor mange timer skinnede solen om ${l}en?`,D:(a,b)=>`Hvor mange flere timer skinnede solen om ${a}en end om ${b}en?`,S2:(a,b)=>`Hvor mange timer skinnede solen i alt om ${a}en og om ${b}en?`,T:'Hvor mange timer skinnede solen i alt på alle dagene?',kq:K=>`På hvor mange dage skinnede solen mere end ${K} timer?`,pic:{s:[1,2],lo:[1,1],hi:[7,6]}}},
A:{th:'Tænk på, hvordan Jorden drejer, og hvordan Solen ser ud til at bevæge sig.',sh:'Tænk på, hvad der bevæger sig: Jorden om sig selv, Månen om Jorden eller Jorden om Solen.',sfh:'Tænk på rotation, dag og nat og skygger.',
tx:[['Jorden drejer rundt om en tænkt linje, som hedder aksen. Det kaldes rotation. Jorden roterer mod øst, så Solen ser ud til at bevæge sig fra øst til vest over himlen. Det er Jordens rotation, der giver dag og nat. På et sted er det dag, når stedet vender mod Solen, og nat, når det vender væk. Når det er dag i Danmark, kan det være nat i Australien, for landene ligger på hver sin side af Jorden.',`Hvad kaldes det, at Jorden drejer rundt om sin akse?|Rotation|Kredsløb|Fordampning|Fotosyntese|Læs anden sætning.
Hvorfor ser det ud, som om Solen bevæger sig over himlen?|Jorden roterer|Solen går i ring om Jorden|Skyerne skubber den|Månen trækker i den|Læs tredje sætning.
Hvad giver dag og nat?|Jordens rotation|Månens kredsløb|Planeternes ringe|Vindens retning|Læs fjerde sætning.
Hvorfor kan det være nat i Australien, når det er dag i Danmark?|Landene ligger på hver sin side af Jorden|Solen er slukket i Australien, når den er tændt her|Australien er mørkere end Danmark|Månen dækker Australien hele dagen|Læs den sidste sætning.`],
['Når lys rammer en ting, der ikke lader lyset igennem, opstår der en skygge. Skyggens længde afhænger af Solens højde på himlen. Om morgenen og aftenen står Solen lavt, og skyggerne er lange. Midt på dagen står Solen højest, og skyggerne er korte. Skyggen peger væk fra Solen. Man kan bruge et solur til at se tiden. Skyggen fra en pind flytter sig i løbet af dagen, fordi Solens placering på himlen ændrer sig.',`Hvornår er skyggerne længst?|Om morgenen og aftenen|Midt på dagen, når solen står højt|Når solen står højest på himlen|Aldrig, for skyggerne er altid lige lange|Læs tredje sætning.
Hvorfor er skyggen kort midt på dagen?|Solen står højt|Solen står lavt|Solen er slukket|Skyggen er spist|Læs fjerde sætning.
Hvilken vej peger skyggen?|Væk fra Solen|Mod Solen|Op mod himlen|Mod Månen|Læs femte sætning.
Hvorfor kan man bruge en pind som solur?|Skyggen flytter sig, når Solens placering ændrer sig|Pinden vokser lidt hver time i løbet af dagen|Solen står stille, og skyggen drejer rundt alene|Pinden bliver gennemsigtig, når solen står højt oppe på himlen|Læs sidste sætning.`]],
ord:`rotation|at noget drejer rundt om sin egen akse|Jordens ___ giver dag og nat.
akse|tænkt linje, som Jorden drejer om|Jorden roterer om sin ___.
kredsløb|vej, en planet eller måne følger rundt om noget|Månens ___ om Jorden tager en måned.|rotation
døgn|24 timer, dag og nat sammen|Jorden bruger et ___ på at dreje en gang rundt.
skygge|mørkt område bag en ting, der blokerer lyset|En ___ opstår, når lyset ikke kan komme igennem.
solur|ur, der viser tiden med skyggen fra en pind|Skyggen på et ___ flytter sig i løbet af dagen.
solhøjde|hvor højt Solen står over horisonten|Midt på dagen er der størst ___, og skyggerne er korte.
horisont|stedet, hvor himlen møder jorden eller havet|Om aftenen synker Solen ned bag en lige ___ ude over havet.|akse,skygge
årstid|forår, sommer, efterår eller vinter|Sommer er en ___.`,
oev:`Hvorfor er det nat?|Stedet vender væk fra Solen|Solen er slukket om natten|Månen dækker Solen helt|Skyerne er blevet meget tykke|Tænk på rotationen.
Hvad drejer Jorden rundt om på et døgn?|Sin akse|Planeten Mars|Månen|Nordstjernen|Tænk på en snurretop.
Hvorfor ser det ud, som om Solen går fra øst til vest?|Jorden roterer mod øst|Solen går rundt om Jorden|Månen skubber Solen|Skyerne trækker i Solen|Tænk på, hvad der egentlig bevæger sig.
Hvorfor er skyggen længst om morgenen?|Solen står lavt|Solen står højt|Solen er stor|Der er flere skyer|Tænk på solhøjden.
Hvorfor er skyggen kortest midt på dagen?|Solen står højest|Solen står lavest|Solen er væk|Månen står højt|Tænk på solhøjden.
Hvorfor ligger skyggen på den modsatte side af en ting end Solen?|Tingen blokerer lyset|Solen skubber skyggen|Skyggen gemmer sig|Lyset bøjer rundt|Lys bevæger sig i rette linjer.
Hvad viser et solur?|Tiden ud fra skyggen|Temperaturen i luften|Vindhastigheden på marken|Vægten af tingene|Tænk på pinden.
Hvorfor er det sommer i Danmark, når nordpolen hælder mod Solen?|Solen står højere, og dagene er længere|Månen er tættere på Jorden|Der er flere planeter på himlen|Jorden er meget tættere på Solen end ellers|Tænk på hældningen.
Hvorfor er der årstider?|Jordens akse hælder, mens den kredser om Solen|Jorden kommer meget tæt på og langt væk fra Solen|Månen skifter plads med Solen|Solen skifter størrelse hver tredje måned|Tænk på aksen.
Hvor lang tid er Jorden om at dreje én gang rundt om sig selv?|Et døgn|En måned|Et år|En uge
Hvor lang tid tager Jordens kredsløb om Solen?|Et år|Et døgn|En måned|En time
Hvor lang tid tager Månens kredsløb om Jorden?|Cirka en måned|Cirka et halvt år|Cirka en uge|Cirka et døgn|Så lang tid går der fra fuldmåne til fuldmåne.`,
sort:`Mens Jorden drejer én gang rundt om sig selv|et døgn
Fra solopgang til næste solopgang|et døgn
Fra klokken 12 middag til klokken 12 middag næste dag|et døgn
Mens Månen kredser én gang om Jorden|en måned
Fra fuldmåne til næste fuldmåne|en måned
Fra nymåne til næste nymåne|en måned
Mens Jorden kredser én gang om Solen|et år
Fra din fødselsdag til din næste fødselsdag|et år
Fra midsommer til næste midsommer|et år`,
sp:'Cirka hvor lang tid går der? <b>{x}</b>',sv:c=>`Hvornår går der cirka <b>${c}</b>?`,
fors:`Du vil undersøge, hvordan skyggen fra en pind ændrer sig i løbet af dagen. Hvad gætter du på om middag?|Skyggen er kortest|Skyggen er længst|Der er ingen skygge|Skyggen peger mod Solen|Tænk på, hvor højt Solen står.
Du undersøger, hvordan skyggen fra en pind ændrer sig i løbet af dagen. Hvad måler du med en lineal?|Skyggens længde|Pindens farve|Solens størrelse|Himlens farve|Det er det, der bliver kortere og længere i løbet af dagen.
Du måler skyggen fra en pind flere gange på en dag. Hvad skal være ens hver gang?|Samme pind, samme sted og samme måde at måle på|Tidspunktet på dagen, når du måler|Skyggens længde på jorden|Hvor højt Solen står på himlen, når du måler|Alt andet end tidspunktet skal være ens.
Du måler skyggen fra en pind kl. 9, 13 og 17: 40 cm, 12 cm og 38 cm. Hvad ser du?|Skyggen er kortest kl. 13|Skyggen er længst kl. 13|Skyggen er lige lang hele dagen|Der er ingen skygge ved nogen tid|Sammenlign tallene.
Hvorfor er skyggen kortest, når Solen står højest?|Lyset kommer mere ovenfra|Solen er varmere om middagen|Pinden vokser lidt om middagen|Himlen bliver mindre og mindre|Tænk på, hvor lyset kommer fra.
Du måler skygger udenfor. Hvorfor må du ikke se direkte på Solen?|Det kan skade øjnene|Det gør forsøget forkert|Det gør Solen svag|Man kan ikke se skyggen|Se kun på skyggen.
Du tegner pindens skygge med kridt hver time. Hvad kan du bagefter?|Se, hvordan skyggen bevæger sig|Gætte på, hvad dagen i går var|Måle Solens størrelse i cm|Måle Månens afstand til Jorden|Kridtstreger viser bevægelsen.
Du har målt skyggen fra en pind hele dagen. Hvorfor er det en god idé at gøre det igen en anden dag?|For at se, om det går på samme måde|For at skifte pind og få en ny|For at få solen til at skinne mere|Fordi læreren siger, at man altid skal|Tænk på, om vejret kan påvirke.`,
gaade:`Jeg er den tænkte linje, som Jorden drejer rundt om.|Aksen|Skyggen|Døgnet|Solen
Jeg er 24 timer lang. Jeg indeholder en dag og en nat.|Et døgn|Et år|En måned|En uge
Jeg opstår, når lyset ikke kan komme igennem en ting.|Skyggen|Dagen|Solen|Lyset
Jeg kan vise tiden ved hjælp af en pind og en skygge.|Soluret|Termometeret|Kompasset|Linealen
Jeg er stedet, hvor himlen møder havet.|Horisonten|Aksen|Døgnet|Fasen`,
hvem:`Jeg er det, at Jorden drejer rundt om sin egen akse.|Rotationen|Kredsløbet|Årstiden|Skyggen
Jeg er Jordens vej rundt om Solen.|Kredsløbet|Rotationen|Skyggen|Døgnet
Jeg er skyggens retning i forhold til Solen.|Væk fra Solen|Mod Solen|Op mod Månen|Ind i Jorden
Jeg er, hvor højt Solen står over horisonten.|Solhøjden|Aksen|Døgnet|Rotationen`,
sf:`Jorden roterer en gang hvert døgn.|S|Det giver dag og nat.
Solen bevæger sig rundt om Jorden hver dag.|F|Det er Jorden, der roterer.
Skyggen er kortest, når Solen står højest.|S|Det er midt på dagen.
Skyggen peger mod Solen.|F|Den peger væk fra Solen.
Når det er dag i Danmark, kan det være nat i Australien.|S|Landene vender mod hver sin side.
Månen kredser om Jorden på et døgn.|F|Det tager cirka en måned.
Et solur bruger skyggen til at vise tiden.|S|Skyggen flytter sig.
Årstiderne skyldes, at Jorden er tæt på Solen om sommeren.|F|De skyldes Jordens hældning.`,
af:{tit:'Skyggen fra en pind en sommerdag (cm)',k0:'Tid',k1:'Skygge (cm)',lab:['kl. 9','kl. 11','kl. 13','kl. 15','kl. 17','kl. 19'],pre:'',nosum:1,ting:'cm',lo:10,hi:60,gen:n=>{const m=rnd(8,16);return [0,1,2,3,4,5].map(i=>m+14*Math.abs(i-2)+rnd(0,4))},pic:{s:[5,5],lo:[1,1],hi:[7,7]},e:'📏',mx:'Hvornår var skyggen længst?',mn:'Hvornår var skyggen kortest?',all:'ved alle målingerne',kp:['Ved','målinger'],V:l=>`Hvor lang var skyggen ${l}?`,D:(a,b)=>`Hvor mange cm længere var skyggen ${a} end ${b}?`,R:'Hvor mange cm er der mellem den længste og den korteste skygge?',kq:K=>`Ved hvor mange målinger var skyggen længere end ${K} cm?`}}});
/* ===== Del 10: Danmark og verden, affald og klima, undersøg som en forsker ===== */
SK[10]={p:'Skriv om, hvad du selv kan gøre for at passe på miljøet og klimaet. Skriv om affald, strøm og transport, og hvad du kan undersøge som en forsker.',b:['Jeg har skrevet mindst to ting, jeg kan gøre for miljøet.','Jeg har skrevet, hvordan man sorterer affald.'],a:['Jeg har beskrevet en lille fair test, jeg kunne lave.','Jeg har brugt mindst tre fagord fra delen.']};
DEL(10,{sk:'njord',ids:['n3_dk',null,'n3_kl',null,'n3_fo'],
t:['Opdag: Danmark og verden','Lær fagordene: Affald og klima','Øv dig: Affald og klima','Sortér: Hvor skal affaldet hen?','Undersøg som en forsker: Fra spørgsmål til svar','Aflæs: Affald på skolen','Hav det sjovt: Danmark, verden og miljø','Skriv selv: Mig og miljøet'],
tA:['Opdag: Fair test og målinger','Lær fagordene: At undersøge','Øv dig: Faktorer og data','Sortér: Ændre, måle eller holde ens?','Undersøg som en forsker: Planlæg en fair test','Aflæs: Mønstre i data','Hav det sjovt: Forskere','Skriv selv: Min undersøgelse'],
B:{th:'Tænk på, hvad du ved om Danmark, verden, affald og klima.',sh:'Tænk på, hvad tingen er lavet af, og om den er farlig eller beskidt.',sfh:'Tænk på Danmark, verden og miljøet.',
tx:[['Danmark er et lille land i Europa. Hovedstaden hedder København. Danmark består af halvøen Jylland og mange øer, fx Sjælland, Fyn og Bornholm. Syd for Danmark ligger Tyskland. Verden er delt i syv verdensdele: Europa, Asien, Afrika, Nordamerika, Sydamerika, Oceanien og Antarktis. Et kort viser, hvordan et sted ser ud oppefra.',`Hvad hedder Danmarks hovedstad?|København|Aarhus|Odense|Aalborg|Læs anden sætning.
Hvad er Jylland?|En halvø|En ø|En sø|Et land|Læs tredje sætning.
Hvilket land ligger syd for Danmark?|Tyskland|Sverige|Norge|England|Find sætningen om syd.
Hvor mange verdensdele er der?|Syv|Tre|Tolv|Tyve|Læs sætningen om verdensdele.`],
['Vi sorterer affald, så det kan bruges igen. Madaffald kan blive til biogas og gødning. Papir og pap kan blive til nyt papir. Glas og metal kan smeltes om og blive til nye ting. Plast kan blive til ny plast. Batterier og maling er farligt affald og skal sorteres for sig, fx på genbrugspladsen. Det, der ikke kan genbruges, hedder restaffald, og det bliver brændt. Det bedste er at lave mindre affald og bruge tingene igen.',`Hvad kan madaffald blive til?|Biogas og gødning|Plast og flasker af mange slags|Glas, som man kan drikke af|Papir, som man kan skrive på|Læs anden sætning.
Hvordan skal batterier sorteres?|Som farligt affald for sig|Som madaffald med bananskræl|Som papir med aviser|Som restaffald med bleer|Læs sætningen om batterier.
Hvad sker der med restaffald?|Det bliver brændt|Det bliver til glas|Det bliver til ny plast|Det bliver til mad|Læs sætningen om restaffald.
Hvad er det bedste at gøre med affald?|At lave mindre af det|At smide mere ud|At grave det ned|At sende det til havet|Læs sidste sætning.`],
['Vejret er, hvordan det er i dag. Klimaet er, hvordan vejret plejer at være over mange år. Når vi brænder olie, kul og gas, kommer der CO2 i luften. CO2 holder på varmen, så Jorden bliver varmere. Det kaldes global opvarmning. Vi kan hjælpe klimaet ved at cykle, spare strøm og bruge vindmøller og solceller. Træer optager CO2.',`Hvad er klima?|Hvordan vejret plejer at være over mange år|Vejret i dag, når man ser ud ad vinduet|Vejret i morgen, som i vejrudsigten|En regnbue efter et kraftigt regnvejr|Læs anden sætning.
Hvad kommer der i luften, når vi brænder olie og kul?|CO2|Sne|Sand|Lys|Læs tredje sætning.
Hvad kan hjælpe klimaet?|At cykle i stedet for at køre bil|At lade lyset være tændt hele dagen|At køre mere i bil til skole|At smide mere ud og bruge mere|Læs sætningen om at hjælpe klimaet.
Hvad optager træer?|CO2|Sne|Kød|Plast|Læs sidste sætning.`]],
ord:`affald|ting, vi smider ud|Vi sorterer vores ___.|restaffald,farligt affald
genbrug|at bruge noget igen eller lave det om til noget nyt|Gamle flasker kan blive til nyt glas ved ___.
restaffald|affald, der ikke kan genbruges|Bleer hører til ___.|affald
farligt affald|affald, der kan skade mennesker og natur, fx batterier|Maling er ___.|affald
biogas|gas, der laves af madaffald|Af madaffald kan man lave ___.
klima|hvordan vejret plejer at være over mange år|Danmark har et mildt ___.
CO2|luftart, der holder på varmen og kommer fra olie og kul|Benzinbiler udleder ___.
global opvarmning|at Jorden langsomt bliver varmere|CO2 er med til at give ___.|klima
verdensdel|stort område på Jorden, fx Europa eller Asien|Asien er en ___.|halvø
halvø|land med vand på tre sider|Jylland er en ___.`.replace(/CO2/g,'CO2'),
oev:`Hvad hedder Danmarks hovedstad?|København|Aarhus|Odense|Aalborg
Hvilken verdensdel ligger Danmark i?|Europa|Asien|Afrika|Antarktis
Hvad er en ø?|Land med vand hele vejen rundt|Vand med land hele vejen rundt|En lang flod|Et bjerg i havet
Hvad er den største ø i Danmark?|Sjælland|Fyn|Bornholm|Læsø
Hvad er en å?|Vand, der løber i naturen|Et højt bjerg med sne på toppen|En stor skov med mange træer|En ø i havet med sandstrand
Hvad viser et kort?|Hvordan et sted ser ud oppefra|Hvad klokken er i hele verden|Hvordan vejret bliver i næste uge|Hvor gammel en stor by er
Hvor er det koldest på Jorden?|Ved polerne|Ved ækvator|I ørkenen|I regnskoven
Hvad er det største hav på Jorden?|Stillehavet|Nordsøen|Østersøen|Middelhavet
Hvorfor sorterer vi affald?|Så det kan blive til nye ting|Så skraldespanden bliver tung|Så det lugter bedre|Så skraldemanden får mere at lave
Hvad gør du med en dåse med pant?|Afleverer den i butikken|Smider den i naturen, hvor ingen ser det|Brænder den i en bålplads|Graver den ned i haven og glemmer den
Hvad kan gamle plastikflasker blive til?|Ny plast|Æbler|Træer|Vand
Hvorfor er plast i havet et problem?|Dyr kan spise det eller blive fanget i det|Det gør havet meget varmere om sommeren|Det gør havet mere salt, så fiskene dør|Det får fiskene til at vokse hurtigere
Hvad kan du gøre for at spare på strømmen?|Slukke lyset, når du går|Lade computeren stå tændt|Åbne køleskabet tit|Tænde alle lamper
Hvad betyder genbrug?|At bruge ting igen|At smide alt ud|At købe nyt hver dag|At brænde affald
Hvad er bedst at have med på indkøb?|En stofpose, man kan bruge igen|En ny plastikpose hver eneste gang|Ingenting, så man må bære det hele i hånden|En papkasse, man smider ud efter brug
Hvad kan du gøre med legetøj, du ikke bruger mere?|Give det videre|Smide det i naturen|Brænde det|Gemme det i fryseren`,
sort:`bananskrællen|madaffald|🍌
æbleskroget|madaffald|🍎
kaffegrumsen|madaffald
avisen|papir|📰
den gamle tegning|papir
kuverten|papir|✉️
den tomme shampooflaske|plast|🧴
yoghurtbægeret|plast
sandspanden|plast
parfumeflasken|glas
vinflasken|glas|🍾
olivenkrukken|glas
konservesdåsen|metal|🥫
makreldåsen|metal
cykelkæden|metal
batteriet|farligt affald|🔋
malingen|farligt affald
neglelakken|farligt affald|💅
bleen|restaffald
støvsugerposen|restaffald
den brugte vatpind|restaffald`,
sp:'Hvordan skal <b>{x}</b> sorteres?',sv:c=>c==='farligt affald'?'Hvilken af disse er <b>farligt affald</b>?':`Hvilken af disse sorteres som <b>${c}</b>?`,
fors:`Hvad er det første, du gør, når du vil undersøge noget?|Stiller et spørgsmål|Skriver konklusionen|Rydder op|Gætter resultatet bagefter|Man starter med at undre sig.
Du vil se, om en bold hopper højere fra 1 m end fra 2 m. Hvad kaldes dit gæt, før du prøver?|En hypotese|Et resultat|En konklusion|En fejl|Gættet kommer først.
Du undersøger, om en bold hopper højere, når den tabes højere fra. Hvad skal være ens hver gang?|Bolden og underlaget|Højden, bolden tabes fra|Hvor højt bolden hopper|Tidspunktet for gættet|I et forsøg skal næsten alt være ens.
Du måler, hvor højt en bold hopper, og skriver tallene i en tabel. Hvad er fordelen?|Det er nemt at sammenligne tallene|Tallene bliver højere, når man skriver dem|Man behøver ikke at måle noget som helst|Man kan ændre tallene, hvis de ikke passer|Tænk på overblikket.
En bold hoppede højere, når den blev tabt fra 2 m, end når den blev tabt fra 1 m. Hvad er konklusionen?|Jo højere man taber bolden fra, jo højere hopper den|Jo højere man taber bolden fra, jo lavere hopper den|Højde har ingen betydning for hoppet|Bolden hopper lavere fra to meter|Konklusionen følger af tallene.
Du måler, hvor højt en bold hopper. Hvorfor gentager du målingen flere gange?|Så resultatet bliver sikrere|Så det tager meget længere tid|Så bolden bliver varm og blød|Så du kan skifte bold hver gang|Tænk på tilfældigheder.
Hvem skal være med, hvis forsøget bruger varme, ild eller kemikalier?|En voksen|Ingen|En kammerat på din egen alder|Din bamse|Tænk på sikkerhed.
Hvilket redskab bruger du til at måle, hvor højt en bold hopper?|En lineal eller et målebånd|Et termometer, der måler varme|En vægt, der måler tyngde|Et stopur, der måler tid|Hvad måler længde?`,
gaade:`Jeg er et lille land i Europa. Min hovedstad hedder København.|Danmark|Sverige|Norge|Tyskland
Jeg er land med vand på tre sider. Jylland er et eksempel på mig.|En halvø|En ø|En sø|Et bjerg
Jeg er det, du gør med affald, for at det kan blive til nye ting.|Sorterer|Gemmer|Smider i naturen|Brænder
Jeg er luftarten, der holder på varmen og kommer fra olie og kul.|CO2|Ilt|Sne|Kvælstof
Jeg viser, hvordan et sted ser ud oppefra.|Et kort|En klokke|Et termometer|En vægt`,
hvem:`Jeg er de to ting, der laves af madaffald. Den ene giver energi, den anden giver næring til jorden.|Biogas og gødning|Plast og glas|Sne og regn|Papir og pap
Jeg er det, der sker, når du giver tøj og legetøj videre i stedet for at smide det ud.|Genbrug|Forbrug|Madspild|Forurening
Jeg er farligt affald og skal sorteres for sig. Jeg har plus og minus.|Batteriet|Papiret|Banansskrællen|Plastikflasken
Jeg er et stort område på Jorden, fx Europa og Asien.|En verdensdel|En ø|En å|En sø`.replace('Banansskrællen','Bananskrællen'),
sf:`Danmark er et stort land i Europa.|F|Danmark er et lille land.
Jylland er en halvø.|S|Der er vand på tre sider.
Madaffald kan blive til biogas.|S|Det kan også blive til gødning.
Batterier må smides i restaffaldet.|F|De er farligt affald og skal sorteres for sig.
Træer optager CO2.|S|De bruger det til at lave sukker.
Vi har seks verdensdele.|F|Man siger syv.
Man kan spare strøm ved at slukke lyset.|S|Når man forlader et rum.
Plast forsvinder af sig selv på en uge i naturen.|F|Det tager mange hundrede år.`,
af:{tit:'Affald på skolen på en uge (kg)',k0:'Slags affald',k1:'Kg',lab:['madaffald','papir','plast','glas','metal','restaffald'],pre:'',ting:'kg',lo:2,hi:20,e:'♻️',mx:'Hvilken slags affald var der mest af?',mn:'Hvilken slags affald var der mindst af?',all:'i alt',kp:['Af','slags affald'],V:l=>`Hvor mange kg ${l} var der?`,D:(a,b)=>`Hvor mange kg mere ${a} end ${b} var der?`,S2:(a,b)=>`Hvor mange kg ${a} og ${b} var der tilsammen?`,T:'Hvor mange kg affald var der i alt?',kq:K=>`Af hvor mange slags var der mere end ${K} kg?`,pic:{s:[2,3],lo:[1,1],hi:[7,7]}}},
A:{th:'Tænk på, hvordan en fair test og en tabel hjælper dig.',sh:'Tænk på, hvad man ændrer, måler eller holder ens.',sfh:'Tænk på fair test, tal og konklusioner.',
tx:[['En fair test er et forsøg, hvor man kun ændrer én ting. Det, man ændrer, kaldes den ændrede faktor. Det, man måler, kaldes den målte faktor. Alt andet holdes ens. Det kaldes de faste faktorer. Vil man undersøge, hvilken papirflyver der flyver længst, kan man ændre vingernes form, måle flyvelængden og holde papiret, kastestyrken og stedet ens. Man gentager forsøget flere gange og regner et gennemsnit.',`Hvor mange ting ændrer man i en fair test?|Kun én|Alle ting|Ingen ting|To ting|Læs første sætning.
Hvad kaldes det, man måler?|Den målte faktor|Den ændrede faktor|De faste faktorer|Hypotesen|Læs tredje sætning.
Hvad er en fast faktor i papirflyverforsøget?|Papiret|Vingernes form|Flyvelængden|Resultatet|Læs sætningen om at holde ens.
Hvorfor gentager man forsøget flere gange?|For at få et mere pålideligt resultat|For at forsøget varer længere tid|For at skifte flyver hele tiden|For at få flere tal at glemme bagefter|Én måling kan være tilfældig.`],
['En tabel og et søjlediagram kan vise tal tydeligt. I en tabel står målingerne i rækker. I et søjlediagram viser søjlens højde størrelsen. Et mønster er noget, der går igen, fx at tallene stiger, når man ændrer noget. Gennemsnittet finder man ved at lægge alle tal sammen og dele med antallet af tal. En konklusion skal passe til resultaterne. Hvis man kun har prøvet forsøget få gange, skal man være forsigtig med at konkludere.',`Hvad viser højden af en søjle?|Størrelsen af tallet|Antal søjler i diagrammet|Farven på tallet og søjlen|Navnet på forsøget og dagen|Læs tredje sætning.
Hvordan finder man et gennemsnit?|Lægger tallene sammen og deler med antallet|Trækker tallene fra hinanden og deler|Ganger det mindste med det største tal|Tager det mindste tal og det største tal|Læs sætningen om gennemsnit.
Hvad er et mønster?|Noget, der går igen i tallene|Et tilfældigt tal uden betydning|En fejl, der er sluppet ind i tabellen|En farve, der bruges i diagrammet|Læs fjerde sætning.
Hvad skal en konklusion passe til?|Resultaterne|Hypotesen alene|Lærerens mening|Et ønske|Læs næstsidste sætning.`]],
ord:`fair test|forsøg, hvor man kun ændrer én ting|I en ___ ændrer man kun én ting.
ændret faktor|det, man ændrer med vilje i et forsøg|Jeg giver planterne forskelligt lys. Lyset er en ___.
målt faktor|det, man måler i et forsøg|Jeg måler, hvor højt bolden hopper. Hoppets højde er en ___.
fast faktor|noget, der holdes ens i hele forsøget|Jeg giver alle planterne lige meget vand. Vandmængden er en ___.
hypotese|et begrundet gæt, før man undersøger|Før forsøget skriver jeg en ___: Jeg tror, at planten vokser bedst i lys.
resultat|de tal og iagttagelser, man får af forsøget|Når jeg har målt, skriver jeg mit ___ i tabellen.|gennemsnit,mønster
konklusion|det, man finder ud af ud fra resultaterne|Til sidst i forsøget skriver jeg en ___: Lys hjalp planten.
gennemsnit|summen af tallene delt med antallet af tal|Tallene 4, 6 og 8 har et ___ på 6.
mønster|noget, der går igen i data|Jeg kan se et ___: tallene stiger.`,
oev:`Hvad er en fair test?|Et forsøg, hvor man kun ændrer én ting|Et forsøg, hvor man ændrer alt på én gang|Et forsøg uden nogen form for måling|Et forsøg uden noget som helst resultat|Tænk på, hvad ordet fair betyder.
Du vil undersøge, om en bil kører længere ned ad en høj rampe. Hvad ændrer du?|Rampens højde|Bilen|Underlaget|Hvem der kigger|Det er den ændrede faktor.
Du undersøger, om en bil kører længere ned ad en høj rampe. Hvad måler du?|Hvor langt bilen kører|Rampens højde over gulvet|Bilens farve og størrelse|Underlaget, bilen kører på|Det er den målte faktor.
Du undersøger, om en bil kører længere ned ad en høj rampe. Hvad skal være ens hver gang?|Bilen og underlaget|Rampens højde|Hvor langt bilen kører|Resultatet|Det er de faste faktorer.
Hvad er gennemsnittet af 4, 6 og 8?|6|4|8|18|Læg sammen og del med tre.
Hvad er gennemsnittet af 10 og 20?|15|10|20|30|Læg tallene sammen, og del med to.
Hvad viser et søjlediagram?|Hvor stor hver måling er|Hvordan vejret bliver i morgen|Hvem der vinder, når man spiller|Hvilke ord der rimer på hinanden|Tænk på højden.
Hvad er et mønster i tallene 2, 4, 6, 8?|De stiger med 2 hver gang|De er alle sammen ulige tal|De falder med 2 hver gang|De er tilfældige, uden mønster|Se på forskellen mellem tallene.
Hvad er en god konklusion, hvis planten i lys fik 10 blade og planten i mørke fik 3 blade?|Lys hjalp planten med at få blade|Mørke hjalp planten med at få blade|Planter får lige mange blade i lys og mørke|Planter får slet ingen blade uden jord|Sammenlign tallene.
Hvorfor skal konklusionen passe til resultaterne?|Så den ikke bare er et gæt|Så den bliver kort|Så alle bliver enige|Så man slipper for at skrive|Tænk på at være ærlig.
Hvorfor skriver man ned, hvordan forsøget blev lavet?|Så andre kan gentage det|Så det ser pænt ud på papiret|Så man kan skjule sine fejl|Så man kan snyde med tallene|Andre skal kunne lave det samme.
Hvad kan gøre et forsøg upålideligt?|At man kun prøver én gang|At man bruger samme redskab hver gang|At man gentager forsøget|At man skriver tal ned|Tænk på tilfældigheder.`,
sort:`tabehøjden i bold-forsøget|det, jeg ændrer
hoppets højde i bold-forsøget|det, jeg måler
selve bolden i bold-forsøget|det, jeg holder ens
mængden af lys i plante-forsøget|det, jeg ændrer
plantens højde i plante-forsøget|det, jeg måler
mængden af vand i plante-forsøget|det, jeg holder ens
underlaget i is-forsøget|det, jeg ændrer
smeltetiden i is-forsøget|det, jeg måler
isterningens størrelse i is-forsøget|det, jeg holder ens`,
sp:'Hvilken rolle har <b>{x}</b>?',sv:c=>`Hvilken af disse er <b>${c}</b>?`,si:'<b>Bold-forsøget:</b> Hopper en bold højere, når den tabes højere fra?<br><b>Plante-forsøget:</b> Hvor høj bliver en plante i meget og i lidt lys?<br><b>Is-forsøget:</b> På hvilket underlag smelter en isterning hurtigst?',
fors:`Du vil undersøge, om en papirflyver flyver længere med store vinger end med små. Hvad ændrer du?|Vingernes størrelse|Papirets kvalitet og størrelse|Kastestyrken, som er den samme|Stedet, som er det samme|Kun én ting ændres.
Du undersøger, om en papirflyver flyver længst med store eller små vinger. Hvad skal du holde ens?|Papiret, kastestyrken og stedet|Vingernes størrelse på flyverne|Hvor langt papirflyverne flyver|Kun farven på papiret|Alt andet end vingerne skal være ens.
Du undersøger, hvor langt en papirflyver flyver. Hvad bruger du til at måle længden?|Et målebånd|Et termometer|Et stopur|En vægt|Hvad måler længde?
Du kaster hver papirflyver tre gange og skriver flyvelængderne ned. Hvorfor?|For at få et mere sikkert resultat|For at få flere flyvere at kaste|For at skifte papir hver gang|For at gøre det så svært som muligt|Ét kast kan være tilfældigt.
Papirflyvere med store vinger fløj 4, 5 og 6 m. Flyvere med små vinger fløj 3, 3 og 4 m. Hvad er gennemsnittet for store vinger?|5 m|6 m|15 m|4 m|Læg tallene sammen og del med tre.
Papirflyvere med store vinger fløj 4, 5 og 6 m. Flyvere med små vinger fløj 3, 3 og 4 m. Hvad er konklusionen?|Store vinger fløj længst i dette forsøg|Små vinger fløj længst i alle forsøg|Vingerne betyder ikke noget for flyvningen|Papiret var forkert, derfor fløj de skævt|Hvilke flyvere har de største tal?
Hvorfor bør du være forsigtig med at konkludere, hvis du kun har kastet hver papirflyver én gang?|Resultatet kan være tilfældigt|Man må kun kaste én gang i alt|Papiret er for let til at flyve|Solen skinner og forstyrrer målingen|Mange målinger giver sikrere resultat.
Du har undersøgt papirflyvere med store og små vinger. Hvad kan du undersøge næste gang for at blive klogere?|Om en anden vingeform ændrer resultatet|Om flyveren kan synge|Hvor gammelt papiret er blevet|Hvem der har lavet den første flyver|Tænk på næste spørgsmål.`,
gaade:`Jeg er det ene, du gør forskelligt med vilje i en fair test.|Den ændrede faktor|Den målte faktor|Konklusionen|Gennemsnittet
Jeg er det, du aflæser og skriver ned i en fair test.|Den målte faktor|Den ændrede faktor|Hypotesen|Fejlen
Jeg er et gæt, du laver, før du undersøger noget.|Hypotesen|Konklusionen|Resultatet|Gennemsnittet
Jeg er det, du får, når du lægger tal sammen og deler med antallet af tal.|Gennemsnittet|Mønstret|Hypotesen|Forskellen
Jeg er det, der går igen i tallene, fx at de stiger.|Mønstret|Fejlen|Fladen|Faktoren`,
hvem:`Jeg er noget, der holdes ens i hele forsøget.|En fast faktor|En målt faktor|En ændret faktor|En hypotese
Jeg er det, du skriver til sidst, ud fra resultaterne.|Konklusionen|Hypotesen|Spørgsmålet|Redskabet
Jeg viser tal som høje og lave kasser, så de er lette at sammenligne.|Et søjlediagram|Et termometer|Et kompas|En kontakt
Jeg er et forsøg, hvor man kun ændrer én ting.|En fair test|En gætteleg|En leg|En tegning`,
sf:`I en fair test ændrer man kun én ting.|S|Alt andet skal holdes ens.
Gennemsnittet af 2 og 4 er 3.|S|Læg sammen og del med to.
En konklusion må gerne være anderledes end resultaterne.|F|Den skal passe til resultaterne.
Man skal gentage en måling for at få et mere sikkert resultat.|S|Én måling kan være tilfældig.
Et søjlediagram viser størrelser med søjlernes højde.|S|Jo højere søjle, desto større tal.
En hypotese skrives efter forsøget.|F|Den skrives før forsøget.
I en fair test må man ændre flere ting på én gang.|F|Man ændrer kun én.
Et mønster i data er noget, der går igen.|S|Fx at tallene stiger.`,
af:{tit:'Boldens hop i cm for forskellige tabehøjder',k0:'Tabt fra',k1:'Hop (cm)',lab:['50 cm','75 cm','100 cm','125 cm','150 cm','175 cm'],pre:'',nosum:1,ting:'cm',lo:30,hi:110,asc:1,gen:n=>{const k=rnd(55,72)/100;return [50,75,100,125,150,175].slice(0,n).map(h=>Math.round(h*k)+rnd(-1,1))},I:v=>`Fra hvilken højde blev bolden tabt, da den hoppede ${v} cm op?`,pic:{s:[10,10],lo:[3,3],hi:[11,11]},e:'⚽',mx:'Fra hvilken højde hoppede bolden højest?',mn:'Fra hvilken højde hoppede bolden lavest?',all:'ved alle højderne',kp:['Fra','højder'],V:l=>`Hvor højt hoppede bolden, når den blev tabt fra ${l}?`,D:(a,b)=>`Hvor mange cm højere hoppede bolden fra ${a} end fra ${b}?`,R:'Hvor mange cm er der mellem det højeste og det laveste hop?',kq:K=>`Fra hvor mange højder hoppede bolden højere end ${K} cm?`}}});
TF.regHaefte(PB,PA,{sid:'nat',grade:3,old:'ng3',id:'ng3',prefix:'n3',title:'3. klasse',temaB:'Dyr, planter, krop, stoffer, strøm, rummet og undersøgelser',temaA:'Avanceret natur/teknologi: nøgler, varme, tilstande, Jordens rotation og fair test'});
TF.NH[3]={B:PB,A:PA};
})();

/* Tusindfryd: Læsning 3. klasse som hæfte (Basis og Avanceret), 10 dele á 8 sider.
   Basis = Fælles Mål efter 4. klasse (3. klasse-delen): tekster på 10-20 sætninger, eventyr, fagtekster, på/mellem/bag linjerne, ordforråd.
   Avanceret = sværere (ca. Year 3 reading): længere tekster med flere afsnit, genrer, sammenligning af tekster, faste udtryk, forfatterens hensigt.
   Rytme i hver del: 1 Tekst 1 · 2 Ordforråd · 3 Læs mellem linjerne · 4 Tekst 2 · 5 Bag linjerne · 6 Læsestrategier · 7 Hav det sjovt · 8 Skriv selv og repetition.
   Teksterne, spørgsmålene og banker er selvskrevne. Eventyrene (Prinsessen på ærten m.fl.) kommer fra 04b_laes.js. */
(function(){
const TF=(typeof window!=="undefined"?window:globalThis).TF;
const {pick,shuffle,q}=TF;
const LA=TF.LAES,LG=TF.LGEN,tale=LA.tale,mkq=LA.mk;
const nm=(n,f)=>{Object.defineProperty(f,'name',{value:n});return f};
const P=t=>`<p>${t}</p>`;
const hintO=TF.RTYPE.o.hint;

/* ---------- Opgavetyper ---------- */
/* Bank: items har niveauet først. L1-2 i Basis, L3 i Avanceret. */
const bankGen=(name,items,make)=>{const g=nm(name,(L,t,seen)=>{const pool=items.filter(i=>i[0]<=L),top=pool.filter(i=>i[0]===L);return make((top.length&&Math.random()<.7)?pick(top):pick(pool))});g.pool=L=>items.filter(i=>i[0]<=L).length;return g};
/* Lille tekst med ét spørgsmål: [lvl,tekst,spørgsmål,rigtigt,forkert,forkert,forkert,forklaring] */
const mic=(name,items,rtype,hint)=>bankGen(name,items,i=>q.mc(i[2],i[3],[i[4],i[5],i[6]],{reading:P(i[1]),rtype,hint,explain:i[7]||''}));
/* Strategi: tekst og fast spørgsmål: [lvl,tekst,rigtigt,forkert,forkert,forkert,forklaring] */
const strat=(name,prompt,items,rtype,hint)=>bankGen(name,items,i=>q.mc(prompt,i[2],[i[3],i[4],i[5]],{reading:P(i[1]),rtype,hint,explain:i[6]||''}));
/* Fakta eller mening: [lvl,sætning,1=fakta/0=mening,forklaring] */
const faktaMening=(items)=>bankGen('faktaMening',items,i=>q.mc(`Er det fakta eller mening? <b>»${i[1]}«</b>`,i[2]?'Fakta':'Mening',[i[2]?'Mening':'Fakta'],{count:2,rtype:'m',hint:'Kan man tjekke det ved at måle, tælle eller slå det op? Eller er det noget, som hver person kan synes noget forskelligt om?',explain:i[3]||''}));
/* Ord fra delens tema: [lvl,ord,rigtigt,forkert,forkert,forkert,sætning] */
const ordTema=(d,items)=>bankGen('ordTema'+d,items,i=>q.mc(`Hvad betyder <b>${i[1]}</b>?`,i[2],[i[3],i[4],i[5]],{reading:P(LA.mark(i[6],i[1])),rtype:'o',word:i[1],hint:hintO,explain:`Sætningen er: »${i[6]}«`}));

/* ---------- Egne tekster (delt mellem Basis og Avanceret; Basis niveau 1-2, Avanceret niveau 3) ---------- */
/* Del 3: Dyr og natur */
const T_NUK=tale('h3_nuk','Egernet Nuk',{
1:[[`Egernet Nuk bor i et højt træ. Det er efterår. Nuk samler nødder fra jorden. Hun gemmer dem i et hul i træet. Så har hun mad til vinteren. Til sidst smiler Nuk og gaber.`,[
 ['l','Hvor bor Nuk?','I et højt træ','I en lille hule','I et gammelt hus','Under en sten'],
 ['l','Hvad samler Nuk fra jorden?','Nødder','Bær','Pinde','Blomster og blade'],
 ['l','Hvilken årstid er det?','Efterår','Forår','Sommer','Vinter og sne'],
 ['o:samler','','Tager mange ting og gemmer dem','Kaster ting langt væk fra sig','Spiser alt hurtigt','Maler alle ting i huset i flotte farver','At samle er at tage mange ting sammen.'],
 ['o:gemmer','','Putter noget et sikkert sted','Smider noget ud i skraldespanden','Kigger på noget','Finder noget igen og igen','At gemme er at lægge noget, så man kan finde det senere.'],
 ['m','Hvorfor gemmer Nuk nødderne?','Hun skal have mad om vinteren','Hun vil lege med dem','Hun synes ikke om nødder og kogler','Hun vil give dem væk','Der står, at hun så har mad til vinteren.'],
 ['m','Hvorfor gaber Nuk til sidst?','Hun er træt efter arbejdet','Hun er meget sulten','Hun er bange for noget i skoven','Hun har lige spist','Man gaber, når man er træt. Nuk har arbejdet hele dagen.'],
 ['m','Hvad sker der nok, når vinteren kommer?','Nuk spiser nødderne fra sit hul','Nuk flyver sydpå','Nuk bygger et nyt hus af sne','Nuk finder nye blade til sin rede','Hun har gemt nødderne, så hun har mad.'],
 ['b','Hvordan har Nuk det til sidst?','Glad og tilfreds','Vred og sulten','Bange og helt alene','Ked af det','Hun smiler. Så er hun glad for dagens arbejde.'],
 ['b','Hvad kan historien lære os?','Det er klogt at tænke på senere','Man skal sove hele dagen','Nødder smager bedst om sommeren','Egern er bange for kulde','Nuk gemmer mad, før vinteren kommer. Det er at tænke langt frem.'],
]]],
2:[[`Det er blevet efterår, og bladene falder fra de store træer. Egernet Nuk har travlt. Hele dagen løber hun rundt i skoven og leder efter nødder og kogler. Hver gang hun finder en nød, graver hun den ned i jorden. Nogle gange gemmer hun den i et hul i et gammelt træ. Når Nuk er færdig, sætter hun sig på en gren og pudser sin buskede hale. Så smiler hun, selvom hun er helt udmattet.`,[
 ['l','Hvad leder Nuk efter?','Nødder og kogler','Svampe og bær','Orme og snegle i jorden','Blade og pinde'],
 ['l','Hvor gemmer Nuk nogle af nødderne?','I et hul i et gammelt træ','Under sin seng i huset','I en gammel kasse i skuret','Nede i søen'],
 ['l','Hvad gør Nuk, når hun er færdig?','Sætter sig på en gren og pudser sin hale','Går hjem og lægger sig til at sove i sengen','Klatrer op i toppen og råber højt','Svømmer i åen'],
 ['o:travlt','','Har meget at lave','Har lyst til at sove','Har det meget sjovt','Er helt alene','At have travlt er at have mange ting, man skal nå.'],
 ['o:udmattet','','Meget, meget træt','Meget, meget sulten','Meget glad','Meget bange','Udmattet er mere end træt. Man har slet ikke mere kræfter.'],
 ['m','Hvorfor graver Nuk nødderne ned?','Så hun kan finde dem, når der er mindre mad','Så de kan vokse til store træer med det samme','Fordi hun ikke kan lide nødder','Fordi jorden er varm','Egern gemmer mad til de tider, hvor der er mindre at finde.'],
 ['m','Hvad fortæller det, at bladene falder?','At vinteren snart kommer','At det er midt om sommeren','At det er blevet forår','At det snart bliver varmt','Bladene falder om efteråret, og så er der ikke langt til vinter.'],
 ['m','Hvorfor smiler Nuk, selvom hun er udmattet?','Hun er glad for, at arbejdet er klaret','Hun har lige fundet en skat','Hun synes, det er helt rigtigt at være træt','Hun har glemt, at hun er træt','Man kan godt være træt og glad på samme tid.'],
 ['b','Hvad tænker Nuk nok, mens hun pudser sin hale?','Nu er jeg klar til vinteren','Jeg vil aldrig samle nødder igen','Jeg har glemt, hvor jeg bor','Jeg er bange for træerne','Hun smiler, og arbejdet er klaret.'],
 ['b','Hvad vil teksten gerne fortælle os?','Man kan være glad for at have gjort sit arbejde','Man skal altid løbe hurtigt','Egern kan ikke lide at samle nødder om efteråret','Efteråret er en kedelig og trist tid','Nuk er træt, men tilfreds. Det er historiens hovedtanke.'],
]]],
3:[[`Skoven lugtede af våd jord og svampe. Det var sidst i oktober, og morgenerne var blevet kolde. Egernet Nuk havde været oppe, siden solen stod op. Hun havde allerede gemt fjorten nødder, og hun var slet ikke færdig. »Ét hul her, ét hul dér,« mumlede hun, mens hun gravede. Nede på stien gik en lille dreng med sin far. »Se, et egern!« hviskede drengen. Nuk stivnede, med en nød i munden, og holdt øje med dem. Først da de var gået videre, turde hun bevæge sig igen. Hun løb op i det gamle bøgetræ og krøb ind i sit rede, som hun havde bygget af kviste og mos. Indeni var det lunt og tørt. Hun lagde sig til rette og lukkede øjnene. Der var stadig mange nødder tilbage at gemme, men det måtte vente til i morgen. Hun var sikker på, at hun nok skulle nå det, inden sneen faldt.`,[
 ['l','Hvor mange nødder havde Nuk gemt?','Fjorten','Fire','Fyrre','Fjorten hundrede'],
 ['l','Hvad var Nuks rede bygget af?','Kviste og mos','Strå, sten og jord','Blade og ler','Fjer og uld'],
 ['l','Hvad gjorde Nuk, da drengen og hans far kom?','Hun stod helt stille og holdt øje','Hun løb ned til dem','Hun kastede nødder efter dem i vrede','Hun gemte sig i et hul i jorden'],
 ['o:stivnede','','Stod helt stille','Faldt ned fra grenen','Begyndte at synge','Løb væk','At stivne er at blive helt stille og stiv, fx af skræk.'],
 ['o:mumlede','','Sagde noget lavt og utydeligt','Råbte meget højt og klart','Sang en glad sang for hele skoven','Sagde ingenting','At mumle er at tale så lavt, at det er svært at høre.'],
 ['o:lunt','','Rart og varmt','Koldt og vådt','Mørkt og farligt','Højt og blæsende','Lunt betyder blidt varmt, som i en god seng.'],
 ['m','Hvorfor stivnede Nuk, da hun hørte drengen?','Hun blev bange for at blive set','Hun var ved at falde i søvn på grenen','Hun ville gerne lege med ham','Hun havde fundet en svamp','Egern er sky. Hun holdt sig stille, så de ikke kunne se hende.'],
 ['m','Hvorfor hviskede drengen?','Han ville ikke skræmme egernet','Han havde ondt i halsen','Han var vred på sin far og sin mor','Han ville ikke vække faren','Man hvisker, når man ikke vil forstyrre.'],
 ['m','Hvorfor skulle Nuk nå det inden sneen faldt?','Så hun har mad, når der ligger sne','Fordi hun ikke kan grave i sne','Fordi hun ikke kan lide kulde og sne','Fordi drengen ville komme igen','Når der ligger sne, er det svært at finde mad.'],
 ['m','Hvad fortæller det om Nuk, at hun lagde sig til at sove med arbejde tilbage?','Hun var meget træt, men ikke bekymret','Hun var bange for at gemme flere nødder','Hun havde glemt alt om vinteren','Hun ville give op','Hun var sikker på, at hun nok skulle nå det. Så kunne hun sove roligt.'],
 ['b','Hvordan har Nuk det, da hun lukker øjnene?','Hun er tryg og rolig','Hun er vred og urolig','Hun er bange og ensom','Hun er stolt og højrøstet','Reden er lun og tør, og hun er sikker på, at hun nok skal nå det.'],
 ['b','Hvad viser historien om Nuk?','Hun er flittig og tænker langt frem','Hun er doven og glemsom','Hun er modig og vild i skoven','Hun er ond og sur over for alle de andre egern','Hun arbejder hele dagen og planlægger vinteren. Det er at være flittig.'],
]]],
});

const T_VINT=tale('h3_vint','Dyrene om vinteren',{
1:[[`Om vinteren er der koldt og lidt mad. Dyrene klarer det på hver sin måde. Pindsvinet sover hele vinteren. Man siger, at det går i dvale. Svalen flyver langt væk til et varmt land. Egernet har en tyk pels og spiser de nødder, det har gemt.`,[
 ['l','Hvad gør pindsvinet om vinteren?','Det sover','Det flyver væk','Det spiser nødder','Det leger i sneen'],
 ['l','Hvor flyver svalen hen?','Til et varmt land','Ned i jorden under huset','Op på et bjerg','Ud på havet'],
 ['l','Hvad spiser egernet?','Nødder, det har gemt','Græs og blade fra træerne','Fisk fra søen','Sne og is'],
 ['o:dvale','','En meget lang og dyb søvn','En stor og høj bakke i skoven','En kold vind','En ny slags mad','Når et dyr går i dvale, sover det længe og bruger næsten ingen kræfter.'],
 ['o:klarer','','Kommer godt igennem','Er meget bange for noget','Kigger langt efter','Glemmer helt','At klare noget er at komme godt igennem det.'],
 ['m','Hvorfor flyver svalen væk?','Der er for koldt og for lidt mad','Den vil se andre lande','Den er træt af egernet og skoven','Den har mistet sin rede','Om vinteren er der koldt og lidt mad. Det finder svalen i et varmt land.'],
 ['m','Hvorfor har egernet gemt nødder?','Så det har mad om vinteren','Så det kan lege med dem','Så andre dyr ikke kan se dem','Så de bliver varme','Når der er lidt mad, er det klogt at have gemt noget.'],
 ['m','Hvorfor sover pindsvinet hele vinteren?','Så det ikke skal finde mad, når der er lidt','Fordi det er sygt og har ondt i hele kroppen','Fordi det er bange for kulden og sneen','Fordi det er nat hele tiden','Dvale gør, at dyret ikke har brug for så meget mad.'],
 ['b','Hvorfor klarer dyrene vinteren på forskellige måder?','Fordi de er forskellige og har forskellige behov','Fordi de er sure på hinanden','Fordi de ikke kan lide kulde og slet ikke vil ud','Fordi nogle dyr er dummere end andre','Pindsvin, svaler og egern har kroppe og vaner, der er meget forskellige.'],
 ['b','Hvad vil forfatteren gerne fortælle?','At dyr har kloge måder at overleve vinteren på','At vinteren er kedelig og slet ikke noget for dyr','At alle dyr skal flyve langt væk','At pindsvin er dovne','Teksten viser tre dyr, som klarer vinteren på hver sin kloge måde.'],
]]],
2:[[`Når vinteren kommer, bliver det svært for dyrene at finde mad. Derfor har de lært forskellige knep. Pindsvinet sover i et hul under en bunke blade. Dets hjerte slår meget langsomt, så det bruger næsten ingen energi. Mange fugle, for eksempel storken og svalen, flyver til Afrika, hvor der er varmt og masser af insekter. Egernet bliver og får tykkere pels. Det finder de nødder, som det har gemt i efteråret. Frøer graver sig ned i mudderet i bunden af en sø og hviler sig, til foråret kommer.`,[
 ['l','Hvor sover pindsvinet?','I et hul under en bunke blade','I et rede i et træ','Nede i bunden af en stor sø','Under et tykt tæppe af sne'],
 ['l','Hvor flyver storken og svalen hen?','Til Afrika','Til Grønland','Til Island','Til Norge'],
 ['l','Hvad gør frøerne om vinteren?','Graver sig ned i mudderet','Flyver til Afrika','Spiser nødder','Bygger et stort hus af sne'],
 ['o:energi','','Kraft, som kroppen bruger','Et stort og tungt dyr','En slags blad','Noget man kan spise med ske','Energi er den kraft, kroppen bruger til at bevæge sig og holde varmen.'],
 ['o:knep','','Kloge måder at klare noget på','Små huller i jorden og sandet','Tykke vinterjakker','Hårde nødder','Et knep er en smart måde at gøre noget på.'],
 ['m','Hvorfor flyver mange fugle til Afrika?','Der er varmt og masser af insekter','Der er flere træer og blomster end i Danmark','De vil besøge andre fugle','De er bange for pindsvinet','Fugle som svaler spiser insekter. De findes ikke her om vinteren.'],
 ['m','Hvorfor bruger pindsvinet næsten ingen energi i dvale?','Dets krop arbejder meget langsomt','Det spiser hele tiden','Det løber rundt i skoven hele natten','Det ligger i solen','Hjertet slår langsomt, så kroppen bruger meget lidt.'],
 ['m','Hvorfor kan egernet blive, når fuglene flyver væk?','Det har gemt mad og får en tykkere pels','Det kan selv flyve hele vejen til Afrika','Det kan spise sne','Det sover hele vinteren','Teksten siger, at egernet finder sine gemte nødder og får en varm pels.'],
 ['b','Hvorfor er det smart at sove, når der ikke er meget mad?','Så bruger man mindre af sin kraft','Så kan man lege lidt længere om natten','Så kan man glemme sulten','Så bliver man større','Man kan klare sig længe, hvis kroppen næsten ikke bruger energi.'],
 ['b','Hvad viser teksten om dyrene?','De kan tilpasse sig årstiderne','De er alle dovne og trætte om vinteren','De kan ikke lide kulde','De rejser altid sammen','Hvert dyr har et knep, der passer til årstiden.'],
]]],
3:[[`Om vinteren falder temperaturen, og maden bliver sjælden. Dyr, der ikke kan flyve væk eller finde mad under sneen, må tilpasse sig. Pindsvinet går i dvale. Det sover fra november til marts i en rede af blade. Imens falder dets kropstemperatur fra omkring 35 grader til kun få grader, og hjertet slår langsomt. På den måde klarer pindsvinet sig uden mad. Flagermusene gør noget lignende. Andre dyr rejser væk. Storke og svaler er trækfugle. De flyver mange tusind kilometer til Afrika og kommer først tilbage, når foråret er på vej. Et tredje svar er at blive og være forberedt. Egernet får en tykkere pels og hår på ørerne. Det finder sin mad i de depoter, det har anlagt i efteråret. Ikke alle depoter bliver fundet, og så kan nødderne vokse til nye træer.`,[
 ['l','Hvornår sover pindsvinet?','Fra november til marts','Fra marts til juni','Hele året rundt','Kun om natten og om morgenen'],
 ['l','Hvad får egernet om vinteren?','En tykkere pels og hår på ørerne','Hvide fjer og en lang hale','En ny hale','Et lille hus under jorden'],
 ['l','Hvornår kommer trækfuglene tilbage?','Når foråret er på vej','Når sneen falder','Midt om vinteren','Efter en uge eller to'],
 ['o:tilpasse','','Ændre sig, så man passer til noget','Sælge noget billigt til andre dyr i skoven','Flytte langt væk fra sit hjem','Gemme sig for andre','Når dyr tilpasser sig, ændrer de vaner eller krop, så de klarer sig.'],
 ['o:trækfugle','','Fugle, der flyver langt væk om efteråret','Fugle, der kun bor i skoven','Fugle, der slet ikke kan flyve','Fugle, der sover hele dagen og aldrig flyver','Trækfugle trækker, altså flyver, til varmere lande og tilbage igen.'],
 ['o:depoter','','Steder, hvor man gemmer noget','Steder, hvor man sover','Steder, hvor man svømmer og bader','Steder, hvor man leger','Et depot er et lager. Her gemmer egernet sine nødder.'],
 ['m','Hvorfor falder pindsvinets kropstemperatur?','Så det bruger mindre energi','Fordi det er sygt','Fordi det er bange','Fordi hulen er meget varm og tør','Når kroppen bliver kold og langsom, bruger den næsten ingen energi.'],
 ['m','Hvorfor skriver forfatteren, at maden bliver sjælden?','Der er ikke meget mad at finde','Der er alt for meget mad','Dyrene vil ikke spise noget som helst','Maden bliver dyr','Sjælden betyder, at der ikke er mange af dem.'],
 ['m','Hvad har pindsvin og flagermus tilfælles?','De klarer vinteren ved at sove i dvale','De flyver væk til Afrika hver vinter','De får tykkere pels','De graver nødder ned i jorden','Teksten siger, at flagermusene gør noget lignende som pindsvinet.'],
 ['m','Hvordan kan egernets gemmesteder hjælpe skoven?','Glemte nødder kan blive til nye træer','De kan give skoven mere sne','De kan holde træerne varme om vinteren','De kan give fuglene vand','Nødder, der ikke bliver fundet, kan vokse op.'],
 ['b','Hvorfor kalder forfatteren egernets løsning for »et tredje svar«?','Fordi der er tre måder at klare vinteren på','Fordi egernet kommer som nummer tre','Fordi der er tre egern i teksten, ikke to','Fordi vinteren varer i netop tre måneder','Først sover dyr, så rejser de, og nu bliver et dyr og gør sig klar.'],
 ['b','Hvad vil forfatteren gerne, at læseren forstår?','At dyr har mange kloge måder at klare kulden på','At man aldrig må forstyrre dyr om vinteren','At vinteren er farlig for alle mennesker','At fugle er klogere end pindsvin','Teksten forklarer tre forskellige løsninger. Ingen af dem er bedst for alle.'],
]]],
});

/* Del 5: Hverdag og venner */
const T_SAMIRA=tale('h3_samira','Ny i klassen',{
1:[[`Samira er ny i klassen. Hun kender ingen. Hun står alene ved døren. Så kommer Oskar hen til hende. »Vil du lege med os?« spørger han. Samira smiler. Nu har hun en ven.`,[
 ['l','Hvem er ny i klassen?','Samira','Oskar','Læreren','Mor'],
 ['l','Hvor står Samira?','Ved døren','Ved vinduet','Ved tavlen','Ude på gangen'],
 ['l','Hvad spørger Oskar om?','Om hun vil lege med dem','Om hun vil gå hjem','Om hun har en blyant','Om hun vil have en kage'],
 ['o:kender','','Ved, hvem nogen er','Har mistet noget','Er bange for noget','Vil gerne have noget','At kende nogen er at vide, hvem de er.'],
 ['o:alene','','Uden nogen andre','Sammen med mange','Meget stolt','Helt tør','Alene betyder uden andre omkring sig.'],
 ['m','Hvorfor står Samira alene?','Hun kender ingen endnu','Hun vil gerne være alene','Hun er syg','Hun har glemt sin taske','Der står, at hun er ny og ikke kender nogen.'],
 ['m','Hvorfor kommer Oskar hen til hende?','Han kan se, at hun står alene','Han skal låne en blyant','Han er sur på hende','Læreren har bedt ham om at gøre det','Han spørger, om hun vil lege med dem. Så vil han hjælpe.'],
 ['m','Hvorfor smiler Samira?','Hun er glad for at blive spurgt','Hun har hørt en sjov vittighed','Hun skal hjem nu, fordi timen er slut','Hun har fundet en bog i tasken','Når nogen er venlig, bliver man glad.'],
 ['b','Hvordan har Samira det først?','Usikker og lidt ensom','Vred og sur på alle i klassen','Stolt og glad','Træt og meget søvnig','Hun står alene og kender ingen. Så føler man sig usikker.'],
 ['b','Hvad viser Oskar med det, han gør?','At det er rart at være venlig','At han er bedst til at lege','At nogen skal stå alene','At han er bange for den nye lærer','Han hjælper uden at blive bedt om det. Det er at være venlig.'],
]]],
2:[[`Det var Samiras første skoledag. Hun havde flyttet fra en anden by, og alt i klassen var nyt. Hun holdt godt fast i sin taske og sad helt stille ved sit bord. I frikvarteret blev hun stående i døren. Hendes mave føltes underlig. Så kom Oskar og Bea hen til hende. »Vi leger skjul. Vil du være med?« spurgte Bea. Samira nikkede. Først var hun lidt genert, men så fandt hun et godt sted bag et træ. De fandt hende ikke i lang tid. Da hun trådte frem, grinede de alle tre.`,[
 ['l','Hvorfor var alt nyt for Samira?','Hun var flyttet fra en anden by','Hun var blevet syg','Hun havde skiftet navn','Hun var blevet en voksen kvinde','Der står, at hun havde flyttet fra en anden by.'],
 ['l','Hvad legede de i frikvarteret?','Skjul','Fodbold','Tag fat','Gemmeleg med bolde'],
 ['l','Hvor gemte Samira sig?','Bag et træ','Under en bænk','Ved gyngen','Inde i skolen'],
 ['o:genert','','Lidt sky og usikker','Meget vred','Helt sikker på sig selv','Meget stolt','At være genert er at være sky, især over for nye mennesker.'],
 ['o:underlig','','Mærkelig','Dejlig','Meget stor','Helt tom','Hendes mave føltes mærkelig, fordi hun var nervøs.'],
 ['m','Hvorfor holdt Samira fast i sin taske?','Hun var nervøs og søgte tryghed','Hun skulle nå bussen hjem til sin mor','Der lå et lille dyr i den','Hun ville sælge den','Når man er nervøs, holder man ofte fast i noget kendt.'],
 ['m','Hvorfor føltes hendes mave underlig?','Hun var nervøs for den nye klasse','Hun havde spist for meget','Hun var sulten, fordi hun ikke havde spist','Hun var begyndt at fryse meget','Nye ting kan give mavefornemmelser, fordi man er nervøs.'],
 ['m','Hvad fortæller det, at de ikke fandt Samira i lang tid?','Hun havde fundet et rigtig godt gemmested','Hun var løbet hjem','De ledte slet ikke efter hende længe','Hun var faldet i søvn på stolen','Hun gemte sig så godt, at de ikke kunne finde hende.'],
 ['b','Hvad tror du, Samira tænker, da hun træder frem og alle griner?','Det her er faktisk rart','Jeg vil aldrig komme igen','Jeg er vred på dem','Jeg har glemt, hvem jeg er','De grinede alle tre. Så grinede hun med.'],
 ['b','Hvorfor er det vigtigt, at Oskar og Bea spørger?','Så hun føler sig set og velkommen','Så de kan vinde legen','Så læreren bliver glad','Så frikvarteret bliver meget længere','Når man spørger, viser man, at man vil have den anden med.'],
]]],
3:[[`Samira stod uden for klasseværelset og trak vejret dybt. Hun havde fortalt sig selv hele morgenen, at det nok skulle gå. Alligevel bankede hendes hjerte hurtigt. Læreren, Mette, smilede og viste hende hen til et bord i midten. »Du kan sidde her, Samira,« sagde hun. Alle øjne vendte sig mod hende. Hun mærkede, at hendes kinder blev varme. I frikvarteret så hun de andre samle sig ved fodboldbanen. Hun vidste ikke, om hun skulle gå derhen eller lade være. Så hørte hun en stemme bag sig. »Du kan godt lide at tegne, ikke?« sagde Bea og pegede på Samiras mappe. »Kom og tegn med os.« Samira åbnede mappen og viste dem sin tegning af en kamel. Bea gispede. »Den er jo fantastisk!« Samira kunne ikke lade være med at smile. For første gang i dag føltes klassen ikke længere som et fremmed sted.`,[
 ['l','Hvad hed læreren?','Mette','Bea','Oskar','Samira'],
 ['l','Hvad havde Samira tegnet?','En kamel','En fodboldbane','Sin lærer','Et træ'],
 ['l','Hvor samlede de andre sig i frikvarteret?','Ved fodboldbanen','Ved legepladsen','Ved flagstangen','Ved skolens port'],
 ['o:fremmed','','Ukendt og ikke kendt af en','Stort og meget højt','Varmt og dejligt som en sommerdag','Gammelt, brugt og slidt','Et fremmed sted er et sted, man ikke kender.'],
 ['o:gispede','','Tog en kort, overrasket indånding','Grinede meget højt','Sagde noget uhøfligt til læreren','Gik langsomt væk fra dem','At gispe er at tage en hurtig indånding af overraskelse.'],
 ['o:mappe','','En lille bog eller omslag til papirer','En slags kage','Et tomt bord uden nogen ting på','En kasse til legetøj og spil','En mappe bruges til at opbevare tegninger og papirer.'],
 ['m','Hvorfor bankede Samiras hjerte hurtigt?','Hun var nervøs for at møde den nye klasse','Hun havde løbet hele vejen','Hun var blevet forskrækket af den nye lærer og klassen','Hun var meget glad','Der står, at hun havde fortalt sig selv, at det nok skulle gå. Så var hun alligevel nervøs.'],
 ['m','Hvorfor blev Samiras kinder varme?','Hun var generet over, at alle så på hende','Det var en meget varm dag i klassen','Hun havde været i solen','Hun havde været ude at løbe hele dagen','Når alle kigger, kan man blive rød i kinderne.'],
 ['m','Hvorfor vidste Samira ikke, om hun ville gå hen til fodboldbanen?','Hun var usikker på, om hun var velkommen','Hun kunne slet ikke lide at spille fodbold','Hun skulle tale med læreren bagefter','Hun havde glemt sin mappe','Hun var ny og turde måske ikke gå hen til dem, hun ikke kendte.'],
 ['m','Hvad ændrer sig for Samira til sidst?','Hun føler, at hun hører til','Hun vil flytte igen','Hun glemmer sin tegning','Hun bliver vred på Bea og Oskar','Klassen føltes ikke længere som et fremmed sted.'],
 ['b','Hvorfor bliver Samira glad, da Bea ser på tegningen?','Hun mærker, at nogen kan lide det, hun er god til','Hun vil sælge tegningen til de andre børn','Hun vil gøre Bea jaloux på hendes tegning','Hun vil gå hjem','Ros for noget, man er stolt af, gør, at man føler sig set.'],
 ['b','Hvad vil forfatteren gerne vise med historien?','At små handlinger kan hjælpe en, der er ny','At man skal blive hjemme, når man er nervøs','At fodbold er det bedste','At lærere altid ved, hvad man tænker','Bea inviterer Samira ind, og så ændrer dagen sig.'],
]]],
});

const T_PANDE=tale('h3_pande','Sådan laver du pandekager',{
1:[[`Du skal bruge mel, mælk, æg og smør. Først blander du mel og mælk i en skål. Så slår du æg ud i skålen. Rør det hele godt sammen. Til sidst bager du pandekagerne på en varm pande. Bed en voksen om hjælp.`,[
 ['l','Hvad blander du først?','Mel og mælk','Æg og smør','Sukker og salt','Vand og mel'],
 ['l','Hvad slår du ud i skålen?','Æg','Smør','Mælk','Mel'],
 ['l','Hvem skal du bede om hjælp?','En voksen','Din lærer','En ven','Din bamse'],
 ['o:blander','','Rører ting sammen','Smider ting væk','Kigger på ting','Tæller ting og skriver dem ned','At blande er at røre to eller flere ting sammen.'],
 ['o:skål','','Noget rundt, man kan have mad i','Et stort bord med mange stole','En varm pande til pandekager','Et skab','En skål bruger man fx til at røre dej i.'],
 ['m','Hvorfor skal en voksen hjælpe dig?','Panden bliver meget varm','Æggene er for tunge','Mælken er svær at åbne','Mel er farligt at røre i','Man kan brænde sig på en varm pande.'],
 ['m','Hvad sker der, hvis man ikke rører godt?','Der kan komme klumper i dejen','Pandekagerne bliver store','Dejen bliver varm','Mælken bliver pludselig til smør','Mel kan sidde i klumper, hvis man ikke rører.'],
 ['m','Hvornår bager man?','Til sidst, når dejen er blandet','Før man køber æg','Først, før man blander','Midt i det hele og helt uden orden','Teksten siger: Til sidst bager du pandekagerne.'],
 ['b','Hvorfor står der »først«, »så« og »til sidst«?','Så man kan se, hvad der skal ske i hvilken rækkefølge','Så teksten bliver længere, end den var','Så pandekagerne smager bedre','Så man ikke glemmer mælken og æggene i køleskabet','Ordene viser rækkefølgen. Man skal gøre tingene i den rigtige orden.'],
 ['b','Hvem har nok skrevet teksten?','En, der vil hjælpe andre med at lave pandekager','En, der vil lave sjov med børn','En, der er sur på bagere','En, der har glemt, hvad man spiser til aftensmad','Det er en instruktion. En instruktion skal vise, hvordan man gør noget.'],
]]],
2:[[`Pandekager er nemme at lave, og de smager dejligt. Du skal bruge to dl mel, fire dl mælk, to æg og en knivspids salt. Start med at komme mel og salt i en stor skål. Hæld mælken i lidt ad gangen, og pisk dejen glat, så der ikke kommer klumper. Slå æggene ud i skålen, og pisk igen. Lad dejen hvile i femten minutter. Smelt lidt smør på en pande, og hæld så en lille slev dej på panden. Når kanten bliver gylden, skal du vende pandekagen. Husk altid at have en voksen i nærheden.`,[
 ['l','Hvor meget mel skal du bruge?','To dl','Fire dl','En knivspids','Ti dl'],
 ['l','Hvor længe skal dejen hvile?','Femten minutter','To minutter','En time','Hele natten og dagen'],
 ['l','Hvad skal du gøre, når kanten bliver gylden?','Vende pandekagen','Tage dejen af panden','Slukke komfuret','Hælde mere mælk på'],
 ['o:gylden','','Gul som guld','Meget mørk og sort','Hvid og bleg','Helt rød','Gylden betyder gul som guld.'],
 ['o:pisk','','Røre kraftigt rundt','Hælde ud','Smage på dejen med en ske','Vaske af og tørre','At piske er at røre hurtigt og kraftigt rundt med en piskeris eller en ske.'],
 ['m','Hvorfor hælder man mælken i lidt ad gangen?','Så der ikke kommer klumper i dejen','Så mælken ikke bliver kold','Så skålen ikke bliver vasket, før man bager','Så dejen bliver sort','Der står, at man pisker dejen glat, så der ikke kommer klumper.'],
 ['m','Hvorfor lader man dejen hvile?','Så dejen bliver bedre at bage','Så man kan vaske op','Så pandekagerne bliver koldere','Så æggene kan få varme','Hvile gør dejen mere jævn og bedre at stege.'],
 ['m','Hvad sker der, hvis man vender pandekagen for tidligt?','Den kan gå i stykker eller blive rå','Den bliver til en rigtig stor kage','Den bliver meget gylden','Den bliver blåsort og meget hård','Dejen skal være stegt nok, før man vender den.'],
 ['b','Hvorfor slutter teksten med at minde om en voksen?','Fordi det kan være farligt at stå ved en varm pande','Fordi pandekager er meget svære at lave','Fordi voksne altid har travlt','Fordi man skal give pandekagen til dem som tak','Forfatteren vil passe på, at barnet ikke brænder sig.'],
 ['b','Hvad er forfatterens mål med teksten?','At få læseren til at kunne lave pandekager selv','At få læseren til at spise rigtig meget mad','At vise, hvem der er bedst til mad','At fortælle en sjov historie om pandekager','Det er en instruktion med rækkefølge og mængder.'],
]]],
3:[[`Pandekager er lette at lave, men det kræver, at man følger rækkefølgen. Til omkring ti pandekager skal du bruge to dl hvedemel, fire dl mælk, to æg, en knivspids salt og smør til stegning. Start med at komme mel og salt i en stor skål. Hæld mælken i lidt ad gangen, og pisk dejen helt glat. Hvis du hælder det hele i på én gang, bliver dejen klumpet, og så er det svært at få klumperne væk igen. Slå derefter æggene ud i dejen, og pisk igen, til alt er blandet. Lad dejen hvile i mindst en halv time. Imens kan du dække bord og finde marmelade eller sukker frem. Smelt en klat smør på en varm pande, og hæld en lille slev dej ud. Vend pandekagen, når kanten er gylden, og sørg for at holde øje med den hele tiden, for den bliver hurtigt for mørk. Bed en voksen om at stå ved siden af, når du bruger komfuret.`,[
 ['l','Hvor mange pandekager kan man lave af opskriften?','Omkring ti','Omkring to','Omkring halvtreds','Præcis en'],
 ['l','Hvor længe skal dejen hvile mindst?','En halv time','Fem minutter','En hel dag','Tyve sekunder'],
 ['l','Hvad skal man bruge til at stege pandekagerne i?','Smør','Olie fra flasken','Mælk','Mel'],
 ['o:klumpet','','Fuld af små hårde stykker','Helt glat og blød','Meget tynd og flydende som vand','Helt klar som vand','Klumpet betyder, at der er klumper i.'],
 ['o:rækkefølgen','','Den orden tingene skal gøres i','Størrelsen på den skål, man bruger','Farven på dejen','Prisen på melet i butikken','Rækkefølgen viser, hvad der skal gøres først, så næste og så sidst.'],
 ['o:klat','','En lille mængde af noget blødt','En stor kasse fuld af ting','En høj stol','En lang pind af træ','En klat smør er en lille mængde smør, som man smelter.'],
 ['m','Hvorfor er det klogt at hælde mælken i lidt ad gangen?','Så dejen ikke bliver klumpet','Så mælken kan blive varm og tyk','Så man kan nå at hvile','Så skålen ikke vælter','Teksten siger, at dejen bliver klumpet, hvis man hælder alt i på én gang.'],
 ['m','Hvad kan man bruge ventetiden til, mens dejen hviler?','At dække bord og finde pålæg frem','At vende pandekagerne','At tænde for komfuret til pandekagerne','At hælde mere mælk i','Teksten foreslår, at man dækker bord og finder marmelade frem.'],
 ['m','Hvorfor bliver pandekagen hurtigt for mørk, hvis man ikke holder øje?','Panden er varm, og tynd dej stegt hurtigt','Dejen indeholder alt for meget salt og mel','Mælken er for gammel','Smørret er for koldt og hårdt','En varm pande steger tynd dej meget hurtigt.'],
 ['m','Hvad kan man se ved ordet »mindst« om hvile-tiden?','Dejen må gerne hvile længere end en halv time','Dejen skal hvile i præcis en halv time','Dejen må ikke hvile, for så bliver den dårlig','Dejen skal hvile i netop én time hver gang','Mindst betyder, at det ikke må være kortere. Længere er fint.'],
 ['b','Hvorfor har forfatteren skrevet så mange »hvis«-forklaringer?','For at læseren ved, hvorfor trinnene er vigtige','For at gøre teksten sjov for alle børn','For at fylde siden ud med flere ord','For at skræmme læseren','Forfatteren vil ikke bare sige hvad, men også hvorfor.'],
 ['b','Hvad viser det sidste punkt om forfatteren?','At hun tænker på sikkerhed','At hun ikke kan lide børn','At hun er kok','At hun er træt af pandekager','Hun slutter med at bede om en voksen ved komfuret. Det viser, at hun tænker på, at ingen kommer til skade.'],
]]],
});

/* Del 7: Rummet */
const T_MAANE=tale('h3_maane','Månen',{
1:[[`Månen er det lyse, runde ting på nattehimlen. Den er langt væk fra Jorden. Månen lyser ikke selv. Den får sit lys fra solen. Nogle nætter er Månen rund. Andre nætter ligner den en smal bue.`,[
 ['l','Hvor er Månen?','På nattehimlen','Nede i havet','Inde i solen','Ved siden af huset'],
 ['l','Hvor får Månen sit lys fra?','Fra solen','Fra stjernerne','Fra lamper','Fra havet'],
 ['l','Hvordan ser Månen ud nogle nætter?','Som en smal bue','Som en firkant','Som en stjerne','Som en lille sky'],
 ['o:nattehimlen','','Himlen om natten','En stor sky','Et sort hul i rummet','En ny planet','Natten og himlen er sat sammen i ét ord.'],
 ['o:bue','','En kurvet streg','En lige pind','En stor kasse','En lille prik på papiret','En bue er krum, ligesom en halv cirkel.'],
 ['m','Hvorfor kan vi se Månen om natten?','Solens lys rammer den','Den er tændt af folk','Den har en stor lampe inde i sig','Den er varm som ild','Månen lyser ikke selv. Solens lys falder på den.'],
 ['m','Hvorfor ser Månen ikke ens ud hver nat?','Vi ser forskellige dele af den lyse side','Månen skifter farve hver eneste nat','Månen bliver mindre','Skyer maler den hver nat','Man ser Månens lyse side fra forskellige vinkler.'],
 ['m','Hvad ville ske, hvis solen slukkede?','Vi kunne ikke se Månen lyse','Månen blev dobbelt så stor','Månen faldt ned','Månen blev rød som en tomat','Månen får sit lys fra solen.'],
 ['b','Hvorfor skriver forfatteren »lyser ikke selv«?','For at rette en tanke, mange har','For at gøre teksten kort og let at læse','For at gøre Månen farlig','For at skræmme læseren lidt','Mange tror, at Månen er som en lampe. Teksten retter det.'],
 ['b','Hvad vil forfatteren gerne fortælle?','Hvordan Månen ser ud, og hvorfor den lyser','At Månen er farlig for dem, der ser på den','At man skal sove tidligt om natten','At Månen er en stjerne','Teksten forklarer og giver fakta.'],
]]],
2:[[`Månen er Jordens nærmeste nabo i rummet. Den er omkring 384.000 kilometer væk, og det tager en rumraket flere dage at nå derhen. Månen er cirka fire gange mindre end Jorden. På Månen er der ingen luft og intet vand, så der kan ikke leve dyr eller planter. Overfladen er fuld af huller, som kaldes kratere. De opstod, da sten fra rummet ramlede ind i Månen. I 1969 var det første gang, mennesker satte fødderne på Månen.`,[
 ['l','Hvor langt er der til Månen?','Omkring 384.000 kilometer','Omkring 384 kilometer','Omkring 3 kilometer','Omkring en million kilometer'],
 ['l','Hvad kaldes hullerne på Månen?','Kratere','Søer','Grøfter','Bjerge'],
 ['l','Hvornår gik mennesker første gang på Månen?','I 1969','I 1869','I 2009','I 1999'],
 ['o:kratere','','Store runde huller','Høje bjerge','Dybe have','Små grønne græsplæner','Kratere er huller, som sten har lavet.'],
 ['o:overfladen','','Det yderste lag, man kan se','Det inderste af en kugle eller bold','Bunden af en kasse','En lang vej hen ad jorden','Overfladen er det, man ser udenpå, fx Månens ydre.'],
 ['m','Hvorfor kan der ikke leve dyr på Månen?','Der er ingen luft og intet vand','Der er alt for varmt hele året','Der er for mange mennesker','Der er for mange kratere til dyrene','Dyr har brug for luft og vand, og det mangler på Månen.'],
 ['m','Hvordan opstod kraterne?','Sten fra rummet ramlede ind i Månen','Vandet gravede dem, da der var oversvømmelse','Vinden blæste dem','Folk gravede dem med skovle','Teksten siger, at sten fra rummet ramlede ind i Månen.'],
 ['m','Hvorfor tager det flere dage at flyve til Månen?','Der er meget langt','Raketten er for tung','Der er for mange kratere','Månen flytter hele tiden','384.000 kilometer er en meget lang vej.'],
 ['b','Hvorfor tror du, at det var en stor begivenhed i 1969?','Man havde aldrig før sat sine fødder på Månen','Man fik en ny måne på himlen den dag','Man opfandt rumraketten samme dag','Man opdagede, at Månen faktisk var rund','Det var første gang, mennesker besøgte et andet sted i rummet.'],
 ['b','Hvad er forfatterens mål med teksten?','At give fakta om Månen','At fortælle en gyserhistorie','At sælge rejser til Månen','At lære os at tegne Månen','Teksten består af fakta og tal.'],
]]],
3:[[`Månen har fulgt Jorden i fire og en halv milliard år. Den går rundt om Jorden en gang på knap 28 dage, og undervejs ser vi den i forskellige faser: nymåne, halvmåne og fuldmåne. Når Månen er mørk, vender den sin skygge mod os, og solens lys rammer den anden side. Månens tyngdekraft er kun en sjettedel af Jordens. Derfor kunne astronauterne i 1969 hoppe langt, selvom deres rumdragter vejede meget. De måtte have dragter med ilt, for Månen har ingen luft. Deres fodspor er der endnu, fordi der hverken er vind eller regn, som kan udviske dem. Forskerne tror, at Månen blev dannet, da et stort himmellegeme ramte den unge Jord, og en klump røg ud i rummet.`,[
 ['l','Hvor mange dage tager det Månen at gå rundt om Jorden?','Knap 28 dage','Præcis et år','Omkring ti dage','Hundrede dage'],
 ['l','Hvor stor er Månens tyngdekraft i forhold til Jordens?','En sjettedel','Det halve','Det dobbelte','Lige så stor'],
 ['l','Hvad skulle astronauterne have med på Månen?','Dragter med ilt','Vand i flasker til planterne','Regntøj','Paraplyer'],
 ['o:faser','','Forskellige udseender over tid','Store huller','Lange rejser til andre planeter','Hårde sten og klipper','Faser er de former, Månen viser, mens den går rundt.'],
 ['o:tyngdekraft','','Den kraft, der trækker ting ned mod noget','Et tungt metal, som man finder i jorden','En slags energi i batterier og pærer','Et stærkt lys','Tyngdekraften får tingene til at falde ned.'],
 ['m','Hvorfor kunne astronauterne hoppe langt på Månen?','Tyngdekraften er mindre','Deres dragter var lette','Der var meget vind','De havde fjedre på skoene','Når tyngdekraften er svag, kommer man højere op.'],
 ['m','Hvorfor er astronauternes fodspor der endnu?','Der er ingen vind eller regn','De er blevet malet','Månen er blød','Ingen har været der siden dengang','Teksten forklarer, at hverken vind eller regn kan udviske dem.'],
 ['m','Hvad sker der, når Månen er mørk?','Solen lyser på den side, vi ikke ser','Månen er gået ud, ligesom en lampe','Jorden skygger hele tiden for Solen','Månen er faldet ned','Den lyse side vender væk fra os.'],
 ['b','Hvorfor skriver forfatteren »forskerne tror«?','Fordi ingen helt ved, hvordan det skete','Fordi forskerne har glemt, hvad der skete','Fordi teksten er et eventyr','Fordi tallene er forkerte og gamle','Man kan ikke tjekke noget, der skete for milliarder af år siden.'],
 ['b','Hvad vil teksten gerne, at læseren forstår?','At Månen er anderledes end Jorden på mange måder','At Månen er farlig at bo på','At astronauter er dovne og trætte','At Månen er lavet af ost og sten','Teksten sammenligner Månen og Jorden og forklarer forskellene.'],
]]],
});

const T_MAJA=tale('h3_maja','Maja i rumskibet',{
1:[[`Maja sidder i et lille rumskib. Hun trykker på en rød knap. Rumskibet suser op i himlen. Nu ser hun Jorden langt nede. Den er blå og grøn. Maja griner højt.`,[
 ['l','Hvem sidder i rumskibet?','Maja','Oskar','En robot','Mor'],
 ['l','Hvilken farve har knappen?','Rød','Blå','Grøn','Gul'],
 ['l','Hvordan ser Jorden ud?','Blå og grøn','Rød og sort','Hvid og gul','Grå og brun'],
 ['o:suser','','Flyver meget hurtigt','Går langsomt rundt på gulvet','Står stille','Falder langsomt ned','At suse er at bevæge sig hurtigt.'],
 ['o:trykker','','Presser på noget','Kigger på noget','Sparker til noget','Gemmer noget','At trykke er at presse med fingeren.'],
 ['m','Hvorfor griner Maja?','Hun synes, det er sjovt at flyve','Hun er bange og vil gerne hjem','Hun har mistet noget vigtigt','Hun er træt','Man griner højt, når man har det sjovt.'],
 ['m','Hvorfor ser Jorden så lille ud?','Maja er langt væk','Jorden er blevet mindre','Majas briller er for store','Rumskibet er for stort','Jo længere væk man er, jo mindre ser ting ud.'],
 ['m','Hvad sker der, hvis Maja trykker på knappen igen?','Måske lander rumskibet','Rumskibet bliver rødt','Maja bliver lille','Jorden forsvinder pludselig helt','Knappen får rumskibet til at flyve. Måske gør den noget andet næste gang.'],
 ['b','Hvordan har Maja det?','Glad og spændt','Vred og ked af det','Bange og kold','Træt og sur','Hun griner højt.'],
 ['b','Hvad vil forfatteren fortælle med historien?','At det er sjovt at forestille sig noget spændende','At rumskibe er farlige','At man skal gå tidligt i seng hver aften','At Jorden altid er rød','Det er en fantasihistorie.'],
]]],
2:[[`Maja flød rundt i rumskibet, for der var ingen tyngdekraft. Hendes blyant svævede over hendes hoved, og hendes madpakke fløj ind i et hjørne. »Det er som at være en ballon,« grinede hun. Pludselig begyndte en lampe at blinke. Robotten R2 sagde med sin dybe stemme: »Vi skal lande, før strømmen slipper op.« Maja tog fat i rattet og drejede forsigtigt. Rumskibet dalede mod en lilla planet. Hun holdt vejret. Så gav det et lille bump, og alt var stille.`,[
 ['l','Hvad hedder robotten?','R2','R3','Maja','Rumbo'],
 ['l','Hvad fløj ind i et hjørne?','Madpakken','Blyanten','Robotten R2','Rattet'],
 ['l','Hvilken farve havde planeten?','Lilla','Rød','Mørkegrøn','Hvid'],
 ['o:svævede','','Hang frit i luften','Faldt hurtigt ned','Lå på bordet','Blev meget varm og rød','At svæve er at hænge frit i luften.'],
 ['o:forsigtigt','','Med omhu, så man ikke laver fejl','Meget hurtigt og uden at se sig for','Højt og vildt','Uden at tænke sig om','Forsigtigt er at gøre noget stille og roligt og passe på.'],
 ['m','Hvorfor svævede blyanten?','Der var ingen tyngdekraft','Der var for meget vind','Maja holdt den','Rumskibet stod på hovedet','Når der ingen tyngdekraft er, falder ting ikke ned.'],
 ['m','Hvorfor skulle de lande?','Strømmen var ved at slippe op','De var meget sultne efter lang tid','Planeten var rød','Maja var meget træt','Robotten siger, at de skal lande, før strømmen slipper op.'],
 ['m','Hvorfor holdt Maja vejret?','Hun var spændt og nervøs for landingen','Hun var forkølet og havde ondt i halsen','Hun ville svømme','Der var ingen luft i kabinen','Man holder vejret, når man er meget spændt.'],
 ['b','Hvad tænker Maja, da alt er stille?','Hurra, det lykkedes!','Jeg vil aldrig flyve igen','Hvor er min madpakke?','Hvor er R2 henne?','Hun har klaret landingen.'],
 ['b','Hvad viser historien om Maja?','Hun er modig og tænker klart','Hun er bange for alt','Hun er doven','Hun kan ikke lide robotter og rum','Hun tager rattet og lander, selvom det er farligt.'],
]]],
3:[[`Da rumskibet var landet, lå der en uhyggelig stilhed over den lilla planet. Maja rømmede sig og sagde med en stemme, der næsten ikke var hendes egen: »Er det her sikkert, R2?« Robotten lyste på sin skærm. »Luften er fin, men jeg opfanger et mærkeligt bip.« Maja trak sin rumdragt tættere om sig og åbnede lugen. Lige uden for stod en lille, rund skabning med ét stort øje. Den vippede nysgerrigt med hovedet. Maja kunne mærke, at hendes hænder rystede. Så rakte hun langsomt en hånd frem. Skabningen bippede og lagde noget i hendes håndflade, en funklende sten. »Den giver os gave,« hviskede R2 forbløffet. Maja smilede. Hun havde været så bange, men nu vidste hun, at planeten havde sin egen måde at sige velkommen på.`,[
 ['l','Hvad lagde skabningen i Majas hånd?','En funklende sten','En gul blomst','En lille nøgle','En rund kugle af is'],
 ['l','Hvor mange øjne havde skabningen?','Ét','To','Tre','Ingen'],
 ['l','Hvad opfangede R2 på skærmen?','Et mærkeligt bip','En rød lampe','Et billede af Jorden','En besked fra Mor'],
 ['o:uhyggelig','','Så man bliver lidt bange','Så man bliver sulten','Så man bliver sur på sine venner','Så man bliver ret sjov','Uhyggelig betyder noget, der giver en kuldegysning.'],
 ['o:nysgerrigt','','Fordi man gerne vil vide mere','Fordi man er vred på de andre','Fordi man er træt','Fordi man er bange for noget','Nysgerrig betyder, at man gerne vil vide noget.'],
 ['m','Hvorfor rømmede Maja sig?','Hun var nervøs og ville have mod','Hun var forkølet','Hun skulle synge en sang for de andre','Hun ville vække robotten R2','Man rømmer sig ofte, når man er nervøs og skal sige noget.'],
 ['m','Hvorfor rystede Majas hænder?','Hun var bange og spændt','Hun frøs, fordi dragten var tynd','Hun var syg','Hun var meget vred','Hun mødte noget ukendt og farligt.'],
 ['m','Hvorfor lagde skabningen en sten i hendes hånd?','Den ville vise venskab','Den ville sælge stenen','Den ville gøre hende bange','Den ville skubbe hende væk','R2 siger, at det er en gave. En gave er et tegn på venskab.'],
 ['b','Hvad sker der med Majas følelser i løbet af historien?','Hun går fra at være bange til at være glad','Hun går fra at være glad til at være vred','Hun bliver ved med at være bange hele tiden','Hun bliver sur på R2','Først er hun bange, til sidst smiler hun.'],
 ['b','Hvad vil forfatteren gerne sige med slutningen?','At man kan blive venner med dem, man er bange for','At man ikke skal åbne dørene','At robotter altid er farlige at møde','At sten er værdifulde og sjældne','Skabningen viste sig at være venlig.'],
]]],
});

/* Del 9: Idræt */
const T_FODBOLD=tale('h3_fodbold','Fodboldkampen',{
1:[[`I dag skal Elias spille fodboldkamp. Han tager sine støvler på. Hans hold hedder Blixen. Kampen er svær. Blixen er bagud med to mål. Men Elias løber og løber. Til sidst scorer han et mål. Hele holdet råber hurra.`,[
 ['l','Hvad hedder Elias hold?','Blixen','Vinderne','Tigrene','Stjernerne'],
 ['l','Hvor mange mål er Blixen bagud?','To','Fem','Ti','Et'],
 ['l','Hvad gør holdet, da Elias scorer?','Råber hurra','Går hjem','Græder','Sætter sig ned'],
 ['o:scorer','','Sparker bolden i målet','Tager bolden med hjem','Taber bolden','Kaster en sko efter målet','At score er at få bolden i mål.'],
 ['o:bagud','','Har færre mål end de andre','Er foran og har flest mål','Er lige gode','Er helt udmattet','Bagud betyder at have færre mål end modstanderen.'],
 ['m','Hvorfor løber Elias og løber?','Han vil gerne hjælpe holdet','Han skal hjem og spise aftensmad','Han er bange for bolden','Han vil have det varmt','Holdet er bagud, og han prøver at få dem på ret kurs.'],
 ['m','Hvorfor råber holdet hurra?','De er glade for målet','De er trætte efter kampen','De er vrede','De er helt sultne','Et mål gør holdet glad.'],
 ['m','Hvad sker der nok i resten af kampen?','Holdet prøver at score mere','Kampen er slut','Elias går hjem','Bolden forsvinder fra banen','Der er stadig tid, og de er bagud.'],
 ['b','Hvordan har Elias det før kampen?','Spændt','Meget træt','Vred','Sur','Han tager støvlerne på til en svær kamp.'],
 ['b','Hvad kan man lære af Elias?','Man skal ikke give op','Man skal være sur','Man skal gå tidligt hjem','Fodbold er farligt','Han løber og løber, til han scorer.'],
]]],
2:[[`Det regnede, da Elias kom ind på banen. Græsset var mudret, og hans støvler sad fast i jorden. Hans hold, Blixen, var bagud med to mål. Der var kun ti minutter tilbage. Træneren råbte: »Kom nu, drenge og piger!« Elias løb efter bolden og sparkede den til Lærke. Hun sparkede den tilbage til ham. Elias tog sigte og skød. Bolden fløj lige forbi målmandens hånd og ind i nettet. Tilskuerne jublede. Elias vidste, at kampen ikke var vundet endnu, men nu troede de på det igen.`,[
 ['l','Hvor mange minutter var der tilbage?','Ti','Tyve','To','Halvtreds'],
 ['l','Hvem sparkede Elias bolden til?','Lærke','Træneren','Målmanden','En tilskuer'],
 ['l','Hvordan var vejret?','Det regnede','Det sneede','Solen skinnede','Det var tåget'],
 ['o:tilskuerne','','Dem, der ser på kampen','Dem, der spiller','Dem, der dømmer','Dem, der laver mad i boden','Tilskuere er folk, der ser på.'],
 ['o:jublede','','Råbte af glæde','Skreg af frygt','Sad stille','Gik hjem','At juble er at råbe højt af glæde.'],
 ['m','Hvorfor sad Elias støvler fast?','Banen var mudret','Han havde for store sko','Han stod på is','Han var for tung','Der står, at græsset var mudret efter regnen.'],
 ['m','Hvorfor råbte træneren »Kom nu«?','Han ville opmuntre holdet','Han var vred på alle','Han var træt efter lang tid på banen','Han ville slutte kampen','Når man er bagud, hjælper opmuntring.'],
 ['m','Hvorfor var kampen ikke vundet endnu?','Holdet var stadig ikke foran','Elias var gået','Bolden var væk fra hele banen','Dommeren sov på sidelinjen','Blixen var bagud med to mål, og de scorede kun ét.'],
 ['b','Hvad tænker Elias, da han skyder?','Nu skal det lykkes','Jeg vil hjem','Det er ligegyldigt','Jeg er træt af bolden','Han tager sigte og skyder med fuld fart.'],
 ['b','Hvad betyder det, at de »troede på det igen«?','De fik håb om at kunne vinde','De troede på fodboldmagi','De troede, at kampen var slut','De troede på dommeren','Målet gav dem mod og håb.'],
]]],
3:[[`Regnen silede ned over banen, og det sidste kvarter af kampen var begyndt. Elias kunne næsten ikke mærke sine tæer, så kolde var de. Blixen var bagud med 2-1, og modstanderne spillede forsvar for at holde på føringen. Træneren stod ved sidelinjen med sammenbidte læber. »Nu skal vi bare tro på det,« mumlede han. Lærke vandt bolden midt på banen og afleverede til Elias. Han følte, at tiden gik i slowmotion. To forsvarsspillere kom løbende. Elias lavede en finte, og den ene gled forbi. Så stod han alene foran målmanden. Han tog en dyb indånding og sparkede. Det næste, han hørte, var et brøl fra tilskuerne. Stillingen var 2-2. Der var stadig tre minutter tilbage, men uanset hvordan kampen endte, vidste Elias, at holdet havde vist, hvad det kunne.`,[
 ['l','Hvad var stillingen, da kvarteret begyndte?','2-1 til modstanderne','1-1','3-0 til Blixen og ingen mere','0-0'],
 ['l','Hvem afleverede bolden til Elias?','Lærke','Træneren','Målmanden','En tilskuer'],
 ['l','Hvad blev stillingen, efter Elias scorede?','2-2','3-1','1-1','2-0'],
 ['o:silede','','Faldt kraftigt og vedholdende','Skinnede svagt og stille','Blæste kort og meget koldt','Stod stille','At sile ned er, når regnen falder tæt og vedholdende.'],
 ['o:finte','','Et kneb, der narrer en modstander','En slags bold med huller i','En vandpyt','En sko til banen','En finte er en bevægelse, der får modstanderen til at tro noget forkert.'],
 ['m','Hvorfor spillede modstanderne forsvar?','De ville beholde føringen','De var trætte','De var bange for regnen og tordenen','De ville tabe','De førte 2-1 og ville ikke miste forspringet.'],
 ['m','Hvorfor føltes tiden som slowmotion for Elias?','Han var meget koncentreret og spændt','Uret var gået helt i stykker','Det var blevet nat, og han kunne intet se','Han var faldet i søvn','Når man er helt fokuseret, føles tiden langsommere.'],
 ['m','Hvorfor er det positivt, at holdet viste, hvad det kunne?','De kæmpede sig tilbage trods modstand','De vandt kampen med mange mål','De ændrede reglerne','De fik en ny og bedre træner','De var bagud, men udlignede.'],
 ['b','Hvad viser træneren med sine sammenbidte læber?','At han er spændt og bekymret','At han er glad','At han er sulten','At han er sur på hele holdet','Sammenbidte læber viser, at man holder spændingen tilbage.'],
 ['b','Hvad vil forfatteren gerne sige med historien?','At det vigtigste er at kæmpe og tro på sig selv','At regn altid ødelægger al fodbold','At træneren altid har ret','At kun den bedste altid vinder','Elias og holdet kæmper, selvom det er svært.'],
]]],
});

const T_BEVAEG=tale('h3_bevaeg','Hvorfor skal vi bevæge os?',{
1:[[`Børn skal bevæge sig hver dag. Det er godt for kroppen. Når du løber, slår dit hjerte hurtigere. Dine muskler bliver stærke. Du sover også bedre om natten. Man skal bevæge sig mindst en time hver dag.`,[
 ['l','Hvor ofte skal børn bevæge sig?','Hver dag','Hver uge','Hver måned','Aldrig'],
 ['l','Hvad sker der, når du løber?','Dit hjerte slår hurtigere','Du bliver lavere, når du løber meget','Dit hår vokser','Du bliver sulten af det'],
 ['l','Hvor længe skal man bevæge sig?','Mindst en time hver dag','Fem minutter om ugen','Hele natten','Kun om søndagen i weekenden'],
 ['o:muskler','','Dele af kroppen, der kan trække sig sammen','Dele af tøjet og af skoene','Dele af en cykel og bil','Dele af en bold','Muskler får kroppen til at bevæge sig.'],
 ['o:bevæge','','Flytte kroppen','Sidde stille','Tale højt','Spise meget mad','At bevæge sig er at flytte kroppen.'],
 ['m','Hvorfor slår hjertet hurtigere, når man løber?','Kroppen skal have mere ilt','Hjertet er vred over, at man løber','Man er bange for noget','Man er træt','Musklerne bruger mere ilt, når man løber.'],
 ['m','Hvorfor sover man bedre, når man har bevæget sig?','Kroppen er træt på en god måde','Man har spist meget til frokost','Man er sur','Man har ondt i maven','Når kroppen har brugt kræfter, er det let at sove.'],
 ['m','Hvad sker der, hvis man sidder stille hele dagen?','Kroppen får for lidt motion','Musklerne vokser meget','Man bliver meget hurtig til alt','Man sover mindre','Kroppen har brug for bevægelse for at være stærk.'],
 ['b','Hvorfor har forfatteren skrevet »mindst«?','Man må gerne bevæge sig mere','Man skal præcis en time og ikke mere','Man må ikke bevæge sig mere','Det er bare en tilfældighed','Mindst betyder, at det ikke må være kortere. Længere er fint.'],
 ['b','Hvad er forfatterens mål med teksten?','At få børn til at bevæge sig','At få børn til at spise mere','At få børn til at sove længere','At forbyde fodbold','Teksten giver gode grunde til at være aktiv.'],
]]],
2:[[`Kroppen er lavet til at bevæge sig. Når du løber, hopper eller cykler, arbejder dine muskler, og dit hjerte pumper blodet rundt i kroppen. Blodet bringer ilt til musklerne. Hvis du bevæger dig ofte, bliver både hjertet og musklerne stærkere, og du bliver ikke så hurtigt forpustet. Motion gør dig også glad, fordi hjernen laver stoffer, der får dig i godt humør. Sundhedsstyrelsen anbefaler, at børn er aktive i mindst 60 minutter hver dag. Det behøver ikke være sport. En tur i skoven eller en leg på legepladsen tæller også med.`,[
 ['l','Hvad pumper hjertet rundt i kroppen?','Blod','Luft','Vand','Mad'],
 ['l','Hvor mange minutter anbefales børn at være aktive?','Mindst 60 minutter','Højst ti minutter','Præcis fem minutter','Mindst tre timer'],
 ['l','Hvad tæller også med som bevægelse?','En tur i skoven','At se tv','At sidde i bussen','At sove'],
 ['o:forpustet','','Har svært ved at få vejret','Meget sulten efter lang tid','Meget glad','Meget kold og våd','Forpustet er man, når man har løbet og trækker vejret hurtigt.'],
 ['o:aktive','','I gang og i bevægelse','Sidder stille og kigger på noget','Er bange for alt','Er trætte','Aktiv betyder, at man gør noget.'],
 ['m','Hvorfor bliver man i godt humør af motion?','Hjernen laver stoffer, der gør én glad','Man vinder altid','Man får slik af læreren hver gang','Man har fri fra skole','Teksten siger, at hjernen laver stoffer, der får dig i godt humør.'],
 ['m','Hvorfor bliver man ikke så hurtigt forpustet, hvis man bevæger sig ofte?','Hjerte og muskler bliver stærkere','Man trækker ikke vejret','Man løber langsommere, jo mere man øver','Man har mindre ilt i blodet','Træning gør kroppen mere vant til at arbejde.'],
 ['m','Hvorfor behøver det ikke at være sport?','Al slags bevægelse er godt','Sport er altid farligt for børn','Man må ikke løbe','Det er altid for dyrt','Teksten nævner, at en tur i skoven også tæller.'],
 ['b','Hvorfor nævner forfatteren Sundhedsstyrelsen?','For at vise, at rådet kommer fra eksperter','For at gøre teksten meget længere','For at sælge noget','For at skræmme børn en lille smule','Sundhedsstyrelsen ved meget om sundhed.'],
 ['b','Hvad ønsker forfatteren, at læseren gør?','Bevæger sig mere hver dag','Sover mere','Spiser mindre','Går i skole en time tidligere','Hele teksten handler om, hvorfor bevægelse er godt.'],
]]],
3:[[`Sundhedsstyrelsen anbefaler, at børn og unge er fysisk aktive i mindst 60 minutter hver dag, men mange danske børn når ikke så langt. Det er et problem, fordi kroppen udvikler sig hele barndommen. Når du løber eller hopper, belaster du knoglerne, og det får dem til at blive stærkere. Samtidig trænes dit hjerte, så det kan pumpe mere blod ud med hvert slag. Forskere har også fundet ud af, at børn, der bevæger sig meget, ofte er bedre til at koncentrere sig i skolen. Det kan skyldes, at hjernen får mere ilt, når man er aktiv. Motion er derfor ikke kun godt for kroppen, men også for humøret og for evnen til at lære. Det sværeste er ofte at komme i gang, men efter få minutter plejer lysten at komme af sig selv.`,[
 ['l','Hvor længe anbefales børn at være aktive hver dag?','Mindst 60 minutter','Mindst 15 minutter','Mindst fem timer','Højst en halv time'],
 ['l','Hvad bliver stærkere, når man hopper?','Knoglerne','Øjenlågene','Neglene','Håret'],
 ['l','Hvad er sværest ved at bevæge sig ifølge teksten?','At komme i gang','At blive ved','At holde op igen','At finde sko'],
 ['o:belaster','','Presser på noget, så det arbejder hårdere','Gør noget mindre og lettere at bære','Vasker noget rent','Gemmer noget væk','At belaste noget er at lægge vægt eller pres på det.'],
 ['o:koncentrere','','Holde tankerne på én ting','Tale højt til andre i timen','Løbe hurtigt rundt','Sove længe','At koncentrere sig er at være opmærksom på én ting ad gangen.'],
 ['m','Hvorfor er det et problem, at mange børn ikke bevæger sig nok?','Kroppen udvikler sig hele barndommen','Børn bliver for høje og tynde','Skolen bliver kedelig for alle børn','Sneen smelter','Teksten forklarer, at kroppen er under udvikling og har brug for motion.'],
 ['m','Hvorfor kan man være bedre til at koncentrere sig efter motion?','Hjernen får mere ilt','Man er træt og vil gerne sove','Man er meget sulten','Man har fri','Teksten siger, at hjernen får mere ilt, når man er aktiv.'],
 ['m','Hvad mener forfatteren med, at lysten »kommer af sig selv«?','Man får lyst, når man er i gang','Man får lyst i søvne om natten','Lysten kommer aldrig','Andre skaber lysten for en','Efter få minutter plejer det at blive sjovt.'],
 ['b','Hvad er forfatterens hensigt med teksten?','At overbevise læseren om, at motion er vigtig','At underholde med en sjov og lang historie','At forklare, hvordan man spiller fodbold','At sælge sportsudstyr til børn','Teksten bruger fakta og forskning til at give grunde til at bevæge sig.'],
 ['b','Hvorfor slutter teksten med, at det sværeste er at komme i gang?','Fordi mange kan genkende det og få mod','Fordi forfatteren er træt','Fordi det er helt umuligt at komme i gang','Fordi det er en vittighed','Når man ved, at lysten kommer, tør man begynde.'],
]]],
});

/* ---------- Tekster kun til Avanceret (side 4 i de eventyr-dele): fagtekst, fabel, digt, instruktion ---------- */
const A_AERT=tale('h3_aert','Ærter i haven',{
1:[[`Ærter vokser i en lang, grøn bælg. I bælgen sidder små, runde ærter. Man sår dem i foråret. Planten klatrer op ad en pind. Ærter smager sødt.`,[
 ['l','Hvor sidder ærterne?','I en grøn bælg','I jorden','I et stort blad','I en kasse'],
 ['l','Hvornår sår man ærter?','I foråret','I vinteren','I efteråret','Om natten'],
 ['o:bælg','','Det grønne hylster om ærterne','En slags sko til at gå i skoven','En blomst','En lille bold af glas','En bælg er det grønne rør, ærterne sidder i.'],
 ['m','Hvorfor har planten brug for en pind?','Den klatrer op ad den','Den er sulten','Den vil sove','Den er bange for noget','Ærteplanten snor sig opad.'],
 ['b','Hvad vil teksten fortælle?','Hvordan ærter vokser','En historie om en prinsesse','At man skal spise ærter','At bælge er farlige','Teksten giver fakta om ærter.'],
]]],
2:[[`Ærter er en af de ældste afgrøder, vi kender. De vokser i en lang bælg, og i hver bælg sidder fem til ti ærter. Man sår ærterne i april, når jorden er blevet varm. Planten har tynde ranker, som snor sig om en pind eller et net. Derfor kan den komme højt op og få masser af sol. Efter nogle uger kommer der små hvide blomster, og så vokser bælgene. Man høster ærterne, når bælgene er buttede og grønne. De smager sødest, hvis man spiser dem frisk.`,[
 ['l','Hvornår sår man ærter?','I april','I december','I oktober','I juli'],
 ['l','Hvad snor ærteplanten sig om?','En pind eller et net','En sten fra bunden af en sø','En flaske','En bold og en pind'],
 ['o:ranker','','Tynde stængler, der kan snoe sig','Små frø, som sidder i en kasse','Store blade','Hårde rødder i jorden','Ranker er tynde dele, der holder fast.'],
 ['o:høster','','Samler det, der er vokset','Planter noget nyt i et højt bed','Vander noget','Smider noget helt væk','At høste er at tage afgrøden fra marken.'],
 ['m','Hvorfor sår man først, når jorden er varm?','Frøene vokser bedst i varm jord','Ærter kan ikke lide sol','Man er doven og vil ikke vente','Jorden er hård og tør','Kold jord kan få frøene til ikke at spire.'],
 ['m','Hvorfor kommer planten højt op?','Så den får masser af sol','Så fuglene ikke ser den','Så den ikke bliver vandet','Så den bliver pæn','Planter har brug for lys for at vokse.'],
 ['m','Hvad har ærteplanten og prinsessen på ærten tilfælles?','Begge handler om ærter','Begge handler om slotte','Begge handler om kongen','Begge handler om regn','Eventyret har en ært. Teksten fortæller om, hvor ærter kommer fra.'],
 ['b','Hvorfor skriver forfatteren »frisk«?','Fordi friske ærter smager bedst','Fordi ærter altid er meget gamle','Fordi ærter er farlige','Fordi man ikke må spise dem rå','Efter høsten mister de sødme.'],
 ['b','Hvilken slags tekst er det?','En fagtekst','Et eventyr','Et digt','En vittighed','Teksten giver fakta og forklaringer.'],
]]],
3:[[`Ærter hører til de ældste afgrøder, mennesker har dyrket. Planten er en slags urt, der har rødder med små knolde, som tager kvælstof fra luften og gør jorden mere frugtbar. Derfor bruger landmænd ærter til at gøre marken klar til næste afgrøde. Frøene sås i april, og efter en uge til ti dage begynder de at spire. Planten har ranker, som snor sig om en pind eller et net, så den kan komme højt op og få solens lys. I juni kommer der hvide blomster, og herefter vokser de lange bælge. I hver bælg sidder fem til ti ærter, og de smager sødest, når man høster dem, mens bælgene stadig er buttede og grønne. Efterlader man dem for længe, bliver ærterne store og mælede. I eventyret om prinsessen på ærten er ærten en lille, hård ting. I virkeligheden er en frisk ært blød og sød, men en tør ært kan være meget hård.`,[
 ['l','Hvad gør rodknoldene?','Tager kvælstof fra luften','Suger vand fra regnen','Holder planten fast i muren','Laver blomster'],
 ['l','Hvornår kommer de hvide blomster?','I juni','I januar','I november','I marts'],
 ['o:frugtbar','','God til at få planter til at vokse','Meget tør og fuld af sand','Fuld af sten','Kold, våd og mørk','Frugtbar jord giver rige afgrøder.'],
 ['o:mælede','','Tørre og tunge som mel','Meget søde','Helt flydende','Helt gennemsigtige og lette','Mælede ærter er tørre og smager ikke godt.'],
 ['m','Hvorfor bruger landmænd ærter, før næste afgrøde?','Jorden bliver mere frugtbar','Ærter holder dyr væk','Ærter er billigere end korn','Ærter er pæne','Rodknoldene tilfører kvælstof.'],
 ['m','Hvorfor skal man høste, mens bælgene er buttede og grønne?','Så smager ærterne sødest','Så er bælgene lettest at åbne','Så er planterne døde','Så er det koldt','Teksten siger, at ærterne bliver mælede, hvis de står for længe.'],
 ['m','Hvilken forskel er der på ærten i teksten og ærten i eventyret?','I eventyret er den en lille, hård ting','I eventyret er den stor og blød som en pude','I eventyret er den sød','I eventyret er den grøn og blød','Teksten sammenligner med eventyret.'],
 ['m','Hvad tror du, at teksten vil vise ved at nævne eventyret?','At ærter også findes i fortællinger','At eventyret er forkert og opdigtet','At ærter er farlige','At alle prinsesser kan lide ærter','Forfatteren bruger et kendt eksempel til at fange læseren.'],
 ['b','Hvad er forfatterens hensigt?','At forklare og fortælle fakta om ærter','At skræmme læseren med en spøgelseshistorie','At sælge frø','At få læseren til at grine højt','Teksten bruger tal og forklaringer.'],
 ['b','Hvad lærer vi om forskellen på en fagtekst og et eventyr?','En fagtekst giver fakta, et eventyr fortæller en historie','De er helt ens og kan ikke skelnes','Et eventyr er altid sandt','En fagtekst har altid rim og vers','Teksten viser to måder at skrive om en ært.'],
]]],
});

const A_PAAFUGL=tale('h3_paafugl','Den stolte påfugl',{
1:[[`En påfugl var meget stolt af sin hale. Den viste den frem for alle dyrene. En lille krage sad i et træ. »Din hale er pæn,« sagde kragen, »men kan den flyve?« Påfuglen sagde ikke noget.`,[
 ['l','Hvad var påfuglen stolt af?','Sin hale','Sine ben','Sit navn','Sit hus'],
 ['l','Hvem sad i et træ?','En krage','En ugle','En hare','En skovræv'],
 ['o:stolt','','Glad for noget, man har eller kan','Bange for noget, man ikke kender','Sur på nogen','Meget sulten','At være stolt er at være glad for sig selv.'],
 ['m','Hvorfor sagde påfuglen ikke noget?','Den kunne ikke svare','Den sov','Den var sur på træet','Den ville spise','Halen kunne ikke hjælpe den med at flyve.'],
 ['b','Hvad vil kragen gerne have, at påfuglen tænker over?','At pynt ikke er alt','At kragen er pænest','At træet er højt','At hale er farlig','Kragen spørger, om halen kan noget nyttigt.'],
]]],
2:[[`I en stor have gik en påfugl rundt og viste sin smukke hale frem for alle dyrene. »Se på mig!« råbte den. »Ingen har så flotte fjer som jeg.« Dyrene beundrede den, men en lille krage sad stille i et træ. »Det er sandt, du er smuk,« sagde kragen. »Men en dag får du brug for andet end fjer.« Påfuglen lo. Få dage senere kom en ræv luskende. Kragen fløj hurtigt op i træet. Påfuglen ville også flyve, men dens tunge hale var i vejen. Den nåede kun lige at slippe væk med et brøl.`,[
 ['l','Hvem kom luskende?','En ræv','En ugle','En hare','En hund'],
 ['l','Hvad sagde påfuglen til dyrene?','Ingen har så flotte fjer som jeg','Jeg er træt og vil gerne sove','Jeg er bange','Jeg er sulten og træt','Påfuglen praler.'],
 ['o:luskende','','Listende stille','Løbende hurtigt','Dansende højt','Sovende længe','At luske er at snige sig.'],
 ['o:beundrede','','Syntes, den var meget flot','Var bange for den og løb væk','Lo ad den','Glemte den helt','At beundre er at synes, at nogen er dygtig eller smuk.'],
 ['m','Hvorfor kunne kragen flyve væk, men ikke påfuglen?','Påfuglens hale var tung og i vejen','Kragen var større og tungere end påfuglen','Påfuglen sov','Påfuglen var syg den dag','Teksten siger, at halen var i vejen.'],
 ['m','Hvorfor lo påfuglen af kragens ord?','Den troede, at den ikke havde brug for andet','Den syntes, kragen var sjov','Den var bange for kragen og ræven','Den ville drille ræven bagefter','Den var for stolt til at lytte.'],
 ['m','Hvad har påfuglen tilfælles med kejseren i eventyret?','Begge er for optaget af udseendet','Begge er bange for rævene','Begge elsker nødder og frø af alle slags','Begge er fattige og sultne','Kejseren elskede nyt tøj. Påfuglen elsker sin hale.'],
 ['b','Hvad er morale i fablen?','Det vigtigste er ikke, hvordan man ser ud','Man skal være bange for ræve','Krager er kloge og kender alle fabler','Man skal ikke tale med nogen dyr','Fablen viser, at pynt ikke hjælper i nød.'],
 ['b','Hvorfor er dyr hovedpersoner i en fabel?','De viser menneskers fejl og styrker','Man vil fortælle om dyr','Dyr er sjove at have i haven','Børn kan lide dyr og fabler','En fabel bruger dyr til at fortælle om mennesker.'],
]]],
3:[[`I en stor have gik en påfugl rundt og viste sin smukke hale frem for alle dyrene. »Se på mig!« råbte den. »Ingen har så flotte fjer som jeg.« Egernet nikkede, og duen sagde, at det var den flotteste hale i hele verden. Kun en lille krage, der sad stille i et træ, sagde ingenting. »Hvad med dig?« spurgte påfuglen. »Har du ikke noget at sige?« Kragen vendte hovedet. »Det er sandt, du er smuk,« sagde den. »Men en dag får du brug for andet end fjer.« Påfuglen lo hånligt, og den fortsatte med at rejse sig og vise sin hale.
Få dage senere kom en sulten ræv luskende gennem hegnet. Alle dyrene stak af. Kragen fløj med lethed op i træet. Påfuglen ville gøre det samme, men den tunge, brede hale hang i vejen, og den kunne kun flagre hen over jorden. Ræven var lige i hælene på den, og påfuglen slap kun væk, fordi en dør stod åben. Den tabte tre fjer på flugten. Bagefter sad den længe og hvilede sig. »Måske skulle jeg have lyttet,« mumlede den.`,[
 ['l','Hvor mange fjer tabte påfuglen på flugten?','Tre','To','Fem','Ti'],
 ['l','Hvad sagde duen om halen?','At den var den flotteste i hele verden','At den var for tung til at kunne løfte','At den var grim','At den var alt for lille','Duen roste påfuglen.'],
 ['o:hånligt','','På en måde, der gør nar af andre','På en venlig og ret blid måde','På en bange måde','På en søvnig og træt måde','At le hånligt er at le ad en anden.'],
 ['o:flagre','','Slå med vingerne uden at komme rigtig op','Svømme langsomt rundt i vandet','Sove roligt','Løbe meget hurtigt','At flagre er at slå uroligt med vingerne.'],
 ['m','Hvorfor sagde kragen ingenting først?','Den ville ikke rose uden at mene det','Den kunne slet ikke tale med dyrene','Den var bange','Den var ligeglad med haven','Kragen venter og siger sin ærlige mening bagefter.'],
 ['m','Hvorfor stak alle dyrene af, da ræven kom?','De var bange for at blive spist','De var trætte af at stå i haven','De ville lege','De ville se på påfuglen','Ræve jager andre dyr.'],
 ['m','Hvad er forskellen på kragen og de andre dyr?','Kragen siger sin ærlige mening','Kragen er større','Kragen er mere smuk','Kragen kan ikke flyve særlig langt','De andre roser, men kragen er ærlig.'],
 ['m','Hvad har påfuglen og kejseren i eventyret tilfælles?','Begge er stolte af deres udseende','Begge bor på et stort slot sammen','Begge er bange for kragen','Begge kan flyve meget højt','Kejseren ville have flot tøj. Påfuglen ville have flot hale.'],
 ['b','Hvad tænker påfuglen, da den siger »måske skulle jeg have lyttet«?','At den har lært noget af kragen','At den er sur på kragen','At den vil have flere fjer','At den vil bo i et træ fremover','Den indrømmer, at kragen havde ret.'],
 ['b','Hvad er fablens morale?','Pynt og ros kan ikke erstatte at være klog og nyttig','Man skal altid være bange for ræve','Krager er altid bedre end alle påfugle','Man skal aldrig vise, hvad man kan','Påfuglen tænkte kun på sin hale.'],
]]],
});

const A_SVANE=tale('h3_svane','Svanen',{
1:[[`Knopsvanen er Danmarks nationalfugl. Den er stor og hvid. Den har et orange næb med en sort knop. Svanen bor ved søer og åer. Den spiser planter fra vandet.`,[
 ['l','Hvad er Danmarks nationalfugl?','Knopsvanen','Dagduen','Havørnen','Storken'],
 ['l','Hvad spiser svanen?','Planter fra vandet','Fisk fra havet','Orme fra jorden og haven','Frø fra træerne'],
 ['o:nationalfugl','','Landets særlige fugl','En fugl uden vinger','En meget lille fugl','En fugl, der bor i skoven','En nationalfugl er et lands symbol.'],
 ['m','Hvorfor bor svanen ved søer?','Den finder sin mad i vandet','Den kan slet ikke flyve særlig højt','Den er bange for tør jord','Den vil have varme','Den spiser planter fra vandet.'],
 ['b','Hvad vil teksten fortælle?','Fakta om knopsvanen','En historie om en ælling','En gyserhistorie','Noget om fisk','Det er en fagtekst.'],
]]],
2:[[`Knopsvanen er en af Danmarks største fugle. En voksen svane kan veje op til tolv kilo. Den er helt hvid og har et orange næb med en sort knop øverst. Svanerne bygger deres rede ved vandkanten af siv og græs. Hunnen lægger fem til syv æg og ruger i omkring fem uger. Når ungerne er født, er de gråbrune. De bliver først helt hvide, når de er et til to år gamle. Svanen spiser mest planter, som den finder under vandet.`,[
 ['l','Hvor mange æg lægger hunnen?','Fem til syv','To','Omkring tyve','Ét'],
 ['l','Hvilken farve har ungerne?','Gråbrune','Hvide','Sorte','Orange og sorte'],
 ['o:ruger','','Sidder på æggene for at holde dem varme','Samler siv og græs til reden','Svømmer rundt i søen hele dagen','Flyver væk','At ruge er at sidde på æggene, så ungerne udvikler sig.'],
 ['o:vandkanten','','Kanten, hvor vandet møder land','Bunden af søen','Toppen af et højt træ i skoven','Midten af en stor mark','Vandkanten er der, hvor jorden ender og vandet begynder.'],
 ['m','Hvorfor kan man kende ungerne fra de voksne?','Ungerne er gråbrune','Ungerne er større','Ungerne har sort næb','Ungerne har knop','Teksten siger, at de først bliver hvide, når de er et til to år.'],
 ['m','Hvorfor ruger hunnen så længe?','Æggene skal være varme, til ungerne er klar','Hun har ikke andet at lave','Hun er træt af at sidde stille','Der er koldt, og hun vil blive varm','Æggene skal holdes varme.'],
 ['m','Hvordan passer teksten sammen med eventyret om Den grimme ælling?','Ungerne er gråbrune, og voksne er hvide','Alle svaner er grimme','Ællinger er svaner, og svaner er ællinger','Svaner er rødlige og brune hele livet','I eventyret bliver ællingen til en hvid svane.'],
 ['b','Hvorfor skriver forfatteren »op til tolv kilo«?','For at vise, hvor store de kan blive','For at gøre svanen farlig','For at sælge svaner','For at gøre dem sjove og søde at se på','Tal viser, at svanen er stor.'],
 ['b','Hvad er teksten?','En fagtekst','Et eventyr','En fabel','Et digt om dyr','Den giver fakta.'],
]]],
3:[[`Knopsvanen blev Danmarks nationalfugl i 1984, og den er blandt de tungeste fugle, der kan flyve. En voksen hanfugl kan veje op til tolv kilo og har et vingefang på over to meter. Svanerne lever i par, ofte livet igennem. I foråret bygger de en stor rede af siv og græs ved vandkanten, og hunnen lægger fem til syv æg. Hun ruger i omkring fem uger, mens hannen vogter reden og kan gå til angreb, hvis en fremmed kommer for tæt på. Ungerne er gråbrune og kan svømme næsten med det samme. Først i andet leveår får de den hvide fjerdragt. Det er det, H.C. Andersen bruger i eventyret om den grimme ælling, selvom ællingen i virkeligheden ikke er en ælling, men en svaneunge. Om vinteren samles mange svaner ved åbent vand, hvor de kan finde planter, og hvor folk ofte kommer for at fodre dem. Man bør ikke give dem brød, men gerne korn.`,[
 ['l','Hvornår blev knopsvanen Danmarks nationalfugl?','I 1984','I 1884','I 1584','I 2084'],
 ['l','Hvor lang tid ruger hunnen?','Omkring fem uger','Omkring fem dage','Omkring fem måneder','Omkring fem år'],
 ['o:vogter','','Passer på og holder øje med','Gemmer sig for','Spiser af maden, der ligger der','Kaster sten efter noget','At vogte er at holde vagt og passe på.'],
 ['o:fjerdragt','','Fjerene på en fugl','En slags tøj, som fuglen tager på','Et rede','Et stort bur','Fjerdragten er fuglens fjer.'],
 ['m','Hvorfor kan hannen gå til angreb?','Han vil beskytte reden og æggene','Han er sulten','Han er sur på hunnen og vil skælde ud','Han vil have mad fra naboen','Teksten siger, at han vogter reden.'],
 ['m','Hvorfor kan man sige, at ællingen i eventyret ikke er en ælling?','Den er i virkeligheden en svaneunge','Den er en and','Den er en gås, som har mistet sin flok','Den er en lille krage','Forfatteren af teksten forklarer, at ællingen er en svaneunge.'],
 ['m','Hvad kan man slutte om svanerne, siden de samles ved åbent vand?','Her kan de finde mad, når søer fryser','De ligger i sneen og venter på foråret','De bygger rede','De sover i vandet om natten','De samles, hvor de kan finde planter.'],
 ['m','Hvordan hænger denne tekst sammen med eventyret?','Teksten forklarer, hvad der sker med en rigtig svaneunge','Teksten fortæller om en prins og en svane','Teksten er et eventyr','Teksten handler kun om ællinger og ænder','Den viser, at ungerne bliver hvide, ligesom i eventyret.'],
 ['b','Hvorfor slutter teksten med et råd om at give korn?','Forfatteren vil beskytte svanerne','Forfatteren vil sælge korn til dem, der læser','Forfatteren kan ikke lide brød','Forfatteren er træt af at skrive','Brød er ikke godt for svaner.'],
 ['b','Hvad er forfatterens hensigt?','At fortælle fakta og give et godt råd','At skræmme læseren med en farlig fugl','At få læseren til at le','At sælge bøger om svaner','Teksten forklarer og slutter med et råd.'],
]]],
});

const A_DIGT=tale('h3_digt','Klods-Hans’ sang',{
1:[[`Jeg har ingen hest at ride på,
men en gedebuk kan også gå.`,[
 ['l','Hvad rider personen på?','En gedebuk','En hest','En cykel','En ko på marken'],
 ['l','Hvilke ord rimer?','på og gå','hest og buk','ride og gå','ingen og hest','Ordene »på« og »gå« slutter med næsten samme lyd.'],
 ['o:ingen','','Ikke nogen','Mange','Lidt','Alle sammen','Ingen betyder ikke nogen.'],
 ['m','Hvorfor rider personen på en gedebuk?','Der er ingen hest','Gedebukke er hurtigere','Hesten er syg','Gedebukken er stor','Personen har ingen hest.'],
 ['b','Hvordan har personen det?','Tilfreds med det, han har','Meget vred','Bange for alt omkring ham selv','Misundelig på de andre','Han siger, at gedebukken også kan gå.'],
]]],
2:[[`Jeg har ingen hest at ride på,
men en gedebuk kan også gå.
Den har skæg og horn og hår,
og vi kommer frem, så sandt jeg står.
Hej, du konge, her kommer jeg,
vil du have et ord med mig?`,[
 ['l','Hvad har gedebukken ifølge digtet?','Skæg, horn og hår','Vinger og hale','Hjul og motor','Næb og fjer som en fugl'],
 ['l','Hvem hilser personen på?','Kongen','Prinsessen','En heks','En soldat'],
 ['o:horn','','Hårde spidser på hovedet','Et blæseinstrument til maden','En sko','Et blad','Dyr som geder har horn på hovedet.'],
 ['o:så sandt jeg står','','Det er helt sikkert','Jeg er træt af at stå','Jeg står på et bord','Jeg er ved at falde','Det er en måde at sige »det er sandt« på.'],
 ['m','Hvilke linjer rimer?','Jeg og mig','Hest og konge','Skæg og horn','Hej og her','Linje 5 og 6 slutter med jeg og mig.'],
 ['m','Hvorfor siger personen »Hej, du konge«?','Han vil tale med kongen','Han er vred på kongen','Han vil sælge noget','Han vil gerne hjem igen','Han hilser pænt og spørger, om kongen vil tale med ham.'],
 ['m','Hvad tænker du om personens mod?','Han er modig, når han kommer med en gedebuk','Han er bange og vil helst gemme sig','Han er sur','Han er dum og ligeglad med alt','Han tør tale til kongen.'],
 ['b','Hvad tænker personen om sin gedebuk?','At den er god nok','At den er for lille','At den er for grim','At den er farlig','Han er stolt af den og kommer afsted.'],
 ['b','Hvad er forskellen på et digt og en fortælling?','Digtet er kort, har linjer og ofte rim','Digtet er altid sandt','Fortællingen har altid rim','Der er ingen forskel på dem overhovedet','Digte har linjer, rytme og ofte rim.'],
]]],
3:[[`Jeg har ingen hest at ride på,
men en gedebuk kan også gå.
Den har skæg og horn og hår,
og vi kommer frem, så sandt jeg står.
Hej, du konge, her kommer jeg,
vil du have et ord med mig?
Jeg er ikke klog og ikke stor,
men jeg gør, hvad jeg har lovet min mor.`,[
 ['l','Hvad har personen lovet sin mor?','At gøre det, han har sagt','At blive hjemme','At købe en hest','At synge en sang for sin mor','Digtets sidste linje siger det.'],
 ['l','Hvor mange linjer har digtet?','Otte','Seks','Fire','Tolv'],
 ['o:lovet','','Sagt, at man vil gøre noget','Mistet noget, man havde lånt af andre','Glemt noget','Købt noget i en butik','At love noget er at sige, at man gør det.'],
 ['o:klog','','Som ved og forstår meget','Som er sulten','Som er stor','Som er hurtig til at løbe','At være klog er at have forstand.'],
 ['m','Hvilke ord rimer i de to sidste linjer?','stor og mor','klog og stor','jeg og mig','lovet og mor','De to linjer slutter med stor og mor.'],
 ['m','Hvorfor siger personen, at han ikke er klog og ikke stor?','Han er beskeden og ærlig','Han er vred','Han vil have ros','Han vil snyde alle sammen','Han tænker ikke højt om sig selv, men tør alligevel.'],
 ['m','Hvilken følelse får man af digtets rytme?','Munter og frimodig','Trist og meget stille og alene','Uhyggelig','Søvnig og træt','Rytmen er let og hurtig.'],
 ['m','Hvad har digtet og eventyret om Klods-Hans tilfælles?','Hovedpersonen har kun en gedebuk, men møder kongen','Begge har en prinsesse og et stort slot','Begge har en heks','Begge har en hest og en ridder','I eventyret rider Klods-Hans på en gedebuk til kongens slot.'],
 ['b','Hvad vil digteren gerne sige?','At man ikke behøver at være stor for at turde','At gedebukke er gode at ride på for alle','At konger altid er sure og vrede','At man skal være klog','Personen er lille, men modig.'],
 ['b','Hvilke virkemidler bruger digtet?','Rim og gentagelser','Tal og tabeller','Billeder og kort','Spørgsmål og svar fra børn','Digtet bruger rim som på/gå og hår/står.'],
]]],
});

const A_SVALE=tale('h3_svale','Svalens lange rejse',{
1:[[`Svalen kommer til Danmark i foråret. Den bygger en rede af mudder. Om efteråret flyver den til Afrika. Det er en meget lang tur.`,[
 ['l','Hvornår kommer svalen til Danmark?','I foråret','I vinteren','I efteråret','Om natten'],
 ['l','Hvad bygger den reden af?','Mudder','Sten','Sne','Gennemsigtigt glas'],
 ['o:mudder','','Våd, blød jord','Tør sand fra en strand ved havet','Hård sten','Sne og is','Mudder er jord blandet med vand.'],
 ['m','Hvorfor flyver svalen til Afrika?','Der er varmt','Der er sne','Der er mørkt','Der er koldt','Om vinteren er der koldt i Danmark.'],
 ['b','Hvad vil teksten fortælle?','At svalen rejser langt','At svalen er farlig','At svalen er stor','At svalen er sur på alle','Teksten handler om svalens årstider.'],
]]],
2:[[`Landsvalen er en lille fugl, der tilbringer vinteren i Afrika syd for Sahara. Hver forår flyver den næsten ti tusind kilometer tilbage til Danmark. Den kommer i april og maj og bygger en rede af mudder under et tag eller i en stald. Svalen fanger insekter, mens den flyver, og kan ikke finde mad, når det er koldt. Derfor må den rejse. I september samles svalerne på ledninger, og så begynder turen sydpå. Ikke alle når frem. Storm og sult gør rejsen farlig.`,[
 ['l','Hvor tilbringer landsvalen vinteren?','I Afrika syd for Sahara','I Grønland, hvor der er is og sne','I Norge','I det kolde Rusland'],
 ['l','Hvornår samles svalerne på ledninger?','I september','I januar','I april','I midten af juli'],
 ['o:tilbringer','','Er et sted i en periode','Køber noget','Glemmer noget, man ikke vil huske','Spiser noget lækkert','At tilbringe tid er at være et sted en stund.'],
 ['o:insekter','','Små dyr som fluer og myg','Store dyr som elefanter','Fisk i havet','Planter i skoven og haven','Insekter er små dyr med seks ben.'],
 ['m','Hvorfor kan svalen ikke blive i Danmark om vinteren?','Der er ingen insekter at fange','Der er for meget lys','Den er bange for sne','Der er for mange svaler i landet','Den fanger insekter i luften, og de findes ikke om vinteren.'],
 ['m','Hvorfor samles svalerne på ledninger?','De gør sig klar til afrejsen','De hviler sig efter en lang rejse','De bygger reder','De fanger mus i laden','De samles, før de flyver sydpå.'],
 ['m','Hvad kan man sammenligne med Tommelise?','Begge møder en svale','Begge bor i Afrika','Begge er små insekter','Begge bor i en stald','I eventyret hjælper Tommelise en svale, der er stiv af kulde.'],
 ['b','Hvorfor skriver forfatteren, at ikke alle når frem?','For at vise, at rejsen er farlig','For at skræmme læseren med en farlig fugl','For at sælge billetter','For at gøre svalen meget glad','Teksten fortæller også om farer.'],
 ['b','Hvilken slags tekst er det?','En fagtekst','Et digt','Et eventyr','En vittighed','Teksten giver fakta om en fugl.'],
]]],
3:[[`Landsvalen vejer kun omkring tyve gram, men den klarer en rejse på næsten ti tusind kilometer to gange hvert år. Når nætterne bliver længere i august og september, samles svalerne i store flokke på ledninger og i tagrender. Forskere mener, at de mærker, at dagene bliver kortere, og at deres indre ur fortæller dem, at tiden er inde. Turen går over Europa og Middelhavet og videre over Sahara til Sydafrika. Undervejs flyver de både dag og nat, hvis vejret tillader det, og de fanger insekter i flugten. Mange svaler dør af udmattelse, af sult eller i storme. Alligevel vender de tilbage næste forår og bygger redekopper af mudder og spyt under tage og i stalde. Selv samme par vender ofte tilbage til samme rede. Hvordan svalerne finder vej, er ikke helt forstået, men de kan bruge solen, stjernerne og jordens magnetfelt.`,[
 ['l','Hvor meget vejer en landsvale?','Omkring tyve gram','Omkring tyve kilo','Omkring to gram','Omkring to hundrede gram'],
 ['l','Hvad bygger de redekopperne af?','Mudder og spyt','Strå og fjer','Sne og is','Sten, sand og græs'],
 ['o:udmattelse','','At være helt udkørt og uden kræfter','At være meget glad og have masser af energi','At være vred','At være meget sulten','Udmattelse er en kæmpe træthed.'],
 ['o:magnetfelt','','Usynlig kraft rundt om Jorden','En stor have med mange blomster og træer','En lang gade','Et tykt, varmt tæppe','Jordens magnetfelt kan en kompasnål mærke.'],
 ['m','Hvorfor samles svalerne i flokke på ledninger?','De gør sig klar til at flyve sydpå sammen','De spiser sne og drikker koldt vand','De bygger reder','De leger og synger sammen','Samlingen sker, før turen sydpå begynder.'],
 ['m','Hvad er forskellen på dagene i august og i juni?','Dagene bliver kortere','Dagene bliver længere','Dagene bliver varmere','Dagene bliver tørrere','Nætterne bliver længere, og det mærker svalerne.'],
 ['m','Hvad har forfatteren til fælles med forfatteren til Tommelise om svalen?','Begge viser, at svalen er et vigtigt dyr','Begge siger, at svalen er farlig for alle mennesker','Begge handler om en prinsesse','Begge handler om mus og katte','Tommelise redder en svale. Teksten fortæller om, hvor lang rejse den klarer.'],
 ['m','Hvad tyder det på, at svalerne vender tilbage til samme rede?','De husker, hvor de bor','De er dumme','De kan ikke bygge','De har ikke andre steder','At mange par kommer tilbage, tyder på, at de kender stedet.'],
 ['b','Hvorfor slutter teksten med, at man ikke helt forstår det?','Forfatteren er ærlig om, hvad man ikke ved','Forfatteren har glemt, hvad der egentlig sker','Forfatteren vil narre læseren','Det er en vittighed fra forfatteren','Forskning ved ikke alt.'],
 ['b','Hvad er forfatterens hensigt?','At forklare og vække respekt for svalen','At skræmme børn med fortællinger om rejser','At sælge rejser','At fortælle et eventyr om en fugl','Teksten er fuld af fakta og får svalens rejse til at lyde imponerende.'],
]]],
});

const A_FUGLE=tale('h3_fugle','Sådan hjælper du fuglene',{
1:[[`Om vinteren er der lidt mad til fuglene. Du kan hjælpe dem. Hæng en fedtbold op i et træ. Kom frø i en foderbræt. Husk også at give dem vand.`,[
 ['l','Hvad kan du hænge op i et træ?','En fedtbold','En sten','En bog','En gammel sko'],
 ['l','Hvad skal du også give fuglene?','Vand','Sne','Slik','Legetøj'],
 ['o:fedtbold','','En kugle af fedt og frø','En kugle af is','En kugle af papir','En kugle af sand og sten','En fedtbold er mad til fuglene.'],
 ['m','Hvorfor skal man hjælpe fuglene om vinteren?','Der er lidt mad','Der er for varmt','De kan ikke flyve','De er sure','Teksten siger, at der er lidt mad.'],
 ['b','Hvad vil teksten gerne?','Få læseren til at hjælpe fuglene','Skræmme læseren, så hun bliver bange for fugle','Sælge fedtbolde','Fortælle en spændende historie','Teksten giver råd.'],
]]],
2:[[`Fra november til marts har fuglene svært ved at finde mad. Du kan hjælpe dem ved at sætte et foderbræt op i haven. Kom solsikkefrø og hirse på brættet, og hæng fedtbolde op i et træ. Husk at tage fedtbolden ud af nettet, for fuglene kan komme til at sidde fast i nettet. Sørg for, at fuglene kan få friskt vand hver dag, og at vandet ikke fryser. Stil foderbrættet et sted, hvor katte ikke kan nå fuglene. Rens det en gang om ugen, så fuglene ikke bliver syge.`,[
 ['l','Hvornår har fuglene svært ved at finde mad?','Fra november til marts','Fra maj til august hver sommer','Kun om natten','Hele året rundt'],
 ['l','Hvor ofte skal foderbrættet renses?','En gang om ugen','Hver time','En gang om året','Aldrig'],
 ['o:hirse','','En slags små frø','En slags sko','En slags sten','En slags blomst i haven','Hirse er små frø, som fugle kan lide.'],
 ['o:rens','','Gør rent','Fyld op','Flyt væk','Mal','At rense er at gøre rent.'],
 ['m','Hvorfor skal man tage fedtbolden ud af nettet?','Fuglene kan sidde fast i nettet','Nettet er dyrt','Fedtet smelter','Fuglene er bange for stærke farver','Teksten forklarer, at fuglene kan komme til at sidde fast.'],
 ['m','Hvorfor skal foderbrættet stå, hvor katte ikke kan nå?','Så fuglene ikke bliver fanget','Så kattene ikke bliver sultne','Så brættet ikke vælter','Så det ikke regner ind','Katte jager fugle.'],
 ['m','Hvorfor skal man rense brættet?','Så fuglene ikke bliver syge','Så brættet bliver pænt','Så man ikke glemmer det','Så det bliver for tungt at bære','Beskidt foder kan sprede sygdom.'],
 ['b','Hvad kan man se ud fra rækkefølgen af rådene?','Forfatteren går skridt for skridt','Forfatteren glemmer det vigtige, mens hun skriver','Forfatteren vil skræmme','Forfatteren er sur på læseren','Rådene kommer i en fornuftig orden.'],
 ['b','Hvilken slags tekst er det?','En instruktion','Et digt','Et eventyr','En fabel om en fugl','Den fortæller, hvordan man gør noget.'],
]]],
3:[[`Når vinteren melder sig, bliver det svært for de fugle, der ikke flyver sydpå, at finde nok mad. Her kan du gøre en forskel. Sæt først et foderbræt op på et sted, hvor du kan se det fra et vindue, men hvor katte ikke kan nå op. Fyld brættet med solsikkefrø, hirse og knuste nødder. Undgå brød og salt mad, fordi det er svært for fuglene at fordøje. Hæng derefter fedtbolde op i et træ, men fjern nettet, for fuglenes tæer kan sætte sig fast. Det er lige så vigtigt med vand som med mad, så sørg for en flad skål, som du hælder friskt vand i hver dag. Når temperaturen er under nul, kan du bruge lunkent vand, så det ikke fryser med det samme. Rens brættet en gang om ugen med varmt vand og børste, for ellers kan sygdomme spredes mellem fuglene. Sæt gerne en lille liste på køleskabet, så du husker det. Hvis du er heldig, ser du allerede i løbet af få dage både musvit, gråspurv og blåmejse.`,[
 ['l','Hvilke fugle kan du se efter få dage?','Musvit, gråspurv og blåmejse','Ørn, svane og gås','Pingvin, papegøje og ørn fra zoo','Stork, svale og gøg'],
 ['l','Hvad skal du undgå at give fuglene?','Brød og salt mad','Solsikkefrø','Hirse','Knuste og usaltede nødder'],
 ['o:fordøje','','Nedbryde mad i kroppen','Kaste med mad efter hinanden i skolen','Gemme mad','Lave mad til fuglene','At fordøje er, når kroppen bruger maden.'],
 ['o:lunkent','','Varmt, men ikke kogende','Koldt som is, og endnu koldere','Meget varmt','Hårdt og koldt','Lunkent vand er blidt varmt.'],
 ['m','Hvorfor skal foderbrættet kunne ses fra et vindue?','Så man kan følge fuglene','Så fuglene kan se ind','Så vinduet ikke bliver beskidt','Så katten kan se fuglene','Man vil kunne betragte fuglene og se, hvornår brættet skal fyldes.'],
 ['m','Hvorfor bruger man lunkent vand, når det er frostvejr?','Så vandet ikke fryser med det samme','Så fuglene kan bade','Så vandet smager godt','Så skålen ikke går i stykker i kulden','Det tager længere tid for lunkent vand at fryse.'],
 ['m','Hvad ville ske, hvis man glemte at rense brættet?','Sygdomme kunne sprede sig','Fuglene blev tykke','Maden blev ny','Der kom flere og flere fugle','Teksten siger, at sygdomme kan spredes.'],
 ['m','Hvad er forskellen på et foderbræt og et eventyr?','Foderbrættet er virkeligt og nyttigt, eventyret er opdigtet','De er ens, begge er opdigtede','Eventyret er en instruktion','Foderbrættet er en fabel om fugle','Teksten er en instruktion og skal bruges i virkeligheden.'],
 ['b','Hvad tror du, forfatteren vil opnå?','At læseren får lyst til at hjælpe','At læseren bliver bange for at gå udenfor','At læseren køber noget','At læseren glemmer alt om fugle','Teksten bruger »du« og vil få læseren i gang.'],
 ['b','Hvorfor foreslår forfatteren en liste på køleskabet?','For at vise, at rutiner hjælper','For at pynte køkkenet med noget flot','For at skræmme læseren','For at lave sjov med læseren','Man husker lettere, når man har en påmindelse.'],
]]],
});

/* ---------- Banker ---------- */
/* På linjen: [lvl,tekst,spørgsmål,rigtigt,forkert,forkert,forkert,forklaring] */
const PLB=[
[1,'Mikkel har en gul cykel. Han cykler til skole hver dag.','Hvad farve har Mikkels cykel?','Gul','Rød','Blå','Grøn'],
[1,'Der er tre æbler i skålen. Ida spiser et af dem.','Hvor mange æbler er der i skålen i starten?','Tre','To','Fire','Et'],
[1,'Farmor bor i et hvidt hus ved søen. Hun har en stor have.','Hvor bor farmor?','Ved søen','Ved havet','I skoven','I byen'],
[1,'Katten Misser sover i en kurv. Om natten jager den mus.','Hvornår jager Misser mus?','Om natten','Om morgenen','Om eftermiddagen','Om middagen'],
[1,'I dag skal klassen på tur til skoven. Alle har madpakke med.','Hvor skal klassen hen?','Til skoven','Til havnen','Til biblioteket','Til zoo'],
[2,'Hver lørdag cykler Yasmin og hendes far til bageren. De køber rundstykker og en kanelsnegl. Yasmin får altid lov til at vælge kanelsneglen.','Hvad vælger Yasmin altid?','Kanelsneglen','Rundstykket','Et franskbrød','En kage'],
[2,'Skolens bibliotek er åbent mandag og onsdag fra klokken otte til tolv. Man må låne fem bøger ad gangen.','Hvor mange bøger må man låne?','Fem','Tolv','To','Otte'],
[2,'Elmer har fødselsdag i morgen. Han bliver ti år. Mor har bagt en chokoladekage med blå lys.','Hvor gammel bliver Elmer?','Ti år','Syv år','Tolv år','Ni år'],
[2,'I går regnede det hele dagen. I dag skinner solen, og himlen er klar. Børnene hopper i vandpytterne.','Hvad gør børnene?','Hopper i vandpytter','Bygger en snemand','Går i seng','Læser en bog i sengen'],
[2,'Lærke har tabt sin handske på vej hjem. Den er rød med en hvid stjerne. En dreng fandt den og afleverede den på kontoret.','Hvem afleverede handsken?','En dreng','Lærke','Læreren','Hendes mor'],
[3,'Havneområdet er blevet lavet om. Hvor der før lå lagerhaller, er der nu et lille badeområde med en sandstrand og en træbro. Åbningen var i juni, og mere end tusind mennesker kom for at bade.','Hvor mange mennesker kom til åbningen?','Mere end tusind','Cirka hundrede','Præcis ti','Over en million'],
[3,'Zainab er med i skolens cirkusprojekt. De øver hver tirsdag og torsdag i gymnastiksalen. Zainab lærer at jonglere med tre bolde, og den første forestilling er den femtende marts.','Hvilke dage øver de?','Tirsdag og torsdag','Mandag og fredag aften','Onsdag og lørdag','Hver dag'],
[3,'Nordsøen er et lavvandet hav med kraftige strømme. Tidevandet får vandstanden til at stige og falde to gange i døgnet. Ved Vadehavet kan man gå flere kilometer ud, når vandet er væk.','Hvor mange gange i døgnet stiger og falder vandet i Nordsøen?','To gange','Én gang','Fem gange','Hver time'],
[3,'Den første danske jernbane åbnede i 1847 mellem København og Roskilde. Turen tog ca. en time, og toget kørte ikke hurtigere end en cykel.','Hvornår åbnede den første danske jernbane?','I 1847','I 1947','I 1747','I 1647'],
[3,'Frida og Mads er tvillinger, men de er meget forskellige. Frida elsker at tegne og læse, mens Mads helst spiller fodbold og klatrer i træer. Begge to elsker dog at bage kager med mormor.','Hvad elsker begge tvillinger?','At bage kager med mormor','At tegne med farver og blyanter','At spille fodbold','At læse bøger i timen'],
].map(i=>{if(i[3].length>=Math.max(i[4].length,i[5].length,i[6].length)&&i.length<8)return i;return i});

/* Mellem linjerne, årsag og virkning: [lvl,tekst,spørgsmål,rigtigt,...] */
const MIDA=[
[1,'Tobias tager huen og vanterne på. Så går han ud i sneen.','Hvorfor tager Tobias huen og vanterne på?','Det er koldt','Det er varmt','Han skal i seng','Han skal i bad','Man tager varmt tøj på, når det er koldt.'],
[1,'Bamse gøer højt og logrer med halen. Nu kommer Mie hjem fra skole.','Hvorfor gøer Bamse?','Han er glad for, at Mie kommer','Han er sulten og vil gerne have mad','Han er bange','Han vil gerne sove','Hunde logrer, når de er glade.'],
[1,'Alma tørrer øjnene. Hendes ballon er fløjet op i luften.','Hvorfor tørrer Alma øjnene?','Hun har grædt','Hun er sulten','Hun er glad','Hun er sur','Man tørrer øjnene efter at have grædt.'],
[1,'Der er vand over det hele i køkkenet. Mor lukker for hanen.','Hvad er der sket?','Hanen har løbet over','Det har regnet','Der er sne','Mor har bagt en stor kage','Vandet kom fra en hane.'],
[1,'Karl står på en stol og rækker op efter kagedåsen.','Hvorfor står Karl på stolen?','Han kan ikke nå dåsen','Han vil danse','Han leger tag fat','Han skal vande planter','Man står på en stol for at nå højt op.'],
[2,'Ida trækker vejret hurtigt og har røde kinder. Hun smider sin taske i gangen og tager en stor slurk vand.','Hvad har Ida nok lavet lige før?','Løbet hjem','Sovet','Set tv','Siddet i bussen','Røde kinder og hurtig vejrtrækning kommer, når man har løbet.'],
[2,'Bagerens vindue var dugget til, og der duftede af varmt brød ude på fortovet. Der stod en lang kø.','Hvorfor er der en lang kø?','Brødet er friskbagt og dejligt','Bageren er lukket for i dag og i morgen','Brødet er gratis','Ingen vil have det brød','Duften og køen tyder på, at folk vil have det friske brød.'],
[2,'Oliver rejste sig og gik hen til vinduet. Han trak gardinet til side. Himlen var helt sort, og der blev lynet.','Hvad gør Oliver nok bagefter?','Lukker gardinet','Går ud at lege','Tager solbriller på','Åbner vinduet helt','Der er uvejr. Man vil holde sig inde.'],
[2,'Katten kom ind med våde poter. Den satte sig ved radiatoren og slikkede sig grundigt.','Hvorfor sætter katten sig ved radiatoren?','Den vil blive tør og varm','Den vil have mad fra sin skål og sove','Den vil lege','Den er sur på alle','Radiatoren er varm.'],
[2,'Isabella gemte sin sparegris i skabet. Hver gang hun fik lommepenge, puttede hun en mønt i. Nu var den næsten fuld.','Hvorfor sparer Isabella nok sammen?','Hun vil købe noget, hun gerne vil have','Hun vil give dem alle væk med det samme','Hun hader penge','Hun vil smide dem ud','Man sparer op til noget bestemt.'],
[3,'Efter flere dages regn steg vandet i åen, og den gik over sine bredder. Marken ved siden af lignede en sø. Landmanden måtte flytte sine kalve til en højere mark.','Hvorfor flyttede landmanden kalvene?','Marken var oversvømmet','Kalvene var syge','Der var ikke mere græs','Landmanden skulle på ferie','Vandet på marken ville gøre det farligt for kalvene.'],
[3,'Sofie tøvede foran døren til gymnastiksalen. Hun havde øvet sin salto i en uge, men stadig rystede hendes ben. Da træneren kaldte hendes navn, tog hun en dyb indånding.','Hvorfor tager Sofie en dyb indånding?','Hun vil have mod til at begynde','Hun er træt','Hun har glemt sin salto','Hun er sulten efter at have trænet','Når man er nervøs, hjælper det at trække vejret dybt.'],
[3,'På trods af at bussen var sent på den, nåede Magnus lige præcis til første time. Han smed jakken på knagen og satte sig, mens hjertet hamrede. Læreren kiggede på uret og nikkede.','Hvad betyder lærerens nik nok?','Magnus var lige i tide','Magnus skal have skældud','Magnus må gå hjem','Timen er aflyst','Læreren kiggede på uret og nikkede. Så var det i orden.'],
[3,'Æblerne på træet blev aldrig modne. Hvert forår kom der blomster, men om efteråret hang kun små, grønne æbler tilbage. Naboen foreslog, at de skulle plante endnu et æbletræ ved siden af.','Hvorfor foreslår naboen et andet æbletræ?','Træer bærer mere frugt, når de får bestøvning fra et andet træ','Det nye træ skal give skygge til huset og haven','Naboen vil have æbler','Det gamle træ er dødt','Mange æbletræer har brug for pollen fra et andet træ.'],
[3,'Biblioteket havde fået mange nye billedbøger, men ingen af børnene kiggede på dem. Bibliotekaren lagde dem i en pæn stak ved indgangen og satte en stor plakat op. En uge senere var de alle lånt ud.','Hvad fik børnene til at låne bøgerne?','Bøgerne blev lagt, så de blev lagt mærke til','De fik gratis slik','Bøgerne blev gjort billigere end før i tiden','Bibliotekaren tvang dem','Når noget er let at se, bliver det valgt oftere.'],
];
/* Mellem linjerne, slutninger: [lvl,tekst,spørgsmål,rigtigt,...] */
const MIDB=[
[1,'Folk står med paraplyer. Bussen er forsinket.','Hvordan er vejret?','Det regner','Det er solskin','Det sner','Det er varmt','Paraplyer bruger man mod regn.'],
[1,'Mor tænder lys. Der er balloner og en stor kage. Alle synger.','Hvad fejrer de?','En fødselsdag','En ferie','En fridag','En eksamen i skolen','Lys på kage, balloner og sang hører til en fødselsdag.'],
[1,'Laila tager skøjter på. Hun går ud på søen.','Hvilken årstid er det nok?','Vinter','Sommer','Forår','Efterår','Man skøjter på is, og is er der om vinteren.'],
[1,'Hunden ligger foran døren. Den bliver ved med at kigge på sin snor.','Hvad vil hunden gerne?','Gå en tur','Sove','Spise','Lege med bold','Hunden venter på, at nogen tager snoren.'],
[1,'Bogen ligger åben på bordet. Noa sover i sofaen.','Hvad har Noa nok lavet lige før?','Læst i bogen','Spist middag','Set tv','Været ude','Bogen er åben, så Noa har læst og er så faldet i søvn.'],
[2,'Jonas åbner sin madpakke og kigger ned i den. Så kigger han på Mads, som har en pizzaslice.','Hvordan har Jonas det nok?','Lidt misundelig','Meget stolt','Meget søvnig og træt','Helt ligeglad','Jonas kigger på en andens mad og sin egen.'],
[2,'Alle børn i klassen stod i en ring og klappede. I midten dansede Selma, mens hun grinede højt.','Hvad kan man sige om stemningen?','Den er munter','Den er trist','Den er farlig','Den er kedelig','Klappen og grinene viser, at de er glade.'],
[2,'Læreren delte prøverne ud med bagsiden opad. Klassen blev helt stille. Nogle bed negle.','Hvordan har eleverne det?','De er nervøse','De er glade','De er trætte','De er alle sammen sultne','Stilheden og de bidte negle viser nervøsitet.'],
[2,'Fugle råbte i træerne, og solen stod lavt og rødlig over marken. Dug lå på græsset.','Hvilket tidspunkt på dagen er det nok?','Tidlig morgen','Midnat','Frokost','Sen aften i sengen','Fugle, lav sol og dug hører til morgenen.'],
[2,'Caroline kiggede længe på sit reb. Så lagde hun det i en kasse og rakte hånden i vejret. »Må jeg være med til fodbold?« spurgte hun.','Hvad har Caroline nok bestemt sig for?','At lege noget andet end rebhop','At gå hjem og spise sin madpakke','At blive alene','At læse en bog derhjemme','Hun lægger rebet væk og spørger om fodbold.'],
[3,'Da Anton kom ud fra dyrlægen, bar han forsigtigt på transportboksen og talte stille til den. Hans øjne var røde. På vej hjem tog hans far om hans skuldre.','Hvordan har Anton det nok?','Bekymret og trist','Vred og højrøstet','Glad og stolt','Sulten og træt','Røde øjne, forsigtige bevægelser og farens trøst viser, at han er ked af det.'],
[3,'Den gamle bondegård stod øde hen. Vinduerne var sorte og dørene hang på skrå. Alligevel stod der en gryde på komfuret, og i gryden var der lunken suppe.','Hvad tyder gryden på?','Nogen har været der for nylig','Gården er blevet bygget i går','Ingen har nogensinde boet der','Gården er et museum','Lunken suppe betyder, at nogen har lavet den for kort tid siden.'],
[3,'På plakaten stod: »Kæmpe udsalg! Alt skal væk!« Butikkens skuffer var tomme, og indehaveren låste døren med en stor, rusten nøgle for sidste gang.','Hvad skal der ske med butikken?','Den lukker for altid','Den åbner snart nyt','Den bliver malet','Den skifter ejer til maj','Udsalg, tomme skuffer og »sidste gang« peger på lukning.'],
[3,'Emma og Ella kom hver dag til skole sammen, men i dag gik Emma foran og så sig ikke tilbage. Ella trak lidt i sin jakke og blev stående ved porten.','Hvad er sket mellem Emma og Ella?','De har nok været uvenner','De har fået en ny ven','De skal på tur','De skal have fri fra skole','Emma ignorerer Ella, og Ella virker ked af det.'],
[3,'Biologilæreren holdt en lille glasflaske op. Indeni sad en gylden larve, der slog sig sammen til en kokon. »Om to uger er den her flasken for lille,« sagde hun med et smil.','Hvad vil der ske med larven?','Den bliver til en sommerfugl','Den dør','Den bliver til en bille','Den bliver ved med at være en larve','Larver bliver til sommerfugle gennem en kokon.'],
];
/* Bag linjerne, personers tanker og følelser: [lvl,tekst,spørgsmål,rigtigt,...] */
const FOEL=[
[1,'Ida får en tegning fra sin ven. Hun smiler og krammer ham.','Hvordan har Ida det?','Glad','Vred','Bange','Sulten','Man smiler og krammer, når man er glad.'],
[1,'Rune taber sin is på jorden. Han står og kigger på den.','Hvordan har Rune det?','Ked af det','Stolt','Vred på sin mor','Træt','Han har mistet sin is.'],
[1,'Det tordner. Nora gemmer sig under dynen.','Hvordan har Nora det?','Bange','Glad','Stolt','Sur','Man gemmer sig, når man er bange.'],
[1,'Karl vinder løbet. Han hopper op og ned og råber hurra.','Hvordan har Karl det?','Glad og stolt','Ked af det','Træt','Bange og urolig','Han jubler.'],
[1,'Maja skal alene ud på scenen. Hendes ben ryster lidt.','Hvordan har Maja det?','Nervøs','Sulten','Glad og rolig','Vred','Rystende ben viser nervøsitet.'],
[2,'»Det var min plads!« råbte Sebastian og slog hånden i bordet. Hans kinder var røde.','Hvordan har Sebastian det?','Vred og frustreret','Glad og tryg','Træt og søvnig','Bange og meget genert','Han råber og slår i bordet.'],
[2,'Lærke kiggede ud af vinduet, mens de andre legede. Hun trak vejret dybt og sagde ingenting. »Jeg savner Mie,« tænkte hun.','Hvordan har Lærke det?','Hun savner sin ven og er trist','Hun er vred på dem, fordi de ikke har ventet','Hun er stolt af sig selv','Hun er sulten og træt','Hun tænker, at hun savner Mie.'],
[2,'Alfred fik karakteren i dansk. Han rynkede panden og foldede papiret sammen. Så lagde han det helt nede i tasken.','Hvordan har Alfred det nok?','Skuffet','Stolt','Begejstret','Ligeglad','Han gemmer papiret væk, fordi han er skuffet.'],
[2,'Jeppe holdt hånden for munden for ikke at grine. Hans skulder rystede. Læreren kiggede strengt på ham, men han kunne ikke lade være.','Hvordan har Jeppe det?','Han synes noget er meget morsomt','Han er bange for læreren','Han er meget trist og vil helst være alene','Han er syg og har feber','Han prøver at holde grinet tilbage.'],
[2,'Ellen stod ved kanten af svømmebassinet og kiggede ned i det dybe vand. »Hvis jeg kun kunne ...«, mumlede hun.','Hvad tænker Ellen nok?','At hun er bange for at springe','At hun er sulten og trænger til en bolle','At hun er glad for vand','At hun skal hjem og spise','Hun tøver og er usikker.'],
[3,'»Det gør ikke noget,« sagde Rasmus og trak på skuldrene, mens han ordnede sine ting. Men han tabte blyanten to gange, og hans stemme knækkede en lille smule.','Hvad føler Rasmus egentlig?','Han er ked af det, men skjuler det','Han er helt ligeglad med alt og alle','Han er meget glad','Han er vred på blyanten og bordet','Hans ord og hans hænder passer ikke sammen.'],
[3,'Mormor kiggede længe på fotografiet af huset, hvor hun var vokset op. Hun strøg med tommelfingeren hen over glasset og smilede, men hendes øjne blev våde.','Hvilken blanding af følelser har mormor?','Glæde og vemod','Vrede og frygt','Kedsomhed og træthed','Stolthed og sult','Hun smiler af minder, men er også trist over, at de er forbi.'],
[3,'Thea sagde pænt tak for gaven, selvom det var en bog, hun allerede havde. Hun lagde den forsigtigt fra sig og gav tanten et kram.','Hvad viser Thea ved sin måde at opføre sig på?','At hun er høflig og tager hensyn','At hun er sur, fordi gaven er kedelig','At hun er uhøflig','At hun elsker bogen, hun fik','Hun skjuler skuffelsen for at gøre tanten glad.'],
[3,'Til fodboldturneringen sad Kasper på bænken i hele kampen. Da holdet vandt, klappede han og råbte med de andre. Men hans smil nåede ikke helt op til øjnene.','Hvad kan man se på Kaspers smil?','Han er glad for holdet, men savner at spille selv','Han er meget stolt af at have spillet hele kampen','Han er sur på holdet og træneren','Han er træt af fodbold','Smilet nåede ikke øjnene, og han sad på bænken.'],
[3,'Asta har øvet sin tale i flere uger. Da hun går op til pulten, bliver papiret i hendes hånd helt fugtigt. Hun kigger ud over salen og tager en dyb indånding.','Hvad tænker Asta nok?','Nu skal jeg klare det, selvom jeg er nervøs','Jeg vil gerne gå hjem og lade være','Jeg er vred på alle','Jeg har ingen tale at holde','Fugtigt papir og dyb indånding viser nervøsitet og beslutsomhed.'],
];
/* Budskab: [lvl,tekst,spørgsmål=Hvad kan man lære...,rigtigt,...] */
const BUDS=[
[1,'Haren løb hurtigt og tog sig en lur midt i løbet. Skildpadden gik langsomt hele vejen og vandt.','Hvad kan man lære af historien?','Man skal blive ved og ikke give op','Man skal sove meget','Hurtige dyr taber altid','Skildpadder er altid hurtigere end harer','Skildpadden blev ved og vandt.'],
[1,'Maja delte sin madpakke med Sofus, som havde glemt sin. Næste dag delte Sofus sit slik med Maja.','Hvad kan man lære af historien?','Når man deler, bliver andre glade','Man skal ikke dele, hvis det er svært','Man skal gemme sin mad','Slik er det bedste, man kan dele','De hjælper hinanden.'],
[1,'Carl ville ikke hjælpe med at rydde op. Da han skulle finde sin bold, kunne han slet ikke finde den.','Hvad kan man lære af historien?','Det er klogt at rydde op','Man skal skjule sine ting','Bolde er farlige','Man skal spise meget','Rod gør, at man ikke kan finde noget.'],
[1,'Musen hjalp løven, da den sad fast i et net. Løven havde ellers grint af den lille mus.','Hvad kan man lære af historien?','Selv de små kan hjælpe de store','Løver er flinke','Mus er dumme','Net er altid farlige at komme i','Musen er lille, men hjælper alligevel.'],
[1,'Emil sagde, at han ikke kunne tegne. Men han prøvede alligevel, og hans tegning blev hængt op på væggen.','Hvad kan man lære af historien?','Man kan mere, end man tror','Man skal ikke tegne','Man skal altid sige nej','Vægge er pænest, når der hænger noget','Han prøvede og klarede det.'],
[2,'Ræven lokkede kragen til at synge, så den tabte sin ost. Ræven snuppede osten og løb væk.','Hvad kan man lære af fablen?','Man skal ikke lade sig narre af smiger','Man skal synge højt for alle de andre','Ræve er venlige','Man skal give sin ost væk til ræven','Ræven roste kragen, og den blev narret.'],
[2,'Dreng råbte hver dag »Ulven kommer!« for sjov. En dag kom ulven for alvor, men ingen troede på ham.','Hvad kan man lære af fablen?','Hvis man lyver, tror ingen på en bagefter','Ulve er dumme og går i flokke i skoven','Man skal råbe højt','Man skal ikke passe får og ulve','Han havde løjet så tit, at ingen troede ham.'],
[2,'Marie fik at vide, at hun var for lille til at være med i holdet. Hun trænede hver dag, og i foråret var hun den bedste.','Hvad kan man lære af historien?','Øvelse og udholdenhed kan give resultater','Man skal give op, hvis det bliver svært','Små børn er bedst','Hold er dumme og kedelige at være på','Hun blev ved og blev bedre.'],
[2,'To kaniner skændtes om en gulerod. Imens kom en ræv og tog den. Begge kaniner gik sultne hjem.','Hvad kan man lære af historien?','Skænderier kan få alle til at tabe','Ræve er sjove at se på i en skov','Gulerødder er dyre','Man skal altid løbe hurtigt væk','Mens de skændtes, mistede de begge noget.'],
[2,'Lasse tog en kage fra køkkenet og sagde, at det var hunden. Mor kiggede på hans kinder, der var fulde af krummer.','Hvad kan man lære af historien?','Det kan være svært at skjule en løgn','Hunde spiser kage','Mor er sur','Man må altid tage kager, hvis man vil','Løgnen blev afsløret af krummerne.'],
[3,'En bonde ville vise sine sønner, hvor stærk sammenhold er. Han gav dem hver en pind og bad dem knække den. Det gjorde de let. Så bandt han ti pinde sammen, og ingen af dem kunne knække bundtet.','Hvad er historiens budskab?','Sammen er man stærkere end alene','Man skal ikke samle pinde','Bønder er stærke','Pinde knækker let, hvis de er tynde','Bundtet kunne ikke knækkes.'],
[3,'Den lille ugle ville gerne være ligesom ørnen, der var stor og stærk. Hver nat prøvede den at flyve højt, men blev altid træt. Til sidst opdagede den, at den kunne se i mørke, noget ørnen ikke kunne.','Hvad er historiens budskab?','Man har sine egne styrker','Ørne er dumme','Ugler er bedre end ørne','Man skal altid flyve så højt, man kan','Uglen finder ud af, at den også er god til noget.'],
[3,'Klokken var nul, og byen sov. Kun bagerens lys var tændt. Han bagte brød til morgenen, så alle kunne spise, når de vågnede. Ingen takkede ham, men han fortsatte alligevel.','Hvad er historiens budskab?','Nogle gør et stort arbejde uden at blive set','Bagere sover aldrig om natten, siger man','Morgenbrød er dyrt','Man skal være vågen hele natten','Han arbejder for andre uden anerkendelse.'],
[3,'Der var engang en træskærer, der skar et træ ned til en pind. »Nu er jeg lige så god som alle andre træer,« sagde pinden. Men den kunne hverken give skygge eller bære frugt.','Hvad er historiens budskab?','Det, der gør os forskellige, er værdifuldt','Træer er ens, og pinde er forskellige','Træskærere er nyttige','Pinde er bedre end træer','Pinden mistede det, der gjorde træet nyttigt.'],
[3,'Nils var den, der altid sagde, at ingen kunne slå ham i skak. Da han tabte til en yngre dreng, blev han først sur, men så spurgte han, hvordan drengen havde gjort det. I dag er de bedste venner.','Hvad er historiens budskab?','Man kan lære af dem, der slår en','Man skal aldrig spille skak','De yngste vinder altid, når der spilles skak','Man skal aldrig tabe i skak','Nils lærte af nederlaget.'],
];

/* Læsestrategier: [lvl,tekst,rigtigt,forkert,forkert,forkert,forklaring] */
const OVI=[
[1,'Hver morgen kommer solen op. Fuglene synger. Alle dyrene i skoven vågner.','Skoven vågner','Natten kommer','En stor storm','Min mor'],
[1,'Vi skal bage boller. Først skal vi bruge mel og gær. Så skal dejen hæve.','Sådan bager man boller','Vi går en lang tur i skoven i dag','En ny bil','Skolens store have'],
[1,'Hunden Bo elsker at lege med bolde. Han henter dem i haven og i skoven.','Bo og boldene','Katten sover','En kold vinter','På bageren'],
[2,'Bierne samler nektar fra blomster. I stadet laver de honning af nektaren. En bi kan flyve op til seks kilometer fra stadet.','Sådan laver bier honning','Alle slags blomster','Hvor bor bier henne i verden','Lad bierne være i fred'],
[2,'Hver aften læser far en historie for Lucas. De sidder tæt sammen i sengen, og far laver forskellige stemmer til personerne.','Godnathistorien','En rejse til Spanien','Fars arbejde','Lucas har travlt'],
[2,'Skolen har fået en ny legeplads. Der er en klatrevæg, en lang rutsjebane og en gynge til flere børn. Alle børn er glade.','Skolens nye legeplads','Glade lærere','Om en gammel gynge','Børn bliver ældre hver dag'],
[3,'Sneen smelter, og isen på søerne bliver tynd. Det er farligt at gå ud på isen, for den kan briste. Derfor sætter kommunen skilte op, der advarer.','Tøvejr gør isen farlig','Sneen er hvid','Hvorfor søer er dybe og meget store','Kommunens nye skilte'],
[3,'Før i tiden skrev man breve i hånden og sendte dem med posten. Det tog flere dage, før et brev nåede frem. I dag sender vi beskeder på få sekunder.','Fra breve til beskeder','Postbudets tøj','Frimærker er pæne','En lang tur på cykel og bus'],
[3,'Mange danske børn cykler til skole. Det er godt for kroppen og for miljøet, fordi cyklen ikke forurener. Til gengæld skal man bruge cykelhjelm og lygter.','Fordele og regler ved at cykle','Skolen har en cykelkælder med mange cykler','Hvordan man bygger en cykel','Bilen er altid den hurtigste'],
];
const FORI=[
[1,'Ida har bagt en kage. Hun stiller den på bordet. Så ringer det på døren.','Ida åbner døren','Kagen smelter','Ida går i seng','Det bliver mørkt og sent'],
[1,'Det regner meget. Mie har ingen paraply. Hun løber ud af døren.','Mie bliver våd','Mie bliver tør','Det holder op med regn','Mie spiser is'],
[1,'Hunden Bo ser en kat. Han begynder at løbe efter den.','Katten løber væk','Katten bliver ved','Bo sover','Bo spiser kat'],
[2,'Ebbe har glemt sin madpakke hjemme. Hans mave rumler. Han kigger rundt i klassen for at se, om nogen har noget ekstra.','Nogen deler måske sin mad','Ebbe går hjem','Ebbe tager en lur','Klassen bliver sur på Ebbe'],
[2,'Himlen bliver mørk, og vinden tager til. Børnene på legepladsen kigger op. Så lyner det.','De løber ind','De bliver ude og leger','De bader','De går i bad'],
[2,'Lara har ikke øvet sig til diktat. Hun sidder med et blegt ansigt, mens læreren læser sætningen højt.','Hun laver nok flere fejl','Hun får alt rigtigt','Hun sover i timen, fordi hun er træt','Hun går ud af klassen'],
[3,'Fiskeren så, hvordan himlen blev gul og vinden pludselig stilnede af. Han kiggede ud over havet, som lå helt glat. Han kendte tegnene, og han begyndte at hale net ind i hast.','Han skynder sig i havn, fordi en storm er på vej','Han fortsætter roligt med at fiske','Han går i seng og drømmer om sin båd','Han svømmer ud til sin båd','Gul himmel og stille vind kan varsle en storm.'],
[3,'Anna kiggede på den tomme tallerken og på sin lillebror, hvis kinder var fulde. Hun løftede et bryn og pegede på ham. »Hvor blev min kage af?« sagde hun langsomt.','Lillebroren må forklare sig','Anna bager en ny kage med lillebroren','Lillebroren får ros','Anna går hjem uden kage','Anna mistænker ham for at have spist hendes kage.'],
[3,'Forsøget skulle tage en time. Mads hældte væsker i et glas, og det begyndte at boble kraftigt. Han vidste, at det kunne løbe over, men han havde ikke et fad at sætte under.','Væsken løber nok over','Glasset bliver tomt','Mads får ros','Der sker intet som helst','Kraftig boblen kan få væske til at flyde over.'],
];
const OPSI=[
[1,'Katten Misser ligger i solen. Den sover længe. Så vågner den og strækker sig.','Misser sover i solen og vågner','Misser løber væk fra solen og hjem','Misser er sulten og gaber','Misser jager mus','Teksten handler om, hvad katten gør.'],
[1,'Ida går i skole. Hun tager bussen. Hun får mange venner.','Ida tager bussen og får venner i skolen','Ida bor på en gård','Ida er syg og bliver hjemme fra skole','Ida har en hund og en kat','Teksten handler om Idas skoledag.'],
[1,'Det sner i dag. Børnene laver en snemand. Han får en gulerod som næse.','Børnene laver en snemand i sneen','Det regner','Børnene sover','Børnene spiser gulerødder i sneen','Snemanden er hovedsagen.'],
[2,'Bierne bor i en kube. Dronningen lægger æg, og arbejderbierne henter nektar. Om vinteren sover bierne tæt sammen og holder hinanden varme.','Bierne arbejder sammen i kuben','Bier flyver til Afrika','Dronningen er alene og har ingen bier','Honning er sød og klistret','Teksten fortæller om bierne og deres arbejde.'],
[2,'Alma skulle vise et eksperiment i klassen. Hun blandede eddike og bagepulver, og så boblede det op af flasken. Alle klappede.','Alma viser et eksperiment, der lykkes','Alma hælder noget ud','Klassen sover under eksperimentet','Alma glemmer sin flaske derhjemme','Eksperimentet er hovedsagen.'],
[2,'Man skal tage cykelhjelm på, når man cykler. Hjelmen beskytter hovedet, hvis man falder. Derfor er det klogt at bruge den hver gang.','Hjelmen beskytter, så man skal bruge den','Cykler er dyre','Man må ikke cykle, hvis man har hjelm','Hjelme er pæne at se på','Hovedpointen er, hvorfor man bruger hjelm.'],
[3,'Vikingerne var dygtige skibsbyggere. De byggede lange, smalle skibe af eg, der kunne sejle både på havet og op ad floder. Derfor kunne de angribe og handle langt væk fra Skandinavien.','Vikingernes skibe gjorde dem i stand til at rejse langt','Vikinger var kun bønder og levede på marken','Vikinger boede kun på havet','Skibe er altid lavet af stål','Skibene er det, teksten bygger på.'],
[3,'Elias ville have en hund, men hans forældre mente, at han var for ung. Han lavede en plan over, hvordan han ville passe den. Til sidst fik han en lille hvalp.','Elias overbeviste sine forældre om at få en hund','Elias fik en kat i stedet for en hund','Elias er sur på sine forældre','Elias glemte hunden','Planen er kernen.'],
[3,'Sundhedsstyrelsen råder børn til at sove mellem ni og elleve timer hver nat. Søvn gør kroppen stærk og hjælper hjernen med at huske det, man har lært.','Børn har brug for rigeligt med søvn','Børn skal ikke sove','Hjernen sover aldrig, og det er godt nok','Søvn er kedelig og spild af tid','Teksten forklarer, hvorfor søvn er vigtig.'],
];
const NOGI=[
[1,'Elefanten er et stort dyr. Den har en lang snabel. Den bor i Afrika og Asien.','elefant og snabel','dyr og bor','stor og lang','elefant og Afrika','Nøgleord er de ord, som teksten handler om.'],
[1,'Mie har en rød cykel. Hun cykler hver dag til skole.','cykel og skole','rød og dag','Mie og hendes lille hund','cykel og rød','Teksten handler om cykel og skole.'],
[1,'Vinteren er kold. Der falder sne. Børnene laver snemænd.','vinter og sne','kold og børn','falder og laver','der og er','Nøgleord er vinter og sne.'],
[2,'Bierne laver honning af nektar fra blomster. En bi besøger over hundrede blomster på en tur. I kuben bor mange tusind bier.','bier og honning','blomster og hundrede','tur og kuben','laver og besøger','Bier og honning er det, tekstens handler om.'],
[2,'Vandet i åen er kold og klar. Fiskene svømmer mod strømmen. Fiskeren sidder på bredden og venter.','åen og fiskene','kold og klar','strømmen og bredden','venter og svømmer','Teksten handler om åen og fiskene.'],
[2,'Computeren hjælper mange mennesker i deres arbejde. Man kan skrive, regne og søge efter viden. Børn bruger den også i skolen.','computer og viden','mange og børn','arbejde og regne','computer og skole','Computer og viden er de bærende ord.'],
[3,'Regnskoven er hjemsted for flere end halvdelen af klodens plante- og dyrearter. Når skoven fældes, mister mange dyr deres levesteder, og klimaet påvirkes.','regnskoven og dyrearter','klodens og halvdelen','fældes og levesteder','fældes og dyrearter','Teksten handler om regnskoven og dyrene.'],
[3,'Magneter tiltrækker jern og stål, men ikke træ eller plastik. En magnet har to poler, en nordpol og en sydpol. Ens poler skubber hinanden væk.','magneter og poler','træ og plastik','nordpol og sydpol','jern og tiltrækker','Magneter og poler er teksten om.'],
[3,'Hver dansker spiser i gennemsnit omkring 40 kilo svinekød om året. Svinekød er Danmarks vigtigste eksportvare inden for landbrug.','svinekød og eksport','dansker og kilo','gennemsnit og året','vigtigste og landbrug','Teksten handler om svinekød og eksport.'],
];
const GENI=[
[1,'Der var engang en prinsesse, som boede i et slot. Hun elskede at ride på sin hvide hest.','Et eventyr','En opskrift','Et brev','En avis','Der var engang betyder, at det er et eventyr.'],
[1,'Du skal bruge to æg. Slå dem ud i en skål. Pisk dem godt.','En opskrift','Et eventyr','Et digt','En vittighed','Teksten fortæller, hvad man skal gøre.'],
[1,'Kære mormor. Tak for gaven. Jeg glæder mig til at se dig. Kærlig hilsen Nina.','Et brev','Et eventyr','En opskrift','En avis','Brevet starter med Kære og slutter med en hilsen.'],
[2,'Krager er sorte fugle. De er meget kloge og kan lave værktøj af pinde. Man finder dem over hele Danmark.','En fagtekst','Et eventyr','Et digt','Et brev fra en ven','Teksten giver fakta om krager.'],
[2,'Roserne er røde, violer er blå, sukker er sødt, og det er du også.','Et digt','En opskrift','En avis','En fagtekst','Teksten rimer og har korte linjer.'],
[2,'Tryk først på den grønne knap. Vent, til lyset blinker. Tryk så på den røde knap.','En instruktion','Et eventyr','Et digt','En vittighed til børn','Teksten fortæller i rækkefølge, hvad man gør.'],
[3,'Ræven sagde til hønen: »Kom ned fra træet, så skal du høre noget dejligt!« Men hønen svarede: »Nej tak, jeg ved, hvad du vil.« Moral: Man skal ikke lade sig narre af smiger.','En fabel','En avisartikel','En opskrift','Et brev','En fabel har dyr, der taler, og en morale.'],
[3,'I går væltede en lastbil på motorvejen ved Odense. Ingen kom til skade, men trafikken holdt stille i tre timer. Politiet mener, at føreren faldt i søvn.','En avisnotits','Et eventyr','Et digt','En fabel med dyr','Teksten fortæller kort om en nylig begivenhed, og kilden er politiet.'],
[3,'Jeg ville ønske, at himlen var af slik, og at regnen var saft, så ville jeg stå under en sky og drikke mig mæt.','Et digt','En instruktion','En fagtekst','En avisnotits','Linjerne har rim og fantasi.'],
];
/* Fakta eller mening: [lvl,sætning,1=fakta,forklaring] */
const FMI=[
[1,'Solen er varm.',1,'Det kan man mærke og tjekke.'],[1,'Blå er den pæneste farve.',0,'Nogle synes, andre farver er pænere.'],[1,'En kat har fire ben.',1,'Man kan tælle benene.'],[1,'Sne er sjovere end regn.',0,'Det er en holdning.'],
[1,'Hunde kan gø.',1,'Det kan man høre.'],[1,'Chokolade smager bedst.',0,'Smag er forskellig.'],
[2,'Danmark har 98 kommuner.',1,'Man kan slå tallet op.'],[2,'Fodbold er den mest spændende sport.',0,'Det synes nogle, mens andre foretrækker noget andet.'],[2,'En edderkop har otte ben.',1,'Man kan tælle dem.'],[2,'Det er kedeligt at læse bøger.',0,'Mange børn elsker at læse.'],
[2,'Vand fryser ved nul grader.',1,'Det kan måles.'],[2,'Katte er bedre kæledyr end hunde.',0,'Det er en personlig mening.'],
[3,'Havet dækker omkring 71 procent af Jordens overflade.',1,'Tallet kan slås op i en bog.'],[3,'Det er uretfærdigt, at børn skal i skole.',0,'Her bruges ordet uretfærdigt, som er en vurdering.'],[3,'København er Danmarks hovedstad.',1,'Det står i officielle kilder.'],[3,'Biler bør forbydes i byerne.',0,'Ordet bør viser en holdning.'],
[3,'Mennesket har 206 knogler som voksen.',1,'Det er et tal, man kan tælle efter.'],[3,'Ungdomsfilm er altid ligegyldige.',0,'Ordet altid og ligegyldige viser en holdning.'],
];
/* Faste udtryk: [lvl,udtryk,rigtigt,forkert,forkert,forkert,sætning] */
const UDT=[
[1,'at have ben i næsen','at være modig og vedholdende','at have en forkølelse','at gå på hænder','at have en forkølelse i benene','Lise har ben i næsen og giver ikke op.'],
[1,'at fryse som en pind','at fryse meget','at være hård som træ','at stå helt stille','at falde omkuld','Jeg frøs som en pind uden handsker.'],
[1,'at være helt tom i hovedet','ikke at kunne huske eller tænke på noget','at have en dundrende hovedpine','at være meget sulten','at være helt uden nogen hår','Til prøven var jeg helt tom i hovedet.'],
[1,'at gå som katten om den varme grød','at undgå at sige det, man egentlig vil','at lege med en kat','at lave grød på komfuret til morgenmad','at gå meget stille og forsigtigt','Stop med at gå som katten om den varme grød!'],
[1,'at tage benene på nakken','at løbe hurtigt væk','at tage på ferie','at lave gymnastik','at sidde i skrædderstilling','Da hunden kom, tog han benene på nakken.'],
[1,'at stikke piben ind','at give op','at ryge pibe','at spille fløjte','at tage på ferie','Han stak piben ind, da det blev svært.'],
[2,'at have sommerfugle i maven','at være nervøs og spændt','at have spist for meget','at være syg og ligge i sengen','at være sulten og træt','Jeg har sommerfugle i maven før festen.'],
[2,'at ligge på den lade side','at være doven','at sove i laden','at være meget syg','at være bondemand','Han ligger på den lade side hele ferien.'],
[2,'at sætte tæring efter næring','at bruge færre penge end man har','at spise meget mere end man plejer','at lave mad til gæster','at være sulten','Vi må sætte tæring efter næring til jul.'],
[2,'at få kolde fødder','at miste modet lige før noget','at fryse om tæerne','at tage strømper på','at løbe hurtigt væk hjemmefra','Hun fik kolde fødder, lige inden talen.'],
[2,'at være på spanden','at have det dårligt','at gøre rent','at stå på en spand','at være glad og have det godt','Efter nattens uvejr var han helt på spanden.'],
[2,'at holde masken','at lade som om man er rolig','at have en maske på','at tabe ansigt','at stå foran spejlet og se sig selv','Jeg holdt masken, selvom jeg var bange.'],
[3,'at tage sig sammen','at kæmpe for at gøre det rigtige','at pakke noget sammen','at samle ting','at sy noget sammen med nål og tråd','Han tog sig sammen og sagde undskyld.'],
[3,'at være ude i hampen','at være i vanskeligheder','at stå ude i marken','at være på ferie','at være glad og tilfreds med alt','Nu er vi ude i hampen med regnskabet.'],
[3,'at bide i det sure æble','at gøre noget ubehageligt, der skal gøres','at spise et æble','at være sur på en, der har gjort noget','at være sulten efter noget sødt','Vi må bide i det sure æble og rydde op.'],
[3,'at kaste håndklædet i ringen','at give op','at lave en spøg','at starte på noget nyt','at bokse','Efter tredje forsøg kastede hun håndklædet i ringen.'],
[3,'at slå to fluer med ét smæk','at nå to ting på én gang','at slå en flue','at være ødelæggende','at vende en bog om på hovedet','Jeg klarer to ting i dag og slår to fluer med ét smæk.'],
[3,'at skyde gråspurve med kanoner','at bruge for store midler på noget småt','at skyde med en kanon','at se fugle gennem en stor kikkert','at gå i krig mod fuglene','Det var at skyde gråspurve med kanoner at tage en lastbil for en lille pakke.'],
];
/* Læsegåder: [lvl,tekst,rigtigt,forkert,forkert,forkert] */
const GAADEI=[
[1,'Jeg har fire ben, men kan ikke gå. Man sidder på mig. Hvad er jeg?','En stol','En hund','En seng','Et træ'],
[1,'Jeg er rund og gul og skinner på himlen. Hvad er jeg?','Solen','Månen','En ballon','En bold'],
[1,'Jeg har blade, men er ikke en plante. Man læser i mig. Hvad er jeg?','En bog','En blomst','En mark','En skov'],
[1,'Jeg har to hjul og pedaler. Hvad er jeg?','En cykel','En bil','Et tog','En kasse'],
[1,'Jeg har mange tænder, men bider ikke. Hvad er jeg?','En kam','En hund','En hvalp','En fisk'],
[1,'Jeg har kun ét øje og en lang hale, og jeg bruges til at sy. Hvad er jeg?','En nål','En kat','En fisk','En hat'],
[2,'Jeg kommer om natten uden at blive hentet. Jeg forsvinder om dagen uden at blive stjålet. Hvad er jeg?','Stjernerne','Månen','Solen','En drøm om natten'],
[2,'Jo mere du tager af mig, jo større bliver jeg. Hvad er jeg?','Et hul','En kage','En bold','En flaske'],
[2,'Jeg kan flyve uden vinger og græde uden øjne. Hvad er jeg?','En sky','En fugl','Et fly','Vinden'],
[2,'Jeg har en ryg og ben, men kan ikke gå. Hvad er jeg?','En stol','En hest','En mand','En kat'],
[2,'Jeg har en krone, men er ikke en konge. Jeg vokser, men er ikke et barn. Hvad er jeg?','Et træ','En blomst','En bi','En prinsesse'],
[2,'Jeg har mange nøgler, men åbner ingen døre. Hvad er jeg?','Et klaver','En portner','En lås','En bil'],
[3,'Jeg er let som en fjer, men selv den stærkeste mand kan ikke holde mig mere end et minut. Hvad er jeg?','Vejret','En sten','En sky','Et hus'],
[3,'Jeg bliver vådere, jo mere jeg tørrer. Hvad er jeg?','Et håndklæde','En svamp','En flod','En bold og en kost'],
[3,'Man kan fange mig, men ikke kaste mig. Hvad er jeg?','En forkølelse','En bold','En fisk','En flyvende frisbee'],
[3,'Jeg har byer uden huse, skove uden træer og floder uden vand. Hvad er jeg?','Et kort','En drøm','En bog','En film'],
[3,'Jeg taler uden mund og hører uden ører. Jeg har ingen krop, men jeg vågner med vinden. Hvad er jeg?','Et ekko','En tåge','En sky','En fugl'],
[3,'Jo mere du deler mig, jo større bliver jeg. Hvad er jeg?','Glæde','En kage','Penge','En kasse'],
];
/* Hvilket ord hører ikke til? [lvl,[tre ord],[ét ord udenfor]] */
const RK=[
[1,['hund','kat','hest'],['bord','stol','bil']],[1,['æble','pære','banan'],['sko','sok','støvle']],[1,['rød','blå','grøn'],['hus','bil','bog']],[1,['sol','måne','stjerne'],['kage','brød','bolle']],
[2,['kartoffel','gulerod','løg'],['hammer','sav','spade']],[2,['skovl','kost','rive'],['violin','trommer','guitar']],[2,['mandag','tirsdag','onsdag'],['januar','februar','marts']],[2,['fjer','næb','vinge'],['finne','gæl','skæl']],
[3,['skildpadde','firben','krokodille'],['sommerfugl','bi','flue']],[3,['jernbanestation','lufthavn','busterminal'],['brandstation','politistation','sygehus']],[3,['biologi','matematik','geografi'],['fodbold','håndbold','badminton']],[3,['regnbue','tordenvejr','snefald'],['rutsjebane','karrusel','pariserhjul']],
];
/* Ordlege, kun Avanceret: [spørgsmål,rigtigt,f,f,f,hint,forklaring] */
const OLEG=[
['Hvilket ord betyder næsten det samme som <b>glad</b>?','fornøjet','vred','bange og urolig','træt','Tænk på, hvad man også kan sige i stedet for glad.','Fornøjet og glad betyder næsten det samme.'],
['Hvilket ord er det modsatte af <b>sjælden</b>?','almindelig','sjov','farlig','stille og rolig','Tænk på noget, man ofte ser.','Almindelig er det modsatte af sjælden.'],
['Hvilket ord er et tillægsord? <b>løber, hurtig, bord, og</b>','hurtig','løber','bord','og','Et tillægsord fortæller, hvordan noget er.','Hurtig fortæller, hvordan noget er.'],
['Hvilket ord er et udsagnsord? <b>kage, spiser, blå, i</b>','spiser','kage','blå','i','Et udsagnsord fortæller, hvad nogen gør.','Spiser er noget, man gør.'],
['Hvilket ord passer til ordfamilien <b>køre</b>?','kørsel','kold','kage','kostskole','Find ordet, der har samme stamme.','Kørsel kommer af køre.'],
['Hvad betyder <b>forlade</b> i sætningen »Hun måtte forlade stuen«?','gå ud af','komme ind i','male','rydde op','Prøv at sætte ordet ind i sætningen.','At forlade er at gå ud af stedet.'],
['Hvilket ord kan man sætte foran <b>bord</b> for at lave et nyt ord?','køkken','køkkenet','kokkene','kogende','Sammensatte ord er to ord hægtet sammen.','Køkkenbord er et sammensat ord.'],
['Hvilket ord er et billedsprog: »Hendes smil var en solstråle«?','solstråle','smil','hendes','var meget','Billedsprog sammenligner noget med noget andet.','Smilet sammenlignes med en solstråle.'],
['Hvilket ord betyder det samme som <b>begynde</b>?','starte','slutte','stoppe','sove','Tænk på et andet ord for at begynde.','Starte og begynde er synonymer.'],
['Hvad betyder <b>forsigtig</b>?','at passe godt på','at være meget hurtig','at være højrøstet','at være sulten','Tænk på, hvordan man går på tynd is.','Forsigtig betyder, at man tager sig i agt.'],
['Hvilket ord er en samlebetegnelse for <b>æble, pære, banan</b>?','frugt','grøntsag','kød','mælk','Hvad er alle tre?','De er alle frugter.'],
['Hvilket ord er det modsatte af <b>tilføje</b>?','fjerne','lægge til','blande','samle','Tænk på det modsatte af at lægge til.','Fjerne er det modsatte af tilføje.'],
];
/* Forfatterens hensigt (Avanceret): [lvl,tekst,rigtigt,...] */
const HENSI=[
[3,'Køb vores nye cykelhjelm! Den er let, fed og beskytter dit hoved. Kun 299 kr. I dag!','At få læseren til at købe noget','At forklare en lov for de voksne','At fortælle en gyserhistorie','At undskylde over for en ven','Teksten bruger udråb og pris. Den vil sælge.','Det er en reklame.'],
[3,'Mange danske søer er blevet renere de sidste tyve år. Det skyldes bedre rensning af spildevand og mindre brug af gødning.','At give viden om en forandring','At få læseren til at le af en vittighed','At sælge sæbe','At give en opskrift på sæbe','Teksten forklarer med årsager.','Teksten er en fagtekst.'],
[3,'Jeg vil bare sige, at skolemaden er alt for kedelig. Vi bør få lov til at vælge mellem to retter hver dag.','At overbevise om en mening','At fortælle en vittighed','At forklare en lov','At lave en gåde til en ven','»Jeg vil bare sige« og »bør« viser en holdning.','Det er en læserbrev-agtig tekst.'],
[3,'Én gang boede der en lille bjørn, som ikke kunne sove, før den havde fået en godnathistorie af sin mor.','At underholde med en fortælling','At sælge en seng','At forklare dvale','At give en instruktion til børn','Teksten fortæller en historie.','Det er en fortælling.'],
[3,'Gå ud af hoveddøren, drej til højre, og gå ned til enden af gaden. Biblioteket ligger på venstre hånd.','At vise vej','At sælge bøger','At fortælle en vittighed','At synge en sang','Teksten giver anvisninger.','Det er en instruktion.'],
[3,'Havet tager mere og mere af vores strand. Hvis vi ikke gør noget, forsvinder den om tyve år.','At advare og få læseren til at tænke over noget','At underholde med fantasi og eventyr om havet','At sælge sand','At lave sjov med læseren om havet','Teksten bruger en alvorlig tone.','Forfatteren vil opfordre til at handle.'],
[3,'Den lille ræv listede gennem skoven, og dens hjerte hamrede. Bag hvert træ lurede en mulig fare.','At skabe spænding','At give et råd','At forklare vejret','At sælge noget','Ordene lister og hamrer skaber stemning.','Det er en spændende fortælling.'],
[3,'Efter mødet i går har vi besluttet, at alle klasser får ekstra tid i gymnastiksalen om torsdagen.','At informere om en beslutning','At fortælle en gyserhistorie','At rime om en beslutning på mødet','At sælge noget til beboerne','Teksten giver besked.','Det er en meddelelse.'],
];
/* Sammenlign to tekster (Avanceret): [A,B,spørgsmål,rigtigt,f,f,f,forklaring] */
const SAMMI=[
['Hunden gøer og logrer, når nogen kommer. Den elsker at lege med bolde.','Katten spinder og gnider sig op ad dine ben. Den elsker at ligge i solen.','Hvad har de to tekster tilfælles?','De beskriver kæledyr','De fortæller om vilde dyr','De fortæller om mad','De handler om vejret','Begge tekster handler om dyr, man har hjemme.'],
['Om sommeren er dagene lange, og solen står højt. Mange tager på ferie.','Om vinteren er dagene korte, og solen står lavt. Mange bliver hjemme og pynter til jul.','Hvad er forskellen på de to tekster?','Den ene handler om sommer, den anden om vinter','Den ene handler om dyr','Den ene handler om mad','De er helt ens','Teksterne beskriver hver sin årstid.'],
['Ræven narrer kragen til at synge. Kragen taber sin ost.','Prinsen narrer ikke nogen, men leder efter en rigtig prinsesse.','Hvad har de to historier tilfælles?','Der er en, der søger noget, som han vil have','Begge er fabler','Begge har en ræv','Begge handler om ost','Både ræven og prinsen vil opnå noget. Det er det fælles.'],
['Tekst A siger: »Cykelhjelme redder liv.« Den er skrevet af en læge.','Tekst B siger: »Cykelhjelme er irriterende og pynter ikke.« Den er skrevet af en dreng på ti år.','Hvilken tekst er mest en mening?','Tekst B','Tekst A','Ingen af dem','Begge','Tekst B bruger ord som irriterende og pynter, som er holdninger.'],
['Pindsvinet sover om vinteren i dvale. Dets hjerte slår meget langsomt.','Svalen flyver til Afrika om vinteren. Den fanger insekter undervejs.','Hvad er forskellen på dyrenes løsning?','Pindsvinet bliver, svalen rejser','Begge bliver','Begge rejser','Ingen af dem sover','Pindsvinet sover i dvale, mens svalen flyver væk.'],
['Eventyret om den grimme ælling er opdigtet af H.C. Andersen.','Teksten om knopsvanen siger, at svaneunger er gråbrune i det første år.','Hvilken tekst er fakta?','Teksten om knopsvanen','Eventyret','Begge','Ingen af dem','Eventyret er opdigtet, mens teksten om knopsvanen giver fakta.'],
];

/* Ord til hver del: [lvl,ord,rigtigt,forkert,forkert,forkert,sætning] */
const OT=[
[[1,'rejse','tage langt væk','blive hjemme','vaske tøj','sove længe','De skal rejse til Spanien i sommer.'],[1,'rigtig','ægte og sand','forkert','gammel','langsom','Det var en rigtig prinsesse.'],[1,'madras','blød underdel i en seng','en slags kage','et tæppe af uld','en stol','Hun lagde en tyk madras i sengen.'],
 [2,'uvejr','kraftigt, dårligt vejr','smukt vejr','stille nat','en kold og stille morgen','Der kom et voldsomt uvejr om aftenen.'],[2,'prøve','undersøge, om noget er rigtigt','spise op, så der ikke er mere','synge højt','gemme noget i en skuffe','De ville prøve, om hun var en rigtig prinsesse.'],[2,'bedrøvet','trist','glad','sulten','vred','Han gik hjem, bedrøvet over det hele.'],
 [3,'gennemblødt','helt våd','helt tør','meget kold','meget varm','Hun stod gennemblødt i døren.'],[3,'ægte','som det giver sig ud for at være','falsk','gammel','dyr','Det var en ægte skat.'],[3,'fintfølende','god til at mærke selv små ting','dårlig til at høre','meget stærk','meget stor','Prinsessen var så fintfølende, at hun mærkede en ært.']],
[[1,'kejseren','en meget magtfuld konge','en lille dreng','en bager','en ven','Kejseren boede på et stort slot.'],[1,'tøj','det, man tager på','det, man spiser','det, man læser','det, man tegner','Han skiftede tøj flere gange om dagen.'],[1,'stolt','glad for sig selv','bange for andre','sur på nogen','sulten','Kejseren var stolt af sit tøj.'],
 [2,'snyderne','en, der narrer andre','en, der laver mad','en, der synger','en, der maler på væggene','Snyderne lovede det fineste stof.'],[2,'mønster','noget, der gentager sig som tegning','en dyr gave til en, man holder af','et stort stykke papir i en bog','en tom æske','Stoffet havde et smukt mønster.'],[2,'hemmelighed','noget, kun nogle få ved','noget, alle ved','noget, man spiser','noget, man leger med i haven','Det var en hemmelighed, hvem der kunne se stoffet.'],
 [3,'selvhøjtidelige','tror man er mere vigtig, end man er','meget lille','meget sjov','meget rolig','Den selvhøjtidelige minister gik rundt.'],[3,'ydmyg','ikke indbildsk','meget rig','meget høj','meget vred','Hun var ydmyg og pralede ikke.'],[3,'indbildsk','tror, man er bedre end andre','er meget lille','er altid sulten','er altid sød','Kejseren var indbildsk og elskede at pynte sig.']],
[[1,'dvale','lang søvn om vinteren','en slags mad','en lille sø','en mørk skov','Pindsvinet går i dvale.'],[1,'pels','dyrs tykke hår','en bukser','en cykel','en kasse','Egernet har en tyk pels.'],[1,'gemmer','lægge noget et skjult sted','kaste væk','spise op','male','Egernet gemmer nødder.'],
 [2,'trækker','flyve til andre lande','sove længe','bygge en rede i et højt træ','synge sammen i kor','Svalerne trækker til Afrika.'],[2,'rede','fuglens hjem','en slags bold','et stort træ','en seng af sten','Fuglen bygger en rede i træet.'],[2,'føde','mad, dyrene finder','kold luft','dybt vand','tykke og mørke blade','Dyrene finder føde i skoven.'],
 [3,'overlevelse','at klare sig og blive i live','at give op','at sove','at spise','Overlevelse om vinteren kræver mad.'],[3,'tilpasser','ændre sig, så det passer','sælge noget','mangle noget','gemme sig','Dyrene tilpasser sig årstiderne.'],[3,'økosystem','dyr og planter, der hører sammen','en computer','en maskine','et værktøj','Skoven er et økosystem.']],
[[1,'ællingen','en lille and','en lille ræv','en lille hest','en lille fisk','Ællingen svømmer i dammen.'],[1,'svanen','en stor, hvid fugl','en lille mus','en høj stol','en tyk bog','Svanen svømmede stolt.'],[1,'dam','en lille sø','en stor bakke','en gade','en have','Der var en dam bag huset.'],
 [2,'drillede','at gøre grin med nogen','at hjælpe nogen','at klappe nogen','at gemme nogen i et skab','De andre ællinger drillede ham.'],[2,'ensom','alene og trist','i godt humør','glad og stærk','tryg og varm i sengen','Ællingen følte sig ensom.'],[2,'forvandlede','at blive til noget andet','at tage en tur','at lave en fejl og rette den','at lukke en dør i huset','Han forvandlede sig til en smuk svane.'],
 [3,'udstødt','ikke lov til at være med','meget glad','altid i godt humør','sammen med mange','Ællingen følte sig udstødt af flokken.'],[3,'værdighed','at have selvrespekt','at være sulten','at være lille','at lave larm','Svanen svømmede med værdighed.'],[3,'tilværelse','livet og måden, man lever på','en tur til byen','en dag på stranden','en farve','Hans tilværelse ændrede sig.']],
[[1,'ven','en, man kan lide og leger med','en fremmed','en lærer','en bil','Mads er min ven.'],[1,'dele','give noget til andre','beholde alt','miste','glemme','Vi kan dele madpakken.'],[1,'undskylde','sige, at man er ked af, man gjorde noget','sige tak','sige hej','sige farvel','Han skulle undskylde for at tage bolden.'],
 [2,'misforståelse','når man forstår noget forkert','en ny regel, som lærer og elever laver','en stor fest','en tavle med kridt','Det var bare en misforståelse.'],[2,'trøstede','gøre en glad, der er ked af det','drille nogen','skælde ud','løbe væk fra hende','Hun trøstede sin ven.'],[2,'samarbejde','at arbejde sammen','at arbejde alene','at hvile','at drille og lave sjov','Vi løste opgaven i samarbejde.'],
 [3,'tolerance','at acceptere, at andre er anderledes','at være sur','at være bange','at være sulten','Tolerance betyder at lade andre være, som de er.'],[3,'tillid','at tro på, at man kan stole på nogen','at være bange','at være sur','at være træt','Hun havde stor tillid til sin ven.'],[3,'forsone','blive gode venner igen','blive uvenner','flytte','glemme','De skulle forsone sig efter skænderiet.']],
[[1,'gedebuk','en han-ged','en lille kat','en slags fisk','et tårn','Han red på en gedebuk.'],[1,'dum','ikke klog','meget glad','meget lille','meget stor','Han blev kaldt dum af de andre.'],[1,'slot','stort hus, hvor en konge bor','en lille hytte','en bakke','en sø','Kongen boede på et slot.'],
 [2,'frimodig','modig og uden frygt','bange','sur','træt og kedelig','Han var frimodig over for kongen.'],[2,'klog','som ved og forstår meget','som ikke ved noget','som er sulten','som er stor og tung','Prinsessen kunne lide en klog mand.'],[2,'svar','det man siger tilbage','en gave, som man får til jul','en bog','en sko til foden','Han gav et godt svar.'],
 [3,'fantasi','evnen til at opfinde i hovedet','en tung ting','en dyr bil','en mørk nat','Klods-Hans havde mere fantasi end sine brødre.'],[3,'tilsidesatte','ikke regne med noget','lægge noget i kassen','tage noget på','gå en tur','De tilsidesatte ham, fordi han virkede dum.'],[3,'overraskede','gøre nogen forbavset','gøre nogen bange','gøre nogen træt','gøre nogen sulten','Han overraskede alle med sit svar.']],
[[1,'rumskibet','et fartøj, der flyver i rummet','en bil','en cykel','en båd','Rumskibet landede på Månen.'],[1,'stjerner','en lysende prik på himlen','en blomst','en sten','en sko','Der var mange stjerner i nat.'],[1,'planet','en stor klode i rummet','en lille bold','en pude','et æble','Jorden er en planet.'],
 [2,'astronauten','en, der rejser i rummet','en, der bager','en, der skriver bøger til børn','en, der maler hus','Astronauten gik på Månen.'],[2,'tyngdekraften','kraften, der trækker ting mod Jorden','en slags vind, der blæser om foråret','en tung sten, der ligger på jorden','en bold til børn','Tyngdekraften holder os på jorden.'],[2,'bane','vejen, noget følger rundt om noget','en dyr bil','en seng','en hat til hovedet','Månen går i bane rundt om Jorden.'],
 [3,'galakse','en kæmpe samling stjerner','en lille sø','et bjerg','en markedsplads','Vores galakse hedder Mælkevejen.'],[3,'atmosfæren','luftlaget rundt om en planet','et stort bjerg','en vandpyt','en skov','Atmosfæren beskytter Jorden.'],[3,'ukendt','noget, man ikke kender','meget stort','meget varmt','meget gammelt','Rummet er stadig delvist ukendt.']],
[[1,'sommeren','den varmeste årstid','den koldeste årstid','en bog','en leg','Om sommeren bader vi.'],[1,'blomst','en plante med farvede blade','en lille sten','en stor kasse','et tæppe','Tommelise sov i en blomst.'],[1,'svalen','en lille fugl','en stor fisk','en hund','et tog','Svalen sad på ledningen.'],
 [2,'tiggeren','en, der beder om mad eller penge','en, der kører bil og bus til byen','en, der bager','en, der maler billeder','Tiggeren stod ved døren.'],[2,'vissen','tørret og død','grøn og frisk','stor og blød','meget varm','Blomsten var visnet og vissen.'],[2,'marken','stort stykke jord med afgrøde','en lille sø med klart vand i','en have med fliser','en vej uden huse','Hun gik ud på marken.'],
 [3,'forårsbebuder','tegn på, at foråret kommer','en vinterfrakke','en tung sten','en slags kage','Svalen er en forårsbebuder.'],[3,'omsorg','at tage sig kærligt af nogen','at være sur','at være doven','at være sulten','Tommelise viste omsorg for svalen.'],[3,'tilbøjelig','tilbøjelig til at gøre noget','som ikke kan lide noget','som er meget stor','som er meget tør','Markmusen var tilbøjelig til at skælde ud.']],
[[1,'hold','flere, der spiller sammen','en tom kasse','en seng','en bog','Vores hold vandt.'],[1,'løbe','bevæge sig hurtigt på benene','sove','sidde','spise','Jeg kan løbe hurtigt.'],[1,'bolden','rund ting man sparker til','en seng','en bog','en hat','Han sparkede til bolden.'],
 [2,'træneren','en, der lærer en at blive bedre','en, der bager','en, der rydder op efter alle andre','en, der synger på scenen','Træneren råbte instrukser.'],[2,'kondition','hvor længe man kan løbe uden at blive træt','en mad, som man spiser til frokost','en sko','en bog om sport','Hun har god kondition.'],[2,'modstander','den, man spiller mod','en ven','en lærer','en forælder fra klassen','Holdet mødte en stærk modstander.'],
 [3,'udholdenhed','evnen til at blive ved','at være sulten','at være lille','at være stille','Maratonløberen havde stor udholdenhed.'],[3,'koncentration','at holde tankerne på én ting','at skrige højt','at gå ud','at falde i søvn','Skak kræver koncentration.'],[3,'rutine','noget, man gør på samme måde hver gang','en overraskelse','en gave','en vits','Hun havde en fast rutine før kampene.']],
[[1,'sang','noget man synger','en slags mad','et hus','en cykel','Fuglen sang en smuk sang.'],[1,'musik','lyd, man spiller eller synger','en grøn farve','en kold vind','en høj mand','Der var musik på festen.'],[1,'fugl','et dyr med fjer','et dyr med pels','et dyr med skæl','et dyr uden ben','En fugl kan flyve.'],
 [2,'kunstig','lavet af mennesker','født i naturen','meget gammel','meget sulten og træt','Fuglen af guld var kunstig.'],[2,'trøst','hjælp, når man er ked af det','en dårlig nyhed, som gør en ked af det','en slags kage','en hård sten på vejen','Nattergalen sang som en trøst.'],[2,'smuk','flot at se eller høre på','grim','kold og meget stille','tung og stor','Sangen var smuk.'],
 [3,'ægte','sand og ikke falsk','falsk og lavet','tung','stor','Den ægte nattergal sang bedre end maskinen.'],[3,'kostbar','meget værdifuld','helt gratis','helt ubrugelig','helt grim','Guldfuglen var kostbar.'],[3,'længsel','at savne og ville være sammen','at være sulten','at være vred','at være træt','Han følte længsel efter sangen.']],
];
/* Skriv selv: ti opgaver med tjekliste */
const SKR=[
{p:'Skriv, hvad du synes er det vigtigste i eventyret om Prinsessen på ærten. Skriv mindst 25 ord.',b:['Jeg har skrevet, hvad eventyret handler om.','Jeg har brugt mindst tre ord fra teksten.','Jeg har skrevet, hvad jeg selv synes.'],a:['Jeg har sammenlignet med en anden tekst, jeg kender.']},
{p:'Kejseren i eventyret var meget stolt af sit tøj. Skriv, hvad du ville have gjort, hvis du var barnet, som så, at kejseren ikke havde noget på. Skriv mindst 25 ord.',b:['Jeg har skrevet, hvad barnet sagde.','Jeg har skrevet, hvorfor jeg ville gøre det.','Jeg har brugt tre pæne sætninger.'],a:['Jeg har skrevet, hvad det viser om mennesker.']},
{p:'Skriv en lille historie om et dyr, der forbereder sig til vinteren. Skriv mindst 25 ord.',b:['Jeg har valgt et dyr.','Jeg har skrevet, hvad dyret gør.','Jeg har en begyndelse og en slutning.'],a:['Jeg har brugt mindst to faglige ord om dyr.']},
{p:'Den grimme ælling blev en svane. Skriv om en gang, hvor noget gik bedre, end du troede. Skriv mindst 25 ord.',b:['Jeg har skrevet, hvad der skete.','Jeg har skrevet, hvordan jeg havde det.','Jeg har brugt punktum og store bogstaver.'],a:['Jeg har skrevet, hvad jeg lærte.']},
{p:'Skriv til et barn, der er nyt i din klasse. Fortæl, hvordan man kan være en god ven. Skriv mindst 25 ord.',b:['Jeg har givet mindst to gode råd.','Jeg har skrevet venligt.','Jeg har brugt ordet »ven«.'],a:['Jeg har forklaret, hvorfor rådene hjælper.']},
{p:'Klods-Hans blev regnet for dum, men viste sig at være klog. Skriv om en gang, hvor nogen undervurderede dig eller en anden. Skriv mindst 25 ord.',b:['Jeg har skrevet, hvem der blev undervurderet.','Jeg har skrevet, hvad der skete bagefter.','Jeg har skrevet, hvordan det føltes.'],a:['Jeg har skrevet, hvad man kan lære af det.']},
{p:'Forestil dig, at du er på Månen. Skriv, hvad du ser, og hvordan det føles. Skriv mindst 25 ord.',b:['Jeg har beskrevet, hvad jeg ser.','Jeg har skrevet, hvordan det føles.','Jeg har brugt mindst to nye ord om rummet.'],a:['Jeg har sammenlignet med Jorden.']},
{p:'Tommelise lever i en blomst. Skriv om et lille sted, hvor du helst vil bo, hvis du var meget lille. Skriv mindst 25 ord.',b:['Jeg har beskrevet stedet.','Jeg har skrevet, hvem jeg møder.','Jeg har skrevet, hvorfor jeg vil bo der.'],a:['Jeg har brugt billedsprog eller en sammenligning.']},
{p:'Skriv en sportsreportage om en kamp, du selv har set eller har fundet på. Skriv mindst 25 ord.',b:['Jeg har skrevet, hvem der spiller.','Jeg har skrevet, hvad der sker.','Jeg har skrevet, hvordan det ender.'],a:['Jeg har brugt spændende ord om stemningen.']},
{p:'Nattergalen sang smukkere end guldfuglen. Skriv, hvorfor ægte ting er mere værd end falske, og kom med et eksempel. Skriv mindst 25 ord.',b:['Jeg har skrevet min mening.','Jeg har givet et eksempel.','Jeg har skrevet i hele sætninger.'],a:['Jeg har forklaret, hvad eventyret vil sige.']},
];

/* ---------- Opgavetyper bygget af bankerne ---------- */
const gPL=mic('plb',PLB,'l','Kig i teksten igen. Svaret står der, næsten ord for ord.');
const gMA=mic('mida',MIDA,'m','Svaret står ikke direkte. Tænk over, hvad der sker i teksten, og hvorfor.');
const gMB=mic('midb',MIDB,'m','Svaret står ikke direkte. Små tegn i teksten fortæller mere, end der står.');
const gFO=mic('foel',FOEL,'b','Tænk på, hvad personen siger og gør. Hvordan føles det at være ham eller hende?');
const gBU=mic('buds',BUDS,'b','Tænk over, hvad historien egentlig vil fortælle os. Hvad kan man bruge den til?');
const sOV=strat('sOV','Hvilken overskrift passer bedst til teksten?',OVI,'m','En god overskrift passer til hele teksten og ikke kun til en lille del.');
const sFOR=strat('sFOR','Hvad sker der nok som det næste?',FORI,'m','Tænk på, hvad der plejer at ske efter det, der står. Hvilke tegn peger frem?');
const sOPS=strat('sOPS','Hvilken sætning fortæller bedst, hvad teksten handler om?',OPSI,'m','Læs hele teksten. Hvad er det vigtigste, når man skal fortælle det kort?');
const sNOG=strat('sNOG','Hvilke to ord er de vigtigste nøgleord i teksten?',NOGI,'m','Nøgleord er de ord, som teksten bliver ved med at handle om.');
const sGEN=strat('sGEN','Hvilken slags tekst er det?',GENI,'m','Tænk på, hvem der skriver, og hvorfor. Hvordan er teksten bygget op?');
const gFM=faktaMening(FMI);
const gUD=bankGen('udtryk3',UDT,i=>q.mc(`Hvad betyder udtrykket <b>»${i[1]}«</b>?`,i[2],[i[3],i[4],i[5]],{reading:P(i[6]),rtype:'o',hint:'Tænk ikke på hvert ord for sig. Hvad passer til hele sætningen?',explain:`Udtrykket bruges fx sådan: »${i[6]}«`}));
const gGA=bankGen('gaade',GAADEI,i=>q.mc('Læs gåden. Hvem eller hvad er det?',i[2],[i[3],i[4],i[5]],{reading:P(i[1]),rtype:'m',hint:'Læs ledetrådene én ad gangen. Hvad passer til dem alle?'}));
const gRK=bankGen('ordRk',RK,i=>q.mc('Hvilket ord hører ikke med til de andre?',pick(i[2]),i[1],{skill:'lafk',noRead:true,hint:'Læs alle fire ord langsomt. Tre af dem er eksempler på samme slags ting.'}));
const gOL=nm('ordleg',(L,t,seen)=>{const i=pick(OLEG);return q.mc(i[0],i[1],[i[2],i[3],i[4]],{rtype:'o',hint:i[5],explain:i[6]})});gOL.pool=()=>OLEG.length;
const gHE=bankGen('hens',HENSI,i=>q.mc('Hvorfor har forfatteren skrevet teksten?',i[2],[i[3],i[4],i[5]],{reading:P(i[1]),rtype:'b',hint:i[6],explain:i[7]||''}));
const gSA=bankGen('samm',SAMMI.map(i=>[3,...i]),i=>q.mc(i[3],i[4],[i[5],i[6],i[7]],{reading:`<p><b>Tekst A:</b> ${i[1]}</p><p><b>Tekst B:</b> ${i[2]}</p>`,rtype:'m',hint:'Læs begge tekster. Hvad er ens, og hvad er forskelligt?',explain:i[8]||''}));
const gOT=OT.map((a,d)=>ordTema(d,a));
const gOB=nm('ordB',(L,t,s)=>LG.ob.gen(L,t,s)),gHU=nm('ordH',(L,t,s)=>LG.hu.gen(L,t,s)),gDI=nm('ordD',(L,t,s)=>LG.dict.gen(L,t,s)),gLA=nm('laesLa',(L,t,s)=>LG.la.gen(L,t,s)),gMQ=nm('microQ3',(L,t,s)=>LG.microQ(L,t,s));
const skriv=d=>nm('skriv'+d,L=>{const s=SKR[d],av=L>=3;
  return {kind:'skriv',prompt:`<b>Skriv selv.</b> ${s.p}`,answer:'(skriv selv)',min:av?35:25,checks:[...s.b,...(av?s.a:[]),'Jeg har læst min tekst højt for mig selv.'],
    hint:av?'Skriv mindst 35 ord. Gå tjeklisten igennem til sidst.':'Skriv mindst 25 ord. Gå tjeklisten igennem til sidst.',explain:''}});

/* ---------- Spørgsmål til tekster ---------- */
const typ=it=>it[0][0];
const itemsOf=(lane,L,types,part)=>{const out=[];lane.levels[L].forEach(([text,qs],pi)=>{if(part!=null&&pi!==part)return;qs.forEach(it=>{if(types.includes(typ(it)))out.push([text,it,pi])})});return out};
/* ét spørgsmål med teksten ved siden af (types, ellers fb) */
const TQ=(lane,types,fb,name)=>nm(name||`tq_${lane.id}_${types.join('')}`,(L,t,seen)=>{L=Math.max(1,Math.min(3,L));let a=itemsOf(lane,L,types);if(!a.length&&fb)a=itemsOf(lane,L,fb);const [text,it]=pick(a);const x=mkq(text,it);x.story={title:lane.title,part:0,of:0};return x});
/* en hel tekstdel med læseskærm først og alle spørgsmål af de ønskede typer (part=null: tilfældig del) */
const TC=(lane,types,part,name)=>{const f=TQ(lane,types,null,name||`tc_${lane.id}_${types.join('')}_${part}`);
  f.chunk=L=>{L=Math.max(1,Math.min(3,L));const ps=lane.levels[L],pi=part==null?Math.floor(Math.random()*ps.length):Math.min(part,ps.length-1),[text,qs]=ps[pi];
    const c=shuffle(qs.filter(it=>types.includes(typ(it)))).map(it=>{const x=mkq(text,it);x.story={title:lane.title,part:pi+1,of:part==null?0:ps.length};return x});if(c.length)c[0]._first=true;return c};
  f.lane=lane;return f};
const ALL=['l','o','m','b'];
const nE=(lane,part,lo,hi)=>{let n=99;for(let L=lo;L<=hi;L++){const ps=lane.levels[L];n=Math.min(n,ps[Math.min(part,ps.length-1)][1].length)}return n};

const H=TF.dHaefte('l3',skriv);
const {PB,PA,side,side2,NT,BO,sk}=H;
const E=id=>LG.T(id);
const SETS=[[sOV,sOPS,sNOG,gFM],[sFOR,sGEN,sOV,gFM],[sNOG,sGEN,sOPS,sFOR]];
const strSides=(d)=>SETS[d%3].map(g=>[g,1,2,3]);

/* Del med to selvskrevne tekster (egen fortælling/fagtekst) */
function ownPart(d,o){
  const k=`d${d+1}`,[T1,T2]=o.T;
  side(null,k+'t1',`Tekst 1: ${o.t1}`,'lfor',[[TC(T1,['l','o','m'],0),1,2,8],[gPL,1,2,4]],[[gHE,3,3,3]]);
  side(o.id2||null,k+'o',o.p2||`Ordforråd: ${o.tema}`,'lord',[[gOT[d],1,2,6],[gRK,1,2,3],[o.x2||gOB,1,2,3]],[[gOL,3,3,3]]);
  side(o.id3||null,k+'m',o.p3||'Læs mellem linjerne','lfor',o.s3||[[gMA,1,2,5],[gMB,1,2,4],[sFOR,1,2,3]],[[gSA,3,3,3]]);
  side(null,k+'t2',`Tekst 2: ${o.t2}`,'lfor',[[TC(T2,['l','o','m'],0),1,2,8],[gFM,1,2,4]],[[gHE,3,3,3]]);
  side(null,k+'b','Bag linjerne: budskab og følelser','lfor',[[TQ(T1,['b']),1,2,2],[TQ(T2,['b']),1,2,2],[gBU,1,2,4],[gFO,1,2,4]],[[gHE,3,3,3]]);
  side(null,k+'s','Læsestrategier','lfor',strSides(d),[[gSA,3,3,3]]);
  side(o.id7||null,k+'j',o.p7||`Hav det sjovt: ${o.sjov}`,'lord',[[gGA,1,2,4],[gUD,1,2,4],[o.x7||gRK,1,2,4]],[[gOL,3,3,3]]);
  side(null,k+'k',`Skriv selv og repetition: ${o.tema}`,'lfor',[sk(d),[TQ(T1,ALL),1,2,3],[TQ(T2,ALL),1,2,3],[gOT[d],1,2,3],[sOPS,1,2,3]],[[gSA,3,3,3]]);
}
/* Del med et eventyr: kort udgave (niveau 1-2, i Avanceret niveau 3), lang udgave (niveau 3) og en egen tekst i Avanceret */
function taleDel(d,o){
  const k=`d${d+1}`,T=E(o.tale),AV=o.av;
  const n0=nE(T,0,1,2),n1=nE(T,1,1,2),n2=nE(T,2,1,2);
  side(o.id1,k+'t1',`Tekst 1: ${o.t1}`,'lfor',[[TC(T,ALL,0,`ep_${o.tale}0`),1,2,n0],[TC(T,ALL,1,`ep_${o.tale}1`),1,2,n1],BO(TC(T,ALL,2,`ep_${o.tale}2`),1,2,n2),[gPL,1,2,3]],[[gHE,3,3,4]]);
  side(o.id2||null,k+'o',o.p2||`Ordforråd: ${o.tema}`,'lord',o.s2||[[gOT[d],1,2,6],[gRK,1,2,3],[o.x2||gOB,1,2,3]],[[gOL,3,3,3]]);
  side(o.id3||null,k+'m',o.p3||'Læs mellem linjerne','lfor',o.s3||[[gMA,1,2,5],[gMB,1,2,4],[sFOR,1,2,3]],[[gSA,3,3,3]]);
  const m0=nE(T,0,3,3),m1=nE(T,1,3,3);
  side2(o.id4,k+'t2',`Tekst 2: ${o.t2} (lang)`,`Tekst 2: ${o.t2av}`,'lfor',
    [[TC(T,ALL,0,`ep_${o.tale}0l`),3,3,m0],[TC(T,ALL,1,`ep_${o.tale}1l`),3,3,m1]],
    [[TC(AV,ALL,null,`av_${AV.id}`),2,3,8],[gHE,3,3,4]]);
  side(null,k+'b','Bag linjerne: budskab og følelser','lfor',[[TQ(T,['b'],['m']),1,2,2],[gBU,1,2,5],[gFO,1,2,5]],[[TQ(AV,['b'],['m']),3,3,3]]);
  side(null,k+'s','Læsestrategier','lfor',strSides(d),[[gSA,3,3,3]]);
  side(o.id7||null,k+'j',o.p7||`Hav det sjovt: ${o.sjov}`,'lord',[[gGA,1,2,4],[gUD,1,2,4],[o.x7||gRK,1,2,4]],[[gOL,3,3,3]]);
  side(null,k+'k',`Skriv selv og repetition: ${o.tema}`,'lfor',[sk(d),[TQ(T,ALL),1,2,4],[gOT[d],1,2,3],[sOPS,1,2,3],[gMA,1,2,3]],[[TQ(AV,ALL),3,3,3]]);
}

/* Del 1: Prinsessen på ærten */
taleDel(0,{tale:'prins',av:A_AERT,id1:'l3_pr',id4:'l3_pr3',id2:'l3_hb',p2:'Hvad betyder ordet?',x2:gOB,id3:'l3_mq',s3:[[gMA,1,2,4],[gMB,1,2,3],[gMQ,1,2,3],[sFOR,1,2,2]],tema:'Prinsessen på ærten',t1:'Prinsessen på ærten',t2:'Prinsessen på ærten',t2av:'Ærter i haven',sjov:'ord og udtryk'});
/* Del 2: Kejserens nye klæder */
taleDel(1,{tale:'kejser',av:A_PAAFUGL,id1:'l3_ke',id4:'l3_ke3',id2:'l3_fr',p2:'Find det rigtige ord',x2:gHU,tema:'Kejserens nye klæder',t1:'Kejserens nye klæder',t2:'Kejserens nye klæder',t2av:'Den stolte påfugl (fabel)',sjov:'gåder og udtryk'});
/* Del 3: Dyr og natur */
ownPart(2,{T:[T_NUK,T_VINT],t1:'Egernet Nuk',t2:'Dyrene om vinteren',tema:'Dyr om vinteren',sjov:'dyr og gåder',id3:'l3_lf',p3:'Læs og forstå',s3:[[gMA,1,2,4],[gMB,1,2,3],[gLA,1,2,3],[sFOR,1,2,2]],id7:'l3_ob',p7:'Hav det sjovt: Ordbogen',x7:gDI});
/* Del 4: Den grimme ælling */
taleDel(3,{tale:'aelling',av:A_SVANE,id1:'l3_ae',id4:'l3_ae3',id2:'l3_hb2',p2:'Svære ord i tekster',s2:[[gOT[3],1,2,6],[gOB,1,2,3],[gHU,1,2,3]],tema:'Den grimme ælling',t1:'Den grimme ælling',t2:'Den grimme ælling',t2av:'Svanen',sjov:'ord og udtryk'});
/* Del 5: Hverdag og venner */
ownPart(4,{T:[T_SAMIRA,T_PANDE],t1:'Ny i klassen',t2:'Sådan laver du pandekager',tema:'Venner og hverdag',sjov:'venner og gåder',x2:gHU,id3:'l3_lf2',p3:'Læs og forstå 2',s3:[[gMA,1,2,4],[gMB,1,2,3],[gLA,1,2,3],[sFOR,1,2,2]]});
/* Del 6: Klods-Hans */
taleDel(5,{tale:'klods',av:A_DIGT,id1:'l3_kh',id4:'l3_kh3',x2:gHU,tema:'Klods-Hans',t1:'Klods-Hans',t2:'Klods-Hans',t2av:'Klods-Hans’ sang (digt)',sjov:'ordbogen',id7:'l3_ob2',p7:'Hav det sjovt: Ordbogen 2',x7:gDI});
/* Del 7: Rummet */
ownPart(6,{T:[T_MAANE,T_MAJA],t1:'Månen',t2:'Maja i rumskibet',tema:'Rummet',sjov:'stjerner og gåder'});
/* Del 8: Tommelise */
taleDel(7,{tale:'tommel',av:A_SVALE,id1:'l3_tl',id4:'l3_tl3',x2:gHU,tema:'Tommelise',t1:'Tommelise',t2:'Tommelise',t2av:'Svalens lange rejse',sjov:'sommer og udtryk'});
/* Del 9: Idræt */
ownPart(8,{T:[T_FODBOLD,T_BEVAEG],t1:'Fodboldkampen',t2:'Hvorfor skal vi bevæge os?',tema:'Idræt og sundhed',sjov:'sport og gåder',x2:gHU});
/* Del 10: Nattergalen og repetition */
taleDel(9,{tale:'natter',av:A_FUGLE,id1:'l3_na',id4:'l3_na3',tema:'Nattergalen',t1:'Nattergalen',t2:'Nattergalen',t2av:'Sådan hjælper du fuglene',sjov:'musik og udtryk'});

TF.regHaefte(PB,PA,{sid:'laes',grade:3,old:'lg3',id:'lg3',prefix:'l3',title:'3. klasse',temaB:'Læs og forstå: eventyr, fagtekster, ord og fortællinger',temaA:'Avanceret læsning: genrer, sammenligning, forfatterens hensigt og ordforråd'});
TF.LH[3]={B:PB,A:PA};
})();

/* Tusindfryd: Dansk 3. klasse som hæfter i stil med Excel Grammar & Punctuation (Basis og Avanceret).
   Fabrikken (opgavetyperne) ligger i 05f_a_dansklib.js. Her er 3.-klassens tekster, skriveopgaver og sider.
   10 dele á 8 sider: Tekst 1 · lær reglen · øv · Tekst 2 · øv mere · Ret fejlene · Hav det sjovt · Skriv selv.
   Teksterne og opgaverne er selvskrevne. */
(function(){
const TF=(typeof window!=="undefined"?window:globalThis).TF;
const OLD=TF.OLDL,DG=TF.DGEN;
/* ---------- Teksterne ---------- */
const TX=[
[{titel:'Skovturen',s:['@Ida og @Malik ^går i #skoven med #klassen.','#Solen ^skinner gennem de ~grønne #blade.','@Malik ^finder en ~stor #kogle under et #træ.','%Han ^viser #koglen til @Ida.','%Hun ^synes, at #koglen ^ligner et #pindsvin.','#Læreren ^tager et #billede af %dem.']},
 {titel:'Bålet',s:['Om #eftermiddagen ^tænder #læreren et ~lille #bål.','#Børnene ^sidder i en #rundkreds.','@Noah ^har ~varme #pølser med i %sin #taske.','#Røgen ^stiger op mod den ~blå #himmel.','@Asta ^griner, da et #egern ^løber forbi.','%Vi ^vil ^komme igen til #sommer.']}],
[{titel:'Raketten',s:['@Sofie ^bygger en #raket af ~gamle #kasser.','^Kan #raketten ^flyve til #månen?','#Lillebror ^holder en ~rød #knap.','^Tryk på #knappen!','Hvor ~flot #rummet ^er!','^Ser %du den ~gule #stjerne?']},
 {titel:'Månen',s:['#Månen ^er ~grå og ~støvet.','^Bor der #rumvæsner på #månen?','@Sofie ^tager en ~tung #dragt på.','^Pas på #kraterne!','Hvad ^skal %vi ^spise til #aftensmad?','Hvor ^er #jorden ~smuk herfra!']}],
[{titel:'I zoo',s:['På #lørdag ^tager @Emil og %hans #mor til @Aalborg @Zoo.','%De ^ser en ~stor #elefant med ~store #ører.','#Elefanten ^hedder @Juno.','#Dyrepasseren ^giver @Juno #æbler og #hø.','@Emil ^tegner en #giraf i %sin #bog.','I #juli ^vil %han ^besøge @Odense @Zoo.']},
 {titel:'Pingvinerne',s:['#Pingvinerne ^svømmer i et ~koldt #bassin.','Den ~mindste #pingvin ^hedder @Pip.','@Pip ^kommer fra @Sydafrika.','Om #mandagen ^får #pingvinerne ~friske #sild.','@Emil ^vinker til @Pip.','%Han ^glæder %sig til #jul.']}],
[{titel:'På bondegården',s:['@Lea ^bor på en ~gammel #gård på @Fyn.','På #gården ^er der #køer, #grise og #høns.','#Hanen ^galer, når #solen ^står op.','@Lea ^fodrer #kalvene med #mælk.','#Grisene ^ruller %sig i det ~våde #mudder.','#Katten ^jager #musene i #laden.']},
 {titel:'Æggene',s:['@Lea ^samler #æg i en ~lille #kurv.','#Hønsene ^har ^lagt ~brune og ~hvide #æg.','Et #æg ^falder på #gulvet.','@Lea ^tørrer #gulvet med en #klud.','#Farfar ^bager #boller med #æggene.','#Bollerne ^er ~bløde og ~varme.']}],
[{titel:'Ved stranden',s:['@Viggo og %hans #storesøster ^går ned til #stranden.','%De ^har #badebukser, #solcreme og #håndklæder med.','I #vandet ^svømmer en #stime ~små #fisk.','En #flok #måger ^skriger over #bølgerne.','@Viggo ^bygger et ~højt #sandslot med en #voldgrav.','#Storesøster ^finder en ~smuk #muslingeskal.']},
 {titel:'Fyrtårnet',s:['På #klippen ^står et ~hvidt #fyrtårn.','Om #natten ^lyser #lampen ud over #havet.','#Fiskerbådene ^sejler hjem efter #lyset.','En #sværm #bier ^summer ved #klitterne.','#Fyrpasseren ^drikker #kaffe i %sit ~lille #køkken.','%Han ^elsker %sit #fyrtårn.']}],
[{titel:'Vikingeskibet',s:['@Harald og @Tove ^er #vikinger.','%De ^bor i et ~langt #hus ved #fjorden.','@Harald ^bygger et #skib, og @Tove ^hjælper %ham.','%Hun ^væver et ~stort #sejl til %ham.','»%Vi ^sejler ved #solopgang,« ^siger @Harald.','»%Jeg ^vil med %dig,« ^svarer @Tove.']},
 {titel:'Skatten',s:['#Vikingerne ^finder en #kiste på en ~øde #ø.','@Tove ^åbner #kisten med %sin #økse.','I #kisten ^ligger #mønter og ~blanke #ringe.','»#Skatten ^er %min!« ^råber @Harald.','»Nej, %vi ^deler,« ^siger @Tove.','%De ^deler #skatten og ^sejler ~glade hjem.']}],
[{titel:'Den første sne',s:['En ~kold #morgen ^kigger @Freja ud af #vinduet.','#Haven ^er ~hvid af ~blød #sne.','%Hun ^tager %sin ~varme #jakke og %sine ~røde #vanter på.','@Freja og %hendes ~lille #bror ^bygger en ~tyk #snemand.','#Snemanden ^får en ~lang #gulerod som #næse.','%Han ^får også en ~sort #hat på #hovedet.']},
 {titel:'Kælkebakken',s:['#Bakken ^er ~stejl og ~glat.','@Freja ^suser ned ad #bakken på %sin ~nye #kælk.','#Vinden ^er ~iskold, men @Freja ^er ~glad.','%Hendes #kinder ^bliver ~røde.','Bagefter ^drikker %de ~varm #kakao.','Den ~skønne #dag ^slutter med ~lune #pandekager.']}],
[{titel:'Idrætsdagen',s:['Om #fredagen ^holdt #skolen #idrætsdag.','@Oskar og @Mira ^løb et ~langt #løb.','@Mira ^vandt, men @Oskar ^var ~glad alligevel.','Bagefter ^kastede %de med ~tunge #bolde.','#Læreren ^målte, hvor langt #boldene ^fløj.','#Børnene ^spiste #is i #skolegården.']},
 {titel:'Svømmestævnet',s:['@Mira ^står på den ~høje #vippe.','%Hun ^tager en ~dyb #indånding.','Så ^springer %hun i #vandet.','#Publikum ^klapper og ^jubler.','@Oskar ^svømmer ~hurtig #rygcrawl.','%De ^får en #medalje om #halsen.']}],
[{titel:'Prinsessen og dragen',s:['#Klassen ^spiller #teater for #forældrene.','@Alma ^er #prinsesse, og @Jonas ^er #drage.','»Åh nej, en #drage!« ^råber @Alma.','»Bare ~rolig, %jeg ^er ~sød,« ^brummer @Jonas.','»^Vil %du ^være %min #ven?« ^spørger %hun.','#Publikum ^griner og ^klapper.']},
 {titel:'Efter forestillingen',s:['Efter #forestillingen ^spiser #klassen #kage.','»%Du ^var ~sjov som #drage,« ^siger @Alma.','»Tak! %Din #krone ^var ~flot,« ^svarer @Jonas.','#Mor ^har ^bagt #kanelsnegle, #boller og #småkager.','»^Vil %du ^have en #bolle?« ^spørger %hun.','#Forældrene ^går ~glade hjem.']}],
[{titel:'Dinosaurerne',s:['@Karla ^besøger et #museum i @København.','%Hun ^ser et ~kæmpestort #skelet af en #dinosaur.','#Dinosaurerne ^levede for #millioner af #år siden.','#Planteæderne ^spiste #blade, men #rovdyrene ^spiste #kød.','@Karla ^tegner en ~grøn #triceratops i %sit #hæfte.','%Hun ^håber at ^finde et #fossil en #dag.']},
 {titel:'Mumien',s:['I #kælderen ^ligger en ~gammel #mumie.','#Mumien ^kommer fra @Egypten.','#Mumien ^er ^pakket ind i ~hvide #bind.','@Karla ^synes, at #mumien ^er ~uhyggelig.','#Guiden ^fortæller om #pyramiderne.','På #vejen hjem ^køber %de en #bog om @Egypten.']}],
];
const PERSON={Ida:'f',Malik:'m',Noah:'m',Asta:'f',Sofie:'f',Emil:'m',Lea:'f',Viggo:'m',Harald:'m',Tove:'f',Freja:'f',Oskar:'m',Mira:'f',Alma:'f',Jonas:'m',Karla:'f'};
/* Sammensatte navneord i teksterne og hvad de er sat sammen af */
const COMP={eftermiddagen:'efter+middagen',rundkreds:'rund+kreds',pindsvin:'pind+svin',lillebror:'lille+bror',rumvæsner:'rum+væsner',aftensmad:'aftens+mad',dyrepasseren:'dyre+passeren',storesøster:'store+søster',badebukser:'bade+bukser',solcreme:'sol+creme',håndklæder:'hånd+klæder',sandslot:'sand+slot',voldgrav:'vold+grav',muslingeskal:'muslinge+skal',fyrtårn:'fyr+tårn',fiskerbådene:'fisker+bådene',fyrpasseren:'fyr+passeren',solopgang:'sol+opgang',snemand:'sne+mand',snemanden:'sne+manden',gulerod:'gule+rod',pandekager:'pande+kager',idrætsdag:'idræts+dag',skolegården:'skole+gården',rygcrawl:'ryg+crawl',indånding:'ind+ånding',kanelsnegle:'kanel+snegle',småkager:'små+kager',planteæderne:'plante+æderne',rovdyrene:'rov+dyrene',farfar:'far+far'};
/* Ord, som et barn med rette kan kalde sammensatte, men som ikke er med i listen: de sætninger springes over */
const COMPTVIV=/^(forestillingen|forældrene|alligevel|bagefter|herfra|sydafrika|aalborg|københavn|lørdag|mandagen|fredagen)$/i;
const SKRIV=[
 {p:'Skriv om en tur i skoven. Hvad så du, og hvad lavede I?',b:['Hver sætning starter med stort bogstav.','Hver sætning slutter med punktum.'],a:['Jeg har brugt mindst ét navn med stort bogstav.','Mine sætninger starter ikke alle med det samme ord.']},
 {p:'Du er astronaut. Skriv et brev hjem fra rummet.',b:['Jeg har skrevet mindst ét spørgsmål med spørgsmålstegn.','Jeg har skrevet mindst ét udråb med udråbstegn.'],a:['Jeg har brugt både punktum, spørgsmålstegn og udråbstegn.','Jeg har skrevet en befaling, fx »Kom og besøg mig!«']},
 {p:'Skriv om dit yndlingsdyr. Hvordan ser det ud, og hvad hedder det?',b:['Navne har stort bogstav.','Jeg har skrevet en ugedag eller en måned med lille bogstav.'],a:['Jeg har brugt mindst tre forskellige navneord.','Jeg har brugt mindst ét egennavn og ét fællesnavn.']},
 {p:'Skriv om en dag på en bondegård. Hvilke dyr er der?',b:['Jeg har skrevet mindst to dyr i flertal.','Jeg har tjekket en og et foran mine navneord.'],a:['Jeg har brugt ord i bestemt flertal, fx grisene.','Jeg har brugt et ord, der skifter vokal i flertal, fx ko og køer.']},
 {p:'Skriv om en dag ved havet. Brug sammensatte ord, fx sandslot og badebukser.',b:['Jeg har brugt mindst to sammensatte ord.','Mine sammensatte ord er skrevet i ét ord.'],a:['Jeg har brugt en samlebetegnelse, fx en flok måger.','Jeg har brugt et ord for en følelse, fx glæde eller mod.']},
 {p:'Skriv et lille vikingeeventyr om to vikinger.',b:['Jeg har brugt han, hun eller de i stedet for navnene.','Jeg har ikke skrevet det samme navn i hver sætning.'],a:['Jeg har brugt både han og ham eller hun og hende.','Jeg har brugt sin, sit eller sine.']},
 {p:'Beskriv en vinterdag. Hvordan ser der ud, og hvordan føles det?',b:['Jeg har brugt mindst tre tillægsord.','Jeg har tjekket endelserne, fx en stor snemand og et stort hus.'],a:['Jeg har brugt et tillægsord i gradbøjning, fx koldere eller koldest.','Jeg har brugt mindst fem forskellige tillægsord.']},
 {p:'Skriv om en idrætsdag, du har været med til. Skriv i datid.',b:['Mine udsagnsord står i datid, fx løb og vandt.','Hver sætning har et udsagnsord.'],a:['Jeg har brugt mindst tre uregelmæssige udsagnsord, fx løb, sprang og fik.','Jeg har brugt førnutid én gang, fx har vundet.']},
 {p:'Skriv en lille samtale mellem to personer.',b:['Det, personerne siger, står mellem » og «.','Jeg har brugt et sige-ord, fx sagde eller spurgte.'],a:['Jeg har brugt mindst tre forskellige sige-ord.','Jeg har skrevet en opremsning med komma.']},
 {p:'Skriv om et besøg på et museum. Hvad så du?',b:['Jeg har læst teksten igennem og tjekket stavningen.','Jeg har tjekket ord med stumme bogstaver, fx hvid og hjem.'],a:['Jeg har tjekket dobbelte konsonanter og endelser som -ig og -lig.','Jeg har brugt mindst ét navneord, ét udsagnsord og ét tillægsord, som jeg kan pege på.']},
];
const G=TF.DLIB({TX,PERSON,COMP,COMPTVIV,SKRIV});
const {MK,parse,join,SS,TXS,HARQ,UMRK,NAVNE,reading,KN,er,brugbar,tryk,trykSammen,trykReplik,KLN,klasse,GRUND,hvorforStort,retTegn,subjVerb,hvemHvad,helSaetning,helS,raekke,hulOrd,SAETT,TYPN,saetType,TEGNN,slutTegn,SPOERG,spoergeord,spoergsmaal,faelEgen,UGED,MAAN,BYER,PN,ugedage,GAADE,gaade,NOUNS,REG,IRR,enEt,KOL,nounWrong,navneTabel,DYRE,dyrFlertal,EMS,emojiSammen,CW,sammenDel,SAMLE,LEV,samle,ABS,KONK,abstrakt,PERS,SUBF,OBJF,stedSkift,EJE,ejeSted,sinHans,erstat,ADJ,TING,tillForm,BESKRIV,beskriv,VERBS,vReg,verbForm,datid,nutidDatid,forNutid,EV,emojiVerb,REPL,SV,replik,SIGE,sigeord,hvemSiger,LISTE,listeToks,komma,kommaMC,BOBLE,boble,stavFejl,stavOK,stavKand,staveVal,retFejl,fStav,fArtikel,NFEJL,fNavne,PFEJL,fPron,fAdj,fVerb,fSammen,STUMT,stumt,DOBK,dobKons,IG,igLig,taleS,udtrykS,skriv,ALLS}=G;
const {PB,PA,side,NT,BO,D,Tt,U,sk}=TF.dHaefte('d3',skriv);
const dl=OLD;
/* Del 1: Sætninger · Skovturen */
side(null,'s1','Tekst 1: Skovturen','dgram',[[hvorforStort(Tt(0,0)),1,2,4],[tryk('e',Tt(0,0)),1,2,3],[retTegn(Tt(0,0)),1,1,3],[hvemHvad(Tt(0,0)),1,2,4]],[[klasse(D(0)),1,3,3]]);
side(null,'s2','Hvad er en sætning?','dgram',[[helS,1,2,5],[hvemHvad(D(0)),1,2,4],[raekke(),1,1,4],[retTegn(D(0)),1,1,3]]);
side(null,'s3','Sæt ordene i rækkefølge','dgram',[[raekke(),1,2,5],[helS,1,2,4],[hvemHvad(),2,2,4],[retTegn(),1,2,3]]);
side(null,'s4','Tekst 2: Bålet','dgram',[[hvorforStort(Tt(0,1)),1,2,4],[tryk('e',Tt(0,1)),1,2,3],[hvemHvad(Tt(0,1)),1,2,4],[retTegn(Tt(0,1)),1,2,3]],[[raekke(),3,3,3]]);
side('d3_te','s5','Stort bogstav og punktum','dgram',[[retTegn(),1,2,4],[hvorforStort(D(0)),1,2,4],BO(DG.stortBog,1,2,4),[helS,2,2,4]],[[klasse(D(0)),3,3,4]]);
side(null,'s6','Ret fejlene','dstav',[[retTegn(),2,2,4],[retFejl('stav',fStav,D(0)),1,1,3],[helS,1,2,4],[hvemHvad(),1,2,4]]);
side(null,'s7','Hav det sjovt: Mangler der et ord?','dgram',[[hulOrd(D(0)),1,2,5],[raekke(),2,2,4],[helS,1,2,4],[hvorforStort(),1,2,4]]);
side(null,'s8','Skriv selv: En tur i skoven','dgram',[sk(0),[retTegn(),1,2,3],[hvemHvad(),2,2,4],[raekke(),1,2,4],[hulOrd(U(0)),1,2,4]]);
/* Del 2: Sætningstyper · Rumrejsen */
side(null,'t1','Tekst 1: Raketten','dgram',[[slutTegn(Tt(1,0)),1,2,4],[retTegn(Tt(1,0)),1,2,3],[saetType,1,2,4],[hvorforStort(Tt(1,0)),1,2,4]],[[tryk('u',Tt(1,0)),2,3,3]]);
side(null,'t2','Fortælle, spørge og udråbe','dgram',[[saetType,1,2,5],[slutTegn(),1,2,5],[spoergeord,1,2,4]]);
side(null,'t3','Lav et spørgsmål','dgram',[[spoergsmaal(),1,2,5],[spoergeord,1,2,4],[slutTegn(),2,2,4],[retTegn(D(1)),1,2,3]]);
side(null,'t4','Tekst 2: Månen','dgram',[[slutTegn(Tt(1,1)),1,2,4],[retTegn(Tt(1,1)),1,2,3],[saetType,2,2,4],[hvorforStort(Tt(1,1)),1,2,4]],[[spoergsmaal(D(1)),3,3,3]]);
side(null,'t5','Spørgeord','dstav',[[spoergeord,1,2,5],[spoergsmaal(),1,2,4],[saetType,2,2,4],BO(dl.d_hv.gen,1,1,4)],[[stumt,3,3,3]]);
side(null,'t6','Ret fejlene','dgram',[[retTegn(U(1)),2,2,4],[retFejl('stav',fStav,U(1)),1,1,3],[slutTegn(),2,2,4],[saetType,1,2,4]]);
side(null,'t7','Hav det sjovt: Rumquiz','dgram',[[hulOrd(D(1)),1,2,4],[spoergsmaal(),2,2,4],[raekke(D(1)),1,2,4],[slutTegn(),1,1,4]]);
side(null,'t8','Skriv selv: Et brev fra rummet','dgram',[sk(1),[retTegn(),1,2,3],[saetType,1,2,4],[spoergeord,1,2,4],[slutTegn(),2,2,4]]);
/* Del 3: Navneord · Zoo */
side(null,'n1','Tekst 1: I zoo','dgram',[[tryk('n',Tt(2,0)),1,2,3],[tryk('e',Tt(2,0)),1,2,3],[faelEgen(Tt(2,0)),1,2,4],[hvorforStort(Tt(2,0)),1,2,4]],[[tryk('f',Tt(2,0)),3,3,3]]);
side(null,'n2','Fællesnavne og egennavne','dgram',[[faelEgen(D(2)),1,2,5],BO(DG.stortBog,1,2,4),[tryk('f',D(2)),1,2,3],[ugedage,1,1,4]],[[klasse(D(2)),3,3,4]]);
side(null,'n3','Ugedage og måneder','dgram',[[ugedage,1,2,5],[faelEgen(),2,2,4],[retTegn(D(2)),1,2,3],[hvorforStort(D(2)),2,2,4]]);
side(null,'n4','Tekst 2: Pingvinerne','dgram',[[tryk('n',Tt(2,1)),1,2,3],[tryk('f',Tt(2,1)),1,2,3],[faelEgen(Tt(2,1)),1,2,4],[hulOrd(Tt(2,1)),1,2,4]]);
side('d3_fo','n5','Find navneordet','dgram',[[klasse(U(2)),1,2,4],[tryk('n',U(2)),1,2,3],[hulOrd(D(2)),1,2,4],[DG.findOrdklasse,2,2,4]]);
side(null,'n6','Ret fejlene','dgram',[[retTegn(D(2)),2,2,4],[retFejl('stav',fStav,D(2)),1,1,3],[ugedage,2,2,4],BO(DG.stortBog,2,2,4)],[[hvorforStort(D(2)),3,3,4]]);
side(null,'n7','Hav det sjovt: Dyregåder','dord',[[gaade,1,2,5],[faelEgen(),1,2,4],[tryk('n',D(2)),2,2,3],[ugedage,1,2,4]]);
side(null,'n8','Skriv selv: Mit yndlingsdyr','dgram',[sk(2),[tryk('e',U(2)),1,2,3],[ugedage,1,2,4],[klasse(U(2)),1,2,4],[faelEgen(),1,2,4]]);
/* Del 4: En, et og flere · Bondegården */
side(null,'f1','Tekst 1: På bondegården','dgram',[[tryk('n',Tt(3,0)),1,2,3],[enEt,1,2,4],[dl.d_fl.gen,1,2,4],[hulOrd(Tt(3,0)),1,2,4]]);
side('d3_en','f2','En eller et','dgram',[[enEt,1,2,5],[DG.bestemt,1,2,4],[retFejl('artikel',fArtikel,U(3)),1,1,3],[tryk('n',D(3)),1,2,3]]);
side('d3_fl','f3','Ental og flertal','dgram',[[dl.d_fl.gen,1,2,5],[navneTabel,1,2,4],[enEt,2,2,4],[dyrFlertal,1,2,3]]);
side(null,'f4','Tekst 2: Æggene','dgram',[[tryk('n',Tt(3,1)),1,2,3],[DG.bestemt,1,2,4],[dl.d_fl.gen,1,2,4],[hulOrd(Tt(3,1)),1,2,4]]);
side('d3_be','f5','Bestemt og ubestemt','dgram',[[DG.bestemt,1,2,5],[navneTabel,1,2,5],[dl.d_fl.gen,2,2,4]]);
side(null,'f6','Ret fejlene','dgram',[[retFejl('navne',fNavne,D(3)),1,2,3],[retFejl('artikel',fArtikel,U(3)),1,2,3],[navneTabel,2,2,4],[enEt,1,1,4]]);
side(null,'f7','Hav det sjovt: Mange dyr','dgram',[[dyrFlertal,1,2,5],[dl.d_fl.gen,1,2,4],[navneTabel,1,2,4],[enEt,1,2,4]]);
side(null,'f8','Skriv selv: På bondegården','dgram',[sk(3),[navneTabel,1,2,4],[enEt,1,2,4],[dl.d_fl.gen,1,2,4],[DG.bestemt,2,2,4]]);
/* Del 5: Sammensatte ord · Havet */
side(null,'o1','Tekst 1: Ved stranden','dord',[[trykSammen(Tt(4,0)),1,2,3],[samle,1,2,4],[sammenDel,1,2,4],[hulOrd(Tt(4,0)),1,2,4]]);
side('d3_sa','o2','Sammensatte ord','dord',[[dl.d_sa.gen,1,2,5],[sammenDel,1,2,4],[emojiSammen,1,2,4],[trykSammen(U(4)),1,2,3]]);
side(null,'o3','Samlebetegnelser','dord',[[samle,1,2,6],[klasse(D(4)),1,2,4],[sammenDel,2,2,4],[trykSammen(D(4)),1,1,3]]);
side(null,'o4','Tekst 2: Fyrtårnet','dord',[[trykSammen(Tt(4,1)),1,2,3],[samle,1,2,4],[sammenDel,1,2,4],[hulOrd(Tt(4,1)),1,2,4]]);
side(null,'o5','Ord, man ikke kan røre ved','dord',[[abstrakt,1,2,5],[tryk('n',D(4)),1,2,3],[samle,2,2,4],[dl.d_sa.gen,1,2,4]]);
side(null,'o6','Ret fejlene','dstav',[[retFejl('sammen',fSammen,U(4)),1,2,3],[retFejl('stav',fStav,D(4)),1,1,3],[dl.d_sa.gen,2,2,4],[samle,1,2,4]]);
side(null,'o7','Hav det sjovt: Billedord','dord',[[emojiSammen,1,2,6],[samle,1,2,4],[sammenDel,2,2,4]]);
side(null,'o8','Skriv selv: En dag ved havet','dord',[sk(4),[emojiSammen,1,2,4],[samle,1,2,4],[abstrakt,1,2,4],[trykSammen(),1,2,3]]);
/* Del 6: Stedord · Vikingerne */
side(null,'p1','Tekst 1: Vikingeskibet','dgram',[[tryk('p',Tt(5,0)),1,2,3],[stedSkift('s'),1,2,4],[klasse(Tt(5,0)),1,2,4],[erstat(Tt(5,0)),1,2,4]]);
side(null,'p2','Jeg, du, han og hun','dgram',[[stedSkift('s'),1,2,5],[tryk('p',U(5)),1,2,3],[ejeSted,1,1,4],[erstat(),1,1,4]]);
side(null,'p3','Mig, dig, ham og hende','dgram',[[stedSkift('o'),1,2,5],[stedSkift('s'),2,2,4],[tryk('p',D(5)),1,2,3],[klasse(U(5)),2,2,4]]);
side(null,'p4','Tekst 2: Skatten','dgram',[[tryk('p',Tt(5,1)),1,2,3],[stedSkift('o'),1,2,4],[ejeSted,1,2,4],[hulOrd(Tt(5,1)),1,2,4]]);
side(null,'p5','Min, mit og mine','dgram',[[ejeSted,1,2,5],[stedSkift('s'),2,2,4],[tryk('p',U(5)),2,2,3]],[[sinHans,3,3,4]]);
side(null,'p6','Ret fejlene','dgram',[[retFejl('pron',fPron,U(5)),1,2,3],[stedSkift('o'),2,2,4],[ejeSted,2,2,4],[retFejl('stav',fStav,D(5)),1,1,3]]);
side(null,'p7','Hav det sjovt: Hvem er hvem?','dgram',[[erstat(),1,2,5],[stedSkift('s'),1,2,4],[stedSkift('o'),1,2,4]]);
side(null,'p8','Skriv selv: Et vikingeeventyr','dgram',[sk(5),[stedSkift('s'),1,2,4],[stedSkift('o'),1,2,4],[ejeSted,1,2,4],[tryk('p',U(5)),1,2,3]],[[sinHans,3,3,4]]);
/* Del 7: Tillægsord · Vinter */
side(null,'a1','Tekst 1: Den første sne','dgram',[[tryk('t',Tt(6,0)),1,2,3],[tillForm,1,2,4],[hulOrd(Tt(6,0)),1,2,4],[klasse(Tt(6,0)),2,2,4]]);
side(null,'a2','Hvordan er det?','dord',[[beskriv,1,2,5],[tryk('t',U(6)),1,2,3],BO(dl.d_mo.gen,1,2,4)],[[tillForm,3,3,4],[abstrakt,3,3,4]]);
side('d3_tl','a3','Stor, stort og store','dgram',[[tillForm,1,2,5],[retFejl('adj',fAdj,D(6)),1,1,3],[beskriv,1,2,4],BO(DG.tillaeg,1,2,4)],[[dl.d_gr.gen,3,3,4]]);
side(null,'a4','Tekst 2: Kælkebakken','dgram',[[tryk('t',Tt(6,1)),1,2,3],[tillForm,1,2,4],[hulOrd(Tt(6,1)),1,2,4],[klasse(Tt(6,1)),2,2,4]]);
side('d3_gr','a5','Større og størst','dgram',[[dl.d_gr.gen,1,2,5],BO(dl.d_mo.gen,1,2,4),[tillForm,2,2,4]],[[beskriv,3,3,4],[retFejl('adj',fAdj,D(6)),3,3,3]]);
side(null,'a6','Ret fejlene','dgram',[[retFejl('adj',fAdj,U(6)),1,2,3],[dl.d_gr.gen,2,2,4],[tillForm,1,2,4],[retFejl('stav',fStav,D(6)),1,1,3]]);
side(null,'a7','Hav det sjovt: Gæt tingen','dord',[[gaade,1,2,5],BO(dl.d_mo.gen,1,2,4),[dl.d_gr.gen,1,2,4]],[[beskriv,3,3,4],[tillForm,3,3,3]]);
side(null,'a8','Skriv selv: En vinterdag','dgram',[sk(6),[tillForm,1,2,4],[dl.d_gr.gen,1,2,4],[tryk('t',U(6)),1,2,3],[beskriv,1,2,4]]);
/* Del 8: Udsagnsord · Idrætsdag */
side(null,'v1','Tekst 1: Idrætsdagen','dgram',[[tryk('u',Tt(7,0)),1,2,3],[nutidDatid,1,2,4],[verbForm,1,2,4],[hulOrd(Tt(7,0)),1,2,4]]);
side(null,'v2','Hvad gør de?','dgram',[[tryk('u',U(7)),1,2,3],[verbForm,1,2,5],[klasse(U(7)),1,2,4],[emojiVerb,1,1,4]]);
side('d3_da','v3','Nutid og datid','dgram',[[datid,1,2,5],[nutidDatid,1,2,4],[verbForm,2,2,4]]);
side(null,'v4','Tekst 2: Svømmestævnet','dgram',[[tryk('u',Tt(7,1)),1,2,3],[nutidDatid,1,2,4],[hulOrd(Tt(7,1)),1,2,4],[verbForm,1,2,4]]);
side(null,'v5','Udsagnsord, der skifter vokal','dgram',[[verbForm,2,2,5],[datid,2,2,4],[emojiVerb,1,2,4]],[[forNutid,3,3,4]]);
side(null,'v6','Ret fejlene','dgram',[[retFejl('verb',fVerb,D(7)),1,2,3],[datid,1,2,4],[verbForm,1,2,4],[retFejl('stav',fStav,D(7)),1,1,3]]);
side(null,'v7','Hav det sjovt: Pantomime','dgram',[[emojiVerb,1,2,6],[tryk('u',D(7)),1,2,3],[nutidDatid,1,2,4]]);
side(null,'v8','Skriv selv: Min idrætsdag','dgram',[sk(7),[datid,1,2,4],[verbForm,1,2,4],[retFejl('verb',fVerb,U(7)),1,2,3]],[[forNutid,3,3,3]]);
/* Del 9: Replikker og komma · Teater */
side(null,'r1','Tekst 1: Prinsessen og dragen','dgram',[[trykReplik(Tt(8,0)),1,2,3],[hvemSiger(Tt(8,0)),1,2,4],[sigeord,1,2,4],[replik,1,1,4]]);
side('d3_dt','r2','Anførselstegn','dgram',[[replik,1,2,5],[taleS,2,2,4],[trykReplik(U(8)),1,2,3]]);
side(null,'r3','Sige-ord','dord',[[sigeord,1,2,5],[hvemSiger(U(8)),1,2,4],[replik,2,2,4]]);
side(null,'r4','Tekst 2: Efter forestillingen','dgram',[[trykReplik(Tt(8,1)),1,2,3],[hvemSiger(Tt(8,1)),1,2,4],[komma,1,2,3],[tryk('p',Tt(8,1)),1,2,3]]);
side(null,'r5','Komma i opremsninger','dgram',[[komma,1,2,4],[kommaMC,1,2,4],[sigeord,2,2,4],[replik,1,2,4]]);
side(null,'r6','Ret fejlene','dgram',[[komma,2,2,3],[replik,2,2,4],[retFejl('stav',fStav,U(8)),1,1,3],[kommaMC,2,2,4]]);
side(null,'r7','Hav det sjovt: Hvem siger det?','dord',[[boble,1,2,5],[sigeord,1,2,4],[komma,1,1,3]]);
side(null,'r8','Skriv selv: En samtale','dgram',[sk(8),[replik,1,2,4],[komma,1,2,3],[sigeord,1,2,4],[kommaMC,1,2,4]]);
/* Del 10: Stavning og repetition · Museet */
side(null,'z1','Tekst 1: Dinosaurerne','dstav',[[retFejl('stav',fStav,Tt(9,0)),1,2,3],[staveVal(Tt(9,0)),1,2,4],[hulOrd(Tt(9,0)),1,2,4],[tryk('n',Tt(9,0)),1,2,3]]);
side('d3_sb','z2','Stumme bogstaver','dstav',[[stumt,1,2,5],[staveVal(),1,2,4],BO(dl.d_sd.gen,1,1,4),BO(dl.d_hj.gen,1,1,4),BO(dl.d_hv.gen,1,1,4)],[[DG.skrivOrd,3,3,4]]);
side('d3_do','z3','Dobbelt konsonant','dstav',[[dobKons,1,2,5],BO(dl.d_do.gen,1,1,4),[staveVal(U(9)),1,2,4],[retFejl('stav',fStav,U(9)),1,2,3],[DG.mangler,2,2,4]]);
side(null,'z4','Tekst 2: Mumien','dstav',[[retFejl('stav',fStav,Tt(9,1)),1,2,3],[staveVal(Tt(9,1)),1,2,4],[hulOrd(Tt(9,1)),1,2,4],[tryk('u',Tt(9,1)),1,2,3]]);
side('d3_fa','z5','Stavefælder','dstav',[[igLig,1,2,5],BO(dl.d_fa.gen,1,1,4),[staveVal(),1,2,4],[navneTabel,1,2,4],[DG.skrivOrd,2,2,4]]);
side(null,'z6','Ret fejlene','dstav',[[retFejl('stav',fStav),1,2,4],[retFejl('adj',fAdj),1,2,3],[retFejl('verb',fVerb),1,2,3],[staveVal(),2,2,4]]);
side('d3_ud','z7','Hav det sjovt: Ordjagt','dord',[[udtrykS,2,2,4],[beskriv,1,2,4],[DG.skrivOrd,1,2,4],BO(dl.d_sy.gen,1,1,4),BO(dl.d_mo.gen,1,2,4)],[[abstrakt,3,3,4],[igLig,3,3,3]]);
side('d3_bl','z8','Skriv selv og den store repetition','dgram',[sk(9),[klasse(),2,2,4],[retTegn(),2,2,3],[hulOrd(),1,2,4],[tillForm,1,2,4],[datid,1,2,4]]);

TF.regHaefte(PB,PA,{sid:'dan',grade:3,old:'dg3',id:'dg3',prefix:'d3',title:'3. klasse',temaB:'Sprog: sætninger, ordklasser, tegn og stavning',temaA:'Avanceret sprog: ordklasser, bøjning, replikker og stavning'});
TF.D3=TF.DH[3]={B:PB,A:PA,TX,ALLS,stavFejl};
})();

/* Tusindfryd: Engelsk 3. klasse som hæfter i stil med Excel Grammar & Punctuation (Basis og Avanceret).
   Fabrikken (opgavetyperne) ligger i 05g_a_englib.js. Her er 3.-klassens tekster, skriveopgaver og sider.
   Basis = dansk skoleengelsk på A1-niveau, Avanceret = engelsk grammatik på modersmålsniveau (som Excel Year 3).
   Teksterne og opgaverne er selvskrevne. */
(function(){
const TF=(typeof window!=="undefined"?window:globalThis).TF;
const OLD=TF.OLDL;
/* ---------- Teksterne ---------- */
/* Basis: korte A1-tekster med dansk oversættelse (da) og forståelsesspørgsmål (q) */
const TB=[
[{titel:'My family',s:['%I ^am @Sam.','%I ^live in a ~big #house.','%My #mum ^is a #teacher.','%My #dad ^is ~tall.','%I ^have a ~little #sister.','%She ^is ~funny.'],
  da:['Jeg er Sam.','Jeg bor i et stort hus.','Min mor er lærer.','Min far er høj.','Jeg har en lillesøster.','Hun er sjov.'],
  q:[['Who is a teacher?',"Sam's mum",["Sam's dad",'Sam',"Sam's sister"]],["What is Sam's dad like?",'He is tall',['He is funny','He is little','He is a teacher']],["Is Sam's house big or small?",'Big',['Small','Little','Funny']]]},
 {titel:'Our dog',s:['%We ^have a #dog.','%His #name ^is @Rex.','@Rex ^is ~brown and ~white.','%He ^likes #bones.','%My #sister ^loves @Rex.','@Rex ^sleeps on %my #bed.'],
  da:['Vi har en hund.','Han hedder Rex.','Rex er brun og hvid.','Han kan lide kødben.','Min søster elsker Rex.','Rex sover på min seng.'],
  q:[["What is the dog's name?",'Rex',['Sam','Max','Bones']],['What colour is Rex?','Brown and white',['Black and white','Brown and black','All white']],['Where does Rex sleep?','On my bed',['In the garden','In a box','On the sofa']]]}],
[{titel:'My classroom',s:['%My #classroom ^is ~big.','A #clock ^is on the #wall.','%I ^have a #pencil and an #eraser.','%My #teacher ^is @Mr @Hill.','%He ^has a ~green #bag.','%We ^read #books every #day.'],
  da:['Mit klasseværelse er stort.','Der er et ur på væggen.','Jeg har en blyant og et viskelæder.','Min lærer hedder Mr Hill.','Han har en grøn taske.','Vi læser bøger hver dag.'],
  q:[['Who is the teacher?','Mr Hill',['Mr Green','Mrs Hill','Mr Book']],["What colour is the teacher's bag?",'Green',['Red','Blue','Brown']],['What is on the wall?','A clock',['A bag','A pencil','A book']]]},
 {titel:'Lunchtime',s:['At #lunchtime %we ^eat in the #classroom.','%I ^have an #apple and a #sandwich.','@Mia ^has an #orange.','%She ^gives %me a #grape.','%We ^play in the #playground.','The #bell ^rings.'],
  da:['Til frokost spiser vi i klassen.','Jeg har et æble og en sandwich.','Mia har en appelsin.','Hun giver mig en vindrue.','Vi leger i skolegården.','Klokken ringer.'],
  q:[['What does Mia have?','An orange',['An apple','A sandwich','A banana']],['Where do they play?','In the playground',['In the classroom','In the park','At home']],['What does Mia give me?','A grape',['An orange','An apple','A sandwich']]]}],
[{titel:'On the farm',s:['%I ^see two #cows.','The #pigs ^are ~pink.','Three #ducks ^swim in the #pond.','The #farmer ^has a ~big #tractor.','The #hens ^lay #eggs.','The #horse ^eats #apples.'],
  da:['Jeg ser to køer.','Grisene er lyserøde.','Tre ænder svømmer i dammen.','Landmanden har en stor traktor.','Hønsene lægger æg.','Hesten spiser æbler.'],
  q:[['How many cows are there?','Two',['Three','One','Four']],['What colour are the pigs?','Pink',['Brown','White','Black']],['What does the horse eat?','Apples',['Eggs','Grass','Carrots']]]},
 {titel:'At the zoo',s:['%We ^go to the #zoo.','The #monkeys ^are ~funny.','The #lion ^is ~big and ~yellow.','%I ^like the #elephants.','The #giraffe ^has a ~long #neck.','@Tom ^takes #photos.'],
  da:['Vi tager i zoologisk have.','Aberne er sjove.','Løven er stor og gul.','Jeg kan lide elefanterne.','Giraffen har en lang hals.','Tom tager billeder.'],
  q:[['Which animals are funny?','The monkeys',['The lions','The elephants','The giraffes']],['What does the giraffe have?','A long neck',['A big nose','A short tail','Long ears']],['Who takes photos?','Tom',['The lion','Mum','The monkeys']]]}],
[{titel:'The picnic',s:['%We ^have a #picnic in the #park.','The #sun ^is ~hot.','%I ^eat a ~red #apple.','@Anna ^has a ~big #cake.','The #cake ^is ~yummy.','The ~little #dog ^wants a #bite.'],
  da:['Vi holder picnic i parken.','Solen er varm.','Jeg spiser et rødt æble.','Anna har en stor kage.','Kagen er lækker.','Den lille hund vil have en bid.'],
  q:[['Where is the picnic?','In the park',['At school','On the beach','At home']],['What colour is the apple?','Red',['Green','Yellow','Pink']],['Who has a big cake?','Anna',['The dog','Tom','Mum']]]},
 {titel:'The party',s:["%It ^is @Leo's #birthday.",'%He ^has a ~blue #balloon.','%We ^eat ~green #jelly.','The #presents ^are ~big.','@Leo ^is ~happy.','%His #friends ^sing a ~funny #song.'],
  da:['Det er Leos fødselsdag.','Han har en blå ballon.','Vi spiser grøn gelé.','Gaverne er store.','Leo er glad.','Hans venner synger en sjov sang.'],
  q:[['Whose birthday is it?',"Leo's",["Anna's","Tom's","Mia's"]],['What colour is the balloon?','Blue',['Red','Green','Yellow']],['What do the friends do?','They sing a song',['They eat cake','They play football','They read a book']]]}],
[{titel:'Football',s:['%I ^play #football.','%My #friend @Ali ^plays with %me.','%We ^run on the #grass.','@Ali ^kicks the #ball.','%He ^scores a #goal!','%We ^are ~happy.'],
  da:['Jeg spiller fodbold.','Min ven Ali spiller med mig.','Vi løber på græsset.','Ali sparker til bolden.','Han scorer et mål!','Vi er glade.'],
  q:[['What do they play?','Football',['Tennis','Basketball','Hockey']],['Who kicks the ball?','Ali',['Sam','The teacher','Mum']],['How do they feel?','Happy',['Sad','Tired','Angry']]]},
 {titel:'At the pool',s:['@Emma ^swims in the #pool.','%She ^jumps in the #water.','%Her #dad ^watches.','%They ^go to the #pool every @Saturday.','@Emma ^is ~fast.','%She ^wins a ~gold #medal.'],
  da:['Emma svømmer i svømmehallen.','Hun hopper i vandet.','Hendes far kigger på.','De tager i svømmehallen hver lørdag.','Emma er hurtig.','Hun vinder en guldmedalje.'],
  q:[['When do they go to the pool?','Every Saturday',['Every Monday','Every day','Every Sunday']],['Who watches?',"Emma's dad",["Emma's mum",'Emma','Her teacher']],['What does Emma win?','A gold medal',['A cup','A ball','A silver medal']]]}],
[{titel:'Yesterday',s:['Yesterday %I ^played in the #park.','The #weather ^was ~sunny.','%My #brother ^played with %me.','%We ^kicked a #ball.','%My #mum ^walked the #dog.','%We ^were ~tired.'],
  da:['I går legede jeg i parken.','Vejret var solrigt.','Min bror legede med mig.','Vi sparkede til en bold.','Min mor gik tur med hunden.','Vi var trætte.'],
  q:[['What was the weather like?','Sunny',['Rainy','Snowy','Windy']],['Who walked the dog?','My mum',['My brother','My dad','I']],['How did they feel at the end?','Tired',['Sad','Hungry','Cold']]]},
 {titel:'At the beach',s:['Last #summer %we ^went to the #beach.','The #sea ^was ~cold.','%I ^found a ~pink #shell.','%My #sister ^made a #sandcastle.','%We ^ate #chips.','%It ^was a ~great #day.'],
  da:['Sidste sommer tog vi til stranden.','Havet var koldt.','Jeg fandt en lyserød muslingeskal.','Min søster lavede et sandslot.','Vi spiste pommes frites.','Det var en skøn dag.'],
  q:[['When did they go to the beach?','Last summer',['Last winter','Yesterday','Last week']],['What did I find?','A pink shell',['A big fish','A red ball','A white shell']],['What did they eat?','Chips',['Ice cream','Cake','Apples']]]}],
[{titel:'My cat',s:['%I ^have a #cat.','%Her #name ^is @Luna.','%She ^is ~black.','%She ^plays with %my #socks.','%I ^love %her.','%My #mum ^loves %her too.'],
  da:['Jeg har en kat.','Hun hedder Luna.','Hun er sort.','Hun leger med mine sokker.','Jeg elsker hende.','Min mor elsker også hende.'],
  q:[["What is the cat's name?",'Luna',['Lily','Rex','Mia']],['What colour is the cat?','Black',['White','Grey','Brown']],['What does Luna play with?','My socks',['A ball','My shoes','A mouse']]]},
 {titel:'My friends',s:['@Ben and @Lily ^are %my #friends.','%They ^live next to %me.','@Ben ^has a ~red #bike.','%His #bike ^is ~new.','@Lily ^has a #rabbit.','%We ^play with %it every #day.'],
  da:['Ben og Lily er mine venner.','De bor ved siden af mig.','Ben har en rød cykel.','Hans cykel er ny.','Lily har en kanin.','Vi leger med den hver dag.'],
  q:[['Who has a rabbit?','Lily',['Ben','Mum','Tom']],['What is new?',"Ben's bike","Lily's rabbit,My bike,Ben's ball".split(',')],['Where do Ben and Lily live?','Next to me',['At school','In the zoo','Far away']]]}],
[{titel:'At the shop',s:['%I ^go to the #shop with %my #dad.','What ^do %we ^need?','%We ^need #milk and #bread.','Where ^is the #milk?','%It ^is next to the #juice.','How much ^is %it?'],
  da:['Jeg går i butikken med min far.','Hvad har vi brug for?','Vi har brug for mælk og brød.','Hvor er mælken?','Den står ved siden af juicen.','Hvor meget koster den?'],
  q:[['Who goes to the shop with me?','My dad',['My mum','My sister','My friend']],['What do they need?','Milk and bread',['Milk and juice','Bread and eggs','Apples and bread']],['Where is the milk?','Next to the juice',['Next to the bread','Under the table','In the car']]]},
 {titel:'A new friend',s:['What ^is %your #name?','%My #name ^is @Kim.','How ~old ^are %you?','Where ^do %you ^live?','%I ^live in @Aarhus.','^Do %you ^like #cats?'],
  da:['Hvad hedder du?','Jeg hedder Kim.','Hvor gammel er du?','Hvor bor du?','Jeg bor i Aarhus.','Kan du lide katte?'],
  q:[["What is the new friend's name?",'Kim',['Kat','Sam','Mia']],['Where does Kim live?','In Aarhus',['In London','In Odense','In Aalborg']],['Which animal is in the last question?','Cats',['Dogs','Horses','Rabbits']]]}],
[{titel:'Hello!',s:['“Hello!” ^says @Lucy.','“Hi! %My #name ^is @Omar,” ^says the #boy.','“^Do %you ^want to ^play?” ^asks @Lucy.','“Yes, please!” ^says @Omar.','%They ^play with a #ball.','%They ^are #friends now.'],
  da:['»Hej!« siger Lucy.','»Hej! Jeg hedder Omar,« siger drengen.','»Vil du lege?« spørger Lucy.','»Ja tak!« siger Omar.','De leger med en bold.','Nu er de venner.'],
  q:[["What is the boy's name?",'Omar',['Lucy','Tom','Ben']],['Who asks: Do you want to play?','Lucy',['Omar','Tom','Mum']],['What do they play with?','A ball',['A doll','A kite','A car']]]},
 {titel:'The lost teddy',s:['“Where ^is %my #teddy?” ^asks @Ella.','“^Is %it in %your #bed?” ^asks %her #mum.','“No, %it ^is not in %my #bed,” ^says @Ella.','“^Look under the #table!” ^says %her #dad.','@Ella ^finds the #teddy.','%She ^is ~happy.'],
  da:['»Hvor er min bamse?« spørger Ella.','»Er den i din seng?« spørger hendes mor.','»Nej, den er ikke i min seng,« siger Ella.','»Kig under bordet!« siger hendes far.','Ella finder bamsen.','Hun er glad.'],
  q:[['What does Ella look for?','Her teddy',['Her bag','Her dog','Her shoes']],['Who says: Look under the table!','Her dad',['Her mum','Ella','Her sister']],['How does Ella feel at the end?','Happy',['Sad','Angry','Tired']]]}],
[{titel:'Summer and winter',s:['%It ^is ~cold in #winter.','%I ^wear a #hat and a #scarf.','The #snow ^is ~white.','In #summer %it ^is ~hot.','%We ^swim in the #sea.','%I ^like #summer, but %my #brother ^likes #winter.'],
  da:['Det er koldt om vinteren.','Jeg har hue og halstørklæde på.','Sneen er hvid.','Om sommeren er det varmt.','Vi bader i havet.','Jeg kan lide sommer, men min bror kan lide vinter.'],
  q:[['What do I wear in winter?','A hat and a scarf',['A hat and a coat','A scarf and boots','A T-shirt']],['What do they do in summer?','They swim in the sea',['They play in the snow','They go to school','They ride bikes']],['Who likes winter?','My brother',['I','My sister','My mum']]]},
 {titel:'My room',s:['%My #bed ^is next to the #window.','%My #books ^are on the #shelf.','The #cat ^sleeps under the #bed.','%My #bag ^is behind the #door.','%I ^have a ~blue #lamp and a ~green #rug.','%I ^love %my #room.'],
  da:['Min seng står ved siden af vinduet.','Mine bøger står på hylden.','Katten sover under sengen.','Min taske står bag døren.','Jeg har en blå lampe og et grønt tæppe.','Jeg elsker mit værelse.'],
  q:[['Where are the books?','On the shelf',['Under the bed','Behind the door','Next to the window']],['Where does the cat sleep?','Under the bed',['On the shelf','On the bed','Behind the door']],['What colour is the lamp?','Blue',['Green','Red','Yellow']]]}],
];
/* Avanceret: længere tekster på modersmålsniveau */
const TA=[
[{titel:'The Big Move',s:['@Olivia and %her #family ^moved to @Brighton in @March.','%Their ~new #house ^has a ~red #door and a ~tiny #garden.','@Olivia ^shares a #bedroom with %her ~little #brother, @Leo.','@Leo ^snores +loudly every #night.','On @Monday, @Olivia ^starts at a ~new #school.','%She ^feels ~nervous, but %she ^is +also ~excited.'],
  q:[['When did the family move?','In March',['In May','On Monday','Last night']],['Why might Olivia feel nervous?','She is starting at a new school',['Her brother snores','The garden is tiny','The door is red']],['Which word tells you that Leo makes a lot of noise?','loudly',['tiny','nervous','little']]]},
 {titel:"Grandma's Visit",s:['@Grandma ^arrives on @Saturday with a ~huge #suitcase.','%She ^brings ~homemade #biscuits for %us.','@Leo ^gobbles %his #biscuit +quickly.','@Grandma ^tells ~funny #stories about @Mum.','In the #evening, %we ^play #cards +together.','@Olivia ^wins every #game!'],
  q:[['What day does Grandma arrive?','Saturday',['Sunday','Monday','Friday']],['What does "gobbles" tell you about how Leo eats?','He eats fast',['He eats slowly','He does not eat','He shares his biscuit']],['Who is the best at cards?','Olivia',['Leo','Grandma','Mum']]]}],
[{titel:'The School Library',s:['@Pinewood @School ^has a ~new #library.','The #shelves ^are ~full of #books, #magazines and #comics.','@Mrs @Patel ^is the #librarian.','%She ^reads a #story to the #class every @Friday.','+Today the #children ^hear a #tale about a ~brave #knight.','@Noah ^borrows an #atlas and a #dictionary.'],
  q:[['Who is the librarian?','Mrs Patel',['Noah','Mr Pinewood','The knight']],['When does Mrs Patel read to the class?','Every Friday',['Every Monday','Only today','Every morning']],['Which book would Noah use to find a map?','The atlas',['The dictionary','The comic','The magazine']]]},
 {titel:'Science Day',s:['On @Tuesday, the #school ^holds a #science #fair.','A #team of #pupils ^builds a #volcano.','The #volcano ^erupts with ~pink #foam.','@Ella ^shows a #colony of #ants in a ~clear #box.','The #judges ^give @Ella the ~first #prize.','The ~proud #teachers ^clap and ^cheer.'],
  q:[['What does the team build?','A volcano',['A rocket','An ant farm','A robot']],['What comes out of the volcano?','Pink foam',['Red lava','Blue water','Green smoke']],['Who wins first prize?','Ella',['The team','The judges','Noah']]]}],
[{titel:'Feeding Time',s:['The #zookeeper ^carries two #boxes of #berries.','Three ~hungry #foxes ^wait by the #fence.','The #geese ^honk at the #children.','A #herd of #deer ^grazes in the #field.','The #mice ^hide under the #leaves.','Two ~shy #wolves ^watch from the #bushes.'],
  q:[['What does the zookeeper carry?','Two boxes of berries',['Three foxes','A bag of leaves','Two buckets of fish']],['Which animals honk?','The geese',['The foxes','The deer','The wolves']],['Where do the mice hide?','Under the leaves',['By the fence','In the field','In the bushes']]]},
 {titel:'The Pond',s:['A #family of #ducks ^lives on the #pond.','The #ducklings ^paddle behind %their #mother.','@Ben ^counts five #fish and two #frogs.','A #swarm of #flies ^buzzes over the #water.','The #ducks ^dive for #snails.','A #flock of #sheep ^drinks at the #edge of the #pond.'],
  q:[['How many frogs does Ben count?','Two',['Five','Three','One']],['What do the ducks dive for?','Snails',['Fish','Flies','Bread']],['Who swims behind the mother duck?','The ducklings',['The frogs','The sheep','Ben']]]}],
[{titel:'The Fair',s:['Every @June, %our #school ^holds a ~huge #fair.','@Grace ^bakes ~sticky ~brown #brownies.',"%Her #brownies ^are ~softer than @Max's #cookies.",'@Max ^makes the ~biggest #cupcakes in the #class.','The ~tastiest #treat ^is a ~warm #pie.','By the #end, every #plate ^is ~empty.'],
  q:[['When is the fair?','Every June',['Every July','Every Friday','Next week']],['Whose cookies are less soft than the brownies?',"Max's",["Grace's","The teacher's","Mum's"]],['What is the tastiest treat?','A warm pie',['A brownie','A cupcake','A cookie']]]},
 {titel:"Grandpa's Garden",s:['@Grandpa ^grows ~juicy #tomatoes and ~crunchy #carrots.','%His #pumpkins ^are ~bigger than #footballs.','The ~tallest #sunflower ^reaches the #roof.','%We ^pick ~ripe #strawberries in the ~warm #sunshine.','The ~sweetest #berries ^go into a ~delicious #jam.','@Grandpa ^says that %his #garden ^is the ~best in @England.'],
  q:[['What is bigger than a football?','A pumpkin',['A tomato','A strawberry','A carrot']],['How tall is the tallest sunflower?','It reaches the roof',['It reaches the fence','It is as tall as Grandpa','It is very small']],['What happens to the sweetest berries?','They go into jam',['They go into a pie','Grandpa sells them','The birds eat them']]]}],
[{titel:'The Big Match',s:['Every @Saturday, @Jack ^plays #netball with %his #team.','The #coach ^watches +closely from the #side.','@Jack ^catches the #ball and ^passes %it +quickly.','%His #sister ^cheers +loudly in the #crowd.','The #players ^are ~tired, but %they ^keep ^going.','In the ~last #minute, %our #team ^wins by one #goal!'],
  q:[['What sport does Jack play?','Netball',['Football','Tennis','Hockey']],['Who cheers loudly?',"Jack's sister",['The coach','Jack','The players']],['When does the team score the winning goal?','In the last minute',['In the first minute','At half time','Before the match']]]},
 {titel:'Swimming Lessons',s:['@Amira ^has #lessons at the #pool on @Wednesdays.','%She ^practises %her #backstroke +carefully.','The #teacher ^blows a #whistle, and the #children ^dive into the #water.','@Amira ^splashes %her #friend by #mistake.','The #girls ^giggle +happily.','Next #week, %she ^tries the ~deep #end.'],
  q:[["When are Amira's lessons?",'On Wednesdays',['On Saturdays','On Mondays','Every day']],['What happens when the teacher blows the whistle?','The children dive in',['The lesson ends','Amira splashes her friend','The girls go home']],['Did Amira splash her friend on purpose?','No, it was a mistake',['Yes, she wanted to','Yes, it was a game','No, the teacher did it']]]}],
[{titel:'The Runaway Kite',s:['Last @Sunday, @Ruby and @Dev ^flew a #kite on the #hill.','A ~strong #wind ^grabbed the #kite and ^carried %it +away.','The #children ^ran after %it, but %they ^tripped over a #log.','@Dev ^cried, so @Ruby ^hugged %him.','+Later, a ~kind #farmer ^brought the #kite +back.','%It ^was in %his #barn!'],
  q:[['Where did they fly the kite?','On the hill',['On the beach','In the park','In the barn']],['Why did Ruby hug Dev?','Because he was crying',['Because he found the kite','Because it was cold','Because he won']],['Who brought the kite back?','A kind farmer',['Ruby','Their dad','The wind']]]},
 {titel:'The Museum Trip',s:['On @Friday, @Class @Four ^visited the @Science @Museum.','%We ^saw a ~huge #rocket and a ~real #spacesuit.','%Our #guide ^taught %us about the #planets.','@Zara ^bought a #postcard in the #shop.','+Then %we ^ate %our #lunch on the #steps.','%I ^slept on the #bus.'],
  q:[['Which museum did Class Four visit?','The Science Museum',['The Art Museum','The Toy Museum','The Zoo']],['What did the guide teach them about?','The planets',['Dinosaurs','Rockets','Postcards']],['Where did they eat lunch?','On the steps',['On the bus','In the shop','In the rocket']]]}],
[{titel:'The Treehouse',s:['@Finn and %his #cousin @Isla ^built a #treehouse.','%They ^painted %it ~green.','@Isla ^gave @Finn a ~long #ladder.','@Finn ^thanked %her with a ~big #hug.','The #treehouse ^is %theirs +now.',"@Isla's #dog ^waits for %them +below."],
  q:[['Who is Isla?',"Finn's cousin",["Finn's sister","Finn's dog","Finn's teacher"]],['What colour is the treehouse?','Green',['Brown','Red','Blue']],['Who waits below?',"Isla's dog",["Finn's mum",'Isla','The ladder']]]},
 {titel:'Lost and Found',s:['@Sam ^lost %his #hat at the #park.','%He ^asked %his #sister to ^help %him.','%She ^found %it under a #bench.','The #hat ^was ~wet and ~muddy.','@Sam ^washed %it, and +now %it ^is ~clean.','%Their #mum ^was ~proud of %them.'],
  q:[['Where did Sam lose his hat?','At the park',['At school','At the beach','At home']],['Who found the hat?',"Sam's sister",['Sam','Their mum','A dog']],['Why was Mum proud?','They solved the problem together',['Sam lost his hat','The hat was muddy','The park was clean']]]}],
[{titel:'The Escape Room',s:['@Leila and %her #friends ^entered a ~dark #room.','How ^would %they ^get out?','^Look at the #clock on the #wall!','^Is there a #key under the #rug?','What a ~clever #idea that ^was!','^Open the #door +quickly!'],
  q:[['Where were Leila and her friends?','In a dark room',['In a library','In a garden','On a bus']],['Where might the key be?','Under the rug',['On the clock','Behind the door','In a box']],['Which sentence is a command?','Open the door quickly!',['How would they get out?','What a clever idea that was!','Leila and her friends entered a dark room.']]]},
 {titel:'The Talent Show',s:['Who ^will ^win the #show this #year?','@Kai ^juggles five ~orange #balls.','How ~amazing %his #drumming ^is!','^Clap %your #hands for @Kai!','^Can %you ^hear the #music?','The #audience ^cheers +wildly.'],
  q:[['How many balls does Kai juggle?','Five',['Four','Three','Six']],['What colour are the balls?','Orange',['Red','Yellow','Green']],['How does the audience cheer?','Wildly',['Quietly','Sadly','Slowly']]]}],
[{titel:"The Dragon's Egg",s:['“%I ^found an #egg in the #cave!” ^shouted @Theo.','“%It ^is +very ~warm,” ^whispered @Ava.','+Suddenly, the #egg ^began to ^crack.','“What ^is %it?” ^asked @Theo +nervously.','A ~tiny ~purple #dragon ^climbed from the #shell.','“%It ^likes %us!” ^giggled @Ava.'],
  q:[['Where did Theo find the egg?','In a cave',['In a nest','On the beach','Under a tree']],['What came out of the egg?','A tiny purple dragon',['A baby bird','A green lizard','A big dinosaur']],['How did Theo feel when he asked what it was?','Nervous',['Bored','Angry','Sleepy']]]},
 {titel:'The Robot Helper',s:['@Professor @Bloom ^built a #robot called @Bolt.','“~Good #morning,” ^beeped @Bolt.','“Please ^tidy the #kitchen,” ^said the #professor.','@Bolt ^washed the #plates and ^swept the #floor.','“%You ^are a ~brilliant #helper!” ^cried the #professor.','@Bolt ^bowed +proudly.'],
  q:[["What is the robot's name?",'Bolt',['Bloom','Beep','Professor']],['What did the professor ask Bolt to tidy?','The kitchen',['The garden','The bedroom','The car']],['How did Bolt bow?','Proudly',['Sadly','Quickly','Angrily']]]}],
[{titel:'The Storm',s:['The #sky ^turned ~grey, and the #wind ^howled.','@Ivy ^closed the #windows because the #rain ^was ~heavy.','%She ^wanted to ^play +outside, but %it ^was +too ~wet.','#Thunder ^rumbled, so the #dog ^hid under the #bed.','After the #storm, a ~bright #rainbow ^appeared.','@Ivy and %her #dad ^jumped in the ~muddy #puddles.'],
  q:[['Why did Ivy close the windows?','Because the rain was heavy',['Because it was cold','Because the dog was scared','Because of the rainbow']],['Where did the dog hide?','Under the bed',['In the garden','Behind the door','In the puddles']],['What appeared after the storm?','A rainbow',['The sun','Snow','A dog']]]},
 {titel:'Camping',s:['In @August, %we ^camped beside a ~quiet #lake.','%We ^pitched %our #tent between two ~tall #trees.','@Dad ^cooked #sausages over the #fire, and %we ^toasted #marshmallows.','An #owl ^hooted +softly in the #dark.','%I ^was ~scared, but %my #sister ^held %my #hand.','In the #morning, %we ^swam +happily in the ~chilly #water.'],
  q:[['When did they go camping?','In August',['In June','In winter','At Christmas']],['Where was the tent?','Between two tall trees',['Beside the fire','In a field','Next to the car']],['Who held my hand?','My sister',['Dad','The owl','Mum']]]}],
];
/* ---------- Skriv selv ---------- */
const SKB=[
 {p:'Skriv på engelsk om din familie. Start fx med: My name is … I have …',c:['Jeg har skrevet mindst tre sætninger.','Hver sætning starter med stort bogstav og slutter med punktum.','Jeg har skrevet I med stort bogstav.']},
 {p:'Skriv på engelsk om tingene i din skoletaske. Brug a og an, fx I have a pencil and an eraser.',c:['Jeg har brugt a eller an foran mine navneord.','Hver sætning slutter med punktum.']},
 {p:'Skriv på engelsk om dyrene på en bondegård eller i zoo, fx I see two cows.',c:['Jeg har skrevet mindst to dyr i flertal med -s.','Jeg har brugt is eller are.']},
 {p:'Skriv på engelsk om en fest. Hvordan ser maden ud? Brug farver og ord som big og small.',c:['Jeg har brugt mindst tre tillægsord, fx red, big eller yummy.','Hver sætning slutter med punktum.']},
 {p:'Skriv på engelsk om en sport, du kan lide, fx I play … My friend plays …',c:['Jeg har skrevet en sætning med he eller she, og udsagnsordet ender på -s.','Hver sætning starter med stort bogstav.']},
 {p:'Skriv på engelsk om noget, du lavede i går. Start med: Yesterday I …',c:['Jeg har brugt was eller were.','Jeg har mindst ét udsagnsord, der ender på -ed.']},
 {p:'Skriv på engelsk om din ven eller dit kæledyr.',c:['Jeg har brugt he, she eller it i stedet for navnet.','Jeg har brugt my, his eller her.']},
 {p:'Skriv tre spørgsmål på engelsk til en ny ven, fx What is your name?',c:['Hvert spørgsmål slutter med spørgsmålstegn.','Jeg har brugt mindst to forskellige spørgeord.']},
 {p:'Skriv en lille samtale på engelsk mellem to børn.',c:['Det, de siger, står mellem “ og ”.','Jeg har brugt says eller asks.']},
 {p:'Skriv på engelsk om dit værelse. Hvor står tingene?',c:['Jeg har brugt in, on, under eller next to.','Jeg har brugt and eller but.']},
];
const SKA=[
 {p:'Write about your family. Who is in it, and what are they like?',c:['Every sentence starts with a capital letter and ends with a full stop.','I always write I as a capital letter.','I have used at least one name with a capital letter.']},
 {p:'Write about a special day at your school.',c:['I have used a, an and the correctly.','I have used at least one proper noun and one collective noun.']},
 {p:'Write a report about an animal you like.',c:['I have used at least three plural nouns.','I have checked plurals ending in -es, -ies or -ves.']},
 {p:'Describe the best meal you have ever eaten.',c:['I have used at least five adjectives.','I have compared two things using -er or -est.']},
 {p:'Write a match report about a game you played or watched.',c:['My verbs agree with the subject, e.g. she plays, they play.','I have used at least two adverbs that tell how.']},
 {p:'Write a recount of a trip. Use the past tense.',c:['All my verbs are in the past tense.','I have used at least three irregular past tense verbs, e.g. went, saw, ate.']},
 {p:'Write a story about two friends who lose something and find it again.',c:['I have used pronouns so that I do not repeat the names.',"I have used an apostrophe to show who owns something, e.g. Sam's hat."]},
 {p:'Write some rules for a club. Then write three questions for new members.',c:['I have written commands and questions.','My questions end with a question mark.']},
 {p:'Write a short story with a conversation between two characters.',c:['The spoken words are inside speech marks.','I have used interesting said-words, e.g. whispered or shouted.',"I have used at least two contractions, e.g. don't or I'm."]},
 {p:'Write about a storm or an adventure outdoors. Join your ideas with and, but, so and because.',c:['I have used at least three different conjunctions.','I have proofread my text for spelling and punctuation.']},
];
const G=TF.ELIB({TB,TA,SKB,SKA});
const {MK,parse,join,prep,ALLB,ALLA,TS,AL,SS,TXS,HARQ,HASC,NAVN,navne,reading,startsT,FAM,SCHOOL,ANIM,FOOD,SPORT,BEACH,PETS,SHOP,WEATHER,ROOM,DBL,regPast,VB,KNOWN,sForm,toBase,BOYS,GIRLS,NAMES,DAYS,MONTHS,PLACES,REAL,engMis,SPELLA,capOf,fStav,fCap,fArt,PLERR,fPlur,AGR,fAgree,PASTERR,fPast,PRERR,fPron,ADJERR,fAdj,fMix,FEJLHJ,retFejl,KB,KA,er,UMRK,ADVL,NUMW,brugbar,tryk,trykReplik,KLB,KLA,klasse,COLLN,nounType,GB,GA,whyCap,CAPF,capPick,retTegn,SAET,STB,STA,sentType,slutTegn,helA,AN1,A1,ADJA,AN3,aAn,PL1,PL2,PL3,plWrong,plural,pluralPick,COLL,collective,THC1,THC2,TH3,thereIs,BE3,BEC,amIsAre,HAVC,haveHas,AGR3,agree3,SIMPLE,verbS,ACTE,act,past,pastMatch,pastSpell,tense,verbTime,COMPS,PAIRS,ERF,SUP,art,comp,compPick,ADJP,ADJP3,adjPick,ADVS,advForm,advPick,PRN,pron,POSS3,THINGS,poss,OWN1,OWNP,OWNI,apos,homo,CONTR,contrWrong,contr,contrPick,QW,qWord,QM,QM3,ALT,qMake,qForm,LINES,speech,saidWord,whoSays,boble,conj,JOIN,joinS,prepPos,prepTime,LISTE,komma,kommaMC,ordG,stavG,GRP,oddOne,OPPS,oppB,gaadeB,riddleA,SYN,synonym,wordParts,CMP,compound,SPA,spellA,oversaet,laes,hulOrd,DET,raekke,skriv}=G;
const {PB,PA,side,NT,BO,T,D,U,skB,skA}=TF.eHaefte('e3',skriv);
const E=OLD;
const W1=ordG('fam',FAM),W2=ordG('school',SCHOOL),W3=ordG('anim',ANIM),W4=ordG('food',FOOD),W5=ordG('sport',SPORT),W6=ordG('beach',BEACH),W7=ordG('pets',PETS),W8=ordG('shop',SHOP),W9=ordG('weather',WEATHER),W10=ordG('room',ROOM);
const S1=stavG('fam',FAM),S2=stavG('school',SCHOOL),S3=stavG('anim',ANIM),S4=stavG('food',FOOD),S6=stavG('beach',BEACH),S7=stavG('pets',PETS),S8=stavG('shop',SHOP),S9=stavG('weather',WEATHER),S10=stavG('room',ROOM);
/* Del 1: Sætninger og store bogstaver */
side(0,1,'e3_rd','Text 1: My family','Text 1: The Big Move','elaes',[[laes(T(0,0)),1,2,3],[oversaet(T(0,0)),1,2,4],[tryk('e',T(0,0)),1,2,3],[whyCap(T(0,0)),1,2,3]],[[laes(T(0,0)),3],[tryk('e',T(0,0)),3],[whyCap(T(0,0)),4],[retTegn(T(0,0)),3]]);
side(0,2,'e3_be','I am, you are, he is','Capital letters','esaet',[[amIsAre,1,2,5],BO(E.e_be,1,2,4),[retTegn(D(0)),1,1,3],[W1,1,2,4]],[[retTegn(D(0)),4],[whyCap(D(0)),4],[capPick,4],[tryk('e',D(0)),3]]);
side(0,3,'e3_fa','My family','Complete sentences','eord',[[W1,1,2,5],[S1,1,2,4],[amIsAre,1,2,4],[oversaet(D(0)),2,2,3]],[[raekke(D(0)),4],[helA,4],[slutTegn(U(0)),4],[amIsAre,3]]);
side(0,4,null,'Text 2: Our dog',"Text 2: Grandma's Visit",'elaes',[[laes(T(0,1)),1,2,3],[oversaet(T(0,1)),1,2,4],[tryk('n',T(0,1)),1,2,3],[hulOrd(T(0,1)),1,2,3]],[[laes(T(0,1)),3],[tryk('n',T(0,1)),3],[hulOrd(T(0,1)),4],[raekke(T(0,1)),3]]);
side(0,5,'e3_hh','have and has','Proper nouns and the word I','esaet',[[haveHas,1,2,5],BO(E.e_hh,1,2,4),[capPick,1,2,4]],[[capPick,4],[tryk('e',D(0)),3],[nounType(D(0)),4],[whyCap(D(0)),3]]);
side(0,6,null,'Fix the mistakes','Proofread','esaet',[[retTegn(D(0)),1,2,3],[retFejl('cap',fCap,D(0)),1,2,3],[amIsAre,2,2,4],[haveHas,1,2,4]],[[retFejl('cap',fCap,D(0)),3],[retFejl('stav',fStav,D(0)),3],[retTegn(U(0)),3],[amIsAre,4]]);
side(0,7,null,'Have fun: Who is who?','Have fun: Riddles','eord',[[gaadeB,1,2,4],[oddOne,1,2,4],[W1,2,2,4],[raekke(D(0)),1,2,3]],[[riddleA,4],[compound,4],[raekke(U(0)),4]]);
side(0,8,null,'Write: My family','Write now: My family','esaet',[skB(0),[amIsAre,1,2,4],[capPick,1,2,4],[haveHas,1,2,4],[retTegn(U(0)),1,2,3]],[skA(0),[retTegn(U(0)),3],[capPick,4],[helA,4],[raekke(U(0)),3]]);
/* Del 2: Navneord */
side(1,1,null,'Text 1: My classroom','Text 1: The School Library','elaes',[[laes(T(1,0)),1,2,3],[oversaet(T(1,0)),1,2,4],[tryk('n',T(1,0)),1,2,3],[aAn,1,1,4]],[[laes(T(1,0)),3],[tryk('n',T(1,0)),3],[nounType(T(1,0)),4],[aAn,3]]);
side(1,2,null,'a or an','Common and proper nouns','esaet',[[aAn,1,2,6],BO(E.e_aa,1,1,4),[W2,1,2,4]],[[tryk('f',D(1)),3],[nounType(D(1)),4],[tryk('e',D(1)),3],[capPick,3]]);
side(1,3,null,'School things','Collective nouns','eord',[[W2,1,2,5],[S2,1,2,4],[aAn,2,2,4]],[[collective,5],[nounType(U(1)),4],[tryk('n',D(1)),3]]);
side(1,4,null,'Text 2: Lunchtime','Text 2: Science Day','elaes',[[laes(T(1,1)),1,2,3],[oversaet(T(1,1)),1,2,4],[tryk('n',T(1,1)),1,2,3],[hulOrd(T(1,1)),1,2,3]],[[laes(T(1,1)),3],[tryk('n',T(1,1)),3],[nounType(T(1,1)),3],[hulOrd(T(1,1)),4]]);
side(1,5,null,'Find the nouns','a, an and word classes','esaet',[[tryk('n',D(1)),1,2,4],[klasse(D(1)),1,2,4],[aAn,1,2,4]],[[aAn,5],[klasse(D(1)),4],[tryk('n',U(1)),3]]);
side(1,6,null,'Fix the mistakes','Proofread','esaet',[[retFejl('art',fArt,D(1)),1,2,3],[retFejl('cap',fCap,D(1)),1,2,3],[aAn,2,2,4]],[[retFejl('art',fArt,U(1)),3],[retFejl('stav',fStav,D(1)),3],[retFejl('cap',fCap,D(1)),3],[collective,3]]);
side(1,7,null,'Have fun: Odd one out','Have fun: Word puzzles','eord',[[oddOne,1,2,5],[gaadeB,1,2,4],[S2,2,2,4]],[[compound,4],[riddleA,4],[collective,4]]);
side(1,8,null,'Write: My school bag','Write now: A special school day','esaet',[skB(1),[aAn,1,2,4],[W2,1,2,4],[tryk('n',U(1)),1,2,3]],[skA(1),[nounType(U(1)),4],[aAn,4],[collective,4]]);
/* Del 3: Flertal og samlenavne */
side(2,1,null,'Text 1: On the farm','Text 1: Feeding Time','elaes',[[laes(T(2,0)),1,2,3],[oversaet(T(2,0)),1,2,4],[tryk('n',T(2,0)),1,2,3],[plural,1,1,4]],[[laes(T(2,0)),3],[tryk('n',T(2,0)),3],[plural,4],[nounType(T(2,0)),3]]);
side(2,2,'e3_pl','More than one','Plurals: -s, -es and -ies','esaet',[[plural,1,2,6],BO(E.e_fl,1,2,4),[W3,1,2,4]],[[plural,6],[pluralPick,4],[tryk('n',D(2)),3]]);
side(2,3,null,'Animals','Tricky plurals','eord',[[W3,1,2,5],[S3,1,2,4],[plural,1,2,4]],[[pluralPick,5],[plural,4],[collective,4]]);
side(2,4,null,'Text 2: At the zoo','Text 2: The Pond','elaes',[[laes(T(2,1)),1,2,3],[oversaet(T(2,1)),1,2,4],[tryk('t',T(2,1)),1,2,3],[hulOrd(T(2,1)),1,2,3]],[[laes(T(2,1)),3],[tryk('n',T(2,1)),3],[collective,4],[hulOrd(T(2,1)),4]]);
side(2,5,'e3_te','is or are','There is and there are','esaet',[[amIsAre,1,2,4],[plural,1,2,4],[thereIs,1,2,4]],[[agree3,5],[thereIs,4],[plural,4]]);
side(2,6,null,'Fix the mistakes','Proofread','esaet',[[retFejl('plur',fPlur,D(2)),1,2,3],[plural,2,2,4],[amIsAre,1,2,4]],[[retFejl('plur',fPlur,D(2)),3],[retFejl('stav',fStav,D(2)),3],[retFejl('agree',fAgree,D(2)),3]]);
side(2,7,null,'Have fun: Animal riddles','Have fun: Animal groups','eord',[[gaadeB,1,2,5],[oddOne,1,2,4],[plural,1,2,4]],[[collective,5],[riddleA,4],[pluralPick,3]]);
side(2,8,null,'Write: Farm animals','Write now: An animal report','esaet',[skB(2),[plural,1,2,4],[thereIs,1,2,4],[S3,1,2,4]],[skA(2),[plural,4],[collective,4],[thereIs,4]]);
/* Del 4: Tillægsord og sammenligning */
side(3,1,null,'Text 1: The picnic','Text 1: The Fair','elaes',[[laes(T(3,0)),1,2,3],[oversaet(T(3,0)),1,2,4],[tryk('t',T(3,0)),1,2,3],[W4,1,2,3]],[[laes(T(3,0)),3],[tryk('t',T(3,0)),3],[comp,4],[klasse(T(3,0)),3]]);
side(3,2,null,'Describing words','Adjectives','esaet',[[tryk('t',D(3)),1,2,4],[adjPick,1,2,5],[W4,1,2,4]],[[tryk('t',D(3)),4],[adjPick,4],[klasse(D(3)),4]]);
side(3,3,null,'Food','Comparing with -er and -est','eord',[[W4,1,2,5],[S4,1,2,4],[oppB,1,2,4]],[[comp,6],[compPick,4],[adjPick,3]]);
side(3,4,null,'Text 2: The party',"Text 2: Grandpa's Garden",'elaes',[[laes(T(3,1)),1,2,3],[oversaet(T(3,1)),1,2,4],[tryk('t',T(3,1)),1,2,3],[hulOrd(T(3,1)),1,2,3]],[[laes(T(3,1)),3],[tryk('t',T(3,1)),3],[comp,4],[hulOrd(T(3,1)),4]]);
side(3,5,null,'Bigger and biggest','Good, better, best','esaet',[[comp,1,2,6],[oppB,1,2,4],[adjPick,1,2,4]],[[compPick,5],[comp,4],[synonym,4]]);
side(3,6,null,'Fix the mistakes','Proofread','esaet',[[retFejl('stav',fStav,D(3)),1,2,3],[comp,2,2,4],[retFejl('art',fArt,D(3)),1,2,3]],[[retFejl('adj',fAdj,D(3)),3],[retFejl('stav',fStav,D(3)),3],[compPick,4]]);
side(3,7,null,'Have fun: Opposites','Have fun: Synonyms','eord',[[oppB,1,2,5],[gaadeB,1,2,4],[oddOne,1,2,4]],[[synonym,5],[riddleA,4],[adjPick,4]]);
side(3,8,null,'Write: A party','Write now: The best meal','esaet',[skB(3),[adjPick,1,2,4],[comp,1,2,4],[tryk('t',U(3)),1,2,3]],[skA(3),[comp,4],[synonym,4],[tryk('t',U(3)),3]]);
/* Del 5: Verber i nutid og adverbier */
side(4,1,null,'Text 1: Football','Text 1: The Big Match','elaes',[[laes(T(4,0)),1,2,3],[oversaet(T(4,0)),1,2,4],[tryk('u',T(4,0)),1,2,3],[verbS,1,1,4]],[[laes(T(4,0)),3],[tryk('u',T(4,0)),3],[tryk('a',T(4,0)),3],[verbS,4]]);
side(4,2,null,'Action words','Verbs','esaet',[[tryk('u',D(4)),1,2,4],[act,1,2,5],[klasse(D(4)),1,2,4]],[[tryk('u',D(4)),4],[klasse(D(4)),4],[agree3,4]]);
side(4,3,'e3_pt','She plays, I play','Subject and verb agreement','esaet',[[verbS,1,2,6],BO(E.e_nu,1,2,4),[act,1,2,4]],[[verbS,5],[agree3,5],[retFejl('agree',fAgree,D(4)),3]]);
side(4,4,null,'Text 2: At the pool','Text 2: Swimming Lessons','elaes',[[laes(T(4,1)),1,2,3],[oversaet(T(4,1)),1,2,4],[tryk('u',T(4,1)),1,2,3],[hulOrd(T(4,1)),1,2,3]],[[laes(T(4,1)),3],[tryk('u',T(4,1)),3],[tryk('a',T(4,1)),3],[hulOrd(T(4,1)),4]]);
side(4,5,'e3_nt','Present tense','Adverbs: how?','esaet',[[verbS,2,2,4],[act,2,2,4],[amIsAre,1,2,4],BO(E.e_ca,1,2,4)],[[advForm,5],[tryk('a',D(4)),4],[advPick,4]]);
side(4,6,null,'Fix the mistakes','Proofread','esaet',[[retFejl('agree',fAgree,D(4)),1,2,3],[verbS,1,2,4],[retFejl('stav',fStav,D(4)),1,1,3]],[[retFejl('agree',fAgree,U(4)),3],[retFejl('stav',fStav,D(4)),3],[advForm,4]]);
side(4,7,null,'Have fun: What are they doing?','Have fun: Word building','eord',[[act,1,2,5],[W5,1,2,4],[oddOne,1,2,4]],[[wordParts,5],[advPick,4],[compound,3]]);
side(4,8,null,'Write: My sport','Write now: A match report','esaet',[skB(4),[verbS,1,2,4],[act,1,2,4],[tryk('u',U(4)),1,2,3]],[skA(4),[verbS,4],[advForm,4],[agree3,4]]);
/* Del 6: Datid */
side(5,1,'e3_r2','Text 1: Yesterday','Text 1: The Runaway Kite','elaes',[[laes(T(5,0)),1,2,3],[oversaet(T(5,0)),1,2,4],[tryk('u',T(5,0)),1,2,3],[past,1,1,4]],[[laes(T(5,0)),3],[tryk('u',T(5,0)),3],[past,4],[tense,3]]);
side(5,2,null,'was and were','Past tense: -ed','esaet',[[past,1,1,6],[tense,1,2,4],[W6,1,2,4]],[[pastSpell,5],[tense,4],[tryk('u',D(5)),3]]);
side(5,3,null,'Yesterday I played','Irregular verbs','esaet',[[past,2,2,6],[tense,1,2,4],[oversaet(D(5)),2,2,3]],[[past,6],[pastMatch,4],[tense,3]]);
side(5,4,null,'Text 2: At the beach','Text 2: The Museum Trip','elaes',[[laes(T(5,1)),1,2,3],[oversaet(T(5,1)),1,2,4],[tryk('u',T(5,1)),1,2,3],[hulOrd(T(5,1)),1,2,3]],[[laes(T(5,1)),3],[tryk('u',T(5,1)),3],[pastMatch,4],[hulOrd(T(5,1)),4]]);
side(5,5,'e3_ts','Translate','Past, present and future','esaet',[[oversaet(U(5)),1,2,5],[past,1,2,4],[tense,2,2,4]],[[tense,5],[verbTime,5],[past,4]]);
side(5,6,null,'Fix the mistakes','Proofread','esaet',[[retFejl('past',fPast,D(5)),1,2,3],[past,2,2,4],[retFejl('stav',fStav,D(5)),1,1,3]],[[retFejl('past',fPast,D(5)),4],[retFejl('stav',fStav,U(5)),3],[pastSpell,4]]);
side(5,7,null,'Have fun: Holiday words','Have fun: Verb match','eord',[[W6,1,2,5],[S6,1,2,4],[gaadeB,1,2,4]],[[pastMatch,5],[riddleA,4],[wordParts,4]]);
side(5,8,null,'Write: Yesterday','Write now: A trip','esaet',[skB(5),[past,1,2,4],[tense,1,2,4],[oversaet(U(5)),1,2,3]],[skA(5),[past,4],[pastMatch,4],[tense,4]]);
/* Del 7: Stedord og ejefald */
side(6,1,null,'Text 1: My cat','Text 1: The Treehouse','elaes',[[laes(T(6,0)),1,2,3],[oversaet(T(6,0)),1,2,4],[tryk('p',T(6,0)),1,2,3],[pron,1,1,4]],[[laes(T(6,0)),3],[tryk('p',T(6,0)),3],[pron,4],[apos,3]]);
side(6,2,'e3_pr','he, she, it, they','Subject and object pronouns','esaet',[[pron,1,2,6],[tryk('p',D(6)),1,2,3],[W7,1,2,4]],[[pron,6],[tryk('p',D(6)),4],[klasse(D(6)),4]]);
side(6,3,'e3_my','my, your, his, her','Possessive pronouns','esaet',[[poss,1,2,6],[pron,2,2,4],[W7,2,2,3]],[[poss,5],[pron,4],[apos,3]]);
side(6,4,null,'Text 2: My friends','Text 2: Lost and Found','elaes',[[laes(T(6,1)),1,2,3],[oversaet(T(6,1)),1,2,4],[tryk('p',T(6,1)),1,2,3],[hulOrd(T(6,1)),1,2,3]],[[laes(T(6,1)),3],[tryk('p',T(6,1)),3],[poss,4],[hulOrd(T(6,1)),4]]);
side(6,5,null,'Pets','Apostrophes for owning','eord',[[W7,1,2,5],[S7,1,2,4],[poss,1,2,4]],[[apos,6],[homo,4],[poss,4]]);
side(6,6,null,'Fix the mistakes','Proofread','esaet',[[retFejl('pron',fPron,D(6)),1,2,3],[pron,1,2,4],[poss,1,2,4]],[[retFejl('pron',fPron,D(6)),4],[retFejl('stav',fStav,D(6)),3],[apos,4]]);
side(6,7,null,'Have fun: Who is it?','Have fun: Words that sound the same','eord',[[gaadeB,1,2,4],[pron,1,2,4],[oddOne,1,2,4]],[[homo,6],[riddleA,4],[synonym,4]]);
side(6,8,null,'Write: My friend or my pet','Write now: Lost and found','esaet',[skB(6),[pron,1,2,4],[poss,1,2,4],[tryk('p',U(6)),1,2,3]],[skA(6),[pron,4],[apos,4],[homo,4]]);
/* Del 8: Spørgsmål og sætningstyper */
side(7,1,null,'Text 1: At the shop','Text 1: The Escape Room','elaes',[[laes(T(7,0)),1,2,3],[oversaet(T(7,0)),1,2,4],[slutTegn(T(7,0)),1,2,4],[qWord,1,1,4]],[[laes(T(7,0)),3],[sentType,4],[slutTegn(T(7,0)),4],[tryk('u',T(7,0)),3]]);
side(7,2,'e3_qw','Question words','Four kinds of sentences','esaet',[[qWord,1,2,6],BO(E.e_sp,1,2,4),[W8,1,2,4]],[[sentType,6],[slutTegn(D(7)),5],[retTegn(D(7)),3]]);
side(7,3,null,'Asking questions','Questions with do and does','esaet',[[qMake,1,2,5],[slutTegn(D(7)),1,2,4],[qWord,2,2,4]],[[qForm,6],[qMake,4],[slutTegn(U(7)),3]]);
side(7,4,null,'Text 2: A new friend','Text 2: The Talent Show','elaes',[[laes(T(7,1)),1,2,3],[oversaet(T(7,1)),1,2,4],[slutTegn(T(7,1)),1,2,4],[hulOrd(T(7,1)),1,2,3]],[[laes(T(7,1)),3],[sentType,4],[hulOrd(T(7,1)),4],[qForm,3]]);
side(7,5,null,'The shop','Questions and answers','eord',[[W8,1,2,5],[S8,1,2,4],[qWord,1,2,4]],[[qWord,4],[qMake,4],[conj,4]]);
side(7,6,null,'Fix the mistakes','Proofread','esaet',[[retTegn(D(7)),1,2,3],[retFejl('cap',fCap,D(7)),1,2,3],[slutTegn(U(7)),2,2,4]],[[retTegn(D(7)),3],[retFejl('stav',fStav,D(7)),3],[retFejl('agree',fAgree,D(7)),3],[qForm,3]]);
side(7,7,null,'Have fun: Quiz time','Have fun: Question challenge','eord',[[qWord,1,2,4],[gaadeB,1,2,4],[oddOne,1,2,4]],[[qForm,4],[riddleA,4],[sentType,4]]);
side(7,8,null,'Write: Questions for a new friend','Write now: Club rules and questions','esaet',[skB(7),[qWord,1,2,4],[qMake,1,2,4],[slutTegn(U(7)),1,2,4]],[skA(7),[sentType,4],[qForm,4],[qMake,4]]);
/* Del 9: Replikker og sammentrækninger */
side(8,1,null,'Text 1: Hello!',"Text 1: The Dragon's Egg",'elaes',[[laes(T(8,0)),1,2,3],[oversaet(T(8,0)),1,2,4],[trykReplik(T(8,0)),1,2,3],[whoSays(T(8,0)),1,2,4]],[[laes(T(8,0)),3],[trykReplik(T(8,0)),3],[saidWord,4],[whoSays(T(8,0)),3]]);
side(8,2,null,'Speech marks','Speech marks','esaet',[[speech,1,2,5],[trykReplik(D(8)),1,2,3],[whoSays(D(8)),1,2,4]],[[speech,6],[trykReplik(D(8)),3],[saidWord,4]]);
side(8,3,null,"I'm, don't, can't",'Contractions','esaet',[[contr,1,2,6],[speech,2,2,3],[whoSays(U(8)),1,2,4]],[[contr,6],[contrPick,4],[homo,3]]);
side(8,4,null,'Text 2: The lost teddy','Text 2: The Robot Helper','elaes',[[laes(T(8,1)),1,2,3],[oversaet(T(8,1)),1,2,4],[trykReplik(T(8,1)),1,2,3],[whoSays(T(8,1)),1,2,4]],[[laes(T(8,1)),3],[trykReplik(T(8,1)),3],[whoSays(T(8,1)),3],[hulOrd(T(8,1)),4]]);
side(8,5,'e3_ca','I can','Said-words','esaet',[BO(E.e_ca,1,2,5),[contr,1,2,4],[speech,1,2,4]],[[saidWord,6],[speech,4],[contr,4]]);
side(8,6,null,'Fix the mistakes','Proofread','esaet',[[retFejl('stav',fStav,D(8)),1,2,3],[speech,1,2,4],[contr,2,2,4]],[[retFejl('pron',fPron,D(8)),3],[retFejl('stav',fStav,D(8)),3],[speech,4],[contrPick,3]]);
side(8,7,null,'Have fun: Who says it?','Have fun: Who said it?','eord',[[boble,1,2,5],[whoSays(U(8)),1,2,4],[contr,1,2,4]],[[saidWord,4],[riddleA,4],[homo,4]]);
side(8,8,null,'Write: A conversation','Write now: A story with talking','esaet',[skB(8),[speech,1,2,4],[contr,1,2,4],[trykReplik(U(8)),1,2,3]],[skA(8),[speech,4],[contr,4],[saidWord,4]]);
/* Del 10: Bindeord, forholdsord og den store repetition */
side(9,1,null,'Text 1: Summer and winter','Text 1: The Storm','elaes',[[laes(T(9,0)),1,2,3],[oversaet(T(9,0)),1,2,4],[conj,1,1,4],[W9,1,2,4]],[[laes(T(9,0)),3],[conj,4],[tryk('a',T(9,0)),3],[joinS,3]]);
side(9,2,null,'and, but, or','Conjunctions','esaet',[[conj,1,2,6],[W9,1,2,4],[S9,1,2,4]],[[conj,6],[joinS,5],[komma,3]]);
side(9,3,'e3_oi','on, in, under','Prepositions of time','esaet',[BO(E.e_pr,1,2,5),[prepPos(D(9)),1,2,5],[W10,1,2,4]],[[prepTime,6],[conj,4],[joinS,4]]);
side(9,4,null,'Text 2: My room','Text 2: Camping','elaes',[[laes(T(9,1)),1,2,3],[oversaet(T(9,1)),1,2,4],[prepPos(T(9,1)),1,2,4],[hulOrd(T(9,1)),1,2,3]],[[laes(T(9,1)),3],[prepTime,4],[tryk('a',T(9,1)),3],[hulOrd(T(9,1)),4]]);
side(9,5,null,'Lists with commas','Commas in lists','esaet',[[komma,1,2,5],[kommaMC,1,2,4],[conj,1,2,4]],[[komma,5],[kommaMC,4],[joinS,4]]);
side(9,6,'e3_sp','Fix the mistakes','Proofread','eord',[[retFejl('stav',fStav,U(9)),1,2,4],[retTegn(U(9)),1,2,3],[S10,1,2,4]],[[retFejl('mix',fMix,U(9)),4],[spellA,5],[retTegn(U(9)),3]]);
side(9,7,null,'Have fun: My room','Have fun: Spelling bee','eord',[[W10,1,2,5],[oddOne,1,2,4],[gaadeB,1,2,4]],[[spellA,5],[wordParts,4],[compound,4]]);
side(9,8,'e3_mx','Write and the big review','Write now and the big review','esaet',[skB(9),[amIsAre,1,2,3],[plural,1,2,3],[verbS,1,2,3],[past,1,2,3],[pron,1,2,3]],[skA(9),[agree3,3],[pastMatch,3],[apos,3],[homo,3],[conj,3]]);


TF.regHaefte(PB,PA,{sid:'eng',grade:3,old:'eg3',id:'eg3',prefix:'e3',title:'3. klasse',temaB:'Sentences and stories: ord, små sætninger og korte tekster',temaA:'Grammar and punctuation: ordklasser, tider, tegn og stavning på engelsk'});
TF.E3=TF.EH[3]={B:PB,A:PA,TB,TA,ALLB,ALLA,engMis,fejl:{fStav,fCap,fArt,fPlur,fAgree,fPast,fPron,fAdj}};
})();

TF.KL.klar[3]=true;
