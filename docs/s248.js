
(function(){
if(typeof FRCH12==="undefined")return;
const{r6,fS,QN,QR,QX,QSet,QP,GR,pk,ri,TR,N,NP,sg,sh,rt,L12,T12,C12,prof12,fx,C12q,HORS12,ST12,horsFR12,okId,FN12,add,pool,hit,old,gen,V,VF,VR,VS,VP,choose,own,limRefInf,limRefSomme,limTaux,limTaux0,limComparaison,asParam,coutMoyen,GP,TP,P3,V3c,dot3,add3,plE,cmpT,parD,NNORM,rpt,FT,hid,rvec,colin3,plNormalLu,plOrthoDroite,plPerp,plMediateur,prSetup0,prS,prDonne,prT,prH,prDist,prTetra,posOrthoM,GX12,plus,opt,PL,cf,tabX,tviQcm,tviFams,solveInc,tviTable,tviArr,convSigne,convIneg,edQcm,edConst,priQcm,priU,ippChoix,lnIneq,trigPar,agLim,monoQcm,linVA,varFp,extFp,natUV,repP,dirPts,dirVec,aireSig,decomp,crComp,derEU,CUBE,__reg}=FRCH12;
const __L0=new Set(Object.keys(L12)),__T0=new Set(Object.keys(T12));
const cubeC=()=>{const S=pk([["FG",0],["CG",0],["EH",0],["BF",0],["EG",1],["BG",1],["DG",1],["FH",1],["CH",1],["BH",2],["AG",2]]),P=CUBE[S[0][0]],Q=CUBE[S[0][1]],I=P.map((x,i)=>(x+Q[i])/ 2);
if(I.filter((x)=>x===0.5).length===0)return null;
return VP("On considère le cube "+M("ABCDEFGH")+" (face "+M("ABCD")+" en bas, "+M("E")+" au-dessus de "+M("A")+", "+M("F")+" de "+M("B")+", "+M("G")+" de "+M("C")+", "+M("H")+" de "+M("D")+") dans le repère "+M("(A \\,;\\, \\overrightarrow{AB}, \\overrightarrow{AD}, \\overrightarrow{AE})")+". Donne les coordonnées du milieu "+M("I")+" de "+M("["+S[0]+"]")+" (« x ; y ; z »).",I,
M(S[0][0]+P3(P))+" et "+M(S[0][1]+P3(Q))+" : "+M("I")+" a pour coordonnées les moyennes, "+M("I"+P3(I))+".",["cube-milieu-arete","cube-centre-face","cube-centre"][S[1]],
[GP("Coordonnées de "+M(S[0][0])+" (« x ; y ; z ») ?",P,M(P3(P))+"."),GP("Coordonnées de "+M(S[0][1])+" ?",Q,M(P3(Q))+".")]);};
plus("vect3d",1,[rt(cubeC)],["Coordonnées dans un cube",["cube-milieu-arete","cube-centre-face","cube-centre"]]);



own("factor",{1:[old("factor",2,["lettre2"]),old("factor",2,["carre2"]),old("factor",2,["diffcarres-inv","diffcarres2"]),old("factor",2,["parenthese"]),old("factor",2,["trinome"])],
2:[old("factor",2,["trinome-pos"]),old("factor",2,["methode"]),old("factor",2,["erreur-mise"]),old("factor",2,["diffcarres2"]),old("factor",3,["maximal"])],
3:[old("factor",3,["maximal-carre"]),old("factor",3,["maximal"]),old("factor",3,["binome-identite"]),old("factor",3,["cube"]),old("factor",3,["trinome-complete","trinome-max"])]},
[["Facteur commun",["nombre","lettre","lettre2","erreur-mise","parenthese","maximal1","maximal","cube"]],["Identité a² − b²",["diffcarres","diffcarres2","diffcarres-inv","erreur-id","binome-identite"]],["Carré parfait (a ± b)²",["carre","carre2","maximal-carre"]],["Trinôme : racines, méthode",["trinome","trinome-pos","methode","trinome-complete","trinome-max","erreur"]]],
["Facteur commun, a² − b², carré parfait, trinôme","Trinôme, méthode, erreur, a² − b², facteur commun","Factorisation complète, (x − 5)² − 4, x³ − 4x, trinôme"]);
own("distrib",{1:[old("distrib",2,["double"]),old("distrib",1,["double1"]),old("distrib",2,["double2"]),old("distrib",3,["deuxdev"])],
2:[old("distrib",2,["double2"]),old("distrib",3,["difference"]),old("distrib",3,["deuxdev"]),old("distrib",2,["erreur"]),old("distrib",3,["degre3"])],
3:[old("distrib",3,["degre3"]),old("distrib",3,["difference"]),old("distrib",3,["deuxdev"]),old("distrib",2,["erreur"])]},
[["Simple distributivité, erreur de signe",["trinome","erreur","simple","negatif","lettre","deuxsimples"]],["Double distributivité",["double","double1","double2","deuxlettres"]],["Développer et réduire une somme de produits",["difference","deuxdev","troisdev","dec-deux"]],["Produit de degré 3",["degre3"]]],
["Double distributivité, différence de produits","Différence de produits, erreur, degré 3","Degré 3, différence de deux produits, erreur"]);
own("idrem",{1:[old("idrem",2,["coef","deuxlettres"]),old("idrem",2,["diff2"]),old("idrem",2,["erreur"]),old("idrem",1,["diff"])],
2:[old("idrem",2,["diff2"]),old("idrem",2,["coef","deuxlettres"]),old("idrem",2,["erreur"]),old("idrem",3,["completer"]),old("idrem",3,["mental"])],
3:[old("idrem",3,["racines"]),old("idrem",3,["mental"]),old("idrem",3,["diffcarres"]),old("idrem",3,["completer"])]},
[["(a + b)², (a − b)²",["coef","deuxlettres","completer","plus","moins"]],["(a + b)(a − b)",["diff","diff2","diffcarres"]],["Repérer une erreur",["erreur"]],["Calcul mental, radicaux",["mental","racines"]]],
["(3x − 2)², (2x + 5)(2x − 5), erreur","Identités avec coefficients, compléter un carré, erreur, calcul mental","Radicaux, 51², (x + 6)² − (x − 2)², compléter"]);
own("eq2",{1:[old("eq2",1,["x-facteur"]),old("eq2",1,["facteur-frac","a-moins-x"]),old("eq2",1,["deux-facteurs"]),old("eq2",1,["carre-nul1"])],
2:[old("eq2",2,["facteur-positif"]),old("eq2",2,["ramener-x"]),old("eq2",2,["carre-nul"]),old("eq2",2,["erreur"]),old("eq2",2,["trois-facteurs"]),old("eq2",2,["difference-carres"])],
3:[old("eq2",3,["trois-mix"]),old("eq2",3,["simplifier-interdit"]),old("eq2",3,["carre-ramener"]),old("eq2",2,["difference-carres"])]},
[["Produit nul : deux ou trois facteurs",["x-facteur","facteur-frac","a-moins-x","deux-facteurs","trois-facteurs","trois-mix","facteur-positif"]],["Se ramener à un produit nul (factoriser d'abord)",["ramener-x","difference-carres","carre-ramener","carre-nul1","carre-nul","simplifier-interdit"]],["Repérer une erreur",["erreur"]]],
["x(x − 3) = 0, (2x − 1)(x + 4) = 0, carré nul","Facteur toujours positif, ramener à 0, trois facteurs, a² − b², erreur","Trois facteurs, ne pas diviser par x, carré à ramener"]);
own("puiss",{1:[old("puiss",1,["prod","quot","pp"]),old("puiss",1,["signe"]),old("puiss",2,["negexp"]),old("puiss",2,["dix","quotneg"])],
2:[old("puiss",2,["dix","quotneg"]),old("puiss",2,["erreur"]),old("puiss",3,["decomp"]),old("puiss",3,["fracneg"]),old("puiss",2,["astuce"])],
3:[old("puiss",3,["mix"]),old("puiss",3,["sommeneg"]),old("puiss",3,["fracneg"]),old("puiss",3,["decomp"])]},
[["Règles de calcul (produit, quotient, puissance de puissance, puissance de 10)",["prod","quot","pp","dix","quotneg","mix","erreur"]],["Exposants négatifs, inverses ; signe",["negexp","fracneg","sommeneg","signe"]],["Calcul astucieux, décomposition",["astuce","decomp"]]],
["Produit, quotient, puissance de puissance, signe, exposant négatif","Quotient de puissances, erreur, décomposition, (4/7)⁻³","Puissances mêlées, 5⁻¹ + 2⁻², (4/7)⁻³, décomposition"]);
own("tabsignes",{1:[old("tabsignes",1,["zero-affine","signe-affine"]),old("tabsignes",1,["valeurs-ligne"]),old("tabsignes",2,["produit"]),old("tabsignes",2,["produit-negatif"])],
2:[old("tabsignes",2,["factoriser"]),old("tabsignes",2,["produit-negatif","produit"]),old("tabsignes",3,["quotient"])],
3:[old("tabsignes",3,["quotient-negatif","quotient"]),old("tabsignes",3,["ramener"]),old("tabsignes",2,["factoriser"])]},
[["Signe d'une fonction affine ; valeurs à placer",["zero-affine","signe-affine","valeurs-ligne"]],["Signe d'un produit",["produit","produit-negatif","factoriser"]],["Signe d'un quotient",["quotient","quotient-negatif"]],["Se ramener à une comparaison à 0",["ramener"]]],
["Racine et signe d'une fonction affine, valeurs à placer, signe d'un produit","Factoriser puis étudier le signe, produit, quotient","Quotient négatif, se ramener à 0, factoriser"]);
Object.assign(FRCH12,{cubeC});
__reg(Object.keys(L12).filter((k)=>!__L0.has(k)),Object.keys(T12).filter((k)=>!__T0.has(k)));
})();

