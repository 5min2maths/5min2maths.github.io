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

## Les règles (version 3, 06.12 : « on pourrait le faire exprès »)
Décisions de l'enseignant : aucun recoupement avec les badges ; durs dès le premier (les badges pour le facile, les minéraux
pour le travail dur et régulier) ; **rien qui récompense l'erreur volontaire ou un niveau baissé exprès**. Retirés en v3 :
pépites polies (quartz 30, tourmaline 100 : on peut se tromper exprès pour avoir plus à polir) et compétences remontées
(topaze 3, lapis-lazuli 8 : on peut laisser retomber une compétence pour la remonter). À la place : rétention (notion
réussie du premier coup 4 semaines après sa maîtrise), difficulté 3 du premier coup dans des notions différentes,
compétences TENUES 4 semaines. Les trésors cachés comptent désormais des trésors différents.

| ★ | Minéral | Règle | Pourquoi c'est dur | Pourquoi on ne peut pas tricher | Badge proche |
|---|---|---|---|---|---|
| ★ | Quartz | Retenir 5 notions : chacune réussie du premier coup 4 semaines ou plus après l'avoir maîtrisée | il faut attendre 4 semaines et réussir encore | seules les réussites du premier coup comptent ; la date de maîtrise ne recule jamais | — |
| ★ | Pyrite | Finir le problème de la semaine 5 semaines différentes | un par semaine : 5 semaines au moins | une fois par semaine au plus ; se tromper n'ajoute rien | — |
| ★ | Fluorite | Garder son filon 14 jours | deux semaines sans interruption | seuls des jours d'entraînement comptent ; un raté n'ajoute rien | filon de 3 jours : près de 5 fois plus |
| ★ | Calcite | Maîtriser 15 notions | chaque notion réussie plusieurs jours différents | la maîtrise demande des réussites ; les ratés la retardent | notion maîtrisée (1, autre mesure) |
| ★★ | Améthyste | Garder son filon 30 jours | un mois sans interruption | idem filon | — |
| ★★ | Malachite | Problème de la semaine, 10 semaines | 10 semaines au moins | idem | — |
| ★★ | Agate | 10 questions de difficulté 3 d'affilée, chacune du premier coup | série exigeante | un raté ou un 2e essai en difficulté 3 remet à zéro | niveau supérieur (5 au total, pas une série) |
| ★★ | Topaze | Réussir du premier coup une difficulté 3 dans 15 notions différentes | 15 notions travaillées jusqu'au niveau 3 | seules les réussites du premier coup comptent, une fois par notion ; rater ne fait jamais monter | niveau supérieur (5 au total, n'importe quelle notion) |
| ★★ | Citrine | ≥ 80 % au test complet de Jour J, 2 évaluations différentes | résultat exigeant, deux fois | un test raté n'ajoute rien ; une évaluation compte une fois | — |
| ★★ | Turquoise | Trouver 40 trésors cachés DIFFÉRENTS | quelques-uns par jour au plus : des semaines | un trésor rouvert ne compte qu'une fois ; seule la réponse juste compte | — |
| ★★★ | Azurite | Au moins 3 jours d'entraînement dans une même semaine, 10 semaines | régularité sur 10 semaines | seuls des jours d'entraînement comptent | semaine pleine / un mois fidèle : autre mesure, 2,5 fois plus de semaines |
| ★★★ | Tourmaline | Garder 8 compétences à 5 ou plus (FR : bien maîtrisées) pendant 4 semaines de suite | 8 compétences solides et qui le restent | une compétence qui retombe sous 5 repart de zéro : baisser exprès fait PERDRE du temps | première compétence (1, sans durée) |
| ★★★ | Lapis-lazuli | Retenir 20 notions (réussie du premier coup 4 semaines après la maîtrise) | rétention durable sur une grande partie du programme | idem quartz | — |
| ★★★ | Opale | ≥ 80 % au test complet, 4 évaluations différentes | une bonne partie de l'année | idem citrine | — |
| ★★★ | Grenat | Maîtriser 40 notions | la majeure partie du programme de l'année | idem calcite | — |
| ★★★★ | Émeraude | Garder son filon 60 jours | deux mois sans interruption | idem filon | — |
| ★★★★ | Saphir | Problème de la semaine, 20 semaines | environ la moitié de l'année | idem | — |
| ★★★★ | Rubis | Semaines à 3 jours, 20 semaines | régularité sur la moitié de l'année | idem | — |
| ★★★★★ | Diamant | Semaines à 3 jours, 30 semaines | une année entière de travail régulier | idem | — |

**Audit « fait exprès »** (règle par règle) : aucune mesure n'augmente après un raté ; les ratés remettent à zéro (série
de difficulté 3, compétence tenue) ou ne changent rien (filons, semaines, problèmes, tests, maîtrise, rétention). Les
réussites répétées sur la même chose ne comptent qu'une fois (notion, trésor, évaluation, semaine). Test permanent « G »
(tests/mineraux.html) : sur 35 jours simulés, un élève qui rate exprès avant chaque réussite, laisse retomber ses
compétences et rouvre les mêmes trésors ne gagne RIEN de plus qu'un élève honnête qui fait le même travail positif (il
perd même l'agate et la tourmaline).

**Contrôle des recoupements** (tous les badges de src/badges.js) : premier, 50 séances (jours au total) → aucune règle sur les
jours au total ; filon de 3 jours → filons de 14, 30 et 60 jours ; semaine pleine, un mois fidèle → semaines à 3 jours
(10, 20, 30) ; première compétence (une fois à 5) → 8 compétences tenues 4 semaines ; expert, badges de thème → aucun ;
notion maîtrisée (1) → 15 et 40 notions ; remonter la pente → plus aucune règle de remontée (v3) ; niveau supérieur
(5 au total) → série de 10 d'affilée, 15 notions différentes ; deuxième essai, ça y est, lecteur, testeur, rentrée → aucun. Test permanent (tests/mineraux.html, « A bis ») : un élève qui a TOUS ces badges, et un
peu plus (50 jours, filon 7, 4 semaines pleines, 5 notions, une compétence remontée, 3 problèmes, 10 trésors, un test
complet réussi), n'a AUCUN minéral.

**Vitrine vide, ne pas décourager** (formulation proposée) : « Les minéraux récompensent le travail régulier : le premier
demande quelques semaines. Sous chaque pierre, sa règle et où tu en es ; rien de ce que tu fais ne se perd. » Chaque pierre
montre sa règle courte et la progression (« 6 / 10 »), jamais de date limite ni de comparaison.

Points à trancher : les seuils du ★ (rétention 5, filon 14, 15 notions, 5 problèmes), la turquoise (curiosité plutôt que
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
- Données : `state.mineraux = { got: { id: date }, n: { wk, wkL, d3s, d3b, d3n: [notions], ret: [notions], mxD: { notion: date de maîtrise }, c5: { compétence: depuis }, c5ok: [compétences], curK: [trésors], ftK: [évaluations], w3: [semaines] } }`, champ facultatif ; aucune clé de
  stockage m2m-* touchée ; anciennes sauvegardes chargées sans erreur ; sauvegarde par code : champ facultatif `mi`.
- Départ des compteurs nouveaux : problèmes de la semaine = historique (weeklyHist) ; semaines à 3 jours = les 60 derniers
  jours (bc.weeks), puis la liste grandit ; trésors, difficulté 3, rétention, compétences tenues : à partir de maintenant
  (date de maîtrise d'une notion déjà maîtrisée = le jour où l'app la voit, donc rétention possible 4 semaines plus tard).
