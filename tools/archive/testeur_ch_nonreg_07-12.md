# Testeur Suisse : non-régression des changements communs (07.12)

Worktree testeurs, HEAD d944901. Profils CH : 9e, 10e, 11e (track `college`, c'est le nom réel : `Engine.upgrade` force `college` pour tout profil CH hors `mp`), 1re et 2e Collège (grades 12, 13).
Méthode : sondes jetables `tests/_t4s_*.html` (supprimées), Chromium headless, un seul à la fois.
- approxLong : 44'640 tirages bruts (186 notions × niveaux 1–4 × 60 graines), comparaison avant / après `approxLong`, plus contrôle des réponses avec `checkAnswer`.
- Sujet : tous les chapitres de l'année (thèmes du catalogue) × 3 niveaux × 12 sujets, plus des sélections de 5, 8, 12 et 20 notions sur plusieurs chapitres.
- `Engine.make` : 9'280 questions servies, sans erreur.

Chaque point ci-dessous a été vérifié deux fois (deux sondes différentes).

## Points, du plus grave au moins grave

### 1. approxLong casse les écritures périodiques « 0,636363… » (fracper, ensco ; 9e et suivantes) — GRAVE
- Notion **fracper**, 9e : 163 questions sur 800 contiennent un « ≈ », soit environ 20 %. Graine `fracper-1-5` (niveau 1, graine 5) :
  « Dans l'écriture décimale de \(\frac{7}{11}\), quel est le 8e chiffre après la virgule ? »
  Corrigé : « \(\frac{7}{11} \approx 0{,}6364\ldots\)<br>Période de 2 chiffres ; les rangs pairs donnent 3. »
  Le corrigé se contredit : avec « 0,6364… », le 4e chiffre (un rang pair) vaut 4, alors que le texte dit 3. Tout le chapitre repose justement sur l'écriture exacte avec des points de suspension.
- **L'énoncé est modifié**, ce qui est contraire au contrat (« pas l'énoncé »). Avec `fracper` niveau 4, graine 7 (9e), l'énoncé de la partie a) (`parts[0].label`) devient : « a) Combien vaut \(100 \cdot x - x\) si \(x \approx 0{,}9394\ldots\) ? ». L'énoncé général dit pourtant « 0,939393… ».
  La consigne d'une étape (`guide[0].ask`) est aussi touchée. Avec `fracper-2-6` : « \(\frac{1}{11} \approx 0{,}0909\ldots\)<br>Chaque « 09 » est multiplié par 2 ».
- Notion **ensco**, niveau 3 (37 questions sur 800). Exemple : « \(\frac{1}{7} \approx 0{,}1429\ldots\)<br>Le groupe \(142857\) se répète. » Même cas en 13e : « \(\frac{3}{7} \approx 0{,}4286\ldots\) … groupe 428571 ».
- Incohérence dans une même notion : avec 4 chiffres (« \(\frac{2}{11} = 0{,}1818\ldots\) »), l'écriture n'est pas touchée ; avec 6 chiffres, elle l'est.
- Correction proposée :
  - dans `approxStr`, ne jamais approcher un nombre suivi de `\ldots`, `\dots`, `…` ou `...`. Il suffit d'ajouter `(?!\s*(?:\\l?dots|…|\.\.\.))` aux trois expressions régulières ;
  - limiter `approxLong` aux clés de corrigé (`sol`, `hint`, `hints`, `traps[].m`, `guide[].sol`), au lieu d'une liste de clés exclues. Aujourd'hui `label` et `ask` passent.

### 2. approxLong : un décimal exact devient « ≈ » (puiss, 10e)
- Graines `puiss-1-4`, `puiss-1-11`, `puiss-1-13`, `puiss-1-1l` (16 cas sur 240 au niveau 1). Énoncé : « Écris \(7 \cdot 10^{-6}\) en nombre décimal. »
  Corrigé : « \(10^{-6} = \frac{1}{10^{6}} \approx 0{,}000001\) ; \(7 \cdot 0{,}000001 \approx 0{,}000007\). » Le corrigé de l'étape donne aussi « \(\approx 0{,}000007\) ».
- C'est faux, et dans le chapitre même où l'on apprend que \(10^{-6}\) vaut exactement 0,000001.
- Cause : `longPeriodic` prend la suite de zéros « 00000 » pour une période (`/(\d)\1\1$/`).
- Correction proposée : ignorer les zéros dans le test de période (`/([1-9])\1\1$/`, et un bloc répété qui ne soit pas « 00 »). Plus sûr encore : ne rien approcher quand la mantisse sans les zéros de tête a au plus 6 chiffres et ne se termine pas par un chiffre répété différent de 0.

