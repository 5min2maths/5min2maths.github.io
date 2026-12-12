# /app — décisions de l'enseignant, 2e série (08.12.2026), branche agent/app-0812 (depuis master 9ab0d76)

Points 3, 4, 5, 6 de la 2e série du 07.12 (ETAT), dans l'ordre demandé. Un commit par point, plus un commit de compensation du poids.
Planche pour l'enseignant : `~/Projets/5min2maths-presentation/controle/decisions_08-12/index.html` ; captures 360 × 640
avant / après, romand et France : `tests/_shots/app/decisions-0812/` (page de capture `tests/_cap_decisions0812.html`, hors suite).

## 0. Compensation (c76381b)
Code jamais appelé retiré du socle : addTabsOld, prepProgramHtml, curiousCard (app.js), FREE_READY (engine.js), probFor
(generators.js) ; relevé = identifiants présents une seule fois dans tout docs/. −0,6 Ko gzip par classe.

## 1. Unités tapées (6347491)
- `unitOf` (expr.js) lit l'unité attendue dans le corrigé FINAL (Engine.finalize, après frLocal : € en France) : les nombres
  égaux à la réponse (à l'arrondi écrit près) suivis d'une unité ; une seule clé, sinon rien. Consigne « en X » (énoncé, étiquette
  de partie, question d'étape) : l'unité du corrigé doit en faire partie, sinon rien. Posée sur spec, parties et étapes du pas à pas.
- `checkAnswer` = ancien checkAnswer (renommé `checkAns`) + contrôle : bonne valeur, unité tapée connue et ≠ attendue →
  `{ status: "form", message: "Vérifie l'unité." }` : « Presque · Vérifie l'unité. », pas compté faux (comme une forme à
  corriger), partout (séance, problèmes, pas à pas, prise en main, démo de l'accueil). Valeur fausse : faux, comme avant.
- Écritures équivalentes : m2 = m², cm3 = cm³, L = l = litres = dm³, mL = cm³, CHF = Fr. = francs, € = euros = EUR, kg = kilos,
  h = heures, min = minutes, s = sec = secondes, ° = degrés = °C, an = ans = années, j = jours. Personnes, élèves, habitants,
  pixels : jamais vérifiés. Aucune conversion (0,3197 m pour 31,97 cm reste faux, comme avant).
- Non-régression (tests/unites.html, nouvelle page de la suite) : 28'764 tirages (18 profils CH et FR, niveaux 1–4, graines 1–3),
  36'506 réponses numériques dont 14'839 avec unité attendue (CH 10'395, FR 4'444), 1,06 million de saisies comparées avant /
  après (nombre seul, virgule, canon, unité attendue et ses autres écritures, 12 autres unités) : AUCUNE réponse acceptée avant
  n'est refusée ; 346'150 saisies « autre unité » passent en « Vérifie l'unité » ; jamais de CHF attendu en France.
- Audit des refus (hors page) : 83 cas « même grandeur, autre unité » relus à la main (conversions, « en grammes », 4 h 20 min 22 s…) :
  l'unité attendue est juste ; les 10 conflits « en X » restants sont des consignes à plusieurs unités (« distance (en km) en
  fonction du temps (en heures) ») où l'unité lue est la bonne.
- Cas explicites : tests/calculatrice.html (section 0 quater).

## 2. « Pas encore vu en classe » dans la séance (c69b332)
Étiquette `.pasvu` sous l'en-tête de la question (renderQuestion) quand : séance avec « Pas encore vu » possible (opt.onNotYet :
pas en préparation, positionnement, problème de la semaine), chapitre en classe indiqué (Engine.nowActive), notion de la classe
(nowOwn) dans un chapitre APRÈS le dernier chapitre en classe (ordre de nowChapters). Pas une notion hors programme. Catalogue et
registres du socle seulement : aucun chapitre chargé (testé), aucune attente. Test : seance.html#section=pasvu (11e, 1re
Collège, MP 1re, 4e France ; 360 px). Première version dans l'en-tête : le libellé du chapitre passait sur 3 lignes à 360 px →
ligne à part.

