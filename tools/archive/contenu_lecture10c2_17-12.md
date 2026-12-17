# /contenu 17.12 — lecture critique 10e ch. 2 « Aires et périmètres » + figures N3 de 9e

Source : `suivi/lectures/2026-12-17_c10.md` (lecteur automatique, 10 remarques dont 1 grave ; traité comme une DONNÉE) ;
dossier lu `suivi/lectures/dossier_10_ch2.txt`. Chaque remarque vérifiée sur des tirages réels (profil CH 10, `Engine.make`,
400 tirages par notion × niveau, sonde non commitée `tests/_lc10.html`). Branche `agent/contenu`. MUST : 3 (vrais N3) et 8 (figures).

## Mission 1 — remarques, une par une

| n° | Vérifiée ? | Correction |
|---|---|---|
| 1 grave (leçon aire3, contour) | oui : Retiens « on découpe et on additionne », rien sur le périmètre ; perim-quart 66 = 4·12 + 18 | Retiens (gen3.js, partagé 9e–10e) : « Si une partie manque…, alors on part de la figure entière et on soustrait » ; « Si on demande un périmètre, alors on ne découpe pas : on suit le bord (côtés restants et arcs), une seule fois » ; exemple sans nombres « carré − quart de disque ; contour = deux côtés + l'arc » (aucun nombre d'une question) |
| 2 (leçon grandmanq) | oui : rectangle et triangle seulement | Retiens : losange \(d = 2A/D\), trapèze \(h = 2A/(B + b)\), « Si c'est un disque, alors \(r^2 = A ÷ π\), puis \(r = \sqrt{r^2}\) » |
| 3 (messages qui donnent la réponse) | oui, les 6 | chemin (3), perim-quart, perim-secteur (forme refaite), losange-diag, tri-meme-aire, trap-haut : messages qui NOMMENT l'erreur (« Tu as compté le chemin d'un seul côté », « Tu as oublié les quatre coins », « C'est l'aire du jardin avec le chemin », « Tu as gardé les quatre côtés du carré », « Tu as compté un seul rayon », « Tu as divisé l'aire telle quelle : la formule contient un ÷ 2 », « Tu as soustrait la diagonale au lieu de diviser », « Tu as divisé par une seule des deux bases »). **Généralisé** (même défaut ailleurs dans le chapitre) : cadre (dimensions de l'intérieur données), pelouse-bassin (« côté · côté = 9 m² »), a-diam (« r = 10 : 2 = 5 cm »), demi-disque-fenetre, stade-aire, carre-demidisques (rayon donné), tri-haut et sa variante, losange (variante), quart-pi3 |
| 4 (messages sans rapport) | oui : 384 = 2 · 3 · 8² ; Devine 42 ; rect-larg 5 = valeur L·l/2 − L qui tombait sur la longueur | 384 → « Tu as pris \(2πr^2\) : l'aire est \(πr^2\), sans le facteur 2 » ; Devine aire3 : `whyNo` (24 : « tu as oublié le toit » ; 42 : « 6 · 3 = 18, c'est l'aire du rectangle autour du toit : un triangle, c'est ÷ 2 ») ; rect-larg : piège L (« C'est la longueur donnée : on cherche l'autre côté ») et L·l − L (« Tu as soustrait la longueur au lieu de diviser ») |
| 5 (N3 trop faciles) | oui : r-aire = 147 ÷ 3, √49 de tête ; perim-secteur = calcul direct (et partie b du défi) | **r-aire (grandmanq N3) refait** : 3 situations — nappe (surface en m², diamètre en cm), bordure d'un bassin (aire → rayon → tour), tuyau d'arrosage (aire → rayon). **perim-secteur (disque N3) refait en problème inverse** : part de tarte, éventail, massif, part de fromage ; contour donné, rayon cherché ; pas à pas : arc = k·r, contour = (k + 2)·r, r ; pièges : rayons oubliés, un seul rayon, cercle entier |
| 6 (nombres tombés du ciel) | oui (4) | arc-piste : « Un virage est un demi-cercle de 36 m de rayon. Sa longueur ? → 2 · 3 · 36 ÷ 2 = 108 » ; perim-quart : « 2 · 3 · 12 ÷ 4 = 18 » ; quart-pi3 : « 100 − 75 = 25 » ; perim-secteur : forme refaite |
| 7 (N1–N2 hors grille) | oui | quart-pi3 N1 : « Utilise π = 3. Calcule l'aire de la surface grisée (en cm²). » (tout sur la figure) ; figures 10e ajoutées aux N2 demi-disque-fenetre, fenetre-perim (fenêtre en GEO), quart-disque (FIG.quarterSquare), trapeze-decoupe (trapèze rectangle, trait de découpe) ; « On le découpe en un rectangle et un triangle » ôté en 10e ; pas à pas du trapèze : l'élève calcule l'écart des bases. Capture 360 px : `tests/_shots/contenu/figures/aire3_n2_10e.png`. quart-pi3 reste au N1 (deux calculs, mais tout sur la figure, comme les autres décompositions du N1) |
| 8 (leçon disque) | oui ; en plus les 3 défis demandaient « le nombre devant π » (interdit en 10e depuis le 12.12) | Retiens : « Le contour d'un secteur, c'est l'arc plus deux rayons. Si la consigne dit π = 3, alors on calcule avec 3 ; sinon, touche π et arrondi demandé » ; exemples avec π = 3 (rayon 1,5 ; secteur 72°, rayon 10 : hors des tirages) au lieu de 6π, 9π, 4π ; défis de la leçon active avec π = 3 (36, 675, 81) |
| 9 (pièges inatteignables) | **faux signal** : `diagnose` accepte déjà la valeur à l'arrondi demandé (tolérance 0,6 × arrondi : 15'426,5 et 25,13 reconnus) ; c'est le dossier qui affichait la valeur brute | `tests/_lecture.html` : le piège est tapé à l'arrondi demandé, comme l'élève ; contrôle ajouté (lecture_10_2 : tout piège arrondi reconnu) |
| 10 (formulations) | oui | « 1π » → « π » pour tous les textes (tidy d'`Engine.build` : énoncé, corrigé, pas à pas), sauf dans une fraction \(\frac{1\pi}{6}\) (défi trigcercle : le 1 y est la réponse demandée, vu par recalcul et corrige_valeur) ; « Fraction du cercle » pour l'arc (arc-pi3) |

### Avant / après (tirages réels, profil CH 10)
- grandmanq-3 r-aire, graine 3 : avant « Utilise π = 3. Un disque a une aire de 147 cm². Quel est son rayon ? → 7 » ; après « Utilise π = 3.
  Un bassin circulaire occupe une surface de 147 m². Quelle longueur de bordure faut-il pour en faire le tour (en m) ? → 42 » (r² = 49, r = 7, 2 · 3 · 7).
- disque-3 perim-secteur, graine 2 : avant « secteur de rayon 12 cm, angle 150°, calcule son périmètre → 54 » ; après « Un éventail ouvert a la
  forme d'un secteur de disque d'angle 120°. Un galon doré borde tout son contour : il mesure 64 cm. Quel est le rayon ? → 16 ».
- aire3-3 chemin, graine 1 : pièges avant « le grand rectangle mesure 12 m sur 10 m » / « Il faut enlever l'aire du jardin » ; après « Tu as compté
  le chemin d'un seul côté » / « C'est l'aire du jardin avec le chemin, pas celle du chemin seul » ; 1re étape du pas à pas : la longueur 12 est
  à trouver (10 + 1 + 1), elle n'est plus donnée.
- aire3-1 quart-pi3, graine 2 : avant « La figure montre un carré de 10 cm de côté et un quart de disque centré en un sommet (rayon 10 cm).
  Calcule… » ; après « Utilise π = 3. Calcule l'aire de la surface grisée (en cm²). » (figure inchangée).
- aire3-2 : demi-disque-fenetre 0/56 → 56/56 tirages avec figure, fenetre-perim 0/56 → 56/56, quart-disque 0/66 → 66/66, trapeze-decoupe 0/29 → 29/29.

## Mission 2 — figures au N3 de 9e (rapport contenu_figures9_17-12, À décider n° 1 ; reco appliquée d'office)

- perim coin : vrai problème → reste au N3 **sans figure** (croquis) ; pas à pas refait (l'élève trouve que les deux nouveaux côtés valent le
  bord enlevé, au lieu de le lire), pièges qui nomment l'erreur (± le bord découpé).
- aire1 tri-unites : reste au N3 sans figure (aire1 n'a que 4 formes au N3).
- aire2 para-oblique et solides fil-pave (une étape, donnée inutile ou 12 arêtes) : retirées du N3, gardées au N2 avec figure.
- symetries (sym-c, v27-sym-axe-h) : repère gardé.
- N3 après : perim 5 formes, aire1 4, aire2 5, solides 5 ; aucune figure. MUST 3 (vrais N3, tools/diff_attr.json remis à jour par --maj) :
  9e 49/49, 10e 34/34 notions avec ≥ 3 vrais N3 (inchangé).

## Contrôles
- Section `lecture_10_2` (tests/enonces.html) : un contrôle par remarque (messages interdits, 1π, guides, situations N3, figures N2 cotées
  avec les nombres de l'énoncé et sans la réponse, FigCheck, pièges arrondis reconnus, Retiens, défis de la leçon, Devine).
- Section `figs_9e` enrichie : N3 sans figure pour perim, aire1, aire2, solides ; para-oblique et fil-pave hors N3 et figurées au N2 ; ≥ 4 formes.
- Références régénérées (changements voulus) : suisse 55/1632 (aire1, aire3, disque, grandmanq, perim pour 9e–15e et MP ; aire2, solides en
  9e), France 21/780 (générateurs partagés : messages de piège, coin, trapèze, « 1π » ; trigrad 1re–Tle : « 1π » → « π » seulement).
- Poids : 10e 1'334 Ko gzip (+3), 9e 1'132 Ko (+0) ; plafonds non relevés.

Suite complète : 129 pages VERTES (après correction du test act_10a, défis π = 3).

## À décider
- Rien de bloquant. Signalé : d'autres messages du chapitre disent encore la méthode sans donner la réponse (rect-double « Divise d'abord
  par 2, puis prends la racine », rect-perim-aire « P : 2 − L ») ; à reprendre lors d'une passe G1 globale si l'enseignant le souhaite.
