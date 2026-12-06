22 problème(s) dont 8 grave(s)

# Test France lycée (2nde FR-10, 1re FR-11, Tle FR-12) : 06.12.2026

Méthode (≈ 80 min) :
- 5 traces `tests/_trace.html` : FR-12 moyen (graines 5, 3, 11, en faible avec `chapitre=Suites`), FR-10 faible, FR-11 faible ; parcours Jour J (`extras=eval`) suivi jusqu'au « tour » de veille.
- Échantillonnage de toutes les notions des chapitres 2nde, 1re et Tle (`ORDRE_THEME.FR`) par `Engine.make` avec un profil FR (textes localisés comme dans l'app) : 4 tirages × niveaux 1 à 4, soit 1'968 questions, avec corrigés.
- 1'650 QCM du test rapide (`qcmMake`), niveaux 1 à 3.
- Page temporaire `tests/_zz_lycee_tmp.html`, supprimée ensuite. Aucun fichier de l'app modifié.

Les codes `id-niveau-graine` sont ceux de `Engine.make(state, id, niveau, graine)`, profil `{system:"FR", grade}`.

---

## GRAVES

### G1. QCM (test rapide Jour J) : choix impossibles, et la bonne valeur parfois absente (cas « 0 » de l'enseignant)
- **Classes** : 2nde, 1re, Tle.
- **Vu** :
  - eq2disc-1, « Sans la résoudre, combien de solutions l'équation \(x^2 + 6x - 2 = 0\) a-t-elle (0, 1 ou 2) ? ». Choix : `5 | 1 | 2 | 0`. Sur d'autres tirages, `0` manque et un choix absurde (3, 4, 5) le remplace. C'est le bug signalé par l'enseignant.
  - Probabilités > 1 proposées :
    - probtot-1 : `1,25`, `1,33` ;
    - probtot-2 : `1,2`, `1,01` ;
    - probtot-3 : `1,2` ;
    - probarbre-1 et 2 : `2,7`, `2,4`, `1,002` ;
    - condbayes-2 : `1,27`, `1,33` ;
    - binomiale-1 : `1,4` ;
    - proba-2 et 3 (2nde) : `10/7`, `14/11`, `23/22`, `47/36`, `73/49` ;
    - proba2-3 : `1,45`, `1,55`.
  - trigfr-3, « Combien de solutions … \(\cos(2x) = -\frac12\) sur \([0;2\pi[\) » : choix `14`.
  - cart-1, distance en km : choix `-10`.
- **Cause** : `qcmNear` / `qcmPlausible` (src/qcm.js) ne savent rien du domaine de la réponse. `0` n'est pris que si |g| ≤ 3 et seulement s'il sort du mélange.
- **Reproduire** : profil FR-11, Jour J sur « Équations du 2e degré » puis Autoévaluation → test rapide. Ou `qcmMake("eq2disc", 1)` avec `state.profile = {system:"FR", grade:11}`.
- **Correctif** : contraindre les choix au domaine : probabilité dans [0 ; 1] ; dénombrement entier ≥ 0 ; si l'énoncé dit « (0, 1 ou 2) », les choix sont exactement 0, 1 et 2.

### G2. QCM : deux réponses justes, ou presque
- **Classes** : 1re, Tle.
- **Vu** :
  - probtot-3, trois machines (0,5×0,03 + 0,3×0,02 + 0,2×0,03 = 0,027) : choix `0,0267 | *0,027 | …`. 0,0267 s'arrondit à 0,027.
  - Avec « arrondi au millième », des écarts de 0,001 seulement :
    - binomiale-2 `0,993 | *0,992` ;
    - binomiale-3 `0,987 | *0,986` ;
    - probarbre-3 `0,242 | *0,243` ;
    - binomiale-2 `*0,297 | 0,295` ;
    - condbayes-3 `*0,091 | 0,093`.
  - lnfr-1 : `≈ 2,13 | ≈ 2,12 | ≈ 2,11`.
- **Cause** : `qcmNear` ajoute ±1 unité du dernier chiffre.
- **Correctif** : écart minimal de 2 unités ; refuser un distracteur qui, arrondi à la précision demandée, donne la bonne réponse.

### G3. QCM : « valeur exacte » demandée, mais tous les choix en « ≈ »
- **Classes** : 1re, Tle.
- **Vu** :
  - lnfr-1, « Résous \(\ln(3x+1) = 2\). Donne la valeur exacte » : choix `≈ 2,13 | ≈ 0,33 | ≈ 2,12 | ≈ 2,11`.
  - probarbre-2, « Une urne contient 6 billes vertes et 7 billes jaunes … deux couleurs différentes ? » (réponse 84/169) : choix `≈ 0,54 | ≈ 0,25 | *≈ 0,5 | ≈ 0,08`. Le « ≈ 0,5 » juste est arrondi trop fort, et 0,54 est trop proche.
- **Cause** : `qcmFmt` ne cherche pas de fraction au-delà du dénominateur 60, ni de forme en `e^…` ou `ln`.
- **Correctif** : si l'énoncé demande une valeur exacte, écrire les choix en exact (fraction quelconque, `\frac{e^2-1}{3}`) ou écarter la question du QCM.

### G4. Répétition suitelim : même calcul 2 à 3 fois de suite (voir la section dédiée ci-dessous)

### G5. Fin du positionnement en 2nde, 1re et Tle : « Par thème : Collège · … »
- **Classes** : 2nde, 1re, Tle (3 traces sur 3).
- **Vu** : après un positionnement lycée (VA, continuité, cercles, TVI en Tle), l'écran « Ton point de départ » affiche :
  - `Collège · Nombres et calculs` ;
  - `Collège · Organisation et gestion de données, fonctions` ;
  - `Collège · Grandeurs et mesures` ;
  - `Collège · Espace et géométrie` ;
  - `Collège · Algorithmique et programmation`.
- **Reproduire** : `_trace.html#profil=FR-12&niveau=moyen&premier=1&jours=1&graine=5`, écran #16.
- **Correctif** : afficher les chapitres de la classe (THEME_LABEL.FR « 1SU », « TLI »…), comme ailleurs.

### G6. Récurrence : la fonction \(f\) est utilisée sans être définie
- **Classe** : Tle.
- **Vu** : recurrence-2 (q-recurrence-2-fz0, revue de veille d'évaluation) : « Soit \(u_0 = 0\) et \(u_{n+1} = \sqrt{3u_n + 10}\). On montre par récurrence que \(0 \leqslant u_n \leqslant M\) avec \(M\) tel que \(f(M) = M\) (la fonction est croissante). » \(f\) n'est jamais posée.
- **Même défaut** : tvi-3 (« \(u_{n+1} = \sqrt{u_n + 6}\) … Comme la fonction est continue, ℓ vérifie ℓ = f(ℓ) »).
- **Indice** : générique (Initialisation / Hérédité / Conclusion), sans rapport avec la recherche de \(M\).
- **Correctif** : ajouter « On note \(f(x) = \sqrt{3x + 10}\) » et un indice ciblé (« résous \(f(M) = M\), soit \(M^2 = 3M + 10\) »).

### G7. Jour J lycée : intitulés de compétences démesurés (le titre qui déborde de la bulle bleue)
- **Classes** : 2nde, 1re, Tle.
- **Vu** :
  - Depuis le 04 et le 05.12, les grilles « Je sais… » de 2nde, 1re et Tle prennent l'intitulé officiel complet (`jjRefRows`, `JJ_REF_FR`). Seule la 6e a un intitulé court (`REF_FR_COURT`).
  - 100 des 203 intitulés lycée dépassent 100 caractères. Les plus longs : Tle.AG.16 (487 car.), 2nde.SP.05 (423), Tle.SP.04 (356), Tle.SP.01 (301), Tle.AN.04 (298).
- **Correctif** : étendre `REF_FR_COURT` (≤ 60 caractères, l'officiel au toucher via `jjLabel`) à 2nde, 1re et Tle, en commençant par les 100 intitulés de plus de 100 caractères.

### G8. Intitulés officiels abîmés par l'extraction PDF (affichés dans la grille)
- **Classe** : 2nde.
- **Vu** :
  - 2nde.AU.08 : « … – (a – b) = b – a ; 𝑥 a • expressions multiplicatives : 𝑥 = 1 × 𝑥, 𝑥 = , (–1) … » (fractions perdues, « 𝑥 » mathématique Unicode).
  - 2nde.NC.12 : « a𝑥 = b, a + 𝑥 = b, … ».
  - Tle.AN.10 : « ƒ’’ ».
- **Correctif** : relire `src/ref_fr.js` (glyphes 𝑥 et ƒ, fractions manquantes) ; les intitulés courts de G7 règleront aussi l'affichage.

---

## Répétition suitelim

**Ce que l'enseignant a vu** : 2, puis 3 fois de suite « la même question, seules les valeurs changent » (doses de médicament, puis suite arithmético-géométrique).

**Quatre mécanismes se cumulent.**

1. **L'anti-répétition compare des énoncés, pas des calculs.**
   - `Engine.make` évite une forme (énoncé aux nombres près) vue dans les 2 dernières questions de la notion.
   - Or la somme géométrique de suitelim-2 existe sous deux habillages : « Un médicament : on injecte 4 mg, puis chaque jour une dose égale aux 3/4… » et « Une balle lâchée de 6 m rebondit aux 1/2… ».
   - Pour le moteur, ce sont deux formes ; pour l'élève, c'est le même exercice.
   - Reproduit : 8 tirages successifs `Engine.make(state, "suitelim", 2)` sur un même état FR-12 donnent médicament (#2), puis balle (#3) juste après.
2. **L'anti-répétition est par notion, alors que le même calcul existe sous plusieurs notions.** Une séance qui mélange ces notions sert donc 3 fois la même chose.
   - Le point fixe de l'arithmético-géométrique \(u_{n+1} = a u_n + b\) apparaît dans :
     - suitelim-2 (« La suite définie par \(u_0 = 5\) et \(u_{n+1} = 0{,}6u_n + 8\) converge. Quelle est sa limite ? ») ;
     - suitelim-3 (« \(v_n = u_n - (-3)\) est géométrique … calcule \(u_3\) ») ;
     - recurrence-3 (« minorée par L vérifiant L = 0,6L + 4. Que vaut L ? ») ;
     - recurrence-2 (« conjecture \(u_n\) sous la forme \(A\times2^n + B\) ») ;
     - suitedef-3 en 1re (« conjecture la limite »).
   - La racine \(u_{n+1} = \sqrt{u_n + 6}\), avec la limite 3, est à la fois recurrence-2 et tvi-3.
3. **Le Jour J sur un chapitre étroit enchaîne la même notion.**
   - `planPrep` (src/engine.js) remplit 4 places en tournant sur les notions de l'évaluation (`order[i % order.length]`).
   - « Suites, récurrence » n'a que 2 notions, d'où le plan suitelim, recurrence, suitelim, recurrence. Avec seulement « Limites de suites » coché, on obtient suitelim × 4.
   - Le « tour » de veille (« ✨ Tes pépites à polir … avec d'autres nombres ») et l'étape « Tes erreurs » reposent par construction le même exercice avec d'autres nombres.
   - Trace : FR-12, évaluation « TVI + Limites de suites + Récurrence » → plan `suitelim|2 recurrence|2 tvi|2`.
4. **Élève faible : après une erreur, la question est rejouée.** `replayNext` rejoue la même notion au niveau d−1, et `exampleTwin` montre un exemple « jumeau » avant la question. On voit donc 2 fois de suite la même forme ; si le niveau inférieur est le même calcul (suitelim-1 « \(\frac{4n-9}{6n-7}\) » puis suitelim-2 « \(\frac{2n^2+3n-9}{3n^2+2}\) »), on en voit 3.

**Parcours le plus probable chez l'enseignant** :
1. Tle, Jour J avec « Limites de suites » (et éventuellement « Récurrence »).
2. Test complet, ou « Tes erreurs » de J−1 après une ou deux erreurs.
3. Résultat : suitelim (doses), rejouée (balle ou doses), puis recurrence-3 et suitelim-2 (arithmético-géométrique), soit 3 fois le point fixe d'affilée.

Je n'ai pas pu jouer ce parcours de bout en bout avec `_trace.html` (voir Annexe, outil).

**Correctifs proposés** :
- étiqueter le calcul (`q.ctx` commun : `somme-geo`, `arith-geo-pointfixe`, `pointfixe-racine`) et faire porter l'anti-répétition sur cette étiquette, **toutes notions confondues** dans la séance ;
- dans `planPrep`, ne pas mettre deux fois de suite la même notion ou la même étiquette ; une notion seule doit tourner sur ses techniques (TECH) ;
- la question rejouée après une erreur doit prendre une autre technique de la notion, pas le même calcul au niveau inférieur.

---

## MOYENS

### M1. Coefficients 1 et exposants 1 non simplifiés (corrigés et énoncés)
- **Classes** : 2nde, 1re, Tle.
- **Vu** :
  - recurrence-2 (Tle) : « \(u_n = -1 \times 3^n + 1\) », « \(u_n = 1 \times 2^n + 1\) » ;
  - lnexp-2, lnfr-3, etudelnexp-4 : « \(x = \frac{e^{1} + 3}{3}\) », « \(x = e^{1}\) », « \(-2e^{1}\) » ;
  - derivref-3 (1re) : « \(f(x) = a \times x^{2}\) … \(f'(x) = 2a x^{1}\) » ;
  - trigrad-4 (1re) : « \(x = \frac{-1\pi}{3} + (-1) \times 2\pi\) », « \(\cos^2\frac{-1\pi}{3}\) », « \(\frac{-1 \times 180°}{3}\) » ;
  - eq1-1 (2nde) : « \(1 \times 3 + 22 = 25\) » ;
  - puiss et ordgr (2nde) : « \(3^{-1} = \frac{1}{3^{1}}\) », « \(10^{4 + (-3)}\) ».
- **Correctif** : passer les sorties par un simplificateur commun (`1·x → x`, `-1·x → −x`, `^{1}` supprimé, `\frac{-1\pi}{3} → -\frac{\pi}{3}`).

### M2. Corrigés avec une étape manquante ou une égalité qui se répète
- **Classes** : 2nde, 1re, Tle.
- **Vu** :
  - recurrence-1 (Tle) : « \(u_{n+1} = 2(2\times2^n - 3) + 3 = 2\times2^{n+1} - 3 = 2\times2^{n+1} - 3\) ». L'étape \(4\times2^n - 3\) manque et la dernière égalité se répète. L'énoncé écrit d'ailleurs \(u_n = 2\times2^n - 3\) au lieu de \(2^{n+1} - 3\).
  - lnfr-2 : « \(\ln 125 = 3\ln 5 = 3\ln 5\) ».
  - etudelnexp-1 : « \(\to \frac35 = \frac35\) ».
  - droitesinter-4 (2nde) : « \(x = 15 \iff x = 15\) ».
  - primitives-3 : « \(f(x) = 3x^2 + \frac{-2}{x^2}\), \(F(x) = x^3 - \frac{-2}{x} + C\) ».
  - limites-1 : « \(\frac{-8}{-11}\) » non simplifié.
  - continuite-1 : « \(2(4 - (-2))\) » pour \(2(4 + 2)\).
- **Correctif** : relire les gabarits de corrigé de recurrence-1, lnfr, etudelnexp, primitives-3 ; signes et fractions par `sg` / `FS`.

### M3. Hors programme de Tle spécialité 2019
- **Classe** : Tle.
- **Vu** :
  - asymptotes-3 : « Soit \(f(x) = \frac{2x^2 - 2x - 5}{x + 3}\). Son asymptote oblique a pour équation … » ; le corrigé passe par une division euclidienne de polynômes. Ni l'une ni l'autre ne sont au programme.
  - limites-2 : « \(x^3 - 8 = (x-2)(x^2+2x+4)\) » : identité \(a^3 - b^3\) hors programme.
- **Correctif** : filtrer ces formes pour FR (horsCO / q.fr) ou les réécrire avec une indication (« on admet que \(f(x) = 2x - 8 + \frac{19}{x+3}\) »).

### M4. Dénombrement (arrangements) en 2nde
- **Classe** : 2nde.
- **Vu** :
  - probaxiomes-1-34 : « Un code de 4 chiffres … probabilité que tous ses symboles soient différents » (10×9×8×7 / 10⁴).
  - probaxiomes-1-15872 : « 5 personnes … nées des mois différents » (12×11×10×9×8 / 12⁵).
- Le dénombrement est au programme de Tle, pas de 2nde.
- **Correctif** : réserver ces formes à la Tle (notion denombr / combi), ou les retirer du profil FR-10.

### M5. Faible variété : la même instance revient (pas seulement la même forme)
- **Classe** : Tle (4 tirages par niveau).
- **Vu** :
  - tvi-3 : « \(\ln x + x = 2\) » sur 3 tirages de 6.
  - recurrence-3 : « \(u_0 = 2\), \(u_{n+1} = 0{,}25u_n + 6\) » sur 3 de 6.
  - recurrence-2 : 3 instances figées seulement (\(\sqrt{u_n+6}\) ; \(2u_n - 3\) ; \(3u_n - 2\)).
  - limites-2 : \(\frac{x^2-4}{x^2-2x-8}\) deux fois.
  - integrale-2 : \(\int_0^\pi 4\sin x\,dx\) sur 3 de 4.
  - eqdiff-4 et integrale-4 : 4 fois sur 4 le même problème.
  - tvi-1 : « \(x^3 = 20\) » deux fois.
- **Correctif** : élargir les tirages de ces générateurs (paramètres et contextes).

### M6. Lycéen faible ou moyen : révisions de niveau collège (5e–6e) en 2nde, 1re et Tle
- **Classes** : 2nde, 1re, Tle.
- **Vu** :
  - FR-10 faible, jour 1 : reladd-3 (« Un compte a un solde de −211 € … »), solides-2 (« Un prisme droit … Combien d'arêtes ? »), agrand-2, litelab-3.
  - FR-11 faible : monomes-1, tabval-1, scicalc-1 en « drill ».
  - FR-12 moyen, révision du jour 1 : idrem-3 (« Complète \((x + \ldots)^2 = x^2 + 6x + \ldots\) »), affine-3 (Fahrenheit).
  - FR-12 faible : simil-3.
- Pour un élève de Terminale, c'est un tueur de crédibilité.
- **Correctif** : au lycée, plancher de remobilisation en 3e ; jamais de révision collège pour un élève « moyen » de Tle.

### M7. Énoncé invraisemblable : « pièce truquée » de probabilité 0,5
- **Classe** : Tle.
- **Vu** : sommeva-2 : « On lance 200 fois une pièce truquée qui tombe sur pile avec la probabilité 0,5 ».
- **Correctif** : ne dire « truquée » que si p ≠ 0,5.

### M8. Vocabulaire français incomplet (frZero, frWords)
- **Classes** : 1re, Tle.
- **Vu** :
  - etudefct-1 : « Quelles sont les racines de \(f\) ? (séparés par « ; ») » au lieu de « séparées », et le corrigé dit toujours « Zéros : {−3 ; −2 ; 3} ».
  - f2-3 (1re) : « touche-t-elle l'axe des \(x\) » au lieu de « l'axe des abscisses ».
- **Correctif** : compléter `FR_ZERO` (« Zéros : », accord « séparées ») et `FR_WORDS` (« axe des x / des y »).

### M9. Signe « ÷ » dans des corrigés de Tle
- **Classe** : Tle.
- **Vu** :
  - croissance-4 : « \(t = \frac{\ln(200 \div 20)}{0{,}3}\) », « \(\frac{\ln(25 \div 62)}{-0{,}08}\) » ;
  - aireint-4 : « \(\frac92 \div 36 \approx 12{,}5\,\%\) ».
- Au lycée, on écrit une fraction.
- **Correctif** : ne pas appliquer le filtre ÷ (divSign) à partir de la 2nde française.

### M10. Intervalles avec π mal composés dans les corrigés
- **Classe** : Tle.
- **Vu** : trigfr-2 : « \(S = ]-\pi  ; \pi /3[ \cup ]2\pi /3 ; \pi ]\) » (π /3 en texte, double espace).
- **Correctif** : écrire `\frac{\pi}{3}` dans les bornes.

### M11. Corrigé TVI mal formulé
- **Classe** : Tle.
- **Vu** : tvi-2 : « −5 est atteint sur 3 des trois intervalles : 3 solutions ».
- **Correctif** : « −5 est atteint une fois sur chacun des trois intervalles ».

### M12. QCM : un distracteur à 4 décimales se repère tout de suite
- **Classe** : 1re.
- **Vu** : vaesp-1 (variance) : choix `8 | 2,8723 | 8,5 | *8,25`.
- **Correctif** : distracteurs au même nombre de décimales que la bonne réponse (`qcmLike`).

### M13. Accueil avant le choix du pays : exemple suisse et durée
- **Classes** : tous profils France.
- **Vu** :
  - L'essai de l'accueil propose « Un ticket de bus coûte 2,80 CHF » (Suisse cochée par défaut) à un visiteur français.
  - Le positionnement affiche « ENVIRON 5 MIN … ENVIRON 4 MIN ».
- **Correctif** : deviner la France (langue ou fuseau du navigateur) ou poser une question neutre ; retirer « environ N min » (règle du 30.11).

### M14. Problème de récurrence avec mise en forme de démonstration (enseignant : retour à la ligne avant « Hérédité »)
- **Classe** : Tle.
- **Non reproduit** : le journal texte ne montre pas la mise en page.
- **Vu à la place** : l'indice générique de récurrence est un bloc « Initialisation : … Hérédité : … Conclusion : … » sans structure.
- **Correctif** : composer Initialisation / Hérédité / Conclusion en liste, sans `<br>` au milieu d'une phrase.

---

## Points vérifiés sans problème
- Calculs revus à la main sur tous les écrans des traces et sur environ 150 tirages (limites, continuité, TVI, dérivées, ln/exp, primitives, intégrales, équations différentielles, binomiale, produit scalaire, suites) : aucune réponse attendue fausse trouvée.
- Aucune trace suisse dans les énoncés FR localisés : pas de CHF, pas d'apostrophe des milliers, × et non ·, villes françaises. La conversion est faite par `Engine.finalize`.
- Échantillonné sans le profil (`tests/_echantillon.html`), on voit « CHF » et « · » : c'est normal, l'outil ne localise pas.

## Annexe : outil de trace (pas un défaut de l'app)
- `chapitre=…` ne fonctionne plus : après le choix du chapitre, l'app ouvre un 2e écran (« Et en ce moment, plutôt quoi ? … Tout le chapitre / C'est ça ») que `doChapitre` ne valide pas. Le chapitre n'est pas enregistré et la séance du jour 1 est vide (durée 0:08).
- Le Jour J « Test complet » s'arrête sur l'écran d'introduction (« Commencer » n'est pas touché) : le test complet n'est jamais joué.
- `git status` de la copie testeurs montre `docs/` modifié (index.html, s34/s77/s108.js, start.js, sw.js). `docs/index.html` l'était déjà à mon arrivée ; je n'ai écrit que ce rapport et la page temporaire, supprimée ensuite. Probablement le build préalable ou l'autre testeur.
