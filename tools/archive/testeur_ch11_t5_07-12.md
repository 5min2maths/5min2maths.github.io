# Testeur Suisse, 5e tour : 11e du CO (07.12)

Worktree testeurs, HEAD 4fe3f3f. Profil `{system: "CH", grade: 11, track: "college"}` (le moteur force `college` pour un profil CH hors MP).
Méthode : sondes jetables `tests/_t5c_*` (supprimées), Chromium headless, un seul à la fois.
- 59 notions « de l'année » × niveaux 1 à 4 × graines 1 à 15 : 3'540 questions tirées par `Engine.make`, sans erreur.
- Jour J (test complet, 2 fois) et sujet de préparation (standard ×2, exigeant ×1) pour les 12 chapitres, les sous-chapitres (JJ_SUB) et les 3 chapitres de 10e repris.
- Séances simulées sur 21 jours : élève moyen (65 % de réussite) et élève faible (30–35 %), chapitre en classe = 1, 3, 5 ou 6.
- Captures à 360 px avec le vrai MathJax (docs/vendor) : questions, sujet, corrigé.

Graine = graine numérique passée à `Engine.make(state, id, niveau, graine)`. Le code affiché est `id-niveau-graine en base 36` (graines 1 à 15 : 1 à f).
Chaque point a été vérifié deux fois (deux sondes, ou une sonde et le texte source), sauf mention « incertain ».

## Points, du plus grave au moins grave

### 1. Automatismes trop faciles en 11e, alors qu'ils sont retirés de la 10e (litelab, valnum)
- `HORS_CO[10]` (src/engine.js, vers la ligne 494) retire de la 10e « le nombre entier qui suit n » (jugé trivial) et l'aire du trapèze avec des entiers positifs (« formule de 9e »). `HORS_CO` n'a pas d'entrée 11, donc ces formes restent servies en 11e.
- **litelab**, niveau 1 en 11e (le niveau 2 est tiré, UP11), graine 185, code `litelab-2-5b` : « Avec \(n\) un nombre entier, écris le nombre entier qui suit \(n\). » Réponse attendue : n + 1.
  - Sur 600 tirages : 6 « entier qui suit n », 10 « nombre pair qui suit 2n », 8 « impair qui suit 2n + 1 ».
  - En 10e, la même requête donne 0 sur 600.
- **valnum**, niveau 1 en 11e, graine 2, code `valnum-2-2` : « L'aire d'un trapèze est A = (B + b) · h / 2. Calcule-la pour B = 13 cm, b = 7 cm et h = 7 cm. »
  - 70 tirages sur 600 ont cette forme, et tous avec des entiers positifs.
- Ces deux formes sortent dans les séances « automatismes » simulées, chez l'élève moyen comme chez l'élève faible. Le moteur les juge `isDrill`, donc on les retrouve aussi dans les séries.
- Correction proposée : appliquer les mêmes filtres en 11e (`HORS_CO[11] = { litelab: …, valnum: ["trapeze" sans relatifs] }`), ou un filtre commun « grade >= 10 ».

### 2. Niveau 1 de rel et niveau 2 de prio au niveau de la 9e (probable, à confirmer par l'enseignant)
- **rel**, niveau 1 en 11e, sur 400 tirages :
  - 88 sont une addition ou une soustraction de deux relatifs. Graine 6, `rel-1-6` : « Calcule : (−7) + 9 ». Aussi « 6 − (−8) ».
  - 108 sont un seul produit ou quotient. Graine 1 : « 63 : (−7) ». Aussi « 4 · (−4) ».
  - Le commentaire d'UP11 dit que rel n'y est pas parce que « son niveau 2 tire déjà le niveau 3 », mais le niveau 1 n'est pas relevé. L'élève faible simulé reçoit « (−24) : 2 · (−4) » en automatisme.
- **prio** : en 11e, le niveau 1 tire le niveau 2, mais celui-ci reste au niveau de la 9e. Sur 400 tirages, 311 n'utilisent que des entiers naturels, sans puissance.
  - Graine 1 : « Inès écrit : « 25 − 2 · (4 + 3) = 23 · 7 = 161 ». Trouve l'erreur… ».
  - Autres exemples : « 39 − 5 · (8 − 1) », « 3 · [12 − (8 − 5)] ».
- Cela contredit la règle du 24.11 (« le niveau 1 = automatismes de l'année, jamais ceux d'une année inférieure »). Une question trop facile décrédibilise l'app.
- Correction proposée :
  - mettre rel dans UP11, ou réserver les formes `add2` / `mul2` à la 9e ;
  - pour prio en 11e, partir du niveau 3 (puissances, relatifs, décimaux).

### 3. sys2 : corrigé faux à l'affichage, « −·1 − 3·(−1) = 2 » (niveau 1, forme « verif »)
- Graine 12, `sys2-1-c`. Énoncé : « Lequel de ces couples est solution du système −x − 3y = 2 ; 2x − 3y = 5 ? ».
  Corrigé affiché (capture à 360 px) : « (1 ; −1) vérifie les deux équations : \(-\cdot 1 - 3\cdot (-1) = 2\) ». On attend « −1 − 3 · (−1) = 2 ».