### 3. Le corrigé finit sur « ≈ » alors que la réponse attendue est exacte, et la valeur affichée est refusée (prop 9e, grandmanq 10e, geocomb et droitesrem 1re, trigrel 1re)
- `prop-3-b` (9e, niveau 3, graine 11) : « Pour 6 personnes, une recette demande 400 g de farine. Combien en faut-il pour 10 personnes ? »
  Corrigé : « \(\frac{400}{6} \cdot 10 \approx 666{,}67\) g ». Si l'élève tape 666,67, l'app répond « C'est une valeur arrondie : donne la valeur exacte, en fraction. »
  Même chose pour `prop-2-1d` (275 g, saisie 458,33).
- `grandmanq-3-j` (10e) : « Quelle est sa hauteur (en cm) ? ». Corrigé « \(7^2 : 9 \approx 5{,}444\) cm » ; la saisie 5,44 est refusée et l'app demande une fraction.
- `droitesrem-3-p` (1re) : l'énoncé dit « fraction acceptée » ; le corrigé donne « ≈ 5,333 » sans jamais écrire 16/3.
- `geocomb-3-c` (1re) : le corrigé de l'étape vaut seulement « \(\approx 10{,}67\). », sans 32/3.
- `trigrel-3-5`, étape 1 : corrigé « \(\approx 0{,}355\) » ; 0,355 est refusé et 60/169 est accepté.
- Avant le changement, ces corrigés affichaient 10 décimales, ce qui était déjà faux. Mais le « ≈ » rend la contradiction visible, et le garde-fou `tests/corrige_valeur` accepte désormais ces corrigés (il tolère « ≈ » avec 2 décimales).
- Pour un élève de 9e, « 2000/3 g de farine » est absurde.
- Correction proposée :
  - générateurs prop et grandmanq : prendre des valeurs qui tombent juste, ou poser `round` avec « arrondi au gramme » ou « au centième » dans l'énoncé ;
  - ailleurs : écrire la fraction avant l'arrondi (« = \frac{32}{3} \approx 10,67 »). Par exemple, `approxStr` peut ajouter la fraction quand le nombre approché vaut `spec.value` sans `round`.

