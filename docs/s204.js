
(function(){
if(typeof FRCH11==="undefined")return;
const{r6,fS,QN,QR,QX,QSet,QP,GR,pk,ri,TR,N,NP,sg,sh,L11,T11,C11,prof11,fx,C11q,HORS11,ST11,horsFR11,okId,FN11,add,pool,hit,old,gen,V,VF,VR,VS,VP,choose,own,__reg}=FRCH11;
const __L0=new Set(Object.keys(L11)),__T0=new Set(Object.keys(T11));


own("tauxevol",{1:[old("tauxevol",1,["taux-vers-cm","cm-vers-taux"]),old("tauxevol",1,["taux-deux-valeurs","quotient","difference"]),old("pctvar",1,["hausse","baisse"]),old("pctvar",2,["avant-hausse"]),old("tauxevol",2,["successives"]),old("tauxevol",3,["reciproque"])],
2:[old("tauxevol",2,["valeur-initiale"]),old("tauxevol",2,["successives"]),old("pctvar",2,["taux","quotidien"]),old("tauxevol",3,["reciproque"]),old("pctvar",3,["tva-ht","tva-tva"]),old("pctvar",2,["erreur"])],
3:[old("tauxevol",3,["repetees"]),old("tauxevol",3,["taux-inconnu"]),old("tauxevol",3,["reciproque"]),old("pctvar",3,["avant-baisse"]),old("tauxevol",2,["pourcentage-de-pourcentage"])]},
[["Appliquer un taux : valeur finale ou initiale",["taux-vers-cm","cm-vers-taux","hausse","baisse","avant-hausse","avant-baisse","valeur-initiale","pourcentage-de-pourcentage","tva-ht","tva-tva"]],["Calculer un taux d'évolution",["taux-deux-valeurs","quotient","difference","taux","quotidien","erreur","taux-inconnu"]],["Évolutions successives",["successives","repetees"]],["Taux d'évolution réciproque",["reciproque"]]],
["Coefficient multiplicateur, taux entre deux valeurs, valeur initiale, deux évolutions, taux réciproque","Valeur initiale, évolutions successives, taux réciproque, TVA, erreur","Évolutions répétées, taux inconnu, taux réciproque, pourcentage de pourcentage"]);

own("eq2",{1:[old("eq2",1,["x-facteur"]),old("eq2",1,["facteur-frac","a-moins-x"]),old("eq2",1,["deux-facteurs"]),old("eq2",1,["carre-nul1"]),old("eq2",1,["construire1"])],
2:[old("eq2",2,["facteur-positif"]),old("eq2",2,["ramener-x"]),old("eq2",2,["carre-nul"]),old("eq2",2,["erreur"]),old("eq2",2,["trois-facteurs"]),old("eq2",2,["construire-eq"]),old("eq2",2,["difference-carres"])],
3:[old("eq2",3,["trois-mix"]),old("eq2",3,["construire"]),old("eq2",3,["simplifier-interdit"]),old("eq2",3,["carre-ramener"]),old("eq2",3,["pas-zero"]),old("eq2",2,["difference-carres"])]},
[["Produit nul : deux ou trois facteurs",["x-facteur","facteur-frac","a-moins-x","deux-facteurs","trois-facteurs","trois-mix","facteur-positif"]],["Se ramener à un produit nul (factoriser d'abord)",["ramener-x","difference-carres","carre-ramener","carre-nul1","carre-nul","simplifier-interdit","pas-zero"]],["Construire une équation, repérer une erreur",["construire1","construire-eq","construire","erreur"]]],
["x(x − 3) = 0, (2x − 1)(x + 4) = 0, carré nul, construire une équation","Facteur toujours positif, ramener à 0, trois facteurs, a² − b², erreur","Trois facteurs, ne pas diviser par x, carré à ramener, construire"]);

own("affzero",{1:[old("affzero",1,["signe+"]),old("affzero",2,["signe-"]),old("affzero",2,["zerofrac"]),old("tabsignes",2,["produit"]),old("tabsignes",2,["produit-negatif"]),old("affzero",3,["fg"])],
2:[old("affzero",2,["large"]),old("tabsignes",2,["factoriser"]),old("tabsignes",3,["quotient"]),old("affzero",3,["develop"]),old("tabsignes",2,["produit-negatif"])],
3:[old("affzero",3,["trottinette"]),old("affzero",3,["fg"]),old("tabsignes",3,["quotient-negatif"]),old("tabsignes",3,["ramener"]),old("affzero",3,["develop"])]},
[["Signe d'une expression du premier degré",["signe+","signe-","zero","zerofrac","large","reservoir","bougie","trottinette"]],["Signe d'un produit factorisé (tableau de signes)",["produit","produit-negatif","factoriser","develop"]],["Signe d'un quotient ; comparer deux fonctions",["quotient","quotient-negatif","ramener","fg"]]],
["Signe de ax + b, racine fractionnaire, signe d'un produit, comparer f et g","Inégalité large, factoriser puis étudier le signe, quotient, développer","Problème concret, comparer f et g, quotient, ramener à 0"]);

own("distrib",{1:[old("distrib",2,["double"]),old("distrib",1,["double1"]),old("distrib",2,["double2"]),old("distrib",3,["deuxdev"]),old("distrib",2,["trinome"])],
2:[old("distrib",2,["double2"]),old("distrib",3,["difference"]),old("distrib",3,["deuxdev"]),old("distrib",2,["erreur"]),old("distrib",3,["degre3"])],
3:[old("distrib",3,["degre3"]),old("distrib",3,["difference"]),old("distrib",3,["deuxdev"]),old("distrib",2,["double2"]),old("distrib",2,["erreur"])]},
[["Simple distributivité, erreur de signe",["trinome","erreur","simple","negatif","lettre","deuxsimples"]],["Double distributivité",["double","double1","double2","deuxlettres"]],["Développer et réduire une somme de produits",["difference","deuxdev","troisdev","dec-deux"]],["Produit de degré 3",["degre3"]]],
["(x + 3)(2x − 5), différence de produits, x(3x − 8)","Double distributivité, différence de produits, erreur, degré 3","Degré 3, différence de deux produits, trois produits, deux lettres"]);
own("idrem",{1:[old("idrem",2,["coef","deuxlettres"]),old("idrem",2,["diff2"]),old("idrem",2,["erreur"]),old("idrem",3,["completer"]),old("idrem",1,["diff"])],
2:[old("idrem",2,["diff2"]),old("idrem",2,["coef","deuxlettres"]),old("idrem",2,["erreur"]),old("idrem",3,["completer"]),old("idrem",3,["mental"])],
3:[old("idrem",3,["racines"]),old("idrem",3,["mental"]),old("idrem",3,["diffcarres"]),old("idrem",3,["completer"])]},
[["(a + b)², (a − b)²",["coef","deuxlettres","completer","plus","moins"]],["(a + b)(a − b)",["diff","diff2","diffcarres"]],["Repérer une erreur",["erreur"]],["Calcul mental, radicaux",["mental","racines"]]],
["(3x − 2)², (2x + 5)(2x − 5), compléter, erreur","Identités avec coefficients, compléter un carré, erreur, calcul mental","(2√2 − 5√3)(2√2 + 5√3), 51², (x + 6)² − (x − 2)², compléter"]);
own("factor",{1:[old("factor",2,["lettre2"]),old("factor",2,["carre2"]),old("factor",2,["diffcarres-inv","diffcarres2"]),old("factor",2,["parenthese"]),old("factor",2,["trinome"])],
2:[old("factor",2,["trinome-pos"]),old("factor",2,["methode"]),old("factor",2,["erreur-mise"]),old("factor",2,["diffcarres2"]),old("factor",2,["parenthese"]),old("factor",3,["maximal"])],
3:[old("factor",3,["maximal-carre"]),old("factor",3,["maximal"]),old("factor",3,["binome-identite"]),old("factor",3,["cube"]),old("factor",3,["trinome-complete","trinome-max"]),old("factor",3,["erreur"])]},
[["Facteur commun",["nombre","lettre","lettre2","erreur-mise","parenthese","maximal1","maximal","cube"]],["Identité a² − b²",["diffcarres","diffcarres2","diffcarres-inv","erreur-id","binome-identite"]],["Carré parfait (a ± b)²",["carre","carre2","maximal-carre"]],["Trinôme : racines, méthode",["trinome","trinome-pos","methode","trinome-complete","trinome-max","erreur"]]],
["10x³ − 15x², 9x² − 6x + 1, 36 − x², facteur entre parenthèses, x² + 5x + 6","Trinôme, méthode, erreur, a² − b², facteur entre parenthèses","Factorisation complète, (x − 5)² − 4, x³ − 4x, trinôme, erreur"]);

own("lectgraph",{1:[old("lectgraph",1,["lire-antecedent"]),old("lectgraph",1,["nb-zeros","zero"]),old("lectgraph",2,["nb-solutions"]),old("lectgraph",2,["decroissance","valeur-max","valeur-min"]),old("lectgraph",3,["signe-graph"])],
2:[old("lectgraph",2,["nb-solutions"]),old("lectgraph",2,["min-intervalle","max-local"]),old("lectgraph",3,["f-egal-g"]),old("lectgraph",3,["signe-graph"]),old("lectgraph",3,["variations"]),old("lectgraph",3,["f-de-f"])],
3:[old("lectgraph",3,["f-sup-g"]),old("lectgraph",3,["f-de-f"]),old("lectgraph",3,["f-egal-g"]),old("lectgraph",3,["variations"]),old("lectgraph",3,["signe-graph"])]},
[["Lire images et antécédents",["ordonnee","lire-antecedent","lire-image","f-de-f"]],["Résoudre graphiquement f(x) = k, f(x) < k, f(x) = g(x)",["nb-zeros","zero","nb-solutions","f-sup-g","f-egal-g"]],["Signe et variations lus sur la courbe",["signe-graph","variations","decroissance","valeur-max","valeur-min","min-intervalle","max-local","symetrie"]]],
["Antécédents, racines, nombre de solutions, extremum, signe lu","Nombre de solutions, extremum sur un intervalle, f(x) = g(x), signe, variations","f(x) ≥ g(x), f(f(x)), f(x) = g(x), variations, signe"]);
own("tabvar",{1:[old("tabvar",1,["minimum","maximum"]),old("tabvar",1,["comparer"]),old("tabvar",1,["decroissante","croissante"]),old("tabvar",2,["nb-solutions"]),old("tabvar",2,["zeros"])],
2:[old("tabvar",2,["nb-solutions"]),old("tabvar",2,["extremum-partiel"]),old("tabvar",2,["zeros"]),old("tabvar",3,["image-intervalle"]),old("tabvar",1,["comparer"])],
3:[old("tabvar",3,["nb-solutions-partiel"]),old("tabvar",3,["canonique"]),old("tabvar",3,["image-intervalle"]),old("tabvar",2,["extremum-partiel"]),old("tabvar",2,["nb-solutions"])]},
[["Lire un tableau de variations (sens, extremums)",["minimum","maximum","decroissante","croissante","extremum-partiel"]],["Comparer des images, encadrer",["comparer","image-intervalle"]],["Nombre de solutions de f(x) = k, signe",["nb-solutions","nb-solutions-partiel","zeros"]],["Tableau d'un trinôme (forme canonique)",["canonique"]]],
["Extremum, comparer deux images, sens de variation, nombre de solutions","Nombre de solutions, extremum sur un intervalle, encadrer f(x), comparer","Solutions sur un intervalle, tableau d'un trinôme, encadrer f(x), extremum"]);

own("droites",{1:[old("affine",1,["pente"]),old("affine",2,["expression-lue"]),old("affine",1,["b-lu"]),old("droites",1,["vecteur-directeur"]),old("droites",1,["cartesienne-reduite"])],
2:[old("affine",2,["pente-fraction"]),old("affine",2,["graphe"]),old("droites",2,["parallele"]),old("affine",2,["expression-lue"]),old("droites",3,["point-sur-droite"])],
3:[old("droites",3,["bougie","taxi"]),old("droites",3,["point-sur-droite"]),old("droites",3,["systeme"]),old("droites",2,["parallele"]),old("affine",2,["pente-fraction"])]},
[["Coefficient directeur à partir de deux points",["pente","pente-fraction"]],["Lire l'équation réduite d'une droite",["expression-lue","b-lu","graphe"]],["Équation cartésienne, vecteur directeur",["vecteur-directeur","cartesienne-reduite","parametre","point-sur-droite"]],["Droites parallèles, point d'intersection",["parallele","systeme","bougie","taxi"]]],
["Coefficient directeur par deux points, équation réduite lue, vecteur directeur, équation cartésienne → réduite","Coefficient directeur fractionnaire, droite tracée, parallèles, équation réduite lue, point sur une droite","Intersection de deux droites (problème), point sur une droite, parallèles"]);

own("stats",{1:[old("stats",1,["ponderee"]),old("stats",2,["valeur-manquante"]),old("stats",2,["mediane-tableau"]),old("stats",2,["mediane-pair","mediane-impair"]),old("stats",3,["decalage-moyenne"])],
2:[old("stats",2,["valeur-manquante"]),old("stats",2,["mediane-tableau"]),old("stats",3,["ecart-type"]),old("stats",3,["transformation"]),old("stats",3,["decalage-moyenne"])],
3:[old("stats",3,["ecart-type"]),old("stats",3,["transformation"]),old("stats",3,["decalage-sigma"]),old("stats",3,["decalage-moyenne"]),old("stats",2,["valeur-manquante"])]},
[["Moyenne (pondérée), valeur manquante",["moyenne","ponderee","ponderee-20","valeur-manquante","note-manquante-20"]],["Médiane, mode",["mode","mode-20","mediane-tableau","mediane-pair","mediane-impair"]],["Écart type",["ecart-type"]],["Effet d'une transformation (décalage, coefficient)",["transformation","decalage-sigma","decalage-moyenne"]]],
["Moyenne pondérée, valeur manquante, médiane d'un tableau, décalage","Valeur manquante, médiane, écart type, transformation affine","Écart type, transformation, décalage de la moyenne et de l'écart type"]);
own("quartiles",{1:[old("quartiles",2,["quartile-Q1","quartile-Q3"]),old("quartiles",2,["lecture-boite"]),old("quartiles",2,["mediane-paire"]),old("quartiles",1,["q1"]),old("quartiles",1,["etendue"])],
2:[old("quartiles",2,["quartile-Q3"]),old("quartiles",2,["lecture-boite"]),old("quartiles",2,["boite"]),old("quartiles",2,["salaires"]),old("quartiles",3,["mediane-effectifs"])],
3:[old("quartiles",3,["valeur-extreme"]),old("quartiles",3,["eiq","eiq-15"]),old("quartiles",3,["mediane-effectifs"]),old("quartiles",3,["mediane-ajout"]),old("quartiles",2,["boite"])]},
[["Médiane d'une série",["mediane-triee","mediane-5","mediane-sens","mediane-trajet","mediane-paire","mediane-temp","mediane-ajout","mediane-effectifs"]],["Quartiles, écart interquartile, étendue",["q1","quartile-Q3","quartile-Q1","salaires","eiq","eiq-15","valeur-extreme","etendue","max","temperature"]],["Lire un diagramme en boîte",["lecture-boite","boite"]]],
["Quartiles, diagramme en boîte, médiane d'un nombre pair de valeurs, étendue","Q3, diagramme en boîte, salaires, médiane d'un tableau d'effectifs","Valeur extrême, écart interquartile, médiane d'un tableau, ajout d'une valeur"]);

own("probcond",{1:[old("probcond",1,["conditionnelle"]),old("probcond",1,["marginale","case-manquante"]),old("probcond",2,["pab-tableau"]),old("probcond",2,["arbre-inter"]),old("probcond",3,["definition"])],
2:[old("probcond",2,["arbre-inter"]),old("probcond",2,["pab-tableau"]),old("probcond",2,["arbre-totale"]),old("probcond",3,["pba-tableau"]),old("probcond",3,["definition"])],
3:[old("probcond",3,["pba-tableau"]),old("probcond",3,["faux-positifs"]),old("probcond",3,["definition"]),old("probcond",2,["arbre-totale"])]},
[["Tableau croisé : probabilités, probabilités conditionnelles",["case-manquante","conditionnelle","marginale","pab-tableau","pba-tableau"]],["Arbre pondéré : intersection, probabilités totales",["arbre-inter","arbre-totale","faux-positifs"]],["Distinguer P(A ∩ B), P_A(B), P_B(A)",["definition"]]],
["Probabilité conditionnelle lue dans un tableau, marginale, P(A ∩ B), arbre","Arbre : intersection et probabilités totales, P_B(A) dans un tableau, définition","P_B(A) dans un tableau, faux positifs, définition, probabilités totales"]);

__reg(Object.keys(L11).filter((k)=>!__L0.has(k)),Object.keys(T11).filter((k)=>!__T0.has(k)));
})();

