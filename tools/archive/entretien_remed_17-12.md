# /entretien — seance#remed rendu déterministe (17.12.2026)

## Problème
`tests/seance.html#section=remed` utilisait `Math.random` (tirages « avant » et recherche de la forme dans `nextQuestion`,
src/app.js ≈ l. 2812–2817). Sur une même version, « même forme » (11e) variait de 58 à 77 sur 106 ; seuil 0,6 × n = 63,6
⇒ échec environ une fois sur deux.

## Correction (tests seulement, src/ intact)
- Pendant la section, `Math.random` est remplacé par un générateur graîné (mulberry32) et rendu dans un `finally`
  (avec `renderQuestion`).
- 4 graines FIXES par profil (`20261217 + classe + g × 7919`, g = 0…3), résultats cumulés : on mesure la valeur
  moyenne et non un seul tirage. Avec une seule graine, l'écart selon la graine restait de ± 8 sur 106 (58 à 77
  sur 12 graines) : choisir « une graine qui passe » serait revenu à baisser le seuil en douce.
- Seuils inchangés (n > 15, ap ≥ 3 av, ap ≥ 0,6 n, simple ≥ simpleAv, simple ≥ 0,9 n), appliqués aux totaux.
- Durée de la section : ≈ 12 s seule (4 fois plus de tirages).

## Valeurs (identiques sur 3 passages)
| Profil | n | même forme avant → après | seuil 0,6 n | pas plus de chiffres |
|---|---|---|---|---|
| CH 11e | 424 | 36 → 269 (0,634) | 254,4 | 297 → 417 |
| FR 4e | 104 | 8 → 63 (0,606) | 62,4 | 84 → 104 |

Le test passe, mais la marge est mince (FR 4e : une question). Distribution sur 12 graines (page de diagnostic hors suite,
sans les tirages « avant ») : 11e 58–77 / 106 (moyenne 0,64) ; 4e FR 15–21 / 26 (moyenne 0,68). Mesure du 08.12 : 78/106
et 19/26 : la remédiation rejoue en moyenne MOINS souvent la même forme qu'au 08.12.

## Diagnostic : pourquoi la même forme est moins souvent rejouée
1. **Toutes les formes manquées n'existent qu'au niveau 2** : pour chaque cas raté (≈ 60 couples notion / graine en 11e,
   19 en 4e FR), la forme de la question ratée apparaît 0 fois sur 300 tirages au niveau 1. La recherche au niveau 1
   (12 tirages) ne peut donc jamais réussir ; seule la recherche au niveau de la question ratée (12 tirages, avec
   « pas plus de chiffres ») peut la retrouver.
2. **Formes plus nombreuses au niveau 2** depuis le 08.12 (enrichissement de la variété : gquot 34 formes, ucomp 27,
   vitesse 23, simil 19, formule 18…) : chaque forme est plus rare (fréquence 2 à 10 % : ucomp « granit » 10/300,
   « oiseaux » 7/300, gquot 5–6/300, sys2 « fraction » 7/300, vol « aquarium » 8/300). Avec 12 tirages et p = 5 %,
   la forme n'est retrouvée qu'une fois sur deux ; avec p = 2 %, une fois sur cinq.
3. Notions les plus touchées (ratées 12/12 graines) : 11e affine « expr-graphe », volcone « conr-k », formule « cone » et
   « milieu », eq2disc « autre-solution », pythrec « racines », ucomp, demoalg ; 4e FR puiss « astuce », ucomp.
   Ce n'est pas une régression de la nuit (cf. ETAT 17.12) : c'est la dilution des formes par l'enrichissement.

## Proposition (NON appliquée, décision de l'enseignant / agent /app)
Dans `nextQuestion` (src/app.js, bloc « 08.12 … MÊME contexte d'abord ») : quand la forme n'a pas été trouvée au niveau
inférieur, chercher au niveau de la question ratée avec **plus de tirages** (40 à 60 au lieu de 12 ; tirages à graine,
coût négligeable : Engine.make ≈ 0,1 ms) : p = 5 % → 87 à 95 % de réussite au lieu de 46 %. Variante plus propre :
une option de `Engine.make` qui force la forme (ctx) quand le générateur la connaît, puis seulement les nombres les plus
simples. Après le changement, la section remed (graines fixes) donnera la nouvelle valeur ; mettre à jour la mesure du
commentaire de la section.

## Second défaut trouvé : garde-fou de la section evacom jamais rendu
La section `evacom` remplace `R.rand` par un compteur (« boucle sans fin » au-delà de 200'000 tirages, remis à zéro
seulement par `EVACOM.build`) et ne le rendait jamais : le compteur continuait dans toutes les sections suivantes.
Avec 4 graines, remed dépassait les 200'000 tirages : remed et entrelacement en EXC dans la page entière (alors que
remed seule passait). Correction : `finally { R.rand = r0; EVACOM.build = b0; }` en fin de section evacom.
Ce défaut existait déjà : remed et entrelacement tournaient jusqu'ici avec un compteur proche du plafond.

## Contrôles
- remed seule (#section=remed) : 3 passages identiques (ci-dessus).
- seance.html entière, 5 passages : 16/16 sections vertes les 5 fois ; remed identique à la section seule
  (269/424 et 63/104) les 5 fois.
- Autres valeurs qui varient d'un passage à l'autre (Math.random), avec leur marge :
  - entrelacement « Révision famille » : 9e 73–81 % (seuil 50), 10e 66–73 % (50), 11e 48–56 % (35), 1re 76–80 % (50) :
    marge confortable, laissé tel quel ;
  - free (bases, thèmes consécutifs identiques), evacom (sujet d'exemple), variete (exemples), jumelles (« sans la
    règle ») : valeurs affichées sans seuil (seuls « défauts » / jumelles « avec » comptent, toujours 0).
  Aucune autre section instable.

## Suite complète (17.12, après les deux commits)
128/129 pages vertes. Seul échec : `questions.html#qcm`, intermittent (1 passage sur 4 en relançant la page : 3 verts,
1 échec), sans lien avec seance.html : « volmanq-3 valeur délirante : 0{,}8 pour 8{,}5 » (un distracteur QCM dix fois
trop petit, `qcmPlausible`, src/qcm.js). Le nombre de notions avec QCM varie aussi (210 / 211 sur 237 : trinfact).
À traiter par /contenu (src/ non touché ici).
