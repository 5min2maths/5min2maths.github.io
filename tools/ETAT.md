# Pépite² (ex-5min2maths) — où on en est

Fichier d'état unique (journée ménage du 28.11). **On le met à jour au lieu de créer un rapport daté.**
Les rapports datés des agents vont dans `tools/archive/`, et l'essentiel en est reporté ici.
La vision à long terme reste dans `ROADMAP.md` (local, hors dépôt).

Dernière mise à jour : 11.12.2026 matin (agent /contenu, N3 c : fin du N3 de 9e, sysgraph 1re, N1 mâchés) ; avant : 11.12.2026 matin (agent /contenu, N3 de 9e durci, suite) ; avant : 11.12.2026 nuit (agent /entretien, defis.js par classe) ; avant : 11.12.2026 nuit (agent /contenu, N3 de 9e et 10e durci) ; avant : 11.12.2026 nuit (agent /entretien, sonde de difficulté v2, plusdefi, poids) ; avant : 11.12.2026 nuit (agent /contenu, intégration difficulté + formes, branche agent/integration) ; avant : 11.12.2026 nuit (agent /contenu, formes des « Je sais… » de 9e et 10e) ; avant : 11.12.2026 nuit (agent /contenu, difficulté des niveaux 1–3) ; avant : 10.12.2026 nuit (agent /contenu, lecture critique ch. 5 de 11e) ; avant : 10.12.2026 (agent /contenu, lignes « bientôt » de France) ; avant : 10.12.2026 (agent /contenu, lignes « bientôt » suisses) ; avant : 10.12.2026 (agent /entretien, allègement 3e–4e Collège, plafond France) ; avant : 09.12.2026 soir (agent /entretien, chapitres à la demande France) ; avant : 09.12.2026 (agent /contenu, 11FA2.01/.04/.05) ; avant : 09.12.2026 (agent /app, « Je sais… » dans l'app) ; avant : 09.12.2026 (agent /contenu, maquettes « Je sais… ») ; avant : 09.12.2026 (agent /app, « Ma progression ») ; avant : 09.12.2026 (agent /contenu, découpage des chapitres) ; avant : 08.12.2026 soir (agent /app, lot du 09.12) ; avant : 08.12.2026 soir (agent /contenu, faibles : diagnostic de la simulation) ; avant : 08.12.2026 soir (agent /app, commentaires du 08.12 : trigonométrie, filon) ; avant : 08.12.2026 soir (agent /contenu, niveau 2nde FR) ; avant : 08.12.2026 soir (agent /contenu, commentaires des testeurs et restes) ; avant : 08.12.2026 après-midi (agent /entretien, chapitres à la demande 2, minéraux fusionnés) ; avant : 08.12.2026 (agent /app, décisions de la 2e série) ; avant : 08.12.2026 (agent /entretien, chapitres à la demande) ; avant : 08.12.2026 (agent /contenu, compétences France collège) ; avant : 07.12.2026 nuit (agent /contenu, points 4–7) ; avant : 07.12.2026 soir (agent /entretien, découpage France par classe) ; avant : 07.12.2026 (agent /contenu, compétences suisses phase 1) ; avant : 07.12.2026 nuit (agent /entretien, poids France) ; avant : 07.12.2026 soir (agent /contenu, chantier moteur) ; avant : 07.12.2026 soir (agent /contenu, décisions collège FR) ; avant : 06.12.2026 (agent /app, visualisations lot 5, non fusionné ; avant, fusion : agent /contenu — Tle FR formes propres, tests rouges ref_co / recalcul_frl, lecteur critique ch. 3 de 11e ; agent /app — visualisations lot 4 et branchements France ; session principale — affiner le chapitre par exercices types) ; avant : 05.12.2026 soir (agent /app, huit visualisations validées) ; avant : 05.12.2026 après-midi (agent /contenu, lecteur critique ch. 2 de 11e) ;
Dernière mise à jour : 05.12.2026 (agent /contenu, robustesse 2 : indices par variante, pas à pas d'une étape, leçons partielles, signaux du 05.12) ; avant : voir les lignes suivantes


## 11.12 après-midi — /contenu GRILLE N1–N3 en 10e CO puis 2e Collège (branche agent/difficulte-10-2c = master 66a424b + commits, NON fusionnée, non publiée) ; rapport `archive/contenu_difficulte_10e_2c_11-12.md`
**Fait** : 10e, 32 notions recomposées (grille10, riche_10.js) ; 2e, 23 notions (grille13, riche_2c.js) : formes déplacées entre niveaux, N1 guidés neufs, N3 sans QCM, figures retirées au N3 de géométrie (aucune ajoutée).
**Mesure** (sonde) : 10e conformes 6 → 12 / 34, N3 avec figure 19 → 0 ; 2e conformes 6 → 9 / 34, N3 avec figure 5 → 0. Planche `controle/difficulte_10e_2c_11-12/` (index = 10e, 2c.html).
**Tests** : suite complète verte sauf plusdefi 2e (+37 pour un seuil de +40, élève simulé changé ; seuil non touché).
**À décider** : plusdefi 2e (accepter ou adapter le test) ; pythfig N1 avec diag-face sans figure ; anciens N3 sans étape « plan ».

## 11.12 après-midi — /contenu FIGURES 3e–4e COLLÈGE (branche agent/figures = master a59fb6c + commits, NON fusionnée, non publiée) ; rapport `archive/contenu_figures3e4e_11-12.md`
**Fait** : repère de l'espace R3FIG (ch3c_geo.js, paquet 14) sur 28 formes N1–N2 d'analytique de 3e ; repère du plan FIG2D + flèches de FIG.plot (translin, bases, hauteur/médiatrice) ; geoesp N1 aux données sur la figure, méthode retirée ; N3 de géométrie sans figure en 3e et 4e (registres 14o/15o). Jamais un point calculé dessiné.
**Mesure** (figures_couv, analytique à part) : 3e 0 → 35/56 formes N1–N2 avec figure (21 sans figure utile, 0 à juger) ; 4e geoesp 6/6 + 6/6, N3 avec figure 4 → 0, analytique 0 → 7/19 (12 sans figure utile). Pages ciblées vertes ; suite complète : 2 échecs hors lot (plusdefi, rouge aussi sur master ; parcours nickel10_ch7, vert relancé seul). Planche `controle/figures_3e4e_11-12/` (57 formes, avant / après).
**À décider** : liste SANS_UTILE (34 formes jugées sans figure utile) ; posrel droite-plan et translin colonnes sans figure ; geoesp N1 à deux étapes (diag-pave, vol-pyr-apotheme) ; coordonnées sur les figures d'analytique ou pas. 10e (point 7) non traité.

## 11.12 matin — /contenu N3 c : FIN DU N3 DE 9e, SYSGRAPH 1re, N1 MÂCHÉS (branche agent/contenu-n3c = agent/contenu-n3b + commits, NON fusionnée, non publiée) ; rapport `archive/contenu_n3c_11-12.md`
**Fait** : 9e ensco (reste en 9e, ℕ ℤ ℚ sans ℝ), fctlec, litelab, decprob : N3 neufs (entiers-entre, compte-calculs, stabilite,
periodique-fraction ; variation-totale, coef-inverse, tarif-lu ; pave-total, allee, programme-expr, sortie ; carte, plein,
rendu-inverse, epargne). N1 « mâchés » (règle du 11.12) : ensco, fctlec (figure + question d'une ligne), decarr, valnum,
utemps, decread ; formes déplacées N1 → N2 listées au rapport. 1re Collège seule : sysgraph (N1 lecture-1, verif-point,
nb-sol ; N3 param-carre, lue-calculee). Décisions structurelles appliquées aux formes écrites : N3 sans QCM, 1re étape du
N3 = plan, N1 à une étape. Bug évité : « (sans réduire) » dans l'énoncé déclenche exprForm (moteur) et impose la forme
réduite → énoncés reformulés « (tu peux laisser les parenthèses) ». **Poids** (plafonds inchangés) : 9e à 24 Ko de marge
après les 3 lots → allégé (formes en surnombre retirées) : marge 9e 25 Ko (1'108 Ko gzip ; 24 Ko avant allègement).
**Sonde** CH9 : conformes 5 → 10 / 49, montent 18 → 22, accord N3 19 → 24 % ; ensco, fctlec, litelab, decprob, utemps conformes (N3 estimés 2,4–2,9) ; decread, decarr, valnum encore « à revoir » (N1 estimés 1,6–2,7, sonde prudente sur les décimaux). CH12 : 10 / 42 inchangé, sysgraph conforme (1,8 / 2,1 / 2,4 → 1,4 / 1,9 / 2,5). MUST 9e difficulté 5/49 → 10/49. **Pages** : poids, ref_co, ref_matu, difficulte, suisse, vraisemblance, guides, variete_niveaux, robustesse, corrige_valeur (co), enonces, riche910, revues_eleves, defis9 vertes. **Planche** : controle/difficulte_n3c_11-12/ (index.html 9e, 1c.html). **Suite complète** (124 pages, une fois) : 2 échecs corrigés ensuite (entiers-entre `\ldots` hors formule ; plusdefi 9e : graines 7–9 ajoutées, les graines 2–6 finissent au plancher depuis les N1 mâchés).
**À voir** : N3 anciens en QCM (litelab erreur-ecriture, suite-expression) ; N3 anciens sans étape « plan » ; numer, ordgr,
utemps (N1 à deux étapes) non traités.

Dernière mise à jour : 11.12.2026 matin (agent /contenu, N1 mâché 11e) ; avant : 11.12.2026 matin (agent /contenu, N3 de 9e durci, suite) ; avant : 11.12.2026 nuit (agent /entretien, defis.js par classe) ; avant : 11.12.2026 nuit (agent /contenu, N3 de 9e et 10e durci) ; avant : 11.12.2026 nuit (agent /entretien, sonde de difficulté v2, plusdefi, poids) ; avant : 11.12.2026 nuit (agent /contenu, intégration difficulté + formes, branche agent/integration) ; avant : 11.12.2026 nuit (agent /contenu, formes des « Je sais… » de 9e et 10e) ; avant : 11.12.2026 nuit (agent /contenu, difficulté des niveaux 1–3) ; avant : 10.12.2026 nuit (agent /contenu, lecture critique ch. 5 de 11e) ; avant : 10.12.2026 (agent /contenu, lignes « bientôt » de France) ; avant : 10.12.2026 (agent /contenu, lignes « bientôt » suisses) ; avant : 10.12.2026 (agent /entretien, allègement 3e–4e Collège, plafond France) ; avant : 09.12.2026 soir (agent /entretien, chapitres à la demande France) ; avant : 09.12.2026 (agent /contenu, 11FA2.01/.04/.05) ; avant : 09.12.2026 (agent /app, « Je sais… » dans l'app) ; avant : 09.12.2026 (agent /contenu, maquettes « Je sais… ») ; avant : 09.12.2026 (agent /app, « Ma progression ») ; avant : 09.12.2026 (agent /contenu, découpage des chapitres) ; avant : 08.12.2026 soir (agent /app, lot du 09.12) ; avant : 08.12.2026 soir (agent /contenu, faibles : diagnostic de la simulation) ; avant : 08.12.2026 soir (agent /app, commentaires du 08.12 : trigonométrie, filon) ; avant : 08.12.2026 soir (agent /contenu, niveau 2nde FR) ; avant : 08.12.2026 soir (agent /contenu, commentaires des testeurs et restes) ; avant : 08.12.2026 après-midi (agent /entretien, chapitres à la demande 2, minéraux fusionnés) ; avant : 08.12.2026 (agent /app, décisions de la 2e série) ; avant : 08.12.2026 (agent /entretien, chapitres à la demande) ; avant : 08.12.2026 (agent /contenu, compétences France collège) ; avant : 07.12.2026 nuit (agent /contenu, points 4–7) ; avant : 07.12.2026 soir (agent /entretien, découpage France par classe) ; avant : 07.12.2026 (agent /contenu, compétences suisses phase 1) ; avant : 07.12.2026 nuit (agent /entretien, poids France) ; avant : 07.12.2026 soir (agent /contenu, chantier moteur) ; avant : 07.12.2026 soir (agent /contenu, décisions collège FR) ; avant : 06.12.2026 (agent /app, visualisations lot 5, non fusionné ; avant, fusion : agent /contenu — Tle FR formes propres, tests rouges ref_co / recalcul_frl, lecteur critique ch. 3 de 11e ; agent /app — visualisations lot 4 et branchements France ; session principale — affiner le chapitre par exercices types) ; avant : 05.12.2026 soir (agent /app, huit visualisations validées) ; avant : 05.12.2026 après-midi (agent /contenu, lecteur critique ch. 2 de 11e) ;
Dernière mise à jour : 05.12.2026 (agent /contenu, robustesse 2 : indices par variante, pas à pas d'une étape, leçons partielles, signaux du 05.12) ; avant : voir les lignes suivantes


## 11.12 matin — /contenu « N1 MÂCHÉ » 11e CO (branche agent/n1-mache = master 87c8c4c + 8 commits, NON fusionnée, non publiée) ; rapport `archive/contenu_n1mache_11-12.md`

- Décision structurelle 1 (commit séparé 8332e3c) : ref_co / ref_matu, ≥ 4 formes par niveau, ≥ 3 techniques sur la notion entière.
- 42 notions de 11e recomposées selon la grille : 11C05 d'abord, volcone (revol-diametre au N2), simil, puis nombres, Pythagore,
  repère 3D, grandeurs, fonctions, probabilités, Thalès, angles, cercle de Thalès, équations, systèmes (système donné au N1).
  N3 : plus de figure (40 → 0 formes) ni de QCM dans les notions traitées. Profil 11college seulement ; tools/ref_co.py intact.
- Sonde heuristique quasi inchangée (8/30 conformes) : elle ne voit pas « données mâchées » ; le juge est la planche
  `controle/n1mache_11e_11-12/` (avant / après, OK / À revoir).
- À décider : figure de solide composé pour volcomp N1 (absente de figures.js) ; pythrec N1 sans figure ; libellés COMPS par niveau.

## 11.12 matin — /contenu N3 DE 9e DURCI, SUITE (branche agent/contenu-n3b = agent/entretien-defis + 3 commits, NON fusionnée, non publiée) ; rapport `archive/contenu_n3b_11-12.md`
**Fait** : 9e, 20 notions de plus au niveau 3 de la grille (39 / 49 avec la nuit) : decdiv, dec10, decmul, decadd, isom, symetries,
agrand, diagr, uvol, volpave, fracrep, ulong, fracper, reladd, deccomp, prio, aire3, pow9, fracconv, fracadd (41 N3 neufs :
problèmes inverses, plusieurs étapes, énoncés à comprendre ; formes légères rendues au N2) ; 10e repere, rotation (6 / 34).
DIFF_EXP, suisse_ref, FORMES9/10 à jour. **Poids** (plafonds inchangés) : 9e 1'097 Ko gzip, marge 36 Ko ; 10e 1'290, marge 58 Ko.
**Sonde** : N3 estimé des 20 notions 1,94 → 2,06 ; 9e montent 17 → 18 / 49 (conformes 6 → 5, bruit N1–N2) ; 10e inchangée ;
must « Je sais… » 9e 59/59, 10e 82/82. **Suite complète** : 124 pages, aucun échec (poids ordre compris). **Planche** : controle/difficulte_9e_n3b_11-12/ (index.html 9e : avant / après + un
tirage par forme neuve avec réponse ; 10e.html).
**À décider** : (1) 10 notions de 9e restantes (decread, decarr, numer, ordgr, valnum, utemps : N3 déjà ≈ 2,5, défaut au N1 ;
litelab, decprob, fctlec ; ensco = notion de 10e servie en 9e) ; (2) 10e rel (bloc A10a), disque, reduire.

## 11.12 nuit — /entretien DEFIS.JS PAR CLASSE (branche agent/entretien-defis = agent/contenu-n3 + 3 commits, NON fusionnée, non publiée) ; rapport `archive/entretien_defis_11-12.md`
**Fait** : src/defis.js découpé en morceaux « @paquet » (outils communs dans DEFX ; commun 84 défis ; 10p ; 14 et 15 sans collège FR ;
15 et mp34 sans France). Critère sûr : une classe charge les défis dont elle a le générateur (GEN[id], seule condition d'enregistrement).
**Équivalence** : pour les 18 classes (docs/, chapitres différés chargés), ids des défis enregistrés identiques, PROB_EXTRA / PROBX / PROB
(4'307 entrées) identiques aux tirages des graines 1, 2, 7 ; suisse.html et france.html verts sans régénérer leurs références ;
contrôle permanent ajouté à tools/poids.py ordre (« aucun défi manquant pour un générateur de la classe »).
**Poids (Ko gzip, marge)** : 9e 1'129 → 1'082 (**4 → 51**), 10e 1'332 → 1'289 (**16 → 59**), nouvel élève −48, 11e–2e, MP 1re–2e,
France collège −42, 3e −30, 4e −16, lycée FR −21, MP 3e −7, MP 4e +6 (marge 116). Aucun plafond touché.
**Suite complète** : 124 pages, aucun échec ; test_paquets 76 ok, test_hors_ligne 18 ok.
**À décider** : critère « catalogue » (la 9e garde 84 défis, GEN communs de generators.js / gen2 / gen3 ; gain estimé 20–40 Ko, change
PROB_EXTRA hors catalogue, sans effet visible) ; ou sortir ces générateurs du code commun (chantier plus large).

## 11.12 nuit — /contenu N3 DE 9e (ET 10e) DURCI (branche agent/contenu-n3 = agent/entretien + 5 commits, NON fusionnée, non publiée) ; rapport `archive/contenu_n3_9e_11-12.md`
**Fait** : 19 notions de 9e (multdiv, premiers, divcrit, arith, prop, proptab, change, fractout, fracsimp, angtri, angtype, quadri,
perim, aire1, aire2, tradexpr, relrep, solides, uaire) et 4 de 10e (litconv, carres, affine, grandmanq) : formes légères sorties
du N3 (gardées au N1–N2), 35 N3 neufs (problèmes inverses, transferts, énoncés à comprendre : tombola, recette-max, reste du reste,
programme de calcul inverse, horloge, losange à 60°, trapèze isocèle, peinture d'un mur, rendement à l'are, deux images d'une
fonction affine…). ref_co tenue (≥ 3 techniques, ≥ 4 formes), « Je sais… » ≥ 9 formes : 9e 59/59, 10e 82/82.
**Sonde / must (avant → après)** : 9e conformes 3 → 6/49, niveaux qui montent 10 → 17/49, accord N3 13 → 17 % ; 10e 5 → 6/34,
17 → 19/34. La sonde reste prudente (N3 à 3 étapes estimés 2) : juger sur la planche.
**Poids — à signaler** : 9e 1'117 → 1'129 Ko gzip (plafond 1'133) : **marge 16 → 4 Ko**, sous 8 Ko ; aucun plafond relevé ; la 9e
s'arrête là (30 notions non traitées). 10e : marge 18 → 16 Ko. Piste : defis.js par classe (proposition /entretien).
**À décider** : (1) libérer du poids en 9e pour finir le N3 ; (2) N3 légers gardés pour la règle des 3 techniques (liste au rapport) ;
(3) seuils de la sonde pour un N3 contextualisé à 3 étapes. **Suite complète** : 124 pages, aucun échec. **Planche** : controle/difficulte_9e_n3_11-12/ (index.html 9e, 10e.html).

## 11.12 nuit — /entretien SONDE DE DIFFICULTÉ v2, plusdefi, POIDS (branche agent/entretien = agent/integration + 3 commits, NON fusionnée, non publiée) ; rapport `archive/entretien_sonde_11-12.md`
**Sonde v2** (tools/difficulte.py, critère documenté dans l'en-tête) : consigne sans propositions de QCM ni formules de réponse ;
formules lues (opérations de l'énoncé et du corrigé) ; « de tête » = petits nombres, décimaux simples admis (0,5 · 8).
Étalonnée sur 146 questions lues à la main (9e, 10e, 11e, N1–N3) : accord sonde / lecture 67 % (v1 : 45 %), écart ≤ 1 niveau 99 %.
`--echantillon 1` → suivi/difficulte/<classe>_echantillon.md pour refaire l'étalonnage.
**Notion conforme** = niveaux qui montent ET ≥ 50 % des tirages dans la bonne bande ET pas d'inversion grossière.
**Must, difficulté conforme (v1 → v2 ; niveaux qui montent)** : 9e 5 → 3/49 (10/49) ; 10e 15 → 5/34 (17/34) ; 11e 5 → 8/30 (15/30) ;
2nde 2 → 1/16 (2/16). Chiffres toujours bas, mais réels : à la lecture, le N3 de 9e ne remplit la grille que 3 fois sur 16
(deux étapes de tête) ; en 11e la lecture trouve les niveaux justes (N1 85 %, N3 65 %), la sonde est plus stricte (contextes au N2).
**plusdefi vert** : test corrigé (pas le moteur) ; partie B sur le premier élève simulé hors plancher et pas en difficulté, exigence
+40 Mathélo gardée et désormais contrôlée dans les 5 classes. À signaler : en 9e, l'élève moyen régulier simulé tombe au plancher
(tadj −300) avec 70–80 % de réussite : calibrage de 9e à regarder (/contenu, décision de l'enseignant).
**Poids** : CSS publié minifié (docs/ seulement, équivalence contrôlée par Chromium dans tests/poids.html) : −12 Ko gzip pour chaque
classe ; marge 9e 4 → 16 Ko, 10e 6 → 18 Ko ; aucun plafond relevé. Proposé : defis.js par classe (−60 à −90 Ko en 9e–10e).
**Suite complète** : 124 pages, aucun échec.


## 11.12 nuit — /contenu INTÉGRATION DIFFICULTÉ + FORMES (branche agent/integration, NON FUSIONNÉE, non publiée) ; rapport `archive/contenu_integration_11-12.md`
**Fusion** : agent/integration = agent/contenu + agent/contenu-formes (6e6e801 ; ETAT : deux sections gardées ; tests/suisse_ref.js régénéré).
**Propositions de difficulté appliquées, règle ref_co / ref_matu TENUE (non assouplie)** : les N1 légers des formes n'ont suffi que
pour une partie (10e : voldecomp, pythfig, monomes, pyth passaient ; 9e : litelab, proptab) ; pour les autres, une forme NOUVELLE d'une
étape garde chaque technique au N1 — 9e (d146091, 66fd565) : rendu-simple, partage-simple (decprob), angle-voisin (quadri), reste-simple,
tout-unite (fractout), taux-inverse-simple, compare-simple (change) + commission au N3 ; symetries : antécédent gardé au N1 ;
proptab « complete » et litelab « carre » au N2 (formes gardées). 10e (62a4d10) : prio-qcm, carre-simple (fracops), hauteur-simple
(vol), horiz-simple (pente). 2e Collège (a169be9) : vecteurs + scalaire-simple. tests/difficulte.html couvre CH9, CH10, CH13 vecteurs.
**Sonde (accord N1/N2/N3 ; croissants)** : 9e 32/18/64 %, 17/49 → 32/18/66 %, 17/49 ; 10e 48/13/72 %, 19/34 → 50/13/72 %, 20/34 ;
2e Collège inchangé en moyenne (vecteurs N1 35 → 60 %). Faux signaux : symetries N1 (« Réponds x ; y » compté en mots), décimaux.
**Must** (branche) : formes ≥ 9 : 9e 59/59, 10e 82/82, 11e 51/66 ; difficulté conforme : 9e 5/49, 10e 15/34, 11e 5/30.
**Poids (à décider)** : marge 9e 9 → 6 Ko après fusion (lot difficulté 11e) → **4 Ko** ; 10e 11 → 7 → **6 Ko**. Aucun plafond relevé.
**Non appliqué** : 1re Collège (13 notions sous le minimum de ref_matu : une forme nouvelle par notion, pas « simple et sûr ») ;
cart, droitesinter (communs avec la France), sysgraph (décision de l'enseignant).
**Planches** : controle/difficulte_9e_11-12/, difficulte_10e_11-12/ (copies Dropbox).
**Suite complète** : 124 pages, 3 échecs : 2 corrigés (parcours nickel10_ch8 : test de thème mis à jour, échelle-fenêtre et rando passées au N2 de pyth ; revues_eleves : indice propre à la forme « nature » de quadri, qui citait les diagonales) et pages relancées vertes une à une. **plusdefi 9e reste rouge** (raison connue : élève simulé au plancher, option en pause par conception ; 5 graines sur 6 déjà rouges sur master) : moteur et option non touchés, à traiter par /entretien et l'enseignant.


## 11.12 nuit — /contenu DIFFICULTÉ DES NIVEAUX 1–3, CLASSES SUISSES (branche agent/contenu, non publiée) ; rapport `archive/contenu_difficulte11_10-12.md`
**Conflit de règles découvert** : tests/ref_co.js et ref_matu.js exigent à CHAQUE niveau ≥ 3 techniques (TECH) et ≥ 4 formes
(« niveaux = difficulté, techniques mélangées »). Vider un N1 de ses formes lourdes casse souvent cette règle ; elle a été tenue partout.
**Appliqué** : 11e 25 notions (algèbre : N3 exigeants, nouvelles formes ; géométrie et problèmes : N1 directs, nouvelles formes ;
la forme la plus légère de chaque technique reste au N1) ; 1re Collège f2 seulement ; 3e probaxiomes (N1 et N3 inversés) ;
4e varalea. Profils suisses seulement, aucun fr_*.js touché. Page de thème `tests/difficulte.html` ; sonde améliorée ;
`tools/planche_difficulte.py`.
**Propositions non appliquées (bloquées par ref_co / ref_matu)** : 10e (7 notions), 9e (7), 1re Collège (14), 2e Collège (3) :
diffs prêts dans `archive/propositions_difficulte_11-12/`.
**Chiffres (sonde, accord N1/N2/N3 ; niveaux croissants)** : 11e 36/17/57 %, 7/30 → 50/17/68 %, 13/30 ;
1re Collège 59/10/47 %, 12/42 → 59/10/47 %, 13/42 ; 3e (MA1) 31/11/76 % → 31/11/77 % ; 4e (MA1) 28/9/73 % → 30/9/72 %.
**Faux signaux** : la sonde est aveugle aux formules et traite décimaux et fractions comme « papier » : juger sur les planches.
**Planches à valider** : ~/Projets/5min2maths-presentation/controle/difficulte_{11e,1c,3c,4c}_11-12/ (copies Dropbox).
**À décider** : (1) grille contre règle ref_co (garder ≥ 3 techniques au N1, ou l'assouplir et appliquer les propositions) ;
(2) sysgraph de 1re (formes partagées) ; (3) revoir la sonde (formules, décimaux).
**Notions communes CH / FR où le choix compte pour les deux** : cart et droitesinter (2e Collège / 2nde FR : même découpage proposé, N1 = distance, milieu, intersection directe), absval, lectgraph, ensembles (1re / 2nde) ; écarts français repérés et laissés à l'agent des classes françaises : liste dans le rapport (§ Notions communes).


## 11.12 nuit — /contenu FORMES DES « JE SAIS… » DE 9e ET 10e (branche agent/contenu-formes, non publiée) ; rapport `archive/contenu_formes_9_10_11-12.md`
**Fait** (critère 2 du must, ≥ 9 formes par ligne) : **9e 29/59 → 59/59** (0f98c57, ~80 formes nouvelles, src/riche_9.js + FORMES9) ;
**10e 38/82 → 82/82** (593a013, ~165 formes nouvelles, src/riche_10.js + `LIENS10/FORMES10.update`, src/ref_co.js inchangé).
N1 légers (formules, vrai/faux, choix), N3 inverses ; guide, pièges, corrigé, TECH pour chaque forme. tests/suisse_ref.js
régénéré (9college puis 10college seulement). Pages vertes une à une ; sonde difficulte : accord moyen 9e 33/15/65 → 31/17/66 %,
10e 44/9/79 → 44/13/75 % (baisses N1 = choix numérotés comptés en mots, faux signal connu).
**Planches** : `controle/formes_9e_11-12/` et `formes_10e_11-12/` (aussi dans Dropbox), avis OK / À revoir par forme.
**À décider** : marge de poids consommée (9e reste 9 Ko, 10e reste 11 Ko, aucun plafond relevé) ; propositions 9e/10e de
agent/contenu à réessayer (les N1 légers devraient débloquer la règle ref_co) ; fusion : régénérer tests/suisse_ref.js.
**Reste** : volumes.py + jesais.py sur master après fusion (lignes à 9–10 sensibles aux tirages, surtout disque).
**Suite complète** (123 pages) : 4 échecs, 3 corrigés (corrige_valeur, defis9, revues_eleves, pages relancées vertes) ;
**plusdefi 9e reste rouge** : graine fragile, pas une régression de contenu — l'élève simulé « moyen régulier » de 9e finit à
tadj −300 et l'option ne change rien ; sur master, 5 graines sur 6 donnent déjà ce résultat (seule la graine 3 du test passe) ;
mes formes ne font que déplacer la trajectoire aléatoire. À traiter par /entretien ou décision moteur (plusDefi au plancher).

## 10.12 soir — DIFFICULTÉ DES NIVEAUX : grille validée, sonde, chantier /contenu à lancer (11e, 1re Collège, 2nde FR d'abord)
Commentaire important de l'enseignant (« ça me pose souvent question »). **Grille validée** : `tools/grille_difficulte.md`
(3 axes obligatoires : calcul, consigne, de tête ou sur papier ; 4 indicateurs ; temps cible contrôlé en janvier).
**Sonde** : `python3 tools/difficulte.py CH11` (→ suivi/difficulte/<classe>.md, heuristique à confirmer en lisant les exemples).
Premiers résultats : 11e 26/30 notions signalées, 1re Collège 30/42, 2nde FR 11/16. Schéma : en ALGÈBRE (parenth, factor, eq2,
litecr, demoalg, racprop) le **N3 est trop léger** (court, de tête, pas plus d'étapes qu'en N1) ; en GÉOMÉTRIE / PROBLÈMES
(pythrec, gquot, volmanq, airepyr, proba, cercthales…) le **N1 est trop lourd** (énoncé de 20–30 mots, calcul pas de tête).
**À faire (/contenu, une classe à la fois, 11e d'abord)** : lire le rapport, confirmer chaque signal sur les exemples, réordonner
les formes entre niveaux ou écrire des N1 directs / des N3 exigeants (problème inverse, énoncé à comprendre) ; ≥ 3 formes par
niveau, niveau = plan d'études ; relancer la sonde avant / après ; planche de contrôle pour l'enseignant (modèle controle/difficulte_10-12/).
Ne pas toucher à itemRating ni aux gemmes sans décision.
**Priorité (enseignant, 10.12 au soir)** : « la difficulté, c'est le socle de la crédibilité d'entrée ; éviter absolument les impairs au lancement ». Après le lot 9 de visualisations, **les deux places d'agent vont à la difficulté** (11e → 1re Collège → 2nde FR → toutes les autres classes), plus d'autre développement d'ici là.

## 10.12 soir — SESSION PRINCIPALE : planche figures, Rappel de Ne, lecteur critique, décisions
**Fait** : planche des figures du jour (59 figures, ~/Projets/5min2maths-presentation/controle/figures_10-12/, à valider avant la
publication de vendredi) ; volcomp cube percé « r = 3 cm » (ec715ea) ; isom niveau 3 : l'axe x = c entre dans le cadre (a6abf8e) ;
**« Rappel de 5e » à la place des gemmes** pour une notion d'une année précédente, hors notion reprise au programme (c7d307c,
commentaires pow9 2nde et structexpr Tle, test dans france.html). Lecteur critique : la machine démarre après 6 h 40 (rien depuis
le 07.12) → garde « un essai par jour » dans le script (c7d60d2) ; ligne de cron horaire 7 h–20 h ajoutée le 10.12 au soir
(refusée à Claude par les permissions) ; lecture du 10.12 (11e ch. 5 Calcul littéral, 2 graves) lancée à la main → agent /contenu de nuit.
**Décisions de l'enseignant (10.12 soir, « ok pour tes reco »)** : (1) Rappel de Ne, fait ; (2) lignes au programme marquées
« au-delà » → `@notion*` (les 11 lignes de 1re Collège, spec_1c.py) ; système 2×2 de 2nde reste au-delà (`@droitesinter` sans étoile, hors texte 2026, pas montré aux élèves) ; (3) plafonds de poids fixés au
gel du 20.12, pas avant ; (4) cron de rattrapage du lecteur critique.
**Reste à faire** : régénérer src/jesais.js (spec_1c.py étoilé, après la suite) ; vecteurs leçon (« −2 » collé au point A) ; symax-3 rectangle pas à l'échelle ;
volumes.py + jesais.py sur master après les fusions du 10.12 si pas encore fait.

## 10.12 nuit — /contenu LECTURE CRITIQUE CH. 5 DE 11e, CALCUL LITTÉRAL (branche agent/contenu, non publiée) ; rapport `archive/contenu_lecteur11ch5_10-12.md`
**Fait** (10 remarques de `suivi/lectures/2026-12-10.md`, toutes vérifiées, toutes fondées) : **graves** : reduire N3 fractions = ppmc
(4 et 6 → 12, plus 24) ; litequiv intrus : contre-exemple x = 1 avec ses deux valeurs (x = 0 ne départageait pas). **Moyennes** :
pièges propres à la forme et sans la réponse (demoalg, idrem, factor, parenth, litequiv, litecr) ; comptages `q.compte` (plus de
« pas le signe ») ; indices par forme (HINT_VAR_X : litelab, litinterp, distrib, demoalg) ; niveaux relevés (distrib N2 (px + a)(x + b)
avec un signe −, litinterp sens-age composé, intrus à développer, valnum N3 (a − 2b)² − ab) ; pas à pas (coefficient 2³ = ?, étape
−3x, termes en x, « il reste ? », c = nombre) ; leçons : Retiens + défis courts `plus` (factor, reduire, valnum, idrem 51², litelab),
demoalg (2 questions : compléter 2(…), carré parfait), Visualise tuyaux déplacé de valnum / reduire vers litequiv. Ajouts de 11e
gardés par grade ≥ 11 (leçons de 9e / 10e / collège France inchangées).
**Tests** : perco, pas_a_pas (contrôles ajoutés), visu (+ trx.js), act_retiens, actives, actives_11, act_perco, revues_eleves,
corrige_valeur, questions, guides, guide, trouve_erreur, separation, france, chapitre_classe, vraisemblance_soir, variete_niveaux,
poids (aucun plafond relevé) : verts. **suisse : référence régénérée** (75 notions-profils, toutes du calcul littéral, voulu).
Suite complète (123 pages, après 5d49239) : 1 échec, tests/seance.html section filon (« séance pas démarrée »), vert relancé seul
(page seule et run_tests seance) : instable sous charge, sans lien avec ce lot.
**À décider** : (1) Visualise tuyaux retiré de valnum / reduire aussi en 9e–10e ; (2) leçon demoalg en format court : « trouver b »
non préparé dans la leçon (indice seulement) ; (3) indices des défis litelab N4 qui donnent les expressions (non signalés).
**Faux signaux** : aucun.

## 10.12 — /contenu LIGNES « BIENTÔT » DES CLASSES DE FRANCE (branche agent/contenu, non publiée, fusionnable) ; rapport `archive/contenu_bientot_fr_10-12.md`
**Fait** : les 23 lignes « Je sais… » « bientôt » de France (6e 9, 2nde 7, 3e 3, Tle 2, 5e 1, 4e 1) traitées ; **plus aucune ligne
« bientôt » en France**. 20 par formes nouvelles (src/fr_act.js, blocs français seulement) : 6e double / tiers / quart, « n fois
plus / moins », horloge à aiguilles (figure cadran), unités de durée, années / siècles / millénaires, quarts d'heure, codage d'une
figure ; 5e patron du cube (pliage simulé) et perspective cavalière ; 4e translations dans une frise ; 3e rosace (rotation) ;
2nde logique (∈, ⊂, implication, contre-exemple), somme de vecteurs, P(A ∪ B), arbre depuis un texte, types / tests / boucles
Python ; Tle taille d'échantillon et précision par Bienaymé-Tchebychev. 1 rattachée (3e.EG.04 sections, patrons), 1 rattachée
« au-delà » (système 2×2, `@droitesinter`), 2 « en classe » (3e Scratch, Tle listes Python). Rappels propres (lessons2.js, `RAPX.fr`).
Specs des maquettes, notion_formes.json, maquettes FR et src/jesais.js à jour (mesure du worktree).
**Tests** : suisse (référence NON régénérée, empreinte inchangée), separation, france, ref_fr, chapitre_classe, poids, plusdefi,
pas_a_pas, corrige_valeur, revues_eleves, variete_fr, frcollege, frlycee : verts. Aucun plafond relevé. Suite complète (123 pages, après 80c5281) : **aucun échec**.
**À la fusion** : relancer tools/volumes.py puis tools/jesais.py sur master.
**À décider** : système 2×2 en 2nde « au-delà » ou `@droitesinter*` ; granularité notion de `@proba*` / `@ensembles*` ; mesure
borne basse (6e.GM.16 / GM.19 mesurées à 2 formes pour 3 servies).

## 10.12 — /contenu LIGNES « BIENTÔT » DES CLASSES SUISSES (branche agent/contenu, non publiée, fusionnable) ; rapport `archive/contenu_bientot_10-12.md`
**Fait** : les 25 lignes « Je sais… » « bientôt » de 9e–11e et 1re–4e Collège traitées ; **plus aucune ligne « bientôt » en Suisse**.
13 rattachées à une notion existante ; 12 par formes nouvelles : 1re 1.GE.01e (angles justif-*), 10e trapèze (aire3) et vocabulaire du
monôme (monomes), 9e représenter une fraction (fracrep repr-*, 9NO6.01 dans ref_co), suites (litelab suite-*), axes / centre de symétrie
(isom), développements cube / pavé / prisme (solides patron-*, pliage simulé), 2e droite paramétrique (vecteurs param-*), 3e polyfact
étiqueté (0 forme mesurée avant), MA2 arcsin / arccos / arctan (derivcomp) et fonction intégrale (integrale fint-*). Figures nouvelles :
fracArea, fracLine, nets, netNum, symFig. Rappels propres (lessons2.js). Specs des maquettes et notion_formes.json à jour (hors dépôt).
**Tests** : chapitre_classe, poids, suisse (référence régénérée, 9 notions-profils voulues), france, separation, plusdefi + 11 pages de
thème : verts. Aucun plafond relevé. **À la fusion** : relancer tools/volumes.py puis tools/jesais.py sur master.
**À décider** : lignes `@notion` marquées « au-delà » alors qu'elles sont au programme (proposer `@notion*`) ; granularité notion
des rattachements ; révisions encore « bientôt » (11e suites, 1re arc/secteur).
**Suite complète après fusion (96081fc)** : 4 pages rouges corrigées (commit 87d6074) : corrige_valeur#jeu=co (corrigés isom/solides
sans la valeur), niveau34 (guides MA2 d'une étape), parcours niv10 (8e entrée aire3 qui diluait les formes de 10e), revues_eleves
retours (indice « parallèles » qui captait equation-cercle, regex ^equation resserrée). suisse_ref régénéré ; pages relancées vertes.

## 10.12 — /entretien ALLÈGEMENT 3e–4e COLLÈGE + PLAFOND « TOUS CHAPITRES VUS » FRANCE (branche agent/entretien, non publiée, fusionnable) ; rapport `archive/entretien_allegement_10-12.md`
**Fait** (décisions du 09.12 soir, points 6 et 7) : (1) `tools/minijs.py` serre les espaces du code publié (docs/ seulement :
espace gardé seulement entre deux mots et dans les cas où coller changerait le code ; sauts de ligne, chaînes, gabarits,
expressions régulières intacts ; chargeur de index.html inchangé). Aucun contenu, aucune fonction, aucun plafond relevé ;
sources, dist/, pages de test identiques. (2) Plafond « tous chapitres vus » France = mesure de master 530899c + 15 Ko :
3e 1'775, 2nde 2'058, 1re 2'032, Tle 2'050 (tests/poids.html, tools/poids.md).
**Poids** (Ko gzip, « tous chapitres vus » avant → après / plafond, reste) : 11e 1'477 → 1'425 / 1'477 (52) ; 1re Collège
1'592 → 1'534 / 1'592 (58) ; 2e 1'664 → 1'604 / 1'664 (60) ; **3e 1'784 → 1'721 / 1'784 (63)** ; **4e 1'901 → 1'834 / 1'900 (66)** ;
MP 1re–4e : reste 59 / 59 / 72 / 76 ; France 3e / 2nde / 1re / Tle : reste 77 / 87 / 86 / 87. Premier chargement : 9e 1'128 → 1'088
(reste 45), 10e 1'344 → 1'296 (52), nouvel élève 729 → 704 (33) ; toutes les classes −25 à −72 Ko (tableau : tools/poids.md).
**Tests** : tools/poids.py ordre (63 contrôles, empreinte identique aux sources pour toutes les classes), 222 segments publiés
exécutés dans l'ordre sans erreur (paquets x et v compris), poids.html (vert), suisse (référence non régénérée), separation,
chapitre_classe, test_paquets, test_hors_ligne : verts. Suite complète (123 pages, 27 min) : 1 échec, tests/plusdefi.html, DÉJÀ rouge sur master (régression connue, session principale ; la page lit les sources, que cette branche ne touche pas).
**À décider** : rien de bloquant. Gain unique : la prochaine fois, pistes de contenu (doublons, corrigés, données différées)
ou écrans rarement ouverts hors de start.js (tools/poids.md). Les plafonds n'ont pas été abaissés (marge 52–87 Ko pour tous) :
à revoir au gel du 20.12 si l'enseignant veut garder la règle « mesure + 15 ».

## 09.12 soir — /entretien CHAPITRES À LA DEMANDE FRANCE (branche agent/entretien, non publiée) ; rapport `archive/entretien_chapitres_demande_fr_09-12.md`
**Fait** : 3e, 2nde, 1re, Tle françaises découpées en chapitres (morceaux fr3, fr10, fr11, fr12 de fr_act.js ; 26 chapitres ; outil
`tools/decoupe_fr.py`, coupes `tools/decoupe_fr_classes.sh`). Tête, liens REF_FR, FR_HIDE / FR_SHOW, notion autoea et outils partagés
au socle. Séance : chapitres des notions ouvertes chargés avant le programme (startSession ; sinon drillable tirait des formes de 3e
sans leur chapitre). Table C du chargeur en plages (−0,25 Ko gzip pour toutes les classes). **6e, 5e, 4e non découpées** (lues au
chargement par les classes suivantes : TECH6, PRETFR4/5).
**Poids** (premier chargement, Ko gzip, avant → après / plafond) : 3e 1'752 → 1'730 / 1'760 ; 2nde 2'033 → 1'997 / 2'066 ; 1re 2'009 →
1'988 / 2'056 ; Tle 2'026 → 1'996 / 2'049 ; 6e–4e et Suisse ± 0. Aucun plafond relevé ; empreinte suisse identique.
**Tests** : poids.py ordre (toutes classes), test_paquets (+ section France), test_hors_ligne (+ Tle France), poids.html, suisse,
séparation, chapitre_classe : verts. Suite complète 123 pages : 2 échecs DÉJÀ sur master 6025080 (france.html : empreintes du
catalogue suisse après litecr/litinterp/litequiv ; plusdefi.html : plan du jour 11e / 1re) → /contenu.
**À décider** : plafond « tous chapitres vus » France (3e 1'760, 2nde 2'043, 1re 2'017, Tle 2'035) ; 3e et 4e Collège « tous
chapitres vus » à 0,1–0,5 Ko du plafond (1'784 / 1'784, 1'900 / 1'900). **Reste** : 6e–4e (lectures paresseuses d'abord).

## 09.12 — /contenu 11e CALCUL LITTÉRAL : 11FA2.01, .04, .05 (branche agent/contenu, non publiée, fusion BLOQUÉE par poids.html) ; rapport `archive/contenu_11fa2_09-12.md`
- 3 notions nouvelles de 11e (fin de src/ch11_litt.js, morceau ch11_litt.js@1 au paquet 11s, retiré en MP et en France ; CH: [11], FR: null) :
  **litecr** (conventions, coefficient, partie littérale, degré, monômes semblables, « laquelle vaut… »), **litinterp** (que
  représente 2L + 2l / 6a² / πr²h, quelle expression décrit la situation, sens d'un coefficient, programmes de calcul, combien
  d'expressions justes), **litequiv** (égale à, intrus, contre-exemple, un essai ne prouve rien, vrai ou faux justifié, combien
  sont égales à (px ± q)², trouver k, même valeur sans équivalence). 3 niveaux + défi, ≥ 3 formes par niveau (4 à 10), pas à pas,
  pièges, leçon, leçon active, prérequis (engine.js PREREQ), Jour J « Calcul littéral 1 », src/ref_co.js (tools/ref_co.py), niveau.json.
- Tests : perco.html enrichie (formes, propositions distinctes, compte vérifié par Expr), chapitre_classe, separation, ref_co,
  suisse (référence régénérée : 15 notions-profils nouvelles seulement), poids ordre.
- Je sais… : volumes mesurés dans le worktree, jesais.py (JESAIS_VOL) → 11FA2.01/.04/.05 « questions ». **Après la fusion** :
  relancer tools/volumes.py puis tools/jesais.py dans le dépôt principal (jesais.py lit suivi/volumes.json du dépôt principal).
- **poids.html ROUGE** : morceau de 18 Ko gzip ; « tous chapitres vus » 11e–4e Collège dépassé de 11–12 Ko (11e 1'476 > 1'465).
  Premier chargement partout dans les plafonds. Décision : relever PLAFOND_TV_KO 11–15 de 12 Ko (enseignant, noter dans
  tools/poids.md) ou alléger ailleurs (/entretien) AVANT la fusion.
- **À décider** : (1) retirer litconv (10e) de la 11e (doublon partiel) ? (2) « degré » au niveau 1 de litecr ou au niveau 2 ?
  (3) prix des contextes « sens d'un coefficient » (fitness, téléphone, vélo, électricité) à relire.

## 09.12 soir — DÉCISIONS DE L'ENSEIGNANT (« ok pour tes reco »)
1. Ligne « Je sais… » consolidée seulement si toutes ses notions le sont : gardé.
2. Automatismes de l'année dans la section Révision (5e FR 33 codes, 2nde 9 AU) : gardé.
3. 3e Collège « 1. Prérequis » compté comme un chapitre : gardé.
4. Lignes « au-delà du programme » : PAS montrées aux élèves, seulement dans le suivi.
5. « droites » en 1re Collège (1.FO.06c testé au Jour J par son code) : laissé ainsi jusqu'à l'ouverture.
6. France : plafond « tous chapitres vus » = mesure du 09.12 (branche agent/entretien, chapitres à la demande FR) + 15 Ko, comme le Collège — À POSER après la fusion de agent/entretien (tests/poids.html, tools/poids.md).
7. 3e et 4e Collège au bord du plafond « tous chapitres vus » (0,1–0,5 Ko) : ne pas relever, faire alléger par /entretien.
File du 10.12 : (a) régression plusdefi ; (b) fusion agent/entretien (chapitres à la demande FR) + plafond FR (6) ; (c) /entretien allègement (7) ; publication le 11.12.

## 09.12 soir — session principale : 8 commentaires auteur traités (597bf87, a la suite) ; RÉGRESSION plusdefi à corriger
- Fusionné : notions 11e litecr / litinterp / litequiv (ef0159f), litconv retirée de la 11e, prix litinterp, plafond « tous chapitres vus » + 12 Ko (11e, 1re–4e Collège, décision de l'enseignant, tools/poids.md).
- Commentaires : gélule (diamètre en cote), bilan sans « N pépites avant grade », Devine compdiff reformulé, probabilités en fraction / décimal / % (histoires et défis « en % », spec.pctIn), héritage au plus petit dénominateur commun.
- **À CORRIGER (rouge depuis la fusion ef0159f, vert sur d7d0687)** : tests/plusdefi.html, « 11e : plan du jour pas plus haut (1.77 → 1.77) | 1re : (1.96 → 1.69) | fort : pas plus de niveaux 3–4 ». Piste : les trois notions nouvelles de 11e arrivent dans la simulation de 5 semaines (graine 3) et commencent toutes au niveau 1 ; vérifier si c'est le test (état simulé) ou planSlots (plusDefi sans effet sur les notions nouvelles). À faire AVANT la publication du 11.12.

## 09.12 — VISUALISATIONS LOT 8 (session principale) — FUSIONNÉ dans master (03a3a90, d7d0687), non publié
- 8 visus : images (préimages), domaine, barres (mise en équation), oignon (transformer une formule), horaire (vitesse = pente), densite, intersection (parabole/droite, Δ), parasite (équation rationnelle) ; branchées sur fimg, domaine, probeq, formule, vitesse, gquot, inter, eqrat ; droites → pente.
- tests/visu.html L8-1 à L8-8 verts (test « écriture » d'intersection : lu ligne par ligne, faux positif corrigé) ; plafonds de poids tenus.
- Planche 360 px : 5min2maths-presentation/controle/visu_09-12_lot8/index.html — À MONTRER à l'enseignant avant la publication du 11.12.
- Reste : tools/volumes.py, maquettes FR 6e/Tle, jesais.py, visu_couv.py + suivi.py (la colonne Visualisation doit refléter le lot 8).

## 09.12 — /app « JE SAIS… » DANS L'APP (branche agent/app, non publiée, fusionnable) ; rapport `archive/app_jesais_09-12.md`
Planche : `~/Projets/5min2maths-presentation/controle/jesais_app_09-12/index.html` (avant / après, 360 px, copiée dans Dropbox).
- `tools/jesais.py` relit les maquettes et écrit `src/jesais.js` (17 clés, un `@paquet` par classe, 2–3 Ko gzip ; aucun plafond relevé).
- Ma progression et Jour J = lignes « Je sais… » des maquettes (16 classes) : codes en petit, lignes bientôt / en classe grises
  sans « Me tester » et hors décompte, Révision repliée et hors Jour J ; état d'une ligne = toutes ses notions ; JJ_V 3.
- 1.FO.06c testé au Jour J (couples résolus code par code) ; déplacement de `droites` en 1re essayé puis retiré (poids 13o,
  effets en 2e, empreintes) → lot /contenu + /entretien.
- Test : aucune ligne ne commence par connaître / savoir / comprendre (6 lignes de _c3/_c4 en attente de réécriture).
- À soumettre : automatismes de l'année rangés en Révision (5e, 2nde), 3e « Prérequis » compté, liseré doré non affiché.

## 09.12 — /contenu MAQUETTES « JE SAIS… » des 16 classes (aucun changement dans src/) ; rapport `archive/contenu_jesais_09-12.md`
Maquettes : `~/Projets/5min2maths-presentation/controle/je_sais_09-12/index.html` (16 classes, chaque code du référentiel rattaché une fois ; révision = lignes de la classe d'avant mot pour mot).
- FR 4e et 3e en 2026-27 : programme 2020 (le nouveau cycle 4 n'entre qu'en 5e) ; 2nde et 1re : 2026 ; Tle : 2019.
- Couverture par code (première mesure) : 11e 23 solides + 47 non audités / 11 fragiles / 5 vides ; 1re Collège 71 / 16 / 11 (1.FO.06c absent du Jour J : `droites` hors de l'année).
- À décider : 6 questions dans le rapport (trapèze, Pythagore réciproque, 3MA2, systèmes 2nde, `droites` en 1re).

## 09.12 — /app « MA PROGRESSION » (branche agent/app-progression, non publiée, fusionnable) ; rapport `archive/app_progression_09-12.md`
Planche : `~/Projets/5min2maths-presentation/controle/progression_09-12/index.html` (avant / après, 11e CO, 3e FR, Collège, MP, Jour J ; copiée dans Dropbox).
- Structure unique chapitres (= nowChapters) → « Je sais… » (= lignes de la grille du Jour J) → questions ; 4 états (à découvrir · en cours · automatisme acquis · consolidé). screenProgress remplace themeMapCard et Mes compétences (screenComps / screenCompsRef = alias) ; Mon butin : carte-lien ; « Préparer mon évaluation » par chapitre ; Jour J dans l'ordre de Ma progression, mêmes intitulés ; Engine.recordTest (test rapide et complet → états). Bilans du Jour J en positif (« 6 sur 8 : tu peux aller plus loin »).
- Collège / MP : « Je sais… » = techniques du Jour J, compétences officielles repliées par chapitre ; CO / France : compétences et attendus officiels (code en petit).
- Tests : chapitre_classe#section=progression (nouvelle) ; ref_*, separation, entete_360, ecrans, seance, parcours, lot_09_12, denominations, comps_cycle adaptés (datés). Poids + 7 Ko de sources ; poids.py ordre vert.
- Présentations recompilées et copiées dans Dropbox (10 captures refaites, harnais compsref.js / shots.json).
- À soumettre (rapport) : badges « maîtrisée », codes visibles, Jour J → journal des notions, intitulés TECH communs Collège / MP.

## 09.12 — /contenu DÉCOUPAGE DES CHAPITRES (mission urgente) (branche agent/contenu, non publiée, fusionnable) ; rapport `archive/contenu_decoupage_09-12.md`
- France 6e–Tle : vrais chapitres de chaque classe (`FR_CHAPITRES`, fin de `src/fr_college.js`) au lieu des 4 domaines du cycle
  (5e « Nombres et calculs » 29 notions → plus gros chapitre 7) et de l'« Automatismes » de 2nde (15 notions de collège → rangées
  dans 15 vrais chapitres de 2nde). Reprises d'une classe antérieure seulement si un attendu officiel de la classe les cite
  (REF_FR.q) ; sinon chapitre de leur classe (« 6e · Fractions »), replié, toujours après ceux de l'année. 1re : automatismes de
  l'épreuve anticipée en 2 chapitres ; Tle : « Compléments » fondu, dénombrement / loi binomiale séparés.
- Suisse : CO, Collège, MP gardés (chapitres des référentiels ; les « notions d'années antérieures » relevées le matin sont des
  compétences du référentiel de l'année : 11e ch. 1 = 11NO1.01–11) ; 2e Collège « 10. Géométrie vectorielle » numérotée.
- Test permanent `tests/chapitre_classe.html#section=decoupage` (20 classes) ; `denominations.html` : intitulés de compétences lisibles.
- Commentaires : positionnement 2nde (plus de masse volumique : reprises de la classe d'abord, France seulement) ; « Mes compétences »
  2nde.AU.08 et 8 autres intitulés FR réécrits (fractions perdues à l'extraction), lettres italiques → ordinaires.
- **À décider** : (1) libellés de chapitres France à relire (liste dans le rapport), notamment 4e « Triangles emboîtés et
  proportionnalité », 2nde « Proportions et évolutions » (avec unités composées), 1re « Automatismes (épreuve anticipée) : … » ;
  (2) 13 reprises sans attendu officiel (ex. factoriser en 4e, Thalès 4e en 3e) : rangées dans leur classe mais encore « de
  l'année » pour le moteur (againFR) — les retirer d'againFR ? ; (3) Collège 3e « 1. Prérequis » (8 reprises de 2e, chapitre
  Sésamath Ma3) : garder comme chapitre de l'année ou replier ? ; (4) 11e « 10. Fonctions » sans notion propre à la 11e
  (11FA5.04–05 : ax², a/x, x³, √x) : trou de contenu.
- Badges de chapitre France : chapitres de l'année seulement (grille corrigée à 360 px). Suite complète verte (123 pages), poids ordre vert, aucun plafond relevé.
- Reste pour /app : carte de progression de « Mon butin » = un rang par chapitre (16 en 5e au lieu de 5) : à dérouler sur
  demande (commentaire du 09.12, déjà prévu pour /app).

## 09.12 (lancé le 08.12 soir) — /app LOT DU 09.12 fait (branche agent/app-0912, non publiée, fusionnable) ; rapport `archive/app_lot_09-12.md`
Planche : `~/Projets/5min2maths-presentation/controle/lot_09-12/index.html` (captures 360 px avant / après, romand et France ; copiée dans Dropbox).
**Fait (un commit par point, 6 et 7 ensemble)** : (1) « Ton point de départ » sans barres : phrase vraie (réussites, « Je ne sais pas ») + 2–3 notions de la première séance, celle qui est servie (firstPlan) ; (2) ⛏️ Prospecteur, « Ma fouille du jour » (clés intactes ; présentations refaites) ; (3) sin cos tan dans les étapes du pas à pas (degrés) ; (4) jours de pratique / séance faite = premier essai du jour (history.t, Engine.practiced ; anciens jours comptés comme avant ; code de sauvegarde compatible) ; (5) plafond « tous chapitres vus » = mesure du 08.12 (fb198ee) + 15 Ko (11e 1'450, 1re 1'565, 2e 1'637, 3e 1'757, 4e 1'873, MP 1'513 / 1'499 / 1'894 / 2'009) ; (6) changement de pays : classe du même âge (11e → 3e), avertissement vrai (repartent : notions, filon, À polir, badges, niveau ; pépites mises de côté par classe ; gardés : minéraux, réglages, compétences) ; (7) pays demandé une fois ; (8) « 6 questions rapides » (niveau 1 + isDrill garantis) ; (9) « Je ne sais pas » sur fond neutre ; (10) QCM : explication pour chaque mauvais choix (qcmWhy) + pièges double produit (2a − 2b)², (bx + a)² ; (11) « Terminer ici » bouton 44 px contrasté ; (12) visite guidée à la 2e ouverture ou après la 1re séance ; (13) « section de un cône » : source NON retrouvée (contrôle deun en garde) ; (14) « automatisme acquis » (niveau 1 réussi du premier coup sur 2 jours, Engine.autoAcquis) dans la carte, Ma semaine, le bilan ; retour après ≥ 3 jours qui commence par ce qui est gardé.
**À décider** : badges remis à zéro au changement de classe (alors que « un badge ne se perd jamais ») : les garder comme les minéraux ? ; bug existant : en France, frLocal affiche le grade « Apprenti » en « Élève » ; point 13 : demander le code de la question au testeur.
**Tests** : tests/lot_09_12.html (nouvelle, 13 sections), poids.html (PLAFOND_TV_KO) ; libellés datés dans ergo, interface, grades_annee, explo. Suite complète (123 pages) verte ; suisse.html rouge une fois (changement voulu d'idrem, empreinte régénérée par tools/suisse_ref.py, commit 2d6bf6c), puis verte ; suite rapide (28 pages) verte après les derniers commits ; poids.py ordre vert. Présentations recompilées (36 p. / 33 p., verif_pdf 0 erreur) et copiées dans Dropbox ; captures placement/placedone corrigées (le tutoriel les masquait déjà avant le lot : ui tuto:1 dans outils/shots.json).
**Poids** (premier chargement, Ko gzip, reste) : 9e 1'120 (13), 10e 1'336 (12), 11e 1'379 (81 ; tv 1'453, 12), 1re 1'474 (90 ; tv 1'568, 12), 2e 1'572 (63 ; tv 1'640, 12), 3e 1'732 (31 ; tv 1'760, 12), 4e 1'847 (32 ; tv 1'876, 12), nouveau 724 (13), MP1 1'495 (16 ; tv 1'516, 12), MP2 1'481 (15 ; tv 1'501, 13), MP3 1'831 (59 ; tv 1'897, 12), MP4 1'946 (59 ; tv 2'011, 13), FR 6e–Tle 1'287 (383) / 1'598 (106) / 1'650 (85) / 1'731 (29) / 2'021 (45) / 1'998 (58) / 2'015 (34). Coût du lot ≈ +2–3 Ko par classe ; aucun plafond dépassé ; seul changement : plafond « tous chapitres vus » fixé à mesure 08.12 + 15 Ko (point 5, demandé).

## 08.12 soir — /contenu FAIBLES : diagnostic de la simulation (rien changé dans src/, aucun commit) ; rapport `archive/contenu_faibles_08-12.md`
**Reproduit** (simulateClass, mêmes graines). **Causes** : (1) le script du testeur compte « Je ne sais pas » comme un échec plein au Mathélo, l'app à 40 % : Sarah −235 → −140 en 11e, −275 → −162 en 3e FR avec le déroulé de l'app ; (2) le reste de la baisse = le Mathélo qui rejoint le vrai niveau (Lucas est défini 250 points sous le départ de sa classe ; en fin de période il est encore +104 à +170 au-dessus ; baisse éteinte en 3 semaines) ; (3) 6e FR et 9e CH : plancher, questions +130 à +145 au-dessus du niveau de Lucas alors que 97 % sont déjà au niveau 1 (rien en dessous ; PRIM vaut +5 points en 9e) ; (4) « consolidée » exige une réussite au niveau 2 : en classe d'entrée, même l'élève moyen reçoit 92 % de niveau 1 (Emma 6e : 1,6 notion consolidée, 3,7 sans cette exigence) ; (5) au retour d'une absence, la séance ne change pas.
**À décider (simulation fidèle, 20 graines ; forts et moyens intacts sauf mention)** : **0.** corriger l'outil (JNSP 40 % + positionnement dans tests/_simulation_testeur.js, déposé par un testeur) ; **1.** positionnement fini sur 0–1 réussite → Mathélo au plus départ −200 / −150 : plus de baisse semaine après semaine (Lucas 6e +21/−7/+5/+7, Sarah 11e +10/−3/−12/+3), réussite inchangée ; risque : moyen malchanceux au positionnement −16 à −21 sur 28 j ; **2.** « Je ne sais pas » à 20 % au lieu de 40 % : Sarah −140 → −101 (11e) ; **3.** retour en douceur (1re séance après ≥ 3 jours : 3 questions déjà réussies, niveau 1, sans leçon) : séance du retour 45 → 56 % (Chloé 11e), 37 → 50 % (3e FR), rien en 6e / 9e ; + texte du retour (/app) qui commence par ce qui est gardé ; **4.** CM2 français pour la 6e en grande difficulté (comme PRIM ; contenu) ; **5.** afficher « automatisme acquis » (maîtrise sans le niveau 2) à côté de « consolidée » (/app). Essayé sans effet : seuils PRIM relevés, palier vers le niveau 2. Recommandé : 0, puis 1 et 3 ; ne pas recaler itemRating / ELO_REF sur la simulation (circulaire) : attendre la classe pilote.
**Outils** (non commités, worktree contenu) : tests/_f08.html, _f08_sim.js (simulateClass étendu : mode fidèle, hasard par élève, Mathélo par semaine, écart au vrai niveau), _f08_var.js (variantes).

## 08.12 soir — PUBLIÉ (2829974, suite complète verte) ; décisions de l'enseignant (« oui à tout »)
1. Plafond « tous chapitres vus » = mesure du 08.12 + 15 Ko (à poser dans tests/poids.html). 2. Carte de progression plus haute (6 cases/ligne à 360 px) : validée. 3. Remédiation : ordre gardé (pas à pas sur la question ratée, puis question simplifiée). 4. Construction 4e/3e : EG.07 = contrôle d'angle droit, calculs → EG.10, raisonnements → EG.11 : validé. 5. Touches sin/cos/tan AUSSI dans les étapes du pas à pas qui demandent la calculatrice. 6. « Jours de pratique » et « séance faite » alignés sur le filon (premier essai du jour). 7. Écran « Ton point de départ » : PLUS DE BARRES (toujours au milieu : themeLevels moyenne des notions non testées) → phrase vraie (réussites, « Je ne sais pas » compris) + 2–3 notions de la première séance nommées ; barres seulement dans Mon butin. 8. Vocabulaire : grade « 🌱 Pousse » → « ⛏️ Prospecteur » ; « récolte » → « fouille du jour » (« ▶ Ma fouille du jour ») ; textes affichés seulement, clés intactes ; présentations aussi.
**Rapports de testeurs du 08.12 soir (données)** → lot /app du 09.12 : classe présélectionnée au changement de pays (11e CH → 3e FR, pas 1re) ; avertir que la progression repart à zéro au changement de pays (vérifier qu'elle est conservée) ; Suisse/France demandé deux fois (accueil puis « Ton école ») ; « Série d'automatismes : 6 calculs rapides » = niveau 1 rapide seulement (tenir la promesse) ; « Je ne sais pas » sur fond neutre (pas rose/rouge) ; QCM : explication par mauvaise réponse + diagnostic double produit (2a−2b)² ; « Terminer ici » plus visible après une question longue ; visite guidée pas juste après le placement ; « la section de un cône » → « d'un » (source).
**Simulation (élèves faibles)** → /contenu faibles (diagnostic + propositions, décisions de l'enseignant) : Mathélo en baisse pour un élève faible mais régulier (Sarah −149 à −235, Lucas −98 à −165), départ trop haut 6e FR / 9e CH (Yanis 11–13 %), peu de notions consolidées, décrochage sans relance. Garde-fous : forts et moyens en hausse (Léa +256–272, Emma +48–89, Tom +108–173), séances 2–4 min.
File du 09.12 : (a) /contenu faibles (lancé le 08.12 soir) ; (b) /app lot ci-dessus + décisions 1, 5, 6, 7, 8 ; (c) découpage France par chapitre ; (d) 2nde FR rac niv 2, modaff/quartiles niv 1 ; (e) compétences saisissables sans question.

## 08.12 soir — /app COMMENTAIRES DU 08.12 (4e Collège, auteur) (branche agent/app-0812b, non publiée, fusionnable) ; rapport `archive/app_commentaires_08-12.md`
**cur-pise-kvq (touches sin, cos)** : aucune touche trigonométrique, et `sin` tapé au clavier du téléphone était lu en RADIANS (27,37·sin(5,19) ≈ −24 au lieu de 2,48). Ajouté : rangée « sin cos tan sin⁻¹ cos⁻¹ tan⁻¹ » en tête du pavé de calcul, angles en degrés (Expr.parse o.deg), libellé « Calcul accepté · angles en degrés ». Où : spec.trigKeys (Engine.finalize) = calcul permis + sin/cos/tan ET angle en degrés dans l'énoncé ou le corrigé, jamais pour une valeur exacte, une racine, π ou un résultat exigé ; trésors cachés qui utilisent la trigonométrie (5). Notions concernées : trigo, sinlaw, triaire, trigfn/trigeq2 en degrés, vecteurs, pscal3d, translin ; CH et FR pareil. Sans l'option, radians comme avant (dérivation). **Question** : touches aussi dans les étapes du pas à pas (« sin 35° au millième ? », aujourd'hui résultat seul) ?
**Filon** : reproduit (séance, « Je ne sais pas » ou « Voir le corrigé » sans essai, « Terminer ici » : bilan « 1 question travaillée », filon +1). Règle d'avant (code seulement) : première question terminée du jour. **Règle appliquée** : le filon et le jour d'entraînement des badges n'avancent qu'au premier ESSAI du jour (réponse vérifiée, juste ou fausse ; essai puis « Je ne sais pas » compte) ; question passée : historique et Mathélo comme avant ; bilan sans essai : « Ton filon : N jours · Pas encore compté aujourd'hui… » (flamme grise) ou « Ton filon repart à 1 ». Données enregistrées non touchées. **Question** : « N jours de pratique » (bilan de la semaine) et « séance faite » (accueil) comptent encore un jour sans essai : les aligner ?
**Tests** : calculatrice.html (section trigonométrie, 136 réponses tirées avec touches, cur-pise et 5 trésors), seance.html#section=filon (nouvelle) ; poids.py ordre vert ; premier écran : 9e 1'118, 10e 1'333, MP 1re 1'493 Ko gzip, aucun plafond relevé. Suite complète : 2 échecs au 1er passage (filon : test sensible à la casse ; interface ux_2111b : « Demain : » absent de la carte sans essai, remis) puis pages corrigées vertes ; 2e passage complet (122 pages) : aucun échec. Captures 360 px : tests/_shots/app/commentaires-0812/ (pise, trigo, bilan ; avant / après). commentaires_traites.txt : 2 lignes, suivi.py relancé (0 non traité).

## 08.12 soir — /contenu NIVEAU 2nde FR (branche agent/contenu, non publiée, fusionnable) ; rapport `archive/contenu_niveau_2nde_08-12.md`
**Audit** (sonde non commitée tests/_niv_2nde.html, 43 notions × niveaux 1–4, énoncés relus) : aucune forme hors programme ; **5 trop faciles remontées** (formes de 2nde propres au morceau fr10, f.only : aucun changement suisse) — **ordgr** (2–3 : quotients de puissances de 10 à normaliser, tailles en sciences, estimations en plusieurs étapes, affichage de calculatrice ; « 50 × 80 » reste au niveau 1 ; défis de 2nde année-lumière et eau d'une ville), **valnum** (2–3 : valeurs exactes x = −3/2, a√b, a + √b, quotients, volumes en kπ, E = mc², molécules, pépite d'or ; défis TGV et « a − √b solution »), **multdiv** (multiple garanti, primalité, rendre un carré), **pct** (proportions de proportions, deux groupes réunis, proportion manquante), **statfreq** (réunion de deux séries, fréquence manquante). 37 au niveau ; réserves : rac niveau 2 (périmètre d'un carré d'aire donnée), niveaux 1 de collège de modaff / quartiles ; défis à une forme (puiss, factor, ucomp, lectgraph, affzero, probcond).
**Étalons** : tools/niveau_fr2nde.md § 08.12 (document existant complété au lieu d'un niveau_2nde_fr.md en double ; Sésamath 2de 2023, maths-et-tiques, MathALÉA en modèles). **Registre** : niveau.json, bloc `_france` → `2nde FR` (non lu par le suivi, qui n'a pas de feuille française). **/app** : « Voir des exemples » à la ligne après le premier deux-points (exBr, app.js, tous profils). **Commentaires** : les 5 de la 2nde du 08.12 notés dans commentaires_traites.txt, suivi.py relancé.
**Tests** : france, separation, suisse (sans régénérer la référence), recalcul_fr, enonces, variete_niveaux, niveau34 verts ; suite complète (122) : seul échec defis9#rappel_technique (techniques nouvelles sans rappel) → 5 rappels de technique FR ajoutés (lessons2.js, frx), puis defis9, suisse, separation, france, poids, enonces verts ; poids.py ordre vert. Aucun plafond relevé.

## 08.12 soir — /contenu COMMENTAIRES DES TESTEURS + RESTES (branche agent/contenu, non publiée, fusionnable) ; rapport `archive/contenu_commentaires_08-12.md`
**Commentaires** : les 18 de la liste vérifiés dans le code (codes rejoués) ; 16 étaient déjà traités (04.12, 06.12 nuit, 07.12) et n'étaient seulement pas notés : 10 lignes ajoutées à tools/commentaires_traites.txt, suivi.py relancé. Il reste 5 commentaires non traités, ceux de la 2nde FR du 08.12 (niveaux de difficulté ordgr / valnum, audit général demandé ; « Voir des exemples » à la ligne) → /contenu niveau 2nde FR et /app.
**Corrigé** : recurrence-1-yfp, corrigé d'hérédité qui répétait sa dernière étape (fr_tle.js, France) ; gquot-2-7fc (« sacrée chambre ») : « une pièce » de 4–9 m sur 3–6 m (ch11_prop.js, CH et FR).
**Restes** : indices par forme de vol en 11e BRANCHÉS (hintVar lit HINT_VAR_X à l'appel, profil du tirage ; 11e CO seulement) ; « GENEVE » → « FRANCE » en France (proba, même tirage en Suisse) ; ucomp « erreur » de 3e FR : 4 fautes au lieu d'une (errConv, fr3). Votes 👎 (cercletan, eqfrac 2, decmul 1, airepyr) : déjà traités le 05.12 (les votes sont cumulés, sans date), rien de faux à la relecture. volcone 2 (nh8, 2fc) et polyreg 2 : questions justes, longues par nature, pas de changement.
**Suisse** : `suisse_ref.py --voir` → 2 notions-profils sur 1'617 (11college|gquot, 11college|vol), voulues : **référence régénérée une fois** (commit 111d725).
**Tests** : france et revues_eleves enrichies ; france, separation, revues_eleves, enonces verts ; poids.py ordre vert ; suite complète (122 pages) : aucun échec. Aucun plafond relevé.

## 08.12 après-midi — /entretien CHAPITRES À LA DEMANDE 2 (MP) + MINÉRAUX FUSIONNÉS (branche agent/entretien, non publiée) ; rapport `archive/entretien_chapitres_demande2_08-12.md`
**Différé** : banques RICH de la MP (riche_mp2 2e partie, riche_mp1, riche_mp34 ; pseudo-notion RICH_mp : seulement pour la préparation et le Jour J ; banques MP 2e sorties du code commun → −14 Ko pour TOUTES les classes) ; leçons actives MP 3e / 4e (act_mp34.js, 2 chapitres ; engine.js : deux-points des leçons chargées plus tard). Générateurs MP (ch_mp*) non différables (GEN lu au chargement et à la planification).
**Poids** (Ko gzip, premier chargement, après minéraux / plafond) : MP 1re 1'492 / 1'511, MP 2e 1'477 / 1'496, MP 3e 1'827 / 1'890, MP 4e 1'942 / 2'005 ; nouvel élève 721 / 737, 9e 1'116 / 1'133, 10e 1'332 / 1'348 ; Collège 16 à 93 Ko de reste ; France 34 (3e) à 388. Aucun plafond relevé. **Minéraux (agent/app v3) FUSIONNÉS** (+1 à 2 Ko).
**À décider** : plafond « tous chapitres vus » (MP 1re 1'512, 2e 1'498, 3e 1'893, 4e 2'007 ; Collège : poids.md). 9e–10e : rien de différé (marge 16–17 Ko ; RICH sans filière : ordre de départage). France (fr_act.js) : pas découpée.
**Tests** : poids.py ordre toutes classes vert (empreinte identique, chapitres un à un) ; test_paquets (+ section MP 3e : séance, préparation, Jour J, leçon active, chapitre en classe) et test_hors_ligne (+ MP 3e) verts ; suite complète après la fusion (122 pages, dont poids.html, suisse.html sans régénérer la référence, france, séparation, mineraux.html ; poids.py ordre toutes classes) : aucun échec.

## 08.12 — /app DÉCISIONS DE LA 2e SÉRIE faites (branche agent/app-0812, non publiée) ; rapport `archive/app_decisions2_08-12.md`
Planche : `~/Projets/5min2maths-presentation/controle/decisions_08-12/index.html` (captures 360 px avant / après, romand et France).
**Unités tapées** : bonne valeur + bonne unité acceptée ; autre unité → « Presque · Vérifie l'unité. » (pas compté faux) ; aucune conversion. Unité attendue lue dans le corrigé final (unitOf, Engine.finalize), sinon rien (comme avant). tests/unites.html (nouvelle) : 28'764 tirages CH et FR, 1,06 million de saisies, aucune réponse acceptée avant n'est refusée.
**« Pas encore vu en classe »** : étiquette discrète sous l'en-tête, en séance, notion de la classe dans un chapitre après le chapitre en classe ; sans chargement de chapitre.
**Carte de progression** : cases de 32 px dans un bouton de 44 px partout (6 par ligne à 360 px au lieu de 13 : carte plus haute, à montrer).
**Remédiation** : question rejouée = même forme (ctx), nombres plus simples (même forme 14 → 78 sur 106 en 11e) ; pas à pas ensuite comme avant. **Question** : passer à la question simplifiée avant le pas à pas de la question ratée ? (non fait).
**Poids** : +0,6 à +0,7 Ko net partout (ajouts ≈ 1,3 Ko, code mort retiré −0,6) ; reste MP 2e 0,5 Ko, MP 3e 0,7, MP 1re 0,9, MP 4e 1,1 ; aucun plafond relevé. Les minéraux (+1,7 Ko) restent bloqués : découper les MP d'abord (/entretien).
**Tests** : suite complète verte (121 pages, dont unites.html nouvelle, suisse.html : empreinte suisse identique, poids.html, france, séparation) ; tools/poids.py ordre vert (toutes classes, empreinte identique) ; simulation _adapt_mesure.html#part=testeur identique avant / après.

## 08.12 — /entretien CHAPITRES À LA DEMANDE faits (branche agent/entretien, non publiée) ; rapport `archive/entretien_chapitres_demande_08-12.md`
**Fusions** : histoires-365 (avec app-visu7) et agent/app-ios fusionnées. **agent/app (minéraux) BLOQUÉE** : + 1,7 Ko par classe, les MP n'ont plus que 1 à 2 Ko (14mp 1'889 / 1'890). Après fusion : visu.html réparée (Chromium ignore tout replaceState au-delà de 200 en 10 s) ; faux positifs de vraisemblance (nouveaux trésors et histoires).
**Chapitres à la demande** (11e, 1re, 2e, 3e, 4e Collège ; 40 chapitres) : premier chargement = socle + chapitre en classe, en préparation, déjà travaillé (et les chapitres antérieurs qui partagent une notion) ; les autres à la demande (séance, leçon, À polir, préparation, Jour J, compétences, positionnement…), « Chargement du chapitre… », hors ligne sans le chapitre : message, accueil. Drapeau `CHAPITRES_DEMANDE` (build.py).
**Poids** (premier chargement, Ko gzip, reste) : 11e 1'452 → 1'386 (74), 1re 1'564 → 1'482 (82), 2e 1'632 → 1'580 (55), 3e 1'761 → 1'740 (23), 4e 1'876 → 1'855 (24) ; autres classes + 2 Ko (9e, 10e : 4–5 Ko de reste ; MP 1–2). **À décider** : plafond de « tous chapitres vus » (11e 1'461, 1re 1'575, 2e 1'648, 3e 1'768, 4e 1'884 ; proposé : mesure du 08.12 + 15 Ko). Aucun plafond relevé.
**Tests** : poids.py ordre toutes classes vert (empreinte identique, chaque chapitre ne touche que ses notions) ; suisse_ref.py --voir : 0 changement sur 1'617 (référence non régénérée) ; test_paquets (séance, préparation, À polir, compétences, hors ligne, changement de classe) et test_hors_ligne verts ; suite complète (120 pages, poids.html, suisse.html, france.html, séparation compris) : aucun échec.
**À faire** : /contenu : HINT_VAR.vol de 11e (indices par forme du 06.12, jamais actifs : engine.js chargé après) ; France (fr_act.js) pas découpée ; MP à découper avant les minéraux. Étape 2 faite : suisse_ref.py --voir affiche ; parcours niv10 graîné.

## 08.12 — /contenu VISION PAR COMPÉTENCE, PHASE 1 FRANCE (collège) faite (branche agent/contenu, non publiée) ; rapport `archive/contenu_competences_fr_08-12.md`
**Liens à préciser → 0 partout au collège** (6e 72, 5e 105, 4e 22, 3e 9). Les compétences sous 3 formes passent à 0 (4e 5, 3e 2). Sans question : 6e 13 → 11, 5e 34 → 22, 4e 15 → 13, 3e 13 → 12 ; le reste est trié dans le rapport (saisissables à écrire, souvent des figures ou des scripts ; non saisissables). Commits : 6e 4fe6410, 5e 99280d7, 4e e978f2a, 3e 4d702bb.
**36 formes nouvelles** (6e 8, 5e 22, 4e 4, 3e 2), avec des contextes français. Exemples : placer une fraction, nature d'une fraction, cercle circonscrit, nombres opposés, chances, nuage de points, formule y = kx à l'envers, problèmes de nombres premiers, estimer une probabilité par la fréquence, unité d'un résultat.
**Choix de lecture** : 4e.EG.07 (protocole de construction) ne garde que le contrôle d'un angle droit ; les calculs vont à EG.10 et les raisonnements à EG.11 (comme 3e.EG.08). Les formes listées mais jamais servies sont retirées de REF_FORMES.FR (4e, 3e).
**Séparation** : aucun changement suisse (fr_act.js fr6–fr3, fr_college.js, ref_formes.js partie France). volumes.py : lignes suisses identiques. suisse_ref.js n'a pas été régénéré.
**Poids** : aucun plafond relevé. FR gzip : 6e 1291, 5e 1602, 4e 1654, 3e 1735 Ko (plafonds 1670, 1704, 1735, 1760). poids.py ordre : ok.
**Tests** : pages ciblées vertes (après build.py). Suite complète (120) : verte, sauf parcours#section=niv10, échec aléatoire suisse (tirages non graînés, vert relancé seul deux fois → /entretien). Corrigé au passage : un piège de fracconv « compare3 » qui donnait la réponse. **À reporter** : la 5e reçoit un contexte suisse en proba (mot « GENEVE », générateur commun). La forme ucomp « erreur » de 3e donne toujours le même énoncé (45 km/h).

## 08.12 — décision de l'enseignant : CHAPITRES À LA DEMANDE AVANT LE 20.12 (« c'est essentiel pour l'app »)
Remplace « après le 20.12 » (07.12). Premier chargement = chapitre en cours + chapitres déjà vus ; les autres chargés à la demande. Agent /entretien juste APRÈS /contenu compétences France, avant les décisions de la 2e série. Tests : chapitre hors ligne, préparation d'évaluation et Engine.reprise multi-chapitres, carnet « À polir », empreinte suisse identique. À signaler aussi : `tools/suisse_ref.py --voir` n'affiche rien (json.loads sur objet JS) ; run_tests après `git checkout -- docs` exige un build.py avant (faux échecs poids 9e le 08.12).
File du 08.12 : (c) /contenu compétences France 6e → 3e : FAIT le 08.12 (ci-dessus ; reste : sans question saisissables, liste du rapport) ; (d) /entretien chapitres à la demande : FAIT le 08.12 (ci-dessus ; minéraux bloqués par les MP, plafond « tous chapitres vus » à décider) ; (e) décisions 2e série : FAIT le 08.12 (/app, branche agent/app-0812, ci-dessus ; question ouverte : ordre remédiation / pas à pas) ; (f) commentaires testeurs.

## 07.12 nuit — /contenu POINTS 4 À 7 faits (branche agent/contenu, non publiée) ; rapport `archive/contenu_notation_comp_07-12.md`
**4.** « ^ » et « _ » en \( … \) à la source (textes communs CH/FR, pièges, indices) : 0 hors formule sur 134 232 tirages. **5.** Sujets riches « (9e) », « (10e) » en France : francisés (€, lieux, vocabulaire, TVA 20 %, notes /20 ; crochet richFn → frRichEx, paquet frx) ou retirés (26 paires classe × exercice, 6e–4e, liste dans le rapport). **6.** 10FA1.05 : 2 → 5 formes (interp-prog, interp-lettre, interp-struct) ; 1.FO.04a : 2 → 5 (nb-preimages, lire-toutes-preimages, lire-vocab) ; volumes : < 3 formes 10e et 1re 1 → 0. **7.** 1re Collège : 19 liens par formes (plus de @), notes de compétence changées (accepté) ; tests lot_26_11 et ref_matu mis à jour.
**Poids** (plafonds inchangés) : défis morts retirés (ch4c_ana, ch1c_no, ch1c_geo, ch11_no2) ; reste le plus serré : 1re Collège 1,0 Ko, 3e 2,7, 4e 3,8. Référence suisse régénérée une fois (153 notions-profils sur 1 617). Outil : `suisse_ref.py --voir` n'affiche jamais rien (json.loads sur un objet JS à clés non citées) → /entretien.

## 07.12 soir — décisions de l'enseignant (2e série, « oui à tout »)
1. Poids : si le découpage fr_* ne suffit pas, marge France +15 Ko jusqu'au gel du 20.12 (décision explicite, à noter dans tools/poids.md) ; après le 20.12 : chapitres non travaillés chargés à la demande. 2. Paquet x (histoires, curieux) découpé : seulement les récits de la période. 3. Unités tapées : bonne unité acceptée, mauvaise → « Vérifie l'unité ». 4. « Pas encore vu en classe » visible dans la séance (notion hors programme jusqu'au chapitre en classe). 5. Remédiation : même forme, nombres plus simples, puis pas à pas. 6. Carte de progression : zone tactile 44 px, cases identiques. 7. La mine (agent/app3) : en réserve après l'ouverture. 8. Onglet Chantiers = liste des encours (tools/chantiers.tsv réécrit le 07.12, ancienne version dans l'historique git).

## 07.12 soir — DÉCOUPAGE FRANCE PAR CLASSE fait (agent /entretien, branche agent/entretien, non publié) ; rapport `archive/entretien_decoupage_fr_07-12.md`
**Poids : tout au vert sans relever de plafond ; marge provisoire France (+15 Ko) non utilisée.** France (Ko gzip, avant → après, reste) : 6e 1659 → 1284 (386), 5e 1697 → 1587 (117), 4e 1731 → 1636 (99), 3e 1764 → 1716 (44), 2nde 2061 → 2015 (51), 1re 2065 → 2001 (55), Tle 2064 → 2018 (31). Suisse un peu plus légère (−0,6 à −5 Ko : chargeur de index.html minifié, REF_FORMES découpé) mais toujours serrée : 1re 1563 / 1564, 3e 1762 / 1763, 4e 1879 / 1879 (0,4 Ko exact).
**Comment** : fr_2nde, fr_fin, fr_3e, ch4c_ana découpés en IIFE successives (contenu et ordre inchangés) ; morceaux d'autres classes retirés par segments entiers (build.py RETIRE_FR_CLASSE : 6e −23, 5e −5, 4e −3, 1re −fr_tle). Empreinte identique aux sources de master (18 profils, 10 graines, écran « Mes compétences ») ; tools/poids.py ordre : ok (classes, tout le code, nouvel élève).
**Noté pour plus tard** : paquet x par période (histoires, curieux).

## 07.12 soir — décisions de l'enseignant sur le bilan (« oui à tout »)
1. Poids : découper les fichiers fr_* par classe en priorité (/entretien), aucun enrichissement d'ici là. 2. FR_SHOW[12] (factor, distrib, idrem, eq2, puiss, tabsignes) VALIDÉ. 3. Fractions de comparaison irréductibles (fr_act.js) VALIDÉ. 4. « ^ » et « _ » visibles : écrire en \( … \) aussi dans les 114 textes communs CH/FR (changement suisse voulu, référence tests/suisse_ref.js à régénérer). 5. Sujets riches suisses « (9e) », « (10e) » servis en France : FRANCISER (étiquette de classe française, €, contextes, vocabulaire) si les maths sont au programme de la classe FR, sinon retirer en France. 6. 10FA1.05 et 1.FO.04a : écrire des formes de l'année (litconv, fimg). 7. 1re Collège : liens par FORMES (comme la 11e) même si les notes de compétence changent (l'enseignant est le seul utilisateur avant l'ouverture).
File : (b) /contenu points 4, 5, 6, 7 : FAITS le 07.12 nuit (ci-dessus) ; (c) phase 1 compétences France 6e–5e (liens à préciser 72 et 105) puis compétences saisissables sans question. ((a) découpage fr_* : fait le 07.12 soir, ci-dessous.)

## 07.12 — VISION PAR COMPÉTENCE, PHASE 1 SUISSE faite (agent /contenu, branche agent/contenu, non publiée) ; rapport `archive/contenu_competences_ch_07-12.md`
**Liens à préciser** : 11e 10 → 0, 1re 1 → 0 (formes par ligne : tools/ref_co.py FORMES ; 1re dans le paquet 12, riche_1c.js fin).
**Compétences < 3 formes** (avant → après) : 9e 5 → 0, 10e 3 → 1, 11e 3 → 1, 1re 14 → 1, 2e 4 → 0, 3e MA1 8 → 0, 3e MA2 11 → 0, 4e MA1 9 → 0, 4e MA2 19 → 0. Restent 10FA1.05 et 1.FO.04a (notion complémentaire hors de l'année) et 11ES1.03 (perspective, non saisissable). 20 formes nouvelles (ex. 1re groupement-somme / groupement-identite, 2e recip-intersection, 3e mediatrice-plan / oblique-parametre, 4e lieu-axe / sous-espace, 10e barres-echelle), le reste en rattachements. Formes de l'année : 9e 777 → 783, 10e 1049 → 1051, 1re 1138 → 1140, 2e 504 → 507, 3e 442/488 → 445/492, 4e 356/523 → 357/526. France inchangée.
**Sans question** : tri fait dans le rapport (démonstrations, constructions, tracés = non saisissables ; saisissables à traiter : 9e 4, 10e 1, 11e 5, 1re 5, 2e 3 — vocabulaire, énoncés en QCM, calculatrice, tangente au cercle, patrons, éléments d'une parabole).
**Poids : marge épuisée** — 1re 1564,5 / 1564, 3e 1763,4 / 1763, 4e 1879,2 / 1879 Ko (vert à l'arrondi) ; 9e–11e et 2e : 1,1 à 1,9 Ko. Toute forme de plus en 1re, 3e, 4e fera dépasser : à arbitrer (/entretien poids) avant la suite.
**Tests** : suite complète (120) verte sauf poids (France fr9, fr11, fr12, connu) ; pages ciblées vertes ; tests/suisse_ref.js régénéré (changement suisse voulu, 12 notions) ; ref_matu, lot_26_11, parcours dec27 : liens de niveau de 1re rétablis (1.AL.03a factor@1, 1.AL.03c factor@3, 1.FO.04a fimg@12, 1.FO.09a inter@1 + notion ajoutée).

## 07.12 nuit — POIDS FRANCE, pages de test, non-régression suisse (agent /entretien, branche agent/entretien, non publié) ; rapport `archive/entretien_poids_fr_07-12.md`
**Poids France : allègement sûr appliqué, insuffisant → À DÉCIDER (enseignant).** Hors du premier chargement français : ref_matu.js, ref_mp.js ; lignes du lycée de REF_FR hors du collège français (build.py RETIRE_FR_0712, tools/ref_fr.py). Empreinte française identique (poids.py ordre). fr6–fr10 dans le budget ; **manque 3 Ko en 3e, 9 Ko en 1re, 15 Ko en Tle** : tout le reste chargé en France y sert (crible de 41 morceaux suisses et des fichiers fr_*). Pistes chiffrées : tools/poids.md § « Budget France ». Plafonds non relevés : tests/poids.html reste ROUGE (fr9, fr11, fr12). Suisse identique (+4 octets gzip, table du chargeur).
**Tests** : suite complète (120) verte sauf poids (fr9, fr11, fr12, plafonds non relevés) ; comps_cycle et lessondump au vert (sources relatives, verdict) ; france.html et ref_fr.html chargent la liste de build.py → défaut réel corrigé (fr_act.js : fractions réductibles à « taper » refusées) et attentes périmées mises à jour ; **tests/suisse.html** (suite) = non-régression suisse avec pièges et indices, référence tests/suisse_ref.js (`python3 tools/suisse_ref.py` pour un changement suisse VOULU seulement).

## 07.12 nuit — PASSE LYCÉE FR 2 faite (agent /contenu, branche agent/contenu2, non publiée) ; rapport `archive/contenu_lycee_fr2_07-12.md`
**À VALIDER par l'enseignant — reprises de Tle (commit séparé f401f90)** : FR_SHOW[12] = factor, distrib, idrem, eq2, puiss, tabsignes (formes propres à la Tle : exp, ln, signes de dérivées ; appui : « Pour prendre un bon départ » Sésamath Tle, programme AN.04, AN.07–10, AN.13 ; quartiles écartés). Simulation 36 semaines, 1er essai très faible / faible / moyen / fort : 34,6 / 37,3 / 57,9 / 78,3 → 62,6 / 67,2 / 69,7 / 78,3 %. Variante : + notions de 1re (expfn, derivregles, tangente, suites, probcond) : aucun gain, non retenue.
**Vision par compétence (2nde, 1re, Tle)** : liens compétence → formes précisés (à préciser 59 / 53 / 41 → 0) ; compétences sous 3 formes 6 / 3 / 2 → 0 (formes nouvelles : Tle récurrence divisibilité / initialisation, asymptotes exp / ln, continuité par morceaux / partie entière / image d'une suite, base du cube ; 1re approximation affine, projeté et distance, notations de X, nombre d'extremums, signe du trinôme ; 2nde irréductible, encadrements, droites, arbres / tableau en %) ; formes de l'année 738 → 754, 742 → 759, 503 → 608 ; rappels de technique ajoutés (lessons2.js, frx).
**Testeurs ronde 7** : n° 9 signes doubles 0 restant ; n° 10 « coefficient directeur » dès la 3e (FR_PENTE étendu, routes exclues) ; n° 13 « racines » (FR_ZERO) ; n° 11 textes avec « ^ / _ » visibles 189 → 114 : tous les fichiers français faits. **À décider** : le reste est dans des fichiers communs avec la Suisse (ch4c_ana, ch3c_geo, ch1c_alg…) : TeX pour les deux, ou affichage en indice et exposant dans app.js (/app). Les signes doubles des fichiers communs ont été corrigés pour les deux (texte de piège seulement ; _chhash suisse identique).
**Reste Sésamath** : positivité par récurrence, conjecture de formule, seuil par boucle, gendarmes.
**Tests** : pages ciblées (9) vertes ; suite complète (119) verte sauf les échecs connus comps_cycle, lessondump, poids (fr12 2061 > 2049 Ko gzip, plafond non relevé) et poids.py ordre (docs/ non reconstruit) ; profils suisses identiques (_chhash, 38 808 tirages).

## 07.12 soir — FILE DES AGENTS (un à la fois, bilan à l'enseignant le soir seulement)
**VISION PAR COMPÉTENCE (décision de l'enseignant, 07.12 soir : « je préfère vraiment si l'app a une vision par compétence » ; choix « fondation puis élève »)** — remplace l'ordre par classe ci-dessous.
Phase 1 (fondation) : chaque forme de question rattachée à sa compétence officielle, partout (REF_FORMES complété, Suisse et France) ; enrichissement et contrôles PILOTÉS PAR COMPÉTENCE : onglet « Compétences (formes) » du suivi (tools/volumes.py ; rouge < 3 formes, jaune lien à préciser, gris sans question). Mesure du 07.12 : lien à préciser FR 6e 72/94, 5e 105/151, 4e 22, 3e 9, 2nde 59/91, 1re 53/60, Tle 41/52, 11e 10, MP1 48/62 ; < 3 formes : 4e Collège MA2 19/81, 1re Collège 14, 3e Collège MA2 11, 4e Collège MA1 9, 3e Collège MA1 8 ; sans question : FR 5e 34, 9e 14, FR 6e 13, FR 3e 13, FR 4e 15, 1re Collège 10 (dont démonstrations et constructions hors saisie). Agents : une classe à la fois, d'abord préciser les liens (sinon les comptes sont faux), puis enrichir les compétences rouges, puis traiter les grises saisissables.
Phase 2 (élève, après la phase 1) : séances, progression et bilans exprimés par compétence — conception à proposer à l'enseignant avec captures avant toute mise en œuvre. **Cadre validé (07.12 soir) : modèle à deux couches** — l'élève s'entraîne par notion / chapitre (porte d'entrée, ce qui se fait en classe) ; l'app mesure et rend compte par compétence (bilans, « Je sais… », préparation, parents, vue enseignant) et le moteur cible les compétences faibles ou jamais testées ; pas de codes ni de séances émiettées côté élève.
**ENRICHISSEMENT DE TOUTES LES CLASSES QUI EN ONT BESOIN** (décision de l'enseignant, 07.12 soir), après les items ci-dessous. Mesure : onglet Volumes du suivi (tools/volumes.py ; formes = contextes distincts sur 30 tirages, niveaux 1–3 des notions de l'année). Formes par notion au 07.12 : 3e Collège 13,4 (8 niveaux < 3 formes), 2e Collège 13,6, FR Tle 14,8, 1re Collège 15,0, FR 5e 15,3, FR 6e 15,4, 9e 15,9 ; les autres ≥ 17. 4e Collège : 18,7 par notion mais 19 notions seulement en MA1 (356 formes) → enrichir aussi en volume. MP1 13,5 (12 niveaux < 3 formes) : MP en suspens, en dernier. Ordre proposé : 3e Collège, 2e Collège, (FR Tle avec la passe lycée), 1re Collège, 4e Collège, FR 6e–5e, 9e. Une classe par agent ; remesurer avec tools/volumes.py avant / après.
Vérifié 07.12 : « étape finale fausse en expr/set/pair : seulement Pas tout à fait » = mineur, le corrigé complet (avec la réponse) s'affiche juste après la dernière étape (app.js runGuide, fin) → pas de correctif.

## 07.12 soir — CHANTIER MOTEUR fait (agent /contenu, branche agent/contenu, non publiée) ; rapport `archive/contenu_moteur_07-12.md`
**1. Suisse, « prérequis maîtrisé non remobilisé » : NON étendue** (condition non remplie). Simulation 36 semaines, 25 graines (11e, 1re, MP1 ; 9e–10e sans effet) : la règle pour tous divise les rappels inutiles (11e faible 8,3 → 1,9 % des questions, 1re moyen 4,2 → 0,6 %) mais les faibles réguliers perdent (1er essai 11e 50,8 → 48,8 %, MP1 52,3 → 50,5 % ; séances en difficulté +3 points ; MP1 très faible 31,2 → 29,8 %) : pour eux, le prérequis maîtrisé est une réussite. Variante « espacée » (pas de rappel s'il a été posé depuis moins de 7 jours) : même perte. Variante « sauf élève en difficulté » : faibles intacts, gain minime (11e moyen 2,6 → 1,9 % d'inutiles). **À décider** : adopter « sauf difficulté » ou en rester là (proposé : en rester là, revoir avec les données réelles des élèves).
**2. France, reprises (commit 8b0351a)** : Engine.reprise (CH : n.again inchangé ; FR : againFR, FR_SHOW) lu par isRecent et prevPenalty ; réglage propre : reprise après les notions de l'année (prevPenalty, sauf ratée ou prérequis d'une notion qui coince) et, au collège, reprise antérieure à l'année précédente hors créneau d'automatisme sauf si le parcours la demande (Engine.repriseAncienne). Corrige aussi des collisions d'années (CH 12 lu comme Tle : 10 notions de collège « récentes » en Tle, 24 en 1re, 15 en 2nde). Notion-niveau la plus servie : 3e 7,0 % (prop 1, essai sans réglage) → 3,7 % ; 4e 5,4 → 3,0 %. Année : 3e moyen 18,0 → 24,7 %, fort 83,5 → 85,8 % ; 4e ≈ (25,5 → 24,6 ; 84,6 → 85,8). Faibles : 1er essai 4e 29,4 → 34,0 %, 3e 38,5 → 48,1 %. 2nde–1re : la remobilisation fantôme (53 à 77 % des questions) devient automatismes déclarés. Plans et tirages suisses identiques (simulation 125 parcours ; _chhash 38 808 tirages).
**À décider (Tle)** : régression des faibles et moyens de Tle (1er essai 68 → 39 % et 72 → 57 %) : ils vivaient de notions de collège servies par erreur ; la Tle n'a aucune reprise déclarée. Essai FR_SHOW[12] = factor, distrib, eq2, idrem, quartiles → faible 66,9 %, moyen 68,9 %, année du moyen 21,5 → 43,8 %. Choix des automatismes repris en Tle = décision de contenu (non appliqué).
**Tests** : pages du moteur et ciblées (parcours, plusdefi, defis9, adaptivite, france, separation, primaire, test : 17 pages) vertes ; suite complète (119 pages) verte sauf poids (connu, budget France), tools/poids.py ordre (docs/ non reconstruit, attendu), comps_cycle et lessondump (« aucun résultat écrit », même échec avec l'engine.js de master : non lié, à voir par /entretien).

## 07.12 soir — décisions collège FR appliquées (agent /contenu, branche agent/contenu, non publiée) ; rapport `archive/contenu_decisions_fr_college_07-12.md`
**Fait (un commit par décision, profils FR seulement)** : (1) somme des angles d'un triangle CONFIRMÉE en 6e (6e.EG.15–16), rien à changer ; (2) 3e fracsimp et distrib niveau 1 : forme dominante 47 % → 17 % et 36 % → 19 % (contexte dominant 47 → 21 %, 68 → 19 %), automatismes du brevet (irréductible à partir des décompositions données, laquelle est irréductible, simplifier en une fois ; coefficient de x d'un produit, QCM du bon développement) ; (3) 4e aire1 niveau 1 : 15,8 % → 1,2 % des questions simulées. Cause : hauteurs5 coincée toute l'année → son prérequis aire1, déjà maîtrisé (m = 1), remobilisé à chaque séance (Engine.oldNeed) ; corrigé pour la France (prérequis maîtrisé non remobilisé) ; et robots français mal calibrés dans tests/eleves.js (ELO_REF lu sans harmos : 4e à 850) corrigé. aire1 non enrichi (inutile à 1,2 %) ; (4) Yohaku ajouté aux automatismes (automat) de la 6e à la 3e : entiers (6e), relatifs (5e sommes, 4e sommes et produits), décimaux, fractions, expressions ax + b (3e) ; réponse unique par résolution de proche en proche (= pas à pas), figure SVG avec « ? », 7 à 19 % d'automat ; (5) cercle6 notion complète de 6e (rayon / diamètre / corde sur figure, vrai-faux, lecture de figure, corde ≤ diamètre, balles alignées ; 6, 5, 5 contextes ; leçon, compétences, TECH) ; périmètre : au programme de 6e (GM.01–03) mais dans « disque » ; (6) « apprentis » corrigé à la source (ch_mp2.js, defis.js lisent Engine.curProf : élèves du collège, bus).
**Suisse inchangée** : 25 760 tirages CH (11 profils, toutes notions, niveaux 1–4) identiques à master cf2df40.
**À décider (enseignant)** : même règle « prérequis maîtrisé non remobilisé » pour la Suisse ? ; Engine.isRecent / prevPenalty lisent n.again (suisse) même en France (catalog lit againFR) : corriger fait passer les reprises de 6e au niveau 1 en tête des automatismes de 4e–3e (prop 5,9 %, fracsimp 5,3 % en 3e) → à traiter avec un niveau propre des reprises (chantier moteur).
**Tests** : pages ciblées 14 / 14 ; suite complète verte sauf plusdefi et poids (connus) et poids.py ordre (docs/ non reconstruit : attendu avant publication).

## 07.12 soir — décisions appliquées (numer 9e, automatismes 1re, trois plans) ; agent /contenu, branche agent/contenu2, non publié ; rapport `archive/contenu_decisions_07-12.md`
- **numer en 9e seulement** (16b36dc) : CH [9], ni romain ni binaire ; N1 positionnel / égyptien, N2 valeur d'un chiffre, puissances de 10, dizaines et centaines contenues, N3 base 60, h-min-s ; défis billets, relais ; 9NO1.01 → decread + numer ; plusdefi vert sans toucher la graine. Simulation 9e moyen_regulier (élèves en difficulté) : graines 3–12 sem. 5 : sans numer 7/10, ancienne 2/10, nouvelle 3/10 ; graines 3–52 sem. 4–6 : 51 % / 43 % / 47 % — indicateur très bruité, numer ne pénalise pas.
- **autoea** (5b775b9) : « Automatismes de l'épreuve anticipée », 1re française seule, chapitre Automatismes en tête ; 6 + 8 + 6 formes, défi série express ; 2nde.AU (15 lignes) et 1re.AU.03–04 rattachées à l'exécution ; oracles dans recalc_oracles_frl.js (300/300).
- **posrel Tle** (6dd2df7) : trois-plans écarté en Tle (HORS_FR, règle ["trois-plans", 0, 12]) ; niveau 3 + « droite orthogonale à un plan, paramètre m » ; leçon de Tle sans système 3 × 3 (LESSON_FR_G.posrel). Suisse inchangée.
- **pscal3d « projection-longueur »** : confirmé par l'enseignant, gardé.
- Tests : demandés au vert ; suite complète verte sauf poids (≈ + 8 Ko gzip, déjà sur master, plafonds non relevés) ; poids.py ordre vert relancé seul.

## 07.12 — Enrichissement France collège (6e → 3e), agent /contenu ; rapport `archive/contenu_enrichir_fr_college_07-12.md`
**Fait (branche agent/contenu, non publié)** : 51 notions enrichies de formes propres à la classe, surtout au niveau 1 (automatismes, modèle : séries de calcul mental et automatismes du brevet de coopmaths.fr) — 6e 17, 5e 16, 4e 7, 3e 11 ; notions des classes précédentes sans formes de la classe reprises avec des formes françaises (5e 5, 4e 30, 3e 42) au lieu du générateur suisse, sauf vitesse, echelle6, symax, fracconv (le générateur y est plus varié). Couples notion-niveau servis dont les contextes augmentent : 6e 18, 5e 29, 4e 42, 3e 50. Ex. 3e eq1 niveau 1 : 6 → 9 contextes, forme dominante 64 % → 28 %. Corrigé en passant : recette de 5e (« 80 ÷ 6 = 13,333333 »), « tester une égalité » à 50 % des tirages d'eqverif, étagère de pythrec, chaîne cassée par des noms de constantes en double (formes invisibles). Suisse inchangée (9'324 tirages identiques à master).
**Décidé par l'enseignant le 07.12** (un commit chacun, profils FR seulement) : (a) 3e eq2 niveau 3 : « (x + 3)(x + 5) = 35 » (pas-zero) retiré, remplacé par « facteur commun puis produit nul » ; (b) vérifié au BO : angles opposés par le sommet / adjacents / supplémentaires = 5e (5e.EG.18), retirés de la 6e ; secteur de disque absent avant la 3e (HORS_FR_TXT, leçon et indice du disque ; diagrammes circulaires et patron du cône gardés) ; 2³ = 5e (5e.NC.49–52), retiré du récit « Quatre couleurs » en 6e ; (c) angles adjacents / opposés / supplémentaires servis en 5e (reprise d'angtype).
**À confirmer (enseignant)** : la somme des angles d'un triangle est au BO 2025 de 6e (6e.EG.15–16) : angtri gardé en 6e (sans angles adjacents ni « alignés »). 3e fracsimp et distrib niveau 1 : une forme fait la moitié des tirages (à diluer ?). Yohaku (CAN 6e) absent : à ajouter ?
**Reste** : 6e cercle6 sans formes de 6e (générateur commun) ; anomalie de simulation 4e aire1 niveau 1 = 14 % des questions (remobilisation via hauteurs5 → aire1 ?) ; « apprentis » (contexte suisse) dans des formes du générateur servies en France (statfreq) ; poids : France + 8 à 20 Ko gzip au premier chargement (fr6–fr9), Suisse déjà au-dessus des plafonds sur master (+ 8 Ko) : plafonds non relevés, à arbitrer (/entretien poids). Suite complète verte sauf poids et plusdefi (déjà rouge sur master).

## 07.12 matin — décisions de l'enseignant (validées en bloc)

- 11e : HORS_CO[11] confirmé. rel / prio en 9e : inchangé.
- Chiffres romains et binaire → maths curieuses : notion numer retirée des séances suisses (c6c516d, revient sur « numer gardée en 9e » du 01.12) ; 4 trésors sur histoires-365 (d52fc9f : date romaine, binaire, base 60, multiplication égyptienne ; 369).
- France (appliqué par les agents /contenu du jour) : Tle produit vectoriel / plans paramétriques / distance point-plan retirés ; arctan 1re retiré ; 3e « (x + 3)(x + 5) = 35 » retiré ; hors-programme probables vérifiés au BO ; grille de 2nde réduite aux automatismes ; angles de 6e → 5e.
- Enrichissement France lancé (collège, lycée) ; références des notions : maths-et-tiques.fr, manuel.sesamath.net, coopmaths.fr (automatismes surtout) — modèles, jamais de copie.
- Pas de publication le 07.12.

## 07.12 — Enrichissement France lycée (agent /contenu, branche agent/contenu2, non fusionné) ; rapport `archive/contenu_enrichir_fr_lycee_07-12.md`
**Décidé par l'enseignant le 07.12** (profils FR seulement, un commit chacune) : (a) Tle espace sans produit vectoriel (défi trois points), plans paramétriques ni formule de distance point-plan ; formes vecteur normal, plan orthogonal à une droite, plans perpendiculaires, plan médiateur, projeté orthogonal, distance par le projeté, tétraèdre, défi distances ; (b) 1re : arctan retiré (tangente-4) ; (c) vérifié sur le programme 2019 : asymptote oblique et a³ − b³ hors programme en Tle (retirés ; limite d'un taux d'accroissement à la place), arrangements / tirages simultanés réservés à la Tle ; (d) grille « Je sais… » de 2nde : 10 lignes de collège au plus (`JJ_FR_GARDE[10]`, 169 → 93 lignes).
**Enrichi** (FR seulement, morceaux fr11 / fr12, registres `FN11` / `FN12` + `plus()`) : 26 notions, niveau 1 d'abord sur le modèle des automatismes (MathALÉA, maths-et-tiques) — Tle : tvi, derivseconde, eqdiff, primitives, intparties, lnfr, trigfr, suitelim, sommeva, etudefct, pscal3d, droite3d, aireint, limites, plans, distances, compo, limitinf, derivcomp, vect3d ; 1re : distrib, probcond, derivregles, nbderive, tangente, pscal. Ex. tvi niveau 1 : 4 → 23 formes, 3 → 5 contextes.
**Poids** : poids.html déjà en ÉCHEC sur master 452924e (≈ + 8 Ko gzip partout) ; cette branche ajoute fr12 + 17 Ko, fr11 + 3 Ko ; plafonds non relevés → /entretien.
**À décider (enseignant)** : automatismes de 2nde (fractions, puissances, proportions, conversions, probas simples) masqués en 1re alors que l'épreuve anticipée les couvre ; posrel « trois plans » (hors programme ?).
**Reste** : niveaux 2–3 de Tle à 3 contextes (compo, etudefct, vect3d, droite3d…), récurrence, TSA4-2, manuel.sesamath.net non consulté.

## Nuit du 06 au 07.12, 7e ronde — parcours France avec erreurs (3e, 1re, Tle : 18 points dont 4 graves) et non-régression des correctifs communs (11 points dont 2 graves) ; rapports `archive/testeur_fr_parcours7_07-12.md`, `archive/testeur_nonreg7_07-12.md`
**Corrigé sur master (non publié)** : étape finale du pas à pas ajoutée seulement si la dernière étape n'est pas DÉJÀ la réponse, jugé par équivalence (checkAnswer de la question) et non par texte (1'162 ajouts en trop : polyop, factor2, f'(x)…) ; statut « form » (bonne valeur, autre forme) redemandé avec le message dans le pas à pas ; valeur d'étape en fraction jamais pour un entier ni une valeur minuscule (« 0/2 », « 18000/2 ») ; pièges d'ensemble TSet enfin déclenchés (44 sur 292 jamais affichés) ; hideAns : plus de coupe sur les petits entiers (80 % de faux positifs), mais « une seule solution / aucune / deux solutions » cachées au 1er essai ; eq2disc : message lisible sans la réponse ; 3e : « (−2)² = 4 … attention −2² = −4 » ; accords « coefficient directeur » (Quel, le même, positif) ; PGCD retiré des corrigés français ; « le temps (h) » gardé ; indices par forme eqfrac / relrep ; « qu'un / d'une ».
**Reste (ronde 7)** : hideAns ne voit pas les réponses en fraction, ensemble, couple ou expression ; « (x − −4) », « 2x + -3x » ; « pente » en 3e et au lycée hors droites (72) ; « ^ » et « _ » visibles dans des indices et pièges du lycée (297 : « P_A(B) », « e^(ax + b) ») ; indices hors sujet en 3e (diagr, solides, premiers) ; « zéros » dans l'énoncé de trinfact-3-3 ; 3e « (x + 3)(x + 5) = 35 » hors programme (pas-zero niveau 3, à décider) ; leçons 2nde–Tle « pente » et « h » ; ratio : négatifs et décimaux ; étape finale fausse en expr/set/pair : seulement « Pas tout à fait ». **Outil** : tests/france.html et ref_fr.html ne chargent pas trx.js ni d'autres fichiers de build.py (formes FR de 3e et du lycée absentes de ces pages) → /entretien.

## Nuit du 06 au 07.12, 6e ronde — parcours France avec erreurs (5e, 4e, 2nde : 20 points dont 3 graves) et non-régression des passes globales (9 points dont 2 graves) ; rapports `archive/testeur_fr_parcours6_07-12.md`, `archive/testeur_ch_nonreg6_07-12.md`
**Corrigé sur master (non publié)** : pas à pas qui s'arrêtait avant la réponse (19 % des questions de 5e : « Bravo, tu as reconstruit la solution » après le seul dénominateur commun) → étape finale « Et maintenant, le résultat ? » ; 2nde : « zéros » d'un nombre plus changés en « valeurs qui annulent », unité « h » plus changée en « p » (droitesinter), « exclues ». Passes de la nuit resserrées : « c'est » en début de ligne reprend sa majuscule (≈ 1'080 textes) ; exactEq ne touche plus « 4t + 4 ≈ 4t » ni un calcul qui reprend une valeur arrondie (« 3 + 0,83 ») ; « 1( » retiré seulement devant une parenthèse avec opération, jamais dans l'énoncé ; leçon pscal3d : « · » partout (produit scalaire protégé dans frDom).
**Corrigé aussi (ronde 6)** : diagnostic du 1er essai sans la réponse (hideAns) ; valeur d'étape en fraction ; « coefficient directeur » au lycée (sauf pente d'une route) ; « × et ÷ ont la même priorité » ; angtri sans « : » ; simplification sans PGCD au collège ; eq1 « donc x = x » ; « Racines : » ; « Trouve l'expression M ».
**Fait ensuite** : ratio 4e (« 1 : 3 », ordre, « 9 ; 27 ») ; volpave (différence dans le corrigé).
**Reste (ronde 6)** : indices génériques hors sujet à la 1re erreur (multdiv, relrep, solides, eqfrac, puiss, rac, quadri) ; appllin / polyexpr (−1 d'une combinaison) ; mineurs 16–20 du rapport (français, « nombre mixte », corrigés non simplifiés, milliers, piège en double).

## Nuit du 06 au 07.12, 5e ronde — leçons France (lycée/collège) et 11e CO ; rapports `archive/testeur_fr_lecons5_07-12.md`, `archive/testeur_ch11_t5_07-12.md`
**Corrigé sur master (non publié)** : fraction exacte avant « ≈ » dans les corrigés (« = 2000/3 ≈ 666,67 », fracOf) ; « 1 × 10ⁿ » gardé en France (FR_UN, corrige_valeur fr/frl à 0 écart) ; sys2 « −·1 » ; produit scalaire de n-uplets et « u · v » gardés avec le point en France (pscal3d, distances) ; colonBreak ne met plus de majuscule aux variables (F''(0), X², X + 3, I et −i) ; « ≈ » écrit en dur devant une valeur exacte → « = » (exactEq, textes de corrigé seulement, expression purement numérique, sinon intact).
**CONFIRMÉ (enseignant, 07.12)** : 11e — HORS_CO[11] retire aussi « nombre entier/pair/impair qui suit » (litelab) et l'aire/périmètre/trapèze à entiers positifs (valnum 2), déjà retirés de la 10e (test parcours mis à jour : « écarté en 10e et en 11e »).
**À surveiller** : tests/questions.html, section qcm, 1 échec intermittent (07.12 vers 2 h, non reproduit en 6 reprises).
**Corrigé aussi** : coefficient 1 omis partout (coef1 : « 1x », « − 1(…) ») ; fraction au carré entre parenthèses (contrôle 11e/1re dans enonces) ; « une école », repas à l'école / à la maison (plus de collège ni demi-pension en Suisse).
**Reste (5e ronde)** : « Un autre sujet » presque identique ; 27^{1} ; milliers sans apostrophe ; « au dixième » demandé pour un résultat entier (thales 3) ; leçons au-dessus du programme FR (decdiv 6e, eq1 / structexpr 5e…) ; « · » dans des leçons FR ; « zéros » vs racines au lycée. À décider : niveau de rel / prio en 9e ; numer (chiffres romains).

## Nuit du 06 au 07.12, fin — 4e ronde : non-régression Suisse (8 points) et France « Je prépare » (12 points dont 3 graves) ; rapports `archive/testeur_ch_nonreg_07-12.md`, `archive/testeur_fr_prep4_07-12.md`
**Corrigé sur master (non publié)** : régressions du filtre « ≈ » de la nuit (écritures périodiques « 0,6363… » touchées, énoncés de fracper, « 10⁻⁶ ≈ 0,000001 ») → approxLong limité aux corrigés, jamais devant « … », zéros ≠ période ; test complet du Jour J : chaque notion choisie interrogée (ligne du référentiel restreinte à la notion si partagée ; compétences d'abord, règle du 30.11 gardée ; contrôles dans `tests/ref_fr.js` et `tests/ref_co.js`) ; QCM d'estimation (« Environ quel pourcentage… ») sans choix à ±1 ; « Je sais… » : tous les verbes coordonnés à l'infinitif ; sujet papier sans consignes de clavier ; sujet : 6 automatismes au plus (durée) ; recentCalc limité aux suites ; stats-4 FR tiré (plus le même Yanis) ; « logarithme népérien ».
**Reste à faire** : corrigé en « ≈ » alors que la réponse attendue est une fraction exacte (prop-3, grandmanq-3, droitesrem-3, geocomb-3, trigrel-3 : écrire la fraction avant le « ≈ » ou valeurs qui tombent juste, /contenu) ; arrondi partiel dans une chaîne de calcul (« ≈ 0,3333 » puis « 9 · 0,333333 = 3 ») ; formes ignorées quand row.forms n'a pas la notion (3e.NC.10 testé par (x + 8)²) — lié à la priorité REF_FR forms ; partie C sans raisonnement (26 % → 12 % des questions de C après le correctif du 07.12 : autres graines et notions pour le « Vrai ou faux ») ; lignes en double dans une grille ; « au millième » mais « ≈ 0,87 » (fonction A des banques riches) ; libellé multdiv lourd en 9e.

## /app 06.12 soir — visualisations, lot 7 (branche agent/app-visu7, À FUSIONNER ; rapport `archive/app_visu_06-12_lot7.md`)
- Sept nouvelles, un commit chacune, après « Devine » : #v-inscrit (angles, Suisse seulement), #v-diviseurs (premiers, après
  le pommier), #v-ensembles (ensco 9e), #v-carre (f2formes, Collège et 1re FR), #v-cone (volcone 11e), #v-trigsim (trigo),
  #v-boite (quartiles ; 2nde FR). Écartés : multdiv (le geste est le défi), airelat (pas de cône en 10e), ensembles
  Collège/2nde (intervalles). Détail : tools/visualisations.md § « Lot 7 ».
  Planche : `5min2maths-presentation/controle/visu_06-12_lot7/index.html` (**à montrer à l'enseignant**).
- Tests visu.html et visu_fr.html verts à chaque commit (mesures sur le dessin, 360 px, départs ≠ défis).
- **Poids (signalé, plafonds non relevés)** : master dépasse déjà de 1 Ko gzip (9e, 11e, 13e–15e) ; le lot 7 ajoute < 1 Ko
  (titres et branchements au premier écran) : 10e et 12e passent aussi à +1 Ko. explo.html rouge (« Le chiffre de Vigenère »,
  contenu de master, sans lien avec le lot 7).
## Nuit du 06 au 07.12, suite — 3e ronde de testeurs France (collège 23 dont 5 graves, lycée 20 dont 4 graves) ; rapports `archive/testeur_fr_college3_07-12.md`, `archive/testeur_fr_lycee3_07-12.md`
**Corrigé sur master (non publié)** : sujet de préparation qui ne tirait jamais certaines notions du chapitre (A = 5 premières, B = 4 premières ; banque riche : A dans la banque seulement) → B au hasard, A d'abord sur les notions non couvertes (5 à 8 questions en A, plus long qu'avant ; test 30 sujets par chapitre FR et CH dans `tests/france.html`) ; décimaux de calculatrice présentés comme exacts dans les corrigés (« 350 : 6 = 58,3333333333 ») → « ≈ » arrondi (`approxLong`, finalize, Suisse et France) ; « (x + 2)-x ≤ 0 » (facteur −x entre parenthèses) ; « le  du total » (proba6) ; corrigés écrits (tabform5, motifs) ; coureuse de trail à 48–75 km/h (autodnb) ; course d'école / camp de ski en France ; « 2 et 22.5 » et √ en 5e (multdiv) ; « 2/4 = 2/4 » (fracrep) ; produit scalaire « n · u » gardé en France.
**Corrigé sur histoires-365** : 365 trésors atteints ; lotto marqué CH, « pièce de 5 CHF », astrolabe et Suisse, course d'école (petits) ; « Swiss » dans le contrôle des trésors.
**À décider (enseignant)** : Tle « Géométrie dans l'espace » : produit vectoriel (plans-4 troispoints), plans en équations paramétriques, formule de distance point-plan → hors programme 2019 (sûr pour les deux premiers) : retirer en France ? arctan en 1re (tangente-4).
**Reste à faire (/contenu)** : défis de géométrie et d'analyse en texte brut, vecteurs sans flèche (colin-4, droite3d-4, posrel-4, vect3e-4, intparties-4…) ; plans nommés π, \vec{AD} en 2nde ; stats-4 (même problème de notes 15 fois sur 21, NDEF figé) ; « logarithme naturel » ; accords (« les courbes se coupent-ils ») ; ratio « dans une classe » de 132 élèves ; « 9,8 milliards d'habitants » ; nappe de 24 m ; deccomp-3 ambigu ; job d'été à 17,50 €/h ; « 8.55 » (piège decarr) ; « 1 × t », « 1x » ; volpave ; « ((−5)) » ; décimaux au milieu d'une chaîne de calcul (« 0,416667 × 60 ») non traités par approxLong.

## Nuit du 06 au 07.12 — testeurs France (collège 24 problèmes dont 6 graves, lycée 22 dont 8 graves) ; rapports `archive/testeur_fr_college_06-12.md`, `archive/testeur_fr_lycee_06-12.md`
**Corrigé sur master (non publié)** : QCM du test rapide limités aux valeurs POSSIBLES (0–2 solutions, probabilité entre 0 et 1, comptages entiers et ≤ 2g + 2, longueurs positives, écart ≥ 3 % ou 2 arrondis, « valeur exacte » jamais en ≈ ; `src/qcm.js`, `tests/questions.html`) ; « Ton point de départ » du lycée FR en chapitres du lycée (plus « Collège · » partout ; `engine.js` themeLevels → themeKey, `tests/denominations.html`) ; « amplifier », « Multiplier des monômes », « fonction du premier degré » traduits en France (FR_WORDS) ; axe de symétrie (d) de la 6e plus traduit en « axe des ordonnées » ; π · r², n · … → × ; coefficients et exposants 1 simplifiés en France (FR_UN : e^{1}, −1 × 3^n, −1π/3, x^{1}) ; f définie dans recurrence-2 et tvi-3 ; pièce « truquée » jamais à 0,5 ; piège automat-2 qui donnait le résultat exact ; écriture inclusive au point médian reformulée neutre (« À toi de jouer : bonne chance ! », « Ta séance s'était arrêtée… », parents, présentation) ; classe envoyée avec commentaires et statistiques suffixée « FR » (statNiveau) ; intitulés officiels > 100 caractères raccourcis automatiquement en France (jjCourt, l'officiel au toucher) ; eq2disc : touches 0–2 ; « Hérédité » à la ligne ; chips qui passent à la ligne.
**Corrigé sur histoires-365** : 8 trésors et 7 récits suisses marqués `sys: "CH"` ; contrôle des trésors en France dans `tests/france.html`.
**Poids** : plafonds relevés de 1–2 Ko (nouvel élève 723, 10e 1335, MP 1re 1483, 1re FR 2043, 11e–15e +2), signalé à l'enseignant ; à reprendre par le budget de /entretien (agent/entretien).
**Reste à faire (France)** : répétition suitelim (4 causes : anti-répétition par énoncé et non par calcul, notions jumelles suitelim / recurrence / suitedef, planPrep sur 1–2 notions, jumeau après erreur) → /contenu ; corrigés à étape manquante (recurrence-1, lnfr-2, primitives-3) ; « séparés » → « séparées » (racines), « axe des x » ; ÷ dans des corrigés de Tle ; élision « de un cylindre » (q-solides-2) ; « Réponse de l'étape » en décimal pour une valeur exacte ; TeX brut « 1\,000 » d'un piège (automat-1-qpr) ; ticket de bus en CHF sur l'accueil avant le choix du pays ; intitulés de 2nde abîmés par la copie PDF (« 𝑥 = , (–1) ») ; élèves faibles de lycée renvoyés à des révisions de 5e–6e ; peu de variété sur certaines notions de lycée.
**À décider (enseignant)** : hors programme probable — asymptote oblique par division de polynômes et a³ − b³ en Tle, arrangements en 2nde, angles opposés par le sommet en 6e, secteur de disque en 5e, 2³ en 6e (à vérifier sur le BO).
**2e ronde collège (rapport `archive/testeur_fr_college2_07-12.md`, 19 problèmes dont 3 graves)** — PRIORITÉ /contenu : dans « Je prépare mon évaluation » (grille, test rapide, test complet), la question tirée ne teste pas la LIGNE de la grille en France : les lignes REF_FR n'ont pas de `forms` (jjBuild prend n'importe quelle question de la notion ; 6e « symétrique d'un point » testé par le nombre d'axes d'un pentagone ; 5e : 14 lignes de proportionnalité testées par la même recette). À faire : `forms` par attendu dans src/ref_fr.js, comme ref_co (CO), contrôle dans une page de test. Corrigés cette nuit : intitulés « Il … » mis à l'infinitif sous « Je sais… » (jjSais), têtes « … suivantes : » ; cible ; TeX brut (fourmis, bougies) ; « · » entre mots des outils de trésors ; « fonction du premier degré » (regex \b après « é ») ; « sûr·e », « arrêté·e » ; mockVF (le prénom donnait la réponse) ; « Écris le monôme ». Restent : TeX brut decmul-3 (« 1\,000 ») et uaire-1 (« 10\,000 cm² ») ; intitulé 5e.NC.40 abîmé ; angtri et angles adjacents / opposés dans la progression de 6e (à décider).
**2e ronde lycée (rapport `archive/testeur_fr_lycee2_07-12.md`, 14 problèmes dont 3 graves)** — même défaut que le collège : `REF_FORMES` n'a aucune entrée en 2nde, 1re, Tle (Jour J de Tle « Limites de suites » : doses, balle, point fixe ne sortent jamais) → formes par attendu, /contenu, PRIORITÉ. Grille de 2nde à moitié collège (87 lignes sur 179 d'attendus de 6e–3e) : à décider (garder seulement les automatismes de 2nde ?). Répétition suitelim mesurée (5,8 à 8,1 fois le même calcul sur 20) : correctif proposé `CALC_FAM` + `state.recentCalc` commun aux notions (engine.js make), planPrep qui fait tourner les niveaux avec une seule notion → /contenu ou session principale, avec test de 30 parcours. Corrigé cette nuit : P(…) sans le mot « probabilité » et variances négatives dans les QCM. Restent : « Collège · » sur 5 lignes sur 22 du point de départ de Tle (notions de collège, normal ?) ; « environ 5 min » au positionnement ; 5 « −1 × » ; e^(−x/2) en texte brut (etudelnexp-4, expderiv-4) ; 5,666667 au lieu de 17/3 (fimg-4) ; « u_n − (−7) » ; ÷ dans 55 corrigés de Tle ; « Tape le numéro » sur 91 QCM à boutons.
**Plan d'enrichissement (proposé, pas lancé)** : France d'abord, ciblé et non « partout » — (1) notions de lycée à 1–2 formes par niveau (tools/variete.py, profil FR) : 3 formes au moins, modelées sur les sujets du bac et des E3C ; (2) collège : formes des attendus de fin de cycle 4 encore absentes (contrôle par REF_FR) ; (3) en général, mêmes critères pour la Suisse, mais seulement là où les signaux élèves (votes 👎, « déjà vu », répétitions) le demandent — resserrer plutôt qu'enrichir. Une notion à la fois, par /contenu variété <classe>.
## /app 06.12 soir — stockage durable sur iPhone (branche agent/app-ios, À FUSIONNER ; rapport `archive/app_ios_06-12.md`)
- Déjà en place depuis le 26.11 : persist() après la 1re séance, carte iPhone dès la 2e séance (Plus tard = 2 semaines).
- Ajouté : une demande de plus à l'installation (appinstalled ou 1er lancement installé, une fois, sans message) ; carte
  « Cet appareil » dans Statistiques (auteur) ; cartes vides masquées sans clé. tools/stockage.md à jour ; tests/stockage.html
  (section 1 bis). Planche : `5min2maths-presentation/controle/ios_06-12/index.html`.
- Tests : stockage.html vert ; suite rapide (19 h 45, avant rebase sur 938e3cd) verte sauf **poids** : 10, 12, nouveau,
  13mp, fr11… à +1 Ko du plafond (ajout ≈ +0,5 Ko gzip dans app.js, après commentaires raccourcis). Plafonds NON relevés :
  à décider à la fusion (mesure master seul interrompue, pause tests). Rebasée sur master 938e3cd sans retester.
- Lot 8 de visualisations (agent/app-visu8) : PAS commencé (pause tests, arrêt 21 h 45) ; sonde `tests/_trous_visu.html` prête.

## Session principale 06.12 soir — publication 938e3cd + branche histoires-365 (À FUSIONNER le 07.12)
- Publié à 20 h 47 (niveau rapide, 52 pages vertes + test de chargement) : 321 histoires, 208 trésors, drapeaux, unités tapées.
- tools/test_paquets.py mis à jour (répond à Devine avant d'attendre Visualise, ordre du 04.12) : il ne tournait qu'à la publication → /entretien 07.12 le met dans la suite normale, priorité de la publication sur le verrou, petits lots.
- Branche `histoires-365` (worktree `../5min2maths-wt/h365`) : 365 histoires, 272 trésors (lots 6 à 22, clés CH/FR séparées pour « téléphone gratuit »), fusion agent/app-visu7. Balayages par tirages propres (valeur ≠ 0/1, pas de point décimal). Reste : suite complète, puis fusion et publication en petits lots.

## /entretien 06.12 soir — budget de poids par classe (branche agent/entretien, À FUSIONNER ; rapport `archive/entretien_poids_06-12.md`)
- **Fait** : plafonds de `tests/poids.html` = mesure du 06.12 soir + **MARGE_KO = 15 Ko** (toutes les classes) jusqu'au gel du
  20.12 ; règle en tête : **plus de relèvement à la fusion**, dépassement = alléger ailleurs ou décision de l'enseignant notée dans
  `tools/poids.md` § « Budget par classe » (mesures 01.12 / 02.12 / 06.12, ce qui a grossi, pistes). Le résultat affiche « reste N ».
  Commentaire de 11 Ko (≈ 60 relèvements) archivé dans le rapport.
- Mesures 06.12 soir (Ko gzip, premier chargement) : nouvel élève 722, 9e 1'118, 10e 1'333, 11e 1'445, 1re 1'549, 2e 1'620,
  3e 1'748, 4e 1'864, MP 1'481–1'990, France 1'655–2'051. Depuis le 02.12 : code commun +23 (engine.js +10,5 dont HINT_VAR 8,6),
  le reste = contenu « prêt pour le test » propre à chaque classe (1re +81, 2e +54, 3e–4e +50, France +188 en tout).
- **dist/ réparé** : un <script> par fichier source (la zone morte de `let state` faisait planter le fichier unique) ; docs/ identique.
- **Faux vert réparé** (tools/run_tests.sh) : page sans résultat écrit = ÉCHEC, sauf `<meta name="apercu">` (4 pages d'aperçu).
- Essayé, non retenu : HINT_VAR hors de l'écran d'entrée (nouvel élève −7 mais chaque classe +1 à +2 Ko).
- **À décider (enseignant)** : (1) chapitres non travaillés chargés à la demande (le vrai levier, ≈ moitié du premier chargement ;
  change le comportement, après le 20.12) ; (2) paquet « x » découpé : histoires (167 Ko gzip, ≈ 190 à 365) seulement à
  l'ouverture, trésors + présentations + EVACOM en arrière-plan comme aujourd'hui (tout « x », 292 Ko gzip, est téléchargé et
  exécuté après le premier écran à chaque ouverture) ; (3) écrans rarement ouverts hors de start.js (6,6 Ko) : demande d'abord
  une liste commune des sources pour les 67 pages de test.
- **Pour /contenu** : `HINT_VAR.vol` (riche_11c.js, lecteur ch. 3) n'est jamais posé (exécuté avant engine.js) : voir le rapport.
- **Tests** : suite rapide (55 pages, dont poids avec les nouveaux plafonds et les 4 pages d'aperçu) verte sauf explo (trésor 1850,
  déjà corrigé sur master par 886f8ed) ; dist/ démarre dans Chromium sans erreur (accueil affiché). **Suite complète NON lancée**
  (verrou laissé à la publication, demande de la session principale) : à passer avant la fusion, en surveillant la nouvelle règle
  « page sans résultat = ÉCHEC » (une page muette jusqu'ici apparaîtrait rouge : la marquer `<meta name="apercu">` si c'est voulu).

## /app 06.12 fin d'après-midi — parcours élève avant publication (branche agent/app-tests, FUSIONNABLE ce soir)
- 6 profils (CH 9e, 11e, 1re Collège ; FR 6e, 3e, Tle) × 14 écrans à 360×640 (audit automatique) + 1440×900 et mode sombre
  (captures) : accueil, séance avec erreurs (retours, pas à pas, Manipule, bilan), Jour J, mine, Mon butin, Réglages + Plus de
  défi, deux derniers récits, trésors reduflation / bus / horizon / change. Aucun NaN, TeX brut, débordement ni mélange FR/CH.
- Corrigé : icône de « Nouveaux badges » tassée quand le critère est long (flex-shrink: 0) ; trésor « pointure » (lot 2
  /contenu) : ℓ → L, revues_eleves était rouge sur master. docs/ périmé (s93.js absent) faisait échouer poids : reconstruire.
- Mesure du chargement (tools/mesure_chargement.py) : non aboutie, coupée au bout de 400 s.
- **À décider** : carrés `.pm-sq` de la carte de progression (Mon butin) à 17–18 px, sous les 44 px tactiles (design à revoir).
  Planche : `5min2maths-presentation/controle/test_app_06-12/index.html`.

## Session principale 06.12 après-midi — poids
- Fusion /contenu « rappels par technique » : premier chargement +4 à +10 Ko gzip (11e 1444, 4e 1863, Tle FR 2034) ; plafonds = mesures (signalé). **/entretien poids** : vrai budget par classe AVANT le 20.12 (RAPPEL_X pourrait passer en chargement différé à l'ouverture d'une question).
- Histoires 115, Trésors cachés 119 (session principale) ; /contenu : lot d'histoires suivant (histoire.js seul).
## /app 06.12 après-midi — collection de minéraux rares, partie 1 du plan « côté fun » (branche agent/app, VERSION 2 À VALIDER puis FUSIONNER ; PAS de publication avant le gel du 20.12 sans accord ; rapport `archive/app_mineraux_06-12.md`)
- **Version 3 (décisions de l'enseignant, 06.12)** : aucun recoupement avec les badges, durs dès le premier, et rien qui
  récompense l'erreur volontaire (« on pourrait le faire exprès ») : plus de pépites polies ni de compétences remontées ;
  rétention (notion réussie du premier coup 4 semaines après sa maîtrise : quartz 5, lapis-lazuli 20), difficulté 3 du
  premier coup dans 15 notions (topaze), 8 compétences tenues à 5 ou plus 4 semaines (tourmaline), trésors DIFFÉRENTS.
  ★ = plusieurs semaines … ★★★★★ diamant = 30 semaines à 3 jours. Table, audit et recoupements : tools/mineraux.md.
  Tests « A bis » (tous les badges faciles → aucun minéral) et « G » (élève qui rate exprès → rien de plus qu'un honnête).
- Vitrine repliée dans Mon butin : silhouettes grises avec règle et progression, phrase sobre dans le cas vide ; pierres
  trouvées en couleur avec leur date ; un seul message bref par séance. Rien ne se perd (records, listes qui ne font que
  grandir, changement de classe, sauvegarde par code : champ `mi` facultatif). Données : `state.mineraux` (facultatif).
- Code : src/mineraux.js (dessin et vitrine : paquet « x » ; règles et compteurs : commun), série de difficulté 3 et rétention
  comptées dans Engine.record. Test permanent tests/mineraux.html. Planche : `5min2maths-presentation/controle/mineraux_06-12/index.html`.
- **Poids** : premier écran +5 Ko brut, +1 à 2 Ko gzip par classe (même nombre de segments) ; paquet x +13 Ko brut / 5 Ko gzip.
  Plafonds NON relevés (à régler à la fusion).

## /app 06.12 soir — visualisations, lot 6 (branche agent/app, À FUSIONNER le 07.12 ; rapport `archive/app_visu_06-12_lot6.md`)
- Dix visualisations nouvelles, un commit chacune, après « Devine » : #v-lagrange (derivth 3e Collège), #v-pythcercle (cercle,
  cart : 2e Collège, 2nde et 1re FR), #v-champ (eqdiff : 4e Collège, Tle FR), #v-pizza (polyreg 10e), #v-deroule (airelat 10e),
  #v-kashi (triaire, sinlaw 2e Collège), #v-regleh (bijection 2e Collège), #v-compas (cercle6 6e FR), #v-hauteurs (hauteurs5
  5e FR), #v-camembert (statfreq 5e FR). Branchés après vérification des défis : compo → tuyaux, ineqgraph → signe, fracper →
  restes, varalea → equilibre ; écartés : homog, asymptotes ; espace 3e Collège reporté. Détail : tools/visualisations.md § « Lot 6 ».
  Planche : `5min2maths-presentation/controle/visu_06-12_lot6/index.html` (**à montrer à l'enseignant**).
- Tests visu.html et visu_fr.html verts (texte dans le viewBox, chevauchements, 360 px, × / · par profil). Poids : non relevé
  (plafonds réglés à la fusion).

## /app 06.12 — option « Plus de défi » (branche agent/app, À FUSIONNER avec le lot 5 ; rapport `archive/app_plusdefi_06-12.md`)
- Réglages, carte « Mes questions » : « Plus de défi » Non / Oui, Non par défaut, une phrase ; rien à l'inscription ; clé
  `state.profile.plusDefi`. Moteur : +130 sur la cible (plan du jour, difficulty()), pas sur tadj ni les garde-fous ;
  préparation du test et Jour J inchangés ; plafond 4. Sans l'option : parcours simulés identiques (même graine).
- **06.12 soir, correctif (63bec79)** : option EN PAUSE tant que l'élève est en difficulté (`Engine.struggling`, plancher compris), elle
  reprend quand ça va mieux ; tests/plusdefi.html le vérifie (même cible que sans l'option). Série adaptivite, plusdefi, progression,
  recalcul 3–4, fumée : verte.
- **Fusion avec agent/contenu : pas de conflit attendu** (la ligne MA2_ELO de difficulty() n'est pas touchée ; cumul MA2 + défi
  automatique). Test permanent tests/plusdefi.html (lié à src/engine.js dans tools/tests_rapides.txt).
- Captures 360 px CH / FR / sombre : `5min2maths-presentation/controle/plusdefi_06-12/`. **Poids SIGNALÉ** : +1 Ko gzip au-dessus du plafond pour 9, 10, 13, fr11, fr12 (en plus des 8 du lot 5) : poids.html rouge pour 13 classes, plafonds non relevés, à trancher à la fusion. --rapide : 47 pages vertes sauf poids.html.

## /app 06.12 — visualisations, lot 5 (branche agent/app, À FUSIONNER demain, PAS dans la publication du 06.12 ; rapport `archive/app_visu_06-12_lot5.md`)
- Dix visualisations nouvelles, un commit chacune, après « Devine » : #v-apotheme (airepyr 11e), #v-signe (ineq2 : 1re Collège,
  1re FR), #v-hauteur (euclide 1re Collège), #v-fantome (tauxvar : 3e Collège, 1re FR), #v-zones (sysineq 1re Collège, une
  inconnue : pas de demi-plans), #v-verticale (graphefct 1re Collège), #v-horizontale (trigeq 2e Collège, MP), #v-hyperbole
  (racinv : 1re Collège, 2nde FR), #v-reunion (probaxiomes : 3e Collège, 2nde FR), #v-diagonales (quadri : 9e CO, 5e FR).
  Détail, trous écartés : tools/visualisations.md § « Lot 5 ». Planche : `5min2maths-presentation/controle/visu_06-12_lot5/index.html`
  (**à montrer à l'enseignant avant publication**).
- Tests : visu.html et visu_fr.html verts. **Défaut des tests corrigé** : les tests du lot 4 mesuraient une boîte détachée de la
  page (dans360, chev et getBBox valaient 0) ; trois défauts du lot 4 trouvés et corrigés (#v-exactes « 1 » rogné, #v-decale
  étiquettes superposées) ; nouveau contrôle dansSvg : aucun texte hors du viewBox.
- **Poids, SIGNALÉ (plafonds non relevés)** : premier écran +1 Ko gzip pour nouveau (718 → 719), 14 (1732 → 1733), 15 (1849 → 1850),
  13mp (1471 → 1472), fr8 (1707 → 1708), fr9 (1733 → 1734) : registre des titres et tables des leçons (10 entrées). 11 (1432) et
  12 (1537) dépassaient DÉJÀ sur master (1431, 1536) : pas le lot 5. tests/poids.html rouge pour ces 8 classes : à trancher à
  la fusion. Paquet « v » (à la demande) : 391 → 440 Ko brut, 111 → 125 Ko gzip.

## DÉCIDÉ le 05.12 à 22 h 40 : 1re ET Tle FRANÇAISES MAINTENANT (enseignant : « fais 1re et terminale, go »)
- Avance la décision du 05.12 après-midi (1re et Tle APRÈS l'ouverture suisse de janvier) : on PRÉPARE la 1re puis la Tle françaises
  dès ce soir (/contenu, branche agent/contenu), au standard « prête pour le test » (même méthode que le collège et la 2nde).
- La France reste FERMÉE au public (aperçu …/#france seulement) ; rien d'autre ne change (priorité suisse jusqu'au gel du 20.12).
- Tle 2026-2027 = programme 2019 (le programme 2026 de Tle n'entre en vigueur qu'en 2027-2028) ; limites de polynôme en un point
  fini retirées en Tle. Maths complémentaires / expertes : hors périmètre.

## /contenu 06.12 soir — Trésors cachés, lot 3 (branche agent/contenu, À FUSIONNER ; rapport `archive/contenu_tresors3_06-12.md`)
- src/curieux.js seulement : 170 → 210 trésors. Arnaque +8, paradoxe +11, Estime +9, Énigme +10, Tous les jours +2 (quotidien réduit).
- Uses peu servis : thales 3, echelle 3, diagr 2, sys2 2, simil, trigo, eq1 ; sci 7, vol 5. Dès la 9e sans notion : 6 énigmes ;
  10 de plus avec une notion de 9e (prop, diagr, vol, decdiv) en cours.
- Tests : explo, hc_contenu, enonces, revues_eleves verts ; test_nom ok. Captures 360 px (10) : 5min2maths-presentation/controle/tresors_06-12_lot3/.
- Poids : curieux.js 67,3 → 83,9 Ko gzip (+16,6), paquet « x » (à la demande) : signalé.

## /contenu 06.12 soir — le contenu en parcours d'élèves (branche agent/contenu, À FUSIONNER avant la publication ; rapport `archive/contenu_parcours_06-12.md`)
- Séances simulées (Engine, 9 profils CH 9e–2e Coll. et FR 5e–1re × faible/moyen/fort, 5 jours, beaucoup d'erreurs) + À polir,
  Jour J, « À toi » des 20 dernières histoires et 40 derniers trésors : ≈ 6 000 questions contrôlées (outil tests/_parcours_contenu, non suivi).
- Corrigé : #q-eq1-1-ybf (étape « Divise » inutile quand le coefficient vaut 1) ; #q-proba6-4-lml (« on en tire une » bille,
  virgule TeX) ; Chercheurs d'or « Réponse : 78.5 » → « 78,5 » (screenHistory, histFmt).
- **À décider** : (1) unités tapées refusées partout (« 8 km » : « pas de lettre » ; histoires : « pas le calcul ») → enlever une
  unité connue en fin de réponse dans checkAnswer ? (2) À polir sur une question à parties : la jumelle change de forme
  (signature sans les parties, carnetJumelle) ; (3) milliers « 20'000 » dans une formule (mille() de variantes.js) lus comme
  un prime par MathJax → correctif global dans M() ?
- Tests : explo, hc_contenu, enonces, pas_a_pas, guides, frcollege, france, ecrans verts ; test_nom ok.
- 2e passage (17 h–18 h) : CH 3e–4e Coll., MP 2e, FR 6e, 4e, Tle sur 10 jours ; toutes les histoires (217) et tous les trésors (182) × 50 ;
  Jour J joué dans l'interface pour 56 thèmes (toutes classes) : tout se termine, bilan juste. Corrigé : #q-cur-patates (révélation « 66,666667 » → « ≈ 66,7 »).

## /contenu 06.12 soir — 34 Trésors cachés, lot 2 (branche agent/contenu ; rapport `archive/contenu_tresors2_06-12.md`)
- src/curieux.js seulement : 148 → 182 trésors. Arnaque +9 (17 → 26), paradoxe +9 (27 → 36), Estime +5, Tous les jours +7, Énigme +4.
- uses variés : pct, proba, simil, diagr, prop, disque, pyth, puiss, vitesse, trigo, sci, vol, decmul, affine, sys2, thales, eq1.
  Accessibles dès la 9e : mots, clignements, ongles, chemins, diagonales ; tous neutres (pas de sys), montants en CHF via chf().
- Tests : explo, hc_contenu, enonces ; tools/test_nom.py ok. Captures 360 px (10) : 5min2maths-presentation/controle/tresors_06-12_lot2/.
- Poids : curieux.js 54,6 → 67,3 Ko gzip (+12,6), paquet « x » (à la demande).

## /contenu 06.12 fin d'après-midi — 60 histoires nouvelles (branche agent/contenu ; rapport `archive/contenu_histoires_06-12.md`)
- src/histoire.js seulement : 115 → 175 récits (22 portraits, 17 événements, 21 anecdotes), 5 groupes sourcés (9e à 13e séries).
  Aucune personne ni aucun événement déjà racontés. 12 femmes, 14 récits hors d'Europe, 12 suisses ou en Suisse, 17 du XXIe siècle.
- Chaque récit : ids déclarés, need = notion qui ouvre le niveau (jamais vide ; 14 sans need = tous niveaux), « À toi » jamais 0 ni 1,
  figure en code. Accessibilité contrôlée sur 16 profils (CH 9e–4e, MP, FR 6e–Tle) : chaque récit visible quelque part.
- Tests : explo, hc_contenu, enonces verts (+ syntaxe, test_nom) ; contrôle de lot (tests/_hist_new.html, non suivi) : 200 tirages par récit.
- Poids : histoire.js 73,5 → 108,3 Ko gzip (+34,8), paquet « x » (chargé à la demande) ; pas de premier écran touché. À découper
  par /entretien si le paquet « x » devient gênant (p. ex. histoires en deux paquets).

## /contenu 06.12 après-midi — le rappel et l'indice parlent de la question posée (branche agent/contenu ; rapport `archive/contenu_rappels_06-12.md`)
- Inventaire notion × technique (TECH) de toutes les classes (CH 9e–4e, FR 6e–Tle) : rappel général qui couvre la technique ? indice de la forme ?
- Rappels de technique (RAPPEL_X, src/lessons2.js, lus par rappelCtx de app.js avec un 3e élément « CH » / « FR ») : 64 suisses
  (dont 12 au vocabulaire commun, aussi en France) et 43 français ; rangés par paquet (cos, 11s, 13c, frx ; suisses retirés de la France).
- Indices propres à la forme (HINT_VAR) : tabval, fctlec, affine, sci (longueurs / aires / volumes / calculs), vitesse, eq1, fracadd.
- Test permanent tests/defis9.html#section=rappel_technique (2'250 techniques ; une technique nouvelle sans rappel adapté échoue ;
  séparation France / Suisse contrôlée).
- Poids (signalé, plafonds NON relevés) : +5 à +11 Ko gzip en CH (9e +5, 11e +11, 1re +8, 2e–4e +10), +9 en FR, nouveau +2.
- Reste : indices relus à la main en 11e et 1re seulement ; vocabulaire suisse dans certains rappels généraux FR (fimg).

## /contenu 06.12 soir — MA2 se distingue toujours de MA1 (branche agent/contenu, PAS dans la publication du soir, à fusionner le 07.12 ; rapport `archive/contenu_ma1-ma2_06-12.md`)
- Avant : 1re et 2e MA2 = MA1 en tout point ; 3e–4e : différence seulement par les notions MA2 (et les obliques).
- Fait : isMA2 ; niveau tiré +65 Mathélo pour MA2 (toutes classes) ; Jour J MA2 au niveau 3 d'abord ; 9 formes MA2 (1re : 5, 2e : 4)
  sur les épreuves 1MA2 / 2MA2 (VARX f.ma2) ; MA1 et sans choix : questions identiques à avant. Test : tests/niveau34.html.
- Poids (signalé) : nouveau 718 → 719, 1re 1537 → 1539, 2e 1606 → 1608, fr8 1707 → 1708.
- MA2_ELO = 65 validé (06.12). 3e–4e (même soir) : 11 formes MA2 au niveau 3, au moins une par chapitre commun (3e : 7,
  4e : 4, dont l'intégration par parties), sur les épreuves 3MA2 / 4MA2 ; test étendu (chaque chapitre commun couvert).
- Poids (signalé) : 3e 1732 → 1736, 4e 1849 → 1852 (morceaux 14o / 15o).

## /contenu 06.12 — tests rouges de master + lecteur critique, chapitre 3 de 11e (3D) (branche agent/contenu, À FUSIONNER avant la publication du soir ; rapport `archive/contenu_lecteur-ch3_06-12.md`)
- Master 0dbfab7 fusionné (grades_annee).
- ref_co : sci niveau 3 = conv-renorm + renorm-petit (rétabli) + somme + conversions ; pythrec niveau 3 + repereRect(true) (repere-rect2) rendue vraiment plus difficile (coordonnées demi-entières ; le 05.12 elle ne changeait que le ctx).
- recalcul_frl : oracle des versements (suitesomme-3) accepte le « : » après le pourcentage (37 non reconnus + le désaccord).
- Lecteur ch. 3 : 9 remarques sur 10 corrigées (indices par forme, pièges, corrigés, niveau 3 resserré, Retiens complétés) ;
  n° 5 repere3d-3-1 : option (b) de l'enseignant FAITE l'après-midi : forme nouvelle « extremite » au niveau 3 (centre d'une face,
  puis autre extrémité Q = 2K − P, P sur une arête issue de O, trois coordonnées non nulles ; morceau 11o, 11e seule) ;
  le centre du pavé (milieu de [OF]) quitte le niveau 3 (reste au niveau 2) ; test trous.html ; plafonds 11 et 12 +1 Ko, signalé ;
  n° 9 « nombre de départ » : message vrai (7 m est une donnée), laissé.
- Poids : plafonds +1 Ko (12, 13, 13mp, fr9 : Retiens chargés dès la 1re Collège), signalé.

## /contenu 05.12 nuit — 1re et Tle françaises « prêtes pour le test » (branche agent/contenu, À FUSIONNER ; rapport `archive/contenu_lycee_fr_05-12.md`)
- **1re française « prête pour le test »** : morceau `fr11` de fr_act.js (clé FR11, 1re seule), 42 notions au standard (≥ 4 formes,
  ≥ 3 techniques par niveau), automatismes au chapitre « Automatismes », notion nouvelle `cercle`, Bernoulli n ≤ 4, Jour J par
  thème (59 capacités sur 60), 9 notions retirées (FR_HIDE[11]). Poids : 1re FR 2006 → 2026 Ko (plafond fr11 = 2028, nouveau) ;
  autres classes inchangées.
- **Tle française « prête pour le test »** (après « ok aux 6, fais la terminale ») : référentiel sur le programme 2019 (en
  vigueur en 2026-2027 ; avant : 2026 par erreur), morceau `fr12` (clé FR12, Tle seule), 34 notions au standard, binom fusionnée
  dans binomiale (FR_HIDE[12]), limites de polynôme / quotient défini en un point fini retirées en Tle (HORS_FR à 3e borne,
  engine.js), formes nouvelles de limites de référence, Jour J par capacité (48 sur 52). Poids : Tle FR 2006 → 2018 Ko
  (plafond fr12 = 2020 ; fr8 1704 → 1705, code commun, +1). 5 décisions de Tle VALIDÉES (06.12) ; n° 4 remplacée le 06.12 :
  plus d'emprunt à un niveau voisin (83 retirés), formes propres écrites là où un niveau en avait moins de 3 (limitinf@3
  comparaison-cos, asymptotes@3 parametres-asymptotes, etudefct@3 cout-moyen ; limites@1 reference-inf / -somme du 05.12).
- **VALIDÉ par l'enseignant (05.12 nuit : « ok aux 6, fais la terminale »)** : FR_HIDE[11], chapitre « Automatismes », m × m′ = −1
  exclu, Bernoulli par les chemins, « coefficient directeur », Tle sur le programme 2019.
- france.html « profil CH modifié : modaff-2-4 » : corrigé sur master (f59c694), sans lien avec ce travail.

## DÉCIDÉ le 05.12 au soir : /entretien POIDS — vrai budget par classe (enseignant : « oui, mets-le au programme ») — FAIT le 06.12 soir (budget = mesure + 15 Ko, voir plus haut)
- Constat : depuis le 30.11, chaque fusion relève les plafonds de tests/poids.html à « mesure + 2 » (≈ 30 fois) : le garde-fou suit
  le poids au lieu de le limiter. Premier chargement gzip : nouvel élève ≈ 0,7 Mo, 9e ≈ 1,1, 11e ≈ 1,4, 4e Collège ≈ 1,8, France lycée ≈ 2 Mo.
- Dans la semaine (avant le gel du 20.12) : (1) budget FIXE par classe (ordre d'idée : 11e ≤ 1,2 Mo), décidé à partir des mesures ;
  (2) sortir du premier chargement ce qui n'y sert pas : HINT_VAR / guideRedit (+8–10 Ko partout), puis le contenu des chapitres
  non travaillés en ce moment, chargé à la demande (comme le paquet « v ») ; (3) ensuite PLUS de « mesure + 2 » : un dépassement
  oblige à alléger ailleurs (règle à écrire en tête de tests/poids.html).
- En attendant : publication du 06.12 avec plafonds +1 Ko pour 13, fr8, fr9, fr12 (registre des visualisations du 05.12 soir).

## FAIT le 06.12 soir (/entretien) : dist/ (fichier unique) plantait au démarrage ; faux vert de run_tests.sh réparé
- « Uncaught ReferenceError: Cannot access 'state' before initialization » : dans un seul <script>, `typeof state !== "undefined"`
  lit `state` (let d'app.js) dans sa zone morte (ex. prof12 de riche_1c.js, lu par un getter de TECH au chargement). docs/ (segments,
  un <script> par segment) n'est PAS touché. Piste : dist/ en un <script> par fichier source, comme docs/, ou garde try/catch.
- Vidéo de présentation : tournée sur une copie de docs/ servie en local (~/Projets/5min2maths-presentation/video/), pas sur dist/.
- run_tests.sh donne un FAUX VERT : une page dont le script a une erreur de syntaxe n'écrit aucun résultat et est comptée « ok (page
  d'aperçu, sans résultat écrit) » (vu 2 fois le 05.12 soir par /app, const déclaré deux fois dans visu.html) → compter en échec
  toute page de test qui n'écrit pas de résultat.

## DÉCIDÉ le 05.12 au soir (enseignant) : FRANCE VISIBLE + 1re et Tle lancées
- « Dans l'app on doit voir les deux profils, Suisse et France » : France dans le choix de l'école (commit sur master), classes prêtes
  seulement (6e–3e, 2nde) ; 1re et Tle par l'aperçu …/#france tant qu'elles ne sont pas prêtes (agent /contenu lancé le 05.12 à 22 h 40).
- tests/france.html « profil CH modifié : modaff-2-4 » : CORRIGÉ le 05.12 soir (le test ignorait que finalize retire, pour tous les
  profils, une étape unique qui redemande la réponse — guideRedit, robustesse 2 ; seul écart désormais permis). Vert.

## DÉCIDÉ le 05.12 : PRIORITÉ SUISSE jusqu'au gel du 20.12 (enseignant)
- ≈ 80 % Suisse : relecture de l'enseignant (fiche), lecteur critique quotidien, corrections, contrôle permanent `retours` étendu
  à 9e, 10e, Collège. ≈ 20 % France en ENTRETIEN : les 3 À FAIRE du collège (Jour J 6e intitulés courts, aire du disque à vérifier,
  défis fonctions de 3e) + mêmes contrôles automatiques (lecteur critique France ≈ 1×/semaine, sans relecture de l'enseignant) ;
  RIEN ouvert au public. 1re et Tle françaises, puis ouverture de la 6e : APRÈS l'ouverture suisse de janvier.
- Raison : moteur, écrans, outils de contrôle et une partie des générateurs sont communs (le travail suisse profite à la France,
  l'inverse rarement) ; le temps de relecture de l'enseignant est la ressource rare (classe pilote suisse, pas de pratique des programmes français).

## DÉCIDÉ le 05.12 : FRANCE, collège et 2nde (enseignant, « tout ok » sur les 20 recommandations)
- 6e : « simplifiée au maximum » (oui) ; division par un décimal retirée (oui) ; Jour J : **intitulé COURT** + intitulé officiel au toucher
  (FAIT 06.12 : REF_FR_COURT dans fr_college.js, 6e seule, 76 intitulés ≤ 48 signes ; officiel replié sous « ⓘ », jjLabel de qcm.js ;
  test ref_fr) ; aire du disque retirée : **VÉRIFIÉ 06.12** sur le cycle 3 2025 (BO 16) : en 6e, périmètre du disque seulement, aires
  du carré et du rectangle seulement (« Les formules du périmètre … d'un disque et celles de l'aire d'un carré ou d'un rectangle »).
- 5e : niveau 1 = niveau 2 de 6e pour les reprises ; « simplifiée au maximum » ; parenthèses = sommes de relatifs ; vitesse sans m/s ↔ km/h (oui).
- 4e : cercthales, milieux hors 4e (ratio remis en 4e : fait) ; Pythagore arrondi ; « graphique » au lieu de fonction ; hausse/baisse en %
  sans prix de départ (oui).
- 3e : cercthales, milieux, ineq1, vecgeo hors 3e ; ratio en 3e et 4e ; rotations/homothéties sans coordonnées, aire de la sphère retirée (oui) ;
  **défis fimg et lectgraph de 3e** : DÉJÀ ÉCRITS le 04.12 après-midi (fr_act.js, 3 fimg + 2 lectgraph, type brevet ; « À ÉCRIRE » périmé) ;
  test permanent ajouté le 06.12 (france.html, section 12 : servis en 3e seulement, justes, sans hors-programme).
- 2nde : 43 notions ; probabilités totales écartées ; milieu par le calcul retiré des défis du collège ; notions sans défi = niveau 3 pour
  l'instant (défis plus tard).
- Suite France (prochaine mission /contenu) : les 3 À FAIRE ci-dessus, audit robustesse France, puis 1re et Tle (Tle = programme 2019,
  limites de polynôme retirées).

## DÉCIDÉ le 05.12 (enseignant), FAIT par /app le 05.12 (branche agent/app)
- « Grande difficulté » : proposition B adoptée : une réussite après le 1er essai compte 0,5 dans le calcul de `struggling` (`state.last2`, `Engine.last2`) ; la difficulté (tadj, recentRate, underFloor) reste sur la réussite du 1er coup. Simulation (mêmes graines) : moyen 81 % → 17 % signalés en 30 réponses, élève à 70 % : 27 % → 2 %, fort ~1 % → 0 %, faibles toujours repérés (99–100 %).
- Pommier → prison SEULEMENT en 11e : Visualise de racprop (et de rac servie en 11e) = Pommier puis Prison ; après la cueillette « 🔒 Les pommes entrent en prison » (√360 = 6√10). 9e (premiers), 10e (rac, arith), lien #v-pommier : pas de bouton.

## DÉCIDÉ le 04.12 soir (enseignant), à faire APRÈS l'ouverture de janvier
- « Pas encore vu en classe » : version par NOTION (proposition /app, tools/archive/app_relecture_04-12.md § 4) : lien discret sous la question avant la 1re réponse (notions de l'année, jamais réussies), mise à l'écart 21 jours, setNow ne rouvre pas (grisée, toucher = rouvrir), retrait de state.prep avec « Annuler » et « non préparée : … » au Jour J ; mises à l'écart comptées (parents, stats auteur). Pas la variante par forme.
- Remédiation après une erreur : MÊME FORME avec des nombres plus simples (480/520 formes de niveaux 2–3 sans jumelle au niveau inférieur, audit /contenu 04.12) — pas le pas à pas d'abord.
- LECTEURS CRITIQUES (décidé 04.12 soir, à mettre en place le 05.12 au matin) : la routine quotidienne des élèves Claude (cron 6 h 40) devient « lecteurs critiques » : grille fermée tirée des commentaires de l'enseignant (piège qui donne la réponse, indice hors sujet, étape qui répète la question, rappel pas clair, Manipule déconnectée, figure qui donne la propriété, formulation ambiguë, promesse non tenue, sous le niveau), captures 360 px, parcours avec beaucoup d'erreurs, deux regards (enseignant exigeant, élève perdu) ; ≤ 10 remarques/jour classées, avec codes, vérifiées par la session principale, le sûr corrigé par /contenu. Calibrage d'abord sur le chapitre 1 de 11e (retrouver les commentaires de l'enseignant). Un chapitre 1–2 jours AVANT la fiche de relecture de l'enseignant (suivi/relecture/11e.html).

## PUBLICATION du 04.12 ANNULÉE (22 h 30) : poids, plafonds dépassés de 1–3 Ko (9e–1re) après la robustesse ; plafonds relevés, suite sinon verte (117 pages). Publier le 05.12 au soir (si elle rate encore : retenter le même jour, règle des 2 jours).
- À faire après la publication : régénérer la fiche de relecture 11e (tools/fiche_relecture.py, sonde sur la version publiée).

## /app 06.12 — visualisations lot 4 + France (branche agent/app, À FUSIONNER ; rapport `archive/app_visu_06-12_lot4.md`)
- **Branchements France d'abord (1 commit)** : morceau `// @paquet frx` de visu.js (accesseurs par profil, valeur suisse
  inchangée) : thales, simil, agrand, rotation, pctvar, tabval, sci, volcone, diagr, vol, eq1, eqverif, proba, prop, proptab,
  aire1, disque, echelle6 (selon la classe : pas d'aire du disque en 6e, pas de boule avant la 3e, arbre en 3e). aire2 → #v-decoupe
  (9e CO, 5e FR). Écartés : factor, affine 3e (leçon écrite), probarbre, aireint, proba6, symax, tabform5. #v-carte : « 1/50 000 » en
  France. Nouvelle page **tests/visu_fr.html** (toutes les sources dans l'ordre de build.py, fr_*.js compris).
- **Huit nouvelles, un commit chacune** : **#v-produit** (eq2, eq2fact : rectangle qui s'aplatit), **#v-equerre** (cercthales :
  l'équerre qui glisse, point libre obtus / droit / aigu), **#v-charniere** (pythrec : a² + b² contre c²), **#v-tenues** (denombr :
  tableau des tenues), **#v-miroir** (ineq : × négatif = demi-tour), **#v-decale** (transf : f(x − a) + b), **#v-exactes**
  (trigexact : demi-carré, demi-équilatéral), **#v-gravite** (droitesrem : médianes aux deux tiers). En France aussi : produit (3e),
  équerre et charnière (4e), tenues (Tle), miroir (2nde). Trous écartés et idées pour plus tard : tools/visualisations.md § Lot 4.
- **Pommier → prison** : déjà fait le 05.12 (11e, bouton après la cueillette, test vert) ; mention « reste à faire » corrigée.
- Poids : premier écran +1 Ko gzip pour 13, fr8, fr9, fr12 seulement ; plafonds DÉJÀ dépassés sur la base (+1 Ko, 13 classes,
  hérité des lots 2–3) : NON relevés, à trancher à la fusion. Paquet « v » 99 → 111 Ko gzip (348 → 391 Ko brut).
- Tests : visu, visu_fr, test_paquets verts ; suite rapide (38 pages) verte sauf poids (plafonds déjà dépassés sur la base, +1 Ko pour 13, fr8, fr9, fr12, non relevés), recalcul_frl et ref_co (déjà en échec la nuit dernière, contenu, sans lien avec visu.js).
- Captures (33, dont 9 en profil français) : planche `5min2maths-presentation/controle/visu_06-12_lot4/index.html`. **À montrer avant publication.**

## /app 05.12 soir — visualisations validées (branche agent/app, À FUSIONNER ; rapport `archive/app_visu_05-12_soir.md`)
- **Huit faites, un commit chacune** (l'élève manipule, pas de ▶ ; paquet « v », aucune règle CSS) : **#v-paralleles** (n° 12, angles :
  sécante à tourner, jumeaux alternes-internes / correspondants, « Pencher d₂ ») ; **#v-film** (n° 17, rel après la corde : marcheur → / ←,
  film à l'endroit / à l'envers, tableau des signes) ; **#v-rubans** (n° 20, fracmul : couper des morceaux, 2 ÷ 1/4 = 8, 2 ÷ 3/4 = 8/3) ;
  **#v-roue** (n° 11, disque : roue peinte, un tour = π diamètres ; puis « Aire (parts) ») ; **#v-calque** (n° 14, rotation : décalquer,
  punaise, tourner ; isom n'a pas de leçon active) ; **#v-taxi** (n° 15, affine : prise en charge = ordonnée à l'origine, prix au km = pente ;
  puis « Escalier ») ; **#v-pctsucc** (n° 18, pctvar : 150 → 180 → 144) ; **#v-equilibre** (n° 19 : une notion de statistiques EXISTE au CO,
  diagr « Diagrammes et moyennes » 9e–10e ; aussi stats MP et statdesc 4e Collège ; médiane non faite).
- **Vérifiées** : n° 8 #v-agrand et n° 10 #v-disque couvrent l'idée ; n° 9 : ⅓ couvert par #v-pyrcube (cube) + #v-archimede (versement) ;
  n° 16 #v-pente : escalier oui, curseurs m et p non — portés par #v-taxi, proposé avant l'escalier (ajustement jugé inutile, à trancher).
- **Bug corrigé (à publier avec, sinon visible ce soir)** : la typographie « : ; ! ? » (nobrPunct, commits du 05.12) mettait des
  `<span>` HTML dans les `<text>` des SVG → texte INVISIBLE après la mise en forme (« arbre : ? m » de #v-ombre, et toute étiquette de
  figure de leçon ou de question avec « : » ou « ; », ex. « f ∘ g : g d'abord » en 2e Collège, « → en haut à droite : … » en 3e–4e). Corrigé dans app.js (jamais dans un svg), test dans visu.html.
- **Pour /entretien** : une page de test dont le script lève une erreur de syntaxe (ex. `const` déclaré deux fois dans visu.html) est
  comptée « ok (page d'aperçu, sans résultat écrit) » par run_tests.sh → faux vert silencieux (vu deux fois ce soir).
- Tests : visu, actives, seance verts ; suite rapide (34 pages) verte SAUF **tests/poids.html : +1 Ko au-dessus du plafond pour 13, fr8, fr9, fr12** (1604 > 1603, 1705 > 1704, 1731 > 1730, 2007 > 2006 ; ces classes étaient pile au plafond, le registre des 8 titres et leçons ajoute < 1 Ko, déjà compacté) : plafonds NON relevés, à trancher à la fusion (/entretien ou session principale). test_nom ok.
- Poids : premier écran +0 à +1 Ko gzip (11e 1429 Ko inchangé) ; paquet « v » (à la demande) 232 → 278 Ko brut, 67,7 → 80,5 Ko gzip.
- Captures 360 px (25, planche `5min2maths-presentation/controle/visu_05-12_soir/index.html`). **À montrer à l'enseignant avant publication.**
- **Partie 2 (même soir, après 21 h autorisé) : CO 9e–10e (★★), dix de plus, un commit chacune (coins + découpe ensemble)** :
  **#v-coins** (n° 26, angtri) ; **#v-decoupe** (n° 25, aire1) ; **#v-parts** (n° 22, fracadd, fracsimp) ; **#v-propor** (n° 28, prop,
  proptab) ; **#v-cent** (n° 29, pct : 100 carrés puis hausse et baisse) ; **#v-graduee** (n° 23, deccomp, decarr : droite qui zoome) ;
  **#v-pliage** (n° 27, symetries : Oy, Ox, centre O) ; **#v-euclide** (n° 31, arith : 3e choix, carrés d'Euclide) ; **#v-echiquier**
  (n° 32, puiss) ; **#v-tranches** (n° 30, vol : tranches puis Archimède). **n° 33 non faite** : couverte par le Manipule de rac
  (carré d'aire 49 / 81, √50 entre 7 et 8), et elle donnerait la réponse du Devine de racenc. n° 24 : couvert par #v-corde.
  Paquet « v » 278 → 322 Ko brut, 80,5 → 92,5 Ko gzip ; premier écran +0 à +1 Ko ; suite rapide verte sauf poids.html : +1 Ko sur 9, 12, 13, 13mp, fr8, fr9, fr12
  (plafonds non relevés, à trancher). test_nom ok. Captures (26) : planche `5min2maths-presentation/controle/visu_06-12/index.html`. **À montrer avant publication.**
- **Partie 3 (lot 3 validé le 05.12 au soir, n° 34–43 de tools/visualisations.md ; un commit chacune)** : **#v-enclos** (perim ; aire1 2e
  choix), **#v-batons** (angtri 2e choix : pas de leçon de construction de triangles), **#v-patron** (solides, volpave), **#v-carte**
  (echelle), **#v-mediane** (stats 2e choix, quartiles : aucune notion CO ne porte la médiane), **#v-trains** (sysprob 1er, sys2 2e),
  **#v-loupe** (nbderive 2e, distincte de #v-deriv), **#v-convexe** (derivseconde), **#v-toile** (suitegeom 2e ; pas de leçon active de
  suites récurrentes FR). **n° 43 non refaite** : #v-galton (binomiale, aussi Tle FR). Base : e054341 (session principale) conservé.
  Paquet « v » 322 → 357 Ko brut, 92,5 → 102 Ko gzip ; premier écran : +1 Ko de plus (10 : 1326, fr6 1641, fr7 1675, fr10 2037 passent
  aussi au-dessus de leurs plafonds ; non relevés). Planche `5min2maths-presentation/controle/visu_06-12_lot3/index.html` (26 captures).

## /contenu 05.12 après-midi — lecteur critique, chapitre 2 de 11e (Pythagore ; branche agent/contenu, À FUSIONNER avant la publication du soir ; rapport `archive/contenu_lecteur-ch2_05-12.md`)
- **9 remarques fondées, corrigées ; 1 FAUX SIGNAL (n° 10)** : le « : » de « (24 − 8) : 2 = 8 » est DANS une formule M() : colonBreak ne touche
  qu'au texte hors formule, rien n'est coupé (le dossier montre la source TeX). Rien changé.
- **n° 1 (grave)** : repère « rectangle ? en quel sommet ? » : un message par erreur, sans sommet ni carré (`rectOpts`, riche_11c.js) ;
  pas à pas + « somme des deux plus petits carrés ». pyth « 89 → C'est DE² » et pythfig « 74 → C'est d² » laissés (nomment l'erreur).
- **n° 3 (moteur, ciblé)** : `diagnose` (expr.js) et `diagPlus` (app.js) : si `q.choix` ou `q.compte`, seuls les pièges écrits pour la
  question (plus de « pas le signe » ni « nombre de départ » sur un numéro de choix ou un comptage). `q.compte` posé sur le seul
  « Combien de ces triangles sont rectangles ? » ; à poser sur d'autres comptages si le lecteur en trouve.
- **n° 8** : pythrec-3 « cadre » = vraie réciproque (d'équerre / trop longue / trop courte, toutes classes, sans figure) ; niveaux 3 de
  11e : pythrec « rac-sommet » (côtés a√b, en quel sommet ?) au lieu du repère du niveau 2 ; pyth « repere-inv » (AB donnée, trouver x).
- n° 7 indices par forme (repère, cadre, nouvelles formes) ; n° 9 pavé avec A, G et [AG] (`FIG.box(…, { A, G })`), étape « AG² = 10 + 2² ».
- Leçons : n° 4 Devine 48 = produit expliqué (pyth, pythfig) ; n° 5 pyth en 11e CO (variante P11e) : question « plus » repère + Retiens ;
  n° 6 pythfig : isocèle (soustraction) et pavé gardés, Retiens « h² = côté² − (demi-base)² » ; n° 2 pythrec : questions « plus »
  10-11-15 (rectangle ? 221 ≠ 225) et 5-5-√50 (rectangle en B), Retiens « angle droit en face du plus grand côté ».
- Tests verts : questions (+ section pyth11), actives, actives_11, act_retiens, pas_a_pas, guides, trouve_erreur, corrige_valeur, revues_eleves, seance, poids (11e 1428 Ko, plafond relevé à 1430) ; test_nom ok.

## /contenu 05.12 — lecteur critique, chapitre 1 de 11e (branche agent/contenu, À FUSIONNER avant la publication du soir ; rapport `archive/contenu_lecteur_ch1_05-12.md`)
- **Calibrage du 03.12 (10 remarques) : les 10 étaient encore là sur master ; 10 corrigées** (n° 10 : les 4 niveaux 3 recopiés ont une forme plus riche ; prio-1-1 et rel-1-1 restent des automatismes de niveau 1, à trancher).
- **« : » qui veut dire « divisé par »** dans une formule en texte (colonBreak le coupait) : ÷ partout (19 formules, 7 fichiers : « Durée = distance ÷ vitesse », « Pente = vertical ÷ horizontal », « Moyenne = somme ÷ effectif »…). rel-1-1 : « 63 : 7 = 9, donc 63 : (−7) = −9 ».
- **Pour /app : `diagPlus` (src/app.js, seule fonction touchée)** compare à des nombres ENTIERS de l'énoncé (décimaux et milliers TeX recollés, exposants / fractions / racines ôtés, citation « … » lue jusqu'au 1er « = », signe unaire gardé) : plus de « 7 est un des nombres de départ » pour le 7 de 2,7 ou de 10⁻⁷.
- Pièges justes (rel-3-2 tiré de l'énoncé, fracmul-2-1, réservoir, prio-1-2 gomme à un autre prix, scicalc-2-1, fracadd sans la réponse), pas à pas complets (racprop-3-1, fracconv-3-2, rel-3-1), sci-4-1 b) « à la centaine de milliers ».
- Leçons : fracconv (périodiques), rel ((−2)³, produit de 4 facteurs), sci (conversions) : questions « plus » + Retiens ; Retiens puiss (aⁿ · bⁿ = (ab)ⁿ) et scicalc (quotient).
- Niveaux 3 nouveaux : réservoir à l'envers (fracops), 4ⁿ · 25ⁿ / 10ᵐ (puiss), « que soustraire de a/b pour obtenir −c/e » (fracadd), conversion d'aire/volume + renormalisation (sci).
- **`tests/_lecture.html` charge maintenant TOUS les scripts de build.py** : avant, 40 manquaient (defis.js, act_manip2.js, perco.js…) ; le dossier montrait d'autres défis, une autre leçon rel, et 10 notions au lieu de 12 (numer, ensco). Le lecteur critique de demain lira l'app réelle.
- repere3d : 3 défauts de figure sur 1200 → 0 (fuyante choisie pour ne pas confondre deux sommets, points = obstacles, place plus loin avant repli ; `src/trx.js` solid, option `k`). repere3d-3-jj : déjà sans défaut.
- Tests : corrige_valeur (co, rouge n=4), questions, trouve_erreur, guides, revues_eleves, actives_11, act_retiens, pas_a_pas verts ; test_nom ok ; **poids : master était déjà en ÉCHEC** (+8 à +10 Ko partout, nouvel élève compris, depuis la robustesse 2 : 76b2652, engine.js HINT_VAR / guideRedit dans le premier chargement ; mesuré c34239f → 76b2652 : nouveau 706 → 715) ; lecteur ch. 1 : +1 à +3 Ko ; **plafonds relevés = mesure + 2** (tests/poids.html, vert) ; À FAIRE /entretien : sortir HINT_VAR du premier chargement. poids.py ordre : 39 contrôles ok, 0 échec
## /app 05.12 après-midi — six manipulations de 11e (branche agent/app, À FUSIONNER ; rapport `archive/app_visu11e_05-12.md`)
- L'élève MANIPULE (pas de ▶) : **#v-balance** refaite (3x + 2 = x + 8, − 1 / − x / ÷ 2 sous chaque plateau, un seul côté → penche + consigne, x = 3) ;
  **#v-rectangle4** (poignées a, b, c, d, 4 morceaux touchés, somme, piège ac + bd ; « Avec x » (2x + 1)(x + 3)) ; **#v-identites** (= #v-idrem :
  b grandit, bandes rognées / coin rendu, coin retiré puis bande repliée) ; **#v-tuyaux** (2(3x + 1) = 6x + 2 pour tous les x essayés ;
  (x + 3)² ≠ x² + 9, égales en 0 seulement) ; **#v-unites** (découper 1 m², 1 m³ éclaté : × 100, × 1'000) ; **#v-restes** (roue des restes 1/7, 1/3,
  7/8 ; retour 0,3̄ = 1/3, 0,1̄ = 1/9). Leçons : eq1, eqverif ; distrib (11e+, 3e FR ; pas en 10e) ; idrem ; valnum, reduire, progcalc (FR) ;
  uaire, uvol, sci (choix « Unités ») ; fracconv. balance et idrem existaient en animation à curseur : refaites en manipulation, mêmes liens
  (ancien code : `git show c70c16f:src/visu.js`). app.js : lien #v- avec chiffres. Captures : `5min2maths-presentation/controle/visu_11e_05-12/`.
  **À montrer à l'enseignant avant publication.**
- tools/visualisations.md : n° 36–41 + « Validées le 05.12 (à faire) » n° 7–22 ; 8, 9, 10, 16 déjà faites (à vérifier) ; 13 trigo hors 11e CO ;
  21 #v-venn et 22 #v-corde : session principale. **Faites aussi : n° 7 #v-ombre** (Thalès = ombre au soleil, leçon thales en 11e) **et n° 13 #v-echelle**
  (trigo = échelle contre le mur, leçon trigo, Collège 1re et MP). Restent : 11, 12, 14, 15, 17, 18, 19, 20.
- Tests : visu, actives, actives_11, seance, interface verts ; poids.py ordre 25 ok ; test_nom ok. **tests/poids.html ÉCHOUE déjà sur la base c70c16f** (9e 1106 > 1097, 10e 1321 > 1313, 11e 1422 > 1412, 1re 1530 > 1521…) : dépassement venu de la fusion /contenu robustesse 2, PAS des visualisations (mesure avant/après : +0 à +1 Ko, code dans le paquet « v ») ; plafonds à relever par la session principale avant publication.

## /app 05.12 — pommier, racine-prison, revue du 05.12, prio en 11e, cercletan, installation Android (branche agent/app, À FUSIONNER ; rapport `archive/app_visu_05-12.md`)
- **#v-pommier** (arith, premiers ; `decomp` = fonctions) : ÷ 2/3/5/7, pommes rouges, cueillette 360 = 2³ · 3² · 5, « Recommencer autrement » → mêmes pommes (unicité). **#v-prison** (rac, racprop) : deux prisonniers identiques → l'un sort, l'autre se sacrifie, √72 = 6√2 ; ∛ : trois (∛54 = 3∛2) ; en leçon 72 → 48 (défi de racprop). Paquet « v », aucun CSS ajouté. Captures : `5min2maths-presentation/controle/visu_pommier_prison/`. Pommier → prison en 11e : fait (DÉCIDÉ le 05.12).
- Revue 05.12 : n° 3 Problème de la semaine pris dans l'année (notion de l'année « vu » au positionnement = travaillée) ; n° 5 J−3 : test complet limité à 5 questions comme tâche du jour (entier depuis Jour J) ; n° 7 colonBreak : après un simple terme, « : » gardé en fin de ligne puis retour (587 corrigés). **n° 4 : proposition B ADOPTÉE et faite le 05.12 (voir DÉCIDÉ le 05.12)** : (réussite au 2e essai = 0,5 dans `last1`) : élève moyen signalé « grande difficulté » 17 % au lieu de 81 % en 30 réponses, faibles toujours repérés (tableau dans le rapport) ; moteur non changé.
- prio en 11e+ : 3 questions ajoutées (−3², (−3)², 10 − 2 · 3²) et Retiens avec puissances ; 9e–10e inchangé. cercletan (2 👎) : figure agrandie, étiquettes T et cotes séparées. Android hors Chrome (Opera, Firefox…) : conseil « ouvre dans Chrome » + sauvegarde dans la carte d'installation.

## Agents (structure du 28.11)

Trois commandes seulement, chacune avec son worktree permanent `../5min2maths-wt/<rôle>` (branche `agent/<rôle>`) :
**/contenu** (modes : niveau <classe>, figures, vraisemblance / variété, faibles), **/app** (écrans, univers Pépite²,
présentations / PDF, commentaires d'interface), **/entretien** (tests, ménage, poids / chargement, routines).
2 agents au plus en même temps. Routines cron : robot 3 h 30, tests de nuit 5 h, miroir Dropbox 6 h 10, revue élèves
Claude 6 h 40, gardien Chromium toutes les 5 min (tableau dans la commande /entretien).

## Publication
- **Publié le 30.11 à 20 h 15 (c38b8ee)** : suite complète verte (110 pages). Chapitres 7–12 de 11e, décisions de l'enseignant, logo R6, Jour J par grand thème sans durée, pépites, premier jour normal, libellé du clavier. NON publié : pilote des visualisations (branche agent/app, validé par l'enseignant, à fusionner).

**Règle générale (enseignant, 28.11) : une seule publication par jour**, en fin de journée, avec tout ce qui est
fusionné et validé ; dans la journée on fusionne et on teste sans pousser. Exception : bug bloquant, avec son accord.

## Publié le 29.11 (commit 81e772a)

Prise en main en 3 cartes (avant le positionnement, « tape seulement 11 ») ; « Ma récolte du jour » ; maîtrise exigeante
avec étapes ●●○ dans Mon trésor ; pas de questions jumelles dans une séance ; factorisation 11e (techniques mélangées) et
Jour J (sous-groupes, grille en rotation, test complet) ; écran d'ouverture zoomé ; poids nouvel élève 673 Ko ; icône ronde.
Détail des lots du jour : `archive/etat_29-11_detail.md` et rapports `archive/*_29-11.md`.

## Fusionné dans master, à publier le 30.11 au soir (après les captures de l'enseignant)

- Écran de départ sans fond quadrillé ; carte d'installation de retour après désinstallation (4e89043).
- **Équations 1 et 2 de 11e « prêt pour le test »** (lots A et B) + correcteur « plus grand facteur commun »
  (2(10x + 4) → « juste, mais pas au maximum »). Captures : planche `5min2maths-presentation/controle/equations_11e/index.html` (validées le 30.11).
- Touche ∛ quand la réponse est une racine cubique ; « carré agrandi » retiré en 11e ; viete (somme / produit) écartée en 11e.
- Libellé « Équations du 2e degré (formule de Viète) » en 11e ET en 1re Collège (b11f43c) ; niveau 3 de 1re « … somme des solutions ».
- Slogan unique partout « Deviens (carrément) une pépite en maths ! » (5d26b5b).
- **Figures** (1ea2c5e) : solides en schéma (proportions bornées, étiquettes sur leur segment), angles dégagés, cercle
  trigo axes par-dessus, silo trémie en dessous ; audit `tests/figcheck.js` (1'924 figures, 197 → 42 suspects),
  planche `python3 tools/galerie.py --suspects`.
- Tests rapides sur master : 25 pages, aucun échec ; chargement par classe ok.

## Aussi fusionné le 29.11 au soir (à publier le 30.11)

- **Cône redessiné** (056f800, 2e commentaire sur volcone-2-lx6) : h/r ≥ 1, arc arrière pointillé, flancs aux tangentes,
  étiquettes jamais sur les pointillés.
- **Figures, lot 2** (`agent/contenu`, rapport `archive/contenu_figures2_29-11.md`, planche
  `~/Projets/5min2maths-presentation/controle/figures2/index.html`) : 42 suspects → 0 (graine 20261129), graine 20261130
  6 → 0 ; faux positif du détecteur corrigé. Restent 2 cas rares (graines 20261201–02) : « O » du pavé très haut
  (repere3d-2), « A » du cercle de diamètre [AB] (cercletan-1) → prochain lot figures.

- **Aussi le 29.11 au soir** (4fcf391, 157bf62, 6e03ec8, 056f800) : rectangle découpé (perim 3) ; page parents, étape 1
  propre au problème ; bouton « Changer » du format qui tournait en rond le jour du positionnement ; **Trésors cachés et
  Chercheurs d'or : un nouveau par jour (+1 si récolte faite)**, écran « demain », reprise, collection ; thème clair /
  sombre dans Réglages ; « Une erreur corrigée : une pépite polie ! ». Stock à ce rythme : histoires ≈ 1,5 mois, trésors
  ≈ 2–3 mois → en écrire d'autres avant mars 2027 (ou faire revenir les anciens).

## /app 04.12 — relecture : Visualise après Devine, commentaires de l'enseignant, parcours avec erreurs (branche agent/app, À FUSIONNER ; rapport `archive/app_relecture_04-12.md`)

- **« 👁 Visualise » APRÈS « Devine »** (décision du 04.12) dans toutes les leçons actives : cachée et non montée avant la
  prédiction, puis Devine → Visualise → Manipule / défis → Retiens ; en séance (short) Devine → Visualise → Retiens ; idem en
  relecture. Test visu (54 leçons, ordre et visibilité, short et review).
- **Bonus du bilan** : « 🔍 Bonus : un trésor caché » seulement s'il en reste un aujourd'hui ; sinon une histoire des
  Chercheurs d'or s'il en reste une ; sinon rien (commentaire 08:38).
- **ensco** : ℕ et ℤ n'étaient pas séparés dans « À retenir » de la leçon (« 0, 1, 2, 3… ℤ : ») ; une puce par ensemble (08:24).
- **À polir** (revue n° 3) : la reprise, la question rejouée et une erreur de la même séance ne polissent plus la pépite.
- **En-tête** (revue n° 6) : la notion de la leçon garde « Nouvelle notion » toute la séance (plus de « Révision · 2 sur 4 ·
  nouvelles valeurs » pour la même question).
- **À DÉCIDER : « Pas encore vu en classe »** (commentaire 08:19) : le bouton existe dans « ⋯ » (notion, 21 jours) mais pas
  en révision d'évaluation, et le choix d'un chapitre rouvre la notion ; proposition (bouton visible, retrait du programme
  d'évaluation avec Annuler, variante par forme, garde-fous contre l'évitement) dans le rapport § 4.
- Tests : visu, seance, interface, ergo, actives, actives_11, act_*, manip, perco verts ; revues_eleves : 2 échecs
  **déjà présents sur master** avant ces changements (decisions26 et p5_26_11 : libellé « Médiane » en 4e FR, quartiles en
  2nde FR — travail /contenu France), à reprendre par /contenu. test_nom ok.
## /contenu 05.12 — robustesse 2 (branche agent/contenu, À FUSIONNER ; rapport `archive/contenu_robustesse2_05-12.md`)
- **Indices par variante** (`HINT_VAR`, src/engine.js) : 22 notions, ≈ 170 phrases (rel, proba, divcrit pour 9e, 10e, 11e et France —
  revue n° 6 — puis racprop, carres, angles, volcone, puiss, pctvar, simil, polyreg, droitesrem, cart, lectgraph…).
- **Pas à pas d'une étape qui redit la question** (« Numéro de la bonne réponse », « Exprime i », « Combien ? ») : retiré au service
  (`guideRedit`, dans `finalize`) → correction pas à pas ; 35 formes en 11e–1re, 39 en 9e–10e–4e FR ; étapes intermédiaires gardées.
- **Leçons partielles de 11e** : questions « plus » (vol : litres ; angles : rayons, angle plat ; ucomp : débit, masse volumique ;
  volcone : pyramide, k³ ; carres : √(a² + b²), ∛, dé) ; Retiens complétés ; active.js non touché.
- **Signaux** : volcone 2 « erreur » (une seule réponse : le bon volume) + pyramide à lettres ; polyreg 2 raccourci ; eqfrac 2 (x = 6 et
  x = 6) ; decmul 1 (2 étapes) ; leçon airepyr (défis apothème → aire latérale → aire totale) ; robot 4/4 (droitesrem, vabs, cart).
- **Revue 05.12** : n° 1 piscine (baignoires), n° 2 vélo à 80 CHF (prix par objet), n° 6 (indices). Pièges sans la réponse (9e–2e, FR).
- **Contrôle retours** dans `tests/revues_eleves.html#section=retours` : 9'048 questions, 12'033 pièges, 7'094 indices, 20'476 étapes.
- **Reste** : ~~« O » coupé par un trait (repere3d-3-jj)~~ fait le 05.12 (/contenu lecteur ch. 1) ; volcone 2 à suivre par forme
  après la publication ; notions sans indice par variante (indice de la notion filtré). Remédiation « une plus facile » : après janvier.

## /contenu 04.12 — robustesse : l'élève qui se trompe beaucoup, 11e et 1re Collège (branche agent/contenu, À FUSIONNER ; rapport `archive/contenu_robustesse_04-12.md`)
- **Audit** (sonde, 11e : 2'256 questions / 3'166 pièges ; 1re : 2'382 / 2'981) : **indices = celui de la notion** pour toutes les formes
  (cite tangente, cube, milieu… absents de la question) et **indices propres à une forme perdus** (`Qv` de 6 fichiers) ; **30 modèles de
  pièges qui donnent la réponse** (« x + 4 = 0 ⟺ x = −4 », « √1,44 = 1,2 »…) ; pas à pas racprop qui parachute les entiers ; leçons actives
  décalées (racprop, repère, prio, probeq2 ; partielles : vol, angles, ucomp, volcone, carres) ; « une plus facile » change de forme
  (480 / 520 formes de niveau 2–3 sans jumelle au niveau inférieur).
- **Corrigé** : `hintFit` + `HINT_MARKERS` (src/engine.js : phrases de l'indice hors sujet retirées ; 414 indices changent en 11e) ; bug `Qv` ;
  ≈ 45 messages de pièges sans la valeur ; pas à pas racprop (encadrer ∛) et ensco ; leçons racprop (défi encadrement), repère (tableau →
  point), probeq2 (méthode en 4 étapes) ; défis de 9e de prio écartés en 11e + défi de 11e « l'erreur de Lina » (−a², (−a)²) ; notation
  scientifique : un calcul recopié → « Donne le résultat, pas le calcul » ; plus d'équerre sur cercle de Thalès / tangentes (leçon seule) ;
  hist-65, hist-32, repere-1-le5. **Commentaires de l'enseignant du 04.12 (contenu) : 9 traités** (tools/commentaires_traites.txt).
- **Contrôle permanent** : `tests/revues_eleves.html#section=retours` (déplacé le 05.12 ; piège sans la réponse, indice de la forme posée, étape non vide ; 9e, 10e, 11e, 1re, 2e Collège, 4e et 3e FR).
- **Pour /app** : « ≈ valeur décimale » sous une notation scientifique (`previewHtml`, src/app.js : `spec.final || spec.sci`) ; leçon active
  prio (src/active.js) de niveau 9e servie en 11e.
- **À DÉCIDER** : remédiation « une plus facile » (même forme, nombres plus simples ? pas à pas d'abord ?).
- **RESTE** : fait le 05.12 (section /contenu 05.12 ci-dessus).

## /contenu 04.12 après-midi — restes du collège français + 2nde française « prête pour le test » (branche agent/contenu, À FUSIONNER ; rapport `archive/contenu_fr2nde_04-12.md`)
- **Collège (restes)** : défis de niveau 4 hors programme écartés en 6e, 5e, 4e (HORS_FR, bloc « frx » de `src/fr_act.js` : double
  distributivité, f(x), exposant négatif d'une base ≠ 10, deux épreuves, ax + b = cx + d en 5e, division par un décimal en 6e, angles
  inscrits, milieu par le calcul…) ; **défis propres** (PROBX `f.fr`, `f.only`, `Engine.build`) : 6e decdiv, 5e eq1, 4e lectgraph et
  distrib, **3e fimg et lectgraph (type brevet)** ; leçons du collège réécrites (`LESSON_FR_G` : angles 5e, lectgraph 4e et 3e, affine
  3e « coefficient directeur », pyth sans 2√5 ; « Cathète » en tête de phrase ; « · » → « × » dans les leçons) ; **ratio remis en 4e**
  (FR_HIDE[8] = cercthales, milieux).
- **2nde** (programme 2026) : référentiel corrigé (**12 automatismes AU.19–AU.30 manquaient**, extraction du PDF) ; morceau « fr10 »,
  clé **FR10** ; `PRETFR10` = **43 notions** (≥ 3 techniques, ≥ 4 formes par niveau ; niveau 1 = automatismes ; ≈ 45 formes
  nouvelles) ; `FR_HIDE[10]` retire 16 doublons ; `FR_SHOW[10]` (nouveau) reprend pyth, thales, trigo ; hors programme écarté (forme
  canonique, trinôme, systèmes, perpendiculaires, probabilités totales) ; défis de 2nde pour fimg et lectgraph ; Jour J de 2nde
  (`JJ_REF_FR` + 10) ; étalons `tools/niveau_fr2nde.md` ; contrôle permanent dans `tests/separation.js`.
- **Tests** : separation, france, fr2nde, frplace, ref_fr (567 items), corrige_valeur#jeu=fr et #jeu=frl, questions#section=qcm, trous,
  poids, `tools/poids.py ordre`, test_nom : verts. Poids : 2nde FR **2017 Ko** (plafond fr10 2020, nouveau) ; 6e FR 1621, 5e FR 1655,
  4e FR 1685, 3e FR 1711 (plafonds +3) ; Tle FR 1987 ; Suisse : 3e Collège et MP 1re +1 (moteur).
- Planche : `5min2maths-presentation/controle/fr2nde/index.html` (une capture par notion × niveau, défis compris).
- **À DÉCIDER** : (1) catalogue de 2nde réduit à 43 notions (16 retirées) ; (2) probabilités totales écartées en 2nde ; (3) milieu par
  le calcul retiré des défis du collège ; (4) notions sans défi au programme (niveau 3 à la place) : écrire des défis ou accepter.
- **RESTE** : défis de 2nde (decarr, multdiv, rac) et de 5e (probeq, reduire, parenth) ; leçons de 2nde à relire ; figures (histogramme,
  globe, diagramme en barres).

## /contenu 04.12 (suite) — 3e française « prête pour le test » (branche agent/contenu, À FUSIONNER ; rapport `archive/contenu_fr3_04-12.md`)
- **Référentiel** : attendus de fin de 3e **2019** (programme 2020, repères 2019 ; le programme 2026 n'entre en 3e qu'en 2028-2029) ;
  étalon du niveau 3 et des défis : le brevet. Étalons `tools/niveau_fr3.md`.
- **Morceau « fr3 »** de `fr_act.js`, clé **FR3** = collège français + fr6 + fr5 + fr4 + fr3 (la 3e reprend les formes de 4e : niveau 1
  de 3e = niveau 2 de 4e…) ; `PRETFR3` = les **57 notions** du catalogue de 3e, chacune ≥ 3 techniques et ≥ 4 formes par niveau ;
  ≈ 45 formes nouvelles (exposants négatifs, balle qui rebondit, décomposition, ampoules et engrenages, irréductible, côté au
  millimètre, bactéries, histogrammes, deux enfants, urne avec remise, stabilisation des fréquences, notation g(3) = 15,
  antécédents par le calcul, signes de a et b, linéarité, × 0,85 = − 15 %, récupérateur d'eau rentable, pavé évidé, boîte de
  trois boules, débit d'un fleuve, temps de réaction, sections planes, latitude et longitude, rotations sans coordonnées, quel
  rapport vaut cos / sin / tan). « irréductible » (pas « simplifiée au maximum ») ; « coefficient directeur » (pas « pente »).
- **Hors programme écarté** : quartiles, inéquations, systèmes, vecteurs, arbres, ∩ / ∪, racine cubique, a√b, tableau de variations,
  composée, tangente, images de points par une rotation ou une homothétie, aire de la sphère. **Catalogue** : `FR_HIDE[9]` retire
  cercthales, milieux, ineq1, vecgeo ; **ratio gardé** (au programme 2020). Libellés de 3e : `labelG[9]`.
- **Jour J de 3e** : `JJ_REF_FR = [6, 7, 8, 9]` ; 40 attendus saisissables, 40 avec une question (EG.03 → repere ; NC.05 saisissable).
- **Défis** : fimg (composée) et lectgraph (inéquations) non servis en 3e ; **4e : défis de volcone avec une boule retirés** (« Reste » fr4).
- **Tests** : separation (contrôle permanent de 3e), france, ref_fr, corrige_valeur#jeu=fr, questions#section=qcm, poids,
  `tools/poids.py ordre`, test_nom : verts. Poids : 3e FR 1700 Ko (plafond fr9 1703, nouveau) ; autres classes inchangées.
- Planche : `5min2maths-presentation/controle/fr3/index.html` (171 captures, une par notion × niveau).
- **À DÉCIDER** : (1) cercthales, milieux, ineq1, vecgeo hors de la 3e ; (2) **ratio** gardé en 3e (programme 2020) — le remettre en
  4e aussi ? ; (3) rotations / homothéties sans coordonnées, aire de la sphère retirée ; (4) pas de défi fimg / lectgraph en 3e.
- **RESTE** : défis de 4e hors programme signalés (lectgraph f(x), fracconv, puiss, distrib, progcalc, structexpr, automat,
  quartiles : sonde `_def34.html#g=8`) ; défis de 3e pour fimg et lectgraph ; figures (histogramme, globe) ; leçons de 3e
  écrites à la suisse ; 2nde puis lycée.

## /contenu 04.12 — 4e française « prête pour le test » (branche agent/contenu, À FUSIONNER ; rapport `archive/contenu_fr4_04-12.md`)
- **Référentiel** : attendus de fin de 4e **2019** (programme 2020, repères 2019 ; le programme 2026 n'entre en 4e qu'en 2027-2028).
  Étalons `tools/niveau_fr4.md`.
- **Morceau « fr4 »** de `fr_act.js`, clé **FR4** = collège français + fr6 + fr5 + fr4 (la 4e reprend les formes de 5e : niveau 1
  de 4e = niveau 2 de 5e…) ; `PRETFR4` = les **57 notions** du catalogue de 4e, chacune ≥ 3 techniques et ≥ 4 formes par niveau ;
  ≈ 70 formes nouvelles (relatifs décimaux, signe d'un produit, inverse, 10⁻ⁿ, nombres premiers et bouquets, racines à la
  calculatrice, Pythagore arrondi, réciproques de Pythagore et de Thalès, angle d'une échelle, × k² et × k³, pyramide et patron
  du cône, translation, repérage dans un pavé droit, médiane d'un tableau, osselet, cible, loi d'Ohm, graphiques de grandeurs…).
- **Hors programme 2019 écarté** : double distributivité, identités, base ≠ 10 à exposant négatif, a√b, racine cubique, boule et
  sections, étendue, quartiles, deux épreuves, f(x) / image / antécédent, prix de départ après évolution, « irréductible ».
  **Catalogue** : `FR_HIDE[8]` retire cercthales, milieux, ratio de la 4e (3e inchangée). Libellés de 4e : `labelG[8]` (fr_couv.js).
- **Jour J de 4e** : `JJ_REF_FR = [6, 7, 8]` ; 49 attendus saisissables, 49 avec une question (REF_FR : PF.04 sans ratio, EG.05 →
  repere, EG.07 + pythrec, NC.16 + carres / racenc, PI.07 non saisissable).
- **Tests** : separation (contrôle permanent de 4e), france, ref_fr, corrige_valeur#jeu=fr, questions#section=qcm, poids,
  `tools/poids.py ordre`, test_nom : verts. Poids : 4e FR 1683 Ko (plafond fr8 1585 → 1686) ; Tle FR plafond 1990 → 1992.
- Planche : `5min2maths-presentation/controle/fr4/index.html` (171 captures, une par notion × niveau).
- **À DÉCIDER** : (1) cercthales, milieux, ratio hors de la 4e cette année ; (2) Pythagore arrondi au lieu de a√b ; (3) « graphique »
  au lieu de fonction / image / antécédent en 4e ; (4) hausse / baisse en % gardée, prix de départ retiré.
- **RESTE** : défis de niveau 4 de 4e (certains volcone : boule) ; figures (pavé repéré, Pythagore arrondi, réciproque de Thalès) ;
  leçons de 4e écrites à la suisse (cathète, f(x)) ; 3e française.

## /contenu 03.12 soir (suite) — restes de la 6e + 5e française « prête pour le test » (branche agent/contenu, À FUSIONNER ; rapport `archive/contenu_fr5_03-12.md`)
- **Restes de la 6e (FAIT)** : automat sans hausse / baisse ni a² − b² ; symax, mediatrice, echelle6, proba6, motifs (sans
  formule en n en 6e), automat au standard (TECH de 6e, ≥ 3 techniques, ≥ 4 formes) ; REF_FR 6e.NC.02, NC.17, NC.39, PF.04
  rattachés (`tools/ref_fr.py`, SAISIR) ; Genève / Lausanne / Berne écartés en France (HORS_FR utemps et probeq, fr_couv.js).
- **5e française** : morceau « fr5 » de `fr_act.js`, clé **FR5** = collège français + fr6 + fr5 (la 5e reprend les formes de
  6e : niveau 1 de 5e = niveau 2 de 6e…, plus des formes de 5e) ; `PRETFR5` = les **63 notions** du catalogue courant de 5e,
  chacune ≥ 3 techniques et ≥ 4 formes par niveau ; hors programme écarté (produit de relatifs, double distributivité,
  ax + b = cx + d, x², moyenne pondérée, deux épreuves, angles inscrits, m/s ↔ km/h) ; Jour J de 5e : 117 attendus
  saisissables, 117 avec une question (`JJ_REF_FR = [6, 7]`). Étalons `tools/niveau_fr5.md` ; contrôle permanent de 5e dans
  `tests/separation.js` ; planche `5min2maths-presentation/controle/fr5/index.html` (189 captures). Libellés de 5e :
  symetries « Symétrie axiale et demi-tour », angles « Angles et parallélisme ».
- **Tests** : separation, france, ref_fr, corrige_valeur#jeu=fr, questions#section=qcm, test_nom, `tools/poids.py ordre` (39) : verts ;
  poids : vert sauf « nouveau » (voir ligne suivante).
- **Poids** : 5e FR 1653,8 Ko (plafond fr7 1656, nouveau) ; 6e FR 1621,1 (plafond 1620 → 1623) ; 4e FR et 11e inchangées.
  **Nouvel élève 700,56 Ko > 700** : déjà 700,54 sur master 40be465 (avant ce lot) → /entretien (plafond ou allègement).
- **À DÉCIDER** : (1) niveau 1 de 5e = niveau 2 de 6e pour les notions reprises ; (2) « simplifiée au maximum » gardé en 5e ;
  (3) parenthèses en 5e = sommes de relatifs seulement ; (4) vitesse sans m/s ↔ km/h en 5e.
- **RESTE** : défis de niveau 4 de 5e (et de 6e) non revus ; leçons des notions de 5e écrites à la suisse (angles : leçon
  sur les angles inscrits, hors programme ; « · » ; vitesse en m/s) ; 4e puis 3e françaises.

## /contenu 03.12 soir — 6e française « prête pour le test » (branche agent/contenu, À FUSIONNER ; rapport `archive/contenu_fr6_03-12.md`)
- **27 notions de 6e** (Nombres et calculs, Grandeurs et mesures, Espace et géométrie, Organisation et gestion de données)
  au standard : morceau « fr6 » de `fr_act.js` (VARX `f.fr = [6]`, `f.only`, `q.fr = [6]`), clé de chargement **FR6**
  (6e seule, `build.py`), `PRETFR6` (sans UPFR), TECH / COMPS de 6e ; ≥ 3 techniques et ≥ 4 formes par niveau ; ≈ 150
  formes nouvelles d'après les « Exemples de réussite » de 6e (étalons `tools/niveau_fr6.md`). Retirés en 6e (hors
  programme) : résultats négatifs, division par un décimal, évolutions en %, produit de fractions, aire du triangle et du
  disque, conversions d'aire hors m² / dm² / cm², angles des polygones, angle extérieur, trajet Genève–Berne ;
  « irréductible » → « simplifiée au maximum ».
- **Jour J de 6e** : une ligne par attendu de fin de 6e (REF_FR, `jjRefRows`, `JJ_REF_FR = [6]`) ; 77 attendus saisissables,
  77 avec une question.
- **Tests** : `tests/separation.js` enrichi (formes de 6e jamais servies hors de la 6e française ; en 6e ≥ 3 techniques,
  ≥ 4 formes, aucun résultat négatif ni « irréductible », Jour J complet) ; france, separation, questions#section=qcm,
  corrige_valeur#jeu=fr et #jeu=ch, ref_fr, ref_co, ref_matu, poids : verts (10 pages, aucun échec) ; poids : 6e FR 1617 Ko (clé FR6,
  plafond 1620 nouveau), 4e FR 1583 inchangée, 10e 1307 et Tle FR 1989 (+1, code commun) ; `tools/poids.py ordre` :
  vert (39 contrôles, empreintes identiques aux sources ; 6e FR comprise) (les entrées de 6e portent `f.co = []` pour rester hors des réserves old() des autres classes) ;
  `tools/test_nom.py` vert.
- Planche : `5min2maths-presentation/controle/fr6/index.html` (81 captures, une par notion × niveau).
- **À DÉCIDER** : (1) « irréductible » → « simplifiée au maximum » en 6e ; (2) division par un décimal retirée en 6e ;
  (3) Jour J = intitulés officiels (longs) des attendus ; (4) aire du disque retirée en 6e.
- **RESTE** : défis de niveau 4 de 6e non revus (le reste : FAIT le 03.12 soir, section ci-dessus).

## /contenu 03.12 (4e) — 4e Collège « prête pour le test » (branche agent/contenu, À FUSIONNER ; rapport `archive/contenu_4c_03-12.md`)
- **Ch. 1 à 7 (28 notions, dont 10 MA2 entières)** : morceau « 15o » de `riche_col34.js` (4e seule, `build.py`), VARX `f.co = [15]`,
  `f.only`, `PRET15` (`engine.js`), TECH / COMPS de 4e ; ≥ 3 techniques et ≥ 4 formes par niveau ; 25 formes nouvelles sur les
  épreuves 4MA1 / 4MA2 et les écrits de maturité (5x² + 3/x³, (c − kx)ⁿ, k/(ax − b), nombre c de la moyenne, aire x / x/4 / 4/x,
  œuf, (ax + b) sin x, x = r sin t, deux mesures, (a − x)²/eˣ, x·e^(−bx²), vrai ou faux primitive, xy' − ny, A·X = B, cisaillement,
  projection, stylos, mise équitable, somme de deux dés, z(az² + bz + c)…) ; formes des lignes 4.* (Mes compétences) revues.
- **Tests** : `chapPret15` (ref_matu : MA2, MA1, aucune forme de 4e en 3e, MP 4e, France), nouveau `corrige_valeur#jeu=c15`
  (3'915 questions, 0 écart, contre-épreuve 97,1 %), c14, ch, defis, rouge&n=4, questions qcm et figs_travail_eleve, trouve_erreur,
  ref_co, revues_eleves, parcours dec27 : verts ; poids vert (4e 1811 → 1832, plafond 1835 nouveau ; 11e 1408 par arrondi,
  plafond +1 ; autres classes identiques à master) ; `tools/poids.py ordre` vert ; `tools/test_nom.py` vert.
- Planches : `5min2maths-presentation/controle/{integration,logarithme_exponentielle,algebre_lineaire,probabilites_statistique,nombres_complexes}_4c/` (25 captures).
- **À DÉCIDER** : (1) formes de niveau 2 reprises au niveau 1 pour avoir 3 techniques (valeur moyenne, probabilités totales,
  Moivre…) ; (2) statistique descriptive, suites et séries, géométrie dans l'espace : formes réparties, aucune nouvelle (pas d'étalon d'épreuve).

## /contenu 03.12 (suite) — Mes compétences compétence par compétence + 3e Collège « prête pour le test » (branche agent/contenu, À FUSIONNER ; rapport `archive/contenu_3c_03-12.md`)
- **Mes compétences** (commentaire de l'auteur : 5 notes en combinatoire après 3 questions) : formes précisées pour toutes les lignes
  qui partageaient un savoir-faire (sonde `tests/_partage.html` : 334 → 0, 1re–4e et CO), 3.PS.01a–e d'abord. Bogue corrigé : le bloc
  de 2e de `ref_formes.js` était hors de MATU (sans effet). 3e–4e : formes dans le 1er morceau de `riche_col34.js` ; CO : `tools/ref_co.py`
  (remis d'accord avec « numer » du 01.12). Contrôle `revues_eleves` : 3 combinaisons notent 3.PS.01d seule.
- **3e Collège, ch. 2 à 6 (28 notions)** : morceau « 14o » de `riche_col34.js`, PRET14, TECH / COMPS de 3e, 33 formes nouvelles
  (épreuves 3MA1 / 3MA2) ; MA1 sans forme MA2 ; `chapPret14`, `corrige_valeur#jeu=c14` (3'780 questions, 0 écart). Poids 3e 1713 (plafond 1716).
- Planches : `5min2maths-presentation/controle/{limites_continuite,derivation,derivation_theorie,combinatoire_probabilites,geometrie_vectorielle}_3c/`.
- **À DÉCIDER** : (1) ch. 1 « Prérequis » de 3e non traité (polyfact, expo, log : 1 forme par niveau) ; (2) formes reprises à deux
  niveaux voisins ; (3) formes 4e à revoir quand la 4e sera prête.

## /contenu 03.12 — commentaires du 02.12 + 2e Collège « prête pour le test » (branche agent/contenu, À FUSIONNER ; rapport `archive/contenu_2c_03-12.md`)
- **Commentaires (6, lignes dans `commentaires_traites.txt`)** : QCM numérotés « 1) » au lieu de « 1 — » (tiret pris pour un moins ; perco,
  riche_9, riche_10) ; paren3 : équation seule sur sa ligne ; syslin en résultat seul (`CALC_NON`) ; peinture : murs + plafond ;
  appllin / matrices : matrice en pmatrix (pas un problème de rendu) ; statdesc : `\bar{x}` au lieu du caractère combinant.
- **2e Collège, ch. 1 et 3 à 10 (37 notions)** au standard « prêt pour le test » : morceau « 13o » de `src/riche_2c.js` (2e seule,
  `build.py`), VARX `f.co = [13]`, `f.only`, `PRET13` (`src/engine.js`), TECH / COMPS de 2e, ~190 formes nouvelles sur les étalons
  2MA1 / 2MA2 ; objectifs 2.* filtrés par forme et rattachés à tous les niveaux (`src/ref_formes.js`) ; 2e : 72 objectifs sur 78
  avec questions (+1). Ch. 2 (Raisonner en géométrie) toujours vide.
- **Tests** : `chapPret13` (ref_matu, 9 chapitres), nouveau `corrige_valeur#jeu=c13` (3'330 questions, 0 écart, contre-épreuve 93,5 %),
  ch, c12, defis, rouge&n=4, questions#section=qcm et figs_travail_eleve, trouve_erreur, ref_co, parcours dec27 et niv10, explo,
  hc_contenu, act_col34b, calculatrice : verts ; poids vert après plafonds (2e 1587 nouveau, mesure 1584 = +54 Ko gzip ; fr12
  1985) ; `tools/poids.py ordre` vert ; `tools/test_nom.py` vert. 1re, 3e–4e, MP et France : tirages inchangés (chapPret13 vérifie).
- Planches 360 px : `5min2maths-presentation/controle/{equations_cartesiennes,polynomiales,rationnelles,exponentielles,composition,
  logarithmes,triangle_quelconque,fonctions_trigo,vecteurs}_2c/index.html`.
- **À DÉCIDER** : (1) ch. 2 vide ; (2) ineqgraph : formes graphiques reprises à deux niveaux voisins faute de nouveaux graphes ;
  (3) trigonométrie en radians (quelques formes ajoutées, trigeq / trigeq2 restent en degrés) ; (4) tarifs de morceaux (niveau 11e)
  gardés aux niveaux 1–2 de 2e ? (5) absval de 2e sans les formes de 9e–10e (droite graduée, altitude, température).

## /contenu 02.12 fin d'après-midi — décisions 1re (2, 5) et 1re Collège 2e semestre (ch. 7 à 10) « prêt pour le test » (branche agent/contenu, À FUSIONNER ; rapport `archive/contenu_1c_s2_02-12.md`)
- **Décision 2** : puissances littérales, l'élève écrit aᵐbⁿ (`src/expr.js` : exposant négatif = monôme réduit). **Décision 5** :
  vrais niveaux 3 pour sys3 (nombre à 3 chiffres, placements, parabole quelconque), morceaux (trois morceaux), reduire,
  parenth. `basket` : « autant de » au lieu de « 0 de plus » (toutes classes, texte seul).
- **Échecs de la suite de 13 h 04 corrigés** (afd7e6f, e886029) : « Trouve l'erreur » de niveau 2 (monomes, distrib, idrem, eq2,
  simil) et « completer » (idrem, 1.AL.02b) aussi au niveau 2 de 1re ; trouve_erreur et parcours#section=dec27 verts.
- **ch. 7 Degré 2** (17 notions, 40 formes nouvelles), **ch. 8 De Thalès à Pythagore** (9 notions, 32), **ch. 9 Cercles** (3 notions,
  10), **ch. 10 Trigonométrie** (3 notions, 11) : niveaux = difficulté, ≥ 3 techniques et ≥ 4 formes par niveau, TECH / COMPS de
  1re, Jour J complet, compétences rattachées (`chapPret12` étendu aux ch. 7 à 10). TOUTE LA 1re COLLÈGE EST « PRÊTE POUR LE TEST ».
  `src/ref_formes.js` : 1.FO.09b, 1.FO.09c, 1.FO.12b complétés ; 1.GE.01c suit les formes de 1re.
- Tests : corrige_valeur (c12, ch, defis, rouge&n=4), questions#section=qcm, ref_matu, ref_co, trouve_erreur,
  parcours#section=dec27 : verts (run_tests) ; poids : plafond 1re 1477 → 1515 (mesure 1512, +35 Ko gzip, autres classes
  inchangées), vert ; `tools/poids.py ordre` : vert ; `tools/test_nom.py` : vert.
- Planches 360 px à contrôler : `5min2maths-presentation/controle/{decisions,degre2,thales_pythagore,cercles,trigonometrie}_1c/`.
- **À DÉCIDER** : (1) « Trouve l'erreur » et « completer » aux niveaux 1 ET 2 de 1re (tests et référentiel) : d'accord ?
  (2) E9.3 arcs et secteurs : créer une notion au ch. 9 ? (3) f2formes : « lire h » retiré du niveau 1 (refusé comme trivial
  par le moteur) : d'accord ? (4) démonstrations : toujours dans les séries riches.
- Reste : registre `tools/niveau.json` et tableau de `tools/niveau_1c.md` pour les ch. 7 à 10.

## /contenu 02.12 — 1re Collège « prête pour le test », chapitres 1 à 6 (branche agent/contenu, À FUSIONNER ; rapport `archive/contenu_1c_02-12.md`)
- **Fait** : 1. Nombres, 2. Ensembles, 3. Argumenter, 4. Fonctions, 5. Degrés 0 et 1, 6. Calcul littéral (52 notions) au standard « prêt pour le test » :
  niveaux = difficulté (1 automatismes de 1re, 2 enchaînement, 3 épreuve de 1re), ≥ 3 techniques et ≥ 4 formes par niveau,
  TECH et COMPS de 1re, Jour J = une ligne par technique (le Collège n'a pas de lignes de référentiel au Jour J) ; 98 formes
  nouvelles modelées sur les étalons de `tools/niveau_1c.md` (Sésamath Ma1, épreuves regroupées de 1re, épreuve 1MA2 d'un
  collègue). Formes dans le morceau « 12o » de `src/riche_1c.js` (1re Collège seule : `build.py` SEULS / CLASSES["12"]).
  `PRET12` (`src/engine.js`) : ces notions ne montent plus de niveau en 1re (UPC rendait les niveaux 2 et 3 identiques).
- **Contrôles** : `chapPret12` dans `tests/ref_matu.js` (chapitres 1 à 6) ; `tests/corrige_valeur.html#jeu=c12` (formes de 1re,
  profil de 1re) ; ref_matu.html remis à la liste de build.py ; ref_co : contrôles « 1re inchangée » mis à jour (eq1, sysprob).
  Plafond de poids 1re : 1435 → 1477 Ko (+39 Ko gzip mesurés ; autres classes inchangées, `tools/poids.py ordre` vert).
- **Planches 360 px** : `5min2maths-presentation/controle/nombres_1c/`, `ensembles_1c/`, `fonctions_1c/`, `degres01_1c/`, `calcul_litteral_1c/` (formes nouvelles).
- **À décider** : (1) niveau 1 de 1re = automatismes de 1re (priorités, puissances de relatifs, PGDC, domaine d'une fraction…)
  au lieu de « le niveau 1 tire le 2 » : d'accord ? (2) puissances littérales a^m b^n : réponse « (m ; n) » au pavé, ou
  plutôt l'expression ? (3) Ma1 ch. 4 « milieu, distance, pente entre deux points » : pas de notion en 1re (lacune du 24.11) :
  créer une notion de 1re, ou laisser au chapitre 1 de 2e (cart) ? (4) implication et sysgraph gardent leurs niveaux du 24.11
  (déjà de 1re) : d'accord ? (5) absval (MA2 : chapitre 4 de 1re dans MATU_ALT) reçoit aussi des niveaux de 1re. (6) Quelques niveaux 3 reprennent une forme du niveau 2 (sys3, morceaux, parenth, reduire) : acceptable ?
- **Reste à faire** : 7. Degré 2, 8. De Thalès à Pythagore, 9. Cercles, 10. Trigonométrie (2e semestre) au même standard.

## /entretien 02.12 — poids du premier chargement (branche agent/entretien, À FUSIONNER ; rapport `archive/entretien_poids_02-12.md`)
- Contenu propre à une classe découpé : `build.py` DECOUPE_0212 (fichiers dans le paquet des seules classes qui s'en
  servent) et RETIRE_0212 (morceaux retirés de quelques classes) ; France en deux clés (6e–3e / 2nde–Tle) ; sujet blanc
  EVACOM en morceau « x » (chargé après le premier écran ou à l'ouverture) ; « Explorer au hasard » via withX.
- Premier écran gzip, avant → après : 9e 1452 → 1089, 10e 1479 → 1303, **11e 1545 → 1404**, **1re 1521 → 1433**,
  **MP 2e 1894 → 1446**, **4e FR 2168 → 1578**, Tle FR 2168 → 1979, nouvel élève 696 → 697 ; 2e–4e Collège +5 à +7
  (plus de segments). Plafonds de `tests/poids.html` = mesures + 3 Ko.
- Plafonds du 28.11 matin : 1re, MP 2e, France, nouvel élève dessous ; **11e encore +49 Ko** (formes de 11e ajoutées
  depuis, nécessaires au premier écran).
- Empreinte de `tools/poids.py ordre` : + COMPS, PROB_EXTRA, HINTS_EXTRA, LESSONS_EXTRA. TECH (grille du Jour J) diffère
  déjà des sources pour les classes sans 11o / 9s / 10s (inchangé par ce découpage) : à revoir.
- Tests verts : poids, `tools/poids.py ordre` complet (39), corrige_valeur#jeu=co, seance (evacom), interface, ergo,
  separation, parcours#section=niv10, ref_co, test_nom, test_paquets (17), test_hors_ligne (14), suite rapide (87 pages).
- Publication : 87 segments au lieu de 49 (docs/s49.js à s86.js nouveaux : `git add -A docs` de publier.sh les prend).

## /contenu 02.12 après-midi — sujet blanc recalé sur le champ 2026-27 du 26.10 (branche agent/contenu, À FUSIONNER ; rapport `archive/contenu_evacom_02-12.md`, section « Après-midi »)
- Champs officiels 2026-27 LS / LC / CT (version du 26.10) synthétisés dans `tools/evacom.md` (tableau commun / LS et LC / LS / CT) :
  ils donnent le NIVEAU D'ATTENTE de tous les élèves de 11e et servent de référence aux audits de niveau 11e (différenciation
  future par section). Sujet blanc : LS seulement (décision du 02.12).
- Valeurs exactes : problèmes ★★ / ★★★ de la partie 2 avec π ou racine → « d'abord la valeur exacte, puis la valeur approchée
  à … près », corrigé avec les deux, sans arrondi intermédiaire (9 formes revues + bague) ; rappel dans les consignes.
- Orthographe (léger) : consigne générale « une faute compte » ; « en toutes lettres » + orthographe rappelée au corrigé :
  théorème nommé (Pythagore, réciproque / contraposée), solides de la tente de fête et du crayon.
- Solides (correction de l'enseignant : pas de fixation) : pas d'emplacement à part, 14 questions, `EVACOM.V` inchangé ;
  « nomme les deux solides » dans 2 formes sur 6 des solides composés ; croquis plus obligatoire (crayon).
- Tests : `seance#section=evacom` enrichie (valeur exacte demandée, orthographe rappelée, consignes), 0 échec ;
  corrige_valeur rouge n=4, separation, vraisemblance_soir, poids, `tools/poids.py ordre` (empreintes identiques),
  `tools/test_nom.py` : verts.
- Planche 360 px mise à jour (formes modifiées) : `~/Projets/5min2maths-presentation/controle/evacom_11e/index.html`.
- **À décider** : racines de décimaux comme valeur exacte (√16,5 dans la tente de fête) acceptables, ou viser des racines
  entières à simplifier ? Différencier un jour LC / CT (l'app ne connaît pas la section).

## /contenu 02.12 — sujet blanc d'évaluation bilan de 11e refait (branche agent/contenu, À FUSIONNER ; rapport `archive/contenu_evacom_02-12.md`)
- Analyse des épreuves 2018 → 2025 (parties 1 et 2, critères) dans `tools/evacom.md` : format, barème (un point par étape,
  « juste / équivalent / cohérent », réponse sans justification = 0), thèmes et niveau réel (partie 2 = problèmes de
  solides à 4–7 pts, problèmes inverses, valeur exacte puis arrondi).
- Sujet refait (`src/riche_11c.js`) : 14 emplacements, 63 formes (41 nouvelles), **trois niveaux croissants dans chaque
  partie** (★ application directe, ★★ enchaînements, ★★★ problèmes du niveau de l'épreuve ou au-dessus), repère dans le
  sujet, le corrigé (même ordre) et le bilan (score par niveau) ; format gardé (95 min, 50 + 45) ; aucune mention cantonale ;
  `EVACOM.V = 2` (ancien sujet enregistré remplacé, historique gardé). `EVACOM_OUVERT` reste false (auteur seulement).
- Corrigés vérifiés par le calcul : champ `chk` des formes, 4'298 contrôles dans `tests/seance.html#section=evacom` (enrichie).
- Aussi : fracops-4-7a290r (énoncé A et B en formules) ; cur-magie-8mu (tour de magie en étapes ①②③, nombres A et B).
- Poids : 11e +10 Ko gzip (plafond 1546), 12 et fr8 +1 Ko (style.css, curieux.js).
- Planche 360 px : `~/Projets/5min2maths-presentation/controle/evacom_11e/index.html`.
- **À décider** : niveau ★★★ assez exigeant ? longueur en 95 min ? garder une question « nommer des solides » à part ?
  ouvrir le sujet (EVACOM_OUVERT) après relecture.

## /contenu 01.12 soir — décisions du 01.12 appliquées (branche agent/contenu, À FUSIONNER ; rapport `archive/contenu_decisions_01-12.md`)
- 10e : eqverif N1 sans x² (verif-tous au N1, technique « compter les solutions ») ; π = 3 mélangé, monomes N3 / puiss N3 /
  racenc N2 de 10e servis, périodiques mixtes N3 seulement, prisme à hypoténuse donnée : VÉRIFIÉS par tirages, déjà en place.
- 11e 3D : vase et bille sans débordement (place libre > 0) ; boîte de balles cylindre OU pavé, ajustée ou non (66,67 % : 18 %).
- Commentaires : pythrec-1 (trois longueurs différentes), serie-2 (écart dans l'énoncé et le corrigé), log-4 (touche ln déjà là ;
  **à faire dans src/app.js : touche « log » base 10**, p. ex. « Résous 10^x = 3000, valeur exacte avec log »).
- **Défis de 9e au niveau de la 9e** : écartés en 9e (HORS_CO[9]) racine (chute, freinage), produit de relatifs (tradexpr),
  équations (litelab), périodes mixtes / de deux chiffres (fracper, fracconv), composée de symétries (isom), pyramide (solides → 10e) ;
  défis nouveaux `co: [9]` (fin de src/riche_9.js, paquet 9s ; 9e +7 Ko gzip, plafond 1450) ; ≥ 3 contextes pour valnum, litelab, tradexpr, fracper, fracconv, solides,
  utemps, isom, arith, angtri. Contrôle permanent dans tests/defis9.html (charge aussi trx.js et perco.js). Engine.build : un défi
  PROBX dont la fonction porte f.co n'est tiré que pour ces classes (sources = en ligne ; poids.py ordre vert, 39 contrôles).
- Tests : série demandée (corrige_valeur ×4, qcm, niv10, exemples30, ref_co, perco, poids) verte ; puis defis9, poids, ordre, test_nom verts.
- À décider : fracconv « magasins » en 9e (+10 % puis −25 % = pourcentages successifs, 10e) : l'écarter ?

## DÉCIDÉ le 01.12 vers 16 h (l'enseignant : 9e au cas par cas, « pour le reste on suit tes reco »)
- 9e : numer GARDÉ (rattaché à 9NO1.01) ; isom GARDÉ ; fctlec « reconnaître une fonction » RETIRÉ de la 9e ; diagramme circulaire
  en lecture seule ; camion au centième de tonne — FAIT (663959a). ensco : inchangé.
- Publication ce soir : OUI (suite complète puis publier.sh --complet).
- Jour J de 11e : format de l'évaluation de la classe (95 min, partie 1 sans calculatrice, partie 2 avec), pas le format cantonal ;
  11e seulement. Sujet blanc : 3 parties de difficulté croissante. Touche « % » au pavé + « 86 % » accepté en probabilités.
- 10e : π = 3 mélangé avec π exact / au centième ; monomes N3, puiss N3, racenc N2 réduits (évaluation commune) servis en 10e ;
  périodiques mixtes N3 seulement ; prisme : hypoténuse donnée (3D avant Pythagore) ; pièges non proportionnels N3 de prop,
  tableau de ax² N3 de tabval, apothème donné, moyenne lue : OUI ; pyramides N3 de pythfig OUI ; x² au N1 de eqverif NON ;
  poutre sans figure OUI. 3D : vase et bille sans débordement ; perspective du cylindre en QCM OUI ; balles : varier la boîte.
- 11e : niveau 1 = automatismes de 11e ; périodiques et 10ⁿ au N3 ; trapèze isocèle sans figure ; Terre–Mars en s ; circuit en min : OUI.
- Faibles : rien régler avant les données réelles (janvier) ; exemples résolus automatiques pour `struggling` seul, 1 par séance au plus.
- Interface : carte statistiques 2 affichages au plus ; « Réussies » du bilan → « Score » pour l'une ; sujet blanc EVACOM à partir
  d'avril ; pas de défi sur une notion nouvelle ; grille « Je sais… » aux intitulés du référentiel. Mine « Creuser encore » : à montrer.

## Sujet blanc EVACOM : CHAMP CONNU (version du 26.10, déposée le 02.12 ; synthèse dans tools/evacom.md) (enseignant, 02.12)
- Le sujet blanc (refait le 02.12 sur les épreuves 2018–2025) suit l'ancien champ. Le champ de l'EVACOM va bouger : dès qu'il
  est connu, recaler chapitre par chapitre ; chapitres sans exercices type EVACOM → formes modelées sur les évaluations de
  l'enseignant, les MER 11e et le référentiel cycle, au même format (★ / ★★ / ★★★). Pas d'ouverture aux élèves avant.
- Précisions (02.12) : champ 2026-27 reçu (version du 26.10, LS / LC / CT ; sujet blanc en LS seulement, les trois champs =
  niveaux d'attente de tous les élèves de 11e) ; les FONCTIONS entrent dans le champ en 2027-28 (à prévoir pour l'an prochain) ;
  questions « nommer des solides » = bouche-trou de l'ancien champ court : au plus une sous-question, pas de fixation.

## Fait le 02.12 (session principale, master, NON PUBLIÉ)
- Touches eˣ / ln aussi pour les réponses en expression ; touches log / 10ˣ (logKeys) ; « valeur exacte avec ln / log » s'écrit
  avec ln ou log (pas de résultat seul). « Mon trésor » → « Mon butin » ; « maths cachées / du quotidien » sur 2 lignes.
- Revue du 02.12 : n° 2, 4, 5 corrigés ; n° 3 MP (en suspens) ; n° 6 « ÷ » = FAUX SIGNAL (décision du 14.11, ÷ partout : à retirer
  de la consigne des élèves Claude) ; n° 1 (grande difficulté dès 5 réponses) et n° 9 (séance de 7 min 30) : décision de l'enseignant
  du 02.12 « ne pas trop se focaliser sur le temps » → n° 9 basse priorité ; n° 1 à lui soumettre ; RESTE n° 7 (colonBreak après une
  formule) et n° 8 (indices par variante : isom-1, racprop-2) → /contenu.
- Tests aléatoires du 01.12 : separation = question de démonstration France tirée sans profil (corrigé) ; court = durée ≤ 330 s par
  séance → garde-fou 450 s + moyenne ≤ 300 s. RESTE (/entretien) : court signale rarement une question après la leçon fracconv avec
  les nombres de la leçon (5/8) malgré les 60 essais.

## Feuille de route, 02.12 (session principale, master)
- Tests muets : « ERR » compte comme un échec (lot.js et run_tests.sh) ; home_nav supprimé (onglets retirés le 22.11) ; free
  réparé ; aperçus act_*_vue / free_vue sans erreur. corrige_valeur#jeu=co (profils 9e–11e, formes réservées ; aussi dans rouge).
- **Jour J tiré sans profil** (src/qcm.js) : les formes réservées à la classe (tout le « prêt pour le test » 9e–11e) n'y sortaient
  jamais → corrigé (Engine.build(…, profil)) ; même chose pour la question de démonstration de l'accueil et de la présentation FR.
  ref_co passe de 45 s à 181 s (plus de tirages) : à surveiller.
- FAIT : Engine.fromCode(code, profil) (liens #q-…, codes des commentaires) avec le profil en cours ; FAIT 03.12 : grands problèmes et mine avec profil. (Ancienne note :) les
  grands problèmes (Engine.build(id, 4, s) dans engine.js l. 1301, 1802, 1873) → /entretien.

## À VÉRIFIER le 04.12 matin
- Captures des 6 visualisations (liens #v-…) : sous le logo, le slogan « Deviens (carrément) une pépite en maths ! » s'affiche en
  rouge, police à chasse fixe (texte de l'écran d'ouverture resté visible ? ou police non chargée en headless ?) : vérifier sur
  le site publié et sur un lien #v- ; corriger si c'est réel.
- Fusionner agent/contenu (France : restes de 6e, 5e) ; suite complète ; publication du soir.

## AXES ET IDÉES (03.12, enseignant)
- **Visualisations = GROS AXE DE DÉVELOPPEMENT** : une par chapitre clé (classe pilote et Collège d'abord), planche avant publication.
- **Lien de classe** : ABANDONNÉ POUR LE MOMENT (enseignant, 03.12 soir : « inutile pour le moment ») ; idée gardée : …/#classe=<classe>-<chapitre>&test=<date> règle « En ce moment en classe » et le Jour J
  de chaque élève en un geste, rien d'envoyé.
- **Mode enseignant**, en 3 étapes : (1, plus tard ; sans lien de classe pour le moment) mode projection (question du jour,
  visualisation, curieuse au tableau), fiches imprimables ; (2, après l'ouverture) « Envoyer à mon prof » sur le modèle du lien
  parents + vue de classe locale (aucun serveur) ; (3, pas cette année) tableau de bord avec serveur (direction, base légale, comptes).
- Après l'ouverture : défi entre amis, lecture à voix haute ; rappel quotidien seulement si faisable proprement (iPhone) ;
  fiche de synthèse imprimable du Jour J.
- **Fun (retenus par l'enseignant le 03.12, « top »)**, juste après l'ouverture : (1) collection de minéraux rares (vitrine dans
  Mon butin, une pierre = un vrai accomplissement : notion maîtrisée, trésor caché…) ; (2) la mine qui se creuse (coupe dessinée,
  une galerie par séance / chapitre maîtrisé, décor révélé) ; (3) surprises dosées (pépite rare au bilan, 1 fois par semaine au
  plus) ; (4) outils du mineur cosmétiques (pioche, lampe, wagonnet). Garde-fous : pas de perte culpabilisante, pas de classement
  entre élèves, pas de notifications insistantes, rien qui pousse à dépasser 5 minutes. En réserve : événement de la semaine,
  série éclair facultative.

## IDÉE retenue (03.12) : clip vidéo de présentation de l'app — APRÈS LE GEL DU 20.12
- 45–60 s, vertical 9:16 (+ 16:9 pour collègues / direction, GIF court) : ouverture, séance du jour, leçon active + visualisation,
  Jour J, Mon butin ; tournage automatique (Chromium sans écran, élève fictif, réponses scriptées), montage ffmpeg, titres incrustés,
  musique libre, sous-titres (voix de l'enseignant en option). Données fictives seulement, contenu validé. ≈ ½ journée d'agent (/app).

## DÉCIDÉ le 03.12 soir : FRANCE
- Travail France dès le 04.12 : collège 6e–3e d'abord, puis lycée 2nde–Tle, au standard « prêt pour le test » (même méthode que le
  Collège : formes propres à la classe, niveaux = difficulté, Jour J, séparation FR / romand testée). Ouverture publique CLASSE PAR
  CLASSE quand elle est prête (aujourd'hui : France cachée, aperçu …/#france). Suisse prioritaire pour les démarches d'ouverture.
- RÉFÉRENTIEL FRANÇAIS (enseignant, 03.12 : « Nombres et opérations etc. est romand ») : en France, uniquement le référentiel et
  les domaines des programmes français (REF_FR, tools/ref_fr.py), DÉJÀ JUSTE pour 2026-2027 : 6e cycle 3 2025, 5e cycle 4 2026,
  4e et 3e attendus 2019 (encore en vigueur cette année : le programme 2026 entre en 5e en 2026, en 4e en 2027, en 3e en 2028),
  lycée 2026. À la rentrée 2027 : basculer la 4e (clé « 4e-2019 » → programme 2026) ; 2028 : la 3e. Vérifié sur le web le 03.12
  (Éduscol, education.gouv.fr). ERREUR À CORRIGER : la Tle suit le programme 2026 dans REF_FR, alors que le nouveau programme de
  Terminale n'entre en vigueur qu'en 2027-2028 → Tle 2026-2027 = programme 2019 (lycee_2019_Tle_specialite.pdf) ; 2nde et 1re 2026 : OK.
  Tle aussi (commentaire limites-1-6k9, 04.12) : retirer les limites de polynôme en un point fini (= la valeur), sans intérêt en Tle.
  Contrôle permanent : tests/separation.js (domaines du PER jamais en profil FR).

## PUBLIÉ le 03.12 à 10 h (bb958cc), suite complète 117 pages verte du premier coup
- Collège entier « prêt pour le test » : 1re (02.12), 2e, 3e (ch. 2–6), 4e (ch. 1–7). Mes compétences notées par forme (334 lignes).
- À DÉCIDER (enseignant) : 2e (ch. 2 vide ; ineqgraph ; trigeq en radians ; tarifs par morceaux ; absval) ; 3e (ch. 1 prérequis ;
  formes reprises au niveau voisin) ; 4e (formes du niveau 2 reprises au niveau 1 ; chapitres sans étalon) ; symbole de la difficulté.
- RESTE : relire les défis de niveau 4 de 4e ; registre tools/niveau.json (2e–4e) ; revue n° 5–7 (basses) ; écran d'ouverture à
  vérifier sur le téléphone de l'enseignant.

## Fait le 03.12 (session principale, master, à publier ce soir)
- Commentaires de l'auteur du 02.12 (écrans) : À polir (nombre sur la pastille seulement ; toucher une notion la polit) ; visite guidée
  avec rubriques en gras ; Mes compétences : une ligne du référentiel avec formes ne compte que les réponses à ses formes.
- Revue du 03.12 : n° 1 (haute) très petites valeurs comparées relativement, plus de « très proche » en notation scientifique ;
  n° 2 racine √n sans simplification au collège français. n° 3 (Chloé 2/6 du premier coup = 33 %) : règle du 02.12 (5 réponses sous
  35 %) gardée. Restent (basse) : dates à la suisse en France (n° 4), indices génériques sci (n° 5), colonBreak (n° 6), test complet long (n° 7).
- À DÉCIDER (enseignant) : symbole de la difficulté (points bleus actuels) : planche tests/_shots/ouverture/difficulte.png
  → DÉCIDÉ 03.12 : C, gemmes bleues taillées (FAIT, style.css .dots ; publié le 04.12).
- /contenu : préciser les formes des lignes du référentiel qui partagent une notion entière (3.PS.01a–e = combi, etc.).

## Écran d'ouverture (02.12 soir, master, à publier le 03.12) — À VÉRIFIER SUR LE TÉLÉPHONE DE L'ENSEIGNANT
- Retour de l'enseignant (app installée) : « le texte est en haut », « pas fluide », « le logo ne vient pas s'inscrire sur le statique de
  départ ». Fait : placement recalculé à chaque changement de taille (innerHeight provisoire au lancement) ; animation qui part du
  logo complet et immobile (172 px, centré) et grandit après 0,6 s (plus de fondu depuis 30 %, plus de cercle qui se trace).
- Non vérifiable en headless (temps virtuel : animations figées). Si le logo statique d'Android n'a pas la même taille que nos 172 px :
  demander une capture vidéo de l'ouverture et caler la taille de départ dessus.

## PUBLIÉ le 02.12 à 16 h 20 (872a3e2), après 3 essais (figs_travail_eleve corrigé ; r27 = panne de l'outil, reprises ajoutées)
- Suite complète : 1 échec, questions#section=figs_travail_eleve (12e pythrec-2 « cadre », « menuisier » : figure du niveau 3 reprise
  au niveau 2 de 1re) → corrigé (figures retirées au niveau 2), pages vertes. Master non publié depuis le 30.11 (c38b8ee).
- Sondes jetables : docs/_*.html et tests/_*.html ignorées (.gitignore) : publier.sh fait « git add -A docs tests ».

## DÉCIDÉ le 02.12 après-midi (1re Collège, ch. 7–10 ; recommandations suivies)
1. « Trouve l'erreur » et « completer » aux niveaux 1 et 2 de 1re : GARDÉS. 2. Arcs et secteurs (E9.3) : notion à créer PLUS TARD
(après l'ouverture). 3. f2formes : « lire h » hors du niveau 1 en 1re : OK. 4. Démonstrations (Pythagore, Euclide, angle inscrit) :
restent dans les séries riches.

## DÉCIDÉ le 02.12 (1re Collège, ch. 1–6 ; l'enseignant suit les recommandations)
1. Niveau 1 de 1re = automatismes de 1re : OUI. 2. Puissances littérales aᵐbⁿ : l'élève ÉCRIT l'expression (plus « (m ; n) »).
3. Milieu / distance / pente : laissé au ch. 1 de 2e (cart), pas de notion en 1re. 4. implication, sysgraph, fimg : niveaux gardés.
5. Niveaux 3 qui reprennent une forme du niveau 2 (sys3 cafétéria, morceaux équation, parenth, reduire) : écrire de VRAIES formes
de niveau 3. 6. absval : niveaux de 1re : OUI.

## PUBLICATION DU 01.12 REPORTÉE (deux annulations, échecs aléatoires) — publication unique du 02.12 au soir (enseignant)
- Master ebc4492 (65 commits devant origin) : suite complète verte sauf `court.html` (11e début d'année libre : une séance
  estimée à 360 s > 330, tirage sans graine, vert 2 fois seul) ; 2e essai (rapide) : `separation.html` (« FR 2nde ·
  présentation parents : 9e–11e », marqueur de l'autre système, vert dans la suite complète). Comprendre les deux cas
  (graine fixe), puis `tools/publier.sh --complet`.
- Aussi demain : touche « log » (base 10) sur le modèle de lnKeys (log-4) ; sujet blanc à 3 niveaux (/contenu).

## Fait le 01.12 soir (session principale, master, NON PUBLIÉ)
- Décisions 9e appliquées (663959a) ; % en probabilités (pctOk : « 86 % » accepté, touche %) ; « Explorer au hasard » (auteur) tire
  aussi trésors cachés et récits ; énigme du logo « sans le ² » ; carte statistiques 2 jours au plus ; pas de Défi sur une notion
  dont la leçon reste à voir (planSession) ; sujet blanc à partir d'avril (sauf auteur), plus de « format cantonal ».
- Déjà en place (30.11) : grille « Je sais… » aux intitulés du référentiel (jjRefRows), « Score » au bilan, exemples résolus
  struggling seul et 1 par séance (EX_STRUG, EX_MAX).
- RESTE : sujet blanc avec niveaux de difficulté (décision : 3 niveaux croissants ; les 14 emplacements sont tous de niveau 2–3 :
  il faut des formes de niveau 1 → /contenu). FAIT : ² du logo plus petit, détaché, dans le disque (variante G2,
  865a061 ; régénérer par `python3 -c "import gen_logos; gen_logos.main_r6()"` dans tools/logo — PAS `gen_logos.py` seul, qui
  applique l'ancien logo A).

## Fait le 01.12 (session principale, master, NON PUBLIÉ)

- Visualisations (agent/app, validées « top ») fusionnées (a9dd7fc).
- **Écran d'ouverture = l'animation seule** (c04c716) : écrite dans le HTML (build.py, `.splash.boot`), elle démarre au premier
  affichage sans attendre le code de l'app ; plus de pépite fixe 0,5 s : elle apparaît puis grossit. L'écran de lancement
  d'Android (icône sur fond crème) est imposé par le système : même fond, il ne dure que jusqu'au premier affichage.
- **Zone rouge de correction** (8f65482, commentaires app / translin-4 / compo-4) : « Les bonnes réponses » des problèmes
  composées pour tous les types (AnsShow, src/expr.js) ; intitulés plus coupés à la première formule ; « intitulé ➜ réponse ».
  Audit de tout le catalogue (5'580 parties) : 362 intitulés, 13 expressions brutes, 91 réponses absentes corrigés ; corrigés
  eqexp, pvectmp, polymp, bases, ineq1 (FR). Test permanent `corrige_valeur#jeu=rouge&n=4` (dans la suite).
- Clavier de calcul : touches ln et eˣ quand l'énoncé ou le corrigé passe par ln / e^ (c05944d, commentaire croissance-4).
- Défi proposé dans « Changer » dès le jour du positionnement, au choix (46743d7).
- **Visualisations du CO** (e1e7e18) : « 👁 Visualise » en tête des leçons idrem et pyth, liens **…/#v-idrem**, **…/#v-pyth** :
  identités remarquables en aires (a = 5, b = 2 : (a + b)² construit pièce par pièce, avec le piège a² + b² = 29 ≠ 49 ;
  (a − b)² : coin b² retiré deux fois puis rendu ; (a + b)(a − b) : la bande tourne, rectangle 3 × 7 = 21) et Pythagore
  (4 triangles qui glissent dans le carré de côté a + b : la place libre passe de c² à a² + b² ; 3-4 et 2-5). visu.js passe
  au paquet « 11 » (outils + CO), débit / rotation en morceau « 14 » ; liens #v-… chargent tout le code (ne marchaient pas sur
  un appareil neuf). +6 Ko gzip par classe, plafonds relevés. Planche : `tests/_shots/app/visu_co/planche.png` (À CONTRÔLER).
- Problèmes : libellé « Calcul accepté / Résultat seul » qui suit la partie active et reste au-dessus du pavé (ff8f2db).
- Agent /contenu du matin FUSIONNÉ (049ab45) : 11e ch. 1, 2, 4 « prêt pour le test », défis 10e sans équation, robot et revue ;
  relancé ensuite : 11e ch. 3 (3D), cercletan-1, 10e ch. 1, correctifs des échecs de la suite (reduire-4, qcm, exemples30) :
  FUSIONNÉ (d80ca29). Puis 10e ch. 2 à 6 (4a99f1f, FUSIONNÉ ; 10e +25 Ko gzip). Suite complète sur master à 11 h 51 :
  112 pages, AUCUN ÉCHEC. Puis 10e ch. 7–9 (11b7c88, 91406c0, FUSIONNÉS) : suite complète à 12 h 51 : 112 pages, AUCUN ÉCHEC.
  9e (1405) et 4e FR (2167) pile au plafond. Puis 10e ch. 10–14 (87b62e5, FUSIONNÉ ; rattachements des compétences de 10e
  écrits par tools/ref_co.py dans riche_10.js, bloc /*@@REF10@@*/, pour ne pas alourdir la 9e) : TOUTE LA 10e « prête pour le test ».
  Suite complète à 13 h 46 : 1 échec (« antécédent » chez les romands, tabval-2) corrigé (73cdbc5). Puis la 9e, chapitres 1 à 12 (e3d79e0, a7f082a, FUSIONNÉS ; 9e +38 Ko,
  paquet 9s ; élève simulé en difficulté de 9e un peu moins servi, À DÉCIDER avec les seuils) : suite complète à 14 h 44, 2 échecs
  corrigés (perco : lien 9NO1.01 → numer retiré exprès ; nom de la classe pilote dans un rapport, retiré avant tout push). Reste
  pour /contenu : défis de 9e (niveau 4, src/defis_9.js) ; corrige_valeur ne voit
  pas les formes réservées à une classe (construit sans profil) → /entretien.
- **Empreinte des sujets RICH** dans `tools/poids.py ordre` (5d0b29a) : elle a trouvé une vraie différence sources ≠ version
  publiée (banques du Collège no1c / fct1c proposées à un élève de 9e–10e dans les sources, jamais chargées en ligne) :
  banques de riche_1c.js et riche_sys1c.js réservées à partir de la 1re en Suisse (`RICH[k].min = 12`, richChapter ; 6dc2904).
- Suite complète du 01.12 matin : 7 pages rouges, toutes traitées (zone rouge et défis reduire-4, qcm, exemples30 par /contenu ;
  lot_26_11 = test du pavé à adapter au libellé ; poids = plafonds ; ordre = banques du Collège).
- Revue élèves Claude du 01.12 (relancée à la main, PC éteint la nuit) : n° 7 « : » qui disparaissait (divisibilité,
  factorisation) corrigé ; n° 3 (÷ chez les romands) = FAUX SIGNAL, décision du 14.11 « ÷ partout » ; n° 1, 2, 4, 6 et robot
  du 01.12 (Thalès / angles « réponse = 1 », étiquettes coupées) confiés à /contenu ; n° 5 (défi sur notion nouvelle) et
  n° 8 (carte statistiques, D6) : à décider par l'enseignant.

## Fait le 30.11 (master, NON PUBLIÉ : publication repoussée par l'enseignant, à lancer avec `tools/publier.sh --complet`, accord explicite requis)

- Commentaires de l'auteur du 29.11 : « Discriminant Δ » ; bonus du problème de la semaine propre à chaque classe (7 → 37
  pépites), bilan « dont +30 » / « déjà gagné » ; automatismes introuvables = bug déjà corrigé (4fcf391) (8c4b411, 561e834).
- **Point 0 fait : « Mes compétences » CO = référentiel cycle** (561e834) : 245 compétences par chapitre (ordre du cours,
  titres de « En ce moment en classe »), champ du PER en petit, sans section ; 9e 55/75, 10e 75/84, 11e 73/86 avec questions ;
  `tools/ref_co.py` (LIENS, FORMES ; ancien générateur PER : `archive/ref_co_per_25-11.py`) ; écarts et liste par section
  pour l'enseignant : `tools/referentiel_cycle_ecarts.md` (conforme ; 5 points mineurs à trancher). Utilisation validée par
  l'enseignant (30.11). Reste : grille du Jour J sur ces compétences ; ensco sans compétence.
- Échecs de la nuit du 29.11 (stockage, separation, questions/qcm) : périmés (master du matin), tous verts sur master.
  Nuit du 30.11 : kp_stable échoue au hasard (clavier qui bouge de 2–3 px, cas différents à chaque fois) → /entretien ;
  parcours « navigateur sorti sans résultat » sous charge (passe seul).
- **Compétences CO par grand thème** (enseignant, 30.11 : le plan de cheminement n'est pas commun au canton) : Nombres et
  opérations, Grandeurs et mesures, Fonctions et algèbre, Espace (diagrammes → FA, probabilités → NO).
- **Jour J au CO : intitulés du référentiel** (enseignant, 30.11) dans la grille « Je sais… » et le test complet (src/qcm.js,
  jjRefRows / jjPer, JJ_V = 2 : grilles enregistrées reconstruites).
- Exemples résolus en 3 paliers : faits sur `agent/contenu` (non fusionné), planche `controle/exemples_resolus/` ; 4 décisions
  (qui : grande difficulté seule recommandé ; 1 ou 2 par séance ; réussite après exemple ; palier 2 via q.guide).
- **Poids des classes (point 2 fait, fb3315f)** : paquets « 12s » (ref_matu, banques RICH du Collège) et « cos » (référentiel
  cycle CO) ; 9e 1405 Ko, 10e 1417, 11e 1400, 1re 1494, MP 2e 1867, 4e FR 2137 (gzip) ; plafonds redescendus ; empreinte
  identique pour toutes les classes. (La refonte du référentiel avait fait dépasser 1re, MP 2e et FR : corrigé.)
- Jour J ↔ référentiel cycle : audit de tous les chapitres 9e–11e, une seule compétence non couverte (11GM3.01, figures
  semblables au chap. 8 Thalès) → rattachée aussi à thales niv. 1. Grille « Je sais… » toujours par technique / savoir-faire :
  À DÉCIDER par l'enseignant : intitulés du référentiel dans la grille (ce sont ceux des champs d'évaluation) ou garder.
- Robot du 30.11 (315f5dd) : parallèles qui dépassent les intersections (angles-1-fov), étiquette d'angle jamais hors de
  l'angle (geo.js), trigfn sans réponse 0, fausse alerte « trapèze rectangle » ; MP (lectgraph, cercthales, trigfn MP 2e) laissés (MP en suspens).
- Tests aléatoires : parcours#nickel10_ch8 stabilisé (360 tirages) ; faibles27 non reproduit (11 passages) ; kp_stable :
  clavier qui bouge de 2–3 px au hasard, SOUS CHARGE seulement (4 × 10 cas verts au calme, 30.11) ; diagnostic ajouté au
  test (sy = défilement, doc = clavier poussé, ans = zone de réponse) : lire le prochain échec de nuit pour trancher.
- Présentations : captures et PDF refaits après fusion du logo R6 (30.11, voir point 3 de la file).
- volcone N2 : questions justes ; échec = échantillon minuscule (règle : pas d'analyse avant l'ouverture à la classe pilote) → rien changé.
- Revue des élèves Claude du 30.11 (relancée à la main, cron manqué) : n° 1–6 corrigés ; restent à décider par l'enseignant :
  n° 7 carte « statistiques anonymes » en tête de l'accueil plusieurs jours (D6 : 2 fois au plus ?), n° 8 deux rubriques « Réussies »
  au bilan (gardé le 29.11 ; « Score » ?), sujet blanc EVACOM à partir d'avril seulement ?
- Logo R6 (ref6) fait sur `agent/app` (5b9f609, non fusionné) : planche `5min2maths-presentation/controle/logo_ref6/index.html`.
  Choix de l'enseignant (30.11) : fond des icônes crème cerclé d'or (appliqué). ² à remettre dans l'icône (agent relancé) ; écran d'ouverture : reste clair en thème sombre (décision du 30.11).

- **7. Angles de 11e « prêt pour le test »** (FUSIONNÉ dans master le 30.11, 8e38a2f, non publié) : niveaux = difficulté
  (1, 2, 3 propriétés enchaînées), techniques mélangées (TECH angles 4, cercthales 3) ; 20 formes nouvelles modelées sur
  l'évaluation Angles de 11e de l'enseignant (chaînes dans un cercle de centre O) et le MER (ES12–16, ES22, ES24) ;
  « quelle propriété ? » (11ES2.06) ; figures construites à partir des valeurs (1'834 « ? » mesurés = réponse ; section
  `questions#figs_angles11`) ; Jour J : 11ES2.01–06 avec FORMES (test complet 6 questions), contrôle `tests/ref_co.js` ;
  sujet `RICH.ang11` au format de l'évaluation. Rapport `archive/contenu_angles11_30-11.md`, planche
  `5min2maths-presentation/controle/angles_11e/index.html`. **À décider** : tangente (absente de la théorie de la classe pilote) ;
  réciproque « parallèles ? » ; pas encore de dossier d'exercices Angles (recaler quand il existera).
- **8. Thalès de 11e « prêt pour le test »** (FUSIONNÉ le 30.11) : modelé sur les
  évaluations Thalès (1) et (2) de 11e de l'enseignant : « quelle égalité de rapports ? », papillons avec figure et lettres
  variées, longueur totale (CG = CO + OG), « parallèles ? oui / non » (point au-delà du sommet, papillon), ombre d'une
  personne, puits, triangles semblables (côté, aires k²) ; TECH thales 4, thalesrec 3 ; Jour J 11GM3.01–06 avec FORMES ;
  sujet : « Deux longueurs », « Le papillon ». Bug : « compter » et « compter-decimaux » jamais servis (corrigé). Rapport
  `archive/contenu_thales11_30-11.md`, planche `5min2maths-presentation/controle/thales_11e/index.html`. **À décider** :
  triangles semblables dans Thalès (théorie de la classe pilote) ; « parallèles ? » en choix suffit-il ; ombre au dixième.
- **9. Systèmes de 11e « prêt pour le test »** (FUSIONNÉ le 30.11) : modelé sur les
  évaluations Systèmes de 11e de l'enseignant : « lequel de ces couples est solution ? » (11FA4.01 enfin rattachée), x isolé /
  à isoler, « combien de solutions ? » (droites sécantes, parallèles, confondues), coefficients pour qu'un couple soit
  solution ; problèmes : somme et différence, tirelire, commande inversée, argent donné ; TECH sys2 3, sysprob 3 ; sujet
  propre à la 11e `RICH.sys11` (avant : celui de la 1re Collège). Rapport `archive/contenu_systemes11_30-11.md`, planche
  `5min2maths-presentation/controle/systemes_11e/index.html`. **À décider** : résolution graphique en 11e ; problèmes de 1re
  gardés (courant, concentration, trains).
- **10. Fonctions de 11e « prêt pour le test »** (30.11, FUSIONNÉ dans master, non publié) : modelé sur les évaluations
  « Fonctions » de 11e de l'enseignant : tableau type / pente / ordonnée à l'origine / image, linéaire d'un tableau (fractions,
  décimaux), hausse puis baisse en %, deux images → f(x), quadratique (tableau, sommet, autre pré-image), types (expression,
  tableau, graphique), images et pré-images lues, résolution graphique vérifiée par le calcul, tarifs, volumes égaux ;
  46 formes de 11e seules (VARX f.co = [11], f.only ; 9e, 10e, Collège, MP, France inchangés), TECH 4 par notion ; Jour J
  11FA5.01–08 avec FORMES (11FA5.04–05 enfin rattachées) ; sujet `RICH.fct11` au format de l'évaluation (grades [11]).
  Poids : 11e +24 Ko, 1re / MP / FR +23 Ko (paquet 11s), 9e et 10e inchangés ; plafonds ajustés. Rapport
  `archive/contenu_fonctions11_30-11.md`, planche `5min2maths-presentation/controle/fonctions_11e/index.html`. **À décider** :
  paquet « 11e seule » (−23 Ko en 1re, MP, FR ; /entretien) ; x³, a/x, √x gardés sans section ; niveau 3 (trois tarifs,
  volumes égaux) au niveau de la classe ?
- **11. Transformations de 11e « prêt pour le test »** (30.11, FUSIONNÉ dans master, non publié) : simil de 11e
  (VARX f.co = [11], f.only, `TRF11` dans riche_11c.js ; 1re Collège et France inchangées) : rapport d'une homothétie (valeur
  et signe : distances, figure à l'échelle, quadrillage, [AB] ∥ [CD] avec centre O ou I), centre (quadrillage, calcul), image
  (centre quelconque, antécédent, AA', sommet d'un triangle), propriétés (|k|, k², vrai / faux), similitudes (triangles
  semblables ?, homothéties composées, homothétie puis isométrie, image par une similitude) et projections (projecteur,
  ombre, sténopé) ; 29 formes dont 6 d'agrandissement gardées (SIM11), TECH 5 ; figures construites à partir des valeurs,
  contrôle `questions#figs_transfo11` (414 figures, 0 infidèle) ; Jour J 11ES3.01–04 avec FORMES (03 et 04 enfin
  rattachées ; 11e : 78 compétences avec questions) ; sujet `RICH.simil11` refait (grades [11]). Bug corrigé : « cote »
  tirait des triangles impossibles. Poids : 11e +16 Ko (1466), 1re / MP / FR +16, 9e et 10e inchangés ; plafonds ajustés.
  Rapport `archive/contenu_transformations11_30-11.md`, planche `5min2maths-presentation/controle/transformations_11e/index.html`.
  **À décider** : pas d'évaluation ni de théorie de 11e sur ce chapitre (« si le temps ») : formes modelées sur les MER 11e
  et le polycopié d'un collègue, à recaler ; similitude (LS au référentiel) gardée pour tous ? ; rapports fractionnaires et
  projections (sténopé) au niveau ? ; isom (9e–10e) reste au chapitre 11 de 11e.
  Suivant dans l'ordre des chapitres : 12. Probabilités.
- **12. Probabilités de 11e « prêt pour le test »** (30.11 soir, FUSIONNÉ dans master, non publié) : modelé sur
  l'évaluation « Probabilités (1) » de 11e de l'enseignant et son dossier de 11e (vrai / faux, séquences de pièces, sport / art
  en diagramme, urne sans remise, défauts en %, tableau des salariés à compléter, nombres de 3 chiffres de jetons 1–9) et
  les MER 11e NO104–NO121 (fréquences, « Mission impossible ? », NO114, NO116) : denombr et proba de 11e seule (VARX f.co = [11],
  f.only ; `PRB11` dans le morceau « 11o » de riche_11c.js, entrée VARX dans ch11_proba.js ; Collège, MP, France inchangés) ;
  26 formes nouvelles + 29 formes de ch11_proba.js gardées (PRB_BASE ; trajets et glaces retirés en 11e) ; TECH 4 techniques par notion, ≥ 3 par niveau ;
  figures construites à partir des valeurs (grille 6 × 6 des deux dés à en-têtes seuls, Venn nommé, arbre des tirages
  sans probabilités ; tableaux à double entrée dans l'énoncé) ; Jour J 11DO1.01–04 avec FORMES (**11DO1.02 fréquences enfin
  rattachée** ; 11e : 79 compétences avec questions sur 86) ; sujet propre à la 11e `RICH.prob11` (grades [11]) au format de
  l'évaluation, `RICH.proba11` inchangé pour 1re, MP, France. Poids : 11e 1484 Ko (+18, morceau 11o), autres classes
  inchangées (empreinte identique) ; plafond 11e 1488 ; suite `--rapide` : 43 pages, aucun échec. Rapport `archive/contenu_probabilites11_30-11.md`, planche
  `5min2maths-presentation/controle/probabilites_11e/index.html`. **À décider** : chapitre « si le temps » sans test cette
  année et hors du polycopié de théorie (formes calées sur l'évaluation et le dossier des années précédentes) ; réunion /
  intersection, tableaux en % et « sachant que » (salarié de 50 ans ou plus → homme) gardés au niveau 3 comme dans
  l'évaluation ; réponse en fraction ou en décimal exact, le % n'est pas reconnu par le correcteur (l'évaluation l'accepte) : à ajouter ?

## Six visualisations ★★ du Collège 3e–4e (04.12, /app, branche `agent/app`, NON FUSIONNÉ, 8a44ab6 → …) — rapport `archive/app_visucol34_04-12.md`

- Une par commit : **limite** (#v-limite ; limites — #v-limiteinf ; limitinf : zoom sur un trou, asymptote verticale, dézoom
  vers l'infini), **galton** / **cloche** (#v-galton ; binomiale — #v-cloche ; normale : planche 8 rangées 400 billes,
  C(8 ; k), puis B(n ; 1/2) → cloche, sans pourcentages 68-95), **riemann** (#v-riemann ; integrale, 2e choix après le débit :
  y = x² ÷ 4, 4 / 8 / 16 rectangles), **foisi** (#v-foisi ; cplxalg, cplxtrig, cplxeq : quarts de tour, i² = −1),
  **matrice** (#v-matrice ; matrices, translin, appllin : carré unité → parallélogramme, aire × |det|, miroir, écrase),
  **bayes** (#v-bayes ; condbayes, bayes : carré unité découpé, test 80 % / 10 %).
- Leçons dans la table « 14 » de src/visu.js ; code dans le paquet v (hors premier écran). Contrôles : visu (tous les modes
  à 360 px), poids.py ordre, test_paquets (+ leçon binomiale en 4e Collège), poids, test_nom.
- Planche `5min2maths-presentation/controle/visu_col34/index.html` (à montrer avant de publier). **À décider** : la
  visualisation précède « Devine » et en donne la réponse pour cplxtrig / cplxalg (i = quart de tour, i² = −1) : garder,
  retirer, ou la placer après ; cloche sans 68 % ; Galton p = 1/2 seulement.

## Sept visualisations ★★★ du Collège (04.12, /app, branche `agent/app`, NON FUSIONNÉ, 76f584d → …) — rapport `archive/app_visucol_04-12.md`

- Une visualisation par commit : **parabole** (#v-parabole ; f2, f2formes, eq2disc : a, b, c ou a, h, k, sommet, Δ, zéros
  2 / 1 / 0), **cercletrig** (#v-cercletrig ; trigcercle, trigfn, trigassoc : cos / sin projetés, courbe qui se déroule, sans
  valeurs ni radians), **vecteurs** (#v-vecteurs : parallélogramme, Chasles, k · u), **reciproque** / **expln** (#v-reciproque ;
  recip, recipaff — #v-expln ; log, lnexp : reflet dans y = x), **expolin** (#v-expolin ; expo, croissance, modexp : +10 / jour
  contre ×2 / jour, croisement jour 8), **moities** / **quarts** (#v-moities ; suitegeom — #v-quarts seul ; serie, dont les
  défis demandent 1 + 1/2 + … = 2), **distance** (#v-distance ; absval, vabs).
- Leçons dans la nouvelle table `// @paquet 12s` de src/visu.js (1re et au-delà, jamais en 9e–11e) ; code dans le paquet v
  (26 → 36 Ko gzip, hors premier écran) ; premier écran : 9e–11e inchangés, 1re et au-delà +1 Ko gzip au plus. Contrôles : visu (tous les modes à 360 px), poids.py ordre
  (39 ok), test_paquets (24 ok, + leçon vecteurs en 2e Collège), poids, test_nom.
- Planche `5min2maths-presentation/controle/visu_college/index.html` (à montrer avant de publier). **À décider** : trigo
  (triangle rectangle) sans le cercle ; serie en quarts seulement ; degrés seulement ; « zéros » aussi pour les profils France.

## Visualisations à la demande + quatre de 11e (04.12 après-midi, /app, branche `agent/app`, NON FUSIONNÉ) — rapport `archive/app_visu11b_04-12.md`

- **Étape 1, commit séparé (peut être écartée seule)** : code des animations dans le paquet « v » (src/visu.js, morceau
  `// @paquet v`), chargé à la 1re ouverture (« 👁 Visualise », lien #v-…) par le chargeur (`loadPack("v")`, liste Z de build.py) ;
  registre (titres, VISU.mount / load) commun ; #v-… = code de la classe + v (plus tout le code). 11e 1'422 → 1'406 Ko gzip,
  9e −15, 10e −16, 3e–4e −8, France −8 ; nouvel élève +1 ; paquet v 26 Ko gzip (18 visualisations). Contrôles : poids.py ordre
  (39 ok), test_paquets (23 ok), test_hors_ligne (visualisation hors ligne), poids (plafonds = mesure + 2). tools/poids.md.
- Système : le bouton du cas suit les curseurs bougés à la main.
- **arbre** (#v-arbre ; proba, 2e choix), **homothetie** (#v-homothetie ; simil, 2e choix), **sci** (#v-sci ; sci : atome →
  Voie lactée, la virgule saute), **tableau** (#v-tableau ; tabval ; fctlec mappée, sans leçon active). Tests visu (24 leçons +
  18 liens à 360 px). Planche `5min2maths-presentation/controle/visu_11e_b/index.html` (à montrer avant de publier).

## Quatre visualisations de 11e (04.12, /app, branche `agent/app`, NON FUSIONNÉ) — rapport `archive/app_visu11_04-12.md`

- **factor** (#v-factor : tuiles x² + 5x + 6 → (x + 2)(x + 3) en 4 étapes ; x² + 5x + 5 : trou, puis en trop, pas de rectangle),
  **systeme** (#v-systeme ; sys2, sysprob : x + 2y = 8 et y = mx + p, 2 curseurs, S vérifié, parallèles, confondues),
  **archimede** (#v-archimede ; volcone avec choix pyramide / Archimède, vol : cône ⅓ + demi-boule ⅔ = cylindre → ⁴⁄₃ πr³),
  **frequence** (#v-frequence ; proba : dé 10 → 1000 lancers, graine fixe, → 1/6). Morceau « cos » ; `VISU.mount` (plusieurs
  visualisations par leçon). Tests visu (21 leçons + 14 liens), poids (9e +4, 10e +7, 11e +7, 3e +1, Tle FR +1), ordre, test_nom.
  Planche `5min2maths-presentation/controle/visu_11e/index.html` (à montrer avant de publier).

## Six visualisations de plus (03.12 soir, /app, branche `agent/app`, NON FUSIONNÉ, 45d0bf3 → 1365356) — rapport `archive/app_visu6_03-12.md`

- **agrand** (#v-agrand ; thales, simil, agrand : longueurs × k, aires × k², volumes × k³), **pyrcube** (#v-pyrcube ; volcone :
  3 pyramides = cube), **pente** (#v-pente ; affine, pente : +1 en x → +a en y, escaliers), **disque** (#v-disque ; 8/16/32 parts
  → πr × r), **balance** (#v-balance ; eq1, eqverif : même chose des deux côtés, case « d'un seul côté » qui penche) dans le
  morceau « cos » de visu.js (9e–11e seulement) ; **deriv** (#v-deriv ; nbderive, tangente : sécante → tangente) dans le morceau 14.
- Tests : visu (calculs lus sur le dessin, 16 leçons + 10 liens à 360 px), poids (9e +6, 10e +7, 11e +7, 3e +1, Tle FR +1 ;
  « nouveau » 701 > 700 déjà rouge sur master), poids.py ordre, test_nom. Planche `5min2maths-presentation/controle/visu_6/index.html`
  (à montrer à l'enseignant avant de publier).
- À décider : poids des visualisations au premier chargement (à la demande ?), airepyr / vol / repere / litelab / tauxvar sans visualisation.

## Visualisations animées, pilote (30.11 soir ; FUSIONNÉ le 01.12, a9dd7fc ; identités et Pythagore ajoutés le 01.12, e1e7e18)

Principe directeur de l'enseignant (30.11) : « visualiser pour comprendre ». `src/visu.js` (paquet « 14 », 6 Ko gzip) :
**VISU.debit** (robinet d(t) = 2 + 0,5t sur [0 ; 8] : le graphe se dessine, trapèze 0→t = volume, cuve qui se remplit,
V(t) tracé en direct, « V est une primitive de d ») et **VISU.revol** (f(x) = 2 → cylindre 16π, f(x) = x ÷ 2 → cône 16π/3 = le
tiers ; pseudo-3D par ellipses, « voir les disques » 2 → 32, somme affichée). ▶ / pause + curseur ; mouvement réduit = curseur
seul. En tête des leçons actives integrale, primitives (débit) et volrev (rotation), sous « 👁 Visualise » (active.js,
VISU.lesson) ; liens directs **…/#v-debit**, **…/#v-revol** (showCode). Valeurs ≠ celles des défis (jamais la réponse).
Test `tests/visu.html` (trapèze = V(t) à 6 instants, π r² h, disques, 3 leçons + 2 liens à 360 px, animation) ; aperçu
`visu.html#section=visu_vue&id=revol&v=180&m=cone&d=1`. Planche : `5min2maths-presentation/controle/visu_pilote/index.html`
(à montrer à l'enseignant avant de publier). Plafond 4e FR 2150 → 2155 (tests/poids.html). Suite : autres notions à
visualiser (dérivée = pente qui glisse, Riemann, Thalès…) selon l'avis de l'enseignant.

## Fait le 01.12 f (/contenu, branche `agent/contenu`, NON FUSIONNÉ, e3d79e0 + suivant) — rapport `archive/contenu_9e_01-12.md`

- **9e chapitres 1 à 12 « prêts pour le test »** (46 notions) : niveaux de 9e = difficulté (VARX f.co = [9], fin de `src/riche_9.js`,
  morceau « @paquet 9s » existant, build.py inchangé), ≥ 3 techniques et ≥ 4 formes par niveau, TECH / COMPS de 9e ; formes
  existantes reprises par ctx ou reconnues à leur énoncé ; 73 formes nouvelles modelées sur des épreuves et récitations de 9e
  de collègues (décimaux, unités, arithmétique) et le MER 9e ; hors programme de 9e écarté des niveaux (× / : de relatifs,
  fractions négatives, × de fractions, pyramide, disque, rotations, réduction). UP9 vidé (`src/engine.js`).
  Référentiel : **LIENS9 / FORMES9** dans `tools/ref_co.py`, écrits dans `src/riche_9.js` (bloc REF9, paquet 9s) ; 9NO1.04,
  9NO2.01, 9NO2.08, 9ES1.04, 9ES3.01, 9FA2.01 rattachées (9e : 61 compétences sur 75 avec questions) ; chapPret 9e ch. 1 à 12 verts.
- Tests : sondes profil 9e (8'280 questions corrigé / étapes / pièges / zone rouge, 13'800 AnsShow : 0 écart) ; suite verte
  (corrige_valeur ×5, qcm, niv10, nickel10_ch7–9, exemples30, defis9, primaire, riche910, chapitre_classe, enonces,
  vraisemblance_soir, ref_co, poids, poids.py ordre, test_nom). Poids 9e 1405 → 1443 Ko (+38, plafond relevé) ; autres inchangés.
  `tests/eleves.html` (hors suite, déjà rouge sur master) : 9e « difficulté » 26–31 % selon la graine (master 27–37 %), et à la
  graine 7 « 15 séances sans réussite sur 42 » (nouveau).
- Planches : `5min2maths-presentation/controle/{decimaux,unites,geometrie,arithmetique,aires_3d,relatifs,fractions,proportionnalite_litteral,transformations_diagrammes}_9e/index.html`.
- À DÉCIDER : numer (numération, 10e) au ch. 1 de 9e ; isom en 9e sans progression (pas de rotations ni composées) ; fctlec
  « proportionnel ou affine » au catalogue de 9e ; diagramme circulaire en lecture seule ; camion chargé à 4 décimales ;
  ensco sans niveaux de 9e ; profil simulé « en difficulté » de 9e un peu moins bien servi (seuils de la simulation).
- Reste : défis (niveau 4) de 9e non revus ; contrôle des planches par l'enseignant.

## Fait le 01.12 e (/contenu, branche `agent/contenu`, NON FUSIONNÉ, 87b62e5) — rapport `archive/contenu_10e_ch10-14_01-12.md`

- **10e chapitres 10 à 14 « prêts pour le test »** (Proportionnalité, Fonctions, Figures planes, Transformations, Diagrammes ;
  13 notions : prop, echelle, pctvar, pente, repere, tabval, affine, fctlec, polyreg, agrand, rotation, isom, diagr) : niveaux de
  10e = difficulté (VARX f.co = [10], fin de `src/riche_10.js`, paquet 10s), ≥ 3 techniques et ≥ 4 formes par niveau, TECH / COMPS
  de 10e ; formes existantes reprises par ctx ou étiquetées à leur énoncé, 37 formes nouvelles modelées sur le MER 10e (FA51–FA101 :
  échelles, pourcentages, pentes et cartes, échanges, partages ; ES11–ES45 polygones réguliers ; ES77–ES108 transformations) :
  pièges non proportionnels, partage proportionnel, deux grandeurs, dessin k : 1, maquettes, meilleure affaire, revenir au prix
  de départ, deux variations, pente d'un télésiège sur la carte, altitude d'arrivée, tableau de ax², type de fonction, tracer
  (montée pour n carreaux), tableau de proportionnalité, construire un polygone inscrit, déductions (figure lettrée), pavages,
  aire par l'apothème, photocopieuse en %, grande roue, reconnaître une rotation, diagrammes en barres et circulaires lus (RICHU.bars,
  RICHU.pie), secteur manquant, hauteur d'une barre, moyenne lue, note à obtenir. UP10 : prop retiré (`src/engine.js`).
  Référentiel : **LIENS10 / FORMES10** dans `tools/ref_co.py`, écrits dans `src/riche_10.js` (bloc REF10, paquet 10s) et non dans
  `src/ref_co.js` (paquet « cos » chargé en 9e, au plafond) ; 10FA4.04, 10ES2.02, 10DO1.02, 10DO1.04 rattachées (10e : 82
  compétences sur 84 avec questions) ; chapPret 10e ch. 10 à 14 verts. Planches :
  `5min2maths-presentation/controle/{proportionnalite,fonctions,figures,transformations,diagrammes}_10e/index.html`.
- Tests : voir le rapport (sondes profil 10e : 7'800 questions corrigé / étapes / pièges / zone rouge, 5'850 AnsShow : 0 écart ;
  suite verte : corrige_valeur ×5, qcm, niv10, nickel10_ch7–9, exemples30, ref_co, poids, poids.py ordre (39), test_nom) ; poids 10e 1457 → 1478 Ko (+21), 9e 1405,5 et 4e FR 2166,5 inchangées.
- À DÉCIDER : pièges non proportionnels (réponse = donnée) au niveau 3 de prop ; tableau de ax² et « ax² = k » au niveau 3 de
  tabval ; aire d'un polygone régulier par l'apothème (donné) ; sym-x / dist-x / dist-y écartées en 10e (réponse lue dans
  l'énoncé) ; moyenne lue sur un diagramme d'effectifs (notes 3 à 6).
- Reste : tous les chapitres de 10e sont prêts ; contrôle des planches par l'enseignant. /entretien : `tests/ref_co.html` échoue
  parfois au hasard (« Jour J 11e : CO.11C01 ref:10NO1.07 (aucune question) », jjBuild sans graine ; vu aussi passer sur master).

## Fait le 01.12 d (/contenu, branche `agent/contenu`, NON FUSIONNÉ, 11b7c88) — rapport `archive/contenu_10e_ch7-9_01-12.md`

- **10e chapitres 7 à 9 « prêts pour le test »** (Calcul littéral, Pythagore, Équations ; 12 notions : valnum, litelab, reduire,
  distrib, monomes, litconv, pyth, pythfig, eq1, eqfrac, eqverif, probeq) : niveaux de 10e = difficulté (VARX f.co = [10], fin de
  `src/riche_10.js`, paquet 10s), ≥ 3 techniques et ≥ 4 formes par niveau, TECH / COMPS de 10e ; formes « nickel » du 28.11
  reprises par ctx, 20 formes nouvelles modelées sur l'évaluation commune 10e LS / LC v0 (Q8 monômes et distributivité, Q9,
  Q10 terrasse avec `FIG.notchRect`, Q15 isocèle hauteur puis aire, Q16 boîte et poutre, Q17 équations et âges) et le MER 10e
  (interpréter une expression, « où est l'hypoténuse ? », « au tiers ajoutez… »). Référentiel : 10FA1, 10GM4, 10FA2 par notions
  entières + formes ; **10FA1.05** et **10GM4.01** rattachées ; chapPret 10e ch. 7, 8, 9 verts. HORS_CO 10e : monomes niveau 3
  épargne les niveaux de 10e. Corrigé de paren3 sans « + 0 ». Planches : `5min2maths-presentation/controle/{litteral,pythagore,equations}_10e/index.html`.
- Tests : corrige_valeur ×5 (ch, defis, fr, frl, rouge&n=4), questions#section=qcm, parcours#section=niv10 et exemples30, ref_co
  (chapPret 10e ch. 1 à 9), poids (10e 1447 → 1457 Ko, +10 ; 11e 1531 → 1532, +1), `tools/poids.py ordre`, `tools/test_nom.py` : verts.
  Sonde en profil 10e (10'800 questions : réponse dans le corrigé, dernière étape, pièges, zone rouge ; AnsShow sur 5'400) : 0 écart.
- À DÉCIDER : monomes niveau 3 de retour en 10e (trois facteurs, degré ≤ 6, produit puis réduction ; ni quotient ni racine) ;
  tester dans une équation avec x² dès le niveau 1 de eqverif ; pyramides au niveau 3 de pythfig (« dans l'espace », LS) ;
  poutre sans figure (croquis à faire), isocèle avec figure.
- Reste : [FAIT 01.12 e] 10e ch. 10 (Proportionnalité), 11 (Fonctions), 12 (Figures planes), 13 (Transformations), 14 (Diagrammes).

## Fait le 01.12 c (/contenu, branche `agent/contenu`, NON FUSIONNÉ, b2a2d01) — rapport `archive/contenu_10e_ch2-6_01-12.md`

- **10e chapitres 2 à 6 « prêts pour le test »** (Aires et périmètres, Écriture fractionnaire, 3D, Unités, Puissances et racines ;
  28 notions) : niveaux de 10e = difficulté (VARX f.co = [10], fin de `src/riche_10.js`, paquet 10s), ≥ 3 techniques et ≥ 4 formes
  par niveau, TECH / COMPS de 10e ; ≈ 60 formes nouvelles modelées sur l'évaluation commune 10e LS v0 (π = 3, sans calculatrice :
  quart de disque, secteur, prisme à base triangle rectangle, cylindre et litres, vidange, réservoir, fractions Q3, puissances Q5–Q6,
  ranger des racines Q7) et le TS « Fractions » 10LS d'un collègue ; formes de primaire retirées (fractions de même dénominateur,
  faces d'un pavé). UP10 réduit à numer et prop ; HORS_CO 10e « racenc 2 » et « puiss 3 » épargnent les niveaux de 10e.
  Référentiel : 10GM1, 10NO2, 10ES1.01, 10GM2, 10GM3, 10NO3 par notions entières + formes ; chapPret 10e ch. 2–6 verts.
  Figure `FIG.quarterSquare` (carré moins quart de disque). Planches : `5min2maths-presentation/controle/{aires,fractions,3d,puissances}_10e/index.html`.
- Tests : suite rapide (69 pages), corrige_valeur ×5, qcm, niv10, exemples30, ref_co, poids (10e 1447 Ko, +25), poids.py ordre, test_nom : verts.
- À DÉCIDER : π = 3 mélangé avec π exact / centième ou π = 3 seul en 10e ; puiss niv. 3 et racenc niv. 2 de retour en 10e (contenu
  nouveau, sans a√b ni exposant négatif de fraction) ; périodiques mixtes au niveau 3 ; prisme Q12.2 avec hypoténuse à calculer (après
  Pythagore) ; ensco sans compétence du référentiel.
- Reste : [FAIT 01.12 d] 10e ch. 7, 8, 9 ; puis ch. 10–14.

## Fait le 01.12 b (/contenu, branche `agent/contenu`, NON FUSIONNÉ, a762338 + 3e3ef9d) — rapport `archive/contenu_3d11-10e_01-12b.md`

- **11e ch. 3 (3D) « prêt pour le test »** (D311, `src/riche_11c.js` paquet 11o) : 29 formes modelées sur les évaluations 1.4 et
  1.5 (conversions, pyramide par l'apothème, π exact puis approché, vase et bille, cornet en %, aire de la sphère → volume, aire
  totale → volume, isoler h / r, ×k² ×k³, cuve, globe) ; 11ES1.02–04 rattachées (patron et perspective du cylindre, patron de la
  pyramide) ; chapPret « 3D » vert. Planche `5min2maths-presentation/controle/3d_11e/index.html`.
- cercletan-1-chn : nom du point au coin le plus dégagé quand tous sont pris (`src/gen2.js`) ; cylindre « d = … » tracé en diamètre.
- **10e ch. 1 (relatifs et décimaux) « prêt pour le test »** (`src/riche_10.js` paquet 10s ; UP10 allégé) : modèle évaluation
  commune 10e LS v0 et MER NO37 ; 10NO1.07 rattachée ; chapPret 10e vert. Planche `…/controle/relatifs_10e/index.html`.
- Échecs de la suite du 01.12 (demande de la session principale) : reduire-4 (étapes : unité hors de la formule ; orientation / rectangle : valeurs a) b) écrites) → corrige_valeur defis, fr, frl, ch, rouge verts ; exemples30 : corrigé du PPMC (arith) sans la réponse en 1re étape → 4/4 vert ; qcm : test adapté aux lignes par technique de 11e (2 passages verts sur 3 ; restent 2 échecs aléatoires, non reproduits, sans graine : « 2e passage : rotation » et un QCM vol-3 affiché en décimal brut, probablement en 1re MP).
- Pour la session principale : `tests/questions.html#section=qcm` rouge **déjà sur master 049ab45** (« niveau 3 avant les doublons
  de base », lignes du référentiel en 11e) ; master dépassait déjà les plafonds de poids (9e 1403, 11e 1518…) : plafonds relevés
  (mes ajouts : 11e +12 Ko, 10e +6 Ko).
- À DÉCIDER : vase et bille (réponse négative si ça déborde) ; perspective du cylindre en QCM ; balles en % (toujours 66,67 %) ;
  `numer` (9e) au ch. 1 de 10e ; π = 3 sans calculatrice de l'évaluation commune 10e pour les ch. 2 et 4 de 10e.
- Reste : 10e ch. 2 (π = 3), 3, 4, 5, 6 ; remettre 7, 8, 9 de 10e au standard TECH / chapPret.

## Fait le 01.12 (/contenu, branche `agent/contenu`, NON FUSIONNÉ) — rapport `archive/contenu_11e_ch1-4_01-12.md`

- Commentaires de l'auteur du 30.11 (1218cc5) : pct 3 valeurs non rondes, varalea 4 « somme à rendre », thalesrec 4 étagère
  avec schéma, utemps 4 « calcul accepté » et heures décimales, cart 3 sans cas « milieu ». Lignes dans commentaires_traites.txt.
  Pour la session principale : le libellé de saisie au-dessus du pavé ne vaut que pour la 1re partie d'un problème.
- 10e (de2f371) : reduire a 2 défis sans équation (pyramide de briques, trois étapes), eqfrac un défi « randonnée » (x/3 + x/4 + r = x).
- **11e chapitres 1, 2, 4 « prêts pour le test »** (4126834, daf3767) : NO11, PY11, PR11 dans riche_11c.js (paquet 11o),
  VARX f.co = [11] f.only ; modelés sur les évaluations 1.1, 1.2, 1.3 et 2.1 de l'enseignant ; niveaux = difficulté ; TECH ;
  Jour J (FORMES 11NO1.05/07, 11GM1.03/04, 11FA1.03/04/05) ; contrôle `tests/ref_co.js` chapPret (vert). UP11 sans fracadd,
  fracconv, fracmul, fracops, puiss, sci, scicalc, pyth, pythfig, vitesse ; UP2 rel seulement dès la 1re. Planches :
  `5min2maths-presentation/controle/{nombres,pythagore,proportionnalite}_11e/index.html`. **Chapitre 3 (3D) pas fait.**
  À DÉCIDER : niveau 1 = automatismes de 11e ; périodiques et longs produits de 10ⁿ au niveau 3 ; trapèze isocèle sans figure
  (croquis demandé) ; lumière Terre–Mars en secondes ; circuit en minutes (pas « h et min »).
- **Élèves faibles** : bug corrigé, `tests/eleves.html` et `adaptivite.html` ne chargeaient pas 19 sources (primaire.js, perco.js,
  ref_*.js…). Encore rouge = seuil, pas bug : 9e « difficulté » (vrai 720) à 27 % sur master comme sur la branche ; 11e à 44 %
  à la graine 7 mais 52/52/51 % aux graines 3/11/19 (master 53/51/48). À DÉCIDER : zone utile de la 9e (borne 35 % ou profil
  −200) ; 2 rappels de primaire dès underFloor ; remesurer avec les exemples résolus.
- Robot du 01.12 (89cfad1) : « réponse = 1 » des questions à choix = faux positifs (tests/bot.html corrigé) ; tauxvar pente ±1
  exclue ; étiquettes du puits et des deux tangentes dégagées. Reste : cercletan-1-chn (« A » sur [AB], 3e Collège).
- Revue élèves du 01.12 (89cfad1) : n° 1 ratden conjugué jusqu'à « √5 − 2 », n° 2 taxi « x ≤ 23,125 », n° 4 libellé angtri,
  n° 6 indice decread. En passant : « d'un camion » (scicalc 3).
- Reste pour /contenu : [FAIT 01.12 b] 11e ch. 3, cercletan-1-chn, 10e ch. 1 ; [FAIT 01.12 c] 10e ch. 2 à 6 ; suite : 10e ch. 7–9.

## File d'attente (30.11 et après)
- **Programme du mar 01.12 (validé le 30.11 soir ; UN agent jusqu'au jeudi)** : agent /contenu : (1) élèves faibles (diagnostic + propositions simulées, tests/eleves.html rouge), (2) 2–3 défis de 10e sans équation (reduire, eqfrac), (3) 11e chapitres 1–4 « prêt pour le test » (Nombres et opérations, Pythagore, 3D, Proportionnalité : révision et EVACOM), (4) puis 10e dans l'ordre du cours. Session principale : fusionner agent/app (visualisations, validées : « top »), ÉCRAN D'OUVERTURE (enseignant, 30.11 soir : « l'icône est là puis s'efface puis l'animation ») : « l'animation est top mais on ne veut qu'elle » : plus d'icône fixe avant (pré-écran de build.py = fond seul), écran de démarrage Android le plus discret possible (background_color du manifeste = fond de l'animation), l'animation démarre aussitôt, Défi dans « Changer » dès le jour du positionnement (au choix, jamais d'office), visualisation identités remarquables (rectangles animés) puis Pythagore (carrés), empreinte des sujets RICH par classe dans tools/poids.py ordre, cause de « navigateur sorti sans résultat », publication du soir.

0. **[FAIT 30.11, voir plus haut] DÉCISION 29.11 soir — CO : référentiel cycle + prescriptions cantonales** (remplace le PER brut de src/ref_co.js
   dans « Mes compétences », puis grille Jour J). Sources : `~/Dropbox/2026-2027/<établissement>/Groupe Maths/Banque commune/
   Referentiel/referentiel_cycle.csv` (245 compétences, par chapitre, CT / LC / LS, champ PER ; brouillon du 09.11) et
   `~/Dropbox/2026-2027/<établissement>/PER/` (prescriptions cantonales = référence prioritaire, indications pédagogiques 2023, plans
   de cheminement 26-27). Étapes : (a) confronter le référentiel aux prescriptions → liste d'écarts pour l'enseignant ;
   (b) écran par chapitre de l'année, dans l'ordre du cours, code PER en petit ; (c) rattacher chaque compétence aux
   notions / formes de l'app (note) ou « travaillée en classe » ; (d) PAS DE SECTION dans l'app (décision du 29.11 soir) :
   toutes les compétences de l'année, sans mention CT / LC / LS ; lister pour l'enseignant celles qui ne valent pas pour toutes les sections. /contenu, après les captures du 30.11.
0 bis. **Pépite « patate »** (enseignant, 29.11 soir) : 3 esquisses rapides (Métal, Éclats, Cassée) dans
   `~/Projets/5min2maths-presentation/pepite2/planche.png` → **CHOIX (29.11, 20 h 45) : LOW POLY À LA SILHOUETTE APLATIE DE LA CASSÉE** (esquisse
   `pepite2/lpcassee.svg`, `lpcassee.png` ; facettes plates en tons d'or, lumière en haut à gauche, sans contour, étincelles
   blanches dessus et dorées autour). /app : version finie dans tools/logo/gen_logos.py (variante LP), toutes tailles (512,
   192, maskable, apple-touch, favicon simplifié 16–32), en-tête (LOGO_MARK), écran d'ouverture, pépite des pépites
   (NUG_IC) ; garder φ (rectangle d'or) si possible ;
   2e référence de l'enseignant (20 h 46, image 123RF, inspiration seulement, ne rien copier) : bloc trapu anguleux à
   GRANDES facettes (peu nombreuses), dégradés doux orange → jaune et bandes de reflet claires ondulées dans les facettes,
   étincelles en étoile à rayons fins (starburst) posées sur les arêtes ; tons chauds (orange #F59E0B → jaune #FFD84D) ;
   **RÉFÉRENCE VALIDÉE (29.11, 20 h 53) : `pepite2/ref6.svg` pour le logo ET pour la pépite partout** (ref4 trapue écartée) : `pepite2/ref6.svg` (plate + spirale, boîte 324 × 200,2 = rectangle d'or φ ; la spirale y est étirée de 10 % : à retracer non déformée) — choix final de l'enseignant à confirmer le 30.11** ; garder la spirale (« secret du logo ») et recaler LOGO_PHI / la question curieuse « logo » sur le nouveau dessin ;
   reflets plus francs ; avant le gel du 20.12. **FAIT 30.11 sur `agent/app` (non fusionné)** : variante R6 (gen_logos.py R6), φ et spirale vrais (spirale d'or du rectangle 324 × 200,24, non déformée), toutes tailles, en-tête, ouverture, NUG_IC, question « logo » ; planche `5min2maths-presentation/controle/logo_ref6/index.html` ; fond crème validé ; ² remis (30.11, demande de l'enseignant) : exposant brun en haut à droite (appliqué), or / bleu proposés sur la planche ; favicon sans ² (illisible à 16 px) ; en-tête et NUG_IC sans ² (archive/app_logo_ref6_30-11.md). Autocollants : ABANDONNÉS pour le moment (29.11 soir ; maquettes gardées dans 5min2maths-presentation/autocollants/).
1. **30.11** : captures Équations 1 et 2 VALIDÉES par l'enseignant (planche `5min2maths-presentation/controle/equations_11e/index.html`) ; planche figures à voir ; puis UNE publication le soir.
2. **[FAIT 30.11]** /entretien poids des classes : la 10e charge +34 Ko de contenu 11e / 1re → ranger dans les bons paquets, puis
   redescendre les plafonds de `tests/poids.html` (10e 1435, 11e 1420, 1re 1495, MP 1870, FR 2140 ; nouvel élève < 690).
3. **[FAIT 30.11, /app]** présentations : 62 captures refaites sur master (logo R6, « ▶ Ma récolte du jour », slogan, compétences CO
   par grand thème), couverture resserrée (slogan en 34 pt : débordait sur 2 pages), texte CO « référentiel du cycle, par grand
   thème », légende Chercheurs d'or (Florence Nightingale) ; PDF 36 p. et 33 p. (suisse) recompilés, copiés dans Dropbox ; anciens
   dans `archives/` (PDF *_29-11, captures_30-11_avant). À CONTRÔLER par l'enseignant.
4. volcone N2 (75 % d'échec, 40 s en médiane) : revoir après publication.
4 ter. Ouverture à la classe pilote (janvier) : dire en classe de toucher « J'aide » (stats seulement avec accord depuis le 24.11 ; aucun jour reçu depuis, normal).
4 bis. [non reproduit le 30.11, 11 passages] /entretien : `tests/parcours.html#section=faibles27` échoue au hasard (1 fois sur 3 le 29.11 au soir, passe seule) : rendre déterministe.
5. Non fusionné, à valider : mine « Creuser encore » (`agent/app3`, captures `…/wt/app3/tests/_shots/app/mine/voir_mine.html`).
6. **[FAIT 30.11, branche `agent/contenu`, non fusionné]** `/contenu faibles` : exemples résolus en 3 paliers (validé 28.11).
   Rapport `archive/contenu_exemples_30-11.md`, planche `5min2maths-presentation/controle/exemples_resolus/index.html`,
   test `parcours#section=exemples30`. Simulation (20 graines) : +35 s par question concernée ; très faibles 1er essai
   +4 à +9 pts, séances sans réussite −3 à −15 pts — **gain entièrement dû à l'effet supposé** (sans lui : seule la durée).
   **À décider** : (a) automatique pour `struggling` seul plutôt que `weak4` (recommandé : les moyens paient +22–28 s/séance
   pour rien ; `Engine.EX_STRUG = true`) ; (b) plafond 2 ou 1 exemple auto par séance ; (c) réussite après « Voir un
   exemple » comptée normalement ? ; (d) palier 2 via `q.guide` (aujourd'hui possible pour 29–37 % des questions).
   Puis : « prêt pour le test » 10e et 9e ; « prêt pour le test » 10e et 9e ;
   autres notions 11e « une technique par niveau » chapitre par chapitre avant chaque test de la classe pilote ;
   Jour J = plan d'études pour la 1re Collège.

## Publié le 28.11 à 17 h 20 (commit 3a8eba5, publication unique du jour)

Écran d'ouverture animé + slogan « carrément » ; pépites seul score, carte « Mon niveau » (Mathélo visible) et « Ton niveau
monte ! » ; animations (pépite qui s'envole, bilan, pépite polie, filon, barre) + étincelles aux grands moments ; mini-pépite
à la place de 🟡 ; portes en couleur ; figures (105 formes ajoutées, figures superficielles retirées) ; grand problème de la
semaine (grands problèmes seulement, aide aux faibles ; 11e 33 formes, 1re Collège 26) ; +20 questions curieuses, +15
histoires ; audit de niveau 10e (61 notions) et « nickel » 10e ch. 7, 8, 9 ; test de préparation de 9e (litt9) ;
présentations ; commentaires des testeurs ; tests regroupés (95 pages), scripts fiables. Non publié : la mine « Creuser
encore » (branche agent/app3, à valider). Plafonds de poids relevés (voir point 0 de la file).

## En cours

- **Univers Pépite²** : accueil fait (27.11, `pepite_accueil.md`) ; écrans et présentations / PDF en cours (agents du
  28.11, branches `agent/pepite-ecrans` et `agent/pepite-presentations`) ; captures à montrer avant publication.
- **Ménage** (28.11) : rapports archivés ✓, ce fichier ✓ ; tests regroupés par thème ✓ (branche `agent/entretien`, à fusionner :
  180 → 95 pages, sections dans `tests/lot.js`, doc `tests.md`, bilan `archive/entretien_tests_28-11.md`). Aperçus et
  contrôles déjà cassés AVANT la fusion, jamais vus (« ERR » n'était pas lu comme un échec) : `home_nav` (clic sur un
  bouton absent), fin de `free` (bouton de séance absent), aperçus `act_ch11b_vue`, `act_ch11c_vue`, `act_manip_vue`,
  `free_vue`, `eq1c_vue`, `no11_vue`, `code`, `cmt`, `lesson`, `domaine` : à réparer ou à supprimer (`/entretien`).
- **Audit des figures** (demande du 28.11, `/contenu figures`, rapport `archive/contenu_figures_28-11.md`) : 105 formes
  reçoivent une figure dans 17 notions (11e : airepyr, volmanq, volcomp, volcone, thales, thalesrec, cercthales, angles,
  pythrec, probeq2 ; 1re : euclide, exactes, geocomb, droitesrem, trigo, trigexact ; 9e : volpave), branche
  `agent/contenu`, à fusionner après contrôle des captures (`tests/_shots/contenu/figures/`). Reste (par fréquence) :
  repère de pythrec 2, rectangles cotés (sysprob, sys2, ineq2, ratden), simil, cylindre donné par son diamètre
  (airelat, volmanq 4), disque / secteur (10e), voldecomp ; puis 2e–4e Collège et MP. À décider : figures qui feraient
  la mise en équation (eq2 4, idrem 4) ou trancheraient la question (pythrec 1–2, paraboles).
- **Élagage des figures superficielles** (demande du 28.11, `/contenu figures`, rapport `archive/contenu_elagage_28-11.md`,
  branche `agent/contenu2`, à fusionner après contrôle des captures `tests/_shots/contenu/elagage/`) : 57 couples
  notion × niveau × figure retirés (128 sites) — balances, objets alignés, barres de %, trajets, « ×k », bâtons et urnes
  qui répètent l'énoncé, paraboles / hyperboles / tangentes / sinus qui donnaient la réponse, mise en équation
  (probeq2), cercle trigo sur des conversions ; fonctions `balance`, `items`, `blocks`, `sciScale`, `road`, `barChart`
  supprimées. Décisions de l'enseignant sur les 11 cas (28.11, appliquées) : retirés aussi la droite graduée de
  « Calcule (−1) + 7 », le pavé de solides 1 (compter les faces), les arbres de denombr 1 (énoncés sans renvoi à
  l'arbre ; pas à pas réécrit), polyreg 2 (`FIG.polyTri` supprimé), fref « x² ≤ 9 » ; gardés : carré aire → côté,
  cercle trigo des valeurs exactes, tableau de signes, repère de sys3, plongeuse, figures des leçons.

- **Grand problème de la semaine** (décision du 28.11, `/contenu`, rapport `archive/contenu_probleme_28-11.md`, branche
  `agent/contenu3`, à fusionner) : le problème est un code fixe tiré parmi les **grands** (≥ 4 parties, en situation,
  au programme : `Engine.probKind`) ; repli explicite `weeklyPick.g` : chapitre en classe (grand → riche 3 p. → court),
  puis reste de l'année (idem), puis reprises (grand → court) ; jamais deux fois le même problème (forme déjà donnée = autres
  nombres). Élève faible : même problème + aide (`Engine.weeklyAid` : plan, « Coup de pouce » par partie, 4 essais) ;
  simulation : parties justes 73–80 % (avant 58–62 %), mais 18–21 min (avant 12). 4 grands problèmes de 11e ajoutés
  (silo, piscine, bonbons, taxi). **Inventaire : aucune classe n'a 35 grands problèmes de l'année** (11e 15, 1re
  Collège 11, MP 1re 22, 2e Collège 33 ; MP 3e–4e 0, 4e Collège / 1re FR / Tle 1, 3e Collège 2) : contenu à écrire.
  **API « Creuser encore » pour `/app mine`** : `Engine.digOpen(state)`, `Engine.digMore(state, n)` →
  `[{ code, id, kind: "semaine"|"chapitre", week?, done?, label, parts, minutes }]`, `Engine.digQuestion(state, code)`,
  `Engine.digNote(state, code)` ; pépites ordinaires, jamais `YP.weekly` ; historique `state.weeklyHist` (sauvegarde :
  champ `wh`). `src/app.js` : séance weekly = `Engine.weeklyQuestion`, `renderProblem` affiche `q.aid` et respecte
  `q.maxTries` (styles `.aid`, `.aid-plan` à faire par /app ; « Refaire » après le problème de la semaine à revoir).
  Nouvelle page de thème `tests/probleme_semaine.html` (à intégrer au regroupement de `/entretien tests`).
  À décider : 4 ou 3 essais pour les faibles (durée) ; chapitre en classe sans grand → riche du chapitre
  (choix actuel) ou grand d'un autre chapitre ; ordre d'écriture des grands problèmes manquants.

- **Audit de niveau 10e terminé** (28.11, `/contenu niveau 10e`, rapport `archive/contenu_niveau10_28-11.md`, branche
  `agent/contenu5`, à fusionner) : 61 notions de l'année, toutes auditées (`niveau_910.md` § 3, registre `niveau.json`).
  30 nouvelles : 9 au niveau, 12 remontées (**UP10** : niveau 1 des reprises de 9e → 2, decadd / reladd / prop → 3), 5 corrigées
  (13 formes de 10e : fractions négatives, aires avec disque, pyramide, substitution avec relatifs, deux simples
  distributivités ; double distributivité et formule du rectangle écartées), 2 hors programme retirées de l'année (dec10,
  proptab), 2 à valider (arith, premiers). **Défaut du moteur corrigé** : la mémoire des ctx ne retenait que les questions
  à ctx → 1 ou 2 formes à ctx parmi des formes sans ctx presque plus tirées (42 couples notion × niveau, toutes classes).
  Contrôle `tests/parcours.html#section=niv10`. Ordre proposé pour le « nickel » 10e : ch. 6 Puissances et racines, 7 Calcul
  littéral, 9 Équations, 8 Pythagore, 10 Proportionnalité, 11 Fonctions, 4 3D, puis reprises 3, 1, 2 et courts 5, 12–14.

- **« Nickel » 10e, ch. 7 Calcul littéral** (28.11, `/contenu`, rapport `archive/contenu_nickel10_ch7_28-11.md`, branche
  `agent/contenu7`, à fusionner) : liste de contrôle de `chantier_11e.md` sur litelab, valnum, reduire, monomes, distrib,
  litconv : + 8 formes de 10e et 2 défis (programme de calcul, allée), trapèze et « n + 1 » écartés, « Développer » sans
  double distributivité en 10e (exemple, indice, rappel, leçon active), **sujet de préparation de 10e = `RICH.litt10`**
  (5 exercices modelés sur le MER 10e, 5 raisonnements ; avant, la 10e recevait la banque de 11e). `riche.js` (fin,
  `richChapter`) touché : à fusionner avec la branche de l'autre agent /contenu. Contrôle à faire : un sujet de 10e imprimé
  et relu ; la 9e (9C10) tire encore la banque de 11e (à traiter au « nickel » 9e). Prochain : ch. 9 Équations (ou ch. 6
  après décisions).

- **« Nickel » 10e, ch. 8 Pythagore** (28.11, `/contenu`, rapport `archive/contenu_nickel10_ch8_28-11.md`, branche
  `agent/contenu9`, à fusionner) : pyth et pythfig ; + 11 formes de 10e et 2 défis (MER 10e GM62–GM70 : échelle sous la
  fenêtre, tyrolienne, rampe, hauteur issue de l'angle droit, jogging, losange, trapèze rectangle, armoire, chalet,
  hexagone, antenne) ; **racines en √n en 10e partout** (corrigés et étapes des formes de 11e écrivaient « 2√34 »,
  `racine10`, engine.js) ; rappel, indice et leçon active de 10e sans a√b ni réciproque ; **sujet de préparation de 10e =
  `RICH.pyth10`** (6 exercices, 4 raisonnements ; avant : banque de 11e avec réciproque). Blocs séparés en fin de
  `variantes.js` et de `riche_10.js` (l'agent du ch. 9 écrit aux mêmes fichiers). Contrôle à faire : un sujet de 10e imprimé.
- **« Nickel » 10e, ch. 9 Équations + correctif 9e** (28.11, `/contenu`, rapport `archive/contenu_nickel10_ch9_28-11.md`,
  branche `agent/contenu8`, à fusionner) : eqverif, eq1, eqfrac, probeq : + 13 formes de 10e et 2 défis modelés sur le MER
  10e (« − » devant une parenthèse, équations impossibles et indéterminées, x² qui s'annulent, vérifier, têtes et pattes,
  angles, âges, billets, troupeau, coffre, partage), rappel eq1 de 10e (TXT_CO) ; **sujet de préparation de 10e =
  `RICH.eq10`** (avant : `RICH.eq1c` de 1re Collège, avec le 2e degré) ; **sujet de 9e (9C10) = `RICH.litt9`** (avant :
  `RICH.litt11`). Contrôle : `tests/parcours.html#section=nickel10_ch9`. Chapitres de 10e qui tirent encore une banque
  d'une autre classe : 10C05 (prop11), 10C06 (no1c), 10C11 (fct11) [10C08 Pythagore : fait, pyth10]. Contrôle à faire : un sujet de 10e
  « Équations » et un de 9e « Calcul littéral » imprimés et relus.

## À décider
- **DÉCIDÉ le 30.11 soir (l'enseignant valide toutes les recommandations)** : Angles : tangente retirée, réciproque « parallèles ? » au niveau 3 seulement ; Thalès : semblables dans Thalès, oui / non suffit, ombre au dixième ; Systèmes : + « lis la solution sur le graphique » (niveau 1), problèmes de 1re au niveau 3 seulement ; Fonctions : x³, a/x, √x pour tous, niveau 3 OK ; Transformations : similitude pour tous, fractions OK, sténopé niveau 3 seulement, ligne isométries (9ES5.01) retirée du Jour J de 11e ; Probabilités : « sachant que » et tableaux en % au niveau 3, réponses en % acceptées, pas de trois ensembles ; Équations : touche ∛, U = RI au niveau 1, « aucune / tous / x = 0 » à partir du niveau 2 ; factor : trinôme à partir du niveau 2 ; demoalg « vu » en 1re, libellé « Prouver » en 11e ; test complet ≈ 15 min (24 questions au plus) ; maîtrise : règle inchangée jusqu'aux données réelles ; réussite après « Voir un exemple » comptée, mais pas pour le 6 ; 3 essais pour les faibles ; figures qui font la mise en équation (eq2 4, idrem 4) ou tranchent (pythrec 1–2, paraboles) retirées ; 10e : réciproque de Pythagore exclue, formes de 11e retirées de la 10e (distance dans un repère, carré inscrit, x² = 8), défis robinets / peintres (1/a + 1/b) en 11e seulement, défis du ch. 7 qui résolvent une équation retirés, arith et premiers gardés, dec10 et proptab retirés, vitesse moyenne sur deux trajets écartée ; pente par deux points, racenc 2, puiss 3, monomes 3 (« LS » au plan) pas servis en 10e (pas de section dans l'app).
  **Appliqué par /contenu (30.11 soir, branche agent/contenu, rapport `archive/contenu_decisions_30-11.md`)** : FAIT Angles
  (tangente retirée de la 11e : formes, défis, sujet ; 11ES2.04 sans question ; 4 formes de cercle de Thalès ; « parallèles ? »
  N3) ; FAIT Systèmes (« lis la solution sur le graphique » N1 ; courant, concentration, trains, chiffres N3 seulement en 11e) ;
  FAIT Transformations (sténopé N3 vérifié ; 9ES5.01 hors du Jour J de 11e) ; FAIT eq1 (« aucune / tous / x = 0 » dès N2) ;
  FAIT factor (trinôme dès N2) ; FAIT demoalg (« Prouver » en 11e ; « vu » en 1re déjà en place, verrouillé par un test) ;
  FAIT test complet (24 questions au plus ; FT_SEC = 70 s inchangé, donc ≈ 28 min affichées : à trancher) ; FAIT figures
  (déjà absentes ; contrôle permanent `questions.html#figs_travail_eleve`) ; FAIT 10e (HORS_CO[10] ; défis de 10e programme / allée
  sans partie « résoudre » ; reduire n'a plus de défi en 10e, eqfrac seulement « partage » : défis de 10e sans équation à écrire ?). Restent à la session
  principale : touche ∛, % en probabilités, 3 essais, « Voir un exemple ».

- **Dépôt public (30.11 soir)** : noms d'établissement et de classe, dates de tests retirés des fichiers suivis (d232d4c) ; contrôle permanent dans tools/test_nom.py. L'HISTORIQUE git déjà publié les contient encore : DÉCIDÉ (30.11) on le laisse tant qu'on reste sur 5min2maths.github.io ; au passage au domaine propre : NOUVEAU dépôt à un seul commit (pas de réécriture), ancien dépôt supprimé ou réduit à une redirection, progression des testeurs transférée (stockage lié à l'adresse) ; nom du domaine à confirmer (pepite-carre.ch ou pepiteaucarre.ch).

- **Équations 1 de 11e (29.11)** : (1) racine cubique (boule) sans touche ∛ : consigne « (A)^(1/3) » ; ajouter ∛ au pavé (/app) ?
  (2) formules d'une opération (U = RI → I) gardées au niveau 1 de 11e (FA284 est de ce niveau) ? (3) « aucune / tous / x = 0 »
  dans eq1 dès le niveau 1 (FA253–FA255) : d'accord ? (4) à recouper avec le dossier de la classe pilote « Équations » quand il existera.

- **Factorisation / Jour J (29.11)** : (1) trinôme dès le niveau 1 de factor (x² + 5x + 6, petits nombres positifs) :
  gardé, ou à partir du niveau 2 seulement ? (2) demoalg en 11e : statut « vu » en 1re Collège (reprise du CO), au lieu de
  « à venir » : d'accord ? Libellé « Démontrer en algèbre » ou « Prouver » en 11e ? (3) Test complet du chapitre entier
  ≈ 20 min (30 compétences) : garder une question par compétence, ou limiter à ≈ 15 min (24 questions) ? (4) Autres notions
  de 11e encore « une technique par niveau » (non modifiées) : idrem (calcul mental, compléter : N3), proba (sans remise,
  « au moins un » : N3), denombr (combinaisons : N3), eq2disc (Viète, paramètre : N3), thalesrec (contraposée N2,
  prouver-calculer N3), pctvar (TVA : N3) ; le test complet les couvre déjà (une ligne par niveau).

- **Maîtrise (29.11)** : règle « 3 réussites / 2 jours / niveau ≥ 2 / pas d'échec dans les 3 dernières » gardée telle quelle ?
  Les élèves faibles simulés n'ont presque plus de notion verte en 4 semaines (0,3 à 2) : afficher « 2 réussites sur 3 »
  (`Engine.masteryGap` prêt), ou 2 réussites, ou « pas d'échec » sur les 2 dernières ?

- **10e ch. 8 (28.11)** : réciproque exclue (plan) alors que les MER 10e la travaillent (GM53–GM61) : d'accord ? ; formes de 11e
  gardées en 10e : distance dans un repère, carré inscrit dans un cercle, triangle rectangle isocèle (x² = 8) ?
- **10e ch. 9 (28.11)** : défis eqfrac « robinets, peintres, imprimantes » (1/a + 1/b) gardés en 10e ou réservés à la 11e ?
- **10e ch. 7 (28.11)** : défis de calcul littéral qui font résoudre une équation simple (« x pour un périmètre de 38 cm ») avant le
  chapitre 9 : gardés ? ; monomes N3 « quotient » en 10e LS ?
- **10e (28.11)** : arith, premiers (« CT » au plan, travaillés dans les MER 10e) gardés ou retirés de l'année ? ; dec10 et
  proptab retirés de l'année : d'accord ? ; decadd, reladd, prop au niveau 3 dès le niveau 1 (révision) ou retirés de
  l'année ? ; restent du 25.11 : vitesse moyenne sur deux trajets écartée, affine 2 (pente par deux points, parallèle),
  racenc 2, puiss 3, monomes 3 en 10e LS ?

## Calendrier (décision du 28.11 soir)

**Ouverture aux élèves (même testeurs-élèves) en janvier 2027**, après les vacances de Noël ; décembre et les vacances =
finalisation ; discussion avec la direction d'ici là. Les échéances « avant l'ouverture à la classe pilote » (domaine
pepite-carre.ch, deux dépôts, confidentialité / données) deviennent « avant l'ouverture de janvier 2027 ».
Idem pour le basculement vers Infomaniak (domaine, éventuel hébergement suisse) : pas urgent, à faire calmement
d'ici l'ouverture (ou après, l'hébergement pouvant changer sans changer d'adresse une fois le domaine en place).

## Ligne d'arrivée : ouverture de janvier 2027 (validé le 28.11)

**Gel des nouveautés le dimanche 20.12.2026.** Après cette date : plus aucune fonctionnalité nouvelle ; seulement des
corrections, des tests, et la préparation de l'ouverture (domaine, dépôts, confidentialité, direction). Toute proposition
de nouveauté après le gel → liste « après l'ouverture ».

**Critères d'ouverture** (tous cochés avant d'ouvrir ; à revoir au bilan hebdomadaire) :
- [ ] Contenu : zéro erreur signalée par le robot et les élèves Claude pendant 7 jours consécutifs (corrigés juste,
      énoncés vraisemblables, aucune formule en TeX brut).
- [ ] Jour J : couvre tout le plan d'études des chapitres de janvier–février de la classe pilote (Calcul littéral 2, Équations 1
      et 2) et de la 1re Collège ; rotation des 8 compétences + test complet du chapitre en place.
- [ ] Niveau : notions de 11e et 1re Collège au niveau du plan d'études (audit), contrôlées par l'enseignant.
- [x] Poids : premier chargement revenu sous les plafonds du 28.11 matin (contenu propre à une classe découpé) — FAIT le 02.12 (/entretien) ; 11e : objectif relevé à ≈ 1'410 Ko (décision de l'enseignant du 02.12 : les formes « prêt pour le test » de 11e servent dès la 1re séance).
      02.12 : découpé ; 1re, MP, France, nouvel élève sous les plafonds ; 11e 1404 Ko (plafond 1355).
- [ ] Séance : vraiment ≈ 5 minutes (mesure élèves Claude), aucun blocage (sorties, pavé, boutons).
- [ ] Tests : suite complète verte, sans page « muette » (pages cassées réparées ou supprimées).
- [ ] Données : page de confidentialité relue par l'enseignant ; statistiques et commentaires conformes (Google ou
      remplaçant) ; dépôt public réduit à l'app (deux dépôts).
- [ ] Adresse : domaine définitif en place (pepite-carre.ch) avant l'arrivée des élèves.
- [ ] Direction : accord obtenu (et demande d'activité accessoire faite).

 — phase « resserrer », règle : challenger plutôt qu'enrichir)

1. **`/entretien poids`** : contenu propre à une classe chargé par tous (+50 Ko au 1er chargement le 28.11) → segments de
   classe ; redescendre les plafonds de tests/poids.html au niveau du 28.11 matin.
2. **11e : factorisation** (niveaux = difficulté, techniques mélangées ; « quelle méthode ? ») **et Jour J complet**
   (8 lignes en rotation + « test complet du chapitre » ; Calcul littéral : preuve, 2 sous-groupes CL1 / CL2, ordre du cours).
3. **Contrôles de l'enseignant** (contenus « nickel » 11e, 1C, 10e ch. 7–9 ; sujets de 9e et 10e) et **pages de test cassées**
   (home_nav, fin de free, aperçus act_*_vue, code, cmt, lesson, domaine : réparer ou supprimer).
4. « Nickel » 11e Équations 1 et 2 (avant mi-janvier) ; puis 1re Collège.
5. Ralenti : « nickel » 9e–10e (pas d'élèves de 9e–10e sur l'app pour l'instant).

**En réserve (pas avant des données réelles de la classe pilote)** : mine « Creuser encore » (branche agent/app3, prête, non
fusionnée) ; exemples résolus pour les élèves en difficulté (allonge la séance).

## À faire
- **/entretien (30.11 soir)** : l'empreinte de `tools/poids.py ordre` ne contrôle que les questions, pas les sujets de préparation (RICH) : le paquet « 11s » du matin retirait pr10 / pct10 à la 10e sans échec. Ajouter à l'empreinte `richChapter(ids, profil)` pour chaque chapitre du catalogue de la classe. Corrigé à la main : riche_11c.js au paquet commun, sa fin (EVACOM, FCT11, TRF11) en morceau « 11o » (11e seule).
- **/entretien (30.11)** : « navigateur sorti sans résultat » intermittent (parcours, même une petite section, même à la reprise seule ; jamais en lancement direct de chromium hors run_tests.sh) : chercher la cause dans `un()` (pid du wrapper snap ? sortie lue trop tôt ?). parcours découpé par section (<meta name="suite">) en attendant. Aussi : paquet « 11e seule » (formes 11e chargées pour rien en 1re, MP, FR : ~23 Ko).

Ordre (28.11, 2 agents au plus) : fait : figures, élagage, tests regroupés, grand problème (moteur) ;
puis `/app animations` (en cours) et `/contenu curieux et histoire` (fait, `agent/contenu4` à fusionner) ; puis `/app mine` (API digMore) ;
puis `/contenu niveau 10e` (fait 28.11, `agent/contenu5` à fusionner) et le « nickel » 9e et 10e chapitre par chapitre (comme le chantier 11e ; ordre 10e dans « En cours ») ;
puis deux dépôts GitHub (+ domaine pepite-carre.ch, avant l'ouverture à la classe pilote).
- **`/entretien` vitesse des tests** (après le regroupement, mesurer d'abord) : un seul navigateur qui enchaîne les pages
  (au lieu d'un Chromium par page, 1–3 s perdues chacune) ; puis 2 pages en parallèle quand aucun agent ne tourne (PC :
  2 navigateurs au plus) ; tirages réduits le jour, complets la nuit. Cible : suite rapide 1–2 min avant publication
  (la suite complète tourne la nuit, sa durée gêne peu).
- **`/contenu curieux et histoire`** (fait 28.11, branche `agent/contenu4`, à fusionner ; rapport
  `archive/contenu_curieux_histoire_28-11.md`) : +20 questions curieuses (78 → 98 : 9 en 11e, 8 en 1re Collège, 3 en
  2e Collège) et +15 histoires (55 → 70 : 6 en 11e, 6 en 1C, 3 en 2C), sources par récit dans le rapport : **relecture de
  l'exactitude des faits par l'enseignant**. MP en suspens : les sujets MP 2e remplacés par des sujets 11e / 1C.
  Liés au programme de l'année : curieux 11e 6 → 16, 1C 0 → 8, 2C 1 → 4 ; histoires 11e 19 → 25, 1C 6 → 14, 2C 4 → 7
  (sonde corrigée : elle comptait toutes les histoires comme pour un 9e). Reste : 1C grandeurs (`exactes`), 3e–4e Collège.
- **`/app animations`** (validé 28.11, n° 1 à 5) : FAIT sur `agent/app2`, **GIF à valider** par l'enseignant
  (`tests/_shots/app/animations/*.gif`, régénérer : `tests/_gif_animations.py`), puis fusion. Pépite « +N » qui s'envole
  de la réponse (0,7 s, plus grosse depuis le retour du 28.11), pépites qui défilent au bilan (0,6 s), éclat doré sur « Polie » (0,45 s), flamme du filon qui
  grossit (bilan + en-tête, 0,45 s), barre de séance qui glisse (0,45 s) ; rien en mouvement réduit, rien ne bloque.
  Avec : emoji 🟡 remplacé partout par une mini-pépite dessinée (`NUG_IC`, src/curriculum.js ; captures
  `icone_avant_apres_*.png`). GIF validés (28.11) ; puis gerbe de symboles (burst) remplacée par des étincelles dorées ✦,
  réservées aux grands moments (nouveau grade, badge, niveau qui monte), plus aucune à chaque bonne réponse. Rapport :
  `tools/archive/app_animations_28-11.md`.

0. **GitHub : deux dépôts** (décision du 28.11, APRÈS la fusion des branches Pépite²) : dépôt privé `5min2maths-dev`
   (tout : sources, tests, tools, historique complet) ; dépôt public `5min2maths.github.io` réduit à l'app publiée
   (`docs/`), historique neuf (les rapports, qui citent les écoles et classes, ne doivent plus être lisibles) ;
   `tools/publier.sh` pousse les sources au privé et docs/ au public ; adresse inchangée. Vérifier le dépôt privé complet
   AVANT de réécrire le public (opération irréversible). Retirer les `__pycache__` suivis.

1. Commentaires des testeurs restants : l'icône de pépite en grand au lancement, avec « Deviens une pépite en maths » en dessous
   et dans un cercle, pas dans un carré bleu (2 commentaires du 27–28.11) ; « Je prépare une évaluation » : une liste à cocher,
   est-ce le bon choix ? Les traiter après la fusion de Pépite² écrans.
2. Revue quotidienne du 28.11, n° 2 (France) : `rel` en 4e porte le titre « multiplier, diviser, priorités », mais le
   positionnement y pose une addition (température) ; il faut retirer cette variante de la notion en France (elle relève de reladd).
3. Robot : 68 réponses exactes non vérifiées (onglet Robot du suivi).
4. `ref_formes.js` (décision n° 22 du 26.11, faite en partie) : il reste les tables de formes pour Collège 2e–4e, France
   6e–5e et lycée, et les notions sans étiquette ctx (`diagr`, `airelat`, `agrand`, `premiers`, `prop`, `symetries`,
   `rotation`, `optim` n. 1, `eqverif`).

## Décisions de l'enseignant

- **28.11 : +20 questions curieuses et +15 histoires validées** par l'enseignant (relecture des histoires faite).

- **28.11 : MP en suspens** (« pas public cible ») : plus de travail ciblé MP (contenu, grands problèmes, curieux,
  histoires, audits) ; l'existant reste. Grand problème : 4 essais pour les faibles (gardé) ; chapitre en classe sans grand
  problème → problème riche du chapitre (gardé) ; grands problèmes à écrire : 11e et 1re Collège d'abord (4e partie
  ajoutée aux problèmes riches existants), puis 10e, 9e, 2e–4e Collège.

- **28.11 : figures** — lot de /contenu figures validé (105 formes, 17 notions). Pas de figure là où elle ferait le travail
  de l'élève (mise en équation eq2 4 / idrem 4, réciproque de Pythagore pythrec 1–2, paraboles) : « parfois c'est à l'élève de la faire » ; piste : indice ou étape « Fais un croquis à main levée ».
  Diagonales du cube : d (face) rouge, D (cube) verte en pointillés. Petits chevauchements à reprendre : « r = 3 » du cube
  percé et de la glace (volcomp).

- **28.11 : pépites = seul score à poursuivre** (commentaire « deux monnaies, l'élève ne sait plus laquelle poursuivre »).
  Le Mathélo devient un indicateur de niveau : retiré de l'accueil, de l'en-tête et du bilan ; visible seulement dans
  « Mon trésor », dans une carte « Mon niveau » (jauge, palier en mots, nombre en petit, évolution sur plusieurs semaines).
  Le moteur n'est pas modifié. En cours sur la branche `agent/pepite-ecrans`.

- **28.11 : grand problème de la semaine** (« pas toujours si grand, un seul = rubrique faiblarde ») : (1) tiré seulement
  parmi les problèmes riches (≥ 4 parties, vrai contexte, figure si utile, 10–15 min, niveau évaluation) ; élève faible :
  même problème avec plus d'aide (pas à pas, indices) plutôt que raccourci (remplace pour ce problème la n° 24 du 26.11) ;
  (2) « Creuser encore » dans la mine une fois le problème fait : problèmes des semaines passées et autres problèmes des
  chapitres récents, pépites normales (plafond du jour), bonus +30 seulement pour celui de la semaine ; facultatif, hors
  séance. À faire : `/contenu` (sélection) puis `/app` (écran de la mine), après la fusion des branches Pépite².

- **28.11 : adresse** — passer de 5min2maths à pepiteaucarre : pas urgent, on attend. Plan retenu quand ce sera le moment :
  un seul déménagement, directement vers le domaine `pepiteaucarre.ch` (branché d'abord sur GitHub Pages, puis hébergement
  suisse sans changer d'adresse), avec une page de transfert de la progression (stockage lié à l'adresse : sinon les
  testeurs repartent de zéro). Jamais par `pepiteaucarre.github.io` (deux déménagements).
  Précision de l'enseignant : pas encore d'élèves (seulement ses appareils et quelques testeurs) → pas de page de transfert
  nécessaire SI c'est fait AVANT l'ouverture à la classe pilote (échéance), avec la séparation en deux dépôts ; l'enseignant réserve
  `pepiteaucarre.ch` (recommandé) ou on passe par github.io.
  Infomaniak (vérifié le 28.11) : domaine seul suffit (1 adresse mail gratuite incluse, alias et redirections illimités) ;
  « Domain Plus » inutile. Hébergement : GitHub Pages d'abord (domaine branché), hébergement suisse plus tard sans
  changer d'adresse. Priorité « données en Suisse » le jour des écoles : statistiques et commentaires (Google Apps Script)
  avant l'hébergement de l'app (la progression reste sur l'appareil).

### Avant le 28.11

Toutes les décisions des 26 et 27.11 sont prises et appliquées : `archive/decisions_26-11.md` (19 points) et
`archive/a_decider_26-11.md` (33 points, avec les décisions du 27.11). Rien n'est en attente.
Décisions durables : PEE 2026 pour toutes les années MP ; automatismes de fin de primaire pour les 9e en grande difficulté ;
consolidation jusqu'à fin 2026 (pas de diffusion large) ; page légale plus tard ; l'adresse ne change pas avant le
déménagement.

## Fait le 28.11 (à publier)

- Présentations (`/app présentations`, branche `agent/app`, `archive/app_presentations_28-11.md`) : #decouvrir, #parents,
  #enseignants alignés sur « pépites = seul score, niveau en mots dans Mon trésor » ; PDF complet (36 p.) et suisse
  (33 p., version Suisse romande seule faite) : captures de l'app actuelle, page « Pépites et niveau », bonus +30.
- Tests (`/entretien tests`, branche `agent/entretien`) : 180 → 95 pages par thème, aucune vérification perdue ;
  `run_tests.sh` : codes de retour 0 / 1 / 2 (verrou occupé = échec), `grep -a` (un résultat vu comme binaire masquait
  un échec), durée de chaque page ; `publier.sh` : commit AVANT les tests, push seulement si vert ET arbre inchangé.

- Commentaires : figures pour polyreg 2 (somme des angles, découpage en triangles) et racprop 4 (cube : diagonales d et D) ;
  la batte et la balle à des prix réalistes ; la douche « débite … litres d'eau par minute » ; problème de la semaine
  +10 → +30 pépites (règle affichée dans Mes progrès) ; formules de « Les bases : … » composées dans « Je prépare une évaluation ».
- Revue quotidienne : maquette (citerne, aquarium, cuve à vin, à 1 : 20 ou 1 : 50, grandeurs réalistes) ; indice `rel` complété
  (produit et quotient).
- Robot : valeurs triviales exclues (morceaux 1, nbderive 2, trigfn 2) ; volcone 2 : pièges « c'est le rayon / la hauteur ».

## Où trouver quoi (`tools/`)

- **Niveau par classe** (priorité absolue) : `niveau_910.md`, `niveau_11.md`, `niveau_1c.md`, `niveau_2c.md`, `niveau_34c.md`,
  `niveau_mp12.md`, `niveau_mp34.md`, `chantier_11e.md`, `evacom.md`, `programme_3e_4e_college.md`.
- **France et autres systèmes** : `france.md`, `france_couverture.md`, `couverture_fr.md`, `seconde_fr.md`,
  `premiere_terminale_fr.md`, `referentiels_belgique.md`, `referentiels_luxembourg.md`, `referentiels_quebec.md`.
- **MP** : `couverture.md`, `ref_mp.md`.
- **Primaire** : `primaire.md`, `primaire_9e.md`.
- **Qualité du contenu** : `pieges.md`, `defis.md`, `retiens.md`, `trouve_erreur.md`, `calculatrice.md`, `manipulation.md`,
  `plan_pas_a_pas.md` (généré).
- **Garde-fous et tests** : `tests.md` (deux niveaux : rapide avant publication, complet la nuit), `recalcul.md`, `corrige_valeur.md`.
- **Écrans et technique** : `ecrans.md`, `ergonomie.md`, `chargement.md`, `poids.md`, `stockage.md`.
- **Nom et univers** : `nom_app.md`, `pepite.md`, `pepite_accueil.md`.
- **Propositions en réserve** : `parents.md`, `syntheses.md`, `confidentialite.md`.
- **Suivi quotidien** : `suivi/revues/AAAA-MM-JJ.md` (élèves Claude), `suivi/robot/resume.txt`, `suivi/tests_nuit/dernier.txt`,
  `commentaires_traites.txt`.

## Session principale 06.12 soir
- Minéraux v3 (agent/app 2c2e0e8) : seuils ★, turquoise et diamant à 30 semaines VALIDÉS par l'enseignant. Fusion après la publication du 06.12, publication avant le gel du 20.12 ; plafonds de poids 9–13 à relever à la fusion (+1–2 Ko gzip, signalé).
- 60 histoires fusionnées (175) ; 11 trésors (lots 3–4) ; explo, hc_contenu, enonces, poids verts.

## 08.12 soir — élèves faibles : décisions de l'enseignant (« oui à tout »)
- 0 VALIDÉ : corriger tests/_simulation_testeur.js (« Je ne sais pas » à 40 %, positionnement compris) — /contenu.
- 1 VALIDÉ : départ Mathélo plus bas si le positionnement finit à 0 ou 1 réussite (au plus départ −200 / −150) — /contenu (moteur).
- 3 VALIDÉ : retour en douceur après ≥ 3 jours sans séance (3 questions max, notions déjà réussies, niveau 1, sans leçon) ; message de retour qui commence par ce qui est gardé (pépites, « À polir ») — /contenu (moteur) + /app (texte).
- 5 VALIDÉ : afficher « automatisme acquis » à côté de « consolidée » — lot /app du 09.12.
- 4 (automatismes CM2 pour la 6e faible) : après l'ouverture suisse. 2 (« Je ne sais pas » à 20 %) : non pour l'instant.

## 08.12 nuit — idée de l'enseignant pour « La mine » (en réserve, après l'ouverture)
Carte de la mine qui se dessine petit à petit, à la manière des cartes en cases des jeux d'exploration (inspiration de genre, AUCUNE copie de style, couleurs ou icônes d'un jeu existant) : galerie = chapitre, salle = notion ; brouillard sur le non travaillé ; salle éclairée à la 1re réussite, couleur selon l'état (en cours, consolidée, automatisme acquis) ; symboles maison (trésor caché, filon, À polir) ; passages qui s'ouvrent avec les prérequis. SVG léger, 360 px, chargé avec les chapitres à la demande. À reprendre avec la branche agent/app3 (« La mine »).
Validé par l'enseignant le 08.12 au soir (« c'est tout validé ») pour « La mine », après l'ouverture : style pixel (police 5×7 dessinée par le code), sons 8 bits WebAudio coupés par défaut, gardien de galerie = test de préparation du chapitre (réveillé quand toutes les salles ≥ automatisme acquis, PV = questions, vaincu → porte suivante), salle-coffre des trésors cachés (emplacements vides « ??? »). Maquette v3 : ~/Projets/5min2maths-presentation/controle/mine_carte/index.html (v2.html = version néon).
Maquette v4 (08.12, 21 h 25) : même mécaniques dans l'univers Pépite² (carnet quadrillé, ardoise souterraine = thème sombre de l'app, filons dorés, pixel seulement pour % et messages) — crainte de l'enseignant de « changer complètement d'univers ». v3.html = version arcade néon. Choix à faire.
08.12, 21 h 40 — REVIREMENT de l'enseignant (« je veux me méfier du côté gaming… la solidité au niveau reste un leitmotiv, la gamification ne doit pas prendre le pas ») : PAS de sons (l'app n'en a aucun), pas de pixel, pas de gardien/combat/PV, pas de bouton « Creuser ». Garder seulement la découverte progressive de la carte (reflet du travail en séance). À la place du gardien : une GÉODE au bout de chaque galerie, ouverte quand toutes les notions du chapitre sont consolidées (niveau 2), cristal propre au chapitre dans « Mes géodes ». Maquette v5 = controle/mine_carte/index.html (v4/v3 conservées pour mémoire). Remplace la validation v3 ci-dessus.
08.12, 21 h 50 — v5 VALIDÉE par l'enseignant (« la maquette est top »). À construire après l'ouverture, avec « La mine ».

## 09.12 — session principale
- Point 13 du lot /app (« section de un cône ») : RÉGLÉ avant le lot (commit 543a9c4, générateur section3 de fr_act.js) ; le test de garde de 4b79fc4 reste.
- Clavier (6c29bd2) : sin⁻¹ … et « puissance » ne débordent plus (requête de conteneur sur la largeur du clavier, vérifié 300/280/260 px).
- DÉCISION (enseignant, 09.12) : structure unique chapitres → « Je sais… » → questions, 4 états (à découvrir, en cours, automatisme acquis, consolidé) ; un seul écran « Ma progression » (remplace carte de progression + Mes compétences), lié à Jour J (« Préparer mon évaluation », même grille de « Je sais… », résultats qui mettent à jour les états). File : /app Ma progression → /entretien chapitres à la demande France → /contenu faibles (0, 1, 3) → /app visualisations lot 8.
- Lot /app du 09.12 contrôlé par l'enseignant (« ok pour le reste ») : à publier ce soir avec le découpage.
