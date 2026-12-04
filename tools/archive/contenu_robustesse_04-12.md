# /contenu 04.12 — robustesse : l'élève qui se trompe beaucoup (11e, puis 1re Collège)

Demande de l'enseignant (04.12, après ses sessions de test) : « Il ne fallait pas que j'élude la phase de relecture » ;
« en faisant des parcours avec erreurs, je note des incohérences ou des manques qui pourraient être coûteux dans la
rétention » ; « parfois les “manipule” semblent déconnectées du problème ». Priorité : relecture et robustesse, pas de
contenu nouveau.

## Méthode

Sonde jetable `tests/_rob.html` (non suivie) : profils 11e et 1re Collège, toutes les notions de la classe
(`Engine.catalog`, notions courantes), niveaux 1 à 4, 10 graines (11e) et 8 graines (1re), questions finalisées comme
dans l'app (`Engine.build` + `Engine.finalize`, formes hors programme écartées). Pour chaque question : ce que l'élève
voit quand il se trompe — message du piège (`diagnose` → `q.traps`), indice du 1er essai (`q.hint`), pas à pas
(`q.guide`), étapes des défis (`parts`), leçon active (`ACTIVE[id]` : Devine, défis, Retiens) et rappel de cours.
Analyse en Python ; relecture à la main des cas signalés.
Volume : 11e **2'256 questions, 3'166 pièges** (59 notions) ; 1re **2'382 questions, 2'981 pièges**.

## Ce que l'audit a trouvé

### Grave

1. **Indices génériques de la notion, pas de la variante posée** — pour les 59 notions de 11e, l'indice du 1er essai est
   le même pour toutes les formes (un texte par notion, écrit pour toutes ses formes). Il cite souvent une forme absente
   de la question :
   - cercle de Thalès (cercthales-1-o64) : « … La tangente est perpendiculaire au rayon au point de contact » sous une
     question sans tangente ;
   - racines (racprop-2-1qc, encadrer ∛(−3 000)) : tout le résumé des propriétés (√72 = 6√2, 2√3 + 5√3, ∛1080…), rien
     sur l'encadrement ;
   - repère (repere-1-le5) : « Milieu : moyenne des coordonnées » sous un tableau de valeurs ;
   - volumes (volcone-3-1, arête d'un cube × 2) : « Pyramide et cône… Boule… » sous une question d'agrandissement ;
   - pourcentages : « Variations successives… » sous une simple réduction ; angles : « Angle au centre = 2 × angle
     inscrit » sous une question de parallèles ; dénombrement : « poignées de main » ; etc.
   **Pire : les indices propres à une forme, écrits exprès, étaient perdus** : les fonctions `Qv` de 6 fichiers
   (ch11_no2, ch11_ang, ch11_proba, ch1c_geo, fr_college, riche_11c) ne recopiaient pas `hint` (ex. racprop
   « simplifier », revue du 02.12 n° 8 : jamais affiché).
2. **Pièges qui donnent la réponse** (message affiché après le 1er essai : le 2e essai devient gratuit) : 64 messages en
   11e et 96 en 1re au repérage large, **30 modèles** au repérage strict. Exemples réels :
   - eq2-1-2 « Attention au signe : t + 7 = 0 ⟺ t = −7 » ; eq2fact-1-1 « Le facteur x + 4 s'annule aussi : x = −4 » ;
   - eq3-1-2 « x² = 9 a deux solutions : 3 et −3 » ; carres-2-1 « √100 = 10, pas 100 : √1,44 = 1,2 » ;
   - racprop-1-4 « Le cube garde le signe : (−6)³ = −216 » (question ∛(−216)) ; eq2-2-3 « le terme constant est
     (−4) · 7 = −28 » ; eqirr-2-4 « Pour x = 6, les radicandes valent … : la solution convient » ;
   - demoalg-3-1 « 4x − (−4x) = 8x ».
3. **Pas à pas qui ne guide pas** (commentaire racprop-2-1qc : « comment je pouvais savoir qu'il fallait travailler avec
   −14 ? ») : « Le cube de −14 ? », « Le cube de −15 ? », « Plus petit entier ? » — les deux entiers sont parachutés.

### Moyen

4. **Leçons actives décalées des questions de la classe** (comparaison défis ↔ formes servies en 11e) :
   - racprop : aucun défi d'encadrement (commentaire lecon-racprop « pas adapté à l'encadrement ») ;
   - repère : défis milieu / distance / symétrie, alors qu'en 11e les questions partent d'une fonction (tableau de
     valeurs, sommet, intersections) ;
   - prio : « placer des parenthèses » (niveau 9e), alors que la 11e travaille relatifs, puissances, barres de fraction ;
   - partiels : vol (pavés en cubes ; questions : prismes, cylindres, litres), angles (parallèles seulement ; questions :
     aussi angles inscrits), ucomp (km/h seulement ; questions : masse volumique, débit), volcone (rapport cône /
     cylindre ; questions : boule, agrandissements), carres (carrés ; questions : aussi cubes).
   - probeq2 : Retiens sans méthode, deux résultats seulement (commentaire lecon-probeq2 « rappel pas clair du tout »).
5. **Remédiation « 💪 Une plus facile pour repartir »** : en 11e, **480 formes sur 520** des niveaux 2–3 n'ont pas de
   forme jumelle au niveau inférieur ; la question « plus facile » est alors la plus proche par les mots (app.js), donc
   souvent une autre forme. Rien de faux, mais l'élève ne retravaille pas ce qu'il a raté.
