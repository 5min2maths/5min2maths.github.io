










(function(){
if(typeof VARX==="undefined")return;
const pk=(a)=>a[Math.floor(R.rand()*a.length)],f=(n,d)=>"\\frac{"+n+"}{"+d+"}";
const fs=(n,d)=>f(n,d)+(gcd(n,d)>1?" = "+frac(n,d):"");
const QAR=(intro,A,B,okA,okB,erA,erB,sol,g1,ctx)=>{const t=okA&&okB?3:okA?1:okB?2:4,nm=[A[0],B[0]];
const m=[okA?"Vérifie aussi le travail de "+nm[1]+" avant de conclure.":erA,okB?"Vérifie aussi le travail de "+nm[0]+" avant de conclure.":erB,
nm[0]+" et "+nm[1]+" ne trouvent pas le même résultat : ils ne peuvent pas avoir raison tous les deux.","Refais le calcul toi-même"+(okA||okB?" : un des deux résultats est juste.":", puis compare.")];
const q={q:intro+"<br><b>"+nm[0]+"</b> : "+A[1]+"<br><b>"+nm[1]+"</b> : "+B[1]+"<br>Qui a raison ?<br>(1) "+nm[0]+"<br>(2) "+nm[1]+"<br>(3) Les deux<br>(4) Aucun des deux<br>Écris son numéro.",
spec:{kind:"value",value:t},sol,ctx,choix:4,shownOk:true,hint:"Fais le calcul toi-même, puis compare avec le résultat de chacun.",traps:[1,2,3,4].filter((j)=>j!==t).map((j)=>TRAP(j,m[j-1]))};
q.guide=[g1,{ask:"Qui a raison ? Écris son numéro.",spec:{kind:"value",value:t},sol:"("+t+").",traps:q.traps}];
return q;};
const who2=()=>{const a=pk(["Lina","Mia","Zoé","Inès","Léa"]),b=pk(["Noé","Sam","Tom","Yanis","Elio"]);return R.rand()<0.5?[a,b]:[b,a];};
const D=[[4,6],[6,8],[6,9],[4,10],[6,10],[8,12],[9,12],[10,12],[3,6],[4,8],[2,6],[5,10],[3,12],[4,12]];
const fracQAR=()=>{for(;;){
let[b,d]=pk(D);if(R.rand()<0.5)[b,d]=[d,b];
const a=R.int(1,b-1),c=R.int(1,d-1);if(gcd(a,b)>1||gcd(c,d)>1)continue;
const m=b*d/ gcd(b,d),N=a*m/ b+c*m/ d,v=N/ m,v1=(a+c)/(b+d),v2=(a+c)/ m,S=f(a,b)+" + "+f(c,d)+" = ";
if([v1,v2].some((x)=>Math.abs(x-v)<1e-9)||Math.abs(v1-v2)<1e-9)continue;
const C=[["c1",M(S+f(a*m/ b,m)+" + "+f(c*m/ d,m)+" = "+fs(N,m))],["c2",M(S+f(a*d,b*d)+" + "+f(c*b,b*d)+" = "+fs(a*d+c*b,b*d))]];
const W=[[M(S+fs(a+c,b+d)),"On n'additionne pas les dénominateurs : il faut d'abord un dénominateur commun."],[M(S+f(a,m)+" + "+f(c,m)+" = "+fs(a+c,m)),"En changeant le dénominateur, il faut aussi multiplier le numérateur par le même nombre."]];
const t=R.int(1,4),[A,B]=who2(),ok=[t===1||t===3,t===2||t===3],ws=R.rand()<0.5?W:[W[1],W[0]],cs=R.rand()<0.5?C:[C[1],C[0]];
const x=[ok[0]?cs[0][1]:ws[0][0],ok[1]?cs[1][1]:ws[ok[0]?0:1][0]],er=[ws[0][1],ws[ok[0]?0:1][1]];
return QAR(A+" et "+B+" calculent "+M(f(a,b)+" + "+f(c,d))+".",[A,x[0]],[B,x[1]],ok[0],ok[1],ok[0]?"":A+" fait une erreur : "+er[0][0].toLowerCase()+er[0].slice(1),ok[1]?"":B+" fait une erreur : "+er[1][0].toLowerCase()+er[1].slice(1),
"Avec le dénominateur commun "+M(m)+" : "+M(S+f(a*m/ b,m)+" + "+f(c*m/ d,m)+" = "+fs(N,m))+"."+(t===3?" Les deux méthodes sont justes (dénominateur commun le plus petit, ou produit des dénominateurs puis simplification).":t===4?" Aucun des deux n'a raison.":""),
GS("Calcule toi-même la somme (fraction simplifiée) :",v,M(S+frac(N,m))+"."),"qui-a-raison");
}};
const P1=(globalThis.PILOTE1=globalThis.PILOTE1||{});P1.fracadd=fracQAR;
const L=VARX.fracadd&&VARX.fracadd[2];
if(L)L.forEach((g,i)=>{if(!g.only||!g.co||!g.co.includes(9))return;
const w=()=>{const p=typeof Engine!=="undefined"&&Engine.curProf;if(p&&p.system==="CH"&&p.track!=="mp"&&p.grade===9&&R.rand()<0.12){const q=fracQAR();q.co=[9];return q;}return g();};
L[i]=Object.assign(w,g);});


const TA=(globalThis.P1TECH=globalThis.P1TECH||((gs,id,re,cx)=>{if(typeof TECH==="undefined")return;const d0=Object.getOwnPropertyDescriptor(TECH,id),prev=()=>(d0?(d0.get?d0.get.call(TECH):d0.value):undefined);
Object.defineProperty(TECH,id,{configurable:true,enumerable:true,get:()=>{const T=prev(),p=typeof state!=="undefined"&&state&&state.profile;if(!Array.isArray(T)||!p||p.system!=="CH"||p.track==="mp"||!gs.includes(p.grade))return T;
const k=T.findIndex((t)=>re.test(t[0]));return k<0||T[k][1].includes(cx)?T:T.map((t,j)=>(j===k?[t[0],t[1].concat(cx)]:t));},
set:(v)=>Object.defineProperty(TECH,id,{value:v,writable:true,configurable:true,enumerable:true})});}));
TA([9],"fracadd",/PPMC/,"qui-a-raison");
})();

