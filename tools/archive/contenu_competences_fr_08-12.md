# /contenu 08.12 — vision par compétence, phase 1 FRANCE (collège 6e → 3e)

Branche agent/contenu (base master ef20eec), non publiée. Commits : 6e 4fe6410, 5e 99280d7, 4e e978f2a, 3e 4d702bb (+ ce rapport et ETAT).
Aucun changement suisse : fichiers touchés = src/fr_act.js (morceaux fr6, fr5, fr4, fr3), src/fr_college.js (intitulés courts de 6e),
src/ref_formes.js (partie France, paquet frx). tests/suisse_ref.js non régénéré.

## Mesure (tools/volumes.py, compétences : à préciser / < 3 formes / sans question)

| classe | avant (ef20eec) | après (4d702bb) | formes (plan) |
|---|---|---|---|
| FR 6e | 72 / 0 / 13 | 0 / 0 / 11 | 553 → 561 |
| FR 5e | 105 / 0 / 34 | 0 / 0 / 22 | 966 → 1002 |
| FR 4e | 22 / 5 / 15 | 0 / 0 / 13 | 1004 → 1030 |
| FR 3e | 9 / 2 / 13 | 0 / 0 / 12 | 1112 → 1111 |

Classes suisses, MP et lycée français : lignes identiques avant / après.
3e : 1112 → 1111 parce que des formes listées mais jamais servies ont été retirées des listes (voir plus bas).

## Méthode
- Liens écrits par classe dans un bloc « liens compétence → formes » de son morceau de src/fr_act.js, sur le modèle des blocs du lycée :
  - `F[code] = { notion: [ctx…] }` ;
  - `Q[code]` = notions ajoutées à un attendu ;
  - `[]` = notion rattachée par le référentiel, mais dont aucune forme ne travaille l'attendu.
- Les entrées 4e/3e déjà présentes dans REF_FORMES.FR (src/ref_formes.js) y restent, corrigées sur place.
- Contrôle par tirages (Engine.make, profil FR de la classe, 400 graines par niveau) :
  - chaque forme listée est servie à la classe ;
  - chaque attendu garde au moins 3 formes ;
  - aucune « à préciser ».

## Formes nouvelles (36)
- **6e (8)** :
  - graduee-placer (fraction à placer, unité partagée en k·f) ;
  - ranger-fractions ;
  - nature-fraction et nature-compte (entier / décimal / non décimal) ;
  - circonscrit-perimetre et circonscrit-concours (EG.18) ;
  - pas-proba et certain-impossible (DP.05).
- **5e (22)** :
  - relrep : abscisses-opposees, plus-loin-zero, paires-opposees, compte-negatifs, compte-positifs, vocab-signe ;
  - pow9 : cube10-calcul, cube10-volume ;
  - factor : produit-decomp ;
  - quadri : para-definition ;
  - proba : chance-comparer, chance-urne, issues-compte, vocab-proba ;
  - prop : nuage-intrus, nuage-coef ;
  - angtype : equerre-somme, equerre-diff ;
  - angtri : nature-triangle ;
  - eq1 : quotient-decimal ;
  - deccomp : graduee-pas, graduee-placer-dec.
