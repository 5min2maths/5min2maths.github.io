# /entretien poids 17.12 : code mort retiré, 9e repassée sous son plafond — branche agent/entretien

Point de départ (master a3c6dc33) : `tests/poids.html` échouait, 9e premier chargement 1'139,5 Ko gzip > plafond 1'138.
Plafonds NON touchés. Contenu servi identique (preuves ci-dessous). build.py non touché.

## Ce qui a été retiré (2 commits)

- **Lot A (68903107) : leçons copiées puis remplacées partout.** `lessons.js` copie `LESSONS_EXTRA` dans `LESSONS`
  (`L_(...v)`), puis `lessons2.js` (code commun, toutes les classes, nouvel élève compris) remplace ces mêmes clés par
  `LESSONS_V2`. Pour 49 notions, la leçon de `LESSONS_EXTRA` n'était donc jamais servie : 29 dans le littéral de `gen2.js`
  (angtri, arith, disque, vol, polyreg, gquot, formule, proba, probeq, sys3, ineq, droites, cercle…) et 20 champs `lesson`
  de `FINE` (`gen3.js` : airepyr, cercthales, denombr, eqspec, exactes, parenth, pythrec, sysprob, ucomp, volcomp…).
  Valeur remplacée par `[]` (clé gardée : même ordre des clés de `LESSONS`). Seuls autres lecteurs de `LESSONS_EXTRA` :
  `fr_act.js` (autoea, hors liste) et `tests/primaire.html` (notions du primaire, hors liste). La sonde du 16.12 ne voyait
  pas ce cas (valeur encore atteignable par `LESSONS_EXTRA`, mais lue seulement au chargement).
- **Lot B (98b983b2) : 16 déclarations jamais référencées** (nom absent de tout autre endroit de src/, tests/, tools/,
  y compris dans une chaîne ; recherche transitive) : app.js `navTabs`, `niveauCard`, `weekRecapCard` (« gardé pour
  mémoire, inutilisé »), `avgTxt`, `newBadgesCardAvant`, `badgesSection`, `bindBadges` ; `BADGE_FAM` (badges.js),
  `ptsTxt` (sujet.js), `QRad`, `QPair`, `PYT` (variantes.js), locales `sideTxt`, `fpq`, `PRIMES`, `slopes`.

## Preuve d'équivalence

- Empreinte des **sources** avant (master) / après, 18 profils (tools/poids.py : Engine.make à graines fixes niveaux 1–4,
  leçons servies, catalogue, registres complets et registres de la classe) : questions et leçons **identiques** partout ;
  seuls diffèrent `FINE` et `LESSONS_EXTRA` (jamais servis), comme prévu. `LESSONS` identique, ordre des clés compris.
- `tools/suisse_ref.py --voir` : 0 notion-profil changée sur 1'632 ; `tools/france_ref.py --voir` : 0 sur 780.
- La version publiée = les sources : `tools/poids.py ordre` dans la suite complète.
- **Suite complète** (`tools/run_tests.sh`, après build.py, branche à 98b983b2) : 129 pages, **aucun échec** (poids.html et
  poids ordre compris).

## Poids (Ko gzip, mesure fine docs/ ; plafonds inchangés)

