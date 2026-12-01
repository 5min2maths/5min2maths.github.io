# /contenu — 01.12 soir (branche `agent/contenu`) : décisions de l'enseignant du 01.12, commentaires de testeurs, défis de 9e

Sources : `tools/ETAT.md` (« DÉCIDÉ le 01.12 vers 16 h »), rapports `contenu_10e_ch2-6_01-12.md`, `contenu_10e_ch7-9_01-12.md`,
`contenu_10e_ch10-14_01-12.md`, `contenu_3d11-10e_01-12b.md`, `contenu_11e_ch1-4_01-12.md`.

## Commits
| commit | contenu |
|---|---|
| 18368bb | eqverif N1 sans x² (10e) ; vase et bille sans débordement ; boîte de balles de forme variée (11e) ; pythrec trois longueurs différentes ; série : écart dans l'énoncé et le corrigé |
| (suivant) | défis de 9e au niveau de la 9e (`src/riche_9.js` paquet 9s, pyramide en 10e dans `src/defis_9.js`, `HORS_CO[9]` dans `src/engine.js`), plafond de poids 9e 1443 → 1450 Ko, contrôles dans `tests/defis9.html`, ce rapport, ETAT |

## 1. 10e (décisions)
- **π = 3 mélangé** : déjà en place (rapports du matin), vérifié par tirages (300 par notion × niveau, profil 10e) : disque N1 51 « π = 3 » /
  204 π exact, N2 63 / 146, N3 169 / 131 ; aire3 N2–N3, vol N2–N3, airelat N1, voldecomp N2–N3, grandmanq N1–N3 en π = 3. Rien à changer.
- **monomes N3, puiss N3, racenc N2 de 10e** : servis (300 / 300 tirages avec `q.co` = [10] ; HORS_CO[10] n'écarte que les anciennes
  formes de ces niveaux). Rien à changer.
- **Périodiques mixtes au N3 seulement** : fracper N1 / N2 sans per-mixte ; N3 per-mixte et per-mixte2 ; fracconv : per2 / permixte au N3. Rien à changer.
- **Prisme (Q12.2) : hypoténuse donnée** : c'est le cas (« triangle rectangle de côtés 5, 12 et 13 cm, l'angle droit entre 5 et 12 »). Rien à changer.
- **Gardés tels quels** : pièges non proportionnels N3 de prop, tableau de ax² N3 de tabval, aire par l'apothème donné, moyenne lue,
  pyramides N3 de pythfig, poutre sans figure.
- **eqverif N1 sans équation avec x²** (FAIT) : `v27-ver-seul` retiré du N1 ; « tous les nombres sont solutions » (verif-tous) au N1,
  technique à part (TECH de 10e : tester ; trouver un coefficient ; compter les solutions ; x²). N1 : lequel, lequel-rel,
  verif-trouve, verif-tous (0 x² sur 300 tirages). L'exercice riche « Est-ce une solution ? » (x² + P = Sx) passe du niveau 1 au niveau 2.

## 2. 3D (11e)
- **Vase et bille** : l'eau ne déborde jamais (eau ≤ vase − bille − 40 cm³, place libre ≥ 20 cm³) ; énoncé « Quelle place reste
  libre… ? L'eau déborde-t-elle ? », plus de « nombre négatif » ; piège nouveau « oublier la bille ». 107 tirages, 0 négatif.
- **Perspective du cylindre en QCM** : gardée.
- **Boîte de balles** : boîte cylindrique OU pavé à base carrée, ajustée ou avec 1 à 2,5 cm de place au-dessus (hauteur donnée).
  balles-pct : 65 tirages, 31 valeurs différentes, 66,67 % dans 18 % des cas seulement (cylindre ajusté) ; même variété pour le
  volume d'air. Pièges : forme de la boîte, 2/3 appliqué hors du cylindre ajusté.

## 3. 11e
Rien à faire (décisions « gardé ») : niveau 1 = automatismes de 11e, périodiques et 10ⁿ au N3, trapèze isocèle sans figure,
Terre–Mars en s, circuit en min.

## 4. Commentaires de testeurs (données)
- **pythrec-1** (« 3 4 4 ») : la forme « combien de ces triangles sont rectangles ? » fabriquait le non-rectangle en changeant
  l'hypoténuse de ±1 (3-4-5 → 3-4-4, 5-12-13 → 5-12-12). Désormais trois longueurs toutes différentes (et triangle possible).
  Sonde : triplets de pythrec N1–N4 (300 tirages), aucun doublon.
- **serie-2** (4e Collège, « je ne vois pas l'écart ») : forme rang-precision : l'énoncé définit S, S_n (n premiers termes, de
  k = 0 à n − 1) et l'écart ; le corrigé calcule S, l'inégalité, puis l'écart pour n (< ε) et pour n − 1 (≥ ε) ; dernière étape
  et piège n − 1 citent la valeur de l'écart. 113 tirages : écart toujours affiché.
- **log-4** (« Ajouter touche ln ») : la touche ln / eˣ apparaît bien quand l'énoncé ou le corrigé passe par ln (log N2 : 183 / 300 en
  2e et en 4e Collège). **À signaler (src/app.js, pas modifié)** : les questions en **log de base 10** n'ont aucune touche « log » ;
  surtout « Résous 10^x = 3000 (valeur exacte avec log, ou au centième) » (log N2) et les « log 5 + log 200 » (réponse entière,
  pas besoin de touche). Proposition : touche « log » quand `\log` sans indice figure dans q.q + q.sol (comme lnKeys).
- Lignes ajoutées à `tools/commentaires_traites.txt` (dépôt principal, fichier non suivi).

