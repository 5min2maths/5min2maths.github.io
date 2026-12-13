/* 27.11 (décision de l'enseignant, n° 22 de tools/archive/a_decider_26-11.md) : « Me tester » ciblé par FORME pour tous les
   référentiels, comme pour les objectifs MP (table FORMES de tools/ref_mp.py). Quand une notion sert plusieurs objectifs,
   chaque objectif ne tire que les formes de question (ctx du générateur) qui le concernent ; un objectif absent de la
   table, ou une notion absente de son entrée, garde toutes les formes. Une liste vide retire la notion du test de
   l'objectif (probeq niveau 3 : problèmes du 1er degré, pas du 2e). Lu par Referentiel.plan et par « Me tester »
   (src/referentiel.js, src/app.js : champ f des données du référentiel).
   Données séparées par référentiel (Collège REF_MATU, France REF_FR, CO REF_CO) ; ajoutées aux tables générées
   (src/ref_matu.js, ref_fr.js, ref_co.js), qui ne les contiennent pas : une régénération par tools/ref_*.py ne les efface pas.
   Traité le 27.11 : les objectifs de 1re Collège, de 4e et 3e françaises et du CO (9e–11e) qui partagent une notion à
   formes étiquetées. Le reste (autres années, notions sans ctx) : liste dans tools/archive/a_decider_26-11.md, n° 22. */
const REF_FORMES = {};
/* 07.12 soir (/entretien, découpage par classe) : chaque référentiel dans le morceau de sa classe (build.py) ; même contenu,
   même ordre des clés (MATU, FR, CO). */
