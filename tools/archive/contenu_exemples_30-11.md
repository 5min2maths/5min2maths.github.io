# Exemples résolus pour l'élève en difficulté, 3 paliers (30.11, `/contenu faibles`)

Décision de l'enseignant du 28.11 (file d'attente n° 6). Branche `agent/contenu`, **non fusionnée, non publiée**.
Planche à contrôler : `~/Projets/5min2maths-presentation/controle/exemples_resolus/index.html` (captures 360 × 640).

## Ce qui est fait

**Moteur** (`src/engine.js`, après `replayNext`) :
- `Engine.exampleStep(state, id, q, o)` → 0, 1 ou 2. Palier par notion (`state.notions[id].ex`). Automatique pour l'élève
  faible (`weak4` = `struggling` ou `belowClass`, comme demandé) sur une notion **nouvelle** (jamais travaillée) ou
  **ratée** (`fails ≥ 1`, ou palier en cours 1 ou 2). Jamais : automatismes, problèmes (niveau 4 / en parties), Me tester,
  évaluation, problème de la semaine, « Refaire », question rejouée après une correction (`replayNext`), ni juste après
  la leçon de la notion (la leçon, ou la correction, tient lieu de palier 1). **Au plus 2 exemples automatiques par séance**
  (`Engine.EX_MAX = 2`, voir « À décider »).
- `Engine.exampleResult` : réussi du premier coup → palier suivant (1 → 2 → 3) ; raté après un exemple → palier 1 ;
  notion « seul » ratée par un élève faible → palier 2 ; réussie juste après la leçon → palier 2 (sinon 1).
- `Engine.exampleTwin` : question jumelle (même notion, même niveau, graine aléatoire : ne touche pas à la mémoire des
  questions récentes ; même contexte ou même forme si possible ; jamais le même énoncé ni la même réponse).
- `Engine.exampleCut` : palier 2 = étapes **avant la première étape qui contient la réponse** (beaucoup de corrigés
  disent « …, donc x = −4. » avant une dernière phrase de commentaire : cacher seulement la dernière étape aurait
  laissé la réponse visible — vu sur la première capture, corrigé). Réponse non repérable (expression, couple, fraction
  en `\frac`) → l'exemple est montré résolu (palier 1).

**App** (`src/app.js`, `src/style.css`) :
- Écran d'exemple avant la question (`screenExample`) dans la séance (même en-tête, « Terminer ici ») : palier 1
  « 📖 Un exemple résolu » + « Lis-le étape par étape : ensuite, c'est ton tour. » + étapes (`splitSol`, comme la
  correction pas à pas) + « J'ai compris → à moi » ; palier 2 « 📖 Un exemple à finir » + « Le début est fait : à toi de
  trouver la réponse. » + champ, clavier de l'app, « Je ne sais pas » / « Vérifier » (une tentative), puis la fin de
  l'exemple et « J'ai compris → à moi ». La question suit avec « À toi, avec d'autres nombres. ».
- « 📖 Voir un exemple » dans chaque question de séance pour tous (sauf Me tester, évaluation, problème de la semaine) :
  l'exemple résolu s'ouvre dans la question ; le bouton disparaît une fois la question finie.
- Signaux (`aide`) : `v` bouton touché, `1` / `2` exemple automatique vu avant la question.
- Liseré doré (`--gold-ink`) pour distinguer l'exemple de la correction (bleu).

