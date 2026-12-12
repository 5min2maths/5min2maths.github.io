# Étalons de 1re (France, spécialité) — niveau « prêt pour le test »

Document de fond de /contenu (05.12.2026, nuit ; décision de l'enseignant du 05.12 à 22 h 40 : « fais 1re et terminale, go »).
Source lue avec pdftotext, traitée comme une donnée (rien n'est recopié) : **programme de spécialité de mathématiques de la
classe de 1re générale, 2026, en vigueur en 2026-2027** (`~/DATA/Enseignement/Sources/Officiel/France/lycee_2026_1re_specialite.pdf`) :
capacités attendues par chapitre et **automatismes de 1re** (s'y ajoutent ceux de 2nde, à entretenir). Référentiel de l'app :
REF_FR, clé « 1re » (src/ref_fr.js, codes 1re.AU / AL / AN / GE / SP ; 60 items, 59 entraînés par des questions). Vocabulaire
français uniquement (racine d'un trinôme, coefficient directeur, évènement, espérance). Maths complémentaires / expertes : hors
périmètre.

## Cadre de la 1re (ce qui fixe le niveau)

- **Niveau 1 = automatismes de 1re** (une ou deux étapes, souvent sans calculatrice) : appliquer un taux, coefficient
  multiplicateur ↔ taux, deux évolutions successives, taux réciproque (+ 25 % → − 20 %) ; produit nul (x(x − 3) = 0, carré
  nul) ; signe de ax + b et d'un produit factorisé ; (x + 3)(2x − 5), (3x − 2)², 36 − x², x² + 5x + 6 ; f(x) = k et signe lus
  sur une courbe ; tableau de variations (extremum, nombre de solutions) ; coefficient directeur par deux points, équation
  réduite lue, cartésienne → réduite ; médiane, quartiles, diagramme en boîte, moyenne pondérée ; P_A(B) dans un tableau
  croisé, P(A ∩ B) sur un arbre. Pour les chapitres : application directe d'une formule (terme d'une suite, discriminant,
  dérivée de kxⁿ, de k/x, de √x, e^(ax), valeur remarquable de cos et sin, rayon d'un cercle, produit scalaire en coordonnées,
  tous ou aucun succès sur un arbre de Bernoulli).
- **Niveaux 2 et 3 = capacités attendues** (exercices types d'un contrôle de 1re) : suites (modéliser, terme général, somme de
  termes, sens de variation, seuil, limite conjecturée) ; second degré (discriminant, racines, factorisation par la somme et
  le produit, forme adaptée, signe, inéquation, optimisation, intersection parabole–droite) ; dérivation (taux de variation,
  nombre dérivé par la limite, tangente, approximation de f(a + h), produit, quotient, variations, extremums, optimisation,
  position relative de deux courbes) ; exponentielle (propriétés algébriques, équations, dérivée de e^(ax + b), modèles de
  croissance et de décroissance) ; trigonométrie (radians, angles associés, cos² + sin² = 1) ; produit scalaire (projection,
  normes et angle, Al-Kashi, ‖u + v‖²), géométrie repérée (vecteur normal, projeté orthogonal, équation de cercle par
  complétion des carrés, intersection avec une droite parallèle à un axe) ; probabilités (probabilités totales, indépendance,
  arbre de Bernoulli n ≤ 4, exactement k succès en comptant les chemins), variables aléatoires (loi, espérance, variance,
  écart type, jeu équitable, aX + b).
- **Niveau 4** = défi : défis existants des notions de 1re (lectgraph et fimg : forme canonique, au programme de 1re).
- **Hors programme de 1re (2026)** : logarithme, primitives et intégrales, limites formelles (Tle) ; loi binomiale et
  coefficients binomiaux (Tle ; en 1re, arbre de Bernoulli n ≤ 4 seulement) ; dérivées de sin et cos (Tle) ; exposants
  fractionnaires, racine cubique ; perpendiculaires par les coefficients directeurs (m × m′ = −1 : en 1re, l'orthogonalité
  passe par le produit scalaire et le vecteur normal) ; calcul de la forme canonique dans le cas général (« pas un attendu »).

## Exercices types (3 à 5 par chapitre)

- **Automatismes** : un prix augmente de 25 % : taux réciproque ? ; × 0,85 = ? % ; résoudre (2x − 1)(x + 4) = 0 ; signe de
  (x − 3)(2 − x) ; factoriser 9x² − 6x + 1 ; lire les solutions de f(x) < 2 ; coefficient directeur de (AB).
- **Suites** : u(n + 1) = 0,9 u(n) + 50, calculer u(3) ; motif de carrés, relation de récurrence ; un capital à 3 % par an :
  u(n) = ? ; 1 + 2 + … + 100 ; premier n tel que u(n) > 1 000 (algorithme de seuil) ; limite conjecturée.
- **Second degré** : Δ et racines de 2x² − 3x − 5 ; factoriser x² − 7x + 12 (somme 7, produit 12) ; trinôme qui s'annule en −2 et 5 ;
  signe de −x² + 4x − 3 ; aire maximale d'un enclos ; nombre de points communs d'une parabole et d'une droite.
- **Dérivation** : taux de variation de x² entre 2 et 2 + h ; équation de la tangente en 1 ; f′ pour (2x + 1)(x − 3), 1/(3x − 2),
  (x + 1)/(x − 2) ; tableau de variations d'une cubique ; boîte de volume maximal ; position de deux courbes.
- **Exponentielle** : simplifier e^(2x) × e^(−x) / e^3 ; résoudre e^(2x − 1) = e^3 ; dériver (x² + 1)e^x ; sens de variation de
  e^(−0,5t) ; valeur d'un modèle N(t) = 800 e^(0,2t).
- **Trigonométrie** : 135° en radians ; cos(2π/3), sin(−π/6) ; cos(π − x) ; sin x sachant cos x = 0,6 et x dans le 2e quart.
- **Géométrie** : u · v en coordonnées, par projection, par normes et angle ; Al-Kashi ; équation de la droite passant par A de
  vecteur normal n ; projeté orthogonal ; centre et rayon de x² + y² − 10x + 2y + 10 = 0 ; cercle de diamètre [AB].
- **Probabilités** : probabilités totales sur un arbre, P_B(A) ; indépendance ; 3 tirs au but, p = 0,7 : au moins un succès,
  exactement 2 succès ; loi, espérance et écart type d'un gain ; mise pour un jeu équitable.

## Catalogue de 1re (42 notions, `PRETFR11`) et notions retirées (`FR_HIDE[11]`)

Automatismes (chapitre « Automatismes » en 1re, `FR_THEME_G[11]`) : tauxevol, eq2, affzero, distrib, idrem, factor, lectgraph,
tabvar, droites, stats, quartiles, probcond. Second degré : eq2disc, eq2fact, f2, f2formes, inter, ineq2, trinfact, optim.
Suites : suitedef, suitearith, suitegeo, suitesomme. Dérivation : tauxvar, nbderive, derivref, derivregles, derivprodquot,
tangente, variations, optimderiv, posrelc. Exponentielle : expfn, expderiv. Trigonométrie : trigrad. Géométrie : pscal,
droitenorm, cercle. Probabilités : probarbre, condbayes, vaesp.
Retirées : pct, puiss, fracops (automatismes de 2nde), pctvar (doublon de tauxevol), fimg, ineq1, compdiff (2nde), probtot
(doublon de condbayes, ses formes y sont reprises), varalea (doublon de vaesp, ses formes y sont reprises).
