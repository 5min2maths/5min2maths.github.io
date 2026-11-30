# /contenu commentaires — 29.11 (branche agent/contenu)

Commentaires de l'auteur des 28–29.11 (profil 3e Collège). Rien n'est publié.

## 1. Maîtrise trop rapide (page-mon-tresor 20:40, page-mes-competences 21:00)

Causes : une notion était « maîtrisée » dès que m ≥ 0,7 ; une réussite au positionnement mettait m = 0,75 (maîtrisée
d'un coup), une notion « vue » (m = 0,55) passait au-dessus de 0,7 en une bonne réponse de niveau 3. Une compétence
montait à 6 après 3 bonnes réponses dès qu'une était de niveau 2 (rec.hi).

**Règle appliquée (proposition de Claude, en attente de validation de l'enseignant)** :
- notion MAÎTRISÉE (`Engine.mastered`) : m ≥ 0,7 ET au moins 3 réussites du premier coup, sur au moins 2 jours
  différents, dont une au niveau 2 ou plus, aucun échec dans les 3 dernières tentatives. Journal `s.att` (12 dernières
  tentatives : jour, niveau, 1 / 0,5 / 0, empreinte de forme) tenu par `Engine.record` et `placementResult` ;
  « trop facile » n'y entre pas (signal peu fiable).
- note 6 (et 5,5 ; « très bonne » en France) d'une compétence (`compSix`, competences.js) : en plus, ces réussites sur
  au moins 2 formes de question différentes (ctx, sinon énoncé sans nombres) ; sinon la note s'arrête à 5. Journal
  `rec.e` (8 dernières réponses). Les 3 questions de « Me tester » (même jour) donnent 5 au plus.
- Même règle partout : carte de progression (Mon trésor / Progrès : couleur, « n / N maîtrisées », légende), « Ma semaine »
  et bilan (notions consolidées, instantanés), espace parent (même source), badge « Notion maîtrisée » et badges de thème
  (progression arrêtée juste avant le dernier pas tant que la notion n'est pas maîtrisée), chapitre en classe
  (`nowSuggest`, `nowPickIds`). Pas touchés : le moteur d'adaptation (difficulté, ouverture des notions `unlock`,
  statut vu/en cours), les pépites et les grades de l'année (sur les pépites), le Mathélo.
- Textes : « Le 6 se mérite : des réussites du premier coup sur plusieurs jours, à des questions variées » (écran des
  compétences, intros des référentiels) ; légende « Vert : maîtrisé (3 réussites du premier coup, sur 2 jours au moins) ».
- Code de sauvegarde : journaux `att`, `mx` (champ `ma`) et `rec.e` (4e champ des compétences) conservés ; un code
  d'avant le 29.11 refait la migration.

**Migration choisie** (une fois, `state.mxv`) : une notion déjà maîtrisée selon l'ancienne règle ET avec au moins
3 réussites du premier coup (`s.ok ≥ 3`) reste maîtrisée (`s.mx`) jusqu'à son prochain échec ; une notion « maîtrisée »
sur 0 à 2 réussites (positionnement seul, une ou deux bonnes réponses : exactement le cas signalé) passe « en route » et
suit la nouvelle règle. Compétences : sans journal, le 6 reste si 6 réponses ou plus dont une de niveau ≥ 2, sinon 5
(perte d'un point au plus, jamais en dessous).

**Effet mesuré** (sonde `tests/_maitrise.html` sur `tests/_faibles.js`, graines 1, 7, 13 ; notions maîtrisées en moyenne) :

| classe | profil | 28 j ancienne → nouvelle | 56 j ancienne → nouvelle | questions médianes (anc. → nouv.) | jours médians (56 j) |
|---|---|---|---|---|---|
| 11e | fort | 23,7 → 6,0 | 33,0 → 13,3 | 1 → 4 | 2 → 9 |
| 11e | moyen | 12,3 → 4,3 | 14,3 → 7,3 | 2 → 3–4 | 5 → 23 |
| 11e | faible | 5,0 → 0,3 | 9,0 → 1,7 | 2 → 7 | 18 → 39 |
| 1re | fort | 18,7 → 6,0 | 25,0 → 14,0 | 2 → 3–4 | 3 → 13 |
| 1re | moyen | 13,0 → 4,0 | 15,7 → 6,0 | 2 → 3 | 5 → 16 |
| 1re | faible | 6,7 → 2,0 | 9,3 → 3,0 | 2 → 5–6 | 5 → 14 |

Lecture : il faut 3–4 questions (fort, moyen) au lieu de 1–2 ; le délai vient surtout du retour espacé des notions
(une notion revient après plusieurs jours), pas de la condition « 2 jours » (variante 1 jour : chiffres identiques).
Les élèves faibles n'ont presque plus de notion verte en 4 semaines (règle « pas d'échec dans les 3 dernières »).

**À décider (enseignant, sur captures)** : la règle telle quelle ? Pistes si c'est trop décourageant pour les faibles :
(a) « en route » plus visible (« 2 réussites sur 3 », `Engine.masteryGap` prêt) ; (b) 2 réussites au lieu de 3 pour
la nouvelle notion ; (c) fenêtre « pas d'échec » sur les 2 dernières. La simulation est pessimiste (attendre la classe pilote).

## 2. Questions trop proches dans une série (combi-3-tza, 20:59)

combi-3-tza = « Lors d'une fête… 15 poignées de main. Combien d'invités ? » (ctx `poignees-inverse`, niveau 3), après
combi niveau 2 « n personnes se saluent… combien de poignées de main ? » (ctx `combinaisons-mains`) : contextes
différents, donc la mémoire des ctx ne l'évitait pas. Désormais `Engine.twinQ` : jumelles = même notion et même ctx,
ou même énoncé à nombres près (mots de 4 lettres hors formules : ≥ 60 % de mots communs du plus court, ≥ 45 % du plus
long), d'un niveau à l'autre aussi ; `Engine.make` (séance ordinaire, argument `vary`) évite une jumelle d'une question
déjà répondue le même jour (`state.todayQ`, 30 dernières, tenu par `Engine.record`) : séance et « Me tester » (1er tirage).
Non concernés : « Refaire » et la question rejouée (elles cherchent exprès la forme proche), le test rapide (QCM).
Contrôle : `tests/seance.html#section=jumelles` (séances simulées 11e, 1re, 3e Collège sur 10 jours ; cas combi ; règle).

## 3. Leçon derivth (29.11 07:00 et 07:03)

Pas de valeur manquante : le piège contient `\(c\)` et `\(c = 4\)`, qui disparaissent seulement dans la copie du
commentaire (texte sans formules). Mais « (ici 5, mais c = 4) » était ambigu (milieu de quoi ?) et l'auteur l'a d'abord
marqué « pas compris » → « c n'est pas toujours le milieu de l'intervalle : pour √x sur [1 ; 9], le milieu est 5, mais
c = 4 » (act_col34b.js). Contrôle ajouté dans `tests/act_retiens.html` : tous les textes de ACTIVE et LESSONS, pas de
formule vide, de « ( ) », de « mais ) » / « ici , », d'espace avant « , . ) », ni de undefined / NaN. Balayage : **aucune
formule vide** dans les leçons ; les seules alertes de la sonde large étaient de faux positifs (« < » pris pour une
balise, « y est. », « l'est. »).

## Fichiers

src/engine.js (règle, journal, jumelles, migration), src/competences.js (compSix), src/referentiel.js (journaux réunis,
textes), src/badges.js, src/backup.js, src/app.js (4 lignes : carte de progression, chapitre en classe, q passé à
record et placementResult, texte de l'écran des compétences), src/act_col34b.js ; tests : seance (jumelles, progression),
revues_eleves, test, act_retiens, _faibles.js (suivi de la maîtrise).
