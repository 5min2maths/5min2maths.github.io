# /contenu — Enrichissement France lycée (2nde → Tle), 07.12.2026

Branche `agent/contenu2` (partie de master 452924e). Profils FR seulement : formes nouvelles dans les morceaux
`fr11` / `fr12` de `src/fr_act.js` (VARX f.fr / f.only, chargés seulement par la classe concernée), règles
HORS_FR dans le morceau `frx`. Aucun profil suisse touché (tests/france.html « profils suisses inchangés »,
tests/separation.html ok à chaque lot).

## Décisions de l'enseignant appliquées (07.12), un commit chacune

| | Décision | Commit | Ce qui a été fait |
|---|---|---|---|
| (d) | Grille « Je sais… » de 2nde : automatismes de 2nde seulement | 4081c96 | `JJ_FR_GARDE[10]` : 10 lignes de collège gardées (calcul fractionnaire, puissances, proportions, pourcentages, équations, Pythagore, stats) ; grille 169 → 93 lignes ; 1re inchangée (106). Filtre dans `jjRefRows` (src/qcm.js), FR seulement. |
| (a) | Tle espace : sans produit vectoriel, plans paramétriques ni formule de distance point-plan | 65f914f | Défi « trois points » écarté en Tle ; formes nouvelles : vecteur normal lu (QCM), plan orthogonal à une droite, plans perpendiculaires, plan médiateur, projeté orthogonal (donné, t, H), distance par le projeté, tétraèdre ; défi « distances » (antenne, repère, caméra). Chaque niveau de plans et distances ≥ 3 formes. |
| (b) | 1re : arctan retiré | 302c080 | Règle HORS_FR tangente (texte « arctan ») en 2nde et 1re. |
| (c) | Vérifier sur le BO : asymptote oblique, a³ − b³ en Tle, arrangements en 2nde | c940838 | Verdicts ci-dessous. |

**Verdicts (c)** (programme de Tle spécialité 2019 ; découpage maths-et-tiques et MathALÉA) :
- asymptote oblique : hors programme (seules les asymptotes parallèles aux axes) → défis « oblique » écartés en Tle ;
- (x³ − a³)/(x − a) : factorisation de a³ − b³ hors programme → remplacée au niveau 2 de `limites` par la limite d'un taux d'accroissement (nombre dérivé de e^x, x², ln) ;
- arrangements, tirages simultanés : chapitre « Dénombrement » de Tle → réservés à la Tle (probaxiomes écartés en 2nde et 1re).

## Formes nouvelles (enrichissement), niveau 1 d'abord

Tle (morceau fr12, registre `FN12` + `plus()`), commits e038862 et 4119a4b, puis lot 3 :

| Notion | Niv. | Formes ajoutées (ctx) |
|---|---|---|
| tvi | 1 | conclusion du TVI en QCM (au moins une solution / on ne peut pas conclure) |
| tvi | 2 | encadrement lu dans un tableau de valeurs de la calculatrice |
| tvi | 3 | arrondi au centième (balayage) |
| derivseconde | 1 | plus grand intervalle de convexité à partir de f'' (QCM) |
| derivseconde | 3 | inégalité de convexité (e^x ≥ x + 1, ln x ≤ x − 1, x², √x) |
| eqdiff | 1 | solution de y' = ky en QCM |
| eqdiff | 2 | solution constante de y' = ay + b |
| primitives | 1 | reconnaître une primitive (QCM, dériver pour vérifier) |
| primitives | 2 | primitives de u'e^u et u'/u |
| intparties | 1 | choisir u et v' (x e^kx, x ln x, x cos kx) |
| lnfr | 1 | ensemble des solutions de ln x < a, ln x ≥ a, e^x > k (QCM) |
| trigfr | 1 | parité d'une fonction trigonométrique |
| suitelim | 1 | limite d'une suite arithmético-géométrique (point fixe) ; théorème de convergence monotone (QCM, 3 cas) |
| sommeva | 1 | E(aX + b), V(aX + b), σ(aX + b) |
| etudefct | 1 | intervalle de croissance lu sur f' = k(x − a)e^… ; extremum local lu sur f' = k(x − a)(x − b) |
| pscal3d | 1 | colinéaires, orthogonaux ou ni l'un ni l'autre |
| droite3d | 1 | point d'une droite (QCM) ; vecteur directeur (QCM) |
| aireint | 1 | aire et signe de f (intégrale négative) |
| limites | 2 | limite d'un taux d'accroissement (remplace a³ − b³) |
| plans, distances | 1–3 | voir décision (a) |

1re (morceau fr11, registre `FN11` + `plus()`), commit af050d8, sur le modèle des automatismes de l'épreuve anticipée :

