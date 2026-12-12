# /entretien — allègement 3e–4e Collège et plafond « tous chapitres vus » France (10.12.2026)

Branche `agent/entretien` (non publiée), partie de master 530899c. Décisions de l'enseignant du 09.12 soir, points 6 et 7
(tools/ETAT.md). Détails et mesures : tools/poids.md § « Allègement 3e–4e Collège : espaces serrés ».

## Constat (master 530899c, construit le 10.12)

tests/poids.html ROUGE : « 15 : tous chapitres vus 1901 Ko gzip > plafond 1900 Ko ». Toutes les classes du Collège étaient
à 0–1 Ko de leur plafond « tous chapitres vus » (11e 1'477 / 1'477, 1re 1'592 / 1'592, 2e 1'664 / 1'664, 3e 1'784 / 1'784),
9e et 10e à 4–5 Ko de leur plafond du premier chargement.

## Ce qui est fait

1. **Espaces serrés dans le code publié** (`tools/minijs.py`, `_colle`, paramètre `serre`) : la minification de docs/
   ne garde un espace entre deux éléments que si les coller changerait le code (deux mots ; `+ +`, `- -` ; `/ /`, `/ *`,
   `/` puis un mot ; `<!`, `->`, `</`, `?.`, chiffre puis point). Sauts de ligne, chaînes, gabarits, expressions régulières :
   intacts ; rien n'est renommé. Chargeur de index.html : ancienne règle (`serre=False`, lu par des expressions régulières
   de tools/poids.py). −12 % brut, −3,5 % gzip, **−25 à −72 Ko gzip par classe**. Aucun contenu ni aucune fonction changés ;
   sources, dist/ et pages de test identiques.
2. **Plafond « tous chapitres vus » France** (tests/poids.html, PLAFOND_TV_KO) = mesure de master 530899c + 15 Ko :
   3e 1'775, 2nde 2'058, 1re 2'032, Tle 2'050. Noté dans tools/poids.md.

Contrôle de sûreté ajouté en route : aucune expression régulière littérale après `)` ou `}` dans src/ (cas où la
minification pourrait la prendre pour une division et serrer ses espaces) ; aucune lecture du texte des fonctions
(Function.toString) dans src/.

## Poids (Ko gzip, tools/poids.py taille)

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

Aucun plafond relevé ni abaissé. Pistes de contenu (doublons, corrigés, données différées, chapitres « enrichissement ») non
entamées, en réserve : le gain des espaces est unique.

## Tests

- tools/poids.py ordre : 63 contrôles verts (toutes les classes, premier écran et après le paquet x, tout le code) :
  segments dans l'ordre des sources, empreinte (questions à graines fixes, leçons, catalogue, registres) identique aux sources.
- Page de contrôle provisoire (non gardée) : les 222 segments publiés exécutés dans l'ordre, sans aucune erreur (paquets x
  et v compris), comme avec l'ancienne minification.
- tests/poids.html (vert, plafonds France compris), suisse (référence non régénérée), separation, chapitre_classe,
  tools/test_paquets.py, tools/test_hors_ligne.py : verts.
- Suite complète (tools/run_tests.sh, 123 pages, 27 min) : 1 échec, tests/plusdefi.html, DÉJÀ rouge sur master (régression
  connue des notions litecr / litinterp / litequiv, traitée par la session principale ; page sur les sources, non touchées ici).

## À décider

Rien de bloquant. Les plafonds n'ont pas été abaissés : toutes les classes ont 33 à 119 Ko de marge au premier chargement et
52 à 87 Ko en « tous chapitres vus ». À revoir au gel du 20.12 (garder ou recaler « mesure + 15 »). Gain unique : la
prochaine fois, pistes de contenu ou écrans rarement ouverts hors de start.js (tools/poids.md).
