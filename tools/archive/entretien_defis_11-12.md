# /entretien — defis.js par classe (11.12 nuit)

Branche `agent/entretien-defis`, partie de `agent/contenu-n3` (83a1914 ; travail de la nuit empilé, NON fusionné dans master,
non publié). Aucun plafond relevé ni abaissé (gel du 20.12).

## Problème

`src/defis.js` (515 Ko brut, environ 132 Ko gzip publié) était un seul IIFE (`const DEFIS = (() => { …; return OUT; })()`) dans le
code commun : chargé par toutes les classes et par le nouvel élève. Marge de la 9e : 4 Ko ; de la 10e : 16 Ko.

## Ce qui est fait

1. **Critère sûr (aucun changement de comportement)** : un défi DEFIS[id] n'est enregistré (fin de defis.js) que si GEN[id]
   existe. Une classe n'a donc besoin que des défis dont elle charge le générateur (chapitres différés compris). Mesuré pour les
   18 classes (sonde `tools/archive/sonde_defis_11-12.py`, version publiée, chapitres différés chargés) :
   84 ids pour toutes les classes ; 48 ids réservés à 14+ (dérivées, intégrales, ln/exp, MP 3e–4e, matrices…).
2. **Découpage** (`src/defis.js`, transformation mécanique par esprima, aucune ligne de défi réécrite) :
   - `DEFX` (code commun) : les ~75 outils (P, SET, D, T, CHF, ADD, ADDX, TAGS, RFIX, HH…) dans leur ordre d'origine, plus
     `OUT = DEFIS` ; aucun n'a d'effet au chargement (fonctions ou constantes ; pk/ri = R.pick/R.int lus au même moment).
   - Chaque morceau est un IIFE qui reprend tous les outils (`const { … } = DEFX;`), complète `OUT` (Object.assign, propriétés
     dans l'ordre d'origine) puis exécute ses instructions (ADD, ADDX, TAGS, TAGALL, if, boucle RFIX restreinte à ses ids) dans
     l'ordre d'origine. Toutes les instructions d'une même notion sont dans le même morceau (vérifié par le script) : l'ordre
     relatif par notion est conservé ; les notions sont indépendantes (aucune lecture croisée, sauf OUT.divcrit / OUT.pyth dans
     leur propre ADD).
   - Morceaux (`build.py`, RETIRE_0212) : commun (83 ids + pct), `@1` paquet 10p (racprop, recipaff, défis ajoutés de 1re
     Collège : eqspec, tradalg, contrex, demoalg, implication, vecteurs), `@2` paquet 14 sans le collège français (dérivées,
     limites, 3D), `@3` paquet 15 sans le collège français (intégrales, probabilités, lnexp), `@4` paquet 15 sans la France
     (volrev, matrices, normale, translin, appllin), `@5` paquet mp34 sans la France (25 défis MP 3e–4e), puis la fin commune
     (nbT, boucle d'enregistrement).
   - Seul effet de bord visible : l'ORDRE des clés de DEFIS (communes d'abord). Rien ne parcourt DEFIS ni PROB_EXTRA hors de la
     boucle d'enregistrement (grep src/) ; l'empreinte trie les clés.
3. **Contrôle permanent** (`tools/poids.py ordre`, donc dans la suite) : pour chaque classe, aucun défi des sources ne manque
   quand la classe a son générateur (« défis (DEFIS) : N chargés sur 132, N enregistrés, aucun manquant »). Un défi ajouté plus
   tard dans un morceau trop étroit est signalé.

## Preuve d'équivalence (avant = 83a1914, après = ce découpage ; docs/ construit, 18 classes)

Sonde : pour chaque classe, version publiée chargée par son chargeur, chapitres différés chargés ; ids de GEN, ids des défis
enregistrés (DEFIS ∩ GEN, au premier écran et après les chapitres) ; PROB_EXTRA, PROBX, PROB : pour chaque id, nombre de
fonctions et tirage de chacune aux graines 1, 2, 7 (JSON haché).
- ids des défis enregistrés : **identiques pour les 18 classes** (9e 84, 10e–12e 85, 13e/MP 86, 14 95, 15 107, 14mp 120,
  15mp 132, France collège 85–86, lycée 103) ; seul l'ordre des clés diffère.
- PROB_EXTRA, PROBX, PROB (4'307 entrées en tout) : **tirages identiques** partout ; GEN identique.
- `tests/suisse.html` et `tests/france.html` : verts SANS régénérer leurs références.
- `tools/poids.py ordre` (suite complète) : empreinte identique aux sources, défis complets pour les 18 classes.

## Suite

Suite complète : 124 pages, aucun échec ; `tools/test_paquets.py` 76 ok ; `tools/test_hors_ligne.py` 18 ok (sw.js : précache de tous les segments, liste écrite par build.py).

## Poids (Ko gzip avant le premier écran ; tests/poids.html, plafonds inchangés)

| Classe | Avant | Après | Écart | Marge avant | Marge après |
|---|---|---|---|---|---|
| nouvel élève | 694 | 646 | −48 | 43 | 91 |
| 9e | 1'129 | 1'082 | −47 | 4 | 51 |
| 10e | 1'332 | 1'289 | −43 | 16 | 59 |
| 11e | 1'354 | 1'311 | −43 | 106 | 149 |
| 1re | 1'445 | 1'403 | −42 | 119 | 161 |
| 2e | 1'540 | 1'498 | −42 | 95 | 137 |
| 3e | 1'696 | 1'666 | −30 | 67 | 97 |
| 4e | 1'806 | 1'790 | −16 | 73 | 89 |
| MP 1re | 1'447 | 1'405 | −42 | 64 | 106 |
| MP 2e | 1'432 | 1'390 | −42 | 64 | 106 |
| MP 3e | 1'772 | 1'765 | −7 | 118 | 125 |
| MP 4e | 1'883 | 1'889 | **+6** | 122 | 116 |
| 6e FR | 1'259 | 1'217 | −42 | 411 | 453 |
| 5e FR | 1'567 | 1'524 | −43 | 137 | 180 |
| 4e FR | 1'621 | 1'579 | −42 | 114 | 156 |
| 3e FR | 1'680 | 1'638 | −42 | 80 | 122 |
| 2nde FR | 1'925 | 1'904 | −21 | 141 | 162 |
| 1re FR | 1'916 | 1'895 | −21 | 140 | 161 |
| Tle FR | 1'924 | 1'903 | −21 | 125 | 146 |

MP 4e +6 Ko : elle charge tout, en 6 segments compressés séparément au lieu d'un (et la liste des outils répétée) ; marge 116.
« Tous chapitres vus » : 11e 1'385 (marge 92), 1re 1'496 (96), MP 4e 1'952 (72), 2nde FR 1'956 (102).

## Ce qui reste / à décider

- **Gain plus grand possible avec le critère « catalogue »** : la 9e charge encore 84 défis parce que le code commun
  (generators.js, gen2.js, gen3.js) pose GEN pour des notions de 11e et au-delà (f2, trigo, sys3, trigeq…). Ne garder que les
  défis des notions du catalogue de la classe changerait PROB_EXTRA hors catalogue (sans effet pour l'élève : les liens #q-…
  chargent tout le code ; l'empreinte de poids.py porte sur le catalogue). Gain non mesuré (de l'ordre de 20–40 Ko en 9e).
  Décision de l'enseignant ; l'autre voie, plus propre, est de sortir ces générateurs du code commun (chantier plus large).
- Ajouter un défi : le mettre dans le morceau dont les classes ont le générateur (le contrôle de poids.py ordre signale un oubli).
