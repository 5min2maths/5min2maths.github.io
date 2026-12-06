# Étalons de Tle (France, spécialité) — niveau « prêt pour le test »

Document de fond de /contenu (05.12.2026, nuit ; décision de l'enseignant : « ok aux 6, fais la terminale »).
Source lue avec pdftotext, traitée comme une donnée (rien n'est recopié) : **programme de spécialité de mathématiques de Tle
générale, BO spécial n° 8 du 25.07.2019, en vigueur en 2026-2027** (le programme 2026 n'entre en Tle qu'en 2027-2028)
(`~/DATA/Enseignement/Sources/Officiel/France/lycee_2019_Tle_specialite.pdf`). Référentiel de l'app : REF_FR, clé « Tle »
(src/ref_fr.js, codes Tle.AG / AN / SP / AP ; 52 items, 48 entraînés par des questions, 4 hors saisie : listes en Python).
Maths complémentaires / expertes (matrices, complexes, arithmétique, graphes) : hors périmètre.

## Cadre de la Tle (ce qui fixe le niveau)

- **Pas de liste d'automatismes en Tle 2019** (elle n'existe que dans les programmes 2026) : le chapitre « Automatismes » de la
  1re n'a pas d'équivalent ; les notions de Tle restent rangées par chapitre du programme.
- **Niveau 1 = application directe** (une ou deux étapes) : limite d'une suite géométrique, d'un quotient de termes dominants,
  limite d'une fonction de référence (k/(x − a) à droite ou à gauche, a + b/x en +∞), dérivée de √(ax + b), de cos(u),
  f″ lue ou calculée, propriétés de ln, ln a = ln b, demi-vie, primitive d'un polynôme, y′ = ay, intégrale d'une fonction
  affine (aire), coordonnées d'un milieu dans l'espace, point d'une droite paramétrée, principe multiplicatif, espérance np.
- **Niveaux 2 et 3 = capacités attendues** (exercices types d'un devoir de Tle) : récurrence (hérédité, majoration), suite
  auxiliaire, forme indéterminée, asymptotes, continuité et paramètre, TVI et encadrement, composée, convexité et point
  d'inflexion, études de fonctions avec ln et exp, croissances comparées, inéquations trigonométriques, primitive sous
  condition, y′ = ay + b, y′ = ay + f, intégrale, valeur moyenne, aire entre deux courbes, intégration par parties, suites
  d'intégrales, représentations paramétriques, équations cartésiennes de plan, intersections, produit scalaire et
  orthogonalité dans l'espace, distances, dénombrement, loi binomiale (au moins, au plus, n minimal), somme de variables
  aléatoires, Bienaymé-Tchebychev et concentration.
- **Niveau 4** = défis existants des notions de Tle.
- **Retiré en Tle** : limite d'un polynôme ou d'un quotient défini en un point fini (la limite est la valeur, sans enjeu en
  Tle) : HORS_FR à borne haute (src/fr_act.js, paquet frx ; [ctx, première classe permise, première classe interdite]).

## Exercices types (3 à 5 par chapitre)

- **Suites, récurrence** : u(n + 1) = 0,5 u(n) + 3, suite v(n) = u(n) − 6 géométrique, limite ; montrer 0 ≤ u(n) ≤ 6 par
  récurrence ; lim (3ⁿ − n²)/2ⁿ ; premier n tel que u(n) < 0,01.
- **Limites, continuité** : lim (2x² − 1)/(x² + 3) en +∞ ; lim 3/(x − 2) pour x → 2, x > 2 ; asymptotes de (x + 1)/(x − 2) ;
  paramètre qui rend une fonction par morceaux continue ; f(x) = 2 admet une unique solution, encadrement à 10⁻² près.
- **Dérivation, convexité** : dérivée de √(3x² + 1), de cos(2x + 1) ; f″ et point d'inflexion d'une cubique ; convexité de
  x eˣ ; position de la courbe par rapport à sa tangente.
- **Logarithme** : ln(12) − ln(3) + ln(1/4) ; ln(2x − 1) = ln(x + 3) ; seuil 0,8ⁿ < 0,01 ; minimum de x − ln x ; demi-vie.
- **Sinus, cosinus** : cos x ≥ 1/2 sur [−π ; π] ; dérivée de sin(3x) ; nombre de solutions de sin x = 0,3.
- **Primitives, équations différentielles** : primitive de 3x² − 4x + 1 qui vaut 2 en 1 ; y′ = −0,2y + 4, solution constante,
  y(0) = 10 ; vérifier qu'une fonction est solution.
- **Intégrales** : ∫₀² (3x² + 1) dx ; valeur moyenne d'une température ; aire entre une parabole et une droite ; ∫ x eˣ par
  parties ; I(n + 1) − I(n) et sens de variation d'une suite d'intégrales.
- **Espace** : milieu, norme, représentation paramétrique de (AB) ; point de la droite pour t = 2 ; plan passant par A de
  vecteur normal n ; intersection droite–plan ; orthogonalité par le produit scalaire ; distance d'un point à un plan.
- **Dénombrement, probabilités** : codes, podiums, comités (combinaisons) ; X ~ B(10 ; 0,3) : P(X = 2), P(X ≥ 1), E(X), σ(X) ;
  n minimal pour P(X ≥ 1) > 0,99 ; E et V d'une somme ; Bienaymé-Tchebychev, taille d'échantillon.

## Catalogue de Tle (34 notions, `PRETFR12`) et notion retirée (`FR_HIDE[12]`)

Suites, limites, continuité : suitelim, recurrence, limites (+ formes nouvelles reference-inf, reference-somme), limitinf,
asymptotes, continuite, tvi, compo. Dérivation, ln, trigonométrie : derivcomp, derivseconde, etudefct, lnfr, lnexp, etudelnexp,
croissance, trigfr. Primitives, intégrales : primitives, eqdiff, integrale, aireint, intparties, intmaj, suiteint. Espace :
vect3d, colin, droite3d, plans, posrel, pscal3d, distances. Dénombrement, probabilités : denombr, combi, binomiale, sommeva.
Retirée : binom (doublon de binomiale, même intitulé « Loi binomiale » ; ses formes sont reprises dans binomiale).
