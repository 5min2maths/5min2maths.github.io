# /contenu — Équations 1 de 11e « prêt pour le test » — 29.11.2026 (branche `agent/contenu`, lot A)

Mission : rendre « prêt pour le test » le sous-chapitre Équations 1 de la 11e (test 9 de la classe pilote, 05.02) : eq1, eqfrac,
formule, probeq. Modèle : factor (commit 90bd6ae) — les niveaux règlent la difficulté, chaque niveau mélange les techniques.
Aucune donnée d'élève lue.

## Références (niveau)

- PER : 33-EQ1 (traduire par une équation du 1er degré), 33-EQ4 (résoudre, règles d'équivalence), 33-EQ7 (exprimer une
  variable d'une formule) — `src/ref_co.js`.
- MER 11e, ch. 11 « Équations » (`~/DATA/Enseignement/Sources/Officiel/Nouveaux MER 2024/MER complets 11eme/ch11_11FAE_Equations`) :
  FA253–FA255 et FA267 (dix équations : décimaux, x des deux côtés, 19x = 23x, x = x + 37, 6x + 22 = 6x + 22), FA275, FA281
  « Avec attention » (« − » devant une parenthèse), FA282 « Avec des fractions » (produit en croix, trois fractions),
  FA279 (carrés qui s'éliminent), FA284–FA285 (formules : choisir la bonne, rayon de la boule), FA239, FA259–FA266 (périmètre,
  angles, consécutifs, partage), théorie de 11e (`<classe>/Theorie/chap6.typ`, isoler une variable : cône, boule).
- **Il n'y a pas encore de dossier d'exercices classe pilote sur les équations** (« à créer » au plan classe pilote) : calibrage sur PER + MER
  seulement. À revoir quand le dossier existera (règle « vérifier le dossier, pas le plan »).

## Ce qui change (src/ch1c_eq.js, morceau `// @paquet 11` en fin de fichier)

En 11e, la notion ne tire plus les formes du Collège (sans `q.co`, écartées par `CO_X.hors[11]`) ; elle tire UNE entrée
VARX par niveau, marquée `f.co = [11]`, `f.only` (Engine.build : la 11e ne tire qu'elle, les autres classes ne la voient
pas — leur tirage est exactement celui d'avant). L'entrée tire parmi des formes de 11e : formes du Collège et de 10e reprises
(`EQ1C.F`, `from10`) et formes nouvelles. UP11 (engine.js) ne relève plus eq1, eqfrac, probeq (le niveau 1 est maintenant
celui de la 11e). Défis (niveau 4, problèmes à parties) inchangés.

| Notion | Niveau 1 (cas directs) | Niveau 2 (coefficients, signes) | Niveau 3 (plusieurs étapes) |
|---|---|---|---|
| eq1 (6 techniques) | x des deux côtés, k − ax, solution fractionnaire, décimaux, **une parenthèse**, **x = 0 / aucune / tous**, **x(x + a) = x² + b**, trouve l'erreur | deux parenthèses, « − » devant une parenthèse, décimaux et parenthèse, impossible / indéterminée, x² qui s'éliminent (2), **erreur de signe devant une parenthèse** | parenthèses des deux côtés, décimaux à deux parenthèses, (x + a)² − (x − b)², 2x(5x − 1) = 5x(2x + 3) + c, **aucune / tous avec identités**, **« le carré d'un nombre augmenté de… » (FA279)** |
| eqfrac (4 techniques) | x/a + b = c, (x + b)/a = c, ax/b = c, x/a + x/b = c, **produit en croix simple**, **x − (x + a)/p = c**, **erreur : multiplier tous les termes** | produit en croix, x/a + b = x/c, deux numérateurs avec « − », erreur (membre de droite), le troupeau (10e) | somme de fractions, **trois fractions (FA282 h)**, **a(x − b)/p = c(x + d)/q (valeur exacte)**, **erreur de signe devant une fraction** |
| formule (4 techniques) | 8 formules d'une opération, **P = 2a + b**, **A = c²**, **« laquelle est juste ? » (FA284)** | 8 formules de deux opérations + trouve l'erreur, A = πr², **V = πr²h → r** | carré et racine (K, pV…, Pythagore, P = RI², chute, sphère, cône → h), **cône → r (E-6-3)**, **boule → r (racine cubique)**, **trapèze → c, aire du cylindre → h, moyenne de 3 → c**, **« laquelle est juste ? » avec racines** ; lentille 1/f écartée |
| probeq (5 techniques) | consécutifs, calculatrices, notes, âges, **triangle isocèle (FA239)**, **croisement (vitesses)** | réduction, fractions, suite, trapèze, têtes et pattes / pièces / entrées (10e), angles (10e), **partage en trois (FA266)** | restaurant, salaire, poursuite, tarifs, sac de noix, âges (10e), billets (10e), **rectangle agrandi (aire)** |

En gras : formes nouvelles (17). Chaque forme : pas à pas, pièges, ctx. Corrections de texte en passant : « x = 4, donc x = 4 »
(coefficient 1) supprimé dans les formes reprises ; « On ajoute 5 » au lieu de « On soustrait −5 » ; « 0x + 4 » (10e,
moins-paren) exclu au tirage ; pour une formule sans racine (cône → h), plus de « touche √ » ni de « racine positive »
(aussi au Collège) ; trains remplacés par des voitures (même route).

Techniques (`TECH`) et compétences par niveau (`COMPS`) de 11e : accesseurs qui lisent le profil (comme TXT_CO) ; le
Collège garde exactement les siennes. Rappel de cours de 11e (`CO_X.txt[11]`) : eq1 (« − » devant une parenthèse,
aucune / tous / x = 0), formule (cône, boule et racine cubique).

## Sonde (600 tirages par notion et par niveau, profil 11e ; tests/_eq1.html, non commitée)

Toutes les réponses attendues acceptées, toutes les étapes du pas à pas acceptées, aucun piège accepté, aucun texte
« undefined / NaN », aucune forme hors 11e servie, aucune valeur négative ou nulle en mise en équation. Formes (énoncé aux
nombres près) / techniques touchées :

| | N1 | N2 | N3 |
|---|---|---|---|
| eq1 | 17 / 6 sur 6 | 13 / 5 | 7 / 4 |
| eqfrac | 12 / 4 sur 4 | 20 / 3 | 9 / 3 |
| formule | 13 / 4 sur 4 | 16 / 4 | 14 / 3 |
| probeq | 21 / 5 sur 5 | 27 / 4 | 18 / 4 |

Contrôle Collège 1re, 10e, MP 1re (300 tirages) : aucune forme de 11e servie, aucune erreur.

## Jour J

- `JJ_SUB["CO.11C06"]` : sous-groupe « Équations 1 » (eq1, eqfrac, formule, probeq — ordre du cours), « Tout cocher » ;
  « Équations 2 » vient du lot B (même mécanisme : filtre, ajout, tri par libellé, quel que soit l'ordre des morceaux).
- Test complet d'Équations 1 : 19 questions (une par technique). Grille « Je sais… » : 19 lignes en rotation (3 tests rapides).
- `tests/ref_co.js` : sous-groupe Équations 1 en tête, = chapitre avec Équations 2 ; 33-EQ1 / EQ4 / EQ7 dans Équations 1 ;
  chaque niveau des 4 notions ne tire que des formes de 11e et touche ≥ 3 techniques ; Collège : eq1 inchangée ; écran
  « Tout cocher » Équations 1 (cartes trouvées par leur titre de chapitre, pas par le bloc replié).
- Sujet de préparation : la 11e tire encore la banque `RICH.eq1c` (1re Collège) filtrée sur les 4 notions (5 exercices
  riches : notes, forfaits, canal, Celsius / Fahrenheit, trouve l'erreur). Une banque `RICH.eq11` modelée sur le MER 11e reste
  à écrire (proposée).

## Correcteur : « plus grand facteur commun » (src/expr.js)

2(10x + 4) pour 4(5x + 2), 2(x² + 3x) ou x(2x + 6) pour 2x(x + 3), (x + 2)(2x + 4) pour 2(x + 2)² : statut **forme**
(« C'est juste, mais pas au maximum : une parenthèse contient encore un facteur commun… »), plus « correct ». Règle : un facteur
« somme » à une lettre dont les coefficients entiers ont un pgdc > 1, ou dont chaque terme contient la lettre, compte comme
« pas au maximum » s'il y en a plus que dans la réponse attendue (coefficients lus par interpolation). Toutes les notions à
réponse « product ». Non-régression : `tests/test.html` (11 cas).

## Captures (`tests/_shots/contenu/eq1/`, 360 px, page `tests/_cap_eq1.html`, non commitée)

2 tirages par notion et par niveau (`<notion>_niv<d>_s<graine>.png`, formes nouvelles de préférence), `jourj_equations.png`
(sous-groupe Équations 1 coché), `test_complet_question.png` (3 sur 19).

## À décider

1. Racine cubique (boule) : pas de touche ∛ ; consigne « (A)^(1/3) ». Ajouter une touche ∛ au pavé (/app), ou garder ?
2. Formules d'une opération (U = RI → I, F = ma → m) au niveau 1 de 11e : gardées (FA284 est de ce niveau), ou le niveau 1
   commence-t-il à deux opérations ?
3. Équations « aucune / tous / x = 0 » dans eq1 dès le niveau 1 (MER FA253–FA255) : d'accord ?
4. Sujet de préparation : écrire `RICH.eq11` (5–6 exercices riches modelés sur le MER 11e et le futur dossier de 11e) ?
