
(function(){
if(typeof FRCH3==="undefined")return;
const{r6,fS,QN,QR,QSet,GR,pk,ri,TR,gcd,lcm,N,NP,D,Fr,FrS,U,sh,fac,L3,T3,C3,prof3,voc3,PENTE,vocP,voc,C3q,HORS3,ST3,horsFR3,okId,add,pool,hit,old,gen,four,five,six,V,VF,VR,SO,choose,QE,T4,C4,T5,C5,T6,C6,L4has,L5has,reprise,own,rectDec3x,dblProd3x,lin3x,egalMono3x,carreSigne3x,kVol3x,ecrireP3,quotP,rebond,decomp3,conj,engr,bouq3,irred,irredDonne,IRR,RED,laquelleIrr,parQuoi,vfIrr,racMm,bact,coefTaux,avantSimple,bin,tri,coefDbl,qcmDev,rentable,eqTest3x,eqNeg3x,penseNombre3x,eqOwn,facteurCommun,HIST,histo,enfants,urne2,stab,freqEst,notation,antEq,antProd,aireFn,allure,linea,phen,propGeo,debit1,reaction,uniteRes,errConv,fourNo,yo3,fnAire,paveEv,boulesBoite,section3,VILLES,sphere3,rotPoly,rotCons,nommer,TH,TR3,__reg}=FRCH3;
const __L0=new Set(Object.keys(L3)),__T0=new Set(Object.keys(T3));




const prioErr=()=>{const a=ri(14,40),b=ri(2,6),c=ri(3,9),d=ri(2,9),v=a-b*c+d,w=(a-b)*c+d;if(v===w)return null;
return V("Pour calculer "+M(a+" - "+b+" \\times "+c+" + "+d)+", Noé effectue les opérations de gauche à droite et trouve "+M(N(w))+". Quel est le bon résultat ?",v,
"La multiplication est prioritaire : "+M(b+" \\times "+c+" = "+b*c)+", puis "+M(a+" - "+b*c+" + "+d+" = "+N(v))+". Noé a calculé "+M("("+a+" - "+b+") \\times "+c+" + "+d)+".","prio-erreur",
[GR(M(b+" \\times "+c)+" = ?",b*c,M(b*c)+".")],[TR(w,"C'est le calcul de Noé : la multiplication passe avant la soustraction."),TR(a-b*c-d,"Seul "+b+" × "+c+" est retranché ; + "+d+" reste une addition.")]);};
const prioCarre=()=>{const a=ri(2,12),b=ri(2,5),c=ri(1,6),d=c+ri(2,5),e=c-d,v=a-b*e*e;
return V("Calcule "+M("A = "+a+" - "+b+" \\times ("+c+" - "+d+")^2")+".",v,
"Parenthèses : "+M(c+" - "+d+" = "+e)+" ; puissance : "+M("("+e+")^2 = "+e*e)+" ; produit : "+M(b+" \\times "+e*e+" = "+b*e*e)+" ; enfin "+M("A = "+a+" - "+b*e*e+" = "+v)+".","prio-carre",
[GR(M("("+c+" - "+d+")^2")+" = ?",e*e,M("("+e+")^2 = "+e*e)+"."),GR(M("A")+" = ?",v,M(v)+".")],[TR((a-b)*e*e,"La multiplication passe avant la soustraction : on ne calcule pas "+a+" − "+b+" d'abord."),TR(a+b*e*e,M("("+e+")^2")+" est positif, mais on le RETRANCHE."),TR(a-b*2*e,"Le carré n'est pas le double : "+M("("+e+")^2 = "+e*e)+"."),TR(a-(b*e)**2,"Seule la parenthèse est au carré, pas "+b+".")]);};
const relSigne=()=>{const n=ri(4,6),neg=ri(1,n-1);const f=sh(Array.from({length:n},(_,i)=>(i<neg?-1:1)*ri(2,9)));const pos=neg%2===0;
return choose("Sans calculer, quel est le signe du produit "+M(f.map(NP).join(" \\times "))+" ?",[["positif",pos,"Compte les facteurs négatifs."],["négatif",!pos,"Compte les facteurs négatifs : leur nombre est pair."]],
"Il y a "+neg+" facteur"+(neg>1?"s":"")+" négatif"+(neg>1?"s":"")+" : un nombre "+(pos?"pair":"impair")+", donc le produit est "+(pos?"positif":"négatif")+".","signe-produit");};
const fracFrac=()=>{const[p1,q1]=pk([[3,5],[2,3],[3,4],[4,5],[5,8],[2,5]]),[p2,q2]=pk([[2,3],[1,4],[3,4],[1,3],[3,5],[5,6]]),[qui,sous]=pk([["élèves du collège","sont demi-pensionnaires ; parmi eux,","mangent du fromage au déjeuner"],["adhérents d'un club","font de la course à pied ; parmi eux,","courent un semi-marathon"],["habitants d'une commune","ont un vélo ; parmi eux,","l'utilisent pour aller travailler"]].map((x)=>[x[0],x[1]+" "+"__F__"+" "+x[2]]));
const n=p1*p2,d=q1*q2;
return VF("Les "+M(Fr(p1,q1))+" des "+qui+" "+sous.replace("__F__",M(Fr(p2,q2)))+". Quelle fraction de l'ensemble des "+qui+" cela représente-t-il ? (fraction irréductible)",n/ d,
"On prend les "+M(Fr(p2,q2))+" des "+M(Fr(p1,q1))+" : "+M(Fr(p2,q2)+" \\times "+Fr(p1,q1)+" = "+Fr(n,d)+(gcd(n,d)>1?" = "+FrS(n,d):""))+".","fraction-de-fraction",
[GR("Produit des numérateurs ?",n,M(n)+"."),GR("Produit des dénominateurs ?",d,M(d)+".")],[TR(r6(p1/ q1+p2/ q2),"« Les … de … » : on multiplie, on n'additionne pas."),TR(r6(p2/ q2),"C'est la part PARMI eux, pas parmi tous."),TR(r6(p1/ q1-p2/ q2),"On multiplie les deux fractions.")]);};
const monoAire=()=>{const a=ri(2,9),b=ri(2,9),t=pk([0,1,2]);if(a===b)return null;
if(t===2)return QE("Un pavé droit a pour dimensions "+M(a+"x")+", "+M(b+"x")+" et "+M("x")+" (en cm). Exprime son volume en fonction de "+M("x")+" (en cm³), sous la forme la plus simple.",a*b+"x^3",
"Volume : "+M(a+"x \\times "+b+"x \\times x = "+a*b+"x^3")+".","volume-monome","reduced",[{ask:"Produit des nombres : "+M(a+" \\times "+b)+" = ?",spec:{kind:"value",value:a*b},sol:M(a*b)+"."}]);
return QE("Un rectangle a pour longueur "+M(a+"x")+" et pour largeur "+M(b+"x")+" (en cm). Exprime "+(t?"le double de son aire":"son aire")+" en fonction de "+M("x")+" (en cm²), sous la forme la plus simple.",(t?2:1)*a*b+"x^2",
"Aire : "+M(a+"x \\times "+b+"x = "+a*b+"x^2")+(t?" ; le double : "+M(2*a*b+"x^2"):"")+".","aire-monome","reduced",[{ask:"Produit des nombres : "+M(a+" \\times "+b)+" = ?",spec:{kind:"value",value:a*b},sol:M(a*b)+"."}]);};

const B3=(id,lv)=>{const f=(L4has(id)?four:L5has(id)?five:six)(id,lv);return[f,f];};
reprise("prio",{2:B3("prio",3).concat([prioErr]),3:B3("prio",3).concat([prioCarre])},[["Priorités avec puissances, repérer une erreur de priorité",["prio-erreur","prio-carre"]]]);
reprise("rel",{2:B3("rel",3).concat([relSigne]),3:B3("rel",3).concat([relSigne])},[["Signe d'un produit de plusieurs facteurs",["signe-produit"]]]);
reprise("fracmul",{2:B3("fracmul",3).concat([fracFrac]),3:B3("fracmul",3).concat([fracFrac])},[["Fraction d'une fraction (problème)",["fraction-de-fraction"]]]);
reprise("monomes",{1:[four("monomes",2),egalMono3x],2:B3("monomes",3).concat([monoAire]),3:B3("monomes",3).concat([monoAire])},[["Aire, volume en monômes ; reconnaître un produit",["aire-monome","volume-monome","egal-monome"]]]);
reprise("pythrec",{1:[four("pythrec",2),rectDec3x]},[["Décider avec des longueurs décimales",["rect-decimal"]]]);reprise("carres",{1:[four("carres",2),carreSigne3x]},[["Carré d'un nombre négatif : (−a)² et −a²",["carre-signe"]]]);reprise("eqfrac");reprise("racenc");reprise("pythfig");



for(const id of["ordgr","utemps","multdiv","fracrep","decread","deccomp","angtype","volpave","vol","uvol","ulong","uaire","tradexpr","tabform5","symetries","reladd","quadri","proptab","proba6","perim","motifs","mediatrice","hauteurs5","fractout","filtre6","eqverif","empil","decprob","decmul","decdiv","decarr","decadd","dec10","cercle6","bissec6","angtri","aire3","aire2","aire1"])if(GEN[id]&&!L3[id])reprise(id);
Object.assign(FRCH3,{prioErr,prioCarre,relSigne,fracFrac,monoAire,B3});
__reg(Object.keys(L3).filter((k)=>!__L0.has(k)),Object.keys(T3).filter((k)=>!__T0.has(k)));
})();


