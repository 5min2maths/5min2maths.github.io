# /contenu 06.12 soir — le contenu en parcours d'élèves (avant la publication)

Demande de l'enseignant (via le coordinateur) : séances réelles simulées avec beaucoup d'erreurs, profils faible / moyen / fort,
CH 9e, 10e, 11e, 1re et 2e Collège, FR 5e, 3e, 2nde, 1re ; À polir, Jour J, « À toi » des histoires et trésors récents.

## Outil (hors suite, non suivi)
`tests/_parcours_contenu.html` + `.js` : Engine.newState / planSession / make / record / finishDay sur 5 jours, 2 graines,
3 niveaux d'élève (réussite au 1er essai 30 / 55 / 85 %). Pour chaque question servie : réponse juste acceptée (forme du
corrigé, virgule), 3 fautes typiques refusées (+1, opposé, ×10), retour présent (piège `diagnose`, indice ou pas à pas),
chaque étape du pas à pas accepte sa réponse, niveau (placeOf ≤ classe), texte sans NaN / undefined / point décimal /
formule ouverte. Puis À polir : `carnetJumelle` sur chaque erreur (même forme, autres nombres). Jour J : `ftState` +
`jjBuild` sur 1 à 3 chapitres de l'année. « À toi » : 20 dernières histoires et 40 derniers trésors, 30 tirages chacun,
réponse avec virgule et avec unité. Échantillon d'énoncés (1 sur 7) relu à la main pour la vraisemblance.
Lancement : `chromium --headless … tests/_parcours_contenu.html#jours=5&graines=1,7` (≈ 4 min) ; `#echant=7` pour l'échantillon.

Volume : 1 302 questions de séance, 269 À polir, 206 Jour J, 2 467 étapes de pas à pas, 600 « À toi » d'histoires, 1 200 de trésors.

## Corrigé (un commit chacun)
1. `#q-eq1-1-ybf` (11e, Équations, forme « deuxcotes ») : coefficient 1 après regroupement → l'étape « Divise : x = ? »
   redemandait x, et le corrigé disait « x = 4, donc x = 4 ». Étape et redite retirées quand le coefficient vaut 1.
2. `#q-proba6-4-lml` (FR 5e, sac de billes) : « On en tire un au hasard » → « une » (selon l'objet) ; `\(0,4\)` → `\(0{,}4\)`.
3. Chercheurs d'or, « Réponse : » après deux essais (screenHistory) : `String(E.value)` affichait « 78.5 » (point décimal,
   et séparateur de milliers après la virgule pour 4 décimales et plus) → `histFmt`, comme les étapes « Pour aller plus loin ».
   Concerne 163 tirages sur 600 (hist-173, 175, 177, 182, 186, 187…).

## À décider (moteur ou interface, pas sur la branche)
- **Unités dans la réponse** : « 8 km », « 46,88 CHF », « 6,25 min » sont refusés partout (statut invalid, « La réponse est
  un nombre : pas de lettre. », non compté faux). Pour les histoires (spec final) le message est pire : « 78,5 cm » →
  « Donne le résultat final, pas le calcul ». Proposition : dans checkAnswer, retirer une unité connue en fin de réponse
  (km, m, cm, mm, km/h, m/s, CHF, €, min, h, s, kg, g, L, cm², m², cm³, m³, °) avant l'analyse — ou au moins un message
  « Écris seulement le nombre, sans l'unité ». Touche le moteur (src/expr.js).
- **À polir, questions à parties** (`#q-lectgraph-4-2li` forme supeg, et toute question « multi ») : `carnetJumelle`
  compare l'énoncé + `spec` ; pour une question à parties l'énoncé est générique et `spec` vaut `{kind:"multi"}`, donc toute
  jumelle de la même forme est jugée identique et la pépite repart sur une autre forme (supeg → infeg). Proposition : ajouter
  `parts.map(p => p.spec)` à la signature (src/app.js, carnetJumelle).
- **À polir, forme introuvable** (8 cas sur 269) : formes dont le ctx contient les nombres (`demoalg` divbank-24-40) ou rares
  au niveau (`ucomp` cave → reaction, `litelab` taxi → magie, `scicalc` dechets → prod-renorm) : repli sur une autre forme.
  Acceptable ; à revoir seulement si l'enseignant veut « toujours la même forme ».
