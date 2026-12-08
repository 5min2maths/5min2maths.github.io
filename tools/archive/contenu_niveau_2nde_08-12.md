# /contenu — audit de niveau de la 2nde française (08.12.2026)

Branche `agent/contenu` (base master ca58138), non publiée, `docs/` non commité. Un seul agent. Aucun changement suisse
(générateurs propres au morceau « fr10 » de `src/fr_act.js`, f.fr = [10], f.only ; `tests/suisse.html` vert sans régénérer
la référence).

Déclencheur : 5 commentaires de l'enseignant sur la 2nde FR du 08.12 (données) : ordgr-2-kxf « calculer 50 × 80 ne peut pas
être difficulté 2 », ordgr-3-w7w « difficulté 3 aussi ??? », valnum-3-w5d « 3 diamants, c'est trop simple », app « audit des
niveaux de difficulté affichés », valnum-3-19f « Voir des exemples : revenir à la ligne après : ».

## 1. Étalons

Document de fond : `tools/niveau_fr2nde.md` (le document de 2nde existait déjà sous ce nom ; complété, section « 08.12 » :
règle de lecture des niveaux, étalons par chapitre du manuel, ordgr / valnum / multdiv). Le nom demandé
`tools/niveau_2nde_fr.md` n'a pas été créé pour ne pas doubler le fichier.

Sources : programme de seconde GT 2026 (BO n° 14 du 2 avril 2026, déjà lu le 04.12 : capacités attendues et automatismes) ;
modèles consultés, jamais copiés (URL seulement) :
- https://manuel.sesamath.net/numerique/?ouvrage=ms2_2023 (manuel Sésamath 2de 2023 : 14 chapitres, de « Méthodes des
  automatismes » à « Probabilités et échantillonnage ») ;
- https://www.maths-et-tiques.fr/index.php/cours-maths/niveau-seconde ;
- https://coopmaths.fr/alea/ (MathALÉA, automatismes de 2nde).

## 2. Audit (sonde non commitée `tests/_niv_2nde.html`)

43 notions du catalogue de 2nde × niveaux 1–3 (60 tirages) et défi 4 (8 tirages), énoncés relus. Modes : `#n=60`,
`#verif=ordgr,valnum` (300 tirages : réponse attendue acceptée, guide, texte, morceau fr10), `#show=ordgr@2` (énoncé, corrigé,
pas à pas, pièges). **Hors programme : aucun** (filtre HORS10 et HX de la sonde). **Trop facile : 5 notions** (ci-dessous),
plus 2 réserves.

| Notion | Avant (verdict, exemples tirés) | Après |
|---|---|---|
| **ordgr** | 1 au niveau ; **2 trop facile** (vérifier 63 × 57 ≈ 60 × 60, estimer 72 × 39, 5 055 ÷ 49, vraisemblance « pomme ») ; **3 trop facile** (0,48 × 467, partage d'une somme, essence) ; **4 trop facile** (coût d'une sortie scolaire arrondi) | 1 : vérifier, produit, puissances de 10, vraisemblance, erreur d'exposant (10⁻³ × 10⁷ ≠ 10⁻²¹) ; 2 : quotient de puissances de 10 à écrire a × 10ⁿ, rapport de tailles (atome, virus, bactérie, cheveu…), battements de cœur en un an, erreur d'exposant, affichage de calculatrice ; 3 : quotient à normaliser (15 × 10² = 1,5 × 10³), distances astronomiques, robinet qui fuit, année-lumière, affichage de calculatrice ; 4 : année-lumière et étoile (Proxima, Sirius, Véga, Arcturus), eau d'une ville et piscines olympiques |
| **valnum** | 1 au niveau ; **2 trop facile** (P = 230 × 3, aire d'un trapèze, a² − 3ab + b) ; **3 trop facile** (R = 12/3, (a − b)², x³ − 4x, boule r = 2 au cm³) | 2 : x = −3/2 exact, quotient (ax + b)/(cx + d) pour x entier, x = a√b, cylindre ou cône en kπ (diamètre donné), E = mc² ; 3 : quotient pour x fractionnaire, x = a + √b (les radicaux s'éliminent), boule et silo en kπ, lumière d'une planète, molécules d'eau d'un verre, masse d'une pépite d'or ; 4 : énergie d'un TGV, « a − √b est solution » |
| **multdiv** | 1 au niveau ; **2–3 trop facile** (nombre de diviseurs de 18, multiples de 6 entre 1 et 200) | 2 : multiple toujours garanti (QCM, n + (n + 1) + (n + 2)…), primalité (247, 551…), pair / impair, consécutifs, bouquets ; 3 : (2n + 1)² − 1 multiple de 8, n(n + 1)(n + 2) de 6, primalité, plus petit k pour obtenir un carré, phares, impairs consécutifs |
| **pct** | 1 au niveau ; **2 trop facile** (mêmes types que le niveau 1 : 12 % de 1 200) ; 3 au niveau | 2 : proportion de proportion, le tout, réunion de deux groupes, prix de départ, erreur ; 3 : proportion manquante d'un groupe, réunion, le tout, prix de départ |
| **statfreq** | 1 au niveau ; **2–3 trop facile** (secteur de 144° en %, mode) | 2 : fréquence, réunion de deux séries (au dixième), fréquences cumulées, effectif d'un secteur ; 3 : fréquence manquante d'une série, réunion, effectif total connaissant une fréquence |
| rac | au niveau ; **réserve** : niveau 2 « périmètre d'une salle carrée de 324 m² » (4e) | non traité (prochain passage) |
| modaff, quartiles, affine | au niveau ; **réserve** : quelques niveaux 1 de collège (tarif fixe + unitaire, étendue) acceptés comme automatismes | — |
| pyth, thales, trigo | au niveau (reprises du collège FR_SHOW[10], valeurs exactes et problèmes aux niveaux 2–3) | — |
| 32 autres notions | au niveau (decarr, fracconv, puiss, distrib, eq1, fracops, proba, idrem, factor, formule, ucomp, parenth, eq2fact, fimg, absval, ensembles, lectgraph, affzero, cart, droites, droitesinter, stats, ineq1, tabsignes, tauxevol, vect3e, fref, probcond, algopy, tabvar, compdiff) ; défi 4 à une seule forme : puiss, factor, ucomp, lectgraph, affzero, probcond (variété, pas niveau) | — |

