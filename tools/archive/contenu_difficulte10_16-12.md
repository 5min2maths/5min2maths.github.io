# /contenu difficulté 10e — 16.12.2026 (MUST 3, agent/contenu)

Modèles : passes 11e et 9e du même jour (contenu_difficulte11_16-12.md, contenu_difficulte9_16-12.md). Grille :
tools/grille_difficulte.md. Niveau : tools/niveau_910.md. Tout le travail est dans src/riche_10.js (formes servies en 10e
seulement, co:[10]).

## Résultat

- Sonde (tools/difficulte.py CH10, 20 tirages par niveau) : **12/34 → 15/34** conformes. Accord moyen N1 / N2 / N3
  46 / 62 / 27 % → 48 / 66 / 29 % ; niveaux qui montent 20 → 24 ; bonne bande ≥ 50 % : 14 → 17.
  rac, monomes, rel deviennent conformes ; scicalc N3 estimé 2,1 → 2,5, reduire 2,1 → 2,4, carres N2 1,6 → 2,0.
  Restent « à revoir » pour la sonde mais lus et jugés (notes « lu » dans tools/diff_attr.json, toutes d'accord avec la
  règle exécutable) : vol (tente-h), airelat (cyl-tot-h, murs-pots), carres (carre-reste, cube-reste), eqverif
  (param-lin, meme-solution) : énoncés courts, calculs de tête, mais vrais problèmes à 2–4 étapes ; pas tordus pour elle.
- Pas à pas : tirages de 10e servis **sans pas à pas 8,7 % → 5,2 %** (150 graines × 34 notions, après Engine.finalize ;
  1'330 → 796 sur 15'256). L'étape ajoutée fait produire le pas décisif (compter les facteurs négatifs, angle au centre,
  plus grand carré, exposant de 10, coefficient multiplicateur…), jamais la réponse.
- Variété : toutes les notions gardent ≥ 3 formes au N1 et ≥ 4 formes aux N2–N3 (ex. carres 6/7/6, monomes 5/10/4,
  rac 5/8/7, scicalc 6/14/4, vol 5/13/6, airelat 6/11/5, rotation 8/9/6).
- Poids 10e : premier chargement 1'328 → **1'336 Ko gzip** (plafond 1'348, reste 12) ; tous chapitres vus 1'344 → 1'352
  (pas de plafond). Aucun plafond relevé.
- Planche avant / après (11 notions) : ~/Projets/5min2maths-presentation/controle/difficulte_10e_16-12/index.html.

## Ce qui a changé

1. **N3 = N2 (lectures critiques 10e du 14 et du 15.12)** — formes neuves, toutes avec étape « Plan », pièges qui
   donnent la cause de l'erreur, indice propre :
   - carres : N3 = plus grand carré / cube et reste (plants, chaises, photo de classe), terrasse-bordure, cube de volume
     donné ; « cube-dec » (calcul nu) → N2.
   - rac : perimetre-champ (= perimetre-tapis du N2) sort ; N3 = poteaux d'une clôture (côté, périmètre, intervalles),
     champ carré de même aire qu'un rectangle (différence de clôture).
   - monomes : N3 = hauteur d'un pavé en monômes (inverse), petits cubes d'arête 2x ou 3x dans un pavé ; cube-mono (un
     seul produit) → N2.
   - reduire : N3 = différence de deux périmètres, programme de calcul avec « −(x + d) ».
   - scicalc : N3 = globules rouges (L → mm³ puis produit), durée de la lumière jusqu'à Mars / Jupiter / Saturne (en min).
   - sci : « égales » (compter les écritures égales) → N2 seulement ; N3 = conversions km³, dm³, cm³, mm², cm².
   - puiss : « astuce » sort du N3 (lecture ch. 6 : = N2) ; N3 + changement de base (8² · 2^□ = 2^10).
   - vol : cylindre → N2 ; N3 + hauteur d'une tente (prisme couché, inverse). airelat : cyl-lat → N2 ; N3 + hauteur d'un
     cylindre par l'aire totale (π = 3), pots de peinture (deux couches, arrondi supérieur, dimensions décimales pour
     que la réponse ne soit jamais dans l'énoncé).
   - eqverif : N3 = vérification à paramètre, combien de solutions, + paramètre (pour quel a le nombre est-il
     solution ?) et même solution (trouver k).
   - rotation : étoile et rot-mesures sortent du N2 (lecture ch. 13 : = N1 polygone) ; N2 = identifier, sens, éolienne,
     tours, rot90, erreur de sens, centre d'un demi-tour, aiguille inverse.
   - disque N1 : + aire avec π = 3 de tête (pi3-aire, figure) ; N2 commence par périmètre / aire à partir du rayon.
   - rel : « −5³ » (puiss-sans-par, exposant impair) écarté (lecture ch. 1 : ne teste pas −a² / (−a)²).
2. **Pièges qui donnaient la réponse** : rel « Compte les facteurs négatifs : 3 (impair → négatif) » → « leur nombre
   est-il pair ou impair ? » ; produit de signes idem.
3. **« : » cassé en saut de ligne** : partage-dette (« −680 : 4 » → ÷), decimal-petit, messages des formes neuves
   réécrits sans « … = … : » ni « ) : ».
