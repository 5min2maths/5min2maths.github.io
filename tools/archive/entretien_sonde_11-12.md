# /entretien — sonde de difficulté v2, plusdefi 9e, poids 9e–10e (11.12.2026 nuit)

Branche `agent/entretien`, partie de `agent/integration` (difficulté 11e / 9e / 10e, formes 9e / 10e ; NON fusionnée dans
master, en attente de la validation de l'enseignant). Rien de fusionné dans master, rien de publié, docs/ jamais commité.
Ni contenu des questions, ni moteur, ni itemRating, ni gemmes touchés.

## 1. Sonde de difficulté v2 (`tools/difficulte.py`)

### Faux signaux corrigés
- (a) Consigne = l'énoncé seul : les propositions d'un QCM (tout ce qui suit « 1) » quand « 2) » suit) ne comptent plus.
- (b) Formules de réponse retirées (« Réponds x ; y », « séparées par », « Tape le numéro… », « Arrondis… », parenthèses
  de format). La v1 retirait aussi tout ce qui était entre parenthèses, formules comprises (« A = (x + 2)^2 » devenait
  « A = ^2 »), et toute phrase commençant par « Donne », consigne comprise.
- (c) « De tête » nuancé : entier ≤ 100 ou rond (2'000, 3'600), décimal à ≤ 2 chiffres significatifs (0,5 ; 2,5 ; 0,25),
  fraction à termes ≤ 12 → de tête ; décimal à 3–4 chiffres → moins sympathique ; ≥ 5 chiffres ou grand entier non rond →
  papier. Les nombres sont lus dans l'énoncé ET dans les résultats intermédiaires du guide.
- (d) Formules lues : opérations comptées (+ − × ÷ : /, fraction, racine, puissance, produit implicite) dans l'énoncé et
  dans le corrigé (le travail écrit = opérations du corrigé).

### Estimation (trois axes de la grille, 1–3 chacun)
calcul (opérations du corrigé, étapes du guide, nombres, contexte), consigne (mots hors formules), de tête (nombres,
opérations). Niveau = médiane des trois ; calcul nu (≤ 12 mots) = le plus haut de calcul et de tête (la consigne ne dit
rien) ; problème inverse (« Pour quelle valeur », « était », « de départ », « tel que », « est solution ») = un cran de plus.
Seuils dans l'en-tête du fichier.

### Étalonnage
146 questions réelles lues (graine 1 ; 11e : les 30 notions × N1–N3 ; 9e et 10e : une notion sur trois × N1–N3) et jugées à
la main selon la grille (`--echantillon 1` → `suivi/difficulte/<classe>_echantillon.md`, axes et corrigé de chaque tirage).

| | accord exact sonde / lecture | écart ≤ 1 niveau |
|---|---|---|
| sonde v1 | 45 % | — |
| sonde v2 | **67 %** | 99 % |

Limites : la sonde tasse vers le milieu (N1 lus 1 → estimés 1 dans 64 % des cas ; N3 lus 3 → 3 dans 62 %) ; elle ne voit ni
le transfert, ni « trouve l'erreur », ni la figure à lire. L'accord du niveau DÉCLARÉ avec la lecture est lui-même de 64 %.
Lecture seule, niveau déclaré conforme à la grille :

| | N1 | N2 | N3 |
|---|---|---|---|
| 9e (1 notion sur 3) | 13/17 | 10/17 | **3/16** |
| 10e (1 notion sur 3) | 10/12 | 4/12 | 7/12 |
| 11e (toutes) | 17/20 | 16/20 | 13/20 |

Le N3 de 9e est réellement léger (à la lecture comme à la sonde) : deux étapes de tête, rarement « papier-crayon » —
« Combien de multiples de 9 entre 27 et 72 », « 1/2 des 3/4 de 16 parts », « 180° − 117° ». Ce n'est plus un faux signal.

### Critère « notion conforme » (lu par `tools/must.py`)
Sur 20 tirages par niveau : (1) les niveaux montent (moyenne estimée N1 ≤ N2 ≤ N3 à 0,1 près, N3 − N1 ≥ 0,5) ; (2) la
majorité des tirages (tous niveaux) dans la bonne bande (estimé = déclaré), ≥ 50 % — une notion parfaitement étiquetée y
serait vers 65 % ; (3) pas d'inversion grossière (≤ 25 % des N1 estimés 3, ≤ 25 % des N3 estimés 1).
must.py affiche aussi « niveaux qui montent », le signal le plus sûr de la sonde.

