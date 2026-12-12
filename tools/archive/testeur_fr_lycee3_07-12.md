20 problème(s) dont 4 grave(s)

# Test France lycée, 3e tour (2nde FR-10, 1re FR-11, Tle FR-12) : 07.12.2026

Méthode (≈ 90 min, copie `~/Projets/5min2maths-wt/testeurs`, HEAD 34ffce2, rien commité, aucun fichier suivi modifié) :
- 4 pages jetables `tests/_t3l_*.html` (toutes les sources dans l'ordre de build.py), supprimées à la fin.
- **9'996 questions** `Engine.build` + `Engine.finalize` (profil FR, notions « de l'année » de `Engine.catalog`), niveaux 1 à 4, graines 1 à 21 : 2nde 43 notions, 1re 42, Tle 34.
- **Leçons** (`screenLesson`, texte rendu par l'app avec `frDom`) de toutes ces notions, accueil et « Mes compétences ».
- **Trésors cachés** (`Curieux.available` + `build`, graines 1–3, textes passés par `frLocalQ`) : 341 trésors en Tle ; **récits** (`Histoire.ok`) : 338 en Tle.
- **Sujets de préparation** (`mockNew` + `mockQuestions`) : chaque chapitre de 2nde, 1re et Tle, niveaux standard et exigeant, 3 sujets chacun (156 sujets).
- Contrôles automatiques (motifs : notation, CHF, Suisse, TeX, point décimal, valeur attendue absente du corrigé), puis **chaque point relu à la main deux fois** (deux tirages ou deux graines, et lecture du code source).
- Non re-signalé : tout ce qui figure dans les rapports des tours 1 et 2 et dans « Reste à faire (France) » d'ETAT.md (G1 `forms: null`, grille de 2nde avec le collège, coefficients 1, ÷, égalités répétées, décimaux à rallonge, « Tape le numéro », M2 texte brut d'etudelnexp-4 / expderiv-4, variété de tvi / recurrence / limites / integrale / eqdiff, etc.).

Codes : `id-niveau-graine` (graine en base 36), comme `Engine.build(id, niveau, graine, {system:"FR", grade})`.

---

## GRAVES

