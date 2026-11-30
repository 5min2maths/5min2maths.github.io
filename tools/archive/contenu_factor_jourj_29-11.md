# /contenu — factorisation 11e et Jour J — 29.11.2026 (branche `agent/contenu`)

Mission approuvée par l'enseignant le 29.11 (après son essai du 28.11 : « je n'ai vu que de la mise en évidence ») et
règle du 28.11 : le Jour J couvre TOUT le plan d'études du chapitre ; les niveaux règlent la difficulté, pas la technique.
Références : plan de séquence classe pilote « Calcul littéral » (<classe>/Sequences/Calcul_litteral, tests 7 et 8), PER 33-LI1 à
33-LI10 (src/ref_co.js), `tools/niveau_11.md` (E-5-6). Aucune donnée d'élève lue.

## 1. Factorisation 11e (`factor`, src/ch11_litt.js)

Avant : niveau 1 = mise en évidence seule, niveau 2 = identités seules, niveau 3 = trinôme et « au maximum ».
Après : chaque niveau mélange les techniques, la difficulté seule monte.

| Niveau | Formes (ctx) |
|---|---|
| 1 (cas directs) | nombre, lettre (mise en évidence) ; diffcarres (x² − a², a ≤ 6) ; carre (petits carrés) ; trinome-pos (x² + 5x + 6) ; erreur-id (« x² − 9 = (x − 3)² ») ; maximal1 (2x² − 8) |
| 2 (coefficients, choisir) | parenthese (facteur binôme) ; lettre2 (6x³ − 9x²) ; diffcarres2 (9x² − 4) ; diffcarres-inv (36 − x²) ; carre2 (9x² − 30x + 25) ; trinome (signes) ; methode (« laquelle se factorise avec… ? ») ; erreur-mise (le « 1 » oublié) |
| 3 (plusieurs étapes) | maximal ; cube ; maximal-carre (2x² + 24x + 72) ; binome-identite ((x + 4)² − 49) ; trinome-max (3x² − 33x + 90) ; trinome-complete ; erreur (signes du trinôme) |

Toutes avec pas à pas, pièges, ctx ; réponse et pas à pas acceptés par le correcteur, pièges refusés (sonde : 0 défaut sur
600 tirages par notion). COMPS par difficulté ; `TECH.factor` (6 techniques) pour le Jour J. France : nouvelles formes
rangées par repère annuel (fr_couv.js) ; Collège / France : listes d'objectifs par forme complétées (ref_formes.js).

Autres notions de 11e « une technique par niveau » :
- corrigées : **distrib** (double distributivité dès le niveau 1, `double1`, écartée en 10e et avant la 4e FR) ;
  **eq2fact** (trinôme simple dès le niveau 1, `trinome-simple`).
- signalées, non modifiées : idrem (calcul mental, compléter : N3), proba (sans remise, « au moins un » : N3), denombr
  (combinaisons : N3), eq2disc (Viète, paramètre : N3), thalesrec (contraposée N2, prouver-calculer N3), pctvar (TVA : N3).
  Le test complet les couvre (une ligne par niveau).

## 2. Grille « Je sais… » en rotation (src/qcm.js, AT_MAX = 8)

`jjRows(id)` : techniques (TECH) ou compétences par niveau ; `atAll(ids)` : toutes les lignes possibles du test ;
`atPick` : 8 lignes par test rapide (au moins le nombre de notions) — d'abord jamais testées, une notion après l'autre,
puis ratées, puis cochées ~ / ✗, puis les plus anciennes. Grille finale : toutes les lignes déjà testées (1er test et
Après par ligne), « N compétences pas encore testées : refais un test rapide », bouton « Test rapide suivant ».
Calcul littéral entier (30 lignes) : 4 tests rapides. Texte de la veille (J−1) adapté s'il reste des lignes.

## 3. Jour J

- **Test complet** (`screenFull`, `ftNext`, `ftGrid`) : une question tapée par ligne (niveau 2, puis 3, puis 1), un essai,
  « Faire une pause » (renderQuestion, option `pause`), reprise à la question suivante (`state.fullTest`), grille ✓ ✗ et
  « À revoir » + révision. Bouton dans « En plus, quand tu veux » ; étape du programme à J−3 (🧪).
  CL1 : 18 questions (≈ 12 min) ; CL2 : 12 (≈ 8 min) ; chapitre entier : 30 (≈ 20 min, 40 s par question).
- **Sous-groupes** « Calcul littéral 1 » (écrire, conventions, substituer, réduire, parenthèses, développer) et
  « Calcul littéral 2 » (identités, factoriser, prouver), chacun avec « Tout cocher » ; ordre du cours (`JJ_SUB`).
- **demoalg ouverte à la 11e** (33-LI10, rattachée dans ref_formes.js et tools/ref_co.py) : chapitre 11C05 après factor ;
  formes de 11e (`co: [11]`) : différence de carrés de n + k et n, somme d'impairs consécutifs, n(n + 2k) + k² carré ;
  réservées au Collège : diviseur toujours présent, critères par 7 et 9, absurde. Rappel et indice de 11e (sans absurde).
  `TECH.demoalg` (src/ch1c_arg.js) : 3 lignes en 11e, 5 en 1re.

## 4. Contrôle automatique

`tests/ref_co.js` (page de thème `ref_co`) : items nouveaux en 11e ↔ notion d'un chapitre de 11e ; chaque compétence ou
technique de chaque chapitre de 11e donne une question au test complet ; Calcul littéral : LI1–LI10 présents,
sous-groupes = chapitre, ordre du cours ; factor : au moins 3 techniques à chaque niveau ; écran : « Tout cocher » CL2.

## Poids

Le contenu propre à la 11e est dans ch11_litt.js (paquet 11) : formes, TECH, JJ_SUB, `CO_X` (hors / textes). Code
commun : rotation et test complet (qcm.js, app.js), `TECH = {}` (competences.js), fusion de `CO_X` (engine.js, 1 ligne).

## Captures (`tests/_shots/contenu/factor/`, 360 px)

factor_niv{1,2,3}_{a,b,c,d}.png (tirages par niveau), 1_jourj_calcul_litteral.png (sous-groupes), 2_grille_avant.png,
3_grille_apres_test.png, 4_jourj_panneau.png, 5_test_complet_reprise.png, 6_test_complet_question.png,
7_test_complet_bilan.png. Page de capture non commitée : `tests/_cap_factor.html#v=…`.
