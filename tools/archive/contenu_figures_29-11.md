# /contenu figures — 29.11 (commentaires de l'auteur : volcone-2-lx6, trigcercle-2-zgf)

## Cause
La galerie montrait UN tirage par figure ; l'app dessine à l'échelle des valeurs tirées (cône h = 8, r = 15 → galette,
« r = 15 » sous l'ellipse). Cercle trigonométrique : axes tracés avant le disque opaque (cachés), « 60° » posé sur le
pointillé vertical.

## Corrigé (src/figures.js, gen2.js, geo.js, trx.js)
- cône (h/r 0,7–2,5, étiquettes sur leurs segments, génératrice sur le flanc, cote de hauteur), cylindre (idem), boule,
  demi-boule, cornet, cube percé, silo, prisme, façade / solide composé ;
- cercle trigonométrique et cercle + droite : axes visibles avec flèches, étiquette d'angle placée hors des traits ;
- angle au centre / inscrit, secteur étroit, triangle rectangle à angle aigu, angles de geo.js (segments, arcs, étiquettes),
  noms des sommets des solides en perspective (trx.js).

## Audit
- tests/figcheck.js : FigCheck.check(svg) (NaN, hors cadre, superposées, coupée par un trait, trait masqué, cote loin de
  son trait, proportions des solides), FigCheck.extreme (tirage aux bornes), FigCheck.sweeps (balayage).
- tests/questions.html#section=figs_extremes (ÉCHEC si défaut dans la famille solides / angles) ; tests/bot.html (robot) ;
  python3 tools/galerie.py --suspects [--n 6] [--only …] → suivi/galerie/suspects.html.
- Bilan : 1'924 figures, 197 suspectes → 42, famille solides / angles sans défaut. Liste des restes : tools/ETAT.md.
