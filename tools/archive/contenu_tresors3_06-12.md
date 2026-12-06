# /contenu 06.12 soir — Trésors cachés, lot 3 (40)

src/curieux.js seulement (histoire.js non touché) : 170 → 210 trésors (CURIEUX.length ; 169 → 209 appels add).
Bloc « 06.12 soir (agent /contenu, lot 3…) », sources en commentaire en tête du bloc.

## Par famille
- Vrai ou arnaque ? (+8) : pyramide (système pyramidal), lotto (Swiss Loto, 1 sur 31'474'716), eaurobinet (bouteille contre
  robinet), regime (prolonger une semaine sur un an), annonce (plan à l'échelle d'une chambre), portion (sucre « par portion »),
  menu (menu plus cher que burger + boisson, système), camembert (camembert à plus de 100 %).
- Ton intuition te trompe ? (+11) : tiroirs (boîtes de Bertrand), efron (dés non transitifs), fileacote (l'autre file),
  lunepois (un petit pois cache la Lune), eclipse (400 fois plus grand, 400 fois plus loin), ancetres (2^30 ancêtres),
  carremanquant (carré de Curry), maquetteh0 (masse d'une maquette : ÷ k³), terrelisse (Everest sur une boule de billard),
  bacteries (1,3 bactérie par cellule, pas 10), majorite (presque tous au-dessus de la moyenne).
- Estime ! (+9) : cubehumains, pluiesuisse, riz, balles, humanitedebout, wikipedia, eauvie, neigetoit, atome.
- Énigme (+10) : loupchevre (Alcuin), carrelage (PGDC), nim (bâtonnets de Fort Boyard), cubepeint, palindromes,
  horlogefausse, casiers (carrés parfaits), joursemaine (division euclidienne), poisson (Sam Loyd, équation), fruits (système).
- Tous les jours (+2) : pise (trigo), pouce (Thalès).

## Uses
thales 3 (lunepois, eclipse, pouce), simil 1 (maquetteh0), trigo 1 (pise), diagr 2 (camembert, majorite), echelle 3 (annonce,
carremanquant, terrelisse), sys2 2 (menu, fruits), eq1 1 (poisson), sci 7, vol 5, proba 4, puiss 2, prop 4, arith 1, volcone 1,
decdiv 1 ; aucune notion (dès la 9e) : loupchevre, nim, cubepeint, palindromes, casiers, joursemaine. Avec prop, diagr, vol, decdiv
(notions de 9e) : 10 de plus accessibles en 9e dès que la notion est en cours. « stats » non utilisée (pas de CH, diagr à la place).

## Contrôles
- Page de lot (tests/_cur_new.html, non suivie) : 80 tirages par trésor, aucun point décimal hors formule ni €, accessibilité
  sur 14 profils (CH 9e–4e, FR 6e–Tle).
- tests/_parcours_contenu (non suivi), 200 tirages par trésor : réponse juste acceptée, fautes (+1, opposé, ×10) refusées,
  révélation contenant la valeur attendue, aucun NaN ni texte fautif.
- Relecture d'un tirage de chacun : accords (toutes les pommes, voitures alignées), paris cohérents avec toutes les valeurs
  tirées (maquette, neige, portion, loto corrigés), aucune ℓ (L partout).
- Tests : explo, hc_contenu, enonces, revues_eleves verts ; tools/test_nom.py ok.
- Captures 360 px (10, graine 7) : ~/Projets/5min2maths-presentation/controle/tresors_06-12_lot3/index.html.

## Poids
curieux.js 67,3 → 83,9 Ko gzip (+16,6), paquet « x » (chargé à la demande). Signalé, pas de plafond relevé.
