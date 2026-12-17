# /contenu figures 9e — 17.12 soir (MUST 8, agent/contenu)

Même méthode que les figures de 10e du jour (tools/archive/contenu_17-12_jour.md, § 3) : figures UTILES aux N1–N2 de
géométrie et de mesures de 9e, N3 sans figure (grille). Cotes = nombres de l'énoncé avec leur unité, inconnue en « ? » ; la
valeur cherchée sert seulement aux proportions (jamais écrite). Sondes non commitées : tests/_fig9q.html (énoncés),
tests/_capfig9.html (captures), tools/figures_couv.py CH9 --n 40 (couverture).

## Code

src/riche_9.js, bloc des figures de 9e du 16.12 (morceau 9s, banques L9 : 9e seule), étendu : le même habillage pose
la figure aux N1 (table F) et N2 (table F2) si la forme n'en a pas. Nombres lus aussi quand l'énoncé écrit « 3,5 » hors
formule (nb2). Aucune nouvelle fonction dans src/figures.js ni src/geo.js (outils existants GEO, GF.rect, GF.isoH,
GF.paraAngles, GF.losange, FIG.cube, FIG.triangleFig, FIG.box).

27 formes × niveau figurées (7 au N1, 20 au N2 dont 8 formes de N1 du 16.12 étendues au N2) :

| notion | N1 (nouveau) | N2 (nouveau) |
|---|---|---|
| angtri | quadrilatere (3 angles cotés, « ? » au 4e ; [BC] choisi pour des côtés équilibrés) | parallelogramme (GF.paraAngles, angle donné et « ? » au voisin), rect-aigu, sommet |
| perim | piquets (enclos coté), isocele (base cotée, côtés égaux « ? ») | erreur, colle, cadre-perim (photo et cadre, largeur du cadre en accent) |
| aire1 | chambre (plan coté) | chambre, tri-rect, tri-hauteur |
| aire2 | — | para-hauteur, losange-diag (diagonale donnée, l'autre « ? »), cerf-volant (cerf-volant, diagonales cotées) |
| aire3 | — | trapeze-decoupe, fanions (guirlande : n fanions, base et hauteur cotées sur le premier) |
| volpave | — | cube-arete (cube, « a = ? ») |
| angtype | pizza (n parts, « ? » sur une part) | tour-4 (4 angles autour d'un point, « ? » au 4e), droit |
| quadri | — | rect-diag (rectangle ABCD, diagonales, angle AOB donné, « ? » en A) |
| isom | conserve-angle, conserve-perimetre | idem |

isom : la figure de départ porte les données, l'image (A'B'C'…) le « ? » ; le type d'isométrie suit l'énoncé
(translation : pointillé A → A' ; symétrie centrale : centre ; symétrie axiale : axe en pointillé). Image sous la figure
(pleine largeur à 360 px), à droite pour un triangle haut.

## Volontairement sans figure (la figure n'aiderait pas ou donnerait la réponse)

- QCM de vocabulaire et de propriétés : angtri type-tri, axes, possible ; angtype nature, med-definition, med-propriete,
  med-equidistant ; quadri nature, proprietes, vrai-faux ; isom axes-centre-qc, centre-lettres, reco-coord.
- La figure donnerait la réponse : angtri nature-cotes (côtés égaux visibles) ; solides prisme-aretes, prisme-aretes2,
  prisme-inverse, patron-prisme (on compterait les faces sur le dessin).
- Listes d'angles à classer (aigus, obtus, droits-plats) ; perim losange-cote, angtri equi-perim, aire1 carre-perim
  (carré ou triangle équilatéral : un côté, le dessin n'apporte rien) ; quadri multiple / plus-de (aucune donnée à coter).
- volpave carton-L (3 dm × 3 dm × 10 cm : FIG.box dessine à l'échelle des NOMBRES, 10 cm deviendrait le plus long côté —
  trompeur ; la difficulté est la conversion) ; aire2 comparer (deux figures) ; symetries trans-inverse (repère).
- Mesures sans géométrie (ulong, uaire, uvol, utemps : 58 formes) : conversions et durées, pas de figure attendue.

## Couverture (tools/figures_couv.py CH9 --n 40 ; formes avec figure / formes tirées)

Formes N1–N2 de géométrie sans figure **62 → 35** ; notions complètes **0/11 → 1/11** (aire3).

| notion | N1 | N2 | N3 avec figure |
|---|---|---|---|
| angtri | 4/7 → 5/7 | 1/8 → 4/8 | 0/7 → 0/7 |
| perim | 3/6 → 5/6 | 2/5 → 5/5 | 1/5 → 1/5 |
| aire1 | 5/6 → 6/6 | 1/5 → 4/5 | 1/4 → 1/4 |
| aire2 | 4/4 → 4/4 | 2/6 → 5/6 | 1/6 → 1/6 |
| aire3 | 5/5 → 5/5 | 3/5 → 5/5 | 0/5 → 0/5 |
| volpave | 4/4 → 4/4 | 3/5 → 4/5 | 0/5 → 0/5 |
| solides | 3/6 → 3/6 | 5/8 → 5/8 | 1/6 → 1/6 |
| angtype | 7/12 → 8/12 | 5/12 → 7/12 | 0/5 → 0/5 |
| quadri | 3/5 → 3/5 | 1/6 → 2/6 | 0/5 → 0/5 |
| symetries | 4/4 → 4/4 | 4/5 → 4/5 | 2/5 → 2/5 |
| isom | 5/7 → 7/7 | 7/12 → 9/12 | 0/4 → 0/4 |

## Captures 360 px (tests/_shots/contenu/figures9/)

lot1 (quadrilatère, parallélogramme, piquets, isocèle), lot2 (cadre, chambre, losange, cerf-volant), lot3 (fanions, cube,
pizza, tour complet, rectangle et diagonales), lot4 (cerf-volant et rect-diag après retouches), lot5 (isométries).
Retouches après lecture : cerf-volant (cotes détourées, horizontale sous la diagonale, à gauche de l'axe), rect-diag (figure
plus haute, « O » à gauche du croisement, étiquettes détourées, « ? » plus près de A), isométries (image sous la figure au
lieu d'à côté : triangles trop petits, cote [BC] qui tombait dedans), quadrilatère (aucun cas sans figure : [BC] cherché sur
0,3–2,7). Restent acceptables mais serrés : cerf-volant très étroit (« 35 cm » touche le côté, détouré) ; triangle à angle
obtus en B (« 98° » proche de « 58° »).

## Contrôle

tests/enonces.html, nouvelle section **figs_9e** : figure présente aux niveaux visés (806 tirages) ; chaque nombre écrit sur
la figure est dans l'énoncé ; jamais la réponse ; FigCheck ; aucune figure au N3 pour ces formes. Vert (figs_10e vert aussi).

## Poids (Ko gzip, premier chargement)

| | avant | après | plafond |
|---|---|---|---|
| 9e | 1'129,73 | 1'131,86 (+2,13) | 1'138 (reste 6,1) |
| 10e | 1'332,26 | 1'332,25 | 1'348 |

## À décider (recommandation entre crochets)

1. 6 formes de N3 de 9e ont une figure (perim coin, aire1 tri-unites, aire2 para-oblique, solides fil-pave, symetries sym-c,
   v27-sym-axe-h), contraire à la grille. [les garder pour symetries (repère indispensable) ; retirer ou déplacer au N2 les 4
   autres lors d'une passe niveau 9e]
2. volpave carton-L : figure trompeuse avec FIG.box (échelle des nombres, unités mêlées). [sans figure ; à rouvrir seulement
   si FIG.box apprend à convertir les unités]
