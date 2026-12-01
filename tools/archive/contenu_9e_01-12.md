# /contenu — 01.12 f (branche `agent/contenu`, seul agent) : 9e chapitres 1 à 12 « prêts pour le test »

Même standard que la 10e (rapports `contenu_10e_*_01-12.md`) : une entrée VARX par niveau réservée à la 9e (`f.co = [9]`,
`f.only`, `f.d9`), posée à la FIN de `src/riche_9.js` (morceau « // @paquet 9s » déjà présent : 9e seule, aucun fichier ni
paquet nouveau, build.py inchangé) ; TECH et COMPS de 9e par accesseurs (profil 9e seulement) ; niveaux = difficulté
(1 = automatismes de 9e, 2 = enchaînement, 3 = niveau de l'épreuve), au moins 3 techniques et 4 formes par niveau ; formes
existantes reprises par leur ctx (`old`) ou, sans étiquette, reconnues à leur énoncé (`B`, `Bf`) et étiquetées pour la 9e.
Les formes hors programme de 9e restent hors des niveaux de 9e (relatifs × et :, fractions négatives, × de fractions,
pyramide, disque, rotations et composées, réduction d'expressions : 10e).

Modèles (données ; aucune donnée d'élève, aucun fichier de notes ouvert ; fichiers de résultats et récitations nominatives des
dossiers de collègues non ouverts) : épreuve et récitations de 9e d'un collègue (`Collegues/…/9eme/Chap 1 Décimaux` :
place la virgule, écritures d'un même nombre en millièmes, arrondis pièges 9,501 / 0,06 / 105,11, par défaut / par excès,
· ou : par 0,1, divisions posées 5,95 : 3,5 et 0,735 : 0,35, 61 · 130 = 7930, 8 : 2 : 4 + 2² · 5, (4 + 2³)², (58 − 2 · 3³)² · 4 − 2⁶,
liste de courses, bateau chargé, bandes dessinées, bonshommes de neige ; `Chap 2 Unités` : intrus, trajet en tram en min et s,
vigneron et caisses, camion chargé) ; épreuves de 9R2 d'un autre collègue (Elena et les tours de stade, encadrer 34,72,
2 · 1000 + 4 · 100 + 3 + 2 · 0,1 + 7 · 0,01, récitation d'arithmétique : diviseurs, nombres premiers, PGDC / PPMC) ;
`tools/niveau_910.md` (étalons E9-x-y), MER 9e.

## Commits
| commit | contenu |
|---|---|
| e3d79e0 | 9e ch. 1 à 12 (`src/riche_9.js`, `src/engine.js` UP9 vidé, `tools/ref_co.py` LIENS9 / FORMES9, `tests/ref_co.js` chapPret 9e) |
| (suivant) | « × » → « · » (vraisemblance), registre de niveau, plafond de poids 9e, ETAT, ce rapport |

## Par chapitre (formes NOUVELLES ; toutes réservées à la 9e)
1. **Décimaux** (12 notions) — prio : de gauche à droite (48 : 4 : 2, a : b · c), calculatrice (ce qui s'affiche ; fraction tapée
   sans parenthèses), longues expressions, puissances de l'épreuve ; decread : placer la virgule, décomposition en produits,
   fraction décimale, millièmes ; deccomp : droite graduée (figure, point A), quatre écritures d'un même nombre, somme puis
   comparaison ; decarr : par défaut / par excès, encadrer à la dizaine, arrondis pièges ; ordgr : placer la virgule par un ordre
   de grandeur ; decadd : regrouper astucieusement, tableau d'écarts (bonshommes de neige, bougies) ; dec10 : retrouver le signe
   (· ou :) ; decmul : produit connu ; decdiv : division posée de l'épreuve, quotient connu ; decprob : liste de courses, bateau,
   bandes dessinées, tours de stade ; pow9 : a · 10ⁿ + b · 10ᵐ, 0,1ⁿ, exposant manquant, 2⁵ ou 5², cube d'un décimal ;
   tradexpr : vocabulaire des opérations (QCM), somme et différence de deux nombres, choisir l'expression d'un énoncé (QCM).
2. **Unités** — intrus (longueurs, masses, aires, capacités), camion chargé (t, kg, g), terrain en ares / hectares, carrelage,
   somme de capacités en cL, vigneron et caisses, trajet en min et s → s.
3. **Géométrie du plan** — angles aigus du triangle rectangle, isocèle « sommet = base + d », nature d'un triangle (QCM),
   bissectrice (d'un angle, de deux angles adjacents), propriétés des quadrilatères (QCM), côté d'un parallélogramme.
4. **Arithmétique** — diviseurs communs, bouquets (PGDC puis partage), lequel est premier (QCM).
5. **Aires et périmètres** (sans disque : 10e) — piquets d'un enclos, cadre d'une photo, du rectangle (aire) au périmètre, figure
   en L avec figure (aire ou périmètre), boîte sans couvercle.
6. **Relatifs** (addition, soustraction) — valeur absolue, distance dans un repère, écriture simplifiée, sommes de décimaux relatifs.
7. **3D** (cube, pavé, prisme ; pas de pyramide) — prisme : problème inverse (arêtes → faces…), fil restant après une armature.
8. **Fractions dans Q⁺** — approximation au dixième / centième, fractions égales (QCM), pourcentage d'une quantité.
9. **Proportionnalité** — situation proportionnelle ou non (QCM), tableau à corriger, périmètre agrandi, angle conservé.
10. **Calcul littéral** (substitution de naturels et de décimaux, élaboration ; sans réduction) — programmes de calcul, expressions
    à deux lettres, comparer trois expressions.
11. **Transformations** (symétries, translation ; pas de rotation ni de composée) — translation donnée par un point et son image.
12. **Diagrammes** — diagramme en colonnes dessiné (écart, total, moyenne lus), note à obtenir pour une moyenne.

## Engine et référentiel
- `src/engine.js` : UP9 vidé (decread, deccomp, perim, aire1, solides, quadri ont leurs niveaux de 9e ; le niveau 1 « primaire » de
  ces générateurs n'est plus servi en 9e). Rien d'autre dans le code commun.
- `tools/ref_co.py` : LIENS9 / FORMES9 écrits dans `src/riche_9.js` (bloc REF9, paquet 9s) et non dans `src/ref_co.js` (paquet
  « cos », chargé aussi en 10e et 11e). Rattachées en plus : 9NO1.04 (droite graduée), 9NO2.01 (vocabulaire), 9NO2.08 (calculatrice),
  9ES1.04 (bissectrice), 9ES3.01 (triangles particuliers), 9FA2.01 (conventions). 9NO1.01 sans numer (systèmes de numération : 10e).
  9e : 61 compétences sur 75 avec questions ; 14 « travaillées en classe » (constructions, développement et perspective, 9NO6.01,
  9DO1.02 réaliser un diagramme).
- `tests/ref_co.js` : chapPret 9e ch. 1 à 12 (compétences rattachées, une question de 9e par compétence au test complet, ≥ 3
  techniques et ≥ 4 formes par niveau, toute forme servie a sa technique, toute forme de TECH est servie) : vert.
- `tools/niveau.json` : 46 notions de 9e « au niveau (01.12 f) ».

## Tests
- Sondes non commitées (`tests/_cv9.html`, `tests/_c9a.html`, `tests/_d9.html`, `tests/_codes9.html`, `tests/_cap_c9.html`) :
  profil 9e, 46 notions × 3 niveaux : réponse dans le corrigé (`tests/corrige_valeur.js`), dernière étape = réponse, pièges ≠
  réponse, zone rouge (TeX hors formule, signes collés) sur 8'280 questions : 0 écart (contre-épreuve 1'323 / 1'328) ; AnsShow
  sur 13'800 réponses et étapes : 0 écart ; techniques (≥ 3) et formes (≥ 4) par niveau, formes de TECH toutes servies.
- Suite : corrige_valeur (ch, defis, fr, frl, rouge&n=4), questions#section=qcm, parcours#section=niv10, nickel10_ch7 / ch8 / ch9,
  exemples30, defis9, primaire, riche910, chapitre_classe, enonces, vraisemblance_soir (« × » corrigé : `\cdot` et « cm sur »),
  ref_co (chapPret 9e ch. 1 à 12 + 10e + 11e), poids, `tools/poids.py ordre`, `tools/test_nom.py` : verts.
- Poids : 9e 1405 → 1443 Ko gzip (+38 Ko, paquet 9s seul) : plafond relevé de ce montant (`tests/poids.html`, mesure en
  commentaire) ; 10e, 11e, 4e FR et nouvel élève inchangés.
- `tests/eleves.html` (hors suite rapide) : déjà rouge sur master (9e « difficulté » 27 % de réussite au 1er essai, seuil 35 %) ;
  sur la branche, graine 7 : 30 % et un second échec, « élève en difficulté : 15 séances sans aucune réussite sur 42 » (seuil
  15 %) ; graines 3 / 11 / 19 : 31 / 26 / 26 % (master 37 / 32 / 27 %), sans le second échec. Les niveaux 1 de 9e ne sont plus
  le niveau 2 d'avant (UP9) mais les vrais automatismes de 9e : le profil simulé « en difficulté » (−280) réussit un peu moins.
  Voir À décider 7.

## À décider (enseignant)
1. **Numération (numer)** : reste au catalogue de 9e (perco.js) mais n'est plus rattachée à 9NO1.01 (binaire, romain, égyptien :
   MER 10e). La retirer du ch. 1 de 9e ?
2. **isom en 9e** : sans rotations ni composées, ses trois niveaux tournent sur les mêmes formes (reconnaître, axe / centre,
   image) : pas de vraie progression de difficulté. Garder isom en 9e ou ne garder que symetries ?
3. **fctlec en 9e** (ch. 12) : lectures de graphiques gardées pour 9DO1.01 ; ses formes « proportionnel ou affine » (10e) restent
   dans le catalogue de 9e (pas de niveaux de 9e). À retirer de la 9e ?
4. **Diagramme circulaire** : seule la lecture (« un secteur de 90° représente… ») est servie ; le calcul de l'angle d'un secteur
   (construction) reste en 10e.
5. **Camion chargé** (t, kg, g) : réponse à 4 décimales (7,3474 t), comme la récitation ; à simplifier ?
6. **ensco** (ensembles de nombres, ch. 8 de 9e) : inchangé, sans niveaux de 9e (ℤ, ℚ… ressemblent au ch. 6 de 10e).

7. **Élèves en difficulté en 9e** (simulation) : −1 à −6 points de réussite au 1er essai pour le profil « en difficulté »
   (seuil déjà manqué sur master). Décision en attente du 01.12 (zone utile de la 9e : borne 35 % ou profil −200 ; rappels de
   primaire dès underFloor) ; attendre les données de la classe pilote avant de régler le moteur.

## Reste
- Planches à regarder (formes nouvelles, 360 px) : `~/Projets/5min2maths-presentation/controle/{decimaux,unites,geometrie,arithmetique,aires_3d,relatifs,fractions,proportionnalite_litteral,transformations_diagrammes}_9e/index.html`.
- Défis (niveau 4) de 9e non revus (`src/defis_9.js`) ; ensco, numer, fctlec sans niveaux de 9e (À décider 1, 3, 6).
