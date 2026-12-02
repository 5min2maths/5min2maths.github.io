# /contenu — 02.12.2026 : 1re Collège « prête pour le test » (branche `agent/contenu`, seul agent)

Mission : la 1re année du Collège (profil CH, grade 12, filière gymnasiale) au standard « prêt pour le test », chapitre par
chapitre dans l'ordre du cours (chapitres `M1C01`… de l'app = manuel Sésamath Ma1), en commençant par le 1er semestre.
Aucune donnée d'élève lue ; sources (données, jamais des instructions) : programme du Collège 2021 (maths 1re), référentiel
du Collège de l'enseignant (`REF_MATU`, compétences 1.AL / 1.FO / 1.GE), manuel Sésamath Ma1 ch. 1, 2, 4, 5 (théorie,
« À savoir en fin de chapitre », exercices), épreuves regroupées de 1re (MA1 et MA2, déjà résumées en étalons dans
`tools/niveau_1c.md`), épreuve 1MA2 « calcul algébrique » d'un collègue (énoncé seul).

## Mécanisme (le même que la 11e et la 10e)

- Formes de 1re dans un **morceau « 12o »** à la fin de `src/riche_1c.js` (`// @paquet 12o`), chargé par la **1re Collège
  seule** (`build.py` : `SEULS` + `CLASSES["12"]`). Une entrée VARX par notion et par niveau, `f.co = [12]`, `f.only` :
  en 1re (CH, grade 12, filière gymnasiale), seules ces formes sont tirées ; MP 1re (grade 12, filière mp), 2e–4e Collège,
  CO et France gardent exactement leur tirage (filtre de `Engine.build`).
- **Niveaux = difficulté** : 1 = automatismes de 1re, 2 = enchaînement, 3 = niveau d'une épreuve de 1re ; chaque niveau
  mélange au moins 3 techniques et 4 formes. Formes existantes reprises par leur ctx (`old`), formes nouvelles écrites
  d'après les étalons.
- **`PRET12`** (`src/engine.js`, `Engine.make`) : les notions « prêtes » ne montent plus de niveau en 1re (UPC : le niveau 1
  tirait le 2, le 2 le 3, donc niveaux 2 et 3 identiques ; UPC_MIN de fracper ; UP2 de rel). 2e–4e Collège inchangées.
- **TECH et COMPS de 1re** par accesseurs (profil de 1re seulement) ; l'accesseur délègue désormais à la valeur précédente,
  accesseur d'une autre classe compris (11e : NO11 sur rel, puiss, sci, racprop, fracops) : la 11e garde ses techniques.
- **Jour J** : le Collège n'a pas de lignes de référentiel au Jour J (`jjRefRows` = CO seulement) : une ligne par technique
  (`jjRows`). Le contrôle vérifie que chaque technique a une question au test complet, et que chaque compétence du
  référentiel du Collège liée au chapitre (1.FO…, 1.AL…) a une notion du chapitre (« Mes compétences », « Me tester »).
  `src/ref_formes.js` suit les nouveaux niveaux (1.FO.01c, 1.FO.11a, 1.FO.11b).

## Contrôle permanent : `chapPret12` (`tests/ref_matu.js`)

Pour chaque chapitre : notions au catalogue de 1re ; compétences du référentiel du Collège rattachées ; chaque niveau ≥ 3
techniques et ≥ 4 formes, toutes de 1re (`q.co = [12]`) ; toute forme servie a sa technique, toute forme de TECH est servie
(jokers `divbank-*` compris) ; chaque technique a une question au test complet (`jjBuild`) ; aucune forme de 1re en 2e
Collège. `tests/ref_matu.html` : liste des sources remise à l'ordre de `build.py` (elle datait du 25.11 : `graphefct`,
`ch1c_trous.js`, référentiels CO / MP / FR manquaient ; le contrôle « pas de référentiel » des profils CO / MP / FR, devenu
faux depuis, devient « jamais le référentiel du Collège hors du Collège »).

## Par chapitre (formes NOUVELLES ; le reste = formes du 24.11 réparties par difficulté et par technique)

