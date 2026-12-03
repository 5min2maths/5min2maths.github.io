# /contenu — 03.12.2026 (soir) : 6e française « prête pour le test » (branche `agent/contenu`)

Profil `{ system: "FR", grade: 6, track: "college" }`. Aucune donnée d'élève lue. Sources (données, lues avec pdftotext,
rien recopié) : programme du cycle 3 (BO n° 16 du 17.04.2025), « Exemples de réussite » 6e (2025), repères annuels de
progression du cycle 4 (2019, pour ce qui est réservé à la 5e). Étalons : `tools/niveau_fr6.md` (attendus de fin de 6e,
3 à 5 exercices types par thème, liste de ce qui est hors programme en 6e). Référentiel et vocabulaire français seulement
(REF_FR, domaines du programme, €, « 1 200 »).

## Mécanisme (le même que le Collège, adapté à la France)

- Morceau **« fr6 »** à la fin de `src/fr_act.js`, chargé par la 6e française seule : nouvelle clé de chargement **FR6**
  (`build.py` : `CLASSES["FR6"]` = collège français + fr6, mêmes morceaux retirés que FRc ; chargeur : 6e → FR6 ;
  `tools/poids.py` et `tests/poids.html` suivent). Les 5e, 4e et 3e françaises ne le chargent pas (4e FR 1583 Ko inchangée).
- Une entrée VARX par notion et par niveau, marquée **`f.fr = [6]`, `f.co = []`, `f.only`** ; `Engine.build` accepte `f.fr`
  comme `f.co` (classes françaises). `f.co = []` : les réserves `old()` des classes « prêtes » (9e, 10e, Collège) écartent
  toute fonction marquée `f.co` ; sans cela elles tiraient les entrées de 6e et les tirages suisses changeaient (vu par
  `tools/poids.py ordre`, corrigé). Chaque question porte `q.fr = [6]` : `horsCO` la refuse à tout autre profil.
- **`PRETFR6`** (`src/engine.js`) : les notions prêtes de 6e ne passent plus par `UPFR` (niveaux propres).
- **TECH et COMPS de 6e** par accesseurs (profil FR 6e seulement ; les autres classes lisent la valeur précédente).
- Filtres de 6e dans le morceau : jamais de résultat négatif ; « fraction irréductible » (notion de 4e–3e) devient
  « fraction simplifiée au maximum » (énoncés, corrigés, pas à pas) ; formes du générateur triées par type (`gen(…, re, no)`).
- **Jour J** (`src/qcm.js`, `jjRefRows`) : en 6e française, **une ligne par attendu de fin de 6e** (REF_FR, intitulé officiel)
  touché par les notions de l'évaluation, comme le CO ; les autres classes françaises gardent leurs lignes (`JJ_REF_FR = [6]`).

## Notions (27, niveaux 1 = automatismes, 2–3 = exemples de réussite de fin de 6e ; défis 4 inchangés)

Chaque niveau : ≥ 3 techniques et ≥ 4 formes (sonde : 80 tirages par notion × niveau).

