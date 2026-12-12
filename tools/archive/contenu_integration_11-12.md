# /contenu — intégration difficulté + formes, propositions de difficulté 9e / 10e / 2e Collège (nuit du 11.12)

Branche `agent/integration` (worktree `5min2maths-wt/contenu`), NON fusionnée dans master, non publiée.
Base : `agent/contenu` (difficulté 11e, f2, probaxiomes, varalea) + fusion de `agent/contenu-formes` (formes des « Je sais… » 9e et 10e).
Aucun fr_*.js touché ; ni moteur, ni itemRating, ni gemmes, ni clés m2m-* ; tests/ref_co.js et ref_matu.js NON modifiés.

## Commits
- 6e6e801 fusion : conflits tools/ETAT.md (deux sections gardées) et tests/suisse_ref.js (régénéré par tools/suisse_ref.py :
  48 notions-profils changées, toutes 9college / 10college = formes du lot formes).
- d146091 9e : propositions appliquées (decprob, quadri, fractout, proptab, change, litelab, symetries).
- 62a4d10 10e : propositions appliquées (fracops, vol, voldecomp, monomes, pyth, pythfig, pente).
- a169be9 2e Collège : vecteurs.
- 66fd565 9e : litelab « carre » gardé au N2 (sorti du N3 ; sans lui la ligne 9FA2.01 tombait à 8 formes mesurées).

## Règle des tests tenue, pas assouplie
Après fusion, les propositions faisaient encore échouer ref_co : 9e decprob, quadri, fractout, change (N1 et N3), symetries ;
10e fracops, vol, pente. Les N1 légers du lot formes ont débloqué le reste (9e litelab, proptab ; 10e voldecomp, pythfig, monomes, pyth).
Pour chaque technique sortie du N1, une forme NOUVELLE d'une étape, de tête, garde la technique au N1 :

