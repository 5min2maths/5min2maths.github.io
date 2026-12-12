# /app 05.12 (après-midi) — six manipulations de 11e

Mission du 05.12 : six visualisations de 11e où l'élève MANIPULE (boutons, curseur, toucher, poignées), une image
mentale par visualisation (sa phrase-titre). Code : `src/visu.js`, bloc « 05.12 (/app, mission du 05.12 …) » en fin de
fichier (paquet « v », chargé à la demande) ; aucune règle CSS ajoutée (quelques styles en ligne, comme le pommier).
Liste : `tools/visualisations.md` n° 36 à 41, et la section « Validées le 05.12 (à faire) » (n° 7 à 22).

## Les six

| Lien | Image mentale | Manipulation | Leçons |
|---|---|---|---|
| #v-balance (refaite) | l'équation est une balance | 3x + 2 = x + 8 ; boutons − 1, − x, ÷ 2 sous CHAQUE plateau ; un seul côté → elle penche, « Tu as changé un seul côté… Fais aussi « − x » à droite » ; même opération de l'autre côté → équation écrite ; refus motivés (plus de x, moitié impossible) ; Annuler, Recommencer ; fin x = 3 avec vérification | eq1, eqverif (9e–11e, inchangé) |
| #v-rectangle4 (nouveau) | la double distributivité est un rectangle découpé en 4 | « Nombres » : poignées à glisser (ou flèches) sur a, b, c, d ; l'élève touche les 4 morceaux, chacun s'allume avec son produit, la somme s'écrit, piège ac + bd ; « Avec x » : (2x + 1)(x + 3), poignée x, 2x² + 7x + 3 vérifié pour chaque x | distrib en 11e et au-delà (Collège, MP), France dès la 3e ; PAS en 10e (simple distributivité seulement) |
| #v-identites (= #v-idrem) | le carré qui grandit, rogné, replié | (a + b)² : curseur b, deux rectangles ab qui grandissent ; (a − b)² : l'élève rogne les deux bandes, le coin « retiré 2 fois », il le rend ; a² − b² : il retire le coin, puis déplace la bande (curseur) → rectangle 3 × 7 | idrem (11e, Collège, MP) |
| #v-tuyaux (nouveau) | un programme de calcul est une suite de tuyaux | deux colonnes de vannes, curseur x (−5 à 5) ; ×3, +1, ×2 contre ×6, +2 : même sortie, après 3 essais « 2(3x + 1) = 6x + 2 » ; contre-exemple (x + 3)² / x² + 9 : égales pour x = 0 seulement, un x suffit | valnum, reduire (9e–11e, Collège), progcalc (France) |
| #v-unites (nouveau) | une unité d'aire est un carré, de volume un cube | ✂ Découper (ou toucher la figure) : 1 m → 10 dm ; 1 m² → 10 bandes → 100 dm² ; 1 m³ → 10 plaques (cube éclaté) → 1'000 dm³ ; tableau × 10 / × 100 / × 1'000 = 10¹ / 10² / 10³ ; piège 1 m² ≠ 10 dm², m² → cm² = × 10⁴, m³ → cm³ = × 10⁶ | uaire, uvol (9e–10e, 6e France) ; sci en 11e (choix « Unités » à côté de « Atome → galaxie ») |
| #v-restes (nouveau) | un décimal périodique, c'est la roue des restes | « Chiffre suivant » : chaque reste s'inscrit sur une roue 0 … d − 1, la division posée s'écrit ; 1/7 : le reste 1 revient → 0,142857 répété ; 1/3 : un seul reste ; 7/8 : reste 0, décimal fini ; « Retour » : × 10 puis 10x − x, les queues barrées s'annulent → 0,3̄ = 1/3, 0,1̄ = 1/9 | fracconv (9e–11e, 3e France) |

Valeurs jamais celles des défis : eq1 (solutions 5, 4, −4), distrib ((x + 2)(x + 3), (x + 4)(x + 1)), fracconv (3/8, 1/4, 3/4).

