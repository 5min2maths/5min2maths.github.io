# /contenu 06.12 — lecteur critique, chapitre 3 de 11e (3D : espace, grandeurs et mesures)

Lecture : `suivi/lectures/2026-12-06.md` (dépôt principal), 10 remarques. Chaque remarque vérifiée dans le code avant correction ;
on resserre plutôt qu'on n'enrichit (aucune Manipule ni forme nouvelle).

| N° | Vérification | Fait |
|---|---|---|
| 1 | Juste (vérifié aussi par le coordinateur) : l'indice général de vol (formule du volume) s'affiche sur l'aire totale, le patron, la conversion | Indices par forme (HINT_VAR.vol, posés dans le paquet 11e de riche_11c.js) : aire totale (airecyl, aireprisme), patron (patron-cyl, patron-cyl-inv), conversion (conv-cap, conv-cap2) |
| 2 | Juste : le Retiens de vol ne parle que du volume | Retiens : aire totale du cylindre 2πr² + 2πrh, exemple r = 2, h = 5 → 28π. Visualise inchangé (pas de nouvelle Manipule) |
| 3 | Juste (coordinateur) : triangle 6-8-10, L = 8 : 192 = volume = aire des 3 rectangles | Si les deux valeurs coïncident : « il manque les deux bases (ou c'est le volume…) » ; piège nouveau « il manque les deux bases » (aire latérale seule) |
| 4 | Juste : les messages donnent l'opération finale | volmanq (pavé, cylindre, piscine, cylindre en litres) : « Tu as divisé par … : dans la formule du volume, par quoi multiplie-t-on h ? » ; isoler r : « Tu as isolé r² (r³), pas r. » |
| 5 | Juste pour 3 formes sur 4 | Retirées du niveau 3 : volcone ×k direct (arête × 2 → volume × 8 ; reste ×k³ inverse), volmanq piscine (= pavé du niveau 1), airepyr « lath » (c = 6, h = 4 = la leçon ; « arête » gardée). repere3d-3-1 (milieu de [OF]) **gardée** : seule forme de milieu au niveau 3, la retirer ferait tomber le niveau à 2 techniques ; il faudrait une forme nouvelle (milieu de [EG]) : à décider |
| 6 | Juste : 4πr² absent de la leçon de volcone | Retiens : aire de la sphère 4πr² ; exemple apothème 17, demi-côté 8 → hauteur 15 |
| 7 | Juste | Un exemple de plus dans chaque Retiens : airepyr (arête 13, demi-côté 5 → 12), volcomp (1 000 − 90π ≈ 717), volmanq (9πr² = 300 → r = √(300 : 9π) ≈ 3,3), repere3d (milieu = moyenne des coordonnées) |
| 8 | Juste | Corrigé du cornet : 30π / 48π · 100 (et non 90 / 144) ; étape « Hauteur de la boîte (donnée) » supprimée quand la hauteur est donnée ; étape « Numéro de la bonne réponse ? » supprimée après une étape de méthode (choix du chapitre 3D) |
| 9 | 2,387 : juste (deux pièges égaux au dixième, le premier gagnait). « 7 » → « chiffres bons » : juste (7 ≈ 717 / 100 à 0,6 près). « 7 est un des nombres de départ » (volcomp-1-2) : **le message est vrai** (7 m est une donnée de l'énoncé de la maison) ; la correction du 05.12 ne visait que les numéros de choix et les comptages, d'où sa présence | expr.js : le piège le plus proche de la réponse gagne ; « chiffres bons » avec une tolérance décalée avec la virgule. Message « nombres de départ » laissé (juste ici) |
| 10 | Juste : S et M non définis | Énoncé : « S est le sommet, O le centre de la base et M le milieu de [AB] » (figure inchangée) |

## Tests rouges de master (demande du coordinateur, faits avant le ch. 3)

- Fusion de master 0dbfab7 (grades_annee).
- ref_co : sci niveau 3 avait perdu la technique « écrire en notation scientifique » le 05.12 (renorm-petit remplacé par conv-renorm) :
  renorm-petit rétabli à côté de conv-renorm (vraie forme de niveau 3 : facteur < 1, l'exposant diminue). pythrec niveau 3 :
  repereRect(true) (repere-rect2) ajoutée et rendue vraiment de niveau 3 (coordonnées demi-entières, carrés de décimaux ;
  le 05.12 elle avait été retirée car identique au niveau 2) : 3 techniques, forme de TECH servie ; test questions#pyth11 adapté.
- recalcul_frl : l'énoncé « versements » (src/fr_lycee.js) a « 5 % : 120 € » ; la regex de l'oracle n'acceptait pas le « : »
  (37 non reconnus) ; le désaccord venait du même énoncé. Vert après correction.

## Tests et poids

- Après tout : ref_co, recalcul_frl, grades_annee, france, poids verts ; 13mp 1469 → 1470 (même cause que 12 / 13 / fr9), plafond +1.

- `--rapide` (38 pages) : rouges hors de ce travail, déjà rouges sur master : recalcul_frl (suitesomme-3 « versements » non reconnu,
  1 désaccord), ref_co (sci et pythrec : 2 techniques au niveau 3, repere-rect2 jamais servie ; en échec la nuit dernière).
  ref_co volcone / volmanq (TECH jamais servies après le retrait du n° 5) : corrigé (TECH à jour).
- Poids : les exemples ajoutés aux Retiens sont chargés dès la 1re Collège : 1re Collège 1534 → 1535, 2e Collège 1603 → 1604,
  3e France 1730 → 1731 : plafonds relevés de 1 Ko (signalé).

## Après-midi : n° 5, option (b) de l'enseignant (repere3d)

- Forme nouvelle de niveau 3 `extremite` (src/riche_11c.js, morceau 11o, 11e seule ; aides exportées par src/ch11_rep3d.js : REP3D) :
  K centre d'une face (dessus, avant ou droite : moyennes, souvent des demis), P sur l'arête [OA], [OC] ou [OD] à t de O,
  Q tel que K soit le milieu de [PQ] : Q = 2K − P, hors du pavé, trois coordonnées non nulles. Figure (K, P, segment [PK]),
  indice propre, pas à pas en 3 étapes, 4 pièges (K, K + P, 2K, milieu de [PK]) vérifiés distincts de la réponse.
- Retiré du niveau 3 : le centre du pavé (milieu de [OF], trop facile), qui reste au niveau 2. Niveau 3 : pyramide-sommet,
  extremite, diagonale, diag-face (3 techniques ; TECH « milieux » + extremite, libellé du niveau 3 complété).
- Retiens : exemple « K milieu de [PQ] : Q = 2K − P ».
- Test permanent : tests/trous.html (réponse recalculée depuis le corrigé, pièges ≠ réponse, ≥ 3 pièges, K sur la figure,
  pas de coordonnée nulle, centre absent du niveau 3).
- Poids : 11e 1431 → 1432, 1re 1536 → 1537 (forme en 11o, exemple du Retiens chargé dès la 1re) : plafonds +1, signalé
  (déplacer la forme dans 11o a évité 14 et 15).
