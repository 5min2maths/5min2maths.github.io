12 problèmes, dont 3 graves

# Test France, 4e tour : « Je prépare mon évaluation » (4e, 3e, 2nde, 1re, Tle), 07.12.2026

Méthode (≈ 75 min ; worktree `testeurs`, HEAD d944901, rien commité, aucun fichier suivi modifié) :
- Sondes jetables `tests/_t4f_*.html` (scripts de `tests/ref_fr.html`, référentiels compris), supprimées à la fin.
- Pour **chaque chapitre** (thème du catalogue, notions « de l'année ») de FR-8 à FR-12 : `atAll` (lignes de la grille),
  3 questions par ligne (`qcmMake` ou `jjBuild`), `ftState` (test complet), `atPick`, 6 sujets (`mockNew` facile / standard /
  exigeant + `mockQuestions`) : 2'251 QCM, 228 sujets.
- **Écrans rendus** (texte après `frDom`, comme l'élève le voit) : grille, test rapide complet (8 questions + retours),
  grille finale, sujet, corrigé, bilan, test complet (chaque question) et sa grille, chapitres limités à 12 notions.
- Mesures ciblées : 108 sélections plausibles (5 à 10 notions d'un chapitre) pour le test complet ; 20 tests complets
  construits par chapitre pour compter les notions réellement interrogées ; 80 QCM « boîte à moustaches ».
- Captures 360 × 640 (MathJax réel) : grille 3e, test rapide 2nde, corrigé 3e, grille du test complet 2nde.
- Non re-signalé : rapports des tours 1 à 3 et section France d'ETAT.md (lignes sans formes, grille de 2nde à moitié
  collège, intitulés abîmés par le PDF, « Tape le numéro » des QCM à l'écran, « environ N min », égalités répétées…).

## Correctifs de la nuit vérifiés

- **Sujet : toutes les notions choisies** : OUI. Pour chaque chapitre de 12 notions au plus, chacun des 228 sujets
  (A + B + C) contient toutes les notions ; au-delà (4e « Nombres et calculs », 33 notions), rotation d'un sujet à l'autre.
- **« Je sais… » à l'infinitif** : en partie seulement (voir n° 4 et 5).
- **« ≈ » dans les corrigés** : OUI sur 349 écrans de corrigé / retour (« 3π ≈ 9,42478 », « 5/3 ≈ 1,66667 » ;
  aucun décimal de calculatrice précédé de « = »). Vocabulaire suisse (CHF, préimage, monôme, milliers « ' ») : présent
  dans les données brutes, mais corrigé au rendu par `frDom` : rien à l'écran.

---

## GRAVES

### 1. Test complet : une notion choisie peut ne jamais être interrogée (plafond de 24 questions)
- **Classes** : 4e, 3e (« Organisation et gestion de données », « Nombres et calculs »), 2nde (« Nombres et calculs »,
  « Statistiques et probabilités »).
- **Vu** (`ftState(true)`, deux mesures indépendantes) :
  - 4e et 3e, « Organisation et gestion de données », sélections de 7 à 10 notions dont `echelle` : **échelle absente**
    des 24 questions dans 5 sélections sur 12 ; chapitre entier de 3e (16 notions) : absente aussi ;
  - 4e, 9 notions de « Nombres et calculs » dont `eqfrac` : absente ; chapitre entier : 8 notions absentes
    (monomes, eqverif, repere, eqfrac, factor, ucomp, structexpr, automat) ;
  - 2nde « Nombres et calculs » (13 notions) : `ineq` absente ; 2nde « Statistiques et probabilités » (9 notions) :
    `probaxiomes` absente, alors que **16 questions sur 24 portent sur `proba`** (« Lier l'expression une chance sur
    quatre », « Positionner sur une échelle de probabilité »…).
  - Déséquilibre du même ordre : 4e OGD `prop` 16 à 18 questions sur 24 ; 1re « Automatismes » `pct` 14 sur 24 ;
    1re « 2nde · Fonctions » `lectgraph` 16 sur 20.
- **Pourquoi** : règle « Jour J couvre tout le plan » ; l'élève qui réussit les 24 questions croit être prêt sur une
  notion jamais vue.
- **Cause** : `ftCap` (src/qcm.js) prend **d'abord toutes les lignes du référentiel** (`pairs`) dans l'ordre d'`atAll`,
  puis seulement les lignes propres (TECH) des notions sans ligne du référentiel (`echelle`, `ineq`, `probaxiomes`,
  `eqfrac` n'ont que des lignes TECH). Quand une notion porte beaucoup d'attendus (proba, prop, pct), le plafond est
  atteint avant.
- **Correction** : dans `ftCap`, d'abord **une ligne par notion choisie** (sa ligne propre, ou la première ligne du
  référentiel qui la contient), puis au plus 2–3 lignes par notion avant de compléter ; test : pour chaque chapitre FR
  et des sélections au hasard, chaque notion choisie a au moins une ligne dont elle est l'`id`.

### 2. Test complet et grille : une notion qui n'a pas de ligne « à elle » n'est interrogée qu'une fois sur deux à une fois sur quatre
- **Classes** : 3e, 1re, Tle.
- **Vu** (20 tests complets construits, `jjBuild` sur chaque ligne ; présence de la notion) :
  - 3e « Espace et géométrie » : **trigonométrie 5 fois sur 20** (seulement dans la ligne 3e.EG.05, partagée avec
    rotation et simil) ; rotation 14 sur 20 ;
  - 3e « Grandeurs et mesures » : réciproque de Thalès (`thalesrec`) 9 sur 20 ;
  - 1re « Second degré » : `inter` 6 sur 20, `f2` 7, `eq2disc` 11 ;
  - Tle « Limites, continuité » : `limitinf` 8 sur 20 ; Tle « Calcul intégral » : `intparties` 10 sur 20.
- **Cause** : `jjRefRows` donne à une ligne l'`id` de la **première** notion choisie qui la travaille ; les autres notions
  de `pairs` n'ont aucune ligne propre (`jjPer` : `used.has(id)` leur retire leurs lignes TECH) et ne sortent que si
  `jjBuild` tire leur couple au hasard (`shuffle(row.pairs)`). Même effet dans le test rapide (rotation `atPick` par `id`).
- **Correction** : garder les lignes propres d'une notion qui n'est `id` d'aucune ligne du référentiel, ou dupliquer la
  ligne partagée par notion (une ligne par couple notion × attendu) ; même test que n° 1 (présence ≥ 1 sur chaque
  test complet, mesurée sur 20 tirages).

### 3. Test rapide : « Environ quel pourcentage… » avec 49 et 50, ou 25 et 26, parmi les choix
- **Classe / écran** : 2nde (et toute classe avec `quartiles`), test rapide, ligne « Comparer des distributions à l'aide
  de boites à moustaches ».
- **Vu** : 55 QCM sur 80 ont un choix à 1 ou 2 points de la bonne réponse. Ex. : « Une boîte à moustaches résume une
  grande série : minimum 9, Q₁ = 16, médiane 30, Q₃ = 48, maximum 60. Environ quel pourcentage des valeurs est
  supérieur à 30 ? » → A 25 · B 100 · **C 50** · D 49 ; « … inférieur à 26 ? » → 50 · 75 · **25** · 26.
- **Pourquoi** : la question dit « environ » : 49 % et 26 % sont aussi justes ; deux bonnes réponses, l'élève qui a
  compris peut être compté faux.
- **Cause** : `qcmNear` (src/qcm.js) complète avec g ± 1 (u = 1 pour g < 100) ; `possible` n'écarte que les écarts
  < 3 % pour les non-entiers, rien pour les entiers.
- **Correction** : si l'énoncé contient « environ » (ou `spec.approx`), écart minimal de 10 % de g (ou n'utiliser que
  les quarts 0, 25, 50, 75, 100 pour ce générateur).

---

## MOYENS

### 4. « Je sais… » : seul le premier verbe passe à l'infinitif, et « sa » devient « ma »
- **Écran** : grille d'autoévaluation, grille du test complet, eyebrow du test (4e, 3e, et 2nde–1re pour les attendus
  repris du collège).
- **Vu** (intitulés affichés) : 4e.NC.08 « Comparer, **range et encadre** des nombres rationnels » ; 4e.NC.25
  « Introduire une lettre … et **met** un problème en équation » ; 4e.NC.21 et 3e.NC.07 « Modéliser et **résout** » ;
  4e.DP.01 et 3e.DP.01 « Lire, **interprète et représente** » ; 4e.DP.02 / 3e.DP.02 « Calculer et **interprète** » ;
  4e.DP.04 « Reconnaître … et **s'en sert** » ; 3e.NC.10 « Factoriser … et **développe** des expression » ;
  3e.DP.04 « À partir de dénombrements, **il calcule** » ; 3e.PF.10 « suivant l'allure de **ma courbe** représentative »
  (source : « de sa courbe », la courbe de la fonction).
- **Cause** : `jjSais` (src/qcm.js) ne traite que « Il <verbe> » en tête et remplace tous les « sa / son / ses ».
- **Correction** : convertir aussi les verbes coordonnés (« , <verbe> », « et <verbe> », avec `JJ_INF` et la règle -e → -er),
  « …, il <verbe> » au milieu ; ne remplacer « sa / son / ses » que s'ils renvoient à l'élève (ou jamais : « sa courbe »
  reste juste à l'infinitif). Test : aucun intitulé FR affiché ne contient « et <verbe 3e personne> » ni « ma courbe ».

### 5. Intitulés réduits à un tiret de liste : « - le théorème de Thalès … », « - les cas d'égalité des triangles … »
- **Classes / ids** : 3e.EG.05 (3e « Espace et géométrie » et « Grandeurs et mesures »), 4e.EG.07 (4e).
- **Vu** : ligne « Je sais… - le théorème de Thalès et sa réciproque dans la configuration papillon … », testée par
  « La grande aiguille d'une horloge passe du 12 au 7. De quel angle a-t-elle tourné ? » (couples rotation / trigo /
  simil) ; « Je sais… - les cas d'égalité des triangles … » testée par Pythagore.
- **Pourquoi** : l'attendu officiel est la compétence de la fin (« il transforme une figure par rotation et par
  homothétie… », « il met en œuvre et écrit un protocole de construction ») ; la ligne affichée n'est pas une
  compétence, et ne correspond pas à la question.
- **Cause** : règle « … suivantes : » de `jjCourt` (correctif du 2e tour) : garde la liste, et la liste commence ici par
  « - … ; - … », la compétence étant après la dernière virgule.
- **Correction** : pour ces têtes, prendre la proposition finale (« …, il <verbe> … » → infinitif) ; sinon intitulé court
  écrit à la main (comme REF_FR_COURT en 6e).

### 6. Ligne de grille dont les formes ne couvrent pas une des notions : « Factoriser a² − b² » testé par (x + 8)²
- **Classe / id** : 3e (et 2nde, 1re « Automatismes »), ligne ref:3e.NC.10.
- **Vu** (3 tirages sur 3) : « Je sais… Factoriser une expression du type a² − b² et développe des expression du type
  (a + b)(a − b) » → « Complète l'identité : \((x + 8)^2 = x^2 + \square\, x + 64\) » (et (x − 8)², (x − 5)²).
- **Pourquoi** : REF_FORMES donne des formes pour `factor` et `autodnb` (diffcarres…), pas pour `idrem` ; dans
  `jjBuild`, `F = row.forms[id]` vaut undefined pour `idrem`, et **toute** question d'idrem passe.
- **Correction** : dans `jjBuild`, quand `row.forms` existe, refuser un couple dont la notion n'a pas d'entrée (ou
  ajouter `idrem: ["diffcarres", …]` à 3e.NC.10). Contrôle : pour chaque ligne qui a des formes, chaque notion de
  `pairs` a une entrée.

### 7. Corrigé du sujet : plus de numéros ni de a), b) : difficile de retrouver sa réponse
- **Écran** : sujet de préparation → corrigé (toutes classes).
- **Vu** : le sujet numérote « Question 1 … Question 8 » et « Exercice 1 · … a) b) » ; le corrigé affiche « Question »,
  « Question »… et, pour chaque sous-question de B, « Exercice · Fractions : additionner, soustraire » répété sans
  a) ni b) (3e, capture 360 px ; même chose en Tle).
