#!/usr/bin/env python3
"""Compétences du Cycle d'orientation (9e–11e) embarquées dans l'app : src/ref_co.js (30.11, refonte).

Décision de l'enseignant (29.11 au soir) : pour le CO, « Mes compétences » suit le RÉFÉRENTIEL CYCLE (chapitres de
l'année, dans l'ordre du cours, comme en classe) et non plus le PER brut (champs abstraits, pas les chapitres des
élèves). Les prescriptions cantonales DGEO font foi : écarts relevés dans tools/referentiel_cycle_ecarts.md.
Ancien générateur (PER brut, 25.11) : tools/archive/ref_co_per_25-11.py.

Source : ~/Dropbox/2026-2027/<établissement>/Groupe Maths/Banque commune/Referentiel/referentiel_cycle.csv (245 compétences,
code ; degré ; chapitre ; axe ; champ PER ; compétence ; CT / LC / LS ; source ; remarque).

Choix :
- PAS DE SECTION dans l'app (décision du 29.11 soir) : toutes les compétences de l'année, sans mention CT / LC / LS ;
  les mentions de section dans les intitulés sont retirées (INTITULES). Liste par section pour l'enseignant :
  tools/referentiel_cycle_ecarts.md.
- Groupes = grands thèmes (30.11, enseignant : le plan de cheminement n'est pas commun au canton) : Nombres et
  opérations, Grandeurs et mesures, Fonctions et algèbre, Espace ; une compétence = une seule année ; années précédentes repliées.
- Intitulé pour l'élève : « Savoir calculer… » → « Calculer… » ; champ du PER (« MSN 32 ») affiché en petit.
- Rattachement (LIENS, écrit à la main le 30.11 en lisant les niveaux de question de src/competences.js) : « id » =
  tous les niveaux de question de la notion, « id@13 » = niveaux 1 et 3 ; FORMES restreint une notion à certaines
  formes (ctx) pour « Me tester » (vol : pavé / prisme / cylindre, volcone : pyramide / cône / boule…). Constructions,
  représentations, développements, expériences : aucun rattachement (« travaillée en classe »).

Usage : python3 tools/ref_co.py   (relancer après un changement du CSV ou de LIENS)
"""
import csv, json, re, sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import referentiels as R  # noqa: E402

ROOT = R.ROOT
OUT = ROOT / "src" / "ref_co.js"
CSV = next(iter(sorted((Path.home() / "Dropbox/2026-2027").glob("*/Groupe Maths/Banque commune/Referentiel/referentiel_cycle.csv"))), None)  # 30.11 : dossier de l'établissement trouvé par glob (pas de nom dans le dépôt public)

# Compétence → notions de l'app.
LIENS = {
    # ---------------- 9e ----------------
    "9NO1.01": ["decread@1", "numer"], "9NO1.02": ["decread@3"], "9NO1.03": ["decread@12"], "9NO1.05": ["deccomp"],
    "9NO1.06": ["decarr@2"], "9NO1.07": ["decarr@13"],
    "9NO2.02": ["ordgr"], "9NO2.03": ["decadd"], "9NO2.04": ["dec10"], "9NO2.05": ["decmul"], "9NO2.06": ["decdiv"],
    "9NO2.07": ["decprob"],
    "9NO3.01": ["pow9"], "9NO3.02": ["prio"], "9NO3.03": ["tradexpr"],
    "9GM1.01": ["ulong"], "9GM1.02": ["ulong@12"], "9GM1.03": ["uaire"], "9GM1.04": ["uvol"], "9GM1.05": ["utemps"],
    "9GM1.06": ["ulong@3"],
    "9ES1.05": ["angtype"], "9ES2.02": ["quadri"], "9ES3.06": ["angtri@12"],
    "9NO4.01": ["multdiv"], "9NO4.02": ["divcrit"], "9NO4.03": ["premiers"], "9NO4.04": ["arith@12"], "9NO4.05": ["arith@3"],
    "9GM2.01": ["perim"], "9GM2.02": ["aire1"], "9GM2.03": ["aire2"], "9GM2.04": ["aire3"],
    "9NO5.01": ["relrep@23"], "9NO5.02": ["relrep@1"], "9NO5.03": ["reladd@12"], "9NO5.04": ["reladd@3"],
    "9ES4.01": ["solides"], "9GM3.01": ["volpave"],
    "9NO6.01": ["fracrep"], "9NO6.02": ["fracrep"], "9NO6.03": ["fracsimp"], "9NO6.04": ["fracconv@1"], "9NO6.05": ["fracper@12"],
    "9NO6.06": ["fracper@3"], "9NO6.07": ["fractout@12"], "9NO6.08": ["fracadd@12"], "9NO6.09": ["fractout@3"],
    "9FA1.01": ["proptab"], "9FA1.02": ["prop"], "9FA1.03": ["change"], "9FA1.04": ["agrand"],
    "9FA2.02": ["valnum"], "9FA2.03": ["litelab"],
    "9ES5.01": ["symetries", "isom"], "9DO1.01": ["fctlec"], "9DO1.02": [],  # 30.11 (commentaire de l'auteur, diagr-1-e4b : « pas vu de diagrammes ») : diagr = moyennes, sans diagramme
    # ---------------- 10e ----------------
    # 01.12 b (10e ch. 1 « prêt pour le test », niveaux de 10e dans src/riche_10.js) : notions entières, formes par compétence (FORMES) ; 10NO1.07 rattachée
    "10NO1.01": ["decadd", "decmul", "decdiv", "ordgr"], "10NO1.02": ["prio"], "10NO1.03": ["reladd"],
    "10NO1.04": ["reladd"], "10NO1.05": ["rel"], "10NO1.06": ["rel", "prio"], "10NO1.07": ["rel", "reladd"],
    # 01.12 c (10e ch. 2 « prêt pour le test », niveaux de 10e = difficulté, src/riche_10.js) : notions entières, formes par compétence (FORMES)
    "10GM1.01": ["disque"], "10GM1.02": ["disque"], "10GM1.03": ["disque"], "10GM1.04": ["disque"],
    "10GM1.05": ["aire3"], "10GM1.06": ["grandmanq", "disque"],
    # 01.12 c (10e ch. 3 à 6 « prêts pour le test ») : notions entières, formes par compétence (FORMES)
    "10NO2.01": ["premiers"], "10NO2.02": ["arith"], "10NO2.03": ["fracrep"], "10NO2.04": ["fracsimp"],
    "10NO2.05": ["fracconv"], "10NO2.06": ["fracadd"], "10NO2.07": ["fracadd"], "10NO2.08": ["fracmul"],
    "10NO2.09": ["fracops"], "10NO2.10": ["fracper", "fracconv"], "10NO2.11": ["pct"], "10NO2.12": ["pct", "fractout", "fracops"],
    "10ES1.01": ["solides"],
    "10GM2.01": ["vol"], "10GM2.02": ["airelat"], "10GM2.03": ["voldecomp"], "10GM2.04": ["vol"],
    "10GM2.05": ["airelat"], "10GM2.06": ["uvol"], "10GM2.07": ["voldecomp"],
    "10GM3.01": ["utemps"], "10GM3.02": ["utemps"], "10GM3.03": ["vitesse"],
    "10NO3.01": ["carres"], "10NO3.02": ["rac", "carres"], "10NO3.03": ["racenc"], "10NO3.04": ["racenc"],
    "10NO3.05": ["sci"], "10NO3.06": ["sci"], "10NO3.07": ["puiss"], "10NO3.08": ["scicalc"],
    # 01.12 d (10e ch. 7 à 9 « prêts pour le test », niveaux de 10e = difficulté, src/riche_10.js) : notions entières, formes par
    # compétence (FORMES) ; 10FA1.05 (interpréter une expression) et 10GM4.01 (identifier l'hypoténuse) rattachées
    "10FA1.01": ["litconv"], "10FA1.02": ["valnum"], "10FA1.05": ["litconv", "tradexpr"], "10FA1.06": ["litconv"], "10FA1.03": ["litelab"], "10FA1.04": ["litelab"], "10FA1.07": ["reduire"],
    "10FA1.08": ["monomes"], "10FA1.09": ["distrib"],
    "10GM4.01": ["pyth"], "10GM4.02": ["pyth"], "10GM4.03": ["pyth"], "10GM4.04": ["pythfig", "pyth"], "10GM4.05": ["pythfig"],
    "10FA2.01": ["eqverif"], "10FA2.02": ["eq1"], "10FA2.03": ["eq1"], "10FA2.04": ["eqfrac", "eq1"], "10FA2.05": ["probeq"],
    "10FA3.01": ["echelle"], "10FA3.02": ["pctvar@1"], "10FA3.03": ["pctvar@23"], "10FA3.04": ["pente"], "10FA3.05": ["prop"],
    "10FA4.01": ["repere"], "10FA4.02": ["tabval@12"], "10FA4.03": ["affine@1"], "10FA4.05": ["fctlec"],
    "10ES2.01": ["polyreg", "angtri@3"], "10ES3.01": ["rotation@3"], "10ES3.02": ["rotation@12"], "10ES3.03": ["agrand"],
    "10DO1.01": ["diagr@13"], "10DO1.03": ["diagr@2"],
    # ---------------- 11e ----------------
    "11NO1.01": ["rel"], "11NO1.02": ["fracadd"], "11NO1.03": ["fracmul"], "11NO1.04": ["fracops"],
    "11NO1.05": ["fracadd@1", "fracmul@1"], "11NO1.06": ["fracconv"], "11NO1.07": ["sci"], "11NO1.08": ["puiss"],
    "11NO1.09": ["scicalc"], "11NO1.10": ["racprop"],
    "11GM1.01": ["pyth"], "11GM1.02": ["pyth", "pythfig"], "11GM1.03": ["pythrec"], "11GM1.04": ["pythrec"],
    "11ES1.01": ["volcone"], "11ES1.05": ["repere3d"],
    # 01.12 b (« prêt pour le test », ch. 3 3D) : développement du cylindre, perspective du cylindre, patron de la pyramide (formes de 11e, FORMES)
    "11ES1.02": ["vol"], "11ES1.03": ["vol"], "11ES1.04": ["airepyr"],
    "11GM2.01": ["vol"], "11GM2.02": ["volcone"], "11GM2.03": ["airepyr"], "11GM2.04": ["volcone"], "11GM2.05": ["volcone", "volcomp"],
    "11GM2.06": ["volcomp"], "11GM2.07": ["volmanq"],
    "11FA1.01": ["ucomp"], "11FA1.02": ["vitesse"], "11FA1.03": ["gquot"], "11FA1.04": ["gquot"], "11FA1.05": ["gquot@3", "vitesse@3"],  # 01.12 : niveaux de 11e (PR11), formes par compétence (FORMES)
    "11FA2.01": ["litecr"], "11FA2.04": ["litinterp"], "11FA2.05": ["litequiv"],  # 09.12 (/contenu) : notions de 11e (src/ch11_litt.js, fin)
    "11FA2.02": ["valnum"], "11FA2.03": ["litelab"], "11FA2.06": ["reduire"], "11FA2.07": ["reduire"],
    "11FA2.08": ["parenth"], "11FA2.09": ["distrib"], "11FA2.10": ["distrib"], "11FA2.11": ["idrem"],
    "11FA2.12": ["factor"], "11FA2.13": ["factor"], "11FA2.14": ["demoalg"],
    "11FA3.01": ["eq1"], "11FA3.02": ["eqfrac", "eq1"], "11FA3.03": ["probeq", "eq1@3"], "11FA3.04": ["formule"],
    "11FA3.05": ["eq2"], "11FA3.06": ["eq2fact"], "11FA3.07": ["eq2disc"], "11FA3.08": ["probeq2"],
    # 30.11 (« prêt pour le test », ch. 7 Angles) : les niveaux d'angles règlent la difficulté ; chaque compétence prend ses formes (FORMES)
    "11ES2.01": ["angles"], "11ES2.02": ["angles"], "11ES2.03": ["angles"],
    # 30.11 soir (décision de l'enseignant) : 11ES2.04 (tangente) sans question en 11e (« travaillée en classe »)
    "11ES2.05": ["cercthales"], "11ES2.06": ["angles"],
    # 30.11 (« prêt pour le test », ch. 8 Thalès) : notions entières, formes par compétence (FORMES)
    "11GM3.01": ["thales", "simil"], "11GM3.02": ["thales"], "11GM3.03": ["thales"], "11GM3.04": ["thalesrec"],
    "11GM3.05": ["thalesrec"], "11GM3.06": ["thales"],
    # 30.11 (« prêt pour le test », ch. 9 Systèmes) : 11FA4.01 rattachée (vérifier un couple) ; formes par compétence (FORMES)
    "11FA4.01": ["sys2"], "11FA4.02": ["sys2"], "11FA4.03": ["sys2"], "11FA4.04": ["sysprob"],
    # 30.11 (« prêt pour le test », ch. 10 Fonctions) : notions entières, formes de 11e par compétence (FORMES) ; 11FA5.04 et 05 rattachées
    "11FA5.01": ["repere"], "11FA5.02": ["tabval", "repere"], "11FA5.03": ["affine"], "11FA5.04": ["tabval", "fctlec"],
    "11FA5.05": ["tabval", "repere"], "11FA5.06": ["affine", "tabval"], "11FA5.07": ["affine"], "11FA5.08": ["fctlec", "affine"],
    # 30.11 (« prêt pour le test », ch. 11 Transformations) : 11ES3.03 et 11ES3.04 rattachées ; formes de 11e par compétence (FORMES)
    "11ES3.01": ["simil"], "11ES3.02": ["simil"], "11ES3.03": ["simil"], "11ES3.04": ["simil"],
    # 30.11 (« prêt pour le test », ch. 12 Probabilités) : 11DO1.02 (expérience aléatoire, fréquences) rattachée ; formes de 11e par compétence (FORMES)
    "11DO1.01": ["denombr"], "11DO1.02": ["proba"], "11DO1.03": ["proba"], "11DO1.04": ["proba"],
}

