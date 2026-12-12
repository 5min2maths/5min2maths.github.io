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

| Classe | Avant (master 6025080) | Après | Plafond | Reste | Tous chapitres vus |
|---|---|---|---|---|---|
| 6e / 5e / 4e | 1'298 / 1'613 / 1'668 | 1'299 / 1'614 / 1'668 | 1'670 / 1'704 / 1'735 | 371 / 90 / 67 | — (pas de chapitre) |
| 3e | 1'752 | **1'730** | 1'760 | 30 | 1'760 |
| 2nde | 2'033 | **1'997** | 2'066 | 69 | 2'043 |
| 1re | 2'009 | **1'988** | 2'056 | 68 | 2'017 |
| Tle | 2'026 | **1'996** | 2'049 | 53 | 2'035 |
| suisses | — | ± 0 | inchangés | 9e 6, 10e 4, MP 1re 8, MP 2e 8 | 3e Collège 1'784 / 1'784, 4e 1'900 / 1'900 |

Empreinte suisse identique (tests/suisse.html vert, référence non régénérée ; poids.py ordre toutes classes vert). Aucun plafond relevé.

## Tests

- `tools/poids.py ordre` : vert pour chaque classe française découpée (empreinte identique aux sources au premier écran et après le
  paquet x ; chapitres chargés un à un : chacun ne touche que ses notions ; élève avec un chapitre en classe et une notion
  travaillée) ; toutes les classes dans la suite complète : vert.
- `tools/test_paquets.py` : nouvelle section France (3e, 2nde, 1re, Tle : socle seul, séance sans question tirée hors chapitre,
  préparation, Jour J, Ma progression, À polir, chapitre en classe + notion travaillée ; 2nde hors ligne : message, accueil,
  reconnectée) : vert. Au passage : l'écran des compétences de 1re Collège est reconnu à « Je sais… » (Ma progression du 09.12).
- `tools/test_hors_ligne.py` : Tle France, chapitre différé puis tous les chapitres depuis le cache du service worker : vert.
- Suite complète (`tools/run_tests.sh`, 123 pages, dont poids.html, suisse.html, separation, chapitre_classe, poids.py ordre) :
  **2 échecs, déjà présents sur master 6025080** (vérifié sur les sources de master) : `france.html` (« catalogue suisse modifié »
  college11 → 15 : les 3 notions litecr, litinterp, litequiv de la fusion /contenu du 09.12, empreintes FP à mettre à jour) et
  `plusdefi.html` (« plan du jour pas plus haut » 11e et 1re, mêmes valeurs sur master). Rien à voir avec ce chantier → /contenu.

## À décider (enseignant)

1. **Plafond « tous chapitres vus » France** (comme le Collège : mesure du 09.12 + 15 Ko ?) : 3e 1'760, 2nde 2'043, 1re 2'017,
   Tle 2'035. Aujourd'hui non plafonné (la 3e est exactement à son plafond du premier chargement).
2. **3e et 4e Collège « tous chapitres vus » à 0,1–0,5 Ko du plafond** (1'784 / 1'784 et 1'900 / 1'900, déjà au bord avant ce
   chantier) : toute fusion qui grossit index.html ou leurs chapitres le dépassera.

## Reste à faire

- 6e, 5e, 4e françaises : rendre paresseuses les lectures de TECH6 / COMPS6 / PRETFR4 / PRETFR5 au chargement (fr5, fr4, fr3),
  puis découper comme la 3e. Pas urgent (marge ≥ 67 Ko).
- Granularité : chaque classe a un chapitre « enrichissement » (plus…) qui touche des notions de plusieurs chapitres ; un élève
  qui en a une en cours charge aussi ces voisins (fermeture). À affiner si besoin (enrichissement rangé par notion à la source).
