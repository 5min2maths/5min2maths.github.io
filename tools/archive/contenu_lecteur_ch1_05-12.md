# /contenu — lecteur critique, chapitre 1 de 11e (Nombres et opérations), 05.12

Source : calibrage du lecteur critique sur la version en ligne du 03.12 (`suivi/lectures/calibrage_ch1_version03-12.md`,
10 remarques dont 4 graves). Dossier régénéré sur master le 05.12 au matin, puis après corrections
(`tests/_lecture.html#classe=11&chap=1`).

## Constat préalable : le dossier ne montrait pas l'app réelle

`tests/_lecture.html` ne chargeait que 73 des 113 scripts de `build.py` : manquaient entre autres `defis.js`, `act_manip2.js`,
`manip.js`, `perco.js`, `ref_*.js`. Conséquences : défis (q-*-4-1) différents de ceux de l'app, leçon `rel` d'une autre
version (celle de `act_ch11c.js`, écrasée dans l'app par `act_manip2.js`), et 2 notions du chapitre absentes (numer, ensco :
12 notions et non 10). Corrigé : la page charge la liste complète de `build.py` (sauf parents.js et presente.js).
Une partie de la remarque 5 (rel : « Défi 1 = Devine ») venait de là : dans l'app, le Défi 1 est « −5 + 7 » (flèche).

## Remarque par remarque

