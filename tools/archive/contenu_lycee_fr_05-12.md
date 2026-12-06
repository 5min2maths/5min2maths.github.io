# /contenu 05.12 nuit — 1re et Tle françaises (branche agent/contenu)

Décision de l'enseignant (05.12, 22 h 40) : « fais 1re et terminale, go ». France toujours FERMÉE au public (aperçu …/#france).

## 1re spécialité « prête pour le test » (FAIT)

- Morceau `fr11` à la fin de `src/fr_act.js` (marqueur `// @paquet fr11`), chargé seulement par la clé FR11 (= lycée français +
  fr11, profil France 1re) : jamais dans le premier chargement suisse ni en 2nde / Tle.
- Mécanique de la 2nde reprise : niveaux propres (`VARX`, `f.fr = [11]`, `f.co = []`), `PRETFR11`, `TECH11` / `COMPS11` (accesseurs
  actifs pour un profil FR 1re seulement), `NOFR11`, plus de niveau minimal relevé (`UPFR[11]`).
- Catalogue de 1re : 42 notions, toutes au standard (sonde : ≥ 4 formes et ≥ 3 techniques par niveau, aucune sous le seuil).
  - Automatismes (12, rangés au chapitre « Automatismes » par `FR_THEME_G[11]`, nouveau crochet de `Engine.themeKey`) : tauxevol,
    eq2, affzero, distrib, idrem, factor, lectgraph, tabvar, droites, stats, quartiles, probcond.
  - Second degré (8) : eq2disc, eq2fact, f2, f2formes, inter (+ forme « nb-communs »), ineq2, trinfact, optim.
  - Suites (4) : suitedef, suitearith, suitegeo, suitesomme.
  - Dérivation (9) : tauxvar, nbderive, derivref (+ inverse-valeur, racine-valeur, xn-negatif), derivregles, derivprodquot,
    tangente, variations, optimderiv, posrelc.
  - Exponentielle (2) : expfn (+ exp-kt), expderiv (+ modele-valeur). Trigonométrie : trigrad.
  - Géométrie (3) : pscal, droitenorm, **cercle** (notion nouvelle, 12 formes : rayon, centre, équation, point sur le cercle,
    développée, centre par complétion des carrés, diamètre, intersection avec une droite parallèle à un axe, nature, position).
  - Probabilités (3) : probarbre (+ arbre de Bernoulli n ≤ 4 : tous, aucun, au moins un, exactement k en comptant les chemins ;
    contextes à probabilités vraisemblables), condbayes (reprend les formes de probtot), vaesp (reprend celles de varalea).
- Retirées du catalogue de 1re (`FR_HIDE[11]`) : pct, puiss, fracops, fimg, ineq1, compdiff (2nde), pctvar (doublon de tauxevol),
  probtot (→ condbayes), varalea (→ vaesp).
- Filtre `HORS11` (ln, primitives, intégrales, racine cubique, binomiale, dérivées de sin / cos, exposants fractionnaires) et
  formes de perpendiculaires par m × m′ = −1 exclues (en 1re : produit scalaire, vecteur normal).
- Vocabulaire : « pente » → « coefficient directeur » dans les formes de droites de 1re ; FR_WORDS : « on met en évidence » sans
  complément → « on factorise » (curriculum.js, profils FR seulement ; le vocabulaire suisse ne change pas).
- Jour J par grand thème (qcm.js `JJ_REF_FR` + 11) : toutes les capacités rattachées (REF_FR 1re : 60 items, 59 entraînés).
- Référentiel : `tools/france_couverture.py` (MAP de 1re) et `tools/ref_fr.py` (SAISIR) ; étalons dans `tools/niveau_fr1re.md`.
- Tests : `tests/separation.js` (profil FR 1re ; bloc f11 : standard par niveau, catalogue ⊂ PRETFR11, Jour J, formes de 1re
  jamais servies en Suisse ni en 2nde / Tle).

## Tle (référentiel corrigé, puis Tle « prête pour le test » après « ok aux 6, fais la terminale »)

