# /app 05.12 — pommier, racine-prison, revue des élèves du 05.12, prio en 11e, cercletan, installation Android

Branche `agent/app` (worktree `../5min2maths-wt/app`), À FUSIONNER. Rien de publié.

## 1. Deux visualisations demandées par l'enseignant (tools/visualisations.md n° 34 et 35)

Code dans le paquet « v » (`src/visu.js`, bloc du 05.12 à la fin) ; seuls les titres (`VISU.TITRES`) et la table
`VISU.lesson` (paquet « 11 », chargé par toutes les classes) sont ailleurs. Aucune règle CSS ajoutée (couleurs nature
en style direct dans le SVG) : le premier écran ne grossit pas.

- **#v-pommier** (`…/#v-pommier`) — leçons **arith** et **premiers**. Attention : `decomp` est la décomposition de
  FONCTIONS (2e Collège) ; la décomposition en facteurs premiers est la notion `premiers`.
  Le nombre au pied du tronc (360 ; aussi 252 et 1000) ; boutons ÷ 2, ÷ 3, ÷ 5, ÷ 7 (pas de clavier) ; un premier qui
  ne divise pas → « 360 n'est pas divisible par 7 : cette branche ne pousse pas » ; la branche se dédouble : le facteur
  devient une pomme rouge (elle ne pousse plus), le quotient continue le tronc ; l'arbre grandit d'un étage à chaque
  division ; quand le haut est premier, c'est la dernière pomme → « 🧺 Cueillir les pommes » : panier rangé et
  360 = 2 · 2 · 2 · 3 · 3 · 5 = 2³ · 3² · 5 ; « 🔁 Recommencer autrement » : un autre chemin → « Autre chemin, mêmes
  pommes ! … la décomposition en facteurs premiers est unique » (même chemin → « commence par une autre division »).
  Jamais 84 ni 90 (défis de premiers). Pas de ▶ ni de curseur : c'est l'élève qui fait pousser l'arbre.
