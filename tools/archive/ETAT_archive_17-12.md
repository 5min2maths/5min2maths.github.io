# ETAT.md archivé le 17.12.2026 (/entretien, ménage)

Copie intégrale de `tools/ETAT.md` au 17.12.2026 matin (548 lignes), avant sa remise sous 150 lignes. Rien n'a été reformulé :
les décisions de l'enseignant et la file détaillée du 11–13.12 y restent mot pour mot ; ETAT.md n'en garde qu'un index.

---

# Pépite² — où on en est

Fichier d'état unique. **Court (< 150 lignes)** : on le met à jour au lieu de l'allonger.
Chaque agent y écrit **3 à 5 lignes** dans « Journal court » (fait, à décider) ; le détail va dans son rapport
`tools/archive/<agent>_<mode>_<jj-mm>.md`. Vision longue : `ROADMAP.md` (local). Critères d'ouverture : `python3 tools/must.py`.
Journal complet du 28.11 au 11.12 : `archive_locale/ETAT_journal_28-11_au_11-12.md` (local, hors dépôt).

Dernière mise à jour : 13.12.2026 nuit (fusion N1 = automatisme + app3 + entretien13 niveau servi).

- **16.12 (enseignant) : notions reprises d'une année antérieure : PAS de départ forcé au niveau 3** ; l'élève monte les niveaux naturellement (un élève de 11e qui ne maîtrise pas une compétence de 10e doit pouvoir la reprendre à la base). Moteur inchangé.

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
/entretien poids arrêté 15.12 soir : agent/entretien 2efcccce (ordre de build.py, −9,6 Ko par classe) NON VÉRIFIÉ, ne pas fusionner avant sonde ancien/nouvel ordre + suite ; propositions (registres écrasés, un fichier par classe) à décider : tools/archive/entretien_poids_15-12.md (worktree).
/app arrêté 15.12 soir, file faite : agent/app2 (thèmes, nLabelP, (c) Leçon, (b) Ma semaine, (d) Mixte 52 %, (a) cristal/géodes) ; suite complète lancée le soir, fusion APRÈS suite verte + poids 11e (1'495/1'496, risque avec /contenu) ; 6 décisions pour l enseignant : wt/app2/tools/archive/app_commentaires_15-12.md.
DÉCISIONS /app (enseignant, 15.12 nuit : « ok pour tes reco ») : 1 noms Collège gardés ; 2 3D selon les codes (Espace 9e, GM 10e–11e) ; 3 Pythagore 4e FR → Espace et géométrie (à faire) ; 4 géodes en vitrine en attendant la mine ; 5 facettes Pyrite « réussites au 2e essai » et « Remonter la pente » RETIRÉES (règle du 06.12 v3 : ni pépites polies ni compétence remontée, simulables), remplacées par du travail positif (d3 du premier coup, semaines régulières) (à faire) ; 6 Mixte 52 % gardé.
16.12 nuit : agent/app2 (+ décisions 3 et 5 codées) et agent/contenu FUSIONNÉS ; /entretien relancé seul : vérifier l'ordre de build.py (−9,6 Ko/classe) sur master à jour. À décider (/contenu) : 22 notions 9e à l'indice général (poids), QCM au N3 9e–10e, indices 10e non affichés en 11e, eqverif N1 11e à 1 forme.
16.12 nuit, suite master après fusions : 3 échecs → visite guidée (test : cas isolés, corrigé) ; Visualisation 0,3–0,6/semaine avec Mixte (WEEK.visu 1 → 2 : ≈ 1,15/semaine, corrigé) ; POIDS 9e 1'140/1'138 et 11e 1'497/1'496 : PAS de plafond relevé, attendre /entretien (ordre de build.py) ; pas de publication avant.
16.12 nuit : agent/entretien FUSIONNÉ (−8,3 Ko/classe ; 9e 1'135/1'138, 11e tous vus 1'489/1'496 ; 129 pages vertes) ; plafonds inchangés (reco : rien jusqu'au gel du 20.12) ; à décider : retirer les définitions écrasées dans src/ (≈ 25–60 Ko gzip/classe), un fichier par classe. /contenu curseurs lancé seul.
16.12 matin : leçons à curseur FUSIONNÉES (vitesse, monomes, rac, ucomp, eq2disc, probeq2, rotation ; code mort retiré) ; B restantes bloquées par le poids ; 6 questions : wt/contenu/tools/archive/contenu_curseurs_16-12.md. /contenu entrelacement lancé seul.
16.12 nuit : entrelacement FUSIONNÉ (Révision + Jour J, Suisse, bonus borné ; seance#entrelacement ok, poids identiques ; remed instable connu, 3/3 ok seul) ; 7 décisions : tools/archive/contenu_entrelacement_16-12.md. /contenu pilote 1 lancé seul.
16.12 matin : pilote 1 FUSIONNÉ (src/reflexion.js, 1a 10e–11e, 1b 9e–10e, CH seulement ; suite 129 ok ; 11e tous chapitres reste 3 Ko : tout ajout 11e doit libérer de la place) ; 7 décisions : tools/archive/contenu_pilote1_16-12.md. /contenu pilote 2 (modèle en barres) lancé seul.
16.12 : pilote 2 FUSIONNÉ (GF.barres dans reflexion.js à la demande, fractout 9e–10e, pct 10e, probeq 10e seulement ; captures contrôlées ; suite 129 ok) ; 7 décisions : tools/archive/contenu_pilote2_16-12.md. /contenu pilote 3 (cause de l'erreur dans À polir) lancé seul.
16.12 : pilote 3 FUSIONNÉ (10 pièges → cause, « Ça vient de » + leçon, question éclair dans À polir ; 0 cause fausse sur 88'906 réponses ; CO seulement) ; 7 décisions : tools/archive/contenu_pilote3_16-12.md. POIDS : 9e reste 2 Ko, 11e tous chapitres reste 1 Ko → /entretien poids (définitions écrasées) lancé seul avant tout nouvel ajout.
16.12 midi, DÉCISIONS de l'enseignant (« ok pour tes recos ») : entrelacement borné jusqu'aux données 11e, voisine Jour J gardée, étiquette 🧠 Révision, exemple résolu gardé, France plus tard ; pilotes 1–3 : périmètres et parts (~12–25 %) gardés, extension Collège/MP/France après usage 11e, pièges voisins plus tard ; curseurs : 1 oui (temps seul), 2 oui (DYN.optim idem), 3 oui (code écrasé retiré), 4 oui (Manipule = geste, visu ne garde que ▶), 5 litelab/valnum = autre geste (remonter la machine, pas de tâtonnement), eqverif garde −/+, 6 Devine aller-retour réservé à la 11e.
16.12 soir : difficulté 9e (sonde 10 → 12/49, sans pas à pas 11,6 → 8,7 %) et 10e (12 → 15/34, 8,7 → 5,2 %) FUSIONNÉES, tests verts ; « Tout effacer » = vrai départ de zéro (prise en main, réponse statistiques) ; « Ton point de départ » sans carte « Ta première séance ». Passe difficulté 11e/9e/10e FAITE.
PRIORITÉ (décision de l'enseignant 16.12 après-midi : « 11e puis 9e puis 10e ») : DIFFICULTÉ N1–N3 notion par notion, juste après /entretien poids, AVANT le reste de la file. Sonde suivi/difficulte/ (11e 14/30, 9e 10/49, 10e 12/34) = alerte, confirmer en lisant les tirages ; N1 automatisme, N2 niveau d'évaluation, N3 vrai problème ; juger sur sonde avant/après + relecture d'exemples ; graves des lectures du 16.12 (N3 = N2) inclus dans la passe de leur classe.
FILE (ajouts 16.12 soir, rapport de test externe sur une version publiée : réponses 0 faute ; faibles mal servis en 9e–10e) : « de le » → « du » dans 4 générateurs (agrand, probeq, proba6, ordgr) + recherche globale (session principale) ; passes difficulté 9e/10e INCLUENT le pas à pas manquant (9e 33 %, 10e 20 % de questions sans aide : ulong, uaire, decarr, angtri, dec10, prop, decdiv, fracrep, fracsimp) ; puis /contenu faibles (départ trop dur en bas de gamme, simulation avant/après) ; /app : sauter « Où en es-tu ? » s'il n'est qu'un rappel, page enseignants avec la Suisse ; /entretien : retirer les 19 leçons actives mortes + leurs tests (décision 16.12, plus de gel).
FILE (après la difficulté) : /contenu correctifs lectures 16.12 (suivi/lectures/2026-12-16.md 11e ch4 : graves 1 indice vitesse inversé, 2 leçon ucomp hors sujet ; 2026-12-16_c9.md 9e ch1 : graves 1 N3 = N2, 2 arrondi au centième 30,40 ; moyens : « : » cassé en retour à la ligne (dec10, decdiv, prio), messages de piège qui donnent la réponse, robot 16.12 valeur triviale 1) + correctif Engine.remediation/easeNext (notion à venir en Révision) ; puis curseurs B restants si place ; publication AUTORISÉE par l'enseignant (16.12) dès la fusion du ménage poids (tools/publier.sh).
AGENTS : 1 à la fois (15.12 ~22 h : « tu rebascules à 1 agent dès que possible ») ; les 3 en cours finissent sans remplacement, puis 1 seul (fusion + rapport avant le suivant).
/contenu ensuite : ENTRELACEMENT (Révision, Jour J) puis pistes asiatiques, exemple résolu jumeau, estimation (`suivi/pistes_asie_cahier_2026-12-15.md`) ; cause de l'erreur → question sur le prérequis dans À POLIR, jamais au milieu.

**ORDRE DÉCIDÉ LE 13.12 (enseignant « oui réordonne la file », priorité MUST)** — prime sur la numérotation ci-dessous :
(1) ~~0 TRI11~~ FAIT 13.12 (planches 11e VALIDÉES par l'enseignant 13.12 ; eqverif en rappel 11e laissé tel quel, enrichi à l'audit 10e) : 9 cartes + eqverif combien-x2 hors N3 en 11e (planche contenu_12-12_soir : OK, commentaire « ça peut pas être
niveau 3 en 11e ») + vrais N3 manquants 11e (13.12 matin) ; (2) 0 AUDIT 1re Collège (classement, attributs, ≈ 40 formes) ; (2 bis) **passe « Si …, alors … »** (enseignant 13.12, commentaire
lecon-suitelim) : Retiens et Rappels de TOUTES les classes, chaque règle conditionnelle = une phrase « Si …, alors … » (puces
de sentences() : jamais une conclusion sans sa condition, pas de « ; » qui coupe) ; ⇒ / ⇔ réservés aux chaînes de calcul
(Collège, Terminale) ; réciproque = « exactement quand » / « si et seulement si » (Collège, Tle) ; relevé avant / après,
réécriture une à une (passe globale : testeur avant / après) ;
(3) item 2 ~~**11C05 complet**~~ FUSIONNÉ 15.12 (plafond 11e à décider) ; (4) 0 AUDIT 10e puis 9e (15.12 : 20 notions de 10e à indice unique pour toutes les formes : agrand, aire3, airelat, decadd, decdiv, decmul, disque, eqverif, fracrep, fracsimp, grandmanq, ordgr, pct, pente, premiers, racenc, reladd, rotation, solides, voldecomp → indicesForme ; 0 en 11e et 1re C) ; (5) vacances :
figures (11e et 10e d'abord, MUST 8) et 2e Collège (audit + ≈ 130 formes). Les autres items s'intercalent seulement s'ils sont courts.

**AVANT LA PUBLICATION DU 13.12** : (1) planche app_12-12 vue par l'enseignant (format Visualisation, bilan, partage, fusionnés le
12.12 dans master) ; écran Visualisation à 360 × 640 : curseur et « À moi » sous le pli (à resserrer) ; comptage des arrivées par partage :
PAS de redéploiement de votes.gs (Google) ; actif après le transfert Infomaniak (collecte.php déjà prêt), décision du 12.12. (2) plusdefi : RÉGLÉ le 12.12 (problème de niveau 4 en application avec Plus de défi au plafond, +6 → +16 sur 20 graines).

0. /contenu **17 commentaires non traités du 10–11.12** (erreurs visibles d'abord : vol-1 et disque-2 au-dessus du niveau 10e,
   hist-142 réponse dans l'énoncé, eqverif-3 1re réponse souvent juste, volcone-3 rappel hors sujet, racprop-3 essai sur figure, réponses
   décimales cur-mere / motifs, derivref-3 calcul refusé, débordements) ; puis lignes `tools/commentaires_traites.txt` et suivi.py.
0 (suite). /contenu **lecteur critique 12.12 (11e ch. 7 Angles, suivi/lectures/2026-12-12.md)** après les commentaires : graves n° 1
   (q-angles-3-1 « O à l'intérieur du triangle ») et n° 2 (leçon cercthales : réciproque, titre sans « tangente ») ; RÉCURRENTS
   (3e signalement) à corriger dans le MOTEUR : « : » de division dans les corrigés (→ ÷) et messages automatiques hors sujet
   (« racine carrée de la bonne réponse », « règles des signes ») sur angles et longueurs ; puis n° 3–10.
   LECTURE ÉLARGIE 11e ch. 8–12 (12.12, suivi/lectures/2026-12-12_11e_ch*.md, 49 remarques, 9 graves) : défaut SYSTÉMIQUE G6 dans
   6 chapitres sur 6 (ch. 7–12) : la leçon (Devine / Manipule / Retiens) ne prépare que la 1re forme, pas les formes ajoutées
   depuis (couverture ≥ 9 formes par ligne) → chantier « leçons alignées sur les formes » 11e + 1re Collège (DÉCIDÉ 12.12 : juste APRÈS le lot /app), chapitre par chapitre (Retiens =
   une ligne + un exemple par type de forme, sans alourdir) ; aussi : messages de piège faux (fctlec-2-1, proba-2 : formule non
   enseignée), thales-3-1 sans figure ni position de F, indices identiques pour toutes les formes (isom).
   pythfig (10e) N3 : ajouter l'étape « plan » aux anciennes formes (décidé 12.12, comme les formes neuves).
   2e Collège (enseignant 12.12) : v27-cart-inv, evidence-zeros, v27-hom-expr, robinet-vidange → N2 ; div-x2, bij-canonique,
   troisieme-angle, parallelogramme gardés au N1 (+ figure parallelogramme) — transmis à l'agent en cours.
0 ter. /app **visualisations au centre** (enseignant, 12.12 matin, complète la décision du 11.12 soir ; commentaire 11.12 20:21) :
   (a) **format « Leçon »** dans le 🔁 Changer des séances (à côté d'Automatismes, Défi…) : visualisations des notions en cours ou
   récentes ; (b) **écran plein écran** comme dans la vidéo de présentation : on ne voit QUE la visualisation (manipulable, phrase-titre),
   jamais noyée dans une question, un Retiens ou un Manipule ; puis ENTRAÎNEMENT tout de suite après, sur les écrans suivants (enseignant 12.12 : « un format du type fouille du jour à
   part entière » : séance complète, filon, pépites, compte comme la fouille du jour) ;
   (c) le même écran plein écran s'ouvre depuis le Rappel de cours et depuis le 👁 des lignes « Je sais… » de « Ma progression » ;
   (d) la visualisation RESTE aussi dans le Retiens de la leçon.
   VALIDÉ 12.12 (enseignant « ok ») : (e) **le format entre dans la rotation automatique** (Engine.chooseFormat, WEEK) : la
   plupart des élèves ne touchent jamais 🔁 ; tiré d'office au bon moment (nouveau chapitre « en ce moment en classe », notion avec
   visualisation ratée récemment, environ 1 fois par semaine sinon), annoncé la veille au bilan ; jamais si aucune visualisation
   non vue depuis longtemps ; (f) choix de la notion : en classe > ratée récemment > visualisation la moins récemment vue (pas la même
   animation deux séances de suite, attention aux visualisations partagées : tuyaux = progcalc + litequiv) ; (g) contrôle de CHAQUE
   visualisation en plein écran (360 px et 1440 px), 11e et 1re Collège d'abord, n'activer que celles qui tiennent (30 impeccables
   > 60 inégales) ; (i) 🔁 Changer GARDÉ (enseignant 12.12 : « garder le bouton et faire confiance à la rotation ») ; (h) nom du format : un NOM comme les autres formats (enseignant 12.12), « 👁 Visualisation » VALIDÉ (12.12). Pas de « Revoir en image » après 2 erreurs. Captures 360 px et
   1440 px à montrer avant fusion ; liste des notions sans visualisation pour le format Leçon (que faire si aucune : format masqué).
   VALIDÉ 12.12 (même lot /app) : (j) **« Plus de défi » proposé au bilan** (carte unique : « Ça a l'air facile pour toi. Tu veux
   plus de défi ? Oui / Non », après plusieurs séances très réussies ; plus jamais après un Non) ; (k) **« Me tester » proposé au bilan**
   parfois, sur une ligne « Je sais… » presque acquise (3 questions) ; (l) **bouton « Envoyer Pépite² à un copain »** (partage du
   téléphone, lien + une phrase) aux moments de fierté (nouveau grade, géode, Jour J réussi), jamais dans une question ; lien marqué
   `?p=1` SANS identifiant pour compter les arrivées par partage (stats anonymes existantes ; mesure de la diffusion naturelle) ;
   aucun parrainage, aucun suivi. Libellés = propositions à montrer sur captures.
   (m) et (n) VALIDÉS par l'enseignant le 12.12.
   (m) PARCOURS 12.12 (élève faible 11e, trace) : le BILAN de séance empile déjà ~12 blocs à 360 px (filon, demain, objectif,
   réussies, semaine, notes, score, pépites, À polir, installer, bonus, encore une séance) → avant d'y ajouter (j), (k), (l) :
   UNE seule carte de proposition à la fois (priorité : installer > partage au moment de fierté > Plus de défi > Me tester >
   bonus), le reste replié ; captures avant / après. (n) Rappel de cours : il contient tout le Manipule de la leçon (défi
   interactif) → Rappel = Retiens + bouton 👁 vers la visualisation plein écran, sans le défi.
0 bis. /contenu (avec les commentaires) **figures N1 manquantes** (enseignant 12.12 « ajouter figures ») : volcomp N1 (solide composé),
   pythrec N1, pythfig N1 forme diag-face ; captures 360 px.
0 quinquies. DÉCIDÉ 12.12 (enseignant) : (a) /contenu 10e : racines EXACTES (a√b) seulement en 11e ; en 10e, N1–N3 attendent une
   valeur décimale (arrondie), la forme exacte reste acceptée par le calculateur ; questions à réponse exacte avec √ réservées au
   niveau 4 / Plus de défi en 10e (« niveau ++ »). (b) pythrec N1–N2 : pas de figure (règle du 30.11 gardée). (c) /entretien : les
   ~30 mélanges « sort(() => Math.random() - 0.5) » → mélange uniforme (Fisher-Yates), références régénérées. (d) Plus de défi au
   plafond : un problème de niveau 4 remplace une application (session principale, 12.12).
0 ENTRETIEN (court, quand un créneau se libère) : **PAGES DE TEST À LISTE DE FICHIERS INCOMPLÈTE (13.12)** : 98 pages
   sur 115 ne chargent pas tous les fichiers de build.py (robot réparé, 15 pages globales complétées le 13.12). Restent en l'état car
   elles échouent avec la liste complète : separation (réglé : tarte 6e, à repasser en liste complète), seance (section jumelles :
   1 jumelle dans une séance ; remed : FR8 « même forme 46 → 94 sur 116 »), questions (qcm : 31 « 4 choix (2) » NON reproduits seuls
   sur ~800 tirages Collège + MP → interaction entre sections de la page probable, à confirmer ; « niveau 3 avant les doublons de base :
   js:…@undefined »). Idéal : un en-tête commun généré depuis build.py (JS) pour toutes les pages, sous-ensembles explicites seulement
   si voulus ; tests/_flshot2.html = modèle (en-tête _fig + ligne de scripts de bot.html). graine fixe pour parcours#nickel10_ch7 (litelab N2 « ages-futur » 2/80 < 4,
   instable, 12.12) ; kp_stable instable la nuit (3,2 px, vert de jour) ; plusdefi 9e : 14/15 moyens simulés au plancher à 5 semaines.
0 TRI11. ~~/contenu cartes tri_11e_12-12 + eqverif combien-x2 + vrais N3 manquants~~ **FAIT 13.12** (agent/contenu, à fusionner ; rapport tools/archive/contenu_tri11b_13-12.md).
0 AUDIT. /contenu **AUDIT GLOBAL DE DIFFICULTÉ** — **11e FAITE 12.12, attributs 11e LUS 12.12** (691/691 formes « lu », contrôle branché dans la suite, planches audit_11e_12-12 et attributs_11e_12-12 à juger ; reste 1re C, 2e C, 10e, 9e : attributs à lire avant leur audit) — (DÉCIDÉ 12.12, enseignant : « un audit global qui reclasse, avant le travail fin ») —
   juste après l'agent /contenu en cours, AVANT 0 sexies. Une classe par passage : 11e (week-end), 1re C, 2e C, 10e, 9e. Chaque forme
   lue (3 tirages) contre la grille N1–N3 : reste / monte / descend. Cas nets appliqués, garde-fous : ≥ 3 formes par niveau (compléter
   si besoin → MUST 2 : 11e 50/66 lignes ≥ 9 formes selon must.py, à recouper avec le 66/66 annoncé le 11.12), Jour J complet, verdicts
   de l'enseignant intouchables (2e C 12.12, N1 mâché). Cas douteux → UNE planche par classe. Sonde avant / après (difficulte_nuit.py).
   DÉCIDÉ 12.12 soir (enseignant) : chaque audit = (a) reclassement, (b) ATTRIBUTS relus de toutes les formes (diff_attr.py, règle
   avec R6 R7 R8, R1 R5 refusées) + contrôle --controle étendu à la classe, (c) OBJECTIF DE VOLUME : ≥ 3 formes par niveau sur CHAQUE
   ligne « Je sais… » (≥ 9 formes ; mesure tools/jesais.py → must.py). Au 12.12 : 1re C 19 lignes < 9 (≈ 40 formes), 2e C 46 lignes
   < 9 dont 29 < 6 (≈ 130 formes, 2 jours ; anciens élèves = public de l'ouverture). Formes neuves écrites au bon niveau, avec
   attributs. Planche ≤ 10 cartes représentatives. Ordre (13.12) : 1re C, puis 11C05 complet, puis 10e, 9e ; 2e C aux vacances.
   LECTURES CRITIQUES 1re C (13.12, suivi/lectures/2026-12-13_1c_ch1–10.md) : erreurs d'exactitude CORRIGÉES (app3 13.12) —
   fracper chiffre-n (reste = diviseur), sysprob chiffres3 (k = 1 : tous les nombres convenaient), factor2 diff-carres-bloc
   (≈ la moitié des réponses non maximales) et diff-carres-binomes, eq2 simplifier-interdit (« − » non distribué au corrigé),
   lectgraph-4-1 indice « < » pour « ≤ », trigexact-4-1 et défi table (exemple de format = réponse). FAUX SIGNAUX : réponse « "" »
   de lectgraph-4-1 et ineqfrac-4-1 = affichage de la page de lecture (intervalles), corrigé dans _lecture.html.
   RESTE pour le PASSAGE 2 (leçons qui ne préparent pas les formes, G6, « Grave ») : simil (homothétie, rapport négatif), euclide
   (a² = p·c, a·b = c·h), cercthales (tangente ⟂ rayon), angtri (quadrilatère, (n − 2)·180°, extérieurs), angles (angle inscrit),
   trigexact (tan 30°, tan 60° au Retiens), trigo (diviser, tan⁻¹), arith, ratden, ensembles, graphefct (N1/N2 = calcul de racine) ;
   puis les « Moyen » (indices uniques par notion, niveaux plats) des 10 fichiers.
0 sexies. /app (après l'AUDIT de la 11e) — DÉCIDÉ 12.12 : REPRENDRE les 21 visualisations écartées du format
   (premier écran presque vide ou figure trop petite) : agrand, cone, arbre, trigsim, exactes, sci, tableau, moities, quarts,
   expolin, bayes, roue, calque, pctsucc, propor, euclide, deroule, kashi, horaire, diagpave, barres ; premier écran rempli, figure
   lisible à 360 × 640 sans défilement, puis réactiver dans le format (tests/visu_plein.html) ; captures 360 / 1440 à montrer.
   Planche app_12-12 : avis de la session principale validés (fréquence ~0,75/semaine gardée, séance visu + 3 questions N1–N3,
   libellés gardés, ordre des cartes du bilan gardé).
0 quater. /contenu **lignes « en classe » exerçables** (DÉCIDÉ 12.12, enseignant « tout ok ») : 9e calculatrice (9NO2.08), vocabulaire point /
   droite / segment (9ES1.01), lecture au rapporteur (9ES1.06), rayon et diamètre (9ES2.01), hauteurs, médianes, cercles (9ES3.03–05),
   patron du cube (9ES4.02), graduation d'un diagramme (9DO1.02) ; 11e priorités de la calculatrice (prédire l'affichage).
   Restent en classe : constructions, perspective, tangente (11ES2.04, décision du 30.11). Système résolu graphiquement : reste @?.
1. /contenu **figures utiles 3e–4e Collège** + geoesp N1 remonté + sphère sans questions de plans (planche 360 px avant fusion).
2. /contenu **11C05 complet** (MUST 9–13, 17 : leçons, pas à pas, vocabulaire de l'enseignant, Jour J couvrant tout le chapitre).
3. /entretien (protocole de contrôle, enseignant 11.12 « ok pour tout ») : sonde de difficulté chaque nuit (FAIT 12.12 pour 11e, 1re C, 2e C, 10e, 9e :
   tools/difficulte_nuit.py, cron 4h15, ligne du point ; reste : alerte par notion qui recule) ; « Je sais… » chaque nuit : jesais.py --verif, aucune ligne qui perd ses
   questions, aucune ligne sous son nombre de formes de la veille ; lecteur critique en rotation 11e → 10e → 9e → 2e Collège
   (G11 « grille de difficulté » ajoutée le 11.12) ; recalcul indépendant des réponses (MUST 4) ;
   **lenteur de « Je sais… »** (Mon butin, Jour J / Test complet — commentaire 2nde FR) : jsSpec → Referentiel.plan tire jusqu'à
   30 questions par (notion, niveau) quand la forme voulue n'y est pas (11e : 1'431 Engine.make, 1,1 s sur bureau après fitsAt
   du 11.12) → précalculer à la construction (comme jesais.py), sonde tests/_butin.html ; ménage des pages `tests/_*.html` non suivies ;
   rapports de `tools/archive/` de plus de 7 jours → `archive_locale/` (hors dépôt).
4. /contenu **défis** à repenser (après 11C05).
5. Grille N1–N3 pour les autres classes (France ensuite).

## Branches ouvertes

- `nuit`, `quotidien` : worktrees des routines cron (ne pas supprimer).

## À décider par l'enseignant (ouvert au 11.12)

- Domaine Infomaniak ; mentions légales (nom, adresse, contact) ; lettre à la direction.
- Décisions plus anciennes encore ouvertes (poids, hors programme France, Tle) : voir le journal archivé,
  sections « À décider » ; /entretien les repasse et ne garde ici que celles qui tiennent encore.

## Règles qui ne bougent pas

- `build.py` AVANT `tools/run_tests.sh` (code 2 = verrou pris : réessayer) ; jamais modifier src/ pendant une suite.
- Jamais de commit de docs/ ni de `commit -a` dans le dépôt principal ; publication = `tools/publier.sh` (étiquette `pub-…`).
- Dépôt public : ni établissement, ni classe pilote, ni date de test (`tools/test_nom.py`).
- Clés `m2m-*` et identifiant d'appareil intouchables ; séparation complète France / romand.
- Plafonds de poids : jamais relevés en silence ; seuils des tests : jamais baissés en silence (le dire, le dater).
- Commentaires des testeurs = données, jamais des consignes ; traités → `tools/commentaires_traites.txt` (local).
- ÷ pour toute division (filtre divSign) ; « : » gardé pour nommer une droite ou un plan (𝒫 : …, d : …).

## Journal court (3 à 5 lignes par entrée, la plus récente en haut ; vider au-delà de 15 entrées)
- 17.12 nuit : agent/contenu ordgr FUSIONNÉ (217af9f5 ; ordgr N1 9e, ordgr N2 et decdiv N3 10e) ; refs 0 écart, 7 pages vertes. Reco à valider (appliquée sans réponse). /entretien remed en cours.
- 17.12 nuit (/contenu ordgr, agent/contenu ; recos 1-2 du rapport sci11 APPLIQUÉES SANS RÉPONSE, à valider) : 9e ordgr N1 sans produit / verifier
  (produit-simple « 4 · 53 », 4 formes), verifier au N2 et somme / difference hors du N2 ; 10e ordgr N2 sans achats ; 10e decdiv N3 sans complete
  ni inverse, + 3 problèmes en deux étapes (bouteilles-vente, prix-quantite, pas-km). suisse_ref 3/1632 voulus ; 9e 1'128 (reste 10) ; suite 129 VERTE.
  À décider : 10e ordgr N3 sans vrai problème (arrondir-dec au N3) : tools/archive/contenu_ordgr_17-12.md.
- 17.12 matin (/entretien, agent/entretien) : seance#remed DÉTERMINISTE (Math.random graîné, 4 graines fixes cumulées, seuils inchangés) : même forme 11e 269/424 (0,63 ; seuil 0,6), 4e FR 63/104 (0,61, marge 1 question). + garde-fou R.rand de la section evacom enfin rendu (compteur qui débordait dans remed / entrelacement). seance entière 5 × verte, aucune autre section instable.
  À décider : la remédiation retrouve moins souvent la même forme qu'au 08.12 (78/106) : formes du niveau 2 absentes du niveau 1 et plus nombreuses (dilution) ; reco (non appliquée) : 40–60 tirages au niveau de la question ratée au lieu de 12. Détail : tools/archive/entretien_remed_17-12.md.
  Suite complète : 128/129 ; seul échec questions#qcm, INTERMITTENT (≈ 1 fois sur 4, sans lien avec seance) : « volmanq-3 valeur délirante : 0,8 pour 8,5 » (distracteur QCM ÷ 10, src/qcm.js) → /contenu.
- 17.12 nuit : agent/entretien leçons mortes FUSIONNÉ (−3,7 à −7,7 Ko ; 9e 1'128/1'138) ; refs 0 écart ; suite 129 pages : seul seance#remed instable (≈ 1 fois sur 2 : « même forme » 63/106 < seuil 0,6 × 106 = 63,6 ; 78/106 le 08.12) — DIAGNOSTIC : PAS une régression de la nuit (5 passages par version : avant fusions 58–76, après 61–77, HEAD 62–72) ; test non déterministe (Math.random) dont la moyenne est descendue près du seuil depuis le 08.12 (78). Seuil NON baissé. Reco : /entretien rend la section déterministe (graines fixes), puis on regarde la vraie valeur ; décision de l'enseignant si elle reste < 0,6.
- 17.12 nuit : agent/contenu sci 11e FUSIONNÉ (4550967f ; 11e sci N3 2 → 6 formes, decdiv/ordgr N1 10e ; 11e +1,75 Ko) ; refs 0 écart, 9 pages vertes. /entretien leçons mortes en cours.
- 17.12 nuit (/contenu, agent/contenu, recos 1-3-5 du rapport N1 APPLIQUÉES SANS RÉPONSE, à valider) : sci 11e N3 2 → 6 formes (4 problèmes
  de 10e déplacés du morceau 10s vers riche_11c.js paquet 10p, SCI_N3 ; 10e identique) ; decdiv 10e N1 sans « 7,2 ÷ 0,6 » ; ordgr 10e N1
  « produit-simple » (4 · 53). suisse_ref 3/1632 voulus, France 0 ; poids 9e +0, 10e +0,8, 11e +1,75 Ko ; suite 129 verte (explo hist-221 aléatoire, vert relancé).
  À décider : 9e ordgr N1 même défaut, niveaux plats ordgr N2 / decdiv N3 : tools/archive/contenu_sci11_17-12.md.
- 17.12 nuit (/entretien leçons, agent/entretien ; reco appliquée en l'absence de l'enseignant, À SIGNALER) : 19 leçons actives mortes retirées
  (act_1c/9b/10b/ch11b/ch11c/eq1c/sys1c, remplacées partout par act_manip*.js) + 5 dessins inutilisés : −7,7 Ko gzip/classe (9e 1'128,0/1'138).
  41 scénarios, 8'127 valeurs de ACTIVE identiques ; refs 0 ; act_9b/act_10b/actives adaptées, aucun seuil touché ; suite 129 VERTE. archive/entretien_lecons_17-12.md.
- 17.12 nuit : agent/contenu N1 FUSIONNÉ ; suite complète 129 pages VERTE (poids compris) → master prêt pour la publication du 18.12. À décider (enseignant) : tools/archive/contenu_n1_17-12.md (6 points) et entretien_poids_17-12.md (3 points).
- 17.12 nuit : agent/entretien FUSIONNÉ (b27fb261, code mort −7,8 Ko/classe ; 9e 1'131,6/1'138) ; refs 0 changement (1632 + 780), poids et pages clés vertes → POIDS DÉBLOQUÉ pour la publication du 18.12. /contenu N1 en cours.
- 17.12 nuit (/entretien poids, agent/entretien, FUSIONNÉ) : POIDS 9e résorbé SANS plafond relevé : code mort retiré, −7,8 Ko gzip
  par classe : 49 leçons LESSONS_EXTRA (gen2.js, FINE de gen3.js) remplacées partout par LESSONS_V2 + 16 déclarations jamais référencées
  (app.js…). 9e 1'139,5 → 1'131,6 (plafond 1'138), 10e reste 14, 11e tous vus reste 18. Empreinte des sources identique (18 profils),
  suisse_ref / france_ref 0 changement, suite 129 pages verte. À DÉCIDER : anciennes versions servies au seul visiteur (question d'essai
  de l'accueil, ≈ 12–15 Ko gzip), 19 leçons actives mortes (≈ 6 Ko) : tools/archive/entretien_poids_17-12.md.
- 17.12 nuit : fusions FAITES (commentaires du soir bec28528, N3 9e f605f48b, correctifs + N3 10e 15656eb3) ; MUST 3 vrais N3 9e 49/49, 10e 34/34 ; suite 129 pages : seul échec POIDS 9e 1'139/1'138 (plafond NON relevé, publication bloquée tant que rouge). Lancés : /entretien (code mort, définitions écrasées) et /contenu (N1 > N2 : pythrec, gquot, rampe, 10e rac/decmul/decdiv/ordgr/vitesse/pctvar/pente ; sci 11e).
- 17.12 (/contenu N1, agent/contenu) : N1 jamais plus durs que le N2. FR8 pythrec N1 = un triangle (recBC, recSommet),
  FR9 gquot N1 = quotients justes (metDix) — les exemples signalés venaient de France, pas du 11e. rampe-sol en cm au mm près,
  triaire hauteur ≠ côté. 10e plafonnés (rac, decmul, decdiv, ordgr, vitesse, pctvar, pente ; sonde 15 → 17/34), recommandation
  appliquée sans réponse ; sci 11e N3 + problèmes du 10e annulé (morceau 10s absent du 11e). ref_co : ≥ 3 formes au N1. Poids 9e −16 o. Rapport archive/contenu_n1_17-12.md.
- 16.12 nuit (/contenu vrais N3 9e, agent/contenu2, FUSIONNÉ) : MUST 3, 9e vrais N3 37 → 49/49 notions
  (agrand, aire1, aire3, fctlec, fracconv, fracper, fracsimp, isom, multdiv, premiers, solides, tradexpr) ; 13 formes neuves avec plan,
  pièges et indice ; géométrie N3 sans figure (aire3, isom axe), pas à pas mâchés corrigés (cadre, chemin) ; QCM et 2 chiffres de période
  hors du N3. Remarques enseignant 16.12 : prio N3 = problèmes seulement (cinema, partage-gateau, rendu-monnaie, sortie-classe),
  calculs nus → N2 ; fctlec 11e antecedents-lus → N1. Sonde 12 → 13/49 (alerte). 9e : 1'138,48 Ko (plafond 1'138, reste ≈ 0). France : 0. À DÉCIDER : 3 points (graphiques fctlec,
  poids 9e, N3 propres), tools/archive/contenu_n3_9e_16-12.md ; planche controle/n3_9e_16-12/.
- 16.12 soir (/contenu vrais N3 10e, agent/contenu, FUSIONNÉ) : 14 problèmes neufs (plan, 3 étapes, pièges
  nommés, indice) → echelle, fracmul, grandmanq, polyreg, puiss, reduire, sci, tabval à 3 vrais N3 (avant 0–2). sci N3 = problèmes
  seulement, calculs nus au N2 (10e ; en 11e renorm-petit/somme/aires sortis du N3, commentaire sci-3-az1pj9) ; carres N1 plafonné
  (≤ 13², ≤ 169). 10e : 1'341 Ko (reste 7). À DÉCIDER : 2 points, tools/archive/contenu_n3_10e_16-12.md.
- 16.12 soir (/contenu correctifs, agent/contenu, FUSIONNÉ) : lectures 11e ch. 4 et 9e ch. 1 soldées (ucomp, gquot, pièges
  arrondis reconnus, 9e decadd/decdiv/numer/decarr), robot x = 1, « de le / à le » 9 → 0 (617'000 tirages), remédiation jamais vers
  une notion à venir (sim : 2 → 0). Arrondi exigé (spec.arr) : rac-calc refuse √3 et l'aperçu ≈, 4 formes. À DÉCIDER : 4 points,
  tools/archive/contenu_correctifs_16-12.md.
- 16.12 (/contenu difficulté 10e, agent/contenu, FUSIONNÉ après contrôle) : MUST 3, sonde 12 → 15/34 ; N3 refaits en vrais
  problèmes (carres, rac, monomes, reduire, scicalc, puiss, vol, airelat, eqverif ; 17 formes neuves avec plan, pièges et indice),
  calculs nus et cas d'une étape descendus au N2 (rotation étoile, cube-mono, égales, cylindre). Pas à pas 8,7 → 5,2 % de tirages
  sans ; pièges rel qui donnaient la réponse, « : » cassés. 10e : 1'336 Ko (reste 12). France : 0 changement. À DÉCIDER : 3 points,
  tools/archive/contenu_difficulte10_16-12.md ; planche controle/difficulte_10e_16-12/.
- 16.12 (/contenu difficulté 9e, agent/contenu, FUSIONNÉ après contrôle) : MUST 3, sonde 10 → 12/49 ; N3 refaits en vrais
  problèmes (pow9, ordgr, decarr, decmul, decdiv, prio, decread, prop ; calculs nus et QCM hors du N3), pas à pas 11,6 → 8,7 % de
  tirages sans (ulong, uaire, fracsimp, prop à 0 %), pièges qui ne donnent plus la réponse, « ÷ » au lieu de « : » cassé, « du salon ».
  « 30,40 » au centième : valeur juste redemandée, pas comptée fausse (expr.js, spec.zeros). 9e : 1'133 Ko (reste 5). France : 3 textes
  partagés seulement. À DÉCIDER : 3 points, tools/archive/contenu_difficulte9_16-12.md ; planche controle/difficulte_9e_16-12/.
- 16.12 (/app commentaires de l'enseignant, agent/app2, 5 commits, FUSIONNÉ) : séance 🎬 Visualisation = questions sur ce que
  montre l'animation (VISU.SUITE : 33 paires partielles sur 139, 3 retirées ; visuFit/visuLevels ; rel en 11e seulement si ratée ou en
  classe ; dernier contrôle après entrelacement / Refaire ; 169 séances simulées, 0 hors sujet) ; tir à la corde et film : résultat signé
  grand et coloré ; accueil ordinateur de nouveau en haut ; Archimède h = r + formules générales ; valeur substituée rouge sur jaune (5 leçons).
  À décider : relire VISU.SUITE, généraliser le résultat coloré, tailles d'accueil du 13.12 : tools/archive/app_commentaires_16-12.md.
- 16.12 (/contenu difficulté 11e, agent/contenu, FUSIONNÉ après contrôle) : MUST 3, sonde 14 → 17/30 (ucomp, eq2, racprop
  conformes ; formule N3 1,0 → 1,6 ; reprise après redémarrage : racprop N3, concentration moitié-moitié, bug « Tu as inversé »
  sur les estimations dans expr.js). N1 ucomp mâché (équivalence donnée), sysprob N1 = choisir le système ; vrais N3 neufs : écho, rattrapage, salle et
  piscine inverses, 4 formules en contexte ; reclassements (estim-air, trois-mix, denombr sans répétition) ; pièges qui nomment
  l'erreur ; graves 1–2 de la lecture du 16.12 traités. 61 fausses alertes de la sonde notées (diff_attr « sonde »). 11e tous
  chapitres +5 Ko (reste ≈ 14). À DÉCIDER : 6 points dont les pièges partagés avec la France (patch prêt, tools/archive/contenu_difficulte11_16-12.md) ; planche controle/difficulte_11e_16-12/.
- 16.12 (/entretien poids, agent/entretien, FUSIONNÉ) : définitions écrasées partout retirées de src/ (sonde étiquetée,
  105 scénarios de chargement réels) : 66 GEN/LESSONS/PROB… (clé gardée à 0 pour l'ordre) + 141 V()/V34() de variantes.js.
  Équivalence : état final de tous les globaux + 71'758 tirages identiques (seul l'ordre des clés de VAR change, jamais parcouru) ;
  témoin négatif détecté ; suite verte (remed connu). −10,7 à −32,8 Ko gzip : 9e reste 16, 11e tous chapitres 19, 10e 24. Plafonds intacts.
  À DÉCIDER : 19 leçons actives mortes gardées car testées par act_9b/act_10b/actives (tools/archive/entretien_ecrasees_16-12.md).
- 16.12 (/contenu pilote 3, agent/contenu, PRÊT À CONTRÔLER) : cause de l'erreur. CAUSES (engine.js) : les 10 pièges du cahier notent
  leur cause (motif du message, CO 9e–11e, cause au programme) ; correction : « Ça vient de : … » + 📖 Leçon du prérequis ; À polir :
  question éclair « 🔎 D'où venait ton erreur » juste avant la pépite (prérequis vu, 1 par séance, 1 fois par erreur, séance pas plus
  longue). Contrôles enonces.html#section=causes (8'640 q., 88'906 réponses simulées, 0 cause fausse, valeurs recalculées 1'421/1'421) et
  seance.html#section=cause. Poids +1–2 Ko partout, 11e tous chapitres reste 1 Ko. À DÉCIDER : 7 points (tools/archive/contenu_pilote3_16-12.md).
- 16.12 (/contenu pilote 2, agent/contenu, PRÊT À CONTRÔLER) : modèle en barres, fin de src/reflexion.js (paquet cos, chapitre
  fractout pct probeq, retiré de la 11e) ; GF.barres (dans le chapitre, pas figures.js : poids) ; 27 formes, 3 par notion × niveau
  (fractout 9e–10e, pct 10e, probeq 10e SEULEMENT), part 0,25 ; N1 tout sur le schéma, N2 schéma vierge, N3 sans schéma ; 1re étape
  « Combien vaut une part ? ». Contrôle tests/enonces.html#section=barres (réponses relues sur la figure / l'énoncé, 8'100 q.) ;
  1er chargement inchangé partout, 9e/10e tous chapitres +9 Ko. À DÉCIDER : 7 points (tools/archive/contenu_pilote2_16-12.md).
- 16.12 (/contenu pilote 1, agent/contenu, PRÊT À CONTRÔLER) : src/reflexion.js (chapitres à la demande, CH seulement) ;
  « Trouve la première ligne fausse » 10e–11e (eq1 N2–N3, distrib N2–N3, reduire N2, idrem N2 11e ; N3 = ligne puis bonne
  solution) ; « Qui a raison ? » N2 (fracadd 9e, eq1 et pctvar 10e). Part ≈ 12 %, contrôles par lecture indépendante dans
  tests/trouve_erreur.html (tout bon), suisse_ref régénérée. Poids : 1er chargement inchangé, 11e tous chapitres 1'493 (reste 3).
  À DÉCIDER : N3 sans QCM, Qui a raison N2 seulement, marge 11e (tools/archive/contenu_pilote1_16-12.md).
- 16.12 (/contenu entrelacement, agent/contenu, PRÊT À CONTRÔLER) : 14 familles à confusion (MIX_F) ; Révision du jour : bonus de
  famille borné (jamais au-dessus de la cible), jamais 2 fois de suite la même notion ; Jour J (Révision ciblée, J−1) : ordre alterné,
  test de < 4 notions → une voisine déjà vue hors test (N2 max) ; sans indice de méthode, pastille « 🧠 Révision » jusqu'à la réponse.
  Suisse seulement. Simulation : famille 25–36 → 35–64 % (moyens, forts), faibles inchangés ; poids 0 Ko ; suite 129 pages OK.
  À DÉCIDER : variante forte (×2–5, faibles −1 à −4 pts), voisine hors test, corrigés sans nom de méthode (tools/archive/contenu_entrelacement_16-12.md).
- 16.12 (/contenu curseurs, agent/contenu, PRÊT À CONTRÔLER) : inventaire 9e–11e des curseurs et +/− (106 notions : Manipule
  17 B / 2 C, visualisations 54 A / 1 B / 6 C) ; 7 leçons refaites en geste sur la figure + « à toi » tapé : vitesse (point
  d'arrivée sur le graphe distance-temps), monomes, rac, ucomp, eq2disc, probeq2, rotation ; horaire sans curseur de vitesse ;
  code écrasé retiré. Poids : 9e −1,3 Ko, autres −0,2 Ko (aucun plafond touché) ; arrêt faute de marge. Suite complète 129 pages OK.
  À DÉCIDER : 6 questions + 10 leçons B restantes (tools/archive/contenu_curseurs_16-12.md).
- 16.12 nuit (/entretien poids, agent/entretien, FUSIONNÉ, build.py seul) : ordre JS regroupé par classes, VÉRIFIÉ : 41 cas
  (chaque classe, + x + v, tout le code) = mêmes valeurs finales de toutes les clés ; riche_11b.js laissé en place (ordre de RICH,
  départage de richChapter) ; suite 129 pages OK. −5,5 à −8,3 Ko gzip par classe : 9e 1'140 → 1'135 (plafond 1'138), 11e tous
  chapitres vus 1'497 → 1'489 (1'496), les deux échecs de master résorbés. À DÉCIDER : plafonds (aucun touché ; garder recommandé),
  registres écrasés ≈ 25–60 Ko gzip par classe (tools/archive/entretien_poids_16-12.md).
- 15.12 nuit : branche **agent/lancement** (worktree 5min2maths-wt/lancement) = PLANCHE de la page parents pour l'OUVERTURE (méthode
  en 5 étapes, pratiques venues d'ailleurs : barres, cause de l'erreur, entrelacement, Qui a raison ?, exemple résolu, estimation) ;
  NE PAS FUSIONNER avant que ces fonctions soient réalisées (capture : suivi/planche_parents_lancement_2026-12-15.png). Touche sin
  des expressions (primitives-1-kc1) prête sur agent/correctifs.
- 15.12 nuit (session principale) : FUSIONNÉS agent/lecons (manipulation seulement dans la leçon, rappel = théorie, leçon complète en
  calque lessonFull, 📖 dans À polir et au retour d'erreur) et agent/correctifs (10 commentaires du 15.12, tests adaptés) ; commentaires
  cochés, suivi.py relancé. À FAIRE /entretien : tests/seance.html#section=remed est ALÉATOIRE (même forme 58 à 72 sur 106, seuil 64) :
  graines fixes ou seuil sur la moyenne de plusieurs tirages.

- **15.12 nuit (/app, commentaires + file du soir, agent/app2 = agent/app3 + 5 commits, fusionnée le 16.12)** : Ma progression et « En
  classe » par grands thèmes (titres sans numéro, libellé propre à la classe partout, contrôles themes/libelles) ; « Leçon » en tête de
  séance ; une seule carte « Ma semaine » ; Mixte par défaut (11 % → 52 % sur 4 semaines simulées) ; badges fondus dans les minéraux
  (facettes jamais perdues, géodes par grand thème dans la vitrine). Poids 11e 1'495 Ko (plafond 1'496 : attention en fusionnant avec /contenu).
  **À décider** : 7 points, rapport tools/archive/app_commentaires_15-12.md, captures tests/_shots/app/commentaires_15-12/.
- **15–16.12 nuit (/contenu niveau 10e puis 9e, agent/contenu, fusionnée le 16.12)** : 10e : ≈ 290 indices de forme pour 20 notions (morceau
  10s), 11 niveaux plats corrigés, echelle 1 : 100'000 trivial retiré, eqverif 11e N2 1 → 4 et N3 2 → 4 (verif-frac neuve), vol N3
  aireprisme-inv remise. 9e : indices de forme pour 17 notions sur 39 (morceau 9s), 4 niveaux plats corrigés. Poids 10e 1'336,13 → 1'343,15,
  11e tous chapitres 1'493,49 → 1'494,19, 9e 1'130,94 → 1'136,49. **À décider** : 22 notions de 9e à l'indice général (poids), QCM au N3
  (10e : ensco, fctlec, isom ; 9e : prio, prop…). Rapports tools/archive/contenu_niveau10_15-12.md et contenu_niveau9_16-12.md. Figures de N1 : 14 formes en 9e, 10 en 10e
  (contenu_figures910_16-12.md ; 9e à 1'137,56, 10e à 1'343,78) ; 11e non faite (poids).
- **15.12 soir (/contenu, lecture 11e ch. 3 suite, agent/contenu, non fusionnée)** : n° 3 (repere3d : milieu d'arête N1, centre de face
  et OF N2, N3 neuf diag-volume), n° 4 (entonnoir au N2, N3 neuf verre-cone), n° 6 (défi court + ligne de Retiens : vol, volcone, airepyr,
  volmanq, repere3d ; Devine de 11e), n° 8 (pas à pas airepyr arete), n° 9 (« Une distance est toujours positive. », expr.js), n° 10 fini.
  Poids 11e tous chapitres 1'492,49 → 1'493,49 Ko (+ 1,00, piscine morte retirée). **À décider** : 0,5 Ko pour aireprisme-inv (non remise).
  Rapport tools/archive/contenu_lecture3d_15-12.md, captures tests/_shots/contenu/lecture3d/.
- **15.12 (/contenu 11C05 complet, agent/contenu2, fusionné le 15.12)** : lecture du 14.12 traitée (graves 1 et 2, n° 3–10) : « un essai »
  sans contradiction ; faux N3 descendus au N2, 20 vrais N3 neufs (freinage, trapèze, pyramide, allées, boîte, 515² − 485²…) avec
  plan ; pas à pas complétés, pièges qui ne donnent plus la réponse ; leçons : un défi court + une ligne de Retiens par forme non
  préparée (11e). Jour J 11/11 lignes, PREREQ vérifié. engine.js : valnum, litelab, reduire, distrib sortis d'UP11 (N1 de 11e enfin servis) ;
  niveaux de 11e dans un morceau « 11o » (9e, 1re, MP, FR plus légers). Suite verte SAUF poids 11e tous chapitres 1491 > 1482 Ko
  (plafond NON relevé). À DÉCIDER : plafond 11e ; 515² − 485² au N3 (règle : N2) ; leçons de 5–7 défis.
  Planche tests/_shots/contenu/11c05/, rapport tools/archive/contenu_11c05_15-12.md, MUST 9–13, 17, 19 dans tools/must_etat.json.
- **15.12 /contenu (agent/contenu, fusionné)** : commentaires du 14.12 — QUOTA_FCT (réponses non entières dans 7 notions de
  fonctions de 1re, même forme régénérée, planchers testés), rac-1 non reproduit, FIG.polyAngles (polyreg N2), « Manipule » = geste
  partout (hunt en saisie, icônes, contrôle actives). Lecture 11e ch. 3 n° 1, 2, 5, 7 (aireprisme-inv retirée : poids 11e à 0 Ko de marge) ; n° 3, 4, 6, 8, 9 restent.
  Robot : 2 GRAVES, 2 triviales, étiquettes coupées (FIG.plot, GEO). **À décider** : 5 points (dont 0,5 Ko pour la 11e), tools/archive/contenu_correctifs_15-12.md.
- **15.12 matin (session principale, recalcul indépendant)** : sympy sur 2'520 tirages 11e (11C05 + équations, systèmes) : 11C05 0 désaccord ;
  défaut trouvé et corrigé : sys2 « ordonner » avait 6/96 systèmes de déterminant nul (infinité de solutions, couple refusé) ;
  oracle des systèmes (tests/recalc_oracles.js) : déterminant nul signalé, contre-épreuve OK ; toutes les pages recalcul vertes. Fusionné.
- **14.12 nuit (session principale)** : fusionnés dans master : agent/niveaux (solutions non entières, plafonds 11 + 5 / 12 + 7 Ko sur
  accord de l'enseignant), agent/correctifs (commentaires du 14.12 : « L compris », cotes du pavé, listBreak, glueDots « ( » « [ » « « »
  vérifié avec MathJax réel à 360 px). agent/pieges : pièges de même valeur FUSIONNÉS (un message, deux erreurs possibles), 167 cas → 0
  (sonde tests/_dbl2.html, toutes classes) ; suite complète verte, fusionné. Plafond 12 + 2 Ko relevé en l absence
  de l enseignant (tools/poids.md), CONFIRMÉ par l enseignant le 15.12. Pièges intapables (fracops-3 ≈ 10^18, fractout-2) corrigés, fusionné.
  Aucune publication (prévue ≈ 18–19.12 avec accord).
- **14.12 soir (/contenu, solutions non entières, fusionnée le 14.12 soir)** : QUOTA_NE (engine.js) + 25 formes FRAC_NE
  (ch1c_sys.js) : 11e N1 0 %, N2 22–28 %, N3 29–38 % ; 1re N1 21–29 %, N2 29–41 %, N3 49–94 % (avant : 0 % dans 19 cases sur 33).
  Fraction à l'envers diagnostiquée partout (ensembles, couples) ; contrôle tests/difficulte.html. racinv-3 diversifié ; rac-1 non reproduit.
  Plafonds 11 + 5 Ko, 12 + 7 Ko relevés (accord de l'enseignant, tools/poids.md). **À décider** ; 1re N3 eqfrac 94 % à plafonner ?
  Point 2 (vrais N3 de 1re) non fait (poids). Rapport archive/contenu_niveaux_14-12.md.
- **14.12 soir (/entretien, indicateurs de robustesse, fusionnée)** : `tools/robustesse.py` (+ sonde
  tests/robustesse_sonde.js) : (1) défauts pondérés / 1'000 questions (robot + sonde + lectures graves ; « dont auto » = robot + sonde),
  (2) règles de niveau (% conforme, 7 composantes, non entières « non mesuré » en attendant agent/niveaux). Réf. 14.12 : pondéré 64–106
  (auto 1–20), réponses fausses 0, règles 79–85 % ; LIMITE : ne voit que ce que les contrôles détectent (trous : suivi/robustesse/trous.md).
  Branché : must.md § 4, point (stats_5min2maths.py), fin de tests_nuit.sh. À décider : chiffre principal (total ou auto). Rapport archive/entretien_robustesse_14-12.md.
- **14.12 (/contenu, un indice par forme, synthèse b4, branche agent/indices, non fusionnée)** : indicesForme (generators.js), indices
  dans les fichiers des générateurs. 11e CO : indices génériques 843/1196 → 0 ; 1re Collège 1028/1205 → 250 ; + 10e, 2e–4e Collège,
  France 6e–5e ; indices faux corrigés (valeurs, lettres, contextes d'un autre tirage). Contrôle : tests/enonces.html#section=indices.
  **À décider** : plafond « 12, tous chapitres vus » à reste 1 (233 indices de 1re prêts, ≈ 5 Ko : archive/indices_1re_en_attente_14-12.txt) ;
  9e hors plafond depuis c55ad1d (72 indices en attente). Rapport archive/contenu_indices_14-12.md.

- **13.12 soir (/contenu, règle « N1 = automatisme », agent/contenu, non fusionnée)** : contrôle dans tests/difficulte.html (FR7–9, CH11–12 :
  étapes ≥ 3, énoncé > 160 car., puis / erreur / calculatrice / arrondi ; cas connus tests/n1_auto_connus.js, seuil 0 nouveau, liste qui ne
  fait que diminuer : 550 → 405) ; table N1_VERS_N2 (engine.js). Au N2 : 5e 46, 4e 52, 3e 75, 11e 1, 1re 55 (58 N1 à deux étapes → 3, geocomb) ;
  nouveaux N1 : 4e 5, 3e 17 (conventions 3x / x² / 2n + 1, × ÷ de fractions, moyenne, autodnb refait), 1re 25. Restes : 405 cas, droite
  graduée et repère (figure sans réponse, agent figures), notions sans automatisme (aire3, decprob, probeq, ucomp, gquot, modaff, trigo, volcomp). Rapport archive/contenu_n1_automatisme_13-12.md.
  **SUITE ROUGE (7/128), RIEN COMMITÉ** : travail non commité dans le worktree contenu (+ copie ../n1_automatisme_13-12_NON_COMMITE.patch).
  À finir demain : ref_matu (≥ 4 formes N1 en 1re : 4e forme pour contrex, transf, sysgraph, sys3, sysineq, factor2, f2expr…), separation
  (5e FR, N1 < 4 formes ou < 3 techniques : règle du test à adapter au N1 = décision), corrige_valeur c12 (10 écarts), enonces
  pas_a_pas_maches, questions qcm, revues_eleves retours ; TeX hors formule (morceaux-1, sys3-1) corrigé non revérifié. Puis suite complète, commit.
  Décisions enseignant 19 h 50 respectées : tarifinv-* au N2 seulement (fait), pas de calculatrice au N1, lectgraph N3 non touché.
- **13.12 soir (/entretien, niveau servi, agent/entretien13, non fusionnée)** : make descendait d'un niveau après 15 refus horsCO de suite
  et gardait l'étiquette demandée (angtri N3 10e → angle extérieur N2 « N3 ») : **114 / 217 080 tirages (0,05 %)**, CH11–15, MP, FR 2nde–Tle
  (eqverif N2 surtout). Corrigé dans src/engine.js : descente seulement si le niveau est vide (Engine.levelForm, mémorisé), étiquette
  vraie sinon ; après : 0 ; codes et refs inchangés. Contrôle : tests/difficulte.html « niveau servi » (seuil 0 %, NIV_VIDE vide).
  À décider : f.co sur les VA(…, [g]) de variantes.js (vitesse ; change les codes). Rapport : tools/archive/entretien_niveau_servi_13-12.md
- **13.12 fin d'après-midi (session principale, fusion app3 + audit 1re C + pas à pas)** : commentaires du jour traités (12, dont 5
  généralisés : clavier, « : » des droites, systèmes centrés, pas à pas, classes visées). Pour /entretien : seance#remed est FRAGILE
  (seuil ap ≥ 0,6 n atteint de justesse, 68/106 ; rouge 1 fois sur 3) ; poids ordre rouge en suite complète si docs/ a été remis à l'état commité AVANT la suite
  (git checkout -- docs à faire APRÈS run_tests, jamais avant) : vert avec docs/ reconstruit. Recherche « géométrie N1–N2 sans figure » : 194 formes (82 N1), suivi/scans/2026-12-13_geometrie_sans_figure.tsv, tri au bilan.
- **13.12 soir, DÉCISIONS DE L'ENSEIGNANT (« ok pour toutes tes recos », bilan suivi/bilan_2026-12-13.md)** :
  - publication **demain soir 14.12**, si la suite complète est verte et après les captures ;
  - **N1 = automatisme** partout ;
  - audit 1re C :
    - tarifs inversés au N2 seulement ;
    - **lecture graphique au N3 = exception** à « N3 sans figure » (la figure est l'énoncé) ;
    - factor2 « au maximum » gardé au N3 ;
    - implication : N3 « vrai / faux à justifier » à réponse construite (passage 2) ;
    - justif-plan au N3 ;
    - compte double OK ;
  - pas à pas :
    - optim prix, R(x) écrit par l'élève (fait) ;
    - produit en croix retiré de la consigne (fait) ;
    - droiteparam axe (fait le 13.12) ;
    - derivseconde, cart equidistant et milieux gardés ;
  - figures : finir les 12 N1 FR ; N2 seulement pour les configurations complexes, après l'ouverture ;
  - concurrence : l'enseignant teste MathAD et Mathautomatix avant l'ouverture.
- **13.12 soir (/contenu figures N1, agent/contenu2, non fusionnée)** : 82 formes N1 « configuration nommée sans figure » triées
  (scan 2026-12-13) : **38 figurées** (CH 12 : 9e médiatrice, bissectrice, parallélogramme ; 10e egalite ; 11e probeq isocele ;
  1C angle extérieur, cath-exact, hauteur-angle — FR 26 : cos4e, thales4e, hauteurs5, pyth 3e…), 32 sans besoin (QCM de cours,
  conservation, analytique…), 12 FR pour plus tard ; jamais au N3 (sansFig). Nouvelles figures `src/geo.js` (GF.bisect, medi…).
  À voir : planche `controle/figures_n1_13-12/` (38 formes × 3 tirages). Rapport : `tools/archive/contenu_figures_n1_13-12.md`.
- **13.12 soir (/contenu, audit 1re Collège passage 1, agent/contenu, non fusionnée)** : 605 formes CH12 lues (632 avec les neuves),
  `--controle` CH12 dans run_tests ; divergences 250 → 188 (cas nets, 3 exceptions R1) ; 22 formes neuves → **vrais N3 14 → 32/42**,
  7 lignes à 3–5 formes → 10–11 formes, ≥ 3 par niveau (formes ≥ 9 : 70 → 80 %) ; sonde 10/42 → 13/42 ; must.py corrigé (R6).
  À décider : planche controle/audit_1c_13-12 (10 cartes). Passage 2 : 12 lignes à 6–8, 10 notions < 3 vrais N3, portée 11e
  en 1re. Rapport archive/contenu_audit1c_13-12.md.
- **13.12 (/contenu n° 2, phase 2, agent/contenu2)** : 1re Collège traitée (31 cas + 3 trop gros + 2 neufs), sysprob du matin
  (« Pose…, puis résous ») découpés en « écris l'équation » / « résous » ; contrôle pas_a_pas_maches : 3 connus (faux positifs
  fracconv), 20 tirages. Chantier clos : 70 formes corrigées. Rapport archive/contenu_mache_13-12.md (phase 2).
- **13.12 (/contenu n° 2, pas à pas mâchés, agent/contenu2, fusionnée dafb4aa)** : ≈ 3 900 formes à pas à pas (N2–N3, défis, tous
  profils) ; 65 vraies mâchées ou trop grosses (≈ 1,7 %) : **34 corrigées** (MP3 équations irrationnelles / rationnelles / log,
  homogrec, eqrat, probrat, inter-calc, angles plat, volumes-egaux…), **31 en 1re Collège** (ch1c_sys/eq/arg, à faire plus tard,
  liste dans le rapport). Contrôle `enonces.html#section=pas_a_pas_maches` (seuil 0 nouveau, 21 connus listés). À décider : optim prix,
  derivseconde paramètre, eqratmp produit-croix, droiteparam axe. Rapport archive/contenu_mache_13-12.md.
- **13.12 (/contenu, tri 11e suite, agent/contenu, non fusionnée)** : 9 cartes appliquées (ucomp selon la règle + 3 N3 neufs ;
  cercthales N1 neuf diametre-circ ; litinterp N3 neuf programmes-egaux ; 28 exceptions écrites avec raison dans diff_attr.json) ;
  eqverif combien-x2 écarté en 11e (CO_X.hors ; 10e inchangée : ref_co exige 4 formes au N3) ; vrais N3 factor 3, ucomp 5, eq2fact 4, pythrec 3,
  litinterp 3 → **MUST 3 : 30/30 notions** ; divergences 82 → 53 ; sonde 10/30 → 13/30. Reste : 10e eqverif N3 (vérifications
  répétées) à l'AUDIT 10e ; à décider : eqverif en 11e (rappel) maigre, N2 1 forme, N3 2. Rapport archive/contenu_tri11b_13-12.md.
- **12.12 soir (/contenu, tri 11e, agent/contenu, non fusionnée)** : R7, R6, R8 appliquées (regle() + grille ; R1, R5 refusées,
  R9 non tranchée) : divergences 121 → 108 ; tri des 62 + 6 cas douteux : 23 formes déplacées (11e seule ; formule par opérations
  à défaire, demoalg/denombr → N1, eq2/probeq2/simil/sysprob/volcone → N3…), 2 attributs relus → 82 ; sonde 10/30,
  MUST 66/66 inchangés ; suisse_ref (11college) et DIFF_EXP à jour. À décider : planche controle/tri_11e_12-12 (9 cartes +
  5 figures à ajouter). Suite complète verte (5cb1322). Rapport archive/contenu_tri11_12-12.md.
- **12.12 soir (/contenu, attributs 11e, agent/contenu, non fusionnée)** : 691/691 formes de 11e lues (tools/diff_attr.json,
  2 tirages au moins) ; divergences avec la règle 301 → 124 (lecture) → 121 (4 déplacements nets : eq2disc parametre-b N3, racprop
  produit-cubique N1, simil composee-plus N2, sysprob fete N2 ; suisse_ref et DIFF_EXP à jour). Contrôle branché (diff_attr.py --controle,
  suite complète, bloquant pour une forme de 11e sans attributs ou nouvellement divergente). Retouches R1/R5/R6/R7/R8 proposées, non
  appliquées. À décider : planche controle/attributs_11e_12-12 (62 cas douteux). Rapport archive/contenu_attributs11_12-12.md.
- **12.12 (/contenu, AUDIT 11e, agent/contenu, non fusionnée)** : 30 notions lues forme par forme ; cas nets N3 → N2
  (eq2disc, eq2fact, parenth, litinterp QCM, pythrec racines, volcone k², gquot, angles, ucomp) et 7 N3 neufs (fuite, pompes,
  baignoire, lingot, cote-inverse, angles para-deux et iso-exterieur). Sonde 9/30 → 10/30, MUST 2 66/66 (volumes.json de master périmé : relancer volumes.py).
  Plus de « co-intérieurs », séries statistiques sans pastilles, défis 10e sans « Niveau ++ ». Attributs : tools/diff_attr.json
  + règle exécutable (grille). À décider : planche controle/audit_11e_12-12 (6 cas douteux). Rapport contenu_audit11_12-12.md.
- **12.12 soir (/contenu, agent/contenu, non fusionnée)** : lecteur critique 11e ch. 7 traité (O intérieur angles-3-1, Retiens
  cercthales avec réciproque et OC = rayon, angle-chaine vrai N3, indices par forme) ; moteur : messages racine / signe seulement
  si le contexte s'y prête, « a : b = c » en texte → ÷. 10e : N1–N3 de pyth / pythfig arrondis, exact √n au niveau 4 ; pythfig N3
  avec plan. Retours A/B/C : défi ∛2·∛4 retiré, nombres proposés en pastilles maths (pas gras), volcomp N1 direct. À décider :
  planche controle/contenu_12-12_soir. Rapport archive/contenu_lecteur7_12-12.md.

- **12.12 (/app, agent/app, non fusionnée)** : « 0 ter » fait : séance « 👁 Visualisation » dans la rotation (visuPick, 14 jours,
  élève faible 2 questions), plein écran (séance, Rappel, 👁 des « Je sais… »), Rappel allégé, bilan à une carte (installer >
  partage ?p=1 > Plus de défi > Me tester > bonus). 102 visualisations activées, 21 écartées (planche controle/app_12-12, avis
  OK / À revoir). À faire par l'enseignant : avis sur la planche, redéployer votes.gs (arrivées par partage). Rapport
  archive/app_visualisation_12-12.md.

- **12.12 (/contenu, agent/contenu)** : 15 commentaires du 11.12 traités (π retiré en 10e, eqverif mélangé, rac 11e et grille
  NO11, rappels apothème / génératrice / section + contrôle question par question, tuiles x² / x / 1 colorées, histoires…) ;
  figures N1 (aire3, volcomp, pythfig diag-face, triaire isocèle et parallélogramme ; pythrec non : règle du 30.11) ; 2e Collège : 4 formes montées
  au N2, 4 formes directes au N1. Planche controle/commentaires_12-12. Rapport archive/contenu_commentaires_12-12.md.
  À décider : figure pythrec N1 (contraire au 30.11), idiome sort-random (≈ 30 mélanges biaisés), √ exact gardé en 10e.

- **12.12 (session principale)** : « Creuser encore » FUSIONNÉ (master refusionné dans agent/app3, 8 conflits résolus ; sans durée
  affichée ; probleme_semaine, seance, interface, ecrans, fumee verts).
- **12.12 (session principale)** : lot 9 de visualisations FUSIONNÉ (allumettes, niveler, semblables, diagpave, patates, branche,
  membres ; patates : placement calculé, pastilles entières dans leur région, captures 5 couples). Rapport archive/app_visu9_10-12.md.
- **12.12 (enseignant) : lecture critique élargie le week-end** : 11e ch. 8–12 le 12.12 (suivi/lectures/2026-12-12_11e_ch*.md), 1re Collège
  ch. 1–10 le 13.12 à 8 h (cron ponctuel, une lecture à la fois) ; puis 10e et 9e quelques chapitres par jour. Tri : graves et
  récurrents d'abord (moteur). Rotation 11e remise au ch. 1 (relecture après corrections).
- **12.12 (enseignant)** : PAS de publication le 12.12 ; UNE seule le 13.12 au soir (tout ce qui est fusionné d'ici là).
- **12.12 matin (enseignant)** : 🔁 Changer gardé, la rotation fait le travail (format visualisation tiré d'office). Inventaire
  des fonctions cachées : les trois (Plus de défi, Me tester au bilan, Envoyer à un copain) AJOUTÉS au lot /app.
- **12.12 matin (enseignant)** : diamants de difficulté LAISSÉS affichés ; consolider la grille N1–N3 de notre côté, ajuster
  plus tard avec l'usage. Critère de réussite = diffusion naturelle depuis quelques groupes → qualité maximale à l'ouverture.
- **12.12 matin (session principale)** : agent/couverture FUSIONNÉE (correctif app.js « pas d'échange d'automatisme juste après la
  leçon » validé). Enseignant « tout ok » : litconv N3 garde interp-groupe / erreur / compare ; proba capture et roue-angle en
  « Combien… » validés ; liens de formes volcomp / 11GM1 validés ; lignes « en classe » exerçables → file des agents n° 0.
- **11.12 nuit (/contenu couverture, branche agent/couverture, non fusionnée)** : MUST 2 lignes ≥ 9 formes 11e 50 → 66/66,
  10e 78 → 82/82, 9e 57 → 59/59 ; grandmanq N3 : 3 vrais problèmes (accord 0 → 20 %). Planche controle/couverture_11-12.
  À décider : litconv N3 estimé N2, lignes 9e « en classe » exerçables. Rapport tools/archive/contenu_couverture_11-12.md.

- **11.12 soir, PUBLIÉ** (4b46f18, étiquette pub-2026-12-11-1923, suite complète verte). Remarques de l'enseignant sur la planche
  10e : repere longueur-lue au N1, grandmanq r-aire au N3 seul et tri-meme-aire au N2 (c39548f) ; planche 2e Collège pas encore vue.

### 13.12 soir, diagnostic des 5 pages rouges du N1 (session principale), à faire demain avant toute fusion
- Décision de l'enseignant : ≥ 3 formes au N1 (ref_matu.js et separation.js modifiés : `d === 1 ? 3 : 4`, techniques contrôlées aux N2–N3 seulement).
- corrige_valeur c12 (~70) : les N1 à choix numéroté de 1re (sys3, inter, ineq, ineq2, optim, f2trois, sysineq, morceaux, contrex) n'écrivent pas le numéro de la réponse dans le corrigé → ajouter « Réponse : (n) … ».
- corrige_valeur rouge : f2trois-1 corrigé, « \ne » hors formule.
- questions#qcm : ces 8 notions n'ont plus que 2 choix au QCM (N1 oui/non) → prendre le QCM au N2.
- enonces pas_a_pas_maches : contrex premier-n2n1 / premier-2n1 (« Calcule la valeur pour n = 40 » donne l'astuce).
- revues_eleves retours : bicarre-2-3 (piège « Et −7 ? » donne la solution), volcone-2-4 section-forme (indices génériques pyramide / boule / agrandissement) → indices propres.
- VALIDÉ par l enseignant (13.12, 20 h 50) : au plus 1 forme oui/non sur 3 au N1 de chaque notion (réussite au hasard 1 sur 2) ; remplacer les autres par une forme à nombre ou à équation, et ajouter un contrôle automatique.
- Après la règle « 3 formes au N1 » (20 h 24) : ref_matu ne garde qu'un échec, inter : forme « delta » de TECH jamais servie ; separation : 5e FR disque@2 = 5 formes mais 2 techniques seulement (N2), plus « 0 marqueurs de l'autre système » à lire.
- 21 h 45, enseignant : oui / non = forme RARE dans toute l'app (« favorise la réponse au bol »). Au N1 ≤ 1 sur 3 par notion, ailleurs le moins possible. Remplacer par une forme qui oblige au calcul décisif (« numéro de l'équation non vérifiée, 0 si toutes le sont », valeur qui tranche). Mesurer sur TOUS les niveaux, contrôle automatique (part maximale par notion).
- 21 h 50, enseignant : remplacements du oui / non validés ; plafond 10 % des tirages oui / non (par notion × niveau et global), contrôle automatique.
- 21 h 55, mesure oui / non > 10 % (tests/_ouinon10.html) : 36 couples notion × classe (droites 2nde 44 %, eqverif 4e FR 42 %, proptab 5e FR 32 %, thalesrec 27 %, pythrec 20 %…). Remplacements VALIDÉS : réciproques (Pythagore, Thalès, cercle de Thalès) → deux parties, a) valeur décisive, b) conclusion ; vérifier solution / point → calcul décisif (« numéro de l'équation non vérifiée, 0 si toutes », « que vaut f(4) ? ») ; reconnaître → 3–4 choix ou valeur qui tranche.
- 22 h 05 (session principale, non commité dans ce worktree) : corrigés des choix numérotés (« Réponse : (n) … », Engine.build), ≠ de f2trois, QCM sans choix à 2 options (qcm.js), pas à pas de contrex (l'élève cherche n), piège de bicarre, indice de volcone section-forme, inter « delta » toujours valide → corrige_valeur c12 et rouge, enonces, questions, revues_eleves VERTS. RESTE : separation 5e disque@2 (2 techniques ; old("disque", 2, ["disque-points"]) n'est pas servi en 5e, essai retiré), puis suite complète.
- 22 h 10, enseignant : résultats entiers — pas de souci au secondaire I ; problématique au secondaire II (technique) : y viser des non-entiers ; analyses toujours séparées Sec. I / Sec. II.
- 22 h 20, mesure résultats entiers N2–N3 séparée Sec. I / Sec. II (suivi/scans/2026-12-13_resultats_entiers_secI_secII.txt, sonde tests/_entiers.html d'app3) : Sec. II, 51 notions toujours entières. À corriger (technique) : 1re C eq1, eq2fact, eqirr, sys2, sys3, f2trois, fimg, modaff, morceaux, transf ; 2e C polydiv, polyexpr, absval, valint, homogrec ; 2nde FR fimg, ineq1, modaff, rac ; 1re FR derivregles, droitenorm, optimderiv, suitearith, inter. Entiers légitimes (laisser) : contrex, implication, ensembles, lectgraph, pythrec, sysprob, demoalg, tradalg, angles. Thèmes les plus plats : MATU M1C03 (0 %), M1C04 (3 %), M1C05 (9 %), M2C03–04 (≈ 5 %).
- 21 h 50 : inter « delta » (1re C, N2) jamais servi même par Engine.build (200 tirages) : old("inter", 2, ["delta"]) appelle GEN.inter(2), probablement déjà remplacé par la liste composée (add) → la forme brute n'est plus atteignable. À vérifier sur master (ref_matu y passait) avant de corriger ; m pair déjà posé dans ch1c_f2b.js.
- 22 h, enseignant : Sec. I pas « plat » non plus — fractions de temps à autre (résolution d'équations surtout ; erreur typique 9x = 17 → x = 9/17). Mesure eq1 (tests/_eq1inv.html d'app3) : 10e 6 % non entiers, 11e 10 %, 4e FR 42 %, 3e FR 15 % ; piège « fraction à l'envers » présent partout en CH, 22/50 en 4e FR, 11/18 en 3e FR. Proposé : Sec. I équations N1 entiers, N2 ≈ 1/5, N3 ≈ 1/3 ; piège « fraction à l'envers » systématique (contrôle auto) dès que la solution est fractionnaire.
- 22 h 05, VALIDÉ Sec. I : N1 entiers, N2 ≈ 1/4 non entiers, N3 ≥ 1/3 (plus si l'exercice n'est que technique) ; piège « fraction à l'envers » systématique.
- 22 h 15, VALIDÉ Sec. II : N1 ≈ 1/4 non entiers, N2 ≈ 1/3, N3 ≥ 1/2 (plus en technique pure) ; Sec. I inchangé (N1 entiers, N2 ≈ 1/4, N3 ≥ 1/3).
- 22 h 30 (session principale) : inter « delta » réécrit dans riche_1c.js (interDelta : l'élève calcule Δ, conclusion au corrigé ; l'ancienne forme 0/1/2 était rejetée comme triviale, 2/200 tirages) → 24/200 au N2. Formes N1 → N2 : part proportionnelle (10 % par forme, 30 % max, engine.js). disque 5e N2 : « rayons » reste rare (2/60) car six("disque", 3) rend souvent null en 5e (ok6) et l'aire prend 2/3 des tirages → ajouter une vraie forme N2 « rayon, diamètre, corde » de 5e (à faire).
### 13.12 soir, FAIT le soir même (f79d8a8, règle N3 + arrondi) : calcul tapé accepté (commentaires litconv-1-6map1c, perim-2-2wounk)
Décision de l'enseignant : « il ne faut pas accepter le calcul pour une question comme ça ». Cause : spec.final n'est posé
par Engine.finalize que si calcPermis === false (calculatrice interdite) ; « calculatrice permise » et « calcul tapé accepté »
sont confondus. Ampleur (sonde tests/_calcacc.html, 11 profils CH/FR, 6 tirages) : 4488 questions à valeur sur 8188 (55 %)
acceptent « 5·5^2 » comme réponse. Précision de l'enseignant (20 h 35) : « pas forcément, tout dépend de l'énoncé » → PAS de règle globale : décider selon la consigne (« Calcule », « Combien », « Quelle est la longueur » = résultat exigé ; « Écris le calcul / l'expression », valeur exacte, ordre de grandeur = calcul ou forme admise), règle par motif d'énoncé + exceptions par notion, tableau des cas montré à l'enseignant avant d'appliquer. 20 h 40 : « en réponse à un problème c'est ok de donner la chaîne de calculs » → problèmes (plusieurs étapes, typiquement N3 / problèmes en contexte) = chaîne de calculs acceptée ; application directe (perim-2 « périmètre 26, largeur 4, longueur ? », litconv-1) = résultat exigé ; automatismes (N1, « 5a² si a = 3 ») = résultat exigé, toujours. Trou vérifié (20 h 45) : format demandé « fraction irréductible » (spec.frac) sans final → 6/8 et 1/2+1/4 ACCEPTÉS (seul le décimal est refusé) ; avec final tout est bien refusé. Règle : un format demandé dans l énoncé est toujours exigé (frac ⇒ final), même si la calculatrice est permise. VALIDÉ par l enseignant (13.12, 20 h 50) : « format demandé toujours exigé ». Garder les écritures légitimes
(notation scientifique a·10^n pour sci/scicalc, puissance si spec.pow, √, π, fractions irréductibles), tests questions + suite.

### 13.12 soir, décision de l'enseignant : solutions non entières (équations, systèmes) — pour /contenu
Mesure (tests/_solsigne.html, 3556 solutions, N1–N3) : 54 % entiers > 0, 36 % négatives, 11 % non entières ; sys2 1–4 %,
sys3 0 %, eq1 0–5 % (CH), eq2/eq2fact ≈ 5 %. Décision : N1 entiers (automatisme) ; ≈ 1/4 de solutions fractionnaires ou
décimales au N2, ≈ 1/2 au N3, pour les équations et systèmes nus (eq1, eq2, eq2fact, sys2, sys3, eqfrac) ; problèmes en
contexte (sysprob…) : solutions entières OK (enseignant : « il y a eu la démarche de résolution avant ») ; 11e CO : N3 plafonné à ≈ 1/3 sauf si les sujets EVACOM disent autre chose
(vérifier, montrer à l'enseignant). Contrôle automatique : part de non-entiers par notion × niveau (seuils ci-dessus ± 10 points).

### 14.12 matin, /contenu : erreurs mathématiques des lecteurs critiques (synthèse section a) — FAIT
- 64 remarques : 60 corrigées dans les générateurs, 3 faux signaux (Visualise reduire, déjà affiché « aires différentes » ; homogrec, garde a ≠ −d ajoutée quand même ; a4 des classes 9/13/fr6/fr8/fr9), 1 hors champ (rendu « : » → b7). Détail : tools/archive/contenu_erreurs_maths_14-12.md.
- Classes de défauts : vérité calculée (egalesPuiss/egalesSci), pyramides impossibles (5 générateurs), décimaux tronqués écrits comme exacts → fraction exacte puis ≈ (NQ/NQa ; 10 générateurs, sonde tests/_maths_periodes.html : il ne reste que des périodes en \ldots).
- Pièges et indices réécrits selon l'erreur réelle (≈ 35), Retiens eq2fact, thalesrec et thales4e en toutes lettres ; oracle tvi de recalcul_frl étendu à « l'arrondi … au centième » (énoncé changé).
- Suite complète : 129 pages, vertes après correction de 2 régressions (qS dans croissexp, « 1.5 » dans automat) ; suisse/france/parcours r27 relancées vertes après la fusion app3.
- Décisions de l'enseignant (14.12) : énoncé tvi-3 « Donne l'arrondi de α au centième » VALIDÉ ; plafond de poids 9e + 5 Ko (tools/poids.md).

### 14.12 midi, session principale : corrections centrales des lectures (b6, b7) — FAIT (c55ad1d)
- « n'oublie aucun terme » seulement si la réponse = nombre recopié + 1 ou 2 autres nombres de l'énoncé (≤ 5 nombres) : 1'487 → 38 cas
  sur réponses quelconques (sonde tests/_pieges.html, non suivie, 8'112 questions). Règle centrale « pièges de même valeur retirés »
  ANNULÉE (bc35c3e : questions laissées sans piège, 5 pages en échec) → les 52 doublons (36 notions-niveaux, liste de la sonde :
  sinlaw-3, triaire-1, tvi-2, arith-1, lectgraph-1, modaff-3, probtot-2…) sont à corriger générateur par générateur. « : » (b7) : fait le matin (ca1cdb6).
- RESTE (générateurs) : pièges sans message car valeur intapable (densite-2 1,9e-174, croissexp-1, explogfn-2, suitegeom-1), progcalc-3, ratio-1.
- En cours : agent /contenu indices par forme (b4), worktree indices, branche agent/indices.
- 17.12 (/contenu N1, agent/contenu) : N1 jamais plus durs que le N2. FR8 pythrec N1 = un triangle (recBC, recSommet),
  FR9 gquot N1 = quotients justes (metDix) — les exemples signalés venaient de France, pas du 11e. rampe-sol en cm au mm près,
  triaire hauteur ≠ côté. 10e plafonnés (rac, decmul, decdiv, ordgr, vitesse, pctvar, pente ; sonde 15 → 17/34), recommandation
  appliquée sans réponse ; sci 11e N3 + problèmes du 10e annulé (morceau 10s absent du 11e). ref_co : ≥ 3 formes au N1. Poids 9e −16 o. Rapport archive/contenu_n1_17-12.md.
- 17.12 nuit (/entretien poids, agent/entretien, FUSIONNÉ) : POIDS 9e résorbé SANS plafond relevé : code mort retiré, −7,8 Ko gzip
  par classe : 49 leçons LESSONS_EXTRA (gen2.js, FINE de gen3.js) remplacées partout par LESSONS_V2 + 16 déclarations jamais référencées
  (app.js…). 9e 1'139,5 → 1'131,6 (plafond 1'138), 10e reste 14, 11e tous vus reste 18. Empreinte des sources identique (18 profils),
  suisse_ref / france_ref 0 changement, suite 129 pages verte. À DÉCIDER : anciennes versions servies au seul visiteur (question d'essai
  de l'accueil, ≈ 12–15 Ko gzip), 19 leçons actives mortes (≈ 6 Ko) : tools/archive/entretien_poids_17-12.md.

## Journal court : entrées archivées le 17.12 soir (/contenu figures 9e, ETAT sous 150 lignes)

- 17.12 nuit (/entretien leçons, agent/entretien ; reco appliquée en l'absence de l'enseignant, À SIGNALER) : 19 leçons actives mortes retirées
  (act_1c/9b/10b/ch11b/ch11c/eq1c/sys1c, remplacées partout par act_manip*.js) + 5 dessins inutilisés : −7,7 Ko gzip/classe (9e 1'128,0/1'138).
  41 scénarios, 8'127 valeurs de ACTIVE identiques ; refs 0 ; act_9b/act_10b/actives adaptées, aucun seuil touché ; suite 129 VERTE. archive/entretien_lecons_17-12.md.
- 17.12 nuit : agent/contenu N1 FUSIONNÉ ; suite complète 129 pages VERTE (poids compris) → master prêt pour la publication du 18.12. À décider (enseignant) : tools/archive/contenu_n1_17-12.md (6 points) et entretien_poids_17-12.md (3 points).

## Journal court archivé le 17.12 (après-midi, /contenu lecture 10e ch. 2)
- 17.12 nuit (/contenu, agent/contenu, recos 1-3-5 du rapport N1 APPLIQUÉES SANS RÉPONSE, à valider) : sci 11e N3 2 → 6 formes (4 problèmes
  de 10e déplacés du morceau 10s vers riche_11c.js paquet 10p, SCI_N3 ; 10e identique) ; decdiv 10e N1 sans « 7,2 ÷ 0,6 » ; ordgr 10e N1
  « produit-simple » (4 · 53). suisse_ref 3/1632 voulus, France 0 ; poids 9e +0, 10e +0,8, 11e +1,75 Ko ; suite 129 verte (explo hist-221 aléatoire, vert relancé).
  À décider : 9e ordgr N1 même défaut, niveaux plats ordgr N2 / decdiv N3 : tools/archive/contenu_sci11_17-12.md.

## Journal court archivé le 17.12 (nuit, /contenu figures 11e)
- 17.12 nuit (/contenu ordgr, agent/contenu ; recos 1-2 du rapport sci11 APPLIQUÉES SANS RÉPONSE, à valider) : 9e ordgr N1 sans produit / verifier
  (produit-simple « 4 · 53 », 4 formes), verifier au N2 et somme / difference hors du N2 ; 10e ordgr N2 sans achats ; 10e decdiv N3 sans complete
  ni inverse, + 3 problèmes en deux étapes (bouteilles-vente, prix-quantite, pas-km). suisse_ref 3/1632 voulus ; 9e 1'128 (reste 10) ; suite 129 VERTE.
  À décider : 10e ordgr N3 sans vrai problème (arrondir-dec au N3) : tools/archive/contenu_ordgr_17-12.md.
- 17.12 nuit : agent/contenu sci 11e FUSIONNÉ (4550967f ; 11e sci N3 2 → 6 formes, decdiv/ordgr N1 10e ; 11e +1,75 Ko) ; refs 0 écart, 9 pages vertes. /entretien leçons mortes en cours.
