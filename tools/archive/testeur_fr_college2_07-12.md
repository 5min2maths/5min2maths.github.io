19 problème(s) dont 3 grave(s)

Testeur France collège (FR-6 à FR-9), 2e ronde, nuit du 06 au 07.12.2026. Copie `~/Projets/5min2maths-wt/testeurs` (master + histoires-365).
Méthode : 4 séances `tests/_trace.html` (FR-6 et FR-9 avec `evalj=5` : autoévaluation, test rapide, révision ciblée, sujet de préparation, tour, Jour J ;
FR-7 premier lancement, FR-8 avec trésors et récits) ; 3 pages temporaires (supprimées) : balayage de 4 896 questions FR (catalogue 6e–3e,
niveaux 1–4, 4 graines, `Engine.make` + `frLocalQ`), de tous les trésors cachés (`Curieux.available`, 4 graines) et récits (`Histoire.ok`)
servis en France, de `qcmMake` (3 tirages par notion et niveau), des lignes `jjRefRows` avec 4 questions tirées par ligne (`jjBuild`), des
`ftState` (test complet) et des sujets (`mockNew` + `mockQuestions`) ; contrôle de débordement à 360 px (iframe de 360 px) sur les écrans
test complet, sujet et « Je prépare une évaluation » : aucun débordement (formules non composées, MathJax simulé).
Lancement type : `nice timeout 400 chromium --headless --disable-gpu --no-sandbox --virtual-time-budget=200000 --dump-dom "file://$PWD/tests/_trace.html#profil=FR-6&niveau=moyen&premier=0&jours=5&evalj=5&strategie=aide,guide,lecon&extras=carnet,curieux,histoire,comp&graine=1"`

## Correctifs de la 1re ronde

