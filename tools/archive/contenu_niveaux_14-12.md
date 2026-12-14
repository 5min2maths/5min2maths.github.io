# /contenu niveaux — 14.12 : solutions non entières (11e CO, 1re Collège)

Décision de l'enseignant du 13.12 (ETAT § « 13.12 soir… solutions non entières », mémoire) : équations et systèmes NUS ;
Sec. I (11e CO) N1 entiers, N2 ≈ 1/4, N3 ≈ 1/3 (plafond de la 11e) ; Sec. II (1re Collège) N1 ≈ 1/4, N2 ≈ 1/3, N3 ≥ 1/2 ;
problèmes en contexte non concernés ; piège « fraction à l'envers » systématique ; saisie des fractions et des décimaux exacts.

## Mesure
Équation « nue » = énoncé qui commence par « Résous » et réponse numérique (value, set, pair) ; part de questions dont au moins une
solution n'est pas entière. Sonde non commitée tests/_solnum.html (300 graines par notion × niveau, profils CH11 co / CH12 college ;
« avant » mesuré sur 0e9f0a7 avec la même définition). Colonne « envers » : réponse « fraction à l'envers » reconnue par un message.

| classe | notion | niveau | cible | avant | après | envers avant | envers après |
|---|---|---|---|---|---|---|---|
| 11e CO | eq1 | N1 | 0 | 22 % | 0 % | 60/60 | – |
| 11e CO | eq1 | N2 | 25 | 0 % | 22 % | – | 46/46 |
| 11e CO | eq1 | N3 | 33 | 0 % | 32 % | – | 67/67 |
| 11e CO | eqfrac | N1 | 0 | 15 % | 0 % | 39/39 | – |
| 11e CO | eqfrac | N2 | 25 | 13 % | 26 % | 20/20 | 54/54 |
| 11e CO | eqfrac | N3 | 33 | 69 % | 38 % | 184/184 | 103/103 |
| 11e CO | eq2 | N1 | 0 | 18 % | 0 % | 48/48 | – |
| 11e CO | eq2 | N2 | 25 | 13 % | 25 % | 1/29 | 58/58 |
| 11e CO | eq2 | N3 | 33 | 0 % | 35 % | – | 78/78 |
| 11e CO | eq2fact | N1 | 0 | 21 % | 0 % | 0/56 | – |
| 11e CO | eq2fact | N2 | 25 | 11 % | 24 % | 0/27 | 64/64 |
| 11e CO | eq2fact | N3 | 33 | 0 % | 29 % | – | 48/48 |
| 11e CO | sys2 | N1 | 0 | 0 % | 0 % | – | – |
| 11e CO | sys2 | N2 | 25 | 19 % | 28 % | 0/26 | 38/38 |
| 11e CO | sys2 | N3 | 33 | 0 % | 31 % | – | 22/22 |
| 1re Collège | eq1 | N1 | 25 | 0 % | 29 % | – | 56/56 |
| 1re Collège | eq1 | N2 | 33 | 0 % | 33 % | – | 76/76 |
| 1re Collège | eq1 | N3 | ≥ 50 | 0 % | 59 % | – | 72/72 |
| 1re Collège | eqfrac | N1 | 25 | 0 % | 28 % | – | 55/55 |
| 1re Collège | eqfrac | N2 | 33 | 70 % | 41 % | 65/65 | 38/38 |
| 1re Collège | eqfrac | N3 | ≥ 50 | 89 % | 94 % | 131/131 | 142/142 |
| 1re Collège | eq2 | N1 | 25 | 22 % | 25 % | 3/50 | 57/57 |
| 1re Collège | eq2 | N2 | 33 | 0 % | 29 % | – | 55/55 |
| 1re Collège | eq2 | N3 | ≥ 50 | 53 % | 74 % | 2/125 | 173/173 |
| 1re Collège | eq2fact | N1 | 25 | 20 % | 25 % | 0/54 | 68/68 |
| 1re Collège | eq2fact | N2 | 33 | 14 % | 31 % | 0/34 | 77/77 |
| 1re Collège | eq2fact | N3 | ≥ 50 | 0 % | 50 % | – | 123/123 |
| 1re Collège | sys2 | N1 | 25 | 0 % | 21 % | – | 32/32 |
| 1re Collège | sys2 | N2 | 33 | 18 % | 31 % | 0/35 | 59/59 |
| 1re Collège | sys2 | N3 | ≥ 50 | 0 % | 49 % | – | 25/25 |
| 1re Collège | sys3 | N1 | 25 | 0 % | 24 % | – | 29/29 |
| 1re Collège | sys3 | N2 | 33 | 0 % | 37 % | – | 56/56 |
| 1re Collège | sys3 | N3 | ≥ 50 | 0 % | 58 % | – | 37/37 |
Fraction juste (a/b) acceptée et décimal exact accepté : 100 % des questions concernées, avant comme après (aucune de ces
consignes n'exige une fraction ; « valeur exacte » refuse seulement un décimal de calculatrice).

## Ce qui a été fait
- **src/engine.js** : `QUOTA_NE` (classe × notion × [N1, N2, N3]) et `quotaNE`, `solNue`, `nonEntier`. Dans `Engine.build`, quand
  la question tirée est nue, le statut voulu (entier / non entier) est décidé UNE fois par question (suite de Weyl sur la graine :
  part exacte même sur 100 tirages) ; le tirage est refait (16 essais au plus) jusqu'au bon statut, en gardant une question nue ;
  les reprises (trivialité, réponse visible) gardent le statut. 1re Collège N3 : −0,5 = « au moins 1/2 » (aucune fraction
  retirée). N1_VERS_N2 CH11 : eq1 « fraction », eqfrac « coefficient » et « moins1 » (3 étapes), eq2 « facteur-frac »,
  eq2fact « direct-frac » servis au N2 (N1 entiers en 11e).
- **src/ch1c_sys.js** (paquet 11s) : `FRAC_NE`, 25 formes nues à solution fractionnaire (dénominateur ≤ 9, numérateur ≤ 40 ;
  systèmes 3 × 3 : dénominateur ≤ 6), pas à pas (2 étapes au N1), pièges dont la fraction à l'envers :
  eq1 frac-direct, frac-negatif (N1), frac-deuxcotes, frac-paren (N2), frac-paren2, frac-identites (N3) ;
  eqfrac frac-coef, frac-somme / frac-croix, frac-moins / frac-deuxnum, frac-trois ; eq2 frac-produit, frac-xfacteur /
  frac-trois, frac-ramener / frac-facteurcommun, frac-carrefacteur ; eq2fact frac-carre, frac-evidence / frac-trinome,
  frac-carreegal / frac-carresegaux, frac-ramener ; sys2 frac-addition / frac-combin / frac-desordre ; sys3 frac-triangle /
  frac-gauss / frac-gauss3. Servies seulement quand les formes de la classe ne donnent pas assez de fractions (un tirage sur
  deux du statut « non entier »). Exporté de la base : `SYS1C` (aides de ch1c_sys.js).
- **src/expr.js** : `diagnose` reconnaît la fraction à l'envers pour les ensembles et les couples / triplets (message
  `INV_NE`) ; pour un nombre seul, le message générique « Tu as inversé » existait déjà.
