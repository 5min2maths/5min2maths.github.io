# Testeur Suisse : non-régression n° 6 (07.12) : passes globales exactEq, coef1, colonBreak, n-uplets

Base : master 4801328 (worktree détaché, lecture seule). Méthode : sonde Chromium headless, **comparaison avant / après sur les mêmes tirages**.
L'état « avant » est le code actuel où l'on a neutralisé seulement les 4 passes : `exactEq` → identité (engine.js), `coef1` → identité
(generators.js), `VAR` de colonBreak remis à sa version d'avant 574b42e, curriculum.js et act_col34b.js d'avant c3e2a93. Toute différence
de texte vient donc de l'une des 4 passes. Tirages : `Engine.make({profile}, id, niveau, graine)` pour toutes les notions du catalogue,
niveaux 1 à 4, graine = `s · 7919 + niveau` (s = n° de tirage, indiqué ci-dessous avec la graine réelle).

## Volumes

| Profils | Tirages / notion / niveau | Textes comparés | Textes modifiés |
|---|---|---|---|
| CH 9, 10, 11 (CO) | 30 | 259'944 | 656 |
| CH 12, 13, 14, 15 (Collège) | 30 | 845'921 | 2'262 |
| FR 6e–3e | 20 | 194'936 | 264 |
| FR 2nde, 1re, Tle | 8 | 137'709 | 272 |
| Leçons (LESSONS, ACTIVE.predict.why, frLocal des leçons) | — | 6'206 | 20 |

Total : ≈ 1,44 million de textes, 3'454 modifiés : 2'034 par exactEq, 1'083 par colonBreak, 337 par coef1, 0 par la passe des n-uplets
dans les questions générées (elle ne touche que des leçons et frLocal, testés à part). Aucun énoncé (`q`) ni consigne d'étape touché par
exactEq (seulement `sol`, `guide.sol`, `traps.m`). Aucun déséquilibre de `\( \)`, d'accolades ou de parenthèses dans les 3'454 textes modifiés.

---

## GRAVE

### 1. colonBreak : « c'est » en début de ligne reste en minuscule (≈ 1'080 textes de questions + 11 leçons, toutes les classes)
- **Notions** (CH) : ensco, carres, fctlec, relrep, puiss, eq1, fracmul, tabval, rotation, repere, factor, formule, demoalg, polyreg, arith,
  cercletan, decomp, homogrec, nbderive, derivregles, optimderiv, fracper… ; (FR) structexpr, progcalc, prop, thales4e, puiss…
