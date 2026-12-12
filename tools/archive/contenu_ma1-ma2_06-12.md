# /contenu 06.12 après-midi — MA2 se distingue toujours de MA1 (1re–4e Collège)

Décision de l'enseignant (06.12) : choix MA1 / MA2 dès la 1re ; « fais en sorte que le niveau avancé se différencie TOUJOURS du
niveau de base ». Principe : on AJOUTE pour MA2, on ne retire rien à MA1 ; sans choix (anciens profils) = MA1 à l'identique.

## 1. Mesure avant (sonde non commitée, 25 graines par notion et niveau, notions de l'année)

| Classe | Catalogue MA1 / MA2 / sans choix | Notions MA2 seules | (notion, niveau) aux formes différentes |
|---|---|---|---|
| 1re | 71 / 71 / 71 | — | 0 / 213 |
| 2e | 36 / 36 / 36 | — | 0 / 108 |
| 3e | 33 / 36 / 33 | derivseconde, colin, pvect | 2 / 108 (asymptotes, etudefct : obliques HORS_MA1) |
| 4e | 18 / 26 / 18 | intparties, intsubst, eqdiff, cplx×3, suitegeom, serie | 0 / 78 |

Niveaux tirés, défis, Jour J : identiques pour MA1 et MA2 dans toutes les classes. En 1re–2e, MA2 = MA1 en tout point ; en
3e–4e, seuls les chapitres qui ont une notion MA2 (ou les obliques) se distinguaient.

## 2. Différenciation appliquée (src/engine.js, src/qcm.js, src/riche_1c.js, src/riche_2c.js)

- `isMA2(p)` : Collège (pas la MP), 1re–4e, niv « R ».
- **Niveau tiré** (toutes les classes, donc tous les chapitres) : cible de difficulté relevée de `MA2_ELO = 65` (un demi-niveau,
  les niveaux sont espacés de 130) : à Mathélo égal, MA2 tire plus souvent le niveau 3 (« va plus vite et plus loin »).
