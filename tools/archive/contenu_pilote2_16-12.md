# /contenu pilote 2 — 16.12.2026 (branche agent/contenu)

Cahier validé par l'enseignant : `suivi/pistes_asie_cahier_2026-12-15.md`, « Pilote 2 : modèle en barres (Singapour) ».
Pilote 2 seulement. Système romand (CO), hors MP ; France inchangée (contrôlé).

## Ce qui change

Nouveau morceau à la fin de `src/reflexion.js` : `// @paquet cos` + `// @chapitre fractout pct probeq` (chapitre à la demande,
retiré de la 11e : `RETIRE_0212["reflexion.js@7"|"@8"] = ["11"]` dans build.py). Il contient :

- **`GF.barres(rows, accolades, total, textes)`** : barres proportionnelles en parts égales (parts colorées `f-fill`, autres
  `f-shape2`, parts barrées en pointillé, bloc « en plus » pointillé), accolades ancrées aux bords des parts (dessus / dessous),
  accolade du total à droite (plusieurs barres), « ? » en `f-accent` sur l'inconnue, étiquettes à halo, recentrées dans le cadre.
  Défini dans le chapitre et non dans `figures.js` : figures.js est du code commun (9e premier chargement à 3 Ko du plafond).
- **27 formes** (3 par notion et par niveau), servies avec une part fixe **P = 0,25** du tirage de la classe (enveloppe de
  l'entrée VARX `f.only` + `f.co` de la classe, comme le pilote 1) ; ctx `barres-*` ; reliées à leur technique (TECH) dans les
  classes visées seulement.

| Notion (classes) | N1 : tout sur le schéma | N2 : texte + schéma vierge | N3 : sans schéma |
|---|---|---|---|
| fractout (9e, 10e) | tout, partie, reste | reste → tout, reste → partie, écart (« x de plus ») | comparaison (a/b de l'autre, ensemble), équilibre (garçons qui s'inscrivent), reste du reste |
| pct (10e) | tout (k·p % = v), partie, baisse → prix de départ | baisse → départ, hausse → départ, réduction connue → prix soldé | « p % de plus », ensemble ; écart filles / garçons en % ; p % puis une fraction du reste |
| probeq (10e) | m parts + k, total ; écart d, total ; trois personnes (1, m, m′ parts) | m parts + k (texte) ; « le triple, soit d de plus » ; trois écarts | transfert (« donne k : alors n fois plus ») ; trois relations (le plus grand) ; m parts − k |

Règles appliquées :
- N1 : aucun nombre dans le texte, données sur le schéma ; N2 : aucun nombre sur le schéma (parts et « ? » seulement) ;
  N3 : pas de schéma, 1re étape « Fais le schéma au brouillon (des barres en parts égales). Combien vaut une part (…) ? »
  (la parenthèse nomme l'unité, ex. « 10 % des membres », pour que la réponse attendue soit unique ; aucun calcul dans l'étape).
- Pas à pas : (1) « Combien vaut une part ? », (2) la question. Corrigé complet en parts. Pièges : une seule part, l'autre
  partie, pourcentage pris sur la mauvaise base, « k en plus » non retiré, etc. ; messages sans la réponse.
- Tirage refait (40 essais) si la réponse ou la valeur d'une part est écrite sur la figure, si la réponse se lit dans
  l'énoncé, si la question est triviale ou si un message de piège contient la réponse. Divisions « ÷ 1 » évitées.
- Contextes : 7 « tout et parties » (classe, roman, randonnée, puzzle, verger, salle de concert, citerne), 6 articles,
  4 abonnements, groupes (club, chorale, camp…), objets (billes, cartes, timbres, autocollants, coquillages), prénoms mixtes,
  élisions (d'Elio, qu'Inès). Nombres plausibles (classe ≤ 30 élèves, prix 40–1'200 CHF…).

## Contrôles (tests/enonces.html, section « barres », page de thème énoncés / figures N1 / pas à pas)

`tests/questions.html` (figures) ne charge pas toutes les sources (liste incomplète connue, ETAT) : section placée dans
`enonces.html` (sources complètes, FigCheck chargé). 300 tirages par forme (8'100 questions) :
- **réponse recalculée sans le générateur** : N1 = lecture de la figure DESSINÉE (rectangles par barre, accolades et leurs
  étiquettes par position, bloc en plus, accolade du total) → valeur d'une part → valeur du « ? » ; cotes en % fidèles
  (« 70 % » sur 7 parts de 10) ; N2–N3 = lecture de l'énoncé (fractions, %, nombres, « le triple », « le tiers ») et formule
  propre à chaque forme ; N2 : le schéma vierge correspond à l'énoncé (parts, parts colorées / barrées, « ? » sur la quantité demandée) ;
- 1re étape = valeur d'une part recalculée, entière ; réponse entière ≥ 2, unique (le plus grand des trois sans égalité) ;
- jamais la réponse ni la part sur la figure ; N1 sans nombre dans le texte ; N2 sans nombre sur la figure ; N3 sans figure ;
- FigCheck (étiquettes hors cadre, superposées, coupées par un trait) : aucun défaut ; rendu 360 px question et correction ;
- part servie par Engine.build : 23–29 % dans les classes visées ; 0 en 11e–12e, en France (9e–10e) et en MP.

Résultat : section verte. Suite complète : 129 pages, seul échec seance#remed (instable connu), vert relancé seul. Référence suisse régénérée : exactement 4 notions-profils changées (9e fractout ; 10e fractout,
pct, probeq). `tests/difficulte_exp.js` : formes prévues ajoutées (CH9 fractout, CH10 pct et probeq).

Captures (360 px, MathJax réel ; non suivies) : `tests/_shots/contenu/pilote2/` (14 : N1, N2, message de piège,
corrections N3 ; fractout, pct, probeq). Page de capture : `tests/_p2shot.html` (non suivie).

## Poids (tests/poids.html, Ko gzip, plafonds inchangés)

| Classe | Avant | Après |
|---|---|---|
| 9e premier chargement | 1'135 (reste 3) | 1'135 (reste 3) |
| 9e tous chapitres | 1'137 | 1'146 (+9, pas de plafond) |
| 10e premier chargement | 1'340 (reste 8) | 1'340 (reste 8) |
| 10e tous chapitres | 1'347 | 1'356 (+9, pas de plafond) |
| 11e premier / tous chapitres | 1'392 / 1'493 (reste 3) | inchangés |
| autres classes | — | inchangées |

## À décider (recommandation)

1. **probeq en 10e seulement** (cahier : 10e–11e) : la 11e « tous chapitres » n'a que 3 Ko de marge. **Garder** ; à revoir si
   /entretien libère de la place (définitions écrasées).
2. **GF.barres hors de figures.js** (dans le chapitre à la demande) : **garder** tant que le premier chargement de 9e est à 3 Ko.
3. **Part P = 0,25** du tirage (≈ une forme sur quatre dans ces notions) : **garder** pour le pilote, revoir après usage.
4. **N1 à deux étapes** (une part, puis le tout) alors que la grille veut N1 = automatisme : **accepter** pour le modèle
   en barres (le schéma porte les données ; l'étape « une part » est le geste à automatiser).
5. **Unité nommée dans l'étape du N3** (« une part (10 % des membres) ») : nécessaire pour une réponse unique ; **garder**.
6. **probeq rattaché à « Nombres et âges »** dans la grille Je sais… de 10e (pas de technique « comparer des quantités ») :
   **garder**, ou créer une ligne si l'enseignant le souhaite.
7. Mêmes formes N1 de fractout en 9e et en 10e : **garder** (10e = reprise) ; N2–N3 plus utiles en 10e.
