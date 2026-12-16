# /contenu difficulté 9e — 16.12.2026 (MUST 3, agent/contenu)

Modèle : passe 11e du même jour (contenu_difficulte11_16-12.md). Grille : tools/grille_difficulte.md. Niveau : tools/niveau_910.md.

## Résultat

- Sonde (tools/difficulte.py CH9, 20 tirages par niveau) : **10/49 sur master (11/49 au départ de la branche) → 12/49**.
  prio devient conforme ; ordgr, decarr, decread, pow9 : N3 refaits (vrais problèmes), mais la sonde les estime encore ≈ 2
  (énoncés courts, calculs de tête) : lus et jugés N3, pas tordus pour elle (notes « lu » dans diff_attr.json).
- Pas à pas : tirages de 9e servis **sans pas à pas 11,6 % → 8,7 %** (150 graines, après Engine.finalize).
  ulong 19 → 0 %, uaire 22 → 0 %, fracsimp 21 → 0 %, decarr 6 → 0 %, dec10 2 → 0 %, prop 24 → 0 %, fracrep 14 → 6 %,
  angtri 31 → 17 %. Règle tenue : l'étape ajoutée fait produire le pas décisif (compter, convertir, tester une
  proposition), jamais la réponse.
- Poids 9e : premier chargement 1'125 → 1'133 Ko gzip (plafond 1'138, reste 5) ; tous chapitres vus 1'136 → 1'144 Ko
  (pas de plafond « tous chapitres vus » pour la 9e). Aucun plafond relevé.
- Planche avant / après (11 notions) : ~/Projets/5min2maths-presentation/controle/difficulte_9e_16-12/index.html.

## Ce qui a changé (src/riche_9.js sauf mention)

1. **N3 = N2 (lecture critique 9e ch. 1 du 16.12)** : N3 recomposés.
   - pow9 : N1 = racine, puissance entière, carré-cube, exposant ; N3 = cube-face, carrés consécutifs (sans l'étape en
     double), exposant d'un produit (« 5 · 2^? = 160 » ou bactéries), pliage d'une feuille.
   - decadd : « regrouper » (calcul nu) sort du N3.
   - ordgr : N3 = partage/quotient, virgule à placer, camion à charger, imprimante (nouveaux).
   - decarr : N3 = plus petit nombre qui s'arrondit à…, longueur maximale d'un total arrondi, prix arrondi à 5 centimes,
     double arrondi (le piège) ; anciens calculs nus → N1/N2.
   - decmul : N3 = tapis, facture, grammes, coût d'une terrasse ; produit-dec → N2.
   - decdiv : N3 = ruban, comparer des prix, quotient connu, autonomie d'un réservoir (« L aux 100 km »).
   - prio : prio-cible (QCM) → N2 ; N3 = 6 calculs longs (sans relatifs, hors programme 9e) + sortie de classe (problème
     avec étape « plan »).
   - deccomp : somme-compare et droite (N2) hors du N3. decread : N3 = devinette, nombre qui manque, cartes chiffres.
   - fracrep : plus-grande → N2. prop : la reconnaissance (QCM) sort du N3, remplacée par « taxi non proportionnel »
     (prix au km, prise en charge, piège = règle de trois).
2. **« 30,4 » ou « 30,40 »** (src/expr.js) : nouvelle option spec.zeros (decarr au centième, au dixième…) : la valeur
   juste avec trop peu de décimales reçoit le statut « form » (redemandée, pas comptée fausse) avec « au centième, on
   écrit deux chiffres après la virgule, même si c'est un 0 : 30,40 » ; la solution affiche 30,40. Fondement : le
   Retiens du chapitre (4,996 ≈ 5,00) et la convention scolaire d'écrire les chiffres jusqu'au rang demandé.
3. **Messages** : pièges qui donnaient la réponse réécrits (decEgaux, plusGr4, pow9 comparer, fdCompare, decmul produit
   connu, decdiv quotient connu, touches) ; messages génériques remplacés par la cause de l'erreur ; decadd
   enchaînement (src/ch10_no.js) : le pas à pas suit l'indice (« ce qu'on enlève en tout ») ; ordgr arrondir.
