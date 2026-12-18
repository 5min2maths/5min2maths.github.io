# Belles maths partout, phase 2 (/contenu, nuit du 18.12, branche agent/contenu)

Suite de la phase 1 (9e–2e C, rapport `contenu_belles_maths_17-12.md`). Ordre suivi :
- vérification de la section `maths_texte` sur master ;
- France 6e → Tle (fr_*.js, en commençant par fr_act.js) ;
- 3e–4e Collège et MP (ch3c_*, ch4c_*, act_col34*, riche_col34.js, ch_mp*.js).

## 0. Master après les fusions de la nuit

Le compte sur master (a788dc97) donne 9e 0, 10e 1, 11e 3, 1re C 3 et 2e C 7. Ce sont les consignes de saisie déjà en
exceptions justifiées. Aucun nouveau cas : la section est verte.

## Comptes avant / après

Les comptes viennent du détecteur `tests/belles_maths.js`. Les tirages sont réels, aux niveaux 1–4, avec les graines 1–3,
c'est-à-dire les mêmes paramètres que la section. L'unité est le cas (forme × champ × type).

| Classe | Avant | Après | Reste |
|---|---:|---:|---|
| FR 6e | 9 | **0** | — (stricte) |
| FR 5e | 32 | **0** | — (stricte) |
| FR 4e | 41 | **0** | — (stricte) |
| FR 3e | 76 | **1** | exception : touche « 10^3 » (stricte) |
| FR 2nde | 113 | **3** | exceptions : consignes « 10^3 », « x > 2 », « x > 4 » (stricte) |
| FR 1re | 385 | 149 | comptée, pas stricte |
| FR Tle | 807 | 299 | comptée, pas stricte |
| 3e C | 395 | 128 | comptée (nouvelle dans la section) |
| 4e C | 640 | 219 | comptée (nouvelle dans la section) |
| MP 1 | 20 | **1** | exception : « 10^3 » (stricte) |
| MP 2 | 47 | **5** | exceptions : « 10^3 », « x > 2 », geocomb ×3 (voir plus bas) (stricte) |
| MP 3 | 140 | 10 | comptée : 6 consignes ou exceptions déjà admises, 4 vrais restes (eqirrmp, logdef, eqexp, croissexp) |
| MP 4 | 252 | 20 | comptée : 7 consignes ou exceptions, 3 « N·m » (unité, faux positif du détecteur), 10 vrais restes |
| 9e / 10e / 11e / 1re C / 2e C | 0 / 1 / 3 / 3 / 7 | inchangé | strictes depuis la phase 1 |

Au total, 2'957 → 835 cas (−72 %). Les classes strictes (`NETTES`) sont maintenant 9e, 10e, 11e, 1re C, 2e C,
FR 6e → 2nde, MP 1 et MP 2. La section compte aussi 3e C, 4e C et MP 1–4, sans échec pour les classes non strictes.

## Exemples

- Indice France :
  - avant : « Seul x est au carré : 3 × 4², pas (3 × 4)². »
  - après : « Seul \(x\) est au carré : \(3 \times 4^2\), pas \((3 \times 4)^2\). »
- Piège de dérivée :
  - avant : « (√u)' = u'/(2√u) : le 2 se simplifie. »
  - après : « \((\sqrt{u})' = \frac{u'}{2\sqrt{u}}\) : le 2 se simplifie. »
- Leçon active (4e C) :
  - avant : « f'(x) = (2(x − 1) − (2x + 1)) ÷ (x − 1)² = −3 ÷ (x − 1)², donc f'(3) = −3/4. »
  - après : le même calcul en une formule, avec \(-\frac{3}{4}\).
- Chaîne de générateur :
  - avant : "Résous " + b + "x + k = " + S
  - après : "résous \\(" + D(b) + "x + k = " + D(S) + "\\)"
  - Dans une formule, le nombre passe par la version TeX (`D` : `{,}` et `\text{'}`), jamais par la version texte (`T`).
- Corrections au passage :
  - avant : « 3x² + -1x + -2 = -2 » ; après : \(3x^2 - x - 2 = -2\) (fr_act, fimg) ;
  - « −1x » → « −x » ;
  - avant : « 3x + -60 » ; après : \(3x - 60\) (trigo 2e C / MP).

## Méthode et contrôles

- Réécriture en `\( \)` sans toucher au sens ni aux nombres, en trois passes :
  - à la main, par listes de remplacements exacts (compte vérifié, environ 300 textes) ;
  - convertisseur de littéraux (419 textes) ;
  - convertisseur de chaînes concaténées (138 chaînes, garde-fous de bord et valeurs sûres en TeX).
- Testeur avant/après :
  - graines 1–10 et 18 classes, soit 96'480 questions et 12'094 leçons par passage ;
  - aucune réponse (spec), aucun piège, aucune étape attendue, aucun choix ni code changé ;
  - les textes ne changent que par leur mise en forme ; les « nombres changés » restants viennent de l'exposant écrit ² devenu `^2` ou de ½ devenu `\frac{1}{2}`, et ont été relus.
  - Le dernier passage, comparé à master sur 96'480 questions : 0 spec changée, 0 question absente.
