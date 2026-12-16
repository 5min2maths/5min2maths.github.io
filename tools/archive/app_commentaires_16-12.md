# /app — commentaires de l'enseignant du 16.12 (profil 11e, mode auteur)

Branche `agent/app2`, partie de master b273328a. Un commit par point. Captures (non commitées) :
`tests/_shots/app/commentaires_16-12/`.

## 2. Questions après une séance « 🎬 Visualisation » (prioritaire, traité en premier)

Commentaire (page-le-film-a-l-envers, 13:37:37) : « des questions de multiplication des relatifs après la visualisation
tir à la corde ». Puis (session) : « la visualisation n'est pas encore stable, on reçoit des questions mélangées d'autres thèmes ».

**Causes** (deux défauts généraux) :
- `visuPlan` servait la notion entière (rel N1–N3) : l'animation n'en montre qu'une partie (tir à la corde = additions,
  film à l'envers = produits) ;
- en 11e, `visuPick` choisissait `rel` (notion de 9e reprise) parce qu'elle était « récente » (pri 2) : visualisation de 9e en 11e ;
- dans la séance, d'autres chemins pouvaient poser une autre notion ou une autre forme : remédiation (notion de base),
  allègement (`easeNext` : prérequis), entrelacement (retirage `mixHint`), « Refaire », « Trop facile » (niveau 4).

**Inventaire** : 139 paires visualisation du format × notion (toutes classes CH et FR) ; formes (ctx) de chaque niveau par
classe : `tests/_shots/app/commentaires_16-12/inventaire_visu.txt` et `inventaire_union.txt`. Classement à la main :
- **103 paires** : l'animation couvre la notion (ex. pyth, balance|eq1, factor, idrem, parabole…) : inchangées ;
- **33 paires partielles** : formes admises dans `VISU.SUITE` (src/visu.js), par ex. corde|rel = additions et soustractions,
  film|rel = produits, quotients et puissances, equilibre|diagr = moyennes, decoupe|aire1 = triangles, disque|disque = aires
  (pas les périmètres), unites|sci = conversions d'unités, archimede|volcone = boule, demi-boule, cône, pyrcube|volcone =
  pyramide et cône, paralleles|angles / inscrit|angles séparés, densite|gquot = masse volumique (pas le débit)… ;
- **3 paires sans aucune question conforme** : batons|angtri (inégalité triangulaire : aucune question), enclos|aire1
  (même périmètre : les questions sont des aires de triangles), archimede|vol (vol = prismes et cylindres) → la visualisation
  n'est plus proposée en séance pour ces notions (elle reste dans la leçon et le 🎬).
- Selon la classe, d'autres paires n'ont rien de conforme et sont écartées d'office (calcul `visuLevels`) : diviseurs|premiers
  en 2de FR, enclos|perim et decoupe|aire1 en 6e FR (formes sans ctx). Niveaux retenus par classe :
  `tests/_shots/app/commentaires_16-12/visu_niveaux.txt` (ex. corde|rel : N1–N2 en 10e, N1–N3 en 11e).

**Correctif** :
- `VISU.SUITE` (registre du premier écran, ≈ 2 Ko brut) : `"visu|notion": "ctx ctx-* ~mot"` ou `"- ctx…"` (toutes sauf) ou `""`.
- `Engine.visuFit(anim, id, q)` et `Engine.visuLevels(state, id, anim)` (niveaux avec au moins une forme conforme, graines 1–40,
  programme de la classe, mémorisés) ; `visuPick` écarte une visualisation sans niveau conforme ; `visuPlan` ne garde que ces
  niveaux (un seul niveau : deux questions).
- `visuPick` : notion d'une année antérieure (placeOf < classe) seulement si chapitre en classe (pri 0) ou ratée récemment (pri 1).
- `app.js` : dernier contrôle juste avant l'affichage (après entrelacement, Refaire, Trop facile…) : niveau ramené au plus proche
  des niveaux conformes, forme conforme (40 tirages, puis graines) ; plus de remédiation ni d'allègement vers une autre notion
  dans la séance Visualisation.