- Techniques (TECH 11e, T12 1re), tests/difficulte_exp.js (formes de 11e par niveau), tools/diff_attr.json (attributs lus,
  repris de la forme analogue) et diff_attr_connues.txt (7 divergences : mêmes que les formes analogues, et les deux formes
  N1 → N2 de 11e).
- **Contrôle durable** : tests/difficulte.html, bloc « solutions non entières » (33 notions × niveaux, 120 graines : part à
  ± 10 points, N1 de 11e = 0, 1re N3 ≥ 40 % ; fraction juste et décimal exact acceptés ; fraction à l'envers avec message).
- Commentaire racinv-3-g3imty : `invFrac` (src/riche_1c.js) donne une préimage fractionnaire une fois sur deux (« valeur
  exacte », piège à l'envers) ; avant : toujours entière.
- Commentaire rac-1-4rqiui : NON REPRODUIT. Code actuel : √(1/25), 0,2 / 0.2 / 1/5 acceptés ; aucune forme de rac (1re) ne
  refuse un décimal exact (balayage de toutes les notions de 1re, 40 graines × 3 niveaux : seuls refus = consignes « fraction
  irréductible » ou « notation scientifique »). La version publiée (11.12) tirait des fractions non simplifiées (3/6),
  corrigées le 14.12 (lecteur critique) : le code du commentaire donne aujourd'hui une autre question.

## Références
france_ref --voir : 0 notion changée. suisse_ref : régénérée, changements limités à eq1, eqfrac, eq2, eq2fact, sys2 (11e et 1re),
sys3 et racinv (1re).

## Reste / à décider
1. **Poids (bloquant pour la suite)** : après fusion de master fe5ae4c (indices de 1re, plafond 12 relevé de +5 Ko, reste 0) :
   « 11, tous chapitres vus » 1'481 Ko > plafond 1'477 (+4 Ko) ; « 12, tous chapitres vus » 1'604 Ko > 1'597 (+7 Ko).
   Ajout de ce travail : ≈ 6 à 7 Ko gzip (FRAC_NE ≈ 4,5 Ko, moteur et diagnostic ≈ 1 Ko, racinv). Plafonds NON relevés.
   Options : relever de +5 Ko (11) et +6 Ko (12), en plus des +5 Ko demandés pour les indices de 1re (recommandé : c'est
   le cœur de la décision du 13.12) ; ou compacter FRAC_NE (gain estimé 1 à 2 Ko, insuffisant) ; sans FRAC_NE, les formes
   existantes n'atteignent pas les cibles (11e eq1 N2–N3, eq2 / eq2fact / sys2 N3 ; 1re eq1, eqfrac N1, sys3 : 0 %).
2. 1re N3 « au moins 1/2 » : eqfrac N3 94 %, eq2 N3 74 % (formes existantes déjà fractionnaires). Plafonner (p. ex. ≤ 75 %) ?
3. eq2disc, eq3, bicarre, eqirr (1re) hors périmètre : eq3 N1–N2 0 %, bicarre N1–N2 0 %, eqirr 0 % ; eq2disc N2 44 % en 11e
   (racines irrationnelles comptées). À traiter si l'enseignant le veut.
4. Point 2 (vrais N3 manquants en 1re : bicarre, eq3, f2, f2formes, fimg, graphefct, implication, lectgraph, racinv, trigrel) :
   NON FAIT — même plafond de poids en 1re (30 formes ≈ 8–10 Ko gzip).
