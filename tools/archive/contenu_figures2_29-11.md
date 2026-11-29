# /contenu figures, lot 2 — 29.11 au soir (reste de l'audit des cas extrêmes)

Audit `python3 tools/galerie.py --suspects --seed 20261129` : **42 suspects → 0** (1'926 figures).
Planche avant / après : `~/Projets/5min2maths-presentation/controle/figures2/index.html` (10 planches PNG par famille).

## Corrigé
- Hauteur sur l'hypoténuse (GF.altitude, euclide, geocomb) : « H » au-dessus de l'hypoténuse du côté long, équerre du
  pied de l'autre côté ; pied borné entre 22 % et 78 % (schéma) ; h du côté de H ; c sur une ligne de cote.
- Cercle de Thalès (GF.diam) : étiquettes détourées (classe `f-halo`, style.css). Tangente (GF.tangent) : si P est à
  moins de 1,6 r, seul un arc du cercle est tracé (le triangle n'est plus minuscule).
- Losange (petite diagonale ≥ 0,4 × la grande) et rectangle à paver (1 : 4,2 au plus, carré « ? » ≥ 26 px) :
  « (pas à l'échelle) » quand on a ramené. Cadre : cote de la bande en travers, étiquette à droite du bord intérieur.
- Angle droit partagé : le grand angle d'abord (l'étiquette du petit évite son arc). Thalès : D et E hors de [DE].
- FIG.plot : aires coloriées sous les axes et les courbes ; noms de points hors des segments, cercles et cordes.
- Suites (uₙ et n dégagés), droite graduée (noms des axes voisins de part et d'autre), motifs (« Étape 1 » dans le
  cadre), milieux (longueurs données à l'encre), triangle quelconque (γ contre son arc, ou à côté de C si l'angle est
  étroit), pavé dans un repère (cotes hors des arêtes, trx.solid), poteaux (« câble ? » au-dessus du câble), rectangle
  découpé, apothème. GEO.lab : étiquette longue sur un côté penché écartée selon sa largeur.

## Faux positif (détecteur affiné)
- « a = ? », « c = ? » : l'inconnue est en couleur parce qu'elle est demandée, pas parce qu'un trait de sa couleur lui
  correspond → règle des cotes à l'encre (tests/figcheck.js, contrôle 5).

## Autres graines (second commit)
Graine 20261130 : 6 → 0 ; graine 20261129 toujours 0. Triangle rectangle très allongé borné (petite cathète ≥ 0,4 ×
la grande, « pas à l'échelle », sauf si un angle est donné) ; triangle quelconque : deux angles donnés chacun à son
sommet avec son arc, étiquette d'angle hors des longueurs et des noms ; FIG.plot : noms de points hors des axes, des
chiffres d'axe, des polygones, un cran plus loin si les coins sont pris ; cercle de diamètre [AB] (marge à droite) ; cube
percé (« r = » détouré sur le rayon s'il ne tient pas au bout) ; « (d) » au-dessus du quadrillage (symax) ; projeté
orthogonal confondu avec B écarté (pscal).

## Reste (sondes sur d'autres graines, 20261201–02)
- pavé dans un repère très haut (repere3d-2, a = 2) : « O » touche une diagonale rouge (coin encombré) ;
- cercle de diamètre [AB] avec A = (−1 ; 0) sur l'axe et le cercle : tous les coins pris, « A » touche le cercle.
Tests rapides : aucun échec (après build.py ; sans build, poids.py « ordre » échoue : empreinte de docs/ périmée).
