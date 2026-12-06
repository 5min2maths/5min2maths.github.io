# Collection de minéraux rares — RÈGLES À VALIDER par l'enseignant

Partie 1 du plan « côté fun » validé le 03.12 (la mine qui se creuse, les surprises de la semaine et les outils du mineur
viendront plus tard). Branche agent/app, 06.12. Code : `src/mineraux.js` (règles et compteurs : code commun ; dessin et
vitrine : paquet « x », chargé après le premier écran). Test permanent : `tests/mineraux.html`.

## Principe
- 19 minéraux réels. Chacun se gagne par un **travail dur et régulier**, calculé sur l'état existant ; aucun ne recoupe un
  badge. Plus la pierre est rare (★ à ★★★★★), plus c'est exigeant.
- Vitrine dans **Mon butin** (repliée, sous « Mon niveau ») : pierres trouvées en couleur avec leur date, les autres en
  **silhouette grise** avec leur règle en clair (« Garde ton filon 7 jours ») et où en est l'élève (« 3 / 7 »). Toucher une
  pierre donne la règle complète.
- Quand une pierre est trouvée : un **message bref** en bas de l'écran à la fin de la séance (4 s, role=status), **un seul
  par séance** (toutes les pierres de la séance dans le même message), jamais une fenêtre qui bloque.

## Les règles (version 2, 06.12 : décision de l'enseignant)
Décision : « pas de recoupement avec les badges », « durs à obtenir dès le début », « les badges récompensent le facile, les
minéraux le travail dur et régulier ». Toutes les règles « faciles » (3 jours, 3 pépites, 3 trésors, filon 3 ou 7, jours
d'entraînement au total, histoires lues, un sujet de préparation) sont retirées. Même le minéral le plus courant demande
plusieurs semaines de travail régulier ou un résultat exigeant ; le diamant est un travail d'une année entière.

| ★ | Minéral | Règle | Pourquoi c'est dur | Recoupement avec un badge (src/badges.js) |
|---|---|---|---|---|
| ★ | Quartz | Polir 30 pépites dans « À polir » | 30 erreurs retentées et réussies plus tard : des semaines de reprise de ses erreurs | aucun badge sur les pépites polies |
| ★ | Pyrite | Finir le problème de la semaine 5 semaines différentes | un problème par semaine : au moins 5 semaines | aucun badge sur La mine |
| ★ | Fluorite | Garder son filon 14 jours | deux semaines sans interruption (un joker par semaine) | badge « Filon de 3 jours » : seuil près de 5 fois plus haut |
| ★ | Calcite | Maîtriser 15 notions | chaque notion doit être réussie plusieurs jours différents (Engine.mastered) | badge « Notion maîtrisée » = 1 notion (autre mesure) |
| ★★ | Améthyste | Garder son filon 30 jours | un mois sans interruption | badge filon 3 : 10 fois plus |
| ★★ | Malachite | Finir le problème de la semaine 10 semaines | 10 semaines au minimum | — |
| ★★ | Agate | 10 questions de difficulté 3 d'affilée, chacune du premier coup | série : un raté ou un 2e essai en difficulté 3 remet à zéro (meilleure série gardée) | badge « Niveau supérieur » = 5 réussites au total, pas une série |
| ★★ | Topaze | Faire remonter 3 compétences différentes de 3 ou moins à 5 ou plus (FR : de très fragile à bien maîtrisée) | 3 remontées complètes, chacune sur plusieurs semaines | badge « Remonter la pente » = 1 fois |
| ★★ | Citrine | Au moins 80 % au test complet de Jour J, pour 2 évaluations différentes | résultat exigeant, deux fois, à deux évaluations | aucun badge Jour J |
| ★★ | Turquoise | Trouver 40 trésors cachés (réponse juste) | quelques trésors par jour au plus : des semaines de curiosité régulière | aucun badge sur les trésors |
| ★★★ | Azurite | S'entraîner au moins 3 jours dans une même semaine, 10 semaines | régularité sur 10 semaines (pas forcément de suite) | badges « Semaine pleine » (5 jours, 1 fois) et « Un mois fidèle » (4 semaines pleines) : autre mesure, 2,5 fois plus de semaines |
| ★★★ | Tourmaline | Polir 100 pépites | plusieurs mois de reprise de ses erreurs | — |
| ★★★ | Lapis-lazuli | Faire remonter 8 compétences différentes | 8 remontées complètes | badge « Remonter la pente » = 1 fois |
| ★★★ | Opale | Au moins 80 % au test complet de Jour J, pour 4 évaluations différentes | 4 évaluations bien préparées : une bonne partie de l'année | — |
| ★★★ | Grenat | Maîtriser 40 notions | la majeure partie d'une année de programme | — |
| ★★★★ | Émeraude | Garder son filon 60 jours | deux mois sans interruption | — |
| ★★★★ | Saphir | Finir le problème de la semaine 20 semaines | environ la moitié de l'année scolaire | — |
| ★★★★ | Rubis | S'entraîner au moins 3 jours par semaine, 20 semaines | régularité sur la moitié de l'année | — |
| ★★★★★ | Diamant | S'entraîner au moins 3 jours par semaine, 30 semaines | une année entière de travail régulier (≈ 38 semaines d'école) | — |

