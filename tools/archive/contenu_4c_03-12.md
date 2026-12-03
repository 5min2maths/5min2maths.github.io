# /contenu — 03.12.2026 (après-midi) : 4e Collège « prête pour le test » (branche `agent/contenu`)

Aucune donnée d'élève lue. Sources (données) : épreuves semestrielles 4MA1 / 4MA2 (déc. 2023), écrits de maturité 2013 et
2014, sujets d'oral de 4e, `tools/niveau_34c.md` (étalons E-4.x).

## Mécanisme (même que la 1re, la 2e et la 3e)

Morceau « 15o » à la fin de `src/riche_col34.js` (`build.py` : SEULS + CLASSES["15"]) : une entrée VARX par niveau
(`f.co = [15]`, `f.only` : 4e Collège seule, ni MP 4e ni France), `PRET15` (`src/engine.js`, sans montée UPC / UP2),
TECH et COMPS de 4e par accesseurs ; toujours des copies. Les notions MA2 entières (niv "R") restent absentes en MA1.
Niveaux = difficulté : 1 = automatismes de 4e, 2–3 = épreuves 4MA1 / 4MA2, 4 = défis existants (présents pour les 28 notions).

## Chapitres (28 notions, ordre du cours)

| Ch. | Notions | Formes nouvelles |
|---|---|---|
| 1. Intégration | primitives, integrale, aireint, volrev, intparties*, intsubst* | 12 : 5x² + 3/x³, (c − kx)ⁿ, cos(x/m) + eᵏˣ, k/(ax − b) (E-4.1-1) ; cos x · sinⁿ x (S4A 3b) ; nombre c de la moyenne (E-4.1-2) ; aire entre x, x/m², k/x (E-4.1-3) ; solide creux √(ax) / x ; œuf (E-4.1-4) ; (ax + b) sin x par parties, x = r sin t (E-4.1-5) ; ln(ax + 1)/(ax + 1) (S4B 1a) |
| 2. Logarithme et exponentielle | lnexp, croissance, etudelnexp, eqdiff* | 6 : ln(x + a) − ln(x − b) = ln k ; modèle à partir de deux mesures (E-4.2-4) ; extremums de (a − x)²/eˣ et (b − x²)/eˣ (E-4.2-1, S4B 5) ; maximum de a·x·e^(−bx²) (E-4.2-2) ; vrai ou faux « F primitive de f » (E-4.2-3) ; xy' − ny = … (S4B 7a) |
| 3. Algèbre linéaire | matrices, translin, appllin, syslin, bases | 3 : A·X = B (E-4.3-1), puissances d'un cisaillement (E-4.3-3), projection sur y = mx (E-4.3-2) |
| 4. Probabilités et statistique | condbayes, varalea, binomiale, normale, statdesc, bayes, densite*, approxnorm* | 3 : stylos de 4 couleurs (E-4.4-1, aussi en bayes), mise équitable (E-4.4-3), exactement k fois une somme de deux dés (E-4.4-4) |
| 5. Nombres complexes* | cplxalg, cplxtrig, cplxeq | 1 : z(az² + bz + c) = 0 (S4B 7b) |
| 6. Suites et séries* | suitegeom, serie | — (formes réparties) |
| 7. Géométrie dans l'espace | geoesp | — (formes réparties) |

\* = MA2 seulement. Le reste : formes du 24–25.11 réparties par difficulté ; quand un niveau n'avait que 2 techniques, une forme
du niveau voisin y est reprise (ex. valeur moyenne au niveau 1, probabilités totales au niveau 1, équation du 1er degré dans ℂ
au niveau 1). « ln-affine » de lnexp servait à deux techniques : la résolution s'appelle désormais « ln-equation » en 4e.
Mes compétences : formes des lignes 4.* mises à jour (nouvelles formes ; ln-affine → 4.AN.06c, ln-equation et ln-quotient → 4.AN.06a).

## Tests
`chapPret15` (ref_matu, 7 chapitres : MA2, contrôle MA1, aucune forme de 4e en 3e, MP 4e, France), nouveau
`corrige_valeur#jeu=c15` (3'915 questions, 0 écart, contre-épreuve 97,1 %) ; voir ETAT pour la série complète.

## Planches 360 px
`~/Projets/5min2maths-presentation/controle/{integration,logarithme_exponentielle,algebre_lineaire,probabilites_statistique,nombres_complexes}_4c/index.html` (25 captures).

## À décider
1. Formes de niveau 2 reprises au niveau 1 pour avoir 3 techniques (valeur moyenne, probabilités totales, Moivre, équation
   dans ℂ…) : acceptable, ou écrire des automatismes propres ?
2. Statistique descriptive : aucune épreuve de 4e sur le disque ; formes du 25.11 seulement.
3. Chapitres 6 et 7 sans forme nouvelle (pas d'étalon d'épreuve) ; défis de niveau 4 non revus (existants).