# Formes (ctx) retenues pour une notion dans une compétence : src/ref_formes.js (bloc CO), recopié depuis ici.
PAVE_PRISME = ["pave", "aquarium", "trapeze", "bac", "prisme"]
CYL = ["tuyau", "airecyl", "cylindre", "canette", "verre", "conserve"]
FORMES = {
    # 03.12 (/contenu, Mes compétences : lignes qui partageaient une notion entière, sonde tests/_partage.html)
    "11NO1.02": { "fracadd": ["jardin", "budget", "negatif", "trois", "erreur", "pied", "ppcm", "manquant", "parmoins", "grand-ppcm", "grand-ppcm3", "rel3"] },
    "11NO1.03": { "fracmul": ["erreur", "recette", "bouteilles", "signes", "parentier", "ruban", "division", "puiss-frac", "etagee", "priofrac", "heritage", "parendiv", "etagee-prio"] },
    "11GM2.03": { "airepyr": ["tot", "apo", "lat", "toit", "tente", "lath", "aire-apotheme", "arete", "aire-volume", "louvre", "ardoises", "boite"] },
    "11FA1.02": { "vitesse": ["voiture", "car", "estim-car", "escargot", "quelle-formule", "aviron", "estim-camion", "train", "velo", "chenille", "glacier", "estim-tgv", "estim-voiture", "bus", "bateau", "orage", "400m", "lumiere-mars", "erreur", "montagne", "circuit", "flojo", "1500m", "bolt"] },
    # 01.12 d : 10e ch. 7 à 9 (formes de 10e, src/riche_10.js)
    "10FA1.01": {"litconv": ["parenthese-carre", "moins-carre", "ecriture-courte", "carre-coef"]},
    "10FA1.05": {"litconv": ["interp", "interp-sit", "interp-prog", "interp-lettre", "interp-struct"], "tradexpr": ["choisir-expr"]},  # 07.12 nuit : 3 formes de 10e ajoutées (riche_10.js)
    "10FA1.06": {"litconv": ["equiv-developpe", "equiv-reduire", "contre-exemple", "equiv-deuxsimples", "compte-equiv"]},
    "10FA1.03": {"litelab": ["phrase", "carre", "phrase-somme", "phrase-red", "entiers", "prix", "solde", "ages-futur", "age", "taxi", "pairs", "magie"]},
    "10FA1.04": {"litelab": ["perim", "aire", "decoupe", "pave", "terrasse", "terrasse-perim", "terrasse-val"]},
    "10GM4.01": {"pyth": ["hyp-nom", "egalite", "erreur"]},
    "10GM4.02": {"pyth": ["hyp", "hyp-exact", "echelle-fenetre", "rando", "tyrolienne", "rampe", "toboggan"]},
    "10GM4.03": {"pyth": ["cath", "cath-exact", "cerfvolant", "mat", "echelle", "rampe-sol"]},
    "10GM4.04": {"pyth": ["parc", "terrain", "perimetre", "hauteur-angle-droit", "jogging"],
                 "pythfig": ["portail", "rect", "ecran", "rect-exact", "carre", "losange-carreau", "losange-vitrail", "losange-panneau", "trapeze-rect", "isocele", "isocele-aire", "equi", "poutre", "hexagone", "chalet"]},
    "10GM4.05": {"pythfig": ["pave", "cube", "armoire", "boite-diag", "pave-exact", "louvre", "pyrhaut"]},
    "10FA2.02": {"eq1": ["simple", "negatif", "equiv-etape"]},
    "10FA2.03": {"eq1": ["deuxcotes", "fraction", "decimaux", "erreur", "impossible", "indeterminee", "parametre"]},
    "10FA2.04": {"eq1": ["paren-droite", "parentheses", "moins-paren", "carres-simples", "paren3", "decparen", "dec-deuxparen", "carres-deux"]},
    # 01.12 c : 10e ch. 2 à 6 (formes de 10e, src/riche_10.js)
    "10ES1.01": {"solides": ["pyr-faces", "pyr-aretes", "pyr-sommets", "pyr-inverse-faces", "pyr-inverse-aretes", "prisme-pyr"]},
    "10GM2.02": {"airelat": ["prisme-tri", "crayon", "peinture", "prisme-tot", "pave-tot"]},
    "10GM2.05": {"airelat": ["cyl-lat", "cyl-lat-d", "etiquette", "cyl-lat-pi3", "pot", "cyl-tot", "cyl-tot-d"]},
    "10GM2.03": {"voldecomp": ["accoles", "escalier", "piscine-l", "maison", "coin", "trou", "cyl-creux"]},
    "10GM2.07": {"voldecomp": ["citerne", "bassin", "aquarium-frac", "vidange"]},
    "10GM3.01": {"utemps": ["car", "rando", "jeu", "film", "course", "musique", "video", "marathon-s", "film-s", "concert-s", "hms", "conv", "batterie", "gps", "appli", "erreur", "conv-s", "trajet", "natation", "concert", "geneve-dec", "serie-dec", "rando-dec"]},
    "10GM3.02": {"utemps": ["match", "train", "cuisine", "train-h", "car-h", "avion-h"]},
    "10NO3.01": {"carres": ["carre", "cube", "carre-3chiffres", "cube-dec", "encadrer"]},
    "10NO3.02": {"carres": ["racine", "decimal", "decimal-petit", "potager", "chaises", "aire", "somme-carres", "racine-somme", "cube-glace", "cube-de", "cube-boite"]},
    "10NO3.03": {"racenc": ["proche", "encadre-bas", "encadre-haut", "dixieme", "compte-n", "n-max-ent", "plus-grand-n"]},
    "10NO3.04": {"racenc": ["comparer", "ranger", "ranger-eval", "entre-racines"]},
    "10NO3.05": {"sci": ["grand", "dist", "coeur", "lune", "pop", "renorm", "km6", "dist-km", "km2", "km3", "versdec", "comparer", "somme"]},
    "10NO3.06": {"sci": ["petit", "cheveu", "virus", "bacterie", "renorm-petit", "mg", "um", "nm", "mm2", "cm2", "cm3", "dm3", "egales"]},
    "10NO2.05": {"fracconv": ["f2d", "d2f", "p2d", "p2f", "f2p", "test", "sport", "billes", "compare"]},
    "10NO2.06": {"fracadd": ["ppcm", "trois", "trois-pos", "negatif", "rel3", "entier-moins", "eval-diff", "parmoins", "manquant", "complete", "ts-dec", "erreur"]},
    "10NO2.07": {"fracadd": ["meme", "multiple", "entier", "fete", "reservoir", "trajet"]},
    "10NO2.08": {"fracmul": ["produit", "entierx", "signes", "division", "parentier", "eval-div", "erreur"]},
    "10NO2.09": {"fracops": ["diff-negative", "produit", "quotient", "parenthese", "priorite", "eval-prio", "ts-prio", "div-entier", "carre", "fraction-etagee", "ts-dec"]},
    "10NO2.10": {"fracconv": ["per1", "per2", "permixte"]},
    "10NO2.11": {"pct": ["lait", "calc", "college", "part-pct", "pct-de-pct"]},
    "10NO2.12": {"pct": ["baisse", "reduction", "erreur", "hausse-depart", "club-depart", "baisse-depart"], "fracops": ["reservoir", "reservoir-eval", "boulangerie"]},
    "10GM1.01": {"disque": ["c-rayon", "c-diam", "roue", "pi3-perim", "roue-dist"]},
    "10GM1.02": {"disque": ["a-rayon", "a-diam", "a-perim", "erreur"]},
    "10GM1.03": {"disque": ["arc", "arc-pi3", "perim-secteur"]},
    "10GM1.04": {"disque": ["secteur", "secteur-angle", "sect-pi3"]},
    "10GM1.06": {"disque": ["rayon", "rayon-aire"]},
    # 01.12 b : 10e ch. 1 (formes de 10e, src/riche_10.js)
    "10NO1.02": {"prio": ["div", "pm", "2prod", "paren", "crochet", "barre", "crochet3", "frac", "carre", "puiss", "carre-pos", "quotient-carre", "puiss-dec", "taxi", "achat", "piscine", "erreur"]},
    "10NO1.03": {"reladd": ["signes-contraires", "meme-signe", "somme-dec"]},
    "10NO1.04": {"reladd": ["moins-negatif", "erreur", "simplifiee", "regrouper", "opposes"]},
    "10NO1.05": {"rel": ["produit", "division", "gauche-droite", "prod-signes"]},
    "10NO1.06": {"rel": ["priorite", "crochets", "fraction-rel", "valeur-x", "eval-prio", "puiss-sans-par", "puiss-par", "puiss-comp"], "prio": ["rel", "rel-puiss"]},
    "10NO1.07": {"rel": ["temperature", "plongeur", "denivele", "ecart-temp", "moyenne"], "reladd": ["compte", "ascenseur", "ecart-altitude", "ecart-temperature", "temperature", "plongeur", "solde"]},
    "9ES3.06": {"angtri": ["quadrilatere", "isocele", "triangle", "sommet", "parallelogramme", "exterieur", "proportion", "trois-egaux", "trapeze", "ecarts"]},
    "10ES2.01": {"angtri": ["polygone", "nb-cotes"]},
    "10GM2.01": {"vol": PAVE_PRISME + ["prisme-rect", "pave-dim"]}, "10GM2.04": {"vol": ["cylindre", "canette", "verre", "conserve", "tuyau", "cyl-pi3", "cyl-litres", "cyl-h"]},  # 01.12 c : formes de 10e
    # 01.12 b (ch. 3 3D de 11e, D311) : formes de 11e par compétence
    "11GM2.01": {"vol": ["canette", "verre", "conserve", "cyl-diam", "cyl-dec", "tuyau", "airecyl"]},
    "11ES1.02": {"vol": ["patron-cyl", "patron-cyl-inv", "patron-cyl-mc", "patron-feuille"]}, "11ES1.03": {"vol": ["persp-cyl", "persp-segments", "persp-diametre", "persp-echelle", "persp-vf", "persp-reel", "persp-reservoir", "persp-compare", "persp-aire"]}, "11ES1.04": {"airepyr": ["patron-apo", "patron-aire", "arete", "patron-pyr-faces", "patron-arete", "patron-hauteur"]},
    "11ES1.01": {"volcone": ["sphere-boule", "revol-diametre", "revolution", "section-forme", "generatrice", "section-rayon", "rayon-depuis-g", "coupe-axiale", "section-distance"]},
    "11GM2.02": {"volcone": ["pyr", "pyrrect", "pyrcube", "pyr-apotheme"]},
    "11GM2.04": {"volcone": ["cone", "conegen", "cornet", "erreur", "cone-approx"]},
    "11GM2.05": {"volcone": ["boule", "demiboule", "sphere", "boule-diam", "sphere-aire-vol", "sphere-aire-vol2", "boule-formule", "billes-fonte", "dome-peinture"], "volcomp": ["boite-balles", "vase-bille"]},
    "11GM3.01": {"simil": ["cote", "rapport", "erreur", "kdepuisaire", "aire", "maquette", "aire-perimetre", "semblables-oui-non"], "thales": ["semblables", "semblables-aire"]},
    # 30.11 : 8. Thalès de 11e (formes = étiquettes ctx de src/ch11_thales.js)
    "11GM3.02": {"thales": ["egalite", "papillon", "papillon-dec", "papillon-somme", "cfg-triangles", "cfg-cote", "cfg-para", "cfg-rapport", "cfg-texte", "cfg-trapeze", "cfg-perimetre"]},
    "11GM3.03": {"thales": ["DE", "AE", "DB", "decimal", "erreur", "trapeze", "equation", "papillon", "papillon-dec", "papillon-somme"]},
    "11GM3.04": {"thalesrec": ["AC", "AB", "decimaux", "EC", "prouver-calculer", "papillon", "papillon-BC", "para-oui-non"]},
    "11GM3.05": {"thalesrec": ["contraposee", "compter", "compter-decimaux", "toit", "etagere", "para-oui-non", "para-somme", "papillon-oui-non"]},
    "11GM3.06": {"thales": ["arbre", "immeuble", "mat", "homme-ombre", "riviere", "etang", "puits", "ombre-fig", "rampe-fig", "etang-fig", "visee-piquet", "chambre-noire"]},
    # 30.11 : 11. Transformations de 11e (formes = étiquettes ctx du bloc « 11. Transformations de 11e » de src/riche_11c.js et SIM11)
    "11ES3.01": {"simil": ["rapport-dist", "rapport-fig", "rapport-classe", "rapport-grille", "rapport-para", "projection-projecteur", "projection-ombre", "projection-stenope", "centre-grille", "centre-calc"]},
    "11ES3.02": {"simil": ["image-origine", "image-centre", "image-antecedent", "distance-AA", "image-triangle", "longueur-image", "proprietes", "aire-retour"]},
    "11ES3.03": {"simil": ["semblables-oui-non", "simi-rapport", "composee", "cote", "rapport", "aire", "kdepuisaire", "erreur", "maquette", "aire-perimetre"]},
    "11ES3.04": {"simil": ["simi-image", "composee-plus", "image-triangle", "image-centre"]},
    # 30.11 : 12. Probabilités de 11e (formes = étiquettes ctx du bloc « 12. Probabilités de 11e » de src/riche_11c.js et de src/ch11_proba.js)
    "11DO1.01": {"denombr": ["menu", "tenue", "pizza", "cadenas", "code", "sequences", "questionnaire", "menu-contrainte", "podium", "election", "livres", "file", "relais", "code-diff", "jetons-liste", "nombres-sans-remise", "des-compte", "seq-k", "nombres-remise", "des-ou", "poignees", "diagonales", "tournoi", "tournoi-ar", "complement"]},
    "11DO1.02": {"proba": ["frequence", "frequence-attendue", "estimer-composition", "freq-pct", "freq-proche", "freq-cumul", "de-truque", "capture", "roue-angle"]},
    "11DO1.03": {"proba": ["vocabulaire", "vrai-faux", "somme-un", "tombola", "ampoules", "defauts", "erreur", "incompatibles", "ni-ni", "contraire-evt"]},
    "11DO1.04": {"proba": ["urne", "de-pair", "de-mult3", "de-premier", "de-sup4", "mot", "cartes", "urne-ajout", "tableau-et", "tableau-ou", "venn", "venn-seul", "tableau-pct", "somme", "produit", "pieces", "remise", "sans-remise-2e", "sans-remise-rr", "sans-remise-rv", "meme-couleur", "au-moins-de2", "au-moins-pieces3", "au-moins-de3", "nombres-proba", "strategie"]},
    # 30.11 : 7. Angles de 11e (formes = étiquettes ctx de src/ch11_ang.js ; 11ES2.06 = chaînes de propriétés et justifications)
    "11ES2.01": {"angles": ["oppose", "adjacent", "plat-trois", "plat", "tri-exterieur"]},
    "11ES2.02": {"angles": ["correspondants", "alternes", "co-internes", "alternes-externes", "deux-etapes", "equation", "chaine-proprietes", "para-triangle", "para-iso"]},
    "11ES2.03": {"angles": ["centre", "inscrit", "meme-arc", "iso-rayons", "isocele", "inscrit-base", "inscrit-obtus", "meme-arc-tri", "quadri-inscrit", "chaine-cercle", "chaine-diametre", "equation-cercle"]},
    "11ES2.05": {"cercthales": ["thales-sommet", "angle", "decoupe", "cote", "circonscrit", "aire", "milieu", "rectangle-oc", "angle-chaine", "sur-cercle"]},  # 30.11 soir : sans tangente
    "11ES2.06": {"angles": ["propriete", "paralleles-ou-non", "chaine-cercle", "chaine-diametre", "para-iso", "tri-exterieur", "meme-arc-tri", "chaine-proprietes", "justif-vf", "justif-relation"]},
    # 30.11 : 9. Systèmes de 11e (formes = étiquettes ctx de src/ch1c_sys.js)
    "11FA4.01": {"sys2": ["verif", "special", "verif-param", "lecture-graphe", "verif-oui-non", "couple-complet", "verif-frac", "verif-param2", "verif-contexte"]},  # 11.12 soir : couverture « Je sais… »  # 30.11 soir : + lecture graphique (niveau 1)
    "11FA4.02": {"sys2": ["subst", "subst-x", "subst-isoler", "cinema", "piscine", "droite"]},
    "11FA4.03": {"sys2": ["addition", "combin", "fraction", "ordonner", "erreur", "fracsys", "abonnement"]},
    # 01.12 : 1. Nombres et opérations de 11e (formes = étiquettes ctx de NO11, src/riche_11c.js) ; les autres compétences du chapitre prennent toute la notion
    "11NO1.05": {"fracadd": ["ppcm", "trois", "jardin", "budget", "pied"], "fracmul": ["division", "parentier", "recette", "bouteilles", "ruban"]},
    # 01.12 : 2. Pythagore de 11e (formes = ctx de PY11, src/riche_11c.js)
    "11GM1.03": {"pythrec": ["somme", "decimaux", "racines", "trouverx", "cadre", "menuisier", "repere", "repere-rect", "repere-rect2", "quel-theoreme"]},
    "11GM1.04": {"pythrec": ["ecart", "compter", "repere-rect", "repere-rect2", "quel-theoreme"]},
    # 01.12 : 4. Proportionnalité de 11e (formes = ctx de PR11, src/riche_11c.js)
    "11FA1.03": {"gquot": ["verre", "argent", "plomb", "cuivre", "sable", "neige", "sapin", "pierre", "bois-t", "essence", "huile", "miel", "lait", "cuivre-obj", "fer-obj", "plomb-obj", "or-obj", "alu-obj", "argent-obj", "classe", "chambre", "musique", "plomb-bijou", "verre-bijou", "or-bijou", "cuivre-bijou", "estim-air", "huile-ml", "poutre", "erreur"]},
    "11FA1.04": {"gquot": ["douche", "cuisine", "jardin", "arrosoir", "fontaine", "bouteille", "cuve", "aquarium", "piscine", "seau-debit"]},
    "11FA1.05": {"gquot": ["poutre", "seau-debit", "bois-t", "cuve", "aquarium", "piscine"], "vitesse": ["circuit", "lumiere-mars", "voiture-ar", "moto-ar", "velo-ar", "train-2t", "car-2t"]},
    "11NO1.07": {"sci": ["renorm", "comparer", "km6", "dist-km", "km2", "km3", "somme"]},
    "10FA4.05": {"fctlec": ["reco-tableau", "reco-situation", "reco-graphe", "coef-graphe"]},
    # 30.11 : 10. Fonctions de 11e (formes = étiquettes ctx du bloc « 10. Fonctions de 11e » de src/riche_11c.js)
    "11FA5.01": {"repere": ["sur-courbe", "ordonnee-point", "point-tableau", "sommet-lu", "abscisse-point", "intrus-tableau", "coupe-axes", "param-point", "sommet-tableau", "inter-calc", "inter-lu"]},
    "11FA5.02": {"tabval": ["image-frac", "image-quad", "antecedent", "image-frac2", "antecedent-frac", "image-quad-frac"], "repere": ["point-tableau", "intrus-tableau", "sommet-tableau"]},
    "11FA5.03": {"affine": ["coef-expr", "type-fonction", "trace-pente", "pente-lue"]},
    "11FA5.04": {"tabval": ["image-puiss", "expr-tableau", "point-courbe-puiss", "image-puiss-frac", "antecedent-puiss", "coef-puiss", "puiss-rapport"], "fctlec": ["type-graphe", "type-tableau"]},
    "11FA5.05": {"tabval": ["image-quad", "image-quad-frac", "image-racine", "autre-antecedent", "racine-dec", "point-parabole", "para-min-tableau"], "repere": ["sommet-tableau", "sommet-lu", "intrus-tableau"]},
    "11FA5.06": {"affine": ["interpreter", "situation-tableau", "situation-2pts", "coef-expr", "pente-sens", "interp-choix", "vidange"], "tabval": ["situation-coef", "pourcent"]},
    "11FA5.07": {"affine": ["pente-lue", "expr-graphe", "expr-graphe-frac", "f0-donne", "deux-points", "deux-points-frac", "ordonnee-lue", "expr-choix", "expr-graphe-pb"]},
    # 07.12 (/contenu, vision par compétence, phase 1 Suisse) : liens « à préciser » de 11e (notion partagée par deux lignes,
    # séparées seulement par le niveau, alors que les niveaux de 11e règlent la difficulté) : chaque ligne prend ses formes.
    "11GM1.01": {"pyth": ["erreur", "hyp-exact", "cath-exact", "cath-radicaux", "hyp-radicaux", "hyp", "cath", "cath-fig", "carrecercle"]},
    "11GM1.02": {"pyth": ["parc", "terrain", "repere", "rampe", "toboggan", "perimetre", "isorect", "repere-inv", "carrecercle"]},
    "11FA2.06": {"reduire": ["decimaux", "fractions", "fractions-binomes"]},
    "11FA2.07": {"reduire": ["x2", "xy", "desordre", "erreur", "a2b"]},
    "11FA2.09": {"distrib": ["trinome", "deuxsimples", "erreur", "dec-deux", "troisdev", "deuxlettres", "deuxdev", "negatif", "v27-dist-moins", "v27-dist-aire", "aire-kx"]},
    "11FA2.10": {"distrib": ["double", "double2", "difference", "degre3", "aire-cadre", "prog-dist"]},
    "11FA2.12": {"factor": ["lettre", "nombre", "lettre2", "erreur-mise", "parenthese"]},
    "11FA2.13": {"factor": ["carre", "erreur-id", "diffcarres", "maximal1", "carre2", "methode", "trinome-pos", "diffcarres-inv", "trinome", "diffcarres2", "trinome-complete", "maximal", "erreur", "maximal-carre", "trinome-max", "cube", "binome-identite"]},
    "11FA3.01": {"eq1": ["fraction", "deuxcotes", "erreur", "negatif", "decimaux", "cas-aucune", "cas-zero"]},
    "11FA3.02": {"eq1": ["paren1", "carres1", "carres-simples", "indeterminee", "erreur-paren", "parentheses", "impossible", "decparen", "carres-elimines", "cas-tous", "moins-paren", "cas-identite", "paren3", "dec-deuxparen", "carres-deux", "identites"]},
    "11FA3.03": {"eq1": ["carre-mots"]},
    "11FA5.08": {"fctlec": ["image-lue", "antecedents-lus", "nb-antecedents", "inter-lue", "eq-k-lue", "eq-graph-verif", "situation-lecture", "tarifs", "volumes-egaux"], "affine": ["tarifs-egal"]},
}

