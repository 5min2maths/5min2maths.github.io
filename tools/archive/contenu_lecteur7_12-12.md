# /contenu 12.12 soir : lecteur critique 11e ch. 7 Angles, pythfig N3, 10e sans racines exactes, retours A/B/C

Branche `agent/contenu`, partie de master e3cf14b. Planche de contrôle : `controle/contenu_12-12_soir/index.html` (dépôt présentation,
copie Dropbox), avant / après à 360 px, avis OK / À revoir, bouton Télécharger.

## 1. Lecteur critique 11e ch. 7 (suivi/lectures, 10 remarques)

| n° | Remarque | Suite |
|---|---|---|
| 1 | angles-3-1 : deux figures possibles | « et O est à l'intérieur du triangle ABC » dans l'énoncé |
| 2 | leçon cercthales : réciproque absente, « tangente » non traitée | Retiens : réciproque, milieu de l'hypoténuse équidistant, C sur le cercle ⇔ OC = rayon (+ 2 exemples) ; titre « Cercle de Thalès » en 11e (TXT_CO accepte `titre` ; puce de question via `nLabel` → `txtCO().label`) |
| 3 | leçon angles : Retiens sans exemple pour l'isocèle | Retiens : angles du triangle isocèle, quadrilatère inscrit (opposés supplémentaires), 2 exemples. Devine et Manipule (parallèles) inchangés ; défi angles-4-1 renvoyé à l'audit des défis |
| 4 | messages de piège qui dictent le calcul | reformulés en questions (« combien d'angles se la partagent ? », « est-ce l'angle BAC lui-même ? »…) |
| 5 | messages génériques hors sujet (racine, signe) | **moteur** (`expr.js`, `diagnose`) : message de signe seulement si le contexte a des négatifs (relatifs, équation à inconnue, repère, températures…) ; messages carré, cube, racine seulement si le contexte parle de puissances ou de racines. Sonde (toutes classes, N1–N3, 12 tirages) : 23 856 → 9 977 messages, aucun nouveau. Les équations gardent le message de signe |
| 6 | angles-2-x : « divise par 2 », « il faut aussi enlever 61° » | pièges reformulés |
| 7 | « 13 : 2 » dans les corrigés | **en grande partie faux signal** : dans l'app, divSign affiche ÷ dans les formules ; le « : » vient du dossier du lecteur (MathJax simulé). Vrais cas en texte simple traités dans le moteur (`DIV_TXT` dans colonBreak : « a : b = c » vérifié → « ÷ ») et à la source (decdiv 9e). `tests/_lecture.html` applique désormais divSign |
| 8 | même indice partout | HINT_VAR par contexte : `cercthales` (7 contextes) et `angles` (para-triangle, chaine-cercle) ; un indice par forme |
| 9 | pas à pas qui donne la réponse | milieu : diamètre → OC ; rectangle-oc : une étape « OC = rayon, plus petit, plus grand ? » ; circonscrit : Pythagore AB² → AB → rayon |
| 10 | 1-1 sans équerre ; 3-1 en une étape | milieu : tout sur la figure (équerre, O, OC = ?), N1 conforme à la grille ; angle-chaine refait en vrai N3 (diamètre, C et D de part et d'autre, BOC et ABD donnés, CAD demandé : 3 propriétés, 1re étape = plan) |

Faux signaux : n° 7 (surtout un artefact du dossier) ; n° 5 en partie (« 7 » et « −3 » étaient des valeurs de test génériques, mais les
messages hors sujet étaient réels ailleurs, d'où la correction du moteur).

Contrôle 360 px en plus : cercthales circonscrit (angle droit et centre O ajoutés, « cm » dans la formule pour ne plus commencer
une ligne).

## 2. pythfig 10e N3 : plan

Anciennes formes : 1re étape préfixée « Plan : quel triangle rectangle d'abord ? » + plan propre au contexte (PLAN_PYTHFIG ;
louvre et trapeze-rect : préfixe seul, leur étape disait déjà le plan).

## 3. 10e : pas de a√b de N1 à N3

`rac10` (riche_10) : réponses exactes de pyth (hyp-exact, cath-exact) et pythfig (carre, rect-exact, equi, cube, pave-exact)
en valeur arrondie au dixième (« (en cm, arrondie au dixième) », « ≈ » au corrigé) ; la forme exacte tapée reste acceptée ;
étape « plus grand carré qui divise » retirée. Niveau 4 : deux défis exacts √n (defis_910, `pythfig` carré/cube et `pyth`
hypoténuse). Les ctx ne changent pas : difficulte_exp et suisse_ref non concernés pour ces formes.

## 4. Retours de l'enseignant (planche commentaires_12-12)

- **A. racprop** : défi ∛2 · ∛4 retiré de « Essaie sur la figure » (le cube soufflait la réponse) ; 4 défis, tous avec figure ;
  défi d'encadrement ∛−100 cohérent (droite graduée) ; ∛ lisible à 360 px (Retiens). `tests/act_11d.html` mis à jour.
- **B. nombres proposés** : toute liste d'au moins 3 nombres en formules séparées par « ; » (eqverif et toutes les questions
  « ces nombres », pourcentages compris) s'affiche en pastilles (`engine.finalize`, `.vals` dans style.css). Précision de
  l'enseignant : format maths, pas gras → `boldData` (app.js) saute les pastilles. « Combien de ces équations » : une équation
  par ligne. Sources mises en liste maths « ; » : fracconv 9e (compare), pyramide 6e FR. Balayage de toutes les notions
  (CH et FR, N1–N3) : plus de liste de nombres proposés hors pastilles (restent des phrases à deux nombres « a ou b »).
