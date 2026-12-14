# /entretien — indicateurs de robustesse (14.12.2026 soir, branche agent/robustesse)

Demande de l'enseignant : « un indicateur de robustesse de l'app », plus deux compléments du soir : afficher la couverture
de chaque taux et tenir un registre des trous, et un 2e indicateur SÉPARÉ pour l'adéquation aux règles de niveau.

## Limite (en tête de l'outil, ici et dans le point)

Les indicateurs ne voient QUE ce que les contrôles automatiques et les lecteurs critiques détectent. Mesuré : erreurs
mécaniques, textes et formules cassés, figures, aides (pièges, indices), signalements des lecteurs. PAS mesuré :
exactitude indépendante des réponses (MUST 4), niveau et difficulté réels, ambiguïté des énoncés, lisibilité, pédagogie.
Registre des trous : `suivi/robustesse/trous.md` (local) ; 6 premières entrées du 14.12 (multdiv-3, repere3d-1, ensco-3 /
angtype-3, reduire-3, divcrit-4, refus de format sans fin), chacune avec l'idée de contrôle automatique.

## Ce qui est fait

- `tools/robustesse.py` : assemble les mesures EXISTANTES (rien de réinventé) + une sonde par tirages.
  - `python3 tools/robustesse.py` : mesure complète (≈ 1 min 30 : sonde + réseau), tableau, historique ;
  - `--point` : 2 lignes (lit `suivi/robustesse/derniere.json`, ne relance rien) ;
  - `--sans-sonde`, `--sans-reseau`, `--sans-historique`, `--nuit`, `--n 30`.
- `tests/robustesse_sonde.js` (suivi dans le dépôt) : la sonde ; la page `tests/_robustesse.html` est GÉNÉRÉE à chaque
  mesure d'après la liste JS de build.py (tous les fichiers : pas de page à liste incomplète), non suivie, hors suite.
