# /contenu — découpage des chapitres (09.12)

Mission urgente de l'enseignant (09.12 : « c'est pas bon du tout, vraiment à améliorer le plus vite possible » ; « s'assurer que
le découpage est parfait pour ces chapitres, tous niveaux, toutes classes, FR et CH »). Commentaires testeur (2nde FR, écran
« Et en ce moment, plutôt quoi ? ») : « c'est le bazar, on a tout plein de trucs différents dans Nombres et calculs » ; « y'a
vraiment tout et n'importe quoi dans ce chapitre ».

## Règle appliquée

Un chapitre de l'année (« En ce moment en classe », préparation d'évaluation, carte de progression) = un vrai chapitre de la
classe, homogène, qui ne contient que des notions du PROGRAMME de cette classe :
- notions placées dans la classe ;
- reprises que le référentiel de la classe nomme explicitement : CO → référentiel cycle (CO_BY, compétences 10NO1.01… du
  référentiel cycle de l'établissement) ; Collège → chapitre Sésamath de l'année (MATU, MATU_ALT, MATU_REP) ; France → chapitre
  de la classe (FR_CHAPITRES) ET attendu officiel de la classe qui cite la notion (REF_FR.q, programmes 2025–2026 / attendus 2019)
  ou reprise déclarée (FR_SHOW).
Une notion d'une autre classe qui n'est pas au programme de la classe va dans le chapitre de SA classe (« 6e · Fractions »),
replié sous « Chapitres des années précédentes ». Le moteur peut toujours la servir comme prérequis (Engine.oldNeed).

## Ce qui change

- **France, collège (6e–3e)** : les « chapitres » étaient les 4 domaines du cycle (5e « Nombres et calculs » : 29 notions,
  dont 12 de 6e ; 4e : 33 ; 3e : 29). Désormais de vrais chapitres par classe (`FR_CHAPITRES`, fin de `src/fr_college.js`,
  progression type Sésamath / maths-et-tiques / coopmaths, modèle et non copie) : 6e 12 chapitres, 5e 16, 4e 18, 3e 16.
  Reprises gardées seulement si l'attendu officiel de la classe les cite (ex. fractions en 5e : 5e.NC.37–46 ; statistiques et
  probabilités en 3e) ; 13 reprises retirées des chapitres faute d'attendu (4e : relatifs +/−, fractions +/−, factoriser,
  pourcentages, tableaux de 5e, prisme ; 3e : notation scientifique, pourcentages, Thalès 4e, cosinus, solides ; 5e : échelles,
  filtrer un tableau) : elles restent « de l'année » pour le moteur (againFR inchangé), rangées dans leur classe.
- **France, 2nde** : plus de « Automatismes » (15 notions de collège) ni de « Nombres et calculs » fourre-tout : 15 chapitres
  (Nombres et intervalles ; Multiples, diviseurs, nombres premiers ; Fractions, puissances, racines ; Calcul littéral ;
  Équations et inéquations ; Vecteurs et repérage ; Droites et systèmes ; Triangles : Pythagore, Thalès, trigonométrie ;
  Fonctions : généralités ; Fonctions de référence ; Fonctions affines ; Proportions et évolutions ; Statistiques ;
  Probabilités ; Algorithmique et programmation). Les automatismes officiels de 2nde sont rangés dans le chapitre de leur
  sujet. Plus de « Collège · Grandeurs et mesures ».
- **France, 1re** : « Automatismes » (14 notions) → « Automatismes (épreuve anticipée) : calculs » et « … : fonctions et
  données » (7 + 7 ; épreuve anticipée de 1re en 2026-2027, attendus 1re.AU) ; « Probabilités conditionnelles » et
  « Variables aléatoires » séparés.
- **France, Tle** : « Compléments » (composée seule) fondu dans « Dérivation, convexité » ; « Combinatoire et dénombrement »
  séparé de « Loi binomiale, sommes de variables aléatoires » ; les reprises FR_SHOW (factoriser, développer, puissances…)
  n'apparaissent plus comme un chapitre « Automatismes » de Tle mais repliées dans leur classe.
