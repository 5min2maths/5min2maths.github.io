# /contenu — difficulté des niveaux 1 à 3 (grille du 10.12) : classes suisses (11e, 1re, 10e, 9e, 2e, 3e, 4e) — nuit du 10 au 11.12

Branche `agent/contenu` (base ddf8553), non publiée. Grille : `tools/grille_difficulte.md`. Sonde : `tools/difficulte.py <classe>`.
Le défi (niveau 4), itemRating, les gemmes et le moteur ne changent pas. Chaque recomposition est limitée à sa classe
(11e : VARX `co [11]` + `only` ; autres classes : listes par classe de riche_1c / riche_10 / riche_9 / riche_2c / riche_col34.js, `co [grade]`, servies seulement aux profils suisses). Aucun fichier fr_*.js modifié (les classes françaises sont confiées à un autre agent, worktree contenu2).

## Outils
- `tools/difficulte.py` amélioré : propositions d'un QCM comptées au tiers des mots, formes hors programme exclues (horsCO),
  colonne « niveau estimé moyen N1 / N2 / N3 », signal « niveaux non croissants », ligne de synthèse (accord moyen, notions croissantes).
- `tools/planche_difficulte.py` : planche avant / après (2 questions par niveau), avis OK / À revoir + remarque (localStorage), téléchargement.
  La racine « avant » doit être sous le dossier personnel (Chromium snap ne lit pas /tmp) : `tests/_avant/` (non suivi).
- `tests/difficulte.html` (+ `tests/difficulte_exp.js`) : page de thème. Pour chaque classe recomposée, notion et niveau : 80 tirages ;
  échec si une forme servie n'est pas dans la liste prévue, si un niveau a moins de 3 formes, tirage vide ou réponse non finie.

## 11e CO (CH11) — 25 notions recomposées
Sonde (base, sonde améliorée) : 28/30 signalées ; accord N1 / N2 / N3 36 % / 17 % / 57 % ; niveaux croissants 7 / 30.
Après (formes légères gardées au N1 pour tests/ref_co) : 25/30 signalées ; accord 50 % / 17 % / 68 % ; niveaux croissants 13 / 30.

Niveau estimé moyen N1 / N2 / N3, avant → après (extraits) :
parenth 1,0/1,0/1,0 → 1,0/1,0/2,7 ; litecr 2,5/1,4/1,4 → 2,1/1,9/3,0 ; litinterp 1,9/1,9/2,0 → 1,5/1,9/2,6 ;
demoalg 1,8/1,7/1,4 → 1,6/1,7/2,5 ; idrem 2,0/1,1/1,9 → 1,6/2,0/2,6 ; sys2 2,5/2,2/2,4 → 1,6/2,5/3,0 ;
volcomp 3,0/3,0/3,0 → 1,4/3,0/3,0 ; airepyr 2,7/2,8/3,0 → 1,9/2,5/3,0 ; volmanq 2,8/2,8/3,0 → 2,5/2,4/3,0 ;
pythrec 2,9/2,7/2,5 → 2,5/3,0/2,8 ; gquot 1,9/2,6/3,0 → 1,6/2,6/3,0 ; proba 2,1/2,8/2,8 → 1,8/2,9/2,8 ;
denombr 2,1/2,4/2,2 → 2,0/2,1/2,4 ; sysprob 2,7/2,6/2,8 → 2,2/2,8/2,8 ; eq2disc 2,5/2,1/1,9 → 2,1/2,1/1,9 ;
probeq2 2,5/2,4/3,0 → 2,0/2,0/3,0 ; volcone 2,0/1,8/2,6 → 1,3/2,3/2,6 ; cercthales inchangé.
- Algèbre : N3 exigeants (nouvelles formes : parenthèses à trou, périmètre, valeur ; mise en évidence d'un binôme ; identités
  « somme de trois carrés », « carré agrandi » ; démonstrations « programme sur consécutifs », « carrés consécutifs » ;
  littéral : aire d'un pavé, valeur à deux lettres, problème inverse du cube) ; N1 réduits à une étape.
- Géométrie : N1 directs écrits (pythrec : « direct », « angle droit » ; volumes : deux cubes, pavé du coin, cône = tiers,
  face triangulaire, base donnée) ; les problèmes à contexte passent au N2.
- Problèmes : gquot N1 « débit simple », « masse × 10 » ; probeq2 N1 = mise en équation en QCM (4 contextes) ;
  carre-agrandi retiré (hors programme de 11e, jamais servi).

Faux signaux (lus sur les exemples) : la sonde retire les formules et compte les étapes du guide. Sont donc vus « faciles »
les N3 d'algèbre où il faut reconnaître la méthode (eq2 N3, factor N3 binome-identite / maximal-carre / cube, racprop,
crochets) ; vus « lourds » les N1 à guide détaillé (eq2disc delta, litecr ecrire-court / degre, repere3d sommet et
point-arête) et les QCM conceptuels (thales egalite, quel-theoreme) ; masse-dix (décimaux × 10) vu « papier ».
Le N2 garde un accord faible partout (16 %) : la sonde range presque tout en 1 ou 3 ; à juger sur la planche.

