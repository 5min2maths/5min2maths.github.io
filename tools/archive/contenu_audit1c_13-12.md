# /contenu — audit de la 1re Collège, passage 1 sur 2 (13.12)

Mission (ETAT, file des agents du 13.12, item « 0 AUDIT 1re Collège ») : profil CH 12 college (clé CH12). (a) reclassement
et attributs de toutes les formes ; (b) vrais N3 (MUST 3 de tools/must.py) ; (c) volume des 7 lignes « Je sais… » à 3–5
formes. Branche agent/contenu (non fusionnée), aucune publication.

## A. Attributs et reclassement

- **605 formes CH12 lues** (3 tirages chacune, source « lu », notes dans tools/diff_attr.json), puis les formes neuves des
  notions de 1re lues à l'écriture : **632 formes, 0 sans attributs**.
- GEO de la règle étendu à la géométrie de 1re (euclide, exactes, geocomb, trigo, trigexact, droitesrem : R6).
- Divergences règle / niveau (forme × niveau) : **250 → 188** après les cas nets (160 formes, toutes lues ; liste connue
  réécrite, `--controle` CH12 branché dans tools/run_tests.sh à côté de CH11).
- Cas nets appliqués (37 lignes add de src/riche_1c.js, une de src/ch1c_arg.js, chacune datée) : géométrie N3 sans figure
  (N3S : la figure est retirée au N3, croquis — trigo, euclide, exactes, geocomb, trigexact, droitesrem) ; échanges de
  niveaux (trinfact carreCoef ↔ evidenceTrinome, ineqfrac, trigrel) ; déplacements dans polyop, ensembles, tradalg,
  contrex, lectgraph, modaff, interpar, eqirr, eqspec, droitesrem, euclide ; contraposée à trous N3 → N1 (grille
  démonstration : N1 = compléter une démonstration à trous).
- 3 exceptions R1 écrites (champ `exception`, comme la carte 8 de la 11e) : exactes diag-rect, ratden conjugue, trigexact sin60.
- Catégories des 188 divergences restantes : N1 à deux étapes ou avec piège (58), N3 « trop simple » (43), R9 enchaînement
  non guidé (31), N2 qui seraient des N3 (21), N2 à une étape (15), N3 avec graphique (11), N3 QCM (6), R1 (3).
- tools/must.py : la règle était appelée avec la clé complète au lieu de l'id de notion (R6 ignorée dans le compte des vrais
  N3) ; corrigé (la 11e reste 30/30).

## B. Volume des 7 lignes (≥ 9 formes, ≥ 3 par niveau)

| ligne | avant | après | N1 / N2 / N3 | nouvelles formes |
|---|---|---|---|---|
| 1.AL.02b reconnaître une identité remarquable | 3 | 11 | 5 / 3 / 4 | idrem carre-k (N3, k du double produit) ; rattachées : factor diffcarres-inv, diffcarres2, maximal, maximal-carre, binome-identite, cube, idrem completer-carre |
| 1.GE.01e justifier un calcul d'angle | 3 | 10 | 4 / 4 / 3 | trou-paralleles, trou-cercle, trou-thales, trou-isocele (N1 démonstrations à trous) ; justif-ordre, justif-reciproque (N2) ; justif-plan (N3) |
| 1.GE.01a angles opposés, alternes, correspondants | 4 | 11 | 4 / 4 / 3 | para-zigzag, trapeze-x (N3 sans figure) ; co-internes, alternes-externes (11e, N1 sur la figure) ; rattachées : para-triangle, para-iso, paralleles-ou-non |
| 1.GE.03a triangles semblables et rapport | 5 | 11 | 4 / 4 / 3 | semblables-cotes (N2), semblables-angles, semblables-emboites (N3 sans figure) ; rattachées : hom-kneg, homothetie, hom-repere |
| 1.GE.06a hauteur ou distance avec un angle | 5* | 11 | 3 / 4 / 4 | elevation, cerf-volant (N1 figure) ; depression (N2) ; rattachées : panneau-route, rampe-norme |
| 1.GE.06b pente et angle | 5 | 10 | 3 / 3 / 4 | trigo panneau-route, comparer-pentes (N2) ; rampe-norme, deux-pentes (N3 sans figure) ; rattachée : trigo route |
| 1.GE.06c triangles rectangles dans une figure | 5 | 10 | 4 / 3 / 3 | rattachées : geocomb losange, cerf-volant, trapeze, losange-aire, trapeze-diag |

\* 6 formes listées, 5 servies au moment de la mesure. Comptes ci-dessus : 60 tirages par niveau ; tools/volumes.py
(30 tirages, borne basse) peut en manquer une : marge d'au moins une forme partout (10 ou 11).
Liens : REF_MATU.q de riche_1c.js prend toutes les notions de 1.GE.01e (angles, plus seulement @23) et ajoute trigo à 1.GE.06b.
Contrôle : réponses jamais lisibles dans l'énoncé (démonstrations à trous : la mesure demandée n'apparaît pas ailleurs) ;
leurres jamais valables (justif-plan : ISO et, pour Thalès, CEN exclus) ; ordre unique (justif-ordre sans la chaîne
« parallèles », dont deux étapes sont indépendantes). Figures : seulement FIG.trigTriangle existant (elevation, cerf-volant),
la valeur cherchée marquée « ? » ; aucune figure neuve.

## C. Vrais N3 (déclarés N3 ET classés N3 par la règle)

