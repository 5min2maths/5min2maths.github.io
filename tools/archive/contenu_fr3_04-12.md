# /contenu — 04.12.2026 : 3e française « prête pour le test » (branche `agent/contenu`)

Profil `{ system: "FR", grade: 9, track: "college" }`. Aucune donnée d'élève lue. Sources (données, lues avec pdftotext,
rien recopié) : attendus de fin d'année de 3e (2019), repères annuels de progression du cycle 4 (2019), programme du cycle 4
de 2020 (annexe 3). En 2026-2027 la 3e suit ces textes (programme 2026 en 3e : 2028-2029). Étalon du niveau 3 et des défis :
le brevet. Étalons : `tools/niveau_fr3.md`. Référentiel et vocabulaire français seulement (REF_FR clé « 3e-2019 », domaines du
programme, €, « 1 200 », « irréductible », « coefficient directeur », « antécédent »).

## Mécanisme (le même que la 4e)
- Morceau **« fr3 »** à la fin de `src/fr_act.js` ; clé de chargement **FR3** = collège français + fr6 + fr5 + fr4 + fr3
  (`build.py` : SEULS, CLASSES, RETIRE_0212, chargeur ; `tools/poids.py` ; `tests/poids.html`). La 3e reprend les formes de
  4e (`NOFR4` ; `TECH4` / `COMPS4` désormais exportés par le morceau fr4, sans effet sur la 4e), de 5e (divcrit, parenth) et
  de 6e. 6e, 5e, 4e (hors correctif volcone ci-dessous), lycée et toutes les classes suisses : inchangés.
- Entrées VARX `f.fr = [9]`, `f.co = []`, `f.only` ; questions `q.fr = [9]` ; `PRETFR3` = **57 notions** (tout le catalogue
  courant de 3e) ; TECH / COMPS de 3e par accesseurs ; UPFR[9] retiré pour ces notions (niveaux propres).
- Filtre de 3e (`okId`) : texte hors programme (quartiles, inéquations, vecteurs, ∩ / ∪, arbres pondérés, racine cubique,
  a√b, tableau de variations, composée, tangente à un cercle, systèmes) et `horsCO` du profil 3e (HORS_FR, lieux suisses).
  Vocabulaire : « simplifiée au maximum » (4e, 5e) → « irréductible » ; « pente » → « coefficient directeur » (affine,
  tabval, linfn, modaff).
- **Catalogue** : `FR_HIDE[9]` retire de la 3e **cercthales** (tangente, cercle de Thalès), **milieux** (droite des milieux),
  **ineq1** (inéquations) — absents du programme 2020 — et **vecgeo** (vecteurs : programme 2026 de 3e). **ratio gardé** :
  « Notion de ratio » figure au programme du cycle 4 de 2020 (thème B).
- **Libellés de 3e** (`labelG[9]`, fr_couv.js) : lectgraph « Lire un graphique : images, antécédents », proba2 « Probabilités :
  contraire, deux épreuves », simil « Triangles semblables, homothéties », diagr « Histogrammes, diagrammes et moyennes »,
  repere « Se repérer dans le plan, dans un pavé droit, sur une sphère », eq2fact « Équations x² = a, factoriser pour
  résoudre », idrem « Développer (a + b)(a − b), (a + b)², (a − b)² », solides « Solides : éléments, patrons, sections planes ».
