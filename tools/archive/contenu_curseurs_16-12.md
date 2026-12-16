# /contenu curseurs — 16.12.2026

Remarque de l'enseignant (15.12 soir, leçon vitesse moyenne) : « Pas de curseur +/− qui fait tâtonner — c'est ce qu'on voit
pourtant pour la vitesse moy ». Règle (18.11, 15.12) : dans une leçon, UNE manipulation, et c'est un GESTE QUI EST LA
NOTION (glisser sur la figure : `manipLesson`, src/manip.js, poignées aimantées, objectif vérifié au lâcher).

## 1. Inventaire classé (9e, 10e, 11e CO)

Méthode : sonde non commitée `tests/_curseurs.html` (sources complètes, profils CO 9e, 10e, 11e) : pour chaque notion des
chapitres de l'année (`nowChapters`, `nowPickIds`), le défi « Manipule » (`actOf(id).play`) et chaque visualisation de la
leçon (`VISU.lesson[id]`) sont montés et on compte les curseurs (`input[type=range]`), les boutons − / + (hors clavier de
réponse), les ▶ et les poignées de manipulation directe ; plus les figures à curseur des rappels (`LESSON_FIGS` / `DYN`).
106 notions de l'année ; 88 lignes « notion × endroit » avec curseur ou − / + (une visualisation partagée compte une fois
par leçon). Ordre : nombre de classes où la notion est au programme de l'année (fréquence d'usage), puis 11e d'abord
(ouverture), puis Manipule avant 🎬.

