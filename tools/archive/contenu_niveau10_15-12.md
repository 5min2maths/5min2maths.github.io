# /contenu niveau 10e — 15.12.2026

Branche `agent/contenu` (depuis master 1fa38b53). Grille : `tools/grille_difficulte.md`. Sondes non commitées :
`tests/_niv_10.html` (formes et indices par notion × niveau, `#g=…&ids=…&n=…`), `tests/_niv_10c.html` (nombre de formes),
`tests/_niv_10s.html` (QCM au N3, réponse dans l'énoncé, formes communes N1 et N3).

## 1. Indices propres à chaque forme (20 notions)

agrand, aire3, airelat, decadd, decdiv, decmul, disque, eqverif, fracrep, fracsimp, grandmanq, ordgr, pct, pente, premiers,
racenc, reladd, rotation, solides, voldecomp : **≈ 290 indices de forme** (toutes les formes tirées en 200 graines, N1–N3),
fin de `src/riche_10.js`, `indicesForme(id, …, { seul: 10 })`, morceau **10s** (10e seule : aucun poids en 11e).
Règles : premier pas de la question, sans nombre ni lettre absents de l'énoncé, jamais la réponse, pas de décimale en
chiffres (« dix, cent… », « cent pour cent » quand la réponse pouvait valoir 10 ou 100). Contrôle :
`tests/enonces.html#section=indices`, les 20 notions ajoutées au profil « CH 10e CO » (OK). Sonde 200 graines : 0 forme
avec l'indice général.
En 11e (rappel), ces notions gardent l'indice général (choix de poids ; à décider si besoin).

## 2. Audit de niveau 10e

- eqverif en 11e (rappel) : N2 1 → 4 formes (verif-tous, verif-trouve, verif-combien ouvertes à la 11e, `co: [10, 11]`,
  code déjà chargé), N3 2 → 4 (verif-combien, et forme neuve **verif-frac** : solution fractionnaire donnée, trouver le
  terme constant, 11e seule). N1 reste à 1 forme en 11e (rappel ; les formes de 10e sont dans le morceau 10s).
- Niveaux plats (même forme au N1 et au N3, ou forme de N1 servie au N3) corrigés : decadd (parenthese hors du N1), ordgr
  (somme / difference hors du N3), premiers (premier-inf hors du N3), fracrep (neg-compare au N2 seulement), fracsimp
  (complete hors du N3), solides (pyr-base hors du N3), aire3 (quart-pi3 hors du N3 ; perim-quart sans figure au N3,
  énoncé réécrit pour le croquis), diagr (horaire, angle-fraction et les QCM diag-vf, regles-barres, somme-angles hors du
  N3), fctlec (QCM reco-points hors du N3), fracconv (compare hors du N3), fracper (rang-frac hors du N3).
  Toutes les notions gardent ≥ 3 formes au N1 et ≥ 4 aux N2–N3 (sonde).
- decadd N1 : parenthese retirée → 3 formes, sous le seuil de 4 de tests/ref_co.js (10e) : forme neuve **somme-ronde**
  (« Calcule de tête : 4,7 + 2,4 + 5,3 », regrouper ce qui fait une unité), indice et technique. N1 = 4 formes.
- eqverif : les deux formes ajoutées au N3 de la 11e sont marquées `f.co = [11]` (hors du tirage des autres classes :
  tirages de 10e et de France inchangés, contrôlé par tests/france.html).
- Trivialité : echelle carte-reel à l'échelle 1 : 100'000 (réponse en km = nombre de l'énoncé) → 1 : 200'000.

Restent (relevés, non corrigés) : QCM au N3 pour ensco (classer un nombre), fctlec (reco-graphe, vrai-prop), isom
(compose-nom) — les retirer ferait passer ces niveaux sous 4 formes ; formes communes N1/N3 pour arith (pavage), uvol
(vc-petite, verres, vol-grande), diagr (barres-lire), fracsimp (egales) ; formes « concept » dont la réponse est le nombre
de l'énoncé (agrand angle, rotation rot-mesures : angles et longueurs conservés) ; ordgr verifier (N2) qui donne
l'ordre de grandeur à calculer dans l'énoncé.

## 3. vol (11e) : forme N3 aireprisme-inv remise

Code de `tools/archive/contenu_correctifs_15-12.md` replacé dans `src/riche_11c.js` (avant cylDiam), ajouté au N3 de vol,
technique « aire totale », indice de forme ; triplet 3-4-5 exclu (décision du 15.12 pour les autres formes).

## Poids (gzip, avant le premier écran ; tools/poids.py taille au centième)

| | avant | après | plafond |
|---|---|---|---|
| 10e | 1'336,13 | 1'343,15 | 1'348 |
| 11e tous chapitres vus | 1'493,49 | 1'494,19 | 1'496 |
| 1re Collège tous chapitres vus | 1'603,24 | 1'603,60 | — |
| 9e | 1'130,94 | 1'131,30 | 1'138 |

## Décisions pour l'enseignant

1. Indices de forme de 10e en 11e (rappel) : laissés à l'indice général (poids 11e) — à confirmer.
2. eqverif N1 en 11e (1 seule forme, « Lequel de ces nombres… ») : accepter, ou ouvrir membre-gauche / verif-oui-non à la
   11e (≈ 0,3 Ko en 11e).
3. QCM restants au N3 (ensco, fctlec, isom) : accepter pour ces notions de reconnaissance, ou écrire des formes de N3.
