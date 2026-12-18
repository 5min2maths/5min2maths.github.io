






const mockSeed=()=>Math.floor(Math.random()*46655)+1;


const MOCK_LV={
facile:{label:"Facile",A:1,B:(n)=>[1,2],vf:1,prob:false},
standard:{label:"Standard",A:1,B:(n)=>(n<=2?[1,2,3]:[2,3]),vf:2,prob:true},
exigeant:{label:"Exigeant",A:2,B:(n)=>(n<=2?[2,3,4]:[3,4]),vf:3,prob:true},
};






const richFRCat={};
function richOkFR(f,profile){
if(!profile||profile.system!=="FR")return true;
const g=profile.grade,cat=(richFRCat[g]=richFRCat[g]||new Set(Engine.catalog({system:"FR",grade:g,track:"college",minutes:5}).map((n)=>n.id)));
for(const sd of[1,2,3]){R.seed(sd);let x;try{x=f();}catch(e){return false;}if(!cat.has(x.id)||horsFRTexte(g,qTextAll(x)))return false;}
return true;
}


const richFn=(ch,kind,k)=>{const f=RICH[ch][kind==="raison"?"raison":"ex"][k];return typeof frRichEx==="function"?frRichEx(ch,kind,k,f):f;};
function richPlan(ch,ids,level){
const C=RICH[ch],items=[],mine=C.ids.filter((id)=>ids.includes(id));
const prof=typeof state!=="undefined"&&state&&state.profile;

const dA=({facile:[1,1,1,1],standard:[1,2,1,2],exigeant:[2,2,3,2]}[level]||[1,2,1,2]).map((d)=>Math.max(d,C.minA||1));

const lvOk={facile:(l)=>l<=2,standard:()=>true,exigeant:(l)=>l>=2}[level]||(()=>true);




const horsR=(x)=>!!(prof&&Engine.horsCO&&Engine.horsCO({profile:prof},x.id,x));
const probe=(arr,kind)=>arr.map((f0,k)=>{const f=richFn(ch,kind,k);if(!f)return null;R.seed(1);const x=f();return{k,id:x.id,lv:x.lv,kind,ok:ids.includes(x.id)&&richOkFR(f,prof)&&!horsR(x)};}).filter((x)=>x&&x.ok);
let ex=probe(C.ex,"ex");
if(ex.filter((x)=>lvOk(x.lv)).length>=Math.min(3,ex.length))ex=ex.filter((x)=>lvOk(x.lv));
R.seed(mockSeed());

const scOf=(x)=>{try{R.seed(1);return sceneKey(richFn(ch,"ex",x.k)());}catch(e){return null;}};
const shuf=shuffle(ex),fresh=shuf.filter((x)=>!sceneStale(typeof state!=="undefined"?state:null,scOf(x))),exB=[];
R.seed(mockSeed());
for(const x of fresh.concat(shuf.filter((y)=>!fresh.includes(y)))){const k=scOf(x);if(exB.length<3&&!(k&&exB.some((y)=>scOf(y)===k)))exB.push(x);}
exB.forEach((x,j)=>items.push({part:"B",ex:j,rich:ch,kind:"ex",k:x.k,id:x.id,d:3,seed:mockSeed()}));
const used=new Set(exB.map((x)=>x.id)),rest=ids.filter((id)=>!used.has(id)).concat(ids.filter((id)=>used.has(id)));
for(let j=exB.length,r=0;j<3&&r<rest.length;j++,r++)[2,3].forEach((d)=>items.push({part:"B",ex:j,id:rest[r],d,seed:mockSeed()}));


{const inB=new Set(items.map((x)=>x.id));R.seed(mockSeed());
const unc=shuffle(ids.filter((id)=>!inB.has(id))),oth=shuffle(ids.filter((id)=>inB.has(id)));
const pickA=unc.concat(oth).slice(0,Math.max(dA.length,Math.min(unc.length,6))).sort((a,b)=>ids.indexOf(a)-ids.indexOf(b));
items.unshift(...pickA.map((id,k)=>({part:"A",id,d:dA[k%dA.length],seed:mockSeed()})));}
const rs=shuffle(probe(C.raison,"raison")).slice(0,2);
rs.forEach((x)=>items.push({part:"C",rich:ch,kind:"raison",k:x.k,id:x.id,d:3,seed:mockSeed()}));
if(!rs.length)ids.slice(0,2).forEach((id)=>items.push({part:"C",id,d:2,seed:mockSeed(),vf:true}));
return items;
}
function mockPlan(ids,level="standard"){
const ch=typeof richChapter==="function"&&richChapter(ids);
if(ch)return richPlan(ch,ids,level);
const L=MOCK_LV[level]||MOCK_LV.standard,items=[],n=ids.length;



R.seed(mockSeed());const S=shuffle(ids.slice()),Bids=S.slice(0,4).sort((a,b)=>ids.indexOf(a)-ids.indexOf(b)),restA=S.slice(4);
const Aids=restA.concat(Bids).slice(0,Math.max(5,Math.min(restA.length,6))).sort((a,b)=>ids.indexOf(a)-ids.indexOf(b));

Aids.forEach((id)=>items.push({part:"A",id,d:L.A,seed:mockSeed()}));

Bids.forEach((id,ex)=>L.B(n).forEach((d)=>items.push({part:"B",ex,id,d:d===4&&typeof hasProb==="function"&&hasProb(id)?3:d,seed:mockSeed()})));

ids.slice(0,n>=3?2:1).forEach((id,k)=>items.push({part:"C",id:ids[(k+1)%n],d:L.vf,seed:mockSeed(),vf:true}));
const pid=L.prob&&ids.find((id)=>typeof hasProb==="function"&&hasProb(id));
if(pid)items.push({part:"C",id:pid,d:4,seed:mockSeed()});
return items;
}


function mockShow(v){
if(!isFinite(v))return null;
if(Math.abs(v*1e6-Math.round(v*1e6))<1e-6)return dec(+v.toFixed(6));
for(let d=2;d<=60;d++){const n=Math.round(v*d);if(Math.abs(n/ d-v)<1e-9)return frac(n,d);}
return null;
}

function mockVF(it,q){
const sp=q.spec||{};
if(sp.kind!=="value"||sp.round||mockShow(sp.value)===null||q.ctx==="erreur"||/Trouve l.erreur/.test(q.q||""))return null;
const v=sp.value,isTrue=it.seed%2===0;
let w=v;
if(!isTrue){
const t=(q.traps||[]).find((x)=>mockShow(x.v)!==null&&Math.abs(x.v-v)>1e-9);
if(t)w=t.v;
else{const k=(it.seed%3)+1;w=Number.isInteger(v)?v+(it.seed%4<2?k:-k):+(v+(it.seed%4<2?1:-1)*k*10**-Math.min(3,String(v).split(".")[1].length)).toFixed(6);}
if(w===v||mockShow(w)===null)w=v+2;
}
const who=["Léa","Noé","Lina","Sam","Yanis","Inès"][Math.floor(it.seed/ 2)%6];
return{...q,vfTrue:w===v,
q:q.q+"<br>"+who+" répond "+M(mockShow(w))+". <b>A-t-"+(["Léa","Lina","Inès"].includes(who)?"elle":"il")+" raison ? Justifie.</b>",
sol:"<b>"+(w===v?"Vrai":"Faux, la bonne réponse est "+M(mockShow(v)))+".</b> "+(q.sol||"")};
}

const mockTitle=(x)=>(x.q.parts?"Problème":x.vf?"Vrai ou faux ?":/Trouve l.erreur/.test(x.q.q||"")?"Trouve l'erreur":"Question");


const paperTxt=(t)=>typeof t!=="string"?t:t
.replace(/Tape le numéro de la bonne (?:proposition|réponse)\.?/g,"Entoure la bonne réponse.")
.replace(/\s*\((?:tape|touche)[^()]*\)/gi,"")
.replace(/\s*Tape «[^»]*»(?:\s*ou\s*«[^»]*»)*(?:\s*et\s*«[^»]*»)*\s*\.?/g,"")
.replace(/[,;]?\s*touche [^\s.;,)]+ pour [^.;)]*/g,"")
.replace(/(?<![\wÀ-ÿ])Tape(?![\wÀ-ÿ])/g,"Écris").replace(/(?<![\wÀ-ÿ])tape(?![\wÀ-ÿ])/g,"écris");
const paperQ=(q)=>(q&&typeof q==="object"?{...q,q:paperTxt(q.q),parts:Array.isArray(q.parts)?q.parts.map((x)=>({...x,label:paperTxt(x.label)})):q.parts}:q);
function mockQuestions(){
return state.mock.items.map((it)=>{
if(it.rich&&RICH[it.rich]){R.seed(it.seed);const q=paperQ(moneyQ(richFn(it.rich,it.kind,it.k)()));return{...it,id:q.id,q,pts:q.pts};}
let q=Engine.make(state,it.id,it.d,it.seed);


if(it.vf){let f=mockVF(it,q);
const alt=[it.id].concat((state.mock.ids||[]).filter((i)=>i!==it.id));
for(let k=0;k<alt.length*4&&!f;k++){const id=alt[k%alt.length],sd=it.seed+7919*(k+1);let q2;try{q2=Engine.make(state,id,it.d,sd);}catch(e){continue;}const f2=q2&&mockVF({...it,id,seed:sd},q2);if(f2){f=f2;it={...it,id,seed:sd};}}
if(f)q=f;else it={...it,vf:false};}
q=paperQ(q);
return{...it,q,pts:q.parts?2*q.parts.length:it.vf?2:it.part==="A"?it.d:Math.min(it.d,4)};
});
}




function mockDistinct(items){
const seen=new Set(),scenes=new Set();
for(const it of items)if(it.rich&&RICH[it.rich]){try{R.seed(it.seed);const k=sceneKey(richFn(it.rich,it.kind,it.k)());if(k)scenes.add(k);}catch(e){}}
const res=items.map((it)=>{
if(it.rich||!it.id)return it;
for(let t=0;t<15;t++){
let f="",hors=false,sk=null;try{const q=Engine.make(state,it.id,it.d,it.seed);f=it.id+"|"+(q.ctx||qForm(q));hors=!!(Engine.horsCO&&Engine.horsCO(state,it.id,q));sk=sceneKey(q);}catch(e){return it;}
const vu=sk&&(scenes.has(sk)||(t<10&&sceneStale(state,sk)));
if(!seen.has(f)&&((!hors&&!vu)||t===14)){seen.add(f);if(sk)scenes.add(sk);return it;}
it={...it,seed:mockSeed()};
}
return it;
});
scenes.forEach((k)=>sceneNote(state,k));
return res;
}
function mockNew(level){
level=level||(state.mock&&state.mock.level)||"standard";
state.mock={date:day(),ids:state.prep.ids.slice(),level,items:mockDistinct(mockPlan(state.prep.ids,level)),done:null};
save();
}

function screenMock(){
if(!Engine.prepActive(state))return screenHome();
if(!state.mock||state.mock.ids.join()!==state.prep.ids.join())mockNew();
const qs=mockQuestions(),total=qs.reduce((s,x)=>s+x.pts,0),minutes=state.mock.items.some((it)=>it.rich)?45:Math.max(15,Math.round((total*1.5)/ 5)*5);
let num=0;
const qHtml=(x,label)=>`<div class="mock-q"><div class="spread"><b>${label}</b></div>
    <div>${x.q.q}</div>${x.q.fig?`<div class="figwrap">${x.q.fig}</div>`:""}
    ${x.q.parts?`<ol type="a" class="mock-parts">${x.q.parts.map((p)=>`<li>${p.label}<div class="mock-space"></div></li>`).join("")}</ol>`:'<div class="mock-space"></div>'}</div>`;
const A=qs.filter((x)=>x.part==="A"),B=qs.filter((x)=>x.part==="B"),C=qs.filter((x)=>x.part==="C");
const exs=[...new Set(B.map((x)=>x.ex))];
h(`<div class="mock-head">${brand}<div class="eyebrow">Sujet de préparation · environ ${minutes} min</div>
  <h2>Je m'entraîne pour mon évaluation</h2><p class="small muted">${state.prep.ids.map(nLabel).join(" · ")} · niveau ${MOCK_LV[state.mock.level||"standard"].label.toLowerCase()}</p></div>
  <div class="seg no-print" id="mlv">${Object.entries(MOCK_LV).map(([k,v])=>`<button type="button" data-lv="${k}" aria-pressed="${(state.mock.level||"standard")===k}">${v.label}</button>`).join("")}</div>
  <div class="card flat"><p class="small">Pour t'entraîner avant ton évaluation. <b>Rien n'est noté</b> : il n'y a pas de note, et personne d'autre que toi ne voit le résultat. Fais-le sur une feuille, sans regarder tes cours, puis corrige-toi avec le corrigé.</p></div>
  <section class="mock-part"><h3>A. Automatismes</h3>${A.map((x)=>qHtml(x,"Question "+ ++num)).join("")}</section>
  <section class="mock-part"><h3>B. Exercices</h3>${exs.map((e,k)=>{const L=B.filter((x)=>x.ex===e);num++;return`<div class="mock-ex"><h4>Exercice ${k+1} · ${L[0].q.titre||nLabel(L[0].id)}</h4>${L.map((x,j)=>qHtml(x,x.q.titre?"":String.fromCharCode(97+j)+")")).join("")}</div>`;}).join("")}</section>
  ${C.length?`<section class="mock-part"><h3>C. Raisonnement</h3>${C.map((x)=>qHtml(x,x.q.titre||(x.q.parts?"Problème":mockTitle(x)))).join("")}</section>`:""}
  <div class="stack no-print">
    <button class="btn-primary btn-big" id="corr">J'ai fini : voir le corrigé</button>
    <div class="row"><button class="btn-primary" id="print">🖨️ Imprimer / PDF</button><button class="btn-ghost" id="again">Un autre sujet</button><button class="btn-ghost" id="back">Retour</button></div>
  </div>`);
app.querySelectorAll("#mlv button").forEach((b)=>(b.onclick=()=>{if(b.dataset.lv!==(state.mock.level||"standard")){mockNew(b.dataset.lv);screenMock();}}));
document.getElementById("corr").onclick=screenMockCorr;
document.getElementById("print").onclick=()=>window.print();
document.getElementById("again").onclick=()=>{mockNew();screenMock();};
document.getElementById("back").onclick=()=>{homeTab="test";screenHome();};
}



function mockLabels(qs){
let num=0;const exs=[],sub={};
return qs.map((x)=>{
if(x.part==="A")return"Question "+ ++num;
if(x.part==="B"){if(!exs.includes(x.ex)){exs.push(x.ex);num++;}const k=exs.indexOf(x.ex)+1,j=(sub[x.ex]=(sub[x.ex]||0)+1)-1;
return"Exercice "+k+(x.q.titre?" · "+x.q.titre:" "+String.fromCharCode(97+j)+") · "+nLabel(x.id));}
return x.q.titre||(x.vf||x.part==="C"?mockTitle(x):x.q.parts?"Problème":"Question");
});
}
function screenMockCorr(){
const qs=mockQuestions(),marks=qs.map(()=>null),LB=mockLabels(qs);
const partName={A:"A. Automatismes",B:"B. Exercices",C:"C. Raisonnement"};
h(`${brand}<div class="eyebrow">Sujet de préparation · corrigé</div><h2>Corrige-toi</h2>
  <p class="small muted">Compare avec ta feuille et coche honnêtement, question par question. Pour « Vrai ou faux », la justification compte : sans justification juste, coche « en partie ».</p>
  <div class="mock-list">${qs.map((x,i)=>`${i===0||qs[i-1].part!==x.part?`<h3>${partName[x.part]}</h3>`:""}<div class="mock-q card flat"><div class="spread"><b>${LB[i]}</b></div>
    <div class="small">${x.q.q}</div>
    <div class="rule"><b>Corrigé</b> · ${x.q.sol||""}</div>
    <div class="seg mock-mark" data-i="${i}"><button type="button" data-v="1">✓ Juste</button><button type="button" data-v="0.5">½ En partie</button><button type="button" data-v="0">✗ Faux</button></div></div>`).join("")}</div>
  <p class="small muted" id="merr"></p>
  <button class="btn-primary btn-big" id="valid">Valider ma correction</button>
  <button class="btn-ghost" id="back">Revenir au sujet</button>`);
app.querySelectorAll(".mock-mark").forEach((g)=>g.querySelectorAll("button").forEach((b)=>(b.onclick=()=>{
marks[+g.dataset.i]=+b.dataset.v;g.querySelectorAll("button").forEach((y)=>y.setAttribute("aria-pressed",y===b));
})));
document.getElementById("back").onclick=screenMock;
document.getElementById("valid").onclick=()=>{
const miss=marks.findIndex((m)=>m===null);
if(miss>=0){document.getElementById("merr").textContent="Il te reste "+marks.filter((m)=>m===null).length+" question(s) à cocher.";app.querySelectorAll(".mock-mark")[miss].scrollIntoView({behavior:"smooth",block:"center"});return;}
qs.forEach((x,i)=>Engine.recordComp(state,x.id,x.d,marks[i]));
const total=qs.reduce((s,x)=>s+x.pts,0),pts=qs.reduce((s,x,i)=>s+x.pts*marks[i],0);
const byId={};qs.forEach((x,i)=>{(byId[x.id]=byId[x.id]||[]).push(marks[i]);});
const ok=Object.keys(byId).filter((id)=>byId[id].every((m)=>m===1)),weak=Object.keys(byId).filter((id)=>byId[id].some((m)=>m<1));
const cnt={juste:marks.filter((m)=>m===1).length,partie:marks.filter((m)=>m===0.5).length,faux:marks.filter((m)=>m===0).length};
state.mock.done={date:day(),pts,total,...cnt,n:marks.length};
if(typeof prepMark==="function")prepMark("mock");
Badges.check(state);save();
screenMockResult(cnt,marks.length,ok,weak);
};
}


function screenMockResult(cnt,n,ok,weak){
h(`${brand}<div class="eyebrow">Sujet de préparation · bilan</div><h2>Où tu en es</h2>
  <div class="card stack"><p><b>${cnt.juste}</b> question${cnt.juste>1?"s":""} juste${cnt.juste>1?"s":""} sur ${n}${cnt.partie?` · <b>${cnt.partie}</b> en partie`:""}${cnt.faux?` · <b>${cnt.faux}</b> à revoir`:""}</p><p class="small muted">Ce n'est pas une note : c'est pour savoir quoi travailler d'ici ton évaluation.</p></div>
  ${ok.length?`<div class="card flat"><h3>✓ Acquis</h3><ul>${ok.map((id)=>`<li>${nLabel(id)}</li>`).join("")}</ul></div>`:""}
  ${weak.length?`<div class="card flat stack"><h3>À retravailler</h3><ul>${weak.map((id)=>`<li>${nLabel(id)}</li>`).join("")}</ul>
    <button class="btn-primary" id="rev">Réviser ces notions maintenant</button></div>`:'<div class="card flat"><p>Tout est juste : bravo ! Une séance de révision par jour suffit jusqu\'à l\'évaluation.</p></div>'}
  <div class="row"><button class="btn-primary" id="again">Un autre sujet</button><button class="btn-ghost" id="home">Retour à l'accueil</button></div>`);
if(cnt.juste>=0.8*n)burst();
if(document.getElementById("rev"))document.getElementById("rev").onclick=()=>{
session={plan:weak.flatMap((id)=>[id+"|2",id+"|3"]),i:0,score:0,answered:0,start:Date.now(),elo0:state.elo.r,ids:new Set(),prep:true};
nextQuestion();
};
document.getElementById("again").onclick=()=>{mockNew();screenMock();};
document.getElementById("home").onclick=()=>{homeTab="test";screenHome();};
}








const JJ_V=3;
const AT_MAX=8;