- **Jour J** : MA2 essaie le niveau 3 d'abord (niveau des épreuves MA2), MA1 garde 2, 3, 1.
- **Formes réservées au MA2** (VARX `f.ma2`, retirées du tirage de tout autre profil AVANT le tirage : MA1 et « sans choix »
  reçoivent exactement les mêmes questions qu'avant, même graine → même question). Une fois sur deux la forme commune du niveau,
  une fois sur deux la forme MA2. ctx = une technique existante (lignes du Jour J, TECH inchangés) :
  - 1re (épreuve 1MA2, tools/niveau_1c.md) : ineq2@3 « 6x + 5 > 8x² » (E7.3, zéros fractionnaires, désordre) ;
    eq2disc@3 « 2(x − 1)² = 3x − 2 » (E7.2) ; polyop@3 « (2a + 1)(4a² + 1)(2a − 1) » (E6.1) ;
    factor2@3 « (2x − 1)² + (2x − 1)(x² − 14) » au maximum (E6.2) ; probeq2@3 entiers consécutifs (E3.4, E7.5).
  - 2e (épreuve 2MA2 du 10.06.2024, tools/niveau_2c.md) : expo@3 « 2^(3 − x) · 4^(2x + 1) = 1/16 » (E5.1) ;
    expfrac@3 quatre racines → a^r (E5.3) ; log@3 « 2 log₃(2 − x) = log₃(x + 4) + 1 », solution parasite (E7.1) ;
    log@2 « log_b(∛(b²)/b) » (E7.2).
- Défis (leçons) : inchangés (pas de défi propre au MA2 : la différence passe par les niveaux et les formes).

## 3. Mesure après

| Classe | (notion, niveau) aux formes différentes | Niveau tiré | Jour J |
|---|---|---|---|
| 1re | 5 / 213 (formes MA2) | MA2 plus haut, jamais plus bas | niveau 3 d'abord |
| 2e | 4 / 108 (formes MA2) | idem | idem |
| 3e | 2 / 108 + 3 notions MA2 | idem | idem |
| 4e | 8 notions MA2 | idem | idem |

## 4. Test permanent (tests/niveau34.html)

Pour 1re, 2e, 3e et 4e : niveau tiré MA2 > MA1 à Mathélo égal (au moins une fois, jamais plus bas), sans choix = MA1 ; en
1re–2e, au moins 3 notions à formes MA2, chacune servie au MA2 et jamais à MA1 ni sans choix, MA1 = sans choix question par
question, réponse attendue acceptée, aucun piège juste ; en 3e–4e, notions MA2 en plus. `isMA2` : ni MP, ni 11e.
(La page charge maintenant src/trx.js, nécessaire aux morceaux 13o–15o.)

## 5. À décider / suite

- Valeur de MA2_ELO (65) : prudente ; à relever si les élèves MA2 trouvent le niveau trop bas.
- MA2_ELO = 65 validé par l'enseignant (06.12). 3e–4e : formes MA2 faites le soir même (§ 7).

## 6. Tests et poids

- --rapide (47 pages) : seul poids en échec avant relèvement ; ref_matu, niveau34 verts.
- Poids (signalé, plafonds relevés avec commentaire) : nouvel élève 718 → 719 (engine.js), 1re 1537 → 1539 (formes MA2, 12o),
  2e 1606 → 1608 (13o), 4e FR 1707 → 1708 (engine.js, qcm.js).

## 7. 3e–4e : formes réservées au MA2 (06.12 soir, après « oui » de l'enseignant)

Même mécanisme qu'en 1re–2e (VARX f.ma2, morceaux 14o et 15o de src/riche_col34.js) : une fois sur deux la forme commune de
la classe, sinon la forme MA2 ; MA1 et sans choix : rien ne change. Niveau 3, une forme au moins par chapitre commun :

| Classe | Chapitre | Notion@niveau | Forme (ctx) | Modèle |
|---|---|---|---|---|
| 3e | 1. Prérequis | ineqpoly@3 | inéquation de degré 3, racine entière évidente + racine demi-entière (racine-evidente) | épreuves 3MA2 |
| 3e | 2. Limites et continuité | limites@3 | 0/0 par la conjuguée, (√(a² ± kx²) − a)/x² (conjuguee) | E-3.2-2 |
| 3e | 2. Limites et continuité | limitinf@3 | ∞ − ∞, √(x² + bx + c) − x → ±b/2, sans carré parfait (conjuguee-infini) | E-3.2-5 |
| 3e | 3. Dérivation | derivcomp@3 | f'(1) de (x² + a)(bx² + c)ⁿ (produit-composee) | E-3.3-2 |
| 3e | 4. Dérivation (théorie) | derivth@3 | raccord dérivable ax² + b / k/x, réponse « a ; b » (raccord-derivable) | épreuves 3MA2 |
| 3e | 5. Combinatoire et probabilités | probaxiomes@3 | au moins une machine défectueuse, sans remise (au-moins-un-as) | E-3.5-2 |
| 3e | 6. Géométrie vectorielle | distances@3 | projeté orthogonal d'un point sur un plan (point-plan) | E-3.6-2 |
| 4e | 1. Intégration | aireint@3 | aire par intégration par parties : x ln x, x² ln x, x e^(−x), ln x (sous-courbe) | programme 4e MA2 (IPP) |
| 4e | 2. Logarithme et exponentielle | etudelnexp@3 | maximum de (x − p)² e^(kx) (extremums-poly-exp) | E-4.2-1 |
| 4e | 3. Algèbre linéaire | matrices@3 | A · X = B, X = A⁻¹B (det A = 1), pièges BA⁻¹ et AB (equation-matricielle) | E-4.3-1 |
| 4e | 4. Probabilités et statistique | varalea@3 | espérance du gain net, deux boules sans remise (esperance) | E-4.4-3 |

Chaque forme : pas à pas (guide), pièges vérifiés (jamais égaux à la réponse), réponse attendue acceptée (sondes : 2 tirages
par forme relus, affichage des fractions et des signes corrigé). Première version de l'aire en 4e (trois courbes) écartée :
MA1 l'a déjà au niveau 3 ; remplacée par l'intégration par parties, propre au MA2.

Test (tests/niveau34.html) : contrôle b) étendu à 12–15 ; en 3e et 4e, chaque chapitre commun a au moins une notion à forme
MA2 (MA2_FORMES), servie au MA2 et jamais à MA1.

Tests : --rapide (47 pages), niveau34, ref_matu verts ; poids en échec avant relèvement (signalé, plafonds relevés
avec commentaire) : 3e 1732 → 1736 Ko, 4e 1849 → 1852 Ko (morceaux 14o / 15o).
