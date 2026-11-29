# Pépite² (ex-5min2maths) — où on en est

Fichier d'état unique (journée ménage du 28.11). **On le met à jour au lieu de créer un rapport daté.**
Les rapports datés des agents vont dans `tools/archive/`, et l'essentiel en est reporté ici.
La vision à long terme reste dans `ROADMAP.md` (local, hors dépôt).

Dernière mise à jour : 29.11.2026 (contenu : Équations 1 de 11e « prêt pour le test », correcteur « plus grand facteur commun »)
Dernière mise à jour : 29.11.2026 (contenu : factorisation 11e et Jour J ; Équations 2 de 11e, lot B)

## Agents (structure du 28.11)

Trois commandes seulement, chacune avec son worktree permanent `../5min2maths-wt/<rôle>` (branche `agent/<rôle>`) :
**/contenu** (modes : niveau <classe>, figures, vraisemblance / variété, faibles), **/app** (écrans, univers Pépite²,
présentations / PDF, commentaires d'interface), **/entretien** (tests, ménage, poids / chargement, routines).
2 agents au plus en même temps. Routines cron : robot 3 h 30, tests de nuit 5 h, miroir Dropbox 6 h 10, revue élèves
Claude 6 h 40, gardien Chromium toutes les 5 min (tableau dans la commande /entretien).

## Publication

**Règle générale (enseignant, 28.11) : une seule publication par jour**, en fin de journée, avec tout ce qui est
fusionné et validé ; dans la journée on fusionne et on teste sans pousser. Exception : bug bloquant, avec son accord.

## À montrer à l'enseignant (non fusionné)

- **Commentaires d'interface du 28–29.11** (`/app`, branche `agent/app`, rapport `archive/app_commentaires_29-11.md`,
  captures `~/Projets/5min2maths-wt/app/tests/_shots/app/commentaires/`) : **« Prise en main »** (3 cartes (décision 29.11) ≈ 20 s, passable,
  avant le positionnement, une fois par appareil, rejouable dans Réglages : pavé √36 / x² + 6x + 9, calcul tapé vs valeur
  seule 10/16, y = 3x + 5, de tête / papier-crayon + brouillon) — avant le positionnement (validé 29.11), fusionné ;
  séance renommée **« Ma récolte du jour »** (constante SEANCE_LABEL ; PDF de présentation à recompiler) ; curieux :
  formules du retour composées + encart « Énoncé » ; écran d'ouverture ralenti, la pépite grossit de 172 px à 60 % de la largeur (4,5 s) ; pépite qui s'envole plus visible
  (1,1 s, halo) ; brouillon plus grand sur tablette / ordinateur ; sortie « ← Accueil » dès la 1re question (et leçons de séance).
- **Équations 1 de 11e « prêt pour le test »** (29.11, `/contenu` lot A, branche `agent/contenu`, rapport
  `archive/contenu_eq1_29-11.md`, captures `tests/_shots/contenu/eq1/`) : eq1, eqfrac, formule, probeq — en 11e, formes
  propres à la 11e seulement (formes du Collège et de 10e reprises + 17 nouvelles : une parenthèse, x = 0 / aucune / tous,
  x² qui s'éliminent, produit en croix, « − » devant une fraction, trois fractions, cône → r, boule → r (racine cubique),
  « laquelle est juste ? », isocèle, croisement, partage en trois, rectangle agrandi…) ; niveaux = difficulté, chaque niveau
  mélange ≥ 3 techniques (TECH de 11e : 6 / 4 / 4 / 5) ; UP11 retiré pour eq1, eqfrac, probeq. Mécanisme : une entrée VARX par
  niveau marquée `f.co = [11]`, `f.only` (Engine.build) — les autres classes tirent exactement comme avant. Sonde 600 tirages
  par niveau : 0 défaut. Jour J : sous-groupe « Équations 1 » (Tout cocher, ordre du cours, test complet 19 questions),
  contrôle `tests/ref_co.js`. Sujet de préparation de 11e : `RICH.eq11` (6 exercices, 3 raisonnements, MER 11e ; le chapitre 6
  entier garde RICH.eq1c). Correcteur : 2(10x + 4) pour 4(5x + 2) → « juste, mais pas au maximum » (statut forme),
  `tests/test.html`. Calibré sur PER + MER 11e : **pas encore de dossier 11LS sur les équations**.
- **Commentaires de l'auteur du 28–29.11** (`/contenu`, branche `agent/contenu`, rapport `archive/contenu_commentaires_29-11.md`) :
  (1) **maîtrise** : une notion n'est maîtrisée qu'avec 3 réussites du premier coup, sur 2 jours au moins, dont une au
  niveau ≥ 2, sans échec dans les 3 dernières (`Engine.mastered`, partout : carte, Ma semaine, badges, chapitre en classe) ;
  note 6 : en plus 2 formes différentes (`compSix`) ; profils existants : maîtrisée sur ≥ 3 réussites = gardée jusqu'au
  prochain échec, sinon « en route ». Effet simulé (56 j) : 11e fort 33 → 13 notions vertes, moyen 14 → 7, faible 9 → 2.
  (2) **pas de questions jumelles** dans une séance (même ctx ou même énoncé à nombres près, d'un niveau à l'autre ;
  combi-3-tza après combi 2 « poignées de main ») ; (3) derivth : piège reformulé (rien ne manquait), contrôle des valeurs
  vides dans toutes les leçons (aucune trouvée). Captures de la carte de progression à faire avant validation.

- **Mine « Creuser encore »** (`/app mine`, branche `agent/app3`, commit e65c492, rapport dans la branche :
  `tools/archive/app_mine_28-11.md`) : captures `~/Projets/5min2maths-wt/app3/tests/_shots/app/mine/voir_mine.html`.
  Questions : (1) titre des lignes = début de l'énoncé ou chapitre seul ? (2) garder « ⛏️ Encore un ? » au bilan ?
  Fusionner après validation → publication du lendemain.
- **Grands problèmes 11e et 1re Collège** (`/contenu`, branche `agent/contenu6`, rapport
  `archive/contenu_grands_problemes_28-11.md`) : formes de grands problèmes 11e 15 → 33 (9 → 23 notions), 1re Collège
  11 → 26 (5 → 18 notions) ; année simulée de 35 semaines : 33 et 26 formes distinctes (avant 15 et 11). Une 4e partie
  ajoutée à 30 problèmes riches existants (même contexte), 3 nouveaux (voiture électrique, allée autour d'un bassin
  pour factor, tour par deux visées) ; `co: [11]` / `[12]` seulement, la version à 3 parties reste pour le défi du jour des faibles.
  À relire par l'enseignant (énoncés), puis fusion. Reste pour 35 sans reprise : 1C +9, 11e +2.

