# /app 06.12 soir — visualisations, lot 6 (branche agent/app)

Demande : « encore plus de visualisations ». Ordre suivi : « Plus tard » du lot 5, puis branchements à vérifier contre les
défis, puis trous France. Un commit par visualisation ; détail dans tools/visualisations.md § « Lot 6 ».

## Fait
- Nouvelles : #v-lagrange (derivth), #v-pythcercle (cercle, cart), #v-champ (eqdiff), #v-pizza (polyreg), #v-deroule
  (airelat), #v-kashi (triaire, sinlaw), #v-regleh (bijection), #v-compas (cercle6 FR), #v-hauteurs (hauteurs5 FR),
  #v-camembert (statfreq FR).
- Branchées : compo → tuyaux, ineqgraph → signe, fracper → restes, varalea → equilibre.
- Écartées : homog (decale sans 1/x), asymptotes (limite affiche y = 2, réponse d'un défi) ; espace 3e Collège reporté (3D lourde).
- Défauts trouvés en capture et corrigés : lagrange (étiquette superposée, droites hors cadre), cercle (graduations sur les
  étiquettes), kashi (h et b superposés si γ obtus), regleh (poignée hors page), deroule (mise en page), hauteurs (pied hors
  cadre : A limité), pizza (légende sur les parts écartées : centre décalé à droite).

## Tests
visu.html et visu_fr.html verts (L6-1 à L6-10, dansSvg, chev, 360 px, × / · par profil). Planche :
`5min2maths-presentation/controle/visu_06-12_lot6/index.html`. Poids : --rapide 47 pages, seul poids.html rouge (premier chargement +1 à 2 Ko au-dessus des plafonds, 9 à 13…), non relevé : plafonds réglés à la fusion.
