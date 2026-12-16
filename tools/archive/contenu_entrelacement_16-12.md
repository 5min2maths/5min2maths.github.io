# /contenu entrelacement — 16.12.2026 (branche agent/contenu)

Décision de l'enseignant du 15.12 : « entrelacement en premier » (suivi/pistes_asie_cahier_2026-12-15.md, point 0 ;
Rohrer et al. 2020). Règle de tirage seulement, aucun nouvel écran. Cycle CO 9e–10e–11e et 1re Collège ; France non touchée
(entrelacement réservé au système CH ; contrôle France dans tests/seance.html : pastille, Révision ciblée inchangées).

## Ce qui change

1. **Familles à confusion** (`MIX_F`, src/engine.js) : notions proches dont l'élève doit choisir la méthode.

| Famille | Notions |
|---|---|
| Équations | eq1 eqfrac eq2 eq2fact eq2disc sys2 bicarre eq3 eqspec eqirr formule |
| Mise en équation | probeq probeq2 sysprob |
| Inéquations (1re) | ineq ineq2 ineqfrac sysineq |
| Calcul littéral | distrib factor factor2 idrem reduire parenth monomes polyop |
| Triangles | pyth pythfig pythrec thales thalesrec trigo simil cercthales euclide |
| Aire / volume / périmètre | aire1 aire2 aire3 perim disque grandmanq volpave vol voldecomp airelat volcone volcomp volmanq airepyr |
| Unités | ulong uaire uvol ucomp |
| Proportionnalité / pourcentages | prop proptab pct pctvar fractout echelle change agrand vitesse gquot |
| Décimaux (quelle opération) | decadd decmul decdiv |
| Relatifs | reladd rel prio |
| Fractions (quelle opération) | fracadd fracmul fracops |
| Puissances, racines, notation sci. | puiss pow9 sci scicalc rac racprop carres |
| Arithmétique (PGDC / PPMC…) | arith multdiv premiers divcrit |
| Angles | angtype angtri angles quadri |

