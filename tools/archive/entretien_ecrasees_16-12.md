# /entretien poids 16.12 (suite) : définitions écrasées retirées des sources — branche agent/entretien, PRÊT À FUSIONNER

## Fait (2 lots, un commit chacun ; build.py et plafonds inchangés)
- **Lot 1 (53ea5297)** : 85 définitions de registres globaux (propriétés de `const X = {…}` / `Object.assign(X, {…})`, affectations
  `X.k = …`) jamais finales dans aucune combinaison de chargement : 41 LESSONS (lessons.js), 19 ACTIVE (act_ch11b/c, act_sys1c,
  act_1c, act_9b, act_10b, act_eq1c), 10 GEN (generators.js, gen2.js), 6 PROB, 5 PROB_EXTRA, 2 LESSONS_EXTRA, 2 LESSON_FIGS(_V2).
  84 étaient la première écriture de leur clé : valeur remplacée par `0 /* écrasé plus loin partout ; clé gardée pour l ordre (16.12) */`
  (ordre des clés de chaque registre strictement identique) ; 1 retirée entièrement.
- **Lot 2 (5fff4249)** : 141 appels `V(…)` / `V34(…)` de variantes.js dont toutes les formes sont effacées partout par les
  `VAR[id] = {}` des modules de chapitre (ordgr, decadd, decmul, decdiv, prio, utemps…). Seul effet hors poids : l'ordre des clés
  de VAR (une clé créée plus loin) ; VAR n'est jamais parcouru dans l'app (lu par clé ; tests/variantes.html re-sème chaque tirage
  par id/niveau/forme : résultat indépendant de l'ordre). 7 titres de section devenus vides annotés dans variantes.js.
- **Retour (3e commit)** : les 19 ACTIVE du lot 1 sont REMISES : mortes dans l'app, mais tests/act_9b, act_10b et actives chargent
  un sous-ensemble des sources où elles restent finales et les testent (suite rouge). Gardées tant que l'enseignant n'a pas décidé.
- Total retenu : 66 + 141 = **207 définitions**, ≈ 145 Ko de source (commentaires compris).

## Méthode (sonde jetable, hors dépôt)
1. **Sites** : analyseur JS (Python, jetons comme tools/minijs.py) : propriétés des littéraux de registres globaux, affectations
   `X.k = …`, et appels V/V34/VZ ; seulement au premier niveau ou dans une IIFE (jamais dans une fonction appelée plus tard).
2. **Étiquetage** : chaque valeur enveloppée dans un Proxy étiqueté, chaque registre global dans un Proxy qui note les lectures ;
   105 scénarios de chargement réels exécutés dans Chromium, morceaux de build.py dans l'ordre du chargeur : pour chacune des 20 clés
   (9…15, 12mp…15mp, FRc, FRl, FR6…FR12) : base seule, tous chapitres dans l'ordre, chapitres chargés APRÈS la base (loadChap),
   base + x, base + v ; nouvel élève (U, +x, +v, +x+v) ; tout le code. Une définition est « morte » si, dans TOUS les scénarios où
   elle s'exécute, sa valeur n'est jamais atteignable depuis un global à la fin ni touchée (lecture, appel) pendant le chargement ;
   dans un chapitre différé : seulement si elle est écrasée dans le même morceau. Exemple de ce que la règle protège : GEN.rel de
   generators.js est écrasé en 10e–11e (ch11_no2.js, paquet 10p) mais reste la valeur finale en 9e : gardé.
3. **Équivalence** (sources avant / après, sans étiquettes, mêmes 105 scénarios) : état final de chaque global déclaré (496 noms :
   valeurs, texte des fonctions et leurs propriétés, ordre des clés, accesseurs) + empreinte de tools/poids.py (Engine.make à graines
   fixes, niveaux 1–4, leçons, catalogue, registres de classe, sujets RICH) pour chaque classe et tout le code.
   - Lot 1 : **105/105 identiques**, 71'758 hachages de questions/leçons identiques, aucune erreur JS.
   - Lot 2 : tirages et toutes les valeurs identiques ; seule différence : ordre des clés de VAR (et le hachage JSON de VAR dans
     l'empreinte, qui suit cet ordre ; regc trié identique).
   - Témoin négatif : une forme vivante (V("decread", 2, …)) retirée → détectée (VAR.decread + tirages) dans les 3 scénarios testés.
   - Déterminisme : deux passes sur les mêmes sources → identiques.
4. **Suite complète** (129 pages) avec les deux lots : 4 échecs = act_9b, act_10b, actives (ACTIVE retirées, voir Retour) et
   seance#remed (instabilité connue). Après la remise des ACTIVE : act_10b, act_9b, actives, seance (16 sections, remed compris),
   poids (ordre + plafonds) relancées : **toutes vertes** ; les 125 autres pages étaient vertes avec les deux lots.

## Poids (Ko, mesure fine docs/ ; avant = master f7e17a8f, après = agent/entretien) — plafonds NON touchés
| Classe | Brut avant → après (Ko) | Gzip avant → après | Gain gzip | Plafond (reste) | TV gzip avant → après | Plafond TV (reste) |
|---|---|---|---|---|---|---|
| nouveau | 2115,1 → 2076,9 | 671,1 → 660,4 | -10,7 | 737 (76,6) | — | — |
| 9 | 3601,4 → 3549,6 | 1136,4 → 1122,0 | -14,4 | 1138 (16,0) | — | — |
| 10 | 4295,9 → 4230,5 | 1341,9 → 1323,6 | -18,3 | 1348 (24,4) | — | — |
| 11 | 4450,1 → 4384,7 | 1393,5 → 1375,3 | -18,2 | 1460 (84,7) | 1495,0 → 1476,7 | 1496 (19,3) |
| 12 | 4777,9 → 4712,5 | 1487,0 → 1468,7 | -18,3 | 1564 (95,3) | 1600,7 → 1582,4 | 1606 (23,6) |
| 13 | 5013,7 → 4893,0 | 1566,6 → 1533,8 | -32,8 | 1635 (101,2) | 1638,5 → 1605,7 | 1664 (58,3) |
| 14 | 5541,4 → 5420,8 | 1732,7 → 1700,0 | -32,7 | 1763 (63,0) | 1760,8 → 1728,0 | 1784 (56,0) |
| 15 | 5947,7 → 5827,1 | 1856,9 → 1824,1 | -32,8 | 1879 (54,9) | 1886,1 → 1853,4 | 1900 (46,6) |
| 12mp | 4712,6 → 4592,0 | 1463,8 → 1431,0 | -32,8 | 1511 (80,0) | 1483,5 → 1450,7 | 1528 (77,3) |
| 13mp | 4638,7 → 4573,3 | 1448,0 → 1429,7 | -18,3 | 1496 (66,3) | 1467,7 → 1449,5 | 1514 (64,5) |
| 14mp | 5840,0 → 5719,3 | 1824,6 → 1791,8 | -32,8 | 1890 (98,2) | 1887,9 → 1855,1 | 1909 (53,9) |
| 15mp | 6244,8 → 6124,2 | 1948,4 → 1915,6 | -32,8 | 2005 (89,4) | 2011,7 → 1979,0 | 2024 (45,0) |
| fr6 | 3995,1 → 3929,7 | 1268,5 → 1250,3 | -18,2 | 1670 (419,7) | — | — |
| fr7 | 5029,3 → 4963,9 | 1584,9 → 1566,6 | -18,3 | 1704 (137,4) | — | — |
| fr8 | 5195,4 → 5129,9 | 1640,6 → 1622,3 | -18,3 | 1735 (112,7) | — | — |
| fr9 | 5384,9 → 5319,4 | 1703,1 → 1684,8 | -18,3 | 1760 (75,2) | 1733,2 → 1714,9 | 1775 (60,1) |
| fr10 | 6246,5 → 6181,1 | 1969,1 → 1950,8 | -18,3 | 2066 (115,2) | 2021,2 → 2002,9 | 2058 (55,1) |
| fr11 | 6217,3 → 6151,9 | 1959,4 → 1941,2 | -18,2 | 2056 (114,8) | 1987,5 → 1969,3 | 2032 (62,7) |
| fr12 | 6241,2 → 6175,8 | 1967,5 → 1949,2 | -18,3 | 2049 (99,8) | 2006,3 → 1988,0 | 2050 (62,0) |

Marges les plus faibles après : 9e 16 Ko (était 2), 11e tous chapitres 19 Ko (était 1), 1re TV 24 Ko, 10e 24 Ko (était 6).

## Ce qui reste (non fait, pourquoi)
- L'estimation du 16.12 (25–60 Ko gzip/classe de valeurs écrasées) comptait les valeurs écrasées DANS une classe ; la plupart restent
  finales dans une autre (9e surtout : generators.js, gen2.js, variantes.js du paquet commun) : elles ne sont pas mortes dans les sources.
  Les retirer demanderait de les déplacer dans des morceaux par classe (= découpage, pas suppression).
- Banques locales (`add`, `more`, `PX`, `ADD`… de riche_*.js, defis*.js, fr_act.js, ch2c.js) : les formes sont enveloppées dans des
  fermetures (`C11(() => pk(fns)())`, `() => Object.assign(f(), …)`) invisibles à la sonde ; non traitées (preuve impossible
  avec cette méthode ; il faudrait étiqueter la fermeture stockée, helper par helper).
- Primitifs (chaînes de HINTS_EXTRA, COMPS…) : pris en compte par la règle « écrasé plus tard sans lecture entre deux » ; aucun mort.

## À décider (enseignant)
- **19 leçons actives mortes** (act_1c, act_9b, act_10b, act_ch11b/c, act_eq1c, act_sys1c : jamais servies, écrasées par act_manip*
  ou un fichier suivant) : les retirer ET retirer leurs assertions des pages act_9b / act_10b / actives (≈ 6 Ko gzip/classe) ?
  Recommandation : oui après le gel (les pages testent du code que l'élève ne voit jamais).
- Plafonds : recommandation inchangée, **ne rien toucher jusqu'au gel du 20.12** (la marge regagnée sert aux
  ajouts de /contenu). Option : banques locales (ci-dessus) si un nouveau besoin de place apparaît — gain inconnu, coût élevé.
