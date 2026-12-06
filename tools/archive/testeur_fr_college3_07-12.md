23 problème(s) dont 5 grave(s)

Testeur France collège, 3e ronde (profils FR, classes 6e, 5e, 4e, 3e). Copie `~/Projets/5min2maths-wt/testeurs` (HEAD 34ffce2).
Méthode : sondes jetables `tests/_t3c_*.html` (scripts de `src/` dans l'ordre de `tests/_trace.html`, supprimées à la fin) :
(1) tout le catalogue FR de chaque classe, niveaux 1 à 4, graines 1 à 12, `Engine.make(state, id, d, graine)` avec
`{ system: "FR", grade: 6…9 }` (≈ 14 500 questions), lecture humaine de toutes les formes distinctes de 6e et des notions
propres à la France de 5e, 4e et 3e, contrôle automatique réponse attendue / corrigé ; (2) chaque défaut retenu revérifié sur
150 à 450 graines (fréquence indiquée) ; (3) QCM du test rapide (`qcmMake`, 3 494 QCM : aucun doublon, aucun distracteur
accepté comme juste) ; (4) rappels de cours FR (`lessonBody` + `frLocal`) ; (5) trésors cachés disponibles en France
(`Curieux.available`, 6 graines) ; (6) une séance `_trace` FR-9 avec Jour J et sujet de préparation.
Reproduire un point : profil FR de la classe indiquée, `Engine.make(st, "<id>", <niveau>, <graine>)` → le code indiqué.
Exclu : tout ce qui figure dans les rapports des deux premières rondes et dans « Reste à faire (France) » d'ETAT.md
(monôme, point médian, élision « de un », « Environ 40 min », TeX brut de decmul-3 et uaire-1, accueil suisse, etc.).

## Graves (énoncé absurde, corrigé faux ou troué)

### 1. Automatismes du brevet : une coureuse de trail ou un cycliste à 48–90 km/h
- Notion `autodnb`, 3e, niveau 3 ; graines 8 et 9 : `autodnb-3-8`, `autodnb-3-9` (9 tirages sur 450 avec ce contexte).
- À l'écran : « Sans calculatrice : une coureuse de trail parcourt 12 km en 15 min. Quelle est sa vitesse moyenne en km/h ? » → 48 km/h ;
  `autodnb-3-9` : « une coureuse de trail parcourt 30 km en 24 min » → 75 km/h.
- Pourquoi : `src/fr_3e.js:249` tire les couples (distance, durée) dans [[45, 36], [30, 24], [12, 15], [60, 45], [90, 72], [25, 20], [18, 12]]
  (vitesses 48 à 90 km/h) INDÉPENDAMMENT du sujet (« Un cycliste », « Un bus », « Une coureuse de trail », « Un TER »). Recalcul :
  12 ÷ 0,25 = 48 ; 30 ÷ 0,4 = 75. Le record du monde du marathon est vers 21 km/h ; un cycliste amateur roule à 20–30 km/h.
  Au brevet, un énoncé absurde fait perdre l'élève (règle de vraisemblance).
- Correction : tirer le couple selon le sujet : coureuse 10–15 km/h (p. ex. 12 km en 1 h, 9 km en 45 min), cycliste 18–30 km/h
  (p. ex. 30 km en 1 h 15, 18 km en 45 min), bus et TER gardent les couples actuels.

### 2. Probabilités de 6e : un mot manque dans le corrigé (« le  du total »)
- Notion `proba6`, 6e, niveau 4 ; graine 1 : `proba6-4-1`, graine 10 : `proba6-4-a` (23 tirages sur 150).
- À l'écran : « c) 0,5 = 1/2 : les 8 jetons jaunes doivent être **le  du total**, soit 8 × 2 = 16 jetons en tout : on en retire 20 − 16 = 4. »
- Pourquoi : `src/fr_fin.js:698` : `"le " + ["", "", "", "tiers", "quart", "cinquième"][q].replace(/^le $/, "la moitié")` ; pour q = 2
  l'élément est "" et le `replace` s'applique à l'élément (priorité de l'appel de méthode), pas à "le " : il reste « le  ».
- Correction : `(q === 2 ? "la moitié" : "le " + ["", "", "", "tiers", "quart", "cinquième"][q])`.

