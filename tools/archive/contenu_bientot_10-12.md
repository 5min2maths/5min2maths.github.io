# /contenu — lignes « Je sais… » « bientôt » des classes suisses (10.12.2026)

Branche `agent/contenu` (base master db4818e), non publiée, non fusionnée. Mission : les 25 lignes « bientôt » de 9e, 10e, 11e,
1re–4e Collège (France et MP exclues). Règle suivie : rattacher si une notion couvre vraiment ; sinon créer des formes au standard
(3 niveaux, ≥ 3 formes par niveau là où la notion en a déjà, pas à pas, pièges, contextes variés, figures sans la réponse) ;
sinon « en classe ». **Résultat : plus aucune ligne « bientôt » dans les classes suisses** (tools/jesais.py : 0 partout ;
révisions hors décompte).

## Commits
- 9cc25d2 — 13 lignes rattachées (specs + src/jesais.js)
- 143ce85 — 1re Collège : justifier un calcul d'angle (1.GE.01e)
- de55e4e — 10e : trapèze par la formule, vocabulaire du monôme
- b11e5b6 — 9e : représenter une fraction, suites, axes / centre de symétrie, développements ; figures fracArea, fracLine, nets, netNum, symFig
- 29a0aca — 3e : polyfact étiqueté en 3e ; MA2 : dériver arcsin, arccos, arctan
- a996bca — 2e : équation vectorielle et paramétrique d'une droite
- 9a5c875 — 4e MA2 : fonction définie par une intégrale
- 85c5bbc — src/jesais.js régénéré (mesure du worktree)
- 6d002d4 — rappels propres aux nouvelles techniques, techniques MA2, référence suisse

## Ligne par ligne
| Classe | Ligne | Décision | Où |
|---|---|---|---|
| 11e | valeur exacte (π, √), puis approchée | rattachée | @volcone @vol (kπ exact, cône approché) |
| 1re Coll. | justifier un calcul d'angle (1.GE.01e) | créée | angles niv. 2–3 : justif-propriete, justif-hypothese, justif-erreur |
| 10e | π : résultat exact puis arrondi | rattachée | @disque (périmètre, secteur) |
| 10e | aire d'un trapèze (formule) | créée | aire3 : trapeze-formule (niv. 1), trapeze-prix, trapeze-unites (niv. 2) |
| 10e | coefficient, partie littérale, degré d'un monôme | créée | monomes : vocab-coef, vocab-partie, vocab-degre (niv. 1), vocab-degre-produit, vocab-semblables (niv. 2) |
| 9e | proportionnalité dans un graphique | rattachée | @fctlec (reco-graphe, coef-graphe) |
| 9e | représenter une fraction (9NO6.01) | créée | fracrep : repr-figure, repr-droite (1), repr-quadrillage, repr-droite-2, repr-placer (2), repr-placer-equiv, repr-unite, repr-quel-point (3) ; ref_co 9NO6.01 + filtre 9NO6.02 |
| 9e | compléter une suite, trouver sa règle | créée | litelab : suite-suivant, -manquant, -pas (1), -mult, -ecarts, -rang (2), -allumettes, -quel-rang, -expression (3) |
| 9e | axes et centre de symétrie d'une figure | créée | isom : axes-figure, axes-lettre (1), centre-figure, centre-lettres, axes-regulier (2), axes-centre-qc, centre-lettres-6 (3) |
| 9e | reconnaître le développement d'un cube, pavé, prisme | créée | solides : patron-cube-lequel, patron-prisme, patron-pave-* (1–2), patron-oppose (2), patron-oppose-plier, patron-cube-combien (3) ; pliage simulé |
| 2e Coll. | polynôme par conditions | rattachée | @polyexpr |
| 2e Coll. | cas ambigu du théorème du sinus | rattachée | @sinlaw (ambigu) |
| 2e Coll. | déterminant (colinéarité, aire) | rattachée | @vecteurs @cart (aire-determinant) |
| 2e Coll. | droite en équation vectorielle, paramétrique | créée | vecteurs : param-point, param-deux-points (1), param-t, param-reduite (2), param-reduite, param-axe (3) |
| 3e MA1 + MA2 | factoriser un polynôme (racine évidente) | réparée | polyfact servait déjà des questions en 3e, sans étiquette (0 forme mesurée) : étiquetées (racine-donnee, racine-evidente, bicarree, racine-frac) |
| 3e MA1 + MA2 | limite de sin x / x | rattachée | @limites (sin-ax-bx, sin-factorise) |
| 3e MA1 + MA2 | position par rapport à une asymptote | rattachée | @asymptotes (position-ah, oblique-position) |
| 3e MA1 + MA2 | tangente de pente donnée | rattachée | @tangente (point-pente) |
| 3e MA2 | dériver arcsin, arccos, arctan | créée (MA2) | derivcomp : arc-reference, arctan/arcsin/arccos-compose (2), + arctan-produit (3) |
| 4e MA2 | équation différentielle xy′ − 3y | rattachée | @eqdiff (x-y-prime) |
| 4e MA2 | fonction définie par une intégrale | créée (MA2) | integrale : fint-derivee, fint-valeur (2), fint-composee, fint-extremum (3) |

