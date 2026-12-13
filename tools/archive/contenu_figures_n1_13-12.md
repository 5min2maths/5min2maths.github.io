# /contenu figures — formes N1 de géométrie sans figure (13.12 soir, agent/contenu2)

Source : `suivi/scans/2026-12-13_geometrie_sans_figure.tsv` (sonde `tests/_sansfig2.html`), 82 formes N1 sur 194 N1–N2.
Règle (grille validée) : N1 = tout sur la figure ; N2 = données dans le texte (figure permise) ; N3 = sans figure (croquis).
Figures **utiles seulement** (MUST 8, décision du 11.12) ; jamais la réponse sur la figure.

## Ampleur

**82 formes N1 triées : 38 figurées, 32 sans besoin de figure, 12 laissées pour plus tard.**
Suisse 28 (12 figurées, 16 sans) ; France 54 (26 figurées, 16 sans, 12 plus tard).

Contrôle (sonde `tests/_figN1.html`, gitignorée) : figure sur 100 % des tirages N1 des 38 formes ; **aucune figure servie au N3**
(4 formes servies aussi au N3 en France : figure retirée à cet endroit par `sansFig`, `src/fr_act.js`) ; aucune étiquette
« ? » à la place d'une donnée. Les seules coïncidences « réponse = une donnée de la figure » sont mathématiques
(MB = MA sur la médiatrice, NC = AN quand le rapport vaut 1/2, aire = base sur 2 tirages sur 131).

## Figurées (38)

| Classe | Notion | Forme | Figure |
|---|---|---|---|
| 9e | angtype | bissectrice (N1, N2) | `GF.bisect` : angle coté, bissectrice en pointillé, « ? » sur une moitié |
| 9e | angtype | bissectrice-inverse (N1, N2) | `GF.bisect` : deux moitiés cotées, « ? » sur l'angle entier |
| 9e | angtype | med-distance | `GF.medi` : [AB] coté, médiatrice (équerre), M, MA coté, « ? » sur MB |
| 9e | angtype | mediatrice-perimetre (N1, N2) | `GF.medi` : MA et AB cotés |
| 9e | angtype | med-milieu (N1, N2) | `GF.medi` sans M : AB ou IA coté, « ? » sur IB ou AB |
| 9e | quadri | para-cote (N1, N2) | `GF.paraAngles` nommé, AB coté, « ? » sur BC ; tirage borné (BC entre 0,35 et 1,5 × AB) pour dessiner à l'échelle |
| 9e | quadri | angle-voisin | `GF.paraAngles` nommé, angle A coté, « ? » en B ou en C |
| 10e | pyth | egalite (QCM) | triangle rectangle nommé, équerre au bon sommet, sans longueur |
| 11e | probeq | isocele | `GF.isoH` sans hauteur, base cotée, « ? » sur AB |
| 1C (et 9e N2) | angtri | exterieur | `GF.extAngle` : A et B cotés, [BC] prolongé, « ? » sur l'angle extérieur |
| 1C (et 11e N2) | pyth | cath-exact | triangle rectangle RST, RS et RT cotés, « ? » sur ST |
| 1C (N1–N2) | droitesrem | hauteur-angle | `GF.heightC` : angles A et B cotés, hauteur [CH], « ? » sur ACH |
| 6e | mediatrice | somme | `medFig` existante (fr_fin.js) |
| 6e | bissec6 | moitie, double | `GF.bisect` avec noms x, y, z |
| 5e | bissec6 | isocele | `GF.isoBis` : angles à la base cotés, bissectrice, « ? » |
| 5e | quadri | para-angle-oppose | `GF.paraAngles` nommé |
| 5e | quadri | para-diag | `GF.diagQuad` : diagonales, O, « AC = … » sous la figure, « ? » sur AO |
| 4e | quadri | rect-diag5 | `GF.diagQuad` rectangle, « ? » sur OB (retirée au N3) |
| 5e | hauteurs5 | rectangle-hauteurs, angle-hauteur, aire, hauteur-depuis-aire | `GF.rightTri`, `GF.footH`, `GF.triH` (hauteur dessinée sans rapport avec la réponse pour hauteur-depuis-aire) |
| 4e | cos4e | rapport, angle, cos-60, hypotenuse, adjacent, quel-rapport | `GF.rightTri` avec angle marqué |
| 4e | thales4e | AN, MB, MN, rapport | `GF.thales` avec M, N (nouvelles options nD, nE, ABleft) |
| 3e | thales4e | NC | idem (retirée au N2–N3 où la forme est resservie) |
| 3e | pyth | hyp-arrondi, cath-arrondi | `GF.rightTri` (retirée au N3) |
| 3e | trigo | nommer (QCM) | triangle rectangle nommé, angle marqué |
| 3e | autodnb | pythagore | `GF.rightTri` |

