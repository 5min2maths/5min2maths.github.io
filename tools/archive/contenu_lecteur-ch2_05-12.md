# /contenu 05.12 — lecteur critique, chapitre 2 de 11e (Théorème de Pythagore : pyth, pythfig, pythrec)

Source : `suivi/lectures/2026-12-05.md` (10 remarques, dossier `suivi/lectures/dossier_11_ch2.txt`). Chaque remarque vérifiée
dans le code avant correction. Branche `agent/contenu`.

## Corrigées (8 sur 10, dont la grave)

1. **Grave — messages des choix qui donnaient le sommet** (`src/riche_11c.js`, repère « rectangle ? en quel sommet ? ») : confirmé
   (même message « le plus grand carré (26) … rectangle en F » pour (1), (2), (4)). Nouveau `rectOpts` : un message par erreur, sans
   sommet ni carré : mauvais sommet → « l'angle droit est en face du PLUS GRAND côté : quel côté a le plus grand carré ? Le sommet
   cherché n'est pas sur ce côté » ; « non » alors qu'il l'est → « compare le plus grand carré à la somme des deux autres » ; « oui »
   alors qu'il ne l'est pas → l'égalité doit être exacte (variante si le sommet choisi est bien en face du plus grand côté). Étape
   « somme des deux plus petits carrés » ajoutée au pas à pas. Laissés : pyth « 89 → C'est DE², prends la racine » et pythfig
   « 74 → C'est d² » : le message nomme l'erreur sans donner la réponse (rôle du piège).
2. **Leçon pythrec** : confirmé. Questions gardées : (6, 8, x) puis deux questions « plus » de réciproque : 10, 11, 15 (221 contre 225 :
   rectangle ? 1/0) et AB = 5, BC = 5, AC = √50 (AB² + BC² = 50 → rectangle en B, en face de [AC]). Retiens : « l'angle droit est en
   face du plus grand côté », exemples 6-8-10, 5-5-√50, 10-11-15 ; piège « presque » = 221 et 225 (aussi dans le rappel de cours).
3. **Messages automatiques sur un numéro de choix ou un comptage** : confirmé (`diagnose` dans `src/expr.js` : « pas le signe », virgule,
   inverse, carré… ; `diagPlus` dans `src/app.js` : « nombre de départ »). Correctif ciblé : si `q.choix` (déjà posé par toutes les
   questions à choix numérotés) ou `q.compte` (nouveau, posé sur « Combien de ces triangles sont rectangles ? »), seuls les pièges
   écrits pour la question s'affichent. Aucune autre question touchée (les deux drapeaux n'existent que là).
4. **Devine 48** : confirmé (un seul `why` par prédiction). pyth (`src/act_manip.js`) et pythfig (`src/act_ch11b.js`) : « Ni 6 + 8 = 14 …,
   ni 6 · 8 = 48 (c'est une aire, pas une longueur) ». active.js non touché.
5. **Leçon pyth sans repère** : confirmé. En 11e CO seulement (variante `P11e`, comme `P10` pour la 10e) : question « plus » A(0 ; 2),
   B(6 ; 3) → AB² = 37, Retiens « dans un repère, cathètes = écarts des abscisses et des ordonnées » + exemple √37. (5√5)² non ajouté
   (notion racprop, déjà dans le pas à pas de cath-radicaux).
6. **Leçon pythfig qu'en additions** : confirmé. Questions gardées : isocèle 10, 10, base 12 (soustraction) et pavé (`garde: [1, 2]`,
   la diagonale du rectangle reste dans Devine) ; Retiens « h² = côté² − (demi-base)² (on soustrait) » + exemple ; piège « repère
   l'hypoténuse : la chercher → additionner, la connaître → soustraire ».
7. **Indices hors sujet** : confirmé (indice de notion seul). Indices par forme (`hint` dans Qv de ch11_gm.js et riche_11c.js) :
   distance dans un repère (pyth et pythrec, « trace le triangle rectangle : cathètes = écarts »), repère rectangle ?, cadre, nouvelles
   formes. Pas de HINT_VAR (engine.js est dans le premier chargement).
8. **Niveaux 3 = niveau 2 / calcul direct** : confirmé (repereRect(true) ne changeait que le ctx ; pyth 3 reprenait « repere » du
   niveau 2). pythrec-3 « cadre » devient une vraie réciproque (ch11_gm.js, toutes classes) : diagonale mesurée → (1) d'équerre,
   (2) trop longue, (3) trop courte ; cas : triplet exact, triplet ± 1–2 cm, diagonale arrondie qui « tombe juste » (90 × 80 → 120) ;
   pas de figure (un rectangle dessiné affirmerait les angles droits). Nouvelles formes de 11e : pythrec 3 « rac-sommet » (côtés a√b,
   rectangle ? en quel sommet ?) au lieu du repère ; pyth 3 « repere-inv » (AB donnée, trouver x : cathète dans un repère) au lieu de la
   distance. Rubriques (TECH) mises à jour.
9. **Pavé sans sommets** : confirmé. `FIG.box(la, lb, lc, { A, G })` : A (avant bas gauche), G (arrière haut droite), [AG] en pointillé
   (sans longueur) ; étape 2 « Avec la hauteur : AG² = 10 + 2² = ? ».

## Faux signaux

10. **« : » coupé par colonBreak dans q-pythfig-2-1** : FAUX SIGNAL. colonBreak découpe le texte sur `\( … \)` et ne touche qu'aux
    morceaux hors formule ; « (24 − 8) : 2 = 8 » est entièrement dans `M()` (MathJax l'affiche « : », convention des formules : « : »
    = ÷). Le dossier montre la source TeX, pas l'affichage. Rien changé (ni ÷, ni séparation h² / h, selon la consigne).

## Tests

- `tests/questions.html` : nouvelle section **pyth11** (page de thème existante) : messages de choix sans sommet ni réponse, 3 messages
  par question repère / rac-sommet, aucun message générique pour un choix ou un comptage (−3, 7, −réponse, 10 × réponse), indices du
  repère, A et G sur le pavé, corrigés recalculés (cadre, rac-sommet, repere-inv sur 250 graines × niveau), niveau 3 avec une forme
  absente du niveau 2, leçons (48, repère en 11e et pas en 10e, isocèle, réciproque, Retiens).
- Verts : questions, actives, actives_11, act_retiens, pas_a_pas, guides, trouve_erreur, corrige_valeur (rouge n=4), revues_eleves, seance ; poids : 11e 1428 > 1427 → plafond 1430 (mesure + 2), vert. test_nom ok.
