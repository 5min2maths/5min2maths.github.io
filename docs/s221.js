
(function(){
if(typeof FRCH10==="undefined")return;
const{r6,fS,QN,QR,QX,QSet,QS,GR,pk,ri,TR,gcd,lcm,N,NP,D,Fr,FrS,U,PC,sh,fac,sg,L10,T10,C10,prof10,C10q,HORS10,ST10,horsFR10,okId,FN10,add,pool,hit,old,gen,V,VF,VR,VX,VS,choose,own,ctxOf,frCmp,irred10,sci10,ogSci,VRAI,vrais,P10,nOf,SCIT,ogErr,OGQ,near,ogQuot,TAILLE,ogRatio,FERMI,ogFermi,ogCtrl,SPEED1,DEBIT,MASSE,sansCH,opDiff,ecrMult,divFrac,axFrac,aSurX,PHYS,phys10,vnQuot,vnRac,vnPi,SCIF,vnSci,__reg}=FRCH10;
const __L0=new Set(Object.keys(L10)),__T0=new Set(Object.keys(T10));


const GRP=[["des élèves d'un lycée","élèves","sont internes"],["des adhérents d'un club","adhérents","font de la compétition"],["des habitants d'un village","habitants","ont plus de 60 ans"],["des spectateurs d'un concert","spectateurs","sont venus en train"]];
const pcPartie=(lv)=>()=>{const[g,w,v]=pk(GRP),p=pk(lv===1?[10,20,25,50,75]:lv===2?[12,15,35,45,64]:[2.5,12.5,17.5,37.5]),T=pk(lv===1?[40,80,120,200,360]:[240,360,480,520,840,1200]),x=r6((p*T)/ 100);if(!Number.isInteger(x))return null;
return V(M(PC(p))+" "+g+" "+v+". Il y a "+M(N(T))+" "+w+" en tout. Combien d'entre eux "+v+" ?",x,M(PC(p)+" \\text{ de } "+N(T)+" = \\frac{"+N(p)+"}{100} \\times "+N(T)+" = "+N(x))+".","pc-partie",
[GR("Proportion en écriture décimale ?",p/ 100,M(N(p/ 100))+".")],[TR(r6(T/ p),"On multiplie le total par la proportion "+N(p/ 100).replace("{,}",",")+".")]);};
const pcProp=(lv)=>()=>{const T=pk([20,25,40,50,80,125,200,250]),p=pk(lv===1?[10,20,30,40,60,75,80]:[12,28,36,44,52,64,88]),x=r6((p*T)/ 100);if(!Number.isInteger(x)||x===0)return null;const[g,w]=pk(GRP);
const t=lv===3?2:pk([0,1]);
if(t===0)return V("Dans un groupe de "+M(N(T))+" "+w+", "+M(N(x))+" ont répondu « oui ». Quelle proportion (en %) cela représente-t-il ?",p,M("\\frac{"+N(x)+"}{"+N(T)+"} = "+N(p/ 100)+" = "+PC(p))+".","pc-prop",[GR("Proportion en écriture décimale ?",p/ 100,M(N(p/ 100))+".")],[TR(r6(T/ x),"La proportion est partie ÷ total, pas total ÷ partie."),TR(p/ 100,"Donne la proportion en %, pas en écriture décimale.")]);
if(t===1)return VF("Dans un groupe de "+M(N(T))+" "+w+", "+M(N(x))+" ont répondu « oui ». Écris cette proportion sous forme de fraction irréductible.",x/ T,M("\\frac{"+N(x)+"}{"+N(T)+"} = "+FrS(x,T))+".","pc-prop",[GR("Plus grand diviseur commun de "+x+" et "+T+" ?",gcd(x,T),gcd(x,T)+".")],[TR(T/ x,"Partie sur total.")]);
const a=pk([0.4,0.6,0.25,0.75]),b=pk([0.3,0.5,0.2]);return V("Dans un lycée, "+M(PC(r6(a*100)))+" des élèves sont en seconde, et "+M(PC(r6(b*100)))+" des élèves de seconde font de l'allemand. Quelle proportion (en %) des élèves du lycée sont en seconde et font de l'allemand ?",r6(a*b*100),"Proportion d'une proportion : "+M(N(a)+" \\times "+N(b)+" = "+N(r6(a*b))+" = "+PC(r6(a*b*100)))+".","pc-prop-prop",[GR("Proportion d'une proportion : on multiplie. "+M(N(a)+" \\times "+N(b))+" = ?",r6(a*b),M(N(r6(a*b)))+".")],[TR(r6((a+b)*100),"Les proportions se multiplient, elles ne s'additionnent pas.")]);};
const pcTout=(lv)=>()=>{const p=pk(lv===1?[10,20,25,50]:[12,15,30,35,40,60]),T=pk([60,80,120,140,200,240,300]),x=r6((p*T)/ 100);if(!Number.isInteger(x))return null;
return V("Les "+M(N(x))+" élèves qui font du latin représentent "+M(PC(p))+" des élèves de seconde d'un lycée. Combien d'élèves de seconde y a-t-il ?",T,M(N(p/ 100)+" \\times T = "+N(x))+", donc "+M("T = "+N(x)+" \\div "+N(p/ 100)+" = "+N(T))+".","pc-tout",
[GR("Combien d'élèves représente 1 % ?",r6(x/ p),M(N(x)+" \\div "+p+" = "+N(r6(x/ p)))+".")],[TR(r6((x*p)/ 100),"Ici on connaît la partie : on cherche le tout, on divise par la proportion.")]);};


const MIX=[["élèves d'un lycée","filles","garçons","font partie de l'association sportive"],["salariés d'une entreprise","cadres","employés","viennent au travail à vélo"],["spectateurs d'un festival","Lyonnais","visiteurs venus d'ailleurs","ont acheté un pass trois jours"],["adhérents d'une médiathèque","adultes","jeunes","empruntent des BD"]];
const pcMix=(lv)=>()=>{const[pop,A,B,act]=pk(MIX),a=pk([40,45,55,60,70]),pa=pk([10,20,25,30,40]),pb=pk([15,35,45,50,60]);if(pa===pb)return null;
const tot=r6((a*pa+(100-a)*pb)/ 100);if(!Number.isInteger(lv===2?r6(tot*10):tot))return null;
if(lv===2)return V("Parmi les "+pop+", "+M(PC(a))+" sont des "+A+" et les autres des "+B+". "+M(PC(pa))+" des "+A+" et "+M(PC(pb))+" des "+B+" "+act+". Quelle proportion (en %) de l'ensemble "+act+" ?",tot,
M(N(a/ 100)+" \\times "+N(pa/ 100)+" + "+N((100-a)/ 100)+" \\times "+N(pb/ 100)+" = "+N(tot/ 100)+" = "+PC(tot))+".","pc-mix",
[GR("Part de l'ensemble formée des "+A+" qui "+act+" (en %) ?",r6((a*pa)/ 100),M(N(a/ 100)+" \\times "+PC(pa)+" = "+PC(r6((a*pa)/ 100)))+"."),GR("Même chose pour les "+B+" (en %) ?",r6(((100-a)*pb)/ 100),M(N((100-a)/ 100)+" \\times "+PC(pb)+" = "+PC(r6(((100-a)*pb)/ 100)))+".")],
[TR((pa+pb)/ 2,"Les deux groupes n'ont pas le même effectif : pondère par leurs proportions."),TR(pa+pb,"On n'additionne pas des pourcentages de groupes différents.")]);
return V("Parmi les "+pop+", "+M(PC(a))+" sont des "+A+" et les autres des "+B+". En tout, "+M(PC(tot))+" de l'ensemble "+act+", dont "+M(PC(pa))+" des "+A+". Quel pourcentage des "+B+" "+act+" ?",pb,
M(N(a/ 100)+" \\times "+N(pa/ 100)+" + "+N((100-a)/ 100)+" \\times p = "+N(tot/ 100))+" donne "+M("p = \\dfrac{"+N(tot/ 100)+" - "+N(r6((a*pa)/ 10000))+"}{"+N((100-a)/ 100)+"} = "+N(pb/ 100))+", soit "+M(PC(pb))+".","pc-mix-inv",
[GR("Part de l'ensemble formée des "+A+" qui "+act+" (en %) : "+M(PC(pa)+" \\times "+PC(a))+" = ?",r6((a*pa)/ 100),PC(r6((a*pa)/ 100))+"."),GR("Il reste "+M(PC(r6(tot-(a*pa)/ 100)))+" de l'ensemble pour les "+B+", qui font "+M(PC(100-a))+" de l'ensemble. Proportion parmi les "+B+" (en %) ?",pb,M(Fr(N(r6(tot-(a*pa)/ 100)),100-a)+" = "+PC(pb))+".")],
[TR(r6(tot-pa),"On ne soustrait pas des pourcentages de groupes différents."),TR(r6(tot-(a*pa)/ 100),"C'est une proportion de l'ensemble : divise par la part des "+B+".")]);};
own("pct",{1:[pcPartie(1),pcProp(1),pcTout(1),gen("pct",1,"pc-evol"),old("pct",1,["erreur"])],
2:[pcProp(3),pcTout(2),pcMix(2),gen("pct",3,"pc-depart"),old("pct",2,["erreur"])],
3:[pcMix(3),pcMix(2),pcTout(3),gen("pct",3,"pc-depart"),pcPartie(3)]},
[["Appliquer une proportion (partie connaissant le tout)",["pc-partie","pc-evol"]],["Calculer et exprimer une proportion (décimal, fraction, %)",["pc-prop","pc-prop-prop"]],["Proportions de proportions, réunion de deux groupes",["pc-mix","pc-mix-inv"]],["Retrouver le tout connaissant une partie",["pc-tout","pc-depart"]],["Repérer une erreur",["erreur"]]],
["25 % de 120, proportion en %, le tout connaissant une partie, baisse de 30 %, erreur","Proportion d'une proportion, le tout, deux groupes réunis, prix de départ, erreur","Proportion manquante d'un groupe, deux groupes réunis, le tout, prix de départ, 12,5 % d'un effectif"]);

own("tauxevol",{1:[old("tauxevol",1,["cm-vers-taux"]),old("tauxevol",1,["taux-vers-cm"]),old("tauxevol",1,["quotient","difference"]),old("tauxevol",1,["taux-deux-valeurs"]),old("tauxevol",2,["successives"])],
2:[old("tauxevol",2,["pourcentage-de-pourcentage"]),old("tauxevol",2,["valeur-initiale"]),old("tauxevol",2,["successives"]),old("tauxevol",1,["taux-deux-valeurs"])],
3:[old("tauxevol",3,["reciproque"]),old("tauxevol",3,["repetees"]),old("tauxevol",3,["taux-inconnu"]),old("tauxevol",2,["valeur-initiale"])]},
[["Coefficient multiplicateur ; valeur initiale ou finale",["cm-vers-taux","taux-vers-cm","valeur-initiale"]],["Taux d'évolution entre deux valeurs ; variation absolue",["quotient","taux-deux-valeurs","difference"]],["Évolutions successives ; pourcentage de pourcentage",["successives","repetees","taux-inconnu","pourcentage-de-pourcentage"]],["Taux réciproque",["reciproque"]]],
["× 1,04 = + 4 %, − 6 % = × 0,94, taux entre deux valeurs, évolutions successives","Pourcentage de pourcentage, valeur avant une baisse, taux global","Taux réciproque, évolutions répétées, taux inconnu, valeur initiale"]);

own("compdiff",{1:[old("compdiff",1,["diff-identite"]),old("compdiff",1,["quotient-puissances"]),old("compdiff",1,["diff-fractions"]),old("compdiff",2,["quotient-ventes","quotient-villes","quotient-visites"]),old("compdiff",2,["racines-carres"])],
2:[old("compdiff",2,["diff-carre"]),old("compdiff",2,["racines-carres"]),old("compdiff",2,["quotient-ventes"]),old("compdiff",2,["quotient-villes","quotient-visites"])],
3:[old("compdiff",3,["grandes-puissances"]),old("compdiff",3,["evolutions"]),old("compdiff",3,["diff-fractions-n"]),old("compdiff",2,["diff-carre"])]},
[["Comparer par la différence",["diff-identite","diff-fractions","diff-carre","diff-fractions-n"]],["Comparer par le quotient (nombres positifs)",["quotient-puissances","quotient-ventes","quotient-villes","quotient-visites","grandes-puissances"]],["Comparer des racines carrées, des évolutions",["racines-carres","evolutions"]]],
["A − B pour une identité, quotient de puissances, différence de fractions, rapport de ventes","(x − k)², racines par leurs carrés, rapports (ventes, villes, visites)","3⁴⁰ et 2⁶⁰, + 25 % puis − 25 %, différence de fractions en n"]);

const PAR=[["2n + 3","impair","2n + 3 = 2(n + 1) + 1"],["n^2 + n","pair","n^2 + n = n(n + 1) : produit de deux entiers consécutifs, dont l'un est pair"],["4n + 6","pair","4n + 6 = 2(2n + 3)"],["3n + 1","dépend","pour n = 1, 3n + 1 = 4 est pair ; pour n = 2, 3n + 1 = 7 est impair"],["(2n + 1)^2","impair","(2n + 1)^2 = 4n^2 + 4n + 1 = 2(2n^2 + 2n) + 1"],["n(n + 1)(n + 2)","pair","parmi trois entiers consécutifs, au moins un est pair"],["2n + 2n + 1","impair","2n + 2n + 1 = 2(2n) + 1"],["5n","dépend","5 × 1 = 5 est impair, 5 × 2 = 10 est pair"]];
const pairImpair=(lv)=>()=>{const L=lv===1?PAR.filter((x)=>/^2n|^4n|^5n|^3n/.test(x[0])):PAR.filter((x)=>!/^2n \+ 3|^4n/.test(x[0])),[e,r,why]=pk(L);
return choose("Soit "+M("n")+" un nombre entier. Le nombre "+M(e)+" est…",[["toujours pair",r==="pair"],["toujours impair",r==="impair"],["pair ou impair selon la valeur de "+M("n"),r==="dépend"]],M(why.split(" : ")[0])+(why.includes(" : ")?" : "+why.split(" : ")[1]:"")+".","pair-impair");};
const consec=(lv)=>()=>{const k=lv===1?3:pk([3,5]),n=ri(lv===1?8:20,lv===1?40:120),S=k*n+(k*(k-1))/ 2,imp=lv===3;
if(imp){const m=ri(5,40),S2=3*(2*m+1)+6;return V("La somme de trois nombres impairs consécutifs vaut "+M(S2)+". Quel est le plus petit ?",2*m+1,"Trois impairs consécutifs : "+M("2k + 1")+", "+M("2k + 3")+", "+M("2k + 5")+" ; leur somme "+M("6k + 9 = "+S2)+" donne "+M("k = "+m)+" : le plus petit est "+(2*m+1)+".","consecutifs",[GR("Nombre du milieu ?",S2/ 3,M(S2+" \\div 3 = "+S2/ 3)+"."),GR("Plus petit (le milieu moins 2) ?",2*m+1,M(S2/ 3+" - 2 = "+(2*m+1))+".")],[TR(S2/ 3,"C'est le nombre du milieu.")]);}
return V("La somme de "+k+" nombres entiers consécutifs vaut "+M(S)+". Quel est le plus petit de ces nombres ?",n,"Avec "+M("n, n + 1, \\ldots")+" : "+M(k+"n + "+(k*(k-1))/ 2+" = "+S)+", donc "+M("n = "+n)+".","consecutifs",[GR("Nombre du milieu ?",n+(k-1)/ 2,M(S+" \\div "+k+" = "+(n+(k-1)/ 2))+".")],[TR(S/ k,"C'est le nombre du milieu, pas le plus petit.")]);};
const partage10=(lv)=>()=>{const g=pk(lv===2?[6,8,9,12]:[14,15,18,24]),[a,b]=pk([[5,7],[4,9],[7,8],[3,10],[11,6]]),A=a*g,B=b*g;
return V("Un fleuriste a "+A+" roses et "+B+" tulipes. Il veut faire le plus grand nombre possible de bouquets identiques en utilisant toutes les fleurs. Combien de bouquets ?",g,"Le nombre de bouquets divise "+A+" et "+B+" : c'est leur plus grand diviseur commun, "+M(A+" = "+fac(A))+", "+M(B+" = "+fac(B))+", donc "+g+" bouquets ("+a+" roses et "+b+" tulipes chacun).","partage10",[GR("Décompose : "+M(A+" = "+fac(A))+" et "+M(B+" = "+fac(B))+". Produit des facteurs communs ?",g,g+".")],[TR(A*B/ g,"On partage : c'est un diviseur commun, pas un multiple.")]);};
const periodique10=(lv)=>()=>{const[a,b]=pk(lv===1?[[4,6],[6,8],[10,15],[6,9]]:[[12,18],[15,20],[18,24],[24,36],[21,28]]),L=lcm(a,b);
return V("Deux phares s'allument ensemble à minuit. L'un s'allume toutes les "+a+" secondes, l'autre toutes les "+b+" secondes. Au bout de combien de secondes s'allumeront-ils de nouveau ensemble ?",L,"Il faut un multiple commun de "+a+" et "+b+", le plus petit : "+L+" s.","periodique10",[GR("Multiples de "+b+" : "+[1,2,3,4].map((i)=>b*i).join(", ")+"… Le premier qui est aussi multiple de "+a+" ?",L,L+".")],[TR(a*b,"C'est un multiple commun, mais pas le plus petit."),TR(gcd(a,b),"On cherche un multiple commun.")]);};



const PREUVE={2:[["n + (n + 1) + (n + 2)",3,"\\(n + (n + 1) + (n + 2) = 3n + 3 = 3(n + 1)\\)","somme de trois entiers consécutifs"],["(n - 2) + (n - 1) + n + (n + 1) + (n + 2)",5,"la somme vaut \\(5n\\)","somme de cinq entiers consécutifs"],
["(2n + 1) + (2n + 3)",4,"\\((2n + 1) + (2n + 3) = 4n + 4 = 4(n + 1)\\)","somme de deux impairs consécutifs"],["(n + 1)^2 - (n - 1)^2",4,"\\((n + 1)^2 - (n - 1)^2 = 4n\\)","différence de deux carrés"]],
3:[["(2n + 1)^2 - 1",8,"\\((2n + 1)^2 - 1 = 4n^2 + 4n = 4n(n + 1)\\) et \\(n(n + 1)\\) est pair (deux entiers consécutifs)","carré d'un impair moins 1"],["n(n + 1)(n + 2)",6,"parmi trois entiers consécutifs, l'un est pair et l'un est multiple de 3","produit de trois entiers consécutifs"],
["(2n + 1) + (2n + 3) + (2n + 5)",3,"la somme vaut \\(6n + 9 = 3(2n + 3)\\)","somme de trois impairs consécutifs"],["(n + 3)^2 - (n + 1)^2",4,"\\((n + 3)^2 - (n + 1)^2 = 4n + 8 = 4(n + 2)\\)","différence de deux carrés"]]};
const mdPreuve=(lv)=>()=>{const[e,k,why,lab]=pk(PREUVE[lv]),o=lv===2?[k,2*k,k+1].filter((x,i,a)=>a.indexOf(x)===i):[k,2*k,k%2?3*k:k/ 2];
return choose("Soit "+M("n")+" un entier. Quel est le plus grand des nombres proposés dont "+M(e)+" ("+lab+") est TOUJOURS un multiple ?",sh(o.map((x)=>[M(x),x===k,x>k?"Essaie avec "+M("n = 1")+" : ce n'est pas toujours un multiple de "+x+".":"C'est vrai, mais il y a mieux."])),why+" : c'est toujours un multiple de "+k+".","md-preuve");};
const PRI=[7,11,13,17,19,23,29,31];
const isPr=(n)=>{for(let d=2;d*d<=n;d++)if(n%d===0)return false;return n>1;};
const mdPremier=(lv)=>()=>{const prime=R.rand()<0.3;let n,p;
if(prime){const L=[];for(let x=lv===2?101:211;x<(lv===2?200:400);x++)if(isPr(x))L.push(x);n=pk(L);p=n;}
else{const a=pk(lv===2?[7,11,13]:[13,17,19]),b=pk(PRI.filter((x)=>x>=a&&x<=(lv===2?17:31)));n=a*b;p=a;}
const r=Math.floor(Math.sqrt(n));
return V("Le nombre "+M(n)+" est-il premier ? Donne son plus petit diviseur premier (si "+M(n)+" est premier, tape "+M(n)+").",p,
"On teste les nombres premiers jusqu'à "+M("\\sqrt{"+n+"} \\approx "+N(r6(Math.round(Math.sqrt(n)*10)/ 10)))+" : "+(prime?"aucun ne divise "+n+", donc "+n+" est premier.":M(n+" = "+p+" \\times "+n/ p)+" : il n'est pas premier, son plus petit diviseur premier est "+p+"."),"md-premier",
[GR("Jusqu'à quel entier faut-il tester les diviseurs (partie entière de "+M("\\sqrt{"+n+"}")+") ?",r,M(r+"^2 = "+r*r+" \\le "+n+" < "+(r+1)*(r+1))+".")],[TR(prime?1:n,prime?"1 n'est pas premier ; si le nombre est premier, tape-le.":"Il a un diviseur plus petit : teste 7, 11, 13…")].concat(prime?[]:[TR(n/ p,"C'est un diviseur, mais pas le plus petit.")]));};
const mdCarre=()=>()=>{const k=pk([2,3,5,6,7,10]),s=pk([2,3,4,5,6]),n=k*s*s;if(n<40||n>600)return null;
return V("Par quel plus petit entier positif faut-il multiplier "+M(n)+" pour obtenir le carré d'un entier ?",k,M(n+" = "+fac(n))+" : il faut que chaque exposant soit pair, on multiplie par "+M(k)+" : "+M(n+" \\times "+k+" = "+n*k+" = "+s*k+"^2")+".","md-carre",
[GR("Décompose "+M(n)+" en facteurs premiers. Quel est le produit des facteurs premiers dont l'exposant est impair ?",k,M(n+" = "+fac(n))+".")],[TR(n,"On cherche le PLUS PETIT entier."),TR(s,"Regarde les exposants impairs de la décomposition.")]);};
own("multdiv",{1:[gen("multdiv",1,"plus-petit-multiple",/multiple/),gen("multdiv",2,"diviseurs",/diviseurs/),pairImpair(1),consec(1),periodique10(1)],
2:[mdPreuve(2),mdPremier(2),pairImpair(2),consec(2),partage10(2)],
3:[mdPreuve(3),mdPremier(3),mdCarre(),pairImpair(3),consec(3),periodique10(3)]},
[["Multiples et diviseurs, nombres premiers",["diviseurs","plus-petit-multiple","md-premier","md-carre"]],["Pair, impair, multiple : justifier par le calcul littéral",["pair-impair","consecutifs","md-preuve"]],["Problèmes (partages, phénomènes périodiques)",["partage10","periodique10"]]],
["Nombre de diviseurs, 2n + 3 pair ou impair, trois entiers consécutifs, deux phares","Somme d'entiers consécutifs multiple de 3, 221 premier ?, n² + n toujours pair, bouquets","(2n + 1)² − 1 multiple de 8, nombre premier, rendre un carré, bouquets, phares, trois impairs consécutifs"]);

const enc10=(lv)=>()=>{const t=pk(lv===1?[0,1]:[1,2]),n=lv===1?1:2,P=Math.pow(10,n);
let v,nom;if(t===0){const d=pk([3,7,9,11]),a=ri(1,d*3);if(a%d===0)return null;v=a/ d;nom=M(Fr(a,d));}else if(t===1){const k=pk([2,3,5,6,7,10,11,13]);v=Math.sqrt(k);nom=M("\\sqrt{"+k+"}");}else{v=Math.PI*pk([1,2,3]);nom=M(v===Math.PI?"\\pi":(v/ Math.PI)+"\\pi");}
const lo=Math.floor(v*P)/ P,hi=r6(lo+1/ P),bs=pk([0,1]);
return V("Donne un encadrement de "+nom+" d'amplitude "+M(N(1/ P))+" par deux décimaux : "+M("a \\le x \\le b")+". Quelle est la borne "+(bs?"supérieure "+M("b"):"inférieure "+M("a"))+" ?",bs?hi:lo,nom+" ≈ "+M(N(r6(Math.round(v*1e5)/ 1e5)))+" : "+M(N(lo)+" \\le x \\le "+N(hi))+".","enc10",[],[TR(Math.round(v*P)/ P===(bs?hi:lo)?(bs?lo:hi):Math.round(v*P)/ P,"On encadre, on n'arrondit pas.")]);};
const arr10=(lv)=>()=>{const v=r6(ri(10000,99999)/(lv===1?1000:10000)),n=lv===1?1:2,r=Math.round(v*Math.pow(10,n))/ Math.pow(10,n);if(Math.abs(v*Math.pow(10,n+1)%10-5)<1e-9)return null;
return V("Arrondis "+M(N(v))+" au "+(n===1?"dixième":"centième")+".",r6(r),"On regarde le chiffre suivant : "+M(N(v)+" \\approx "+N(r6(r)))+".","arr10",[],[TR(Math.floor(v*Math.pow(10,n))/ Math.pow(10,n),"Le chiffre suivant est 5 ou plus : on arrondit au-dessus.")]);};
const cs10=(lv)=>()=>{if(lv===3){const r=ri(21,89)/ 10,A=Math.PI*r*r,e=Math.floor(Math.log10(A))-2,a3=Math.round(A/ Math.pow(10,e))*Math.pow(10,e);
return V("Un disque a un rayon de "+M(N(r)+"\\text{ cm}")+" (mesure donnée avec 2 chiffres significatifs). Calcule son aire et donne-la avec 3 chiffres significatifs (en cm²).",r6(a3),M("\\pi \\times "+N(r)+"^2 \\approx "+N(r6(Math.round(A*1000)/ 1000)))+" ; avec 3 chiffres significatifs : "+M(N(r6(a3)))+" cm².","cs10",[],[TR(r6(Math.round(A*100)/ 100),"On demande 3 chiffres significatifs, pas 2 décimales.")]);}
const m=ri(1001,9999),v=r6(m/ Math.pow(10,pk([5,6]))),k=lv===1?2:3,ex=Math.floor(Math.log10(v))-(k-1),r=r6(Math.round(v/ Math.pow(10,ex))*Math.pow(10,ex));
return V("Arrondis "+M(N(v))+" avec "+k+" chiffres significatifs.",r,"Les 0 placés avant le premier chiffre non nul ne comptent pas : on garde les "+k+" premiers chiffres non nuls, "+M(N(v)+" \\approx "+N(r))+".","cs10",[],[TR(r6(Math.round(v*Math.pow(10,k))/ Math.pow(10,k)),"Les chiffres significatifs commencent au premier chiffre non nul.")]);};
const csn10=()=>{const[s,n]=pk([["0{,}0305",3],["0{,}004\\,20",3],["12{,}50",4],["0{,}7",1],["3{,}020",4],["0{,}000\\,18",2],["1{,}05",3]]);
return V("Combien de chiffres significatifs a l'écriture "+M(s)+" ?",n,"On compte à partir du premier chiffre non nul ; les 0 écrits à la fin, après la virgule, comptent : "+n+".","csn10",[],[]);};
const balayage=(lv)=>()=>{const k=pk([2,3,5,7,10]),n=lv===2?1:2,P=Math.pow(10,n),lo=Math.floor(Math.sqrt(k)*P)/ P,hi=r6(lo+1/ P);
return V("Par balayage : "+M(N(lo)+"^2 = "+N(r6(lo*lo)))+" et "+M(N(hi)+"^2 = "+N(r6(hi*hi)))+". Donne la borne supérieure de l'encadrement de "+M("\\sqrt{"+k+"}")+" d'amplitude "+M(N(1/ P))+".",hi,M(N(r6(lo*lo))+" < "+k+" < "+N(r6(hi*hi)))+", donc "+M(N(lo)+" < \\sqrt{"+k+"} < "+N(hi))+".","balayage",[],[TR(lo,"On demande la borne supérieure.")]);};
own("decarr",{1:[enc10(1),arr10(1),cs10(1),csn10],
2:[enc10(2),arr10(2),cs10(2),balayage(2)],
3:[balayage(3),cs10(3),enc10(3),arr10(2)]},
[["Encadrer un réel par des décimaux (amplitude 10⁻ⁿ)",["enc10","balayage"]],["Arrondir à une précision donnée",["arr10"]],["Chiffres significatifs",["cs10","csn10"]]],
["Encadrer 7/3 ou √5 au dixième, arrondir, 2 chiffres significatifs, compter les chiffres significatifs","Encadrer au centième, arrondir, 3 chiffres significatifs, balayage","Encadrer √k au centième par balayage, aire avec 3 chiffres significatifs"]);

const racProd=(lv)=>()=>{const t=lv===1?0:pk([0,1]),[a,b,r]=pk(lv===1?[[2,8,4],[3,12,6],[5,20,10],[2,18,6],[3,27,9]]:[[6,24,12],[5,45,15],[7,28,14],[8,18,12],[12,27,18]]);
if(t===0)return V("Calcule "+M("\\sqrt{"+a+"} \\times \\sqrt{"+b+"}")+".",r,M("\\sqrt{"+a+"} \\times \\sqrt{"+b+"} = \\sqrt{"+a*b+"} = "+r)+".","rac-prod",[],[TR(r6(Math.sqrt(a+b)),"\\(\\sqrt{a} \\times \\sqrt{b} = \\sqrt{ab}\\), pas \\(\\sqrt{a + b}\\).")]);
const b2=ri(3,9);return V("Calcule "+M("\\frac{\\sqrt{"+a*b2*b2+"}}{\\sqrt{"+a+"}}")+".",b2,M("\\frac{\\sqrt{"+a*b2*b2+"}}{\\sqrt{"+a+"}} = \\sqrt{"+b2*b2+"} = "+b2)+".","rac-prod",[],[]);};
const racSimpl=(lv)=>()=>{const s=pk([2,3,5,6,7]),k=ri(2,lv===1?5:9);
if(lv<3)return V("Écris "+M("\\sqrt{"+k*k*s+"}")+" sous la forme "+M("a\\sqrt{"+s+"}")+". Que vaut "+M("a")+" ?",k,M("\\sqrt{"+k*k*s+"} = \\sqrt{"+k*k+" \\times "+s+"} = "+k+"\\sqrt{"+s+"}")+".","rac-simpl",[GR("Plus grand carré parfait qui divise "+k*k*s+" ?",k*k,k*k+".")],[TR(k*k,"a est la racine du carré : √"+k*k+" = "+k+".")]);
const k2=ri(2,7);if(k2===k)return null;return V("Écris "+M("\\sqrt{"+k*k*s+"} + \\sqrt{"+k2*k2*s+"}")+" sous la forme "+M("a\\sqrt{"+s+"}")+". Que vaut "+M("a")+" ?",k+k2,M(k+"\\sqrt{"+s+"} + "+k2+"\\sqrt{"+s+"} = "+(k+k2)+"\\sqrt{"+s+"}")+".","rac-simpl",[],[TR(r6(Math.sqrt((k*k+k2*k2)*s)),"\\(\\sqrt{a} + \\sqrt{b}\\) n'est pas \\(\\sqrt{a + b}\\) : simplifie chaque racine.")]);};
const racAbs=(lv)=>()=>{const a=-ri(3,12),t=lv===1?0:1;
if(t===0)return V("Calcule "+M("\\sqrt{("+a+")^2}")+".",-a,M("\\sqrt{("+a+")^2} = \\sqrt{"+a*a+"} = "+-a)+" (et non "+a+" : "+M("\\sqrt{x^2} = |x|")+").","rac-abs",[],[TR(a,"Une racine carrée est positive : √(x²) = |x|.")]);
const x=ri(1,9),b=ri(x+1,x+9);return V("Pour "+M("x = "+x)+", calcule "+M("\\sqrt{(x - "+b+")^2}")+".",b-x,M("\\sqrt{("+x+" - "+b+")^2} = |"+(x-b)+"| = "+(b-x))+".","rac-abs",[],[TR(x-b,"\\(\\sqrt{A^2} = |A|\\) est positif.")]);};
own("rac",{1:[racProd(1),racSimpl(1),racAbs(1),old("rac",1,["jardin","terrain","carrelage"]),old("rac",1,["racine-fraction","racine-decimal"])],
2:[racProd(2),racSimpl(2),racAbs(2),old("rac",2,["perimetre-salle","perimetre-champ","perimetre-tapis"]),old("rac",2,["erreur"])],
3:[racSimpl(3),racProd(2),old("rac",3,["cube-aire","deux-carres","meme-aire-*"]),racAbs(2)]},
[["Calculer avec des racines carrées (√a × √b, √(a²) = |a|, √(4/9), erreur)",["rac-prod","rac-abs","racine-fraction","racine-decimal","erreur"]],["Écrire a√b",["rac-simpl"]],["Problèmes (côtés, aires, volumes)",["cube-aire","meme-aire-rectangle","deux-carres","meme-aire-terrasse","jardin","terrain","carrelage","perimetre-salle","perimetre-champ","perimetre-tapis"]]],
["√3 × √12, √50 = a√2, √((−7)²), côté d'un carré","√6 × √24, √(ab²)/√a, a√b, |x − b|, carré de même aire","√18 + √50 = a√2, problèmes d'aires et de volumes"]);

Object.assign(FRCH10,{GRP,pcPartie,pcProp,pcTout,MIX,pcMix,PAR,pairImpair,consec,partage10,periodique10,PREUVE,mdPreuve,PRI,isPr,mdPremier,mdCarre,enc10,arr10,cs10,csn10,balayage,racProd,racSimpl,racAbs});
__reg(Object.keys(L10).filter((k)=>!__L0.has(k)),Object.keys(T10).filter((k)=>!__T0.has(k)));
})();