| Classe | Premier chargement avant → après | Plafond (reste) | Tous chapitres vus avant → après | Plafond TV (reste) |
|---|---|---|---|---|
| nouvel élève | 664,1 → 656,2 | 737 (80,8) | — | — |
| 9e | **1'139,5 → 1'131,6** | 1'138 (**6,4**) | 1'151,1 → 1'143,3 | — |
| 10e | 1'341,4 → 1'333,6 | 1'348 (14,4) | 1'357,7 → 1'349,8 | — |
| 11e | 1'382,2 → 1'374,3 | 1'460 (85,7) | 1'486,2 → 1'478,4 | 1'496 (17,6) |
| 1re Collège | 1'475,6 → 1'467,8 | 1'564 (96,2) | 1'589,3 → 1'581,5 | 1'606 (24,5) |
| 2e Collège | 1'540,7 → 1'532,9 | 1'635 (102,1) | 1'612,6 → 1'604,8 | 1'664 (59,2) |
| 3e Collège | 1'706,8 → 1'699,0 | 1'763 (64,0) | 1'734,9 → 1'727,0 | 1'784 (57,0) |
| 4e Collège | 1'831,0 → 1'823,1 | 1'879 (55,9) | 1'860,2 → 1'852,3 | 1'900 (47,7) |
| MP 1re | 1'437,9 → 1'430,0 | 1'511 (81,0) | 1'457,6 → 1'449,7 | 1'528 (78,3) |
| MP 2e | 1'436,6 → 1'428,7 | 1'496 (67,3) | 1'456,3 → 1'448,4 | 1'514 (65,6) |
| MP 3e | 1'798,7 → 1'790,7 | 1'890 (99,3) | 1'862,0 → 1'854,1 | 1'909 (54,9) |
| MP 4e | 1'922,5 → 1'914,6 | 2'005 (90,4) | 1'985,8 → 1'977,9 | 2'024 (46,1) |
| 6e FR | 1'254,7 → 1'246,8 | 1'670 | — | — |
| 5e FR | 1'572,7 → 1'564,8 | 1'704 | — | — |
| 4e FR | 1'628,4 → 1'620,5 | 1'735 | — | — |
| 3e FR | 1'691,7 → 1'683,8 | 1'760 | 1'721,8 → 1'714,0 | 1'775 (61,0) |
| 2nde FR | 1'957,7 → 1'949,8 | 2'066 | 2'009,8 → 2'001,9 | 2'058 (56,1) |
| 1re FR | 1'948,0 → 1'940,1 | 2'056 | 1'976,1 → 1'968,2 | 2'032 (63,8) |
| Tle FR | 1'956,1 → 1'948,2 | 2'049 | 1'994,9 → 1'987,0 | 2'050 (62,8) |

Gain : −7,8 à −7,9 Ko gzip pour chaque classe (lot A −6,6, lot B −1,2). Marges les plus faibles : 9e 6,4 Ko, 10e 14,4,
11e tous chapitres 17,6.

## Méthode (sonde jetable, hors dépôt)
Chaque morceau de build.py chargé dans l'ordre des sources, instantané des registres globaux après chaque morceau
(identité des valeurs, 2 niveaux) ; 21 scénarios (20 classes + nouvel élève, tout le code ; chapitres différés en plus).
Une valeur remplacée n'est retenue que si elle n'est finale dans AUCUN scénario et si le remplaçant ne la lit pas (lecture
du code remplaçant). Écartés après lecture : `PROB_EXTRA` / `PROB` remplacés dans defis.js (enveloppes `map`, `TAGX`,
`RFIX` qui lisent l'ancienne valeur), formes de `VAR` / `VARX` (`VA` = `concat` de l'ancienne liste).

## Ce qui reste (non fait, à décider)
1. **Versions anciennes servies au seul nouvel élève** (≈ 50 Ko bruts, ordre de 12–15 Ko gzip, code commun) : générateurs
   `GEN` de generators.js / gen2.js / gen3.js, leçons de lessons2.js, formes de variantes.js, `COMPS` remplacés dans TOUTES
   les classes mais encore utilisés par la **question d'essai de l'accueil** (avant le choix de la classe, code commun seul :
   `demoQuestion`, src/app.js). Le visiteur voit donc parfois une version de la question qu'aucun élève ne reçoit plus
   (ex. `GEN.prio` de generators.js). Retirer ce code = décision produit (question d'essai limitée à `DEMO_BASE`, ou tirée
   avec les segments de la classe choisie) ; pas fait ici (contenu servi au visiteur modifié).
2. **19 leçons actives mortes** (act_9b, act_1c, act_ch11b, act_ch11c, act_sys1c, act_10b, act_eq1c ; ≈ 6 Ko gzip, dont une
   partie dans le premier chargement de la 9e) : toujours en attente (rapport du 16.12) ; elles ne vivent que dans les pages
   act_9b / act_10b / actives qui chargent un sous-ensemble des sources. Précédent : l'enseignant a dit oui le 16.12 au
   retrait du code écrasé dans les fichiers touchés par /contenu curseurs.
3. CSS jamais utilisé (≈ 4,9 Ko bruts, ≈ 1 Ko gzip, dans index.html : `.bdg*`, `.tab-*`, `.prep-days`, `.fmt-box2`…) :
   non retiré (noms de classes parfois construits par concaténation : risque visuel pour un gain faible).
