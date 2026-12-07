# Testeur France, tour 5 — leçons, écrans de leçon, histoires et trésors (07.12)

Worktree `testeurs`, HEAD 4fe3f3f (branche histoires-365). Profils FR 6e → Tle (grade 6 à 12). Méthode : sondes
`tests/_t5f_*.html` (supprimées). Elles chargent les 113 scripts de `tests/visu_fr.html`, appellent `screenLesson` (Devine →
bonne réponse → Visualise → Passer → Retiens) pour les 190 notions nouvelles de chaque classe française (153 leçons actives),
`screenHistory` (338 récits servis en France, avec « Voir la réponse », « Pour aller plus loin » et « Défi expert ») et
`screenCurious` (348 trésors sans `sys` ou `sys: "FR"`, 2 graines chacun). Les textes sont lus après `frDom` et après
l'observateur de mutations. Chaque point a été vu deux fois : dans le DOM rendu, puis dans la source ou sur une capture à
360 px avec le vrai MathJax (`docs/vendor/mathjax/tex-svg.js`). Les points déjà signalés (rapports 06–07.12, ETAT.md) ne sont
pas repris.

## Graves

### 1. Histoires : du code TeX brut à l'écran, en dehors des formules (France et Suisse)
- Où : « Chercheurs d'or », dans « À toi », dans la correction, dans « Pour aller plus loin » et dans « Défi expert ». Le
  texte est écrit avec `{,}`, `\,` ou `\text{'}` hors de `\( … \)`. MathJax ne le traite pas, et `frLocal` non plus.
- Vu sur une capture à 360 px :
  - hist 40 « John Snow et la pompe de Broad Street », « Pour aller plus loin » : « Southwark & Vauxhall (eau puisée en aval,
    polluée) : 1\,263 décès pour 40\,046 maisons. Lambeth … : 98 décès pour 26\,107 maisons. » et « Décès pour 10\,000
    maisons ». Le « Défi expert » a le même défaut.
  - hist 293 « 1795 : le franc devient décimal » (FR, 6e) : « 3 amis partagent une addition de 13{,}8 € en parts égales ».
    Il manque aussi le zéro des centimes : « 13,8 € », puis « Réponse : 4,6 » au lieu de 4,60 €.