Classes : **A** = le curseur EST la notion (temps qui s'écoule, étapes d'une animation, paramètre qu'on fait varier pour
voir un effet continu, sans cible) → garder ; **B** = curseur ou − / + qui fait tâtonner vers une valeur cible → geste sur la
figure ; **C** = à voir ; **—** = faux positif (boutons d'opération ou termes à toucher, pas un réglage).

Bilan : **Manipule (défis) : 17 B, 2 C, 2 faux positifs** — c'est là que se trouve le tâtonnement (chaque défi a une
cible) ; **visualisations : 54 A, 1 B (barres), 6 C, 1 B/C (horaire), 4 faux positifs** — par construction, une
visualisation n'a pas de cible (jamais les valeurs des défis) : son curseur est presque toujours le temps, des étapes ou un
paramètre exploré ; **rappel : 1** (DYN vitesse, seule figure à curseur d'un rappel en 9e–11e).

| notion | classes | où | commandes | classe | pourquoi / geste proposé |
|---|---|---|---|---|---|
| fctlec | 9–10–11 | 🎬 tableau | Étapes ▶ | **A** | animation (▶) : le curseur est le temps de l'animation |
| monomes | 10–11 | Manipule | m / n | **B** | m et n ± jusqu'à x⁷ : tâtonnement → glisser les facteurs x d'un produit (tuiles) ou taper | ✅ refait le 16.12
| rac | 10–11 | Manipule | Côté | **B** | côté ± jusqu'à l'aire 49 → tirer le coin du carré (aire qui grandit) | ✅ refait le 16.12
| vitesse | 10–11 | Manipule | Vitesse (km/h) / Durée (min) | **B** | durée et vitesse ± jusqu'à une distance cible → point d'arrivée glissé sur le graphe distance-temps | ✅ refait le 16.12
| affine | 10–11 | 🎬 taxi | Roule (km) / Prise en charge (CHF) / Prix au km (CHF) | **A** | temps / étapes / paramètre continu exploré, sans cible |
| affine | 10–11 | 🎬 pente | Abscisse du point x ▶ | **A** | animation (▶) : le curseur est le temps de l'animation |
| pctvar | 10–11 | 🎬 pctsucc | Pourcentage | **A** | temps / étapes / paramètre continu exploré, sans cible |
| pyth | 10–11 | 🎬 pyth | Déplacement des triangles (%) ▶ | **A** | animation (▶) : le curseur est le temps de l'animation |
| pythfig | 10–11 | 🎬 diagpave | Tourner le pavé / Longueur a / Largeur b / Hauteur c | **A** | temps / étapes / paramètre continu exploré, sans cible |
| tabval | 10–11 | 🎬 tableau | Étapes ▶ | **A** | animation (▶) : le curseur est le temps de l'animation |
| vitesse | 10–11 | 🎬 horaire | Vitesse du scooter (km/h) / Temps écoulé (h) | **B/C** | vitesse du scooter (exploration) → retirée ; temps qui s'écoule = A, gardé avec ▶ |
| vitesse | 10–11 | Rappel (DYN) | durée | **B/C** | 2e manipulation dans le rappel d'une question (règle « rappel = théorie seule », 15.12) → retirée |
| litelab | 9–10 | Manipule | Nombre choisi | **B** | nombre choisi ± jusqu'à la sortie 20 : essai-erreur → remonter la machine (opérations contraires) |
| agrand | 9–10 | 🎬 agrand | Facteur k ▶ | **A** | animation (▶) : le curseur est le temps de l'animation |
| diagr | 9–10 | 🎬 equilibre | Déplace le pivot (ou glisse le triangle) | **A** | temps / étapes / paramètre continu exploré, sans cible |
| premiers | 9–10 | 🎬 diviseurs | Nombre de carrés n / Nombre de rangées | **C** | n et rangées : exploration sans cible ; rangées → tirer le coin |
| prop | 9–10 | 🎬 propor | Quantité | **A** | temps / étapes / paramètre continu exploré, sans cible |
| solides | 9–10 | 🎬 patron | Plier | **A** | temps / étapes / paramètre continu exploré, sans cible |
| eq2 | 11 | Manipule | x | **B** | x ± jusqu'à un produit nul → glisser x sur la droite, le rectangle s'aplatit |
| eq2disc | 11 | Manipule | c | **B** | c ± jusqu'à 1 / 0 solution → glisser la parabole verticalement (c = décalage) | ✅ refait le 16.12
| eq2fact | 11 | Manipule | x | **B** | x ± jusqu'à x² = 3x → idem (glisser x) |
| formule | 11 | Manipule | − 4 | **—** | faux positif : boutons d'opération (« − 4 »), pas un curseur |
| gquot | 11 | Manipule | Volume (cm³) | **B** | volume ± jusqu'à > 100 g → poser des cubes / tirer le bloc |
| parenth | 11 | Manipule | + 2x − 5 | **—** | faux positif : boutons = termes à toucher (« + 2x », « − 5 »), pas un curseur |
| probeq2 | 11 | Manipule | largeur x | **B** | largeur ± jusqu'à l'aire 40 → tirer le coin du rectangle | ✅ refait le 16.12
| ucomp | 11 | Manipule | Vitesse (m/s) | **B** | m/s ± jusqu'à 36 km/h → tirer la barre « en 1 s » (double échelle, comme utemps) | ✅ refait le 16.12
| airepyr | 11 | 🎬 apotheme | Tourner la pyramide / Hauteur h | **A** | temps / étapes / paramètre continu exploré, sans cible |
| angles | 11 | 🎬 paralleles | Tourne la sécante (ou glisse la poignée dorée) | **A** | temps / étapes / paramètre continu exploré, sans cible |
| angles | 11 | 🎬 inscrit | Promène M sur le cercle | **A** | temps / étapes / paramètre continu exploré, sans cible |
| cercthales | 11 | 🎬 equerre | Fais glisser l'équerre | **A** | temps / étapes / paramètre continu exploré, sans cible |
| ensco | 11 | 🎬 ensembles | −4 | **—** | faux positif : nombre à classer |
| eq2 | 11 | 🎬 produit | x | **A** | temps / étapes / paramètre continu exploré, sans cible |
| eq2disc | 11 | 🎬 parabole (paquet 12s : PAS servie en 11e, la sonde chargeait toutes les sources) | a / b / c ▶ | **A** | animation (▶) : le curseur est le temps de l'animation |
| eq2fact | 11 | 🎬 produit | x | **A** | temps / étapes / paramètre continu exploré, sans cible |
| formule | 11 | 🎬 oignon | + 32 − 32 | **—** | faux positif : opérations proposées |
| fracadd | 11 | 🎬 parts | − + − + | **C** | − / + découpe chaque part en k → toucher pour couper ; pas de cible imposée |
| gquot | 11 | 🎬 densite | Volume V (cm³) / Masse m (g) | **A** | V ou m (poignée ou curseur) : paramètre continu, pas de cible |
| idrem | 11 | 🎬 identites | Fais grandir b | **A** | temps / étapes / paramètre continu exploré, sans cible |
| litequiv | 11 | 🎬 tuyaux | Choisis x | **A** | temps / étapes / paramètre continu exploré, sans cible |
| litinterp | 11 | 🎬 allumettes | Nombre n de figures | **A** | temps / étapes / paramètre continu exploré, sans cible |
| proba | 11 | 🎬 frequence | Nombre de lancers ▶ | **A** | animation (▶) : le curseur est le temps de l'animation |
| proba | 11 | 🎬 arbre | Étapes ▶ | **A** | animation (▶) : le curseur est le temps de l'animation |
| pythrec | 11 | 🎬 charniere | Ouvre la charnière (angle en C) | **A** | temps / étapes / paramètre continu exploré, sans cible |
| simil | 11 | 🎬 agrand | Facteur k ▶ | **A** | animation (▶) : le curseur est le temps de l'animation |
| simil | 11 | 🎬 homothetie | Rapport k ▶ | **A** | animation (▶) : le curseur est le temps de l'animation |
| sys2 | 11 | 🎬 systeme | Pente m de la droite y = mx + p / ordonnée à l'origine p ▶ | **A** | animation (▶) : le curseur est le temps de l'animation |
| sys2 | 11 | 🎬 trains | Temps (min) | **A** | temps / étapes / paramètre continu exploré, sans cible |
| sysprob | 11 | 🎬 trains | Temps (min) | **A** | temps / étapes / paramètre continu exploré, sans cible |
| sysprob | 11 | 🎬 systeme | Pente m de la droite y = mx + p / ordonnée à l'origine p ▶ | **A** | animation (▶) : le curseur est le temps de l'animation |
| thales | 11 | 🎬 ombre | Hauteur du soleil / Place le bâton | **C** | « place le bâton » au curseur jusqu'à l'emboîtement → glisser le bâton (la hauteur du soleil reste A) |
| thales | 11 | 🎬 agrand | Facteur k ▶ | **A** | animation (▶) : le curseur est le temps de l'animation |
| volcone | 11 | 🎬 pyrcube | Assemblage (%) ▶ | **A** | animation (▶) : le curseur est le temps de l'animation |
| volcone | 11 | 🎬 archimede | Étapes ▶ | **A** | animation (▶) : le curseur est le temps de l'animation |
| volcone | 11 | 🎬 cone | Rayon de la base r / Génératrice g | **A** | temps / étapes / paramètre continu exploré, sans cible |
| eqfrac | 10 | Manipule | k | **B** | k ± (multiplier par k) → choix direct (toucher le dénominateur commun) ou taper |
| eqverif | 10 | Manipule | x | **C** | x ± pour « tester des valeurs » : le test EST la notion (vérifier une solution) ; mais c'est du tâtonnement → à trancher |
| fracmul | 10 | Manipule | Lignes coloriées | **B** | lignes ± → tirer le bord de la zone coloriée sur le carré |
| probeq | 10 | Manipule | n (le plus petit) | **B** | n ± jusqu'à la somme 48 → tirer la barre n (modèle en barres) |
| puiss | 10 | Manipule | Exposant | **C** | exposant ± = « descendre l'escalier » (÷ 2 à chaque marche) : le pas EST la régularité ; à garder ou en marches à toucher |
| rotation | 10 | Manipule | Angle α (°) | **B** | angle ± jusqu'au drapeau pointillé → faire tourner le drapeau au doigt autour de O | ✅ refait le 16.12
| airelat | 10 | 🎬 deroule | Dérouler / Hauteur h (cm) | **A** | temps / étapes / paramètre continu exploré, sans cible |
| disque | 10 | 🎬 roue | Fais rouler la roue (ou glisse-la) | **A** | temps / étapes / paramètre continu exploré, sans cible |
| disque | 10 | 🎬 disque | Réarrangement (%) ▶ | **A** | animation (▶) : le curseur est le temps de l'animation |
| echelle | 10 | 🎬 carte | Dézoomer → | **A** | temps / étapes / paramètre continu exploré, sans cible |
| eq1 | 10 | 🎬 balance | − 1 − 1 | **—** | faux positif : boutons d'opération des deux côtés (la notion) |
| eqverif | 10 | 🎬 balance | − 1 − 1 | **—** | faux positif : boutons d'opération des deux côtés (la notion) |
| pct | 10 | 🎬 cent | Pourcentage | **A** | temps / étapes / paramètre continu exploré, sans cible |
| pct | 10 | 🎬 pctsucc | Pourcentage | **A** | temps / étapes / paramètre continu exploré, sans cible |
| pente | 10 | 🎬 pente | Abscisse du point x ▶ | **A** | animation (▶) : le curseur est le temps de l'animation |
| polyreg | 10 | 🎬 pizza | Écarter les parts | **A** | temps / étapes / paramètre continu exploré, sans cible |
| probeq | 10 | 🎬 barres | Longueur de la barre n | **B** | longueur n réglée jusqu'au repère → tirer le bout de la barre |
| puiss | 10 | 🎬 echiquier | Case | **A** | temps / étapes / paramètre continu exploré, sans cible |
| reduire | 10 | 🎬 semblables | Longueur x | **A** | temps / étapes / paramètre continu exploré, sans cible |
| rotation | 10 | 🎬 calque | Tourne le calque (°) | **A** | temps / étapes / paramètre continu exploré, sans cible |
| sci | 10 | 🎬 sci | Zoom : de l'atome à la galaxie ▶ | **A** | animation (▶) : le curseur est le temps de l'animation |
| vol | 10 | 🎬 tranches | Hauteur (cm) | **A** | temps / étapes / paramètre continu exploré, sans cible |
| vol | 10 | 🎬 archimede | Étapes ▶ | **A** | animation (▶) : le curseur est le temps de l'animation |
| fracrep | 9 | Manipule | déplacer le point | **B** | curseur sous la droite graduée → glisser le point sur la droite |
| multdiv | 9 | Manipule | Rangées | **B** | rangées ± → tirer le coin du rectangle de jetons |
| valnum | 9 | Manipule | x | **B** | x ± jusqu'à la valeur 9 : tâtonnement → à revoir (la notion est la substitution, pas la recherche) |
| aire1 | 9 | 🎬 decoupe | Déplace le morceau | **C** | « déplace le morceau » au curseur → glisser le morceau |
| aire1 | 9 | 🎬 enclos | Longueur (m) | **A** | temps / étapes / paramètre continu exploré, sans cible |
| aire2 | 9 | 🎬 decoupe | Déplace le morceau | **C** | « déplace le morceau » au curseur → glisser le morceau |
| fracsimp | 9 | 🎬 parts | − + − + | **C** | − / + découpe chaque part en k → toucher pour couper ; pas de cible imposée |
| perim | 9 | 🎬 enclos | Longueur (m) | **A** | temps / étapes / paramètre continu exploré, sans cible |
| proptab | 9 | 🎬 propor | Quantité | **A** | temps / étapes / paramètre continu exploré, sans cible |
| symetries | 9 | 🎬 pliage | Plier | **A** | temps / étapes / paramètre continu exploré, sans cible |
| volpave | 9 | 🎬 patron | Plier | **A** | temps / étapes / paramètre continu exploré, sans cible |

## 2. Leçon vitesse (10e–11e CO, 4e France)

- **Manipule** (src/act_prop11.js) : les boutons − / + de la vitesse et de la durée sont remplacés par un geste qui EST la
  notion : on glisse le **point d'arrivée sur le graphe distance-temps** (la vitesse = la pente du trajet), la route en haut
  suit. Défis : (1) 150 km en 2 h 30 min, à comparer avec la droite du bus (40 km/h) → « à toi » : la vitesse (60) ;
  (2) glisser sur la droite des 80 km/h jusqu'à 100 km (lecture de la durée) → « à toi » : 140 km à 80 km/h, en minutes
  (105) ; (3) un train à 120 km/h pendant 45 min → « à toi » : 1 h 15 min à 120 km/h (150 km). Aides au lâcher (durée
  juste mais pas la distance, sur la droite mais pas à 100 km, 45 min = 0,75 h). Pas de vitesse moyenne sur deux trajets
  dans les défis (exclue en 10e, tests/parcours.html). Retiens : + « sur un graphe distance-temps, la vitesse est la pente ».
- **Visualisation « horaire »** : curseur de vitesse du scooter RETIRÉ (scooter fixe à 50 km/h, jamais une valeur de défi) ;
  reste le **temps qui s'écoule** (classe A), avec ▶ ; avec la pause, le bus rattrape le scooter à 2 h 30.
- **Rappel d'une question** : la figure à curseur DYN.vitesse (13.11) est retirée (règle du 15.12 : le rappel ne garde que la
  théorie ; le geste est dans la leçon).