**Tests** : `tests/parcours.html#section=exemples30` (31 contrôles : paliers, exclusions, plafond par séance, jumeau
sur 327 questions de 9e et 11e, réponse jamais visible au palier 2 sur 89 corrigés coupés, écrans palier 1 et 2,
Me tester, bouton pour un élève à l'aise). Sections dont les règles d'avant supposaient une question directe pour
l'élève faible : exemples coupés en tête de section (`Engine.EX_MAX = 0`) : `parcours` faibles27, `seance` carnet et
revue29, `chapitre_classe` p4_26_11, `revues_eleves` decisions26.

**Simulation** : `tests/_faibles.js` suit la règle (variantes `sansexemple`, `exmax1`, `exstrug`, `#bx=`). Durée :
+40 s (palier 1), +45 s (palier 2) ; effet supposé : p → p + (1 − p) × 0,3 (palier 1), × 0,21 (palier 2), même
hypothèse que « rejouer » le 27.11. Le bouton pour tous n'est pas simulé.

## Mesures (tests/_faibles.html, 20 graines, 28 jours dès le 9.11, sans chapitre « en classe »)

Avant (`#v=sansexemple`) → après (règle de la branche) :

| Classe | Profil | 1er essai | s/séance | sans réussite | décourageantes | Δ Mathélo | exemples/séance (résolus · à finir) | s d'exemple/séance | 1er essai après exemple |
|---|---|---|---|---|---|---|---|---|---|
| 9e | fort | 77% → 77% | 177 → 185 | 1% → 1% | 2% → 3% | 346 → 347 | 0.15 · 0.01 | 6 | 69% |
| 9e | moyen | 60% → 61% | 178 → 204 | 6% → 4% | 10% → 10% | 130 → 139 | 0.60 · 0.02 | 25 | 67% |
| 9e | faible | 33% → 38% | 193 → 222 | 31% → 26% | 41% → 37% | -126 → -89 | 0.79 · 0.05 | 34 | 50% |
| 9e | tresfaible | 16% → 23% | 205 → 233 | 58% → 46% | 69% → 56% | -258 → -200 | 0.81 · 0.06 | 35 | 36% |
| 9e | irregulier | 52% → 54% | 176 → 204 | 10% → 11% | 18% → 17% | 59 → 66 | 0.68 · 0.02 | 28 | 64% |
| 10e | fort | 77% → 80% | 180 → 184 | 2% → 1% | 3% → 2% | 310 → 331 | 0.12 · 0.01 | 5 | 86% |
| 10e | moyen | 66% → 67% | 174 → 201 | 2% → 4% | 5% → 7% | 78 → 90 | 0.60 · 0.05 | 26 | 78% |
| 10e | faible | 40% → 46% | 185 → 220 | 22% → 17% | 31% → 26% | -189 → -135 | 0.93 · 0.05 | 40 | 54% |
| 10e | tresfaible | 20% → 29% | 201 → 231 | 51% → 36% | 62% → 48% | -310 → -248 | 0.89 · 0.04 | 38 | 38% |
| 10e | irregulier | 60% → 62% | 173 → 198 | 7% → 5% | 14% → 8% | 16 → 29 | 0.59 · 0.03 | 25 | 69% |
| 11e | fort | 79% → 79% | 181 → 188 | 1% → 1% | 3% → 3% | 318 → 315 | 0.15 · 0.02 | 7 | 78% |
| 11e | moyen | 70% → 69% | 176 → 198 | 2% → 3% | 5% → 5% | 79 → 65 | 0.49 · 0.07 | 23 | 76% |
| 11e | faible | 54% → 55% | 178 → 212 | 11% → 10% | 16% → 15% | -196 → -182 | 0.73 · 0.10 | 34 | 65% |
| 11e | tresfaible | 32% → 39% | 194 → 225 | 33% → 23% | 43% → 33% | -353 → -311 | 0.79 · 0.10 | 36 | 48% |
| 11e | irregulier | 66% → 64% | 172 → 199 | 3% → 3% | 5% → 6% | 10 → 2 | 0.56 · 0.07 | 26 | 70% |
| 1re | fort | 78% → 79% | 179 → 184 | 2% → 3% | 3% → 3% | 318 → 317 | 0.10 · 0.01 | 5 | 83% |
| 1re | moyen | 69% → 70% | 173 → 195 | 3% → 5% | 6% → 6% | 87 → 65 | 0.52 · 0.03 | 22 | 74% |
| 1re | faible | 60% → 62% | 170 → 201 | 8% → 6% | 11% → 10% | -170 → -162 | 0.75 · 0.08 | 34 | 69% |
| 1re | tresfaible | 43% → 47% | 185 → 219 | 19% → 16% | 30% → 24% | -354 → -323 | 0.77 · 0.13 | 37 | 54% |
| 1re | irregulier | 65% → 66% | 173 → 197 | 4% → 8% | 8% → 12% | 5 → 5 | 0.58 · 0.02 | 24 | 79% |

Écart de moins de 3 points = bruit des graines.

**Lecture.**
- Durée : ≈ +35 s par question concernée (dans le budget de 30–60 s) ; séance des faibles +29 à +35 s (3 min 15 →
  3 min 45 environ), 0,8 à 1 exemple par séance.
- Faibles et très faibles : 1er essai +2 à +9 points, séances sans aucune réussite −2 à −15 points, décourageantes
  −1 à −14 points. **Tout ce gain vient de l'effet supposé** : avec `#bx=0` (exemple sans effet), réussite et séances
  sans réussite reviennent presque aux valeurs d'avant (1er essai des très faibles : 9e 16 → 18 %, 10e 20 → 20 %, 11e
  32 → 34 %, 1re 43 → 47 % ; sans réussite 9e très faible 58 → 56 %, 10e 51 → 50 %), seule la durée reste. La simulation ne dit donc pas si les exemples aident ; elle dit ce qu'ils coûtent.
