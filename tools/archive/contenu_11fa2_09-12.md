# /contenu niveau 11e — 11FA2.01, .04, .05 (09.12.2026)

Mission : trois « Je sais… » du chapitre « 5. Calcul littéral » de 11e sans aucune question, alors qu'ils sont au champ
EVACOM 11e (« interpréter des expressions littérales et identifier celles qui sont équivalentes » ; conventions d'écriture
entre crochets = années antérieures, mais au référentiel de 11e).

## 1. Notion existante ? (vérifié avant de créer)

- `litconv` (src/perco.js, 10e, reprise en 11e) : conventions, interprétation, équivalence **au niveau 10e** (10FA1.01, .05,
  .06 : 3x², −x², une distributivité, « combien d'expressions égales à k(x + m) − x »). Pas de vocabulaire du monôme, pas
  d'identités, pas de vrai/faux justifié, interprétation sur des formes de 10e : ne couvre pas VRAIMENT les objectifs de 11e.
- `litelab` (écrire une expression) est le sens inverse de 11FA2.04 ; `monomes` (10e, révision) multiplie des monômes
  sans conventions ni vocabulaire.
→ Trois notions nouvelles, 11e seulement (CH: [11], FR: null, pas de MP), fin de `src/ch11_litt.js` (morceau
`ch11_litt.js@1`, paquet 11s : chargé à partir de la 11e, jamais en 9e–10e ; retiré en MP et en France : build.py RETIRE_0212).

Étalons : dossier « Calcul littéral » de 11e de l'enseignant (vocabulaire des monômes, « exprime à l'aide d'un monôme »,
« expressions équivalentes », « interpréter une expression », « trouve l'erreur »), révision EVACOM (croix devant chaque
expression égale à (x − 3)²), plan de séquence (séance « Expressions équivalentes, interpréter, erreurs » : un essai
réussi ne prouve rien, un contre-exemple suffit), champ EVACOM 11e LS. Aucun fichier de notes ouvert.

## 2. Fait