- Essai écarté : ranger la leçon dans un morceau « 10p » (hors 9e) faisait −0,4 Ko en 9e mais +1,8 Ko gzip en 10e et
  au-delà (segment séparé, compressé à part) ; la leçon reste dans act_prop11.js.

## 3. Autres leçons refaites (B les plus fréquentes)

| leçon | classes | avant | geste | « à toi » |
|---|---|---|---|---|
| monomes | 10e–11e | − / + de m et n | tirer le bout de chaque rangée de facteurs x | x² · x⁶ ; x⁵ · x (x = x¹) |
| rac | 10e–11e | − / + du côté | tirer le coin du carré, puis du cube | côté d'aire 81 ; arête de volume 64 ; encadrer √30 |
| ucomp | 11e | − / + des m/s | tirer une barre à double échelle (m/s en haut, km/h en bas) ; piège 36 m/s ≠ 36 km/h | 15 m/s en km/h ; 72 km/h en m/s |
| eq2disc | 11e | − / + de c | glisser la parabole y = x² − 4x + c par son sommet | c pour une solution de x² − 6x + c ; Δ de x² − 4x − 5 |
| probeq2 | 11e | − / + de la largeur | tirer le coin du rectangle (longueur = largeur + 3), dessiné à l'échelle | la solution écartée (−8) ; un autre rectangle |
| rotation | 10e | − / + de l'angle (pas 30°) | tourner le drapeau puis l'aiguille en tirant sa pointe autour de O ; l'angle CUMULÉ garde le sens (−60° ≠ +300°) | deux rotations de +90° ; du 12 au 2 |

