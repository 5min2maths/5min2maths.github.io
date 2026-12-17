# /entretien poids 17.12 (suite) : 19 leçons actives mortes retirées — branche agent/entretien

Recommandation du rapport `entretien_poids_17-12.md` (À décider, point 2) **appliquée en l'absence de l'enseignant** (règle du 14.12 ;
précédent : retrait du code écrasé accepté le 16.12). Points 1 (question d'essai de l'accueil) et 3 (CSS) NON touchés.
Plafonds de poids NON touchés. build.py non touché. Contenu servi identique (preuves ci-dessous).

## Ce qui a été retiré

19 anciennes versions de leçons actives (`ACTIVE`), jamais servies : dans toutes les classes, `act_manip.js` (pyth, affine,
fracconv, sysineq) ou `act_manip2.js` (les 15 autres, accesseur `set()` qui ignore toute écriture ultérieure) les remplacent.

| Fichier | Clés |
|---|---|
| act_1c.js | modaff, angtri, f2formes |
| act_9b.js | diagr |
| act_10b.js | pente |
| act_ch11b.js | fracadd, fracconv, pyth, vol |
| act_ch11c.js | rel, angles, cercthales, thales, simil, proba |
| act_eq1c.js | eq1 |
| act_sys1c.js | sys2, affine, sysineq |

Valeur remplacée par `0 /* 17.12 : ancienne version retirée… ; clé gardée pour l ordre */` (ordre des clés de `ACTIVE` inchangé,
comme le lot 1 du 16.12). Plus 5 fonctions de dessin devenues inutilisées (locales à leur fichier) : `ramp` (act_10b), `bars`,
`pie` (act_9b), `bar` (act_ch11b), `grid` (act_ch11c). Total : −168 lignes nettes de src/ (7 fichiers).

## Preuve que ces leçons ne sont jamais atteignables depuis l'app

1. **Statique.** `act_manip.js` et `act_manip2.js` sont dans le code commun (paquet « », segment s195 de docs/) : dans le code
   du nouvel élève (U) et dans le jeu de segments de CHAQUE classe (C, 20 clés), jamais en chapitre différé (K). Les 7 fichiers
   ci-dessus viennent avant dans JS (build.py) et n'ont aucun marqueur `@paquet` / `@chapitre` : toujours exécutés avant.
   Les écritures de act_manip/act_manip2 sont au premier niveau (blocs `{ }` sans condition ; seule garde : `manipLesson`,
   défini par manip.js, commun). Aucune lecture de ces valeurs entre leur définition et leur remplacement : seuls lecteurs de
   `ACTIVE` pendant le chargement = `act_manip.js` l. 110 (`ACTIVE.pyth`, après sa propre écriture) et engine.js (après tout) ;
   aucun alias de `ACTIVE` ailleurs. Appelants dans l'app : `ACTIVE[id]` / `actOf(id)` (active.js, engine.js) au moment de
   servir, donc après remplacement.
