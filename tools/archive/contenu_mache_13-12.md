# /contenu n° 2 — chantier « pas à pas mâchés » (13.12.2026)

Branche `agent/contenu2`. Règle de l'enseignant du 13.12 : une étape ne donne jamais l'astuce ni le résultat intermédiaire
décisif (« fausse réussite »). Complément de 14h33 (sys3) : une étape n'enchaîne pas non plus plusieurs opérations ;
**une étape = une décision de l'élève** (poser l'équation, choisir l'opération, résoudre). La méthode et les calculs
intermédiaires vont dans le corrigé de l'étape (`sol`).

## Méthode

Sondes non commitées (`tests/_mache*.html`, gitignorées) sur 18 profils (CH 9e–4e Collège, MP1–MP4, FR 6e–Tle), niveaux
2, 3 et défi, 30 tirages par notion : 217 080 questions. Détecteurs :
- **A, équation réduite affichée** : la consigne montre `c·x = r` dont la solution est la réponse de l'étape (ou de la
  suivante), alors que `r` ou `c` ne vient ni de l'énoncé ni d'une réponse précédente (un rappel est permis) ;
- **B, valeur suivante affichée** : un nombre écrit après « = » est la réponse d'une étape suivante ;
- **C, étape trop grosse** : ≥ 3 verbes d'action, ou 2 enchaînés par « puis » ;
- en appui, tri à la main : réponse visible dans l'étape, mots-clés (« On obtient », « En remplaçant », « Regroupe : 2x = ? »),
  équation de mise en problème donnée.
Faux positifs écartés : points d'évaluation (« en x = 2 »), rappels d'une réponse d'étape précédente (fracconv « Donc 9x = a »,
probeq reduction, trigfn « 6x = 90° »), questions de N1 qui annoncent la méthode (application directe), formules de cours.

## Ampleur

Formes à pas à pas (N2, N3, défi, couples notion|forme distincts) : **≈ 3 900**. Vrais pas à pas mâchés ou trop gros :
**65** (≈ 1,7 %) — **34 corrigés** ici, **31 en 1re Collège** (fichiers `ch1c_*.js`, hors périmètre).
Étapes « trop grosses » (critère C) : 7 relevées après passage du détecteur (4 corrigées, 3 en 1re Collège) ; mes réécritures
ont été redécoupées d'emblée (une étape « pose » + une étape « résous »).

Par classe (formes accessibles à la classe, y compris les notions des années précédentes ; corrigées / reste 1re Collège /
formes à pas à pas N2+) :

| Classe | corrigées | reste (1C) | formes |
|---|---|---|---|
| 9e | 0 | 0 | 644 |
| 10e | 4 | 3 | 926 |
| 11e | 7 | 21 | 1 059 |
| 1re Collège | 4 | 23 | 1 302 |
| 2e Collège | 15 | 24 | 1 582 |
| 3e Collège | 16 | 24 | 1 701 |
| 4e Collège | 16 | 24 | 1 863 |
| MP1 / MP2 | 5 | 18 | 958 / 1 123 |
| MP3 / MP4 | 12 | 18 | 1 209 / 1 302 |
| 6e / 5e FR | 0 | 0 | 293 / 563 |
| 4e / 3e FR | 1 | 1 / 4 | 854 / 1 094 |
| 2nde / 1re / Tle | 5 / 5 / 6 | 7 | 1 091 / 1 480 / 1 782 |

