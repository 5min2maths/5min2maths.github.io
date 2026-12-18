











(function(){
if(typeof VARX==="undefined"||typeof TRX==="undefined"||typeof GEN==="undefined")return;
const{r6,fS,QN,QR,QX,QSet,QS,GR}=TRX;
const pk=(a)=>a[Math.floor(R.rand()*a.length)];
const ri=(a,b)=>R.int(a,b);
const TR=(v,m)=>({v,m});
const gcd=(a,b)=>(b?gcd(b,a%b):Math.abs(a));
const lcm=(a,b)=>(a*b)/ gcd(a,b);
const N=(v)=>{const s=String(+(+v).toFixed(6)),neg=s.startsWith("-"),[i,f]=s.replace("-","").split(".");return(neg?"-":"")+(+i>=1000?i.replace(/\B(?=(\d{3})+(?!\d))/g,"\\,"):i)+(f?"{,}"+f:"");};
const NP=(v)=>(v<0?"("+N(v)+")":N(v));
const D=(v)=>N(v).replace("{,}",",").replace(/\\,/g," ");
const Fr=(n,d)=>"\\frac{"+n+"}{"+d+"}";
const FrS=(n,d)=>{if(d<0){n=-n;d=-d;}const g=gcd(n,d)||1,a=n/ g,b=d/ g;return b===1?String(a):(a<0?"-":"")+Fr(Math.abs(a),b);};
const U=(u)=>"\\ \\text{"+u+"}";
const PC=(v)=>N(v)+"\\,\\%";
const sh=(a)=>a.map((x)=>[R.rand(),x]).sort((p,q)=>p[0]-q[0]).map((x)=>x[1]);
const fac=(n)=>{const o=[];for(let p=2;n>1;p++){let e=0;while(n%p===0){n/=p;e++;}if(e)o.push(e>1?p+"^{"+e+"}":String(p));}return o.join(" \\times ");};
const sg=(v)=>(v<0?" - "+N(-v):" + "+N(v));
const L10={},T10={},C10={};
const prof10=()=>{const p=typeof state!=="undefined"&&state&&state.profile;return!!(p&&p.system==="FR"&&p.grade===10);};
const C10q=(f)=>()=>{const q=f();return q?Object.assign({},q,{fr:[10]}):q;};

const HORS10=/forme canonique|discriminant|\\Delta\b|trinôme|syst[èe]me d'équations|produit scalaire|\\sqrt\[3\]|racine cubique|probabilités totales|dérivée|Jass|\bjass\b/;
const ST10={profile:{system:"FR",grade:10,track:"college"}};
const horsFR10=(id,q)=>{if(typeof horsCO!=="function")return false;const h=Object.assign({},q);delete h.fr;try{return!!horsCO(ST10,id,h);}catch(e){return false;}};
const okId=(id,q)=>!!q&&!HORS10.test(String(q.q)+" "+String(q.sol||""))&&!horsFR10(id,q);
let CUR=null;
const FN10={};
const add=(id,lv,fns)=>{(FN10[id]=FN10[id]||{})[lv]=fns;(L10[id]=L10[id]||{})[lv]=C10q(()=>{const prev=CUR;CUR=id;try{for(let t=0;t<30;t++){let q=null;try{q=pk(fns)();}catch(e){q=null;(globalThis.__E10=globalThis.__E10||[]).push(id+" "+lv+" "+e.message);}if(q&&okId(id,q))return q;}for(let t=0;t<60;t++){let q=null;try{q=fns[t%fns.length]();}catch(e){q=null;}if(q&&okId(id,q))return q;}return GEN[id](lv);}finally{CUR=prev;}});};
const pool=(id,lv)=>[()=>GEN[id](lv)].concat(((typeof VAR!=="undefined"&&VAR[id]&&VAR[id][lv])||[]).filter((f)=>!f.co&&!f.fr),((VARX[id]&&VARX[id][lv])||[]).filter((f)=>!f.co&&!f.fr));
const hit=(ctxs)=>(c)=>ctxs.some((x)=>(x.endsWith("*")?String(c||"").startsWith(x.slice(0,-1)):x===c));
const old=(id,lv,ctxs)=>()=>{const fs=pool(id,lv),h=hit(ctxs);for(let t=0;t<150;t++){let q=null;try{q=pk(fs)();}catch(e){q=null;}if(q&&h(q.ctx)&&okId(CUR||id,q))return q;}return null;};

const gen=(id,lv,ctx,re,no)=>()=>{const fs=pool(id,lv);for(let t=0;t<120;t++){let q=null;try{q=pk(fs)();}catch(e){q=null;}if(q&&!q.ctx&&okId(CUR||id,q)&&(!re||re.test(q.q))&&(!no||!no.test(q.q)))return Object.assign({},q,{ctx});}return null;};
const V=(q,v,sol,ctx,guide,traps)=>QN(q,v,sol,{ctx,guide:guide||[],traps:traps||[],canon:String(r6(v)).replace(".",",")});
const VF=(q,v,sol,ctx,guide,traps)=>QN(q,v,sol,{ctx,guide:guide||[],traps:traps||[],canon:fS(v)});
const VR=(q,v,rd,sol,ctx,guide,traps)=>QR(q,v,rd,sol,{ctx,guide:guide||[],traps:traps||[]});
const VX=(q,e,sol,ctx,guide,traps)=>QX(q,e,sol,{ctx,guide:guide||[],traps:traps||[]});
const VS=(q,vals,sol,ctx,guide)=>QSet(q,vals,sol,{ctx,guide:guide||[],traps:[]});
const choose=(q,opts,sol,ctx)=>{const k=opts.findIndex((x)=>x[1])+1;
const x=QN(q+opts.map((x,i)=>"<br><b>"+(i+1)+")</b>&nbsp; "+x[0]).join("")+"<br>Tape le numéro de la bonne proposition.",k,sol+" C'est la proposition "+k+".",{ctx,canon:String(k),traps:opts.map((x,i)=>(x[1]?null:TR(i+1,x[2]||"Relis la situation."))).filter(Boolean)});
return Object.assign(x,{choix:opts.length,shownOk:true});};
const own=(id,lvs,tech,comps)=>{for(const lv of[1,2,3])add(id,lv,lvs[lv]);T10[id]=tech;C10[id]=comps;};
const ctxOf=(T)=>T.flatMap((x)=>x[1]);




const __reg=(__ks,__ts)=>{
globalThis.PRETFR10=(globalThis.PRETFR10||[]).concat(__ks.filter((id)=>GEN[id]));
if(typeof UPFR!=="undefined"&&UPFR[10])for(const id of __ks)delete UPFR[10][id];
for(const id of __ks){if(!GEN[id])continue;for(const lv of[1,2,3]){if(!L10[id][lv])continue;const f=()=>NOFR10(id,lv);f.fr=[10];f.co=[];f.only=true;VARX[id]=VARX[id]||{};VARX[id][lv]=(VARX[id][lv]||[]).concat([f]);}}
const getter=(O,id,v)=>{if(!O)return;const d0=Object.getOwnPropertyDescriptor(O,id),prev=()=>(d0?(d0.get?d0.get.call(O):d0.value):undefined);
Object.defineProperty(O,id,{configurable:true,enumerable:true,get:()=>(prof10()?v:prev()),set:(x)=>Object.defineProperty(O,id,{value:x,writable:true,configurable:true,enumerable:true})});};
for(const id of __ts){if(typeof TECH!=="undefined"&&T10[id]&&T10[id].length)getter(TECH,id,T10[id]);if(typeof COMPS!=="undefined"&&C10[id])getter(COMPS,id,C10[id]);}
};
globalThis.FRCH10={r6,fS,QN,QR,QX,QSet,QS,GR,pk,ri,TR,gcd,lcm,N,NP,D,Fr,FrS,U,PC,sh,fac,sg,L10,T10,C10,prof10,C10q,HORS10,ST10,horsFR10,okId,FN10,add,pool,hit,old,gen,V,VF,VR,VX,VS,choose,own,ctxOf,get CUR(){return CUR;},set CUR(v){CUR=v;},__reg};
})();

