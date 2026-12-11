
(function(){
if(typeof FRCH12==="undefined")return;
const{r6,fS,QN,QR,QX,QSet,QP,GR,pk,ri,TR,N,NP,sg,sh,rt,L12,T12,C12,prof12,fx,C12q,HORS12,ST12,horsFR12,okId,FN12,add,pool,hit,old,gen,V,VF,VR,VS,VP,choose,own,limRefInf,limRefSomme,limTaux,limTaux0,limComparaison,asParam,coutMoyen,GP,TP,P3,V3c,dot3,add3,plE,cmpT,parD,NNORM,rpt,FT,hid,rvec,colin3,plNormalLu,plOrthoDroite,plPerp,plMediateur,prSetup0,prS,prDonne,prT,prH,prDist,prTetra,posOrthoM,GX12,plus,opt,PL,cf,tabX,tviQcm,tviFams,solveInc,tviTable,tviArr,convSigne,convIneg,edQcm,edConst,priQcm,priU,ippChoix,lnIneq,trigPar,agLim,monoQcm,linVA,varFp,extFp,natUV,repP,dirPts,dirVec,aireSig,decomp,crComp,derEU,CUBE,cubeC,recDiv,recDiv2,recEtape,recOubli,asExp,asLn,asQuot,asLues,coExpLn,coSuite,coEnt,CUBEtxt,VEC,BASE,decCube,decMil,baseQ}=FRCH12;

if(typeof REF_FR!=="undefined"){
const F={
"Tle.SP.01":{"binomiale":["binomial-chemins","au-moins-un-de","au-moins-un-grele","au-moins-un-spam"]},
"Tle.SP.02":{"binomiale":["loi-germe","loi-réussit","esperance-graines","esperance-lancers","esperance-questions","esperance-vols","controle-esperance","graines-esperance","qcm-esperance","vraifaux-esperance","variance","ecart-type","controle-sigma","graines-sigma","penalties-sigma","qcm-sigma","vraifaux-sigma"]},
"Tle.SP.03":{"binomiale":["retrouver-n","retrouver-p","taille-minimale","au-moins-deux","graines-aumoins","penalties-aumoins","qcm-aumoins","archer3","botanique","flechettes","grattage","serveur","tennis"]},
"Tle.SP.04":{"binomiale":["binomial-delegation","binomial-mains","coefficient-pile","controle-pk","graines-pk","penalties-pk","graines-extreme","penalties-extreme","qcm-extreme","vraifaux-extreme","au-plus-un","controle-auplus","graines-auplus","penalties-auplus","qcm-auplus"]},
"Tle.AG.03":{"vect3d":["combinaison","chasles","parallelogramme","centre-gravite"],"colin":["decomposition","decomposition-cube"]},
"Tle.AG.04":{"colin":["decomposition","coplanaires","coplanaires-x","decomposition-cube","decomposition-milieu"]},
"Tle.AG.06":{"colin":["facteur","colin-m","coplanaires","coplanaires-x","base-cube"]},
"Tle.AG.07":{"colin":["decomposition","decomposition-cube","decomposition-milieu"]},
"Tle.AG.08":{"colin":["alignes","alignes-deux","laser","facteur","colin-m","colin-parametre","coplanaires"],"vect3d":["milieu","composantes","symetrique","parallelogramme","cube-milieu-arete","cube-centre-face","cube-centre","norme","norme-inconnue"]},
"Tle.AG.16":{"posrel":["droite-plan","droite-AB-plan","secantes-m","deux-plans","droite-contenue"],"colin":["coplanaires-x","colin-parametre","decomposition","base-cube"]},
"Tle.AG.05":{"posrel":["plans-paralleles","deux-plans","droite-plan","droite-AB-plan","ombre","parallele-m","droite-contenue","secantes-m","droite-orthogonale-m"]},
"Tle.AG.01":{"denombr":["tenue","glace","menu","trajet","code","cadenas","complement","diagonales"],"combi":["puissance-cadenas","puissance-code","puissance-qcm","au-moins-une","cote-a-cote"]},
"Tle.AG.02":{"denombr":["code-diff","election","file","livres","podium","relais","poignees","tournoi","tournoi-ar"],"combi":["course","podium","bureau","etagere","tierce","photo","anagramme","chiffres-distincts","groupe-livres","groupe-loto","combinaisons-deleg","combinaisons-mains","combinaisons-pizza","comite-exact","poignees-inverse"]},
"Tle.AN.13":{"lnfr":["proprietes","puissance","ln-egal","exp-egal","ln-affine","domaine-equation","changement-variable","ineq-ln-inf","ineq-ln-sup","ineq-exp-sup"],"lnexp":["exp-affine","exp-simple","ln-affine","ln-puissance","ln-somme"]},
"Tle.AN.14":{"lnfr":["seuil-abonnes","seuil-capital","seuil-population","seuil-lac","seuil-medicament","seuil-voiture"],"etudelnexp":["zero-ln","zero-ln-quadratique","min-exp-param"]},
"Tle.AN.06":{"lnexp":["derivee-exp","derivee-ln","exp-compose","exp-quadratique","ln-compose","produit-exp","produit-ln","produit-x2ln"]},
"Tle.AN.07":{"etudelnexp":["lim-exp-puissance","lim-ln-x","domaine-ln","max-ln-sur-x","min-affine-exp","min-xlnx","min-xn-ln","min-exp-param"],"derivcomp":["grande-roue","maree","produit-composee","racine-expression"],"lnexp":["minimum-ln","maximum-exp","ln-sur-x","tangente-exp","tangente-ln"]},
"Tle.AN.09":{"etudefct":["variation-fprime-exp","extremum-fprime","maximum-cubique","nombre-solutions","quartique-palier"],"derivseconde":["convexite-signe","lecture-seconde","concave-cubique","convexe-cubique","inflexion-cubique","point-inflexion"]},
"Tle.AN.08":{"derivseconde":["inegalite-convexite-carre","inegalite-convexite-exp","inegalite-convexite-ln","inegalite-convexite-racine","tangente-inflexion"]},
"Tle.AN.10":{"derivseconde":["lecture-seconde","valeur-seconde","concave-cubique","convexe-cubique","inflexion-cloche","inflexion-cubique","point-inflexion","inflexion-quartique","parametre-inflexion","convexite-signe"]},
"Tle.AG.09":{"pscal3d":["calcul","orthogonal-m","rectangle-m","angle","angle-triangle","pave-arete","pave-base","pave-face","nature-uv","projection-longueur"],"distances":["aire-rectangle","aire-formule","cable"]},
"Tle.AG.10":{"distances":["projete-distance-plan","projete-distance-drone","projete-distance-lampe","point-droite","cable","projete-H"],"pscal3d":["pied-droite","projection-vecteur","projection-longueur"]},
"Tle.AG.11":{"distances":["aire-rectangle","aire-formule","tetraedre-projete","cable"]},
"Tle.AG.15":{"distances":["projete-donne","projete-t","projete-H"],"pscal3d":["pied-droite","projection-vecteur"]},
"Tle.AG.12":{"pscal3d":["orthogonal-m","rectangle-m","nature-uv","pave-arete","pave-base","pave-face"],"plans":["mediateur","mediateur-antennes","orthogonal-droite","plans-perpendiculaires"]},
"Tle.AG.14":{"plans":["point-plan-m","normal-lu","trace-axe","trace-plan","parallele","toit","orthogonal-droite","trois-points"]},
"Tle.AN.18":{"eqdiff":["equilibre","ay-plus-b","chute","refroidissement","solution-constante","y-egal-ky","trouver-k","solution-qcm","verifier"]},
"Tle.AN.19":{"eqdiff":["ay-plus-f-affine","ay-plus-f-donnee","ay-plus-f-exp","verifier"]},
"Tle.AN.20":{"integrale":["aire-trapeze","constante","moyenne","moyenne-temperature"]},
"Tle.AN.21":{"integrale":["polynome","racine","inverse-carre","cosinus-constante","sinus","cosinus-2x","affine-puissance","chasles","bornes-inversees","linearite","borne-quadratique","borne-cube"],"lnexp":["integrale-exp","integrale-inverse"]},
"Tle.AN.25":{"integrale":["moyenne","moyenne-temperature","freinage","debit"]},
"Tle.AN.04":{"suitelim":["quotient-affine","quotient-puissance","quotient-carre","geo-limite","croissance-comparee"]},
"Tle.AN.01":{"suitelim":["convergence-monotone-maj","convergence-monotone-min","croissante-non-majoree","geo-limite","quotient-affine","quotient-puissance","quotient-carre","croissance-comparee"]},
"Tle.AN.03":{"suitelim":["balle","doses","arith-geo","suite-auxiliaire","point-fixe-ag","seuil-limite"]},
"Tle.AN.12":{"tvi":["point-fixe"],"suitelim":["point-fixe-ag","convergence-monotone-maj","convergence-monotone-min","arith-geo"],"continuite":["image-suite"]},
"Tle.AN.11":{"tvi":["entiers-atteints","tableau-limites","encadrement-cube","dichotomie","balayage","encadrement-exp","nb-cubique","ln-x","tvi-qcm-au-moins","tvi-qcm-rien","tvi-tableau","tvi-arrondi"],"continuite":["prolongement","lecture-hauteur","affine-morceaux","lecture-saut","parametre-deux-cotes","parabole-droite","tarif-kWh","tarif-Go","tarif-h","tarif-km","trois-morceaux","parametre-carres","prolongement-racine","exp-ln-morceaux","partie-entiere"]},
"Tle.SP.05":{"sommeva":["esperance-somme","variance-somme","des-V","des-E","moyenne-echantillon","bernoulli-piece","bernoulli-serveur","bernoulli-sondage","jeu-repete"]},
"Tle.SP.06":{"sommeva":["esperance-somme","des-E","lineaire-esperance","moyenne-echantillon","jeu-repete"]},
"Tle.SP.08":{"sommeva":["taille-echantillon","precision-echantillon","concentration-n"]},
"Tle.SP.07":{"sommeva":["variance-somme","des-V","lineaire-variance","lineaire-ecart-type","bienayme","concentration-n","minoration"]},
"Tle.AN.15":{"trigfr":["equation-sin","inequation-sin","inequation-cos","nb-solutions-sin","nb-solutions-cos","valeur"]},
"Tle.AN.16":{"trigfr":["derivee","derivee-compose-cos","derivee-compose-sin","etude","periode-sin","periode-cos","parite-paire","parite-impaire","parite-ni","limite"]},
"Tle.AN.17":{"lnexp":["u-prime-exp","u-prime-sur-u"]},
};
const Q={"Tle.SP.08":["sommeva"],"Tle.AN.07":["lnexp"],"Tle.AN.17":["lnexp"],"Tle.AN.21":["lnexp"],"Tle.AN.11":["continuite"],"Tle.AN.12":["continuite"]};
REF_FR.f=REF_FR.f||{};for(const c in F)REF_FR.f[c]=Object.assign({},REF_FR.f[c]||{},F[c]);
REF_FR.q=REF_FR.q||{};for(const c in Q)REF_FR.q[c]=[...new Set([...(REF_FR.q[c]||[]),...Q[c]])];
}



globalThis.FR_HIDE=Object.assign(globalThis.FR_HIDE||{},{12:["binom","autoea"]});






globalThis.FR_SHOW=Object.assign(globalThis.FR_SHOW||{},{12:["factor","distrib","idrem","eq2","puiss","tabsignes"]});
globalThis.NOFR12=(id,lv)=>(L12[id]&&L12[id][lv]?L12[id][lv]():null);
globalThis.TECH12=T12;globalThis.COMPS12=C12;
})();

