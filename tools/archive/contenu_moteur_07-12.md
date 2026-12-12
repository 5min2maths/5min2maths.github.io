# 07.12 soir — chantier moteur (agent /contenu, mode faibles)

Branche `agent/contenu` (base master bd3a4e6), non publiée. Sondes non suivies : `tests/_moteur.html` (Suisse, variantes de
la règle « prérequis maîtrisé ») et `tests/_moteur_fr.html` (France, reprises), toutes deux sur `tests/eleves.js`
(SimEleves.simulate, 36 semaines de septembre à mai, même graine = même parcours) ; profil « très faible » repris de
`tests/_faibles.js` (écart −400, « je ne sais pas » 30 %).

## 1. Suisse : « prérequis maîtrisé non remobilisé » — PAS ÉTENDUE (les faibles perdent)

Variantes mesurées (règle de oldNeed, commit d58194a pour la France) :
- **avant** : règle en France seulement (code actuel) ;
- **tous** : un prérequis maîtrisé (m ≥ 0,8, aucun échec) n'est plus remobilisé, pour tous ;
- **espacé** : il n'est pas remobilisé s'il a été posé dans les 7 derniers jours (sinon il revient) ;
- **sauf difficulté** : règle appliquée sauf si l'élève est en grande difficulté (Engine.struggling).

9e et 10e : aucune différence (aucun prérequis ancien en jeu, chiffres identiques). 11e, 1re Collège, MP1 : 25 graines,
5 profils. « inutiles » = questions sur une notion ancienne déjà maîtrisée (m ≥ 0,8, sans échec) au moment où elle est
posée, en % des questions. « en difficulté » = part des séances où Engine.struggling est vrai. mY = maîtrise moyenne finale
des notions de l'année vues.

| classe, profil | 1er essai % (avant / tous / espacé / sauf) | séances sans réussite % | en difficulté % | mY | inutiles % |
|---|---|---|---|---|---|
| 11e très faible | 25,6 / 26,4 / 26,2 / 26,0 | 44,4 / 42,7 / 43,0 / 43,7 | 97,2 / 97,4 / 97,4 / 97,2 | 0,321 / 0,321 / 0,330 / 0,322 | 0,4 / 0,4 / 0,5 / 0,6 |
| 11e faible régulier | **50,8 / 48,8 / 48,9 / 50,9** | 13,3 / 14,5 / 15,0 / 12,7 | 80,8 / 83,9 / 84,0 / 81,0 | 0,392 / 0,376 / 0,381 / 0,369 | 8,3 / 1,9 / 3,9 / 8,3 |
| 11e en difficulté (3 j/7) | 40,3 / 39,5 / 39,6 / 40,1 | 25,6 / 26,0 / 26,5 / 25,4 | 88,5 / 88,6 / 88,3 / 88,5 | 0,372 / 0,364 / 0,372 / 0,370 | 2,8 / 1,1 / 2,5 / 2,4 |
| 11e moyen régulier | 68,2 / 67,8 / 67,9 / 68,1 | 2,0 / 2,2 / 2,1 / 2,2 | 34,1 / 35,2 / 35,5 / 34,6 | 0,643 / 0,651 / 0,649 / 0,658 | 2,6 / 0,2 / 0,8 / 1,9 |
| 1re très faible | 45,8 / 45,1 / 44,2 / 45,2 | 13,1 / 13,7 / 15,4 / 13,3 | 92,4 / 93,3 / 93,0 / 93,0 | 0,313 / 0,322 / 0,316 / 0,311 | 2,3 / 0,9 / 1,5 / 1,9 |
| 1re faible régulier | 60,2 / 59,8 / 59,5 / 60,3 | 4,5 / 4,4 / 4,3 / 4,3 | 60,9 / 62,2 / 63,0 / 61,0 | 0,382 / 0,377 / 0,377 / 0,369 | 7,2 / 3,1 / 6,2 / 7,4 |
| 1re en difficulté | 52,5 / 52,2 / 51,9 / 53,8 | 9,1 / 9,1 / 9,6 / 7,9 | 77,7 / 79,0 / 78,7 / 76,5 | 0,364 / 0,365 / 0,366 / 0,362 | 6,2 / 2,7 / 4,3 / 5,8 |
| 1re moyen régulier | 70,3 / 70,5 / 70,5 / 70,5 | 2,6 / 2,7 / 2,7 / 2,4 | 24,9 / 25,0 / 24,9 / 25,1 | 0,609 / 0,617 / 0,604 / 0,604 | 4,2 / 0,6 / 2,7 / 3,7 |
| MP1 très faible | **31,2 / 29,8 / 30,5 / 31,2** | 33,9 / 35,8 / 34,8 / 34,0 | 97,5 / 97,9 / 97,8 / 97,5 | 0,284 / 0,276 / 0,279 / 0,284 | 1,0 / 0,1 / 0,4 / 1,0 |
| MP1 faible régulier | **52,3 / 50,5 / 50,9 / 52,5** | 11,3 / 12,2 / 11,8 / 10,8 | 81,8 / 85,0 / 84,5 / 82,0 | 0,472 / 0,470 / 0,475 / 0,473 | 3,1 / 0,1 / 0,6 / 3,7 |
| MP1 moyen régulier | 70,5 / 70,5 / 70,5 / 70,6 | 2,2 / 2,2 / 2,2 / 2,2 | 22,2 / 22,3 / 22,3 / 22,3 | 0,691 / 0,689 / 0,689 / 0,690 | 0,0 / 0,0 / 0,0 / 0,0 |
| forts (11e, 1re, MP1) | identiques (77,2 ; 79,2 ; 84,8) | — | — | — | 0,0 |

