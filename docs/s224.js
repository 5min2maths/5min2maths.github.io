
(function(){
if(typeof FRCH11==="undefined")return;
const{r6,fS,QN,QR,QX,QSet,QP,GR,pk,ri,TR,N,NP,sg,sh,L11,T11,C11,prof11,fx,C11q,HORS11,ST11,horsFR11,okId,FN11,add,pool,hit,old,gen,V,VF,VR,VS,VP,choose,own,nbCommuns,invVal,racVal,xnNeg,expKt,D0,modVal,bx,cRed,ab,lin2,cDev,cRayon,cCentre,cEq,cPasse,cDevR,cDevC,cDiam,TRIP,cInter,cNature,cPos,__reg}=FRCH11;
const __L0=new Set(Object.keys(L11)),__T0=new Set(Object.keys(T11));


const BERN=[["Une joueuse marque un tir au but avec la probabilité","tirs au but","qu'elle marque les n tirs","qu'elle ne marque aucun tir","qu'elle marque au moins une fois",(k)=>"qu'elle marque exactement "+k+" fois",[0.6,0.7,0.8]],
["Une graine de tomate germe avec la probabilité","graines semées","que les n graines germent","qu'aucune graine ne germe","qu'au moins une graine germe",(k)=>"qu'exactement "+k+" graine"+(k>1?"s":"")+" germe"+(k>1?"nt":""),[0.7,0.8,0.9]],
["Une ampoule produite par une usine est défectueuse avec la probabilité","ampoules prises au hasard","que les n ampoules soient défectueuses","qu'aucune ampoule ne soit défectueuse","qu'au moins une ampoule soit défectueuse",(k)=>"qu'exactement "+k+" ampoule"+(k>1?"s soient défectueuses":" soit défectueuse"),[0.1,0.2]],
["Un visiteur d'une boutique en ligne fait un achat avec la probabilité","visiteurs","que les n visiteurs fassent un achat","qu'aucun visiteur ne fasse d'achat","qu'au moins un visiteur fasse un achat",(k)=>"qu'exactement "+k+" visiteur"+(k>1?"s fassent":" fasse")+" un achat",[0.2,0.3,0.4]]];
const bern=(lv)=>()=>{const[txt,many,tous,aucun,aumoins,exa,ps]=pk(BERN),p=pk(ps),n=lv===1?3:pk([3,4]),q=r6(1-p),t=lv===1?pk([0,1]):lv===2?pk([1,2]):pk([2,3]);
const ctx="bernoulli-"+["tous","aucun","au-moins","exactement"][t],intro=txt+" "+M(N(p))+", de façon indépendante. On considère "+n+" "+many+" (arbre à "+n+" niveaux). Quelle est la probabilité ";
if(t===0)return V(intro+tous.replace(" n "," "+n+" ")+" ? (valeur exacte)",r6(Math.pow(p,n)),"Un seul chemin de l'arbre : "+M(N(p)+"^{"+n+"} = "+N(r6(Math.pow(p,n))))+".",ctx,[GR("Probabilité d'un succès sur une épreuve ?",p,M(N(p))+".")],[TR(r6(n*p),"On multiplie les probabilités le long du chemin."),TR(r6(p/ n),"Indépendance : produit des probabilités.")]);
if(t===1)return V(intro+aucun+" ? (valeur exacte)",r6(Math.pow(q,n)),"Un seul chemin : "+M(N(q)+"^{"+n+"} = "+N(r6(Math.pow(q,n))))+".",ctx,[GR("Probabilité d'un échec sur une épreuve ?",q,M("1 - "+N(p)+" = "+N(q))+".")],[TR(r6(Math.pow(p,n)),"Chaque épreuve doit être un échec, de probabilité 1 − p."),TR(r6(1-Math.pow(p,n)),"Pense à l'évènement « que des échecs ».")]);
if(t===2)return V(intro+aumoins+" ? (valeur exacte)",r6(1-Math.pow(q,n)),"Évènement contraire « aucun succès » : "+M("1 - "+N(q)+"^{"+n+"} = "+N(r6(1-Math.pow(q,n))))+".",ctx,[GR("Probabilité de l'évènement contraire (aucun succès) ?",r6(Math.pow(q,n)),M(N(q)+"^{"+n+"} = "+N(r6(Math.pow(q,n))))+"."),GR("Probabilité cherchée ?",r6(1-Math.pow(q,n)),"Contraire.")],[TR(r6(Math.pow(q,n)),"C'est la probabilité de l'évènement contraire."),TR(r6(n*p),"On ne peut pas additionner : passe par le contraire.")]);
const k=n===3?pk([1,2]):pk([1,2,3]),C={3:[1,3,3,1],4:[1,4,6,4,1]}[n][k],v=r6(C*Math.pow(p,k)*Math.pow(q,n-k));
return VR(intro+exa(k)+" ? (arrondie au millième)",v,0.001,"Sur l'arbre, "+C+" chemins comportent exactement "+k+" succès, chacun de probabilité "+M(N(p)+"^{"+k+"} \\times "+N(q)+"^{"+(n-k)+"}")+" : "+M(C+" \\times "+N(p)+"^{"+k+"} \\times "+N(q)+"^{"+(n-k)+"} \\approx "+N(Math.round(v*1000)/ 1000))+".",ctx,
[GR("Nombre de chemins avec exactement "+k+" succès ?",C,C+" chemins."),GR("Probabilité d'un de ces chemins (au millième) ?",r6(Math.pow(p,k)*Math.pow(q,n-k)),"Produit le long du chemin.",0.001)],[TR(r6(Math.pow(p,k)*Math.pow(q,n-k)),"Plusieurs chemins réalisent l'évènement : compte-les."),TR(r6(Math.pow(p,k)),"Les échecs du chemin comptent aussi.")]);};
own("probarbre",{1:[old("probarbre",1,["exactement-une"]),old("probarbre",1,["serie-parallele-*"]),old("probarbre",1,["premier-succes-*"]),bern(1),old("probarbre",2,["urne-deux-couleurs"])],
2:[old("probarbre",2,["au-moins-un-*"]),old("probarbre",2,["urne-sans-remise"]),old("probarbre",2,["urne-deux-couleurs"]),bern(2),old("probarbre",3,["deux-urnes-*"])],
3:[old("probarbre",3,["deux-urnes-*"]),old("probarbre",3,["second-tirage"]),old("probarbre",3,["trois-meme-couleur"]),bern(3),old("probarbre",2,["au-moins-un-*"])]},
[["Deux épreuves indépendantes (arbre, tableau)",["exactement-une","serie-parallele-*","deux-urnes-*"]],["Répétition d'épreuves de Bernoulli (n ≤ 4)",["premier-succes-*","au-moins-un-*","bernoulli-*"]],["Tirages sans remise, épreuves successives",["urne-sans-remise","urne-deux-couleurs","second-tirage","trois-meme-couleur"]]],
["Exactement un succès sur deux épreuves, montage en série ou en parallèle, premier succès, tous ou aucun succès","Au moins un succès, tirages sans remise, deux urnes, Bernoulli (contraire)","Deux urnes, second tirage, trois boules de même couleur, exactement k succès"]);
const PTOT1=["lycee","ski","usine","boulangerie","retard","depistage"],PTOT1c=PTOT1.map((x)=>x+"-cond"),PTOT2=PTOT1.map((x)=>x+"-inverse"),PTOT2t=PTOT1.map((x)=>x+"-totales"),PTOT3=PTOT1.map((x)=>x+"-retrouver");
own("condbayes",{1:[old("condbayes",1,["arbre-produit","arbre-contraire"]),old("condbayes",1,["tableau-*"]),old("condbayes",1,["independance-*"]),old("probtot",1,PTOT1),old("probtot",1,PTOT1c),old("condbayes",2,["probas-totales-*"])],
2:[old("condbayes",2,["probas-totales-*"]),old("condbayes",2,["definition","definition-b"]),old("condbayes",2,["urne-*"]),old("probtot",2,PTOT2),old("probtot",2,PTOT2t),old("condbayes",3,["independance-inconnue"])],
3:[old("condbayes",3,["machines-*"]),old("condbayes",3,["test-*"]),old("condbayes",3,["independance-inconnue"]),old("probtot",3,["trois-machines","panneaux"]),old("probtot",3,PTOT3),old("condbayes",2,["definition","definition-b"])]},
[["Probabilités conditionnelles : arbre, tableau, définition",["arbre-produit","arbre-contraire","tableau-*","definition","definition-b","urne-*"].concat(PTOT1,PTOT1c)],["Formule des probabilités totales ; inverser le conditionnement",["probas-totales-*","machines-*","test-*","trois-machines","panneaux"].concat(PTOT2,PTOT2t,PTOT3)],["Indépendance de deux évènements",["independance-*"]]],
["Arbre pondéré, tableau croisé, indépendance, probabilité d'une intersection","Probabilités totales, définition, urnes, inverser le conditionnement, indépendance","Trois machines, test de dépistage, indépendance avec une inconnue, retrouver une probabilité"]);
own("vaesp",{1:[old("vaesp",1,["loi-manquante"]),old("vaesp",1,["p-x-inf"]),old("vaesp",1,["esperance"]),old("varalea",1,["jeu-de"]),old("vaesp",2,["variance"])],
2:[old("vaesp",2,["kermesse"]),old("vaesp",2,["variance"]),old("vaesp",2,["ecart-type"]),old("varalea",2,["jeu-equitable"]),old("varalea",2,["ecart-type-ticket"]),old("vaesp",1,["p-x-inf"])],
3:[old("vaesp",3,["lineaire-E","lineaire-V"]),old("vaesp",3,["valeur-inconnue"]),old("vaesp",3,["urne-equitable"]),old("varalea",3,["transformation-s","transformation-E"]),old("varalea",3,["urne-esperance"]),old("vaesp",1,["loi-manquante"])]},
[["Loi de probabilité ; notations P(X = a), P(X ≤ a)",["loi-manquante","p-x-inf"]],["Espérance ; jeu équitable",["esperance","jeu-de","kermesse","jeu-equitable","urne-equitable","urne-esperance","valeur-inconnue"]],["Variance, écart type ; transformation aX + b",["variance","ecart-type","ecart-type-ticket","lineaire-E","lineaire-V","transformation-E","transformation-s"]]],
["Probabilité manquante de la loi, P(X ≤ a), espérance, jeu de dé, variance","Kermesse, variance, écart type, jeu équitable, P(X ≤ a)","E(aX + b) et V(aX + b), valeur inconnue, mise pour un jeu équitable, loi manquante"]);

Object.assign(FRCH11,{BERN,bern,PTOT1,PTOT1c,PTOT2,PTOT2t,PTOT3});
__reg(Object.keys(L11).filter((k)=>!__L0.has(k)),Object.keys(T11).filter((k)=>!__T0.has(k)));
})();

