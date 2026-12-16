











(function(){
if(typeof VARX==="undefined"||typeof TRX==="undefined"||typeof GEN==="undefined")return;
const{r6,fS,QN,QR,QX,QSet,QP,GR}=TRX;
const pk=(a)=>a[Math.floor(R.rand()*a.length)];
const ri=(a,b)=>R.int(a,b);
const TR=(v,m)=>({v,m});
const N=(v)=>{const s=String(+(+v).toFixed(6)),neg=s.startsWith("-"),[i,f]=s.replace("-","").split(".");return(neg?"-":"")+(+i>=1000?i.replace(/\B(?=(\d{3})+(?!\d))/g,"\\,"):i)+(f?"{,}"+f:"");};
const NP=(v)=>(v<0?"("+N(v)+")":N(v));
const sg=(v)=>(v<0?" - "+N(-v):" + "+N(v));
const sh=(a)=>a.map((x)=>[R.rand(),x]).sort((p,q)=>p[0]-q[0]).map((x)=>x[1]);
const L11={},T11={},C11={};
const prof11=()=>{const p=typeof state!=="undefined"&&state&&state.profile;return!!(p&&p.system==="FR"&&p.grade===11);};

const fx=(t)=>(typeof t==="string"?t.replace(/\b([Ll])is (?:sa|la) pente\b/g,"$1is le coefficient directeur").replace(/\bsa pente\b/g,"son coefficient directeur").replace(/\b([Ll])a pente de la droite\b/g,(m,a)=>(a==="L"?"L":"l")+"e coefficient directeur de la droite"):t);
const C11q=(f)=>()=>{const q=f();if(!q)return q;const o=Object.assign({},q,{fr:[11],q:fx(q.q),sol:fx(q.sol)});if(q.guide)o.guide=q.guide.map((g)=>Object.assign({},g,{ask:fx(g.ask),sol:fx(g.sol)}));return o;};

const HORS11=/\\ln\b|\bln\s*\(|logarithme|primitive|intégrale|\\int\b|\\sqrt\[3\]|racine cubique|\\binom|loi binomiale|\\cos'|\\sin'|x\^\{\d\/\d\}|x\^\{\\frac|\bJass\b|\bjass\b/;
const ST11={profile:{system:"FR",grade:11,track:"college"}};
const horsFR11=(id,q)=>{if(typeof horsCO!=="function")return false;const h=Object.assign({},q);delete h.fr;try{return!!horsCO(ST11,id,h);}catch(e){return false;}};
const okId=(id,q)=>!!q&&!HORS11.test(String(q.q)+" "+String(q.sol||""))&&!horsFR11(id,q);
let CUR=null;
const FN11={};
const add=(id,lv,fns)=>{(FN11[id]=FN11[id]||{})[lv]=fns;(L11[id]=L11[id]||{})[lv]=C11q(()=>{const prev=CUR;CUR=id;try{for(let t=0;t<30;t++){let q=null;try{q=pk(fns)();}catch(e){q=null;(globalThis.__E11=globalThis.__E11||[]).push(id+" "+lv+" "+e.message);}if(q&&okId(id,q))return q;}for(let t=0;t<60;t++){let q=null;try{q=fns[t%fns.length]();}catch(e){q=null;}if(q&&okId(id,q))return q;}return GEN[id](lv);}finally{CUR=prev;}});};
const pool=(id,lv)=>[()=>GEN[id](lv)].concat(((typeof VAR!=="undefined"&&VAR[id]&&VAR[id][lv])||[]).filter((f)=>!f.co&&!f.fr),((VARX[id]&&VARX[id][lv])||[]).filter((f)=>!f.co&&!f.fr));
const hit=(ctxs)=>(c)=>ctxs.some((x)=>(x.endsWith("*")?String(c||"").startsWith(x.slice(0,-1)):x===c));
const old=(id,lv,ctxs)=>()=>{const fs=pool(id,lv),h=hit(ctxs);for(let t=0;t<150;t++){let q=null;try{q=pk(fs)();}catch(e){q=null;}if(q&&h(q.ctx)&&okId(CUR||id,q))return q;}return null;};
const gen=(id,lv,ctx,re,no)=>()=>{const fs=pool(id,lv);for(let t=0;t<120;t++){let q=null;try{q=pk(fs)();}catch(e){q=null;}if(q&&!q.ctx&&okId(CUR||id,q)&&(!re||re.test(q.q))&&(!no||!no.test(q.q)))return Object.assign({},q,{ctx});}return null;};
const V=(q,v,sol,ctx,guide,traps)=>QN(q,v,sol,{ctx,guide:guide||[],traps:traps||[],canon:String(r6(v)).replace(".",",")});
const VF=(q,v,sol,ctx,guide,traps)=>QN(q,v,sol,{ctx,guide:guide||[],traps:traps||[],canon:fS(v)});
const VR=(q,v,rd,sol,ctx,guide,traps)=>QR(q,v,rd,sol,{ctx,guide:guide||[],traps:traps||[]});
const VS=(q,vals,sol,ctx,guide)=>QSet(q,vals,sol,{ctx,guide:guide||[],traps:[]});
const VP=(q,vals,sol,ctx,guide,traps)=>QP(q,vals,sol,{ctx,guide:guide||[],traps:traps||[]});
const choose=(q,opts,sol,ctx,guide)=>{const k=opts.findIndex((x)=>x[1])+1;
const x=QN(q+opts.map((x,i)=>"<br><b>"+(i+1)+")</b>&nbsp; "+x[0]).join("")+"<br>Tape le numéro de la bonne proposition.",k,sol+" C'est la proposition "+k+".",{ctx,canon:String(k),guide:guide||[],traps:opts.map((x,i)=>(x[1]?null:TR(i+1,x[2]||"Relis la situation."))).filter(Boolean)});
return Object.assign(x,{choix:opts.length,shownOk:true});};
const own=(id,lvs,tech,comps)=>{for(const lv of[1,2,3])add(id,lv,lvs[lv]);T11[id]=tech;C11[id]=comps;};




const __reg=(__ks,__ts)=>{
globalThis.PRETFR11=(globalThis.PRETFR11||[]).concat(__ks.filter((id)=>GEN[id]));
if(typeof UPFR!=="undefined"&&UPFR[11])for(const id of __ks)delete UPFR[11][id];
for(const id of __ks){if(!GEN[id])continue;for(const lv of[1,2,3]){if(!L11[id][lv])continue;const f=()=>NOFR11(id,lv);f.fr=[11];f.co=[];f.only=true;VARX[id]=VARX[id]||{};VARX[id][lv]=(VARX[id][lv]||[]).concat([f]);}}
const getter=(O,id,v)=>{if(!O)return;const d0=Object.getOwnPropertyDescriptor(O,id),prev=()=>(d0?(d0.get?d0.get.call(O):d0.value):undefined);
Object.defineProperty(O,id,{configurable:true,enumerable:true,get:()=>(prof11()?v:prev()),set:(x)=>Object.defineProperty(O,id,{value:x,writable:true,configurable:true,enumerable:true})});};
for(const id of __ts){if(typeof TECH!=="undefined"&&T11[id]&&T11[id].length)getter(TECH,id,T11[id]);if(typeof COMPS!=="undefined"&&C11[id])getter(COMPS,id,C11[id]);}
};
globalThis.FRCH11={r6,fS,QN,QR,QX,QSet,QP,GR,pk,ri,TR,N,NP,sg,sh,L11,T11,C11,prof11,fx,C11q,HORS11,ST11,horsFR11,okId,FN11,add,pool,hit,old,gen,V,VF,VR,VS,VP,choose,own,get CUR(){return CUR;},set CUR(v){CUR=v;},__reg};
})();

