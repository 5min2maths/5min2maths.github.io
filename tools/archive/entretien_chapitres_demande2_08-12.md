# /entretien — chapitres à la demande 2 : MP, minéraux (08.12.2026 après-midi)

Branche `agent/entretien` (non publiée), partie de master c7c4f24. Suite du travail du matin
(`entretien_chapitres_demande_08-12.md`). Mécanisme, choix et tableau complet : `tools/poids.md`
§ « Chapitres à la demande 2 ».

## 1. MP 1re à 4e (priorité)

**Ce qui ne peut pas être différé** : les générateurs (ch_mp2/3/4.js). GEN[id] est lu au chargement (defis.js n'enregistre les
défis d'une notion que si GEN[id] existe) et à la planification (séance, carte, reprise filtrent sur GEN[id]). Un générateur
différé changerait le catalogue et les défis. Il faudrait refondre le moteur.

**Différé** :

| Fichier | Contenu | Chapitre |
|---|---|---|
| riche_mp2.js (2e partie) | banques RICH de la MP 2e (affmp2, trigmp2, statmp2) | `@paquet mp` + `@chapitre RICH_mp` : **sorties du code commun** (elles étaient chargées par toutes les classes, nouvel élève compris) |
| riche_mp1.js | banque cnmp1 | `@chapitre RICH_mp` (fichier entier) |
| riche_mp34.js | banques MP 3e et 4e (eqmp3, logmp3, volmp3, vecmp4, fctmp4) | `@chapitre RICH_mp` (fichier entier) |
| act_mp34.js | leçons actives des 25 notions MP 3e / MP 4e | outils au socle (AMP34H) + 2 chapitres (MP 3e A–D, MP 4e E–J) |

`RICH_mp` est une pseudo-notion. Elle n'est jamais « vue » ni « en classe », donc ces banques ne se chargent qu'avec tous les
chapitres de la classe, c'est-à-dire pour la préparation d'évaluation et le Jour J (Chap.need(null), déjà en place). Les trois
chapitres partagent la pseudo-notion : la fermeture du chargeur les exécute toujours dans l'ordre des sources. L'ordre des clés de
RICH, et donc le départage de richChapter, reste celui des sources. Aucune banque n'est enregistrée après riche_mp34.js, et une
banque « mp » ne peut pas être à égalité avec une banque d'une autre filière (bonus de filière de 0,5).

engine.js applique colonBreak (deux-points) aux leçons actives qui arrivent par un chapitre chargé après le lancement
(événement m2m-chap, une fois par leçon). France : les nouveaux morceaux restent hors des classes françaises (RETIRE_0212).

**Gain (Ko gzip, premier chargement)** : MP 1re 1'510 → 1'490, MP 2e 1'496 → 1'475, MP 3e 1'889 → 1'826, MP 4e 2'004 → 1'940.
Toutes les autres classes : −14 Ko (banques MP 2e sorties du code commun).

## 2. 9e, 10e, nouvel élève

Rien de différé. Les −14 Ko du code commun leur laissent 16 à 17 Ko de marge. Leurs banques RICH propres (riche_9, riche_10) sont
en partie sans filière et servies à d'autres classes : les différer changerait l'ordre de RICH (départage de richChapter). Les
leçons actives act_9a/b et act_10a/b pourraient l'être, comme act_mp34, si la marge redevenait serrée.

## 3. France

fr_act.js n'est pas découpé (temps). Il reste 34 Ko en 3e et 39 Ko en Tle après les minéraux. Le découpage est possible par le même
mécanisme : les morceaux fr6…fr12 sont des formes VARX et des défis PROBX par notion, comme les « prête pour le test » du Collège.

## 4. Minéraux (agent/app, v3) : FUSIONNÉS

Fusion sans conflit de code (ETAT : les deux côtés gardés). Toutes les classes restent sous leur plafond (+1 à 2 Ko gzip) ; aucun
plafond relevé.

| Classe | Premier chargement / plafond | Reste |
|---|---|---|
| nouvel élève, 9e, 10e | 721 / 737, 1'116 / 1'133, 1'332 / 1'348 | 16, 17, 16 |
| 11e, 1re, 2e, 3e, 4e Collège | 1'375 / 1'460, 1'471 / 1'564, 1'568 / 1'635, 1'729 / 1'763, 1'843 / 1'879 | 85, 93, 67, 34, 36 |
| MP 1re, 2e, 3e, 4e | 1'492 / 1'511, 1'477 / 1'496, 1'827 / 1'890, 1'942 / 2'005 | 19, 19, 63, 63 |
| France 6e → Tle | 1'282 … 2'010 | 34 (3e) à 388 (6e) |

**Plafond « tous chapitres vus »** (à décider, non imposé) : 11e 1'449, 1re 1'564, 2e 1'636, 3e 1'756, 4e 1'872 ; MP 1re 1'512,
2e 1'498, 3e 1'893, 4e 2'007. Pour les MP, ces nombres dépassent de 1 à 3 Ko les plafonds actuels du premier chargement. Avec la
proposition (mesure du 08.12 + 15 Ko), la mesure de référence serait celle-ci.

## Tests

- `tools/poids.py ordre`, toutes les classes, avant la fusion : vert. L'empreinte est identique aux sources une fois tous les
  chapitres chargés, et chaque chapitre ne touche que ses notions. Pour une clé RICH.*, le contrôle accepte une pseudo-notion
  RICH_*. L'élève type du contrôle 2 prend ses notions dans les chapitres de vraies notions.
- `tools/test_paquets.py`, nouvelle section MP 3e : socle seul, séance sans tirage hors chapitre, préparation (richChapter →
  eqmp3, logmp3, cnmp1, affmp2), Jour J, leçon active eqbic chargée à l'ouverture (deux-points traités), chapitre en classe et
  notion travaillée sans les banques RICH. Résultat : vert, 42 contrôles.
- `tools/test_hors_ligne.py` : MP 3e hors ligne (leçon active et banques depuis le cache du service worker) : vert.
- Suite complète après la fusion des minéraux (`tools/run_tests.sh`, 122 pages, dont poids.html, suisse.html sans régénérer la référence, france, séparation, mineraux.html, et `poids.py ordre` toutes classes) : **aucun échec**.