- Fréquence : 8 formes « verif » sur 54, chaque fois que le coefficient de x vaut −1.
- Cause : src/ch1c_sys.js, ligne 648. `.replace(/^\\cdot /, "")` ne traite que le « x » en tête sans signe ; le « −x » de tête devient « −\cdot 1 ».
- Correction proposée : ajouter `.replace(/^-\\cdot /, "-")`. Mieux, substituer « (valeur) » sans le point quand le coefficient vaut ±1.

### 4. « ≈ » devant une valeur exacte, dans les corrigés écrits en dur (exercices riches et niveaux 3 et 4)
- Ces « ≈ » ne viennent pas d'`approxLong` : ils sont écrits dans les générateurs (`" \\approx " + N(round(x))`) et s'affichent aussi quand la division tombe juste. Exemples relevés :
  - thales niveau 3, graine 3 : « BC = 3 · 15/5 ≈ 9 m ». L'énoncé demande en plus « au dixième » pour une réponse entière.
  - thales niveau 4, graine 3 : « BC = 7 · 19/7 ≈ 19 m », alors que la partie b) demande « au centième ». Source : src/ch11_thales.js, ligne 178.
  - cercthales niveau 4, graine 10 : « AC = √225 ≈ 15 m », « BC = √400 ≈ 20 m », avec « au centième » demandé. Même chose avec la graine 2 : « 192/20 ≈ 9,6 ».
  - sci niveau 4, graine 1 : « 5,79 · 10⁷ / (3 · 10⁵) ≈ 1,93 · 10² ≈ 193 s ». Le résultat vaut exactement 193.
  - ucomp niveau 4, graine 1 : « 90 : 3,6 ≈ 25 m/s » ; « (31 − 25) · 10 ≈ 60 m ».
  - vitesse niveau 4, graine 9 : « 360/4,5 ≈ 80 km/h ».
  - pyth niveau 4, graine 4 : « 10 ÷ 2 ≈ 5 ».
  - pythfig niveau 4, graine 5 : « √4900 ≈ 70 cm ».
  - puiss niveau 4, graine 2 : « 512 · 0,2 ≈ 102,4 ».
  - volmanq niveau 4, graine 2 : « 12'000 ÷ 12 ≈ 1'000 min ».
  - volcomp niveau 3, graine 2 : « 30π/48π · 100 ≈ 62,50 % ».
  - ucomp niveau 2, graine 9 : « 18'000 : 100'000 ≈ 0,18 ».
- Pourquoi c'est un problème : c'est le chapitre où l'élève apprend que √225 = 15. Un « ≈ » laisse croire à une valeur arrondie et contredit le corrigé de l'étape (« 15 »).
- Correction proposée : un helper `apx(x, dec)` qui écrit « = » quand `round(x, dec) === x`, et qui ne demande « au dixième / au centième » que si la valeur n'est pas entière (thales-3, thales-4, cercthales-4).

### 5. « 1x » dans des corrigés et des énoncés
- Exercice riche « Développer ou factoriser ? » (sujet Calcul littéral 2, src/riche.js, ligne 154) : « E = … = (1x + 3)(3x + 7) » et « (1x + 2)(3x + 4) ».
  - Cela touche 2 des 3 variantes : `p − r = 1`.
  - Vu dans 3 sujets sur 6.
- Exercice riche eqfrac (riche.js, vers la ligne 275) : « 3x + 24 = 2x, donc 1x = −24 ».
- Exercice riche distrib (riche.js, ligne 131, quand b = 1) : « un rectangle x · 1 : 6x + 6 + 1x = 7x + 6 ».
- eq2disc niveau 4, graine 5, libellé de la partie c) : « Valeur de k pour que x² + 1x + k = 0 ait une seule solution ».
- eq2 niveau 4, graine 5, indice : « x² − 1x − 272 = 0 ».
- sys2 niveau 4, graine 7 : « 4j − 1(24 − j) = 51 » et « 5 · 15 − 1 · 9 ».
- Correction proposée : passer par le formateur de monômes (coefficients ±1 omis) dans ces chaînes.

### 6. tabval niveau 3 : « \frac{3}{2}^2 » sans parenthèses, dans le corrigé et dans la consigne d'étape
- Graine 2, `tabval-3-2` : « f(3/2) = \frac{3}{2}^2 − 3 · 3/2 + 2 ». La consigne de l'étape 1 affiche aussi « \(\frac{3}{2}^2\) = ? ».
- Fréquence : 56 formes « image-quad-frac » sur 102.
- Sans parenthèses, l'écriture est ambiguë (3/2² ou (3/2)²). C'est exactement l'erreur que l'on corrige chez les élèves.
- Correction proposée : `\left(\frac{3}{2}\right)^2`. Le générateur fait déjà ce qu'il faut pour les négatifs (« (−\frac{1}{2})^2 », graine 10).

