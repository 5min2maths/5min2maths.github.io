# /contenu — vrais N3 de la 9e (17.12 nuit, MUST 3 « difficulté solide »)

Suite du rapport `contenu_attributs9_17-12.md` (803 formes de 9e lues, 14 notions à moins de 3 vrais N3).
Recommandations validées par la session principale : écrire les vrais N3 manquants, passer au N2 les trois N1 que la règle
classe N2, descendre ordgr partage / quotient une fois ordgr assez fourni au N3.

## Vrais N3 par notion (règle exécutable `tools/diff_attr.py`, comme `tools/must.py`)

| Notion | Avant | Après | Formes ajoutées (ctx) |
|---|---|---|---|
| valnum | 0 | 3 | tarif-inverse, seuil-tarif, formule-boite |
| fracadd | 1 | 3 | club-ecart, expose-min |
| utemps | 1 | 3 | tournoi, depart-differe |
| dec10, deccomp, decmul, ordgr, premiers, prio, reladd, symetries, uaire, ulong, uvol | 2 | 3 | colliers, concours, carburant-semaine, vente-estim, facteurs-devinette, camp-car, amplitude, compo-inverse, domaine-ha, bobine, citerne |

**Notions de 9e avec ≥ 3 vrais N3 : 35 / 49 → 49 / 49.** Formes de 9e servies : 803 → 821, toutes lues (attributs « lu »).
Divergences niveau déclaré / règle : 138 → 133 (les 5 formes déplacées ci-dessous ne divergent plus).

## Les 18 formes (toutes : plan en 1re étape, pas de figure, pas de QCM, l'élève produit l'étape clé)

