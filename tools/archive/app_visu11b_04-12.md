# /app — visualisations à la demande, défaut du système, quatre visualisations de 11e (04.12, branche agent/app, non publié)

Mission en trois étapes, chacune testée et commitée à part (la 1re peut être écartée seule à la fusion).

## 1. Visualisations chargées à la demande (commit « Visualisations chargées à la demande… »)

Détail et tableau : `tools/poids.md` § « Visualisations à la demande ». En bref : `src/visu.js` = registre commun (titres de
tous les liens, `VISU.mount`, `VISU.load`) + tables `VISU.lesson` dans leurs paquets d'avant (11, 14, cos) + code des
animations dans le morceau `// @paquet v`. Chargeur (build.py) : liste `Z`, `loadPack("v")` (comme « x », sans arrière-plan),
`packsOk` ignore x et v ; `#v-…` ne demande plus tout le code (code de la classe + v ; nouvel élève : code commun + v).
`VISU.mount` : code présent → tout de suite (pages de test, dist/, liens) ; sinon « Chargement de l'animation… » puis
l'animation ; hors ligne sans le paquet : message + « Réessayer ».

| Premier chargement, Ko gzip | Avant | Après étape 1 | Après étape 3 (18 visualisations) |
|---|---|---|---|
| Nouvel élève | 701 | 702 | 702 |
| 9e | 1'107 | 1'092 | 1'092 |
| 10e | 1'321 | 1'305 | 1'305 |
| 11e | 1'422 | 1'406 | 1'407 |
| 1re Collège | 1'517 | 1'514 | 1'515 |
| 2e Collège | 1'586 | 1'584 | 1'584 |
| 3e Collège | 1'718 | 1'710 | 1'710 |
| 4e Collège | 1'835 | 1'827 | 1'827 |
| MP 2e | 1'452 | 1'449 | 1'449 |
| France 6e / 5e / 4e / Tle | 1'623 / 1'656 / 1'585 / 1'991 | 1'615 / 1'648 / 1'578 / 1'983 | idem |

Paquet v : 20 Ko gzip (14 visualisations) → 26 Ko gzip (18), hors du premier écran. Plafonds de tests/poids.html = mesure + 2.

Contrôles : `tools/poids.py ordre` complet (39 ok, empreintes identiques aux sources, toutes classes, premier écran et après x,
tout le code), `tools/test_paquets.py` (23 ok : + registre sans code au premier écran en 11e ; leçon factor « Chargement… »
puis l'animation, code de la classe inchangé ; #v-debit et #v-archimede en 11e = 49 segments de la classe + v ; #v-pyth
depuis l'app ouverte sans rechargement ; nouvel élève #v-pyth = code commun + v), `tools/test_hors_ligne.py` (+ visualisation
hors ligne depuis le cache), `tests/poids.html` (+ paquet v jamais au premier écran, registre commun), `tests/visu.html`.

## 2. Système : le bouton du cas suit les curseurs (commit « Système : le bouton du cas… »)

`draw()` met `aria-pressed` sur Une solution / Parallèles / Confondues selon le cas réel ; test par événements `input` des deux
curseurs (parallèles, confondues, une solution, de confondues vers une solution).

## 3. Quatre visualisations de 11e (morceau « v » ; leçons dans la table « cos »)

| Lien | Leçons | Contenu |
|---|---|---|
| #v-arbre | proba (choix « Fréquence » / « Arbre ») | urne 3 rouges, 2 vertes, 2 tirages avec / sans remise ; ① 1er tirage (3/5, 2/5, somme 1) ② 2e tirage (sans remise : 2/4, 2/4 / 3/4, 1/4) ③ branche choisie (4 boutons R → R…) : produit ④ toutes les feuilles : 9/25 + 6/25 + 6/25 + 4/25 = 25/25 = 1 (sans remise : /20). Fractions non simplifiées (la somme se lit). Pas de dés (défis de la leçon) |
| #v-homothetie | simil (choix « Agrandir » / « Homothétie ») | un point : droite (OM) graduée O = 0, M = 1, M' à la graduation k ; texte ① ② ③ et OM' = \|k\| · OM, côté selon le signe, agrandissement / réduction ; une figure : triangle ABC, rayons depuis O, image (côtés parallèles, × \|k\|, demi-tour si k < 0) ; k de −2 à 3 par 0,5 (k = 0 : « on ne prend jamais k = 0 ») |
| #v-sci | sci | 10 objets (atome 1 · 10⁻¹⁰, virus 1,2 · 10⁻⁷, globule rouge 7 · 10⁻⁶, feuille 1 · 10⁻⁴, fourmi 3 · 10⁻³, élève 1,6 · 10⁰, Mont Blanc 4,8 · 10³, Terre 1,27 · 10⁷, Terre–Soleil 1,5 · 10¹¹, Voie lactée 1 · 10²¹ m) sur un axe des puissances de 10 ; pour chacun : le nombre écrit en entier, la virgule saute rang par rang (arcs numérotés) jusqu'après le premier chiffre non nul ; gauche → exposant positif, droite → négatif. Jamais 4,5 (défis) |
| #v-tableau | tabval (fctlec mappée, sans leçon active pour l'instant) | f(x) = 2x, −x + 2, x² pour x = −3…3 ; une colonne par étape, le point part de sa case et se pose ; ⑧ on relie (x² : d'abord x = ±0,5, ±1,5, ±2,5, la courbe est arrondie) ; conclusion linéaire / affine (f(0) = 2) / parabole. Pas 2x − 3 (défis) |

Tests (`tests/visu.html`, vert) : arbre (6 branches lues sur le dessin, somme 1 à chaque nœud, feuille = produit de sa branche,
somme des feuilles 1, somme affichée 25/25 et 20/20, produit et surlignage des 4 branches, choix d'une branche → étape ③),
homothétie (10 valeurs de k : M' = k · M, sur (OM), OM' = \|k\| · OM, côté, texte ; figure : A'B'C' = k · ABC, côtés parallèles
et × \|k\| ; k = 0), sci (10 objets : nombre écrit au départ = valeur, \|n\| sauts, virgule finale après le premier chiffre non nul,
mantisse dans [1 ; 10[, écriture finale, repère de l'axe en log, objets croissants, Terre et virus en texte), tableau (3 fonctions ×
7 étapes : cases, points lus = (x ; f(x)), texte ; courbe sur f ; 6 points intermédiaires pour x² ; conclusions) ; 24 leçons +
18 liens à 360 px, choix proba / simil, modes à 360 px. `tools/test_nom.py` ok.

Captures : `tests/_shots/app/visu11b/` ; planche `~/Projets/5min2maths-presentation/controle/visu_11e_b/index.html`.

## À décider (enseignant)
- Étape 1 : à fusionner ? (commit séparé ; la 2 et la 3 en dépendent pour la place du code : le morceau « v ».) Les liens
  #v-… ne chargent plus tout le code : plus rapides, mais une visualisation de 3e–4e (débit) s'ouvre aussi en 11e (titre commun).
- Arbre : urne 3 rouges / 2 vertes, fractions non simplifiées (6/20 plutôt que 3/10) pour que la somme se lise.
- Homothétie : graduation de la droite (OM) en « unités OM » (−2 … 3) : est-ce le bon support pour OM' = |k| · OM ?
- Notation scientifique : valeurs arrondies (Mont Blanc 4,8 · 10³, Terre 1,27 · 10⁷ m…), émojis pour les objets.
- Tableau : échelles différentes en x (38 px) et en y (10 px) pour tenir à 360 px ; fctlec sans leçon active (la
  visualisation apparaîtra dès qu'il y en aura une).
