14 problème(s) dont 3 grave(s)

# Test France lycée, 2e ronde (2nde FR-10, 1re FR-11, Tle FR-12) : nuit du 06 au 07.12.2026

Méthode (≈ 70 min, copie `~/Projets/5min2maths-wt/testeurs`, commit 318b96b) :
- 2 pages temporaires `tests/_t3_lyc.html` et `tests/_t3_rep.html`, supprimées à la fin ; aucun fichier de l'app modifié, rien commité.
- **2'236 QCM** (`qcmMake`, état `Engine.newState({system:"FR", grade})`) :
  - toutes les notions des chapitres 2nde, 1re et Tle (`ORDRE_THEME.FR`), niveaux 1 à 3, 8 tirages chacune ;
  - 855 en 2nde, 647 en 1re, 734 en Tle.
- **2'488 questions** `Engine.build` + `Engine.finalize` (profil FR, niveaux 1 à 4), avec corrigés.
- **Grille « Je sais… »** (`jjPer`) de tous les chapitres du lycée : 287 lignes. Premier test rapide (`atPick`) pour 2AU, 2NC et 2SP.
- **Trace** `_trace.html#profil=FR-12&niveau=moyen&premier=1&jours=1&graine=5` : positionnement, puis « Ton point de départ ».
- **Simulation du parcours « Je prépare mon évaluation »** en Tle : 20 à 30 parcours par scénario (détail dans la section « Répétition suitelim »).

---

## Correctifs du 06.12 vérifiés

| Correctif | Résultat | Chiffres |
|---|---|---|
| QCM « (0, 1 ou 2) » | **OK** | eq2disc-1 : les choix sont exactement 0, 1 et 2 (24 QCM sur 24) |
| QCM : nombre de solutions absurde | **OK** | Plus de « 14 ». trigfr-3 propose 2, 4, 5, 6 ou 8 (plausible) |
| QCM : probabilité > 1 ou < 0 | **En partie** | 0 cas quand l'énoncé dit « probabilité » ; **12 cas sur 2'236 quand il écrit P(…)** (voir G2) |
| QCM : longueur ou distance négative | **OK** | 0 cas |
| QCM : choix quasi égaux à la bonne réponse | **OK** | 0 cas à moins de 2 unités de l'arrondi, ni à moins de 2 % |
| QCM : « valeur exacte » avec des choix en ≈ | **OK, sauf** « (fraction) » | 0 cas « valeur exacte » ; restent proba-3 (2nde, « (fraction) » avec choix `≈ 0,52 \| ≈ 0,54…`) et fracops-1 (« tape la fraction » avec choix `0,8 \| 0,625`) |
| « Ton point de départ » : chapitres du lycée | **En partie** | Les chapitres de 2nde, 1re et Tle apparaissent ; **5 lignes « Collège · … » restent sur 22** (voir M1) |
| e^{1}, −1π/3, x^{1} | **OK** | 0 cas sur 2'488 (les `^{1}` restants sont des bornes d'intégrale) |
| −1 × 3^n, coefficient 1 | **En partie** | 5 « −1 × » restent dans des corrigés (voir M8) |
| f définie (recurrence-2, tvi-3) | **OK** | 8 recurrence-2 sur 8 et 2 tvi-3 « point-fixe » sur 2 posent \(f(x)=\ldots\) |
| Pièce truquée à 0,5 | **OK** | src/fr_tle.js:218, p ∈ {0,1 ; 0,2 ; 0,25 ; 0,4 ; 0,6} ; 0 cas sur 1'088 questions de Tle |
| Intitulés de grille ≤ ~100 car., officiel au toucher | **OK en longueur** | 287 lignes, 2 de plus de 100 car. (104), 131 avec l'officiel au toucher ; mais des coupures sans sens et des glyphes cassés restent (voir M3) |

---

## Répétition suitelim

### Mesure

