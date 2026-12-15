// Compétences (13.11) : chaque notion est découpée en savoir-faire, un par niveau de question (1, 2, 3 ;
// le problème en plusieurs étapes compte pour le niveau 3). Deux niveaux qui travaillent le même
// savoir-faire portent le même libellé : ils alimentent la même compétence.
// Libellés rédigés pour l'élève (les référentiels eux-mêmes ne sont pas publiés).
// Note de 1 à 6 (échelle suisse, demi-points) à partir de 3 réponses ; « pas testé » avant.
const COMPS = {
  // ----- 9e -----
  prio: ["Calculer avec les priorités (· avant +)", "Calculer avec des parenthèses", "Calculer avec puissances et parenthèses"],
  arith: ["Trouver le PGDC de deux nombres", "Trouver le PPMC de deux nombres", "Résoudre un problème de PGDC ou de PPMC"],
  fracadd: ["Additionner des fractions de même dénominateur", "Additionner des fractions de dénominateurs différents", "Additionner et soustraire plusieurs fractions"],
  diagr: ["Calculer une moyenne", "Calculer l'angle d'un diagramme circulaire", "Calculer une moyenne à partir des effectifs"],
  prop: ["Calculer une quatrième proportionnelle", "Calculer une quatrième proportionnelle", "Utiliser la proportionnalité dans un problème"],
  valnum: ["Remplacer une lettre par un nombre", "Calculer une expression du 2e degré pour une valeur", "Calculer une expression à deux lettres"],
  angtri: ["Utiliser la somme des angles d'un triangle", "Calculer les angles d'un triangle isocèle", "Utiliser la somme des angles d'un quadrilatère"],
  decread: ["Lire le rang d'un chiffre", "Écrire un nombre à partir de sa décomposition", "Passer de l'écriture fractionnaire à l'écriture décimale"],
  deccomp: ["Comparer deux nombres décimaux", "Ranger des nombres décimaux", "Intercaler un nombre entre deux décimaux"],
  decarr: ["Arrondir au dixième ou au centième", "Encadrer un nombre décimal", "Arrondir avec retenue ou à la dizaine"],
  ordgr: ["Estimer une somme", "Estimer un produit", "Estimer un quotient"],
  decadd: ["Additionner des nombres décimaux", "Soustraire des nombres décimaux", "Enchaîner additions et soustractions"],
  dec10: ["Multiplier par 10, 100, 1000", "Diviser par 10, 100, 1000", "Multiplier ou diviser par 0,1 ; 0,01…"],
  decmul: ["Multiplier un décimal par un entier", "Multiplier deux nombres décimaux", "Multiplier des décimaux plus petits que 1"],
  decdiv: ["Diviser un décimal par un entier", "Diviser par un nombre décimal", "Diviser par un nombre décimal"],
  decprob: ["Résoudre un problème avec des décimaux", "Résoudre un problème avec des décimaux", "Résoudre un problème de partage"],
  pow9: ["Calculer un carré ou un cube", "Calculer une puissance d'un décimal ou de 10", "Enchaîner des puissances"],
  tradexpr: ["Traduire une phrase en calcul", "Traduire une phrase en calcul", "Traduire une phrase en calcul (puissances)"],
  multdiv: ["Trouver des multiples", "Trouver les diviseurs d'un nombre", "Compter des multiples dans un intervalle"],
  divcrit: ["Utiliser les critères de divisibilité par 3 et 9", "Utiliser les critères de divisibilité par 3 et 9", "Combiner des critères de divisibilité"],
  premiers: ["Reconnaître un nombre premier", "Décomposer en produit de facteurs premiers", "Décomposer en produit de facteurs premiers"],
  relrep: ["Comparer des nombres relatifs", "Calculer une distance sur la droite graduée", "Trouver le milieu de deux relatifs"],
  reladd: ["Additionner des nombres relatifs", "Soustraire un nombre relatif", "Calculer une somme de plusieurs relatifs"],
  fracrep: ["Comparer des fractions de même dénominateur", "Comparer des fractions de dénominateurs différents", "Encadrer une fraction entre deux entiers"],
  fracsimp: ["Amplifier une fraction", "Simplifier une fraction", "Rendre une fraction irréductible"],
  fracconv: ["Écrire une fraction en nombre décimal", "Écrire une fraction en pourcentage", "Écrire un pourcentage en fraction"],
  fracper: ["Reconnaître un nombre périodique", "Reconnaître un nombre périodique", "Écrire un nombre périodique en fraction"],
  fractout: ["Calculer une fraction d'une quantité", "Calculer une fraction d'une quantité", "Retrouver le tout à partir d'une fraction"],
  ulong: ["Convertir longueurs et masses", "Convertir longueurs et masses", "Résoudre un problème avec des unités"],
  uaire: ["Convertir des unités d'aire", "Convertir des unités d'aire", "Convertir ares, hectares et km²"],
  uvol: ["Convertir des capacités (L, dL, cL, mL)", "Convertir des unités de volume", "Passer des volumes aux litres"],
  utemps: ["Convertir des durées", "Additionner des durées", "Calculer une durée entre deux horaires"],
  perim: ["Calculer un périmètre", "Retrouver un côté à partir du périmètre", "Calculer le périmètre d'une figure découpée"],
  aire1: ["Calculer l'aire d'un carré ou d'un rectangle", "Calculer l'aire d'un triangle", "Combiner aire, périmètre et unités"],
  aire2: ["Calculer l'aire d'un parallélogramme", "Calculer l'aire d'un losange", "Choisir la bonne hauteur"],
  aire3: ["Calculer une aire par décomposition", "Calculer une aire par décomposition", "Calculer une aire par différence"],
  volpave: ["Calculer le volume d'un pavé", "Calculer l'aire totale d'un cube ou d'un pavé", "Passer d'un volume à une contenance"],
  solides: ["Décrire un cube ou un pavé", "Décrire un prisme droit ou une pyramide", "Décrire un prisme droit ou une pyramide"] /* 28.11 : pyramide (10e) */,
  proptab: ["Trouver un coefficient de proportionnalité", "Trouver un coefficient de proportionnalité", "Compléter un tableau de proportionnalité"],
  change: ["Convertir des euros en francs", "Convertir des francs en euros", "Comparer des prix en deux monnaies"],
  agrand: ["Trouver le facteur d'agrandissement", "Agrandir ou réduire une longueur", "Agrandir ou réduire avec une fraction"],
  litelab: ["Écrire une expression littérale", "Écrire un périmètre avec une lettre", "Écrire et réduire une expression littérale"],
  angtype: ["Utiliser l'angle plat", "Utiliser l'angle plein", "Reconnaître angles aigus et obtus"],
  quadri: ["Utiliser les propriétés du losange et du carré", "Utiliser les angles du parallélogramme", "Connaître symétries et diagonales des quadrilatères"],
  // ----- 10e -----
  rel: ["Additionner des nombres relatifs", "Multiplier des relatifs avec les priorités", "Calculer avec des puissances de relatifs"],
  vol: ["Calculer le volume d'un pavé", "Calculer le volume d'un prisme droit", "Retrouver une dimension d'un cylindre"],
  fracmul: ["Multiplier des fractions", "Diviser des fractions", "Calculer avec des fractions et des parenthèses"],
  pct: ["Calculer un pourcentage d'une quantité", "Calculer un prix après une baisse", "Retrouver une valeur de départ"],
  puiss: ["Multiplier des puissances de même base", "Calculer avec des exposants négatifs", "Utiliser les règles des puissances"],
  sci: ["Écrire en notation scientifique", "Calculer en notation scientifique", "Calculer en notation scientifique"],
  rac: ["Calculer une racine carrée", "Encadrer une racine carrée", "Résoudre un problème avec une racine carrée"],
  racprop: ["Utiliser une propriété des racines", "Simplifier ou extraire une racine", "Calculer avec des racines carrées et cubiques"],
  disque: ["Calculer le périmètre d'un cercle", "Calculer l'aire d'un disque", "Calculer un arc ou un secteur"],
  vitesse: ["Calculer une vitesse", "Calculer une durée", "Calculer une vitesse moyenne sur un trajet"],
  pyth: ["Calculer l'hypoténuse", "Calculer une cathète", "Utiliser Pythagore dans une figure"],
  reduire: ["Réduire une expression du 1er degré", "Réduire une expression du 2e degré", "Réduire après avoir supprimé des parenthèses"],
  distrib: ["Développer avec la simple distributivité", "Développer avec la double distributivité", "Développer avec la double distributivité"],
  eq1: ["Résoudre une équation du type ax + b = c", "Résoudre une équation avec parenthèses", "Résoudre une équation avec fractions"],
  probeq: ["Mettre un problème en équation", "Mettre un problème en équation", "Mettre un problème en équation (2e degré)"],
  echelle: ["Utiliser une échelle", "Passer de la carte à la réalité (et inversement)", "Trouver et utiliser une échelle (plans, cartes, maquettes)"], /* 25.11 : aires × k² et volumes × k³ = 11e (tools/niveau_910.md) */
  affine: ["Calculer l'image par une fonction affine", "Calculer la pente d'une droite", "Calculer une préimage par une fonction affine"],
  polyreg: ["Calculer l'angle au centre d'un polygone régulier", "Calculer l'angle intérieur d'un polygone régulier", "Retrouver le nombre de côtés"],
  grandmanq: ["Retrouver une longueur à partir de l'aire", "Retrouver une hauteur à partir de l'aire", "Retrouver une dimension à partir de l'aire"],
  fracops: ["Soustraire des fractions (résultat négatif)", "Multiplier et diviser des fractions relatives", "Calculer avec des fractions et les priorités"],
  airelat: ["Calculer l'aire latérale d'un prisme", "Calculer l'aire latérale d'un cylindre", "Calculer l'aire totale d'un cylindre"],
  voldecomp: ["Calculer le volume d'un solide composé", "Calculer le volume d'un solide composé", "Calculer une contenance en litres"],
  carres: ["Calculer une racine carrée exacte", "Calculer une racine décimale ou cubique simple", "Encadrer une racine, racine d'une somme"],
  racenc: ["Encadrer une racine carrée", "Comparer une racine et un entier", "Encadrer une racine carrée"],
  scicalc: ["Multiplier en notation scientifique", "Diviser en notation scientifique", "Écrire le résultat en notation scientifique"],
  monomes: ["Multiplier des monômes", "Multiplier des monômes", "Calculer la puissance d'un monôme"],
  pythfig: ["Calculer la diagonale d'un rectangle", "Calculer la hauteur d'un triangle isocèle", "Calculer la diagonale d'un pavé"],
  eqverif: ["Vérifier une solution", "Vérifier une solution", "Vérifier les solutions d'une équation du 2e degré"],
  pctvar: ["Calculer une augmentation", "Calculer une réduction", "Retrouver un prix ou un pourcentage de variation"],
  pente: ["Calculer une pente", "Calculer un dénivelé", "Calculer une distance horizontale"],
  repere: ["Lire des coordonnées", "Distance d'un point aux axes", "Trouver un sommet d'un rectangle"],
  tabval: ["Calculer une image (fonction affine)", "Calculer une image (fonction du 2e degré)", "Calculer une image (fonctions diverses)"],
  rotation: ["Trouver l'angle d'une rotation", "Trouver l'angle d'une rotation", "Trouver l'image d'un point par une rotation"],
  // ----- 11e -----
  proba: ["Calculer une probabilité simple", "Calculer une probabilité avec deux dés", "Calculer une probabilité sans remise"],
  volcone: ["Calculer le volume d'une pyramide", "Calculer le volume d'une boule", "Calculer le volume d'un cône"],
  gquot: ["Convertir une vitesse", "Utiliser la masse volumique", "Utiliser un débit"],
  thales: ["Calculer une longueur avec Thalès", "Calculer une longueur avec Thalès", "Résoudre un problème avec Thalès"],
  idrem: ["Développer (a + b)²", "Développer (a + b)(a − b)", "Développer (a − b)²"],
  factor: ["Factoriser par mise en évidence", "Factoriser une différence de deux carrés", "Factoriser un carré parfait"],
  formule: ["Transformer une formule", "Transformer une formule", "Transformer une formule (racine)"],
  eq2: ["Résoudre une équation produit nul", "Résoudre en mettant x en évidence", "Résoudre avec une différence de carrés"],
  eq2disc: ["Résoudre une équation du 2e degré", "Résoudre une équation du 2e degré", "Résoudre une équation du 2e degré (racines)"],
  sys2: ["Résoudre un système de deux équations", "Résoudre un système de deux équations", "Mettre un problème en système"],
  angles: ["Angle au centre et angle inscrit", "Angle au centre et angle inscrit", "Utiliser le cercle de Thalès"],
  simil: ["Utiliser des triangles semblables", "Agrandir une aire (rapport k²)", "Agrandir un volume (rapport k³)"],
  pythrec: ["Repérer l'hypoténuse", "Reconnaître un triangle rectangle", "Montrer qu'un triangle n'est pas rectangle"],
  airepyr: ["Calculer l'aire latérale d'une pyramide", "Calculer l'aire totale d'une pyramide", "Calculer l'apothème puis l'aire"],
  volcomp: ["Calculer le volume d'un solide composé", "Calculer le volume d'un solide composé", "Calculer le volume d'un solide composé"],
  volmanq: ["Retrouver la hauteur d'un pavé", "Retrouver la hauteur d'un cylindre", "Retrouver le rayon d'un cône"],
  ucomp: ["Convertir des km/h en m/s", "Convertir des m/s en km/h", "Convertir une masse volumique ou un débit"],
  parenth: ["Supprimer des parenthèses", "Supprimer des parenthèses", "Supprimer des parenthèses (2e degré)"],
  eqfrac: ["Résoudre une équation avec parenthèses", "Résoudre une équation avec une fraction", "Résoudre une équation avec plusieurs fractions"],
  eq2fact: ["Résoudre x² = a", "Résoudre en mettant x en évidence", "Résoudre en factorisant"],
  probeq2: ["Résoudre un problème du 2e degré", "Résoudre un problème du 2e degré", "Résoudre un problème du 2e degré"],
  cercthales: ["Utiliser le cercle de Thalès", "Utiliser une tangente au cercle", "Utiliser le cercle de Thalès"],
  thalesrec: ["Utiliser la réciproque de Thalès", "Utiliser la réciproque de Thalès", "Reconnaître des droites parallèles"],
  sysprob: ["Résoudre un problème avec somme et différence", "Mettre un problème en système", "Mettre un problème en système"],
  denombr: ["Dénombrer avec un arbre", "Dénombrer sans répétition", "Dénombrer des paires"],
  // ----- 1re du Collège -----
  polyop: ["Développer un produit de polynômes", "Développer avec des identités", "Développer un cube"],
  factor2: ["Factoriser par mise en évidence", "Factoriser un trinôme", "Factoriser par groupements"],
  eq3: ["Résoudre une équation de degré 3", "Résoudre une équation de degré 3", "Résoudre une équation de degré 3"],
  sys3: ["Résoudre un système triangulaire", "Résoudre un système de trois équations", "Mettre un problème en système de trois équations"],
  domaine: ["Trouver un domaine de définition", "Trouver un domaine de définition", "Trouver un domaine (2e degré sous la racine)"],
  fimg: ["Calculer une image", "Calculer une image", "Trouver des préimages"],
  f2: ["Trouver les zéros d'une parabole", "Trouver le sommet d'une parabole", "Trouver le sommet d'une parabole"],
  f2expr: ["Retrouver une parabole par ses zéros", "Retrouver une parabole par son sommet", "Retrouver une parabole par trois points"],
  inter: ["Intersection d'une parabole et d'une droite", "Intersection d'une parabole et d'une droite", "Intersection d'une parabole et d'une droite"],
  ineq2: ["Résoudre une inéquation produit", "Résoudre une inéquation du 2e degré", "Comparer deux fonctions"],
  racinv: ["Calculer une préimage par la fonction inverse", "Résoudre une équation avec une racine", "Intersection d'une hyperbole et d'une droite"],
  euclide: ["Utiliser le théorème de la hauteur", "Utiliser le théorème d'Euclide", "Calculer la hauteur relative à l'hypoténuse"],
  droitesrem: ["Utiliser le centre de gravité", "Utiliser les bissectrices", "Utiliser le cercle circonscrit"],
  trigo: ["Calculer un côté avec sin, cos, tan", "Calculer un angle avec sin, cos, tan", "Résoudre un problème de trigonométrie"],
  trinfact: ["Factoriser un trinôme par ses zéros", "Factoriser un trinôme par ses zéros", "Factoriser un trinôme par ses zéros"],
  exactes: ["Diagonale d'un carré en valeur exacte", "Hauteur d'un triangle équilatéral en valeur exacte", "Aire en valeur exacte"],
  sysgraph: ["Système sans solution (droites parallèles)", "Système sans solution", "Système avec une infinité de solutions"],
  optim: ["Trouver où une fonction atteint son maximum", "Calculer une hauteur maximale", "Résoudre un problème d'optimisation"],
  eqspec: ["Reconnaître une équation impossible", "Reconnaître une équation impossible", "Reconnaître une équation indéterminée"],
  bicarre: ["Résoudre une équation bicarrée", "Résoudre une équation bicarrée", "Résoudre une équation bicarrée"],
  lectgraph: ["Lire les zéros sur un graphique", "Lire les variations sur un graphique", "Résoudre graphiquement f(x) = k"],
  affzero: ["Calculer le zéro d'une fonction affine", "Étudier le signe d'une fonction affine", "Étudier le signe d'une fonction affine"],
  f2formes: ["Passer de la forme canonique à la forme développée", "Écrire la forme canonique", "Passer de la forme factorisée à la forme canonique"],
  f2trois: ["Retrouver une parabole par trois points", "Retrouver une parabole par trois points", "Retrouver une parabole par trois points"],
  interpar: ["Intersection de deux paraboles", "Intersection de deux paraboles", "Nombre de points d'intersection"],
  modaff: ["Modéliser un tarif", "Comparer deux offres", "Comparer deux offres"],
  trigexact: ["Utiliser les valeurs exactes de 30° et 60°", "Utiliser les valeurs exactes de 30°, 45° et 60°", "Relier pente et angle"],
  geocomb: ["Enchaîner Pythagore et l'aire", "Calculer une hauteur par les aires", "Combiner Pythagore et trigonométrie"],
  // ----- 2e du Collège -----
  polydiv: ["Calculer le reste d'une division", "Diviser un polynôme par x − a", "Trouver un paramètre pour que la division tombe juste"],
  polyfact: ["Résoudre avec une racine connue", "Trouver une racine évidente", "Résoudre une équation de degré 4"],
  fracrat: ["Simplifier une fraction rationnelle", "Additionner des fractions rationnelles", "Simplifier une fraction rationnelle"],
  eqrat: ["Résoudre une équation rationnelle simple", "Résoudre une proportion", "Résoudre une équation rationnelle"],
  symetries: ["Trouver l'image d'un point par une symétrie d'axe Ox ou Oy", "Trouver l'image par une symétrie centrale ou une translation", "Symétrie d'axe x = c ou de centre quelconque"],
  sysineq: ["Résoudre un système d'inéquations simple", "Résoudre un système d'inéquations (coefficient négatif)", "Reconnaître un système sans solution ou à une borne"],
  ineqfrac: ["Résoudre une inéquation fractionnaire simple", "Résoudre une inéquation fractionnaire avec coefficients", "Ramener une inéquation fractionnaire à 0"],
  eqirr: ["Résoudre une équation avec une racine", "Résoudre une équation irrationnelle et rejeter les solutions parasites", "Résoudre une équation irrationnelle plus complexe"],
  morceaux: ["Calculer une image d'une fonction par morceaux", "Résoudre une équation avec une fonction par morceaux", "Rendre une fonction par morceaux continue"],
  transf: ["Lire le sommet après une translation", "Transformer un point par une translation", "Transformer un point par translation et étirement"],
  trigrel: ["Calculer cos à partir de sin", "Calculer tan à partir de cos", "Calculer une valeur exacte avec sin² + cos² = 1"],
  expfrac: ["Calculer une puissance à exposant fractionnaire", "Calculer une puissance à exposant fractionnaire négatif", "Écrire un produit de racines comme une puissance"],
  vecteurs: ["Calculer les composantes d'un vecteur", "Calculer une norme ou une combinaison de vecteurs", "Utiliser le produit scalaire"],
  ineq: ["Résoudre une inéquation du 1er degré", "Résoudre avec x des deux côtés, des parenthèses ou des fractions", "Résoudre une double inégalité, comparer des offres"],
  recip: ["Calculer avec une réciproque", "Calculer avec une composée", "Trouver l'expression d'une réciproque"],
  absval: ["Résoudre une équation avec valeur absolue", "Résoudre une équation avec valeur absolue", "Reconnaître une équation sans solution"],
  homog: ["Trouver l'asymptote verticale", "Trouver l'asymptote horizontale", "Trouver la réciproque d'une homographique"],
  trigfn: ["Lire l'amplitude d'une sinusoïde", "Calculer la période d'une sinusoïde", "Trouver le maximum d'une sinusoïde"],
  expo: ["Résoudre une équation exponentielle", "Résoudre une équation exponentielle", "Calculer des intérêts composés"],
  log: ["Calculer un logarithme", "Résoudre avec un logarithme", "Utiliser les propriétés du logarithme"],
  trigcercle: ["Convertir des degrés en radians", "Valeurs exactes sur le cercle trigonométrique", "Coordonnées d'un point du cercle trigonométrique"],
  trigeq: ["Résoudre sin x = c", "Résoudre cos x = c", "Résoudre tan x = c"],
  sinlaw: ["Utiliser le théorème du sinus", "Utiliser le théorème du cosinus", "Calculer un angle avec le cosinus"],
  cart: ["Calculer une distance entre deux points", "Calculer un milieu", "Trouver l'équation d'une droite"],
  droites: ["Trouver l'équation d'une droite", "Trouver une droite perpendiculaire", "Trouver l'intersection de deux droites"],
  cercle: ["Lire centre et rayon d'un cercle", "Trouver le rayon (compléter les carrés)", "Intersection d'un cercle et d'une droite"],
  valint: ["Trouver une valeur interdite", "Trouver les valeurs interdites", "Trouver les valeurs interdites (factoriser)"],
  modexp: ["Calculer des intérêts composés", "Calculer une croissance par doublements", "Trouver un temps de doublement"],
  compo: ["Calculer avec une composée", "Trouver l'expression d'une composée", "Comparer f ∘ g et g ∘ f"],
  fracetage: ["Simplifier une fraction à étages", "Simplifier une fraction à étages", "Simplifier une fraction à étages"],
  probrat: ["Résoudre un problème de travail en commun", "Résoudre un problème de travail en commun", "Résoudre un problème de vitesse"],
  bijection: ["Restreindre une fonction pour une bijection", "Restreindre une fonction pour une bijection", "Reconnaître une fonction injective"],
  decomp: ["Décomposer une fonction", "Décomposer une fonction", "Décomposer une fonction"],
  polyexpr: ["Retrouver un polynôme par ses zéros", "Retrouver un polynôme (zéro double)", "Modéliser avec un polynôme"],
  homogrec: ["Trouver la réciproque d'une homographique", "Trouver la réciproque d'une homographique", "Calculer une préimage par une homographique"],
  trigassoc: ["Utiliser les angles associés", "Utiliser les angles complémentaires", "Utiliser sin² + cos² = 1"],
  trigeq2: ["Résoudre sin(kx) = c", "Trouver amplitude et valeur moyenne", "Modéliser un phénomène périodique"],
  logbase: ["Changer de base (valeur exacte)", "Changer de base (calculatrice)", "Enchaîner des changements de base"],
  triaire: ["Calculer l'aire d'un triangle avec le sinus", "Calculer l'aire d'un triangle avec le sinus", "Calculer une distance avec le cosinus"],
  droitesinter: ["Trouver l'intersection de deux droites", "Trouver une médiatrice", "Trouver une hauteur d'un triangle"],
  cercletan: ["Trouver un cercle par son diamètre", "Rayon d'un cercle tangent à une droite", "Pente d'une tangente à un cercle"],
  // ----- Maturité professionnelle -----
  ensembles: ["Compter les entiers d'un intervalle", "Lire des bornes ouvertes ou fermées", "Intersection de deux intervalles"],
  vabs: ["Calculer une valeur absolue", "Calculer avec des valeurs absolues", "Calculer avec des valeurs absolues"],
  ratden: ["Rendre un dénominateur rationnel", "Rendre un dénominateur rationnel", "Utiliser l'expression conjuguée"],
  eqparam: ["Équation sans solution selon un paramètre", "Équation sans solution selon un paramètre", "Solution double selon un paramètre"],
  statfreq: ["Calculer une fréquence", "Calculer un effectif cumulé", "Calculer l'angle d'un secteur"],
  quartiles: ["Calculer une étendue", "Calculer une médiane", "Calculer l'écart interquartile"],
  stats: ["Calculer une moyenne", "Calculer une médiane", "Calculer un écart-type"],
};

