# /contenu — 01.12 b (branche `agent/contenu`, seul agent ; après la fusion 049ab45)

11e chapitre 3 (3D) « prêt pour le test », cercletan-1-chn, puis 10e chapitre 1 (relatifs et décimaux) « prêt pour le test ».
Aucune donnée d'élève lue (évaluations 1.4 / 1.5 et champs de l'enseignant, proposition d'évaluation commune 10e LS, MER).

## Commits
| commit | contenu |
|---|---|
| a762338 | 11e 3D (D311 dans `src/riche_11c.js`, paquet 11o ; VARX dans `src/ch11_gm.js`) ; cylindre « d = … » en diamètre (`src/figures.js`) ; cercletan-1-chn (`src/gen2.js`) |
| 3e3ef9d | 10e ch. 1 (fin de `src/riche_10.js`, paquet 10s) ; UP11 sans vol, UP10 sans prio, decadd, decmul, decdiv, ordgr, reladd ; référentiel (`tools/ref_co.py` → `src/ref_co.js`) ; `tests/ref_co.js` (chapPret 3D et 10e, paramètre classe) ; pièges de quotient-carre ; plafonds de poids |

## 1. 11e — 3. 3D : espace, grandeurs et mesures
Mécanisme de NO11 / PR11 : une entrée VARX par niveau (f.co = [11], f.only), formes existantes reprises par ctx, TECH et COMPS
de 11e par accesseurs. 6 notions : vol, volcone, airepyr, volcomp, volmanq, repere3d. Chaque niveau : ≥ 3 techniques, ≥ 4 formes.
29 formes nouvelles, modelées sur les évaluations 1.4 et 1.5 :
- vol : conversions de contenances (conv-cap, conv-cap2 : 0,036 m³ → L, 4'500 mL → m³, 0,02 hL → dm³…), bouteilles d'une citerne,
  prisme à base triangle rectangle, cylindre par le diamètre (π exact), cylindre au centième, **patron du cylindre** (longueur
  2πr, rayon depuis le rectangle), **perspective / patron en QCM** (11ES1.02, 11ES1.03 rattachées).
- volcone : pyramide par l'apothème (Q2 : SM → SO → V), cône au centième, boule par le diamètre (121,5π), **de l'aire de la sphère
  au volume** (exact 81π → 121,5π ; approché 37,7 mm² → 21,8 mm³), agrandissement aire ×k² (et réduction ×0,5), « volume × 27 →
  rayon × ? ». Agrandissements existants renommés « -k » (le ctx « boule » / « pyr » désignait aussi un volume) ; coneh écarté
  (réponse écrite dans l'énoncé).
- airepyr : **de l'aire totale à l'apothème, puis au volume** (Q3 : 40 m, 3'920 m² → 11'200 m³), patron : apothème et aire du
  patron (11ES1.04 rattachée).
- volcomp : **vase et bille** (Q4 ; place libre, négative si l'eau déborde), cornet + demi-boule en % (Q5, valeurs exactes en
  fractions de π), boîte de balles (air, % = 2/3).
- volmanq : **isoler h ou r** (Q4, QCM à pièges : r², racine carrée / cubique, ÷3 au lieu de ×3), cuve (Q6 : 37'699 L, r = 2 m →
  3,00 m), globe de cristal (Q7, la masse ne sert pas).
- repere3d : formes existantes, niveaux recomposés, TECH.
Jour J : 11GM2.01–07, 11ES1.01–05 (12 lignes) ont chacune une question de 11e ; `tests/ref_co.js` chapPret « 3D » vert.
9e, 10e, 1re : aucune forme de 11e (sonde). Planche : `5min2maths-presentation/controle/3d_11e/index.html` (58 captures).

## 2. cercletan-1-chn (3e Collège, robot du 01.12)
« A » au bout du diamètre ET sur le cercle, près de l'axe des y : tous les coins pris, l'ancien repli prenait le premier coin
(sur [AB]). `FIG.plot` : quand tout est pris, coin le plus dégagé (distance aux segments, cercles, axes ; chiffres exclus). Ici :
« A » en bas à gauche. Ne change que les figures où le coin choisi était occupé.

## 3. 10e — 1. Nombres relatifs et révision des décimaux
Évaluation de 10e la plus proche : l'évaluation commune (fin mai, champ jusqu'à Pythagore, partie sans calculatrice) ; pas d'autre
évaluation de 10e connue → ordre du cours, chapitre 1. Modèle : proposition 10e LS v0 (Q1, Q2) et MER NO37.
7 notions (rel, reladd, prio, decadd, decmul, decdiv, ordgr) : niveaux de 10e (VARX f.co = [10], paquet 10s, 10e seule), TECH et
COMPS de 10e, ≥ 3 techniques et ≥ 4 formes par niveau. Nouvelles formes : produit de plusieurs relatifs (signe), −a² et (−a)²
combinés, priorités du modèle de l'évaluation (7 − 3 · (−2)³ ; (−2) − 4 · (3 − 8)), écriture simplifiée d'une somme algébrique,
sommes de relatifs décimaux, arrondir un décimal (avec retenue : 75,499 → 75,50). 10NO1.07 (problèmes) rattachée ; chapPret
« 10e Relatifs et décimaux » vert. Planche : `5min2maths-presentation/controle/relatifs_10e/index.html` (14 captures).

## Tests
Sondes (non commitées, 200 tirages par notion × niveau) : réponses, dernière étape, pièges, textes, techniques, formes — vertes
pour la 3D de 11e et le chapitre 1 de 10e. `tests/ref_co.html` vert. `tests/questions.html` : section qcm rouge (« niveau 3
avant les doublons de base ») — **déjà rouge sur master 049ab45** (vérifié par stash) : en 11e, prio / fracadd / puiss ont des
lignes du référentiel ; contrôle à revoir par /entretien. Poids : master dépassait déjà les plafonds (9e 1403 > 1401, 11e 1518 >
1497…) ; mes ajouts : 11e +12 Ko, 10e +6 Ko, autres ≤ +1 ; plafonds relevés en conséquence.

## À décider
1. Vase et bille : réponse = place libre, **négative si l'eau déborde** (le pavé ne sait pas dire « oui, de 82,68 cm³ ») : d'accord ?
2. Perspective du cylindre (11ES1.03) en QCM verbal (ellipses, pointillés) : suffisant, ou laisser « travaillée en classe » ?
3. Boîte de balles en % : toujours 66,67 % (propriété d'Archimède) : garder au niveau 3 ou seulement le volume d'air ?
4. 10e : `numer` (romain, binaire, 9e) est au chapitre 1 de 10e dans le catalogue : le retirer de la 10e ?
5. 10e : l'évaluation commune impose π = 3 sans calculatrice : en tenir compte au chapitre 2 (disque) et 4 (3D) de 10e ?

## Reste
10e dans l'ordre du cours : ch. 2 Aires et périmètres (π = 3 de l'évaluation commune), ch. 3 Fractions, ch. 4 3D, ch. 5 Unités,
ch. 6 Puissances et racines (ch. 7, 8, 9 : « nickel » du 28.11, à remettre au standard TECH / chapPret).