**Scénarios simulés** (page temporaire, fonctions réelles de l'app) :
- **A.** Tle, évaluation « Limites de suites » seule.
- **B.** Tle, « Limites de suites » + « Récurrence ».
- Parcours d'un élève, dans cet ordre :
  1. test rapide : `atRows`, puis `qcmMake` ;
  2. révision ciblée : `Engine.planPrep`, puis `Engine.make(…, vary)` et `Engine.record` ;
  3. question rejouée au niveau d−1 après une erreur (élève faible) ;
  4. test complet : `jjBuild` sur chaque ligne ;
  5. « Tes erreurs » de J−1 : même forme, autres nombres, comme `carnetJumelle`.

**1. Parcours réel (élève moyen, Mathélo 1'750, maîtrise 0,5 à 0,6) : tout reste au niveau 1.**
- `planPrep` donne `suitelim|1 ×4` (A), ou `suitelim|1, recurrence|1, suitelim|1, recurrence|1` (B).
- Le test rapide et le test complet sont tirés au niveau 1, car `jjBuild(row, [1,2,3])` prend le niveau 1 d'abord.
- Le niveau 1 de suitelim n'a que 3 formes : `quotient-affine`, `quotient-puissance`, `geo-limite`.

| Scénario (20 parcours) | Questions | Forme la plus répétée | Plus longue suite du même calcul |
|---|---|---|---|
| A, suitelim seule | 15,5 | **7,5 fois en moyenne (max 12)** | 3,2 en moyenne (max 7) |
| B, suitelim + récurrence | 17,8 | 5,9 fois (max 9) | 2,1 (max 4) |
| B, élève faible (questions rejouées) | 19,9 | 6,2 fois (max 8) | 2,1 (max 3) |

Exemple de parcours A, 16 questions : \(\frac{an+b}{cn+d}\) 5 fois, \(\frac{a\cdot k^n+b}{k^n}\) 6 fois, \(a+b\,q^n\) 5 fois. Rien d'autre.

**2. Dès que le niveau monte (révision ciblée aux niveaux 2 et 3, 30 parcours de 20 questions) : arithmético-géométrique et point fixe partout.**

| Plan | Arithmético-géo. / point fixe affine (AG) | Somme géométrique (doses, balle) | Point fixe racine | Plus longue suite |
|---|---|---|---|---|
| suitelim 2, 2, 3, 3 | **5,8 sur 20 (max 10)** | 5,3 | — | 2,2 (max 4) |
| suitelim 2, recurrence 2, suitelim 3, recurrence 3 | **8,1 sur 20 (max 11)** | 2,5 | 2,6 | 2,3 (max 5) |
| suitelim 2, recurrence 3 | **7,3 sur 20 (max 10)** | 5,2 | — | 2,5 (max 4) |

**Formes comptées en « AG »** : même calcul, un point fixe \(\ell = a\ell + b\), puis éventuellement \(v_n = u_n - \ell\).
- suitelim : `arith-geo` (niv. 2), `suite-auxiliaire` (niv. 3–4).
- recurrence :
  - `borne-majorant` et `borne-minorant` (niv. 3–4) ;
  - `suite-auxiliaire` (niv. 4) ;
  - `majorant-affine` (niv. 2) ;
  - `heredite-geometrique` (niv. 1) ;
  - `conjecture-arithmetico` (niv. 2).

**Cela reproduit ce que l'enseignant a vu** : sur 20 questions, 8 en moyenne (jusqu'à 11) font le même calcul, jusqu'à 5 de suite. Avec les doses et la balle, 10 à 11 questions sur 20 sont l'une des deux mêmes techniques.

### Causes (code)
1. **`Engine.make` (src/engine.js, l. 1371–1394) évite la répétition notion par notion** :
   - les listes `state.recentCtx[id]` et `state.recentForm[id]` sont tenues par notion ;
   - « AG » existe sous 2 notions et 7 étiquettes `ctx` : rien ne l'empêche de revenir.
2. **`planPrep` (src/engine.js, l. 2137)** tourne sur `order[i % order.length]`.
   - Avec une seule notion, on obtient 4 fois la même ; avec deux, on alterne ABAB.
   - Le niveau reste celui de `difficulty`/`minLevel` : 1 pour un élève moyen, donc les 3 formes du niveau 1 en boucle.
3. **`jjBuild` (src/qcm.js) prend le niveau 1 d'abord**, et les lignes du référentiel lycée n'ont **aucune forme** (`forms: null`) : voir G1.

### Correctif proposé (non appliqué)

**(a) src/fr_tle.js : famille de calcul.**
- Ajouter une table `CALC_FAM` (`notion:ctx` → famille) :
  - `ag` : `suitelim:arith-geo`, `suitelim:suite-auxiliaire`, `recurrence:borne-majorant`, `recurrence:borne-minorant`, `recurrence:suite-auxiliaire`, `recurrence:majorant-affine`, `recurrence:heredite-geometrique`, `recurrence:conjecture-arithmetico` ;
  - `sg` : `suitelim:doses`, `suitelim:balle` ;
  - `pfr` : `recurrence:majorant-racine*`, `tvi:point-fixe`.
- Ou bien poser `q.calc` dans les générateurs.

**(b) src/engine.js, `make` : anti-répétition par famille, toutes notions confondues.**
- Tenir `state.recentCalc`, liste globale des 3 dernières familles servies, mise à jour comme `recentCtx`.
- Ajouter à la condition `fresh` (l. 1394) : `&& !(fam(q) && state.recentCalc.slice(-2).includes(fam(q)))`.
- Règle : **une famille au plus une fois sur 3 questions consécutives, et au plus 3 fois sur 20.** Le repli actuel (`fresh1`, `lastOk`) garde la question si la notion n'a rien d'autre.

**(c) src/engine.js, `planPrep` :**
- quand la préparation n'a qu'une notion, faire tourner les **niveaux** (1, 2, 3, 2) au lieu de 4 fois le même niveau ;
- avec 2 notions, ne pas reposer la même famille deux fois dans le plan.

**(d) Question rejouée (`replayNext`) et « Tes erreurs » :** garder « même forme, autres nombres » (c'est voulu), mais au plus une fois par famille et par jour.

**Test à ajouter :** `tests/france.html` : 30 parcours simulés de 20 questions (suitelim + recurrence, niveaux 2–3) ; échec si une famille dépasse 4 sur 20, ou revient 2 fois de suite.

---

## GRAVES

### G1. Jour J lycée : le test rapide et le test complet ne testent pas les compétences annoncées
- **Classes** : Tle (vérifié) ; 1re et 2nde a priori (même mécanisme, `forms: null` partout).
- **Vu** : évaluation « Limites de suites » en Tle. La grille annonce 4 lignes :
  - Tle.AN.01 « Établir la convergence d'une suite… » ;
  - Tle.AN.03 « Étudier des phénomènes d'évolution modélisables par une suite » ;
  - Tle.AN.04 « Déterminer … la limite d'une suite » ;
  - Tle.AN.12 « Pour une fonction continue f … étudier une suite \(u_{n+1}=f(u_n)\) ».
- **Ce qui sort** : sur 160 questions (test rapide + test complet, 20 parcours, scénario A), les **4 lignes reçoivent les mêmes 3 formes de niveau 1** :
  - quotients \(\frac{an+b}{cn+d}\) ;
  - \(\frac{a k^n+b}{k^n}\) ;
  - \(a + b q^n\).
- **Ce qui ne sort jamais** : doses ou balle (AN.03), arithmético-géométrique ou point fixe (AN.12). Ex. : AN.12 → « Détermine la limite de \(u_n = \frac{-3\times2^n-11}{2^n}\) ».
- **Conséquence** : l'élève coche « ✓ je sais étudier \(u_{n+1}=f(u_n)\) » sans avoir été testé dessus. C'est la « fausse impression d'être prêt » de la règle du 28.11.
- **Code** :
  - `jjRefRows` donne `pairs: [[suitelim,1],[suitelim,2],[suitelim,3]], forms: null` pour les 4 lignes, et AN.12 n'est pas rattachée à `recurrence` ;
  - `jjBuild(row, [1,2,3])` prend le niveau 1 d'abord ;
  - `REF_FORMES` (src/ref_formes.js) n'a **aucune entrée 2nde, 1re ou Tle** (0 code).
- **Reproduire** : `state = Engine.newState({system:"FR",grade:12})` ; `jjRefRows(["suitelim"])` ; puis `jjBuild(row,[1,2,3]).ctx` pour chaque ligne.
- **Correction** : ajouter `REF_FORMES.FR` pour le lycée (AN.03 → `suitelim: [doses, balle]` ; AN.12 → `suitelim: [arith-geo, suite-auxiliaire]` + `recurrence: [borne-*, majorant-*]` ; AN.01/04 → quotients, `geo-limite`, `croissance-comparee`, `seuil-limite`), en commençant par les notions des Jour J de Tle.

### G2. QCM : probabilité négative ou > 1, et variance négative, quand l'énoncé écrit P(…), V(X) ou σ
- **Classes** : 1re, Tle. **12 + 3 cas sur 2'236 QCM.**
- **Vu** :
  - vaesp-2, « Avec la loi ci-dessous, calcule \(P(X \leqslant -1)\) » : `0,3 | 0,7 | -0,4 | *0,6` ;
  - vaesp-1, « calcule \(P(X \leqslant 6)\) » : `*0,35 | -0,35 | …` ;
  - condbayes-2, « Calcule \(P(B)\) » : `… | 1,7` ; condbayes-1 : `1,1` ;
  - sommeva-2, Bienaymé-Tchebychev : `-0,5625 | … | *0,5625` ;
  - vaesp-1 variance : `-10,4475 | *10,4475` ; vaesp-2 écart type : `-4,78 | *4,78` ; sommeva-1 \(V(-2X+Y)\) : `-1,5`.
- **Cause** : `isProb` (src/qcm.js, `qcmMake`) ne reconnaît que le mot `probabilit`. Pour la variance, `noNeg` ne regarde que les grandeurs géométriques.
- **Correction** :
  - `isProb` doit aussi reconnaître `/\bP\s*\\?\(|P_\{|majorant.*P\(/` ;
  - ajouter `variance|V\(X\)|écart type|\\sigma` à `noNeg`.

### G3. Grille de 2nde : 87 lignes sur 179 sont des attendus du collège (6e à 3e), dont 44 à la 3e personne (« Il … »)
- **Classe** : 2nde.
- **Vu** :
  - « Automatismes » (2AU) compte 76 lignes en rotation, et le **premier** test rapide en montre déjà 3 du collège :
    - « Je sais… Il utilise les puissances d'exposants positifs ou négatifs… » (3e.NC.01) ;
    - « Il factorise une expression du type a² − b²… » (3e.NC.10) ;
    - « Utiliser les tables de multiplication pour factoriser des nombres entiers » (5e.NC.03).
  - Ensuite (rotation `atPick`) :
    - « Connaître la définition d'un pourcentage » (6e.NC.05) ;
    - « Entretenir l'écriture décimale des fractions simples comme » (5e.NC.34, phrase coupée) ;
    - « Écrire un même nombre sous de multiples formes, par exemple dire que 1,2 = = = 1 + = 120 % = etc » (5e.NC.43, fractions perdues).
  - Répartition : 2nde 92 lignes, 3e 25, 4e 20, 5e 28, 6e 14. En 1re et en Tle : 0 ligne d'une autre année.
- **Cause** : `jjRefRows` parcourt `Referentiel.years(p)` (toutes les années antérieures), sans filtre de classe pour le lycée.
- **Pourquoi c'est grave** : c'est un tueur de crédibilité pour un lycéen, et le test rapide teste des compétences de 5e–6e.
- **Correction** : en 2nde, ne garder que les codes `2nde.*`. Les notions reprises du collège passent par les automatismes 2nde.AU.*, qui les couvrent déjà.

---

## MOYENS

### M1. « Ton point de départ » (Tle) : encore 5 lignes « Collège · … » et « environ 5 min »
- **Trace** : FR-12, graine 5, écran #16.
- **Vu** : 22 lignes « Par thème », dont :
  - `Collège · Nombres et calculs`, `Collège · Grandeurs et mesures`, `Collège · Organisation et gestion de données, fonctions`, `Collège · Espace et géométrie`, `Collège · Algorithmique et programmation` ;
  - « Automatismes » sans classe.
- **Ordre** : sans ordre visible (2nde, 1re et Tle mélangées).
- **Positionnement** : affiche toujours « ENVIRON 5 MIN … ENVIRON 4 MIN » (règle du 30.11).
- **Correction** : en lycée, n'afficher que les chapitres de 2nde à Tle, groupés par classe dans l'ordre, et retirer « environ N min ».

### M2. Énoncés de problèmes de Tle en texte brut (pas en TeX)
- **Classe** : Tle (etudelnexp-4, expderiv-4).
- **Vu** :
  - « Soit f(x) = 3x² × e^(−x/2) pour x ≥ 0. » ;
  - « Soit f(x) = 3ln(x)/x pour x > 0. » ;
  - « C(t) = 17t e^(−t) » ;
  - « T(t) = 19 + 66 e^(−0,08t) ».
- **Correction** : écrire l'en-tête de ces problèmes en `\(\ldots e^{-x/2}\)`, `\(\frac{3\ln x}{x}\)`.

### M3. Intitulés raccourcis : coupures sans sens, glyphes encore cassés
- **Classes** : 2nde, 1re.
- **Coupures sans sens** :
  - « Résoudre une équation ou une inéquation de la forme ƒ … » (2nde.AN.05) ;
  - « … du type ƒ … » (2nde.AN.04, AN.06) ;
  - « … comparer ƒ … » (2nde.AN.14).
  - `jjCourt` coupe au premier « ( », juste après « ƒ ».
- **Glyphes encore cassés** :
  - 15 lignes gardent `𝑥` ou `ƒ` ;
  - 2nde.AU.10 : « Résoudre une équation du type : 𝑥² = a, a𝑥 + b = c𝑥 + d ou = b ou une inéquation du premier degré. 𝑥 » (104 car., fraction perdue, « 𝑥 » final orphelin).
- **Correction** :
  - dans `jjCourt`, ne pas couper avant une parenthèse qui suit « ƒ », et remplacer aussi `ƒ` → `f` ;
  - corriger à la main dans src/ref_fr.js 2nde.AU.10, 2nde.NC.12 et 5e.NC.43.

### M4. Corrigés : égalité répétée (8 cas sur 2'488), dont recurrence-1 (M2 de la 1re ronde, encore présent)
- **Vu** :
  - recurrence-1 : « \(u_{n+1} = 2(2\times2^n+1) - 1 = 2\times2^{n+1}+1 = 2\times2^{n+1}+1\) » (l'étape \(4\times2^n+1\) manque, et l'énoncé garde \(2\times2^n+1\) au lieu de \(2^{n+1}+1\)) ;
  - limites-4 : « \(\frac{9}{8} = \frac{9}{8}\) » ;
  - probcond-2 (2nde) : « \(\frac{27}{35} = \frac{27}{35}\) » ;
  - suitearith-3 (1re) : « \(n > 10 \iff n > 10\) » ;
  - derivref-4 : « \(-\frac{2}{9} = -\frac{2}{9}\) » ;
  - vaesp-1 : « \(\frac16 = \frac16\) ».
- **Correction** : supprimer la dernière égalité quand ses deux membres sont identiques (filtre dans `finalize`) ; réécrire le gabarit de recurrence-1.

### M5. Corrigés : valeurs approchées présentées comme exactes, décimaux à rallonge
- **Vu** :
  - fimg-4 (2nde) : « \(x(3x-17)=0\) : 0 et \(5{,}666667\) » (au lieu de \(\frac{17}{3}\)) ; « 0 et \(-0{,}333333\) » ;
  - sommeva-2 : « \(\frac{25}{36} = 0{,}6944444444\) » ;
  - intmaj-3 : « \(0{,}7595238095\) ».
- **Correction** : `FS` (fraction) pour les racines rationnelles ; arrondi ≤ 4 chiffres avec « ≈ » ailleurs.

### M6. QCM : distracteurs à 6 décimales ou de forme différente (20 + 2 cas)
- **Vu** :
  - ucomp-3 : `*3,6 | 25 | 32,944444 | 2,6` ;
  - ordgr-2 : `200 | 90,195122 | *100 | 130` ;
  - droitesinter-3 : `2,666667` ;
  - probarbre-3 : `0,296875 | \frac{5}{28} | \frac{3}{14} | *\frac{11}{56}` ;
  - condbayes-2 : `… | 0,140625 | …` au milieu de fractions.
- **Cause** : `qcmLike` ne réécrit en fraction que jusqu'au dénominateur 60 (19/64), et laisse les décimaux « plain » à toute longueur.
- **Correction** :
  - distracteur au même nombre de décimales que la bonne réponse (`toFixed` du nombre de décimales de `good`) ;
  - fraction jusqu'au dénominateur 1'000 si la bonne réponse est une fraction.

### M7. « u_n − (−7) » dans les énoncés (pas seulement les corrigés)
- **Classe** : Tle.
- **Vu** :
  - suitelim-3/4 : « La suite \(v_n = u_n - (-7)\) est géométrique » ;
  - suitelim-4 : « À partir de quel rang a-t-on \(u_n - (-3) < 0{,}001\) ».
- **Correction** : `sg()` (écrire \(u_n + 7\)).

### M8. Coefficients 1 encore présents (5 « −1 × » et quelques « 1 × »)
- **Vu** :
  - nbderive-1 : « \(f(4) = -1 \times 4 + 6\) » ;
  - inter-1 : « \(-1 \times 3 + 7\) » ;
  - expderiv-4 : « \((-1 \times 2 + 3)e^{2}\) » ;
  - posrel-1 : « \(-1 \times (-3) + m\) » ;
  - continuite-4 : « \(1 \times 4 + m\) » ;
  - sommeva-1 : « \(V(aX+Y) = a^2V(X) + V(Y) = 1 \times 1{,}5 + 1\) » pour \(V(X+Y)\).
- **Correction** : même simplificateur que le 06.12, à étendre à ces gabarits (substitution « −1 × a » → « −a »).

### M9. « ÷ » encore dans les corrigés de Tle (55 cas sur 1'088, M9 de la 1re ronde)
- **Vu** : croissance-4 : « \(t = \frac{\ln(400 \div 40)}{0{,}3}\) », « \(\frac{\ln(30 \div 67)}{-0{,}04}\) ».
- **Correction** : `\frac{400}{40}` dans le gabarit, ou pas de `divSign` en lycée FR.

### M10. Variété insuffisante, encore (M5 de la 1re ronde)
- **Vu** :
  - tvi-3 et tvi-4 : « \(\ln x + x = c\) », c ∈ {2 ; 3 ; 4} seulement ; 4 tirages sur 8 « \(\ln x + x = 3\) » ;
  - **tvi-4 (défi) = les mêmes formes que tvi-3** ;
  - recurrence-2 : 4 instances figées (\(\sqrt{3x+10}\), \(\sqrt{2x+8}\), \(\sqrt{x+6}\), \(\frac12 x+3\)) ;
  - tvi-3 « point-fixe » : toujours \(\sqrt{u_n+6}\), \(\ell = 3\).
- **Correction** : paramétrer (\(\ln x + ax = c\), \(e^x + x = c\), \(\sqrt{ax+b}\) avec \(b = M^2 - aM\)) ; donner au niveau 4 de tvi une forme propre.

### M11. QCM : « Tape le numéro de la bonne proposition » dans un écran à boutons (91 QCM sur 2'236)
- **Vu** :
  - ordgr-1/2, parenth-1, fimg-1/2 : l'énoncé liste « 1) … 2) … 3) … Tape le numéro », et les boutons A, B, C portent « 1 », « 2 », « 3 » ;
  - fimg : « Oui » et « Non » deviennent « 1 » et « 2 ».
- **Correction** : quand `q.choix` est présent, retirer « Tape le numéro… » de l'énoncé et mettre le texte des propositions sur les boutons.

---

## Points vérifiés sans problème
- Calculs revus à la main sur une centaine de tirages : aucune réponse attendue fausse.
  - Calculs : tvi-3 (α ≈ 1,56 et 2,21), recurrence-2 (M = 5, 4, 3, 6), eq2disc, trigfr-3 (nombre de solutions), probarbre, vaesp.
- Aucune trace suisse : 0 « CHF », 0 apostrophe des milliers, 0 « · » hors produit scalaire (les 55 `\cdot` sont \(\vec n \cdot \vec u\)).
- Pas de TeX hors délimiteurs, hors M2.
- Aucun NaN ni « undefined ».

## Annexe : outil
- `tests/_trace.html` ne permet toujours pas de choisir l'évaluation (« Je prépare mon évaluation » sur un chapitre précis). La section « Répétition » a donc été mesurée en appelant directement `atRows`, `qcmMake`, `planPrep`, `Engine.make`, `Engine.record` et `jjBuild` dans une page temporaire.
- **Limite de la simulation** : elle ne fait pas monter le niveau d'une étape à l'autre comme le ferait l'app sur plusieurs jours. C'est pourquoi les deux régimes, niveau 1 et niveaux 2–3, sont mesurés séparément.
