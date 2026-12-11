# /contenu — grille N1–N3 appliquée à la 10e CO puis à la 2e Collège (11.12 après-midi)

Branche `agent/difficulte-10-2c` (master 66a424b + commits), NON fusionnée, non publiée.
Grille : `tools/grille_difficulte.md` (N1 données mâchées, application directe ; en géométrie tout sur la figure ;
N2 données à extraire ou une étape de plus, QCM de reconnaissance permis ; N3 vrai problème, réponse construite, sans QCM,
sans figure en géométrie, 1re étape du pas à pas = plan).

## Méthode
Recomposition par **déplacement de formes** (ctx) entre niveaux plutôt que réécriture :
- 10e : `grille10(id, spec, geo)` (src/riche_10.js, 2e IIFE) ; spec[lv] = « n:ctx1|ctx2 » (forme du niveau n d'avant) ou
  une forme neuve ; N3 : QCM refusé, figure retirée si `geo` (l'élève fait son croquis). `rel` recomposée dans la 1re IIFE.
- 2e Collège : même mécanisme, `grille13` dans l'IIFE commune de src/riche_2c.js (exporté dans C2C13), appelé à la fin de
  chaque chapitre (`@chapitre`) avant `__reg`. Les surcouches MA2 (expo, expfrac, log) enveloppent la base modifiée.

## 10e CO (32 notions + rel)
pythfig, pyth, grandmanq, airelat, polyreg, disque, rotation, repere, voldecomp, vol, echelle, pente, pct, pctvar, vitesse,
carres, rac, racenc, sci, scicalc, fracmul, eq1, eqfrac, eqverif, probeq, distrib, reduire, monomes, litconv, tabval,
affine, rel. Non touchées : fracops, puiss.
Formes neuves (N1 guidés, N3 avec plan) : plan-cm, plan-reel-cm, echelle-lue, membre-gauche, nombre-guide, perim-guide,
angles-guide, eq-choix (QCM N1), aire-L, prog-dev, ab-pos, x2-pos, trois-pos, perim-red, red-trou, mono-volume,
mono-manquant, equiv-trou. Formes TECH rares réintégrées (ref_co) : roue-dist, erreur, a-double (disque), bac (vol),
riz (scicalc), echelle (pyth), dec-deuxparen, carres-deux (eq1), trapeze (probeq).

## 2e Collège (23 notions)
cercle, droitesinter, cart, droites, cercletan, polyfact, polydiv, fracrat, fracetage, homogrec, probrat, modexp, expfrac,
recip, bijection, log, logbase, sinlaw, triaire, trigassoc, trigeq, trigeq2, vecteurs.
Formes neuves : rhs-r2 (cercle), inter-abs, perp-pente, inter-vert (droitesinter), pente-ab (droites), zeros-facteurs, valeur-P
(polyfact), etage-simple (fracetage), robinets-guide, melange-guide (probrat : problèmes N1 avec l'équation donnée).
Indices propres ajoutés à nature (cart) et produit-racines (expfrac, passé au N3) : l'indice général du niveau citait
une forme absente (revues_eleves, retours). tan-droite-h : tirage refusé si un piège écrit la réponse.
Non touchées : decomp, trigfn, trigcercle, valint, ineqgraph, expo, compo, eqrat, homog, polyexpr, ineqpoly.

## Mesures avant → après
| | 10e (CH10) | 2e Collège (CH13) |
|---|---|---|
| notions conformes (sonde) | 6 → 12 / 34 | 6 → 9 / 34 |
| accord N1 / N2 / N3 | 48/58/23 → 48/62/27 % | 38/56/29 → 39/57/32 % |
| niveaux qui montent | 19 → 22 | 17 → 16 |
| bonne bande ≥ 50 % | 8 → 14 | 7 → 9 |
| figures_couv : N3 avec figure | 19 → 0 | 5 → 0 |
| figures_couv : formes N1–N2 sans figure | 85 → 71 | 101 → 101 |

## Figures
**Aucune figure ajoutée ni modifiée** (consigne du 11.12). Figures seulement **retirées** au N3 de géométrie (10e : pythfig,
pyth, grandmanq, airelat, polyreg, disque, rotation, repere, voldecomp, vol ; 2e : droitesinter, cart, cercletan, sinlaw,
triaire, vecteurs). Pas de capture à 360 px nécessaire.

## Planche
`~/Projets/5min2maths-presentation/controle/difficulte_10e_2c_11-12/index.html` (10e) et `2c.html` (2e Collège) :
avant / après, 2 tirages par niveau, règle de la grille sous chaque question « après », OK / À revoir. Copie dans
`~/Dropbox/Projets/5min2maths-presentation/controle/`. Outil : `tools/planche_difficulte.py --regles <json>`.

## Tests
Commits : 0e12d6e (10e), 4f69de6 (outil planche), 9f7d3aa (2e), 98d6ca5 (10e : corrigés complets de x2-pos, mono-manquant,
red-trou sans « 0x » — corrige_valeur ; equiv-deuxsimples, QCM, au N2 et pondéré ×2 ; tests/parcours : formes attendues
déplacées aux niveaux de la grille — losanges pythfig N2, eq1 impossible/indéterminée N3, probeq angles-rect N2, eqfrac
troupeau N3, litconv deux simples distributivités au N2 ; aucun seuil touché).
**Suite complète (124 pages) sur 98d6ca5 : 1 échec, plusdefi** — « 2e : plan du jour pas plus difficile (Mathélo 1746 → 1783) »,
+37 pour un seuil de +40. itemRating ne dépend que de (notion, niveau) : l'écart vient de l'élève simulé retenu (graine 4 → 6,
déjà au niveau 2,97 sans l'option, 2,26 avant). Seuil non touché. Poids : aucun plafond dépassé.

## À décider
- **plusdefi 2e (+37 / +40)** : accepter (le test dépend de l'élève simulé retenu) ou adapter le test (/entretien) ; sans
  la 2e (9f7d3aa) la suite était verte sauf les attentes de parcours corrigées dans 98d6ca5.
- pythfig N1 : 4 formes dont diag-face **sans figure** (pas de figure neuve permise) ; voldecomp N1 sans figure.
- Anciens N3 sans étape « plan » (seules les formes neuves l'ont).
- 2e : pour tenir ≥ 4 formes par niveau (ref_matu), formes remises au N1 : v27-cart-inv, evidence-zeros, div-x2,
  v27-hom-expr, robinet-vidange, bij-canonique, troisieme-angle, parallelogramme (triaire) ; triaire N1 garde aire-isocele
  sans figure.
- Notions encore « à revoir » à la sonde (heuristique) : 10e carres, polyreg, monomes, reduire, scicalc, sci, airelat,
  disque, rac ; 2e cercle, sinlaw, homogrec.
