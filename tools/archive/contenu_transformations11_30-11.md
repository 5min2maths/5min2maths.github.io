# /contenu — 11. Transformations de 11e « prêt pour le test » — 30.11.2026 (branche `agent/contenu`)

Suite de l'ordre des chapitres de 11e : après Angles, Thalès, Systèmes et Fonctions, **11. Transformations** (chapitre
CO.11C11, notion `simil` « Homothéties et similitudes » ; `isom`, reprise des isométries de 9e–10e, inchangée). Aucune
donnée d'élève lue.

## Références (niveau)

- Référentiel cycle 11ES3.01–04 : identifier le centre et le rapport d'une homothétie ; construire l'image d'une figure par
  une homothétie ; décrire et identifier une similitude ; construire l'image par une similitude (11ES3.03 et 04 n'étaient
  rattachées à rien).
- **Pas d'évaluation de 11e de l'enseignant sur ce chapitre** (au plan de cheminement : « si le temps », non planifié ; pas
  de chapitre de théorie distribué, pas de dossier d'exercices). Format repris de ses autres évaluations de 11e (énoncé,
  figure, sous-questions notées).
- MER 11e, ch. 15 ES « Transformations géométriques » : ES81 (homothéties de centre S, rapports 2, ½, −½, −3⁄2), ES83
  (H(O ; 2), H(O ; ½), H(O ; −1,5), H(O ; −1) sur quadrillage), ES84–85 (rapport positif / négatif, > 1, entre 0 et 1…),
  ES86 (antécédent par H(O ; 3⁄2)), ES87 (centre et rapport à trouver), ES95–98 (image d'un point, d'une droite), ES99
  (rotation puis H(O ; −2) : triangles semblables ?), ES77 (propriétés vrai / faux).
- Polycopié de transformations 11e d'un collègue (sources, usage interne) : similitude = homothétie suivie d'une isométrie ;
  « quatre homothéties de même centre, rapports 4 ; 1,2 ; −3 ; 5 » ; H(O ; 1), H(O ; −1) ; ce qui est conservé.
- Contrôle « homothéties et Thalès » rangé avec la théorie de Thalès de 11e : [AB] ∥ [CD], centre O = (AC) ∩ (BD) et
  I = (AD) ∩ (BC), signe du rapport (« C ∈ [OA) donc positif »), rapport CD ÷ AB.

## Ce qui change

Même mécanisme que Fonctions : une entrée VARX par niveau (`f.co = [11]`, `f.only`, posée dans `src/ch11_fct.js`,
paquet 11) qui appelle `TRF11` (`src/riche_11c.js`, paquet 11s). La 11e ne tire que ces formes ; la 1re Collège (reprise)
et la France gardent leur tirage. Six formes d'agrandissement de `src/ch11_thales.js` (exportées `SIM11`) restent servies
en 11e avec leur étiquette (Jour J de Thalès, 11GM3.01) ; « carte » (échelle, 10e), « perimetre » et l'ancienne
« homothetie » ne sont plus servies en 11e. Bug corrigé au passage : « cote » tirait des triangles impossibles (4, 9, 5).