- **Exemples** :
  - CH 9 CO, fctlec, niveau 2, s = 7 (graine 55'435), `sol` — avant : `Distance = 120 · durée<br>C'est proportionnel. C'est la proposition 1.` → après : `Distance = 120 · durée<br>c'est proportionnel. C'est la proposition 1.`
  - CH 10 CO, puiss, niveau 1, s = 1 (graine 7'920), `traps[1].m` — avant : `\(3^{4}\) n'est pas \(3 \cdot 4\)<br>C'est \(3\) multiplié \(4\) fois par lui-même.` → après : `…<br>c'est \(3\) multiplié…`
  - CH 12 Collège, arith, niveau 3, s = 15 (graine 118'788), `sol` : `…divise \(96\) et \(120\)<br>c'est le PGDC \(= 24\).`
  - Leçons (CH et FR) : LESSONS.rac.regle, modaff.regle, recipaff.piege, suitedef.piege, tauxevol.regle ; ACTIVE.uvol, pente, f2, fratmp, expfrac (`predict.why`) : `<br>c'est …`
- **Cause** : src/generators.js:62, nouvelle `VAR` : l'alternative `['’″]+` (primes) accepte l'apostrophe de « c' », puis `(?:est|…)` reconnaît
  « est » : « c'est » est lu comme « variable c, prime, est ». Même chose pour « n'est », « s'est » (vérifié à la main).
- **Correction proposée** : les primes ne doivent pas être suivies d'une lettre : `(?:['’″]+(?!\p{L})|[²³⁴]|\^\S+|_\S+|\([^)]*\))*`.
  « F''(0) = 0 » reste protégé (prime suivie de « ( »), « c'est », « n'est », « l'aire » reprennent la majuscule. Ajouter « c'est » aux cas du test
  de colonBreak. Les cas voulus restent bons : « x est aussi dans AB » (FR thales4e), « c est l'opposé de… » (FR droitenorm, variable c), « x et π − x » (trigfr).

### 2. exactEq : « 4t + 4 ≈ 4t » devient « 4t + 4 = 4t » (égalité fausse)
- **Notion** : limitinf, niveau 1, CH 14 Collège, s = 11 (graine 87'110) ; tombe chaque fois que k = b dans ch3c_ana.js:763.
- **Avant** : `Divise par 4 : au dénominateur, 4t + 4 ≈ 4t.` → **après** : `Divise par 4 : au dénominateur, 4t + 4 = 4t.`
- **Cause** : src/engine.js:891 (`exactPlain`, texte hors formule) : la classe de caractères de la partie gauche ne contient pas les lettres,
  donc la gauche est tronquée à « 4 » (après « 4t + ») ; et la droite « 4t » est acceptée parce que le « t » collé est lu comme une unité
  (`(?=\s*(?:[a-zA-Zµ%°€]…)?…)`). 4 = 4, donc « = ».
- **Correction proposée** : dans `exactPlain`, (a) refuser si le caractère qui précède la gauche retenue (espaces et opérateurs sautés) est une
  lettre ou un chiffre : la gauche doit commencer en début de texte ou après « : », « ( », « = », « ; » ; (b) refuser une unité collée au nombre
  de droite sans espace quand c'est une seule lettre (« 4t », « 3x ») ; garder « 12 cm », « 4,5 h ». Ajouter le cas au test (france.html).
  Un seul cas dans les 1,44 million de textes, mais l'énoncé faux est visible par l'élève.

## MOYEN

### 3. exactEq : « = » après une valeur intermédiaire arrondie (≈ 470 des 2'034 changements)
- **Notions** : disque (4), sci (4), volcone (4), utemps (3), pythfig (2, 4), eq2fact (4), euclide (4), pyth (2), volcomp (1) — CO, Collège et France.
- **Exemples** :
  - CH 9 CO, utemps, niveau 3, s = 2 (graine 15'841), `guide[1].sol` : avant `\(3 + 0{,}83 \approx 3{,}83\) h.` → après `\(3 + 0{,}83 = 3{,}83\) h.`
    (l'étape d'avant écrit `\(50 : 60 \approx 0{,}83\)` ; la durée vaut 3,8333… h : le « = » affirme 3 h 50 min = 3,83 h).
  - CH 10 CO, disque, niveau 4, s = 1 (graine 7'923), `sol` : `a) … \approx 16{,}76\) cm. b) \(16{,}76 + 2 \cdot 8 = 32{,}76\) cm.` (avant : `\approx 32{,}76`).
  - CH 11 CO, eq2fact, niveau 4, s = 1 (graine 7'923) : `t = \sqrt{12{,}5} \approx 3{,}54\) s. c) \(5 - 3{,}54 = 1{,}46\) s` (avant : `\approx 1{,}46`).
- Le calcul affiché est juste, mais la grandeur reste approchée ; l'auteur du générateur avait mis « ≈ » exprès. Dans les tirages vus, l'arrondi
  du résultat reste correct (pas de valeur fausse), d'où « moyen ».
- **Cause** : src/engine.js:886–893 : exactEq ne regarde que l'arithmétique de la gauche, pas l'origine des nombres. Générateur utemps :
  src/ch11_prop.js:84.
- **Correction proposée** : dans `approxLong`, relever d'abord tous les nombres écrits juste après « ≈ » / `\approx` dans TOUS les textes de la
  question (sol, guide, parts, hints) ; `exactEq` ne touche pas un « ≈ » dont la gauche contient l'un d'eux.

### 4. coef1 : produit scalaire terme à terme défait (pscal3d)
- **Notion** : pscal3d, niveau 2, CH 14 Collège, s = 21 (graine 166'301), `sol`.
- **Avant** : `\((-3) \cdot 1 + 1(-1) + 1(m) = 0\)` → **après** : `\((-3) \cdot 1 + (-1) + (m) = 0\)` ; s = 9 : `3 \cdot 1 + 1(m + 2)` → `3 \cdot 1 + (m + 2)`.
- L'élève ne voit plus « composante × composante » ; « (m) » seul entre parenthèses est bizarre.
- **Cause** : src/generators.js:84, 2e remplacement `([+\-−]\s*)1(?=\()` : retire le 1 devant toute parenthèse, même quand c'est un facteur
  numérique d'un produit (contenu = un seul nombre ou une seule lettre).
- **Correction proposée** : ne retirer « 1( » que si la parenthèse contient une opération binaire (`(?=\([^()]*[\w)]\s*[+\-−][^()]*\))`) ;
  « −1(x − 3) » → « −(x − 3) » reste, « + 1(−1) » et « + 1(m) » restent. Mieux encore pour pscal3d : écrire `1 \cdot (m)` dans le générateur
  (src/ch3c_geo.js, notion pscal3d), comme le premier terme.

## MINEUR

### 5. coef1 : combinaison linéaire (appllin)
- CH 15 Collège, appllin, niveau 3, s = 7 (graine 55'436), `sol` : `\((4 \,;\, 8) = 2(1 \,;\, 3) - 1(-2 \,;\, -2)\)` → `… - (-2 \,;\, -2)\)`, suivi de
  « par linéarité » : le coefficient −1 de la combinaison n'est plus lu. Même cause, même correction que le n° 4 (contenu « a ; b » sans opération
  binaire → garder le 1).

### 6. coef1 : écriture incohérente dans un même corrigé (polyexpr)
- CH 13 Collège, polyexpr, niveau 1, s = 8 (graine 63'353), `sol` : `\(f(x) = -(x - 1)^2(x + 3)\) ; \(f(3) = -1 \cdot 2^2 \cdot 6\)` (avant : `-1(x - 1)^2…`).
  L'élève doit retrouver le −1 qui a disparu de la forme. Proposition : garder « −1(… » quand la même formule réutilise « -1 \cdot » plus loin,
  ou écrire `f(3) = -(2^2 \cdot 6)` dans le générateur.

### 7. coef1 dans l'énoncé de factor (niveau 4) : l'échafaudage « − 1(x − 3) » disparaît
- CH 11 CO, factor, niveau 4, s = 11 (graine 87'113), `q` : `\(E(x) = 9x^2(x - 3) - 1(x - 3)\)` → `\(E(x) = 9x^2(x - 3) - (x - 3)\)` (aussi Collège
  et FR). Écriture correcte, mais le 1 qui donne `(x − 3)(9x² − 1)` était peut-être voulu pour les élèves faibles. À trancher par l'enseignant ;
  sinon exclure `q` de coef1 pour cette forme.

### 8. coef1 : cas théoriques non rencontrés dans les tirages (test unitaire)
- `\(1x = 1 \cdot x\)` → `\(x = 1 \cdot x\)` et `\(1x + 0 = x\)` → `\(x + 0 = x\)` : le rappel « 1x = … » est cassé dès que la droite n'est pas « x » seul
  (la garde ne protège que `1x = x`). `\(1t\)`, `\(1j\)` (tonne, jour) → `t`, `j`. `\(3 - 1(2 + 4)\)` → `\(3 - (2 + 4)\)` (calcul de priorités).
- Proposition : garde élargie `(?!\s*=)` (ne jamais toucher un « 1x » suivi de « = ») et exclure les notions de priorités (prio) de coef1.

### 9. « ⋅ » (U+22C5) et n-uplets
- act_col34b.js (pscal3d, distances) : en Suisse, la leçon affiche maintenant `u ⋅ v = 1 · 2 + 2 · 1 + …` : deux points différents sur la même ligne
  (en France, frLocal donne `u ⋅ v = 1 × 2 + …`, cohérent). Vérifier que la police de l'app a le glyphe U+22C5 (sinon police de secours, hauteur
  différente). Proposition : en Suisse, garder « · » partout (n'écrire « ⋅ » que via frLocal).
- FR_TUPLE_DOT (curriculum.js:228) garde aussi le point dans `P(1 ; 2) · (3 ; 4)` (point nommé, pas un vecteur) et dans `f(2 ; 3) · (4 ; 5)` :
  cas théoriques, jamais produits par les générateurs. Rien dans les 332'645 textes FR.

---

## Vérifié sans rien trouver
- exactEq : 2'034 « ≈ » → « = » relus par catégorie ; hors n° 2 et n° 3, tous exacts (divisions qui tombent juste, √ de carrés parfaits, produits
  de décimaux, notation scientifique `= 7{,}6 \cdot 10^{2} = 760`). Aucun π caché (π et lettres bloquent), aucune unité mal lue en formule
  (`\text{…}` sépare), aucun « ≈ » touché dans `q`, `ask`, `parts.label` ou une réponse attendue. Un seul cas hors formule (n° 2).
- coef1 : 337 changements ; « 21x », « 0,1x », « 0{,}1x », indices `x_1`, `a_{1}x`, `f^{-1}(x)`, `x^{-1}(…)`, `\frac{1x}{2}`, « 1h30 », « 1 h », « 1er »,
  `1\,x`, `P(1;2)` : jamais touchés (test unitaire et tirages). Tous les « − 1(… » → « − (… » des tirages sont justes (eqfrac, sys2, polyop, factor2,
  eqrat, homog, compo, fracetage, derivprodquot, tangente, transf, limitinf, lnexp, tabsignes), aucune tautologie « A = A » créée.
- colonBreak : hors « c'est », aucun changement de majuscule ; les cas visés sont bons (« x est », « c est l'opposé », « x et π − x »,
  « f''(0) = 0 », « x² est une primitive », « i et −i », « x + 3 = x − (−3) »).
- Passe n-uplets : aucun texte de question changé (les générateurs de produit scalaire passent par `\vec` / `pmatrix`) ; frLocal :
  `(1 ; 2 ; 2) · (2 ; 0 ; −1)` → point gardé, `2 \cdot (3 ; 4)` et `(2 ; 3) \cdot 4` → « × », `t·(1 ; 2 ; 2)` inchangé, intervalles `]2 ; 5[` non touchés.
- Profils suisses CO 9–11 et Collège 12–15 : en dehors des 4 passes, textes strictement identiques (méthode par différence).
