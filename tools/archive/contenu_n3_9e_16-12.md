# /contenu vrais N3 9e — 16.12.2026 nuit (MUST 3, agent/contenu2)

Méthode : celle de la passe 9e du même jour (contenu_difficulte9_16-12.md). Grille : tools/grille_difficulte.md.
Niveau : tools/niveau_910.md (9e ; fracper : tiers et neuvièmes seulement). Critère : MUST 3, « ≥ 3 vrais N3 par notion »
(déclarés N3 ET classés N3 par la règle exécutable, registre tools/diff_attr.json, tools/must.py).

## Résultat

- **MUST 3, 9e : vrais N3 37/49 → 49/49 notions.** Par notion (avant → après) : agrand 2 → 3, aire1 2 → 3, aire3 2 → 6,
  fctlec 0 → 3, fracconv 2 → 3, fracper 1 → 3, fracsimp 1 → 3, isom 1 → 3, multdiv 1 → 3, premiers 2 → 3, solides 2 → 3,
  tradexpr 1 → 3 (4 formes au N3 partout : tests/ref_co.html exige ≥ 4 formes aux N2–N3).
  prio (remarque de l'enseignant, ci-dessous) : 4 vrais N3, tous des problèmes.
- Sonde CH9 (alerte seulement, rien tordu pour elle) : **12 → 13 notions conformes**, niveaux qui montent 22 → 26 / 49.
  tradexpr devient conforme ; « N3 souvent estimé 1 » disparaît pour solides, isom, fracper, premiers, tradexpr.
  N3 estimé (moyenne) : tradexpr 1,6 → 2,5 ; premiers 1,6 → 1,9 ; multdiv 1,9 → 2,1 ; isom 1,6 → 1,9 ; aire1 2,0 → 2,2.
- **Poids 9e, premier chargement : 1'132,96 → 1'138,48 Ko gzip** (plafond 1'138, arrondi : passe ; reste ≈ 0,02 Ko, indices
  fusionnés par H() et textes resserrés pour tenir). Aucun plafond relevé. 9e : paquet 9s (riche_9.js) ; 11e : riche_11c.js (fctlec),
  quelques octets.
- Planche avant / après (12 notions, 2 questions par niveau) + annexe « toutes les formes servies au N3 » (58 formes, vrais N3 en
  vert, neuves et sans figure marquées) : ~/Projets/5min2maths-presentation/controle/n3_9e_16-12/index.html.

## Remarques de l'enseignant (16.12 soir), traitées

- **prio-3-83d6f8** (« 30 − (5 − 3)² au N3 : pas niv 3 même en 9e ! ») : tous les calculs nus de prio sortis du N3 (→ N2 :
  carre-pos, crochet, crochet3, barre, longue, puiss-dec, puiss-epreuve, quotient-carre…). N3 = problèmes seulement :
  sortie-classe + 3 neufs avec plan « Quel calcul en une ligne ? » (expressions mélangées) : **cinema** (places adulte / enfant,
  réduction de groupe), **partage-gateau** (parts restantes partagées), **rendu-monnaie** (achats puis monnaie rendue). Pièges
  qui nomment l'erreur de priorité. Formes : N1 12, N2 15, N3 4.
- **fctlec-2-e0o18e** (11e, « pré-images lues au N2 : niv 1 plutôt, question directe avec graphe ») : antecedents-lus passe au N1
  (src/riche_11c.js, antLu1 : pas à pas en 2 étapes, test N1 automatisme ok). N2 = lectures en deux temps (nb-antecedents,
  eq-k-lue, situation-lecture, type-tableau), N3 = problèmes (inchangé). Formes : N1 5, N2 4, N3 4. Même défaut ailleurs en 9e
  fctlec : les lectures directes y étaient déjà au N1.

## Ce qui a changé (src/riche_9.js, bloc « 16.12 nuit »)

16 formes neuves (+ 3 en prio, ci-dessus), toutes avec une 1re étape « Plan ? » (3 propositions mélangées, P1 = PL9), un pas à pas où l'élève produit
le pas décisif, des pièges qui nomment la cause, un indice propre (I()) :

| Notion | Forme | Exemple (tirage réel) |
|---|---|---|
| agrand | perim-inverse | Rectangle 8 cm × 4 cm agrandi ; périmètre agrandi 60 cm. Longueur ? (coefficient par les périmètres, inverse) |
| aire1 | rect-aire-long (réécrite) | Potager de 8,75 m², largeur 2,5 m, bordure sauf une entrée de 1 m. Longueur de bordure ? |
| fracconv | pct-inverse | Les 5/8 des élèves font du sport en club ; 40 % d'entre eux jouent au football, soit 60 élèves. Élèves du collège ? |
| fracper | ruban-per | Câble de 42 m en 9 morceaux, arrondis au cm par Tom (4,666… → 4,67). Combien de cm manquera-t-il au dernier ? |
| fracsimp | denom-2ch | Combien de fractions égales à 18/42 ont un dénominateur à deux chiffres ? (simplifier d'abord : 3/7) |
| fracsimp | reste-frac | Collège de 240 élèves, 140 en bus, 60 à vélo : fraction (irréductible) à pied, dénominateur ? |
| isom | sym-rect | Rectangle ABCD (AB = 8, BC = 4) et son image par la symétrie d'axe (BC) : périmètre du nouveau rectangle ? (croquis) |
| multdiv | rangees | 96 salades en rangées égales, au moins 4 rangées et 4 salades par rangée : combien de nombres de rangées ? |
| multdiv | mult-sauf | Maisons 1 à 280 : journal aux multiples de 4 sauf multiples de 6. Combien ? (piège : produit au lieu du PPMC) |
| premiers | ages-produit | Trois enfants d'âges différents (> 1 an), produit 110. Somme des âges ? |
| solides | prisme-fil | Fil de 2 m, armature d'un prisme à base pentagonale régulière (7 cm), hauteur 9 cm. Reste ? (sans figure) |
| tradexpr | phrase-inverse | « Le quotient de la différence entre ce nombre et 4 par 2 vaut 9. » Le nombre ? (deux tournures) |
| tradexpr | phrase-quotient | Variante de phrase-inverse (« le quotient de … par … »), 4e forme du N3 |
| fracconv | pct-inverse2 | pct-inverse, ordre des deux fractions inversé, 4e forme du N3 |
| isom | conserve-angle-calc | Angle de l'image à calculer (variante angle de conserve-calcul), 4e forme du N3 |
| tradexpr | deux-phrases | « le carré de la somme de 6 et 7 » / « la somme des carrés de 6 et 7 » : écart ? (ou double/triple de la somme) |

Recompositions (formes existantes) :
- **Géométrie N3 sans figure (grille : croquis)** : aire3 (cadre, L-perim, facade, pelouse-bassin, chemin) et isom « axe »
  servis au N3 sans figure (wrapper sf) ; « Cette figure est… » → « Une plaque a la forme d'… » ; isom axe : « Par une
  symétrie…, le point A… » et réponses 0 / ±1 écartées. **Pas à pas mâché corrigé** : cadre (« L'intérieur mesure 7 cm sur
  5 cm ») et chemin (« le grand rectangle mesure 11 m sur 11 m ») ne donnent plus les dimensions ; jardin « 9 m sur 9 m »
  (carré appelé rectangle) écarté.
- **QCM et formes d'une étape sortis du N3 (→ N2)** : isom reco-coord, axes-centre-qc / centre-lettres-6 ; premiers
  lequel-premier ; solides patrons (QCM sur figure) ; fracper compare-per ; fracsimp egales ; tradexpr choisir-expr,
  carre-somme / somme-carres, carre-diff / diff-carre / moitie-carre ; fracconv pct-de (N2), f2p et per1 (déjà au N2) ;
  fctlec taux-moyen (deux lectures + une division = N2).
- **Niveau 9e** : fracper per-qcm (1/11, 0,0909…) retiré de la 9e (formes, TECH et FORMES9) et per-entier (0,1818… → /99) sorti
  du N3 : périodes de deux chiffres = 10e LS (tools/niveau_910.md).
- Registre tools/diff_attr.json (lignes CH9 seulement) : 13 formes neuves + 14 existantes lues (source « lu », note
  « 16.12 nuit N3 9e »), par_niv pour les formes servies avec figure au N2 (cadre, L-perim, facade, axe) ou au N1 (pelouse-bassin).
- tools/ref_co.py (FORMES9) : phrase-inverse, phrase-quotient, deux-phrases → 9NO3.03 ; ruban-per → 9NO6.05 ; cinema,
  partage-gateau, rendu-monnaie → 9NO3.02 ; per-qcm retiré de 9NO6.06 ; REF9 régénéré. isom sym-rect : « × » remplacé par « sur ».
- tests/difficulte_exp.js (#dump : CH9 12 notions dont prio, CH11 fctlec), tests/suisse_ref.js régénéré (notions de 9e en 9e
  et 11college|fctlec seulement). tools/france_ref.py --voir : 0 notion France changée.

## Lectures à signaler (registre)

- **fctlec** : les trois N3 (tarif-lu, coef-inverse, variation-totale) gardent leur graphique ; lus « données à chercher »
  (graphique = tableau à lire), comme le dit la grille « Fonctions et graphiques » (N3 : résoudre un problème avec le graphique
  sans qu'on dise comment). La règle « figure → jamais N3 » vise la géométrie (tout sur la figure). Voir À décider 1.
- Formes lues N3 avec deux étapes seulement (la règle les classe N3 par « inverse » ou « à chercher + à trouver ») :
  pct-inverse, per-note, reste-frac, sym-rect, axe, conserve-calcul, phrase-inverse, facade, pelouse-bassin.

## Non traité

- Formes encore déclarées N3 que la règle classe N2 (laissées, hors du critère) : agrand segment, reduit, perim-k ; aire1
  tri-unites (avec figure) ; fracper dix-x, neuf-periode, somme-per, partage ; fracsimp irr-3ch, dec-frac, simp-contexte ;
  multdiv nb-div-grand, communs, compte-commun ; premiers nb-distincts, recompose ; solides prisme-sommets, prisme-inverse,
  fil-pave (figure). Une passe « N3 propres » les sortirait au N2 (coût de poids quasi nul), mais il faut ≥ 3 formes par niveau.
- Pas d'étape « Plan » pour les N3 anciens (aire3 terrasse, chemin, cadre…, isom axe, conserve-calcul) : options à écrire forme par
  forme (poids).
- ruban-per : 3 réponses possibles (2, 3 ou 4 cm) ; rangees : 4 (6 à 12). Contextes variés, mais réponse devinable à la longue.
- per-entier (période de deux chiffres) reste servi aux N1–N2 de 9e (hors de cette passe).
- prio : les calculs nus restés aux N1–N2 ont des attributs pré-remplis qui les classent N3 (3 opérations) : divergence sans effet
  sur le MUST, à lire avec la passe « N3 propres ».

## À décider (enseignant)

1. **Graphiques au N3 de fctlec** comptés « données à chercher » (pas « tout sur la figure ») : **recommandé** de garder
   (grille Fonctions, N3 = problème avec le graphique) ; sinon fctlec retombe à 0 vrai N3 et il faudrait des N3 sans graphique
   (tableau de valeurs dans le texte), ≈ 1 Ko.
2. **Poids 9e** : il ne reste rien au premier chargement (1'138,48 / 1'138, arrondi). La prochaine passe 9e, ou tout ajout au code
   commun, dépassera. **Recommandé** : décider avant la publication du 18.12 l'allègement proposé par /entretien (retirer les
   définitions écrasées dans src/, ≈ 25–60 Ko gzip par classe) plutôt que relever le plafond.
3. Passe « N3 propres » 9e (sortir au N2 les formes listées sous « Non traité ») : **recommandé** après l'ouverture, avec la
   lecture des 294 divergences pré-remplies du registre CH9.
