# /contenu — niveau 3 de 9e (et 10e) durci — 11.12.2026 nuit

Branche `agent/contenu-n3` (depuis `agent/entretien`, non fusionnée, non publiée). Grille : `tools/grille_difficulte.md`
(N3 = plusieurs étapes, problème inverse ou transfert, énoncé à comprendre, papier-crayon). Profils suisses seulement,
aucun fichier `fr_*.js` touché ; ni moteur, ni itemRating, ni gemmes, ni clés m2m-*.

## Méthode
Lecture de vrais tirages N3 de chaque notion (constat confirmé : deux étapes de tête, QCM de vocabulaire, une conversion).
Ordre de préférence : (a) formes légères sorties du N3 (gardées au N1–N2, donc toujours servies) ; (b) énoncés N3 rendus
plus exigeants (contexte à comprendre, « Retrouve… » pour les problèmes inverses, étape de plus) ; (c) N3 neufs modelés sur
les épreuves de 9e (`tools/niveau_910.md`). Mécanique : bloc « 11.12 (/contenu N3) » à la fin de `src/riche_9.js` et de
`src/riche_10.js` (`set` réécrit la liste du N3 en place, `rt` réessaie une forme à tirage contraint). Règle de
`tests/ref_co.js` tenue (≥ 3 techniques et ≥ 4 formes par niveau), TECH complétées, nouvelles formes rattachées aux lignes
« Je sais… » restreintes (FORMES9 / FORMES / FORMES10 de `tools/ref_co.py`).

## Commits
- 7804afc (1/4) arithmétique : multdiv (compte-grand, nb-div-grand), premiers (carre-parfait, grand-facteur-grand),
  divcrit (chiffre-36, deux-chiffres), arith (PGDC et PPMC nus sortis du N3).
- 716323d (2/4) proportionnalité et fractions : prop (prix-decimal, recette-max, autonomie), proptab (tab-inverse,
  coef-inverse), change (retour, taux-cherche), fractout (reste-du-reste, tout-reste, trois-parts), fracsimp (irr-3ch,
  somme-termes).
- 69bdb52 (3/4) géométrie : angtri (ext-iso, quad-parts), angtype (horloge, tour-parts, rentrant), quadri (losange-60,
  trapeze-iso, indices propres), perim (rect-rapport, meme-perim), aire1 (peinture, hauteur-hyp), aire2 (losange-carre,
  para-prix).
- 2f935a7 (4/4) tradexpr (programme-inverse), relrep (repere-aire), solides (prisme-total), uaire (rendement) ; énoncés
  enrichis ; rattachements « Je sais… » ; rectangles gardé au N3 d'arith (ligne 9NO4.05 à 9 formes).
- dccb249 10e : litconv (conv-pieges), carres (terrasse-bordure), affine (deux-points), grandmanq (trap-base).

## Mesures (avant = agent/entretien)
| | sonde : conformes | accord N1 / N2 / N3 | niveaux qui montent | must « Je sais… » ≥ 9 formes |
|---|---|---|---|---|
| 9e | 3/49 → **6/49** | 41/57/13 % → 41/58/17 % | 10/49 → **17/49** | 59/59 → 59/59 |
| 10e | 5/34 → **6/34** | 48/58/22 % → 48/58/23 % | 17/34 → **19/34** | 82/82 → 82/82 |

Niveau N3 estimé moyen des notions traitées : 9e (19 notions) 1,59 → 1,86 ; 10e (4) 1,57 → 1,82.
La sonde reste prudente (étalonnée à 67 % ; elle tasse vers le milieu) : elle ne compte un tirage « 3 » que si deux axes
sur trois sont à 3 (≥ 4 étapes de guide ou ≥ 12 opérations au corrigé ; consigne > 24 mots ; nombres « papier »).
Plusieurs N3 neufs à 3 étapes et énoncé moyen restent estimés 2. Le juge reste la lecture (planche).

Contrôles : `tests/_chk_n3.html` (non commitée) sur 250 graines × 3 niveaux : aucun texte `undefined/NaN`, dernière étape
du guide = réponse, aucun piège égal à la réponse, aucune réponse 0 ou 1 (chiffre-36 : 1 exclu). Pages : ref_co,
difficulte (DIFF_EXP CH9 et CH10 complétées : 19 + 4 notions verrouillées par niveau), suisse (référence régénérée :
changement voulu, 19 notions-profils de 9e et 4 de 10e), revues_eleves (retours 9e et 10e : indices propres à
losange-60 et trapeze-iso), vraisemblance, guides, variete_niveaux, defis9, robustesse, corrige_valeur, enonces, riche910.

## Poids (à signaler)
9e : 1'117 → **1'129 Ko** gzip, plafond 1'133 : **marge 16 → 4 Ko (sous 8 Ko)**. Aucun plafond relevé. C'est pour cela
que la 9e s'arrête à 19 notions sur 49 (≈ 0,6 Ko gzip par forme neuve). 10e : 1'330 → 1'332 Ko (marge 18 → 16 Ko).
Piste pour continuer la 9e : la proposition /entretien « defis.js par classe » (−60 à −90 Ko en 9e–10e).

## Pas fait / à décider
1. 9e, 30 notions non traitées (décimaux du ch. 1, ulong, uvol, utemps, volpave, aire3, fracrep, fracadd, fracper,
   fracconv, valnum, litelab, symetries, isom, ensco, diagr, fctlec, numer, agrand, reladd…) : bloquées par le poids.
   Les déplacements (a) gratuits restants sont rares (techniques à garder au N3).
2. N3 encore légers dans les notions traitées (gardés pour la règle des 3 techniques) : divcrit compte-4/25, premiers
   lequel-premier et recompose, multdiv communs, tradexpr carre-diff, relrep milieu (« entre −6 et −4 »).
3. Sonde : faut-il compter une consigne contextualisée de 20–24 mots ou un problème inverse à 3 étapes comme N3 ?
   (aujourd'hui estimé 2).
4. 10e : rel (bloc A10a, autre portée), repere, rotation, disque, reduire non traités.

## Planche
`~/Projets/5min2maths-presentation/controle/difficulte_9e_n3_11-12/` : `index.html` (9e, 19 notions), `10e.html`
(4 notions) ; 4 questions par niveau avant / après, avis « OK / À revoir » ; copie dans
`~/Dropbox/Projets/5min2maths-presentation/controle/`.

## Suite complète
124 pages, aucun échec (après le dernier commit, build à jour).
