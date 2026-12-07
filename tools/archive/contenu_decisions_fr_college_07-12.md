# 07.12 soir — décisions collège FR appliquées (agent /contenu)

Branche `agent/contenu` (base master cf2df40), non publiée. Un commit par décision. Profils FR seulement ; profils suisses
inchangés (contrôle en fin de rapport).

## 1. Somme des angles d'un triangle : CONFIRMÉE en 6e

Programme 2025 de 6e (6e.EG.15–16) : angtri reste en 6e. Seuls les angles adjacents, opposés et supplémentaires sont en 5e
(5e.EG.18, fait le 07.12 matin). Rien à changer.

## 2. 3e, niveau 1 de fracsimp et de distrib : répartition des formes (commit 67aa2d4)

Sonde `tests/_enr_fr_col.html` (non suivie), 400 tirages par niveau, profil FR 3e.

| notion, niveau | forme dominante (énoncé) | contexte dominant | formes | contextes |
|---|---|---|---|---|
| fracsimp 1 avant | 47 % « Rends la fraction … irréductible » | 47 % | 6 | 6 |
| fracsimp 1 après | 17 % | 21 % | 17 | 10 |
| distrib 1 avant | 36 % « (x + a)(x + b) » | 68 % (double distributivité) | 18 | 10 |
| distrib 1 après | 19 % | 19 % | 33 | 14 |

Formes ajoutées (modèle : automatismes du brevet ; rien de recopié) :
- fracsimp : écrire sous forme irréductible à partir des décompositions DONNÉES ; laquelle de ces quatre fractions est
  irréductible (pièges : 51/85, 91/117, 85/119…) ; par quel nombre diviser pour obtenir directement la fraction
  irréductible (le plus grand diviseur commun ; piège : le plus petit facteur premier) ; « cette fraction est-elle
  irréductible ? » (aussi au niveau 2 : simplifier en une fois).
- distrib : coefficient de x ou terme constant d'un produit (ax + b)(cx + d) ; QCM du bon développement de (x + b)(x + d)
  (pièges : termes en x oubliés, signe du terme constant, coefficients échangés) ; simple distributivité avec un facteur
  négatif et aire d'un rectangle remises au niveau 1 ; double distributivité gardée (un tirage sur six).
- Effet de bord : fracsimp niveau 2, contexte dominant 50 % → 38 %.

## 3. 4e, aire1 niveau 1 = 14 % des questions simulées : cause et correction (commit d58194a)

Mesure : simulation de 36 semaines, 3 profils (moyen régulier, faible régulier, fort), graine 7.

Cause (sonde `tests/_aire1.html`, non suivie) :
1. Défaut du moteur : hauteurs5 (5e, reprise en 4e) reste « coincée » toute l'année chez les profils moyen et faible
   (maîtrise 0,1 à 0,4 après 15 à 30 questions). Son seul prérequis, aire1, était alors ajouté à la remobilisation
   (Engine.oldNeed) à CHAQUE séance, alors qu'il était déjà maîtrisé (m = 1,00, aucun échec) : 347 séances sur ~700 avaient
   aire1 pour seule notion à remobiliser ; il occupait le créneau Rappel au niveau 1 (drill 212, app 131, rev 163 fois).
   Le profil fort n'est pas touché (2 questions).
2. Défaut de la simulation (tests/eleves.js) : ELO_REF est en années HarmoS, la simulation cherchait l'année française
   telle quelle. Robots français mal calibrés : 4e calée sur 850 (fin de 6e), 3e sur 1 000, 6e et 5e sur 1 300 (défaut).
   Corrigé (harmos) ; Suisse : harmos = identité, inchangée.

Correction : France seulement, un prérequis MAÎTRISÉ (m ≥ 0,8, aucun échec en cours) n'est plus remobilisé au titre d'une
notion de l'année qui coince (il revient s'il est raté). Suisse inchangée : la même règle serait utile, mais c'est une
règle de séance → À DÉCIDER.

| 4e FR, simulation | aire1 niveau 1 | part | notion-niveau la plus servie |
|---|---|---|---|
| avant | 482 / 3 051 | 15,8 % | aire1 1 (15,8 %) |
| moteur seul corrigé | 161 / 3 079 | 5,2 % | aire1 1 (5,2 %) |
| simulation seule corrigée | 161 / 3 332 | 4,8 % | cos4e 1 (4,9 %) |
| les deux (branche) | 39 / 3 355 | 1,2 % | cos4e 1 (5,0 %) |

Autres classes après correction (la plus servie) : 6e deccomp 1 6,1 % ; 5e perim 1 3,0 % ; 3e rac 1 4,3 % (avant : prop 1
6,1 %). Enrichir aire1 en 4e : inutile maintenant (1,2 % des questions, 5 contextes au niveau 1) ; non fait.

À décider : `Engine.isRecent` et `prevPenalty` lisent `n.again` (années suisses) même pour un profil français, alors que
`Engine.catalog` lit `againFR`. Les notions de 6e reprises en 4e–3e (aire1, prop, pct, fracsimp…) sont donc traitées comme
« anciennes ». Essai de correction (non gardé) : ces reprises de 6e, au niveau 1 (Mathélo 740), prennent alors la tête des
créneaux d'automatismes (4e : fracrep 4,8 %, fracsimp 4,2 %, prop 4,0 % ; 3e : prop 5,9 %, fracsimp 5,3 %, pct 4,6 %).
À trancher avec un niveau propre des reprises (itemRating) : chantier moteur, pas de ce lot.

## 4. Yohaku en France (commit 2d12ebd)

