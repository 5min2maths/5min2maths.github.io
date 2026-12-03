# /contenu — 03.12.2026 (soir) : restes de la 6e et 5e française « prête pour le test » (branche `agent/contenu`)

Profil `{ system: "FR", grade: 7, track: "college" }`. Aucune donnée d'élève lue. Sources (données, lues avec pdftotext,
rien recopié) : programme du cycle 4 2026 (annexe 2, partie 5e) et « Exemples pour la mise en œuvre » (partie 5e).
Étalons : `tools/niveau_fr5.md`. Référentiel et vocabulaire français seulement (REF_FR, domaines du programme, €, « 1 200 »).

## A. Restes de la 6e (commit 75882b4)

- **automat** (6e) : plus de hausse / baisse en % ni de (a + b)(a − b) ; durées décimales (0,75 h = 45 min), × 0,01.
- **symax, mediatrice, echelle6, proba6, motifs, automat** dans le morceau « fr6 » : TECH et COMPS de 6e, ≥ 3 techniques et
  ≥ 4 formes par niveau. Formes nouvelles : distance à l'axe (A et A'), côté manquant d'une moitié de figure, angle au sommet
  d'un triangle MAB, rangées de maisons / tables / colliers (étape 5, 25, 100, nombre maximal), écart entre deux étapes,
  retrouver l'étape 1, comparer deux motifs. **motifs en 6e : plus de formule en n** (« produire des formules » : 5e).
- **REF_FR** : 6e.NC.02, NC.17, NC.39, PF.04 rattachés (`tools/ref_fr.py`, ensemble `SAISIR`) ; Jour J de 6e : 81 attendus
  saisissables, 81 avec une question.
- **Lieux suisses** : « trajet Genève–Berne » (utemps) et cycliste « partie de Genève » (probeq) écartés pour toute classe
  française par `HORS_FR` (src/fr_couv.js, paquet français : aucun octet de plus pour le code commun). Sonde : 0 énoncé avec
  Genève, Lausanne ou Berne en 6e, 5e, 4e, 3e, 2nde, 1re françaises (utemps, probeq, vitesse, eq1).

## B. 5e française (commits 546c006, a830f4e, puis contrôle permanent)

### Mécanisme (le même que la 6e)
- Morceau **« fr5 »** à la fin de `src/fr_act.js` ; clé de chargement **FR5** = collège français + **fr6** + fr5
  (`build.py`, chargeur, `tools/poids.py`, `tests/poids.html`). La 5e charge le morceau de 6e pour reprendre ses formes
  (`NOFR6`, `TECH6`, `COMPS6` exportés) ; dans les autres classes rien ne change (4e et 3e : FRc inchangé, 1583,65 Ko).
- Entrées VARX `f.fr = [7]`, `f.co = []`, `f.only` ; questions `q.fr = [7]` ; `PRETFR5` (63 notions) ; TECH / COMPS de 5e
  par accesseurs (chaînés après ceux de 6e). Jour J : `JJ_REF_FR = [6, 7]`.
- Filtre de 5e (`okId`) : aucun produit, quotient ou carré d'un négatif dans l'énoncé ou le corrigé (sauf repère et sommes
  de relatifs), aucune question à notes suisses (remplacées par FR_NOTES), « irréductible » → « simplifiée au maximum ».