/* 29.11 (Jour J, décision de l'enseignant : « les niveaux règlent la difficulté, pas le type de technique ») : pour une
   notion dont chaque niveau mélange plusieurs techniques, TECH[id] = [[libellé, [ctx…]], …] donne les techniques à faire
   passer par la grille « Je sais… » et le test complet du chapitre (src/qcm.js, jjRows). Rempli par les modules de
   chapitre (src/ch11_litt.js : factor, distrib). Sans entrée : une ligne par compétence (COMPS, par niveau). */
const TECH = {};
// Compétence d'une question : notion + niveau (le problème compte pour le niveau 3).
function compOf(id, d) {
  const L = COMPS[id];
  if (!L) return id + ":0";
  const k = Math.min(d, 3) - 1, i = L.indexOf(L[k]);
  return id + ":" + i;
}
// Compétences distinctes d'une notion : [{ cid, label }].
function compsOf(id) {
  const L = COMPS[id] || [typeof nLabelP === "function" ? nLabelP(typeof state !== "undefined" && state ? state.profile : null, id) : NOTIONS.find((n) => n.id === id).label]; /* 15.12 : libellé de la classe */
  return L.map((label, i) => ({ cid: id + ":" + i, label, i })).filter((c) => L.indexOf(c.label) === c.i);
}
// Note sur l'échelle suisse (1 à 6, demi-points) à partir des 8 dernières réponses ; null avant 3 réponses.
/* 26.11 (revue p5, n° 3 : 3 questions de niveau 1 réussies au « Me tester » → note 6, « Première compétence » et « Expert »
   d'un coup) : la note 6 demande des preuves : au moins une réponse de niveau 2 ou plus (rec.hi, posé par Engine.recordComp),
   ou 5 réponses ; sinon la note s'arrête à 5. */