### 1. Tableau de signes : l'inéquation affichée n'est pas celle qui est corrigée (facteur « −x » sans parenthèses)
- **Notions / classes** : tabsignes-3 (2nde, forme `produit-negatif`), affzero-1 (1re, même forme reprise par `old("tabsignes", 2, ["produit-negatif"])`).
- **Vu** :
  - tabsignes-3-1 (FR-10) : « Résous \((x + 2)-x \le 0\) » ; réponse attendue \(]-\infty ; -2] \cup [0 ; +\infty[\).
  - affzero-1-a (FR-11) : « Résous \((2x + 12)-2x > 0\) » ; réponse attendue \(]-6 ; 0[\).
  - même cause, lisible mais maladroit : affzero-1-k FR-11 « \((x + 3)x > 0\) ».
- **Pourquoi c'est faux** : écrit ainsi, \((x+2)-x \le 0\) se réduit à \(2 \le 0\) (aucune solution) et \((2x+12)-2x > 0\) à \(12 > 0\) (tous les réels). L'élève qui calcule juste est compté faux.
- **Cause** : `facT` (src/fr_2nde.js l. 202) écrit un facteur \(ax\) (b = 0) sans parenthèses : `lin(-1, 0)` = « -x », collé après la première parenthèse. La règle `tidy` de `Engine.build` ne remet en tête que le facteur « (x) ».
- **Correction** : dans `facT`, mettre le monôme en tête (« \(-x(x+2)\) ») ou toujours entre parenthèses (« \((x+2)(-x)\) ») ; contrôle dans tests/france.html : aucun énoncé `\)\s?-?\d*x\s*[<>\\]`.

### 2. Sujet de préparation : des notions entières du chapitre n'y apparaissent jamais
- **Classes** : 2nde, 1re, Tle (règle « Jour J couvre tout le plan »).
- **Vu** (6 sujets par chapitre, standard + exigeant ; notions jamais tirées) :
  - 2nde « Fonctions » (2AN) : **fref, tabvar, affzero** absentes (fonctions de référence, tableau de variations, signe d'une fonction affine) ; le sujet n'a que absval, lectgraph, modaff (ex. absval-1-es2 : « le thermomètre indique −9 °C ; l'après-midi 4 °C. De combien de degrés la température a-t-elle monté ? », niveau 5e) ;
  - 2nde « Nombres et calculs » (2NC) : **ineq1, tabsignes, compdiff** absentes ;
  - 2nde « Statistiques et probabilités » : **probcond** absente ; 2nde « Géométrie » : **vect3e** absente ;
  - 2nde « Automatismes » : 10 notions sur 15 absentes (distrib, factor, idrem, eq1, fimg…) ;
  - 1re « Dérivation » : posrelc absente ; 1re « Automatismes » : 8 notions sur 13 absentes ;
  - Tle « Logarithme népérien » (TLN) : **lnfr et etudelnexp** absentes (54 questions : lnexp 33, croissance 21 ; en partie A : « Dérive \(f(x) = 5e^{2x} + 3x\) », « Calcule \(\int_0^{\ln 5} 4e^x\,dx\) ») ;
  - Tle « Géométrie dans l'espace » : **pscal3d et distances** absentes.
- **Pourquoi c'est grave** : l'élève qui révise « Fonctions » ou « Logarithme népérien » avec le sujet comme le vrai ne voit jamais le cœur du chapitre (fausse impression d'être prêt).
- **Cause** (src/sujet.js) :
  - `mockPlan` sans banque riche : `ids.slice(0, 5)` (partie A) et `ids.slice(0, 4)` (partie B) : les notions au-delà de la 5e (ordre du référentiel) ne sont jamais tirées ;
  - `richPlan` (chapitre reconnu par `richChapter`, banque suisse) : la partie A ne tire que dans `mine = C.ids ∩ ids` ; les notions françaises hors de la banque ne reviennent qu'en bouche-trou de B, s'il manque des exercices riches.
- **Correction** : tirer les notions de A et B parmi **toutes** les notions choisies (rotation aléatoire, au moins une question par notion si leur nombre ≤ 8, sinon couvrir en priorité celles non vues dans le sujet précédent) ; en France, n'utiliser une banque riche que si ses notions couvrent le chapitre ; test : 30 sujets par chapitre FR, chaque notion au moins une fois.

### 3. Hors programme de Tle 2019 en géométrie dans l'espace (produit vectoriel, plans paramétrés, formule de distance)
- **Notions** : plans, distances (Tle).
- **Vu** :
  - **produit vectoriel** : plans-4-2 « \(\vec{n} = \overrightarrow{AB} \times \overrightarrow{AC} = (-5 ; -5 ; -5)\) », indice « Un vecteur normal : n = AB × AC (produit vectoriel) » (7 tirages sur 21 de plans-4) ;
  - **représentation paramétrique d'un plan** : plans-1-2 « Le plan \(\pi\) a pour équations paramétriques \(\begin{cases} x = s + t \\ \dots\end{cases}\) », plans-2-1 (appartenance), plans-3-1 (« Écris une équation cartésienne du plan \(\pi\) » à partir de deux paramètres) ;
  - **formule de la distance point-plan** donnée et appliquée : distances-1-4 « \(\delta = \frac{|2 \times (-2) - 2 \times (-1) - 1 \times (-3) + 6|}{\sqrt{9}}\) », indice « Point-plan : |ax + by + cz + d| ÷ √(a² + b² + c²) » ; distances-3 et -4 ; distance entre deux plans parallèles (distances-1-3 « \(\delta = \frac{|9 - 7|}{7}\) »).
- **Pourquoi** : le programme 2019 (spécialité) ne connaît que la représentation paramétrique d'une **droite**, l'équation cartésienne d'un plan et le **projeté orthogonal** (la distance se calcule par le projeté). Le produit vectoriel n'existe pas au lycée français. Les deux premiers points sont sûrs ; pour la formule de distance : **hors programme en tant que formule** (incertain seulement sur la tolérance des enseignants, elle n'est pas exigible).
- **Correction** : en France, retirer `plans` niveau 4 `troispoints` (ou le refaire par un système, comme plans-3-2), les formes paramétriques de plans, et réécrire distances avec le projeté orthogonal (\(H\) sur la droite \((P, \vec n)\)), indice compris.

### 4. Trésor caché « Le système pour gagner au loto » : Swiss Loto servi en France
- **Clé** : `lotto` (src/curieux.js l. 1551), sans `sys`, disponible dès la 2nde (uses proba, sci).
- **Vu** (FR-12, graines 1–3) : « Au Swiss Loto, on coche 6 numéros sur 42 et un numéro chance sur 6. Le gros lot : une chance sur 31 474 716 par grille… deux tirages par semaine (mercredi et samedi) ».
- **Pourquoi** : contexte suisse (et calendrier des tirages suisse) chez un lycéen français ; il existe déjà la paire `lotoch` (CH) / `lotofr` (FR) pour « Le gros lot ».
- **Correction** : `sys: "CH"` sur `lotto`, ou une variante FR (Loto : 5 numéros sur 49 + 1 sur 10, 19 068 840 grilles ; tirages lundi, mercredi, samedi) ; ajouter `lotto` au contrôle des trésors de tests/france.html.

---

## MOYENS

### 5. Produit scalaire écrit « n × u » (et « A + s × u + t × v ») dans les indices et énoncés de Tle
- **Notions** : posrel (indice commun, niveaux 1–4), plans (indices), plans-3-1 (guide).
- **Vu** : « Parallèles si n × u = 0 » ; posrel-4-1 c) « Produit scalaire n × u (n = vecteur normal de π) » ; plans-3-1 « Vérifie : n × u = 0 et n × v = 0 » ; plans-1-2 « Paramétriques : A + s × u + t × v ».
- **Pourquoi** : en France, « × » entre deux vecteurs se lit comme le produit vectoriel (inconnu) ou n'a pas de sens ; le produit scalaire s'écrit \(\vec n \cdot \vec u\).
- **Cause** : la source écrit « n · u » (src/ch3c_geo.js l. 594) ; `frThouPart` (texte hors formule) remplace « lettre · lettre » par « × » **avant** `frIdTxt`, dont l'exception [uvwn] arrive trop tard.
- **Correction** : écrire ces indices en TeX (\(\vec n \cdot \vec u\)) ; ou, dans `frThouPart`, ne pas convertir « n · u », « u · v », « AB · AC ».

### 6. Défis de géométrie et d'analyse en texte brut, vecteurs sans flèche (au-delà de etudelnexp-4 et expderiv-4 déjà listés)
- **Notions** (niveau 4, 21 tirages sur 21) : colin-4, droite3d-4, posrel-4, distances-4, plans-4, vect3d-4, pscal3d-4 (Tle) ; vect3e-4 (2nde) ; trigrad-4 (1re) ; eqdiff-4, intparties-4 (Tle).
- **Vu** :
  - colin-4-1 : « Les points A(−2 ; 3 ; 0), B(2 ; 7 ; 4) et C(8 ; m ; n) sont alignés. a) Nombre t tel que AC = t × AB (vecteurs) » ;
  - droite3d-4-1 : « a pour vecteur directeur u(−3 ; 1 ; −1) (on écrit A + t × u) » ;
  - vect3e-4-1 (2nde) : « c) Déterminant des vecteurs AB et AC » ; vect3e-4-4 : « selon le vecteur u(−7 ; −4) » ;
  - intparties-4-1 : « C(t) = 6t × e^(−t/3) » ; eqdiff-4-1 : « Q' = 3 − 0,2Q » ; trigrad-4-2 : « cos x = −0,28 et x est dans [π/2 ; π] ».
- **Pourquoi** : un vecteur sans flèche (« AC = t × AB ») est une égalité de longueurs pour un lycéen français ; « e^(−t/3) » n'est pas une écriture de cours.
- **Correction** : énoncés et intitulés des parties en TeX : \(\overrightarrow{AC} = t\,\overrightarrow{AB}\), \(\vec u\begin{pmatrix}-3\\1\\-1\end{pmatrix}\), \(\det(\overrightarrow{AB}, \overrightarrow{AC})\), \(6t\,e^{-t/3}\).

### 7. arctan en 1re (hors programme)
- **Notion** : tangente-4 (1re), forme « deux tangentes par un point » (9 tirages sur 21).
- **Vu** : tangente-4-1 : « c) Angle aigu entre les deux tangentes (°, au dixième) » ; corrigé « Pentes −4 et −6 : \(|\arctan(-4) - \arctan(-6)|\), angle aigu ≈ 4,6° » ; indice « L'angle d'une droite de pente s avec l'axe des abscisses vaut arctan s ».
- **Calcul refait** : tangentes en t = 2 et t = 3 (\(t^2 - 5t + 6 = 0\)), angle \(80{,}54° - 75{,}96° = 4{,}57°\) : juste, mais la fonction arctan n'existe pas au lycée français.
- **Correction** : en France, remplacer c) par une question du programme de 1re (point d'intersection des deux tangentes, ou ordonnée à l'origine de la seconde).

