# /contenu figures 10e (suite) — 17.12 nuit (MUST 8, branche agent/entretien-fig10)

Suite des figures de 10e du jour (tools/archive/contenu_17-12_jour.md, § 3). Sonde non commitée (tirages notion × niveau × forme
au profil 10e, 80 tirages par niveau) : formes N1–N2 sans figure de géométrie, mesures et fonctions, classées par fréquence de
tirage ; figure ajoutée seulement là où elle aide à se représenter la situation. Mêmes règles : cotes = nombres de l'énoncé avec
leur unité, inconnue en « ? », la valeur cherchée sert seulement aux proportions (jamais écrite), N3 sans figure, 10e seulement.

## Code

Nouveau bloc à la fin de src/riche_10.js (morceau 10s), même habillage que les blocs du 16.12 et du 17.12 jour. Petits outils
locaux : `prisme` (prisme convexe en perspective cavalière : enveloppe convexe + faces latérales visibles + face proche ; arêtes
courbes sans trait), `pave`, profil de pente, roue / polygone inscrit et ses rayons, carrés construits sur les côtés d'un
triangle rectangle. Outils existants réutilisés : GF.rightTri, GF.losange, FIG.box (face + diagonale), FIG.squareDisk.
Aucun changement dans src/figures.js ni src/geo.js.

## 30 formes équipées (fréquence /80 tirages par niveau entre parenthèses)