| Domaine | Notions | Formes nouvelles (≈ 150) | Retiré en 6e (hors programme) |
|---|---|---|---|
| Nombres entiers et décimaux | decread, deccomp, decarr, dec10, multdiv, decprob, decadd, decmul, decdiv, ordgr | nombre de centièmes ≠ chiffre des centièmes, milliards en millions, unités et dixièmes mêlés, demi-droite graduée (0,1 ; 0,01 ; intervalle partagé en 4 ou 5), milieu, compter les décimaux intercalés, 1/3 ≈ 0,33, encadrer 25/7 au centième, centime, ×0,1 = ÷10, … × 0,01 = 7, épaisseur d'une pile, remonter un calcul, division euclidienne par < 10 et < 100, bouquets, cars (quotient + 1), dividende, nombre mixte, 1,5 L en 8 verres (cL), verres de 20 cL, coupon de tissu, prix au kilo, aire en dm², division posée (9 855 ÷ 6), 3 ÷ 4 exact, combien de fois 0,1, partage en deux étapes, 0,4 × 0,3 décomposé, 0,01 × 8,2 | division par un décimal (12,8 ÷ 0,8 ; 14,25 ÷ 1,5) |
| Fractions | fracrep, fracsimp, fractout, fracadd, fracconv | même numérateur, comparer à 1 et à ½, demi-droite en cinquièmes / huitièmes, ranger avec nombres mixtes (1 ; 5/3 ; 7/6 ; 99/100 ; 1 + 1/3), intercaler, 2/3 = …/9, 4/7 = 28/…, lesquelles valent 7/4, 0,35 en fraction, double égalité, b × … = a, ¾ d'heure, fraction d'une grandeur, 5/4 de 3, classe (pied / bus / vélo), fraction d'une partie, gâteau (¼ + 1/6), 5/4 + 2/3, 1 + 2/3 − 5/6, nombre mixte en décimal, 7/20 en %, comparer trois écritures | résultats négatifs (7/12 − 7/8, −11/4 + …), évolutions successives (soldes), 80 % de 8/9 (produit de fractions) |
| Pourcentages, proportionnalité | pct, prop, proptab | 25 % de 80 €, ¾ en %, boules (2 sur 10), glucides pour 100 g, demi-pensionnaires (120 sur 400), lunettes, cantine (ce qui reste), comparer deux proportions, prix après remise, plus grand de 3 écritures ; linéarité × et +, une fois et demie, sacs de pommes de terre, masse pour 15 €, 5 kg → 3,5 kg, situations proportionnelles ou non (lot, péage, taxi, aire du carré) ; tableau : compléter, linéarité additive, reconnaître, valeur intruse, coefficient décimal | hausse / baisse puis prix de départ |
| Grandeurs et mesures | aire1, perim, uaire, ulong, utemps, volpave, disque | rectangle, côté d'un carré, largeur, figure en L, cadre, périmètre → aire, agrandir ; polygone régulier, demi-disque (π ≈ 3,14), piste, longueur = k × largeur ; m² ↔ dm² ↔ cm², carreaux, somme d'aires ; conversions, ruban, sachets, comparer des longueurs ; volumes d'assemblages de cubes, escalier, cubes dans une boîte, hauteur d'un pavé ; périmètre (π ≈ 3,14), roue, nombre de tours, chèvre, point sur le cercle / dans le disque, entre deux cercles | aire du triangle, aire du disque, secteur, ares, mm², aire totale du cube, litres ; trajet Genève–Berne (utemps) |
| Espace et géométrie | angtri, angtype | triangle rectangle, un angle double, B̂ = Â + d, isocèle et bissectrice, relation sommet / base, alignement (180°) ; angle adjacent, quatre angles de deux sécantes, bissectrice, supplémentaires (k fois), horloge | angles des polygones réguliers, angle extérieur, quadrilatères, parallélogramme |

Non modifiées (déjà écrites pour la 6e le 25.11, `fr_fin.js`) : symax, mediatrice, echelle6, proba6, motifs, automat
(sans TECH de 6e ; automat garde au niveau 3 hausse / baisse et a² − b², hors 6e : voir « Reste »).

## Jour J
77 attendus de 6e saisissables (rattachés à une notion) : 77 ont une ligne et une question (sonde et contrôle permanent).
17 non rattachés : non saisissables (graduer un segment, construire un angle ou un triangle, cercle circonscrit à construire,
vues de cubes, enquête, tableau à construire, inventer un problème, pensée informatique) ou rattachables plus tard :
6e.NC.02 (unités de numération → decread), 6e.NC.17 (sens du produit → decmul), 6e.NC.39 (sens du pourcentage → pct),
6e.PF.04 (tableau de proportionnalité → proptab), à ajouter dans `tools/ref_fr.py` (liens), puis régénérer REF_FR.

## Tests
france, separation, questions#section=qcm, corrige_valeur#jeu=fr et #jeu=ch, ref_fr, ref_co, ref_matu, poids : verts ;
`tools/poids.py ordre` vert ; `tools/test_nom.py` vert. Sonde non commitée `tests/_fr6.html` (80 tirages par notion × niveau :
techniques, formes, erreurs, résultats négatifs, NaN / undefined, fuite vers CO 9e / 11e, Collège 1re, FR 5e : 0). Contrôle permanent ajouté à `tests/separation.js` : formes de 6e jamais servies ailleurs
(CO 9e, 11e, Collège 1re, MP 1re, FR 5e, FR 2nde) ; en 6e : ≥ 3 techniques et ≥ 4 formes par niveau, aucune forme hors du
morceau, aucun résultat négatif, pas d'« irréductible » ; Jour J complet.

## Planche 360 px
`~/Projets/5min2maths-presentation/controle/fr6/index.html`.

## À décider (enseignant)
1. « Fraction irréductible » remplacé par « simplifiée au maximum » en 6e (le mot apparaît en 4e–3e dans les repères) : d'accord ?
2. Division par un décimal retirée en 6e (programme : diviseur entier < 10 ; ×0,1 = ÷10 seulement) : d'accord ?
3. Jour J de 6e = une ligne par attendu officiel (intitulés longs du BO) : à garder, ou des intitulés courts ?
4. Aire du disque retirée de la notion `disque` en 6e (programme 2025 : périmètre seulement) : d'accord ?

## Reste à faire
- automat (niveau 3 : hausse / baisse, a² − b²), symax, mediatrice, echelle6, proba6, motifs : TECH de 6e et revue au standard.
- Liens REF_FR de 6e.NC.02, NC.17, NC.39, PF.04 (`tools/ref_fr.py`).
- « Genève » dans d'autres notions françaises (utemps des autres classes FR) : filtre texte de `horsCO` à étendre (toutes classes FR).
- Défis de niveau 4 de 6e non revus (existants).