- **Ordre** : chapitres d'une autre classe toujours APRÈS ceux de l'année (avant : « 2nde · … » avant les chapitres de 1re).
- **Suisse** : CO 9e–11e, Collège, MP : les chapitres sont ceux des référentiels (référentiel cycle, Sésamath / plan du Collège,
  PEE) ; les « notions d'années antérieures » relevées le matin sont des compétences du référentiel de l'année (ex. 11e
  « 1. Nombres et opérations » = 11NO1.01–11 : opérations sur les relatifs et fractions, puissances, notation scientifique,
  racines ; 10e « 3. Écriture fractionnaire » = 10NO2.01–12). Gardées. Seul changement : 2e Collège « Géométrie vectorielle »
  → « 10. Géométrie vectorielle » (numéro manquant ; chapitre 2 « Raisonner en géométrie » vide : décision en attente depuis le
  03.12, tools/niveau_2c.md). Empreinte suisse inchangée (tests/suisse.html vert sans régénérer).

## Avant / après (sonde : chapitres de l'année (+ années précédentes repliées), plus gros chapitre, notions hors programme mélangées)

| Classe | Chapitres avant | Chapitres après | Plus gros avant | Plus gros après | Hors programme avant | après |
|---|---|---|---|---|---|---|
| FR 6e | 4 (+0) | 12 (+0) | 16 Nombres et calculs | 7 Calculer avec les décimaux | 0 | 0 |
| FR 5e | 5 (+0) | 16 (+9) | 29 Nombres et calculs | 7 Calcul littéral | 3 | 0 |
| FR 4e | 5 (+0) | 18 (+12) | 33 Nombres et calculs | 5 Théorème de Pythagore | 16 | 0 |
| FR 3e | 5 (+0) | 16 (+14) | 29 Nombres et calculs | 4 Calcul littéral et identités remarquables | 16 | 0 |
| FR 2nde | 6 (+2) | 15 (+0) | 15 Automatismes | 6 Calcul littéral | 0 | 0 |
| FR 1re | 8 (+0) | 10 (+0) | 14 Automatismes | 9 Dérivation | 0 | 0 |
| FR Tle | 11 (+1) | 10 (+5) | 7 Géométrie dans l'espace | 7 Géométrie dans l'espace | 0 | 0 |
| CH 9 | 12 (+0) | 12 (+0) | 12 1. Écritures décimale et fractionnaire décimale | 12 1. Écritures décimale et fractionnaire décimale | 0 | 0 |
| CH 10 | 14 (+0) | 14 (+0) | 11 3. Écriture fractionnaire | 11 3. Écriture fractionnaire | 0 | 0 |
| CH 11 | 12 (+3) | 12 (+3) | 10 1. Nombres et opérations | 10 1. Nombres et opérations | 0 | 0 |
| CH 12 | 10 (+0) | 10 (+0) | 17 7. Degré 2 | 17 7. Degré 2 | 0 | 0 |
| CH 13 | 9 (+0) | 9 (+0) | 8 4. Fonctions rationnelles | 8 4. Fonctions rationnelles | 0 | 0 |
| CH 14N | 6 (+0) | 6 (+0) | 10 3. Dérivation | 10 3. Dérivation | 0 | 0 |
| CH 14R | 6 (+0) | 6 (+0) | 11 3. Dérivation | 11 3. Dérivation | 0 | 0 |
| CH 15N | 5 (+0) | 5 (+0) | 6 4. Probabilités et statistique | 6 4. Probabilités et statistique | 0 | 0 |
| CH 15R | 7 (+0) | 7 (+0) | 8 4. Probabilités et statistique | 8 4. Probabilités et statistique | 0 | 0 |
| MP 12 | 7 (+0) | 7 (+0) | 19 Calcul numérique | 19 Calcul numérique | 0 | 0 |
| MP 13 | 4 (+0) | 4 (+0) | 7 Trigonométrie | 7 Trigonométrie | 0 | 0 |
| MP 14 | 4 (+0) | 4 (+0) | 4 Équations avancées | 4 Équations avancées | 0 | 0 |
| MP 15 | 6 (+0) | 6 (+0) | 4 Géométrie vectorielle en dimension 2 et 3 | 4 Géométrie vectorielle en dimension 2 et 3 | 0 | 0 |

« Hors programme » = notion d'une autre classe dans un chapitre de l'année sans que le référentiel de la classe la nomme.
Reprises AU programme (ex. 10e : 23, Collège 1re : 34) : comptées à part, voulues (référentiels).

## Contrôle permanent