Ordre des corrections : ordgr et valnum (commentaires), puis multdiv, pct, statfreq (chapitres « Nombres et calculs » et
« Proportions » : début d'année, les plus tirés en décembre).

Standard vérifié (sonde, 300 tirages par notion et niveau) : ≥ 4 formes par niveau (≥ 3 techniques : test separation),
pas à pas sur toutes les formes saisies (guides ajoutés aussi à og-sci, phys10, partage10, periodique10, impairs consécutifs,
freq10, pc-prop, pc-prop-prop), pièges, ctx, réponse attendue acceptée, aucune trivialité (valeur nulle limitée), données
réalistes (tailles en sciences, pépite de 0,2 à 0,8 cm³, distances d'étoiles), contextes français et €.
Formes retirées de la 2nde (encore servies ailleurs) : geo10 (code mort supprimé), essence, partage, fois-decimal, somme,
difference, arrondir (ordgr), trapeze, deux, dec, cube, carre (valnum), multiples-compte (multdiv). Liens de compétence :
2nde.AU.06 (ordgr : verifier, vraisemblance, og-ctrl, og-erreur), AU.21 (valnum : aire, perim, vn-pi), SP.01 et SP.02
(pc-mix, pc-mix-inv, freq-fusion, freq-fusion-inv).

## 3. Registre

`tools/niveau.json` : bloc `_france` → `2nde FR` (43 notions : 5 « remonté », 37 « au niveau », réserves notées). Le suivi xlsx
ne lit que les notions suisses au premier niveau (aucune feuille de classe française) : bloc séparé pour ne rien changer à
l'affichage suisse. Il n'existe pas de `tests/niveau.html` (le registre n'est lu que par `tools/suivi.py`).

Rappels de technique (RAPPEL_X, paquet frx de `src/lessons2.js`, France seule) pour les techniques nouvelles : estimer un
produit, ordre de grandeur avec puissances de 10, valeur avec un radical, volume en kπ, réunir deux groupes (le test
defis9#rappel_technique l'exige).

## 4. /app : « Voir des exemples »

`src/app.js` (`exBr`, dans `retiensHtml`) : retour à la ligne après le premier deux-points hors formule de chaque exemple
(« 3x² − 2x + 1 pour x = 2 :⏎ 3 · 2² − … = 9 »). Commun à tous les profils (interface, pas contenu).

## 5. Commentaires

5 lignes ajoutées à `tools/commentaires_traites.txt` (horodatages de la source de suivi.py), suivi.py relancé.

## 6. À décider / reste à faire

- rac niveau 2 (périmètre d'un carré d'aire donnée) et niveaux 1 de collège de modaff / quartiles : à remonter au prochain
  passage si l'enseignant le souhaite.
- Défis 4 à une seule forme (puiss, factor, ucomp, lectgraph, affzero, probcond).
- Les autres classes françaises (1re, Tle) n'ont pas eu d'audit équivalent depuis les commentaires du 08.12.

## 7. Tests

Après build.py : france, separation, suisse (sans régénérer la référence), recalcul_fr, enonces, variete_niveaux, niveau34
verts ; tools/poids.py ordre vert (empreinte identique, chapitres un à un) ; suite complète (122 pages) : un seul échec,
defis9#rappel_technique (5 techniques nouvelles sans rappel adapté) → rappels ajoutés, puis defis9, suisse, separation,
france, poids, enonces verts et poids.py ordre vert. Aucun plafond relevé. `docs/` remis à l'état du dépôt.
