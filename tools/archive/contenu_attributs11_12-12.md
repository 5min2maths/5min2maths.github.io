# /contenu — attributs de difficulté de la 11e (12.12)

Mission (session principale, 12.12) : rendre fiables les attributs de difficulté des formes de 11e (tools/diff_attr.json)
pour que la règle exécutable de la grille N1–N3 contrôle le niveau de chaque forme. Branche agent/contenu.

## Ce qui est fait

- **691/691 formes de 11e lues** (sonde jetable tests/_attr11.html, profil CH 11e collège, au moins 2 tirages par forme ;
  attributs fixés à la main, source « lu »). Trois commits de lecture : d63fc8d (calcul littéral, équations), 30f983c
  (systèmes, racines, dénombrement, probabilités), 773ee99 (géométrie, mesures, grandeurs).
- Attributs ajoutés au registre : `nombres` (simples / moins_sympa), `piege`, `par_niv` (attributs propres à un niveau
  quand une même étiquette sert à deux niveaux avec des énoncés différents ; `--verif` contrôle chaque niveau avec les siens).
  Conventions de lecture écrites dans l'en-tête de tools/diff_attr.py.
- **Divergences avec la règle : 301 (avant lecture) → 124 (après lecture) → 121 (après déplacements).**
- **Déplacements nets appliqués** (43f4186), uniquement dans les listes de 11e (add11 / S11 / L11 : aucun effet France ni 1re) :
  eq2disc parametre-b N2 → N3 ; racprop produit-cubique N3 → N1 ; simil composee-plus N3 → N2 ; sysprob fete N3 → N2.
  Garde-fous : ≥ 3 formes par niveau partout (eq2disc N2 6, racprop N3 5, simil N3 6, sysprob N3 ≥ 7) ; mêmes compétences
  servies (Jour J inchangé, ref_co vert) ; aucun verdict de l'enseignant touché. Références régénérées, changement voulu :
  tests/suisse_ref.js (11college eq2disc, racprop, simil, sysprob) et tests/difficulte_exp.js (CH11 eq2disc, sysprob, simil).
- **Essai annulé** : thalesrec compter et compter-decimaux N3 → N2 (une même vérification répétée) ; la sonde de difficulté
  faisait passer thalesrec de conforme à « à revoir » (bonne bande 50 % → 38 %) : remis au N3, sur la planche.
- **Contrôle branché** dans la suite complète (`tools/run_tests.sh` sans argument) : `python3 tools/diff_attr.py CH11 --controle`,
  ÉCHEC seulement pour une forme de 11e sans attributs ou dont la divergence n'est pas dans tools/diff_attr_connues.txt
  (121 divergences lues et expliquées ci-dessous). Les autres classes ne sont pas contrôlées (attributs pré-remplis).
  Après un déplacement voulu : `--maj`, lire la forme, puis `--connues` pour réécrire la liste.

## Mesures

- Sonde `tools/difficulte.py CH11` : 10/30 notions conformes avant, 10/30 après (eq2disc et simil restent conformes).
- `tools/must.py` : 11e 66/66 lignes ≥ 9 formes, 10/30 notions, avant et après.

## Les quatre cas douteux demandés (planche, section 2)

