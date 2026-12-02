# /contenu 02.12 — sujet blanc d'évaluation bilan de 11e refait (trois niveaux, niveau réel)

Branche `agent/contenu`. Commentaires de l'auteur du 01.12 : « Pas plusieurs niveaux de difficulté comme pour une
évaluation ordinaire ? » ; « c'est pas tout à fait le niveau attendu […] une bonne préparation basique mais pas
suffisamment poussée ». Décision du 01.12 : 3 niveaux de difficulté croissante ; format gardé (95 min, partie 1 sans
calculatrice 50 min, partie 2 avec 45 min) ; aucune mention de l'épreuve cantonale.

## 1. Analyse des épreuves 2018 → 2025

Sources déposées le 01.12 (`~/DATA/Enseignement/Sources/Officiel/Livres Cycle/EVACOM/<dossier 2018-2025>/`, lues
avec pdftotext ; 2023 : formules en images, reconstituées par les critères). Synthèse dans `tools/evacom.md`
(format, barème et critères, thèmes par partie, niveau réel), sans recopier les énoncés. En bref :
- 50 à 70 points, 10 à 14 questions ; partie 1 ≈ 30 pts de technique avec pièges (racines mêlées aux fractions,
  identités à coefficients fractionnaires, factorisations en deux étapes) et un problème final (figure + équation,
  π = 3, programme de calcul) ; partie 2 ≈ 25 pts dont 2 à 3 problèmes de solides à 4 à 7 points (problèmes inverses,
  Pythagore dans l'espace, valeur exacte puis arrondi, pourcentages de remplissage, débordement).
- Critères : un point par étape (formule, calcul intermédiaire, réponse « juste, équivalente ou cohérente ») ;
  réponse sans justification = 0 ; écriture mathématique 2 pts et arrondis intermédiaires 1 pt pour toute l'épreuve.

## 2. Nouveau sujet (`src/riche_11c.js`, section « Parcours EVACOM »)

14 emplacements (un par thème), 7 par partie, chacun avec son niveau : partie 1 = ★ calculs, ★ développer, ★★
factoriser, ★★ racines / notation scientifique, ★★ vérifier / identités / formules / 2e degré, ★★★ problème
littéral, ★★★ preuves ; partie 2 = ★ équations, ★ Pythagore, ★★ grandeurs, ★★ mise en équation, ★★ Thalès /
agrandissement, ★★★ solides composés, ★★★ volumes. 63 formes (3 à 6 par emplacement), 41 nouvelles :
- racines mêlées aux fractions (√a·√b, √a : √b, ∛ d'une fraction, (a√b + c)(a√b − c), 0,d̄, √(a² + b²) / (√a² + √b²)) ;
- développer à deux variables, coefficients fractionnaires, puissances de monômes ; factoriser en deux étapes,
  trinômes avec mise en évidence, x² − (2p/q)x + p²/q², bicarré, a²/b² y² − c² ;
- extraire (√(2⁴·c·m²), √n·√n·√c), compléter √N = …√c et k∛… = ∛M, encadrer au dixième, intrus, notation
  scientifique sans calculatrice ;
- « −3 est-il solution ? » (degré 3) + compléter un carré, identités à trous, formules avec racines ;
- problèmes : bordure, rectangle qui est un carré (aire en x²), piscine avec π = 3, cône-pyramide (côté doublé →
  hauteur ÷ 4) ; preuves : programme de calcul (traduire, inverser, expliquer), périmètre multiple de m, (n + k)² −
  (n − k)², (n − k)(n + k) + k² = n² ;
- équation où les x² s'éliminent, équation à dénominateurs r et 2r ; Pythagore : réciproque / contraposée nommées,
  côtés en racines, triangle avec hauteur, poteau vérifié au laser ;
- losange (dam², dm → m, côté par Pythagore), notation scientifique en contexte (pièces, riz, gouttes), unités et
  conversions ; mise en équation « il lui manque » (genre accordé), nombre et son carré ;
- tente cube + pyramide (arête par racine cubique, apothème, tissu), tente pavé + pyramide (arête du toit par la
  demi-diagonale), sablier (valeur exacte, ⅓ du cylindre, sable = réduction k³), crayon (longueur du cylindre à partir du
  volume total) ; bac et boule (débordement), verre conique rempli à une fraction (capacité, diamètre, hauteur de l'eau
  = h·∛f), boule et cylindre (p % de moins), puits (capacité, profondeur, temps de pompage), coupe de dessert.

Écrans : repère ★ / ★★ / ★★★ (titre de niveau à chaque changement, étoiles sur chaque question) dans le sujet, le
corrigé (même ordre) et le bilan (score par niveau, conseil : « commence par les ★ » ou « vise les ★★ »). Consignes :
une ligne sur les niveaux, « une réponse sans justification ne vaut rien ». Version du sujet (`EVACOM.V = 2`) : un
sujet enregistré avant le 02.12 est remplacé, l'historique reste. Retirés : QCM « mets une croix », nommer des solides
(repris dans « La tente de fête »), devises, calcul à la calculatrice seule, échelle contre un mur, diagonale du pavé (« ranger des nombres » reste).

## 3. Vérification

- Chaque forme porte des contrôles `chk` (égalités TeX évaluées en des points tirés, formules isolées réinjectées,
  encadrements) : 4'298 contrôles sur 30 graines × 63 formes, 0 faux (`tests/seance.html#section=evacom`, enrichie :
  niveaux croissants par partie, repères affichés, corrigé dans le même ordre, bilan par niveau, pas de mention
  cantonale, ancien sujet remplacé).
- Relecture de 2 tirages par forme (sonde non commitée `tests/_evc_dbg.html#dump`) : corrigés refaits à la main,
  vraisemblance (pyramide de 60 cm sur 2 cm de base écartée, « 1(x − 3) », « l'aire de le bassin », dénominateurs
  63 sans calculatrice, « places de concert … tous », 5 = 5 dans la mise en équation : corrigés).

## 4. Deux autres commentaires

- fracops-4-7a290r (11e, « énoncé pas clair ») : défi « A et B » de `src/ch11_no2.js` : fractions en formules, A et B
  posés, une consigne par case.
- cur-magie-8mu (4e Collège, « énoncé pas super clair ») : « Le tour de magie » de `src/curieux.js` : étapes ①②③ une
  par ligne, nombres A et B nommés, case « combien vaut A − B ? ».

## À décider (enseignant)

- Niveau ★★★ : assez exigeant ? Longueur réelle (14 questions de 2 à 4 sous-questions en 95 min) : à essayer.
- Faut-il garder une question « nommer des solides » à part (2023, 2025) ?
- `EVACOM_OUVERT` reste à false (visible en mode auteur seulement) jusqu'à la relecture.

Planche de captures 360 px : `~/Projets/5min2maths-presentation/controle/evacom_11e/index.html`.

## Après-midi — champ 2026-27 (version du 26.10)

Sources : les trois champs officiels 2026-27 (LS, LC, CT), version du 26.10, déposés le 02.12
(`~/DATA/Enseignement/Sources/Officiel/Livres Cycle/EVACOM/champs 2026-2027/`, lus avec pdftotext). Par rapport à la
version du 17.06, le champ LS ajoute « présenter ses résultats intermédiaires et finaux sous forme de valeurs exactes » et
« orthographier correctement le vocabulaire spécifique des mathématiques ». Décisions de l'enseignant du 02.12 : sujet
blanc en LS seulement ; trois ajouts acceptés ; puis correction du point « solides » (pas de fixation : ces questions
« bouche-trou » vont se raréfier avec le champ élargi ; pas d'emplacement à part, au plus une sous-question courte dans
un problème de solides existant et seulement dans une partie des sujets, pas de croquis obligatoire).

1. **Solides** : pas de nouvel emplacement (14 questions, 7 par partie, `EVACOM.V` inchangé) ; « nomme, en toutes
   lettres, les deux solides » dans 2 formes sur 6 des solides composés (★★★, partie 2) : la tente de fête (déjà là) et le
   crayon (nouveau). Croquis : plus obligatoire dans le crayon.
2. **Orthographe** (occurrence légère) : consigne générale dans le sujet (« une faute d'orthographe compte comme une
   erreur ») ; « en toutes lettres » + rappel « Orthographe exacte : … ; une faute compte » dans le corrigé : solides de la
   tente de fête (parallélépipède, pyramide) et du crayon (cylindre, cône), théorème nommé dans « Rectangle ou pas ? »
   (réciproque / contraposée, théorème, Pythagore).
3. **Valeurs exactes** : consigne « d'abord la valeur exacte (avec π / une racine), puis la valeur approchée à … près »
   dans les problèmes ★★ et ★★★ de la partie 2 qui passent par π ou une racine ; corrigé avec les deux, sans arrondi
   intermédiaire : losange (côté √n simplifié), tente de fête (arête √, aire 2c√…), crayon (h = 3V/(2πr²) − T/2,
   aire latérale = 3V/r − πrT), cornet (aire de la demi-boule), bac et boule ((2r)³/6·π, débordement), verre conique
   (d = 2√(3T/(hπ)), hauteur h∛f), boule et cylindre (r = ∛(3V/(4π)), h = 4/3·(1 − p %)·r), puits (P = V/(p r² π)),
   coupe (D²h/12·π, mousse, h∛f) ; bague : coût « à partir de la valeur exacte ». Rappel dans les consignes du sujet.
4. **`tools/evacom.md`** : section « Champ 2026-27 (version du 26.10) » : tableau commun / LS et LC / LS / CT, mention du
   niveau d'attente de tous les élèves de 11e (référence des audits de niveau 11e, différenciation future par section).

Contrôles par le calcul : nouveaux `chk` sur chaque valeur exacte (égalité valeur exacte = valeur approchée à 10⁻⁹,
calculée par Expr). `tests/seance.html#section=evacom` enrichie : toute sous-question ★★ / ★★★ de la partie 2 dont le
corrigé arrondit un résultat avec π ou une racine doit demander la valeur exacte ; tout « en toutes lettres » a son
rappel d'orthographe ; consignes du sujet (valeur exacte, orthographe).

Tests (après-midi) : `seance#section=evacom` 0 échec (63 formes, plus de 4'800 contrôles de corrigé) ;
`corrige_valeur#jeu=rouge&n=4`, `separation`, `vraisemblance_soir`, `poids` verts (poids après `build.py`, docs/ non
commité) ; `tools/poids.py ordre` : empreintes identiques aux sources ; `tools/test_nom.py` ok.
Relecture : un tirage par forme modifiée (sonde non commitée `tests/_evc_dbg.html#dump`) ; expressions exactes du crayon
simplifiées (3V/r entier quand r l'est). Planche : section « Mis à jour le 02.12 après-midi » (sujet et corrigé de chaque
forme modifiée, en-tête) dans `~/Projets/5min2maths-presentation/controle/evacom_11e/index.html`.

À décider : racines de décimaux comme valeur exacte (√16,5, tente de fête) ou valeurs choisies pour des racines entières
à simplifier ; différenciation LC / CT un jour (l'app ne connaît pas la section).