(function(){
if(typeof FRCH3==="undefined")return;
const{r6,fS,QN,QR,QSet,GR,pk,ri,TR,gcd,lcm,N,NP,D,Fr,FrS,U,sh,fac,L3,T3,C3,prof3,voc3,PENTE,vocP,voc,C3q,HORS3,ST3,horsFR3,okId,add,pool,hit,old,gen,four,five,six,V,VF,VR,SO,choose,QE,T4,C4,T5,C5,T6,C6,L4has,L5has,reprise,own,rectDec3x,dblProd3x,lin3x,egalMono3x,carreSigne3x,kVol3x,ecrireP3,quotP,rebond,decomp3,conj,engr,bouq3,irred,irredDonne,IRR,RED,laquelleIrr,parQuoi,vfIrr,racMm,bact,coefTaux,avantSimple,bin,tri,coefDbl,qcmDev,rentable,eqTest3x,eqNeg3x,penseNombre3x,eqOwn,facteurCommun,HIST,histo,enfants,urne2,stab,freqEst,notation,antEq,antProd,aireFn,allure,linea,phen,propGeo,debit1,reaction,uniteRes,errConv,fourNo,yo3,fnAire,paveEv,boulesBoite,section3,VILLES,sphere3,rotPoly,rotCons,nommer,TH,TR3,prioErr,prioCarre,relSigne,fracFrac,monoAire,B3}=FRCH3;




if(typeof REF_FR!=="undefined"){
const F={
"3e.NC.05":{premiers:["decomp3","exposant","grand-facteur","petit-facteur","recompose","nb-facteurs","est-premier"]},
"3e.NC.06":{premiers:["simplifier-premiers","fractions-egales"]},
"3e.NC.07":{premiers:["conjonction","engrenage","bouquets3","pb-sachets","pb-rectangle"]},
"3e.NC.09":{factor:["facteur-commun","factor-k2","factor-neg","lettre","lettre2","parenthese","erreur-mise","factor-calc2"]},
"3e.DP.04":{proba:["cible","complement","contraire4","de-premier","de-sup4","deux-enfants","echelle-proba2","erreur","issues","meme-couleur","osselet","produit","remise","somme","urne-remise","au-moins-de2","au-moins-pieces3"]},
"3e.DP.05":{proba:["freq-stab","freq-prevoir","freq-estimer"]},
"3e.PF.03":{prop:["prop-geo"],thales:["arbre","immeuble","mat","homme-ombre","etang","puits","riviere"],simil:["carte","maquette","cote","rapport","perimetre","aire"]},
"3e.PF.04":{fimg:["notation","lire-image","image-poly","erreur"]},
"3e.PF.13":{fimg:["aire-fonction","parametre"],affine:["forfaits","taxi","velo"]},
"3e.GM.03":{gquot:["rho-dix","vol-dix","alu","alu-obj","argent","cuivre","cuivre-obj","debit-fleuve","debit-simple","essence","estim-air","fer","fer-obj","huile","lait","miel","or","plomb","plomb-obj","verre"]},
"3e.GM.05":{gquot:["erreur"]},

"3e.EG.06":{rotation:["rosace-angle","rosace-image","rot-polygone"],simil:["hom-k","hom-kneg"]},
"3e.EG.04":{solides:["section","cone-patron"],volcone:["section-forme","section-rayon","section-distance","coupe-axiale"]},
"3e.EG.08":{thalesrec:["contraposee","papillon-oui-non","para-oui-non","prouver-calculer","compter"],thales:["erreur"],trigo:["erreur"],rotation:["rot-conserve"]},
};
const Q={"3e.EG.06":["rotation","simil"],"3e.EG.04":["solides","volcone"],"3e.NC.06":["premiers"],"3e.PF.13":["affine"],"3e.GM.05":["gquot"],"3e.EG.08":["thalesrec","thales","trigo","rotation"]};
REF_FR.f=REF_FR.f||{};for(const c in F)REF_FR.f[c]=Object.assign({},REF_FR.f[c]||{},F[c]);
REF_FR.q=REF_FR.q||{};for(const c in Q)REF_FR.q[c]=[...new Set([...(REF_FR.q[c]||[]),...Q[c]])];
}


globalThis.FR_HIDE=Object.assign(globalThis.FR_HIDE||{},{9:["cercthales","milieux","ineq1","vecgeo"]});
globalThis.NOFR3=(id,lv)=>(L3[id]&&L3[id][lv]?L3[id][lv]():null);
})();



