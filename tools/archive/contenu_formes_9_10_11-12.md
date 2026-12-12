# /contenu — formes nouvelles des « Je sais… » de 9e et 10e (nuit du 10 au 11.12.2026)

Branche `agent/contenu-formes` (worktree `~/Projets/5min2maths-wt/contenu2`), partie de master bbcc3cd, **non publiée**.
Critère 2 du must (ouverture du 11.01.2027) : chaque ligne « Je sais… » couverte, au moins 3 formes par niveau,
mesuré par ≥ 9 formes par ligne (`tools/volumes.py` + `tools/jesais.py`, 30 tirages par niveau).

## Résultat

| classe | lignes à ≥ 9 formes, avant | après | commit |
|---|---|---|---|
| 9e (CH9) | 29 / 59 | **59 / 59** | 0f98c57 |
| 10e (CH10) | 38 / 82 | **82 / 82** | 593a013 |

- 9e : environ 80 formes nouvelles (src/riche_9.js, bloc avant « enregistrement » ; `add` garde ses listes dans A9 ; T9 complété) ;
  rattachements dans FORMES9 (tools/ref_co.py).
- 10e : environ 165 formes nouvelles (src/riche_10.js : chapitre 1 dans le premier bloc, chapitres 2 à 14 avant `//@@SUITE@@` ;
  `add` garde ses listes dans A10a / A10 ; T10 complété) ; listes complètes dans `LIENS10.update` / `FORMES10.update`
  (paquet 10s seulement : **src/ref_co.js inchangé**, la 9e et la 11e ne voient rien). Rattachements utiles : `aire3`
  (fenêtre, stade, quart de disque…) pour 10GM1.01–04, `pythfig` (diagonales, isocèle) pour 10GM4.02–03, `taux` pour 10FA3.03,
  problèmes de fractions existants pour 10NO2.07–08, carrés/cubes en contexte pour 10NO3.01.
- Formes N1 vraiment légères (formule à choisir, vrai ou faux, choix numérotés, une étape de tête) : la règle « ≥ 3 techniques
  et ≥ 4 formes par niveau » (tests/ref_co.js) tient sans alourdir le N1. N3 : problèmes inverses (rayon d'après l'aire d'un
  secteur, angle d'après l'arc, hauteur d'un prisme, échelle qui glisse, tige dans une boîte, diagramme trompeur…).
- Chaque forme : guide pas à pas, pièges avec message, corrigé, technique (TECH). Formes dont la réponse est une des données
  (hypoténuse = plus long côté, OA' = OA) marquées `shownOk`.

## Vérifications

- Tests (une page à la fois, après `nice python3 build.py`) : poids, suisse (après régénération), ref_co, riche910, act_9a,
  act_9b, act_10a, act_10b, questions, enonces, guides, robustesse : verts.
- Suite complète (123 pages, une fois) : 4 échecs. Corrigés : corrige_valeur (choix par lettre de 9e : la réponse figure dans
  le corrigé), revues_eleves (indices propres aux formes quadri vrai/faux et polygones inscrits), defis9 (rappel des
  conventions d'écriture, lessons2.js). **Reste plusdefi (9e)** : test à graine unique ; l'élève simulé « moyen régulier » de
  9e finit au plancher (tadj −300) et l'option ne change rien ; sur master, 5 graines sur 6 donnent déjà ce résultat
  (graines 1 à 6 vérifiées) : la trajectoire aléatoire a seulement bougé. À traiter côté /entretien ou moteur.
- `tests/suisse_ref.js` régénéré deux fois (9e : 23 notions-profils `9college` ; 10e : 25 `10college`), changements légitimes.
- Sonde de difficulté (`tools/difficulte.py`, 20 tirages par niveau, accord moyen N1 / N2 / N3) :
  9e 33 / 15 / 65 % → 31 / 17 / 66 % (41 / 49 notions signalées avant et après) ;
  10e 44 / 9 / 79 % → 44 / 13 / 75 % (16 / 34 avant et après). Les baisses d'accord en N1 (decread, uaire, litconv, disque…)
  viennent surtout des questions à choix : la sonde de master compte tous les mots des propositions (la sonde améliorée de
  la branche agent/contenu les compte au tiers) ; à relire sur la planche plutôt qu'à corriger d'après la sonde.
- Poids (premier chargement gzip, plafond = mesure du 06.12 + marge partagée de 15 Ko) : **9e 1124 Ko, reste 9** (avant 31) ;
  **10e 1337 Ko, reste 11** (avant 46). Aucun plafond relevé.

## Planches de contrôle (enseignant)

`~/Projets/5min2maths-presentation/controle/formes_9e_11-12/` (95 formes, 83 nouvelles) et `formes_10e_11-12/` (203 formes,
168 nouvelles), copiées dans `~/Dropbox/Projets/5min2maths-presentation/controle/`. Par ligne « Je sais… » : chaque forme ajoutée,
2 tirages (niveau indiqué), réponse et corrigé dépliables, avis OK / À revoir + remarque, téléchargement des avis.

## À décider / à savoir

1. **Marge de poids** : la 9e consomme 22 Ko et la 10e 35 Ko de la marge partagée (restes 9 et 11 Ko avant le gel du 20.12).
   Rien n'a été relevé ; s'il faut de la place, alléger d'abord les formes jugées « À revoir ».
2. **Propositions 9e / 10e de la branche agent/contenu** (`tools/archive/propositions_difficulte_11-12/`) : bloquées par la règle
   « ≥ 3 techniques et ≥ 4 formes par niveau » ; les N1 légers ajoutés ici devraient maintenant leur permettre de passer.
   Non appliquées (les notions 11e modifiées sur agent/contenu n'ont pas été touchées).
3. **Fusion avec agent/contenu** : conflit attendu sur `tests/suisse_ref.js` (le régénérer après la fusion,
   `nice python3 tools/suisse_ref.py`) et sur `tools/ETAT.md`.
4. La mesure (30 tirages par niveau) est serrée pour les notions qui portent beaucoup de lignes (disque : 5 lignes) : plusieurs
   lignes sont à 9–10 ; un changement ailleurs dans la notion peut en faire tomber une à 8. Relancer volumes.py + jesais.py sur
   master après la fusion.
5. `src/jesais.js` inchangé (les formes ne changent pas les lignes) ; `suivi/` non suivi.
