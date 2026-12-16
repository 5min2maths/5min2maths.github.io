
(function(){
if(typeof FRCH11==="undefined")return;
const{r6,fS,QN,QR,QX,QSet,QP,GR,pk,ri,TR,N,NP,sg,sh,L11,T11,C11,prof11,fx,C11q,HORS11,ST11,horsFR11,okId,FN11,add,pool,hit,old,gen,V,VF,VR,VS,VP,choose,own,nbCommuns,invVal,racVal,xnNeg,expKt,D0,modVal,bx,cRed,ab,lin2,cDev,cRayon,cCentre,cEq,cPasse,cDevR,cDevC,cDiam,TRIP,cInter,cNature,cPos,BERN,bern,PTOT1,PTOT1c,PTOT2,PTOT2t,PTOT3,plus,rt,opt,mon,poly,pX,redSom,supMoins,valExpr,arbreLu,derQcm,tauxH,tanQcm,natUV2,GP11,apCarre,apDonnees,apInv,projCart,LOI,pxSup,notaQ,nbExt,ineqMin,sgTri,borneI}=FRCH11;

if(typeof REF_FR!=="undefined"){
const F={
"1re.AU.05":{"eq2":["a-moins-x","carre-nul1","construire1","deux-facteurs","facteur-frac","x-facteur","carre-nul","construire-eq","difference-carres","erreur","facteur-positif","ramener-x","trois-facteurs","carre-ramener","construire","pas-zero","simplifier-interdit","trois-mix"],"eq2fact":["diffcarres1","direct","direct-frac","direct-plus","evidence","carre-egal","carre-parfait","evidence-frac","ramener-zero","carres-egaux","facteur-commun","facteur-num"]},
"1re.AU.06":{"affzero":["signe+","signe-","zerofrac","produit","produit-negatif","large","factoriser","fg"],"ineq2":["produit","diff-carres","carre-borne","signe-trinome-qcm"],"eq2":["facteur-positif"]},
"1re.AL.07":{"ineq2":["produit","coef-a","diff-carres","carre-borne","carre-parfait","erreur","f-g","compte-entiers","rectangle","delta-negatif","signe-trinome-qcm","borne-intervalle"],"affzero":["produit","produit-negatif","factoriser","quotient","quotient-negatif","develop","ramener","trottinette"]},
"1re.GE.06":{"cercle":["cercle-eq","cercle-passe","cercle-diametre","cercle-position","cercle-droite","cercle-axe"]},
"1re.GE.07":{"cercle":["cercle-centre","cercle-rayon","cercle-dev","cercle-dev-centre","cercle-nature"]},
"1re.GE.08":{"cercle":["cercle-position","cercle-droite","cercle-axe","cercle-diametre"],"droitenorm":["mediatrice","hauteur","tangente-cercle","perpendiculaire","distance-point-droite"],"pscal":["coordonnees","nature-uv-plan","orthogonal","norme-angle"]},
"1re.AU.16":{"probcond":["arbre-conditionnelle","arbre-contraire-conditionnelle","arbre-inter","arbre-intersection","case-manquante","conditionnelle","marginale","pab-tableau","pba-tableau"],"condbayes":["arbre-contraire","arbre-produit","boulangerie-cond","depistage-cond","lycee-cond","ski-cond","usine-cond","tableau-colonne-lunettes","tableau-colonne-sport","tableau-colonne-transport","tableau-lunettes","tableau-sport","tableau-transport"]},
"1re.AU.17":{"probcond":["definition","pab-tableau","pba-tableau","arbre-inter","faux-positifs"],"condbayes":["definition","definition-b","depistage-inverse","lycee-inverse","retard-inverse","usine-inverse"]},
"1re.SP.01":{"probcond":["arbre-totale","faux-positifs"],"condbayes":["probas-totales-defaut","probas-totales-retard","probas-totales-tennis","boulangerie-totales","depistage-totales","retard-totales","ski-totales","usine-totales","urne-second","depistage","retard","ski","usine","boulangerie-retrouver","depistage-retrouver","retard-retrouver","usine-retrouver","machines-ampoules","machines-pièces","machines-téléphones","trois-machines","test-allergie","test-maladie","test-virus"]},
"1re.SP.02":{"condbayes":["independance-inter","independance-union","independance-inconnue"]},
"1re.GE.04":{"droitenorm":["normal-c","normal-m","directeur","mediatrice","perpendiculaire","hauteur","tangente-cercle"]},
"1re.GE.05":{"droitenorm":["projete","projete-directeur","projete-cartesienne","distance-point-droite"]},
"1re.AU.11":{"droites":["b-lu","expression-lue","graphe","pente","vecteur-directeur","cartesienne-reduite"]},
"1re.AU.12":{"droites":["pente","pente-fraction","point-sur-droite","parallele","systeme","bougie","taxi"]},
"1re.AL.09":{"trinfact":["coef-a","discriminant","zero-fraction","deux-fractions","double-coef","double","unitaire","zeros"],"eq2fact":["trinome-simple","trinome","methode","carre-desordre","erreur","frac-coef"],"eq2disc":["viete","racines","racines-a","developper"]},
"1re.AL.08":{"trinfact":["reconstruire","zeros","unitaire","coef-a","double"]},
"1re.AL.10":{"eq2disc":["delta","delta-negatif","formule-entiers","nb-solutions","ramener1","delta-nul","formule-a","parametre-b","ramener","parametre","parametre-a"],"f2formes":["canon-dev","fact-sommet","lire-k","sommet-canon","fact-k","canon-zeros","fact-dev","canonique-lue"],"optim":["cout","recette","rect","benefice","jet","nombres","vertical","prix","verger","sommet-x","sommet-canon","sommet-frac"],"f2":["zeros","zeros-lus","ordonnee","equation-a","a-sommet-point","a-zeros-f0","zeros-sommet","tangent-axe"]},
"1re.AN.10":{"variations":["racine-double","cubique-symetrique"],"f2":["max","min","sommet-canon","sommet-lu","axe-sym","canonique-lue","sommet-dev","sommet-frac"],"f2formes":["axe-sym","sommet-canon","fact-sommet","sommet-frac"]},
"1re.AN.14":{"expderiv":["modele-valeur","decroissance-cafe","decroissance-radioactif","decroissance-medicament"],"suitegeo":["capital","decote","medicament","radio","commune","glacier","lac","placements"]},
"1re.AN.12":{"expderiv":["eax","somme","produit","tangente-0","valeur-0","minimum","extremums-trinome","maximum-valeur","maximum-x"]},
"1re.AN.13":{"expderiv":["modele-valeur","valeur-0","decroissance-cafe","decroissance-radioactif","decroissance-medicament"]},
"1re.AU.08":{"lectgraph":["lire-antecedent","nb-solutions","nb-zeros","zero","f-egal-g","f-sup-g","f-de-f"]},
"1re.AU.09":{"lectgraph":["signe-graph","decroissance","variations","valeur-max","valeur-min","max-local","min-intervalle"]},
"1re.AU.13":{"lectgraph":["valeur-max","valeur-min","lire-antecedent"],"quartiles":["lecture-boite","boite"],"stats":["mediane-tableau","mode-20"]},
"1re.AU.14":{"lectgraph":["variations","signe-graph"],"quartiles":["boite","lecture-boite","valeur-extreme"]},
"1re.AU.15":{"stats":["decalage-moyenne","mediane-impair","mediane-pair","mediane-tableau","note-manquante-20","ponderee-20","ecart-type","transformation","decalage-sigma"],"quartiles":["etendue","mediane-paire","q1","quartile-Q1","quartile-Q3","mediane-effectifs","salaires","eiq","eiq-15","mediane-ajout"]},
"1re.AN.02":{"nbderive":["vitesse-instantanee","pente-parabole","derivee-nulle","tangente-lue"],"tangente":["donnees","point-pente","tangente-qcm-formule"]},
"1re.AN.03":{"nbderive":["tangente-lue","eq-tangente-val","taux-h","definition-x2","definition-x2b","definition-inverse","pente-parabole","derivee-nulle"]},
"1re.AN.04":{"tangente":["donnees","ordonnee-origine","parabole","tangente-qcm-formule","cubique","hyperbole","point-pente","tangentes-origine"]},
"1re.AN.05":{"tangente":["approx-racine","approx-carre","approx-donnees","approx-inverse"]},
"1re.AN.08":{"optim":["cout","recette","rect","benefice","jet","nombres","vertical","prix","verger"]},
"1re.AN.09":{"variations":["somme-inverse-val","somme-inverse-abs","parametre-extremum","inegalite-minimum"],"posrelc":["affine-diff","intersection","parabole-droite","x2-droite","deux-paraboles","parametre-m","cubique-signe","tangente-recoupe"]},
"1re.AN.07":{"variations":["cubique-symetrique","decroissance","racine-double","cubique-max","degre4","parametre-extremum","rationnelle-min","somme-inverse-val","nb-extremums"]},
"1re.SP.03":{"probarbre":["urne-deux-couleurs","urne-sans-remise","deux-urnes-de","deux-urnes-piece","second-tirage","trois-meme-couleur","serie-parallele-alarme","serie-parallele-circuit","serie-parallele-reseau","exactement-une"]},
"1re.SP.04":{"probarbre":["bernoulli-aucun","bernoulli-tous","bernoulli-au-moins","bernoulli-exactement","premier-succes-archere","premier-succes-basket","premier-succes-de","au-moins-un-archer","au-moins-un-feux-rouges","au-moins-un-graines"]},
"1re.GE.01":{"pscal":["orthogonal","norme-angle","cosinus","al-kashi","norme-somme","nature-uv-plan"]},
"1re.GE.02":{"pscal":["coordonnees","projection","polarisation","developper","projete"]},
"1re.GE.03":{"pscal":["al-kashi","cosinus","projete","orthogonal","norme-somme"]},
"1re.AL.01":{"suitedef":["explicite","explicite-quotient","recurrence","recurrence-n","motif","difference","puissance","sens-variation"]},
"1re.AL.02":{"suitedef":["cerfs","mediatheque","asso","motif"],"suitearith":["club","livret","plante","citerne","forfaits","stock"],"suitegeo":["capital","decote","medicament","radio","commune","glacier","lac","placements"]},
"1re.AL.03":{"suitedef":["explicite","explicite-quotient","recurrence","recurrence-n","puissance","algo-seuil","point-fixe"],"suitearith":["u0-r","u1-r","deux-termes","graphique"],"suitegeo":["u0-q","u1-q","retour-u0"]},
"1re.AL.04":{"suitearith":["formule-u0","formule-u1","rang","u0-deux-termes","systeme","u0-r","u1-r","deux-termes"],"suitegeo":["formule-geo","q-deux-termes","u0-q-positive","taux-raison","u0-q","u1-q"]},
"1re.AL.05":{"suitearith":["club","livret","plante","citerne","forfaits","stock"],"suitegeo":["capital","decote","medicament","radio","commune","glacier","lac","placements","taux-raison"]},
"1re.AL.06":{"suitedef":["conjecture-limite","point-fixe","algo-seuil"]},
"1re.AU.01":{"tauxevol":["hausse","baisse","avant-hausse","avant-baisse","taux-vers-cm","valeur-initiale","quotidien","repetees"]},
"1re.AU.02":{"tauxevol":["taux-deux-valeurs","cm-vers-taux","taux","quotient","erreur","pourcentage-de-pourcentage","taux-inconnu"]},
"1re.AN.15":{"trigrad":["point","deg-rad","rad-deg","mesure-principale","associe-quadrant"]},
"1re.AN.16":{"trigrad":["associe-cos","associe-sin","valeur-cos","valeur-sin","lecture-cos","lecture-sin","pythagore-cos","pythagore-sin","somme","associe-quadrant"]},
"1re.SP.05":{"vaesp":["p-x-inf","loi-manquante","p-x-sup","notation-qcm"]},
"1re.SP.06":{"vaesp":["jeu-de","kermesse","urne-esperance","ecart-type-ticket"]},
"1re.SP.07":{"vaesp":["loi-manquante","p-x-inf","jeu-de","valeur-inconnue","p-x-sup"]},
"1re.SP.08":{"vaesp":["esperance","variance","ecart-type","lineaire-E","lineaire-V","transformation-E","transformation-s","ecart-type-ticket"]},
"1re.SP.09":{"vaesp":["jeu-equitable","urne-equitable","kermesse","urne-esperance","valeur-inconnue"]},
};
const Q={};
REF_FR.f=REF_FR.f||{};for(const c in F)REF_FR.f[c]=Object.assign({},REF_FR.f[c]||{},F[c]);
REF_FR.q=REF_FR.q||{};for(const c in Q)REF_FR.q[c]=[...new Set([...(REF_FR.q[c]||[]),...Q[c]])];
}




globalThis.FR_HIDE=Object.assign(globalThis.FR_HIDE||{},{11:["pct","puiss","fracops","pctvar","fimg","ineq1","compdiff","probtot","varalea"]});

globalThis.NOFR11=(id,lv)=>(L11[id]&&L11[id][lv]?L11[id][lv]():null);
globalThis.TECH11=T11;globalThis.COMPS11=C11;
})();