/* 29.11 (commentaire de l'auteur, page-mes-competences : « 6 partout en combinatoire après 3 questions dont 2 quasi
   identiques ») : au-dessus de 5, il faut des preuves (compSix) : au moins 3 réussites du premier coup, sur au moins
   2 jours différents, dont une au niveau 2 ou plus, sur au moins 2 formes de question différentes (ctx, sinon l'énoncé
   sans ses nombres), et aucun échec dans les 3 dernières réponses. Journal rec.e = [jour, niveau, score, forme] (8 au
   plus), tenu par Engine.recordComp. Savoir-faire noté avant le 29.11 (réponses sans journal) : tant que le journal a
   moins de 3 réponses, ancienne règle durcie (niveau 2 ou plus ET au moins 6 réponses). */
function compSix(rec) {
  const E = Array.isArray(rec.e) ? rec.e.filter((x) => Array.isArray(x)) : [];
  if (E.length < 3 && (rec.n || rec.r.length) > E.length) return !!rec.hi && Math.max(rec.r.length, rec.n || 0) >= 6;
  /* 30.11 (enseignant ; commentaire « testé 2 fois, tout juste 2 fois, note 5, je comprends pas » ; « l'élève qui a tout bon,
     ça l'ennuie de refaire la même chose avec d'autres valeurs s'il sait faire ») : 6 si TOUT JUSTE (du premier coup), au
     choix : (a) avec au moins une question difficile (niveau 3) parmi les 3 dernières réponses, toutes justes ; (b) deux
     jours CONSÉCUTIFS sans erreur, et aucune erreur depuis. Avant : 3 réussites sur 2 jours différents, niveau 2, 2 formes. */
  const last3 = E.slice(-3);
  if (last3.length === 3 && last3.every((x) => x[2] === 1) && last3.some((x) => x[1] >= 3)) return true;
  const days = [...new Set(E.map((x) => x[0]))].sort(), perfect = (d) => E.filter((x) => x[0] === d).every((x) => x[2] === 1);
  for (let i = 1; i < days.length; i++)
    if (addDays(days[i - 1], 1) === days[i] && perfect(days[i - 1]) && perfect(days[i]) && E.filter((x) => x[0] > days[i]).every((x) => x[2] === 1)) return true;
  return false;
}
const SIX_TXT = "6 : si tout juste avec une question difficile, ou deux jours consécutifs"; /* 30.11 : texte unique de la règle (intros, mention sous un 5) */
function compNote(rec) {
  if (!rec || rec.r.length < 3) return null;
  const avg = rec.r.reduce((a, b) => a + b, 0) / rec.r.length, n = Math.round((1 + 5 * avg) * 2) / 2;
  return n > 5 && !compSix(rec) ? 5 : n;
}