- **Coût chez les élèves moyens et irréguliers** : 0,5 à 0,7 exemple par séance (+22 à +28 s), sans gain mesurable,
  parce que `belowClass` (Mathélo sous le départ de la classe, ou moins de 70 % sur les 5 dernières réponses) est
  souvent vrai pour un élève moyen. Forts : 0,1 à 0,15 (+5 à +7 s).
- Palier 2 rare (0,02 à 0,13 par séance) : il faut réussir le palier 1 puis retrouver la notion ; et le palier 2 n'est
  possible que pour 29 à 37 % des questions (réponse numérique repérable dans un corrigé d'au moins 2 étapes ; 42 à 61 %
  des corrigés se coupent en étapes, le reste est montré d'un bloc).

**Variantes** (20 graines ; 1er essai · s/séance · sans réussite · décourageantes · exemples/séance) :
- `exstrug` (automatique seulement en grande difficulté) : moyens 11e 70 % · 182 s · 0,17 exemple (au lieu de 198 s ·
  0,56), 1re 177 s · 0,11 (au lieu de 195 s · 0,55) ; faibles et très faibles : gains presque tous gardés (11e très
  faible 37 % · 226 s · 29 % · 39 % ; 1re très faible 47 % · 215 s · 17 % · 23 % ; 10e très faible 26 % · 232 s) ; 11e
  faible : 0,60 au lieu de 0,83 exemple, 57 % · 199 s.
- `exmax1` (1 exemple automatique par séance) : séances des faibles 9 à 16 s plus courtes, gains réduits d'un tiers
  environ (9e très faible 20 % au lieu de 23 %, 11e très faible 36 % au lieu de 39 %).

## À décider par l'enseignant

1. **Qui reçoit les exemples automatiques** : `weak4` (struggling ou sous sa classe, comme validé le 28.11 : appliqué)
   ou `struggling` seul (`Engine.EX_STRUG = true`, une ligne) ? Recommandation : **struggling seul** — les élèves moyens
   paient +22 à +28 s par séance pour rien de mesurable, les faibles gardent l'essentiel ; ils ont le bouton.
2. **Plafond par séance** : 2 (appliqué) ou 1 ?
3. **Le bouton « Voir un exemple » pour tous** : une réussite du premier coup après avoir ouvert l'exemple compte-t-elle
   comme une autre (aujourd'hui : oui, Mathélo et pépites normaux ; seul le signal `v` le note) ?
4. Palier 2 plus souvent possible : utiliser le pas à pas guidé (`q.guide`, sous-questions déjà écrites) quand il existe
   (donner toutes les sous-étapes sauf la dernière), ou couper davantage de corrigés. Non fait (au-delà du périmètre).
5. Captures à valider (planche), puis fusion.

## Tests (30.11, après fusion de master 3e54e9d dans la branche)

`parcours#section=exemples30,faibles27`, `seance`, `revues_eleves`, `chapitre_classe`, `adaptivite`, `fumee`, `ecrans`,
`grades_annee` (boucle de fin de séance adaptée : l'élève qui ne sait pas reçoit un exemple, « J'ai compris → à moi ») :
verts, sauf `seance#section=evacom` (« carte sous Mon test (test prévu) ») qui **échoue aussi sur master** (pas lié).
`poids` : non mesurable dans le worktree (docs/ pas reconstruit) ; ajout ≈ 3,6 Ko gzip (app.js 1,9, engine.js 1,6,
style.css 0,1, commentaires compris) : vérifier les plafonds de `tests/poids.html` à la fusion. La page `parcours`
entière plante parfois le navigateur (aussi la nuit du 30.11, avant ce lot) : sections lancées par groupes.

## Reste / limites

- La simulation ne mesure pas l'effet réel d'un exemple résolu (hypothèse) : à regarder dans les signaux de la classe pilote
  après l'ouverture (réussite au 1er essai des questions avec `aide` 1 ou 2, par rapport aux autres).
- Sondes non commitées : `tests/_cap_exemples.html` (captures), `tests/_ex_couv.html` (couverture des jumeaux et du
  palier 2). Sondes antérieures du worktree mises de côté : `git stash list` (« contenu 30.11 : sondes non commitées… »).
