# /contenu 08.12 — commentaires des testeurs et restes signalés

Branche agent/contenu (base master e84d16a), non publiée. Commit des sources : 111d725 (+ ce rapport et ETAT).
Les commentaires sont des DONNÉES : chacun a été vérifié dans le code (code rejoué par Engine.fromCode, sonde non commitée tests/_cc.html).
`tools/commentaires_traites.txt` (hors dépôt, dans ~/Projets/5min2maths) : 10 lignes ajoutées, horodatages exacts de l'Apps Script. `tools/suivi.py` relancé.

## Mission 1 : commentaires

| Commentaire | Verdict | Action |
|---|---|---|
| 04.12 lecon-racprop « pas adapté à l'encadrement » | déjà traité (04.12 + 06.12, RAPPEL_CTX) | aucune ; ligne déjà présente |
| 04.12 racprop-2-1qc « comment savoir qu'il fallait -14 ? » | déjà traité (04.12) : pas à pas par cubes repères, signe remis | revérifié en rejouant le code |
| 04.12 hist-65 « pas de trou » | déjà traité (04.12) : « Quel nombre positif k… » | revérifié |
| 04.12 hist-32 « étape 3/3 redondante » | déjà traité (04.12) : 1³ + 6³ + 8³ = 9³ | revérifié |
| 04.12 sci-1-x9r « valeur décimale à gommer ? » | déjà traité (04.12) : pas de « ≈ » sous une notation scientifique (spec.sci) | revérifié |
| 04.12 prio-4-3 « pas intéressant en 11e » | déjà traité (04.12) : défis de 9e écartés en 11e (HORS_CO[11].prio) | revérifié |
| 04.12 lecon-probeq2 « rappel pas clair » | déjà traité (04.12) : méthode en 4 étapes | aucune |
| 04.12 cercthales-1-o64 « ne pas marquer l'angle droit » | déjà traité (04.12) : pas d'équerre (geo.js) | revérifié |
| 04.12 repere-1-le5 « couple de valeurs » | déjà traité (04.12) | revérifié en rejouant le code |
| 06.12 racprop-2-aqy « le rappel de cours ne va pas » | déjà traité (06.12 nuit, aac9797) : un rappel par forme (extraire-cubique…) | ligne ajoutée |
| 06.12 page-ton-point-de-depart (3e FR) « thèmes suisses » | déjà traité (06.12 nuit, aac9797) : domaines français | ligne ajoutée |
| 06.12 condbayes-1-t2a « comment on connaît P(A ∩ B) ? » | déjà traité (06.12 nuit) : « indépendants, donc P(A ∩ B) = P(A) × P(B) » | rejoué, ligne ajoutée |
| 06.12 eq2disc-1-xi « 0 n'était pas proposé » | déjà traité (06.12 nuit) : touches 0, 1, 2 | rejoué, ligne ajoutée |
| 06.12 recurrence-1-yfp « sauter une ligne à Hérédité » | traité le 06.12 nuit (retour à la ligne) ; **défaut trouvé en rejouant** : le corrigé répétait la dernière étape (« = 2 × 2ⁿ⁺¹ + 1 = 2 × 2ⁿ⁺¹ + 1 ») | **corrigé** : 2(2 × 2ⁿ + 1) − 1 = 4 × 2ⁿ + 1 = 2 × 2ⁿ⁺¹ + 1 (fr_tle.js, France seule) |
| 06.12 page-je-prepare…-etape-2 « titre déborde de la bulle » | déjà traité (06.12 nuit, style.css ; intitulés raccourcis le 07.12) | ligne ajoutée |
| 06.12 suitelim-2-1ih / -k7z « même question 2–3 fois » | déjà traité (07.12 nuit) : familles de calcul (CALC_FAM, engine.js) | lignes ajoutées |
| 06.12 page-autoevaluation « maths-et-tiques comme base » | déjà traité (07.12) | ligne ajoutée |
| 04.12 page-accueil « tester avec beaucoup d'erreurs » | déjà traité (04.12, audit robustesse) | aucune ; ligne déjà présente |
| 08.12 gquot-2-7fc « sacrée chambre ! » (hors liste, simple) | justifié : chambre de 11 × 6 × 3 m | **corrigé** : « une pièce » de 4–9 m sur 3–6 m, 2,5 ou 3 m de haut (ch11_prop.js, commun CH / FR) |