- **C. volcomp** : cône sur cylindre au N2 ; N1 = deux cubes, pavé moins un coin, deux marches (nouvelle, figure solComp
  « marches »), pavé + cube. `tests/difficulte_exp.js` et `tests/enonces.html` mis à jour.

## À décider

- Pastilles appliquées partout (toutes notions, CH et FR) : à confirmer sur la planche.
- Libellé des défis niveau 4 exacts en 10e (« niveau ++ »).
- Défi angles-4-1 et Devine / Manipule de la leçon angles (seulement les parallèles) : audit des défis.
- Point 4 (lignes « en classe » exerçables, 9e) : pas fait ce soir.
- Retour « Exact ! » des leçons : formules coupées ligne par ligne à 360 px (déjà avant, racprop) : à regarder côté /app.

## Tests

- Pages ciblées (27) : 4 échecs, tous expliqués et traités.
  - `enonces` (section pi_10e) : vérifiait la décision du 28.11 (√n exact en 10e) ; elle suit maintenant celle du 12.12 :
    aucune valeur exacte en √ de N1 à N3, exactes au niveau 4 (44 sur 160 tirages).
  - `suisse` et `france` : références régénérées (105 notions-profils CH, 55 FR). Toutes les causes ont été vérifiées :
    - pastilles de nombres (deccomp, diagr, divcrit, ensco, ensembles, eqverif, fracconv, relrep, rel, absval, contrex,
      simil, ineq1, multdiv, fracrep, fracsimp, pct, reladd, automat) ;
    - « ÷ » en texte (rotation : « 360° ÷ 12 = 30° » au lieu d'un « : » coupé) ;
    - angles et cercthales (aussi en MP et en France, générateurs partagés : pièges et indices reformulés, « co-intérieurs »
      au lieu de « co-internes », aucun des deux termes au programme français) ;
    - pyth / pythfig en 10e ; volcomp en 11e.
    Les deux défis exacts 10e prenaient la place des défis de niveau 4 de la 11e et au-delà : `PX` ne filtrait pas
    (co sur l'objet, pas sur la fonction), d'où un `co = [10]` explicite.
  - `plusdefi` (9e) : sur master, un seul élève simulé sur 15 n'était pas au plancher ; la retouche de contenu 9e a déplacé
    sa trajectoire. Ajout de candidats (graines 10–12), critères et seuil +40 inchangés (9e retient irrégulier graine 10, +98).
    **Signal pour /entretien** : en 9e, 14 élèves moyens simulés sur 15 finissent au plancher après 5 semaines.
- Suite complète (126 pages) : 2 échecs, corrigés depuis.
  - `parcours` nickel10_ch9 : le recalcul lisait les équations séparées par « ; ». Il lit maintenant « une par ligne »
    (`&nbsp;` retiré dans `txt`).
  - `test.html` « diagnostic signe » : une question sans texte = contexte inconnu, donc les messages signe et puissance
    restent affichés.