- denombr diagonales : garder N3 (croquis, exclure les voisins, double comptage ; la règle dit N3).
- cercthales rayon-circ : garder N3 (« circonscrit » N2 sans figure ; grille géométrie : N3 sans figure).
- sys2 verif-param : N2 à la lecture (deux substitutions indépendantes d'un pas) ; non déplacé, verif-param2 est le vrai N3 ; à trancher.
- litequiv trouve-k : garder N3 (deux développements, soustraction, identification) ; faible variété (4 variantes).

## Retouches de règle proposées (non appliquées ; effet mesuré sur les 121 divergences)

- R1 (**refusée 12.12** par l'enseignant) nombres moins sympathiques → au moins N2 : 121 → 102 (23 résolues, 4 nouvelles : eq2fact direct-frac, eq2 facteur-frac,
  repere3d centre-face, thales semblables — N1 à nombres non entiers, à regarder).
- R5 (**refusée 12.12** par l'enseignant) géométrie avec données dans le texte → au moins N2 : 121 → 123 (11 résolues, 13 nouvelles : N1 de géométrie sans figure,
  vraies violations de la grille ou figures à ajouter : pythrec direct / somme / angle-droit / quel-theoreme, volcone pyr-base /
  boule-formule, airepyr face / tot-lat / patron-pyr-faces, volmanq base-donnee / isoler, repere3d volume, angles justif-relation).
- R7 (**acceptée 12.12**, appliquée) supprimer « ou données sur la figure » dans la condition N1 : 121 → 114 (7 résolues, 0 nouvelle).
- R6 (**acceptée 12.12**, appliquée) géométrie sans figure + deux étapes → N3 : 121 → 119 (2 résolues, 0 nouvelle).
- R8 (**acceptée 12.12**, appliquée) piège classique → au moins N2 : 121 → 117 (4 résolues, 0 nouvelle).
- Ensemble R1 + R5 + R6 + R7 + R8 : 121 → 100 (38 résolues, 17 nouvelles).
- R2 (algèbre, deux étapes + méthode à trouver → N3) rejetée : 10 résolues, 11 nouvelles. À la place, R9 : un attribut
  « enchaînement non guidé » (deux techniques à enchaîner sans que la consigne les annonce), à lire forme par forme (non tranchée 12.12).
- Suite : tri des cas douteux, tools/archive/contenu_tri11_12-12.md (121 → 108 → 79).
- Recommandation : appliquer R7, R6, R8 (aucune nouvelle divergence) ; R1 et R5 après avis de l'enseignant sur les N1 qu'elles
  font remonter.

## Les 121 divergences, par explication

### Règle trop grossière (R1 / R5 / R6 / R7) — 35
- angles|paralleles-ou-non : déclaré N2, règle N1 — réciproque : reconnaître des angles correspondants
- eq2disc|delta-nul : déclaré N2, règle N1 — solution fractionnaire −b/2a
- eq2|trois-facteurs : déclaré N2, règle N1
- factor|trinome-complete : déclaré N2, règle N1 — un facteur donné, nombres négatifs
- idrem|coef : déclaré N2, règle N1 — (4x)² dans l'identité : nombres moins simples
- idrem|deuxlettres : déclaré N2, règle N1
- idrem|diff2 : déclaré N2, règle N1
- litecr|ecrire-long : déclaré N2, règle N1 — une règle, plus de facteurs et des signes
- litecr|lire-c3 : déclaré N2, règle N1
- litecr|lire-mc2 : déclaré N2, règle N1 — substitution d'un négatif, piège de convention −3y²
- litecr|lire-pc2 : déclaré N2, règle N1
- simil|centre-grille : déclaré N2, règle N1 — centre = intersection de (AA') et (BB') : méthode à trouver
- simil|composee-plus : déclaré N2, règle N1 — produit de trois rapports : composee (N2) avec un facteur de plus
- simil|image-origine : déclaré N2, règle N1 — coordonnées × 0,5
- simil|longueur-image : déclaré N2, règle N1 — |k| avec k négatif décimal
- simil|rapport : déclaré N2, règle N1 — 14 : 7, une division : même question que rapport-fig (N1), sans figure
- sys2|verif-frac : déclaré N2, règle N1 — vérification avec des fractions
- thalesrec|decimaux : déclaré N2, règle N1
- thalesrec|etagere : déclaré N2, règle N1
- thalesrec|papillon-oui-non : déclaré N2, règle N1
- thalesrec|toit : déclaré N2, règle N1 — figure, données dans la phrase ; deux rapports décimaux
- thales|arbre : déclaré N2, règle N1 — figure, données dans la phrase (géométrie : N2) ; un rapport
- thales|cfg-para : déclaré N2, règle N1 — reconnaître une configuration de Thalès
- thales|decimal : déclaré N2, règle N1 — même calcul que DE (N1), rapport décimal 1,5
- thales|immeuble : déclaré N2, règle N1
- thales|mat : déclaré N2, règle N1
- thales|papillon-dec : déclaré N2, règle N1 — un rapport décimal (2,5)
- volcomp|cone-tiers : déclaré N2, règle N1 — relation « le cône vaut le tiers du cylindre » à mobiliser
- volcomp|glace : déclaré N3, règle N2 — même calcul que silo / cylcone (N2), sans figure
- volcone|cone-approx : déclaré N3, règle N2 — sans figure ; diamètre → rayon puis formule (comme cornet N2), arrondi
- volcone|generatrice : déclaré N2, règle N1
- volcone|pyr : déclaré N2, règle N1 — figure, mais données dans la phrase (géométrie : N2) ; formule directe
- volcone|pyrcube : déclaré N2, règle N1
- volcone|pyrrect : déclaré N2, règle N1 — données dans le texte, sans figure (géométrie : N2 = données dans le texte)
- volcone|revol-diametre : déclaré N2, règle N1

### Piège (R8) — 2
- eq2|carre-nul : déclaré N2, règle N1 — piège : le facteur 2 ne s'annule pas, solution double
- eq2|facteur-positif : déclaré N2, règle N1 — piège : x² + 25 ne s'annule jamais

### Enchaînement non guidé en algèbre (R9) — 11
- eq2fact|carres-egaux : déclaré N3, règle N2 — A² = B² ⇔ A = ±B (à trouver), deux équations dont une avec l'opposé
- eq2fact|facteur-commun : déclaré N3, règle N2 — mise en évidence d'une parenthèse, crochet à réduire
- eq2fact|facteur-num : déclaré N3, règle N2 — mise en évidence du facteur numérique puis somme-produit, seul
- eq2|simplifier-interdit : déclaré N3, règle N2 — ramener à 0, mettre la parenthèse en évidence (piège : simplifier par x − 3)
- eq2|trois-mix : déclaré N3, règle N2 — trois facteurs : identité + facteur jamais nul
- factor|binome-identite : déclaré N3, règle N2 — « au maximum » : A² − B² avec A binôme, puis réduire
- factor|commun-par : déclaré N3, règle N2 — facteur commun parenthèse, crochet à réduire (piège de signe)
- factor|cube : déclaré N3, règle N2 — mise en évidence puis identité, seul (exemple N3 de la grille)
- factor|maximal-carre : déclaré N3, règle N2 — mise en évidence puis carré parfait, seul
- factor|trinome-max : déclaré N3, règle N2 — mise en évidence puis somme-produit, seul
- idrem|racines : déclaré N3, règle N2 — identité dite + (a√b)² deux fois : deux règles enchaînées, méthode donnée

### Doublons de niveaux (même énoncé à deux niveaux ; proposition : retirer du mauvais niveau) — 5
- eq2disc|formule-entiers (N2) : déclaré N2, règle N1 — même forme qu'au N1 (doublon N1 / N2)
- eq2disc|ramener1 (N1) : déclaré N1, règle N2 — ramener à 0 puis formule : même forme qu'au N2 (doublon N1 / N2)
- racprop|produit-radicaux (N3) : déclaré N3, règle N2 — même forme qu'au N2, nombres plus grands (doublon N2 / N3)
- racprop|simplifier (N2) : déclaré N2, règle N1 — même forme et mêmes nombres qu'au N1 (√27, √63) : doublon N1 / N2
- sys2|subst : déclaré N2, règle N1 — même forme que subst-x (N1) : substitution dite, y déjà isolé

### N2 sans figure : une figure à ajouter — 5
- airepyr|patron-aire : déclaré N2, règle N3 — N2 sans figure (croquis) : figure à ajouter
- airepyr|patron-apo : déclaré N2, règle N3 — N2 sans figure (croquis) : figure à ajouter
- airepyr|patron-arete : déclaré N2, règle N3 — N2 SANS figure : demi-base puis Pythagore, croquis à faire (une figure du patron la ramènerait au N2)
- thales|homme-ombre : déclaré N2, règle N3 — N2 SANS figure : configuration des ombres à dessiner (figure à ajouter)
- volcone|section-rayon : déclaré N2, règle N3 — N2 sans figure (croquis) : figure à ajouter

### Verdict de l'enseignant gardé — 1
- pythrec|racines : déclaré N2, règle N1 — 12.12 N3→N2 : (√a)² + (√b)², une étape (règle : N1 — divergence notée)

### Cas douteux, sur la planche (rien de déplacé) — 62
- angles|iso-rayons : déclaré N1, règle N2 — isocèle (rayons) puis somme des angles : deux propriétés
- cercthales|angle : déclaré N1, règle N2 — Thalès (angle droit) puis somme des angles : deux règles
- cercthales|cote : déclaré N1, règle N2 — Thalès puis Pythagore : deux règles
- demoalg|carre-b : déclaré N2, règle N3 — développer (identité) puis déduire b
- demoalg|critere-11 : déclaré N2, règle N1 — à trous, réduire puis mettre 11 en évidence : même structure que impairs-somme (N1)
- demoalg|impairs-trois : déclaré N2, règle N1 — à trous, réduire puis mettre 3 en évidence : même structure que impairs-somme (N1)
- denombr|code-diff : déclaré N2, règle N1 — 5 · 4 · 3 : une règle (choix décroissants), comme livres (N1)
- denombr|election : déclaré N2, règle N1 — 21 · 20 : une règle, de tête
- eq2disc|racines-a : déclaré N3, règle N2 — formule, racine non simplifiable (parfois simplification de √20)
- eq2fact|evidence : déclaré N1, règle N2 — ramener à 0 puis mettre en évidence (piège : diviser par y) ; N1 discutable
- eq2|construire-eq : déclaré N2, règle N3 — produit qui s'annule puis développer (forme x² + bx + c donnée)
- factor|trinome-pos : déclaré N2, règle N1 — forme (x + …)(x + …) donnée, nombres positifs ; recherche somme-produit
- formule|cone : déclaré N3, règle N2 — même question que choix-cone (N2), sans les choix
- formule|cylindre-aire : déclaré N3, règle N2
- formule|gaz : déclaré N2, règle N1 — une seule opération (÷ nR), beaucoup de lettres
- formule|isocele : déclaré N1, règle N2 — − b puis ÷ 2 : deux opérations à défaire
- formule|moyenne3 : déclaré N3, règle N2
- formule|puissance : déclaré N3, règle N2
- formule|pythagore : déclaré N3, règle N2 — − b² puis √ : deux couches, comme les N2
- formule|sphere : déclaré N3, règle N2
- formule|temperature : déclaré N2, règle N3 — × 9, ÷ 5, + 32 : trois opérations (autant que les N3 à trois couches)
- litequiv|compte-carre3 : déclaré N3, règle N2 — même structure que compte-carre (N2), coefficient 4x : nombres moins simples, pas une étape de plus
- litinterp|programme-red : déclaré N3, règle N2 — traduction mot à mot du programme puis développer : deux étapes, pas de quantité à construire
- proba|defauts : déclaré N2, règle N3 — Venn sans figure en % : au moins un = contraire de « aucun », puis les deux
- proba|ni-ni : déclaré N3, règle N2 — contraire puis soustraction, données directes
- proba|tableau-ou : déclaré N2, règle N3 — réunion dans un tableau : case commune comptée une fois
- probeq2|bordure : déclaré N2, règle N3 — côté extérieur x + 4 à déduire, puis x + 4 = ±7
- probeq2|cartes : déclaré N2, règle N3 — n(n − 1) à modéliser (chaque joueur contre chacun des autres)
- probeq2|pythagore : déclaré N2, règle N3 — Pythagore à poser, identité, réduire et résoudre
- pythrec|compter : déclaré N3, règle N2 — la même vérification répétée 4 fois : une règle, longue
- pythrec|menuisier : déclaré N3, règle N2 — contexte à traduire (marques = côtés de l'angle droit), puis un calcul : 60-80-100 de tête
- racprop|extraire-cubique : déclaré N2, règle N1 — une extraction (∛128 = 4∛2)
- racprop|extraire-cubique-grand : déclaré N2, règle N1 — une extraction (∛24 = 2∛3), comme simplifier au N1 ; cube moins familier
- simil|kdepuisaire : déclaré N2, règle N3 — rapport des aires puis racine (inverse de k → k²)
- simil|simi-image : déclaré N3, règle N2 — homothétie puis translation, chaque étape dite
- sys2|verif-param : déclaré N3, règle N2 — a et m par deux substitutions indépendantes d'un pas chacune
- sysprob|ages-futur : déclaré N2, règle N3 — âges dans 24 ans à construire (même structure que poches, N3)
- sysprob|echange : déclaré N2, règle N3 — 2e total à déduire (le vendeur rend 5 fr.), système, addition / soustraction
- sysprob|nombres : déclaré N3, règle N2 — traduction directe (comme somme-diff N2), coefficients 4 et 5
- thalesrec|compter : déclaré N3, règle N1 — la même vérification répétée 4 fois : une règle
- thalesrec|compter-decimaux : déclaré N3, règle N1 — la même vérification (produits en croix) répétée 4 fois : une règle
- thalesrec|contraposee : déclaré N2, règle N1 — produits en croix, calcul dit dans la consigne
- thales|equation : déclaré N3, règle N2 — une proportion (AD/DB = AE/EC) sans figure
- ucomp|argent : déclaré N2, règle N1 — × 1000
- ucomp|colibri : déclaré N2, règle N1 — une seule unité change (÷ 60)
- ucomp|cuivre : déclaré N2, règle N1 — × 1000
- ucomp|escalator : déclaré N1, règle N2 — m/min → km/h : deux facteurs
- ucomp|fer : déclaré N2, règle N1 — × 1000, symétrique de glace (N1)
- ucomp|marche : déclaré N1, règle N2 — m/min → km/h : deux facteurs
- ucomp|montagne : déclaré N3, règle N2
- ucomp|nage : déclaré N1, règle N2 — m/min → km/h : deux facteurs (× 60, ÷ 1000)
- ucomp|oiseaux : déclaré N3, règle N2 — convertir puis soustraire (même unité à trouver)
- ucomp|or : déclaré N2, règle N1 — g/cm³ → kg/m³ : un facteur usuel (× 1000), le symétrique de glace (N1)
- ucomp|parc : déclaré N3, règle N2
- ucomp|pingpong : déclaré N2, règle N1 — une seule unité change (÷ 60)
- ucomp|pompe : déclaré N1, règle N2 — L/min → m³/h : deux facteurs
- ucomp|robinet : déclaré N1, règle N2 — L/min → m³/h : deux facteurs (× 60, ÷ 1000), le symétrique de jardin / cave (N2)
- ucomp|route : déclaré N3, règle N2
- ucomp|son-air : déclaré N2, règle N1 — m/min → m/s : une seule unité change (÷ 60) : plus simple que les N1 en km/h
- ucomp|son-eau : déclaré N2, règle N1 — une seule unité change (÷ 60)
- ucomp|t-m3-g-l : déclaré N3, règle N2 — t/m³ → g/L : deux facteurs, conversion dite ; ni inverse ni problème
- volcone|sphere-aire-vol : déclaré N2, règle N3 — rayon depuis l'aire (inverse) puis volume : même problème que sphere-aire-vol2 (N3), en valeur exacte

## Ce qui reste

- Planche ~/Projets/5min2maths-presentation/controle/attributs_11e_12-12/index.html (copie Dropbox) : avis sur les 4 déplacements,
  les 4 cas demandés, les retouches R1–R9, les doublons, les 62 cas douteux, les 5 figures à ajouter.
- Après avis : appliquer les retouches retenues (diff_attr.py `regle`, grille_difficulte.md), déplacer, puis `--maj` et `--connues`.
- Lire les attributs des autres classes (1re C, 2e C, 10e, 9e) avant leur audit, puis étendre le contrôle.
