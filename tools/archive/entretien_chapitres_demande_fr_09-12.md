# /entretien — chapitres à la demande France (09.12.2026)

Branche `agent/entretien` (non publiée), partie de master 6025080. Suite de `entretien_chapitres_demande_08-12.md` (11e,
Collège) et `entretien_chapitres_demande2_08-12.md` (MP). Mécanisme inchangé (marques `// @chapitre`, drapeau
`CHAPITRES_DEMANDE` de build.py, chargeur K, `Chap.need` de l'app) : seules les sources de `src/fr_act.js` changent.

## Ce qui est fait

Outil `tools/decoupe_fr.py` : découpe l'IIFE d'une classe française de fr_act.js en

1. une **tête** (au socle) : outils, L/T/C de la classe, exportés dans un objet global (`FRCH3`, `FRCH10`, `FRCH11`,
   `FRCH12` ; les `let` de la tête, comme `CUR`, par accesseurs : même variable) et `__reg(ks, ts)` = les lignes des registres
   qui portent sur des notions (PRETFR, UPFR, VARX, getters TECH / COMPS), même texte qu'avant ;
2. des **chapitres** (une IIFE chacun, marque `// @chapitre ids`), registres posés à la fin du chapitre pour ses nouvelles
   notions ; ids relevés dans les appels add / own / plus… / reprise / PX et les boucles `for (const id of [...])` ;
3. des **morceaux d'outils au socle** (`s<ligne>` sur la ligne de commande) quand un chapitre se sert d'un outil défini dans
   un autre (l'outil refuse d'écrire s'il reste une dépendance entre chapitres) ; aussi pour ce qui touche au catalogue
   (FR_SHOW de 2nde, notion autoea de 1re enregistrée par FRX.reg) ;
4. la **queue** (au socle, `// @chapitre -`) : liens compétence → formes (REF_FR) et registres globaux (FR_HIDE, FR_SHOW,
   JJ_FR_GARDE, NOFR…, TECH…), dans l'ordre d'origine.

| Classe | Morceau | Chapitres différés | Au socle en plus de la tête et de la queue |
|---|---|---|---|
| 3e | fr3 | 5 (nombres + autodnb, calcul littéral, données + fonctions, grandeurs, géométrie) | reprises de 4e–5e (reprise(), formes de reprise : notions d'autres classes) |
| 2nde | fr10 | 7 | outils d'ordgr (P10, nOf, SCIT…), automatismes de géométrie (FR_SHOW[10]) |
| 1re | fr11 | 7 | outils de l'enrichissement (plus, rt, opt, poly…), autoea (catalogue) |
| Tle | fr12 | 7 | outils d'espace (P3, dot3, rvec…), outils de l'enrichissement (plus, opt…), CUBE |

Coupes : `tools/decoupe_fr_classes.sh` (à partir de master 6025080). Premier essai à 40 chapitres : « tous chapitres vus » de la
4e Collège dépassait son plafond de 0,2 Ko (la table K des chapitres France est dans index.html, chargé par toutes les classes).
D'où : chapitres voisins fusionnés (40 → 26 chapitres France), reprises de 3e au socle, et table C du chargeur
écrite en plages (« 0-30,36-43,55 », décodée par le chargeur et `tools/poids.py chargeur`) : index.html −0,25 Ko gzip.

**Séance (src/app.js startSession)** : `Engine.planSession` essaie des questions des notions ouvertes (`Engine.drillable`, résultat
mis en cache dans DRILL_OK). En 3e française, les formes de reprise des notions de 4e–5e étaient dans un chapitre : tirées sans
leur chapitre (filet `__chapMiss`), programme et cache différents des sources. startSession charge d'abord les chapitres des
notions ouvertes (`Chap.need(Engine.eligible(state), startSession)`). Vaut aussi pour les classes suisses (aucun changement
quand les chapitres sont déjà là ; 11e et Collège : notions ouvertes surtout des années précédentes, hors chapitres).

**Pas découpées : 6e, 5e, 4e** (morceaux fr6, fr5, fr4). Ils sont lus AU CHARGEMENT par les morceaux suivants : fr5 prend
TECH6 / COMPS6, fr4 et fr3 choisissent la source d'une reprise par PRETFR4 / PRETFR5 (`L4has`, `L5has`). Différer un
chapitre de 6e changerait les questions de 5e, 4e et 3e. Il faudrait d'abord rendre ces lectures paresseuses (au tirage).
Leur marge est large (voir le tableau).

## Poids (Ko gzip, premier chargement d'un élève sans notion travaillée ; tools/poids.py taille)

(rempli après les tests)

## Tests

(rempli après les tests)

## À décider

## Reste à faire
