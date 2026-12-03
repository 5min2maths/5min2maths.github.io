# /contenu — 03.12.2026 : commentaires du 02.12 et 2e Collège « prête pour le test » (branche `agent/contenu`)

Aucune donnée d'élève lue. Sources (données) : `tools/niveau_2c.md` (étalons des épreuves regroupées 2MA1 / 2MA2, brochure
2MA, Sésamath Ma2), référentiel du Collège (`REF_MATU`, objectifs 2.AL / 2.FO / 2.GE).

## A. Commentaires de l'auteur du 02.12 (lignes ajoutées à `tools/commentaires_traites.txt`)

| Code | Commentaire | Fait |
|---|---|---|
| litconv-2-8qc | tirets pris pour des « moins » | propositions numérotées « 1) », « 2) »… au lieu de « 1 — » (perco.js, riche_9.js, riche_10.js ; test parcours niv10 adapté) |
| eq1-3-viz | équation sur une seule ligne | « Résous l'équation : » puis l'équation seule sur sa ligne (forme paren3, variantes.js) |
| syslin-1-vy8 | pas de calcul accepté | `syslin` dans `CALC_NON` (src/engine.js) : résultat seul |
| cur-peinture-9zt | mettre le plafond | murs + plafond, choix du pari centrés sur la réponse (curieux.js) |
| appllin-4-1 | afficher une matrice | matrice en `pmatrix` dans l'énoncé et le corrigé (défis appllin et matrices, ch4c_ana.js) ; pas un problème de rendu de l'app |
| statdesc-2-9wq | x barre mal centré | caractère combinant « x̄ » remplacé par `\bar{x}` (indice, leçon), surligné en HTML dans la manipulation, « moyenne » sur la figure SVG |

## B. 2e Collège « prête pour le test »

Mécanisme (celui de la 1re) : morceau `// @paquet 13o` à la fin de `src/riche_2c.js` (paquet « 13o » = 2e Collège seule,
`build.py` SEULS + CLASSES["13"]) ; une entrée VARX par notion et niveau, `f.co = [13]`, `f.only` ; `PRET13` dans
`Engine.make` (ni UPC ni UP2 en 2e pour ces notions : droitesinter était dans UPC) ; TECH et COMPS de 2e par accesseurs
(profil de 2e seulement). Formes existantes reprises par leur ctx (`old`) ou, sans ctx, reconnues à leur énoncé et
étiquetées (`oldT`) ; toujours des COPIES (une forme partagée ne reçoit jamais de co ni de ctx de 2e).
Objectifs du référentiel : formes de chaque objectif listées dans `src/ref_formes.js` (MATU 2.*) et rattachements « @niveau »
remplacés par la notion entière (LIENS) quand la technique se retrouve à plusieurs niveaux ; 2.FO.03b (graphe de f⁻¹)
a désormais des questions (2e : 72 objectifs avec questions sur 78, avant 71).

