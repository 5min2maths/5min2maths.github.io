# /contenu — N1 trop durs, coïncidences d'arrondi (17.12)

Branche agent/contenu (worktree ~/Projets/5min2maths-wt/contenu). Aucune publication.

## Constat préalable (missions 1 et 2)
Les exemples signalés (« trois carrés et une soustraction », « 4 triangles d'un coup »,
« 169,1 ÷ 8,9 ») ne viennent PAS du 11e CO : CH11 pythrec N1 (quel-théorème, direct,
angle-droit, somme) et CH11 gquot N1 (rho-dix, masse-dix, debit-simple, liquides) étaient
déjà conformes. Ils viennent de la France : FR8 (4e) pythrec N1 et FR9 (3e) gquot N1.
Corrigé là (src/fr_act.js), plus un allègement des volumes « liquides » du CH11.

## Fait, avec exemples réels (tirages Chromium)
- pythrec FR8 N1 = un triangle, une longueur ou un sommet.
  Avant : « côtés 27, 15, 20 : de combien le carré du plus grand dépasse… → 104 » ;
  « Combien de ces triangles sont rectangles ? (7;24;26), (7;24;25), (3;4;6), (5;12;14) ».
  Après : « AB = 5, AC = 12 : longueur de [BC] pour que ABC soit rectangle en A → 13 » ;
  « RST rectangle, RS 9, RT 12, ST 15 : sommet de l'angle droit → R ».
  ecart, compter, lequel-rectangle (4 triangles) passent au N2.
- gquot FR9 N1 = quotients qui tombent juste (forme neuve metDix, V = 10 ou 100).
  Avant : « pièce de fer 7,9 g/cm³, 450,3 g → 57 » ; « 9,2 t / 3,4 m³ → 2706 kg/m³ ».
  Après : « objet en or 19,3 g/cm³, 193 g → 10 cm³ » ; « aluminium 10 cm³, 27 g → 2,7 ».
  Cubes de métal et objets décimaux au N2. CH11 liquides : V ∈ {10, 20, 50, 5, 2}.
- Rampe (rampe-sol, variantes.js) : réponse en cm au mm près, plus de « 6,00 m » égal à
  l'énoncé. Avant : « 6 m, 20 cm de haut → 6,00 m ». Après : « 6 m, 30 cm → 599,2 cm » ;
  « 7,5 m, 40 cm → 748,9 cm ». Piège x² retiré (inutile en cm).
- triaire (CH13 N3 « hauteur ») : tirage rejeté si la hauteur arrondie ≈ un côté
  (avant « 11 et 7 cm, 50° → 7,00 ») ; 0 coïncidence sur 99 tirages.
- 10e N1 plafonnés (recommandation appliquée sans réponse) :
  rac √289 → √121, terrain 12'100 m² → 8'100 ; decmul 4,09·8 → 3,4·7, aire 9,8×6,8 au N2,
  achat prix en demis ; decdiv cadeau 202 ÷ 8 = 25,25 → 76 ÷ 8 = 9,5, calcul k ≤ 5 ;
  ordgr 12'830 + 36'874 → 4'070 + 8'544 ; vitesse voiture 260 km à 80 km/h = 3,25 h →
  160 km = 2 h, coureuse 376 m/47 s → 96 m/12 s, avion 4'950 → 3'600 km ;
  pctvar loyer 1'800 +8 % passe au N2, taux N1 ∈ {10, 20, 25, 50} (160 +15 % → +20 %) ;
  pente 11 % sur 250 m = 27,5 → sur 300 m = 33, droite (12; 2,4) → (10; 2).
  Mêmes réglages appliqués au 9e quand le générateur est partagé (decmul aire au N2).
- sci 11e N3 (recommandation appliquée sans réponse) : ESSAYÉ PUIS ANNULÉ. Les 4 problèmes du N3
  de 10e (feuille, cheveu-pousse, plus-grand, coeur-annee) sont dans le morceau « 10s » de
  riche_10.js (10e seule) : servis en 11e dans les tests (sources complètes), mais absents de
  l'app 11e réelle (poids.py ordre : empreinte 11 DIFFÉRENTE, sci). Le N3 11e reste à 2 formes.

## Sonde (alerte seulement)
CH10 : 15 → 17/34 conformes (pente, vitesse ; rac, pctvar mieux). CH9 : 13 → 14/49
(decmul). decdiv/ordgr restent « à revoir » à l'heuristique alors que les tirages réels
montrent un N2 plus dur.

## Poids (gzip, octets)
9e 1'166'833 → 1'166'817 (−16 ; toujours 1'139/1'138 Ko, échec connu) ; 10e −9 ;
11e premier écran −6, tous chapitres −6 ; fr8 +462 ; fr9 +471. Aucun plafond relevé.

## Tests
Suite complète 1 : échecs dus au lot, corrigés — recalcul rampe-sol de parcours.html (réponse en
cm), ref_co chapPret « ≥ 4 formes » au N1 alors que la règle de l'enseignant (13.12) est ≥ 3 au N1
(alignée sur ref_matu : d === 1 ? 3 : 4 ; decmul 9e et 10e N1 = 3 formes), empreinte sci (annulé).
Section « PLAFONDS DU N1 ET COÏNCIDENCES (17.12) » ajoutée à tests/difficulte.html ;
difficulte_exp.js et n1_auto_connus.js mis à jour ; suisse_ref.js (89/1632) et
france_ref.js (29/780) régénérés, écarts tous attendus.

## À décider (recommandation entre crochets)
1. sci 11e N3 (2 formes) : déplacer les 4 problèmes du N3 10e et leurs aides (Vsci, GSci, nrm…)
   du morceau 10s vers le paquet 10p (riche_11c.js, chargé en 10e et 11e, jamais en 9e) : 9e
   inchangé, 10e ≈ 0, 11e + ~1 Ko. [le faire dans un prochain lot /contenu]
2. rampe-sol « en cm au mm près » : précision peu réaliste pour une rampe. [garder, c'est
   la suggestion de l'enseignant ; sinon mètres avec bornes qui évitent la coïncidence]
3. 10e decdiv N1, 4e forme « 7,2 ÷ 0,6 » = même forme que le N2 (plat). [la retirer du N1]
4. decdiv/decmul « puissance de 10 » (27,44 ÷ 100) jugée « papier » par la sonde.
   [garder : automatisme]
5. ordgr N1 « produit » = même forme que le N2. [simplifier le N1 plus tard]
6. Missions 1–2 attribuées au 11e alors que les défauts étaient en France 4e/3e. [signalé]