- Branchements : `tools/must.py` (section 4. Réponses de `suivi/must.md` ; pas en `--court`, pour ne pas doubler le point) ;
  `Calendrier/stats_5min2maths.py` (section 5min2maths du point, après le robot : subprocess `--point`, timeout 20 s,
  silencieux en cas d'erreur ; actif dès que robustesse.py est sur master) ; `tools/tests_nuit.sh` : mesure `--nuit` après la
  suite de 5 h (jamais bloquante ; journal `suivi/robustesse/nuit.log`). Crontab non touchée.
- Sorties (locales, `suivi/robustesse/`) : `derniere.json`, `sonde_derniere.json`, `sonde_AAAA-MM-JJ.json`,
  `historique.tsv` (append-only, une ligne par jour et par classe : la 1re mesure complète du jour), `trous.md`.

## Indicateur 1 : défauts pour 1'000 questions tirées

Poids : réponse fausse 10, blocage 5, énoncé cassé 2, figure fausse 2, aide inutile 1, signalé 1. Chaque source donne
un taux pour 1'000 questions de SA mesure ; les taux s'additionnent par catégorie.

| source | quoi | dénominateur | fraîcheur |
|---|---|---|---|
| robot (`suivi/robot/dernier.json`) | réponse juste refusée → RF ; erreur JS, exception, écran figé/sans issue, robot bloqué, question répétée → blocage ; formule/texte cassé, valeur triviale, débordement → énoncé ; figure : … → figure | questions jouées + balayées de la classe | ≤ 48 h |
| sonde (`tests/robustesse_sonde.js`) | réponse attendue non finie → RF ; exception, tirage vide, pas à pas dont « Résultat » ≠ réponse → blocage ; piège vide, en double, égal à la réponse, non fini, indice (construit sur le tirage) qui contient la réponse → aide | tirages (notions de l'année × N1–N3 × 30 graines, profil réel) | du jour |
| lectures critiques (`suivi/lectures/`) | remarques GRAVES → signalé | ≈ 7 questions lues par notion (2 par niveau + défi), dernière lecture de chaque chapitre sur 7 jours | 7 jours |
| hors taux | commentaires non traités (nombre seulement, clé jamais affichée), réponses approchées non vérifiées du robot, tests de la nuit, erreurs JS des testeurs (7 j) | — | — |

Commentaires hors taux : pas de dénominateur honnête (ils viennent surtout des appareils de l'auteur) ; affichés à côté.
La sonde ne double pas le robot (textes cassés, triviales, figures restent au robot).

### Première mesure de référence (14.12, 20 h 40)

| classe | pondéré | dont auto | rép. fausse | blocage | énoncé | figure | aide | signalé | comm. |
|---|---|---|---|---|---|---|---|---|---|
| 11e | 72,5 | 1,1 | 0 | 0 | 0 | 0 | 1,11 | 71,43 | 0 |
| 10e | 97,4 | 11,7 | 0 | 0 | 0 | 4,91 | 1,85 | 85,71 | 0 |
| 9e | 96,2 | 20,4 | 0 | 0 | 3,29 | 6,59 | 0,68 | 75,80 | 0 |
| 1re C | 63,6 | 12,9 | 0 | 0 | 1,14 | 1,14 | 8,33 | 50,75 | 9 |
| 2e C | 106,1 | 5,7 | 0 | 0 | 0 | 0 | 5,71 | 100,39 | 0 |
| France (au mieux) | 122,6 | 13,4 | 0 | 0 | 2,51 | 0 | 8,38 | 109,24 | 0 |

Robot 14.12 (≈ 600–1'000 questions par classe), sonde 3'330–6'840 tirages par classe (France 16'470), lectures du 14.12
(lecture de nuit de tous les chapitres, sur master : les corrections du soir n'y sont pas). Tests de la nuit OK 128 pages ;
erreurs JS des testeurs (7 j) : 0.

Lecture : le taux pondéré est dominé par les signalements des lecteurs (50–110 graves pour 1'000 questions lues, dont
beaucoup de G6 « la leçon ne prépare pas la forme », au niveau du chapitre plutôt que de la question). La colonne « dont
auto » (robot + sonde) est la plus stable d'un jour à l'autre ; c'est elle qu'il faut suivre pour la machinerie.
Réponses fausses : 0 partout, mais seulement au sens « le robot voit sa réponse calculée refusée » ou « réponse non finie » :
ce n'est PAS une vérification de l'exactitude (voir plus bas).
Aide inutile : surtout des PIÈGES EN DOUBLE (deux messages pour la même valeur : le second ne s'affiche jamais) — arith N1
(9e–10e), angtri N3 (1re C), affine N1 (France), ucomp N2, trigfn, recip. À trier par /contenu (pas touché ici).

## Indicateur 2 : règles de niveau (séparé)

Score = moyenne simple des composantes MESURÉES (chacune en % conforme). Pondération égale, documentée ; les composantes
à 100 % (niveau servi, oui/non) tirent le score vers le haut : lire le détail.

| classe | score | grille N1–N3 (sonde) | N1 automatisme | ≥ 3 vrais N3 | formes 3/4/4 | oui/non N1 ≤ 1/3 | non entières | niveau servi |
|---|---|---|---|---|---|---|---|---|
| 11e | 85 % | 12/30 | 251/347 (72 %) | 30/30 | 174/180 | 60/60 | n.m. | 100 % |
| 10e | 83 % | 12/34 | 285/364 (78 %) | n.m. | 179/180 | 60/60 | n.m. | 100 % |
| 9e | 81 % | 10/49 | 248/301 (82 %) | n.m. | 147/147 | 49/49 | n.m. | 100 % |
| 1re C | 79 % | 13/42 | 264/380 (69 %) | 32/42 | 228/228 | 73/76 | n.m. | 100 % |
| 2e C | 80 % | 8/34 | 127/167 (76 %) | n.m. | 110/111 | 37/37 | n.m. | 100 % |
| France | 76 % | 13/100 | 801/1109 (72 %) | n.m. | 525/549 | 182/183 | n.m. | 100 % |

- N1 automatisme : mêmes critères que tests/difficulte.html (étapes ≥ 3, > 160 car., parties, puis, erreur, calculatrice,
  arrondi), mesurés par la sonde sur TOUTES les classes (le contrôle de la suite ne couvre que FR7–9, CH11–12).
- ≥ 3 vrais N3 : tools/must.py (attributs), seulement pour les classes aux attributs relus (11e, 1re C).
- Solutions non entières : « non mesuré » tant que le contrôle de agent/niveaux n'est pas sur master. Contrat proposé :
  `suivi/niveaux/non_entieres.json` = {"CH11": [notion×niveau conformes, total], …} ; robustesse.py le lit tel quel.
- Formes : observées sur 30 tirages (borne basse du nombre réel de formes).
- Non mesuré : niveau par rapport au plan d'études (planches de l'enseignant, lectures).

## Pour mesurer les « réponses fausses » proprement (MUST 4)

Aujourd'hui, « réponse fausse » = le robot tape la réponse que l'app attend et se la voit refuser, ou une réponse non finie :
une erreur du générateur cohérente avec elle-même (réponse attendue fausse ET acceptée) passe inaperçue. Il faut un
RECALCUL INDÉPENDANT : pour chaque forme, un oracle qui recalcule la réponse à partir des DONNÉES de l'énoncé (pas du
code du générateur) — tests/recalc_oracles.js et tests/corrige_valeur.js en sont l'amorce. Étapes : (1) exposer les
données du tirage (q.data) dans les générateurs, ou les relire dans l'énoncé ; (2) un oracle par forme, en commençant
par 11C05 et les classes du MUST ; (3) brancher le taux d'écart oracle / app dans la sonde (catégorie « réponse fausse »,
poids 10) avec la couverture (formes avec oracle / formes) affichée à côté ; tant que la couverture est faible, le dire.

## Observations en passant (non corrigées, pas de modification de src/)

- Pièges en double (voir plus haut) : ≈ 230 tirages sur ≈ 42'000 (pièges en double surtout), classe de défaut à traiter par /contenu.
- Indices : un seul cas « l'indice contient la réponse » après filtrage (utemps-2 : indice générique « 1 h 30 min ») ;
  la 1re version du contrôle (tout nombre ≥ 2) donnait surtout des faux positifs (indices génériques « de 5 à 9 »).
- CH11 prio, graine 3 : N1 et N2 servent la même question (ctx « rel ») ; à regarder par /contenu.

## À décider par l'enseignant

- Garder le taux pondéré total (dominé par les lectures) comme chiffre principal, ou mettre « dont auto » en tête ?
- Commentaires non traités hors taux (proposé) ou dans « signalé » avec un dénominateur conventionnel ?

## Tests

Pas de modification de src/ ni des pages de la suite. `python3 tools/test_nom.py` vert ; py_compile ; `bash -n tools/tests_nuit.sh` ;
must.py --court exécuté (avec suivi/ du dépôt principal) ; robustesse.py complet, --point, --sans-sonde exécutés.