| Correctif | État |
|---|---|
| Trésors cachés suisses absents en France | **OK** : aucun Suisse, canton, Léman, Cervin, Lausanne, Nyon dans les 42 / 162 / 222 / 272 trésors servis en 6e / 5e / 4e / 3e. |
| Récits suisses absents en France | **OK** pour les 7 récits signalés (`sys: "CH"`), « ballon aux 32 faces » nettoyé. Reste « ERMETH, l'ordinateur construit à l'ETH » (n° 13). |
| « Amplifier » remplacé | **OK** (libellé « Fractions égales, simplifier une fraction », leçons et pièges ; seul reste « amplificateurs » de radar dans un récit, correct). |
| Leçon de symétrie : axe de symétrie (d) | **OK** (« l'axe de symétrie (d), vertical » conservé par frLocal ; aucun « axe des ordonnées (d) » au balayage). |
| × au lieu de · | **Partiel** : π · r², r² · h, 4/3 · π · r³ corrigés ; restent les produits entre mots dans ~18 trésors et `thalesrec-2` (n° 5). |
| Plus de prêt·e / arrêté·e / entraîné·e | **Partiel** : prêt·e et entraîné·e corrigés ; **« arrêté·e » encore là** (écran du test complet, src/qcm.js:428), **et « sûr·e »** (n° 6). |
| Classe envoyée = « 3e FR » | **OK** : `statNiveau` (src/app.js:258) ajoute « FR », utilisé pour les erreurs, les statistiques et les deux blocs de commentaire (app.js:46, 1818, 3281, 3353). |
| Libellé « Produits d'expressions littérales » | **OK** (libellé). Mais les énoncés disent toujours « Écris le monôme » (n° 10). |
| Libellé « fonction affine » | **Encore présent** : « Modéliser avec une fonction du premier degré » en 3e, la règle ne s'applique jamais (n° 4). |
| Piège `automat-2` (ordre de grandeur) | OK (lecture du code). |

## Haute

### 1. Grille « Je sais… », test rapide et test complet : la question tirée ne teste pas la ligne
- Classes : toutes, surtout 6e et 5e (lignes du référentiel français sans `forms`, `jjBuild` tire n'importe quelle question de la notion).
- Vu à l'écran (FR-6, évaluation angles / symétrie / médiatrice, test rapide de 8 questions) :
  - « Mesurer un angle » → « Deux droites sécantes forment un angle de 85°. Combien mesure un angle qui lui est adjacent ? » (`angtype-1-k8x`) ;
  - « Le symétrique d'un point » → « Combien d'axes de symétrie a un pentagone régulier ? » (`symax-1-tjp`) ;
  - « Le milieu d'un segment » → « M sur la médiatrice de [AB], MA + MB = 7,6 cm. Combien mesure MB ? » (`mediatrice-1-kuo`) ;
  - « Propriété de la médiatrice », « Problèmes avec la médiatrice », « Les médiatrices d'un triangle » → **3 fois le même gabarit** « Quel est le périmètre du triangle MAB ? » (`mediatrice-1-xeq`, `-ma1`, `-ffg`), 4 fois sur 8 avec la ligne précédente.
  - La grille finale conclut « ⚠️ Tu pensais savoir : à revoir » ou « 👍 Tu sais mieux que tu ne le crois » sur des compétences qui n'ont pas été testées.
- Balayage 6e (4 tirages par ligne) : « Les grands nombres entiers » → « Combien de dixièmes dans 1 362,12 ? » ; « Placer un décimal sur une demi-droite graduée » → comparer 3,9 et 3,96 ; « Multiplier par 0,1 ; 0,01 ; 0,001 » → « 13,28 × 100 » ; « Diviser par 10, 100, 1 000 » → « 15,4 × 0,1 » ; « Une fraction est une division » → « Écris 7 % en nombre décimal » ; « Le quotient de a par b » → « plus petit multiple de 6 » ; « Égalités à trous (× ?) » → « les 2/5 de 45 g » ; « Appliquer un pourcentage » → « Quel est le pourcentage de boules blanches ? » ; « Problèmes avec un schéma en barres » → règle de trois.
- 5e (test complet fractions / relatifs / proportionnalité, 22 questions) : les 14 lignes de proportionnalité (« Prendre 1 %, 10 % ou 50 % d'un nombre », « Reconnaitre graphiquement qu'un nuage de points… », « Caractériser graphiquement la proportionnalité »…) sont toutes testées par « Une recette pour 6 personnes… » ou « Si 6 objets coûtent 30 € ».
- 4e (`pyth,puiss,eq1`) : « Savoir que pour compléter une addition à trou, on utilise une soustraction » → « Résous 7x − 10 = 0 ». 3e (`thales,trigo,affine`) : 4 questions seulement pour 3 notions, les deux lignes « fonction affine » → le même « Lis son ordonnée à l'origine b ».
- Reproduire : `profil=FR-6&niveau=moyen&premier=0&jours=5&evalj=5&strategie=aide,guide,lecon&extras=carnet,curieux,histoire,comp&graine=1` (écrans #7 à #16) ; ou `ftState(true)` avec `state.prep.ids`.
- Correction : renseigner `forms` (ctx) pour chaque ligne REF_FR, et ne garder dans la grille que les lignes qui ont une forme propre ; sinon une ligne par notion (jjRows).

### 2. Intitulés de grille illisibles en 4e et 3e : « À partir des connaissances suivantes … », « Il utilise … »
- Classes : 4e et 3e (et toute grille 3e qui reprend des lignes de 4e).
- À l'écran (FR-9, test rapide) : sous « Je sais… », la ligne « **À partir des connaissances suivantes …** » (4e.EG.07, 3e.EG.05 : `jjCourt` coupe au premier « : ») ; « **Il introduit une lettre pour désigner une valeur inconnue et met un problème en équation** » (4e.NC.25) ; 63 intitulés de 4e et 51 de 3e commencent par « Il » (src/ref_fr.js:258 et suivantes) : « Je sais… Il utilise les puissances de 10 ». Le cosinus est testé sous « À partir des connaissances suivantes … ».
- Reproduire : `profil=FR-9&niveau=moyen&premier=0&jours=5&evalj=5&strategie=aide,guide,lecon&graine=2`, écran #7 (AUTOÉVALUATION).
- Correction : intitulés courts à la 1re personne pour la 4e et la 3e (comme REF_FR_COURT en 6e) ; au minimum, `jjCourt` ne coupe jamais avant 25 caractères utiles et retire « Il / Elle » en tête.

### 3. Trésor « La cible » : la réponse attendue ne correspond pas à l'énoncé
- Classes : 5e à 3e (notion `disque`), aussi en Suisse.
- À l'écran (FR-7) : « Une cible est formée de **3 anneaux** de même largeur autour d'un disque central (rayons 1, 2, …, 3 fois la largeur). » → attendu 55,6 % pour l'anneau extérieur. Avec 3 anneaux plus un disque, le rayon total est 4 et la probabilité est 7/16 ≈ 43,8 % ; 55,6 % = 5/9 correspond à un disque et **2** anneaux. Le pari « Une chance sur 3, comme les autres zones » compte bien 3 zones. Un élève qui suit l'énoncé est déclaré faux.
- Code : `cur-cible-fab` (src/curieux.js:2503, `n` = nombre de zones, pas d'anneaux).
- Reproduire : `profil=FR-7&niveau=faible&premier=1&jours=3&strategie=aide,guide,idk,lecon,figure&extras=carnet,curieux,histoire,probleme&graine=3`, écran #29.
- Correction : « Une cible est formée d'un disque central et de " + (n − 1) + " anneaux, tous de même largeur (" + n + " zones) ».

## Moyenne

### 4. « Fonction du premier degré » jamais remplacé (la règle ne s'applique pas)
- Classe : 3e. À l'écran : « Modéliser avec une **fonction du premier degré** » (catalogue, Je prépare une évaluation) ; trésors `cur-fahrenheit` (« les fonctions du premier degré : °F = 1,8 · °C + 32 »), `cur-taxis`.
- Cause : src/curriculum.js, `/\b([Ff])onction du premier degré\b/` : en JavaScript sans drapeau `u`, « é » n'est pas un caractère de mot, il n'y a donc pas de `\b` entre « degré » et l'espace. `frLocal("Modéliser avec une fonction du premier degré")` rend la chaîne inchangée. Le test tests/france.html ne contient pas ce cas.
- Correction : `/\b([Ff])onction(s?) du premier degré(?![\wÀ-ÿ])/` (ou retirer le `\b` final) et ajouter le cas à tests/france.html.

### 5. Point médian « · » encore utilisé comme produit
- Classes : 5e à 3e. Ligne « 🧠 Ici, tu as utilisé… » de ~18 trésors : `cur-notes` « 3 · la moyenne visée », `cur-pente` « dénivelé ÷ distance horizontale · 100 », `cur-peinture` « périmètre · hauteur », `cur-taxis`, `cur-piscine` « (L · l · h) », `cur-rampe`, `cur-assurance`, `cur-airclasse`, `cur-cerfvolant`, `cur-cubehumains`, `cur-pise`, `cur-neigetoit`, `cur-cadre`, `cur-chiffres2` ; `cur-livres` « n × (n − 1) × … **·** 2 × 1 » (à moitié converti) ; piège `q-thalesrec-2-…` « AD · AC − AE · AB » (3e).
- Cause : frThouPart ne convertit « · » qu'entre chiffres, lettres isolées, π, ² ; pas entre deux mots, ni après « … ».
- Correction : en France, tout « · » entouré d'espaces hors `.eyebrow` et hors produit scalaire → « × » (règle déjà appliquée dans les leçons par frDom, à étendre aux trésors et aux pièges).

### 6. Écriture inclusive au point médian encore affichée
- Toutes classes. « 4 questions sur les notions où tu es le moins **sûr·e**. » (accueil Jour J et programme, src/app.js:2084) ; « tu reprendras à la question où tu t'es **arrêté·e**. » (écran d'entrée du test complet, src/qcm.js:428).
- Correction : « 4 questions sur les notions à consolider. » ; « tu reprendras là où tu t'es arrêté » ou « à la question suivante ».

### 7. Code TeX brut à l'écran
- 6e : `q-decmul-3-…` correction « (multiplier par 0,001, c'est diviser par **1\,000**). » (`N()` hors `M()`, src/fr_act.js:430 environ).
- 5e : `q-uaire-1-…` correction « **1 m² = 10\,000 cm²** : 1,14 m² = 11 400 cm² » (texte hors formule).
- 3e : `cur-fourmis-…` « : environ **2{,}5** millions de fourmis pour chacun de nous » (src/curieux.js:1089, `N(v)` hors `M()`).
- Reproduire : `Engine.make(state FR-6, "decmul", 3, 2).sol`, `Engine.make(state FR-7, "uaire", 1, 3).sol`, `Curieux.build("fourmis", 1).reveal`.
- Correction : entourer de `M()` ou utiliser l'espace fine Unicode et la virgule dans le texte.

### 8. Questions hors programme de 6e (encore présent, 1re ronde n° 15)
- `angtri` (somme des angles d'un triangle, 5e.EG.24 du référentiel de l'app) est dans la progression de 6e (src/fr_college.js:48) : « Dans un triangle, deux angles mesurent 74° et 34°… ».
- Révision Jour J FR-6 : `symax-1-4ga` « Â = 35°, B̂ = 75°, mesure de Ĉ' ? » (somme des angles) ; sujet de préparation : « (d) axe de symétrie de ABC… B̂ = 47°, mesure de Â ? », « MÂB = 70°, mesure de AM̂B ? ».
- Angles adjacents supplémentaires et opposés par le sommet (5e.EG.18) servis en 6e : `angtype-1-k8x`, `angtype-1-vlw` (série d'automatismes), sujet ex. 1 a).
- Correction : retirer `angtri` de la 6e ; en 6e, `symax` et `mediatrice` sans calcul d'angle par la somme ; `angtype` niveau 1 sans adjacents ni opposés.

### 9. Intitulé de 5e illisible (fractions perdues)
- Classe : 5e (et 4e–3e). Ligne de grille « **Addition et soustraction de fractions simples : + ; 1 – ; – ;3+ ; +** » (5e.NC.40, src/ref_fr.js:146 : les fractions de l'intitulé officiel ont disparu à l'extraction).
- Reproduire : évaluation 5e avec `fracadd`, test rapide ou test complet.
- Correction : « Additionner et soustraire des fractions simples (½ + ¼, 1 − ⅓…) » ou retirer les exemples.

### 10. « Monôme » dans les énoncés de 4e et 3e
- `q-monomes-1-…` : « **Écris le monôme** : … » (balayage : 13 occurrences en 4e, 11 en 3e), alors que le libellé est devenu « Produits d'expressions littérales ». Le mot n'est pas au programme du collège français.
- Correction : FR_WORDS « Écris le monôme » → « Écris le produit sous forme réduite », « monôme(s) » → « expression(s) ».

### 11. Sujet de préparation : dans « Vrai ou faux ? », les filles ont toujours raison et les garçons toujours tort
- Toutes classes. src/sujet.js `mockVF` : prénom = `["Léa", "Noé", "Lina", "Sam", "Yanis", "Inès"][seed % 6]`, affirmation vraie si `seed % 2 === 0`. Les indices pairs sont Léa, Lina, Inès : leur réponse est toujours juste, celle de Noé, Sam, Yanis toujours fausse. Un élève peut le repérer (FR-6 : Lina et Léa ont raison toutes les deux), et le biais est gênant.
- Correction : tirer le prénom avec `Math.floor(seed / 2) % 6` (ou une graine distincte).

## Basse

### 12. Élision manquante « de un », « de une » (encore présent, 1re ronde n° 12)
- 4e et 3e : `q-solides-2-e8v` « La section **de un** cylindre par un plan parallèle à son axe est un rectangle. » ; `q-solides-1-…` « La section **de une** boule… » (9 occurrences au balayage de 3e, aussi dans le sujet de préparation).
- Correction : `d'un` / `d'une` dans le gabarit.

### 13. Récit « ERMETH, l'ordinateur construit à l'ETH » encore servi en France
- 4e–3e (`need: ["sci"]`, src/histoire.js:1396, sans `sys`) : « École polytechnique fédérale de Zurich », « ingénieurs suisses, calculs de barrages ». Récit local suisse.
- Correction : `sys: "CH"`.

### 14. Bloc commentaire : « À propos de : cette question » sur un récit ou un trésor (encore présent)
- src/app.js:221 : seul `lecon-` change le libellé ; pour `hist-` et `cur-`, « cette question ».
- Correction : « ce récit » pour `hist-`, « ce trésor » pour `cur-`.

### 15. QCM sur une question « Tape le numéro de la bonne proposition »
- 129 tirages (`prop-1`, `solides-1`, `tradexpr-1`, `trigo-1`…) : l'énoncé dit « Tape le numéro », puis « Une seule réponse est juste. Calcule d'abord, puis choisis. » et les choix sont 1, 2, 3.
- Exemple FR-9 test rapide : « Sections planes de solides — … nature de la section ? 1) toujours un triangle 2) un agrandissement 3) une réduction. Tape le numéro… » choix \(1\) \(2\) \(3\).
- Correction : en QCM, retirer « Tape le numéro… » et afficher les propositions elles-mêmes comme choix.

### 16. Indice hors sujet
- 4e–3e : `q-ucomp-1-j0e` « Le plomb a une masse volumique de 11,3 g/cm³. Exprime-la en kg/m³. » → Indice « Convertis chaque unité séparément : **combien de mètres en une heure** ? puis en une seconde ? ».
- Correction : indice par forme (masse volumique : « combien de cm³ dans un m³ ? »).

### 17. « ton filon de 1 jours »
- Accueil, joker de filon (FR-9 jour 3) : « ton filon de 1 **jours** continue si… ». Correction : accord selon le nombre.

### 18. Sujet de préparation : « Environ 40 min » affiché
- En-tête « SUJET DE PRÉPARATION · ENVIRON 40 MIN » (FR-6 et FR-9). La règle du 30.11 (pas de durée affichée) vise le test complet ; à trancher pour le sujet, la durée dépend beaucoup de l'élève.

### 19. « Pavé droit de 6 cm × 6 cm × 6 cm »
- 4e–3e : `q-solides-1-dik` « On construit en fil de fer les arêtes d'un pavé droit de 6 cm × 6 cm × 6 cm » : c'est un cube. Correction : écarter les trois dimensions égales ou écrire « cube ».

## Vu sans problème
- QCM : aucun choix en double ni deux bonnes réponses (3 tirages par notion et par niveau 1–3, 6e–3e) ; aucun choix négatif pour un comptage.
- Sujets de préparation 6e–3e : aucune trace suisse, mêmes formes non répétées dans une partie.
- Récit « La carte de Cassini » (5e, 4e), trésors `etages`, `poignees`, `film24` : justes et bien adaptés à la France.
- Aucun débordement horizontal à 360 px sur « Je prépare une évaluation », le test complet et le sujet (sans rendu MathJax).
- Non couvert : le premier lancement montre toujours « Suisse » préselectionnée (1re ronde n° 24, décision en attente).
