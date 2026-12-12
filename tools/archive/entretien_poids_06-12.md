# /entretien poids — 06.12 soir : budget de poids par classe

Branche `agent/entretien` (recréée depuis master 91005f6). Résumé dans `tools/ETAT.md` ; méthode, mesures et pistes
dans `tools/poids.md` § « Budget par classe ».

## Fait

1. **Mesures** (tools/poids.py taille ; master 91005f6, 01.12 soir 38f5e15, 02.12 après découpage a8a3b84, construits à
   part) et attribution par morceau (gzip, minifié) : voir tools/poids.md. Depuis le 02.12 : code commun +23 Ko (engine.js
   +10,5 dont HINT_VAR 8,6 ; registre visu +3,4 ; start.js +2,9 ; ref_formes +2,5), le reste = contenu propre à une classe
   (1re +81, 2e +54, 3e–4e +50, France fr_act +188 en tout, 11e rappels de technique +8,6).
2. **Budget** : `tests/poids.html` : plafond = mesure du 06.12 soir + MARGE_KO (15 Ko) pour chaque classe, jusqu'au 20.12 ;
   règle en tête (plus de relèvement à la fusion ; dépassement = alléger ailleurs ou décision notée dans tools/poids.md) ;
   le résultat affiche la marge restante. Le commentaire de 11 Ko (≈ 60 relèvements) est archivé ci-dessous.
3. **dist/ plantait au démarrage** (ReferenceError « Cannot access 'state' before initialization ») : un seul <script>
   pour toutes les sources, donc `typeof state` (getter de TECH, riche_1c.js) dans la zone morte du `let state` d'app.js.
   build.py écrit maintenant dist/ avec un <script> par fichier source (comme les pages de test et docs/). docs/ : octet
   pour octet identique (version calculée comme avant).
4. **Faux vert de run_tests.sh** (ETAT du 05.12) : une page qui n'écrit aucun résultat compte désormais ÉCHEC, sauf page
   d'aperçu déclarée `<meta name="apercu">` (badges-screen, gallery, icone-parabole, lessons-gal).

## Tests

- Suite rapide (55 pages) sur 3dcb95e + e1183d6 : verte sauf explo (trésor « 1850 », contenu de master, corrigé par 886f8ed).
  poids.html vert avec les nouveaux plafonds ; pages d'aperçu marquées : vertes.
- dist/5min2maths.html dans Chromium sans interface : accueil affiché, aucune erreur « Uncaught ».
- `HINT_VAR.vol` absent après chargement de toutes les sources (page jetable tests/_hintvar.html) : constat confirmé.
- Suite complète : NON lancée (verrou réservé à la publication du 06.12 soir, puis arrêt demandé). À faire avant la fusion.

## Essayé, non retenu

- HINT_VAR hors de l'écran d'entrée (morceau « 9 ») : nouvel élève 722 → 715, mais chaque classe +1 à +2 Ko (segment de
  plus). Annulé.
- Écrans rarement ouverts (confidentialité, mentions légales, statistiques : 6,6 Ko gzip) vers « x » : 67 pages de test
  listent les sources à la main, il faudrait toutes les toucher (conflits avec /app). Reporté.

## Trouvé en passant (pour /contenu)

- `HINT_VAR.vol` (src/riche_11c.js, lecteur critique ch. 3 du 06.12) n'est jamais posé : le bloc s'exécute au chargement
  de riche_11c.js, AVANT engine.js, donc `typeof HINT_VAR` vaut "undefined". Les indices par forme de vol (aire totale,
  patron, conversion) ne servent pas. Correction possible : registre `globalThis.HINT_VAR_X` lu par hintVar (change les
  questions de 11e et au-delà : décision /contenu).

## Paquet « x »

