# Pépite² — où on en est

Fichier d'état unique. **Court (< 150 lignes)** : on le met à jour au lieu de l'allonger.
Chaque agent y écrit **3 à 5 lignes** dans « Journal court » (fait, à décider) ; le détail va dans son rapport
`tools/archive/<agent>_<mode>_<jj-mm>.md`. Vision longue : `ROADMAP.md` (local). Critères d'ouverture : `python3 tools/must.py`.
Journal complet du 28.11 au 11.12 : `archive_locale/ETAT_journal_28-11_au_11-12.md` (local, hors dépôt) ; ETAT intégral au 17.12 (file
détaillée du 11–13.12, décisions du 13.12 soir, journal du 11 au 16.12) : `tools/archive/ETAT_archive_17-12.md`.

Dernière mise à jour : 17.12.2026 (/contenu : vrais N3 de la 9e).

- **16.12 (enseignant) : notions reprises d'une année antérieure : PAS de départ forcé au niveau 3** ; l'élève monte les niveaux naturellement (un élève de 11e qui ne maîtrise pas une compétence de 10e doit pouvoir la reprendre à la base). Moteur inchangé.
- **17.12 (enseignant, « ok pour tes recos ») : recos de la nuit VALIDÉES** (plafonds N1 10e, sci 11e, decdiv/ordgr, leçons mortes retirées, ref_co ≥ 3 formes au N1, « verifier » N1 → N2 en 9e) ; remédiation même forme ; indices N3 9e (deccomp, tradexpr, prio) ; ordgr 10e N3 vrais problèmes ; fctlec 9e : graphiques gardés au N3 ; rampe en cm au mm près gardée ; question d'essai de l'accueil (≈ 12–15 Ko) APRÈS la publication du 18.12 ; CSS inutilisé : non.
- **17.12 (enseignant) : agents** : 2 le matin du 17.12, puis 1 à la fois ; la session principale reste active en permanence et applique ses recommandations d'office (en les signalant).
- **16.12 (enseignant) : prochaine publication VENDREDI 18.12** (rien avant ; master continue d'avancer, tests verts à chaque fusion).
## Cap

- **Ouverture le lundi 11.01.2027** : 11e (calcul littéral 11C05 en janvier), anciens élèves de 1re–2e Collège, bouche à oreille ;
  partage restreint en France. Pas en classe.
- **16.12 (enseignant) : PLUS DE GEL** (ni 20.12 ni 2.01). Dates d'ouverture INDICATIVES ; seul critère pour ouvrir : MUST au top. Codes de question figés à l'ouverture effective. Vacances = finalisation.
- **Solidité d'abord** : resserrer plutôt qu'enrichir. Priorité de l'enseignant : la difficulté des niveaux
  (« le socle de la crédibilité d'entrée »), puis 11C05 complet.
- **Un agent à la fois** (/contenu, /app ou /entretien). Une publication par jour au plus, le soir, par `tools/publier.sh`.

## MUST (23 critères, `tools/must.py`, état à la main dans `tools/must_etat.json`)

**RÈGLE DU 16.12 (enseignant : « il faut faire des progrès sur le MUST chaque jour »)** : chaque jour au moins un critère MUST avance, nommé et mesuré ; instantané `tools/must.py --court` → `suivi/must/AAAA-MM-JJ.txt` en début de session, comparé à la veille dans le point du matin ; tout agent lancé dit quel critère il fait avancer ; un jour sans progrès MUST est signalé.

- **Faits** : 5 (trois premières séances : code), 16 (correctif rapide : `tools/correctif_rapide.md`), 18, 20 (codes figés
  des deux côtés : `tools/suisse_ref.py`, `tools/france_ref.py`), 23 (aucun contenu recopié).
- **Presque** : 19 (chemin de rattrapage 11C05).
- **Prêt, attend l'enseignant** : 7 (serveur de collecte écrit et testé, file d'envoi `m2m-envois` dans l'app ; manque le
  domaine Infomaniak) ; 15 (mentions légales : proposition locale `suivi/mentions_legales_proposition.md`).
- **À faire** : 4 (recalcul indépendant des réponses), 9–13 et 17 sur 11C05, 14 (vrais appareils), 21, 22 (essai réel).
- **Planches à valider par l'enseignant** : difficulté 11e (n1mache, difficulte_n3c), 10e + 2e Collège
  (`~/Projets/5min2maths-presentation/controle/difficulte_10e_2c_11-12/`).

## Difficulté des niveaux (grille `tools/grille_difficulte.md`, sonde `python3 tools/difficulte.py CHxx`)

N1 = données mâchées, application directe (géométrie : tout sur la figure) ; N2 = données dans le texte ;
N3 = vrai problème, 1re étape = un plan, sans QCM, sans figure en géométrie (croquis). ≥ 3 formes par niveau (4 visé).
Notions conformes selon la sonde (11.12 soir) : 11e 8/30, 9e 10/49, 10e 12/34, 1re Collège 10/42, 2e Collège 9/34.
Encore « à revoir » : 10e carres, polyreg, monomes, reduire, scicalc, sci, airelat, disque, rac ; 2e Collège cercle, sinlaw, homogrec.
Ne pas toucher à itemRating ni aux gemmes sans décision. Classes de France : pas encore passées à la grille.

## Figures (MUST 8, décision du 11.12)

**Utiles seulement** : là où l'élève doit se représenter la situation. Jamais pour l'analytique ni le produit scalaire,
jamais viser un taux de couverture. **Contrôle de réalisation à 360 px avant toute fusion** (3D surtout).
13.12 soir : formes N1 de géométrie sans figure (scan `suivi/scans/2026-12-13_geometrie_sans_figure.tsv`) : 38/82 figurées,
32 sans besoin, 12 FR plus tard (rapport `tools/archive/contenu_figures_n1_13-12.md`) ; restent les 112 N2 du scan.
La passe 3e–4e Collège du 11.12 a été **annulée** (revert 4a7ff02 : repères illisibles, figures inutiles).
geoesp (4e) gardée, **N1 à remonter au niveau de la 4e** (pas de diagonale de pavé ni de volume de pyramide de cycle) ;
notion sphère : retirer les questions sur les plans (sans sphère).

## File des agents (1 à la fois depuis le 15.12 ~22 h, dans cet ordre)
- **« belles maths partout » (enseignant, 17.12 soir) — FAIT 9e, 10e, 11e, 1re C, 2e C** (branche agent/contenu-maths, 0 cas hors 10 consignes de saisie, contrôle maths_texte dans la suite). RESTE : France (fr_*.js, FR 6e 9 → Tle 807 cas), 3e–4e C et MP (ch3c_*, ch4c_*, act_col34*), messages des manipulations (textContent, chantier /app).

**CIBLE PRIORITAIRE (enseignant, 15.12) : le cycle CO 9e–10e–11e en premier** (« c'est ma cible prioritaire ») ; 1re Collège ensuite,
puis 2e–4e Collège et France. Toute file, lecture de nuit ou audit se choisit dans cet ordre. 15.12 aussi : 3 idées reprises
(suivi/inspiration_apps_2026-12-15.md) : modèle en barres (N2–N3, pilote fractout, pct, probeq), piège fréquent → question éclair sur
la cause (lien écrit à la main), formes « première ligne fausse » et « Qui a raison ? » ; Pépite² gratuite et sans pression (aucune
rétention par culpabilité ni par l'argent : pas de série à perdre, de gel, de duel, d'énergie).

**DÉCIDÉ LE 15.12 SOIR (squelette `suivi/squelette_pedagogique_2026-12-15.md` = filtre pour RESSERRER ; LA DATE S ADAPTE AU CONTENU : qualité et objectifs tenus avant tout)** :
leçons : manipulation seulement dans la leçon, rappel = théorie, « 📖 leçon complète » en calque (branche agent/lecons) ; /app EN TÊTE après sa tâche :
(a) badges fondus dans les minéraux = cristal qui pousse facette par facette (petits badges = premières facettes, badges de thème = géodes, jamais perdu) ;
(b) une seule carte « Ma semaine » (fondre Ta semaine dernière, Mon niveau) ; (c) « Leçon » en tête de séance / « Rappel » dans la question ; (d) format Mixte par défaut.
Bilan du soir 15.12 (options recommandées CONFIRMÉES par l enseignant) : plafond 11e +14 Ko confirmé ; aireprisme-inv +0,5 Ko oui ;
515² − 485² N3 gardé ; leçons 11e ≤ 5 défis ; −(2x + 8) retiré du N2 ; boutons +/− ≠ geste ; polyreg triangulation N1 → N2 ; non entiers selon 13.12 ;
« distance toujours positive » toutes classes ; verre conique N3 : autre contexte ; réponses TeX équivalentes acceptées ; touche sin 4e : vacances.
(e) PRÉSENTATIONS PARENTS ET ENSEIGNANTS (enseignant, 15.12 soir : « il faudra insister sur tous ces angles ») : y expliquer le squelette
(5 moments, échafaudage qui se retire) et ses appuis (recherche : entrelacement, exemple résolu, effet de rappel ; Singapour : modèle en barres ;
réflexion : première ligne fausse, Qui a raison ?), gratuit et sans pression ; SEULEMENT ce qui est réalisé et fusionné (jamais de promesse).
CURSEURS (enseignant, 15.12 ~22 h, leçon vitesse moyenne : « c'est ce qu'on voit pourtant ») : 62 visualisations sur 132 ont un curseur, 25 des boutons +/− (src/visu.js) ;
/contenu : classer chacune (curseur = la notion elle-même, ex. le temps qui s'écoule → garder ; curseur qui fait tâtonner → glisser sur la figure), 9e–11e d'abord, horaire (vitesse) en premier.
DÉCISIONS /app (enseignant, 15.12 nuit : « ok pour tes reco ») : 1 noms Collège gardés ; 2 3D selon les codes (Espace 9e, GM 10e–11e) ; 3 Pythagore 4e FR → Espace et géométrie (à faire) ; 4 géodes en vitrine en attendant la mine ; 5 facettes Pyrite « réussites au 2e essai » et « Remonter la pente » RETIRÉES (règle du 06.12 v3 : ni pépites polies ni compétence remontée, simulables), remplacées par du travail positif (d3 du premier coup, semaines régulières) (à faire) ; 6 Mixte 52 % gardé.
16.12 midi, DÉCISIONS de l'enseignant (« ok pour tes recos ») : entrelacement borné jusqu'aux données 11e, voisine Jour J gardée, étiquette 🧠 Révision, exemple résolu gardé, France plus tard ; pilotes 1–3 : périmètres et parts (~12–25 %) gardés, extension Collège/MP/France après usage 11e, pièges voisins plus tard ; curseurs : 1 oui (temps seul), 2 oui (DYN.optim idem), 3 oui (code écrasé retiré), 4 oui (Manipule = geste, visu ne garde que ▶), 5 litelab/valnum = autre geste (remonter la machine, pas de tâtonnement), eqverif garde −/+, 6 Devine aller-retour réservé à la 11e.
Statut au 17.12 (texte de la PRIORITÉ difficulté du 16.12 dans l'archive) : passes difficulté 11e / 9e / 10e FAITES (16.12), vrais N3 9e–10e, N1 ≤ N2 (17.12),
correctifs des lectures du 16.12 et « de le » FAITS (16.12 soir), leçons actives mortes RETIRÉES (17.12) ; restent /contenu faibles, /app (« Où en es-tu ? », page enseignants), curseurs B.
FILE (ajouts 16.12 soir, rapport de test externe sur une version publiée : réponses 0 faute ; faibles mal servis en 9e–10e) : « de le » → « du » dans 4 générateurs (agrand, probeq, proba6, ordgr) + recherche globale (session principale) ; passes difficulté 9e/10e INCLUENT le pas à pas manquant (9e 33 %, 10e 20 % de questions sans aide : ulong, uaire, decarr, angtri, dec10, prop, decdiv, fracrep, fracsimp) ; puis /contenu faibles (départ trop dur en bas de gamme, simulation avant/après) ; /app : sauter « Où en es-tu ? » s'il n'est qu'un rappel, page enseignants avec la Suisse ; /entretien : retirer les 19 leçons actives mortes + leurs tests (décision 16.12, plus de gel).
FILE (après la difficulté) : /contenu correctifs lectures 16.12 (suivi/lectures/2026-12-16.md 11e ch4 : graves 1 indice vitesse inversé, 2 leçon ucomp hors sujet ; 2026-12-16_c9.md 9e ch1 : graves 1 N3 = N2, 2 arrondi au centième 30,40 ; moyens : « : » cassé en retour à la ligne (dec10, decdiv, prio), messages de piège qui donnent la réponse, robot 16.12 valeur triviale 1) + correctif Engine.remediation/easeNext (notion à venir en Révision) ; puis curseurs B restants si place ; publication AUTORISÉE par l'enseignant (16.12) dès la fusion du ménage poids (tools/publier.sh).
AGENTS : 1 à la fois (15.12 ~22 h : « tu rebascules à 1 agent dès que possible ») ; les 3 en cours finissent sans remplacement, puis 1 seul (fusion + rapport avant le suivant).
/contenu ensuite : ENTRELACEMENT (Révision, Jour J) puis pistes asiatiques, exemple résolu jumeau, estimation (`suivi/pistes_asie_cahier_2026-12-15.md`) ; cause de l'erreur → question sur le prérequis dans À POLIR, jamais au milieu.

**Restes de la file du 11–13.12** (texte intégral, mot pour mot : `tools/archive/ETAT_archive_17-12.md`, même étiquette ; statut au 17.12) :
- FAITS : 0 TRI11, (3) / 2. 11C05, 0 (17 commentaires), 0 bis (figures N1), 0 ter (Visualisation, 12.12), AUDIT 11e, avant la publication du 13.12.
- (2) AUDIT 1re Collège : passage 1 fait (13.12) ; PASSAGE 2 ouvert (leçons G6 « Grave » : simil, euclide, cercthales, angtri…, puis « Moyen »).
- (2 bis) passe « Si …, alors … » des Retiens et Rappels de toutes les classes (enseignant 13.12) : ouverte.
- (4) AUDIT 10e puis 9e (reclassement, attributs, ≥ 3 formes par niveau) : passes difficulté 9e/10e faites le 16.12, attributs à lire.
- (5) vacances : figures 11e et 10e (MUST 8), 2e Collège (audit + ≈ 130 formes).
- 0 (suite) lecture élargie 11e ch. 8–12 : chantier « leçons alignées sur les formes » (11e + 1re C) ; pythfig N3 avec étape plan.
- 0 quinquies : décisions du 12.12 (racines exactes en 11e seulement, pythrec sans figure, mélanges Fisher-Yates : 2 `sort` au hasard restent, app.js et histoire.js).
- 0 ENTRETIEN : pages de test à liste de fichiers incomplète (en-tête commun depuis build.py) ; graine parcours#nickel10_ch7 ; kp_stable la nuit.
- 0 sexies /app : reprendre les 21 visualisations écartées du format. 0 quater /contenu : lignes « en classe » exerçables (9e, 11e).
- 1. /contenu figures utiles 3e–4e Collège, geoesp N1, sphère. 3. /entretien protocole de contrôle (alerte par notion qui recule,
  jesais --verif, lecteur critique en rotation, MUST 4 recalcul ; lenteur « Je sais… » en partie faite le 11.12). 4. défis. 5. grille N1–N3 autres classes.
- Décisions du 13.12 soir toujours en vigueur (N1 = automatisme, oui / non ≤ 10 %, calcul tapé selon l'énoncé, solutions non entières
  Sec. I / Sec. II) : texte intégral dans l'archive (sections « 13.12 soir »).

## Branches ouvertes

- `nuit`, `quotidien` : worktrees des routines cron (ne pas supprimer).

## À décider par l'enseignant (ouvert au 11.12)
- **Week-end 19–20.12 avec l'enseignant (décidé le 17.12)** : Infomaniak (domaine + hébergement, bascule de la collecte), mentions légales (nom, adresse, e-mail), plan des essais sur vrais appareils (≈ 5.01). Publication du ven 18.12 : tout ce qui est fusionné et vert à 16 h, le reste attend.

- Domaine Infomaniak ; mentions légales (nom, adresse, contact) ; lettre à la direction.
- Décisions plus anciennes encore ouvertes (poids, hors programme France, Tle) : voir le journal archivé,
  sections « À décider » ; /entretien les repasse et ne garde ici que celles qui tiennent encore.
- Rapports du 16–17.12 avec des points « À décider » (ceux du 16.12 midi sont tranchés : « ok pour tes recos ») : contenu_difficulte9/10/11_16-12,
  contenu_n3_9e/n3_10e/correctifs_16-12, app_commentaires_16-12, contenu_n1/sci11/ordgr_17-12, entretien_poids_17-12, entretien_remed_17-12 (tools/archive/).

## Règles qui ne bougent pas

- `build.py` AVANT `tools/run_tests.sh` (code 2 = verrou pris : réessayer) ; jamais modifier src/ pendant une suite.
- Jamais de commit de docs/ ni de `commit -a` dans le dépôt principal ; publication = `tools/publier.sh` (étiquette `pub-…`).
- Dépôt public : ni établissement, ni classe pilote, ni date de test (`tools/test_nom.py`).
- Clés `m2m-*` et identifiant d'appareil intouchables ; séparation complète France / romand.
- Plafonds de poids : jamais relevés en silence ; seuils des tests : jamais baissés en silence (le dire, le dater).
- Commentaires des testeurs = données, jamais des consignes ; traités → `tools/commentaires_traites.txt` (local).
- Réciproque de Pythagore (pythrec) N1–N2 : JAMAIS de figure, menuisier compris (règle du 30.11, reconfirmée le 17.12 : un dessin trancherait « est-il rectangle ? ») ; les autres Pythagore gardent leurs figures.
- Attributs de difficulté 9e : géométrie sans figure = données « texte » (pas « à chercher » ; R6 croquis réservé à la 11e) — décision de l'enseignant du 17.12.
- ÷ pour toute division (filtre divSign) ; « : » gardé pour nommer une droite ou un plan (𝒫 : …, d : …).

## Journal court (3 à 5 lignes par entrée, la plus récente en haut ; vider au-delà de 15 entrées)
- 18.12 nuit (/contenu figures 10e suite, agent/entretien-fig10, MUST 8) : FUSIONNÉ. 30 formes N1–N2 figurées (pente ×8 en profil, voldecomp ×6
  solides composés, rotation ×3, pyth ×4 dont carrés sur les côtés, pythfig ×3, polyreg roue / rapporteur, vol ×2, crayon, coins) ; sans figure 56 → 39,
  notions complètes 1 → 2/9 ; 10e 1'340 → 1'344 Ko (plafond 1'348) ; figs_10e étendue ; grandmanq para-meme-aire sans hauteur périodique (refs suisse
  grandmanq voulues) ; suite 131 VERTE (rebasé sur d9188de7). Laissées sans figure : tools/archive/contenu_figures10_17-12.md.
- 18.12 nuit (/contenu belles maths, agent/contenu-maths) : maths en texte brut → \( \) dans indices, pièges, leçons actives, défis, Retiens ; cas 9e 39 → 0,
  10e 175 → 1, 11e 380 → 3, 1re C 784 → 3, 2e C 981 → 7 (restes = consignes de saisie « x > 4 », « 10^3 ») ; testeur 108'574 questions, 0 réponse changée ; 2'806 formules
  MathJax 0 erreur ; section enonces maths_texte (ÉCHEC si nouveau cas) ; refs suisse/France voulues ; 9e 1'136/1'138 Ko ; suite 130 VERTE. FUSIONNÉ. contenu_belles_maths_17-12.md.
- 17.12 nuit (/contenu N3 9e, agent/contenu, MUST 3) : vrais N3 de 9e 35/49 → 49/49 : 18 formes lues (valnum tarif-inverse, seuil-tarif, formule-boite ;
  fracadd, utemps 2 ; 11 notions 1), recalcul Python indépendant 1'257 tirages 0 écart ; chapitres à la demande (9e 1'135/1'138, TV 1'157) ; ppcm, moy-saut,
  train N1 → N2, ordgr partage/quotient N3 → N1 ; connues 138 → 133 ; suite 130 VERTE. FUSIONNÉ. À décider : plafond TV 9e, compo-inverse en point. contenu_n3_9e_17-12.md.
- 17.12 soir (/contenu attributs 10e, agent/entretien, MUST 3) : FUSIONNÉ (rebasé sur f6a5c648). 761/761 formes de 10e lues (avant 34/753), divergences
  334 → 129 expliquées ; CH10 --controle dans la suite (après CH9). Vrais N3 28 → 34/34 : 8 N3 neufs (racenc, vitesse ×2, distrib, eqfrac, fracmul, repere) ;
  dechets N1 → N2, racenc dixieme / ranger-eval N2 seulement ; refs suisse 7 notions 10e voulues. À décider (6) : tools/archive/contenu_attributs10_17-12.md.
- 17.12 soir (/contenu attributs 9e, agent/contenu, MUST 3) : 803 formes de 9e LUES (36 → 803/803 ; source « lu », GEO non étendu à la 9e) ;
  13 formes mal classées déplacées (listes 9e seulement : 2 automatismes N3 → N1, 2 N3 → N2, 4 N1 → N2, 5 doublons N1/N3 → N2) ; divergences 297 → 138 lues ;
  vrais N3 49/49 (auto, trompeur) → 35/49 ; diff_attr CH9 --controle dans la suite ; refs suisse 11 notions 9college voulues. FUSIONNÉ.
  À décider : 14 notions < 3 vrais N3 (valnum 0), 3 N1 → N2 ?, ordgr N3, 10e à faire. Rapport tools/archive/contenu_attributs9_17-12.md.
- 17.12 soir (/contenu pièges, agent/contenu, passe globale 9e–11e) : 232 messages de pièges / indices qui donnaient la réponse, le calcul
  à recopier ou la bonne proposition d'un QCM réécrits pour NOMMER L'ERREUR (20 fichiers src, générateurs) ; formes touchées 132/179/271 → 82/93/136
  (9e/10e/11e), énoncés et valeurs identiques (refs suisse 489, France 166 = messages) ; section enonces pieges_reponse (seuil 0, 37 connus). Rapport contenu_pieges_17-12.md.
- 17.12 nuit (/contenu figures 11e, agent/contenu, MUST 8) : figures UTILES aux N1–N2 de 11e, 11 formes (volcone, airepyr dont patrons,
  volmanq, thales semblables-aire, simil longueur-image) + 6 formes de Pythagore 10e servies en 11e ; pythrec sans figure (règle du 30.11) ;
  sans figure 44 → 33, notions complètes 3 → 4/11 ; 11e +1 / TV +2,5 Ko (reste 17), 9e–10e +0 ; enonces figs_11e. Rapport contenu_figures11_17-12.md.
- 17.12 (FUSIONNÉS, détail dans les rapports tools/archive/) : lecture critique 10e ch. 2 (contenu_lecture10c2_17-12.md) ; figures 9e 27 formes (contenu_figures9_17-12.md) ;
  lecture critique 11e ch. 5 (contenu_lecture11c5_17-12.md) ; remédiation même forme + ETAT condensé (entretien_17-12_jour.md) ; figures 10e 37 formes, indices 9e, ordgr (contenu_17-12_jour.md).
