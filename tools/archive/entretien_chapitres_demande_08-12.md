# /entretien — chapitres à la demande (08.12.2026)

Branche `agent/entretien` (non publiée). Décision de l'enseignant du 08.12 : « c'est essentiel pour l'app », avant le 20.12.
Plan, mécanisme et budget : `tools/poids.md` § « Chapitres à la demande ».

## Étape 0 : fusions

| Branche | Résultat |
|---|---|
| histoires-365 (365 histoires, 369 trésors, paquet x ; contient agent/app-visu7, lot 7 des visualisations) | fusionnée (315145a) |
| agent/app-visu7 | déjà contenue dans histoires-365 (rien à fusionner) |
| agent/app-ios (stockage durable, statistiques) | fusionnée (0fb7a5c ; conflit ETAT résolu en gardant les deux côtés) |
| agent/app (minéraux v3) | **BLOQUÉE** : +1,7 Ko gzip par classe ; le 08.12 au matin, la 1re Collège passait à 1'565,0 pour un plafond de 1'564. Après les chapitres à la demande, les classes du Collège ont de la place, mais **les MP n'en ont plus** (14mp 1'889 / 1'890, 13mp 1'495 / 1'496, 12mp 1'509 / 1'511, 15mp 2'003 / 2'005) : elle les ferait dépasser. Reste en attente. |

Correctifs après les fusions (0ba36a4) :
- **tests/visu.html** : « bouton ▶ absent » sur #v-debit. Cause : Chromium ignore **sans rien dire** tout `history.replaceState` au-delà de 200 appels en 10 s. Le lot 7 a fait passer la page à 200 appels pile, donc #v-debit ne s'ouvrait plus. Correction : helper `vLien(k)`, un seul replaceState par lien (plus de retour à l'adresse nue entre deux liens), avec contrôle que l'adresse est bien posée. La page fait maintenant 7 appels au lieu de 15 dans le texte, environ 100 à l'exécution.
- **vraisemblance** :
  - faux positifs dus aux nouveaux trésors et histoires : `RE_ZERO` n'est plus appliqué avant « (au lieu de », `10ⁿ|exposant` est ajouté aux exceptions POSQ, et « de les / à les » est accepté devant un infinitif ;
  - une reformulation : hist-346, « Quel nombre de tours (pas forcément entier)… ».

## Étape 1 : chapitres à la demande

**Mécanisme** (build.py, index.html, app.js). Une marque `// @chapitre ids…` dans un morceau de classe fait de ce morceau un segment à part ; `// @chapitre -` revient au morceau ordinaire. Le drapeau `CHAPITRES_DEMANDE` (dans build.py) remet la construction d'avant s'il est à False.

Le chargeur utilise une table K (segment → notions). Avant le premier écran, il ne charge que les chapitres utiles :
- notions « en classe » ou en préparation ;
- notions déjà travaillées ;
- plus la **fermeture** : un chapitre antérieur qui partage une notion est toujours chargé avant (l'ordre des formes VARX ne change donc pas).

Les autres chapitres passent par `window.loadChap(ids)` (séquentiel, arrêt au premier échec, événement « m2m-chap »).

Dans l'app, `Chap.need(ids, suite)` couvre :
- la séance (notions restantes du programme) et la leçon d'une notion ;
- le carnet « À polir » ;
- tous les chapitres de la classe pour : préparation et Jour J, compétences et Mon butin, positionnement, « En ce moment en classe », la mine, Explorer au hasard.

Pendant le chargement, l'écran affiche « Chargement du chapitre… ». Hors ligne, si le chapitre n'a jamais été chargé : toast « Pas de connexion… » et retour à l'accueil. Filet de sécurité : un tirage dans un chapitre absent est noté dans `window.__chapMiss` (les tests vérifient qu'il reste vide) et le chapitre est chargé.

**Découpage** :

| Classe | Morceau | Découpage |
|---|---|---|
| 11e | 11o, riche_11c.js | 6 chapitres ; les libellés de 11e (CO_X) restent au socle, ainsi que les probabilités (RICH.prob11) |
| 1re Collège | 12o, riche_1c.js | 10 chapitres, dont les formes MA2 et fimg |
| 2e Collège | 13o, riche_2c.js | 10 chapitres, découpés en IIFE successives (outils partagés C2C13, registres posés par chapitre) |
| 3e Collège | 14o, riche_col34.js | 6 chapitres, même méthode (C34C14) |
| 4e Collège | 15o, riche_col34.js | 8 chapitres, même méthode (C34C15) |

Outil : `tools/decoupe_chap.py`, qui relève les noms de premier niveau et génère les IIFE.

