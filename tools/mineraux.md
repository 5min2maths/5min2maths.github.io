# Collection de minéraux rares — RÈGLES À VALIDER par l'enseignant

Partie 1 du plan « côté fun » validé le 03.12 (la mine qui se creuse, les surprises de la semaine et les outils du mineur
viendront plus tard). Branche agent/app, 06.12. Code : `src/mineraux.js` (règles et compteurs : code commun ; dessin et
vitrine : paquet « x », chargé après le premier écran). Test permanent : `tests/mineraux.html`.

## Principe
- 19 minéraux réels. Chacun se gagne par un **vrai accomplissement**, calculé sur l'état existant. Plus la pierre est
  rare (★ à ★★★★★), plus l'accomplissement est exigeant.
- Vitrine dans **Mon butin** (repliée, sous « Mon niveau ») : pierres trouvées en couleur avec leur date, les autres en
  **silhouette grise** avec leur règle en clair (« Garde ton filon 7 jours ») et où en est l'élève (« 3 / 7 »). Toucher une
  pierre donne la règle complète.
- Quand une pierre est trouvée : un **message bref** en bas de l'écran à la fin de la séance (4 s, role=status), **un seul
  par séance** (toutes les pierres de la séance dans le même message), jamais une fenêtre qui bloque.

## Les règles (à valider)
| ★ | Minéral | Règle affichée | Mesure (état existant) |
|---|---|---|---|
| ★ | Quartz | S'entraîner 3 jours (pas forcément de suite) | jours d'entraînement (badges : bc.days) ≥ 3 |
| ★ | Pyrite | Garder ton filon 3 jours | record du filon (streak.best) ≥ 3 |
| ★ | Fluorite | Polir 3 pépites dans « À polir » | pépites polies (compteur nouveau) ≥ 3 |
| ★ | Calcite | Trouver 3 trésors cachés (réponse juste) | trésors cachés justes (compteur nouveau) ≥ 3 |
| ★★ | Améthyste | Garder ton filon 7 jours | record du filon ≥ 7 |
| ★★ | Malachite | Finir un problème de la semaine (La mine) | semaines où le problème est fini ≥ 1 |
| ★★ | Topaze | Lire 5 histoires des Chercheurs d'or | histoires lues (histSeen) ≥ 5 |
| ★★ | Agate | Réussir 10 questions de difficulté 3 du premier coup | bc.d3 ≥ 10 |
| ★★ | Citrine | Faire un sujet de préparation jusqu'au bout (Jour J) | sujet de préparation terminé (mock.done) |
| ★★★ | Azurite | Finir 4 problèmes de la semaine (La mine) | semaines ≥ 4 |
| ★★★ | Tourmaline | Polir 25 pépites dans « À polir » | pépites polies ≥ 25 |
| ★★★ | Lapis-lazuli | CH : faire remonter une compétence de 3 ou moins à 5 ou plus ; FR : faire remonter une compétence très fragile jusqu'à bien maîtrisée | bc.pente (même règle que le badge « Remonter la pente ») |
| ★★★ | Opale | Réussir au moins 80 % d'un test complet de Jour J | test complet terminé, ≥ 80 % justes |
| ★★★ | Turquoise | Trouver 15 trésors cachés (réponse juste) | trésors cachés justes ≥ 15 |
| ★★★ | Grenat | S'entraîner 30 jours (pas forcément de suite) | jours d'entraînement ≥ 30 |
| ★★★★ | Émeraude | Garder ton filon 21 jours (le joker de filon compte) | record du filon ≥ 21 |
| ★★★★ | Saphir | Maîtriser 10 notions (réussies plusieurs jours différents) | notions maîtrisées (Engine.mastered) ≥ 10 |
| ★★★★ | Rubis | S'entraîner 60 jours (pas forcément de suite) | jours d'entraînement ≥ 60 |
| ★★★★★ | Diamant | S'entraîner 100 jours (pas forcément de suite) | jours d'entraînement ≥ 100 |

Points à trancher : les seuils (filon 21 ? 100 jours pour le diamant ?), et si certaines pierres font trop doublon avec
les badges (quartz / « Premier pas », pyrite / « Filon de 3 jours », lapis-lazuli / « Remonter la pente »).

## Garde-fous (permanents, mémoire « 5min2maths-fun »)
- **Rien ne se perd** : records et cumuls seulement (jamais un filon en cours qui retomberait) ; une pierre trouvée reste,
  même au changement de classe ou après une sauvegarde par code.
- Aucun classement entre élèves, aucune notification, rien qui pousse au-delà de la séance (règles en jours, jamais en
  temps ou en nombre de questions dans la journée).
- Interdits : boutique, monnaie à dépenser, coffres, tirage au hasard. Les pierres ne s'achètent pas et ne servent à rien
  d'autre qu'à être regardées.
- Visuellement distinctes des pépites dorées (gains) et des gemmes taillées bleues (difficulté) : cristaux **bruts** sur
  leur gangue grise, une forme et une palette par minéral, dessinés en SVG (aucune image importée).
- Données : `state.mineraux = { got: { id: date }, n: { pol, cur, wk, wkL, mk, ft } }`, champ facultatif ; aucune clé de
  stockage m2m-* touchée ; anciennes sauvegardes chargées sans erreur ; sauvegarde par code : champ facultatif `mi`.
- Départ des compteurs nouveaux : pépites polies = celles des 7 derniers jours (seule trace d'avant) ; problèmes de la
  semaine = historique (weeklyHist) ; trésors cachés = 0 (pas de trace des réponses justes d'avant).
