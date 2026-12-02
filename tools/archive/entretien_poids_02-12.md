# /entretien poids — 02.12 : contenu propre à une classe hors du premier chargement

Mission : critère d'ouverture « Poids » (premier chargement sous les plafonds du 28.11 matin, contenu propre à une classe
découpé). Détail technique et tableau : `tools/poids.md` § « Contenu propre à une classe découpé (02.12) ».

## Mesure (avant)

Premier écran gzip : nouvel élève 696, 9e 1452, 10e 1479, 11e 1545, 1re 1521, MP 2e 1894, France (toutes) 2168.
Chargé sans servir à la classe (empreinte inchangée sans le morceau, retraits vérifiés ensemble) :
- 9e : ≈ 385 Ko (générateurs et formes de 1re Collège ch1c_*, ch_mp2, formes de 10e et 11e, act_10*, act_ch11c…).
- 10e : ≈ 200 Ko (ch1c_fct / f2b / alg / trous / trig / arg, ch_mp2, défis du secondaire II, primaire.js…).
- 11e : ≈ 130 Ko (ch_mp2, ch1c_fct / f2b / alg / trous / trig, primaire.js, formes du secondaire II) + sujet blanc
  EVACOM ≈ 32 Ko (écran ouvert d'avril à juillet seulement).
- 1re Collège : ≈ 90 Ko (ch_mp2, act_2c, defis_2c, act_mp2, primaire.js, formes du secondaire II).
- MP 2e : ≈ 450 Ko (fichiers France fr_*, MP 3e–4e ch_mp3 / ch_mp4 / riche_mp34 / act_mp34, 2e Collège).
- 4e France : ≈ 600 Ko (3e–4e Collège ch3c / ch4c / act_col34, MP 3e–4e, Collège 1re–2e) ; la France n'avait qu'une clé
  pour 6e–Tle : séparée en collège / lycée.
- Gardés partout malgré une empreinte inchangée (écrans que l'empreinte ne voit pas) : référentiels `ref_*.js`, `visu.js`.
- Retraits annulés : `ch1c_eq.js@1` (1re, France) et morceaux de 3e France (ch1c_sys, ch1c_trig, act_sys1c, riche_sys1c,
  act_11d, ch11_thales, ch1c_eq.js@2) : empreinte ou grille TECH changée.

## Après

| Premier écran (gzip) | Avant | Après |
|---|---|---|
| Nouvel élève | 696 | 697 |
| 9e | 1'452 | 1'089 |
| 10e | 1'479 | 1'303 |
| 11e | 1'545 | 1'404 |
| 1re Collège | 1'521 | 1'433 |
| MP 2e | 1'894 | 1'446 |
| 4e France | 2'168 | 1'578 |
| Tle France | 2'168 | 1'979 |
| 2e / 3e / 4e Collège | 1'521 / 1'680 / 1'795 | 1'528 / 1'687 / 1'802 |

Plafonds du 28.11 matin : nouvel élève 740, 11e 1355, 1re 1435, MP 2e 1790, 4e FR 2060 → tous tenus sauf la 11e
(+49 Ko : formes de 11e « prêt pour le test » ajoutées depuis le 28.11, morceau 11o ≈ 85 Ko, utiles dès le premier écran).

## Contrôles

- Harnais d'essai (jetable, supprimé) : empreinte sans chaque morceau, puis tous les retraits ensemble pour les 18 profils
  (France 6e à Tle une à une), comparés aux sources et à la version d'avant (TECH compris).
- `tools/poids.py ordre` complet : 39 contrôles ok (classes, après paquet x, tout le code, nouvel élève).
- Tests verts : poids, corrige_valeur#jeu=co, seance (dont #section=evacom), interface, ergo, separation,
  parcours#section=niv10, ref_co, tools/test_nom.py, tools/test_paquets.py (17, dont sujet blanc à la demande),
  tools/test_hors_ligne.py (14), suite rapide (87 pages, aucun échec).

## Reste

- 11e : 49 Ko au-dessus du 28.11 matin ; pistes : formes 11o par chapitre à la demande (seulement si le chapitre est en
  cours), ou relever le plafond de la 11e (contenu légitime).
- TECH : diffère des sources pour les classes qui ne chargent pas 11o / 9s / 10s (déjà avant) ; à comprendre.
- 2e–4e Collège : +5 à +7 Ko (plus de segments compressés séparément) ; un regroupement des segments voisins regagnerait.