### 8. Notations non françaises en géométrie : plans nommés « π », \(\vec{AD}\) au lieu de \(\overrightarrow{AD}\)
- **Notions** : plans, posrel, distances (Tle, 234 occurrences) ; cart (2nde, 154 occurrences).
- **Vu** :
  - plans-2-2 : « Le plan \(\pi'\) passe par A… parallèle au plan \(\pi : 4x + 3y + 3z - 6 = 0\) » ; posrel-1-1 : « les plans \(\pi_1\) et \(\pi_2\) » ;
  - cart-3-2 (2nde) : « \(ABCD\) parallélogramme ⟺ \(\vec{AD} = \vec{BC}\) » ; cart-2-1 : « \(\vec{AP} = \frac14\,\vec{AB}\) ».
- **Pourquoi** : en France, un plan se nomme \(\mathcal{P}\) ou (P) (π est le nombre) ; un vecteur défini par deux points s'écrit \(\overrightarrow{AB}\) (la petite flèche de \vec ne couvre qu'une lettre).
- **Correction** : en profil FR, `\pi` désignant un plan → `\mathcal{P}` (dans les générateurs de ch3c_geo.js plutôt qu'en post-traitement), `\vec{XY}` (deux majuscules) → `\overrightarrow{XY}`.

### 9. Le même problème de notes revient 15 fois sur 21 (stats niveau 4, 2nde et 1re)
- **Notion** : stats-4 (FR-10 et FR-11), et toute question de niveau 4 ou à parties sur des notes (FR_NOTES : statfreq, stats, diagr, probeq, eq1, ineq).
- **Vu** : « Les notes de Yanis (sur 20) : 11 ; 14 ; 9 ; 15 ; 12. Le prochain devoir compte double. a) Moyenne actuelle b) Médiane actuelle c) Note à obtenir… pour finir avec 13 de moyenne » : 15 tirages sur 21, à l'identique (mêmes nombres).
- **Cause** : `FR_NOTES` (src/fr_fin.js l. 916–924) remplace tout défi suisse sur des notes 1–6 par `NDEF`, instance figée.
- **Correction** : paramétrer `NDEF` (prénom, 5 notes tirées entre 8 et 17, cible 12 à 15, contrôle « note à obtenir ≤ 20 ») comme les formes `equation` et `manque` déjà aléatoires.

