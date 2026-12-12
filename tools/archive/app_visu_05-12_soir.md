# /app 05.12 (soir) — visualisations validées par l'enseignant le 05.12

Mission : construire les idées validées le 05.12 et pas encore faites (tools/visualisations.md, « Validées le 05.12 »),
11e d'abord, et vérifier les quatre « déjà faites ». Code : `src/visu.js`, bloc « 05.12 soir » en fin de fichier (paquet
« v », chargé à la demande) ; aucune règle CSS ajoutée (styles en ligne). L'élève MANIPULE (boutons, curseur, toucher,
poignées) ; pas de ▶ ; une phrase-titre par visualisation. Une visualisation par commit (branche agent/app).

## Les huit faites

| N° | Lien | Phrase-titre | Manipulation | Leçons | Commit |
|---|---|---|---|---|---|
| 12 | #v-paralleles | Avec deux parallèles, la sécante fait des angles jumeaux : alternes-internes et correspondants ont toujours la même mesure. | sécante à tourner (curseur, poignée dorée) ; modes Alternes-internes / Correspondants / Tous ; toucher un angle → son jumeau s'allume, même mesure ; « Pencher d₂ » → plus de jumeaux | angles (11e, Collège, MP) | 8009017 |
| 17 | #v-film | Multiplier par un négatif, c'est renverser : la marche (vers la gauche) ou le film (à l'envers). Deux renversements, et on revient à l'endroit. | marche → / ←, film endroit / envers, « ▶ Projeter » ; il regarde toujours dans le sens de SA marche (à l'envers, on le voit reculer) ; tableau des signes rempli au fil des cas ; 🎲 | rel (choix après « Tir à la corde ») | f6186af |
| 20 | #v-rubans | Diviser par une fraction, c'est compter combien de morceaux de cette taille il y a dans le ruban. | « ✂ Couper » (ou toucher le ruban) : 2 ÷ 1/4 = 8, 2 ÷ 2/3 = 3, 3 ÷ 3/4 = 4, 2 ÷ 3/4 = 8/3 (morceau partiel) ; compter les 1/q puis grouper par p = multiplier par l'inverse | fracmul | cf32f12 |
| 11 | #v-roue | Une roue qui fait un tour avance de son périmètre : un peu plus de 3 diamètres. Ce nombre, c'est π. | roue peinte (60 ou 40 cm), curseur ou roue à glisser ; la peinture se dépose sur un sol gradué en diamètres ; un tour = 3 d + un petit bout, ≈ 3,14 | disque (« Périmètre (roue) » puis « Aire (parts) ») | 7f15aa8 |
| 14 | #v-calque | Une rotation, c'est un papier calque qui tourne autour d'une punaise : chaque point tourne autour du centre O, du même angle. | « Décalquer », « Planter la punaise en O », tourner (curseur ou doigt) ; arc A → A', OA = OA', angle signé ; punaise à côté ou au pied du drapeau ; sans punaise : refus | rotation (isom : pas de leçon active) | 21086ad |
| 15 | #v-taxi | Le compteur du taxi est une fonction affine : la prise en charge, c'est l'ordonnée à l'origine ; le prix au km, c'est la pente. | « Roule » (km), « Prise en charge », « Prix au km » ; compteur, point et droite, marche +1 km → +a | affine (« Taxi » puis « Escalier ») | 2d77a74 |
| 18 | #v-pctsucc | Un pourcentage se calcule toujours sur le montant du moment : après une hausse puis une baisse du même pourcentage, on ne revient pas au départ. | hausse et baisse dans l'ordre choisi : 150 → 180 → 144 ou 150 → 120 → 144 ; × 0,96 ; curseur 10 à 50 % (de 10 en 10) | pctvar | a8fb1e5 |
| 19 | #v-equilibre | La moyenne est le point d'équilibre : posée sur la moyenne, la règle tient en équilibre, les écarts à gauche et à droite se compensent. | pivot à déplacer (curseur, triangle) ; la règle penche ; équilibre en 6 pour 3, 4, 4, 9, 10 ; toucher la règle : + un cube, toucher une pile : − un cube | diagr (9e–10e), stats (MP), statdesc (4e Collège) | 187a4f6 |