# 01.12 e (/contenu, 10e ch. 10 à 14 « prêts pour le test ») : rattachements et formes de 10e propres au paquet 10s (10e seule).
# Écrits dans src/riche_10.js (bloc /*@@REF10@@*/ … /*@@FIN REF10@@*/, appliqué à REF_CO au chargement du paquet 10s) et non
# dans src/ref_co.js (paquet « cos », chargé aussi en 9e, au plafond de poids) ; la 11e garde LIENS / FORMES ci-dessus pour ses
# rappels des compétences de 10e. Notions entières, formes par compétence ; 10FA4.04 (ax²), 10ES2.02 (construire un polygone
# inscrit), 10DO1.02 (interpréter un diagramme) et 10DO1.04 (diagramme en barres) rattachées.
LIENS10 = {
    "10FA3.01": ["echelle"], "10FA3.02": ["pctvar"], "10FA3.03": ["pctvar"], "10FA3.04": ["pente"], "10FA3.05": ["prop"],
    "10FA4.01": ["repere"], "10FA4.02": ["tabval"], "10FA4.03": ["affine"], "10FA4.04": ["tabval"], "10FA4.05": ["fctlec"],
    "10ES2.01": ["polyreg", "angtri@3"], "10ES2.02": ["polyreg"], "10ES3.01": ["rotation"], "10ES3.02": ["rotation"], "10ES3.03": ["agrand"],
    "10DO1.01": ["diagr"], "10DO1.02": ["diagr"], "10DO1.03": ["diagr"], "10DO1.04": ["diagr"],
    "10NO1.03": ["reladd"], "10NO1.04": ["reladd"], "10NO1.05": ["rel"],
}
FORMES10 = {
    # 10–11.12 (/contenu formes) : formes nouvelles des « Je sais… » de 10e (critère 2 du must, ≥ 9 formes par ligne)
    "10NO1.03": {"reladd": ["signes-contraires", "meme-signe", "somme-dec", "droite", "add-signe", "add-manquant", "add-vf", "pyramide", "depart"]},
    "10NO1.04": {"reladd": ["moins-negatif", "erreur", "simplifiee", "regrouper", "opposes", "moins-positif", "ecriture-qcm", "sub-manquant", "parentheses-moins"]},
    "10NO1.05": {"rel": ["produit", "division", "gauche-droite", "prod-signes", "signe-produit", "regle-signes", "div-manquant", "variation", "partage-dette", "nb-negatifs"]},
    "10FA3.02": {"pctvar": ["hausse", "baisse", "coefficient", "quotidien", "tva-tva", "taux", "affaire"]},
    "10FA3.03": {"pctvar": ["avant-hausse", "avant-baisse", "tva-ht", "depart2", "erreur", "successives", "retour"]},
    "10FA4.02": {"tabval": ["affine", "carre", "second-degre", "produit", "location", "tableau", "antecedent", "lire-image", "lire-antecedent", "tableau-lu", "deux-antecedents", "prolonger", "antecedent-hors"]},
    "10FA4.03": {"affine": ["type", "tracer", "graphe", "pente-fraction", "expression-lue", "expression-fraction", "image", "b-lu", "image-lue", "deux-points"]},
    "10FA4.04": {"tabval": ["ax2", "ax2-neg", "ax2-ante", "carre"]},
    "10ES2.02": {"polyreg": ["construire", "centre", "centre-nom"]},
    "10ES3.01": {"rotation": ["rot90", "rot180", "v27-rot-demi", "v27-rot-horaire", "rot90-centre"]},
    "10ES3.02": {"rotation": ["minutes", "aiguille", "petite", "grande-roue", "polygone", "etoile", "eolienne", "identifier", "erreur-sens", "aiguille-inverse", "centre-demi-tour", "polygone-sommets"]},
    "10DO1.01": {"diagr": ["moyenne", "v27-moy-somme", "v27-moy-lecture", "v27-moy-vélo", "v27-moy-saut", "notes", "moyenne-diagramme", "moyenne-a-atteindre", "barres-lire"]},
    "10DO1.02": {"diagr": ["barres-lire", "circulaire-lire", "moyenne-diagramme"]},
    "10DO1.03": {"diagr": ["angle", "secteur-effectif", "pct-angle", "circulaire-reste"]},
    "10DO1.04": {"diagr": ["barres-hauteur", "barres-lire", "barres-echelle"]},
    "10ES2.01": {"angtri": ["polygone", "nb-cotes"], "polyreg": ["centre", "centre-nom", "roue", "interieur", "somme", "deduction", "n-interieur", "n-centre", "n-somme", "pavage", "possible", "aire-apotheme"]},
    "10FA4.05": {"fctlec": ["reco-tableau", "reco-situation", "reco-graphe", "coef-graphe", "vrai-prop", "tab-prop"]},
}
# 10–11.12 nuit (/contenu formes) : formes nouvelles des « Je sais… » de 10e (critère 2 du must, ≥ 9 formes par ligne) ;
# listes complètes (formes de FORMES reprises + nouvelles, src/riche_10.js), paquet 10s seulement : src/ref_co.js inchangé.
LIENS10.update({
    "10GM1.01": ["disque", "aire3"],
    "10GM1.02": ["disque", "aire3"],
    "10GM1.03": ["disque", "aire3"],
    "10GM1.04": ["disque", "aire3"],
    "10NO2.07": ["fracadd"],
    "10NO2.08": ["fracmul"],
    "10NO2.11": ["pct"],
    "10ES1.01": ["solides"],
    "10GM2.01": ["vol"],
    "10GM2.02": ["airelat"],
    "10GM2.04": ["vol"],
    "10GM2.05": ["airelat"],
    "10GM2.03": ["voldecomp"],
    "10GM2.07": ["voldecomp"],
    "10GM3.02": ["utemps"],
    "10NO3.01": ["carres"],
    "10NO3.03": ["racenc"],
    "10NO3.04": ["racenc"],
    "10FA1.01": ["litconv"],
    "10FA1.04": ["litelab"],
    "10FA1.05": ["litconv", "tradexpr"],
    "10FA1.06": ["litconv"],
    "10GM4.01": ["pyth"],
    "10GM4.02": ["pyth", "pythfig"],
    "10GM4.03": ["pyth", "pythfig"],
    "10GM4.05": ["pythfig"],
    "10FA2.02": ["eq1"],
    "10FA2.03": ["eq1"],
})
FORMES10.update({
    "10GM1.01": {"disque": ["c-rayon", "c-diam", "roue", "pi3-perim", "roue-dist", "formule-perim", "c-inverse", "tours", "demi-disque-perim", "rayon"], "aire3": ["fenetre-perim", "stade-perim"]},
    "10GM1.02": {"disque": ["a-rayon", "a-diam", "a-perim", "erreur", "formule-aire", "a-double", "couronne", "demi-disque", "rayon-aire", "coins", "a-en-pi", "a-prix"], "aire3": ["carre-demidisques", "stade-aire", "demi-disque-fenetre"]},
    "10GM1.03": {"disque": ["arc", "arc-pi3", "perim-secteur", "formule-arc", "arc-quart", "arc-fraction", "arc-horloge", "arc-angle", "arc-rayon", "arc-piste", "demi-cercle"], "aire3": ["perim-quart"]},
    "10GM1.04": {"disque": ["secteur", "secteur-angle", "sect-pi3", "formule-secteur", "sect-quart", "sect-part", "parts", "arroseur", "sect-rayon", "sect-reste"], "aire3": ["quart-pi3", "quart-disque"]},
    "10NO2.07": {"fracadd": ["meme", "multiple", "entier", "fete", "reservoir", "trajet", "jardin", "budget", "pied", "heures", "somme-qcm"]},
    "10NO2.08": {"fracmul": ["produit", "entierx", "signes", "division", "parentier", "eval-div", "erreur", "cantine", "sentier", "ruban", "recette"]},
    "10NO2.11": {"pct": ["lait", "calc", "college", "part-pct", "pct-de-pct", "reduction", "complement-pct", "pct-fraction", "pct-comparer", "pct-reste"]},
    "10ES1.01": {"solides": ["pyr-faces", "pyr-aretes", "pyr-sommets", "pyr-inverse-faces", "pyr-inverse-aretes", "prisme-pyr", "nom-solide", "patron-cylindre", "solide-vf", "pyr-base"]},
    "10GM2.01": {"vol": ["pave", "aquarium", "trapeze", "bac", "prisme", "prisme-rect", "pave-dim", "formule-vol", "base-h", "prisme-h", "tente", "cubes-unite"]},
    "10GM2.02": {"airelat": ["prisme-tri", "crayon", "peinture", "prisme-tot", "pave-tot", "lat-formule", "lat-cube", "lat-h", "murs", "emballage"]},
    "10GM2.04": {"vol": ["cylindre", "canette", "verre", "conserve", "tuyau", "cyl-pi3", "cyl-litres", "cyl-h", "cyl-r", "cyl-base-h"]},
    "10GM2.05": {"airelat": ["cyl-lat", "cyl-lat-d", "etiquette", "cyl-lat-pi3", "pot", "cyl-tot", "cyl-tot-d", "formule-cyl", "cyl-lat-h", "rouleau"]},
    "10GM2.03": {"voldecomp": ["accoles", "escalier", "piscine-l", "maison", "coin", "trou", "cyl-creux", "cubes", "boite-aux-lettres", "perce"]},
    "10GM2.07": {"voldecomp": ["citerne", "bassin", "aquarium-frac", "vidange", "cuve-frac", "robinet", "hauteur-eau", "verres-cyl", "pluie", "rangement"]},
    "10GM3.02": {"utemps": ["match", "train", "cuisine", "train-h", "car-h", "avion-h", "duree-entre", "nuit", "playlist", "cuisson-fin", "retard"]},
    "10NO3.01": {"carres": ["carre", "cube", "carre-3chiffres", "cube-dec", "encadrer", "chaises", "potager", "aire", "cube-de", "cube-boite", "terrasse-bordure"]},
    "10NO3.03": {"racenc": ["proche", "encadre-bas", "encadre-haut", "dixieme", "compte-n", "n-max-ent", "plus-grand-n", "cote-carre", "rac-estimer"]},
    "10NO3.04": {"racenc": ["comparer", "ranger", "ranger-eval", "entre-racines", "rac-entier", "rac-vs-entier", "rac-somme", "rac-decimal", "ranger-mixte"]},
    "10FA1.01": {"litconv": ["parenthese-carre", "moins-carre", "ecriture-courte", "carre-coef", "sens", "plus-court", "court-signes", "conv-verif", "ecr-somme", "ordre-ecriture", "conv-pieges"]},
    "10FA1.04": {"litelab": ["perim", "aire", "decoupe", "pave", "terrasse", "terrasse-perim", "terrasse-val", "perim-expr", "aire-l"]},
    "10FA1.05": {"litconv": ["interp", "interp-sit", "interp-prog", "interp-lettre", "interp-struct", "interp-figure", "interp-prix", "interp-formule", "interp-inverse", "interp-mots", "interp-groupe", "interp-erreur", "interp-compare"], "tradexpr": ["choisir-expr"]},
    "10FA1.06": {"litconv": ["equiv-developpe", "equiv-reduire", "contre-exemple", "equiv-deuxsimples", "compte-equiv", "equiv-vf", "intrus", "test-valeur", "equiv-aire", "contre-ex-qcm"]},
    "10GM4.01": {"pyth": ["hyp-nom", "egalite", "erreur", "quand", "hyp-propriete", "angle-droit", "hyp-longueurs", "aires-carres", "aires-cathete", "hyp-unites", "hyp-angles", "hyp-egalite-fausse"]},
    "10GM4.02": {"pyth": ["hyp", "hyp-exact", "echelle-fenetre", "rando", "tyrolienne", "rampe", "toboggan"], "pythfig": ["portail", "ecran", "rect", "rect-exact", "carre"]},
    "10GM4.03": {"pyth": ["cath", "cath-exact", "cerfvolant", "mat", "echelle", "rampe-sol", "quelle-operation", "ecran-h", "echelle-glisse"], "pythfig": ["isocele", "equi"]},
    "10GM4.05": {"pythfig": ["pave", "cube", "armoire", "boite-diag", "pave-exact", "louvre", "pyrhaut", "diag-face", "cyl-baton", "tige"]},
    "10FA2.02": {"eq1": ["simple", "negatif", "equiv-etape", "qcm-solution", "pense-nombre", "coef-decimal", "coef-fraction", "balance", "perimetre"]},
    "10FA2.03": {"eq1": ["deuxcotes", "fraction", "decimaux", "erreur", "impossible", "indeterminee", "parametre", "balance-2", "tarifs"]},
    "10FA3.02": {"pctvar": ["hausse", "baisse", "coefficient", "quotidien", "tva-tva", "taux", "affaire", "coef-qcm", "offres"]},
    "10FA3.03": {"pctvar": ["avant-hausse", "avant-baisse", "tva-ht", "depart2", "erreur", "successives", "retour", "methode-qcm", "taux"]},
    "10FA4.04": {"tabval": ["ax2", "ax2-neg", "ax2-ante", "carre", "forme-graphe", "point-graphe", "sens-parabole", "trouver-a", "chute"]},
    "10FA4.05": {"fctlec": ["reco-tableau", "reco-situation", "reco-graphe", "coef-graphe", "vrai-prop", "tab-prop", "reco-critere", "reco-points", "coef-point"]},
    "10ES2.02": {"polyreg": ["construire", "centre", "centre-nom", "rapporteur", "hexagone-compas", "carre-inscrit", "hexagone-perimetre", "hexagone-diametre", "carre-diagonale", "triangle-un-sur-deux"]},
    "10ES3.01": {"rotation": ["rot90", "rot180", "v27-rot-demi", "v27-rot-horaire", "rot-proprietes", "rot-mesures", "rot-180-sym", "rot-tours", "rot-sens", "demi-tour-centre", "carre-sommets"]},
    "10DO1.01": {"diagr": ["moyenne", "v27-moy-somme", "v27-moy-lecture", "v27-moy-vélo", "v27-moy-saut", "notes", "moyenne-diagramme", "moyenne-a-atteindre", "barres-lire", "horaire", "tableau-double", "horaire-attente"]},
    "10DO1.02": {"diagr": ["barres-lire", "circulaire-lire", "moyenne-diagramme", "diag-seuil", "circ-fois", "circ-total", "diag-vf", "diag-hausse", "diag-trompeur", "barres-fraction"]},
    "10DO1.03": {"diagr": ["angle", "secteur-effectif", "pct-angle", "circulaire-reste", "angle-fraction", "somme-angles", "semi-circulaire", "angle-tableau", "quand-circulaire", "degre-par-eleve", "angles-verif"]},
    "10DO1.04": {"diagr": ["barres-hauteur", "barres-lire", "barres-echelle", "choix-barres", "barres-effectif", "classes", "graduation", "barres-erreur", "regles-barres"]},
})
RICHE10 = ROOT / "src" / "riche_10.js"