(25 lignes en comptant séparément 3e MA1 et MA2 ; aucune laissée, aucune passée « en classe ».)

## Exemples (deux par notion créée)
- **1re Coll., angles (justif-\*)** : « Le triangle ABC est isocèle en A et ABC = 68°. On écrit : ACB = 68°. Quelle propriété justifie cette étape ? » (4 propositions) ; « [AB] diamètre, CAB = 36°, on cherche OCB. Étape 1 : ACB = 90° (Thalès) ; étape 2 : ABC = 144° (angles supplémentaires) ; … Quelle est la première étape fausse ? »
- **10e, aire3 (trapèze)** : « Aire d'un trapèze de bases 16 cm et 5 cm, hauteur 7 cm (cm²) » → 73,5 ; « Plaque de verre en trapèze : grande base 1,7 m, petite base 70 cm, hauteur 90 cm. Aire en m² » → 1,08.
- **10e, monomes (vocabulaire)** : « Coefficient du monôme −9a²b³ ? » → −9 ; « On multiplie −6x⁴y³ et −5x²y². Degré du résultat ? » → 11.
- **9e, fracrep (repr-\*)** : figure (disque, bande, quadrillage) « Quelle fraction de la figure est coloriée ? » ; « La bande de 6 carreaux représente 3/8 d'une tablette. Combien de carreaux compte la tablette ? » → 16 ; droite graduée « Quel point représente 1/4 ? » (A, B, C ; un piège = le numérateur sans amplifier).
- **9e, litelab (suite-\*)** : « Complète la suite 12 ; 16 ; 21 ; 27 ; 34 ; … » → 42 ; « Rangée de carrés en allumettes : 4, 7, 10 allumettes pour les figures 1, 2, 3. Combien pour la figure 25 ? » → 76.
- **9e, isom (axes-\*, centre-\*)** : « Combien d'axes de symétrie a ce triangle équilatéral ? » (figure) → 3 ; « Combien de ces lettres ont un centre de symétrie ? N, R, G, Z, I, W » → 3.
- **9e, solides (patron-\*)** : « Un seul de ces trois assemblages de 6 carrés est un développement du cube. Lequel ? » (figure) ; « On plie ce développement (faces numérotées) : quelle face sera opposée à la face 2 ? ». Validité et faces opposées calculées par pliage simulé (foldCube), contrôlé à la main sur des cas 1-4-1, 2-3-1, 3-3.
- **2e Coll., vecteurs (param-\*)** : « (x ; y) = (5 ; 1) + t(−3 ; −2). P(17 ; 9) est sur la droite : pour quelle valeur de t ? » → −4 ; « x = 3 − 5t, y = 3 − 4t : équation réduite » → y = 4/5 x + 3/5.
- **3e, polyfact (étiquetage)** : « Sachant que 3 est racine de P(x) = x³ − 9x² + 23x − 15, résous P(x) = 0 » ; « Résous x⁴ − 25x² + 144 = 0 » (formes existantes du générateur, désormais comptées).
- **3e MA2, derivcomp (arc-\*)** : « Pour f(x) = arccos(3x), calcule f′(4/13) (valeur exacte) » → −39/5 ; « Pour f(x) = x·arctan x, calcule f′(−1) (au centième, radians) » → −1,29.
- **4e MA2, integrale (fint-\*)** : « G(x) = ∫₀^{x²} (3t + 4) dt. Calcule G′(−2) » → −64 ; « F(x) = ∫₀ˣ (−t² + 11t − 24) dt : minimum local en ? » → 3.