N° 19 : la mission disait « seulement si une notion de statistiques existe pour une classe » : **elle existe au CO**,
`diagr` « Diagrammes et moyennes » (9e, reprise en 10e, leçon active avec Devine « moyenne de 6 ; 6 ; 3 »). La note de
tools/visualisations.md (« pas de notion de statistiques au CO ») était fausse. La médiane (« élèves rangés par taille »)
n'est pas faite (stats MP en suspens).

Valeurs jamais celles des Devine / défis : angles 58° (leçon : 70°) ; rel (−3)(−4) exclu ; fracmul 3/4 ÷ 1/8 et 2/3 ÷ 4/9
exclus ; roue 60 et 40 cm (leçon : 70 cm, rayon 6) ; rotation sans cible (défis 90°, −60°, −120°) ; taxi 6 CHF + 2,50 CHF/km
(défis : pentes 2, 3, −0,5) ; pctvar 150 CHF, 20 % (Devine 10 %, défis 80, 50, 40) ; moyenne 3, 4, 4, 9, 10.

## Les quatre « déjà faites » (vérifiées)
- n° 8 **#v-agrand** : couvre l'idée (k = 2 : pavé quadrillé, 2 × 2 × 2 = 8 petits pavés ; aires × k², volumes × k³). Rien à changer.
- n° 9 **#v-pyrcube** : couvre le ⅓ (3 pyramides remplissent le cube) ; le versement est dans #v-archimede (cône → cylindre).
  « Sable versé 3 fois dans un prisme » non fait : pas nécessaire.