Familles non vides (≥ 2 notions de l'année) : 9e 7, 10e 10, 11e 9, 1re Collège 7 (contrôle : tests/seance.html#section=entrelacement).

2. **Révision du jour** (format 🧠 Révision, `planSlots` quand tous les créneaux sont « rev ») : une notion **déjà vue**
   (travaillée, ou vue / en cours en classe : `Engine.vuMix`) d'une famille déjà tirée dans la séance gagne `MIX_B` = 1 au
   score de tirage s'il n'est pas plus difficile que la cible + 200 ; élève faible (sous le plancher, weak4, grande
   difficulté) : cible + 50 au plus, notion déjà travaillée et non ratée (m ≥ 0,45). Suisse seulement.
   Ordre final `Engine.mixOrder` : jamais deux questions de suite sur la même notion quand c'est évitable, sinon l'ordre reçu
   (chapitre en classe d'abord, du plus simple au plus difficile).
3. **Jour J** : Révision ciblée (`planPrep`) et dernier tour (J−1) passent par `mixOrder` (y compris les pépites du carnet en
   tête). Évaluation de moins de 4 notions : la 4e question, qui répétait une notion, devient une **notion voisine déjà vue hors
   du test** (même famille, la plus fragile, niveau 2 au plus ; jamais pour l'élève en grande difficulté). Test complet (J−3),
   test rapide, échauffement du jour J : inchangés (ordre de l'évaluation, moment « Prouver »).
4. **Pas d'indice de méthode** (`Engine.mixHint`, app.js) : en entrelacé, un énoncé du type « Résous par substitution »,
   « Résous en factorisant », « avec une identité remarquable », « à l'aide du théorème de … » est retiré (30 tirages au plus).
   Formes concernées (sonde, 40 tirages) : eq2fact N1 25/40 (11e), 15/40 (1re) ; sys2 N1 14–15/40, N2 5–9/40 ; idrem N2
   6–10/40, N3 6/40 (1re). Les QCM « quel énoncé utilises-tu ? » (pythrec, thales, angles) ne sont PAS des indices : gardés
   (ce sont justement des questions de choix de méthode).
5. **Étiquette** : en Révision / Révision ciblée / dernier tour, la pastille au-dessus de la question affiche « 🧠 Révision »
   jusqu'à la réponse, puis le nom de la notion (la méthode est nommée après la réponse). Constat : les corrigés nomment
   rarement la méthode (pyth 0/40, distrib 0/40, eq2disc 0/40 citent « Pythagore », « développer », « Δ ») ; la pastille
   révélée après la réponse compense. Hors entrelacement : inchangé.

Exceptions gardées volontairement : l'exemple résolu automatique de l'élève en grande difficulté (30.11) et le bouton
« 📖 Voir un exemple » / « 📖 Rappel de cours » (repliés, à la demande) restent : ils montrent la méthode, mais c'est
l'échafaudage décidé pour les plus faibles.

## Mesures avant / après (mêmes graines)

tests/_entrel_mesure.html (hors suite, non commité) : tests/eleves.js (SimEleves.simulate), 10 semaines, une séance active
sur trois forcée en Révision, chapitre en classe oui et non, graines 7, 11, 23, 31, 47, 53, 59, 61 ; Jour J : Révision ciblée
de chaque chapitre de l'année dont au moins la moitié des notions est vue (5 tirages). « alterne » = notion différente de la
précédente ; « famille » = question dont la notion a une voisine de famille dans la même séance ; « non vue » = notion ni
travaillée ni vue / en cours en classe.

| Classe, profil | Révision alterne % | Révision famille % (variante forte) | N3 % (forte) | réussite Révision % (forte) | réussite 1er essai, tout % | séances sans réussite % | Jour J famille % |
|---|---|---|---|---|---|---|---|
| 9e fort | 88 → 90 | 33 → **37** (37) | 83 → 81 (82) | 77 → 77 (77) | 80 → 81 | 2 → 1 | 56 → 73 |
| 9e moyen | 97 → 97 | 15 → **18** (26) | 0 → 0 (0) | 65 → 67 (67) | 63 → 65 | 7 → 5 | 64 → 63 |
| 9e faible régulier | 98 → 99 | 6 → **5** (8) | 0 → 0 (0) | 38 → 36 (34) | 34 → 33 | 31 → 32 | 3 → 3 |
| 9e difficulté | 99 → 99 | 2 → **2** (5) | 0 → 0 (0) | 26 → 27 (27) | 25 → 25 | 45 → 44 | 0 → 0 |
| 9e lent | 98 → 98 | 5 → **6** (13) | 0 → 0 (0) | 36 → 38 (39) | 36 → 37 | 29 → 28 | 0 → 0 |
| 10e fort | 94 → 97 | 36 → **56** (55) | 83 → 82 (84) | 75 → 76 (79) | 80 → 81 | 1 → 1 | 52 → 62 |
| 10e moyen | 96 → 98 | 25 → **37** (66) | 3 → 3 (3) | 69 → 68 (70) | 68 → 67 | 4 → 4 | 47 → 52 |
| 10e faible régulier | 98 → 99 | 11 → **13** (62) | 0 → 0 (0) | 45 → 46 (47) | 44 → 44 | 18 → 16 | 43 → 41 |
| 10e difficulté | 99 → 99 | 12 → **11** (58) | 0 → 0 (0) | 38 → 37 (37) | 36 → 36 | 27 → 27 | 43 → 43 |
| 10e lent | 98 → 99 | 11 → **15** (60) | 0 → 0 (0) | 49 → 50 (50) | 47 → 49 | 16 → 13 | 43 → 46 |
| 11e fort | 96 → 98 | 36 → **64** (63) | 84 → 89 (86) | 77 → 79 (78) | 79 → 81 | 2 → 1 | 55 → 65 |
| 11e moyen | 97 → 97 | 28 → **35** (60) | 7 → 8 (6) | 70 → 69 (71) | 69 → 69 | 5 → 4 | 72 → 74 |
| 11e faible régulier | 88 → 89 | 10 → **9** (28) | 1 → 1 (1) | 57 → 56 (55) | 56 → 56 | 9 → 8 | 73 → 72 |
| 11e difficulté | 92 → 93 | 7 → **8** (22) | 2 → 3 (1) | 51 → 49 (49) | 49 → 50 | 18 → 16 | 74 → 74 |
| 11e lent | 91 → 92 | 10 → **13** (26) | 3 → 2 (2) | 59 → 59 (57) | 58 → 57 | 9 → 9 | 71 → 73 |
| 1re fort | 95 → 98 | 7 → **20** (19) | 89 → 90 (91) | 76 → 78 (77) | 81 → 80 | 1 → 2 | 39 → 42 |
| 1re moyen | 93 → 97 | 28 → **38** (50) | 22 → 23 (22) | 71 → 69 (71) | 70 → 71 | 3 → 3 | 34 → 36 |
| 1re faible régulier | 89 → 91 | 23 → **23** (43) | 7 → 9 (9) | 62 → 62 (62) | 62 → 62 | 6 → 7 | 32 → 35 |
| 1re difficulté | 84 → 87 | 28 → **31** (51) | 8 → 10 (8) | 56 → 57 (57) | 56 → 56 | 13 → 13 | 30 → 32 |
| 1re lent | 88 → 91 | 28 → **30** (41) | 12 → 11 (13) | 62 → 64 (59) | 62 → 62 | 6 → 7 | 32 → 31 |

Jour J alterne : 100 % avant et après (la Révision ciblée tournait déjà sur les notions). Voisines hors du test : 0 → 5 à 450
sur 8 graines selon la classe, **toujours déjà vues** (0 non vue). Révision « non vue » : 0 partout, sauf 10e lent 1 → 2, déjà
présent avant : ce n'est pas le plan de la séance (contrôlé), mais une question insérée ensuite (base à consolider / question
plus facile) sur une notion « à venir » (fracops, fracmul) — défaut antérieur, signalé ci-dessous.

Retenu (commité) : bonus de famille MIX_B = 0,8, seulement pour une question pas plus difficile que la cible de l'élève
+200 (élève faible : +50, et notion déjà travaillée et non ratée). Entre parenthèses : **variante forte** essayée d'abord
(bonus 1, sans borne de difficulté ; faibles : niveaux 1–2 seulement) : la part de famille doublait ou triplait (10e 11–25 →
55–66 %, 11e 7–28 → 22–63 %, 1re 7–28 → 19–51 %), mais elle attirait des questions plus difficiles que la cible : réussite en
Révision −1 à −4 points chez plusieurs faibles (9e faible 38 → 34, 11e faible 57 → 55, 1re lent 62 → 59) et deux pages de la
suite tombaient (adaptivite : 11e faible régulier 59 → 54 % au 1er essai, attendu ≥ 55 ; plusdefi : plus d'élève moyen de 9e hors
plancher). Avec la borne, ces deux pages repassent, les faibles sont inchangés, et le gain se limite aux moyens et forts
(10e moyen 25 → 37, 11e fort 36 → 64, 11e moyen 28 → 35, 1re moyen 28 → 38). L'ordre (alternance) et le Jour J ne dépendent pas
du bonus. Écarts de ±1–3 points ailleurs : bruit (un second jeu de 8 graines donne des signes inverses).

## Contrôles (tests/seance.html, section « entrelacement »)

Familles non vides par classe (9e ≥ 6, 10e ≥ 8, 11e ≥ 8, 1re ≥ 6) ; une notion dans une seule famille ; élève synthétique
(60 % des notions vues), 120 Révisions par classe : jamais une notion non vue, jamais deux fois de suite la même notion, part de
famille ≥ 50 % (11e ≥ 35 % ; mesuré 77 / 71 / 53 / 76 %, sans le bonus 17 / 8 / 5 / 24 % : le contrôle tombe) ; Jour J : 4 questions, voisine hors test seulement pour un test
de moins de 4 notions, déjà vue, même famille, niveau ≤ 2 ; mixHint (détection, et pas les QCM « Peut-on utiliser… ») ; en
Révision, 32 énoncés sys2/eq2fact/idrem sans indice, pastille « 🧠 Révision » puis la notion après « Je ne sais pas » ; hors
entrelacement, pastille inchangée.

## Poids

Code commun seulement (engine.js ≈ +2,5 Ko brut, app.js ≈ +0,7 Ko) : aucune classe ne change au Ko gzip près (9e 1'135,
11e tous chapitres vus 1'489, 1re tous vus 1'599). Aucun plafond touché.

## À décider (enseignant)

1. **Voisine hors du test au Jour J** (moins de 4 notions au test : une question sur une notion voisine déjà vue, ex. Pythagore
   dans la préparation d'un test de Thalès) : recommandé de garder (c'est le cœur de l'étude de Rohrer) ; sinon on retire 2 lignes.
2. **Pastille « 🧠 Révision » jusqu'à la réponse** (puis le nom de la notion) : recommandé ; alternative : grand thème du PER.
3. **Exemple résolu automatique de l'élève en grande difficulté** gardé en Révision (il montre la méthode) : recommandé de garder.
4. **Corrigés qui ne nomment pas la méthode** (pyth, distrib, eq2disc… 0/40) : passe de contenu « Par Pythagore : … » en
   première ligne du corrigé ? (poids, à faire classe par classe) — recommandé après le gel, seulement si la pastille ne suffit pas.
5. **Défaut antérieur** : en Révision, la question « base à consolider » / « plus facile » peut porter sur une notion de l'année
   encore « à venir » (10e : fracops, fracmul ; 1 à 2 fois sur ≈ 880 questions simulées) : à corriger dans Engine.remediation /
   easeNext (hors de cette tâche).
6. **Variante forte** (bonus sans borne de difficulté) : ×2 à ×5 de questions d'une famille à confusion, au prix d'une
   Révision un peu plus dure (réussite −1 à −4 points chez des faibles en simulation, deux seuils de la suite franchis). La
   recherche dit justement que l'entrelacement baisse la réussite pendant l'entraînement et améliore l'évaluation ; la
   simulation ne sait mesurer que le premier effet. Recommandé : garder la version bornée jusqu'aux données de la 11e, puis
   décider. 7. France : entrelacement désactivé (une condition par endroit) ; à mesurer avant de l'ouvrir.
