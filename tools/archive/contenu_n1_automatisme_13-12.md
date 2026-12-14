# /contenu — règle « N1 = automatisme » (13.12 soir)

Décision de l'enseignant (13.12 soir) : « applique la règle N1 = automatisme », pour tous les systèmes, 1re Collège comprise.
Un N1 est un automatisme de l'année : une seule étape, une méthode connue, des données mâchées. Il n'a ni contexte long, ni
« trouve l'erreur, puis… », ni calculatrice, ni enchaînement de deux techniques. Cette règle remplace la carte 1 de l'audit
1re C (« garder les N1 à deux étapes en 1re »). Référence pour la France : rapport local `analyse_automatismes_fr_13-12.md`
(listes (c) et trous). Aucun texte des sources de référence n'a été repris : tous les énoncés sont rédigés ici.

## 1. Règle vérifiable (contrôle automatique)

**Page** : `tests/difficulte.html`, qui est une page de thème existante, avec un 2e bloc. Le contrôle tire le niveau 1 réel par
`Engine.make(state, id, 1, graine)`, avec 30 graines par notion au programme de la classe. Il porte sur cinq classes : FR7,
FR8, FR9, CH11 et CH12.

**Critères mesurés** sur chaque tirage :
- **étapes** : un pas à pas de 3 étapes ou plus (une étape plus le résultat, c'est 2 au plus) ;
- **long** : un énoncé de plus de 160 caractères, sans compter les formules (chacune compte pour 1) ni les propositions de QCM
  (« 1) », « (1) ») ;
- **parties** : une question en plusieurs parties ;
- **marqueurs** dans l'énoncé : « puis », « erreur », « calculatrice » (« sans calculatrice » est permis), « arrondi / au dixième… ».

**Cas connus** : `tests/n1_auto_connus.js` (clé `classe|notion|forme` → raison mesurée).
- **Seuil** : 0 nouveau cas.
- **La liste ne peut que diminuer.** Un cas connu qui n'en est plus un (forme réglée, passée au N2 ou retirée) fait échouer
  la page avec « à retirer », et `N1_AUTO_MAX` ne se relève jamais.
- Le mode `#n1dump` liste les cas observés : il sert à retirer les cas réglés, jamais à en ajouter sans décision.

**Complément** pour la Suisse : la règle exécutable de `tools/diff_attr.py` (étapes, piège, données, méthode).
- `--controle` CH11 et CH12 est vert.
- `diff_attr_connues.txt` passe de 213 à 174 lignes (`--connues` relancé : uniquement des divergences réglées).

**Mécanisme** dans `src/engine.js`, pour les notions partagées : table `N1_VERS_N2`, par système (« FR ») ou par classe (« FR9 »,
« CH11 »).
- Les formes listées sont écartées du tirage du N1 (`build`, nouveau tirage).
- Elles sont servies au N2, à raison de 3 tirages sur 10.
- Les autres profils gardent exactement leur tirage. Pour la Suisse, seules les classes 11e et 1re ont changé
  (`suisse_ref` : 11college|eq2disc et 19 notions de 12college).

Pour la 1re Collège, les compositions sont propres à la classe (`src/riche_1c.js`) : les déplacements y sont faits
directement, dans les lignes `add`.

## 2. Ampleur par classe

Le mot « contrôlées » désigne les formes N1 tirées par le contrôle. Les formes N1 « avant » et « après » ont été comptées sur
40 graines par notion (sonde).

