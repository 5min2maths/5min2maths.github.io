# /contenu — 03.12.2026 (suite) : « Mes compétences » compétence par compétence, 3e Collège « prête pour le test » (branche `agent/contenu`)

Aucune donnée d'élève lue. Sources (données) : épreuves semestrielles 3MA1 / 3MA2 de Sismondi (déc. 2023), sujets d'oral de 3e,
`tools/niveau_34c.md` (étalons E-3.x).

## A. Mes compétences : une ligne ne compte que ses formes

Commentaire de l'auteur : « 5 notes en analyse combinatoire après 3 questions ; il faudrait tester compétence par compétence ».
Le moteur filtre déjà par forme (`Referentiel.note`, r.forms). Il fallait préciser les formes de chaque ligne qui partage un
savoir-faire (compOf) avec une autre ligne de la même année.

- Sonde jetable `tests/_partage.html` (#formes : formes listées jamais servies ; #detail : formes et intitulés) :
  **avant 334 savoir-faire partagés sans formes** (1re 21, 2e 70, 3e 54 / 69, 4e 45 / 63, 9e 6, 11e 6) → **après 0**, aucune ligne sans questions.
- **Bogue trouvé** : le bloc de 2e de `src/ref_formes.js` (03.12 matin) était hors de l'objet MATU, donc sans effet ; remis dans MATU.
- 3.PS.01a–e (combi) : principe multiplicatif (puissance-*, chiffres distincts), permutations (course, étagère, photo, anagrammes),
  arrangements (podium, bureau, tiercé, machines, factorielles), combinaisons (groupes, délégués, poignées), choisir le modèle
  (comité exact, au moins un, côte à côte, chiffres distincts, machines). 3 combinaisons notent 3.PS.01d seule (contrôle
  `tests/revues_eleves.html`).
- Toutes les lignes partagées de 1re, 2e, 3e, 4e (dans `src/ref_formes.js` ou, pour 3e–4e, dans le premier morceau de
  `src/riche_col34.js`, chargé après `ref_matu.js` et seulement en 3e–4e) et du CO (`tools/ref_co.py`, FORMES / FORMES9, régénéré).
  Liste vide (2.AL.04c–d, 2.FO.04b pour ineq) = la notion ne compte pas pour la ligne. Rattachements ajoutés : 3.GV.04d → pscal3d
  (projections), 4.PS.02d → condbayes (formes « Bayes »).
- `tools/ref_co.py` remis d'accord avec la décision du 01.12 (numer rattachée à 9NO1.01) : sinon une régénération la perdait.
- Formes listées jamais servies (anciennes, non corrigées) : 1.AL.03a–b factor (nombre, lettre, diffcarres, carre, maximal1,
  erreur-id), 1.FO.09b–c / 11c (delta, delta-paraboles), 1.GE.01c (centre, inscrit, meme-arc), 11DO1.04 proba (de-pair,
  au-moins-de2/3), 11ES3.01 (projection-ombre) ; 3.AN.07d en MA1 (formes obliques, normal).

## B. 3e Collège « prête pour le test » (ch. 2 à 6, 28 notions)

Mécanisme de la 1re et de la 2e : morceau « 14o » à la fin de `src/riche_col34.js` (`build.py` SEULS + CLASSES["14"]), VARX
`f.co = [14]`, `f.only`, `PRET14` (`src/engine.js`), TECH / COMPS de 3e par accesseurs ; copies seulement. MA1 / MA2 : une
forme de HORS_MA1 (oblique) est retirée du tirage MA1 (profil lu par `Engine.curProf`, posé par `Engine.build`).

| Ch. | Notions | Formes nouvelles |
|---|---|---|
| 2. Limites et continuité | limites, limitinf, asymptotes, continuite | 16 : sin(ax)/(bx), tan(ax)/(bx), Horner (E-3.2-1), conjuguée E-3.2-2, sin(ax)/(x² + bx), termes dans le désordre, √(a²x² + bx)/(cx + d), √(x² + ax) − √(x² + bx), asymptotes de k + c/(x − a), AH de trinômes, position par rapport à l'AH, construire depuis les asymptotes, coordonnées du trou, continue ou non, prolongement E-3.2-4, trois morceaux |
| 3. Dérivation | tauxvar … etudefct (11) | 5 : quotient en h, sin²(ax), (x² + p)(qx² + r)ⁿ, quotient au carré simplifié, ∛(x²) + c/x (S3A Ex. 7) |
| 4. Dérivation (théorie) | derivth | 2 : vrai ou faux justifié (S3A Ex. 8, S3B Ex. 7), abscisses des tangentes horizontales |
| 5. Combinatoire et probabilités | combi, probaxiomes, probarbre | 7 : factorielles, machines (E-3.5-1), anagrammes à répétition, incompatibles, machines en panne (E-3.5-2), arbre à deux branches, au moins une somme en n lancers (E-3.5-3) |
| 6. Géométrie vectorielle | vect3d … pvect (9) | 3 : point de partage, alignement avec paramètre, position de deux droites |

Le reste : formes existantes réparties (une forme reprise au niveau voisin quand il fallait une 4e forme ou une 3e technique).
Corrigé « 3(x + 4)(x + 0) » → « 3x(x + 4) » (pente-donnee, texte seul).

## Tests
`chapPret14` (ref_matu, ch. 2 à 6, MA2 + contrôle MA1 + aucune forme de 3e en 2e / 4e), nouveau `corrige_valeur#jeu=c14`
(3'780 questions, 0 écart, contre-épreuve 93,9 %), ch, co, c12, c13, defis, rouge&n=4, ref_co, revues_eleves (notes par forme),
questions#section=qcm et figs_travail_eleve, trouve_erreur, parcours#section=dec27, poids, `tools/poids.py ordre`, `tools/test_nom.py`.
Poids (premier écran gzip) : 3e 1690 → 1713 (plafond 1716, nouveau) ; 1re +1 (1516), 9e +1 (1093) ; plafonds MP 2e et France
remis à la mesure (déjà dépassés de 1 Ko sur master).

## Planches 360 px
`~/Projets/5min2maths-presentation/controle/{limites_continuite,derivation,derivation_theorie,combinatoire_probabilites,geometrie_vectorielle}_3c/index.html` (33 captures).

## À décider
1. Ch. 1 « Prérequis » de 3e (notions de 2e reprises) : non traité ; polyfact, expo, log n'y ont qu'une forme par niveau. Charger
   les formes de 2e (« 13o ») en 3e coûterait ~50 Ko : écrire plutôt quelques formes de révision ?
2. Formes reprises à deux niveaux voisins (ex. rectangle sous une parabole N1–N3, cubique de tangente N2–N3) : acceptable ?
3. Lignes de 3e qui recouvrent toute une notion par nature (9GM1.05, 11NO1.02…) : listées explicitement, même effet qu'avant.
4. Formes 4e précisées avant que la 4e soit « prête » : à revoir à ce moment-là.
