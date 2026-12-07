# Testeur — non-régression 7 (changements communs de la 6e ronde)

Base testée : master 8e872eb (worktree testeurs), comparé à 4801328 (avant les changements de la ronde 6) et à 061c1e3.
Sondes Chromium headless : Engine.build + Engine.finalize({profile}), 14 profils (CH 9, 10, 11 CO ; CH 12–15 ; FR 6e–Tle),
toutes les notions du catalogue, puis runGuide simulé dans le DOM (saisie dans les input, clic .gok). Lecture seule de src/.
Notation : « CH11 scicalc-2-1 » = profil, notion, niveau 2, graine 1.

## Grave

### 1. Étape finale ajoutée alors que la dernière étape donne déjà la réponse (92 % des ajouts)
- Notions : polyop, factor2, trinfact, f2expr, fracrat, tradalg, factor, idrem, eq2, litelab, gquot… (CH 10–15, FR 1re–Tle).
- Volume : 62'192 questions guidées (12 graines × niveaux 1–3) ; étape ajoutée 1'265 fois, dont **1'162 où la dernière étape
  était déjà la réponse** (vérifié : la réponse de la dernière étape est acceptée par checkAnswer(q.spec)). Pour polyop et
  factor2 (CH 12–15), c'est 100 % des questions tirées.
- Exemples :
  - CH12 polyop-1-1 : étape 1 « Résultat » [4x² − 32x + 64], puis « Et maintenant, le résultat de la question ? » [la même].
  - CH11 factor-3-2 : « Factorise encore la parenthèse : » [3(x − 2)(x + 2)], puis la même chose redemandée.
  - CH11 gquot-3-12 : « Temps en heures (au centième si besoin) ? » [16,67, round 0,01] vs q.spec 16,666…, round 0,01.
  - CH10 litelab-3-3 : « Divise par 3 : » [n] vs q.spec « 1*n ».
- Cause : src/engine.js:449-453 `guideFinale` compare les specs non numériques par `JSON.stringify` (src/app.js:3097) :
  `form`, `minFactors` (ajoutés par finalize/mark), écriture différente (« 1*n », « (x)^4 ») ou valeur non arrondie
  suffisent à déclarer « pas la réponse ». Pour les valeurs, la tolérance ignore `round`.
- Effet : l'élève retape exactement ce qu'il vient d'écrire ; si la dernière étape n'avait pas de `form` (« Développe et
  réduis : »), elle accepte une forme que l'étape ajoutée refuse ensuite par « Pas tout à fait. » sans explication.
- Correction proposée : dans runGuide, ne pas ajouter l'étape si la réponse de la dernière étape est juste pour la question :
  value → `|a − b| ≤ max(a.round, b.round, 1e-9)` ; expr → `Expr.equivalent(parse(a.expr), parse(b.expr))` ; set/pair →
  mêmes valeurs (sameValue). Garder `guideFinale` strict pour l'usage de finalize (guide unique redit) si on le souhaite.
  Les 103 ajouts restants sont légitimes (tabsignes, coordonnées à assembler, eqirr « aucune », scicalc).