6. **Défi de 9e servi en 11e** : prio-4-3 « placer des parenthèses » (déjà écarté sur master le 03.12), mais aussi
   « musée » et « anniversaire » (calculs de 9e) — commentaire « pas super intéressant, surtout en 11e ».
7. **Notation scientifique** (sci-1-x9r) : l'aperçu sous la réponse affiche « ≈ 0,000205 » quand on recopie le calcul de
   l'énoncé, et le correcteur répondait « La valeur est juste ».
8. **Figures qui font le travail** (cercthales-1-o64) : équerre en C sur le cercle de Thalès, et entre tangente et rayon :
   c'est la propriété à utiliser.

### Faible

9. Pas à pas d'une seule étape identique à la question (13 cas : ensco-1-3 « Combien de ces nombres sont dans ℤ mais
   pas dans ℕ ? », proba-1-7, fctlec-2-1, vitesse-1-4).
10. Énoncés : hist-65 « remplacer le trou » sans trou ; repere-1-le5 « Quel point faut-il placer » (c'est un couple du
    tableau) ; hist-32, étape 3/3 = la question de départ.
11. Aucune étape vide ni défi sans consigne (11e, 1re).

## Corrigé (branche agent/contenu)

- **Indices** : bug des `Qv` corrigé (6 fichiers) ; **`hintFit`** (src/engine.js) garde, dans l'indice de la notion, les
  phrases qui parlent de la question (table `HINT_MARKERS` : tangente, cube, milieu, parallèles, période, romain,
  poignées, durée, litres, boule, pyramide, départ, successives, exposant négatif, préimage, masse volumique, débit,
  km/h, pour cent, agrandissement, √(a + b)) ; si aucune ne reste, l'indice est gardé. Effet : **414 indices sur 2'254
  changent en 11e** (18 notions), 104 sur 2'382 en 1re (6 notions). Indices réécrits en phrases séparées : carres, numer,
  volcone (+ phrase des agrandissements). Indice propre à l'encadrement des racines cubiques.
- **Pièges** : ≈ 45 messages réécrits sans la valeur (ch1c_eq, ch11_no2, ch11_litt, ch1c_trous, ch1c_arg) : « Il manque
  une solution : un nombre négatif a le même carré », « Attention au signe : x − a = 0 donne x = a, et x + a = 0 donne
  x = −a », « la racine a deux fois moins de décimales que le nombre »… Le cas « tu as divisé par x, tu as perdu x = 0 »
  est gardé : le 0 perdu est l'erreur elle-même.
- **Pas à pas** : racprop (encadrer une racine cubique, en 2 étapes : cubes repères → plus grand entier dont le cube ne
  dépasse pas |n|, puis le signe, l'ordre s'inverse) ; ensco « combien de… » en 2 étapes (simplifier et compter les
  entiers, puis la sous-catégorie).
- **Leçons** : racprop (5e défi « encadrer ∛(−100) », Retiens et rappel de cours) ; repère (4e défi : tableau de valeurs
  → couple → point de la droite) ; probeq2 (méthode en 4 étapes, exemples détaillés, défis expliqués).
- **11e** : défis de 9e de prio écartés (HORS_CO[11].prio : parenthèses, musée, anniversaire) ; nouveau défi de 11e
  « l'erreur de Lina » (−a² et (−a)², puissance d'un relatif).
- **Notation scientifique** : un calcul recopié est refusé par « Donne le résultat, pas le calcul » (plus de « la valeur
  est juste »).
- **Figures** : plus d'équerre sur le cercle de Thalès et les tangentes dans les questions (GF.diam, GF.tangent, deux
  tangentes de cercthales 3) ; équerre gardée dans la leçon.
- **Énoncés** : hist-65, hist-32, repere-1-le5.

## Contrôle permanent

`tests/questions.html#section=retours` (11e et 1re Collège, notions de la classe, niveaux 1 à 4, 6 graines) :
1. message de piège sans la réponse (« = valeur », « donne / vaut / est valeur », ou toutes les solutions qui manquent) ;
2. indice sans phrase qui cite une forme absente (même table `HINT_MARKERS` que `hintFit`) ;
3. pas à pas et défis sans étape vide.
Résultat : **2'962 questions, 3'830 pièges, 4'352 indices, 7'414 étapes : ok**.

## Reste à faire / à décider

- **/app** (src/app.js, src/active.js, hors de ce lot) : (a) ne plus afficher « ≈ valeur décimale » sous une notation
  scientifique (`previewHtml` : `spec.final || spec.sci`), sci-1-x9r ; (b) leçon active de prio (active.js) au niveau 9e,
  servie en 11e : un défi « −3² ou (−3)² » ou une leçon propre à la 11e.
- **À décider** : remédiation « une plus facile » (480 / 520 formes sans jumelle au niveau inférieur) : même forme avec
  des nombres plus simples, ou le pas à pas guidé d'abord, ou garder.
- **Leçons actives partielles** (vol, angles, ucomp, volcone, carres) : un défi par forme manquante, à faire au prochain
  lot ; et les pas à pas d'une étape (proba, fctlec, vitesse).
- Indices : écrire des indices propres aux formes les plus servies (hintFit retire ce qui est hors sujet, il n'invente
  pas ce qui manque).
- Même audit pour 9e, 10e, 2e–4e Collège et la France (la section `retours` ne couvre que 11e et 1re).
