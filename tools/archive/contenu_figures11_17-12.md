# /contenu figures 11e — 17.12 nuit (MUST 8, agent/contenu)

Même méthode que les figures de 9e et 10e du jour (contenu_figures9_17-12.md, contenu_17-12_jour.md § 3) : figures UTILES aux
N1–N2 de géométrie et de mesures de 11e, N3 sans figure. Cotes = nombres de l'énoncé avec leur unité, inconnue en « ? » ; la
valeur cherchée sert seulement aux proportions (jamais écrite). Sondes non commitées : tests/_fig11q.html (énoncés),
tests/_capfig11.html (captures), tools/figures_couv.py CH11 --n 40 (couverture).

## Code

Fin de src/riche_11c.js (morceau 11o : 11e seule), même habillage qu'en 10e : la figure est posée en 11e CO, aux N1–N2, si la
forme n'en a pas. Découpage imposé par les chapitres à la demande (tools/poids.py ordre : « chaque chapitre ne touche que ses
notions ») : outils communs FIG11 + thales au premier écran de la 11e (« @chapitre - »), puis un morceau par chapitre différé
(3D : volcone, airepyr, volmanq ; Pythagore : pyth ; Transformations : simil). Premier jet d'un seul bloc refusé par la suite. Outils existants (FIG.pyramid, FIG.cone, FIG.cylinder, FIG.prism, GF.rightTri, GEO) et 4 petits dessins GEO
(patron de pyramide, deux triangles semblables, segment et son image par une homothétie, rectangle et une diagonale) ; légende
sous la figure pour les aires et volumes qu'aucun trait ne porte. Rien dans src/figures.js ni src/geo.js.

