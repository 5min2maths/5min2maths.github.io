# /app — sept visualisations ★★★ du Collège (04.12, branche agent/app, non publié)

Mission : tools/visualisations.md n° 9 à 15, dans l'ordre, une visualisation par commit (finie, testée, commitée avant la
suivante). Code des animations dans le paquet « v » (chargé à la demande) ; leçons dans une nouvelle table
`// @paquet 12s` de src/visu.js (à partir de la 1re : Collège, MP, France ; jamais en 9e–11e).

| Commit | Lien(s) | Leçons | Contenu |
|---|---|---|---|
| 76f584d | #v-parabole | f2, f2formes, eq2disc | curseurs a, b, c (ou forme canonique a, h, k, conversion entre les deux) ; ① ouverture (signe de a, plus étroite / plus large que x²) ② sommet (−b ÷ 2a, ou lu dans l'écriture) ③ Δ = b² − 4ac → deux zéros (points verts), un seul (le sommet touche l'axe), aucun ; ▶ fait glisser c (ou k) de −6 à 6 ; a = 0 : « ce n'est plus une parabole ». Départ y = x² + 2x − 3 |
| 5b1c0f2 | #v-cercletrig | trigcercle, trigfn, trigassoc | M tourne de 0° à 360° (par 5°) ; ① angle et quadrant ② cos = abscisse (projection bleue) ③ sin = ordonnée (or) ④ report sur le graphe, la courbe se déroule (choix sinus / cosinus) ; signes en mots ; 360° : période |
| 9199b7f | #v-vecteurs | vecteurs | u = (5 ; 1), v = (2 ; 4) : parallélogramme (les copies glissent, la diagonale) et Chasles (AB + BC = AC), ④ composantes (7 ; 5) ; k · u avec u = (2 ; 1), k de −2 à 2 (sens contraire, vecteur nul) |
| 949e5e5 | #v-reciproque, #v-expln | recip, recipaff ; log, lnexp | P parcourt la courbe de f, P' (coordonnées échangées) laisse la trace de f⁻¹ ; milieu de [PP'] sur y = x, angle droit ; 0,5x + 2 ↔ 2x − 4, x² (x ≥ 0) ↔ √x, eˣ ↔ ln x ; #v-expln part sur eˣ |
| 8ceb9f6 | #v-expolin | expo, croissance, modexp | A = 100, + 10 (ou + 50) par jour ; B = 1, × 2 chaque jour ; bâtons jour 0 à 10 sur une échelle fixe, calcul du jour, croisement au jour 8 (256 > 180) ou 10 (1'024 > 600) |
| bda20d8 | #v-moities, #v-quarts | suitegeom ; serie | moitiés en spirale (8 morceaux) : somme (2ⁿ − 1)/2ⁿ, il reste le dernier morceau → 1 ; quarts (5 étapes) : bleu = or = vert → 1/3 |
| 852ed94 | #v-distance | absval, vabs | \|a\| (sauts numérotés jusqu'à 0), \|a − b\| = \|b − a\| (graduations comptées), \|x − c\| = r : deux solutions c ± r, une (r = 0), aucune (r < 0) |
| (dernier) | — | — | tests 360 px de tous les modes, test_paquets (2e Collège : leçon vecteurs ; 11e : pas de table du Collège), liste, rapport, ETAT |

## Règles de l'enseignant appliquées
- **Étapes explicites** : ①…④ dans chaque texte, qui apparaissent avec le curseur (vecteurs, suite) ou décrivent l'état.
- **Jamais la réponse d'un défi** : départs et fonctions hors des défis (paraboles x² − 4x + 3, x² − 6x + 5, x² − 8x + 20,
  (x + 3)² − 4 ; vecteurs (1 ; 3), (4 ; 1), (2 ; 3) ; 2x + 1, 3x − 4, x³ + 1, 2x + 3… ; |x − 2| = 5 ou 6, −4 et 6 ou 7).
  Cercle : **aucune valeur numérique de cos ou sin ni de radians** (défis cos 120°, π/6, 135° = k · π/4) : longueurs et signes.
  Leçon **serie** : **quarts seuls** (1/4 + 1/16 + … = 1/3) : ses défis demandent 1 + 1/2 + 1/4 + … = 2, que les moitiés
  donneraient presque (test : le texte ne contient ni « 1/2 + 1/4 » ni « = 1 »).