Rattaché à la notion automat (automatismes de calcul mental) : la plus simple et la plus sûre, déjà présente de la 6e à la
3e. Constructeur unique `YOHAKU` (morceau fr6 de src/fr_act.js, repris par fr5, fr4, fr3) :
- grille 2 × 2 ou 3 × 3, sommes ou produits de chaque ligne et de chaque colonne ; cases données tirées pour que la grille
  se résolve de proche en proche (une ligne ou une colonne où il ne manque qu'une case) : réponse UNIQUE, et ce chemin est le
  pas à pas (une étape par ligne ou colonne) ; la case demandée est la dernière du chemin ;
- jamais triviale : réponse ni 0, ni ± 1 pour un produit, jamais égale à un nombre affiché ; pas de case donnée ± 1 dans une
  grille de produits ;
- figure SVG (cases 54 à 78 px, résultats sur fond gris, signe + ou × dans le coin) : la case cherchée porte « ? », les
  autres cases inconnues restent vides ; lisible à 360 px (captures vérifiées) ;
- pièges : soustraction au lieu de division (produits), addition au lieu de soustraction (sommes), valeur d'une autre case.

| classe | niveau 1 | niveau 2 | niveau 3 | part de Yohaku dans automat |
|---|---|---|---|---|
| 6e | 2 × 2, sommes d'entiers | 2 × 2 produits ou 3 × 3 sommes | 3 × 3 sommes de décimaux ou produits | 7 à 9 % |
| 5e | 2 × 2 sommes de relatifs | 3 × 3 relatifs (5 cases données) | 3 × 3 relatifs (4 données) | 10 à 15 % |
| 4e | 2 × 2 produits de relatifs | 3 × 3 sommes de relatifs | 3 × 3 produits de relatifs | 8 à 12 % |
| 3e | 2 × 2 décimaux relatifs | 2 × 2 fractions (dénominateurs 2, 3, 4, 6, 12) | 2 × 2 expressions ax + b | 8 à 19 % |

Pas de produit de relatifs en 5e (4e.NC.11). Techniques ajoutées (TECH) ; rappel du cours d'automat complété (une phrase
« Grille Yohaku »).

Exemple (6e, niveau 1) : grille 2 × 2, sommes ; lignes 83 et 60, colonnes 84 et 59, case donnée 22 (en bas à droite),
« ? » en haut à droite. Pas à pas : ligne 2 : 60 − 22 = 38 ; colonne 1 : 84 − 38 = 46 ; ligne 1 : 83 − 46 = 37.

## 5. cercle6, notion complète de 6e (commit 7b48e67)

Programme 2025 (6e.EG.03 : cercle, disque, rayon, diamètre, corde ; EG.04 : ensembles de points ; EG.05 : distances à un
point). Le périmètre du disque EST au programme de 6e (6e.GM.01–03), mais il appartient à la notion « disque » : pas dans
cercle6.

Formes ajoutées (src/fr_trous.js, notion française seulement) :
- niveau 1 : nommer un segment tracé sur une figure (rayon, diamètre ou corde ; lettres tirées au hasard, points séparés
  d'au moins 34°, corde loin du centre) ; phrase vraie / fausse sur le vocabulaire (diamètre = corde qui passe par le
  centre, diamètre = 2 × rayon, plus longue corde…) ;
- niveau 2 : lire une figure (rayon OM coté → diamètre AB, ou AB coté sous la figure → OM ; la réponse n'est jamais sur la
  figure) ; « peut-on tracer une corde de L cm dans un cercle de rayon r ? » (plus courte, égale ou plus longue que le
  diamètre) ;
- niveau 3 : balles alignées dans une boîte (longueur ou largeur intérieure ; figure).
Contextes par niveau : 3 → 6, 3 → 5, 4 → 5 (formes existantes gardées). Leçon, indice et compétences avec la corde ;
techniques de 6e (TECH.cercle6, 3 techniques) ; pas à pas jusqu'au numéro de la proposition (tests/trous).

Exemple : « Dans un cercle de rayon 3,5 cm, peut-on tracer une corde de 7 cm ? 1) oui 2) non » → 1 : le diamètre mesure
7 cm, c'est la plus longue des cordes.

## 6. « apprentis » dans statfreq en France (commit 8952fd4)

À la source : formes du générateur (src/ch_mp2.js, statfreq niveaux 1–2) et défi « transport » (src/defis.js) lisent le
profil du tirage (Engine.curProf) : sous profil FR, « élèves du collège », « viennent en bus », « retards relevés par élève
sur un trimestre » ; sous profil CH, texte d'avant. Aucun tirage aléatoire en plus. Sonde : plus aucun « apprenti » dans
les tirages FR 6e–3e (60 graines × 4 niveaux).

## Profils suisses inchangés

Sonde `tests/_chhash.html` (non suivie) : 11 profils suisses (9e–4e Collège, MP 1re–4e), toutes les notions, niveaux 1–4,
4 graines, énoncé + corrigé + contexte + parties + valeur (Engine.make, rendu compris) : 25 760 tirages identiques à master
cf2df40.

## Tests

- Pages ciblées (france, separation, questions [figures], enonces, variete_niveaux, trous, frcollege, recalcul_fr, defis9,
  variete_fr, frplace, college4, visu_fr) : 14 / 14 vertes.
- Suite complète (tools/run_tests.sh, 119 pages) : tout vert sauf plusdefi (« 9e : plan du jour pas plus haut », déjà rouge
  sur master, autre agent), poids (plafonds déjà dépassés sur master, non relevés) et tools/poids.py ordre : empreinte de
  docs/ (version publiée, non reconstruite ici) différente des sources ; attendu tant que la branche n'est pas construite
  et publiée (aucun build.py ni docs/ dans ce lot), à revérifier après la publication.
