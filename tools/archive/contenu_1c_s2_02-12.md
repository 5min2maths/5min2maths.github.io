# /contenu — 02.12.2026 (après-midi) : décisions 1re Collège et 2e semestre « prêt pour le test » (branche `agent/contenu`)

Suite du rapport du matin (`tools/archive/contenu_1c_02-12.md`), même méthode : formes de 1re dans le morceau « 12o » de
`src/riche_1c.js` (VARX `f.co = [12]`, `f.only`), un bloc par chapitre, `PRET12`, TECH et COMPS de 1re par accesseurs,
`chapPret12` (`tests/ref_matu.js`). La 11e, la MP, la 2e–4e Collège et la France gardent exactement leur tirage. Aucune
donnée d'élève lue ; sources : étalons de `tools/niveau_1c.md` (Sésamath Ma1 ch. 7–10, épreuves regroupées de 1re).

## A. Décisions de l'enseignant (ch. 1 à 6)

- **(2) Puissances littérales** : l'élève écrit l'expression `a^m b^n` (réponse expression réduite, exposants négatifs
  acceptés). `src/expr.js` : un monôme à exposant entier négatif (`a^-3 b^4`) compte comme réduit (avant : « pas réduit »).
  `b^4/a^3` reste refusé avec le message de forme (la consigne demande la forme aᵐbⁿ).
- **(5) Vrais niveaux 3** :
  - `sys3@3` : nombre de trois chiffres (somme des chiffres, échange centaines / unités), placements à 2 %, 3 %, 5 %,
    parabole par trois points d'abscisses quelconques (au lieu de la cafétéria et de la parabole du niveau 2) ;
  - `morceaux@3` : fonction à trois morceaux (équation avec rejets, somme d'images aux frontières, continuité à deux
    paramètres « m ; p ») au lieu de l'équation et de f(f(x)) du niveau 2 ;
  - `reduire@3` : coefficients fractionnaires à deux lettres, réduire puis calculer pour a, b relatifs ;
  - `parenth@3` : crochets à deux lettres, opposés de parenthèses à fractions, « quelle étape est fausse ? » ;
  - `basket` (sys3, toutes classes, texte seul) : « autant de lancers francs que de paniers à 3 points » au lieu de « 0 de plus ».
- Décisions (1), (3), (4), (6) : rien à faire.

## Correctifs demandés par la session principale (suite complète de 13 h 04)

- `tests/trouve_erreur.html` : « Trouve l'erreur » de niveau 2 jamais tirée en 1re (monomes, distrib, idrem ; puis eq2 et
  simil avec les chapitres 7 et 8) : la forme est AUSSI au niveau 2 de 1re (elle reste au niveau 1).
- `tests/parcours.html#section=dec27` n° 22 : `completer` (référentiel 1.AL.02b) aussi au niveau 2 d'idrem ; le niveau 3
  d'idrem ne le reprend plus (décision 5) : nouveau « carré parfait à compléter » (c = (b/2)², coefficient a ≠ 1).
- Les deux pages sont vertes (sonde et suite).

## B. 2e semestre

Pour chaque chapitre : niveaux = difficulté (1 = automatismes de 1re, 2–3 = épreuve de 1re), au moins 3 techniques et
4 formes par niveau (contrôle `chapPret12`), TECH et COMPS de 1re, Jour J complet (chaque technique a une question au test
complet), compétences du référentiel du Collège rattachées. Les notions reprises du CO (UPC : niveaux 2 et 3 identiques)
ne montent plus de niveau en 1re : formes existantes réparties par difficulté, formes nouvelles au niveau 3.

### 7. Degré 2 (17 notions, 1.AL.05–06, 1.FO.07–09, 1.FO.12b–c) — 40 formes nouvelles
eq2 (quotient nul avec valeur interdite, (ax + b)² = (ax + b)(cx + d), b et c pour des solutions fractionnaires) ; f2expr
(image par le sommet et a, zéros fractionnaires, sommet et un zéro) ; inter (abscisses fractionnaires, milieu des points
communs) ; ineq2 (trinôme simple, −2(1 − 2x)(x − 3)² ≤ 0 = E7.3, « vrai pour tout x ») ; trinfact (mise en évidence puis
somme-produit, (ax + b)², deux zéros fractionnaires) ; optim (niveau 1 entièrement nouveau : abscisse et valeur de
l'extremum, hauteur maximale, produit maximal ; enclos contre un mur ; b et c par le sommet, extremum fractionnaire ;
l'ancienne forme de niveau 1 n'avait pas de ctx) ; bicarre (X négatif écarté, x⁵ − 13x³ + 36x) ; f2formes (zéros de la
forme factorisée, f(0) de la forme canonique, résoudre a(x − h)² + k = y, k fractionnaire ; « lire h » retiré : refusé
comme trivial par le moteur) ; f2trois (b par f(1) − f(−1), abonnés d'un club, c sans abscisse 0) ; interpar (point des
paraboles symétriques, point commun avec une hyperbole, abscisses fractionnaires, tangente à une hyperbole) ; ineqfrac
((x − p)²/(x + q), comparer à 1, (px − q)/(r − x), trinôme sur x² − k) ; eqirr (√(kx + c) = x, aucune solution, membre de
droite négatif). eq2disc, eq2fact, probeq2, eq3, f2 : formes existantes, techniques de 1re (probeq2 : `carre-agrandi`
avait perdu sa technique). `src/ref_formes.js` : formes nouvelles ajoutées à 1.FO.09b, 1.FO.09c, 1.FO.12b.

