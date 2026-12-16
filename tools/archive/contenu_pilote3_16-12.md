# /contenu pilote 3 — 16.12.2026 (branche agent/contenu)

Cahier validé par l'enseignant : `suivi/pistes_asie_cahier_2026-12-15.md`, « Pilote 3 : cause de l'erreur (Qubena) », avec la
décision du 15.12 soir (« une question = une tâche ») : la cause est dite dans la correction, la question sur le prérequis vient
plus tard, dans À polir. Pilote 3 seulement. CO romand 9e–11e ; France, 1re–4e Collège et MP inchangés (contrôlé).

## Ce qui change

- **`src/engine.js`** : table `CAUSES` (10 clés) et `causePieges` appelée dans `Engine.build`, juste avant la fusion des pièges.
  Un piège reconnu reçoit `cause` (notion prérequise, celle de la leçon) et `ck` (clé). Chaque clé = notions où le piège
  apparaît, motif de son message, notion cause, texte « Ça vient de : … », question éclair (notion, forme). Profils CH 9e–11e
  hors MP, cause au programme de la classe (placement ≤ classe). Messages « X fait une erreur » (Qui a raison ?) exclus.
  Deux pièges de même valeur fusionnés (« Deux erreurs mènent à ce résultat ») : la cause est retirée si elles diffèrent.
  `KIND_LABEL.cause = "🔎 D'où venait ton erreur"`.
- **`src/expr.js`** : `diagnose` garde le piège reconnu dans `diagnose.t` (aucun autre changement).
- **`src/app.js`** :
  - correction : sous le diagnostic 🔎, une ligne « Ça vient de : … » et le bouton « 📖 Leçon » (leçon complète du prérequis, en
    calque). Seulement à la fin de la question (jamais pendant les essais), seulement pour le piège de la DERNIÈRE réponse ;
  - À polir : l'erreur rangée garde `ck` (champ ajouté, compatible ; `cq` = question éclair faite). Au départ d'une séance
    À polir, `carnetCause` place UNE question éclair « D'où venait ton erreur » juste avant la pépite concernée : prérequis
    déjà vu (`Engine.vuMix`, règle de remobilisation), une fois par erreur (une nouvelle erreur avec une autre cause la remet),
    pas si la cause est la notion elle-même au niveau 1. La séance garde son nombre de questions (la dernière pépite cède sa
    place). Question éclair : niveau 1 (relevé selon la classe par `Engine.make`), dans la forme qui travaille la cause quand
    elle existe (40 tirages, sinon une autre forme de la notion). Sans effet sur À polir (ni polie, ni rangée si ratée), pas de
    « 🔙 Rappel » dans l'en-tête ; jamais dans une séance ordinaire, Révision ou Jour J.

## Les 10 pièges du cahier