- Tirages hors séance Visualisation : inchangés (rien n'est lu hors de `session.visu`).

**Simulation** (ajoutée à `tests/visu_seance.html`, section 9) : 9e, 10e, 11e CH et 4e FR, 14 profils de travail chacun
(notions récentes, ratées, élève en grande difficulté), 4 séances de suite, chaque séance jouée jusqu'au bout avec réussites,
échecs, « Refaire » et « Trop facile » : **169 séances, 532 questions, 36 paires visu|notion : 0 question d'une autre notion,
0 question hors de ce que montre l'animation** (stable sur 3 passages). Avant le dernier contrôle déplacé en fin de chaîne,
la simulation trouvait encore 2 à 3 questions hors sujet par passage (retirage de l'entrelacement, « Refaire ») : c'était
le chemin des « questions mélangées ». Contrôles ajoutés aussi : rel en 11e récente → pas de visualisation ; ratée hier → corde.

## 1. Tir à la corde : résultat final (page-relatifs-le-tir-a-la-corde, 13:36:38)

« Faire apparaître le résultat final à droite en plus gros, par exemple +2 en vert. » Résultat signé (+2, −5, 0) juste à
droite du calcul, deux fois plus grand, vert si positif, rouge si négatif, encre pour 0 ; phrase finale signée aussi.
Captures : `avant_corde_pos_360.png`, `apres_corde_pos_360.png`, `apres_corde_neg_360.png`, `apres_corde_zero_360.png`.
**Même défaut ailleurs** : 142 résultats `vz-v` dans src/visu.js, tous en gras taille normale. Corrigé aussi (évident, même
leçon rel) : le film à l'envers (`apres_film_360.png`, « = +6 m » grand et vert). Les autres (pourcentages successifs, rubans,
cent carrés, etc.) : résultat moins central ou pas signé ; **à décider** : une règle commune `.vz-res` pour toutes les
visualisations de calcul (je n'ai pas généralisé sans voir chaque écran).

## 3. Accueil sur ordinateur (page-accueil, 13:35:42)

Le 13.12 (f4bd5a5e, « accueil centré et agrandi sur grand écran »), une marge `clamp(18px, 50vh − 270px, 220px)` sous l'en-tête
descendait le contenu. Retirée : l'accueil repart en haut ; **les tailles agrandies du 13.12 sont gardées** (bouton, cases).
Téléphone et tablette inchangés. Contrôle ajouté dans `tests/ecrans.html` (ordinateur : écart en-tête → contenu ≤ 40 px).
Captures : `avant_accueil/1280x800_accueil.png`, `apres_accueil/1280x800_accueil.png`, `apres_accueil/390x844_accueil.png`,
`apres_accueil/360x640_accueil.png`. **À décider** : garder les tailles agrandies ou revenir aussi aux tailles d'avant le 13.12.

## 4. Archimède : h = r (page-archimede-cone-demi-boule-cylindre, 13:34:05)

Phrase-titre « Même rayon r et, cas particulier, une hauteur h égale au rayon : h = r » ; sur la figure « h = r » (au lieu de
« r ») le long du cylindre ; bilan « Ici h = r : cylindre πr² · h = πr³ ; cône ⅓ πr² · h = ⅓ πr³ » ; encadré doré
« À retenir, pour toute hauteur h : cylindre V = πr²h, cône V = ⅓ πr²h ; les πr³ ne valent que parce qu'ici h = r ; la boule
n'a pas de hauteur à choisir : ⁴⁄₃ πr³ ». La leçon volcone (act_ch11b) donne déjà les formules générales (exemple r = 3, h = 4) :
rien qui suggère « cône = ⅓ πr³ ». Captures : `avant_archimede_360.png`, `apres_archimede_360.png`, `apres_archimede_zoom.png`
(aucun chevauchement ; les « r » du dessus du cylindre et de la demi-boule, inchangés, sont un peu serrés sur l'eau).

## 5. Valeur substituée en surbrillance (lecon-valnum, 13:28:41)

Classe `.sub-val` (rouge #b3000c sur jaune #ffe866, contraste ≈ 7,6:1, aussi en thème sombre) autour de la valeur mise à la
place de la lettre : valnum (2 · (1)² − 3 · (1)), et la même chose dans **eqverif** (balance : 2 · 6 + 5), **litelab**
(machines : 3 · 2 + 5), **eq2fact** (x² = (1)², 3 · (1)) et **eq2** ((x − 2)(x + 5)). Ampleur : 5 leçons de substitution
trouvées (recherche des « (${nb(x)}) » et par(x) dans src/act_*.js). Pas touché : la visualisation « produit nul » (figure).
Planche : `apres_substitution_planche.png` (+ `avant_valnum_360.png`, `avant_eqverif_360.png`, `avant_litelab_360.png`).
Contrôles ajoutés : tests/actives_11.html (valnum, litelab), tests/act_10b.html (eqverif).

## Tests

visu_seance (58 ok), visu, visu_plein, ecrans, actives_11, act_10b, actives, poids, entete_360, seance : voir ETAT.
`seance#remed` : instable connu (vert seul, 2 fois sur 2).

## Décisions pour l'enseignant

1. Table VISU.SUITE (33 paires partielles, 3 paires retirées de la séance) : à relire si une paire vous paraît mal classée
   (ex. trains|sysprob et systeme|sysprob laissées « toute la notion »).
2. Notions reprises (rel, prio… en 10e–11e) : visualisation seulement si ratées ou en classe (option recommandée appliquée).
3. Résultat final grand et coloré : généraliser à toutes les visualisations de calcul (règle commune) ?
4. Accueil ordinateur : tailles agrandies du 13.12 gardées, seule la descente retirée : OK ?
