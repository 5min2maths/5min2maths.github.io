# Lecture critique 11e, chapitre 5 (calcul littéral) : corrections /contenu du 17.12

Source : `suivi/lectures/2026-12-17.md` (9 remarques). Mission : n° 2, 4, 5, 6, 7 ; vérifier n° 1 et n° 3 (déjà traités sur master).
Chaque remarque a été vérifiée sur des tirages réels (dump des 595 formes du chapitre, 11 notions, niveaux 1 à 4, avant et après : aucune exception, aucun NaN ni undefined).
Contrôle automatique : nouvelle section `lecture_11_5` de `tests/enonces.html` (OK après ; ÉCHEC 729 sur une copie de master).

## N° 1 (grave) : Retiens qui résolvent le N3, vérifiée, master incomplet
Master n'avait changé que les « À toi ». Restaient dans les Retiens, mêmes nombres que des tirages N3 :
- litecr « … · (−4ab) = 20a³b³ » → « … · 3ab² = 24a⁴b³ : 24 ÷ 3 = 8, … 8a³b » ;
- litinterp « 2 h → 42, 5 h → 81 » → « 4 jours → 62 CHF, 9 jours → 122 CHF ; a = 60 ÷ 5 = 12, b = 62 − 4·12 = 14 » ;
- demoalg « (x + 8)² − (x − 8)² … = 32 » → « (x + 10)² − (x − 10)² … = 40 » (hors des tirages).

## N° 2 : leçons qui ne préparent pas des formes N2–N3, vérifiée, corrigée
Une ligne au Retiens par forme manquante (règles en « Si …, alors … ») :
- litelab : carré de la somme ≠ somme des carrés ; âge de la mère « 5 ans de moins que le triple » → 3x − 5, total 4x − 5.
- litecr : degré (somme des exposants), quotient 18a³b² ÷ 6ab = 3a²b, valeur de −3a² pour a = −5.
- litinterp : « Si n est un entier, alors n − 1 le précède et n + 1 le suit ; somme 3n ».
- idrem : (6x + 1)² = 36x² + 12x + 1 ; problème inverse (aire qui augmente de 260 cm² → x = 8 cm).
- factor : (x + 3)(2x − 1) + (x + 3)² = (x + 3)(3x + 2) ; produit nul en toutes lettres.
Non fait (décision du 16.12) : Manipule litelab « remonter la machine » et Visualise / Devine litinterp gardés.

## N° 3 : messages qui donnent la réponse, vérifiée (reste trouvé), corrigée
Régression de master : litelab « carre » mettait le message de piège dans le corrigé et le pas à pas ; corrigé séparé + pas à pas en 2 étapes.
Balayage des 595 formes : messages réécrits (nommer l'erreur, sans la valeur) pour litecr degré, factor facteur commun kx et « erreur-mise », idrem carré → rectangle, litinterp périmètre (QCM), litelab phrase-somme, v27-idrem-trou, prog-carres, carre-b, diff-carres-a. Restes jugés faux positifs : descriptions de QCM (« Ça, c'est … »), explications d'intrus.

## N° 4 : étapes vides, nombres qui tombent du ciel, vérifiée, corrigée
- litelab carre : avant pas 1/1 « Écris l'expression → a² + b² » ; après « commence par l'autre opération » puis l'expression.
- litecr lire-* : avant « Résultat : −16 » ; après corrigé et pas 2 « −4·(−2)² = −4·4 = −16 ».
- valnum cube : avant « −27 + 12 » ; après « Puis −kx pour x = −3, et le total : −4·(−3) = +12 ; −27 + 12 = −15 ».
- idrem coefficient : « Double produit (2 · premier terme · deuxième terme) : 2 · 4x · 1 = 8x ».
- litequiv trouve-k : chaque développement montré (voir n° 5).

## N° 5 : N3 de pure technique, N2 plus facile que N1, vérifiée, corrigée
- litequiv trouve-k (4 variantes) devient une comparaison d'aires.
  Avant : « E = (x + 2)(x − 2) − (x − 2)² est équivalente à k·x − 8. Trouve k. »
  Après : « Un rectangle mesure (x + 2) cm sur (x − 2) cm ; un carré a pour côté (x − 2) cm, avec x > 2. L'aire du rectangle dépasse celle du carré de (k·x − 8) cm². Trouve k. » (R : 4 ; plan, puis x² − 4, −(x² − 4x + 4), total).
- factor commun-par devient un problème d'aire.
  Avant : « Factorise au maximum, puis réduis chaque facteur : (x − 1)(5x + 2) + (x − 1)². »
  Après : « Dans un rectangle de (x − 5) cm sur (4x + 5) cm, on découpe un carré de côté (x − 5) cm le long d'un des petits côtés (x > 5). Il reste un rectangle. Écris son aire sous la forme d'un produit de deux facteurs, chacun réduit. » (R : (x − 5)(3x + 10)) ; variante « rectangle et carré accolés ».
- distrib N2 : v27-dist-aire (8(6x + 5), une distribution par un nombre) remplacée par la nouvelle forme aire-kx : « Un rectangle mesure 2x cm de large et (5x + 6) cm de long. Écris son aire (en cm²) sous forme développée. » (10x² + 12x ; pièges : premier terme seul, x·x oublié, périmètre). Référentiel 11FA2.09 complété (tools/ref_co.py).

## N° 6 : formulations cassées, vérifiée, corrigée
« de l'âge d'Elio / de Léa » ; distrib allées : « Le côté de (x + a) m perd la largeur d'une allée » (plus de « longueur » erronée) ; indice parenth « erreur » (et 4 autres « erreur* ») nomme l'élève (« de Yanis ») ; valnum : parenthèses seulement autour des négatifs ; reduire « trois » : « −x − 4x − 2x = −7x, donc −7x + 8 » ; défi distrib : « (x + a)(x + b) − x² = … = 6x + 5 : le coefficient de x est 6 » ; pyramide de reduire avec sa figure SVG.

## N° 7 : messages hors sujet, vérifiée, corrigée
v27-idrem-trou : « Tu as recopié le nombre de la parenthèse : le terme du milieu est le double produit 2·x·a » ; indice demoalg carre-b sans « (n − a) » ; prog-carres : piège 2a² retiré, piège 0 « les doubles produits ne s'annulent pas » ; leçon distrib : retour propre à chaque mauvais choix (`whyNo` dans active.js, « Tu as additionné le 3 au lieu de multiplier : 3(…) est un produit »).

## N° 8 et 9 : hors mission (non traitées).

Références : suisse_ref (65 notions-profils changées, toutes du calcul littéral) et france_ref (24) régénérées. Poids 11e « tous chapitres vus » : 1475 Ko gzip.

Suite complète : 129 pages VERTES (2e passage). Le 1er passage avait 3 échecs, corrigés : `deQui11` défini dans le morceau 11s des seules notions de 11e, alors que les indices de factor, parenth et idrem sont chargés aussi en France (définition déplacée dans le morceau des indices partagés) ; `tests/difficulte_exp.js` (CH11 distrib N2 : aire-kx au lieu de v27-dist-aire) ; oracle « v27 aire » de `tests/recalc_oracles_var.js` (ignore les réponses qui ne sont pas une expression, comme trouve-k ; il reconnaît maintenant aussi aire-kx).