**Trouvé en route** :
- `HINT_VAR.vol` (indices par forme de vol en 11e, 06.12) n'a **jamais été actif** : HINT_VAR est déclaré par engine.js, qui s'exécute après riche_11c.js. Une fois le chapitre chargé à la demande, ces indices s'activaient dans la seule version publiée (empreinte ≠ sources). Je les ai laissés inactifs (`const HINT_VOL11`, avec un commentaire). **À brancher par /contenu** ; cela change l'empreinte suisse de vol en 11e, et la référence devra être régénérée.
- Deux marques de 1re étaient incomplètes : T12.fimg est posé par le chapitre 4 et T12.sysgraph par le chapitre 5. Le contrôle « chaque chapitre ne touche que ses notions » de poids.py les a trouvées ; les marques sont complétées.

### Poids (Ko gzip, premier chargement d'un élève de la classe)

| Classe | Avant (08.12 après fusions) | Après : sans chapitre en cours | Plafond | Reste | Tous chapitres vus |
|---|---|---|---|---|---|
| 11e | 1'452,4 | **1'386** | 1'460 | 74 | 1'461 |
| 1re Collège | 1'563,8 | **1'482** | 1'564 | 82 | 1'575 |
| 2e Collège | 1'631,5 | **1'580** | 1'635 | 55 | 1'648 |
| 3e Collège | 1'761,1 | **1'740** | 1'763 | 23 | 1'768 |
| 4e Collège | 1'876,0 | **1'855** | 1'879 | 24 | 1'884 |
| nouvel élève | 730,0 | 732 | 737 | 5 | — |
| 9e | 1'125,7 | 1'128 | 1'133 | 5 | — |
| 10e | 1'341,4 | 1'344 | 1'348 | 4 | — |
| 12mp | 1'507,3 | 1'509 | 1'511 | 2 | — |
| 13mp | 1'492,7 | 1'495 | 1'496 | 1 | — |
| 14mp | 1'886,5 | 1'889 | 1'890 | 1 | — |
| 15mp | 2'001,1 | 2'003 | 2'005 | 2 | — |
| France 6e → Tle | 1'291 → 2'019 | +2 | inchangés | 22 à 376 | — |

Les classes sans chapitre paient environ 2 Ko : la table K dans index.html (≈ 1 Ko) et le code Chap dans l'app. « Tous chapitres vus » est plus lourd qu'avant (+7 à +17 Ko), parce que la compression ne voit plus les répétitions d'un chapitre à l'autre.

**À DÉCIDER par l'enseignant** : le plafond s'applique désormais au premier chargement d'un élève sans chapitre en cours. Faut-il aussi plafonner « tous chapitres vus » ? Proposition : la mesure du 08.12 + MARGE_KO.

### Tests

Tous verts sauf mention :
- `tools/poids.py ordre` : **toutes les classes (49 contrôles)**. Empreinte identique aux sources après chargement de tous les chapitres. Aucun chapitre au premier écran sans notion travaillée. Chaque chapitre, chargé un à un, ne touche que ses notions. Un élève avec un chapitre en classe et une notion travaillée reçoit ces chapitres (et les antérieurs qui partagent une notion) avant l'accueil. Le catalogue est identique au premier écran.
- `tools/test_paquets.py`, section 1re Collège : séance (chapitres chargés avant la question, __chapMiss vide), préparation, À polir (erreur dans eq2, chapitre non chargé), compétences, chapitre en classe et notion travaillée, hors ligne sans le chapitre (service worker et cache HTTP contournés → message et accueil ; reconnecté → chargé), changement de classe 1re → 2e (socle de la 2e, aucun chapitre de 1re).
- `tools/test_hors_ligne.py` : chapitre différé chargé depuis le cache du service worker, hors ligne ; changement de classe hors ligne (attendu sans les chapitres).
- `tools/suisse_ref.py --voir` : **0 notion-profil changée sur 1'617**, sans régénérer la référence.
- Suite complète `tools/run_tests.sh` (120 pages, dont poids.html, suisse.html, france.html, séparation, visu, vraisemblance, parcours) : **aucun échec**.

## Étape 2

- `tools/suisse_ref.py --voir` n'affichait rien : la référence est un objet JS à clés non citées, et `json.loads` échouait toujours. Les lignes `"profil|notion": empreinte` sont maintenant relues par une expression régulière.
- `tests/parcours.html#section=niv10` : tirages graînés (Math.random mulberry32 et R.seed 20261208), donc plus de faux échec « quot-rel » au hasard.

## Ce qui reste

- **France (fr_act.js)** : pas découpée en chapitres. Les classes françaises ont 22 Ko de marge (3e) ou plus.
- **Minéraux (agent/app)** : bloqués par la marge des classes MP (1 à 2 Ko). Pistes : découper aussi les morceaux MP (riche_mp*.js, ch_mp*.js) en chapitres, ou alléger la table K.
- Plafond de « tous chapitres vus » : à décider.
- HINT_VAR.vol (11e) : à brancher par /contenu.
