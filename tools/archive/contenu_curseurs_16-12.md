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
| monomes | 10–11 | Manipule | m / n | **B** | m et n ± jusqu'à x⁷ : tâtonnement → glisser les facteurs x d'un produit (tuiles) ou taper |
| rac | 10–11 | Manipule | Côté | **B** | côté ± jusqu'à l'aire 49 → tirer le coin du carré (aire qui grandit) |
| vitesse | 10–11 | Manipule | Vitesse (km/h) / Durée (min) | **B** | durée et vitesse ± jusqu'à une distance cible → point d'arrivée glissé sur le graphe distance-temps |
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
| eq2disc | 11 | Manipule | c | **B** | c ± jusqu'à 1 / 0 solution → glisser la parabole verticalement (c = décalage) |
| eq2fact | 11 | Manipule | x | **B** | x ± jusqu'à x² = 3x → idem (glisser x) |
| formule | 11 | Manipule | − 4 | **—** | faux positif : boutons d'opération (« − 4 »), pas un curseur |
| gquot | 11 | Manipule | Volume (cm³) | **B** | volume ± jusqu'à > 100 g → poser des cubes / tirer le bloc |
| parenth | 11 | Manipule | + 2x − 5 | **—** | faux positif : boutons = termes à toucher (« + 2x », « − 5 »), pas un curseur |
| probeq2 | 11 | Manipule | largeur x | **B** | largeur ± jusqu'à l'aire 40 → tirer le coin du rectangle |
| ucomp | 11 | Manipule | Vitesse (m/s) | **B** | m/s ± jusqu'à 36 km/h → tirer la barre « en 1 s » (double échelle, comme utemps) |
| airepyr | 11 | 🎬 apotheme | Tourner la pyramide / Hauteur h | **A** | temps / étapes / paramètre continu exploré, sans cible |
| angles | 11 | 🎬 paralleles | Tourne la sécante (ou glisse la poignée dorée) | **A** | temps / étapes / paramètre continu exploré, sans cible |
| angles | 11 | 🎬 inscrit | Promène M sur le cercle | **A** | temps / étapes / paramètre continu exploré, sans cible |
| cercthales | 11 | 🎬 equerre | Fais glisser l'équerre | **A** | temps / étapes / paramètre continu exploré, sans cible |
| ensco | 11 | 🎬 ensembles | −4 | **—** | faux positif : nombre à classer |
| eq2 | 11 | 🎬 produit | x | **A** | temps / étapes / paramètre continu exploré, sans cible |
| eq2disc | 11 | 🎬 parabole | a / b / c ▶ | **A** | animation (▶) : le curseur est le temps de l'animation |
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
| rotation | 10 | Manipule | Angle α (°) | **B** | angle ± jusqu'au drapeau pointillé → faire tourner le drapeau au doigt autour de O |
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