Contrainte tests/ref_co.js (au moins 3 techniques et 4 formes par niveau) : la forme la plus légère de chaque technique
manquante est restée (ou revenue) au N1 : pythrec contraposée (écart) ; cercthales « côté » (inchangé) ; airepyr aire totale et
apothème ; volcomp cornet en pourcentage ; volmanq pyramide ; repere3d centre d'une face ; gquot masse volumique d'un liquide ;
sysprob tirelire ; denombr comptage dans un tableau de dés ; proba tableau « et » ; sys2 « verif-param » au N3 ;
eq2 « construire » au N3, eq2disc formule à coefficients entiers et « ramener à 1 » au N1, probeq2 « pense à un nombre » au N1.
Les N1 sont donc moins purs que la grille ne le voudrait (voir « À décider »).

Planche : ~/Projets/5min2maths-presentation/controle/difficulte_11e_11-12/index.html (copie Dropbox).

## 1re Collège (CH12) — appliqué : f2 seulement ; le reste en PROPOSITIONS (tests/ref_matu)
Appliqué : f2, zéros calculés du N1 au N2 (N1 = sommet, zéros lus, ordonnée à l'origine). Estimé 1,0/2,0/1,9 → 1,0/1,8/1,9.
Sonde : avant 35/42 signalées, accord 59 % / 10 % / 47 %, croissants 12 / 42 ; après 34/42, 59 % / 10 % / 47 %, 13 / 42.
Les 14 autres recompositions (ratden, contrex, lectgraph, morceaux, sysineq, polyop, inter, optim, f2formes, f2trois, eqirr,
euclide, geocomb, trigrel) faisaient toutes tomber un niveau sous le minimum de tests/ref_matu (3 techniques, 4 formes) : retirées,
gardées en propositions (diff : `tools/archive/propositions_difficulte_11-12/1re_riche_1c.diff`). Ce qu'elles faisaient :
- vers le N2 : ratden conjugué simple ; contrex « plus petit n non premier » et comptage de contre-exemples ; morceaux tarif inverse ;
  sysineq notes ; polyop différence de deux carrés ; inter point x² et droite ; f2trois expression complète ; eqirr √(x + c) = x ;
  euclide Euclide puis Pythagore ; geocomb plus court chemin ; trigrel décimaux et cos vers sin.
- du N3 vers le N2 : lectgraph intervalle de croissance ; polyop (3x² − 1)(3x² + 1) ; optim extremum fractionnaire ;
  f2formes développer a(x − p)(x − q).
La sonde voit peu de chose en 1re (énoncés surtout en formules) ; ces écarts viennent de la lecture des exemples.
Non traités : sysgraph (formes partagées de ch1c_sys.js) ; fimg N3 f(f(x)) affine ; trinfact N3 double-coef.
Planche (f2) : …/controle/difficulte_1c_11-12/index.html.

## Notions communes avec la France (le choix compte pour les deux systèmes)
En préparant la 2nde FR (abandonnée sur nouvelle répartition, rien n'est resté dans fr_act.js), les mêmes écarts sont apparus
sur des notions communes ; l'agent des classes françaises peut reprendre le même découpage :
- cart (2e Collège ici, 2nde FR là-bas) : N1 = distance, milieu, distance sur une carte ; extrémité connaissant le milieu,
  parallélogramme, périmètre → N2 ; symétrique hors du N3.
- droitesinter : N1 = deux droites, horizontale, axes ; problèmes « deux offres », droite par deux points → N2.
- absval, lectgraph, ensembles (1re Collège / 2nde FR) : en 2nde, « image f(7) » servie en N3 d'absval, « image d'un
  intervalle » en N1 de tabvar, « trouve l'erreur » en N1 de formule, évolutions successives en N1 de tauxevol,
  quatrième sommet en N1 de vect3e : à corriger côté France.
- Repérés en France collège (non modifiés) : FR9 linfn N1 (contextes à coefficient décimal), rac (N1 et N3 servent encadrer
  et l'erreur), simil N1 (aire agrandie) et N3 (côté de triangles semblables) ; FR8 carres N3 (√x = 8, carré parfait en QCM),
  pythfig N1 (isocèle, pavé) et N3 (diagonale du carré), lectgraph N3 (mêmes lectures qu'en N1).

## 10e CO (CH10) — PROPOSITIONS, NON APPLIQUÉES (riche_10.js inchangé)
Appliqués puis retirés : tests/ref_co.js exige à chaque niveau au moins 3 techniques (TECH) et 4 formes (règle « niveaux =
difficulté, techniques mélangées »). Vider le N1 des formes lourdes fait tomber fracops, vol, voldecomp, pythfig, pente sous ce
minimum. Les déplacements ci-dessous restent des propositions, à trancher avec la règle ref_co (voir « À décider »).
Sonde avant : 21/34 ; accord 47 % / 11 % / 77 % ; croissants 16 / 34. Après : 20/34 ; 49 % / 11 % / 77 % ; croissants 18 / 34.
fracops : priorités et « fraction de pourcentage » → N2 ; vol : hauteur d'eau (problème inverse) → N2 ; voldecomp : escalier
(cm et dm) → N2 ; monomes : produits à deux lettres → N2 ; pyth : échelle sous la fenêtre et randonnée décimale → N2 ;
pythfig : hauteur de l'isocèle → N2 ; pente : longueur d'une rampe (inverse) → N2.
Avant → après : vol 1,8/1,8/2,2 → 1,4/1,8/2,2 ; monomes 2,4/2,2/2,1 → 2,0/1,8/2,1 ; pythfig 2,4/1,8/3,0 → 2,0/2,1/3,0.
Faux signaux : fractions et décimaux estimés « papier » (3,0) à tous les niveaux (fracops, fracmul, sci, scicalc, pct).
Diff : `tools/archive/propositions_difficulte_11-12/10e_riche_10.diff`. Pas de planche (rien n'est servi).

## 9e CO (CH9) — PROPOSITIONS, NON APPLIQUÉES (riche_9.js inchangé)
Même blocage que la 10e (decprob, quadri, fractout, proptab, change, symetries sous le minimum de ref_co).
Sonde avant : 43/49 ; accord 34 % / 17 % / 65 % ; croissants 14 / 49. Après : 43/49 ; 33 % / 17 % / 66 % ; croissants 14 / 49.
La sonde est inutilisable en 9e pour les nombres : tout énoncé à décimales ou fractions est estimé 3,0 (decprob, fractout,
decarr, fracadd, decmul…). Écarts confirmés à la lecture et corrigés : quadri (N1 et N3 servaient les mêmes formes ; angles
voisins → N2–N3, diagonales du rectangle et propriétés → N1–N2) ; change (sens inverse et comparaison hors du N1, taux simple
hors du N3) ; decprob (bateau chargé, bandes dessinées → N2) ; fractout (« reste » et « retrouver le tout » hors du N1,
minutes hors du N3) ; proptab (compléter simple hors du N3) ; litelab (carré du produit, pair suivant hors du N3) ;
symetries (antécédent et distance → N2). Avant → après : quadri 2,2/2,1/1,4 → 2,1/2,1/2,0 ; change 2,0/2,3/2,5 → 2,0/2,3/2,7.
Diff : `tools/archive/propositions_difficulte_11-12/9e_riche_9.diff`. Pas de planche.

## 2e Collège (CH13) — PROPOSITIONS, NON APPLIQUÉES (riche_2c.js inchangé)
Les trois recompositions faisaient tomber le N1 sous le minimum de tests/ref_matu (cart N1 : 1 technique ; droitesinter : formes
« horizontale » et « axes » sans technique TECH ; vecteurs N1 : 2 techniques). Diff : `tools/archive/propositions_difficulte_11-12/2e_riche_2c.diff`.
Sonde avant : 28/34 ; accord 45 % / 24 % / 51 % ; croissants 13 / 34. Après : 28/34 ; 45 % / 25 % / 51 % ; croissants 13 / 34.
cart : extrémité par le milieu et périmètre → N2 (N1 = distance, milieu, carte) ; droitesinter : N1 = deux droites, horizontale,
axes (droite par deux points, médiane, deux offres → N2) ; vecteurs : orthogonalité à paramètre et points d'une équation
vectorielle hors du N1. Avant → après : droitesinter 2,0/2,4/1,5 → 1,3/1,9/1,5 ; vecteurs 2,2/1,9/1,2 → 2,3/1,8/1,2
(les N3 de vecteurs sont des formules : faux signal). trigfn, logbase, cercletan : progression correcte à la lecture. Pas de planche.

## 3e Collège (CH14) et 4e Collège (CH15) — riche_col34.js
Sondes avant : 3e (MA1) 24/25 signalées, accord 31 % / 11 % / 76 %, croissants 5 / 25 ; 4e (MA1) 16/19, 28 % / 9 % / 73 %, 6 / 19.
Après : 3e 31 % / 11 % / 77 %, 5 / 25 ; 4e 30 % / 9 % / 72 %, 6 / 19. La sonde voit les probabilités décimales, dérivées,
vecteurs 3D comme « papier » partout (faux signaux) ; deux vrais renversements corrigés :
- probaxiomes (3e) : le N1 servait « au moins un six sur 5 dés », tirages simultanés, « tous différents » et le N3 le comptage
  sur deux dés. Inversé : N1 = réunion / intersection, carte de jass, deux dés, incompatibles, dé truqué (gardé pour ref_matu) ; N2 = sondages, tirage
  simultané, A seulement, dé truqué ; N3 = tous différents, au moins un (contraire), dé truqué. Estimé 2,5/2,8/1,6 → 2,2/2,8/2,0.
- varalea (4e) : variance hors du N1 ; E(aX + b) (une étape) au N1 et au N2 ; V(aX + b) au N2 et au N3. Estimé 3,0/2,6/2,2 → 2,4/2,1/2,1.
Profils MA1 et MA2 : mêmes listes (vérifié par tests/difficulte.html sur les deux).
Planches : …/controle/difficulte_3c_11-12/ et difficulte_4c_11-12/.

## À décider
0. CONFLIT DE RÈGLES : la grille (N1 = une étape, de tête) contre tests/ref_co.js et ref_matu.js (au moins 3 techniques et
   4 formes à chaque niveau). En 11e, 3e et 4e, la règle a été tenue (formes légères gardées) ; en 9e, 10e, 1re (sauf f2)
   et 2e Collège, les recompositions sont restées des propositions. Options : (a) garder la règle (N1 = forme la plus simple de chaque technique,
   ce qui est fait en 11e) ; (b) l'assouplir au N1 (2 techniques) pour appliquer les propositions de 9e, 10e, 1re et 2e Collège
   (diffs prêts dans `tools/archive/propositions_difficulte_11-12/`).
1. Le N2 reste mal reconnu par la sonde (10–16 % d'accord) : valider sur les planches plutôt que sur le chiffre.
2. sysgraph (1re Collège) : recomposer pour la 1re seule (nouvelle liste L12) ou pour toutes les classes qui ont la notion ?
3. Classes françaises : confiées à l'autre agent (contenu2) ; voir « Notions communes » ci-dessus.
4. La sonde est aveugle aux formules et aux décimaux : à revoir (/entretien) avant de s'en servir comme critère en 9e et 10e.
