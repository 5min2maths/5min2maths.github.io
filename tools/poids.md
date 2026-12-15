# Poids du code publié (27.11, agent poids)

> 27.11 (agent ordre) : `docs/app.js` et les paquets `docs/p-*.js` décrits ci-dessous sont remplacés par des segments
> exécutés dans l'ordre des sources (`docs/sNN.js`) : voir § « Ordre d'exécution ». Les mesures « Après » ci-dessous
> sont celles de l'agent poids, avant ce changement.

Constat d'un testeur : `docs/app.js` pesait 2,7 Mo (8 Mo pour tous les `docs/*.js`). Objectif : moins de code
téléchargé et exécuté **avant le premier écran**, sans changer le comportement.
Outils : `python3 tools/poids.py taille [DOSSIER…]`, `python3 tools/poids.py ordre` (27.11, agent ordre),
page `tests/poids.html` (plafonds), `tools/test_paquets.py`, `tools/test_hors_ligne.py`.

## Avant / après : ce qu'un élève télécharge avant son premier écran

index.html + app.js + paquets requis + start.js (gzip niveau 9 ; GitHub Pages compresse un peu moins).

| Profil | Avant brut | Après brut | Avant gzip | Après gzip | Gain gzip |
|---|---|---|---|---|---|
| Nouvel élève (écran d'entrée) | 3'004 Ko | 2'430 Ko | 870 Ko | 690 Ko | −21 % |
| 11e (paquets 9, 10, 11) | 4'378 Ko | 3'678 Ko | 1'245 Ko | 1'035 Ko | −17 % |
| 1re Collège (9 à 12) | 5'429 Ko | 4'660 Ko | 1'512 Ko | 1'287 Ko | −15 % |
| MP 2e (9 à 13 + mp) | 6'213 Ko | 5'380 Ko | 1'728 Ko | 1'490 Ko | −14 % |
| 4e France (tout) | 8'208 Ko | 7'226 Ko | 2'274 Ko | 2'001 Ko | −12 % |

Fichiers : `app.js` 2'617 → 2'115 Ko (752 → 599 Ko gzip) ; `start.js` 304 → 232 Ko (97 → 70) ; total `docs/*.js`
8'210 → 7'466 Ko (2'275 → 2'078 Ko gzip).

Temps (`tools/mesure_chargement.py --comparer <avant> docs --rapide`, médiane de 3, écran affiché) :

| Scénario | Avant | Après |
|---|---|---|
| Nouvel élève, CPU ×4, réseau local | 471 ms | 427 ms |
| Nouvel élève, CPU ×6 + 4G lente | 7,6 s | 6,4 s (−1,2 s) |
| Habitué (11e, cache chaud), CPU ×4 | 366 ms | 398 ms (bruit de mesure) |
| Habitué, CPU ×6 + 4G lente | 551 ms | 541 ms |

Chez un habitué, le code est déjà en cache (compilé) : le gain porte surtout sur la première visite.

## Ce qui a été fait

1. **Paquet « x »** (`docs/p-x.js`, 237 Ko, 76 Ko gzip) : `histoire.js`, `curieux.js`, `presente.js` sortent du code
   commun. Chargé en arrière-plan après le premier écran (avec les autres paquets), ou à la première ouverture :
   cases Curieux et Histoire (`withX`, src/app.js), bouton « Bonus : une question curieuse » du bilan (apparaît à
   l'arrivée du paquet), adresses `#decouvrir`, `#parents`, `#enseignants`, `#parent=…`, `#q-cur-…` (le chargeur
   ajoute « x » au démarrage ; sur changement d'adresse, `showCode` l'attend). Hors ligne sans le paquet : message
   clair, retour à l'accueil. `parents.js` reste commun (carte de Progrès).
2. **Minification simple** (`tools/minijs.py`, appelée par build.py pour `docs/*.js` seulement) : commentaires et
   indentation retirés ; chaînes, gabarits et expressions régulières intacts ; **tous les sauts de ligne gardés** :
   les numéros de ligne des erreurs JS restent ceux du code non minifié (les colonnes changent). Rien n'est renommé.
   ≈ −9 % brut et gzip. `dist/` et les pages de test (sources) ne changent pas.
3. **Service worker** : tous les paquets (`p-*.js?v=…`) dans le précache d'installation. Avant, à la première visite,
   les paquets du premier écran étaient chargés avant que le service worker ne contrôle la page : ils n'étaient pas
   dans son cache, et l'app pouvait démarrer sans eux hors ligne si l'élève la fermait avant la visite suivante.

## Vérifications

- `tools/poids.py empreinte --avant <ancienne construction>` : questions (Engine.build / Engine.make, graines fixes,
  niveaux 1–4, leçons) de toutes les notions, dans Chromium : **identiques avant / après**, avec tous les paquets et,
  pour chacune des 18 classes (9e–4e, MP 1re–4e, France 6e–Tle), avec seulement les paquets du premier écran.
- `tests/poids.html` (nouveau) : plafonds gzip du premier chargement (nouvel élève 720 Ko, 11e 1'090, 1re 1'350,
  MP 2e 1'570, 4e FR 2'100), histoires / curieux / présentations hors du commun, chaque fichier source publié une fois,
  et pour chaque classe : avec les seuls paquets du premier écran, chaque notion du catalogue a son générateur et
  donne des questions de chaque niveau sans erreur.
- `tools/test_paquets.py` : + cases Histoire et Curieux (paquet x à la demande), `#decouvrir` (x au démarrage), 10 paquets.
- `tools/test_hors_ligne.py` : + les 10 paquets dans le cache hors ligne ; hors ligne, accueil et MathJax.
- `tests/robustesse.html#section=maj` (« Nouvelle version prête ») et suite complète `tools/run_tests.sh`.

## Ordre d'exécution (27.11, agent ordre) : la version publiée = la version testée

### Problème (trouvé ci-dessus)

1. **Version publiée ≠ version testée.** Le chargeur du 24.11 exécutait tout le code commun (`app.js`) AVANT les
   paquets, alors que les sources (pages de test, `dist/`) s'exécutent dans l'ordre de la liste `JS` de build.py, où
   code commun et fichiers de paquets s'entrelacent. Les fichiers qui « remplacent » (defis.js, act_manip2.js, riche.js…)
   étaient donc écrasés par les fichiers de chapitre au lieu de les remplacer.
2. **Générateurs provisoires au premier écran.** Le chargeur ne chargeait avant l'accueil que les paquets de la classe et
   des classes inférieures ; or des paquets supérieurs redéfinissent des notions inférieures (ch1c_eq.js → eq1 en 11e…).
   Les autres paquets arrivaient quelques secondes après, en arrière-plan, et changeaient les questions en cours de route.

### Solution

- **Segments dans l'ordre des sources** (build.py) : la liste `JS` est découpée en segments consécutifs (`docs/sNN.js`,
  36 au 27.11), chacun formé de fichiers du même groupe (code commun, paquet x, ou paquets requis par les mêmes classes).
  Mis bout à bout, les segments redonnent exactement `JS`.
- **Chaque classe exécute, dans l'ordre des sources, le code commun et les segments de ses paquets** (`CLASSES` de
  build.py), tous AVANT l'app (`start.js`) : scripts insérés d'un coup avec `async = false` (téléchargement en
  parallèle, exécution dans l'ordre). Plus aucun paquet en arrière-plan ; seul le paquet « x » (histoires, curieux,
  présentations, indépendant du reste) s'ajoute à la fin, à la demande.
- `CLASSES` = paquets de la classe et des classes inférieures (comme avant) **plus ceux qui redéfinissent ses notions** :
  10, 11, 12 en 9e–11e ; 13 en 1re Collège (ch2c.js : absval) ; fr en MP 2e–4e (fr_couv.js : quartiles). Mesuré page par
  page (une page neuve par classe et par paquet retiré : des générateurs gardent une mémoire anti-répétition, deux
  empreintes dans la même page diffèrent).
- **Changement de classe** (`ensurePacks(p, true)`) : si le code exécuté n'est pas exactement celui de la nouvelle classe,
  on vérifie que ses segments sont disponibles (cache hors ligne ou réseau ; sinon « Pas de connexion », comme avant),
  puis la page se recharge avec le bon code et le choix reprend (`window.__reprise` → `setProfile`, src/app.js).
