# /contenu — passe lycée FR 2 : reprises de Tle, vision par compétence, restes ronde 7 (07.12.2026)

Branche `agent/contenu2` (base master 3f09c5b), non publiée, `docs/` non touché. Un seul agent.

## 1. Reprises de Tle : FR_SHOW[12] — À VALIDER par l'enseignant (commit f401f90, séparé)

**Liste déclarée** : `factor`, `distrib`, `idrem`, `eq2`, `puiss`, `tabsignes` (automatismes de collège / 2nde servis en Tle
comme « de l'année », avec des formes propres à la Tle : exponentielles, ln, signes de dérivées).

**Pourquoi cette liste** :
- le programme de Tle spécialité (2019) n'a pas de liste d'automatismes ; on s'appuie sur les pages « Pour prendre un bon
  départ » du manuel Sésamath Tle 2020 : limites (développer, factoriser avec des exponentielles), dérivation (tableaux de
  signes, dérivées), logarithme (propriétés de exp, inéquations) ;
- correspondance avec le programme : Tle.AN.04 (factorisation du terme prépondérant), AN.07–AN.10 (signe de f′),
  AN.13 (puissances, exponentielle) ;
- quartiles écartés (pas de statistique en Tle spécialité).

**Simulation (36 semaines, 5 graines, réussite au 1er essai)** :

| Liste | très faible | faible | moyen | fort |
|---|---|---|---|---|
| Avant (aucune reprise) | 34,6 | 37,3 | 57,9 | 78,3 |
| factor + distrib + eq2 + idrem + quartiles | 62,2 | 67,3 | 69,2 | 78,5 |
| **Retenue** (6 notions, formes de Tle) | **62,6** | **67,2** | **69,7** | **78,3** |
| Retenue + derivregles, derivref, eq2disc, suitegeo, probcond | 62,4 | 67,2 | 69,9 | 77,8 |

Liste retenue : séances « sans réussite » 4,9 / 4,6 / 1,6 / 0,8 % ; part des notions de l'année chez l'élève moyen
25,4 → 39,4 % ; notion-niveau la plus servie : factor 1 (7,8 %). Les forts ne bougent pas.

**Variante à soumettre** : ajouter les notions de 1re (expfn, derivregles, tangente, suites, probcond), que Sésamath utilise
aussi comme prérequis. Gain nul en réussite (tableau, dernière ligne) et elles sont déjà servies comme « année
précédente » : non retenue par défaut.

## 2. Sésamath lycée : types d'exercices absents de l'app

Consultés (modèles seulement, rien copié) :
- https://manuel.sesamath.net/numerique/?ouvrage=mstsspe_2020 (13 chapitres + rappels 2nde / 1re), pages
  https://manuel.sesamath.net/imgs_produites/pages/mstsspe_2020/mstsspe_2020_pageN.gif (p. 13, 27, 30, 49, 137, 169) ;
- autres manuels repérés : ms2_2023, ms1spe_2019, cah1ere_tle_spe_2022 ;
- https://www.maths-et-tiques.fr/index.php/cours-maths/niveau-terminale ;
- MathALÉA (coopmaths), liste des thèmes : la CAN de Tle n'a pas d'automatismes.

Types absents repérés :
- récurrence : divisibilité, initialisation oubliée, positivité, conjecture d'une formule explicite ;
- seuil à la calculatrice ou par boucle « tant que » ;
- théorème des gendarmes ;
- prérequis de Tle sur l'algèbre de exp ;
- partie entière.

**Ajoutés** : divisibilité, initialisation oubliée, partie entière, prérequis exp (formes de Tle des reprises).
**Restent** : positivité par récurrence, conjecture de formule, seuil par boucle, gendarmes.

## 3. Vision par compétence (commits 92adfff, 0554b96, 1d1d9d6, 95694fc)

**Liens précis** : chaque compétence de 2nde, 1re et Tle qui partage une notion avec une autre ne tire plus que ses formes
(REF_FR.f / REF_FR.q, blocs « liens compétence → formes » dans le morceau de chaque classe de `src/fr_act.js` ; le
poids reste par classe, la Suisse n'est pas touchée).

Décisions de rattachement :
- `continuite` → Tle.AN.11 (toutes les formes sauf image-suite) et AN.12 (image-suite) ;
- `lnexp` rattaché selon les formes (ln, exp, tangentes).

**Formes nouvelles** :
- **Tle** :
  - récurrence : divisibilité, QCM d'étape, divisibilité deux bases, initialisation oubliée ;
  - asymptotes : horizontale d'une exponentielle, verticale d'un ln, quotient d'exponentielles, limites lues ;
  - continuité : fonction par morceaux exp / ln, image d'une suite, partie entière ;
  - colinéarité : décomposition dans un cube, base du cube, décomposition par le milieu.
- **1re** :
  - approximation affine (carré, inverse, données) ;
  - projeté orthogonal (cartésienne), distance d'un point à une droite ;
  - P(X > a), notations (QCM) ;
  - nombre d'extremums, inégalité par le minimum ;
  - signe d'un trinôme (QCM), borne d'intervalle.
Rappels de technique pour les nouvelles techniques (lessons2.js, morceau frx) : fraction irréductible,
notations de X, base du cube.

- **2nde** :
  - fraction irréductible (décomposition, QCM) ;
  - encadrement d'un quotient, d'une racine ;
  - droites parallèles (QCM), point d'intersection ;
  - arbre (branche, lecture QCM, retrouver une branche), tableau croisé à compléter en %.

Exemples tirés :
- « 4^{n+1} − 1 = 4(4^n − 1) + k → 3 » ;
- « 9^n + 1 divisible par 4 → fausse pour tout n » ;
- « f(x) = −2(3 − e^{−x/2}) → y = −6 » ;
- « partie entière sur ]1,5 ; 5,6[ → 4 » ;
- « f(5,01) ≈ 25,1 » ;
- « d : 4x − 3y + 11 = 0, A(6 ; −5) → H(−2 ; 1) » ;
- « x³ − 12x + 7 ≥ m → −9 » ;
- « 25/7 à 0,01 → 3,57 » ;
- « y = −4x + 14 et y = x − 1 → x = 3 » ;
- « tableau croisé 200 élèves → 70 ».

**Volumes FR (tools/volumes.py ; formes = contextes distincts sur 30 tirages)** :

| Classe | Notions de l'année | Formes | Compétences | À préciser | < 3 formes | Formes / compétence (moyenne, médiane) |
|---|---|---|---|---|---|---|
| 2nde, avant (master, 07.12) | 43 | 738 | 91 | 59 | 0 | 16,6 ; 12 |
| 2nde, après | 43 | 754 | 91 | **0** | **0** | 9,7 ; 7 |
| 1re, avant | 43 | 742 | 60 | 53 | 0 | 22,7 ; 17 |
| 1re, après | 43 | 759 | 60 | **0** | **0** | 12,0 ; 9 |
| Tle, avant | 34 | 503 | 52 | 41 | 0 | 22,1 ; 18 |
| Tle, après | 40 | 608 | 52 | **0** | **0** | 12,5 ; 11 |

La baisse de la moyenne par compétence est attendue : avant, une compétence « à préciser » comptait toutes les formes
de ses notions (les mêmes formes comptées plusieurs fois). Le chiffre utile est celui des compétences sous 3 formes
une fois les liens précis : 2nde 6, 1re 3, Tle 2 → 0 partout. La hausse des notions de l'année en Tle (34 → 40) vient
des reprises.

Par compétence (formes, liens précis → après enrichissement) :
- **2nde** : NC.02 1→3, NC.05 2→4, GE.12 2→4, SP.08 2→3, SP.12 2→4, SP.13 1→3, SP.07 3→4, SP.14 3→4, AU.02 11→13 ;
- **1re** : AN.05 1→4, GE.05 2→4, SP.05 2→4, SP.07 4→5, AN.07 8→9, AN.09 11→12, AU.06 12→13, AL.07 18→20, GE.08 12→13 ;
- **Tle** : AG.07 1→3, AG.04 2→5, AG.06 3→5, AG.03 5→6, AN.11 12→27 (continuité), AN.05 9→13 (asymptotes),
  AN.02 16→20 (récurrence), AN.12 5→6, AG.08 14→15, AG.16 8→9.

Sans question (inchangé) : 2nde 8, 1re 1, Tle 4 compétences.

## 4. Restes des testeurs, ronde 7 (commits fd10862, f157a04, 17d7960)

- **n° 9, signes doubles** : 0 restant sur 4 classes × toutes notions de l'année × niveaux 1–3 × 12 graines (sonde
  `tests/_txtscan.html`, non suivie). Corrigés à la source, forme par forme :
  - limites, continuité, dérivée d'un produit-composée, point d'inflexion, étude de fonction : src/ch3c_ana.js ;
  - équation différentielle : ch4c_ana.js ;
  - forme factorisée : ch1c_alg.js ;
  - expfn, suitelim : fr_lycee.js ;
  - expderiv : fr_1re.js ;
  - tableau de signes, déterminant : fr_2nde.js.

  Les fichiers ch*.js sont communs avec la Suisse. Seul le texte de ces pièges change (« (x − −4) » → « (x + 4) ») ;
  énoncés, corrigés et réponses suisses restent identiques (_chhash).
- **n° 10, « pente »** : FR_PENTE (src/curriculum.js, frIdTxt) dès la 3e et étendu à tabval, cart, tauxvar, nbderive,
  derivregles, tangente, continuite, derivseconde, primitives, aireint, lnexp. Accords corrigés :
  - « du coefficient directeur » ;
  - « égal », « positif » (avec majuscule) ;
  - « Coefficients directeurs … différents ».

  Restent volontairement (pente d'une route) : pyth (rampe, toboggan), cos4e (tapis), luge, drone sur une pente.
- **n° 11, « ^ » et « _ » visibles** : 189 → 114 textes distincts (sonde, 12 graines). Tous les fichiers français ont
  été corrigés en \( … \) :
  - probabilités conditionnelles (P_A(B)), suites d'intégrales (I_n, W_n, J_n), ln / exp, C_f, v_n ;
  - indices de probcond, vect3e, expderiv, expfn, lnfr, posrelc, suiteint, autodnb.

  **Reste** : les textes de fichiers communs avec la Suisse (ch4c_ana 21, ch3c_geo 7, ch1c_alg 3, une douzaine
  d'autres). Exemples : indices de condbayes, f2, lnexp, eqdiff, pscal3d ; pièges de colin, droite3d, plans, eqdiff,
  lnexp. Les corriger change aussi le texte suisse : **à décider**, soit TeX pour les deux, soit un affichage
  x<sub>S</sub> dans app.js (/app).
- **n° 13, « zéros »** : règles FR_ZERO (lycée) pour :
  - « Combien de zéros », « Nombre de zéros », « aucun zéro » ;
  - « Δ > 0 : deux zéros ; … un ; … aucun » ;
  - « Zéros : / ? / ( / de / du / lus », « Zéro : / du / double / en / positif / utile / non nul / p » ;
  - « zéros compris / exclus », « pas de zéro », « zéro de f′ », « entre eux » → « entre elles » après « racines ».

  Restent volontairement les zéros d'un nombre (fracconv, relrep).

## 5. Tests

Pages ciblées : france, separation, frlycee, ref_fr, enonces, variete_niveaux, recalcul_frl, defis9, plusdefi, toutes
vertes (defis9 a d'abord signalé 3 techniques nouvelles sans rappel adapté : rappels ajoutés, commit 95694fc).

Suite complète, 119 pages : verte sauf les échecs connus :
- comps_cycle et lessondump (pas de résultat écrit, connus) ;
- poids : fr12 au premier chargement 2061 Ko gzip pour un plafond de 2049 Ko. Le budget était déjà dépassé avant ; ce
  passage ajoute fr10 +6,4, fr11 +7,1, fr12 +9,8 Ko gzip de sources. Plafond non relevé : décision dans /entretien
  poids France ;
- tools/poids.py ordre : docs/ non reconstruit, comme attendu.

Profils suisses : `_chhash` (38 808 tirages, énoncés, corrigés, contextes, réponses) identiques à master après chaque commit.
