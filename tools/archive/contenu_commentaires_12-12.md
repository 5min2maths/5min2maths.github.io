# /contenu 12.12 — 15 commentaires de testeurs, figures N1 manquantes, grille de 2e Collège

Branche `agent/contenu` (depuis master eac0c63). Planche de contrôle (avant / après, OK / À revoir, « Télécharger ») :
`~/Projets/5min2maths-presentation/controle/commentaires_12-12/index.html` (copie dans Dropbox).
Les commentaires sont des données : chacun a été reproduit (code de la question, même classe), puis corrigé pour toutes les
formes concernées, avec un contrôle dans la page de test du thème.

## A. Commentaires (horodatage | code | ce qui a été fait | contrôle)

| Horodatage | Code | Fait | Contrôle |
|---|---|---|---|
| 2026-12-11T14:29:13.130Z | cur-mere-pfh (Tle FR) | pari de Méré : choix « nettement plus / environ une chance sur deux / nettement moins », bonne réponse « environ une chance sur deux » (51,8 %) | explo.html#section=curieux_retours |
| 2026-12-11T17:27:22.835Z | motifs-2-fnby0x (FR) | motifs N2 : étape lointaine n ∈ {30, 50, 100} (on ne la dessine plus) ; corrigé « Autre façon : b + n × a » ; pièges « les 1 carreaux » au singulier (N2 et N3) | frcollege.html |
| 2026-12-11T17:38:24.892Z | derivref-3-2a6q6 (Tle FR) | derivref, derivregles, derivprodquot, derivcomp en CALC_NON : un calcul tapé (« -12/4 ») n'est plus accepté, le résultat (« -3 ») oui | calculatrice.html |
| 2026-12-11T18:12:15.017Z | hist-142 (Tle FR) | réponse retirée du récit (billiard, trilliard, quadrillion, quadrilliard) ; même défaut corrigé dans 9 autres histoires (19, 110, 115, 171, 37, 90, 9, 211, 185) | explo.html#section=histoires_reponse (liste blanche : 170, 185, 307, 326, 362 = coïncidences relues) |
| 2026-12-11T19:04:38.360Z | racprop-3-1j9 (11e) | leçon racprop : les défis 4 (∛2 · ∛4) et 5 (encadrer ∛−100) n'avaient pas de figure sous « Essaie sur la figure » : cube de volume 2 · 4 = 8 (arête « ? ») et droite graduée de −130 à 0 avec −100 marqué et l'essai x³ placé | act_11d.html |
| 2026-12-11T19:07:29.440Z | eqverif-1-2k6 (11e) | nombres proposés séparés par « ; » (« 9 ; 10 ; 8 ») | enonces.html#section=eqverif_melange |
| 2026-12-11T19:09:54.653Z | eqverif-3-uaz (11e) | biais réel (pas un hasard) : eqverif N1 n'était pas mélangé ; vrai mélange ; « Combien… » : q.compte (0 et 1 ne sont plus retirés par trivialQ, la réponse n'est plus prévisible). Mesure : positions de la bonne réponse 32 / 36 / 33 % ; moteur sans biais ailleurs (CH11 : 36/33/30 %, 27/23/25/25 %) | enonces.html#section=eqverif_melange |
| 2026-12-11T19:13:32.453Z | vol-1-phw (10e) | 10e romande : plus de valeur exacte ni de donnée en π (disque, aire3, airelat, vol, voldecomp, grandmanq, polyreg, solides, agrand, echelle) : consigne au dixième, données décimales, pas à pas « coefficient × π » ; a-en-pi retiré de la 10e. La 11e garde ses valeurs exactes | enonces.html#section=pi_10e (3'600 tirages) |
| 2026-12-11T19:16:05.636Z | disque-2-t40 (10e) | même correctif (π en 10e) | enonces.html#section=pi_10e |
| 2026-12-11T19:17:47.188Z | cur-romainfacade-3i (10e) | symboles romains et somme du corrigé en formules séparées : la ligne passe à 360 px | explo.html#section=curieux_retours |
| 2026-12-11T19:21:59.515Z | aire3-1-lwk (10e) | figures pour les formes N1 « maison » (carré + triangle), « lettre T », « pelouse et bassin » (src/variantes.js, servies en 9e et 10e) | enonces.html#section=figs_n1 |
| 2026-12-11T20:18:59.048Z | idrem-1-2om (11e) | tuiles algébriques : x² bleu, x or, 1 vert (couleurs de la visualisation « identités » : a² bleu, ab or, b² vert), dans toutes les leçons à tuiles (réduire, développer, identités) ; tuiles négatives inchangées (rouge pointillé) | manip.html (tuiles colorées) |
| 2026-12-11T20:22:08.725Z | lecon-litequiv (11e) | « égales pour toutes les valeurs de x » dans la définition, le Devine, le Retiens et l'énoncé « conclure » / « un essai » | enonces.html#section=litequiv_toutes |
| 2026-12-11T20:34:43.748Z | rac-2-tj5 (11e) | cause : la 11e tirait le niveau 2 pour les niveaux 1 ET 2 (UP11). Grille de 11e (NO11) : N1 = encadrer entre deux entiers, racine d'un décimal, d'une fraction, racine cubique, côté d'un carré ; N2 = arêtes, périmètres, erreur ; N3 inchangé | difficulte.html (entrée CH11 rac) |
| 2026-12-11T20:53:08.955Z | volcone-3-fp4 (11e) | rappels propres : pyramide par l'apothème, cône par la génératrice, section d'une boule ; et pythfig conegen / conehaut (trouvé par le nouveau contrôle). Cause : le contrôle du 06.12 (defis9.html#rappel_technique) juge une technique couverte dès qu'UN mot de son intitulé est dans le rappel (« pyramide ») ; l'étape « hauteur par l'apothème » n'était donc jamais exigée | enonces.html#section=rappel_mots (question par question : apothème, génératrice, section) |

## B. Figures N1 manquantes (et D)

SVG maison, cotes de l'énoncé seulement, jamais la réponse ; contrôle `enonces.html#section=figs_n1` (chaque tirage a sa figure,
aucune étiquette n'est la réponse, FigCheck : hors cadre, superpositions, étiquette coupée par un trait ; triangles « à main
levée » sans angle à moins de 15° de 90°).

