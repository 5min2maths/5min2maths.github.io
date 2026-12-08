# /app 06.12 soir — visualisations, lot 7 (branche agent/app-visu7)

Demande : « d'autres visus », en autonomie ; sept idées du coordinateur vérifiées contre les 73 liens existants. Un commit par
visualisation (tests visu et visu_fr verts à chaque commit) ; détail dans tools/visualisations.md § « Lot 7 ».

## Fait
- #v-inscrit (angles : Suisse seulement, accesseur ; parallèles seuls en France), #v-diviseurs (premiers, après le pommier),
  #v-ensembles (ensco), #v-carre (f2formes), #v-cone (volcone, 3e choix), #v-trigsim (trigo), #v-boite (quartiles).
- Départs hors des défis : 110°/55° (pas 38/76, 130/65, 100/50, 35/70) ; n = 20 (pas 12, 18, 84, 90, 91) ; nombres sans −7,
  12/4, 2,5, 0, −9/3, 2/3, 5/11 ; b = 2, 4, 10 (pas −8 ni 6) ; r = 2, g = 6 (pas r = 3, h = 4) ; angles 35°, 50°, 65° (pas 30°,
  45°, cos α = 0,6) ; série de 11 valeurs (pas celles des défis).
- Quartiles : 11 valeurs, les deux conventions (moitiés en Suisse, rangs n/4 et 3n/4 en France) donnent les mêmes Q1, Q3 ;
  la règle affichée suit le profil.
- Défauts trouvés en capture et corrigés : « 1x » pour b = 2, étiquette α sur « opp » (petits triangles), tan 35° affichée 0,7,
  vide au-dessus des points de la boîte, « ; » en début de ligne, double deux-points (diviseurs).
- Tests : bloc L7 de tests/visu.html (mesures sur le dessin, 360 px, dansSvg, chev) ; tests/visu_fr.html (premiers 4e, f2formes
  1re, quartiles 2nde ; leçons suisses dont ensco) ; SL de visu_fr nomme la leçon sans « Devine ».

## Écarté
multdiv (le geste est le défi), airelat (pas de cône en 10e), ensembles Collège / 2nde (intervalles) ; en France, angles 5e et
quartiles 3e n'ont pas de « Devine » (pas de Visualise).

## À montrer
Planche : `5min2maths-presentation/controle/visu_06-12_lot7/index.html`.
