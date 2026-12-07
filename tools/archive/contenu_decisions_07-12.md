# Décisions de l'enseignant du 07.12 soir — appliquées (agent /contenu, branche agent/contenu2)

Un commit par décision. Rien de publié, docs/ jamais commité.

## 1. numer en 9e seulement (commit 16b36dc)

- Notion remise en 9e (`CH: [9]`), sans reprise en 10e ni en 11e ; aucune forme romaine ni binaire (formes, défis, leçon, exemple, indice, compétences ; contrôle ajouté dans tests/perco.html).
- Niveau 1 : positionnel, egypte, egypte-lire (énoncés égyptiens raccourcis pour rester des questions « drill »).
- Niveau 2 (plan d'études de 9e, 9NO1.01) : valeur d'un chiffre selon son rang, chiffre changé, puissances de 10 dans le désordre (7·10⁴ + 3·10² + 8), nombre de dizaines / centaines contenues (sachets, boîtes, cartons de vis), regroupements égyptiens.
- Niveau 3 : base 60 (babylonien), conversions en secondes, h-min-s, somme égyptienne, nombre de centaines et unités mélangées.
- Défis : multiplication égyptienne par doublements, retrait en billets de 1000, 100 et 10 francs, relais (trois durées en base 60).
- 9NO1.01 → `["decread", "numer"]` (src/ref_co.js, src/riche_9.js) ; tools/niveau.json (9e, 9C01) ; tests/recalc_oracles.js : N2 47/60, N3 53/60 recalculés, défis 20/20.
- plusdefi au vert sans toucher à la graine.

### Simulation (moyen_regulier, 9e)
| | graines 3–12, sem. 5 | graines 3–52, sem. 4 / 5 / 6 |
|---|---|---|
| master sans numer | 7/10 en difficulté | 25 / 22 / 30 sur 50 (51 %) |
| ancienne numer (romain, binaire) | 2/10 | 24 / 15 / 25 (43 %) |
| nouvelle numer | 3/10 (graines 5, 6, 12) | 23 / 22 / 25 (47 %) |

Réussite au premier essai : 64–65 % partout. L'indicateur « struggling » (16 dernières réponses) est très bruité : le 7/10 sur 10 graines venait surtout du bruit. numer sert des questions faciles à toute la 9e (15 à 26 questions en 5 semaines).

## 2. France 1re : notion « Automatismes de l'épreuve anticipée » (autoea) — commit 5b775b9

- Profil FR, classe 11 seulement (absente de FR 10, FR 12, CH 11 ; `FR_HIDE[12]`), chapitre « Automatismes » (2AU) en tête de la progression de 1re (ORDRE 999).
- Niveau 1 (6 formes) : fractions, puissances de 10, proportion d'un effectif, coefficient multiplicateur, conversions, probabilité d'un évènement contraire.
- Niveau 2 (8 formes) : ordre de grandeur (QCM), évolutions successives, partie → tout, équation du 1er degré, formule, point d'une courbe, lecture graphique (parabole tracée), moyenne pondérée.
- Niveau 3 (6 formes) : écriture scientifique, puissances d'une autre base (fraction), évolution réciproque, proportion de proportion, vitesse et durée en h-min, probabilité par complément.
- Défi : « série express ».
- Rattachements (à l'exécution, ref_fr.js inchangé) : 2nde.AU.02, 03, 05, 07, 10, 12–17, 25, 28–30 et 1re.AU.03, 04 ; REF_FORMES et grille « Je sais… » de 1re.
- Exemples : « Sans calculatrice : un prix baisse de 40 %, puis de 50 %. Taux global ? » (−70) ; « 80 % des habitants ont un vélo ; 10 % d'entre eux l'utilisent pour aller travailler… » (8 %) ; « 2·10⁶ / (8·10⁻⁷) = 2,5·10ⁿ » (n = 12) ; « 18 km/h pendant 2 h 45 min » (49,5 km).

## 3. France Tle : posrel « trois plans » retiré — commit 6dd2df7

- `HORS_FR.posrel = [["trois-plans", 0, 12]]` (bloc HORS_FR de src/fr_act.js) ; Suisse inchangée (CH 14 sert toujours trois-plans).
- Niveau 3 de Tle complété par une forme du programme 2019 (« orthogonalité de droites ou de plans ») : `droite-orthogonale-m` — droite donnée par une représentation paramétrique avec un m, plan par une équation cartésienne ; m pour que la droite soit orthogonale au plan (u colinéaire à n). Pièges : coordonnée de n recopiée, signe de k, confusion avec n · u = 0.
- Leçon de Tle sans le système 3 × 3 (LESSON_FR_G.posrel, g = 12) ; technique « Parallélisme, orthogonalité, droite contenue, paramètre ».
- pscal3d « projection-longueur » : confirmé, gardé.
- Exemple : « Δ : x = −6t, y = 2t, z = −1 + mt ; P : 3x − y + 2z + 9 = 0. Pour quelle valeur de m Δ est-elle orthogonale à P ? » (u = −2 n, m = −4).
- Oracles autoea ajoutés à tests/recalc_oracles_frl.js (300/300 recalculés, contre-épreuves comprises). Corrigé en passant : partie → tout où la réponse valait le pourcentage (« 40 adhérents, soit 40 % ») écarté.

## Tests
- Pages demandées au vert : france, separation, perco, defis9, plusdefi, enonces, variete_niveaux (+ frlycee, ref_fr, variete_fr, recalcul_frl 9300/9300, vraisemblance, act_perco, ref_co, comps_cycle).
- Suite complète (119 pages) : 3 échecs corrigés ensuite (commit « autoea : leçon branchée… ») — defis9 rappel_technique (leçon autoea absente de LESSONS : paquet chargé après lessons.js), vraisemblance (hausse de 150 / 300 % dans l'évolution réciproque), puis relancés au vert ; `tools/poids.py ordre` en échec sous charge (suite d'un autre agent en parallèle), au vert relancé seul après un build neuf (ORDRE_PAS=3).
- **poids.html en ÉCHEC** (connu, plafonds non relevés) : premier chargement 9e 1127 Ko gzip > 1119, 10e 1343 > 1335, 11e 1455 > 1447, 12e 1560 > 1552 … (≈ + 8 Ko, déjà sur master) → /entretien poids.
