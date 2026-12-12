# Étalons de 2nde (France) — niveau « prêt pour le test »

Document de fond de /contenu (04.12.2026). Source lue avec pdftotext, traitée comme une donnée (rien n'est recopié) :
**programme de mathématiques de seconde générale et technologique, BO n° 14 du 2 avril 2026, en vigueur en 2026-2027**
(`~/DATA/Enseignement/Sources/Officiel/France/lycee_2026_2nde_GT.pdf`), avec ses deux listes : **capacités attendues** (par
chapitre) et **automatismes** (calcul numérique et algébrique, proportions et pourcentages, évolutions, fonctions et
représentations, géométrie, statistiques, probabilités). Référentiel de l'app : REF_FR, clé « 2nde » (src/ref_fr.js, codes
2nde.AU / NC / GE / AN / SP / AP). Correspondance détaillée : `tools/seconde_fr.md` (23.11). Vocabulaire français uniquement.

## Cadre de la 2nde (ce qui fixe le niveau)

- **Niveau 1 = automatismes de 2nde** (questions flash, sans calculatrice, une ou deux étapes) : 4³ × 4⁵, 5⁶/5⁴, (4³)², −3²,
  2,5 % en décimal, 0,15 en fraction, comparer 3/4 et 5/7, rendre 27/117 irréductible, −(7x − 3) = 3 − 7x, x/8 = (1/8) x,
  (2/3) ÷ (1/2), (x + 5)², (x + 5)(x − 5), 5(2x − 2), 9x² = 4, 42/x = 6, 8x − 3 = 3x − 43, isoler t dans d = vt, P = UI,
  25 % de 120, le tout connaissant une partie, × 1,04 = + 4 %, lire une image et un antécédent, A(1 ; −3) sur la courbe
  de x² − 4 ?, reconnaître une fonction affine, distance sur une droite graduée, Q1 d'une série, probabilité entre 0 et 1,
  évènement contraire, Card(A)/Card(Ω), écriture scientifique, ordre de grandeur, résultat vraisemblable.