// @paquet 12s
/* ---------- Collège de Genève, 1re (REF_MATU) : paquet de ref_matu.js ---------- */
REF_FORMES.MATU = {
    "1.AL.01b": { polyop: ["moins-parenthese", "difference-carres", "carre-moins-produit", "erreur"] },
    "1.AL.01c": { polyop: ["double-distrib", "moins-parenthese"] },
    "1.AL.02a": { polyop: ["difference-carres", "carre-moins-produit", "erreur"], idrem: ["diff2", "deuxlettres", "erreur", "coef", "diffcarres", "racines", "mental"] },
    "1.AL.02b": { idrem: ["completer", "completer-carre", "carre-k"] }, /* 13.12 (/contenu, audit 1re) : + compléter le carré, k du double produit ; factor : riche_1c.js (F) */
    "1.AL.02c": { polyop: ["identite-carre", "identite-diff", "difference-carres", "carre-moins-produit", "erreur", "cube", "identite-x2"] },
    "1.AL.03a": { factor: ["lettre2", "parenthese", "parenthese-max", "nombre", "lettre"], factor2: ["mise-en-evidence", "evidence-puis-diff", "evidence-carre"] }, /* 02.12 : niveaux de 1re mélangés (factor 1 = toutes les techniques) */
    "1.AL.03b": { factor: ["diffcarres", "diffcarres2", "carre", "maximal", "cube", "diffcarres-inv", "carre2", "maximal1", "maximal-carre", "binome-identite", "erreur-id"], factor2: ["diff-carres", "carre-parfait", "diff-carres-bloc", "evidence-puis-diff", "x4", "diff-carres-binomes"] },
    "1.AL.03c": { factor: ["trinome", "trinome-complete", "erreur", "trinome-pos", "trinome-max"] },
    "1.AL.03d": { factor2: ["groupement"] },
    "1.AL.06a": { eq3: ["evidence", "x2-evidence", "produit", "ramener", "x2-ramener", "carre-parfait", "trinome", "facteur-positif", "erreur", "facteur-num", "racines"] },
    "1.AL.06b": { eq3: ["groupements", "carre-parfait", "racines"] },
    "1.AL.07a": { sys2: ["subst", "piscine", "cinema", "abonnement", "droite"] },
    "1.AL.07b": { sys2: ["addition", "combin", "fraction", "ordonner", "erreur", "fracsys", "piscine", "cinema", "abonnement", "droite"] },
    "1.FO.01a": { domaine: ["frac", "frac-lin", "frac-produit", "frac-carre", "frac-tri"] },
    "1.FO.01b": { domaine: ["racine", "racine-neg", "racine-tri-ext", "racine-tri-int", "inv-racine"] },
    "1.FO.01c": { domaine: ["inv-racine", "racine-frac", "racine-frac2"] }, /* 02.12 : racine-frac2 (1re prête pour le test) */
    "1.FO.03a": { fimg: ["image-poly", "lire-image", "erreur", "image-racine"] },
    "1.FO.03b": { fimg: ["preimage-tri", "preimage-aff", "preimage-carre"] },
    "1.FO.03c": { fimg: ["ordonnee-origine", "zeros-calcul", "axes-triangle"] },
    "1.FO.04a": { fimg: ["lire-image", "lire-preimages"] },
    "1.FO.04b": { lectgraph: ["zero", "nb-zeros", "signe-graph"] },
    "1.FO.04c": { lectgraph: ["max-intervalle", "valeur-min", "min-intervalle", "valeur-max", "decroissance", "max-local", "variations"] },
    "1.FO.04d": { lectgraph: ["lire-antecedent", "nb-solutions", "f-sup-g", "f-egal-g", "signe-graph", "symetrie"] },
    "1.FO.05a": { affine: ["graphe", "pente-fraction", "expression-lue"] },
    "1.FO.05b": { affine: ["temperature", "forfaits", "expression-fraction", "parallele"] },
    "1.FO.05c": { affine: ["expression-lue", "graphe", "pente-fraction", "expression-fraction"] },
    "1.FO.06a": { affine: ["expression-lue", "expression-fraction", "graphe", "pente-fraction"] },
    "1.FO.06b": { affine: ["expression", "parallele", "temperature"] },
    "1.FO.07a": { f2: ["zeros-lus", "zeros", "ordonnee"] },
    "1.FO.07b": { f2: ["sommet-dev", "axe-sym", "min", "max", "canonique-lue", "sommet-frac", "zeros-sommet", "a-sommet-point"] },
    "1.FO.08a": { f2expr: ["zeros-a", "zeros-ordonnee"] },
    "1.FO.08b": { f2expr: ["sommet-point", "graph-sommet"] },
    "1.FO.09a": { inter: ["deux-droites-graphe", "deux-droites"] },
    "1.FO.09b": { inter: ["point", "x2-droite", "general", "point-droite", "delta", "tangente-h", "distance", "coef-a", "inter-frac", "milieu-inter"] }, /* 02.12 : formes de 1re */
    "1.FO.09c": { interpar: ["symetriques", "opposees", "coef2", "meme-a", "canon-symetrie", "delta-paraboles", "point-paraboles", "point-sym", "paraboles-frac"] }, /* 02.12 : formes de 1re */
    "1.FO.11c": { interpar: ["hyperbole", "hyperbole-droite", "delta-paraboles"] },
    "1.FO.11a": { racinv: ["sqrt-const", "sqrt-lin", "sqrt-param"] },
    "1.FO.11b": { racinv: ["inv-aff", "inv-aff2", "inv-lin"] }, /* 02.12 : niveaux de 1re (racinv 3 = a/x = bx + c) */
    "1.FO.12b": { optim: ["vertical", "cout", "recette", "benefice", "jet", "rect", "nombres", "verger", "prix", "produit-somme", "rect-mur"] }, /* 02.12 : formes de 1re */
    "1.FO.12d": { modaff: ["taxi", "abonnement", "location", "benefice", "bougie", "reservoir"] },
    "1.GE.01a": { angles: ["deux-etapes", "equation", "plat", "chaine-proprietes", "para-triangle", "para-iso", "paralleles-ou-non", "co-internes", "alternes-externes", "para-zigzag", "trapeze-x"] }, /* 13.12 (/contenu, audit 1re) : 4 → 11 formes */
    "1.GE.01e": { angles: ["justif-propriete", "justif-hypothese", "justif-erreur", "trou-paralleles", "trou-cercle", "trou-thales", "justif-ordre", "justif-plan", "justif-reciproque", "trou-isocele"] }, /* 13.12 : 3 → 10 formes (+ démonstrations à trous, ordre, plan, réciproque) */ /* 10.12 (/contenu, Je sais… 1re) : justifier un calcul d'angle */
    "1.GE.01c": { angles: ["centre", "inscrit", "meme-arc", "isocele", "inscrit-base", "meme-arc-tri", "inscrit-obtus", "quadri-inscrit", "equation-cercle", "chaine-cercle", "e91"] }, /* 02.12 : formes de 1re (niveaux 1 à 3) */
    "1.GE.03a": { simil: ["perimetre", "kdepuisaire", "hom-longueur", "hom-centre", "hom-neg", "hom-kneg", "homothetie", "hom-repere", "semblables-cotes", "semblables-angles", "semblables-emboites"] }, /* 13.12 (/contenu, audit 1re) : 5 → 11 formes */
    "1.GE.03c": { simil: ["maquette", "hom-aire", "aire-perimetre", "erreur", "aire"] },
    "1.GE.04b": { droitesrem: ["circonscrit", "inscrit", "equilateral-R", "orthocentre", "AIB", "bissectrices", "hauteur"] },
    "1.GE.04c": { droitesrem: ["GM", "CG", "mediane", "mediatrice-pythagore", "isocele-G", "circonscrit"] },
    "1.GE.05a": { trigo: ["tan-opp", "cos-adj", "sin-opp", "asin", "atan", "hyp", "erreur"] },
    "1.GE.05c": { trigo: ["asin", "atan"] },
    "1.GE.05e": { trigexact: ["sin30", "cos45", "sin60", "tan30", "aire-equi", "pythagore-trig"] },
    "1.GE.06b": { trigexact: ["pente-45", "pente-30", "pente-60", "angle-pente", "denivele"], trigo: ["panneau-route", "comparer-pentes", "rampe-norme", "deux-pentes", "route"] }, /* 13.12 : + 5 formes (trigo, calculatrice ; route : angle d'une montée) */
    /* 03.12 (/contenu, commentaire de l'auteur sur « Mes compétences » : tester compétence par compétence) : lignes de 1re qui
       partageaient une notion entière avec une autre ligne (sonde tests/_partage.html) */
    "1.AL.01d": { polyop: ["cubique", "trois-facteurs", "cube", "identite-triple", "carre-moins-produit", "moins-parenthese"] },
    "1.AL.03e": { factor2: ["evidence-carre", "evidence-puis-diff", "groupement", "diff-carres-binomes", "x4", "non-unitaire"] },
    "1.FO.12a": { modaff: ["musique", "expr-km", "cartes", "forfait", "piscine", "velos", "location", "expr-seance", "abonnement", "expr-deux-points"] },
    "1.FO.12c": { optim: ["abscisse", "valeur-ext", "valeur-frac", "canon-param", "hauteur-max", "produit-somme"] },
    "1.GE.03f": { geocomb: ["pyth-thales", "e82", "losange-aire", "trapeze-diag", "trapeze", "cerf-volant", "toit", "losange"] },
    "1.GE.06c": { geocomb: ["carton", "cone", "apotheme", "tuyau", "toit", "losange", "cerf-volant", "trapeze", "losange-aire", "trapeze-diag"] }, /* 13.12 : + figures planes où l'on repère les triangles rectangles (diagonales du losange et du cerf-volant, hauteur du trapèze) */
    "1.GE.04d": { droitesrem: ["hauteur-angle", "mediatrice-pythagore", "isocele-G", "AIB", "orthocentre", "bissectrices", "hauteur", "equi-inscrit"] },
    "1.GE.05b": { trigo: ["tan-opp", "cos-adj", "sin-opp", "hyp", "toboggan"] },
    "1.GE.05d": { trigo: ["perimetre-trig", "acos", "asin", "atan", "erreur", "hyp"] },
    "1.GE.06a": { trigo: ["immeuble", "deux-visees", "route", "echelle", "ombre", "toboggan", "elevation", "cerf-volant", "depression", "panneau-route", "rampe-norme"] }, /* 13.12 (/contenu, audit 1re) : + élévation, cerf-volant, dépression ; dénivelé le long de la route, longueur de rampe (hauteur ou distance) */
  /* ---------- Collège de Genève, 2e (REF_MATU) — 03.12 (/contenu, 2e « prête pour le test ») : niveaux = difficulté, techniques
     mélangées à chaque niveau (morceau 13o de src/riche_2c.js) : chaque objectif tire ses formes, à tous les niveaux (REF_LIENS). */
    "2.GE.03b": { droites: ["cartesienne-reduite", "inter-axes", "deux-points", "point-sur-droite", "vecteur-directeur"] },
    "2.GE.03c": { droites: ["pente-perp", "perpendiculaire", "parallele", "parametre", "perp-cart"] },
    "2.GE.03d": { droitesinter: ["deux-points-inter", "inter-reduites", "inter-frac", "parallele-param"] },
    "2.GE.03e": { droitesinter: ["mediane", "mediatrice", "hauteur", "orthocentre", "circ-centre"] },
    "2.GE.04a": { cercle: ["equation-c", "centre-rayon", "param-c"] },
    "2.GE.04b": { cercle: ["centre-rayon", "rayon-dev", "centre-dev", "rayon-tangent"] },
    "2.GE.04c": { cercletan: ["v27-cer-diam", "v27-cer-P", "diam-r2", "centre-axe", "deux-axes"] },
    "2.GE.05a": { cercle: ["inter-axe-x", "inter-droite", "inter-dev"] },
    "2.GE.05b": { cercle: ["position-droite", "point-position"], cercletan: ["v27-cer2-axe", "v27-cer2-deux", "tan-droite-h", "tangent-oblique"] },
    "2.GE.05c": { cercletan: ["tan-pts-horiz", "tan-equation", "pente-tan", "v27-tan-centre", "v27-tan-h"] },
    "2.AL.01a": { polydiv: ["div-x2", "quotient-reste", "div-deg2-reste", "division-deg2", "horner-2x"] },
    "2.AL.01b": { polydiv: ["quotient-xa", "quotient-reste", "horner-2x"] },
    "2.AL.01c": { polydiv: ["reste-xa", "racine-test", "param-k", "reste-puissance", "reste-deux", "divisible-deg2"] },
    "2.AL.01d": { polyfact: ["racine-donnee", "racine-evidente", "racine-frac", "factor-complet"] },
    "2.AL.01e": { polyfact: ["factor-complet", "factor-deg4", "deg4-rationnelles", "racine-frac"] },
    "2.AL.02b": { fracrat: ["diff-carres", "trinome", "evidence", "oppose", "evidence-diff", "deux-trinomes", "carre-parfait"] },
    "2.AL.02c": { fracrat: ["produit-simple", "quotient-frac", "produit", "division"] },
    "2.AL.02d": { fracrat: ["somme-meme-den", "somme-deux", "difference"] },
    "2.AL.03a": { eqrat: ["proportion-simple", "v27-rat-x", "v27-rat-lin", "v27-rat2-x", "produit-croix", "v27-rat3-lin", "x-egal-k-sur-x"] },
    "2.AL.03b": { eqrat: ["meme-den", "v27-rat2-somme", "denominateur-commun", "etrangere", "deg2-simple", "v27-rat3-xx"] },
    "2.FO.06a": { homog: ["zero-homog", "axes", "inter-droite"] },
    "2.FO.06b": { homog: ["av", "ah", "centre", "ah-param", "param-asymptotes"] },
    "2.FO.10a": { expo: ["meme-base-simple", "puissance-negative", "base-fraction", "deux-bases"] },
    "2.FO.10b": { expo: ["lecture-fonction", "comparer", "doublement"] },
    "2.FO.11a": { expo: ["meme-base-simple", "puissance-negative", "meme-base-affine", "base-fraction", "deux-bases", "coef-puissance", "somme-puissances", "changement-variable"] },
    "2.FO.10c": { log: ["calcul", "log-fraction", "log-racine", "log-base-inverse", "v27-log-base", "eq-def"] },
    "2.FO.10d": { log: ["prop-simple", "erreur", "exprimer", "proprietes", "v27-log-puiss"] },
    "2.FO.11b": { log: ["resoudre-10x", "eq-exp-log"], expo: ["erreur"] },
    "2.FO.11c": { log: ["eq-def", "eq-log-simple", "eq-log"] },
    "2.FO.01a": { compo: ["v27-compo-tab", "compo-valeur", "v27-compo-temp", "compo-n3-0", "v27-compo-ff", "compo-frac-valeur"] },
    "2.FO.01b": { compo: ["v27-compo-expr", "compo-n2-0", "homographique-affine", "compo-param", "domaine-simple", "compo-equation", "domaine-racine", "domaine-composee"] },
    "2.FO.02a": { bijection: ["injective-choix", "compter-injectives", "image-intervalle", "image-intervalle-neg"] },
    "2.FO.02b": { bijection: ["v27-bij-gauche", "bij-canonique", "v27-bij2-gauche", "restreindre-neg", "restreindre-frac", "v27-bij-preimage", "v27-bij2-preimage", "preimage-neg"] },
    "2.FO.03a": { recip: ["recip-valeur", "recip-n3-0", "recip-affine-frac", "recip-points", "cube-simple", "racine-valeur", "sommet-restreint", "parabole-restreinte", "racine", "cube"] },
    "2.FO.03b": { recip: ["point-symetrique", "recip-intersection", "recip-points"] },
    "2.FO.03c": { recip: ["verif-recip", "compo-recip", "recip-n2-0"] },
    "2.FO.05a": { absval: ["eq-simple", "eq-lin", "isoler", "impossible", "preimage", "verif", "abs-carre", "abs-somme-eq"] },
    "2.FO.05b": { absval: ["distance-inf", "inequation", "distance-sup", "plus-proche"] },
    "2.GE.02a": { sinlaw: ["sinus-cote", "sinus-angle", "troisieme-angle", "v27-sin-ballon", "ambigu", "bouee", "deux-visees"] },
    "2.GE.02b": { sinlaw: ["cosinus-exact", "cosinus-cote", "bateaux", "sentiers", "parallelogramme", "erreur", "mediane-cos", "angle-exact", "angle-obtus", "cosinus-angle"] },
    "2.GE.02c": { sinlaw: ["resolution", "cosinus-puis-sinus", "ambigu"] },
    "2.FO.07a": { trigcercle: ["deg-rad", "rad-deg", "arc", "rad-tours", "tours", "quadrant"] },
    "2.FO.07b": { trigcercle: ["coord-axe", "coordonnees", "coord-rad", "angle-cos", "angle-sin"] },
    "2.FO.07c": { trigcercle: ["exact-simple", "sin-exact", "cos-exact", "tan-exact"] },
    "2.FO.07d": { trigassoc: ["reference", "assoc-sin180-alpha", "assoc-cos180-alpha", "assoc-sin180+alpha", "assoc-sin-alpha", "assoc-cos-alpha", "assoc-cos360-alpha", "assoc-deux", "assoc-rad", "compl-simple", "complementaire", "combinaison"] },
    "2.FO.07e": { trigassoc: ["pythagore", "tan", "obtus", "quadrant-1", "quadrant-4", "expression"] },
    "2.FO.12b": { trigeq2: ["modele-max-bassin", "modele-min-serre", "modele-max-serre", "modele-min-bassin", "periode-min", "periode-h", "sinusoide-d", "sinusoide-a", "roue-max", "roue-min", "valeur-modele", "port-hauteur", "port-heure", "port-equation"] },
    /* 03.12 : lignes de 2e qui partageaient une notion entière (sonde tests/_partage.html) ; liste vide = la notion ne compte pas pour la ligne */
    "2.FO.04a": { polyfact: ["evidence-zeros", "bicarree-simple", "racine-donnee", "produit-nul", "bicarree-neg", "racine-evidente", "bicarree", "racine-frac", "deg4-rationnelles", "tricarree"] },
    "2.AL.04a": { ineq: ["deux-membres", "parentheses", "fractions", "erreur", "double-negatif", "offres", "aucune-tous"] },
    "2.AL.04b": { ineqpoly: ["evidence-2", "zero-double", "mise-en-evidence", "trinome-positif", "comparer"] },
    "2.AL.04c": { ineq: [], ineqpoly: ["facteur-negatif", "produit-3", "diff-carres", "demi-entier", "produit-4", "racine-evidente", "bicarree"] },
    "2.AL.04d": { ineq: [] },
    "2.FO.04b": { ineq: [], ineqpoly: ["produit-3", "facteur-negatif", "zero-double", "produit-4", "racine-evidente", "bicarree", "diff-carres"] },
    "2.FO.04d": { polyexpr: ["v27-poly-parab", "v27-poly2-val", "v27-poly-pt", "a-par-f0", "zeros-point-valeur", "double-f0", "v27-poly2-pt", "trois-zeros-point", "deux-conditions", "deg4-conditions", "zero-double-point"] },
    "2.FO.12c": { polyexpr: ["comportement", "signe-intervalle", "modele-domaine", "modele-volume"] },
    "2.FO.08a": { trigeq: ["isoler-sin", "isoler-cos", "sin-pos", "valeurs-cles", "cos-pos", "tan", "2cos+1", "2sin+1", "sin-neg", "cos-neg", "isoler2-cos", "isoler2-sin"] },
    "2.FO.08b": { trigeq: ["sin-x-plus", "sin=cos", "cos-intervalle", "sin-kx", "sin-egal-sin", "carre"] },
    "2.FO.08c": { trigeq2: ["double-cos", "double-sin", "triple-sin", "cos-bx-0"] },
    "2.FO.09c": { trigeq2: ["sinusoide-d", "sinusoide-a", "periode-h"] },
    "2.GE.02d": { triaire: ["parallelogramme", "calculatrice", "aire-isocele", "cote-depuis-aire", "exact", "angle-depuis-aire", "losange", "equilateral", "hauteur", "hexagone", "aire-trois-cotes"] },
    "2.GE.02e": { triaire: ["terrain", "randonneurs"], sinlaw: ["bateaux", "sentiers", "bouee", "deux-visees", "v27-sin-ballon"] },
};
// @paquet frx
/* ---------- France, 4e et 3e (REF_FR) : paquet de ref_fr.js ---------- */
REF_FORMES.FR = {
    "4e.NC.01": { puiss: ["dix", "erreur", "decomp"] },
    "4e.NC.06": { puiss: ["prod", "pp", "quot", "signe", "astuce", "erreur", "decomp"] },
    "4e.NC.07": { puiss: ["cmp10", "p10dec", "dix"] },
    "4e.NC.02": { sci: ["versdec", "petit", "cheveu", "grand", "virus", "bacterie", "dist", "coeur", "renorm", "comparer", "renorm-petit", "somme"] },
    "4e.NC.03": { sci: ["mg", "km6", "um", "nm"] },
    "4e.NC.04": { carres: ["carre", "chaises", "encadrer", "racine", "aire", "potager"] },
    "4e.NC.05": { carres: ["racine", "decimal", "carre-3chiffres", "somme-carres", "racine-somme", "aire", "potager"] },
    "4e.NC.09": { racenc: ["encadre-bas", "encadre-haut", "proche", "compte-n", "plus-grand-n", "entre-racines", "comparer", "ranger"] },
    "4e.NC.15": { racenc: ["calculatrice", "dixieme", "proche", "racine-aire"] },
    "4e.NC.10": { ordgr: ["ordgr-sciences"] },
    "4e.NC.17": { ordgr: ["verifier", "fois-decimal", "quotient", "difference", "partage"] },
    "4e.NC.12": { fracops: ["diff-negative", "produit", "quotient", "parenthese", "div-entier", "priorite", "carre", "fraction-etagee"] },
    "4e.NC.14": { fracops: ["reservoir", "pb-frac4"] },
    "4e.DP.04": { proba: ["tombola", "complement", "contraire4"] },
    "3e.NC.02": { autodnb: ["fractions", "fractions-puissances", "puissances", "proba", "evolution", "evolutions"] },
    "3e.NC.10": { autodnb: ["identite"], factor: ["diffcarres", "diffcarres2", "maximal", "diffcarres-inv", "maximal1", "binome-identite"] },
    "3e.PF.01": { linfn: ["image", "antecedent", "coef", "contexte-tgv", "contexte-cable", "contexte-fromage", "point", "somme-images"] },
    "3e.PF.12": { linfn: ["image", "antecedent", "coef", "contexte-tgv", "contexte-cable", "contexte-fromage", "point", "somme-images"] },
    "3e.PF.02": { linfn: ["pourcentage-soldes", "pourcentage-facture", "pourcentage-population", "composition"] },
    "3e.PF.09": { linfn: ["point", "intersection", "coef"], affine: ["image-lue", "b-lu", "expression-lue", "graphe", "pente-fraction", "expression-fraction"] },
    "3e.PF.10": { affine: ["b-lu", "graphe", "pente-fraction", "expression-lue", "expression-fraction", "parallele"] },
    "3e.PF.05": { fimg: ["lire-image", "lire-preimages", "ordonnee-origine"] },
    "3e.PF.06": { fimg: ["image-poly", "lire-image", "erreur", "ordonnee-origine", "parametre"] },
    "3e.PF.07": { fimg: ["lire-preimages"] },
    "3e.PF.08": { fimg: ["preimage-aff", "preimage-carre", "antecedent-eq", "antecedents-produit"] },
    "3e.GM.04": { gquot: ["sable", "neige", "sapin", "pierre", "plomb-bijou", "classe", "chambre", "musique", "cuve", "aquarium", "piscine", "arrosoir", "fontaine", "bouteille", "douche", "cuisine", "jardin"] },
    "3e.GM.05": { ucomp: ["erreur", "unite-resultat"] },
    "3e.EG.01": { simil: ["aire", "perimetre", "hom-aire", "maquette", "aire-perimetre", "homothetie", "hom-longueur", "hom-OA", "erreur", "kdepuisaire"] },
    "3e.EG.02": { simil: ["carte", "cote", "rapport", "perimetre", "maquette"] },
    "3e.EG.05": { simil: ["cote", "hom-k", "hom-kneg", "homothetie"] },
    "3e.EG.07": { simil: ["hom-k", "hom-OA", "hom-longueur", "hom-kneg", "hom-aire", "homothetie"] },
};
// @paquet -
/* ---------- Cycle d'orientation, 9e–11e (REF_CO) ----------
   30.11 (refonte : référentiel cycle) : les formes du CO sont générées avec le référentiel (REF_CO.f, tools/ref_co.py). */
