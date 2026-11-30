# ETAT.md — détail du 29.11 (sections « À montrer » et « File d'attente », archivées le 29.11 au soir)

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
  `tests/test.html`. Calibré sur PER + MER 11e : **pas encore de dossier de 11e sur les équations**.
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
  l'enseignant) à faire. Calibré PER + MER 11e (pas de dossier de 11e) ; « formule de Viète » = formule de résolution.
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
  traités chaque matin). (A) **Équations 1** (test classe pilote 05.02, **FAIT, branche `agent/contenu`, à fusionner**) : eq1, eqfrac, formule, probeq + correcteur « plus grand
  facteur commun » — worktree contenu ; (B) **Équations 2** (test 26.02) : eq2, eq2fact, eq2disc, probeq2, Viète, paramètre
  — worktree entretien. Pas encore de dossier de 11e sur les équations : PER + MER, vérification croisée plus tard.
  Fusion le 29.11 au soir, captures et publication le 30.11.

- **FAIT le 29.11 (branche `agent/contenu`) — /contenu : correcteur « plus grand facteur commun »** (décision de l'enseignant, 29.11) : 2(10x + 4) accepté pour
  4(5x + 2) → « juste, mais pas au maximum » (statut forme, comme une fraction à simplifier), toutes les notions de mise en
  évidence ; test de non-régression dans la page du thème.
- Décisions du 29.11 (factor / Jour J) : trinômes GARDÉS dans factor (ils sont dans le dossier de 11e : « Identité remarquable 4 »,
  « factorise de manière maximale ») ; « Prouver en algèbre » en 11e ; demoalg en 1re = reprise du CO mais plus forte (UPC) ;
  test complet = une question par compétence (pause possible) ; autres notions 11e « une technique par niveau » : plus tard,
  chapitre par chapitre avant chaque test de la classe pilote.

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
factorisation, Viète)**, à finir avant mi-janvier (classe pilote y arrive après Calcul littéral 2, test du 22.01) ;
puis **`/contenu faibles` : exemples résolus pour les élèves en difficulté** (validé 28.11) : 3 paliers qui s'effacent —
(1) exemple jumeau entièrement résolu (même générateur, autres nombres, pas à pas existant) AVANT la question, « J'ai
compris → à moi » ; (2) exemple à compléter (dernière étape) ; (3) seul, pas à pas disponible ; palier selon réussite /
échec ; automatique pour l'élève « en difficulté » sur une notion nouvelle ou ratée, bouton « 📖 Voir un exemple » pour
tous ; mesurer en simulation (réussite, durée : +30–60 s) puis captures à montrer avant d'appliquer ;
puis « nickel » 10e (ch. 6 après décisions, 10, 11, 4, reprises 3-1-2, courts) et « nickel » 9e ;

