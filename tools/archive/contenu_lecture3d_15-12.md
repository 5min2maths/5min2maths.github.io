# /contenu — lecture critique 11e ch. 3 (3D), suite du 15.12 (branche agent/contenu)

Lecture : `suivi/lectures/2026-12-15.md`. Les n° 1, 2, 5, 7 et une partie du n° 10 étaient faits le matin
(`tools/archive/contenu_correctifs_15-12.md`). Contrôle : `tests/enonces.html#section=lecture_11_3d` (un contrôle par point).

## Fait

- **n° 3 (repere3d, progression inversée)** : milieu d'une arête au N1 (arête de longueur paire : milieu entier, une coordonnée
  change), centre d'une face au N2 ; « OF à partir de F » (formule du Retiens) descendu au N2 (avec sa figure). N3 neuf
  `diag-volume` : pavé posé à l'origine, base a × b et volume donnés, distance OF (la hauteur se tire d'abord du volume ;
  quadruplets entiers, plan au 1er pas, pièges hauteur / diagonale de la base / OF² / somme). N3 = extremite, diag-volume,
  cote-inverse, dist-centre (4 formes) ; N2 = 5 formes.
- **n° 4 (volmanq, N2 plus dur que le N3)** : l'entonnoir (÷ 2, × 3, ÷ r²) passe au N2 ; N3 neuf `verre-cone` : verre conique de
  diamètre imposé qui doit contenir C cL (conversion cL → cm³, rayon, facteur 3, hauteur au dixième, 5 à 15 cm). N3 = 4 formes.
- **n° 6 (leçons qui ne préparent qu'une forme)** : un défi court (« plus ») + une ligne de Retiens par forme non préparée :
  vol (11e seulement, g11) : aire totale du prisme (2 bases + périmètre × longueur) et perspective à l'échelle (hauteur réelle) ;
  volcone : rayon seul × 3 → volume × 9, « aires × k², volumes × k³ » ; airepyr : apothème par l'arête dans une face
  (« arête² = apothème² + demi-côté² ») ; volmanq : rayon d'un cône (V × 3, ÷ h, racine) ; repere3d : centre d'une face,
  distance de deux points (AB² = somme des carrés des écarts), et Devine de 11e (distance OF) à la place de « combien de
  nombres ? » (niveau 9e).
- **n° 8 (airepyr-3-1 arete)** : pas à pas en 5 pas (apothème², apothème, aire latérale 4 faces, base, total) ; le corrigé
  écrit l'aire latérale et la base avant le total.
- **n° 9 (message de signe sur une distance)** : `expr.js` : quand la question demande une distance (« calcule la distance »,
  « à quelle distance »), « −d » donne « Une distance est toujours positive. » au lieu de « règles des signes » (toutes classes) ;
  cote-inverse : piège « L'énoncé dit z > 0 ».
- **reste du n° 10** : échelle du pas à pas de persp-aire écrite en formule (1 : k sur une ligne) ; vase-bille : une seule
  question (« L'eau déborde-t-elle ? » retiré de l'énoncé, le corrigé le dit toujours).
- Je sais… / compétences (T11, C11L) mis à jour ; indices de forme pour diag-volume et verre-cone.
- Référence suisse régénérée (24 notions-profils changées : airepyr, repere3d, volcomp, volmanq en 11e et leurs rappels) ;
  France : 0 changement.

## Non fait

- **aireprisme-inv** (problème inverse au N3 de vol) : pas remise, le budget de poids est entièrement pris par les points
  ci-dessus (+ 1,00 Ko). Code toujours en fin de `tools/archive/contenu_correctifs_15-12.md` (≈ + 0,5 Ko).

## Poids (11e « tous chapitres vus », gzip)

Avant 1'492,49 Ko → après 1'493,49 Ko (+ 1,00 Ko, budget + 1,0). Brut : contenu ajouté ≈ + 1,15 Ko, compensé par le retrait de
la forme « piscine » de volmanq (ch11_gm.js, plus servie en 11e depuis le 06.12 : − 0,14 Ko) et d'un exemple du Retiens de vol
redit par son piège. Plafond 1'482 non relevé : tests/poids.html reste rouge comme avant.

## Captures 360 px

`tests/_shots/contenu/lecture3d/carte_01.png` … `carte_08.png` (planche `tests/_l3d_planche.html#k=1..8`, non suivie) :
1–5 leçons vol, volcone, airepyr, volmanq, repere3d (Devine compris) ; 6 repere3d N3 diag-volume ; 7 volmanq N3 verre-cone ;
8 airepyr arete (pas à pas et corrigé).

## À décider (enseignant)

1. Budget de poids : accorder ≈ 0,5 Ko pour aireprisme-inv (vrai N3 inverse de vol), ou le laisser de côté.
2. Message « Une distance est toujours positive. » appliqué à toutes les classes quand l'énoncé dit « calcule la distance » ou
   « à quelle distance » (réponse positive tapée avec un « − ») : à garder tel quel ?
3. Le défi de volmanq (niveau 4) parle aussi d'un verre conique de 10 cL (calcul inverse) : contexte proche du nouveau N3,
   à varier si cela gêne.