## Tests
`nice python3 build.py` puis, une page à la fois : chapitre_classe, poids, suisse, france, separation, plusdefi (**vert**, y compris
plusdefi, rouge sur master avant) ; pages de thème : defis9, riche910, variete_niveaux, vraisemblance_soir, riche2, defis2c, college34,
college4, ref_co, ref_matu, pas_a_pas : **vertes**. Deux échecs corrigés en route : defis9 (rappel_technique : 4 techniques sans rappel
adapté → rappels RAPX ajoutés dans src/lessons2.js) et ref_matu (formes MA2 sans technique → T14.derivcomp, T15.integrale).
**suisse.html : référence régénérée** (tools/suisse_ref.py ; 9 notions-profils voulues : 9e fracrep, litelab, isom, solides ; 10e aire3,
monomes ; 1re angles ; 2e vecteurs ; 3e polyfact), puis verte. Poids : vert, **aucun plafond relevé**. docs/ restauré (jamais commité).
Volumes (worktree) : 9e 783 → 809 formes, 10e 1'056 → 1'065, 1re 1'144 → 1'148, 2e 507 → 512, 3e MA1 445 → 450 (niveaux < 3 formes
8 → 6), 3e MA2 492 → 503, 4e MA2 526 → 530. `tools/jesais.py --verif` : à jour (avec JESAIS_VOL du worktree).
**Attention à la fusion** : src/jesais.js a été généré avec la mesure du worktree ; sur master, relancer tools/volumes.py avant
tools/jesais.py, sinon 9NO6.01 et 1.GE.01e (codes) repasseraient « bientôt » avec l'ancienne mesure.

## Points à décider
1. Les lignes rattachées par `@notion` seule portent le drapeau « au-delà du programme » (5e champ = 1, règle de jesais.py)
   alors que ce sont des lignes du programme. Décision 4 du 09.12 : l'au-delà n'est pas montré aux élèves → si l'app finit par lire
   ce drapeau, ces lignes disparaîtraient. Proposition : écrire `@notion*` (« au programme mais absent du référentiel extrait »).
2. Granularité : un rattachement `@notion` compte toutes les formes de la notion (ex. « suites » = tout litelab 9e). Un filtre
   par formes pour les lignes @ (comme FORMES9 pour les codes) serait plus juste.
3. Révisions hors décompte encore « bientôt » : 11e « compléter une suite » (formes de 9e réservées à la 9e), 1re Collège « arc et
   secteur ». Hors mission.
4. Outil des maquettes : je_sais_gen.py lit maintenant JESAIS_VOL (comme jesais.py) ; notion_formes.json mis à jour à la main
   (9e fracrep 15, litelab 17, isom 14, solides 14 ; 10e aire3 20, monomes 14 ; 1re angles 21 ; 2e vecteurs 16 ; 3e polyfact 4,
   derivcomp MA2 18 ; 4e MA2 integrale 23).

## Suite complète après la fusion (96081fc) : 4 échecs corrigés (commit 87d6074)
Je n'avais pas lancé ces pages avant la fusion.
1. **corrige_valeur#jeu=co** (« absente | isom-2 ») : les corrigés de centre-lettres, centre-figure (réponse 1/2) et
   patron-cube-combien ne contenaient pas la valeur attendue. Ils la donnent maintenant (« soit 3 lettres », « Non (réponse 2) »).
2. **niveau34** (derivcomp 14, integrale 15 : défauts MA2) : la règle du test est juste (forme MA2 = guide d'au moins 2 étapes).
   arc-reference et fint-derivee n'avaient qu'une étape. Ajouté : sens de variation de arcsin/arccos/arctan puis numéro, et
   coefficient de F'(x) puis F'(x0). Le test n'a pas été modifié.
3. **parcours#section=niv10** (aire3 2) : trapSituation, ajoutée en 8e entrée, faisait passer quart-disque et
   demi-disque-fenetre sous 5 tirages sur 60. Elle est fusionnée avec trapeze-decoupe dans une seule entrée (tirage de l'une ou l'autre), ce qui ramène la liste à 7 entrées.
4. **revues_eleves** (retours, « angles-2-5 [equation-cercle] indice qui cite une forme absente ») : un défaut ancien, révélé
   parce que mes formes justif-* ont décalé les tirages. Dans HINT_VAR.angles, la regex des parallèles commençait par
   `^(…|equation|…)` sans ancre de fin, donc elle captait equation-cercle avant l'indice angle inscrit / angle au centre (qui existait).
   Correction : `equation(?!-cercle)`.
Relancées une à une après build.py, toutes vertes :
- les quatre pages ;
- corrige_valeur jeu=c12, c14 et c15 ;
- chapitre_classe, suisse et poids.
suisse : référence régénérée (10e aire3, 1re angles, 9e isom : changements voulus).
