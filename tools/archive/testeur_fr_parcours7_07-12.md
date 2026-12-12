# Testeur France, ronde 7 : parcours d'élève avec erreurs (3e, 1re, Tle), 07.12.2026

Base : master 8e872eb (worktree testeurs, lecture seule). Sonde Chromium headless, **tous les fichiers de `build.py`** chargés
(voir n° 18 : l'en-tête de `tests/france.html` n'en charge qu'une partie). Pour chaque notion « de l'année »
(`Engine.catalog(profil).filter(c => c.current)`), niveaux 1 à 3, graines 1 à 6, `Engine.make(état FR, …)` avec un vrai état
(`Engine.newState`) : pièges rejoués (`checkAnswer` + `diagnose` + `hideAns`), erreurs typiques simulées (+1, opposé, × 10, ÷ 10,
inverse → `diagPlus`), pas à pas contrôlé étape par étape, corrigés et textes balayés. 22 cas rejoués dans le vrai écran
(`renderQuestion` : saisie, clic « Vérifier » ; `runGuide` : saisie, clic `.gok` ; `typeset` → `frDom`). Textes ci-dessous
= texte vu à l'écran (« ⏎ » = retour à la ligne).

Non re-signalé : tout ce qui figure dans les rapports des rondes 1 à 6 et dans « Reste à faire (France) » d'ETAT.md
(÷ dans les corrigés de Tle, « 1x », défis en texte brut, plans nommés π, hors programme Tle déjà listé…).

## Graves

### 1. Les pièges sur un ensemble de solutions (`TSet`) ne s'affichent jamais
- **Classes / volume** : 3e et 1re. 44 pièges sur 292 pièges d'ensemble rejoués ne se déclenchent pas (`f2`, `fimg`, `inter`, `lectgraph`, `posrelc`, `trinfact`).
- **Vu (DOM)** : `fimg-2-3` (3e, niveau 2, graine 3) « Lis les solutions de f(x) = 4 ». Saisie « 1 ; 3 » (les antécédents de 0) → « Pas encore. Réessaie ! ⏎ Indice · Repère la hauteur demandée… ». Le message prévu, « Ça, ce sont les antécédents de 0 (f(x) = 0) ; on cherche f(x) = 4 », n'apparaît jamais.
- `f2-1-1` (1re) « Lis ses racines sur le graphique ». Avec des signes inversés, l'élève lit le message générique « Les nombres sont bons, mais pas les signes : x − a = 0 donne x = a. », sans rapport avec une lecture de graphique. Le piège prévu (« Lis les abscisses avec leur signe : à gauche de l'axe des ordonnées, elles sont négatives ») est muet.
- **Cause** : src/expr.js:400. Dans `diagnose`, la branche `set` ne lit que `tr.s`, `tr.none` et `tr.all`, alors que `TSet` (src/ch1c_alg.js:32, ch1c_fct.js:33, ch1c_f2b.js:35, fr_2nde.js:49, riche_1c.js:1214…) écrit `{ spec: { kind: "set", values }, m }`. La branche `pair/ineq/solset` (l. 396) lit bien `tr.spec`.
- **Correction** : au début de la boucle de la branche `set`, ajouter `if (tr.spec && checkAnswer(tr.spec, input).status === "correct") return tr.m;`. Ensuite, relire les messages qui deviennent visibles. Par exemple, `fimg-2-2` « Un carré a deux racines : 4 et −4. » donne la réponse, et la formule est fausse. Écrire « x² = 16 a deux solutions, opposées l'une de l'autre. »

