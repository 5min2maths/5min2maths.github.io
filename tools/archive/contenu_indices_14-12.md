# /contenu — un indice par forme (synthèse b4), 14.12

Branche `agent/indices` (depuis c55ad1d), non fusionnée. Classes du MUST d'abord : 11e CO, puis 1re Collège.

## Mesure (sonde `tests/_indices.html`, non suivie ; 40 tirages par notion et niveau)

| | avant | après |
|---|---|---|
| 11e CO : formes à indice générique (texte de notion, ou même indice pour toutes les formes du niveau) | 843 / 1196 (70 %), 74 % des tirages | **0 / 1196** |
| 11e CO : niveaux à ≥ 2 formes et un seul indice | 99 | **0** |
| 11e CO : indices qui contiennent la réponse | 3 | **0** |
| 1re Collège : formes à indice générique | 1028 / 1205 (85 %), 87 % des tirages | **250 / 1205 (21 %)**, 17 % des tirages |
| 1re Collège : niveaux à un seul indice | 175 | 39 |
| 1re Collège : indices qui contiennent la réponse | 15 | **0** |
| indices citant un nombre ou un point absent de l'énoncé (valeur figée d'un autre tirage) | nombreux (11e) | 0 (11e : 1 faux positif, « 2 et 5 ») |

| 10e CO (8 notions : diagr, echelle, affine, fctlec, litconv, litelab, repere, tabval) | 1079 / 1238 (87 %) | 911 / 1238 (74 %) |
| 2e Collège (11 notions : expo, log, logbase, poly…, trig…) | 487 / 528 (92 %) | 329 / 528 (62 %) |
| 3e Collège (combi, ineqfrac, probaxiomes, asymptotes) | 465 / 475 (98 %) | 406 / 475 (85 %) |
| 4e Collège (appllin, bases, geoesp, matrices, syslin, translin) | 367 / 367 (100 %) | 275 / 367 (75 %) |
| France 6e (fractout, mediatrice, prop, symetries, motifs, ratio) | 579 / 601 (96 %) | 524 / 601 (87 %) |
| France 5e | 867 / 1030 (84 %) | 788 / 1030 (77 %) |

Sources des indices de la 11e après : question 22, indicesForme 843, HINT_VAR 331, notion 0.
Sources de la 1re après : question 9, indicesForme 778, HINT_VAR 168, notion 250.

## Fait

- **Mécanisme** : `indicesForme(id, { forme: indice | (q, profil) => indice }, options)` (src/generators.js), lu par
  Engine.build (src/engine.js) entre l'indice écrit dans la question et HINT_VAR. Les indices sont **dans le fichier du
  générateur**, à côté des formes (en fin de morceau). Clé « forme@niveau » possible. Options : `des: 11` (à partir de la
  11e suisse, morceaux 11s), `seul: 11` / `seul: 12` (morceaux 11o / 12o, une seule classe), `sys: "CH" | "FR"`. Hors de son
  champ, le bloc rend la main à l'indice enregistré avant lui (aucune différence entre sources complètes et segments publiés :
  tools/poids.py ordre).
- **11e CO complète** : 843 indices (notions de 11e de ch11_no, ch11_no2, ch11_litt, ch11_gm, ch11_ang, ch11_thales,
  ch1c_eq, ch1c_sys, perco, ch11_rep3d, riche_11c).
- **1re Collège** : 528 indices (un bloc en fin de src/riche_1c.js, `seul: 12`).
- **Deuxième lot** : 10e (145 indices, fin de src/riche_10.js, `seul: 10`), 2e Collège (158, fin de src/riche_2c.js, `seul: 13`),
  3e Collège (63, fin du morceau 14o de src/riche_col34.js, `seul: 14`), 4e Collège (71, fin de src/riche_col34.js, `seul: 15`),
  France 6e–5e (71, fin de src/fr_college.js, `sys: "FR"`).