Toutes avec `manipLesson` (src/manip.js : poignées de saisie ≥ 44 px à 360 px, objectif vérifié au lâcher, clavier),
construites au premier affichage (une page sans manip.js charge quand même le fichier). Messages de réussite sans TeX
(affichés tels quels dans la zone « à toi »).

Code mort retiré en compensation (versions à boutons − / + ÉCRASÉES dans l'app par act_manip2.js ou act_11d.js, donc
jamais servies) : utemps (act_prop11.js), reduire, distrib, idrem, factor (act_litt11.js), rac (act_ch11c.js). C'est une
petite part de la décision en attente « retirer les définitions écrasées » (/entretien), limitée aux fichiers touchés.

## 4. Poids (octets gzip, tools/poids.py, premier chargement / tous chapitres vus)

| classe | master 8c41883 | branche | écart | plafond | reste |
|---|---|---|---|---|---|
| 9e | 1'162'048 | 1'160'774 | −1'274 | 1'138 Ko | 4,4 Ko |
| 10e | 1'371'340 | 1'371'147 | −193 | 1'348 Ko | 9,0 Ko |
| 11e tous vus | 1'524'354 | 1'524'161 | −193 | 1'496 Ko | 7,6 Ko |
| 1re tous vus | 1'636'394 | 1'636'201 | −193 | 1'606 Ko | 8,2 Ko |