- **#v-prison** (`…/#v-prison`) — leçons **rac** et **racprop**. √72 = √(2 · 2 · 2 · 3 · 3) : prisonniers derrière
  des barreaux sous le radical ; on touche deux prisonniers identiques → l'un sort devant la racine, l'autre se
  sacrifie (fantôme qui s'efface) ; étapes écrites (= 2√(2 · 3 · 3) ; = 2 · 3 · √2 ; = 6√2) et bilan « √72 = 6√2 ».
  Deux différents → « Il faut deux prisonniers identiques : un 2 et un 3, ça ne marche pas. » Bascule
  « √ carrée : 2 identiques / ∛ cubique : 3 identiques » (∛54 = 3∛2, ∛250 = 5∛2, ∛24 = 2∛3) ; carrées : 72, 180, 200.
  **Dans une leçon, 72 est remplacé par 48** : le défi 2 de racprop demande √72 = a√2 (règle « jamais la réponse d'un
  défi »). Le lien #v-prison garde 72. Zones tactiles : cases entières entre deux barreaux (≈ 38 × 110 px à 360 px).
- Ordre Devine → Visualise vérifié (tests/visu.html, comme les autres leçons).
- Pas fait : le branchement « les pommes cueillies entrent en prison » (n° 35, fin) : un bouton « Mettre les pommes en
  prison » après la cueillette serait simple (√360 = 6√10), à décider.
- Captures 360 px : `~/Projets/5min2maths-presentation/controle/visu_pommier_prison/` (1a–1g pommier, 2a–2f prison).

## 2. Revue des élèves Claude du 05.12 (écrans et moteur)

- **n° 3, Problème de la semaine de 9e en juin de 11e** (`src/engine.js`, weeklyProblem) : la cause n'était pas le
  classement mais le filtre « notion travaillée » (vue en séance) : les notions de 11e de Noah étaient « vu » au
  positionnement, sans séance, donc exclues ; il ne restait que des reprises. Désormais une notion **de l'année** validée
  au positionnement compte comme travaillée (aucune leçon à faire avant) : elle passe avant les reprises. Les reprises ne
  restent qu'en dernier recours (aucune notion de l'année avec un problème : début d'année). Test : revues_eleves § 2 bis
  (CH-11, CH-10, FR-9 × 3 Mathélo). Règle du 26.11 (jamais une notion non travaillée) inchangée et toujours testée.
- **n° 5, tâche unique du jour J−3 « Test complet · 7 questions »** (`src/qcm.js`, `src/app.js`) : lancé comme tâche
  du jour, le test complet annonce « Aujourd'hui : 5 questions (le test en compte N) » et s'arrête après 5 : « Étape
  du jour faite ✓ », étape cochée, « Continuer le test maintenant » facultatif ; ouvert depuis Jour J, il reste entier
  (FT_MAX 24, décision du 30.11). Carte du jour : « Aujourd'hui, 5 questions au plus… ». Test : revues_eleves.
- **n° 7, colonBreak** (`src/generators.js` ; pas de générateur touché, /contenu n'a rien à faire) : entre deux
  formules, après un simple terme (« le nombre −1 : 6x − 1 », « On simplifie par 3 : 3/12 = 1/4 »), le « : » reste en
  fin de ligne PUIS retour à la ligne (« … −1 :⏎6x − 1. ») ; après une égalité (« x = 3 : 9 = 9 »), retour seul comme
  décidé le 16.11. 587 corrigés changent sur 47'981 textes tirés (12 graines × 4 niveaux × toutes les notions), tous de
  cette forme. Essai écarté : garder « : » sur la ligne (« 3 : 3/12 » se lit comme une division, règle du 16.11).
- **n° 4, « Grande difficulté » trop tôt — PROPOSITION, moteur NON changé.** Cause : `struggling` compte seulement les
  réussites du premier coup (`last1`) ; Chloé, 5 réussies sur 6 mais 2 du premier coup = 33 % < 35 % dès 5 réponses.
  Simulation (20'000 élèves par profil, fenêtre de 16, part signalée « en grande difficulté » après 10 / 30 réponses) :

  | règle | moyen (1er coup 55 %, 2e essai 70 %) | type Chloé (40 %, 75 %) | faible (30 %, 40 %) | très faible (15 %, 25 %) |
  |---|---|---|---|---|
  | actuelle (≥ 5 réponses, 1er coup < 35 %) | 28 % / 81 % | 61 % / 99 % | 81 % / 100 % | 98 % / 100 % |
  | A : ≥ 8 réponses au lieu de 5 | 16 % / 78 % | 49 % / 99 % | 73 % / 100 % | 97 % / 100 % |
  | **B : réussite au 2e essai = 0,5** (dans les deux seuils) | **3 % / 17 %** | **6 % / 49 %** | 46 % / 99 % | 88 % / 100 % |
  | C : actuelle ET réussite finale < 60 % | 4 % / 78 % | 7 % / 99 % | 60 % / 100 % | 94 % / 100 % |
  | A + C | 1 % / 78 % | 3 % / 99 % | 50 % / 100 % | 91 % / 100 % |

  Constat : la règle de fenêtre (16 réponses, < 55 % du premier coup) signale aussi 78–81 % des élèves MOYENS en
  30 réponses (un élève à 55 % passe souvent sous 55 %). **Proposition : B** (une réussite au 2e essai compte une
  demi-réussite, dans les deux seuils) : moyen 17 % au lieu de 81 %, type Chloé 49 % au lieu de 99 %, élèves vraiment
  faibles toujours repérés (99–100 % en 30 réponses, 88 % des très faibles dès 10). À décider par l'enseignant ;
  changement de quelques lignes (`Engine.adapt` reçoit aussi la réussite au 2e essai ; `last1` → 1 / 0,5 / 0 ; `recentRate` et l’justement de difficulté à vérifier, car ils lisent aussi `last1`).

## 3. Leçon active prio servie en 11e (`src/active.js`)

À partir de la 11e (et Collège, MP, France 1re–Tle : `grade ≥ 11`), après les deux défis de parenthèses, trois
questions tapées : « Calcule −3² » (−9), « Et (−3)² ? » (9), « Calcule 10 − 2 · 3² » (−8), avec coup de pouce après une
erreur ; Retiens de 11e : parenthèses → puissances → × ÷ → + −, exemples −3² = −9 mais (−3)² = 9, piège. En 9e–10e,
la leçon est exactement celle d'avant (testé dans actives / actives_11).

## 4. Vote 👎 sur la leçon cercletan (2 votes), relue à 360 px (`src/active.js`)

Corrigé ce qui était sûr dans la figure de « Manipule » (12 positions de T capturées, `tests/_shots/app/cercletan/`) :
figure agrandie (14 → 19 px par unité ; le cercle ne faisait que 140 px de large à 360 px, beaucoup de vide autour) ;
« T(3 ; 4) » écrit hors du cercle, dans le prolongement du rayon (il se collait aux cotes rouges de la tangente) ;
T(±5 ; 0) écrit au-dessus, côté intérieur (le bord de la figure le coupait) ; cotes du rayon dans SON triangle, cotes
de la tangente dans le sien (elles se chevauchaient pour T(4 ; 3)). Textes et défis inchangés (pas de doute sur le sens).
Les deux votes datent probablement d'avant la refonte du 14.11 (« Je ne comprends pas la pente », 13.11) : à revoir
s'il en revient.

## 5. Installation sur Android hors Chrome (constat de l'enseignant, Opera)

`src/app.js` (`androidAutre`, `installCard`) : sur Android, si le navigateur s'annonce Opera, Firefox, DuckDuckGo ou
Brave, la carte d'installation ajoute : « Pour une vraie icône d'app, ouvre ce site dans Chrome, puis menu ⋮ →
« Installer l'application ». Ta progression ne suit pas d'un navigateur à l'autre : sauvegarde-la d'abord (Réglages →
Sauvegarder ou transférer). » Rien pour iOS, Chrome, Edge, Samsung Internet. **Brave** : son UA est d'ordinaire
identique à Chrome (il ne s'annonce pas), donc il n'est reconnu que s'il s'annonce ; Brave Android crée en principe
une vraie app installée (Chromium), non vérifié sur un téléphone. Test : interface (Opera, Firefox → phrase ;
Chrome, Samsung, iPhone → rien).

## Tests

Verts : visu (pommier : 3 nombres × 2 chemins, cueillette, unicité, chevauchements ; prison : 6 nombres, √ et ∛,
erreurs, leçon sans √72 ; 4 leçons + 2 liens à 360 px, ordre Devine → Visualise), actives, actives_11, act_retiens,
act_11d, act_access, revues_eleves (§ 2 bis, colonBreak n° 7, J−3), interface (9 bis Android), probleme_semaine,
seance, ergo, pas_a_pas, enonces, lot_26_11 ; suite rapide (33 pages) ; `tools/poids.py ordre` : 39 ok (toutes les
classes, segments, empreinte) ; `tools/test_nom.py` ok.
Poids : 10e 1311, fr10 2022, fr12 1993 Ko (+1 à +2 : code commun, leçon prio de 11e, test complet, carte
d'installation, registre des visualisations ; les animations sont dans le paquet « v ») → plafonds 1313 / 2024 / 1995
(tests/poids.html, mesure + 2 comme d'habitude). Les autres classes sont sous leur plafond.

## 6. Décisions de l'enseignant du 05.12 (faites le même jour)

**Grande difficulté = proposition B.** `Engine.adapt(state, ok1, sc)` tient aussi `state.last2` (1 / 0,5 / 0 : réussite au
1er coup, réussite après, échec ; problèmes : 0,5 si au moins la moitié) ; `struggling` lit `Engine.last2(state)`, qui
reprend `last1` quand `last2` ne lui correspond pas (ancien élève, état fabriqué par un test). La difficulté servie
(tadj, recentRate, underFloor, belowClass) ne change pas. Simulation refaite avec les mêmes graines (part signalée après
10 / 30 réponses) :

| profil | avant | après (B) |
|---|---|---|
| fort (1er coup 85 %) | 1 % / 1 % | 0 % / 0 % |
| assez bon (70 %, 2e essai 70 %) | 8 % / 27 % | 1 % / 2 % |
| moyen (55 %, 70 %) | 28 % / 81 % | 3 % / 17 % |
| type Chloé (40 %, 75 %) | 61 % / 99 % | 6 % / 49 % |
| faible (30 %, 40 %) | 81 % / 100 % | 46 % / 99 % |
| très faible (15 %, 25 %) | 98 % / 100 % | 88 % / 100 % |

Dans l'app (tests/eleves.html, élève simulé de 9e en difficulté) : séances sans aucune réussite 17 sur 48 avant, 11 sur 38
après. La page eleves échoue déjà sur master (« 9e difficulte : réussite au 1er essai hors de la zone utile : 30 % »),
inchangé par ce lot. parcours#section=niv10 (formes de valnum) échoue parfois au hasard, aussi sans ce lot.

**Pommier → prison en 11e seulement.** Visualise de racprop (et de rac quand l'élève est en 11e ou au-delà) propose
« Pommier » puis « Prison » ; après la cueillette, « 🔒 Les pommes entrent en prison » ouvre la prison avec le nombre
cueilli (360 : 6 prisonniers, cases de 35 unités → √360 = 6√10 ; 252 → 6√7 ; 1000 → 10√10). Le bouton n'existe que si
la prison est proposée à côté : 9e (premiers), 10e (rac, arith) et le lien #v-pommier n'en ont pas. Captures 360 px :
`controle/visu_pommier_prison/3a–3c`. Tests : visu (11e racprop et rac : bouton, prison de 360, 6√10 ; 10e rac, 9e
premiers, 10e arith, lien seul : pas de bouton).