### 2. Pas à pas : la dernière étape est redemandée quand la réponse est une expression
- **Classes / volume** : 1re et Tle. 76 questions sur 2 394 (`derivregles`, `expderiv`, `lnexp`, `intparties`, `eqdiff`, `tauxvar`).
- **Vu (DOM)** : `derivregles-2-1` (1re) : « Étape 2 sur 3 ⏎ f'(x) ? ⏎ ✓ Oui. 3. », puis « Étape 3 sur 3 ⏎ Et maintenant, le résultat de la question ? ». L'élève doit retaper la même chose. Même défaut sur `lnexp-1-2` (Tle) : « f'(x) ? ✓ Oui. 9/x », puis l'étape 3 redemande f'(x).
- **Cause** : l'étape finale ajoutée par src/app.js:3097 (correctif de la ronde 6) dépend de `guideFinale` (src/engine.js:449). Cette fonction compare les specs avec `JSON.stringify`. Or `finalize` ajoute `form: "reduced"` (engine.js:1304, `exprForm`, pas pour les étapes) et `lnKeys` au seul `q.spec`. Résultat : `{"kind":"expr","expr":"3","form":"reduced"}` ≠ `{"kind":"expr","expr":"3"}`.
- **Correction** : dans `guideFinale`, comparer `kind` et `expr`, avec `Expr.equivalent` pour une expression et les valeurs triées pour `set` et `pair`. Ignorer les clés d'affichage (`form`, `lnKeys`, `logKeys`, `final`, `pow`).

### 3. 1re, `eq2disc` niveau 1 : message illisible, qui donne la réponse dès le 1er essai
- **Vu (DOM)** : `eq2disc-1-6` (1re) « Sans la résoudre, combien de solutions l'équation −4x² + 12x − 9 = 0 a-t-elle ? ». Saisie « 0 » → « Pas encore. Réessaie ! ⏎ Calcule Δ = 0 : Δ = 0 ⏎ Une seule solution (Δ > 0 ⏎ 2, Δ = 0 ⏎ 1, Δ < 0 ⏎ 0). »
- Le tableau est coupé en quatre lignes, et « Calcule Δ = 0 : Δ = 0 » n'a pas de sens. Surtout, « Une seule solution » est la réponse attendue, donnée avant le 2e essai. C'est le cas chaque fois que la réponse vaut 0 ou 1, soit 2 tirages sur 3.
- **Causes** :
  - src/ch1c_eq.js:673 : le message est construit sur « … : … (Δ > 0 : 2, Δ = 0 : 1, Δ < 0 : 0) ».
  - `colonBreak` (src/generators.js:26) remplace chaque « : » entre deux formules par un retour à la ligne, même entre parenthèses.
  - `hideAns` (src/app.js:3082) ne traite pas les réponses de valeur absolue < 2, et pas du tout les réponses en mots.
- **Correction** : au 1er essai, « Calcule Δ = b² − 4ac, puis regarde son signe. ». Garder le message complet pour la correction, avec le tableau écrit « Δ > 0 → 2 ; Δ = 0 → 1 ; Δ < 0 → 0 ». Dans `hideAns`, traiter aussi les questions « combien » de réponse 0, 1 ou 2 (« une seule », « aucune », « deux solutions »).

### 4. 3e : « -2² = 4 » dans un piège des automatismes du brevet
- **Vu (DOM)** : `autodnb-3-1` (3e) « Sans calculatrice : soit f(x) = 3x² + 3x. Calcule l'image de −2 par f. ». Saisie « −18 » → « Pas encore. Réessaie ! ⏎ -2² = 4 ⏎ Le carré d'un négatif est positif. »
- −2² vaut −4. Le message écrit la notation fausse au moment précis où il corrige cette confusion, celle que le brevet teste.
- **Cause** : src/fr_3e.js:260, `NP(x).replace(/[()]/g, "")` retire les parenthèses.
- **Correction** : « (−2)² = 4 : le carré d'un nombre négatif est positif (attention, −2² = −4). », avec `M()` et un vrai signe moins.

## Moyens

### 5. Réponse donnée au 1er essai, là où `hideAns` ne regarde pas
`hideAns` ne reconnaît que la réponse écrite en décimal, d'une valeur absolue ≥ 2, et seulement pour une réponse `value`. Exemples vus dans l'écran :
- `eq1-2-4` (3e), réponse 7/3. Saisie « 3/7 » → « Tu as inversé : 3x = 7 donne x = 7/3. » (src/ch1c_eq.js:61).
- `puiss-2-6` (3e) « Calcule 2⁻³ ». Saisie « −8 » → « … il donne l'inverse, 1/8. » (src/ch11_no.js:384).
- `suitelim-1-3` (Tle). Saisie « 0,625 » → « Numérateur sur dénominateur : 8/5. » (src/fr_lycee.js:623).
- `suitedef-3-5` (1re). Saisie « 1,597 » → « On demande la limite exacte : 1,6. »
- `asymptotes-3-1` (Tle, ensemble). Saisie « −6 ; 6 » → « k² = 4 × 36 ⏎ k = ±12. » (src/ch3c_ana.js:854).
- `inter-1-4` (1re, couple). Saisie « 4 ; 4 » → « L'ordonnée est f(4) = 16. » (src/ch1c_f2b.js:130).
- `factor-1-1` (1re, expression) → « x² est aussi commun aux deux termes : 20x³ = 4x² × 5x. » (src/ch11_litt.js:470).

