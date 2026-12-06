# /app 06.12 — visualisations, lot 4 (et élargissement à la France)

Demande de l'enseignant (06.12) : « on arrive à en construire d'autres ? » ; élargie le même jour : tous les programmes, FR et
CH en parallèle, d'abord brancher les visualisations existantes sur les leçons françaises, ensuite seulement en construire.
Branche agent/app (à la suite des 31 commits non fusionnés), base 28f26ef.

## 1. Inventaire des trous
Sonde non commitée `tests/_trous_visu.html` : toutes les sources dans l'ordre de build.py ; pour chaque notion (CH : classe
principale ; FR : classe française), leçon active ou non dans ce profil (activeOf), visualisation visible ou non. Croisée avec
les tables de paquets de visu.js (le paquet « cos » n'est jamais chargé en France : ses visualisations n'y apparaissaient pas).

## 2. Branchements France (commit 2b0b4bd)
Morceau `// @paquet frx` en fin des tables de visu.js : accesseurs (valeur française pour un profil FR, valeur suisse sinon ;
les pages de test chargent tout). thales, simil, agrand, rotation, pctvar, tabval, sci, volcone (+ Archimède en 3e), diagr, vol
(tranches seules), eq1, eqverif, proba (+ arbre en 3e), prop, proptab, aire1, disque (roue ; + parts dès la 5e), echelle6
(carte). Entrées « cos » sans équivalent mises à null (factor, affine, pente, sys2, sysprob, fctlec) : le test voit ce que voit
la version publiée. aire2 → #v-decoupe (9e CO et 5e France). Localisation : celle de la leçon (frDom : €, milliers, ×, PGCD) ;
#v-carte écrit « 1/50 000 » en France (frP()). tests/visu_fr.html (nouvelle page : toutes les sources, fr_*.js compris) :
29 leçons françaises (chaque choix affiché, aucun marqueur suisse : CHF, 50'000, « 2 · 3 », 1 : 50 000, Genève, PGDC ;
360 px), 17 leçons suisses (aucun euro ; les 8 nouvelles visualisations après « Devine »).

## 3. Huit visualisations nouvelles (un commit chacune)
#v-produit (eq2, eq2fact), #v-equerre (cercthales), #v-charniere (pythrec), #v-tenues (denombr), #v-miroir (ineq),
#v-decale (transf), #v-exactes (trigexact), #v-gravite (droitesrem). Détail et trous écartés : tools/visualisations.md
§ « Lot 4 ». Toutes : manipulation (curseur, poignées dorées à cercle de toucher r = 18, boutons), phrase-titre, aucune règle
CSS, aucun « : ; ! ? » en span dans un SVG, valeurs hors Devine et défis (vérifiées dans les tests). Servies aussi en France :
produit (3e), équerre et charnière (4e), tenues (Tle), miroir (2nde).

## 4. Pommier → prison
Déjà fait le 05.12 (décision de l'enseignant) : en 11e (racprop, rac), après la cueillette, « 🔒 Les pommes entrent en prison »
ouvre la prison avec le nombre cueilli (√360 = 6√10) ; 9e et 10e sans bouton. Test présent dans visu.html, vert. La mention
« reste à faire » de tools/visualisations.md n° 35 était périmée : corrigée.

## 5. Poids
Premier écran (tests/poids.html, mesuré avant / après sur la même machine) : +1 Ko gzip pour 13, fr8, fr9, fr12 (1604 → 1605,
1705 → 1706, 1731 → 1732, 2007 → 2008) ; les autres classes inchangées. Les plafonds étaient DÉJÀ dépassés sur la base (9, 10,
12, 13, 14, 15, 13mp, fr6, fr7, fr8, fr9, fr10, fr12 de +1 Ko, hérité des lots 2 et 3) : rien relevé, à trancher à la fusion.
Paquet « v » (à la demande, hors premier écran) : 348 → 391 Ko brut, 99 → 111 Ko gzip.

## 6. Captures
`~/Projets/5min2maths-presentation/controle/visu_06-12_lot4/index.html` (33 captures 360 px : les 8 nouvelles, 9 en profil
français dans la leçon, 1 en profil suisse dans la leçon). Aperçu de capture en profil français :
`tests/visu_fr.html#section=visu_fr_vue&g=6&id=proptab`. **À montrer à l'enseignant avant publication.**