| classe | notion | forme nouvelle (ctx) | technique |
|---|---|---|---|
| 9e | decprob | rendu-simple (2 ou 3 croissants, billet de 10/20 CHF) | plusieurs étapes |
| 9e | decprob | partage-simple (ruban / planche / corde en n morceaux) | partager |
| 9e | quadri | angle-voisin (angle opposé ou voisin d'un parallélogramme) | angles |
| 9e | fractout | reste-simple (fraction qui reste, 1 − a/b) ; ligne 9NO6.07 | ce qui reste |
| 9e | fractout | tout-unite (le quart d'un nombre vaut 6) ; ligne 9NO6.09 | retrouver le tout |
| 9e | change | taux-inverse-simple (1 EUR = 0,9 / 1,1 CHF, montants ronds) | diviser par le taux |
| 9e | change | compare-simple (livre en EUR ou en CHF, où moins cher ?) | comparer |
| 9e | change (N3) | commission (change + frais fixes) | multiplier (N3 sinon à 2 techniques) |
| 10e | fracops | prio-qcm (quelle opération d'abord ?) | priorités |
| 10e | fracops | carre-simple ((±a/b)²) | étagées, carrés |
| 10e | vol | hauteur-simple (h = V : aire de la base) | retrouver une dimension |
| 10e | pente | horiz-simple (route ≤ 10 %, sentier au-delà) | distance horizontale |
| 2e C. | vecteurs | scalaire-simple (u · v en composantes) | produit scalaire |

Écarts aux diffs proposés : symetries garde l'antécédent (v27-sym-inv) au N1 (même difficulté que l'image ; la distance passe au N2) ;
proptab « complete » au N2 au lieu d'être retiré (forme gardée) ; litelab « carre » au N2 ; vecteurs-n3-0 au N2 (orthogonalité à paramètre).
Énoncés lus sur tirages réels (page jetable tests/_tir.html) : vraisemblance corrigée (pente 50 % sur route → sentier de montagne).
tests/difficulte_exp.js : CH9 (7 notions), CH10 (7), CH13 vecteurs ajoutés ; tests/difficulte.html vert. tests/suisse_ref.js régénéré à
chaque classe (seuls les profils de la classe changent).

## Sonde (python3 tools/difficulte.py ; accord N1 / N2 / N3 ; niveaux croissants)
- 9e : 32 / 18 / 64 %, 17/49 → 32 / 18 / 66 %, 17/49 (44 notions signalées avant et après).
  decprob niveau estimé N1 3,0 → 2,6 ; quadri 1,8/2,1/1,4 → 1,5/2,1/1,8 ; fractout N1 3,0 → 2,5 ; change N3 2,5 → 2,8 ; litelab N3 1,5 → 1,9.
  Faux signal : symetries N1 2,6 → 3,0 (antécédent : énoncé plus long, « Réponds x ; y » compté en mots) ; décimaux et fractions = « papier ».
- 10e : 48 / 13 / 72 %, 19/34 → 50 / 13 / 72 %, 20/34 (20 → 19 signalées).
  vol N1 1,5 → 1,2 ; monomes 2,4/2,2/2,1 → 2,0/1,8/2,1 ; pythfig N1 2,5 → 2,0 ; pente 2,1/1,8/2,8 → 1,7/2,1/2,8 ; fracops N1 3,0 → 2,6 (fractions : faux signal).
- 2e Collège : moyenne inchangée (45 / 24 / 51 %, 13/34) ; vecteurs N1 35 → 60 %, estimé 2,2 → 1,8.

## Must (tools/volumes.py, jesais.py avec JESAIS_VOL du worktree, must.py, sur la branche)
- Formes ≥ 9 par ligne : 9e 59/59, 10e 82/82, 11e 51/66.
- Difficulté conforme (notions non signalées par la sonde) : 9e 5/49, 10e 15/34, 11e 5/30. Planches non validées.
- Attention : jesais.py lit par défaut suivi/volumes.json de MASTER (JESAIS_VOL) : sans la variable, le must d'un worktree affiche
  les anciennes formes (9e 29/59, 10e 38/82).

## Poids (tests/poids.html vert, aucun plafond relevé)
Marge du premier chargement : 9e 9 Ko (lot formes) → 6 Ko après fusion (lot difficulté 11e : fichiers partagés) → 4 Ko ;
10e 11 → 7 → 6 Ko. Les formes nouvelles coûtent ≈ 2 Ko gzip en 9e, 1,4 Ko en 10e. À décider avant tout nouveau lot 9e / 10e.

## Non appliqué
- 1re Collège : le diff s'applique (conflit trivial sur f2), mais 13 notions tombent sous le minimum de ref_matu (ratden, contrex,
  morceaux, sysineq, polyop, inter, optim N3, f2formes N3, f2trois, eqirr, euclide, geocomb, trigrel) : il faudrait une forme
  nouvelle par notion (≈ 13 formes de niveau Collège), pas « simple et sûr » ce soir. lectgraph (commune avec la France) exclue.
- 2e Collège : cart et droitesinter (communes avec la France) ; sysgraph (formes partagées, décision de l'enseignant).

## Planches avant / après (avant = sources de 6e6e801, tests/_avant_int non suivi)
~/Projets/5min2maths-presentation/controle/difficulte_9e_11-12/index.html et difficulte_10e_11-12/index.html (copies Dropbox).

## Suite complète
Une fois (nice, arrière-plan), 124 pages, code 1, 3 échecs :
- tests/parcours.html#section=nickel10_ch8 : le test de thème attendait « echelle-fenetre » et « rando » au N1 de pyth (10e) ; ces formes sont
  passées au N2 par la proposition : test mis à jour (pyth 2), vert.
- tests/revues_eleves.html (retours) : la forme « nature » de quadri (lot formes, maintenant tirée au N1) recevait l'indice général de la
  notion, qui cite les diagonales ; indice propre ajouté, vert.
- tests/plusdefi.html : 9e reste rouge (raison connue : élève simulé au plancher, option en pause par conception ; 5 graines sur 6 rouges
  sur master). Ni moteur ni option touchés : pour /entretien et l'enseignant.
Pages relancées une à une après correction : suisse, ref_co, difficulte, revues_eleves, parcours nickel10_ch8, poids : vertes.