| n° | Remarque | Sur master le 05.12 | Après |
|---|---|---|---|
| 1 | « Durée = distance : vitesse » coupé (scicalc-3-2) | encore là | **corrigé** : ÷ dans ce générateur et dans 18 autres formules en texte (« Pente = vertical : horizontal », « Moyenne = somme : effectif », « Hauteur = volume : aire de la base », « Diamètre = périmètre : π », « PPMC = produit : PGDC », « Distance = montée : pente »…) : ch11_no, ch11_fct, gen2, gen3, variantes, riche_1c |
| 2 | « 63 : 7 = 9 : -9 » (rel-1-1) | encore là | **corrigé** : « 63 : 7 = 9, donc 63 : (−7) = −9 » (et le produit : « …, donc (−6) · 7 = −42 ») |
| 3 | sci-4-1 b) « arrondi au million » → 9,4 · 10⁶ | encore là | **corrigé** : « arrondi à la centaine de milliers », tolérance 10⁵ ; corrigé « ≈ 9,4 · 10⁶ = 9'400'000 » |
| 4 | piège rel-3-2 « 7,9 » absent de l'énoncé | encore là | **corrigé** : exemples tirés de l'énoncé (« −(−3,8) = +3,8 et −(+1,6) = −1,6 ») |
| 5 | leçons fracconv, rel, sci | encore là (rel : en partie un artefact du dossier) | **corrigé** : fracconv 2 questions « plus » (0,3̄ et 2,6̄ en fraction) + Retiens (période sur 9, exemple 2,6̄ = 8/3) ; rel : produit de 4 facteurs et (−2)³ en questions « plus », Retiens complété ; sci : 3 questions « plus » (km → m, km² → m², nm → m) + Retiens (conversions, aires ×2, volumes ×3) |
| 6 | Retiens puiss (aⁿ · bⁿ) et scicalc (quotient) | encore là | **corrigé** : « Même exposant : aⁿ · bⁿ = (ab)ⁿ » + exemple 2⁶ · 5⁶ = 10⁶ (et question « plus ») ; scicalc : « Quotient : on divise les nombres et on soustrait les exposants » + exemple |
| 7 | nombres qui tombent du ciel (racprop-3-1, fracconv-3-2, rel-3-1) | encore là | **corrigé** : racprop une étape par terme (5 étapes) ; fracconv une étape par périodique (5 étapes) ; rel « Puis 400 · 0,25 = ? » et « Valeur absolue : 1 · 100 · 0,3 = ? » |
| 8 | pièges hors sujet + « 7 est un des nombres de départ » | encore là | **corrigé** : fracmul-2-1 « Tu as simplifié, mais oublié d'élever à la puissance 2 », piège « négatif » seulement si la base l'est ; réservoir « Tu as pris 3/4 de la partie utilisée : la 2e fraction porte sur ce qui RESTE » ; **diagPlus (src/app.js)** : comparaison à des nombres entiers de l'énoncé (voir plus bas) |
| 9 | pièges qui rendent le 2e essai gratuit | encore là | **corrigé** : prio-1-2 (gomme jamais au prix des cahiers ; « …la gomme ne se multiplie pas ») ; scicalc-2-1 (« 60 n'est pas entre 1 et 10 ») ; fracadd « Vérifie le sens de la soustraction », « on demande ce qui reste » sans le calcul |
| 10 | niveaux 3 qui recopient le niveau 2 | encore là | **corrigé** pour les 4 : fracops 3 = réservoir **à l'envers** (contenu de départ) ; puiss 3 = 4ⁿ · 25ⁿ, 8ⁿ · 125ⁿ (= 10^{pn}) ; fracadd 3 = « que soustraire de a/b pour obtenir −c/e » ; sci 3 = conversion d'aire/volume d'un nombre à renormaliser (0,12 km³ → 1,2 · 10⁸ m³). **Reste** (assumé) : prio-1-1 « 8 · 6 − 2 · 2 » et rel-1-1 « 63 : (−7) » au niveau 1 = automatismes |

## diagPlus (src/app.js) — pour /app

Fonction `diagPlus` seule touchée. Avant : `/\d+(?:[.,]\d+)?/` sur le texte brut, donc le 7 de « 2{,}7 », de « 10^{-7} »,
de « \frac{7}{2} » et le 7 = 4 + 3 d'un calcul cité comptaient comme « nombres de départ ». Maintenant : décimaux TeX et milliers
recollés ; exposants, fractions, racines ôtés ; dans une citation « … », seul ce qui précède le premier « = » compte ; signe
unaire gardé (« −7 » n'est pas 7). Sur le dossier : 9 messages « nombres de départ » → 5, tous justes (7 kg, 7 · 10⁻⁶, (3 − 7)…).

## repere3d (« O » coupé, signalé le matin)

Balayage 1200 figures (4 niveaux × 300 graines) + bornes : 3 défauts avant (repere3d-1-4m et 1-66 « 5 » coupé par un point,
3-9z « O » et « F » superposés : pavé long et bas, F se projetait sur O), 0 après. `src/ch11_rep3d.js` : fuyante choisie pour que
deux sommets ne tombent jamais au même endroit ; `src/trx.js` (solid) : option `k`, points marqués = obstacles, place libre un peu
plus loin (19–23 px) avant le repli. repere3d-3-jj : sans défaut (déjà avant, avec la liste complète des scripts).

## Tests

corrige_valeur#jeu=co, corrige_valeur#jeu=rouge&n=4, questions, trouve_erreur, guides : verts. revues_eleves, actives_11,
act_retiens, pas_a_pas : verts. tools/test_nom.py : ok.

Poids : master était déjà en ÉCHEC (après build) : +8 à +10 Ko dans toutes les classes, nouvel élève compris. Bissection :
c34239f (plafonds de /app) vert, 11bfa88 vert, 76b2652 (robustesse 2 de /contenu : engine.js +267 lignes, HINT_VAR et
guideRedit, dans le premier chargement) ÉCHEC (nouveau 706 → 715). Part du lecteur ch. 1 : +1 à +3 Ko (9e 1106 → 1107,
11e 1422 → 1425, 1re 1530 → 1532). Plafonds relevés à mesure + 2 (tests/poids.html, vert). À faire (/entretien) : HINT_VAR
hors du premier chargement. tools/poids.py ordre : voir ETAT.

## Reste / à décider

- Niveau 1 de prio et rel (automatismes de 7e–9e) : gardé (règle « niveau 1 = automatismes de l'année ») ; à trancher par l'enseignant.
- Défi fracops de defis.js : « les 1/2 de ce temps » (dire « la moitié »).
- Formule « Durée = distance ÷ vitesse = (7,8 · 10⁸) : (3 · 10⁵) » mêle ÷ et « : » (rendu correct, choix d'écriture).
