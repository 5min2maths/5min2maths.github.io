# 07.12 — Vision par compétence, phase 1, Suisse (agent /contenu)

Branche `agent/contenu` (base master 2ce82e2), non publiée. Mesure : `tools/volumes.py` (formes = contextes distincts sur
30 tirages des couples notion-niveau liés ; « à préciser » = ligne sans formes propres dont la notion est partagée avec
une autre ligne de l'année). Profils français : inchangés (mesure identique avant / après, france.html vert).

## Chiffres avant / après

| Classe | Formes | Compétences < 3 formes | À préciser | Sans question |
|---|---|---|---|---|
| 9e | 777 → 783 | 5 → 0 | 0 | 14 |
| 10e | 1049 → 1051 | 3 → 1 | 0 | 2 |
| 11e | 1035 → 1035 | 3 → 1 | **10 → 0** | 5 |
| 1re Collège | 1138 → 1140 | 14 → 1 | **1 → 0** | 10 |
| 2e Collège | 504 → 507 | 4 → 0 | 0 | 6 |
| 3e Collège MA1 | 442 → 445 | 8 → 0 | 0 | 2 |
| 3e Collège MA2 | 488 → 492 | 11 → 0 | 0 | 3 |
| 4e Collège MA1 | 356 → 357 | 9 → 0 | 0 | 1 |
| 4e Collège MA2 | 523 → 526 | 19 → 0 | 0 | 3 |

Restent sous 3 formes :
- 10FA1.05 (« interpréter une expression littérale », 2 formes) : tradexpr n'est pas une notion de l'année de 10e,
  le lien ajouté ne compte pas ;
- 11ES1.03 (« représenter un cylindre en perspective », 1 forme) : non saisissable ;
- 1.FO.04a (« lire sur un graphique image et préimages », 2 formes) : fctlec n'est pas dans l'année de 1re.

## Ce qui a été fait

1. **Liens « à préciser »** :
   - 11e : pyth, reduire, distrib, factor et eq1 étaient partagés par deux lignes, séparées seulement par le niveau. Chaque
     ligne prend maintenant ses formes. Elles sont dans `tools/ref_co.py` (FORMES), régénéré dans `src/ref_co.js`.
   - 1re : 1.FO.03b.
   - Les formes CO vont dans ref_co.py et non dans REF_FORMES, pour le poids.
2. **Compétences enrichies** : 20 formes nouvelles et de nombreux rattachements de formes existantes.
   - **4e** (`riche_col34.js`, paquet 15) :
     - formes nouvelles : lieu-axe (cercle |z − (p + qi)| = r et axe réel, triplets pythagoriciens), lieu-argument
       (demi-droite arg(z − a) = ±π/4, ±3π/4, ordonnée en x0), sous-espace (QCM sur R², compte des ensembles qui contiennent 0) ;
     - rattachements : complexes (module et argument d'un produit ou d'un quotient, inverse, Moivre, plus petit n), EDO
       (vérifier, condition, d'Alembert), matrices (produit, cisaillement), bases, sections, médiane par classes.
   - **3e** (`riche_col34.js`, paquet 14) :
     - formes nouvelles : oblique-parametre (b tel que y = ax + q soit l'asymptote), oblique-position (au-dessus ou
       en dessous, signe du reste), approx-donnees et approx-puissance (approximation affine), mediatrice-plan et
       hauteur-plan (c dans ax + by + c = 0, normale AB) ;
     - rattachements : droites, plans, produit vectoriel, distances, cercle tangent.
   - **1re** (`riche_1c.js`, paquet 12 seulement) :
     - formes nouvelles : groupement-somme ((ax + b)(x² + c), piège différence de carrés), groupement-identite
       (x² − a² + kx − ka) ;
     - rattachements par ligne : 1.AL.02b à 03d, 1.FO.04a à 11c, 1.GE.05c.
   - **2e** (`riche_2c.js` et `ref_formes.js`) :
     - formes nouvelles : recip-intersection (point de f et f⁻¹ sur y = x), modele-domaine et modele-volume (boîte
       découpée dans une feuille) ;
     - rattachements : expo pour 2.FO.11b, sinlaw pour 2.GE.02e.
   - **9e** (`riche_9.js`) : graduation-pas, mediatrice-perimetre, bissectrice-inverse, per-qcm ; tradexpr, prio, deccomp
     rattachés.
   - **10e** (`riche_10.js`) : equiv-etape (étape d'équation équivalente ou non), barres-echelle (graduation d'un
     diagramme en barres) ; tradexpr pour 10FA1.05.
   - Chaque forme a un corrigé, un pas à pas d'au moins deux étapes (sauf recip-intersection, une étape distincte de
     la réponse), des pièges et un ctx. Elle figure dans la table des techniques de sa notion (T9, T10, T12, T13, T14,
     T15). Les sondes de tirage n'ont trouvé ni valeur triviale ni pièges égaux à la réponse ; x = ±1 est exclu dans
     equiv-etape.

## Exemples

- 1re, factor2 niveau 3, groupement-somme : « Factorise au maximum : 2x³ + x² + 8x + 4. » → (2x + 1)(x² + 4).
  - Pas à pas : facteur commun de 2x³ + x², puis factorisation complète.
  - Pièges : (2x + 1)(x² − 4) et (2x + 1)(x − 2)(x + 2), avec le message « x² + 4 n'est pas une différence de carrés ».
- 1re, groupement-identite : « Factorise : x² − 25 + 6x − 30 » → (x − 5)(x + 11). Le piège (x − 5)(x − 1) correspond au
  facteur 6 ajouté sans son signe.
- 2e, recip-intersection : « f(x) = −2x + 3 : point d'intersection des graphes de f et f⁻¹ » → (1 ; 1).
  - Pas à pas : résoudre f(x) = x.
  - Pièges : le zéro de f, (x0 ; −x0) et l'ordonnée à l'origine.
- 3e, mediatrice-plan : médiatrice de [AB] sous la forme ax + by + c = 0, normale AB réduite (premier coefficient
  positif). Pas à pas : milieu de [AB], puis c.
- 4e, lieu-axe : |z − (p + qi)| = r coupe l'axe réel, on demande la plus grande abscisse p + √(r² − q²). Les valeurs
  viennent de triplets pythagoriciens, donc la réponse est entière.

## Tri des compétences « sans question »

**Non saisissables** (démonstration, construction, tracé, oral) :
- 9e : 9ES1.02, 9ES1.03, 9ES1.06, 9ES2.03, 9ES3.02, 9ES3.03, 9ES3.04, 9ES3.05, 9ES4.03, 9DO1.02 (réaliser) ;
- 10e : 10ES1.03 ;
- 11e : 11ES1.03 (déjà 1 forme, compté < 3) ;
- 1re : 1.GE.01e (justifier), 1.GE.02c, 1.GE.02d (démonstrations), 1.FO.10a, 1.FO.10b (représenter) ;
- 2e : 2.GE.01b, 2.GE.01c (démonstrations), 2.FO.06c (représenter) ;
- 3e : 3.AN.09b, 3.AN.09c, 3.PS.02e ;
- 4e : 4.AN.03b, 4.GV.02f, 4.PS.02e (démonstrations).

**Saisissables** (à traiter plus tard, pas fait faute de temps et de marge de poids) :
- 9e :
  - 9NO6.01 (fraction sur une figure ou une droite) ;
  - 9ES1.01 (vocabulaire : QCM) ;
  - 9ES2.01 (définition du cercle) ;
  - 9ES4.02 (reconnaître un patron de cube).
- 10e : 10ES1.02 (patron de prisme).
- 11e :
  - 11NO1.11 (calculatrice : priorités, notation scientifique) ;
  - 11FA2.01 (conventions d'écriture) ;
  - 11FA2.04 (interpréter une expression) ;
  - 11FA2.05 (expressions équivalentes) ;
  - 11ES2.04 (tangente au cercle : angle droit, Pythagore).
- 1re :
  - 1.FO.02a (vocabulaire des fonctions) ;
  - 1.FO.07d (éléments d'une parabole, tableau de variations) ;
  - 1.GE.02a et 1.GE.02b (énoncés : QCM) ;
  - 1.GE.04a (définitions des droites remarquables ; la construction n'est pas saisissable).
- 2e :
  - 2.FO.04c (degré, coefficient dominant, multiplicités) ;
  - 2.FO.09a (période, parité, zéros) ;
  - 2.GE.01a (énoncés : QCM).

## Poids (premier chargement gzip, plafond non relevé)

| Classe | Poids | Plafond |
|---|---|---|
| 9 | 1131,1 | 1133 |
| 10 | 1346,7 | 1348 |
| 11 | 1458,5 | 1460 |
| 12 (1re) | **1564,5** | 1564 |
| 13 | 1633,9 | 1635 |
| 14 (3e) | **1763,4** | 1763 |
| 15 (4e) | **1879,2** | 1879 |

Le test compare des Ko arrondis, donc 1re, 3e et 4e passent **à moins de 0,5 Ko**. Il a fallu :
- déplacer le bloc de 1re hors du code commun (dans le paquet 12, ajouts seulement) ;
- raccourcir deux corrigés.

La prochaine forme ajoutée en 1re, 3e ou 4e fera dépasser le plafond.

## Tests

Pages ciblées :
- vertes : enonces, variete_niveaux (345 niveaux ≥ 3 formes), ref_co (après ajout des nouvelles formes aux tables de
  techniques), perco, defis9, plusdefi, france (profils suisses inchangés hors notions voulues), separation, questions
  (figures) ;
- suisse.html : 12 notions changées, toutes voulues (10 diagr, eq1 ; 12 factor2 ; 13 polyexpr, recip ; 14 asymptotes,
  sphere, tangente ; 15 bases ; 9 angtype, deccomp, fracper). Référence régénérée une fois à la fin
  (`python3 tools/suisse_ref.py`).

Suite complète (120 pages) : verte sauf poids (France fr9, fr11, fr12 : échec connu, plafonds non relevés).