(function(){
const G=9;
if(typeof PROBX==="undefined"||typeof FIG==="undefined")return;
const{ri,pk,r6,N,X,NP,SET,PB,PX,lin}=frDefis(G);
const sg=(v)=>(v<0?" - "+N(-v):" + "+N(v));

PX("fimg",()=>{
const k=ri(2,7),x1=ri(2,5),x2=-ri(2,6);if(x2===-k)return null;
const f=(x)=>x*(x+k);
return PB("programme-f","Voici un programme de calcul : • choisir un nombre ; • lui ajouter "+k+" ; • multiplier le résultat par le nombre choisi au départ. On note "+M("f(x)")+" le résultat quand on choisit "+M("x")+".",
[["a) Résultat du programme quand on choisit "+M(x1),f(x1)],["b) "+M("f("+x2+")"),f(x2)],["c) Développe "+M("f(x)")+" : coefficient de "+M("x"),k],["d) Antécédents de 0 par "+M("f")+" (sépare par « ; »)",SET([0,-k])]],
["Applique le programme pas à pas. b) Avec un nombre négatif, mets-le entre parenthèses : ("+x2+" + "+k+") × ("+x2+").","c) f(x) = x(x + "+k+") = x² + "+k+"x. d) f(x) = 0 : un produit est nul si l'un de ses facteurs est nul."],
"a) "+M("("+x1+" + "+k+") \\times "+x1+" = "+f(x1))+". b) "+M("f("+x2+") = ("+x2+" + "+k+") \\times ("+x2+") = "+f(x2))+". c) "+M("f(x) = x(x + "+k+") = x^2 + "+k+"x")+" : "+X(k)+". d) "+M("x(x + "+k+") = 0")+" : "+M("x = 0")+" ou "+M("x = "+-k)+".");
});
PX("fimg",()=>{
const a=ri(2,5),b=R.nz(-6,6),c=-ri(1,3),d=ri(2,12),x0=R.nz(-4,4);if((d-b)%(a-c)!==0||d===b)return null;
const xs=(d-b)/(a-c),f=(x)=>a*x+b,g=(x)=>c*x+d,y=f(ri(2,5));if(y===f(x0)||xs===x0)return null;
return PB("deux-affines","On considère les fonctions "+M("f : x \\mapsto "+a+"x"+sg(b))+" et "+M("g : x \\mapsto "+c+"x"+sg(d))+".",
[["a) Image de "+M(x0)+" par "+M("f"),f(x0)],["b) Image de "+M(x0)+" par "+M("g"),g(x0)],["c) Antécédent de "+M(y)+" par "+M("f"),(y-b)/ a],["d) Pour quelle valeur de "+M("x")+" les deux fonctions donnent-elles la même image ?",xs]],
["a) et b) Remplace \\(x\\) par "+M(x0)+" (entre parenthèses s'il est négatif). c) Résous "+M(a+"x"+(b<0?" - "+-b:" + "+b)+" = "+y)+".","d) Résous \\(f(x) = g(x)\\) : "+M(a+"x"+(b<0?" - "+-b:" + "+b)+" = "+(c===1?"":c===-1?"-":c)+"x + "+d)+"."],
"a) "+M("f("+x0+") = "+a+" \\times "+NP(x0)+sg(b)+" = "+f(x0))+". b) "+M("g("+x0+") = "+c+" \\times "+NP(x0)+" + "+d+" = "+g(x0))+". c) "+M(a+"x"+sg(b)+" = "+y)+" donne "+M("x = "+N((y-b)/ a))+". d) "+M(a+"x"+sg(b)+" = "+c+"x + "+d)+", "+M((a-c)+"x = "+(d-b))+", "+M("x = "+N(xs))+".");
});
PX("fimg",()=>{
const L=ri(8,14),l=ri(5,7),x1=ri(1,3),f=(x)=>L*l-x*x,t=ri(1,l-1);
return PB("aire-f","Dans un rectangle de "+M(L+"\\ \\text{cm}")+" sur "+M(l+"\\ \\text{cm}")+", on découpe un carré de côté "+M("x")+" cm dans un coin ("+M("0 < x < "+l)+"). On note "+M("A(x)")+" l'aire de la partie restante, en cm².",
[["a) "+M("A("+x1+")"),f(x1)],["b) Exprime "+M("A(x)")+" : "+M("A(x) = k - x^2")+". Que vaut "+M("k")+" ?",L*l],["c) Antécédent de "+M(f(t))+" par "+M("A"),t],["d) Aire restante (cm²) quand le carré a un côté de "+M("2{,}5")+" cm",r6(f(2.5))]],
["L'aire restante = aire du rectangle − aire du carré.","c) Résous "+M(L*l+" - x^2 = "+f(t))+" : "+M("x^2 = "+t*t)+", et \\(x\\) est une longueur (positive)."],
"a) "+M(L+" \\times "+l+" - "+x1+"^2 = "+f(x1))+". b) "+M("A(x) = "+L*l+" - x^2")+" : "+X(L*l)+". c) "+M(L*l+" - x^2 = "+f(t))+", "+M("x^2 = "+t*t)+", "+M("x = "+t)+" (longueur positive). d) "+M(L*l+" - 2{,}5^2 = "+N(f(2.5)))+" cm².");
});

PX("lectgraph",()=>{
const a=pk([1,-1]),h=ri(-2,2),k=a>0?ri(-4,-1):ri(1,4),f=(x)=>a*(x-h)**2+k;
const xi=[h-2,h-1,h+1,h+2].filter((x)=>Math.abs(x)<=5&&Math.abs(f(x))<=5),x1=pk(xi);if(x1===undefined)return null;
const yv=k+a,ants=[h-1,h+1];
const m=R.nz(-2,2),p0=ri(-3,3),g=(x)=>m*x+p0,ints=[];for(let x=-5;x<=5;x++)if(f(x)===g(x))ints.push(x);
if(ints.length!==2||ints.some((x)=>Math.abs(g(x))>5))return null;const x10=pk([7,8,10]);
return PB("lecture-fg","Sur le graphique, la courbe est celle d'une fonction "+M("f")+" et la droite celle de la fonction "+M("g : x \\mapsto "+(m===1?"":m===-1?"-":m)+"x"+(p0?sg(p0):""))+". Les points utiles sont sur le quadrillage.",
[["a) Lis l'image de "+M(x1)+" par "+M("f"),f(x1)],["b) Lis les antécédents de "+M(yv)+" par "+M("f")+" (sépare par « ; »)",SET(ants)],["c) Lis les solutions de "+M("f(x) = g(x)")+" (sépare par « ; »)",SET(ints)],["d) Calcule "+M("g("+x10+")")+" (hors du dessin)",g(x10)]],
["a) Pars de "+x1+" sur l'axe des abscisses, monte (ou descends) jusqu'à la courbe, lis l'ordonnée. b) Pars de "+yv+" sur l'axe des ordonnées : la droite horizontale coupe la courbe en deux points.","c) Abscisses des points communs à la courbe et à la droite. d) Remplace x par "+x10+" dans l'expression de g."],
"a) "+M("f("+x1+") = "+f(x1))+". b) Antécédents de "+yv+" : "+M(ants[0])+" et "+M(ants[1])+". c) Points d'intersection d'abscisses "+M(ints[0])+" et "+M(ints[1])+". d) "+M("g("+x10+") = "+(m===1?"":m===-1?"-":m+" \\times ")+x10+(p0?sg(p0):"")+" = "+g(x10))+".",
FIG.plot([{f},{f:g}],[],{numbers:true,xr:[-6,6],yr:[-6,6],label:"courbe et droite"}));
});
PX("lectgraph",()=>{
const T=pk([4,6,8]),hm=pk([4,8].filter((v)=>v<=8)),a=(4*hm)/(T*T),h=(t)=>r6(a*t*(T-t)),ts=[];
for(let t=1;t<T/ 2;t++)if(Number.isInteger(h(t))&&h(t)>0)ts.push(t);if(!ts.length)return null;const t1=pk(ts),y1=h(t1);
return PB("ballon-f","Un ballon est lancé depuis le sol. Le graphique donne sa hauteur "+M("h(t)")+" (en m, en ordonnée) en fonction du temps "+M("t")+" (en s, en abscisse).",
[["a) Hauteur maximale atteinte (m)",hm],["b) À quel instant (s) le ballon atteint-il cette hauteur ?",T/ 2],["c) Antécédents de "+M(y1)+" par la fonction "+M("h")+" (sépare par « ; »)",SET([t1,T-t1])],["d) Combien de temps (s) le ballon reste-t-il en l'air ?",T]],
["a) et b) Le point le plus haut de la courbe donne la hauteur maximale (ordonnée) et l'instant (abscisse).","c) Les antécédents de "+y1+" sont les instants où la hauteur vaut "+y1+" m (deux points de la courbe). d) Le ballon retombe quand \\(h(t) = 0\\)."],
"a) "+X(hm)+" m, b) à "+X(T/ 2)+" s (sommet de la courbe). c) "+M("h("+t1+") = h("+(T-t1)+") = "+y1)+" : "+X(t1)+" et "+X(T-t1)+". d) "+M("h("+T+") = 0")+" : "+X(T)+" s.",
FIG.plot([{f:h,from:0,to:T}],[],{numbers:true,xr:[-1,T+1],yr:[-1,hm+1],maxH:260,label:"hauteur du ballon"}));
});
})();


