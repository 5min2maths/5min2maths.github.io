# /contenu — niveau 3 de 9e durci, suite (et 10e) — 11.12.2026 matin

Branche `agent/contenu-n3b` (depuis `agent/entretien-defis` = N3 de la nuit + defis.js par classe ; non fusionnée, non
publiée). Grille : `tools/grille_difficulte.md`. Profils suisses seulement, aucun fichier `fr_*.js` touché ; ni moteur, ni
itemRating, ni gemmes, ni clés m2m-*.

## Méthode
Même mécanique que la nuit (`archive/contenu_n3_9e_11-12.md`) : bloc « 11.12 matin (/contenu N3 b) » à la fin de
`src/riche_9.js` et de `src/riche_10.js` ; `set` réécrit la liste du N3, les formes légères sorties du N3 sont rendues au
N2 (`more`, toujours servies), `tech` complète les techniques (règle ref_co : ≥ 3 techniques, ≥ 4 formes par niveau),
nouvelles formes rattachées aux « Je sais… » restreints (FORMES9 / FORMES10 de `tools/ref_co.py`). Ordre : N3 le plus plat
ou inversé d'abord (sonde CH9 d'avant). Chaque forme neuve : guide pas à pas (2 à 4 étapes), pièges commentés, ctx,
vraisemblance (prix, masses, mesures réalistes), réponses 0 / 1 exclues. Contrôle maison (non commité) : 250 graines × 3
niveaux par notion, aucun `undefined/NaN/null`, dernière étape du guide = réponse, aucun piège égal à la réponse.
Leçon apprise : une constante en double dans l'IIFE (`PF`) faisait échouer tout `riche_9.js` (formes de 9e remplacées par
les génériques) ; repérée au tirage, corrigée avant commit. Autre piège : « math : texte » est réécrit au rendu (« . Texte ») ;
les corrigés neufs évitent ce tour.

## Commits
- 6a64c5e (1) 14 notions : decdiv (ruban-reste, prix-compare, quotient-connu-3), dec10 (pile, enchaine, benefice),
  decmul (tapis-reste, facture, produit-dec), decadd (ticket, relais/etapes, complete-par), isom (conserve-calcul,
  reco-coord), symetries (centre-repere, axe-repere), agrand (aire-k, plan-inverse), diagr (moy-correction, moy-groupes),
  uvol (doses, vidange), volpave (cubes-boite, niveau-eau), fracrep (compte-entre, plus-grande), ulong (pas, monte-charge),
  fracper (rang-loin), reladd (releves, compte-inverse, trou-rel).
- 54af686 (2) 9e deccomp (classement), prio (prio-cible), aire3 (terrasse) ; 10e repere (quatrieme-sommet),
  rotation (rot90-centre).
- 751d1e2 (3) pow9 (cube-face, carres-consec), fracconv (pct-classe, proportion-pct), fracadd (reste-total).
Chaque commit : pages ref_co, difficulte (DIFF_EXP CH9 et CH10 complétées), suisse (référence régénérée, changement voulu),
vraisemblance, guides, variete_niveaux, robustesse, corrige_valeur, enonces, riche910, revues_eleves, defis9 : vertes.

## Bilan
- 9e : **20 notions** de plus (39 / 49 avec la nuit) ; 10e : **2** (6 / 34 avec la nuit ; rel hors portée : bloc A10a).
- 9e non traitées (10) : decread, decarr, numer, ordgr, valnum, utemps (N3 déjà estimé 2,4–2,5 : le défaut est au N1),
  litelab (2,0), decprob (2,2), fctlec (2,1), ensco (notion de 10e servie en 9e, générateurs de riche_10.js : à décider).
- Sonde (20 tirages par niveau, prudente) : niveau N3 estimé moyen des 20 notions de 9e 1,94 → 2,06 ; niveaux qui
  montent 5 → 7 sur ces 20 ; classe entière : conformes 6 → 5 / 49 (bruit de tirage aux N1–N2), montent 17 → 18 / 49,
  accord N3 17 → 19 %. 10e : 6 / 34 conformes et 19 / 34 inchangés ; repere N3 1,7 → 1,9.
  Comme la nuit : la sonde n'estime « 3 » qu'avec ≥ 4 étapes ou ≥ 12 opérations ; beaucoup de N3 neufs à 3 étapes et
  énoncé moyen restent estimés 2. Le juge est la planche. isom reste bas à la sonde (reco-coord est un choix numéroté).
- must « Je sais… » : 9e 59/59, 10e 82/82 (inchangés, 100 %).

## Poids (plafonds inchangés)
9e : ≈ 1'082 (après defis.js par classe, marge 51 Ko) → **1'097 Ko** gzip, plafond 1'133 : marge **36 Ko** (> 25). 10e : 1'289 → 1'290 Ko,
plafond 1'348 : marge **58 Ko**. Coût ≈ 0,4 Ko gzip par forme neuve.

## Suite complète
124 pages, aucun échec (tools/run_tests.sh, poids ordre compris), après le dernier commit de contenu, build à jour.

## Planche
`~/Projets/5min2maths-presentation/controle/difficulte_9e_n3b_11-12/` : `index.html` (9e, 20 notions : 2 questions par
niveau avant / après, puis « Chaque nouveau N3 », un tirage par forme neuve avec énoncé et réponse, 41 avis OK / À revoir),
`10e.html` (2 notions, 2 formes). Copie dans `~/Dropbox/Projets/5min2maths-presentation/controle/`.

## À décider / reste à faire
1. Les 10 notions de 9e restantes (liste ci-dessus) : leur souci est surtout un N1 trop lourd, hors de ce chantier.
2. ensco en 9e : notion de 10e (riche_10.js) tirée en 9e : la garder au programme de 9e ?
3. 10e : rel (bloc A10a, autre portée), disque, reduire non traités.
4. Seuils de la sonde (N3 à 3 étapes et contexte estimés 2) : question déjà posée la nuit.