- **4e (4)** :
  - prop : formule-antecedent et formule-coef (PF.03 « utiliser une formule » : il n'y avait qu'une forme) ;
  - premiers : pb-sachets (plus petit diviseur premier) et pb-rectangle (nombre premier = pas de rectangle), pour NC.21 (il n'y avait que bouquets).
- **3e (2)** :
  - proba : freq-estimer (estimer une probabilité par la fréquence observée, DP.05) ;
  - ucomp : unite-resultat (unité d'un résultat de grandeur composée, GM.05).
- Contextes français, en euros ; pas de réponse 0 ou 1 ; réponse jamais lisible dans l'énoncé (le moteur l'écarte).

## Points de lecture
- **4e.EG.07** (« met en œuvre et écrit un protocole de construction ») :
  - seul le contrôle d'un angle droit y est rattaché (pythrec : cadre, menuisier, etagere) ;
  - les calculs de Thalès, Pythagore et cosinus vont à **EG.10** (« déterminer des grandeurs ») ;
  - les réciproques et les erreurs vont à **EG.11** (« mène des raisonnements », auparavant sans question).
- **3e.EG.08** (raisonnements) est rattaché de la même façon : thalesrec (contraposée, papillon oui/non…), erreurs de Thalès et de trigonométrie, rot-conserve.
- **4e.NC.24** (équivalence de programmes) est rattaché à progcalc : prouver-egal, prouver-constant, expression.
- **4e.NC.07 et NC.10** reçoivent sci (comparer ; tailles d'objets des sciences). NC.10 n'a plus « partage » (de l'argent, pas une autre discipline).
- **4e.NC.14** reçoit les problèmes de fracmul. NC.13 garde les calculs (inverse, produit, quotient…).
- Formes listées mais jamais servies, retirées des listes :
  - 4e : comparer-coef, essence, produit, au-moins-* ;
  - 3e : factor cube, fimg image-racine et compose, affine f-sup-g-droites, gquot verre-bijou, simil hom-image, hom-centre, hom-neg, hom-trouve-centre, proba tombola en DP.04.
- 5e : repere est écarté (`[]`) en NC.24, EG.01–03 ; prop en NC.42, PF.03–04 ; perim en NC.59. 6e : prop écarté en PF.04.

## Compétences sans question : tri
**Rattachées avec des formes existantes** :
- 6e : EG.18, EG.21 ;
- 5e : NC.17, NC.29, NC.65, DP.10, DP.13, PF.07, PF.10, EG.14, EG.26, EG.30, EG.35, EG.40 ;
- 4e : NC.24, EG.11 ;
- 3e : EG.08.

**Saisissables, à écrire (liste)** :
- 6e PI.01, PI.03 (lire un algorithme, un script de déplacement) ;
- 5e :
  - NC.08 (sens des opérations : choisir l'opération) ;
  - NC.66 (contre-exemple : seule eqverif « contre-exemple » existe, déjà prise par NC.61) ;
  - DP.05 (choisir une représentation) ;
  - EG.07, EG.08, EG.10 (perspective, patrons : figures nécessaires) ;
  - EG.32 (médianes : définition) ;
  - PI.02, PI.04, PI.05 ;
- 4e : EG.06 (patron et perspective de pyramide et de cône, figures nécessaires), EG.09 (translations dans des frises, figures), PI.05 et PI.06 (lire un script avec condition, boucle ou variable : « que vaut la variable à la fin ? ») ;
- 3e : EG.04 (représentations des solides, figures), EG.06 (rotations et homothéties dans des rosaces, figures), PI.05 et PI.06 (comme en 4e).

**Non saisissables (activité, construction, logiciel)** :
- 6e : NC.29 (graduer), NC.38 (inventer), DP.01–03, EG.10, EG.13, PI.02, PI.04 ;
- 5e : NC.67, DP.01, DP.04, EG.09, EG.15, EG.27, EG.33, EG.38, PI.01, PI.03, PI.06, PI.07 ;
- 4e : EG.02 (construire un agrandissement), PI.01–04, PI.07–10 ;
- 3e : PI.01–04, PI.07–10.

## Remarques à reporter
- **5e, proba** : un contexte suisse est servi en France (mot « GENEVE »). Il vient d'un générateur commun : changement commun, non fait ici (séparation stricte).
- **3e, ucomp « erreur »** : toujours « 45 km/h × 3,6 », même énoncé à chaque tirage (variété faible).
- **4e.PF.06** (« représente la dépendance par un graphique ») : rattaché à des lectures de graphique (lg-prop, lg-depart, lg-duree). Tracer un graphique n'est pas saisi.

## Tests
- Pages ciblées (après build.py) : france, separation, suisse (sans régénérer suisse_ref.js), ref_fr, recalcul_fr, enonces, variete_niveaux : vertes. separation avait signalé 5e prop@2 à 2 techniques (les nuages de points ajoutés en 5e diluaient le retour à l’unité) : niveau 2 rééquilibré (nuage-coef au niveau 1 seulement, retour à l’unité de 6e ajouté).
- tools/poids.py ordre : ok (toutes les classes, empreinte identique aux sources).
- Suite complète : un seul échec au premier passage, revues_eleves (retours) : un piège de fracconv « compare3 » (6e, forme existante) donnait la réponse (« 92 % = 0,92 »), visible en 4e avec le nouveau tirage. Corrigé (« 92 % = 92 ÷ 100 »). Second passage (b55acc6, après build) : 120 pages, un seul échec, parcours#section=niv10 (Suisse, 10e valnum : « quot-rel 4 < 5 » sur 60 tirages NON graînés, Engine.make sans graine). Ce n'est pas lié (aucun fichier suisse touché) ; la page relancée seule deux fois est verte. Test aléatoire à graîner : pour /entretien.
- Plafonds : aucun relevé.