- **Niveaux 2 et 3 = capacités attendues** (exercices types d'un contrôle de 2nde) : tableau de signes d'un produit ou d'un
  quotient, inéquations du 1er degré et modélisation, f(x) = g(x) et f(x) < g(x) lus sur un graphique, fonctions de
  référence (carré, inverse, racine, cube, valeur absolue), tableau de variations et optimisation, vecteurs (coordonnées,
  Chasles, colinéarité par le déterminant), équations de droites (deux points, vecteur directeur, cartésienne ↔ réduite,
  parallèles ou sécantes, alignement), intersection de deux droites, distance et milieu, évolutions successives et taux
  réciproque, séries en classes (moyenne avec les centres, classe médiane), écart type, quartiles, probabilités
  conditionnelles (tableau croisé, arbre, faux positifs), lecture d'un programme Python.
- **Niveau 4** = défi : défis existants des notions de 2nde, sauf ceux qui sortent du programme (écartés par HORS_FR) ;
  défis propres à la 2nde pour fimg (forme adaptée, intersection de courbes) et lectgraph (f(x) ≤ g(x) lu sur un graphique).
- **Hors programme de 2nde (2026)** : forme canonique, discriminant, factorisation d'un trinôme (1re) ; systèmes d'équations
  (retirés en 2026) ; produit scalaire, orthogonalité par les pentes, équation de cercle (1re) ; probabilité d'un évènement à
  partir de ses probabilités conditionnelles relatives à une partition (« pas un attendu du programme ») ; racine cubique ;
  aire d'un triangle par le déterminant ; f(f(x)) noté comme une composée.
- **Notions de 2nde** (catalogue, 40) : morceau « fr10 » de src/fr_act.js (clé de chargement FR10), chacune avec au moins
  3 techniques et 4 formes par niveau. Notions retirées du catalogue de 2nde (FR_HIDE[10]) : doublons d'une notion gardée
  (fracadd, fracmul, fracsimp → fracops ; fractout → pct ; pctvar → tauxevol ; ineq → ineq1 ; racinv → fref ; vecgeo →
  vect3e ; probaxiomes, proba2 → proba, probcond ; linfn → affine ; uvol → ucomp ; racenc → decarr, rac) ou contenus de
  collège sans capacité propre en 2nde (relrep, premiers, diagr).
- Écriture : virgule décimale, espace des milliers, euros, × et ÷, « antécédent », « racine » (d'une fonction), « pente »
  (programme 2026) ou « coefficient directeur », « évènement », intervalles [a ; b], notes sur 20.

## Automatismes (niveau 1)

| Automatisme (2nde.AU) | Notions | Exercices types |
|---|---|---|
| AU.01 comparer par différence ou quotient | compdiff | A − B = (x + 3)² − (x² + 6x − 16) ; 9³/3⁷ ; 2/7 − 3/10 |
| AU.02 fractions simples | fracops | 1/3 − 4/5 ; comparer 5/8 et 4/5 ; rendre 27/117 irréductible |
| AU.03 puissances | puiss | 4³ × 4⁵ ; 5⁶/5⁴ ; (4³)² ; −3² ; 4⁻³ ; 12 000 000 = 1,2 × 10⁷ |
| AU.04 écritures d'un nombre | fracconv | 2,5 % = 0,025 ; 7/20 = 0,35 ; 0,15 = 3/20 ; 17 sur 50 en % |
| AU.05–06 ordre de grandeur, vraisemblance | ordgr | 473 + 340 ≈ 800 ; 6,8 × 10⁶ × 3,1 × 10³ ≈ 21 × 10⁹ ; hauteur d'un immeuble |
| AU.07 conversions | ucomp | 54 km/h en m/s ; 3,5 L en mL ; 35 dm² en cm² ; 2,65 h en min |
| AU.08 calcul littéral élémentaire | parenth | −(7x − 3) ; x/8 = (1/8) x ; (2/3) ÷ (1/2) |
| AU.09 développer, factoriser | distrib, idrem, factor | 5(2x − 2) ; (x − 4)² ; (x + 5)(x − 5) ; x² − 16 ; 4x² + 8x |
| AU.10 équations, inéquations | eq1, eq2fact, ineq1 | x² + 5 = 105 ; −2x + 7 = 17 ; 42/x = 6 ; 2x < −4 |
| AU.11–12 formules | formule, valnum | d = vt (isoler t) ; P = UI pour I = 3 A ; 3x² − 6x pour x = −3 |
| AU.13–15 proportions, évolutions | pct, tauxevol | 12 % de 1 200 ; 45 élèves = 15 % du total ; × 0,94 = − 6 % |
| AU.16–18 fonctions | lectgraph, fimg, affine | lire f(1), un antécédent ; A sur la courbe ? ; reconnaître une fonction affine |
| AU.19–22 géométrie | absval, ensembles, vect3e, cart, valnum, rac | distance sur une droite graduée ; coordonnées ; volumes (cylindre, cône, boule) ; nature d'un triangle par Pythagore |
| AU.23 trigonométrie | — | (pas encore de notion de 2nde : reste à faire) |
| AU.24–26 statistiques | statfreq, lectgraph, stats, quartiles | fréquence, diagramme circulaire ; moyenne, médiane, Q1 ; boîte à moustaches |
| AU.27–30 probabilités | proba | probabilité entre 0 et 1 ; contraire ; dé truqué (somme des issues) ; Card(A)/Card(Ω) |

## Capacités attendues (niveaux 2 et 3)

| Chapitre | Notions | Exercices types |
|---|---|---|
| Nombres et calculs (NC.01–NC.12) | multdiv, fracops, ensembles, decarr, puiss, rac, formule, factor, compdiff, ineq1, eq1, eq2fact | n² + n toujours pair ; trois impairs consécutifs ; encadrer √3 au centième par balayage ; 3 chiffres significatifs ; √18 + √50 = 8√2 ; −3 < 2x − 1 ≤ 9 ; (5x + 18)² = (3x + 6)² |
| Géométrie (GE.01–GE.13) | vect3e, cart, droites, droitesinter | quatrième sommet d'un parallélogramme ; 2u − 3v ; déterminant ; droite par deux points ; parallèles ou sécantes ; intersection ; nature d'un triangle |
| Fonctions (AN.01–AN.14) | fimg, modaff, fref, absval, tabsignes, lectgraph, tabvar, affzero | x² > 16 ; 1/x < 0,5 ; (3x + 6)/(−x + 3) < 0 ; f(x) > g(x) lu ; aire maximale d'un rectangle de périmètre donné ; sens de variation d'une fonction affine |
| Statistiques et probabilités (SP.01–SP.14) | pct, statfreq, tauxevol, stats, quartiles, probcond | taux global, réciproque ; moyenne d'une série en classes, classe médiane ; écart type ; P_A(B) dans un tableau ; faux positifs |
| Algorithmique (AP.03–AP.08) | algopy | lire une fonction Python, si-sinon, boucles for et while |

## 08.12 — audit général du niveau servi en 2nde (après les commentaires de l'enseignant)

Rapport : `tools/archive/contenu_niveau_2nde_08-12.md` (avant / après par notion). Sonde non commitée `tests/_niv_2nde.html`
(`#n=60` : notion × niveaux 1–4 ; `#verif=ordgr,valnum` : 300 tirages, réponse acceptée, guide, texte ; `#show=ordgr@2` : énoncés
complets). Modèles consultés (jamais copiés) : manuel Sésamath 2de 2023 (14 chapitres, du chapitre « Méthodes des automatismes »
à « Probabilités et échantillonnage »), maths-et-tiques (2nde), MathALÉA / coopmaths (automatismes de 2nde).

Règle de lecture : **niveau 1 = automatisme de 2nde** (une ou deux étapes, sans calculatrice) ; **niveaux 2–3 = question d'un
contrôle de 2nde** (enchaînement, valeur exacte, puissances de 10 négatives, justification) ; **4 = problème en plusieurs parties
de 2nde**. Un calcul de collège (« 50 × 80 », « R = 12/3 », « aire d'un trapèze ») n'est jamais au-dessus du niveau 1.

### Étalons par chapitre (objectifs, exercices types) — référence de l'audit du 08.12

| Chapitre (manuel 2de) | Objectifs (programme 2026) | Exercices types d'évaluation (niveaux 2–3) |
|---|---|---|
| Automatismes | AU.01–AU.30 | 3⁻² × 3⁵ ; 2,5 % en décimal ; estimer 4,1 × 10⁵ × 2,9 × 10⁻² ; isoler t dans d = vt ; × 0,94 = −6 % |
| Nombres et calculs | NC.01–NC.08 : multiples, parité, nombres premiers, rationnels, racines, puissances, ordres de grandeur, formules | (2n + 1)² − 1 toujours multiple de 8 ; 551 est-il premier ? ; plus petit k tel que 72k soit un carré ; ordre de grandeur de (8,9 × 10⁷ × 2,3 × 10⁻⁴) / (6,4 × 10⁻²) ; E = mc² pour m = 3 × 10⁻² kg |
| Intervalles, inéquations | NC.09–NC.12 | −3 < 2x − 1 ≤ 9 en intervalle ; \|x − 3\| ≤ 2 ; inéquation de tarifs ; plus petit entier solution |
| Calcul littéral | NC.09–NC.12, AU.09 | (5x + 18)² = (3x + 6)² ; valeur exacte de x² − 2x − 1 pour x = 1 + √2 ; A = (2x − 1)/(x + 3) pour x = −1/2 ; factoriser (x − 1)² − 9 |
| Géométrie, vecteurs, droites | GE.01–GE.13 | 4e sommet d'un parallélogramme ; déterminant ; droite par deux points ; intersection ; volume d'une boule de rayon 3 en kπ |
| Fonctions | AN.01–AN.14 | x² > 16 ; 1/x < 0,5 ; f(x) > g(x) lu ; tableau de signes d'un quotient ; optimisation d'une aire |
| Proportions, évolutions | SP.01–SP.04 | taux global de +25 % puis −20 % ; taux réciproque ; proportion de proportion |
| Statistiques, probabilités | SP.05–SP.14 | moyenne d'une série en classes ; écart type ; P_A(B) dans un tableau ; faux positifs |

### ordgr, valnum, multdiv (corrigés le 08.12)

- **ordgr** (AU.05, AU.06) — 1 : vérifier 53 × 74 ≈ 50 × 70, estimer un produit, puissances de 10 positives, vraisemblance,
  erreur d'exposant (10⁻³ × 10⁷ ≠ 10⁻²¹) ; 2 : quotient de puissances de 10 (exposants négatifs) à écrire a × 10ⁿ, rapport de
  tailles en sciences (atome, virus, cheveu…), estimation en plusieurs étapes (battements de cœur en un an), erreur d'exposant ;
  3 : quotient à normaliser (15 × 10² = 1,5 × 10³), distances astronomiques, robinet qui fuit, année-lumière, affichage de
  calculatrice vraisemblable ; 4 : année-lumière et étoile, consommation d'eau d'une ville (défis de 2nde, PX).
- **valnum** (AU.12, AU.21, NC.07) — 1 : substitution directe, P = UI, périmètre, aire ; 2 : x = −3/2 (exact), quotient pour x
  entier, x = 2√3, cylindre ou cône en kπ (diamètre donné), E = mc² ; 3 : quotient pour x fractionnaire, x = a + √b (radicaux
  qui s'éliminent), boule et silo en kπ, lumière du Soleil, nombre de molécules, pépite d'or (ρV) ; 4 : énergie d'un TGV,
  « 2 − √3 est solution ».
- **multdiv** (NC.01) — 2 et 3 : justifier qu'une expression est toujours un multiple (QCM du plus grand diviseur garanti),
  primalité par les diviseurs jusqu'à √n, plus petit facteur pour obtenir un carré (en plus de pair / impair, consécutifs,
  partages et phénomènes périodiques).
