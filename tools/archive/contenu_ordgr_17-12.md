# /contenu ordgr 17.12 : N1 9e et niveaux plats 10e (agent/contenu)

Points 1 et 2 du « À décider » de tools/archive/contenu_sci11_17-12.md, **recommandations appliquées sans réponse de
l'enseignant** (règle « absent : suivre mes recommandations ») : à valider.

Tirages RÉELS : Engine.make(state, id, niveau, graine), profils CH 9e et 10e (collège), 200 graines par cas
(sonde non commitée tests/_ordgr.html). Effectifs par forme sur 200 tirages.

## 1. ordgr 9e N1 : « produit » et « verifier » sortis (formes du N2)
- Avant : arrondir 42, achats 43, somme 28, difference 7, **verifier 44, produit 36** —
  « Estime 91 · 48 en arrondissant chaque nombre à la dizaine. → 4'500 » ; « Lina calcule 26 · 67 et trouve 17'420.
  Pour vérifier, donne l'ordre de grandeur 30 · 70. → 2'100 ».
- Après : arrondir 53, achats 54, somme 41, difference 14, **produit-simple 38** (4 formes) —
  « Estime 4 · 53 en arrondissant 53 à la dizaine. → 200 » (même forme qu'en 10e, src/riche_9.js ; pièges : calcul exact,
  somme, troncature ; indice « Arrondis le nombre à deux chiffres, puis multiplie de tête. »).
- N2 9e (niveau plat aussi) : avant placer-virgule, essence, fois-decimal, produit, **somme 34, difference 15** (formes du N1) ;
  après essence 35, produit 36, fois-decimal 49, **verifier 43**, placer-virgule 37 (5 formes, aucune du N1).
  NB : le 16.12 (vrais N3 9e) « verifier » avait été gardé au N1 seulement ; il revient au N2, comme en 10e (énoncé à
  contexte, produit de deux nombres arrondis). N3 inchangé.

## 2. Niveaux plats 10e
- ordgr N2 : « achats » (N1) retiré. Avant verifier 31, produit 36, arrondir-dec 43, **achats 50**, essence 40 ;
  après verifier 60, produit 41, arrondir-dec 54, essence 45 (4 formes).
- decdiv N3 : « complete » (N2) retiré, et aussi « inverse » (même générateur au N2 et au N3 : « 22,47 ÷ 0,1 », calcul nu
  d'une étape). Avant calcul-dec 54, **complete 60, inverse 55**, prixkilo 31 ; après calcul-dec 43, prixkilo 41 et trois
  **problèmes en deux étapes** neufs (src/riche_10.js, plan, pas à pas, 3 pièges, indice) : 
  - bouteilles-vente 36 : « Un producteur a 22,5 L de jus de pomme. Il le met en bouteilles de 0,5 L, vendues 3,50 CHF
    chacune. Combien rapporte la vente de toutes les bouteilles (en CHF) ? → 157,5 » ;
  - prix-quantite 45 : « Pour 1,5 m de tissu, Léa paie 18,75 CHF. Combien paiera-t-elle pour 2 m du même tissu (en CHF) ? → 25 »
    (aussi ruban doré, fromage) ;
  - pas-km 35 : « Un pas de Noé mesure 0,75 m. Combien de pas fait-il pour parcourir 1,5 km ? → 2'000 ».
  TECH 10e : les 3 dans « Problèmes » ; libellé N3 « ÷ 0,06, problèmes en deux étapes ».
- decdiv N2 et N1, ordgr N1 et N3 : inchangés.

## Contrôles
- tests/difficulte.html, PLAFONDS DU N1 enrichie : (h) CH9 ordgr N1 sans produit / verifier, produit-simple à un chiffre,
  ≥ 3 formes ; (i) niveaux plats CH9 ordgr N2, CH10 ordgr N2, CH10 decdiv N3, et ≥ 2 des 3 problèmes au N3 decdiv. Vert.
- tests/suisse_ref.js régénéré : 3 notions-profils changées sur 1632 (9college|ordgr, 10college|ordgr, 10college|decdiv),
  toutes voulues.
- tools/diff_attr.json : CH9 --maj (ordgr : produit-simple N1, verifier N2, produit N2, somme / difference N1 ; au passage,
  entrées « auto » de decdiv / decmul 9e remises à jour des tirages actuels, aucune entrée « lu » touchée).
- Poids gzip (premier écran) : 9e 1'128 Ko (reste 10, +0,3 Ko environ), 10e 1'328 Ko (reste 20) ; poids.py ordre : empreinte
  identique aux sources (9e, 10e, tout le code).
- Suite complète : 129 pages, aucun échec (seance#remed passé cette fois), code 0.

## À décider (recommandation entre crochets)
1. 10e ordgr N3 : « arrondir-dec » (arrondir au dixième / centième, une étape) reste au N3, et aucun vrai problème
   (partage, quotient, fois-decimal = estimations en deux étapes). [ajouter 1–2 problèmes d'estimation en plusieurs étapes
   (comme charge / impression de 9e) et descendre arrondir-dec au N2 seulement]
2. 10e decdiv N3 : « calcul-dec » (0,36 ÷ 0,04) et « prixkilo » (une division) restent au N3. [les laisser tant que le N3
   mélange 3 techniques ; à revoir avec la planche]
