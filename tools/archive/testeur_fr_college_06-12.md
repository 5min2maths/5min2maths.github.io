24 problème(s) dont 6 grave(s)

Testeur France collège (profils FR-6, FR-7, FR-8, FR-9), 06.12.2026. Copie `~/Projets/5min2maths-wt/testeurs` (détachée sur master).
Méthode : 16 séances `tests/_trace.html` (4 jours chacune, extras carnet, curieux, histoire, eval, probleme, comp ; niveaux faible, moyen, fort ;
graines 1 à 5 ; `premier=1` pour FR-6, FR-7, FR-9, plus FR-8 graine 3) + un balayage hors interface (page temporaire supprimée) :
catalogue FR de chaque classe, toutes les notions × niveaux 1–3 × 3 graines (`Engine.make` + `frLocalQ`), leçons (`frLocal`), tous les
trésors cachés disponibles (4 graines), à la recherche de marqueurs suisses. Les quatre profils FR-6 à FR-9 sont pris en charge.
Pas couvert : le trace s'arrête à l'écran d'entrée du test complet, de l'autoévaluation et du sujet de préparation (rien joué dedans).
Exemple de lancement : `nice timeout 300 chromium --headless --disable-gpu --no-sandbox --virtual-time-budget=150000 --dump-dom "file://$PWD/tests/_trace.html#profil=FR-7&niveau=faible&premier=0&jours=4&strategie=aide,guide,idk,lecon&extras=carnet,curieux,histoire,eval,probleme,comp&graine=2"`

## Haute

### 1. Trésor caché « À pied ! » : lieux suisses, et une substitution Genève → Lyon qui rend l'énoncé absurde
- Classes : 5e, 4e, 3e (toutes les classes où `decdiv` est vu).
- À l'écran : « Tu marches de Lausanne à Montreux (environ 28 km) », « Tu marches de **Lyon à Nyon (environ 25 km)** », « Tu marches de **Lyon à Lausanne (environ 60 km)** » (Lyon–Lausanne : environ 190 km ; Nyon est une petite ville suisse).
- Code : `cur-pas-…` (src/curieux.js:249–251, aucune clé `sys`). FR_QWORDS remplace « Genève » par « Lyon » sans toucher aux distances.
- Reproduire : balayage `Curieux.build("pas", 1..4)` avec un profil FR, ou trace `profil=FR-8&extras=curieux` sur plusieurs graines.
- Correction : `sys: "CH"`, et une variante `sys: "FR"` avec des trajets français (p. ex. Lyon–Villefranche).

### 2. Autres trésors cachés suisses servis aux élèves français (pas de clé `sys`)
- Classes : 4e et 3e (7 trésors), 5e (eaurobinet).
- À l'écran (balayage, texte rendu) :
  - `cur-eaurobinet` : « … coûte 1,20 € au magasin. **En Suisse**, l'eau du robinet, contrôlée et potable… »
  - `cur-humanitedebout` : « **Le canton de Vaud** mesure 3 212 km² »
  - `cur-neigetoit` : « les normes de construction **en Suisse (SIA)** imposent des charges de neige… »
  - `cur-pluiesuisse` : « Toute la pluie d'une année — **La Suisse** a une surface de 41 285 km² »
  - `cur-pyramide` : « ces systèmes « pyramidaux » sont **interdits en Suisse** »
  - `cur-pliage` : choix « la hauteur du **Cervin** »
  - `cur-eauvie` : choix « le **lac Léman** »
