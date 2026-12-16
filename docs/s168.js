
(function(){
if(typeof VARX==="undefined")return;
const pk=(a)=>a[Math.floor(R.rand()*a.length)],nz=(a,b)=>{let v;do v=R.int(a,b);while(!v);return v;},r2=(v)=>Math.round(v*100)/ 100,dd=(v)=>dec(r2(v)),A=Math.abs,V=["","x"];
const T=(L)=>L.map(([c,d],i)=>(c<0?(i?" - ":"-"):i?" + ":"")+(d?(A(c)===1?"":A(c))+V[d]:A(c))).join(""),fr=(v)=>{for(let d=1;d<=60;d++)if(A(v*d-Math.round(v*d))<1e-9)return frac(Math.round(v*d),d);return dec(v);};
const MD=(k)=>"en divisant par "+M(k<0?"("+k+")":k)+", attention à la règle des signes";
const QAR=(intro,A0,B0,okA,okB,erA,erB,sol,g1,ctx)=>{const t=okA&&okB?3:okA?1:okB?2:4,nm=[A0[0],B0[0]];
const m=[okA?"Vérifie aussi le travail de "+nm[1]+" avant de conclure.":erA,okB?"Vérifie aussi le travail de "+nm[0]+" avant de conclure.":erB,
nm[0]+" et "+nm[1]+" ne trouvent pas le même résultat : ils ne peuvent pas avoir raison tous les deux.","Refais le calcul toi-même"+(okA||okB?" : un des deux résultats est juste.":", puis compare.")];
const q={q:intro+"<br><b>"+nm[0]+"</b> : "+A0[1]+"<br><b>"+nm[1]+"</b> : "+B0[1]+"<br>Qui a raison ?<br>(1) "+nm[0]+"<br>(2) "+nm[1]+"<br>(3) Les deux<br>(4) Aucun des deux<br>Écris son numéro.",
spec:{kind:"value",value:t},sol,ctx,choix:4,shownOk:true,hint:"Fais le calcul toi-même, puis compare avec le résultat de chacun.",traps:[1,2,3,4].filter((j)=>j!==t).map((j)=>TRAP(j,m[j-1]))};
q.guide=[g1,{ask:"Qui a raison ? Écris son numéro.",spec:{kind:"value",value:t},sol:"("+t+").",traps:q.traps}];
return q;};
const who2=()=>{const a=pk(["Lina","Mia","Zoé","Inès","Léa"]),b=pk(["Noé","Sam","Tom","Yanis","Elio"]);return R.rand()<0.5?[a,b]:[b,a];};

const eqQAR=()=>{for(;;){
const a=R.int(2,9),c=nz(-6,9),b=nz(-12,12),s=nz(-9,9),k=a-c,d=k*s+b;if(A(k)<2||!d||A(d)>60||A(s)<2)continue;
const vf=(u,w)=>(u===1?"":u===-1?"-":u+" \\cdot ")+(s<0?"("+s+")":s)+(w<0?" - ":" + ")+A(w)+" = "+(u*s+w);
const res=(D0,er)=>{const kk=D0?c-a:k,RR=D0?(er===1?b+d:b-d):(er===1?d+b:d-b),x=er===2?(kk<0?-RR/ kk:RR-kk):RR/ kk;
const l1=D0?T([[b,0],[er===1?d:-d,0]])+" = "+T([[c,1],[-a,1]]):T([[a,1],[-c,1]])+" = "+T([[d,0],[er===1?b:-b,0]]);
return{x,t:M(l1)+" ; "+M(D0?RR+" = "+T([[kk,1]]):T([[kk,1]])+" = "+RR)+" ; "+M("x = "+(er===2&&kk>0?RR-kk:fr(x))),
er:er===1?"en changeant de côté, "+M(D0?d:b)+" doit changer de signe.":kk<0?MD(kk)+".":"pour isoler "+M("x")+", on divise par "+M(kk)+", on ne soustrait pas."};};
const t=R.int(1,4),[nA,nB]=who2(),dA=R.rand()<0.5,ok=[t===1||t===3,t===2||t===3],rA=res(dA,ok[0]?0:R.int(1,2)),rB=res(!dA,ok[1]?0:R.int(1,2));
if([[rA,ok[0]],[rB,ok[1]]].some(([r,o])=>!o&&(A(r.x-s)<1e-9||!isFinite(r.x)))||(t!==3&&A(rA.x-rB.x)<1e-9))continue;
return QAR(nA+" et "+nB+" résolvent "+M(T([[a,1],[b,0]])+" = "+T([[c,1],[d,0]]))+".",[nA,rA.t],[nB,rB.t],ok[0],ok[1],nA+" fait une erreur : "+rA.er,nB+" fait une erreur : "+rB.er,
"La solution est "+M("x = "+s)+" (vérification : "+M(vf(a,b))+" et "+M(vf(c,d))+")."+(t===3?" Les deux méthodes sont justes : on peut regrouper les "+M("x")+" d'un côté ou de l'autre.":""),
GS("Résous toi-même l'équation : "+M("x = \\ ?"),s,M("x = "+s)+"."),"qui-a-raison");}};
const pctQAR=()=>{for(;;){
const Pr=pk([40,50,60,80,120,150,200,250]),t1=pk([10,20,25,30,40,50]),t2=pk([10,20,25,30,40]),s1=pk([1,-1]),s2=-s1*pk([1,1,-1]);
const u=1+s1*t1/ 100,v=1+s2*t2/ 100,P1=Pr*u,F=P1*v,F1=Pr*(1+(s1*t1+s2*t2)/ 100),F2=P1*t2/ 100;
if([P1,F,F2].some((x)=>A(r2(x)-x)>1e-9)||[F1,F2].some((x)=>A(x-F)<0.005)||A(F1-F2)<0.005||F1<=0)continue;
const vb=(s)=>(s>0?"augmente":"baisse"),sg=(s,t)=>(s>0?"+":"-")+t+"\\,\\%",net=s1*t1+s2*t2;
const C=[M(Pr+" \\cdot "+dec(u)+" \\cdot "+dec(v)+" = "+dd(F))+" CHF",M(sg(s1,t1))+" : "+M(dd(P1))+" CHF, puis "+M(sg(s2,t2))+" de "+M(dd(P1))+" : "+M(dd(F))+" CHF"];
const W=[[M(sg(s1,t1)+(s2>0?" + ":" - ")+t2+"\\,\\% = "+(net>0?"+":"")+net+"\\,\\%")+" : "+M(dd(F1))+" CHF","les pourcentages ne s'additionnent pas : le deuxième porte sur le prix déjà modifié."],
[M(Pr+" \\cdot "+dec(u)+" \\cdot "+dec(t2/ 100)+" = "+dd(F2))+" CHF","pour "+(s2>0?"une hausse":"une baisse")+" de "+M(t2+"\\,\\%")+", on multiplie par "+M(dec(v))+", pas par "+M(dec(t2/ 100))+"."]];
const t=R.int(1,4),[nA,nB]=who2(),ok=[t===1||t===3,t===2||t===3],ws=R.rand()<0.5?W:[W[1],W[0]],cs=R.rand()<0.5?C:[C[1],C[0]];
const x=[ok[0]?cs[0]:ws[0][0],ok[1]?cs[1]:ws[ok[0]?0:1][0]],er=[ws[0][1],ws[ok[0]?0:1][1]];
return QAR("Un article coûte "+M(Pr)+" CHF. Son prix "+vb(s1)+" de "+M(t1+"\\,\\%")+", puis "+vb(s2)+" de "+M(t2+"\\,\\%")+". "+nA+" et "+nB+" calculent le prix final.",[nA,x[0]],[nB,x[1]],ok[0],ok[1],nA+" fait une erreur : "+er[0],nB+" fait une erreur : "+er[1],
"Prix final : "+M(Pr+" \\cdot "+dec(u)+" \\cdot "+dec(v)+" = "+dd(F))+" CHF."+(t===3?" Les deux méthodes sont justes (coefficients multiplicateurs, ou les deux prix l'un après l'autre).":""),
GS("Prix final, en CHF ?",r2(F),M(dd(F))+" CHF."),"qui-a-raison");}};
Object.assign(globalThis.PILOTE1=globalThis.PILOTE1||{},{eqQAR,pctQAR});
for(const[id,mk]of[["eq1",eqQAR],["pctvar",pctQAR]]){const L=VARX[id]&&VARX[id][2];
if(L)L.forEach((g,i)=>{if(!g.only||!g.co||!g.co.includes(10))return;
const w=()=>{const p=typeof Engine!=="undefined"&&Engine.curProf;if(p&&p.system==="CH"&&p.track!=="mp"&&p.grade===10&&R.rand()<0.12){const q=mk();q.co=[10];return q;}return g();};
L[i]=Object.assign(w,g);});}


const TA=(globalThis.P1TECH=globalThis.P1TECH||((gs,id,re,cx)=>{if(typeof TECH==="undefined")return;const d0=Object.getOwnPropertyDescriptor(TECH,id),prev=()=>(d0?(d0.get?d0.get.call(TECH):d0.value):undefined);
Object.defineProperty(TECH,id,{configurable:true,enumerable:true,get:()=>{const T=prev(),p=typeof state!=="undefined"&&state&&state.profile;if(!Array.isArray(T)||!p||p.system!=="CH"||p.track==="mp"||!gs.includes(p.grade))return T;
const k=T.findIndex((t)=>re.test(t[0]));return k<0||T[k][1].includes(cx)?T:T.map((t,j)=>(j===k?[t[0],t[1].concat(cx)]:t));},
set:(v)=>Object.defineProperty(TECH,id,{value:v,writable:true,configurable:true,enumerable:true})});}));
TA([10],"eq1",/deux membres/,"qui-a-raison");TA([10],"pctvar",/successives/,"qui-a-raison");
})();