# 01.12 f (/contenu, 9e « prête pour le test », chapitres 1 à 12) : rattachements et formes de 9e propres au paquet 9s (9e seule).
# Écrits dans src/riche_9.js (bloc /*@@REF9@@*/ … /*@@FIN REF9@@*/, appliqué à REF_CO au chargement du paquet 9s) et non dans
# src/ref_co.js (paquet « cos », chargé aussi en 10e et 11e ; 9e au plafond de poids). Notions entières, formes par compétence ;
# rattachées en plus : 9NO1.04 (droite graduée), 9NO2.01 (vocabulaire des opérations), 9NO2.08 (calculatrice), 9ES1.04
# (bissectrice), 9ES3.01 (triangles particuliers), 9FA2.01 (conventions d'écriture). 9NO1.01 sans numer (numération : 10e).
LIENS9 = {
    "9NO1.01": ["decread", "numer"], "9NO1.02": ["decread"], "9NO1.03": ["decread"], "9NO1.04": ["deccomp"], "9NO1.05": ["deccomp"],
    "9NO1.06": ["decarr"], "9NO1.07": ["decarr"],
    "9NO2.01": ["tradexpr"], "9NO2.02": ["ordgr"], "9NO2.03": ["decadd"], "9NO2.04": ["dec10"], "9NO2.05": ["decmul"],
    "9NO2.06": ["decdiv"], "9NO2.07": ["decprob"], "9NO2.08": ["prio"],
    "9NO3.01": ["pow9"], "9NO3.02": ["prio"], "9NO3.03": ["tradexpr"],
    "9GM1.01": ["ulong"], "9GM1.02": ["ulong"], "9GM1.03": ["uaire"], "9GM1.04": ["uvol"], "9GM1.05": ["utemps"],
    "9GM1.06": ["ulong", "uvol", "utemps"],
    "9ES1.04": ["angtype"], "9ES1.05": ["angtype"], "9ES2.02": ["quadri"], "9ES3.01": ["angtri"], "9ES3.06": ["angtri"],
    "9NO4.01": ["multdiv"], "9NO4.02": ["divcrit"], "9NO4.03": ["premiers"], "9NO4.04": ["arith"], "9NO4.05": ["arith"],
    "9GM2.01": ["perim"], "9GM2.02": ["aire1"], "9GM2.03": ["aire2"], "9GM2.04": ["aire3"],
    "9NO5.01": ["relrep"], "9NO5.02": ["relrep"], "9NO5.03": ["reladd"], "9NO5.04": ["reladd"],
    "9ES4.01": ["solides"], "9GM3.01": ["volpave"],
    "9NO6.01": ["fracrep"], "9NO6.02": ["fracrep"], "9NO6.03": ["fracsimp"], "9NO6.04": ["fracconv"], "9NO6.05": ["fracper"], "9NO6.06": ["fracper"],
    "9NO6.07": ["fractout"], "9NO6.08": ["fracadd"], "9NO6.09": ["fractout", "fracadd"],
    "9FA1.01": ["proptab", "prop"], "9FA1.02": ["prop", "proptab"], "9FA1.03": ["change"], "9FA1.04": ["agrand"],
    "9FA2.01": ["litelab"], "9FA2.02": ["valnum"], "9FA2.03": ["litelab"],
    "9ES5.01": ["symetries", "isom"], "9DO1.01": ["diagr", "fctlec"],
}
FORMES9 = {
    # 17.12 nuit (/contenu N3 9e) : vrais N3 neufs (chapitres à la demande de src/riche_9.js) ajoutés aux lignes qui ont une liste de formes.
    # 10–11.12 nuit (/contenu formes, critère 2 du must) : formes nouvelles de riche_9.js ajoutées aux lignes les moins fournies ;
    # rattachées en plus (formes existantes qui posent la compétence) : 9NO1.05 entre, suivant ; 9NO2.01 somme-produit, prod-somme-diff,
    # diff-prod-quot, moitie-produit ; 9GM1.04 bouteilles ; 9FA2.03 suite-expression.
    # 03.12 (/contenu, Mes compétences : lignes qui partageaient une notion entière)
    "9GM1.04": { "uvol": ["cap", "vol-cap", "vol", "somme-cap", "intrus", "bouteilles", "egal-qcm", "verres", "aquarium", "doses", "vidange", "citerne"] },
    "9GM1.05": { "utemps": ["cuisine", "jeu", "conv", "train", "batterie", "match", "car", "rando", "video", "course", "gps", "appli", "film", "musique", "natation", "train-h", "marathon-s", "conv-s", "erreur", "car-h", "avion-h", "trajet", "concert", "film-s", "concert-s", "hms", "geneve-dec", "rando-dec", "serie-dec", "tournoi", "depart-differe"] },
    "9NO1.01": {"decread": ["rang", "virgule", "devinette", "cartes"]},  # 16.12 : devinette, cartes (N3 de 9e)
    "9NO1.02": {"decread": ["frac-dec", "dec-frac", "nb-parts", "fd-den", "fd-qcm", "fd-intrus", "fd-ampl", "fd-compare", "fd-mesure", "fd-somme", "manque"]},
    "9NO1.03": {"decread": ["decomp-mots", "decomp-frac", "decomp-dizaines", "decomp-produits", "ajout", "milliemes"]},
    "9NO1.04": {"deccomp": ["droite", "milieu", "graduation-pas", "droite-lettre", "droite-placer", "droite-ecart", "droite-frac", "droite-reperes", "droite-cm"]},
    "9NO1.05": {"deccomp": ["deux", "plusgrand", "somme-compare", "ranger", "ecritures", "entre", "suivant", "egaux", "chiffre-manquant", "classement", "concours"]},
    "9NO1.06": {"decarr": ["encadrer", "encadrer-dizaine", "defaut-exces", "plusgrand-arr", "pluspetit-arr", "arr-max-total"]},
    "9NO1.07": {"decarr": ["arr-dixieme", "arr-unite", "arr-centieme", "retenue", "arr-piege", "dizaine-centaine", "dizaine-centaine-1", "prix-arr", "double-arr"]},
    "9NO2.01": {"tradexpr": ["vocabulaire", "double-somme", "triple-diff", "quotient-somme", "somme-produit", "prod-somme-diff", "diff-prod-quot", "moitie-produit", "livret"]},
    "9NO2.08": {"prio": ["calculatrice", "barre", "gauche-droite", "touches", "calc-carre", "calc-paren", "calc-quotient", "calc-estimer", "calc-puiss"]},
    "9NO3.02": {"prio": ["div", "pm", "2prod", "gauche-droite", "longue", "paren", "crochet", "barre", "crochet3", "carre-pos", "quotient-carre", "puiss-dec", "puiss-epreuve", "achat", "piscine", "taxi", "erreur", "prio-cible", "sortie-classe", "cinema", "partage-gateau", "rendu-monnaie", "camp-car"]},
    "9NO3.03": {"tradexpr": ["somme-produit", "triple-diff", "double-somme", "quotient-somme", "prod-somme-diff", "diff-prod-quot", "moitie-produit", "litteral", "carre-diff", "diff-carre", "moitie-carre", "carre-somme2", "carre-somme", "somme-carres", "choisir-expr", "programme-inverse", "phrase-inverse", "phrase-quotient", "deux-phrases"]},
    "9GM1.01": {"ulong": ["conv-long", "calc-m", "intrus", "piste", "comparer", "mixte", "pas", "bobine"]},
    "9GM1.02": {"ulong": ["conv-masse", "colis", "camion", "comparer", "mixte", "monte-charge"]},
    "9GM1.06": {"ulong": ["piste", "colis", "camion", "pas", "monte-charge", "bobine"], "uvol": ["bouteilles", "somme-cap", "citerne"], "utemps": ["trajet-s", "match", "train", "cuisine", "train-h", "car-h", "avion-h", "tournoi", "depart-differe"]},
    "9ES1.04": {"angtype": ["bissectrice", "mediatrice-perimetre", "bissectrice-inverse", "med-definition", "med-propriete", "med-distance", "med-milieu", "bis-triangle", "med-equidistant"]},
    "9ES1.05": {"angtype": ["aigus", "obtus", "droits-plats", "plat", "droit", "tour-4", "tour-3", "pizza", "nature", "horloge", "tour-parts", "rentrant"]},
    "9ES3.01": {"angtri": ["isocele", "sommet", "iso-ecart", "type-tri", "rect-aigu", "nature-cotes", "equi-perim", "possible", "axes", "ext-iso"]},
    "9ES3.06": {"angtri": ["triangle", "exterieur", "proportion", "ecarts", "rect-aigu", "quadrilatere", "parallelogramme", "trapeze", "trois-egaux", "quad-parts"]},
    "9NO4.04": {"arith": ["pgdc", "simp-pgdc", "grand-div", "ppcm", "ppcm-denom", "ppcm-multiple", "pgdc-facteurs", "ppcm-facteurs", "produit"]},
    "9NO4.05": {"arith": ["sachets", "bus", "pavage", "bouquets", "rangs", "morceaux", "restes", "rectangles", "equipes"]},
    "9NO5.01": {"relrep": ["v27-rel-gauche", "distance", "v27-rel-alti", "monte", "repere-dist", "milieu", "v27-rel-plongeurs", "v27-rel-tiers", "milieu-b", "quadrant", "repere-aire"]},
    "9NO5.02": {"relrep": ["v27-releves", "v27-voisin", "plus-grand", "plus-petit", "v27-entre", "val-abs", "oppose", "abs-max", "inegalite"]},
    "9NO5.03": {"reladd": ["signes-contraires", "meme-signe", "droite", "somme-dec", "moins-positif", "moins-negatif", "erreur", "simplifiee", "regrouper", "opposes", "trou-rel"]},
    "9NO5.04": {"reladd": ["compte", "ascenseur", "ecart-altitude", "ecart-temperature", "temperature", "plongeur", "solde", "fuseau", "golf", "releves", "compte-inverse", "amplitude"]},
    # 10.12 (/contenu, « Je sais… » 9NO6.01 « représenter une fraction ») : formes repr-* (riche_9.js) ; 9NO6.02 = comparer, ranger, encadrer
    "9NO6.01": {"fracrep": ["repr-figure", "repr-quadrillage", "repr-droite", "repr-droite-2", "repr-placer", "repr-placer-equiv", "repr-unite", "repr-quel-point", "repr-segment", "repr-cases", "repr-tablette", "repr-plus-un", "repr-carreaux", "repr-droite-inverse"]},
    "9NO6.02": {"fracrep": ["compare-meme", "compare", "ranger", "proche-un", "encadrer", "compter", "approx", "plus-que-un", "meme-num", "compte-entre", "plus-grande"]},
    "9NO6.05": {"fracper": ["rang-frac", "periode-long", "groupe-deux", "rang-groupe", "notation", "fini-periodique", "arrondi-per", "compare-per", "partage", "rang-loin", "ruban-per"]},
    "9NO6.06": {"fracper": ["per-entier", "somme-neuviemes", "complement-per", "tiers", "dix-x", "neuf-periode", "fois-neuf", "somme-per", "per-choix", "per-simplifier", "per-note"]},
    "9NO6.07": {"fractout": ["de-nombre", "trajet", "minutes", "gateau", "reservoir-reste", "garcons", "erreur", "masse", "de-fraction", "reste-simple", "trois-parts", "reste-du-reste"]},
    "9NO6.08": {"fracadd": ["meme", "multiple", "entier", "entier-moins", "ppcm", "trois", "trois-pos", "erreur", "complement"]},
    "9NO6.09": {"fractout": ["nombre", "argent", "capacite", "tout-unite", "tout-reste"], "fracadd": ["fete", "reservoir", "trajet", "jardin", "budget", "pied", "manquant", "reste-total", "club-ecart", "expose-min"]},
    "9FA1.01": {"proptab": ["reco-tab", "coef-prix", "mult-par", "coef", "reco-propriete", "reco-promo", "reco-quel-tableau", "reco-corriger", "coef-inverse"], "prop": ["reco", "taxi-non-prop"]},
    "9FA1.02": {"prop": ["pommes", "cahiers", "tissu", "conso", "robinet", "recette", "machine", "imprimante", "prix-decimal", "recette-max", "autonomie"], "proptab": ["tab-1", "tab-2", "par-personne", "complete", "complete-somme", "tab-inverse"]},
    "9FA2.01": {"litelab": ["phrase", "carre", "phrase-somme", "plus-court", "puissance-qcm", "sens", "conv-carre", "conv-parenth", "erreur-ecriture"]},
    "9FA2.03": {"litelab": ["aire", "pave", "decoupe", "entiers", "prix", "suite-expression", "perim-expr", "billets", "pave-total", "allee", "sortie", "programme-expr"]},  # 11.12 (/contenu N3 c) : age (hors programme de 9e) retiré
    "9DO1.01": {"diagr": ["barres", "secteur-effectif", "moyenne", "v27-moy-somme", "v27-moy-lecture", "v27-moy-vélo", "v27-moy-saut", "notes", "moy-atteindre", "moy-correction", "moy-groupes"], "fctlec": ["lire-max", "duree-hausse", "lire-image", "difference", "quand-valeur", "coef-graphe", "taux-moyen", "variation-totale", "coef-inverse", "tarif-lu", "lire-image-1", "lire-max-1", "valeur-max-1"]},
}
RICHE9 = ROOT / "src" / "riche_9.js"