function qcmFmt(v,spec,text){
const thou=(n)=>{const s=String(Math.abs(n));return(n<0?"-":"")+(s.length>4?s.replace(/\B(?=(\d{3})+(?!\d))/g,"'"):s);};
const ratio=(x,maxD=60)=>{for(let d=1;d<=maxD;d++){const n=Math.round(x*d);if(Math.abs(n/ d-x)<1e-9)return[n,d];}return null;};
const fr=([n,d])=>(d===1?thou(n):(n<0?"-":"")+"\\frac{"+Math.abs(n)+"}{"+d+"}");

if(spec.sci&&v!==0){const e=Math.floor(Math.log10(Math.abs(v))+1e-12),a=+(v/ 10**e).toPrecision(10);return(Math.abs(v)>=1&&Math.abs(v)<10)?String(+v.toPrecision(10)).replace(".","{,}"):String(a).replace(".","{,}")+" \\cdot 10^{"+e+"}";}
if(Number.isInteger(v)||Math.abs(v-Math.round(v))<1e-9)return thou(Math.round(v));
if(spec.round){const k=Math.max(0,Math.round(-Math.log10(spec.round)));return String((+v.toFixed(k))).replace(".","{,}");}
const wantFrac=/sous forme (de|d'une) fraction|fraction irréductible|en fraction|\(fraction/i.test(text||"");

if(!wantFrac&&Math.abs(v-+v.toFixed(6))<1e-9)return String(+v.toFixed(6)).replace(".","{,}");
const q=ratio(v,wantFrac?1000:60);
const term=q&&((d)=>{while(d%2===0)d/=2;while(d%5===0)d/=5;return d===1;})(q[1]);
if(q&&(wantFrac||!term))return fr(q);
if(term)return String(+v.toFixed(6)).replace(".","{,}");
const p=ratio(v/ Math.PI,12);
if(p)return(p[0]===1&&p[1]===1?"":p[1]===1?thou(p[0]):fr(p))+"\\pi";

const sqf=(n)=>{for(let k=2;k*k<=n;k++)if(n%(k*k)===0)return false;return true;};
for(let b=2;b<=300;b++){
if(!sqf(b))continue;
const a=ratio(v/ Math.sqrt(b),24);if(!a||Math.abs(a[0])>200)continue;
const[n,d]=a,sg=n<0?"-":"",num=(Math.abs(n)===1?"":Math.abs(n))+"\\sqrt{"+b+"}";
return sg+(d===1?num:"\\frac{"+num+"}{"+d+"}");
}
return"\\approx "+String(+v.toFixed(2)).replace(".","{,}");
}



function qcmLike(v,good,q){
const f=qcmFmt(v,q.spec,q.q),plain=/^-?[\d']+(\{,\}\d+)?$/;

if(/^\\approx/.test(good))return/^\\approx/.test(f)?f:"\\approx "+String(+v.toFixed(2)).replace(".","{,}");
if(plain.test(good)&&!plain.test(f))return String(Math.abs(v)>=1?+v.toFixed(2):+v.toPrecision(3)).replace(".","{,}");
if(/\\frac/.test(good)&&!/sqrt|pi/.test(good)&&plain.test(f)&&!Number.isInteger(v)){
for(let d=2;d<=60;d++){const n=Math.round(v*d);if(Math.abs(n/ d-v)<1e-9)return(n<0?"-":"")+"\\frac{"+Math.abs(n)+"}{"+d+"}";}
}
return f;
}



function qcmPlausible(v,g,spec){
if(!isFinite(v))return false;
if(g===0)return Math.abs(v)<=10&&v!==0;
if(v===0)return Math.abs(g)<=3;
if(spec.sci)return Math.abs(Math.floor(Math.log10(Math.abs(v)))-Math.floor(Math.log10(Math.abs(g))))<=2;
const r=Math.abs(v/ g);
return r>=1/ 10.5&&r<=10.5;
}



function qcmWhy(v,g){
const eq=(a,b)=>Math.abs(a-b)<=1e-9*Math.max(1,Math.abs(a),Math.abs(b)),r=g?v/ g:NaN;
if(g&&eq(v,-g))return"C'est l'opposé de la bonne réponse : vérifie le signe.";
for(const k of[10,100,1000]){if(eq(r,k))return`Ce choix est ${k} fois trop grand : vérifie la virgule, les puissances de 10 ou les unités.`;if(eq(r,1/ k))return`Ce choix est ${k} fois trop petit : vérifie la virgule, les puissances de 10 ou les unités.`;}
if(eq(r,2))return"C'est le double de la bonne réponse : un facteur 2 en trop ?";
if(eq(r,0.5))return"C'est la moitié de la bonne réponse : un facteur 2 oublié ?";
if(g&&v&&eq(v*g,1))return"C'est l'inverse de la bonne réponse : numérateur et dénominateur échangés ?";
if(Number.isInteger(g)&&Number.isInteger(v)&&Math.abs(v-g)<=2)return`À ${Math.abs(v-g)===1?"une unité":"deux unités"} près : refais le dernier calcul, une erreur de compte se glisse vite.`;
if(g&&Math.abs(v-g)<=0.12*Math.abs(g))return`Tout près, mais un peu trop ${v>g?"grand":"petit"} : refais le dernier calcul (arrondi trop tôt ? un chiffre décalé ?).`;
return`Ce choix est trop ${v>g?"grand":"petit"} : compare ton calcul, étape par étape, avec la correction ci-dessous.`;
}


const qcmNegOk=(q,g)=>g<0||/[-−]\s*[\d(]|[\d)]\s*[-−]/.test(String(q.q).replace(/<[^>]+>/g,""));
function qcmNear(g,good,q){
const neg=qcmNegOk(q,g),out=[];
const ratio=(x,maxD=60)=>{for(let d=1;d<=maxD;d++){const n=Math.round(x*d);if(Math.abs(n/ d-x)<1e-9)return[n,d];}return null;};
const sq=/\\sqrt\{(\d+)\}/.exec(good);
if(/\\pi/.test(good)){const k=g/ Math.PI;[k+1,k-1,2*k,k/ 2,k+2].forEach((x)=>out.push(x*Math.PI));}
else if(sq){const r=Math.sqrt(+sq[1]),a=g/ r;[a+1,a-1,2*a,a+2].forEach((x)=>out.push(x*r));}
else if(/\\cdot 10\^/.test(good)){const e=Math.floor(Math.log10(Math.abs(g))+1e-12),m=g/ 10**e;[m*10**(e+1),m*10**(e-1),(m+1)*10**e,m*10**(e+2)].forEach((x)=>out.push(x));}
else if(/\\frac/.test(good)){const f=ratio(g);if(f){const[n,d]=f;[[n+1,d],[n-1,d],[n,d+1],[d,n],[n+d,d],[n,d-1]].forEach(([x,y])=>y&&out.push(x/ y));}}
else{


const est=Number.isInteger(g)&&g%5===0&&/\b[Ee]nviron\b|pourcentage|\\?%/.test(String((q&&q.q)||""));
const dec=/\{,\}(\d+)/.exec(good),u=est?10:dec?10**-dec[1].length:Math.max(1,10**(Math.floor(Math.log10(Math.abs(g)||1))-1));
(est?[g+u,g-u,g+2*u,g-2*u,g+3*u,g+5*u].filter((x)=>x>=0&&(!/pourcentage|\\?%/.test(String((q&&q.q)||""))||x<=100)):[g+u,g-u,g+2*u,g-2*u,g+10*u,g-10*u,g+3*u]).forEach((x)=>out.push(+x.toFixed(10)));
}
if(neg&&g!==0)out.push(-g);
return shuffle(out.filter((x)=>isFinite(x)&&(neg||x>=0||g<0)));
}




function jjRows(id){
const T=typeof TECH!=="undefined"&&TECH[id];
if(T)return T.map(([label,ctx],k)=>({cid:id+"#"+k,id,label,ctx}));
return compsOf(id).map((c)=>({cid:c.cid,id,lv:c.i+1,label:c.label}));
}







const JJ_REF_FR=[6,7,8,9,10,11,12];
function jjRefRows(ids){
if(typeof Referentiel==="undefined"||!state||!state.profile)return null;
const sy=Referentiel.of(state.profile);
if(sy!=="CO"&&!(sy==="FR"&&JJ_REF_FR.includes(state.profile.grade)))return null;
const p=state.profile,seen=new Set(),out=[];
for(const y of Referentiel.years(p).slice().reverse())for(const r of Referentiel.list(p,y)){
if(seen.has(r.code))continue;seen.add(r.code);
if(jjHors(p).codes.includes(r.code))continue;



if(sy==="FR"&&y<p.grade&&typeof JJ_FR_GARDE!=="undefined"&&JJ_FR_GARDE[p.grade]&&!JJ_FR_GARDE[p.grade].includes(r.code))continue;
const ps=Referentiel.plan(p,r).filter(([id])=>ids.includes(id));
if(!ps.length)continue;

const lab=sy==="FR"?jjSais(r.label):r.label,court=(sy==="FR"&&p.grade===6&&typeof REF_FR_COURT!=="undefined"&&REF_FR_COURT[r.code])||(sy==="FR"&&(jjCourt(lab)||(lab!==r.label?lab:null)));
out.push({cid:"ref:"+r.code,id:ids.find((x)=>ps.some(([i])=>i===x)),label:court||r.label,full:court?r.label:null,pairs:ps,forms:r.forms||null});
}
return out;
}






const JJ_INF={"résout":"résoudre","écrit":"écrire","construit":"construire","lit":"lire","reconnaît":"reconnaître","met":"mettre","connaît":"connaître",
"introduit":"introduire","sait":"savoir","produit":"produire","comprend":"comprendre","fait":"faire","mène":"mener","gère":"gérer","intègre":"intégrer",
"interprète":"interpréter","repère":"repérer","complète":"compléter","réduit":"réduire","établit":"établir","choisit":"choisir","définit":"définir"};
function jjSais(L){
const m=/^(?:Il|Elle) (s'|se )?([^\s,]+)(.*)$/s.exec(String(L||""));if(!m)return L;
const v=JJ_INF[m[2]]||(/e$/.test(m[2])?m[2]+"r":null);if(!v)return L;


const NOTV=/^(?:comme|entre|contre|même|quelle|chaque|cette|autre|ainsi|une|elle|celle|lorsque|puisque|parce|presque|que|lequel|laquelle|exemple|forme|nombre|figure|droite|courbe|longueur|grandeur|valeur|aire|base|angle|triangle|cercle|sphère|pyramide|probabilité)$/,inf=(w)=>JJ_INF[w]||(!NOTV.test(w)&&!/(?:ir|uire|ire|aire|ndre|oudre|ettre|aître|oître|ée|ie|ue)$/.test(w)&&/^[a-zéè]{3,}e$/.test(w)?w+"r":null),DET=/^(?:le|la|les|l'|un|une|des|d'|du|en|un\b|son|sa|ses|à|au|aux|chaque|deux|des)\b|^[ld]'/;
const rest=m[3].replace(/(,\s*|\s+et\s+|\s+puis\s+|\s+ou\s+)(?:il |elle )?([a-zéèêî]+)(?=\s*(,|\S+))/g,(all,sep,w,nx)=>{nx=nx.trim();const i=(JJ_INF[w]||DET.test(nx)||/^[ld]'/.test(nx)||nx===","||nx==="et")&&inf(w);return i?sep+i:all;})
.replace(/,\s*il /g,", ");
const t=(m[1]||"")+v+rest.replace(/(?<!\bet )\bses\b/g,"mes").replace(/(?<!\bet )\bson\b/g,"mon").replace(/(?<!\bet )\bsa\b/g,"ma");
return t[0].toUpperCase()+t.slice(1);
}
function jjCourt(L){
L=String(L||"").replace(/\u{1D465}/gu,"x");if(L.length<=100)return null;

const h=/^(.{0,80}?(?:suivantes?|suivants?|ci-dessous))\s*:\s*(.+)$/s.exec(L);if(h){
const items=h[2].split(/\s*(?:^|\n|\s)[-–•]\s+/).map((x)=>x.trim().replace(/[;,.]$/,"")).filter(Boolean),b=items.length>1?items.join(" ; "):(items[0]||h[2]).replace(/^[-–•]\s*/,"");
const r=b[0].toUpperCase()+b.slice(1);return r.length<=100?r:jjCourt(r)||r;}
const m=/^(.{25,}?)\s*(?:;|\s:\s|\s\(|\.\s)/.exec(L);let c=m&&m[1].length<=95?m[1]:L.slice(0,90).replace(/\s+\S*$/,"");
c=c.replace(/[,;:\s]+$/,"");return c.length<L.length?c+" …":null;
}
const jjLabel=(r)=>(r.full?`<details class="at-full"><summary>${r.label}</summary><span class="small muted">${r.full}</span></details>`:r.label);



function jjHors(p){const H=typeof JJ_HORS!=="undefined"&&p&&p.system==="CH"&&p.track!=="mp"&&JJ_HORS[p.grade];return{codes:(H&&H.codes)||[],ids:(H&&H.ids)||[]};}







function jsKey(p){
if(!p)return null;
if(p.system==="FR")return p.grade>=6&&p.grade<=12?"FR"+p.grade:null;
if(p.system!=="CH")return null;
if(p.track==="mp")return p.grade>=12&&p.grade<=15?"MP"+(p.grade-11):null;
if(p.grade>=9&&p.grade<=11)return String(p.grade);
if(p.grade===12||p.grade===13)return p.grade-11+"C";
if(p.grade===14||p.grade===15)return p.grade-11+"C"+(p.niv==="R"?2:1);
return null;
}
let jsSpecV=0;const jsSpecC={};
if(typeof window!=="undefined")window.addEventListener("m2m-chap",()=>{jsSpecV++;});

function jsSpec(p){
p=p||(state&&state.profile);
const key=jsKey(p);
if(!key||typeof JESAIS==="undefined"||!JESAIS[key]||typeof Referentiel==="undefined"||!Referentiel.of(p))return null;
const ck=[key,p.system,p.grade,p.track,p.niv,jsSpecV,typeof NOTIONS!=="undefined"?NOTIONS.length:0].join("|");
if(jsSpecC[ck])return jsSpecC[ck];
const NC=typeof nowChapters==="function"&&state&&state.notions?nowChapters():[],inApp=new Set(NC.flatMap((c)=>c.ids));
const rows=[],chs=JESAIS[key].map(([label,L,rev],k)=>{
const R=L.map(([jid,txt,codes,st0,plus])=>{


const cs=codes.split(" "),links=[],F={},all=new Set(),seen=new Set(),P=[];
for(const c of cs){
if(c==="@?")continue;
const r=c[0]==="@"?{code:null,links:[c.slice(1)],forms:null}:Referentiel.find(p,c);if(!r)continue;
for(const s of r.links){links.push(s);const id=s.split("@")[0];if(r.forms&&r.forms[id])(F[id]=F[id]||[]).push(...r.forms[id]);else all.add(id);}
if(!st0)for(const[id,d]of Referentiel.plan(p,r))if(!seen.has(id+"@"+d)){seen.add(id+"@"+d);P.push([id,d]);}
}
const forms={};for(const id in F)if(!all.has(id))forms[id]=[...new Set(F[id])];
const ref={code:null,links:[...new Set(links)],forms:Object.keys(forms).length?forms:null};
const st=st0||(P.length?"":"b");
const row={cid:"js:"+jid,jid,label:txt,codes:cs.filter((c)=>c[0]!=="@"),plus:!!plus,st,st0,test:!st,ref,pairs:P,forms:ref.forms,id:P.length?P[0][0]:null,ch:k,rev:!!rev};
rows.push(row);return row;
});


const app=NC.find((c)=>c.label===label);
const ids=rev?[]:app?app.ids.slice():[...new Set(R.flatMap((r)=>r.pairs.map(([i])=>i)))].filter((i)=>!inApp.has(i)&&state.notions&&state.notions[i]);
return{label,rev:!!rev,ids,rows:R,app:!!app};
});
return(jsSpecC[ck]={key,chs,rows});
}




function jjSpecPer(ids,S){
const I=new Set(ids),out=ids.map(()=>[]),order=[],cover=new Set();
const put=(r,P)=>{const k=P.map(([i])=>ids.indexOf(i)).filter((x)=>x>=0),at=k.length?Math.min(...k):0,x={...r,id:ids[at],pairs:P};
out[at].push(x);order.push(x);P.forEach(([i])=>cover.add(i));};
const skip=new Set();
for(const c of S.chs){
if(c.rev||!c.ids.some((i)=>I.has(i)))continue;
const full=c.ids.every((i)=>I.has(i));if(full)c.ids.forEach((i)=>skip.add(i));
for(const r of c.rows)if(r.test){const P=full?r.pairs:r.pairs.filter(([i])=>I.has(i));if(P.length)put(r,P);}
}
for(const c of S.chs)if(c.rev)for(const r of c.rows)if(r.test){const P=r.pairs.filter(([i])=>I.has(i)&&!cover.has(i)&&!skip.has(i));if(P.length)put(r,P);}
ids.forEach((id,k)=>{if(!cover.has(id)&&!skip.has(id))for(const r of jjRows(id)){out[k].push(r);order.push(r);}});
out.order=order;
return out;
}

function jjPer(ids){
const S=jsSpec();if(S)return jjSpecPer(ids,S);
const ref=jjRefRows(ids);
if(!ref)return ids.map((id)=>jjRows(id));
const used=new Set(ref.flatMap((r)=>r.pairs.map(([i])=>i))),hors=jjHors(state.profile).ids;
return ids.map((id)=>ref.filter((r)=>r.id===id).concat(used.has(id)||hors.includes(id)?[]:jjRows(id)));
}

const ctxIn=(L,c)=>L.some((x)=>(x.endsWith("*")?String(c||"").startsWith(x.slice(0,-1)):x===c));




function jjBuild(row,pref){
if(row.pairs){
const P=shuffle(row.pairs.slice()).sort((a,b)=>(pref?pref.indexOf(a[1])-pref.indexOf(b[1]):0));
for(const[id,d]of P)for(let t=0;t<60;t++){
let q;try{q=Engine.build(id,d,1+Math.floor(Math.random()*46655),state&&state.profile);q=Engine.finalize(state,id,q);}catch(e){continue;}
if(!q||q.parts||!q.spec||(Engine.horsCO&&Engine.horsCO(state,id,q)))continue;
const F=row.forms&&row.forms[id];if(F&&!F.includes(q.ctx))continue;
if(!q.id)q.id=id;
return q;
}
return null;
}
const lvs=row.lv?[row.lv]:pref||[1,2,3];


for(const d of lvs)for(let t=0;t<(row.ctx?150:60);t++){
let q;try{q=Engine.build(row.id,d,1+Math.floor(Math.random()*46655),state&&state.profile);q=Engine.finalize(state,row.id,q);}catch(e){continue;}
if(!q||q.parts||!q.spec||(Engine.horsCO&&Engine.horsCO(state,row.id,q)))continue;
if(row.ctx&&!ctxIn(row.ctx,q.ctx))continue;
return q;
}
return null;
}


function qcmMake(id,d,row){
for(let t=0;t<30;t++){
let q;
if(row&&(row.ctx||row.pairs)){q=jjBuild(row,[1,2,3]);if(!q)return null;}
else{try{q=Engine.build(id,d,1+Math.floor(Math.random()*46655),state&&state.profile);q=Engine.finalize(state,id,q);}catch(e){continue;}}
if(Engine.horsCO&&Engine.horsCO(state,id,q))continue;
if(!q||q.parts||!q.spec||q.spec.kind!=="value"||!isFinite(q.spec.value))continue;

if(q.choix&&q.choix<3)continue;
const g=q.spec.value,good=qcmFmt(g,q.spec,q.q),seen=new Set([good]),wrong=[];
const tol=Math.max(q.spec.round?q.spec.round:0,1e-9*Math.max(1,Math.abs(g)));
const negOk=qcmNegOk(q,g);



const qt=String(q.q||"").replace(/<[^>]+>/g,""),isInt=Number.isInteger(g);
if(/valeur exacte|forme exacte/i.test(qt)&&/^\\approx/.test(good))continue;
const dom=q.choix?Array.from({length:q.choix},(_,i)=>(q.choix0?i:i+1)):/\b0, 1 ou 2\b/.test(qt)?[0,1,2]:null;
const isProb=g>=0&&g<=1&&(/probabilit/i.test(qt)||/\bP\s*(?:_\{?\w+\}?)?\s*\\?(?:left)?\(/.test(qt)&&!/\bP\s*\(\s*-?\d|P\(x\)/.test(qt))&&!/%/.test(good);
const isCount=isInt&&g>=0&&/\bcombien\b|\bnombre de\b/i.test(qt)&&!/\\frac|\{,\}/.test(good);
const noNeg=g>=0&&/distance|longueur|aire\b|volume|périmètre|rayon|diamètre|variance|écart[- ]type|\\sigma|V\(X\)/i.test(qt);
const possible=(v)=>(!dom||dom.includes(v))&&(!isProb||(v>=0&&v<=1))&&(!isCount||(Number.isInteger(v)&&v>=0&&v<=2*g+2))&&(!noNeg||v>=0)
&&(isInt||Math.abs(v-g)>=Math.max(2*(q.spec.round||0),0.03*Math.abs(g)));
const take=(v,m)=>{if(wrong.length>=3||!possible(v)||!qcmPlausible(v,g,q.spec)||!qcmPlausible(+(+v).toFixed(2),g,q.spec)||Math.abs(v-g)<=tol||(v<0&&!negOk))return;const f=qcmLike(v,good,q),fv=+String(f).replace(/\{,\}|,/g,".").replace(/[^\d.eE+-]/g,"");if(/^-?[\d'{},.]+$/.test(String(f).replace(/\\,|\s/g,""))&&isFinite(fv)&&fv!==0&&!qcmPlausible(fv,g,q.spec))return;if(seen.has(f)||/NaN|undefined|Infinity/.test(f)||(/approx/.test(f)&&!/approx/.test(good)))return;seen.add(f);wrong.push({f,m,v});};
for(const tr of q.traps||[])take(tr.v,tr.m);
if(!wrong.length&&!dom)continue;
for(const v of qcmNear(g,good,q))take(v,"");
if(dom)for(const v of dom)take(v,"");
if(wrong.length<Math.min(3,dom?dom.length-1:3))continue;
const choices=shuffle([{f:good,ok:true},...wrong]);
return{id:q.id||id,d:q.d,q,choices,g};
}
return null;
}










function atTypedOk(id,lv,row){
if(row&&(row.ctx||row.pairs)){const q=jjBuild(row,[1,2,3]);return!!(q&&q.spec&&!q.parts);}
for(let t=0;t<6;t++){try{const q=Engine.build(id,lv,1+Math.floor(Math.random()*46655),state&&state.profile);if(q&&q.spec&&!q.parts)return true;}catch(e){}}
return false;
}
function atAll(ids){
const per=jjPer(ids),out=[];
const add=(c)=>{
if(!c||out.some((o)=>o.cid===c.cid))return;
if(qcmMake(c.id,c.lv,c))out.push({...c,mode:"qcm",o:out.length});
else if(atTypedOk(c.id,c.lv,c))out.push({...c,mode:"tape",o:out.length});
};
const lv=(c)=>c.lv||1;

per.forEach((L)=>{for(const c of L.slice().sort((x,y)=>lv(x)-lv(y))){const n=out.length;add(c);if(out.length>n)break;}});
per.forEach((L)=>{const top=L.slice().sort((x,y)=>lv(y)-lv(x)).find((c)=>lv(c)>=2&&!out.some((o)=>o.cid===c.cid));if(top)add(top);});
per.forEach((L)=>L.forEach(add));
return out;
}

function atLatest(A){const o={};(A.runs||[]).forEach((r,i)=>{for(const c in r.r)o[c]={v:r.r[c],i};});return o;}
function atPick(A,ids){
const all=A.all,max=Math.max(AT_MAX,ids.length);
if(all.length<=max)return jjSort(all,ids);
const L=atLatest(A),tier=(r)=>(!L[r.cid]?0:L[r.cid].v===0?1:(A.avant[r.cid]??2)<2?2:3);
const seq=[];
for(let k=0;k<4;k++){

const T=all.filter((r)=>tier(r)===k).sort((x,y)=>(L[x.cid]?L[x.cid].i:-1)-(L[y.cid]?L[y.cid].i:-1)||x.o-y.o),byId={};
T.forEach((r)=>(byId[r.id]=byId[r.id]||[]).push(r));
for(let j=0;T.length&&seq.length<all.length;j++){let any=false;for(const id of ids){const r=(byId[id]||[])[j];if(r){seq.push(r);any=true;}}if(!any)break;}
}
return jjSort(seq.slice(0,max),ids);
}



function jjSort(L,ids){const K=new Map(),per=jjPer(ids);(per.order||per.flat()).forEach((r,i)=>K.has(r.cid)||K.set(r.cid,i));const k=(r)=>(K.has(r.cid)?K.get(r.cid):1e6+(r.o||0));return L.slice().sort((a,b)=>k(a)-k(b));}

const jjSame=(key,ids)=>typeof key==="string"&&key.split(",").sort().join()===ids.slice().sort().join();
function atRows(ids){return atPick({all:atAll(ids),runs:[],avant:{}},ids);}

const atUntested=(A)=>{const L=atLatest(A);return(A.all||[]).filter((r)=>!L[r.cid]);};
function atState(){
const key=state.prep.ids.join();
if(state.autotest&&state.autotest.key!==key&&jjSame(state.autotest.key,state.prep.ids))state.autotest.key=key;
if(!state.autotest||state.autotest.key!==key||(state.autotest.v||1)!==JJ_V){const all=atAll(state.prep.ids);state.autotest={key,v:JJ_V,all,rows:null,avant:{},runs:[]};}


const A=state.autotest;
if(!Array.isArray(A.all))A.all=atAll(state.prep.ids);
if(!Array.isArray(A.rows))A.rows=atPick(A,state.prep.ids);
else if(!A.ord){A.rows=jjSort(A.rows,state.prep.ids);A.ord=1;}
return A;
}
const AT_SYM={2:"✓",1:"~",0:"✗"};
const atCell=(v)=>(v===undefined||v===null?'<span class="muted">·</span>':`<span class="at-s at-${v}">${AT_SYM[v]}</span>`);

function screenQcm(){
if(!Engine.prepActive(state))return screenHome();
const A=atState();
if(A.rows.length<2){
h(`${brand}<div class="eyebrow">Autoévaluation</div><h2>Pas de test rapide pour cette évaluation</h2>
    <p class="muted">Ce que demande ton évaluation se prête mal aux questions à choix. Fais plutôt le sujet de préparation ou une révision ciblée.</p>
    <button class="btn-primary btn-big" id="back">Retour</button>`);
document.getElementById("back").onclick=()=>{homeTab="test";screenHome();};
return;
}
const all=()=>A.rows.every((r)=>A.avant[r.cid]!==undefined);
if(A.runs.length&&all())return atGrid();
const nxt=A.runs.length>0;
h(`${brand}<div class="eyebrow">Je prépare mon évaluation · ${nxt?"test rapide suivant":"étape 1 sur 2"}</div><h2>Autoévaluation</h2>
  <p class="small muted">${nxt?"D'autres lignes de ton évaluation. ":""}Pour chaque ligne, sois honnête : ✓ je sais faire, ~ à peu près, ✗ pas encore. Ensuite, un test rapide (une question par ligne) te dira si tu avais raison.</p>
  <div class="card flat at-grid"><div class="at-row at-head"><span class="at-l">Je sais…</span><span class="at-c" style="width:auto">✓ oui · ~ à peu près · ✗ pas encore</span></div>${A.rows.map((r)=>`<div class="at-row"><span class="at-l">${jjLabel(r)}</span>
    <div class="seg at-seg" data-cid="${r.cid}">${[2,1,0].map((v)=>`<button type="button" data-v="${v}" aria-pressed="${A.avant[r.cid]===v}" aria-label="${["pas encore","à peu près","je sais faire"][v]}">${AT_SYM[v]}</button>`).join("")}</div></div>`).join("")}</div>
  ${A.all.length>A.rows.length?`<p class="small muted">${A.rows.length} lignes sur ${A.all.length} : les autres « Je sais… » de ton évaluation passeront aux tests rapides suivants.</p>`:""}
  <p class="small muted" id="aterr"></p>
  <button class="btn-primary btn-big" id="atgo">Commencer le test rapide (${A.rows.length} questions)</button>
  <button class="btn-ghost" id="back">Retour</button>`);
app.querySelectorAll(".at-seg").forEach((g)=>g.querySelectorAll("button").forEach((b)=>(b.onclick=()=>{
A.avant[g.dataset.cid]=+b.dataset.v;save();g.querySelectorAll("button").forEach((x)=>x.setAttribute("aria-pressed",x===b));
})));
document.getElementById("back").onclick=()=>{homeTab="test";screenHome();};
document.getElementById("atgo").onclick=()=>{
if(!all()){const n=A.rows.filter((r)=>A.avant[r.cid]===undefined).length;document.getElementById("aterr").textContent="Il te reste "+n+" ligne"+(n>1?"s":"")+" à cocher.";return;}
atTest();
};
}

function atNext(){
const A=atState();A.rows=atPick(A,state.prep.ids);save();
return A.rows.every((r)=>A.avant[r.cid]!==undefined)?atTest():screenQcm();
}


function atTest(){
const A=atState(),items=A.rows.map((r)=>({row:r,it:r.mode==="tape"?null:qcmMake(r.id,r.lv,r)})),res={};
const head=(i,lab="")=>`${A.runs.length?"Test rapide · après":"Je prépare mon évaluation · étape 2 sur 2"} · ${i+1} sur ${items.length}${lab?" · "+esc(lab):""}<span class="pbar" aria-hidden="true"><i style="width:${Math.round((i/ items.length)*100)}%"></i></span>`;
const show=(i)=>{
if(i>=items.length){A.runs.push({date:day(),r:res});A.runs=A.runs.slice(-8);if(typeof prepMark==="function"){prepMark("autoeval");prepMark("apres");}Badges.check(state);save();return atGrid(true);}

if(!items[i].it){
const row=items[i].row;let q=null;
if(row.ctx||row.pairs)q=jjBuild(row,[1,2,3]);
else for(let t=0;t<8&&!(q&&q.spec&&!q.parts);t++){try{q=Engine.make(state,row.id,row.lv);}catch(e){q=null;}}
if(!q){i++;return show(i);}
(A.lvs=A.lvs||{})[row.cid]=q.d;(A.qid=A.qid||{})[row.cid]=q.id||row.id;
return renderQuestion(q,{eyebrow:head(i,row.label),single:true,track:"autotest",
onDone:(r)=>{res[row.cid]=r.solved?1:0;Engine.recordTest(state,q.id||row.id,q.d,res[row.cid],q);save();},
onNext:()=>show(i+1)});
}
const{row,it}=items[i],q=it.q,pct=Math.round((i/ items.length)*100);
(A.lvs=A.lvs||{})[row.cid]=it.d;(A.qid=A.qid||{})[row.cid]=it.id;
h(`${brand}<div class="eyebrow">${A.runs.length?"Test rapide · après":"Je prépare mon évaluation · étape 2 sur 2"} · ${i+1} sur ${items.length}<span class="pbar" aria-hidden="true"><i style="width:${pct}%"></i></span></div>
    <div class="card pop"><div class="qmeta"><span class="chip">${row.label}</span></div>
    <div class="qtext">${boldData(q.q)}</div>${q.fig?`<div class="figwrap">${q.fig}</div>`:""}
    ${scratchHtml()}
    <p class="small muted">Une seule réponse est juste. Calcule d'abord, puis choisis.</p>
    <div class="qcm-choices">${it.choices.map((c,k)=>`<button type="button" class="qcm-c" data-k="${k}"><span class="qcm-l">${"ABCD"[k]}</span><span>\\(${c.f}\\)</span></button>`).join("")}</div>
    <div id="fb" aria-live="polite"></div></div>`);
const S=typeof sigOpen==="function"?sigOpen({ev:"q",code:q.code,d:it.d,kind:"qcm",fmt:"autotest"}):null;
bindScratch(S);
app.querySelectorAll(".qcm-c").forEach((b)=>(b.onclick=()=>{
const c=it.choices[+b.dataset.k];
app.querySelectorAll(".qcm-c").forEach((x)=>{x.disabled=true;if(it.choices[+x.dataset.k].ok)x.classList.add("qcm-good");});
if(!c.ok)b.classList.add("qcm-bad");
res[row.cid]=c.ok?1:0;
if(S){S.issue=c.ok?"ok1":"faux";S.essais=1;S.sec=sigSec(S);if(!c.ok)S.rep1=c.f.slice(0,20);}
Engine.recordTest(state,it.id||row.id,it.d,res[row.cid],q);save();
if(typeof buzz==="function")buzz(c.ok);
if(c.ok)burst();
const fb=document.getElementById("fb");
fb.innerHTML=`<div class="fb ${c.ok?"ok":"bad"} pop"><b>${c.ok?"✓ Juste !":"✗ Ce n'est pas ça."}</b>${c.ok?"":`<div class="diag">🔎 ${escT(c.m||(isFinite(c.v)&&isFinite(it.g)?qcmWhy(c.v,it.g):"Refais le calcul étape par étape : la correction ci-dessous montre la méthode."))}</div>`}
        <details class="solfull"${c.ok?"":" open"}><summary>La correction</summary><div class="sol">${q.sol}</div></details></div>
        <div class="actions"><button class="btn-primary" id="nx">${i+1<items.length?"Question suivante":"Voir ma grille"}</button></div>`;
typeset(fb);
document.getElementById("nx").onclick=()=>show(i+1);
document.getElementById("nx").focus();
}));
};
show(0);
}




function atGrid(fresh){
const A=atState(),F={},Lst={},N={};
A.runs.forEach((run)=>{for(const c in run.r){if(!(c in F))F[c]=run.r[c];Lst[c]=run.r[c];N[c]=(N[c]||0)+1;}});
const shown=jjSort(A.all.filter((r)=>r.cid in F||A.rows.some((x)=>x.cid===r.cid)),state.prep.ids),last=shown.some((r)=>N[r.cid]>1),cur=Lst;
const lastRun=A.runs.length?A.runs[A.runs.length-1].r:{},untested=atUntested(A);
const msg=(r)=>{
const av=A.avant[r.cid],v=cur[r.cid];
if(v===undefined)return"";
if(v===0&&av===2)return'<span class="at-m warn">⚠️ Tu pensais savoir : à revoir en priorité</span>';
if(v===0)return'<span class="at-m">À travailler</span>';
if(N[r.cid]>1&&F[r.cid]===0)return'<span class="at-m good">📈 Réussi cette fois</span>';
if(av===0)return'<span class="at-m good">👍 Tu sais mieux que tu ne le crois</span>';
return"";
};

const base=fresh?A.rows.filter((r)=>r.cid in lastRun):shown.filter((r)=>r.cid in cur),val=(r)=>(fresh?lastRun[r.cid]:cur[r.cid]);
const weak=shown.filter((r)=>cur[r.cid]===0),ok=base.filter((r)=>val(r)===1).length,n=base.length;
const surprise=base.filter((r)=>val(r)===0&&A.avant[r.cid]===2).length;
h(`${brand}<div class="eyebrow">Autoévaluation · ${last?"avant / après":"ta grille"}</div><h2>${fresh?(ok===n?"Tout juste !":ok>=n/ 2?"Ta grille est remplie":"Tu sais où progresser"):"Ta grille"}</h2>
  <div class="card flat at-grid at-res"><div class="at-row at-head"><span class="at-l">Je sais…</span><span class="at-c">Avant</span><span class="at-c">${last?"1er test":"Test"}</span>${last?'<span class="at-c">Après</span>':""}</div>
  ${shown.map((r)=>`<div class="at-row"><span class="at-l">${jjLabel(r)}${msg(r)}</span><span class="at-c">${atCell(A.avant[r.cid])}</span><span class="at-c">${atCell(F[r.cid]===1?2:F[r.cid]===0?0:undefined)}</span>${last?`<span class="at-c">${atCell(N[r.cid]>1?(Lst[r.cid]===1?2:0):undefined)}</span>`:""}</div>`).join("")}</div>
  <div class="card stack"><p><b>${ok}</b> juste${ok>1?"s":""} sur ${n}${surprise?` · <b>${surprise}</b> surprise${surprise>1?"s":""} (tu pensais savoir)`:""}</p>
  ${untested.length?`<p class="small at-left"><b>${untested.length} ligne${untested.length>1?"s":""} « Je sais… » de ton évaluation pas encore testée${untested.length>1?"s":""}</b> : refais un test rapide avant le jour J pour qu'elles passent aussi.</p>`:""}
  <p class="small muted">Ce n'est pas une note. ${last?"Compare tes colonnes : c'est ton progrès depuis le "+ddmm(A.runs[0].date)+".":(typeof prepLeft==="function"&&Engine.prepActive(state)&&prepLeft(state.prep.date)<=1?"Ton évaluation est toute proche : relis d'abord les lignes à revoir.":"Refais le test rapide dans quelques jours, juste avant l'évaluation : ta colonne « Après » se remplira.")}</p></div>
  ${weak.length?`<div class="card flat stack"><h3>Pour aller plus loin${surprise?" (d'abord les ⚠️)":""}</h3>${[...new Set(weak.map((r)=>r.id))].map((id)=>`<div class="spread"><span class="small">${nLabel(id)}</span>${LESSONS[id]?`<button type="button" class="btn-ghost small atles" data-id="${id}">📖 Leçon</button>`:""}</div>`).join("")}
    <button class="btn-primary" id="rev">Réviser ces lignes maintenant</button></div>`:""}
  <div class="row"><button class="btn-primary" id="again">${untested.length?"Test rapide suivant ("+Math.min(untested.length,Math.max(AT_MAX,state.prep.ids.length))+" autres lignes)":"Refaire le test rapide"}</button><button class="btn-ghost" id="home">Retour</button></div>
  <button class="btn-ghost small" id="reset">Recommencer l'autoévaluation (nouvelle colonne Avant)</button>
  ${typeof screenProgress==="function"?'<button class="btn-ghost small" id="atprog">📈 Voir ces « Je sais… » dans Ma progression</button>':""}`);
if(fresh&&ok===n)burst();
{const pg=document.getElementById("atprog");if(pg)pg.onclick=()=>{const c=nowChapters().find((x)=>state.prep.ids.some((id)=>x.ids.includes(id)));screenProgress(c?c.label:undefined);};}
app.querySelectorAll(".atles").forEach((b)=>(b.onclick=()=>screenLesson(b.dataset.id,()=>atGrid(),true)));
const rv=document.getElementById("rev");
if(rv)rv.onclick=()=>{
const lvOf=(r)=>r.lv||(A.lvs&&A.lvs[r.cid])||2;
const pri=weak.filter((r)=>A.avant[r.cid]===2).concat(weak.filter((r)=>A.avant[r.cid]!==2));
const qi=(r)=>(A.qid&&A.qid[r.cid])||r.id;
session={plan:pri.flatMap((r)=>[qi(r)+"|"+lvOf(r),qi(r)+"|"+lvOf(r)]),i:0,score:0,answered:0,start:Date.now(),elo0:state.elo.r,ids:new Set(),prep:true};
nextQuestion();
};
document.getElementById("again").onclick=atNext;
document.getElementById("home").onclick=()=>{homeTab="test";screenHome();};
document.getElementById("reset").onclick=()=>{state.autotest=null;save();screenQcm();};
}






const FT_SEC=70;
function ftState(fresh){
const key=state.prep.ids.join(),F=state.fullTest;
if(F&&F.key!==key&&jjSame(F.key,state.prep.ids))F.key=key;
if(!fresh&&F&&F.key===key&&Array.isArray(F.rows)&&(F.v||1)===JJ_V)return F;

const ids=state.prep.ids,per=jjPer(ids),pos=(r)=>(per[ids.indexOf(r.id)]||[]).findIndex((x)=>x.cid===r.cid),ord=per.order?new Map(per.order.map((r,i)=>[r.cid,i])):null;
const rows=ftCap(atAll(ids)).sort((a,b)=>(ord?(ord.get(a.cid.split("@")[0])??1e6)-(ord.get(b.cid.split("@")[0])??1e6):0)||ids.indexOf(a.id)-ids.indexOf(b.id)||pos(a)-pos(b)).map(({cid,id,label,lv,ctx,pairs,forms})=>({cid,id,label,lv,ctx,pairs,forms}));
return(state.fullTest={key,v:JJ_V,rows,i:0,res:{},lvs:{},qid:{},start:day(),done:null});
}



const FT_MAX=24;




function ftCap(all){
const pick=[],cov=new Set(),key=(r)=>r.id+"|"+(r.lv||0),src=new Map();
const take=(r,from)=>{if(pick.length<FT_MAX&&!pick.includes(r)&&!pick.some((x)=>x.cid===r.cid)){pick.push(r);cov.add(key(r));src.set(r,from||r);return true;}return false;};
const ids=[];all.forEach((r)=>(r.pairs?r.pairs.map(([i])=>i):[r.id]).forEach((i)=>{if(i&&!ids.includes(i))ids.push(i);}));
const used=new Set();
for(const n of ids){


const one=all.find((r)=>r.pairs&&r.pairs.length&&r.pairs.every(([i])=>i===n));
if(one){take(one);used.add(one);continue;}
const sh=all.find((r)=>r.pairs&&!used.has(r)&&r.pairs.some(([i])=>i===n))||all.find((r)=>r.pairs&&r.pairs.some(([i])=>i===n));
if(!sh){const own=all.find((r)=>!r.pairs&&r.id===n);if(own){take(own);used.add(own);}continue;}
const c={...sh,cid:used.has(sh)?sh.cid+"@"+n:sh.cid,id:n,pairs:sh.pairs.filter(([i])=>i===n)};
if(take(c,sh))used.add(sh);
}
all.filter((r)=>r.pairs&&!used.has(r)).forEach((r)=>take(r));
all.filter((r)=>!r.pairs).forEach((r)=>{if(!cov.has(key(r)))take(r);});
all.forEach((r)=>{if(!used.has(r))take(r);});
return pick.sort((a,b)=>all.indexOf(src.get(a))-all.indexOf(src.get(b)));
}




const FT_DAY=5;
let ftStop=null;
function screenFull(dayTask){
if(!Engine.prepActive(state))return screenHome();
const F=ftState(),n=F.rows.length,part=dayTask&&n-F.i>FT_DAY?FT_DAY:0;
if(F.done&&F.i>=n)return ftGrid();
h(`${brand}<div class="eyebrow">Jour J · test complet</div><h2>Test complet de l'évaluation</h2>
  <div class="card stack"><p>${part?`Aujourd'hui : <b>${part} questions</b> (le test en compte ${n}), <b>une par ligne « Je sais… »</b> de ton évaluation, au niveau d'une vraie évaluation.`:`${n} questions, <b>une par ligne « Je sais… »</b> de ton évaluation, au niveau d'une vraie évaluation.`}</p> <!-- 30.11 soir : plus d'estimation de temps (décision de l'enseignant : trop fluctuant entre élèves) -->
  <p class="small muted">${part?"La suite du test se fait quand tu veux, dans Jour J : tu reprendras à la question suivante.":"Tu peux t'arrêter quand tu veux (« Faire une pause ») : tu reprendras là où tu en étais."} À faire une fois, quelques jours avant l'évaluation : il te montre où tu peux encore progresser.</p>
  ${F.i>0?`<p class="small"><b>Déjà fait : ${F.i} sur ${n}</b>.</p>`:""}</div>
  <button class="btn-primary btn-big" id="ftgo">${F.i>0?"Reprendre (question "+(F.i+1)+" sur "+n+")":"Commencer"}</button>
  ${F.i>0?'<button class="btn-ghost" id="ftnew">Recommencer depuis le début</button>':""}
  <button class="btn-ghost" id="back">Retour</button>`);
document.getElementById("ftgo").onclick=()=>{ftStop=part?F.i+part:null;ftNext();};
const nw=document.getElementById("ftnew");if(nw)nw.onclick=()=>{const G=ftState(true);ftStop=dayTask&&G.rows.length>FT_DAY?FT_DAY:null;save();ftNext();};
document.getElementById("back").onclick=()=>{ftStop=null;homeTab="test";screenHome();};
}
function ftNext(){
const F=ftState(),n=F.rows.length;
if(F.i>=n){ftStop=null;F.done=day();if(typeof prepMark==="function")prepMark("complet");save();return ftGrid(true);}
if(ftStop!==null&&F.i>=ftStop){
ftStop=null;if(typeof prepMark==="function")prepMark("complet");save();
const ok=Object.values(F.res).filter((x)=>x===1).length;
h(`${brand}<div class="eyebrow">Jour J · test complet</div><h2>Étape du jour faite ✓</h2>
    <div class="card stack"><p>${F.i} questions sur ${n} : <b>${ok}</b> juste${ok>1?"s":""}.</p><p class="small muted">Il en reste ${n-F.i}. Reprends le test complet quand tu veux, dans Jour J : il te montrera où tu peux encore progresser.</p></div>
    <button class="btn-primary" id="fthome">Retour à l'accueil</button><button class="btn-ghost" id="ftmore">Continuer le test maintenant</button>`);
document.getElementById("fthome").onclick=()=>screenHome();
document.getElementById("ftmore").onclick=()=>ftNext();
return;
}
const row=F.rows[F.i],q=jjBuild(row,typeof isMA2==="function"&&isMA2(state.profile)?[3,2,1]:[2,3,1]);
if(!q){F.i++;save();return ftNext();}
F.lvs[row.cid]=q.d;(F.qid=F.qid||{})[row.cid]=q.id||row.id;save();
renderQuestion(q,{eyebrow:`Test complet · ${F.i+1} sur ${n} · ${esc(row.label)}<span class="pbar" aria-hidden="true"><i style="width:${Math.round((F.i/ n)*100)}%"></i></span>`,single:true,track:"fulltest",
pause:()=>{save();screenFull();},
onDone:(r)=>{F.res[row.cid]=r.solved?1:0;Engine.recordTest(state,q.id||row.id,q.d,F.res[row.cid],q);F.i++;save();},
onNext:()=>ftNext()});
}


function ftGrid(fresh){
const F=ftState(),ok=F.rows.filter((r)=>F.res[r.cid]===1),bad=F.rows.filter((r)=>F.res[r.cid]===0);
h(`${brand}<div class="eyebrow">Jour J · test complet${F.done?" du "+ddmm(F.done):""}</div><h2>${bad.length?`${ok.length} sur ${ok.length+bad.length} : tu peux aller plus loin`:"Tout est réussi !"}</h2>
  <div class="card flat at-grid at-res"><div class="at-row at-head"><span class="at-l">Je sais…</span><span class="at-c">Test</span></div>
  ${F.rows.map((r)=>`<div class="at-row"><span class="at-l">${jjLabel(r)}<span class="at-m small muted">${esc(nLabel((F.qid&&F.qid[r.cid])||r.id))}</span></span><span class="at-c">${atCell(F.res[r.cid]===1?2:F.res[r.cid]===0?0:undefined)}</span></div>`).join("")}</div>
  <div class="card stack"><p><b>${ok.length}</b> juste${ok.length>1?"s":""} sur ${ok.length+bad.length}</p><p class="small muted">Ce n'est pas une note : les lignes ✗ sont celles où tu peux encore progresser avant l'évaluation.</p></div>
  ${bad.length?`<div class="card flat stack"><h3>Pour aller plus loin</h3>${bad.map((r)=>`<div class="small">✗ ${esc(r.label)}</div>`).join("")}
    <button class="btn-primary" id="ftrev">Réviser ces lignes maintenant</button></div>`:""}
  <div class="row"><button class="btn-ghost" id="ftnew">Refaire le test complet</button><button class="btn-ghost" id="home">Retour</button></div>`);
if(fresh&&!bad.length)burst();
const rv=document.getElementById("ftrev");
if(rv)rv.onclick=()=>{session={plan:bad.flatMap((r)=>[((F.qid&&F.qid[r.cid])||r.id)+"|"+(r.lv||F.lvs[r.cid]||2)]).slice(0,8),i:0,score:0,answered:0,start:Date.now(),elo0:state.elo.r,ids:new Set(),prep:true};nextQuestion();};
document.getElementById("ftnew").onclick=()=>{ftState(true);save();screenFull();};
document.getElementById("home").onclick=()=>{homeTab="test";screenHome();};
}




const HINTS={
prio:"D'abord les parenthèses, puis les puissances, puis × et :, enfin + et −.",
rel:"Moins par moins donne plus. Et attention : −3² = −9, alors que (−3)² = 9.",
fracadd:"Mets les fractions au même dénominateur avant d'additionner les numérateurs.",
fracmul:"Multiplie les numérateurs entre eux et les dénominateurs entre eux. Diviser, c'est multiplier par l'inverse.",
pct:"\\(p\\,\\%\\) de \\(N\\), c'est \\(\\frac{p}{100} \\times N\\). Une hausse de \\(p\\,\\%\\) multiplie par \\(\\left(1 + \\frac{p}{100}\\right)\\).",
puiss:"aᵐ · aⁿ = aᵐ⁺ⁿ et (aᵐ)ⁿ = aᵐⁿ. Une puissance négative est un inverse.",
sci:"Notation scientifique : a · 10ⁿ avec 1 ≤ a < 10. Compte de combien de rangs la virgule se déplace.",
rac:"Cherche le plus grand carré qui divise le nombre : √72 = √(36 · 2) = 6√2.",
valnum:"Remplace la lettre par le nombre entre parenthèses, puis respecte les priorités.",
reduire:"Regroupe les termes de même nature : les x², les x, les nombres.",
distrib:"Chaque terme de la première parenthèse multiplie chaque terme de la seconde.",
idrem:"(a + b)² = a² + 2ab + b² : n'oublie pas le double produit 2ab.",
factor:"Cherche d'abord un facteur commun, puis une identité remarquable.",
eq1:"Fais la même opération des deux côtés pour isoler x.",
eq2:"Un produit est nul si l'un de ses facteurs est nul : résous chaque facteur = 0.",
prop:"Calcule d'abord pour 1 (passage à l'unité), puis multiplie.",
vitesse:"v = d / t. Attention aux unités : 1 h = 60 min, et 1 m/s = 3,6 km/h.",
echelle:"Longueurs \\(\\times k\\), aires \\(\\times k^2\\), volumes \\(\\times k^3\\).",
aires:"Triangle : b·h/2 ; trapèze : (B + b)·h/2 ; disque : π·r².",
pyth:"Hypoténuse² = somme des carrés des deux autres côtés.",
vol:"Prisme : base × hauteur ; pyramide et cône : base × hauteur / 3.",
thales:"Écris les trois rapports égaux AD/AB = AE/AC = DE/BC, puis utilise les deux utiles.",
affine:"f(x) = ax + b : a est la pente, b l'ordonnée à l'origine.",
eq3:"Mets x en évidence, puis factorise ce qui reste.",
eq2disc:"Δ = b² − 4ac ; si Δ > 0, x = (−b ± √Δ) / 2a ; si Δ < 0, aucune solution.",
sys2:"Additionne ou soustrais les équations pour éliminer une inconnue, ou isole-la et remplace.",
fimg:"Image : remplace x par le nombre. Préimage : résous f(x) = valeur.",
f2:"Sommet : \\(x = -\\frac{b}{2a}\\), puis calcule \\(f\\) en ce point. Zéros : \\(f(x) = 0\\).",
inter:"Les graphes se coupent là où f(x) = g(x) : mets tout d'un côté et résous.",
angles:"L'angle au centre vaut le double de l'angle inscrit qui intercepte le même arc.",
euclide:"Hauteur : h² = p · q. Euclide : cathète² = projection · hypoténuse.",
trigo:"SOH CAH TOA : sin = opposé/hypoténuse, cos = adjacent/hypoténuse, tan = opposé/adjacent.",
cart:"Distance : \\(\\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}\\). Milieu : moyenne des coordonnées. Pente : \\(\\frac{\\Delta y}{\\Delta x}\\).",
recip:"\\((f \\circ g)(x) = f(g(x))\\) : calcule d'abord \\(g\\). Réciproque : résous \\(y = f(x)\\) pour \\(x\\).",
sinlaw:"Sinus : a / sin α = b / sin β. Cosinus : c² = a² + b² − 2ab·cos γ.",
expo:"Écris les deux membres comme puissances de la même base, puis égale les exposants.",
log:"\\(\\log_b(x) = y\\) signifie \\(b^y = x\\). Pour résoudre \\(b^x = c\\) : x = ln c / ln b.",
absval:"|A| = b (b ≥ 0) donne A = b ou A = −b. Une valeur absolue n'est jamais négative.",
ineq:"Comme une équation, mais on retourne le signe en multipliant ou divisant par un négatif.",
trigcercle:"180° = π rad. Sur le cercle trigonométrique, le point a pour coordonnées (cos α ; sin α).",
trigeq:"Sur [0° ; 360°[ : sin x = s donne x et 180° − x ; cos x = c donne x et 360° − x.",
stats:"Moyenne : somme / effectif. Médiane : valeur du milieu de la série triée. Écart-type : √(moyenne des carrés des écarts).",
};
if(typeof HINTS_EXTRA!=="undefined")Object.assign(HINTS,HINTS_EXTRA);


const STATE_V=2;
const Store={
key:"5m2m.v1",
load(){try{return JSON.parse(localStorage.getItem(this.key))||null;}catch(e){return null;}},
save(s){try{localStorage.setItem(this.key,JSON.stringify(s));}catch(e){}},
clear(){try{localStorage.removeItem(this.key);}catch(e){}},
};

const day=(d=new Date())=>d.toISOString().slice(0,10);
const addDays=(s,n)=>{const d=new Date(s+"T12:00:00");d.setDate(d.getDate()+n);return day(d);};
const INTERVALS=[0,1,3,7,14,30];

const FR_DOMAINS={NC:"Nombres et calculs",OGD:"Organisation et gestion de données, fonctions",GM:"Grandeurs et mesures",EG:"Espace et géométrie",AP:"Algorithmique et programmation"};
function frDomain(id){
const n=NOTIONS.find((x)=>x.id===id)||{},L=n.label||"";
if(/algorithm|programm/i.test(L))return"AP";
if(/diagramme|moyenne|médiane|statist|probab|proportion|pourcentage|fonction|graphique|tableau|échelle|vitesse|débit|grandeurs quotients/i.test(L))return"OGD";
return{no:"NC",fa:"NC",gm:"GM",es:"EG"}[n.theme]||"NC";
}


const frYearOf=(k)=>(!k||k==="2AU"?null:k[0]==="C"?{6:[6,"6e"],5:[7,"5e"],4:[8,"4e"],3:[9,"3e"]}[k[1]]||null:{2:[10,"2nde"],1:[11,"1re"],T:[12,"Tle"]}[k[0]]||null);



const CALC_FAM={"arith-geo":"ag","suite-auxiliaire":"ag","borne-majorant":"ag","borne-minorant":"ag","majorant-affine":"ag","conjecture-arithmetico":"ag",
"heredite-geometrique":"ag",doses:"sg",balle:"sg","point-fixe":"pfr"};
const calcFam=(q)=>(q&&q.ctx&&/^(suitelim|recurrence|suitedef|suitegeo|suitearith|suiteslim|limsuite)/.test(String(q.code||q.id||""))?CALC_FAM[q.ctx]||(/^majorant-racine/.test(q.ctx)?"pfr":null):null);
const TARGET={drill:-300,app:-100,defi:80,defi4:80,rev:-150};




const PLUS_DEFI_ELO=130;


const plusDefiElo=(st)=>(st&&st.profile&&st.profile.plusDefi&&!Engine.struggling(st)?PLUS_DEFI_ELO:0);





const ADAPT={win:16,min:8,low:0.55,aim:0.7,high:0.85,down:20,up:10,lo:-300,hi:120,floor:-150};


const PREV_PEN=2;
const KIND_LABEL={drill:"⚡ Automatisme",app:"🧩 Application",defi:"🏔️ Défi",rev:"🧠 Révision",rem:"🧱 Une base à consolider",cause:"🔎 D'où venait ton erreur"};




const arrExpr=(txt,sp)=>[...String(txt).matchAll(/\\\((.*?)\\\)/gs)].some((m)=>m[1].split(/=|\\approx|<|>/).some((t)=>{
let e=t.replace(/\\text\{'\}/g,"").replace(/\{,\}/g,".").replace(/\\left|\\right|\\[,;! ]/g,"").replace(/\\cdot|\\times/g,"*").replace(/\\div/g,"/").replace(/\\pi/g,"pi");
for(let k=0;k<4;k++)e=e.replace(/\\sqrt\{([^{}]*)\}/g,"sqrt($1)").replace(/\\d?frac\{([^{}]*)\}\{([^{}]*)\}/g,"(($1)/($2))").replace(/\^\{([^{}]*)\}/g,"^($1)");
e=e.trim();if(!e||/^[-\d.\s]+$/.test(e)||/\\/.test(e))return false;
try{const x=Expr.parse(e);if(Expr.vars(x).size)return false;const v=Expr.evaluate(x);return isFinite(v)&&Math.abs(v-sp.value)<=sp.round*0.6&&Math.abs(v-sp.value)>1e-12;}catch(er){return false;}}));
const PREREQ={eq1:["rel","valnum"],eq2:["factor","eq1"],eq2disc:["eq2fact","rel"],eq2fact:["factor"],fracadd:["fracsimp","arith"],fracmul:["fracsimp"],
fracops:["fracadd","fracmul","rel"],pyth:["carres","rac"],pythfig:["pyth"],pythrec:["pyth"],thales:["prop"],affine:["valnum","rel"],factor:["distrib","idrem","arith"],
idrem:["distrib","monomes"],sys2:["eq1"],trigo:["prop"],pct:["prop"],pctvar:["pct"],ineq:["eq1"],domaine:["eq1"],f2:["eq2"],probeq:["eq1"],eqfrac:["fracadd","eq1"],
reduire:["rel"],distrib:["rel"],sci:["puiss"],scicalc:["sci"],monomes:["puiss"],racenc:["rac"],valnum:["prio","rel"],rel:["prio"],fracsimp:["arith"],
sysineq:["ineq"],ineqfrac:["ineq"],eqirr:["eq2disc"],absval:["eq1"],trinfact:["eq2disc"],vol:["aire2"],echelle:["prop"],

tauxvar:["fimg"],nbderive:["tauxvar"],derivref:["puiss"],derivregles:["derivref"],derivprodquot:["derivregles"],derivcomp:["derivregles","compo"],
tangente:["nbderive","droites"],variations:["derivregles","ineq2"],optimderiv:["variations"],

ineqpoly:["polyfact","ineqfrac"],

vect3d:["vecteurs"],colin:["vect3d"],droite3d:["vect3d"],plans:["droite3d"],posrel:["plans"],pscal3d:["vect3d"],distances:["pscal3d","plans"],sphere:["plans","pscal3d"],

limites:["fracrat","factor"],limitinf:["limites"],asymptotes:["limitinf","fracrat"],continuite:["limites","morceaux"],
derivseconde:["derivregles"],etudefct:["variations","asymptotes"],combi:["denombr"],probaxiomes:["proba"],probarbre:["probaxiomes"],

primitives:["derivregles"],integrale:["primitives"],aireint:["integrale"],volrev:["integrale"],lnexp:["log","derivcomp"],croissance:["expo","log"],
condbayes:["proba"],varalea:["proba"],binomiale:["varalea"],

derivth:["continuite","nbderive"],pvect:["pscal3d"],syslin:["matrices"],bases:["matrices","vect3d"],bayes:["condbayes"],

geoesp:["pythfig","trigo"],densite:["integrale","varalea"],approxnorm:["binomiale","normale"],graphefct:["fimg"],ineqgraph:["ineqpoly","inter"],

isom:["symetries"],ensco:["relrep","fracconv"],numer:["decread"],fctlec:["repere","proptab"],litconv:["valnum","distrib"],

litecr:["monomes","rel"],litinterp:["litelab","valnum"],litequiv:["valnum","distrib"],
repere3d:["pythfig","vol"],cercle6:["disque"],bissec6:["angtri"],filtre6:["diagr"],tabform5:["valnum"],hauteurs5:["aire1"],
cplxalg:["eq2disc"],cplxtrig:["cplxalg","trigexact"],cplxeq:["cplxtrig","eq2disc"],suitegeom:["expo","log"],serie:["suitegeom","limitinf"],
intparties:["integrale","derivprodquot"],intsubst:["integrale","derivcomp"],etudelnexp:["lnexp","variations"],eqdiff:["croissance","primitives"],

tradalg:["tradexpr","valnum"],contrex:["divcrit","premiers"],demoalg:["tradalg","litelab","distrib"],implication:["contrex","divcrit"],ratden:["rac","idrem"],racprop:["rac"],fracper:["fracops"],

eqabs:["eq1"],eqbic:["eq2disc"],eqirrmp:["eq2disc"],eqratmp:["fracrat","eq2disc"],puisrat:["puiss","rac"],logdef:["puiss"],logprop:["logdef"],
eqexp:["logdef"],eqlog:["logprop"],croissexp:["eqexp"],volmp:["pyth"],similmp:["volmp"],
coordmp:["pyth"],vectmp:["coordmp"],scalmp:["vectmp"],droiteparam:["vectmp"],ineqmp:["eq1","eq2disc"],fctmp:["fimg"],polymp:["factor","eq2disc"],
sinusmp:["trigfn"],explogfn:["eqexp","logdef"],

projmp:["scalmp"],pvectmp:["scalmp"],posdroites:["droiteparam"],fratmp:["fracrat","ineqmp"],matrices:["sys2"],translin:["matrices"],appllin:["translin"],normale:["varalea","statdesc"],statdesc:["varalea"],stats:["diagr"],quartiles:["diagr"],litelab:["tradexpr"],parenth:["rel","reduire"]};

const UPC=["demoalg","droitesinter","arith","rel","fracops","puiss","sci","racprop","tabval","eq1","eqfrac","formule","probeq","affine","ineq","sysprob",
"reduire","monomes","parenth","distrib","idrem","factor","eq2","simil","thales","pyth","pythfig","pythrec","geocomb","angles","angtri","cercthales"];
const UPC_MIN={fracper:3};




const HORS_MA1={asymptotes:[/oblique/i],etudefct:[/oblique/i]};



const isMA2=(p)=>!!(p&&p.system==="CH"&&p.track!=="mp"&&p.grade>=12&&p.niv==="R");
const MA2_ELO=65;



const HORS_MP={droitesrem:["inscrit","orthocentre"]};







const HINT_MARKERS=[
[/tangente/i,/tangent/i],
[/cubique|∛|\bcubes?\b/i,/sqrt\[3\]|cubique|\bcubes?\b|\^\{?3\b|³|∛|volume/i],
[/\bmilieu/i,/milieu/i],
[/angle au centre/i,/centre/i],
[/correspondants|alternes/i,/parallèle|∥|\\parallel|correspondant|alterne/i],
[/opposés par le sommet/i,/sommet|sécantes|se coupent|se croisent|opposé/i],
[/période de \d|période :/i,/période|périodique|\\overline|\\ldots|…|\.\.\./i],
[/√\(a \+ b\)/,/(sqrt|√)[\s\S]*\+|\+[\s\S]*(sqrt|√)/],
[/romain|IV = 4/i,/romain|\b[IVXLCDM]{2,}\b/],
[/poignées de main|pour des paires/i,/poignée|paire|match|rencontre|diagonale|segment|duo|binôme|deux à deux/i],
[/au moins un/i,/au moins/i],
[/heures décimales|1 h 45/i,/\bh\b|\bmin\b|minute|heure|durée/i],
[/1 L = |\bcL\b|litre/i,/\bL\b|litre|\bcL\b|\bdL\b|\bmL\b|contenance|capacité/i],
[/boule : V|sphère : A/i,/boule|sphère|bille|ballon|globe|balle/i],
[/pyramide et cône :/i,/pyramide|cône|cornet/i],
[/pour revenir au départ/i,/avant|initial|départ|ancien|d'origine/i],
[/variations successives/i,/puis|successi|deux hausses|deux baisses|ensuite|chaque année|ans\b|années/i],
[/exposant négatif/i,/\^\{?[-−]|exposant négatif|inverse/i],
[/pour une préimage|antécédent/i,/antécédent|préimage|pour quel|quelle valeur de/i],
[/masse volumique|ρ/i,/masse volumique|densité|ρ|kg\/|g\/cm/i],
[/débit/i,/débit|par minute|par seconde|par heure|L\/min|\/h\b|\/s\b|robinet|pompe|remplir|vider/i],
[/km\/h → m\/s|3,6/i,/km\/h|m\/s/i],
[/pour cent = sur 100/i,/%|pour ?cent/i],
[/agrandissement de rapport/i,/multipli|agrandi|réduction|rapport|échelle/i],
[/racines semblables|on additionne seulement/i,/\+|somme|−|-/],

[/centre de gravité/i,/gravité|médiane/i],
[/cercle circonscrit/i,/circonscrit/i],
[/\bPente\b/,/pente|coefficient directeur|tangente|Δ|droite/i],
[/^Distance :/,/distance|longueur|périmètre|rayon|cercle/i],
[/diagonales qui se coupent|diagonales d'un|diagonales sont/i,/diagonale/i],
];
function hintFit(h,q){
if(typeof h!=="string"||!q)return h;
const parts=h.split(/(?<=[.?!])\s+/);
if(parts.length<2)return h;
const ctx=[q.q,q.sol,...((q.guide||[]).map((g)=>g.ask)),...((q.parts||[]).map((p)=>p.label))].join(" ");
const keep=parts.filter((s)=>HINT_MARKERS.every(([m,need])=>!m.test(s)||need.test(ctx)));
return keep.length?keep.join(" "):h;
}




const HINT_VAR={

probaxiomes:[[/^de-truque/,"Les faces ne sont pas équiprobables : appelle p la probabilité d'une face ordinaire, exprime les autres avec p, puis utilise que la somme des six probabilités vaut 1."]],

eqfrac:[[/^diviser$/,"Divise les deux membres par le nombre devant la parenthèse, puis isole x."]],
relrep:[[/^v27-rel-(gauche|alti)$/,"Sur la droite graduée, la distance entre deux nombres est le plus grand moins le plus petit ; à gauche, on soustrait."],
[/^v27-rel-plongeurs$/,"Calcule d'abord la distance entre les deux nombres (le plus grand moins le plus petit), puis prends-en la moitié."],
[/^v27-rel-tiers$/,"Calcule la longueur du segment (le plus grand moins le plus petit), divise-la en parts égales, puis pars de l'extrémité gauche."],
[/^v27-(entre|voisin)$/,"Place les nombres sur une droite graduée et compte les entiers ; « strictement » exclut les bornes."]],

tabval:[[/^(lineaire-tableau|situation-coef|expr-tableau|pourcent)$/,"Linéaire : \\(a = f(x) \\div x\\), le même quotient dans tout le tableau. Affine : \\(a\\) = différence des images ÷ différence des \\(x\\), et \\(b = f(0)\\)."],
[/^(antecedent|deux-antecedents|antecedent-hors)$/,"Le nombre \\(x\\) qui a pour image \\(k\\) vérifie \\(f(x) = k\\) : résous cette équation."]],
fctlec:[[/^type-(graphe|tableau)$/,"Droite par l'origine : linéaire ; autre droite : affine ; horizontale : constante ; parabole : quadratique."]],
affine:[[/^(antecedent|f-sup-g-droites)$/,"Le nombre qui a pour image \\(k\\) : résous \\(ax + b = k\\). Comparer \\(f(x)\\) et \\(g(x)\\) : résous l'inéquation \\(f(x) \\le g(x)\\)."],[/^(coef-expr|type-fonction)$/,"Écris \\(f(x) = ax + b\\) : la pente est le coefficient de \\(x\\), avec son signe ; \\(b\\) est le terme constant."]],
sci:[[/^(produit|somme|quotient|calc-carre)$/,"Nombres devant ensemble, puissances de 10 ensemble (on additionne ou on soustrait les exposants) ; pour une somme, d'abord le même exposant."],[/^(mg|nm|um|km6|dist-km|conv-vitesse)$/,"Écris le préfixe en puissance de 10 (milli = 10⁻³, micro = 10⁻⁶, nano = 10⁻⁹, kilo = 10³), puis remets le nombre devant entre 1 et 10."],[/^(cm2|km2|mm2)$/,"Unité d'aire : la puissance de 10 du préfixe est élevée au carré (1 cm² = 10⁻⁴ m²)."],[/^(km3|cm3|dm3)$/,"Unité de volume : la puissance de 10 du préfixe est élevée au cube (1 cm³ = 10⁻⁶ m³)."]],
vitesse:[[/-(ar|2t)$/,"Vitesse moyenne = distance totale ÷ durée totale, pas la moyenne des vitesses : calcule d'abord la durée de chaque partie."]],
eq1:[[/^(cas-zero|cas-aucune|cas-tous|impossible|indeterminee|cas-identite)$/,"Si les \\(x\\) disparaissent : égalité fausse → aucune solution ; égalité vraie → tous les nombres."],
[/^(carres1|carres-elimines|carres-simples|carres-deux|identites|carre-mots)$/,"Développe chaque membre : les \\(x^2\\) des deux côtés s'éliminent, il reste une équation du premier degré."]],
fracadd:[[/^(jardin|budget|pied|manquant|manquant-neg)$/,"Le tout vaut 1 : additionne les fractions connues, puis calcule 1 moins cette somme."]],
rel:[
[/^addition$/,"Même signe : on additionne les distances à zéro et on garde le signe ; signes contraires : on les soustrait, et le résultat prend le signe du nombre le plus éloigné de zéro."],
[/^temperature$/,"Une hausse s'ajoute, une baisse se soustrait : avance ou recule sur l'axe des nombres, en passant par zéro."],
[/^moins-negatif$/,"Soustraire un nombre, c'est ajouter son opposé : a − (−b) = a + b."],
[/^(suite|dec-somme)$/,"Remplace chaque soustraction par l'addition de l'opposé, puis regroupe les positifs d'un côté et les négatifs de l'autre."],
[/^moyenne$/,"Additionne toutes les valeurs avec leur signe, puis divise par le nombre de valeurs."],
[/^(produit|division|prod-signes|dec-rel|dec-produit|dec-division2?|signe-produit)$/,"Même signe : produit (ou quotient) positif ; signes contraires : négatif. Avec plusieurs facteurs, compte les signes −."],
[/^gauche-droite$/,"· et : ont la même priorité : on calcule de gauche à droite, avec la règle des signes."],
[/^fraction-rel$/,"Calcule séparément le numérateur et le dénominateur, puis divise avec la règle des signes."],
[/^(priorite|eval-prio|crochets|imbrique)$/,"D'abord l'intérieur des parenthèses (des plus intérieures aux crochets), puis · et :, enfin + et − ; garde le signe de chaque nombre."],
[/^puiss/,"\\((-a)^2\\) : l'exposant porte sur \\(-a\\) ; \\(-a^2\\) : seulement sur \\(a\\), le − reste devant. Exposant pair : positif ; impair : le signe reste."],
[/^valeur-/,"Remplace chaque lettre par sa valeur entre parenthèses, puis respecte les priorités : puissances, puis · et :, puis + et −."],
[/^placer-par$/,"Essaie les placements possibles des parenthèses et recalcule chaque fois en respectant les priorités."],
],
proba:[
[/^(ampoules|tombola)$/,"Combien de cas réalisent l'événement demandé ? Divise par le nombre total de cas (ou utilise 1 − P du contraire)."],
[/^(contraire4|somme-un|osselet)$/,"Les probabilités de toutes les issues possibles ont pour somme 1."],
[/^(de-|cartes$|mot$|issues$|urne$|vocab)/,"Compte les cas favorables, puis divise par le nombre de cas possibles (tous équiprobables)."],
[/^cible$/,"Probabilité d'atteindre une zone = aire de la zone ÷ aire totale de la cible."],
[/^(frequence|freq-|estimer)/,"Fréquence = nombre de fois où l'événement s'est produit ÷ nombre d'essais ; sur beaucoup d'essais, elle se rapproche de la probabilité."],
[/^(vrai-faux|echelle-proba)/,"Une probabilité est entre 0 (impossible) et 1 (certain) ; ½ : une chance sur deux."],
[/^au-moins/,"« Au moins un » : calcule plutôt la probabilité de l'événement contraire (« aucun »), puis fais 1 − P."],
[/^(somme|produit)$/,"Deux dés : 36 issues équiprobables ; compte dans le tableau les cases qui conviennent."],
[/^(pieces|deux-enfants)$/,"Fais l'arbre (2 branches à chaque étage) : toutes les issues sont équiprobables ; compte celles qui conviennent."],
[/^(remise|urne-remise|nombres-proba)$/,"Avec remise, le 2e tirage se fait dans les mêmes conditions que le 1er : on multiplie les probabilités le long d'un chemin de l'arbre."],

[/^sans-remise-2e$/,"Sans remise, il reste une boule de moins au 2e tirage. Si le résultat du 1er tirage est déjà connu, on lit seulement la branche du 2e tirage qui en part."],
[/^sans-remise/,"Sans remise, il reste une boule de moins au 2e tirage : on multiplie les probabilités le long du chemin."],
[/^meme-couleur$/,"Plusieurs chemins réalisent l'événement : calcule chacun (produit le long du chemin), puis additionne."],
[/^(tableau|venn|defauts)/,"Lis l'effectif (ou le pourcentage) de l'événement, puis divise par le total ; avec « ou », ne compte pas deux fois ceux qui sont dans les deux."],
[/^urne-ajout$/,"Écris la nouvelle probabilité avec l'inconnue (au total aussi), puis résous l'équation."],
[/^strategie$/,"Calcule la probabilité de réussir avec chaque choix, puis compare."],
],
divcrit:[
[/-3$/,"Par 3 : la somme des chiffres doit être un multiple de 3."],
[/-9$/,"Par 9 : la somme des chiffres doit être un multiple de 9."],
[/-6$/,"Par 6 : il faut être pair (divisible par 2) et divisible par 3 (somme des chiffres)."],
[/-4$/,"Par 4 : regarde seulement le nombre formé par les deux derniers chiffres."],
[/-25$/,"Par 25 : le nombre se termine par 00, 25, 50 ou 75."],
[/^compte-15$/,"Par 3 et par 5 : il se termine par 0 ou 5, et la somme de ses chiffres est un multiple de 3."],
[/^(plus-petit|compte-intervalle)/,"Divisible par des nombres premiers entre eux = divisible par leur produit : cherche les multiples de ce produit."],
[/^conjonction$/,"Ils repartent ensemble après une durée multiple des deux périodes : cherche le plus petit multiple commun."],
[/^engrenage$/,"Les dents marquées se retrouvent après un nombre de dents multiple des deux nombres de dents : cherche le plus petit multiple commun."],
],
racprop:[
[/^(simplifier|extraire-grand)$/,"Cherche le plus grand carré parfait qui divise le nombre sous la racine : \\(\\sqrt{a^2 \\cdot b} = a\\sqrt{b}\\)."],
[/^extraire-cubique/,"Cherche le plus grand cube parfait qui divise le nombre : \\(\\sqrt[3]{a^3 \\cdot b} = a\\sqrt[3]{b}\\) (le signe reste)."],
[/^encadrer-cubique/,"Cherche les deux cubes d'entiers consécutifs qui entourent le nombre (10³ = 1 000, 20³ = 8 000…) ; s'il est négatif, encadre son opposé puis remets le signe : l'ordre s'inverse."],
[/^somme/,"Simplifie chaque racine, puis additionne seulement les racines semblables (même nombre sous la racine)."],
[/^(produit-radicaux|produit-cubique|quotient|quotient-radicaux|prod-quot)$/,"\\(\\sqrt{a} \\cdot \\sqrt{b} = \\sqrt{a \\cdot b}\\) et \\(\\sqrt{a} \\div \\sqrt{b} = \\sqrt{a \\div b}\\) : regroupe sous une seule racine, puis simplifie."],
[/^carre-radical$/,"\\((a \\sqrt{b})^2 = a^2 \\cdot b\\)."],
[/^(carree-cubique|racine-cubique-neg)$/,"Racine carrée : le nombre positif dont le carré vaut le nombre ; racine cubique : le nombre dont le cube vaut le nombre (elle garde le signe)."],
[/^(dev-carre2?|produit-somme|aire-conj)$/,"Développe comme avec des lettres (identités remarquables), en sachant que \\((\\sqrt{a})^2 = a\\)."],
[/^(diag-carre|hauteur)$/,"Pythagore donne le carré de la longueur ; écris ensuite sa racine sous la forme \\(a\\sqrt{b}\\)."],
],
rac:[
[/^(carre-parfait|racine-decimal)$/,"Cherche le nombre positif dont le carré donne le nombre sous la racine."],
[/^racine-fraction$/,"\\(\\sqrt{\\frac{a}{b}} = \\frac{\\sqrt{a}}{\\sqrt{b}}\\) : prends la racine du numérateur et celle du dénominateur."],
[/^(racine-cubique|arete-)/,"Racine cubique : quel nombre, multiplié trois fois par lui-même, donne ce nombre ? (Volume d'un cube = arête³.)"],
[/^(carrelage|jardin|terrain|arrondi-mm)$/,"L'aire d'un carré est côté² : le côté est la racine carrée de l'aire."],
[/^perimetre-/,"Le côté est la racine carrée de l'aire (dans la bonne unité) ; le périmètre vaut 4 côtés."],
[/^cube-aire$/,"L'arête est la racine cubique du volume ; l'aire totale compte 6 faces carrées."],
[/^(deux-carres|meme-aire)/,"Calcule d'abord l'aire du carré cherché, puis prends sa racine carrée."],
[/^encadrer$/,"Cherche les deux carrés parfaits consécutifs qui encadrent le nombre."],
[/^erreur$/,"\\(\\sqrt{a + b}\\) n'est pas \\(\\sqrt{a} + \\sqrt{b}\\) : calcule d'abord sous la racine."],
[/^rac-calc$/,"Touche √ de la calculatrice, puis arrondis au centième."],
],
carres:[
[/^(carre|cube-dec)$/,"Le carré d'un nombre, c'est ce nombre multiplié par lui-même ; un décimal au carré a deux fois plus de décimales."],
[/^(racine|carre-3chiffres|def-racine|aire|chaises|potager)$/,"Cherche le nombre positif dont le carré vaut ce nombre (pense aux carrés de 1 à 20)."],
[/^decimal/,"La racine carrée d'un décimal a deux fois moins de décimales que lui."],
[/^cube$/,"Racine cubique : quel nombre, multiplié trois fois par lui-même, donne ce nombre ?"],
[/^cube-/,"L'arête est la racine cubique du volume ; l'aire totale compte 6 faces carrées."],
[/^(somme-carres|racine-somme)$/,"Calcule d'abord sous la racine (les carrés, puis leur somme), et seulement ensuite la racine."],
[/^(encadrer|carre-parfait)$/,"Liste les carrés parfaits voisins et compare."],
[/^perim-carre$/,"Le côté est la racine carrée de l'aire ; le périmètre vaut 4 côtés."],
],
angles:[

[/^para-triangle$/,"h ∥ (BC) : en A, l'angle entre h et [AB] est alterne-interne avec l'angle ABC. Les trois angles en A forment un angle plat."],
[/^chaine-cercle$/,"OA = OB = OC (rayons) : les triangles AOB et BOC sont isocèles. L'angle au centre BOC vaut le double de l'angle inscrit BAC."],
[/^(alternes|co-internes|correspondants|alternes-externes|deux-etapes|equation(?!-cercle)|paralleles-ou-non|chaine-proprietes|para-)/,"Avec deux parallèles : angles correspondants et alternes-internes égaux ; deux angles entre les parallèles, du même côté de la sécante, supplémentaires (180°)."],
[/^(plat|plat-trois|adjacent)$/,"Des angles adjacents qui forment un angle plat ont pour somme 180°."],
[/^oppose$/,"Deux angles opposés par le sommet sont égaux."],
[/^propriete$/,"Regarde la position des deux angles : un sommet commun ? un côté commun ? forment-ils ensemble un angle plat ?"],
[/^tri-exterieur$/,"L'angle extérieur et l'angle intérieur voisin forment un angle plat ; la somme des angles du triangle vaut 180°."],
[/^(iso-rayons|isocele|inscrit-base|iso-bissectrice)$/,"Deux rayons sont égaux : le triangle est isocèle, ses angles à la base sont égaux ; la somme des angles vaut 180°."],
[/^(centre|inscrit|inscrit-obtus|meme-arc|meme-arc-tri|quadri-inscrit|chaine-cercle|chaine-diametre|equation-cercle|e91)$/,"Un angle inscrit vaut la moitié de l'angle au centre qui intercepte le même arc ; deux angles inscrits sur le même arc sont égaux."],
],
cercthales:[
[/^thales-sommet$/,"Le diamètre est l'hypoténuse : l'angle droit est au sommet en face du diamètre."],
[/^(cote|aire)$/,"C est sur le cercle de diamètre [AB] : angle droit en C. Pythagore, avec [AB] comme hypoténuse : BC² = AB² − AC²."],
[/^angle$/,"L'angle en C est droit (cercle de Thalès) : les deux autres angles ont pour somme 90°."],
[/^decoupe$/,"L'angle ACB est droit (cercle de Thalès) ; le rayon [OC] le coupe en deux parties."],
[/^sur-cercle$/,"C est sur le cercle de diamètre [AB] seulement si l'angle en C est droit : compare AC² + BC² et AB²."],
[/^long-cercle$/,"Pour que C soit sur le cercle, l'angle droit doit être en C : [AB] est l'hypoténuse, BC² = AB² − AC²."],
[/^rayon-circ$/,"Le centre du cercle circonscrit d'un triangle rectangle est le milieu de l'hypoténuse : calcule d'abord l'hypoténuse (Pythagore)."],
],
volcone:[
[/^pyr-apotheme$/,"La hauteur SO n'est pas donnée : calcule-la avec Pythagore dans le triangle SOM (OM = demi-côté), puis V = ⅓ · aire de la base · hauteur."],
[/^(pyr|pyrrect|pyrcube)$/,"Pyramide : V = ⅓ · aire de la base · hauteur."],
[/^(cone|cornet|erreur|cone-approx)$/,"Cône : \\(V = \\frac{1}{3} \\cdot \\pi r^2 \\cdot h\\), avec \\(r\\) le rayon (la moitié du diamètre)."],
[/^(conegen|rayon-depuis-g|generatrice)$/,"Rayon, hauteur et génératrice forment un triangle rectangle (la génératrice est l'hypoténuse) : Pythagore."],
[/^(boule|demiboule|boule-diam)$/,"Boule : \\(V = \\frac{4}{3} \\pi r^3\\), avec \\(r\\) le rayon (la moitié du diamètre)."],
[/^sphere$/,"Sphère (la surface) : \\(A = 4 \\pi r^2\\)."],
[/^sphere-aire-vol/,"De l'aire 4 π r², retrouve r ; puis V = ⁴⁄₃ π r³."],
[/(-k|^agrand-.*|^cube|^boule3)$/,"Agrandissement de rapport \\(k\\) : longueurs \\(\\times k\\), aires \\(\\times k^2\\), volumes \\(\\times k^3\\)."],
[/^(revolution|revol-diametre|coupe-axiale|sphere-boule)$/,"Imagine la figure qui tourne autour de l'axe : le côté sur l'axe devient la hauteur, l'autre côté le rayon."],
[/^section-distance$/,"Le rayon de la boule, le rayon de la section et la distance au centre forment un triangle rectangle : Pythagore."],
],
puiss:[
[/^(prod|pp|quot|quot-inv|quotneg|dix|mix|expo-relatifs|base-commune|dix-produit|manquant|egales-puiss|ecrire-p3|ecrire-puiss)$/,"Même base : produit → on additionne les exposants ; quotient → on les soustrait ; puissance d'une puissance → on les multiplie."],
[/^(negexp|fracneg|sommeneg|inverse-somme|p10dec|dixneg|ecrire-inv)$/,"Exposant négatif : \\(a^{-n} = \\frac{1}{a^n}\\) (l'inverse) ; pour une fraction, on la retourne."],
[/^signe$/,"Exposant impair : le signe − reste ; exposant pair : le résultat est positif."],
[/^(astuce|decomp|dix-mix)$/,"Regroupe les facteurs de même exposant : \\(a^n \\cdot b^n = (a \\cdot b)^n\\) ; cherche des produits qui donnent 10, ou une puissance de 10."],
[/^lettres/,"Traite chaque lettre séparément : additionne, soustrais ou multiplie ses exposants."],
[/^(mise-en-evidence|somme-egale)$/,"Des puissances qui s'additionnent : mets en évidence la plus petite (\\(a^n + a^n + a^n = 3 \\cdot a^n\\))."],
[/^puiss-frac$/,"\\(\\left(\\frac{a}{b}\\right)^n = \\frac{a^n}{b^n}\\)."],
[/^cmp10$/,"Compare d'abord les puissances de 10, puis les nombres devant."],
],
pctvar:[
[/^(hausse|quotidien)$/,"Augmenter de \\(t\\,\\%\\) : multiplier par \\(1 + \\frac{t}{100}\\)."],
[/^baisse$/,"Diminuer de \\(t\\,\\%\\) : multiplier par \\(1 - \\frac{t}{100}\\)."],
[/^(coefficient|coef-taux)$/,"Augmenter de \\(t\\) % = multiplier par \\(1 + \\frac{t}{100}\\) ; diminuer de \\(t\\) % = multiplier par \\(1 - \\frac{t}{100}\\)."],
[/^(avant-|tva-ht)/,"Pour retrouver la valeur de départ, on divise par le coefficient (on ne retire pas le même pourcentage)."],
[/^(successives|erreur|retour|depart2)$/,"Variations successives : la 2e porte sur la nouvelle valeur ; on multiplie les coefficients."],
[/^(taux|affaire)$/,"Taux de variation = (nouvelle valeur − ancienne) ÷ ancienne, en %."],
[/^tva-tva$/,"Prix TVA comprise = prix hors TVA · (1 + taux) : trouve d'abord le prix hors TVA."],
],
fracconv:[
[/^(f2d3?|mixte-dec)$/,"Fraction → décimal : divise le numérateur par le dénominateur (ou amène le dénominateur à 10, 100, 1000…)."],
[/^(d2f|p2f)$/,"Décimal ou pourcentage → fraction : sur 10, 100, 1000… (\\(t\\,\\% = \\frac{t}{100}\\)), puis simplifie."],
[/^(p2d|f2p3?)$/,"Pour cent = sur 100."],
[/^(per1|permixte|per-pct|per-quot)$/,"Période d'un chiffre : sur 9 ; de deux chiffres : sur 99. Écris d'abord chaque nombre en fraction."],
[/^compare3?$/,"Écris tous les nombres sous la même forme (décimale), puis compare."],
[/^(pct-de|pdefrac|pct-dec)$/,"\\(t\\,\\%\\) de \\(a\\) \\(= \\frac{t}{100} \\cdot a\\) : écris le pourcentage en fraction, puis calcule."],
[/^(sport|test)$/,"Pourcentage = part ÷ total · 100."],
[/^soldes$/,"Deux baisses successives : multiplie les coefficients (la 2e porte sur le nouveau prix)."],
[/^partie-entiere$/,"Divise : le quotient entier est la partie entière, le reste est le numérateur."],
],
simil:[
[/^(aire|kdepuisaire|aire-perimetre|erreur|aire-volume|maquette|aire-retour)$/,"Agrandissement de rapport \\(k\\) : longueurs \\(\\times k\\), aires \\(\\times k^2\\), volumes \\(\\times k^3\\)."],
[/^(cote|rapport|perimetre|carte|simi-rapport|semblables-oui-non)$/,"Le rapport est longueur image ÷ longueur de départ, pour deux côtés homologues (qui se correspondent) ; toutes les longueurs sont multipliées par ce rapport."],
[/^composee/,"Des homothéties de même centre qui se suivent : on multiplie leurs rapports."],
[/^(image-origine|image-antecedent|hom-neg|hom-centre|hom-repere|hom-trouve-centre|centre-calc)$/,"Avec des coordonnées : le vecteur centre → image vaut k fois le vecteur centre → point."],
[/^(distance-AA|longueur-image|hom-|homothetie|image-|rapport-|proprietes|projection-|centre-grille|simi-image)/,"Homothétie de rapport \\(k\\) : les longueurs sont multipliées par \\(|k|\\) ; \\(k > 0\\) : l'image est du même côté du centre, \\(k < 0\\) : de l'autre côté."],
],
quadri:[
[/^para-angles$/,"Dans un parallélogramme, deux angles voisins (consécutifs) ont pour somme 180°."],
[/^nature-quadri/,"Pars du parallélogramme et ajoute les propriétés : angle droit → rectangle, côtés égaux → losange, les deux → carré."],
[/^rect-diag/,"Les diagonales d'un rectangle ont la même longueur et se coupent en leur milieu : les 4 demi-diagonales sont égales."],
[/^para-cote/,"Dans un parallélogramme, les côtés opposés sont égaux : le périmètre compte deux fois chaque longueur."],
[/^(plus-de|multiple)$/,"Dans un parallélogramme, deux angles voisins ont pour somme 180°."],
[/^(diag-long|rect-diag)$/,"Les diagonales d'un rectangle sont de même longueur et se coupent en leur milieu : les 4 demi-diagonales sont égales."],
[/^losange-diag$/,"Les diagonales d'un losange sont perpendiculaires et sont aussi les bissectrices de ses angles."],
[/^proprietes$/,"Chaque quadrilatère particulier ajoute des propriétés à celles du parallélogramme : rectangle (diagonales de même longueur), losange (diagonales perpendiculaires), carré (les deux)."],
],
polyreg:[
[/^(centre|centre-nom|roue|n-centre)$/,"Les angles au centre d'un polygone régulier se partagent le tour complet : 360° divisés par le nombre de côtés."],
[/^(interieur|n-interieur|possible|pavage|deduction)$/,"Découpe le polygone en triangles isocèles depuis son centre : leurs angles au sommet se partagent 360°, et l'angle entre deux côtés voisins vaut 180° moins cet angle."],
[/^(somme|n-somme)$/,"Depuis un sommet, les diagonales découpent un polygone à n côtés en n − 2 triangles : somme des angles = (n − 2) · 180°."],
[/^aire-apotheme$/,"Le polygone se découpe en triangles depuis le centre : chacun a pour base un côté et pour hauteur l'apothème."],
],
cercletan:[
[/^v27-cer-diam$/,"Le rayon est la moitié du diamètre : calcule d'abord la longueur AB."],
[/^diam-r2$/,"Le centre est le milieu du diamètre [AB] ; le rayon est la moitié de AB."],
[/^v27-cer-P$/,"Le rayon est la distance du centre au point \\(P\\) : \\(r^2 = (x_P - a)^2 + (y_P - b)^2\\)."],
[/^(v27-cer2-axe|deux-axes)$/,"Un cercle tangent à un axe : le rayon est la distance du centre à cet axe (sa coordonnée, sans le signe)."],
[/^tan-pts-horiz$/,"Les tangentes horizontales touchent le cercle tout en haut et tout en bas : à la verticale du centre, à un rayon de distance."],
[/^(tan-equation|pente-tan|v27-tan-centre|v27-tan-h)$/,"La tangente en T est perpendiculaire au rayon [CT] : sa pente est l'opposée de l'inverse de la pente de CT."],
[/^v27-cer2-deux$/,"Deux cercles tangents extérieurement : la distance entre les centres vaut la somme des rayons."],
[/^centre-axe$/,"Le centre est à la même distance de A et de B : écris CA² = CB² avec C(x ; 0)."],
[/^(tan-droite-h|tangent-oblique)$/,"Une droite est tangente si sa distance au centre vaut le rayon : \\(d = \\dfrac{|ax_0 + by_0 + c|}{\\sqrt{a^2 + b^2}}\\)."],
],
expfrac:[
[/^(puiss-simple|rac-somme|racine-vers-puiss|produit-racines2|quotient-racines4)$/,"\\(a^{1/n}\\) est la racine n-ième de a ; \\(a^{p/n} = (\\sqrt[n]{a})^p\\) ; puis les règles habituelles des exposants."],
[/^(puiss-frac-base|puiss-negative-frac|calcul-mixte)$/,"Un exposant négatif donne l'inverse ; \\(a^{p/n} = (\\sqrt[n]{a})^p\\)."],
[/^x-puiss/,"Élève les deux membres à l'exposant inverse (le réciproque de la fraction) pour isoler x."],
],
droitesrem:[
[/^(GM|isocele-G)$/,"Le centre de gravité est aux 2/3 de chaque médiane depuis le sommet, donc à 1/3 depuis le milieu du côté."],
[/^(CG|mediane)$/,"Le centre de gravité est aux 2/3 de chaque médiane depuis le sommet."],
[/^(hauteur|hauteur-angle|orthocentre)$/,"Une hauteur est perpendiculaire au côté : elle forme des triangles rectangles, où la somme des deux angles aigus vaut 90°."],
[/^bissectrices$/,"Les bissectrices coupent les angles en deux ; dans le triangle BIC, la somme des angles vaut 180°."],
[/^circonscrit$/,"Dans un triangle rectangle, le centre du cercle circonscrit est le milieu de l'hypoténuse."],
[/^(equi-inscrit|equilateral-R)$/,"Dans un triangle équilatéral, les quatre centres sont confondus : ce point est aux 2/3 de chaque hauteur depuis le sommet."],
[/^mediatrice-pythagore$/,"Un point de la médiatrice est à égale distance de A et de B ; la médiatrice coupe [AB] en son milieu, à angle droit."],
],
cart:[
[/^(cart-n1|v27-phare|perimetre|distance-param)/,"Distance : \\(AB = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}\\)."],
[/^(cart-n2|v27-cart-inv)/,"Milieu : moyenne des coordonnées des extrémités."],
[/^symetrique$/,"A et son symétrique A' sont de part et d'autre de B, à la même distance : à A, ajoute deux fois le vecteur AB."],
[/^parallelogramme$/,"Dans le parallélogramme ABCD, le vecteur \\(\\overrightarrow{AD}\\) est égal au vecteur \\(\\overrightarrow{BC}\\) : \\(D = A + \\overrightarrow{BC}\\)."],
[/^partage$/,"\\(\\overrightarrow{AP} = k \\cdot \\overrightarrow{AB}\\) : ajoute à A la fraction voulue de chaque composante de \\(\\overrightarrow{AB}\\)."],
[/^(centre-gravite|gravite-inverse)$/,"Centre de gravité : moyenne des coordonnées des trois sommets."],
[/^aire-determinant$/,"Aire du triangle = moitié de la valeur absolue du déterminant des vecteurs AB et AC."],
[/^angle-droit$/,"Rectangle en A : les vecteurs AB et AC sont orthogonaux, leur produit scalaire est nul."],
[/^equidistant$/,"À égale distance : \\(PA^2 = PB^2\\) ; les termes en \\(x^2\\) s'éliminent."],
],
quartiles:[
[/^etendue$/,"Étendue = plus grande valeur − plus petite valeur."],
[/^med-moy$/,"Moyenne : somme des valeurs ÷ effectif ; médiane : la valeur centrale de la série triée."],
[/^mediane-sens$/,"La médiane partage la série triée en deux : au moins la moitié des valeurs au-dessous, au moins la moitié au-dessus."],
[/^(mediane|temperature)/,"Trie la série ; la médiane est la valeur centrale (effectif pair : la moyenne des deux valeurs centrales)."],
],
fimg:[
[/^notation$/,"\\(f(a) = b\\) : \\(a\\) est le nombre de départ (son antécédent), \\(b\\) est son image."],
[/^(lire-image|image-poly|erreur)$/,"Image : remplace x par le nombre, avec des parenthèses (sur un graphique : la hauteur du point d'abscisse donnée)."],
[/^ordonnee-origine$/,"Ordonnée à l'origine : c'est f(0)."],
[/^parametre$/,"Trouve d'abord a grâce à l'égalité donnée, puis calcule l'image demandée."],
[/^lire-preimages$/,"Repère la hauteur demandée sur l'axe vertical : les solutions sont les abscisses des points de la courbe à cette hauteur."],
[/^(preimage|antecedent)/,"Antécédent : résous \\(f(x)\\) = valeur (sur un graphique : les abscisses des points à cette hauteur) ; il peut y en avoir plusieurs."],
[/^aire-fonction$/,"Écris l'aire avec x (la largeur se déduit du périmètre), puis calcule ce qui est demandé."],
],
lectgraph:[
[/^(lg-y|lire-image|ordonnee)$/,"Pars de la valeur sur l'axe horizontal, monte jusqu'à la courbe, puis lis la hauteur sur l'axe vertical."],
[/^(lg-x|lire-antecedent|nb-solutions)$/,"Pars de la hauteur donnée sur l'axe vertical et va horizontalement jusqu'à la courbe : les solutions sont les abscisses de ces points."],
[/^f-egal-g$/,"Les solutions de \\(f(x) = g(x)\\) sont les abscisses des points où les deux courbes se coupent."],
[/^nb-zeros$/,"Les zéros sont les abscisses des points où la courbe coupe l'axe horizontal."],
[/^(lg-max|valeur-max|valeur-min|max-intervalle)$/,"Cherche le point le plus haut (ou le plus bas) de la courbe, puis lis sa hauteur sur l'axe vertical."],
[/^lg-max-t$/,"Cherche le point le plus haut de la courbe, puis lis son abscisse (l'instant) sur l'axe horizontal."],
[/^lg-depart$/,"Au départ, le temps vaut 0 : lis la hauteur du point d'abscisse 0."],
[/^lg-duree$/,"Repère sur l'axe horizontal l'instant du début et celui de la fin, puis fais la différence."],
[/^lg-prop$/,"Des grandeurs proportionnelles donnent des points alignés avec l'origine."],
],
numer:[
[/^egypte/,"Chaque symbole a une valeur : additionne les valeurs de tous les symboles."],
[/^positionnel$/,"En base 10, un chiffre vaut selon sa position : unités, dizaines, centaines, milliers…"],
[/^base60$/,"En base 60, chaque position vaut 60 fois la précédente (comme heures, minutes, secondes)."],

[/^(valeur|change)-chiffre$/,"Repère le rang du chiffre (unités, dizaines, centaines, milliers…) : il vaut ce chiffre fois 1, 10, 100, 1000…"],
[/^puiss10/,"Range les termes de la plus grande puissance de 10 à la plus petite, et écris 0 aux positions vides."],
[/^nb-(contenus|mixte)$/,"Pour compter toutes les centaines d'un nombre, barre les deux derniers chiffres (le dernier pour les dizaines)."],
[/^temps-/,"1 h = 60 min = 3600 s et 1 min = 60 s : les durées sont en base 60, pas en base 10."],
],
};

const HINT_VAR_AVANT=new Set(["lectgraph"]);

function hintVar(id,q){
const X=globalThis.HINT_VAR_X,L=(HINT_VAR[id]||[]).concat((X&&X[id])||[]);if(!q||q.ctx==null)return null;
for(const[re,h,ok]of L)if((!ok||ok(Engine.curProf))&&re.test(String(q.ctx)))return h;
return null;
}




const GUIDE_CONSIGNE=/expression de [a-z]\([a-z]\)|num[ée]ro (de la bonne (r[ée]ponse|formule|propri[ée]t[ée])|du couple)|[ée]cris son num[ée]ro|fraction accept[ée]e|valeur exacte|touche|au centi[èe]me|au dixi[èe]me|r[ée]sultat|en (degr[ée]s|cm|mm|dm|km|m|l|kg|g|chf|s|min|h)\b|\?|:/g;

function guideFinale(a,b){
if(!a||!b)return false;
if(a.kind==="value"&&b.kind==="value")return Math.abs(a.value-b.value)<1e-9;
return JSON.stringify(a)===JSON.stringify(b);
}
function guideRedit(ask,qq){
const raw=String(ask||"").replace(/\\\(|\\\)/g,"").toLowerCase().replace(GUIDE_CONSIGNE," ").replace(/\(\s*[,;.]*\s*\)/g," ");
if(/[=÷×·√^/<>≤≥]|[a-z0-9]\(|\\(frac|sqrt|cdot|div|times|le|ge|neq)/.test(raw))return false;
const words=(t)=>(String(t||"").replace(/<[^>]*>/g," ").replace(/\\[a-zA-Z]+/g," ").toLowerCase().match(/[a-zà-ÿ]{2,}/g)||[]);
const w=words(raw),inQ=new Set(words(qq));
return w.length<=3||w.filter((x)=>x.length>=4).every((x)=>inQ.has(x));
}
const HORS_CO={


9:{
prio:["rel","puiss","carre","frac"],
fracadd:["negatif","parmoins","rel3",(q)=>!!(q.spec&&q.spec.kind==="value"&&q.spec.value<0)],
angtri:["polygone","nb-cotes",/polygone régulier/],
quadri:[/axes? de symétrie/],

pct:[(q)=>/^succ-/.test(String(q.ctx||""))],



valnum:["frac",/=\s*-/,"chute","freinage","fahrenheit"],
tradexpr:[(q)=>q.d===4&&/[−-]\s?\d/.test(String(q.q||"")+" "+(q.parts||[]).map((x)=>x.label||"").join(" "))],
litelab:["perim","magie","age","taxi",(q)=>DEF_EQ10(q)],
fracconv:["per2","permixte","periodique","magasins"],
fracper:[/seul le \d se répète|\{,\}(\d)(?!\1)(\d)\1\2/,"mixte1","mixte2","pure2"],
isom:["deux-symetries"],
},


10:{
distrib:["double","double1","double2","degre3","difference",/on retire un carré/,(q)=>DEF_EQ10(q)],
eq1:["identites","carres-elimines","lit-a","lit-b","lit-c","lit-d","lit-e"],
affine:["f-sup-g-droites","pente","expression","parallele"],
pythfig:["conehaut","conegen"],
echelle:[/\baires?\b|volume|cube|m³|dm³/],
vitesse:[/aller de|aller-retour|, puis [^.]*km\/h/],


litconv:["equiv-double"],
valnum:["aire","perim","trapeze"],


litelab:[/nombre entier qui suit/,(q)=>DEF_EQ10(q)],





pyth:["repere","carrecercle","isorect"],
eqfrac:["robinets","peintres","imprimantes"],
reduire:["fractions-binomes",(q)=>DEF_EQ10(q)],

racenc:[(q)=>q.d===2&&!(q.co&&q.co.includes(10))],
puiss:[(q)=>q.d===3&&!(q.co&&q.co.includes(10))],
monomes:[(q)=>q.d===3&&!(q.co&&q.co.includes(10))],
},

11:{
prio:["parentheses","musee","anniversaire"],

litelab:[/nombre entier qui suit|nombre pair qui suit|nombre impair qui suit|impair qui suit/],
valnum:["aire","perim","trapeze"],
},
};


function DEF_EQ10(q){return q.d===4&&(q.parts||[]).some((p)=>/^[a-e]\) (Valeur de|Quel nombre faut-il choisir|Longueur du jardin si)/.test(String(p.label||"")));}





const TXT_CO={
10:{
distrib:{
ex:"-3(2x - 5) = -6x + 15",
hint:"Le facteur devant la parenthèse multiplie CHAQUE terme de la parenthèse : \\(3(2x - 5) = 6x - 15\\). Un facteur négatif change tous les signes : \\(-2(x - 4) = -2x + 8\\). Puis réduis.",
lesson:{
regle:"Simple distributivité : \\(k(a + b) = ka + kb\\) et \\(k(a - b) = ka - kb\\). Le facteur devant la parenthèse multiplie chaque terme de la parenthèse. Un facteur négatif change le signe de chaque terme : \\(-3(2x - 5) = -6x + 15\\). Avec plusieurs parenthèses, on développe chacune, puis on réduit.",
exemple:["\\(3(2x - 5) = 6x - 15\\).","\\(-2(4x - 3) = -8x + 6\\).","\\(2x(4x^2 + x - 3) = 8x^3 + 2x^2 - 6x\\).","\\(3(x + 2) - 2(x - 4) = 3x + 6 - 2x + 8 = x + 14\\)."],
piege:"Le facteur multiplie tous les termes : \\(3(2x + 5)\\) n'est pas \\(6x + 5\\). Et devant une parenthèse, \\(-2(x - 4) = -2x + 8\\) : moins par moins donne plus.",
},
},


eq1:{lesson:{
exemple:["\\(6x - 7 = 2x + 5\\), \\(4x = 12\\), \\(x = 3\\). Contrôle : \\(11 = 11\\).","\\(x + 7 = 4(2x + 1) - (4x + 6)\\) : \\(x + 7 = 4x - 2\\), \\(-3x = -9\\), \\(x = 3\\).","\\(4x + 1 = 2x + 8\\), \\(2x = 7\\), \\(x = \\frac{7}{2}\\) : la solution peut être une fraction.","\\(3(x + 2) - x = 2x + 5\\) donne \\(6 = 5\\), faux : aucune solution ; \\(2(x - 1) = 2x - 2\\) donne \\(0 = 0\\) : tous les nombres sont solutions."],
piege:"Un terme qui « change de côté » change de signe : c'est parce qu'on l'a soustrait (ou ajouté) des deux côtés. Un « − » devant une parenthèse change le signe de chaque terme : \\(-(4x + 6) = -4x - 6\\).",
}},
},
};


if(typeof CO_X!=="undefined")for(const[K,T]of[["hors",HORS_CO],["txt",TXT_CO]])for(const g in CO_X[K]||{})T[g]=Object.assign(T[g]||{},CO_X[K][g]);
function txtCO(profile,id){const p=profile;return p&&p.system==="CH"&&p.track!=="mp"&&TXT_CO[p.grade]&&TXT_CO[p.grade][id]||null;}





function nLabelP(profile,id){
const n=typeof NOTIONS!=="undefined"?NOTIONS.find((x)=>x.id===id):null,p=profile;
if(!n)return id;
const tc=p?txtCO(p,id):null;
if(tc&&tc.label)return tc.label;
return p&&p.system==="FR"&&n.labelG&&n.labelG[p.grade]?n.labelG[p.grade]:p&&p.system==="FR"&&n.labelFR&&p.grade<n.labelFR[0]?n.labelFR[1]:n.label;
}






const HORS_FR_TXT=[
[/équation (?:cartésienne )?(?:du|d'un|de ce) cercle|cercle (?:circonscrit )?d'équation|\\left\(x\s*[-+][^)]*\\right\)\^\{?2\}?\s*\+\s*\\left\(y|\(x\s*[-+−][^()]*\)\^\{?2\}?\s*\+\s*\(y\s*[-+−]|\(x\s*[-+−][^()]*\)²\s*\+\s*\(y|x\^\{?2\}?\s*\+\s*y\^\{?2\}?|x²\s*\+\s*y²/,11,"équation de cercle"],
[/perpendiculaire[^.?!;]{0,160}(?:pente|coefficient directeur|y\s*=|équation)|(?:pente|coefficient directeur|y\s*=|équation)[^.?!;]{0,160}perpendiculaire|produit des pentes/,11,"orthogonalité de droites (repère)"],
[/produit scalaire|vecteur normal|orthogona/,11,"produit scalaire, orthogonalité"],

[/différence de (?:deux )?carrés|a\^\{?2\}?\s*-\s*b\^\{?2\}?|a²\s*[−-]\s*b²/,9,"différence de deux carrés"],

[/[Qq]uartile|\bQ_?\{?[13]\}?(?!\d)|[Mm]oustache/,10,"quartiles"],


[/secteur (?:de disque|angulaire|circulaire de rayon|de rayon)|arc d'un secteur|arc ou un secteur|[Pp]our un secteur, multiplie/,9,"secteur de disque"],
[/(?:médiatrice|hauteur issue)[^.?!;]{0,120}(?:équation|y\s*=)|(?:équation|y\s*=)[^.?!;]{0,120}(?:médiatrice|hauteur issue)/,11,"médiatrice, hauteur en repère"],
];
const qTextAll=(q)=>[q.q,q.sol,...(q.parts||[]).map((x)=>x.label),...(q.guide||[]).flatMap((g)=>[g.ask,g.sol])].map((t)=>String(t||"")).join(" ");

function horsFRTexte(grade,t){for(const[r,g,lab]of HORS_FR_TXT)if(grade<g&&r.test(t))return lab;return null;}




const SCENES=[
[/parc[^.?!]{0,90}diagonale|diagonale[^.?!]{0,90}parc|coin au coin opposé|coupe en diagonale/i,"parc-diagonale"],
[/table ronde/i,"table-ronde"],[/pizza[^.?!]{0,60}(?:diamètre|ronde|rayon)|(?:diamètre|rayon)[^.?!]{0,60}pizza/i,"pizza"],[/tapis rond/i,"tapis-rond"],
[/échelle[^.?!]{0,90}(?:mur|façade)|(?:mur|façade)[^.?!]{0,90}échelle/i,"echelle-mur"],
[/carrel/i,"carrelage"],[/enclos/i,"enclos"],[/cerf-volant/i,"cerf-volant"],


[/robinet/i,"robinet"],[/viennent (?:à|en) vélo/i,"velo-eleves"],
];
function sceneKey(q){const t=q?String(q.q||"")+" "+(q.parts||[]).map((x)=>x.label||"").join(" "):"";for(const[r,k]of SCENES)if(r.test(t))return k;return null;}

function sceneStale(state,k){const c=state&&state.ctxDay;return!!(k&&c&&c["s:"+k]&&c["s:"+k]>=addDays(day(),-6));}
function sceneNote(state,k){if(k&&state)(state.ctxDay=state.ctxDay||{})["s:"+k]=day();}





const N1_VERS_N2={

FR7:{aire1:["compose"],angtri:["double2","proportion"],angtype:["aiguille-minutes","rapporteur-erreur"],automat:["pyramide-mult"],dec10:["erreur"],decadd:["budget"],decmul:["erreur","tapis","tissu"],diagr:["v27-moy-saut"],disque:["diametre-p"],distrib:["dev-reduire"],divcrit:["prochain-multiple"],eq1:["eq-pb1"],filtre6:["deux-criteres"],fracadd:["budget","erreur","trois"],fractout:["erreur"],hauteurs5:["angle-hauteur"],mediatrice:["perimetre-inverse"],motifs:["plus-grande-etape","quelle-etape","suite-25"],multdiv:["div-quotient"],parenth:["erreur5","sans-par"],pct:["applique2"],perim:["erreur"],prio:["achat","piscine","taxi"],proba6:["retrouver-effectif"],progcalc:["expression","remonter"],prop:["nuage-coef"],reduire:["red-erreur"],repere:["sym-centre"],statfreq:["angle"],tabform5:["deux-tarifs"],uaire:["comparer"],ulong:["ruban"],vitesse:["vit-duree"],volpave:["escalier"]},

FR8:{aire1:["cadre","perimetre-aire"],cos4e:["adjacent","angle","hypotenuse"],dec10:["inverse"],echelle:["pave-reduit"],empil:["compter-grand"],eq1:["deuxcotes","eq-pb2","negatif"],eqfrac:["croix","diviser"],fracadd:["manquant"],fracops:["pb-frac4"],hauteurs5:["obtus"],monomes:["erreur"],ordgr:["quotient"],pct:["ecritures","reste"],pow9:["cube10-volume","erreur"],premiers:["compter-premiers","pb-sachets","simplifier-premiers"],probeq:["pb-ax"],pyth:["cerfvolant","erreur","mat"],pythfig:["diag-carre"],pythrec:["compter","etagere","trouverx"],quartiles:["med-moy","mediane-tableau"],racenc:["calculatrice"],ratio:["partconnue"],reduire:["red-erreur","red-perim","red-valeur"],rel:["moyenne"],reladd:["erreur"],repere:["longueur-lue","pave3d"],thales4e:["reciproque"],tradexpr:["diff-prod-quot","moitie-produit","probleme-expr"],vol:["canette","conserve","verre"],volcone:["revol-diametre"]},

FR9:{affine:["pente","taxi","velo"],agrand:["aire-racine"],cos4e:["rampe","tapis","toboggan"],distrib:["coef-double-distrib","double1","erreur"],divcrit:["conjonction","engrenage"],echelle:["erreur"],eq1:["decimaux","erreur","parentheses","pense-nombre"],eq2fact:["direct-plus"],factor:["erreur-mise","maximal1","parenthese"],fimg:["image-poly"],fracops:["div-entier","parenthese","pb-frac4","priorite","rebond","somme-rel4"],litelab:["age","aire-restante","magie","phrase3","taxi"],parenth:["erreur"],pctvar:["avant-hausse"],pow9:["erreur"],premiers:["conjonction","pb-rectangle","pb-sachets"],proba:["cible","erreur","freq-estimer","remise"],proba2:["deux-chemins"],puiss:["erreur"],pyth:["cath-arrondi","erreur","hyp-arrondi","terrain"],quartiles:["med-moy","mediane-trajet"],rac:["arrondi-mm","erreur"],reduire:["red-valeur"],repere:["aire-lue","sym-centre"],sci:["dist-km","mg","um"],thales4e:["charpente"],thalesrec:["compter","etagere"],ucomp:["alu","coccinelle","erreur","fourmi","paresseux","tortue"],valnum:["deux"],volcone:["erreur","generatrice"]},

CH11:{eq2disc:["ramener1"],eq1:["fraction"],eqfrac:["coefficient","moins1"],eq2:["facteur-frac"],eq2fact:["direct-frac"]},

CH12:{bicarre:["un-x-negatif"],f2formes:["lire-k"],ineqfrac:["carre-num","comparer-1"],sysgraph:["egaliser"],transf:["point"],trigrel:["cos-vers-sin"]},
};




const QUOTA_NE={
CH11:{eq1:[0,0.25,0.33],eqfrac:[0,0.25,0.33],eq2:[0,0.25,0.33],eq2fact:[0,0.25,0.33],sys2:[0,0.25,0.33]},
CH12:{eq1:[0.25,0.33,-0.5],eqfrac:[0.25,0.33,-0.5],eq2:[0.25,0.33,-0.5],eq2fact:[0.25,0.33,-0.5],sys2:[0.25,0.33,-0.5],sys3:[0.25,0.33,-0.5]},
};




const QUOTA_FCT=new Set(["racinv","fimg","optim","inter","f2","affzero","tabval"]);
QUOTA_NE.CH12=Object.assign(Object.fromEntries([...QUOTA_FCT].map((id)=>[id,[-0.25,-0.33,-0.5]])),QUOTA_NE.CH12);
function quotaNE(id,lv,p){if(!p||p.system!=="CH"||p.track==="mp"||lv<1||lv>3)return null;const t=(QUOTA_NE["CH"+p.grade]||{})[id];return t?t[lv-1]:null;}
const solVals=(q)=>{const sp=q&&q.spec;const v=!sp?null:sp.kind==="value"?[sp.value]:sp.kind==="set"||sp.kind==="pair"?sp.values:null;return v&&v.length&&v.every((x)=>typeof x==="number"&&isFinite(x))?v:null;};
function solCalc(q){return!!q&&!q.choix&&!q.fig&&!!solVals(q);}
function nueNE(id,q){return QUOTA_FCT.has(id)?solCalc(q):solNue(q);}
function solNue(q){return!!q&&!q.choix&&/^\s*Résous/.test(String(q.q||"").replace(/<[^>]*>/g,""))&&!!solVals(q);}
function nonEntier(q){const v=solVals(q);return!!v&&v.some((x)=>Math.abs(x-Math.round(x))>1e-9);}
function n1VersN2(id,p){
if(!p||p.track==="mp")return null;const a=(N1_VERS_N2[p.system]||{})[id]||[],b=(N1_VERS_N2[p.system+p.grade]||{})[id]||[];
return a.length||b.length?a.concat(b):null;
}
function horsCO(state,id,q){
const p=state&&state.profile;

if(q&&(q.co||q.mp)&&p&&!(p.system==="CH"&&(p.track==="mp"?(q.mp||[]):(q.co||[])).includes(p.grade)))return true;


if(q&&p&&p.system==="FR"){const t=String(q.q||"")+" "+(q.parts||[]).map((x)=>x.label||"").join(" ")+" "+(q.guide||[]).map((g)=>g.ask||"").join(" ");if(/\bEUR\b|Suisse|suisse|CHF[\s\S]*(€|\beuros?\b)|(€|\beuros?\b)[\s\S]*CHF/.test(t))return true;}



if(q&&q.fr&&p&&!(p.system==="FR"&&q.fr.includes(p.grade)))return true;
if(q&&p&&p.system==="FR"&&p.grade&&horsFRTexte(p.grade,qTextAll(q)))return true;
if(q&&p&&p.system==="FR"&&typeof HORS_FR!=="undefined"&&HORS_FR[id]){
const t=String(q.q||"")+" "+(q.parts||[]).map((x)=>x.label||"").join(" ");
if(HORS_FR[id].some(([r,g,h])=>(p.grade<g||(h!=null&&p.grade>=h))&&(typeof r==="string"?q.ctx===r||(r.endsWith("*")&&String(q.ctx||"").startsWith(r.slice(0,-1))):r instanceof RegExp?r.test(t):r(q))))return true;
}
if(q&&p&&p.system==="CH"&&p.track==="mp"&&HORS_MP[id]&&HORS_MP[id].includes(q.ctx))return true;
if(!q||!p||p.system!=="CH"||p.track==="mp")return false;


if(p.grade>=14&&p.niv!=="R"&&HORS_MA1[id]){const t=String(q.ctx||"")+" "+String(q.q||"")+" "+(q.parts||[]).map((x)=>x.label||"").join(" ");if(HORS_MA1[id].some((r)=>r.test(t)))return true;}
const L=HORS_CO[p.grade]&&HORS_CO[p.grade][id];
if(!L)return false;
const txt=String(q.q||"")+" "+(q.parts||[]).map((x)=>x.label||"").join(" ");
return L.some((r)=>(typeof r==="string"?q.ctx===r:r instanceof RegExp?r.test(txt):r(q)));
}


function racineCO(q){
const un=(sp)=>{if(sp&&sp.radical)delete sp.radical;};
un(q.spec);(q.guide||[]).forEach((g)=>{un(g.spec);if(g.ask)g.ask=g.ask.replace(" : simplifie","");});(q.parts||[]).forEach((x)=>un(x.spec));
if(q.q)q.q=q.q.replace(/écris par exemple \\\(3\\sqrt\{5\}\\\)/g,"écris par exemple \\(\\sqrt{13}\\)");
return q;
}




const RAC10=["pyth","pythfig"];
function racine10(id,q){
if(!q||!RAC10.includes(id))return q;
const t=(s)=>typeof s!=="string"?s:s
.replace(/\\sqrt\{(\d+)\}\s*=\s*\d+\s*\\sqrt\{\d+\}/g,"\\sqrt{$1}")
.replace(/(^|[^\d}^{_.,])(\d+)\s*\\sqrt\{(\d+)\}/g,(m,b,k,n)=>b+"\\sqrt{"+k*k*n+"}")
.replace(/\\sqrt\{(\d+)\}\s*=\s*\\sqrt\{\1\}/g,"\\sqrt{$1}")
.replace(/\s*\((?:simplifiée|simplifie la racine)\)/g,"")
.replace(/\s+simplifiée\s*\?/g," = ?")
.replace(/\s*(?:<br>⁣?)?\s*:?\s*[Ss]implifie(?: la racine)?\s*\.?/g,".").replace(/\.\./g,".");
q.sol=t(q.sol);
if(q.guide)q.guide=q.guide.filter((g)=>!/plus grand carré qui divise/.test(g.ask||"")).map((g)=>({...g,ask:t(g.ask),sol:t(g.sol)}));
if(q.traps)q.traps=q.traps.map((x)=>({...x,m:t(x.m)}));
const m=/^(\d+)√(\d+)$/.exec(String(q.canon||""));
if(m)q.canon="√"+m[1]*m[1]*m[2];
return q;
}


TXT_CO[10].pyth={
hint:"Repère l'hypoténuse : le plus grand côté, en face de l'angle droit. Hypoténuse² = somme des carrés des deux cathètes ; pour une cathète, on soustrait. N'oublie pas la racine carrée à la fin.",
lesson:{
regle:"Dans un triangle <b>rectangle</b>, l'hypoténuse est le plus grand côté, en face de l'angle droit. Son carré vaut la somme des carrés des deux autres côtés (les cathètes) : \\(c^2 = a^2 + b^2\\). Pour l'hypoténuse : on additionne les carrés, puis on prend la racine. Pour une cathète : on soustrait les carrés, \\(b^2 = c^2 - a^2\\), puis on prend la racine. La valeur exacte s'écrit \\(\\sqrt{n}\\) ; sinon, on arrondit (au dixième, au centième).",
exemple:["Cathètes 6 cm et 8 cm : \\(c^2 = 36 + 64 = 100\\), \\(c = 10\\) cm.","Hypoténuse 13 cm, cathète 5 cm : \\(b^2 = 169 - 25 = 144\\), \\(b = 12\\) cm.","Échelle de 4 m, pied à 1,5 m du mur : \\(h^2 = 16 - 2{,}25 = 13{,}75\\), \\(h = \\sqrt{13{,}75} \\approx 3{,}71\\) m."],
piege:"On additionne les carrés, pas les côtés : \\(6 + 8 = 14\\) n'est pas l'hypoténuse. Et \\(c^2 = 100\\) n'est pas la réponse : il faut encore la racine, \\(c = 10\\). Le théorème ne s'applique que dans un triangle rectangle.",
},
};













const CALC_THEME={no:false,gm:true,es:true,fa:true};
const CALC_NON=[
"ulong","uaire","uvol","utemps","ucomp",
"trigcercle","trigassoc","trigrel",
"valnum","eq1","eqfrac","probeq","eqverif","eqspec","structexpr","fimg","progcalc","log","logbase","expo",
"syslin",
"derivref","derivregles","derivprodquot","derivcomp",

];
const CALC_OUI=[
"diagr","pct","denombr","stats","statfreq","quartiles","statdesc","combi","probaxiomes","probarbre","condbayes",
"varalea","binomiale","normale","proba2","tauxevol","probcond","probtot","vaesp","binom","bayes",
];

const CALC_LIBRE=["sci","scicalc"];
const CALC_SANS=/sans calculatrice|mentalement|de tête|calcul mental/i,CALC_AVEC=/à la calculatrice|avec (la|une|ta) calculatrice|valeur exacte avec ln/i;
const CALC_POW=/forme d'une (seule )?puissance|comme une (seule )?puissance|puissance de 10/i;

function calcNotion(id){
if(CALC_LIBRE.includes(id))return null;
if(CALC_NON.includes(id))return false;
if(CALC_OUI.includes(id))return true;
const n=typeof NOTIONS!=="undefined"&&NOTIONS.find((x)=>x.id===id);
return n&&n.theme in CALC_THEME?CALC_THEME[n.theme]:true;
}



function finEcrivable(v){
if(typeof v!=="number"||!isFinite(v))return false;
const rat=(x,D)=>{for(let d=1;d<=D;d++){const n=Math.round(x*d);if(Math.abs(x*d-n)<1e-9*Math.max(1,Math.abs(x*d)))return true;}return false;};
if(rat(v,1000)||rat(v/ Math.PI,60))return true;
for(let c=2;c<=50;c++){let sq=true;for(let f=2;f*f<=c;f++)if(c%(f*f)===0){sq=false;break;}if(sq&&rat(v/ Math.sqrt(c),60))return true;}
return false;
}
function calcPermis(id,txt,spec,own){
if(own==="oui"||own==="non")return own==="oui";
if(CALC_SANS.test(txt))return false;
if(CALC_AVEC.test(txt)||(spec&&spec.round))return true;
return calcNotion(id);
}

const polyLike=(n)=>{
if(!n)return true;
if(n.t==="par"||n.t==="neg")return polyLike(n.a);
if(n.t==="num"||n.t==="var")return true;
if(["add","sub","mul"].includes(n.t))return polyLike(n.a)&&polyLike(n.b);
if(n.t==="div")return polyLike(n.a)&&Expr.vars(n.b).size===0&&!/const|fn/.test(JSON.stringify(n.b));
if(n.t==="pow"){const e=Expr.unpar(n.b);return polyLike(n.a)&&e.t==="num"&&Number.isInteger(e.v)&&e.v>=0;}
return false;
};



const trouForm=(sp,txt)=>{
if(!sp||sp.kind!=="expr"||sp.trou||typeof Expr==="undefined")return;
const t=String(txt||"");if((t.match(/\\ldots/g)||[]).length!==1)return;
const m=/\\\(((?:(?!\\\)).)*?\\ldots(?:(?!\\\)).)*?)\\\)/s.exec(t);if(!m)return;
const side=m[1].split("=").find((x)=>/\\ldots/.test(x));if(!side)return;
let g=side.replace(/\\left|\\right|\\[,;!]|\\ /g,"").replace(/\\cdot/g,"*").replace(/[{}]/g,"").trim();
if(!/\(\\ldots\)/.test(g))return;g=g.replace("(\\ldots)","(#)");
if(g==="(#)"||/\\[a-zA-Z]/.test(g))return;
try{Expr.parse(g.replace("#",sp.expr));sp.trou=g;}catch(e){}
};
const exprForm=(sp,txt)=>{
if(!sp||sp.kind!=="expr"||sp.form||typeof Expr==="undefined")return;
const f=/factoris/i.test(txt),d=/développ|réduis|réduire|réduite|simplifi|supprime les parenthèses|^\s*calcule/i.test(txt);
if(f===d)return;
let t;try{t=Expr.parse(sp.expr);}catch(e){return;}
if(f&&Expr.isProduct(t))sp.form="product";
else if(d&&polyLike(t))sp.form="reduced";
};


const DRILL_OK={};

const NO_DRILL=["probeq","probeq2","sysprob","probrat","decprob"];
const FORMATS={
defi:{label:"🏔️ Défi du jour",slots:["defi4"],text:"Un seul problème, prends ton temps."},

auto:{label:"⚡ Série d'automatismes",slots:["drill","drill","drill","drill","drill","drill"],text:"6 questions rapides, enchaînées."},
app:{label:"🧩 Applications",slots:["app","app","app"],text:"Trois questions de fond."},
mixte:{label:"⚖️ Mixte",slots:["drill","app","defi"],text:"Automatisme, application, défi."},
revision:{label:"🧠 Révision",slots:["rev","rev","rev","rev"],text:"Tes notions à revoir aujourd'hui."},




visu:{label:"🎬 Visualisation",slots:["app","app","app"],text:"Une animation, puis 3 questions."},
};


const WEEK={mixte:5,defi:1,auto:1,app:1,revision:1,visu:2};






const MIX_F="eq1 eqfrac eq2 eq2fact eq2disc sys2 bicarre eq3 eqspec eqirr formule|probeq probeq2 sysprob|ineq ineq2 ineqfrac sysineq|distrib factor factor2 idrem reduire parenth monomes polyop|pyth pythfig pythrec thales thalesrec trigo simil cercthales euclide|aire1 aire2 aire3 perim disque grandmanq volpave vol voldecomp airelat volcone volcomp volmanq airepyr|ulong uaire uvol ucomp|prop proptab pct pctvar fractout echelle change agrand vitesse gquot|decadd decmul decdiv|reladd rel prio|fracadd fracmul fracops|puiss pow9 sci scicalc rac racprop carres|arith multdiv premiers divcrit|angtype angtri angles quadri".split("|").map((f)=>f.split(" "));
const MIX_B=0.8;
const mixFam=(a,b)=>a!==b&&MIX_F.some((f)=>f.includes(a)&&f.includes(b));
const VISU_GAP=14;



const harmos=(system,grade)=>(system==="FR"?grade+2:grade);

function itemRating(profile,id,d){
const n=NOTIONS.find((x)=>x.id===id);


const pl=placeOf(n,profile)||n.CH||n.MP||n.FR,base=profile.system==="CH"&&n.CH?Math.min(n.CH[0],pl[0]):pl[0];
const g=base+Math.max(0,pl[0]-base)/ 2;
return 700+(harmos(profile.system,g)-8)*150+40+(d-1)*130;
}

const ELO_REF=[[8,850],[9,1000],[10,1150],[11,1300],[12,1450],[13,1600],[14,1750],[15,1900]];
function eloLabel(profile,r){
const sys=(typeof SYSTEMS_HIDDEN!=="undefined"&&SYSTEMS_HIDDEN[profile.system])||SYSTEMS[profile.system]||{grades:[]};
const name=(h)=>{const g=sys.grades.find(([gg])=>harmos(profile.system,gg)===h);return g?g[1]:h===12?(profile.system==="FR"?"2nde":"1re du Collège"):h===13?(profile.system==="FR"?"1re":"2e du Collège"):h===14||h===15?(h-11)+"e du Collège":h+"e";};
let lvl=ELO_REF[0];
for(const ref of ELO_REF)if(r>=ref[1]-75)lvl=ref;
const h=lvl[0],gap=r-lvl[1];
const adj=gap>=60?"solide":gap<=-40?"en route vers la fin":"typique de fin";
return r<ELO_REF[0][1]-75?"En route vers la fin de "+name(8):"Niveau "+adj+(adj==="solide"?" de ":" de ")+name(h);
}




function splitSol(html){
const t=String(html||""),cut=(re)=>{
const parts=[];let depth=0,tag=false,last=0;
for(let i=0;i<t.length;i++){
const c=t[i];
if(t.startsWith("\\(",i))depth++;else if(t.startsWith("\\)",i))depth=Math.max(0,depth-1);
else if(c==="<")tag=true;else if(c===">")tag=false;
if(depth||tag)continue;
const m=re.exec(t.slice(i,i+8));
if(m&&m.index===0){const end=i+m[1].length;parts.push(t.slice(last,end).trim());last=end;i=end-1;}
}
parts.push(t.slice(last).trim());
return parts.filter((p)=>p.replace(/<[^>]+>/g,"").trim().length>1);
};
let p=cut(/^([.;] )(?=[A-ZÀ-Ý(\\<]|[a-zà-ÿ])/);
if(p.length<2)p=cut(/^(,)(?= (donc|soit|puis|d'où) )/);
if(p.length>=2&&p.length<=6)return p;

let best=null;
for(const m of t.matchAll(/\\\(([\s\S]*?)\\\)/g)){
const cuts=[];let dep=0;
for(let i=0;i<m[1].length;i++){
const c=m[1][i];if(c==="{")dep++;else if(c==="}")dep--;
if(dep)continue;
if(c==="="&&m[1][i-1]!=="\\"&&m[1][i+1]!=="=")cuts.push(i);
else if(m[1].startsWith("\\iff",i))cuts.push(i);
}
if(cuts.length>=2&&(!best||cuts.length>best.cuts.length))best={m,cuts};
}
if(!best)return null;
const{m,cuts}=best,before=t.slice(0,m.index),after=t.slice(m.index+m[0].length);
const steps=cuts.slice(1).map((c)=>before+"\\("+m[1].slice(0,c).trim()+"\\)");
steps.push(t);
return steps.length<=6?steps:[...steps.slice(0,4),t];
}





function trivialQ(q,k){
const raw=String(q.q||"").replace(/<[^>]+>/g," ");
if(/(^|[^\d.,{}])[+-]\s*0(?![\d.,{])/.test(raw))return"terme nul";
if(/\\cdot\s*1(?![\d.,{])|×\s*1(?![\d.,{])|\^\s*\{?\s*1\s*\}?(?![\d.,{])/.test(raw))return"facteur ou exposant 1";
const sp=q.spec||{};
if(sp.kind!=="value"||typeof sp.value!=="number")return"";
const nums=(raw.replace(/\{,\}/g,".").replace(/[\^_]\s*(\{[^}]*\}|-?\d)/g," ").replace(/\\[a-zA-Z]+/g," ").match(/-?\d+(?:[.,]\d+)?/g)||[]).map((t)=>+t.replace(",","."));
if(!q.shownOk&&nums.includes(sp.value)&&new Set(nums).size<nums.length)return"réponse dans l'énoncé, données égales";



if(k<2&&!q.choix&&!q.compte&&(sp.value===0||Math.abs(sp.value)===1))return"réponse 0 ou ±1";
return"";
}



function answerShown(q){
const sp=q.spec||{},raw=String(q.q||"").replace(/<[^>]+>/g," ");

if(q.shownOk||q.choix||sp.kind!=="value"||!Number.isInteger(sp.value)||Math.abs(sp.value)<2||/ces nombres|parmi|lequel|laquelle/i.test(raw))return false;
const nums=(raw.replace(/\{,\}/g,".").replace(/\\[a-zA-Z]+/g," ").match(/-?\d+(?:[.,]\d+)?/g)||[]).map((t)=>+t.replace(",","."));
return nums.includes(sp.value)||nums.includes(-sp.value);
}


const qForm=(q)=>String(q.q||"").replace(/\d+(?:[.,]\d+|\{,\}\d+)?/g,"#").replace(/\s+/g," ");


const formKey=(q)=>{const t=(q&&(q.ctx||qForm(q).slice(0,60)))||"";if(!t)return"";let h=0;for(const c of t)h=(h*31+c.charCodeAt(0))|0;return(h>>>0).toString(36);};















const STOPW=new Set(["combien","calcule","quelle","quel","quels","quelles","dans","avec","pour","sont","est-ce","cette","entre","leur"]);
const qWords=(t)=>new Set((String(t||"").replace(/\\\(.*?\\\)|<[^>]*>/g," ").toLowerCase().match(/\p{L}{4,}/gu)||[]).filter((w)=>!STOPW.has(w)));
function twinQ(a,b){
if(!a||!b||a.id!==b.id)return false;
if(a.ctx&&a.ctx===b.ctx)return true;
const A=a.w||qWords(a.q),B=b.w||qWords(b.q);if(!A.size||!B.size)return false;
let c=0;for(const w of A)if(B.has(w))c++;
return c/ Math.min(A.size,B.size)>=0.6&&c/ Math.max(A.size,B.size)>=0.45;
}
const MASTER={ok:3,days:2,hi:2,last:3,keep:12};
function masteryLog(s,d,r,f){
const a=Array.isArray(s.att)?s.att:[];
a.push([day(),d||1,r,f||""]);s.att=a.slice(-MASTER.keep);
if(r===0)delete s.mx;
}
function masteryProof(att){
const A=Array.isArray(att)?att.filter((x)=>Array.isArray(x)):[],ok=A.filter((x)=>x[2]===1);
return ok.length>=MASTER.ok&&new Set(ok.map((x)=>x[0])).size>=MASTER.days&&ok.some((x)=>x[1]>=MASTER.hi)
&&!A.slice(-MASTER.last).some((x)=>x[2]===0);
}




const CAUSES={
signes:[/^(puiss|carres|valnum)$/,/pair de facteurs négatifs|^Exposant (im)?pair :|(carré|cube) d'un nombre négatif est|\(-\d+\)\^\{?\d+\}? = \d+,? \(?positif/,"rel","la règle des signes (puissance d'un nombre négatif)","rel",/puiss-par/],
oppose:[/^(distrib|reduire|eq1)$/,/^Le « [−-] » (devant (\(|la parenthèse|la base|la seconde|l'aire|le \d+e carré)|change le signe de TOUS|s'applique à tout)/,"reladd","l'opposé d'une somme, \\(-(a - b) = -a + b\\)","reladd",/moins-negatif|ecriture-qcm/],
transpo:[/^eq1$/,/^Le nombre -?[\d,.]+ change de membre/,"reladd","l'opposé (un terme qui change de membre change de signe)","reladd",/moins-negatif|moins-positif/],
distrib:[/^(distrib|eq1)$/,/^(Le facteur|Le \d+|On) multiplie (tous|TOUS|chaque terme|toute)/,"distrib","la distributivité (le facteur multiplie chaque terme)","distrib"],
fracden:[/^frac(add|ops)$/,/^On n'(additionne|opère)( jamais| pas)( sur)? (pas )?les dénominateurs|^On ne soustrait pas les dénominateurs|^Dénominateur commun d'abord|^C'est le résultat d.{1,12}: on met les fractions au même dénominateur/,"fracadd","l'addition de fractions (dénominateur commun d'abord)","fracadd"],
expo:[/^(puiss|carres|valnum)$/,/\^\{?-?\d+\}? n'est pas [\d{},]+ (\\cdot|·)|, c'est [\d{},]+ (\\cdot|·) [\d{},]+, pas|par (lui|elle)-même, pas par|\^\{?\d\}? = [a\d{},]+ (\\cdot|·) [a\d{},]+, pas|\^\{?\d\}? veut dire|^Le carré de [\d{},]+ n'est pas/,"puiss","le sens de l'exposant, \\(x^2 = x \\cdot x\\) et non \\(2x\\)","puiss",/signe/],
coef:[/^pctvar$/,/pourcentages ne s'additionnent|additionner les pourcentages|ne portent pas sur le même|ne redonne pas le prix de départ|portait sur l'ancien|pas la variation inverse|sur le NOUVEAU prix/,"pct","le coefficient multiplicateur (+20 % puis −20 %, c'est \\(\\times 1{,}2 \\times 0{,}8\\))","pctvar",/coef/],
hypo:[/^pyth(fig)?$/,/est l'hypot[ée]nuse|\(l'hypot[ée]nuse\)|l'hypot[ée]nuse du mauvais|plus (courte|long) que l'hypot|HYPOTÉNUSE \(côté|c'est une cathète|extrémité de l'hypot|hypot[ée]nuse est le plus long|au contraire le plus long|^Ici on cherche une cathète/,"pyth","l'hypoténuse, le côté opposé à l'angle droit","pyth",/hyp-nom|egalite|angle-droit|hyp-longueurs/],
uaire:[/^uaire$/,/^Pour les aires, on (multiplie|divise) par \d+ à chaque rang|^Deux rangs|facteur des longueurs|\(et non \d+\)/,"uaire","les unités d'aire, \\(1\\ \\text{m}^2 = 100\\ \\text{dm}^2\\)","uaire",/conv-rang|egal-qcm/],
divrel:[/^eq1$/,/signe.{0,20}divis\w* par \(?-\d|divise par -\d+, ce qui change le signe/,"rel","la division des relatifs, \\((-15) : (-5) = 3\\)","rel",/division/],
};
function causePieges(id,P,traps){
if(!P||P.system!=="CH"||P.track==="mp"||P.grade>11)return traps;
return traps.map((t)=>{
const m=t&&typeof t==="object"&&!t.cause&&String(t.m||"").replace(/<[^>]*>|\\[()]/g,"");
const k=m&&!/fait une erreur|ne trouvent pas/.test(m)&&Object.keys(CAUSES).find((x)=>CAUSES[x][0].test(id)&&CAUSES[x][1].test(m));
const n=k&&NOTIONS.find((x)=>x.id===CAUSES[k][2]),pl=n&&placeOf(n,P);
return pl&&pl[0]<=P.grade?{...t,cause:CAUSES[k][2],ck:k}:t;
});
}


function fusionPieges(traps){
const out=[];
for(const t of traps){
if(!t||typeof t!=="object"||typeof t.v!=="number"||!isFinite(t.v)){out.push(t);continue;}
const k=out.findIndex((u)=>u&&typeof u==="object"&&typeof u.v==="number"&&(u.v===t.v||Math.abs(u.v-t.v)<=1e-9*Math.max(Math.abs(u.v),Math.abs(t.v))));
if(k<0){out.push(t);continue;}
const m1=String(out[k].m||"").trim(),m2=String(t.m||"").trim();
if(!m2||m2===m1||out[k].fusion)continue;
if(out[k].ck!==t.ck){out[k]={...out[k]};delete out[k].cause;delete out[k].ck;}
out[k]={...out[k],fusion:true,m:!m1?m2:"Deux erreurs mènent à ce résultat. "+m1+(/[.!?]$/.test(m1.replace(/<[^>]+>|\\\)/g,""))?"":".")+"<br>Ou bien : "+m2};
}
return out;
}



const longPeriodic=(f)=>{const g=f.slice(0,-1);return/([1-9])\1\1$/.test(g)||/(\d\d)\1$/.test(g)&&!/00$/.test(g)||/(\d\d\d)\1$/.test(f)&&!/000$/.test(f)||"142857142857".includes(f.slice(0,6));};
const approxNum=(neg,i,f,sep)=>{const x=+(i+"."+f),lz=(f.match(/^0*/)||[""])[0].length,k=x>=10?2:x>=1?3:Math.max(4,lz+3),r=String(+x.toFixed(k)).split(".");return neg+r[0]+(r[1]?sep+r[1]:"");};
const longOk=(i,f)=>longPeriodic(f)||f.replace(/^0+/,"").length>=8;


const fracOf=(i,f)=>{if(!longPeriodic(f))return null;const x=+(i+"."+f),tol=1.5*10**-f.length;for(let d=2;d<=60;d++){const n=Math.round(x*d);if(n&&n%d&&Math.abs(n/ d-x)<tol)return[n,d];}return null;};
const approxStr=(s)=>(s.indexOf("{,}")<0?(s.indexOf("\\(")<0&&/,\d{6}/.test(s)?s.replace(/(=)(\s*)(-?)(\d+),(\d{6,})(?!\d|\s*(?:…|\.\.\.))/g,(all,op,sp,neg,i,f)=>{if(!longOk(i,f))return all;const fr=fracOf(i,f);return(fr?"="+(sp||" ")+neg+fr[0]+"/"+fr[1]+" ":"")+"≈"+(sp||" ")+approxNum(neg,i,f,",");}):s)
:s.replace(/^\\\((-?)(\d+)\{,\}(\d{6,})\\\)/,(all,neg,i,f)=>{if(!longOk(i,f))return all;const fr=fracOf(i,f);return"\\("+(fr?neg+"\\frac{"+fr[0]+"}{"+fr[1]+"} ":"")+"\\approx "+approxNum(neg,i,f,"{,}")+"\\)";}).replace(/(=|\\approx)(\s*)(-?)(\d+)\{,\}(\d{6,})(?![\d{]|\s*(?:\\[lc]?dots|…|\.\.\.))/g,(all,op,sp,neg,i,f)=>{
if(!longOk(i,f))return all;const fr=op==="="&&fracOf(i,f);
return(fr?"="+(sp||" ")+neg+"\\frac{"+fr[0]+"}{"+fr[1]+"} ":"")+"\\approx"+(sp||" ")+approxNum(neg,i,f,"{,}");
}));



const exNorm=(e)=>{let s=e.replace(/\\left|\\right|\\[,;!:]|\\ |~|\\quad/g," ").replace(/\{,\}/g,".").replace(/(\d),(?=\d)/g,"$1.").replace(/(\d)['’\u202f](?=\d{3})/g,"$1")
.replace(/\\(?:cdot|times)|[·×⋅]/g,"*").replace(/\\div|÷|:/g,"/").replace(/[−–]/g,"-").replace(/²/g,"^2").replace(/³/g,"^3"),k=0;
for(let p="";p!==s&&k++<12;){p=s;s=s.replace(/\^\{([^{}]*)\}/g,"^($1)").replace(/\\sqrt\{([^{}]*)\}/g,"√($1)").replace(/\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}/g,"(($1)/($2))");}
return/[{}\\a-zA-Zπ]/.test(s)?null:s;};
const exEval=(e)=>{const s=exNorm(e);if(s===null||!/\d/.test(s))return null;let i=0;const t=s.replace(/\s+/g,"");
const num=()=>{const m=/^\d+(?:\.\d+)?/.exec(t.slice(i));if(!m)return NaN;i+=m[0].length;return+m[0];};
const atom=()=>{if(t[i]==="("){i++;const v=add();if(t[i]!==")")return NaN;i++;return v;}if(t[i]==="√"){i++;const v=pow();return v>=0?Math.sqrt(v):NaN;}if(t[i]==="-"){i++;return-pow();}return num();};
const pow=()=>{const b=atom();if(t[i]==="^"){i++;const x=t[i]==="-"?(i++,-atom()):atom();return b**x;}return b;};
const mul=()=>{let v=pow();for(;;){if(t[i]==="*"){i++;v*=pow();}else if(t[i]==="/"){i++;v/=pow();}else if(t[i]==="("||t[i]==="√")v*=pow();else return v;}};
const add=()=>{let v=mul();while(t[i]==="+"||t[i]==="-"){const o=t[i++];v=o==="+"?v+mul():v-mul();}return v;};
const v=add();return i===t.length&&Number.isFinite(v)?v:null;};
const exSame=(a,b)=>a!==null&&b!==null&&Math.abs(a-b)<=1e-9*Math.max(1,Math.abs(b));

const EX_UNIT=/^(?:\s*\\[ ,;])*\s*(?:\\(?:text|mathrm)\{[^{}]*\}|(?<=\s|\\[ ,;])[a-zA-Zµ%°€]+[²³]?(?:\/[a-zA-Z]+)?)?\s*[.,;]?\s*$/;

const exRounded=(s)=>new Set((s.match(/(?:≈|\\approx)\s*-?\d[\d'’\u202f]*(?:(?:\{,\}|,)\d+)?/g)||[]).map((m)=>m.replace(/^(?:≈|\\approx)\s*/,"").replace(/\{,\}/g,",").replace(/['’\u202f]/g,"")));
const exUsesRounded=(L,RS)=>RS.size>0&&(L.replace(/\{,\}/g,",").replace(/(\d)['’\u202f](?=\d{3})/g,"$1").match(/\d+(?:,\d+)?/g)||[]).some((n)=>RS.has(n)&&/,/.test(n));
const exactFormula=(f,RS=new Set())=>{const P=f.split(/(\\approx|≈|=|<|>|\\le(?:q)?|\\ge(?:q)?|\\Rightarrow|\\iff|\\quad|\\text\{[^{}]*\}|,\s|;)/);
for(let k=1;k<P.length-1;k+=2){if(P[k]!=="\\approx"&&P[k]!=="≈")continue;
const L=P[k-1],Rm=/^\s*(-?[\d\s{},'’.]+(?:\s*\\cdot\s*10\^\{?-?\d+\}?)?)/.exec(P[k+1]);if(!Rm||!EX_UNIT.test(P[k+1].slice(Rm[0].length)))continue;
if(!exUsesRounded(L,RS)&&exSame(exEval(L),exEval(Rm[1])))P[k]=P[k]==="≈"?"=":"=";}
return P.join("");};
const exactPlain=(s,RS=new Set())=>s.replace(/((?:[\d'’()√²³^+\-−·×÷:/ ]|,(?=\d))+?)\s*≈\s*(-?\d[\d'’\u202f]*(?:,\d+)?)(?=(?:\s+[a-zA-Zµ%°€][a-zA-Z/²³]*)?(?:[\s.,;)]|$))/g,(m,L,R)=>{

const pre=(L.match(/^[\s:/·×÷+)−\-]+/)||[""])[0],l=L.slice(pre.length);return/\d/.test(l)&&!/[^\s:]/.test(pre)&&!exUsesRounded(l,RS)&&exSame(exEval(l),exEval(R))?m.replace(/≈/,"="):m;});
const exactEq=(s)=>typeof s!=="string"||!/≈|\\approx/.test(s)?s:(()=>{const RS=exRounded(s);return s.split(/(\\\([\s\S]*?\\\))/).map((t,i)=>i%2?"\\("+exactFormula(t.slice(2,-2),RS)+"\\)":exactPlain(t,RS)).join("");})();


const approxLong=(q)=>{if(!q||typeof q!=="object")return q;const A=(t)=>(typeof t==="string"?approxStr(exactEq(t)):t),r={...q};
if("sol"in q)r.sol=A(q.sol);if("hint"in q)r.hint=A(q.hint);if(Array.isArray(q.hints))r.hints=q.hints.map(A);
if(Array.isArray(q.traps))r.traps=q.traps.map((t)=>(t&&typeof t==="object"?{...t,m:A(t.m)}:t));
if(Array.isArray(q.guide))r.guide=q.guide.map((g)=>(g&&typeof g==="object"?{...g,sol:A(g.sol)}:g));
if(Array.isArray(q.parts))r.parts=q.parts.map((x)=>(x&&typeof x==="object"&&"sol"in x?{...x,sol:A(x.sol)}:x));
return r;};
const Engine={
newState(profile){
const h=harmos(profile.system,profile.grade);
const start=700+(h-8)*150+100;
return{v:STATE_V,profile,notions:{},streak:{count:0,last:null},history:[],created:day(),mxv:1,elo:{r:Math.round(start),n:0,log:[]}};
},






classesFor(id,q,profile){
const sys=(profile&&profile.system)||"CH",S=(typeof SYSTEMS_HIDDEN!=="undefined"&&SYSTEMS_HIDDEN[sys])||SYSTEMS[sys];
if(!S||(profile&&profile.track==="mp"))return[];
const out=[];let prevHors=false;
for(const[g,lab]of S.grades){
const p=sys==="FR"?{system:"FR",grade:g,track:g>=10?"lycee":"college"}:{system:"CH",grade:g,track:"college",niv:g>=14?"R":undefined};
let n=null;try{n=this.catalog(p).find((c)=>c.id===id);}catch(e){n=null;}
const hors=!!(n&&q&&horsCO({profile:p},id,q));

if(n&&!hors&&(n.current||prevHors))out.push({grade:g,label:lab});
prevHors=!!(n&&hors);
}
return out;
},
catalog(profile){


const ma1=profile.system==="CH"&&profile.track!=="mp"&&profile.grade>=14&&profile.niv!=="R";

return NOTIONS.filter((n)=>{const pl=placeOf(n,profile);return pl&&pl[0]<=profile.grade&&!(ma1&&n.niv==="R")&&!n.prim&&!(profile.system==="FR"&&typeof FR_HIDE!=="undefined"&&(FR_HIDE[profile.grade]||[]).includes(n.id));}).map((n)=>{
const[g]=placeOf(n,profile);



const yr="M"+(profile.grade-11),sesa=profile.system==="CH"&&profile.track!=="mp"&&profile.grade>=12&&typeof ORDRE_THEME!=="undefined"&&
[(ORDRE_THEME.MATU||{})[n.id],(ORDRE_THEME.MATU_ALT||{})[n.id],(ORDRE_THEME.MATU_REP||{})[n.id]].some((k)=>(k||"").startsWith(yr));


const coYear=this.coChap(profile,n.id,true);




const again=sesa||coYear||(profile.track!=="mp"&&((profile.system==="FR"?n.againFR:n.again)||[]).includes(profile.grade))||(profile.system==="FR"&&typeof FR_SHOW!=="undefined"&&(FR_SHOW[profile.grade]||[]).includes(n.id));

const tc=txtCO(profile,n.id),ex=tc&&tc.ex?tc.ex:n.ex;


const label=nLabelP(profile,n.id);
return{...n,label,ex,theme:this.themeKey(profile,n.id),defaultStatus:g<profile.grade?"vu":"avenir",current:g===profile.grade||again,again};
});
},

refOf(profile){return profile.system==="FR"?"FR":profile.track==="mp"?"MP":profile.grade>=12?"MATU":"CO";},



coChap(profile,id,onlyThisYear=false){
if(profile.system!=="CH"||profile.grade>11||typeof ORDRE_THEME==="undefined")return null;
const by=(ORDRE_THEME.CO_BY||{})[id];
if(!by)return null;
if(by[profile.grade])return by[profile.grade];
if(onlyThisYear)return null;
const ys=Object.keys(by).map(Number).sort((a,b)=>a-b),y=ys.filter((v)=>v<=profile.grade).pop()??ys[0];
return by[y];
},
themeKey(profile,id){
const co=this.coChap(profile,id);
if(co)return"CO."+co;
const ref=this.refOf(profile),alt=ref==="MATU"&&typeof ORDRE_THEME!=="undefined"&&([(ORDRE_THEME.MATU_REP||{})[id],(ORDRE_THEME.MATU_ALT||{})[id]].find((k)=>(k||"").startsWith("M"+(profile.grade-11)))||(ORDRE_THEME.MATU_ALT||{})[id]);

const k=alt&&alt.startsWith("M"+(profile.grade-11))?alt:ref!=="CO"&&typeof ORDRE_THEME!=="undefined"&&(ORDRE_THEME[ref]||{})[id];





if(ref==="FR"&&typeof FR_THEME_G!=="undefined"&&FR_THEME_G[profile.grade]&&FR_THEME_G[profile.grade][id])return"FR."+FR_THEME_G[profile.grade][id];




if(ref==="FR"&&typeof FR_THEME_G!=="undefined"){const n0=NOTIONS.find((x)=>x.id===id),g0=n0&&n0.FR&&n0.FR[0];if(g0&&FR_THEME_G[g0]&&FR_THEME_G[g0][id])return"FR."+FR_THEME_G[g0][id];}
if(ref==="FR"&&(!k||profile.grade<=9))return"FRD."+frDomain(id);
if(k)return ref+"."+k;
const by=typeof ORDRE_THEME!=="undefined"&&(ORDRE_THEME.CO_BY||{})[id];
if(ref!=="CO"&&by){const ys=Object.keys(by).map(Number).sort((a,b)=>a-b);return"CO."+by[ys[ys.length-1]];}
return NOTIONS.find((n)=>n.id===id).theme;
},

themeLabel(key,profile){
const[ref,k]=key.split(".");
if(!k)return THEMES[key];
if(ref==="FRD")return(profile&&profile.grade>=10?"Collège · ":"")+FR_DOMAINS[k];

const fy=ref==="FR"&&frYearOf(k);
if(fy&&profile&&fy[0]!==profile.grade)return fy[1]+" · "+THEME_LABEL.FR[k];
const y=ref==="CO"&&k.split("C")[0],coElsewhere=profile&&this.refOf(profile)!=="CO";
return(y&&profile&&+y!==profile.grade?(coElsewhere?"CO ":"")+y+"e · ":"")+THEME_LABEL[ref][k];
},


themeOrder(list,profile){
const keys=[...new Set(list.map((c)=>c.theme))],pos=(k)=>{
const[ref,t]=k.split(".");
if(!t)return 1000+Object.keys(THEMES).indexOf(k);
if(ref==="FRD")return(profile&&profile.grade>=10?600:0)+Object.keys(FR_DOMAINS).indexOf(t);

if(ref==="FR"){const fy=frYearOf(t);return Object.keys(THEME_LABEL.FR).indexOf(t)+(fy&&profile&&fy[0]!==profile.grade?2000+1000*Math.abs(profile.grade-fy[0]):0);}
return Object.keys(THEME_LABEL[ref]).indexOf(t)+(ref==="CO"&&profile&&+t.split("C")[0]!==profile.grade?500:0);
};
return keys.sort((a,b)=>pos(a)-pos(b));
},

rank(profile,id){

if(profile.system==="FR"&&profile.grade<=9&&ORDRE.FR_COL&&ORDRE.FR_COL[id]!==undefined)return ORDRE.FR_COL[id];
const ref=this.refOf(profile);
const r=(ORDRE[ref]||{})[id]??ORDRE.CO[id];
return r??1000+NOTIONS.findIndex((n)=>n.id===id);
},

noteToday(state,id,q){
if(!q||!q.q)return;
const T=state.todayQ&&state.todayQ.d===day()?state.todayQ:(state.todayQ={d:day(),L:[]});
T.L=[...T.L,{id,ctx:q.ctx||"",q:String(q.q).slice(0,400)}].slice(-30);
},
twinToday(state,q){const T=state.todayQ;return!!(T&&T.d===day()&&T.L.some((x)=>twinQ(x,q)));},
twinQ,
MASTER,

mastered(s){return!!s&&s.seen>0&&s.m>=0.7&&(!!s.mx||masteryProof(s.att));},

masteryGap(s){
const A=(s&&Array.isArray(s.att)?s.att:[]).filter((x)=>Array.isArray(x)),ok=A.filter((x)=>x[2]===1);
return{ok:Math.max(0,MASTER.ok-ok.length),days:Math.max(0,MASTER.days-new Set(ok.map((x)=>x[0])).size),hi:!ok.some((x)=>x[1]>=MASTER.hi),clean:!A.slice(-MASTER.last).some((x)=>x[2]===0)};
},
newNotion(status){
return{status,m:status==="vu"?0.55:status==="encours"?0.4:0,box:status==="vu"?1:0,due:day(),seen:0,ok:0};
},
autoInit(state){
this.initNotions(state,Object.fromEntries(this.catalog(state.profile).map((c)=>[c.id,c.defaultStatus])));
this.unlock(state);
},



unlock(state,date=new Date()){
const today=day(date),p=state.profile;
const cur=Object.keys(state.notions).filter((id)=>{const pl=placeOf(NOTIONS.find((n)=>n.id===id),p);return pl&&pl[0]===p.grade;})
.sort((a,b)=>this.rank(p,a)-this.rank(p,b));
for(const id of cur){const s=state.notions[id];if(s.status==="nonvu"&&(!s.retry||s.retry<=today))s.status="avenir";}
const open=()=>cur.filter((id)=>["encours","vu"].includes(state.notions[id].status));
const active=()=>open().filter((id)=>{const s=state.notions[id];return!(s.ok>=2&&s.m>=0.6);}).length;
const minOpen=Math.ceil((cur.length*schoolMonth(date))/ 10);
let changed=false;
while(active()<3||open().length<minOpen){
const next=cur.find((id)=>state.notions[id].status==="avenir");
if(!next)break;
Object.assign(state.notions[next],{status:"encours",m:Math.max(0.4,state.notions[next].m),due:today});
changed=true;
}
return changed;
},

notYet(state,id){
const s=state.notions[id];
if(!s)return;
s.status="nonvu";s.retry=addDays(day(),21);s.due=s.retry;
this.unlock(state);
},






snap(state,today=day()){
if(!state||!state.notions)return;
const S=Array.isArray(state.snaps)?state.snaps:[];
if(S.length&&S[S.length-1]&&S[S.length-1].d===today)return;
const c={};
for(const[cid,rec]of Object.entries(state.comps||{})){const n=compNote(rec);if(n!==null)c[cid]=Math.round(n*2);}
const k=Object.keys(state.notions).filter((id)=>this.mastered(state.notions[id]));
const lim=addDays(today,-6);
state.snaps=[...S.filter((x)=>x&&x.d>=lim&&x.d<today),{d:today,c,k}];
},


snapPlaced(state,today=day()){
if(!state||!state.notions)return;
this.snap(state,today);
const x=state.snaps[state.snaps.length-1];
if(x&&x.d===today)x.k=Object.keys(state.notions).filter((id)=>this.mastered(state.notions[id]));
},




week(state,today=day()){
const lim=addDays(today,-6),S=(Array.isArray(state.snaps)?state.snaps:[]).filter((x)=>x&&x.d>=lim&&x.d<=today);
const ref=S[0]||null,H=(state.history||[]).filter((x)=>x&&x.date>=lim&&x.date<=today&&this.practiced(x));
const out={ups:[],first:[],cons:[],auto:[],fixed:0,days:H.length,n:H.reduce((a,x)=>a+(x.n||0),0),since:null};
out.fixed=(Array.isArray(state.carnetOut)?state.carnetOut:[]).filter((d)=>d>=lim&&d<=today).length;
if(!ref)return out;

if(H.some((x)=>x.date<ref.d))out.since=ref.d;
const lab=(cid)=>{const[id,i]=cid.split(":"),L=COMPS[id];return(L&&L[+i])||nLabelP(state&&state.profile,id);};
for(const[cid,rec]of Object.entries(state.comps||{})){
const a=compNote(rec);
if(a===null)continue;
const b=ref.c&&ref.c[cid]!=null?ref.c[cid]/ 2:null;
if(b===null)out.first.push({cid,label:lab(cid),a});
else if(a>b)out.ups.push({cid,label:lab(cid),b,a});
}
out.ups.sort((x,y)=>y.a-y.b-(x.a-x.b)||y.a-x.a);
const had=new Set(ref.k||[]);
out.cons=Object.keys(state.notions||{}).filter((id)=>{const s=state.notions[id];return s&&s.status!=="prim"&&this.mastered(s)&&!had.has(id);});

out.auto=Object.keys(state.notions||{}).filter((id)=>{const s=state.notions[id];if(!s||s.status==="prim"||!this.autoAcquis(s))return false;const L=s.att.filter((x)=>x[1]===1&&x[2]===1).pop();return!!L&&L[0]>=lim;});
return out;
},


recordComp(state,id,d,score,f){
this.snap(state);
state.comps=state.comps||{};
const cid=compOf(id,d),rec=(state.comps[cid]=state.comps[cid]||{r:[],n:0}),before=compNote(rec);
const hi=d>=2||+cid.split(":")[1]>0;
rec.r.push(score);rec.r=rec.r.slice(-8);rec.n++;rec.last=day();
rec.e=[...(Array.isArray(rec.e)?rec.e:[]),[day(),hi?Math.max(2,d):d,score,f||""]].slice(-8);
if(hi)rec.hi=true;
if(typeof Badges!=="undefined")Badges.onComp(state,cid,before,compNote(rec));
},





recordTest(state,id,d,score,q){
const f=q?formKey(q):"";
this.recordComp(state,id,d,score,f);
const s=state.notions&&state.notions[id];
if(s)masteryLog(s,d,score===1?1:0,f);
},




upgrade(state){
let ch=false;
const set=(o,k,v)=>{o[k]=v;ch=true;},num=(x)=>typeof x==="number"&&isFinite(x);
const p=state.profile;
if(!num(p.grade))set(p,"grade",+p.grade||9);
if(p.system==="CH"&&p.track!=="mp"&&p.track!=="college")set(p,"track","college");
if(!num(p.minutes))set(p,"minutes",5);
if(!state.notions||typeof state.notions!=="object"||Array.isArray(state.notions))set(state,"notions",{});
const ST=["vu","encours","avenir","nonvu"];
for(const[id,n]of Object.entries(state.notions)){
if(!n||typeof n!=="object"){state.notions[id]=this.newNotion("avenir");ch=true;continue;}
if(!ST.includes(n.status))set(n,"status","vu");
for(const k of["m","box","seen","ok"])if(!num(n[k]))set(n,k,k==="m"?(n.status==="vu"?0.55:0):0);
if(typeof n.due!=="string")set(n,"due",day());
}
if(!state.streak||typeof state.streak!=="object")set(state,"streak",{count:0,last:null});
else if(!num(state.streak.count))set(state.streak,"count",0);
if(!Array.isArray(state.history))set(state,"history",[]);
else if(state.history.some((x)=>!x||typeof x.date!=="string"||!num(x.n)))set(state,"history",state.history.filter((x)=>x&&typeof x.date==="string"&&num(x.n)));
if(!state.elo||!num(state.elo.r))set(state,"elo",{...(state.elo||{}),r:this.newState(p).elo.r});
if(!num(state.elo.n))set(state.elo,"n",0);
if(!Array.isArray(state.elo.log))set(state.elo,"log",[]);
if(typeof state.created!=="string")set(state,"created",(state.history[0]&&state.history[0].date)||day());
if(state.carnet!==undefined&&!Array.isArray(state.carnet))set(state,"carnet",[]);
if(Array.isArray(state.carnet)&&state.carnet.some((x)=>!x||!x.id||!x.d))set(state,"carnet",state.carnet.filter((x)=>x&&x.id&&x.d));
if(state.comps&&typeof state.comps==="object")for(const[cid,r]of Object.entries(state.comps))if(!r||!Array.isArray(r.r)){delete state.comps[cid];ch=true;}
if(state.v!==STATE_V)set(state,"v",STATE_V);
return ch;
},


migrate(state){
let changed=false;
for(const c of this.catalog(state.profile))if(!state.notions[c.id]){state.notions[c.id]=this.newNotion(c.defaultStatus);changed=true;}

for(const s of Object.values(state.notions))if(s.status==="nonvu"&&!s.retry){s.status="avenir";changed=true;}


for(const s of Object.values(state.notions))if(s.placed&&!s.seen&&!s.lessonSeen&&s.box>=2){s.seen=1;s.lessonSeen=true;changed=true;}

for(const[cid,rec]of Object.entries(state.comps||{}))if(rec&&!rec.hi&&+cid.split(":")[1]>0){rec.hi=true;changed=true;}
for(const id of Object.keys(state.notions)){const n=NOTIONS.find((x)=>x.id===id);if(!n||!placeOf(n,state.profile)){delete state.notions[id];changed=true;}}


if(!state.mxv){
for(const s of Object.values(state.notions))if(s&&s.seen>0&&s.m>=0.7&&(s.ok||0)>=MASTER.ok&&!Array.isArray(s.att))s.mx=1;
state.mxv=1;changed=true;
}
if(this.unlock(state))changed=true;
return changed;
},

initNotions(state,statuses){
state.notions={};
for(const[id,status]of Object.entries(statuses)){
state.notions[id]=this.newNotion(status);
}
},









freePlan(state,scope,n=6){
const theme=(id)=>(NOTIONS.find((x)=>x.id===id)||{}).theme||"";




const yearSet=new Set(this.catalog(state.profile).filter((c)=>c.current).map((c)=>c.id)),need=this.remob(state,yearSet);
const all=Object.keys(state.notions).filter((id)=>GEN[id]),yr=all.filter((id)=>yearSet.has(id));
const pool=yr.length>=n?yr.concat(all.filter((id)=>!yearSet.has(id)&&need.has(id))):all;
const inYear=(id)=>yr.length<n||yearSet.has(id);
const s=(id)=>state.notions[id],ok=(id)=>!state.notions[id]||(s(id).seen>0&&s(id).m>=0.7);
const seen=pool.filter((id)=>s(id).seen>0),L=seen.length?seen.reduce((t,id)=>t+s(id).m,0)/ seen.length:0.6;
const tier=seen.length<3?"mid":L>=0.75?"fort":L<0.55?"fragile":"mid";
const sh=(a)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const rk=(id)=>this.rank(state.profile,id);


const recent=(state.freeRecent||[]).flat(),rec=(id)=>recent.filter((x)=>x===id).length;
const byRecent=(a)=>a.map((id,i)=>[id,i]).sort((x,y)=>rec(x[0])-rec(y[0])||x[1]-y[1]).map((x)=>x[0]);
const strong=byRecent(sh(pool.filter((id)=>inYear(id)&&s(id).seen>0&&s(id).m>=0.7)));

let weak=pool.filter((id)=>s(id).seen>0&&s(id).m<0.7).sort((a,b)=>s(a).m+0.3*rec(a)-s(b).m-0.3*rec(b)+(Math.random()-0.5)*0.1);
if(tier==="fragile")weak=[...new Set(weak.flatMap((id)=>[...(PREREQ[id]||[]).filter((p)=>all.includes(p)&&!ok(p)),id]))];


let fresh=pool.filter((id)=>inYear(id)&&!s(id).seen).sort((a,b)=>rk(a)-rk(b));
if(tier==="fragile")fresh=fresh.filter((id)=>(PREREQ[id]||[]).every(ok));
const win=tier==="fort"?fresh.slice(Math.min(4,Math.max(0,fresh.length-8)),Math.min(4,Math.max(0,fresh.length-8))+20):fresh.slice(0,tier==="fragile"?10:20);
fresh=byRecent(sh(win.length?win:fresh));
const want=tier==="fort"?[1,1,n-2]:tier==="fragile"?[1,n-2,1]:[Math.round(n/ 3),Math.round(n/ 3),n-2*Math.round(n/ 3)];
const groups=[strong,weak,fresh],out=[],used=new Set();


const fam=(id)=>{try{return this.themeKey(state.profile,id)||theme(id);}catch(e){return theme(id);}};
const famN=(id)=>out.filter((x)=>fam(x)===fam(id)).length;
const take=(g,cap=true)=>{const last=out.length?theme(out[out.length-1]):"",free=(id)=>!used.has(id)&&(!cap||famN(id)<2);let k=g.findIndex((id)=>free(id)&&theme(id)!==last);if(k<0)k=g.findIndex(free);if(k<0)return false;used.add(g[k]);out.push(g[k]);return true;};
for(let round=0;out.length<n&&round<3*n;round++){const gi=[1,2,0][round%3];if(want[gi]>0&&take(groups[gi]))want[gi]--;else if(want.every((w,i)=>w<=0||!groups[i].some((id)=>!used.has(id)&&famN(id)<2))){if(!groups.some((g)=>take(g)))break;}}
while(out.length<n&&(groups.some((g)=>take(g))||groups.some((g)=>take(g,false)))){}
const cap=difficultyCap(state.profile);
state.freeRecent=[...(state.freeRecent||[]),out.slice()].slice(-2);
return out.map((id)=>{let d=this.difficulty(state,id);if(tier==="fort"&&s(id).seen>0&&s(id).m>=0.85)d=Math.min(cap,d+1);return id+"|"+d;});
},




remob(state,year){
const need=new Set(),coince=(s)=>!!s&&s.seen>0&&(s.m<0.45||(s.fails||0)>=2);
for(const[id,s]of Object.entries(state.notions)){
if(!year.has(id)){if(coince(s))need.add(id);continue;}
if(s.seen>=2&&coince(s))for(const p of PREREQ[id]||[])if(state.notions[p]&&!year.has(p))need.add(p);
}
if(this.eloDrop(state))for(const[id,s]of Object.entries(state.notions))if(!year.has(id)&&s.seen>0)need.add(id);
return need;
},
eligible(state){
return Object.entries(state.notions).filter(([,s])=>s.status==="vu"||s.status==="encours").map(([id])=>id);
},


difficulty(state,id,brut,viaPd){

const pd=brut?0:plusDefiElo(state);
if(pd){const t=state.tadj;state.tadj=(t||0)+pd;try{return this.difficulty(state,id,true,true);}finally{if(t===undefined)delete state.tadj;else state.tadj=t;}}
const cap=difficultyCap(state.profile),m=state.notions[id].m;
let best=1,bestGap=Infinity;
for(let d=1;d<=cap;d++){
const gap=Math.abs(itemRating(state.profile,id,d)-(state.elo.r-150+(state.tadj||0)+(isMA2(state.profile)?MA2_ELO:0)));
if(gap<bestGap){bestGap=gap;best=d;}
}
if(m<0.3)best=Math.max(1,best-1);
if(m>0.8)best=Math.min(cap,best+1);



if(state.elo&&state.elo.n<20)return Math.min(best,viaPd?3:2);

if(hasProb(id)&&m>=0.7&&state.elo.r>=itemRating(state.profile,id,4)-250&&Math.random()<0.35)return 4;
return best;
},



eloRefund(state,delta){
if(!(delta<0))return 0;
const back=Math.round(-delta/ 2),e=state.elo;e.r+=back;
const last=e.log[e.log.length-1];if(last&&last[0]===day())last[1]=e.r;
return back;
},

updateElo(state,id,d,score,weight=1){
this.snap(state);
const e=state.elo,q=itemRating(state.profile,id,d);
const expected=1/(1+Math.pow(10,(q-e.r)/ 400));
const K=(e.n<20?48:e.n<60?32:20)*weight;
let delta=Math.round(K*(score-expected));



if(e.n<20&&d<=1&&delta<-15)delta=-15;
e.r=Math.max(400,e.r+delta);
e.n++;
const today=day(),last=e.log[e.log.length-1];
if(last&&last[0]===today)last[1]=e.r;else e.log.push([today,e.r]);
e.log=e.log.slice(-90);
return delta;
},



finalize(state,id,q){
const p=state&&state.profile;
if(q&&p&&((p.system==="CH"&&p.track!=="mp"&&p.grade<=10)||(p.system==="FR"&&p.grade<=9))){racineCO(q);racine10(id,q);}
if(!q)return q;

if(q.guide&&q.guide.length===1&&guideFinale(q.guide[0].spec,q.spec)&&guideRedit(q.guide[0].ask,q.q)){q={...q};delete q.guide;}
const txt0=String(q.q||"");
const mark=(sp,txt,own,step)=>{
if(!sp)return;
if(!step){exprForm(sp,txt);trouForm(sp,txt);}


if(sp.kind==="value"&&!sp.round&&/valeur exacte/i.test(txt)&&!/approch|arrondi/i.test(txt))sp.exact=true;


if(!step&&sp.kind==="value"&&!sp.round&&isFinite(sp.value)&&!Number.isInteger(sp.value)&&/fraction irréductible|fractions? simplifiées? au maximum|simplifie au maximum la fraction|sous forme (?:de|d'une) fraction/i.test(txt))sp.frac=true;


if(sp.frac)sp.final=true;


if((!step||/sans calculatrice/i.test(txt))&&sp.kind==="value"&&sp.round&&/arrondi|calculatrice|valeur approchée/i.test(txt)&&arrExpr(txt,sp))sp.arr=true;
if(sp.kind!=="value"||sp.sci||sp.final)return;





if((calcPermis(id,txt,sp,own)===false||(!step&&own!=="oui"&&!sp.round&&!(q.d>=3)&&finEcrivable(sp.value)))&&!(/valeur exacte/i.test(txt)&&/\\(?:ln|log)\b/.test(txt))&&!(/valeur exacte/i.test(txt)&&!step&&sp===q.spec&&/e\^|\bln\(|\blog\(/.test(String(q.canon||"")))){sp.final=true;if(CALC_POW.test(txt))sp.pow=true;}
};
mark(q.spec,txt0,q.calcul);
(q.parts||[]).forEach((x)=>mark(x.spec,txt0+" "+(x.label||""),x.calcul||q.calcul));
(q.guide||[]).forEach((g)=>mark(g.spec,txt0+" "+(g.ask||""),g.calcul||q.calcul,true));

if(id==="limites"&&q.d===1&&q.spec&&q.spec.kind==="value"&&!q.spec.sci)q.spec.final=true;


if(/\\ln\b|e\^\{|\\exp\b/.test(txt0+" "+String(q.sol||"")))[q.spec,...(q.parts||[]).map((x)=>x.spec)].forEach((sp)=>{if(sp&&((sp.kind==="value"&&!sp.final&&!sp.sci)||sp.kind==="expr"))sp.lnKeys=true;});



[q.spec,...(q.parts||[]).map((x)=>x.spec)].forEach((sp)=>{if(sp&&sp.kind==="expr"&&/\b(sin|cos|tan)\b/.test(String(sp.expr||"")))sp.fnTrig=true;});


if(/^(proba|probaxiomes|probarbre|condbayes|binomiale)$/.test(id))[q.spec,...(q.parts||[]).map((x)=>x.spec)].forEach((sp)=>{if(sp&&sp.kind==="value"&&!sp.frac&&isFinite(sp.value)&&sp.value>0&&sp.value<1)sp.pctOk=true;});


if(/^(proba|probaxiomes|probarbre|condbayes|binomiale|binom|probcond|probtot|bayes|normale)$/.test(id))(q.parts||[]).forEach((x)=>{const sp=x.spec;if(sp&&sp.kind==="value"&&isFinite(sp.value)&&sp.value>1&&sp.value<=100&&/en\s*%/.test(x.label||"")&&/probabilit|P\(|\\leq|\\geq|P\\left/i.test(x.label||""))sp.pctIn=true;});


if(/\\log(?![_a-z])|\\log_\{?10\b/.test(txt0+" "+String(q.sol||"")))[q.spec,...(q.parts||[]).map((x)=>x.spec)].forEach((sp)=>{if(sp&&((sp.kind==="value"&&!sp.final&&!sp.sci)||sp.kind==="expr"))sp.logKeys=true;});




{const T=txt0+" "+String(q.sol||"");if(/\\(?:sin|cos|tan)\b/.test(T)&&/°|\\circ/.test(T))[q.spec,...(q.parts||[]).map((x)=>x.spec)].forEach((sp)=>{if(sp&&sp.kind==="value"&&!sp.final&&!sp.sci&&!sp.exact&&!sp.radical&&!sp.pi&&!sp.choix)sp.trigKeys=true;});



if(/\\(?:sin|cos|tan)\b/.test(T)&&/°|\\circ/.test(T))(q.guide||[]).forEach((g)=>{const sp=g&&g.spec;if(sp&&sp.kind==="value"&&!sp.final&&!sp.sci&&!sp.exact&&!sp.radical&&!sp.pi&&!sp.choix&&/\\(?:sin|cos|tan)\b|\b(?:sin|cos|tan)\b/.test(String(g.ask||"")+" "+String(g.sol||"")))sp.trigKeys=true;});}



if(p&&p.system==="FR"&&typeof FR_NOTES==="function"){const r=FR_NOTES(id,q);if(r)q=q.fr&&!r.fr?Object.assign(r,{fr:q.fr}):r;}


if(p&&p.system==="FR"&&p.grade){
if(q.traps)q={...q,traps:q.traps.filter((t)=>!horsFRTexte(p.grade,String(t.m||"")))};
if(q.hints)q={...q,hints:q.hints.filter((h)=>!horsFRTexte(p.grade,String(h||"")))};
if(q.hint&&horsFRTexte(p.grade,String(q.hint)))q={...q,hint:plainTeX(typeof HINTS_FR_COL!=="undefined"&&HINTS_FR_COL[id]&&!horsFRTexte(p.grade,HINTS_FR_COL[id])?HINTS_FR_COL[id]:HINTS[id]&&!horsFRTexte(p.grade,HINTS[id])?HINTS[id]:"Relis l'énoncé et fais un calcul à la fois.")};
}





q=approxLong(q);



if(typeof q.q==="string"&&/\\\)\s*;\s*\\\(/.test(q.q)){const NUMF="\\\\\\(\\s*-?\\s*(?:\\d[\\d{},.'’]*|\\\\[dt]?frac\\{-?\\d+\\}\\{\\d+\\}|-?\\\\sqrt\\{\\d+\\})(?:\\s*(?:\\\\,)?\\\\%)?\\s*\\\\\\)";
const RL=new RegExp(NUMF+"(?:\\s*;\\s*"+NUMF+"){2,}","g");


const txt=q.q.replace(/\\\(.*?\\\)/g," "),stat=!/[Ll]equel|[Ll]aquelle|[Ll]esquel|ces nombres|ces valeurs|[Pp]armi|[Cc]ombien de ces|solution/.test(txt)&&/moyenne|médiane|étendue|\bmode\b|série|données|\bnotes?\b|températures?|mesures?|relevés?|effectifs?|fréquences?|sondage|statisti|résultats|tailles|âges|scores?|points obtenus|précipitations|ventes|temps (de|des|réalisés)/i.test(txt);
const q2=q.q.replace(RL,(m)=>stat?'<span class="serie">'+m+"</span>":'<span class="vals">'+m.split(/\s*;\s*/).map((x)=>'<span class="val">'+x+"</span>").join('<span class="vsep">;</span>')+"</span>");
if(q2!==q.q)q={...q,q:q2};}




if(typeof q.q==="string"&&/\\\)\s*;\s*\\\(/.test(q.q)&&!/class="(vals|serie)"/.test(q.q)){
const txt=q.q.replace(/\\\(.*?\\\)/g," ");
if(/[Pp]armi (ces|les)|[Cc]ombien de ces|[Ll]esquel|[Ll]aquelle|[Ll]equel/.test(txt)){
const F="\\\\\\((?:(?!\\\\\\)).)*\\\\\\)";
const simple=(x)=>/^\\\(\s*-?[\d{},.'’\s]+(?:°|\\,?\\%|\^\\circ)?\s*\\\)$/.test(x);
const q2=q.q.replace(new RegExp(F+"(?:\\s*;\\s*"+F+"){2,}","g"),(m)=>{const it=m.split(/\s*;\s*(?=\\\()/);
return it.every(simple)?'<span class="vals">'+it.map((x)=>'<span class="val">'+x+"</span>").join('<span class="vsep">;</span>')+"</span>"
:'<span class="flist">'+it.map((x)=>'<span class="fli">'+x+"</span>").join("")+"</span>";});


const SUIV={nombres:"suivants",valeurs:"suivantes",expressions:"suivantes",fonctions:"suivantes",égalités:"suivantes",équations:"suivantes",affirmations:"suivantes"};
const q3=q2.replace(/([Pp]armi les (\S+)) (<span class="flist">(?:<span class="fli">.*?<\/span>)+<\/span>), ([^?]*\?)/,(m,a,w,L,r)=>a+" "+(SUIV[w]||"suivants")+", "+r+" "+L);
const q4=q3.replace(/(<span class="flist">(?:<span class="fli">.*?<\/span>)+<\/span>)\s*\.(?=\s|$)/g,"$1");
if(q4!==q.q)q={...q,q:q4};
}
}
if(p&&p.system==="FR"&&typeof frLocal==="function"){
const SKIP=new Set(["spec","canon","code","id","ctx","e","expr","values","value"]);

const loc=(v,d)=>typeof v==="string"?(typeof frIdTxt==="function"&&!/^\s*<svg/.test(v)?frIdTxt(id,frLocalQ(v),p.grade):frLocalQ(v)):d>6||!v||typeof v!=="object"?v:Array.isArray(v)?v.map((x)=>loc(x,d+1))
:Object.getPrototypeOf(v)!==Object.prototype?v:Object.fromEntries(Object.entries(v).map(([k,x])=>[k,SKIP.has(k)?x:loc(x,d+1)]));
q=loc(q,0);
}

const un=(sp,t,a)=>{const k=!sp||sp.unit?0:unitOf(t,sp,a);if(k)sp.unit=k;};
un(q.spec,q.sol,q.q);(q.parts||[]).forEach((x)=>un(x.spec,q.sol,x.label));(q.guide||[]).forEach((g)=>un(g.spec,g.sol,g.ask));
if(q.traps)q.traps=fusionPieges(q.traps);
return q;
},
make(state,id,d,seed,vary,forme){




if(forme&&forme.ctx){
const n=forme.n||150,kmax=forme.k||6,best=forme.best||(()=>0),s0=1+Math.floor(Math.random()*999983);
let r=null,rs=-Infinity,hits=0;
for(let k=0;k<n&&hits<kmax;k++){let c=null;try{c=this.make(state,id,d,s0+k*7877);}catch(e){c=null;}
if(c&&c.ctx===forme.ctx){hits++;const s=best(c);if(s>rs){r=c;rs=s;}}}
return rs>-Infinity?r:null;
}
let level=d||this.difficulty(state,id);
const asked=level;



const keep=(q)=>{if(q&&typeof q==="object"&&q.d&&q.d!==4&&asked!==4)q.d=q.d<level?Math.max(1,asked-(level-q.d)):asked;return q;};





const UP11=["prio","carres",
"monomes","pctvar"];





if(level===1&&UP11.includes(id)&&state&&state.profile&&state.profile.system==="CH"&&state.profile.track!=="mp"&&state.profile.grade===11)level=2;







const UPMP={
12:["prio","rel","arith","fracadd","fracmul","fracsimp","fracconv","fracops","puiss","rac","premiers","divcrit","pctvar",
"monomes","distrib","parenth","formule","eq1","eqfrac","probeq","eq2","eq2fact","sys2","sysprob","pyth","pythfig","pythrec",
"thales","angles","cercthales","geocomb"],
13:["affine","modaff","affzero","droitesinter"],
};
if(level===1&&state&&state.profile&&state.profile.system==="CH"&&state.profile.track==="mp"&&(UPMP[state.profile.grade]||[]).includes(id))level=2;




const UP9=[];
if(level===1&&UP9.includes(id)&&state&&state.profile&&state.profile.system==="CH"&&state.profile.track!=="mp"&&state.profile.grade===9)level=2;








const UP10={numer:2};
if(level<4&&UP10[id]&&level<UP10[id]&&state&&state.profile&&state.profile.system==="CH"&&state.profile.track!=="mp"&&state.profile.grade===10)level=UP10[id];


const UP2={rel:12};



const P12=state&&state.profile&&state.profile.system==="CH"&&state.profile.track!=="mp"&&state.profile.grade===12&&typeof PRET12!=="undefined"&&PRET12.includes(id);

const P13=state&&state.profile&&state.profile.system==="CH"&&state.profile.track!=="mp"&&state.profile.grade===13&&typeof PRET13!=="undefined"&&PRET13.includes(id);

const P14=state&&state.profile&&state.profile.system==="CH"&&state.profile.track!=="mp"&&state.profile.grade===14&&typeof PRET14!=="undefined"&&PRET14.includes(id);

const P15=state&&state.profile&&state.profile.system==="CH"&&state.profile.track!=="mp"&&state.profile.grade===15&&typeof PRET15!=="undefined"&&PRET15.includes(id);
if(level===2&&UP2[id]&&!P12&&!P13&&!P14&&!P15&&state&&state.profile&&state.profile.grade>=UP2[id])level=3;



if(level<3&&!P12&&!P13&&!P14&&!P15&&state&&state.profile&&state.profile.system==="CH"&&state.profile.track!=="mp"&&state.profile.grade>=12){
if(UPC_MIN[id])level=Math.max(level,UPC_MIN[id]);else if(UPC.includes(id))level+=1;
}




const PF6=state&&state.profile&&state.profile.system==="FR"&&state.profile.grade===6&&typeof PRETFR6!=="undefined"&&PRETFR6.includes(id);
if(level<3&&!PF6&&state&&state.profile&&state.profile.system==="FR"&&typeof UPFR!=="undefined"&&UPFR[state.profile.grade]&&UPFR[state.profile.grade][id])level=Math.max(level,UPFR[state.profile.grade][id]);

if(seed&&state&&state.profile&&state.profile.system==="FR"){let q=this.build(id,level,seed,state.profile);for(let k=1;k<=100&&horsCO(state,id,q);k++)q=this.build(id,level,seed+k*977,state.profile);

if(horsCO(state,id,q)&&level>1)return this.make(state,id,level-1,seed);
return keep(this.finalize(state,id,q));}

if(seed){let q=this.build(id,level,seed,state&&state.profile);for(let k=1;k<=12&&q&&q.fr&&horsCO(state,id,q);k++)q=this.build(id,level,seed+k*977,state&&state.profile);return keep(this.finalize(state,id,q));}
const rec=((state.recentQ=state.recentQ||{})[id]=(state.recentQ[id]||[]));
const key=(q)=>{let h=0;for(const c of String(q.q)+JSON.stringify(q.spec))h=(h*31+c.charCodeAt(0))|0;return h;};
let q;

const ctxs=((state.recentCtx=state.recentCtx||{})[id]=(state.recentCtx[id]||[]));


const forms=((state.recentForm=state.recentForm||{})[id]=(state.recentForm[id]||[]));



const pKey=(x)=>x&&x.spec&&x.spec.kind==="multi"?"p:"+(x.ctx||String(x.q).replace(/\\\(.*?\\\)|<[^>]*>/g," ").replace(/[^A-Za-zÀ-ÿ' ]/g," ").trim().split(/\s+/).slice(0,4).join(" ").toLowerCase()):null;
const cday=(state.ctxDay=state.ctxDay||{}),lim=addDays(day(),-6),stale=(x)=>{const k=pKey(x);return!!(k&&cday[k]&&cday[k]>=lim)||sceneStale(state,sceneKey(x));};


const short4=level===4&&this.weak4(state),long4=(x)=>short4&&!!x&&x.d===4&&Array.isArray(x.parts)&&x.parts.length>3;
const calcs=(state.recentCalc=state.recentCalc||[]);
let found=false,fresh1=null,lastOk=null,lv=level,okLv=null;


for(let k=0,t=0;k<16&&!found&&t<60+15*(level-lv);t++){
if(t&&t%15===0&&!lastOk&&lv>1){



okLv=this.levelForm(state,id,lv,short4?long4:null);
if(!okLv)lv-=1;
}
q=this.build(id,lv,undefined,state&&state.profile);
if(horsCO(state,id,q)||long4(q))continue;
k++;lastOk=q;
const fresh=!rec.includes(key(q))&&!(q.ctx&&ctxs.includes(q.ctx))&&!stale(q)&&!(calcFam(q)&&calcs.slice(-2).includes(calcFam(q)))&&!(vary&&this.twinToday(state,{...q,id}));
if(fresh&&!forms.includes(qForm(q)))found=true;
else if(fresh&&!fresh1)fresh1=q;
}
if(!found&&fresh1)q=fresh1;
else if(!found&&lastOk)q=lastOk;
else if(!found&&okLv)q=okLv;
if(vary&&stale(q)&&level===4)return this.make(state,id,3);
if(pKey(q)){for(const k in cday)if(cday[k]<lim)delete cday[k];cday[pKey(q)]=day();}
sceneNote(state,sceneKey(q));
rec.push(key(q));state.recentQ[id]=rec.slice(-15);



state.recentCtx[id]=[...ctxs,q.ctx||""].slice(-2);
state.recentForm[id]=[...forms,qForm(q)].slice(-2);
state.recentCalc=[...calcs,calcFam(q)||""].slice(-3);
return keep(this.finalize(state,id,q));
},



levelForm(state,id,lv,bad){
const p=(state&&state.profile)||{},k=[p.system,p.track,p.grade,p.niv,id,lv,bad?"court":""].join("|"),M=(this._lvForm=this._lvForm||{});
if(k in M)return M[k]?this.build(id,lv,M[k],p):null;
M[k]=0;
for(let s=1;s<=40;s++){let q=null;try{q=this.build(id,lv,s,p);}catch(e){q=null;}if(q&&!horsCO(state,id,q)&&!(bad&&bad(q))){M[k]=s;return q;}}
return null;
},

build(id,level,seed,prof){
seed=seed||Math.floor(Math.random()*46655)+1;

Engine.curProf=prof||(typeof state!=="undefined"&&state&&state.profile)||null;
R.seed(seed*7919+level*104729+[...id].reduce((a,c)=>a+c.charCodeAt(0),0));
const code=id+"-"+level+"-"+seed.toString(36);


const tidy=(t)=>typeof t!=="string"?t:t.replace(/([(=+\-\s]|\\\()(-?)1\\pi(?![a-zA-Z])/g,"$1$2\\pi").replace(/([(=+\-\s{]|\\\()(-?)1([a-z])(?![a-z{])/g,"$1$2$3").replace(/([(=+\s{]|\\\()-1([A-Z])(?![a-zA-Z{])/g,"$1-$2").replace(/\+\s*-\s*(?=[\da-z(\\])/g,"- ").replace(/-\s*-\s*(?=[\da-z(\\])/g,"+ ")

.replace(/(^|[^\w)}'′\\])(-?(?:\d+|[ak])?)((?:\([^()]*\)){2,})/g,(m,b,c,g)=>{const fs=g.match(/\([^()]*\)/g);if(fs.filter((f)=>f==="(x)").length!==1||fs.length<2||/\\|∘/.test(g))return m;return b+c+"x"+fs.filter((f)=>f!=="(x)").join("");});



const frOwn=(f)=>!!(f.fr&&prof&&prof.system==="FR"&&f.fr.includes(prof.grade));
let pl=level===4&&hasProb(id)?probList(id).concat(((typeof PROBX!=="undefined"&&PROBX[id])||[]).filter((f)=>(!f.co||!prof||(prof.system==="CH"&&prof.track!=="mp"&&f.co.includes(prof.grade)))&&(!f.fr||frOwn(f)))):[];
if(pl.some((f)=>f.only&&frOwn(f)))pl=pl.filter((f)=>f.only&&frOwn(f));
if(pl.length){const p=moneyQ(R.pick(pl)());
const P={...p,q:tidy(plainTeX(p.q)),sol:tidy(plainTeX(p.sol)),hints:(p.hints||[]).map(plainTeX)};if(p.parts)P.parts=p.parts.map((x)=>({...x,label:plainTeX(x.label)}));
return{...P,id,d:4,seed,code,spec:{kind:"multi"},hint:P.hints[0]};}




const tire=(Lv)=>{
let vs=[].concat((typeof VAR!=="undefined"&&VAR[id]&&VAR[id][Lv])||[],(typeof VARX!=="undefined"&&VARX[id]&&VARX[id][Lv])||[]);





if(vs.some((f)=>f.ma2)){const Pm=prof||(typeof state!=="undefined"&&state&&state.profile)||null;if(!isMA2(Pm))vs=vs.filter((f)=>!f.ma2);}
if(vs.some((f)=>f.co||f.fr)){const P0=prof||(typeof state!=="undefined"&&state&&state.profile)||null,own=(f)=>!!(P0&&((f.co&&P0.system==="CH"&&P0.track!=="mp"&&f.co.includes(P0.grade))||(f.fr&&P0.system==="FR"&&f.fr.includes(P0.grade)))),mine=vs.filter((f)=>(f.co||f.fr)&&own(f));vs=mine.some((f)=>f.only)?mine.filter((f)=>f.only):vs.filter((f)=>!(f.co||f.fr)||own(f));}
const only=vs.length>0&&vs.every((f)=>f.only),vk=only?1+Math.floor(R.rand()*vs.length):vs.length?Math.floor(R.rand()*(vs.length+1)):0;
return vk?vs[vk-1]():GEN[id](Lv);
};
const mv=n1VersN2(id,prof||(typeof state!=="undefined"&&state&&state.profile)||null);
let q,keep=null,wantNE=null,nuNE=null;
for(let k=0;k<6;k++){
if(k)R.seed(seed*7919+level*104729+[...id].reduce((a,c)=>a+c.charCodeAt(0),0)+k*15485863);


let q0=null;

const tire0=()=>{let c=null;if(mv&&level===2&&R.rand()<Math.min(0.3,0.1*mv.length))for(let j=0;j<40&&!c;j++){const d=tire(1);if(d&&mv.includes(d.ctx))c=d;}
if(!c){c=tire(level);if(mv&&level===1)for(let j=0;j<40&&c&&mv.includes(c.ctx);j++)c=tire(1);}return c;};
if(!q0)q0=tire0();



const pfNE=prof||(typeof state!=="undefined"&&state&&state.profile)||null,pNE=quotaNE(id,level,pfNE);
if(pNE!=null&&wantNE===null)wantNE=((((+seed||0)*0.6180339887498949+level*0.137)%1)+1)%1<Math.abs(pNE);
if(pNE!=null&&nuNE===null)nuNE=!!(q0&&nueNE(id,q0));


if(pNE!=null&&nuNE&&wantNE&&QUOTA_FCT.has(id)&&!nonEntier(q0)){for(let j=0;j<24;j++){let c=null;try{c=tire0();}catch(e){c=null;}if(c&&c.ctx===q0.ctx&&nueNE(id,c)&&nonEntier(c)){q0=c;break;}}}
else if(pNE!=null&&nuNE&&(wantNE||pNE>0)){const want=wantNE,pool=typeof FRAC_NE!=="undefined"&&FRAC_NE[id];
for(let j=0;j<16&&q0&&!(nueNE(id,q0)&&nonEntier(q0)===want);j++){let c=null;if(want&&pool&&!(j%2)){try{c=pool(level);if(c)c.co=[pfNE.grade];}catch(e){c=null;}}q0=c||tire0();}}
q=q0;
q.q=tidy(q.q);q.sol=tidy(q.sol);
if(trivialQ(q,k))continue;
if(!answerShown(q)){keep=null;break;}
if(!keep)keep=q;
}
if(keep)q=keep;
q=moneyQ(q);
if(q.guide)q.guide=q.guide.map((g)=>({...g,ask:colonBreak(tidy(g.ask)),sol:colonBreak(tidy(g.sol))}));
q.q=listBreak(colonBreak(q.q));q.sol=colonBreak(q.sol);
if(q.traps)q.traps=q.traps.map((t)=>({...t,m:colonBreak(t.m)}));
if(q.hints)q.hints=q.hints.map(colonBreak);
if(q.traps&&q.spec&&q.spec.kind==="value")q.traps=q.traps.filter((t)=>isFinite(t.v)&&Math.abs(t.v-q.spec.value)>Math.max(q.spec.round||0,1e-6*(Math.abs(q.spec.value)>=1?Math.abs(q.spec.value):Math.max(Math.abs(q.spec.value),1e-300))));




if(q.traps)q.traps=fusionPieges(causePieges(id,prof||(typeof state!=="undefined"&&state&&state.profile)||null,q.traps));
if(q.guide)q.guide=q.guide.map((g)=>(g&&g.traps?{...g,traps:fusionPieges(g.traps)}:g));
if(q.parts)q.parts=q.parts.map((p)=>({...p,label:colonBreak(tidy(p.label))}));

if(q.spec&&q.spec.kind==="value"&&/notation scientifique/.test(q.q)&&!/^Calcule : /.test(q.q)){
q.spec={...q.spec,sci:true};
if(!q.canon){const e=Math.floor(Math.log10(Math.abs(q.spec.value))+1e-9),a=+(q.spec.value/ 10**e).toFixed(8);q.canon=String(a).replace(".",",")+"*10^"+e;}
}


if(q.choix&&q.spec&&q.spec.kind==="value"&&Number.isInteger(q.spec.value)&&typeof q.sol==="string"&&!new RegExp("\\("+q.spec.value+"\\)").test(q.sol)){
const lab=new RegExp("<br>\\s*\\("+q.spec.value+"\\)\\s*(?:&nbsp;)?\\s*([\\s\\S]*?)(?:<br|$)").exec(String(q.q||""));
if(lab&&(lab[1].match(/\\\(/g)||[]).length===(lab[1].match(/\\\)/g)||[]).length&&!/Écris son numéro|Tape/.test(lab[1]))q.sol=q.sol.replace(/\s*$/,"")+" Réponse : ("+q.spec.value+") "+lab[1].trim().replace(/[.;]$/,"")+".";
}

return{...q,id,d:level,seed,code,hint:plainTeX((HINT_VAR_AVANT.has(id)&&hintVar(id,q))||q.hint||hintForme(id,{...q,d:level},Engine.curProf)||hintVar(id,q)||hintFit(HINTS[id],q))};
},

horsCO(state,id,q){return horsCO(state,id,q);},


fromCode(code,prof){
const m=/^([a-z0-9]+)-([1-4])-([a-z0-9]+)$/.exec(String(code).trim().toLowerCase());
if(!m||!GEN[m[1]]||(m[2]==="4"&&!hasProb(m[1])))return null;
return this.build(m[1],+m[2],parseInt(m[3],36),prof);
},


placementPlan(state){
const all=this.eligible(state),recent=all.filter((id)=>this.isRecent(state,id));
let ids=recent.length>=3?recent:all;




if(state.profile.system==="FR"){const cur=new Set(this.catalog(state.profile).filter((c)=>c.current).map((c)=>c.id)),rep=all.filter((id)=>cur.has(id));if(rep.length>=5)ids=rep;}
const byTheme={};
for(const id of ids){
const n=NOTIONS.find((x)=>x.id===id);
(byTheme[n.theme]=byTheme[n.theme]||[]).push(n);
}
const pl=(n)=>placeOf(n,state.profile);
Object.values(byTheme).forEach((arr)=>arr.sort((a,b)=>pl(b)[0]-pl(a)[0]||pl(b)[1]-pl(a)[1]));
const plan=[];
while(plan.length<5&&Object.values(byTheme).some((a)=>a.length)){
for(const arr of Object.values(byTheme))if(arr.length&&plan.length<5)plan.push(arr.shift().id);
}
return plan;
},




placementLevel(state,i){return i<=1?1:Math.min(2,difficultyCap(state.profile));},



placementMake(state,id,i){
const d=this.placementLevel(state,i),len=(q)=>String(q.q||"").replace(/\\\(.*?\\\)/g," f ").replace(/<[^>]*>/g," ").split(/\s+/).filter(Boolean).length+40*((q.parts||[]).length);
let best=null,bl=Infinity;
for(let k=0;k<5;k++){const q=this.make(state,id,d);if(!q)continue;const l=len(q);if(l<bl){best=q;bl=l;}if(l<=35)break;}
return best;
},

placementResult(state,id,ok,d=2,q){
this.updateElo(state,id,d,ok===true?1:0);
this.recordComp(state,id,d,ok===true?1:0,formKey(q));
const s=state.notions[id];
masteryLog(s,d,ok===true?1:0,formKey(q));


if(ok===true)Object.assign(s,{m:0.75,box:2,due:addDays(day(),3),seen:Math.max(1,s.seen||0),lessonSeen:true});
else if(ok===false)Object.assign(s,{m:0.3,box:0,due:day()});
else Object.assign(s,{m:0.2,box:0,due:day()});
s.placed=true;
},





oldNeed(state){
const el=this.eligible(state),old=el.filter((id)=>!this.isRecent(state,id)),need=new Set();
const coince=(s)=>s.seen>0&&(s.m<0.45||(s.fails||0)>=2);
for(const id of old)if(coince(state.notions[id]))need.add(id);




const acquis=(p)=>state.profile.system==="FR"&&state.notions[p].m>=0.8&&!(state.notions[p].fails||0);
for(const id of el)if(!old.includes(id)&&state.notions[id].seen>=2&&coince(state.notions[id]))for(const p of PREREQ[id]||[])if(old.includes(p)&&!acquis(p))need.add(p);
if(this.eloDrop(state))old.forEach((id)=>need.add(id));
return need;
},
eloDrop(state){const lim=addDays(day(),-30),peak=Math.max(state.elo.r,...((state.elo.log||[]).filter((x)=>x[0]>=lim).map((x)=>x[1])));return peak-state.elo.r>=120;},

isRecent(state,id){
const pl=placeOf(NOTIONS.find((n)=>n.id===id),state.profile);
const n=NOTIONS.find((x)=>x.id===id);
if(n&&n.prim)return false;
return pl&&(pl[0]>=state.profile.grade-1||this.reprise(state.profile,n));
},





reprise(profile,n){
if(!n||profile.track==="mp")return false;
if(profile.system!=="FR")return(n.again||[]).includes(profile.grade);
return(n.againFR||[]).includes(profile.grade)||(typeof FR_SHOW!=="undefined"&&(FR_SHOW[profile.grade]||[]).includes(n.id));
},




repriseAncienne(state,id){
const p=state.profile;if(p.system!=="FR"||p.grade>9)return false;
const n=NOTIONS.find((x)=>x.id===id),pl=n&&placeOf(n,p);
return!!pl&&pl[0]<p.grade-1&&this.reprise(p,n);
},



prevPenalty(state){
const g=state.profile.grade,el=this.eligible(state),out=new Set(),keep=new Set();
const coince=(s)=>!!s&&s.seen>0&&(s.m<0.45||(s.fails||0)>=2);
const yearOf=(id)=>{const n=NOTIONS.find((x)=>x.id===id),pl=n&&placeOf(n,state.profile);return!pl?null:pl[0]===g||this.reprise(state.profile,n)?0:pl[0]===g-1?-1:-2;};
for(const id of el)if(yearOf(id)===0&&state.notions[id].seen>=2&&coince(state.notions[id]))for(const p of PREREQ[id]||[])keep.add(p);
for(const id of el)if(yearOf(id)===-1&&!coince(state.notions[id])&&!keep.has(id))out.add(id);



if(state.profile.system==="FR")for(const id of el){const n=NOTIONS.find((x)=>x.id===id),pl=n&&placeOf(n,state.profile);if(pl&&pl[0]<g&&this.reprise(state.profile,n)&&!coince(state.notions[id])&&!keep.has(id))out.add(id);}
return out;
},

pool(state,kind){
return this.eligible(state);
},


oldLevels(state,id,levels,target){
const s=state.notions[id],weak=s.m<0.45||this.eloDrop(state);

if(this.underFloor(state))return levels.filter((d)=>itemRating(state.profile,id,d)>=state.elo.r-350);
return levels.filter((d)=>weak?d>=2:d>=3&&itemRating(state.profile,id,d)>=target-150);
},

recentRate(state){const L=state.last1||[];return L.length>=ADAPT.min?L.reduce((a,b)=>a+b,0)/ L.length:null;},



adapt(state,ok1,sc){
if(!Array.isArray(state.last2))state.last2=(state.last1||[]).slice();
state.last2=[...state.last2,ok1?1:sc>=0.5?0.5:0].slice(-ADAPT.win);
state.last1=[...(state.last1||[]),ok1?1:0].slice(-ADAPT.win);
const r=this.recentRate(state);if(r===null)return;
let a=state.tadj||0;
if(r<ADAPT.low||(a<0&&r<ADAPT.aim-0.05)||(a>0&&r<ADAPT.aim))a-=ADAPT.down;
else if(r>ADAPT.high||(a<0&&r>ADAPT.aim+0.05))a+=ADAPT.up;
state.tadj=Math.max(ADAPT.lo,Math.min(ADAPT.hi,a));
},
underFloor(state){const r=this.recentRate(state);return(state.tadj||0)<=ADAPT.floor&&r!==null&&r<ADAPT.aim-0.05;},


chooseFormat(state,exclude=[],today=day()){
const since=addDays(today,-7),log=(state.formats||[]).filter((f)=>f.date>=since&&f.date<today);
const recentRev=log.some((x)=>x.f==="revision"&&x.date>=addDays(today,-3));
const yesterday=(state.formats||[]).filter((f)=>f.date<today).slice(-1)[0];
const due=this.eligible(state).filter((id)=>state.notions[id].due<=today).length;
let best=null;
for(const f of Object.keys(FORMATS)){
if(exclude.includes(f))continue;


let vp=null;
if(f==="visu"&&(state.placedOn===today||!(vp=this.visuPick(state,today))))continue;
let sc=WEEK[f]-log.filter((x)=>x.f===f).length;
if(vp&&vp.pri===0&&this.nowActive(state)&&addDays(state.now.since,7)>today)sc+=4.2;
else if(vp&&vp.pri<=1)sc+=1;
if(yesterday&&yesterday.f===f)sc-=f==="mixte"?1:3;
if(f==="revision")sc+=due>=4&&!recentRev?1:due>=4?0:-1;
if(f==="defi"&&!this.eligible(state).some((id)=>hasProb(id)&&this.isRecent(state,id)))sc-=0.5;

if(f==="defi"&&this.underFloor(state))sc-=1.5;


if(f==="defi"&&this.struggling(state))continue;

if(f==="defi"&&state.placedOn===today)continue;


if(f==="defi"&&((state.placedOn&&addDays(state.placedOn,7)>today)||this.underFloor(state)))continue;
sc+=Math.random()*0.4;
if(!best||sc>best.sc)best={f,sc};
}
return best?best.f:"mixte";
},






lessonDue(state,id){
const s=state.notions[id];
return!!(s&&typeof LESSONS!=="undefined"&&LESSONS[id]&&!s.lessonSeen&&(s.status==="encours"||s.m<0.4));
},





nowHas(state,id){return this.nowActive(state)&&state.now.ids.includes(id);},
lessonFirst(state,id){const s=state.notions[id];return this.lessonDue(state,id)&&(!s.seen||s.status==="encours")&&!this.nowHas(state,id);},






lessonHold(state){
if(!this.struggling(state))return false;
let last=null;
for(const s of Object.values(state.notions))if(s&&s.lessonDay&&(!last||s.lessonDay>last.lessonDay))last=s;
if(!last)return false;
return(last.ok||0)<=(last.lessonOk0||0)&&(last.seen||0)-(last.lessonN0||0)<4&&last.lessonDay>=addDays(day(),-7);
},
lessonPick(state,ids){
const now=this.nowActive(state)?state.now.ids:[],s=(id)=>state.notions[id];
const key=(id)=>(now.includes(id)?0:s(id).status==="encours"?1:2)*1e5+(s(id).status==="encours"||now.includes(id)?this.rank(state.profile,id):Math.round(s(id).m*1000));
return[...ids].sort((a,b)=>key(a)-key(b))[0]||null;
},






last2(state){const A=state.last1||[],B=state.last2;return Array.isArray(B)&&B.length===A.length&&B.every((v,i)=>(v===1)===(A[i]===1))?B:A;},
struggling(state){const L=this.last2(state),r=L.length?L.reduce((a,b)=>a+b,0)/ L.length:1;



return this.underFloor(state)||(L.length>=ADAPT.win&&r<ADAPT.low)||(L.length>=5&&r<0.35)||(L.length<5&&state.elo.n<20&&(state.placeMiss||0)>=3&&r<0.75);},




firstDayN(state){return 2;},


firstDayCap(state,plan){
return plan;
const out=plan.slice(0,this.firstDayN(state)).map((e)=>{const x=String(e).split("|");if(!/^PROB:/.test(x[0])&&+x[1]>2)x[1]="2";return x.join("|");});
return Object.assign(out,plan.noLesson?{noLesson:true}:{});
},



belowClass(state){
const h=harmos(state.profile.system,state.profile.grade),r0=700+(h-8)*150+100,L=state.last1||[];
return state.elo.r+(state.tadj||0)<r0||(L.length>=5&&L.reduce((a,b)=>a+b,0)/ L.length<ADAPT.aim);
},


weak4(state){return!!(state&&state.profile&&state.elo)&&(this.struggling(state)||this.belowClass(state));},
shortProb(state,id){
const c=(this._short=this._short||{}),k=[state.profile.system,state.profile.grade,state.profile.track,state.profile.niv,id].join("|");
if(!(k in c)){c[k]=false;for(let s=1;s<=24&&!c[k];s++){try{const q=this.build(id,4,s,state&&state.profile);if(q&&q.d===4&&Array.isArray(q.parts)&&q.parts.length>=2&&q.parts.length<=3&&!horsCO(state,id,q))c[k]=true;}catch(e){break;}}}
return c[k];
},
autoN(state){return this.struggling(state)||this.belowClass(state)?4:FORMATS.auto.slots.length;},
fmtText(state,f){if(f==="visu"&&this.struggling(state))return"Une animation, puis 2 questions.";const n=f==="auto"?this.autoN(state):0;return n&&n<FORMATS.auto.slots.length?n+" questions rapides, enchaînées.":FORMATS[f].text;},






visuPick(state,today=day()){
if(typeof VISU==="undefined"||!VISU.FORMAT||!state||!state.notions)return null;
const vz=state.visus||{},gap=addDays(today,-VISU_GAP),ok=new Set(VISU.FORMAT),C=[];
for(const id of this.eligible(state)){
const s=state.notions[id],now=this.nowHas(state,id);
if(!s||(!now&&!(s.seen>0)))continue;
const fail=(s.fails||0)>=1&&!!s.last&&s.last>=addDays(today,-7);
if(!now&&!fail&&!this.isRecent(state,id))continue;



const nn=NOTIONS.find((x)=>x.id===id),pl=nn&&placeOf(nn,state.profile);
if(!now&&!fail&&pl&&pl[0]<state.profile.grade)continue;
let v=null;try{v=VISU.lesson[id];}catch(e){v=null;}

const ks=(Array.isArray(v)?v:v?[v]:[]).filter((k)=>ok.has(k)&&k!==state.visuLast&&!(vz[k]&&vz[k]>gap)&&this.visuLevels(state,id,k).length);
if(!ks.length)continue;
ks.sort((a,b)=>((vz[a]||"")<(vz[b]||"")?-1:(vz[a]||"")>(vz[b]||"")?1:0));
C.push({id,anim:ks[0],pri:now?0:fail?1:2,vu:vz[ks[0]]||""});
}
C.sort((a,b)=>a.pri-b.pri||(a.vu<b.vu?-1:a.vu>b.vu?1:this.rank(state.profile,a.id)-this.rank(state.profile,b.id)));
return C.length?{id:C[0].id,anim:C[0].anim,pri:C[0].pri}:null;
},


visuFit(anim,id,q){
const r=typeof VISU!=="undefined"&&VISU.SUITE?VISU.SUITE[anim+"|"+id]:null;
if(r==null||!q)return true;
const w=r.split(" ").filter(Boolean),neg=w[0]==="-",c=q.ctx||"",t=String(q.q||"").toLowerCase();
const hit=(neg?w.slice(1):w).some((x)=>(x[0]==="~"?t.includes(x.slice(1)):x.endsWith("*")?!!c&&c.startsWith(x.slice(0,-1)):c===x));
return w.length>0&&hit!==neg;
},


visuLevels(state,id,anim){
const p=(state&&state.profile)||{},k=[p.system,p.track,p.grade,p.niv,id,anim].join("|"),M=(this._vLv=this._vLv||{});
if(k in M)return M[k];
const r=typeof VISU!=="undefined"&&VISU.SUITE?VISU.SUITE[anim+"|"+id]:null;
if(r==null)return(M[k]=[1,2,3]);
const L=[];
if(r)for(const lv of[1,2,3])for(let s=1;s<=40;s++){let q=null;try{q=this.build(id,lv,s,p);}catch(e){q=null;}if(q&&!horsCO(state,id,q)&&this.visuFit(anim,id,q)){L.push(lv);break;}}
return(M[k]=L);
},


visuPlan(state){
const p=this.visuPick(state);
if(!p)return null;
const cap=Math.max(1,Math.min(3,difficultyCap(state.profile)||3));
let L=[...new Set(this.visuLevels(state,p.id,p.anim).map((d)=>Math.min(d,cap)))];
if(this.struggling(state))L=L.slice(0,2);
if(L.length===1)L=[L[0],L[0]];
return Object.assign(L.map((d)=>p.id+"|"+d+"|app"),{noLesson:true,visu:p});
},
planSession(state,format){
if((format||this.todayFormat(state))==="visu"){const vp=this.visuPlan(state);if(vp)return vp;format="app";}
const plan=this.firstDayCap(state,this.ownYear(state,this.planSession0(state,format),format));




const id0=Array.isArray(plan)&&plan.length?String(plan[0]).split("|")[0]:"";
if((format||this.todayFormat(state))==="defi"&&id0&&!String(plan[0]).startsWith("PROB:")&&!((state.now&&state.now.ids)||[]).includes(id0)&&this.lessonDue(state,id0)){
const b=this.planSlots(state,["defi4"],{exclude:new Set(this.eligible(state).filter((id)=>this.lessonDue(state,id)))})[0];
if(b)plan[0]=b;
}
return plan;
},








ownYear(state,plan,format){
if(!Array.isArray(plan)||plan.length<3||this.nowActive(state)||this.struggling(state)||this.eloDrop(state)||state.placedOn===day())return plan;
const g=state.profile.grade,idOf=(e)=>String(e).split("|")[0];
const own=(id)=>{const n=NOTIONS.find((x)=>x.id===id),pl=n&&placeOf(n,state.profile);return!!pl&&pl[0]===g&&!n.prim;};
if(plan.some((e)=>own(idOf(e))))return plan;
const coince=(id)=>{const s=state.notions[id];return!!s&&s.seen>0&&(s.m<0.45||(s.fails||0)>=2);};

let at=-1;
for(const j of[...Array(plan.length).keys()].slice(1,-1).concat(plan.length-1))if(at<0&&!String(plan[j]).startsWith("PROB:")&&!coince(idOf(plan[j]))&&!this.lessonDue(state,idOf(plan[j])))at=j;
if(at<0)return plan;
const kind=String(plan[at]).split("|")[2]||"app",inPlan=new Set(plan.map(idOf));


const vue=(id)=>!!state.notions[id]&&state.notions[id].seen>0;
const ex=new Set(this.eligible(state).filter((id)=>!own(id)||inPlan.has(id)||!vue(id)));
const b=this.planSlots(state,[kind],{exclude:ex})[0];
if(!b)return plan;
const x=b.split("|"),les=this.lessonDue(state,x[0]);

if(les&&!plan.noLesson&&format!=="auto"&&(format||this.todayFormat(state))!=="auto")return plan;
if(les)x[1]="1";
plan[at]=x.join("|");
return plan;
},
planSession0(state,format){

const f=format||this.todayFormat(state),slots=f==="auto"?FORMATS.auto.slots.slice(0,this.autoN(state)):FORMATS[f].slots.slice(0,this.struggling(state)?3:9);
const el=this.eligible(state),pend=el.filter((id)=>this.lessonFirst(state,id));


const nowLes=el.filter((id)=>this.nowHas(state,id)&&this.lessonDue(state,id));
const noLes=(p)=>Object.assign(p,{noLesson:true});
if(!pend.length&&!nowLes.length)return this.planSlots(state,slots);
const exclude=new Set(pend);

if(f!=="auto"&&this.lessonHold(state)){const p=this.planSlots(state,slots,{exclude});if(new Set(p.map((e)=>String(e).split("|")[0])).size>=Math.min(2,p.length)&&p.length)return noLes(p);}
if(f==="revision"||f==="defi"){const p=this.planSlots(state,slots,{exclude});if(p.length)return noLes(p);}


if(f==="auto"){const p=this.planSlots(state,slots,{exclude});return p.length?p:this.planSlots(state,slots);}
const keep=this.lessonPick(state,[...pend,...nowLes]);
exclude.add(keep);
const rest=slots.length>=3?slots.slice(1,-1):slots.slice(1);
const k0=slots[0]==="defi4"?"defi":slots[0];
const out=[keep+"|1|"+k0,...this.planSlots(state,rest,{exclude})];


while(slots.length>=3&&out.length<slots.length-1)out.push(keep+"|"+Math.min(2,out.length)+"|"+(rest[0]==="defi4"?"defi":rest[0]||"app"));
return out;
},

oneLesson(state,plan,n){
const idOf=(e)=>String(e).split("|")[0],pend=plan.map(idOf).filter((id)=>state.notions[id]&&this.lessonDue(state,id));
if(!pend.length)return plan.slice(0,n);

if(this.lessonHold(state)){const r=plan.filter((e)=>!pend.includes(idOf(e)));if(r.length)return r.slice(0,n);}
const keep=this.lessonPick(state,pend),e0=plan.find((e)=>idOf(e)===keep).split("|");
const rest=plan.filter((e)=>!pend.includes(idOf(e)));
return[[keep,1,...e0.slice(2)].join("|"),...rest].slice(0,Math.max(1,n-1));
},

todayFormat(state){
const today=day();

if(!state.today||state.today.date!==today){
state.today={date:today,f:state.tomorrow&&state.tomorrow.date===today&&FORMATS[state.tomorrow.f]&&!(state.tomorrow.f==="defi"&&this.struggling(state))?state.tomorrow.f:this.chooseFormat(state)};

if(state.today.f==="visu"&&!this.visuPick(state,today))state.today.f=this.chooseFormat(state,["visu"]);
}

if(state.today.f==="defi"&&state.placedOn===today&&!state.today.choisi)state.today.f=this.chooseFormat(state,["defi"]);


if(state.today.f==="defi"&&!state.today.choisi&&!((state.now&&state.now.ids)||[]).length&&!this.eligible(state).some((id)=>!this.lessonDue(state,id)&&hasProb(id)))state.today.f="auto";
return state.today.f;
},

tomorrowFormat(state){
const tm=addDays(day(),1);
if(!state.tomorrow||state.tomorrow.date!==tm)state.tomorrow={date:tm,f:this.chooseFormat(state,[],tm)};
return state.tomorrow.f;
},

otherFormat(state){





const cur=this.todayFormat(state),order=Object.keys(FORMATS).filter((f)=>f!=="visu"||f===cur||this.visuPick(state));
state.today={date:day(),f:order[(order.indexOf(cur)+1)%order.length],choisi:true};
return state.today.f;
},

logFormat(state,f){
const today=day();
state.formats=(state.formats||[]).filter((x)=>x.date>=addDays(today,-30));
if(!state.formats.some((x)=>x.date===today&&x.f===f))state.formats.push({date:today,f});
},


planSlots(state,slots,opts={}){
const today=day(),elo=state.elo.r+(state.tadj||0)+plusDefiElo(state),cap=difficultyCap(state.profile),used=new Set(),plan=[],ex=opts.exclude||new Set();
const under=slots.length>=3&&this.underFloor(state),maxOld=slots.includes("rev")||under?2:1,mix=slots.length>1&&slots.every((k)=>k==="rev")&&state.profile.system==="CH";
let old=0;




const need=[...this.oldNeed(state)];
const wantRappel=slots.length>1&&need.length>0;
const rappelAt=wantRappel?slots.length-1-Math.floor(Math.random()*Math.min(2,slots.length)):-1;

const rappel2=wantRappel&&under?(rappelAt===slots.length-1?slots.length-2:slots.length-1):-1;

const nowIds=this.nowActive(state)?state.now.ids.filter((id)=>state.notions[id]&&["vu","encours"].includes(state.notions[id].status)):[];
const nowK=nowIds.length?(slots.length===1?1:Math.round((slots.length*2)/ 3)):0;




const prevPen=!this.nowActive(state)&&!this.struggling(state)&&!this.eloDrop(state)?this.prevPenalty(state):null;
const usedPair=new Set(),cnt=new Map(),weak4=this.weak4(state),mixLow=mix&&(under||weak4||this.struggling(state));





const pd4=plusDefiElo(state)>0;let pd4n=0;



const choose=(kind,base,rappel,only,isNow,free)=>{
let best=null,pool=only||this.pool(state,base);
if(kind==="rev"&&!only){const due=pool.filter((id)=>state.notions[id].due<=today||state.notions[id].m<0.5);if(due.length)pool=due;}
for(const id of pool){
if(ex.has(id))continue;
if(!free&&(cnt.get(id)||0)>=2)continue;
const s=state.notions[id],recent=this.isRecent(state,id),target=elo+TARGET[kind]+(s.easy||0)*120;


if(!isNow&&(rappel?recent:!recent))continue;
if(kind==="drill"&&!this.drillable(state,id))continue;
if(kind==="drill"&&!isNow&&!need.includes(id)&&this.repriseAncienne(state,id))continue;
let levels=[1,2,3].filter((d)=>d<=cap&&(base!=="defi"||d>=2)&&(kind!=="drill"||d===1));
if((kind==="defi4"||kind==="defi")&&hasProb(id)&&(!weak4||this.shortProb(state,id)))levels.push(4);
else if(kind==="app"&&pd4&&!pd4n&&recent&&hasProb(id)&&(!weak4||this.shortProb(state,id)))levels.push(4);
if(!recent)levels=this.oldLevels(state,id,levels,target);





if(kind!=="drill"&&levels.some((d)=>d>=2)&&this.minLevel(state,id)>=2)levels=levels.filter((d)=>d>=2);
for(const d of levels){
let sc=Math.abs(itemRating(state.profile,id,d)-target)/ 100;
if(rappel)sc=(s.m<0.45?-1:0)+Math.max(0,itemRating(state.profile,id,d)-target)/ 200;
if(s.due<=today&&base!=="defi")sc-=0.6;
if(kind==="app"||kind==="rev")sc-=(1-s.m)*0.8;
if(s.status==="encours")sc-=0.4;
if(this.prepActive(state)&&state.prep.ids.includes(id))sc-=1.2;
if(used.has(id))sc+=only?0.5:2;
else if(mix&&itemRating(state.profile,id,d)<=target+(mixLow?50:200)&&(!mixLow||(s.seen>0&&s.m>=0.45))&&this.vuMix(state,id)&&[...used].some((u)=>mixFam(u,id)))sc-=MIX_B;
if(usedPair.has(id+"|"+d))sc+=1;
if(d===4)sc-=kind==="defi4"?3:kind==="app"?0:0.3;
if(prevPen&&!rappel&&!isNow&&prevPen.has(id))sc+=PREV_PEN;




if(isNow&&s.last&&s.last<today&&s.last>=addDays(today,-2)&&(s.box||0)>=1)sc+=s.last===addDays(today,-1)?0.8:0.4;
sc+=Math.random()*0.5;
if(!best||sc<best.sc)best={id,d,sc};
}
}
return best;
};
const nowPart=[];
for(const[si,kind]of slots.entries()){
const base=kind==="defi4"?"defi":kind;
if(si<nowK&&si!==rappelAt&&si!==rappel2){
const b=choose(kind,base,false,nowIds,true);
if(b){if(b.d===4&&kind==="app")pd4n++;used.add(b.id);usedPair.add(b.id+"|"+b.d);cnt.set(b.id,(cnt.get(b.id)||0)+1);nowPart.push(b.id+"|"+b.d+"|"+base);continue;}
}
let best=(si===rappelAt||si===rappel2)&&old<maxOld?choose(kind,base,true,need):null;
if(best)old++;else best=choose(kind,base,false);
if(!best)best=choose(kind,base,true);
if(!best)best=choose(kind,base,false,null,false,true)||choose(kind,base,true,null,false,true);
if(!best)continue;
if(best.d===4&&kind==="app")pd4n++;
used.add(best.id);cnt.set(best.id,(cnt.get(best.id)||0)+1);
plan.push(best.id+"|"+best.d+"|"+base);
}

const all=[...nowPart.sort((x,y)=>+x.split("|")[1]-+y.split("|")[1]),...plan];
return mix?this.mixOrder(all):all;
},



vuMix(state,id){const s=state.notions[id];return!!s&&(s.seen>0||s.status==="vu"||s.status==="encours");},
mixOrder(plan){
const r=[...plan],out=[],idOf=(e)=>String(e).split("|")[0];
while(r.length){const i=out.length?r.findIndex((e)=>idOf(e)!==idOf(out[out.length-1])):0;out.push(r.splice(Math.max(0,i),1)[0]);}
return out;
},
mixHint(q){return/(?:r[ée]sous|calcule)[^.?:]{0,30}?(?:en factorisant|en développant|par (?:combinaison|substitution|factorisation)|avec une identité remarquable)|(?:à l'aide|en utilisant|grâce à|d'après|utilise) (?:du |de la |de l'|le |la |l')?(?:théorème|réciproque|formule|identité|Pythagore|Thalès|trigonom)/i.test(String((q&&q.q)||"").replace(/<[^>]*>/g," "));},



tooEasy(state,id,d,kind){
this.snap(state);
const s=state.notions[id];
s.easy=Math.min(3,(s.easy||0)+1);
s.m=Math.min(1,s.m+(1-s.m)*0.25);
s.box=Math.min(5,s.box+1);
s.due=addDays(day(),INTERVALS[s.box]);
if(s.status==="encours"&&s.m>0.7)s.status="vu";
const delta=this.updateElo(state,id,d,1,0.5);
this.recordComp(state,id,d,1);

const cap=difficultyCap(state.profile),top=hasProb(id)&&kind!=="drill"?4:Math.min(3,cap);
return{delta,next:d<top&&d<4?id+"|"+(d+1)+"|"+(kind==="drill"?"app":kind||"app"):null};
},



record(state,id,d,tries,solved,partial,q){
this.snap(state);
const s=state.notions[id],f=formKey(q);
this.noteToday(state,id,q);
masteryLog(s,d,(partial!==undefined?partial>=0.99&&tries<=1:solved&&tries===1)?1:(partial!==undefined?partial>=0.5:solved)?0.5:0,f);
s.fails=(partial!==undefined?partial<0.5:!solved)?(s.fails||0)+1:solved&&tries===1?0:s.fails||0;
if(typeof Badges!=="undefined")Badges.onAnswer(state,id,d,tries,solved,partial);
if(typeof Mineraux!=="undefined")Mineraux.onAnswer(state,d,partial!==undefined?partial>=0.99:solved&&tries===1,id);
if(partial!==undefined){
this.recordComp(state,id,d,partial,f);
s.seen++;
s.m=Math.min(1,Math.max(0,s.m+(partial-0.5)*0.2));
if(partial>=0.99){s.box=Math.min(5,s.box+1);s.ok++;}else if(partial<0.5)s.box=0;
s.due=addDays(day(),partial>=0.99?INTERVALS[s.box]:1);
this.adapt(state,partial>=0.99&&tries<=1,partial>=0.5?0.5:0);
return partial;
}
const today=day();

if(s.lessonSeen&&!s.lessonDay){s.lessonDay=today;s.lessonOk0=s.ok||0;s.lessonN0=s.seen||0;}
s.seen++;
s.last=today;
if(solved&&tries===1){
s.m=Math.min(1,s.m+(1-s.m)*(0.18+0.06*d));
s.box=Math.min(5,s.box+1);
s.ok++;
}else if(solved){
s.m=Math.min(1,s.m+(1-s.m)*0.06);
}else{
s.m=s.m*0.6;
s.box=0;
if(s.easy)s.easy--;
}
s.due=addDays(today,solved&&tries===1?INTERVALS[s.box]:1);
if(s.status==="encours"&&s.m>0.7)s.status="vu";
const sc=solved?(tries===1?1:0.5):0;
this.adapt(state,sc===1,sc);
this.recordComp(state,id,d,sc,f);
this.unlock(state);
return sc;
},




finishDay(state,answered,score,tried=true){
const today=day();
if(answered>0){
if(tried&&typeof Badges!=="undefined")Badges.onDay(state,today);

let joker=false;
if(tried&&state.streak.last!==today){
const wk=this.weekOf(today);
if(state.streak.last===addDays(today,-1))state.streak.count++;
else if(state.streak.count&&state.streak.last===addDays(today,-2)&&state.streak.jokerWk!==wk){state.streak.count++;state.streak.jokerWk=wk;joker=true;}
else state.streak.count=1;
}
if(tried){state.streak.last=today;state.streak.best=Math.max(state.streak.best||0,state.streak.count);}



const h=state.history.find((x)=>x.date===today);
if(h){h.n+=answered;h.score+=score;if(tried)h.t=1;}else state.history.push({date:today,n:answered,score,t:tried?1:0});
state.history=state.history.slice(-120);
return joker?"joker":"";
}
return"";
},




autoAcquis(s){
if(!s||this.mastered(s))return false;
const a=Array.isArray(s.att)?s.att:[];
if(!a.length||a[a.length-1][2]===0)return false;
return new Set(a.filter((x)=>x[1]===1&&x[2]===1).map((x)=>x[0])).size>=2;
},

practiced(x){return!!x&&x.n>0&&x.t!==0;},

weekOf(d){const x=new Date(d+"T12:00:00");return addDays(d,-((x.getDay()+6)%7));},

jokerFree(state,today=day()){return state.streak.jokerWk!==this.weekOf(today);},








isDrill(q){
if(!q||q.parts||!q.spec||q.fig||q.figure||q.ctx==="erreur"||q.spec.round||q.spec.radical)return false;


if(NO_DRILL.includes(q.id))return false;
const t=String(q.q||"").replace(/<[^>]+>/g," ").replace(/\\[()]/g,"").replace(/\s+/g," ").trim();


if(t.length>170||/mets? (?:le problème )?en équation|l'âge|ans de plus|ans de moins|(?:double|triple|quadruple) de (?:l'âge|celui|celle)|arrondi|au dixième|au centième|au millième|à l'unité|près\b|(?<!sans )calculatrice|\\approx|≈|Trouve l'erreur/i.test(t))return false;
const v=q.spec.value;
const simple=(x)=>Math.abs(x*100-Math.round(x*100))<1e-6||[2,3,4,5,6,7,8,9,10,12,15,16,20].some((d)=>Math.abs(x*d-Math.round(x*d))<1e-9);
if(q.spec.kind==="value"&&typeof v==="number"&&!simple(v))return false;
return true;
},
makeDrill(state,id){
for(let k=0;k<15;k++){let q=null;try{q=this.make(state,id,1,undefined,true);}catch(e){return null;}if(this.isDrill(q))return q;}
return null;
},

drillable(state,id){
const key=(state.profile.system||"")+(state.profile.track||"")+state.profile.grade+"|"+id;

if(!(key in DRILL_OK)){let n=0;for(let k=1;k<=8;k++){let q=null;try{q=this.make(state,id,1,k*101);}catch(e){}if(this.isDrill(q))n++;}DRILL_OK[key]=n>=4;}
return DRILL_OK[key];
},
swapLesson(state,plan,i){
const idOf=(e)=>String(e).split("|")[0],k=String(plan[i]).split("|")[2],kind=TARGET[k]!==undefined?k:"app";
const ex=new Set([...plan.map(idOf),...this.eligible(state).filter((id)=>this.lessonDue(state,id)||!state.notions[id].seen)]);
return this.planSlots(state,[kind],{exclude:ex})[0]||null;
},




easeNext(state,plan,i,id,d){
const nx=String(plan[i+1]||"").split("|");
if(!state.notions[nx[0]]||nx[2]==="rem"||String(plan[i+1]).startsWith("PROB:"))return null;
const feel=(x,dd)=>itemRating(state.profile,x,dd)-200*((state.notions[x]||{}).m||0);
const bar=feel(id,d),kind=nx[2]==="drill"?"drill":nx[2]||"app";
if(feel(nx[0],+nx[1]||1)<bar-50)return null;
const ok=(x,dd)=>GEN[x]&&state.notions[x]&&["vu","encours"].includes(state.notions[x].status)&&!this.lessonFirst(state,x)&&(kind!=="drill"||(dd===1&&this.drillable(state,x)));
if(d>1&&d!==4&&ok(id,d-1))return id+"|"+(d-1)+"|"+(kind==="drill"?"app":kind);
if(d===4&&ok(id,2))return id+"|2|"+kind;
const pre=(PREREQ[id]||[]).filter((p)=>ok(p,1)&&feel(p,1)<bar).sort((a,b)=>state.notions[a].m-state.notions[b].m)[0];
if(pre)return pre+"|1|rem";
const inPlan=new Set(plan.map((e)=>String(e).split("|")[0]));
const best=this.eligible(state).filter((x)=>x!==id&&!inPlan.has(x)&&this.isRecent(state,x)&&state.notions[x].seen>0&&ok(x,1)&&feel(x,1)<bar-50)
.sort((a,b)=>feel(a,1)-feel(b,1))[0];
return best?best+"|1|"+kind:null;
},










lessonShows(state,plan,j,sess){
const nid=String(plan[j]||"").split("|")[0];
if(!nid||String(plan[j]).startsWith("PROB:")||!state.notions[nid]||!this.lessonDue(state,nid))return false;
const S=sess||{};
if(S.noLesson||plan.noLesson||S.fmt==="auto")return false;
return!S.lessonDone&&(S.lessonAt==null||S.lessonAt===j);
},
replayNext(state,plan,i,id,d,kind,sess){
if(!this.struggling(state)||i+1>=plan.length||kind==="drill"||!(d>=1&&d<4)||!GEN[id]||!state.notions[id])return null;
const nx=String(plan[i+1]),nid=nx.split("|")[0];
if(nx.startsWith("PROB:")||(nid!==id&&this.lessonShows(state,plan,i+1,sess)))return null;
return id+"|"+Math.max(1,d-1)+"|"+(kind==="rem"||kind==="carnet"||!kind?"app":kind);
},







EX_STRUG:true,
EX_MAX:1,
exampleStep(state,id,q,o={}){
const s=state&&state.notions&&state.notions[id];
if(!s||!q||q.parts||!(q.d>=1&&q.d<4)||!q.sol||o.kind==="drill"||o.fmt==="auto"||o.weekly||o.ctest||o.prep||o.redo)return 0;
if(o.lessonShown===id||o.replay||(o.shown||0)>=this.EX_MAX||!(this.EX_STRUG?this.struggling(state):this.weak4(state)))return 0;
if(s.ex===1||s.ex===2)return s.ex;
if(s.ex===undefined&&(!s.seen||(s.fails||0)>=1))return 1;
return 0;
},



exampleResult(state,id,step,ok1,o={}){
const s=state&&state.notions&&state.notions[id];
if(!s)return;
if(step===1)s.ex=ok1?2:1;
else if(step===2)s.ex=ok1?3:1;
else if((o.lessonShown===id||o.replay)&&this.weak4(state)&&(s.ex===undefined||s.ex<3))s.ex=ok1?2:1;
else if(!ok1&&this.weak4(state)&&o.kind!=="drill"&&o.fmt!=="auto"&&!o.ctest&&!o.prep&&!o.weekly)s.ex=s.ex===3?2:s.ex||1;
},



exampleCut(t){
const st=t&&t.sol?splitSol(t.sol)||[t.sol]:[],sp=t&&t.spec;
if(st.length<2||!sp)return 0;
const vals=sp.kind==="value"?[sp.value]:sp.kind==="set"&&Array.isArray(sp.values)?sp.values:[];
if(!vals.length||!vals.every((v)=>typeof v==="number"&&isFinite(v)))return 0;
const fmt=(v)=>(sp.round?(+v).toFixed(Math.max(0,Math.round(-Math.log10(sp.round)))):String(+(+v).toPrecision(12))).replace(".",",");
const norm=(x)=>String(x).replace(/<[^>]+>/g," ").replace(/\\text\{'\}|'|\\[,;! ]/g,"").replace(/\{,\}/g,",").replace(/−/g,"-").replace(/\s+/g,"");
const has=(txt,v)=>new RegExp("(^|[^\\d,])"+fmt(v).replace(/[-,.]/g,"\\$&")+"(?!\\d|,\\d)").test(norm(txt));
const k=st.findIndex((x)=>vals.some((v)=>has(x,v)));
return k>=1?k:0;
},


exampleTwin(state,id,q){
if(!q||!q.sol||q.parts)return null;
const ans=(x)=>JSON.stringify(x.spec||null),same=(x)=>(x.ctx&&x.ctx===q.ctx?2:0)+(qForm(x)===qForm(q)?1:0);
let best=null,bs=-1;
for(let k=0;k<14&&bs<3;k++){
let c=null;try{c=this.make(state,id,q.d,1+Math.floor(Math.random()*999983));}catch(e){c=null;}
if(!c||c.parts||!c.sol||c.q===q.q||!c.spec||ans(c)===ans(q))continue;
const sc=same(c);if(sc>bs){best=c;bs=sc;}
}
return best;
},
remediation(state,id){
const s=state.notions[id];
if(!s||(s.fails||0)<2)return null;


const cands=(PREREQ[id]||[]).filter((p)=>state.notions[p]&&GEN[p]&&["vu","encours"].includes(state.notions[p].status));
if(!cands.length)return null;
s.fails=0;
return cands.sort((a,b)=>state.notions[a].m-state.notions[b].m)[0];
},



nowActive(state){return!!(state.now&&state.now.ids&&state.now.ids.length);},

nowStale(state,today=day()){return this.nowActive(state)&&addDays(state.now.since,7)<=today;},
setNow(state,ids){
state.now=ids.length?{ids,since:day()}:null;
for(const id of ids){const n=state.notions[id];if(n&&n.status!=="vu"&&n.status!=="encours"){Object.assign(n,{status:"encours",m:Math.max(0.4,n.m),due:day()});delete n.retry;}}
},

nowSuggest(state,n=6){
const p=state.profile,cur=this.catalog(p).filter((c)=>c.current&&state.notions[c.id]).sort((a,b)=>this.rank(p,a.id)-this.rank(p,b.id));
const open=cur.filter((c)=>["vu","encours"].includes(state.notions[c.id].status)&&!this.mastered(state.notions[c.id]));
const next=cur.filter((c)=>["avenir","nonvu"].includes(state.notions[c.id].status));
return[...open.slice(-4),...next.slice(0,n)].slice(0,n).map((c)=>c.id);
},
prepActive(state){return!!(state.prep&&state.prep.ids.length&&state.prep.date>=day());},




minLevel(state,id){
const s=state.notions[id];if(!s||this.underFloor(state))return 1;



return(s.m>=0.45||(!s.seen&&!s.placed))&&state.elo.r+(state.tadj||0)>=itemRating(state.profile,id,2)?2:1;
},
planPrep(state){
const ids=state.prep.ids.filter((id)=>state.notions[id]);
const order=[...ids].sort((a,b)=>state.notions[a].m-state.notions[b].m);
const plan=[];
for(let i=0;order.length&&plan.length<4;i++){const id=order[i%order.length];plan.push(id+"|"+Math.min(3,Math.max(this.difficulty(state,id,true),this.minLevel(state,id))));}

const ch=state.profile.system==="CH",nb=!ch||this.struggling(state)||ids.length>=4||plan.length<4?null:this.eligible(state).filter((id)=>!ids.includes(id)&&this.vuMix(state,id)&&ids.some((t)=>mixFam(t,id))).sort((a,b)=>state.notions[a].m-state.notions[b].m+Math.random()*0.4-0.2)[0];
if(nb)plan[3]=nb+"|"+Math.min(2,Math.max(this.difficulty(state,nb,true),this.minLevel(state,nb)));
return ch?this.mixOrder(plan):plan;
},













GRAND:{parts:4,prose:70,seeds:40},
probProse(q){return String((q&&q.q)||"").replace(/\\\(.*?\\\)|\\\[.*?\\\]/g," ").replace(/<[^>]*>/g," ").replace(/\s+/g," ").trim();},

probKind(state,id,q){
if(!q||q.d!==4||!Array.isArray(q.parts)||q.parts.length<2||(state&&horsCO(state,id,q)))return null;
const ctx=this.probProse(q).length>=this.GRAND.prose;
return q.parts.length>=this.GRAND.parts&&ctx?"grand":q.parts.length>=3&&ctx?"riche":"court";
},
isGrand(state,id,q){return this.probKind(state,id,q)==="grand";},

probMinutes(q){return Math.round(1.5+this.probProse(q).length/ 250+2*((q&&q.parts)||[]).length);},


probCodes(state,id,kind){
const p=state.profile,c=(this._pc=this._pc||{}),k=[p.system,p.grade,p.track,p.niv,id].join("|");
if(!(k in c)){
const out={grand:[],riche:[],court:[]},seen=new Set();
for(let s=1;s<=this.GRAND.seeds;s++){
let q;try{q=this.build(id,4,s,state&&state.profile);}catch(e){break;}
const kd=this.probKind(state,id,q);if(!kd)continue;
const f=q.ctx||qForm(q).slice(0,60);if(seen.has(kd+f))continue;seen.add(kd+f);
out[kd].push(q.code);
}
c[k]=out;
}
return kind?c[k][kind]:c[k];
},
weekId(){const d=new Date();return d.getFullYear()+"-"+Math.floor((d-new Date(d.getFullYear(),0,1))/ 6048e5);},


weeklySync(state){
const H=(state.weeklyHist=Array.isArray(state.weeklyHist)?state.weeklyHist:[]);
if(!H.length&&state.weeklyPick&&state.weeklyPick.id)H.push({w:state.weeklyPick.week,id:state.weeklyPick.id,c:state.weeklyPick.code||null,g:state.weeklyPick.g||null,done:false});
for(const e of H)if(!e.done&&state.weeklyDone&&e.w===state.weeklyDone)e.done=true;
return H;
},




weeklyProblem(state){
const week=this.weekId(),H=this.weeklySync(state);







const g=state.profile.grade,yr=(id)=>{try{const p=placeOf(NOTIONS.find((n)=>n.id===id),state.profile);return p?p[0]:g;}catch(e){return g;}};
const worked=(id)=>{const s=state.notions[id];return this.nowHas(state,id)||(s&&s.seen>0&&s.m>0)||(s&&s.status==="vu"&&yr(id)===g);};
const ids=this.eligible(state).filter((id)=>hasProb(id)&&worked(id));
if(!ids.length)return null;


const nowSig=this.nowActive(state)?state.now.ids.join(","):"",done=state.weeklyDone===week;
const wp=state.weeklyPick;
if(wp&&wp.week===week&&(wp.v===5||(wp.v===4&&done))&&ids.includes(wp.id)&&(done||(wp.now||"")===nowSig))return wp.id;
const r=state.elo.r,m=(id)=>(state.notions[id]||{}).m||0;





const yearSet=new Set(this.catalog(state.profile).filter((c)=>c.current).map((c)=>c.id));
const tier=(id)=>{const own=yr(id)===g,ch=this.nowHas(state,id);return own&&ch?0:own?1:ch?2:yearSet.has(id)?3:4;};
const score=(id)=>{const it=itemRating(state.profile,id,4),gap=g-yr(id);
return Math.abs(it-(r+150))+(it<r?150:0)+(gap>=1?250*gap:0)+(m(id)<0.3?400:0);};




const PASSES=[["grand",[0]],["riche",[0]],["court",[0]],["grand",[1]],["riche",[1]],["court",[1]],["grand",[2,3,4]],["court",[2,3,4]]];
const has=(id,kd)=>kd==="court"?this.probCodes(state,id,"grand").length+this.probCodes(state,id,"riche").length+this.probCodes(state,id,"court").length>0:this.probCodes(state,id,kd).length>0;

const poolOf=(id,kd)=>kd==="court"?[...this.probCodes(state,id,"grand"),...this.probCodes(state,id,"riche"),...this.probCodes(state,id,"court")]:this.probCodes(state,id,kd);
const used=new Set(H.filter((e)=>e.w!==week).map((e)=>e.c)),freshOf=(id,kd)=>poolOf(id,kd).filter((c)=>!used.has(c));
let best=[],kind=null;

for(const[kd,tiers]of PASSES){
for(const newOnly of[true,false]){
for(const t of tiers){
for(const id of ids.filter((x)=>tier(x)===t).sort((a,b)=>score(a)-score(b))){if(has(id,kd)&&(!newOnly||freshOf(id,kd).length))best.push(id);if(best.length>=3)break;}
if(best.length)break;
}
if(best.length)break;
}
if(best.length){kind=kd;break;}
}
if(!best.length)return null;
const n=+week.split("-")[1],id=best[n%best.length];
const pool=poolOf(id,kind),fresh=freshOf(id,kind),L=fresh.length?fresh:pool;
let code=L[n%L.length];
if(used.has(code)){const q0=this.fromCode(code,state&&state.profile),f0=q0&&(q0.ctx||qForm(q0).slice(0,60)),kd0=q0&&this.probKind(state,id,q0);
for(let s=this.GRAND.seeds+1+n;s<=this.GRAND.seeds+400;s+=7){let q;try{q=this.build(id,4,s,state&&state.profile);}catch(e){break;}
if(q&&!used.has(q.code)&&this.probKind(state,id,q)===kd0&&(q.ctx||qForm(q).slice(0,60))===f0){code=q.code;break;}}}
state.weeklyPick={week,id,v:5,now:nowSig,code,g:kind};
const e=H.find((x)=>x.w===week);if(e)Object.assign(e,{id,c:code,g:kind});else H.push({w:week,id,c:code,g:kind,done:false});
if(H.length>60)H.splice(0,H.length-60);
return id;
},


weeklyQuestion(state){
const id=this.weeklyProblem(state);if(!id)return null;
const c=state.weeklyPick&&state.weeklyPick.code;
let q=c?this.fromCode(c,state&&state.profile):null;
if(!q){q=this.make(state,id,4,undefined,false);return q&&q.d===4?this.weeklyAid(state,q):q;}
return this.weeklyAid(state,this.finalize(state,id,q));
},




weeklyAid(state,q,force){
if(!q||!Array.isArray(q.parts)||!(force||this.weak4(state)))return q;
const H=(q.hints||[]).map((x)=>String(x)),seg={},free=[];
for(const h of H){
const bits=h.split(/(?:^|\s)(?=[a-h]\)\s)/);
for(const b of bits){const m=/^([a-h])\)\s*([\s\S]*)$/.exec(b.trim());if(m)(seg[m[1]]=seg[m[1]]||[]).push(m[2].trim());else if(b.trim())free.push(b.trim());}
}
const nH=typeof HINTS!=="undefined"&&HINTS[q.id]?plainTeX(HINTS[q.id]):"";
const n=q.parts.length,parts=q.parts.map((p,i)=>{const L=String.fromCharCode(97+i);
if(seg[L])return seg[L].join(" ");
if(i===0&&free[0])return free[0];
if(i===n-1&&free.length>1)return free[free.length-1];
return i===0&&nH?nH:null;});
const plan="Un grand problème en "+n+" parties : lis tout l'énoncé et repère les données. Fais les parties dans l'ordre : chaque réponse sert souvent à la suivante. Tu as 4 essais et un coup de pouce par partie.";
return{...q,aid:{plan,parts},maxTries:4,helped:true};
},










digOpen(state){return!!state&&state.weeklyDone===this.weekId();},
digMore(state,n=8,opt){
if(!state||!(opt&&opt.force)&&!this.digOpen(state))return[];
const H=this.weeklySync(state),week=this.weekId(),cur=state.weeklyPick&&state.weeklyPick.week===week?state.weeklyPick.code:null;
const log=state.digLog||{},lim=addDays(day(),-14),recentDug=(c)=>!!(log[c]&&log[c]>=lim);
const lab=(id)=>nLabelP(state&&state.profile,id);
const item=(code,kind,extra)=>{let q=null;try{q=this.fromCode(code,state&&state.profile);}catch(e){q=null;}if(!q||!this.probKind(state,q.id,q))return null;
return{code,id:q.id,kind,label:lab(q.id),parts:q.parts.length,minutes:this.probMinutes(q),...(extra||{})};};
const out=[],seen=new Set(cur?[cur]:[]),push=(x)=>{if(x&&!seen.has(x.code)&&!recentDug(x.code)){seen.add(x.code);out.push(x);}};
const past=H.filter((e)=>e.w!==week&&e.c).reverse(),histC=new Set(H.map((e)=>e.c));
for(const e of past.filter((e)=>!e.done))push(item(e.c,"semaine",{week:e.w,done:false}));


const g=state.profile.grade,own=(id)=>{const p=placeOf(NOTIONS.find((k)=>k.id===id),state.profile);return!!p&&p[0]===g;};
const s=(id)=>state.notions[id]||{},worked=(id)=>this.nowHas(state,id)||(s(id).seen>0&&s(id).m>0);
const ids=this.eligible(state).filter((id)=>hasProb(id)&&own(id)&&worked(id)&&(this.nowHas(state,id)||this.isRecent(state,id)))
.sort((a,b)=>(this.nowHas(state,b)?1:0)-(this.nowHas(state,a)?1:0)||(s(b).last||"").localeCompare(s(a).last||""));
const lists=ids.map((id)=>this.probCodes(state,id,"grand").slice());
for(let k=0;out.length<n&&lists.some((l)=>l.length);k++)for(const l of lists){if(out.length>=n)break;const c=l.shift();if(c&&!histC.has(c))push(item(c,"chapitre"));}
for(const e of past.filter((e)=>e.done))push(item(e.c,"semaine",{week:e.w,done:true}));
return out.slice(0,n);
},
digQuestion(state,code){
let q=null;try{q=this.fromCode(code,state&&state.profile);}catch(e){q=null;}
if(!q||q.d!==4||!q.parts)return null;
return{...this.weeklyAid(state,this.finalize(state,q.id,q)),dig:true};
},
digNote(state,code){
const L=(state.digLog=state.digLog||{});L[code]=day();
const ks=Object.keys(L).sort((a,b)=>L[a].localeCompare(L[b]));while(ks.length>80)delete L[ks.shift()];
},
isProvisional(state){return state.elo.n<20;},

themeLevels(state){
const out={};
for(const[id,s]of Object.entries(state.notions)){
if(s.status!=="vu"&&s.status!=="encours")continue;


const p=state.profile||{},co=p.system!=="FR"&&!(p.track==="mp")&&(p.grade||9)<=11;
let th=NOTIONS.find((n)=>n.id===id).theme;

if(!co){try{th=this.themeKey(p,id)||th;}catch(e){}}
(out[th]=out[th]||[]).push(s.m);
}
return Object.fromEntries(Object.entries(out).map(([k,v])=>[k,v.reduce((a,b)=>a+b,0)/ v.length]));
},
};


if(typeof LESSONS!=="undefined")for(const L of Object.values(LESSONS))if(L&&typeof L==="object"){for(const k of["intro","regle","piege"])if(typeof L[k]==="string")L[k]=colonBreak(L[k]);if(Array.isArray(L.exemple))L.exemple=L.exemple.map(colonBreak);}
if(typeof ACTIVE!=="undefined")for(const A of Object.values(ACTIVE))if(A&&A.predict)A.predict.why=colonBreak(A.predict.why);

if(typeof ACTIVE!=="undefined"&&typeof window!=="undefined"){const vu=new Set(Object.keys(ACTIVE));window.addEventListener("m2m-chap",()=>{for(const k of Object.keys(ACTIVE))if(!vu.has(k)){vu.add(k);const A=ACTIVE[k];if(A&&A.predict)A.predict.why=colonBreak(A.predict.why);}});}





(function(){
const plan0=Engine.planSession,one0=Engine.oneLesson,P=()=>(typeof PRIM!=="undefined"?PRIM:null);


Engine.planSession=function(state,format){const p=plan0.call(this,state,format),X=P();if(X)X.note(state);return X?(state.placedOn===day()?X.strip(p):X.inject(state,X.vary(state,X.strip(p)))):p;};
Engine.oneLesson=function(state,plan,n){const X=P();return X?X.inject(state,X.vary(state,one0.call(this,state,X.strip(plan),n))):one0.call(this,state,plan,n);};
})();




(function(){
const cur=(id)=>(typeof state!=="undefined"&&state&&state.profile?txtCO(state.profile,id):null);
const ids=new Set(Object.values(TXT_CO).flatMap((o)=>Object.keys(o)));
for(const id of ids){
if(typeof HINTS!=="undefined"&&id in HINTS){const h0=HINTS[id];Object.defineProperty(HINTS,id,{configurable:true,enumerable:true,get:()=>{const t=cur(id);return t&&t.hint?t.hint:h0;},set:(v)=>{Object.defineProperty(HINTS,id,{value:v,writable:true,configurable:true,enumerable:true});}});}
const L=typeof LESSONS!=="undefined"&&LESSONS[id];
if(L)for(const k of["titre","regle","exemple","piege"]){const v0=L[k];Object.defineProperty(L,k,{configurable:true,enumerable:true,get:()=>{const t=cur(id);return t&&t.lesson&&t.lesson[k]!==undefined?t.lesson[k]:v0;}});}
}
})();









const Parents={
KEY:"m2m-parents",
OLD:10,
cur:null,
load(){
try{const x=JSON.parse(localStorage.getItem(this.KEY)||"null");if(x&&Array.isArray(x.kids))return x;}catch(e){}
return{kids:[],last:null};
},
store(x){try{localStorage.setItem(this.KEY,JSON.stringify(x));return true;}catch(e){return false;}},
url(code){return location.origin+location.pathname+"#parent="+code;},
newId(){return Math.random().toString(36).slice(2,8)+Date.now().toString(36).slice(-4);},
fmt(d){return d.slice(8,10)+"."+d.slice(5,7)+"."+d.slice(0,4);},


async open(code){
const raw=await Backup.read(code);
if(!raw||raw.v!==1||!raw.p)throw new Error("code");
if(typeof window.ensurePacks==="function"){try{await window.ensurePacks(raw.p);}catch(e){}}
return{raw,s:Backup.unpack(raw,raw.t||day())};
},
ansShow(a,q){try{return typeof previewHtml==="function"?previewHtml(String(a),{...(q.spec||{}),final:true}):esc(a);}catch(e){return esc(a);}},
ask(q,x,N){
x=x||{};const L=[];
const txt=String(q.q||"").replace(/\\\(.*?\\\)/g," x ").replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim();
const Ls=typeof LESSONS!=="undefined"&&LESSONS[q.id],regle=Ls&&Ls.titre?Ls.titre:this.label(q.id);
if(x.a)L.push(`<li>${N} avait répondu ${this.ansShow(x.a,q)}. Demandez : « Comment as-tu trouvé ça ? »</li>`);
else L.push(`<li>« Montre-moi ce que tu as fait. »</li>`);
if(q.parts||txt.length>120)L.push(`<li>« Qu'est-ce qu'on cherche ? Quelles données de l'énoncé servent ? »</li>`);
else if(q.fig)L.push(`<li>« Montre-moi sur la figure ce qu'on connaît et ce qu'on cherche. »</li>`);
else L.push(`<li>« Quelle règle s'applique ici ? »${regle?` <span class="muted">(pour vous : ${esc(regle)})</span>`:""}</li>`);
return`<div class="par-step"><b>1. Commencez par lui demander</b><ul class="plain par-list small">${L.join("")}</ul></div>`;
},
label(id){const n=typeof NOTIONS!=="undefined"&&NOTIONS.find((x)=>x.id===id);return n?nLabelP(typeof state!=="undefined"&&state?state.profile:null,id):"";},

problem(code){
let q=null;
try{q=Engine.fromCode(code);}catch(e){q=null;}
if(!q)return null;
const n=NOTIONS.find((x)=>x.id===q.id),y=(n&&n.CH&&n.CH[0])||12;
q=Engine.finalize({profile:{system:"CH",grade:y}},q.id,q);
return q;
},

week(s,t){
const w=Engine.week(s,t),lim=addDays(t,-6);
const dates=new Set((s.history||[]).filter((x)=>x&&x.n>0&&x.t!==0&&x.date>=lim&&x.date<=t).map((x)=>x.date));
const days=[...Array(7)].map((_,i)=>addDays(t,i-6)).map((d)=>({d,on:dates.has(d)}));
const ids=[];
for(const[cid,r]of Object.entries(s.comps||{})){const id=cid.split(":")[0];if(r&&r.last&&r.last>=lim&&r.last<=t&&!ids.includes(id)&&this.label(id))ids.push(id);}
const now=(s.now&&Array.isArray(s.now.ids)?s.now.ids:[]).filter((id)=>this.label(id));
let fete=null;
if(w.cons.length)fete={ic:"🏅",txt:"Consolidé cette semaine : <b>"+esc(this.label(w.cons[0])||"")+"</b>"+(w.cons.length>1?" (et "+(w.cons.length-1)+" autre"+(w.cons.length>2?"s":"")+")":"")+"."};
else if(w.fixed)fete={ic:"✨",txt:w.fixed>1?w.fixed+" pépites polies : des erreurs réussies à nouveau du premier coup.":"Une pépite polie : une erreur réussie à nouveau du premier coup."};
else if(w.ups.length)fete={ic:"📈",txt:"Un progrès en <b>"+esc(w.ups[0].label)+"</b>."};
else if(w.days)fete={ic:"💪",txt:w.days+" jour"+(w.days>1?"s":"")+" de pratique : c'est l'effort qui compte."};


const cap=typeof YP!=="undefined"?YP.cap:40,ses=typeof YP!=="undefined"?YP.session:10;
const gems=(s.history||[]).filter((x)=>x&&x.n>0&&x.date>=lim&&x.date<=t).reduce((a,x)=>a+Math.min(cap,Math.round(x.n+3*(x.score||0))+ses),0);
return{days,n:w.days,ids:ids.slice(0,4),more:Math.max(0,ids.length-4),now:now.slice(0,3),fete,gems,polished:w.fixed||0};
},

curious(s,t){
if(typeof Curieux==="undefined")return null;
const av=Curieux.available(s);if(!av.length)return null;
const wk=Math.floor(new Date(t+"T12:00:00")/ 6048e5);
return Curieux.build(av[wk%av.length].key,(wk%9000)+1);
},
story(t,s){
if(typeof HISTOIRE==="undefined"||!HISTOIRE.length)return null;
const L=typeof Histoire!=="undefined"?HISTOIRE.filter((H)=>Histoire.ok(H,s)):HISTOIRE;
return L.length?L[Math.floor(new Date(t+"T12:00:00")/ 6048e5)%L.length]:null;
},
};


function parentCard(){
return`<div class="card flat stack par-card"><div class="eyebrow">👪 Mes parents</div>
    <p class="small muted">Montre ta semaine à tes parents, et propose-leur de résoudre avec toi un problème qui t'a résisté.</p>
    <button type="button" class="btn-sec" id="parentgo">👪 Envoyer à mes parents</button></div>`;
}
document.addEventListener("click",(e)=>{if(e.target&&e.target.closest&&e.target.closest("#parentgo"))screenParentShare();});
async function screenParentShare(){
const back=()=>{homeTab="prog";screenHome();};
if(!state)return;
if(!state.pid){state.pid=Parents.newId();save();}
h(`${brand}<h2>Envoyer à <span class="mark">mes parents</span></h2><p class="muted">Préparation du lien…</p>`);
let code=null;
try{code=await Backup.encode(state);}catch(e){code=null;}
if(!code){h(`${brand}<div class="card flat"><p>Impossible de créer le lien sur ce navigateur.</p></div><button class="btn-primary btn-big" id="pback">Retour</button>`);document.getElementById("pback").onclick=back;return;}
const url=Parents.url(code),qr=url.length<=2000&&typeof QR!=="undefined"?QR.svg(url):"";
const nC=Math.min(3,(state.carnet||[]).length);
h(`${brand}<h2>Envoyer à <span class="mark">mes parents</span></h2>
  <p class="muted">Tes parents recevront un lien. Il s'ouvre sur leur téléphone, sans compte. Rien n'est gardé sur un serveur : tout est dans le lien.</p>
  <div class="card flat stack par-see"><b>👀 Ce qu'ils verront</b><ul class="plain par-list">
    <li>✅ Combien de jours d'entraînement cette semaine, et combien de pépites tu as trouvées et polies</li>
    <li>✅ Les notions que tu as travaillées (leur nom, pas tes résultats)</li>
    <li>✅ Une réussite à fêter</li>
    <li>✅ ${nC?(nC>1?nC+" problèmes de tes pépites à polir, pour les résoudre":"1 problème de tes pépites à polir, pour le résoudre")+" avec toi (avec des indices, pas la réponse d'abord)":"Rien à polir : pas de problème à résoudre ensemble"}</li>
    <li>✅ Une question curieuse à faire en famille, et des conseils pour t'aider</li></ul>
    <b>🙈 Ce qu'ils ne verront pas</b><ul class="plain par-list">
    <li>✖ Ton Mathélo ni tes notes de compétences</li>
    <li>✖ La liste de toutes tes erreurs, ni tes réponses</li>
    <li>✖ Les heures où tu t'entraînes</li></ul>
    <p class="small muted">Ils ne peuvent rien changer à ta progression. Le lien montre ta semaine d'aujourd'hui : renvoie-en un nouveau la semaine prochaine.</p></div>
  <div class="row par-row">${navigator.share?'<button class="btn-primary" id="pshare">📤 Envoyer le lien</button>':""}<button class="${navigator.share?"btn-sec":"btn-primary"}" id="pcopy">Copier le lien</button></div>
  <span class="small muted" id="pmsg"></span>
  ${qr?`<details class="card flat par-qr"><summary>Montrer un QR code</summary><p class="small muted">Ton parent le scanne avec l'appareil photo de son téléphone.</p><div class="qrwrap">${qr}</div></details>`:""}
  <button class="btn-ghost" id="ppreview">Voir la page de mes parents</button>
  <button class="btn-primary btn-big" id="pback">Retour</button>`);
const $=(x)=>document.getElementById(x),msg=$("pmsg");
if($("pshare"))$("pshare").onclick=()=>navigator.share({title:"Ma semaine de maths",text:"Ma semaine sur "+APP_NAME+" (ouvre ce lien) :",url}).catch(()=>{});
$("pcopy").onclick=async()=>{try{await navigator.clipboard.writeText(url);msg.textContent="Lien copié : colle-le dans un message à tes parents.";}catch(e){msg.textContent="Copie impossible ici : utilise le QR code.";}};
$("ppreview").onclick=()=>screenParentView(null,{code,preview:true,back:()=>screenParentShare()});
$("pback").onclick=back;
}



function parentRoute(){
const m=/^#parent(?:=(.+))?$/.exec(location.hash);
if(!m)return false;
if(m[1])parentImport(m[1]);else screenParentView(null);
return true;
}
const parExit=()=>{history.replaceState(null,"",location.pathname);state&&state.placed?screenHome():screenWelcome();};
async function parentImport(code){
h(`${brand}<div class="eyebrow">👪 Espace parent</div><p class="muted">Ouverture…</p>`);
let o;
try{o=await Parents.open(code);}catch(e){
h(`${brand}<div class="eyebrow">👪 Espace parent</div><div class="card flat stack"><h3>Ce lien est incomplet</h3><p class="small muted">Il a peut-être été coupé en le copiant. Demandez à votre enfant de vous le renvoyer depuis l'app : Mon butin → « 👪 Envoyer à mes parents ».</p></div><button class="btn-primary btn-big" id="pxback">Retour</button>`);
document.getElementById("pxback").onclick=()=>(Parents.load().kids.length?(history.replaceState(null,"","#parent"),screenParentView(null)):parExit());
return;
}
code=String(code).trim().replace(/^.*#(r|parent)=/,"").replace(/\s+/g,"");
const L=Parents.load(),t=o.raw.t||day(),pid=o.raw.pid||null;
const known=pid&&L.kids.find((k)=>k.pid===pid);
const done=(kid,msg)=>{history.replaceState(null,"","#parent");L.last=kid.id;Parents.store(L);screenParentView(kid.id);if(msg)toast(msg,3500);};
if(known){
if(known.t&&known.t>t)return done(known,"Vous aviez déjà une photo plus récente de "+known.nick+" : elle est gardée.");
Object.assign(known,{code,t,got:day()});
return done(known,"Semaine de "+known.nick+" mise à jour.");
}

const others=L.kids.filter((k)=>!pid||!k.pid);
h(`${brand}<div class="eyebrow">👪 Espace parent</div><h2>La semaine de <span class="mark">votre enfant</span></h2>
  <div class="card flat stack"><label for="pnick"><b>Comment l'appelez-vous ?</b></label>
    <span class="small muted">Un prénom ou un surnom. Il reste sur ce téléphone et n'est envoyé nulle part.</span>
    <input id="pnick" class="par-input" maxlength="24" autocomplete="off" placeholder="Prénom ou surnom">
    <button class="btn-primary" id="pnew">Voir sa semaine</button></div>
  ${others.length?`<div class="card flat stack"><b>C'est un enfant déjà enregistré ?</b><span class="small muted">Ce nouveau lien remplacera son ancienne photo.</span><div class="row par-kids">${others.map((k)=>`<button type="button" class="btn-sec" data-kid="${k.id}">${esc(k.nick)}</button>`).join("")}</div></div>`:""}`);
const nick=document.getElementById("pnick");
const add=()=>{const v=nick.value.trim().slice(0,24)||"Mon enfant";const kid={id:Parents.newId(),pid,nick:v,code,t,got:day()};L.kids.push(kid);done(kid);};
document.getElementById("pnew").onclick=add;
nick.onkeydown=(e)=>{if(e.key==="Enter")add();};
app.querySelectorAll("[data-kid]").forEach((b)=>(b.onclick=()=>{const k=L.kids.find((x)=>x.id===b.dataset.kid);if(k.t&&k.t>t)return done(k,"Vous aviez déjà une photo plus récente : elle est gardée.");Object.assign(k,{code,t,got:day(),pid:pid||k.pid||null});done(k,"Semaine de "+k.nick+" mise à jour.");}));
}

async function screenParentView(id,opt={}){
const L=Parents.load();
let kid=null,code=opt.code;
if(!opt.preview){
kid=L.kids.find((k)=>k.id===id)||L.kids.find((k)=>k.id===L.last)||L.kids[0];
if(!kid)return screenParentEmpty();
code=kid.code;
if(L.last!==kid.id){L.last=kid.id;Parents.store(L);}
}
h(`${brand}<div class="eyebrow">👪 Espace parent</div><p class="muted">Ouverture…</p>`);
let o;
try{o=await Parents.open(code);}catch(e){o=null;}
if(!o){h(`${brand}<div class="card flat"><p>Ce code ne se lit plus. Demandez un nouveau lien à votre enfant.</p></div><button class="btn-primary btn-big" id="pxback">Retour</button>`);document.getElementById("pxback").onclick=opt.back||parExit;return;}
const{raw,s}=o,t=raw.t||day(),nick=opt.preview?"votre enfant":kid.nick,N=esc(opt.preview?"votre enfant":kid.nick);
const age=daysBetween(t,day()),W=Parents.week(s,t);
const JR=["D","L","M","M","J","V","S"];
const reg=W.n>=4?"Belle régularité !":W.n?"Un bon début : un peu chaque jour suffit.":"Pas de séance cette semaine-là. Proposez-lui le défi du jour ensemble ?";
const pbs=(s.carnet||[]).slice().reverse().map((x)=>({x,q:Parents.problem(x.code)})).filter((p)=>p.q).slice(0,3);
const cur=Parents.curious(s,t),H=Parents.story(t,s);
const tabs=!opt.preview&&L.kids.length>1?`<div class="row par-kids" role="tablist">${L.kids.map((k)=>`<button type="button" class="${k.id===kid.id?"btn-primary":"btn-sec"} small" data-kid="${k.id}" aria-pressed="${k.id===kid.id}">${esc(k.nick)}</button>`).join("")}</div>`:"";
const lessonOf=(qid)=>{
const Ls=typeof LESSONS!=="undefined"&&LESSONS[qid];
if(!Ls||!Ls.regle)return"";
const ex=Array.isArray(Ls.exemple)?Ls.exemple[0]:Ls.exemple;
return`<details class="par-fold"><summary>📘 Rappel de cours : ${Ls.titre}</summary><div class="small"><p>${Ls.intro||""}</p><p>${Ls.regle}</p>${ex?`<p class="muted">Exemple : ${ex}</p>`:""}</div></details>`;
};
const STEPS=pbs.map((p)=>(p.q.guide&&p.q.guide.length?p.q.guide.map((g)=>`<div>${g.ask}</div>${g.sol?`<details class="par-fold"><summary class="small">Réponse de cette étape</summary><div class="small">${g.sol}</div></details>`:""}`):(splitSol(p.q.sol)||[]).map((t2)=>`<div>${t2}</div>`)));



const askHtml=(p)=>Parents.ask(p.q,p.x,N);
const trapLine=(t)=>{
const v=t&&t.v,f=typeof v==="number"&&isFinite(v)?String(+v.toFixed(6)).replace(".",",").replace(/^(-?\d+)/,(m)=>m.replace(/\B(?=(\d{3})+(?!\d))/g,"'")):typeof v==="string"&&v.length<=24?v.replace(/\*/g,"·"):"";
return f?`Si votre enfant répond <b>${escT(f)}</b>, l'app lui dit : « ${escT(t.m)} »`:escT(t.m);};
const pbHtml=(p,i)=>{
const q=p.q,x=p.x,lab=Parents.label(q.id);
const steps=STEPS[i];
const trap=x.m?`<div class="par-diag"><b>🔎 Ce que l'app a repéré</b><div class="small">${escT(x.m)}</div></div>`:(q.traps&&q.traps[0]&&q.traps[0].m?`<div class="par-diag"><b>🔎 Un piège fréquent ici</b><div class="small">${trapLine(q.traps[0])}</div></div>`:"");
return`<details class="card flat stack par-pb" ${i===0?"open":""}><summary><b>Problème ${i+1}</b>${lab?` · <span class="small">${esc(lab)}</span>`:""}</summary>
      <div class="qtext">${q.q}</div>${q.fig?`<div class="figwrap">${q.fig}</div>`:""}
      ${q.parts?`<ol class="small">${q.parts.map((pp)=>`<li>${pp.label}</li>`).join("")}</ol>`:""}
      ${askHtml(p)}
      ${steps.length?`<div class="par-step"><b>2. Des indices, un à la fois</b><span class="small muted">Dévoilez une étape seulement si ${N} bloque.</span><div class="par-hints" data-n="0"></div><button type="button" class="btn-sec small par-next" data-pb="${i}">Indice suivant (1 sur ${steps.length})</button></div>`:""}
      ${trap}
      ${lessonOf(q.id)}
      <details class="par-fold par-sol"><summary>🔑 La solution complète (pour vous)</summary><div class="sol">${q.sol}</div></details>
      <p class="small muted">Ensuite, ${N} refait ce problème dans l'app, avec d'autres nombres (rubrique « À polir ») : deux réussites de suite du premier coup, et cette pépite est polie.</p></details>`;
};
h(`${brand}<div class="eyebrow">👪 Espace parent${opt.preview?" · aperçu":""}</div>${tabs}
  <h2>La semaine de <span class="mark">${N}</span></h2>
  <p class="small muted">Photo du ${Parents.fmt(t)}${s.profile&&SYSTEMS[s.profile.system]?" · "+esc(gradeName(s.profile)):""} · lecture seule</p>
  ${age>Parents.OLD?`<div class="card flat par-old"><b>⏳ Cette photo date de ${age} jours.</b><p class="small">Demandez à ${N} de vous renvoyer un lien : dans l'app, Mon butin → « 👪 Envoyer à mes parents ».</p></div>`:""}
  ${opt.preview?`<div class="card flat par-old"><b>Aperçu</b><p class="small">Voici exactement ce que verront tes parents.</p></div>`:""}
  <div class="card stack par-week"><div class="eyebrow">📅 Sa semaine</div>
    <div class="par-days" aria-label="${W.n} jours de pratique sur 7">${W.days.map((d)=>`<span class="${d.on?"on":""}" title="${Parents.fmt(d.d)}">${JR[new Date(d.d+"T12:00:00").getDay()]}</span>`).join("")}</div>
    <p><b>${W.n} jour${W.n>1?"s":""} de pratique sur 7.</b> ${reg}</p>
    ${W.gems?`<p class="par-gems">${typeof NUG_IC==="string"?NUG_IC:""} Cette semaine, ${N} a trouvé <b>${W.gems} pépite${W.gems>1?"s":""}</b>${W.polished?` et en a poli <b>${W.polished}</b>`:""}.</p>`:""}
    ${W.ids.length?`<div><b>Ce qui a été travaillé</b><ul class="plain par-list small">${W.ids.map((x)=>`<li>• ${esc(Parents.label(x))}</li>`).join("")}${W.more?`<li class="muted">et ${W.more} autre${W.more>1?"s":""}</li>`:""}</ul></div>`:""}
    ${W.now.length?`<p class="small">📚 En classe en ce moment : ${W.now.map((x)=>esc(Parents.label(x))).join(" · ")}</p>`:""}
    ${W.fete?`<div class="par-fete"><span>${W.fete.ic}</span><div><b>À fêter</b><div class="small">${W.fete.txt}</div></div></div>`:""}
  </div>
  <div class="stack par-solve"><div class="eyebrow">🤝 Résoudre ensemble</div>
    ${pbs.length?`<p class="small muted">${pbs.length>1?"Des problèmes":"Un problème"} qui ${pbs.length>1?"ont":"a"} résisté à ${N}. Pas besoin d'être fort en maths : posez des questions, laissez expliquer, les indices sont là.</p>${pbs.map(pbHtml).join("")}`
:`<div class="card flat"><p class="small">Rien à polir : bravo ! Rien à résoudre ensemble cette semaine.</p></div>`}
  </div>
  ${cur||H?`<div class="card stack par-fun"><div class="eyebrow">🎲 À faire ensemble</div>
    ${cur?`<h3>${cur.titre}</h3><div class="qtext">${cur.q}</div>${cur.fig?`<div class="figwrap">${cur.fig}</div>`:""}<p><b>Chacun parie :</b> ${cur.bet.q}</p><div class="par-bets">${cur.bet.choices.map((c)=>`<span>${c}</span>`).join("")}</div>
      <details class="par-fold"><summary>Le fin mot (après les paris)</summary><div class="sol">${cur.reveal}</div></details>`:""}
    ${H?`<details class="par-fold"><summary>📜 Une histoire à lui raconter : ${H.titre}</summary><div class="small"><p>${H.txt}</p></div></details>`:""}
  </div>`:""}
  <div class="card flat stack par-tips"><div class="eyebrow">💡 Pour l'accompagner</div><ul class="plain par-list small">
    <li><b>Valorisez l'effort</b>, pas le résultat : « 4 jours d'entraînement, bravo. »</li>
    <li><b>Laissez ${N} expliquer</b> : c'est en expliquant qu'on comprend.</li>
    <li><b>Ne donnez pas la réponse</b> : un indice, une question, puis on attend.</li></ul></div>
  ${opt.preview?`<button class="btn-primary btn-big" id="pxback">Retour</button>`:`<div class="card flat stack par-manage"><b>Sur ce téléphone</b>
    <span class="small muted">Rien n'est envoyé sur Internet : la page lit le lien reçu. Chaque semaine, ${N} peut vous renvoyer un nouveau lien depuis l'app (Mon butin → « 👪 Envoyer à mes parents »).</span>
    <details class="par-fold"><summary>Coller un lien reçu</summary><textarea class="code-box" id="ppaste" rows="3" placeholder="https://…#parent=…"></textarea><button type="button" class="btn-sec small" id="ppgo">Ouvrir</button></details>
    <div class="row par-row"><button type="button" class="btn-ghost small" id="pren">Renommer</button><button type="button" class="btn-ghost small" id="pdel">Retirer ${N} de ce téléphone</button></div></div>
    <button class="btn-primary btn-big" id="pxback">Quitter l'espace parent</button>`}`);
pageQ="page-parent";
const $=(x)=>document.getElementById(x);
app.querySelectorAll(".par-next").forEach((b)=>(b.onclick=()=>{
const i=+b.dataset.pb,box=b.parentNode.querySelector(".par-hints"),n=+box.dataset.n,S=STEPS[i];
if(n>=S.length)return;
box.insertAdjacentHTML("beforeend",`<div class="par-hint pop"><span class="small muted">Étape ${n+1}</span>${S[n]}</div>`);
box.dataset.n=n+1;typeset(box.lastElementChild);
if(n+1>=S.length)b.remove();else b.textContent="Indice suivant ("+(n+2)+" sur "+S.length+")";
}));
app.querySelectorAll(".par-kids [data-kid]").forEach((b)=>(b.onclick=()=>screenParentView(b.dataset.kid)));
$("pxback").onclick=opt.back||parExit;
if(opt.preview)return;
$("ppgo").onclick=()=>{const v=$("ppaste").value.trim();if(v)parentImport(v);};
$("pren").onclick=()=>{const v=(prompt("Nouveau surnom :",kid.nick)||"").trim().slice(0,24);if(!v)return;const L2=Parents.load(),k=L2.kids.find((x)=>x.id===kid.id);if(k){k.nick=v;Parents.store(L2);}screenParentView(kid.id);};
$("pdel").onclick=()=>{if(!confirm("Retirer "+nick+" de ce téléphone ? (Rien ne change dans l'app de votre enfant.)"))return;const L2=Parents.load();L2.kids=L2.kids.filter((x)=>x.id!==kid.id);if(L2.last===kid.id)L2.last=null;Parents.store(L2);screenParentView(null);};
}
function screenParentEmpty(){
h(`${brand}<div class="eyebrow">👪 Espace parent</div><h2>Accompagner <span class="mark">sans surveiller</span></h2>
  <div class="card flat stack"><p>Votre enfant vous envoie un lien depuis l'app : Mon butin → « 👪 Envoyer à mes parents ». En l'ouvrant, vous voyez sa semaine, un problème à résoudre ensemble et une activité à faire en famille.</p>
  <p class="small muted">Pas de compte, rien n'est envoyé sur Internet : tout est dans le lien, et reste sur ce téléphone.</p>
  <label for="ppaste"><b>Vous avez reçu un lien ?</b></label><textarea class="code-box" id="ppaste" rows="3" placeholder="https://…#parent=…"></textarea><button type="button" class="btn-primary" id="ppgo">Ouvrir</button></div>
  <button class="btn-ghost" id="pxback">Retour</button>`);
document.getElementById("ppgo").onclick=()=>{const v=document.getElementById("ppaste").value.trim();if(v)parentImport(v);};
document.getElementById("pxback").onclick=parExit;
}

