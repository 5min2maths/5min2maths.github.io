# /entretien — 17.12.2026 jour : remédiation « même forme » et ménage de l'ETAT

Missions validées par l'enseignant le 17.12 (suite du rapport `entretien_remed_17-12.md`).

## 1. Remédiation : la même forme, en plus facile

### Problème
Après une erreur d'un élève en grande difficulté, la question rejouée (Engine.replayNext, bloc « 08.12 … MÊME contexte d'abord »
de `nextQuestion`, src/app.js) devait reprendre la MÊME forme (ctx) avec des nombres plus simples. Elle cherchait la forme en
12 tirages au hasard au niveau inférieur, puis 12 au niveau de la question ratée. Or la forme ratée n'existe souvent qu'au N2
(absente du N1), et chaque forme du N2 est devenue rare (2 à 10 % des tirages) depuis l'enrichissement de la variété :
même forme 0,63 (11e) et 0,61 (4e FR) pour un seuil de 0,6.

### Correction (version propre : option d'Engine.make)
- `src/engine.js`, `Engine.make(state, id, d, seed, vary, forme)` : nouvelle option `forme = { ctx, n, k, best }`. Tirages par
  graines (`make(state, id, d, s0 + k · 7877)`, hors mémoire anti-répétition), au plus `n` (150 par défaut) ; parmi les `k` (6)
  premières questions de la même forme, la meilleure selon `best` ; `null` si la forme n'apparaît pas. Sans l'option, `make` est
  inchangé (premier test de la fonction, rien d'autre ne bouge).
- `src/app.js`, question rejouée : avant les anciennes boucles (gardées en repli), la forme est imposée au niveau inférieur
  (60 tirages : la forme y manque souvent) puis au niveau de la question ratée (150 tirages) ; `best` = le moins de chiffres,
  jamais la question ratée ni un problème en parties, jamais plus de chiffres que la question ratée au niveau raté ; jamais au-dessus
  du niveau raté (`lv > R.d` exclu).

### Mesure (tests/seance.html#section=remed, 4 graines fixes par profil, déterministe)
| Profil | n | même forme avant → après | ratio | pas plus de chiffres |
|---|---|---|---|---|
| CH 11e | 424 | 269 → 385 | 0,63 → 0,91 | 422 / 424 |
| FR 4e | 104 | 63 → 94 | 0,61 → 0,90 | 104 / 104 |

Durée de `nextQuestion` pour la question rejouée (machine chargée, autre agent actif) : moyenne 48 ms (11e) et 80 ms (4e FR),
pire cas 200–240 ms. Ce calcul n'a lieu qu'une fois par séance (une question rejouée au plus).

### Contrôles
- Seuil de la section RELEVÉ : même forme ≥ 0,6 n → ≥ 0,85 n (marges : 385 / 360, 94 / 88). Autres seuils inchangés.
- Contrôle ajouté : la question rejouée porte sur la MÊME notion et à un niveau ≤ celui de la question ratée (jamais une notion
  à venir, jamais plus dur). 0 cas. Le contrôle existant de `Engine.remediation` (notion à venir, tests/test.html, 16.12) est intact.
- Références : `suisse_ref.py --voir` 0 / 1632, `france_ref.py --voir` 0 / 780 (la remédiation n'y passe pas).
- Suite complète (après le commit 3af5a09e) : 129 pages, aucun échec (questions#qcm intermittent du matin non apparu ; src/qcm.js non touché).

## 2. Ménage de tools/ETAT.md

- 548 → 145 lignes. Copie INTÉGRALE de l'ancien fichier dans `tools/archive/ETAT_archive_17-12.md` (rien de perdu, rien reformulé).
- Gardé mot pour mot : décisions du 16.12, Cap, MUST (avec la règle du 16.12), Difficulté, Figures, décisions de la file des
  15–16.12 (cible 9e–10e–11e, squelette, (e) présentations, curseurs, décisions /app, décisions du 16.12 midi, file des ajouts du
  16.12, AGENTS, /contenu ensuite), Branches, À décider, Règles, Journal court du 17.12.
- Archivé (texte intégral dans l'archive) : lignes d'état des 15–16.12 (agents arrêtés, fusions), file numérotée du 11–13.12,
  décisions et diagnostics du 13.12 soir et du 14.12, journal du 11.12 au 16.12, deux entrées du 17.12 en double
  (fusions résumées ailleurs) et mon entrée remed du matin (remplacée).
- Remplacé par un INDEX : « Restes de la file du 11–13.12 » (faits / ouverts, par étiquette, renvoi au texte intégral) ;
  une ligne de statut à la place de la PRIORITÉ difficulté du 16.12 (passes faites) ; une ligne « À décider » qui liste les
  rapports du 16–17.12 encore ouverts.
- Section « Journal court » gardée en place, en fin de fichier (fusion simple avec les lignes de /contenu).
- Vu en passant : il ne reste que 2 mélanges `sort(() => Math.random() - 0.5)` (src/app.js, src/histoire.js), noté dans l'index.
