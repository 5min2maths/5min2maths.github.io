# /contenu — 01.12.2026 (branche `agent/contenu`, seul agent du jour)

Commentaires de l'auteur du 30.11, élèves faibles, défis de 10e, 11e chapitres 1, 2 et 4 « prêts pour le test », robot et
revue élèves du 01.12. Aucune donnée d'élève lue (évaluations et dossiers de l'enseignant seulement, pas les fichiers de notes).

## Commits

| commit | contenu |
|---|---|
| 1218cc5 | commentaires de l'auteur du 30.11 (pct 3, varalea 4, thalesrec 4, utemps 4, cart 3) |
| de2f371 | 10e : défis de réduction sans équation (pyramide de briques, trois étapes) et défi « randonnée » pour eqfrac |
| 4126834 | 11e : 1. Nombres et opérations (NO11) et 2. Pythagore (PY11) |
| 89cfad1 | robot et revue élèves du 01.12 |
| daf3767 | 11e : 4. Proportionnalité (PR11) ; pages élèves simulés complètes |

## 1. Commentaires de l'auteur (30.11)

- **pct-3** « valeurs trop faciles » : prix avant une baisse de 6, 8, 12, 15, 18 ou 35 % (465,30 CHF après −6 %), baisses /
  hausses successives à 8–30 % et 5–40 % ; variante de 3e–4e aussi (club +15 / 35 / 40 / 60 %).
- **varalea-4** : c) « Somme à rendre pour un 6 (au lieu de 9 CHF, le reste inchangé) ».
- **thalesrec-4** (étagère) : figure (montants [AB], [AC], étagère [DE] telle qu'elle est, non parallèle ; seulement les mesures
  de l'énoncé) ; option `ABout` de `GF.thales` (« AB = … » sous [DB], l'ancienne position touchait [BC]).
- **utemps-4** : « Tu peux écrire un calcul ou son résultat. » ; c) « en heures décimales, arrondie au centième (pas en h et
  min) » (avion, train de nuit). Le libellé de saisie au-dessus du pavé ne vaut que pour la 1re partie d'un problème : à voir
  par la session principale (une mention par partie ?).
