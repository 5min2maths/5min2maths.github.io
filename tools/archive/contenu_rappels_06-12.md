# /contenu 06.12 après-midi — le rappel et l'indice parlent-ils de la question posée ?

Point de départ : commentaire de l'auteur (racprop, 1re Collège) : « le rappel n'est pas adapté : ici on doit encadrer une racine,
pas travailler avec les propriétés ». Le coordinateur a ajouté le mécanisme `RAPPEL_CTX` (src/app.js) avec une entrée. Ce lot
fait le contrôle global, classe par classe.

## 1. Inventaire (sonde non commitée, puis test permanent)

Pour chaque classe, notions de l'année (`Engine.catalog(p).filter(current)`) × techniques (`TECH[id]`, accesseurs par classe) :
- **rappel** : un mot de la technique (radical de 6 lettres des mots de 5 lettres et plus, mots vides exclus) figure-t-il dans le
  rappel général (`lessonOf(id)` : intro, règle, exemples, piège) ? Sinon, relecture à la main ;
- **indice** : 90 tirages par notion (niveaux 1–3, graines 1–30), l'indice servi (`q.hint`) partage-t-il un mot avec l'énoncé,
  le corrigé et l'intitulé de la technique ? Sinon, relecture à la main (11e et 1re seulement).

| Classe | Notions | Techniques | Sans mot commun avec le rappel | Rappels propres ajoutés après relecture |
|---|---|---|---|---|
| 11e CO | 57 | 188 | 29 | 36 (11e et 1re ensemble) |
| 1re Collège | 71 | 268 | 94 | (voir 11e) |
| 9e–10e CO | — | — | 60 | 17 |
| 2e–4e Collège (MA2) | — | — | 70 | 11 |
| France 6e–Tle | — | — | 150 (≈ 95 distinctes) | 42 français + 13 communs |

