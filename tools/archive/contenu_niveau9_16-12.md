# /contenu niveau 9e — 16.12.2026

Branche `agent/contenu`, même méthode que `contenu_niveau10_15-12.md`. Sondes non commitées : `tests/_niv_9.html`
(notions à indice unique, nombre de formes, niveaux plats), `tests/_niv_9h.html` (formes de 9e déjà couvertes par un
indice de 10e / 11e / 1re), `tests/_niv_10c.html#g=9`.

## 1. Indices propres à chaque forme (17 notions sur 39)

39 notions de 9e donnaient le même indice à toutes leurs formes (≈ 560 formes). Tout traiter coûterait ≈ 15 Ko gzip en
9e, pour une marge de ≈ 7 Ko : priorité aux notions de calcul et de géométrie les plus tirées.

Traitées (fin de `src/riche_9.js`, `indicesForme(id, …, { seul: 9 })`, morceau **9s** : aucun poids hors 9e) :
ordgr, decadd, decmul, decdiv, premiers, reladd, fracrep, fracsimp, solides, agrand, aire3, decarr, multdiv, perim,
aire1, aire2, symetries. Contrôle : nouveau profil « CH 9e CO » dans `tests/enonces.html#section=indices` (OK : 32
notions à indices de forme, 543 formes, 1'333 tirages).

Restent à l'indice général (22 notions, poids) : prio, arith, diagr, prop, valnum, angtri, decread, deccomp, dec10,
decprob, pow9, tradexpr, fracper, fractout, ulong, uaire, volpave, proptab, change, angtype, ensco, fctlec.

## 2. Audit de niveau 9e

Attention : en 9e, les lignes `set(id, lv, …)` (vers la ligne 2000–2700) remplacent les `add` du début, et plusieurs
compositions sont filtrées par indice (`A9.deccomp[3]`, prio, aire3, pw3, `A9.fracrep`) : ne corriger que les `set`
finaux, sans toucher aux tableaux filtrés par position.

Niveaux plats corrigés (forme de N1 servie au N3) : perim (piquets hors du N3), aire1 (chambre et erreur hors du N3),
agrand (facteur-frac, forme de N1, hors du N3), ordgr (achats hors du N3). Formes après correction (sonde) : perim
6/5/5, aire1 6/5/4, agrand 5/6/5, ordgr 6/6/5, decarr 6/6/5.

Relevés, non corrigés (risque sur les tableaux filtrés par indice, ou niveau qui tomberait sous 4 formes) :
- QCM au N3 : prio (touches, prio-cible), prop (reco), tradexpr (choisir-expr), premiers (lequel-premier), fracrep
  (plus-grande), fracsimp (egales), fracper (compare-per), uvol (intrus), litelab, isom.
- Formes communes N1 et N3 dans plusieurs notions (fracrep encadrer, solides fil-pave, premiers recompose, aire2
  tri-piege) : fracrep est lue par position (lignes 1877 et 2382), à reprendre avec une composition par nom de forme.

## Poids (gzip, tools/poids.py taille au centième)

| | avant (15.12) | après | plafond |
|---|---|---|---|
| 9e | 1'131,30 | 1'136,49 | 1'138 |
| 10e | 1'343,15 | 1'343,15 | 1'348 |
| 11e tous chapitres vus | 1'494,19 | 1'494,19 | 1'496 |

## Décisions pour l'enseignant

1. 22 notions de 9e gardent l'indice général : faute de place (9e à 1,5 Ko du plafond). Les traiter suppose de libérer
   du poids en 9e (travail /entretien) ou d'accepter ces indices généraux.
2. QCM au N3 de 9e (liste ci-dessus) : accepter pour les notions de reconnaissance, ou écrire des formes de N3 ouvertes.
