# /contenu figures — 3e et 4e Collège (11.12.2026, branche agent/figures depuis master a59fb6c)

Mission (choix de l'enseignant du 11.12) : figures de 3e et 4e Collège (profils CH grade 14 et 15, filière gymnasiale ; classes
de mesure CH14MA1/MA2, CH15MA1/MA2), selon la grille du 11.12 (géométrie : N1 tout sur la figure, N2 figure + données dans le
texte, N3 sans figure ; analytique et vecteurs : figure là où elle aide).

## Mesure avant / après (tools/figures_couv.py, suivi/figures/CH14MA1.md … CH15MA2.md)

| classe | avant | après |
|---|---|---|
| 3e (CH14MA1 = MA2) | 7 notions « es », 0/7 complètes, 50 formes N1–N2 sans figure, 0 N3 avec figure | analytique : 35/56 formes N1–N2 avec figure, 21 sans figure utile (liste SANS_UTILE), 0 à juger ; 0 N3 avec figure |
| 4e (CH15MA1 = MA2) | 1/3 complète, 18 formes N1–N2 sans figure, 4 N3 avec figure | geoesp 1/1 complète (6/6 N1, 6/6 N2), 0 N3 avec figure ; analytique 7/19 avec figure, 12 sans figure utile, 0 à juger |

Le « trou connu » (3e, géométrie dans l'espace) était surtout de la géométrie ANALYTIQUE (vecteurs, droites, plans, distances,
sphère : 7 notions) ; figures_couv les compte maintenant à part (ensemble ANA) avec la règle de la grille pour l'analytique.

## Fait

- **Repère de l'espace** `R3FIG` (src/ch3c_geo.js, paquet 14, chargé en 3e et en 4e ; pas dans figures.js, commun à toutes les
  classes, pour ne pas peser sur la 9e) : perspective cavalière (x vers l'avant, comme repere3d de 11e), à l'échelle des valeurs
  tirées, graduations, pointillés de lecture des coordonnées, points, segments, vecteurs, triangle, droite (A + t·u), plan par ses
  traces, sphère, arc d'angle ; fuyante choisie pour que deux points (ou une droite vue par la tranche) ne se confondent pas ;
  noms placés hors des traits. Branché sur 28 formes de 3e (vect3d, droite3d, plans, pscal3d, distances, sphere).
- **Repère du plan** `FIG2D` (src/ch4c_ana.js) + option `arrows` de FIG.plot (src/gen2.js, vecteurs avec pointe et nom) :
  translin (symétrie y = x, rotations, homothétie, rotation d'angle quelconque, projection sur une droite) et bases
  (composantes-plan, vers-usuelle) ; 3e : hauteur / médiatrice dans le plan (FIG.plot).
- **geoesp (4e)** : N1 aux données sur la figure (cotes du pavé, arête du cube, côté et apothème de la pyramide, arête fuyante
  de la perspective) avec question d'une ligne ; méthode retirée des figures (diagonale [AC] de la base, triangle SOM, [OA]).
- **N3 sans figure** : registres de niveau de 3e et de 4e (riche_col34.js, morceaux 14o et 15o) : une forme de géométrie (thème
  es) servie au niveau 3 perd sa figure ; la même forme la garde aux niveaux 1–2 (tronc-cone, pyramide… passent au N2 avec figure).
- Jamais la réponse : aucun point calculé n'est dessiné (milieu, image, pied, intersection, D du parallélogramme) ; pas de plan
  dessiné quand son d est la réponse ; pas de sphère quand le rayon est la réponse.
- Galerie : sections « 3e Collège » et « 4e Collège » (tests/_galerie.js, tirages avec le profil de la classe).
- Planche : `~/Projets/5min2maths-presentation/controle/figures_3e4e_11-12/index.html` (copie Dropbox), 57 formes : 44 figures
  ajoutées, 8 modifiées, 5 retirées (N3), avant / après au même tirage, 360 px, OK / À revoir. Outil : tools/planche_figures.py.

## À décider (enseignant)

1. **Liste SANS_UTILE** (tools/figures_couv.py) : 34 formes N1–N2 d'analytique jugées sans figure utile (paramètre inconnu,
   équation à décoder, la figure donnerait la réponse, deux plans illisibles, calcul matriciel). À confirmer ou à corriger.
2. **posrel droite-plan** : figure essayée puis retirée (le triangle des traces du plan trompe : l'intersection tombe souvent hors
   du triangle). Garder sans figure ?
3. **translin colonnes** : dessiner les images de (1 ; 0) et (0 ; 1) montrerait la construction (méthode) : laissé sans figure.
4. **geoesp N1 à deux étapes** : diag-pave (Pythagore deux fois) et vol-pyr-apotheme (hauteur par Pythagore puis volume) sont
   des N2 selon la règle « mesures » de la grille ; non déplacés (hors mission figures).
5. Les figures d'analytique reprennent les coordonnées du texte (noms seuls sur la figure) : pour l'analytique, la grille ne demande
   pas les données sur la figure ; dire si les coordonnées doivent aussi y figurer (risque d'étiquettes longues à 360 px).

## Mesures et tests

- Sonde de difficulté (tools/difficulte.py, n = 8) : 3e 3/25 notions conformes, 4e 4/19 (pas de mesure d'avant comparable dans
  suivi/) ; geoesp N1 / N2 / N3 estimés 2,1 / 2,6 / 2,9 (montent). Les figures ne changent pas les niveaux, sauf geoesp (énoncés
  N1 raccourcis, données sur la figure).
- Poids : page poids verte, aucun plafond touché ni relevé ; 9e 1'112 Ko gzip au premier écran (seul ajout commun : option
  arrows de FIG.plot, quelques centaines d'octets) ; 3e 1'677, 4e 1'801.
- Empreinte suisse régénérée (tools/suisse_ref.py) : 1 notion-profil changée sur 1'632 (15college|geoesp, énoncés N1).
- Pages ciblées : suisse, separation, poids, trous, vraisemblance, enonces, ref_matu, college34c, college34, niveau34,
  act_col34b, act_col34, difficulte, gallery : aucun échec. Galerie complète (tools/galerie.py --n 1) : 666 figures, 0 erreur,
  sections 3e et 4e Collège présentes. tools/test_nom.py : ok.
- Suite complète (124 pages, une fois) : 2 échecs, aucun dû à ce lot : plusdefi (« fort : 1256 → 1265 », identique sur master
  a59fb6c, vérifié dans un worktree temporaire) ; parcours#section=nickel10_ch7 (litelab de 10e, comptes de formes sur 80
  tirages) : vert relancé seul sur la branche et sur master — instable dans la série complète.
- Point 7 (10e) non traité : les formes de 10e sans figure sont surtout tirées par B(…) de riche_10.js depuis des générateurs
  communs (une figure s'y ajoute dans le générateur d'origine, partagé avec d'autres classes) ou sont des questions de
  vocabulaire où la figure donnerait la réponse (hypoténuse, angle droit) ; à reprendre dans une session dédiée.