La plupart des « sans mot commun » sont des faux écarts : problèmes en contexte (la méthode de la notion s'applique), « trouve
l'erreur », ou la méthode écrite en symboles (\(\Delta\), \(\pm\sqrt{a}\), \(\sin 30°\)).

### Écarts réels les plus fréquents (part des tirages de la notion), 11e et 1re

| Fréq. | Classe | Notion | Technique | Ce qui manquait |
|---|---|---|---|---|
| 0,47 | 11e | sci | Convertir des unités | préfixes en puissances de 10, aires au carré, volumes au cube (indice hors sujet aussi) |
| 0,42 | 1re | sysprob / probeq | situations | (contexte : rappel général suffisant) |
| 0,40 | 1re | lectgraph | Extremums, variations | « maximum = ordonnée du point le plus haut » |
| 0,39 | 1re | absval | images | \(|a|\) = distance à 0 |
| 0,36 | 11e | tabval | Trouver l'expression d'une fonction | indice « Image : remplace x » hors sujet ; méthode a = f(x) ÷ x |
| 0,32 | 1re | ensembles | ∩, ∪, complémentaire | rien sur les opérations |
| 0,32 | 1re | puiss | Calculer astucieusement | \(a^n b^n = (ab)^n\), mise en évidence |
| 0,31 | 1re | sci | Convertir / calculer sans calculatrice | idem 11e + règles de calcul |
| 0,31 | 11e | thales | Configuration papillon (aussi 1re 0,24) | le rappel ne décrit que les triangles emboîtés |
| 0,30 | 1re | exactes | 30°–60°–90°, cube, disque | rien sur le demi-triangle équilatéral |
| 0,29 | 1re | tabval | Préimages | rien sur la préimage |
| 0,28 | 1re | fimg | Zéros, ordonnée à l'origine | f(0), f(x) = 0 |
| 0,27 | 1re | pythrec | Dans un repère (aussi 11e) | carré d'une longueur dans un repère |
| 0,26 | 11e | eq1 | x² qui s'éliminent / aucune ou tous (0,19) | développer d'abord ; cas sans solution |
| 0,24 | 11e | denombr | Paires (poignées de main) | diviser par 2 |
| 0,23 | 1re | simil | Homothétie dans un repère | coordonnées de l'image |
| 0,22 | 1re | ineq2 | Produit de facteurs | tableau de signes |
| 0,21 | 1re | arith | Division euclidienne | a = bq + r |
| 0,20 | 11e | vitesse | Vitesse moyenne sur plusieurs trajets | distance totale ÷ durée totale (indice aussi) |
| 0,19 | 11e/1re | pyth | Distance dans un repère | Δx, Δy |
| 0,10 | 11e | volcone | Agrandissement (aire × k²) | le rappel ne donnait que k³ |

Indices hors sujet (11e–1re) : tabval (expression, préimage), fctlec (type de fonction), affine (lire la pente dans l'expression,
préimage), sci (conversions, calculs), vitesse (plusieurs trajets), eq1 (x² qui s'éliminent, aucune / tous), fracadd (la part
qui reste). Le reste des indices « sans mot commun » relus sont justes (formulés autrement).

## 2. Corrections

Choix : **rappel propre à la technique** plutôt que rappel général alourdi : il n'apparaît que pour les questions de cette
technique (resserrer plutôt qu'enrichir), et les rappels généraux sont dispersés entre plusieurs fichiers (lessons.js,
lessons2.js, act_*.js, gen3.js) avec des versions par classe.

- **`RAPPEL_X`** (src/lessons2.js, en fin de fichier) : `[ctx, HTML, système]`, construit par `add(id, ctx, titre, étapes, exemple)` :
  « Pour cette question : … », méthode en 2–3 étapes, un exemple qui n'est jamais la question ; milliers en `\text{'}` (frLocal
  en France) ; `<` écrit `\lt` dans les formules.
  - Suisse : 64 entrées (11e–1re 36, 9e–10e 17, 2e–4e 11), dont 13 relues pour la France (ci-dessous) ;
  - vocabulaire commun relu (`both`, une entrée par système) : 13 (distance et triangle rectangle dans un repère, papillon,
    calcul mental, conversions, paires, complémentaire, extremums, parabole, se ramener à ax² + bx + c = 0, intervalles,
    nombre de solutions, calcul astucieux) ;
  - France : 42 entrées en vocabulaire français (antécédent, PGCD, ×, ÷) : division euclidienne, 2k + 1, dimensions, figures
    composées, proportions, débits, durées, histogramme, deux épreuves, Bernoulli, arrangements, k-uplets, croissances
    comparées, gendarmes, primitives et position, point fixe, dérivées de sin et cos…
- **src/app.js** : `rappelCtx` lit aussi `RAPPEL_X` ; 3e élément = système (CH / FR) : un rappel suisse n'est jamais montré à
  un profil français, ni l'inverse (contrôlé par le test).
- **`HINT_VAR`** (src/engine.js) : 13 indices propres à la forme pour 9 notions (tabval ×2, fctlec, affine ×2, sci ×2,
  vitesse, eq1 ×2, fracadd). Rappel : `HINT_VAR` ne passe que si la question n'a pas d'indice écrit.

## 3. Test permanent : tests/defis9.html#section=rappel_technique

Pour chaque classe traitée (CH 9e–11e, 1re–4e MA2 ; FR 6e–Tle), chaque notion de l'année × technique : (a) un mot de la
technique dans le rappel général, (b) ou un rappel propre (`RAPPEL_CTX` / `RAPPEL_X`) pour l'un de ses ctx, (c) ou une entrée
`COUVERT` : intitulés de techniques nommés (début d'intitulé) et mot de méthode **vérifié** dans le rappel général, (d) ou une
technique de contexte / d'erreur (`CAT`, expression régulière commentée), (e) ou `EXC` (vide). Une technique nouvelle sans
rappel adapté fait échouer le test (les entrées `COUVERT` ne couvrent que les intitulés existants). Séparation France / Suisse
contrôlée. Résultat : 2'250 (classe, notion, technique), 144 couvertes par un rappel propre, 312 par une méthode lue.
Options de diagnostic : `#section=rappel_technique&dump` (texte du rappel et ctx des écarts), `&cv` (ce que couvre COUVERT).

## 4. Ce qui reste

- Indices : relus à la main en 11e et 1re seulement ; ailleurs, seule la heuristique (aucun mot commun) a été passée.
- Le critère (a) est large : un mot de la technique dans le rappel ne garantit pas que la méthode y soit ; à durcir si des
  commentaires d'élèves le signalent.
- Les rappels généraux de France reprennent parfois le vocabulaire suisse (« préimages » dans fimg) : hors de ce lot.

## 5. Tests et poids

- --rapide (47 pages), guides, defis9 (dont rappel_technique), revues_eleves : verts ; poids en échec (signalé, NON relevé).
- revues_eleves#retours avait relevé deux indices trop larges (sci : « au cube » cité pour une longueur ; « préimage » / « antécédent »
  pour une forme française qui n'emploie pas le mot) : corrigés (un indice par type d'unité ; formulation sans le mot).
- Poids (premier chargement, Ko gzip, mesuré / plafond) : 9e 1116 / 1111, 10e 1332 / 1327, 11e 1443 / 1432, 1re 1547 / 1539,
  2e 1618 / 1608, 3e 1746 / 1736, 4e 1862 / 1852, nouveau 721 / 719, MP 2e 1480 / 1471, France 6e–Tle +9 (1652 / 1643 … 2031 / 2022).
  Morceaux de lessons2.js (gzip) : fonctions d'ajout 0,8 ; cos 2,5 ; 11s commun 2,3 ; 11s suisse 3,8 ; 13c 1,5 ; frx 4,8. Une
  première version tout dans le code commun coûtait +13 Ko à chaque classe : découpée par paquet. Une partie de l'écart vient
  de master (les plafonds n'avaient pas encore suivi la dernière fusion).