- **Pages qui ont besoin de tout** (liens `#q-`, `#l-`, `#auteur`, présentations `#decouvrir` `#parents`
  `#enseignants`, espace parent `#parent=`) : tout le code, dans l'ordre (= les sources) ; adresse changée dans l'app
  ouverte → rechargement (showCode).
- **Garde** : au démarrage, code exécuté différent de celui de la classe de l'élève → rechargement avec tout le code ;
  segment manquant au chargement (hors ligne, jamais mis en cache) → message « Pas de connexion » et « Réessayer », jamais
  une app à moitié chargée.
- Service worker : tous les segments précachés à l'installation (changement de classe possible hors ligne).

### Empreintes avant / après (questions Engine.make, graines 1, 2, 7, niveaux 1–4, leçon, leçon active ; catalogue)

Notions de la classe dont l'empreinte publiée diffère des sources (= de ce que vérifient les tests) :

| Classe | Notions | Avant, premier écran | Avant, après l'arrière-plan | Après |
|---|---|---|---|---|
| 9e | 49 | 46 | 45 | 0 |
| 10e | 83 | 77 | 75 | 0 |
| 11e | 109 | 101 | 100 | 0 |
| 1re Collège | 152 | 143 | 143 | 0 |
| 2e Collège | 186 | 169 | 169 | 0 |
| 3e Collège | 211 | 194 | 194 | 0 |
| 4e Collège | 230 | 213 | 213 | 0 |
| MP 1re | 124 | 114 | 114 | 0 |
| MP 2e | 145 | 135 | 135 | 0 |
| MP 3e | 157 | 147 | 147 | 0 |
| MP 4e | 170 | 160 | 160 | 0 |
| France 6e–Tle | 36–201 | 32–184 | 32–184 | 0 |

(Avant : surtout les défis de niveau 4 et les leçons, que defis.js, riche.js et act_manip2.js n'arrivaient plus à
remplacer.) Après : identique aux sources pour les 18 classes, au premier écran et après le paquet x, ainsi que les
registres restreints à la classe (NOTIONS sans les champs FR/againFR/labelFR pour une classe suisse, LESSONS, ACTIVE,
RICH, VAR, VARX, PROBX, HINTS, PREREQ) ; tout le code (liens) : identique, registres complets compris.

### Coût en poids (gzip, avant le premier écran)

| Profil | Avant (27.11, agent poids) | Après | Écart |
|---|---|---|---|
| Nouvel élève (écran d'entrée) | 690 Ko | 696 Ko | +1 % |
| 9e, 10e, 11e | 11e : 1'035 Ko | 1'290 Ko | +25 % (11e) |
| 1re Collège | 1'287 Ko | 1'369 Ko | +6 % |
| 4e Collège | — | 1'638 Ko | |
| MP 1re | — | 1'420 Ko | |
| MP 2e | 1'490 Ko | 1'741 Ko | +17 % |
| MP 4e, France | 2'001 Ko | 2'011 Ko | +0,5 % |

Le prix de l'exactitude : 9e–11e chargent les chapitres de 1re (ch1c_*) qui redéfinissent leurs notions, MP 2e–4e les
fichiers France (fr_couv.js). Mais l'élève ne télécharge plus le reste en arrière-plan (avant : tout, 2 Mo gzip, juste
après l'accueil) ; le service worker le précache une fois à l'installation. Total `docs/*.js` inchangé (7,5 Mo brut,
2,1 Mo gzip). Un nouvel élève recharge la page une fois après le choix de sa classe.

### Contrôles

- `tools/poids.py ordre` (**dans la suite**, tools/run_tests.sh, série complète) : pour chaque classe, docs/ chargé par son
  vrai chargeur ; ÉCHEC si un segment s'exécute hors de l'ordre des sources, si l'app démarre avant tous les segments de
  la classe, si un segment s'exécute après le lancement (sauf x), ou si l'empreinte diffère des sources (docs/ non
  reconstruit après une modification des sources compris). ≈ 5 min.
- `tests/poids.html` : plafonds (29.11 : nouvel élève 690, 10e 1'410, 11e 1'395, 1re 1'475, MP 2e 1'845, 4e FR 2'115 Ko gzip), segments =
  liste JS dans l'ordre, chaque classe complète avec ses seuls segments.
- `tools/test_paquets.py` : nouvel élève, 11e (rien après l'accueil), changements de classe (2e, 4e, MP 3e : rechargement,
  positionnement), choix de classe au bouton, liens #q- (au démarrage et depuis l'app ouverte), #decouvrir.
- `tools/test_hors_ligne.py` : + tous les segments en cache, changement de classe hors ligne.
- Ajouter un fichier source : l'ajouter à `JS` et à `paquet()` de build.py ; s'il redéfinit des notions d'autres
  classes, `tools/poids.py ordre` le signale (empreinte différente) : ajouter son paquet à `CLASSES`.
- `tools/mesure_chargement.py` (profils par fichier, `par_fichier`, `profil`) suppose encore un `app.js` unique : à adapter
  si on en a besoin.

## Morceaux de fichier (29.11, /entretien poids)

Le contenu propre à une classe sortait du code commun : nouvel élève 722 → 777 Ko gzip le 28.11 (grands problèmes,
formes de 10e). Désormais une ligne `// @paquet <étiquette>` (colonne 0, entre deux instructions de premier niveau) coupe
un fichier source en **morceaux** : ce qui suit va dans ce paquet (`-` : retour au paquet du fichier). Les pages de test
et dist/ chargent toujours le fichier entier (même code, même ordre) ; build.py range chaque morceau (`fichier@n`) dans
le segment de son paquet et vérifie que les morceaux mis bout à bout redonnent les sources.

- `variantes.js` : sections 9e (→ 9), 10e (→ 10), 11e (→ 11), secondaire II (→ 12), audit 9e–10e / nickel 10e (→ 10),
  Pythagore 10e (→ 10) ; restent communes : l'en-tête (outils partagés, remontés : irr, QE, QRad, QS, QSet, QPair, TRIP,
  DEG, PYT, VARX, PROBX), « 2e passe », « Trouve l'erreur », « variété » (formes de plusieurs classes, ≈ 31 Ko gzip :
  piste suivante).
- `defis_sec2.js` : paquet 12, morceau des grands problèmes 11e / 1re Collège → 11.
- `riche_10.js` (RICH.litt10, eq10, pyth10, `grades: [10]`) → paquet **10s** (10e seule) ; `riche_9.js` (RICH.litt9) →
  **9s** (9e seule) : ces banques sont invisibles pour toute autre classe et pour la France (richChapter).
- Les registres partagés (VAR, VARX, PROBX…) gardent le même contenu pour chaque classe : `tools/poids.py ordre`
  (empreinte = sources) reste le contrôle. Une forme `co: [10]` ne peut PAS quitter la 11e ainsi (VAR de la 11e changerait).

| Avant le premier écran (gzip) | 28.11 soir | 29.11 |
|---|---|---|
| Nouvel élève | 777 | 673 |
| 9e / 10e / 11e | 1'392 | 1'381 / 1'392 / 1'376 |
| 1re Collège | 1'470 | 1'454 |
| MP 2e | 1'843 | 1'827 |
| France | 2'113 | 2'097 |

Plus de segments par classe (11e : 16 → 22) : la compression par segment coûte un peu, d'où un gain modeste en classe.

## Pistes non retenues (pour l'instant)

- `defis.js` (501 Ko, le plus gros fichier commun) : s'exécute désormais à sa place (chantier « ordre » ci-dessus).
- France : charge tout (`need` FR) ; seulement en aperçu (`#france`).
- MathJax (2,1 Mo, déjà minifié) : inchangé.

## Contenu propre à une classe découpé (02.12, /entretien poids)

