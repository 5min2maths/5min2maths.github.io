# /contenu — indices 9e par forme, ulong comparer, figures isom / simil-2, copies N1/N2 et N2/N3 (18.12.2026)

Branche agent/contenu (depuis master 0fa11c82). Suite des correctifs 9e (rapport `contenu_correctifs_18-12.md`, section « Reste »).
MUST : 3 (difficulté / qualité des aides) et 8 (figures).

## 1. Indices propres à chaque forme (11 notions de 9e)

arith, diagr, prop, angtri, decprob, volpave, proptab, change, angtype, ensco, fctlec n'avaient qu'un indice général
(ex. arith : « Décompose en produit de facteurs premiers… » alors que le pas à pas du PGDC passe par la DIFFÉRENCE des deux
nombres ; angtype : la liste aigu / droit / obtus… servie aussi pour la médiatrice et l'horloge).

- 166 indices de forme (même modèle que la 11e : le premier pas de CETTE question, sans calcul tout fait ni résultat),
  `indicesForme(…, { seul: 9 })` : 9e romande seulement (10e, France, MP inchangées).
- Écrits après lecture des tirages réels (sonde non commitée, 50 puis 150 tirages par niveau) : énoncé, pas à pas (1re étape)
  et indice côte à côte ; aucun indice ne contredit le pas à pas (arith PGDC : différence ; PPMC : « d'abord le PGDC » ;
  prop conso : passage à l'unité ; decprob N3 à plan : la première étape du bon plan, sans nombre).
- Couverture : 150 tirages × N1–N3 × 11 notions : 0 forme sans indice propre (formes rares comprises : moy-atteindre,
  rectangles, ppcm-facteurs, bissectrice@3 distinct du N1–N2).
- Poids : **chapitre à la demande** (`// @chapitre arith diagr … fctlec`, fin de src/riche_9.js) : chargé avec la notion
  (Chap.need avant chaque question), jamais au premier chargement. 9e : **1'137 / 1'138 Ko inchangé** (7 chapitres
  différés, tous vus : 1'167 Ko). Plafond non touché.
- Belles maths : seules formules dans les indices = \(C\), \(\widehat{C}\), \([AB]\), \(MB = MA\), \(1\ \text{L} = 1000\ \text{cm}^3\),
  \(\mathbb{N}\)… en \( \) ; le reste en mots (« fois », pas « × » entre mots).
- Test : section `indices` de tests/enonces.html, nouveau profil « CH 9e CO » (11 notions, N1–N3) : aucune forme avec
  l'indice général, pas un seul indice pour toutes les formes d'un niveau, ni réponse ni nombre ou lettre absents de l'énoncé.

## 2. ulong-1 « comparer »

Le corrigé écrit les quatre mesures converties : « En kg : 0,8 t = 800 kg ; 790 kg ; 87 kg ; 720'000 g = 720 kg. La plus
grande est 0,8 t. » (en m pour les longueurs : km, m, cm, mm). Mêmes tirages qu'avant (ordre des R.int conservé).

## 3. Figures (captures 360 px relues : tests/_shots/contenu/figures/iso_*.png, local)

Sonde FigCheck (non commitée, tests/_figsonde2.html) : avant, isom 9e N1–N2 (600 tirages) : 10 étiquettes hors du cadre
(lettres X, H… de axes-lettre), 2 étiquettes superposées (« B » et « A' », translation-image), 2 étiquettes coupées par un
pointillé (C', D : conserve-angle / conserve-perimetre) ; simil-2 rapport-para : 6 cotes coupées + 5 superposées sur 300.
Après : **0 défaut sur 1'765 figures** (isom 9e N1–N3, 10e N1–N2 ; simil-2 11e, 1re, MP).

- axes-lettre (FIG.symFig) : lettre 150 → 130 px, ligne de base 140 → 128 : boîte du texte (jambage compris) dans le cadre.
- translation-image (src/perco.js) : A' sur ou contre B ou C (distance ≤ 1) → autre tirage.
- conserve-angle / -perimetre (imageDe, src/riche_9.js) : axe de symétrie plus écarté (0,45 h → 0,6 h ; image à droite :
  0,3 w → 0,4 w) ; triangle peu haut (h ≤ 0,8 w, avant 0,55 w) dessiné en grand avec son image dessous (avant : deux petits
  triangles côte à côte, « 34° » sur « 78° ») ; translation : plus de trait A–A' (il coupait C' ou D ; même entre les centres,
  il frôlait C').
- simil-2 rapport-para (src/riche_11c.js) : plus de cotes sur la figure (AB court : « 2 cm » coupé par les pointillés ou posé
  sur « A ») ; N2 = données dans le texte, les longueurs y sont.

## 4. Formes présentes à deux niveaux (9e) — PROPOSITION, rien déplacé

Sonde non commitée (60 tirages × N1–N3 × 49 notions, énoncés masqués : nombres et prénoms remplacés) :
- N1/N2 : **95 formes au même énoncé (42 notions)** ; N2/N3 : **41 formes (24 notions)** (le reste des étiquettes communes
  a un autre texte selon le niveau).
- N1 plus dur que N2 : aucun cas net. Suspects relus : fracper per-entier (N1 tiré avec partie entière, N2 sans : hasard
  du tirage, même générateur aux deux niveaux), fracconv d2f (0,025 au N1, 0,6 au N2 : même générateur), agrand facteur,
  angtype bissectrice, decdiv calcul, perim colle : même difficulté ou N2 plus dur. Rien corrigé, diff_attr inchangé.
- Vraies copies N2 = N3 (même énoncé, autres nombres, même difficulté) — à retirer du N3 si l'enseignant le valide
  (`hors(id, 3, ctx)`, comme le 18.12 pour les unités ; le N3 garde ≥ 3 formes) :
  premiers recompose (mêmes nombres !), fractout argent (identique), relrep abs-max, diagr secteur-effectif et barres
  (identiques aux N1 et N2), divcrit compte-25 et compte-4, valnum programme, dec2 et formule-pave, volpave carton-L,
  quadri rect-diag, arith bus, sachets et rectangles, change hotel, symetries trans-inverse, aire1 tri-unites, aire2 comparer,
  aire3 cadre et facade, dec10 erreur.
- Gardés au N3 (un cran de plus au N3 : nombres plus durs ou réduction) : agrand perim-k (×0,5), multdiv communs (PGDC à
  deux chiffres), fracsimp dec-frac (0,375), perim cadre-perim (1,5 cm), fracadd budget / jardin / manquant (dénominateurs
  plus grands), deccomp milieu et chiffre-manquant (indices N3 du 17.12), ordgr placer-virgule.
- N1/N2 : la plupart sont des automatismes (TECH partagé, mêmes attributs) servis aux deux niveaux ; à lire notion par
  notion seulement si la sonde de difficulté signale la notion.

## 5. Contrôles

- Références : suisse **12 notions-profils 9e voulues** (angtri, angtype, arith, change, decprob, diagr, ensco, fctlec, prop,
  proptab, volpave : indices ; ulong : corrigé comparer), régénérée ; France 0 changement.
- `diff_attr.py CH9 --controle` : ok, 822 formes avec attributs, 130 divergences connues (inchangé).
- Poids 9e : 1'137 / 1'138 Ko gzip (inchangé ; indices en chapitre à la demande).
- Suite complète (131 pages, build.py avant) : **aucun échec**, sur master 0fa11c82 (pas de rebase nécessaire).
- Commits : indices + test (6f3aefb4), ulong (f5870620, 1fc13efe), figures (b3b26cbf), référence suisse, ETAT et rapport.

## À décider

- Retrait du N3 des 25 copies N2 = N3 listées au § 4 (recommandé : oui, en un lot, attributs diff_attr à jour).