- **Jour J** : `JJ_REF_FR = [6, 7, 8, 9]` ; une ligne par attendu de 3e. REF_FR (`tools/france_couverture.py`, `tools/ref_fr.py`) :
  EG.03 → repere (sphère) ; DP.04 + proba2 ; PF.03 → prop, thales, simil ; PF.05–07 + tabval, lectgraph ; NC.05 saisissable
  (décomposition, formes « decomp3 ») ; NC.07 complet (n'est plus « partiel ») ; PI.07 non saisissable. **40 attendus
  saisissables, 40 avec une question** ; 13 non saisissables (EG.04, EG.06, EG.08, PI.01–10).
- **Défis (niveau 4)** : les défis existants restent ; ceux de **fimg** (composée f(f(x)), forme canonique) et de **lectgraph**
  (inéquations lues sur un graphique) ne sont plus servis en 3e (HORS_FR, 3e seulement par `Engine.curProf`) : la notion passe
  au niveau 3.
- **4e (rapport fr4, « Reste »)** : les défis de **volcone** qui parlent de boule ou de sphère ne sont plus servis en 4e
  (HORS_FR volcone, avant la 3e) : il reste le défi « tas ».

## Notions (57) : chaque niveau ≥ 3 techniques et ≥ 4 formes (sonde 40 tirages, contrôle permanent)
| Groupe | Notions | Formes de 3e (nouvelles en gras) |
|---|---|---|
| Nombres (NC.01–07) | puiss, fracops, premiers, divcrit, fracsimp, rac, scicalc, sci, fracadd, relrep, pow9, automat, autodnb | **8 × 8 × 8 = 8ⁿ, 1/(3⁵) = 3⁻⁵, 0,3⁵, 5⁵/5⁸ = 5⁻³**, exposants négatifs (formes 3e existantes) ; **balle qui rebondit** ; **décomposer 306, 2 310 (plus grand facteur, exposant, facteurs différents)**, **ampoules / bus et tramway (plus petit multiple commun)**, **engrenages**, **bouquets** ; **rendre 238/56 irréductible** ; **côté d'un carré d'aire 17 cm² au millimètre**, √(a + b) ≠ √a + √b, aires égales ; **bactéries qui doublent** ; a² − b² en calcul mental |
| Calcul littéral (NC.08–12) | parenth, distrib, factor, idrem, reduire, eq1, eq2, eq2fact, probeq, litelab, progcalc, structexpr, valnum | opposé d'une expression, crochets ; double distributivité, différence de produits ; x² − 64, 4x² − 49, facteur commun entre parenthèses ; (a + b)(a − b), (a ± b)² ; 5(7 − 2,2x) = 9 − 6x, x² qui s'éliminent ; produit nul, x² = a ; **récupérateur d'eau de pluie rentable** ; **A(x) = x(15 − x)** |
| Données, fonctions (DP, PF) | diagr, quartiles, statfreq, proba, proba2, fimg, tabval, lectgraph, affine, linfn, modaff, pctvar, prop, ratio | **histogrammes (au moins, moins que, fréquence, hauteur d'un rectangle, effectif manquant, %)** ; étendue ; **deux enfants (au moins une fille)**, **urne avec remise (tableau à double entrée)**, **fréquences qui se stabilisent (10 000 lancers ; peu de lancers ; prévoir)** ; **g(3) = 15 : image / antécédent**, **antécédent de 10 par f(x) = −3x − 4 (fraction)**, **antécédents de 0 par (3x + 6)(x − 9)**, **aire A(x) d'un rectangle de périmètre donné** ; **signes de a et b d'après l'allure de la droite** ; **linéarité** ; **bougie qui diminue** ; **× 0,85 = − 15 %**, **prix avant une hausse** ; **périmètre proportionnel au rayon, aire non proportionnelle au côté** ; ratio (formes existantes) |
| Grandeurs, géométrie (GM, EG) | volcone, volcomp, gquot, ucomp, solides, repere, rotation, simil, agrand, echelle, trigo, thales, thalesrec, pyth, cos4e, thales4e | boule, demi-boule, sections ; **pavé évidé**, **boîte de trois boules (espace libre)** ; **débit d'un robinet, d'un fleuve en litres** ; **distance parcourue pendant le temps de réaction (80 km/h)** ; **sections planes (nature)** ; **latitude, longitude : hémisphère, écart de latitude, distance le long d'un méridien** ; **rotation : polygone régulier, longueurs / angles / aires conservés, rosace, triangle équilatéral** (sans coordonnées) ; homothéties (rapport négatif, aires × k²), sans coordonnées ; **quel rapport vaut cos B̂, sin B̂, tan B̂** ; Thalès papillon et réciproque |

Reprises pures de la 4e (niveau 1 de 3e = niveau 2 de 4e, niveaux 2 et 3 = niveau 3 de 4e) : fracadd, valnum, pow9, relrep,
pct, sci, pyth, reduire, echelle, statfreq, progcalc, structexpr, cos4e, thales4e, agrand.

## Tests (sources du dernier commit, docs/ reconstruit, non commité)
- `tests/separation.js` : contrôle permanent de 3e (formes de 3e jamais servies en CH 9e, 11e, 1re, MP 1re, FR 6e, 5e, 4e,
  2nde ; en 3e ≥ 3 techniques et ≥ 4 formes par niveau, rien hors du morceau, rien hors programme de 3e, pas de « simplifiée
  au maximum », tout le catalogue dans le morceau, FR_HIDE[9] absent de la 3e, ineq1 encore en 2nde, Jour J complet, défis
  fimg / lectgraph hors programme non servis en 3e, défi de volcone sans boule en 4e).
- separation, france, ref_fr, corrige_valeur#jeu=fr, questions#section=qcm, poids : verts ; `tools/poids.py ordre` : voir ETAT ;
  `tools/test_nom.py` vert.
- Poids : **3e FR 1700 Ko** (clé FR3 ; plafond **fr9 1703**, nouveau) ; les autres classes inchangées (4e 1676, Tle 1984,
  nouvel élève 703).
- Sondes non commitées : `tests/_frg.html#g=9`, `tests/_fr3pool.html` (réserve des formes par notion × niveau), `tests/_t4.html`
  (TECH4), `tests/_def34.html#g=9` / `#g=8` (défis hors programme), `tests/_fr3codes.html`, `tests/_cap_fr3.html`.

## Planche 360 px
`~/Projets/5min2maths-presentation/controle/fr3/index.html` : 171 captures, une par notion × niveau.

## À décider (enseignant)
1. cercthales, milieux, ineq1, vecgeo retirés du catalogue de 3e cette année (programme 2020 ; vecteurs en 2028) : d'accord ?
2. **ratio** : gardé en 3e (au programme 2020, thème B). La 4e l'a retiré le 04.12 en le croyant « programme 2026 » : le remettre
   en 4e aussi ?
3. Rotation et homothétie sans coordonnées (définition ponctuelle hors programme) ; aire de la sphère retirée (seul le volume
   de la boule est au programme) : d'accord ?
4. Défis de fimg et lectgraph écartés en 3e (pas de défi pour ces deux notions) : d'accord, ou écrire des défis de 3e ?

## Reste à faire
- Défis de 4e signalés par la sonde `_def34.html#g=8` (non traités, hors mission) : lectgraph (inéquations avec f(x)),
  fracconv (« irréductible »), puiss (puissances de base ≠ 10 d'exposant négatif), distrib / progcalc / structexpr / automat
  (double distributivité, (a + b)²), quartiles (corrigé qui cite l'étendue).
- Défis propres à la 3e pour fimg et lectgraph (images, antécédents, lecture graphique, type brevet).
- Figures : histogramme dessiné (aujourd'hui tableau des classes), globe (latitude, longitude), rotation d'un polygone.
- Leçons des notions de 3e écrites à la suisse (« pente », « zéros ») à relire pour la 3e.
- À la rentrée 2028, basculer la 3e sur le programme 2026 (vecteurs, etc.).
