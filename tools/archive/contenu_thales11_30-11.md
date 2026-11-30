# /contenu — 8. Thalès de 11e « prêt pour le test » — 30.11.2026 (branche `agent/contenu`)

Suite de l'ordre des tests de la classe pilote : après Angles (test 11, 12.03), **Thalès** (test 12, 16.04 ; plan de cheminement
n° 8, théorie §2.5 p. 34–36 = `<classe>/Theorie/chap9.typ` : triangles semblables, rapport des aires k², Thalès,
réciproque, contraposée). Notions du chapitre CO.11C08 : `thales`, `thalesrec` (+ `simil` pour 11GM3.01, rangée au ch. 11).
Aucune donnée d'élève lue.

## Références (niveau)

- **Pas de dossier d'exercices classe pilote sur Thalès** (« à créer ») : à recaler quand il existera.
- **Évaluations « Thalès (1) » et « Thalès (2) » de 11e de l'enseignant** (années précédentes, `~/DATA/Enseignement/…/09 - Thales/Evaluation/`) :
  écrire l'égalité de rapports ; calculer deux longueurs (AE et AC) ; papillons aux lettres variées (O, B, G, C, J ; I, J, K,
  L, M) avec une longueur totale (CG) ; décimaux (1,5 ; 2,5 ; 1,2) ; « les droites sont-elles parallèles ? » avec un point
  au-delà du sommet (AG donné, pas FG) et en papillon ; tour Eiffel (ombre d'un homme) ; profondeur d'un puits.
- Référentiel cycle 11GM3.01–06 ; théorie de 11e.

## Ce qui change (src/ch11_thales.js, bloc « 30.11 » avant `const ALL`)

| | thales | thalesrec |
|---|---|---|
| N1 | + **« quelle égalité de rapports ? »** (choix, triangle ou papillon, lettres variées), **papillon avec figure**, **triangles semblables (angles égaux → côté)** | + **« parallèles ? oui / non / on ne peut pas savoir »**, papillon (longueur nécessaire) descendu du N2 avec figure |
| N2 | + **papillon décimal avec figure** (remplace le papillon sans figure), **ombre d'une personne et d'un édifice (au dixième)**, **aire de triangles semblables (k²)** | + **point au-delà du sommet (somme, puis rapports)**, **papillon décimal oui / non** |
| N3 | + **longueur totale dans un papillon (CG = CO + OG)**, **profondeur d'un puits (figure)** | papillon-BC avec figure |

Figures nouvelles (`thf`) construites à partir des valeurs, lettres tirées parmi 6 jeux (A D B E C, S M R N T, O E F G H,
I J L K N, P U V R S, F E B A C) ; droites non parallèles dessinées non parallèles. TECH thales (4 techniques), thalesrec (3) ;
COMPS = difficulté. **Bug corrigé** : les formes « compter » (N1) et « compter-decimaux » (N3) n'étaient jamais servies (le
décompte coïncidait avec une donnée : refusées au tirage) → `shownOk`.

## Jour J

`tools/ref_co.py` : 11GM3.01–06 sur les notions entières + **FORMES** par compétence (11GM3.01 : simil + « semblables »,
« semblables-aire » de thales ; avant : thales@1, n'importe quelle forme). Test complet : 6 questions, une par compétence.
`tests/ref_co.js` : contrôle Thalès (compétences au chapitre, une question par compétence, ≥ 3 techniques et ≥ 4 formes par
niveau, toute forme de TECH servie).

## Sujet de préparation (`RICH.thal11`)

+ « Deux longueurs » (format de l'évaluation : égalité de rapports, puis deux longueurs, figure aux lettres variées) et « Le
papillon » (deux longueurs + longueur totale). Les 5 exercices et 2 raisonnements précédents sont gardés.

## Contrôles

Sonde `tests/_th11.html` (600 tirages par notion × niveau) : réponses acceptées, pas à pas jusqu'à la réponse, pièges ≠
réponse, aucune trivialité nouvelle ; figures 100 % en thales N1 / N3, thalesrec N2 / N3. `tests/ref_co.html` vert.
Planche : `~/Projets/5min2maths-presentation/controle/thales_11e/index.html`.

## À décider (enseignant)

1. Triangles semblables (angles égaux, aires k²) mis dans la notion Thalès (théorie de 11e §2.5) : d'accord, ou les laisser à
   « Homothéties et similitudes » (chapitre 11) ?
2. « Parallèles ? » en choix (oui / non / on ne peut pas savoir) : suffisant pour la rédaction réciproque / contraposée, ou
   faut-il une forme où l'élève tape les deux rapports ?
3. Ombre d'une personne : réponse au dixième (l'évaluation de l'enseignant arrondit-elle au mètre ?).