### Notions (63 = tout le catalogue courant de 5e), chaque niveau ≥ 3 techniques et ≥ 4 formes (sonde, 80 tirages)
| Groupe | Notions | Ce qui change |
|---|---|---|
| Reprises de 6e (28) | decmul, decdiv, dec10, decadd, decprob, fracsimp, fractout, proptab, ulong, perim, volpave, angtri, multdiv, fracrep, fracadd, fracconv, pct, prop, uaire, aire1, disque, angtype, symax, echelle6, proba6, automat, mediatrice, motifs | niveau 1 = niveau 2 de 6e, niveau 2 = niveau 3 de 6e, niveau 3 = niveau 3 de 6e + formes de 5e : division par un décimal (12,8 ÷ 0,8 ; bouteilles ; prix au kilo), 0,6 × 7 et 40 × 0,03, diviseurs et multiples (phares), comparer des fractions (dénominateurs multiples ou quelconques), fractions quelconques et problèmes (club, argent de poche, trajet), 17/5 = 3 + 2/5, 1 % / 10 % / 50 %, élection des délégués, recette, graphique de proportionnalité, conversions d'aires (km², m², cm², mm²), aire du triangle (hauteur à partir de l'aire), aire du disque et du demi-disque, angles de l'équerre, cercle circonscrit à un triangle rectangle, formule d'un motif |
| Nombres et calculs (18) | prio, relrep, reladd, parenth, divcrit, pow9, tradexpr, structexpr, litelab, valnum, eqverif, distrib, reduire, factor, eq1, probeq, progcalc | priorités avec carrés et problèmes en une expression ; relatifs (ranger des décimaux, entiers compris, addition à trou, décimaux relatifs) ; parenthèses dans les sommes de relatifs (le − devant une parenthèse littérale est de 4e) ; reste par 2, 5, 10, 3, 9 ; carrés de 0 à 12, 10³, carré ou cube de quel nombre ; somme ou produit ; formules de périmètre, situations ; substitution à valeurs positives ; tester une égalité, contre-exemple ; k(a + b) avec k positif, 27 × 99, 1,5 × 0,7 + 1,5 × 0,3 ; réduire ax + b ; factoriser ka + kb, 56 = 7 × … ; ax = c et x + b = c (fraction, décimal, x + 1/2 = 4/3), problèmes à trou |
| Géométrie et grandeurs (10) | symetries, angles, quadri, aire2, aire3, vol, uvol, repere, empil, hauteurs5 | demi-tour (O milieu, longueurs et angles conservés, parallélogramme ABA'C) ; angles : plus d'angles inscrits (hors collège), parallèles et sécante ; parallélogrammes (côtés, angles, diagonales, nature) ; aire du parallélogramme (côté oblique inutile, unités) ; figures avec un disque ; cube, hauteur d'un pavé, tente en litres, hauteur d'un cylindre ; 1 dm³ = 1 L |
| Données, fonctions (5) | diagr, statfreq, proba, tabform5, vitesse | moyenne simple (note manquante, nouvelle moyenne, interpréter), angle d'un secteur ; fréquence en fraction ; probabilités à une épreuve (échelle, « une chance sur n », contraire, %) ; vitesse moyenne, distance et durée en minutes |
| Reprises de 6e (fr_trous.js) | cercle6, bissec6, filtre6 | formes existantes réparties en 3 techniques |

Écartés en 5e (hors programme) : produit de relatifs (prio « rel », valnum à x négatif), −(…) littéral, double
distributivité, ax + b = cx + d, réduire x² ou xy, moyenne pondérée, cumuls de notes suisses, deux épreuves (deux dés,
tirages successifs), angles inscrits, 10⁴ comme puissance de 10, vitesse en m/s ↔ km/h (record du 400 m).

Libellés de 5e (labelFR, src/fr_couv.js) : symetries « Symétrie axiale et demi-tour » (au lieu de « Symétries et
translations dans un repère », translations : 4e) ; angles « Angles et parallélisme » (au lieu de « Angles : parallèles,
cercle »). eqverif : jamais de nombre négatif à tester dans x².

### Jour J de 5e
117 attendus saisissables (rattachés à une notion du catalogue), 117 avec une ligne et une question. 34 non rattachés :
non saisissables (construire, démontrer, programmer, représenter, recueillir des données…).

## Tests
- `tests/separation.js` : contrôle permanent de 5e (formes de 5e jamais servies en CH 9e, 11e, 1re, MP 1re, FR 6e, 4e,
  2nde ; en 5e : ≥ 3 techniques, ≥ 4 formes par niveau, aucune forme hors du morceau, aucun calcul de 4e avec un négatif,
  pas d'« irréductible », tout le catalogue courant dans le morceau, Jour J complet).
- Résultats (sources du dernier commit, docs/ reconstruit) : separation, france, ref_fr, corrige_valeur#jeu=fr,
  questions#section=qcm, tools/test_nom.py : verts ; tools/poids.py ordre : vert (39 contrôles, dont fr6 et fr7) ;
  poids : vert sauf « nouveau » (701 Ko arrondi, déjà sur master, voir Poids).
- Sondes non commitées : `tests/_frg.html` (sonde par classe, `#g=7`), `tests/_inv5.html` (inventaire des formes),
  `tests/_dbg5.html`, `tests/_geneve.html`, `tests/_cap_fr5.html`, `tests/_fr5codes.html`.

## Poids
5e FR 1653,8 Ko (clé FR5, plafond 1656 nouveau) ; 6e FR 1621,1 Ko (restes de la 6e, plafond 1620 → 1623) ; 4e FR 1583,65
inchangée ; 11e 1408,47 (inchangée : le filtre des lieux suisses est dans le paquet français). **Nouvel élève : 700,56 Ko
> 700 (arrondi 701)** : déjà 700,54 Ko sur master 40be465 avant ce lot (+0,02 Ko ici, `JJ_REF_FR = [6, 7]`) → à régler
par /entretien (plafond ou allègement du code commun).

## Planche 360 px
`~/Projets/5min2maths-presentation/controle/fr5/index.html` : 189 captures, une par notion × niveau (63 × 3).

## À décider (enseignant)
1. Notions reprises de la 6e : niveau 1 de 5e = niveau 2 de 6e (acquis de fin de 6e) : d'accord ?
2. « Fraction simplifiée au maximum » gardé en 5e (« irréductible » : 3e, multiples et diviseurs) : d'accord ?
3. Parenthèses en 5e (parenth) : numériques seulement (sommes de relatifs) ; le − devant une parenthèse littérale en 4e.
4. Vitesse en 5e : pas de conversion m/s ↔ km/h (formes « record du 400 m » écartées).

## Reste à faire
- Défis de niveau 4 de 5e non revus (existants, programme de 5e à vérifier).
- Libellés : « Équations du 1er degré » (5e : ax = c et x + b = c) et quelques autres libellés de notions partagées à revoir
  pour la 5e.
- Leçons des notions de 5e : textes suisses (« · » pour ×, angles inscrits dans la leçon d'angles, vitesse en m/s) à relire
  pour la 5e (la leçon d'angles parle d'angles au centre et inscrits).
- 4e et 3e françaises au standard (mêmes méthode ; 4e : programme 2019 cette année).
- Plafond « nouveau » du test poids (voir plus haut).