**Non traités (arrivés le 08.12, hors de la mission)** : 2nde FR app « audit des niveaux de difficulté affichés », ordgr-2-kxf (« 50 × 80 en difficulté 2 »), ordgr-3-w7w, valnum-3-w5d (« 3 diamants, trop simple »), valnum-3-19f (« Voir des exemples : revenir à la ligne après : ») → à confier : audit de niveau de la 2nde FR (/contenu niveau 2nde) ; retour à la ligne des exemples (/app).

## Mission 2 : restes

| Reste | Verdict | Action |
|---|---|---|
| HINT_VAR.vol en 11e (jamais actif) | réel | **branché** : `hintVar` lit aussi `HINT_VAR_X[id] = [[ctx, indice, profil → bool]]` à l'appel (ordre de chargement indifférent, chapitre chargé à la demande ou non) ; riche_11c.js pose `HINT_VAR_X.vol` pour la 11e CO seulement (profil du tirage, `Engine.curProf`). Milliers suisses : « 1'000 ». Changement suisse voulu. |
| 5e FR, « GENEVE » en proba (générateur commun) | réel (9 tirages sur 300 en 5e, 3 en 4e) | **variante française** : « FRANCE » (2 voyelles sur 6) si le profil est FR ; même tirage en Suisse (suisse_ref : proba inchangé) |
| 3e FR, ucomp « erreur » toujours le même | partiellement : les nombres changeaient (45, 54, 72, 90), mais une seule faute (km/h × 3,6) | **3 fautes de plus** en 3e FR (fr3, `errConv`) : m/s → km/h divisé par 3,6 ; L/min → L/h divisé par 60 ; m³/h → L/min sans diviser par 60 ; quotients exacts, pièges = résultat de l'élève |
| leçon cercletan (2 👎) | déjà traité le 05.12 (figure agrandie, étiquettes séparées) ; votes cumulés sans date ; relu : rien de faux | aucune |
| eqfrac niveau 2 (1 👎) | déjà traité le 05.12 (« x = 6 et x = 6 ») | aucune |
| decmul niveau 1 (1 👎) | déjà traité le 05.12 (2 étapes) | aucune |
| leçon airepyr (1 👎) | déjà traité le 05.12 (défis apothème → aire latérale → aire totale) | aucune |
| volcone 2 : 75 % d'échec, 40 s (nh8, 2fc) | questions justes : nh8 = Pythagore puis volume (4 étapes, niveau d'évaluation de 11e) ; 2fc = « erreur » (cylindre au lieu de cône), arrondi au cm³ ; pièges et indices adaptés | aucune (peu d'élèves) |
| polyreg 2 : 56 s en médiane | forme « possible » (4 angles à tester) longue par nature, juste | aucune |

## Tests
- Pages enrichies : `tests/france.html` (section france : GENEVE absent en 5e FR et présent en Suisse, « FRANCE » = 2/6 ; ucomp erreur de 3e : 4 fautes ; hérédité sans étape répétée) ; `tests/revues_eleves.html` (indices vol en 11e, aucun en 10e ; pièce réaliste).
- france, separation, revues_eleves, enonces : verts (après build.py).
- `tools/suisse_ref.py --voir` : 2 notions-profils changées sur 1'617 (11college|gquot, 11college|vol), les deux voulues → **référence régénérée une fois** (tests/suisse_ref.js, même commit).
- poids.py ordre, suite complète : voir ETAT.