# Intitulés réécrits : mentions de section retirées (pas de section dans l'app), précisions internes ôtées.
INTITULES = {
    "9NO6.06": "Convertir un nombre périodique en fraction",
    "10FA1.07": "Réduire et ordonner une somme de monômes à coefficients entiers",
    "10NO2.09": "Effectuer les 4 opérations avec des fractions dans Q",
    "11ES1.05": "Repérer un point dans un repère d'axes en 3D",
    "11FA2.07": "Réduire et ordonner un polynôme de degré ≤ 3 à 3 inconnues au plus",
}


def court(r):
    """Intitulé pour l'élève : « Savoir calculer… » → « Calculer… »."""
    t = INTITULES.get(r["code"]) or r["competence"].strip()
    t = re.sub(r"^Savoir\s+", "", t)
    assert not re.search(r"\b(CT|LC|LS)\b|si le temps", t), ("section dans l'intitulé", r["code"], t)
    return t[0].upper() + t[1:]


HORS = "hors saisie"
THEMES = {"MSN 32": "Nombres et opérations", "MSN 34": "Grandeurs et mesures", "MSN 33": "Fonctions et algèbre", "MSN 31": "Espace"}
ORDRE = ["MSN 32", "MSN 34", "MSN 33", "MSN 31"]


def csv_rows():
    return list(csv.DictReader(open(CSV, encoding="utf-8"), delimiter=";"))


