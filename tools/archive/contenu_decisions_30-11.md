# /contenu — décisions de l'enseignant du 30.11 soir (contenu seulement) — branche `agent/contenu`

Source : `tools/ETAT.md`, « DÉCIDÉ le 30.11 soir ». Hors de cette mission (session principale) : touche ∛, réponses en %
en probabilités, 3 essais pour les faibles, « Voir un exemple » / note 6. Aucune donnée d'élève lue.

## Point par point

1. **Angles 11e — FAIT.** En 11e, plus aucune question de tangente : `cercthales` tire une entrée VARX par niveau
   (`f.co = [11]`, `f.only`, src/ch11_ang.js), défis et sujet filtrés par `CO_X.hors[11].cercthales = [/tangent/i]`
   (src/sujet.js : les exercices riches respectent maintenant HORS_CO). 11ES2.04 reste au référentiel, **sans question**
   (« travaillée en classe », tools/ref_co.py). Pour garder 3 techniques par niveau sans la tangente, 4 formes nouvelles
   (figures construites à partir des valeurs, pas à pas, pièges) : `milieu` (N1, OC = rayon), `rectangle-oc` (N2, C sur le
   cercle ?), `angle-chaine` (N3, angle au centre → inscrit → angle droit → 3e angle), `sur-cercle` (N3, réciproque de
   Pythagore). `angle` passe en N1, `decoupe` en N2 (11e seulement). TECH.cercthales : « reconnaître / réciproque »,
   « calculs d'angles », « Thalès et Pythagore », « tangente » (gardée pour 1re, MP, France). « Les droites sont-elles
   parallèles ? » : niveau 3 seulement (toutes classes ; en 1re, niveaux décalés par UPC).
2. **Systèmes 11e — FAIT.** `lecture-graphe` au niveau 1 de sys2 (deux droites `y = ax + b` et `cx + y = d` tracées à partir
   des équations, intersection entière non nulle, jamais écrite ni marquée ; FORMES 11FA4.01). Problèmes de 1re (courant,
   concentration, trains, chiffres) au niveau 3 seulement en 11e ; niveau 2 de 11e : commande inversée, mélange + 2 formes
   nouvelles (`iso-perim`, `ages-futur`). Entrées VARX propres à la 11e : la 1re Collège garde son tirage.
3. **Transformations 11e — FAIT.** Sténopé : niveau 3 seulement (vérifié, verrouillé par un test). Ligne isométries
   (9ES5.01) retirée du Jour J de 11e, isom sans ligne propre (`JJ_HORS[11]`, fin de riche_11c.js, lu par `jjHors` dans qcm.js).
4. **eq1 11e — FAIT.** « aucune / tous / x = 0 » (`cas1`) passe du niveau 1 au niveau 2.
5. **factor — FAIT.** Trinôme x² + sx + p (`trinome-pos`) déplacé au niveau 2 (toutes classes) ; COMPS ajustées.
6. **demoalg — FAIT.** Libellé « Prouver » en 11e. Statut « vu » en 1re Collège : déjà le cas (CH [11], again [12]) ;
   verrouillé par un test.
7. **Jour J — FAIT.** `ftCap` (qcm.js) : 24 questions au plus (`FT_MAX`) — compétences du plan d'études d'abord (celles de
   l'année d'abord), puis une ligne par notion et par niveau, puis le reste ; ordre du cours rétabli. À trancher : `FT_SEC`
   reste à 70 s (revue des élèves Claude du 30.11), donc 24 questions s'affichent « ≈ 28 min », pas 15.
8. **Figures qui font le travail de l'élève — FAIT (rien à retirer).** eq2 4, idrem 4, pythrec 1–2, f2trois, interpar,
   f2formes : aucune figure (elles n'avaient pas été ajoutées le 28.11) ; transf n'a que la parabole de référence en
   pointillé. Contrôle permanent : `tests/questions.html` section `figs_travail_eleve` (11e et 1re).
9. **10e — FAIT** (HORS_CO[10], src/engine.js) : pyth `repere`, `carrecercle`, `isorect` ; défis eqfrac robinets /
   peintres / imprimantes (11e seulement) ; défis du ch. 7 dont une partie résout une équation (litelab, reduire, distrib
   « allée ») ; affine `pente`, `expression` (deux points), `parallele` ; racenc niveau 2, puiss niveau 3, monomes niveau 3.
   Vérifié : dec10 et proptab hors de l'année, vitesse moyenne sur deux trajets écartée, arith et premiers gardés.
   Les deux défis propres à la 10e (variantes.js : programme de calcul, allée autour d'un jardin) gardent leurs 4 parties :
   la partie d) « résoudre » est remplacée (résultat pour 10 ; hausse de l'aire pour 1 m de plus). **Conséquence** : reduire
   n'a plus de défi en 10e (le moteur descend au niveau 3), litelab et distrib n'ont plus que leur défi de 10e, eqfrac que
   « partage ». Proposition : 2–3 défis de 10e sans équation pour reduire et eqfrac.
10. **En passant** : `thales` 1 « semblables » dessinait parfois un 3e côté (absent de l'énoncé) égal à la réponse
   (tests/test.html, tirage non graine) : valeur écartée.

## Contrôles

- Tests (échouent sans les corrections, vérifié par `git stash` des sources) : `tests/ref_co.js` (angles / tangente,
  parallèles N3, sujet, 1re inchangée ; systèmes ; sténopé, 9ES5.01 ; eq1, factor, demoalg ; test complet ≤ 24 sur
  3 chapitres), `tests/parcours.html#section=niv10` (10e). `figs_travail_eleve` : verrou (déjà conforme).
- Sonde (300 tirages par notion × niveau, profils 10e, 11e, 1re sur tout le catalogue ; MP 2e, FR 4e–2nde sur 25 notions ;
  page non commitée `tests/_sonde_dec.html`) : 0 erreur ; différences = celles attendues seulement (liste ci-dessus ;
  MP / FR : parallèles N3 et trinôme N2). Formes nouvelles : réponse et chaque étape acceptées, dernière étape = réponse,
  pièges refusés, ni triviales ni réponse visible.
- `python3 tools/poids.py ordre --profils 9,10,11,12,13mp,fr8` (après build.py) : tout « ok », empreinte identique aux
  sources. Plafonds de `tests/poids.html` = mesures (MP 2e 1881, 4e FR 2151 : +1 Ko).
