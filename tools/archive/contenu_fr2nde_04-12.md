# /contenu 04.12 après-midi — restes du collège français, 2nde française « prête pour le test »

Branche `agent/contenu` (worktree `../5min2maths-wt/contenu`). Référentiel et vocabulaire français uniquement ; les classes suisses
et la 1re / Tle françaises ne changent pas (tirages inchangés : `tools/poids.py ordre`). Rien n'est publié.

## A. Restes du collège français

### A1. Défis (niveau 4) hors programme en 6e, 5e, 4e
Sondes `tests/_def34.html#g=8` (motifs hors programme) et `tests/_defdump.html#g=6|7|8` (un exemple par défi). Règles ajoutées
(`HORS_FR`, bloc « frx » en tête de `src/fr_act.js`, après `fr_couv.js` ; un défi propre à une classe, `q.fr`, n'est jamais écarté) :

| Défi | Pourquoi | Écarté jusqu'à |
|---|---|---|
| lectgraph infeg / supeg / inf / sup | f(x) ≤ g(x) et forme canonique a(x − h)² + k | 1re (avant : 3e seulement) |
| fimg (défis communs) | composée, forme canonique, trinôme | 1re (avant : 3e seulement) |
| distrib « double » (poulailler) | double distributivité | 3e |
| fracconv periodique / magasins | 99x = 27, « irréductible » ; évolutions successives | 3e |
| puiss (2^m négatif) | exposant négatif d'une base ≠ 10 | 3e |
| progcalc carre / deux-programmes | (x + 2)² − x² ; 3x + 5 = 4x − 2 | 3e / 4e |
| structexpr commun-carre, commun2 / valeur | facteur commun entre parenthèses ; 7 × (−3) | 3e / 4e |
| automat difcarres / baisse | (30 + 2)(30 − 2) ; évolution en % | 3e / 5e |
| quartiles (corrigé avec l'étendue) | étendue : 3e | 3e |
| proba (urne sans remise, QCM, deux dés) | deux épreuves | 3e |
| decdiv (tous) | division par un décimal | 5e |
| angtri polygone, angles (inscrits, grande roue, polygone) | angles inscrits, angle extérieur | 2nde |
| valnum chute / Fahrenheit / freinage ; tradexpr programme / phrases | produit, carré de relatifs ; racine | 4e |
| reduire, eq1, probeq, parenth (tous) | ax + b = cx + d ; opposé d'une somme littérale | 4e |
| repere milieu / passerelle / rendez-vous | coordonnées du milieu par le calcul (2nde.GE.04) | 2nde |
| motifs T / cadre | formule en n | 5e |

**Défis remplacés par des défis de la classe** (PROBX, fonction marquée `f.fr` et `f.only`, lue par `Engine.build` ; outils communs
`frDefis(G)`) : 6e decdiv (partage d'une dépense et groupes ; corde coupée, bouts de 25 cm ; prix d'un yaourt dans deux lots) ;
5e eq1 (forfait d'un club ; nombre mystère ; triangle isocèle) ; 4e lectgraph (randonnée aller-pause-retour ; deux marcheurs qui se
rejoignent ; cuve remplie puis vidée) et distrib (programme de calcul ; panneau avec fenêtre ; calcul mental par la
distributivité). Les autres notions sans défi au programme passent au niveau 3 (le moteur descend d'un niveau).
Corrigé de proba6 (6e) réécrit sans division par un décimal (0,5 = 1/2 : « la moitié du total »).

### A2. Défis de 3e pour fimg et lectgraph (type brevet)
fimg : programme de calcul → f(x) = x(x + k) (image, image d'un négatif, développer, antécédents de 0) ; deux fonctions affines
(images, antécédent, même image) ; aire A(x) = L·l − x² (image, expression, antécédent, valeur décimale). lectgraph : parabole et
droite tracées (lire une image, des antécédents, les solutions de f(x) = g(x), calculer g hors du dessin) ; hauteur d'un ballon
(maximum, instant, antécédents, durée du vol). Contrôle : `tests/separation.js` (« défis du collège français »).

### A3. Leçons du collège français écrites à la suisse
- `LESSON_FR_G` (bloc « frx » de `src/fr_act.js`, lu par `lessonOf`, `src/app.js`, texte seulement) : 5e angles (« Angles et
  parallélisme », sans angles inscrits) ; 4e lectgraph (« Lire et interpréter un graphique », sans f(x) ni « zéros ») ; 3e lectgraph
  (images, antécédents, antécédents de 0) ; 3e affine (« coefficient directeur », plus de « pente ») ; 4e–3e pyth (sans 2√5).
  La leçon active (Manipule) est gardée là où ses textes conviennent (pyth, lectgraph de 3e), retirée ailleurs.
- `FR_WORDS` (`src/curriculum.js`) : « Cathète(s) » en tête de phrase → « Côté(s) de l'angle droit ».
- `frDom` (`src/app.js`) : dans une leçon, « · » entre deux termes devient « × » (base · hauteur ÷ 2, π · r², x² · x³, 10³ · 10⁵).
- m/s : aucune leçon de 5e ne le cite (vitesse hors du catalogue de 5e) ; en 4e et 3e, ucomp (au programme).

### A4. ratio remis en 4e
`FR_HIDE[8]` = cercthales, milieux ; ratio au morceau fr4 (3 niveaux, 3 techniques, formes existantes) ; rattaché à 4e.PF.02
(`tools/france_couverture.py`). Contrôle : la 4e doit avoir ratio (`tests/separation.js`).

## B. 2nde française « prête pour le test »

- **Référentiel** : programme 2026 de 2nde GT (BO n° 14 du 2 avril 2026). **Correction du référentiel** : l'extraction du PDF
  s'arrêtait au groupe « Géométrie » des automatismes (homonyme d'un domaine) ; `tools/referentiels_fr.py` corrigé (2nde seule)
  → **12 automatismes ajoutés (2nde.AU.19–AU.30)** : droite graduée, repère, périmètres / aires / volumes, Pythagore et Thalès,
  trigonométrie, graphiques usuels, indicateurs, boîtes à moustaches, probabilités (0 ≤ p ≤ 1, contraire, somme des issues,
  Card(A)/Card(Ω)). REF_FR 2nde : 79 → 91 items, 83 avec questions, 8 non saisissables (`tools/ref_fr.py`, SAISIR élargi :
  AU.24, AU.26, NC.04, GE.02, AN.04, SP.08, AP.05 entraînés par des questions).
- **Étalons** : `tools/niveau_fr2nde.md`.
- **Morceau « fr10 »** de `src/fr_act.js`, clé de chargement **FR10** = lycée français + fr10 (`build.py`, `tools/poids.py`,
  `tests/poids.html`) ; `PRETFR10` = les **43 notions** du catalogue de 2nde, chacune ≥ 3 techniques et ≥ 4 formes par niveau
  (sonde `tests/_c2nde.html`, contrôle permanent dans `tests/separation.js`) ; niveau 1 = automatismes (formes de niveau 1 des
  générateurs + ≈ 45 formes nouvelles : comparer deux fractions, irréductible, écriture scientifique, ordre de grandeur avec
  puissances de 10, vraisemblance, −(a − b) = b − a, x/a = (1/a)x, quotient de fractions, ax = b, a/x = b, formules de physique,
  volumes (cylindre, cône, boule), proportion (partie, tout, proportion de proportion), pair / impair, entiers consécutifs,
  partages et phénomènes périodiques, encadrement d'amplitude 10⁻ⁿ, balayage, chiffres significatifs, √a × √b, a√b, √(x²) = |x|,
  appartenance d'un point à une courbe, coordonnées, reconnaître une fonction affine, sens de variation, x³ = k, valeur
  interdite, lire un tableau de signes, aire maximale lue dans un tableau de variations, nature d'un triangle, droite par deux
  points, pente d'une équation cartésienne, parallèles ou sécantes, alignement, moyenne d'une série en classes, classe médiane,
  fréquence, probabilité entre 0 et 1, contraire, dé truqué, Card(A)/Card(Ω)).
- **Catalogue** : `FR_HIDE[10]` retire 16 doublons ou contenus de collège (fracadd, fracmul, fracsimp, fractout, premiers, relrep,
  uvol, racenc, pctvar, racinv, ineq, probaxiomes, proba2, linfn, vecgeo, diagr) ; `FR_SHOW[10]` (nouveau, lu par
  `Engine.catalog`) reprend pyth, thales, trigo comme automatismes de géométrie (AU.22, AU.23).
- **Hors programme écarté** : forme canonique, discriminant, trinôme, systèmes, produit scalaire, perpendiculaires par les pentes,
  probabilités totales (« pas un attendu »), aire par le déterminant, racine cubique (sonde + `HORS_FR` des défis : lectgraph, fimg,
  droites perpendiculaire, probcond usine / lycée / dépistage, eq2fact lancer).
- **Défis de 2nde** propres (PROBX, f.fr = [10]) : fimg (forme adaptée : factorisée / développée ; intersection de deux courbes),
  lectgraph (lire, f(x) = g(x), f(x) ≤ g(x) sur un graphique). Notes sur 20 : la forme remplacée par FR_NOTES garde sa classe
  (`Engine.finalize`).
- **Jour J de 2nde** : `JJ_REF_FR = [6, 7, 8, 9, 10]` ; chaque capacité saisissable touchée par le catalogue a sa ligne et sa
  question (contrôle dans `tests/separation.js`).

## Tests (sources du dernier commit, docs/ reconstruit, non commité)
separation (contrôles permanents de 2nde et des défis du collège), france, fr2nde, frplace (FR_HIDE[10] pris en compte), ref_fr
(567 items, 2nde 91), corrige_valeur#jeu=fr et #jeu=frl, questions#section=qcm, trous, poids, `tools/poids.py ordre` (PROBX : défis
f.fr), `tools/test_nom.py`. Poids (Ko gzip, avant → après) : 6e FR 1616 → 1621, 5e FR 1649 → 1655, 4e FR 1676 → 1685,
3e FR 1700 → 1711, **2nde FR 2017 (clé FR10, plafond fr10 2020, nouveau)**, Tle FR 1984 → 1987 ; 3e Collège 1710 → 1711,
MP 1re 1464 → 1465 (code commun du moteur) ; autres classes inchangées.

## Planche 360 px
`~/Projets/5min2maths-presentation/controle/fr2nde/index.html` : une capture par notion × niveau (niveau 4 = défi).

## À décider (enseignant)
1. Catalogue de 2nde réduit à 43 notions (16 doublons ou notions de collège retirés : fracadd, fracmul, fracsimp, fractout,
   premiers, relrep, uvol, racenc, pctvar, racinv, ineq, probaxiomes, proba2, linfn, vecgeo, diagr) ; pyth, thales, trigo repris
   comme automatismes de géométrie : d'accord ?
2. Formule des probabilités totales écartée en 2nde (le programme : « n'est pas un attendu ») : 3 défis de probcond retirés.
3. Coordonnées du milieu par le calcul retirées des défis du collège (2nde.GE.04) ; angles inscrits et angle extérieur hors du
   collège : d'accord ?
4. Défis écartés sans remplaçant (la notion passe au niveau 3) : 5e valnum, tradexpr (2 sur 3), reduire, probeq, parenth, proba,
   angles, angtri ; 4e proba ; 6e angtri ; 2nde decarr, multdiv, rac (pas de défi) : en écrire, ou accepter ?

## Reste à faire
- Défis de 2nde pour decarr, multdiv, rac ; défis de 5e (probeq, reduire, parenth) au niveau de la 5e.
- Leçons des notions de 2nde (vocabulaire, exemples) à relire avec la même méthode que le collège (LESSON_FR_G).
- Figures : histogramme et globe (3e, rapport fr3), graphique en barres (2nde AU.24).