Lecture :
- **tous** divise bien les rappels inutiles (11e faible 8,3 → 1,9 % ; 1re moyen 4,2 → 0,6 %), mais les faibles réguliers
  perdent en 11e et en MP1 : 1er essai −2,0 et −1,8 point, séances « en difficulté » +3,1 et +3,2 points, Mathélo final
  −33 et −21 ; très faible de MP1 : −1,4 point. Bruit entre graines ≈ 1 point : l'effet est faible mais de même sens dans
  les deux classes. Pour un élève faible, le prérequis maîtrisé est une question réussie (confiance), pas un rappel inutile.
- **espacé** : même perte chez les faibles (11e −1,9 point), gain moindre.
- **sauf difficulté** : faibles intacts (par construction : 80 à 97 % de leurs séances sont « en difficulté »), mais
  presque rien de gagné (11e moyen 2,6 → 1,9 % d'inutiles ; 1re moyen 4,2 → 3,7 % ; faibles inchangés) : les rappels
  inutiles tombent surtout dans les séances en difficulté.

Décision : règle NON étendue à la Suisse (condition de l'enseignant non remplie). Code inchangé pour la Suisse.
À décider : adopter « sauf difficulté » (neutre pour les faibles, gain marginal chez les moyens) ou en rester là (proposé :
en rester là ; revoir avec les données réelles des élèves).

## 2. France : isRecent et prevPenalty lisent les reprises françaises (commit 8b0351a)

Constat : `Engine.isRecent` et `prevPenalty` lisaient `n.again` (années suisses) pour un profil français. Deux défauts :
- vraies reprises françaises ignorées (6e reprise en 4e–3e : Rappel seulement) ;
- **collisions** d'années : CH 12 = 1re du Collège lue comme Tle française (10 notions de collège « récentes » en Tle :
  puiss, sci, eq1, affine, fracops, idrem, factor, angles, simil, cercthales), 24 en 1re, 15 en 2nde.

Correction :
- `Engine.reprise(profil, notion)` : Suisse = n.again (inchangé) ; France = againFR ou FR_SHOW (comme le catalogue) ;
  utilisé par isRecent et prevPenalty ;
- réglage propre aux reprises (France) : une reprise d'une classe antérieure passe après les notions de l'année
  (prevPenalty, comme l'année précédente ; levé si elle est ratée, prérequis d'une notion de l'année qui coince, élève en
  grande difficulté ou Mathélo en baisse, chapitre « en classe ») ;
- collège (6e–3e) : une reprise antérieure à l'année précédente (6e en 4e ; 6e et 5e en 3e) n'occupe plus le créneau
  d'automatisme (niveau 1), sauf si le parcours la demande (oldNeed) ou si elle est du chapitre « en classe »
  (`Engine.repriseAncienne`). Lycée : pas de blocage, les reprises y sont les automatismes du programme (againFR ≥ 10).

Variantes essayées (3 graines, 3 profils) : sans réglage (essai du 07.12) ; itemRating relevé (demi-écart ou année
précédente) : rejeté (3e, automat 8,7 % ; faibles de 2nde–1re −11 à −31 points) ; blocage du niveau 1 partout : rejeté
au lycée (faibles de 2nde 66,0 → 49,4 % au 1er essai) ; retenu : pénalité + blocage au collège seulement.

Part des questions (simulation 36 semaines, graines 3, 7, 11) — **avant (master) → après (branche)**.
an = notions de l'année ; rep = reprises déclarées (againFR / FR_SHOW) ; rep1 = reprises au niveau 1 ;
préc. = année précédente hors reprise ; rem. = notions plus anciennes (remobilisation, créneau Rappel).

| classe | profil | 1er essai % | sans réussite % | an % | rep % (rep1) | préc. % | rem. % |
|---|---|---|---|---|---|---|---|
| 6e | tous | inchangé | inchangé | 100 | 0 | 0 | 0 |
| 5e | faible | 27,1 → 28,2 | 39,9 → 37,0 | 4,3 → 4,0 | 88,5 → 88,5 (86,0) | 7,2 → 7,5 | 0 |
| 5e | moyen | 51,6 → 52,8 | 11,0 → 11,4 | 19,4 → 23,4 | 72,7 → 69,9 (65,8) | 7,9 → 6,8 | 0 |
| 5e | fort | 82,2 → 82,5 | 0,5 | 89,8 → 89,7 | 8,7 (2,4) | 1,6 | 0 |
| 4e | faible | 29,4 → 34,0 | 39,9 → 28,8 | 6,1 → 3,6 | 67,7 → 78,4 (74,8) | 23,1 → 11,0 | 3,1 → 7,1 |
| 4e | moyen | 55,9 → 60,2 | 8,2 → 4,4 | 25,5 → 24,6 | 49,3 → 60,5 (49,8) | 20,3 → 9,6 | 4,8 → 5,3 |
| 4e | fort | 80,7 → 79,3 | 0,9 → 0,8 | 84,6 → 85,8 | 10,4 → 10,5 (2,1) | 5,0 → 3,8 | 0 |
| 3e | faible | 38,5 → 48,1 | 22,2 → 12,8 | 3,0 → 3,5 | 52,1 → 67,2 (62,7) | 32,0 → 17,1 | 13,0 → 12,1 |
| 3e | moyen | 55,8 → 64,2 | 5,3 → 1,6 | 18,0 → 24,7 | 49,7 → 58,7 (42,0) | 27,9 → 12,7 | 4,4 → 3,9 |
| 3e | fort | 78,8 → 77,8 | 0,6 → 0,8 | 83,5 → 85,8 | 10,0 → 8,7 (1,8) | 6,5 → 5,4 | 0 |
| 2nde | faible | 66,0 → 66,0 | 2,8 → 3,9 | 11,2 → 11,4 | 20,2 → 79,2 (64,3) | 0 → 0,6 | 68,6 → 8,9 |
| 2nde | moyen | 71,5 → 71,1 | 2,5 → 1,0 | 30,6 → 35,2 | 14,0 → 59,6 (41,2) | 2,8 → 3,8 | 52,6 → 1,4 |
| 2nde | fort | 80,6 → 80,9 | 1,4 → 0,6 | 82,2 → 81,2 | 7,2 → 10,4 (2,1) | 7,4 → 8,4 | 3,2 → 0 |
| 1re | faible | 67,1 → 67,2 | 4,1 → 1,6 | 13,4 → 13,3 | 9,7 → 79,8 (64,7) | 0 → 1,2 | 76,9 → 5,7 |
| 1re | moyen | 71,5 → 70,0 | 2,1 → 1,9 | 26,5 → 38,0 | 4,5 → 54,4 (38,6) | 1,4 → 6,0 | 67,6 → 1,6 |
| 1re | fort | 79,2 → 79,3 | 0,5 → 0,8 | 85,8 → 90,2 | 3,6 → 3,7 | 7,3 → 6,1 | 3,3 → 0 |
| Tle | faible | **68,1 → 38,7** | **3,5 → 23,6** | 16,0 → 3,7 | 0 | 3,3 → 69,0 | 80,7 → 27,3 |
| Tle | moyen | **71,7 → 56,7** | 2,1 → 5,4 | 31,6 → 21,5 | 0 | 19,8 → 68,4 | 48,6 → 10,1 |
| Tle | fort | 77,6 → 78,2 | 1,7 → 0,9 | 86,0 → 86,9 | 0 | 13,1 | 1,0 → 0 |

Notion-niveau la plus servie (3 profils réunis) : 4e prop 1 5,4 % (essai sans réglage) → 3,0 % (master : valnum 1 3,2 %) ;
3e prop 1 7,0 % (essai) → 3,7 % (master : carres 1 4,0 %). Plus aucune reprise de 6e en tête des automatismes.

Lecture : en 4e–3e, les notions de l'année restent au moins à leur part d'avant chez le moyen et le fort ; la part des
reprises monte chez les faibles et les moyens (elles prennent la place de l'année précédente : préc. −10 à −15 points),
1er essai des faibles meilleur (4e +4,6 ; 3e +9,6 points). Les profils « moyen » et « faible » des robots français sont
calés sous le niveau de fin d'année (Mathélo bas en début d'année), d'où la faible part de l'année chez eux, avant comme
après. En 2nde et 1re, la remobilisation fantôme (53 à 77 % des questions : notions de collège rendues « récentes » par
les années suisses) disparaît au profit des automatismes déclarés (againFR).

**Tle : régression chez les faibles et les moyens** (1er essai 68 → 39 % et 72 → 57 %) : avant, ils recevaient surtout des
notions de collège par la collision CH 12 (bug) ; la Tle n'a AUCUNE reprise déclarée (againFR 12 vide). Essai (sonde,
non gardé) : FR_SHOW[12] = factor, distrib, eq2, idrem, quartiles (+ autoea, sans effet : hors catalogue de Tle) →
faible 66,9 % au 1er essai (4,6 % de séances sans réussite), moyen 68,9 %, an du moyen 21,5 → 43,8 %, fort inchangé.
**À décider** : déclarer des automatismes repris en Tle (lesquels ?), décision de contenu.

## Suisse inchangée

- Plans : simulation suisse (9e, 10e, 11e, 1re, MP1 × 5 profils × 5 graines, 36 semaines) identique ligne à ligne
  entre master et la branche.
- Tirages : sonde `tests/_chhash.html` : 38 808 tirages CH (11 profils) identiques à master bd3a4e6.

## Tests

- Pages du moteur et ciblées (parcours, plusdefi, defis9, adaptivite, france, separation, primaire, test ; 17 pages) : vertes.
- Suite complète (tools/run_tests.sh, 119 pages) : verte sauf poids (connu : budget France dépassé, chantier /entretien),
  tools/poids.py ordre (docs/ non reconstruit dans ce lot : attendu), comps_cycle et lessondump (« aucun résultat écrit » ;
  même échec avec l'engine.js de master bd3a4e6 : non lié à ce lot ; ces pages chargent les sources par chemin absolu
  dans ~/Projets/5min2maths, à voir par /entretien). test_nom (dépôt public) vert après correction d'une mention de classe
  dans ce rapport.