- Autres cas trouvés dans la source (40 tirages par récit) : hist 6 « 6\,371 km », hist 8 « 1\,000 », hist 26 « 6\,371 km »,
  hist 27 « 532{,}5 m », hist 39 « 1\,600 ans », « 4\,800 ans », « 5\,730 ans », hist 93 « 1{,}6 millions », hist 97
  « 1363{,}5 milliards » et « 1\text{'}000 par seconde », hist 226 « 5\text{'}000 », hist 237 « 1\text{'}544 g », hist 239
  « 2\text{'}920 jours », hist 250 « 116{,}7 heures », hist 263 « soit 51{,}84 ha », hist 278 « 4{,}5 km », hist 292
  « 33{,}6 francs » (CH), hist 298 « 52{,}5 L », hist 315 « a = 1{,}806 » et « 0{,}5 moles », hist 319 « 7{,}5 cm »,
  hist 323 « 37{,}5 m », hist 325 « 4{,}5 h », hist 328 « facteur 2{,}21 », hist 331 « 962{,}5° », hist 340
  « 7\text{'}305 jours », hist 341 « 0{,}25 ampère », hist 345 « 9{,}5 h », hist 350 « 0{,}5 km », hist 351
  « 2\text{'}080 », hist 354 « 5{,}7 ; 5{,}1 ; 4{,}3 ; 4{,}9 », hist 355 « 51{,}2 % », hist 357 « 0{,}5 m/s », hist 364
  « 1{,}5 s ». Cela fait 34 récits, surtout des lots récents (n° 226 à 364).
- Correction proposée : pour un nombre en texte, une fonction « texte » (virgule et espace fine en Unicode) plutôt que
  `dec()` ou `tm()`, ou bien mettre le nombre dans `\( \)`. Ajouter un contrôle à `tests/france.html` (et à la suite
  histoires) : aucun `{,}`, `\,`, `\text` ou `\[a-z]` hors de `\( … \)` dans txt, ex.q, ex.sol, plus et expert, sur
  40 tirages.

### 2. Leçon « Produit scalaire dans l'espace » (Tle) : le produit scalaire est écrit « × », comme le produit vectoriel
- Écran : leçon active `pscal3d`, Devine, Manipule et Retiens (capture à 360 px).
- « Que vaut le produit scalaire (1 ; 2 ; 2) × (2 ; 0 ; −1) ? » ; la figure de Manipule affiche « u × v = 1 × 2 + 2 × 1 + 2 × 2
  = 8 » ; exemple de Retiens : « \((1 ;2 ;2) \times (2 ;1 ;−2) = 2 + 2 − 4 = 0\) ».
- Pourquoi : en Tle, « u × v » se lit comme le produit vectoriel, et le distracteur « (2 ; 0 ; −2) » rend la confusion plus
  probable. La règle de `frTimes` ne garde « · » que si `\vec` est présent, et `frDom` change « · » en « × » dans
  `.lesson-card`. Les coordonnées seules ne sont donc pas protégées. La leçon de 1re `pscal` garde bien « · » parce
  qu'elle a des `\vec`. La 3e ronde lycée (n° 5) visait les questions ; ici, c'est la leçon.
- Correction : écrire `\(\vec{u} \cdot \vec{v}\)` avec les coordonnées dans la leçon `pscal3d` (et la figure). Sinon, en
  France, ne pas convertir « · » entre deux parenthèses de coordonnées.

### 3. Trésor « Une tour de briques » (`tourbriques`) : Cervin servi en France, et « de le sommet »
- Graine 17, profil FR (capture) : « On empile des briques jusqu'à la hauteur de le sommet du Cervin (4 478 m). » La
  source (`src/curieux.js:2092`) produit aussi « de le sommet de l'Everest » : 2 tirages sur 4 sont fautifs, en Suisse aussi.
- Correction : libellés « du sommet du Cervin », « du sommet de l'Everest » (et « de la tour Eiffel »), avec « jusqu'à la
  hauteur » sans « de ». En France, remplacer le Cervin par le mont Blanc (4 806 m). Même app : la tour Eiffel mesure ici
  324 m, mais « environ 330 m » dans le trésor `eiffel`. Harmoniser à 330 m, sa hauteur depuis 2022.

### 4. Majuscule ajoutée par `colonBreak` à une variable : « F''(0) », « X² », « X + 3 », « I et −i »
- Écran : retour de « Devine » (« Exact ! … »), DOM FR. La source est en minuscules.
  - Tle `derivseconde` : « f'(x) = 3x², f''(x) = 6x⏎**F''(0) = 0**, et f'' passe de − à + en 0 ». En Tle, F désigne une
    primitive.
  - Tle `primitives` : « (x²)' = 2x⏎**X² est une primitive de 2x** ».
  - 1re `cercle` : « (x − a)² + (y − b)² = r²⏎**X + 3 = x − (−3)**, donc a = −3 ».
  - Hors France (même cause) : `cplxeq` « **I et −i sont solutions** », `eqlog` « **X − 1 = 8**, donc x = 9 ».
- Cause : la garde `VAR` (src/generators.js:60) ne reconnaît ni les primes (`f''(0)`), ni une variable suivie d'un mot
  (`x² est`), ni une variable suivie de « + ».
- Correction : pas de majuscule quand la ligne commence par une lettre seule suivie d'un `'`, d'un exposant, d'un espace et
  d'un opérateur, ou d'un mot. Sinon, réécrire ces 5 `why` sans « : » avant la formule.

## Moyens

### 5. Leçons au-dessus du programme de la classe, en contradiction avec les règles HORS_FR de l'app
- 6e `decdiv` « Diviser des décimaux » : Devine « 6 ÷ 0,5 = ? », Retiens « \(12 : 0{,}4 = 120 : 4\) », « \(8{,}64 : 2{,}4 =
  86{,}4 : 24 = 3{,}6\) », piège « 6 : 0,5 = 12 ». Or `HORS_FR` (src/fr_act.js) note : « division par un décimal : 5e ».
- 5e `eq1` « Équations du 1er degré » : Visualise « 3x + 2 = x + 8 », Retiens « \(3x + 2 = x + 8\) », « \(4x + 1 = 2x + 7\) ».
  Or `HORS_FR` écarte « ax + b = cx + d » jusqu'en 4e (eq1, reduire, probeq).
- 5e `structexpr` : « L'opposé d'une expression … \(-(a + b - c) = -a - b + c\) ». Or `HORS_FR` parenth : « opposé d'une somme
  littérale : 4e ».
- 6e `fracadd` : Devine « 1/3 + 1/4 », Retiens « plus petit multiple commun », « \(\frac{5}{6} - \frac{3}{8} =
  \frac{20}{24} - \frac{9}{24}\) ». Dénominateurs quelconques : 4e. En 5e : un dénominateur multiple de l'autre. (À
  vérifier sur le BO 2025 de 6e, mais 1/3 + 1/4 n'est pas un attendu de 6e.)
- 6e `pct` : Retiens « Une hausse de p % multiplie par 1 + p/100 », « on divise par le coefficient », « +20 % puis −20 % : × 1,2
  × 0,8 = × 0,96 ». Le coefficient multiplicateur et les évolutions successives sont de 3e (`HORS_FR` fracconv
  « évolutions successives : 3e »).
- 3e `proba2` : « \(P(A \cup B) = P(A) + P(B) - P(A \cap B)\) » : notation ensembliste et formule de 2nde (incertain pour le
  nouveau programme de cycle 4).
- Correction : une entrée `LESSON_FR_G` par classe, comme celles du 04.12 (angles, affine, pyth). Elle reprendrait les
  exemples à la portée de la classe (division par un entier en 6e, ax + b = c en 5e, même dénominateur ou multiple en 6e–5e,
  « 10 % de… » sans coefficient en 6e).

### 6. Histoires servies en France : la Suisse comme repère, et la monnaie
- hist 30 « Le mètre, mesuré sur la Terre » (FR dès la 6e) : « Pour aller plus loin », étape 3 : « Genève est à 46,2° de
  latitude nord. Distance jusqu'au pôle Nord… » ; Défi expert : « À Genève (latitude 46,2°)… ». En France, prendre Paris
  (48,9°) ou Dunkerque (51,0°), ville du récit.
- hist 13 « Leonhard Euler » (Tle FR), Défi expert : « On place **1 franc** à 100 % d'intérêt … on obtient \((1 + 1/n)^n\)
  **euros** après un an » : `frLocal` traduit « francs » mais pas « 1 franc ». Écrire « 1 € » en France, ou « une
  pièce » partout.
- hist 200 « Le signe × a été inventé en 1631 » (FR 5e) : « il proposa le point, qu'on utilise encore en Suisse ». Pour un
  élève français, c'est inutile, et faux par omission : la France l'utilise aussi (produit scalaire). Proposition : « qu'on
  utilise encore dans de nombreux pays ».

### 7. Point médian « · » encore utilisé comme produit dans des leçons françaises (nouvelles occurrences)
- `frDom` ne convertit que « · » entouré d'espaces. Restent :
  - 5e `prio`, figure Manipule : « 2+3·4−1=13 ».
  - 4e `monomes`, figure : « xx·xx ».
  - 1re `derivref`, retour de Devine : « (xⁿ)' = n·xⁿ⁻¹ ».
  - 1re `derivprodquot`, Devine : « la dérivée de x × x est (x)' · (x)' = 1 × 1 = 1 ».
  - Tle `intparties` : Devine « Pour ∫ x·eˣ dx… », choix « il reste ∫ 1·eˣ dx », figure « f(x) = x·eˣ ».
  - Tle `etudelnexp`, Manipule : « f(x) = (x − 2)·eˣ », « f'(x) = 1·eˣ + (x − 2)·eˣ = (x − 1)·eˣ ».
  - Tle `eqdiff`, figure au départ : « y = 3·e^(1x) : y(2) = 3·e^(2) ≈ 22,17 ». Ici, le coefficient 1, l'accent circonflexe
    et le « · » s'ajoutent.
- Correction : en France, convertir aussi « · » collé (`(\S)·(\S)`) dans `.lesson-card` et `.act-inline`, sauf entre deux
  vecteurs. Écrire « x eˣ », « (x − 2)eˣ » et « 3e^{kx} » en exposant dans les figures de Tle.

### 8. Lycée : « zéros » au lieu de « racines » dans des titres et des leçons
- 1re `trinfact`, titre de la leçon : « **Factoriser avec les zéros** », et le retour de Devine « Zéros 2 et 3 ». La règle
  FR_ZERO épargne volontairement « avec les zéros » (« complète avec des zéros »).
- 1re `ineq2` : « Mêmes zéros, positif à l'extérieur ». 1re `f2formes` : « Factorisée : \(a(x - x_1)(x - x_2)\) (zéros) ».
  2nde `tabsignes` : « zéros rangés dans l'ordre », « Zéros \(-3\) et \(1\) ». Tle `etudelnexp` : « il ne donne aucun zéro
  de \(f'\) ».
- Correction : titre FR « Factoriser avec les racines ». Ajouter dans FR_ZERO « Mêmes zéros », « (zéros) », « Zéros \( » et
  « aucun zéro de ». Au passage, les titres « La formule du 2e degré », « Inéquations du 2e degré » (1re) s'écriraient
  plutôt « du second degré » en France.

## Moins graves

### 9. Leçon « Probabilités » (5e, `proba`, act_manip2.js:677) : « P(rouge) = 3/3 = 1/1 », « P(bleue) = 0/3 = 0/1 »
- Urne au départ (3 rouges, 0 bleue). La fonction `fr(n, d)` simplifie toujours la fraction : avec un dénominateur 1, on
  obtient « 1/1 » et « 0/1 ».
- Correction : si `d / g === 1`, afficher l'entier (« = 1 », « = 0 »).

### 10. Leçon « Médiatrice » (6e, `mediatrice`), figure : « MA ≈ 4 · MB ≈ 7,21 »
- En France, le « · » sert de séparateur, mais un élève de 6e peut lire « 4 · MB » comme un produit. De plus, MA vaut
  exactement 4 dans ce cas (≈ inutile).
- Correction : séparateur « ; » ou retour à la ligne ; « = » quand la valeur est exacte.

### 11. Leçon « Loi binomiale » (Tle) : « c'est le coefficient binomial (3 ; 2) »
- Retour de Devine. En France, on écrit \(\binom{3}{2}\) (« 2 parmi 3 »), et Retiens utilise bien `\binom{n}{k}`.
- Correction : `\(\binom{3}{2}\)` dans le `why`.

### 12. Récit 228 « Einstein, 12 ans, démontre Pythagore » : âge discutable (incertain)
- Dans ses « Notes autobiographiques », Einstein dit que l'oncle lui a parlé du théorème avant qu'il ait eu le livret de
  géométrie (à 12 ans). La démonstration par les triangles semblables vient donc probablement avant 12 ans. Le texte du
  récit est nuancé, mais pas le titre.
- Proposition : « Einstein, enfant, démontre Pythagore ».

## Vérifié sans défaut (une ligne par point)
- Leçons FR 6e → Tle : plus de CHF, de milliers à l'apostrophe ni d'« amplifier » une fois la localisation faite, y compris
  dans les figures redessinées (observateur de mutations). Aucun NaN ni undefined.
- « Devine » : dans les 153 leçons actives, ni le titre ni la figure ne donnent la réponse avant la prédiction. La
  visualisation n'est montée qu'après.
- Récits à légende présentés comme tels : Gauss (« Selon une anecdote »), Archimède et la couronne (« Selon une légende
  racontée par Vitruve »), échiquier, Newton (« souvenir de vieillesse »). Faits datés vérifiés : Recorde 1557,
  Pascal–Fermat 1654, Fermat 1637 et 1640 (lettre à Mersenne du 25.12.1640), Euler 641 (1732), Garfield 1876, Cicéron
  questeur en 75 av. J.-C., Galois (30–31 mai 1832), Snow (chiffres de la table IX : 1 263 / 40 046 et 98 / 26 107),
  Mayor–Queloz 1995, Piccard 15 781 m, Bezzel 1848 et Nauck 1850 (92 solutions), crible jusqu'à 70 (19 premiers),
  Archimède 3 + 10/71 < π < 3 + 1/7.
- Les captures à 360 px (leçon pscal3d, récits 40 et 293, trésor tourbriques) ne montrent ni débordement ni texte coupé.