- volcomp N1 (11e) : `FIG.solComp` — deux cubes empilés, pavé surmonté d'un cube, pavé dont on enlève un coin (arêtes d'origine
  en pointillé), cylindre surmonté d'un cône (volume du cylindre écrit, deux cotes « h » égales).
- pythrec N1 (11e) : **pas fait**. Figures « à main levée » essayées puis retirées : le test existant
  `questions.html#figs_travail_eleve` (décision du 30.11 : pas de figure en pythrec niveaux 1–2, un dessin trancherait
  « est-il rectangle ? ») échoue. Test et seuils inchangés ; voir À décider.
- pythfig diag-face (10e) : pavé dont la face avant est cotée et à l'échelle, diagonale en pointillé avec « ? ».
- triaire aire-isocele (2e Collège) : même figure que « exact » / « calculatrice » (deux côtés, angle γ).
- D. triaire parallélogramme : `GF.paraAngles` avec les cotes des deux côtés et l'angle (30°, 45°, 60°, 120°, 150°), jamais
  l'aire (aussi en MP, même forme).

## C. Grille de 2e Collège (CH13)

Montés au N2 : v27-cart-inv, evidence-zeros, v27-hom-expr, robinet-vidange. Gardés au N1 : div-x2, bij-canonique,
troisieme-angle, parallelogramme. N1 complétés (4 formes chacun) par des formes vraiment directes (une étape) :
distance d'un point à l'origine (cart), compléter une mise en évidence (polyfact), valeur interdite de f (homogrec), fraction
de cuve remplie en k heures (probrat). tests/difficulte_exp.js à jour.

Sonde `python3 tools/difficulte.py CH13` (20 tirages par niveau), notions touchées, avant → après :

| notion | accord N1 / N2 / N3 | niveau estimé N1 / N2 / N3 | verdict |
|---|---|---|---|
| cart | 0/70/65 % → 0/65/65 % | 2,2 / 2,0 / 2,6 → 2,2 / 1,9 / 2,6 | à revoir (inchangé : la sonde compte les racines comme du calcul papier) |
| polyfact | 35/90/35 % → 35/95/35 % | 1,6 / 2,1 / 2,4 → 1,8 / 2,0 / 2,4 | conforme |
| homogrec | 0/30/55 % → 0/25/55 % | 2,3 / 2,7 / 2,5 → 2,0 / 2,8 / 2,5 | « N1 souvent estimé 3 » disparu |
| probrat | 0/75/40 % → 5/70/40 % | 2,4 / 2,0 / 2,4 → 2,0 / 2,3 / 2,4 | « N1 souvent estimé 3 » disparu ; N1 < N2 désormais |

Total CH13 : 9 notions conformes sur 34 avant et après (la sonde reste sévère sur cart et homogrec : à juger sur la planche).

## Références

`tests/suisse_ref.js` et `tests/france_ref.js` régénérées en un commit à la fin (e83e2cf), différences toutes expliquées :
π en 10e, eqverif (mélange), motifs, pythrec « compter » (comptage 0 ou 1 gardé, q.compte), litequiv, rac 11e, grille de 2e.

## À décider

- **pythrec N1 sans figure** : la mission demandait une figure, la décision du 30.11 (et son test) l'interdit.
  Garder la règle du 30.11, ou l'assouplir (triangle « à main levée », angles ≈ 54–66°) et adapter le test ?

1. √ exact en 10e (pyth, pythfig) : gardé (plan de cheminement du 28.11, « valeur exacte √n » en 10e) ; seul π est retiré.
2. Idiome `.sort(() => R.rand() - 0.5)` (≈ 30 endroits, mélange biaisé) : pas corrigé globalement (changerait les codes) ;
   à faire en une passe avec testeur avant / après, avant le gel du 20.12 ou jamais.
3. Histoires en liste blanche (170, 185, 307, 326, 362) : la réponse apparaît dans le récit par coïncidence (date, nombre
   cité) ; relues, gardées.
4. a-en-pi retiré de la 10e (forme sans objet sans π).
5. Tuiles : la couleur or de « x » a été choisie pour la cohérence avec « identités » ; si l'enseignant préfère une autre
   palette, une seule table (FILL dans src/act_manip2.js).

## Suite complète (12.12, 27fb1fe)

124 pages testées, 2 échecs :
- `plusdefi.html`, deux mesures qui dépendent de la graine :
  - **2e** : un seul élève simulé est hors plancher (irrégulier, graine 6) et il est déjà au plafond (2,97) ; on obtient +37 pour un seuil de +40. Sur master, c'est irrégulier graine 8 qui était retenu.
  - **11e fort** : +6 pour un seuil de +10 (graines 7, 8, 9).
  - Sur 15 graines (1 à 15), la moyenne est de **+6,3 sur master** et de **+4,3 sur la branche**. Le seuil de +10 n'est donc pas tenu sur master non plus : master passait grâce aux graines 7, 8, 9.
  - Le seuil n'a pas été touché. À traiter par /entretien : plus de graines, et 2e presque toujours au plancher.
- `seance.html#remed` : passé au deuxième essai, sans modification (instable).