- **Indices faux corrigés** (classe de défaut cherchée partout) : valeurs ou lettres figées d'un autre tirage (Thalès,
  réciproque, affine, litecr, probeq, eqfrac, factor, sysprob…), indice qui ne correspond pas à la question posée
  (débit : « divise » quand on demande un volume ; périmètre d'un triangle traité comme un rectangle ; conversion d'aire
  traitée comme un volume ; « système donné » quand il ne l'est pas ; méthode demandée ≠ méthode décrite), lettre de
  l'énoncé changée (« termes en y », « facteur x », « avec m »), contexte changé (« chansons » pour des livres), « 10 ou 100 »
  (réponse) dans un indice de puissances (HINT_VAR, engine.js).
- **Contrôle automatique** : tests/enonces.html, section « indices » (suite rapide ; toutes les sources, France et MP comprises). Profils complets 11e CO et 1re Collège, et notions traitées de 10e, 2e–4e Collège, France 6e–5e :
  (1) pas de texte de notion, (2) pas un seul indice pour toutes les formes d'un niveau ; tous profils (10e, 1re MP, France 3e
  et 2nde, où les mêmes noms de formes servent aussi) : (3) pas la réponse, (4) pas de nombre ou de point absent de l'énoncé,
  (5) pas de lettre absente de l'énoncé (« en y », « facteur x »…), lettres schématiques entre guillemets permises.
  Profils : 11e CO, 1re Collège, 10e CO, 2e–4e Collège, 1re MP, France 6e, 5e, 3e, 2nde.
- tests/revues_eleves.html (section retours, table HINT_MARKERS) : 21 indices de forme reformulés (« terme du milieu » → « terme
  central / terme en x », « la tangente » → « tan », « correspondants ») pour ne pas citer une forme absente de la question.
- Suite complète finale : 129 pages, seul échec **poids 9e (1134 > 1133 Ko), déjà présent sur c55ad1d** (la 9e ne charge aucun indice de cette branche).
- Références suisse et France régénérées : **tirages identiques** (empreinte sans les indices comparée avant / après sur les
  39'168 tirages suisses et les tirages France), seuls les indices changent.

## Reste

- **233 indices de 1re prêts mais non appliqués** (plafond de poids, voir décision) : tools/archive/indices_1re_en_attente_14-12.txt
  (factor2, ineq2, polyop, optim, morceaux, sysgraph, sysineq, implication, contrex, tradalg, ensembles, modaff, transf).
- Préparés, non appliqués : 9e (72 indices, tools/archive/indices_9e_en_attente_14-12.txt), car la 9e dépasse déjà son plafond de
  premier chargement (1134 > 1133 Ko, sur c55ad1d). Les autres notions de 10e, 2e–4e Collège et France restent à l'indice de notion.
- HINT_VAR (table centrale de engine.js, 331 entrées en 11e) reste : à redistribuer dans les fichiers des générateurs plus tard.
- Échecs **déjà présents sur c55ad1d** (pas de cette branche) : poids 9e (1134 Ko > plafond 1133) ; « ucomp-2 sans piège »
  (pas_a_pas, 62 cas) et références suisse / France : règle « pièges de même valeur retirés » de finalize, annulée dans un
  commit à part (b5759d5, comme bc35c3e sur agent/contenu, à la demande de la session principale).

## Décisions pour l'enseignant

1. **Budget de poids** : « 12, tous chapitres vus » est à 1591 / 1592 Ko (reste 1), « 11, tous chapitres vus » à reste 2.
   Les 233 indices de 1re restants coûtent ≈ 5 Ko gzip. Relever ce plafond, ou charger les indices à la demande (paquet
   séparé, comme les visualisations) ? Aucun plafond n'a été relevé.
2. Les indices des formes partagées par la France et la MP (mêmes noms de formes) viennent des blocs 11e (`des: 11`) :
   relus sur France 3e, 4e, 2nde et 1re MP (4 défauts trouvés et corrigés), contrôlés automatiquement ensuite.