- **Erreur corrigée** : REF_FR mettait la Tle sur le programme 2026 ; elle est désormais sur le **programme 2019** (BO spécial
  n° 8 du 25.07.2019), en vigueur en 2026-2027. `tools/referentiels_fr.py` : nouveau `parse_lycee_2019` ; 52 items (AG 16,
  AN 25, SP 7, AP 4). Le JSON ne change que pour la Tle (vérifié). Les 2 items « représentation graphique de sin / cos » et
  « parité, périodicité » n'existent pas en 2019 : codes AN décalés de 2 après AN.14, MAP et commentaires réalignés.
- **Morceau `fr12`** de fr_act.js (clé FR12 = lycée français + fr12, Tle seule) : même mécanique que la 1re (VARX f.fr = [12],
  PRETFR12, TECH12 / COMPS12, NOFR12). 34 notions, toutes au standard (≥ 4 formes et ≥ 3 techniques par niveau) :
  - suites, limites, continuité : suitelim, recurrence, limites, limitinf, asymptotes, continuite, tvi, compo ;
  - dérivation, ln, trigonométrie : derivcomp, derivseconde, etudefct, lnfr, lnexp, etudelnexp, croissance, trigfr ;
  - primitives, intégrales : primitives, eqdiff, integrale, aireint, intparties, intmaj, suiteint ;
  - espace : vect3d, colin, droite3d, plans, posrel, pscal3d, distances ;
  - dénombrement, probabilités : denombr, combi, binomiale (reprend les formes de binom), sommeva.
  Formes existantes reprises par leur ctx ; un niveau qui n'avait que 3 formes est complété par une forme d'un niveau voisin
  (choix automatique d'une technique manquante). Formes nouvelles : limites « reference-inf » (k/(x − a) à droite / à gauche,
  (x − a)² : +∞ ou −∞, choix numéroté) et « reference-somme » (a + b/x, a + b e⁻ˣ, a + b/√x en +∞).
- **Limites de polynôme en un point fini retirées en Tle** : HORS_FR accepte une 3e borne (première classe où la forme n'est
  plus permise ; src/engine.js) ; règle `limites` : polynome et rationnelle-directe (quotient défini : la limite est la
  valeur) retirées à partir de la Tle, toujours servies en Suisse (testé dans les deux sens).
- **Jour J de Tle** (`JJ_REF_FR` + 12) par capacité du référentiel 2019 : 48 items sur 52 entraînés (les 4 hors saisie = listes
  en Python) ; 7 capacités rattachées cette nuit (AG.03, AG.09, AN.07, AN.08, AN.09, SP.04, SP.05).
- Pas d'automatismes en Tle 2019 (pas de liste officielle) : rien à ranger en « Automatismes ».
- Maths complémentaires / expertes : hors périmètre (filtre HORS12 : matrices, complexes, congruences).
- Tests : bloc Tle de `tests/separation.js`. Étalons : `tools/niveau_frtle.md`.

### 06.12 : formes propres, plus d'emprunt (décision de l'enseignant sur la décision n° 4)

- Les 83 emprunts à un niveau voisin sont retirés : chaque niveau ne sert plus que ses propres formes (au moins 3).
- Niveaux qui avaient moins de 3 formes propres → formes nouvelles (standard complet : pas à pas, pièges vérifiés, ctx,
  technique) :
  - limites@1 (2 formes propres après le retrait des limites en un point fini) → reference-inf (k/(x − a) à droite ou à
    gauche, (x − a)² : choix +∞ / −∞ / 0 / k), reference-somme (a + b/x, a + b e⁻ˣ, a + b/√x en +∞) ;
  - limitinf@3 (2) → comparaison-cos (lim (ax + b cos x)/(cx + d) en +∞ : encadrement du cosinus, gendarmes) ;
  - asymptotes@3 (2) → parametres-asymptotes (f(x) = (ax + b)/(x + k) : asymptotes et f(0) donnés, retrouver b) ;
  - etudefct@3 (2) → cout-moyen (coût moyen C(x) = ax + c + b/x : dérivée, minimum).