| Ch. | Notions | Formes nouvelles |
|---|---|---|
| 1. Équations cartésiennes | cart, droites, cercle, droitesinter, cercletan | 30 (périmètre, nature d'un triangle, centre de gravité et sommet par G, distance donnée, droite par deux points, perpendiculaire à une cartésienne, droites concourantes, équation développée, position d'un point / d'une droite, intersection E1.3, cercle par trois points, tangent à un axe, médiane, orthocentre, centre du cercle circonscrit, parallèles avec paramètre, tangente en un point, rayon tangent à une droite oblique E1.4, cercle tangent aux deux axes) |
| 3. Fonctions polynomiales | polydiv, polyfact, polyexpr, ineqpoly, ineqgraph | 26 (racine parmi quatre, division par x² + k, quotient et reste, division par un trinôme, reste d'une grande puissance, deux restes → a ; b, division par 2x − 1, mise en évidence, produit nul, bicarrées (t < 0 écarté), x⁶ en x³, factorisation complète, degré 4 à racine fractionnaire E3.2, facteur sans zéro, comportement à l'infini, signe sur un intervalle, deux conditions, différence de carrés, cinq facteurs E3.4) ; ineqgraph : formes graphiques réparties (pas de forme nouvelle) |
| 4. Fonctions rationnelles | fracrat, eqrat, ineqfrac, homog, valint, fracetage, probrat, homogrec | 45 (produit / quotient / somme de fractions, solution étrangère E4.1, quotient de trinômes E4.2, domaine d'une racine, zéro / axes / centre / forme k + c/(x − h) / paramètres d'une homographique E4.3, valeurs interdites avec paramètre et quotient de fractions, fractions à étages et emboîtées, robinets et bonde, vitesse moyenne, courant, mélanges, prix unitaire, temps gagné, réciproque générale, points fixes) |
| 5. Exponentielles | expo, modexp, expfrac | 23 (deux bases E5.1, somme de puissances, changement de variable, inéquation, taux sur deux ans, demi-vie, durée de la moitié, deux placements, puissances rationnelles, quotient de racines E5.3, x^(p/q) = a) |
| 6. Composition et réciproque | recip, absval, morceaux, compo, bijection, decomp | 30 (réciproque d'une affine fractionnaire, racine, (f∘g)⁻¹, point de f⁻¹, vérifier par composition, f par deux points de f⁻¹, sans valeur absolue, |x² − k| = c, somme de valeurs absolues, trois morceaux, continuité à deux paramètres, domaine, équation, f∘g = g∘f, injective, ensemble image, parabole vers le bas E6.2, ordre de composition, trois fonctions, maximum par décomposition) |
| 7. Logarithmes | log, logbase | 18 (log de fractions et racines, propriétés, log(a²/√b), équation logarithmique E7.1, aˣ⁺ᵏ = bˣ E7.3, bases inverses, √b, chaîne, base < 1, somme de bases) |
| 8. Triangle quelconque | sinlaw, triaire | 10 (cosinus exact, angle exact, cas ambigu E8.1, angle obtus, deux visées E8.2, médiane, côté depuis l'aire, losange, aire par trois côtés) |
| 9. Fonctions trigonométriques | trigfn, trigcercle, trigeq, trigassoc, trigeq2 | 14 (zéro en radians E9.1, b par la période E9.2, maximum avec a < 0, longueur d'arc, angle ramené à [0 ; 2π[, sin(x + c) = 1, deux tours, sin(3x) = k, angles associés en radians, valeur d'un modèle) |
| 10. Géométrie vectorielle | vecteurs | 3 (combinaison, orthogonalité E10.3, norme donnée) |

Aussi : `ineqpoly` « (x)^2 » → « x^2 » (ch2c.js) ; corrigé de divisible-deg2 donne a et b.

Chaque niveau : ≥ 3 techniques et ≥ 4 formes, toutes `co [13]` ; toutes les formes de TECH servies ; chaque technique a une
question au test complet ; aucune forme de 2e servie en 1re ou en 3e (`chapPret13`). Corrigés contrôlés par
`corrige_valeur#jeu=c13` (nouveau jeu, profil de 2e, PRET13 : 3'330 questions, 0 écart, contre-épreuve 93,5 %).

## Planches 360 px (formes nouvelles, une capture chacune)
`~/Projets/5min2maths-presentation/controle/{equations_cartesiennes,polynomiales,rationnelles,exponentielles,composition,logarithmes,triangle_quelconque,fonctions_trigo,vecteurs}_2c/index.html`

## À décider
1. Chapitre 2 « Raisonner en géométrie » : toujours vide (décision du 24.11 en attente).
2. ineqgraph : faute de nouvelles formes graphiques, des formes reviennent à deux niveaux voisins (entiers N1–N2,
   racine-double et trois intersections N2–N3). Écrire de nouveaux graphes ?
3. Radians : quelques formes en radians ajoutées (zéro, période, tours, arc, angles associés) ; trigeq et trigeq2 restent en
   degrés. Passer les niveaux 2–3 en radians comme les épreuves ?
4. Les tarifs (taxi, forfait…) de morceaux restent au niveau 1–2 de 2e (contextes de 11e) : les garder ?
5. absval de 2e : les formes de 9e–10e (distance sur une droite graduée, altitude, température) ne sont plus servies en 2e.