## 5. Défis de 9e (niveau 4) au niveau de la 9e
Méthode : sonde `tests/_d9.html` (non commitée) : `Engine.make` SANS graine en profil 9e (comme l'app : HORS_CO appliqué ; avec
graine, HORS_CO n'est pas appliqué), 40 tirages par notion du programme de 9e (49 notions), contextes et parties relus.

Hors programme de 9e trouvé et écarté (`HORS_CO[9]`, `src/engine.js`) :
- valnum : chute (5t² = 80 → racine carrée), freinage (v² = 8'100), fahrenheit (C négatif, équation) ;
- tradexpr : programme et phrases avec un nombre négatif (produit de relatifs, (−7)²) ;
- litelab : rectangle, âges, triangle isocèle (« Valeur de x pour… » = équation ; même règle que DEF_EQ10 en 10e) ;
- fracper : mixte1, mixte2, pure2 (périodes mixtes ou de deux chiffres : 9e = un chiffre) ; fracconv : « periodique » (0,2727…) ;
- isom : deux-symetries (composée de symétries : pas en 9e) ;
- solides : la pyramide (3D de 9e : cube, pavé, prisme) est réservée à la 10e (`co: [10]`), le prisme reste.

Défis nouveaux réservés à la 9e (`co: [9]`, fin de `src/riche_9.js`, paquet 9s chargé par la 9e seule — dans defis_9.js ils alourdissaient toutes les classes de 6–7 Ko) :
- valnum : pointure P = 1,5 · (L + 1,5) ; F = 1,8 · C + 32 avec C positif (hausse de k °C) ; pizzeria P = a·p + b·b + livraison.
- litelab : allumettes (kn + 1, motifs complets avec M allumettes) ; tables en rangée (2n + 2, tables pour G invités) ; cinéma (pa·a + pe·e).
- tradexpr : programme à nombres positifs (« × m, + a, ÷ 2, − le nombre » : résultat pour 9, 2,5 et 100 ; constant si m = 2).
- fracper : neuvièmes (0,bbb… en fraction, somme, différence) ; partie entière (k,ccc…) ; irréductible (0,333…, 2,666…, somme entière).
- fracconv : trois résultats de test (fraction, décimal, % → %, points sur T).
- solides : cubes peints (n = 4 à 6 : 2 faces, 1 face, aucune) ; armature de prisme (fil, armatures complètes, reste).
- utemps (une seule forme avant) : relais (min s → s, total, min + s), tram (arrêts intermédiaires), playlist.
- isom : symétrie d'axe vertical / horizontal (coordonnées, AA', aire conservée).
- arith (une seule forme avant) : arbres autour d'un terrain (PGDC), cyclistes sur une piste (PPMC).
- angtri : angle extérieur et sa bissectrice.
Après : chacune de ces 10 notions a au moins 3 contextes en 9e ; réponses acceptées (fractions tapées comprises : `PB` garde la
valeur exacte d'une fraction au lieu de l'arrondir à 10⁻⁶), aucune valeur 0 ou 1, aucun « undefined ».
Contrôle permanent : `tests/defis9.html` (section defis9) vérifie ce que l'app sert en 9e au niveau 4 (pas de racine,
d'équation, de produit de relatifs, de période mixte, de pyramide, de composée ; ≥ 3 contextes). La page charge maintenant
`trx.js` et `perco.js` (isom, ensco, numer, fctlec n'y étaient pas définis : `fromCode` échouait sur le défi isom).

Non touché (déjà au niveau ou décision prise) : prio, fracadd, diagr, prop, decread… volpave, proptab, change, agrand, angtype,
quadri, symetries, premiers, relrep, reladd ; ensco (inchangé, décision), numer (gardé), fctlec (kayak, taxi, électricité).

## Tests
- Après les décisions (18368bb) : corrige_valeur #jeu=ch, defis, fr, rouge ; questions#section=qcm ; parcours#section=niv10,
  exemples30 ; ref_co ; perco ; poids : 11 pages, aucun échec.
- Après les défis de 9e : même série + defis9 : tout vert sauf poids (défis dans defis_9.js : +6–7 Ko pour toutes les classes) →
  bloc déplacé dans le paquet 9s ; poids, defis9, ref_co, parcours#section=niv10, corrige_valeur#jeu=defis : aucun échec
  (9e 1450 Ko gzip, plafond relevé de 1443 à 1450).
- `tools/poids.py ordre` : d'abord rouge en 10e–14e (sources : les défis du paquet 9s entraient dans le tirage à graine des autres
  classes ; en ligne, le paquet n'y est pas chargé). Corrigé : fonction de défi marquée `g.co = [9]`, `Engine.build` ne tire
  pas un défi PROBX dont `f.co` exclut la classe (avec profil), empreinte PROBX restreinte comme VAR / VARX dans poids.py.
  Ensuite : 39 contrôles, aucun échec. Puis defis9, corrige_valeur#jeu=defis, poids : aucun échec ; `tools/test_nom.py` : ok.
- Sondes non commitées : `tests/_dec01.html` (décisions, commentaires), `tests/_d9.html` (défis servis en 9e), `tests/_fc.html`.

## À décider / à signaler
1. Touche « log » (base 10) au pavé quand l'énoncé ou le corrigé contient `\log` (src/app.js, session principale).
2. fracconv « magasins » en 9e : le troisième magasin fait « + 10 % puis − 0,25 » (pourcentages successifs = 10e, pctvar) ; gardé
   pour l'instant (une partie sur trois) : l'écarter en 9e ?
3. Défis de 9e nouveaux : planche à relire par l'enseignant (exactitude seulement) si souhaité.
