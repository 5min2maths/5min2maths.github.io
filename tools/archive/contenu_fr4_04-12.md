# /contenu — 04.12.2026 : 4e française « prête pour le test » (branche `agent/contenu`)

Profil `{ system: "FR", grade: 8, track: "college" }`. Aucune donnée d'élève lue. Sources (données, lues avec pdftotext,
rien recopié) : attendus de fin d'année de 4e (2019), repères annuels de progression du cycle 4 (2019), programme du cycle 4
de 2020 (annexe 3). En 2026-2027 la 4e suit ces textes (programme 2026 en 4e : 2027-2028). Étalons : `tools/niveau_fr4.md`.
Référentiel et vocabulaire français seulement (REF_FR clé « 4e-2019 », domaines du programme, €, « 1 200 »).

## Mécanisme (le même que la 5e)
- Morceau **« fr4 »** à la fin de `src/fr_act.js` ; clé de chargement **FR4** = collège français + fr6 + fr5 + fr4
  (`build.py` : SEULS, CLASSES, RETIRE_0212, chargeur ; `tools/poids.py` ; `tests/poids.html`). La 4e reprend les formes de
  5e (`NOFR5`, `TECH5` / `COMPS5` désormais exportés par le morceau fr5) et de 6e (`NOFR6`, pour ordgr). 6e, 5e, 3e, lycée et
  toutes les classes suisses : inchangés (`tools/poids.py ordre` vert).
- Entrées VARX `f.fr = [8]`, `f.co = []`, `f.only` ; questions `q.fr = [8]` ; `PRETFR4` = **57 notions** (tout le catalogue
  courant de 4e) ; TECH / COMPS de 4e par accesseurs ; UPFR[8] retiré pour ces notions (niveaux propres).
- Filtre de 4e (`okId`) : ni double distributivité ni identité remarquable, ni racine simplifiée (3√5) ni racine cubique, ni
  puissance d'exposant négatif d'une base autre que 10, ni boule, ni étendue / quartiles ; « irréductible » → « simplifiée au
  maximum » (le mot est de 3e). Formes où la réponse se lit dans l'énoncé (tableau d'effectifs, longueur conservée) : `shownOk`.
- **Catalogue** : `FR_HIDE[8]` (morceau fr4, lu par `Engine.catalog`) retire de la 4e **cercthales, milieux, ratio**
  (droite des milieux et ratios : programme 2026 de 4e ; cercle de Thalès / tangente : hors programme). 3e inchangée.
- **Libellés de 4e** (`n.labelG[8]`, posé dans `fr_couv.js`, lu par `Engine.catalog` et `nLabel` de `app.js`) : quartiles « Médiane », symetries
  « Translation, symétries », lectgraph « Lire et interpréter un graphique », repere « Repérage dans le plan et dans un pavé
  droit », volcone « Volumes de la pyramide et du cône ».
- **Jour J** : `JJ_REF_FR = [6, 7, 8]` ; une ligne par attendu de 4e. REF_FR (`tools/france_couverture.py`, `tools/ref_fr.py`) :
  4e.PF.04 → prop, agrand, thales4e (ratio retiré) ; 4e.EG.05 → repere (formes « pavé droit ») ; 4e.EG.07 + pythrec ;
  4e.NC.16 + carres, racenc ; 4e.PI.07 non saisissable. **49 attendus saisissables, 49 avec une question** ; 15 non
  saisissables (démontrer, construire, frises, programmation).