| | N1 (une technique) | N2 (enchaînement) | N3 (niveau d'une évaluation) |
|---|---|---|---|
| Rapport | OA, OA' et position → k (fractions, décimaux, signe) ; « que dire de k ? » (k > 1, 0 < k < 1, −1 < k < 0, k < −1) sur une figure à l'échelle | rapport lu sur quadrillage ; [AB] ∥ [CD], centre O ou I → k avec son signe | projections : projecteur (distance de l'écran), théâtre d'ombres (hauteur de l'ombre), sténopé (image renversée) |
| Centre | | centre sur quadrillage ((AA') ∩ (BB')) | centre par le calcul (A, A', k) |
| Image | image d'un point, centre à l'origine | centre quelconque ; antécédent ; distance AA' | sommet de l'image d'un triangle (centre quelconque, k = −½, 3⁄2…) |
| Propriétés | longueur image (× \|k\|) : segment, rayon, côté ; « laquelle est fausse / vraie ? » ; aire × k² | rapport depuis deux aires ; « trouve l'erreur » (aire × k) | aire de départ (÷ k²) ; maquette (k³) ; aires → périmètre |
| Similitude | côté de triangles semblables ; rapport d'agrandissement | triangles semblables ? (côtés proportionnels, figure à l'échelle) ; deux homothéties de même centre ; homothétie puis isométrie (aire, longueur) | image par homothétie puis symétrie d'axe ou translation ; 3 ou 4 homothéties de même centre |

29 formes (23 nouvelles), chacune avec pas à pas (dernière étape = réponse), erreurs typiques, étiquette ctx ; TECH de 11e
(5 techniques, toutes présentes à chaque niveau sauf « centre » au N1), compétences par niveau (COMPS), indice et rappel
de cours de 11e (TXT_CO). Figures construites à partir des valeurs : quadrillage (FIG.plot, pas de 2 au-delà de 13
unités), points alignés cotés à l'échelle, segments parallèles et centres (nom du centre dans le plus grand angle libre),
lampe / objet / image par une vraie homothétie, deux triangles tracés depuis leurs trois côtés (étiquettes vers
l'extérieur de chaque triangle). Jamais la réponse dessinée.

## Jour J et sujet

- `tools/ref_co.py` : 11ES3.01–04 sur simil (03 et 04 enfin rattachées), **FORMES** par compétence ; 11GM3.01 : formes
  servies en 11e (+ « semblables-oui-non ») ; `src/ref_co.js` régénéré (11e : 78 compétences avec questions sur 86).
  Test complet du chapitre : 5 lignes (11ES3.01–04 et 9ES5.01 des isométries), toutes servies.
- `tests/ref_co.js` : contrôle « Transformations » (compétences, une question par compétence de ses formes, ≥ 3 techniques
  et ≥ 3 formes par niveau, toutes q.co = [11], toute forme de TECH servie, 1re Collège sans forme de 11e).
- `tests/questions.html#section=figs_transfo11` (nouvelle section) : fidélité des figures (images exactes, longueurs à
  l'échelle, coordonnées de l'énoncé = dessin, réponse jamais dessinée, réponse cohérente avec le centre / le rapport).
- Sujet `RICH.simil11` refait (`grades: [11]`) : « Homothéties sur quadrillage » (ES83 : H(O ; ±2), H(O ; ±½), aires,
  homothétie qui relie les deux images), « Centres et rapports » ([AB] ∥ [CD], O et I, signes, OC et AC), « Le signe et la
  taille du rapport » (ES85), « Une similitude » (H(O ; k) puis symétrie d'axe, semblables, aires), « Quatre homothéties »
  (polycopié du collègue), « Le projecteur », « Le grand modèle de bouteille » ; raisonnements : trouve l'erreur (longueur
  négative), vrai ou faux (−1 = symétrie centrale, longueurs, droites parallèles, rectangles), « Qui a raison ? » (somme
  ou produit des rapports). Retirés : la maquette, la photo, « une homothétie », « retrouver le rapport ».

## Contrôles

- Sonde non commitée `tests/_trf11.html` (200 tirages par niveau, profil 11e) : 0 échec ; réponses acceptées, chaque étape
  acceptée, dernière étape = réponse, pièges ≠ réponse, triviales 0, réponse visible 0, 5 techniques aux N2 et N3 (4 au N1),
  8 / 11 / 11 formes par niveau ; Jour J : 6 lignes (11GM3.01, 11ES3.01–04, 9ES5.01), chacune produit une question ;
  sujet : 400 tirages sans texte cassé ; 1re Collège : aucune forme de 11e.
- `questions.html#section=figs_transfo11` : 900 questions, 414 figures contrôlées (303 images, 310 coordonnées écrites,
  98 figures cotées, 277 réponses), 0 infidèle. `ref_co.html`, `perco.html`, `figs_angles11` : verts ; suite `--rapide` : 43 pages, aucun échec.
- Planche : `~/Projets/5min2maths-presentation/controle/transformations_11e/index.html` (2 captures par forme, Jour J,
  sujet en 2 tirages), relue ; corrigé : triangles « cote » impossibles (4, 9, 5) ou isocèles ambigus, centre O / I posé
  sur les droites, cotes des triangles semblables vers l'intérieur, rapports séparés par des virgules (« 5, 2,5, −4 »),
  projections rognées et noms sur les rayons, quadrillage −10…10 illisible, « (O : l'origine) » coupé par la ponctuation.

## Poids

Formes et sujet ≈ +16 Ko gzip en 11e (paquet 11s ; aussi chargé en 1re, MP et France). Mesures : 9e 1371 et 10e 1383 Ko
inchangées ; 11e 1466, 1re 1559, MP 2e 1932, 4e FR 2202. Plafonds de `tests/poids.html` : 11e 1470, 1re 1563, MP 2e 1935,
4e FR 2205. `tools/poids.py ordre --profils 9,10,11,12,13mp,fr8` : tout « ok » (empreinte identique, 9e et 10e compris).

## À décider (enseignant)

1. Chapitre « si le temps » sans évaluation ni théorie distribuée : formes modelées sur les MER 11e et le polycopié d'un
   collègue. À recaler sur votre évaluation et votre dossier quand ils existeront.
2. Similitude (11ES3.03–04, LS au référentiel ; « sensibilisation » en LS dans les indications 2023) : gardée pour tous
   (pas de section dans l'app), au niveau 2–3. D'accord ?
3. Rapports fractionnaires (2⁄3, −3⁄4) et coordonnées : au niveau ? (MER ES86 : 3⁄2 et −2⁄3.)
4. Projections (projecteur, ombre, sténopé à rapport négatif) au niveau 3 : contexte utile ou hors chapitre ?
5. `isom` (isométries de 9e–10e) reste au chapitre 11 de 11e sans forme de 11e : le Jour J y ajoute 9ES5.01. Garder ?