### 3. Formules de 5e : le corrigé n'écrit aucun calcul (« d'abord : = 20 »)
- Notion `tabform5`, 5e (aussi 4e, 3e), niveaux 2 et 3, forme « deux-etapes » ; `tabform5-2-2` (graine 2), `tabform5-3-4` (graine 4).
- À l'écran : énoncé « La formule aire = x × x + 4 … Calcule-la pour x = 4 (attention aux priorités). » ; corrigé :
  « Parenthèses et multiplications d'abord : **= 20**. » ; idem « La formule température = 19 − 2 × t … t = 3 » → « … d'abord : = 13. »
- Pourquoi : `src/fr_trous.js:199` construit le corrigé avec `M("= " + N(v))` : la substitution n'est jamais écrite ; un élève qui
  s'est trompé ne voit pas le calcul (4 × 4 + 4 = 16 + 4 = 20 ; 19 − 2 × 3 = 19 − 6 = 13). Le guide n'a qu'une étape « Résultat ? ».
- Correction : écrire la formule avec la valeur substituée puis l'étape intermédiaire (FORM fournit f et h : afficher
  f avec x remplacé par xv, le produit, puis le résultat) ; ne dire « Parenthèses » que si la formule en a.

### 4. Motifs de 6e : corrigé incompréhensible (« à l'étape 6. 6. 6 × 6 = 36 »)
- Notion `motifs`, 6e (et 5e–3e), niveau 3 ; `motifs-3-2` (graine 2), `motifs-3-5` (graine 5) ; 35 tirages sur 150.
- À l'écran : « Ce motif ne grandit pas de façon régulière : on décrit sa forme à l'étape 6. **6. 6 × 6 = 36.** » ;
  « … à l'étape 8. **8. 9. 8 × 9 = 72.** »
- Pourquoi : `src/fr_college.js:528` colle les `sol` des étapes du guide (« 6. », « 9. ») sans leurs questions.
- Correction : « À l'étape 6, le carré a 6 carreaux de côté : 6 × 6 = 36 carreaux. » ; « 8 lignes de 9 carreaux : 8 × 9 = 72. »
  (joindre `ask` et `sol`, ou rédiger une phrase par forme).

### 5. Ordres de grandeur de 6e : « course d'école » et « camp de ski » (réalités suisses)
- Notion `ordgr`, 6e (et au-delà), niveau 4 ; `ordgr-4-2` (graine 2) « Une classe de 24 élèves part en **camp de ski**. Le chalet
  coûte 2 990 € pour la semaine… », `ordgr-4-3` (graine 3) « Une classe de 25 élèves part en **course d'école**. Le car coûte 1 310 €… »
  (93 tirages sur 150 avec l'un des deux).
- Aussi : trésor caché `cur-petits-2` à `-5` (5e–3e) : « 3 élèves se sont perdus en **course d'école** l'an dernier ».
- Pourquoi : « course d'école » et « camp de ski » sont des usages suisses (en France : « sortie scolaire », « classe de neige » ou
  « séjour au ski ») ; `src/defis.js:2163` et `:2265` (CHF → € seulement), `src/curieux.js:399`.
- Correction : « sortie scolaire », « classe de neige » ou « séjour au ski » en France (FR_QWORDS ou variante `sys: "FR"`) ;
  dans le trésor, « pendant une sortie scolaire ».

## Moyens

### 6. Multiples et diviseurs : « 2 et 22.5 » (point décimal) et racine carrée en 5e
- Notion `multdiv`, 5e (et 4e–3e), niveau 1 ; graine 5 : `multdiv-1-5` (nombre 45, 1 tirage sur 15).
- À l'écran : guide « Liste les diviseurs par paires (1 et 45, **2 et 22.5**…). Le plus grand diviseur qui est au plus **√45** ? » ;
  piège « Fais la liste par paires : 1 et 45, 2 et 22.5… sans en oublier. »