- **Factorisation 11e et Jour J** (29.11, `/contenu`, branche `agent/contenu`, rapport `archive/contenu_factor_jourj_29-11.md`,
  captures `tests/_shots/contenu/factor/`) : (1) **factor** : chaque niveau mélange les techniques (mise en évidence,
  différence de carrés, carré parfait, trinôme, au maximum, trouve l'erreur, « quelle méthode ? ») et ne monte qu'en
  difficulté (7, 8, 7 formes ; 12 nouvelles) ; COMPS par difficulté ; techniques `TECH.factor` (6 lignes) pour le Jour J.
  Aussi « une technique par niveau » corrigé : **distrib** (double distributivité dès le niveau 1, `double1`, écartée en 10e)
  et **eq2fact** (trinôme simple dès le niveau 1). (2) **Grille « Je sais… » en rotation** (src/qcm.js, AT_MAX = 8) :
  lignes possibles du test = `atAll` (techniques ou compétences) ; chaque test rapide en prend 8 (jamais testées, une
  notion après l'autre, puis ratées, puis ~ / ✗, puis les plus anciennes) ; grille = toutes les lignes déjà testées
  (1er test / Après par ligne) + « N compétences pas encore testées » ; bouton « Test rapide suivant ». Calcul littéral
  entier (30 lignes) : 4 tests rapides. (3) **Test complet** (`screenFull`, Jour J « En plus » et programme à J−3) :
  une question tapée par ligne, niveau 2 → 3 → 1, pause / reprise (`state.fullTest`), grille ✓ ✗ et « À revoir » ;
  Calcul littéral 1 : 18 questions (≈ 12 min), CL2 : 12 (≈ 8 min), chapitre entier : 30 (≈ 20 min). **Sous-groupes**
  « Calcul littéral 1 / 2 » avec « Tout cocher », ordre du cours (`JJ_SUB`, paquet 11). **demoalg ouverte à la 11e**
  (33-LI10) : 5 formes de 11e (`co: [11]`), diviseur toujours présent / critères 7 et 9 / absurde réservés au Collège
  (`CO_X.hors`, fusionné dans HORS_CO), rappel de 11e sans l'absurde. (4) Contrôle « Jour J couvre le plan d'études » 11e
  dans `tests/ref_co.js`. Code propre à la 11e dans ch11_litt.js (paquet 11) ; engine.js ne fait que fusionner `CO_X`.

- **Équations 2 de 11e « prêt pour le test »** (29.11, lot B, `/contenu`, branche `agent/entretien`, rapport
  `archive/contenu_eq2_11e_29-11.md`, captures `tests/_shots/contenu/eq2/`) : critères 1–5 faits, 6 (contrôle de
  l'enseignant) à faire. Calibré PER + MER 11e (pas de dossier 11LS) ; « formule de Viète » = formule de résolution.
  Chaque niveau mélange ≥ 3 techniques (26 formes nouvelles), probeq2 4 → 7 formes par niveau, solution écartée
  toujours expliquée ; `viete` (somme / produit) écartée en 11e → `autre-solution` ; TECH, COMPS, sous-groupe Jour J
  « Équations 2 » (JJ_SUB CO.11C06, sans écraser « Équations 1 » du lot A) ; contrôle dans tests/ref_co.js ; jjBuild
  40 essais (test complet : lignes parfois sans question, ref_co rouge au hasard, aussi sur master). À décider : viete
  en 11e, libellé « formule de Viète », carre-agrandi (1er degré) dans probeq2, réponses au centième.

## File d'attente (28.11)

- **/entretien, à faire : poids des classes** — après factor + Jour J + Équations 1 et 2, la 10e charge +34 Ko (1426) :
  du contenu propre à la 11e / 1re est chargé par la 10e. Le ranger dans les paquets de la bonne classe, puis redescendre
  les plafonds de tests/poids.html (relevés le 29.11 au soir : 10e 1435, 11e 1420, 1re 1495, MP 1870, FR 2140). Le
  premier chargement d'un nouvel élève reste sous 690.

- **30.11, EN TÊTE : figures (commentaires de l'auteur du 29.11)**. (1) volcone-2-lx6 « cône mal dessiné » (h = 8, r = 15 →
  galette ; « r = 15 » flotte sans segment) ; trigcercle-2-zgf « angle pas propre » (60° : étiquette coupée par le pointillé,
  axes absents). Figures en SCHÉMA : proportions bornées (jamais galette ni aiguille), segment + étiquette posée dessus,
  étiquettes hors des pointillés quel que soit l'angle. (2) L'AUDIT : la planche montrait UN tirage par figure ; dessiner
  chaque figure sur ses cas extrêmes (valeurs min / max, angles particuliers), détection automatique des étiquettes
  superposées et des proportions absurdes (étendre la détection du robot), planche réduite aux cas suspects. Aussi :
  volcone N2 = 75 % d'échec et 40 s en médiane (signaux muets).
- **FAIT le 29.11 au soir (branche `agent/contenu`) — /contenu figures, lot 2** : les 42 suspects restants de l'audit →
  0 (graine 20261129) : hauteur sur l'hypoténuse, cercle de Thalès et tangente, Thalès, losange, rectangle à paver, cadre,
  triangle quelconque, milieux, repères (points, aires d'intégrales), suites, droite graduée, motifs, pavé dans un repère,
  poteaux. Faux positif corrigé dans le détecteur (inconnue « … = ? » en couleur). Planche avant / après :
  `~/Projets/5min2maths-presentation/controle/figures2/index.html`. Rapport `tools/archive/contenu_figures2_29-11.md`.
  Autres graines : 20261130 6 → 0 (triangle rectangle allongé borné, α et β chacun à son sommet, noms de points de
  FIG.plot hors des axes et chiffres, cube percé, symax, pscal). Reste 2 cas rares (graines 20261201–02) : « O » du pavé
  très haut (repere3d-2), « A » du cercle de diamètre [AB] quand A est sur l'axe et le cercle (cercletan-1).
- **FAIT le 29.11 (branche `agent/contenu`, à fusionner et publier le 30.11) — /contenu figures (commentaires de l'auteur du
  29.11, volcone-2-lx6 et trigcercle-2-zgf)**. (1) Figures en SCHÉMA : cône h/r ramené entre 0,7 et 2,5 (« pas à
  l'échelle » si ramené), rayon / diamètre / hauteur / génératrice chacun sur son segment, étiquette posée dessus ou à son
  bout, hauteur en cote si elle ne tient pas ; même règle : cylindre, boule, demi-boule, cornet, cube percé, silo, prisme
  (triangle borné, hauteur en cote), façade / solide composé (toit étroit). Cercle trigonométrique : axes tracés PAR-DESSUS
  le disque (ils étaient cachés dessous), étiquette d'angle placée hors de tout trait quel que soit l'angle (0°–360°) ;
  idem cercle + droite (trigeq), angle au centre / inscrit, secteur étroit, triangle rectangle à angle aigu, étiquettes
  d'angle de geo.js (hors segments, arcs et autres étiquettes), noms de sommets des solides de trx.js (D sur les pointillés).
  (2) AUDIT : `tests/figcheck.js` (contrôle commun : étiquettes superposées, coupées par un trait, trait masqué, cote loin
  de son trait, proportions des solides ; tirages aux bornes `FigCheck.extreme` ; balayage `FigCheck.sweeps`) utilisé par
  le robot (`tests/bot.html`), la section `tests/questions.html#section=figs_extremes` (ÉCHEC si la famille solides /
  angles a un défaut) et la planche `python3 tools/galerie.py --suspects` → `suivi/galerie/suspects.html` (une figure par
  ligne, en grand, zoomable sur téléphone). Bilan : 1'924 figures dessinées, 197 suspectes avant → 42 après, aucune dans la
  famille solides / angles. Restent (hors famille, à traiter) : hauteur sur l'hypoténuse (« H » sur l'équerre, « a = ? »
  loin), cercle de Thalès (cotes sur le cercle), Thalès (« D »), triangle quelconque (« γ = … » loin du sommet), triangle et
  milieux (cote loin), pavé dans un repère (chiffres sur les arêtes), losange plat, cadre (« 1 cm »), aires d'intégrales
  (axe sous la surface, « A »), suite (« uₙ »), motifs (« Étape 1 » hors cadre), droite graduée (« (d₁) »), poteaux
  (« câble ? »). Captures : `tests/_shots/contenu/figures/` (avant_ / apres_ volcone et trigcercle, planche_suspects.png).
  Silo (commentaire sur volcone-4-4) : cône EN DESSOUS (trémie) dans l'énoncé du défi volcone, figure GF.silo ajoutée ;
  idem MP 3e (volmp, silo de ch_mp3) ; le silo de defis.js (grain versé dans le cylindre) garde un « toit en forme de cône ».
  Rapport : `tools/archive/contenu_figures_29-11.md`. Volcone N2 (75 % d'échec, 40 s) : à revoir après publication.
- Fait le 29.11 au soir (non publié) : fond quadrillé au démarrage supprimé, carte d'installation de retour après
  désinstallation (4e89043) ; lots Équations 1 et 2 fusionnés.

- **EN COURS depuis le 29.11 à 14 h 30 : deux agents « prêt pour le test » 11e** (ex-« nickel »). Critères : au niveau [PER,
  MER, dossier de l'enseignant], juste, vraisemblable, varié [≥ 3 formes par niveau, techniques mélangées], Jour J complet
  [sous-groupe, autotest, test complet, contrôle tests/ref_co.js], puis **validé à l'usage** (décision du 29.11 : pas de
  contrôle par échantillon de l'enseignant, « c'est à l'usage que l'app va se façonner » ; votes et commentaires des élèves
  traités chaque matin). (A) **Équations 1** (test 11LS 05.02, **FAIT, branche `agent/contenu`, à fusionner**) : eq1, eqfrac, formule, probeq + correcteur « plus grand
  facteur commun » — worktree contenu ; (B) **Équations 2** (test 26.02) : eq2, eq2fact, eq2disc, probeq2, Viète, paramètre
  — worktree entretien. Pas encore de dossier 11LS sur les équations : PER + MER, vérification croisée plus tard.
  Fusion le 29.11 au soir, captures et publication le 30.11.

- **FAIT le 29.11 (branche `agent/contenu`) — /contenu : correcteur « plus grand facteur commun »** (décision de l'enseignant, 29.11) : 2(10x + 4) accepté pour
  4(5x + 2) → « juste, mais pas au maximum » (statut forme, comme une fraction à simplifier), toutes les notions de mise en
  évidence ; test de non-régression dans la page du thème.
- Décisions du 29.11 (factor / Jour J) : trinômes GARDÉS dans factor (ils sont dans le dossier 11LS : « Identité remarquable 4 »,
  « factorise de manière maximale ») ; « Prouver en algèbre » en 11e ; demoalg en 1re = reprise du CO mais plus forte (UPC) ;
  test complet = une question par compétence (pause possible) ; autres notions 11e « une technique par niveau » : plus tard,
  chapitre par chapitre avant chaque test de la 11LS.

- **/app, revue des élèves Claude du 29.11 (n° 1–3) : FAIT le 29.11 (branche `agent/app`, à fusionner pour ce soir)** :
  (1) évaluation active → « Demain : 📝 Sujet de préparation (évaluation : étape 4 sur 6) » (`tomorrowLabel`, toutes les
  étapes, même numéro que la page Test ; jour J inchangé) ; (2) titre du bilan « 4 questions réussies, dont 1 du premier
  coup » (« en t'y reprenant » si aucune ; compteur `session.firstN`), libellé « Réussies 2,5 / 4 » gardé (a83df9d) ;
  (3) `carnetSweep()` : quand la règle passe à une réussite (`carnetNeed()` = 1), les erreurs à 1 réussite sont polies
  (accueil, départ d'À polir, bilan), comptées « polies cette semaine ». Test : `tests/seance.html#section=revue29`.
  Captures avant / après : `tests/_shots/app/revue29/` (page `tests/_cap_revue29.html`). N° 4–7 corrigés (a8a5944).

**EN TÊTE (demain 29.11, décisions 28.11)** :
0. **`/entretien poids` FAIT le 29.11 (branche `agent/entretien`, à fusionner)** : nouvel élève 777 → 673 Ko gzip ;
   lignes `// @paquet <étiquette>` qui coupent un fichier source en morceaux (build.py ; pages de test et dist/ inchangées) :
   variantes.js (sections 9e, 10e, 11e, sec. II), defis_sec2.js (paquet 12, grands problèmes → 11) hors du code commun ;
   paquets « 9s » / « 10s » (9e seule / 10e seule) pour les banques à grades de riche_9.js / riche_10.js (11e 1'392 → 1'376,
   France 2'113 → 2'097 sans rien perdre). Plafonds de tests/poids.html redescendus (690 / 1'410 / 1'395 / 1'475 / 1'845 /
   2'115). Détail : tools/poids.md § Morceaux. Pistes : sections mixtes de variantes.js (≈ 31 Ko), defis.js (137 Ko gzip,
   commun), perco.js (31 Ko, CO) ; une forme `co: [10]` ne peut pas quitter la 11e sans changer son VAR.
1. **FAIT le 29.11 (branche `agent/contenu`, à valider, voir « À montrer ») — Factorisation 11e** (testée par l'enseignant : il n'a vu que de la mise en évidence) : niveaux = difficulté, pas type
   de technique ; chaque niveau mélange mise en évidence, identités (x² − 16, carrés parfaits), puis au maximum / trinômes
   / « trouve l'erreur » ; question « quelle méthode ? » ; même vérification pour toutes les notions de 11e.
   Liste Jour J actuelle de « 5. Calcul littéral » (11e, relevée par l'enseignant) : Identités remarquables, Factoriser,
   Supprimer des parenthèses, Substituer, Écrire une expression littérale, Réduire, Développer, Écriture algébrique et
   expressions équivalentes → (a) la PREUVE manque (objectif de Calcul littéral 2 ; demoalg n'existe qu'en 1re Collège :
   l'ouvrir à la 11e à son niveau) ; (b) deux sous-groupes « Calcul littéral 1 » (test 18.12) et « Calcul littéral 2 »
   (test 22.01), chacun avec « Tout cocher » ; (c) ordre du cours (écrire, substituer, réduire, parenthèses, développer,
   identités, factoriser, prouver).
   **Cause trouvée (28.11)** : grille « Je sais… » limitée à AT_MAX = 8 lignes (src/qcm.js, atRows) : avec tout un chapitre
   (8 notions), une seule ligne par notion, la compétence de base (« Factoriser par mise en évidence ») ; identités et
   trinômes disparaissent. Le 8 est une décision de l'enseignant (21.11) : le GARDER. Piste retenue : 8 lignes par test rapide, mais choisies en
   rotation (jamais testées, puis ✗ / ~, puis les plus anciennes) → tout le chapitre en 2–3 tests ; écran final « N
   compétences du chapitre pas encore testées : refais un test rapide avant le jour J ».
   **+ « Test complet du chapitre »** (validé 28.11) dans Jour J : exhaustif (une question par compétence du chapitre),
   annoncé « ≈ 15 min », conseillé une fois à J−3 / J−2, interruptible et repris sans perte, grille complète ✓ ~ ✗ et
   liste « à revoir » à la fin.
2. **Couverture du Jour J = plan d'études** (règle générale ; 11e : contrôle fait le 29.11, `tests/ref_co.js` ; reste la 1re Collège) : pour chaque chapitre, le parcours Jour J (séances de
   préparation, test rapide, sujet, grille « Je sais… ») touche CHAQUE objectif du plan d'études ; contrôle automatique
   objectifs ↔ formes servies ; 11e d'abord (tests 7 et 8 : Calcul littéral 1 et 2), puis 1re Collège.
3. « nickel » 11e Équations 1 (1er degré, mise en équation) et Équations 2 (2e degré,
factorisation, Viète)**, à finir avant mi-janvier (11LS y arrive après Calcul littéral 2, test du 22.01) ;
puis **`/contenu faibles` : exemples résolus pour les élèves en difficulté** (validé 28.11) : 3 paliers qui s'effacent —
(1) exemple jumeau entièrement résolu (même générateur, autres nombres, pas à pas existant) AVANT la question, « J'ai
compris → à moi » ; (2) exemple à compléter (dernière étape) ; (3) seul, pas à pas disponible ; palier selon réussite /
échec ; automatique pour l'élève « en difficulté » sur une notion nouvelle ou ratée, bouton « 📖 Voir un exemple » pour
tous ; mesurer en simulation (réussite, durée : +30–60 s) puis captures à montrer avant d'appliquer ;
puis « nickel » 10e (ch. 6 après décisions, 10, 11, 4, reprises 3-1-2, courts) et « nickel » 9e ;

## Publié le 28.11 à 17 h 20 (commit 3a8eba5, publication unique du jour)

Écran d'ouverture animé + slogan « carrément » ; pépites seul score, carte « Mon niveau » (Mathélo visible) et « Ton niveau
monte ! » ; animations (pépite qui s'envole, bilan, pépite polie, filon, barre) + étincelles aux grands moments ; mini-pépite
à la place de 🟡 ; portes en couleur ; figures (105 formes ajoutées, figures superficielles retirées) ; grand problème de la
semaine (grands problèmes seulement, aide aux faibles ; 11e 33 formes, 1re Collège 26) ; +20 questions curieuses, +15
histoires ; audit de niveau 10e (61 notions) et « nickel » 10e ch. 7, 8, 9 ; test de préparation de 9e (litt9) ;
présentations ; commentaires des testeurs ; tests regroupés (95 pages), scripts fiables. Non publié : la mine « Creuser
encore » (branche agent/app3, à valider). Plafonds de poids relevés (voir point 0 de la file).

## En cours

- **Univers Pépite²** : accueil fait (27.11, `pepite_accueil.md`) ; écrans et présentations / PDF en cours (agents du
  28.11, branches `agent/pepite-ecrans` et `agent/pepite-presentations`) ; captures à montrer avant publication.
- **Ménage** (28.11) : rapports archivés ✓, ce fichier ✓ ; tests regroupés par thème ✓ (branche `agent/entretien`, à fusionner :
  180 → 95 pages, sections dans `tests/lot.js`, doc `tests.md`, bilan `archive/entretien_tests_28-11.md`). Aperçus et
  contrôles déjà cassés AVANT la fusion, jamais vus (« ERR » n'était pas lu comme un échec) : `home_nav` (clic sur un
  bouton absent), fin de `free` (bouton de séance absent), aperçus `act_ch11b_vue`, `act_ch11c_vue`, `act_manip_vue`,
  `free_vue`, `eq1c_vue`, `no11_vue`, `code`, `cmt`, `lesson`, `domaine` : à réparer ou à supprimer (`/entretien`).
- **Audit des figures** (demande du 28.11, `/contenu figures`, rapport `archive/contenu_figures_28-11.md`) : 105 formes
  reçoivent une figure dans 17 notions (11e : airepyr, volmanq, volcomp, volcone, thales, thalesrec, cercthales, angles,
  pythrec, probeq2 ; 1re : euclide, exactes, geocomb, droitesrem, trigo, trigexact ; 9e : volpave), branche
  `agent/contenu`, à fusionner après contrôle des captures (`tests/_shots/contenu/figures/`). Reste (par fréquence) :
  repère de pythrec 2, rectangles cotés (sysprob, sys2, ineq2, ratden), simil, cylindre donné par son diamètre
  (airelat, volmanq 4), disque / secteur (10e), voldecomp ; puis 2e–4e Collège et MP. À décider : figures qui feraient
  la mise en équation (eq2 4, idrem 4) ou trancheraient la question (pythrec 1–2, paraboles).
- **Élagage des figures superficielles** (demande du 28.11, `/contenu figures`, rapport `archive/contenu_elagage_28-11.md`,
  branche `agent/contenu2`, à fusionner après contrôle des captures `tests/_shots/contenu/elagage/`) : 57 couples
  notion × niveau × figure retirés (128 sites) — balances, objets alignés, barres de %, trajets, « ×k », bâtons et urnes
  qui répètent l'énoncé, paraboles / hyperboles / tangentes / sinus qui donnaient la réponse, mise en équation
  (probeq2), cercle trigo sur des conversions ; fonctions `balance`, `items`, `blocks`, `sciScale`, `road`, `barChart`
  supprimées. Décisions de l'enseignant sur les 11 cas (28.11, appliquées) : retirés aussi la droite graduée de
  « Calcule (−1) + 7 », le pavé de solides 1 (compter les faces), les arbres de denombr 1 (énoncés sans renvoi à
  l'arbre ; pas à pas réécrit), polyreg 2 (`FIG.polyTri` supprimé), fref « x² ≤ 9 » ; gardés : carré aire → côté,
  cercle trigo des valeurs exactes, tableau de signes, repère de sys3, plongeuse, figures des leçons.

- **Grand problème de la semaine** (décision du 28.11, `/contenu`, rapport `archive/contenu_probleme_28-11.md`, branche
  `agent/contenu3`, à fusionner) : le problème est un code fixe tiré parmi les **grands** (≥ 4 parties, en situation,
  au programme : `Engine.probKind`) ; repli explicite `weeklyPick.g` : chapitre en classe (grand → riche 3 p. → court),
  puis reste de l'année (idem), puis reprises (grand → court) ; jamais deux fois le même problème (forme déjà donnée = autres
  nombres). Élève faible : même problème + aide (`Engine.weeklyAid` : plan, « Coup de pouce » par partie, 4 essais) ;
  simulation : parties justes 73–80 % (avant 58–62 %), mais 18–21 min (avant 12). 4 grands problèmes de 11e ajoutés
  (silo, piscine, bonbons, taxi). **Inventaire : aucune classe n'a 35 grands problèmes de l'année** (11e 15, 1re
  Collège 11, MP 1re 22, 2e Collège 33 ; MP 3e–4e 0, 4e Collège / 1re FR / Tle 1, 3e Collège 2) : contenu à écrire.
  **API « Creuser encore » pour `/app mine`** : `Engine.digOpen(state)`, `Engine.digMore(state, n)` →
  `[{ code, id, kind: "semaine"|"chapitre", week?, done?, label, parts, minutes }]`, `Engine.digQuestion(state, code)`,
  `Engine.digNote(state, code)` ; pépites ordinaires, jamais `YP.weekly` ; historique `state.weeklyHist` (sauvegarde :
  champ `wh`). `src/app.js` : séance weekly = `Engine.weeklyQuestion`, `renderProblem` affiche `q.aid` et respecte
  `q.maxTries` (styles `.aid`, `.aid-plan` à faire par /app ; « Refaire » après le problème de la semaine à revoir).
  Nouvelle page de thème `tests/probleme_semaine.html` (à intégrer au regroupement de `/entretien tests`).
  À décider : 4 ou 3 essais pour les faibles (durée) ; chapitre en classe sans grand → riche du chapitre
  (choix actuel) ou grand d'un autre chapitre ; ordre d'écriture des grands problèmes manquants.

- **Audit de niveau 10e terminé** (28.11, `/contenu niveau 10e`, rapport `archive/contenu_niveau10_28-11.md`, branche
  `agent/contenu5`, à fusionner) : 61 notions de l'année, toutes auditées (`niveau_910.md` § 3, registre `niveau.json`).
  30 nouvelles : 9 au niveau, 12 remontées (**UP10** : niveau 1 des reprises de 9e → 2, decadd / reladd / prop → 3), 5 corrigées
  (13 formes de 10e : fractions négatives, aires avec disque, pyramide, substitution avec relatifs, deux simples
  distributivités ; double distributivité et formule du rectangle écartées), 2 hors programme retirées de l'année (dec10,
  proptab), 2 à valider (arith, premiers). **Défaut du moteur corrigé** : la mémoire des ctx ne retenait que les questions
  à ctx → 1 ou 2 formes à ctx parmi des formes sans ctx presque plus tirées (42 couples notion × niveau, toutes classes).
  Contrôle `tests/parcours.html#section=niv10`. Ordre proposé pour le « nickel » 10e : ch. 6 Puissances et racines, 7 Calcul
  littéral, 9 Équations, 8 Pythagore, 10 Proportionnalité, 11 Fonctions, 4 3D, puis reprises 3, 1, 2 et courts 5, 12–14.

- **« Nickel » 10e, ch. 7 Calcul littéral** (28.11, `/contenu`, rapport `archive/contenu_nickel10_ch7_28-11.md`, branche
  `agent/contenu7`, à fusionner) : liste de contrôle de `chantier_11e.md` sur litelab, valnum, reduire, monomes, distrib,
  litconv : + 8 formes de 10e et 2 défis (programme de calcul, allée), trapèze et « n + 1 » écartés, « Développer » sans
  double distributivité en 10e (exemple, indice, rappel, leçon active), **sujet de préparation de 10e = `RICH.litt10`**
  (5 exercices modelés sur le MER 10e, 5 raisonnements ; avant, la 10e recevait la banque de 11e). `riche.js` (fin,
  `richChapter`) touché : à fusionner avec la branche de l'autre agent /contenu. Contrôle à faire : un sujet de 10e imprimé
  et relu ; la 9e (9C10) tire encore la banque de 11e (à traiter au « nickel » 9e). Prochain : ch. 9 Équations (ou ch. 6
  après décisions).

- **« Nickel » 10e, ch. 8 Pythagore** (28.11, `/contenu`, rapport `archive/contenu_nickel10_ch8_28-11.md`, branche
  `agent/contenu9`, à fusionner) : pyth et pythfig ; + 11 formes de 10e et 2 défis (MER 10e GM62–GM70 : échelle sous la
  fenêtre, tyrolienne, rampe, hauteur issue de l'angle droit, jogging, losange, trapèze rectangle, armoire, chalet,
  hexagone, antenne) ; **racines en √n en 10e partout** (corrigés et étapes des formes de 11e écrivaient « 2√34 »,
  `racine10`, engine.js) ; rappel, indice et leçon active de 10e sans a√b ni réciproque ; **sujet de préparation de 10e =
  `RICH.pyth10`** (6 exercices, 4 raisonnements ; avant : banque de 11e avec réciproque). Blocs séparés en fin de
  `variantes.js` et de `riche_10.js` (l'agent du ch. 9 écrit aux mêmes fichiers). Contrôle à faire : un sujet de 10e imprimé.
- **« Nickel » 10e, ch. 9 Équations + correctif 9e** (28.11, `/contenu`, rapport `archive/contenu_nickel10_ch9_28-11.md`,
  branche `agent/contenu8`, à fusionner) : eqverif, eq1, eqfrac, probeq : + 13 formes de 10e et 2 défis modelés sur le MER
  10e (« − » devant une parenthèse, équations impossibles et indéterminées, x² qui s'annulent, vérifier, têtes et pattes,
  angles, âges, billets, troupeau, coffre, partage), rappel eq1 de 10e (TXT_CO) ; **sujet de préparation de 10e =
  `RICH.eq10`** (avant : `RICH.eq1c` de 1re Collège, avec le 2e degré) ; **sujet de 9e (9C10) = `RICH.litt9`** (avant :
  `RICH.litt11`). Contrôle : `tests/parcours.html#section=nickel10_ch9`. Chapitres de 10e qui tirent encore une banque
  d'une autre classe : 10C05 (prop11), 10C06 (no1c), 10C11 (fct11) [10C08 Pythagore : fait, pyth10]. Contrôle à faire : un sujet de 10e
  « Équations » et un de 9e « Calcul littéral » imprimés et relus.

## À décider

- **Équations 1 de 11e (29.11)** : (1) racine cubique (boule) sans touche ∛ : consigne « (A)^(1/3) » ; ajouter ∛ au pavé (/app) ?
  (2) formules d'une opération (U = RI → I) gardées au niveau 1 de 11e (FA284 est de ce niveau) ? (3) « aucune / tous / x = 0 »
  dans eq1 dès le niveau 1 (FA253–FA255) : d'accord ? (4) à recouper avec le dossier 11LS « Équations » quand il existera.

- **Factorisation / Jour J (29.11)** : (1) trinôme dès le niveau 1 de factor (x² + 5x + 6, petits nombres positifs) :
  gardé, ou à partir du niveau 2 seulement ? (2) demoalg en 11e : statut « vu » en 1re Collège (reprise du CO), au lieu de
  « à venir » : d'accord ? Libellé « Démontrer en algèbre » ou « Prouver » en 11e ? (3) Test complet du chapitre entier
  ≈ 20 min (30 compétences) : garder une question par compétence, ou limiter à ≈ 15 min (24 questions) ? (4) Autres notions
  de 11e encore « une technique par niveau » (non modifiées) : idrem (calcul mental, compléter : N3), proba (sans remise,
  « au moins un » : N3), denombr (combinaisons : N3), eq2disc (Viète, paramètre : N3), thalesrec (contraposée N2,
  prouver-calculer N3), pctvar (TVA : N3) ; le test complet les couvre déjà (une ligne par niveau).

- **Maîtrise (29.11)** : règle « 3 réussites / 2 jours / niveau ≥ 2 / pas d'échec dans les 3 dernières » gardée telle quelle ?
  Les élèves faibles simulés n'ont presque plus de notion verte en 4 semaines (0,3 à 2) : afficher « 2 réussites sur 3 »
  (`Engine.masteryGap` prêt), ou 2 réussites, ou « pas d'échec » sur les 2 dernières ?

- **10e ch. 8 (28.11)** : réciproque exclue (plan) alors que les MER 10e la travaillent (GM53–GM61) : d'accord ? ; formes de 11e
  gardées en 10e : distance dans un repère, carré inscrit dans un cercle, triangle rectangle isocèle (x² = 8) ?
- **10e ch. 9 (28.11)** : défis eqfrac « robinets, peintres, imprimantes » (1/a + 1/b) gardés en 10e ou réservés à la 11e ?
- **10e ch. 7 (28.11)** : défis de calcul littéral qui font résoudre une équation simple (« x pour un périmètre de 38 cm ») avant le
  chapitre 9 : gardés ? ; monomes N3 « quotient » en 10e LS ?
- **10e (28.11)** : arith, premiers (« CT » au plan, travaillés dans les MER 10e) gardés ou retirés de l'année ? ; dec10 et
  proptab retirés de l'année : d'accord ? ; decadd, reladd, prop au niveau 3 dès le niveau 1 (révision) ou retirés de
  l'année ? ; restent du 25.11 : vitesse moyenne sur deux trajets écartée, affine 2 (pente par deux points, parallèle),
  racenc 2, puiss 3, monomes 3 en 10e LS ?

## Calendrier (décision du 28.11 soir)

**Ouverture aux élèves (même testeurs-élèves) en janvier 2027**, après les vacances de Noël ; décembre et les vacances =
finalisation ; discussion avec la direction d'ici là. Les échéances « avant l'ouverture à la 11LS » (domaine
pepite-carre.ch, deux dépôts, confidentialité / données) deviennent « avant l'ouverture de janvier 2027 ».
Idem pour le basculement vers Infomaniak (domaine, éventuel hébergement suisse) : pas urgent, à faire calmement
d'ici l'ouverture (ou après, l'hébergement pouvant changer sans changer d'adresse une fois le domaine en place).

## Ligne d'arrivée : ouverture de janvier 2027 (validé le 28.11)

**Gel des nouveautés le dimanche 20.12.2026.** Après cette date : plus aucune fonctionnalité nouvelle ; seulement des
corrections, des tests, et la préparation de l'ouverture (domaine, dépôts, confidentialité, direction). Toute proposition
de nouveauté après le gel → liste « après l'ouverture ».

**Critères d'ouverture** (tous cochés avant d'ouvrir ; à revoir au bilan hebdomadaire) :
- [ ] Contenu : zéro erreur signalée par le robot et les élèves Claude pendant 7 jours consécutifs (corrigés juste,
      énoncés vraisemblables, aucune formule en TeX brut).
- [ ] Jour J : couvre tout le plan d'études des chapitres de janvier–février de la 11LS (Calcul littéral 2, Équations 1
      et 2) et de la 1re Collège ; rotation des 8 compétences + test complet du chapitre en place.
- [ ] Niveau : notions de 11e et 1re Collège au niveau du plan d'études (audit), contrôlées par l'enseignant.
- [ ] Poids : premier chargement revenu sous les plafonds du 28.11 matin (contenu propre à une classe découpé).
- [ ] Séance : vraiment ≈ 5 minutes (mesure élèves Claude), aucun blocage (sorties, pavé, boutons).
- [ ] Tests : suite complète verte, sans page « muette » (pages cassées réparées ou supprimées).
- [ ] Données : page de confidentialité relue par l'enseignant ; statistiques et commentaires conformes (Google ou
      remplaçant) ; dépôt public réduit à l'app (deux dépôts).
- [ ] Adresse : domaine définitif en place (pepite-carre.ch) avant l'arrivée des élèves.
- [ ] Direction : accord obtenu (et demande d'activité accessoire faite).

 — phase « resserrer », règle : challenger plutôt qu'enrichir)

1. **`/entretien poids`** : contenu propre à une classe chargé par tous (+50 Ko au 1er chargement le 28.11) → segments de
   classe ; redescendre les plafonds de tests/poids.html au niveau du 28.11 matin.
2. **11e : factorisation** (niveaux = difficulté, techniques mélangées ; « quelle méthode ? ») **et Jour J complet**
   (8 lignes en rotation + « test complet du chapitre » ; Calcul littéral : preuve, 2 sous-groupes CL1 / CL2, ordre du cours).
3. **Contrôles de l'enseignant** (contenus « nickel » 11e, 1C, 10e ch. 7–9 ; sujets de 9e et 10e) et **pages de test cassées**
   (home_nav, fin de free, aperçus act_*_vue, code, cmt, lesson, domaine : réparer ou supprimer).
4. « Nickel » 11e Équations 1 et 2 (avant mi-janvier) ; puis 1re Collège.
5. Ralenti : « nickel » 9e–10e (pas d'élèves de 9e–10e sur l'app pour l'instant).

**En réserve (pas avant des données réelles de la 11LS)** : mine « Creuser encore » (branche agent/app3, prête, non
fusionnée) ; exemples résolus pour les élèves en difficulté (allonge la séance).

## À faire

Ordre (28.11, 2 agents au plus) : fait : figures, élagage, tests regroupés, grand problème (moteur) ;
puis `/app animations` (en cours) et `/contenu curieux et histoire` (fait, `agent/contenu4` à fusionner) ; puis `/app mine` (API digMore) ;
puis `/contenu niveau 10e` (fait 28.11, `agent/contenu5` à fusionner) et le « nickel » 9e et 10e chapitre par chapitre (comme le chantier 11e ; ordre 10e dans « En cours ») ;
puis deux dépôts GitHub (+ domaine pepite-carre.ch, avant l'ouverture à la 11LS).
- **`/entretien` vitesse des tests** (après le regroupement, mesurer d'abord) : un seul navigateur qui enchaîne les pages
  (au lieu d'un Chromium par page, 1–3 s perdues chacune) ; puis 2 pages en parallèle quand aucun agent ne tourne (PC :
  2 navigateurs au plus) ; tirages réduits le jour, complets la nuit. Cible : suite rapide 1–2 min avant publication
  (la suite complète tourne la nuit, sa durée gêne peu).
- **`/contenu curieux et histoire`** (fait 28.11, branche `agent/contenu4`, à fusionner ; rapport
  `archive/contenu_curieux_histoire_28-11.md`) : +20 questions curieuses (78 → 98 : 9 en 11e, 8 en 1re Collège, 3 en
  2e Collège) et +15 histoires (55 → 70 : 6 en 11e, 6 en 1C, 3 en 2C), sources par récit dans le rapport : **relecture de
  l'exactitude des faits par l'enseignant**. MP en suspens : les sujets MP 2e remplacés par des sujets 11e / 1C.
  Liés au programme de l'année : curieux 11e 6 → 16, 1C 0 → 8, 2C 1 → 4 ; histoires 11e 19 → 25, 1C 6 → 14, 2C 4 → 7
  (sonde corrigée : elle comptait toutes les histoires comme pour un 9e). Reste : 1C grandeurs (`exactes`), 3e–4e Collège.
- **`/app animations`** (validé 28.11, n° 1 à 5) : FAIT sur `agent/app2`, **GIF à valider** par l'enseignant
  (`tests/_shots/app/animations/*.gif`, régénérer : `tests/_gif_animations.py`), puis fusion. Pépite « +N » qui s'envole
  de la réponse (0,7 s, plus grosse depuis le retour du 28.11), pépites qui défilent au bilan (0,6 s), éclat doré sur « Polie » (0,45 s), flamme du filon qui
  grossit (bilan + en-tête, 0,45 s), barre de séance qui glisse (0,45 s) ; rien en mouvement réduit, rien ne bloque.
  Avec : emoji 🟡 remplacé partout par une mini-pépite dessinée (`NUG_IC`, src/curriculum.js ; captures
  `icone_avant_apres_*.png`). GIF validés (28.11) ; puis gerbe de symboles (burst) remplacée par des étincelles dorées ✦,
  réservées aux grands moments (nouveau grade, badge, niveau qui monte), plus aucune à chaque bonne réponse. Rapport :
  `tools/archive/app_animations_28-11.md`.

0. **GitHub : deux dépôts** (décision du 28.11, APRÈS la fusion des branches Pépite²) : dépôt privé `5min2maths-dev`
   (tout : sources, tests, tools, historique complet) ; dépôt public `5min2maths.github.io` réduit à l'app publiée
   (`docs/`), historique neuf (les rapports, qui citent les écoles et classes, ne doivent plus être lisibles) ;
   `tools/publier.sh` pousse les sources au privé et docs/ au public ; adresse inchangée. Vérifier le dépôt privé complet
   AVANT de réécrire le public (opération irréversible). Retirer les `__pycache__` suivis.

1. Commentaires des testeurs restants : l'icône de pépite en grand au lancement, avec « Deviens une pépite en maths » en dessous
   et dans un cercle, pas dans un carré bleu (2 commentaires du 27–28.11) ; « Je prépare une évaluation » : une liste à cocher,
   est-ce le bon choix ? Les traiter après la fusion de Pépite² écrans.
2. Revue quotidienne du 28.11, n° 2 (France) : `rel` en 4e porte le titre « multiplier, diviser, priorités », mais le
   positionnement y pose une addition (température) ; il faut retirer cette variante de la notion en France (elle relève de reladd).
3. Robot : 68 réponses exactes non vérifiées (onglet Robot du suivi).
4. `ref_formes.js` (décision n° 22 du 26.11, faite en partie) : il reste les tables de formes pour Collège 2e–4e, France
   6e–5e et lycée, et les notions sans étiquette ctx (`diagr`, `airelat`, `agrand`, `premiers`, `prop`, `symetries`,
   `rotation`, `optim` n. 1, `eqverif`).

## Décisions de l'enseignant

- **28.11 : +20 questions curieuses et +15 histoires validées** par l'enseignant (relecture des histoires faite).

- **28.11 : MP en suspens** (« pas public cible ») : plus de travail ciblé MP (contenu, grands problèmes, curieux,
  histoires, audits) ; l'existant reste. Grand problème : 4 essais pour les faibles (gardé) ; chapitre en classe sans grand
  problème → problème riche du chapitre (gardé) ; grands problèmes à écrire : 11e et 1re Collège d'abord (4e partie
  ajoutée aux problèmes riches existants), puis 10e, 9e, 2e–4e Collège.

- **28.11 : figures** — lot de /contenu figures validé (105 formes, 17 notions). Pas de figure là où elle ferait le travail
  de l'élève (mise en équation eq2 4 / idrem 4, réciproque de Pythagore pythrec 1–2, paraboles) : « parfois c'est à l'élève de la faire » ; piste : indice ou étape « Fais un croquis à main levée ».
  Diagonales du cube : d (face) rouge, D (cube) verte en pointillés. Petits chevauchements à reprendre : « r = 3 » du cube
  percé et de la glace (volcomp).

- **28.11 : pépites = seul score à poursuivre** (commentaire « deux monnaies, l'élève ne sait plus laquelle poursuivre »).
  Le Mathélo devient un indicateur de niveau : retiré de l'accueil, de l'en-tête et du bilan ; visible seulement dans
  « Mon trésor », dans une carte « Mon niveau » (jauge, palier en mots, nombre en petit, évolution sur plusieurs semaines).
  Le moteur n'est pas modifié. En cours sur la branche `agent/pepite-ecrans`.

- **28.11 : grand problème de la semaine** (« pas toujours si grand, un seul = rubrique faiblarde ») : (1) tiré seulement
  parmi les problèmes riches (≥ 4 parties, vrai contexte, figure si utile, 10–15 min, niveau évaluation) ; élève faible :
  même problème avec plus d'aide (pas à pas, indices) plutôt que raccourci (remplace pour ce problème la n° 24 du 26.11) ;
  (2) « Creuser encore » dans la mine une fois le problème fait : problèmes des semaines passées et autres problèmes des
  chapitres récents, pépites normales (plafond du jour), bonus +30 seulement pour celui de la semaine ; facultatif, hors
  séance. À faire : `/contenu` (sélection) puis `/app` (écran de la mine), après la fusion des branches Pépite².

- **28.11 : adresse** — passer de 5min2maths à pepiteaucarre : pas urgent, on attend. Plan retenu quand ce sera le moment :
  un seul déménagement, directement vers le domaine `pepiteaucarre.ch` (branché d'abord sur GitHub Pages, puis hébergement
  suisse sans changer d'adresse), avec une page de transfert de la progression (stockage lié à l'adresse : sinon les
  testeurs repartent de zéro). Jamais par `pepiteaucarre.github.io` (deux déménagements).
  Précision de l'enseignant : pas encore d'élèves (seulement ses appareils et quelques testeurs) → pas de page de transfert
  nécessaire SI c'est fait AVANT l'ouverture à la 11LS (échéance), avec la séparation en deux dépôts ; l'enseignant réserve
  `pepiteaucarre.ch` (recommandé) ou on passe par github.io.
  Infomaniak (vérifié le 28.11) : domaine seul suffit (1 adresse mail gratuite incluse, alias et redirections illimités) ;
  « Domain Plus » inutile. Hébergement : GitHub Pages d'abord (domaine branché), hébergement suisse plus tard sans
  changer d'adresse. Priorité « données en Suisse » le jour des écoles : statistiques et commentaires (Google Apps Script)
  avant l'hébergement de l'app (la progression reste sur l'appareil).

### Avant le 28.11

Toutes les décisions des 26 et 27.11 sont prises et appliquées : `archive/decisions_26-11.md` (19 points) et
`archive/a_decider_26-11.md` (33 points, avec les décisions du 27.11). Rien n'est en attente.
Décisions durables : PEE 2026 pour toutes les années MP ; automatismes de fin de primaire pour les 9e en grande difficulté ;
consolidation jusqu'à fin 2026 (pas de diffusion large) ; page légale plus tard ; l'adresse ne change pas avant le
déménagement.

## Fait le 28.11 (à publier)

- Présentations (`/app présentations`, branche `agent/app`, `archive/app_presentations_28-11.md`) : #decouvrir, #parents,
  #enseignants alignés sur « pépites = seul score, niveau en mots dans Mon trésor » ; PDF complet (36 p.) et suisse
  (33 p., version Suisse romande seule faite) : captures de l'app actuelle, page « Pépites et niveau », bonus +30.
- Tests (`/entretien tests`, branche `agent/entretien`) : 180 → 95 pages par thème, aucune vérification perdue ;
  `run_tests.sh` : codes de retour 0 / 1 / 2 (verrou occupé = échec), `grep -a` (un résultat vu comme binaire masquait
  un échec), durée de chaque page ; `publier.sh` : commit AVANT les tests, push seulement si vert ET arbre inchangé.

- Commentaires : figures pour polyreg 2 (somme des angles, découpage en triangles) et racprop 4 (cube : diagonales d et D) ;
  la batte et la balle à des prix réalistes ; la douche « débite … litres d'eau par minute » ; problème de la semaine
  +10 → +30 pépites (règle affichée dans Mes progrès) ; formules de « Les bases : … » composées dans « Je prépare une évaluation ».
- Revue quotidienne : maquette (citerne, aquarium, cuve à vin, à 1 : 20 ou 1 : 50, grandeurs réalistes) ; indice `rel` complété
  (produit et quotient).
- Robot : valeurs triviales exclues (morceaux 1, nbderive 2, trigfn 2) ; volcone 2 : pièges « c'est le rayon / la hauteur ».

## Où trouver quoi (`tools/`)

- **Niveau par classe** (priorité absolue) : `niveau_910.md`, `niveau_11.md`, `niveau_1c.md`, `niveau_2c.md`, `niveau_34c.md`,
  `niveau_mp12.md`, `niveau_mp34.md`, `chantier_11e.md`, `evacom.md`, `programme_3e_4e_college.md`.
- **France et autres systèmes** : `france.md`, `france_couverture.md`, `couverture_fr.md`, `seconde_fr.md`,
  `premiere_terminale_fr.md`, `referentiels_belgique.md`, `referentiels_luxembourg.md`, `referentiels_quebec.md`.
- **MP** : `couverture.md`, `ref_mp.md`.
- **Primaire** : `primaire.md`, `primaire_9e.md`.
- **Qualité du contenu** : `pieges.md`, `defis.md`, `retiens.md`, `trouve_erreur.md`, `calculatrice.md`, `manipulation.md`,
  `plan_pas_a_pas.md` (généré).
- **Garde-fous et tests** : `tests.md` (deux niveaux : rapide avant publication, complet la nuit), `recalcul.md`, `corrige_valeur.md`.
- **Écrans et technique** : `ecrans.md`, `ergonomie.md`, `chargement.md`, `poids.md`, `stockage.md`.
- **Nom et univers** : `nom_app.md`, `pepite.md`, `pepite_accueil.md`.
- **Propositions en réserve** : `parents.md`, `syntheses.md`, `confidentialite.md`.
- **Suivi quotidien** : `suivi/revues/AAAA-MM-JJ.md` (élèves Claude), `suivi/robot/resume.txt`, `suivi/tests_nuit/dernier.txt`,
  `commentaires_traites.txt`.