## Sans besoin de figure (32)

- QCM de cours, définition ou propriété (la figure donnerait la réponse ou n'apporte rien) : 9e med-propriete, med-definition ;
  11e pythrec quel-theoreme ; 5e mediatrice circonscrit-concours, hauteurs5 definition-hauteur ; 1C implication sens-pythagore.
- La figure donnerait la réponse : 10e pyth hyp-nom, angle-droit (l'équerre est la réponse) ; 4e thales4e reciproque (une figure
  suggère le parallélisme) ; 3e rotation rot-equilateral (le triangle équilatéral est la réponse).
- Conservation par une isométrie ou un agrandissement (rien à se représenter, deux figures identiques) : 9e isom conserve-angle,
  conserve-perimetre ; 10e agrand angle ; 6e symax conserve-angle, conserve-longueur ; 5e symetries demi-tour-longueur ;
  4e symetries demi-tour-angle ; 3e rotation rot-conserve ; 1C simil hom-longueur (rapport appliqué).
- Construction décrite en mots : 10e polyreg rapporteur, carre-inscrit, hexagone-compas.
- Relations entre angles en mots, à mettre en équation : 1C probeq angles ; 5e angtri double2.
- Lecture de graduation : 5e angtype rapporteur-erreur.
- Analytique (jamais de figure, décision du 11.12) : 2C cart cart-n2-0, droitesinter perp-pente ; 5e repere milieu ;
  2de cart v27-cart-inv, droites para-secantes10, parallele-qcm, deux-points10.

## Laissées pour plus tard (12, France)

6e angtype rapporteur-lecture (dessin de rapporteur) ; 6e mediatrice circonscrit-somme, circonscrit-diametre (cercle circonscrit) ;
6e bissec6 ecart-bissectrice (`GF.bisect` a déjà l'option `split`, à brancher avec les noms t) ; 5e bissec6 angle-plat ;
4e pythrec etagere ; 4e thales4e egalites (noms A, B, C variables : `GF.thales` ne renomme que D et E) ;
4e hauteurs5 deux-hauteurs, obtus ; 3e thales4e chevalet, charpente, echelle-double (situations à dessiner).

## Fichiers

- `src/geo.js` : nouvelles figures `GF.extAngle`, `bisect`, `medi`, `heightC`, `diagQuad`, `triH`, `isoBis` ; options
  `paraAngles` (names, lbc, lc), `isoH` (noH, ll), `thales` (nD, nE, ABleft). Les figures de géométrie vivent dans `geo.js`
  (constructeur GEO), pas dans `figures.js`.
- Branchements : riche_9.js, riche_10.js, ch1c_eq.js, ch1c_geo.js, ch11_gm.js, riche_1c.js (Suisse) ; fr_3e.js, fr_act.js,
  fr_trous.js, fr_fin.js (France).
- Captures 360 px : `tests/_shots/contenu/figures/` (3 tirages par forme) ; planche
  `~/Projets/5min2maths-presentation/controle/figures_n1_13-12/index.html`.

## Remarques

- `tests/suisse_ref.js` était déjà périmée sur a96a20c (37 notions-profils 12college changées avant ce lot) ; régénérée ici
  (+ 9college|quadri, tirage de para-cote borné).
- Figures « (pas à l'échelle) » : comportement existant de `GF.rightTri` quand une cathète est < 0,4 × l'autre.
- Cas limite à décider : 10e angtri, niveau 3 demandé → l'engine sert parfois (8 fois sur 1 500 tirages, probablement quand le
  pool du N3 est épuisé par l'anti-répétition) une question de code « angtri-2-… » avec d = 3 : l'angle extérieur arrive alors
  avec sa figure. Non corrigé (cela relève de l'engine, pas du générateur).
- Tests : test, enonces, ecrans, entete_360, recalcul, recalcul_fr, separation, ref_co, suisse, france, frcollege, catalogue → 16 pages,
  aucun échec. galerie --suspects : 2/102 suspectes (isoBis à 80°) → corrigé, 0. Galerie complète régénérée (875 figures). Poids :
  aucun dépassement signalé.
