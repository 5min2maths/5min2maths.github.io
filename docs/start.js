

const VOTE_ENDPOINT="https://script.google.com/macros/s/AKfycbym3jQKGDc1RrOsR7gqEVGIeAbBF0cML8VEDYtQfaOmO0743jRcmeHSQ-WglFVCb-dd/exec";







const BUILD="c9397a6613";
const ERR_MAX=5;
var errMem=null;





function themeGet(){try{const v=localStorage.getItem("m2m-theme");return v==="light"||v==="dark"?v:"auto";}catch(e){return"auto";}}
function themeApply(v=themeGet()){try{const r=document.documentElement;if(v==="auto")delete r.dataset.theme;else r.dataset.theme=v;}catch(e){}}
function themeSet(v){try{if(v==="auto")localStorage.removeItem("m2m-theme");else localStorage.setItem("m2m-theme",v);}catch(e){}themeApply(v);}
themeApply();
function statsOk(){try{return localStorage.getItem("m2m-stats")==="oui";}catch(e){return false;}}
function statsAsked(){try{return!!localStorage.getItem("m2m-stats");}catch(e){return true;}}
function statsSet(v){try{localStorage.setItem("m2m-stats",v?"oui":"non");}catch(e){}}
function errCanSend(){
if(!statsOk())return false;
try{return!!VOTE_ENDPOINT&&location.protocol==="https:"&&!/claude/.test(location.hostname)&&!isAuthor()&&!/^#(auteur|parent)/.test(location.hash);}
catch(e){return false;}
}





const OUTBOX_KEY="m2m-envois",OUTBOX_MAX=300,OUTBOX_DAYS=14;
let collectPost=(rec,keep)=>fetch(VOTE_ENDPOINT,{method:"POST",mode:"no-cors",keepalive:!!keep,body:JSON.stringify(rec)});
function outboxGet(){try{const a=JSON.parse(localStorage.getItem(OUTBOX_KEY)||"[]");return Array.isArray(a)?a:[];}catch(e){return[];}}
function outboxPut(a){try{if(a.length)localStorage.setItem(OUTBOX_KEY,JSON.stringify(a.slice(-OUTBOX_MAX)));else localStorage.removeItem(OUTBOX_KEY);}catch(e){}}
function outboxAdd(rec){const a=outboxGet();a.push({t:Date.now(),r:rec});outboxPut(a);}
function collect(rec,keep){
try{return Promise.resolve(collectPost(rec,keep)).then(()=>true,()=>{outboxAdd(rec);return false;});}
catch(e){outboxAdd(rec);return Promise.resolve(false);}
}
let outboxBusy=false;
function collectFlush(){
if(outboxBusy||!VOTE_ENDPOINT||(typeof navigator!=="undefined"&&navigator.onLine===false))return Promise.resolve(0);
const lim=Date.now()-OUTBOX_DAYS*864e5,a=outboxGet().filter((x)=>x&&x.r&&x.t>=lim);
outboxPut([]);
if(!a.length)return Promise.resolve(0);
outboxBusy=true;
return Promise.all(a.map((x)=>collect(x.r))).then((ok)=>ok.filter(Boolean).length).finally(()=>{outboxBusy=false;});
}
window.addEventListener("online",()=>{try{collectFlush();}catch(e){}});


const errFile=(u)=>{const b=String(u||"").split(/[?#]/)[0];return b?(b.split("/").pop()||"page").slice(0,40):"";};
const errExt=(s)=>/(chrome|moz|safari(-web)?)-extension:|webkit-masked-url:/i.test(String(s||""));

const errStack=(st)=>String(st||"").split("\n").map((l)=>l.trim()).filter((l)=>l&&!/^\w*Error\b.*:/.test(l)).slice(0,3)
.map((l)=>l.replace(/(?:https?|file|blob):\/\/[^\s)]*\/([^\s/)?#]*)(?:[?#][^\s):]*)?/g,"$1").slice(0,120)).join(" | ");
function errRecord(msg,src,ligne,col,stack){
msg=String(msg||"").replace(/\s+/g," ").trim();
if(!msg||errExt(src)||errExt(stack))return null;
if(/^Script error\.?$/i.test(msg)&&!src)return null;
if(/ResizeObserver loop/.test(msg))return null;
if(/^Promesse rejetée : (TypeError: )?(Failed to fetch|Load failed|NetworkError)/.test(msg))return null;
let ecran="",niveau="";
try{ecran=String(pageCode()||"").slice(0,40);}catch(e){}
try{const p=state&&state.profile;if(p)niveau=statNiveau(p);}catch(e){}
let dev="",date="";
try{dev=deviceId();}catch(e){}
try{date=day();}catch(e){date=new Date().toISOString().slice(0,10);}
return{ev:"err",msg:msg.slice(0,200),src:errFile(src),ligne:+ligne||0,col:+col||0,pile:errStack(stack),ecran,version:BUILD,niveau,dev,date};
}

function errGate(rec){
let m=null;
try{m=JSON.parse(localStorage.getItem("m2m-err")||"null");}catch(e){m=errMem;}
if(!m||m.d!==rec.date)m={d:rec.date,n:0,m:[]};
const k=rec.msg.slice(0,80);
if(m.n>=ERR_MAX||m.m.includes(k))return false;
m.n++;m.m.push(k);errMem=m;
try{localStorage.setItem("m2m-err",JSON.stringify(m));}catch(e){}
return true;
}

function errReport(msg,src,ligne,col,stack,envoyer=errCanSend){
try{
if(!envoyer())return null;
const rec=errRecord(msg,src,ligne,col,stack);
if(!rec||!errGate(rec))return null;
collect(rec,true);
return rec;
}catch(e){return null;}
}





const ERRLOG_KEY="m2m-errlog",ERRLOG_MAX=3;
function errLogGet(){
try{const a=JSON.parse(localStorage.getItem(ERRLOG_KEY)||"[]");return Array.isArray(a)?a.filter((x)=>x&&x.msg).slice(-ERRLOG_MAX):[];}
catch(e){return[];}
}
function errLogPut(a){try{localStorage.setItem(ERRLOG_KEY,JSON.stringify(a.slice(-ERRLOG_MAX)));}catch(e){}}
function errLog(msg,src,ligne,stack){
try{
msg=String(msg||"").replace(/\s+/g," ").trim();
if(!msg||errExt(src)||errExt(stack)||/ResizeObserver loop/.test(msg)||(/^Script error\.?$/i.test(msg)&&!src))return null;
if(/^Promesse rejetée : (TypeError: )?(Failed to fetch|Load failed|NetworkError)/.test(msg))return null;
let d="";try{d=day();}catch(e){d=new Date().toISOString().slice(0,10);}
const rec={msg:msg.slice(0,100),src:errFile(src),ligne:+ligne||0,v:BUILD,d,s:0},a=errLogGet();
const same=a.find((x)=>x.msg===rec.msg&&x.src===rec.src&&x.ligne===rec.ligne&&x.v===rec.v);
if(same){same.d=d;a.splice(a.indexOf(same),1);a.push(same);}else a.push(rec);
errLogPut(a);
return a[a.length-1];
}catch(e){return null;}
}
const errLogSent=(rec)=>{if(!rec)return;const a=errLogGet(),x=a.find((y)=>y.msg===rec.msg&&y.src===rec.src&&y.ligne===rec.ligne&&y.v===rec.v);if(x){x.s=1;errLogPut(a);}};

function errFlush(envoyer=errCanSend,post=(rec)=>collect(rec,true)){
try{
if(!envoyer())return[];
const a=errLogGet(),out=[];
let dev="";try{dev=deviceId();}catch(e){}
for(const x of a)if(!x.s){const rec={ev:"err",msg:x.msg,src:x.src,ligne:x.ligne,col:0,pile:"",ecran:"journal",version:x.v,niveau:"",dev,date:x.d};post(rec);out.push(rec);x.s=1;}
if(out.length)errLogPut(a);
return out;
}catch(e){return[];}
}
window.addEventListener("error",(e)=>{
if(!e||(e.target&&e.target!==window))return;
const j=errLog(e.message,e.filename,e.lineno,e.error&&e.error.stack);
if(errReport(e.message,e.filename,e.lineno,e.colno,e.error&&e.error.stack))errLogSent(j);
});
window.addEventListener("unhandledrejection",(e)=>{
const r=e&&e.reason,st=r&&r.stack?String(r.stack):"";
const at=/(?:https?|file):\/\/[^\s)]+?:(\d+):(\d+)/.exec(st)||[];
const msg="Promesse rejetée : "+((r&&r.message)||String(r)),src=at[0]?at[0].replace(/:\d+:\d+$/,""):"";
const j=errLog(msg,src,at[1],st);
if(errReport(msg,src,at[1],at[2],st))errLogSent(j);
});




let flameChip=false,sbLast=null;
const reducedMotion=()=>{try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches;}catch(e){return false;}};
function a11yMotion(){
const calm=(a)=>(a&&typeof a==="object"&&a.behavior==="smooth"&&reducedMotion()?{...a,behavior:"auto"}:a);
const wrap=(o,k)=>{const f=o&&o[k];if(typeof f!=="function"||f.__m2m)return;const g=function(a,...r){return f.call(this,calm(a),...r);};g.__m2m=1;o[k]=g;};
wrap(Element.prototype,"scrollIntoView");wrap(Element.prototype,"scrollTo");wrap(Element.prototype,"scrollBy");wrap(window,"scrollTo");wrap(window,"scrollBy");
}
try{a11yMotion();}catch(e){}
const app=document.getElementById("app");


try{
if(location.hash==="#france")localStorage.setItem("m2m-france","1");
else if(location.hash==="#france-off")localStorage.removeItem("m2m-france");
if(localStorage.getItem("m2m-france")==="1")SYSTEMS.FR=SYSTEMS_HIDDEN.FR;
}catch(e){}





function bootState(s,store=true){
if(!s||typeof s!=="object"||!s.profile||typeof s.profile!=="object")return null;
if(!SYSTEMS[s.profile.system])return null;
let changed=false,bak=null;
try{bak=JSON.stringify(s);}catch(e){}
try{

if(s.profile.track==="mp"&&s.profile.grade<12){s.profile.track="college";changed=true;}
if(Engine.upgrade(s))changed=true;
if(Object.keys(s.notions).length&&Engine.migrate(s))changed=true;

if(s.placed){const k=(s.snaps||[]).length;Engine.snap(s);if((s.snaps||[]).length!==k)changed=true;}
}catch(e){
changed=false;errLog(e&&e.message,"boot",0,e&&e.stack);
try{if(bak)s=JSON.parse(bak);}catch(e2){}
}
if(changed&&store)Store.save(s);
return s;
}
let state=bootState(Store.load());
const save=()=>Store.save(state);

const navTabs=(cur,dots={})=>`<nav class="tabs" aria-label="Sections"><div class="tabs-inner" role="tablist">${HOME_TABS.map(([id,label,ic])=>`<button class="tab" role="tab" data-tab="${id}" aria-selected="${id===cur}"><span class="tab-ic"><svg viewBox="0 0 24 24">${ic}</svg>${dots[id]&&id!==cur?'<i class="tab-dot"></i>':""}</span>${label}</button>`).join("")}</div></nav>`;


const homeBusy=()=>typeof session!=="undefined"&&session&&session.i<session.plan.length&&session.answered>0;
const goHome=()=>{if(homeBusy()&&!confirm("Interrompre l'activité en cours ?"))return false;homeTab="today";screenHome();return true;};
const addTabs=()=>{
if(typeof state==="undefined"||!state||!state.placed)return;
const br=app.querySelector(".brand");
if(br&&!app.querySelector(".hub")){br.classList.add("brand-home");br.title="Accueil";


br.onclick=(e)=>{if(e.target.closest("#fabc, #fabs")||!e.target.closest(".brand > b"))return;goHome();};}
if(!app.querySelector(".hub")&&!(history.state&&history.state.m2m))history.pushState({m2m:1},"");
};
window.addEventListener("popstate",()=>{
if(typeof state==="undefined"||!state||!state.placed||app.querySelector(".hub"))return;
if(!goHome())history.pushState({m2m:1},"");
});




var pageQ=null;
function pageCode(){
if(pageQ)return pageQ;
const q=app.querySelector(".code"),t=app.querySelector("h2")||app.querySelector(".eyebrow");
if(q&&q.textContent.trim())return q.textContent.trim();
return"page-"+((t&&t.textContent)||"accueil").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,40);
}
function addFab(){
if(document.getElementById("fabc"))return;


const old=document.getElementById("fabs");if(old)old.remove();
document.body.insertAdjacentHTML("beforeend",`<button type="button" id="fabc" class="fab-cmt" aria-label="Envoyer un commentaire sur cette page">💬</button>
  <div id="fabs" class="fab-sheet" hidden><div class="card stack"><div class="spread"><b>Un commentaire sur cette page ?</b><button type="button" class="btn-ghost small" id="fabx" aria-label="Fermer">✕</button></div>
  <div class="fab-sujet small" id="fabw" hidden>À propos de : <label><input type="radio" name="fabw" value="page" checked> <span id="fabwl">cette question</span></label> <label><input type="radio" name="fabw" value="app"> l'application en général</label></div>
  <textarea id="fabt" maxlength="500" rows="4" placeholder="Une erreur, une idée, une remarque générale… (n'écris pas ton nom)"></textarea>
  <div class="spread"><span class="small muted" id="fabo"></span><button type="button" class="btn-primary" id="fabg">Envoyer</button></div></div></div>`);
const sheet=document.getElementById("fabs"),ta=document.getElementById("fabt"),ok=document.getElementById("fabo");


const sujet=document.getElementById("fabw");
document.getElementById("fabc").onclick=(e)=>{e.stopPropagation();sheet.hidden=!sheet.hidden;ok.textContent="";
if(!sheet.hidden){const c=pageCode(),surQ=!/^page-/.test(c);sujet.hidden=!surQ;sujet.querySelector('[value="page"]').checked=true;document.getElementById("fabwl").textContent=/^lecon-/.test(c)?"cette leçon":"cette question";ta.focus();}};
document.getElementById("fabx").onclick=()=>(sheet.hidden=true);
document.getElementById("fabg").onclick=()=>{
const text=ta.value.trim();if(!text){ok.textContent="Écris d'abord ton commentaire.";return;}
const gen=!sujet.hidden&&sujet.querySelector('[value="app"]').checked;
comment(gen?"app":pageCode(),text);ta.value="";sheet.hidden=true;toast("Merci ! Ton commentaire est envoyé.");
};
}


function placeFab(){
const b=document.getElementById("fabc"),sh=document.getElementById("fabs"),br=app.querySelector(".brand");
if(!b)return;
if(br)br.appendChild(b);else document.body.appendChild(b);
if(sh)sh.classList.toggle("top",!!br);
}


const boldData=(html)=>{
const words=String(html).replace(/\\\(.*?\\\)/g," ").replace(/<[^>]+>/g," ").split(/\s+/).filter((w)=>/[a-zà-ÿ]{2,}/i.test(w)).length;
if(words<8)return html;


return String(html).split(/(<span class="vals">.*?<\/span><\/span>|<span class="serie">.*?<\/span>)/).map((blk,j)=>j%2?blk:blk.split(/(<[^>]+>|\\\(.*?\\\))/).map((t,i)=>{
if(i%2)return t.replace(/^\\\((-?\d[\d{},']*(?:\\,\\%)?)((?:\\ |\\,)\\text\{[^}]*\})?\\\)$/,(m,n,u)=>"\\(\\mathbf{"+n+"}"+(u||"")+"\\)");
return t.replace(/(^|[\s(«'’])(-?\d+(?:[.,'’]\d+)*)(?=[\s).,;:!?»%]|$)/g,"$1<b>$2</b>");
}).join("")).join("");
};

const h=(html)=>{const tr=document.getElementById("tour");if(tr){tr.remove();if(!state.tourDone){state.tourDone=true;save();}}sigClose();pageQ=null;if(typeof Upd!=="undefined"&&Upd)Upd.scr="";app.classList.remove("has-tabs");app.innerHTML=html;ecranSplit();addTabs();addFab();const sh=document.getElementById("fabs");if(sh)sh.hidden=true;placeFab();typeset(app);window.scrollTo(0,0);bindLessonFeedback(app);bindLessonOpen(app);if(typeof bindDyn!=="undefined")bindDyn(app);seanceBar();};
const esc=(s)=>String(s).replace(/[&<>"]/g,(c)=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

const escT=(s)=>esc(s).replace(/&lt;(\/?)(b|i|br)&gt;/g,"<$1$2>");


const backTop=(id="backtop")=>`<button type="button" class="btn-ghost back-home" id="${id}">← Retour</button>`;
const gradeName=(p)=>((SYSTEMS_HIDDEN[p.system]||SYSTEMS[p.system]||{grades:[]}).grades.find(([g])=>g===p.grade)||[0,""])[1];

const statNiveau=(p)=>gradeName(p)+(p.track==="mp"?" MP":"")+(p.system==="FR"?" FR":"");





const FLAG=(k)=>k==="FR"
?'<svg class="flag" viewBox="0 0 30 20" aria-hidden="true"><rect width="10" height="20" fill="#002654"/><rect x="10" width="10" height="20" fill="#fff"/><rect x="20" width="10" height="20" fill="#CE1126"/><rect width="30" height="20" fill="none" stroke="rgba(0,0,0,.25)" stroke-width="1"/></svg>'
:'<svg class="flag flag-sq" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="3" fill="#DA291C"/><path d="M13 6h6v7h7v6h-7v7h-6v-7H6v-6h7z" fill="#fff"/></svg>';
const brand='<div class="brand"><b role="img" aria-label="'+APP_SPOKEN+'">'+(LOGO_MARK.includes("logo-exp")?APP_NAME.replace("²","")+LOGO_MARK:LOGO_MARK+APP_NAME)+'</b><span>'+APP_TAGLINE+'</span></div>';
const PRAISE=["Juste !","Bien vu !","Exact !","Parfait.","C'est ça !","Bravo !"];
const pick=(a)=>a[Math.floor(Math.random()*a.length)];






const DIV_NOM=/^(\s*\(?(?:\\mathcal\{[A-Z]\}|\\Delta|[dD](?:_\{?\w+\}?|[0-9'])?)\)?\s*) : (?=[^=]*=)/;


const DIV_NOM2=/^(\s*\(?[a-wzA-Z](?:_\{?\w+\}?|[0-9']|\\prime)?\)?\s*) : (?=[xy]\s*=)/;


const DIV_NOM3=/^(\s*\(?(?:\\pi|\\Pi|\\mathcal\{[A-Z]\}|[A-Z]{2}|[a-zA-Z](?:_\{?\w+\}?|[0-9']|\\prime)?)\)?\s*) : (?=\s*[a-z]\s*\\(?:long)?mapsto|[^=]*[xyz][^=]*=)/;
window.divSign=(t)=>{const m=DIV_NOM.exec(t)||DIV_NOM2.exec(t)||DIV_NOM3.exec(t);if(m)return m[1]+" \\mathrel{:} "+window.divSign(t.slice(m[0].length));
return frThou(t.replace(/(\\text\{[^}]*\})|( : (?!\\;|;))/g,(m,txt)=>txt||" \\div "));};



const isFR=()=>!!(state&&state.profile&&state.profile.system==="FR");
function frThou(t){return isFR()?frLocalPart(t,true):t;}


function frDom(el){
if(!isFR()||!el||!document.createTreeWalker)return;
const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT,{acceptNode:(n)=>(n.parentNode&&(/^(SCRIPT|STYLE|TEXTAREA)$/.test(n.parentNode.nodeName)||(n.parentNode.closest&&n.parentNode.closest("[data-noloc]")))?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT)});
const ns=[];while(w.nextNode())ns.push(w.currentNode);

for(const n of ns){const v=n.nodeValue;let r=n.parentNode.closest&&n.parentNode.closest(".eyebrow")?frWords(v):frLocal(v);if(state.profile.grade>=10&&typeof frZero==="function")r=frZero(r);
else if(state.profile.grade>=8&&typeof frZeroCol==="function")r=frZeroCol(r);


if(n.parentNode.closest&&n.parentNode.closest(".act-inline, .lesson-card, .act-out")){
const nx=n.nextSibling&&n.nextSibling.nodeType===1?n.nextSibling.textContent:"";
if(/^[\d?(]/.test(nx))r=r.replace(/(\d|\))\s·\s*$/,"$1 × ");
if(/^\s*·\s\d/.test(r)&&!n.previousSibling)r=r.replace(/^(\s*)·\s/,"$1× ");




r=r.replace(/([0-9A-Za-zÀ-ÿπ²³⁴⁵⁶⁷⁸⁹⁰¹ᵐⁿ⅓)?]) · (?=[0-9A-Za-zÀ-ÿπ⅓(?])/g,(m,a,o,all)=>(/(?:^|[^A-Za-zÀ-ÿ'’])(?:[uvwn]|[A-Z]{2})$/.test(all.slice(Math.max(0,o-2),o+1))&&/^(?:[uvwn]|[A-Z]{2})(?![A-Za-zÀ-ÿ'’])/.test(all.slice(o+m.length,o+m.length+3))?m:a+" × "));
}
if(r!==v)n.nodeValue=r;}
}



if(typeof MutationObserver!=="undefined"&&app)new MutationObserver((ms)=>{if(!isFR())return;const seen=new Set();
for(const m of ms){const t=m.target&&m.target.closest?m.target.closest(".lesson-card, .act-inline"):null;if(t&&!seen.has(m.target)){seen.add(m.target);try{frDom(m.target);}catch(e){}}}}).observe(app,{childList:true,subtree:true});



function splitEq(tex){
if(tex.length<26||/\\begin|\\\\/.test(tex))return null;
const pos=[],semi=[],plus=[];let d2=0;
for(let i=0;i<tex.length;i++){
const c=tex[i];
if(c==="\\"){const m=tex.slice(i).match(/^\\(approx|leq|geq|neq|iff|Rightarrow|Leftrightarrow|to)(?![a-zA-Z])/);if(m&&d2===0)pos.push(i);i+=m?m[0].length-1:1;continue;}
if("({[".includes(c))d2++;else if(")}]".includes(c))d2--;
else if(d2===0&&(c==="="||c==="<"||c===">"))pos.push(i);

else if(d2===0&&c===";"){const m=tex.slice(i+1).match(/^\s*(\\[,;]\s*)?/);semi.push(i+1+m[0].length);}
else if(d2===0&&c==="+")plus.push(i);
}
if(!pos.length&&semi.length>=4)pos.push(...semi.filter((_,k)=>k%3===2));
if(!pos.length&&plus.length>=4&&tex.length>=40)pos.push(...plus.filter((_,k)=>k%3===2));
const P=pos.filter((i)=>i>0&&i<tex.length).sort((a,b)=>a-b);
if(!P.length)return null;
const parts=[];let last=0;
for(const i of P){parts.push(tex.slice(last,i).trim());last=i;}
parts.push(tex.slice(last).trim());
return parts.filter((x)=>x).map((x)=>"\\("+x+"\\)").join(" ");
}
function splitLongMath(el){
const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),nodes=[];
while(w.nextNode())if(w.currentNode.nodeValue.includes("\\("))nodes.push(w.currentNode);
for(const n of nodes){
if(n.parentNode&&n.parentNode.closest&&n.parentNode.closest("textarea, input, script, mjx-container"))continue;


const v=n.nodeValue.replace(/\\\((.+?)\\\)([.,](?!\d))?/gs,(m,t,p)=>(/\\begin\{cases\}/.test(t)?"\\["+t+(p?"\\,"+p:"")+"\\]":(splitEq(t)||m.slice(0,m.length-(p||"").length))+(p||"")));
if(v!==n.nodeValue)n.nodeValue=v;
}
}



function nbspQuotes(el){
if(!el||!document.createTreeWalker)return;
const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT,{acceptNode:(n)=>(n.parentNode&&/^(SCRIPT|STYLE|TEXTAREA|CODE|MJX-CONTAINER)$/i.test(n.parentNode.nodeName)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT)});
const L=[];for(let n=w.nextNode();n;n=w.nextNode())L.push(n);
for(const n of L)if(/[«»]/.test(n.nodeValue)){const v=n.nodeValue.replace(/«[ \u00a0]+/g,"«\u202f").replace(/[ \u00a0]+»/g,"\u202f»");if(v!==n.nodeValue)n.nodeValue=v;}
nobrPunct(el,true);
}







function nobrPunct(el,avantTeX){
if(!el||!document.createTreeWalker)return;
const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT,{acceptNode:(n)=>{const p=n.parentNode;return!p||/^(SCRIPT|STYLE|TEXTAREA|CODE)$/i.test(p.nodeName)||(p.closest&&p.closest("mjx-container, .nobr, svg"))?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT;}});
const L=[];for(let n=w.nextNode();n;n=w.nextNode())L.push(n);
for(const n of L){
if(!/\S[ \u00a0]+[:;!?]/.test(n.nodeValue)||(avantTeX&&/\\[()[\]]|\$\$/.test(n.nodeValue)))continue;
const parts=n.nodeValue.split(/(\S*[ \u00a0]+[:;!?]+)/g),f=document.createElement("span");
parts.forEach((t,i)=>{if(!t)return;if(i%2){const sp=document.createElement("span");sp.className="nobr";sp.style.whiteSpace="nowrap";sp.textContent=t;f.appendChild(sp);}else f.appendChild(document.createTextNode(t));});
n.parentNode.replaceChild(f,n);
}
}
function typeset(el){
try{frDom(el);}catch(e){}
try{nbspQuotes(el);}catch(e){}
try{splitLongMath(el);}catch(e){}
const go=()=>window.MathJax&&MathJax.typesetPromise?MathJax.typesetPromise([el]).then(()=>{glueDots(el);try{nobrPunct(el,false);}catch(e){}}).catch(()=>{}):setTimeout(go,150);
go();
}


function glueDots(el){
if(!el||!el.querySelectorAll)return;
for(const c of el.querySelectorAll("mjx-container:not([display=true])")){
const t=c.nextSibling;


const m=t&&t.nodeType===3?/^(?:[.,;)\]]|[\s\u00a0\u202f]?[?!:»])/.exec(t.nodeValue):null;


const p=c.previousSibling,mp=p&&p.nodeType===3?/(?:[([]|«[\s\u00a0\u202f]?)$/.exec(p.nodeValue):null;
if((!m&&!mp)||(c.parentNode&&c.parentNode.classList&&c.parentNode.classList.contains("nobr")))continue;
const w=document.createElement("span");w.className="nobr";w.style.whiteSpace="nowrap";
c.parentNode.insertBefore(w,c);
if(mp){w.appendChild(document.createTextNode(mp[0].replace(/[\s\u00a0]$/,"\u202f")));p.nodeValue=p.nodeValue.slice(0,p.nodeValue.length-mp[0].length);}
w.appendChild(c);
if(m){w.appendChild(document.createTextNode(m[0].replace(/^[\s\u00a0]/,"\u202f")));t.nodeValue=t.nodeValue.slice(m[0].length);}
}
}
const hash=(s)=>{let x=0;for(const c of s)x=(x*31+c.charCodeAt(0))>>>0;return x.toString(36).slice(-4);};



let draft={system:"CH",grade:11,track:null,minutes:5};







const DEMO_BASE=["prio","decadd","decmul","prop"];
let demoGrade=null,demoSkip=[];


let demoPick=null;
const demoSys=()=>(state&&state.profile?(state.profile.system==="FR"?"FR":"CH"):demoPick==="FR"&&SYSTEMS.FR?"FR":"CH");
const DEMO_GRADES={CH:[[9,"9e"],[10,"10e"],[11,"11e"],[12,"Sec. II<small class=\"seg-sub\">Collège, MP</small>"]],FR:[[6,"6e"],[7,"5e"],[8,"4e"],[9,"3e"],[10,"Lycée"]]};
function demoPoolFor(grade){
if(!grade)return DEMO_BASE.map((id)=>[id,1]);
const st=Engine.newState({system:demoSys(),grade,track:"college",minutes:5});
Engine.autoInit(st);
const seen=Object.keys(st.notions).filter((id)=>["vu","encours"].includes(st.notions[id].status)&&GEN[id]);



const all=seen.map((id)=>{const pl=placeOf(NOTIONS.find((n)=>n.id===id),st.profile);return[id,pl&&pl[0]<grade?2:1,pl?pl[0]:0];});
const near=all.filter((x)=>x[2]>=grade-1);
return(near.length?near:all).map(([id,lv])=>[id,lv]);
}
const demoProfile=()=>(demoSys()==="FR"?{system:"FR",grade:demoGrade||6}:{system:"CH",grade:Math.min(demoGrade||9,11)});
function demoQuestion(){
let pool=demoPoolFor(demoGrade).filter(([id])=>!demoSkip.includes(id));
if(!pool.length){demoSkip=[];pool=demoPoolFor(demoGrade);}
const prof={profile:demoProfile()};
for(let k=0;k<40;k++){
const[id,maxLv]=pool[Math.floor(Math.random()*pool.length)];
let q;try{q=Engine.build(id,maxLv>1&&Math.random()<0.4?2:1,1+Math.floor(Math.random()*46655),prof.profile);}catch(e){continue;}
if(q&&prof.profile.system==="FR"&&Engine.horsCO(prof,id,q))continue;
if(q&&q.spec&&q.spec.kind==="value"&&!q.parts&&q.guide&&q.guide.length)return Engine.finalize(prof,id,q);
}
return Engine.build("prio",1,7);
}
function screenWelcome(){
const q=demoQuestion(),n=NOTIONS.find((x)=>x.id===q.id),fine=window.matchMedia("(pointer: fine)").matches;
h(`${brand}
  <div class="stack"><h1>${APP_TAGLINE_FUN_HTML}</h1>
  <p class="small muted app-spoken">${APP_NAME} se dit <i>${APP_SPOKEN}</i></p> <!-- 27.11 : nom dit, discret, au premier lancement -->
  <p class="muted"><b>Un peu chaque jour, à ton niveau.</b> Une question du jour choisie pour toi, une figure, une correction immédiate. Ton grade monte avec ton travail. Pas de compte, pas de nom : ta progression reste sur ton téléphone ; rien n'est envoyé sans ton accord, seulement des statistiques anonymes si tu dis oui (<a href="#" id="envoie-lien">ce que l'app envoie</a>).</p></div>
  <div class="row welcome-pz"><a class="btn-sec small" href="#decouvrir">▶ Découvrir l'app</a><a class="btn-ghost small" href="#parents">👪 Je suis parent</a></div> <!-- 25.11 soir (revue d'un testeur : présentations introuvables pour un nouveau visiteur) -->
  ${SYSTEMS.FR&&!(state&&state.profile)?`<div class="seg small" id="dsys">${[["CH",FLAG("CH")+"Suisse"],["FR",FLAG("FR")+"France"]].map(([k,l])=>`<button aria-pressed="${demoSys()===k}" data-s="${k}">${l}</button>`).join("")}</div>`:""}
  <div class="stack"><span class="small muted">Je suis en :</span><div class="seg" id="dgrade">${DEMO_GRADES[demoSys()].map(([g,l])=>`<button aria-pressed="${g===demoGrade}" data-v="${g}">${l}</button>`).join("")}</div></div>
  <div class="card tilt" id="demo"><div class="qmeta"><span class="chip">Essaie · ${n?nLabelP(demoProfile(),n.id):"exemple"}</span><span class="dots"><i class="on"></i><i></i><i></i></span></div>
  <div class="qtext">${q.q}</div>${q.fig?`<div class="figwrap">${q.fig}</div>`:""}
  <div class="answer"><input class="ans" id="dans" inputmode="${fine?"text":"none"}" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Ta réponse…" aria-label="Ta réponse">
  <div class="preview" id="dprev"></div>${keypadHtml(q.spec.kind==="value"&&!q.spec.sci&&(Math.abs(q.spec.value)>=1e-3||q.spec.value===0)&&Math.abs(q.spec.value)<1e7?{...q.spec,final:true}:q.spec)}<div class="actions"><button class="btn-primary" id="dok">Vérifier</button></div></div>
  <div id="dfb" aria-live="polite"></div>
  <div class="spread"><span></span><button class="btn-ghost small" id="dskip">Pas encore vu ça ? Autre question</button></div>
  <p class="small muted">Un autre sujet à chaque visite. Tape ta réponse comme tu veux : fractions, racines, π… le calculateur comprend.</p></div>
  <button class="btn-primary btn-big" id="go">Commencer</button>
  <button class="btn-ghost" id="restore">J'ai déjà un code de sauvegarde</button>
  <button class="btn-ghost small" id="privacy">🔒 Ce que l'app envoie</button>
  <p class="small muted"><a href="#" id="legal-lien">Mentions légales et confidentialité</a></p>`);
const inp=document.getElementById("dans"),prev=document.getElementById("dprev"),fb=document.getElementById("dfb");
const show=()=>previewOf(inp,prev,q.spec);
inp.oninput=show;
bindKeypad(()=>inp,show);
const done=(ok,msg)=>{
inp.disabled=true;const kp=document.getElementById("kp");if(kp)kp.remove();document.getElementById("dok").remove();prev.remove();
fb.innerHTML=`<div class="fb ${ok?"ok":"hint"} pop">${ok?"✓ Juste !":msg}</div><div class="sol">${q.sol}</div>
      <p class="small">${ok?"C'est ça, chaque jour : une question adaptée, puis la suivante un peu plus loin.":"Chaque jour, l'app t'aide comme ça, étape par étape."} <b>Commencer</b> pour choisir ton niveau.</p>`;
typeset(fb);
};
const go=()=>{
const v=inp.value.trim();if(!v)return;
const r=checkAnswer(q.spec,v);
if(r.status==="correct"){done(true);return;}
if(r.status==="invalid"||r.status==="form"){fb.innerHTML=`<div class="fb hint pop">${escT(r.message||"Écris un nombre.")}</div>`;typeset(fb);return;}
const d=diagPlus(q,v);


fb.innerHTML=`<div class="fb hint pop">${d?escT(d):r.status==="close"?escT(r.message||"Presque !"):"<b>Pas encore.</b>"+(q.hint?" <b>Indice</b> · "+escT(q.hint):"")}</div>
      <div class="actions"><button class="btn-sec" id="dretry">↺ Réessayer</button><button class="btn-primary" id="dguide">🪜 On le fait ensemble</button><button class="btn-ghost" id="dsol">Voir la solution</button></div><div id="dgbox"></div>`;
typeset(fb);
document.getElementById("dretry").onclick=()=>{fb.innerHTML="";inp.value="";show();inp.focus({preventScroll:true});};
document.getElementById("dsol").onclick=()=>done(false,"Voici la solution :");
document.getElementById("dguide").onclick=()=>{inp.disabled=true;const kp=document.getElementById("kp");if(kp)kp.remove();document.getElementById("dok").remove();prev.remove();
fb.querySelector(".actions").remove();runGuide(q,document.getElementById("dgbox"),()=>{});};
};
document.getElementById("dok").onclick=go;
inp.onkeydown=(e)=>{if(e.key==="Enter")go();};


document.getElementById("go").onclick=()=>{if(document.getElementById("dsys")){const s=demoSys();if(draft.system!==s){draft.grade=sameAge(draft.system,draft.grade,s);draft.system=s;}draft.sysAsked=true;}screenLevel();};
const redraw=()=>{screenWelcome();const d=document.getElementById("demo");if(d&&d.scrollIntoView)d.scrollIntoView({block:"nearest"});};
document.getElementById("dskip").onclick=()=>{demoSkip.push(q.id);redraw();};
app.querySelectorAll("#dsys button").forEach((b)=>(b.onclick=()=>{demoPick=b.dataset.s;demoGrade=null;demoSkip=[];screenWelcome();}));
app.querySelectorAll("#dgrade button").forEach((b)=>(b.onclick=()=>{demoGrade=+b.dataset.v;demoSkip=[];draft.system=demoSys();draft.grade=demoGrade;draft.fromWelcome=demoGrade;redraw();}));
document.getElementById("privacy").onclick=()=>screenPrivacy(screenWelcome);
document.getElementById("envoie-lien").onclick=(e)=>{e.preventDefault();screenPrivacy(screenWelcome);};
document.getElementById("legal-lien").onclick=(e)=>{e.preventDefault();screenLegal(screenWelcome);};
document.getElementById("restore").onclick=()=>screenRestore();
}




function setProfile(prof){
const keep=state&&state.comps,keepA=state&&state.a11y,keepY=state&&ypSync(state),keepN=state&&state.gradeNo,keepM=state&&state.mineraux;
state=Engine.newState(prof);
if(keepY)state.yp=keepY;
ypSync(state);
if(keepN)state.gradeNo=keepN;
if(keep)state.comps=keep;
if(keepA)state.a11y=keepA;
if(keepM)state.mineraux=keepM;
Engine.autoInit(state);
save();startPlacement();
}

function sameAge(from,g,to){const want=harmos(from,g)-(to==="FR"?2:0),G=(SYSTEMS[to]||SYSTEMS_HIDDEN[to]||SYSTEMS.CH).grades.map(([x])=>x);
return G.reduce((a,x)=>(Math.abs(x-want)<Math.abs(a-want)?x:a),G[0]);}




function chgWarn(){
if(!state||!state.profile||!state.placed)return"";
const p=state.profile,pays=draft.system!==p.system,cl=pays||draft.grade!==p.grade||(draft.system==="CH"&&draft.grade>=12&&draft.track&&draft.track!==p.track);
if(!cl)return"";
const pts=ypPts();
return`<div class="card flat chg-warn" role="note"><b>${pays?"Changer de pays":"Changer de classe"} : ta progression repart de zéro.</b>
    <p class="small">« Je sais… » (Ma progression), filon, pépites à polir, facettes des minéraux et niveau recommencent.${pts?` Tes ${nbFmt(pts)} pépites de ${esc(classTag(p))} sont mises de côté : elles reviennent si tu reprends cette classe cette année.`:""} Tes minéraux, tes réglages et tes notes de compétences sont gardés.</p></div>`;
}
function screenLevel(){

if(!SYSTEMS[draft.system]&&typeof SYSTEMS_HIDDEN!=="undefined"&&SYSTEMS_HIDDEN[draft.system])SYSTEMS[draft.system]=SYSTEMS_HIDDEN[draft.system];
if(!SYSTEMS[draft.system])draft.system="CH";
const sys=SYSTEMS[draft.system];
if(!sys.grades.some(([g])=>g===draft.grade))draft.grade=sys.grades.some(([g])=>g===11)?11:sys.grades[0][0];


if(draft.autoTrack){draft.track=null;draft.autoTrack=false;}
const sec2=draft.system==="CH"&&draft.grade>=12;


const fw=!draft.keepSys&&draft.system===demoSys()?draft.fromWelcome:null,top=draft.system==="FR"?10:12;
const gList=fw===top?sys.grades.filter(([g])=>g>=top):sys.grades;
const gBlock=fw&&fw<top&&draft.grade===fw?`<p class="small" id="gradeknown">Ta classe : <b>${esc(gradeName({system:draft.system,grade:fw}))}</b> <button type="button" class="btn-ghost small" id="gradechg">changer</button></p>`
:`<h3>${fw===top&&draft.system==="CH"?"Ta classe au secondaire II (Collège, MP)":"Ta classe cette année"}</h3><div class="seg" id="grade">${gList.map(([g,n])=>`<button aria-pressed="${g===draft.grade}" data-v="${g}">${n}</button>`).join("")}</div>`;
h(`${brand}<div class="eyebrow">Étape 1 sur 2</div><h2>Où en es-tu ?</h2>
  <div class="card flat stack">${Object.keys(SYSTEMS).length>1&&!draft.keepSys&&!draft.sysAsked?`<h3>Ton école</h3><div class="seg" id="sys">${Object.entries(SYSTEMS).map(([k,v])=>`<button aria-pressed="${k===draft.system}" data-v="${k}">${v.label}</button>`).join("")}</div>`:""}
  ${gBlock}
  ${sec2?`<h3>Ta voie</h3><p class="small muted">Important : choisis ton école, le programme n'est pas le même.</p><div class="seg track-seg" id="track"><button aria-pressed="${draft.track==="college"}" data-v="college">Collège (maturité gymnasiale)</button><button aria-pressed="${draft.track==="mp"}" data-v="mp">Maturité professionnelle (CFPT, école professionnelle…)</button></div><p class="small" id="trackerr" style="color:var(--bad, #c0392b)"></p>`:""}
  ${sec2&&draft.track==="college"&&draft.grade>=12?`<h3>Ton niveau de maths</h3><div class="seg track-seg" id="niv"><button aria-pressed="${draft.niv==="N"}" data-v="N">MA1 · niveau normal</button><button aria-pressed="${draft.niv==="R"}" data-v="R">MA2 · niveau avancé</button></div><p class="small" id="niverr" style="color:var(--bad, #c0392b)"></p>`:""}</div>
  <p class="small muted">Chaque jour, l'app te propose un programme différent (un défi, une série d'automatismes, des applications…), équilibré sur la semaine. Pas de chrono : l'important, c'est de venir chaque jour.</p>
  <p class="small muted">Ensuite : au plus 5 questions pour trouver ton point de départ. Tu peux t'arrêter, tu reprendras au même endroit.</p>
  ${chgWarn()}
  <button class="btn-primary btn-big" id="next">Continuer</button>${(draft.keepSys||draft.sysAsked)&&Object.keys(SYSTEMS).length>1?'<button class="btn-ghost small" id="chgpays">Changer de pays</button>':""}`);
const bind=(id,key,num)=>app.querySelectorAll("#"+id+" button").forEach((b)=>(b.onclick=()=>{draft[key]=num?+b.dataset.v:b.dataset.v;screenLevel();}));


app.querySelectorAll("#sys button").forEach((b)=>(b.onclick=()=>{const to=b.dataset.v;if(to!==draft.system){draft.grade=sameAge(draft.system,draft.grade,to);draft.system=to;draft.track=null;draft.fromWelcome=null;}screenLevel();}));
bind("grade","grade",true);bind("track","track");bind("niv","niv");
const gc=document.getElementById("gradechg");if(gc)gc.onclick=()=>{draft.fromWelcome=null;screenLevel();};


const cp=document.getElementById("chgpays");if(cp)cp.onclick=()=>{draft.keepSys=false;draft.sysAsked=false;screenLevel();};

document.getElementById("next").onclick=()=>{
if(draft.system==="CH"&&draft.grade>=12&&!draft.track){document.getElementById("trackerr").textContent="Choisis d'abord ta voie : Collège ou maturité professionnelle.";document.getElementById("track").scrollIntoView({behavior:"smooth",block:"center"});return;}



const needNiv=draft.system==="CH"&&draft.grade>=12&&draft.track==="college";
if(needNiv&&!draft.niv){document.getElementById("niverr").textContent="Choisis ton niveau : MA1 (normal) ou MA2 (avancé).";document.getElementById("niv").scrollIntoView({block:"center"});return;}
const prof={system:draft.system,grade:draft.grade,track:draft.system==="CH"&&draft.grade>=12?draft.track:"college",minutes:draft.minutes,...(needNiv?{niv:draft.niv}:{}),...(draft.plusDefi?{plusDefi:true}:{})};
const go=()=>setProfile(prof);



if(typeof ensurePacks!=="function")return go();
const b=document.getElementById("next");b.disabled=true;b.textContent="Chargement…";
ensurePacks(prof,true).then(go,()=>{b.disabled=false;b.textContent="Réessayer";toast("Pas de connexion : les notions de cette classe ne sont pas encore sur ton téléphone. Réessaie une fois connecté.");});
};
}




function startPlacement(){
if(!Chap.ok(null))return Chap.need(null,startPlacement);
if(!state.placement||!state.placement.plan||!state.placement.plan.length){state.placement={plan:Engine.placementPlan(state),i:0};save();}

if(!state.placement.i&&!tutoSeen())return screenTuto(startPlacement);
const plan=state.placement.plan;
let i=state.placement.i;
const next=()=>{
state.placement.i=i;save();


if(i>=plan.length||(state.placement.miss||0)>=3){state.placeMiss=state.placement.miss||0;state.placed=true;state.placedOn=day();const pr=state.placement.n?{n:state.placement.n,ok:state.placement.ok||0,dk:state.placement.dk||0}:null;delete state.placement;Engine.snapPlaced(state);save();return screenPlacementDone(pr);}
const id=plan[i],q=Engine.placementMake(state,id,i);
renderQuestion(q,{
eyebrow:"Étape 2 sur 2 · question "+(i+1)+(plan.length-i>1?"":" · la dernière !")+`<span class="pbar" aria-hidden="true"><i style="width:${Math.round((i/ plan.length)*100)}%"></i></span>`,single:true,track:"positionnement",


onDone:(res)=>{Engine.placementResult(state,id,res.solved?true:res.dontKnow?null:false,q.d,q);if(!res.solved)state.placement.miss=(state.placement.miss||0)+1;

const P=state.placement;P.n=(P.n||0)+1;if(res.solved)P.ok=(P.ok||0)+1;else if(res.dontKnow)P.dk=(P.dk||0)+1;save();},
onNext:()=>{i++;next();},
onNotYet:()=>{Engine.notYet(state,id);save();toast("Noté : cette notion reviendra plus tard.");i++;next();},
});

if(i===0&&typeof a11yOf==="function"){
const eb=app.querySelector(".eyebrow"),f=a11yOf(state).font;
if(eb){eb.insertAdjacentHTML("afterend",`<button type="button" class="btn-ghost small font-hint" id="fonthint" aria-pressed="${!!f}">Aa ${f?"Police habituelle":"Lettres difficiles à lire ? Police plus lisible"}</button>`);
document.getElementById("fonthint").onclick=(e)=>{const on=!a11yOf(state).font;state.a11y={...a11yOf(state),font:on?1:0};save();uiApply();e.currentTarget.setAttribute("aria-pressed",on);e.currentTarget.textContent="Aa "+(on?"Police habituelle":"Lettres difficiles à lire ? Police plus lisible");};}
}
};
next();
}









const tutoSeen=()=>!!UI.tuto;
const tutoMark=()=>{UI.tuto=1;uiSave();};
const tutoCards=()=>{
const fr=isFR(),cur=fr?"€":"fr.";


return[
{t:"Une feuille et un crayon à côté",paper:1,intro:"Avant de commencer, prends <b>une feuille et un crayon</b>. Avec "+APP_NAME+", on travaille comme en classe : tu cherches, tu fais un schéma, tu poses tes calculs <b>sur papier</b>. Le téléphone sert seulement à <b>taper ta réponse</b>.",tasks:[]},
{t:"Le pavé de l'app",intro:"Tu réponds avec le pavé de l'app, comme sur une calculatrice. Essaie :",tasks:[
{q:"Tape <b>√36</b> : touche √, puis 3 et 6.",spec:{kind:"value",value:6},need:/√|sqrt/i,needMsg:"Bonne valeur ! Mais ici, on essaie la touche √ : tape √36.",ok:"✓ L'app comprend : \\(\\sqrt{36} = 6\\)."},
{q:"Tape <b>x² + 6x + 9</b> : touche x, puis ^ (puissance) et 2, puis + 6x + 9.",spec:{kind:"expr",expr:"x^2+6*x+9"},need:/\^|²/,needMsg:"Utilise la touche ^ pour le carré : x ^ 2.",ok:"✓ Sous le champ, l'aperçu montre ce que l'app a compris : vérifie-le avant de valider."},
{q:"Tape l'équation de la droite <b>y = 3x + 5</b>.",spec:{kind:"expr",expr:"3*x+5"},need:/=/,soft:1,needMsg:"C'est juste ! Tu peux aussi taper « y = » devant (touches y et =).",ok:"✓ « y = 3x + 5 » ou « 3x + 5 » : les deux sont acceptés. Pas besoin du signe × entre 3 et x."}]},
{t:"Calcul ou valeur seule ?",intro:"Deux sortes de questions. Le pavé te dit laquelle.",tasks:[
{tag:"🧮 Ici, tu peux taper le calcul",q:`11 cahiers à 3,45 ${cur} pièce : tape le calcul \\(3{,}45 \\cdot 11\\).`,spec:{kind:"value",value:37.95},need:/[*·×]/,soft:1,needMsg:"C'est le bon prix ! Ici, tu peux aussi taper le calcul lui-même : 3,45 × 11.",ok:"✓ L'app a fait le calcul : 37,95. <b>Pavé avec ( ), × et ^</b> : le calcul tapé est accepté."},
{tag:"🎯 Ici, on veut la valeur seule",q:"Écris \\(\\dfrac{10}{16}\\) sous forme de fraction irréductible.",spec:{kind:"value",value:0.625,final:true,frac:true},ok:"✓ \\(\\dfrac{5}{8}\\) : la valeur seule, et une fraction irréductible. <b>Pavé avec seulement des chiffres et « / »</b> : on attend le résultat, pas le calcul."}]},
];
};
function screenTuto(done,from="premier"){
const C=tutoCards(),N=C.length;
let k=0;
const end=()=>{tutoMark();done();};
const card=()=>{
const c=C[k],last=k===N-1;
const dots=`<span class="dots" aria-hidden="true">${C.map((_,i)=>`<i${i<=k?' class="on"':""}></i>`).join("")}</span>`;
const body=c.paper?`<p>${c.intro}</p>
      <div class="tuto-ex"><b>📝 Sur ta feuille</b><span>« Résous \\(3(x - 2) = 2x + 5\\) » : écris les étapes sur ta feuille, puis tape seulement la solution : \\(11\\). Pour un problème ou une figure, pareil : schéma et calculs sur papier.</span></div>
      <div class="tuto-ex"><b>🧠 De tête</b><span>« 25 % de 80 ? » Un quart de 80 : <b>20</b>. Les questions courtes se font de tête : tu tapes directement la réponse.</span></div>
      <p class="small">Pour un tout petit calcul en passant, sous chaque question : <b>✏️ Brouillon</b>, et tu écris avec le doigt. Il ne remplace pas ta feuille. Essaie :</p>${scratchHtml()}`
:`<p>${c.intro}</p><div id="tutask"></div>`;
h(`${brand}<div class="spread tuto-top"><div class="eyebrow">🧭 Prise en main · ${k+1} sur ${N}</div><button type="button" class="btn-ghost small" id="tskip">Passer</button></div>
    <div class="card pop stack tuto-card"><div class="qmeta"><h2>${c.t}</h2>${dots}</div>${body}</div>
    <div class="actions tuto-nav">${k?'<button type="button" class="btn-ghost" id="tprev">← Retour</button>':""}<button type="button" class="${last?"btn-primary btn-big":c.paper?"btn-primary":"btn-sec"}" id="tnext">${last?(from==="premier"?"C'est parti ! Trouvons ton point de départ":"J'ai compris"):"Suivant →"}</button></div>`);
document.getElementById("tskip").onclick=end;
document.getElementById("tnext").onclick=()=>{if(last)return end();k++;card();};
if(k)document.getElementById("tprev").onclick=()=>{k--;card();};
if(c.paper){bindScratch(null);return;}
let j=0;
const box=document.getElementById("tutask");
const task=()=>{
const T=c.tasks[j],fine=window.matchMedia("(pointer: fine)").matches;
box.innerHTML=`${T.tag?`<div class="tuto-tag">${T.tag}</div>`:""}<div class="qtext">${T.q}</div>
        <div class="answer"><input class="ans" id="tans" inputmode="${fine?"text":"none"}" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Ta réponse…" aria-label="Ta réponse">
        <div class="preview" id="tprevw"></div>${keypadHtml(T.spec)}<div class="actions"><button type="button" class="btn-primary" id="tok">Vérifier</button></div></div><div id="tfb" aria-live="polite"></div>`;
typeset(box);
const inp=document.getElementById("tans"),prev=document.getElementById("tprevw"),fb=document.getElementById("tfb");
const show=()=>previewOf(inp,prev,T.spec);
inp.oninput=show;bindKeypad(()=>inp,show);
const go=()=>{
const v=inp.value.trim();if(!v)return;
const r=checkAnswer(T.spec,v);
if(r.status==="correct"&&T.need&&!T.need.test(v)){fb.innerHTML=`<div class="fb hint pop"><span>${T.needMsg}</span></div>`;typeset(fb);if(!T.soft)return;}
else if(r.status!=="correct"){fb.innerHTML=`<div class="fb hint pop">${r.message?escT(r.message):"Pas tout à fait : regarde l'aperçu sous le champ, puis réessaie."}</div>`;typeset(fb);return;}
const more=j+1<c.tasks.length;
inp.disabled=true;["kp","tok"].forEach((x)=>{const e=document.getElementById(x);if(e)e.remove();});
fb.insertAdjacentHTML("beforeend",`<div class="fb ok pop"><span>${T.ok}</span></div>${more?'<div class="actions"><button type="button" class="btn-primary" id="tmore">À toi : encore une →</button></div>':""}`);
typeset(fb);
if(!more)document.getElementById("tnext").className=last?"btn-primary btn-big":"btn-primary";
if(more)document.getElementById("tmore").onclick=()=>{j++;task();};
fbInView(fb);
};
document.getElementById("tok").onclick=go;inp.onkeydown=(e)=>{if(e.key==="Enter")go();};
};
task();
};
card();
}








let firstPlan=null;
function placementSentence(pr){
const{n,ok,dk}=pr,fail=n-ok-dk,q=(k)=>k+" question"+(k>1?"s":"");
if(!n)return"C'est fait ! L'app va apprendre à te connaître au fil des séances.";
const head=ok===n?(n===1?"Tu as réussi la question":`Tu as réussi les ${q(n)}`):ok?`Tu as réussi ${ok===1?"une":ok} question${ok>1?"s":""} sur ${n}`:`Aucune réussite sur ${q(n)}`;
const idk=dk?` ; tu as répondu « Je ne sais pas » à ${dk===1?"une":dk}${fail?`, ${fail===1?"une autre était fausse":fail+" étaient fausses"}`:""}`:fail&&ok?` ; ${fail===1?"une était fausse":fail+" étaient fausses"}`:"";
const end=ok===n?" : de solides bases. On va pouvoir avancer vite vers les notions de ton année."
:!ok?". Ces questions servaient à te situer, pas à te noter : on commence par les bases, à ton rythme, et ça va monter."
:dk?". C'est noté : ce que tu ne sais pas encore passe en premier, sans pénalité."
:". L'app sait maintenant quoi consolider avec toi.";
return head+idk+end;
}
function screenPlacementDone(pr){
if(!pr||!pr.n){const P=Object.values(state.notions).filter((s)=>s.placed);pr={n:P.length,ok:P.filter((s)=>s.m>=0.75).length,dk:P.filter((s)=>s.m<0.25).length};}
const fmt=Engine.todayFormat(state),plan=Engine.planSession(state,fmt);
firstPlan={d:day(),fmt,plan,st:state};
const ids=[...new Set(plan.filter((e)=>!String(e).startsWith("PROB:")).map((e)=>String(e).split("|")[0]))];
const noms=ids.filter((id)=>NOTIONS.some((x)=>x.id===id)).map(nLabel).slice(0,3);
h(`${brand}<h2>Ton <span class="mark">point de départ</span></h2>
  <p class="placement-cheer">${esc(placementSentence(pr))}</p>
  ${noms.length?`<div class="card flat pdep-first"><h3>Ta première séance</h3><p class="small muted">${noms.length>1?"Elle commence par ces notions :":"Elle commence par cette notion :"}</p><ul class="pdep-list">${noms.map((t)=>`<li>${esc(t)}</li>`).join("")}</ul>
  <p class="small muted">Ton niveau se précise au fil des séances ; ta progression chapitre par chapitre est dans 🏅 Mon butin.</p></div>`:""}
  <div class="card flat"><p class="small muted">Les notions de ton année s'ajoutent au fur et à mesure, dans l'ordre du programme. Si une question porte sur quelque chose que tu n'as pas encore vu en classe, touche « Pas encore vu en classe » : elle reviendra plus tard, sans pénalité.</p></div>
  <button class="btn-primary btn-big" id="go">Voir ma première séance</button>`);
document.getElementById("go").onclick=screenHome;
}








const NIVEAUX=[[-Infinity,"à consolider"],[-300,"en construction"],[-150,"en bonne voie"],[-40,"au niveau attendu"],[60,"solide"],[200,"très solide"]];
function niveauOf(st){
const p=st.profile,h=harmos(p.system,p.grade),ref=(ELO_REF.find((x)=>x[0]===h)||ELO_REF[ELO_REF.length-1])[1];
const r=st.elo.r,gap=r-ref,mot=NIVEAUX.filter(([at])=>gap>=at).pop()[1];
return{r,mot,i:NIVEAUX.findIndex(([,m])=>m===mot),ref,titre:/^au /.test(mot)?"A"+mot.slice(1):"Niveau "+mot,pct:Math.max(4,Math.min(100,Math.round(((gap+450)/ 750)*100)))};
}

function niveauCard(){return`<div class="card flat stack niv-card" id="mon-niveau">${niveauBody()}</div>`;}
function niveauBody(){
const e=state.elo,nv=niveauOf(state),log=e.log||[],today=day();
const at=(d)=>{const L=log.filter((x)=>x[0]<=d);return L.length?L[L.length-1][1]:null;};

const W=[7,6,5,4,3,2,1,0].map((k)=>(k?at(addDays(today,-7*k)):e.r)).filter((v)=>v!==null);
let evo="Ton évolution apparaîtra après deux semaines d'entraînement.",spark="";
if(W.length>=3){
const n=Math.min(4,W.length-1),d=e.r-W[W.length-1-n];
evo=d>=25?`↗ En hausse sur ${n} semaines.`:d<=-25?"↘ Un peu en baisse ces dernières semaines : les questions suivent ton niveau, la pratique le fait remonter.":`→ Stable sur ${n} semaines.`;
const lo=Math.min(...W)-15,hi=Math.max(...W)+15,X=(i)=>(i/(W.length-1))*300,Y=(v)=>52-((v-lo)/(hi-lo))*48;
const line=W.map((v,i)=>(i?"L":"M")+X(i).toFixed(1)+","+Y(v).toFixed(1)).join(" ");
spark=`<svg class="spark" viewBox="0 0 300 56" preserveAspectRatio="none" aria-hidden="true"><path class="a" d="${line} L300,56 L0,56 Z"/><path class="l" d="${line}"/></svg>`;
}
const prov=Engine.isProvisional(state)?` <span class="badge">se précise</span>`:"";

return`<div class="eyebrow">📈 Mon niveau</div><h3>${esc(nv.titre)}${prov}</h3>
    <p class="niv-elo">Ton Mathélo actuel : <span class="mark">${e.r}</span></p>
    <span class="pbar niv-bar" role="img" aria-label="${esc(nv.titre)}"><i style="width:${nv.pct}%"></i></span>
    <p class="small">${evo}</p>${spark}
    <p class="small muted">Ton niveau suit tes réponses : il monte et descend, c'est normal. Ton grade, lui, monte avec tes pépites, qui ne se perdent jamais.</p>`;
}







const GRADES=[[0,"⛏️","Prospecteur"],[150,"✏️","Apprenti"],[350,"📏","Arpenteur"],[600,"🧮","Calculateur"],[850,"📐","Bâtisseur"],
[1100,"🗺️","Explorateur"],[1450,"🔦","Enquêteur"],[1800,"🔭","Chercheur"],[2150,"♟️","Stratège"],[2550,"🦉","Penseur"],
[3000,"🥇","Expert"],[3450,"🎓","Érudit"],[3950,"🧪","Savant"],[4500,"🏆","Maître"],[5050,"🧬","Inventeur"],
[5600,"💎","Virtuose"],[6250,"🪐","Astronome"],[6900,"👑","Génie"],[7550,"⚡","Prodige"],[8250,"🌌","Visionnaire"],[9000,"🌟","Légende"]];



const YP={cap:40,session:10,carnet:5,weekly:30,start:"08-15"};
const schoolYear=(d=day())=>+d.slice(0,4)-(d.slice(5)>=YP.start?0:1);
const yearLabel=(y)=>y+"-"+String(y+1).slice(2);

function classTag(p){
if(!p)return"";
if(p.system==="FR")return gradeName(p);
const y=p.grade>=12?(p.grade===12?"1re":p.grade-11+"e"):p.grade+"e";
return p.grade<12?y:p.track==="mp"?"MP "+y:y+" Coll.";
}
const ypKey=(p,d)=>schoolYear(d)+"|"+p.system+"|"+(p.track==="mp"?"mp":"co")+"|"+p.grade;



function ypMigrate(s,k,d){
const from=schoolYear(d)+"-"+YP.start;
const pd=(x)=>Math.min(YP.cap,Math.round(x.n+3*(x.score||0))+YP.session),H=(s.history||[]).filter((x)=>x&&x.date>=from&&x.date<=d&&x.n>0);
let pts=H.reduce((a,x)=>a+pd(x),0);
if(!pts&&s.elo&&s.elo.n>0)pts=Math.min(50,s.elo.n);
const t=H.find((x)=>x.date===d),dp=t?pd(t):0;
return{k,c:classTag(s.profile),pts,d,dp,ds:t?1:0,past:[],mig:d};
}


function ypSync(s=state,d=day()){
if(!s||!s.profile)return null;
const k=ypKey(s.profile,d);
if(!s.yp)s.yp=ypMigrate(s,k,d);
const y=s.yp;
if(y.k!==k){
const past=(y.past||[]).filter((x)=>x.k!==y.k);


if(y.pts>0||y.wk)past.push(Object.assign({k:y.k,c:y.c,p:y.pts},y.wk?{w:y.wk}:{}));
const back=past.find((x)=>x.k===k);
Object.assign(y,{k,c:classTag(s.profile),pts:back?back.p:0,wk:back?back.w:undefined,d:null,dp:0,ds:0,past:past.filter((x)=>x!==back).slice(-12)});
}
return y;
}

function ypAdd(s,n,kind,d=day()){
const y=ypSync(s,d);
if(!y||!(n>0))return 0;
if(kind==="w"){const w=Engine.weekOf(d);if(y.wk===w)return 0;y.wk=w;y.pts+=n;return n;}
if(y.d!==d){y.d=d;y.dp=0;y.ds=0;}
if(kind==="s"){if(y.ds>=2)return 0;y.ds++;}
const g=Math.max(0,Math.min(n,YP.cap-y.dp));
y.dp+=g;y.pts+=g;
return g;
}

function ypPoints(d,res,redo){
if(redo||!res||res.dontKnow)return 0;
return 1+(res.solved?2+(res.tries===1?1:0)+Math.max(0,Math.min(3,(d||1)-1)):res.partial?1:0);
}
const ypPts=()=>{const y=ypSync();return y?y.pts:0;};
const nbFmt=(x)=>String(x).replace(/\B(?=(\d{3})+$)/g,isFR()?"\u202f":"'");




function gradeNumbers(done){
if(!canSend())return;
const r=ypPts(),no=(state.gradeNo=state.gradeNo||{});
const todo=GRADES.filter(([at,,name])=>at&&r>=at&&!no[name]).map(([,,name])=>name);
todo.forEach((name)=>fetch(VOTE_ENDPOINT+"?grade="+encodeURIComponent(name)+"&app="+encodeURIComponent(deviceId()))
.then((x)=>x.json()).then((j)=>{if(j&&j.n){no[name]=j.n;save();if(done)done();}}).catch(()=>{}));
}
function gradeCard(name){
const G=GRADES.find((x)=>x[2]===name);if(!G)return;
const au=isAuthor(),n=au?0:(state.gradeNo||{})[name];
document.querySelectorAll(".collector-bg").forEach((x)=>x.remove());
document.body.insertAdjacentHTML("beforeend",`<div class="collector-bg" role="dialog" aria-label="Carte du grade ${name}"><div class="collector pop">
    <div class="eyebrow">Grade collector</div><div class="col-ic">${G[1]}</div><h2>${name}</h2>
    ${G[0]?`<div class="col-no">${n!=null?"#"+n:"# …"}</div>`:""}
    ${G[0]&&au?`<div class="col-exp">le créateur de l'app</div>`:G[0]&&n?`<div class="col-exp">${n===1?"1<sup>er</sup>":n+"<sup>e</sup>"} utilisateur à obtenir ce grade</div>`:""}
    <p class="small muted">${!G[0]?"Le grade de départ : tout le monde commence ici à la rentrée.":au?"Avant tous les utilisateurs : le numéro 0.":n?`Ton numéro de collection : le rang auquel tu as atteint le grade ${name}, parmi tous les utilisateurs de l'app.`:"Le numéro (ton rang parmi les utilisateurs qui ont atteint ce grade) arrive dès que l'app est en ligne."}</p>
    ${G[0]?`<p class="small muted">Atteint à ${nbFmt(G[0])} pépites de l'année.</p>`:""}
    <button type="button" class="btn-primary" id="colx">Fermer</button></div></div>`);
const bg=document.querySelector(".collector-bg");
bg.onclick=(e)=>{if(e.target===bg||e.target.id==="colx")bg.remove();};
}


function gradeOf(r){
let i=0;while(i+1<GRADES.length&&r>=GRADES[i+1][0])i++;
const[lo,ic,name]=GRADES[i],nx=GRADES[i+1],c=state&&state.profile?classTag(state.profile):"";
return{i,ic,name,title:name+(c?"\u00a0· "+c:""),lo,next:nx?{at:nx[0],ic:nx[1],name:nx[2]}:null,pct:nx?Math.round(((r-lo)/(nx[0]-lo))*100):100};
}

function screenGrades(){
if(!state.eloSeen){state.eloSeen=true;save();}
const y=ypSync(),r=y.pts,g=gradeOf(r);
const past=(y.past||[]).map((x)=>{const G=GRADES.filter(([at])=>x.p>=at).pop();return`<li>${esc(x.c)} · ${yearLabel(+x.k.split("|")[0])} : ${G[1]} ${G[2]} atteint</li>`;}).reverse().join("");
h(`${brand}${backTop()}<div class="eyebrow">Grades de l'année\u00a0· ${esc(y.c)}</div><h2>Mes grades</h2>
  <div class="card stack grade-now"><div class="ic-row"><button type="button" class="ic grade-big grade-open" data-g="${g.name}" aria-label="Voir la carte du grade ${g.name}">${g.ic}</button><div><div class="eyebrow">Mon grade</div><h2>${esc(g.title)}</h2><div class="small muted"><span class="yp-gems">${NUG_IC} ${nbFmt(r)} ${r>1?"pépites":"pépite"}</span> trouvée${r>1?"s":""} cette année : elles ne se perdent jamais.</div></div></div>
    ${g.next?`<div class="stack" style="gap:4px"><span class="pbar"><i style="width:${g.pct}%"></i></span><span class="small">Prochain grade : <b>${g.next.ic} ${g.next.name}</b>, encore ${nbFmt(g.next.at-r)} pépites.</span></div>`:'<p class="small">Le plus haut grade : bravo !</p>'}</div>
  <div class="card flat stack yp-rules"><h3>Gagner des pépites</h3><p class="small">Question faite <b>+1</b>, réussie <b>+2</b>, du premier coup <b>+1</b>, difficile jusqu'à <b>+3</b> ; séance finie <b>+10</b> ; pépite polie <b>+5</b> ; problème de la semaine réussi <b>+${YP.weekly}</b>.</p>
    <p class="small muted">Au plus ${YP.cap} pépites par jour (hors problème de la semaine) ; « Refaire » ne rapporte rien. Tout le monde repart ⛏️ Prospecteur à la rentrée et au changement de classe.</p></div>
  <div class="card flat stack"><h3>L'échelle de l'année</h3><p class="small muted">Touche un grade atteint pour voir sa carte.</p>
    <ol class="grades">${GRADES.slice().reverse().map(([at,ic,name])=>{const st=r>=at?(g.name===name?"cur":"ok"):"todo";
const no=st!=="todo"&&at&&(isAuthor()?"0":(state.gradeNo||{})[name]);
return`<li class="${st}"><span class="g-ic">${st!=="todo"&&at?`<button type="button" class="grade-open" data-g="${name}" aria-label="Voir la carte du grade ${name}">${ic}</button>`:ic}</span><span class="g-n">${name}${st==="cur"?" <span class=\"badge\">toi</span>":""}${no?` <small class="g-no" title="${no}e utilisateur à obtenir ce grade">#${no}</small>`:""}</span><span class="g-at">${at?nbFmt(at):"–"}</span></li>`;}).join("")}</ol></div>
  ${past?`<div class="card flat stack yp-past"><h3>Souvenirs</h3><ul class="small">${past}</ul></div>`:""}
  <button class="btn-primary btn-big" id="back">Retour</button>`);
document.getElementById("back").onclick=screenHome;document.getElementById("backtop").onclick=screenHome;
gradeNumbers();
const cur=app.querySelector(".grades li.cur");if(cur)cur.scrollIntoView({block:"center"});
window.scrollTo(0,0);
}





function eloBanner(){
const r=ypPts(),g=gradeOf(r);
return`<button type="button" class="elo-band elo-compact" id="eloband" aria-label="Grade ${g.title}, ${nbFmt(r)} pépites cette année, voir mes grades">
    <span class="eb-num"><b class="num">${nbFmt(r)}</b><span class="eb-unit">${r>1?"pépites":"pépite"}</span></span> <!-- 27.11 : unité sous le nombre, visible à toutes les largeurs -->
    <span class="eb-grade"><b><span class="eb-gic" aria-hidden="true">${g.ic}</span> ${esc(g.title)}</b>${g.next?`<span class="pbar"><i style="width:${g.pct}%"></i></span><span class="eb-next">${g.next.ic} ${g.next.name} dans ${nbFmt(g.next.at-r)} ${NUG_IC}</span>`:""}</span>
    <span class="eb-chev" aria-hidden="true">›</span></button>`;
}




let homeTab="today";
const weekKey=()=>{const d=new Date();return d.getFullYear()+"-"+Math.floor((d-new Date(d.getFullYear(),0,1))/ 6048e5);};
const HOME_TABS=[

["today","Aujourd'hui",'<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/><circle cx="12" cy="15.2" r="1.8" fill="currentColor" stroke="none"/>'],


["prob","La mine",'<path d="M14.2 8.6L4.5 20.5" stroke-width="2.6"/><path d="M6.8 3.4Q16.6 1.6 21 12.6" stroke-width="2.4"/><path d="M12.4 5.6l3.6 3.2"/>'],
["test","Jour J",'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h3"/>'],

["prog","Mon butin",'<path d="M4 10a8 5 0 0 1 16 0"/><rect x="4" y="10" width="16" height="10" rx="1.5"/><path d="M4 13h16"/><rect x="10.5" y="11.5" width="3" height="4" rx=".8" fill="currentColor" stroke="none"/><path d="M8 7.5v2.5M16 7.5v2.5"/>'],
];

function streakNudge(){
const s=state.streak,today=day();
if(s.count&&s.last===addDays(today,-2)&&Engine.jokerFree(state))return`<div class="streak-nudge small"><span>🛡️</span><span><b>Joker de filon</b> : tu as manqué hier, mais ton filon de ${s.count} jours continue si tu fais ta séance aujourd'hui (un joker par semaine).</span></div>`;
if(!s.count||s.last===today||s.last!==addDays(today,-1))return"";
return`<div class="streak-nudge small"><span>🔥</span><span><b>Ton filon : ${s.count} ${s.count>1?"jours":"jour"}</b> · une séance aujourd'hui et tu passes à ${s.count+1}${s.count+1>(s.best||0)?" (record !)":""}</span></div>`;
}


function backupCard(){
const days=(state.history||[]).filter((x)=>Engine.practiced(x)).length,last=UI.lastBackup,later=UI.backupLater;
if(days<7||(last&&addDays(last,30)>day())||(later&&addDays(later,7)>day()))return"";
return`<div class="card flat stack backup-card"><div class="ic-row"><span class="ic">💾</span><div><b>Sauvegarde ta progression</b><div class="small muted">${days} jours de pratique, et tout est sur ce téléphone : un téléphone changé ou un cache vidé, et tout est perdu. Un code suffit pour tout récupérer.</div></div></div>
    <div class="row"><button class="btn-primary" id="bkgo">Faire mon code de sauvegarde</button><button class="btn-ghost small" id="bkno">Plus tard</button></div></div>`;
}


function eloHintCard(){
return"";
if(state.eloSeen||!state.tourDone)return"";
const g=gradeOf(ypPts());
return`<div class="card flat stack elo-hint"><p class="small"><b>📈 Mathélo</b> = ton niveau. Ton <b>grade</b>, lui, monte avec tes pépites de l'année (séances, réussites) : tu es ${g.ic} ${g.name}${g.next?`, le prochain est ${g.next.ic} ${g.next.name}`:""}.</p>
    <div class="row"><button class="btn-ghost small" id="elohok">Compris</button><button class="btn-ghost small" id="elohmore">Voir tous les grades</button></div></div>`;
}


function lastWeek(){
const now=new Date(day()+"T12:00:00"),dow=(now.getDay()+6)%7,mon=addDays(day(),-dow),from=addDays(mon,-7),to=addDays(mon,-1);
const H=(state.history||[]).filter((x)=>x.date>=from&&x.date<=to&&Engine.practiced(x));
if(!H.length)return null;
const n=H.reduce((a,x)=>a+x.n,0);
return{days:H.length,n,msg:H.length>=5?"Superbe régularité, continue comme ça !":H.length>=3?"Bonne régularité. Essaie d'ajouter un jour cette semaine.":"Chaque jour compte : vise 3 jours cette semaine."};
}


function weekRecapCard(){
const now=new Date(day()+"T12:00:00"),dow=(now.getDay()+6)%7;
if(dow>2||state.recapSeen===weekKey())return"";
const mon=addDays(day(),-dow),from=addDays(mon,-7),to=addDays(mon,-1);
const H=(state.history||[]).filter((x)=>x.date>=from&&x.date<=to&&Engine.practiced(x));
if(!H.length)return"";
const n=H.reduce((a,x)=>a+x.n,0),log=(state.elo&&state.elo.log)||[];
const at=(d)=>{const L=log.filter((x)=>x[0]<=d);return L.length?L[L.length-1][1]:null;};
const r1=at(to),r0=at(addDays(from,-1))??(log.find((x)=>x[0]>=from)||[])[1],dr=r1!==null&&r0!=null?r1-r0:null;
return`<div class="card flat stack recap-card"><div class="eyebrow">📅 Ta semaine dernière</div>
    <p><b>${H.length}</b> jour${H.length>1?"s":""} de pratique · <b>${n}</b> question${n>1?"s":""}</p>
    <p class="small muted">${H.length>=5?"Superbe régularité, continue comme ça !":H.length>=3?"Bonne régularité. Essaie d'ajouter un jour cette semaine.":"Chaque jour compte : vise 3 jours cette semaine."}</p>
    <button class="btn-ghost small" id="recapok">OK</button></div>`;
}


const TOUR=[
[".sess-card","▶ "+SEANCE_LABEL_TU,"<b>En classe</b> : au rythme de ton cours (choisis ton chapitre). <b>Libre</b> : tous les sujets, à ton rythme. Quelques minutes suffisent."],
[".elo-band","🏅 Ton grade de l'année","<b>Prospecteur</b>, <b>Apprenti</b>… : ton grade monte avec les pépites que tu trouves cette année (séances, réussites). Touche-le pour voir l'échelle des grades."],
[".doors","🧭 Tes rubriques","<b>La mine</b> (le grand problème de la semaine), les <b>trésors cachés</b> (maths cachées du quotidien), les <b>chercheurs d'or</b> (histoire des maths), <b>Jour J</b> (prépare ton évaluation), tes <b>pépites à polir</b> (tes erreurs à retenter) et <b>Mon butin</b> (ta progression chapitre par chapitre, grades, badges)."],
];
let tourK=0,doorHintCounted=false;
function tourShow(){
const old=document.getElementById("tour");if(old)old.remove();
if(homeTab!=="today")return;
const[sel,title,text]=TOUR[tourK];
if(sel===".elo-band"&&!state.eloSeen){state.eloSeen=true;save();}
document.body.insertAdjacentHTML("beforeend",`<div id="tour" class="tour" role="dialog" aria-label="Visite guidée"><div class="tour-card"><div class="spread"><b>${title}</b><span class="small muted">${tourK+1} / ${TOUR.length}</span></div><p class="small">${text}</p>
    <div class="row"><button class="btn-ghost small" id="tourskip">Passer</button><button class="btn-primary" id="tournext">${tourK+1<TOUR.length?"Suivant":"C'est parti !"}</button></div></div></div>`);
app.querySelectorAll(".tour-hi").forEach((x)=>x.classList.remove("tour-hi"));
const el=app.querySelector(sel);if(el)el.classList.add("tour-hi");



const tw=document.getElementById("tour"),card=tw&&tw.querySelector(".tour-card");
if(tw)tw.addEventListener("click",(ev)=>{if(!ev.target.closest(".tour-card")){ev.preventDefault();ev.stopPropagation();card.classList.remove("tour-nudge");void card.offsetWidth;card.classList.add("tour-nudge");}});
if(el&&card){
document.body.style.paddingBottom=Math.round(card.getBoundingClientRect().height+40)+"px";
const ct=card.getBoundingClientRect().top,r=el.getBoundingClientRect();
if(r.top<8||r.bottom>ct-8)window.scrollBy(0,r.top-Math.max(8,(ct-r.height)/ 2));
}
const end=()=>{state.tourDone=true;save();tourK=0;document.body.style.paddingBottom="";app.querySelectorAll(".tour-hi").forEach((x)=>x.classList.remove("tour-hi"));const t=document.getElementById("tour");if(t)t.remove();};
document.getElementById("tourskip").onclick=end;
document.getElementById("tournext").onclick=()=>{if(++tourK>=TOUR.length)return end();tourShow();};
}



const DIG_SHOW=4;
const digWeek=(w)=>{const[y,k]=String(w||"").split("-").map(Number);if(!y||!(k>=0))return"";
const d=new Date(y,0,1+7*k);for(let i=0;i<6&&d.getDay()!==1;i++)d.setDate(d.getDate()+1);
return"semaine du "+String(d.getDate()).padStart(2,"0")+"."+String(d.getMonth()+1).padStart(2,"0");};

function digTitle(code){
let q=null;try{q=Engine.fromCode(code);}catch(e){q=null;}
if(!q)return"";
const t=String(q.q).replace(/\\\((.*?)\\\)/g,(m,x)=>x.replace(/\\text\{([^}]*)\}/g,"$1").replace(/\{,\}/g,",").replace(/\\[,;: ]/g," ").replace(/\\(?:cdot|times)/g,"×").replace(/_\{?(\d)\}?/g,(m,d)=>"₀₁₂₃₄₅₆₇₈₉"[d]).replace(/\^\{?([23])\}?/g,(m,d)=>(d==="2"?"²":"³")).replace(/\\[a-zA-Z]+/g,"").replace(/[{}_^]/g,""))
.replace(/<[^>]*>/g," ").replace(/\s+/g," ").trim();
const s=(t.match(/^.*?[.!?:](?=\s|$)/)||[t])[0];
return s.length<=90?s:s.slice(0,86).replace(/\s+\S*$/,"")+" …";
}

const digRow=(x)=>`<button type="button" class="dig-row" data-code="${esc(x.code)}"><span class="dig-t">${esc(digTitle(x.code)||nLabel(x.id))}</span>
  <span class="dig-m small"><b>${esc(nLabel(x.id))}</b> · ${x.parts} parties</span>${x.kind==="semaine"||x.done?`<span class="dig-tags small">${x.week?`<span class="dig-wk">${digWeek(x.week)}</span>`:""}${x.done?'<span class="dig-done">déjà fait ✓</span>':""}</span>`:""}</button>`;
function mineHtml(wp,wpDone){
if(!wp)return`<div class="card flat stack"><div class="eyebrow">⛏️ Problème de la semaine</div><h3>Pas encore de problème pour toi</h3><p class="small muted">Les problèmes arrivent avec les notions que tu as déjà travaillées. Fais quelques séances !</p></div>`;
if(!wpDone){const q=Engine.weeklyQuestion(state);
return`<div class="card stack mine-hero"><div class="eyebrow">⛏️ Problème de la semaine</div><h2>${nLabel(wp)}</h2>
      <p class="muted">Un grand problème en plusieurs parties, avec des indices si tu bloques. Facultatif, et il rapporte gros.</p>
      <div class="row mine-info">${q&&q.parts?`<span class="small muted">${q.parts.length} parties</span>`:""}<span class="mine-bonus">+${YP.weekly} ${NUG_MINI()} pépites</span></div>
      <button class="btn-primary btn-big" id="wp">Relever le défi</button>
      <p class="small muted">Un nouveau problème chaque semaine.</p></div>`;}
const L=Engine.digMore(state,8);
return`<div class="card flat mine-found"><div class="spread"><div><div class="mine-ok">✓ Problème de la semaine trouvé</div><div class="small muted">${nLabel(wp)} · un nouveau problème arrive la semaine prochaine.</div></div><button type="button" class="btn-ghost small" id="wp">Le refaire</button></div></div>
    <div class="card stack mine-dig"><div class="eyebrow">⛏️ Creuser encore</div>
      ${L.length?`<p class="small muted">D'autres grands problèmes, si tu en veux encore. Facultatif : pépites habituelles.</p>
      <div class="dig-list">${L.slice(0,DIG_SHOW).map(digRow).join("")}</div>
      ${L.length>DIG_SHOW?`<details class="dig-more"><summary>${L.length-DIG_SHOW>1?L.length-DIG_SHOW+" autres problèmes":"Un autre problème"}</summary><div class="dig-list">${L.slice(DIG_SHOW).map(digRow).join("")}</div></details>`:""}`
:`<p class="small muted">Rien d'autre à creuser pour l'instant : de nouveaux problèmes arrivent avec tes chapitres.</p>`}</div>`;
}
function startDig(code){
const q=Engine.digQuestion(state,code);
if(!q){toast("Ce problème n'est plus disponible.");homeTab="prob";return screenHome();}
session={plan:[q.id],i:0,score:0,answered:0,start:Date.now(),elo0:state.elo.r,ids:new Set(),dig:code};
nextQuestion();
}



function probAgain(q0){
const f=(x)=>x.ctx||qForm(x).slice(0,60),f0=f(q0),kd=Engine.probKind(state,q0.id,q0);
for(let k=0,s=41+Math.floor(Math.random()*400);k<120;k++,s+=7){
let q;try{q=Engine.build(q0.id,4,s);}catch(e){break;}
if(q&&q.parts&&q.q!==q0.q&&f(q)===f0&&(!kd||Engine.probKind(state,q0.id,q)===kd))return Engine.weeklyAid(state,Engine.finalize(state,q0.id,q));
}
return null;
}
function screenHome(){
if(!state)return screenWelcome();
Badges.check(state);
carnetSweep();
const today=day(),done=state.history.find((x)=>x.date===today&&Engine.practiced(x));
const s=state.streak,alive=s.last===today||s.last===addDays(today,-1)||(s.last===addDays(today,-2)&&Engine.jokerFree(state)),wp=Engine.weeklyProblem(state),fmt=Engine.todayFormat(state);
const wpDone=wp&&state.weeklyDone===weekKey(),prep=Engine.prepActive(state);
const left=prep?Math.round((new Date(state.prep.date)-new Date(today))/ 864e5):null;
const dots={prob:!!wp&&!wpDone,test:prep&&left<=3,prog:false};
save();
const panels={
today:()=>`${resumeCard()}${backupCard()}${streakNudge()}${prepTodayCard()}${carnetCard(false)}<div class="card stack mode-school"><div class="eyebrow">🎒 Mode scolaire · au rythme de ton cours en classe${done?" · séance faite, tu peux en refaire une":""}</div>
      <div class="fmt-box stack"><div class="spread"><span class="eyebrow">Aujourd'hui</span><button class="btn-ghost small" id="other">🔁 Changer de format</button></div>
        <h3>${FORMATS[fmt].label}</h3><p class="small muted">${Engine.fmtText(state,fmt)}</p></div>
      <button class="btn-primary btn-big" id="go">${done?"Encore une séance":"C'est parti"}</button>${nowCard()}</div>
      ${freeCard()}`,
prob:()=>mineHtml(wp,wpDone),

test:()=>(prep?prepPanel(left)
:`<div class="card stack"><div class="eyebrow">Je prépare une évaluation</div><h2>Une évaluation approche ?</h2>
        <p class="muted">Dis-moi sa date et les notions : chaque jour, l'app te fait réviser juste ce qu'il faut, jusqu'au jour J. Tu pourras aussi t'entraîner sur un sujet de préparation, avec son corrigé.</p>
        <button class="btn-primary btn-big" id="prep">Je prépare une évaluation</button></div>`)+(typeof evacomCard==="function"&&!prep?evacomCard():""),
prog:()=>`${newBadgesCard()}${carnetCard(true)}${progCard()}`,
};

panels.carnet=()=>carnetCard(true)||`<div class="card flat stack"><div class="eyebrow">✨ À polir</div><p class="small muted">Rien à polir : bravo ! Chaque question ratée devient une pépite brute, rangée ici : réussis-la plus tard et elle est polie.</p>${carnetWeekN()?`<p class="small carnet-week">${carnetWeekTxt()}</p>`:""}</div>`;

panels.prog=()=>`${weekCard()}<div class="card flat stack grades-go"><button type="button" class="btn-sec" id="gradesgo">🏅 Mes grades</button></div>${newBadgesCard()}${minCard()}${typeof ficheProgCard==="function"?ficheProgCard():""}${progCard()}${typeof parentCard==="function"?parentCard():""}`;
if(!panels[homeTab])homeTab="today";
if(homeTab!=="today"&&homeTab!=="carnet"&&!Chap.ok(null))return Chap.need(null,screenHome);
const fc=flameChip;flameChip=false;
const head=`<div class="spread home-head">${brand}<span class="row" style="gap:6px">${SYSTEMS.FR&&state.profile?`<span class="home-flag" role="img" aria-label="${state.profile.system==="FR"?"Profil France":"Profil Suisse"}" title="${state.profile.system==="FR"?"Profil France":"Profil Suisse"}">${FLAG(state.profile.system)}</span>`:""}<span class="streak-chip${fc&&alive&&s.count?" flame-up":""}" title="${alive&&s.count?"Ton filon : jours d'affilée":"une séance aujourd'hui et ton filon repart à 1"}${s.best>1?" · record "+s.best:""}">${alive&&s.count?'<span class="chip-fl" aria-hidden="true">🔥</span> <b>'+s.count+"</b> j":"✏️"}</span><span class="small muted hh-cl" title="Ta classe"><span class="hh-w">Classe </span>${classTag(state.profile)}</span><button class="btn-ghost gear" id="settings" aria-label="Réglages">⚙️</button></span></div>`;
if(homeTab!=="today"){
const T={prob:"La mine",test:"Jour J",carnet:"À polir",prog:"Mon butin"};
h(`${head}<button type="button" class="btn-ghost back-home" id="hb">← Accueil</button><h2 class="sub-title">${T[homeTab]}</h2>
    <div class="home-panel" data-tab="${homeTab}">${panels[homeTab]()}</div>`);
if(homeTab==="prog")minBind();
document.getElementById("hb").onclick=()=>{homeTab="today";screenHome();};
}else{
const mode=state.homeMode==="libre"?"libre":"classe",nC=(state.carnet||[]).length;


const paused=!!resumeCard();


const evalDone=done&&!paused&&state.fmtDone!==today&&!!(state.prep&&(state.prep.log||{})[today]);
const doneLab=done&&!paused&&!evalDone;

const nudge=streakNudge(),joker=/Joker/.test(nudge);



const prepNow0=prep&&!paused&&!(state.prep.log||{})[today]&&prepKind()!=="mock";
const banner=[resumeCard(),prepNow0?prepTodayCard():"",joker?nudge:""].find((x)=>x)||"";
const ios=iosStoreCard();
const below=[prepNow0?"":prepTodayCard(),ios||backupCard(),joker?"":nudge,eloHintCard()].join("");

const lostK=s.count>=1&&!alive&&s.last?s.last:null;
if(lostK&&(!state.lostSeen||state.lostSeen.k!==lostK)){state.lostSeen={k:lostK,d:today};save();}


const away=lostK&&lostK<=addDays(today,-3),rec=Math.max(s.best||0,s.count);


const keptTxt=()=>{const pts=ypPts(),k=(state.carnet||[]).length;
return pts||k?`Tu as gardé ${pts?`tes ${nbFmt(pts)} pépite${pts>1?"s":""}`:""}${pts&&k?" et ":""}${k?`${k} pépite${k>1?"s":""} à polir`:""}. `:"";};
const lostLine=lostK&&state.lostSeen&&state.lostSeen.k===lostK&&state.lostSeen.d===today?`<p class="small streak-lost">${away?"Content de te revoir ! "+keptTxt():""}Ton filon de ${s.count} ${s.count>1?"jours":"jour"} s'est arrêté. Fais une séance aujourd'hui : il repart à 1.${rec>1?" Ton record : "+rec+" jours.":""}</p>`:"";
const nowLine=!Engine.nowActive(state)?`<button type="button" class="btn-sec small" id="nowpick">📚 Choisir mon chapitre travaillé en classe</button>`
:Engine.nowStale(state)?`<div class="now-ask"><b>📚 Cette semaine en classe, tu travailles toujours :</b><span>${esc(nowLabel())} ?</span><div class="row now-ask-btns"><button type="button" class="btn-sec small" id="nowyes">Oui, toujours</button><button type="button" class="btn-sec small" id="nowpick">J'ai changé de chapitre</button></div></div>`
:`<span class="small now-lab">📚 ${esc(nowLabel())}</span><button type="button" class="btn-ghost small" id="nowpick">changer</button>`;

const DOOR_NAME={prob:"La mine",cur:"Trésors cachés",hist:"Chercheurs d'or",test:"Jour J",carnet:"À polir",prog:"Mon butin"};


if(!doorHintCounted){doorHintCounted=true;state.doorHints=(state.doorHints||0)+1;save();}
const DOOR_HINT={prob:"le grand problème de la semaine",cur:"maths cachées\ndu quotidien",hist:"histoire des maths",test:"prépare ton évaluation",carnet:"ton carnet d'erreurs",prog:"progression, grades, badges"};
const hintOn=true;
const door=(id,ic,label,sub0,badge)=>{const sub=sub0||(hintOn?DOOR_HINT[id]:""),hint=!sub0&&!!sub;return`<button type="button" class="door" data-door="${id}" aria-label="${esc(DOOR_NAME[id]||label)}${sub?" : "+esc(sub):""}${badge==="!"?" (nouveau)":""}">${badge?`<span class="door-badge">${badge}</span>`:""}<span class="door-sq${DI[id]?" dc":""}" style="${DI[id]?"--c:var(--d-"+id+")":""}">${DI[id]||ic}</span><b>${label}</b>${sub?`<small${hint?' class="door-hint"':""}>${sub}</small>`:""}</button>`;};
const svgI=(d)=>`<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`,TI=Object.fromEntries(HOME_TABS.map(([k,,ic])=>[k,ic]));


const dI=(d)=>`<svg viewBox="0 0 48 48" aria-hidden="true">${d}</svg>`,GN='<path class="G" d="M30 37.5l4.6-4 6.4.9 3.1 5.5-2.8 4.2-7.3.7-4.6-3.1z"/>';
const DI={
prob:dI('<path class="S" d="M10 40 30 17" style="stroke-width:4"/><path class="F" d="M8.5 14.5c7-7.4 21.4-9.4 32.6 1.5 1 1 .3 2.4-1 2C29.7 13.5 19.5 13.2 10 16.8c-1.4.5-2.6-1.1-1.5-2.3z"/><rect class="F" x="26.5" y="12" width="7" height="6.5" rx="1.5" transform="rotate(40 30 15.2)"/>'+GN),
cur:dI('<circle class="S" cx="20" cy="20" r="11.5"/><path class="S" d="M29 29l11 11" style="stroke-width:5"/><path class="G" d="M20 12.5l2 5.5 5.5 2-5.5 2-2 5.5-2-5.5-5.5-2 5.5-2z"/>'),
hist:dI('<path class="F" d="M14.5 24l3-11.5c.6-2.2 2.8-3 4.6-1.8L24 12l1.9-1.3c1.8-1.2 4-.4 4.6 1.8l3 11.5z"/><path class="F" d="M4 25.5c6 4 34 4 40 0-1.2-2.8-6-4.2-11.5-4.3h-17C10 21.3 5.2 22.7 4 25.5z"/><path class="G" d="M16.5 18.5h15v2.6h-15z"/><path class="G" d="M19 36.5l4-3.4 5.6.8 2.8 4.8-2.4 3.7-6.4.6-4-2.7z"/>'),
test:dI('<rect class="S" x="8" y="11" width="32" height="29" rx="5"/><path class="F" d="M8 20v-4a5 5 0 0 1 5-5h22a5 5 0 0 1 5 5v4z"/><path class="S" d="M16 7v7M32 7v7"/><path class="G" d="M24 22.2l2.4 4.9 5.4.8-3.9 3.8.9 5.4-4.8-2.6-4.8 2.6.9-5.4-3.9-3.8 5.4-.8z"/>'),
carnet:dI('<path class="G" d="M14 14h20l7.5 8.5L24 41 6.5 22.5z"/><path class="S" d="M6.5 22.5h35M19.5 14 16 22.5 24 41l8-18.5L28.5 14" style="stroke-width:2.4"/><path class="F" d="M41 4l1.3 3.2 3.2 1.3-3.2 1.3L41 13l-1.3-3.2-3.2-1.3 3.2-1.3z"/>'),
prog:dI('<path class="F" d="M14 4h8l5 13h-8zM34 4h-8l-5 13h8z"/><circle class="G" cx="24" cy="30" r="13"/><circle class="S" cx="24" cy="30" r="8.6" style="stroke-width:2.2"/>')};


const prepNow=prep&&!paused&&!(state.prep.log||{})[today]&&prepKind()!=="mock";
h(`<div class="hub">${head}
    ${eloBanner()}
    ${banner}
    ${prepNow?lostLine:`<div class="card stack sess-card sess-first">${lostLine} <!-- 24.11 : « Séance d'abord » (choix de l'enseignant) : le bouton en premier, le reste discret -->
      <button class="btn-primary btn-big sess-go" id="${mode==="classe"?"go":"freego"}">▶ ${paused?"Nouvelle séance":done?"Encore une séance":SEANCE_LABEL}</button>
      ${mode==="classe"?`<div class="sess-fmt"><span class="sess-fmt-t">${evalDone?`<b class="fmt-lab">Séance du jour faite ✓ (évaluation)</b><span class="small muted fmt-txt">Pour en refaire une : ${FORMATS[fmt].label}</span>`:`<b class="fmt-lab">${FORMATS[fmt].label}</b><span class="small muted fmt-txt">${Engine.fmtText(state,fmt)}${doneLab?" · séance faite ✓":""}</span>`}</span><button type="button" class="btn-sec small" id="other" aria-label="Changer de format">🔁<span class="chg-t"> Changer</span></button></div>
        <div class="now-line">${nowLine}</div>`:""}
      <div class="sess-modes"><div class="seg sess-seg" role="tablist"><button type="button" data-m="classe" aria-pressed="${mode==="classe"}">🎒 En classe</button><button type="button" data-m="libre" aria-pressed="${mode==="libre"}">🧭 Libre</button></div><button type="button" class="btn-ghost small sess-info" id="sessinfo" aria-label="En classe ou Libre : explication" aria-expanded="false">ⓘ</button></div>
      <div class="small muted sess-sub sess-subs" hidden id="sessexp"><span class="${mode==="classe"?"on":""}">Suit le chapitre que tu travailles en classe, avec des révisions.</span><span class="${mode==="libre"?"on":""}">Tous les sujets de ton année, à ton rythme.</span></div>
    </div>`}
    ${below}${statsCard()}
    <div class="doors">
      ${door("prob",svgI(TI.prob),"La mine","",dots.prob?"!":"")}
      ${door("cur",svgI('<circle cx="10" cy="10" r="7.6"/><path d="M15.6 15.6L21.5 21.5" stroke-width="2.6"/><path d="M7.7 8.3a2.4 2.4 0 1 1 3.3 2.2c-.6.3-1 .8-1 1.4v.5" stroke-width="2.1"/><circle cx="10" cy="14.6" r="1.15" fill="currentColor" stroke="none"/>'),"Trésors cachés","","")}
      ${door("hist",svgI('<path d="M2 8.5c3 1.2 17 1.2 20 0"/><path d="M6.5 8.6 7.6 3.8c.3-1 1.2-1.3 2.1-.8l2.3 1.2 2.3-1.2c.9-.5 1.8-.2 2.1.8l1.1 4.8"/><circle cx="9" cy="12.3" r="1.9"/><circle cx="15" cy="12.3" r="1.9"/><path d="M10.9 12.3h2.2"/><path d="M6.3 12.5v2.2c0 4.3 2.6 7.3 5.7 7.3s5.7-3 5.7-7.3v-2.2"/><path d="M9.6 16.8c1.5.9 3.3.9 4.8 0"/>'),"Chercheurs d'or","","")}
      ${door("test",svgI(TI.test),"Jour J",prep?(left===0?"aujourd'hui !":left===1?"demain":"dans "+left+" j"):"",dots.test?"!":"")}
      ${door("carnet",svgI('<path d="M7 4h10l4 5-9 11L3 9z"/><path d="M3 9h18M10 4l2 16 2-16"/>'),"À polir","",nC||"")}
      ${door("prog",svgI(TI.prog),"Mon butin","",dots.prog?"!":"")}
    </div></div>`);

const backHome=()=>{homeTab="today";screenHome();};
app.querySelectorAll(".door").forEach((b)=>(b.onclick=()=>{
const d=b.dataset.door;
if(d==="cur")return withX(()=>openCur(backHome,"onglet"));
if(d==="hist")return withX(()=>openHist(backHome));
homeTab=d;screenHome();
}));
app.querySelectorAll(".sess-seg button").forEach((b)=>(b.onclick=()=>{state.homeMode=b.dataset.m;save();screenHome();}));
}
const byId=(x)=>document.getElementById(x),on=(x,f)=>{if(byId(x))byId(x).onclick=f;};
on("settings",screenSettings);
on("eloband",screenGrades);
on("gradesgo",screenGrades);
on("elohok",()=>{state.eloSeen=true;save();screenHome();});
on("elohmore",screenGrades);
on("go",startSession);
on("freego",startFree);

on("other",()=>{
const f=Engine.otherFormat(state);save();
const lab=app.querySelector(".fmt-lab"),txt=app.querySelector(".fmt-txt"),box=app.querySelector(".sess-fmt");
if(!lab||!box)return screenHome();
lab.textContent=FORMATS[f].label;if(txt)txt.textContent=Engine.fmtText(state,f);
box.classList.remove("fmt-swap");void box.offsetWidth;box.classList.add("fmt-swap");
});
if(homeTab==="today")bindNowCard();
on("resgo",resumeSession);
on("resno",()=>{delete state.resume;save();screenHome();});
on("bkgo",screenBackup);
on("bkno",()=>{UI.backupLater=day();uiSave();screenHome();});
bindIosStore();
on("sessinfo",()=>{const e=document.getElementById("sessexp"),b=document.getElementById("sessinfo");if(!e)return;e.hidden=!e.hidden;b.setAttribute("aria-expanded",String(!e.hidden));});
on("statsoui",()=>{statsSet(true);toast("Merci ! Tu peux changer d'avis dans les Réglages.");screenHome();});
on("statsnon",()=>{statsSet(false);toast("C'est noté : rien n'est envoyé. Modifiable dans les Réglages.");screenHome();});
on("statsplus",()=>screenPrivacy(screenHome));
on("statslater",()=>{UI.statsLater=day();uiSave();screenHome();});
on("recapok",()=>{state.recapSeen=weekKey();save();screenHome();});


if(!state.tourDone&&(!state.placedOn||state.placedOn<day()||(state.history||[]).some((x)=>Engine.practiced(x))))tourShow();
on("wp",()=>{session={plan:[wp],i:0,score:0,answered:0,start:Date.now(),elo0:state.elo.r,ids:new Set(),weekly:true};nextQuestion();});
app.querySelectorAll(".dig-row").forEach((b)=>(b.onclick=()=>startDig(b.dataset.code)));
on("curgo",()=>withX(()=>openCur(()=>{homeTab="prob";screenHome();},"onglet")));
if(typeof Histoire!=="undefined")Histoire.bind(app,(k)=>openHist(()=>{homeTab="prob";screenHome();},k));
on("comps",screenComps);
on("prep",screenPrep);on("prepedit",screenPrep);
if(typeof screenMock==="function")on("mock",screenMock);
if(typeof screenQcm==="function")on("qcm",screenQcm);
if(typeof evacomGo==="function"){on("evacom",()=>evacomGo(()=>screenEvacom()));on("evcbilan",()=>evacomGo(()=>screenEvacomResult()));}
on("prepgo",()=>startPrepTask(prepKind()));
on("preptask",()=>startPrepTask(prepKind()));
on("preptab",()=>{homeTab="test";screenHome();});
on("prepauto",()=>screenQcm());
if(typeof screenFull==="function")on("prepfull",()=>screenFull());
if(typeof screenFiche==="function"){on("prepfiche",()=>screenFiche({test:true}));app.querySelectorAll("[data-fiche]").forEach((b)=>(b.onclick=()=>screenFiche({chap:b.dataset.fiche})));}
app.querySelectorAll(".pday").forEach((b)=>(b.onclick=()=>{app.querySelectorAll(".pday").forEach((x)=>x.classList.toggle("sel",x===b));const i=document.getElementById("pdayinfo");if(i)i.innerHTML=b.dataset.info;}));
on("carnetgo",()=>startCarnet());
document.querySelectorAll("[data-cp]").forEach((b)=>{b.onclick=()=>startCarnet(null,+b.dataset.cp);b.onkeydown=(e)=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();b.click();}};});
updBanner("home");
}

(()=>{
let x0=null,y0=0;


app.addEventListener("touchstart",(e)=>{x0=!app.querySelector(".home-panel")||e.target.closest("input, select, textarea, .seg, details, svg")?null:e.touches[0].clientX;y0=e.touches[0].clientY;},{passive:true});
app.addEventListener("touchend",(e)=>{
if(x0===null)return;
const dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;x0=null;
if(Math.abs(dx)<60||Math.abs(dy)>Math.abs(dx)*0.7)return;
const ids=HOME_TABS.map((t)=>t[0]),k=ids.indexOf(homeTab)+(dx<0?1:-1);
if(k>=0&&k<ids.length){homeTab=ids[k];screenHome();}
},{passive:true});
})();

window.addEventListener("beforeunload",(e)=>{if(typeof session!=="undefined"&&session&&session.i<session.plan.length&&session.answered>0){e.preventDefault();e.returnValue="";}});


const UI=(()=>{let u={};try{u=JSON.parse(localStorage.getItem("m2m-ui")||"{}");}catch(e){}return Object.assign({fs:1,vib:true},u);})();
const uiSave=()=>{try{localStorage.setItem("m2m-ui",JSON.stringify(UI));}catch(e){}};



const A11Y_FS=[[1,"Normale"],[1.15,"Grande"],[1.3,"Très grande"]];
const a11yOf=(s)=>{
const a=Object.assign({fs:1,font:0,hc:0},s&&s.a11y),f=+a.fs||1;
return{fs:A11Y_FS.map((x)=>x[0]).reduce((b,v)=>(Math.abs(v-f)<Math.abs(b-f)?v:b),1),font:a.font?1:0,hc:a.hc?1:0};
};

if(state&&!state.a11y&&UI.fs&&UI.fs!==1){state.a11y=a11yOf({a11y:{fs:UI.fs}});save();}
const uiApply=()=>{
const a=a11yOf(state),r=document.documentElement;
r.style.removeProperty("font-size");document.body.style.removeProperty("font-size");
r.style.setProperty("--fs",a.fs);
if(a.font)r.dataset.font="lisible";else delete r.dataset.font;
if(a.hc)r.dataset.hc="1";else delete r.dataset.hc;
};
uiApply();






const ECRANS=[["auto","Automatique"],["tel","Téléphone"],["tab","Tablette"],["ordi","Ordinateur"]];
const ecranAuto=(w,coarse)=>(w<700?"tel":coarse?"tab":w>=1024?"ordi":"tel");
function ecranApply(){
const r=document.documentElement,w=window.innerWidth,hh=window.innerHeight;
const coarse=!!(window.matchMedia&&matchMedia("(pointer: coarse)").matches);
const e=ECRANS.some((x)=>x[0]===UI.ecran&&x[0]!=="auto")?UI.ecran:ecranAuto(w,coarse);
const two=(e==="ordi"&&w>=900)||(e==="tab"&&w>=1000&&w>hh);
const cls=["ecran-"+(e==="tab"?"tablette":e)].concat(two?["ecran-2col"]:[]);
for(const c of[...r.classList])if(c.startsWith("ecran-")&&!cls.includes(c))r.classList.remove(c);
for(const c of cls)r.classList.add(c);
}
ecranApply();
window.addEventListener("resize",ecranApply);




function ecranSplit(){
if(!document.documentElement.classList.contains("ecran-2col"))return;
const card=app.querySelector(":scope > .card.pop"),bar=app.querySelector(":scope > .qbar");
if(!card||!bar||!card.querySelector(":scope > .qtext")||!card.querySelector(":scope > .answer"))return;
const L=document.createElement("div"),R=document.createElement("div");
L.className="q-l";R.className="q-r";
for(const el of[...card.children])(el.matches(".qmeta, .qtext, .exact-note, .figwrap, .scratch")?L:R).appendChild(el);
R.insertBefore(bar,R.querySelector(":scope > #fb"));
card.classList.add("q-2col");card.append(L,R);

const long=()=>L.classList.toggle("q-long",L.scrollHeight>L.clientHeight+8);
long();if(window.ResizeObserver){const ro=new ResizeObserver(long);ro.observe(L);for(const el of L.children)ro.observe(el);}
}


function ecranBarApres(){
const bar=app.querySelector(".q-r > .qbar"),fb=app.querySelector(".q-r > #fb");
if(bar&&fb)fb.after(bar);
}

function ecranCols(){
if(!document.documentElement.classList.contains("ecran-2col"))return;
const kids=[...app.children],i=kids.findIndex((el)=>el.matches(".card, details")),end=kids.map((el)=>el.matches("button.btn-big")).lastIndexOf(true);
if(i<0||end<=i+1)return;
const box=document.createElement("div");box.className="e-cols";
app.insertBefore(box,kids[i]);kids.slice(i,end).forEach((el)=>box.appendChild(el));
}

const buzz=(ok)=>{if(UI.vib&&navigator.vibrate)try{navigator.vibrate(ok?35:[40,70,40]);}catch(e){}};

let installEvt=null;
window.addEventListener("beforeinstallprompt",(e)=>{e.preventDefault();installEvt=e;if(UI.installed){UI.installed=false;uiSave();}});
window.addEventListener("appinstalled",()=>{UI.installed=true;uiSave();storagePersist(true);});
const isStandalone=()=>(window.matchMedia&&matchMedia("(display-mode: standalone)").matches)||navigator.standalone===true;
const isIOS=()=>/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
const installHow=()=>isIOS()?"Dans Safari : touche <b>Partager</b> (le carré avec la flèche ⬆️), puis <b>« Sur l'écran d'accueil »</b>.":"Dans le menu du navigateur (<b>⋮</b> en haut à droite) : <b>« Installer l'application »</b> ou <b>« Ajouter à l'écran d'accueil »</b>.";




const androidAutre=()=>/android/i.test(navigator.userAgent)&&/OPR\/|Firefox|FxiOS|DuckDuckGo|Brave/.test(navigator.userAgent);
const INSTALL_CHROME="Pour une vraie icône d'app, ouvre ce site dans <b>Chrome</b>, puis menu <b>⋮</b> → <b>« Installer l'application »</b>. Ta progression ne suit pas d'un navigateur à l'autre : sauvegarde-la d'abord (Réglages → Sauvegarder ou transférer).";
function installCard(where){
if(isStandalone()||UI.installed)return"";
return`<div class="card flat stack install-card"><div class="ic-row"><span class="ic">📲</span><div><b>Mets l'app sur ton écran d'accueil</b><div class="small muted">Un toucher et ta question du jour est là, comme une vraie application. Rien à télécharger d'un store.</div></div></div>
    ${installEvt?'<button class="btn-primary" id="instgo">Installer</button>':`<p class="small">${installHow()}</p>`}${androidAutre()?`<p class="small install-chrome">${INSTALL_CHROME}</p>`:""}${where==="bilan"?'<button class="btn-ghost small" id="instno">Plus tard</button>':""}</div>`;
}
function bindInstall(after){
const g=document.getElementById("instgo"),n=document.getElementById("instno");
if(g)g.onclick=async()=>{const e=installEvt;installEvt=null;e.prompt();try{const c=await e.userChoice;if(c&&c.outcome==="accepted"){UI.installed=true;uiSave();}}catch(x){}after();};
if(n)n.onclick=()=>{UI.installLater=day();uiSave();const c=n.closest(".install-card");if(c)c.remove();};
}


function returnCard(){
if(iosRisk())return"";
const days=(state.history||[]).length;
const later=(d,n)=>!d||addDays(d,n)<=day();

if(days>=2&&!isStandalone()&&!UI.installed&&later(UI.installLater,7)&&later(UI.installShown,7)){UI.installShown=day();uiSave();return installCard("bilan");}
return"";
}


const sessDone=()=>Math.max(+UI.sessN||0,(state&&state.history||[]).filter((x)=>Engine.practiced(x)).length);




function storagePersist(inst){
const encore=inst&&UI.persisted!==1&&!UI.persistInst;
if(!encore&&(UI.persistAsked||sessDone()<1))return;
if(encore)UI.persistInst=day();
UI.persistAsked=UI.persistAsked||day();
const S=navigator.storage;
if(!S||typeof S.persist!=="function"||(/firefox/i.test(navigator.userAgent)&&!isIOS())){UI.persisted="na";uiSave();return;}
uiSave();
try{S.persist().then((g)=>(typeof S.persisted==="function"?S.persisted():g)).then((p)=>{UI.persisted=p?1:0;uiSave();},()=>{});}catch(e){}
}
if(isStandalone())setTimeout(()=>{try{storagePersist(true);}catch(e){}},6000);


const iosRisk=()=>isIOS()&&!isStandalone()&&!UI.installed;
function iosStoreCard(){
if(!state||!iosRisk()||sessDone()<2)return"";
const t=day(),recent=(d)=>d&&addDays(d,14)>t;
if(recent(UI.lastBackup)||recent(UI.iosLater)||(UI.iosShown!==t&&recent(UI.iosShown)))return"";
if(UI.iosShown!==t){UI.iosShown=t;uiSave();}
const dev=/ipad/i.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1)?"iPad":"iPhone";
return`<div class="card flat stack ios-store"><p class="small">📲 Sur ${dev}, installe l'app (Partager → Sur l'écran d'accueil) pour ne pas perdre ta progression, ou garde ton code de sauvegarde.</p>
    <p class="small" id="ioshow" hidden>${installHow()}</p>
    <div class="row"><button type="button" class="btn-sec small" id="iosinst">Comment installer</button><button type="button" class="btn-sec small" id="iosbk">Mon code de sauvegarde</button><button type="button" class="btn-ghost small" id="iosno">Plus tard</button></div></div>`;
}
function bindIosStore(){
const g=(x)=>document.getElementById(x);
if(g("iosinst"))g("iosinst").onclick=()=>{g("ioshow").hidden=false;g("iosinst").remove();};
if(g("iosbk"))g("iosbk").onclick=screenBackup;
if(g("iosno"))g("iosno").onclick=()=>{UI.iosLater=day();uiSave();const c=app.querySelector(".ios-store");if(c)c.remove();};
}
function screenSettings(){
const A=a11yOf(state);


const ecranOpt=window.innerWidth>=700||(UI.ecran&&UI.ecran!=="auto");
h(`${brand}${backTop()}<h2>Réglages</h2><div class="stack">
  <div class="card flat stack"><h3>Affichage</h3>
    <span class="small muted" id="fs-l">Taille du texte</span><div class="seg" id="fs" role="group" aria-labelledby="fs-l">${A11Y_FS.map(([v,l])=>`<button aria-pressed="${A.fs===v}" data-v="${v}">${l}</button>`).join("")}</div>
    <span class="small muted" id="font-l">Police</span><div class="seg" id="font" role="group" aria-labelledby="font-l"><button aria-pressed="${!A.font}" data-v="0">Habituelle</button><button aria-pressed="${!!A.font}" data-v="1">Plus lisible</button></div>
    <span class="small muted" id="th-l">Thème</span><div class="seg" id="themeset" role="group" aria-labelledby="th-l">${[["auto","Comme le téléphone"],["light","Clair"],["dark","Sombre"]].map(([v,l])=>`<button aria-pressed="${themeGet()===v}" data-v="${v}">${l}</button>`).join("")}</div>
    <span class="small muted" id="hc-l">Contraste</span><div class="seg" id="hc" role="group" aria-labelledby="hc-l"><button aria-pressed="${!A.hc}" data-v="0">Normal</button><button aria-pressed="${!!A.hc}" data-v="1">Renforcé</button></div>
    <span class="small muted" id="st-l">Statistiques anonymes pour améliorer l'app</span><div class="seg" id="statsset" role="group" aria-labelledby="st-l"><button aria-pressed="${statsOk()}" data-v="1">J'aide</button><button aria-pressed="${!statsOk()}" data-v="0">Ne rien envoyer</button></div>
    <span class="small muted">Vibrer à chaque réponse (téléphone)</span><div class="seg" id="vib"><button aria-pressed="${UI.vib}" data-v="1">Oui</button><button aria-pressed="${!UI.vib}" data-v="0">Non</button></div>${ecranOpt?`
    <span class="small muted" id="ecran-l">Mise en page (cet appareil)</span><div class="seg" id="ecran" role="group" aria-labelledby="ecran-l">${ECRANS.map(([v,l])=>`<button aria-pressed="${(UI.ecran||"auto")===v}" data-v="${v}">${l}</button>`).join("")}</div>`:""}</div>
  <div class="card flat stack"><h3>Mes questions</h3> <!-- 06.12 (décision de l'enseignant) : « Plus de défi », pour tous, éteint par défaut -->
    <span class="small muted" id="pd-l">Plus de défi</span><div class="seg" id="plusdefi" role="group" aria-labelledby="pd-l"><button aria-pressed="${!state.profile.plusDefi}" data-v="0">Non</button><button aria-pressed="${!!state.profile.plusDefi}" data-v="1">Oui</button></div>
    <p class="small muted" id="pd-x">Des questions un cran plus difficiles. Si ça coince, l'app redescend d'elle-même.</p></div>
  ${installCard("")}
  <button class="btn-sec" id="backup">💾 Sauvegarder ou transférer ma progression</button><button class="btn-sec" id="level">Changer de classe ou d'école</button><button class="btn-sec" id="tuto">🧭 Prendre en main (pavé, brouillon)</button><button class="btn-sec" id="present" onclick="location.hash='#decouvrir'">📣 Présenter l'app (élèves)</button><button class="btn-sec" onclick="location.hash='#parents'">👪 Présenter l'app (parents)</button><button class="btn-sec" id="privacy">🔒 Ce que l'app envoie</button><button class="btn-ghost small" id="legal">Mentions légales et confidentialité</button>
  ${isAuthor()?'<button class="btn-primary" id="stats">📊 Statistiques d\'usage (auteur)</button><button class="btn-sec" id="hasard">🎲 Explorer au hasard (auteur)</button>':""}
  <div class="card flat stack about"><h3>À propos</h3><p class="small">${APP_NAME} se dit <i>${APP_SPOKEN}</i> : une pépite… au carré ! <button type="button" class="btn-ghost small" id="logoq">🔍 Le secret du logo</button></p></div> <!-- 27.11 -->
  <div class="confirm" id="reset"><button class="btn-ghost" id="r1">Tout effacer</button></div>
  <button class="btn-primary" id="back">Retour</button></div>`);
document.getElementById("back").onclick=screenHome;document.getElementById("backtop").onclick=screenHome;
bindInstall(screenSettings);
const setA=(k,v)=>{state.a11y={...a11yOf(state),[k]:v};save();uiApply();screenSettings();const f=document.querySelector(`#${k} button[data-v="${v}"]`);if(f)f.focus();};
app.querySelectorAll("#fs button").forEach((b)=>(b.onclick=()=>setA("fs",+b.dataset.v)));
app.querySelectorAll("#font button").forEach((b)=>(b.onclick=()=>setA("font",+b.dataset.v)));
app.querySelectorAll("#hc button").forEach((b)=>(b.onclick=()=>setA("hc",+b.dataset.v)));
app.querySelectorAll("#ecran button").forEach((b)=>(b.onclick=()=>{UI.ecran=b.dataset.v;uiSave();ecranApply();screenSettings();const f=document.querySelector(`#ecran button[data-v="${b.dataset.v}"]`);if(f)f.focus();}));
app.querySelectorAll("#vib button").forEach((b)=>(b.onclick=()=>{UI.vib=b.dataset.v==="1";uiSave();if(UI.vib)buzz(true);screenSettings();}));
app.querySelectorAll("#themeset button").forEach((b)=>(b.onclick=()=>{themeSet(b.dataset.v);screenSettings();}));
app.querySelectorAll("#plusdefi button").forEach((b)=>(b.onclick=()=>{const p={...state.profile};if(b.dataset.v==="1")p.plusDefi=true;else delete p.plusDefi;state.profile=p;save();screenSettings();const f=document.querySelector(`#plusdefi button[data-v="${b.dataset.v}"]`);if(f)f.focus();}));
app.querySelectorAll("#statsset button").forEach((b)=>(b.onclick=()=>{statsSet(b.dataset.v==="1");screenSettings();}));
document.getElementById("privacy").onclick=()=>screenPrivacy(screenSettings);
document.getElementById("legal").onclick=()=>screenLegal(screenSettings);
if(document.getElementById("stats"))document.getElementById("stats").onclick=()=>screenStats(screenSettings);
if(document.getElementById("hasard"))document.getElementById("hasard").onclick=()=>withX(()=>screenRandom(screenSettings));
document.getElementById("logoq").onclick=()=>screenCurious(typeof Curieux!=="undefined"?Curieux.build("logo"):null,screenSettings,"reglages");
document.getElementById("backup").onclick=screenBackup;
document.getElementById("tuto").onclick=()=>screenTuto(screenSettings,"reglages");
document.getElementById("level").onclick=()=>{draft={...state.profile,keepSys:true};screenLevel();};
document.getElementById("r1").onclick=()=>{
document.getElementById("reset").innerHTML='<span class="small">Effacer ta progression (pépites, grades, minéraux, Mathélo) ?</span><button id="r2">Oui, effacer</button><button class="btn-ghost" id="r3">Non</button>';
document.getElementById("r2").onclick=()=>{Store.clear();try{localStorage.removeItem("m2m-device");localStorage.removeItem("m2m-ping");localStorage.removeItem(ERRLOG_KEY);}catch(e){}state=null;uiApply();screenWelcome();};
document.getElementById("r3").onclick=screenSettings;
};
}





const LSU=["Insuffisante","Fragile","Satisfaisante","Très bonne"];
const lsuK=(n)=>(n<3?0:n<4?1:n<5.5?2:3);
const noteCls=(n)=>(n===null?"none":isFR()?["low","frag","ok","good"][lsuK(n)]:n>=5?"good":n>=4?"ok":"low");


const sixHint=(n)=>(n===5&&!isFR()&&typeof SIX_TXT!=="undefined"?`<small class="rper muted">${SIX_TXT}</small>`:"");
const noteTxt=(n)=>(n===null?(isFR()?"pas encore":"pas testé"):isFR()?LSU[lsuK(n)]:String(n).replace(".",","));
const avgTxt=(a)=>(a===null?"":isFR()?" · maîtrise "+LSU[lsuK(a)].toLowerCase():" · moyenne "+String(Math.round(a*10)/ 10).replace(".",","));

const ctestNote=(ct)=>{if(ct.row&&ct.row.ref)return Referentiel.note(state,ct.row.ref);const r=ct.code&&typeof Referentiel!=="undefined"?Referentiel.find(state.profile,ct.code):null;return r?Referentiel.note(state,r):compNote((state.comps||{})[ct.cid]);};
const refOn=()=>typeof Referentiel!=="undefined"&&!!Referentiel.of(state.profile);







const ETAT={dec:"à découvrir",cours:"en cours",auto:"automatisme acquis",cons:"consolidé"},ETAT_K=["dec","cours","auto","cons"];

function jsRows(ids){
const seen=new Set(),L=typeof jjPer==="function"?jjPer(ids).flat():ids.flatMap((id)=>compsOf(id).map((c)=>({cid:c.cid,id,lv:c.i+1,label:c.label})));
return L.filter((r)=>!seen.has(r.cid)&&seen.add(r.cid));
}
const jsIds=(r)=>(r.pairs?[...new Set(r.pairs.map(([i])=>i))]:[r.id]).filter((id)=>state.notions[id]);
const nEtat=(s)=>(!s?"dec":Engine.mastered(s)?"cons":Engine.autoAcquis(s)?"auto":s.seen>0||(Array.isArray(s.att)&&s.att.length)?"cours":"dec");


function jsEtat(r,ids){
const I=ids||jsIds(r),K=I.map((id)=>ETAT_K.indexOf(nEtat(state.notions[id])));
if(!K.length)return"dec";
const lo=Math.min(...K),hi=Math.max(...K);
return lo>=2?ETAT_K[lo]:hi>=1?"cours":"dec";
}

function jsManque(r,ids){
const S=(ids||jsIds(r)).map((id)=>state.notions[id]).filter((s)=>s&&!Engine.mastered(s)&&nEtat(s)!=="dec");
if(!S.length)return"";
const g=S.map((s)=>Engine.masteryGap(s)).sort((a,b)=>b.ok-a.ok||b.days-a.days)[0];
if(g.ok)return(g.ok===1?"encore 1 réussite":"encore "+g.ok+" réussites")+" du premier coup";
if(g.days)return"réussis-le encore un autre jour (pour vérifier que c'est retenu)";
if(g.hi)return"encore 1 réussite au niveau 2";
if(!g.clean)return"encore 1 réussite pour effacer l'erreur récente";
return"encore 1 réussite";
}
const jsRef=(r)=>(r.cid.startsWith("ref:")&&typeof Referentiel!=="undefined"?Referentiel.find(state.profile,r.cid.slice(4)):null);
const jsNote=(r)=>{if(r.ref)return r.test?Referentiel.note(state,r.ref):null;const R=jsRef(r);return R?Referentiel.note(state,R):r.lv?compNote((state.comps||{})[r.cid]):null;};
const etatHtml=(k)=>`<span class="etat etat-${k}">${ETAT[k]}</span>`;



const chNu=(s)=>String(s).replace(/(^|· )\d+\.\s*/,"$1");
const chOlder=(c)=>/^(CO )?\d+e · |^(2nde|1re|Tle|Collège) · /.test(c.label);










const CO_DOM={NO:"Nombres et opérations",GM:"Grandeurs et mesures",FA:"Fonctions et algèbre",ES:"Espace",DO:"Données et probabilités"};
function chTheme(c,p,S){
p=p||state.profile;S=S===undefined?jsSpec(p):S;
const sc=S&&S.chs.find((x)=>x.label===c.label&&!x.rev),codes=sc?sc.rows.flatMap((r)=>r.codes||[]):[];
const co=p.system==="CH"&&p.track!=="mp"&&p.grade<=11,vote={};
for(const k of codes){
let t=null;
if(co){const m=/^\d+(NO|GM|FA|ES|DO)\d/.exec(k);t=m?CO_DOM[m[1]]:null;}
else{const r=typeof Referentiel!=="undefined"?Referentiel.find(p,k):null;t=r&&r.theme?String(r.theme):null;}
if(t&&p.system==="CH"&&/^(Algèbre|Fonctions)$/.test(t))t="Algèbre et fonctions";
if(t)vote[t]=(vote[t]||0)+(t==="Automatismes"?0.001:1);
}
if(/^Automatismes/.test(c.label))return"Automatismes";
const best=Object.keys(vote).sort((a,b)=>vote[b]-vote[a])[0];


const EG=p.system==="FR"&&typeof FR_DOMAINS!=="undefined"?FR_DOMAINS.EG:null;
if(EG&&vote[EG]&&/Pythagore|Thalès/.test(c.label))return EG;
if(best&&best!=="Automatismes")return best;

const th={};(c.ids||[]).forEach((id)=>{const n=NOTIONS.find((x)=>x.id===id);if(n&&n.theme)th[n.theme]=(th[n.theme]||0)+1;});
const t0=Object.keys(th).sort((a,b)=>th[b]-th[a])[0],geo=t0==="es"||t0==="gm";
if(p.system==="CH"&&p.grade>=12)return geo?"Géométrie":"Nombres et raisonnement";
if(p.system==="FR")return p.grade>=10?(geo?"Géométrie":"Nombres et calculs"):typeof FR_DOMAINS!=="undefined"?FR_DOMAINS[{gm:"GM",es:"EG"}[t0]||"NC"]:"Nombres et calculs";
return(t0&&FREE_THEMES[t0])||CO_DOM.NO;
}


function chThemes(chs,p){
p=p||state.profile;
if(!chs.length||(p.system==="CH"&&p.track==="mp")||chs.length<8)return null;
const S=jsSpec(p),G=new Map();
for(const c of chs){const t=chTheme(c,p,S);if(!G.has(t))G.set(t,[]);G.get(t).push(c);}
if(G.size<2||G.size>=chs.length)return null;
const L=[...G.entries()].map(([name,l])=>({name,chs:l})),CO=Object.values(CO_DOM);
if(p.system==="CH"&&p.grade<=11)L.sort((a,b)=>(CO.indexOf(a.name)+1||99)-(CO.indexOf(b.name)+1||99));
return L;
}


function progChapters(){
const S=jsSpec();
if(S){

const act=Engine.nowActive(state)?new Set(state.now.ids):null,NC=nowChapters(),labs=new Set(S.chs.map((c)=>c.label));
const L=S.chs.filter((c)=>!c.rev).map((c)=>({label:c.label,ids:c.ids,rows:c.rows,older:false,spec:true}));
NC.filter((c)=>!chOlder(c)&&!labs.has(c.label)).forEach((c)=>L.push({label:c.label,ids:c.ids,rows:jsRows(c.ids),older:false}));
S.chs.filter((c)=>c.rev).forEach((c)=>L.push({label:c.label.split(" — ")[0],ids:[],rows:c.rows,older:true,rev:true,spec:true}));
return L.map((c)=>({...c,now:!!(act&&c.ids.some((id)=>act.has(id)))}));
}
const p=state.profile,act=Engine.nowActive(state)?new Set(state.now.ids):null;
const L=nowChapters().map((c)=>({label:c.label,ids:c.ids,older:chOlder(c)}));
const old=Engine.catalog(p).filter((c)=>!c.current&&state.notions[c.id]&&GEN[c.id]&&!isPrimId(c.id));
Engine.themeOrder(old,p).forEach((th)=>{const ids=old.filter((c)=>c.theme===th).sort((a,b)=>Engine.rank(p,a.id)-Engine.rank(p,b.id)).map((c)=>c.id);const lab=Engine.themeLabel(th,p);

if(ids.length&&!(p.system==="CH"&&p.grade>=12&&/^CO |Nombres et opérations|Fonctions et algèbre/.test(lab)))L.push({label:lab,ids,older:true});});
return L.map((c)=>({...c,rows:jsRows(c.ids),now:!!(act&&c.ids.some((id)=>act.has(id)))}));
}

function progCount(chs){
const by=new Map();
for(const c of chs)for(const r of c.rows){if(c.spec&&!r.test)continue;const I=c.spec?jsIds(r):jsIds(r).filter((id)=>c.ids.includes(id));by.set(r.cid,[...new Set([...(by.get(r.cid)||[]),...I])]);}
const E=[...by.entries()].map(([cid,I])=>jsEtat({cid},I));
return{n:E.length,cons:E.filter((e)=>e==="cons").length,auto:E.filter((e)=>e==="auto").length,dec:E.filter((e)=>e==="dec").length};
}
const progBar=(t)=>`<span class="pg-bar" aria-hidden="true"><i class="pg-cons" style="width:${t.n?Math.round((100*t.cons)/ t.n):0}%"></i><i class="pg-auto" style="width:${t.n?Math.round((100*t.auto)/ t.n):0}%"></i></span>`;
const progSum=(t)=>(t.dec===t.n?ETAT.dec:`${t.cons} / ${t.n} consolidé${t.cons>1?"s":""}`);

function progCard(){
if(!state.notions||!Object.keys(state.notions).length)return"";
const chs=progChapters(),year=chs.filter((c)=>!c.older),t=progCount(year),cur=chs.find((c)=>c.now&&!c.older),tc=cur&&progCount([cur]);
return`<div class="card stack prog-card"><div class="spread"><div class="eyebrow">📈 Ma progression</div><b>${t.cons} / ${t.n}</b></div>
  <p class="small muted">« Je sais… » consolidés cette année${t.auto?` · ${t.auto} en automatisme acquis`:""}</p>${progBar(t)}
  ${cur?`<p class="small">En ce moment : <b>${esc(chNu(cur.label))}</b> · ${progSum(tc)}</p>`:""}
  <button class="btn-primary" id="comps">Voir ma progression</button></div>`;
}

const refLine=(r)=>{
const fr=isFR(),n0=Referentiel.hasQuestions(r)?Referentiel.note(state,r):null;
const lab=`<span title="${r.code}"><span class="rl">${esc(r.label)}</span> <small class="js-code">${r.code}</small>${sixHint(n0)}</span>`;
if(!Referentiel.hasQuestions(r)||!Referentiel.plan(state.profile,r).length)return`<div class="comp rcomp">${lab}<span class="comp-r"><span class="tag">${fr?"travaillé en classe":"travaillée en classe"}</span></span></div>`;
return`<div class="comp rcomp">${lab}<span class="comp-r"><button type="button" class="ctest rtest" data-code="${r.code}" title="3 questions">Me tester</button>${n0!==null?`<span class="note ${noteCls(n0)}">${noteTxt(n0)}</span>`:""}</span></div>`;
};
function screenProgress(openLabel){
if(!Chap.ok(null))return Chap.need(null,()=>screenProgress(openLabel));
const p=state.profile,ref=refOn(),fr=isFR(),chs=progChapters(),year=chs.filter((c)=>!c.older),olds=chs.filter((c)=>c.older);
const tY=progCount(year),refRows=ref&&!!jjRefRows([]),THM=jsSpec()?chThemes(year,p):null;

if(openLabel===undefined&&!chs.some((c)=>c.now)){const w=year.find((c)=>c.ids.some((id)=>state.notions[id]&&state.notions[id].seen>0))||year[0];if(w)openLabel=w.label;}
const ROWS=[];

const vzBtn=(I)=>{const id=(I||[]).find((x)=>visuOf(x));return id?`<button type="button" class="ctest vz-open vz-js" data-vid="${id}" aria-label="Voir la visualisation" title="Visualisation">🎬</button>`:"";};
const row=(r,c)=>{
if(c.spec){
const cod=r.codes.map((x)=>`<small class="js-code" title="${x}">${x}</small>`).join(" ");
if(!r.test)return`<div class="js-row js-off-row"><div class="js-l"><span class="jl">${esc(r.label)}</span> ${cod}</div><div class="js-r"><span class="tag">${r.st==="c"?"en classe":"bientôt"}</span></div></div>`;
const I=jsIds(r),k=jsEtat(r,I),n=jsNote(r),m=k==="cours"||k==="auto"?jsManque(r,I):"";
ROWS.push([r,c.label]);
return`<div class="js-row"><div class="js-l"><span class="jl">${esc(r.label)}</span> ${cod}</div>
      <div class="js-r">${etatHtml(k)}${n!==null?`<span class="note ${noteCls(n)}" title="${fr?"Niveau de maîtrise":"Note"}">${noteTxt(n)}</span>`:""}</div>
      ${m?`<div class="small muted js-m">${m}</div>`:""}
      <div class="js-t"><button type="button" class="ctest jstest" data-k="${ROWS.length-1}" data-id="${r.id}" title="3 questions">Me tester</button>${vzBtn(I)}</div></div>`;
}
const I=jsIds(r).filter((id)=>c.ids.includes(id)),k=jsEtat(r,I),n=jsNote(r),R=jsRef(r),m=k==="cours"||k==="auto"?jsManque(r,I):"";
ROWS.push([r,c.label]);
return`<div class="js-row"><div class="js-l"><span class="jl">${jjLabel(r)}</span>${R?` <small class="js-code" title="${R.code}">${R.code}</small>`:""}</div>
      <div class="js-r">${etatHtml(k)}${n!==null?`<span class="note ${noteCls(n)}" title="${fr?"Niveau de maîtrise":"Note"}">${noteTxt(n)}</span>`:""}</div>
      ${m?`<div class="small muted js-m">${m}</div>`:""}
      <div class="js-t"><button type="button" class="ctest jstest" data-k="${ROWS.length-1}" data-id="${r.id}" title="3 questions">Me tester</button>${vzBtn(I)}</div></div>`;
};
const offRefs=(c)=>{if(!ref||refRows||c.spec)return"";const ids=new Set(c.ids),L=Referentiel.list(p).filter((r)=>Referentiel.plan(p,r).some(([id])=>ids.has(id)));
return L.length?`<details class="js-off"><summary class="small">Compétences officielles du chapitre (${L.length})</summary>${L.map(refLine).join("")}</details>`:"";};
const chOpen=(c)=>c.label===openLabel||(openLabel===undefined&&c.now);
const chap=(c,i,seul)=>{const t=progCount([c]);
return`<details class="card flat pg-ch${seul?" pg-seul":""}"${seul||chOpen(c)?" open":""} data-i="${i}"><summary><span class="pg-h"><b>${esc(chNu(c.label))}</b>${c.now?'<span class="small pg-now">en ce moment</span>':""}</span><span class="pg-s">${progBar(t)}<span class="small muted">${progSum(t)}</span></span></summary>
      <div class="pg-in"><div class="eyebrow js-head">Je sais…</div>${c.rows.length?c.rows.map((r)=>row(r,c)).join(""):'<p class="small muted">Rien à tester ici : ce chapitre se travaille en classe.</p>'}${offRefs(c)}
      ${c.older||(c.spec&&!c.rows.some((r)=>r.test))||!c.ids.length?"":`<button type="button" class="btn-sec pg-prep" data-i="${i}">📅 Préparer mon évaluation</button>`}</div></details>`;};

const used=new Set(year.flatMap((c)=>c.rows.map((r)=>r.cid)));
const others=jsSpec()?[]:ref&&refRows?Referentiel.list(p).filter((r)=>!used.has("ref:"+r.code)):ref?Referentiel.list(p).filter((r)=>!Referentiel.plan(p,r).some(([id])=>year.some((c)=>c.ids.includes(id)))):[];
const legend=ETAT_K.map(etatHtml).join(" ");
Badges.check(state);state.badgesNew=[];save();
h(`${brand}${backTop()}<h2>Ma <span class="mark">progression</span></h2>
  <div class="card flat stack pg-top"><div class="spread"><span>${(ref?Referentiel.yearLabel(p,Referentiel.year(p))+(Referentiel.track(p)?" · "+Referentiel.track(p):""):classTag(p))||"Cette année"}</span><b>${tY.cons} / ${tY.n} consolidés cette année</b></div>${progBar(tY)}
    <p class="small pg-legend">${legend}</p>
    <details class="pg-how"><summary class="small">Comment ça marche ?</summary><p class="small muted">Chaque chapitre de ton année, et pour chacun ce que tu sais faire (« Je sais… »). <b>Automatisme acquis</b> : réussi du premier coup au niveau 1, sur 2 jours. <b>Consolidé</b> : 3 réussites du premier coup, sur 2 jours au moins, dont une au niveau 2. ${fr?"En petit à droite, ton niveau de maîtrise (insuffisante, fragile, satisfaisante, très bonne), dès 3 réponses : il suit tes 8 dernières réponses.":"En petit à droite, ta note de 1 à 6, dès 3 réponses : elle suit tes 8 dernières réponses. "+SIX_TXT+"."}</p></details></div>
  ${THM?THM.map((T)=>{const t=progCount(T.chs),op=T.chs.some(chOpen),nw=T.chs.some((c)=>c.now);
return`<details class="card flat pg-th"${op?" open":""}><summary><span class="pg-h"><b>${esc(T.name)}</b>${nw?'<span class="small pg-now">en ce moment</span>':""}</span><span class="pg-s">${progBar(t)}<span class="small muted">${T.chs.length>1?T.chs.length+" chapitres · ":""}${progSum(t)}</span></span></summary>
      <div class="pg-thin">${T.chs.length===1?chap(T.chs[0],chs.indexOf(T.chs[0]),true):T.chs.map((c)=>chap(c,chs.indexOf(c))).join("")}</div></details>`;}).join(""):year.map((c)=>chap(c,chs.indexOf(c))).join("")}
  ${others.length?`<details class="card flat pg-others"><summary class="small"><b>${fr?"Autres attendus du programme":"Autres compétences du programme"}</b> (${others.length})</summary><p class="small muted">${fr?"Travaillés en classe (constructions, démonstrations, programmation…) ou hors des chapitres de l'app.":"Travaillées en classe (démonstrations, constructions, représentations…) ou hors des chapitres de l'app."}</p>${others.map(refLine).join("")}</details>`:""}
  ${olds.length?`<details class="olds pg-olds${olds[0].rev?" pg-rev":""}"${olds.some((c)=>c.now||c.label===openLabel)?" open":""}><summary>${olds[0].rev?`Révision : ce que tu as appris avant (${olds.reduce((a,c)=>a+c.rows.length,0)} « Je sais… »)<span class="small muted pg-rev-n">Pas compté dans ton année.</span>`:`Chapitres des années précédentes (${olds.length})`}</summary>${olds.map((c)=>chap(c,chs.indexOf(c))).join("")}</details>`:""}
  <button class="btn-primary btn-big" id="back">Retour</button>`);
ecranCols();
app.querySelectorAll(".jstest").forEach((b)=>(b.onclick=()=>jsTest(...ROWS[+b.dataset.k])));
app.querySelectorAll(".rtest").forEach((b)=>(b.onclick=()=>{const r=Referentiel.find(p,b.dataset.code),ps=Referentiel.plan(p,r);if(ps.length)jsTestPlan(ps,{label:r.label,code:r.code,cid:Referentiel.cids(r)[0],before:Referentiel.note(state,r),forms:r.forms||null});}));
app.querySelectorAll(".pg-prep").forEach((b)=>(b.onclick=()=>prepChapter(chs[+b.dataset.i])));
document.getElementById("back").onclick=screenHome;document.getElementById("backtop").onclick=screenHome;
}
const screenComps=screenProgress,screenCompsRef=screenProgress;

const ctxOk=(F,c)=>(typeof ctxIn==="function"?ctxIn(F,c):F.includes(c));


function jsTestPlan(ps,ct){
const order=ps.slice().sort(()=>Math.random()-0.5),pick=[0,1,2].map((k)=>order[k%order.length]).sort((u,v)=>(u[1]||1)-(v[1]||1));
session={plan:pick.map(([id,d])=>id+"|"+d),i:0,score:0,answered:0,start:Date.now(),elo0:state.elo.r,ids:new Set(),prep:true,ctest:ct};
nextQuestion();
}
function jsTest(r,back){
const ct={label:r.label,cid:r.cid,row:r,before:jsNote(r),etat0:jsEtat(r),back},R=jsRef(r);
if(r.pairs){const ps=R?Referentiel.plan(state.profile,R).filter(([id])=>r.pairs.some(([i])=>i===id)):[];return jsTestPlan(ps.length?ps:r.pairs,{...ct,code:R?R.code:null,forms:r.forms||null});}
if(r.ctx)return jsTestPlan([[r.id,1],[r.id,2],[r.id,3]],{...ct,forms:{[r.id]:r.ctx}});
const lab=(COMPS[r.id]||[])[r.lv-1],lvls=lab?COMPS[r.id].map((x,j)=>(x===lab?j+1:0)).filter(Boolean):[r.lv||1];
jsTestPlan(lvls.map((d)=>[r.id,d]),ct);
}


function prepChapter(c){
const same=Engine.prepActive(state)&&c.ids.every((id)=>state.prep.ids.includes(id))&&state.prep.ids.every((id)=>c.ids.includes(id));
if(same){homeTab="test";return screenHome();}
screenPrep(c.ids);
}




function minCard(){
if(typeof Mineraux==="undefined")return"";
return typeof MinVue!=="undefined"?MinVue.section(state):'<div id="minslot"></div>';
}
function minBind(){
if(typeof Mineraux==="undefined")return;
if(typeof MinVue!=="undefined"){const r=document.querySelector(".min-sec");if(r)MinVue.bind(r);return;}
if(typeof window.loadPack==="function")window.loadPack("x").then(()=>{const sl=document.getElementById("minslot");if(sl&&typeof MinVue!=="undefined"){sl.outerHTML=MinVue.section(state);MinVue.bind(document.querySelector(".min-sec"));}},()=>{});
}


function minAward(){
if(typeof Mineraux==="undefined"||!state||!session||session.minDone)return;
session.minDone=true;
if(session.weekly)Mineraux.onWeekly(state,weekKey());
const fresh=Mineraux.check(state);save();
session.minFresh=fresh.length;

const fac=()=>{try{Badges.check(state);const c=Mineraux.ctx(state);Mineraux.L.forEach((x)=>MinVue.facets(state,x,c));save();}catch(e){}};
if(typeof MinVue!=="undefined")fac();else if(typeof window.loadPack==="function")window.loadPack("x").then(fac,()=>{});
if(!fresh.length)return;
const go=()=>setTimeout(()=>MinVue.toast(fresh),900);
if(typeof MinVue!=="undefined")go();else if(typeof window.loadPack==="function")window.loadPack("x").then(go,()=>{});
}





function newBadgesCard(){if((state.badgesNew||[]).length){state.badgesNew=[];save();}return"";}
function newBadgesCardAvant(){
const ids=(state.badgesNew||[]).filter((id,i,a)=>a.indexOf(id)===i),L=Badges.list(state);
if(!ids.length)return"";
state.badgesNew=[];save();
const xs=ids.map((id)=>L.find((x)=>x.id===id)).filter(Boolean);
return`<div class="card pop stack bdg-new"><div class="eyebrow">${xs.length>1?"Nouveaux badges":"Nouveau badge"} !</div>
  ${xs.map((x)=>`<div class="bdg-row">${Badges.icon(x,true,64)}<div><b>${x.name}</b><div class="small muted">${x.crit}</div></div></div>`).join("")}</div>`;
}
function badgesSection(){
const got=state.badges||{},b=Badges.bc(state),L=Badges.list(state);
const fmt=(d)=>ddmm(d);

return`<details class="card flat stack bdg-sec bdg-fold"><summary class="spread"><h3>🏅 Mes badges</h3><b>${Object.keys(got).length} / ${L.length}</b></summary>
  ${Object.entries(BADGE_FAM).map(([f,label])=>`<div class="eyebrow">${label}</div><div class="bdg-grid">${L.filter((x)=>x.fam===f).map((x)=>{
const on=!!got[x.id],p=x.prog(state,b);
const info=on?"Gagné le "+fmt(got[x.id])+". "+x.crit:x.crit+(p[1]>1?` Où tu en es : ${p[0]} / ${p[1]}.`:"");
return`<button type="button" class="bdg${on?"":" off"}" data-info="${esc(x.name+" · "+info)}">${Badges.icon(x,on,48)}<span class="bdg-n">${x.name}</span><span class="small muted">${on?fmt(got[x.id]):p[1]>1?p[0]+" / "+p[1]:"à gagner"}</span></button>`;
}).join("")}</div>`).join("")}
  <p class="small muted bdg-info" aria-live="polite">Touche un badge pour savoir comment le gagner.</p></details>`;
}
function bindBadges(root){
const info=root.querySelector(".bdg-info");
root.querySelectorAll(".bdg[data-info]").forEach((x)=>(x.onclick=()=>{info.textContent=x.dataset.info;root.querySelectorAll(".bdg").forEach((y)=>y.setAttribute("aria-pressed",y===x));}));
}




function upgradeLesson(d){
const id=d.dataset.id,box=d.querySelector(":scope > .stack");
if(!box||box.querySelector(".lc-open")||!lessonPlus(id))return;
const ctx=box.querySelector(".rappel-ctx");
box.innerHTML=(ctx?ctx.outerHTML:"")+lessonBody(id,true);typeset(box);bindLessonFeedback(box);bindComment(box,"lecon-"+id);bindVisuOpen(box);
}
window.addEventListener("m2m-pack",()=>document.querySelectorAll("details.lesson[data-id][open]").forEach(upgradeLesson));
function bindLessonOpen(root){
root.querySelectorAll("details.lesson[data-id]").forEach((d)=>d.addEventListener("toggle",()=>{if(d.open&&state){Badges.onLesson(state,d.dataset.id);Badges.check(state);save();}if(d.open)upgradeLesson(d);if(d.open)startInlineAct(d);}));
bindVisuOpen(root);
}





const visuOf=(id)=>{try{return typeof VISU!=="undefined"?VISU.lesson[id]||null:null;}catch(e){return null;}};
function visuSeen(k){if(!state||!k)return;const v=(state.visus=state.visus&&typeof state.visus==="object"?state.visus:{});if(v[k]!==day()){v[k]=day();save();}}
function visuHtml(v,o){
const k0=Array.isArray(v)?v[0]:v;
return`${o.page?brand:""}<div class="eyebrow">${o.eyebrow||"🎬 Visualisation"}</div><div class="card stack vz-screen lesson-card"><h2 class="vz-titre">${VISU.TITRES[k0]||""}</h2><div class="act-step vz-step"><div class="stack vz-box"></div></div></div>
  ${o.go?`<button type="button" class="btn-primary btn-big vz-go">${o.go}</button>`:`<button type="button" class="btn-sec vz-close">Fermer</button>`}`;
}
function visuMount(root,v){
const box=root.querySelector(".vz-box"),t=root.querySelector(".vz-titre");
VISU.mount(box,v);visuSeen(Array.isArray(v)?v[0]:v);

if(isFR()){try{frDom(root);}catch(e){}if(root!==app&&typeof MutationObserver!=="undefined")new MutationObserver((ms)=>{for(const m of ms)try{frDom(m.target);}catch(e){}}).observe(root,{childList:true,subtree:true});}

box.addEventListener("click",(e)=>{const b=e.target.closest&&e.target.closest(".vz-quel button");if(b&&b.dataset.v){if(t)t.textContent=VISU.TITRES[b.dataset.v]||"";visuSeen(b.dataset.v);}});
}

function visuFull(v,o={}){
if(!v||typeof VISU==="undefined")return;
if(o.page){h(visuHtml(v,o));visuMount(app,v);app.querySelector(".vz-go").onclick=o.onGo;window.scrollTo(0,0);return;}
document.querySelectorAll(".vz-full").forEach((x)=>x.remove());
const prev=document.activeElement,bg=document.createElement("div");
bg.className="vz-full";bg.setAttribute("role","dialog");bg.setAttribute("aria-modal","true");bg.setAttribute("aria-label","Visualisation");
bg.innerHTML=`<div class="vz-full-in stack">${visuHtml(v,o)}</div>`;
document.body.appendChild(bg);document.documentElement.classList.add("vz-on");
visuMount(bg,v);
const close=()=>{bg.remove();document.documentElement.classList.remove("vz-on");document.removeEventListener("keydown",esc_);if(prev&&prev.focus)prev.focus();};
const esc_=(e)=>{if(e.key==="Escape")close();};
document.addEventListener("keydown",esc_);
bg.querySelector(".vz-close").onclick=close;bg.querySelector(".vz-close").focus({preventScroll:true});
}
function bindVisuOpen(root){(root||app).querySelectorAll(".vz-open[data-vid]").forEach((b)=>{if(!b.dataset.on){b.dataset.on=1;b.onclick=()=>visuFull(visuOf(b.dataset.vid),{eyebrow:"🎬 Visualisation · "+esc(nLabel(b.dataset.vid))});}});}





const lessonPlus=(id)=>{try{return!!lessonOf(id)&&(activeOf(id)||!!visuOf(id));}catch(e){return false;}};
const lcLink=(id,t,cls)=>{try{return lessonOf(id)?`<button type="button" class="${cls||"btn-ghost small"} lc-open" data-lid="${id}">${t||"📖 Revoir la leçon complète"}</button>`:"";}catch(e){return"";}};
function lessonFull(id){
const L=lessonOf(id);
if(!L)return;
document.querySelectorAll(".vz-full").forEach((x)=>x.remove());
const prev=document.activeElement,bg=document.createElement("div"),v=visuOf(id);
const back=document.getElementById("check")?"← Retour à ma question":"← Retour";
bg.className="vz-full lc-full";bg.setAttribute("role","dialog");bg.setAttribute("aria-modal","true");bg.setAttribute("aria-label","Leçon");
bg.innerHTML=`<div class="vz-full-in stack"><button type="button" class="btn-ghost small lc-close lc-top">${back}</button><div class="eyebrow">📖 Leçon · ${esc(nLabel(id))}</div><div class="card stack lesson-card"><h2>${L.titre||""}</h2>${v?lessonBody(id).replace("</p>",'</p><div class="stack vz-box"></div>'):lessonBody(id)}</div><button type="button" class="btn-primary lc-close">${back}</button></div>`;
document.body.appendChild(bg);document.documentElement.classList.add("vz-on");
if(v){try{VISU.mount(bg.querySelector(".vz-box"),v);visuSeen(Array.isArray(v)?v[0]:v);}catch(e){}}
if(isFR()){try{frDom(bg);}catch(e){}if(typeof MutationObserver!=="undefined")new MutationObserver((ms)=>{for(const m of ms)try{frDom(m.target);}catch(e){}}).observe(bg,{childList:true,subtree:true});}
typeset(bg);startInlineAct(bg);bindLessonFeedback(bg);bindComment(bg,"lecon-"+id);
if(state){Badges.onLesson(state,id);save();}
const close=()=>{bg.remove();document.documentElement.classList.remove("vz-on");document.removeEventListener("keydown",esc_);if(prev&&prev.focus)prev.focus({preventScroll:true});};
const esc_=(e)=>{if(e.key==="Escape")close();};
document.addEventListener("keydown",esc_);
bg.querySelectorAll(".lc-close").forEach((x)=>(x.onclick=close));bg.querySelector(".lc-close").focus({preventScroll:true});
}
document.addEventListener("click",(e)=>{const b=e.target&&e.target.closest&&e.target.closest(".lc-open[data-lid]");if(b){e.preventDefault();e.stopPropagation();lessonFull(b.dataset.lid);}});


function startInlineAct(root){
root.querySelectorAll(".act-inline[data-act]").forEach((el)=>{
if(el.dataset.on)return;
const A=actOf(el.dataset.act);if(!A)return;
el.dataset.on=1;
const X=actPrep(A),goal=el.querySelector(".act-goal"),fb=el.querySelector(".act-fb"),h=el.querySelector(".act-h");
if(h)h.innerHTML='<span class="act-n">'+(X.mode==="manip"?"🖐️":"✍️")+"</span> "+X.titre;
const setG=(t)=>{if(t.includes("\\(")){goal.innerHTML=t;typeset(goal);}else goal.textContent=t;};
setG(X.lab(0)+" · "+X.defis[0]);
if(fb&&goal&&goal.previousElementSibling!==fb)goal.before(fb);
X.play(el.querySelector(".act-box"),(k,msg)=>{
fb.innerHTML=`<div class="fb ok">✓ ${msg}</div>`;
if(k+1<X.defis.length)setG(X.lab(k+1)+" · "+X.defis[k+1]);else goal.textContent=X.fin;
});
});
}







const statsCard=()=>{
if(statsAsked()||!(state&&(state.firstDone||(state.history||[]).length>=2)))return"";
const t=day(),seen=UI.statsSeen||[];


if(UI.statsLater&&addDays(UI.statsLater,7)>t)return"";
if(!seen.includes(t)){if(seen.length>=2)return"";UI.statsSeen=[...seen,t];uiSave();}
return`<div class="card flat stats-line" id="statscard"><span class="small">📊 Envoyer des statistiques <b>anonymes</b> pour améliorer l'app ?</span>
  <span class="row stats-btns"><button class="btn-primary small" id="statsoui">Oui</button><button class="btn-sec small" id="statsnon">Non</button><button class="btn-ghost small" id="statslater">Plus tard</button><button class="btn-ghost small" id="statsplus" aria-label="Le détail de ce qui est envoyé">?</button></span></div>`;
};



const exClasse=()=>(state&&state.profile&&state.profile.system==="FR"?"4e":"10e");
function screenPrivacy(back){
h(`${brand}<h2>Ce que l'app <span class="mark">envoie</span></h2>
  <p class="muted">Pas de compte, pas de nom, pas d'adresse e-mail. Ta progression reste sur ton appareil.</p>
  <div class="card flat"><b>Ton choix :</b> ${statsAsked()?(statsOk()?"tu aides à améliorer l'app (statistiques anonymes envoyées).":"rien n'est envoyé (sauf les commentaires 💬 que tu écris toi-même)."):"pas encore choisi : rien n'est envoyé tant que tu n'as pas dit oui."} Modifiable dans les Réglages.</div>
  <div class="card flat stack"><b>Ce qui reste sur ton appareil</b>
  <ul class="plain"><li>Ta progression : tes pépites et ton grade, tes « Je sais… » et ${isFR()?"tes niveaux de maîtrise":"tes notes"}, tes minéraux, ton Mathélo, l'historique de tes réponses.</li>
  <li>Un journal des 3 dernières erreurs techniques de l'app (message court, endroit dans le code, version, jour ; rien sur toi) : il ne part avec les statistiques que si tu as dit oui.</li>
  <li>Rien de tout cela n'est envoyé (sauf ce qui est décrit ci-dessous, question par question, sans rien qui te désigne). Le code de sauvegarde, lui aussi, n'est envoyé nulle part : c'est toi qui le gardes.</li></ul></div>
  <div class="card flat stack"><b>Ce qui est envoyé, de façon anonyme</b>
  <span class="small muted">Vers un tableau tenu par l'auteur de l'app (Google Sheets), pour l'améliorer pendant la phase de test :</span>
  <ul class="plain"><li><b>Un signal d'ouverture</b> (au plus une fois par jour) et <b>un signal de fin de séance</b>, avec la date et un identifiant tiré au hasard, propre à cet appareil. Il sert seulement à compter combien de personnes testent l'app.</li>
  <li><b>Le début et la fin de chaque séance</b>, avec ta classe et le format ; à la fin, le nombre de questions, le score et la durée en minutes. Ça sert à savoir si les séances sont trop longues ou trop difficiles.</li>
  <li><b>Pour chaque question et chaque rappel de cours</b> : le code de la question, si tu as trouvé (du premier coup ou non), si tu as quitté avant de répondre, le temps passé, l'aide utilisée (pas à pas, correction) et ta première réponse fausse (un nombre ou un calcul ; si tu as écrit des mots, seulement « [texte] »), avec le même identifiant. Ça sert à repérer les questions mal posées, trop dures, ou que l'app corrige mal.</li>
  <li><b>Tes avis</b> 👍 / 👎, « trop facile » et « pas compris », avec le code de la question ou du rappel et le même identifiant.</li>
  <li><b>Tes commentaires</b>, si tu en écris, avec ta classe (par exemple « ${exClasse()} ») et le même identifiant. N'y écris pas ton nom.</li>
  <li><b>Tes grades de l'année</b>, quand tu en atteins un : le nom du grade et le même identifiant, pour te donner ton numéro de « collector ».</li>
  <li><b>Ton chapitre du moment</b>, si tu en choisis un : les notions, ta classe et le mois, sans identifiant. Ça sert à proposer les notions dans l'ordre où elles se font vraiment en classe.</li>
  <li><b>Les erreurs techniques</b> de l'app, si elle plante : le message d'erreur, l'endroit dans le code, la version de l'app, l'écran ou le code de la question, ta classe et le même identifiant (au plus 5 par jour). Ça sert à réparer les bugs qu'on ne voit pas.</li></ul></div>
  <p class="small muted">Identifiant tiré au hasard pour cet appareil : <code>${esc(deviceId()||"—")}</code></p>${isAuthor()?'<p class="small"><b>Appareil de l\'auteur</b> : rien n\'est envoyé depuis cet appareil, sauf les commentaires 💬 (marqués « auteur »).</p>':""}
  <div class="card flat stack"><b>À savoir</b>
  <ul class="plain"><li>L'identifiant ne permet pas de savoir qui tu es : il n'est lié à aucun nom ni compte.</li>
  <li>Comme pour tout site, GitHub, qui héberge l'app, voit passer la connexion (adresse IP, type de navigateur) ; Google aussi, à chaque envoi vers le tableau. L'auteur de l'app n'a pas accès à ces adresses, et elles ne sont pas inscrites dans le tableau.</li>
  <li>Les polices et les formules mathématiques sont fournies par le site de l'app lui-même : aucun autre service n'est contacté.</li>
  <li>« Tout effacer » (dans les Réglages) supprime ta progression et l'identifiant de cet appareil. Ce qui a déjà été envoyé reste dans le tableau : pour le faire effacer, note d'abord ton identifiant (voir les mentions légales).</li></ul></div>
  <button class="btn-ghost small" id="legal">Mentions légales et confidentialité</button>
  <button class="btn-primary btn-big" id="back">Retour</button>`);
document.getElementById("back").onclick=back;
document.getElementById("legal").onclick=()=>screenLegal(()=>screenPrivacy(back));
}




const AC=(t)=>`<mark>[À COMPLÉTER par l'enseignant : ${t}]</mark>`;
function screenLegal(back){
let id="";
try{id=localStorage.getItem("m2m-device")||"";}catch(e){}
const sec=(titre,corps)=>`<div class="card flat stack"><h3>${titre}</h3>${corps}</div>`;
h(`${brand}<h2>Mentions légales <span class="mark">et confidentialité</span></h2>
  <div class="card flat stack"><b>Projet — à faire valider</b><span class="small muted">Ce texte est une première version. Les parties marquées « À COMPLÉTER » doivent encore être remplies et le tout vérifié avant une diffusion large.</span></div>
  <p class="muted">« ${APP_NAME} » (« ${APP_TAGLINE} ») est une application d'exercices de mathématiques, gratuite, sans compte et sans publicité. Cette page explique, pour les élèves et leurs parents, quelles données elle utilise, pourquoi, et comment exercer vos droits.</p>
  ${sec("1. Qui est responsable ?",`<ul class="plain"><li>Éditeur de l'app et responsable du traitement des données : ${AC("nom")}.</li>
  <li>Adresse : ${AC("adresse postale")}.</li>
  <li>Contact pour toute question ou demande sur les données : ${AC("adresse e-mail de contact")}.</li>
  <li>Cadre : ${AC("projet personnel ou projet lié à un établissement scolaire")}.</li></ul>`)}
  ${sec("2. À quoi servent les données ?",`<p>Uniquement à améliorer l'app pendant sa phase de test : compter combien de personnes l'utilisent, repérer les questions mal posées, trop difficiles ou mal corrigées, ajuster la durée des séances, réparer les erreurs techniques, proposer les notions dans l'ordre où elles se font en classe.</p>
  <p class="small muted">Pas de publicité, pas de revente, pas d'évaluation des élèves : les données ne servent pas à noter ni à juger qui que ce soit.</p>`)}
  ${sec("3. Quelles données ?",`<p><b>Jamais demandé :</b> nom, prénom, adresse e-mail, numéro de téléphone, école, compte. Il n'y a pas d'inscription.</p>
  <p><b>Gardé seulement sur l'appareil</b> (stockage local du navigateur) : la progression (pépites et grades, « Je sais… » et notes, minéraux, Mathélo, historique des réponses), les réglages d'affichage, et un identifiant tiré au hasard, propre à l'appareil.</p>
  <p><b>Envoyé vers un tableau tenu par l'éditeur</b> (Google Sheets), avec cet identifiant :</p>
  <ul class="plain"><li>l'ouverture de l'app (au plus une fois par jour), le début et la fin de chaque séance, avec la date, la classe (par exemple « ${exClasse()} »), le format, le nombre de questions, le score et la durée ;</li>
  <li>pour chaque question ou rappel de cours : son code, le résultat (trouvé ou non, du premier coup ou non, quitté), le temps passé, l'aide utilisée et la première réponse fausse (un nombre ou un calcul ; des mots sont remplacés par « [texte] ») ;</li>
  <li>les avis (👍 / 👎, « trop facile », « pas compris ») et les commentaires écrits librement (500 caractères au plus ; il est demandé de ne pas y écrire de nom) ;</li>
  <li>les grades de l'année atteints ;</li>
  <li>les erreurs techniques de l'app (message, endroit dans le code, version, écran), 5 par jour au plus.</li></ul>
  <p>Envoyé <b>sans identifiant</b> : le chapitre du moment choisi par l'élève (notions, classe, mois).</p>
  <p class="small muted">Le détail, écran par écran, est dans « Ce que l'app envoie ». Ces données ne permettent pas, à elles seules, de savoir qui est l'élève. Elles concernent toutefois un appareil précis : elles sont donc traitées comme des données personnelles.</p>`)}
  ${sec("4. Sur quelle base ?",`<p>Base légale du traitement : ${AC("par exemple intérêt légitime à améliorer un outil pédagogique, consentement, ou mission d'intérêt public si l'app est utilisée dans le cadre de l'école ; à déterminer avec l'établissement")}.</p>
  <p class="small muted">Lois applicables : loi fédérale suisse sur la protection des données (LPD) ; règlement européen (RGPD) pour les utilisateurs de l'Union européenne ; ${AC("loi cantonale, si l'app est utilisée par une école publique")}.</p>`)}
  ${sec("5. Combien de temps ?",`<ul class="plain"><li>Données envoyées : conservées ${AC("durée, par exemple jusqu'à la fin de la phase de test et au plus 12 mois")}, puis effacées ou rendues entièrement anonymes (totaux sans identifiant).</li>
  <li>Données sur l'appareil : jusqu'à ce que l'élève les efface (Réglages → « Tout effacer ») ou vide les données du site dans son navigateur.</li></ul>`)}
  ${sec("6. Qui reçoit les données ?",`<ul class="plain"><li>L'éditeur de l'app, seul à avoir accès au tableau.</li>
  <li><b>Google LLC</b> (États-Unis), qui fournit le tableau (Google Sheets) et le petit programme qui reçoit les envois (Google Apps Script) : il agit comme sous-traitant. Les données sont donc stockées <b>hors de Suisse et de l'Union européenne</b>. Garanties pour ce transfert : ${AC("par exemple certification Data Privacy Framework de Google, clauses contractuelles types")}.</li>
  <li><b>GitHub</b> (GitHub Inc., filiale de Microsoft, États-Unis) héberge l'app (GitHub Pages) : comme tout hébergeur, il reçoit l'adresse IP et le type de navigateur des visiteurs pour leur servir les pages, et peut les garder dans ses journaux techniques.</li>
  <li>Les polices de caractères et l'outil d'affichage des formules (MathJax) sont fournis par le site de l'app lui-même : aucun autre service n'est contacté.</li>
  <li>Aucune donnée n'est vendue ni transmise à des fins publicitaires.</li></ul>`)}
  ${sec("7. Vos droits",`<p>Vous pouvez demander à consulter les données envoyées depuis un appareil, à les faire corriger ou effacer, ou vous opposer à leur envoi.</p>
  <p><b>Comment :</b> écrire à ${AC("adresse e-mail de contact")} en indiquant l'identifiant de l'appareil. C'est le seul moyen de retrouver ses données, puisqu'elles ne sont liées à aucun nom. Les données envoyées sans identifiant (chapitre du moment) ne peuvent pas être retrouvées.</p>
  <p>Identifiant de cet appareil : ${id?`<code>${esc(id)}</code>`:"aucun pour l'instant (rien n'a encore été envoyé depuis cet appareil)"}</p>
  <p class="small muted">Notez cet identifiant <b>avant</b> d'utiliser « Tout effacer » : l'effacement supprime la progression et l'identifiant sur l'appareil, mais pas ce qui a déjà été envoyé. En cas de désaccord, vous pouvez vous adresser à ${AC("autorité de protection des données compétente, par exemple le Préposé fédéral à la protection des données et à la transparence (PFPDT)")}.</p>`)}
  ${sec("8. Élèves mineurs",`<p>L'app s'adresse à des élèves, en général mineurs. C'est pourquoi elle ne demande aucune donnée qui permette de les identifier, ne montre pas de publicité et ne contient pas de messagerie. Les parents peuvent exercer les droits décrits ci-dessus pour leur enfant.</p>
  <p class="small muted">${AC("préciser si un accord des parents ou de l'établissement est demandé avant l'utilisation en classe")}</p>`)}
  ${sec("9. Cookies et stockage local",`<p>L'app n'utilise <b>aucun cookie</b> ni traceur publicitaire. Elle utilise le stockage local du navigateur pour garder la progression, les réglages et l'identifiant de l'appareil, ainsi qu'un cache hors ligne (pour fonctionner sans connexion). Ces informations restent sur l'appareil, sauf les envois décrits au point 3.</p>`)}
  ${sec("10. Hébergement et licences",`<ul class="plain"><li>Hébergement : GitHub Pages, GitHub Inc., San Francisco, États-Unis.</li>
  <li>Composants libres inclus : MathJax (licence Apache 2.0) ; polices Atkinson Hyperlegible, Bricolage Grotesque et JetBrains Mono (licence SIL Open Font License 1.1). <a href="vendor/LICENCES.txt" target="_blank" rel="noopener">Textes des licences</a>.</li></ul>`)}
  <p class="small muted">Version du ${AC("date de validation")}.</p>
  <button class="btn-primary btn-big" id="back">Retour</button>`);
document.getElementById("back").onclick=back;
try{window.scrollTo(0,0);}catch(e){}
}


async function screenBackup(){
h(`${brand}<h2>Sauvegarder <span class="mark">ma progression</span></h2><p class="muted">Préparation du code…</p>`);
let code;
try{code=await Backup.encode(state);}catch(e){code=null;}
if(!code){h(`${brand}<div class="card flat"><p>Impossible de créer le code sur ce navigateur.</p></div><button class="btn-primary btn-big" id="back">Retour</button>`);document.getElementById("back").onclick=screenHome;return;}
const url=Backup.url(code),qr=url.length<=2000?QR.svg(url):"";
h(`${brand}<h2>Sauvegarder <span class="mark">ma progression</span></h2>
  <p class="muted">Ce code contient toute ta progression : pépites et grade, « Je sais… » et notes, minéraux, Mathélo. Rien n'est envoyé sur Internet. Garde-le pour changer de téléphone ou continuer sur un ordinateur.</p>
  ${qr?`<div class="card flat stack center"><b>Sur un autre appareil</b><span class="small muted">Scanne ce QR code avec l'appareil photo : l'app s'ouvre et propose de reprendre ta progression.</span><div class="qrwrap">${qr}</div></div>`:""}
  <div class="card flat stack"><b>Ou garde le code</b><span class="small muted">Envoie-le-toi (message, mail) ou colle-le dans tes notes. Le code d'aujourd'hui remplace les anciens.</span>
  <textarea class="code-box" readonly rows="4">${code}</textarea>
  <div class="row"><button class="btn-primary" id="copy">Copier le code</button>${navigator.share?'<button class="btn-sec" id="share">Envoyer…</button>':""}</div><span class="small muted" id="msg"></span></div>
  <div class="card flat stack"><b>Reprendre une progression</b><span class="small muted">Tu as un code d'un autre appareil ?</span><button class="btn-primary" id="restore">J'ai un code de sauvegarde</button></div>
  <button class="btn-primary btn-big" id="back">Retour</button>`);
const msg=document.getElementById("msg"),ta=app.querySelector(".code-box");

const marked=()=>{UI.lastBackup=day();uiSave();};
app.querySelector(".code-box").addEventListener("copy",marked);
document.getElementById("copy").onclick=async()=>{marked();
try{await navigator.clipboard.writeText(code);msg.textContent="Code copié.";}catch(e){ta.select();msg.textContent="Sélectionne le code et copie-le.";}
};
if(document.getElementById("share"))document.getElementById("share").onclick=()=>marked()||navigator.share({title:"Ma progression "+APP_NAME,text:"Mon code de sauvegarde "+APP_NAME+" (ouvre ce lien sur l'autre appareil) :",url}).catch(()=>{});
document.getElementById("restore").onclick=()=>screenRestore();
document.getElementById("back").onclick=screenHome;
}
function screenRestore(code){
h(`${brand}<h2>Reprendre <span class="mark">ma progression</span></h2>
  <p class="muted">Colle ici ton code de sauvegarde (ou le lien qui le contient).</p>
  <textarea class="code-box" id="code" rows="4" placeholder="1x…">${code?esc(code):""}</textarea>
  <div id="prev" class="stack"></div>
  <button class="btn-primary btn-big" id="check">Vérifier le code</button>
  <button class="btn-ghost" id="back">Annuler</button>`);
const back=()=>{history.replaceState(null,"",location.pathname);state&&state.placed?screenHome():screenWelcome();};
document.getElementById("back").onclick=back;
const check=async()=>{
const box=document.getElementById("prev");
let s;
try{s=await Backup.decode(document.getElementById("code").value);}catch(e){box.innerHTML='<div class="card flat"><b>Code illisible.</b><p class="small muted">Vérifie qu\'il est complet (copie-le en entier).</p></div>';return;}
const nb=Object.keys((s.mineraux&&s.mineraux.got)||{}).length,days=s.bc?s.bc.days:s.history.length;
box.innerHTML=`<div class="card flat stack"><b>Progression trouvée</b><span>${SYSTEMS[s.profile.system].label} · ${gradeName(s.profile)} ${s.yp&&s.yp.pts?` · ${NUG_IC} ${nbFmt(s.yp.pts)} pépite${s.yp.pts>1?"s":""}`:""} · Mathélo ${s.elo.r} · ${days} jour${days>1?"s":""} d'entraînement · ${nb} minéra${nb>1?"ux":"l"}</span>
    ${state&&state.placed?'<span class="small">Elle remplacera la progression de cet appareil.</span>':""}<button class="btn-primary" id="ok">Reprendre cette progression</button></div>`;
document.getElementById("check").style.display="none";
document.getElementById("ok").onclick=()=>{if(!s.a11y&&state&&state.a11y)s.a11y=state.a11y;state=s;save();uiApply();history.replaceState(null,"",location.pathname);toast("Progression reprise.");screenHome();};
};
document.getElementById("check").onclick=check;
if(code)check();
}
function restoreFromHash(){


const ck=/^#auteur-cle=([A-Za-z0-9_-]{6,80})$/.exec(location.hash);
if(ck){
try{localStorage.setItem("m2m-auteur","1");localStorage.setItem("m2m-cle",ck[1]);}catch(e){}
history.replaceState(null,"",location.pathname);
screenStats(()=>(state&&state.placed?screenHome():screenWelcome()));
return true;
}
const au=/^#auteur(-off)?$/.exec(location.hash);
if(au){
try{if(au[1])localStorage.removeItem("m2m-auteur");else localStorage.setItem("m2m-auteur","1");}catch(e){}
history.replaceState(null,"",location.pathname);
h(`${brand}<div class="card stack"><div class="eyebrow">${au[1]?"Appareil ordinaire":"Appareil de l'auteur"}</div>
      <h2>${au[1]?"Cet appareil compte de nouveau dans les statistiques":"Cet appareil n'est plus compté dans les statistiques"}</h2>
      <p class="muted">${au[1]?"Visites, séances, signaux et votes sont de nouveau envoyés, comme pour un élève.":"Plus de visites, séances, signaux muets ni votes envoyés depuis cet appareil. Tes commentaires 💬 arrivent toujours, marqués « auteur ». Pour annuler : …/#auteur-off."}</p>
      <button class="btn-primary btn-big" id="aok">Continuer</button></div>`);
document.getElementById("aok").onclick=()=>(state&&state.placed?screenHome():screenWelcome());
return true;
}
const m=/^#r=(.+)$/.exec(location.hash);
if(!m)return false;
screenRestore(m[1]);
return true;
}




function appareilStock(){
const p=UI.persisted,txt=p===1?"accordé":p===0?"refusé":p==="na"?"sans objet (navigateur)":"pas encore demandé";
return`<h3>Cet appareil</h3><p class="small">Stockage durable : <b id="st-pers">${txt}</b>${UI.persistAsked?` (demandé le ${ddmm(UI.persistAsked)}${UI.persistInst?`, redemandé à l'installation le ${ddmm(UI.persistInst)}`:""})`:""}</p>
    <p class="small">Réponse actuelle du navigateur : <b id="st-pnow">…</b></p><p class="small">App installée : <b>${isStandalone()?"oui":UI.installed?"oui (ouverte ici dans le navigateur)":"non"}</b>${isIOS()?" ; iPhone / iPad":""}</p>`;
}
function screenStats(back){
const cle=(()=>{try{return localStorage.getItem("m2m-cle")||"";}catch(e){return"";}})();
const get=(q)=>fetch(VOTE_ENDPOINT+"?"+q).then((r)=>r.json());
const tile=(n,l)=>`<div class="st-tile"><b>${n}</b><span class="small muted">${l}</span></div>`;
const fr=(d)=>ddmm(d);
h(`${brand}<div class="eyebrow">Appareil de l'auteur</div><h2>Statistiques d'usage</h2>
  <div class="card flat stack" id="st0">${appareilStock()}</div>
  <div class="card stack" id="st1"><p class="small muted">Chargement…</p></div>
  <div class="card stack" id="st2" ${cle?"":'style="display:none"'}></div><div class="card stack" id="st4" ${cle?"":'style="display:none"'}></div>
  ${cle?"":'<div class="card flat"><p class="small">Pour voir l\'activité par jour, ouvre une fois le lien <code>…/#auteur-cle=CLÉ</code> sur cet appareil (clé de lecture de l\'Apps Script).</p></div>'}
  <button class="btn-sec" id="streload">Actualiser</button><button class="btn-primary btn-big" id="stback">Retour</button>`);
const $=(x)=>document.getElementById(x);
$("stback").onclick=back;$("streload").onclick=()=>screenStats(back);
{const S=navigator.storage,put=(t)=>{if($("st-pnow"))$("st-pnow").textContent=t;};
if(S&&typeof S.persisted==="function")S.persisted().then((v)=>put(v?"persistant":"au mieux (peut être vidé)"),()=>put("inconnue"));else put("fonction absente");}
if(!VOTE_ENDPOINT){$("st1").innerHTML="<p>Pas de point de collecte configuré.</p>";return;}
get("testeurs=1").then((t)=>{
$("st1").innerHTML=`<h3>Testeurs</h3><div class="st-tiles">${tile(t.testeurs_total,"appareils en tout")}${tile(t.actifs_7_jours,"actifs sur 7 jours")}${tile(t.actifs_aujourdhui,"aujourd'hui")}${tile(t.seances_terminees,"séances terminées")}</div>`;
}).catch(()=>{$("st1").innerHTML='<p class="small">Statistiques indisponibles (réseau ?).</p>';});
if(!cle)return;
get("activite="+encodeURIComponent(cle)).then((a)=>{
if(a.erreur){$("st2").innerHTML=`<p class="small">Clé refusée : ${esc(a.erreur)}</p>`;return;}
const J=(a.jours||[]).slice(-14).reverse(),cl={};
(a.jours||[]).slice(-7).forEach((j)=>Object.entries(j.classes||{}).forEach(([k,n])=>(cl[k]=(cl[k]||0)+n)));
const pct=(x)=>(x==null?"–":Math.round(x*100)+" %"),mn=(x)=>(x==null?"–":String(Math.round(x*10)/ 10).replace(".",",")+" min");
$("st2").innerHTML=`<h3>Activité (14 derniers jours)</h3>
      <div class="st-tiles">${tile(a.retention?a.retention["2_jours_ou_plus"]:"–","revenus 2 jours ou plus")}${tile(a.retention?a.retention["5_jours_ou_plus"]:"–","revenus 5 jours ou plus")}${tile(a.trop_facile??"–","« trop facile »")}</div>
      <table class="st-table"><thead><tr><th>Jour</th><th>Appareils</th><th>Séances</th><th>Réussite</th><th>Durée</th></tr></thead><tbody>
      ${J.map((j)=>`<tr><td>${fr(j.jour)}</td><td>${j.appareils}</td><td>${j.seances_terminees}/${j.seances_commencees}</td><td>${pct(j.reussite_moy)}</td><td>${mn(j.minutes_moy)}</td></tr>`).join("")}</tbody></table>
      <p class="small muted">Séances : terminées / commencées. Classes sur 7 jours : ${Object.entries(cl).sort((x,y)=>y[1]-x[1]).map(([k,n])=>esc(k)+" "+n).join(", ")||"aucune"}.</p>`;
}).catch(()=>{$("st2").innerHTML='<p class="small">Activité indisponible.</p>';});

get("gradescomptes="+encodeURIComponent(cle)).then((g)=>{
if(!g||!Array.isArray(g.grades)){$("st4").innerHTML=`<h3>Grades atteints</h3><p class="small">Indisponible${g&&g.erreur?" : "+esc(g.erreur):" : redéploie l'Apps Script (tools/votes.gs)"}.</p>`;return;}
const L=g.grades.filter(([,n])=>n>0),max=Math.max(1,...L.map(([,n])=>n)),ic=Object.fromEntries(GRADES.map(([,i,name])=>[name,i]));
$("st4").innerHTML=`<h3>Grades atteints (appareils)</h3>${L.length?`<table class="st-table"><tbody>${L.map(([name,n])=>`<tr><td>${ic[name]||""} ${esc(name)}</td><td><span class="st-bar" style="width:${Math.round((n/ max)*100)}%"></span></td><td>${n}</td></tr>`).join("")}</tbody></table>`:'<p class="small muted">Aucun grade enregistré pour l\'instant.</p>'}
      <p class="small muted">Depuis le 25.11, grades de l'année (pépites, remises à zéro à la rentrée), et non plus le Mathélo. Comptés depuis la mise en place des numéros collector : un grade atteint avant est enregistré quand l'élève ouvre « Mes grades » ou passe un nouveau grade. Tes appareils ne sont pas comptés.</p>`;
}).catch(()=>{$("st4").innerHTML='<h3>Grades atteints</h3><p class="small">Indisponible (réseau ?).</p>';});

}


const nLabel=(id)=>nLabelP(typeof state!=="undefined"&&state&&state.profile,id);
function nowCard(){
if(!Engine.nowActive(state))return`<div class="stack now-in"><div class="eyebrow">📚 En ce moment en classe</div>
    <p class="small">Dis-moi ce que tu étudies en classe en ce moment : tes séances s'y concentreront.</p><button class="btn-primary btn-big" id="nowpick">Choisir mon chapitre</button></div>`;
const labels=nowLabel();
if(Engine.nowStale(state))return`<div class="stack now-in"><div class="eyebrow">📚 En ce moment en classe</div>
    <h3>Toujours sur ce chapitre ?</h3><p class="small muted">${labels}</p>
    <div class="row"><button class="btn-primary" id="nowyes">Oui, toujours</button><button class="btn-sec" id="nowpick">On est passés à autre chose</button></div></div>`;
return`<div class="stack now-in"><div class="spread"><div class="eyebrow">📚 En ce moment en classe</div><button class="btn-ghost small" id="nowpick">Changer</button></div>
    <h3>${labels}</h3><p class="small muted">Environ 2 questions sur 3 de tes séances portent dessus.</p></div>`;
}
function bindNowCard(){
const b=document.getElementById("nowpick"),y=document.getElementById("nowyes");
if(b)b.onclick=screenNow;
if(y)y.onclick=()=>{state.now.since=day();save();screenHome();};
}





function nowLabel(){
const ids=Engine.nowActive(state)?state.now.ids:[],C=nowChapters().filter((c)=>ids.some((id)=>c.ids.includes(id)));
if(!C.length)return ids.map(nLabel).join(" · ");
return C.map((c)=>c.label.replace(/^\d+\.\s*/,"")+(c.ids.filter((id)=>ids.includes(id)).length<nowPickIds(c).length?" (en partie)":"")).join(" · ");
}
function nowChapters(){
const p=state.profile,cur=Engine.catalog(p).filter((c)=>c.current&&state.notions[c.id]);
return Engine.themeOrder(cur,p).map((th)=>({th,label:Engine.themeLabel(th,p),ids:cur.filter((c)=>c.theme===th).sort((a,b)=>Engine.rank(p,a.id)-Engine.rank(p,b.id)).map((c)=>c.id)})).filter((c)=>c.ids.length);
}

function nowSample(ch){
const own=ch.ids.filter(nowOwn),L=own.length?own:ch.ids,id=L[Math.floor((L.length-1)/ 2)];
let q=null;try{q=Engine.make(state,id,2,7);}catch(e){}
if(!q||!q.q)return"";
return`<div class="now-sample"><div class="qtext">${q.q}</div>${q.fig?`<div class="figwrap">${q.fig}</div>`:""}</div>`;
}



const nowOwn=(id)=>{const n=NOTIONS.find((x)=>x.id===id),pl=n&&placeOf(n,state.profile);return!!(pl&&pl[0]===state.profile.grade);};






const rappelDe=(n)=>{const pf=state&&state.profile,pl=n&&pf&&placeOf(n,pf);if(!pl||pl[0]>=pf.grade||Engine.reprise(pf,n))return"";
const g=gradeName({system:pf.system,grade:pl[0]}).replace(/ \(.*\)$/,"");return`<span class="rappelde" title="notion d'une année précédente">Rappel${g?" de "+g:""}</span>`;};
const pasVu=(id)=>{if(!Engine.nowActive(state)||!nowOwn(id))return false;const c=nowChapters(),k=(x)=>c.findIndex((h)=>h.ids.includes(x)),i=k(id);return i>=0&&i>Math.max(...state.now.ids.map(k));};
function nowPickIds(ch){
const open=ch.ids.filter((id)=>!Engine.mastered(state.notions[id]));
const L=open.length?open:ch.ids,pick=new Set([...L.filter(nowOwn),...L.filter((id)=>!nowOwn(id))].slice(0,5));
return ch.ids.filter((id)=>pick.has(id));
}





function nowSampleId(id){
let q=null;try{q=Engine.make(state,id,2,7);}catch(e){}
if(!q||!q.q)try{q=Engine.make(state,id,1,7);}catch(e){}
return q&&q.q?`<div class="now-sample"><div class="qtext">${q.q}</div>${q.fig?`<div class="figwrap">${q.fig}</div>`:""}</div>`:"";
}
function screenNowRefine(ch,fromList){
if(!Chap.ok(null))return Chap.need(null,()=>screenNowRefine(ch,fromList));
const own=ch.ids.filter(nowOwn),older=ch.ids.filter((id)=>!nowOwn(id));
const act=Engine.nowActive(state)?state.now.ids.filter((id)=>ch.ids.includes(id)):[];
const sel=new Set(act.length&&act.length<ch.ids.length?act:[]);

const JS=jsRows(ch.ids),jsOf=(id)=>{const r=JS.find((x)=>jsIds(x).includes(id));return r?r.label:nLabel(id);};
const card=(id)=>{const smp=nowSampleId(id);return smp?`<button type="button" class="card now-card-pick now-sub${sel.has(id)?" on":""}" data-id="${id}" aria-pressed="${sel.has(id)}" aria-label="Je sais… ${esc(jsOf(id))}"><span class="small muted js-head">Je sais…</span><b class="now-js">${jsOf(id)}</b>${smp}</button>`:"";};


const A=[...own,...older].map(card).join(""),B="";
h(`${brand}<h2>Et en ce moment, <span class="mark">plutôt quoi</span>&nbsp;?</h2>
  <p class="muted">${esc(ch.label.replace(/^\d+\.\s*/,""))}</p>
  <button class="btn-primary btn-big" id="nowall">Tout le chapitre</button>
  <p class="small muted">Ou touche les « Je sais… » que tu travailles en classe (5 au plus) : chaque carte montre un exemple d'exercice.</p>
  ${A}${B?`<details class="now-older"${older.some((id)=>sel.has(id))?" open":""}><summary class="btn-ghost small">Années précédentes (${older.length})</summary>${B}</details>`:""}
  <p class="small muted" id="nerr"></p>
  <button class="btn-sec btn-big save-sticky" id="nowsave"${sel.size?"":" disabled"}>C'est ça${sel.size?" ("+sel.size+")":""}</button>
  <div class="row"><button class="btn-ghost" id="back">${fromList?"Annuler":"Retour aux chapitres"}</button></div>`);
const save_=document.getElementById("nowsave"),err=document.getElementById("nerr");
const upd=()=>{save_.disabled=!sel.size;save_.textContent="C'est ça"+(sel.size?" ("+sel.size+")":"");save_.className=(sel.size?"btn-primary":"btn-sec")+" btn-big save-sticky";};
app.querySelectorAll(".now-sub").forEach((b)=>(b.onclick=()=>{
const id=b.dataset.id;
if(sel.has(id))sel.delete(id);else if(sel.size>=5){err.textContent="5 au plus : retire d'abord une carte.";return;}else sel.add(id);
err.textContent="";b.classList.toggle("on",sel.has(id));b.setAttribute("aria-pressed",sel.has(id));upd();
}));
document.getElementById("nowall").onclick=()=>nowChoose(ch);
save_.onclick=()=>{
const ids=ch.ids.filter((id)=>sel.has(id));if(!ids.length)return;
Engine.setNow(state,ids);save();sendNow(ids);toast("Noté : tes séances se concentrent sur ces « Je sais… ».");screenHome();
};
document.getElementById("back").onclick=fromList?screenHome:screenNow;
}
function nowChoose(ch){const ids=nowPickIds(ch);Engine.setNow(state,ids);save();sendNow(ids);toast("Noté : tes séances se concentrent sur « "+ch.label.replace(/^\d+\.\s*/,"")+" ».");screenHome();}
function screenNow(){
if(!Chap.ok(null))return Chap.need(null,screenNow);
const chs=nowChapters();
if(chs.length<2)return chs.length?screenNowRefine(chs[0],true):screenNowList();
const act=Engine.nowActive(state)?new Set(state.now.ids):null;
const isCur=(c)=>act&&c.ids.some((id)=>act.has(id));
h(`${brand}<h2>Ça ressemble à <span class="mark">quoi</span> en classe ?</h2>
  <p class="muted">${chThemes(chs.filter((c)=>!chOlder(c)))?"Ouvre le grand thème, puis touche ton chapitre en classe":"Touche ton chapitre en classe"} : chaque carte montre un exemple d'exercice. Ce sont les mêmes chapitres que dans « Ma progression ».</p>
  <p class="small muted">Pas sûr ? Regarde ton cahier ou ta dernière fiche d'exercices.</p>
  ${((card)=>{

const older=chOlder,L=chs.map((c,i)=>[c,i]),A=L.filter(([c])=>!older(c)),B=L.filter(([c])=>older(c));


const TH=chThemes(A.map(([c])=>c)),AA=!TH?A.map(card).join(""):TH.map((T)=>{const cur=T.chs.some(isCur),LL=A.filter(([c])=>T.chs.includes(c));
return`<details class="card flat pg-th now-th"${cur?" open":""}><summary><span class="pg-h"><b>${esc(T.name)}</b>${cur?'<span class="small pg-now">ton chapitre actuel</span>':""}</span>${LL.length>1||chNu(LL[0][0].label)!==T.name?`<span class="small muted">${LL.map(([c])=>esc(chNu(c.label))).join(" · ")}</span>`:""}</summary><div class="pg-thin">${LL.map(card).join("")}</div></details>`;}).join("");
if(!A.length||!B.length)return AA+B.map(card).join("");
return AA+`<details class="now-older"${B.some(([c])=>isCur(c))?" open":""}><summary class="btn-ghost small">Chapitres des années précédentes (${B.length})</summary>${B.map(card).join("")}</details>`;
})(([c,i])=>`<button type="button" class="card now-card-pick${isCur(c)?" now-was":""}" data-i="${i}"><b>${esc(chNu(c.label))}</b>${isCur(c)?'<span class="small muted">Ton chapitre actuel</span>':""}${nowSample(c)}</button>`)}
  <div class="row"><button class="btn-ghost" id="back">Annuler</button>${act?'<button class="btn-ghost" id="none">Rien de particulier en ce moment</button>':""}</div>`);
app.querySelectorAll(".now-card-pick").forEach((b)=>(b.onclick=()=>{const ch=chs[+b.dataset.i];return ch.ids.length>1?screenNowRefine(ch):nowChoose(ch);}));
document.getElementById("back").onclick=screenHome;
const none=document.getElementById("none");
if(none)none.onclick=()=>{Engine.setNow(state,[]);save();screenHome();};
}
function screenNowList(){
if(!Chap.ok(null))return Chap.need(null,screenNowList);
const p=state.profile,cur=Engine.catalog(p).filter((c)=>c.current&&state.notions[c.id]);
const chosen=new Set(Engine.nowActive(state)?state.now.ids:[]);
const box=(c)=>`<label class="check"><input type="checkbox" value="${c.id}" ${chosen.has(c.id)?"checked":""}> <span>${chNu(c.label)}</span></label>`;
const groups=Engine.themeOrder(cur,state.profile).map((th)=>[th,cur.filter((c)=>c.theme===th).sort((a,b)=>Engine.rank(p,a.id)-Engine.rank(p,b.id))]).filter(([,l])=>l.length);
h(`${brand}<h2>En ce moment <span class="mark">en classe</span></h2>
  <p class="muted">Choisis 1 à 5 parties de chapitre que tu travailles en classe en ce moment. Tes séances s'y concentreront, avec le rappel de cours la première fois.</p>
  ${groups.map(([th,l])=>`<div class="card flat"><h3>${chNu(Engine.themeLabel(th,state.profile))}</h3><div class="checks">${l.map(box).join("")}</div></div>`).join("")}
  <p class="small muted" id="nerr"></p>
  <button class="btn-primary btn-big save-sticky" id="save">C'est ça</button>
  <div class="row"><button class="btn-ghost" id="back">Annuler</button>${chosen.size?'<button class="btn-ghost" id="none">Rien de particulier en ce moment</button>':""}</div>`);
const inputs=[...app.querySelectorAll(".check input")];
inputs.forEach((i)=>(i.onchange=()=>{


inputs.filter((x)=>x!==i&&x.value===i.value).forEach((x)=>(x.checked=i.checked));
const on=[...new Set(inputs.filter((x)=>x.checked).map((x)=>x.value))];

if(on.length>5){inputs.filter((x)=>x.value===i.value).forEach((x)=>(x.checked=false));document.getElementById("nerr").textContent="5 au plus : décoche-en une d'abord.";}else document.getElementById("nerr").textContent="";
}));
document.getElementById("save").onclick=()=>{
const ids=[...new Set(inputs.filter((x)=>x.checked).map((x)=>x.value))];
if(!ids.length){document.getElementById("nerr").textContent="Coche au moins une case.";return;}
Engine.setNow(state,ids);save();sendNow(ids);toast("Noté : tes séances se concentrent sur ce chapitre.");screenHome();
};
document.getElementById("back").onclick=screenHome;
const none=document.getElementById("none");
if(none)none.onclick=()=>{Engine.setNow(state,[]);save();screenHome();};
}

function sendNow(ids){
try{
if(!canSend())return;
const p=state.profile,niveau=statNiveau(p);
collect({ev:"now",ids:ids.join(","),niveau,mois:day().slice(0,7)});
}catch(e){}
}


function screenPrep(pre){
if(!Chap.ok(null))return Chap.need(null,()=>screenPrep(pre));
pre=Array.isArray(pre)?pre:null;
const cat=Engine.catalog(state.profile).filter((c)=>state.notions[c.id]);
const chosen=new Set(pre||(state.prep&&Engine.prepActive(state)?state.prep.ids:[]));

const groups={};



Engine.themeOrder(cat.filter((c)=>c.current),state.profile).filter((th)=>!chOlder({label:Engine.themeLabel(th,state.profile)})).forEach((th)=>{const l=cat.filter((c)=>c.current&&c.theme===th);if(l.length)groups[th]=[...l.filter((c)=>nowOwn(c.id)),...l.filter((c)=>!nowOwn(c.id))];});
const date=state.prep&&Engine.prepActive(state)?state.prep.date:addDays(day(),7);


const nowIds=Engine.nowActive(state)?state.now.ids:[];



const lastOf=(id)=>Object.entries(state.comps||{}).reduce((a,[k,r])=>k.split(":")[0]===id&&r.last>a?r.last:a,"");
const G0=Object.entries(groups),lastD=(l)=>l.reduce((a,c)=>(state.notions[c.id].seen>0&&lastOf(c.id)>a?lastOf(c.id):a),"");
const pinned=new Set(G0.filter(([,l])=>l.some((c)=>nowIds.includes(c.id)||chosen.has(c.id))).map(([th])=>th));
{let best=null;G0.forEach(([th,l])=>{const d=lastD(l);if(d&&(!best||d>=best[1]))best=[th,d];});
if(best)pinned.add(best[0]);else if(!pinned.size){const e=G0.find(([,l])=>l.some((c)=>state.notions[c.id].status==="encours"));if(e)pinned.add(e[0]);}}
const recentG=(l)=>G0.some(([th,l2])=>l2===l&&pinned.has(th));



const prepLab=(c,thL)=>{const bare=(s)=>String(s).replace(/^.*·\s*/,"").replace(/^\d+\.\s*/,"").trim().toLowerCase();return bare(c.label)===bare(thL)?"Les bases"+(c.ex?" : \\("+esc(c.ex)+"\\)":" du chapitre"):c.label;};



const subs=(th)=>null;
const chk=(c,thL)=>`<label class="check"><input type="checkbox" value="${c.id}" ${chosen.has(c.id)?"checked":""}> <span>${prepLab(c,thL)}</span></label>`;
const grp=([th,list])=>{const thL=Engine.themeLabel(th,state.profile),S=subs(th);
if(S){const inS=new Set(S.flatMap((s)=>s.ids)),rest=list.filter((c)=>!inS.has(c.id));
return`<div class="card flat"><div class="spread"><h3>${chNu(thL)}</h3><button type="button" class="btn-ghost small all-ch">Tout le chapitre</button></div>${S.map((s)=>{const L=s.ids.map((id)=>list.find((c)=>c.id===id)).filter(Boolean);return L.length?`<div class="prep-sub"><div class="spread"><span><b>${esc(s.label)}</b>${s.sub?` <span class="small muted">${esc(s.sub)}</span>`:""}</span><button type="button" class="btn-ghost small all-sub">${L.every((c)=>chosen.has(c.id))?"Tout décocher":"Tout cocher"}</button></div><div class="checks">${L.map((c)=>chk(c,thL)).join("")}</div></div>`:"";}).join("")}${rest.length?`<div class="checks">${rest.map((c)=>chk(c,thL)).join("")}</div>`:""}</div>`;}
return`<div class="card flat"><div class="spread"><h3>${chNu(thL)}</h3>${list.length>1?'<button type="button" class="btn-ghost small all-ch">Tout le chapitre</button>':""}</div><div class="checks">${list.map((c)=>chk(c,thL)).join("")}</div></div>`;};
h(`${brand}<h2>Je prépare <span class="mark">une évaluation</span></h2>
  <p class="muted">Choisis le chapitre de ton évaluation (ou les parties qu'elle couvre) et sa date. Jusqu'à ce jour-là, tes séances porteront surtout dessus ; la grille du Jour J reprend les « Je sais… » du chapitre.</p>
  <div class="card flat stack"><label for="pdate"><h3>Date de l'évaluation</h3></label><input type="date" id="pdate" value="${date}" min="${day()}" class="datein"></div>
  ${Object.keys(groups).length?"":'<div class="card flat"><p class="muted">Rien à cocher : tout ce qui te concerne vient des années précédentes.</p></div>'}
  ${((G)=>G.filter(([,l])=>recentG(l)).map(grp).join("")+(G.some(([,l])=>!recentG(l))?`<details class="card flat prep-more"${G.some(([,l])=>recentG(l))?"":" open"}><summary>Autres chapitres de l'année (${G.filter(([,l])=>!recentG(l)).length})</summary>${G.filter(([,l])=>!recentG(l)).map(grp).join("")}</details>`:""))(Object.entries(groups))}
  <p class="small muted" id="perr"></p>
  <button class="btn-primary btn-big save-sticky" id="save">Enregistrer mon évaluation</button>
  <div class="row"><button class="btn-ghost" id="back">Annuler</button>${chosen.size?'<button class="btn-ghost" id="del">Supprimer cette évaluation</button>':""}</div>`);


for(const bt of app.querySelectorAll(".all-ch"))bt.onclick=()=>{const bx=[...bt.closest(".card").querySelectorAll(".check input")],on=!bx.every((x)=>x.checked);bx.forEach((x)=>(x.checked=on));bt.textContent=on?"Tout décocher":"Tout le chapitre";};
for(const bt of app.querySelectorAll(".all-sub"))bt.onclick=()=>{const bx=[...bt.closest(".prep-sub").querySelectorAll(".check input")],on=!bx.every((x)=>x.checked);bx.forEach((x)=>(x.checked=on));bt.textContent=on?"Tout décocher":"Tout cocher";};
document.getElementById("save").onclick=()=>{

const pos=new Map(nowChapters().flatMap((c)=>c.ids).map((id,i)=>[id,i])),at=(id)=>(pos.has(id)?pos.get(id):1e9);
const ids=[...new Set([...app.querySelectorAll(".check input:checked")].map((i)=>i.value))].sort((a,b)=>at(a)-at(b)),dt=document.getElementById("pdate").value;
if(!ids.length){document.getElementById("perr").textContent="Coche au moins une case.";return;}
if(!dt||dt<day()){document.getElementById("perr").textContent="Choisis une date à partir d'aujourd'hui.";return;}
state.prep={ids,date:dt,start:state.prep&&state.prep.date===dt&&state.prep.start?state.prep.start:day()};
for(const id of ids){const n=state.notions[id];if(n.status!=="vu"&&n.status!=="encours")Object.assign(n,{status:"encours",m:Math.max(0.4,n.m),due:day()});}
save();screenHome();
};
document.getElementById("back").onclick=screenHome;
const del=document.getElementById("del");
if(del)del.onclick=()=>{state.prep=null;save();screenHome();};
}



function sentences(t){
const out=[];let cur="",math=0;
for(let i=0;i<t.length;i++){
if(t.startsWith("\\(",i))math++;
if(t.startsWith("\\)",i))math=Math.max(0,math-1);
cur+=t[i];

const next=t.slice(i+1,i+4);
const endDot=t[i]==="."&&/^ (?:[A-ZÀÂÉÈÊÎÔÛÇ0-9«]|\\\()/.test(next);
const endSemi=t[i]===";"&&/^ [A-ZÀÂÉÈÊÎÔÛÇ]/.test(next);
const listOfFormulas=t[i]===","&&cur.endsWith("\\),")&&next.startsWith(" \\(");
if(!math&&(endDot||endSemi||listOfFormulas)){out.push(cur.trim().replace(/,$/,""));cur="";}
}
if(cur.trim())out.push(cur.trim());
return out;
}


const LESSON_FR_COL={quartiles:L_("Étendue et médiane","Deux nombres pour résumer une série.","Trie d'abord la série. Étendue : la plus grande valeur moins la plus petite. Médiane : la valeur du milieu ; avec un effectif pair, la moyenne des deux valeurs centrales.",
["2, 3, 5, 8, 9 : étendue \\(9 - 2 = 7\\), médiane \\(5\\)","4, 6, 9, 13 : médiane \\(\\frac{6 + 9}{2} = 7{,}5\\)"],"Chercher la médiane sans avoir trié la série.")};





const frG=(id)=>{const E=typeof LESSON_FR_G!=="undefined"&&LESSON_FR_G[id],p=state&&state.profile;return(E&&p&&p.system==="FR"&&E.find((e)=>e.g.includes(p.grade)))||null;};
const frCol=(id)=>{const n=LESSON_FR_COL[id]&&state&&state.profile&&state.profile.system==="FR"&&NOTIONS.find((x)=>x.id===id);return!!(n&&n.labelFR&&state.profile.grade<n.labelFR[0]);};
const lessonOf=(id)=>(frCol(id)?LESSON_FR_COL[id]:frG(id)?frG(id).L:LESSONS[id]);
const frNoAct=(id)=>frCol(id)||!!(frG(id)&&!frG(id).act);
const activeOf=(id)=>typeof ACTIVE!=="undefined"&&!!ACTIVE[id]&&!frNoAct(id);


const actOf=(id)=>{const A=typeof ACTIVE!=="undefined"&&ACTIVE[id],g=A&&frG(id),k=g&&g.act&&Array.isArray(g.act.defis)?g.act.defis:null;
if(!k)return A;const P=A.play,o=P&&P.o;
if(!o||!P.mk)return Object.assign({},A,{defis:k.map((i)=>A.defis[i])});
const o2=Object.assign({},o,{wins:k.map((i)=>o.wins[i]),show:(x,s)=>o.show(x,k[s]),blank:o.blank?(s)=>o.blank(k[s]):undefined});
if(typeof o.label==="function")o2.label=(s)=>o.label(k[s]);
return Object.assign({},A,{defis:k.map((i)=>A.defis[i]),play:Object.assign(P.mk(o2),{o:o2,mk:P.mk})});};



function lessonBody(id,rappel){
const L=lessonOf(id);
if(!L)return"";
const fig=typeof LESSON_FIGS!=="undefined"&&LESSON_FIGS[id]&&!frNoAct(id)?`<div class="figwrap">${LESSON_FIGS[id]()}</div>`:"";
const act=!rappel&&activeOf(id)?`<div class="act-inline stack" data-act="${id}"><div class="act-h"><span class="act-n">✍️</span> À toi</div><p class="act-goal"></p><div class="act-box stack"></div><div class="act-fb"></div></div>`:"";


const vz=rappel&&lessonPlus(id)?lcLink(id,"📖 Voir la leçon complète","btn-sec"):"";
return`<p>${L.intro}</p>${act||fig}${vz}${retiensHtml(L)}
  <div class="lfb" data-id="${id}"><span class="small muted">Ce rappel est…</span><button class="small" data-v="up">👍 clair</button><button class="small" data-v="down">🤔 pas compris</button><span class="small muted lfb-msg"></span></div>
  ${commentBox("💬 Un commentaire sur ce rappel ?","Ce qui n'est pas clair, un exemple qui manque… (n'écris pas ton nom)","lecon-"+id)}`;
}




function exBr(e){
const t=String(e||"");let depth=0;
for(let i=0;i<t.length-2;i++){
if(t.startsWith("\\(",i))depth++;else if(t.startsWith("\\)",i))depth=Math.max(0,depth-1);
else if(!depth&&t.startsWith(" : ",i)&&!/<br>\s*$/.test(t.slice(0,i))&&t.slice(i+3).trim())return t.slice(0,i)+"&nbsp;:<br>"+t.slice(i+3);
}
return t;
}
function retiensHtml(L){
const ss=sentences(L.regle||""),rule=ss.length>1?"<ul>"+ss.map((x)=>"<li>"+x+"</li>").join("")+"</ul>":" · "+(L.regle||"");
const ex=L.exemple||[];
return`<div class="rule"><b>À retenir</b>${rule}</div>${ex.length?`<details class="lx lx-ex"><summary>${ex.length>1?"Voir des exemples":"Voir un exemple"}</summary><div class="ex-list">${ex.map((e)=>`<div>${exBr(e)}</div>`).join("")}</div></details>`:""}${L.piege?`<details class="lx lx-trap"><summary>Le piège</summary><div class="trap"><b>Piège</b> · ${L.piege}</div></details>`:""}`;
}



const RAPPEL_CTX={
racprop:[[/^encadrer-cubique/,"<b>Pour cette question : encadrer une racine cubique.</b><ol class=\"small\"><li>Repère les cubes : 1 ; 8 ; 27 ; 64 ; 125 ; 216 ; 343 ; 512 ; 729 ; 1'000 ; et \\(10^3 = 1\\text{'}000\\), \\(20^3 = 8\\text{'}000\\), \\(30^3 = 27\\text{'}000\\).</li><li>Cherche les deux cubes d'entiers <b>consécutifs</b> qui entourent le nombre : \\(4^3 = 64 < 100 < 125 = 5^3\\), donc \\(4 < \\sqrt[3]{100} < 5\\).</li><li>Nombre négatif : encadre d'abord son opposé, puis remets le signe <b>et inverse l'ordre</b> : \\(-5 < \\sqrt[3]{-100} < -4\\).</li></ol>"]],
};

const rappelCtx=(id,q)=>{const sys=state&&state.profile?state.profile.system||"CH":"CH",T=(RAPPEL_CTX[id]||[]).concat((globalThis.RAPPEL_X&&globalThis.RAPPEL_X[id])||[]);
const L=q&&q.ctx&&T.find(([r,,s])=>r.test(q.ctx)&&(!s||s===sys));return L?`<div class="card flat rappel-ctx">${frLocalSafe(L[1])}</div>`:"";};
const frLocalSafe=(t)=>(typeof frLocal==="function"&&state&&state.profile&&state.profile.system==="FR"?frLocal(t):t);
const lessonDetails=(id,q)=>(LESSONS[id]?`<details class="lesson" data-id="${id}"><summary>📖 Rappel de cours</summary><div class="stack">${rappelCtx(id,q)}${lessonBody(id,true)}</div></details>`:"");



function screenLesson(id,cont0,review,track=true,opts={}){
if(!Chap.ok([id]))return Chap.need([id],()=>screenLesson(id,cont0,review,track,opts));
const L=lessonOf(id);
if(state){Badges.onLesson(state,id);save();}
let S=null;
const cont=()=>{if(S){S.issue="lue";S.sec=sigSec(S);}cont0();};
const open=()=>{pageQ="lecon-"+id;if(track)S=sigOpen({ev:"lecon",code:"lecon-"+id,fmt:review?"revue":"nouvelle",kind:typeof ACTIVE!=="undefined"&&ACTIVE[id]?"active":"rappel"});};
if(activeOf(id)){const r=activeLesson(id,L,cont,review,opts);open();return r;}
const inSess=!review&&track&&session&&session.plan&&session.i<session.plan.length;
h(`${brand}${inSess?sessStopHtml("lstop"):""}<div class="eyebrow">${review?"Leçon":opts.eyebrow||"Nouvelle notion · 30 secondes de cours"}</div>
  <div class="card pop lesson-card"><h2>${L.titre}</h2>${lessonBody(id)}</div>
  <button class="btn-primary btn-big" id="go">${review?"Retour":"J'ai compris, à moi !"}</button>`);
open();
document.getElementById("go").onclick=cont;
if(inSess)document.getElementById("lstop").onclick=sessStop;
}


let session=null;

const FREE_THEMES={no:"Nombres et opérations",fa:"Fonctions et algèbre",gm:"Grandeurs et mesures",es:"Espace"};



const CARNET_MAX=40,CARNET_OK=2;




const carnetNeed=()=>(state&&Engine.struggling(state)?1:CARNET_OK);
const carnetRule=()=>(carnetNeed()===1?"une réussite du premier coup, ici ou dans tes séances":"2 réussites de suite, du premier coup");

const carnetWeekN=()=>(Array.isArray(state&&state.carnetOut)?state.carnetOut:[]).filter((d)=>d>=addDays(day(),-6)).length;
const carnetWeekTxt=()=>{const n=carnetWeekN();return n?`✨ ${n} polie${n>1?"s":""} cette semaine`:"";};




const isPrimId=(id)=>typeof PRIM!=="undefined"&&PRIM.isPrim(id);
function carnetAdd(id,d,code,m,a,ck){
if(!state||!id||!d||d>3||isPrimId(id))return false;
const c=(state.carnet=state.carnet||[]),e=c.find((x)=>x.id===id&&x.d===d);
if(e){e.ok=0;e.code=code;e.date=day();}else c.push({id,d,code,date:day(),ok:0});
{const x=c.find((y)=>y.id===id&&y.d===d);if(m){x.m=String(m).slice(0,300);x.a=a?String(a).slice(0,60):undefined;}else{delete x.m;delete x.a;}if(x.ck!==ck){delete x.cq;if(ck)x.ck=ck;else delete x.ck;}}
state.carnet=c.slice(-CARNET_MAX);
return true;
}
function carnetResult(id,d,firstTry){
const c=state.carnet||[],e=c.find((x)=>x.id===id&&x.d===d);
if(!e)return null;
e.ok=firstTry?e.ok+1:0;
if(e.ok>=carnetNeed()){
state.carnet=c.filter((x)=>x!==e);

state.carnetOut=[...(Array.isArray(state.carnetOut)?state.carnetOut:[]).filter((d)=>d>=addDays(day(),-6)),day()];
return"efface";
}
return firstTry?"encore":"rate";
}


function carnetSessionOk(id,d){
if(!state||carnetNeed()!==1)return 0;
let k=0;
for(const e of(state.carnet||[]).filter((x)=>x.id===id&&x.d<=d))if(carnetResult(e.id,e.d,true)==="efface")k++;
return k;
}




function carnetSweep(){
if(!state||!Array.isArray(state.carnet)||carnetNeed()!==1)return 0;
const k=state.carnet.filter((x)=>x.ok>=1).length;
if(!k)return 0;
state.carnet=state.carnet.filter((x)=>!(x.ok>=1));
state.carnetOut=[...(Array.isArray(state.carnetOut)?state.carnetOut:[]).filter((d)=>d>=addDays(day(),-6)),...Array(k).fill(day())];
save();
return k;
}

function carnetPlan(n=5,only){
const c=(state.carnet||[]).filter((x)=>!only||only.includes(x.id));

return c.map((x,i)=>[x,i]).sort((a,b)=>b[0].ok-a[0].ok||a[1]-b[1]).slice(0,n).map(([x])=>x.id+"|"+x.d+"|carnet"+(x.code?"|"+x.code:""));
}




function carnetJumelle(code,id,d,fallback){
let e=null;try{e=Engine.fromCode(code,state&&state.profile);}catch(err){e=null;}
if(!e||e.id!==id)return fallback;
const sig=(x)=>String(x.q).replace(/\s+/g," ")+"#"+JSON.stringify(x.spec&&(x.spec.value!==undefined?x.spec.value:x.spec));
let eF=e;try{eF=Engine.finalize(state,id,{...e});}catch(err){}
const bad=new Set([sig(e),sig(eF)]),lv=+String(code).split("-")[1]||d;
const ok=(x)=>x&&!x.parts===!e.parts&&x.spec&&!bad.has(sig(x))&&!(Engine.horsCO&&Engine.horsCO(state,id,x));
for(let t=0;t<150;t++){
let x=null;try{x=Engine.finalize(state,id,Engine.build(id,lv,undefined,state.profile));}catch(err){x=null;}
if(ok(x)&&(!e.ctx||x.ctx===e.ctx)){x.d=d;return x;}
}

for(let t=0;t<30&&fallback&&bad.has(sig(fallback));t++)fallback=Engine.make(state,id,d);
return fallback;
}


const carnetMax=()=>(state&&Engine.struggling(state)?3:5);


function carnetCause(plan,n){
for(let i=0;i<plan.length;i++){
const[id,d]=plan[i].split("|"),x=(state.carnet||[]).find((y)=>y.id===id&&y.d===+d),K=x&&!x.cq&&CAUSES[x.ck];
if(!K||(K[4]===id&&+d<2)||!Engine.vuMix(state,K[4]))continue;
const p=plan.slice();p.splice(i,0,K[4]+"|1|cause|"+x.ck);
if(p.length>n)p.splice(i+2===p.length?i-1:p.length-1,1);
return p;
}
return plan;
}
function startCarnet(only,pick){
{const ids=(state.carnet||[]).map((x)=>x.id);if(!Chap.ok(ids))return Chap.need(ids,()=>startCarnet(only,pick));}
const x=pick!=null?(state.carnet||[])[pick]:null;
carnetSweep();
const plan=carnetCause(x?[x.id+"|"+x.d+"|carnet"+(x.code?"|"+x.code:"")]:carnetPlan(carnetMax(),only),x?2:carnetMax());
if(!plan.length)return screenHome();
session={carnet:true,plan,i:0,score:0,answered:0,start:Date.now(),elo0:state.elo.r,ids:new Set()};
nextQuestion();
toast("✨ Pour polir une pépite : "+carnetRule()+".",4000);
}
const nLab=(id)=>nLabel(id);


function carnetLeft(c){
const near=c.filter((x)=>x.ok>=carnetNeed()-1&&x.ok>0).length;
return c.length+" à polir"+(near?(near===c.length?(near>1?", toutes presque polies":", presque polie"):", dont "+near+" presque polie"+(near>1?"s":""))+" (encore 1 réussite)":"");
}
function carnetCard(full){
const c=state.carnet||[];
if(!c.length)return full?`<div class="card flat stack"><div class="eyebrow">✨ À polir</div><p class="small muted">Rien à polir : bravo ! Chaque question ratée devient une pépite brute, rangée ici : réussis-la plus tard et elle est polie.</p>${carnetWeekN()?`<p class="small carnet-week">${carnetWeekTxt()}</p>`:""}</div>`:"";

const rows=full?`<ul class="carnet-list">${c.slice().reverse().map((x,j)=>`<li class="cp-li"><div role="button" tabindex="0" class="cp-row" data-cp="${c.length-1-j}" aria-label="Polir cette pépite : ${esc(nLab(x.id))}"><span>${nLab(x.id)} <span class="dots small">${[1,2,3].map((k)=>`<i class="${k<=x.d?"on":""}"></i>`).join("")}</span></span><span class="small muted">${x.ok&&carnetNeed()>1?"✓ 1 sur 2":"à refaire"}</span><span class="cp-go" aria-hidden="true">✨</span></div>${lcLink(x.id,"📖","btn-ghost small cp-lc").replace('class="btn-ghost','aria-label="Revoir la leçon : '+esc(nLab(x.id))+'" class="btn-ghost')}</li>`).join("")}</ul>`:"";
return`<div class="card stack carnet-card"><div class="eyebrow">✨ À polir</div><h3>${c.length} pépite${c.length>1?"s":""} à polir</h3>${carnetWeekN()?`<p class="small carnet-week">${carnetWeekTxt()}</p>`:""}${c.some((x)=>x.ok>0)&&carnetNeed()>1?`<p class="small">${esc(carnetLeft(c).replace(/^\d+ à polir, (dont )?/,"").replace(/^./,(m)=>m.toUpperCase()))}.</p>`:""}
    <p class="small muted">Refais-les avec d'autres nombres : ${carnetNeed()===1?"une réussite du premier coup, ici ou dans tes séances, et elle est polie":"deux réussites de suite du premier coup, et elle est polie"}.</p>${rows}
    <button class="btn-primary" id="carnetgo">✨ Polir mes pépites (${Math.min(carnetMax(),c.length)} question${Math.min(carnetMax(),c.length)>1?"s":""})</button></div>`;
}






const PREP_TASK={
autoeval:{ic:"📋",label:"Autoévaluation",text:"Où en es-tu ? Coche ce que tu sais faire, puis un test rapide te dira si tu avais raison."},
revision:{ic:"🎯",label:"Révision ciblée",text:"4 questions sur les notions qui te posent le plus de difficultés."},
mock:{ic:"📝",label:"Sujet de préparation",text:"Au choix, si tu as du temps : un sujet comme le vrai, sur une feuille, puis tu te corriges avec le corrigé."},
complet:{ic:"🧪",label:"Test complet de l'évaluation",text:"Aujourd'hui, 5 questions au plus : une par compétence de ton évaluation, au niveau d'une vraie évaluation. La suite du test quand tu veux."},
apres:{ic:"📋",label:"Test rapide final",text:"Où en es-tu maintenant ? Refais le test rapide : ta grille compare avec le début. Puis révise ce qui coince encore."},
tour:{ic:"✨",label:"Tes pépites à polir, une dernière fois",text:"4 questions : tes erreurs sur ces notions, puis ce qui reste à consolider, avec d'autres nombres."},
jourj:{ic:"✏️",label:"Échauffement, puis l'évaluation",text:"3 questions pour te mettre en route. À toi de jouer : bonne chance !"},
};




const prepTask=(kind)=>{
if(kind==="apres"&&!(typeof atState==="function"&&atState().runs.length))return PREP_TASK.autoeval;

if(kind==="apres"&&typeof atUntested==="function"){const u=atUntested(atState()).length;if(u)return{...PREP_TASK.apres,text:"Encore "+u+" compétence"+(u>1?"s":"")+" de ton évaluation pas testée"+(u>1?"s":"")+" : un test rapide les fait passer, puis tu révises ce qui coince."};}
if(kind==="tour"&&state&&state.prep){let n=4,at=false;try{const T=tourPlan();n=T.plan.length;at=T.rat;}catch(e){}
return{...PREP_TASK.tour,text:n+" question"+(n>1?"s":"")+" : tes erreurs sur cette évaluation"+(at?", puis ce que ton test rapide a raté":", puis ce qui reste à consolider")+", avec d'autres nombres."};}
return PREP_TASK[kind];
};
const prepLeft=(date,from=day())=>Math.round((new Date(date)-new Date(from))/ 864e5);
const prepStart=()=>state.prep.start||Object.keys(state.prep.log||{}).sort()[0]||day();

function prepKindOn(dt=day()){
const L=prepLeft(state.prep.date,dt);
if(L<=0)return"jourj";
if(L===1)return"tour";
if(L===2)return"mock";
if(dt===prepStart()&&L>=3)return"autoeval";
if(L===3&&typeof screenFull==="function")return"complet";
return"revision";
}
const prepKind=()=>prepKindOn(day());

function prepDays(){
const start=prepStart()<day()?prepStart():day(),n=prepLeft(state.prep.date,start),out=[];
for(let k=0;k<=n;k++){const dt=addDays(start,k);out.push({dt,kind:prepKindOn(dt),done:!!(state.prep.log||{})[dt]});}
if(out.length>8){const keep=out.slice(0,1).concat([{gap:out.length-7}],out.slice(-6));return keep;}
return out;
}




function tomorrowLabel(){
const tm=addDays(day(),1);
if(Engine.prepActive(state)&&prepLeft(state.prep.date,tm)>=0){
const k=prepKindOn(tm),t=prepTask(k);
if(k==="jourj")return"jour J : "+t.ic+" "+t.label;
const steps=prepDays().filter((x)=>!x.gap),i=steps.findIndex((x)=>x.dt===tm)+1;
return t.ic+" "+t.label+(i?" (évaluation : étape "+i+" sur "+steps.length+")":"");
}
return FORMATS[Engine.tomorrowFormat(state)].label;
}
function prepMark(kind){
if(!state||!Engine.prepActive(state))return;
if(prepKind()!==kind)return;
(state.prep.log=state.prep.log||{})[day()]=kind;save();
}

const mixOn=()=>!!session&&!session.ctest&&state.profile.system==="CH"&&(session.fmt==="revision"||session.prepKind==="revision"||session.prepKind==="tour");
function startPrepTask(kind){
if(!Chap.ok(null))return Chap.need(null,()=>startPrepTask(kind));
const ids=state.prep.ids.filter((id)=>state.notions[id]);
if(kind==="autoeval")return screenQcm();
if(kind==="apres"){const A=typeof atState==="function"?atState():null;return A&&A.runs.length?atTest():screenQcm();}
if(kind==="mock")return typeof screenMock==="function"?screenMock():screenHome();
if(kind==="complet")return typeof screenFull==="function"?screenFull(true):screenHome();
let plan;
if(kind==="revision"){const c=carnetPlan(2,ids);plan=c.concat(Engine.planPrep(state).slice(c.length));}
else if(kind==="tour")plan=tourPlan().plan;
if((kind==="revision"||kind==="tour")&&state.profile.system==="CH")plan=Engine.mixOrder(plan);
else plan=[...ids].sort((a,b)=>state.notions[b].m-state.notions[a].m).slice(0,3).map((id)=>id+"|1");
session={plan,i:0,score:0,answered:0,start:Date.now(),elo0:state.elo.r,ids:new Set(),prep:true,prepKind:kind};
nextQuestion();
}


function tourPlan(){
const ids=state.prep.ids.filter((id)=>state.notions[id]);
const A=state.autotest&&state.autotest.key===state.prep.ids.join()&&Array.isArray(state.autotest.rows)?state.autotest:null,last=A&&A.runs.length?A.runs[A.runs.length-1].r:{};
const rat=A?A.rows.filter((r)=>last[r.cid]===0&&state.notions[r.id]).map((r)=>r.id+"|"+Math.min(3,r.lv||1)):[];
const weak=[...ids].sort((a,b)=>state.notions[a].m-state.notions[b].m).map((id)=>id+"|"+Math.max(state.notions[id].m<0.6?1:2,Engine.minLevel(state,id)));
const plan=carnetPlan(4,ids);
for(const e of[...rat,...weak])if(plan.length<4&&!plan.some((x)=>x.split("|")[0]===e.split("|")[0]))plan.push(e);
return{plan,rat:rat.length>0};
}

function prepTodayCard(){
if(!Engine.prepActive(state))return"";
const L=prepLeft(state.prep.date),kind=prepKind(),t=prepTask(kind),done=(state.prep.log||{})[day()];
return`<div class="card stack mode-test"><div class="eyebrow">📝 Jour J · ${L===0?"aujourd'hui":L===1?"demain":"dans "+L+" jours"}${done?" · étape du jour faite ✓":""}</div>
    <h2>${t.ic} ${t.label}</h2><p class="muted">${t.text}</p>
    <button class="${done?"btn-ghost small":kind==="mock"?"btn-sec":"btn-primary btn-big"}" id="preptask">${done?"Refaire":"C'est parti"}</button>
    <button class="btn-ghost small" id="preptab">Voir mon programme</button></div>`;
}
const prepJ=(dt,short)=>{const d=new Date(dt+"T12:00:00");return(short?["di","lu","ma","me","je","ve","sa"]:["dim.","lun.","mar.","mer.","jeu.","ven.","sam."])[d.getDay()]+(short?"":" "+d.getDate()+(isFR()?"/":".")+String(d.getMonth()+1).padStart(2,"0"));};

function prepPanel(left){
const kind=prepKind(),t=prepTask(kind),done=(state.prep.log||{})[day()],days=prepDays(),steps=days.filter((x)=>!x.gap);
const k=steps.findIndex((x)=>x.dt===day())+1,nxt=steps.find((x)=>x.dt>day());
const A=state.autotest&&state.autotest.key===state.prep.ids.join()?state.autotest:null,R0=A&&A.runs.length?A.runs[A.runs.length-1].r:null;

const LA=A&&typeof atLatest==="function"?Object.values(atLatest(A)).map((x)=>x.v):R0?Object.values(R0):[];
const okA=LA.filter((x)=>x===1).length,nA=LA.length;
const FT=state.fullTest&&state.fullTest.key===state.prep.ids.join()?state.fullTest:null,ftOk=FT?Object.values(FT.res).filter((x)=>x===1).length:0;
const mk=state.mock&&state.mock.done&&state.mock.ids.join()===state.prep.ids.join()?state.mock.done:null;
const info=(x)=>esc(prepJ(x.dt)+" · "+prepTask(x.kind).ic+" "+prepTask(x.kind).label+(x.dt===day()?" (aujourd'hui)":x.done?" · fait ✓":""));
return`<div class="card stack prep-head"><div class="spread"><div class="eyebrow">📝 Mon évaluation</div><button class="btn-ghost small" id="prepedit">Modifier</button></div>
    <h2>${left===0?"Aujourd'hui !":left===1?"Demain, ":prepJ(state.prep.date)+" · "}${left>1?"dans "+left+" jours":left===1?prepJ(state.prep.date):""}</h2>
    <div class="chips">${state.prep.ids.map((id)=>`<span class="chip">${esc(nLabel(id))}</span>`).join("")}</div></div>
  <div class="card stack prep-now"><div class="eyebrow">Aujourd'hui${k?" · étape "+k+" sur "+steps.length:""}${done?" · fait ✓":""}</div>
    <h2>${t.ic} ${t.label}</h2><p class="small muted">${t.text}</p>
    <button class="btn-primary btn-big" id="prepgo">${done?"Refaire":"Commencer"}</button>
    ${done&&nxt?`<p class="small muted">Bravo ! Demain : ${prepTask(nxt.kind).ic} ${prepTask(nxt.kind).label}.</p>`:""}</div>
  <div class="card flat stack"><h3>Mon programme</h3>
    <div class="pdays">${days.map((x)=>x.gap?`<span class="pgap" title="${x.gap} jours de révision ciblée">…</span>`:`<button type="button" class="pday${x.dt===day()?" today sel":""}${x.done?" done":""}" data-info="${info(x)}"><span class="pd-d">${prepJ(x.dt,true)}</span><span class="pd-i">${x.done?"✓":prepTask(x.kind).ic}</span></button>`).join("")}</div>
    <p class="small" id="pdayinfo">${info(days.find((x)=>x.dt===day())||steps[0])}</p>
    <p class="small muted">Touche un jour pour voir ce qu'on y fait.</p></div>
  <div class="card flat stack"><h3>En plus, quand tu veux</h3>
    <div class="tools2"><button class="btn-sec" id="prepauto">📋 ${A&&A.runs.length?"Ma grille":"Autoévaluation"}<span class="small muted">${R0?okA+" juste"+(okA>1?"s":"")+" sur "+nA:"pas encore faite"}</span></button>
    ${typeof screenFull==="function"?`<button class="btn-sec" id="prepfull">🧪 Test complet<span class="small muted">${FT?(FT.done?ftOk+" juste"+(ftOk>1?"s":"")+" sur "+FT.rows.length:"en pause : "+FT.i+" sur "+FT.rows.length):"une question par compétence"}</span></button>`:""}
    <button class="btn-sec" id="mock">📝 Sujet de préparation<span class="small muted">${mk?(mk.n?mk.juste+" juste"+(mk.juste>1?"s":"")+" sur "+mk.n:"fait"):"avec corrigé"}</span></button>${typeof screenFiche==="function"?'<button class="btn-sec fiche-btn" id="prepfiche">🗺️ Ma fiche<span class="small muted">carte et règles de l\'évaluation</span></button>':""}</div></div>`;
}

function freeCard(){
return`<div class="card stack mode-free"><div class="eyebrow">🧭 Mode libre · mon défi du jour</div><h2>Tous les sujets, à ton rythme</h2>
    <p class="muted">Un parcours qui s'adapte à toi : si tout va bien, tu avances vite vers des notions nouvelles et plus difficiles ; si ça coince, on reprend d'abord les bases. Sans programme ni note : juste progresser.</p>
    <button class="btn-primary btn-big" id="freego">Relever le défi</button></div>`;
}
function startFree(){

let plan=Engine.oneLesson(state,Engine.freePlan(state,"annee",8),5);


const yearSet=new Set(Engine.catalog(state.profile).filter((c)=>c.current).map((c)=>c.id));
let p4=0;plan=plan.map((e)=>{const x=e.split("|");if(+x[1]===4&&(!yearSet.has(x[0])||p4++))x[1]="3";return x.join("|");});
const est=()=>(lessonAtStart(plan)===0?60:0)+plan.reduce((t,e)=>t+(+e.split("|")[1]===4?180:50),0);
while(plan.length>2&&est()>330)plan.splice(plan.length-1-(+plan[plan.length-1].split("|")[1]===4?1:0),1);
plan=Engine.firstDayCap(state,plan);
if(!plan.length)return startSession();
if(state.freeRecent&&state.freeRecent.length)state.freeRecent[state.freeRecent.length-1]=plan.map((x)=>x.split("|")[0]);
session={free:true,plan,i:0,score:0,answered:0,start:Date.now(),elo0:state.elo.r,ids:new Set(),lessonAt:lessonAtStart(plan)};
nextQuestion();
}

function startSession(){



{const el=Engine.eligible(state);if(!Chap.ok(el))return Chap.need(el,startSession);}
let fmt=Engine.todayFormat(state),plan;

if(firstPlan&&firstPlan.st===state&&firstPlan.d===day()&&firstPlan.fmt===fmt&&!(state.history||[]).some((x)=>x.date===day()&&Engine.practiced(x)))plan=firstPlan.plan;
else plan=Engine.planSession(state,fmt);
firstPlan=null;
Engine.logFormat(state,fmt);save();
session={fmt,plan,i:0,score:0,answered:0,start:Date.now(),elo0:state.elo.r,ids:new Set(),lessonAt:fmt==="auto"||plan.noLesson?null:lessonAtStart(plan),noLesson:!!plan.noLesson};

if(plan.visu){session.visu=plan.visu;session.lessonAt=0;state.visuLast=plan.visu.anim;save();}
nextQuestion();
}


const newNotion=(id)=>{const ns=state.notions[id],n=NOTIONS.find((x)=>x.id===id),pl=n&&placeOf(n,state.profile);return!!(ns&&!ns.seen&&pl&&pl[0]===state.profile.grade);};




const lessonAtStart=(plan)=>{
const j=plan.findIndex((e)=>!String(e).startsWith("PROB:")&&Engine.lessonDue(state,String(e).split("|")[0]));
if(j<0)return null;
if(j>0)plan.unshift(plan.splice(j,1)[0]);
return 0;
};
function sessStep(s){const L=s.lessonAt!=null?1:0;return{pos:s.i+1+(L&&s.lessonAt<=s.i?1:0),total:s.plan.length+L};}

const numsOf=(t)=>new Set((String(t).replace(/<[^>]*>/g," ").replace(/\\[a-z]+/gi," ").match(/\d+(?:[.,]\d+)?/g)||[]).map((x)=>x.replace(",",".")).filter((x)=>x!=="0"&&x!=="1"));
function lessonEcho(id,q){
const A=typeof ACTIVE!=="undefined"&&ACTIVE[id],L=LESSONS[id]||{},R=A&&A.retiens&&typeof A.retiens==="object"?A.retiens:{};
const items=[A&&A.predict&&A.predict.q,...((A&&A.defis)||[]),...((A&&Array.isArray(A.plus)&&A.plus.map((x)=>x.d))||[]),...(R.exemple||[]),...(L.exemple||[])].filter(Boolean);
const plain=(t)=>String(t).replace(/<[^>]*>/g," ").replace(/\s+/g," ").trim(),Q=numsOf(q.q);
const last=A&&A.defis&&A.defis.length?plain(A.defis[A.defis.length-1]):null;
if(last&&plain(q.q)===last)return true;
return Q.size>=2&&items.some((t)=>{const T=numsOf(t);return[...Q].every((x)=>T.has(x));});
}

const scratchHtml=()=>`<button type="button" class="btn-ghost small scratch-btn" id="scrbtn">✏️ Brouillon</button>
  <div class="scratch" id="scr" hidden><canvas aria-label="Brouillon : écris avec le doigt"></canvas><div class="row"><button type="button" class="btn-ghost small" id="scrclr">Effacer</button><button type="button" class="btn-ghost small" id="scrclose">Fermer</button></div></div>`;
function bindScratch(S){
const btn=document.getElementById("scrbtn"),box=document.getElementById("scr");
if(!btn||!box)return;
const cv=box.querySelector("canvas");let ctx=null,down=false,used=false;
const setup=()=>{
const r=cv.getBoundingClientRect(),k=window.devicePixelRatio||1;
cv.width=r.width*k;cv.height=r.height*k;ctx=cv.getContext("2d");ctx.scale(k,k);
ctx.lineWidth=2.4;ctx.lineCap="round";ctx.lineJoin="round";ctx.strokeStyle=getComputedStyle(document.body).color;
};
const pos=(e)=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top];};
cv.addEventListener("pointerdown",(e)=>{down=true;cv.setPointerCapture(e.pointerId);const[x,y]=pos(e);ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+0.1,y+0.1);ctx.stroke();if(!used&&S){used=true;sigAide(S,"b");}});
cv.addEventListener("pointermove",(e)=>{if(!down)return;const[x,y]=pos(e);ctx.lineTo(x,y);ctx.stroke();});
["pointerup","pointercancel"].forEach((t)=>cv.addEventListener(t,()=>(down=false)));
btn.onclick=()=>{box.hidden=!box.hidden;btn.textContent=box.hidden?"✏️ Brouillon":"✏️ Cacher le brouillon";if(!box.hidden&&!ctx)setup();};
document.getElementById("scrclr").onclick=()=>{if(ctx)ctx.clearRect(0,0,cv.width,cv.height);};
document.getElementById("scrclose").onclick=()=>btn.onclick();
}

function sessionKeep(){
if(!session||session.weekly||session.dig)return;
state.resume={date:day(),s:{...session,ids:[...(session.ids||[])],remed:[...(session.remed||[])]}};save();
}
function resumeCard(){
const r=state.resume;
if(!r||r.date!==day()||!r.s||!r.s.answered||r.s.i>=r.s.plan.length)return"";
return`<div class="card stack resume-card"><div class="eyebrow">⏸ Séance en cours</div><p>Ta séance s'était arrêtée à l'étape <b>${sessStep(r.s).pos} sur ${sessStep(r.s).total}</b>.</p>
    <div class="row"><button class="btn-primary" id="resgo">Reprendre ma séance</button><button class="btn-ghost small" id="resno">Abandonner</button></div></div>`;
}
function resumeSession(){
const r=state.resume;if(!r)return;
session={...r.s,ids:new Set(r.s.ids||[]),remed:new Set(r.s.remed||[]),start:Date.now(),pinged:true};
nextQuestion();
}
function nextQuestion(redo){
if(!redo)sessionKeep();
if(!redo&&session.i===0&&!session.pinged){session.pinged=true;ping("start",sessionInfo());}

if(!redo&&session.i>=session.plan.length)return screenSummary();
const raw=redo?redo.id:session.plan[session.i],forceProb=String(raw).startsWith("PROB:");
const parts=String(raw).split("|"),id=forceProb?raw.slice(5):parts[0],kind=redo?redo.kind:parts[2];

if(!Chap.ok([id]))return Chap.need([id].concat(redo?[]:session.plan.slice(session.i).map((e)=>String(e).replace(/^PROB:/,"").split("|")[0])),()=>nextQuestion(redo));

const level=parts[2]==="drill"?1:parts[1]?+parts[1]:undefined;
const ns=state.notions[id];

if(!redo&&session.visu&&!session.visuDone&&session.i===0){
session.visuDone=true;const st=sessStep(session),nq=session.plan.length;
return visuFull(session.visu.anim,{page:true,eyebrow:"🎬 Visualisation · étape 1 sur "+st.total+`<span class="pbar" aria-hidden="true"><i style="width:0%"></i></span>`,
go:"À moi : "+plur(nq,"question","questions"),onGo:()=>nextQuestion()});
}







const due=!redo&&!session.ctest&&!session.carnet&&!session.prep&&!forceProb&&session.fmt!=="auto"&&!session.noLesson&&ns&&Engine.lessonDue(state,id)



&&!session.weekly&&!session.dig;
if(due&&!session.lessonDone&&(session.lessonAt==null||session.lessonAt===session.i)){
state.notions[id].lessonSeen=true;session.lessonDone=true;session.lessonAt=session.i;save();
const st=sessStep(session);
return screenLesson(id,()=>{session.lessonShown=id;nextQuestion();},false,true,{short:true,
eyebrow:(newNotion(id)?"Nouvelle notion":"Leçon")+" · étape "+(session.lessonAt+1)+" sur "+st.total+`<span class="pbar" aria-hidden="true"><i style="width:${Math.round((session.lessonAt/ st.total)*100)}%"></i></span>`});
}


if(due&&session.lessonDone&&Engine.lessonFirst(state,id)&&!ns.seen){const sw=Engine.swapLesson(state,session.plan,session.i);if(sw){session.plan[session.i]=sw;return nextQuestion();}}


const easy=!redo&&!session.weekly&&!session.dig&&!forceProb&&session.lessonShown===id&&!session.eased;
if(easy)session.eased=true;



const bigRedo=!!(redo&&redo.parts&&(session.weekly||session.dig));
let q=bigRedo?probAgain(redo):redo?Engine.make(state,id,redo.d===4?4:Math.max(1,redo.d-1)):(session.dig&&Engine.digQuestion(state,session.dig))||Engine.make(state,id,session.weekly||session.dig||forceProb?4:easy?1:level,undefined,!session.weekly&&!session.dig&&!forceProb);



if(!redo&&kind==="drill")for(let k=0;k<20&&q&&!Engine.isDrill(q);k++)q=Engine.make(state,id,1,undefined,true);

if(!redo&&kind==="carnet"&&parts[3])q=carnetJumelle(parts[3],id,level||q.d,q);
if(!redo&&kind==="cause"){const re=(CAUSES[parts[3]]||[])[5];for(let k=0;k<40&&re&&q&&!re.test(q.ctx||"");k++)q=Engine.make(state,id,1);}
if(!redo&&session.ctest&&session.ctest.forms&&session.ctest.forms[id]){const F=session.ctest.forms[id];for(let k=0;k<60&&q&&!ctxOk(F,q.ctx);k++)q=Engine.make(state,id,level);}


if(!redo&&session.ctest&&q){
const F=session.ctest.forms&&session.ctest.forms[id],key=(x)=>id+"|"+(x.ctx||qForm(x).replace(/\b(?:double|triple|quadruple|quintuple|moitié|tiers|quart)\b/g,"#"));
const used=(session.ctest.used=session.ctest.used||[]);
for(let k=0;k<40&&used.includes(key(q));k++){const q2=Engine.make(state,id,level);if(q2&&(!F||ctxOk(F,q2.ctx)))q=q2;}
used.push(key(q));
}



if(!redo&&session.weekly){const wq=Engine.weeklyQuestion(state);if(wq&&wq.id===id)q=wq;}
if(!redo&&session.weekly)for(let k=0;k<20&&q&&q.d!==4;k++)q=Engine.make(state,id,4,undefined,false);


if(!redo&&session.lessonShown===id){const lv=q&&q.d?q.d:easy?1:level;for(let k=0;k<40&&q&&lessonEcho(id,q);k++)q=Engine.make(state,id,lv);}
if(!redo&&mixOn())for(let k=0;k<30&&q&&Engine.mixHint(q);k++)q=Engine.make(state,id,q.d);





if(redo&&redo.d>1&&redo.d<4&&q){
const W=(t)=>new Set((String(t).replace(/\\\(.*?\\\)|<[^>]*>/g," ").toLowerCase().match(/\p{L}{4,}/gu)||[]));
const R0=W(redo.q),near=(x)=>(x.ctx&&x.ctx===redo.ctx?100:0)+[...W(x.q)].filter((w)=>R0.has(w)).length;
for(let k=0,best=near(q);k<9&&best<100;k++){const c=Engine.make(state,id,redo.d-1);if(c&&c.q!==redo.q&&near(c)>best){q=c;best=near(c);}}
}







if(!redo&&q&&session.replayQ&&session.replayAt===session.i){
const R=session.replayQ,nb=(x)=>(String(x.q).replace(/<[^>]*>/g,"").match(/\d/g)||[]).length,n0=nb(R),
sc=(x)=>(x.q===R.q||x.parts?-1e4:(x.ctx&&x.ctx===R.ctx?1e3:0)-nb(x)+(nb(x)<=n0?100:0));
let best=sc(q);
for(const lv of[level,R.d])for(let k=0;k<12&&best<1e3&&lv;k++){let c=null;try{c=Engine.make(state,id,lv,1+Math.floor(Math.random()*999983));}catch(e){}if(c&&sc(c)>best&&(lv===level||nb(c)<=n0)){q=c;best=sc(c);}}
for(let k=0;k<12&&best>=1e3;k++){let c=null;try{c=Engine.make(state,id,q.d,1+Math.floor(Math.random()*999983));}catch(e){}if(c&&sc(c)>best){q=c;best=sc(c);}}
}
if(redo){for(let k=0;k<12&&!bigRedo&&q&&q.q===redo.q;k++)q=Engine.make(state,id,redo.d===4?4:Math.max(1,redo.d-1));
if(!q||q.q===redo.q){toast("Pas d'autre version de ce problème pour l'instant : on continue.");session.i++;return nextQuestion();}}


if(!redo&&!forceProb&&kind==="drill"&&!Engine.isDrill(q)){
const q2=Engine.makeDrill(state,id);
if(q2)q=q2;


else if(session.lessonShown!==id&&(session.drillSwap=(session.drillSwap||0)+1)<=8){
const ex=new Set([...session.plan.map((e)=>String(e).split("|")[0]),id]),sw=Engine.planSlots(state,["drill"],{exclude:ex})[0];
if(sw){session.plan[session.i]=sw;return nextQuestion();}
}
}


if(!redo&&!forceProb&&session.fmt==="defi"&&level===4&&q&&q.d!==4&&(session.defiSkip=[...(session.defiSkip||[]),id]).length<=4){
const sw=Engine.planSlots(state,["defi4"],{exclude:new Set(session.defiSkip)})[0];
if(sw&&sw.split("|")[1]==="4"){session.plan[session.i]=sw;return nextQuestion();}
}


if(!redo&&q&&session.lessonShown===id&&lessonEcho(id,q)){
for(let k=0;k<60;k++){
const c=kind==="drill"&&k<20?Engine.makeDrill(state,id):Engine.make(state,id,Math.min(4,(q.d||level)+(k>=40?1:0)));
if(c&&!lessonEcho(id,c)){q=c;break;}
}
}
q.kind=kind;
const ST=sessStep(session),nTxt=ST.pos+" sur "+ST.total;



if(session.lessonShown===id&&newNotion(id))session.newLab=id;
const fmtLab=session.fmt&&FORMATS[session.fmt]?(session.lessonShown===id&&session.newLab===id?"Nouvelle notion":FORMATS[session.fmt].label):"";
const qOpt={
track:sessionInfo().fmt||"seance",redo:!!redo,





noRedo:!!redo||session.fmt==="auto"||Engine.struggling(state),
mix:mixOn(),
sub:session.ctest?session.ctest.label:"",


eyebrow:((s)=>s+(ST.total>1&&!session.weekly?`<span class="pbar" aria-hidden="true" data-done="${Math.round((Math.min(ST.pos,ST.total)/ ST.total)*100)}"><i style="width:${Math.round((Math.min(ST.pos-1,ST.total)/ ST.total)*100)}%"></i></span>`:""))((session.carnet?"À polir · "+nTxt:session.free?SEANCE_LABEL+" · "+nTxt:session.dig?"⛏️ La mine · creuser encore":session.weekly?"⛏️ La mine · problème de la semaine":session.ctest?"Me tester · "+nTxt:session.prep?"Révision de l'évaluation · "+nTxt:ST.total===1?(fmtLab||"Question du jour"):(fmtLab?fmtLab+" · ":"")+nTxt)+(kind&&KIND_LABEL[kind]&&!(session.fmt&&FORMATS[session.fmt]&&FORMATS[session.fmt].slots.every((x)=>x.replace(/\d+$/,"")===kind))?" · "+KIND_LABEL[kind]:"")+(ns&&!session.prep&&kind!=="cause"&&!Engine.isRecent(state,id)?" · 🔙 Rappel":"")+(redo||(session.replayQ&&session.replayAt===session.i)?" · nouvelles valeurs":"")),


onGuided:(delta)=>{
if(redo||session.weekly)return;
const back=Engine.eloRefund(state,delta),yp=ypAdd(state,1);
session.ypg=(session.ypg||0)+yp;session.rebuilt=(session.rebuilt||0)+1;save();
if(back||yp)toast("🪜 Tu as reconstruit la solution"+(yp?" : +1 pépite":"")+".");
},
onDone:(res)=>{
const sc=Engine.record(state,id,q.d,res.tries,res.solved,res.partial,q);

if(kind==="cause"){if(!redo)(state.carnet||[]).forEach((x)=>{if(x.ck===parts[3])x.cq=1;});}
else if((session.carnet||kind==="carnet")&&!redo){const r=carnetResult(id,q.d,res.solved&&res.tries===1);if(r==="efface"){session.fixedN=(session.fixedN||0)+1;session.ypg=(session.ypg||0)+ypAdd(state,YP.carnet);toast("✨ Polie ! Une pépite de plus ✓",2200,"shine");}else if(r==="encore")toast("✨ 1 réussite sur 2 : encore une, du premier coup, et elle est polie.",4000);else if(r==="rate")toast("✨ Pas encore polie : il faut "+carnetRule()+".",4000);}
else if(!res.solved&&!q.parts&&!session.weekly&&carnetAdd(id,q.d,q.code,res.diag,res.ans,res.ck)&&(session.carnetNew=[...(session.carnetNew||[]),id]))toast("✨ Pépite brute : rangée dans « À polir », tu pourras la refaire.");



else if(res.solved&&res.tries===1&&!q.parts&&!session.weekly&&!redo&&!(session.replayQ&&session.replayAt===session.i)&&!(session.carnetNew||[]).includes(id)){const k=carnetSessionOk(id,q.d);if(k){session.fixedN=(session.fixedN||0)+k;session.ypg=(session.ypg||0)+ypAdd(state,YP.carnet*k);toast("✨ Polie ! "+(k>1?k+" pépites polies":"Une pépite de plus")+" ✓",2200,"shine");}}



const replay=!redo&&!session.replayUsed&&!session.weekly&&!session.prep&&!session.carnet&&!session.ctest&&session.fmt!=="auto"&&!q.parts&&!(res.solved&&res.tries===1)
&&Engine.replayNext(state,session.plan,session.i,id,q.d,kind,session);
if(replay){session.replayWas=session.plan[session.i+1];session.plan[session.i+1]=replay;session.replayUsed=true;session.replayAt=session.i+1;session.replayQ={q:q.q,ctx:q.ctx,d:q.d};}

if(!replay&&!session.weekly&&!session.prep&&!session.carnet&&sc<0.5){
session.remed=session.remed||new Set();

const p=!session.remed.has(id)&&session.i+1<session.plan.length&&Engine.remediation(state,id);
if(p){session.remed.add(id);session.plan[session.i+1]=p+"|1|rem";}
}



if(!redo)session.failRun=res.solved&&res.tries===1?0:(session.failRun||0)+1;
if(!redo&&!replay&&!session.easeUsed&&!session.weekly&&!session.prep&&!session.carnet&&!session.ctest&&session.failRun>=2&&session.i+1<session.plan.length){const e2=Engine.easeNext(state,session.plan,session.i,id,q.d);if(e2){session.plan[session.i+1]=e2;session.easeUsed=true;}}


const w=redo?0:res.dontKnow?0.4:1;
res.delta=w?Engine.updateElo(state,id,q.d,sc,w):0;

session.ypg=(session.ypg||0)+ypAdd(state,ypPoints(q.d,res,!!redo));
if(session.weekly&&res.solved&&!redo){const wb=ypAdd(state,YP.weekly,"w");session.ypg+=wb;session.wkBonus=wb?"ok":"deja";}
session.score+=sc;session.answered++;if(!res.dontKnow)session.tried=(session.tried||0)+1;session.ids.add(id);if(res.solved)session.solvedN=(session.solvedN||0)+1;if(res.solved&&res.tries===1)session.firstN=(session.firstN||0)+1;
if(res.parts){session.parts=[(session.parts?session.parts[0]:0)+res.parts[0],(session.parts?session.parts[1]:0)+res.parts[1]];session.nP=(session.nP||0)+1;}
session.res=session.res||{};const rr=(session.res[id]=session.res[id]||{n:0,ok:0});rr.n++;if(res.solved)rr.ok++;
const fil0=(state.streak&&state.streak.count)||0;
if(session.dig&&!redo)Engine.digNote(state,session.dig);
if(!session.dig&&Engine.finishDay(state,1,sc,!res.dontKnow||res.tries>0)==="joker")toast("🛡️ Joker de filon utilisé : ton filon continue !");save();
if(((state.streak&&state.streak.count)||0)>fil0){session.filonUp=true;flameChip=true;}
return res.delta;
},
onNext:(wantRedo)=>{

if(wantRedo&&!redo&&session.replayQ&&session.replayAt===session.i+1){session.plan[session.i+1]=session.replayWas;session.replayQ=null;}
if(wantRedo)return nextQuestion(q);session.i++;nextQuestion();},

onNotYet:session.weekly||session.dig||session.prep||session.carnet?null:()=>{Engine.notYet(state,id);save();toast("Noté : cette notion reviendra dans quelques semaines.");session.i++;nextQuestion();},

onEasy:session.weekly||session.dig||session.carnet||(session.skips||0)>=3?null:()=>{
session.skips=(session.skips||0)+1;
const r=Engine.tooEasy(state,id,q.d,kind);
vote(q.code,"facile");
session.ids.add(id);
if(r.next&&!redo)session.plan[session.i]=r.next;else session.i++;
save();
toast(r.next?"Noté : on monte d'un cran.":"Noté, on passe à la suite.");
nextQuestion();
},
};



const exCtx={kind,fmt:session.fmt,weekly:!!session.weekly,ctest:!!session.ctest,prep:!!session.prep,redo:!!redo,shown:session.exN||0,lessonShown:session.lessonShown,replay:!redo&&session.replayAt===session.i&&!!session.replayQ};
let exStep=Engine.exampleStep(state,id,q,exCtx);
const twin=exStep?Engine.exampleTwin(state,id,q):null;
if(!twin)exStep=0;else if(exStep===2&&!Engine.exampleCut(twin))exStep=1;
if(!exCtx.weekly&&!exCtx.ctest&&!exCtx.prep&&!q.parts&&q.sol)qOpt.example=()=>Engine.exampleTwin(state,id,q);
const od=qOpt.onDone;
qOpt.onDone=(res)=>{const r=od(res);Engine.exampleResult(state,id,exStep,!!(res.solved&&res.tries===1),exCtx);save();return r;};
if(exStep){session.exN=(session.exN||0)+1;qOpt.sub="À toi, avec d'autres nombres.";qOpt.exStep=exStep;return screenExample(twin,exStep,qOpt.eyebrow,()=>renderQuestion(q,qOpt));}
renderQuestion(q,qOpt);
}



const KEYS=["7","8","9","/","(",")","⌫","4","5","6","*","^","√","π","1","2","3","-","x","y","=","0",",","+",";","⌨"];



const isTerm=(v)=>{const m=String(+(+v).toPrecision(15)).match(/^-?\d+(?:\.(\d+))?(?:e([+-]\d+))?$/);return!!m&&(m[1]||"").length-(+m[2]||0)<=8;};
function exactNote(spec,text){
if(!spec)return"";
const t=text||"",notes=[];

if(spec.kind==="set"&&!/« ; »|sépare/i.test(t))notes.push("Plusieurs solutions : sépare-les par « ; ».");

if((spec.kind==="set"||spec.kind==="solset")&&!/∅/.test(t)&&!notes.some((n)=>/∅/.test(n)))notes.push(/aucune/i.test(t)?"« aucune » : touche ∅ du clavier.":"Pas de solution : touche ∅ (ou écris « aucune »).");
if(spec.kind==="solset"&&!/intervalle|« x|aucune|∅/i.test(t))notes.push(notes.some((n)=>/∅/.test(n))?"Réponds avec des intervalles (par exemple ]-∞ ; 2] ∪ [5 ; +∞[) ou « x ≥ 3 ».":"Réponds avec des intervalles (par exemple ]-∞ ; 2] ∪ [5 ; +∞[), « x ≥ 3 », ou ∅ (« aucune ») s'il n'y a pas de solution.");

if(spec.kind==="solset"&&spec.ivs.some(([lo,,hi])=>!isFinite(lo)||!isFinite(hi)))notes.push("Infini : touche ∞ du clavier de l'app (−∞ : touche − puis ∞), ou tape « inf ».");

if(!spec.round&&!spec.plain&&!spec.sci&&!spec.pow&&!/exact|fraction|arrondi|au centième|au dixième|notation scientifique|puissance de 10/i.test(t)){
const vals=spec.kind==="value"?[spec.value]:spec.kind==="set"||spec.kind==="pair"?spec.values:[];
if(vals.some((v)=>isFinite(v)&&!isTerm(v)))notes.push(vals.some((v)=>isFinite(v)&&!isTerm(v)&&niceQ(v/ Math.PI))?"Réponse exacte attendue (avec la touche π), pas d'arrondi.":"Réponse exacte attendue : fraction ou racine, pas d'arrondi.");
}
return notes.join(" ");
}

const SET_KEYS=["7","8","9","-","+","/","⌫","4","5","6","[","]",";","∞","1","2","3","x","<",">","∪",
"0",",","≤","≥","≠","=","ℝ \\ {|}","ℝ","∅","√","⌨"];
const KEY_LABEL={"sin(|)":"sin","cos(|)":"cos","tan(|)":"tan","sin⁻¹(|)":"sin<sup>−1</sup>","cos⁻¹(|)":"cos<sup>−1</sup>","tan⁻¹(|)":"tan<sup>−1</sup>","*":"×","ℝ \\ {|}":"ℝ∖{ }","ln(|)":"ln","e^(|)":"e<sup>x</sup>","log(|)":"log","10^(|)":"10<sup>x</sup>"};

const KEY_SUB={"/":"fraction","⌨":"clavier","^":"puissance"};
const KEY_NAME={"sin(|)":"sinus d'un angle en degrés","cos(|)":"cosinus d'un angle en degrés","tan(|)":"tangente d'un angle en degrés","sin⁻¹(|)":"angle dont on connaît le sinus, en degrés","cos⁻¹(|)":"angle dont on connaît le cosinus, en degrés","tan⁻¹(|)":"angle dont on connaît la tangente, en degrés","ln(|)":"logarithme naturel","e^(|)":"exponentielle","log(|)":"logarithme de base 10","10^(|)":"puissance de 10","∛":"racine cubique","/":"barre de fraction","⌨":"afficher le clavier du téléphone","^":"puissance","⌫":"effacer","%":"pour cent","√":"racine carrée","*":"fois",";":"séparer deux réponses","∪":"union","∞":"infini","∅":"aucune solution",

"-":"moins","+":"plus","(":"parenthèse ouvrante",")":"parenthèse fermante","[":"crochet ouvrant","]":"crochet fermant","<":"plus petit que",">":"plus grand que",
"≤":"plus petit ou égal","≥":"plus grand ou égal","≠":"différent de","=":"égal","π":"pi","ℝ":"ensemble des réels","ℝ \\ {|}":"réels privés de",",":"virgule"};

const KEY_SUB_C={"^":"puiss."};
const keyIn=(k)=>(KEY_LABEL[k]||k)+(KEY_SUB[k]?`<small class="k-sub">${KEY_SUB_C[k]?`<span class="ks-l">${KEY_SUB[k]}</span><span class="ks-c">${KEY_SUB_C[k]}</span>`:KEY_SUB[k]}</small>`:"");
const keyAttr=(k)=>{const n=KEY_NAME[k]&&(isFR()?frWords(KEY_NAME[k]):KEY_NAME[k]);return n?` title="${n}" aria-label="${n}"`:"";};
const keyBtn=(k,narrowKb)=>`<button type="button" class="${/^[\d,]$/.test(k)?"":"k-op"}${k==="0"||(k==="⌨"&&!narrowKb)||k==="ℝ \\ {|}"?" k-wide":""}" data-k="${esc(k)}"${keyAttr(k)}>${keyIn(k)}</button>`;
const isSetSpec=(spec)=>!!spec&&(spec.kind==="solset"||spec.kind==="ineq");


const niceQ=(x)=>{if(!isFinite(x)||Math.abs(x)<1e-3)return false;for(let d=1;d<=12;d++)if(Math.round(x*d)!==0&&Math.abs(x*d-Math.round(x*d))<1e-6)return true;return false;};


const exactKeys=(spec)=>{const v=spec.value;if(!isFinite(v)||(!spec.radical&&!spec.pi&&isTerm(v)))return[];if(!spec.radical&&!spec.pi&&niceQ(v))return[];const pi=spec.pi||niceQ(v/ Math.PI),root=spec.radical||!pi;return[...(root?["√"]:[]),...(pi?["π"]:[])];};
const numKeys=(spec)=>{const ex=exactKeys(spec).concat(spec.pow?["^"]:[],spec.pctOk||spec.pctIn?["%"]:[]);return["7","8","9","⌫","4","5","6","-","1","2","3","/","0",",",...ex,"⌨"]
.map((k)=>`<button type="button" class="${/^[\d,]$/.test(k)?"":"k-op"}${k==="0"&&!ex.length?" k-wide":""}" data-k="${esc(k)}"${keyAttr(k)}>${keyIn(k)}</button>`).join("");};




let KP_TXT="";
const keyCase=(v)=>{if(!/^[a-z]$/.test(v))return v;const m=(KP_TXT.match(/\\\(.*?\\\)/g)||[]).join(" ").replace(/\\[a-zA-Z]+/g," "),has=(c)=>new RegExp("(^|[^A-Za-z])"+c+"(?![A-Za-z])").test(m);
return has(v.toUpperCase())&&!has(v)?v.toUpperCase():v;};
const keyLetters=(spec)=>{let L=[];try{if(spec&&spec.kind==="expr")L=[...Expr.vars(Expr.parse(spec.expr))].sort().map(keyCase);}catch(e){}if(!L.length||(L.length<=2&&L.every((v)=>v==="x"||v==="y")))return KEYS;const k=KEYS.slice();k[k.indexOf("x")]=L[0];k[k.indexOf("y")]=L[1]||(L[0]==="x"?"y":"x");if(L[2])k[k.indexOf("=")]=L[2];if(L[3])k[k.indexOf(";")]=L[3];return k;};





const CALC_KEYS=["7","8","9","/","(",")","4","5","6","*","^","⌫","1","2","3","-","√","π","0",",","+","⌨"];
const isCalcSpec=(spec)=>!!spec&&spec.kind==="value"&&!spec.final;

const choixKeys=(n,z)=>[...Array(n).keys()].map((i)=>String(z?i:i+1)).concat(["⌫"]).map((k)=>`<button type="button" class="${k==="⌫"?"k-op":""}" data-k="${k}"${keyAttr(k)}>${keyIn(k)}</button>`).join("");



const TRIG_KEYS=["sin(|)","cos(|)","tan(|)","sin⁻¹(|)","cos⁻¹(|)","tan⁻¹(|)"];
const keysFor=(spec)=>(spec&&spec.trigKeys&&isCalcSpec(spec)&&!spec.choix?TRIG_KEYS.map((k)=>keyBtn(k,true).replace('class="k-op','class="k-op k-trig')).join(""):"")
+keysCalc(spec);
const keysCalc=(spec)=>(spec&&spec.choix?choixKeys(spec.choix,spec.choix0):spec&&spec.final?numKeys(spec):isSetSpec(spec)?SET_KEYS.map((k)=>keyBtn(k)).join("")
:isCalcSpec(spec)?(spec.lnKeys||spec.logKeys?CALC_KEYS.slice(0,-1).map((k)=>(spec.lnKeys&&spec.logKeys&&k==="π"?"e^(|)":k)).concat(spec.lnKeys&&spec.logKeys?["ln(|)","log(|)","⌨"]:spec.logKeys?["log(|)","10^(|)","⌨"]:["ln(|)","e^(|)","⌨"]).map((k)=>keyBtn(k,true).replace(" k-wide","")):spec.pctOk?CALC_KEYS.slice(0,-1).concat(["%","⌨"]).map((k)=>keyBtn(k,true)):CALC_KEYS.map((k)=>keyBtn(k))).join("")
:spec&&spec.kind==="set"?keyLetters(spec).flatMap((k)=>(k==="⌨"?["∅",k]:[k])).map((k)=>keyBtn(k,true)).join(""):cubeKeys(spec,keyLetters(spec)).map((k)=>(spec&&spec.lnKeys?{"π":"e^(|)","y":"ln(|)"}[k]||k:spec&&spec.logKeys?{"π":"10^(|)","y":"log(|)"}[k]||k:k))


.map((k)=>(spec&&spec.fnTrig?{"=":"sin(|)",";":"cos(|)",...(spec.lnKeys||spec.logKeys?{}:{"y":"tan(|)"})}[k]||k:k))
.map((k)=>(spec&&spec.fnTrig&&/^(sin|cos|tan)\(/.test(k)?keyBtn(k).replace('class="','class="k-trig ').replace(/ d'un angle en degrés/,""):keyBtn(k))).join(""));


function cubeKeys(spec,K){return spec&&spec.kind==="expr"&&/\^\(1\/3\)|cbrt|∛/.test(String(spec.expr||""))?K.map((k)=>(k==="√"?"∛":k)):K;}
const kpKind=(spec)=>(spec&&spec.choix?"k-choix":spec&&spec.final?"k-num":isSetSpec(spec)?"k-set":isCalcSpec(spec)?"k-calc":spec&&spec.kind==="set"?"k-list":"");
const kpKey=(spec)=>{const kind=kpKind(spec);return kind+(spec&&spec.trigKeys&&isCalcSpec(spec)?"t":"")+(spec&&spec.fnTrig?"f":"")+(spec&&spec.lnKeys?"l":"")+(spec&&spec.logKeys?"g":"")+(spec&&spec.pctOk?"%":"")+(spec&&spec.choix?spec.choix+(spec.choix0?"z":""):"")+(kind==="k-num"&&exactKeys(spec).length?"r":"")+(kind==="k-num"&&spec.pow?"p":"");};


const kpMode=(spec)=>{if(!spec||spec.kind!=="value"||spec.choix)return"";
const m=spec.final?"🔢 Résultat seul (pas d'opérations)":"🧮 Calcul accepté",x=spec.exact?" · valeur exacte":spec.trigKeys&&!spec.final?" · angles en degrés":"";
return`<p class="kp-mode small muted">${m}${x}</p>`;};
const keypadHtml=(spec)=>{const kind=kpKind(spec);return`${kpMode(spec)}<div class="keypad${kind?" "+kind:""}" id="kp" data-kind="${kpKey(spec)}">${keysFor(spec)}</div>`;};

function typeKey(inp,k){
const s=inp.selectionStart??inp.value.length,e=inp.selectionEnd??inp.value.length;
if(k==="⌫"){const a=s===e?Math.max(0,s-1):s;inp.value=inp.value.slice(0,a)+inp.value.slice(e);inp.setSelectionRange(a,a);return;}
const at=k.indexOf("|"),t=k.replace("|",""),c=s+(at>=0?at:t.length);
inp.value=inp.value.slice(0,s)+t+inp.value.slice(e);inp.setSelectionRange(c,c);
}

function previewHtml(v,spec){
if(isSetSpec(spec)){
const ivs=SolSet.parse(v).slice().sort((x,y)=>x[0]-y[0]);

const holes=ivs.length&&ivs[0][0]===-Infinity&&ivs[ivs.length-1][2]===Infinity&&ivs.every((x,i)=>!x[1]&&!x[3]&&(i===0||x[0]===ivs[i-1][2]))?ivs.slice(1).map((x)=>x[0]):null;
const nt=(x)=>SolSet.show([[x,true,x,true]]).replace(/^\\\{|\\\}$/g,"");
return"\\(S = "+(holes?"\\mathbb{R}"+(holes.length?" \\setminus \\{"+holes.map(nt).join(" ; ")+"\\}":""):SolSet.show(ivs))+"\\)";
}

if(spec&&spec.kind==="set"&&NONE_RE.test(v))return"\\(S = \\varnothing\\)";
const t=Expr.parse(spec&&spec.kind==="set"?setInput(v):v,spec&&spec.trigKeys?{deg:true}:undefined),val=Expr.vars(t).size||t.t==="list"?"":Expr.evaluate(t);

const plain=/^-?\d+([.,]\d+)?$/.test(v.replace(/\s|'/g,""));
return"\\("+Expr.tex(t)+"\\)"+(val!==""&&isFinite(val)&&!plain&&!(spec&&(spec.final||spec.sci))?`<span class="val">≈ ${String(+val.toPrecision(8)).replace(".",",")}</span>`:"");
}
function previewOf(inp,prev,spec){
const v=inp.value.trim();
if(!v){prev.innerHTML="";return;}


if(/^-?\d+([.,]\d+)?$/.test(v.replace(/\s|'/g,""))&&!isSetSpec(spec)){prev.innerHTML="";return;}
try{prev.innerHTML=previewHtml(v,spec);typeset(prev);}catch(e){prev.innerHTML=`<span class="err">${esc(e.message)}</span>`;}
}




const KP_GUARD={moved:0};
window.addEventListener("scroll",()=>{if(app.querySelector("#kp"))KP_GUARD.moved=performance.now();},{passive:true});
function kpWatch(){
const kp=app.querySelector("#kp");if(!kp||!window.requestAnimationFrame)return;

let y=kp.getBoundingClientRect().top,t0=performance.now();
const tick=()=>{
if(!kp.isConnected||performance.now()-t0>4000)return;
const y2=kp.getBoundingClientRect().top;
if(Math.abs(y2-y)>2){KP_GUARD.moved=performance.now();y=y2;}
requestAnimationFrame(tick);
};
requestAnimationFrame(tick);
}
function bindKeypad(getInput,after){
let mode=window.matchMedia("(pointer: fine)").matches?"text":"none";
app.querySelectorAll("input.ans").forEach((i)=>i.setAttribute("inputmode",mode));
KP_GUARD.moved=0;kpWatch();
app.querySelectorAll("#kp button").forEach((b)=>(b.onclick=(e)=>{
const inp=getInput(),k=b.dataset.k;
if(!inp||inp.disabled)return;
if(e&&e.isTrusted&&KP_GUARD.moved&&performance.now()-KP_GUARD.moved<350)return;
if(k==="⌨"){mode=mode==="none"?"text":"none";app.querySelectorAll("input.ans").forEach((i)=>i.setAttribute("inputmode",mode));inp.blur();inp.focus();return;}
typeKey(inp,k);
after(inp);
}));
}



function fbInView(el,ms=60){
setTimeout(()=>{if(!el||!el.isConnected)return;const r=el.getBoundingClientRect();if(r.height&&r.bottom>innerHeight-qbarH())el.scrollIntoView({behavior:"smooth",block:"nearest"});},ms);
}



function ansInView(inp,all){
if(!inp||!inp.isConnected)return;
const vh=(window.visualViewport?visualViewport.height:innerHeight)-qbarH(),r=inp.getBoundingClientRect();
if(all&&imOf(inp)==="none"){
const box=inp.closest(".answer"),b=box?box.getBoundingClientRect():r;


const rc0=document.getElementById("qrecap"),top0=rc0&&!rc0.hidden?rc0.getBoundingClientRect().bottom:0;
if(b.bottom>vh-4){const d=Math.min(b.bottom-vh+12,r.top-top0-8);if(d>4){window.scrollBy({top:d,behavior:"smooth"});return;}}
}
const rc=document.getElementById("qrecap"),top=rc&&!rc.hidden?rc.getBoundingClientRect().bottom:0;
if(r.top<top+4)window.scrollBy({top:r.top-top-12,behavior:"smooth"});
else if(r.bottom>vh-4)inp.scrollIntoView({block:"nearest",behavior:"smooth"});
}
const imOf=(inp)=>inp.getAttribute("inputmode")||"text";


if(window.visualViewport)visualViewport.addEventListener("resize",()=>{
const a=document.activeElement;
if(!a||!a.matches||!a.matches("input.ans, input#ans, textarea"))return;
const r=a.getBoundingClientRect(),vh=visualViewport.height-qbarH();
if(r.bottom>vh-8||r.top<0)a.scrollIntoView({block:"center",behavior:"smooth"});
});


function solStepper(box,btn,steps,onStep,onEnd){
let k=0;
const show=()=>{
if(onStep)onStep(k);
box.insertAdjacentHTML("beforeend",`<div class="gstep"><span class="small muted">Étape ${k+1} sur ${steps.length}</span><div class="sol">${steps[k]}</div></div>`);
typeset(box);k++;
if(k<steps.length){btn.textContent="Voir l'étape suivante ("+(k+1)+" sur "+steps.length+")";if(k>1)fbInView(btn,120);}
else{btn.remove();if(onEnd)onEnd();}
};
btn.onclick=show;show();btn.focus({preventScroll:true});
}


function bindRecap(){
const rc=document.getElementById("qrecap"),qt=app.querySelector(".qtext"),card=app.querySelector(".card");
if(!rc||!qt||!card)return;
const upd=()=>{
if(!rc.isConnected){removeEventListener("scroll",onScroll);return;}
const on=qt.getBoundingClientRect().bottom<0&&card.getBoundingClientRect().bottom>90;
if(rc.hidden===!on)return;
rc.hidden=!on;if(!on){rc.classList.remove("open");rc.setAttribute("aria-expanded","false");}
};
const onScroll=()=>upd();
addEventListener("scroll",onScroll,{passive:true});
rc.onclick=()=>{const o=!rc.classList.contains("open");rc.classList.toggle("open",o);rc.setAttribute("aria-expanded",String(o));};
}






const qbarHtml=(left,right,more)=>`<div class="qbar" id="qbar"><div class="qbar-in"><div class="qbar-l">${more?`<div class="qmore"><button type="button" class="btn-ghost qmore-b" id="qmore" aria-label="Autres choix : pas encore vu, trop facile" aria-haspopup="true" aria-expanded="false">⋯</button><div class="qmenu" id="qmenu" hidden>${more}</div></div>`:""}${left}</div><div class="qbar-r">${right}</div></div></div>`;
function qbarSet(left,right){const b=document.getElementById("qbar");if(!b)return;b.querySelector(".qbar-l").innerHTML=left;b.querySelector(".qbar-r").innerHTML=right;}
const qbarH=()=>{const b=document.getElementById("qbar");return b&&b.isConnected&&b.getClientRects().length&&getComputedStyle(b).position!=="static"?b.getBoundingClientRect().height:0;};
const qmenuShow=(on)=>{const m=document.getElementById("qmenu"),b=document.getElementById("qmore");if(!m||!b)return;m.hidden=!on;b.setAttribute("aria-expanded",String(on));};
function bindQmore(){const b=document.getElementById("qmore");if(b)b.onclick=(e)=>{e.stopPropagation();qmenuShow(document.getElementById("qmenu").hidden);};}

function qmoreTidy(){const m=app.querySelector(".qmore");if(m&&!m.querySelector("#notyet, #easy"))m.remove();}
document.addEventListener("click",(e)=>{if(e.target.closest&&!e.target.closest(".qmore"))qmenuShow(false);});


const avisHtml=(code,lab,up,down)=>`<div class="qfb"><span class="code" title="Code de la question">${code}</span><details class="cmt qfb-d"><summary aria-label="Ton avis : 👍, 👎 ou un commentaire" title="Ton avis sur cette question">💬</summary>
  <div class="vote"><span>${lab} <button data-v="up" aria-label="${up}">👍</button> <button data-v="down" aria-label="${down}">👎</button></span></div>
  <textarea class="cmt-t" maxlength="500" rows="3" placeholder="Un commentaire ? Une erreur, une consigne pas claire, une idée… (n'écris pas ton nom)" aria-label="Ton commentaire"></textarea>
  <div class="spread"><span class="small muted cmt-ok"></span><button class="small cmt-s">Envoyer</button></div></details></div>`;

function renderProblem(q,opt){
const notion=NOTIONS.find((n)=>n.id===q.id);
const code=q.code;
let tries=0,finished=false,active=null,hintsShown=[];
const ok=q.parts.map(()=>false);



const stopHtml=session&&!opt.single?sessStopHtml("pstop"):"";
setTimeout(()=>{const b=document.getElementById("pstop");if(b)b.onclick=sessStop;},0);
h(`<div class="spread">${brand}</div>${stopHtml}<div class="eyebrow">${opt.eyebrow}</div>
  <div class="card pop"><div class="qmeta"><span class="chip">Problème · ${nLabel(notion.id)}</span><span class="tag tag-feuille" title="question à chercher sur papier">📝 Sur ta feuille</span>${""}<span class="dots" title="difficulté"><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i></span></div>
  <div class="qtext">${boldData(q.q)}</div>${q.fig?`<div class="figwrap">${q.fig}</div>`:""}
  ${scratchHtml()}
  ${lessonDetails(q.id,q)}
  ${q.aid?`<p class="small aid-plan">🪜 ${escT(q.aid.plan)}</p>`:""}
  ${q.parts.map((p,i)=>`<div class="answer part" data-i="${i}"><label for="p${i}"><b>${p.label}</b>${exactNote(p.spec,p.label)?` <span class="small muted">${p.spec.kind==="set"?"(« ; » entre les solutions, ∅ s'il n'y en a pas)":"(valeur exacte)"}</span>`:""} <span class="mk" id="mk${i}"></span></label>${q.aid&&q.aid.parts[i]?`<details class="aid small"><summary>Coup de pouce</summary>${escT(q.aid.parts[i])}</details>`:""}
    <input id="p${i}" class="ans" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Ta réponse…" enterkeyhint="${i<q.parts.length-1?"next":"done"}"><div class="preview" id="pv${i}"></div>${i<q.parts.length-1?`<button type="button" class="btn-ghost small next-part" data-i="${i}">partie suivante ↓</button>`:""}</div>`).join("")}
  ${keypadHtml(q.parts[0].spec)}
  <div id="fb" aria-live="polite"></div></div>
  ${qbarHtml('<button class="btn-sec" id="idk">Voir le corrigé</button>','<button class="btn-primary" id="check">Vérifier</button>')}
  <button type="button" class="qrecap" id="qrecap" hidden aria-expanded="false"><span class="qr-tag">📌 Énoncé</span><span class="qr-txt">${boldData(q.q)}</span></button>`);
bindRecap();
const S=opt.track?sigOpen({ev:"q",code,d:q.d,kind:q.kind||"",fmt:opt.track,redo:opt.redo?1:0}):null;
sigWatchLesson(S);pageQ=code;bindScratch(S);
const fb=document.getElementById("fb");
q.parts.forEach((p,i)=>{
const inp=document.getElementById("p"+i),pv=document.getElementById("pv"+i);

inp.onfocus=()=>{
active=inp;
const kp=document.getElementById("kp"),kind=kpKind(p.spec);
if((kp.dataset.kind||"")!==kpKey(p.spec)){
kp.classList.remove("k-set","k-num","k-list","k-calc","k-choix");if(kind)kp.classList.add(kind);
kp.dataset.kind=kpKey(p.spec);kp.innerHTML=keysFor(p.spec);bindKp();}

{const pm=kp.previousElementSibling,mh=kpMode(p.spec),old=pm&&pm.classList.contains("kp-mode")?pm:null;
if(old&&!mh)old.remove();else if(old)old.outerHTML=mh;else if(mh)kp.insertAdjacentHTML("beforebegin",mh);}
placeKp(inp);
};
let tm;inp.oninput=()=>{clearTimeout(tm);tm=setTimeout(()=>previewOf(inp,pv,p.spec),180);};
inp.onkeydown=(e)=>{if(e.key==="Enter"){e.preventDefault();goNext(i);}};
});



const goNext=(i)=>{
if(finished)return;
const n=q.parts.length,L=[...Array(n-1)].map((_,k)=>(i+1+k)%n),j=L.find((k)=>!ok[k]&&!document.getElementById("p"+k).value.trim());
if(j===undefined||(i===n-1&&j<i))return check();
const inp=document.getElementById("p"+j);active=inp;
try{inp.focus({preventScroll:true});}catch(e){}
inp.onfocus();
setTimeout(()=>{const part=inp.closest(".part"),kp=document.getElementById("kp");if(!part)return;const top=part.getBoundingClientRect().top,bot=(kp||part).getBoundingClientRect().bottom,vh=(window.visualViewport?visualViewport.height:innerHeight)-qbarH();
if(top<8||bot>vh-4){window.scrollBy(0,top<8||bot-top>vh-16?top-8:bot-vh+12);KP_GUARD.moved=performance.now();}},60);
};
app.querySelectorAll(".next-part").forEach((b)=>(b.onclick=()=>goNext(+b.dataset.i)));

const placeKp=(inp)=>{const kp=document.getElementById("kp"),part=inp.closest(".part");if(!kp||!part)return;const lab=kp.previousElementSibling&&kp.previousElementSibling.classList.contains("kp-mode")?kp.previousElementSibling:null;if(part.nextElementSibling===(lab||kp))return;if(lab)part.after(lab,kp);else part.after(kp);KP_GUARD.moved=performance.now();kpWatch();setTimeout(()=>kp.scrollIntoView({behavior:"smooth",block:"nearest"}),40);};
active=document.getElementById("p0");
placeKp(active);
if(window.matchMedia("(pointer: fine)").matches)setTimeout(()=>{if(active&&active.isConnected)active.focus({preventScroll:true});},30);
const bindKp=()=>bindKeypad(()=>active,(inp)=>{previewOf(inp,document.getElementById("pv"+inp.id.slice(1)),q.parts[+inp.id.slice(1)].spec);ansInView(inp);});
bindKp();
const end=(giveUp)=>{
finished=true;
app.querySelectorAll("input.ans, #kp button, #check, #idk").forEach((b)=>(b.disabled=true));
app.querySelectorAll(".next-part").forEach((b)=>b.remove());
{const kp=document.getElementById("kp");if(kp)kp.style.display="none";app.querySelectorAll(".card .preview").forEach((x)=>(x.style.display="none"));}
const frac=ok.filter(Boolean).length/ q.parts.length,factor=[1,1,2/ 3,1/ 3][Math.min(tries,3)]||1/ 3;
const score=giveUp&&tries===0?0:Math.round(frac*factor*100)/ 100;
if(S){S.issue=frac===1?(tries===1?"ok1":"ok2"):giveUp&&tries===0?"idk":ok.some(Boolean)?"partiel":"faux";S.essais=tries;S.sec=sigSec(S);}
buzz(frac===1);
const yp0=ypPts();
const delta=opt.onDone({solved:frac===1,tries,partial:score,dontKnow:!!(giveUp&&tries===0),parts:[ok.filter(Boolean).length,q.parts.length]});
if(frac===1)nugFly(active||app.querySelector(".card input.ans")||document.getElementById("check"),ypPts()-yp0);
seanceBarDone();
const d="";
const pSteps=frac<1&&splitSol(q.sol);


const pAns=(sp)=>AnsShow.html(sp);
const missed=q.parts.map((p,i)=>[p,i]).filter(([,i])=>!ok[i]).map(([p,i])=>{const a=pAns(p.spec);return a?`<li>${p.label.replace(/\s*\([^()\\]*\)\s*$/,"")} <span aria-hidden="true">➜</span> <b>${a}</b></li>`:"";}).join("");
fb.innerHTML=`<div class="fb ${frac===1?"ok":giveUp&&tries===0?"idk":"bad"} pop"><div class="spread"><b>${frac===1?(tries===1?"Problème résolu du premier coup !":"Problème résolu."):ok.filter(Boolean).length+" partie(s) juste(s) sur "+q.parts.length+"."}</b>${d}</div>${missed?`<div class="small"><b>Les bonnes réponses</b><ul class="plain p-ans">${missed}</ul></div>`:""}${pSteps?`<div id="ssteps" class="stack"></div><button class="btn-primary" id="solstep">Voir l'étape suivante</button><details class="solfull"><summary>Voir directement la correction</summary><div class="sol">${q.sol}</div></details>`:`<div class="sol">${q.sol}</div>`}</div>
      ${avisHtml(code,"Ce problème était…","Bon problème","Problème à revoir")}`;
qbarSet(frac===1||opt.noRedo?"":'<button class="btn-sec" id="redo">Refaire avec d\'autres valeurs</button>','<button class="btn-primary" id="nx">Continuer</button>');
typeset(fb);
fb.querySelectorAll(".vote button").forEach((b)=>(b.onclick=()=>{vote(code,b.dataset.v);fb.querySelectorAll(".vote button").forEach((x)=>x.setAttribute("aria-pressed",x===b));}));
bindComment(fb,code);
{const t0=performance.now();document.getElementById("nx").onclick=(e)=>{if(e&&e.isTrusted&&performance.now()-t0<400)return;opt.onNext(false);};}
const r=document.getElementById("redo");if(r)r.onclick=()=>{sigAide(S,"x");opt.onNext(true);};
if(pSteps){const sf=fb.querySelector("details.solfull");if(sf)sf.addEventListener("toggle",()=>{if(sf.open)sigAide(S,"s");});solStepper(document.getElementById("ssteps"),document.getElementById("solstep"),pSteps,(k)=>{if(k>0)sigAide(S,"e");},()=>{const sf2=fb.querySelector("details.solfull");if(sf2)sf2.remove();document.getElementById("nx").focus({preventScroll:true});});}
};
const check=()=>{
if(finished)return;
let invalid="";
q.parts.forEach((p,i)=>{
if(ok[i])return;
const v=document.getElementById("p"+i).value.trim();
if(!v)return;
const r=checkAnswer(p.spec,v);
if(r.status==="invalid"||r.status==="form")invalid=r.message||"Réponse illisible.";
else ok[i]=r.status==="correct";
if(S&&!S.rep1&&!ok[i]&&r.status!=="invalid"&&r.status!=="form")S.rep1="p"+(i+1)+":"+sigRep(v);
});
if(invalid){if(S)S.illis=(S.illis||0)+1;fb.innerHTML=`<div class="fb hint pop"><b>Je n'arrive pas à lire une réponse</b><span>${esc(invalid)}</span></div>`;fbInView(fb);return;}
tries++;
q.parts.forEach((p,i)=>{
document.getElementById("mk"+i).textContent=ok[i]?"✓":"✗";
if(ok[i])document.getElementById("p"+i).disabled=true;
});
if(ok.every(Boolean)||tries>=(q.maxTries||3))return end(false);
const nx=ok.findIndex((v)=>!v);if(nx>=0){active=document.getElementById("p"+nx);placeKp(active);}


const L=String.fromCharCode(97+nx),H=(q.hints||[]).map((x)=>String(x));
const tagged=H.find((x)=>x.trim().startsWith(L+")")),free=H.filter((x)=>!/^[a-h]\)/.test(x.trim()));


let nHint=typeof HINTS!=="undefined"&&HINTS[q.id]?plainTeX(HINTS[q.id]):"";

if(nHint&&state.profile.system==="FR"&&horsFRTexte(state.profile.grade,nHint))nHint=typeof HINTS_FR_COL!=="undefined"&&HINTS_FR_COL[q.id]?plainTeX(HINTS_FR_COL[q.id]):"";



const mots=(t)=>new Set((plainTeX(String(t)).toLowerCase().match(/\d{2,}|[a-zàâçéèêëîïôûùüœ]{5,}/g)||[]));
const vise=(()=>{if(nx!==q.parts.length-1||free.length<2)return null;const P=mots(q.parts[nx].label);
const sc=free.map((x)=>[...mots(x)].filter((w)=>P.has(w)).length),m=Math.max(...sc);
return m>0&&sc.filter((v)=>v===m).length===1?free[sc.indexOf(m)]:null;})();
let hint=tagged||(vise&&!hintsShown.includes(vise)?vise:nx===q.parts.length-1&&free.length?free[Math.min(tries-1,free.length-1)]:nHint?nHint:"Partie "+L+") : relis bien ce qui est demandé, et fais un calcul à la fois. Les données utiles sont dans l'énoncé.");


let rappel=false;
if(hintsShown.includes(hint)){const alt=H.filter((x)=>!/^[a-h]\)/.test(x.trim())&&!/(^|\s)[a-h]\)/.test(x.replace(new RegExp("(^|\\s)"+L+"\\)"),""))&&!hintsShown.includes(x)).concat(H.filter((x)=>x.trim().startsWith(L+")")&&!hintsShown.includes(x)))[0];
if(alt)hint=alt;else rappel=true;}
if(!rappel)hintsShown.push(hint);
const hNum=hintsShown.length;
fb.innerHTML=`<div class="fb hint pop"><b>${ok.some(Boolean)?"En partie juste. Continue !":"Pas encore."}</b><span><b>${rappel?"Rappel de l'indice":"Indice "+hNum}</b> · ${escT(hint)}</span>${lcLink(q.id)}</div>`;fbInView(fb,120);
};
document.getElementById("check").onclick=check;
document.getElementById("idk").onclick=()=>{if(!finished)end(true);};
}




const sessStopHtml=(id)=>`<div class="spread"><span></span><button type="button" class="btn-ghost small sess-stop" id="${id}">${session.answered>0?"Terminer ici":"← "+(session.weekly||session.dig?"La mine":"Accueil")}</button></div>`;
function sessStop(){
if(session&&session.answered>0){session.stopped=true;screenSummary();return;}
homeTab=session&&(session.weekly||session.dig)?"prob":"today";session=null;screenHome();
}

function renderQuestion(q,opt){
KP_TXT=String((q&&q.q)||"")+" "+((q&&q.parts)||[]).map((x)=>x.label||"").join(" ");
if(q.parts)return renderProblem(q,opt);
const notion=NOTIONS.find((n)=>n.id===q.id);
const code=q.code;
let tries=0,refus=0,finished=false,inputMode="none";
h(`<div class="spread">${brand}</div>
  ${session&&!opt.single?sessStopHtml("stop"):""}
  ${opt.pause?'<button type="button" class="btn-ghost small" id="qpause">Faire une pause (je reprendrai plus tard)</button>':""}
  <div class="eyebrow">${opt.eyebrow}</div>${opt.sub?`<p class="small eb-sub">${esc(opt.sub)}</p>`:""}
  <div class="card pop"><div class="qmeta"><span class="chip" id="qchip">${opt.mix?"🧠 Révision":nLabel(notion.id)}</span>${q.d>=3?'<span class="tag tag-feuille" title="question à chercher sur papier">📝 Sur ta feuille</span>':""}${rappelDe(notion)||`<span class="dots" title="difficulté">${[1,2,3].map((k)=>`<i class="${k<=q.d?"on":""}"></i>`).join("")}</span>`}</div>${session&&opt.onNotYet&&pasVu(notion.id)?'<div class="pasvu"><span class="tag tag-pasvu">pas encore vu en classe</span></div>':""}
  <div class="qtext">${boldData(q.q)}</div>${exactNote(q.spec,q.q)?`<p class="small muted exact-note">${exactNote(q.spec,q.q)}</p>`:""}${q.fig?`<div class="figwrap">${q.fig}</div>`:""}
  ${scratchHtml()}
  ${opt.single?"":lessonDetails(q.id,q)}
  ${opt.example&&!opt.single?'<div class="ex-inline"><button type="button" class="btn-ghost small ex-btn" id="exbtn">📖 Voir un exemple</button><div id="exbox"></div></div>':""}
  <div class="answer"><input id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" inputmode="none" placeholder="Ta réponse…" aria-label="Ta réponse">
  <div class="preview" id="prev"></div>
  ${keypadHtml(q.choix>1&&q.choix<=9&&q.spec.kind==="value"?{...q.spec,choix:q.choix,choix0:!!q.choix0}:q.spec)}</div>
  <div id="fb" aria-live="polite"></div></div>
  ${qbarHtml('<button class="btn-sec" id="idk">Je ne sais pas</button>','<button class="btn-primary" id="check">Vérifier</button>',opt.onNotYet||opt.onEasy?(opt.onNotYet?'<button type="button" class="btn-sec notyet" id="notyet">Pas encore vu en classe</button>':"")+(opt.onEasy?'<button type="button" class="btn-sec easy" id="easy" title="Passer cette question et monter d\'un cran">Trop facile ⏭</button>':""):"")}`);
const S=opt.track?sigOpen({ev:"q",code,d:q.d,kind:q.kind||"",fmt:opt.track,redo:opt.redo?1:0}):null;
sigWatchLesson(S);pageQ=code;bindScratch(S);
if(opt.exStep)sigAide(S,String(opt.exStep));
{const xb=document.getElementById("exbtn");if(xb)xb.onclick=()=>{
const t=opt.example(),box=document.getElementById("exbox");
if(!t){xb.outerHTML='<p class="small muted">Pas d\'autre exemple pour cette question : essaie, le pas à pas t\'aidera.</p>';return;}
sigAide(S,"v");xb.remove();
box.innerHTML=`<div class="ex-card ex-mini"><div class="ex-head">📖 <b>Exemple</b> <span class="small muted">avec d'autres nombres</span></div>${exampleCard(t)}</div>`;
typeset(box);
};}
if(opt.pause)document.getElementById("qpause").onclick=()=>opt.pause();
const inp=document.getElementById("ans"),prev=document.getElementById("prev"),fb=document.getElementById("fb");


if(window.matchMedia("(pointer: fine)").matches)setTimeout(()=>{if(inp.isConnected&&!inp.disabled)inp.focus({preventScroll:true});},30);
if(window.matchMedia("(pointer: fine)").matches){inp.setAttribute("inputmode","text");inputMode="text";inp.focus();}
let tm;
const showPreview=()=>{
clearTimeout(tm);
tm=setTimeout(()=>{
const v=inp.value.trim();
if(!v){prev.innerHTML="";return;}
try{
prev.innerHTML=previewHtml(v,q.spec);
typeset(prev);
}catch(e){prev.innerHTML=`<span class="err">${esc(e.message)}</span>`;}
},180);
};
inp.oninput=showPreview;
inp.onkeydown=(e)=>{if(e.key==="Enter")check();};
app.querySelectorAll("#kp button").forEach((b)=>(b.onclick=()=>{
const k=b.dataset.k;
if(k==="⌨"){inputMode=inputMode==="none"?"text":"none";inp.setAttribute("inputmode",inputMode);inp.blur();inp.focus();return;}
typeKey(inp,k);
showPreview();ansInView(inp);
}));
if(!window.matchMedia("(pointer: fine)").matches)inp.addEventListener("focus",()=>ansInView(inp,true));
const stopBtn=document.getElementById("stop");
if(stopBtn)stopBtn.onclick=sessStop;

let lastDiag=null,lastAns=null,lastCk=null;
const end=(solved,dontKnow)=>{
finished=true;
if(opt.mix)document.getElementById("qchip").innerHTML=nLabel(notion.id);
inp.disabled=true;
app.querySelectorAll("#kp button, #check, #idk, #notyet").forEach((b)=>(b.disabled=true));
{const xb=document.getElementById("exbtn");if(xb)xb.remove();}

["kp","prev"].forEach((x)=>{const el=document.getElementById(x);if(el)el.style.display="none";});
buzz(solved);
setTimeout(()=>{const f=document.getElementById("fb");if(f&&f.getBoundingClientRect().top>innerHeight*0.75)f.scrollIntoView({behavior:"smooth",block:"start"});},80);
const res={solved,tries,dontKnow,diag:solved?null:lastDiag,ans:solved?null:lastAns,ck:solved?null:lastCk};
if(S){S.issue=solved?(tries===1?"ok1":"ok2"):dontKnow?"idk":"faux";S.essais=tries;S.sec=sigSec(S);}
const yp0=ypPts();
const delta=opt.onDone(res);
if(solved)nugFly(inp,ypPts()-yp0);
seanceBarDone();
if(opt.single){
fb.innerHTML=`<div class="fb ${solved?"ok":dontKnow?"idk":"bad"} pop"><b>${solved?"✓ Juste ! "+pick(PRAISE.filter((x)=>x!=="Juste !")):dontKnow?"D'accord, on s'en occupera. Voici la solution :":"✗ Pas tout à fait. Voici la solution :"}</b>${solved?(q.sol?'<details class="solfull"><summary>Voir la correction</summary><div class="sol">'+q.sol+"</div></details>":""):'<span class="sol">'+q.sol+"</span>"}</div>`;
qbarSet("",'<button class="btn-primary" id="nx">Suivant</button>');
ecranBarApres();
typeset(fb);
{const t0=performance.now();document.getElementById("nx").onclick=(e)=>{if(e&&e.isTrusted&&performance.now()-t0<400)return;opt.onNext();};}
document.getElementById("nx").focus();
return;
}
const d="";

const guided=!solved&&q.guide&&q.guide.length;

const solSteps=!solved&&!guided&&splitSol(q.sol);
fb.innerHTML=`<div class="fb ${solved?"ok":dontKnow?"idk":"bad"} pop"><div class="spread"><b>${solved?(tries===1?pick(PRAISE):"Juste au deuxième essai."):dontKnow?"Voici la méthode.":"Pas cette fois."}</b>${d}</div>
      ${!solved&&lastDiag?`<div class="diag">🔎 ${escT(lastDiag)}${lastCk?`<div class="small">Ça vient de : ${esc(CAUSES[lastCk][3])} ${lcLink(CAUSES[lastCk][2],"📖 Leçon")}</div>`:""}</div>`:""}
      ${guided?`<button class="btn-primary" id="guide">🪜 On le fait ensemble, pas à pas</button><div id="gsteps" class="stack"></div><details class="solfull"><summary>Voir directement la correction</summary><div class="sol">${q.sol}</div></details>`:solSteps?`<div id="ssteps" class="stack"></div><button class="btn-primary" id="solstep">Voir l'étape suivante</button><details class="solfull"><summary>Voir directement la correction</summary><div class="sol">${q.sol}</div></details>`:`<div class="sol">${q.sol}</div>`}</div>
      ${avisHtml(code,"Cette question était…","Bonne question","Question à revoir")}`;

qbarSet(solved||opt.noRedo?"":`<button id="redo" class="${!guided&&!solSteps?"btn-primary":"btn-sec"}">${q.d>1&&q.d<4?"💪 Une plus facile pour repartir":"Refaire avec d'autres valeurs"}</button>`,`<button class="${solved||opt.noRedo?"btn-primary":"btn-sec"}" id="nx">Continuer</button>`);
ecranBarApres();
typeset(fb);
fb.querySelectorAll(".vote button").forEach((b)=>(b.onclick=()=>{vote(code,b.dataset.v);fb.querySelectorAll(".vote button").forEach((x)=>x.setAttribute("aria-pressed",x===b));}));
bindComment(fb,code);
{const t0=performance.now();document.getElementById("nx").onclick=(e)=>{if(e&&e.isTrusted&&performance.now()-t0<400)return;opt.onNext(false);};}
const r=document.getElementById("redo");
if(r)r.onclick=()=>{sigAide(S,"x");opt.onNext(true);};
const sf=fb.querySelector("details.solfull");if(sf)sf.addEventListener("toggle",()=>{if(sf.open)sigAide(S,"s");});


const fold=(box)=>{
const els=[app.querySelector(".card .answer"),fb.querySelector(".fb > .spread"),fb.querySelector(".diag")].filter(Boolean);
els.forEach((e)=>(e.style.display="none"));
app.querySelectorAll(".card details:not(.solfull)").forEach((d)=>(d.open=false));
const lesson=app.querySelector(".card details.lesson, .card .lesson-details");if(lesson)lesson.style.display="none";
const tg=document.createElement("button");
tg.type="button";tg.className="btn-ghost small fold-toggle";tg.textContent="Afficher ma réponse";
tg.onclick=()=>{const show=els[0]&&els[0].style.display==="none";els.forEach((e)=>(e.style.display=show?"":"none"));if(lesson)lesson.style.display=show?"":"none";tg.textContent=show?"Replier ma réponse":"Afficher ma réponse";};
box.parentNode.insertBefore(tg,box);
const qt=app.querySelector(".qtext");if(qt)qt.scrollIntoView({behavior:"smooth",block:"start"});
};
const gb=document.getElementById("guide");
if(gb){gb.onclick=()=>{sigAide(S,"g");gb.remove();fold(document.getElementById("gsteps"));runGuide(q,document.getElementById("gsteps"),(full)=>{if(full&&opt.onGuided)opt.onGuided(delta);const rd=document.getElementById("redo");if(rd){rd.classList.add("btn-primary");rd.textContent=q.d>1&&q.d<4?"À toi : la même, un cran plus facile":"À toi : une question du même type";rd.focus();}});};gb.focus();}
else if(solSteps){
const sb=document.getElementById("solstep"),box=document.getElementById("ssteps");


let folded=false;
solStepper(box,sb,solSteps,(k)=>{if(k>0&&!folded){folded=true;fold(box);}if(k>0)sigAide(S,"e");},()=>{const sf2=fb.querySelector("details.solfull");if(sf2)sf2.remove();const rd=document.getElementById("redo");if(rd){rd.classList.add("btn-primary");rd.textContent=q.d>1&&q.d<4?"À toi : la même, un cran plus facile":"À toi : une question du même type";rd.focus();}});
}
else document.getElementById("nx").focus();
};

const check=()=>{
if(finished)return;
const v=inp.value.trim();
if(!v)return;
const r=checkAnswer(q.spec,v);
if(r.status==="correct"){tries++;return end(true);}
if(r.status==="invalid"||r.status==="form"){
if(S)S.illis=(S.illis||0)+1;



if(++refus>=3){refus=0;tries++;if(opt.single||tries>=2)return end(false);}
fb.innerHTML=`<div class="fb hint pop"><b>${r.calc?"Le résultat, pas le calcul":r.status==="form"?"Presque":"Je n'arrive pas à lire ta réponse"}</b><span>${esc(r.message||"")}</span></div>`;
fbInView(fb);return;
}
tries++;
const ez=document.getElementById("easy");if(ez)ez.remove();
const ny=document.getElementById("notyet");if(ny)ny.remove();
qmoreTidy();
const diag=r.status==="wrong"||(r.status==="close"&&q.spec.kind==="set")?diagnose(q,v):null;
lastDiag=diag;if(diag)lastAns=v;lastCk=(diag&&diagnose.t&&CAUSES[diagnose.t.ck]&&diagnose.t.ck)||null;
if(S&&!S.rep1){S.rep1=sigRep(v);S.diag=diag?1:0;}
if(opt.single||tries>=2)return end(false);
buzz(false);


const diag1=diag&&hideAns(diag,q.spec);
fb.innerHTML=`<div class="fb hint pop"><b>${r.status==="close"?"Presque !":"Pas encore. Réessaie !"}</b><span>${escT(diag1||r.message||"")}</span><span><b>Indice</b> · ${escT(q.hint)}</span>${lcLink(q.id)}</div>`;
typeset(fb);
inp.select();fbInView(fb);
};
document.getElementById("check").onclick=check;
document.getElementById("idk").onclick=()=>{if(!finished)end(false,true);};
bindQmore();
const ny=document.getElementById("notyet");
if(ny)ny.onclick=()=>{if(!finished&&tries===0){finished=true;if(S){S.issue="pasvu";S.sec=sigSec(S);}opt.onNotYet();}};
const ez=document.getElementById("easy");
if(ez)ez.onclick=()=>{if(!finished&&tries===0){finished=true;if(S){S.issue="facile";S.sec=sigSec(S);}opt.onEasy();}};
}



function diagPlus(q,v,text){
const d=diagnose(q,v);if(d)return d;
if(!q.spec||q.spec.kind!=="value"||q.choix||q.compte)return null;
let x;try{x=Expr.evaluate(Expr.parse(String(v)));}catch(e){return null;}





const src=String(text||q.q||"").replace(/<[^>]*>/g," ").replace(/\{,\}/g,",").replace(/(\d)(?:\\text\{['’]\}|['’])(?=\d{3})/g,"$1")
.replace(/«([^»]*)»/g,(m,c)=>" "+c.split("=")[0]+" ")
.replace(/\\d?frac\{[^{}]*\}\{[^{}]*\}/g," ").replace(/\\sqrt(?:\[\d+\])?\{[^{}]*\}/g," ").replace(/\^\{[^{}]*\}|\^-?\d+|[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+/g," ").replace(/\d+\s*\/\s*\d+/g," ");
const nums=[],re=/(^|[^\d,.])([-−]?)(\d+(?:[.,]\d+)?)(?!\d)/g;let m;
while((m=re.exec(src)))nums.push((m[2]&&!/[\p{L}\d)\]}]/u.test(m[1])?-1:1)*+m[3].replace(",","."));




const i0=nums.findIndex((n)=>Math.abs(n-x)<1e-9);
if(!isFinite(x)||Math.abs(x-q.spec.value)<=1e-9||i0<0)return null;
const rest=nums.filter((n,i)=>i!==i0),r=q.spec.value-x,eq=(u)=>Math.abs(u-r)<1e-9;
const somme=nums.length<=5&&rest.some((n,i)=>eq(n)||rest.some((p,j)=>j>i&&eq(n+p)));
return somme?"Il manque une partie du calcul : "+String(x).replace(".",",")+" est un des nombres de l'énoncé, pas le résultat (n'oublie aucun terme).":null;
}


function hideAns(msg,spec){
if(!spec||spec.kind!=="value"||!isFinite(spec.value))return msg;

const W={0:/\b(aucune|pas de) solution|\bn'a pas de solution/i,1:/\bune (seule|unique) solution|\bsolution unique|\bune seule racine/i,2:/\bdeux solutions|\bdeux racines/i}[spec.value];
if(W&&W.test(msg)){const keep=String(msg).split(/(?<=[.!?])\s+/).filter((p)=>!W.test(p)).join(" ");return keep.trim()||"Ce n'est pas le bon nombre : refais le calcul étape par étape.";}
if(Number.isInteger(+spec.value)&&Math.abs(spec.value)<10)return msg;
const v=+(+spec.value).toPrecision(10),A=[String(v),String(v).replace(".",","),String(Math.abs(v)).replace(".",",")];
const plain=(t)=>String(t).replace(/<[^>]+>/g," ").replace(/\\[()]/g," ").replace(/\{,\}/g,",").replace(/(\d)[\s\u202f'’](?=\d{3}(?!\d))/g,"$1").replace(/\\(?:,|;|!| )/g," ");
const has=(t)=>A.some((a)=>new RegExp("(^|[^\\d,.])"+a.replace(/[.,]/g,"\\$&")+"(?![\\d]|[.,]\\d)").test(plain(t)));
if(!has(msg))return msg;
const parts=String(msg).split(/(?<=[.!?:;])\s+(?=[A-ZÀ-Ý«(\\])|\s:\s/);let keep="";
for(const p of parts){if(has(keep+" "+p))break;keep=keep?keep+" "+p:p;}
return keep.trim()&&!has(keep)?keep.replace(/\s*:?\s*$/,".").replace(/\.\.$/,"."):"Ce n'est pas la valeur attendue : refais le calcul étape par étape.";
}
function runGuide(q,box,done){
let k=0,nOk=0;



const last=q.guide&&q.guide[q.guide.length-1];


const ansOf=(sp)=>sp.kind==="value"&&isFinite(sp.value)?String(+(+sp.value).toPrecision(12)).replace(".",","):sp.kind==="expr"&&sp.expr?String(sp.expr):(sp.kind==="set"||sp.kind==="pair")&&Array.isArray(sp.values)&&sp.values.length?sp.values.map((x)=>String(+(+x).toPrecision(12)).replace(".",",")).join(" ; "):null;
const sameSpec=(a,b)=>{if(!a||!b)return false;if(typeof guideFinale==="function"&&guideFinale(a,b))return true;const s=ansOf(a);if(s==null)return JSON.stringify(a)===JSON.stringify(b);
try{const r=checkAnswer(b,s);return r.status==="correct"||r.status==="form"||(r.status==="close"&&b.kind==="value");}catch(e){return false;}};
if(last&&q.spec&&!q.parts&&/^(value|set|expr|pair|ineq)$/.test(q.spec.kind)&&!sameSpec(last.spec,q.spec))
q={...q,guide:q.guide.concat([{ask:"Et maintenant, le résultat de la question ?",spec:q.spec,sol:"",traps:q.traps}])};
const step=()=>{

const fin=nOk===q.guide.length?"Bravo, tu as reconstruit la solution.":nOk?"Voici la solution complète ("+nOk+" étape"+(nOk>1?"s":"")+" juste"+(nOk>1?"s":"")+" sur "+q.guide.length+").":"Voici la solution complète : relis-la, étape par étape.";
if(k>=q.guide.length){box.insertAdjacentHTML("beforeend",`<div class="gstep${nOk===q.guide.length?" ok":""}"><b>${fin}</b><div class="sol">${q.sol}</div></div>`);typeset(box);done(nOk===q.guide.length);return;}
const g=q.guide[k],id="gs"+k;

const fine=window.matchMedia("(pointer: fine)").matches,ks=g.spec.kind==="value"&&!g.spec.sci&&!g.spec.trigKeys?{...g.spec,final:true}:g.spec;
box.insertAdjacentHTML("beforeend",`<div class="gstep" id="${id}"><span class="small muted">Étape ${k+1} sur ${q.guide.length}</span><div>${g.ask}</div>
      <div class="answer gans"><input class="ans gin" inputmode="${fine?"text":"none"}" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Ta réponse…" aria-label="Réponse de l'étape">
      <div class="preview gprev"></div>${keypadHtml(ks).replace(' id="kp"',"").replace(/<p class="kp-mode[^>]*>.*?<\/p>/,"")}
      <div class="actions"><button class="btn-primary gok">Vérifier l'étape</button></div></div><div class="gfb"></div></div>`);
typeset(box);
const el=document.getElementById(id),inp=el.querySelector("input"),fbk=el.querySelector(".gfb"),gprev=el.querySelector(".gprev");
let gmode=fine?"text":"none";
const gshow=()=>previewOf(inp,gprev,g.spec);
inp.oninput=gshow;
el.querySelectorAll(".keypad button").forEach((b)=>(b.onclick=()=>{
if(inp.disabled)return;
const kk=b.dataset.k;
if(kk==="⌨"){gmode=gmode==="none"?"text":"none";inp.setAttribute("inputmode",gmode);inp.blur();inp.focus();return;}
typeKey(inp,kk);gshow();
}));
const go=()=>{
const v=inp.value.trim();if(!v)return;
const r=checkAnswer(g.spec,v);
if(r.status==="invalid"||r.calc||r.status==="form"){fbk.innerHTML=`<span class="small">${esc(r.message||"Réponse illisible.")}</span>`;return;}
inp.disabled=true;el.querySelector(".gok").remove();const kp=el.querySelector(".keypad");if(kp)kp.remove();gprev.remove();
if(r.status==="correct")nOk++;
const dg=r.status==="correct"?"":diagPlus({spec:g.spec,traps:g.traps},v,g.ask);


const gv=g.spec.kind==="value"&&isFinite(g.spec.value)?(g.spec.round?(+g.spec.value).toFixed(Math.max(0,Math.round(-Math.log10(g.spec.round)))):String(+(+g.spec.value).toPrecision(10))).replace(".",",").replace("-","−"):"";
const solTxt=String(g.sol||"").replace(/<[^>]+>/g," ").replace(/\{,\}/g,",").replace(/\\text\{'\}/g,"'").replace(/-/g,"−");


const fr=g.spec.kind==="value"&&!g.spec.round&&isFinite(g.spec.value)&&/\.\d{5,}/.test(String(+g.spec.value))&&Math.abs(+g.spec.value)>=1e-4&&Math.abs(+g.spec.value-Math.round(+g.spec.value))>1e-7?(()=>{const x=+g.spec.value;for(let d=2;d<=60;d++){const n=Math.round(x*d);if(n&&Math.abs(n/ d-x)<1e-9*Math.max(1,Math.abs(x)))return(n<0?"−":"")+Math.abs(n)+"/"+d;}return"";})():"";
const shown=!gv||/\\(?:frac|sqrt|pi)/.test(String(g.sol||""))||new RegExp("(^|[^\\d,])"+gv.replace(/[,.]/g,"\\$&")+"(?![\\d]|,\\d)").test(solTxt);
const gvShow=fr||gv;
fbk.innerHTML=`<div class="${r.status==="correct"?"gok-msg":"gno-msg"}">${r.status==="correct"?"✓ Oui.":dg?escT(dg):"Pas tout à fait."}${r.status!=="correct"&&!shown?` Réponse de l'étape : <b>${esc(gvShow)}</b>.`:""} ${g.sol}</div>`;
typeset(fbk);k++;step();
};
el.querySelector(".gok").onclick=go;
inp.onkeydown=(e)=>{if(e.key==="Enter")go();};
inp.focus({preventScroll:true});
if(k>0)el.scrollIntoView({behavior:"smooth",block:"nearest"});
};
step();
}




const exSteps=(t)=>splitSol(t.sol)||[t.sol];
function exampleCard(t,upto){
const st=exSteps(t),n=upto==null?st.length:upto;
return`<div class="qtext ex-q">${boldData(t.q)}</div>${t.fig?`<div class="figwrap">${t.fig}</div>`:""}
    <div class="stack ex-steps">${st.slice(0,n).map((x,k)=>`<div class="gstep">${st.length>1?`<span class="small muted">Étape ${k+1} sur ${st.length}</span>`:""}<div class="sol">${x}</div></div>`).join("")}</div>`;
}


function screenExample(t,step,eyebrow,go){
const st=exSteps(t),cut=step===2?Engine.exampleCut(t):0,two=cut>0;
h(`<div class="spread">${brand}</div>${sessStopHtml("stop")}<div class="eyebrow">${eyebrow}</div>
  <div class="card pop ex-card"><div class="ex-head">📖 <b>${two?"Un exemple à finir":"Un exemple résolu"}</b></div>
  <p class="small muted ex-lead">${two?"Le début est fait : à toi de trouver la réponse.":"Lis-le étape par étape : ensuite, c'est ton tour."}</p>
  ${exampleCard(t,two?cut:st.length)}
  ${two?`<div class="gstep ex-fin"><span class="small muted">Étape ${cut+1} sur ${st.length} : à toi, trouve la réponse</span><div class="answer gans"><input class="ans gin" id="exans" inputmode="${window.matchMedia("(pointer: fine)").matches?"text":"none"}" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Réponse de l'exemple…" aria-label="Réponse de l'exemple"><div class="preview gprev" id="exprev"></div>${keypadHtml(t.spec.kind==="value"&&!t.spec.sci?{...t.spec,final:true}:t.spec).replace(' id="kp"',"")}</div><div class="gfb" id="exfb"></div></div>`:""}</div>
  ${qbarHtml(two?'<button class="btn-sec" id="exidk">Je ne sais pas</button>':"",two?'<button class="btn-primary" id="exok">Vérifier</button>':'<button class="btn-primary" id="exgo">J\'ai compris → à moi</button>')}`);
const stop=document.getElementById("stop");if(stop)stop.onclick=sessStop;
const bindGo=()=>{const b=document.getElementById("exgo");const t0=performance.now();b.onclick=(e)=>{if(e&&e.isTrusted&&performance.now()-t0<400)return;go();};b.focus({preventScroll:true});};
if(!two)return bindGo();
const inp=document.getElementById("exans"),prev=document.getElementById("exprev"),fbk=document.getElementById("exfb"),card=app.querySelector(".ex-fin");
let done=false;
inp.oninput=()=>previewOf(inp,prev,t.spec);
card.querySelectorAll(".keypad button").forEach((b)=>(b.onclick=()=>{if(inp.disabled)return;const k=b.dataset.k;if(k==="⌨"){inp.setAttribute("inputmode",inp.getAttribute("inputmode")==="none"?"text":"none");inp.blur();inp.focus();return;}typeKey(inp,k);previewOf(inp,prev,t.spec);}));
const fin=(r)=>{
if(done)return;done=true;inp.disabled=true;
const kp=card.querySelector(".keypad");if(kp)kp.remove();prev.remove();
fbk.innerHTML=`<div class="${r==="ok"?"gok-msg":"gno-msg"}">${r==="ok"?"✓ Oui, c'est ça.":r==="idk"?"Voici la fin :":"Pas tout à fait. Voici la fin :"}</div>${st.slice(cut).map((x)=>`<div class="sol">${x}</div>`).join("")}`;
typeset(fbk);if(r==="ok")buzz(true);
qbarSet("",'<button class="btn-primary" id="exgo">J\'ai compris → à moi</button>');bindGo();
fbInView(fbk);
};
const ok=()=>{const v=inp.value.trim();if(!v||done)return;const r=checkAnswer(t.spec,v);
if(r.status==="invalid"||r.status==="form"||r.calc){fbk.innerHTML=`<span class="small">${esc(r.message||"Réponse illisible.")}</span>`;return;}
fin(r.status==="correct"?"ok":"faux");};
document.getElementById("exok").onclick=ok;
document.getElementById("exidk").onclick=()=>fin("idk");
inp.onkeydown=(e)=>{if(e.key==="Enter")ok();};
}






const NUG_MINI=()=>(typeof NUG_IC==="string"?NUG_IC:'<i class="nug-dot"></i>');


function nugFly(from,n){
if(!(n>0)||reducedMotion())return;
const r=[from,document.getElementById("check"),app.querySelector(".card.pop")].map((e)=>e&&e.getBoundingClientRect&&e.getBoundingClientRect()).find((b)=>b&&b.width&&b.bottom>0&&b.top<innerHeight);
if(!r)return;
const f=document.createElement("div");f.className="nugfly";f.setAttribute("aria-hidden","true");



f.innerHTML=`<i class="nugfly-halo"></i><span class="nugfly-ic">${NUG_MINI()}</span><b>+${n}</b>${[0,1,2,3].map((i)=>`<i class="nugfly-spk s${i}">✦</i>`).join("")}`;
const x0=Math.min(innerWidth-128,Math.max(8,r.left+r.width/ 2-60)),y0=Math.max(8,r.top+Math.min(r.height,60)/ 2-26);
f.style.left=x0+"px";f.style.top=y0+"px";
document.body.appendChild(f);
const tg=[...document.querySelectorAll(".eb-unit, .yp-gems, .yp-row .yp-n")].map((e)=>e.getBoundingClientRect()).find((b)=>b.width&&b.bottom>0&&b.top<innerHeight);
const dx=tg?tg.left+tg.width/ 2-(x0+60):26,dy=tg?tg.top+tg.height/ 2-(y0+26):-Math.min(170,y0+10);
const a=f.animate([{transform:"translate(0,6px) scale(.5)",opacity:0},{transform:"translate(0,-6px) scale(1.3)",opacity:1,offset:0.14},
{transform:"translate(0,-10px) scale(1.12)",opacity:1,offset:0.26},{transform:"translate(0,-12px) scale(1.12)",opacity:1,offset:0.42},
{transform:`translate(${dx*0.3}px,${dy*0.55-12}px) scale(1.02)`,opacity:1,offset:0.7},
{transform:`translate(${dx}px,${dy}px) scale(${tg?0.55:0.9})`,opacity:0}],{duration:1100,easing:"cubic-bezier(.35,.6,.45,1)",fill:"forwards"});
a.onfinish=()=>f.remove();setTimeout(()=>f.remove(),1600);
}


function ypCount(){
const c=app.querySelector(".yp-cnt");if(!c||reducedMotion()||!(+c.style.getPropertyValue("--n")>1)||!(window.CSS&&CSS.registerProperty))return;
c.classList.add("cnt");setTimeout(()=>c.classList.remove("cnt"),800);
}


function seanceBar(){
const i=app.querySelector(".eyebrow .pbar > i");if(!i||!session){if(!i)sbLast=null;return;}
const to=parseFloat(i.style.width)||0,from=sbLast&&sbLast.s===session?sbLast.w:null;
if(from!==null&&from>to)i.style.width=from+"%";
sbLast={s:session,w:Math.max(to,from||0)};
if(from===null||from>=to||reducedMotion())return;
i.style.transition="none";i.style.width=from+"%";void i.offsetWidth;i.style.transition="";i.style.width=to+"%";
}
function seanceBarDone(){
const p=app.querySelector(".eyebrow .pbar[data-done]"),i=p&&p.firstElementChild;if(!i||!session)return;
const w=Math.max(+p.dataset.done||0,parseFloat(i.style.width)||0);
i.style.width=w+"%";sbLast={s:session,w};
}


function toast(msg,ms=2200,cls){
const t=document.createElement("div");
t.className="toast pop"+(cls?" "+cls:"");t.setAttribute("role","status");t.textContent=msg;
document.body.appendChild(t);
setTimeout(()=>t.remove(),ms);
}






function burst(el){
if(!el||!el.getBoundingClientRect||reducedMotion())return;
const r=el.getBoundingClientRect();if(!r.width||r.bottom<0||r.top>innerHeight)return;
const b=document.createElement("div");b.className="burst";b.setAttribute("aria-hidden","true");

const top=r.top<140,cx=r.left+Math.min(r.width,300)/ 2+(top?0:(r.width-Math.min(r.width,300))/ 2),cy=top?r.top+r.height/ 2:Math.max(12,r.top+18),N=16;
for(let i=0;i<N;i++){
const s=document.createElement("span"),a=top?2*Math.PI*(i/ N)+(Math.random()-0.5)*0.3:Math.PI*(1.08+0.84*(i/(N-1)))+(Math.random()-0.5)*0.12,d=(70+Math.random()*90)*(top?1.1:1);
s.textContent="✦";s.className=i%3?"":"deep";
s.style.left=cx+(Math.random()-0.5)*Math.min(r.width*0.5,160)+"px";s.style.top=cy+"px";s.style.fontSize=10+Math.random()*14+"px";
s.style.setProperty("--dx",Math.cos(a)*d+"px");s.style.setProperty("--dy",Math.sin(a)*d*(top?0.55:1)+"px");s.style.setProperty("--r",(Math.random()*90-45)+"deg");
s.style.animationDelay=Math.round(Math.random()*90)+"ms";
b.appendChild(s);
}
document.body.appendChild(b);
setTimeout(()=>b.remove(),1000);
}

const bigMoment=()=>{const c=app.querySelector(".grade-up, .bdg-new"),v=c&&c.getBoundingClientRect();burst(v&&v.top<innerHeight-40&&v.bottom>0?c:app.querySelector("h2")||c);};


function deviceId(){
try{
let id=localStorage.getItem("m2m-device");
if(!id){id=Math.random().toString(36).slice(2,8)+Date.now().toString(36).slice(-4);localStorage.setItem("m2m-device",id);}
return id;
}catch(e){return"";}
}
function ping(ev,extra={}){
try{
if(!VOTE_ENDPOINT||location.protocol!=="https:"||/claude/.test(location.hostname)||isAuthor()||location.hash==="#auteur"||/^#parent/.test(location.hash)||!statsOk())return;
if(ev==="open"){if(localStorage.getItem("m2m-ping")===day())return;localStorage.setItem("m2m-ping",day());errFlush();}

if(ev==="open"&&UI.viaP===1){extra={...extra,via:"partage"};UI.viaP=2;uiSave();}
collect({ev,dev:deviceId(),date:day(),...extra});
}catch(e){}
}










var sig=null;
const sigSec=(S)=>Math.round((Date.now()-S.t0)/ 1000);
const sigAide=(S,c)=>{if(S&&!(c!=="e"&&c!=="f"&&S.aide.includes(c)))S.aide+=c;};
function sigRep(v){
const s=String(v||"").replace(/\s+/g," ").trim().slice(0,24);
return/[a-zà-ÿ]{3,}/i.test(s.toLowerCase().replace(/sqrt|racine|sin|cos|tan|log|ln|pi/g,""))?"[texte]":s;
}
function sigSend(S){
if(!S||!canSend())return;
const p=state&&state.profile,niveau=p?statNiveau(p):"";
const{t0,...rec}=S;
try{collect({...rec,sec:S.sec!=null?S.sec:sigSec(S),niveau,dev:deviceId(),date:day()},true);}catch(e){}
}
function sigOpen(rec){sigClose();sig={uid:Math.random().toString(36).slice(2,10),t0:Date.now(),aide:"",issue:"",...rec};return sig;}
function sigClose(){if(!sig)return;if(!sig.issue)sig.issue="quitte";sigSend(sig);sig=null;}
function sigWatchLesson(S){if(S)app.querySelectorAll(".card details.lesson").forEach((d)=>d.addEventListener("toggle",()=>{if(d.open)sigAide(S,"r");}));}
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden"&&sig)sigSend({...sig,issue:sig.issue||"quitte"});});



const canSend=()=>VOTE_ENDPOINT&&location.protocol==="https:"&&!/claude/.test(location.hostname)&&!isAuthor()&&statsOk();



function isAuthor(){try{return localStorage.getItem("m2m-auteur")==="1";}catch(e){return false;}}
try{if(isAuthor())document.documentElement.classList.add("auteur");}catch(e){}
const commentBox=(title="💬 Un commentaire sur cette question ?",ph="Une erreur, une consigne pas claire, une idée… (n'écris pas ton nom)",code="")=>
`<details class="cmt"${code?` data-code="${code}"`:""}><summary>${title}</summary><textarea class="cmt-t" maxlength="500" rows="3" placeholder="${ph}"></textarea>
  <div class="spread"><span class="small muted cmt-ok"></span><button class="small cmt-s">Envoyer</button></div></details>`;
function bindComment(root,code){
root.querySelectorAll("details.cmt").forEach((box)=>{
const b=box.querySelector(".cmt-s"),ta=box.querySelector(".cmt-t"),ok=box.querySelector(".cmt-ok");
if(!b||b.dataset.bound)return;
b.dataset.bound=1;
b.onclick=()=>{
const text=ta.value.trim();
if(!text){ok.textContent="Écris d'abord ton commentaire.";return;}
comment(box.dataset.code||code,text);
ta.value="";ta.disabled=true;b.disabled=true;ok.textContent="Merci ! Ton commentaire est envoyé.";
};
});
}


function flushComments(except){
document.querySelectorAll("details.cmt").forEach((box)=>{
const b=box.querySelector(".cmt-s"),ta=box.querySelector(".cmt-t");
if(b&&ta&&b!==except&&!ta.disabled&&ta.value.trim())b.click();
});
const sheet=document.getElementById("fabs"),fg=document.getElementById("fabg"),ft=document.getElementById("fabt");
if(sheet&&fg&&ft&&fg!==except&&ft.value.trim())fg.click();
}

document.addEventListener("click",(e)=>{const g=e.target.closest&&e.target.closest(".grade-open, .grade-now, .grade-up, .grades li.ok, .grades li.cur");if(!g)return;const o=g.matches(".grade-open")?g:g.querySelector(".grade-open");if(o)gradeCard(o.dataset.g);});
document.addEventListener("click",(e)=>{
const b=e.target.closest&&e.target.closest("button");
if(!b||b.matches(".cmt-s, #fabg, #fabx, #fabc")||b.closest("details.cmt, #fabs"))return;
flushComments(b);
},true);

function bindLessonFeedback(root){
root.querySelectorAll(".lfb").forEach((box)=>{
if(box.dataset.bound)return;
box.dataset.bound=1;
const id=box.dataset.id;
box.querySelectorAll("button[data-v]").forEach((b)=>(b.onclick=()=>{
vote("lecon-"+id,b.dataset.v==="up"?"up":"down");
box.querySelectorAll("button[data-v]").forEach((x)=>x.setAttribute("aria-pressed",x===b));
const msg=box.querySelector(".lfb-msg");
if(b.dataset.v==="down"){
if(state&&state.notions[id]){state.notions[id].lessonSeen=false;Badges.onLessonDown(state,id);save();}
msg.textContent="Merci. Dis-nous ce qui n'est pas clair : on améliorera ce rappel.";
const d=box.parentNode.querySelector("details.cmt");if(d)d.open=true;
}else msg.textContent="Merci !";
}));
});
bindComment(root,"");
}

function comment(code,text){
try{
const p=state&&state.profile,niveau=p?statNiveau(p):"";
state.comments=(state.comments||[]).concat({code,text,date:day()}).slice(-50);
Badges.onFeedback(state);
save();
if(VOTE_ENDPOINT&&location.protocol==="https:"&&!/claude/.test(location.hostname))collect({ev:"comment",code,text:text.slice(0,500),niveau:(isAuthor()?"auteur · ":"")+niveau,dev:deviceId(),date:day()});
}catch(e){}
}

function vote(code,v){
try{
state.votes=state.votes||{};
if(v!=="facile")Badges.onFeedback(state);
state.votes[code]={v,date:day()};
save();
if(canSend())collect({code,vote:v,date:day(),dev:deviceId()});
}catch(e){}
}


const sessionInfo=()=>({niveau:state?statNiveau(state.profile):"",fmt:session.carnet?"carnet":session.ctest?"competence":session.prep?(session.prepKind?"test-"+session.prepKind:"test"):session.dig?"creuser":session.weekly?"semaine":session.fmt||""});



const xReady=()=>typeof Curieux!=="undefined"||typeof window.loadPack!=="function";





const Chap={
ok:(ids)=>typeof window.chapOk!=="function"||window.chapOk(ids||null),
need(ids,f){
if(Chap.ok(ids))return f();
const t=setTimeout(()=>h('<section class="card" style="margin:24px 16px"><p class="muted">Chargement du chapitre…</p></section>'),250);
window.loadChap(ids||null).then(()=>{clearTimeout(t);f();},()=>{clearTimeout(t);homeTab="today";screenHome();toast("Pas de connexion : ce chapitre n'est pas encore sur cet appareil. Réessaie une fois connecté.");});
},
};


if(typeof window.chapOk==="function"){const b0=Engine.build;Engine.build=function(id){if(!window.chapOk([id])){(window.__chapMiss=window.__chapMiss||[]).push(id);window.loadChap([id]).catch(()=>{});}return b0.apply(this,arguments);};}
function withX(f){
if(xReady())return f();
window.loadPack("x").then(f,()=>toast("Pas de connexion : cette partie de l'app n'est pas encore sur cet appareil. Réessaie une fois connecté."));
}



const curBonus=()=>(typeof Curieux!=="undefined"&&Curieux.available(state).length&&dailyLeft("cur")?'<button class="btn-primary" id="curbonus">🔍 Bonus : un trésor caché</button>'
:typeof Histoire!=="undefined"&&dailyLeft("hist")?'<button class="btn-primary" id="curbonus" data-b="hist">📜 Bonus : une histoire de Chercheurs d\'or</button>':"");









function dailyList(kind){const t=day();if(!state.daily||state.daily.date!==t)state.daily={date:t,cur:[],hist:[]};return state.daily[kind]||(state.daily[kind]=[]);}

function dailyMax(){return 1;}
function dailyLeft(kind){return!!state&&dailyList(kind).length<dailyMax();}
function openCur(back,from=""){
if(typeof Curieux==="undefined")return back();
if(!state||dailyLeft("cur")){const q=Curieux.pick(state);if(q&&state){dailyList("cur").push(q.key);save();}return screenCurious(q,back,from);}
return screenDailyDone("cur",back,from);
}
function openHist(back,k0){
if(!state||dailyLeft("hist")){const k=k0!=null&&!isNaN(k0)?k0:Histoire.pick(state).k;if(state){dailyList("hist").push(k);save();}return screenHistory(k,back);}
return screenDailyDone("hist",back);
}
function screenDailyDone(kind,back,from=""){
const cur=kind==="cur",L=dailyList(kind),bonus=false;
const curT=(key)=>{try{const q=Curieux.build(key);return q?q.titre||"Trésor":"";}catch(e){return"";}};
const item=(x,i,pre)=>cur?(curT(x)?`<button class="btn-sec" data-dd="${pre}${i}">${esc(curT(x))}</button>`:""):HISTOIRE[x]?`<button class="btn-sec" data-dd="${pre}${i}">${esc(HISTOIRE[x].titre)}</button>`:"";
const all=cur?(state.curSeen||[]).filter((x)=>!L.includes(x)).slice().reverse():HISTOIRE.map((H,k)=>k).filter((k)=>(state.histSeen||[]).includes(HISTOIRE[k].titre)&&!L.includes(k));
h(`${brand}${backTop("ddb0")}<div class="eyebrow">${cur?"🔍 Trésors cachés":"📜 Chercheurs d'or"}</div>
  <div class="card pop stack"><h2>${cur?"Le prochain trésor t'attend demain":"La prochaine histoire t'attend demain"}</h2>
  <p>${bonus?`Tu as découvert ${cur?"celui":"celle"} du jour. Fais ta fouille du jour : elle t'en débloque ${cur?"un":"une"} de plus aujourd'hui.`:`Tu as découvert ${cur?"ceux":"celles"} du jour. Reviens demain pour ${cur?"un nouveau trésor":"une nouvelle histoire"} !`}</p></div>
  ${L.length?`<div class="card stack"><b>Aujourd'hui</b><span class="small muted">Tu peux ${cur?"le":"la"} reprendre quand tu veux.</span>${L.map((x,i)=>item(x,i,"t")).join("")}</div>`:""}
  ${all.length?`<details class="card stack"><summary><b>Déjà découverts (${all.length})</b></summary><div class="stack">${all.map((x,i)=>item(x,i,"a")).join("")}</div></details>`:""}
  ${bonus?'<button class="btn-primary btn-big" id="ddgo">▶ Ma fouille du jour</button>':""}<button class="btn-ghost" id="ddb">Retour</button>`);
const open=(x)=>(cur?screenCurious(Curieux.build(x),back,from):screenHistory(x,back));
app.querySelectorAll("[data-dd]").forEach((b)=>(b.onclick=()=>{const v=b.dataset.dd,i=+v.slice(1);open(v[0]==="t"?L[i]:all[i]);}));
const go=document.getElementById("ddgo");if(go)go.onclick=()=>{homeTab="today";startSession();};
document.getElementById("ddb").onclick=back;const b0=document.getElementById("ddb0");if(b0)b0.onclick=back;
}



const CUR_MISS=["Le calcul ci-dessous montre pourquoi.","Regarde le calcul : c'est lui qui tranche.","L'intuition se trompe souvent ici ; le calcul, non.","","Vérifie avec le calcul, puis relis l'explication.",""];
function curBetMiss(q){let h=0;const t=String((q&&q.titre)||"");for(let i=0;i<t.length;i++)h=(h*31+t.charCodeAt(i))|0;return CUR_MISS[Math.abs(h)%CUR_MISS.length];}
function screenCurious(q,back,from="",nextFn){KP_TXT="";
if(!q){toast("Pas encore de trésor caché pour toi : ils arrivent avec les notions vues en classe.");return back();}
if(state){state.curSeen=[...(state.curSeen||[]).filter((k)=>k!==q.key),q.key].slice(-20);save();}
const F=CUR_FAM[q.fam]||{label:"Question curieuse",ic:"🤔"};

const roundC=q.calc.round||(!q.calc.range&&Math.abs(q.calc.value*1e4-Math.round(q.calc.value*1e4))>1e-6?0.01:0);
const spec={kind:"value",value:q.calc.value,...(roundC?{round:roundC}:{}),...(/probabilit/i.test(q.calc.label)&&/en %/.test(q.calc.label)?{pctIn:true}:{})};

if(((CURIEUX.find((c)=>c.key===q.key)||{}).uses||[]).some((u)=>/^(trigo|trigexact|sinlaw)$/.test(u)))spec.trigKeys=true;
h(`${brand}${backTop("cback0")}<div class="eyebrow">${F.ic} Trésors cachés · ${F.label}</div>
  <div class="card pop stack"><h2>${q.titre}</h2><div class="qtext">${q.q}</div>${q.fig?`<div class="figwrap">${q.fig}</div>`:""}
    <div class="act-step"><div class="act-h"><span class="act-n">1</span> Ton pari</div><p>${q.bet.q}</p>
      <div class="seg" id="cbet">${q.bet.choices.map((c,i)=>`<button type="button" data-i="${i}">${c}</button>`).join("")}</div><div id="cbfb" aria-live="polite"></div></div>
    <div class="act-step" id="cs2" hidden><div class="act-h"><span class="act-n">2</span> On vérifie</div><p>${q.calc.label}</p>
      <div class="answer"><input class="ans" id="cans" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Ta réponse…" aria-label="Ta réponse">
      <div class="preview" id="cprev"></div>${keypadHtml(spec)}
      <div class="actions"><button class="btn-primary" id="cok">Vérifier</button><button class="btn-sec" id="cidk">Voir la réponse</button></div></div><div id="cfb" aria-live="polite"></div></div>
    <div class="act-step" id="cs3" hidden><div class="act-h"><span class="act-n">3</span> Le fin mot</div><div class="sol">${q.reveal}</div>
      <div class="rule"><b>🧠 Ici, tu as utilisé</b> ${q.outil}</div><p class="small muted code cur-code">${q.code}</p></div>
  </div>
  <button type="button" class="qrecap" id="qrecap" hidden aria-expanded="false"><span class="qr-tag">📌 Énoncé</span><span class="qr-txt">${boldData(q.q)}</span></button>
  ${""}
  <button class="btn-primary btn-big" id="cnext" hidden>${nextFn?"🎲 Suivant au hasard":dailyLeft("cur")?"Un autre trésor caché":"Le prochain trésor : demain"}</button>
  <button class="btn-ghost" id="cback">Retour</button>`);
pageQ=q.code;bindRecap();
const S=from?sigOpen({ev:"q",code:q.code,d:0,kind:"curieux",fmt:from}):null;
const $=(x)=>document.getElementById(x),inp=$("cans"),prev=$("cprev");
const show=(el)=>{el.hidden=false;el.classList.add("pop");typeset(el);setTimeout(()=>el.scrollIntoView&&el.scrollIntoView({behavior:"smooth",block:"start"}),60);};
let betOk=null,tries=0;
app.querySelectorAll("#cbet button").forEach((b)=>(b.onclick=()=>{
betOk=+b.dataset.i===q.bet.good;
if(S)sigAide(S,betOk?"P":"p");
app.querySelectorAll("#cbet button").forEach((x)=>(x.disabled=true));
b.setAttribute("aria-pressed","true");
$("cbfb").innerHTML=`<div class="small muted">Pari noté. Vérifions par le calcul !</div>`;
show($("cs2"));if(window.matchMedia("(pointer: fine)").matches)inp.focus();
}));
inp.oninput=()=>previewOf(inp,prev,spec);
bindKeypad(()=>inp,()=>previewOf(inp,prev,spec));

const rangeCheck=(v)=>{
let x;try{const t=Expr.parse(stripUnit(v).replace(/[\s'’]/g,""));if(Expr.vars(t).size)throw new Error("La réponse est un nombre : pas de lettre.");x=Expr.evaluate(t);}catch(e){return{status:"invalid",message:e.message};}
const[lo,hi]=q.calc.range;
if(x>=lo-1e-9&&x<=hi+1e-9)return{status:"correct"};
if(x>=lo/ 2&&x<=hi*2)return{status:"close",message:"Le bon ordre de grandeur ! Vérifie tes calculs pour t'approcher encore."};
return{status:"wrong"};
};
const finish=(calcOk,idk)=>{
if(calcOk&&state&&typeof Mineraux!=="undefined"){Mineraux.onCur(state,q.key);save();}
if(S){S.issue=calcOk?(tries===0?"ok1":"ok2"):idk&&tries===0?"idk":"faux";S.essais=tries+(calcOk?1:0);S.sec=sigSec(S);if(idk)sigAide(S,"s");}
inp.disabled=true;["kp","cok","cidk"].forEach((x)=>$(x)&&$(x).remove());prev.remove();
app.querySelectorAll("#cbet button").forEach((x)=>{if(+x.dataset.i===q.bet.good)x.classList.add("act-ok-btn");else if(x.getAttribute("aria-pressed")==="true")x.classList.add("act-wrong");});
const val=(q.calc.range?"environ ":"")+String(+(+q.calc.value).toFixed(roundC?Math.max(0,-Math.floor(Math.log10(roundC))):4)).replace(/^\d+/,(i)=>i.replace(/\B(?=(\d{3})+(?!\d))/g,"'")).replace(".",",");
$("cfb").innerHTML=`<div class="fb ${calcOk?"ok":"hint"} pop">${calcOk?"✓ Juste !":"Réponse : "+val}
      <span>${betOk?"Et ton intuition était la bonne : bravo !":"Ton pari était : « "+q.bet.choices[+app.querySelector('#cbet button[aria-pressed="true"]').dataset.i]+" ». La bonne réponse : « "+q.bet.choices[q.bet.good]+" ». "+curBetMiss(q)}</span></div>`;
typeset($("cfb"));
show($("cs3"));$("cnext").hidden=false;
};
const go=()=>{
const v=inp.value.trim();if(!v)return;
const r=q.calc.range?rangeCheck(v):checkAnswer(spec,v);
if(r.status==="correct")return finish(true);
if(r.status==="invalid"||r.status==="form"){if(S)S.illis=(S.illis||0)+1;$("cfb").innerHTML=`<div class="fb hint pop">${escT(r.message||"Écris un nombre.")}</div>`;return;}
if(S&&!S.rep1)S.rep1=sigRep(v);
tries++;
if(tries>=2)return finish(false);
$("cfb").innerHTML=`<div class="fb hint pop">${r.status==="close"?escT(r.message||"Presque !"):"Pas tout à fait. Encore un essai ?"}</div>`;
};
$("cok").onclick=go;inp.onkeydown=(e)=>{if(e.key==="Enter")go();};
$("cidk").onclick=()=>finish(false,true);
$("cnext").onclick=()=>(nextFn?nextFn():openCur(back,from));
$("cback").onclick=back;$("cback0").onclick=back;
}



function screenHistory(k,back,nextFn){KP_TXT="";



const H=HISTOIRE[k],E=H.ex(),spec=Object.assign(E.calc?{kind:"value",value:E.value}:{kind:"value",value:E.value,final:true},

E.round?{round:E.round}:{},E.proba?{pctOk:true,round:E.round||0.001}:{});



if(!spec.round){const m=/au (centième|dixième|millième)|à l'unité/.exec(String(E.q||""));if(m)spec.round=m[1]==="centième"?0.01:m[1]==="dixième"?0.1:m[1]==="millième"?0.001:1;}
Histoire.seen(state,k);save();
h(`${brand}${backTop("hback0")}<div class="eyebrow">📜 Chercheurs d'or · ${H.t}</div>
  <div class="card pop stack hist-story"><h2>${H.titre}</h2><div class="figwrap">${H.fig(E)}</div><p>${H.txt}</p>
    <div class="act-step"><div class="act-h"><span class="act-n">✍️</span> À toi</div><div class="qtext">${E.q}</div>
      <div class="answer"><input class="ans" id="hans" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Ta réponse…" aria-label="Ta réponse">
      <div class="preview" id="hprev"></div>${keypadHtml(spec)}
      <div class="actions"><button class="btn-primary" id="hok">Vérifier</button><button class="btn-sec" id="hidk">Voir la réponse</button></div></div><div id="hfb" aria-live="polite"></div>
      ${scratchHtml()}</div><div id="hmore"></div>
    <p class="small muted">Lien avec : ${H.lien}</p></div>
  <button class="btn-primary btn-big" id="hnext">${nextFn?"🎲 Suivant au hasard":dailyLeft("hist")?"Une autre histoire":"La prochaine histoire : demain"}</button>
  <button class="btn-ghost" id="hback">Retour</button>`);
pageQ="hist-"+k;
typeset(app);bindScratch(null);
const $=(x)=>document.getElementById(x),inp=$("hans"),prev=$("hprev");
let tries=0;
const finish=(ok)=>{
inp.disabled=true;["kp","hok","hidk"].forEach((x)=>$(x)&&$(x).remove());prev.remove();
$("hfb").innerHTML=`<div class="fb ${ok?"ok":"hint"} pop">${ok?"✓ Juste !":"Réponse : "+(E.proba||E.round?(Number.isInteger(E.value*1e4)?"":"≈ ")+histFmt(+E.value.toFixed(4)):histFmt(E.value))}<div class="sol">${E.sol}</div></div>`;
typeset($("hfb"));
histMore(H,$("hmore"));
};
const go=()=>{
const v=inp.value.trim();if(!v)return;
const r=checkAnswer(spec,v);
if(r.status==="correct")return finish(true);
if(r.status==="invalid"||r.status==="form"){$("hfb").innerHTML=`<div class="fb hint pop">${escT(r.message||"Écris un nombre.")}</div>`;return;}
if(++tries>=2)return finish(false);
$("hfb").innerHTML=`<div class="fb hint pop">${r.status==="close"?escT(r.message||"Presque !"):"Pas tout à fait. Encore un essai ?"}</div>`;
};
inp.oninput=()=>previewOf(inp,prev,spec);
bindKeypad(()=>inp,()=>previewOf(inp,prev,spec));
$("hok").onclick=go;inp.onkeydown=(e)=>{if(e.key==="Enter")go();};
$("hidk").onclick=()=>finish(false);
$("hnext").onclick=()=>(nextFn?nextFn():openHist(back));
$("hback").onclick=back;$("hback0").onclick=back;
window.scrollTo(0,0);
}




const histFmt=(v)=>String(v).replace(".",",").replace(/^(-?\d+)/,(m)=>m.replace(/\B(?=(\d{3})+(?!\d))/g,"'"));
function histMore(H,box){
if(!box)return;
const adv=state&&state.profile&&(state.profile.grade>=12||state.profile.system==="FR"&&state.profile.grade>=12);
const opts=[H.plus&&["plus","🚀 Pour aller plus loin"],H.expert&&adv&&["expert","🎓 Défi expert"]].filter(Boolean);
if(!opts.length)return;
box.innerHTML=`<div class="row hist-more">${opts.map(([k,t])=>`<button type="button" class="btn-sec" data-more="${k}">${t}</button>`).join("")}</div>`;
box.querySelectorAll("[data-more]").forEach((b)=>(b.onclick=()=>{
const P=H[b.dataset.more](),steps=P.steps;let i=0,juste=0;
box.innerHTML=`<div class="act-step hist-plus"><div class="act-h"><span class="act-n">${b.dataset.more==="expert"?"🎓":"🚀"}</span> ${b.dataset.more==="expert"?"Défi expert":"Pour aller plus loin"}</div><p>${P.intro}</p><div id="hsteps"></div></div>`;
const list=box.querySelector("#hsteps");
const next=()=>{
if(i>=steps.length){list.insertAdjacentHTML("beforeend",`<p class="small"><b>${juste} / ${steps.length}</b> du premier coup${juste===steps.length?" : bravo !":"."}</p>`);return;}
const holder=document.createElement("div");holder.className="hist-step";list.appendChild(holder);
histStep(holder,steps[i],i+1,steps.length,(ok)=>{if(ok)juste++;i++;next();});
};
next();typeset(box);
}));
}
function histStep(holder,E,n,tot,done){
const spec=E.round?{kind:"value",value:E.value,round:E.round}:{kind:"value",value:E.value};
holder.innerHTML=`<div class="qtext"><b>${tot>1?"Étape "+n+" sur "+tot+". ":""}</b>${E.q}</div>
    <div class="answer"><input class="ans" id="hsin" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Ta réponse…" aria-label="Ta réponse">
    <div class="preview" id="hsprev"></div>${keypadHtml(spec)}
    <div class="actions"><button class="btn-primary" id="hsok">Vérifier</button><button class="btn-sec" id="hsidk">Voir la réponse</button></div></div><div class="hsfb"></div>`;
typeset(holder);
const inp=holder.querySelector("#hsin"),prev=holder.querySelector("#hsprev"),fb=holder.querySelector(".hsfb");
let tries=0;
const finish=(ok)=>{
inp.disabled=true;["#kp","#hsok","#hsidk","#hsprev"].forEach((x)=>{const e=holder.querySelector(x);if(e)e.remove();});
inp.removeAttribute("id");
fb.innerHTML=`<div class="fb ${ok?"ok":"hint"} pop">${ok?"✓ Juste !":"Réponse : "+histFmt(E.value)}<div class="sol">${E.sol}</div></div>`;
typeset(fb);done(ok);
};
const go=()=>{
const v=inp.value.trim();if(!v)return;
const r=checkAnswer(spec,v);
if(r.status==="correct")return finish(tries===0);
if(r.status==="invalid"||r.status==="form"){fb.innerHTML=`<div class="fb hint pop">${escT(r.message||"Écris un nombre.")}</div>`;return;}
if(++tries>=2)return finish(false);
fb.innerHTML=`<div class="fb hint pop">${r.status==="close"?escT(r.message||"Presque !"):"Pas tout à fait. Encore un essai ?"}</div>`;
};
inp.oninput=()=>previewOf(inp,prev,spec);
bindKeypad(()=>inp,()=>previewOf(inp,prev,spec));
holder.querySelector("#hsok").onclick=go;inp.onkeydown=(e)=>{if(e.key==="Enter")go();};
holder.querySelector("#hsidk").onclick=()=>finish(false);
inp.focus({preventScroll:true});
}



const plur=(n,one,many)=>n+" "+(n>1?many:one);
function ddmm(d){return d.slice(8,10)+(isFR()?"/":".")+d.slice(5,7);}

function weekText(w){
const parts=[];
if(w.ups.length)parts.push(isFR()?plur(w.ups.length,"niveau de maîtrise a monté","niveaux de maîtrise ont monté"):plur(w.ups.length,"note a monté","notes ont monté"));
if(w.cons.length)parts.push(plur(w.cons.length,"partie de chapitre consolidée","parties de chapitre consolidées"));
if((w.auto||[]).length)parts.push(plur(w.auto.length,"automatisme acquis","automatismes acquis"));
if(w.fixed)parts.push(plur(w.fixed,"pépite polie","pépites polies"));
if(!parts.length&&w.first.length)parts.push(isFR()?plur(w.first.length,"premier niveau de maîtrise","premiers niveaux de maîtrise"):plur(w.first.length,"première note","premières notes"));

if(!parts.length&&!w.n)return{main:"Une séance de quelques minutes suffit pour t'y remettre.",sub:""};
if(!parts.length)return{main:`Cette semaine : ${plur(w.days,"jour","jours")} de pratique, ${plur(w.n,"question","questions")} en séance.`,sub:"Les notes bougent au fil des réponses : chaque séance compte pour la suite."};
const last=parts.pop(),main=`${w.since?"Depuis le "+ddmm(w.since):"Cette semaine"} : ${parts.length?parts.join(", ")+" et ":""}${last}.`;
const top=w.ups[0];
return{main,sub:top?`Plus belle progression : ${top.label} (${noteTxt(top.b)} → ${noteTxt(top.a)}).`:""};
}
function weekLine(){
if(!state)return"";
const w=Engine.week(state),t=weekText(w);
return`<div class="card flat week-line"><div class="sum-line"><span>📈</span><div><b>${esc(t.main)}</b>${t.sub?`<div class="small muted">${esc(t.sub)}</div>`:""}</div></div></div>`;
}

function weekCard(){
const w=Engine.week(state),MAX=5;
const more=(n)=>(n>MAX?`<li class="small muted">et ${n-MAX} autre${n-MAX>1?"s":""}</li>`:"");
const ups=w.ups.length?`<div><b>${isFR()?plur(w.ups.length,"niveau de maîtrise en hausse","niveaux de maîtrise en hausse"):plur(w.ups.length,"note en hausse","notes en hausse")}</b><ul class="week-list">${w.ups.slice(0,MAX).map((x)=>`<li><span>${esc(x.label)}</span><span class="week-notes"><span class="note ${noteCls(x.b)}">${noteTxt(x.b)}</span>→<span class="note ${noteCls(x.a)}">${noteTxt(x.a)}</span></span></li>`).join("")}${more(w.ups.length)}</ul></div>`:"";
const cons=w.cons.length?`<div><b>Consolidé cette semaine : ${w.cons.length}</b><ul class="week-list">${w.cons.slice(0,MAX).map((id)=>`<li><span>✅ ${esc(nLab(id))}</span></li>`).join("")}${more(w.cons.length)}</ul></div>`:"";

const auto=(w.auto||[]).length?`<div><b>Automatisme acquis cette semaine : ${w.auto.length}</b><ul class="week-list">${w.auto.slice(0,MAX).map((id)=>`<li><span>⚙️ ${esc(nLab(id))}</span></li>`).join("")}${more(w.auto.length)}</ul></div>`:"";
const first=w.first.length?`<div class="small">🆕 ${isFR()?plur(w.first.length,"premier niveau de maîtrise","premiers niveaux de maîtrise"):plur(w.first.length,"première note","premières notes")}</div>`:"";
const fixed=w.fixed?`<div class="small">✨ ${plur(w.fixed,"pépite polie","pépites polies")} (erreurs réussies à nouveau)</div>`:"";
const calm=!ups&&!cons&&!auto&&!first&&!fixed?`<p class="small muted">${w.days?(isFR()?"Pas encore de niveau de maîtrise en hausse : les niveaux bougent au fil des réponses, chaque séance compte.":"Pas encore de note en hausse : les notes bougent au fil des réponses, chaque séance compte."):"Pas encore de séance ces 7 derniers jours : une courte séance suffit pour reprendre."}</p>`:"";


const lw=typeof state!=="undefined"&&state&&state.history?lastWeek():null;
const prev=lw?`<div class="week-prev"><div class="week-days"><span>📅 Semaine dernière</span><b>${lw.days} jour${lw.days>1?"s":""} · ${lw.n} question${lw.n>1?"s":""}</b></div><p class="small muted">${lw.msg}</p></div>`:"";
const niv=state&&state.elo&&state.profile?`<div class="week-niv stack" id="mon-niveau">${niveauBody()}</div>`:"";
return`<div class="card stack week-card"><div class="spread"><span class="eyebrow">📈 Ma semaine</span><span class="small muted">7 derniers jours</span></div>
    <div class="week-days"><span>Jours actifs</span><b>${w.days} / 7</b></div>${ups}${cons}${auto}${first}${fixed}${calm}${w.since?`<p class="small muted">Notes comparées depuis le ${ddmm(w.since)}, début du suivi.</p>`:""}${prev}${niv}</div>`;
}


function summaryByNotion(){
const r=session.res||{},ids=[...session.ids].filter((id)=>r[id]);
if(!ids.length)return"";
const lab=(id)=>nLabel(id);
const ok=ids.filter((id)=>r[id].ok===r[id].n),mid=ids.filter((id)=>r[id].ok>0&&r[id].ok<r[id].n),ko=ids.filter((id)=>!r[id].ok);
const line=(ic,t,arr,note)=>arr.length?`<div class="sum-line"><span>${ic}</span><div><b>${t}</b><div class="small">${arr.map(lab).join(" · ")}</div>${note?`<div class="small muted">${note}</div>`:""}</div></div>`:"";
return`<div class="card flat stack sum-notions">${line("✅",ok.length>1?"Réussies":"Réussie",ok)}${line("📈","En progrès",mid,"Une partie juste : encore une ou deux séances.")}${line("🔁",ko.length>1?"Reviendront bientôt":"Reviendra bientôt",ko,(state.carnet||[]).length?"Rangées dans « À polir », à refaire quand tu veux.":"L'app te les reproposera dans les prochains jours.")}</div>`;
}


const filonVif=()=>{const s=state.streak,t=day();return!!s.count&&(s.last===addDays(t,-1)||(s.last===addDays(t,-2)&&Engine.jokerFree(state)));};
function sumGoal(g){

const r=session.res||{},weak=[...(session.ids||[])].find((id)=>r[id]&&r[id].ok<r[id].n)
||((state.carnet||[]).filter((x)=>!x.ok).slice(-1)[0]||{}).id;

const parts=[weak?`consolider <b>${esc(nLab(weak))}</b>`:""].filter(Boolean);
return parts.length?`<div class="small goal">🎯 Objectif pour demain : ${parts.join(" · ")}</div>`:"";
}


function scoreRow(n,sc){
const P=session.parts;


if(P&&(n===1||session.nP===n))return`<div class="spread"><span>Parties justes</span><b>${P[0]} / ${P[1]}</b></div>`;
return`<div class="spread"><span>Score</span><b>${String(Math.round(sc*10)/ 10).replace(".",",")} / ${n}</b></div>`;
}


function sumTitle(n,sc){
if(sc>=n*0.8)return"Excellente séance !";



const sv=session.solvedN||0,f1=Math.min(sv,session.firstN||0);
const more=!!(session.rebuilt||session.fixedN),dont=f1===sv?"":f1?(more?" (dont "+f1+" du premier coup)":", dont "+f1+" du premier coup"):" en t'y reprenant";
const P=[sv?plur(sv,"question réussie","questions réussies")+dont:"",session.rebuilt?plur(session.rebuilt,"solution reconstruite","solutions reconstruites"):"",
session.fixedN?plur(session.fixedN,"pépite polie","pépites polies"):""].filter(Boolean);
const txt=P.length>1?P.slice(0,-1).join(", ")+" et "+P[P.length-1]:P[0];
if(sc>=n*0.5)return txt?"Bonne séance : "+txt+".":"Bonne séance.";
return txt?"Aujourd'hui : "+txt+".":plur(n,"question travaillée","questions travaillées")+" : c'est en pratiquant qu'on progresse.";
}





const PD_TAUX=0.85;
function plusDefiDue(n,sc){
if(!state||!state.profile||state.profile.plusDefi||state.plusDefiNon||Engine.struggling(state))return false;
if(state.plusDefiVu&&addDays(state.plusDefiVu,3)>day()&&state.plusDefiVu!==day())return false;
if(!(n>=3&&sc/ n>=PD_TAUX))return false;
const H=(state.history||[]).filter((x)=>Engine.practiced(x)).slice(-3);
return H.length>=3&&H.every((x)=>x.n>=3&&x.score/ x.n>=PD_TAUX);
}
const plusDefiCard=()=>`<div class="card flat stack prop-card pd-card" id="pdcard"><p><b>Ça a l'air facile pour toi.</b> Tu veux plus de défi ?</p><p class="small muted">Des questions un peu plus dures dans tes séances. Modifiable dans les Réglages.</p><div class="row"><button type="button" class="btn-primary" id="pdoui">Oui</button><button type="button" class="btn-sec" id="pdnon">Non</button></div></div>`;
function bindPlusDefi(){
const c=document.getElementById("pdcard");if(!c)return;
if(state.plusDefiVu!==day()){state.plusDefiVu=day();save();}
document.getElementById("pdoui").onclick=()=>{state.profile={...state.profile,plusDefi:true};save();c.innerHTML='<p class="small">✓ C\'est noté : plus de défi dès ta prochaine séance (Réglages pour revenir en arrière).</p>';};
document.getElementById("pdnon").onclick=()=>{state.plusDefiNon=day();save();c.innerHTML='<p class="small">D\'accord, on ne te le redemande plus (le choix reste dans les Réglages).</p>';};
}


function ctestPropId(){
if(!state||!session||session.ctest||session.prep||Engine.struggling(state))return null;
if(state.ctestPropVu&&addDays(state.ctestPropVu,3)>day()&&state.ctestPropVu!==day())return null;
const r=session.res||{};
return[...(session.ids||[])].find((id)=>{const s=state.notions[id];return r[id]&&r[id].ok>0&&s&&!Engine.mastered(s)&&(s.ok||0)>=2&&s.m>=0.5;})||null;
}
const ctestPropCard=(id)=>`<div class="card flat stack prop-card ct-card"><p><b>Tu y es presque :</b> ${esc(nLab(id))}.</p><p class="small muted">3 questions pour vérifier ce que tu sais faire.</p><button type="button" class="btn-sec" id="ctprop" data-id="${id}">Me tester</button></div>`;
function bindCtestProp(){
const b=document.getElementById("ctprop");if(!b)return;
if(state.ctestPropVu!==day()){state.ctestPropVu=day();save();}
b.onclick=()=>{
const id=b.dataset.id;let row=null,lab=null;
try{for(const c of progChapters()){const r=c.rows.find((x)=>x.test!==false&&jsIds(x).includes(id));if(r){row=r;lab=c.label;break;}}}catch(e){}
if(row)return jsTest(row,lab);
jsTestPlan([[id,1],[id,2],[id,3]],{label:nLab(id),cid:id,before:null});
};
}



const shareUrl=()=>location.origin+location.pathname.replace(/[^/]*$/,"")+"?p=1";
const SHARE_TXT="Je m'entraîne en maths avec "+APP_NAME+" : un peu chaque jour, gratuit et sans compte.";
const shareCard=()=>`<div class="card flat stack prop-card share-card"><p><b>Envie de partager ?</b> ${APP_NAME} peut aider un copain ou une copine aussi.</p><button type="button" class="btn-sec" id="sharego">📤 Envoyer ${APP_NAME} à un copain</button></div>`;
function bindShare(){
const b=document.getElementById("sharego");if(!b)return;
b.onclick=async()=>{
const url=shareUrl();
if(navigator.share){try{await navigator.share({title:APP_NAME,text:SHARE_TXT,url});}catch(e){}return;}
try{await navigator.clipboard.writeText(SHARE_TXT+" "+url);toast("Lien copié : colle-le dans un message.");}
catch(e){b.insertAdjacentHTML("afterend",`<p class="small share-url">${esc(SHARE_TXT)} <b>${esc(url)}</b></p>`);b.remove();}
};
}


try{if(/[?&]p=1(&|$)/.test(location.search)){if(!UI.viaP){UI.viaP=1;uiSave();}history.replaceState(null,"",location.pathname+location.hash);}}catch(e){}
function bilanProps(o){
const L=[];
const inst=returnCard();if(inst)L.push(inst);
if(o.fier)L.push(shareCard());
if(plusDefiDue(o.n,o.sc))L.push(plusDefiCard());
const ct=ctestPropId();if(ct)L.push(ctestPropCard(ct));
L.push(xReady()?curBonus():'<span id="curslot" hidden></span>');
const vis=L.filter((x)=>x&&!/^<span id="curslot"/.test(x)),main=vis[0]||"";
const rest=L.filter((x)=>x&&x!==main);
const restVis=rest.filter((x)=>!/^<span id="curslot"/.test(x));
return main+(restVis.length?`<details class="card flat bil-plus"><summary class="small">Autres propositions (${restVis.length})</summary><div class="stack">${rest.join("")}</div></details>`:rest.join(""));
}
function screenSummary(){
{const k=carnetSweep();if(k&&session)session.fixedN=(session.fixedN||0)+k;}
if(state){delete state.resume;if(session&&session.answered)state.firstDone=true;save();}
if(session&&session.answered&&!session.counted&&!session.dig){session.counted=true;UI.sessN=(+UI.sessN||0)+1;uiSave();storagePersist();}
if(session&&session.weekly&&state){state.weeklyDone=weekKey();save();}
if(session&&session.prepKind&&session.answered)prepMark(session.prepKind);

if(state&&session&&session.answered&&!session.prep&&!session.weekly&&!session.carnet&&!session.dig){state.fmtDone=day();save();}
ping("session",{...sessionInfo(),n:session.answered,score:session.score,min:Math.max(1,Math.round((Date.now()-session.start)/ 6e4))});
Badges.check(state);save();
minAward();
const nb=newBadgesCard();
const n=session.answered,sc=session.score,d=state.elo.r-session.elo0;


if(!session.weekly&&!session.dig&&!session.ypDone&&(session.tried||0)>=Math.min(3,session.plan.length)&&(session.solvedN||0)>=1){session.ypDone=true;session.ypg=(session.ypg||0)+ypAdd(state,YP.session,"s");save();}
const yg=session.ypg||0,ypt=ypPts(),g0=gradeOf(ypt-yg),g1=gradeOf(ypt);
if(g1.i>g0.i)gradeNumbers();
const newGrade=g1.i>g0.i?`<div class="card stack grade-up"><div class="eyebrow">Nouveau grade !</div><div class="ic-row"><button type="button" class="ic grade-ic grade-open" data-g="${g1.name}" aria-label="Voir la carte du grade ${g1.name}">${g1.ic}</button><div><h3>Tu es maintenant ${esc(g1.title)}</h3><div class="small muted">${g1.next?"Prochain grade : "+g1.next.ic+" "+g1.next.name+", encore "+nbFmt(g1.next.at-ypt)+" pépites.":"Le plus haut grade : bravo !"}</div></div></div></div>`:"";


const hasE0=Number.isFinite(session.elo0),nvA=hasE0?niveauOf({profile:state.profile,elo:{r:session.elo0}}):null,nvB=niveauOf(state);
const nivUp=hasE0&&nvB.i>nvA.i&&!Engine.isProvisional(state)?`<div class="card stack grade-up niv-up"><div class="eyebrow">📈 Ton niveau monte !</div><h3>Ton niveau passe à « ${esc(nvB.mot)} »</h3><p class="small">Ton Mathélo actuel : <span class="mark">${nvB.r}</span></p><button type="button" class="btn-sec" id="nivup">Voir mon niveau</button></div>`:"";

const ypCapped=!yg&&((ypSync()||{}).dp||0)>=YP.cap;
const ypRow=ypCapped?`<div class="spread yp-row"><span>${NUG_IC} Pépites</span><b class="small">plafond du jour atteint, reviens demain</b></div>`:`<div class="spread yp-row"><span>${NUG_IC} Pépites</span><b><span class="yp-n">+<span class="yp-cnt" style="--n:${yg}">${yg}</span> ${yg>1?"pépites":"pépite"}</span>${g1.next?` <span class="small muted">\u00a0· encore ${nbFmt(g1.next.at-ypt)} avant ${g1.next.name}</span>`:""}</b></div>${session.wkBonus==="ok"?`<p class="small muted">dont +${YP.weekly} pour le problème de la semaine réussi</p>`:session.wkBonus==="deja"?`<p class="small muted">Bonus du problème de la semaine (+${YP.weekly}) déjà gagné cette semaine.</p>`:""}`;





if(session.carnet){
const left=(state.carnet||[]).length,fx=session.fixedN||0,ok=session.solvedN||0;
const title=fx?"✨ "+(fx>1?fx+" polies !":"Polie !"):ok?"✨ "+plur(ok,"question réussie","questions réussies")+", pas encore polie"+(ok>1?"s":"")+".":"✨ C'est noté.";
const rule=left&&fx<n?`<div class="small muted">Pour polir une pépite : ${carnetRule()}.</div>`:"";
h(`${brand}<h2>${esc(title)}</h2>
    <div class="card flat stack">${ypRow}<div class="spread"><span>À polir</span><b>${left?carnetLeft(state.carnet):"rien : bravo !"}</b></div>${rule}</div>
    ${newGrade}${nivUp}${nb}
    ${left?'<button class="btn-primary btn-big" id="carnetagain">✨ Continuer à polir</button>':""}
    <button class="${left?"btn-sec":"btn-primary btn-big"}" id="home">Retour à l'accueil</button>`);
if(nb||newGrade||nivUp)setTimeout(bigMoment,250);{const nu=document.getElementById("nivup");if(nu)nu.onclick=()=>{homeTab="prog";screenHome();const c=document.getElementById("mon-niveau");if(c)c.scrollIntoView({block:"center"});};}
updBanner("bilan");ypCount();
document.getElementById("home").onclick=()=>{homeTab="today";screenHome();};
if(document.getElementById("carnetagain"))document.getElementById("carnetagain").onclick=()=>startCarnet();
return;
}


if(session.dig){
const P=session.parts||[0,0],all=P[1]>0&&P[0]===P[1],nx=Engine.digMore(state,1)[0];
const title=all?"Problème résolu !":P[0]?P[0]+(P[0]>1?" parties justes":" partie juste")+" sur "+P[1]:"Tu as creusé : c'est noté.";
const capped=((ypSync()||{}).dp||0)>=YP.cap;
const row=`<div class="spread yp-row"><span>${NUG_IC} Pépites</span><b>${yg?`<span class="yp-n">+<span class="yp-cnt" style="--n:${yg}">${yg}</span> ${yg>1?"pépites":"pépite"}</span>`:""}${capped?`<span class="small muted">${yg?"\u00a0· ":""}plafond du jour atteint, reviens demain</span>`:g1.next?` <span class="small muted">\u00a0· encore ${nbFmt(g1.next.at-ypt)} avant ${g1.next.name}</span>`:""}</b></div>`;
h(`${brand}<div class="eyebrow">⛏️ La mine · creuser encore</div><h2>${esc(title)}</h2>
    <div class="card flat stack">${row}<p class="small muted">Problème facultatif : il compte dans les pépites du jour, pas dans ton filon.</p></div>
    ${newGrade}${nivUp}${nb}
    ${nx?`<div class="card stack mine-dig dig-next"><div class="eyebrow">⛏️ Encore un ?</div>${digRow(nx)}</div>`:`<div class="card flat"><p class="small muted">Rien d'autre à creuser pour l'instant : de nouveaux problèmes arrivent avec tes chapitres.</p></div>`}
    <button class="${nx?"btn-sec":"btn-primary btn-big"}" id="digback">Retour à la mine</button>`);
if(nb||newGrade||nivUp)setTimeout(bigMoment,250);{const nu=document.getElementById("nivup");if(nu)nu.onclick=()=>{homeTab="prog";screenHome();const c=document.getElementById("mon-niveau");if(c)c.scrollIntoView({block:"center"});};}
updBanner("bilan");ypCount();
app.querySelectorAll(".dig-row").forEach((b)=>(b.onclick=()=>startDig(b.dataset.code)));
document.getElementById("digback").onclick=()=>{homeTab="prob";session=null;screenHome();};
return;
}

const shortMsg=session.stopped&&session.i<session.plan.length?"Séance interrompue : tu reprendras demain. Tu peux aussi continuer maintenant."
:session.fmt==="defi"?(n===1?"Une seule question aujourd'hui : c'était le défi du jour. ":"C'était le défi du jour. ")+"Tu peux continuer autant que tu veux."

:Date.now()-session.start<4*6e4?"Séance courte aujourd'hui. Tu peux continuer autant que tu veux.":"";

h(`${brand}${session.weekly?'<div class="eyebrow">⛏️ La mine · problème de la semaine</div>':""}<h2>${esc(sumTitle(n,sc))}</h2>
  ${state.streak.last!==day()
?`<div class="card flat streak filon-attente"><span class="flame" aria-hidden="true">🔥</span><div><b>${filonVif()?"Ton filon : "+plur(state.streak.count,"jour","jours"):"Ton filon repart à 1"}</b><div class="small muted">${filonVif()?"Pas encore compté aujourd'hui : il avance":"Il repart"} dès que tu essaies une question, même si ta réponse est fausse.</div><div class="small tomorrow">Demain : <b>${tomorrowLabel()}</b></div>${sumGoal(g1)}</div></div>`
:`<div class="card flat streak"><span class="flame${session.filonUp?" flame-up":""}" aria-hidden="true">🔥</span><div><b>Ton filon : ${state.streak.count} ${state.streak.count>1?"jours":"jour"}</b>${state.streak.count>=3?' <span class="muted">· tu es sur un bon filon !</span>':""}${state.streak.best>1?`<span class="small muted"> · record ${state.streak.best}</span>`:""}<div class="small muted">Reviens demain : ton filon passe à ${plur(state.streak.count+1,"jour","jours")}${state.streak.count+1>(state.streak.best||0)?" (nouveau record)":""}.</div><div class="small tomorrow">Demain : <b>${tomorrowLabel()}</b></div>${sumGoal(g1)}</div></div>`}
  ${summaryByNotion()}
  ${weekLine()}
  <div class="card stack">${scoreRow(n,sc)}
  ${ypRow}${session.rebuilt?`<p class="small">🪜 Tu as reconstruit ${session.rebuilt>1?session.rebuilt+" solutions":"une solution"} pas à pas : ça compte aussi.</p>`:""}</div>
  ${session.weekly&&Engine.digMore(state,1).length?'<div class="card flat stack mine-dig"><div class="eyebrow">⛏️ Creuser encore</div><p class="small muted">D\'autres grands problèmes t\'attendent dans la mine, si tu en veux encore.</p><button class="btn-sec" id="digmine">⛏️ Creuser encore</button></div>':""}
  ${session.ctest?(()=>{const ct=session.ctest,a=ctestNote(ct),b=ct.before,k=ct.row?jsEtat(ct.row):null;
const nTxt=a===null?(ct.row&&!ct.code&&!ct.row.lv?"":isFR()?"Le niveau apparaît après 3 réponses.":"La note apparaît après 3 réponses."):b===null?(isFR()?"Premier niveau de maîtrise.":"Première note."):a>b?"En progrès : "+noteTxt(b)+" → "+noteTxt(a)+".":a<b?"Avant : "+noteTxt(b)+". "+(isFR()?"Il remontera":"Elle remontera")+" avec la pratique.":isFR()?"Niveau stable.":"Note stable.";
return`<div class="card flat stack"><div class="eyebrow">Je sais…</div><div class="spread"><span>${esc(ct.label)}</span>${a!==null?`<span class="note ${noteCls(a)}">${noteTxt(a)}</span>`:""}</div>${k?`<div class="small">${etatHtml(k)}${ct.etat0&&ct.etat0!==k?` <span class="muted">(avant : ${ETAT[ct.etat0]})</span>`:""}</div>`:""}${nTxt?`<div class="small muted">${nTxt}</div>`:""}<button id="backcomps" class="btn-big">Retour à ma progression</button></div>`;})():""}
  ${newGrade}${nivUp}${nb}
  ${(state.carnet||[]).length?`<div class="card flat stack"><div class="spread"><span>✨ À polir</span><b>${carnetLeft(state.carnet)}</b></div><span class="small muted">${carnetWeekN()?carnetWeekTxt()+" · ":""}Pour polir une pépite : ${carnetRule()}.</span><button class="btn-primary" id="carnetagain">${session.carnet?"Continuer à polir":"✨ Polir mes pépites maintenant"}</button></div>`:session.carnet?'<div class="card flat"><p>✨ Rien à polir : bravo !</p></div>':""}
  ${bilanProps({n,sc,fier:!!(newGrade||session.minFresh||(session.prepKind&&n>=3&&sc/ n>=0.8))})}
  <div class="card flat">${commentBox("Une remarque sur l'application ?","Ce qui te plaît, ce qui te gêne, une idée… (n'écris pas ton nom)","app")}</div>
  ${n<=2&&shortMsg&&!session.weekly&&!session.carnet&&!session.prep?`<div class="card flat stack"><p class="small">${shortMsg}</p><button class="btn-sec" id="again">➕ Encore une séance</button></div>`:""}
  <button class="btn-primary btn-big" id="home">Retour à l'accueil</button>`);
ecranCols();bindComment(app,"app");bindInstall(screenHome);bindShare();bindPlusDefi();bindCtestProp();

if(document.getElementById("again"))document.getElementById("again").onclick=()=>{if(n===1)Engine.otherFormat(state);session=null;save();startSession();};
if(nb||newGrade||nivUp)setTimeout(bigMoment,250);{const nu=document.getElementById("nivup");if(nu)nu.onclick=()=>{homeTab="prog";screenHome();const c=document.getElementById("mon-niveau");if(c)c.scrollIntoView({block:"center"});};}
updBanner("bilan");ypCount();
document.getElementById("home").onclick=()=>{homeTab="today";screenHome();};
const bindCur=()=>{const b=document.getElementById("curbonus");if(b)b.onclick=()=>(b.dataset.b==="hist"?openHist(screenHome):openCur(screenHome,"bilan"));};
bindCur();

if(!xReady())window.loadPack("x").then(()=>{const sl=document.getElementById("curslot");if(sl){sl.outerHTML=curBonus();bindCur();}},()=>{});
if(document.getElementById("carnetagain"))document.getElementById("carnetagain").onclick=()=>startCarnet();
if(document.getElementById("backcomps")){const bk=session.ctest&&session.ctest.back;document.getElementById("backcomps").onclick=()=>screenProgress(bk);}
if(document.getElementById("digmine"))document.getElementById("digmine").onclick=()=>{homeTab="prob";session=null;screenHome();};
}




function screenRandom(back){
if(!Chap.ok(null))return Chap.need(null,()=>screenRandom(back));
const ids=Engine.catalog(state.profile).map((n)=>n.id).filter((id)=>GEN[id]);
if(!ids.length){toast("Aucune notion pour cette classe.");back();return;}


const sys=(state.profile&&state.profile.system)||"CH";
const cur=typeof CURIEUX!=="undefined"&&typeof Curieux!=="undefined"?CURIEUX.filter((c)=>!c.sys||c.sys===sys):[];



const nh=typeof HISTOIRE!=="undefined"?HISTOIRE.length:0,rub=Math.random();
if(cur.length&&rub>=0.8&&rub<0.9)return screenCurious(Curieux.build(cur[Math.floor(Math.random()*cur.length)].key),back,"",()=>screenRandom(back));
if(nh&&rub>=0.9)return screenHistory(Math.floor(Math.random()*nh),back,()=>screenRandom(back));
let q=null;
for(let k=0;k<20&&!q;k++){
const id=ids[Math.floor(Math.random()*ids.length)],d=1+Math.floor(Math.random()*4);
try{q=Engine.make(state,id,d,1+Math.floor(Math.random()*1e9));}catch(e){q=null;}
}
if(!q){toast("Pas de question tirée : réessaie.");back();return;}


let pour="";try{const cl=Engine.classesFor(q.id,q,state.profile),own=state.profile.grade,nom=(g)=>((SYSTEMS[state.profile.system]||{}).grades||[]).concat(((typeof SYSTEMS_HIDDEN!=="undefined"&&SYSTEMS_HIDDEN[state.profile.system])||{}).grades||[]).find((x)=>x[0]===g);
pour=cl.length?" · pour : "+cl.map((c)=>c.label).join(", ")+(cl.some((c)=>c.grade===own)?"":" (révision en "+((nom(own)||[0,"ta classe"])[1])+")"):" · révision (années antérieures)";}catch(e){pour="";}
renderQuestion(q,{eyebrow:"🎲 Au hasard · "+q.code+" · niveau "+q.d+pour,onDone:()=>0,onNext:()=>screenRandom(back)});
}

function showCode(){


if(location.hash==="#france"||location.hash==="#france-off"){
const on=location.hash==="#france";
try{if(on)localStorage.setItem("m2m-france","1");else localStorage.removeItem("m2m-france");}catch(e){}
history.replaceState(null,"",location.pathname);
if(!on){location.reload();return true;}
SYSTEMS.FR=SYSTEMS_HIDDEN.FR;
if(typeof draft!=="undefined"&&draft)draft.system="FR";
screenLevel();toast("Aperçu France activé sur cet appareil (…/#france-off pour le retirer).",4000);
return true;
}



if(typeof window.__m2mMode==="function"&&window.__m2mMode()!=="tout"&&/^#(q-|l-|auteur|decouvrir|parents?\b|enseignants)/.test(location.hash)){
window.ensurePacks(null).catch(()=>{history.replaceState(null,"",location.pathname);state&&state.placed?screenHome():screenWelcome();toast("Pas de connexion : cette page n'est pas encore sur cet appareil.");});
return true;
}
if(typeof presentRoute==="function"&&presentRoute())return true;
if(typeof parentRoute==="function"&&parentRoute())return true;
if(location.hash==="#confidentialite"){screenLegal(()=>{history.replaceState(null,"",location.pathname);state&&state.placed?screenHome():screenWelcome();});return true;}

const ml=/^#l-([a-z0-9]+)$/.exec(location.hash);
if(ml&&typeof LESSONS!=="undefined"&&LESSONS[ml[1]]){screenLesson(ml[1],()=>{history.replaceState(null,"",location.pathname);state&&state.placed?screenHome():screenWelcome();},false,false);return true;}

const mv=/^#v-([a-z0-9]+)$/.exec(location.hash);
if(mv&&typeof VISU!=="undefined"&&VISU.TITRES[mv[1]]){
const backV=()=>{history.replaceState(null,"",location.pathname);state&&state.placed?screenHome():screenWelcome();};
h(`${brand}<div class="eyebrow">🎬 Visualise</div><div class="card stack vz-screen"><h2>${VISU.TITRES[mv[1]]}</h2><div class="act-step vz-step"><div id="vz" class="stack"></div></div></div><button type="button" class="btn-ghost" id="vzback">Retour</button>`);
VISU.mount(document.getElementById("vz"),mv[1]);document.getElementById("vzback").onclick=backV;
return true;
}
const m=/^#q-(.+)$/.exec(location.hash);
if(!m)return false;
const back0=()=>{history.replaceState(null,"",location.pathname);state&&state.placed?screenHome():screenWelcome();};
if(/^cur-/.test(m[1])&&typeof Curieux!=="undefined"){const cq=Curieux.fromCode(m[1]);if(cq){screenCurious(cq,back0);return true;}}
let q=Engine.fromCode(m[1],state&&state.profile);

if(q){const n=NOTIONS.find((x)=>x.id===q.id),y=(n&&n.CH&&n.CH[0])||12;q=Engine.finalize({profile:{system:"CH",grade:y}},q.id,q);}
if(!q){h(`${brand}<div class="card flat"><h3>Code inconnu</h3><p class="muted">« ${esc(m[1])} » ne correspond à aucune question.</p></div>`);return true;}
const back=()=>{history.replaceState(null,"",location.pathname);state&&state.placed?screenHome():screenWelcome();};
renderQuestion(q,{eyebrow:"Question "+q.code+" (consultation)",onDone:()=>0,onNext:back});
return true;
}
window.addEventListener("hashchange",()=>showCode()||restoreFromHash());










var Upd={
ready:false,scr:"",lastCheck:0,reg:null,gap:30*60*1000,
reload:()=>location.reload(),
safe(){return(Upd.scr==="home"||Upd.scr==="bilan")&&!homeBusy()&&!app.querySelector(".qtext, .lesson-card");},
check(now=Date.now()){if(!Upd.reg||now-Upd.lastCheck<Upd.gap)return false;Upd.lastCheck=now;try{Upd.reg.update().catch(()=>{});}catch(e){}return true;},
found(){if(Upd.ready)return;Upd.ready=true;updBanner(Upd.scr);},
visible(){if(Upd.ready&&Upd.safe()){Upd.reload();return true;}Upd.check();return false;},
};

function updBanner(where){
if(typeof Upd==="undefined"||!Upd)return;
Upd.scr=where||"";
if(!where||!Upd.ready||app.querySelector(".upd-line"))return;
app.insertAdjacentHTML("afterbegin",'<div class="upd-line" role="status"><span>🎁 <b>Nouvelle version prête</b><br><small class="upd-sub">Rien n’est perdu : ta progression est gardée.</small></span><button type="button" class="upd-btn" id="updgo">Mettre à jour</button></div>');
document.getElementById("updgo").onclick=()=>Upd.reload();
}
if("serviceWorker"in navigator&&location.protocol==="https:"&&!/claude/.test(location.hostname)){
const sw=navigator.serviceWorker;
let had=!!sw.controller;
sw.addEventListener("controllerchange",()=>{if(had)Upd.found();had=true;});
sw.register("sw.js").then((reg)=>{Upd.reg=reg;Upd.lastCheck=Date.now();}).catch(()=>{});
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")Upd.visible();});
}


ping("open");
try{if(location.protocol==="https:"&&!/claude/.test(location.hostname))collectFlush();}catch(e){}



if(window.__reprise&&typeof window.packsOk==="function"&&window.packsOk(window.__reprise)){const rp=window.__reprise;window.__reprise=null;setProfile(rp);}
else if(state&&state.profile&&typeof window.packsOk==="function"&&!window.packsOk(state.profile))window.ensurePacks(null).catch(()=>{app.innerHTML='<section class="card"><h2>Pas de connexion</h2><p>Reconnecte-toi, puis rouvre l\'app.</p></section>';});
else if(!showCode()&&!restoreFromHash()){if(state&&state.placed)screenHome();else if(state&&state.placement){toast("On reprend ton positionnement là où tu l'avais laissé.");startPlacement();}else{state=null;screenWelcome();}}




function showSplash(){



const b=document.querySelector(".splash.boot");
if(b){
b.classList.remove("boot");document.documentElement.classList.remove("pre-splash");
const by=()=>{b.classList.add("out");setTimeout(()=>b.remove(),500);};
const dt=performance.now()-(+b.dataset.t0||0);
b.onclick=by;setTimeout(by,Math.max(300,(matchMedia("(prefers-reduced-motion: reduce)").matches?1600:4500)-dt));
return;
}
const d=document.createElement("div");d.className="splash";d.setAttribute("aria-hidden","true");


const nm=APP_NAME.endsWith("²")?'<span class="splash-txt-or">'+APP_NAME.slice(0,-1)+'</span><span class="splash-sq">²</span>':APP_NAME;
d.innerHTML=`<div class="splash-ring"><svg class="splash-circle" viewBox="0 0 172 172"><circle cx="86" cy="86" r="82"/></svg><div class="splash-nug">${LOGO_NUGGET.replace('viewBox="0 0 512 512"','viewBox="86 128 344 270"')}<i class="splash-glint"></i></div>${typeof LOGO_SQ2==="string"?LOGO_SQ2:""}<b class="spk s1">✦</b><b class="spk s2">✦</b><b class="spk s3">✦</b></div><div class="splash-txt"><div class="splash-name">${nm}</div><div class="splash-tag">${APP_TAGLINE_FUN}</div></div>`;
document.body.appendChild(d);

document.documentElement.classList.remove("pre-splash");



const lay=()=>{if(!d.isConnected)return;const W=innerWidth,H=innerHeight;if(H<200||W<200)return;
const tx=d.querySelector(".splash-txt"),th=tx.offsetHeight,gap=18,m=16;
const D=Math.max(172,Math.min(0.6*W,300,H-th-gap-2*m)),top=Math.max(m,(H-(D+gap+th))/ 2);
d.style.setProperty("--sp-s",String(D/ 172));d.style.setProperty("--sp-y",Math.round(top+D/ 2-H/ 2)+"px");
tx.style.top=Math.round(top+D+gap)+"px";};
lay();requestAnimationFrame(lay);addEventListener("resize",lay);
const bye=()=>{d.classList.add("out");setTimeout(()=>d.remove(),500);};
d.onclick=bye;setTimeout(bye,matchMedia("(prefers-reduced-motion: reduce)").matches?1600:4500);
}


const splashJour=()=>new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10);
const splashInstalle=!!((window.matchMedia&&matchMedia("(display-mode: standalone)").matches)||navigator.standalone);
const splashGrand=/\becran-(tablette|ordi)\b/.test(document.documentElement.className);
let splashDeja=false;try{splashDeja=localStorage.getItem("m2m-splash")===splashJour();}catch(e){}
if((splashInstalle||(splashGrand&&!splashDeja))&&typeof LOGO_NUGGET==="string"&&location.hash.length<=1){
if(!splashInstalle){try{localStorage.setItem("m2m-splash",splashJour());}catch(e){}}
showSplash();
}else{document.documentElement.classList.remove("pre-splash");
const b=document.querySelector(".splash.boot");if(b)b.remove();}
