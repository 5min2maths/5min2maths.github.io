# Équations 2 de 11e « prêt pour le test » (lot B, /contenu, 29.11)

Notions : eq2 (produit nul), eq2fact (factoriser), eq2disc (formule de Viète), probeq2 (problèmes). Test classe pilote : 26.02.

## Calibrage
Pas encore de dossier d'exercices classe pilote sur les équations : calibré sur le PER (33-EQ3, 33-EQ6 : « par factorisation
ou à l'aide de la formule de Viète ») et les MER 11e (FA316–FA333, FA321, FA325–FA330 ; Fichier 11e, chapitre FA
Équations). En Suisse romande, « formule de Viète » = formule de résolution x = (−b ± √Δ)/2a (MER FA322 « Avec la
formule de Viète »). Les relations somme / produit (forme `viete` d'eq2disc) ne sont ni au PER ni aux MER 11e :
écartées en 11e (CO_X.hors[11]), remplacées par `autre-solution` (même question, par factorisation, co: [11]).

## Fait (src/ch1c_eq.js ; bloc daté au milieu, bloc « // @paquet 11 » en fin de fichier)
- Chaque niveau mélange ≥ 3 techniques ; 26 formes nouvelles (communes 11e / 1re Collège, sauf autre-solution) :
  eq2 : carre-nul1, construire1 (N1), construire-eq, ramener-x (N2), carre-ramener, trois-mix (N3) ;
  eq2fact : diffcarres1 (N1), methode « quelle méthode ? » (N2), frac-coef, carre-desordre (N3) ;
  eq2disc : nb-solutions, ramener1 (N1), parametre-b (N2), parametre-a, developper (N3), autre-solution (11e) ;
  probeq2 : pense-nombre, bordure, chute (N1), cartes, aire-perimetre, trois-carres (N2), car-prix, carre-double,
  balle-formule (N3). probeq2 : 4 → 7 formes par niveau ; la solution écartée est expliquée dans chaque corrigé.
- Corrigés : « La longueur d'rectangle / d'potager » (et potager en m, étiquette au lieu d'affiche de 3 cm) ;
  solution négative expliquée dans pythagore, velo, boite. Milliers 1'500 dans les nouveaux problèmes.
- TECH (eq2 4, eq2fact 5, eq2disc 6, probeq2 4 techniques), COMPS par difficulté, JJ_SUB["CO.11C06"] : sous-groupe
  « Équations 2 » (eq2, eq2fact, eq2disc, probeq2) ajouté sans écraser « Équations 1 » (lot A), trié par libellé.
- tests/ref_co.js : contrôle « Équations 2 » (items PER au chapitre, sous-groupe, une question de 11e par technique,
  ≥ 3 techniques et ≥ 4 formes par niveau, viete jamais servie en 11e, « Tout cocher »). Recherche de la carte du
  test CL rendue robuste (carte la plus intérieure).
- src/qcm.js (jjBuild) : 40 essais aussi pour les lignes à niveau fixe ; avant, valnum 2 / pyth 1 / pythfig 2 en 11e
  restaient sans question 3–4 fois sur 100 (formes de 10e hors programme) → ligne absente du test complet et
  tests/ref_co.html rouge au hasard (aussi sur master).

## Contrôles
Sonde non commitée tests/_eq2.html (600 tirages par notion et par niveau, profil 11e, Engine.make) : 0 erreur ;
oracle indépendant (racines du polynôme pour tout « Résous », recalcul par contexte pour les formes à valeur et
les nouveaux problèmes). Captures : tests/_shots/contenu/eq2/ (2 par niveau et par notion, 3 corrigés, Jour J).

## À décider
1. `viete` (somme / produit des solutions) écartée en 11e : d'accord ? (gardée en 1re Collège)
2. Libellé de la notion eq2disc en 11e : « Équations du 2e degré (formule de Viète) » plutôt que « (formule) » ?
3. probeq2 « carre-agrandi » (N1) se ramène au 1er degré (x² s'élimine) : garder comme piège ou retirer du 2e degré ?
4. Problèmes arrondis au centième (carre-double, balle-formule) : réponse exacte k(1 + √2) aussi acceptée ; OK ?
