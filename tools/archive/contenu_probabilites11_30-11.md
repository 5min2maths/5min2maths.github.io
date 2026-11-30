# /contenu — 12. Probabilités de 11e « prêt pour le test » — 30.11.2026 (branche `agent/contenu`)

Suite de l'ordre des chapitres de 11e : après Angles, Thalès, Systèmes, Fonctions et Transformations, **12. Probabilités**
(chapitre CO.11C12, notions `denombr` « Dénombrer » et `proba` « Probabilités »). Aucune donnée d'élève lue.

## Références (niveau)

- Référentiel cycle 11DO1.01–04 : dénombrer (liste, tableau, arbre) ; réaliser une expérience aléatoire et interpréter des
  fréquences (11DO1.02, n'était rattachée à rien) ; vocabulaire (issue, événement, certain, impossible) ; probabilité = cas
  favorables ÷ cas possibles.
- Chapitre « si le temps » cette année, sans test, et absent du polycopié de théorie distribué : étalons = **évaluation
  « Probabilités (1) » de 11e de l'enseignant** (années précédentes, pdftotext) et son **dossier « Probabilités » de 11e** :
  - évaluation : vrai / faux (dé sans mémoire, sommes 2 et 12, roi parmi 52 cartes, 3 · 5 · 4 menus) ; 3 lancers d'une pièce
    (séquences, exactement 2 faces, au moins 1 pile) ; 24 élèves, 12 sport, 16 art, 4 aucun (ou, et, seulement) ; urne
    4 rouges 5 jaunes sans remise (1re rouge, 2e rouge sachant la 1re jaune, deux rouges) ; défauts A 4 %, B 5 %, aucun 93 %
    (A ∪ B, A ∩ B) ; tableau des salariés à compléter (effectifs et %, S ∩ F, M ∪ F, homme sachant 50 ans ou plus) ; nombres de
    3 chiffres de jetons 1–9 avec remise (pair, entre 200 et 300, les deux) ; école de langues (trois ensembles).
  - dossier : univers, événements, certain, impossible, contraire, réunion, intersection, p(A ∪ B) = p(A) + p(B) − p(A ∩ B) ;
    cahiers, chocolats, urnes avec et sans remise, jetons sans remise, clubs, composants défectueux en %, vêtements.
- MER 11e NO104–NO121 : idées reçues (NO105, NO106, NO108), tableau de fréquences (NO109), expérience aléatoire (NO110),
  « Mission impossible ? » (NO111 : estimer la composition par des tirages), dé à 12 faces (NO112), jetons 6-7-8 (NO113),
  probabilités qui somment à 1 (NO114), « 5 avec un dé ou avec deux dés ? » (NO116), triple six (NO118).

## Ce qui change

Même mécanisme que Fonctions et Transformations : une entrée VARX par niveau et par notion (`f.co = [11]`, `f.only`, posée
dans `src/ch11_proba.js`, paquet 11) qui appelle `PRB11` (`src/riche_11c.js`, **morceau « 11o »**, 11e seule, à la suite de
TRF11). La 11e ne tire que ces formes ; le Collège, la MP et la France gardent leur tirage. Les 31 formes de
`src/ch11_proba.js` sont reprises (exportées `PRB_BASE`), avec leur étiquette, sauf trajets et glaces (deux choix, niveau 9e–10e : retirés en 11e) ; arbre des tirages ajouté aux tirages avec et
sans remise, grille des deux dés à la somme et au produit.

| | N1 (une technique) | N2 (enchaînement) | N3 (niveau d'une évaluation) |
|---|---|---|---|
| denombr | menus, cadenas, séquences de pièces / questionnaire vrai-faux (2ⁿ), issues d'une somme ou d'un produit dans la grille des dés, nombres de jetons sans remise (liste), rangements | podium, délégué, code aux chiffres différents, séquences avec exactement k faces, nombres de jetons 1–9 avec remise (pairs, entre 200 et 300, impairs…), poignées de main | complément (au moins une répétition), diagonales, tournois, nombres de jetons sans remise avec condition, menu avec contrainte (pas poisson ET tarte), « A ou B » dans la grille des dés |
| proba | urne, dé à n faces, mot, cartes (52 et jass 36), contraire (tombola, ampoules), vocabulaire (impossible / certain / élémentaire), vrai ou faux (idées reçues), fréquence observée, probabilités qui somment à 1, tableau à double entrée (« et ») | deux dés (somme, produit), pièces, avec remise, 2e tirage sans remise sachant le 1er, tableau (« ou »), diagramme (les deux), défauts en % (A ∩ B), fréquence attendue, estimer la composition d'un sac, « un dé ou deux ? », trouve l'erreur | sans remise (deux rouges, couleurs différentes, même couleur), au moins un, tableau à compléter (effectifs et %, « sachant que »), diagramme (seulement, une seule), nombres de jetons (probabilité), boules à ajouter |

26 formes nouvelles (29 formes de ch11_proba.js gardées), chacune avec pas à pas (dernière étape = réponse), erreurs typiques, étiquette ctx ; TECH de 11e (4
techniques par notion, au moins 3 à chaque niveau), compétences par niveau (COMPS), indice et rappel de cours de 11e (TXT_CO,
d'après le dossier : univers, événements, contraire, réunion, intersection, fréquence). Figures construites à partir des
valeurs, jamais la réponse : grille 6 × 6 des deux dés (en-têtes seuls), diagramme de Venn (noms des deux groupes et effectif
total, régions vides), arbre des deux tirages (issues seules, sans probabilités) ; tableaux à double entrée dans l'énoncé.

## Jour J et sujet

- `tools/ref_co.py` : 11DO1.01–04 sur denombr / proba (11DO1.02 enfin rattachée), **FORMES** par compétence (01 : toutes
  les formes de denombr ; 02 : fréquence, fréquence attendue, estimer ; 03 : vocabulaire, vrai-faux, somme 1, contraire,
  réunion / intersection ; 04 : calculs de probabilités) ; `src/ref_co.js` régénéré (11e : 79 compétences avec questions sur 86).
- `tests/ref_co.js` : contrôle « Probabilités » (compétences, une question par compétence de ses formes au test complet,
  ≥ 3 techniques et ≥ 3 formes par niveau, toutes q.co = [11], toute forme de TECH servie, probabilités dans ]0 ; 1[,
  dénombrements entiers, 1re Collège sans forme de 11e, sujet prob11 en 11e et proba11 en 1re).
- Sujet `RICH.prob11` (grades [11], morceau 11o) au format de l'évaluation : « Pile ou face », « Deux activités »
  (diagramme), « Deux boules sans remise » (arbre), « Les pièces défectueuses », « Le tableau des salariés », « Les nombres de
  trois chiffres », « Expérience et fréquences », « Le menu et le code » ; raisonnements : vrai ou faux (idées reçues), trouve
  l'erreur (11 sommes), « Qui a raison ? » (5 avec un ou deux dés). `RICH.proba11` reste servi en 1re, MP et France.

## Contrôles

- Sonde non commitée `tests/_prb11.html` (300 tirages par notion × niveau, profil 11e) : 0 échec ; réponses acceptées, chaque
  étape acceptée, dernière étape = réponse, pièges ≠ réponse, triviales 0, réponse visible 0 ; 14 / 6 / 7 formes (denombr),
  14 / 12 / 10 formes (proba) ; Jour J : 11DO1.01–04, 5 / 5 chacune ; sujet : 440 tirages sans texte cassé ; 1re : aucune
  forme de 11e ; richChapter : 11e prob11, 1re / MP / France proba11.
- `tests/ref_co.html`, `tests/poids.html` : verts ; suite `--rapide` : 43 pages, aucun échec.
- Planche : `~/Projets/5min2maths-presentation/controle/probabilites_11e/index.html` (2 captures par forme, Jour J, sujet en
  2 tirages), relue ; corrigé : tableaux à double entrée en HTML compact (le tableau MathJax débordait à 360 px, en-têtes
  « 15–24 / 25–49 / 50 + »), noms du diagramme de Venn qui chevauchaient les cercles et l'effectif total, renvoi à la figure
  dans l'énoncé (« l'arbre ci-dessous… », « le tableau ci-dessous a une case par issue ») au lieu de deux parenthèses, pluriels
  (« nombres supérieurs à 700 »), « un dé ou deux ? » (jamais « même chance » : 7 est impossible avec un dé) passé au niveau 2,
  trajets et glaces (trop faciles) retirés.

## Poids

Formes et sujet ≈ 20 Ko gzip (non minifiés), dans le morceau « 11o » (11e seule). Mesures : 11e 1484 Ko (+18) ; 9e, 10e,
1re, MP 2e, 4e FR inchangées. Plafond de `tests/poids.html` : 11e 1488. `tools/poids.py ordre --profils 9,10,11,12,13mp,fr8` :
tout « ok » (empreinte identique, 9e et 10e compris).

## À décider (enseignant)

1. Chapitre « si le temps », sans test cette année et absent du polycopié de théorie : formes calées sur l'évaluation et le
   dossier des années précédentes. À recaler si un dossier ou une théorie de cette année arrive.
2. « Sachant que » (salarié de 50 ans ou plus → homme ; 2e boule sachant la 1re) gardé, comme dans l'évaluation : d'accord ?
3. Réunion / intersection en % (défauts, clients) et tableau à compléter au niveau 3 : au niveau de la classe ?
4. Réponses : fraction ou décimal exact ; le % n'est pas reconnu par le correcteur (l'évaluation accepte les trois). Ajouter le % ?
5. Trois ensembles (école de langues, question 8 de l'évaluation) non repris en question courte : à ajouter au sujet ?