4. **« < » et « : » cassés en saut de ligne** : Retiens dec10 (src/act_9a.js), leçons dec10 et decdiv, tradexpr
   (src/gen3.js) en ÷ / \div ; messages des formes neuves sans « formule : ».
5. **Pas à pas** : QC accepte des étapes préalables (6e paramètre) ; ajoutées à typeTri, signe (dec10), fdQcm, fdIntrus,
   drLettre, decEgaux, cmpLong, aireQcm, volQcm, intrus, triCotes, memeNum, irrQcm, egalesF, plusGr4, arrDiz1, touches,
   prioCible, propReco (« teste une proposition : si l'une double, l'autre double-t-elle ? » sur une proposition qui
   n'est pas la réponse).
6. **Contractions** : agrand plan-inverse « de le salon » → « du salon ». Balayage de 250 graines × 3 niveaux × 49
   notions sur tous les textes servis (énoncé, solution, indice, pas à pas, pièges) : plus aucun « de le / à le /
   de les / à les ».
7. Divers : « Prix du fromage », pronom du piège d'épargne, « Combien paiera-t-elle » (decprob), piège pow9 neutre
   (src/variantes.js).
8. Indices par forme (I()) pour toutes les formes neuves ; REF9 régénéré (tools/ref_co.py, FORMES9 ; REF10 resynchronisé
   au passage : « a-en-pi » manquait) ; tests/difficulte_exp.js CH9 d'après #dump (13 notions) ; tools/diff_attr.json :
   registre CH9 créé (782 formes, pré-remplies), 7 formes neuves lues (source « lu », notes).

## France

tests/france_ref.js régénéré : 16 notions-profils changent (decadd, pow9, ordgr), **uniquement** par les trois textes
partagés (ch10_no.js : piège ordgr arrondir, pas à pas et piège decadd enchaînement ; variantes.js : piège pow9 neutre).
Vérifié en remettant ces deux fichiers d'origine : 0 notion France changée. Aucune forme de 9e servie en France.
tests/suisse_ref.js régénéré : notions de 9e retouchées en 9e ; en 10e–4e Collège et MP, seulement decadd, ordgr, pow9 (mêmes
textes partagés).

## Tests

1er passage de la suite : barres obliques perdues (taxi), dizaine-centaine plus servie (→ N2), indice prix-arr qui citait
« 0,05 » (→ « 5 centimes »), références suisse / France : corrigés. chapitre_classe (11e calcul littéral) : échec déjà
corrigé sur master (89cd1ccf, test aligné sur ownCH), étranger à cette passe.

## Non traité

- angtri N2 (axes, possible, parallélogramme) et equi-perim N1 sans pas à pas : questions d'une étape (le pas à pas
  redemanderait la réponse).
- numer (« 1 millièmes », nombres sans origine), indice générique sur 22 notions (poids : 5 Ko de marge), autres
  chapitres de 9e que le ch. 1 de la lecture critique.
- decadd N3 « Complète : … » et decdiv « quotient connu » restent des calculs sans contexte (mais à trou / inverses).

## À décider (enseignant)

1. « 30,40 » exigé en douceur (redemandé, jamais compté faux) : **recommandé** de garder ; sinon accepter 30,4 sans
   remarque (une ligne à retirer dans expr.js).
2. Registre diff_attr CH9 : 310 divergences pré-remplies non lues ; la 9e n'est pas dans le --controle de la suite.
   **Recommandé** : une passe de lecture 9e après l'ouverture, pas avant.
3. Poids 9e : reste 5 Ko au premier chargement ; « tous chapitres vus » 9e non plafonné (1'144 Ko). **Recommandé** :
   laisser /entretien poids (allègement du 16.12, −10 à −33 Ko) être fusionné avant toute nouvelle passe 9e.
