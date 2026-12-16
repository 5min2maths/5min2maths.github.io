
(function(){
if(typeof FRCH10==="undefined")return;
const{r6,fS,QN,QR,QX,QSet,QS,GR,pk,ri,TR,gcd,lcm,N,NP,D,Fr,FrS,U,PC,sh,fac,sg,L10,T10,C10,prof10,C10q,HORS10,ST10,horsFR10,okId,FN10,add,pool,hit,old,gen,V,VF,VR,VX,VS,choose,own,ctxOf,frCmp,irred10,sci10,ogSci,VRAI,vrais,P10,nOf,SCIT,ogErr,OGQ,near,ogQuot,TAILLE,ogRatio,FERMI,ogFermi,ogCtrl,SPEED1,DEBIT,MASSE,sansCH,opDiff,ecrMult,divFrac,axFrac,aSurX,PHYS,phys10,vnQuot,vnRac,vnPi,SCIF,vnSci,GRP,pcPartie,pcProp,pcTout,MIX,pcMix,PAR,pairImpair,consec,partage10,periodique10,PREUVE,mdPreuve,PRI,isPr,mdPremier,mdCarre,enc10,arr10,cs10,csn10,balayage,racProd,racSimpl,racAbs,FF,appartient10,coord10,reconnaitre10,sens10,cube10,valInterdite10,lireTab10,optim10,nature10,deuxPts10,penteLue10,paraSec10,aligne10,CL,clTab,classesMoy,classeMed,freq10,FUS,cap,freqFus,pInt,pContraire,pSomme,pCard,plus10,rt10,PF,irrDec,irrQ,encQ,encR,drInter,drParQ,tabPct,AR,arBranche,arRetr,arLect}=FRCH10;

if(typeof REF_FR!=="undefined"){
const F={
"2nde.AU.19":{"absval":["droite","altitude","temperature"],"ensembles":["plus-grand-entier","plus-petit-entier","compte-ferme","compte-ouvert"]},
"2nde.NC.03":{"ensembles":["compte-ferme","compte-ouvert","plus-grand-entier","plus-petit-entier","distance"],"absval":["droite","distance-inf","distance-sup","milieu","plus-proche","calcul"]},
"2nde.NC.04":{"ensembles":["ecrire-int","union","inter","inter-compte","inter-infini","complement","double-ineq"]},

"2nde.GE.01":{"vect3e":["somme-meme-origine","somme-point","chasles"]},
"2nde.SP.10":{"probcond":["arbre-texte","arbre-traduire","arbre-branche","arbre-retrouver"]},
"2nde.AP.01":{"algopy":["type-variable"]},
"2nde.AP.02":{"algopy":["affectations","si-sinon","ecart","completer-test"]},
"2nde.AP.04":{"algopy":["boucle-for","boucle-while","completer-range","completer-while"]},
"2nde.AN.03":{"fref":["carre-lu","inverse-lu","racine-lue","cube10","carre-negatif"],"absval":["image","calcul","eq-simple","preimage","verif"]},
"2nde.AN.13":{"fref":["comparer-carres","carre-inf","carre-sup","encadrement-carre","encadrer-0"],"absval":["eq-lin","impossible","isoler","inequation","distance-inf","distance-sup"]},
"2nde.AN.04":{"fref":["carre-egal","carre-inf","carre-sup","inverse-inf","inverse-sup","racine-inf","racine-sup"],"lectgraph":["lire-antecedent","nb-solutions","zero","nb-zeros","signe-graph"]},
"2nde.AN.07":{"fref":["carre-egal","carre-droite","carre-inf","carre-sup","inverse-inf","inverse-sup","inverse-droite","racine-droite","racine-inf","racine-sup","cube10","racine-lue"]},
"2nde.AN.14":{"fref":["comparer-carres","comparer-inverses","comparer-inverses-neg","encadrement-carre","encadrer-0","encadrer-inverse"]},
"2nde.AP.03":{"algopy":["affectations","fonction","remise"]},
"2nde.AP.05":{"algopy":["boucle-for","boucle-while","syracuse","suite"]},
"2nde.AP.06":{"algopy":["fonction","remise","ecart","suite"]},
"2nde.AP.07":{"algopy":["ecart"],"stats":["moyenne","ecart-type","ponderee-20","transformation"]},
"2nde.AP.08":{"algopy":["boucle-for","boucle-while","syracuse"]},
"2nde.AU.20":{"vect3e":["lire"],"cart":["v27-phare","v27-cart-inv","cart-n1-0","cart-n2-0"]},
"2nde.AU.22":{"cart":["nature10","equidistant"]},
"2nde.GE.04":{"cart":["cart-n1-0","cart-n2-0","v27-cart-inv","v27-phare","symetrique","partage","parallelogramme","equidistant","nature10"]},
"2nde.GE.07":{"vect3e":["parallelogramme","combinaison","point-image","parametre","norme"],"cart":["parallelogramme","nature10","symetrique","equidistant","partage"]},
"2nde.AU.01":{"compdiff":["diff-fractions","diff-identite","quotient-puissances","racines-carres","diff-carre","grandes-puissances","diff-fractions-n"]},
"2nde.NC.10":{"compdiff":["quotient-ventes","quotient-villes","quotient-visites","evolutions"],"tauxevol":["taux-deux-valeurs","quotient","cm-vers-taux"]},
"2nde.NC.05":{"decarr":["enc10","balayage","encadrement-quotient","encadrement-racine"]},
"2nde.NC.06":{"decarr":["arr10","cs10","csn10"]},
"2nde.AU.09":{"distrib":["simple","negatif","lettre","double","double1","double2","deuxdev","difference","erreur","v27-dist-aire","v27-dist-moins","degre3"],"idrem":["plus","moins","diff","erreur","coef","deuxlettres","diff2","v27-idrem-carre","v27-idrem-trou","mental","racines"],"factor":["nombre","carre","diffcarres","erreur-id","maximal1","lettre2","carre2","diffcarres-inv","diffcarres2","parenthese","erreur-mise"]},
"2nde.NC.09":{"factor":["maximal","maximal-carre","binome-identite","cube"],"distrib":["degre3","deuxdev","difference"],"idrem":["completer","diffcarres"],"eq2fact":["carre-desordre","carres-egaux","facteur-commun","frac-coef","evidence","evidence-frac"]},
"2nde.GE.08":{"droites":["deux-points10","cartesienne-reduite","vecteur-directeur","point-sur-droite","bougie","taxi"]},
"2nde.GE.09":{"droites":["pente-lue10","vecteur-directeur","cartesienne-reduite"]},
"2nde.GE.11":{"droites":["aligne10","point-sur-droite"],"vect3e":["alignement","determinant"]},
"2nde.GE.12":{"droites":["para-secantes10","parallele","parallele-qcm","secantes-intersection"]},
"2nde.NC.12":{"eq1":["simple","negatif","fraction","deuxcotes","a-sur-x","ax-frac","decimaux","parentheses","carres-elimines","erreur","identites","lit-a","lit-b","lit-d","parametre"],"ineq1":["ax-b","coef-negatif","deux-membres","droite-graduee","entier","tester"],"eq2fact":["direct","direct-frac","direct-plus","diffcarres1","carre-egal","carre-parfait"]},
"2nde.NC.11":{"ineq1":["budget","moyenne","tarifs"]},
"2nde.AN.01":{"fimg":["appartient10","coord10","image-poly","ordonnee-origine","preimage-aff","preimage-carre","image-racine","compose","parametre","erreur"]},
"2nde.AU.11":{"formule":["droite","duree","electricite","force","milieu","moyenne","pression","rectangle","vitesse","erreur"]},
"2nde.NC.08":{"formule":["acceleration","chaleur","cone","disque","gaz","temperature","triangle","chute","cinetique","lentille","puissance","pythagore","sphere"]},
"2nde.NC.02":{"fracops":["irreductible10","irreductible-decomp","irreductible-qcm"]},
"2nde.NC.07":{"fracops":["priorite","produit","quotient","diff-negative","parenthese","carre","fraction-etagee"],"puiss":["prod","quot","pp","signe","negexp","dix","quotneg","decomp","fracneg","mix","sommeneg","astuce"]},
"2nde.AU.24":{"statfreq":["angle","angle-vers-pourcent","angle-vers-effectif","cumule","frequence-cumulee","tableau"],"lectgraph":["lire-image","valeur-max","valeur-min","ordonnee","decroissance"]},
"2nde.AN.06":{"lectgraph":["f-egal-g","f-sup-g","f-de-f"]},
"2nde.AN.08":{"tabvar":["croissante","decroissante","comparer","image-intervalle"],"lectgraph":["variations","decroissance","symetrie"]},
"2nde.AN.09":{"tabvar":["maximum","minimum","extremum-partiel"],"lectgraph":["valeur-max","valeur-min","max-intervalle","min-intervalle","max-local"]},
"2nde.AN.12":{"tabvar":["optim10","nb-solutions","nb-solutions-partiel","zeros"]},
"2nde.AU.06":{"ordgr":["verifier","vraisemblance","og-ctrl","og-erreur"]},
"2nde.SP.01":{"pct":["pc-partie","pc-prop","pc-tout","pc-prop-prop","erreur","pc-mix","pc-mix-inv"],"statfreq":["effectif","freq10","frequence","mode-20","cumul-20","freq-fusion","freq-fusion-inv"]},
"2nde.SP.02":{"tauxevol":["pourcentage-de-pourcentage"],"pct":["pc-prop-prop","pc-depart","pc-evol","pc-mix","pc-mix-inv"]},
"2nde.AU.27":{"proba":["p-intervalle","p-contraire","p-card"]},
"2nde.SP.07":{"probcond":["conditionnelle","marginale","case-manquante","tableau-completer-pct"]},
"2nde.SP.08":{"probcond":["case-manquante","marginale","tableau-completer-pct"]},
"2nde.SP.11":{"probcond":["conditionnelle","pab-tableau","pba-tableau","definition"]},
"2nde.SP.12":{"probcond":["arbre-inter","definition","arbre-branche","arbre-lecture-qcm"]},
"2nde.SP.13":{"probcond":["arbre-inter","arbre-retrouver","definition"]},
"2nde.SP.14":{"probcond":["faux-positifs","pba-tableau","pab-tableau","arbre-lecture-qcm"]},
"2nde.AU.26":{"quartiles":["boite","lecture-boite","eiq","eiq-15"]},
"2nde.SP.06":{"stats":["ecart-type","decalage-sigma","transformation"],"quartiles":["eiq","boite","lecture-boite","eiq-15","valeur-extreme"]},
"2nde.SP.05":{"stats":["classes-moy","classe-mediane","ponderee-20","mediane-tableau","moyenne","mediane-impair","mediane-pair","mode","mode-20","note-manquante-20","decalage-moyenne"]},
"2nde.SP.03":{"tauxevol":["taux-deux-valeurs","valeur-initiale","cm-vers-taux","taux-vers-cm","quotient"]},
"2nde.SP.04":{"tauxevol":["successives","reciproque","repetees","taux-inconnu"]},
"2nde.AU.21":{"valnum":["aire","perim","vn-pi"]},
"2nde.GE.02":{"vect3e":["lire","ab","point-image"]},
"2nde.GE.03":{"vect3e":["chasles","combinaison","parallelogramme"]},
"2nde.GE.05":{"vect3e":["alignement","determinant","parametre","parallelogramme"]},
"2nde.GE.06":{"vect3e":["chasles","combinaison","parallelogramme","point-image","parametre"]},
};
const Q={"2nde.GE.01":["vect3e"],"2nde.SP.10":["probcond"],"2nde.AP.01":["algopy"],"2nde.AP.02":["algopy"],"2nde.AP.04":["algopy"]};
REF_FR.f=REF_FR.f||{};for(const c in F)REF_FR.f[c]=Object.assign({},REF_FR.f[c]||{},F[c]);
REF_FR.q=REF_FR.q||{};for(const c in Q)REF_FR.q[c]=[...new Set([...(REF_FR.q[c]||[]),...Q[c]])];
}





globalThis.FR_HIDE=Object.assign(globalThis.FR_HIDE||{},{10:["fracadd","fracmul","fracsimp","fractout","premiers","relrep","uvol","racenc","pctvar","racinv","ineq","probaxiomes","proba2","linfn","vecgeo","diagr"]});



globalThis.JJ_FR_GARDE=Object.assign(globalThis.JJ_FR_GARDE||{},{10:["4e.NC.12","3e.NC.01","6e.NC.41","3e.NC.09","3e.NC.11","3e.PF.06","3e.PF.07","4e.GM.02","3e.EG.05","4e.DP.04"]});
globalThis.NOFR10=(id,lv)=>(L10[id]&&L10[id][lv]?L10[id][lv]():null);
globalThis.TECH10=T10;globalThis.COMPS10=C10;
})();

