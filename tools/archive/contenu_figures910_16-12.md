# /contenu figures 9e et 10e — 16.12.2026

Sonde non commitée `tests/_fig.html#g=…` : pour chaque notion de l'année × niveau, formes dont l'énoncé est géométrique
(mots-clés) et qui sortent sans figure dans plus de la moitié des tirages, classées par part de tirage. Captures 360 px :
`tests/_shots/contenu/figures/` (page `tests/_cap10.html#g=…&q=id:niveau:forme,…`).

Règle suivie (grille de difficulté) : **N1 seulement** (au N1, tout sur la figure ; N2 = données dans le texte ; N3 sans
figure). Cotes = nombres de l'énoncé, l'inconnue en « ? », jamais la réponse. Figures construites avec les outils
existants (GEO, GF, FIG), sans nouvelle fonction dans `src/figures.js` (poids).

## 9e (14 formes de N1, fin de `src/riche_9.js`, morceau 9s)

aire1 (tri-rect, tri-hauteur, tri-moitie, erreur), aire2 (para-hauteur, tri-piege : base, autre côté et hauteur
cotés), aire3 (trapeze-decoupe, découpe en pointillé), angtri (isocele, sommet, rect-aigu), angtype (droit partagé),
perim (colle : carrés dessinés, erreur), volpave (pave-hauteur, « h = ? »). Triangle isocèle : schéma (angle au sommet
dessiné à au moins 76° pour que les étiquettes tiennent).

## 10e (10 formes de N1, fin de `src/riche_10.js`, morceau 10s, profil de 10e seulement)

voldecomp (coin : FIG.solComp ; rangement), vol (cyl-base-h, cubes-unite), grandmanq (r-perim, carre-cote), racenc
(cote-carre), disque (c-diam), airelat (lat-cube), decmul (aire).

## 11e : non fait

Marge 11e (tous chapitres) de 1,8 Ko et pas de morceau réservé à la 11e : candidats relevés (N1) airepyr face et
tot-lat, volcone pyr-base, vol prisme-base, probeq2 aire-perimetre. pythrec somme / direct volontairement sans figure
(un triangle à l'échelle donnerait la réponse).

## Poids (gzip)

| | avant (après audits 9e–10e) | après figures | plafond |
|---|---|---|---|
| 9e | 1'136,49 | 1'137,56 | 1'138 |
| 10e | 1'343,15 | 1'343,78 | 1'348 |
| 11e tous chapitres vus | 1'494,19 | 1'494,19 | 1'496 |

## Décisions pour l'enseignant

1. 9e à 0,44 Ko du plafond : plus rien ne peut entrer en 9e sans allègement (/entretien).
2. N2 sans figure (cerf-volant, fanions, tri-hauteur N2…) : laissé ainsi selon la grille ; à rouvrir si les élèves
   bloquent.