## Doublons (vérifiés)
- **balance et idrem existaient** (03.12 soir et 01.12) mais en ANIMATION à curseur d'étapes : l'élève regardait (la balance
  retirait elle-même ; « d'un seul côté » = case à cocher ; les identités se construisaient seules). La mission demande que
  l'élève agisse : les deux ont été refaites en manipulation, MÊMES liens (#v-balance ; #v-idrem = #v-identites, alias),
  mêmes leçons ; l'ancien code est retiré (le paquet « v » ne grossit pas pour rien). Si l'enseignant préfère l'ancienne
  version : `git show c70c16f:src/visu.js` (fonctions balance et idrem).
- rectangle4 ≠ factor : factor = ranger des tuiles en rectangle (factoriser) ; rectangle4 = un produit qu'on découpe (développer).
  La leçon distrib de 11e a déjà des tuiles (x + 2)(x + 3) : rectangle4 s'en distingue par les nombres, les morceaux touchés
  et le piège ac + bd.
- Idées validées : 8 (agrand), 9 (pyrcube), 10 (disque), 16 (pente) = **déjà faites (à vérifier)** ; 13 trigo : la notion
  « trigo » n'est pas au programme de 11e du CO dans l'app (absente de l'ordre CO : Collège 1re, MP) ; ids corrigés : « cercle »
  = équation du cercle (Collège) → disque ; « fctaff » n'existe pas → affine. 21 (#v-venn) et 22 (#v-corde) : faites par la
  session principale.

## Technique
- `src/app.js` : lien direct `#v-…` accepte les chiffres (`/^#v-([a-z0-9]+)$/`, pour #v-rectangle4) : une ligne.
- Registre : TITRES (rectangle4, identites, tuyaux, unites, restes ; balance renommée « L'équation est une balance »),
  COURT (sci « Atome → galaxie », unites « Unités »), VISU.lesson (paquet « 11 » : valnum, reduire, progcalc, uaire, uvol,
  fracconv, distrib par accesseur selon la classe ; paquet « cos » : sci = [sci, unites]).
- Tests `tests/visu.html` : balance (un côté penche + consigne, deux côtés, refus, deux chemins jusqu'à x = 3, annuler),
  rectangle4 (4 tailles, aires dessinées = produits, toucher, somme, piège, bornes, avec x pour 3 valeurs), identités (aires
  dessinées pour 4 valeurs de b, ordre des gestes, bande qui garde son aire), tuyaux (6 valeurs, contre-exemple), unités
  (traits comptés, 10 plaques, rapport des côtés), restes (1/7, 1/3, 7/8, retour 1/3 et 1/9) ; leçons (Devine → Visualise) ;
  distrib en 11e / 10e / 3e FR / 5e FR ; sci → Unités ; liens #v-… ; tout à 360 px. Aperçu : `visu.html#section=visu_vue&id=…&act=Xop:g:x,…`
  (appel générique du contrôleur).
- Captures 360 px : `~/Projets/5min2maths-presentation/controle/visu_11e_05-12/` (1a–1c balance, 2a–2c rectangle4,
  3a–3e identités, 4a–4b tuyaux, 5a–5c unités, 6a–6c restes).

## Tests
visu, actives, actives_11, seance, interface : verts ; tools/poids.py ordre : 25 ok ; test_nom : ok. tests/poids.html : ÉCHEC des plafonds (9e 1106 > 1097, 10e 1321 > 1313, 11e 1422 > 1412, 1re 1530 > 1521…) IDENTIQUE sur la base c70c16f (fusion /contenu robustesse 2) : les visualisations ajoutent 0 à 1 Ko au premier écran (mesure `poids.py taille` avant / après).

## Suite (même jour) : idées validées n° 7 et 13
- **#v-ombre — Thalès = l'ombre au soleil** [thales, 11e ; choix « Ombre au soleil » avant « Agrandir »] : arbre de hauteur cachée
  (6 m), bâton de 1,2 m (jamais le défi : bâton 2 m, ombre 3 m) ; curseurs « Hauteur du soleil » (30°–70°) et « Place le bâton » ;
  rayons parallèles ; quand la pointe des ombres coïncide, triangles emboîtés et « hauteur de l'arbre = 1,2 × oA ÷ oB = 6 m ».
- **#v-echelle — trigonométrie = l'échelle contre le mur** [trigo : Collège 1re, MP ; pas au CO] : échelles 2, 3, 4 m (boutons),
  curseur d'angle 15°–80° (départ 62°, jamais 30° ni 45°) ; tableau hauteur, pied, h ÷ é, p ÷ é, h ÷ p identiques → sin, cos, tan.
- Tests visu (rapports et ombres dessinées pour 4 soleils, alignement → 6 m ; 3 échelles × 4 angles), leçons thales et trigo,
  liens, 360 px. Captures 7a–7b, 8a–8b.

## Reste
- Montrer les captures à l'enseignant avant publication (changement visible : balance et identités deviennent des manipulations).
- Idées validées restantes : 11, 12, 14, 15, 17, 18, 19, 20 (21 et 22 : session principale).