REF_FORMES.CO = {};
(function () {
  const D = { MATU: typeof REF_MATU !== "undefined" ? REF_MATU : null, FR: typeof REF_FR !== "undefined" ? REF_FR : null, CO: typeof REF_CO !== "undefined" ? REF_CO : null };
  for (const k in REF_FORMES) {
    const R = D[k];
    if (!R) continue;
    R.f = R.f || {};
    for (const code in REF_FORMES[k]) R.f[code] = Object.assign({}, R.f[code] || {}, REF_FORMES[k][code]);
  }
  /* 03.12 (/contenu, 2e Collège) : rattachements à TOUS les niveaux (« polydiv@2 » → « polydiv ») pour les objectifs de 2e filtrés
     par forme ci-dessus : les niveaux de 2e règlent la difficulté, la technique se retrouve à plusieurs niveaux. */
  const LIENS = { MATU: { "2.GE.03b": ["droites"], "2.GE.03c": ["droites"], "2.GE.04b": ["cercle"], "2.GE.05a": ["cercle"], "2.GE.05b": ["cercle", "cercletan"], "2.AL.01b": ["polydiv"], "2.AL.01c": ["polydiv"],
    "2.AL.01d": ["polyfact"], "2.AL.01e": ["polyfact"], "2.AL.02b": ["fracrat"], "2.AL.02c": ["fracrat"], "2.AL.02d": ["fracrat"], "2.AL.03a": ["eqrat"], "2.AL.03b": ["eqrat"], "2.FO.06b": ["homog"],
    "2.FO.11a": ["expo"], "2.FO.10c": ["log"], "2.FO.10d": ["log"], "2.FO.11b": ["log", "expo"], "2.GE.02e": ["triaire", "sinlaw"],
    "2.FO.03a": ["recip"], "2.FO.03b": ["recip"], "2.FO.03c": ["recip"],
    "2.GE.02a": ["sinlaw"], "2.GE.02b": ["sinlaw"], "2.GE.02c": ["sinlaw"], "2.FO.07a": ["trigcercle"], "2.FO.07b": ["trigcercle"], "2.FO.07c": ["trigcercle"] } };
  /* 03.12 : les formes des lignes de 3e (et 4e) sont dans src/ch3c_geo.js et src/ch4c_ana.js (paquets de 3e–4e : pas de poids pour les autres classes). */
  for (const k in LIENS) { const R = D[k]; if (!R || !R.q) continue; for (const code in LIENS[k]) R.q[code] = LIENS[k][code]; }
  /* 30.11 : les rattachements propres au CO (polygones réguliers, preuve en algèbre) sont dans tools/ref_co.py. */
})();