| Notion | ctx | Idée | Exemple tiré |
|---|---|---|---|
| valnum | tarif-inverse | formule de location donnée, somme payée par plusieurs amis → durée (inverse) | P = 15 + 4,5·h ; 4 amis paient 114 CHF → 3 h |
| valnum | seuil-tarif | deux tarifs en formules ; dès combien d'entrées A est strictement moins cher (piège de l'égalité) | 30 + 2n contre 4n → 16 entrées |
| valnum | formule-boite | largeur et hauteur à calculer avant de remplacer dans l'aire d'un pavé | L = 12, ℓ = L − 4, h = ℓ : 2 → 352 cm² |
| fracadd | club-ecart | deux fractions d'un effectif, le reste ; écart entre le dernier et le premier groupe | 300 membres, 1/6 et 2/5 → 80 |
| fracadd | expose-min | fractions d'heure utilisées, reste du temps prévu, en minutes | 2 h − (2/5 + 1/2) h → 66 min |
| utemps | tournoi | parties en h décimales, pauses (n − 1), temps restant avant la fermeture | 4 × 0,4 h + 3 × 12 min, 13 h 30 → 17 h 30 : 108 min |
| utemps | depart-differe | départ différé : heure de démarrage (inverse), puis attente | 1,4 h, fin 20 h 10, il est 14 h 55 → 231 min |
| dec10 | colliers | 1000 objets en kg → 100 objets en g, plus le contenant | 1000 perles 1,35 kg, fermoir 6,8 g → 141,8 g |
| deccomp | concours | trois essais par athlète, classement au meilleur (3,7 contre 3,91…) | place de Mia → 3e |
| decmul | carburant-semaine | aller-retour × jours, L aux 100 km, prix au litre (arrondi au centime) | 5,8 L/100 km, 24 km, 1,85 CHF, 5 jours → 25,75 CHF |
| ordgr | vente-estim | estimation imposée (quantités et frais à la dizaine, prix à l'unité) d'un bénéfice | 59 × 5,90 + 67 × 2,20 − 94 → 410 CHF |
| premiers | facteurs-devinette | nombre d'un intervalle aux seuls facteurs 2, 3, 5… et une condition (unicité vérifiée) | 2, 3, 5 entre 100 et 200, multiple de 9 → 180 |
| prio | camp-car | inverse : pension d'un élève, sa part du car, le car entier | 4 nuits à 35 CHF, 175 CHF chacun, 22 élèves → 770 CHF |
| reladd | amplitude | plus basse + écart = plus haute, puis lundi (décimaux relatifs, résultat parfois négatif) | −10,7 + 17,7 − 7,3 → −0,3 °C |
| symetries | compo-inverse | sans figure : défaire une symétrie puis une translation (vecteur de M à N) | P'(−7 ; 3), M(0 ; 1) → N(5 ; 5) → abscisse de P = 2 |
| uaire | domaine-ha | champ en m² → ha, plus un pré, moins des ares vendus | 180 × 120 m + 1,8 ha − 48 a → 3,48 ha |
| ulong | bobine | ruban en m plus nœud en cm, pour n emballages ; reste en cm | 12 × (0,85 m + 30 cm) sur 20 m → 620 cm |
| uvol | citerne | m³ → L, arrosoirs en L, bouteilles en cL ; reste en L | 3 m³ − 18 × 11 L − 140 × 50 cL → 2'732 L |

Contextes variés (ctx neufs, aucun repris d'une autre forme de 9e) ; pièges qui nomment l'erreur (part fixe, pause de trop,
1 ha = 100 a, aller-retour…), jamais la réponse (vérifié : aucun message ne contient la réponse, ni « 60 » ni « 100 »
quand ils coïncideraient) ; indices propres (`indicesForme`, 9e seule) ; nombres jamais triviaux.
**Recalcul indépendant** : 1'257 tirages des 18 formes relus par un script Python qui relit l'énoncé et refait le calcul
(sans le code de l'app) : 0 écart, 0 réponse 0 ou 1, 0 nombre mal formé, unicité de la devinette vérifiée ;
`checkAnswer` accepte la réponse (virgule ou point ; 25,75 pour l'arrondi au centime).

## Déplacements (listes de 9e seulement)

| Forme | Avant | Après | Raison |
|---|---|---|---|
| arith ppcm | N1 | N2 | règle : PPMC de nombres à deux chiffres (135 et 60), calcul écrit |
| diagr v27-moy-saut | N1 | N2 | règle : somme de cinq nombres à trois chiffres, calcul écrit |
| utemps train | N1 | N2 | règle : conversion puis somme (deux étapes) |
| ordgr partage, quotient | N3 | N1 | arrondis dits puis une division : automatisme ; ordgr N3 = placer-virgule, charge, impression, vente-estim (4 formes, 3 vrais N3) |

Garde-fous vérifiés sur tirages : N1 arith 4 formes, diagr 5, utemps 12 ; N2 et N3 ≥ 4 ; mêmes compétences servies
(les ctx neufs ajoutés aux listes de formes des lignes 9GM1.01, 9GM1.04–06, 9NO1.05, 9NO3.02, 9NO5.04, 9NO6.09 de
`tools/ref_co.py`, FORMES9). Aucun verdict de l'enseignant touché (géométrie 9e sans figure = « texte » : compo-inverse).

## Poids : chapitres à la demande

Écrites dans le code de la 9e chargé d'office, les 18 formes coûtaient **+10 Ko gzip** (1'134 → 1'144 pour un plafond de 1'138).
Elles sont donc en **trois chapitres différés** à la fin de `src/riche_9.js` (mécanisme du 08.12, comme `reflexion.js` pour la 9e) :
décimaux (dec10 deccomp decmul ordgr prio), grandeurs (ulong uaire uvol utemps), autres (premiers reladd fracadd valnum symetries).
Chaque chapitre est chargé avant le premier écran si l'une de ses notions est en classe, en préparation ou déjà travaillée,
sinon à la demande. Les déplacements restent dans le code chargé d'office (lignes courtes).

| 9e | master | branche |
|---|---|---|
| premier chargement (plafond 1'138) | 1'134 Ko | 1'135 Ko |
| tous chapitres vus (pas de plafond en 9e) | 1'146 Ko (2 chapitres) | 1'157 Ko (5 chapitres) |

## Registres et contrôles

- `tools/diff_attr.json` : 18 entrées « lu » ; niv des 5 formes déplacées ; `tools/diff_attr_connues.txt` (`--connues`) : 5 lignes en moins.
- `tests/difficulte_exp.js` (CH9, 15 notions), `tests/suisse_ref.js` régénéré (`--voir` d'abord : notions de 9e seulement).
- `src/riche_9.js` : bloc REF9 régénéré par `tools/ref_co.py` (riche_10.js et ref_co.js inchangés).

## Suite complète

1er passage : 128 pages vertes sur 130 pages testées, `tests/enonces.html` en échec sur 2 sections, corrigées :
- `pieges_reponse` : deccomp chiffre-manquant (forme existante, révélée par le nouveau tirage) citait les deux chiffres des
  centièmes, dont la réponse → « Avec ce chiffre, les dixièmes sont égaux : compare encore les centièmes. » ;
- `causes` : le piège « dénominateurs additionnés » d'expose-min était reconnu comme cause fracden alors que sa valeur est une
  conséquence (minutes restantes) → message reformulé hors de la cause (« Mets les deux fractions au même dénominateur… »).
2e passage (après régénération de tests/suisse_ref.js) : 130 pages, **aucun échec**.

## À décider (enseignant)

1. **Plafond « tous chapitres vus » de la 9e** : il n'existe pas (la 9e n'avait pas de chapitre différé quand il a été posé) ;
   1'157 Ko aujourd'hui. En poser un (mesure + 15 Ko, comme les autres classes) ?
2. compo-inverse demande une seule coordonnée (abscisse ou ordonnée) ; les autres formes de symétrie de 9e demandent le point
   « x ; y ». Passer au point entier ?
3. reladd amplitude n'a que deux étapes (vrai N3 par « données à chercher, méthode à trouver ») : suffisant, ou une 3e étape ?
