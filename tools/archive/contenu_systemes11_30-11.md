# /contenu — 9. Systèmes d'équations de 11e « prêt pour le test » — 30.11.2026 (branche `agent/contenu`)

Suite de l'ordre des tests de la classe pilote : après Thalès (test 12, 16.04), **Systèmes** (test 13, 30.04 ; plan de cheminement
n° 9, théorie §3.2 p. 49–52). Notions du chapitre CO.11C09 : `sys2`, `sysprob` (communes avec la 1re Collège, source
`src/ch1c_sys.js`). Aucune donnée d'élève lue.

## Références (niveau)

- **Pas de dossier d'exercices classe pilote sur les systèmes** (« à créer ») : à recaler quand il existera.
- **Évaluations « Systèmes » de 11e de l'enseignant** (années précédentes, `…/07 - Systemes/Evaluation/`) : technique (même
  système par la représentation graphique, la substitution et la combinaison ; substitution ; combinaison ; deux systèmes
  « méthode de ton choix » puis « quelle serait la représentation graphique ? » — aucune solution, infinité ; système à
  fractions) ; problèmes en quatre temps (inconnues, système, résolution, phrase) : somme et différence de deux relatifs,
  tirelire à pièces de 2 et 5 fr., commande inversée et monnaie rendue, argent donné de l'un à l'autre.
- Référentiel 11FA4.01 (vérifier un couple : n'était rattachée à rien), 11FA4.02–04.

## Ce qui change (`src/ch1c_sys.js`, bloc « 30.11 » avant `const ALL` ; formes communes 11e / 1re Collège)

| | sys2 | sysprob |
|---|---|---|
| N1 | + **« lequel de ces couples est solution ? »** (choix), **substitution avec x isolé** | + **somme et différence de deux relatifs**, **tirelire** |
| N2 | + **isoler puis substituer** (x − 7y = −11), **« combien de solutions ? »** (une / aucune / infinité, avec la représentation graphique) | + **commande inversée et monnaie rendue** |
| N3 | + **trouver a et m pour qu'un couple soit solution** | + **argent donné de l'un à l'autre**, **double / triple de deux nombres** |

TECH sys2 (3 : vérifier / nombre de solutions, substitution, combinaison), sysprob (3 : nombres et géométrie, quantités et
prix, situations qui changent) ; chaque niveau en mélange 3. COMPS = difficulté.

## Jour J et sujet

- `tools/ref_co.py` : **11FA4.01 rattachée** (vérifier un couple, nombre de solutions) ; FORMES 11FA4.01–03 (11FA4.04 = toute
  la notion sysprob). Test complet : 4 questions (une par compétence). `tests/ref_co.js` : contrôle « Systèmes ».
- **Sujet de préparation propre à la 11e** `RICH.sys11` (riche_11c.js, `grades: [11]`) : avant, la 11e tirait `RICH.sys1c`
  (1re Collège : 3 inconnues, fonctions affines). Exercices : « Deux méthodes » (substitution puis combinaison, vérification),
  « Combien de solutions ? » (aucune / infinité, représentation graphique), « La tirelire » et « La commande inversée » (en
  quatre temps, comme l'évaluation) ; raisonnements : « Trouve l'erreur » (signe en isolant x), vrai / faux.

## Contrôles

Sonde `tests/_sys11.html` (500 tirages par notion × niveau, profil 11e) : réponses acceptées, dernière étape du pas à pas =
réponse, techniques mélangées à chaque niveau. Restent signalés (antérieurs, pas touchés) : formes « cinéma / piscine » (N1)
sans erreur typique retenue (le piège « ordre inversé » est écarté par le correcteur des couples).
Planche : `~/Projets/5min2maths-presentation/controle/systemes_11e/index.html`.

## À décider (enseignant)

1. Résolution graphique (question 1a de l'évaluation) : la 11e n'a pas `sysgraph` (1re Collège) ; « combien de solutions ? »
   couvre la représentation graphique. Faut-il une forme « lis la solution sur le graphique » en 11e ?
2. Problèmes de 1re Collège gardés en 11e (courant, concentration, trains, chiffres) : au niveau de la classe pilote, ou trop durs ?