- Pourquoi : `src/gen3.js:115` écrit `n / 2` sans vérifier que 2 divise n (45 est impair : 2 n'est pas un diviseur) ; nombre JS
  brut avec point ; √ n'est au programme qu'en 4e (pas en 5e). Aussi visible en Suisse.
- Correction : citer la première vraie paire après 1 (« 1 et 45, 3 et 15… ») ; remplacer « au plus √45 » par « tant que le
  diviseur reste plus petit que son partenaire ».

### 7. Graduations en fractions : « L'abscisse est 2/4 = 2/4 »
- Notion `fracrep`, 6e, niveau 1 ; graine 1 : `fracrep-1-1` (49 tirages sur 150 : tout le niveau 1).
- À l'écran : « Une graduation vaut 1/4 : l'abscisse est **2/4 = 2/4**. »
- Pourquoi : `src/fr_act.js:500` (gradFr) écrit `Fr(k, d) + " = " + Fr(n, d)` ; au niveau 1, s = 0 donc n = k : égalité
  d'une fraction avec elle-même ; 2/4 n'est pas simplifiée alors que la réponse attendue (canon) est 1/2.
- Correction : si s = 0, « l'abscisse est 2/4 » (et « = 1/2 » si la fraction se simplifie).

### 8. Domaines du programme : Pythagore et Thalès rangés dans « Grandeurs et mesures »
- Profils FR 4e–3e : écran « Ton point de départ » (par thème), Jour J « Je prépare une évaluation » (trace FR-9) :
  « **Grandeurs et mesures** : Théorème de Thalès, Volume d'un solide composé, Réciproque de Thalès, Théorème de Pythagore, … ».
- Pourquoi : `frDomain` (`src/engine.js:68`) reprend le thème suisse « gm » : `pyth`, `pythrec`, `pythfig`, `thales`, `thalesrec`,
  `thales4e` → GM, alors que le programme du cycle 4 les place dans « Espace et géométrie » (le cosinus et la trigonométrie y sont
  déjà). Autres écarts du même filtre : `fimg` « Images et antécédents » → Nombres et calculs (attendu : « Organisation et gestion
  de données, fonctions ») ; `ucomp` « Convertir des unités composées » → Nombres et calculs (attendu : Grandeurs et mesures) ;
  `progcalc` « Programmes de calcul » → « Algorithmique et programmation » (la regex /programm/ ; en France, calcul littéral).
- Correction : table explicite `FR_DOMAIN_ID = { pyth: "EG", pythrec: "EG", pythfig: "EG", thales: "EG", thalesrec: "EG",
  thales4e: "EG", fimg: "OGD", ucomp: "GM", progcalc: "NC" }` consultée avant les regex.

### 9. Ratio : « Dans une classe » de 132 élèves
- Notion `ratio`, 4e, niveau 1 ; graine 1 : `ratio-1-1` (20 tirages sur 450).
- À l'écran : « Dans une classe, le ratio demi-pensionnaires : externes est 4 : 7. Il y a 48 élèves demi-pensionnaires. Combien y
  a-t-il d'élèves externes ? » → 84 ; la classe a 132 élèves (graine 24 : 32 + 56 = 88).
- Pourquoi : `src/fr_college.js:229`, u ∈ [3 ; 15] avec a + b jusqu'à 13 : jusqu'à 195 élèves dans « une classe ».
- Correction : « Dans un collège » pour ce contexte, ou borner (a + b) × u à 30 quand le contexte est une classe.

### 10. « Un pays compte 9,8 milliards d'habitants »
- Notion `decread`, 6e, niveau 3 ; `decread-3-1` (graine 1), `decread-3-6` (6,7 milliards) ; 48 tirages sur 150.
- Pourquoi : `src/fr_act.js:381`, x ∈ [1,1 ; 9,9] milliards ; aucun pays n'en a plus de 1,5 (la Terre entière ≈ 8,1 milliards,
  donnée utilisée ailleurs dans l'app). Un élève de 6e curieux sera troublé.
- Correction : « La Terre comptera environ … milliards d'habitants en 2050 » (x ∈ [8,5 ; 9,8]) ou « Un pays compte … »
  avec x ∈ [1,1 ; 1,5] ; ou un autre contexte (nombre d'étoiles, de pas, etc.).

### 11. Périmètre : une nappe de 24 m sur 5 m, et « la clôture » dans le corrigé
- Notion `perim`, 6e, niveau 2 ; graine 2 : `perim-2-2` ; 16 tirages sur 150 avec la nappe.
- À l'écran : « Pour une nappe rectangulaire de 24 m sur 5 m, Lina calcule la longueur de ruban pour la border… » ; corrigé :
  « La **clôture** fait le tour : c'est le périmètre, 24 + 5 + 24 + 5 = 58 m. »
- Pourquoi : `src/variantes.js:1234`, L ∈ [5 ; 25] m pour les trois contextes ; une nappe fait 1 à 3 m ; « clôture » est écrit en
  dur pour les trois contextes (jardin, terrain, nappe).
- Correction : nappe en dm ou cm (p. ex. 140 cm sur 240 cm) ; « La bordure fait le tour » ou le mot du contexte (clôture,
  barrière, ruban).

### 12. « Nombres avec un seul chiffre après la virgule » : 3 et 4 comptés
- Notion `deccomp`, 6e, niveau 3 ; graine 2 : `deccomp-3-2` (39 tirages sur 150 sur cette forme).
- À l'écran : « Combien y a-t-il de nombres avec un seul chiffre après la virgule strictement compris entre 2,05 et 4,05 ? » ;
  corrigé « Ce sont 2,1, 2,2, …, 4. De 21 à 40 dixièmes, soit 20 nombres. »
- Pourquoi : 3 et 4 n'ont aucun chiffre après la virgule ; un élève de 6e qui suit l'énoncé compte 2,1…2,9 et 3,1…3,9 = 18 et
  est déclaré faux. (Recalcul : dixièmes 21 à 40 = 20 nombres, dont 30 et 40 dixièmes = 3 et 4.)
- Correction : « Combien de nombres qui s'écrivent avec au plus un chiffre après la virgule… » ou « Combien de dixièmes
  entiers (2,1 ; 2,2 ; … ) … » ; ou exclure les entiers et attendre 18.

### 13. Job d'été payé 13,50 à 17,50 € de l'heure, en 6e
- Notion `decmul`, 6e (et au-delà), niveau 4 ; `decmul-4-4` (graine 4, 15,50 €), `decmul-4-5` (17,50 €) ; 29 tirages sur 150.
- Pourquoi : `src/defis.js:1756` reprend des salaires suisses en CHF, convertis 1 pour 1 en euros ; en France, le SMIC horaire brut
  est d'environ 12 € (et moins pour un mineur) : 17,50 € de l'heure pour un job d'été d'adolescent n'est pas vraisemblable.
- Correction : en France, sh ∈ {10,50 ; 11 ; 11,50 ; 12} (garder des produits qui tombent juste) ; ou « baby-sitting à 9 € de l'heure ».

### 14. Point décimal dans un piège d'arrondi (« 1.95 »)
- Notion `decarr`, 5e et 4e, niveau 2 ; graine 1 : `decarr-2-1` (75 tirages sur 150 sur cette forme).
- À l'écran (piège) : « **8.55** s'arrondit déjà au dixième suivant. » (énoncé et corrigé en 8,55).
- Pourquoi : `src/variantes.js:1109`, le message du piège concatène le nombre JS (`r6(x + 0.05)`) sans `dec()`. Aussi en Suisse.
- Correction : `dec(r6(x + 0.05))` dans le message du piège.

### 15. Coefficients 1 non simplifiés (« x² − 1x − 272 », « h = 20 − 1 × t »)
- `tabform5-4-a` / `-4-b` (5e–3e, niveau 4, graines 10–11) dans l'ÉNONCÉ : « Une bougie allumée mesure h = 20 − 1 × t cm de haut » ;
  `eq2-4-5`, `-4-7`, `-4-b`, `-4-c` (3e, indice) : « x² − 1x − 272 = 0 ; garde la solution positive » ; `autodnb-1-6` (3e, piège) :
  « En passant 1x à gauche, on le soustrait. » ; `fimg-4-1`, `-4-2`, `-4-b` (corrigé) : « g(4) = −1 × 4 + 9 = 5 ».
- Pourquoi : la correction FR_UN (lycée, M1) ne couvre ni le texte simple (« 1x ») ni « − 1 × t » dans une formule ; un élève de 5e
  ne doit pas lire « 1 × t » dans une formule donnée.
- Correction : simplifier à la génération (coefficient 1 → x, −1 → −) ; dans `tabform5`, pente 1 : « h = 20 − t ».

## Moins graves

### 16. Différence de volumes : le corrigé s'arrête avant la différence
- Notion `volpave`, 6e, niveaux 2–3 ; `volpave-2-a` (graine 10) : « A : 4 × 4 × 2 = 32 cm³ ; B : 4 × 6 × 5 = 120 cm³. » (attendu 88) ;
  `volpave-3-1` (graine 1, attendu 65). 59 tirages sur 300.
- Correction : ajouter « Différence : 120 − 32 = 88 cm³. » (et une étape « Volume de B ? » au guide, qui n'a que A).

### 17. Accord : « une paire de baskets affiché »
- Notion `pct`, 6e, niveau 4 ; graine 10 : `pct-4-1ik`, graine 17 : `pct-4-h` (13 tirages sur 150).
- À l'écran : « Tu achètes une paire de baskets **affiché** à 72 € et un sac de sport affiché à 76 €. »
- Pourquoi : `src/defis.js:3745` écrit « affiché » quel que soit l'article. Correction : accorder (genre de l'article) ou
  « une paire de baskets à 72 € (prix affiché) ».

### 18. Accord : « trois épiceries … le premier », « trois fournées … le deuxième » (et fournée de 250 kg de farine)
- Notion `ratio`, 4e–3e, niveau 2 ; graine 6 : `ratio-2-6` « Une coopérative de Bretagne partage 60 kg de pommes entre trois
  épiceries … Quelle masse reçoit **le premier** ? » ; graine 8 : `ratio-2-8` « … 700 kg de farine entre trois fournées … le deuxième »
  (250 kg de farine pour une fournée de boulangerie : invraisemblable).
- Pourquoi : `src/fr_college.js:223–225`, `nm` toujours au masculin. Correction : « la première / la deuxième » (contextes
  féminins), et des masses de farine de 30 à 140 kg (u plus petit pour ce contexte).

### 19. Ordonnée à l'origine : « 2 × (6) × ((−5)) »
- Notion `fimg`, 3e, niveau 3 ; graine 1 : `fimg-3-1` (24 tirages sur 150). Corrigé : « f(0) = 2 × (6) × ((-5)) = −60 ».
- Correction : « f(0) = 2 × 6 × (−5) = −60 » (parenthèses seulement autour d'un nombre négatif).

### 20. Formule de 5e : balise et majuscule au milieu d'une parenthèse
- Notion `tabform5`, 5e, niveau 2 ; graine 6 : `tabform5-2-6`. Corrigé : « Augmentation : 9 € (1,5 × 6<br>**Le** 11 ne change pas). »
  (à l'écran : retour à la ligne à l'intérieur de la parenthèse).
- Correction : « Augmentation : 1,5 × 6 = 9 € (le 11 ne change pas). »

### 21. « ≈ » devant une valeur exacte, « = » devant une valeur approchée
- `thalesrec-3-2` (3e, niveau 3, graine 2) : « DE = 18 : 4 = 18/4 **≈** 4,5 » (4,5 est exact ; 18/4 non simplifiée) ;
  `thales4e-2-4` (4e, niveau 2, graine 4) : « ℓ = 2,4 × 1/3 **≈** 0,8 m » (exactement 0,8) ;
  `proba2-4-2` (3e, niveau 4, graine 2) : « 8/11 × 7/10 **=** 0,5091 » (56/110 = 0,50909… : « ≈ »).
- Correction : « DE = 18 ÷ 4 = 4,5 » ; « ℓ = 2,4 ÷ 3 = 0,8 m » ; « = 28/55 ≈ 0,509 ».

### 22. « 1 sont favorables »
- Notion `proba2`, 3e, niveau 2 ; graine 1 : `proba2-2-1`. Corrigé : « 9 cases équiprobables ; **1 sont favorables** : 1/9. »
- Correction : accorder (« 1 est favorable », « 4 sont favorables »).

### 23. Petites coquilles typographiques (nouvelles occurrences, catégories déjà connues ailleurs)
- `decdiv-2-5` (6e, niveau 2, graine 5) : TeX brut hors formule « Chaque chiffre prend une valeur **1\,000** fois plus petite »
  (ETAT ne cite que decmul-3 et uaire-1) → `M("1\\,000")`.
- `rac-3-3` (3e, niveau 3, graine 3) : « Un carré a la même aire **que un** rectangle de 3 m sur 27 m » (élision « que un », pas
  seulement « de un ») → « qu'un ».

## Vérifié sans défaut (pour mémoire)
- QCM du test rapide, 6e–3e : 3 494 QCM, aucun choix en double, aucun distracteur accepté par `checkAnswer`.
- Rappels de cours FR (6e–3e) : aucun marqueur suisse hors « monôme » (déjà connu).
- Trésors cachés disponibles en France : seul `petits` (course d'école, n° 5) ; « lancers francs » est correct.
- Réponse attendue cohérente avec le corrigé (contrôle automatique) : seules les lacunes des n° 16 relevées.