### 8. De Thalès à Pythagore (9 notions, 1.GE.03–04) — 32 formes nouvelles
pyth (triangle isocèle dans un repère, échelle qui glisse, point à distance donnée) ; pythfig (hauteur d'un pavé par sa
grande diagonale) ; thales (papillon et périmètre = E8.1, réciproque, AD = x et EC = x + c → équation du 2e degré) ; simil
(volumes → longueurs, aires → volumes, homothétie dans un repère) ; pythrec (quel triangle est rectangle, sommet de l'angle
droit dans un repère, côtés x, x + a, x + b, aigu ou obtus, cathètes par le périmètre, point C à placer) ; euclide
(Euclide puis Pythagore, segments par l'équation, E8.3, cathète et autre segment) ; droitesrem (angle d'une hauteur,
cercle inscrit de l'équilatéral) ; exactes (30°–60°–90°, côté par la hauteur, carré inscrit dans un cercle) ; geocomb
(losange dans un rectangle = E8.2, cerf-volant, Pythagore puis Thalès, aire latérale d'une pyramide, diagonale d'un
trapèze, aire d'un losange). Figures : schémas existants (rightTriangle, thales, box, pyramid, trapezoid, rectFig), jamais
la longueur cherchée (« ? »).

### 9. Cercles (3 notions, 1.GE.01) — 10 formes nouvelles
angtri (polygone par la somme de ses angles, intérieur = k × extérieur, isocèle et angle extérieur, quadrilatère en x) ;
angles (E9.1 : D sur l'autre arc, bissectrice dans un isocèle) ; cercthales (côté par le rayon du cercle circonscrit,
corde TT' des points de contact = E9.2, hauteur dans le cercle de Thalès, rectangle inscrit). `src/ref_formes.js` :
1.GE.01c (angle inscrit) suit les formes de 1re (les formes de 9e–11e qu'il listait ne sont plus servies en 1re).

### 10. Trigonométrie (3 notions, 1.GE.05–06) — 11 formes nouvelles
trigo (angle par le cosinus, toboggan, angle du soleil, deux visées = E10.1, périmètre) ; trigexact (angles
complémentaires, calcul exact, tan α par cos α = E10.2) ; trigrel (cos(90° − α), calcul avec le complémentaire,
sin + cos connu). trigrel : la forme « angle obtus » (programme de 2e) n'est plus servie en 1re.

## Tests
Sondes non commitées (`tests/_c1c.html` formes et techniques par niveau ; `tests/_cv12.html` 100–200 tirages par notion ×
niveau, contrôles de `corrige_valeur.js`) : 0 écart sur les 32 notions des chapitres 7 à 10 et les notions de A.
Suite (`tools/run_tests.sh`) : corrige_valeur (c12, ch, defis, rouge&n=4), questions#section=qcm, ref_matu, ref_co,
trouve_erreur, parcours#section=dec27 : verts ; poids : plafond de la 1re 1477 → 1515 Ko (mesure 1512, +35 Ko gzip, autres
classes inchangées), vert ; `tools/poids.py ordre` (tous les profils) : vert ; `tools/test_nom.py` : vert.

## À décider (enseignant)
1. « Trouve l'erreur » et « completer » sont désormais aux niveaux 1 ET 2 de 1re (exigence des tests trouve_erreur et du
   référentiel 1.AL.02b). D'accord, ou retirer du niveau 1 (il faudrait alors une autre forme d'automatisme) ?
2. E9.3 (longueur d'arc, aire de secteur) : toujours sans notion en 1re (lacune du 24.11). Créer une notion « arcs et
   secteurs » au chapitre 9 ?
3. f2formes : « lire h dans (x − h)² + k » est refusé comme trivial par le moteur en 1re : retiré du niveau 1. D'accord ?
4. Démonstrations (Pythagore, Euclide, angle inscrit) : non saisissables, toujours dans les séries riches.

## Planches à contrôler (360 px, une capture par forme nouvelle)
`5min2maths-presentation/controle/{decisions,degre2,thales_pythagore,cercles,trigonometrie}_1c/index.html`.

## Reste à faire
- Registre `tools/niveau.json` et tableau d'audit de `tools/niveau_1c.md` à mettre à jour pour les chapitres 7 à 10.