Le gros du défaut est concentré dans les équations et systèmes de 1re Collège, réutilisés par 11e, 2e–4e Collège, MP et
France (d'où les « reste » élevés partout).

## Corrigé (34 formes, 14 fichiers)

- **ch_mp3.js** : eqirrmp parasite / isoler / general (« Au carré : x² − 9x = 0 » donné → « Élève au carré et ramène à 0 :
  que vaut c ? » puis « Résous ») ; eqratmp valeur-interdite (idem) et trajet (mise en équation donnée → « Note v… mets en
  équation ; sans dénominateur, v(v + w) = ? ») ; eqlog somme-rejet (« Somme = log du produit : … Que vaut 10¹ ? » → c, puis
  résous) ; changement-variable exp et log (« On pose X = 2ˣ » → « Quelle inconnue auxiliaire ramène au 2e degré ? … b ? »).
- **ch_mp2.js** : droitesinter egaliser (« on égalise et on regroupe : 3x = 12 » → coefficient, puis x).
- **ch3c_ana.js** : continuite parametre-deux-cotes (condition de continuité donnée → à écrire).
- **gen3.js** : homogrec onefrac (équation regroupée donnée, coefficient visible) et f⁻¹(k) ; probrat cycliste (équation du
  2e degré donnée, « produit des racines » visible).
- **gen2.js** : eqrat produit en croix (N2) et dénominateur commun (N3) ; homog (« On isole x : x(…) = … » donné).
- **variantes.js** : homogrec v27-hom2-c, v27-hom-expr (inversion complète donnée) ; eqrat v27-rat2-x, v27-rat3-xx,
  v27-rat3-lin ; probrat train et randonnée ; eq1 moins-paren (« Regroupe : −2x = ? ») ; probeq ages-capitaine et billets
  (mise en équation donnée) ; eqfrac troupeau (équation du problème donnée).
- **riche_11c.js** : repere inter-calc (11e N3) ; fctlec volumes-egaux (« 3x = 6 − x. Que vaut 4x ? »).
- **ch11_ang.js** : angles plat (« 6x + 0 = 180. 6x = ? » : réponse visible).
- **riche_10.js** : eq1 paren-droite (« Regroupe : 6x = … »).
- **ch2c.js** : polyexpr zero-double-point (forme factorisée donnée).
- **perco.js** : litconv meme-valeur (« Équation 10y = −40 : y ? »).
- **ch11_no.js** : fracmul etagee (« Puis on divise par 3/4 (on multiplie par 4/3) »).
- **ch11_litt.js** : distrib degre3 (« Puis … ; additionne et réduis », trop gros).
- **generators.js** : prop taux de change (la question « multiplie ou divise ? » suivie de « Calcule 248,4 : 0,92 »).

Sens mathématique inchangé (mêmes réponses finales ; le nombre d'étapes varie de ±1). Pièges inchangés.

## Contrôle automatique

`tests/enonces.html#section=pas_a_pas_maches` (page de thème « énoncés », qui charge déjà toute l'app) : critères A, B, C
sur 13 profils, N2–N3 et défis, 10 tirages (≈ 49 000 questions, ≈ 25 s). **Seuil : 0 nouveau cas.** Les 21 cas connus sont
listés dans `CONNUS` avec leur raison (18 en 1re Collège, 3 faux positifs fracconv) ; la liste ne peut que diminuer, un
ajout doit être daté et justifié dans la page. Un cas connu qui disparaît est signalé « info » (pas un échec).

## Reste — 1re Collège (pour l'agent de `ch1c_*.js`, plus tard)

- **ch1c_sys.js** : sys2 subst, subst-isoler, combin, fraction, fracsys, droite, verif-param, ordonner ; sysprob tirelire,
  poches, nombres, ages-futur, iso-perim (rectangle : « en additionnant : 2L = ? », limite) ; sys3 parabole, cafeteria
  (gauss : traité par la session principale).
- **ch1c_eq.js** : eqirr parasite, coeff-parasite, carres-elimines, deux-carres ; eq1 carres-elimines (trop gros), parametre
  (« (…)m = 4 ») ; eq2 carre-ramener (trop gros), erreur (« Tout à gauche et factorisé : x(x − 5) = 0 ») ; eq2fact frac-coef
  (trop gros), carre-fois (astuce « carré = carré » donnée), nombre-trinome ; eqfrac xdeuxcotes (« regroupe les x à gauche :
  x = ? »), croix3 ; probeq restaurant (« Développe … et regroupe : 2x = ? »).
- **ch1c_arg.js** : tradalg trois-chiffres, impairs-somme.

## À décider (limites de la règle)

- optim prix (N3) : le modèle R(x) = (p − x)(n + kx) est donné à l'étape 1 ; c'est le cœur du problème.
- derivseconde parametre-inflexion (Tle, N3) : f''(x) donnée.
- droiteparam axe (MP4, N2) : « On pose y = 0 » (idée clé, mais c'est la définition).
- eqratmp produit-croix (MP3, N2) : produit en croix écrit en entier dans la consigne.
- cart equidistant (2e Collège, N3) : « Développe PA² = PB² ; les x² s'éliminent » (guide fort, l'élève calcule).
- milieux equation (FR 2nde, N3–défi) : l'équation BC = 2·IJ est écrite à l'étape 2 (rappel de l'étape 1, limite).

## Phase 2 (13.12 après-midi) : 1re Collège

Fichiers libérés par la session principale (branche avancée sur dafb4aa). Les **31 cas** du « reste » ont été corrigés, plus
3 étapes trop grosses de 1re et 2 cas apparus avec 20 tirages (continuite prolongement-racine, droiteparam axe).
Modèle suivi : sys3 « gauss » (une décision par étape : choisir le multiple, poser, résoudre).

- **ch1c_sys.js** : sys2 subst (« Remplace…, puis résous » → coefficient après substitution, puis x), combin et fraction
  (« par quel nombre multiplies-tu la 2e ? », coefficient après soustraction, puis l'inconnue), ordonner, fracsys, droite,
  subst-isoler (isole x → expression ; coefficient ; y), verif-param ; sysprob tirelire, poches, nombres, ages-futur,
  iso-perim : les versions « Pose un système…, puis résous-le » du matin étaient TROP GROSSES pour le contrôle ; découpées en
  une étape « écris l'équation » (réponse = expression, ex. membre de droite 2(y + 8)) et une étape « résous » ;
  sys3 parabole (une équation par point ; retranche ; b ; a) et cafeteria (c − j, 2g − j, remplacement → 7g, g).
- **ch1c_eq.js** : eqirr parasite, coeff-parasite, carres-elimines, deux-carres (l'équation au carré n'est plus donnée) ;
  eq1 carres-elimines (trop gros, découpé) et parametre ; eq2 carre-ramener (découpé) et erreur (« quelle solution la
  division par x a-t-elle fait perdre ? ») ; eq2fact frac-coef (découpé), nombre-trinome, carre-fois (l'astuce « carré =
  carré » n'est plus donnée : l'élève trouve (3x)², puis les cas égaux / opposés) ; eqfrac xdeuxcotes, croix3,
  deuxfractions ; probeq restaurant, reduction.
- **ch3c_ana.js / ch_mp4.js** : continuite prolongement-racine (« Simplifie, puis remplace »), droiteparam axe.
- Non modifiés, jugés acceptables : tradalg trois-chiffres et impairs-somme (rappel d'une étape précédente), sysprob rectangle.

Contrôle : 20 tirages par notion (≈ 99 000 questions, ≈ 4 300 formes à pas à pas) ; **cas connus : 3** (faux positifs fracconv).
Bilan total du chantier : 65 + 5 = **70 formes corrigées**, 0 reste hors faux positifs.