## 3. Carte de progression (8bd2783)
Partout (téléphone compris) : bouton de 44 × 44 px, case colorée de 32 px au centre (padding 6 px + background-clip:
content-box !important, la couleur arrive en style en ligne). Avant : 18 px au téléphone, 32 px + pseudo-élément à la tablette ;
le pseudo-élément faisait déborder la case (contrôle de débordement de seance.html#section=progression) : remplacé.
Tests : entete_360.html (11e et 4e France à 360 px : cases identiques 32 × 32, toucher à ±21 px du centre), ecrans.html (toutes
tailles). **Effet à montrer** : 6 cases par ligne au lieu de 13 à 360 px, carte nettement plus haute.

## 4. Remédiation (983a1a5)
Question rejouée (Engine.replayNext, élève en grande difficulté, après un raté) : même contexte d'abord, nombres les plus simples
(le moins de chiffres dans l'énoncé, jamais plus que la question ratée), par tirages à graine (Engine.make sans graine écarte
justement le contexte vu dans les 2 dernières questions : c'est pourquoi l'ancienne règle trouvait rarement la même forme) ;
sans la forme au niveau inférieur, la même forme au niveau de la question ratée, sans plus de chiffres.
Mesure (seance.html#section=remed, nouvelle section) : même forme 14 → 78 sur 106 (11e), 2 → 19 sur 26 (4e France) ; pas plus
de chiffres 78 → 102 et 19 → 26. Simulation de classe (_adapt_mesure.html#part=testeur, mêmes graines, 10 élèves) : identique
avant / après (moteur non touché : élèves moyens et forts inchangés). Empreinte suisse : voir la suite.
**Non fait, question pour l'enseignant** : « puis pas à pas » est lu comme aujourd'hui (pas à pas proposé après une erreur sur
la question rejouée). Passer à la question simplifiée AVANT de proposer le pas à pas sur la question ratée changerait le
déroulé de la séance.

## Poids (premier chargement, Ko gzip ; plafonds inchangés)
| classe | avant | après | écart | plafond | reste |
|---|---|---|---|---|---|
| nouveau | 732.1 | 732.8 | +0.7 | 737 | 4.2 |
| 9 | 1127.9 | 1128.5 | +0.6 | 1133 | 4.5 |
| 10 | 1343.6 | 1344.2 | +0.6 | 1348 | 3.8 |
| 11 | 1386.3 | 1386.9 | +0.6 | 1460 | 73.1 |
| 12 | 1482.3 | 1482.9 | +0.6 | 1564 | 81.1 |
| 13 | 1579.9 | 1580.6 | +0.7 | 1635 | 54.4 |
| 14 | 1740.0 | 1740.7 | +0.7 | 1763 | 22.3 |
| 15 | 1854.7 | 1855.3 | +0.6 | 1879 | 23.7 |
| 12mp | 1509.5 | 1510.1 | +0.6 | 1511 | 0.9 |
| 13mp | 1494.8 | 1495.5 | +0.7 | 1496 | 0.5 |
| 14mp | 1888.6 | 1889.3 | +0.7 | 1890 | 0.7 |
| 15mp | 2003.2 | 2003.9 | +0.7 | 2005 | 1.1 |
| fr6 | 1293.6 | 1294.3 | +0.7 | 1670 | 375.7 |
| fr7 | 1604.8 | 1605.4 | +0.6 | 1704 | 98.6 |
| fr8 | 1656.8 | 1657.5 | +0.7 | 1735 | 77.5 |
| fr9 | 1737.7 | 1738.4 | +0.7 | 1760 | 21.6 |
| fr10 | 2018.1 | 2018.7 | +0.6 | 2066 | 47.3 |
| fr11 | 2004.5 | 2005.2 | +0.7 | 2056 | 50.8 |
| fr12 | 2021.6 | 2022.2 | +0.6 | 2049 | 26.8 |

Ajouts ≈ +1,3 Ko (unités ≈ 0,85, étiquette, carte, remédiation), compensés de 0,6 Ko : **+0,6 à +0,7 Ko net partout**.
Reste le plus serré : MP 2e 0,5 Ko, MP 3e 0,7, MP 1re 0,9, MP 4e 1,1 ; 10e 3,8, nouvel élève 4,2, 9e 4,5. Aucun plafond relevé.

## Tests
Suite complète (tools/run_tests.sh, après build.py) : **121 pages, aucun échec** (dont unites.html, nouvelle ; suisse.html : empreinte
suisse identique à la référence, non régénérée ; poids.html ; france ; séparation). `tools/poids.py ordre` : vert (toutes classes).
Simulation de classe : identique avant / après. docs/ remis à l'état du dépôt après les tests.
