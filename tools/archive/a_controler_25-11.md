# À contrôler — 25.11 (travail de la nuit)

Tout ce qui est marqué « publié » est en ligne (fermer et rouvrir l'app). Mode auteur : …/#auteur.

## En ligne depuis hier soir

- Accueil « Séance d'abord » (bouton en premier, format en une ligne, En classe / Libre en petit interrupteur avec ⓘ).
- Espace parent (prototype) : Progrès → « 👪 Envoyer à mes parents » ; page parent en lecture seule, « Résoudre ensemble »,
  plusieurs enfants (tools/parents.md). À trancher : vocabulaire, 1 ou 3 problèmes, écriture inclusive, bouton 💬 côté parent.
- Statistiques seulement avec accord (option A) ; polices et MathJax hébergés ; mentions légales en projet (13 champs).
- Messages ciblés : 99,6 % des questions numériques ont au moins un piège (tools/pieges.md) — relire les messages d'optim.
- Ergonomie : corrigé étape par étape (1re étape affichée d'office : OK ?), rappel d'énoncé collé en haut, champ visible.

## Audits de niveau (agents robustesse, /audit-niveau)

Registre : tools/niveau.json ; colonne « Audit de niveau » du suivi.

### 3e et 4e Collège — fait, publié (tools/niveau_34c.md)

- Au niveau : la plupart des notions. Remontées (niveau 1) : tauxvar, variations, optimderiv, combi, probaxiomes,
  probarbre, croissance, translin. Nouvelle notion `statdesc` (4.PS.01) ; `stats` et `quartiles` retirées de la 4e
  (niveau CO), gardées pour la MP.
- Étalons : épreuves Sismondi 2023-24 (3MA1, 3MA2, 4MA1, 4MA2), écrits de maturité 2013–2014.
- À trancher :
  1. Renforcé MA2 montré à tous (derivseconde, colin, intparties, intsubst, eqdiff) : il faut un champ normal / renforcé.
  2. Retirer stats / quartiles de la 4e au profit de statdesc : d'accord ?
  3. Remonter aussi probaxiomes N2, vect3d N3, croissance N3 ?
  4. Loi normale : les épreuves utilisent la table ; l'app reste sur 68-95-99,7.
  5. derivcomp : ajouter des formes d'épreuve (sin²(7x), quotient à simplifier) ?

### 1re Collège — fait (tools/niveau_1c.md)

- **Argumenter refait** : 4 notions de 1re (src/ch1c_arg.js) : tradalg (traduire en algèbre), contrex (conjecture et
  contre-exemple), demoalg (démonstration algébrique, divisibilité, √d irrationnel), implication (réciproque,
  contraposée, négation). divcrit et tradexpr deviennent des prérequis.
- Retirées du programme de 1re (restent révision CO) : rac, racenc, pct, scicalc, divcrit, tradexpr.
  Ajoutées à « 1. Nombres » : racprop, ratden, fracper (niveau 3 minimum).
- **Notions du CO partagées remontées au Collège** (grade ≥ 12, voie gymnasiale) : niveau 1 → questions de niveau 2,
  niveau 2 → niveau 3, pour 30 notions (eq1, distrib, pyth, thales, factor…) ; le CO et la MP ne changent pas.
- Étalons : programme du Collège 2021 (p. 80–83), PEC 2024, épreuves communes Sismondi 1MA2 (déc.) et 1MA1 (juin),
  Sésamath Ma1, cours de logique d'un collègue (Collegues/Friedli).
- À trancher : portée de la remontée (aussi en révision 2e–4e ?) ; ineqfrac en 1re ou en 2e ; négation et preuve
  par l'absurde (cours MA2) acceptables en MA1 ? ; notions manquantes : longueur d'arc et secteur, milieu / distance /
  pente (Ma1 ch. 4 et 9).

### 2e Collège — fait (tools/niveau_2c.md)

- Notion manquante créée : **ineqpoly** (inéquations par tableau des signes). ineq et trigrel (1re) ne comptent plus
  comme notions de 2e.
- Remontées : cart, droites N1, polyexpr N3, modexp (N1–N3 étaient de niveau 11e), recip N3, compo N3, vecteurs N3 ;
  formes de niveau 3 ajoutées : trigeq, absval, polydiv.
- Étalons : épreuves regroupées Sismondi 2MA1 (11.12.2023) et 2MA2 (10.06.2024), brochure 2MA, Sésamath Ma2.
- **Découverte** : les générateurs de trigonométrie et de droites de 2e sont ceux de la MP (ch_mp2.js, « méthodes
  guidées, nombres simples ») et l'app travaille en degrés alors que les épreuves de 2e sont en radians.
- À trancher : chapitre « Raisonner en géométrie » (vide, hors programme officiel) ; passer la trigonométrie du
  Collège en radians ; séparer les générateurs Collège et MP.

### 11e — fait (tools/niveau_11.md)

- Au niveau : la plupart des chapitres ; banques riches de proportionnalité et de calcul littéral au niveau des dossiers classe pilote.
- Corrigé : en 11e, le niveau 1 de 26 notions de 9e–10e prend les questions du niveau 2 (liste UP11) ; racprop au
  niveau du test 1.2 (√968, ∛−72'000, sommes de 3 termes) ; reduire N3 (fractions à numérateur binôme, dossier Ex. 17) ;
  idrem N3 (a√m − b√n)(a√m + b√n) (Ex. 20) ; angles N1 (alternes-externes au lieu de « autour d'un point ») ;
  automatismes des sujets de préparation de 11e au moins au niveau 2.
- À trancher : remontée du niveau 1 en 11e (d'accord ?) ; rac et carres encore utiles en 11e ? ; eq2disc dès l'année
  (plan LS, hors EVACOM) ? ; ∜1250 du test 1.2 au programme ? ; manquent : nommer un solide d'après son patron,
  expressions équivalentes. **À relire avant l'ouverture à la classe pilote** (colonne Contrôlé).

### Tes 3 commentaires d'hier soir — traités

- **fracmul-3-3an** : 4/5 + 5/4 · 5/6 = 221/120 (rien ne se simplifie) ; maintenant le produit se simplifie en croix,
  dénominateur commun ≤ 12, résultat lisible (ex. 1/2 + 8/5 · 5/3 = 19/6) ; deux autres formes de niveau 3 nettoyées.
- **Clavier qui saute** : l'aperçu apparaissait à la 1re touche et poussait le clavier de 44–46 px ; sa place est
  maintenant réservée (≈ 17 px de hauteur utile en moins, mais plus aucun saut). Test kp_stable (0 px).
- **Ensemble vide** : touche ∅ sur le clavier des listes de solutions ; ∅, { }, « aucune » acceptés ; consignes
  « touche ∅ (ou écris « aucune ») » ; test vide.html sur les 16 notions concernées.
### MP 3e–4e — fait (tools/niveau_mp34.md)

- Étalon : examen genevois MP TASV, domaine spécifique, sessions 2021–2024 (champ = chapitres A–J).
- Au niveau : la plupart. Remontés (N1) : puisrat, croissexp, volmp, similmp, posdroites, fctmp (N1 et N3), polymp ;
  formes d'examen ajoutées : eqabs N3, vectmp N3 (w = a·u + b·v), droiteparam N1. Aucune notion trop difficile.
- À trancher : pvectmp et fratmp (facultatifs au PEE, absents de l'examen) à garder ? ; volmp N1 (formule seule pour
  pyramide et cône) ; ineqmp N1 (−x + 8 > 11, niveau CO mais au PEE) ; puisrat N1 en exposant décimal (le polycopié
  n'écrit que des fractions) ; sinusmp (au PEE, pas à l'examen spécifique).

### MP 1re–2e — fait (tools/niveau_mp12.md)

- Étalons : tests Maurizio MP1/MP2 (2022–2025) et tes Tests S1.1 et S1.3 (2026).
- Niveau 1 des notions du CO reprises en MP remonté au niveau 2 (liste UPMP : 31 notions en MP 1re, 4 en MP 2e) ;
  le niveau 2 ne monte pas (tes épreuves = niveau 2–3 de l'app). Ex. de N1 trop faciles : « (−4) · 2 », « 3/4 = 24/? ».
- Calcul numérique de MP 1re complété : priorités, notation scientifique, simplification des racines ajoutées à
  l'année (elles étaient traitées comme du CO alors que ton Test S1.1 les évalue).
- À trancher : fracsimp, divcrit, premiers (PEE *) encore niveau 9e — garder ou sortir ? ; reduire, idrem, factor
  gardent leur N1 (tes tests s'ouvrent sur des factorisations directes) — OK ? ; vabs N1, recipaff N1, statfreq N1
  très courts ; domaine N3 (inéquation du 2e degré, hors PEE 2026) ; défis manquants (arith, rac, premiers,
  fracsimp) ; droitesinter N1 en 2e Collège donne encore la réponse dans l'énoncé (corrigé pour la MP seulement).
### 9e–10e — fait (tools/niveau_910.md)

- Références : plan de cheminement 9e/10e 2026-27, prescriptions cantonales CO 2023 (annexe PER), MER 2024. Les MER 9e
  enseignent la multiplication des relatifs, mais le plan genevois la place en 10e : l'app suit Genève.
- Formes hors programme écartées par classe (HORS_CO) et ~20 formes du programme ajoutées ; 3 défis (bissectrice dans
  un triangle isocèle, rectangles accolés, itinéraire sur carte). 9e : niveau 1 de 6 notions de niveau primaire remonté
  (UP9 : decread, deccomp, perim, aire1, solides, quadri). Défaut corrigé : défi des bougies (hauteur commune 0 cm).
- À trancher : UP9 d'accord ? ; référence R3 en 9e et LS en 10e (l'app ne distingue pas les regroupements) ; vitesse
  moyenne sur deux trajets écartée en 10e ; affine (pente par deux points, parallèle) en 10e ou en 11e ? ; racenc,
  puiss, monomes (formes LS) en 10e ? ; diagr en 9e (secteur circulaire, moyenne pondérée) ; défis propres de 9e à écrire.

### Ton commentaire de 00h28 (« toujours un petit décalage après la 1re action ») 

Envoyé avant la publication de la correction (2d106c8). **À revérifier** après avoir fermé et rouvert l'app ; s'il
reste un décalage, dis sur quel écran (séance, calibrage, problème) et avec quel clavier.

## Bilan de la nuit

Toutes les classes ont été auditées (9e → 11e, 1re → 4e Collège, MP 1re → 4e) ; registre tools/niveau.json
(253 notions) et colonne « Audit de niveau » du suivi. Décision transversale la plus importante : **niveau normal /
renforcé** (MA2 montré à tous en 3e–4e) et **radians au Collège** (trigonométrie de 2e en degrés, générateurs MP).

## Ajouts de la journée du 25.11

- **Tes commentaires du matin** (publiés) : « évaluation bilan » au lieu d'EVACOM ; case « Évaluation » (au lieu de « Mon test ») ;
  sujets blancs seulement sous Évaluation.
- **Calculatrice** (tools/calculatrice.md) : règle par notion (277 notions : 66 « résultat exigé », 209 « calcul permis »).
  À trancher : géométrie de 9e (calcul permis ?), pourcentages (0.25*160 accepté), probeq/proba 11e vs Collège,
  tradexpr, eqexp/eqlog MP (log(32)/log(2) accepté), listes de solutions (pas encore couvertes), clavier calculatrice
  sans lettres au CO.
- **Présentations** : …/#decouvrir (élèves, projetable) et …/#parents (Je suis parent) ; bouton « ▶ Présenter ».
- **Défis de niveau 4** : 40 notions de 9e–10e (src/defis_9.js, src/defis_910.js) et 19 notions de 2e Collège
  (src/defis_2c.js ; réservés à la 2e : les ouvrir aussi en 3e–4e ? probrat et fracetage sans étalon d'épreuve).
- **Robot** : 13 valeurs triviales corrigées, 2 fausses alertes d'angle (robot corrigé), 11 formules trop larges reprises.
- **Nom de l'app** (tools/nom_app.md) : Mathélo déjà pris (mathelo.fr, soutien en maths) ; top 5 : Mathfil, Quotimaths,
  Jalon, Mathpli, Quotipi. Marques (Swissreg, EUIPO, INPI) et comptes sociaux à vérifier à la main.
- **Tests** : kp_stable échouait sous charge (budget de temps trop court) : budget réglable par page.
- **Leçons actives** (14 notions : 3e géométrie de l'espace, 4e intégration / ln-exp / éq. différentielles / statdesc,
  2e ineqpoly) : figures 3D parfois petites (pscal3d, plans) à regarder sur téléphone ; posrel et etudelnexp un peu
  guidés (n·u affiché, f' factorisée) ; intparties et intsubst sans geste (« Essaie sur la figure ») : suffisant ?
- **Défis ouverts aux classes suivantes** (ta règle « savoir refaire l'avant tant que ce n'est pas trivial ») :
  2e → 3e–4e, 9e → 10e, 10e → 11e ; défis du secondaire II ajoutés (optim, arith, fracper, premiers, rac).
- **Tests** : une page en échec pendant la série complète est reprise une fois seule (kp_stable, sensible à la charge).

## Soir — France, derniers manques (agent frfin, fusionné) : à contrôler

1. `progcalc` en 4e : niveau 1 remonté au niveau 2 (la forme « nombre de départ négatif » n'est plus tirée en 4e). D'accord ?
2. Débordements possibles en 6e–5e : `symax` utilise la somme des angles et le triangle isocèle ; `mediatrice` parle du cercle
   circonscrit (calculs, pas constructions) ; `empil` « nombre maximal de cubes d'après 3 vues » peut-être un cran au-dessus de la 5e.
3. Énoncé des empilements : « aucun cube n'est caché : il n'y a pas de trou » (piles du fond au moins aussi hautes) — à relire.
4. Tle `suiteint` : limites de n·Iₙ (e, 1/e, 1/2) et Wallis exigeants ; corrigé de ∫ xⁿ/(1+x) (encadrement résumé) à vérifier.
5. Notes sur 20 en France : questions faites ; les leçons actives suisses sur la moyenne (« notes 6 ; 6 ; 3 ») pas encore.
6. Encore non couverts : 6e distance à un point, cercle comme ensemble de points, bissectrice, filtrer un tableau ; 5e tableaux
   de valeurs sans f(x), hauteurs ; 2nde algorithmique de simulation ; Tle y' = ay + f (en partie).
Couverture : 6e 90 %, 5e 93 %, 4e 96 %, 3e 94 %, 2nde 98 %, 1re 96 %, Tle 95 %.

## Soir — séparation complète France / romand (règle de l'enseignant, « très important »)

Sonde `tests/separation.html` (dans la suite) : 8 profils × tous les écrans + questions de l'année, marqueurs de l'autre
système dans les deux sens. Compétences France en 4 niveaux LSU. Présentations françaises pour un profil France.
Reste : intitulés des compétences en France (chantier « référentiel de compétences FR », libellés officiels) ; leçons actives
suisses sur la moyenne en notes 1–6.