`tests/chapitre_classe.html#section=decoupage` (20 classes : FR 6e–Tle, CO 9e–11e, Collège 1re–2e, 3e–4e MA1 et MA2, MP 1re–4e) :
libellé de chapitre jamais un domaine, unique ; chaque chapitre de l'année ≥ 1 notion, seulement des notions du programme de la
classe ; ≤ 10 notions en France, ≤ 20 ailleurs (chapitres réels du plan : MP 1re « Calcul numérique » 19 = Chap01 du PEE,
15 compétences ; Collège 1re « 7. Degré 2 » 17) ; chapitres des autres années préfixés, après ceux de l'année, sans notion de
l'année ; numérotation croissante (CO, Collège) ; toute notion de l'année dans un chapitre.
`tests/denominations.html` : plus les domaines du cycle au collège français ; préfixe « 6e · » français admis.

## Commentaires du 08–09.12 traités en plus

- Positionnement 2nde (« un exercice de masse volumique en positionnement seconde. Normal ? ») : le positionnement prenait la
  notion la plus récente de chaque thème, donc gquot (masse volumique, fin de 3e). France : il porte d'abord sur les notions
  d'avant que le programme de la classe reprend (≥ 5) : 2nde → tabsignes, ensembles, thales, vect3e, formule (avant : gquot à la
  place de thales). Suisse inchangée.
- « Mes compétences » 2nde (« Toutes ces lettres ça va pas ») : l'extraction des PDF officiels avait perdu les fractions
  (2nde.AU.08 : « a a a c c c a c = ∶ = ÷ = × = . a b d… »). Intitulé réécrit, même sens, exemples simples en ligne
  (« –(a + b) = –a – b ; a/b × c/d = ac/bd ») ; 8 autres intitulés cassés réécrits (5e.NC.37, 38, 39, 43 ; 2nde.AU.09, AU.10,
  NC.08, NC.12) ; lettres italiques mathématiques (𝑥, ƒ, 𝑛…) → lettres ordinaires dans tous les intitulés FR (tools/ref_fr.py,
  TEXTE et MATH_LETTRES ; src/ref_fr.js régénéré : seuls des textes changent). Contrôle de 1297 intitulés FR, CO, Collège, MP
  dans tests/denominations.html. Aucun intitulé suisse cassé trouvé.

## Chapitres France (libellés à relire)