- **cart-3** (P sur l'axe équidistant de A et B) : A et B de même ordonnée (au signe près) exclus, P n'est plus le milieu.
Lignes ajoutées à `tools/commentaires_traites.txt` (hors dépôt).

## 2. Élèves faibles (tests/eleves.html rouge)

**Bug trouvé (corrigé)** : `tests/eleves.html` et `tests/adaptivite.html` chargeaient une liste de sources du 26.11 : il
manquait 19 fichiers de `build.py` (dont `primaire.js` — les rappels de fin de primaire de la 9e en grande difficulté —,
`perco.js`, `ref_*.js`, `ch11_rep3d.js`, `fr_fin.js`…). La simulation ne reflétait pas l'app. Liste remise à l'ordre de build.py.

**Après correction, toujours rouge — ce n'est pas un bug, c'est le seuil du profil** :
- 9e « difficulté » (Mathélo vrai 720, 280 sous la référence) : 1er essai 27 %, 13 séances sans réussite sur 40, identique sur
  master et sur la branche (graine 7). Les questions les plus faciles de 9e restent hors de portée du modèle (P ≈ 0,2 à 720
  contre des items ≥ 950) ; les rappels de primaire passent, mais une seule question par séance au plus (2 si sous le plancher).
- 11e « difficulté » : 44 % à la graine 7 (sous 45 %) mais 52 / 52 / 51 % aux graines 3, 11, 19 (master : 53 / 51 / 48) :
  graine défavorable, pas de régression des chapitres 1, 2, 4. 11e moyen : 68 / 68 / 68 (master 70 / 71 / 72), dans la zone.

**À décider (non simulé faute de temps, propositions classées par effet / risque)** :
1. Seuil du test : la zone utile 45–92 % suppose un élève à −280 de la référence ; pour la 9e (référence 1000 → 720, au niveau
   d'un élève de 7P–8P), la mesurer sur un profil −200 ou abaisser la borne à 35 % pour la 9e seulement.
2. Rappels de primaire : 2 par séance dès que `underFloor` est vrai (aujourd'hui 2 seulement si 4 questions ou plus).
3. Exemples résolus (branche du 30.11, décisions déjà prises) une fois fusionnés : refaire la mesure avec eux.
Attendre les données de la classe pilote avant de toucher au moteur (règle de la commande).

## 3. Défis de 10e sans équation

reduire n'avait plus de défi en 10e, eqfrac seulement « partage ». Ajoutés (variantes.js, `PX(…, [10])`) :
- reduire « pyramide de briques » (MER 10e : chaque brique = somme des deux du dessous ; trois expressions réduites, valeur
  du sommet pour x négatif) ;
- reduire « trois étapes » (longueur totale réduite, différence avec « − » devant une parenthèse, valeur, effet de +10 sur x) ;
- eqfrac « randonnée » (1/3 puis 1/4 du trajet, reste connu : x/3 + x/4 + r = x ; inconnue au numérateur, pas de 1/a + 1/b).

## 4. 11e « prêt pour le test » : chapitres 1, 2 et 4

Même mécanisme que Fonctions (30.11) : une entrée VARX par niveau (`f.co = [11]`, `f.only`), formes dans `src/riche_11c.js`
(paquet 11o : `NO11`, `PY11`, `PR11`), formes existantes reprises par leur ctx (`old`), TECH et COMPS de la 11e par accesseurs.
Notions retirées d'UP11 (le niveau 1 de 11e tirait le niveau 2) et rel d'UP2 (11e) : leurs niveaux sont maintenant ceux de la 11e.
Contrôle permanent : `tests/ref_co.js` (`chapPret`) — compétences rattachées, une question par compétence au test complet,
chaque niveau ≥ 3 techniques et ≥ 4 formes, toute forme servie a sa technique et toute forme de TECH est servie. Vert.
Les 9e, 10e et 1re Collège ne reçoivent aucune forme de 11e (sonde).

**1. Nombres et opérations** (évaluations 1.1 « récitation » sans calculatrice et 1.2 racines) : 20 formes nouvelles —
longues sommes et longs produits de décimaux relatifs, division par 0,25 / 0,125 / 0,04, fractions à grand dénominateur
commun (19/36 − 11/60), trois fractions relatives, puissance d'une fraction à simplifier ((58/87)³), quotient étagé avec
priorités, décimal et division de fractions (2,5 − 90/24 ÷ 75/16), carré puis division, 45 % + 0,075, périodiques mêlés
(3,6̅ · 20 % + 0,75 ; (4,3̅ − 2,6̅)/1,3̅), exposants relatifs (5^−47 · (5^11)³ / …), 2ⁿ · 5ⁿ = 10ⁿ, puissances de 10 mêlées,
longs produits et quotients en notation scientifique, rationaliser (24√2/√6), produit / quotient de racines. Longues formules
coupées en morceaux (passage à la ligne à 360 px). Niveaux : 1 = automatismes de 11e, 2 = enchaînement, 3 = évaluation.
Jour J : 11NO1.01–10 (FORMES pour 11NO1.05 calcul mental et 11NO1.07). En passant : « La masse de un camion » → « d'un camion » (scicalc 3).

**2. Pythagore** (évaluation 1.3) : « théorème, réciproque ou contraposée ? », côté de l'angle droit et hypoténuse à partir de
longueurs a√b (5√6 et 3√10), trapèze isocèle (hauteur puis aire, SANS figure : l'évaluation demande le croquis codé),
hexagone régulier (hauteur d'un triangle, aire exacte 150√3), repère « AB², BC², AC², rectangle ? en quel sommet ? ».
Jour J : FORMES pour 11GM1.03 (réciproque) et 11GM1.04 (contraposée).

**4. Proportionnalité** (évaluation 2.1) : « quelle formule ? » (d = v·t, V = m/ρ, D = V/t…), « laquelle est une unité de masse
volumique ? », circuit (2 droites + 2 demi-cercles, n tours, en minutes), lumière Terre–Mars (secondes), dm/min → km/h,
t/m³ → g/L, 7,2 t de bois dans 9 m³ (kg/m³), huile : volume en mL, poutre (m et cm mêlés, kg), robinet (L/s, m³/h, durée de
la piscine). Vitesse moyenne sur plusieurs trajets au niveau 3 (ctx renommés -ar, -2t). Jour J : 11FA1.01–05 (FORMES 03, 04, 05).

**3. 3D : pas fait** (évaluations 1.4 et 1.5 relues : conversions de capacités, pyramide par l'apothème, π exact puis au
centième, vase + bille qui déborde ?, cornet et pourcentage, sphère : aire → volume, pyramide par l'aire totale, r en fonction
de V et h, agrandissements ×k² et ×k³, cuve : hauteur d'eau, globe de cristal). Prochain lot.

Planches (360 × 1000, formes nouvelles seulement, 2 tirages chacune) :
`~/Projets/5min2maths-presentation/controle/nombres_11e/index.html`, `…/pythagore_11e/index.html`,
`…/proportionnalite_11e/index.html`.

**À décider** :
1. Niveau 1 de 11e = automatismes de 11e (anciennes formes du niveau 2) : d'accord, ou garder « le niveau 1 tire le 2 » ?
2. Nombres périodiques et longs produits de puissances de 10 au niveau 3 : niveau de l'évaluation 1.1, ou trop lourd au téléphone ?
3. Trapèze isocèle sans figure (« fais le croquis codé ») : garder, ou ajouter une figure au pas à pas seulement ?
4. Lumière Terre–Mars : réponse en secondes au total (le pavé ne sait pas saisir « 12 min 30 s ») : d'accord ?
5. Circuit : réponse en minutes (l'évaluation demande h et min) : d'accord ?

## 5. Robot et revue élèves du 01.12

- Robot « réponse = 1 » (10 cas) : TOUS des questions à choix (numéro de l'option ; options mélangées, répartition vérifiée) :
  faux positifs → `tests/bot.html` n'applique plus la trivialité aux choix. Vraie trivialité : tauxvar « graphique » pente ±1
  (3e Collège) exclue.
- Étiquettes : puits (thales 3, « 0,5 m » touchait la paroi) déplacée sous le sol vers le poteau ; deux tangentes (cercthales 3,
  « 83° » sur le cercle) : valeur hors du cerf-volant. **Non fait** : cercletan-1-chn (« A » sur [AB], 3e Collège, cas où les
  4 coins sont pris : point près de l'axe et sur le cercle) → prochain lot figures.
- Revue n° 1 ratden-2 : corrigé et étape finale jusqu'à « √5 − 2 » (dénominateur ±1, et négatif retourné) ; n° 2 taxi :
  « x ≤ 23,125 » exact (sinon « x ≤ 52/5,5 ≈ 9,45 ») dans les deux défis ; n° 4 : libellé angtri « Angles des triangles et
  quadrilatères » ; n° 6 : indice decread sans la phrase « chiffre des / nombre de ».

## Tests

Sondes (non commitées) : 200 tirages par notion × niveau, réponses acceptées, dernière étape = réponse, pièges ≠ réponse, aucune
forme de 11e en 9e / 10e / 1re ; `tests/ref_co.html` vert ; `tests/eleves.html` : voir § 2. Suite `--rapide` (18 pages) :
verte sauf defis9 (sommet de pyramide = 0 à une graine, corrigé, page verte ensuite) et poids.py ordre (docs/ périmé dans le
worktree : vert après `build.py`, docs/ non commité). La suite complète reste à passer à la fusion.