- Le testeur a attrapé deux erreurs du convertisseur de chaînes, corrigées avant commit : une réponse attendue d'un piège (TX « cos(kx) ») et une réponse d'étape (« sin(ax)/a ») mises en TeX ; trois `M("\\(…")` en double enveloppe.
- MathJax : les 2'010 formules nouvelles (bilan final, toutes classes, par rapport à master) ont été compilées par le vrai MathJax de l'app, avec 0 erreur.
- Détecteur (`tests/belles_maths.js`), deux nouveaux cas tolérés :
  - le code Python affiché (`<pre class="py">`, algorithmique de 2nde) : c'est du code, pas des maths ;
  - les produits d'unités (g × cm³).

## Exceptions ajoutées (EXC_BM)

- `affine|N3|f-sup-g-droites|énoncé|calcul en clair` : la consigne de saisie « x > 2 », au niveau 3 (FR 2nde, MP 2).
- `geocomb|N1|equilateral|piège|…` ×3 :
  - le piège « C'est √(4k² − k²) = k√3. » est écrit dans `src/ch1c_geo.js` ;
  - ce fichier de 1re C était réservé cette nuit à l'agent /entretien ;
  - à mettre en `\( \)` après sa fusion, puis retirer les trois exceptions.

## Non forcé (signalé)

- Étiquettes de figures (SVG, `lab`, aria) :
  - act_col34 « parabole y = x² et une droite » et « y = x² − 2x : partie sous l'axe » ;
  - fr_2nde « parabole y = x² » ;
  - ch4c_ana « aire entre y = 2x et y = x² » ;
  - visu.js « rectangles sous la courbe y = x² ÷ 4 ».
  - C'est du texte SVG, pas de MathJax : chantier /app si on veut des formules dans les figures.
- Messages de manipulation des leçons du cycle :
  - act_manip.js:161 « −x + 3 = 0 donne x = 3 … » et act_manip2.js:796 « 10 + x = 3x … » ;
  - ils sont relevés seulement en France ;
  - `$hint` compose bien le TeX, donc c'est faisable, mais ce sont des manipulations partagées 9e–11e : à voir avec /app.
- Fichiers de 1re C (autre agent cette nuit) :
  - restes relevés en France : ch1c_eq (Δ / formule, « somme et produit »), ch1c_f2b (a > 0 et Δ < 0), ch1c_alg (sommet), riche_1c, act_eq1c ;
  - une seule ligne touchée en début de nuit : l'indice « consecutifs » de ch1c_eq.js, fusionnable sans conflit (vérifié).
- Consignes de saisie : elles restent en texte brut, par principe (« tape 10^3 », « Réponds par exemple « x > 4 » »).

## Ce qui reste (FR 1re–Tle, 3e–4e C, MP 3–4)

- Environ 75 % du reste sont des chaînes concaténées dans les générateurs d'analyse (ch3c_ana, ch4c_ana, defis, riche_col34). FR 1re et Tle tirent aussi dans ces générateurs. Les principales :
  - corrigés « f'(x) = … » construits morceau par morceau ;
  - « y = m(x − x₀) + f(x₀) » ;
  - « x = ±… » ;
  - produits scalaires « u · v » ;
  - binomiale « C(n ; k) · pᵏ ».
- Le convertisseur de chaînes les refuse quand une valeur insérée n'est pas sûre en TeX : nombre en texte (`T`, `nbT`, `dS`) ou expression déjà mise en forme (`pT` avec ² et −).
- Il faut les reprendre forme par forme, en passant par les variantes TeX (`D`, `xm`, `poly`). Comptez environ 2 nuits pour FR 1re–Tle et 3e–4e C.
- MP 3–4 : environ 14 vrais restes, à reprendre en même temps que la mise en mode strict de MP 3–4. Il faudra aussi apprendre au détecteur l'unité « N·m » (une lettre de chaque côté, aujourd'hui non tolérée).

## Fichiers

- Commits par lot (France / partagés / 3e–4e C et MP / détecteur), fusionnables séparément dans l'ordre.
- Références : suisse (238 notions-profils) et France (225) régénérées. Les changements voulus sont les textes d'indices, de pièges et de leçons.
  - La référence suisse de master (a788dc97) était celle de la branche contenu-maths seule.
  - La fusion avait écarté les régénérations des figures 10e et des attributs 10e (grandmanq, polyreg, angtri, vitesse, racenc…).
  - Elle est réalignée sur le code ici.
- Poids : 9e 1'136 Ko (reste 2, inchangé), 10e 1'345 Ko (reste 3), toutes les classes sous leur plafond.
- Suite complète (131 pages, rebasée sur 11f0f74f) : verte après adaptation de `tests/recalc_oracles_fr.js` (trigrad « encore tourné de π/2 » et autodnb « f(x) = ax² + b » écrits en TeX : 102 + 18 questions non reconnues, aucune réponse fausse). recalcul_fr : 7'650/7'650 recalculées, 0 désaccord.