Aucun plafond touché. Arrêt volontaire après la rotation : la compensation par le code mort est consommée ; les leçons
suivantes ajouteraient ≈ 0,4 à 0,8 Ko par leçon (10e et au-delà) sur la marge commune.

## 5. Tests

Pages de thème enrichies (pas de nouvelle page) : tests/manip.html (vitesse, monomes, rac, ucomp, eq2disc, probeq2,
rotation : vrais gestes, aides au lâcher, réponse fausse refusée, plus aucun curseur dans le défi ; act_10b.js et
act_11d.js ajoutés à la page), tests/visu.html (horaire : une seule commande, le temps ; manip.js et act_manip2.js
ajoutés, ordre de l'app), tests/pas_a_pas.html (plus de curseur dans le rappel vitesse), tests/mathjax.html (manip.js) ;
anciens contrôles à boutons retirés de tests/actives.html, actives_11.html, act_10b.html, act_11d.html.
Captures 360 px avant / après : tests/_shots/contenu/curseurs/ (vitesse, horaire, monomes, rac, ucomp, eq2disc,
probeq2, rotation).

Suites ciblées (manip, actives, actives_11, visu, pas_a_pas, mathjax, questions, act_11d, act_10b) : aucun échec.
Suite complète (build.py puis tools/run_tests.sh, 16.12) : 129 pages, aucun échec, code 0.

## 6. Reste à faire (B, par fréquence) et décisions pour l'enseignant

Reste B : litelab (9e–10e), eq2, eq2fact, gquot (11e), eqfrac, fracmul, probeq (10e), fracrep, multdiv, valnum (9e) ;
visualisation barres (probeq). C : eqverif, puiss ; visualisations decoupe, ombre (bâton), parts, diviseurs.

À décider :
1. Visualisation « horaire » : curseur de vitesse retiré, le temps seul (▶) gardé. D'accord ?
2. Rappel d'une question : figure à curseur retirée pour la vitesse ; la seule autre figure à curseur d'un rappel est
   DYN.optim (1re Collège et au-delà) : même traitement ?
3. Code écrasé retiré dans les fichiers touchés (utemps, reduire, distrib, idrem, factor, rac) : à confirmer (petite part
   de la décision /entretien en attente).
4. Leçons avec DEUX manipulations de la même chose (visualisation + Manipule) : rotation (calque qu'on tourne), eq2 et
   eq2fact (produit : curseur x), gquot (densité), probeq (barres). Proposition : quand le Manipule devient un geste, la
   visualisation de la leçon ne garde que le « voir » (animation ▶), ou sort de la leçon (reste dans 🎬 Revoir).
5. litelab et valnum (trouver x par essais) : le tâtonnement est-il la notion (essai-erreur) ou faut-il un autre geste
   (remonter la machine) ? eqverif : « tester des valeurs » est la notion ; garder les − / + ?
6. Vitesse en 10e : le Devine (aller 60, retour 40 → 48 km/h) et le Retiens parlent de vitesse moyenne sur deux trajets,
   que la 10e n'a pas (questions exclues) : réserver ce Devine à la 11e ?
