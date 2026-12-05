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

## Tle (FAIT : référentiel ; PAS FAIT : formes propres)

- **Erreur corrigée** : REF_FR mettait la Tle sur le programme 2026 ; elle est désormais sur le **programme 2019** (BO spécial
  n° 8 du 25.07.2019), en vigueur en 2026-2027. `tools/referentiels_fr.py` : nouveau `parse_lycee_2019` ; 52 items (AG 16,
  AN 25, SP 7, AP 4). Le JSON ne change que pour la Tle (vérifié).
- Le programme 2019 n'a pas les deux items « représentation graphique de sin / cos » et « parité, périodicité » : codes AN
  décalés de 2 après AN.14 ; MAP de `france_couverture.py` et commentaires (fr_fin.js, fr_tle.js, ch4c_ana.js) réalignés.
  REF Tle : 52 items, 41 entraînés, 11 hors saisie (Python, etc.).
- Pas fait (manque de temps) : niveaux propres de Tle (`fr12`), retrait des limites de polynôme en un point fini, Jour J de Tle.
- Maths complémentaires / expertes : hors périmètre (non traitées, non prévues).

## Tests

- `run_tests.sh separation frplace ref_fr fr2nde corrige_valeur#jeu=frl questions#section=qcm trous poids` : verts (frplace :
  « met en évidence » corrigé ; ref_fr : 565 items, Tle 52 ; questions#section=qcm rouge une fois (rotation de la grille CH 11e,
  aléatoire), vert à la relance et sur master). `--rapide` : 34 pages, aucun échec. `tools/test_nom.py` : ok.
- france.html : seul rouge, « modaff-2-4 » (voir plus bas), déjà rouge sur master.

## Poids (gzip, tools/poids.py taille)

- Avant → après : fr11 (1re FR) 2006 → 2026 Ko (+20, morceau fr11) ; nouvel élève 717, 9e 1109, 10e 1325, 11e 1429, 1re Collège
  1534, fr10 2036, fr12 2006 : inchangés.
- `tests/poids.html` : seul ajout, plafond fr11 = 2028 (mesure + 2). Aucun autre plafond relevé.

## À soumettre à l'enseignant

1. FR_HIDE[11] : 9 notions de 2nde ou doublons retirées du catalogue de 1re (liste ci-dessus).
2. Automatismes de 1re rangés dans un chapitre « Automatismes » (au lieu de « 2nde · … »).
3. Perpendiculaires par m × m′ = −1 exclues en 1re (hors programme : orthogonalité par produit scalaire).
4. Bernoulli : n ≤ 4, « exactement k succès » en comptant les chemins (pas de coefficient binomial).
5. « pente » → « coefficient directeur » dans les questions de droites de 1re.
6. Tle sur le programme 2019 : 2 items de trigo en moins dans « Mes compétences ».

## Constat hors périmètre

- `tests/france.html` (section france) : « profil CH modifié : modaff-2-4 » — finalize retire une étape du pas à pas en profil CH
  11e ; **déjà présent sur master (9ca20dc)**, pas lié à ce travail. À voir (/entretien ou /contenu suisse).
