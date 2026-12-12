# Testeur France, ronde 6 : parcours d'élève avec erreurs (5e, 4e, 2nde), 07.12.2026

Base : master 4801328 (worktree testeurs, lecture seule). Sonde Chromium headless (tests/_t7*.html, tous les fichiers de
build.py chargés) : `Engine.make(état FR, notion, niveau 1–3, graines 1–8)` pour chaque notion « de l'année »
(`Engine.catalog(profil).filter(c => c.current)`), puis pour chaque question : pièges rejoués (`checkAnswer` + `diagnose`),
erreurs typiques simulées (bonne réponse + 1, signe opposé, × 10 → `diagPlus`), valeur attendue cherchée dans le corrigé,
pas à pas (`guide`) contrôlé étape par étape. 3 cas rejoués dans le vrai `runGuide` (src/app.js) pour vérifier le rendu.
Rappel : en 5e, `difficultyCap` plafonne le niveau à 2. Les constats de niveau 3 en 5e ne concernent donc que Jour J et les sujets.

## Graves

### 1. Pas à pas d'une seule étape intermédiaire : « Bravo, tu as reconstruit la solution » et la récompense, alors que le calcul n'est pas fini
- **Classes / volume** : 5e 286 questions sur 1 512 (19 %), 4e 206/1 392, 2nde 32/1 032. La dernière (souvent l'unique) étape n'est pas la réponse.
- **Exemple** : `fracadd-1-4` (5e, niveau 1, graine 4) « Calcule… : 3/4 − 2/3 ». L'élève se trompe, clique « On le fait ensemble ». Il voit « Étape 1 sur 1 · Dénominateur commun (produit des dénominateurs) ? », répond 12, puis « ✓ Oui. 12. **Bravo, tu as reconstruit la solution.** » et le corrigé. Il n'a calculé ni 9/12 − 8/12 ni 1/12.
- Autres exemples : `prio-3-7` (5e) « Coût total (€) ? » seulement ; `decdiv-1-1` « nouveau diviseur ? » seulement ; `volpave-1-4` « Volume de A ? » seulement ; `fractout-1-2` (4e) « À pied ? », « En bus ? » sans les vélos ; `pct` et `fracops` en 2nde.
- **Cause** : guides d'amorce d'une étape dans src/fr_act.js (helper `V(…, [GR(…)])`, p. ex. l. 566, 1082, 1169). src/app.js:3079 juge « reconstruit » sur `nOk === q.guide.length`. Le rappel `full` appelle alors `opt.onGuided(delta)` (app.js:3012) et rend la moitié de la perte.
- **Correction** : dans `runGuide`, si la dernière étape n'est pas la réponse (`guideFinale` faux), ajouter une étape finale « Résultat ? » avec `q.spec`. Sinon, afficher « Tu as fait le début ; voici la suite » et ne pas passer `full = true`. Mieux : compléter ces guides dans fr_act.js.

### 2. 2nde : message de piège absurde, « Le nombre de les valeurs qui annulent le dénominateur… »
- `fracconv-1-1` (2nde, graine 1) « Écris 0,08 sous forme de fraction irréductible », réponse 0,008. L'élève lit : « Le nombre de les valeurs qui annulent le dénominateur est le nombre de chiffres après la virgule : ici 100. »
- **Cause** : la 1re règle de `FR_ZERO` (src/curriculum.js:191, « zéros du dénominateur » → « les valeurs qui annulent le dénominateur », pensée pour les fonctions) s'applique aux zéros d'un nombre. Texte d'origine : src/ch11_no.js:299.
- **Correction** : ne pas appliquer la règle après « nombre de » ni devant « est le nombre de chiffres ». Ou réécrire la source : « Autant de chiffres après la virgule que de zéros dans le dénominateur ».

### 3. 2nde : l'heure devient « p » dans le corrigé (« x = 7/4 p. »)
- `droitesinter-3-1` (2nde) « Deux randonneurs… à 20 et 4 km/h. Au bout de combien d'heures se rencontrent-ils ? ». Corrigé : « on égalise : 24x = 42, x = 7/4 **p**. ». Aussi en graine 3 (« x = 5/2 p. »).
- **Cause** : `frIdTxt` (src/curriculum.js:249) remplace toute lettre « h » isolée par « p » dans `droites` et `droitesinter` (ordonnée à l'origine). L'unité « h » est touchée. Source : src/ch_mp2.js:479.
- **Correction** : ne remplacer « h » que dans une formule (`y = mx + h`, « h = … »), jamais après un nombre ou une fraction suivi d'un point, ou exclure `\) h`.

## Moyens

### 4. « Les racines sont excluses » (faute d'accord), 2nde
- `lectgraph` / `affzero`, résolution graphique (5 tirages sur 1 032) : piège « Inégalité stricte : les racines sont **excluses**. »
- **Cause** : src/curriculum.js:198, `[/\bracines sont (in|ex)clus\b/g, "racines sont $1cluses"]` donne « incluses » et « excluses ».
- **Correction** : deux règles, « exclus » → « exclues » et « inclus » → « incluses ».

### 5. Pas à pas : « Réponse de l'étape : 0,166666667 » au lieu de la fraction
- Rendu réel de `fracrep-1-1` (5e) dans `runGuide` : « Que vaut une graduation ? (fraction) → Pas tout à fait. Réponse de l'étape : **0,166666667**. 1/6. » Même chose pour `proba6-1-4` (« 0,1666666667 ») et `fracmul-1-2` (4e, « 0,1111111111 »). En 2nde, `fracops` et `eq1` affichent « −1,333333333 » ou « −2,333333333 ».
- **Volume** (borne haute, certaines étapes ont un arrondi) : 63 étapes en 5e, 118 en 4e, 137 en 2nde. La valeur n'est pas écrite telle quelle dans le corrigé de l'étape.
- **Cause** : src/app.js:3108–3110. `gv` vaut `toPrecision(10)`, et la recherche dans `g.sol` échoue quand la solution est écrite `\frac{1}{6}`.
- **Correction** : ne pas ajouter « Réponse de l'étape » si `g.sol` contient `\frac`, `\sqrt` ou `\pi`. Sinon, formater la valeur en fraction (`fracStr`) quand elle n'est pas décimale.

### 6. Messages de piège qui donnent la réponse avant le 2e essai
Le premier essai faux affiche le diagnostic, puis l'élève réessaie (app.js, `check`, « Pas encore. Réessaie ! »). Ces messages contiennent la réponse :
- `decdiv-1-1` (5e, 14 ÷ 0,5, réponse 2,8) : « Vérifie : 28 × 0,5 = 14. » (src/fr_act.js:1082) ;
- `quadri-3-6` (5e) : « Un carré a 4 axes : 2 médianes et 2 diagonales. » ;
- `prop-3-3` (5e) : « On cherche une masse : 4 fois 2,5 kg. » (réponse 10) ;
- `solides-1-2` (4e) : « un pavé a 6 faces, 12 arêtes et 8 sommets » ;
- `rac-2-1` (2nde) : « a est la racine du carré : √64 = 8. » ;
- `multdiv-3-4` (2nde) : « Le dernier multiple est 6 × 33 = 198. » (réponse 33) ;
- `ordgr-1-5` : « 3 800 » ; `ineq1-1-2` : « 3 est solution » ; `tauxevol-1-1` : « évolution de 44 % » ; `compdiff-2-4` : « k = 7 ».
- **Volume** : 22 tirages en 5e, 10 en 4e, 27 en 2nde.
- **Correction** : reformuler sans la valeur (« Vérifie en multipliant ton résultat par 0,5 », « Compte les médianes et les diagonales »). Ou n'afficher ces messages qu'après l'échec final (marque `t.fin` sur le piège).

### 7. Ratio (4e) : messages en « x » et « y », notation « 1 : 3 » refusée, erreur « non simplifié » non reconnue
- `ratio-1-4` (4e) « 9 filles et 27 garçons. Écris le ratio filles : garçons sous forme simplifiée au maximum. Réponds « a ; b ». »
  - « 1:3 » ou « 1/3 » → « Je n'arrive pas à lire ta réponse · Donne deux nombres séparés par « ; » (x d'abord, puis y). »
  - « 3 ; 1 » → « Les deux valeurs sont justes, mais dans le mauvais ordre : x d'abord. »
  - « 9 ; 27 » (l'erreur typique) → aucun diagnostic, et l'indice est hors sujet (« on partage en a + b parts… »).
- **Cause** : messages génériques de `checkAnswer` pour `pair` (src/expr.js:682, 688). Le seul piège (`v: a/b`, src/fr_college.js:214) est inatteignable, car une réponse lue comme un nombre est déclarée illisible.
- **Correction** : messages neutres (« dans l'ordre demandé »). Accepter « a : b » pour un ratio. Ajouter un piège `spec` pour le couple non simplifié (« Divise les deux nombres par leur plus grand diviseur commun »).

### 8. Indices génériques hors sujet, affichés dès la première erreur
L'indice de la notion (`HINTS[id]`, src/engine.js:1529) ne correspond pas à la forme tirée :
- `multdiv` (5e), divisions euclidiennes, minutes, cars : « Les diviseurs vont par paires : 1 et n… » ;
- `relrep` (4e), distances et partage d'un segment : « plus un nombre est à gauche, plus il est petit » ;
- `solides` (4e), longueur totale des arêtes d'un cube : formules n + 2 faces, 3n arêtes ;
- `eqfrac` (4e), « Résous en divisant d'abord : 6(x + 7) = 72 » : « Multiplie chaque terme… par le dénominateur commun » (contradictoire) ;
- `puiss` (4e), « Écris 10⁴ sous forme d'un nombre entier » : « Exposant négatif : a⁻ⁿ = 1 ÷ aⁿ » ;
- `rac` (2nde), « Écris √384 sous la forme a√6 » : « Pour l'encadrer, cherche les carrés parfaits voisins » ;
- `quadri-3-6` (5e), axes du carré : indice sur le parallélogramme.
- **Correction** : indice par contexte (`HINT_VAR` / `q.hint` dans le générateur) pour ces formes. À défaut, l'indice neutre « Relis l'énoncé et fais un calcul à la fois. »

### 9. 2nde : « pente » au lieu de « coefficient directeur »
- 31 tirages sur 1 032 (`affine`, `droites`, `affzero`) : « Lis la pente de la droite tracée », « Quelle est la pente de la droite d'équation cartésienne 4x + 5y + 3 = 0 ? », « Parallèle : même pente −2 », « La pente est positive (la droite monte) ».
- Le programme de 2nde dit « coefficient directeur ». `FR_WORDS` n'a pas de règle.
- **Correction** : dans `frIdTxt` pour une classe ≥ 2nde, « pente » d'une droite → « coefficient directeur ». Garder « la pente » d'un toboggan ou d'une route (`pyth`).

### 10. 5e : énoncé coupé en deux par `colonBreak`
- `angtri-2-2` et `angtri-3-5` (5e) : l'élève lit « Les points E, F et I » puis, à la ligne, « La demi-droite [FA) forme avec [FE) un angle… ».
- **Cause** : src/fr_act.js:775, « Les points E, F et I : la demi-droite… ». `colonBreak` coupe au « : » et met une majuscule.
- **Correction** : « On considère trois points E, F et I et une demi-droite [FA). Elle forme… ».

### 11. 5e–4e : PGCD et « méthode des différences » dans le pas à pas de `fracsimp`
- `fracsimp-1-6` (5e) : « Tout diviseur commun de 6 et 15 divise aussi leur différence. Calcule 15 − 6. », puis « Cherche le plus grand diviseur de 9 qui divise aussi 6 / PGCD = ? ». L'indice dit aussi « Irréductible : on divise par le PGCD. » (25 tirages en 5e, 24 en 4e).
- Le PGCD et cette propriété ne sont pas au programme du cycle 4. En 5e, on simplifie avec les critères de divisibilité ; en 4e, avec la décomposition en facteurs premiers.
- **Cause** : `pgdcGuide`, src/generators.js:117–119.
- **Correction** : un guide FR « Par quel nombre peux-tu diviser 6 et 15 (critères de divisibilité) ? », puis « Peut-on encore simplifier ? ». Retirer « PGCD » de l'indice en 5e.

### 12. 4e : point médian « · » dans le pas à pas des relatifs
- `rel-2-1` et `rel-2-2` (4e) : « **· et :** ont la même priorité : on commence par la gauche. La division d'abord ? », alors que l'énoncé écrit « × ».
- **Cause** : src/ch11_no2.js:88 (et la même phrase en src/engine.js:224). La règle de `frIdTxt` exige un caractère avant « · ».
- **Correction** : en France, « × et ÷ ont la même priorité » (texte FR propre), ou une règle `^·` dans `frIdTxt`.

## Mineurs

### 13. Corrigé « x = −6, donc x = −6 » et étape redite (2nde)
`eq1-2-4` : « Les x² s'éliminent : x = −6, donc x = −6. » Le guide demande deux fois « x = ? » (étapes 2 et 3). Cause : src/ch1c_eq.js:79 quand le coefficient restant vaut 1. Correction : sauter le « donc » si k = 1, et fusionner les étapes 2 et 3.

### 14. Indice « Zéros : sur l'axe des abscisses » en 2nde
Il reste dans `lectgraph` (12 tirages), alors que le corrigé dit « racines ». Cause : src/ch1c_fct.js:440 ; `FR_ZERO` ne couvre pas « Zéros : ». Correction : `[/\bZéros :/g, "Racines :"]` en lycée.

### 15. « Trouve le monôme M » (4e)
`monomes-3-1` : « Trouve le monôme M, de coefficient positif, tel que M² = 64x⁶ ». C'est le reste du point « monôme » déjà connu : `FR_WORDS` ne couvre que « Écris le monôme » et « ce monôme » (src/ch11_litt.js:240, 244). Correction : « Trouve l'expression M ».

### 16. Français
- « la même aire que un rectangle » : `rac-3-6`, 2nde, src/ch11_no2.js:222 ; écrire « qu'un ».
- « La virgule se déplace d'un rang de trop peu » : `ucomp`, `uvol`, src/gen3.js:210 ; écrire « d'un rang de moins qu'il ne faut ».
- « 3² n'est pas 3 × 2 c'est 3 multiplié 2 fois par lui-même » : `puiss-1-1`, 2nde ; c'est inexact, écrire « c'est 3 × 3 ».
- « x = -10 ÷ -2. » : `eq1-1-1`, 2nde ; parenthèses manquantes, écrire « −10 ÷ (−2) ».

### 17. « Nombre mixte » (5e, 4e)
19 tirages (`fracrep`, `multdiv`, `fracconv`) : « Écris 13/4 sous forme de nombre mixte ». Ce terme n'est pas employé en France. Écrire « comme la somme d'un entier et d'une fraction inférieure à 1 ».

### 18. Corrigés non simplifiés ou avec un décimal tronqué
- `prop-1-4` (5e) : « pour 4 : 13,333333 × 4 = 160/3 ≈ 53,33 g » ; écrire 40/3 × 4.
- `rac-1-1` (2nde) : « √9/√81 = 3/9 », sans « = 1/3 ».
- `fracrep-1-1` (5e) : « = 20/6 », sans « = 10/3 ».
- `affine-2-2` (2nde) : « Pente 1/3 = 1/3 ».

### 19. Milliers sans espace dans quelques corrigés
« 20000 ÷ 125,6 » (`disque-2-3`, 5e), « √10000 » (`pythrec-3-8`, 4e), « √25600 » (`rac-2-7`, 2nde). Écrire « 20 000 », « 10 000 », « 25 600 ».

### 20. Piège en double inatteignable (4e, 2nde)
`factor-2-6` : le 2e piège `4*x*(4*x)` est équivalent au 1er (`4*x*4*x`) et ne s'affiche jamais. Son message donne en plus la réponse (« Il reste 1 de 4x : 4x(4x + 1) »). À retirer.

## Vérifié sans problème

- **Volumes** : 5e 63 notions, 1 512 questions ; 4e 58 notions, 1 392 questions ; 2nde 43 notions, 1 032 questions (niveaux 1 à 3, graines 1 à 8). Aucune exception, aucune question vide.
- **Pièges** : 6 197 rejoués (2 350, 2 178 et 1 669). Aucun piège dont la valeur coïncide avec la bonne réponse, aucun piège jugé « juste » par le correcteur. Chaque réponse piège déclenche son propre message, sauf 8 cas : 2 couples du ratio (point 7), 3 doublons de `factor` (point 20) et 3 faux positifs de la sonde (`sci` tapé « 6.02e-7 » ; « 6,02 × 10^(−7) » est bien reconnu).
- **Pas à pas** : 2 867 guides, 5 728 étapes. Aucune valeur NaN ou indéfinie. Hors points 1, 5, 12 et 13, les étapes relues (environ 120) découlent des précédentes, et la dernière donne la réponse.
- **Erreurs typiques** (8 700 réponses simulées) : les messages de signe, de virgule, d'inverse et de « nombre de départ » sont pertinents. Les numéros de choix et les comptages ne reçoivent pas de message de calcul.
- **Notations France** dans les énoncés, corrigés, pièges, indices et étapes : aucun « CHF », franc, lieu suisse, « CO », « 11e » (hors ordinaux « 11e valeur »), septante ou nonante, aucune apostrophe des milliers, aucun point décimal hors code Python (`algopy`). « × » partout, hors point 12. « Antécédent » en 4e sans résidu de « zéro » mal remplacé.
- **Corrigés** : la réponse figure dans le corrigé, aux écritures fractionnaires près. Exception connue : `volpave-1-4` (5e) « A : 72 cm³ ; B : 60 cm³ » sans la différence 12. C'est le même défaut que dans les rapports du 06.12 et de la 3e ronde, toujours présent sur 4801328.
