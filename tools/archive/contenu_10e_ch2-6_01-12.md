# /contenu — 01.12 c (branche `agent/contenu`, seul agent) : 10e chapitres 2 à 6 « prêts pour le test »

Suite du 10e ch. 1 (rapport `contenu_3d11-10e_01-12b.md`). Même mécanisme : une entrée VARX par niveau réservée à la 10e
(`f.co = [10]`, `f.only`, `f.d10`), posée à la fin de `src/riche_10.js` (paquet 10s, 10e seule) ; TECH et COMPS de 10e par
accesseurs (profil 10e seulement) ; niveaux = difficulté (1 = automatismes de 10e, 2 = enchaînement, 3 = niveau de
l'évaluation), au moins 3 techniques et 4 formes à chaque niveau ; formes existantes reprises par leur ctx (`old`, renommées
quand un même ctx désigne deux techniques : utemps « train-h », vitesse « car-m »…) ou, quand elles n'avaient pas d'étiquette,
reconnues à leur énoncé (`B`, `Bp`) et étiquetées pour la 10e seulement.

Modèles (données ; aucune donnée d'élève, aucun fichier de notes ouvert) : proposition d'évaluation commune 10e LS v0
(`<établissement>/Groupe Maths/Eval commune 10eme/`, sans calculatrice, « utiliser π = 3 » : Q3 fractions, Q4 réservoir,
Q5 puissances égales à 2⁶ et écritures égales à 0,0007, Q6 exposant manquant et (6 · 10⁵)(4 · 10⁻⁸), Q7 ranger √30 ; 5,6 ;
17/3 ; √31, Q11 quart de disque et secteur, Q12 prisme à base triangle rectangle, Q13 cylindre, litres, vidange) ; TS
« Fractions » 10LS d'un collègue (`Collegues/TS_fractions_10LS`, énoncés seulement : ranger fractions et décimaux, décomposition
pour simplifier, 4 opérations avec décimaux, sandwich, boulangerie, escargot, compléter) ; MER 10e ; `tools/niveau_910.md`.

## Commits
| commit | contenu |
|---|---|
| b2a2d01 | 10e ch. 2 à 6 « prêts pour le test » (`src/riche_10.js`, `src/engine.js`, `src/figures.js`, référentiel, tests, registre de niveau, ETAT) |

## Par chapitre (formes NOUVELLES en gras ; toutes réservées à la 10e)

