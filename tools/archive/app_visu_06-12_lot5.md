# /app 06.12 — visualisations, lot 5

Demande de l'enseignant (06.12) : « continue le travail de visualisations ». Tous les programmes, FR et CH en parallèle ; d'abord
les cinq idées « Plus tard » du lot 4, puis un nouvel inventaire des trous (1re–2e Collège, 3e–4e Collège, 6e–5e France, lycée
français, 9e–10e CO). Branche agent/app, base master 32c73b7 (lot 4 fusionné). **Pas dans la publication du 06.12 : à fusionner.**

## 1. Dix visualisations (un commit chacune, branchées sur leur leçon, après « Devine »)
| Lien | Notion | Image mentale | Classes CH | Classes FR |
|---|---|---|---|---|
| #v-apotheme | airepyr | le triangle rectangle caché dans la pyramide (on le sort à plat) | 11e CO | — |
| #v-signe | ineq2 | la courbe au-dessus / au-dessous de l'axe, la bande du signe se peint | 1re Collège | 1re |
| #v-hauteur | euclide | carré h² = rectangle p × q (et AC² = c × p), quadrillés, où que soit C | 1re Collège | — |
| #v-fantome | tauxvar | le fantôme à vitesse constante sur la sécante part et arrive avec la voiture | 3e Collège | 1re |
| #v-zones | sysineq | « et » = la partie commune de deux zones sur la droite | 1re Collège | — |
| #v-verticale | graphefct | la règle verticale : deux points sur une verticale = pas une fonction | 1re Collège | — |
| #v-horizontale | trigeq | une hauteur, deux points du cercle, et ça recommence à chaque tour | 2e Collège, MP | — |
| #v-hyperbole | racinv | sous 6/x, le rectangle change de forme, jamais d'aire | 1re Collège | 2nde |
| #v-reunion | probaxiomes | A puis B : le milieu compté deux fois, on le retire une fois | 3e Collège | 2nde |
| #v-diagonales | quadri | ce sont les diagonales qui décident (milieu, longueur, angle droit) | 9e CO | 5e |

Toutes : l'élève manipule (poignées dorées, curseurs, boutons), phrase-titre, aucune règle CSS, aucun « : ; ! ? » en span dans un
SVG, valeurs hors Devine et défis (vérifiées dans les tests), produit écrit « × » en France et « · » en Suisse (FX). sysineq :
au Collège, une seule inconnue, donc deux zones sur la droite et pas de demi-plans (hors programme).

## 2. Trous écartés
Voir tools/visualisations.md § « Lot 5 » : mediatrice, variations, optimderiv (le « Manipule » est déjà le geste, on donnerait les
réponses des défis) ; drill habillé (décimaux de 6e, conversions, polynômes, dérivées de calcul…) ; déjà couverts ou à brancher
(ineqgraph, compo, homog, fracper, asymptotes, varalea) ; plus tard (derivth, cercle et cart, eqdiff, cercle6, polyreg, airelat,
3D de 3e Collège).

## 3. Tests
- Correction importante : dans tests/visu.html, les tests du lot 4 mesuraient une boîte détachée de la page (les leçons testées
  juste avant redessinent #app) : getBBox et largeurs = 0, donc dans360 et chev ne vérifiaient rien. Boîte remise dans la page,
  textes vérifiés dans le viewBox (dansSvg / dansSvg4) : trois défauts du lot 4 corrigés (#v-exactes « 1 » rogné en bas ;
  #v-decale : (0 ; 0) sur −2, P sur P′, P′ sous l'expression de g). Un défaut du lot 5 trouvé ainsi (#v-hauteur, C rogné en haut).
- tests/visu.html : bloc « lot 5 » (calculs refaits sur le dessin, textes dans le viewBox, chevauchements, 360 px, leçons après
  « Devine », liens #v-…). tests/visu_fr.html : 34 leçons françaises (5 du lot 5), 27 suisses (10 du lot 5), × / · par profil.
- Série tools/run_tests.sh visu visu_fr poids : visu et visu_fr verts, poids rouge (ci-dessous).

## 4. Poids (signalé, aucun plafond relevé)
Mesure tools/poids.py taille, master 32c73b7 contre la branche (même machine) :
- premier écran +1 Ko gzip : nouveau 718 → 719, 14 1732 → 1733, 15 1849 → 1850, 13mp 1471 → 1472, fr8 1707 → 1708, fr9 1733 → 1734
  (registre VISU.TITRES et tables des leçons : 10 entrées ; ~1 Ko brut) ; autres classes inchangées ;
- 11 (1432 > 1431) et 12 (1537 > 1536) : déjà au-dessus du plafond sur master, pas le lot 5 ;
- tests/poids.html rouge pour ces 8 classes : à trancher à la fusion (budget par classe de /entretien poids) ;
- paquet « v » (à la demande, hors premier écran) : 391 → 440 Ko brut, 111 → 125 Ko gzip.

## 5. Captures
`~/Projets/5min2maths-presentation/controle/visu_06-12_lot5/index.html` : 33 captures 360 px, lien direct et dans la leçon, profils
suisse et français (× et « racine » au lycée français). **À montrer à l'enseignant avant publication.**
