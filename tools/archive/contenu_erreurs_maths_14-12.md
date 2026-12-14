# /contenu — erreurs mathématiques des lecteurs critiques (synthèse du 14.12, section a)

Travail fait dans le worktree contenu (branche agent/contenu). Chaque remarque a été revérifiée sur le code de la branche, en refaisant le calcul. Correction faite dans le générateur, puis recherche du même motif ailleurs.

Sondes non suivies dans tests/ : `_maths_puiss.html` (66 tirages, 0 faux), `_maths_factmax.html` (0 motif, contre 3 avant correction), `_maths_periodes.html` (décimaux tronqués écrits comme exacts) et `_maths_dump.html` (dump de codes).

## a1. Réponse attendue fausse, situation impossible

| id | verdict | ce qui a été fait | ampleur du motif |
|---|---|---|---|
| q-puiss-3-2 | corrigé | riche_10 egalesPuiss : vérité calculée numériquement, doublons retirés, messages k ± 1 selon les écritures affichées | même message dans egalesSci, corrigé aussi |
| q-airepyr-2-1, 3-1 | corrigé | gen3 : apothème > demi-côté (2 générateurs) ; ch11_gm : triple [4,3,5] retiré, tente/toit `2a ≤ c` rejeté | riche_11c PATT : [12,5,13] et [4,3,5] retirés (4 générateurs au total) |
| q-homogrec-3-1 | faux signal (garde ajoutée) | le tirage de la branche n'est pas involutif ; riche_2c pointFixe rejette a = −d | 1 générateur |
| q-aire1-2-2 | corrigé | différence ≠ aire d'une des deux pièces (fr_act comparerA) | 1 |
| q-affine-3-1 | corrigé | ch1c_sys parallèle : P sur g rejeté | 1 |
| q-factor-2-2 | corrigé | ch11_litt « parenthese » : facteur commun à l'intérieur → nouveau tirage | sonde factmax : 0 motif restant |
| q-litequiv-1-3 + Devine | corrigé | corrigé « cet essai seul ne permet pas de conclure » ; choix du Devine réécrits | 1 |
| q-ineq2-4-1 | corrigé (formulation) | « la longueur d'un de ses côtés » (defis, ch1c_f2b) | 2 énoncés |
| q-derivth-3-1 | corrigé | ch3c_ana radar-taf : la limite est dans l'énoncé | 1 |

## a2. Pièges, indices, Retiens faux

| id | verdict | ce qui a été fait | ampleur |
|---|---|---|---|
| q-factor2-4-1 | corrigé | indice « ses deux zéros ont pour produit … et pour somme … » | aussi l'indice de « signe » et « deux solutions » (defis) |
| q-puiss-3-1 | corrigé | message « (a + b)/c = a/c + b/c » juste | 1 |
| q-fctlec-2-1 | corrigé | message (2) : accroissements proportionnels pour une fonction linéaire | 1 |
| q-cart-2-1 | corrigé | riche_2c nature : message selon la condition réellement fausse | 1 |
| q-polydiv-3-1 | corrigé | ch2c : message sans la règle du degré | 1 |
| q-variations-3-1 | corrigé | ch3c_ana : messages avec le vrai f' ; doublon retiré | 1 |
| q-posrel-2-2 | corrigé | riche_col34 gauches : messages selon la colinéarité | 1 |
| q-eq1-3-1 | corrigé | fr_act aSurX : « c'est x + c qui vaut … » | 1 |
| q-proba2-3-2 | corrigé | fr_act urne2 : message 2b/n réécrit | 1 |
| q-tradalg-1-1 | corrigé | ch1c_arg : messages selon la référence, piège k·n seulement si c ≠ 0 | 1 |
| q-trigfn-2-4 | corrigé | −π/(ck) n'est plus appelé zéro | 1 |
| q-trigfn-2-1 (indice) | corrigé | ch_mp2 : « d − abs(a) et d + abs(a) » | 1 |
| q-racenc-3-1 | corrigé | ch1c_no : message k² réécrit | 1 |
| q-ensco-3-2 | corrigé | perco : contre-exemple valable | 1 |
| q-formule-2-1 | corrigé | ch1c_eq « gaz » : message réécrit | 1 |
| q-expo-3-1 | corrigé | variantes : Math.ceil(100/p) | 1 |
| q-probcond-2-1 | corrigé | fr_act arbre : branche issue de la racine | 1 |
| q-affine-3-2 | corrigé | coefficient « inverse » → valeur juste (−1/2) | 1 |
| q-premiers-1-2, 2-1 | corrigé | fr_act sachets : message réécrit | 2 tirages, 1 générateur |
| q-sommeva-1-6 | corrigé | fr_tle : « seulement si indépendantes » | 1 |
| Rappel thales4e | corrigé | fr_3e : règle juste | 1 |
| Retiens thalesrec | corrigé | lessons2 : côté du petit sur côté correspondant du grand (même sommet) | 1 |
| Retiens eq2fact | corrigé | act_eq1c : cas a < 0 et a = 0 en toutes lettres | 2 Retiens |
| Visualise reduire | faux signal | visu.js semblables : les fusions fausses s'affichent « aires différentes » en rouge, puis « ne se réduit pas » | — |
| q-rel-3-1 | corrigé | ch11_no2 valeur-x : message −x² pour a = −1 | 1 |
| q-reladd-2-2 | corrigé | ch10_no : « soustraire (−b), c'est ajouter son opposé » | 1 |
| q-deccomp-1-1 | corrigé | fr_act plusGrand : message selon le nombre de décimales | 1 |
| q-proba-2-1 (indice) | corrigé | engine HINT_VAR sans-remise-2e (1er tirage connu) | 1 |
| q-symetries-3-1 (indice) | corrigé | gen3 : indice de notion pour axe vertical ET horizontal | 1 |
| q-probaxiomes-1-1 (indice) | corrigé | engine HINT_VAR de-truque | 1 |
| q-derivth-2-2 | corrigé | riche_col34 tanHoriz : Rolle retiré | 1 |
| lectgraph-1-2 « f(3) = −32 » | corrigé | ch1c_fct : piège f(v) seulement si abs(f(v)) ≤ 6 | 1 |
| Rendu « : » → ⏎ | hors champ | relève de b7 (rendu), non traité ici | — |