- **6e** : Nombres décimaux (decread, deccomp, decarr) ; Calculer avec les décimaux (automat, decadd, decmul, dec10, decdiv, ordgr, decprob) ; Multiples et diviseurs (multdiv) ; Fractions (fracrep, fracsimp, fractout, fracadd, fracconv) ; Proportionnalité et pourcentages (prop, proptab, echelle6, pct) ; Suites de motifs (motifs) ; Données et probabilités (filtre6, proba6) ; Longueurs, masses et durées (ulong, utemps) ; Périmètres, aires et volumes (perim, aire1, uaire, disque, volpave) ; Angles (angtype, angtri, bissec6) ; Symétrie axiale et médiatrice (symax, mediatrice) ; Cercle (cercle6)
- **5e** : Priorités opératoires (prio, structexpr, tradexpr, pow9) ; Nombres relatifs et repérage (relrep, reladd, repere) ; Divisibilité (multdiv, divcrit) ; Fractions (fracrep, fracsimp, fractout, fracadd) ; Calcul littéral (progcalc, litelab, valnum, distrib, reduire, parenth, factor) ; Équations (eqverif, eq1, probeq) ; Proportionnalité (prop, proptab, pct, vitesse) ; Tableaux de valeurs et graphiques (tabform5) ; Statistiques (statfreq, diagr) ; Probabilités (proba6, proba) ; Angles et parallélisme (angtype, angtri, angles) ; Triangles : hauteurs et médiatrices (mediatrice, hauteurs5) ; Parallélogrammes (quadri) ; Symétries (symax, symetries) ; Périmètres et aires (perim, aire1, disque, aire2, aire3) ; Solides et volumes (volpave, uvol, vol, empil)
- **4e** : Nombres relatifs (rel) ; Fractions (fracmul, fracops) ; Puissances (puiss, sci) ; Nombres premiers (premiers) ; Calcul littéral (distrib, reduire, monomes) ; Équations (eq1, eqfrac, probeq) ; Théorème de Pythagore (carres, racenc, pyth, pythrec, pythfig, cercthales) ; Cosinus (cos4e) ; Triangles emboîtés et proportionnalité (thales4e, milieux) ; Proportionnalité et ratios (prop, ratio) ; Échelles, agrandissements et réductions (echelle, agrand) ; Lire et interpréter des graphiques (lectgraph) ; Statistiques (statfreq, diagr, quartiles) ; Probabilités (proba) ; Translations et symétries (symetries) ; Se repérer dans le plan et l'espace (repere) ; Solides et volumes (solides, volcone) ; Grandeurs composées (ucomp)
- **3e** : Automatismes du brevet (autodnb) ; Arithmétique (divcrit, premiers) ; Puissances et notation scientifique (puiss, scicalc) ; Racines carrées (rac) ; Calcul littéral et identités remarquables (distrib, reduire, factor, idrem) ; Équations (eq1, probeq, eq2, eq2fact, ineq1) ; Notion de fonction (lectgraph, tabval, fimg) ; Fonctions affines et linéaires (affine, linfn, modaff) ; Pourcentages et évolutions (pctvar) ; Grandeurs composées (ucomp, gquot) ; Statistiques (statfreq, diagr, quartiles) ; Probabilités (proba, proba2) ; Théorème de Thalès (thales, thalesrec) ; Trigonométrie (trigo) ; Rotations et homothéties (rotation, simil, vecgeo) ; Espace : solides, sections et volumes (repere, volcone, volcomp)
- **2nde** : Nombres et intervalles (ensembles, decarr, ordgr) ; Multiples, diviseurs, nombres premiers (multdiv) ; Fractions, puissances, racines (fracops, puiss, rac) ; Calcul littéral (valnum, parenth, distrib, idrem, factor, formule) ; Équations et inéquations (eq1, eq2fact, compdiff, ineq1, ineq, tabsignes) ; Vecteurs et repérage (vect3e, cart) ; Droites et systèmes (droites, droitesinter) ; Triangles : Pythagore, Thalès, trigonométrie (pyth, thales, trigo) ; Fonctions : généralités (fimg, lectgraph, tabvar) ; Fonctions de référence (fref, racinv, absval) ; Fonctions affines (affine, modaff, affzero) ; Proportions et évolutions (fracconv, pct, tauxevol, ucomp) ; Statistiques (statfreq, stats, quartiles) ; Probabilités (proba, probaxiomes, probcond) ; Algorithmique et programmation (algopy)
- **1re (en tête)** : Automatismes (épreuve anticipée) : calculs (autoea, distrib, idrem, factor, eq2, eq2fact, tauxevol) ; Automatismes (épreuve anticipée) : fonctions et données (droites, lectgraph, affzero, tabvar, stats, quartiles, probcond)
- **1re (suite)** : Suites numériques ; Second degré ; Dérivation ; Fonction exponentielle ; Trigonométrie ; Produit scalaire, géométrie repérée ; Probabilités conditionnelles ; Variables aléatoires
- **Tle** : Suites, récurrence ; Limites, continuité ; Dérivation, convexité (avec la composée) ; Logarithme népérien ; Fonctions sinus et cosinus ; Primitives, équations différentielles ; Calcul intégral ; Combinatoire et dénombrement ; Loi binomiale, sommes de variables aléatoires ; Géométrie dans l'espace

## Tests et poids

- Suite rapide verte (32 pages), suite complète verte (123 pages), `tools/poids.py ordre` vert (empreintes identiques aux
  sources dans toutes les classes, chapitres à la demande inchangés : la clé de chapitre ne touche pas les paquets).
- tests/suisse.html vert sans régénérer la référence (aucun tirage suisse changé).
- Poids : seulement la France (+ table FR_CHAPITRES, ≈ 2 Ko gzip dans le paquet France) ; aucun plafond relevé (poids.html vert).
  Premier écran : fr6 1289, fr7 1600, fr8 1652, fr9 1734, fr10 2023, fr11 2000, fr12 2017 Ko gzip.
- Effet de bord corrigé : les badges de chapitre suivaient tous les thèmes « de l'année », donc aussi « 6e · … » (noms longs,
  débordement à 360 px dans ref_fr.html) → France : badges des chapitres de l'année seulement ; grille des badges en
  minmax(0, 1fr) et coupure des mots longs (src/style.css).