| Notion | Code | N1 | N2 | N3 | Défi |
|---|---|---|---|---|---|
| `litecr` Règles et conventions d'écriture | 11FA2.01 | écrire court (3 · x · (−2) · x), degré d'un monôme, partie littérale, quelle écriture est égale (QCM) | écrire long (deux lettres, exposants), monôme semblable / opposé, lire une convention (−3x², (−3x)², 4x³ pour x négatif), une seule égalité fausse | exprimer par un monôme (pavé, cube, triangle), degré d'un polynôme à deux lettres, laquelle vaut V pour x = t | pavé 2a·3a·4b ; cube d'arête kx |
| `litinterp` Interpréter une expression | 11FA2.04 | que représente 2L + 2l, 6a², πr² (rectangle, cube, cercle), prix au marché, âges | quelle expression (cinéma avec bon, « triple de l'entier qui précède n », périmètre, taxi), sens du coefficient (fitness, téléphone, vélo, électricité), entiers (2n + 1, n(n + 1)…) | L² + l², cylindre, quart de disque ; combien d'expressions justes (périmètre, aire du cube, 3 entiers consécutifs, prix) ; programme de calcul ↔ expression | deux formules de fitness |
| `litequiv` Expressions équivalentes | 11FA2.05 | laquelle est égale à k(x − m) ± x, contre-exemple (A − B pour x = t), « un essai ne prouve rien » / « un contre-exemple suffit » | combien sont égales à (x ± a)², intrus (identités, linéaire), vrai ou faux justifié (4 justifications) | combien sont égales à (px ± q)², trouver k ((x + a)² − (x − a)² = kx…), même valeur sans être équivalentes, vrai ou faux justifié (identités) | essai à x = 0 puis contre-exemple ; A = (x + a)² − x² et B = a(2x + a) |

Chaque question : pas à pas, pièges diagnostiqués (chaque mauvaise proposition d'un QCM a son explication), ctx, aucune
trivialité (contrôle perco.html). Leçon, indice, 3 compétences, leçon active (retiens, prédiction, 2 défis), prérequis
(PREREQ : monomes / rel, litelab / valnum, valnum / distrib), ordre du chapitre (litelab, litecr, litinterp, litequiv,
valnum…), sous-groupe « Calcul littéral 1 » du Jour J, rattachement src/ref_co.js (tools/ref_co.py LIENS),
tools/niveau.json.

## 3. Exemples tirés

- litecr N1 : « Écris le plus simplement possible, sans signe de multiplication : y · (−3) · y · 5 · y » → −15y³.
- litecr N2 : « Écris le monôme semblable à 5dh⁴j² dont le coefficient est −9 » → −9dh⁴j² ; « Calcule −4x² pour x = −3 » → −36.
- litecr N3 : « Exprime par un monôme l'aire totale des faces d'un cube d'arête 3z » → 54z² ; « Degré de −6x²y³ + 8xy − 4x² » → 5.
- litinterp N1 : « Un cube a pour arête a. Que représente 12a ? » (4 propositions).
- litinterp N2 : « P = 0,25k + 12 (k kWh). De combien le prix augmente-t-il de 250 à 450 kWh ? » → 50.
- litinterp N3 : « Parmi 3n + 3 ; n³ + 3 ; n + (n + 1) + (n + 2) ; 3(n + 1) ; (n + 1) · 3, combien donnent la somme de trois entiers consécutifs ? » → 4.
- litequiv N1 : « Pour x = 0, on trouve 36 pour (x + 6)² et x² + 36. Que peut-on conclure ? » → rien, un essai ne prouve rien.
- litequiv N2 : « Trois de ces expressions sont équivalentes, laquelle est l'intrus ? (x + 4)(x − 4) ; (x + 4)² ; x² + 8x + 16 ; (4 + x)² ».
- litequiv N3 : « (x + 3)² − x(x + 6) ne dépend pas de x : trouve k » → 9 ; « (x − 6)² et x² − 24x : même valeur pour x = ? » → −3.

## 4. Tests

perco.html (contrôles étendus : formes attendues par niveau, propositions distinctes, compte des équivalentes vérifié par
Expr.equivalent, placement 11e seulement, ni France ni MP, prérequis, leçon active), chapitre_classe, separation, ref_co,
suisse (référence régénérée : 15 notions-profils nouvelles, aucune notion existante changée), actives_11, niveau34,
tools/poids.py ordre (empreinte identique dans toutes les classes) : verts. `tests/niveau.html` n'existe pas (registre
tools/niveau.json lu par tools/suivi.py).

**poids.html ROUGE** : le morceau pèse 18 Ko gzip. Premier chargement : dans les plafonds partout (9e–10e, MP et France
ne le chargent pas). « Tous chapitres vus » : 11e 1'476 > 1'465, 1re 1'591 > 1'580, 2e 1'663 > 1'652, 3e 1'784 > 1'772,
4e 1'900 > 1'888 (dépassement 11–12 Ko ; la marge restante de ces classes était d'environ 7 Ko). Les notions de 11e sont
au catalogue du Collège (notions des classes antérieures) : impossible de les sortir de 1re–4e sans changer l'empreinte.

## 5. À décider

0. **Poids (bloquant pour la fusion)** : relever PLAFOND_TV_KO de 11e–4e Collège de 12 Ko (décision de l'enseignant à
   noter dans tools/poids.md), ou alléger ailleurs (/entretien) ; alléger ces trois notions de 18 à ~6 Ko n'est pas
   possible sans perdre la moitié des formes.

1. `litconv` (10e) reste « de l'année » en 11e (AG litconv: [11]) : doublon partiel avec litecr / litequiv au même chapitre.
   La retirer de la 11e (elle resterait en 10e) ?
2. Vocabulaire « degré » d'un monôme / polynôme au niveau 1 de litecr : au cours de 11e (théorie §3.1) ? sinon le passer au niveau 2.
3. litinterp N2 « sens d'un coefficient » : contextes chiffrés (fitness, téléphone…) inventés, à relire pour la vraisemblance des prix.

## 6. Reste à faire

- Relecture par l'usage (pas de contrôle exhaustif par l'enseignant) ; lecteur critique sur le chapitre 5 de 11e.
- Mesure des volumes (`tools/volumes.py`) à refaire dans le dépôt principal après la fusion, puis `tools/jesais.py`
  (le script lit `~/Projets/5min2maths/suivi/volumes.json` ; ici mesuré dans le worktree avec `JESAIS_VOL`).