- **Pourquoi** : l'élève se corrige sur sa feuille ; sans numéro, il doit relire chaque énoncé pour s'y retrouver (22
  questions en 4e).
- **Correction** : dans `screenMockCorr`, reprendre la numérotation de `screenMock` (« Question 3 », « Exercice 2 b) »).

### 8. Sujet imprimable : consignes de saisie au clavier sur papier
- **Écran** : sujet de préparation (et son PDF), 4e à Tle.
- **Vu** : 48 consignes dans 60 sujets rendus : « Tape le numéro de la bonne proposition. » (3e, Q3, Q4, Ex. 3 b) ;
  « (tape la fraction simplifiée) » (4e) ; « a) Fraction des voix pour Chloé (tape la fraction) » (3e) ;
  « Donne f'(x) pour f(x) = 3e^{−2x}. Tape « exp(…) » ou « e^(…) ». » (1re) ; « Tape « sin(x) » et « cos(x) ». » (Tle) ;
  « touche √ pour une racine » (2nde).
- **Pourquoi** : le sujet se fait « sur une feuille » ; même cause que « Tape le numéro » des QCM (connu), autre écran.
- **Correction** : `mockQuestions` : retirer les parenthèses et phrases de saisie (« (tape …) », « Tape … », « touche … »)
  ou les remplacer (« Écris le numéro… », « Donne la fraction… »).