def rows():
    """Pour l'onglet « Référentiel CO » du suivi (tools/suivi.py) : code, axe (champ du PER), theme, champ (= chapitre),
    label, y1, y2, links, per (= intitulé du référentiel, sections, source, remarque)."""
    out = []
    for r in csv_rows():
        y = int(r["degre"])
        sec = "/".join(x for x in ("CT", "LC", "LS") if r[x].strip())
        out.append({"code": r["code"], "axe": r["per"].strip(), "theme": "", "champ": f"{int(r['chap'])}. {r['chapitre'].strip()}",
                    "label": court(r), "y1": y, "y2": y, "links": LIENS10.get(r["code"]) or LIENS9.get(r["code"]) or LIENS.get(r["code"], []),
                    "per": f"{r['competence'].strip()} [{sec}] ({r['source'].strip()}){' — ' + r['remarque'].strip() if r['remarque'].strip() else ''}"})
    return out


def etat(r):
    return "couvert" if r["links"] else HORS


def main():
    rows = csv_rows()
    ids, _ = R.load_map()
    known = set(ids)
    codes = [r["code"] for r in rows]
    assert len(set(codes)) == len(codes), "codes en double"
    assert not set(LIENS) - set(codes), ("LIENS : codes inconnus", set(LIENS) - set(codes))
    assert not set(FORMES) - set(LIENS), ("FORMES sans LIENS", set(FORMES) - set(LIENS))
    for code, L in LIENS.items():
        for s in L:
            n, _, lv = s.partition("@")
            assert n in known, ("notion inconnue", code, n)
            assert not lv or set(lv) <= set("123"), (code, s)
    for code, F in FORMES.items():
        for n in F:
            assert any(s.partition("@")[0] == n for s in LIENS[code]), ("forme d'une notion non rattachée", code, n)
    for code, L in LIENS10.items():
        assert code in codes and code.startswith("10"), ("LIENS10", code)
        for s in L: assert s.partition("@")[0] in known, ("notion inconnue", code, s)
    for code, F in FORMES10.items():
        for n in F: assert any(s.partition("@")[0] == n for s in LIENS10[code]), ("FORMES10 : notion non rattachée", code, n)
    for code, L in LIENS9.items():
        assert code in codes and code.startswith("9"), ("LIENS9", code)
        for x in L: assert x.partition("@")[0] in known, ("notion inconnue", code, x)
    for code, F in FORMES9.items():
        for n in F: assert any(x.partition("@")[0] == n for x in LIENS9[code]), ("FORMES9 : notion non rattachée", code, n)
    # 30.11 (enseignant) : PAS l'ordre du plan de cheminement (il n'est pas commun à tout le canton) : groupes = grands
    # thèmes du PER, dans l'ordre NO, GM, FA, ES, noms complets ; axe DO rangé selon son champ du PER (diagrammes :
    # MSN 33 → Fonctions et algèbre ; situations aléatoires : MSN 32 → Nombres et opérations). Dans un thème : par année,
    # puis ordre du référentiel.
    th_lab = [THEMES[k] for k in ORDRE]
    data = []
    for r in rows:
        y = int(r["degre"])
        champ = r["per"].split("–")[0].strip()  # « MSN 32 – Nombres » → « MSN 32 »
        data.append([r["code"], 0, ORDRE.index(champ), 0, court(r), y, y, champ])
    data.sort(key=lambda d: (d[5], d[2]))  # tri stable : année, thème, puis ordre du référentiel
    head = ("// Généré par tools/ref_co.py (30.11) : compétences du Cycle d'orientation (9e–11e) = référentiel cycle\n"
            "// (par grand thème : Nombres et opérations, Grandeurs et mesures, Fonctions et algèbre, Espace), prescriptions DGEO en priorité (écarts :\n"
            "// tools/referentiel_cycle_ecarts.md). Pas de section : toutes les compétences de l'année.\n"
            "// Champs : code, niveau (0), thème, groupe (0), intitulé, année, année, champ du PER.\n")
    js = (head +
          "const REF_CO = {\n  niv: [\"tous\"],\n"
          "  th: " + json.dumps(th_lab, ensure_ascii=False) + ",\n"
          "  no: [\"\"],\n"
          "  c: [\n" + ",\n".join("    " + json.dumps(d, ensure_ascii=False) for d in data) + "\n  ],\n"
          "  // compétence → notions de l'app (« id » : tous les niveaux de question ; « id@13 » : niveaux 1 et 3)\n"
          "  q: " + json.dumps({k: v for k, v in LIENS.items() if v}, ensure_ascii=False, separators=(",", ":")) + ",\n"
          "  // formes retenues par compétence (« Me tester »)\n"
          "  f: " + json.dumps(FORMES, ensure_ascii=False, separators=(",", ":")) + ",\n};\n")
    OUT.write_text(js, encoding="utf-8")
    src = RICHE10.read_text(encoding="utf-8"); a, b = "/*@@REF10@@*/", "/*@@FIN REF10@@*/"
    assert src.count(a) == 1 and src.count(b) == 1, "repères REF10 absents de src/riche_10.js"
    blk = (a + "\n  /* généré par tools/ref_co.py (LIENS10, FORMES10) : rattachements de 10e propres au paquet 10s */\n"
           "  if (typeof REF_CO !== \"undefined\") { Object.assign(REF_CO.q, " + json.dumps(LIENS10, ensure_ascii=False, separators=(",", ":")) + ");\n"
           "    Object.assign(REF_CO.f, " + json.dumps(FORMES10, ensure_ascii=False, separators=(",", ":")) + "); }\n  " + b)
    RICHE10.write_text(src[:src.index(a)] + blk + src[src.index(b) + len(b):], encoding="utf-8")
    src = RICHE9.read_text(encoding="utf-8"); a, b = "/*@@REF9@@*/", "/*@@FIN REF9@@*/"
    assert src.count(a) == 1 and src.count(b) == 1, "repères REF9 absents de src/riche_9.js"
    blk = (a + "\n  /* généré par tools/ref_co.py (LIENS9, FORMES9) : rattachements de 9e propres au paquet 9s */\n"
           "  if (typeof REF_CO !== \"undefined\") { Object.assign(REF_CO.q, " + json.dumps(LIENS9, ensure_ascii=False, separators=(",", ":")) + ");\n"
           "    Object.assign(REF_CO.f, " + json.dumps(FORMES9, ensure_ascii=False, separators=(",", ":")) + "); }\n  " + b)
    RICHE9.write_text(src[:src.index(a)] + blk + src[src.index(b) + len(b):], encoding="utf-8")
    print(f"{OUT.relative_to(ROOT)} : {len(rows)} compétences, {sum(bool(LIENS10.get(c) or LIENS9.get(c) or LIENS.get(c)) for c in codes)} rattachées à des questions")
    for y in (9, 10, 11):
        cur = [r for r in rows if int(r["degre"]) == y]
        q = [r for r in cur if LIENS10.get(r["code"]) or LIENS9.get(r["code"]) or LIENS.get(r["code"])]
        print(f"  {y}e : {len(cur):3} compétences, {len(q):3} avec questions, {len(cur) - len(q):2} travaillées en classe")


if __name__ == "__main__":
    main()