- **Pas d'affichage numérique inutile** : quarts limités à 5 étapes (341/1'024, pas 21'845/65'536) ; cercle sans valeurs.
- **Pas de valeur qui se confond avec une constante** : rien près de π ; eˣ en x = 1 donne bien e (c'est le sens).
- **360 px** : toutes les leçons, tous les modes aux valeurs extrêmes (dans360).
- **Calculs vérifiés sur le dessin** (tests/visu.html, sections 2 septdecies à 2 tervicies) : parabole (points de la courbe
  = f, sommet, zéros dessinés = nombre selon Δ dans la fenêtre, f(zéro) = 0, Δ affiché, canonique ↔ développée) ; cercle
  (M = (cos ; sin), sur le cercle, projections, report à la hauteur de M, courbe = sin / cos de 0 à θ, aucune décimale dans
  le texte, signes) ; vecteurs (flèches lues : copies = mêmes composantes, extrémité = A + u + v, k · u) ; réciproque (P, P',
  milieu sur y = x, PP' ⟂ y = x, courbe de f, trace sur f⁻¹, coordonnées du texte) ; exp / linéaire (hauteurs des bâtons,
  valeurs, jour du croisement) ; suite (aires des morceaux, aucun chevauchement, dans le carré, reste, bleu = or = vert,
  fractions affichées) ; valeur absolue (points, nombre de sauts = distance, solutions c ± r).

## Contrôles
- `tests/visu.html` vert (ancres de 25 leçons de plus et 9 liens à 360 px ; `lnexp` a désormais une visualisation : le
  contrôle « leçon sans visualisation » passe sur `etudefct`). Aperçu : paramètre `args=` (ex. `id=parabole&args=1,2,-3`).
- `tools/poids.py ordre` : 39 ok (toutes classes, premier écran et après x, tout le code, nouvel élève).
- `tools/test_paquets.py` : 24 ok (+ élève de 2e Collège : leçon vecteurs, animation à la demande ; 11e : la table du
  Collège n'est pas chargée).
- `tests/poids.html` vert. Premier écran : 9e–11e et nouvel élève inchangés ; 1re 1'515, 2e 1'584 → 1'585, 3e 1'710 →
  1'711, 4e 1'827 → 1'828, MP 2e 1'449 → 1'450, France +0 à +1 Ko gzip (seuls le registre des titres et les tables
  leçon → visualisation du paquet « 12s » sont au premier écran) ; paquet v (hors premier écran) 26 → 36 Ko gzip (27 liens).
- `tools/test_nom.py` ok à chaque commit.

Captures : `tests/_shots/app/visucol/` ; planche `~/Projets/5min2maths-presentation/controle/visu_college/index.html`.

## À décider (enseignant)
- **trigo** (triangle rectangle, 1re) sans le cercle : la leçon parle de côtés opposé / adjacent, le cercle unité y
  mélangerait deux approches. trigassoc ajouté (le cercle montre sin(180° − α) = sin α).
- **serie** : quarts seulement (voir plus haut) ; suitegeom (sommes 1 + 3 + 5…) a les moitiés et les quarts.
- **Cercle** : degrés seulement (pas de radians ni de longueur d'arc, à cause des défis de trigcercle). Une version
  « radians = longueur de l'arc » pourrait venir à part.
- **Exp / linéaire** : échelle fixe 0 à 1'100 (les premiers jours de B sont invisibles : c'est voulu, « lente au début »).
- **Réciproque** : 0,5x + 2 ↔ 2x − 4 ; pour log, la base e (les défis de log sont en base 2).
- France : les leçons partagées (f2, vecteurs, absval…) montreront les mêmes visualisations aux profils France (vocabulaire
  neutre : « zéros », « forme canonique », Δ).
