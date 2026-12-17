# /contenu — attributs de difficulté de la 9e (17.12, MUST 3 « difficulté solide »)

Même travail que pour la 11e le 12.12 (`contenu_attributs11_12-12.md`) : chaque forme servie en 9e lue sur tirages,
attributs corrigés à la main (source « lu »), divergences avec la règle expliquées, déplacements nets seulement quand
une forme est clairement mal classée, contrôle branché sur la suite complète.

## Ce qui est fait

1. **Lecture** : sonde jetable (non commitée), profil 9e Collège, 120 tirages par notion et niveau, 2 énoncés lus par forme
   (avec réponse et pas à pas). Les 766 formes CH9 « auto » sont passées à « lu » (les 36 lues avant le 17.12 gardées telles quelles).
   Conventions propres à la 9e :
   - **géométrie sans figure à données directes = `texte`** (le jeu GEO de la règle, « sans figure ⇒ croquis à chercher »,
     reste réservé aux 11e–12e) ; `a_chercher` seulement quand le croquis ou la mise en équation est vraiment à construire ;
   - `nombres: moins_sympa` pour les décimaux à deux chiffres significatifs et plus, les conversions à virgule, les heures-minutes ;
   - `par_niv` quand une même étiquette sert deux niveaux avec des énoncés différents (TECH partagé).
2. **13 formes déplacées** (listes 9e seulement, `src/riche_9.js`, bloc « 17.12 … déplacements nets » avant l'enregistrement) :

| Forme | Avant | Après | Raison |
|---|---|---|---|
| dec10 par-quel-01 | N3 | N1 | même geste que par-quel (N1), facteur 0,001 : automatisme |
| litelab erreur-ecriture | N3 | N1 | réduire un produit (QCM) : automatisme |
| fracper dix-x | N3 | N2 | 10x − x avec x donné : une soustraction guidée du procédé |
| relrep repere-dist | N3 | N2 | différence d'abscisses de signes contraires (piège du signe) |
| perim piquets | N1 | N2 | tour fermé, intervalles : piège et deux étapes (figure gardée) |
| volpave pave-hauteur | N1 | N2 | inverse : aire de la base puis division (figure gardée) |
| decprob rendu-simple | N1 | N2 | produit puis rendu : deux étapes |
| aire3 maison | N1 | N2 | carré + triangle : deux formules (figure gardée) |
| aire2 tri-piege | N1 et N3 | N2 | même énoncé au N1 et au N3 ; piège hauteur / côté (figure gardée) |
| arith pavage | N1 et N3 | N2 | même énoncé au N1 et au N3 ; PGDC à reconnaître |
| relrep milieu | N1 et N3 | N2 | même énoncé au N1 et au N3 ; écart, moitié, position |
| ulong piste, calc-m | N1 et N3 | N2 | même énoncé au N1 et au N3 ; conversion puis opération |

   Garde-fous vérifiés sur tirages : ≥ 3 formes au N1 (volpave 3, aire2 3), ≥ 4 au N2–N3 (dec10 N3 4, aire2 N3 4, ulong N3 4).
   Descriptions de niveaux (C9) mises à jour. `suisse_ref --voir` : 11 notions de 9college seulement, aucune autre classe ;
   `tests/suisse_ref.js` et `tests/difficulte_exp.js` (CH9) régénérés en conséquence.
3. **Contrôle** : `python3 tools/diff_attr.py CH9 --controle` ajouté à la suite complète (`tools/run_tests.sh`, comme CH11–CH12) ;
   138 divergences connues lues (`tools/diff_attr_connues.txt`).
4. Forme rare découverte au passage : fracper arrondi-per (N2, tirage souvent rejeté), attributs ajoutés (803 formes au lieu de 802).

## Mesures

| | Avant | Après |
|---|---|---|
| Formes 9e lues | 36 / 802 (4 %) | 803 / 803 (100 %) |
| Divergences niveau déclaré / règle | 297 (pré-remplies) | 151 après lecture → **138** après déplacements (toutes lues) |
| Notions avec ≥ 3 vrais N3 | 49 / 49 (attributs automatiques, trompeur) | **35 / 49** (attributs lus) |

## Les 138 divergences restantes, par explication

- **72 × déclaré N2, règle N1** (une étape, données directes) : règle trop grossière pour la 9e — contexte à lire, figure à
  interpréter, nombres moins ronds, une étape qui est le cœur de l'évaluation (agrand facteur, angtri axes, angtype bissectrice…).
  N2 n'y est pas plus facile que le N1 : à garder.
- **57 × déclaré N3, règle N2** (deux étapes sans inverse ni modélisation) : vrais problèmes d'épreuve à deux étapes, mais pas
  « vrais N3 » au sens de la règle ; ce sont eux qui font les 14 notions à < 3 vrais N3 (ci-dessous). Pas de déplacement : ils
  restent les formes les plus exigeantes de leur notion.
- **3 × déclaré [2, 3], règle N1** (agrand perim-k, relrep abs-max, uvol intrus) : doublons N2/N3 d'une étape.
- **3 × déclaré N1, règle N2** (arith ppcm, diagr v27-moy-saut, utemps train) : à décider (voir plus bas).
- **2 × déclaré N3, règle N1** (ordgr partage, quotient) : garde-fou — ordgr N3 n'aurait plus que 3 formes.
- **1 × déclaré N2, règle N3** (fractout capacite, inverse) : N2 acceptable, le N3 de fractout en a d'autres.

## Notions à moins de 3 vrais N3 (14 / 49 ; pas d'invention en masse)

dec10 2/4 (benefice, enchaine) · deccomp 2/6 · decmul 2/4 · fracadd 1/7 (reste-total) · ordgr 2/5 · premiers 2/5 · prio 2/4 ·
reladd 2/6 · symetries 2/5 (axe-repere, centre-repere ; sym-c et v27-sym-axe-h sont exigeants mais à figure, plafonnés N2 par la règle) ·
uaire 2/5 · ulong 2/4 (camion, monte-charge) · utemps 1/11 (hms ; les autres N3 sont des doublons du N2) · uvol 2/6 · valnum 0/5
(substitutions seulement).

## À décider (enseignant)

1. **14 notions < 3 vrais N3** : en écrire 1 à 2 par notion (modèle des épreuves de 9e), en commençant par valnum (0), fracadd et utemps (1) ?
2. **arith ppcm, diagr v27-moy-saut, utemps train au N1** alors que la règle dit N2 : les passer au N2 (N1 resterait ≥ 3 formes) ?
3. **ordgr partage / quotient au N3** (automatismes) : les descendre exige d'abord un vrai N3 de plus en ordgr (garde-fou).
4. Convention « géométrie 9e sans figure = texte » (GEO non étendu à la 9e) : à confirmer.
5. **Suite** : même travail pour la 10e (34 / 753 lues) — non commencé ce soir.
