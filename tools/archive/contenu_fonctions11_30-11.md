# /contenu — 10. Fonctions de 11e « prêt pour le test » — 30.11.2026 (branche `agent/contenu`)

Suite de l'ordre des chapitres de 11e : après Angles, Thalès et Systèmes, **10. Fonctions** (chapitre CO.11C10, notions
`repere`, `tabval`, `affine`, `fctlec`, toutes partagées avec la 9e, la 10e et le Collège). Aucune donnée d'élève lue.

## Références (niveau)

- **Pas de dossier d'exercices de 11e sur les fonctions** (seule la théorie est distribuée) : à recaler quand il existera.
- Théorie de 11e (chapitre « Fonctions ») : notion de fonction, image, antécédent ou pré-image, tableau de valeurs,
  représentation graphique, types (constante, linéaire, affine, quadratique, puissance, exponentielle, racine,
  homographique), linéaire, affine (pente, ordonnée à l'origine), expression par deux points, résolution graphique de
  f(x) = k et de f(x) = g(x).
- **Évaluations « Fonctions » (1), (2) et (3) de 11e de l'enseignant** (années précédentes, lues avec pdftotext) : tableau
  « type, pente, ordonnée à l'origine, image de 2 » (−4x, 3x + 7, 5, 3/4 x − 1/2, −2,5x + 3,5) ; fonction linéaire d'un
  tableau (x = 5 → 7, puis −2/7 et 2,1) ; hausse de 30 % puis baisse de 20 % ; expressions de situations (aire d'un disque,
  volume d'une boule, prix au kilo, pyramide) ; f(0) = 7 et f(−4) = 15 ; g(−1) = 7 et g(4) = 5 ; x² − 2x + 1 (type,
  tableau de valeurs pour tracer) ; types depuis des tableaux (−3x, x² + 1, 0,5x³, 10^x) et depuis des graphiques ; images
  et pré-images lues (« quelle image admet 2 pré-images ? ») ; résolution graphique de −x + 2 = ½x − 2 vérifiée par le
  calcul ; somme des angles d'un polygone (fonction affine) ; trois tarifs (éditeur, train) ; volumes égaux (pavé + pyramide).
- Référentiel cycle 11FA5.01–08 (11FA5.04 et 11FA5.05 n'étaient rattachées à rien).

## Ce qui change

Mécanisme d'Équations 1 : en 11e, une entrée VARX par niveau (`f.co = [11]`, `f.only`) : la 11e ne tire que ses formes,
la 9e, la 10e, le Collège, la MP et la France gardent leur tirage (contrôlé : aucune forme de 11e servie en 9e, 10e, 1re).
Les formes sont dans `src/riche_11c.js` (paquet 11s, après perco.js : les accesseurs TECH / COMPS de 11e ne sont pas
écrasés) ; l'entrée VARX est posée dans `src/ch11_fct.js` (paquet 11) pour garder le même registre dans toutes les classes.
`affine`, `repere`, `tabval` retirés d'UP11 (src/engine.js). `FIG.plot` : option `tags` (nom f, g d'une courbe, sans point).

| | N1 (une technique) | N2 (enchaînement) | N3 (niveau d'une évaluation) |
|---|---|---|---|
| repere | point sur la courbe ? (oui / non), ordonnée d'un point de la courbe, point du tableau à placer, sommet lu | abscisse d'un point (résoudre), point faux parmi quatre, intersection avec l'axe des abscisses | paramètre m pour qu'un point soit sur la courbe, tableau puis point le plus bas, intersection de deux droites (calcul, lecture puis vérification) |
| tabval | image (coefficient fractionnaire), image de x² + bx + c, de ax³, a/x, ax², pré-image | image à fractions (résultat fraction), √x (image, pré-image), pré-image d'une fraction, linéaire d'un tableau (fractions, décimaux), coefficient d'une situation | autre pré-image d'une quadratique (symétrie), expression d'un tableau (linéaire, affine, ax² + c, ax³), hausse puis baisse en %, image d'une fraction par une quadratique |
| affine | pente / ordonnée à l'origine / image (entiers, fractions, décimaux), type d'une expression (à réduire), tracer avec la pente, pente lue, f(0) et une image | deux images → f(x), expression lue sur le graphique, interpréter a et b (taxi, bougie, salle de sport, citerne), situation affine (polygones, allumettes, cartes de visite) | deux images → f(x) fractionnaire, expression lue avec b entre deux graduations (deux droites f et g), situation par deux points (bougie, taxi, ressort), deux tarifs égaux |
| fctlec | image lue, pré-images lues, type d'un graphique, f(x) = g(x) lu | nombre de pré-images / image à une seule pré-image, f(x) = k lu (deux solutions), situation lue (bénéfice, fontaine, lac de barrage) | résolution graphique vérifiée par le calcul (valeur exacte), tarifs (au plus autant, trois formules), volumes égaux (pavé + pyramide, cylindre + cône), type d'un tableau |

46 formes, chacune avec pas à pas (dernière étape = réponse), erreurs typiques, étiquette ctx ; TECH de 11e (4 techniques
par notion, ≥ 3 par niveau) et compétences par niveau (COMPS) ; libellé « Points et courbes d'une fonction » pour repere en
11e, indices et rappels de cours de 11e (TXT_CO, d'après la théorie). Graphiques tracés à partir des valeurs (la fonction
elle-même), points et intersections sur des nœuds du quadrillage, aucune réponse écrite sur la figure.

## Jour J et sujet

- `tools/ref_co.py` : 11FA5.01–08 sur les notions entières (11FA5.04 et 05 enfin rattachées), **FORMES** par compétence ;
  `src/ref_co.js` régénéré (11e : 76 compétences avec questions sur 86). Test complet du chapitre : 12 questions (8 de 11e,
  4 des compétences de 9e–10e touchées par ces notions, toutes servies par les formes de 11e).
- `tests/ref_co.js` : contrôle « Fonctions » (compétences au chapitre, une question par compétence de ses formes, ≥ 3
  techniques et ≥ 3 formes par niveau, toutes q.co = [11], toute forme de TECH servie, 10e sans TECH de 11e).
- Sujet `RICH.fct11` refait au format des évaluations (`grades: [11]`, fctlec ajouté) : « Le tableau des fonctions »,
  « Fonctions linéaires » (tableau + hausse puis baisse), « Expressions de fonctions », « Deux images », « La parabole »,
  « Résolution graphique », « Trois tarifs », « Volumes égaux » ; raisonnements : trouve l'erreur ((−2)²), vrai ou faux
  (dont 2(x + 3) − 2x constante), « Qui a raison ? » (hausse puis baisse du même pourcentage). Retirés : parking, plan de
  la ville (Pythagore), température en altitude, fitness.

## Contrôles

- Sonde non commitée `tests/_fct11.html` (300 tirages par notion × niveau, profil 11e) : 0 échec ; réponses acceptées,
  chaque étape acceptée, dernière étape = réponse, pièges ≠ réponse, triviales 0, réponse visible 0, 100 % de figures sur
  les formes de lecture ; Jour J : les 12 lignes produisent une question ; sujet : 440 tirages sans texte cassé.
- Planche : `~/Projets/5min2maths-presentation/controle/fonctions_11e/index.html` (48 formes, Jour J, sujet en 2 tirages),
  relue, corrections faites (pente « sous forme de fraction », 180°, pré-images sans droite tracée, tableau du sommet
  sur 5 colonnes, noms f et g hors des chiffres d'axe, solution graphique non décimale, ponctuation).

## Poids

Formes et sujet = 24 Ko gzip (non minifiés). 9e 1371 et 10e 1383 Ko inchangés ; 11e 1450 (+24), 1re 1543, MP 2e 1916,
4e FR 2186 (+23 : le paquet 11s est aussi chargé en 1re, MP et France). Plafonds de `tests/poids.html` : 11e 1454,
1re 1547, MP 2e 1919, 4e FR 2189 (marge +4 / +3 comme avant). `tools/poids.py ordre --profils 9,10,11,12,13mp,fr8` : tout
« ok » (empreinte identique aux sources, 9e et 10e compris).

## À décider (enseignant)

1. Paquet « 11e seule » : les formes de 11e (q.co = [11]) ne servent qu'en 11e ; un paquet chargé en 11e seulement
   économiserait ≈ 23 Ko en 1re, MP et France (à faire par /entretien).
2. x³, a/x, √x et ax² + bx + c (11FA5.04–05, sections LC / LS) gardés en 11e sans distinction de section : d'accord ?
3. Pourcentages successifs (hausse puis baisse) dans Fonctions, comme dans l'évaluation : gardé.
4. Niveau 3 = trois tarifs, volumes égaux, résolution graphique vérifiée par le calcul : au niveau de la classe ?
5. Quand le dossier d'exercices Fonctions de 11e existera : recaler les formes (règle « vérifier le dossier, pas le plan »).