- n° 10 **#v-disque** : couvre exactement l'idée (parts tête-bêche → πr × r).
- n° 16 **#v-pente** : l'escalier oui, mais pas de curseurs m et p. Ils sont dans #v-taxi, proposé avant l'escalier dans la leçon
  affine : ajustement jugé inutile (si l'enseignant le veut quand même : un mode « À toi » avec deux curseurs, ≈ 15 lignes).

## Bug trouvé et corrigé : texte invisible dans les SVG (typographie du 05.12)
`nobrPunct` (src/app.js, commits typographie du 05.12, non publiés) entourait « mot : » d'un `<span>` HTML, y compris dans les
`<text>` des SVG : un élément HTML dans un `<text>` n'est pas dessiné → l'étiquette disparaît après la mise en forme
(« arbre : ? m » de #v-ombre, « f ∘ g : g d'abord » (act_2c), « → en haut à droite : … » (act_col34)…). Les tests ne le
voyaient pas (textContent inchangé). Corrigé : jamais dans un `svg` (commit dc5cef2), test ajouté (#v-ombre après la mise en forme).

## Pour /entretien : faux vert de run_tests.sh
Une erreur de syntaxe dans le script d'une page de test (ici `const PA` déclaré deux fois dans tests/visu.html) empêche
`Lot.lance()` : la page n'écrit aucun résultat, et run_tests.sh la compte « ok (page d'aperçu, sans résultat écrit) ».
La page visu.html entière passait donc pour verte. Piste : un résultat vide n'est « ok » que si la page est déclarée aperçu
(ou lire la console : « Uncaught » → échec).

## Technique
- Registre : TITRES (8), COURT (taxi, pente « Escalier », film, roue « Périmètre (roue) », disque « Aire (parts) ») ; VISU.lesson :
  paquet « 11 » angles, rel = [corde, film], fracmul, stats ; « cos » disque = [roue, disque], rotation, affine = [taxi, pente],
  pctvar, diagr ; « 14 » statdesc.
- Outils communs du bloc : `poignees` (glisser une poignée [data-h]), `secteur` (secteur angulaire), `TC` (texte coloré).
- Tests `tests/visu.html` : mesures portées par le dessin (angles data-deg, peinture data-l, morceaux data-w, barres, point du
  taxi, rotation du calque, inclinaison de la règle), refus (sans punaise, angle extérieur), 20 séries aléatoires (équilibre),
  30 tirages (film), étiquettes sans chevauchement (`chev`), 360 px, leçons (Devine → Visualise), choix des leçons à deux
  visualisations, liens #v-….
- Captures : `~/Projets/5min2maths-presentation/controle/visu_05-12_soir/` (25 png, 360 px de large, hauteur 640 ou 900 pour
  voir le résultat), planche `index.html`.

## Tests et poids
- visu, actives, seance : verts. Suite rapide (`run_tests.sh --rapide`, 34 pages) : verte sauf **tests/poids.html** : 13 (1604 > 1603 Ko), fr8 (1705 > 1704), fr9 (1731 > 1730), fr12 (2007 > 2006) — classes pile au plafond avant, le registre (titres, tables de leçons) ajoute < 1 Ko gzip même compacté ; plafonds non relevés (consigne), à trancher à la fusion. test_nom : ok.
- Poids (tools/poids.py taille) : premier écran +0 à +1 Ko gzip (11e 1429 Ko avant et après ; 13, fr9, fr11 : +1 Ko) ;
  paquet « v » (à la demande) 232 466 → 278 378 octets brut, 67 740 → 80 462 gzip. Plafonds non touchés.

## Reste
- **Montrer la planche à l'enseignant avant publication.**
- n° 16 : trancher (curseurs m, p dans #v-pente ou non).
- Médiane (« élèves rangés par taille ») si stats MP reprend.

# Partie 2 — visualisations CO 9e–10e (★★), même soir (après 21 h, autorisé par l'enseignant)

Même branche agent/app, une visualisation par commit (sauf coins + découpe, ensemble dans 2fbf17e). Captures
`~/Projets/5min2maths-presentation/controle/visu_06-12/` (26 png, 360 px) et planche `index.html`. **À montrer à l'enseignant.**

## Vérification préalable (ce qui existait)
- angtri, aire1, fracadd / fracsimp, prop / proptab, pct, deccomp / decarr, symetries, puiss : aucune visualisation.
- arith : pommier et deux cercles (Venn) ; Euclide en carrés non couvert → 3e choix.
- vol : seulement Archimède (boule) ; le Manipule de vol empile déjà des couches (2D, rectangles) → tranches 3D à bases non
  rectangulaires, proposées avant Archimède.
- **n° 33 (racine = côté du carré) NON FAITE** : le Manipule de rac fait déjà « agrandis le carré jusqu'à l'aire 49 / 81, √50
  entre 7 et 8 », et racenc a pour Devine « √50 entre 7 et 8 » (la visualisation donnerait sa réponse).
- n° 24 (relatifs) : couvert par #v-corde (05.12), pas refait.

## Faites (lien …/#v-<id>, leçon, phrase-titre)
| n° | id | leçons | phrase-titre (p.vz-sens) | commit |
|---|---|---|---|---|
| 26 | coins | angtri | les trois coins déchirés recollés font un angle plat | 2fbf17e |
| 25 | decoupe | aire1 | découper et déplacer ne change pas l'aire | 2fbf17e |
| 22 | parts | fracadd, fracsimp | redécouper jusqu'à des parts de même taille | 8c08b03 |
| 28 | propor | prop, proptab | prix ÷ quantité constant, points alignés avec l'origine | eb6a95e |
| 29 | cent | pct (puis pctsucc) | un pourcentage = un nombre de carrés sur 100 | e44b37a |
| 23 | graduee | deccomp, decarr | entre deux graduations, on peut toujours zoomer | 74d6abd |
| 27 | pliage | symetries | on plie la feuille le long de l'axe (centre O : demi-tour) | fa4792b |
| 31 | euclide | arith (3e choix) | le dernier carré pave tout ; son côté est le PGDC | 02672dc |
| 32 | echiquier | puiss | chaque case double : l'exposant compte les doublements | 1699c1c |
| 30 | tranches | vol (puis archimede) | une pile de tranches de la forme de la base | 4a02515 |

Nombres choisis hors Devine et défis (vérifié par test quand c'est mesurable) : graduée 6,5 / 6,47 et 8,637 ; pliage P(2 ; 1) ;
Euclide 21 × 15, 35 × 14, 32 × 20, 13 × 8 ; échiquier sans 2⁰ ni exposant négatif ; tranches 7,5, 11, 15 cm² (aucun volume
24, 36, 48, 70) ; cent 240, 60, 15 CHF.

## Tests et poids
- tests/visu.html : un bloc par visualisation (positions recalculées, refus, aires, PGDC, BigInt, chevauchements, 360 px),
  leçons (premier choix et second choix), liens #v-… ; résultat écrit vérifié à chaque étape (pas de faux vert).
- Paquet « v » (s91.js, à la demande) : 278 378 → 322 246 octets brut, 80 462 → 92 507 gzip (+44 Ko brut, +12 Ko gzip pour
  les 10 visualisations). Premier écran : +0 à +1 Ko gzip (registre : titres, noms courts, tables de leçons ; 11e 1429 Ko inchangé).
- Suite rapide (34 pages) : verte SAUF **tests/poids.html, +1 Ko au-dessus du plafond pour 9 (1110 > 1109), 12 (1535 > 1534),
  13 (1604 > 1603), 13mp (1470 > 1469), fr8 (1705 > 1704), fr9 (1731 > 1730), fr12 (2007 > 2006)** ; plafonds NON relevés
  (consigne), à trancher à la fusion. test_nom : ok.

# Partie 3 — lot 3 (validé le 05.12 au soir, « lance tout en visu »)

Même branche, partie du commit e054341 de la session principale (Euclide sur halo, base en L 5 · 1 + 3 · 2), non écrasé.
Captures `~/Projets/5min2maths-presentation/controle/visu_06-12_lot3/` (26 png) et planche `index.html`. **À montrer.**

| n° | id | leçons | phrase-titre (p.vz-sens) | commit |
|---|---|---|---|---|
| 34 | enclos | perim ; aire1 (2e) | même corde, même périmètre, pas la même aire | 6e7a313 |
| 35 | batons | angtri (2e) | les petits bâtons ne ferment que s'ils sont plus longs que le grand | 5b8485e |
| 36 | patron | solides, volpave | chaque arête colorée vient se coller à sa jumelle | b95b726 |
| 37 | carte | echelle | la mesure et l'échelle changent, la distance réelle reste | ac7827e |
| 38 | mediane | stats (2e), quartiles | l'élève du milieu, autant de plus petits que de plus grands | 30f6268 |
| 39 | trains | sysprob, sys2 (2e) | ils se croisent là où les droites se coupent | 4bfe0ae |
| 40 | loupe | nbderive (2e) | en zoomant, la courbe devient une droite de pente f′(a) | c7c8e81 |
| 41 | convexe | derivseconde | convexe : au-dessus des tangentes ; inflexion : la tangente traverse | dc66730 |
| 42 | toile | suitegeom (2e) | on monte à la courbe, on revient sur y = x : converge ou s'enfuit | 0984568 |

- **Couverture vérifiée** : n° 43 Galton = #v-galton (binomiale, id partagé avec la Tle FR) : pas refaite. n° 40 : #v-deriv
  (sécante → tangente) et #v-limite (zoom sur trou / asymptote) ne montrent pas la courbe qui devient droite : faite, en 2e choix.
- **Rattachements faute de notion** : construction de triangles (aucune leçon au CO) → angtri ; médiane (aucune notion CO, diagr =
  moyenne) → stats MP et quartiles ; suites récurrentes (aucune leçon active en 1re–Tle FR : suitedef, suitelim, recurrence n'en
  ont pas) → suitegeom (Collège) et le lien #v-toile ; à rattacher aux leçons FR le jour où elles existent. Aucun fichier fr_*.js
  touché. Vocabulaire commun aux deux systèmes (convexe, concave, point d'inflexion, nombre dérivé, médiane, échelle).
- Nombres hors Devine et défis : enclos (pas 7,5 × 4, ni 34 cm, ni le L) ; bâtons ; carte (pas 1 : 25'000, 3 km, 1 : 200, 1 : 100) ;
  médiane (pas 2 ; 3 ; 100, ni la série des quartiles) ; trains (ni x + y = 8, ni les droites de sys2, ni têtes et pattes) ; loupe
  (ni x², ni 0,5x² − 1, ni A d'abscisse 3) ; convexe (ni x³, ni les fonctions des défis, inflexion en 0,5 et non 1 ou 2).
- Un faux pas corrigé : #v-trains a d'abord été commité avec un chevauchement d'étiquettes (test rouge) ; corrigé par --amend
  avant tout autre commit (4bfe0ae, vert).
- Poids : paquet « v » 322 → 357 Ko brut, 92,5 → 102,0 Ko gzip (+9,5 Ko gzip pour 9 visualisations). Premier écran : registre +1 Ko
  (10 : 1326 > 1325, fr6 1641 > 1640, fr7 1675 > 1674, fr10 2037 > 2036 s'ajoutent aux classes déjà à +1) ; plafonds NON relevés.
- Tests : visu vert à chaque commit (résultat écrit vérifié) ; suite rapide (34 pages) verte sauf tests/poids.html (+1 Ko au-dessus
  des plafonds, mêmes classes qu'en partie 2 plus 10, 14, fr6, fr7, fr10). test_nom : ok.