## a3. Corrigés et pas à pas

| id | verdict | ce qui a été fait | ampleur |
|---|---|---|---|
| q-trigeq-2-2 | corrigé | riche_2c sinXPlus : u dans [c ; 360 + c[ | 1 |
| q-trigfr-1-2 | corrigé | fr_tle : x₀ = arcsin, puis π − x₀ | 1 |
| q-expo-3-2 | corrigé | variantes : coefficient exact, ≈ | 1 |
| q-demoalg-1-2 | corrigé | ch1c_arg DIVBANK : justification v[4] au corrigé | toute la banque |
| q-geocomb-2-1 | corrigé | riche_1c cerf-volant : étapes réécrites | 1 |
| q-bases-2-3, 3-2 | corrigé | ch4c_ana : « seconde ligne moins k fois la première » | 1 |
| q-automat-1-2 | corrigé | fr_college : p % = k × 25 %, rien de plus quand k = 1 | 1 |
| q-affine-2-1 | corrigé | ch1c_sys : « on ajoute abs(b) » | 2 générateurs (antécédent, zéro) |
| q-factor-2-1 | corrigé | ch11_litt carre2 : signe expliqué, étape dédiée | 1 |
| q-probeq-2-2 | corrigé | fr_act rentable : fraction ≈ | idem ch1c_sys offres |
| q-ucomp-1-2 | corrigé | ch11_prop : plancher à la dizaine (583,2 → « plus de 580 ») | 1 |
| q-droitenorm-3-1 | corrigé | fr_act projCart : abs(t) = 1 rejeté ; étapes t, H, ‖n‖, AH | 1 |
| Visualise cercle | corrigé | visu : P et dx, dy à 2 décimales | 1 |
| q-fracsimp-3-1, défi fracper | corrigé | riche_9 : étapes tirées de la factorisation, fraction simplifiée ; defis_9 : facteurs premiers de k | 3 |
| q-divcrit-2-10 | corrigé | fr_act resteCrit : « 9 = 5 + 4, reste 4 » ; piège selon k (2/5 ou 3/9) | 1 |
| q-eqdiff-3-1 | corrigé | ch4c_ana : étapes sans lettres absentes | 1 |
| q-tvi-3-1, 3-2 | corrigé | fr_tle : « l'arrondi au centième » | 1 |
| q-ratden, derivref, etudelnexp, rac | corrigé | ch_mp1 (forme finale n√m/d réduite), fr_act racVal / xnNeg, ch4c_ana min-exp-param | 5 générateurs |
| q-eq2fact-2-1… | corrigé | ch1c_eq : étape « le plus petit » donne le min ; différence de carrés ±k | 2 |

## a4. Approximations écrites comme des égalités

| id | verdict | ce qui a été fait | ampleur |
|---|---|---|---|
| q-vitesse (11e ch4, fr7 ch7) | corrigé | NQ / NQa : fraction exacte (2/3 h), puis ≈ ; ch11_prop, riche, fr_act vitMin | 4 générateurs de durée |
| classes 9, 13, fr6, fr8, fr9 | faux signal | valeurs de pièges tapées comme un élève, pas des égalités | — |
| autres trouvés par la sonde des périodes | corrigé | fracops-4 (defis fx), seuil-machine (ch_mp3), formes10 (fr_act), heures décimales VIT[3], mur « 9 · 0,333333 = 3 sacs » (defis_9), indice des robinets T = 2,666667 (defis_2c) | 6 de plus |

**Bilan.** 64 lignes : 60 corrigées, 3 faux signaux (reduire ; homogrec, garde ajoutée quand même ; a4 des classes 9/13/fr6/fr8/fr9), 1 hors champ (b7). Aucune n'était déjà corrigée sur la branche. Le même motif a été corrigé dans environ 15 générateurs voisins (colonne ampleur).