| notion | forme (niveau) | figure |
|---|---|---|
| pente | toboggan (21, N1), pente-route (21, N1), denivele (21, N1), rampe (15, N2), descente (15, N2), horiz-simple (10, N2), chemin (9, N2), gravir (8, N2) | profil : distance horizontale, dénivelé, route en trait épais avec « pente : 13 % » ou « pente : ? » ; dénivelé grossi, « (pas à l'échelle) » ; descente / toboggan vers la droite |
| polyreg | rapporteur (22, N1), roue (13, N1) | polygone inscrit et ses rayons / roue à n rayons, angle « ? » entre deux rayons voisins |
| voldecomp | accoles (16, N1), maison (10, N2), escalier (9, N2), trou (5, N2), boite-aux-lettres (5, N2), piscine-l (3, N2) | solides en perspective cavalière cotés (deux pavés, pavé + toit en prisme, 3 marches, bloc percé de haut en bas, pavé + demi-cylindre, L vu de dessus + profondeur) |
| vol | base-h (16, N1), hauteur-simple (5, N2) | prisme (base pentagonale) ou cylindre debout : aire de la base écrite dans la base, hauteur cotée (« h = ? »), volume écrit |
| rotation | rot-mesures (14, N1), eolienne (8, N2), petite (6, N1) | triangle et son image (angle BOB' « ? ») ou OA / OA' ; éolienne : pale de départ et place d'arrivée, arc « ? » ; horloge : petite aiguille avant / après |
| airelat | crayon (11, N2) | prisme hexagonal couché (« pas à l'échelle » si allongé) |
| pythfig | armoire (6, N2), poutre (5, N2), losange-vitrail (2, N2) | face 220 × 65 et diagonale « ? » ; triangle isocèle poutre / câble / anneau, hauteur « ? », longueur totale du câble en légende ; losange coté |
| pyth | aires-carres (6, N2), aires-cathete (3, N2), mat (1, N2), cerfvolant (1, N2) | carrés sur les côtés (aires écrites, « ? » sur le cherché) ; triangles rectangles cotés |
| disque | coins (2, N2) | disque inscrit dans le carré, coins teintés |

## Laissées sans figure, et pourquoi

- La figure donnerait ou trancherait la réponse : polyreg construire (le côté = le rayon se voit), carre-inscrit, hexagone-compas,
  triangle-un-sur-deux, n-centre (on compterait les côtés), possible ; pyth hyp-longueurs, angle-droit, hyp-unites (le plus long
  côté / l'angle droit se verrait) ; rotation aiguille-inverse (l'aiguille tracée donne les minutes), identifier, erreur-sens,
  demi-tour-centre, v27-rot-horaire (repère : on lirait l'image ; analytique exclue) ; pente comparer (à l'échelle on verrait la plus
  raide, pas à l'échelle ce serait trompeur) ; repere longueur / milieu (on compterait les carreaux) ; affine tracer.
- QCM de formules, de vocabulaire ou de propriétés : vol formule-vol, disque formule-*, airelat lat-formule / formule-cyl, pyth quand,
  hyp-nom, hyp-propriete, quelle-operation, erreur ; rotation rot-proprietes, rot-180-sym, rot-sens, rot-tours ; tabval sens-parabole, forme-graphe.
- Calcul pur ou situation sans forme à dessiner : disque rayon-aire, rayon, a-perim, c-inverse, a-double, sect-part, erreur ;
  voldecomp cuve-frac, cubes (14 cubes collés sans disposition donnée : un dessin inventerait une forme), pluie (conversion) ;
  pente erreur-km (l'erreur est une conversion 1 km = 1'000 m) ; disque demi-cercle, arc-horloge (1 tirage sur 80, plus tard).
- Fonctions et échelles : tabval, affine (images, antécédents, taxi, vélo), eqverif, echelle (plan, carte, maquette) : calculs ou
  proportions, une figure n'aide pas ; vitesse (25 formes, grandeur quotient, figure non attendue).
- rotation aiguille : figure seulement pour les minutes multiples de 5 (inchangé).

## Couverture (tools/figures_couv.py CH10 --n 40)

Formes N1–N2 de géométrie sans figure **56 → 39** ; notions complètes **1/9 → 2/9** (voldecomp s'ajoute à grandmanq).
Les 8 formes de pente (thème fonctions) ne comptent pas dans cet indicateur. Le chiffre de 76 cité au départ ne se retrouve pas à 12, 40 ou 80 tirages par niveau ;
mesure de référence ici : 40 tirages par niveau, avant = 56.

## Captures 360 px (tests/_shots/contenu/figures/10e/, non commitées)

pente.png (8 profils), solides.png (accolés, trou, escalier, maison, boîte aux lettres, piscine), solides2.png (prisme et cylindre
debout, crayon, poutre, armoire, losange), angles_pyth.png (rotations, éolienne, horloge, roue, rapporteur, carrés, mât, cerf-volant,
coins), lot3.png / lot4.png (après retouches). Retouches après lecture : « 2 m » du toit à gauche du pointillé (coupé par le pan),
« ? » de l'éolienne au milieu d'un secteur (coupé par une pale quand le nombre de crans est pair), aire d'un petit carré écrite
dehors (« 25 cm² » débordait), carrés bordés (trop pâles). Restent acceptables mais serrés : escalier « 10 cm » dans la marche basse ;
le trou du bloc est petit (cote en légende avec trait de rappel).

## Correctif en passant

grandmanq N3 para-meme-aire (src/variantes.js) : hauteur = c² : b pouvait être périodique (5² : 9 = 2,777…, aucun arrondi demandé) ;
tirage gardé seulement si la hauteur est entière ou au dixième (b = 4, 6, 8, 9, 12 ; 9 : 6, 13,5 …).

## Contrôle

tests/enonces.html, section figs_10e étendue aux 30 formes (+ notion pente) : figure présente aux N1–N2 en 10e, cotes dans l'énoncé,
jamais la réponse, FigCheck, aucune figure ajoutée au N3 ni hors 10e.

## Poids, références, suite

10e premier écran 1'340 → 1'344 Ko gzip (plafond 1'348 ; mesure avant / après sur la même base) ; 9e 1'135, 11e 1'376 inchangés.
tests/suisse_ref.js régénéré : 10 notions-profils changées sur 1632, toutes grandmanq (correctif para-meme-aire), voulues ; les figures
ne changent pas la référence. Galerie relancée (suivi/galerie/galerie_2026-12-18.html, 883 figures ; suspects 0 sur 127 pour les
notions touchées). Suite complète 131 pages VERTE après rebase sur master d9188de7.
