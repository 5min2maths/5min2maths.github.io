# /app — quatre visualisations de 11e (04.12, branche agent/app, non publié)

Mission : les quatre ★★★ de 11e (chapitres de janvier–février), remarques de l'enseignant du 03.12 appliquées partout :
étapes explicites, valeurs qui ne se confondent pas avec π (rayon sans valeur pour Archimède, x dessiné de longueur 3,4),
pas d'affichage numérique inutile. Morceau « cos » de `src/visu.js` (CO 9e–11e seulement).

| # | Visualisation | Lien | Leçons | Contenu |
|---|---|---|---|---|
| 1 | factor | #v-factor | factor | x² + 5x + 6 : ① carré x² dans le coin ② 5 barres partagées 2 + 3 ③ 6 unités dans le coin, 2 × 3 = 6 ④ côtés x + 2 et x + 3. Second bouton x² + 5x + 5 : 2 + 3 → un trou ; 1 + 4 → une unité en trop ; 0 + 5 → aucun partage n'a 5 pour produit : pas de rectangle |
| 2 | systeme | #v-systeme | sys2, sysprob | (1) x + 2y = 8 fixe, (2) y = mx + p avec deux curseurs (m de −2 à 3 par 0,5, p de −3 à 6) ; S dessiné, vérifié dans les deux équations quand il est entier, sinon fractions exactes (« le calcul donne la valeur exacte ») ; boutons Une solution (2 ; 3), Parallèles (m = −0,5, p = 1 : aucune), Confondues (y = −0,5x + 4 : une infinité). ▶ fait varier la pente : le point fuit puis revient |
| 3 | archimede | #v-archimede | volcone (avec la pyramide, choix en tête), vol | cône (pointe en bas), cylindre, demi-boule (bol) de rayon r et hauteur r ; ① remplir le cône ② le verser : cylindre au tiers ③ remplir la demi-boule ④ la verser : les deux tiers restants ; πr³, ⅓ πr³, ⅔ πr³ (1 : 2 : 3), boule = 2 × ⅔ πr³ = ⁴⁄₃ πr³. Pseudo-3D (ellipses), niveaux d'eau calculés (cône d³/3, calotte d²(3 − d)/3) |
| 4 | frequence | #v-frequence | proba | dé lancé 10 à 1000 fois (curseur logarithmique, boutons 10 / 100 / 1000), graine fixe 7 (mulberry32) ; barres des 6 faces + ligne 1/6, courbe de la fréquence du 6 en fonction de n ; « 🎲 Une autre série » change la graine |

Code commun : `VISU.mount(box, v)` (une leçon peut avoir plusieurs visualisations : `VISU.lesson.volcone = ["pyrcube",
"archimede"]`, boutons de choix, noms courts `VISU.COURT`) ; `src/active.js` l'appelle (une ligne). CSS : `.vz-trop`,
`.vz-verse`, `.vz-courbe`, `.vz-quel`.

## Tests
- `tests/visu.html` vert : factor (tuiles lues sur le dessin : 1 + 5 + 6, aires, aucun chevauchement, rectangle (x + 2)(x + 3)
  rempli ; x² + 5x + 5 : il manque exactement une unité, puis une seule unité hors du rectangle (x + 1)(x + 4) ; étapes une à
  une, pas de réponse au départ), systeme (8 couples (m ; p) : extrémités des droites sur leurs équations, S sur les deux,
  S affiché = calcul ; vérification « (1) 2 + 2 · 3 = 8 ✓ ; (2) 3 = 2 · 2 − 1 ✓ » ; parallèles pour 4 valeurs de p ; confondues),
  archimede (12 instants : volume d'eau lu sur la profondeur dessinée = attendu, versements sans perte, ⅓ puis 1),
  frequence (barres = décompte de la série à 10 / 100 / 1000, hauteurs, fréquence du 6 affichée, chaque face à moins de 0,04
  de 1/6 à 1000, même graine = même série, autre série différente) ; 21 leçons + 14 liens à 360 px ; volcone : choix Archimède.
- `tests/poids.html` : plafonds 9e 1103 → 1107, 10e 1314 → 1321, 11e 1415 → 1422, 3e Collège 1717 → 1718, Tle FR 1990 → 1991
  (mesures) ; autres classes inchangées. `tools/poids.py ordre --rapide 3` : aucun échec. `tools/test_nom.py` ok.
- Captures : `tests/_shots/app/visu11/` ; planche `~/Projets/5min2maths-presentation/controle/visu_11e/index.html`.

## À décider (enseignant)
- Factorisation : x² + 5x + 5 comme contre-exemple (pas de partage entier) : convient-il, ou préférer x² + 4x + 5 ?
- Système : forme « y = mx + p » pour la 2e équation (celle de la substitution) ; la 1re reste x + 2y = 8. Coordonnées non
  entières affichées en fractions (8/3) sans vérification détaillée.
- Archimède : volumes en πr³ sans valeur de r (pas de nombre inutile) ; cône pointe en bas pour contenir l'eau.
- Fréquence : dé seulement (pas de pièce) ; denombr sans visualisation.
- Poids : +4 à +7 Ko au premier chargement de 9e–11e (morceau « cos » : 15 visualisations). Charger les visualisations à
  l'ouverture de la leçon (paquet à la demande) : décision /entretien, devient urgent si la liste continue.