4. **Pas à pas** (QC accepte des étapes préalables, 6e paramètre, dans les deux QC de riche_10.js) : rapporteur,
   hexagone au compas, carré et triangle inscrits, diagonale du carré, sens de rotation, cube-dec, decimal-petit, égales
   (sci et puissances), encadrement et comparaison de racines, racine d'une somme, rangement mixte, signes d'un produit,
   partage de dette, coefficient multiplicateur, méthode %, polygone possible (tester l'angle proposé), identifier,
   erreur de sens, rac-calc.
5. Indices par forme (I(…, {seul: 10})) pour les 17 formes neuves ; tests/difficulte_exp.js CH10 d'après #dump
   (12 notions ; grandmanq : r-aire n'est plus servi au N2, conforme à la décision du 11.12) ; tools/diff_attr.json :
   registre CH10 créé (738 formes pré-remplies), 20 formes neuves lues (source « lu »).

## France / Suisse

tests/france_ref.js régénéré : **0 notion-profil France changée** (aucun texte partagé touché). tests/suisse_ref.js : 14
notions-profils changent, toutes en 10e (airelat, carres, disque, eqverif, monomes, pctvar, puiss, rac, reduire, rel,
rotation, sci, scicalc, vol).

## Tests

Suite complète verte (129 pages) au 2e passage. 1er passage : ref_co « formes de TECH jamais servies » (perimetre-champ,
etoile retirés des listes de techniques ; arc-horloge redevenu servi en regroupant c-rayon | a-rayon | c-diam en un emplacement
du N2 de disque).

## Non traité

- Formes N1 d'une étape restées sans pas à pas (le pas à pas redemanderait la réponse) : litconv (QCM d'interprétation),
  vol base-h / cyl-base-h / formule-vol, pyth N1 (vocabulaire), fracops prio-qcm / carre-simple, racenc rac-entier,
  pctvar affaire, monomes vocab-semblables, rel règle des signes.
- Générateurs partagés (ch11_no2) : écart de température, dénivelé (pas à pas) ; « −5³ » écarté en 10e seulement.
- Graves des lectures hors de cette passe : leçons (G6 : rel, litconv, eq1, probeq, rotation, diagr, tabval, pctvar,
  solides, aire3, vitesse), indices uniques (G3 : echelle, fctlec, diagr, litconv), notions d'années antérieures (valnum,
  litelab, fctlec, diagr, isom, ensco, uvol, solides) ; QCM au N3 de ensco, fctlec, isom (déjà signalés le 15.12).
- polyreg et rotation N3 toujours estimés bas par la sonde (questions courtes de géométrie, sans figure au N3) : non
  repris, à juger sur la planche.
- REF_CO.f (10ES3.02) cite encore « etoile » (plus servi) : sans effet (filtre), à nettoyer au prochain tools/ref_co.py.

## À décider (enseignant)

1. carre-reste / cube-reste au N3 (2 étapes, de tête) : vrais problèmes mais courts. **Recommandé** : garder (la sonde
   les estime 2, la règle exécutable dit 3) ; sinon les descendre au N2 et garder 4 formes au N3.
2. Registre diff_attr CH10 : 362 divergences pré-remplies non lues. **Recommandé** : lecture après l'ouverture, comme
   la 9e.
3. Poids 10e : reste 12 Ko au premier chargement. **Recommandé** : pas d'autre ajout 10e avant la fusion de
   l'allègement /entretien poids.