- Test (separation, bloc Tle) : au moins 3 formes propres par niveau, chacune rattachée à une technique ; le seuil de
  « 3 techniques par niveau » est abandonné en Tle (il n'était atteint que par les emprunts).
- Poids : fr12 2019 Ko après la fusion de master (plafond 2020, inchangé, non dépassé).

### Décisions de Tle : VALIDÉES par l'enseignant (06.12), n° 4 remplacée par les formes propres ci-dessus

### (pour mémoire) décisions soumises le 05.12

1. binom retirée du catalogue de Tle, ses formes fusionnées dans binomiale (deux notions avaient le même intitulé).
2. En plus des limites de polynôme, la limite d'un quotient défini en un point fini (« rationnelle-directe », même enjeu :
   la limite est la valeur) est retirée en Tle.
3. Formes 0/0 en un point fini (factorisation, quantité conjuguée) gardées en Tle (niveaux 2–3) : peu présentes dans le
   programme 2019, mais classiques en devoir (lien avec le nombre dérivé).
4. Niveaux complétés par une forme d'un niveau voisin quand une notion n'avait que 3 formes à ce niveau (au lieu d'écrire
   une forme nouvelle) : à juger à l'usage, priorité aux signaux des élèves.
5. Composition de fonctions (compo) gardée au catalogue de Tle (composée, chapitre dérivation).

## Tests

- `run_tests.sh separation frplace ref_fr fr2nde corrige_valeur#jeu=frl questions#section=qcm trous poids` : verts (frplace :
  « met en évidence » corrigé ; ref_fr : 565 items, Tle 52 ; questions#section=qcm rouge une fois (rotation de la grille CH 11e,
  aléatoire), vert à la relance et sur master). `--rapide` : 34 pages, aucun échec. `tools/test_nom.py` : ok.
- france.html : « modaff-2-4 » (voir plus bas), corrigé sur master.

- **Tle** : `run_tests.sh separation ref_fr frplace fr2nde corrige_valeur#jeu=frl trous poids` : verts (8 pages écrites) après
  un seul rouge corrigé (poids : 4e France 1705 > 1704, code commun → plafond fr8 relevé de 1 Ko) ; `--rapide` : 34 pages,
  aucun échec ; `tools/test_nom.py` : ok.

## Poids (gzip, tools/poids.py taille)

- Tle : fr12 2006 → 2018 Ko (+12, morceau fr12) ; plafond fr12 2006 → 2020 (mesure + 2). 4e France 1704 → 1705 (code commun :
  chargeur FR12, HORS_FR à 3e borne, Jour J de Tle) : plafond fr8 relevé de 1 Ko, strict nécessaire. Autres classes inchangées.

- Avant → après : fr11 (1re FR) 2006 → 2026 Ko (+20, morceau fr11) ; nouvel élève 717, 9e 1109, 10e 1325, 11e 1429, 1re Collège
  1534, fr10 2036, fr12 2006 : inchangés.
- `tests/poids.html` : seul ajout, plafond fr11 = 2028 (mesure + 2). Aucun autre plafond relevé.

## Décisions de 1re : VALIDÉES par l'enseignant (05.12 nuit, « ok aux 6, fais la terminale »)

1. FR_HIDE[11] : 9 notions de 2nde ou doublons retirées du catalogue de 1re (liste ci-dessus).
2. Automatismes de 1re rangés dans un chapitre « Automatismes » (au lieu de « 2nde · … »).
3. Perpendiculaires par m × m′ = −1 exclues en 1re (hors programme : orthogonalité par produit scalaire).
4. Bernoulli : n ≤ 4, « exactement k succès » en comptant les chemins (pas de coefficient binomial).
5. « pente » → « coefficient directeur » dans les questions de droites de 1re.
6. Tle sur le programme 2019 : 2 items de trigo en moins dans « Mes compétences ».

## Constat hors périmètre

- `tests/france.html` (section france) : « profil CH modifié : modaff-2-4 » : corrigé sur master (f59c694, le test admet le seul
  écart guideRedit), sans lien avec ce travail.