### 2. Étape finale en notation scientifique : bonne valeur refusée, réponse affichée « 0/2 » ou « 6e−13 »
- Notion : scicalc, CH11 niveaux 2–3 (11 questions sur 24 tirées, seule notion où l'étape ajoutée porte `sci`).
- Simulation DOM, CH11 scicalc-2-1 : étapes 60, −14, −13 justes, puis l'étape finale :
  `[0,0000000000006] → « Pas tout à fait. Réponse de l'étape : 6e−13. »` puis « Voici la solution complète (3 étapes
  justes sur 4) ». Même chose avec « 60*10^-14 ».
  CH11 scicalc-3-5 (valeur 1,9999999999999998e-17) et scicalc-2-3, 2-12, 3-7 : **« Réponse de l'étape : 0/2. »**
- Cause : src/app.js:3124 ne traite que `invalid` / `calc` ; un statut `form` (« écris-la en notation scientifique ») est
  compté faux et son message est perdu. src/app.js:3130 `gv` = `String(6e-13)` → « 6e−13 ». src/app.js:3134 : la boucle des
  fractions accepte d = 2, n = 0 pour toute valeur < 1e-9 (|0/2 − x| < 1e-9).
- Correction proposée : traiter `r.status === "form"` comme `invalid` (afficher r.message, laisser le champ ouvert),
  comme dans la question principale ; pour `spec.sci`, afficher `q.canon` ou a·10^n ; dans la boucle des fractions, exiger
  `n !== 0` et `|x| ≥ 1e-6` (voir aussi n° 6).

## Moyen

### 3. hideAns : 4 coupes sur 5 sont des faux positifs (petits entiers, opérandes, numéros de choix)
- Volume : 42'002 questions (8 graines × niveaux 1–3), 239'710 diagnostics de 1er essai ; 859 messages distincts coupés, dont
  **687 (80 %) où le nombre n'est pas écrit comme résultat** (pas après « = », « est », « vaut », « : ») ; 637 coupes
  finissent sur le message générique « Ce n'est pas la valeur attendue : refais le calcul étape par étape. »
- Exemples (texte exact) :
  - CH10 repere-2-2 (réponse −2) : « Divise la somme par 2. » → générique (le « 2 » est l'opérande ; `Math.abs(v)` dans A
    fait aussi matcher « par 2 »).
  - CH9 fracper-1-3 (réponse 8) : « Les rangs impairs donnent 8 et les rangs pairs 3. Le rang 7 est-il pair ou impair ? »
    → générique (l'indice utile, qui ne tranche pas, disparaît).
  - CH10 decarr-3-4 (réponse 5) : « Le chiffre des millièmes est au moins 5 : 0,99 + 0,01 fait passer à l'unité suivante. »
    → générique (5 = seuil d'arrondi).
  - CH11 volmanq-2-2 (question à numéro, réponse 2) : « (4) : On multiplie par 3 (on ne divise pas) : 3V = πr²h. » →
    **« (4). »** ; CH11 repere-1-4 : « (1) : on calcule f(−4) = −4, pas −2. » → « (1). » ; CH12 rel-3-7 → « (4). »
  - CH11 solides-1-5 (réponse 6) : « Compte sur le dessin : un pavé a 6 faces, 12 arêtes et 8 sommets. » → « Compte sur le
    dessin. » (vraie fuite, coupe juste : à garder).
- Cause : src/app.js:3081-3089 : recherche du nombre n'importe où (opérandes, constantes de règle, « −25 » pour 25 via
  `String(Math.abs(v))`), y compris pour les réponses à numéro (q.choix) où le nombre n'a pas de sens.
- Correction proposée : ne pas appliquer hideAns si `q.choix || q.compte` (passer q) ; ne chercher `Math.abs(v)` que pour
  v < 0 ; ne couper que si le nombre suit « = », « ≈ », « est », « vaut », « donne », « → » ou termine la phrase ; pour
  |v| < 10 entier, exiger ce contexte dans tous les cas. Repli : garder la phrase d'avant + l'indice plutôt que le générique.

### 4. « coefficient directeur » : accords cassés au lycée français
- Notions : droites, affzero, affine (FR 2nde–Tle) ; 60 occurrences sur 31'120 questions FR.
- Textes exacts :
  - FR10 droites-1-2 (énoncé) : « **Quelle est le coefficient directeur** d'une droite perpendiculaire à la droite 6x + 2y = −5 ? »
  - FR10 droites-2-3 / droites-4-4 : « Deux droites parallèles ont **la même coefficient directeur**. »
  - FR10 affzero-4-1 : « **Un coefficient directeur est positive, l'autre négative** : l'une des inéquations… »
  - FR10 affzero-1-1 (corrigé) : « Zéro : −2. **Coefficient directeur positive** … » (et « Zéro : » singulier non traduit en « Racine : »)
  - FR10 droites-3-1 : « diminution de 1,5 par heure (**coefficient directeur négative**) ».
- Cause : src/curriculum.js:250-253 FR_PENTE_W remplace « pente » sans l'article ni l'adjectif qui l'entourent
  (« Quelle est la », « la même », « est positive, l'autre négative », « pente positive/négative »).
- Correction proposée : règles avant la règle générale : `[Qq]uelle est la pente` → « Quel est le coefficient directeur » ;
  `la même pente` → « le même coefficient directeur » ; `[Uu]ne pente est positive, l'autre négative` → « Un coefficient
  directeur est positif, l'autre négatif » ; `pente (positive|négative|nulle)` → masculin ; puis un test de sonde
  `/(Quelle est|la même|une?)\s+coefficient directeur|coefficient directeur (est )?(positive|négative|nulle)/` sur FR 10–12.

### 5. PGCD encore dans les corrigés du collège français (n° 11 incomplet)
- FR6 à FR9 fracsimp-2-1 : guide corrigé (« Par quel nombre peux-tu diviser à la fois 45 et 99 ? Utilise les critères de
  divisibilité… »), mais le corrigé dit toujours « **Par le PGCD de 45 et 99, qui vaut 9** : 5/11. » et le piège k/2 « il faut
  le PGCD ». FR6–FR9 fracconv-2-2 : « PGCD de 45 et 100 : 5. »
- Cause : src/variantes.js:308 (sol et piège de fracsimp), src/ch11_no.js:329 (fracconv p2f) ; seul le guide (pgdcGuide,
  src/generators.js:122-124) et l'indice (FR_WORDS, src/curriculum.js:152) sont traités.
- Correction proposée : même règle FR_WORDS pour « Par le PGDC de a et b, qui vaut k » → « On divise par k, le plus grand
  diviseur commun de a et b » (ou formulation « critères de divisibilité ») et pour le piège ; ou branche Engine.curProf
  comme pgdcGuide.

## Mineur

### 6. Fraction d'étape : « 18000/2 » au lieu de 9000, fractions à dénominateur 13 ou 17 face à un corrigé décimal
- FR12 sommeva-3-9 étape 1 (valeur 8999,999999999998) : « Réponse de l'étape : 18000/2 » ; sommeva-3-10 : « 9000/2 ».
- CH12 cercthales-3-3 étape 2 : « Réponse de l'étape : 120/17. » suivi du corrigé « 7,058824 » ; même cas euclide,
  geocomb (CH 12–15), FR probcond-1-2 « Fréquence 90/205 = ? » → « 18/41 » alors que le corrigé écrit 0,439.
- Cause : src/app.js:3134 : boucle à partir de d = 2 sans d = 1 ni réduction ; le corrigé de l'étape écrit un décimal arrondi
  (non reconnu par `shown`).
- Correction : boucle d = 1…60, n ≠ 0 ; si le corrigé de l'étape contient un décimal (« {,} »), afficher le décimal arrondi
  plutôt que la fraction.

### 7. hideAns ne voit pas la réponse écrite autrement (fuites restantes au 1er essai)
- CH10 puiss-2-4 : « Un exposant négatif ne rend pas le nombre négatif : il donne l'inverse, 1/64. » (|v| < 2 exclu, et
  \frac non reconnu) ; CH9 fracper-3-1 : « 0,444… = 4/9 » ; CH10 sci-1-2 : « de 2,4 à 0,0000024 » (réponse 0,0000024).
- FR8 sci-1-7 : « de 4,5 à 4\,500\,000 » : le séparateur `\,` est remplacé après la fusion des milliers dans `plain`
  (src/app.js:3084), donc 4 500 000 n'est pas reconnu.
- Systèmes (pair) : CH11 sys2-2-2 « garde la fraction −7/2 » (valeur de x donnée) : hideAns ne traite que `value`.
- Correction : remplacer `\,` avant la fusion des milliers ; reconnaître `\frac{n}{d}` = v ; seuil |v| < 2 levé pour les
  décimaux non entiers ; étendre à pair/set (chaque valeur).

### 8. Leçons et dérivation : « pente » à côté de « coefficient directeur »
- Leçons (frDom n'applique pas FR_PENTE) en FR 2nde–Tle : affine « Une droite de pente a… », droites « m est la pente,
  **h** l'ordonnée à l'origine » (h non changé en p alors que la formule dit y = mx + p), « Deux droites parallèles ont la
  même pente », droitesinter « (AB) a pour pente 1/2 ». Les questions des mêmes notions disent « coefficient directeur ».
- Questions hors FR_PENTE : FR11 nbderive-1-1 « f'(a) est la pente de la tangente », tauxvar-1-1 « Pente de la sécante ? »,
  tangente (40 sur 40 tirées en 1re).
- Cause : src/curriculum.js:249 (liste FR_PENTE), src/app.js:281-300 (frDom sans FR_PENTE_W).
- Correction : appliquer FR_PENTE_W dans frDom pour ces leçons (grade ≥ 10) et décider pour tangente / nbderive / tauxvar
  (« coefficient directeur de la tangente » est l'usage du programme de 1re).

### 9. « le temps (p) écoulé depuis 9 h » (résidu du n° 3)
- FR10 droitesinter-4-1 (et 4-x) : « On note t le temps **(p)** écoulé depuis 9 h. » L'heure est corrigée après un nombre,
  pas l'unité entre parenthèses.
- Cause : src/curriculum.js:262 (h → p sauf après chiffre / formule).
- Correction : ne pas remplacer « (h) » ni « en h » (unité), garde `\(h\)` seulement.

### 10. Ratio : signes et décimaux
- spec {pair, ratio, 1 : 3} : « −2 : −6 » → « C'est le bon ratio, mais pas sous forme irréductible » ; « −1 : −3 » → faux sans
  message ; spec 2 : 3 : « 0,5 : 0,75 » → faux sans message (ratio égal).
- Cause : src/expr.js:690 (condition `|u| > |values[0]|` seulement).
- Correction : même ratio et u/v de signes opposés aux attendus → « close » « écris le ratio avec des nombres positifs » ;
  même ratio avec décimaux → « close » « écris-le avec des nombres entiers ».

### 11. Étape finale non numérique : retour vide
- Toute étape ajoutée de type expr/set/pair fausse : « Pas tout à fait. » sans rien d'autre (sol vide, pas de « Réponse de
  l'étape »), avant le corrigé complet. Le message de forme (« pas factorisé au maximum », « pas réduit ») n'apparaît jamais.
- Cause : src/app.js:3098 (`sol: ""`), 3124 (statut `form`).
- Correction : avec n° 2 (form = invalide avec message) ; pour expr/set/pair, afficher la réponse attendue (q.canon ou
  liste) quand l'étape est fausse.

## Vérifié sans problème
- Étape finale : jamais ajoutée aux questions à parties ni aux défis (1'669 défis multi+parts) ; toujours faisable : 0 sur
  1'265 étapes ajoutées où la bonne réponse est refusée ; 375 pas à pas simulés dans le DOM avec réponses justes → tous
  « Bravo, tu as reconstruit la solution » ; compteur « Étape k sur n » et message de fin cohérents (n inclut l'étape
  ajoutée) ; clavier : « ∅ » présent pour set, puissances présentes pour sci.
- hideAns : aucune formule `\( \)` coupée au milieu, aucun « : » perdu au milieu d'une phrase, pas de « ?. » ; seuls les
  « : » finaux deviennent « . ».
- Ratio (fr_college.js) : « 2 : 3 », « 2:3 », « 2 ∶ 3 », « (2 : 3) », « [2 : 3] », « 2 ; 3 », « 4/2 : 3 » acceptés ; « 3 : 2 »
  → ordre ; « 4 : 6 », « 6 : 9 » → non irréductible ; couple non-ratio inchangé (« 2 : 3 » refusé, « x d'abord »).
- pgdcGuide : branche FR seulement en FR 6e–3e (FR6–FR9), calculs justes (a = k × p) ; aucun texte FR collège dans un profil
  CH ; ancienne phrase « Irréductible : on divise par le PGCD » absente partout en FR.
- Comparaison complète avant/après (4801328 → 8e872eb) : 42'013 questions × 2 versions (6 graines, niveaux 1–4,
  14 profils), 759 différences, toutes classées : pente → coefficient directeur (FR lycée), fracsimp FR, « Zéros : » →
  « Racines : », « Le nombre de zéros du dénominateur » rétabli (FR10 fracconv), « exclues », « × et ÷ ont la même priorité »
  (FR 4e), h → p qui ne touche plus « 9 h 15 », « c'est » → « C'est » après <br>, « ≈ » gardé après un nombre arrondi
  (disque, pythfig, sci, volcone…), « 1( » gardé devant un nombre seul (pscal3d, appllin) ; aucune autre régression.
- Valeurs d'étape : 121'230 étapes numériques ; 317 décimaux longs, 37 fractions trouvées, toutes justes sauf n° 2 et n° 6.
