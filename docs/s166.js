
(function(){
if(typeof VARX==="undefined")return;
const pk=(a)=>a[Math.floor(R.rand()*a.length)],nz=(a,b)=>{let v;do v=R.int(a,b);while(!v);return v;};



const V=["","x","x^2"],A=Math.abs,J=(a)=>[].concat(...a),neg=([c,d])=>[-c,d];
const T=(L)=>L.map(([c,d],i)=>(c<0?(i?" - ":"-"):i?" + ":"")+(d?(A(c)===1?"":A(c))+V[d]:A(c))).join("");
const P=(L)=>L.map(([c,d])=>(c<0?"-":"+")+A(c)+(d?"*"+V[d]:"")).join("").replace(/^\+/,"");
const W=(bs)=>bs.map((b,i)=>{const k=b.k||[b.t[0][0],b.t[0][1]],ng=k[0]<0;return(ng?(i?" - ":"-"):i?" + ":"")+(b.k?(A(k[0])===1?"":A(k[0]))+V[k[1]]+"("+T(b.t)+")"+(b.u===2?"^2":b.u?"("+T(b.u)+")":""):T([[A(k[0]),k[1]]]));}).join("");
const mul=(k,t)=>[k[0]*t[0],k[1]+t[1]];
const ex=(b,er)=>{const k=b.k;if(!k)return b.t;
if(b.u===2){const c=b.t[1][0];return[[1,2],...(er===1?[]:[[2*c,1]]),[er===2?-c*c:c*c,0]].map((t)=>mul(k,t));}
if(b.u){const L=J(b.t.map((t)=>b.u.map((w)=>mul(t,w))));if(er===1)L.splice(2,1);return L.map((t)=>mul(k,t));}
return b.t.map((t,i)=>(i&&er===1?t:mul(i&&er===2?[-k[0],k[1]]:k,t)));};
const errs=(b)=>!b.k?[]:b.u===2?(b.t[1][0]<0?[1,2]:[1]):b.u?[1]:(A(b.k[0])!==1||b.k[1]?[1]:[]).concat(b.k[0]<0?[2]:[]);
const exM=(b,er)=>M(W([b])+" = "+T(ex(b,0)))+(b.u===2?(er===1?" : il manque le double produit":" : le carré d'un nombre est positif"):b.u?" : chaque terme de la première parenthèse multiplie chaque terme de la seconde":" : "+M(T([b.k]))+" multiplie chaque terme"+(b.k[0]<0?", avec son signe":""));
const fr=(v)=>{for(let d=1;d<=60;d++)if(A(v*d-Math.round(v*d))<1e-9)return frac(Math.round(v*d),d);return dec(v);};
const MD=(k)=>"en divisant par "+M(k<0?"("+k+")":k)+", attention à la règle des signes";
const WHY={d:"le développement est correct",t:"les "+M("x")+" sont passés à gauche, les nombres à droite, avec le bon signe",r:"on a regroupé les termes semblables, avec leur signe",s:"la réduction est correcte"};

const chain=(Lb,Rb,e,o)=>{const L=[],Y=[];let n=0,ex0="",X=null,F=null;const ici=()=>++n===e;
const all=Lb.concat(Rb),dev=(bs)=>J(bs.map((b)=>ex(b,ici0&&all.indexOf(b)===o[0]?o[1]:0)));let ici0=false;
if(all.some((b)=>b.k)){ici0=ici();if(ici0)ex0=exM(all[o[0]],o[1]);}
const Le=dev(Lb),Re=Rb?dev(Rb):null;if(all.some((b)=>b.k)){L.push(T(Le)+(Re?" = "+T(Re):""));Y.push("d");}
if(Re){const lc=Le.filter((t)=>!t[1]),j=o[2]%lc.length,er=ici(),lft=Le.filter((t)=>t[1]).concat(Re.filter((t)=>t[1]).map(neg)),rgt=Re.filter((t)=>!t[1]).concat(lc.map((t,i)=>(er&&i===j?t:neg(t))));
if(er)ex0=M(lc[j][0])+" change de côté sans changer de signe";L.push(T(lft)+" = "+T(rgt));Y.push("t");
const er3=ici(),jj=1+(o[2]%(lft.length-1)),k=lft.reduce((s,t,i)=>s+(er3&&i===jj?-t[0]:t[0]),0),Rv=rgt.reduce((s,t)=>s+t[0],0);
if(er3)ex0=M(T(lft)+" = "+T([[lft.reduce((s,t)=>s+t[0],0),1]]));if(!k)return null;L.push(T([[k,1]])+" = "+Rv);Y.push("s");
const er4=ici();X=er4?(k<0?-Rv/ k:Rv-k):Rv/ k;if(er4)ex0=k<0?MD(k):"pour isoler "+M("x")+" dans "+M(k+"x")+", on divise par "+M(k)+", on ne soustrait pas";
L.push("x = "+(er4&&k>0?Rv-k:fr(X)));Y.push("x");if(!Rv||(er4&&k===1))return null;}
else{const G=[2,1,0].map((d)=>Le.filter((t)=>t[1]===d)),mv=J(G.map((g)=>g.slice(1))),er=ici(),w=mv[o[2]%Math.max(1,mv.length)];
if(!mv.length)return null;const G2=G.map((g)=>g.map((t)=>(er&&t===w?neg(t):t)));if(er)ex0="en déplaçant "+M(T([w]))+", son signe a changé";
L.push(T(J(G2)));Y.push("r");const er3=ici(),gs=G2.filter((g)=>g.length>1),g3=gs[o[2]%Math.max(1,gs.length)];
if(!g3)return null;F=G2.map((g)=>[g.reduce((s,t,i)=>s+(er3&&g===g3&&i===1?-t[0]:t[0]),0),g.length?g[0][1]:0]).filter((t)=>t[0]);
const s3=g3.reduce((s,t)=>s+t[0],0);if(er3)ex0=M(T(g3)+" = "+(s3?T([[s3,g3[0][1]]]):"0"));if(!F.length)return null;L.push(T(F));Y.push("s");}
return{L,Y,ex:ex0,X,F};};

const t1=(c,d)=>({t:[[c,d]]}),B=(k,a,p,kd=0)=>({k:[k,kd],t:[[a,1],[p,0]]});
const SH={
P:()=>[[B(R.int(2,6),1,nz(-9,9))],[t1(R.int(1,7),1),t1(nz(-40,40),0)]],
M:()=>[[t1(R.int(2,15),0),B(-1,1,nz(-9,9))],[t1(R.int(2,5),1),t1(nz(-40,40),0)]],
D:()=>[[t1(R.int(2,15),0),t1(-R.int(2,6),1)],[t1(R.int(1,6),1),t1(nz(-40,40),0)]],
P2:()=>[[B(R.int(2,6),1,nz(-9,9)),B(-R.int(2,5),1,nz(-9,9))],[t1(R.int(1,6),1),t1(nz(-40,40),0)]],
Q2:()=>[[t1(R.int(2,15),0),B(-1,R.int(2,5),nz(-9,9))],[B(R.int(2,5),1,nz(-9,9))]],
distrib:()=>[[B(R.int(2,5),R.int(2,4),nz(-9,9)),B(-R.int(2,5),1,nz(-9,9))],null],
reduire:()=>[[t1(R.int(3,9),1),B(-1,R.int(2,6),nz(-9,9)),t1(nz(-5,5),1),t1(nz(-9,9),0)],null],
idrem:()=>[[{k:[1,0],t:[[1,1],[nz(-9,9),0]],u:2},B(-1,1,nz(-9,9),1)],null],
distrib3:()=>[[{k:[1,0],t:[[R.int(2,4),1],[nz(-9,9),0]],u:[[1,1],[nz(-9,9),0]]},B(-R.int(2,5),1,nz(-9,9))],null],
};
const VERB={eq1:"résout",distrib:"développe et réduit",reduire:"réduit",idrem:"développe et réduit"};

const lf=(id,sh,n3)=>{for(let it=0;it<600;it++){
const[Lb,Rb]=SH[sh](),all=Lb.concat(Rb||[]),op=J(all.map((b,i)=>errs(b).map((v)=>[i,v]))),o=(op.length?pk(op):[0,0]).concat(R.int(0,5));
const ok=chain(Lb,Rb,0,o);if(!ok)continue;const n=ok.L.length,e=R.int(1,n),ko=chain(Lb,Rb,e,o);if(!ko)continue;
if(ko.L.some((l,i)=>(i&&l===ko.L[i-1])||l===ok.L[i]&&i+1===e)||ok.L.some((l,i)=>i&&l===ok.L[i-1]))continue;
const eq=!!Rb,st=W(Lb)+(eq?" = "+W(Rb):""),good=eq?ok.X:ok.F;
if(eq?!Number.isInteger(good)&&!n3||A(good)<1.5||A(good)>15||A(ko.X-good)<1e-9||!isFinite(ko.X):P(ko.F)===P(good))continue;
const nm=pk(["Lina","Noé","Inès","Yanis","Mia","Sam","Léa","Tom"]),bon=eq?M("x = "+fr(good)):M("A = "+T(good));
const intro=nm+" "+VERB[id]+" "+M(eq?st:"A = "+st)+" :"+ko.L.map((l,i)=>"<br>("+(i+1)+")&nbsp; "+M(eq?l:"= "+l)).join("");
const errL="La ligne ("+e+") est fausse : "+ko.ex+".",spe=eq?{kind:"value",value:good}:{kind:"expr",expr:P(good),form:"reduced"};
const tr=ok.Y.map((y,j)=>j+1).filter((j)=>j!==e).map((j)=>TRAP(j,j>e?"La ligne ("+j+") découle correctement de la ligne d'avant : l'erreur est plus haut.":"La ligne ("+j+") est juste : "+WHY[ok.Y[j-1]]+". L'erreur est plus bas."));
const gl={ask:"Numéro de la première ligne fausse ?",spec:{kind:"value",value:e},sol:errL,traps:tr},gb={ask:(eq?"La bonne solution : "+M("x = \\ ?"):"Développe et réduis toi-même "+M("A")+" :"),spec:spe,sol:bon+"."};
const q=n3?{q:intro+"<br>Trouve la première ligne fausse, puis "+(eq?"donne la bonne solution : "+M("x = \\ ?"):"écris "+M("A")+" développée et réduite."),spec:spe,
traps:[eq?TRAP(ko.X,""):{e:P(ko.F)}].map((t)=>Object.assign(t,{m:"C'est le résultat de "+nm+" : son calcul contient une erreur. Trouve la première ligne fausse et reprends à partir d'elle."}))}
:{q:intro+"<br>Quelle est la première ligne fausse ? Écris son numéro.",spec:{kind:"value",value:e},choix:n,traps:tr};
return Object.assign(q,{sol:errL+" Bon résultat : "+bon+"."+(n3?"":" Première ligne fausse : ("+e+")."),ctx:"ligne-fausse",shownOk:true,hint:"Contrôle chaque ligne à partir de celle d'avant : quelle opération a été faite, et est-elle juste ?",guide:n3?[gl,gb]:[gb,gl]});
}return null;};
const P1=(globalThis.PILOTE1=globalThis.PILOTE1||{});P1.lf=lf;

const add=(id,lv,g,fs)=>{const L=VARX[id]&&VARX[id][lv];if(L)L.forEach((f,i)=>{if(!f.only||!f.co||!f.co.includes(g))return;
const w=()=>{const p=typeof Engine!=="undefined"&&Engine.curProf;if(p&&p.system==="CH"&&p.track!=="mp"&&p.grade===g){const r=R.rand();for(const[pp,mk]of fs)if(r<pp){const q=mk();if(q){q.co=[g];return q;}break;}}return f();};
L[i]=Object.assign(w,f);});};
for(const g of[10,11]){
add("eq1",2,g,[[0.12,()=>lf("eq1",pk(["P","M","D"]))]]);
add("eq1",3,g,[[0.12,()=>lf("eq1",pk(["P2","Q2"]),true)]]);
add("distrib",2,g,[[0.12,()=>lf("distrib","distrib")]]);
add("distrib",3,g,[[0.12,()=>lf("distrib","distrib3",true)]]);
add("reduire",2,g,[[0.12,()=>lf("reduire","reduire")]]);
}
add("idrem",2,11,[[0.12,()=>lf("idrem","idrem")]]);


const TA=(globalThis.P1TECH=globalThis.P1TECH||((gs,id,re,cx)=>{if(typeof TECH==="undefined")return;const d0=Object.getOwnPropertyDescriptor(TECH,id),prev=()=>(d0?(d0.get?d0.get.call(TECH):d0.value):undefined);
Object.defineProperty(TECH,id,{configurable:true,enumerable:true,get:()=>{const T=prev(),p=typeof state!=="undefined"&&state&&state.profile;if(!Array.isArray(T)||!p||p.system!=="CH"||p.track==="mp"||!gs.includes(p.grade))return T;
const k=T.findIndex((t)=>re.test(t[0]));return k<0||T[k][1].includes(cx)?T:T.map((t,j)=>(j===k?[t[0],t[1].concat(cx)]:t));},
set:(v)=>Object.defineProperty(TECH,id,{value:v,writable:true,configurable:true,enumerable:true})});}));
TA([10],"eq1",/parenthèses/,"ligne-fausse");TA([11],"eq1",/erreur/,"ligne-fausse");
TA([10],"distrib",/puis réduire/,"ligne-fausse");TA([11],"distrib",/somme de produits/,"ligne-fausse");TA([10],"reduire",/une lettre/,"ligne-fausse");
})();