### Chiffres (branche agent/entretien = agent/integration + ces commits)
| classe | avant (v1) | après (v2) : conformes | niveaux qui montent | accord N1 / N2 / N3 |
|---|---|---|---|---|
| 9e | 5/49 | 3/49 | 10/49 | 41 / 57 / 13 % |
| 10e | 15/34 | 5/34 | 17/34 | 48 / 58 / 22 % |
| 11e | 5/30 | 8/30 | 15/30 | 40 / 59 / 39 % |
| 2nde FR | 2/16 | 1/16 | 2/16 | 47 / 53 / 14 % |

Lecture : les chiffres restent bas, mais pour de bonnes raisons cette fois. En 11e, la lecture trouve les niveaux
largement justes (N1 85 %, N3 65 %) ; la sonde, plus stricte sur les contextes (la grille met « un petit contexte » au N2),
en compte 8/30, 15/30 qui montent. En 9e et en 2nde, le N3 est réellement trop léger. Le 10e v1 (15/34) venait d'un
critère trop lâche (aucun signal = conforme). Le juge final reste l'enseignant (planches).

## 2. plusdefi 9e (`tests/plusdefi.html`, partie B)
Cause : l'élève simulé « moyen régulier » de 9e finit avec son ajustement propre au plancher (tadj −290 à −300, au-delà
de ADAPT.floor = −150) avec une réussite récente de 0,69–0,81 : ni underFloor ni struggling, l'option est active, mais sa
cible est sous les items les plus faciles de l'année → plan identique avec ou sans l'option (graines 1 à 8 : 5 identiques).
Correction du TEST seulement : la partie B prend le premier élève simulé hors plancher et pas en difficulté (moyen régulier,
graines 3, 4, 2, 5, 6, puis irrégulier, graines 3 à 6 ; sous le plafond de niveaux si possible) et garde l'exigence
(+40 Mathélo des items). Résultat : désormais contrôlée dans les 5 classes (avant : 11e et 2e passaient par la branche
« en difficulté », non contrôlée) — 9e 1'053 → 1'150 (irrégulier g3), 11e 1'351 → 1'455, 1re 1'346 → 1'490,
2e 1'652 → 1'751 (irrégulier g4), MP1 1'466 → 1'558. Partie D bis (élève en difficulté : plan identique) inchangée.
**À signaler (non touché, moteur)** : en 9e, l'élève moyen régulier simulé descend au plancher en 5 semaines avec 70–80 %
de réussite récente ; à regarder avec /contenu (calibrage itemRating de 9e) après l'ouverture ou sur décision.

## 3. Poids 9e et 10e (aucun plafond relevé)
Premier écran (Ko gzip) : 9e 1'129 (plafond 1'133, marge 4) ; 10e 1'342 (plafond 1'348, marge 6).
Ce qui pèse (segments du premier écran, gzip séparé) : code commun s00 (curriculum, générateurs) 186 ; s79 = jesais@16 +
**defis.js (132 Ko gzip à lui seul, commun à toutes les classes)** + riche.js 146 ; start.js (app.js) 92 ; riche_9@1 81
(9e) / riche_10@1 114 (10e) ; s220 (sujet, qcm, engine, parents) 67 ; act_manip + act_manip2 41 ; lessons2 39 ; perco 32 ;
CSS de index.html 31.

**Appliqué (sûr et testé)** : CSS publié minifié (commentaires, blancs ; hors chaînes ; docs/ seulement) : **−12 Ko gzip
pour CHAQUE classe** ; 9e marge 4 → **16 Ko**, 10e 6 → **18 Ko**. Équivalence : tests/poids.html compare les règles lues
par Chromium (cssText) du CSS source et du CSS publié : 1'068 règles identiques (une mutation est bien détectée).

**Proposé, non appliqué** (gains estimés, premier écran 9e / 10e) :
1. defis.js par classe (paquets @paquet, comme fr_* : IIFE successives qui partagent leurs noms) : environ 70 % du texte (estimation grossière, longueur des fonctions)
   des défis sert des notions au-delà de la 10e → **−60 à −90 Ko** en 9e et 10e. Le plus gros levier ; demande de découper
   un fichier de 3'800 lignes et le contrôle d'empreinte de tools/poids.py ordre ; une session /entretien dédiée.
2. lessons2.js (39 Ko) et act_manip2.js (34 Ko), communs : parties propres à 11e+ à isoler (comme lessons2@3–@4 pour la
   France) ; gain à mesurer, probablement 10–25 Ko.
3. perco.js (32 Ko, commun) : à examiner (usage par classe inconnu).

## 4. Suite complète
124 pages, aucun échec (après nice python3 build.py).