### 4. Arrondi partiel : un même corrigé mélange « ≈ 0,3333 » et « 0,333333 … = 3 » (prop, vitesse, gquot, fracops, simil, ucomp, probrat)
- `prop` niveau 4, graine 9 (9e) : « \(2 \div 6 \approx 0{,}3333\) sacs … c) \(9 \cdot 0{,}333333 = 3\) sacs ».
- `vitesse-2` graine 10 (10e, code de la sonde approx) : « \(t = \frac{35}{84} \approx 0{,}4167\) h, soit \(0{,}416667 \cdot 60 = 25\) min ».
- `vitesse-3-1` (Trouve l'erreur) : « \(20 : 60 \approx 0{,}3333\), donc \(1{,}333333\) h et \(v = 64 : 1{,}333333 = 48\) ».
- Autres exemples :
  - `gquot-2` graine 15 : « \(1{,}5 : 9 \approx 0{,}1667\) L … \(0{,}166667 \cdot 60 = 10\) » ;
  - `simil-3` graine 17 : « \(|k| \approx 0{,}00556\) … \(900 \cdot 0{,}005556 = 5\) » ;
  - `fracops-4` graines 2 et 10 ;
  - `ucomp-4` graine 8.
- `probrat-4-1` (2e Collège), indice : « 12/(x + 3) + 12/(x − 3) ≈ 2,133 mène au 2e degré ». Une équation à résoudre avec « ≈ » ; le corrigé, lui, écrit bien 32/15.
- Ce n'est pas une régression au sens strict, puisque « = » était déjà faux. Mais le corrigé affiche maintenant deux précisions différentes côte à côte.
- Correction proposée : dans les générateurs, garder les fractions jusqu'au bout (2/6 = 1/3 ; 35/84 h = 5/12 h ; 25/4500 = 1/180 ; 32/15).

### 5. Sujet de préparation : durée annoncée jusqu'à « environ 80 min » quand le sujet ne s'appuie pas sur la banque riche
- Sélections de 12 notions ou plus, sur plusieurs chapitres (9e à 2e Collège) : 18 ou 19 questions (A 8, B 8, C 2–3). La durée affichée va de 35 à 80 min (exigeant ≈ 75–80).
- Le passage de 5 à 8 questions en partie A ajoute de 5 à 10 min. Un sujet tiré de la banque riche reste fixé à 45 min, alors que sa partie A est passée à 6 questions.
- Pour un élève du CO, « environ 80 min » ne ressemble pas à une évaluation de 45 min.
- Correction proposée : plafonner A à 6 quand B compte 4 exercices, ou plafonner la durée, ou passer B à 3 exercices au-delà de 8 notions. Pour la banque riche, recalculer la durée à partir de A au lieu de la fixer à 45.
- Le reste est correct, voir plus bas.

### 6. recentCalc : le contexte « balle » des profils suisses est compté comme une suite géométrique
- Après des séances simulées en 1re et 2e Collège, `calcFam` renvoie `sg` pour `ineq2`, `f2trois` et `probeq2`. Ce sont des projectiles (« On lance une balle… », « Depuis le haut d'une falaise… », ctx `balle` dans ch1c_eq.js, ch1c_f2b.js, ch3c_ana.js), pas des rebonds.
- Effet faible : une question « balle » est évitée si une autre vient d'être posée, toutes notions confondues. Ce n'est pas nuisible, mais la famille est fausse.
- Aucune erreur, aucune boucle : 9'280 `make`, `recentCalc` vaut `["","",""]` en 9e–11e.
- Correction proposée : n'appliquer `CALC_FAM` qu'aux profils FR, ou renommer le contexte français (« balle-rebonds »).

### 7. multdiv : nouveau libellé correct, un peu lourd (faible)
- 30 graines (9e), toutes justes. Exemple : 48 → réponse 6, avec « Paires : 1 · 48, 2 · 24, 3 · 16, 4 · 12, 6 · 8 ». Les carrés sont justes aussi : 36 → 6, 64 → 8.
- « Dernier diviseur de la liste avant que les paires se répètent (il ne dépasse pas son partenaire) ? » est une phrase sans verbe, assez longue pour un élève de 9e.
- Proposition : « Quel est le plus grand diviseur qui ne dépasse pas son partenaire ? »

### 8. Sujet 11e « Systèmes » (banque sys11) : en partie C, deux exercices commencent par la même consigne (faible, pas une régression)
- « Pour chaque affirmation, dis si elle est vraie ou fausse, et justifie. » revient deux fois dans 5 à 8 sujets sur 36. Les affirmations diffèrent, mais l'élève voit deux fois le même exercice.
- Proposition : en partie C, pas deux « raison » du même type.

## Ce qui va bien (une ligne par point)
- **Réponses acceptées** : inchangées. `approxLong` saute `spec` (parties et étapes comprises), `traps[].v` et `choices` ; aucune chaîne de `spec` n'est modifiée.
- **TeX** : aucun TeX cassé (accolades équilibrées sur 44'640 tirages), aucun « ≈ ≈ » ni « \approx \approx ».
- **frThouPart / frLocal** : jamais appliqués en Suisse. Tous les appels sont protégés par `system === "FR"` (`finalize`, `frThou`, `frDom`, `frLocalSafe`) ; le « · » reste le produit (ex. multdiv « 1 · 48 »). Pas d'espace fine des milliers, ni PGCD/PPCM, ni « antécédent » en profil CH. Les « × » rencontrés sont du texte brut des générateurs (« 3 cm × 8 cm », « 4 × 100 m ») et existaient avant.
- **Sujet de préparation** :
  - aucun doublon de forme en partie A, aucune question hors des notions choisies, aucune erreur (après chargement complet des scripts) ;
  - la banque riche sort toujours (100 % des sujets des chapitres qui en ont une) ;
  - jusqu'à 12 notions, toutes apparaissent dans chaque sujet ; au-delà, 60–75 %, rotation voulue.
- **engine make / recentCalc** : 0 erreur sur 9'280 questions CH.
- **Euro en Suisse** : seulement dans la notion `change` (taux EUR/CHF, « hôtel en France / en Suisse ») et `prop-4` (change). Contexte suisse légitime.
- Non fait : la page existante `tests/france.html#section=france` (contrôle « profils suisses inchangés ») n'a pas fini dans le budget de 135 s de temps virtuel ; à relancer avec la suite normale.