### 2. Aires et périmètres (10GM1.01–06 ; disque, aire3, grandmanq)
- disque : périmètre (rayon, diamètre, roue, **π = 3**, **roue qui fait n tours**), aire (rayon, diamètre, depuis le périmètre,
  erreur), arc et secteur (π exact / centième, **arc, aire et contour d'un secteur avec π = 3** = Q11.2), retrouver le rayon
  (**depuis l'aire**).
- aire3 : figures accolées, soustraire (cadre, chemin, bassin), parties de disque (quart, demi-disque, stade, **quart de disque
  dans un carré avec π = 3** = Q11.1, figure `FIG.quarterSquare` ajoutée dans `src/figures.js`, **rosace**), périmètres
  (stade, **fenêtre**, **contour de la surface grisée**).
- grandmanq : côté, largeur, hauteur, base, diagonale, même aire, **rectangle depuis le périmètre (largeur, aire)**, **rayon ou
  diamètre depuis le périmètre ou l'aire (π = 3)**.
- Référentiel : notions entières + formes par compétence (10GM1.01 périmètre, .02 aire, .03 arc, .04 secteur, .06 + rayon).

### 3. Écriture fractionnaire (10NO2.01–12 ; 11 notions)
- premiers : **simplifier par décomposition** (TS ex. 3), **PGDC / PPMC depuis les décompositions**, **plus petit multiplicateur
  pour un carré parfait**. arith : **PGDC, PPMC de trois nombres**. fracrep : niveau 1 « même dénominateur » (primaire) retiré ;
  **ranger fractions et décimaux, positifs et négatifs** (TS ex. 1). fracsimp : **combien de fractions égales**, **décomposition**.
  fracconv : formes existantes réparties (périodiques au niveau 2–3). fracper : **0,(ab) et 0,a(bc) → fraction** (E10-3-2).
  fractout : **fraction du reste**, **réservoir : fraction utilisée l'après-midi** (Q4.1). pct : **proportion en %**, **% d'un %
  (boulangerie)**. fracadd : **différence négative au PPMC** (Q3.1), **décimaux et fractions mêlés** (TS 4f), **compléter**
  (TS ex. 7), **sandwich** (TS 6a). fracmul : **quotient d'un négatif** (Q3.2), **escargot** (TS 6c). fracops : **priorité à
  résultat entier** (Q3.3), **TS 5e et 5f**, **réservoir : contenance** (Q4.2), **boulangerie en fraction** (TS 6b).

### 4. 3D (10ES1.01, 10GM2.01–07 ; vol, uvol, solides, airelat, voldecomp)
- vol : **prisme à base triangle rectangle** (Q12.1), **hauteur d'eau d'un aquarium**, **cylindre avec π = 3 (volume, litres,
  hauteur)** (Q13.1–2). uvol : conversions étiquetées par sens (capacités, volumes, volume ↔ capacité), **verres**, **somme en
  litres**, **plus grande contenance**. solides : pavés de primaire (« faces d'un pavé ») retirés ; **prisme et pyramide
  comparés**. airelat : **aire totale du prisme à base triangle rectangle** (Q12.2, côtés donnés : Pythagore vient au ch. 8),
  **boîte en carton**, **murs d'une chambre**, **étiquette avec π = 3**. voldecomp : **vidange en heures** (Q13.3), **tuyau creux
  (π = 3)**.

### 5. Unités (10GM3.01–03 ; utemps, vitesse)
Formes existantes (déjà nombreuses) réparties par niveau et par technique (conversions h min s, décimal ↔ sexagésimal, durées
et horaires ; vitesse, distance, durée, estimations et records) ; vitesse moyenne sur deux trajets toujours écartée (HORS_CO 10e).

### 6. Puissances et racines (10NO3.01–08 ; carres, rac, racenc, sci, puiss, scicalc, ensco)
- puiss : **10⁻ⁿ en décimal**, **exposant manquant** (Q6.1), **(10⁻ᵃ)ᵇ · 10ᶜ**, **combien d'écritures égales à 2⁶** (Q5.1),
  **puissance d'une fraction (signe)** ; ni exposant négatif de fraction ni somme de puissances négatives (décision du 30.11).
- sci : **combien d'écritures égales à 0,0004** (Q5.2). carres : **cube d'un décimal**, **√0,0036**. rac : **√n au centième à
  la calculatrice**. racenc : **plus grand n tel que √n < k**, **ranger √a, √b, un décimal et une fraction sans calculatrice**
  (Q7 ; la réponse demandée est toujours le décimal ou la fraction) ; pas de a√b. scicalc, ensco : formes existantes réparties.
- HORS_CO 10e (`src/engine.js`) : « racenc niveau 2 » et « puiss niveau 3 » ne retirent plus les niveaux de 10e (q.co = [10]).

## Engine et référentiel
- UP10 (`src/engine.js`) : arith, premiers, fracadd, fracsimp, fracrep, fracconv, fractout, aire3, solides retirés (restent numer, prop).
- `tools/ref_co.py` → `src/ref_co.js` : 10GM1, 10NO2, 10ES1.01, 10GM2, 10GM3, 10NO3 rattachées aux notions entières, avec les
  formes par compétence (FORMES) ; 10NO2.12 aussi fracops (problèmes), 10GM1.06 aussi disque (rayon).
- `tests/ref_co.js` : chapPret 10e ch. 2, 3, 4, 5, 6 (compétences, une question de 10e par compétence au test complet, ≥ 3
  techniques et ≥ 4 formes par niveau, toute forme servie a sa technique, toute forme de TECH est servie).
- `tools/niveau.json` : 28 notions de 10e « au niveau (01.12 c) ».

## Tests
- Sondes non commitées (`tests/_c10*.html`, `tests/_cv10.html`) : profil 10e, 200 tirages par notion × niveau (techniques, formes,
  q.co = [10]) ; contrôle « réponse dans le corrigé » de `tests/corrige_valeur.js` sur 12'600 questions de 10e (35 notions, ch. 1
  à 6, avec le profil 10e : la page corrige_valeur construit sans profil et ne voit pas les formes réservées), dernière étape du
  pas à pas = réponse, pièges ≠ réponse, zone rouge (TeX hors formule, signes collés) : 0 écart ; contre-épreuve 1'037 / 1'050.
- Suite : corrige_valeur (ch, defis, fr, frl, rouge&n=4), questions#section=qcm, parcours#section=niv10 (adapté : UP10 réduit à
  prop, racenc 2 de 10e sans a√b), parcours#section=exemples30, ref_co (chapPret 10e ch. 1 à 6), poids (plafond 10e 1422 → 1447 :
  +25 Ko gzip mesurés, autres classes inchangées) : verts ; `tools/run_tests.sh --rapide` : 69 pages, aucun échec ;
  `tools/poids.py ordre` vert (après `python3 build.py`, docs/ non commité) ; `tools/test_nom.py` vert.
- Planches (formes nouvelles, 360 px) : `5min2maths-presentation/controle/aires_10e/`, `fractions_10e/`, `3d_10e/`,
  `puissances_10e/` (index.html) ; chapitre 5 (Unités) sans forme nouvelle, pas de planche.

## À décider (enseignant)
1. **π = 3** : chaque chapitre (2 et 4) mélange désormais π exact / au centième ET « Utilise π = 3 » (format de l'évaluation
   commune, sans calculatrice). Garder ce mélange, ou n'utiliser que π = 3 en 10e ?
2. **puiss niveau 3** et **racenc niveau 2** reviennent en 10e (décision du 30.11 : « plus servis ») avec un contenu NOUVEAU sans
   exposant négatif de fraction ni a√b (exposant manquant, écritures égales, (10⁻ᵃ)ᵇ, ranger sans calculatrice) : d'accord ?
3. Périodiques mixtes 0,a(bc) → fraction (E10-3-2, « LS » au plan) au niveau 3 de fracper : à garder sans section ?
4. Aire totale du prisme à base triangle rectangle : les trois côtés sont donnés (le Q12.2 de l'évaluation fait calculer
   l'hypoténuse, mais Pythagore vient au ch. 8). Ajouter la version « hypoténuse à calculer » au Jour J de fin d'année ?
5. `ensco` (ensembles de nombres, ch. 6) n'a pas de compétence du référentiel : il garde ses lignes propres au Jour J.

## Reste
- 10e ch. 7 (calcul littéral), 8 (Pythagore), 9 (équations) au standard TECH / chapPret (formes « nickel » du 28.11 à répartir
  par difficulté et par technique) ; ch. 10–14 ensuite.