| Notion | Niv. | Formes ajoutées (ctx) |
|---|---|---|
| distrib | 1 | réduire une somme ; parenthèses précédées de « − » ; valeur pour x négatif |
| probcond | 1 | lire un arbre : P_A(B), P(A ∩ B), P_Ā(B) (QCM) |
| derivregles | 1 | dérivée d'une somme avec √x ou 1/x (QCM) |
| nbderive | 1 | taux de variation pour h = 0,1 / 0,01 / 0,5 |

Lot 3 de Tle (e01fd16) : compo 1 (décomposer h = f ∘ g, QCM), limitinf 1 (croissances comparées, QCM), derivcomp 2
(dérivée de e^u et ln u), vect3d 1 (coordonnées dans un cube). Lot 2 de 1re (afbb2f7) : tangente 1 (équation avec f(a),
f'(a), QCM), pscal 1 (vecteurs du plan orthogonaux / colinéaires).

## Mesures avant → après (sonde, 100 tirages par niveau ; f = formes distinctes, c = contextes, top = part du contexte le plus servi)

Avant = master 452924e, après = 05df25e. Niveaux 1 / 2 / 3.

| Notion | Avant | Après |
|---|---|---|
| tvi | 4f/3c/39 · 3f/3c/66 · 3f/3c/76 | 23f/5c/28 · 6f/4c/54 · 6f/4c/47 |
| intparties | 3f/3c/38 · 4f/4c · 6f/3c | 15f/6c/27 · 4f/4c · 6f/3c |
| eqdiff | 5f/3c/38 · 9f/3c/41 · 12f/4c | 23f/4c/27 · 11f/4c/32 · 12f/4c |
| primitives | 14f/3c/46 · 6f/3c/44 · 8f/6c | 42f/4c/33 · 8f/5c/46 · 8f/6c |
| lnfr | 9f/3c/45 · 17f/5c · 8f/5c | 30f/6c/33 · 17f/5c · 8f/5c |
| trigfr | 14f/3c/34 · 14f/6c · 9f/4c | 18f/6c/29 · 14f/6c · 9f/4c |
| derivseconde | 18f/3c/56 · 25f/4c · 11f/3c/42 | 34f/4c/32 · 25f/4c · 25f/7c/28 |
| suitelim | 6f/3c/39 · 5f/4c · 5f/3c | 22f/7c/24 · 5f/4c · 5f/3c |
| sommeva | 8f/3c/35 · 6f/6c · 3f/3c | 13f/6c/28 · 6f/6c · 3f/3c |
| etudefct | 7f/3c/34 · 3f/3c · 6f/3c | 28f/5c/25 · 3f/3c · 6f/3c |
| compo | 4f/4c/28 · 3f/3c · 14f/3c | 20f/7c/25 · 3f/3c · 14f/3c |
| limitinf | 9f/5c/29 · 15f/3c · 7f/3c | 21f/10c/22 · 15f/3c · 7f/3c |
| limites | 4f/3c/45 · 5f/3c/39 · 3f/3c | 7f/4c/36 · 10f/5c/30 · 3f/3c |
| derivcomp | 4f/4c · 3f/3c/37 · 5f/4c | 4f/4c · 5f/5c/27 · 5f/4c |
| vect3d | 3f/3c/34 · 3f/3c · 3f/3c | 13f/6c/28 · 3f/3c · 3f/3c |
| pscal3d | 3f/3c/36 · 3f/3c · 12f/5c | 4f/4c/28 · 3f/3c · 12f/5c |
| droite3d | 32f/3c/37 · 38f/3c · 50f/3c | 44f/5c/25 · 38f/3c · 50f/3c |
| aireint | 10f/3c/40 · 25f/4c · 6f/4c | 17f/5c/31 · 25f/4c · 6f/4c |
| plans | 65f/3c/47 · 31f/3c/50 · 32f/3c/44 | 32f/3c/47 · 45f/4c/35 · 6f/4c/44 (sans plans paramétriques ni produit vectoriel) |
| distances | 11f/3c/41 · 35f/3c · 11f/3c/42 | 14f/3c/45 · 16f/3c/36 · 19f/5c/39 (sans formule point-plan) |
| 1re distrib | 5f/3c/68 · 16f/5c · 17f/5c | 9f/6c/39 · 16f/5c · 17f/5c |
| 1re derivregles | 22f/3c/56 · … | 30f/5c/44 · … |
| 1re nbderive | 12f/4c/39 · … | 19f/5c/29 · … |
| 1re probcond | 30f/6c/22 · … | 32f/9c/21 · … |
| 1re tangente | 23f/4c/33 · … | 21f/5c/26 · … |
| 1re pscal | 6f/4c/35 · … | 7f/5c/26 · … |

26 notions touchées (20 de Tle, 6 de 1re). 2nde : déjà ≥ 4 formes partout (mesure du matin), seule la grille « Je sais… » a changé (décision d).

## Tests (afbb2f7)

france.html ok (profils suisses inchangés, 144 questions) ; separation.html ok ; frlycee.html OK ; enonces.html ok ;
variete_niveaux.html ok (345 niveaux à 3 formes au moins) ; sonde : aucune erreur levée dans les générateurs (ERR vide).
**poids.html : ÉCHEC déjà présent sur master 452924e** (toutes les classes, suisses comprises, ≈ + 8 Ko gzip au-dessus
du plafond). Part de cette branche : fr12 + 17 Ko (2044 → 2061), fr11 + 3 Ko (2051 → 2054), fr8 + 1 Ko, profils suisses
inchangés. Plafonds NON relevés → à trancher par /entretien (morceaux fr11 / fr12 chargés au premier chargement de la classe).
Suite complète tools/run_tests.sh (119 pages) : 3 échecs. defis9 « rappel_technique » (5 techniques nouvelles sans mot
commun avec le rappel de la notion) → intitulés corrigés, defis9 vert. poids.html : voir ci-dessus (déjà rouge sur master).
tools/poids.py ordre (9e suisse, premier écran : frac10, decarr, decprob, multdiv, relrep) : échec en mode rapide dans la suite, NON reproduit : `tools/poids.py ordre` complet vert sur cette branche (05df25e) comme sur master 452924e (empreinte identique, 334 notions) — intermittent, à surveiller (/entretien).

## Références consultées (données de référence ; rien copié, rien dans le dépôt)

- https://www.maths-et-tiques.fr/index.php/cours-maths/niveau-terminale
- https://www.maths-et-tiques.fr/index.php/cours-maths/niveau-premiere
- https://coopmaths.fr/alea (application, non lisible par fetch) ; référentiel MathALÉA :
  https://forge.apps.education.fr/api/v4/projects/coopmaths%2Fmathalea/repository/files/src%2Fjson%2FlevelsThemesList.json/raw?ref=main
  et l'arborescence `src/exercices/1e` (titres des automatismes 1A-C, R, E, F, G, S, P)
- manuel.sesamath.net : non consulté faute de temps (à faire).

## Comparaison avec MathALÉA (automatismes)

- Automatismes officiels de 1re (1re.AU.01–17) : tous rattachés à une notion (tauxevol, pctvar, eq2, eq2fact, affzero, ineq2, distrib, factor, idrem, lectgraph, tabvar, droites, stats, quartiles, probcond, condbayes).
- Types MathALÉA de 1re absents ou faibles chez nous : calcul numérique de 2nde (fractions, puissances, priorités : 1A-C), proportions et conversions (1A-R), géométrie de base (1A-G), probabilités élémentaires (1A-P) — notions masquées en 1re par FR_HIDE[11] ; lecture graphique de fonctions de référence ; questions « flash » de signe d'un produit.
- Tle (TSA, TSP, TSG) : manquent encore « image d'une suite convergente par une fonction continue » (TSA4-2), récurrence en QCM, croissances comparées en lecture (lot 3), coordonnées dans un cube (lot 3).

## Ce qui reste

- Tle, niveaux 2 et 3 restés à 3 contextes : compo 2–3, etudefct 2–3, vect3d 2–3, pscal3d 2, droite3d 2–3 (formes
  nombreuses mais 3 contextes), sommeva 3, intparties 3, suitelim 3, limitinf 2–3, limites 3 ; posrel, recurrence,
  suiteint, asymptotes, continuite, etudelnexp non touchés.
- Idées non faites (lot 4 prévu) : récurrence (QCM de l'hérédité), suite convergente image par une fonction continue (TSA4-2),
  asymptote horizontale lue dans un tableau de valeurs, minimum de e^x − kx, aire entre y = kx et y = x², sens de variation
  d'une suite d'intégrales.
- Quelques formes nouvelles peu servies à cause du filtre « réponse visible » : sommeva « lineaire-ecart-type » (≈ 5 %),
  croissances comparées (5 variantes à 2–6 % chacune, 23 % ensemble).
- 1re : variations, f2formes, ineq2, posrelc (niveau 1 à 4 contextes) ; automatismes de 2nde masqués en 1re (décision 1).
- manuel.sesamath.net non consulté.

## Décisions à soumettre

1. **Automatismes de 2nde en 1re** : l'épreuve anticipée de 1re couvre fractions, puissances, proportions, pourcentages, conversions, probabilités simples ; ces notions sont masquées en 1re (FR_HIDE[11], décision d'un agent précédent). Les montrer à nouveau en 1re (il faudrait des formes L11 propres, le morceau fr10 n'étant pas chargé en 1re), ou créer une notion « Automatismes de l'épreuve anticipée » ?
2. **posrel « trois plans »** (intersection de trois plans) : probablement hors programme 2019 ; retirer en Tle ?
3. **pscal3d « projection-longueur »** utilise |u·v|/‖v‖ : au programme par le projeté ; gardé.
