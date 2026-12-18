# /contenu figures 11e et 9e (suite) — 18.12 (MUST 8, agent/contenu)

Suite des figures de 11e et de 9e du 17.12 (contenu_figures11_17-12.md, contenu_figures9_17-12.md), même méthode qu'en 10e
(contenu_figures10_17-12.md). Sonde non commitée notion × niveau × forme au profil de la classe (TOUTES les notions servies, pas
seulement celles placées dans l'année, 80 tirages par niveau), classement par fréquence ; figure seulement là où elle aide.
Mêmes règles : cotes = nombres de l'énoncé avec leur unité, inconnue en « ? », la valeur cherchée sert seulement aux proportions
(jamais écrite), N3 sans figure, pythrec N1–N2 sans figure, pas d'analytique.

## Constat de départ

Les passes du 17.12 avaient déjà traité presque tout le programme propre de chaque année : les formes encore sans figure dans
tools/figures_couv.py étaient surtout des QCM de vocabulaire ou de formules, des raisonnements sur un rapport, la réciproque de
Pythagore (règle) ou des formes où le dessin donnerait la réponse. Les chiffres « CH11 37, CH9 56 » cités au départ ne se
retrouvent pas : mesure ici (40 tirages par niveau) CH11 33, CH9 35 ; à 150 tirages CH11 38, CH9 42 (formes rares).
Le gain réel en 11e est dans les notions de 10e enseignées en 11e (chapitre « Pythagore de 11e » : pyth, pythfig ; chapitre 3D :
vol), que figures_couv ne compte pas (notions placées en 10e).

## Code

- 11e : src/riche_11c.js, habillage FIG11 existant (11e CO seulement, N1–N2) : thales homme-ombre au premier écran (avec
  semblables-aire) ; vol, volcone et volmanq dans le chapitre 3D ; pyth et pythfig dans le chapitre Pythagore. Petits dessins GEO
  (prisme à base polygonale en perspective, patron de cylindre, ombres, hexagone découpé) ; FIG.prism sans sa cote vide (aussi
  pour volmanq base-donnee, du 17.12) ; FIG.ballCut existant.
- 9e : nouveau chapitre à la demande en fin de src/riche_9.js (« @chapitre perim aire2 angtype quadri solides », 9e seule), comme
  les vrais N3 de 9e : le premier écran de 9e ne bouge pas.
- 10e (correctif) : vol hauteur-simple, « V = 60 cm³ » écrit dans le prisme touchait une arête (FigCheck, figs_10e en ÉCHEC sur
  master) : volume sous le solide.

## Formes équipées (fréquence /80 tirages par niveau, profil de la classe)

| classe | notion | forme (niveau) | figure |
|---|---|---|---|
| 11e | pythfig | hexagone-haut (18, N2) | hexagone en six triangles, un triangle teinté, hauteur « ? » au milieu du côté coté |
| 11e | vol | prisme-base (15, N1) | prisme, « h = … », légende « aire de la base : … cm² » |
| 11e | pyth | isorect (12, N2) | triangle rectangle, hypoténuse cotée, deux cathètes « ? » |
| 11e | vol | trapeze (7, N2) | prisme à base trapézoïdale : bases, hauteur (pointillé), profondeur |
| 11e | pyth | erreur (6, N2) | triangle rectangle : hypoténuse en face de l'angle droit, cathète, « b = ? » |
| 11e | thales | homme-ombre (6, N2) | édifice « ? », personne, son ombre, distance au pied de l'édifice ; rayon du soleil ; « (pas à l'échelle) » si l'ombre est élargie |
| 11e | pyth | terrain (5), parc (4), mat (3), cerfvolant (1) (N2) | rectangle et le chemin en diagonale (l'économie reste dans le texte) ; triangles comme l'échelle |
| 11e | vol | patron-cyl-inv (4, N2) | rectangle coté et deux disques, « r = ? » |
| 11e | volcone | section-rayon (rare, N2) | boule coupée (FIG.ballCut) : R, distance, « ? » |
| 9e | quadri | multiple (13), plus-de (12) (N2) | parallélogramme, petit angle marqué, « ? » au voisin |
| 9e | aire2 | comparer (9, N2) | losange (diagonales cotées) et parallélogramme (base, hauteur) côte à côte |
| 9e | perim | rect-largeur (N1–N2, variante « largeur donnée ») | rectangle, largeur cotée, longueur « ? » |
| 9e | aire2 | para-aire (N1, variante décimale) | parallélogramme, base et hauteur |
| 9e | angtype | plat (N1, variante « le double de l'autre ») | angle plat partagé, « ? » au plus grand |
| 9e | solides | patron-pave-aire (1–2, N1–N2) | pavé coté (FIG.box) |

## Laissées sans figure, et pourquoi

- 11e pythfig trapeze-haut : l'énoncé demande « Commence par un croquis codé » (R6, croquis de 11e) : la figure le ferait à sa place.
- pythrec N1–N2 (tous, menuisier et cadre compris) : règle du 30.11 reconfirmée le 17.12.
- La figure donnerait la réponse : cercthales sur-cercle, rectangle-oc ; airepyr patron-pyr-faces ; 9e solides prisme-aretes,
  prisme-inverse, patron-prisme, patron-pave-faces / -paires (on compterait) ; angtri nature-cotes ; vol persp-cyl, persp-segments.
- QCM de formules, de vocabulaire, de propriétés : volcone boule-formule, section-forme, sphere-boule, revolution ; volmanq isoler,
  isoler-r ; simil proprietes ; angles justif-relation ; vol patron-cyl-mc ; 9e quadri nature, proprietes, vrai-faux ; angtype
  nature, med-* ; angtri type-tri, axes, possible ; isom axes-centre-qc, centre-lettres, reco-coord.
- Raisonnement sur un rapport : volcone cyl-k, conr-k, agrand-aire ; simil rapport, aire, erreur, composee(-plus), simi-rapport.
- Analytique (exclue) : pyth repere, pythrec repere(-rect), simil simi-image, symetries trans-inverse.
- 9e : listes d'angles (aigus, obtus, droits-plats), carré ou équilatéral à un côté (losange-cote, equi-perim, carre-perim),
  volpave carton-L (FIG.box à l'échelle des nombres, unités mêlées : trompeur) ; angtype med-equidistant (trois points sans donnée).
- Conversions et grandeurs quotients (gquot 27 formes en 11e, ulong / uaire / uvol / utemps en 9e) ; vol conv-cap.
- Notions de 9e et de 10e resservies en 11e sans contexte (perim, aire1, volpave…, générateurs de base) : figures partielles déjà là,
  reprises seulement quand le parcours le demande ; pas touchées (poids de la 11e).

## Couverture (tools/figures_couv.py)

| | 40 tirages par niveau | 150 tirages par niveau |
|---|---|---|
| CH11 formes N1–N2 sans figure | 33 → 33 | 38 → 36 ; notions complètes 3/11 → 4/11 |
| CH9 formes N1–N2 sans figure | 35 → 32 ; notions complètes 1/11 → 2/11 | 42 → 37 |

En 11e, l'indicateur bouge peu (seules homme-ombre et section-rayon sont des notions placées en 11e, et rares) ; sonde toutes
notions du profil 11e : formes N1–N2 de géométrie sans figure complète 90 → 79 (pyth ×6, pythfig, vol ×3, volcone, thales).

## Captures 360 px (tests/_shots/contenu/figures/11e/ et 9e/, non commitées)

11e : lot1 (Pythagore en situation), lot2 (prismes, patrons, boule, ombres), lot3 (hexagone, prisme sans cote vide, ombres après
retouche), lot4 (prismes à base trapézoïdale), vol10_hauteur (correctif 10e). 9e : existants (variantes figurées d'avant),
lot1, lot2–lot4 (comparer après retouches). Retouches après lecture : prisme (cote vide de FIG.prism retirée), trapèze (petite base
au-dessus de l'arête, « 3 cm » chevauchait « 2 cm »), ombres (ombre de la personne sous le sol, cote de la distance plus bas : le
rayon coupait « 2,4 m »), losange à comparer (diagonales cotées au bout de chaque diagonale, losange trop plat élargi). Restent
acceptables : boule coupée (FIG.ballCut existant, « 13 cm » touche le contour) ; parallélogramme à base décimale plus haut que large.

## Contrôle

tests/enonces.html : figs_11e (+ vol, pythfig, pyth ×6, volcone, thales) et figs_9e (+ perim, aire2, angtype, quadri, solides)
étendues : figure présente au niveau visé, cotes dans l'énoncé, jamais la réponse, FigCheck, rien au N3 (aire2 comparer N3 contrôlé
sans figure). figs_10e de nouveau verte. Références suisses : 0 notion-profil changée sur 1632 (non régénérées). Galerie relancée
(suivi/galerie/galerie_2026-12-18.html, 883 figures, 0 marquée par le robot).

## Poids (Ko gzip)

| | avant | après | plafond |
|---|---|---|---|
| 9e premier écran | 1'136 | 1'136 | 1'138 |
| 9e tous chapitres | 1'159 | 1'160 | — |
| 10e premier écran | 1'345 | 1'345 | 1'348 |
| 11e premier écran | 1'378 | 1'379 | 1'460 |
| 11e tous chapitres | 1'484 | 1'485 | 1'496 |