## Notions (57) : chaque niveau ≥ 3 techniques et ≥ 4 formes (sonde, 40 et 100 tirages)
| Groupe | Notions | Formes de 4e (nouvelles en gras) |
|---|---|---|
| Nombres (4e.NC.01–21) | rel, fracmul, fracops, puiss, sci, premiers, carres, racenc, ordgr, relrep, fracrep, fracsimp, fracadd | **décimaux relatifs (−63 ÷ (−0,7))**, **signe d'un produit**, **inverse** (entier, fraction, décimal), **somme de rationnels relatifs**, **fraction du reste**, **10⁻ⁿ en décimal / 0,0001 = 10^…**, **7 × 7 × 7 = 7ⁿ**, **comparer deux écritures scientifiques** ; puissances de base ≠ 10 à exposant négatif écartées ; **lequel est premier**, **fractions égales par décomposition**, **simplifier 140/135**, **bouquets** ; **carré parfait**, **(√7)², √x = 9**, **périmètre d'un carré d'aire 15 cm²**, **√n à la calculatrice**, **côté d'un carré d'aire donnée** (5√5 et √(a)√(b) écartés) ; **ordres de grandeur en sciences** ; **comparer, ranger des rationnels négatifs** |
| Calcul littéral (NC.22–27) | monomes, eqfrac, structexpr, distrib, factor, reduire, valnum, eqverif, eq1, probeq, progcalc, litelab, tradexpr | k négatif ou littéral, −(a + b), **3x(4 + 8x), 17x + 4x(5 − x), 6(3 − 1,5x) − 9x** ; **12x − 30, 15x² + 18x** ; x², xy ; valeurs négatives ; **4 est-il solution de … ?** ; **4x + 2 = 0, 2x + 5 = −x − 4**, x des deux côtés, parenthèses (identités, x² qui s'éliminent, équations littérales écartées) ; **périmètres égaux (mise en équation)** ; **aire restante (4 carrés aux coins)** |
| Données, fonctions (DP, PF) | quartiles (médiane), statfreq, diagr, proba, prop, pct, tabform5, lectgraph | **médiane d'un tableau d'effectifs**, **moyenne et médiane** (étendue et quartiles écartés) ; **issues**, **osselet (non équiprobable)**, **cible (aires)**, **gagner / nul / perdre** (deux épreuves écartées) ; **8 briques pèsent 13,6 kg**, **loi d'Ohm, L = π × d, d = v × t, arc et angle au centre** ; lectgraph refait sans f(x), image ni antécédent : **graphiques de grandeurs (distance, hauteur d'eau, vitesse, température) : lire une valeur, retrouver un instant, maximum, durée au-dessus d'un seuil, proportionnalité lue sur un graphique** |
| Grandeurs, géométrie (GM, EG) | pyth, pythrec, pythfig, cos4e, thales4e, echelle, agrand, solides, volcone, ucomp, symetries, repere, vol, aire1, quadri, empil, hauteurs5, dec10, fractout, pow9, fracconv, reladd, automat | Pythagore au dixième (**hypoténuse, côté**), **étagère (réciproque)**, **diagonale d'un carré, hauteur d'un triangle équilatéral, grande diagonale d'un cube, côté d'un losange** (valeurs exactes a√b écartées) ; **angle d'une échelle (cosinus)** ; **réciproque de Thalès** ; **pavé réduit (× k³)**, **aire agrandie, volume d'un cube agrandi, rapport à partir d'une aire** ; **pyramide : faces, arêtes, sommets, patron ; patron du cône** ; volcone sans boule, sphère ni sections ; **translation : image d'un point, antécédent, propriétés conservées, parallélogramme** ; **pavé droit : abscisse, ordonnée, altitude, centre d'une face, point intérieur** |

Reprises pures de la 5e (niveau 1 de 4e = niveau 2 de 5e…) : reladd, fracconv, dec10, aire1, fractout, vol, pow9, tradexpr,
quadri, progcalc, structexpr, automat, empil, tabform5, hauteurs5, statfreq, diagr (6e pour ordgr).

## Tests (sources du dernier commit, docs/ reconstruit, non commité)
- `tests/separation.js` : contrôle permanent de 4e (formes de 4e jamais servies en CH 9e, 11e, 1re, MP 1re, FR 6e, 5e, 3e,
  2nde ; en 4e ≥ 3 techniques et ≥ 4 formes par niveau, rien hors du morceau, rien hors programme de 4e, pas d'« irréductible »,
  tout le catalogue dans le morceau, notions FR_HIDE absentes de la 4e mais présentes en 3e, Jour J complet).
- separation, france, ref_fr, corrige_valeur#jeu=fr, questions#section=qcm, poids : verts ; `tools/poids.py ordre` vert
  (labelG ajouté aux champs propres à la France ignorés pour une classe suisse) ; `tools/test_nom.py` vert.
- Poids : **4e FR 1683 Ko** (clé FR4 ; plafond fr8 1585 → 1686) ; Tle FR 1991 (plafond 1990 → 1992 : catalogue, code
  commun) ; nouvel élève sous son plafond.
- Sondes non commitées : `tests/_frg.html#g=8`, `tests/_l4.html` (formes par niveau, `#mk=1` par Engine.make), `tests/_inv4.html`,
  `tests/_txt4.html`, `tests/_dbg4.html`, `tests/_cap_fr4.html`, `tests/_fr4codes.html`.

## Planche 360 px
`~/Projets/5min2maths-presentation/controle/fr4/index.html` : 171 captures, une par notion × niveau.

## À décider (enseignant)
1. cercthales, milieux, ratio retirés du catalogue de 4e cette année (à remettre en 2027 avec le programme 2026) : d'accord ?
2. Valeurs exactes de la forme a√b (Pythagore) remplacées en 4e par des valeurs arrondies : d'accord ?
3. « Graphique » au lieu de « fonction, image, antécédent » en 4e (vocabulaire fonctionnel : 3e) : d'accord ?
4. Hausse / baisse en % gardée en 4e (nouveau prix), prix de départ après évolution retiré (3e) : d'accord ?

## Reste à faire
- Défis de niveau 4 de 4e non revus (existants ; certains volcone parlent de boule).
- Figures à ajouter : pavé droit repéré (repere, formes pave3d), triangles des formes Pythagore arrondies, réciproque de Thalès.
- Leçons des notions de 4e écrites à la suisse (cathète, « · », f(x) dans lectgraph) à relire pour la 4e.
- 3e française (attendus 2019) au standard, même méthode ; à la rentrée 2027, basculer la 4e sur le programme 2026.
