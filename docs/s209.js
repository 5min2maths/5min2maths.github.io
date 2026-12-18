














(function(){
if(typeof VARX==="undefined"||typeof TRX==="undefined"||typeof GEN==="undefined"||typeof NOFR4==="undefined"||typeof NOFR5==="undefined"||typeof NOFR6==="undefined")return;
const{r6,fS,QN,QR,QSet,GR}=TRX;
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
const sh=(a)=>a.map((x)=>[R.rand(),x]).sort((p,q)=>p[0]-q[0]).map((x)=>x[1]);
const fac=(n)=>{const o=[];for(let p=2;n>1;p++){let e=0;while(n%p===0){n/=p;e++;}if(e)o.push(e>1?p+"^{"+e+"}":String(p));}return o.join(" \\times ");};
const L3={},T3={},C3={};
const prof3=()=>{const p=typeof state!=="undefined"&&state&&state.profile;return!!(p&&p.system==="FR"&&p.grade===9);};

const voc3=(t)=>(typeof t!=="string"?t:t.replace(/Simplifie au maximum la fraction (\\\(.*?\\\))/g,"Rends la fraction $1 irréductible").replace(/fractions simplifiées au maximum/g,"fractions irréductibles").replace(/fraction simplifiée au maximum/g,"fraction irréductible"));

const PENTE=new Set(["affine","tabval","linfn","modaff"]);
const vocP=(t)=>(typeof t!=="string"?t:t.replace(/\b([Cc])alcule sa pente\b/g,"$1alcule son coefficient directeur").replace(/\b([Ll])is la pente\b/g,"$1is le coefficient directeur").replace(/\b([Ll])is sa pente\b/g,"$1is son coefficient directeur").replace(/\b([Ss])a pente\b/g,(m,a)=>(a==="S"?"S":"s")+"on coefficient directeur").replace(/\b([Ll])a pente\b/g,(m,a)=>(a==="L"?"L":"l")+"e coefficient directeur").replace(/\b([Uu])ne pente\b/g,(m,a)=>(a==="U"?"U":"u")+"n coefficient directeur").replace(/\bde pente\b/g,"de coefficient directeur").replace(/\bPente\b/g,"Coefficient directeur").replace(/\bpente\b/g,"coefficient directeur"));
const voc=(id)=>(t)=>(PENTE.has(id)?vocP(voc3(t)):voc3(t));
const C3q=(id,f)=>()=>{const q=f();if(!q)return q;const v=voc(id),o=Object.assign({},q,{fr:[9],q:v(q.q),sol:v(q.sol)});if(q.guide)o.guide=q.guide.map((g)=>Object.assign({},g,{ask:v(g.ask),sol:v(g.sol)}));if(q.hints)o.hints=q.hints.map(v);return o;};

const HORS3=/[Qq]uartile|\\cap\b|\\cup\b|arbre (?:de probabilit|pondéré)|vecteur|\\vec\b|\\overrightarrow|\\sqrt\[3\]|racine cubique|\d\s*\\sqrt|tableau de variations|in[ée]quation|discriminant|forme canonique|f\(f\(|\\circ\b|tangente (?:en|à|au)\b|tangentes\b|syst[èe]me d'équations/;
const ST3={profile:{system:"FR",grade:9,track:"college"}};
const horsFR3=(id,q)=>{if(typeof horsCO!=="function")return false;const h=Object.assign({},q);delete h.fr;try{return!!horsCO(ST3,id,h);}catch(e){return false;}};
const okId=(id,q)=>!!q&&!HORS3.test(String(q.q)+" "+String(q.sol||""))&&!horsFR3(id,q);
let CUR3=null;
const add=(id,lv,fns)=>{(L3[id]=L3[id]||{})[lv]=C3q(id,()=>{const prev=CUR3;CUR3=id;try{for(let t=0;t<30;t++){let q=null;try{q=pk(fns)();}catch(e){q=null;(globalThis.__E3=globalThis.__E3||[]).push(id+" "+lv+" "+e.message);}if(q&&okId(id,q))return q;}for(let t=0;t<60;t++){const q=fns[t%fns.length]();if(q&&okId(id,q))return q;}return GEN[id](lv);}finally{CUR3=prev;}});};
const pool=(id,lv)=>[()=>GEN[id](lv)].concat(((typeof VAR!=="undefined"&&VAR[id]&&VAR[id][lv])||[]).filter((f)=>!f.co&&!f.fr),((VARX[id]&&VARX[id][lv])||[]).filter((f)=>!f.co&&!f.fr));
const hit=(ctxs)=>(c)=>ctxs.some((x)=>(x.endsWith("*")?String(c||"").startsWith(x.slice(0,-1)):x===c));
const old=(id,lv,ctxs)=>()=>{const fs=pool(id,lv),h=hit(ctxs);for(let t=0;t<150;t++){let q=null;try{q=pk(fs)();}catch(e){q=null;}if(q&&h(q.ctx)&&okId(CUR3||id,q))return q;}return null;};

const gen=(id,lv,ctx,re,no)=>()=>{const fs=pool(id,lv);for(let t=0;t<120;t++){let q=null;try{q=pk(fs)();}catch(e){q=null;}if(q&&!q.ctx&&okId(CUR3||id,q)&&(!re||re.test(q.q))&&(!no||!no.test(q.q)))return Object.assign({},q,{ctx});}return null;};

const four=(id,lv,ctxs)=>()=>{const h=ctxs?hit(ctxs):()=>true;for(let t=0;t<60;t++){const q=NOFR4(id,lv);if(q&&h(q.ctx)&&okId(CUR3||id,q))return q;}return null;};
const five=(id,lv,ctxs)=>()=>{const h=ctxs?hit(ctxs):()=>true;for(let t=0;t<60;t++){const q=NOFR5(id,lv);if(q&&h(q.ctx)&&okId(CUR3||id,q))return q;}return null;};
const six=(id,lv,ctxs)=>()=>{const h=ctxs?hit(ctxs):()=>true;for(let t=0;t<60;t++){const q=NOFR6(id,lv);if(q&&h(q.ctx))return q;}return null;};
const V=(q,v,sol,ctx,guide,traps)=>QN(q,v,sol,{ctx,guide,traps:traps||[],canon:String(r6(v)).replace(".",",")});
const VF=(q,v,sol,ctx,guide,traps)=>QN(q,v,sol,{ctx,guide,traps:traps||[],canon:fS(v)});
const VR=(q,v,rd,sol,ctx,guide,traps)=>QR(q,v,rd,sol,{ctx,guide,traps:traps||[]});
const SO=(f)=>(...a)=>{const q=f(...a);return q?Object.assign(q,{shownOk:true}):q;};
const choose=(q,opts,sol,ctx)=>{const k=opts.findIndex((x)=>x[1])+1;
const x=QN(q+opts.map((x,i)=>"<br><b>"+(i+1)+")</b>&nbsp; "+x[0]).join("")+"<br>Tape le numéro de la bonne proposition.",k,sol+" C'est la proposition "+k+".",{ctx,canon:String(k),traps:opts.map((x,i)=>(x[1]?null:TR(i+1,x[2]||"Relis la situation."))).filter(Boolean)});
return Object.assign(x,{choix:opts.length,shownOk:true});};
const QE=(q,expr,sol,ctx,form,guide)=>({q,spec:Object.assign({kind:"expr",expr},form?{form}:{}),sol,ctx,guide:guide||[],traps:[],canon:expr.replace(/\./g,",").replace(/\*/g,"")});
const T4=globalThis.TECH4||{},C4=globalThis.COMPS4||{},T5=globalThis.TECH5||{},C5=globalThis.COMPS5||{},T6=globalThis.TECH6||{},C6=globalThis.COMPS6||{};
const L4has=(id)=>typeof PRETFR4!=="undefined"&&PRETFR4.includes(id);
const L5has=(id)=>typeof PRETFR5!=="undefined"&&PRETFR5.includes(id);

const reprise=(id,ext,tech,comps)=>{ext=ext||{};const from=L4has(id)?four:L5has(id)?five:six;
for(const lv of[1,2,3])add(id,lv,(ext["only"+lv]?[]:[from(id,Math.min(lv+1,3))]).concat(ext[lv]||[]));
T3[id]=(T4[id]||T5[id]||T6[id]||[]).concat(tech||[]);C3[id]=comps||C4[id]||C5[id]||C6[id];};

const own=(id,lvs,tech,comps)=>{for(const lv of[1,2,3])add(id,lv,lvs[lv]);T3[id]=tech;C3[id]=comps;};



const rectDec3x=()=>{const T=pk([[3,4,5],[5,12,13],[6,8,10],[8,15,17]]),k=pk([0.1,0.2,0.3,0.5]),ok=R.rand()<0.5,s=T.map((x)=>r6(x*k));if(!ok)s[2]=r6(s[2]+0.1);
const q2=s.map((x)=>r6(x*x)),sm=r6(q2[0]+q2[1]);
return choose("Un triangle a pour côtés "+M(N(s[0])+U("m"))+", "+M(N(s[1])+U("m"))+" et "+M(N(s[2])+U("m"))+". Est-il rectangle ?",[["oui",ok,"Compare "+M(N(s[2])+"^2")+" et "+M(N(s[0])+"^2 + "+N(s[1])+"^2")+"."],["non",!ok,"Compare "+M(N(s[2])+"^2")+" et "+M(N(s[0])+"^2 + "+N(s[1])+"^2")+"."]],
"Plus grand côté : "+M(N(s[2]))+" ; "+M(N(s[2])+"^2 = "+N(q2[2]))+" et "+M(N(s[0])+"^2 + "+N(s[1])+"^2 = "+N(q2[0])+" + "+N(q2[1])+" = "+N(sm))+(ok?" : égalité, le triangle est rectangle (réciproque du théorème de Pythagore).":" : pas d'égalité, le triangle n'est pas rectangle."),"rect-decimal");};
const dblProd3x=()=>{const a=ri(2,12),m=pk([1,-1]),b=pk([1,1,2,3]),v=2*a*b*m,X=(b>1?b:"")+"x",sg=m>0?" + ":" - ";
return V("Quand on développe "+M("("+X+sg+a+")^2")+", quel est le coefficient de "+M("x")+" ?",v,
"Le terme en "+M("x")+" est le double produit "+M("2 \\times "+X+" \\times "+(m>0?a:"(-"+a+")")+" = "+N(v)+"x")+" : "+M("("+X+sg+a+")^2 = "+(b>1?b*b:"")+"x^2"+sg+Math.abs(v)+"x + "+a*a)+".","double-produit",[],
[TR(a*b*m,"Le terme en \\(x\\) est le DOUBLE produit : "+M("2 \\times "+X+" \\times "+a)+"."),TR(0,"N'oublie pas le double produit : le carré d'une somme n'est pas la somme des carrés."),TR(-v,"Attention au signe.")]);};
const lin3x=()=>{const a=pk([2,3,4,5,1.5,0.5])*pk([1,-1]),b=ri(1,9),c=ri(2,9),t=pk([0,0,1,2]);
const f=t===0?N(a)+"x":t===1?Fr("x",c):"-x",co=t===0?N(a):t===1?Fr(1,c):"-1";
const opts=sh([[M("f(x) = "+f),true],[M("g(x) = "+N(a)+"x + "+b),false,"Il y a un terme constant (+ "+b+") : c'est une fonction affine, mais pas linéaire."],[M("h(x) = "+(c>5?"":c)+"x^2"),false,"x est au carré : ce n'est pas de la forme ax."],[M("k(x) = "+Fr(c,"x")),false,"x est au dénominateur : ce n'est pas de la forme ax."]]);
return choose("Laquelle de ces fonctions est linéaire ?",opts,"Une fonction linéaire s'écrit "+M("x \\mapsto ax")+" : c'est le cas de "+M("f")+", avec "+M("a = "+co)+".","reconnaitre-lineaire");};
const egalMono3x=()=>{const a=ri(2,7),b=ri(2,7);if(a===b)return null;const p=a*b;
const opts=sh([[M(a+"x \\times "+b+"x"),true],[M(a+"x + "+b+"x"),false,"C'est une somme : elle vaut "+(a+b)+"x."],[M(a+" \\times "+b+"x"),false,"Ici, x n'apparaît qu'une fois : le résultat est "+p+"x."],[M(a+"x^2 \\times "+b+"x"),false,"x² × x = x³ : le résultat est "+p+"x³."]]);
return choose("Laquelle de ces expressions est égale à "+M(p+"x^2")+" ?",opts,M(a+"x \\times "+b+"x = "+a+" \\times "+b+" \\times x \\times x = "+p+"x^2")+".","egal-monome");};
const carreSigne3x=()=>{const a=pk([2,3,4,5,6,7,8,9,0.3,0.5,1.2]),t=pk([0,1,2]),e=t===0?"(-"+N(a)+")^2":t===1?"-"+N(a)+"^2":"-(-"+N(a)+")^2",sq=r6(a*a),v=t===0?sq:-sq;
return V("Calcule "+M(e)+".",v,(t===0?"Le carré porte sur "+M("-"+N(a))+" (parenthèses) : "+M(e+" = (-"+N(a)+") \\times (-"+N(a)+") = "+N(sq)):t===1?"Le carré ne porte que sur "+M(N(a))+" : "+M(e+" = -("+N(a)+" \\times "+N(a)+") = "+N(-sq)):M("(-"+N(a)+")^2 = "+N(sq))+", puis on prend l'opposé : "+M(e+" = "+N(-sq)))+".","carre-signe",[],
[TR(-v,t===1?"Sans parenthèses, le carré ne porte que sur le nombre : le signe « − » reste devant.":"Le carré d'un nombre négatif est positif."),TR(r6(2*(v<0?-a:a)),"Le carré, c'est le nombre multiplié par lui-même, pas par 2.")]);};
const kVol3x=()=>{const k=pk([2,3,4,10,0.5]),v=r6(k*k*k);
return V("On "+(k<1?"réduit":"agrandit")+" "+pk(["un solide","une boîte","un aquarium"])+" : toutes ses longueurs sont multipliées par "+M(N(k))+". Par quel nombre son volume est-il multiplié ?",v,"Les volumes sont multipliés par "+M("k^3 = "+N(k)+"^3 = "+N(v))+".","volume-coef",[],
[TR(k,"Les longueurs sont multipliées par \\(k\\), le volume par \\(k^3\\)."),TR(r6(k*k),"\\(k^2\\) concerne les aires ; pour un volume, c'est \\(k^3\\)."),TR(r6(3*k),"\\(k^3 = k \\times k \\times k\\), pas \\(3 \\times k\\).")].filter((t)=>t.v!==v));};




const __reg=(__ks,__ts)=>{
globalThis.PRETFR3=(globalThis.PRETFR3||[]).concat(__ks.filter((id)=>GEN[id]));
if(typeof UPFR!=="undefined"&&UPFR[9])for(const id of __ks)delete UPFR[9][id];
for(const id of __ks){if(!GEN[id])continue;for(const lv of[1,2,3]){if(!L3[id][lv])continue;const f=()=>NOFR3(id,lv);f.fr=[9];f.co=[];f.only=true;VARX[id]=VARX[id]||{};VARX[id][lv]=(VARX[id][lv]||[]).concat([f]);}}
const getter=(O,id,v3)=>{if(!O)return;const d0=Object.getOwnPropertyDescriptor(O,id),prev=()=>(d0?(d0.get?d0.get.call(O):d0.value):undefined);
Object.defineProperty(O,id,{configurable:true,enumerable:true,get:()=>(prof3()?v3:prev()),set:(v)=>Object.defineProperty(O,id,{value:v,writable:true,configurable:true,enumerable:true})});};
for(const id of __ts){if(typeof TECH!=="undefined"&&T3[id]&&T3[id].length)getter(TECH,id,T3[id]);if(typeof COMPS!=="undefined"&&C3[id])getter(COMPS,id,C3[id]);}
};
globalThis.FRCH3={r6,fS,QN,QR,QSet,GR,pk,ri,TR,gcd,lcm,N,NP,D,Fr,FrS,U,sh,fac,L3,T3,C3,prof3,voc3,PENTE,vocP,voc,C3q,HORS3,ST3,horsFR3,okId,add,pool,hit,old,gen,four,five,six,V,VF,VR,SO,choose,QE,T4,C4,T5,C5,T6,C6,L4has,L5has,reprise,own,rectDec3x,dblProd3x,lin3x,egalMono3x,carreSigne3x,kVol3x,get CUR3(){return CUR3;},set CUR3(v){CUR3=v;},__reg};
})();