**Contrôle des recoupements** (tous les badges de src/badges.js) : premier, 50 séances (jours au total) → aucune règle sur les
jours au total ; filon de 3 jours → filons de 14, 30 et 60 jours ; semaine pleine, un mois fidèle → semaines à 3 jours
(10, 20, 30) ; première compétence, expert, badges de thème → aucun ; notion maîtrisée (1) → 15 et 40 notions ; remonter
la pente (1) → 3 et 8 compétences ; niveau supérieur (5 au total) → série de 10 d'affilée ; deuxième essai, ça y est,
lecteur, testeur, rentrée → aucun. Test permanent (tests/mineraux.html, « A bis ») : un élève qui a TOUS ces badges, et un
peu plus (50 jours, filon 7, 4 semaines pleines, 5 notions, une compétence remontée, 10 pépites polies, 3 problèmes,
10 trésors, un test complet réussi), n'a AUCUN minéral.

**Vitrine vide, ne pas décourager** (formulation proposée) : « Les minéraux récompensent le travail régulier : le premier
demande quelques semaines. Sous chaque pierre, sa règle et où tu en es ; rien de ce que tu fais ne se perd. » Chaque pierre
montre sa règle courte et la progression (« 6 / 10 »), jamais de date limite ni de comparaison.

Points à trancher : les seuils du ★ (filon 14, 15 notions, 30 pépites, 5 problèmes), la turquoise (curiosité plutôt que
travail ; à retirer ?), le diamant à 30 semaines.

## Garde-fous (permanents, mémoire « 5min2maths-fun »)
- **Rien ne se perd** : records et cumuls seulement (jamais un filon en cours qui retomberait) ; une pierre trouvée reste,
  même au changement de classe ou après une sauvegarde par code.
- Aucun classement entre élèves, aucune notification, rien qui pousse au-delà de la séance (règles en jours, jamais en
  temps ou en nombre de questions dans la journée).
- Interdits : boutique, monnaie à dépenser, coffres, tirage au hasard. Les pierres ne s'achètent pas et ne servent à rien
  d'autre qu'à être regardées.
- Visuellement distinctes des pépites dorées (gains) et des gemmes taillées bleues (difficulté) : cristaux **bruts** sur
  leur gangue grise, une forme et une palette par minéral, dessinés en SVG (aucune image importée).
- Données : `state.mineraux = { got: { id: date }, n: { pol, cur, wk, wkL, d3s, d3b, ftK: [évaluations], pe: [compétences], w3: [semaines] } }`, champ facultatif ; aucune clé de
  stockage m2m-* touchée ; anciennes sauvegardes chargées sans erreur ; sauvegarde par code : champ facultatif `mi`.
- Départ des compteurs nouveaux : pépites polies = celles des 7 derniers jours (seule trace d'avant) ; problèmes de la
  semaine = historique (weeklyHist) ; trésors cachés = 0 (pas de trace des réponses justes d'avant) ; semaines à 3 jours = les 60 derniers jours (bc.weeks),
  puis la liste grandit ; série de difficulté 3 = 0 ; compétences remontées = celles déjà repérées par le badge (bc.low).
