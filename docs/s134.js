








(function(){
if(typeof VARX==="undefined"||typeof TRX==="undefined")return;
const{r6,fT,fS,QN,QX,QSet,QP,GR,GX,GSet,GP,TX}=TRX;
const pk=(a)=>a[Math.floor(R.rand()*a.length)];
const ri=(a,b)=>R.int(a,b),nz=(a,b)=>R.nz(a,b);
const TR=(v,m)=>({v,m}),TSt=(s,m)=>({s,m}),TP=(vals,m)=>({spec:{kind:"pair",values:vals.map(r6)},m});
const g2=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a;};
const par=(v)=>(v<0?"("+fT(v)+")":fT(v));
const sg=(v)=>(v<0?" - "+fT(-v):" + "+fT(v));

const P2=(cs,x="x")=>{let o="";const d=cs.length-1;cs.forEach((c,i)=>{c=r6(c);if(!c)return;const p=d-i,a=Math.abs(c),k=p===0?fT(a):a===1?"":fT(a),t=k+(p===0?"":p===1?x:x+"^{"+p+"}");o+=o===""?(c<0?"-":"")+t:(c<0?" - ":" + ")+t;});return o||"0";};
const pv=(cs,x)=>cs.reduce((a,c)=>a*x+c,0);
const xm=(p,x="x")=>(p===0?x:p>0?x+" - "+fT(p):x+" + "+fT(-p));
const lim=(to)=>"\\lim_{x \\to "+to+"}";
const cases=(rows)=>"f(x) = \\begin{cases} "+rows.map(([e,c])=>e+" & \\text{si } "+c).join(" \\\\ ")+" \\end{cases}";
const choose=(q,opts,sol,o)=>{const k=opts.findIndex((x)=>x[1])+1;
const x=QN(q+opts.map((x,i)=>"<br><b>"+(i+1)+")</b>&nbsp; "+x[0]).join("")+"<br>Tape le numéro de la bonne proposition.",k,sol+" C'est la proposition "+k+".",
{ctx:o.ctx,guide:(o.guide||[]).concat([GR("Numéro de la bonne proposition ?",k,k+") "+opts[k-1][0]+".")]),traps:opts.map((x,i)=>(x[1]?null:TR(i+1,x[2]))).filter(Boolean)});
return Object.assign(x,{choix:opts.length,shownOk:true});};
const L14={},T14={},C14L={};
const prof14=()=>{const p=typeof state!=="undefined"&&state&&state.profile;return!!(p&&p.system==="CH"&&p.track!=="mp"&&p.grade===14);};

const horsMA1=(id,q)=>{const p=(typeof Engine!=="undefined"&&Engine.curProf)||(typeof state!=="undefined"&&state&&state.profile);if(!p||p.niv==="R"||typeof HORS_MA1==="undefined"||!HORS_MA1[id])return false;
const t=String(q.ctx||"")+" "+String(q.q||"");return HORS_MA1[id].some((r)=>r.test(t));};

const C14=(f)=>()=>{const q=f();return q?Object.assign({},q,{co:[14]}):q;};
const add=(id,lv,fns)=>{(L14[id]=L14[id]||{})[lv]=C14(()=>{for(let t=0;t<20;t++){let q=null;try{q=pk(fns)();}catch(e){q=null;}if(q&&!horsMA1(id,q))return q;}return GEN[id](lv);});};
const pool=(id,lv)=>[()=>GEN[id](lv)].concat(((typeof VAR!=="undefined"&&VAR[id]&&VAR[id][lv])||[]).filter((f)=>!f.co),((VARX[id]&&VARX[id][lv])||[]).filter((f)=>!f.co));

const old=(id,lv,ctxs)=>()=>{const fs=pool(id,lv),hit=(c)=>ctxs.some((x)=>(x.endsWith("*")?String(c||"").startsWith(x.slice(0,-1)):x===c));
for(let t=0;t<80;t++){let q=null;try{q=pk(fs)();}catch(e){q=null;}if(q&&hit(q.ctx))return q;}return null;};




const __reg=(__ks,__ts)=>{

globalThis.NO14=(id,lv)=>(L14[id]&&L14[id][lv]?L14[id][lv]():null);
globalThis.PRET14=(globalThis.PRET14||[]).concat(__ks);
for(const id of __ks)for(const lv of[1,2,3]){const f=()=>NO14(id,lv);f.co=[14];f.only=true;VARX[id]=VARX[id]||{};VARX[id][lv]=(VARX[id][lv]||[]).concat([f]);}

const getter=(O,id,v14)=>{if(!O)return;const d0=Object.getOwnPropertyDescriptor(O,id),prev=()=>(d0?(d0.get?d0.get.call(O):d0.value):undefined);
Object.defineProperty(O,id,{configurable:true,enumerable:true,get:()=>(prof14()?v14:prev()),set:(v)=>Object.defineProperty(O,id,{value:v,writable:true,configurable:true,enumerable:true})});};
for(const id of __ts){if(typeof TECH!=="undefined")getter(TECH,id,T14[id]);if(typeof COMPS!=="undefined"&&C14L[id])getter(COMPS,id,C14L[id]);}
};



const oldT14=(id,lv,re,ctx)=>()=>{const fs=pool(id,lv);for(let t=0;t<60;t++){let q=null;try{q=pk(fs)();}catch(e){q=null;}if(q&&!q.ctx&&re.test(String(q.q)))return Object.assign({},q,{ctx});}return null;};
add("polyfact",1,[oldT14("polyfact",1,/Sachant que/,"racine-donnee"),oldT14("polyfact",2,/racine évidente/,"racine-evidente")]);
add("polyfact",2,[oldT14("polyfact",2,/racine évidente/,"racine-evidente"),oldT14("polyfact",3,/x\^4/,"bicarree"),oldT14("polyfact",1,/Sachant que/,"racine-donnee")]);
add("polyfact",3,[oldT14("polyfact",3,/^(?!.*x\^4)/,"racine-frac"),oldT14("polyfact",3,/x\^4/,"bicarree"),oldT14("polyfact",2,/racine évidente/,"racine-evidente")]);
T14.polyfact=[["Racine donnée ou évidente, Horner",["racine-donnee","racine-evidente"]],["Bicarrée (t = x²)",["bicarree"]],["Deux racines entières et une fractionnaire",["racine-frac"]]];
C14L.polyfact=["Racine donnée, Horner, trinôme restant","Racine évidente, bicarrée","Racine fractionnaire, bicarrée (épreuve)"];
__reg(["polyfact"],["polyfact"]);
globalThis.C34C14={r6,fT,fS,QN,QX,QSet,QP,GR,GX,GSet,GP,TX,pk,ri,nz,TR,TSt,TP,g2,par,sg,P2,pv,xm,lim,cases,choose,L14,T14,C14L,prof14,horsMA1,C14,add,pool,old,__reg};
})();