- **Milliers en formule (variantes.js, `mille()`)** : « 1\,:\,20'000 » dans `\( \)` (`#q-echelle-2-7zp`, 59 appels de
  mille dans variantes.js) : MathJax lit l'apostrophe comme un prime (20′000, légèrement surélevé). Correctif possible et
  global : dans M() (src/generators.js), `(\d)'(?=\d{3})` → `$1\text{'}`. Touche tous les générateurs → à décider.
- Tolérance relative : `#hist-178` (256⁴ = 4 294 967 296) accepte aussi 4 294 967 297. Sans conséquence.

## Vérifié sans anomalie
- Aucun NaN, undefined, point décimal ni formule ouverte dans les énoncés, corrigés, indices et pas à pas servis
  (les 2 alertes « formule ouverte » venaient du « < » de « Δ < 0 » lu comme une balise par l'outil).
- Réponse juste acceptée partout (les refus restants venaient de l'outil : notation scientifique, fraction, intervalles en
  `\cup`, « tous ») ; fautes typiques refusées (2 « acceptées » = arrondi de l'outil à 12 chiffres).
- Niveau : aucune notion d'une classe supérieure ni hors programme du système servie, ni en séance, ni en À polir, ni au Jour J.
- Trivialité : les réponses 0 ou 1 au niveau ≥ 2 sont des numéros de proposition (« Tape 1 pour oui ») ou des valeurs justes
  de problèmes à parties (isom, uaire intrus, droites alignées, tabval) : rien à corriger.
- Jour J : test complet construit pour chaque profil (24 questions au plus), chaque compétence a sa question.
- Trésors (40 derniers, 1 200 tirages) : réponses justes acceptées avec virgule, fautes refusées, aucun texte fautif.
- Vraisemblance (échantillon de 100 énoncés, 9 profils) : contextes et grandeurs plausibles ; rien à signaler hors des points ci-dessus.

## Dans la vraie interface
Trois traces `tests/_trace.html` (lea 9e faible avec carnet + histoire + évaluation, hugo 6e FR faible, theo 2nde FR) :
aucun NaN, point décimal ni message incohérent ; retours et indices pertinents ; rien de nouveau.

## Tests
explo, hc_contenu, enonces, pas_a_pas, guides, frcollege, france, ecrans : verts. tools/test_nom.py ok.

## Deuxième passage (06.12, 17 h – 18 h)
Profils ajoutés : CH 3e et 4e Collège (MA1 et MA2), MP 2e, FR 6e, 4e, Tle ; faible / moyen / fort, **10 jours**, 2 graines :
2 093 questions de séance, 372 À polir, 4 133 étapes de pas à pas.
« À toi » : **toutes** les histoires (217) et **tous** les trésors (182), 50 tirages chacun (10 850 + 9 100 tirages) :
réponse juste acceptée, corrigé (ou révélation) contenant la valeur attendue (virgule, milliers, arrondi ou fraction égale).
Jour J **dans l'interface** (screenFull → Commencer → chaque question → bilan ftGrid → « Réviser ») pour chaque thème de chaque
classe CH 9e–4e (MA1 et MA2), MP 2e, FR 6e–Tle : 56 thèmes, 854 questions.

- Corrigé : `#q-cur-patates` : la révélation écrivait « 2 ÷ 0,03 = 66,666667 kg » alors que la réponse attendue est au dixième →
  « ≈ 66,7 » (valeur exacte gardée quand elle tombe juste au dixième). Seule révélation incohérente sur les 182 trésors.
- Jour J : les 56 tests complets se terminent, le bilan « N justes sur M » s'affiche avec le bon total, « Réviser ces compétences »
  ouvre bien une question ; aucune compétence sans question, aucun blocage.
- Histoires : corrigé cohérent avec la valeur dans les 10 850 tirages ; aucune réponse juste refusée.
- Séances 3e–4e Coll., MP 2e, FR 6e, 4e, Tle : aucun NaN, point décimal, niveau supérieur ni réponse juste refusée (les refus relevés
  par l'outil sont des valeurs exactes demandées — ln, √ — ou des fractions arrondies par l'outil). Rien de grave en MP.
- À polir, forme introuvable (déjà « à décider ») : aussi `formule` (vitesse → droite…), `recurrence` (Tle), `eq1-3` lit-e.
- Remarque mineure : `#q-colin-4-2xh` (4e Coll. MA2) donne m = 0 et n = 0 (C(4 ; 0 ; 0)) ; juste, mais deux réponses nulles.

Tests : explo, hc_contenu verts.