- Reproduire : `Curieux.available(state)` puis `Curieux.build(key, 1..4)` avec `{system:"FR", grade:8}`.
- Correction : `sys: "CH"` sur ces 7 trésors (et variantes FR : France, un département, Mont-Blanc, lac d'Annecy) ; ajouter `Suisse|canton|Léman|Cervin|Lausanne` au test `tests/france.html` (il ne parcourt pas les trésors cachés).

### 3. « En francs » dans la correction d'un trésor caché, profil français
- Classe : 5e (vu à l'écran), aussi 4e et 3e.
- À l'écran : « On paie 9 mois sur 12 : on économise 3/12 ≈ 0,25 du prix, soit 25 %, pas 30 %. **En francs** : 3 × 12,9 = 38,70 € économisés sur 154,80 €. »
- Code : `cur-moisofferts-bhj` (src/curieux.js:1261).
- Reproduire : `profil=FR-7&niveau=faible&premier=0&jours=4&strategie=aide,guide,idk,lecon&extras=carnet,curieux,histoire,eval,probleme,comp&graine=2` (jour 2, Trésors cachés).
- Correction : écrire « En euros » (ou « En argent ») dans la source ; FR_WORDS ne traite que « en francs » en minuscule : ajouter `[Ee]n francs`.

### 4. Récits « Chercheurs d'or » purement suisses, sans `sys`, servis en France
- Classes : 6e à 3e selon `need`.
- Récits sans `sys` (src/histoire.js) : « L'horloge des gares suisses » (881, CFF), « Le pied suisse mesurait 30 cm » (1246, cantons), « 1961 : le barrage de la Grande-Dixence » (1434, Valais), « 1850 : la Suisse compte ses habitants » (1504, « 2'392'740 habitants »), « Einstein rate l'examen d'entrée de l'ETH » (1766, « maturité »), « ERMETH, l'ordinateur construit à l'ETH », « 1970 : le ballon aux 32 faces » (Valais), « 2016 : le tunnel de base du Saint-Gothard ».
- Reproduire : lecture statique de src/histoire.js (aucun `sys:` dans les 400 premiers caractères de ces entrées) ; `Histoire.ok` ne filtre que sur `need`.
- Correction : `sys: "CH"` sur les récits à sujet local suisse ; garder sans `sys` ceux qui sont de portée internationale (Euler, CERN, Viazovska).

### 5. « Amplifier » (usage suisse et belge) dans le libellé d'une notion et dans les textes français
- Classes : 6e, 5e, 4e, 3e.
- À l'écran : liste « Je prépare une évaluation » → « **Amplifier et simplifier une fraction** » (FR-6, FR-8) ; leçon `fracsimp` « Amplifier, simplifier » ; leçon `fracrep` « Dénominateurs différents : on amplifie pour avoir le même dénominateur » ; pièges « On amplifie la fraction pour obtenir le dénominateur 100 » (`q-automat-2-az`, `q-automat-2-7c`, src/fr_college.js:568, fichier propre à la France), « On amplifie : 1/2 = 2/4 » (`q-fracrep-1-3o`) ; `C6.fracsimp` dans src/fr_act.js:537.
- Reproduire : trace `profil=FR-6&niveau=moyen&graine=2&extras=eval`, écran #15.
- Correction : `labelFR` « Fractions égales, simplifier » ; dans FR_WORDS, « amplifier/amplifie » → « multiplier le numérateur et le dénominateur par le même nombre ».

### 6. Leçon de symétrie axiale : « l'axe des ordonnées (d) » au lieu d'un axe vertical
- Classes : 6e et 5e (leçon française `symax`, src/fr_act.js:94).
- À l'écran (Rappel de cours, Manipule) : « Défi 1 · Place A', le symétrique de A par rapport à **l'axe des ordonnées (d)**. » ; le défi 2 devient « Même chose avec **un axe des abscisses** ».
- Cause : FR_WORDS (src/curriculum.js) remplace « axe vertical » par « axe des ordonnées », règle prévue pour les graphiques, appliquée ici à un axe de symétrie sur quadrillage.
- Reproduire : `profil=FR-7&niveau=moyen&premier=1&graine=1`, question `symax-2-w9c`, ouvrir le Rappel de cours ; aussi `profil=FR-6&niveau=moyen&graine=4`.
- Correction : exclure « axe vertical (d) » / « axe horizontal » suivis de « (d) » ou d'un contexte de symétrie (`(?! \(d\))`), ou écrire « droite verticale (d) » dans la source.

## Moyenne

### 7. Point médian « · » comme produit dans des textes français
- Classes : 6e à 3e.
- À l'écran : « 🧠 Ici, tu as utilisé … n × (n − 1) **·** … **·** 2 × 1 façons » (`cur-livres`, vu en FR-6), « l'aire du disque : π **·** r² » (`cur-pizza`), « V = π · r² · h » (`cur-canette`), « distance = vitesse · durée » (`cur-hirondelle`), « 3 · la moyenne visée » (`cur-notes`), « périmètre · hauteur » (`cur-peinture`), « °F = 1,8 · °C + 32 » (`cur-fahrenheit`), « dénivelé ÷ distance horizontale · 100 » (`cur-pente`), « 4/3 · π · r³ » (`cur-orange`, `cur-balles`), « masse = volume · masse volumique » (`cur-airclasse`) ; piège « Dans l'ordre demandé : AD · AC − AE · AB » (`q-thalesrec-2-az`, 3e).
- Cause : frThouPart ne convertit « · » qu'entre chiffres ou lettres isolées (π, mots, « … » non couverts).
- Correction : en France, tout « · » entouré d'espaces dans un texte (hors produit scalaire) → « × ».

### 8. Libellés et formulations d'usage suisse dans le collège français
- 4e et 3e : « **Multiplier des monômes** » (le collège français ne parle pas de monômes ; `monomes`, src/gen3.js:395).
- 3e : « Modéliser avec une **fonction du premier degré** » (`modaff`, src/gen3.js:790 ; en France : fonction affine) ; trésor `cur-fahrenheit` : « les **fonctions du premier degré** : °F = 1,8 · °C + 32 ».
- Reproduire : trace `profil=FR-8&graine=1&extras=eval`, écran « Je prépare une évaluation » ; `profil=FR-9&niveau=fort&graine=3`.
- Correction : `labelFR` « Produit d'expressions littérales » et « Modéliser avec une fonction affine » ; FR_WORDS « fonction(s) du premier degré » → « fonction(s) affine(s) ».

### 9. Écriture inclusive au point médian dans l'interface
- Toutes classes. À l'écran (Jour J, FR-6) : « 3 questions pour te mettre en route. Tu es **prêt·e** : bonne chance ! » ; aussi « Tu t'étais **arrêté·e** » (src/app.js:2325), « tu t'es **arrêté·e** » (src/qcm.js:408), « Tu t'es **entraîné·e** » (src/parents.js:104, 235).
- En France, la circulaire du 5 mai 2021 proscrit l'écriture inclusive au point médian dans l'enseignement : risque de rejet par les enseignants.
- Correction : tournures neutres (« C'est le moment : bonne chance ! », « Tu reprends là où tu t'es arrêté »), au moins pour le profil FR.

### 10. Calcul astucieux : le piège donne la réponse, et le retour suivant parle d'autre chose
- Classe : 6e. Code `q-automat-2-lgd` : « Sans calculatrice : calcule 25 × 48 astucieusement. » Réponse 120 → « Vérifie l'ordre de grandeur : **25 × 48 ≈ 1200** » (1 200 est la réponse exacte). Réponse 112 → « 🔎 **On multiplie les deux résultats.** » (aucun « résultat » dans l'énoncé).
- Même retour hors sujet sur `q-automat-2-jvj` (« 50 × 6 astucieusement », réponse 103 → « On multiplie les deux résultats. »).
- Reproduire : `profil=FR-6&niveau=moyen&premier=0&jours=4&strategie=aide,lecon,figure&graine=2`, écrans #7 et #11.
- Correction : ordre de grandeur arrondi qui ne donne pas la réponse (« 25 × 50 = 1 250 ») ; piège « deux résultats » réservé aux formes en décomposition.

### 11. Code TeX brut dans un piège
- Classe : 6e. Code `q-automat-1-qpr` (« combien faut-il ajouter à 402 pour obtenir 1 000 ? »). À l'écran, réponse 608 : « Attention à la retenue : 402 + 598 = **1\,000**. »
- Reproduire : `profil=FR-6&niveau=moyen&premier=0&jours=4&graine=4`, écran #5.
- Correction : écrire le piège entre `\( \)` ou avec l'espace fine Unicode.

### 12. Élision manquante « de un », « de une »
- Classe : 3e. `q-solides-2-w2i` : « La section **de un** cylindre par un plan parallèle à son axe est un rectangle. » ; `q-solides-2-zxf` : « La section **de une** boule par un plan quelconque est un disque. »
- Reproduire : `profil=FR-9&niveau=fort&graine=3` (#27) ; `profil=FR-9&niveau=faible&graine=2` (#3).
- Correction : `d'un` / `d'une` dans le gabarit de correction (sections planes).

### 13. Pas à pas « valeur exacte » : réponse affichée en décimal à 7 chiffres
- Classe : 3e. `q-volcone-2-l0c` : « Pas tout à fait. Réponse de l'étape : **452,3893421**. 144π cm³. » ; `q-volcone-1-hdx` : « Réponse de l'étape : **84,82300165**. 27π cm³. »
- Reproduire : `profil=FR-9&niveau=faible&premier=0&jours=4&strategie=aide,guide,idk,lecon&graine=2`, écrans #28 et #39.
- Correction : pour une étape `exact`, afficher seulement la forme exacte (144π).

### 14. Bloc « Un commentaire sur cette page ? » : la classe envoyée ne dit pas « France »
- Lecture du code (src/app.js:3349–3355) : `niveau = gradeName(profil)`, donc « 6e », « 5e », « 4e », « 3e » sans système. Côté suisse, « 3e (sec. II) », « 4e (sec. II) », « 1re (sec. II) » : on ne distingue les profils que par l'absence du suffixe, et un « 3e » français sera lu comme une 3e genevoise dans l'onglet Commentaires du suivi. Même champ `niveau` pour les statistiques (`sessionInfo`, src/app.js:3370).
- « À propos de » : sur une question → « cette question » / « l'application en général » (code `q.code` envoyé, correct) ; sur un récit « Chercheurs d'or », `pageQ = "hist-" + k` → le bloc propose « À propos de : **cette question** » alors que c'est un récit.
- Correction : `niveau = (p.system === "FR" ? "FR " : "") + gradeName(p)` ; libellé « ce récit » pour les codes `hist-` (« ce trésor » pour `cur-`).

### 15. Notions ou outils probablement hors programme pour la classe (à vérifier sur le BO)
- 6e : `q-angtype-1-9hj`, `q-angtype-1-zzg` (5e), `q-angtype-1-n8g` : « Deux droites sécantes forment quatre angles… le plus grand » ; correction « angles opposés par le sommet… adjacents… supplémentaires » : attendu de 5e (5e.EG.18 du référentiel) servi en 6e.
- 5e : Rappel de cours et indice « Cercle et disque » : « Pour un arc ou un secteur d'angle α, on prend la fraction α/360° », « Pour un secteur, multiplie par angle/360 » (pas au programme de 5e).
- 6e : récit « Quatre couleurs suffisent », correction « Total : 3 × **2³** = 24 » (puissances : 4e) ; trésor `cur-livres` : « on note n!, « factorielle n » ».
- Correction : en 6e, `angtype` niveau 1 sans opposés par le sommet ; indice et rappel du disque sans secteur avant la 3e ; écrire 3 × 2 × 2 × 2 en 6e–5e.

## Basse

### 16. Même énigme deux fois au catalogue des trésors
- `cur-loupchevre` « Le passeur et sa barque » (renard, poule, grains) et `cur-traversee` « La traversée » (loup, chèvre, chou) : même énigme d'Alcuin, même réponse 7, vues à deux jours d'écart (FR-6 graine 2, FR-7 graine 1).
- Correction : en garder une, ou les marquer comme la même famille pour l'anti-répétition.

### 17. Corrections incomplètes ou maladroites
- `q-volpave-1-w4z` (5e) : « Quelle est la différence entre leurs volumes ? » → correction « A : 54 cm³ ; B : 140 cm³. » sans « 140 − 54 = 86 ».
- `q-volpave-2-qqf` (5e) : « Dans chaque direction : 6 × 3 × 3 = 54 cubes » (il manque 12 ÷ 2 = 6, 6 ÷ 2 = 3).
- `q-automat-1-n84` (6e) : « 10 % de 380 = 38 ; 10 % : 38. » (redite).
- Correction : compléter la dernière étape dans ces trois gabarits.

### 18. Indices génériques qui ne correspondent pas à la question
- `q-angtype-2-69d`, `q-angtype-2-qim` (5e, bissectrice) : Indice « Aigu : moins de 90°. Droit : 90°. Obtus… Plein : 360°. »
- `q-volcone-2-o6c` (3e, section d'une boule, Pythagore) : Indice « Boule : V = ⁴⁄₃ π r³ ; sphère : A = 4 π r². »
- `q-progcalc-2-9iy` (4e) : piège « Développe **2k(x + m)** : chaque terme est multiplié. » (lettres de gabarit au lieu des nombres).
- Correction : indice par forme de question (bissectrice, section) ; substituer les valeurs dans le piège.

### 19. Étape de pas à pas mal formulée
- `q-decarr-1-4qf` (6e) : « Division posée : **quatre premiers chiffres après la virgule** de 22 ÷ 7 ? », réponse attendue 3,1428 (le nombre entier, pas « 1428 »).
- Correction : « Division posée : 22 ÷ 7 avec quatre chiffres après la virgule ? ».

### 20. « carreau(x) » dans la manipulation de symétrie
- 6e et 5e : « A' est à 1 **carreau(x)** à droite, pas sur la même ligne que A. » (src/fr_act.js:100). Correction : accorder selon le nombre.

### 21. Défi : « tape la fraction », un décimal est accepté
- `q-fracmul-4-nyp` (4e) : « b) Fraction des élèves du collège qui jouent au football (tape la fraction) » ; « 0,25 » accepté (spec sans `frac`). Correction : `frac: true` sur cette partie.

### 22. Empilements : « aucun cube n'est caché » contredit l'indice
- `q-empil-1-oma`, `q-empil-2-ifr` (4e) : « (aucun cube n'est caché : il n'y a pas de trou…) » puis indice « Compte pile par pile (sans oublier les cubes du bas, cachés) ». Correction : « il n'y a pas de trou : chaque cube repose sur la table ou sur un autre cube ».

### 23. Unités de capacité : « l » et « L » mélangés
- `cur-format-qca` (3e) : énoncé « bouteille de 1,5 L », choix « La bouteille de **1,5 l** ». Correction : « L » partout.

### 24. Accueil avant le choix du pays : suisse par défaut
- Toutes classes, premier lancement : classes « 9e, 10e, 11e, Sec. II » préselectionnées et question d'essai « Calcule : 97,46 · 10 » (point médian), même avec l'aperçu France actif (choix « Suisse par défaut » du 03.12, src/app.js:403). Un visiteur français voit d'abord une app suisse. À trancher : détecter la langue `fr-FR` du navigateur ou demander le pays en premier.