### 9. Partie « C. Raisonnement » faite de questions d'automatisme
- **Écran** : sujet de préparation.
- **Vu** : quand « Vrai ou faux » n'est pas possible (réponse non numérique), la question reste en C sans changer :
  1re « Suites numériques » standard : C = « Exprime \(u_n\) en fonction de \(n\) » deux fois ; 1re « Automatismes » :
  « Développe : \((3a − 2b)^2\) » ; facile : « Factorise : \(4x^2 + 20x + 25\) » ; 1re « Fonction exponentielle » : « Donne
  f'(x)… ». Sur 228 sujets, 90 ont en C au moins une question ordinaire de niveau 1 à 3 (sans « Vrai ou faux », sans parties).
- **Correction** : dans `mockPlan`, si `mockVF` échoue, essayer une autre notion choisie, puis une forme « Trouve
  l'erreur » ou le problème (`hasProb`) ; sinon ne pas afficher C.

---

## MOINS GRAVES

### 10. Deux lignes identiques dans la même grille
- **Vu** : 3e « Organisation et gestion de données » : « Modéliser une situation de proportionnalité à l'aide d'une
  fonction linéaire » deux fois (3e.PF.01 et 3e.PF.12, mêmes formes) ; 3e « Grandeurs et mesures » : « Résoudre des
  problèmes en utilisant la proportionnalité dans le cadre de la géométrie » deux fois ; 1re « 2nde · Statistiques… » :
  « Calculer des probabilités conditionnelles lorsque les évènements sont présentés sous … » deux fois.
