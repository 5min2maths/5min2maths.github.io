# /entretien poids 16.12 (branche agent/entretien, suite de entretien_poids_15-12.md) — VÉRIFIÉ, prêt à fusionner

## Fait
- Rebasé sur master à jour (180dd8bf, après les fusions lecons, correctifs, app2, contenu et WEEK.visu 2). Seul build.py change (liste JS).
- **Correction** : riche_11b.js remis à sa place d'origine (avant riche_11c.js). Le déplacer changeait l'ordre des clés de RICH
  (eq11, gm3d11, no11, pyth11 après ang11, sys11…), et richChapter (src/riche.js) départage deux banques à égalité par cet ordre
  (`m > n` strict) : élève qui révise autant de notions de deux banques → autre sujet. Coût : 1,3 Ko gzip de gain en moins.
- **Sonde d'équivalence** (jetable, supprimée) : pour chaque clé de chargeur (9, 10, 11, 12–15, 12mp–15mp, FRc, FRl, FR3–FR6,
  FR10–FR12 ; seule, puis + paquets x et v ; plus « tout le code »), morceaux de la classe exécutés dans l'ancien ordre
  (master:build.py) et dans le nouveau, Chromium ; valeur finale de chaque clé de chaque global déclaré au premier niveau
  (fonctions : texte + propriétés ; undefined → "undefined", bug de la sonde du 15.12 corrigé) et ordre des clés.
  **41 cas sur 41 : valeurs identiques** (4'210 à 7'555 clés par cas), aucune erreur JS des deux côtés.
  Ordre des clés changé seulement dans ACTIVE, VAR, VARX, PROB_EXTRA, HINTS_EXTRA (9e : aucun changement) : aucun n'est parcouru
  dans un ordre qui compte (src/ : ACTIVE parcouru seulement pour colonBreak et un Set, engine.js l. 2814–2816 ; HINTS_EXTRA
  recopié par Object.assign dans HINTS, dont l'ordre reste identique ; VAR, VARX, PROB_EXTRA lus par clé).
  Témoin négatif : act_11d.js avant act_ch11c.js + riche_11b.js déplacé → la sonde voit ACTIVE.rac (valeur) et RICH (ordre).
- **Suite complète** (build.py puis tools/run_tests.sh, nice) : 129 pages, aucun échec (poids.html et poids.py ordre compris,
  seance#remed passée du premier coup).

## Poids (Ko gzip, premier chargement / tous chapitres vus ; avant = master 180dd8bf, après = agent/entretien)
| Classe | Avant | Après | Écart | Plafond (reste après) | Tous chapitres vus avant | après | Plafond TV (reste après) |
|---|---|---|---|---|---|---|---|
| nouveau | 669.1 | 668.3 | -0.8 | 737 (69) | — | — | — |
| 9 | 1140.3 | 1134.8 | -5.5 | 1138 (3) | — | — | — |
| 10 | 1346.7 | 1339.2 | -7.5 | 1348 (9) | — | — | — |
| 11 | 1399.3 | 1390.9 | -8.3 | 1460 (69) | 1496.9 | 1488.6 | 1496 (7) |
| 12 | 1492.7 | 1484.3 | -8.3 | 1564 (80) | 1606.4 | 1598.0 | 1606 (8) |
| 13 | 1572.3 | 1564.0 | -8.3 | 1635 (71) | 1644.2 | 1635.9 | 1664 (28) |
| 14 | 1738.4 | 1730.1 | -8.3 | 1763 (33) | 1766.5 | 1758.1 | 1784 (26) |
| 15 | 1862.6 | 1854.3 | -8.3 | 1879 (25) | 1891.8 | 1883.5 | 1900 (16) |
| 12mp | 1469.5 | 1461.2 | -8.3 | 1511 (50) | 1489.2 | 1480.9 | 1528 (47) |
| 13mp | 1453.7 | 1445.4 | -8.3 | 1496 (51) | 1473.4 | 1465.1 | 1514 (49) |
| 14mp | 1830.3 | 1822.0 | -8.3 | 1890 (68) | 1893.6 | 1885.3 | 1909 (24) |
| 15mp | 1954.1 | 1945.8 | -8.3 | 2005 (59) | 2017.4 | 2009.1 | 2024 (15) |
| fr6 | 1271.9 | 1266.4 | -5.5 | 1670 (404) | — | — | — |
| fr7 | 1590.6 | 1582.3 | -8.3 | 1704 (122) | — | — | — |
| fr8 | 1646.3 | 1638.0 | -8.3 | 1735 (97) | — | — | — |
| fr9 | 1708.8 | 1700.5 | -8.3 | 1760 (60) | 1738.9 | 1730.6 | 1775 (44) |
| fr10 | 1974.8 | 1966.4 | -8.3 | 2066 (100) | 2026.9 | 2018.6 | 2058 (39) |
| fr11 | 1965.1 | 1956.8 | -8.3 | 2056 (99) | 1993.2 | 1984.9 | 2032 (47) |
| fr12 | 1973.2 | 1964.8 | -8.3 | 2049 (84) | 2012.0 | 2003.6 | 2050 (46) |

**Les deux dépassements de master sont résorbés** : 9e premier chargement 1'140,3 → 1'134,8 (plafond 1'138, reste 3) ;
11e tous chapitres vus 1'496,9 → 1'488,6 (plafond 1'496, reste 7). Sur master, poids.html échoue sur ces deux chiffres.

## Plafonds (aucun touché) — proposition
Recommandé : **ne rien changer** jusqu'au gel du 20.12 ; le gain (−5,5 à −8,3 Ko) devient de la marge, absorbée d'abord par les
deux dépassements de master. Marges les plus faibles après : 9e 3 Ko, 1re TV 8, 11e TV 7, 10e 9 Ko.
Variante possible (à décider) : baisser de 8 Ko les plafonds des classes qui ont plus de 30 Ko de reste (nouvel élève, 11e, 1re–3e
Collège premier chargement, MP, France), pour que le gain ne soit pas consommé sans qu'on le voie ; 9e, 10e, 4e Collège et les
« tous chapitres vus » serrés inchangés.

## Proposition 1 chiffrée (registres écrasés, NON faite, src/ non touché)
Valeur d'une clé de registre remplacée par un AUTRE objet après sa première écriture (modifications en place non comptées),
classe chargée dans l'ordre de build.py ; texte source non minifié des valeurs écrasées, compressé seul (borne haute ; publié
minifié et compressé avec ses voisins, compter plutôt 50 à 70 % de ces chiffres) :

| Classe | Clés remplacées | Ko bruts | ≈ Ko gzip (borne haute) | Dont GEN / VAR / LESSONS / ACTIVE / PROB_EXTRA (Ko bruts) |
|---|---|---|---|---|
| 9 | 296 | 177 | 45,1 | 36 / 33 / 50 / 27 / 19 |
| 10 | 466 | 304 | 72,2 | 73 / 72 / 61 / 49 / 29 |
| 11 | 502 | 327 | 79,0 | 79 / 75 / 61 / 49 / 42 |
| 12 | 596 | 369 | 89,7 | 105 / 79 / 61 / 49 / 48 |
| 13mp | 640 | 381 | 92,9 | 114 / 81 / 61 / 49 / 47 |
| FR4 | 545 | 336 | 80,9 | 86 / 77 / 61 / 49 / 40 |

Plus gros : GEN.rel (generators.js → ch11_no2.js, 4,4 Ko bruts), GEN.sys3 (gen2.js → ch1c_sys.js), ACTIVE.factor (act_litt11.js →
act_manip2.js), VAR.ordgr / fracconv (variantes.js → ch10_no.js / ch11_no.js), GEN.formule / probeq (gen2.js → ch1c_eq.js).
Ordre de grandeur : 25 à 60 Ko gzip par classe à gagner en supprimant les anciennes définitions (src/, à décider par
l'enseignant ; chaque suppression à contrôler par poids.py ordre, car une ancienne définition peut encore servir à une classe
qui ne charge pas le fichier qui l'écrase).

## Reste
- Fusion dans master par la session principale (build.py seul ; docs/ à reconstruire à la publication).
- Décision sur les plafonds (ci-dessus) et sur la proposition 1 / un fichier par classe (rapport du 15.12).