| notion | forme (niveau) | figure |
|---|---|---|
| pyth (10e servi en 11e) | echelle, echelle-fenetre, toboggan, rampe, rampe-sol, ecran-h (N2) | mêmes dessins qu'en 10e (signalés le 17.12 jour) |
| volcone | pyr-base (N1) | pyramide, « h = … », légende « aire de la base : … cm² » |
| volcone | pyrrect (N2) | pyramide, les deux côtés de la base et « h = … » |
| volcone | erreur (N2) | cône, r et h (le calcul faux reste dans le texte) |
| airepyr | face (N1) | pyramide, côté et apothème (comme « lat ») |
| airepyr | tot-lat (N1) | pyramide, côté, légende « aire latérale : … cm² » |
| airepyr | patron-arete, patron-apo, patron-aire (N2) | patron : carré coté, apothème en pointillé sur une face, arête latérale sur la même face (« ? » à l'inconnue ; patron-aire : apothème non dessinée, c'est l'étape) |
| volmanq | base-donnee (N1) | prisme ou cylindre, « h = ? », légende aire de base et volume |
| thales | semblables-aire (N2) | deux triangles semblables, côtés correspondants cotés, « aire : … cm² » / « aire : ? » |
| simil | longueur-image (N2, variante segment) | centre O, [AB] coté, image [A'B'] « ? », rayons en pointillé (rapport négatif : de l'autre côté de O) |

## Volontairement sans figure

- pythrec N1–N2 : AUCUNE figure (décision de l'enseignant du 30.11, tests/questions.html figs_travail_eleve) ; menuisier et cadre,
  dessinés d'abord, ont été retirés (la suite les refusait).
- Références : suite complète VERTE (129 pages) ; figures sans effet sur tests/suisse_ref.js et france_ref.js (non régénérées).
- La figure donnerait la réponse : pythrec angle-droit, direct, somme, ecart, decimaux, racines, rac-sommet (le triangle dessiné
  serait visiblement rectangle ou non) ; cercthales sur-cercle, rectangle-oc (C dedans / dehors visible) ; airepyr
  patron-pyr-faces (on compterait les faces).
- QCM de formules et de vocabulaire : volcone boule-formule, section-forme, sphere-boule, revolution ; volmanq isoler, isoler-r ;
  pythrec quel-theoreme ; simil proprietes ; angles justif-relation.
- Raisonnement sur un rapport (la figure n'apporte rien) : volcone cyl-k, conr-k, agrand-aire ; simil rapport, aire, erreur,
  composee, composee-plus ; simil simi-image (repère) ; pythrec repere, repere-rect2.
- simil longueur-image, variantes cercle et carré : essayées puis retirées (carré et image qui se chevauchent, illisible à 360 px ;
  cercle : deux cercles, rien à comprendre de plus).
- gquot (27 formes, masse volumique et débit) : grandeurs quotients, pas de figure attendue.
- Fonctions : aucune notion de fonctions dans le programme 11e de la sonde (racprop, idrem, factor… = algèbre) : rien à figurer.

## Couverture (tools/figures_couv.py CH11 --n 40 ; formes avec figure / formes tirées)

Formes N1–N2 de géométrie sans figure **44 → 33** ; notions complètes **3/11 → 4/11** (thales). N3 : 0 figure (inchangé).

| notion | N1 | N2 |
|---|---|---|
| volcone | 3/5 → 4/5 | 8/16 → 10/16 |
| thales | 10/10 | 8/9 → 9/9 |
| simil | 4/4 | 6/14 → 7/14 |
| pythrec | 0/4 | 0/8 (décision du 30.11) |
| airepyr | 2/5 → 4/5 | 5/8 → 8/8 |
| volmanq | 2/4 → 3/4 | 5/7 |

(pyth n'est pas une notion du programme de 11e pour la sonde : ses 6 formes N2 servies en 11e ne sont pas comptées ici.)

## Captures 360 px (tests/_shots/contenu/figures11/)

lot1 (pyramides, cône), lot2 (patrons, cylindre ; équerre et cadre retirés ensuite), lot3 (triangles semblables, Pythagore), lot4–lot6 (homothétie,
patrons après retouches). Retouches après lecture : patron (apothème et arête passés sur la face de droite, apothème horizontale
étiquetée au-dessus du pointillé : l'étiquette touchait les côtés sur la face du bas), homothétie (segment presque vertical,
rayons depuis O pour un rapport positif ; variantes carré et cercle retirées), pyramides (« h = 12 » sans unité, comme les autres
pyramides de 11e : « h = 12 cm » était coupé par l'arête, FigCheck). Restent acceptables : patron étroit (côté 16, apothème 15),
étiquette de l'apothème proche des côtés (détourée) ; rampes très plates « (pas à l'échelle) » comme en 10e.

## Contrôle

tests/enonces.html, nouvelle section **figs_11e** : figure présente en 11e aux niveaux visés (244 tirages) ; chaque nombre écrit
sur la figure est dans l'énoncé ; jamais la réponse ; FigCheck ; aucune figure au N3 ni en 10e pour ces formes ; simil cercle et
carré sans figure. figs_10e ajustée : Pythagore en 11e a désormais sa figure (le contrôle « figure hors 10e » ne vaut plus pour
pyth en 11e). Galerie relancée (suivi/galerie/galerie_2026-12-17.html, 867 figures).

## Poids (Ko gzip)

| | avant | après | plafond |
|---|---|---|---|
| 9e premier chargement | 1'132 | 1'132 | 1'138 |
| 10e premier chargement | 1'334 | 1'334 | 1'348 |
| 11e premier chargement | 1'372 | 1'373 (outils FIG11) | 1'460 |
| 11e tous chapitres vus | 1'476 | 1'479 (≈ +2,5) | 1'496 (reste 17) |

## À décider (recommandation entre crochets)

1. pythrec menuisier (« quelle distance mesurer pour que l'angle soit droit ? ») : l'angle droit est la donnée, pas la question ;
   une figure (équerre, 90 et 120 cotés, « ? ») ne trancherait rien. [exception à la règle du 30.11 pour menuisier seulement ;
   sinon rien à faire] Les autres pythrec restent sans figure (un dessin trancherait).
2. volcone cyl-k / conr-k / agrand-aire (agrandissements) : FIG.scaling existe mais la question est un raisonnement sur k.
   [sans figure]
