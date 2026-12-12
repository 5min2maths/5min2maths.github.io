# Visualisations animées — liste à prévoir (03.12.2026, mise à jour 04.12, Collège 1re–4e ; 05.12 soir : idées validées faites ; 06.12 : lots 4 et 5, France)

Axe de développement majeur (décision de l'enseignant du 03.12) : « visualiser pour comprendre ». Une animation porte le SENS
(pourquoi), pas un drill. Règles : ▶ / pause + curseur, mouvement réduit = curseur seul, 360 px, valeurs jamais celles des défis,
calculs vérifiés sur le dessin (tests/visu.html), planche montrée avant publication. Code : src/visu.js.
04.12 : code des animations chargé à la demande (paquet « v », tools/poids.md § « Visualisations à la demande ») : une
nouvelle visualisation ne pèse plus sur le premier écran. Ajouter une visualisation : sa fonction dans le morceau « v »
(`Object.assign(VISU, …)`), son titre dans `VISU.TITRES` (registre en tête de visu.js), sa ou ses leçons dans la table
`VISU.lesson` du paquet des classes concernées (« 11 », « 14 », « cos » ; « 12s » = à partir de la 1re : Collège, MP, France,
jamais en 9e–11e ; « 14 » = 3e–4e Collège, MP 3e–4e, France), ses tests dans tests/visu.html.

Priorité : ★★★ = chapitres de la classe pilote (11e) et du Collège avant l'ouverture ; ★★ = CO 9e–10e ; ★ = plus tard.

## Déjà faites (45 liens au 05.12 soir ; + #v-ombre, #v-echelle, #v-corde, #v-venn, six manipulations : voir plus bas)
| Lien | Idée | Leçons |
|---|---|---|
| #v-idrem | identités remarquables : rectangles qui se recomposent | idrem (11e) |
| #v-pyth | Pythagore : carrés réarrangés | pyth (10e–11e) |
| #v-agrand | agrandir de k : longueurs × k, aires × k², volumes × k³ | thales, simil, agrand |
| #v-pyrcube | 3 pyramides remplissent le cube : ⅓ | volcone |
| #v-pente | même escalier partout : +1 → +a | affine, pente |
| #v-disque | parts tête-bêche → presque-rectangle πr × r | disque |
| #v-balance | équation = balance, ÷ 2 explicite | eq1, eqverif |
| #v-deriv | la sécante devient la tangente | nbderive, tangente (3e Coll.) |
| #v-debit | aire sous le débit = volume (primitive) | integrale, primitives (4e Coll.) |
| #v-revol | rotation : cylindre, cône = ⅓, par disques | volrev (4e Coll.) |
| #v-factor | tuiles de x² + 5x + 6 rangées en rectangle (x + 2)(x + 3) ; x² + 5x + 5 : trou, puis en trop (04.12) | factor |
| #v-systeme | x + 2y = 8 et y = mx + p (2 curseurs) : point S vérifié, parallèles, confondues (04.12) | sys2, sysprob |
| #v-archimede | cône, demi-boule, cylindre (rayon r, hauteur r) : eau versée, ⅓ puis ⅔ → boule ⁴⁄₃ πr³ (04.12) | volcone (avec la pyramide), vol |
| #v-frequence | dé lancé 10, 100, 1000 fois (graine fixe) : fréquences → 1/6 (04.12) | proba |
| #v-arbre | urne 3 rouges, 2 vertes, 2 tirages avec / sans remise : produit sur une branche, somme des branches = 1 (04.12) | proba (choix « Arbre ») |
| #v-homothetie | droite (OM) graduée O = 0, M = 1 : M' à la graduation k (−2 à 3) ; triangle et image (04.12) | simil (choix « Homothétie ») |
| #v-sci | de l'atome (10⁻¹⁰ m) à la Voie lactée (10²¹ m) : la virgule saute rang par rang, n = nombre de sauts (04.12) | sci |
| #v-tableau | f(x) = 2x, −x + 2, x² : colonne → point → courbe ; x² : valeurs intermédiaires (04.12) | tabval (fctlec : pas encore de leçon active) |
| #v-parabole | curseurs a, b, c ou a, h, k ; ouverture, sommet, Δ et zéros (2 / 1 / 0) ; ▶ fait glisser c (04.12, Collège) | f2, f2formes, eq2disc |
| #v-cercletrig | M tourne, cos = abscisse et sin = ordonnée projetées, la courbe se déroule ; sans valeurs ni radians (04.12, Collège) | trigcercle, trigfn, trigassoc |
| #v-vecteurs | parallélogramme, Chasles (AB + BC = AC), k · u de −2 à 2 (04.12, Collège) | vecteurs |
| #v-reciproque | P sur f, P' = coordonnées échangées, trace = f⁻¹ ; 0,5x + 2, x² (x ≥ 0), eˣ (04.12, Collège) | recip, recipaff |
| #v-expln | la même, départ sur eˣ ↔ ln x (04.12, Collège) | log, lnexp |
| #v-expolin | +10 (ou +50) par jour contre ×2 par jour, bâtons, croisement jour 8 (ou 10) (04.12, Collège) | expo, croissance, modexp |
| #v-moities | carré rempli par moitiés : 1/2 + 1/4 + … → 1 ; et par quarts → 1/3 (04.12, Collège) | suitegeom |
| #v-quarts | quarts seuls : bleu = or = vert → 1/3 (les défis de serie demandent 1 + 1/2 + … = 2) (04.12, Collège) | serie |
| #v-distance | \|a\|, \|a − b\| = \|b − a\| (graduations comptées), \|x − c\| = r : 2, 1, 0 solution (04.12, Collège) | absval, vabs |
| #v-limite | zoom : trou de (x² − x − 2) ÷ (x − 2) en (2 ; 3), asymptote x = 1 de (2x − 1) ÷ (x − 1) (la courbe quitte la fenêtre), vers l'infini → 2 ; valeurs à 1, 0,1, 0,01… (04.12, Collège 3e–4e) | limites |
| #v-limiteinf | la même, départ « Vers l'infini » (dézoom) (04.12, Collège 3e–4e) | limitinf |
| #v-galton | planche de Galton, 8 rangées, 400 billes (série fixe) : case = nombre de D, C(8 ; k) chemins, B(8 ; 1/2) ; choix « Vers la cloche » (04.12, Collège 3e–4e) | binomiale |
| #v-cloche | B(n ; 1/2), n de 1 à 40, à l'échelle d'un écart-type, et la cloche de même μ, σ ; sans les pourcentages 68-95-99,7 (04.12, Collège 3e–4e) | normale |
| #v-riemann | y = x² ÷ 4 sur [0 ; 6] (aire 18) : 4, 8, 16 rectangles, bord gauche / droit, écart divisé par 2 (04.12, Collège 3e–4e) | integrale (choix « Rectangles », avec le débit) |
| #v-foisi | 1 et z = 3 + i multipliés par i : quarts de tour, i² = −1, i⁴ = 1, même distance à O (04.12, Collège 3e–4e) | cplxalg, cplxtrig, cplxeq |
| #v-matrice | carré unité → parallélogramme, quadrillage transformé, colonnes = images de e₁, e₂, aire × \|det\| : étire (det 3), glisse (1), miroir (−3), écrase (0) (04.12, Collège 3e–4e) | matrices, translin, appllin |
| #v-bayes | carré unité découpé : malades p (2–50 %), test 80 % / 10 % faux positifs, aires = produits, on garde les +, P(M sachant +) (04.12, Collège 3e–4e) | condbayes, bayes |
| #v-pommier | arbre de factorisation = pommier : l'élève divise par 2, 3, 5 ou 7 (boutons) ; la branche se dédouble, un premier devient une pomme rouge ; on cueille : 360 = 2³ · 3² · 5 (aussi 252, 1000) ; « Recommencer autrement » : autre chemin, mêmes pommes (unicité) ; pas de ▶ (c'est l'élève qui fait pousser) (05.12, demande de l'enseignant) | arith, premiers (la notion « decomp » est la décomposition de fonctions, 2e Collège) |
| #v-prison | la racine est une prison : √72 = √(2 · 2 · 2 · 3 · 3), l'élève touche deux prisonniers identiques → l'un sort, l'autre se sacrifie ; 2 · 3 = 6 devant : 6√2 ; ∛ : trois identiques (∛54 = 3∛2, ∛250, ∛24) ; deux différents → « Il faut deux prisonniers identiques » ; en leçon, 72 remplacé par 48 (défi 2 de racprop : √72 = a√2) (05.12, demande de l'enseignant) | rac, racprop |
| #v-paralleles | angles et parallèles : la sécante tourne, alternes-internes et correspondants jumeaux (même couleur, même mesure) ; d₂ penchée = plus de jumeaux (05.12 soir) | angles |
| #v-film | (−) · (−) = film à l'envers : marcheur → / ←, film à l'endroit / à l'envers, tableau des signes (05.12 soir) | rel (choix « Film à l'envers » après le tir à la corde) |
| #v-rubans | diviser par une fraction = compter les morceaux du ruban : 2 ÷ 1/4 = 8, 2 ÷ 2/3 = 3, 3 ÷ 3/4 = 4, 2 ÷ 3/4 = 8/3 (05.12 soir) | fracmul |
| #v-roue | périmètre = la roue peinte qui fait un tour : un peu plus de 3 diamètres = π (05.12 soir) | disque (choix « Périmètre (roue) » puis « Aire (parts) ») |
| #v-calque | rotation au papier calque, punaise en O : OA = OA', angle signé (05.12 soir) | rotation |
| #v-taxi | fonction affine = compteur du taxi : prise en charge = ordonnée à l'origine, prix au km = pente (05.12 soir) | affine (choix « Taxi » puis « Escalier ») |
| #v-pctsucc | pourcentages successifs : 150 → 180 → 144, dans les deux ordres, × 0,96 (05.12 soir) | pctvar |
| #v-equilibre | la moyenne = point d'équilibre d'une règle (3, 4, 4, 9, 10 → 6), cubes ajoutés / retirés (05.12 soir) | diagr, stats (MP), statdesc (4e Coll.) |

## CO 11e (★★★, classe pilote)
1. ~~**Factorisation = rectangle à reconstituer**~~ FAIT 04.12 : x² + 5x + 6 en tuiles (carré, barres, unités) → rectangle (x + 2)(x + 3). [factor]
2. ~~**Système = deux droites qui se croisent**~~ FAIT 04.12 : curseurs sur les deux équations, le point d'intersection = la solution ; parallèles → aucune. [sys2, sysprob]
3. ~~**Volume de la boule (Archimède)**~~ FAIT 04.12 : cylindre, cône et demi-boule de même rayon et hauteur : rapports 1 : 2 : 3 en eau versée. [volcone, vol]
4. ~~**Probabilité = fréquence à long terme**~~ FAIT 04.12 (proba ; denombr sans) : on lance un dé 10, 100, 1000 fois ; la fréquence se stabilise. [proba, denombr]
5. ~~**Arbre de probabilités**~~ FAIT 04.12 : on suit une branche, les probabilités se multiplient ; somme des branches = 1. [proba]
6. ~~**Homothétie**~~ FAIT 04.12 : centre O, point M, curseur k (y compris négatif) : M' sur la droite OM, OM' = |k| · OM. [simil]
7. ~~**Notation scientifique = zoom sur les puissances de 10**~~ FAIT 04.12 : de l'atome à la galaxie, l'exposant compte les décalages de la virgule. [sci]
8. ~~**Fonction : tableau → points → courbe**~~ FAIT 04.12 : on remplit un tableau de valeurs, les points se placent, la courbe apparaît (linéaire, affine, x²). [tabval, fctlec]

## Collège 1re–2e (★★★)
9. ~~**Parabole et ses paramètres**~~ FAIT 04.12, Collège : curseurs a, b, c (et forme canonique a, h, k) ; sommet, ouverture, zéros qui apparaissent / disparaissent (Δ). [f2, f2formes, eq2disc]
10. ~~**Cercle trigonométrique**~~ FAIT 04.12, Collège : un point tourne ; cos = abscisse, sin = ordonnée ; la courbe sinus se déroule à côté. [trigo, trigfn]
11. ~~**Vecteurs**~~ FAIT 04.12, Collège : addition par la règle du parallélogramme / Chasles, multiplication par un réel. [vect]
12. ~~**Réciproque = symétrie par rapport à y = x**~~ FAIT 04.12, Collège (et exp / ln). [fct, log]
13. ~~**Croissance exponentielle vs linéaire**~~ FAIT 04.12, Collège : doubler chaque jour contre +10 par jour ; le croisement. [expo, croissance]
14. ~~**Suite géométrique : 1/2 + 1/4 + 1/8 + …**~~ FAIT 04.12, Collège : un carré rempli par moitiés successives → somme 1. [suitegeom, serie]
15. ~~**Valeur absolue = distance**~~ FAIT 04.12, Collège sur la droite graduée. [absval]

## Collège 3e–4e (★★)
16. ~~**Limite = zoom**~~ FAIT 04.12 : on zoome sur la courbe près d'un point (trou, asymptote) ; dézoom vers l'infini. [limites, limitinf]
17. ~~**Planche de Galton → loi binomiale → cloche**~~ FAIT 04.12 (loi normale en 4e : départ sur la cloche). [binomiale, normale]
18. ~~**Rectangles de Riemann**~~ FAIT 04.12 : l'aire sous y = x² ÷ 4 approchée par 4, 8, 16 rectangles. [integrale]
19. ~~**Multiplier par i = tourner d'un quart de tour**~~ FAIT 04.12 (nombres complexes). [cplxalg, cplxtrig, cplxeq]
20. ~~**Matrice = transformation du plan**~~ FAIT 04.12 : le carré unité devient un parallélogramme ; aire × |det|. [matrices, translin, appllin]
21. ~~**Probabilité conditionnelle = carré unité découpé**~~ FAIT 04.12 (Bayes). [condbayes, bayes]

## CO 9e–10e (★★)
22. ~~**Fractions = parts**~~ FAIT 05.12 soir (#v-parts) : barres à redécouper (× k) jusqu'à des parts de même taille ; égalité qui se superpose, somme bout à bout. [fracadd, fracsimp]
23. ~~**Droite graduée qui zoome**~~ FAIT 05.12 soir (#v-graduee) : toucher un intervalle pour zoomer (dixièmes → millièmes) ; comparer 6,5 et 6,47, arrondir 8,637. [deccomp, decarr]
24. **Relatifs** : thermomètre / ascenseur, ajouter un négatif = descendre. [reladd] — couvert depuis le 05.12 par #v-corde (tir à la corde, reladd et rel) : pas refait.
25. ~~**Aire du parallélogramme / du triangle**~~ FAIT 05.12 soir (#v-decoupe) : couper, glisser le triangle → rectangle 6 × 4 ; triangle + copie tournée = parallélogramme. [aire1]
26. ~~**Somme des angles d'un triangle = 180°**~~ FAIT 05.12 soir (#v-coins) : sommet à glisser, « Déchirer les coins » → angle plat. [angtri]
27. ~~**Symétrie = pliage** ; **rotation** avec curseur d'angle~~. [symetries, isom, rotation] — rotation FAITE le 05.12 soir (#v-calque, leçon rotation) ; symétrie = pliage FAITE le 05.12 soir (#v-pliage, leçon symetries : axes Oy, Ox, centre O = demi-tour ; isom n'a pas de leçon active).
28. ~~**Proportionnalité**~~ FAIT 05.12 soir (#v-propor) : noter des quantités, tableau avec prix ÷ quantité, points ; glaces (par l'origine) contre vélo 5 + 2x. [prop, proptab]
29. ~~**Pourcentage = barre de 100** ; hausse puis baisse ≠ retour au départ~~. [pct, pctvar] — hausse puis baisse FAITE le 05.12 soir (#v-pctsucc, leçon pctvar) ; barre de 100 FAITE le 05.12 soir (#v-cent, leçon pct : 100 carrés puis hausse et baisse).
30. ~~**Volume du prisme = empilement de tranches**~~ FAIT 05.12 soir (#v-tranches) : bases triangle, L, trapèze en perspective, tranches de 1 cm à empiler ; leçon vol : tranches puis Archimède. (Le Manipule de vol empilait déjà des couches, en 2D et pour des rectangles.) [vol]
31. ~~**PGDC = le plus grand carré qui pave le rectangle**~~ FAIT 05.12 soir (#v-euclide) : couper un à un le plus grand carré ; divisions d'Euclide, quadrillage final ; arith : 3e choix après pommier et deux cercles. [arith]
32. ~~**Puissances = doublements**~~ FAIT 05.12 soir (#v-echiquier) : toucher une case, 2ⁿ grains exacts, masse ; deux cases : × 2^écart ; jamais 2⁰ ni exposant négatif (Devine, défis). [puiss]
33. **Racine carrée = côté du carré d'aire n** ; encadrer √50 entre 7 et 8. [rac, racenc] — NON FAITE (05.12 soir) : déjà couverte par le Manipule de rac (agrandir le carré jusqu'à l'aire 49 / 81, √50 entre 7 et 8) et le Devine de racenc ; une visualisation redirait la même chose (et donnerait la réponse de racenc).
34. ~~**Arbre de factorisation = pommier**~~ FAIT 05.12 (#v-pommier, leçons arith et premiers) (demande de l'enseignant, 04.12, d'après son document de cours de 9e) : le nombre est au tronc, chaque branche se divise en deux facteurs, un nombre composé pousse encore, un nombre premier devient une **pomme rouge** qui ne se divise plus ; à la fin on cueille les pommes → produit de facteurs premiers (360 = 2³ · 3² · 5). L'élève choisit la division à chaque nœud : deux chemins différents donnent les mêmes pommes (unicité). Pommier dessiné en SVG maison (pas l'image du document). [arith, decomp]
35. ~~**La racine est une prison**~~ FAIT 05.12 (#v-prison, leçons rac et racprop ; branchement pommier → prison FAIT le 05.12 en 11e : bouton « 🔒 Les pommes entrent en prison » après la cueillette, vérifié le 06.12, test dans visu.html) (demande de l'enseignant, 04.12) : sous le radical, les facteurs premiers sont des prisonniers (√72 = √(2·2·2·3·3)) ; il faut **deux prisonniers identiques** pour qu'un se libère, l'autre se sacrifie → 2·3 sortent, un 2 reste : 6√2. Racine cubique : il en faut **trois** (∛54 = ∛(2·3·3·3) = 3∛2). L'élève regroupe les paires (ou triplets) à la main ; ceux qui sortent se multiplient devant. Se branche sur le pommier (n° 34) : les pommes cueillies entrent en prison. [rac, racprop]

## 11e — six manipulations demandées le 05.12 (agent /app, en cours)
L'élève MANIPULE (boutons, curseur, toucher), une image mentale par visualisation (sa phrase-titre).
36. **#v-balance refaite : l'équation est une balance** [eq1, eqverif] : 3x + 2 = x + 8 ; l'élève applique −1, −x, ÷ 2… aux DEUX côtés
    (ou à un seul : la balance penche, « Tu as changé un seul côté ») jusqu'à x = 3. Remplace l'animation du 03.12 (même lien).
37. **#v-rectangle4 : la double distributivité est un rectangle découpé en 4** [distrib en 11e ; 3e France] : l'élève tire les côtés
    (a + b) et (c + d) ; les 4 aires ac, ad, bc, bd s'allument une à une, la somme s'écrit. Sens développer (#v-factor = factoriser).
38. **#v-identites : les identités remarquables** [idrem] : trois onglets, (a + b)² carré qui grandit (2 rectangles ab),
    (a − b)² carré rogné (b² retiré deux fois, rendu une fois), a² − b² coin découpé replié en (a + b)(a − b). Remplace #v-idrem (alias).
39. **#v-tuyaux : un programme de calcul est une suite de tuyaux** [valnum, reduire ; progcalc en France] : deux programmes côte à côte,
    curseur x, même sortie toujours → 2(3x + 1) = 6x + 2 ; contre-exemple (x + 3)² ≠ x² + 9 : un x suffit.
40. **#v-unites : les unités d'aire et de volume** [uaire, uvol ; sci en 11e] : 1 m² = 10 × 10 dm² (× 100), 1 m³ = 1 000 dm³ (cube
    éclaté), bouton longueur / aire / volume : × 10, × 100, × 1 000.
41. **#v-restes : un décimal périodique, c'est la roue des restes** [fracconv] : division posée 1 ÷ 7, restes sur une roue 0–6 ;
    un reste qui revient → les chiffres se répètent (0,142857…) ; 1/3 : un seul reste ; retour 0,3̄ = 1/3, 0,1̄ = 1/9.

## Validées le 05.12 (toutes faites ou vérifiées le 05.12 au soir, branche agent/app, captures `5min2maths-presentation/controle/visu_05-12_soir/index.html`)
L'enseignant valide toutes les idées proposées le 05.12 au matin. Ids vérifiés dans les sources (`id: "…"`) ; doublons signalés.
| N° | Visualisation : image mentale | Notions | Remarque |
|---|---|---|---|
| 7 | Thalès = ombre au soleil : bâton et arbre, rayons parallèles, rapport constant | thales (11e) | **FAIT 05.12 : #v-ombre** (arbre 6 m caché, bâton 1,2 m, curseurs soleil et bâton ; pointes alignées → triangles emboîtés, hauteur retrouvée ; leçon thales : choix « Ombre au soleil » puis « Agrandir ») ; nouveau ; #v-agrand et #v-homothetie déjà sur thales/simil |
| 8 | Agrandissement : aires × k², volumes × k³ (cube de sucres doublé = 8 sucres) | simil, volcone | **déjà faite, VÉRIFIÉE le 05.12 soir : #v-agrand couvre l'idée** (curseur k ; pour k = 2, le pavé agrandi est quadrillé : on y compte 2 × 2 × 2 = 8 petits pavés ; longueurs × k, aire × k², volume × k³) ; une variante « sucres » n'apporterait rien de plus |
| 9 | Pyramide = 1/3 du prisme : sable versé 3 fois | volcone | **déjà faite, VÉRIFIÉE le 05.12 soir : l'image du ⅓ est couverte** par #v-pyrcube (3 pyramides égales remplissent le cube) et, pour le versement, par #v-archimede (cône versé dans le cylindre) ; le « sable versé 3 fois » dans un prisme quelconque n'existe pas : pas nécessaire tant que la leçon volcone travaille sur le cube / cylindre |
| 10 | Aire du disque = pizza en parts tête-bêche → rectangle πr × r | disque (10e) | **déjà faite, VÉRIFIÉE le 05.12 soir : #v-disque couvre exactement l'idée** (8, 16, 32 parts, bande πr × r) ; dans la leçon disque, choix « Aire (parts) » après la roue |
| 11 | Périmètre = la roue qui fait un tour : un peu plus de 3 diamètres = π | disque (10e) | **FAIT 05.12 soir : #v-roue (lien `…/#v-roue`)** (roue peinte de 60 ou 40 cm, curseur ou roue à glisser ; la peinture se dépose sur un sol gradué en diamètres ; un tour = 3 d + un petit bout, périmètre ÷ diamètre ≈ 3,14 = π) ; leçon disque : « Périmètre (roue) » puis « Aire (parts) » |
| 12 | Angles et parallèles : sécante qui tourne, alternes-internes jumeaux de même couleur | angles (11e) | **FAIT 05.12 soir : #v-paralleles (lien `…/#v-paralleles`)** (sécante à tourner, curseur ou poignée dorée ; Alternes-internes / Correspondants / Tous ; l'élève touche un angle, son jumeau s'allume, même mesure ; « Pencher d₂ » : plus de jumeaux) ; leçon angles (11e, Collège, MP) ; départ 58° (jamais 70°) |
| 13 | Trigonométrie = échelle contre un mur : même angle, rapport constant | trigo (Collège 1re, MP) | **FAIT 05.12 : #v-echelle** (échelles 2, 3, 4 m au même angle, tableau des rapports, sin / cos / tan ; leçon trigo, Collège 1re et MP) ; nouveau ; **trigo n'est pas une notion de 11e au CO** (absente de l'ordre CO) ; #v-cercletrig = cercle, pas le triangle |
| 14 | Rotation au papier calque (punaise au centre) | rotation (10e), isom (9e) | **FAIT 05.12 soir : #v-calque (lien `…/#v-calque`)** (décalquer, planter la punaise en O, tourner au curseur ou au doigt ; arc de A à A', OA = OA', angle signé ; punaise à côté ou au pied du drapeau ; sans punaise, refus) ; leçon rotation ; **isom n'a pas de leçon active** (notion de perco.js) : pas de rattachement |
| 15 | Fonction affine = compteur de taxi : prise en charge = ordonnée à l'origine, prix au km = pente | affine (10e–11e) | **FAIT 05.12 soir : #v-taxi (lien `…/#v-taxi`)** (le taxi roule, compteur en CHF, point et droite, marche +1 km → +a ; curseurs prise en charge et prix au km) ; leçon affine : « Taxi » puis « Escalier » (#v-pente) ; pas de doublon : #v-pente = l'escalier, #v-tableau = tableau → points |
| 16 | La pente est un escalier : marche de 1 → on monte de m ; curseurs m et p | pente, affine | **déjà faite, VÉRIFIÉE le 05.12 soir : #v-pente couvre l'escalier** (deux droites fixes, le point glisse, +1 → +a) mais **sans curseurs m et p** ; ces curseurs sont dans #v-taxi (prix au km = pente, prise en charge = ordonnée à l'origine), proposé avant l'escalier dans la leçon affine : ajustement de #v-pente jugé inutile (à trancher par l'enseignant) |
| 17 | (−) × (−) = film à l'envers (multiplication des relatifs SEULEMENT, depuis le 05.12 : l'addition et la soustraction passent au n° 22) | rel (10e–11e) | **FAIT 05.12 soir : #v-film (lien `…/#v-film`)** (marcheur → droite (+) ou ← gauche (−), film à l'endroit (+) ou à l'envers (−), « ▶ Projeter » ; il regarde toujours dans le sens de SA marche, à l'envers on le voit reculer ; tableau des signes rempli par l'élève ; 🎲 autres nombres) ; leçon rel : « Tir à la corde » puis « Film à l'envers » |
| 18 | Pourcentages successifs : barre +20 % puis −20 % ≠ départ | pctvar (10e) | **FAIT 05.12 soir : #v-pctsucc (lien `…/#v-pctsucc`)** (barre de 150 CHF ; hausse et baisse dans l'ordre choisi par l'élève : 150 → 180 → 144, ou 150 → 120 → 144 ; × 1,2 · 0,8 = × 0,96 ; curseur 10 à 50 %) ; leçon pctvar |
| 19 | Moyenne = point d'équilibre d'une règle ; médiane = élèves rangés par taille | stats, quartiles (MP) | **FAIT 05.12 soir (moyenne seulement) : #v-equilibre (lien `…/#v-equilibre`)** — une notion de statistiques existe au CO : **diagr « Diagrammes et moyennes » (9e, reprise en 10e)** ; règle 0–10, cubes 3, 4, 4, 9, 10, pivot à déplacer, équilibre en 6 = moyenne, écarts qui se compensent ; cubes ajoutés / retirés au toucher ; leçons diagr, stats (MP), statdesc (4e Collège). La médiane (« élèves rangés par taille ») n'est pas faite (stats MP en suspens) |
| 20 | Diviser par une fraction : combien de quarts dans 2 ? (rubans) | fracmul (10e–11e) | **FAIT 05.12 soir : #v-rubans (lien `…/#v-rubans`)** (l'élève coupe des morceaux : 2 ÷ 1/4 = 8, 2 ÷ 2/3 = 3, 3 ÷ 3/4 = 4, 2 ÷ 3/4 = 8/3 avec un morceau partiel ; compter les 1/q puis grouper par p = multiplier par l'inverse) ; leçon fracmul |
| 21 | PGDC et PPMC en diagramme de Venn : les facteurs premiers sont les pommes du pommier (360 = 2·2·2·3·3·5, 84 = 2·2·3·7) rangées dans deux cercles qui se chevauchent, communs au centre ; PGDC = produit du centre, PPMC = produit de tout le diagramme ; l'élève fait glisser les pommes ou touche une paire identique pour la mettre au centre ; depuis le pommier : « 🍎 Comparer avec un autre nombre » | arith (9e–10e) | EN COURS par la session principale (#v-venn, 05.12) ; attention : 84 est la valeur d'un défi de premiers (le pommier l'évite), prendre un autre second nombre en leçon |
| 22 | Relatifs = tir à la corde : forces vertes (positifs, tirent à droite) contre forces rouges (négatifs, à gauche) ; une paire vert + rouge s'annule et disparaît : (+5) + (−3) → il reste +2 ; soustraire = RETOURNER les forces qu'on retire : (+2) − (−3) = retirer 3 rouges = ajouter 3 verts, donc − (−3) = + 3 ; des forces, pas des températures ni des étages (gênent pour additionner un négatif) ; l'élève construit le calcul, ajoute ou retire des forces, touche « Tirer ! » | reladd (9e), rel (10e–11e) | EN COURS par la session principale (#v-corde, 05.12) ; validé le 05.12, d'après un dossier de didactique interne de l'enseignant, non recopié) ; remplace le n° 17 pour l'addition et la soustraction ; après les six de 11e et la trigonométrie |

## Validées le 05.12 au soir, lot 3 (« lance tout en visu », branche agent/app)
| N° | Visualisation : image mentale | Notions | Remarque |
|---|---|---|---|
| 34 | Même périmètre, aire différente : corde de 20 m, l'enclos se déforme, l'aire change, le carré gagne | périmètre / aire (CO) | **FAIT 05.12 soir : #v-enclos** (corde de 20 m, rectangle à allonger, aire sur la courbe, carré 25 m² ; « Autres formes » triangle → disque) ; leçons perim, aire1 (2e choix) |
| 35 | Peut-on fermer le triangle ? trois bâtons qui pivotent (3, 4, 8 puis 5, 6, 8) : inégalité triangulaire | construction de triangles (9e) | **FAIT 05.12 soir : #v-batons** (3, 4, 8 / 3, 5, 8 aplati / 5, 6, 8 ; « Fermer au mieux », « Les cercles ») ; pas de leçon de construction de triangles au CO : 2e choix d'angtri |
| 36 | Le patron qui se plie : cube / pavé plié au curseur, arêtes qui se rejoignent de même couleur | solides, patrons (9e) | **FAIT 05.12 soir : #v-patron** (cube et pavé, pliage 0–90°, 7 paires d'arêtes colorées) ; leçons solides, volpave |
| 37 | L'échelle de la carte : on zoome, « 1 cm = … km » change, la distance réelle reste | échelles (10e) | **FAIT 05.12 soir : #v-carte** (A–gare 6 km, A–chalet 4,5 km ; 1 : 50'000 à 1 : 200'000) ; leçon echelle |
| 38 | La médiane : élèves rangés par taille, celui du milieu (pair / impair) ; reste du n° 19 | si une notion la porte | **FAIT 05.12 soir : #v-mediane** (4 à 9 élèves + basketteur 205 cm) ; aucune notion du CO ne porte la médiane (diagr = moyenne) : stats (MP, 2e choix après #v-equilibre) et quartiles |
| 39 | Deux trains, un graphique : distance–temps, croisement des droites = rencontre | sys2, sysprob, affine (11e) | **FAIT 05.12 soir : #v-trains** (Genève – Lausanne 63 km, rencontre 18 min / 27 km ; rouge 7 min plus tard : 22 min / 33 km) ; sysprob (1er choix), sys2 (2e choix après #v-systeme) |
| 40 | La loupe sur la courbe : en zoomant, la courbe devient droite, pente = nombre dérivé | 1re FR, Collège | **FAIT 05.12 soir : #v-loupe** (0,25x³ − x + 2, zoom ×1 → ×256) ; #v-deriv (sécante → tangente) ne zoome pas, pas de doublon ; nbderive (2e choix), aussi en 1re FR (même id) |
| 41 | Convexité : la tangente qui glisse reste au-dessus / au-dessous ; inflexion = elle traverse | Tle FR, Collège | **FAIT 05.12 soir : #v-convexe** (inflexion en 0,5, écart coloré sur l'intervalle de convexité) ; derivseconde (Collège 4e, Tle FR) |
| 42 | Suite récurrente en escalier (toile d'araignée) : convergence ou fuite | suites 1re / Tle FR, Collège | **FAIT 05.12 soir : #v-toile** (0,5x + 3, −0,6x + 8, 1,5x − 2) ; aucune leçon active de suites récurrentes (FR 1re–Tle) : 2e choix de suitegeom (Collège) et lien #v-toile |
| 43 | Planche de Galton : billes → loi binomiale | Tle FR, Collège | **déjà faite : #v-galton** (binomiale ; l'id binomiale sert aussi en Tle FR, paquet 14 chargé en lycée FR) : pas refaite |

## France
Reprendre les mêmes visualisations là où la notion existe en France (fractions, relatifs, Pythagore, Thalès, fonctions,
probabilités…), avec le vocabulaire français ; propres à la France : **6e** fractions-partage et nombre décimal sur la droite,
**2nde** vecteurs et coordonnées, **1re** dérivée et second degré, **Tle** convexité (tangentes au-dessus / au-dessous).

## Ordre proposé
1. ~~11e : factorisation, système, Archimède, probabilité = fréquence, arbre de probabilités, homothétie, notation scientifique, tableau → courbe~~ (toutes faites le 04.12).
2. ~~Collège : parabole, cercle trigonométrique, vecteurs, réciproque, exp vs linéaire, suite géométrique, valeur absolue~~ (toutes faites le 04.12, Collège).
3. CO 9e–10e : fractions, droite graduée, aire du parallélogramme, somme des angles, proportionnalité.
4. ~~Collège 3e–4e~~ (toutes faites le 04.12) ; France.

## Demandes de l'enseignant du 05.12 (faites par la session principale)

- ~~**PGDC et PPMC en diagramme de Venn**~~ FAIT 05.12 : `#v-venn`. Les pommes (facteurs premiers) de deux nombres dans deux cercles ; l'élève touche une pomme de chaque cercle portant le même nombre → une seule pomme au milieu. PGDC = produit du milieu, PPMC = produit de tout le dessin. 36 et 60, 40 et 28, 45 et 75 (jamais 6 et 8, 12 × 18, 24 et 36). [arith : choix Pommier / Deux cercles]
- ~~**Relatifs : tir à la corde**~~ FAIT 05.12 : `#v-corde`. Forces vertes (positifs) tirent à droite, rouges (négatifs) à gauche ; soustraire = l'équipe qui arrive change de camp (« ↔ Changer de camp ») ; « 💪 Tirer ! » : chaque verte annule une rouge, le noeud part du côté qui reste. 4 calculs + 🎲 (jamais les défis de reladd et rel). Source d'idée : activité de collègues (sources internes, non recopiée). [reladd, rel]

## Lot 4 (06.12, « on arrive à en construire d'autres ? » ; élargi le même jour à la France) — branche agent/app
Inventaire des trous : sonde non commitée `tests/_trous_visu.html` (toutes les sources dans l'ordre de build.py : notions par
classe CH et FR, leçon active ou non, visualisation visible ou non dans le profil). Captures : `5min2maths-presentation/controle/visu_06-12_lot4/index.html`.

### Nouvelles (une par commit, l'élève manipule, après « Devine »)
| Lien | Image mentale | Leçons (classes) |
|---|---|---|
| #v-produit | un rectangle dont les côtés sont les facteurs (signés) ne s'aplatit (aire 0) que si un côté vaut 0 ; (x − 3)(x + 1), (2x − 5)(x + 2) | eq2, eq2fact (11e CO, 3e France) |
| #v-equerre | une équerre appuyée sur deux clous A et B : son coin dessine le cercle de diamètre [AB] ; point libre : obtus dedans, droit dessus, aigu dehors (la réciproque ; le Manipule de cercthales fait déjà glisser C sur le cercle) | cercthales (11e CO, 4e France) |
| #v-charniere | deux côtés 9 et 12 (puis 5 et 12) articulés : barres a² + b² contre c², égalité pile à 90°, aigu / obtus | pythrec (11e CO, 4e France) |
| #v-tenues | t-shirts en colonnes, pantalons en rangées, casquettes = tableau recopié : « + 1 pantalon » = + 1 rangée entière | denombr (11e CO, Tle France) |
| #v-miroir | a < b et leurs images k · a, k · b : k < 0, les flèches se croisent, l'ordre se retourne ; + k ne retourne jamais | ineq (1re Collège, MP, 2nde France) |
| #v-decale | x² ou \|x\| et f(x − a) + b : sommet à glisser, P(1 ; f(1)) → P′(1 + a ; f(1) + b), « − a » retarde x donc à droite | transf (1re Collège) |
| #v-exactes | carré de côté 1 coupé (√2), équilatéral de côté 2 coupé (√3) : sin, cos, tan exacts de 30°, 45°, 60° | trigexact (1re Collège) |
| #v-gravite | triangle à déformer : les trois médianes se croisent toujours en G, chaque médiane en trois parts égales (2 + 1) | droitesrem (1re Collège) |

### Branchements France (visualisations existantes, paquet « frx » de visu.js : accesseurs, valeur suisse inchangée)
thales (ombre, agrandir), simil (agrandir, homothétie), agrand, rotation (calque), pctvar (pourcentages successifs), tabval
(tableau), sci (atome → galaxie, unités), volcone (pyramide ; + Archimède en 3e seulement : boule), diagr (moyenne), vol
(tranches seulement : pas de cône ni de boule en 5e), eq1, eqverif (balance), proba (fréquence ; + arbre en 3e : deux épreuves),
prop, proptab (proportionnalité), aire1 (découpe, enclos), disque (roue ; + aire en parts dès la 5e : pas d'aire du disque en 6e),
echelle6 (carte). Et aire2 → #v-decoupe (9e CO et 5e France, paquet « 11 »). Textes localisés par la leçon (frDom) : € et non
CHF, milliers 50 000, × et non ·, PGCD ; échelle « 1/50 000 » en France (frP() dans #v-carte). Test : tests/visu_fr.html.

### Trous écartés (06.12)
- **Drill habillé ou calcul pur** : 9e opérations sur les décimaux, conversions d'unités (ulong, utemps, ucomp), critères de
  divisibilité, priorités ; 10e scicalc, monomes, eqfrac, carres ; 11e parenth, volcomp, volmanq, gquot ; 1re polyop, factor2,
  eq3, bicarre, eqirr, ineqfrac, ratden, eqspec, fracrat.
- **Déjà couverts** : thalesrec (#v-ombre, #v-agrand), sysgraph et inter (#v-systeme), modaff (#v-taxi), f2expr, f2trois,
  trinfact (#v-parabole), trigrel (#v-cercletrig), racenc (n° 33, décision du 05.12).
- **optim** : #v-enclos porterait l'image (corde de 20 m, carré de 25 m²) mais donnerait les réponses des défis d'optim
  (20 m, largeur 5, 25 m²) : pas branché.
- **France** : factor (trinôme en tuiles, hors programme du collège), affine en 3e (leçon écrite, pas de Manipule), probarbre
  (même urne que ses défis), aireint (aire signée, pas des rectangles), proba6 (sac de boules, pas de fréquences en 6e), symax
  (#v-pliage travaille dans un repère avec des négatifs), tabform5 (notation f(x) avant la 3e), quartiles et angles (leçons écrites).
- **Plus tard** — FAITES au lot 5 (06.12, voir plus bas) : airepyr (le triangle rectangle caché dans la pyramide :
  hauteur, apothème, demi-côté), ineq2 (signe d'une parabole), euclide 1re (hauteur et projections : h² = p · q en aires),
  tauxvar 1re France (pente de la sécante), sysineq (demi-plans).

## Lot 5 (06.12, « continue le travail de visualisations ») — branche agent/app, À FUSIONNER (pas dans la publication du 06.12)
D'abord les cinq idées « Plus tard » du lot 4, puis un nouvel inventaire (sonde non commitée `tests/_trous_visu.html`), dans
l'ordre : 1re–2e Collège, 3e–4e Collège, 6e–5e France, lycée français, 9e–10e CO. Captures (profils CH et FR) :
`5min2maths-presentation/controle/visu_06-12_lot5/index.html`. Code : bloc « lot 5 » en fin de visu.js (paquet « v ») ; outils du
lot 4 partagés par `VISU._h4` ; produit écrit par profil (FX : « × » en France, « · » en Suisse).

### Nouvelles (une par commit, l'élève manipule, après « Devine »)
| Lien | Image mentale | Leçons (classes) |
|---|---|---|
| #v-apotheme | pyramide de verre (base 14) à tourner et à hausser ; on « sort » le triangle hauteur – demi-côté – apothème, rectangle au centre de la base | airepyr (11e CO) |
| #v-signe | x promené : trait de l'axe à la courbe, vert au-dessus, rouge au-dessous ; la bande du signe se peint ; deux zéros, zéro double, aucun | ineq2 (1re Collège, 1re France) |
| #v-hauteur | C glisse sur le demi-cercle (AB = 12) : carré h² et rectangle p × q quadrillés, toujours de même aire ; mode Euclide AC² = c × p | euclide (1re Collège) |
| #v-fantome | trajet d'une voiture qui ralentit : un fantôme à vitesse constante sur la sécante part et arrive avec elle ; sa vitesse = taux moyen | tauxvar (3e Collège, 1re France) |
| #v-zones | deux conditions = deux zones sur la droite ; la solution est la partie commune ; sens à retourner, large / stricte, x d'essai à deux lampes | sysineq (1re Collège) |
| #v-verticale | une règle verticale balaie : deux points sur une verticale = pas une fonction ; parabole, cercle, demi-cercle, couchée, hyperbole | graphefct (1re Collège) |
| #v-horizontale | sin x = k : une hauteur coupe le cercle en deux points, la courbe déroulée y repasse à chaque tour (+ 360°) ; cos : la verticale | trigeq (2e Collège, MP) |
| #v-hyperbole | P glisse sur 6/x : le rectangle de O à P change de forme, jamais d'aire ; « x × 2 » → deux fois moins haut | racinv (1re Collège, 2nde France) |
| #v-reunion | 25 issues, deux disques à déplacer ; « Compter A puis B » : le milieu reçoit 2 ; n(A ou B) = n(A) + n(B) − n(A et B) | probaxiomes (3e Collège, 2nde France) |
| #v-diagonales | les extrémités des diagonales se déplacent sur un quadrillage : même milieu, même longueur, perpendiculaires → le nom ; fabriquer les quatre | quadri (9e CO, 5e France) |

sysineq : au Collège, c'est un système à UNE inconnue (x > a et x ≤ b) ; les demi-plans (idée du lot 4) seraient hors programme,
d'où les deux zones sur la droite.

### Trous écartés ou remis (06.12, lot 5)
- **Donneraient les réponses des défis** (le « Manipule » est déjà le geste) : mediatrice (6e France : défis « déplace M pour que
  MA = MB »), variations (3e Collège, 1re France : défis « déplace le point jusqu'au maximum de x³ − 3x »), optimderiv (comme optim).
- **Drill habillé ou calcul pur** : 6e–5e France décimaux (decadd, decmul, decdiv, dec10, decread, decprob), ulong, utemps, prio,
  divcrit, pow9, litelab, tradexpr, ordgr, filtre6 ; 1re–2e Collège polyop, factor2, eq3, bicarre, ratden, eqirr, ineqfrac, eqspec,
  fracetage, fracrat, polydiv, expfrac, logbase ; 3e–4e derivref, derivregles, derivprodquot, derivcomp, intparties, intsubst ;
  9e–10e scicalc, monomes, eqfrac, carres, fracops, grandmanq, change, numer.
- **Déjà couverts ou à brancher** : ineqgraph (2e Collège : #v-signe pourrait y être branché, à vérifier contre ses défis), compo
  (#v-tuyaux), homog (#v-decale), fracper (9e : #v-restes, à vérifier contre ses défis), asymptotes (#v-limite), varalea
  (espérance = #v-equilibre, à vérifier).
- **Plus tard (portent le sens)** : derivth (Rolle et Lagrange : la tangente parallèle à la corde), cercle et cart (2e Collège,
  1re France : l'équation du cercle = Pythagore du point qui tourne), eqdiff (champ de directions), cercle6 (6e France : les
  points à distance r), polyreg (10e : angles du polygone régulier), airelat (10e : prisme et cylindre déroulés), géométrie de
  l'espace de 3e Collège (vect3d, plans, droite3d : 3D lourde).

### Tests
tests/visu.html (bloc « lot 5 ») : chaque visualisation recalculée sur le dessin ; **dansSvg** : la boîte de chaque texte dans le
viewBox (aucun texte rogné au bord, après le « 0 » du débit) ; chevauchements ; 360 px. **Correction du 06.12** : les tests du
lot 4 (et ceux du lot 5 au début) mesuraient une boîte DÉTACHÉE de la page (les leçons testées avant redessinent #app) : getBBox
et les largeurs valaient 0, dans360 et chev ne voyaient rien. Boîte remise dans la page : trois défauts du lot 4 trouvés et
corrigés (#v-exactes « 1 » rogné en bas ; #v-decale étiquettes superposées). tests/visu_fr.html : leçons du lot 5 en profil
suisse (toutes les sources, graphefct est dans ch1c_trous.js) et françaises (ineq2, tauxvar 1re ; racinv, probaxiomes 2nde ;
quadri 5e), « × » en France et « · » en Suisse.

## Lot 6 (06.12 soir, « encore plus de visualisations ») — branche agent/app, À FUSIONNER le 07.12
D'abord les « Plus tard » du lot 5, puis les « déjà couverts, à brancher » (vérifiés contre les défis : branchés seulement si
aucune valeur des défis n'est affichée), puis des trous France. Captures (profils CH et FR) :
`5min2maths-presentation/controle/visu_06-12_lot6/index.html`. Code : bloc « lot 6 » en fin de visu.js (paquet « v »), outils
`VISU._h` / `VISU._h4` ; produit par profil (FX).

### Nouvelles (une par commit, l'élève manipule, après « Devine »)
| Lien | Image mentale | Leçons (classes) |
|---|---|---|
| #v-lagrange | C promené sur la courbe : la tangente devient parallèle à la corde AB (f'(c) = pente de la corde) ; bouton Rolle (f(a) = f(b), tangente horizontale), autre corde ; A et B déplaçables | derivth (3e Collège) |
| #v-pythcercle | P tourne sur le cercle : le triangle rectangle x − a, y − b, r ; la somme des carrés reste r² ; centre et rayon réglables | cercle, cart (2e Collège ; 2nde et 1re France) |
| #v-champ | champ de pentes ; on lâche un bouchon (y(0)) et la solution suit le courant ; y' = −0,8y + 4 (équilibre y = 5) et y' = 0,4y | eqdiff (4e Collège, Tle France) |
| #v-pizza | polygone régulier = pizza de n parts : angle au centre 360° ÷ n ; parts écartées : deux angles de base se rejoignent au sommet = 180° − 360° ÷ n | polyreg (10e CO) |
| #v-deroule | prisme (base 3-4-5) ou cylindre (r = 2) qu'on déroule : rectangle périmètre × hauteur | airelat (10e CO) |
| #v-kashi | charnière : deux côtés (7 et 5) et l'angle γ ; la hauteur (aire = ½ · a · b · sin γ) et le troisième côté (Al-Kashi, correction −2ab · cos γ qui change de signe) | triaire, sinlaw (2e Collège) |
| #v-regleh | règle horizontale y = k : combien d'antécédents ? injective si jamais deux points | bijection (2e Collège) |
| #v-compas | planter des points : sur le cercle (OM = r), dedans (disque), dehors | cercle6 (6e France) |
| #v-hauteurs | trois choix de base, trois hauteurs, une seule aire ; A déplaçable (x ∈ [0 ; 9], pied dans le cadre) | hauteurs5 (5e France) |
| #v-camembert | effectifs → parts de 360° (angle = effectif ÷ total × 360°) | statfreq (5e France) |

### Branchements de visualisations existantes
compo → #v-tuyaux et ineqgraph → #v-signe (paquet 12s : 2e Collège, Tle France pour compo) ; fracper → #v-restes (9e CO) et
varalea → #v-equilibre (paquet 11 : 4e Collège, 1re France). Écartés : **homog** (#v-decale n'a ni 1/x ni asymptote),
**asymptotes** (#v-limite affiche y = 2, réponse d'un défi).

### Écartés ou reportés (lot 6)
- Espace 3e Collège (vect3d, plans, droite3d) : 3D lourde, reporté.
- Leçons du lycée français à défis générés au hasard (mode « guide », tauxevol…) : non vérifiables contre les défis.
- optim, variations, mediatrice, symax : la leçon se manipule déjà (le « Manipule » est le geste).

### Tests
tests/visu.html (bloc « lot 6 », L6-1 à L6-10) : chaque valeur recalculée sur le dessin (pente de la tangente = pente de la corde,
somme des carrés = r², pente du champ en angle < 0,03 rad, angles du polygone, périmètre et aire déroulés, Al-Kashi, antécédents,
distances au centre, aires égales des trois bases, angles du camembert) ; dansSvg, chev, 360 px ; branchements vérifiés.
tests/visu_fr.html : 8 leçons françaises et 13 suisses du lot 6, « × » / « · » par profil (eqdiff FR et CH, triaire).

## Lot 7 (06.12 soir, « d'autres visus », en autonomie) — branche agent/app-visu7, À FUSIONNER
Sept idées du coordinateur, vérifiées contre les liens existants et contre les défis de chaque leçon (aucune valeur des défis ni
du Devine au départ). Code : bloc « lot 7 » en fin de visu.js (paquet « v ») ; textes par profil (FX). Captures :
`5min2maths-presentation/controle/visu_06-12_lot7/index.html`.

### Nouvelles (une par commit, l'élève manipule, après « Devine »)
| Lien | Image mentale | Leçons (classes) |
|---|---|---|
| #v-inscrit | A, B, M déplaçables sur le cercle : l'angle en M ne change pas tant que M reste sur le même arc et vaut la moitié de l'angle au centre (arc intercepté surligné) ; M sur l'autre arc : il intercepte l'autre arc (somme 180°) | angles (11e CO, Collège ; en France : parallèles seulement, angles inscrits hors programme) |
| #v-diviseurs | n carrés (2 à 36) rangés en r rangées : plein → deux diviseurs ; trous en pointillés sinon ; tous les rectangles trouvés → liste des diviseurs, premier = une seule rangée | premiers (9e CO, 4e France ; après le pommier) |
| #v-ensembles | 8 nombres à ranger dans ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ emboîtés (toucher le nombre puis la case) ; trop petit : « il n'y est pas » ; trop grand : « pas le plus petit » | ensco (9e CO) |
| #v-carre | x² + bx en tuiles (b = 2, 4, 10), rectangle coupé en deux, coin (b/2)² : x² + bx = (x + b/2)² − (b/2)² ; x réglable, vérification numérique | f2formes (1re Collège, 1re France ; après la parabole) |
| #v-cone | r et g réglables : le secteur de rayon g dont l'arc = 2πr ; angle 360° · r ÷ g, aire latérale πrg ; même échelle que le cône | volcone (11e CO ; après pyramide et Archimède) |
| #v-trigsim | angle 35°, 50° ou 65°, hypoténuse de 2 à 10 : côtés qui changent, rapports opp ÷ hyp, adj ÷ hyp, opp ÷ adj fixes ; triangles déjà vus en pointillés | trigo (1re Collège, MP ; après l'échelle) |
| #v-boite | 11 valeurs déplaçables sur un axe 0–20 : Q1 (3e), médiane (6e), Q3 (9e) et la boîte suivent ; valeur extrême : seules les moustaches bougent. Avec 11 valeurs les deux conventions coïncident ; la règle affichée suit le profil (moitiés en Suisse, rangs n/4 et 3n/4 en France) | quartiles (MP, 3e et 2nde France ; après la médiane) |

### Écartés (lot 7)
- **multdiv** : la leçon range déjà 12 et 18 jetons en rectangles (le geste EST le défi) : #v-diviseurs y donnerait les réponses.
- **airelat** (10e) : pas de cône au programme de 10e (11ES1.01 et 11GM2.04 : 11e) ; le cône va sur volcone.
- **ensembles** (1re Collège, 2nde France) : la leçon porte sur les intervalles, pas sur ℕ, ℤ, ℚ, ℝ.
- **stats** : la boîte à moustaches va sur quartiles (stats garde moyenne et médiane).

### Tests
tests/visu.html (bloc « lot 7 », L7-1 à L7-7) : angle en M et angle au centre mesurés sur le dessin (6 positions de A et B ×
21 positions de M), constance sur un arc, somme 180° des deux arcs ; carrés et trous comptés pour n = 2 à 36 et toutes les
rangées, premier ⇔ deux diviseurs ; chaque nombre accepté seulement dans son plus petit ensemble, explications, pastille
dessinée dans sa case ; aires des tuiles aux trois étapes (3 b × 3 x) ; angle et rayon du secteur mesurés, arc = 2πr ; côtés
dessinés = hyp · sin / cos, rapports affichés identiques de k = 2 à 10 ; quartiles = deux conventions, boîte et médiane
dessinées ; départs ≠ défis ; dansSvg, chev, 360 px ; dans la leçon après « Devine » et par lien #v-…
tests/visu_fr.html : leçons françaises premiers (4e), f2formes (1re), quartiles (2nde) ; angles (5e) et quartiles (3e) n'ont pas de « Devine », donc pas de Visualise ; leçons suisses du lot 7 (dont ensco).

## Lot 8 (09.12, « travaille sur de nouvelles visualisations », session principale) — branche agent/app-visu8, À FUSIONNER
Inventaire des trous (notions sans `VISU.lesson`, script de la session, non commité) : 11e gquot, formule ; 1re Collège polyop,
factor2, eq3, sys3, domaine, fimg, inter ; 2e Collège eqrat, homog (la leçon règle a et d : le geste est le défi, écarté) ; 10e probeq, vitesse ; 9e prio. Déjà écartés (calcul pur, lots 4 et 5) : polyop (gquot repris : #v-densite porte le sens de ρ = pente), factor2,
eq3 ; sys3 (3D lourde) ; vitesse (la leçon se manipule déjà, mais sans le graphe : #v-horaire ajouté). Code : bloc « lot 8 » en fin de visu.js (paquet « v »).

### Nouvelles (une par commit, l'élève manipule, après « Devine »)
| Lien | Image mentale | Leçons (classes) |
|---|---|---|
| #v-images | Deux courbes (parabole (x − 1)² − 2, cubique (x³ − 12x) ÷ 4) ; « x → image » : la verticale coupe une seule fois ; « image → préimages » : la droite y = k coupe 0, 1, 2 ou 3 fois, préimages dessinées et lues ; « antécédent » en France | fimg (1re Collège, MP) |
| #v-domaine | La fonction est une machine : x promené sur la droite graduée, calcul étape par étape ou « casse » (racine d'un négatif, division par 0) ; marques vertes / croix rouges ; le domaine se colore après des essais des deux sortes | domaine (1re Collège, MP) |
| #v-barres | Modèle en barres : consécutifs (somme 63), âges (3 fois, 52), partage (8 de plus, 50) ; l'élève règle n jusqu'au total ; « Ranger » regroupe les n et les morceaux connus : 3n + 3 = 63 | probeq (10e, 11e CO) |
| #v-oignon | La lettre au centre, les opérations en couches (dernière faite = dehors) ; l'élève choisit l'opération contraire de la couche du dehors ; l'équation et un exemple chiffré suivent (°C → °F, disque, pyramide) | formule (11e CO) |
| #v-horaire | Scooter (20 à 80 km/h) contre un bus de repère à 40 km/h ; le graphe distance-temps se trace : la vitesse est la pente ; pause de 30 min = palier, la vitesse moyenne est la pente de la corde (pointillé rouge) | vitesse (10e CO) |
| #v-densite | Fer, verre, bois : une droite par matière, de pente ρ ; même volume → trois masses ; même masse → trois volumes | gquot (11e CO) |
| #v-intersection | Parabole y = x² − 2x fixe, droite y = mx + q réglée : 0, 1 (tangente) ou 2 points ; l'équation réduite et Δ suivent, le signe de Δ se voit | inter (1re Collège, MP) |
| #v-parasite | Les deux membres dessinés (x² ÷ (x − 1) = 1 ÷ (x − 1) ; 6 ÷ (x + 1) = x) ; « Multiplier » : un point commun de plus apparaît, exactement sur la verticale interdite, cerclé et rejeté | eqrat (2e Collège) |

### Branchement d'une visualisation existante
- droites (2e Collège, MP) → #v-pente (droites 1,5x − 1 et −0,75x + 2 : jamais les points ni les réponses des défis).

Valeurs jamais celles du Devine ni des défis (x² − 3, 6, 13, −4 ; √(x − 3), 1 ÷ (x − 7), √(x + 5), 1 ÷ (x² − 16) ; sommes 36, 48,
75, 98 ; P = 4c, v = d ÷ t, A = (B + b) · h ÷ 2). France : fimg (2nde) non branché pour l'instant (paquet frx, à vérifier).

### Tests
tests/visu.html (bloc « lot 8 », L8-1 à L8-4) : images = calcul de f pour 17 x × 2 courbes, préimages = racines (|f(z) − k| < 10⁻⁶),
points dessinés = nombre de préimages pour 23 hauteurs, 0/1/2 (parabole) et 1/2/3 (cubique) vus, sommet et contact ; domaine :
3 fonctions × 21 x, verdict = règle, bilan avec le domaine ; barres : 3 situations × 30 n, total = formule, « juste » pour la
seule solution, équation et équation réduite ; oignon : toute autre opération refusée à chaque étape, l'équation suit, couches
dessinées, lettre isolée ; dansSvg, chev, 360 px ; dans la leçon après « Devine » et par lien #v-….

## Lot 9 (10.12 au soir, « tu nous fais des petites visu ? ») — branche agent/app-visu9, À FUSIONNER
Inventaire des trous (sonde non commitée `tests/_trous_visu.html`, sources dans l'ordre de build.py) : notions de 11e CO, puis 1re
Collège, puis 10e, puis 9e sans `VISU.lesson`. Calcul littéral de 11e : litequiv (tuyaux), distrib (rectangle4), factor, idrem
avaient déjà la leur ; manquaient valnum, reduire, parenth, litecr, litinterp, demoalg. Code : bloc « lot 9 » en fin de visu.js
(paquet « v »), outils `VISU._h4` et `VISU._h8` (repère et courbes du lot 8). Captures :
`5min2maths-presentation/controle/visu_10-12_lot9/index.html`.

### Nouvelles (une par commit, l'élève manipule, après « Devine »)
| Lien | Image mentale | Leçons (classes) |
|---|---|---|
| #v-allumettes | n carrés (ou triangles) d'allumettes ; l'élève allume chaque morceau de l'expression : « 3n » = les 3 allumettes qu'ajoute chaque carré, « + 1 » = la première ; 2e lecture 4n − (n − 1) (murs partagés comptés deux fois) | litinterp (11e CO, Collège, MP) |
| #v-niveler | 3, 4 ou 5 entiers consécutifs en lignes de cubes : « Ranger » → lignes égales (3(n + 1), 5(n + 2)) ou 2 cubes de trop (4 consécutifs : jamais un multiple de 4) ; deux impairs = paires + un point seul, les deux seuls font une paire ; on change n APRÈS le rangement : il marche encore = la preuve | demoalg (11e CO, 1re Collège) |
| #v-semblables | tuiles x², x, 1 : la somme et la « fusion » proposée ; x au curseur : x + 4x = 5x et 2x² + x² = 3x² gardent la même aire pour tout x ; 3x + 3 ≠ 6x et x² + 2x ≠ 3x² ne sont égales qu'en x = 1 (hasard) | reduire (10e–11e CO, Collège, MP ; 5e–3e France) |
| #v-diagpave | pavé a × b × c à tourner (curseurs) : 1. triangle du sol (a, b, d), 2. triangle debout (d, c, D), 3. D² = a² + b² + c² (d² suffit) | pythfig (10e–11e CO, Collège ; 4e France) |
| #v-patates | les entiers de 1 à 24 dans deux patates P et Q (propriétés au choix) : « si P, alors Q » vraie ⇔ P tout entière dans Q ; contre-exemples en rouge ; ⇄ réciproque ; contraposée = Q éteint, on regarde hors de Q | implication (1re Collège) |
| #v-branche | √(…) = droite ; « Élever au carré » fait apparaître la branche −√ (pointillés) : la solution parasite est dessus (membre de droite négatif) ; √(x + 1) = x − 1, √(2x + 3) = x, √(x + 2) = x ÷ 2 + 1 (aucune) | eqirr (1re Collège) |
| #v-membres | 2(x − 1) + 1 = mx + p, chaque membre une droite (curseurs m, p) : croisement = une solution ; parallèles = écart constant, 0x = p + 1, aucune ; confondues = 0x = 0, toutes | eqspec (1re Collège, MP) |

Valeurs jamais celles du Devine ni des défis : pas de taxi 2,5k + 6 ni n(n + 1) (litinterp) ; pas de deux pairs consécutifs ni
n(n + 10) + 25 (demoalg) ; pas de 3x + 2x² (Devine de reduire) ; pavé 4 × 4 × 7 au départ (pas 2 × 3 × 6, 9 × 12, 6 × 8) ; ni
« multiple de 4 » ni « premier » (implication : contre-exemple 6 du défi ; contrex : 2) ; pas de √(x + 3) = x − 3 ni √(x + 7)
(eqirr) ; membre de gauche 2x − 1 absent des défis d'eqspec (3x + 1 = 3x + 4, 2x + 3 = 2x + 5, 3(x + 1) = 3x + 3, 4x + 1 = x + 1).

### Trous écartés (lot 9)
- **Drill habillé ou déjà écartés** : 11e litecr (conventions d'écriture), parenth (le Manipule retourne déjà les signes au
  toucher ; un « sac de tuiles » redirait le même geste), valnum (« la lettre est une case » : pas d'image au-delà de la
  règle des parenthèses), scicalc, eqfrac, volcomp, volmanq, ucomp, probeq2 ; 1re polyop, factor2, eq3, bicarre, ratden, ineqfrac,
  geocomb, tradalg ; 10e monomes, carres, eqfrac, scicalc, grandmanq, voldecomp ; 9e décimaux, ulong, utemps, prio, divcrit, pow9,
  tradexpr, ordgr, change.
- **Déjà couverts** : thalesrec, sysgraph, f2expr, f2trois, trinfact, trigrel, modaff, racenc (lots 4 et 5) ; contrex
  (n² + n + 41 : la patate n'y apporterait rien, les défis sont des calculs).
- **À brancher après vérification contre leurs défis (pas fait)** : lectgraph (#v-images), interpar (#v-intersection).
- **Plus tard (portent le sens)** : 9e fractout (fraction d'une quantité en barres), relrep (comparer des relatifs : plus froid =
  plus petit), numer (systèmes de numération : le compteur qui échange 10 contre 1, ou 2 contre 1), repere3d (11e : repérer un
  point dans l'espace, coin de la pièce), affzero (1re : zéro et signe d'une fonction affine, proche de #v-signe), morceaux.

### Tests
tests/visu.html (bloc « lot 9 », L9-1 à L9-7) : allumettes comptées sur le dessin (2 motifs × 8 n, aucune superposée, groupes,
murs partagés), lignes de cubes et reste (3 cas × 9 n, rangé ou non), deux impairs ; aires des tuiles dessinées = valeur des
expressions (4 sommes × 11 x), égalité ⇔ semblables ou x = 1 ; pavé : coins 3D des trois côtés, d², D², 3 arêtes cachées, angles
droits (6 pavés × 5 vues × 3 étapes) ; patates : 25 couples × 2, chaque nombre dans les bonnes ellipses, verdict = inclusion,
contraposée ; branche : solutions après le carré, vraies / parasites, points dessinés, x de −4 à 6 ; membres : 13 × 9 droites,
une / aucune / toutes, écart constant ; dansSvg, chev, 360 px ; leçons après « Devine » et liens #v-…
tests/visu_fr.html : reduire (5e, 3e) et pythfig (4e) en France ; litinterp, demoalg (11e, 1re), reduire, pythfig, implication,
eqirr, eqspec en Suisse ; litinterp, demoalg, implication, eqirr, eqspec ne sont pas des notions françaises.
