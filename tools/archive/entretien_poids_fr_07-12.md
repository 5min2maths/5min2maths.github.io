# /entretien — poids France, pages de test, non-régression suisse (07.12 nuit)

Branche `agent/entretien` (depuis master 8661d69). Aucune publication, docs/ non commité.

## 1. Budget de poids France — allègement sûr appliqué, INSUFFISANT (décision de l'enseignant)

Mesure sur master 8661d69 (build neuf) : la Suisse passe (reste 1 à 3 Ko), la France dépasse davantage qu'annoncé
(la passe lycée FR 2 s'est ajoutée) : fr6 −12, fr7 −16, fr8 −19, fr9 −27, fr10 −9, fr11 −23, fr12 −29 Ko gzip.

Crible (harnais jetable, une page par morceau retiré et par classe française, empreinte de tools/poids.py) :
- 41 morceaux suisses chargés au lycée français : tous changent l'empreinte française sauf les référentiels. La France
  sert réellement les sujets RICH suisses (dec9, aire10, no11, sys1c, poly2c… via richChapter), les leçons actives act_*,
  les défis PROBX de defis_9/910 (le co est posé sur la question, pas sur la fonction), les formes VAR/VARX de variantes.js.
- Les 8 fichiers fr_* entiers servent tous au lycée (et au collège).
- lessons2.js@2 et visu.js@1/2/4 : empreinte identique mais utilisés à l'écran (rappels, boutons Visualise) : gardés.

Retiré (build.py RETIRE_FR_0712) : ref_matu.js et ref_mp.js (France entière), lignes et liens du lycée de REF_FR pour
le collège français (tools/ref_fr.py écrit un morceau « ref_fr.js@1 » : REF_FR.c.push + Object.assign(REF_FR.q) ;
contenu et ordre de REF_FR identiques, vérifié). tools/poids.py ordre : fr6–fr12, tout le code, nouvel élève : empreinte
identique aux sources.

| Classe | Avant | Après | Plafond | Reste |
|---|---|---|---|---|
| fr6 | 1'682 | 1'659 | 1'670 | 11 |
| fr7 | 1'720 | 1'697 | 1'704 | 7 |
| fr8 | 1'754 | 1'731 | 1'735 | 4 |
| fr9 | 1'787 | 1'763 | 1'760 | **−3** |
| fr10 | 2'075 | 2'061 | 2'066 | 5 |
| fr11 | 2'079 | 2'065 | 2'056 | **−9** |
| fr12 | 2'078 | 2'064 | 2'049 | **−15** |
| Suisse, nouvel élève | 734 à 2'004 | identiques (+4 octets gzip, table du chargeur) | | 1 à 3 |

Manque : 3 Ko (3e), 9 Ko (1re), 15 Ko (Tle). Pistes chiffrées dans tools/poids.md § « Budget France ». Aucun plafond relevé.

## 2. comps_cycle et lessondump

- comps_cycle : sources relatives (ordre de build.py) ; le contrôle cherchait les blocs .cyc de l'écran d'avant le 30.11 :
  il contrôle désormais l'écran du référentiel cycle (≥ 4 grands thèmes, compétences, « Me tester », années repliées) → ok.
- lessondump : liste de build.py (sans app, parents, presente) ; sans paramètre, contrôle que chaque leçon a titre, intro,
  règle, exemple (335 ok) ; #9,10… garde le vidage.

## 3. france.html et ref_fr.html alignés sur build.py

Avec les morceaux fr3/fr10/fr12 enfin chargés, france.html a montré :
- un VRAI défaut corrigé (src/fr_act.js, France seule) : « Quelle est la plus grande… (tape la fraction) » proposait des
  fractions réductibles (4/12) : l'élève qui tapait la fraction affichée recevait « Simplifie la fraction ». memeNum et
  cmpDemi ne tirent plus que des fractions irréductibles ;
- des attentes périmées, mises à jour : catalogues suisses (la page chargeait une app suisse incomplète ; empreintes
  reprises sur l'app réelle), Tle (FR_SHOW[12] du 07.12 nuit, À VALIDER), 2nde (pctvar masqué, tauxevol), UPFR (plus
  aucune notion relevée : niveaux propres partout), QCM « moyenne-interp » sans pas à pas (accepté pour un QCM).

## 4. Non-régression suisse avec pièges et indices

tests/suisse.html (dans la suite, ≈ 12 s) remplace la sonde _chhash : 38'808 tirages, pièges (valeur et texte) et
indices compris, comparés à tests/suisse_ref.js (python3 tools/suisse_ref.py, changement suisse voulu seulement).
Essai : un texte de piège de prio modifié → ÉCHEC sur 9 notions-profils (l'ancienne sonde ne le voyait pas).

## Tests

Suite complète (tools/run_tests.sh, 120 pages + poids.py ordre) : verte sauf tests/poids.html (fr9 1'763 > 1'760, fr11 2'065 > 2'056,
fr12 2'064 > 2'049 Ko gzip : plafonds NON relevés, en attente de décision). tools/poids.py ordre relancé seul après le build neuf.