**14 → 32 notions sur 42** (avant : 14 ; cas nets : 18 ; puis 19 formes neuves, presque toutes des problèmes inverses) :
transf 0 → 3 (axe-point, abs-param, deux-images) ; factor2 0 → 3 (groupement-param, zeros-poly, aire-rect) ; polyop 1 → 3
(identite-param, coef-produit) ; trigexact 2 → 3 (iso-120, sans figure) ; 2 → 3 : ensembles (inter-param), absval
(abs-inverse), eqspec (param-ab), affzero (zero-param), sysineq (sys-param), eqirr (param-solution), ineq (ineq-param),
inter (autre-point), interpar (hyperbole-autre), trinfact (zeros-point). Tous : premier pas « Plan : … », pièges, pas de QCM.
Manquent encore (10) : bicarre 1, eq3 1, f2 1, f2formes 1, fimg 2 (pas de liste L12 : formes de GEN), graphefct 1,
implication 0, lectgraph 0, racinv 1, trigrel 1.

## D. Corrections au passage

- euclide hauteur-segments et e83 : hauteur à 6 décimales (7,058824 cm avec 8-15-17) → triplets à hypoténuse 13 et 17
  écartés pour ces deux formes.
- tests/parcours.html n° 22 : 1.AL.02b avait une seule forme d'idrem ; le test vérifie maintenant que le filtre garde
  ses formes (completer…) et exclut coef.

## Mesures

- Sonde `tools/difficulte.py CH12` (20 tirages par niveau, heuristique) : **10 → 13 notions conformes sur 42** ; accord moyen
  N1 / N2 / N3 : 40 % / 59 % / 35 % ; niveaux qui montent 18 / 42. Les écarts restants recoupent les cartes 1 (N1 à deux
  étapes : trigo, exactes, polyop, ratden « N1 souvent estimé 3 ») et 3 (lectgraph, implication, ensembles, sysineq « N3
  faisable de tête »). Détail : suivi/difficulte/CH12.md.
- tools/must.py --court, 1re Collège : formes ≥ 9 : 70 % → 80 % ; classement 632/632 relu, 160 exceptions ; vrais N3 14 → 32/42.
  11e inchangée (703/703, vrais N3 30/30).
- `tools/diff_attr.py CH12 --controle` : 631 formes servies avec attributs, 159 divergences connues, aucune nouvelle.
- tools/volumes.py (30 tirages) : 1re, 0 niveau à moins de 3 formes sur 228 ; 1 172 formes.
- tests/suisse_ref.js régénéré (notions-profils touchés : 1re et implication 13–15college après le déplacement de la
  contraposée à trous de src/ch1c_arg.js).
- Suite complète : verte (128 pages) au dernier commit.

## À décider (planche controle/audit_1c_13-12, 10 cartes)

1. N1 de 1re à deux étapes (58 cas) : garder au N1 en 1re ? 2. morceaux tarifinv-* au N1. 3. Graphique de fonction au N3
(lectgraph sans vrai N3 possible avec la règle actuelle). 4. factor2 « factorise au maximum » (R9). 5. implication : quel N3 ?
6. justif-plan au N3 (choisir 2 propriétés parmi 5). 7. Rattachements (compte double). 8. Nouvelles formes (exactitude).
9. Portée : 34 notions de 11e servies en 1re hors contrôle. 10. Touche de calculatrice au N1.

## Reste pour le passage 2

- Les 12 lignes à 6–8 formes (non commencées) ; tools/volumes.py en compte 16 sous 9 (dont 4 lignes de trigonométrie à 6–8).
- 10 notions sans 3 vrais N3 (liste en C) ; lectgraph et implication dépendent des cartes 3 et 5.
- Portée (carte 9) : attributs des formes de 11e servies en 1re (angles, simil, idrem, factor, thales…), dont les 15 formes
  neuves de ce passage (attributs lus ci-dessous, hors diff_attr.json pour ne pas fausser le compte des 42 notions).
- interpar delta-paraboles presque jamais tirée (old() rate ~119 fois sur 120).

### Attributs des formes neuves des notions de 11e (à reporter au passage 2)

- angles|alternes-externes : N1, données figure, méthode donnee, 1 étape(s), tete
- angles|co-internes : N1, données figure, méthode donnee, 1 étape(s), tete
- angles|trou-isocele : N1, données texte, méthode donnee, 1 étape(s), tete
- angles|justif-ordre : N2, données texte, méthode donnee, 2 étape(s), tete
- angles|justif-plan : N3, données a_chercher, méthode a_trouver, 2 étape(s), tete
- angles|justif-reciproque : N2, données texte, méthode a_trouver, 1 étape(s), tete, QCM, piège
- angles|para-zigzag : N3, données a_chercher, méthode a_trouver, 2 étape(s), tete, piège
- angles|trapeze-x : N3, données a_chercher, méthode a_trouver, 3 étape(s), papier
- angles|trou-cercle : N1, données texte, méthode donnee, 1 étape(s), tete
- angles|trou-paralleles : N1, données texte, méthode donnee, 1 étape(s), tete
- angles|trou-thales : N1, données texte, méthode donnee, 1 étape(s), tete
- idrem|carre-k : N3, données texte, méthode a_trouver, 2 étape(s), tete, inverse, piège
- simil|semblables-angles : N3, données a_chercher, méthode a_trouver, 3 étape(s), papier, piège
- simil|semblables-cotes : N2, données texte, méthode donnee, 2 étape(s), papier, piège
- simil|semblables-emboites : N3, données a_chercher, méthode a_trouver, 2 étape(s), papier, piège