| classe | formes N1 contrôlées (avant → après) | passées au N2 | nouvelles formes N1 (générateurs) | cas qui restent (contrôle) |
|---|---|---|---|---|
| 5e FR (FR7) | 359 → 314 | 46 | 0 | 52 |
| 4e FR (FR8) | 348 → 304 | 52 | 5 | 55 |
| 3e FR (FR9) | 410 → 363 | 75 (71 + 4 d'autodnb) | 17 | 86 |
| 11e CO (CH11) | 353 → 352 | 1 (eq2disc ramener1) | 0 | 96 |
| 1re Collège (CH12) | 416 → 388 | 55 | 25 | 116 (critères mesurés) ; règle diff_attr : 3 (geocomb) |

Au total, 405 cas connus restent dans le contrôle, contre 550 à la première mesure (avant les changements, propositions
« (1) » encore comptées). Partout, chaque notion garde au moins 3 formes au N1.

### France (5e, 4e, 3e)

**Passées au N2** : la liste (c) du rapport, plus les formes marquées « puis », « erreur », « calculatrice » ou « arrondi »,
en gardant au moins 3 formes au N1.
- Quand il serait resté moins de 3 formes, seules les pires formes passent au N2. Exemples : en 5e, fracadd erreur, trois et
  budget ; en 4e, pyth erreur, cerf-volant et mât ; en 3e, pyth erreur, hyp-arrondi, cath-arrondi et terrain.
- Sont ajoutées, parce que la redistribution des tirages les a fait apparaître : en 3e, eq1 erreur, premiers pb-sachets,
  proba cible et ucomp alu.

**Nouveaux automatismes**, rédaction maison (`src/fr_trous.js`, bloc `AUTO_N1_FR`, f.fr, f.co = []) :
- `reduire` (4e, 3e) : conventions d'écriture. Ce sont des QCM : 3 × x = 3x, x + x + x = 3x, x × x × x = x³, 4 × x × 3 = 12x.
- `litelab` (3e) : 2n pair, 2n + 1 impair, entier suivant ou précédent (trou n° 1 de 3e).
- `fracops` (3e) : × direct, ÷ direct, entier × fraction (6 × 2/3). Les anciens N1 de 3e (rebond, priorités) passent tous au N2.
- `diagr` (4e, 3e) : moyenne directe de 3 ou 4 valeurs.

**autodnb** (`src/fr_3e.js` et sa composition dans `src/fr_act.js`) : le N1 ne sert plus que des automatismes en une étape.
- Les 6 nouvelles formes : pourcentage d'un nombre, développer k(x + a), ax = b, fraction irréductible, puissance d'un
  négatif, probabilité avec un dé.
- Les 4 anciens N1 (fraction + produit, puissances de 10 combinées, évolution, Pythagore) passent au N2.
- Effet de bord voulu : autodnb est aussi servi en reprise en 2nde, 1re et Tle FR (`france_ref`).

### 1re Collège

Les **58 N1 à deux étapes** de l'audit (règle diff_attr) sont tous traités, sauf geocomb (carton, toit, tuyau : géométrie
avec figure, laissée à l'agent des figures).
- Les formes sont passées au N2 dans `src/riche_1c.js`, et `diff_attr.json` est à jour (niv, note « 13.12 soir »).
- 25 nouveaux N1 (attributs « lu ») :

| notion | nouveaux N1 |
|---|---|
| ineq2 | zéros donnés et signe de a ; facteurs donnés ; signe en un point |
| f2expr | forme canonique (sommet et a) ; forme factorisée (zéros et a) ; zéro double |
| ineq | ax < b avec a > 0 (sans piège) ; x + b < c ; vérifier une solution |
| sysineq | intersection donnée ; vérifier une solution |
| sys3 | vérifier un triplet ; remonter une substitution |
| factor2 | x² − b² ; carré parfait, sans mise en évidence |
| optim | valeur de l'extremum, abscisse donnée ; maximum ou minimum |
| morceaux | calculer une image ; choisir l'expression |
| contrex | reconnaître un contre-exemple |
| inter | point commun ou non |
| interpar | quelle équation résoudre |
| f2trois | un point → une équation ; passe par ? ; c lu sur l'axe des y |

Par le moteur : bicarre, f2formes, ineqfrac (2), sysgraph, transf et trigrel. TECH (T12) et les phrases de niveau (C12L) sont à jour.

### 11e CO

Seul eq2disc ramener1 est déplacé. C'était le seul N1 non conforme à la règle diff_attr ; `DIFF_EXP` est à jour.

## 3. Restes (passage suivant)

- **405 cas connus** du contrôle, dont 96 en 11e et 116 en 1re. Ce sont surtout :
  - des « étapes 3 » : un pas à pas détaillé, souvent sur un automatisme (symax axes, decadd calcul…), donc à alléger plutôt
    qu'à déplacer ;
  - des énoncés longs : tableaux (filtre6, statfreq), perspective cavalière.

  Pour chaque notion : lire, puis passer au N2 ou réécrire, puis retirer la ligne de `tests/n1_auto_connus.js`.
- **Notions entières sans automatisme**, à doter de vrais N1 avant de les vider :
  - 5e : aire3, decprob, probeq ;
  - 4e : ucomp ;
  - 3e : gquot, modaff, trigo, volcomp.
- **Trous non comblés** :
  - **droite graduée et repère** (placer et lire un décimal ou un relatif ; quel point est en (2 ; −1)) : il faut une figure
    graduée sans la réponse ; `FIG.numberLine` étiquette chaque graduation et montrerait la réponse. C'est à faire avec
    l'agent des figures (src/figures.js n'a pas été touché) ;
  - aire du disque en 4e et 3e : `disque` n'est pas au catalogue ;
  - 4 × 3 = 3 + 3 + 3 + 3 ; partage en trois parts (ratio) ; « quelle égalité de Pythagore ».
