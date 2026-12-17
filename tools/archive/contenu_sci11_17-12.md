# /contenu — sci 11e N3, decdiv et ordgr 10e N1 (17.12, suite du rapport contenu_n1_17-12)

Branche agent/contenu (worktree ~/Projets/5min2maths-wt/contenu). Aucune publication.
Recommandations 1, 3 et 5 du rapport du 17.12 (« À décider ») **appliquées sans réponse de l'enseignant**
(règle « absent : suivre mes recommandations ») : à valider.

## 1. sci 11e N3 : 2 → 6 formes (MUST 3, difficulté)
Les 4 problèmes du N3 de 10e (feuille, cheveu-pousse, plus-grand, coeur-annee : convertir, puis écrire en notation
scientifique) quittent le morceau « 10s » de src/riche_10.js (10e seule) pour un bloc de src/riche_11c.js placé avant
le marqueur « 11o » (paquet 10p : 10e et au-delà, jamais en 9e), exposé par `globalThis.SCI_N3`. Outils recopiés à
l'identique (D, nrm, Sc, GSci, Vsci, Hn) : la 10e tire exactement les mêmes questions (mêmes graines, même texte).
- 10e : grille10("sci") inchangée (récupère les fonctions par SCI_N3).
- 11e : NO11 sci N3 = conv-renorm, km3/cm3/dm3 + les 4 problèmes ; TECH 11e (nouvelle technique « Problèmes :
  convertir, comparer, puis notation scientifique ») et COMPS N3 mis à jour.

Tirages RÉELS (docs/ chargé par son vrai chargeur, profil 11e, Engine.make, 40–60 graines) :
- Avant : conv-renorm 24, cm3 7, dm3 6, km3 3 (calculs nus) — « Convertis 0,0045 km² en m². Écris le résultat en
  notation scientifique. → 4'500 » ; « Convertis 6 dm³ en m³… → 0,006 ».
- Après : feuille 12, conv-renorm 11, cheveu-pousse 11, coeur-annee 7, plus-grand 7, dm3 6, km3 4, cm3 2 —
  « Une rame de 500 feuilles de papier est épaisse de 4 cm. Quelle est l'épaisseur d'une feuille, en mètres ? Réponds en
  notation scientifique. → 8·10⁻⁵ » ; « Un cheveu pousse d'environ 0,4 mm par jour. De combien pousse-t-il en 30 jours ?
  Réponds en mètres… → 1,2·10⁻² » ; « Au repos, un cœur bat environ 75 fois par minute. Combien de battements en une année
  de 365 jours ? → 3,942·10⁷ » ; « Trois fils : a = 2·10⁻⁴ m, b = 0,3 mm, c = 4·10⁻² cm. La plus grande, en mètres ? → 4·10⁻⁴ ».
- 10e : feuille / cheveu-pousse / coeur-annee / plus-grand, questions identiques avant / après.
- poids.py ordre (suite) : empreinte docs = sources pour toutes les classes (11e comprise).

## 2. decdiv 10e N1 : « 7,2 ÷ 0,6 » retiré
La forme old(decdiv, 2, calcul) (division par un décimal) était au N1 ET au N2. Retirée du N1 : restent 3 formes
(calcul-ent « 26,7 ÷ 3 », puissance10 « 4,21 ÷ 1'000 », partages facture / dépense / cadeau).
Avant (N1, 40 tirages) : calcul 10 sur 40 — « Calcule sans calculatrice : 2,2 ÷ 0,2 → 11 ». Après : 0.

## 3. ordgr 10e N1 « produit » simplifié
Le N1 tirait le « produit » du N2 (« Estime 63 · 98 en arrondissant chaque nombre à la dizaine → 6'000 »). Nouvelle forme
N1 `produit-simple` (src/riche_10.js) : un chiffre · un nombre à deux chiffres à arrondir, une seule estimation de tête
(unités ≠ 0 et ≠ 5, arrondi < 100) : « Estime 4 · 53 en arrondissant 53 à la dizaine. → 200 » ; pièges : calcul exact,
somme, troncature. TECH 10e : « produit-simple » dans « Estimer un produit, un quotient ». Le N2 garde « produit ».

## Contrôles
- tests/difficulte.html, section PLAFONDS DU N1 ET COÏNCIDENCES enrichie : (e) CH10 decdiv N1 sans « calcul » ;
  (f) CH10 ordgr N1 sans « produit », produit-simple à un chiffre ; (g) CH11 sci N3 ≥ 4 formes dont les 4 problèmes.
  tests/difficulte_exp.js : CH11 sci N3 complété.
- tests/suisse_ref.js régénéré : 3 notions-profils changées sur 1632 (10college|decdiv, 10college|ordgr,
  11college|sci), toutes voulues. France : 0 changement sur 780 (référence inchangée).
- Poids gzip (avant le premier écran, octets) : 9e +2 (numéro de version seulement : marge intacte) ;
  10e +815 ; 11e +1'752 (tous chapitres +1'853) ; 1re, MP 2e, 4e France +1'752 (paquet 10p). Nouvel élève +2.
- Suite complète : voir ETAT (Journal court).

## À décider (recommandation entre crochets)
1. 9e ordgr : N1 tire encore « produit » et « verifier » du N2 (même défaut qu'en 10e). [même forme produit-simple en
   9e ; coût ≈ 0,3 Ko gzip en 9e, à placer dans riche_9.js]
2. 10e ordgr N2 tire aussi « achats » du N1 ; 10e decdiv N3 tire « complete » du N2 (niveaux plats). [les retirer : il
   reste 4 formes au N2 ordgr et 3 au N3 decdiv, à compléter d'une forme N3]
3. Poids 11e +1,75 Ko au lieu du ≈ 1 Ko prévu (4 générateurs recopiés). [accepter]