**Cause** : src/app.js:3081–3089 (`Math.abs(spec.value) < 2`, pas de `\frac` ni de `a/b`, aucun traitement de `set`, `pair` ou `expr`).

**Correction** :
- reconnaître `\frac{n}{d}` et `n/d` égaux à la réponse ;
- retirer le seuil 2 pour les non-entiers ;
- pour `set` et `pair`, chercher chaque valeur attendue ;
- pour `expr`, couper avant le « : » qui suit le facteur commun ;
- sinon, marquer ces pièges `fin: true`.

### 6. `hideAns` cache aussi des messages qui ne donnent pas la réponse (comparaison sans le signe)
- **Vu (DOM)** : `lnfr-3-5` (Tle) « Résous ln(x − 1) + ln(x + 1) = ln 3 », réponse 2. Saisie « −2 » → « Ce n'est pas la valeur attendue : refais le calcul étape par étape. ». Le message utile, « −2 n'est pas dans le domaine (x − 1 > 0) », est perdu.
- Autres cas : `fimg-1-6` (3e, réponse −4, message « (−2)² = 4 : avec les parenthèses, le carré est positif »), `compo-1-5` (« C'est f(2) »), `suitelim-1-1`, `colin-3-4`. Cela fait 10 messages sur 44 remplacés par le message générique.
- **Cause** : src/app.js:3083, `String(Math.abs(v))` figure dans la liste des écritures cherchées.
- **Correction** : chercher la valeur avec son signe (« −2 » ou « -2 » pour −2, « 2 » non précédé d'un signe moins pour 2).

### 7. Pas à pas : une valeur approchée juste, dans une étape « exacte », est déclarée fausse sans explication
- **Vu (DOM)** : `etudelnexp-2-1` (Tle) « En quelle abscisse f(x) = ln(3x)/x atteint-elle son maximum (valeur exacte) ? ». À l'étape 2, « Où f' s'annule-t-elle ? », l'élève saisit « 0,906 » (≈ e/3, juste). Il lit « Pas tout à fait. ln(3x) = 1 ⟺ x = e/3. », puis « Voici la solution complète (1 étape juste sur 2) ».
- La même saisie dans la question principale donne « Presque ! Très proche : donne la valeur exacte ». Même défaut sur `etudelnexp-1-2` (« x ? » → e^{5/2}), `eqdiff` (« k ? »), `eq2disc-3` (√Δ simplifiée) et `cos4e-1` (« cos SRT ? »). Environ 25 étapes sur 4 836.
- **Cause** : src/app.js:3121–3127. `go()` ne traite que `invalid` et `r.calc`. Le statut `form` est compté comme faux, et `r.message` n'est pas affiché.
- **Correction** : traiter `form` comme `invalid` (afficher `r.message` et laisser répondre de nouveau). Ajouter aussi « (valeur exacte) » à la consigne de ces étapes.

### 8. 3e : équation du second degré hors programme (factoriser un trinôme quelconque)
- **Vu** : `eq2-3-3` (3e, niveau 3, graine 3) « Résous (x + 3)(x + 5) = 35 ». Étapes : « Développe et ramène à 0 : x² + 8x + c = 0 », puis « Factorise et résous : », corrigé « (x − 2)(x + 10) = 0 ».
- Factoriser x² + 8x − 20 relève de la 1re (somme et produit des racines, discriminant). Ce n'est ni une identité remarquable ni un facteur commun. Même chose pour `eq2-3-4` et `eq2-3-5` : 3 graines sur 6 au niveau 3.
- **Cause** : src/fr_act.js:2337, groupe `["pas-zero"]` du niveau 3 de 3e, qui tire la forme src/ch1c_eq.js:460.
- **Correction** : retirer `pas-zero` en 3e, ou choisir la constante pour que le trinôme soit une identité (ex. (x + 3)(x + 5) = −1 → (x + 4)² = 0) ou une différence de deux carrés.

### 9. Signes doubles dans les messages de piège (1re, Tle)
- **Volume** : 14 messages, 8 notions.
- **Exemples** :
  - « Le dénominateur se factorise en (x − −4)(x − 1). » (`limites-2-1`, src/ch3c_ana.js:720) ;
  - « Le terme −−12 passe de l'autre côté » (`continuite-3-3`, src/ch3c_ana.js:915) ;
  - « On ajoute les exposants : 2x + -3x. » (`expfn-2-1`, src/fr_lycee.js:393) ;
  - « (−-1) × (−3) = -3. » (`f2formes-3-1`) ;
  - « f(0) = 1 + -3. » (`expderiv-1-2`) ;
  - « Avec y(0) = C + -3 = -1 » (`eqdiff-2-2`) ;
  - « Résous ℓ = 0,9 ℓ + -0,7. » (`suitelim-2-3`) ;
  - « u' × v = (x − -1)^2 » (`derivcomp-3-4`).
- **Cause** : un nombre signé est concaténé après « − » ou « + » dans du texte simple. `tidy` (engine.js, `build`) ne traite que le trait d'union ASCII collé.
- **Correction** : dans ces messages, écrire `xm(a)` ou `par(a)`. Ou ajouter une règle globale sur les textes des pièges : « − −a » → « + a », « + -a » → « − a », « (−-a) » → « (a) ».

### 10. « pente » au lieu de « coefficient directeur », en 3e et au lycée hors droites
- **Volume** : 72 questions sur 2 394 (3e 12, 1re 50, Tle 10). Le correctif de la ronde 6 (n° 9) ne couvre que `affine`, `droites` et `affzero` à partir de la 2nde.
- **3e** : `tabval-3-4` « Lis sa pente et son ordonnée à l'origine » (src/ch11_fct.js:210) ; piège `affine-1-4` « La pente est (différence des images) ÷ (différence des x) » (src/act_sys1c.js:25, src/ch1c_sys.js:101).
- **1re** :
  - indice de `nbderive` « f'(a) est la pente de la tangente en a » (src/ch3c_ana.js:556) ;
  - indice de `tauxvar` « C'est la pente de la sécante » (src/ch3c_ana.js:551) ;
  - énoncé `derivregles-2-2` « … la tangente à la courbe … a-t-elle une pente égale à 3 ? » ;
  - piège « Pente = variation verticale ÷ variation horizontale ».
- **Tle** : « Dans l'ordre : a (la pente), puis b. » (`continuite-3-1`), « C'est la pente m. » (`derivseconde`), « C'est la pente. » (`lnexp-3`).
- **Correction** : règle FR dès la 3e : « pente de la tangente / de la sécante / de la droite » → « coefficient directeur de … », « (la pente) » → « (le coefficient directeur) ». Garder la pente d'une route (`pyth`, `trigo`).

### 11. Indices et pièges du lycée en texte brut (« ^ » et « _ » visibles)
- **Volume** : 297 questions de 1re–Tle (127 + 170) dont l'indice ou un piège contient « ^ » ou « _ » hors formule. Le texte passe par `escT` (src/app.js:252), sans rendu TeX.
- **Exemples à l'écran** :
  - « P_A(B) = P(A ∩ B) ÷ P(A) » (indice de `condbayes` et `probtot`) ;
  - « Sommet : x_S = −b/(2a), y_S = f(x_S) » (indice de `f2`) ;
  - « (e^x)' = e^x et (e^(ax + b))' = a e^(ax + b) » (indice de `expderiv`) ;
  - « C'est v_4 : u_4 = v_4 + -5. » (`suitelim-3-6`) ;
  - « on calcule u_{n+1} = 5 u_n + (-4) » (`recurrence-1-2`) ;
  - « h(ln k) = … ⏎ E^(ln k) vaut k » (`posrelc-2-1` : le « e » mis en majuscule par `colonBreak`).
- C'est distinct des défis de niveau 4 déjà signalés : ici, ce sont les retours d'erreur des niveaux 1 à 3.
- **Correction** : écrire ces indices et ces messages en `\( … \)`. À défaut, convertir à l'affichage `x_S` → x<sub>S</sub> et `e^(…)` → e<sup>…</sup>.

### 12. 3e : indices qui ne correspondent pas à la forme tirée
- `diagr` : l'indice « Moyenne = somme des valeurs (chacune comptée autant de fois que son effectif) divisée par l'effectif total » (src/gen2.js:957) accompagne « Dans un diagramme circulaire, quel angle a le secteur ? » et les histogrammes à classes.
- `solides` : l'indice « Prisme droit dont la base a n côtés : n + 2 faces… » (src/gen3.js:263) accompagne « On coupe une boule par un plan quelconque. Quelle est la nature de la section ? ».
- `premiers` : l'indice « Un nombre premier n'a que deux diviseurs… » accompagne « Deux ampoules clignotent toutes les 10 et 12 secondes… » (multiple commun).
- **Correction** : un indice par contexte (`HINT_VAR`, comme pour le n° 8 de la ronde 6). À défaut, « Relis l'énoncé et fais un calcul à la fois. ».

### 13. Lycée : « zéros » au lieu de « racines »
- **Énoncé et corrigé** de `trinfact-3-3` (1re) : « Combien de zéros a le trinôme x² − 4x + 7 ? » ; corrigé « Négatif, aucun zéro » (src/ch1c_alg.js:154).
- **Indices** :
  - `trinfact` : « Zéros x₁ et x₂ (somme-produit ou discriminant) » (src/ch1c_alg.js:304) ;
  - `ineq2` : « … ≤, ≥ : zéros compris » (src/ch1c_f2b.js:330 : `FR_ZERO` traduit le premier « zéros », pas le second) ;
  - `etudefct` : « … zéros, limites et asymptotes » ;
  - `etudelnexp` : « zéro de f' ».
- **Correction** : règles `FR_ZERO` pour « Combien de zéros », « aucun zéro », « Zéros x₁ », « zéros compris », « zéro de f' » → « racine(s) ».

## Mineurs

### 14. Pièges en double : le message le plus juste ne s'affiche jamais
- **Volume** : 32 pièges masqués par un autre de même valeur.
- **Exemples** :
  - `valnum-2-4` (3e) « Calcule (a − b)² pour a = 6 et b = −6 ». Saisie « 0 » (l'erreur de signe 6 − 6) → « (a − b)² n'est pas a² − b² ». Le message exact, « Moins un nombre négatif, c'est plus : 6 − (−6) = 12 », est masqué.
  - `cos4e-1-1` (3e). L'autre angle aigu (35) → « C'est l'arcsinus : avec l'adjacent et l'hypoténuse, on utilise arccos. » au lieu de « C'est l'autre angle aigu ».
  - `modaff-2` (« La bougie mesurait plus au départ ») et `trigfr-3-3` (Tle). Pour une seule solution π/4, l'élève lit « (cos x)' = −sin x ⏎ On résout sin x ≈ 0,7071 » au lieu de « deux solutions, x et π − x ».
- **Correction** : quand deux pièges ont la même valeur, garder le plus précis en premier (ou fusionner les messages).

### 15. 3e : « arccos », « arcsinus » dans la trigonométrie du collège
- Indice de `cos4e` « angle : touche arccos (cos⁻¹) ». Corrigé de `cos4e-1-1` « K = arccos(4/7) ≈ 55° ». Piège « C'est l'arcsinus ».
- Au collège, on écrit « cos⁻¹ » ou « la touche Arccos de la calculatrice » ; la fonction arccos n'est pas au programme.
- **Correction** : en 3e FR, « K = cos⁻¹(4/7) ≈ 55° » et « C'est le sinus qu'on a utilisé ». Garder `trigo` (`tan⁻¹`), déjà conforme.

### 16. Point décimal et milliers
- Piège de `optimderiv-2-1` (1re) : « x = 7.5 n'est pas l'optimum. ». Nombre non formaté dans les pièges de `optimderiv` (src/ch3c_ana.js:497–521).
- Corrigé de `simil-1-1` (3e) : « 2,5 × 50000 = 125000 cm ». Étape de `binomiale-2-2` (Tle) : « 15120 ».
- **Correction** : `N()` / `T()` dans ces chaînes (« 7,5 », « 50 000 », « 15 120 »).

### 17. Coquilles dans les étapes et les pièges
- `factor-1-4` (1re), étape : « Deux nombres de produit 7 et de somme −8 Donne le plus petit. » (point manquant).
- `rac-3-3` (3e) : « la même aire que un rectangle » (n° 16 de la ronde 6, toujours présent).
- `continuite-3-1` (Tle) : « b = −2 − a × (2) », « Pente = (valeur en 2 − valeur en 1) ÷ (2 − (1)) » (parenthèses parasites et « pente », voir n° 10).
- `tvi-1-1` (Tle) : « (3)³ = 27 dépasse déjà 10 ».

### 18. Outil de test : `tests/france.html` et `tests/ref_fr.html` ne testent pas les questions servies en 3e et au lycée
- Leur en-tête ne charge pas `trx.js`, `fr_trous.js`, `ref_*.js`, `defis_sec2.js` (entre autres). Les morceaux fr6 à fr12 de `fr_act.js` sortent alors dès leur garde `typeof TRX === "undefined"` : `PRETFR3`, `PRETFR10`, `PRETFR11` et `PRETFR12` sont indéfinis dans la page.
- **Conséquence** : les contrôles « question FR » de `france.html` portent sur des formes que l'élève ne voit pas. Exemple : dans la page, `rac` de 3e sert la racine cubique (« Calcule ∛216 », 17 tirages sur 60) ; dans l'app (morceau fr3 chargé), jamais.
- Sur les pages de `tests/` qui chargent `fr_act.js`, seule `separation.html` charge aussi `trx.js`.
- **Correction** : générer l'en-tête de ces pages depuis la liste `JS` de `build.py`, ou leur ajouter `trx.js` et les fichiers manquants.

## Vérifié sans problème

- **Volumes** : 3e 57 notions, 1 026 questions ; 1re 42 notions, 756 questions ; Tle 34 notions, 612 questions (niveaux 1 à 3, graines 1 à 6). Aucune exception, aucune question vide. Notions retirées de la 3e (`cercthales`, `milieux`, `ineq1`, `vecgeo`) bien absentes du catalogue.
- **Pièges** : 4 623 rejoués, 4 544 déclenchent leur message. Les 79 restants : pièges d'ensemble (n° 1), pièges en double (n° 14), ratio (saisie décimale refusée, voulu) et faux positifs de la sonde (`sci`, « 1.5e-8 » lu avec e = 2,718). Aucun piège dont la valeur est la bonne réponse.
- **`hideAns`** : 63 messages coupés à bon escient (« Calcule Δ = 89. », « Vérifie en multipliant… »), hors n° 5 et 6.
- **Erreurs typiques** : 8 633 réponses simulées, 6 808 messages. Les messages de virgule, de signe, d'inverse et de « nombre de départ » sont pertinents.
- **Pas à pas** : 2 188 guides, 4 836 étapes. Aucune valeur NaN ou indéfinie, aucune étape vide. L'étape finale « le résultat » est ajoutée à bon escient dans 160 cas (dernière étape ≠ réponse), hors n° 2. Rejoués dans l'écran : l'étape « Réponse de l'étape » s'écrit en fraction (1/6, plus 0,1666…), et « Bravo, tu as reconstruit la solution » n'apparaît qu'après la dernière étape.
- **Corrigés** : la réponse figure dans le corrigé, aux écritures près (notation scientifique, e^{5/2}, fractions). Aucun corrigé sans la réponse.
- **Notations France** (énoncés, corrigés, pièges, indices, étapes) :
  - aucun CHF, franc, PGDC/PPMC, septante, nonante, « mise en évidence », « 11e », « CO », Genève, « préimage » ;
  - aucune apostrophe des milliers ;
  - « antécédent » en 3e, « racines » au lycée hors n° 13 ;
  - « × » partout ; « · » seulement pour le produit scalaire (u · v), sauf `thalesrec` « AD · AC − AE · AB » en 3e et l'indice d'`intparties` « [u·v] » (à passer en ×) ;
  - à l'écran (`frDom`), aucun « · » ni point décimal dans les 22 cas rejoués.
- **Niveau** : 1re conforme (limites de suites conjecturées, nombre dérivé par la définition, produit scalaire, probabilités conditionnelles). Tle : rien de nouveau hors des points déjà « à décider » (formes paramétriques, distance point-plan, a³ − b³, asymptote oblique).
