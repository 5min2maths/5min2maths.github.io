# /contenu — audit global de difficulté, 11e (12.12)

Profil CH 11e. Grille : `tools/grille_difficulte.md` (N1 données mâchées ; géométrie N1 tout sur la figure, N2 données
dans le texte, N3 sans figure ; N3 = vrai problème, sans QCM). Branche `agent/contenu`. Planche :
`controle/audit_11e_12-12/` (dossier des présentations).

## Méthode
Inventaire forme par forme (240 tirages par notion × niveau, regroupés par ctx, 3 exemples par forme ; 30 notions de
l'année), verdict RESTE / MONTE / DESCEND. Seuls les cas nets ont été appliqués ; les cas douteux vont sur la planche.

## Avant / après
- Sonde `tools/difficulte.py CH11` : **9/30 → 10/30** notions conformes (ucomp et gquot passent conformes ; angles
  ressort « à revoir », N3 estimé 2 par l'heuristique alors que les formes restantes sont des chaînes sans figure : à
  juger sur la planche). Niveaux qui montent : 20/30.
- MUST 2 (lignes « Je sais… » ≥ 9 formes) : **66/66** avec une mesure fraîche des volumes. Le 50/66 venait de
  `suivi/volumes.json` de master (mesure du 11.12, avant les ajouts du 11.12 soir) : relancer `tools/volumes.py` sur master.

## Déplacements (tous N3 → N2, 11e seulement)
| notion | formes | motif |
|---|---|---|
| eq2disc | autre-solution | une factorisation guidée, pas un problème |
| eq2fact | frac-coef | application directe une fois réduit (N3 recomposé : carre-desordre, carres-egaux, facteur-num, erreur, facteur-commun) |
| eq2 | construire (retiré du N3) | doublon des autres formes |
| parenth | crochets | technique, deux étapes |
| litinterp | compte-justes-* (4) | QCM : jamais N3 |
| pythrec | racines | décision du 12.12 (calcul guidé) |
| volcone | conr-k, cyl-k | une règle (× k²) à appliquer |
| gquot | cuve, aquarium, piscine, bois-t | une conversion + une division |
| angles | equation, plat | deux étapes, figure complète (N3 = chaînes sans figure : chaine-cercle, chaine-diametre, equation-cercle, para-iso) |
| ucomp | cascade, cave, dm-min, jardin, lavage (doublons du N2 retirés du N3) | une conversion |
| repere3d | diag-face retiré du N3 (déjà au N2) ; diagonale servie sans figure | — |

## Formes neuves (N3, 11e)
ucomp **fuite** (gouttes → litres par semaine), ucomp **pompes** (m³/h contre L/min, écart en minutes), gquot
**baignoire** (débit net), gquot **lingot** (cm × cm × mm, masse en kg → métal), repere3d **cote-inverse** (OA donné,
trouver z), angles **para-deux** (deux alternes-internes + somme) et angles **iso-exterieur** (angle extérieur → angle au
sommet, inverse), sans figure : le N3 d'angles garde 6 formes (tests/ref_co.js). Tous les niveaux gardent ≥ 3 formes (parenth N3 et litinterp N3 : 3 exactement).

## Décisions de l'enseignant du 12.12 (commits dédiés)
- Plus de « co-intérieurs / co-internes » dans le texte affiché (CH et FR) : la situation est décrite (« entre les
  parallèles, du même côté de la sécante »). ctx internes inchangés.
- Pastilles seulement pour les nombres proposés ; séries statistiques en liste « ; » (`span.serie`, sans gras) ;
  contrôle dans tests/enonces.html.
- Défis 10e en valeur exacte √n : plus de « Niveau ++ », « (valeur exacte) » dans la consigne.

## Attributs et règle exécutable
`tools/diff_attr.json` (687 formes de 11e) + `tools/diff_attr.py` (`--maj`, `--verif`, `--strict`) ; règle dans
`tools/grille_difficulte.md` § « Règle exécutable ». 32 formes jugées (« lu ») ; les autres sont pré-remplies par la
sonde (« auto », grossier : 300 divergences, surtout des N1 mâchés vus N2). Divergence règle / jugement restante sur les
formes lues : **pythrec|racines** (N2 déclaré, règle N1) — décision de l'enseignant, non forcée. Contrôle non bloquant
(pas encore dans run_tests) ; `--strict` échoue seulement s'il manque des attributs à une forme de 11e.

## Tests et références
Suite complète du 12.12 (2 passages) : pages en échec puis corrigées — ref_co (angles N3 à 4 formes → 2 N3 neufs ; cote-inverse sans
technique → ajoutée ; gquot plomb-bijou jamais tiré → groupe des bijoux séparé) et enonces (contrôle des séries trop strict :
le « 5 » de « 5 jours » est en gras, seule la série doit ne pas l'être).
Second passage : vert sauf explo histoires_reponse (hist-339, instable, vert au repassage) ; suisse et poids repassés verts
après régénération de suisse_ref (texte iso-exterieur corrigé : « D. L'angle… »).
tests/difficulte_exp.js (CH11 : angles, ucomp, litinterp, pythrec, eq2disc, eq2fact, repere3d, eq2, parenth, gquot,
volcone), tests/enonces.html (séries), tests/suisse_ref.js et tests/france_ref.js régénérés (changements voulus ;
France : textes « co-intérieurs » seulement).

## Cas douteux (planche, non appliqués)
formule N3 (tout en « exprime X », pas de problème) ; demoalg (texte à trous à tous les niveaux) ; denombr (diagonales) ;
ucomp N2 dm-min (une division) ; volcone N2 section-forme (QCM de vocabulaire) ; thales N3 étang / rivière / cfg-texte
(le N2 est déjà sans figure) ; cercthales rayon-circ ; repere3d diagonale ; sys2 verif-param ; litequiv trouve-k.

## Reste
1re C, 2e C, 10e, 9e (une classe par passage) ; passer les entrées « auto » de diff_attr.json en « lu » ; brancher
`diff_attr.py --verif` dans la suite quand les attributs seront fiables.