| Clé | Piège | Notions (où il est reconnu) | Cause → question éclair | Formes reliées |
|---|---|---|---|---|
| signes | (−3)² = −9 | puiss, valnum (carres : pas de forme) | rel → rel N1 « (−2)² » | signe, deux, poly, frac, cube |
| oppose | −(x − 4) = −x − 4 | distrib, reduire, eq1 | reladd → moins-negatif | v27-dist-moins, difference, aire-cadre, red-trou, isocele, fractions-binomes, moins-paren, identites |
| distrib | 3(x − 2) = 3x − 2 | distrib, eq1 | distrib N1 | simple3, trinome-neg, parentheses |
| fracden | a/b + c/d = (a + c)/(b + d) | fracadd, fracops | fracadd N1 | 17 formes (fete, ppcm, trois, budget, erreur…) |
| transpo | transposition sans changer le signe | eq1 | reladd → moins-negatif | deuxcotes, decimaux, fraction, paren1, frac-deuxcotes |
| expo | x² = 2x | puiss, carres, valnum (10e–11e) | puiss → forme « signe » | signe, astuce, negexp, puiss-frac, carre, cube-dec, dec, dec2, pos-poly, carre-dec… |
| coef | +20 % puis −20 % = 0 | pctvar | pct (leçon) → pctvar N1 « coefficient » | successives, erreur, retour, avant-baisse, avant-hausse, depart2 |
| hypo | hypoténuse mal identifiée | pyth, pythfig | pyth N1 → hyp-nom, egalite, angle-droit, hyp-longueurs | 30 formes |
| uaire | 1 m² = 100 cm² | uaire | uaire (N1 si l'erreur est au N2–N3) | conversions, conv-rang, conv-2rangs, erreur, carrelage |
| divrel | −5x = −15 → x = −3 | eq1 | rel → forme « division » | negatif, simple, equiv-etape, carres-deux, carres1 |

Non reliés (volontairement, liste stricte du cahier) : −k(x − a) (règle des signes d'un produit, pas l'opposé), −3² = 9
(portée de l'exposant), « multiplie aussi le numérateur » (fractions égales), ×1'000 par rang (volumes), choix dans « Qui a
raison ? ». « aire » (cahier) : aucune notion de ce nom ; aire1–aire3 n'ont pas de piège « 1 m² = 100 cm² ».
9e : seuls signes (valnum), fracden et uaire ont leur cause au programme ; x² = 2x en valnum 9e n'est pas relié (puiss = 10e).

## Contrôles

`tests/enonces.html#section=causes` (toutes les sources, comme « barres ») — 80 graines × 3 niveaux × 12 notions × 3 classes :
8'640 questions, 16'098 pièges dont 2'253 avec cause, 88'906 réponses simulées :
- réponse juste (et juste au 2e essai) → jamais de cause ;
- réponse = un piège → exactement la cause de CE piège, aucune pour un piège sans cause (2'253 causes affichées = 2'253 pièges) ;
- autres réponses fausses (±1, ±0,5, signe, ×2, ×10, ÷10, 0, nombre quelconque) → aucune cause ;
- valeur du piège RECALCULÉE sans le générateur, à partir de l'énoncé (erreur décrite par la cause) : 1'421/1'421 (division des
  relatifs = −réponse ; transposition = coefficients de l'équation lus par Expr ; x² → 2x substitué dans l'expression ; fractions
  (a ± c)/(b ± d) ; facteur des longueurs au lieu du facteur des aires ; Pythagore additionné au lieu de soustrait ou l'inverse ;
  pourcentages additionnés, prix de départ). 45 formes non recalculables (QCM, expressions, « erreur de X ») : messages lus un
  par un (liste dans la sonde) ; la sonde a d'abord signalé 11 « x² = 2x » sur (2x + 2)² : c'était le recalcul (parenthèse), le
  piège était juste ;
- 3'600 questions de 1re Collège, MP 1re, France 4e–3e : aucun piège étiqueté.

`tests/seance.html#section=cause` (À polir, 360 px) : « Ça vient de : la division des relatifs » + lien vers la leçon rel ;
rien pour un piège sans cause, une autre erreur, une réponse juste, juste au 2e essai, ni quand la 2e réponse est une autre
erreur ; cause rangée dans À polir ; prérequis jamais vu → pas de question éclair ; vu → « rel|1|cause|divrel » juste avant la
pépite, en-tête « À polir · 1 sur 2 · 🔎 D'où venait ton erreur » sans Rappel, forme « division » ; ratée : À polir inchangé,
rien de rangé ; une fois par erreur ; nouvelle cause → nouvelle question ; séance pleine : même nombre de questions ; uaire N1 :
pas de question éclair, uaire N2 : oui ; clé inconnue ignorée.

Captures (360 px, MathJax réel ; non suivies) : `tests/_shots/contenu/pilote3/` (10 : corrections eq1 divrel, valnum signes,
fracadd, pyth, pctvar, distrib (expression), uaire, puiss ; deux questions éclair dans À polir). Page de capture :
`tests/_p3shot.html` ; sonde : `tests/_p3_causes.html` + `_p3_causes.js` (non suivies).

## Poids (tests/poids.html, Ko gzip, plafonds inchangés)

| Classe | Avant | Après |
|---|---|---|
| 9e premier chargement | 1'135 (reste 3) | 1'136 (reste 2) |
| 10e premier chargement | 1'340 (reste 8) | 1'342 (reste 6) |
| 11e tous chapitres | 1'493 (reste 3) | 1'495 (reste 1) |
| autres classes | — | +1 à +2 (code commun) |

Code commun (engine, expr, app) : table compacte (10 lignes) et ≈ 25 lignes de code. Ça tient, mais il ne reste qu'1 Ko en 11e.

## À décider (recommandation)

1. **France non reliée** : pièges des générateurs français différents, causes à placer dans le référentiel français et à tester dans
   les deux sens. **Recommandé** : plus tard, après l'ouverture (passe dédiée 4e–3e).
2. **1re–2e Collège et MP non reliés** (mêmes générateurs) : **recommandé** d'attendre l'usage en 11e, puis étendre au Collège
   (une ligne : `P.grade > 11`).
3. **Liste stricte** (pièges voisins non reliés, voir plus haut) : **garder** pour le pilote.
4. **Une question éclair par séance À polir, une fois par erreur, sans allonger la séance** : **garder**.
5. **Cause pct, question éclair pctvar « coefficient »** (pct n'a pas de forme « coefficient ») : **garder**.
6. **Niveau de la question éclair** : niveau 1, relevé par le moteur selon la classe (11e) : **garder** (règle « niveau de la classe »).
7. **Poids** : 11e tous chapitres reste 1 Ko : **aucun ajout au code commun** avant un gain de /entretien (définitions écrasées).
