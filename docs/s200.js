
(function(){
if(typeof FRCH10==="undefined")return;
const{r6,fS,QN,QR,QX,QSet,QS,GR,pk,ri,TR,gcd,lcm,N,NP,D,Fr,FrS,U,PC,sh,fac,sg,L10,T10,C10,prof10,C10q,HORS10,ST10,horsFR10,okId,FN10,add,pool,hit,old,gen,V,VF,VR,VX,VS,choose,own,ctxOf,frCmp,irred10,sci10,ogSci,VRAI,vrais,P10,nOf,SCIT,ogErr,OGQ,near,ogQuot,TAILLE,ogRatio,FERMI,ogFermi,ogCtrl,SPEED1,DEBIT,MASSE,sansCH,opDiff,ecrMult,divFrac,axFrac,aSurX,PHYS,phys10,vnQuot,vnRac,vnPi,SCIF,vnSci,GRP,pcPartie,pcProp,pcTout,MIX,pcMix,PAR,pairImpair,consec,partage10,periodique10,PREUVE,mdPreuve,PRI,isPr,mdPremier,mdCarre,enc10,arr10,cs10,csn10,balayage,racProd,racSimpl,racAbs,FF,appartient10,coord10,reconnaitre10,sens10,cube10,valInterdite10,lireTab10,optim10,nature10,deuxPts10,penteLue10,paraSec10,aligne10,CL,clTab,classesMoy,classeMed,freq10,FUS,cap,freqFus,pInt,pContraire,pSomme,pCard,__reg}=FRCH10;
const __L0=new Set(Object.keys(L10)),__T0=new Set(Object.keys(T10));

own("trigo",{1:[old("trigo",1,["cos-adj"]),old("trigo",1,["tan-opp"]),old("trigo",1,["sin-opp"]),old("trigo",2,["atan"]),old("trigo",2,["erreur"])],
2:[old("trigo",2,["hyp"]),old("trigo",2,["asin"]),old("trigo",2,["erreur"]),old("trigo",2,["atan"])],
3:[old("trigo",3,["echelle","route"]),old("trigo",3,["immeuble"]),old("trigo",2,["asin","atan"]),old("trigo",2,["hyp"])]},
[["Calculer une longueur (cosinus, sinus, tangente)",["cos-adj","tan-opp","sin-opp","hyp"]],["Calculer un angle",["asin","atan"]],["Problèmes (échelle, pente d'une route, hauteur)",["echelle","route","immeuble"]],["Repérer une erreur de rapport",["erreur"]]],
["Côté adjacent, opposé, par cos, sin, tan ; angle par la tangente ; erreur","Hypoténuse, angle par le sinus ou la tangente, erreur de rapport","Échelle, pente d'une route, hauteur d'un immeuble, angle"]);
own("pyth",{1:[old("pyth",1,["cath","hyp"]),old("pyth",1,["echelle-fenetre","rando"]),old("pyth",1,["cerfvolant","mat","echelle"]),old("pyth",2,["repere"])],
2:[old("pyth",2,["parc","tyrolienne","rampe-sol","terrain"]),old("pyth",2,["repere"]),old("pyth",2,["hyp-exact","cath-exact"]),old("pyth",2,["erreur"])],
3:[old("pyth",3,["rampe","jogging","toboggan"]),old("pyth",3,["hauteur-angle-droit","perimetre"]),old("pyth",3,["carrecercle"]),old("pyth",3,["isorect"])]},
[["Calculer l'hypoténuse ou un côté de l'angle droit",["cath","hyp","hyp-exact","cath-exact","erreur","isorect"]],["Problèmes concrets",["echelle-fenetre","rando","cerfvolant","echelle","mat","parc","tyrolienne","rampe-sol","terrain","rampe","jogging","toboggan"]],["Pythagore dans une figure ou un repère",["repere","hauteur-angle-droit","perimetre","carrecercle"]]],
["Hypoténuse, côté de l'angle droit, échelle, randonnée, distance dans un repère","Traverser un parc, tyrolienne, valeur exacte, erreur, repère","Rampe, jogging, triangle rectangle isocèle, carré inscrit, périmètre"]);
own("thales",{1:[old("thales",1,["DE","AE"]),old("thales",1,["papillon","egalite"]),old("thales",1,["immeuble","mat","arbre"]),old("thales",1,["semblables"])],
2:[old("thales",2,["papillon-dec"]),old("thales",2,["erreur"]),old("thales",2,["homme-ombre"]),old("thales",2,["DB","decimal"]),old("thales",2,["semblables-aire"])],
3:[old("thales",3,["equation","trapeze"]),old("thales",3,["papillon-somme"]),old("thales",3,["etang","riviere","puits"]),old("thales",2,["semblables-aire"])]},
[["Configuration triangle : calculer une longueur",["DE","AE","DB","decimal","equation","trapeze"]],["Configuration papillon",["papillon","papillon-dec","papillon-somme","egalite"]],["Problèmes (ombres, distances inaccessibles)",["immeuble","mat","arbre","homme-ombre","etang","riviere","puits"]],["Triangles semblables ; repérer une erreur",["semblables","semblables-aire","erreur"]]],
["Calculer DE ou AE, papillon, ombre d'un immeuble, triangles semblables","Papillon décimal, erreur, ombre d'une personne, DB, aires de triangles semblables","Équation, trapèze, papillon et somme, étang, rivière, puits"]);
globalThis.FR_SHOW=Object.assign(globalThis.FR_SHOW||{},{10:["pyth","thales","trigo"]});
__reg(Object.keys(L10).filter((k)=>!__L0.has(k)),Object.keys(T10).filter((k)=>!__T0.has(k)));
})();