- **1re Collège** : geocomb (3 N1 à deux Pythagore, à voir avec les figures).
- **Autres classes** (9e, 10e, 2e–4e Collège, 6e, lycée FR) : elles ne sont pas encore dans le contrôle. Il faudra ajouter
  chaque classe à `CLS` dans tests/difficulte.html, puis compléter la liste avec ses cas, avec une décision : la liste ne
  peut que diminuer.

## Vérifications

- Le build est passé.
- Les références sont régénérées :
  - `france_ref` : 100 notions-profils, toutes françaises ;
  - `suisse_ref` : 11college|eq2disc et 12college seulement. Une 1re version touchait aussi la 10e et la 9e : les nouvelles
    entrées VARX entraient dans les réserves `old()` des autres classes. C'est corrigé par `f.co = []`.
- `tools/test_nom.py` est OK, et `diff_attr --controle` est OK en CH11 (52 connues) et en CH12 (122 connues).
- `tests/difficulte.html` est OK : 405 cas connus.
- **Suite complète ROUGE (7 pages sur 128), AUCUN COMMIT** : travail laissé non commité dans le worktree contenu,
  avec une copie `~/Projets/5min2maths-wt/n1_automatisme_13-12_NON_COMMITE.patch`. Une suite dure 53 min : il n'était pas
  possible de corriger et d'obtenir une suite verte avant 20 h 45.
  - `ref_matu` : la règle « ≥ 4 formes par niveau » de la 1re n'est plus tenue au N1 pour contrex, transf, sysgraph, sys3,
    sysineq, factor2, f2expr… (3 formes chacune) → il faut une 4e forme N1 par notion (ou une décision de l'enseignant).
  - `separation` : en 5e FR, des N1 ont moins de 4 formes ou moins de 3 techniques (dec10, decadd, fractout, ulong, perim,
    multdiv…). La grille du 11.12 dit qu'un N1 « peut n'avoir que 1 ou 2 techniques » : il faut adapter la règle du test
    au N1 (décision) et ajouter des formes là où il en manque.
  - `corrige_valeur#jeu=rouge` : « TeX hors formule » dans les corrigés de morceaux-1 et sys3-1. C'est CORRIGÉ après la
    suite, mais pas revérifié.
  - `corrige_valeur#jeu=c12` : 10 écarts notion-niveau à lire (nouvelles formes de 1re).
  - `enonces` (pas_a_pas_maches), `questions` (qcm), `revues_eleves` (retours, 4) : à lire. Ce sont probablement les nouvelles
    formes : QCM « (1) oui (2) non », et un pas à pas en une étape.
