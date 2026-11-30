# /contenu — 7. Angles de 11e « prêt pour le test » — 30.11.2026 (branche `agent/contenu`)

Décision de l'enseignant (30.11) : finir les chapitres de 11e dans l'ordre des tests de la classe pilote. Après Équations 1 et 2
(tests 9 et 10), le prochain test est **Angles** (test 11, 12.03 ; chapitre du plan de cheminement n° 7, théorie §2.4
p. 29–33). Notions : `angles`, `cercthales` (chapitre CO.11C07). Aucune donnée d'élève lue.

## Références (niveau)

- **Pas de dossier d'exercices classe pilote sur les angles** (« à créer » au plan) : à revoir quand il existera.
- Théorie classe pilote distribuée (`<classe>/Theorie/chap8.typ`) : adjacents, complémentaires / supplémentaires, opposés,
  correspondants, alternes-internes, somme des angles du triangle (isocèle, équilatéral), angle inscrit / au centre,
  même arc, cercle de Thalès, « citer la propriété utilisée ». (La tangente n'y figure pas ; elle est au référentiel 11ES2.04.)
- **Évaluation « Angles » de 11e de l'enseignant** (années précédentes, T3.2 : 5 figures dans un cercle de centre O,
  « Détermine la mesure de tous les angles indiqués », chaînes de 3–4 angles α, β, γ, δ) et son champ (5 compétences :
  adjacents / compl. / suppl. ; opposés, correspondants, alternes ; somme des angles du triangle ; angle inscrit et au
  centre ; citer la propriété). C'est l'étalon des niveaux 2–3 et du sujet de préparation.
- MER 11e, ch. 13 ES (ES2–ES25 : chaînons logiques, parallèle par un sommet ES12–ES14, « Parallèles ? » ES16, déductions
  dans un cercle ES22, quadrilatère inscrit ES24) ; référentiel cycle 11ES2.01–06.

## Avant / après

Avant : une technique par niveau (N1 = complément / supplément / opposés, niveau 9e ; N2 = parallèles et cercle ;
N3 = équations). Maintenant les **niveaux règlent la difficulté** et chaque niveau mélange les techniques (TECH) :

| | angles | cercthales |
|---|---|---|
| N1 (une propriété) | opposés / adjacents, **trois angles sur un angle plat**, correspondants, alternes-internes, internes du même côté / alternes-externes, angle inscrit ↔ au centre, **même arc (avec figure)**, **isocèle formé par deux rayons**, **« quelle propriété ? » (choix numérotés)** — 12 formes, 4 techniques | **« rectangle en quel sommet ? »**, côté (Thalès + Pythagore), tangente (longueur) |
| N2 (deux propriétés) | correspondant puis supplémentaire, isocèle AOB, **inscrit → centre → base**, **inscrit obtus (grand arc)**, **même arc après somme (ES22)**, **parallèle par un sommet (ES12–13)**, **angle extérieur du triangle**, **quadrilatère inscrit (ES24)**, **« les droites sont-elles parallèles ? » (ES16)** — 9 formes, 4 techniques | angle (Thalès + somme, venu du N1), tangente-angle, rayon, cercle circonscrit |
| N3 (trois propriétés / équations) | équation alternes-internes, équation angle plat, correspondants + opposés, **chaîne dans un cercle (question 2 de l'évaluation : isocèle, inscrit, centre, isocèle)**, **diamètre : Thalès, somme, même arc**, **isocèle + parallèle (ES14)**, **équation inscrit / centre** — 7 formes, 3 techniques | deux tangentes, aire, angle droit découpé, **deux tangentes : angle au centre TOT′** |
| Défi (N4) | + **chaîne α β γ δ au format de l'évaluation**, + **parallèle à la base, 3 angles** | inchangé |

En gras : nouveau. Supprimé : « supplément / complément d'un angle » nu (9e). Toutes les formes : pas à pas, pièges, ctx,
figure. Figures nouvelles (`circ`, `triBC`, `par2` dans ch11_ang.js) **construites à partir des valeurs**. Les formes
dont la réponse est une donnée par nature (opposés, correspondants, alternes, même arc) portent `shownOk`.

## Jour J

- `tools/ref_co.py` : 11ES2.01–06 rattachées à toute la notion + **FORMES** par compétence (avant : `angles@1`, `@12`,
  `@2`, `@3` = un niveau par compétence). Test complet du chapitre : 6 questions, une par compétence du référentiel.
- `TECH.angles` (4 techniques), `TECH.cercthales` (3) ; COMPS = difficulté.
- Sujet de préparation `RICH.ang11` (riche_11c.js) : exercices **au format de l'évaluation** (cercle : α β γ δ + contrôle
  par la somme ; parallèle à la base + type du triangle ; quadrilatère inscrit + angles opposés ; diamètre) + table ronde et
  rond-point ; raisonnements : vrai / faux, trouve l'erreur, **« Qui a raison ? » (ES13)**. Retirés : passage piéton, cerf-volant.

## Contrôles

- Sonde non commitée `tests/_ang11.html` (600 tirages par notion × niveau) : 0 échec ; réponses acceptées, dernière étape =
  réponse, pièges ≠ réponse, 100 % de figures, réponse visible 0, triviale 0 ; **1'834 « ? » mesurés sur la figure = réponse**.
- `tests/questions.html#section=figs_angles11` (nouvelle section, commitée) : fidélité des figures (angles marqués et « ? »).
- `tests/ref_co.js` (commité) : compétences 11ES2.* au chapitre, une question de 11e par compétence au test complet avec
  ses formes, ≥ 3 techniques et ≥ 6 formes par niveau d'angles, toute forme de TECH servie.
- Captures 360 × 640 : planche `~/Projets/5min2maths-presentation/controle/angles_11e/index.html` (45 questions, Jour J,
  sujet en 2 tirages).

## À décider (enseignant)

1. Tangente au cercle (11ES2.04) : au référentiel, absente de la théorie de 11e distribuée et du champ de l'évaluation. Garder
   (notion cercthales) ou la réserver ?
2. « Les droites sont-elles parallèles ? » (réciproque, MER ES16) au niveau 2 : la théorie de 11e ne donne que le sens direct.
3. Questions à choix « Quelle propriété ? » (N1) pour 11ES2.06 « justifier » : suffisant, ou ajouter une forme où l'élève
   choisit la propriété d'une étape d'une chaîne ?
4. Quand le dossier d'exercices Angles existera : recaler (règle « vérifier le dossier, pas le plan »).
