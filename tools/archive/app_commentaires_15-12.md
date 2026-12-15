# /app commentaires de l'auteur du 15.12 — grands thèmes et libellés propres à la classe

Branche `agent/app3` (worktree `../5min2maths-wt/app3`), depuis master c41f23c7. Captures 360 × 640 avant / après :
`tests/_shots/app/commentaires_15-12/` (page de capture locale `tests/_app3_cap.html`, non suivie).

## 1. « Ma progression » rangée par grands thèmes

- Thèmes repliables (`details.pg-th`), chapitres repliables dedans (`details.pg-ch`, sans cadre, séparés par un trait).
  Seul le thème du chapitre en cours est ouvert (sinon celui du premier chapitre travaillé, règle d'avant) ; résumé du
  thème : barre, « N chapitres · x / y consolidés ». Thème d'un seul chapitre : le chapitre s'ouvre avec le thème (un geste).
- Thème d'un chapitre (`chTheme`, src/app.js) = domaine majoritaire des codes officiels de ses « Je sais… » (maquette
  jsSpec ; égalité : le premier code) :
  - **CO 9e–11e** : 5 domaines du PER par le préfixe du code (NO, GM, FA, ES, DO), dans cet ordre.
    « 3D : espace, grandeurs et mesures » : Espace en 9e (3 codes ES contre 1 GM), Grandeurs et mesures en 10e et 11e
    (majorité GM). Pythagore et Thalès : Grandeurs et mesures (codes GM).
  - **Collège** : thèmes du référentiel, « Algèbre » et « Fonctions » réunis en **« Algèbre et fonctions »** (« Degrés 0
    et 1 » est à égalité AL / FO, « Degré 2 » majoritairement FO : séparés, c'était bancal). 1re : chapitres sans code
    (Nombres, Ensembles, Argumenter) → **« Nombres et raisonnement »** (mot nouveau, à valider). 2e : Géométrie (équations
    cartésiennes, trigonométrie, géométrie vectorielle) et Algèbre et fonctions.
  - **France** : domaines du programme (REF_FR) ; les automatismes ne votent pas, sauf chapitre « Automatismes… »
    (thème « Automatismes ») ; 2nde « Triangles : Pythagore, Thalès » (codes AU seulement) → Géométrie (thème des notions).
    4e : « Théorème de Pythagore » tombe dans Nombres et calculs (5 codes NC racines / carrés contre 2 EG) : fidèle aux
    codes, discutable.
  - **Pas de regroupement** (liste gardée) : MP (un thème = un semestre = un chapitre) et toute classe de moins de 8
    chapitres (Collège 3e–4e : 5 à 7 chapitres, presque un domaine par chapitre).
- Titres de chapitre sans numéro (`chNu`, défini à l'identique de la modification non commitée du worktree `correctifs`,
  même endroit, pour limiter les conflits).

## 2. « Ça ressemble à quoi en classe »

Mêmes thèmes, mêmes chapitres (cartes avec exemple) dans chaque thème. Thème replié : sa ligne liste ses chapitres en
petit (on reconnaît son chapitre sans ouvrir). Seul le thème du chapitre actuel est ouvert ; sans chapitre en cours,
tout est replié (5 lignes à 360 px au lieu de ≈ 12 cartes avec exercice). Texte : « Ouvre le grand thème, puis touche ton
chapitre en classe ». Chapitres des années précédentes : repliés à part, comme avant.

## 3. Libellé général d'une notion à la place du libellé de la classe

- Cause du cas signalé (« Se repérer dans le plan » sur une question de fonctions de 11e, étiquette et bilan) : la version
  **publiée est celle du 11.12** ; `nLabel` lit le libellé propre à la classe (TXT_CO) depuis le 12.12 seulement. En
  source, étiquette et bilan affichent déjà « Points et courbes d'une fonction » (vérifié).
- Règle unique `nLabelP(profil, id)` (src/engine.js) : TXT_CO, puis labelG / labelFR (France), puis libellé général ;
  utilisée par Engine.catalog, nLabel, et désormais aussi : Problèmes à creuser (digMore), Ma semaine (repli sans COMPS),
  page parents (Parents.label), compsOf (repli), démonstration de l'accueil et des présentations (étiquette « Essaie · … »).
- Contrôle automatique : `tests/chapitre_classe.html#section=libelles` — pour chaque classe et chaque notion à libellé
  propre (5 : classes 10, 11, 12), nLabel, catalogue, parents, étiquette de la question, bilan de séance et Problèmes à
  creuser ne montrent jamais le libellé général.

## Tests

- Nouvelles sections `themes` (9e, 10e, 11e, 1re Collège, 4e et 2nde FR ; MP 1re et Collège 3e en liste) et `libelles`
  dans tests/chapitre_classe.html.
- Adaptés (15.12, commentés) : chapitre_classe#progression (chapitre visible = ouvert dans un thème ouvert, titre sans
  numéro), entete_360 (thèmes dépliés), comps_cycle (chapitres dans les thèmes), defis9 et badges-screen (cartes par
  data-i : l'ordre du DOM suit les thèmes).

## À décider (enseignant)

1. « Nombres et raisonnement » (1re Collège, chapitres sans code) et « Algèbre et fonctions » (Collège) : noms à valider.
2. 3D en 9e sous Espace, en 10e–11e sous Grandeurs et mesures (majorité des codes) : garder, ou forcer un seul thème ?
3. France 4e : Pythagore sous Nombres et calculs (codes) : forcer Espace et géométrie ?
4. Fusion : conflits probables avec les modifications non commitées du worktree `correctifs` (mêmes lignes : titre des
   chapitres de Ma progression et des cartes « en classe ») ; garder la version de cette branche (elle contient chNu).

# File de nuit (décisions de l'enseignant du 15.12 au soir) — branche agent/app2

Un commit par point, au-dessus du commit des grands thèmes (07b5ae49, branche agent/app3).

## (c) « Leçon » en tête de séance — d879fe2f

Le bandeau de la leçon de début de séance dit « Nouvelle notion » (première rencontre) ou « Leçon » ; « Rappel de cours »
reste réservé au rappel ouvert depuis une question. tests/court.html et tests/revues_eleves.html adaptés.

## (b) Une seule carte « Ma semaine » — 79eff289

« Ma semaine » (Mon butin) contient : jours actifs et hausses de la semaine, puis la ligne « 📅 Semaine dernière »
(N jours · M questions + message de régularité, toute la semaine), puis « 📈 Mon niveau » (titre, Mathélo, courbe,
explication ; id `mon-niveau` gardé pour le lien « Ton niveau monte ! » du bilan). Plus de carte « Ta semaine dernière »
sur l'accueil ni de carte « Mon niveau » séparée. Rien de perdu (même contenu). Test : tests/interface.html section 4.

## (d) Format Mixte par défaut — fc81e4a1

src/engine.js : WEEK = { mixte 5, défi 1, auto 1, appli 1, révision 1, visu 1 } (avant : mixte 1, défi/auto/appli/
révision 2… selon la table d'avant, commentée) ; pénalité « même format que la veille » réduite à 1 pour Mixte (3 sinon).
Mesure : 4 classes (9e, 11e, 1re Collège, 4e FR) × 5 graines × 28 jours = 560 séances simulées.

| Format | Avant | Après |
|---|---|---|
| ⚖️ Mixte | 11 % | **52 %** |
| Défi | 24 % | 8 % |
| Automatismes | 23 % | 8 % |
| Révision | 21 % | 16 % |
| Application | 11 % | 8 % |
| Visualisation | 11 % | 8 % |

(Essai intermédiaire mixte 4 : 43 %.) Conséquence : une séance d'un nouvel élève s'ouvre souvent sur une leçon ;
tests/seance.html#filon passe désormais la leçon avant la première question.
Ajustements liés : bonus « 🎬 Visualisation » au début d'un chapitre en classe porté de 1,5 à 4,2 (sinon Mixte l'écrasait :
la visualisation du nouveau chapitre reste souvent en tête la première semaine, comme décidé le 12.12) ; tests/test.html
(Mixte 5 à 10 jours sur 14, au moins 4 formats, seul Mixte peut revenir le lendemain), tests/fumee.html et
tests/enonces.html (séance qui s'ouvre sur une « Leçon »).

## (a) Badges fondus dans les minéraux — 8eabe564

- Chaque minéral se forme **facette par facette** (◆ gagnée, ◇ à venir, sous la pierre ; la pierre « pousse » depuis le
  bas, en couleur, à mesure des facettes). La dernière facette = la règle du minéral (pierre trouvée).
- Petits badges → premières facettes des minéraux communs : Fluorite (Premier pas, Filon de 3 jours, Semaine, puis
  record de filon 7), Calcite (5 compétences, notion, 5 puis 10 notions maîtrisées, Expert), Quartz (Lecteur, Compris,
  notions retenues 1 puis 3), Pyrite (Réessayer, Difficulté 3, Remonter la pente, problèmes de la semaine 1 puis 3),
  Turquoise (Testeur, trésors 10/20/30), Azurite (Mois, Rentrée, 5 semaines à 3 jours, 50 séances). Autres minéraux :
  facettes au quart, à la moitié, aux trois quarts de leur compteur.
- **Jamais perdue** : facette notée avec sa date dans `state.mineraux.fac` et jamais retirée ; filon = meilleur record.
  Sauvegardes existantes : au chargement, les badges déjà gagnés allument leurs facettes (test H de tests/mineraux.html,
  y compris par le code de sauvegarde). Clés m2m-* inchangées.
- Badges de thème → **géodes** : « Mes géodes » dans la vitrine, une par grand thème (mêmes thèmes que Ma progression) ;
  un cristal par chapitre dont toutes les notions ouvertes sont maîtrisées ; tous ses chapitres → la géode s'ouvre.
- Plus de section « Mes badges » dans Ma progression, plus de carte « Nouveau badge » ni de point sur Mon butin ;
  aucune notification de facette (silencieux, visible dans la vitrine), ni hasard ni monnaie.
- Textes : « badges » → « minéraux » (réglages, confidentialité, mentions, sauvegarde, restauration).
- Poids : 11e tous chapitres 1'495 Ko gzip (plafond 1'496) ; le gros du code est dans le paquet x (vitrine).

## Planche 360 px (tests/_shots/app/commentaires_15-12/, worktree app2)

apres_sem_11e_360.png (Ma semaine fusionnée), apres_vit_11e_360.png (vitrine : facettes + Mes géodes),
apres_vitrine_11e.png, apres_vitrine_11e_geodes.png.

## À décider (file de nuit)

5. Carte de la mine : pas encore dans l'app (seulement la maquette v5) ; les géodes sont dans la vitrine en attendant.
6. Facettes « Remonter la pente » (Pyrite) et « Réessayer » : récompensent une erreur suivie d'une réussite ; conflit
   possible avec la règle du 06.12 (« rien ne récompense l'erreur volontaire ») : garder ou remplacer ?
7. Mixte à 52 % : la cible convient-elle (réglage WEEK.mixte : 4 → 43 %, 5 → 52 %) ?

## (e) Présentations parents / enseignants

Commencé puis RETIRÉ sur demande du coordinateur (la session principale le fait elle-même) : aucun commit sur
src/presente.js ni src/parents.js dans cette file. Attention : le commit des grands thèmes (07b5ae49) touche déjà ces deux
fichiers (libellé propre à la classe : `pzLab` dans presente.js, `Parents.label` dans parents.js, une ligne chacun).

## État à l'arrêt (15.12, 22 h 25, arrêt demandé par l'enseignant)

- FAIT et commité sur agent/app2 : grands thèmes + libellés (07b5ae49), (c) Leçon, (b) Ma semaine, (d) Mixte, (a) cristal / géodes ; (e) retiré (session principale).
- Suite complète du 21 h 55 : 5 pages en échec (fumee, enonces, test, visu_seance : effets du Mixte et de « Leçon » ; separation : (e), retiré) ; toutes corrigées et revérifiées page par page ; 2e suite complète interrompue par l'arrêt : à relancer avant fusion.
- Reste de la file : rien ; décisions 1 à 7 ci-dessus pour l'enseignant ; poids 11e 1'495 Ko (plafond 1'496, attention avec /contenu).