### 10. Trésor « Cacher la pleine lune » : « Une pièce de 5 € » (n'existe pas)
- **Clé** : `lunepois` (sans `sys`), FR-10 à FR-12, graines 1–3.
- **Vu** : pari « Que faut-il tenir au bout de ton bras pour cacher la pleine lune ? Une assiette ¦ **Une pièce de 5 €** ¦ Un petit pois ».
- **Pourquoi** : la source dit « 5 CHF » ; la conversion CHF → € fabrique une pièce qui n'existe pas (la plus grosse pièce en euros vaut 2 €). (Même mécanisme sans conséquence pour `atome` : « pièce de 1 € », 23,25 mm, proche des 23,2 mm suisses.)
- **Correction** : « Une pièce de 2 € » (25,75 mm) pour la France, ou un objet neutre (« une balle de tennis »).

### 11. Récit « L'astrolabe » : « C'est plus au sud que la Suisse »
- **Récit** : « L'astrolabe, l'ordinateur des astronomes » (src/histoire.js), sans `sys`, servi en FR-10 à FR-12.
- **Vu** (corrigé de l'essai) : « \(90° - 50° = 40°\). C'est plus au sud que la Suisse. »
- **Correction** : texte neutre ou par profil (« C'est la latitude de Madrid ; Paris est à 48,9° »).

### 12. Vocabulaire et définition non français pour le logarithme (leçon de Tle)
- **Notion** : lnexp (Tle), leçon (src/ch4c_ana.js l. 2027).
- **Vu** : titre « **Logarithme naturel** et exponentielle » ; « \(\ln\) est la primitive de \(\frac{1}{x}\) qui s'annule en 1 ».
- **Pourquoi** : en France, « logarithme **népérien** » (c'est le titre de la leçon lnfr : « Le logarithme népérien ») ; au programme 2019, ln est défini comme la **réciproque** de exp, et les primitives viennent après.
- **Correction** : `labelFR`/titre FR « Logarithme népérien et exponentielle » ; première phrase FR « ln est la fonction réciproque de exp : \(e^{\ln x} = x\) ».

### 13. Accords : « les courbes … se coupent-ils », « racines … entre eux »
- **Notions** : posrelc-1 et inter-1 (1re) ; tabsignes-2/3, affzero-1/2 (2nde, 1re).
- **Vu** :
  - posrelc-1-1 : « Pour quelles valeurs de \(x\) les courbes de \(f(x) = x^2\) et \(g(x) = 4x\) se coupent-**ils** ? » ; inter-1-d idem ;
  - tabsignes-2-1 : « Zéros : −4 et −1. Le produit est positif à l'extérieur des **racines** et négatif entre **eux** » (frZero a transformé « zéros » en « racines », l'accord est resté ; « Zéros » et « racines » dans la même phrase).
- **Correction** : « se coupent-elles » ; « entre elles » (ou « entre ces deux valeurs ») ; « Racines : » en tête aussi.

---

## MINEURS

### 14. Décimal tronqué écrit comme une égalité, sans consigne d'arrondi
- **Notions** : probcond-1/2/3 (2nde, 1re), probarbre (1re).
- **Vu** : probcond-2-a (FR-10) : « Calcule \(P_C(W)\) » ; corrigé « \(\frac{52}{110} = 0{,}4727\) » ; probcond-1-6 : « \(\frac{66}{94} = 0{,}7021\) » (énoncé : « (fraction acceptée) », aucun arrondi demandé).
- **Pourquoi** : \(\frac{52}{110} = 0{,}4\overline{72}\) ; l'élève qui tape 0,4727 reçoit « donne une fraction » alors que le corrigé affiche ce nombre comme exact.
- **Correction** : « \(\frac{52}{110} = \frac{26}{55} \approx 0{,}4727\) » ; ou ajouter « (arrondi au dix-millième) » à l'énoncé avec `round: 0.0001`.

### 15. Encadrement de π écrit avec « x »
- **Notion** : decarr-3 (2nde), forme enc10.
- **Vu** : decarr-3-2 : « Donne un encadrement de \(\pi\) d'amplitude 0,01 par deux décimaux : \(a \le x \le b\) » ; corrigé « \(3{,}14 \le x \le 3{,}15\) ».
- **Correction** : « \(a \le \pi \le b\) », « \(3{,}14 \le \pi \le 3{,}15\) ».

### 16. Niveau 4 (défi) qui reprend une question de niveau 3
- **Notions** : sommeva-4 (Tle, forme `minoration`), suitesomme-4 (1re, `gauss-inverse`).
- **Vu** : sommeva-4-2 : « Donne un minorant de \(P(56 < X < 64)\) obtenu avec l'inégalité de Bienaymé-Tchebychev » (identique à sommeva-3) ; suitesomme-4-1 : « Pour quel entier \(n\) a-t-on \(1 + 2 + \dots + n = 120\) ? » (identique à suitesomme-3-3).
- **Correction** : réserver ces formes aux niveaux 2–3 ; au niveau 4, un problème en plusieurs parties (taille d'échantillon, épargne à versements croissants).

### 17. Notation de la loi binomiale non homogène
- **Notion** : binomiale-1 et -2 (Tle).
- **Vu** : binomiale-1-1 « \(X \sim B(50 ; 0{,}12)\) » ; ailleurs « \(\mathcal{B}(50 ; 0{,}25)\) ».
- **Correction** : `\mathcal{B}` partout (notation des manuels et du bac).

### 18. Peu de variété sur quelques notions non encore citées
- **Vu** (21 graines par niveau) :
  - intparties-1 : toujours \(\int_0^{a} x\,e^{x}\,dx\) (seule la borne change) ; intparties-1-1 et -1-2 identiques (\(\int_0^2\)) ;
  - suiteint-3 : \(I_n = \int_0^1 x^n e^{-x}\,dx\), « vers quelle limite tend \(nI_n\) », 9 énoncés distincts sur 21 (5 fois le même) ; suiteint-2 : 7 sur 21 ;
  - derivseconde-1 « lecture de \(f''\) » : 12 fois sur 21 le même énoncé (la figure change peut-être : incertain).
- **Correction** : `x e^{kx}`, `x\cos(kx)`, \(\ln x\), bornes variées ; autres suites d'intégrales (\(\int_0^1 x^n\sqrt{1-x}\), \(\int_1^e (\ln x)^n\)).

### 19. Intégrales dans la notion lnexp servie au chapitre « Logarithme népérien »
- **Notion** : lnexp (Tle), formes `integrale-exp`, `integrale-inverse` (5 tirages sur 84) ; aussi en partie A du sujet de préparation (point 2).
- **Vu** : lnexp-1-qqe : « Calcule \(\int_0^{\ln(5)} 4e^{x}\,dx\) ».
- **Pourquoi** : dans la progression française (ORDRE_THEME.FR), TLN précède TPR et TIN : l'élève n'a pas encore vu les intégrales. **Incertain** (dépend de la progression de l'enseignant ; le calcul est juste : \(4(5-1) = 16\)).
- **Correction** : en France, ne tirer ces formes que si TIN est « vu ».

### 20. Récits à forte couleur suisse, nombreux en France (à décider)
- **Vu** (FR-12) : 10 récits sur 338 sans `sys` centrés sur la Suisse : Steiner (« né dans le canton de Berne »), Schläfli, Wolf (« observatoire fédéral de Zurich »), ERMETH (« ingénieurs suisses »), Piccard, Solar Impulse, « 1932 : … une entreprise horlogère suisse », « 1905 : un employé de l'Office des brevets de Berne », Viazovska (« à Lausanne »), « Le signe × … le point, qu'on utilise encore en Suisse ».
- **Pourquoi** : chacun est exact et intéressant, mais la densité donne une couleur suisse au lycéen français. Pas une erreur ; à décider par l'enseignant (`sys: "CH"` sur 3 ou 4 d'entre eux, ou équivalents français : Sophie Germain, Fermat, Poincaré).

---

## Points vérifiés sans problème
- Calculs refaits à la main sur ≈ 120 tirages de notions non vérifiées aux tours 1–2 : vect3d, colin, droite3d, plans, posrel, pscal3d, distances, eqdiff, intparties, suiteint, compo, denombr, combi, binomiale, sommeva, pscal, droitenorm, cercle, trigrad, suitegeo, suitesomme, suitedef, expfn, posrelc, derivseconde, aireint, intmaj, absval, ensembles, tabsignes, vect3e, compdiff, ineq1, algopy, cart, statfreq, tauxevol, multdiv, decarr. **Aucune réponse attendue fausse**, hors point 1 (énoncé mal écrit).
- Aucune valeur attendue absente du corrigé, hors différences d'écriture (fraction / décimal).
- Aucun CHF, apostrophe des milliers, point décimal, « log » pour ln, intervalle à l'anglaise, NaN ni « undefined » dans les 9'996 questions localisées.
- Leçons des 119 notions de l'année : rendues sans erreur ; textes français (hors point 12).
- Trésors : 341 disponibles en Tle, aucune erreur de construction ; hors points 4 et 10, CHF bien converti en €.
- Vrai ou faux des sujets de préparation : valeurs annoncées plausibles.

## Annexe : outil
- Les leçons actives ne montrent au rendu direct que l'étape « Devine » ; les étapes suivantes (« Retiens ») n'ont pas été lues.
- Le texte du trésor ou du récit a été localisé par `frLocalQ` dans la sonde ; à l'écran, l'app applique `frDom` et le préfiltre MathJax : même conversion CHF → €.