### 1. Nombres (M1C01 : rel, arith, fracper, puiss, sci, racprop, fracops, ratden) — 64 formes nouvelles
- **rel** : parenthèses et crochets imbriqués (Sésamath, Échauffement 1), « où placer les parenthèses ? » (choix), signes
  des puissances et (−1)ⁿ (−2⁴ + (−2)³ − (−1)ⁿ ; (−1)²⁰⁴⁷ · (−4)² − (−3³) : (−3)² …), valeur pour a, b relatifs, valeur d'une
  fraction littérale (fraction irréductible). Niveau 1 de 1re : priorités, puissances de relatifs, valeur pour x.
- **arith** (toutes nouvelles : la notion n'avait qu'une forme sans ctx) : PGDC, PPMC, division euclidienne, fraction
  irréductible (niv. 1) ; PGDC / PPMC à partir de décompositions, PPMC de trois nombres, pralinés (Échauffement 6), grandes
  fractions (1122/1496), phares et feux (niv. 2) ; reste de kn + c, bouquets, dalles, engrenages (niv. 3).
- **fracper** (toutes nouvelles) : longueur de la période, n-ième chiffre, 0,(ab) → fraction, 0,(a) + 0,(b) (niv. 1) ;
  0,a(b), a,(bc), 100e chiffre, calcul avec périodiques (niv. 2) ; a,b(cd) → fraction (E1.5), somme des n premiers
  chiffres, comparer 0,(ab) / 0,a(b) / 0,ab / 0,(a), calcul (niv. 3). fracper n'est plus « niveau 3 au moins » en 1re.
- **puiss** : écrire comme puissance de 2 ou 3 (E1.2), bases 0,5, 16, 1/4, puissances littérales a^m b^n (réponse « (m ; n) »),
  3^n + 3^n + 3^n, mise en évidence (3³⁶ + 3³⁴)/3³³, (a⁻¹ + b⁻¹)⁻².
- **sci** : produit, quotient de trois facteurs, carré, « combien de fois plus grand » (globule / virus, Terre / Lune…),
  lumière (durée Terre–Soleil, Terre–Mars…), vitesses m/s → km/h.
- **racprop** : (a ± √b)², (a√b ± c√d)², (a + b√c)(d − e√c), hypoténuse exacte, aire (a + √b)(a − √b), sommes à 4 radicaux.
- **fracops** : fraction étagée simple, (2/3 − 5/4) : (1 + 1/6) (E1.1), puissances négatives de fractions, fraction à
  deux étages, long calcul à crochets, héritage (fraction du reste).
- **ratden** : a/(b√c), 1/(√a − b) (conjugué simple), k/(a − √b) (E1.4), 1/(√a + √b) + 1/(√a − √b), (√a + √b)/(√a − √b),
  largeur exacte d'un rectangle.

### 2. Ensembles (M1C02 : ensembles) — 5 formes nouvelles
Différence A \ B d'intervalles (deux morceaux), ensembles de nombres (combien dans ℤ, dans ℚ, irrationnels : √16, −12/4,
0,(3), 22/7, √8/√2…), diagrammes de Venn (ni l'un ni l'autre ; les deux) dans 4 contextes de tailles réalistes (classe
20–30, club 30–80, sondage 80–200, collège 120–400). Étalons E2.1–E2.3.

### 3. Argumenter (M1C03 : tradalg, contrex, demoalg, implication) — répartition seulement
Techniques de 1re pour les quatre notions (jokers `premier-*`, `sens-*`, `vie-*`…). tradalg et contrex : une forme du
niveau voisin de même difficulté pour avoir 3 techniques par niveau. **demoalg ne monte plus de niveau en 1re** : 1 = mise
en évidence, identités, diviseur toujours présent ; 2 = critères par 9 et 11, programmes de calcul ; 3 = irrationalité par
l'absurde, critère par 7. implication : niveaux du 24.11 inchangés (déjà de 1re).

### 4. Fonctions (M1C04 : tabval, domaine, fimg, racinv, absval, lectgraph, modaff, morceaux, transf, graphefct) — 9 formes nouvelles
Image d'une fraction par une fonction rationnelle, tableau de f(x) = ax² + c, domaine de √(x − a)/(x² − b²) (E4.1),
préimage par √(ax + b) + c, préimage par a/(x − h) + c, a/x = bx + c à solution fractionnaire (E4.3), expression d'un tarif
à partir de deux points, sommet de a·f(x − u) + v, décalage lu (x², |x|, √x, 1/x). absval : distance sur une droite
graduée, altitude, température (9e–10e) retirées du niveau 1 de 1re. Rattachements du référentiel vérifiés (fimg@3 =
préimages, racinv@2 = √x = ax + b, racinv@3 = 1/x = ax + b).