2. **Dynamique (sonde jetable, hors dépôt).** Valeur de chaque clé de `ACTIVE` (JSON avec texte de chaque fonction haché),
   version publiée chargée par son vrai chargeur, AVANT (master 60432ab8) et APRÈS, dans 41 scénarios : nouvel élève, 9e–11e,
   1re–4e Collège, MP 1re–4e, France 6e–Tle, chacun au premier écran PUIS après tous les chapitres différés + paquet x ;
   « tout le code » (#q-) aux deux moments ; sources complètes dans l'ordre de build.py. **8'127 valeurs comparées,
   0 différence**, ordre des clés identique partout, et aucune clé ne vaut 0 après (une leçon retirée encore finale serait
   apparue comme 0).
3. `tools/suisse_ref.py --voir` : 0 notion-profil changée sur 1'632 ; `tools/france_ref.py --voir` : 0 sur 780.

## Pages de test adaptées (aucun seuil touché)

Seules les pages qui chargent un SOUS-ENSEMBLE des sources (sans manip.js ni act_manip2.js) voyaient encore ces versions et
les jouaient : assertions retirées pour ces 7 clés, les versions servies restant testées par `tests/manip.html` (vrais gestes,
les 15 de act_manip2) et par la section act_manip de `tests/actives.html` (pyth, affine, fracconv, sysineq, inchangée).
- `tests/act_9b.html` : diagr (IDS, ANS, BAD).
- `tests/act_10b.html` : pente.
- `tests/actives.html` : section act_1c (modaff, angtri, f2formes), act_ch11b (fracadd, vol), act_eq1c (eq1), act_sys1c (sys2).
Aucun seuil ne dépend du nombre de leçons (vérifié : act_retiens, lot_26_11, interface, actives) ; le contrôle « Manipule =
geste » de la section act_sys1c affiche un nombre de leçons, sans seuil.

## Poids (Ko gzip, mesure fine docs/ ; plafonds inchangés)

| Classe | Premier chargement avant → après | Gain | Plafond (reste) | Tous chapitres vus avant → après | Plafond TV (reste) |
|---|---|---|---|---|---|
| nouvel élève | 656,2 → 656,2 | 0,0 | 737 (80,8) | — | — |
| 9e | 1'131,6 → 1'128,0 | −3,7 | 1138 (10,0) | 1'143,3 → 1'139,6 | — |
| 10e | 1'333,6 → 1'325,9 | −7,7 | 1348 (22,1) | 1'349,8 → 1'342,1 | — |
| 11e | 1'374,3 → 1'366,6 | −7,7 | 1460 (93,4) | 1'478,4 → 1'470,7 | 1496 (25,3) |
| 1re Collège | 1'467,7 → 1'460,0 | −7,7 | 1564 (104,0) | 1'581,4 → 1'573,7 | 1606 (32,3) |
| 2e Collège | 1'532,9 → 1'525,2 | −7,7 | 1635 (109,8) | 1'604,8 → 1'597,1 | 1664 (66,9) |
| 3e Collège | 1'699,0 → 1'691,2 | −7,7 | 1763 (71,8) | 1'727,0 → 1'719,3 | 1784 (64,7) |
| 4e Collège | 1'823,1 → 1'815,4 | −7,7 | 1879 (63,6) | 1'852,4 → 1'844,6 | 1900 (55,4) |
| MP 1re | 1'430,0 → 1'422,3 | −7,7 | 1511 (88,7) | 1'449,7 → 1'442,0 | 1528 (86,0) |
| MP 2e | 1'428,7 → 1'421,0 | −7,7 | 1496 (75,0) | 1'448,4 → 1'440,7 | 1514 (73,3) |
| MP 3e | 1'790,8 → 1'783,0 | −7,7 | 1890 (107,0) | 1'854,1 → 1'846,3 | 1909 (62,7) |
| MP 4e | 1'914,6 → 1'906,9 | −7,7 | 2005 (98,1) | 1'977,9 → 1'970,2 | 2024 (53,8) |
| 6e FR | 1'246,8 → 1'242,4 | −4,4 | 1670 (427,6) | — | — |
| 5e FR | 1'564,8 → 1'557,1 | −7,7 | 1704 (146,9) | — | — |
| 4e FR | 1'621,0 → 1'613,3 | −7,7 | 1735 (121,7) | — | — |
| 3e FR | 1'684,3 → 1'676,6 | −7,7 | 1760 (83,4) | 1'714,7 → 1'707,0 | 1775 (68,0) |
| 2nde FR | 1'949,8 → 1'942,1 | −7,7 | 2066 (123,9) | 2'001,9 → 1'994,2 | 2058 (63,8) |
| 1re FR | 1'940,1 → 1'932,4 | −7,7 | 2056 (123,6) | 1'968,2 → 1'960,5 | 2032 (71,5) |
| Tle FR | 1'948,2 → 1'940,5 | −7,7 | 2049 (108,5) | 1'987,0 → 1'979,3 | 2050 (70,7) |

Gain : −7,7 Ko gzip pour chaque classe (9e −3,7 et 6e FR −4,4 : elles ne chargent pas les paquets 10p / 12 de act_1c, act_ch11c,
act_eq1c, act_sys1c, act_10b) ; nouvel élève 0 (ces fichiers ne sont pas dans le code commun). Marges les plus faibles : 9e 10,0 Ko
(était 6,4), 10e 22,1 (était 14,4), 11e tous chapitres vus 25,3 (était 17,6).

## Suite complète

`M2M_ATTENTE_VERROU=3600 tools/run_tests.sh` après build.py, sources à l'état final : **129 pages, aucun échec** (code 0 ;
poids.html et `tools/poids.py ordre` compris ; act_9b, act_10b, actives, manip vertes). Pages les plus longues : enonces (300 s),
ref_fr (239 s), separation (164 s).

## À décider (enseignant)

Rien de nouveau. Restent du rapport `entretien_poids_17-12.md` : point 1 (question d'essai de l'accueil, anciennes versions
servies au seul visiteur, ≈ 12–15 Ko gzip) et point 3 (CSS jamais utilisé, ≈ 1 Ko gzip).
