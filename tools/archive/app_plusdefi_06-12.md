# /app 06.12 — option « Plus de défi » (branche agent/app)

Décision de l'enseignant : une option « Plus de défi » dans les Réglages, pour tous les élèves (Collège MA1/MA2, CO, MP, France).

## Ce qui est fait
- **Réglages** : carte « Mes questions », sous « Affichage » : « Plus de défi » Non / Oui (même bouton double que les autres
  réglages), **Non par défaut**, phrase : « Des questions un cran plus difficiles. Si ça coince, l'app redescend d'elle-même. »
  Rien n'est demandé à l'inscription. Clé `state.profile.plusDefi` (true, ou absente : à « Non », la clé est retirée, le profil
  redevient exactement celui d'avant). Gardée au changement de classe. Aucune clé m2m-* touchée.
- **Moteur** (src/engine.js) : `plusDefiElo(profil)` = 130 avec l'option (un niveau d'item), sinon 0. Ajouté à la **cible** seulement :
  - plan du jour (`planSlots`, `elo` de la cible) ;
  - `difficulty()` : la même recherche, avec `tadj` relevé le temps de l'appel puis rendu (bloc séparé en tête de fonction :
    **la ligne de l'écart, modifiée par agent/contenu pour MA2_ELO, n'est pas touchée** → pas de conflit ; cumul automatique :
    MA2 + Plus de défi = +65 + 130).
  - Inchangés : `tadj` enregistré, plancher (`underFloor`), `minLevel`, `struggling`, `easeNext`, plafond de la classe et niveau 4
    (rien au-delà de 4), **préparation du test** (`planPrep` appelle `difficulty(…, true)`) et **Jour J** (src/qcm.js, niveaux explicites).
- **Sans l'option, rien ne change** : 18 parcours simulés (9e, 11e, 1re, 2e, MP1, MP2 × fort, faible, moyen ; 4 semaines,
  même graine) identiques au caractère près avant et après le changement (contrôle ponctuel contre `git show HEAD:src/engine.js`).

## Test permanent : tests/plusdefi.html (suite complète + rapide quand src/engine.js change)
- difficulty() : avec l'option, jamais plus bas, jamais > 4, exactement un cran de plus entre les niveaux 1 et 3 (plafond près),
  tadj rendu intact ; sans l'option (clé absente ou false) = recherche brute. 7 profils dont MA2, MP1, FR 4e, FR 2nde.
- Plan du jour d'un élève moyen après 5 semaines simulées, même graine : niveau moyen 9e 1,25 → 1,49 ; 11e 1,49 → 2,06 ;
  1re 1,77 → 2,01 ; 2e 1,25 → 1,72 ; MP1 déjà au plafond (3,24 → 3,25 : non contrôlé).
- Préparation du test identique avec ou sans l'option.
- Élève faible régulier de 11e avec l'option, 8 semaines : il redescend (tadj −300, butée basse de l'ajustement), questions
  allégées toujours servies, 59 % au 1er essai (59 % sans l'option). Élève fort : niveaux 3–4 de 39 % → 43 %.
- tests/eleves.js : option `prof` (clés de profil en plus) ; sans elle, simulateur identique.

## À savoir
- Chez l'élève faible, l'ajustement propre (tadj) est déjà à sa butée −300 sans l'option (simulations 4 semaines) : avec l'option,
  la cible nette reste 170 points plus haut que sans. La réussite au 1er essai ne bouge pas en simulation (59 %), mais un élève
  faible qui coche l'option restera un peu plus haut que sans : à surveiller à l'usage, pas de changement proposé.
- Captures 360 px (CH, CH activé, FR activé, sombre) : `5min2maths-presentation/controle/plusdefi_06-12/` ; boutons 49–54 × 44 px,
  contraste 5,7 (libellé, phrase) à 13,9, sombre 6,8 ; aucun débordement. Page de capture : tests/_cap_plusdefi.html (hors suite).
- **Poids, SIGNALÉ (plafonds non relevés)** : l'option (≈ 1,5 Ko brut dans app.js et engine.js) fait franchir d'1 Ko gzip le plafond
  à 5 classes de plus : 9 (1112 > 1111), 10 (1328 > 1327), 13 (1607 > 1606), fr11 (2030 > 2029), fr12 (2023 > 2022). Avec les
  8 du lot 5 (dont 11 et 12 déjà au-dessus sur master) : tests/poids.html rouge pour 13 classes, à trancher à la fusion.
- Suite --rapide (47 pages, ordre, syntaxe, nom) : **tout vert sauf poids.html** (ci-dessus). tests/plusdefi.html vert.

## Correctif du 06.12 soir (commit 63bec79, demande du coordinateur)
Chez l'élève faible, tadj était en butée et la cible restait 170 plus haut : contraire à la phrase affichée. Désormais
`plusDefiElo(state)` vaut 0 tant que `Engine.struggling(state)` est vrai (underFloor inclus) ; l'option reprend quand ça va mieux.
tests/plusdefi.html (D bis) : en 11e, 1re et MP1, un élève en difficulté avec l'option a exactement la même cible (difficulty et plan
du jour, même graine) qu'un élève sans l'option ; sous le plancher aussi ; un élève qui réussit retrouve l'effet de l'option.
Série adaptivite, plusdefi, progression, recalcul 3–4, fumée : verte.