Critère d'ouverture « Poids ». Méthode : pour chaque classe et chaque morceau chargé, empreinte de la classe sans ce
morceau (questions, leçons, registres de la classe, sujets RICH ; harnais d'essai jetable, une page fille par essai) ;
puis tous les retraits ensemble, pour toutes les classes (France 6e à Tle une à une), et comparaison avec la version
d'avant, TECH (grille du Jour J) compris. Fichiers d'écran que l'empreinte ne voit pas gardés partout : référentiels
(`ref_*.js`), `visu.js`.

- `build.py` **DECOUPE_0212** : fichiers rangés dans un paquet de classes (12s : à partir de la 1re ; 11s : à partir de
  la 11e ; 10p : jamais en 9e ; 9s : 9e seule pour primaire.js ; 13n / 13c : à partir de la 2e ; mp34 : MP 3e–4e et
  France ; frx : France seule). Marqueurs de `variantes.js`, `defis_sec2.js`, `ch1c_eq.js` changés de même.
- `build.py` **RETIRE_0212** : morceau retiré de quelques classes seulement (étiquette dérivée « paquet-classes »).
- **France en deux clés** (chargeur, `tools/poids.py`, `tests/poids.html`) : FRc = 6e–3e, FRl = 2nde–Tle.
- **Sujet blanc EVACOM** (`src/riche_11c.js`) : EVACOM et ses écrans en morceau « x » (chargé après le premier écran ou à
  l'ouverture, `evacomGo`) ; la carte reste au premier écran de la 11e.
- « Explorer au hasard » (auteur) passe par `withX` : CURIEUX et HISTOIRE chargés avant le tirage.
- Empreinte de `tools/poids.py` : + COMPS, PROB_EXTRA, HINTS_EXTRA, LESSONS_EXTRA (par notion de la classe). TECH n'y est
  pas : il diffère déjà des sources pour les classes qui ne chargent pas 11o / 9s / 10s (à revoir).

| Premier écran (gzip) | 28.11 matin (plafond) | 02.12 avant | 02.12 après |
|---|---|---|---|
| Nouvel élève | 740 | 696 | 697 |
| 9e | – | 1'452 | 1'089 |
| 10e | – | 1'479 | 1'303 |
| 11e | 1'355 | 1'545 | 1'404 |
| 1re Collège | 1'435 | 1'521 | 1'433 |
| 2e / 3e / 4e Collège | – | 1'521 / 1'680 / 1'795 | 1'528 / 1'687 / 1'802 |
| MP 1re / 2e / 4e | 1'790 (MP 2e) | 1'572 / 1'894 / 2'168 | 1'461 / 1'446 / 1'952 |
| France 6e–3e (4e) | 2'060 | 2'168 | 1'578 |
| France 2nde–Tle | – | 2'168 | 1'979 |

Coût du découpage : plus de segments compressés séparément (11e 26 → 47) ; 2e–4e Collège +5 à +7 Ko.
Reste au-dessus du 28.11 matin : la 11e (+49 Ko), dont le contenu propre a grandi depuis (chapitres « prêts pour le
test », 11o ≈ 85 Ko de formes de 11e, nécessaires au premier écran).

## Visualisations à la demande (04.12, /app ; rapport tools/archive/app_visu11b_04-12.md)

La liste des visualisations animées (src/visu.js, tools/visualisations.md) va grandir : leur code ne doit plus peser sur le
premier écran. `src/visu.js` est découpé en morceaux :
- **registre** (code commun, paquet `""` dans `paquet()`) : `VISU.TITRES` (tous les liens #v-…), `VISU.COURT`, `VISU.mount`,
  `VISU.load` ; un nouvel élève l'a aussi (lien #v-… sans profil) ;
- **tables leçon → visualisation** `VISU.lesson` : morceaux « 11 », « 14 », « cos » (mêmes classes qu'avant) ;
- **code des animations** (`VISU._h`, `VISU.<nom>`) : morceau `// @paquet v`, paquet **« v »** : jamais avant le premier
  écran ; `window.loadPack("v")` (chargeur de build.py, liste `Z`, comme « x » mais sans chargement en arrière-plan) à la
  première ouverture d'une visualisation : « 👁 Visualise » d'une leçon (`VISU.mount` : « Chargement de l'animation… », puis
  l'animation ; hors ligne sans le paquet : message et « Réessayer ») ou lien `#v-…` (n'exige plus tout le code : code de la
  classe + paquet v). `packsOk` ignore x et v (pas de rechargement). Service worker : précaché comme tous les segments.
- Pages de test et dist/ : fichier entier, `VISU.mount` rend le contrôleur tout de suite (aucun changement pour les tests).

| Premier chargement (Ko gzip) | Avant | Après |
|---|---|---|
| Nouvel élève | 701 | 702 |
| 9e / 10e / 11e | 1'107 / 1'321 / 1'422 | 1'092 / 1'305 / 1'406 |
| 1re / 2e / 3e / 4e Collège | 1'517 / 1'586 / 1'718 / 1'835 | 1'514 / 1'584 / 1'710 / 1'827 |
| MP 2e | 1'452 | 1'449 |
| France 6e / 5e / 4e / Tle | 1'623 / 1'656 / 1'585 / 1'991 | 1'615 / 1'648 / 1'578 / 1'983 |

Paquet v : 69 Ko brut, 20 Ko gzip (14 visualisations) ; chaque nouvelle visualisation s'y ajoute sans toucher au premier écran.
Contrôles : `tools/poids.py ordre` (39 ok, empreintes identiques), `tools/test_paquets.py` (+ leçon factor « Chargement… »
puis animation, liens #v-debit / #v-archimede en 11e = code de la classe + v, #v-pyth depuis l'app ouverte et pour un nouvel
élève), `tools/test_hors_ligne.py` (+ visualisation hors ligne depuis le cache), `tests/poids.html` (plafonds = mesure + 2,
paquet v jamais au premier écran, registre commun), `tests/visu.html`.

## Budget par classe (06.12 soir, /entretien poids ; rapport tools/archive/entretien_poids_06-12.md)

Constat : du 29.11 au 06.12, `tests/poids.html` a été modifié ≈ 60 fois, presque toujours pour relever un plafond à
« mesure + 1 » ou « + 2 » : le garde-fou suivait le poids au lieu de le limiter. Désormais :

- **Plafond = mesure du 06.12 soir + MARGE_KO** (15 Ko gzip, la même pour toutes les classes), valable jusqu'au gel du 20.12.
  `tests/poids.html` affiche la marge restante de chaque classe (« 11 1445 Ko (reste 15) »).
- **Plus de relèvement à la fusion.** Une fusion consomme la marge. Marge épuisée : alléger ailleurs (pistes ci-dessous), ou
  décision explicite de l'enseignant, notée ICI (tableau « Décisions »), jamais en commentaire dans tests/poids.html.
- Au gel du 20.12 : nouvelle mesure, nouveau budget (en principe plus serré : la marge sert aux corrections d'avant l'ouverture).

### Mesures (premier chargement, Ko gzip, index.html + segments de la classe + start.js)

| Classe | 01.12 soir (38f5e15) | 02.12 après découpage (a8a3b84) | 06.12 soir (91005f6) | Depuis le 02.12 | Plafond (budget) |
|---|---|---|---|---|---|
| Nouvel élève | 696 | 697 | 722 | +25 | 737 |
| 9e | 1'451 | 1'089 | 1'118 | +29 | 1'133 |
| 10e | 1'479 | 1'303 | 1'333 | +30 | 1'348 |
| 11e | 1'533 | 1'404 | 1'445 | +41 | 1'460 |
| 1re Collège | 1'520 | 1'433 | 1'549 | +116 | 1'564 |
| 2e Collège | 1'520 | 1'528 | 1'620 | +92 | 1'635 |
| 3e Collège | 1'679 | 1'687 | 1'748 | +61 | 1'763 |
| 4e Collège | 1'794 | 1'802 | 1'864 | +62 | 1'879 |
| MP 1re / 2e | 1'571 / 1'894 | 1'461 / 1'446 | 1'496 / 1'481 | +35 | 1'511 / 1'496 |
| MP 3e / 4e | 2'052 / 2'167 | 1'836 / 1'952 | 1'875 / 1'990 | +39 / +38 | 1'890 / 2'005 |
| France 6e / 5e / 4e / 3e | 2'168 (tout) | 1'578 (collège) | 1'655 / 1'689 / 1'720 / 1'745 | 4e : +142 | 1'670 / 1'704 / 1'735 / 1'760 |
| France 2nde / 1re / Tle | 2'168 (tout) | 1'979 (lycée) | 2'051 / 2'041 / 2'034 | Tle : +55 | 2'066 / 2'056 / 2'049 |

### Ce qui a grossi depuis le 02.12 (gzip par morceau, minifié)

- **Code commun (toutes les classes et l'écran d'entrée) : +23 Ko.** `engine.js` +10,5 (HINT_VAR, indices par forme :
  8,6 ; guideRedit 1,3 ; MA2), registre de `visu.js` +3,4, `start.js` (app.js) +2,9, `ref_formes.js` +2,5, puis
  expr, active, act_manip, act_manip2, qcm (≈ +0,6 chacun).
- **Contenu propre à une classe** (le reste) : 1re Collège `riche_1c.js` +81 (morceau 12o, « prête pour le test ») ;
  2e `riche_2c.js` +54 (13o) ; 3e–4e `riche_col34.js` +50 (14o / 15o) ; France `fr_act.js` +188 en tout (morceaux fr6 à
  fr12) ; 11e : rappels de technique `lessons2.js` (RAPPEL_X, morceaux cos / 11s) +8,6 et `riche_11c.js` +4.
- Hors premier chargement : paquet « x » 292 Ko gzip (histoires 167, trésors 77, sujet blanc EVACOM 31, présentations 11),
  paquet « v » 141 Ko gzip (visualisations).

### Essais du 06.12 soir

- **HINT_VAR hors de l'écran d'entrée** (morceau « 9 » d'engine.js, chargé par toutes les classes) : nouvel élève −7 Ko,
  mais **+1 à +2 Ko pour chaque classe** (un segment compressé de plus au milieu du code commun). Non retenu : HINT_VAR
  sert aux indices de toutes les classes ; seul l'écran d'entrée y gagnerait.
- **Écrans rarement ouverts** (Ce que l'app envoie, Mentions légales, Statistiques de l'auteur : 6,6 Ko gzip de start.js)
  vers le paquet « x » (withX) : faisable, mais 67 pages de test listent les sources à la main (pas de liste commune) : il
  faudrait ajouter le nouveau fichier à chacune, avec des conflits probables avec les branches des autres agents. Reporté.

### Pistes pour tenir le budget (à décider)

1. **Chapitres chargés à la demande** (le vrai levier, ≈ 50 % du premier chargement d'une classe = contenu de chapitres) :
   les générateurs d'un chapitre non travaillé arriveraient après le premier écran, comme « x ». Change le comportement (une
   séance peut servir n'importe quel chapitre) : décision de l'enseignant, chantier après le 20.12.
2. **Paquet « x » découpé** : x1 = histoires (167 Ko gzip, 321 récits ; ≈ 190 à 365), chargé seulement à l'ouverture
   (case Histoire, Explorer au hasard, espace parent) ; x2 = trésors (77 Ko, 208 ; ≈ 135 à 365) + présentations + EVACOM,
   en arrière-plan comme aujourd'hui (bonus du bilan). Aujourd'hui tout « x » (≈ 770 Ko brut) est téléchargé puis EXÉCUTÉ
   à chaque ouverture de l'app, après le premier écran. Lieux à adapter : withX / xReady (src/app.js), screenRandom,
   parents.js (HISTOIRE), le chargeur (Z, liste par paquet), tools/poids.py, tests/poids.html, test_paquets.
3. Écrans rarement ouverts hors de start.js (ci-dessus) : d'abord une liste commune des sources pour les pages de test.

## Budget France (07.12 nuit, /entretien poids ; rapport tools/archive/entretien_poids_fr_07-12.md)

Constat sur master 8661d69 (après l'enrichissement France et la passe lycée FR 2 du 07.12) : la Suisse passe (reste 1 à 3 Ko),
la France dépasse : fr6 −12, fr7 −16, fr8 −19, fr9 −27, fr10 −9, fr11 −23, fr12 −29 Ko (premier chargement, gzip).
Règle appliquée : **aucun plafond relevé** ; seul ce qui ne sert pas au premier chargement français est sorti.

**Méthode (crible)** : pour chaque morceau candidat, empreinte des classes françaises sans ce morceau (questions, leçons, registres
de la classe, sujets RICH ; mêmes règles que `tools/poids.py ordre`), puis contrôle de lecture du code pour ce que l'empreinte ne
voit pas (écrans : référentiels, visualisations, rappels). 41 morceaux suisses testés pour le lycée : **tous servent à la France**
(sujets RICH de 9e–11e et du Collège choisis par richChapter, leçons actives act_*, défis PROBX, formes VAR/VARX, COMPS, HINTS…),
sauf les référentiels (et, invisibles pour l'empreinte mais utilisés à l'écran : lessons2.js@2, visu.js@1/2/4, gardés). Les fichiers
fr_* entiers servent tous (au collège comme au lycée).

**Retiré** (`build.py` RETIRE_FR_0712 ; empreinte identique aux sources pour fr6 à fr12, premier écran et après le paquet x) :
- `ref_matu.js` et `ref_mp.js` : France entière (Referentiel n'applique MATU / MP qu'aux profils suisses) ;
- lignes et liens du lycée de `REF_FR` (morceau `ref_fr.js@1`, tools/ref_fr.py) : collège français (6e–3e n'affichent que 6 à 9).

| Premier chargement (Ko gzip) | Avant (master) | Après | Plafond | Reste |
|---|---|---|---|---|
| fr6 / fr7 / fr8 / fr9 | 1'682 / 1'720 / 1'754 / 1'787 | 1'659 / 1'697 / 1'731 / 1'763 | 1'670 / 1'704 / 1'735 / 1'760 | 11 / 7 / 4 / **−3** |
| fr10 / fr11 / fr12 | 2'075 / 2'079 / 2'078 | 2'061 / 2'065 / 2'064 | 2'066 / 2'056 / 2'049 | 5 / **−9** / **−15** |
| Suisse (11 classes), nouvel élève | — | identiques (+4 octets gzip : table du chargeur dans index.html) | — | 1 à 3 |

**→ Réglé le 07.12 soir par la piste 4 (découpage fr_* par classe, § « Découpage France par classe » ci-dessous) : toutes les classes françaises au vert, marge ≥ 31 Ko ; marge provisoire France (+15 Ko) autorisée mais non utilisée.** Avant : reste à décider (enseignant) : 3 Ko (3e), 9 Ko (1re), 15 Ko (Tle). Pistes, aucune « sans effet » :
1. REF_FORMES.MATU (≈ 4 Ko) hors de France : possible, mais le morceau coupe un segment commun (Suisse : même code, découpage
   différent, ± 1 Ko) ou sort aussi de 9e–11e (−4 Ko pour elles) ;
2. lignes du collège de REF_FR et ref_fr.js à la demande (« Mes compétences », grille Je sais… de la préparation) : chantier,
   ces écrans deviennent asynchrones ;
3. formes françaises de niveau 3–4 ou reprises (fr6–fr4 en 3e : 120 Ko) à la demande : Engine.make est synchrone, change le
   comportement (chantier moteur) ;
4. découper les fichiers fr_* (fr_college, fr_3e, fr_fin, fr_trous) par classe, comme le 02.12 pour la Suisse : 1 journée ;
5. budget propre au lycée français (décision explicite, notée dans le tableau « Décisions »).

## Découpage France par classe (07.12 soir, /entretien ; rapport tools/archive/entretien_decoupage_fr_07-12.md)

Décision de l'enseignant (07.12 soir) : découper les fichiers fr_* par classe, sans relever aucun plafond. **Résultat : toutes les
classes françaises passent avec ≥ 31 Ko de marge, la Suisse est un peu plus légère qu'avant (−0,6 à −1,6 Ko), aucun plafond
relevé, marge provisoire France (+15 Ko jusqu'au 20.12, autorisée le 07.12 soir) NON utilisée.**

Ce qui a été fait (même code, même ordre d'exécution ; empreinte identique aux sources de master pour les 18 profils, 10 graines,
écran « Mes compétences » compris) :
1. **Fichiers découpés en IIFE successives** qui partagent leurs noms par un objet global (`FR2NDE`, `FRFIN`, `FR3E`, `CH4C`) :
   `fr_2nde.js@1` (notions de 2nde), `fr_fin.js@1` (compdiff, posrelc, intmaj, suiteint), `fr_3e.js@1` (vecgeo, tabvar) hors du
   collège français ; `ch4c_ana.js@1` (15 notions de 4e Collège sans place en France : seulement leurs générateurs et défis ;
   leçons et indices restent dans le premier morceau, pour ne pas coûter à la 4e Collège) hors de toute la France.
2. **Morceaux d'autres classes, segments entiers** (`RETIRE_FR_CLASSE`, build.py) : 6e française −23 morceaux (secondaire II :
   ch1c_*, ch11_*, act_*, riche_11c, riche_sys1c, defis_sec2…), 5e −5, 4e −3, 1re −fr_tle.js. Seuls des segments ENTIERS sont
   retirés : aucun segment de plus pour la Suisse (un premier essai, fichier par fichier, coûtait +3 à +10 Ko aux classes suisses).
   Essayés et refusés par l'empreinte : sujets RICH (riche_2c, riche_col34, riche_sys1c, riche_1c) au lycée et en 3e ;
   defis_sec2 en 5e (PROBX) ; en 2nde, tout morceau du lycée change l'écran « Mes compétences » (lignes 2nde.AU, liens tirés
   du catalogue de toutes les années).
3. **Compensations suisses** (le découpage de ch4c_ana coûte ≈ 1 Ko gzip à la 4e Collège) : `REF_FORMES` découpé (MATU dans
   le paquet de ref_matu.js, FR dans celui de ref_fr.js) ; chargeur de index.html minifié (commentaires retirés, −0,8 Ko pour
   chaque classe) et table S réduite au nombre de segments (noms s00.js, s01.js…, −0,2 Ko).

| Premier chargement (Ko gzip) | master 7caa9b7 | Après | Plafond |
|---|---|---|---|
| Nouvel élève | 734,4 | 729,1 | 737 |
| 9e / 10e / 11e | 1'131,1 / 1'346,7 / 1'458,5 | 1'125,8 / 1'341,3 / 1'453,2 | 1'133 / 1'348 / 1'460 |
| 1re / 2e / 3e / 4e Collège | 1'564,5 / 1'633,9 / 1'763,4 / 1'879,2 | 1'562,9 / 1'632,3 / 1'761,8 / 1'878,6 | 1'564 / 1'635 / 1'763 / 1'879 |
| MP 1re / 2e / 3e / 4e | 1'509,7 / 1'495,1 / 1'888,7 / 2'004,2 | 1'508,1 / 1'493,5 / 1'887,1 / 2'003,6 | 1'511 / 1'496 / 1'890 / 2'005 |
| France 6e / 5e / 4e / 3e | 1'658,7 / 1'696,9 / 1'730,7 / 1'763,5 | **1'283,8 / 1'587,3 / 1'636,5 / 1'715,6** | 1'670 / 1'704 / 1'735 / 1'760 |
| France 2nde / 1re / Tle | 2'060,9 / 2'065,1 / 2'064,4 | **2'014,9 / 2'001,3 / 2'018,4** | 2'066 / 2'056 / 2'049 |

Marge France : 6e 386, 5e 117, 4e 99, 3e 44, 2nde 51, 1re 55, Tle 31 Ko. **Suisse : toujours serrée** (1re, 3e, 4e Collège
< 1,5 Ko) : le découpage n'a rien libéré pour elle ; la piste reste « chapitres à la demande » (§ Budget par classe).

**Chantier noté pour plus tard (décision du 07.12 soir)** : découper le paquet x (histoires, questions curieuses) pour ne
charger que les récits de la période.

## Chapitres à la demande (08.12, /entretien ; rapport tools/archive/entretien_chapitres_demande_08-12.md)

Décision de l'enseignant (08.12, « c'est essentiel pour l'app », avant le 20.12) : au premier chargement, une classe ne charge
que le socle, le chapitre en cours et les chapitres déjà vus ; les autres chapitres sont chargés à la demande.

### Plan (écrit avant le code)

**Mesure de départ** (après les fusions du 08.12, Ko gzip, premier chargement / plafond) : 1re Collège 1'563,8 / 1'564,
2e 1'631,5 / 1'635, 3e 1'761,1 / 1'763, 4e 1'876,0 / 1'879 ; 9e–11e 1'125,7 / 1'341,4 / 1'452,4 (7 à 8 Ko de marge).
Contenu propre à une classe et rangé par chapitre (candidats) : morceaux « prête pour le test » 11o (88,5 Ko, 11e),
12o (84,5, 1re), 13o (55,6, 2e), 14o (25,1, 3e), 15o (25,4, 4e) ; formes françaises fr6…fr12 (fr_act.js).

**Frontière socle / chapitre.** Le socle = tout ce qui est chargé aujourd'hui, sauf des morceaux de chapitre qui :
(1) n'enregistrent que des formes, techniques et compétences de LEURS notions (VARX[id], TECH[id], COMPS[id]) ;
(2) ne sont lus qu'au tirage d'une question (Engine.build) ou par des écrans multi-chapitres ;
(3) donnent la même empreinte exécutés APRÈS le lancement de l'app (ordre des sources changé) : contrôle tools/poids.py ordre.
Le catalogue, les leçons, les prérequis, les registres de notions (NOTIONS, LESSONS, PREREQ) restent au socle : la carte,
« Mes notions », Engine.catalog, Engine.reprise, la planification des séances ne changent pas.

**Mécanisme** (comme les paquets x et v) :
- marque `// @chapitre id1 id2 …` dans un morceau de classe (build.py) → morceau = segment propre, notions déclarées ;
  `// @chapitre -` = retour au morceau ordinaire ; drapeau `CHAPITRES_DEMANDE` (False = construction d'avant) ;
- chargeur (index.html) : table K (segment → notions) ; avant le premier écran, seulement les chapitres dont une notion est
  « en classe » (state.now), en préparation (state.prep) ou déjà travaillée (seen > 0) ; `window.loadChap(ids)` /
  `window.chapOk(ids)` (null = tous les chapitres de la classe) ; **fermeture** : un chapitre n'est jamais exécuté avant un
  chapitre antérieur qui partage une de ses notions (les formes d'une notion s'enregistrent dans l'ordre des sources : même
  tirage) ; chargement séquentiel, arrêt au premier échec ; événement « m2m-chap » (cache des formes de Referentiel vidé) ;
- app (src/app.js, `Chap.need(ids, suite)`) : séance (nextQuestion : notions restantes du programme, couvre les remplacements
  en cours de séance), leçon d'une notion, carnet « À polir » (notions des erreurs) ; tous les chapitres de la classe pour les
  écrans multi-chapitres : préparation d'évaluation et Jour J (screenPrep, startPrepTask, onglet Jour J), compétences
  (screenComps, Mon butin), positionnement / Mathélo (startPlacement), « En ce moment en classe » (exemples de chaque
  chapitre), La mine, Explorer au hasard ; « Chargement du chapitre… » ; hors ligne sans le chapitre : message, accueil ;
- filet : Engine.build d'une notion dont le chapitre manque → noté (window.__chapMiss, contrôlé par les tests) et chargé ;
- sources, dist/ et pages de test : inchangés (fichiers entiers ; window.chapOk absent → Chap.need appelle tout de suite).

**Ce qui lit plusieurs chapitres à la fois** (relevé) : Engine.catalog, Engine.reprise, planSession / planSlots (NOTIONS,
état : socle, rien à faire) ; préparation / Jour J (qcm.js, sujet.js : Engine.build sur toutes les notions cochées) ;
carnet ; Me tester / compétences (Referentiel.formsAt : 30 tirages par notion, en cache) ; positionnement (placementPlan) ;
« En ce moment en classe » (nowSample) ; recherche / Explorer au hasard (screenRandom) ; leçons (une notion) ; défis du
jour et problème de la semaine (séance). Liens #q-, #l-, #parents, #decouvrir : tout le code (inchangé).

**Budget.** Plafond (mêmes nombres) = premier chargement d'un élève de la classe sans chapitre en cours ni notion
travaillée. Affiché aussi : « tous chapitres vus » (élève qui a travaillé tous les chapitres ; plus lourd qu'avant du coût du
découpage, ≈ 1 Ko gzip par chapitre : la compression ne voit plus les répétitions d'un chapitre à l'autre). À DÉCIDER par
l'enseignant : plafond de « tous chapitres vus » (proposé : mesure du 08.12 + MARGE_KO, même règle que le 06.12).

**Ordre de travail** : 1re Collège (12o, IIFE déjà par chapitre) ; puis 11e (11o, 7 IIFE) ; 2e–4e (13o, 14o, 15o : une IIFE
chacun, à découper en IIFE successives partageant leurs outils, comme fr_* le 07.12) ; France (fr_act.js). Chaque étape :
build, tools/poids.py ordre (empreinte après chargement de tous les chapitres = sources ; chaque chapitre ne touche que ses
notions ; élève avec un chapitre en cours), tests/poids.html, tests/suisse.html sans régénérer la référence,
tools/test_paquets.py et tools/test_hors_ligne.py (chapitre hors ligne, message sans connexion, préparation, carnet,
compétences, changement de classe).

### Mesures (08.12, après le découpage ; Ko gzip ; plafonds inchangés = mesure du 06.12 soir + MARGE_KO)

| Classe | Avant (08.12, après fusions) | Après : sans chapitre en cours (plafonné) | Plafond | Reste | Tous chapitres vus (affiché) |
|---|---|---|---|---|---|
| 11e | 1'452,4 | 1'386 | 1'460 | 74 | 1'461 (6 chapitres) |
| 1re Collège | 1'563,8 | 1'482 | 1'564 | 82 | 1'575 (10) |
| 2e Collège | 1'631,5 | 1'580 | 1'635 | 55 | 1'648 (10) |
| 3e Collège | 1'761,1 | 1'740 | 1'763 | 23 | 1'768 (6) |
| 4e Collège | 1'876,0 | 1'855 | 1'879 | 24 | 1'884 (8) |
| nouvel élève / 9e / 10e | 730,0 / 1'125,7 / 1'341,4 | 732 / 1'128 / 1'344 | 737 / 1'133 / 1'348 | 5 / 5 / 4 | — |
| 12mp / 13mp / 14mp / 15mp | 1'507,3 / 1'492,7 / 1'886,5 / 2'001,1 | 1'509 / 1'495 / 1'889 / 2'003 | 1'511 / 1'496 / 1'890 / 2'005 | 2 / 1 / 1 / 2 | — |
| France 6e … Tle | 1'291 … 2'019 | + 2 | inchangés | 22 (3e) à 376 (6e) | — |

Coût fixe pour toutes les classes ≈ 2 Ko (table K du chargeur ≈ 1 Ko, code Chap de l'app). « Tous chapitres vus » : + 7 à
+ 17 Ko par rapport à avant (compression par segment). **À décider** : plafond de « tous chapitres vus » (proposé : mesure du
08.12 + MARGE_KO). Les MP n'ont plus que 1 à 2 Ko : la fusion des minéraux (agent/app, + 1,7 Ko par classe) les ferait
dépasser ; piste : découper aussi les morceaux MP en chapitres. France (fr_act.js) : pas encore découpée.

Trouvé en route : HINT_VAR.vol (src/riche_11c.js, 06.12) n'a jamais été actif (HINT_VAR déclaré par engine.js, exécuté après) ;
chargé à la demande, il s'activait dans la seule version publiée : laissé inactif (HINT_VOL11), à brancher par /contenu.

## Chapitres à la demande 2 : MP, banques RICH, minéraux (08.12 après-midi, /entretien ; rapport tools/archive/entretien_chapitres_demande2_08-12.md)

Pourquoi pas les générateurs MP (ch_mp2/3/4.js) : GEN[id] est lu au chargement et à la planification (defis.js enregistre ses
défis seulement si GEN[id] existe ; planification des séances, carte, reprise filtrent sur GEN[id]) ; un générateur différé
changerait le catalogue et les défis. Différés à la place :
- **banques RICH de la MP** (riche_mp2.js : banques MP 2e, sorties du code commun ; riche_mp1.js ; riche_mp34.js) : pseudo-notion
  `RICH_mp` (jamais « vue » ni « en classe ») → chargées seulement avec tous les chapitres de la classe (préparation, Jour J :
  Chap.need(null)). Même pseudo-notion pour les trois : la fermeture les exécute dans l'ordre des sources (ordre des clés de RICH,
  donc départage de richChapter identique). Aucune banque enregistrée après riche_mp34.js ; une banque « mp » ne peut pas être à
  égalité avec une banque d'une autre filière (bonus de filière 0,5).
- **leçons actives MP 3e et MP 4e** (act_mp34.js : outils exportés dans AMP34H, 2 chapitres) ; engine.js applique colonBreak aux
  leçons actives arrivées par un chapitre chargé plus tard (événement m2m-chap).
- poids.py : une clé RICH.* est permise à un chapitre qui déclare une pseudo-notion RICH_* ; l'élève type du contrôle 2 prend
  ses notions dans les chapitres de vraies notions.

| Classe | Avant (08.12 midi, master c7c4f24) | Après chapitres 2 | Après minéraux | Plafond | Reste | Tous chapitres vus (après minéraux) |
|---|---|---|---|---|---|---|
| nouvel élève | 733 | 719 | 721 | 737 | 16 | — |
| 9e | 1'129 | 1'115 | 1'116 | 1'133 | 17 | — |
| 10e | 1'344 | 1'330 | 1'332 | 1'348 | 16 | — |
| 11e | 1'387 | 1'373 | 1'375 | 1'460 | 85 | 1'449 |
| 1re Collège | 1'483 | 1'469 | 1'471 | 1'564 | 93 | 1'564 |
| 2e Collège | 1'581 | 1'567 | 1'568 | 1'635 | 67 | 1'636 |
| 3e Collège | 1'741 | 1'727 | 1'729 | 1'763 | 34 | 1'756 |
| 4e Collège | 1'855 | 1'841 | 1'843 | 1'879 | 36 | 1'872 |
| MP 1re (12mp) | 1'510 | 1'490 | 1'492 | 1'511 | 19 | 1'512 |
| MP 2e (13mp) | 1'496 | 1'475 | 1'477 | 1'496 | 19 | 1'498 |
| MP 3e (14mp) | 1'889 | 1'826 | 1'827 | 1'890 | 63 | 1'893 |
| MP 4e (15mp) | 2'004 | 1'940 | 1'942 | 2'005 | 63 | 2'007 |
| France 6e / 5e / 4e / 3e | 1'294 / 1'605 / 1'658 / 1'738 | − 14 | 1'282 / 1'593 / 1'645 / 1'726 | 1'670 / 1'704 / 1'735 / 1'760 | 388 / 111 / 90 / 34 | — |
| France 2nde / 1re / Tle | 2'019 / 2'005 / 2'022 | − 14 | 2'007 / 1'993 / 2'010 | 2'066 / 2'056 / 2'049 | 59 / 63 / 39 | — |

Ko gzip, premier chargement d'un élève sans notion travaillée (tools/poids.py taille). **Plafond « tous chapitres vus »** (non
décidé, proposé : mesure du 08.12 + 15 Ko) : les MP le dépasseraient déjà avec les plafonds actuels de 1 à 3 Ko (12mp 1'512,
13mp 1'498, 14mp 1'893, 15mp 2'007) : avec « mesure du 08.12 + 15 », mesure de référence = colonne de droite. Non imposé.
9e, 10e, nouvel élève : rien de différé (les banques MP 2e sorties du code commun leur donnent 14 Ko) ; leurs banques RICH
(riche_9, riche_10) sont communes à d'autres classes sans filière : les différer changerait l'ordre de RICH (départage).
France (fr_act.js) : pas découpée ; reste 34 Ko (3e) à 39 Ko (Tle).

### 09.12 — plafond « tous chapitres vus » posé (décision de l'enseignant du 08.12 : mesure du 08.12 + 15 Ko)
Mesure (Ko gzip, tests/poids.html sur master fb198ee, mesurée le 09.12 par /app) : 11e 1'450, 1re 1'565, 2e 1'637, 3e 1'757,
4e 1'873 ; MP 1re 1'513, MP 2e 1'499, MP 3e 1'894, MP 4e 2'009. Plafond = mesure + 15 Ko (PLAFOND_TV_KO, tests/poids.html).
9e, 10e et France : aucun chapitre différé, « tous chapitres vus » = premier chargement, déjà plafonné.

### 09.12 soir — plafond « tous chapitres vus » relevé de 12 Ko (11e, 1re–4e Collège), décision de l'enseignant

Trois notions de 11e (litecr, litinterp, litequiv : 11FA2.01, .04, .05, « Je sais… » sans question jusque-là) ajoutent
≈ 18 Ko gzip au chapitre Calcul littéral ; « tous chapitres vus » dépassait de 11 à 12 Ko (11e 1'476 > 1'465 ; 4e 1'900 > 1'888).
Premier chargement inchangé (dans les plafonds). Plafonds relevés de LIT11_KO = 12 (tests/poids.html), MP et France inchangés.

## Chapitres à la demande France (09.12, /entretien ; rapport tools/archive/entretien_chapitres_demande_fr_09-12.md)

Morceaux fr3 (3e), fr10 (2nde), fr11 (1re), fr12 (Tle) de src/fr_act.js découpés par `tools/decoupe_fr.py` : tête (outils,
L/T/C, au socle, exportés dans FRCH3 / FRCH10 / FRCH11 / FRCH12), chapitres (marques `// @chapitre`, registres des notions posés
à la fin de chaque chapitre), morceaux d'outils au socle quand un chapitre se sert d'un outil d'un autre (l'outil refuse sinon),
queue au socle (liens REF_FR, FR_HIDE, FR_SHOW, NOFR…). Ce qui touche au catalogue reste au socle (FR_SHOW[10] de 2nde ;
notion autoea de 1re, FRX.reg). **6e, 5e, 4e non découpées** : fr5 lit TECH6 / COMPS6 au chargement, fr4 et fr3 choisissent la
source d'une reprise par PRETFR4 / PRETFR5 au chargement (L4has, L5has) : un chapitre différé de 6e, 5e ou 4e changerait les
questions des classes suivantes. Marge large (≥ 66 Ko).

| Classe | Avant (09.12, master 6025080) | Après | Plafond | Reste | Tous chapitres vus | Chapitres |
|---|---|---|---|---|---|---|
| 6e | 1'298 | 1'299 | 1'670 | 371 | — | 0 |
| 5e | 1'613 | 1'614 | 1'704 | 90 | — | 0 |
| 4e | 1'668 | 1'668 | 1'735 | 67 | — | 0 |
| 3e | 1'752 | **1'730** | 1'760 | 30 | 1'760 | 5 |
| 2nde | 2'033 | **1'997** | 2'066 | 69 | 2'043 | 7 |
| 1re | 2'009 | **1'988** | 2'056 | 68 | 2'017 | 7 |
| Tle | 2'026 | **1'996** | 2'049 | 53 | 2'035 | 7 |
| classes suisses | — | ± 0 (table K plus grande, table C en plages) | inchangés | 9e 6, 10e 4, MP 1re 8, MP 2e 8 | 3e Collège 1'784 / 1'784, 4e 1'900 / 1'900 (0,1 Ko) | — |

Ko gzip, premier chargement d'un élève sans notion travaillée (tools/poids.py taille). « Tous chapitres vus » France : non
plafonné (PLAFOND_TV_KO n'a pas de ligne France), sous le plafond du premier chargement (3e : 1'760 / 1'760, exact) :
**à décider** (plafond « tous chapitres vus » France = mesure du 09.12 + 15 Ko, comme le Collège ?). Aucun plafond relevé.
Premier essai à 40 chapitres France : « tous chapitres vus » de la 4e Collège à 1'901 > 1'900 (table K dans index.html, commune
à toutes les classes, +0,6 Ko) ; d'où 26 chapitres, reprises de 3e au socle, et la table C du chargeur en plages (−0,25 Ko).
**3e et 4e Collège « tous chapitres vus » sont à 0,1–0,5 Ko de leur plafond** : la prochaine fusion qui touche index.html ou leurs
chapitres le dépassera.

## Allègement 3e–4e Collège : espaces serrés dans le code publié (10.12, /entretien ; rapport tools/archive/entretien_allegement_10-12.md)

Décisions de l'enseignant du 09.12 soir : (7) 3e et 4e Collège au bord du plafond « tous chapitres vus » (4e : 1'901 > 1'900,
tests/poids.html ROUGE sur master 530899c ; 3e : 1'784 / 1'784) : ne pas relever, alléger ; (6) France : plafond « tous chapitres
vus » = mesure de master 530899c + 15 Ko, comme le Collège.

**Ce qui a été fait.** `tools/minijs.py` (minification du code publié, docs/ seulement) serre les espaces : entre deux éléments,
l'espace n'est gardé que si les coller changerait le code (deux mots — identifiants, nombres, mots-clés, drapeaux d'une
expression régulière —, `+ +`, `- -`, `/ /` et `/ *`, `/` puis un mot, `<!`, `->`, `</`, `?.`, chiffre puis point) ;
autour de `= , ; : ( ) { } ? + * < >`… il disparaît. Sauts de ligne tous gardés (numéros de ligne des erreurs, points-virgules
automatiques inchangés), chaînes, gabarits et expressions régulières intacts, rien n'est renommé. Le chargeur de index.html
garde l'ancienne règle (`serre=False` : lu par des expressions régulières de tools/poids.py et des tests). Sources, dist/ et
pages de test : inchangés. Aucun contenu, aucune fonction, aucun plafond touchés ; −12 % brut, −3,5 % gzip.

Pistes de contenu (doublons, corrigés embarqués, données différées, chapitres « enrichissement » qui tirent des voisins) :
NON entamées, gardées en réserve : les espaces serrés donnent 25 à 72 Ko gzip à TOUTES les classes sans changer une seule
question (empreinte identique, contrôlée), là où chaque piste de contenu toucherait aux questions servies. Gain UNIQUE : la
prochaine fois, il faudra passer aux pistes de contenu (ou aux « écrans rarement ouverts » hors de start.js, § Essais du 06.12).

| Classe | Premier chargement : avant → après (gain) | Plafond, reste | Tous chapitres vus : avant → après (gain) | Plafond, reste |
|---|---|---|---|---|
| nouvel élève | 729 → 704 (−25) | 737, reste 33 | — | — |
| 9e | 1'128 → 1'088 (−40) | 1'133, reste 45 | — | — |
| 10e | 1'344 → 1'296 (−48) | 1'348, reste 52 | — | — |
| 11e | 1'403 → 1'353 (−50) | 1'460, reste 107 | 1'477 → 1'425 (−52) | 1'477, reste 52 |
| 1re Collège | 1'499 → 1'445 (−54) | 1'564, reste 119 | 1'592 → 1'534 (−58) | 1'592, reste 58 |
| 2e Collège | 1'597 → 1'539 (−58) | 1'635, reste 96 | 1'664 → 1'604 (−60) | 1'664, reste 60 |
| 3e Collège | 1'757 → 1'695 (−62) | 1'763, reste 68 | 1'784 → 1'721 (−63) | 1'784, reste 63 |
| 4e Collège | 1'872 → 1'806 (−66) | 1'879, reste 73 | 1'901 → 1'834 (−67) | 1'900, reste 66 |
| MP 1re | 1'503 → 1'449 (−54) | 1'511, reste 62 | 1'523 → 1'469 (−54) | 1'528, reste 59 |
| MP 2e | 1'488 → 1'435 (−53) | 1'496, reste 61 | 1'509 → 1'455 (−54) | 1'514, reste 59 |
| MP 3e | 1'839 → 1'774 (−65) | 1'890, reste 116 | 1'904 → 1'837 (−67) | 1'909, reste 72 |
| MP 4e | 1'953 → 1'884 (−69) | 2'005, reste 121 | 2'019 → 1'948 (−71) | 2'024, reste 76 |
| France 6e | 1'299 → 1'254 (−45) | 1'670, reste 416 | — | — |
| France 5e | 1'614 → 1'557 (−57) | 1'704, reste 147 | — | — |
| France 4e | 1'669 → 1'610 (−59) | 1'735, reste 125 | — | — |
| France 3e | 1'730 → 1'669 (−61) | 1'760, reste 91 | 1'760 → 1'698 (−62) | 1'775, reste 77 |
| France 2nde | 1'998 → 1'927 (−71) | 2'066, reste 139 | 2'043 → 1'971 (−72) | 2'058, reste 87 |
| France 1re | 1'988 → 1'918 (−70) | 2'056, reste 138 | 2'017 → 1'946 (−71) | 2'032, reste 86 |
| France Tle | 1'996 → 1'926 (−70) | 2'049, reste 123 | 2'035 → 1'963 (−72) | 2'050, reste 87 |

Ko gzip (tools/poids.py taille ; avant = master 530899c construit le 10.12). Plafonds inchangés (aucun relevé, aucun abaissé).
**Plafond « tous chapitres vus » France posé** (tests/poids.html, PLAFOND_TV_KO) : 3e 1'760 + 15 = 1'775, 2nde 2'043 + 15 =
2'058, 1re 2'017 + 15 = 2'032, Tle 2'035 + 15 = 2'050 (mesures de master 530899c, avant l'allègement). France 6e–4e : pas de
chapitre différé, « tous chapitres vus » = premier chargement, déjà plafonné.

Vérifications : tools/poids.py ordre (toutes les classes : segments dans l'ordre des sources, empreinte des questions, leçons,
catalogue et registres IDENTIQUE aux sources, au premier écran et après le paquet x ; tout le code), page de contrôle qui
exécute les 222 segments publiés dans l'ordre (aucune erreur de syntaxe ni d'exécution, paquets x et v compris),
tests/poids.html, tests/suisse.html (référence non régénérée), separation, chapitre_classe, test_paquets, test_hors_ligne : verts ; suite complète : seul plusdefi.html rouge, déjà rouge sur master.

## CSS publié minifié ; état des lieux 9e–10e (11.12 nuit, /entretien ; rapport tools/archive/entretien_sonde_11-12.md)

Marges avant : 9e 4 Ko (1'129 / 1'133), 10e 6 Ko (1'342 / 1'348), après le lot difficulté + formes (agent/integration).
**Appliqué** : bloc <style> de docs/index.html minifié (tools/minijs.py minicss : commentaires, blancs, espaces autour de
{ } ; — jamais dans les chaînes) ; dist/ et pages de test gardent le CSS source. **−12 Ko gzip pour chaque classe** :
9e 1'117 (marge 16), 10e 1'330 (marge 18), 11e 1'354, nouvel élève 694. Contrôle : tests/poids.html (règles lues par
Chromium, cssText identique ; POIDS.css écrit par build.py). Plafonds inchangés.
**Proposé** : defis.js par classe (132 Ko gzip commun, environ 70 % pour des notions au-delà de la 10e : −60 à −90 Ko en
9e et 10e) ; lessons2.js et act_manip2.js (parties 11e+ à isoler) ; perco.js à examiner.

## defis.js par classe (11.12 nuit, /entretien ; rapport tools/archive/entretien_defis_11-12.md)

**Fait** : src/defis.js découpé en morceaux « @paquet » : outils communs dans DEFX (code commun), un IIFE par groupe de classes
qui complète DEFIS (= OUT), fin commune (enregistrement : DEFIS[id] seulement si GEN[id]). Critère : une classe charge les défis
dont elle a le générateur (chapitres différés compris) ; ids enregistrés et tirages identiques pour les 18 classes.
Morceaux (build.py RETIRE_0212) : commun 84 ids ; @1 10p ; @2 paquet 14 sans collège FR ; @3 paquet 15 sans collège FR ;
@4 paquet 15 sans France ; @5 mp34 sans France. Contrôle permanent : tools/poids.py ordre (« défis (DEFIS) … aucun manquant »).
**Poids** : 9e 1'129 → 1'082 (marge 4 → 51), 10e 1'332 → 1'289 (16 → 59), nouvel élève −48, 11e–2e et MP 1re–2e −42, France
collège −42, lycée −21, MP 4e +6 (tout chargé, 6 segments). Plafonds inchangés.
**Reste possible** : critère « catalogue » (la 9e garde 84 défis à cause des GEN communs de generators.js / gen2 / gen3).

## Marge 9e + 5 Ko (14.12, décision de l'enseignant)
Suite complète du 14.12 sur agent/contenu (erreurs mathématiques des lecteurs critiques, 60 corrections dans les générateurs,
+ fusion robot / « : ») : premier chargement 9e 1'134 Ko gzip > plafond 1'133 Ko (mesure 06.12 1'118 + marge 15), seul échec
des 129 pages. Choix de l'enseignant : plafond 9e = 1'118 + 15 + 5 Ko (tests/poids.html, PLAFOND_KO[9]) ; l'allègement du
premier chargement de la 9e est à confier à /entretien après l'ouverture. Les autres classes gardent leur marge commune.

## Marge 1re Collège « tous chapitres vus » + 5 Ko (14.12 soir, décision de l'enseignant)

Les 233 indices de forme de 1re Collège restés en attente (tools/archive/indices_1re_en_attente_14-12.txt : factor2, ineq2,
polyop, optim, morceaux, sysgraph, sysineq, implication, contrex, tradalg, ensembles, modaff, transf) coûtent ≈ 5 Ko gzip ;
le profil « 12, tous chapitres vus » n'avait plus que 1 Ko de marge. Plafond PLAFOND_TV_KO[12] relevé de 5 Ko (tests/poids.html),
plutôt qu'un chargement des indices à la demande (reporté après l'ouverture). Classe du MUST.

## Solutions non entières (FRAC_NE) : 11 + 5 Ko, 12 + 7 Ko (14.12 soir, décision de l'enseignant)
Règle du 13.12 (part de solutions non entières par niveau, 11e CO et 1re Collège) : 25 formes FRAC_NE (paquet 11s), quota
dans le moteur, diagnostic de la fraction à l'envers ≈ 6–7 Ko gzip. Mesure après fusion : « 11, tous chapitres vus »
1'481 Ko (plafond 1'477), « 12 » 1'604 Ko (plafond 1'597). Compacter ne gagnait que 1–2 Ko. L'enseignant a accepté de relever
(« ok for raising the ceiling ») : 11 → + 5 Ko, 12 → + 7 Ko (en plus des + 5 Ko des indices de 1re). Les vrais N3 de 1re
(≈ 8–10 Ko) ne sont PAS couverts par cette marge : nouvelle décision nécessaire.

## 12 + 2 Ko (15.12 nuit, CONFIRMÉ par l'enseignant le 15.12)
Après fusion des correctifs du 14.12 (listBreak, glueDots, style .qtag) et de la fusion des pièges en double (fusionPieges) :
« 12, tous chapitres vus » 1'605 Ko pour un plafond de 1'604 (+ 1 Ko). Relevé de + 2 Ko en l'absence de l'enseignant (règle :
option recommandée, notée et signalée). À confirmer ou à annuler (retirer le « + 2 » de tests/poids.html et compacter).

## 11 + 14 Ko (15.12, relevé en l absence de l enseignant, CONFIRMÉ le 15.12 soir)
Après fusion de 11C05 complet (vrais N3, pas à pas, leçons de 11e : ≈ + 9,5 Ko, malgré le morceau « 11o » qui allège 9e, 1re, MP
et France), des indices de forme utemps (10e, chargés en rappel : + 0,4) et de la lecture critique 11e ch. 3 (+ 1,0) :
« 11, tous chapitres vus » 1'493,49 Ko pour un plafond de 1'482. Relevé de + 14 Ko (→ 1'496) : contenu fusionné + 0,5 Ko pour
remettre aireprisme-inv (N3 de vol retiré le 15.12) + 1 Ko de marge. Règle : option recommandée, notée et signalée.
À confirmer ou à annuler (retirer le « + 14 » de tests/poids.html et faire alléger par /entretien).