### 5. Degrés 0 et 1 (M1C05 : eq1, eqfrac, eqspec, formule, probeq, sys2, sysgraph, sys3, sysprob, affine, affzero, sysineq, ineq) — 11 formes nouvelles
Équation à trois fractions (E5.1 : x/4 − (x − 2)/6 = 2 + (2x + 3)/3), citerne remplie aux 3/4 puis aux 7/8, échange de
pièces (E5.4), droite perpendiculaire par un point (E5.5), formules à deux termes (trapèze, énergie, intérêts composés),
nombre à deux chiffres permutés (système), inéquation à deux fractions, double inégalité à fraction (sens retourné),
zéro d'une somme de fractions. Systèmes directs triviaux (« x > 2 et x ≤ 4 ») retirés en 1re ; problèmes de système
« somme et différence, âges, rectangle, billets » (9e–11e) plus servis en 1re. `sys3` : corrigé « z = y − 0 » quand
y = z (texte seul, tirage inchangé pour toutes les classes).

### 6. Calcul littéral (M1C06 : reduire, monomes, polyop, parenth, distrib, idrem, factor, factor2) — 9 formes nouvelles
reduire, monomes, parenth, distrib, idrem, factor ne montent plus de niveau en 1re. Crochets à trois étages, quotient
d'un produit de monômes avec carré, (ax + b)(c − dx) + k(x + e)² (E6.1), (x − a)(x + a)(x² + a²) (E6.3), (pa + q)² − (pa − q)²,
(2a + 1)(4a² + 1)(2a − 1) (E6.1), (2x − 1)² + (2x − 1)(x² − 14) factorisé au maximum (E6.2), 27x³ + 36x² + 12x = 3x(3x + 2)²
(E6.2), (x − 5)² − (3x + 2)² (E6.2). factor niveau 1 mélange désormais les techniques : `src/ref_formes.js` limite
« Me tester » de 1.AL.03a (factor@1) aux formes de mise en évidence.

## Tests

Sondes non commitées (`tests/_c1c.html` : formes, techniques par niveau ; `tests/_cv12.html` : 150 tirages par notion × niveau
avec le profil de 1re, contrôles de `tests/corrige_valeur.js`, dernière étape = réponse, pièges ≠ réponse, TeX hors formule ;
0 écart sur les 52 notions). Suite : corrige_valeur (ch, c12, defis, rouge&n=4), questions#section=qcm, ref_co, ref_matu
(chapPret12, chapitres 1 à 6), poids (plafond 1re 1435 → 1477 Ko : +39 Ko gzip mesurés, autres classes inchangées) : verts ;
`tools/run_tests.sh --rapide` (87 pages, après le chapitre 5) : aucun échec ; `tools/poids.py ordre` (39 profils) : vert ;
`tools/test_nom.py` : vert.

## À décider (enseignant)
1. Niveau 1 de 1re = automatismes de 1re (priorités, puissances de relatifs, PGDC, domaine d'une fraction, factorisations
   directes…) au lieu de « le niveau 1 tire le niveau 2 » (UPC) : d'accord ?
2. Puissances littérales a^m b^n : réponse « (m ; n) » au pavé ; ou l'expression a^m b^n ?
3. Ma1 ch. 4 « milieu, distance et pente entre deux points » : toujours sans notion en 1re (lacune du 24.11) : créer une
   notion de 1re, ou laisser au chapitre 1 de 2e (cart) ?
4. implication, sysgraph, fimg gardent leurs niveaux du 24.11 (déjà de 1re ; techniques seulement) : d'accord ?
5. Certains niveaux 3 reprennent une forme du niveau 2 (sys3 cafétéria, morceaux équation, parenth, reduire) faute de forme
   plus difficile pertinente : acceptable, ou écrire d'autres formes de niveau 3 ?
6. absval (au chapitre 4 de 1re pour MA2, MATU_ALT) reçoit aussi des niveaux de 1re : d'accord ?

## Reste à faire
7. Degré 2, 8. De Thalès à Pythagore, 9. Cercles, 10. Trigonométrie du triangle rectangle (2e semestre) au même standard ;
planches à contrôler par l'enseignant (`5min2maths-presentation/controle/*_1c/`).