### 7. Réalité scolaire française en Suisse : « collège », « demi-pension », « externes »
- proba niveau 1, graine 15, et proba niveau 2, graine 2. Tableau à double entrée « demi-pension / externes / Total », avec l'énoncé « Le tableau donne la répartition des élèves d'un collège » puis « On choisit une personne au hasard ».
- fracmul niveau 4, graine 5 : « Un collège compte 645 élèves… ».
- À Genève, le collège est le secondaire II, et la demi-pension est un régime du collège français. Un élève de 11e du CO ne s'y reconnaît pas.
- Correction proposée : « des élèves d'une école » ou « d'un CO » ; « mangent à l'école à midi / rentrent à la maison ».

### 8. Sujet 3D (11e, chapitre 3) : la même scène en partie A et en partie B (observé une fois, fréquence incertaine)
- Sujet standard : Question 2 (A, volcomp niveau 2) « Une gélule a la forme d'un cylindre terminé par deux demi-boules… », puis Exercice 1 (B) « Une gélule… ».
- `mockDistinct` ne voit pas la scène commune entre une question de la partie A et un exercice riche.
- Correction proposée : compter les ctx des exercices riches (gélule, cornet, aquarium…) dans `scenes`, avant de tirer la partie A.

### 9. « Un autre sujet » redonne souvent les mêmes exercices (Pythagore, Angles, Calcul littéral 2)
- Pythagore : 3 sujets sur 3 ont la même partie C.
  - Les deux exercices sont « Pour la hauteur d'un triangle isocèle de côtés 13 cm, 13 cm… » et « Pour tracer un angle droit sans équerre, un maçon… ».
  - Les nombres de l'isocèle sont identiques.
  - Partie B : 4 exercices différents sur 9.
- Angles : en partie B, 3 exercices différents sur 9.
- Calcul littéral 2 : en partie B, 4 exercices différents sur 9.
- Pour un élève qui révise avec 2 ou 3 sujets, c'est le même devoir.
- Correction proposée : enrichir les banques `raison` de pyth11 et angles11, ou au moins rendre les nombres aléatoires (isocèle) ; ne pas reprendre en B les exercices du sujet précédent (`state.mock` précédent).

### 10. puiss : « 27^{1} » dans l'énoncé, étape « Combien vaut 4^{1} ? »
- puiss niveau 4, graines 1, 7, 9 et 12 (4 sur 15) : « B = \frac{9^{6} · 27^{1}}{3^{12}} = 3^n ».
- puiss niveau 1, graines 3, 13 et 14 : corrigé « 4^{-1} = \frac{1}{4^{1}} = \frac{1}{4} », et consigne d'étape « Combien vaut 4^{1} ? ». Cette étape est triviale en 11e.
- Correction proposée : exposant 1 omis (27), et pas d'étape quand l'exposant vaut −1.

### 11. Milliers sans apostrophe dans des corrigés
- simil niveau 3, graine 2 : « 50^3 = 125000 » ; « 11 · 125000 = 1375000 cm³ = 1375 L ».
- pythrec niveau 4, graine 1 : « 80² + 150² = 28900 ».
- pythrec niveau 3, graine 8 : « 10000 ».
- Correction proposée : `N()` (séparateur ') dans ces chaînes.

### 12. numer niveau 1 : lire un nombre romain avec la clé donnée (incertain, à décider)
- Sur 200 tirages, 51 de cette forme. Exemple (séance « automatismes ») : « Écris en chiffres le nombre romain MDXIII. (M = 1000, D = 500, …) ».
- Avec la clé, c'est un exercice de 6P–7P. Le chapitre « Systèmes de numération » de 11e vise plutôt la comparaison additif / positionnel et la base 2.
- À confirmer avec le plan d'études avant de changer quoi que ce soit.

## Ce qui va bien (une ligne par point)
- 3'540 tirages en 11e : aucune erreur, aucun NaN / undefined, TeX équilibré, aucun point décimal à l'affichage (seulement dans les expressions internes des pièges), aucun euro.
- Réponses recalculées sur une soixantaine de questions (proba, pctvar, formule, volcone-4, gquot-4, pythfig-4, racprop-4, eq2disc, sys2-4, factor-4, airepyr…) : toutes justes.
- Jour J (test complet) : 24 questions au plus. Chaque notion de chaque chapitre est interrogée. Seule exception : isom (Transformations), retirée volontairement (`JJ_HORS[11]`, décision du 30.11).
- Sujet de préparation : « environ 45 min » avec la banque riche ; corrigés numérotés a, b, c, d (`<ol type="a">`) ; aucun doublon de question ; toutes les notions présentes jusqu'à 9 notions. Pour le chapitre 1 (12 notions), il en manque 3 par sujet : rotation déjà connue.
- Séances simulées : aucune répétition du même énoncé dans une séance. Des révisions de 9e–10e (aires, symétries) seulement pour l'élève faible, ce qui est voulu.
- Captures à 360 px : tableau à double entrée, systèmes, produit long en notation scientifique, figures du sujet 3D et du corrigé des angles sans débordement. Les longues lignes de corrigé défilent (mjx-container overflow-x).