Mesures (docs/, gzip) : s73 = curieux.js + histoire.js 249 Ko (770 Ko brut), EVACOM 31 Ko, présentations 11 Ko : 292 Ko.
Projection à 365 histoires et 365 trésors : ≈ 190 + 135 + 42 ≈ 370 Ko gzip. Tout « x » est téléchargé et exécuté après
le premier écran à chaque ouverture (requestIdleCallback). Proposition (non faite ce soir, change le moment du chargement
des histoires) : x1 = histoires à la demande seulement ; x2 = trésors + présentations + EVACOM en arrière-plan.

## Commentaire de PLAFOND_KO avant le 06.12 soir (archivé tel quel)

/* 06.12 matin (/contenu, lecteur critique ch. 3 de 11e : exemples ajoutés aux Retiens de vol, volcone, airepyr, volcomp, volmanq, repere3d, chargés dès la 1re Collège ; pièges de volmanq, diagnostic des pièges dans expr.js) : 1re Collège 1534 → 1535, 2e Collège 1603 → 1604, 3e France 1730 → 1731 : +1 Ko, signalé */
const PLAFOND_KO = {
/* 06.12 après-midi (fusion /contenu « rappels par technique », RAPPEL_X découpé par paquet) : +4 à +10 Ko selon la classe, signalé à l'enseignant, accepté en attendant le budget /entretien */
/* 06.12 (fusion /contenu + /app + affiner, accord de l'enseignant du 05.12 : relever d'1–3 Ko en attendant le vrai budget par classe de /entretien poids) : plafonds = mesures, sans marge */ nouveau: 722
/* 06.12 soir (session principale : unités tapées acceptées, src/expr.js stripUnit ; drapeaux dessinés, src/app.js FLAG + style.css) : 9, 11, 13, 14, 15 et France 6e–Tle +1, signalé à l'enseignant */
/* 06.12 soir (session principale : fusion /app lots 5–6 + Plus de défi, Trésors 111, intitulés courts 6e) : 9–12 +2, signalé */
/* 06.12 soir (/contenu, MA1 / MA2 : isMA2, f.ma2, MA2_ELO dans engine.js) : +1, signalé */, 9: 1118, 10: 1333, 11: 1445
/* 06.12 après-midi (/contenu, repere3d niveau 3 « extremite », option b) : +1, signalé */, 12: 1549
/* 06.12 soir (formes MA2 de 1re, morceau 12o) : +2, signalé */
/* 06.12 après-midi (Retiens de repere3d : autre extrémité) : +1, signalé */, 13: 1620
/* 06.12 soir (formes MA2 de 2e, morceau 13o) : +2, signalé */, 14: 1748
/* 06.12 soir (/contenu, formes MA2 de 3e–4e, morceaux 14o / 15o : 1732 → 1736 ; signalé, pas relevé en silence) */, 15: 1864
/* 06.12 soir (/contenu, formes MA2 de 3e–4e, morceaux 14o / 15o : 1849 → 1852 ; signalé, pas relevé en silence) */, "13mp": 1481
/* 06.12 (/contenu, Retiens du ch. 3 de 11e, chargés dès la 1re) : +1, signalé */, fr6: 1655, fr7: 1689, fr8: 1720
/* 06.12 soir (engine.js, qcm.js : MA2) : +1, signalé */
/* 05.12 nuit : 1704,x → 1705 Ko (code commun : chargeur FR12, HORS_FR à 3e borne, Jour J de Tle) : +1, strict nécessaire */, fr9: 1746, fr10: 2051, fr11: 2041, fr12: 2035 }
/* 05.12 nuit, suite (/contenu, Tle française « prête pour le test », morceau « fr12 » de fr_act.js, clé FR12 = lycée français + fr12, Tle seule) : Tle FR 2006 → 2018 Ko (plafond fr12 = mesure + 2) ; autres classes inchangées */
/* 05.12 nuit (/contenu, 1re française « prête pour le test », morceau « fr11 » de fr_act.js, clé de chargement FR11 = lycée français + fr11, 1re seule) : 1re FR 2006 → 2026 Ko (nouveau plafond fr11 = mesure + 2) ; toutes les autres classes inchangées (Suisse, fr10, fr12 : mesure identique) */
/* 05.12 après-midi (/contenu, lecteur critique ch. 2 de 11e : formes repere-inv, rac-sommet, cadre réciproque, leçons pyth / pythfig / pythrec) : 11e 1428 Ko, plafond = mesure + 2 */
/* 05.12 midi (/contenu, lecteur critique ch. 1 de 11e) : master était déjà au-dessus de 8–10 Ko partout depuis la robustesse 2 (76b2652, engine.js : HINT_VAR, guideRedit, +267 lignes dans le premier chargement ; mesuré : c34239f nouveau 706 → 76b2652 715) ; lecteur ch. 1 : +1 à +3 Ko (9e 1106 → 1107, 11e 1422 → 1425, 1re 1530 → 1532) ; plafonds = mesure + 2. À voir (/entretien) : HINT_VAR hors du premier chargement */
/* 05.12 (/app : registre des visualisations pommier / prison, leçon prio de 11e, test complet du jour J−3, conseil Chrome sur Android ; animations dans le paquet « v ») : 10e 1311, fr10 2022, fr12 1993 Ko ; plafonds = mesure + 2 */
/* 04.12 après-midi (/contenu, 2nde française « prête pour le test ») : fr10 = clé FR10 (lycée français + morceau fr10 : 2017 Ko, nouveau) */
/* 04.12 après-midi (/contenu, restes du collège français : défis propres à la 6e, 5e, 4e, 3e, leçons du collège, HORS_FR des défis ; mesures avant → après) : 6e FR 1616 → 1620, 5e FR 1649 → 1654, 4e FR 1676 → 1685, 3e FR 1700 → 1711, Tle FR 1984 → 1987 ; 3e Collège 1710 → 1711, MP 1re 1464 → 1465 (engine.js : défis f.fr) */
/* 04.12 (/contenu, 3e française « prête pour le test ») : fr9 = clé FR3 (collège français + morceaux fr6, fr5, fr4, fr3 : 1700 Ko) */
/* 04.12 après-midi (/app, visualisations à la demande : code des animations dans le paquet « v », registre commun ; mesures avant → après) : nouvel élève 701 → 702, 9e 1107 → 1092, 10e 1321 → 1305, 11e 1422 → 1406, 1re 1517 → 1514, 2e 1586 → 1584, 3e 1718 → 1710, 4e 1835 → 1827, MP 2e 1452 → 1449, 6e FR 1623 → 1615, 5e FR 1656 → 1648, 4e FR 1585 → 1578, Tle FR 1991 → 1983 ; plafonds = mesure + 2 */
/* 04.12 (/app, quatre visualisations de 11e : factorisation, système, Archimède, fréquence, morceau « cos » de visu.js ; VISU.mount commun) : 9e 1103 → 1107, 10e 1314 → 1321, 11e 1415 → 1422, 3e Collège 1717 → 1718, Tle FR 1990 → 1991 (mesures) ; autres classes inchangées */
/* 03.12 soir (/contenu, 6e française « prête pour le test », morceau « fr6 » de fr_act.js, clé de chargement FR6 = 6e seule) : 6e FR 1617 (plafond 1620, nouveau) ; 4e FR 1583 inchangée ; 10e 1307 et Tle FR 1989 (+1 : engine.js f.fr / PRETFR6, qcm.js Jour J par attendu) */
/* 03.12 après-midi (/contenu, 4e Collège « prête pour le test », morceau « 15o », 4e seule) : 4e 1811 → 1832 (plafond 1835, nouveau) ; 11e 1407 → 1408 (engine.js, PRET15 ; arrondi) ; autres classes inchangées (mesure contre master) */
/* 03.12 (/contenu, 3e Collège « prête pour le test », morceau « 14o », 3e seule) : 3e 1690 → 1713 (plafond 1716, nouveau) ; formes des lignes du référentiel (Mes compétences) : 1re 1515 → 1516, France 1583 / 1986 ; MP 2e 1450 (déjà 1450 sur master) ; 9e 1093 (formes de 9GM1.04–05, FORMES9) */
/* 03.12 (/contenu, 2e Collège « prête pour le test », morceau « 13o », 2e seule, ~190 formes nouvelles) : 2e 1530 → 1584 (plafond 1587, nouveau) ; France lycée 1981 → 1983 (ch4c_ana, act_col34b : matrices, x barre), plafond 1985 ; autres classes +1 Ko au plus, sous leur plafond */
/* 02.12 après-midi (/contenu, 1re Collège : décisions 2 et 5, ch. 7 à 10 « prêts pour le test », 4 blocs du morceau « 12o », 1re seule, ~105 formes nouvelles) : mesure 1re 1512 (+35 Ko gzip) ; autres classes inchangées ; marge +3 */
/* 02.12 (/contenu, 1re Collège ch. 1 à 3 « prêts pour le test », morceau « 12o » de src/riche_1c.js, 1re Collège seule) : mesure 1re 1458 (+25 Ko gzip, 70 formes nouvelles) ; autres classes inchangées ; marge +3 ; ch. 4 Fonctions (9 formes nouvelles, répartition des niveaux) : 1463 (+5) ; ch. 5 Degrés 0 et 1 (11 formes nouvelles, 13 notions réparties) : 1470 (+7) ; ch. 6 Calcul littéral (9 formes nouvelles) : 1474 (+4) */
/* 02.12 (/entretien poids, contenu propre à une classe découpé : DECOUPE_0212 et RETIRE_0212 de build.py, France en deux clés collège / lycée, sujet blanc EVACOM dans le paquet x) : mesures nouvel élève 697, 9e 1089 (avant 1452), 10e 1303 (1479), 11e 1404 (1545), 1re 1433 (1521), MP 2e 1446 (1894), 4e FR 1578 (2168), Tle FR 1979 (2168) ; marge +3 (1re : plafond du 28.11 matin) */
/* 01.12 f (/contenu, 9e ch. 1 à 12 « prêts pour le test », fin de src/riche_9.js, paquet 9s, 9e seule ; rattachements de 9e dans le paquet 9s via tools/ref_co.py LIENS9) : mesure 9e 1443 (+38 Ko gzip) ; autres classes inchangées */
/* 01.12 e (/contenu, 10e ch. 10 à 14 « prêts pour le test », fin de src/riche_10.js, paquet 10s, 10e seule ; 37 formes nouvelles, rattachements de 10e dans le paquet 10s via tools/ref_co.py LIENS10 pour ne pas alourdir la 9e) : mesure 10e 1478 (+21 Ko gzip) ; 9e 1405,5, 11e 1532, 4e FR 2166,5 inchangées */
/* 01.12 d (/contenu, 10e ch. 7 à 9 « prêts pour le test », fin de src/riche_10.js, paquet 10s, 10e seule ; 20 formes nouvelles, le reste repris par ctx) : mesure 10e 1457 (+10 Ko gzip) ; 11e 1532 (+1 : référentiel, FIG.notchRect, HORS_CO) ; autres classes sous leur plafond */
/* 01.12 c (/contenu, 10e ch. 2 à 6 « prêts pour le test », fin de src/riche_10.js, paquet 10s, 10e seule) : mesure 10e 1447 (+25 Ko gzip) ; autres classes inchangées */
/* 01.12 soir (fusion /contenu b : 11e chapitre 3 (3D) +12 Ko, 10e chapitre 1 +6 Ko) : mesures 9e 1404, 10e 1421, 11e 1530, 1re 1519, MP 2e 1893, 4e FR 2166, nouvel élève 695 ; marge +1 */
/* 01.12 après-midi (fusion /contenu : 11e chapitres 1, 2, 4 prêts pour le test, formes de 11e seule, +21 Ko en 11e ; défis 10e +3 Ko partout) : mesures nouvel élève 695, 9e 1403, 10e 1415, 11e 1518, 1re 1519, MP 2e 1892, 4e FR 2166 ; marge +1 */
/* 01.12 (session principale) : visualisations identités remarquables et Pythagore (src/visu.js, paquet « 11 », +6 Ko gzip partout sauf l'écran d'entrée) et écran d'ouverture écrit dans le HTML (+1 Ko nouvel élève) ; mesures nouvel élève 694, 9e 1400, 10e 1412, 11e 1496, 1re 1516, MP 2e 1889, 4e FR 2163 ; marge +1 */
/* 01.12 (fusion des visualisations src/visu.js, paquet « 14 », 6 Ko gzip, aussi en France) : 4e FR +6, nouvel élève +1 */
/* 30.11 soir : +2 Ko partout (libellé du clavier, retrait de la durée, décisions de contenu ; 10e mesurée 1404) */;
/* 30.11 soir (/contenu, décisions de l'enseignant : cercthales de 11e sans tangente, sys2 / sysprob de 11e, Jour J ≤ 24 questions, 10e) : mesures nouvel élève 690, 9e 1392, 10e 1403, 11e 1487, 1re 1508, MP 2e 1881 (+1), 4e FR 2151 (+1) ; plafonds = mesures */
/* 30.11 (/contenu, 12. Probabilités de 11e prêt pour le test) : formes de denombr / proba de 11e et sujet RICH.prob11 dans le morceau « 11o » (11e seule) ; mesure 11e 1484 (+18) ; autres classes inchangées ; marge +4 */
/* 30.11 soir (session principale) : riche_11c.js revenu au paquet commun « 11 » (sujets pr10, pct10 servis en 10e, ang11 / thal11 / proba11 en 1re, MP, FR : le paquet 11s les retirait) et sa fin (EVACOM, FCT11, TRF11) en morceau « 11o » (11e seule) ; mesures 9e 1389, 10e 1401, 11e 1466, 1re 1504, MP 2e 1877, 4e FR 2147, nouvel élève 690 */
/* 30.11 (/contenu, 11. Transformations de 11e prêt pour le test) : 23 formes de simil de 11e et sujet refait dans riche_11c.js (paquet 11s) ; mesures 11e 1466 (+16), 1re 1559, MP 2e 1932, 4e FR 2202 ; 9e et 10e inchangées ; marge +4 / +3 */
/* 30.11 (/contenu, 10. Fonctions de 11e prêt pour le test) : 46 formes de 11e et sujet au format de l'évaluation dans riche_11c.js (paquet 11s, 24 Ko gzip non minifiés) ; mesures 9e 1371 et 10e 1383 inchangées, 11e 1450 (+24), 1re 1543, MP 2e 1916, 4e FR 2186 (+23 : 11s chargé dès la 11e) ; marge +4 / +3 comme avant */
/* 30.11 (fusion Angles, Thalès, Systèmes 11e) : paquet « 11s » (ch11_ang, ch11_thales, riche_11c) jamais en 9e–10e ; mesures 9e 1371, 10e 1383, 11e 1426, 1re 1520, MP 2e 1893, 4e FR 2163, nouvel élève 690 ; MP et FR gardent 11s (angles, thales, simil : empreinte) */
/* 30.11 : +2 Ko MP et FR pour FIG.pipeSection (coupe du tuyau, commentaire vol-3-630) */
/* 30.11 (/entretien poids des classes) : paquets « 12s » (référentiel et banques RICH du Collège, jamais en 9e–11e) et « cos » (référentiel cycle CO, 9e–11e seulement) ; mesures 9e 1405, 10e 1417, 11e 1400, 1re 1494, MP 2e 1867, 4e FR 2137, nouvel élève 686 (avant : 10e 1437, 11e 1421, 1re 1501) */
/* 03.12 soir (/app, six visualisations : morceau « cos » de visu.js, 9e +6, 10e +7, 11e +7 ; dérivée dans le morceau 14 : 3e +1, Tle FR +1) */
/* 04.12 soir (robustesse /contenu : hintFit, pièges réécrits, leçons racprop, repère, probeq2) : 9e 1095, 10e 1309, 11e 1411, 1re 1519 Ko → plafonds +2–3 Ko */