- **Correction** : `jjRefRows` : fusionner les lignes de même intitulé (union des `pairs`).

### 11. Corrigé d'un exercice riche : « au millième » demandé, « ≈ 0,87 » donné
- **Écran / id** : sujet de préparation, Tle « Logarithme népérien », exercice « Trois équations » (src/riche_col34.js).
- **Vu** : consigne « valeur exacte, puis au millième » ; corrigé « \(x = \frac{\ln 5 + 1}{3} \approx 0{,}87\) »
  (0,8698 → 0,870).
- **Cause** : `A = (v, k) => N(+(+v).toFixed(k))` (riche_11b, riche_9, riche_mp2, riche_col34) enlève les zéros finaux.
- **Correction** : garder les k décimales (`toFixed(k)` puis virgule) quand la consigne fixe la précision.

### 12. « L'école compte 360 élèves » en 3e (incertain)
- **Vu** : 3e, sujet, partie C, problème « Lors d'une élection de délégué… L'école compte 360 élèves ».
- **Pourquoi** : en France, l'élection de délégués se fait au collège ; « l'école » = primaire. Mineur, à confirmer.
- **Correction** : « Le collège compte » en profil FR (collège) ou mot neutre (« l'établissement »).

---

## Vérifié sans défaut
- QCM : aucun doublon de valeur entre la bonne réponse et un choix faux (2'251 QCM) ; probabilités hors [0 ; 1] ou
  comptages négatifs : aucun ; milliers « 10'000 » des choix bien rendus « 10 000 » à l'écran.
- Corrigés de Tle « Géométrie dans l'espace » et « Logarithme népérien » refaits à la main (14 + 11 questions) : justes.
- Bilan du sujet, grille finale du test rapide, reprise du test complet : textes cohérents, pas de NaN ni de TeX brut
  à l'écran ; point décimal seulement dans le code Python (algopy), ce qui est juste.
