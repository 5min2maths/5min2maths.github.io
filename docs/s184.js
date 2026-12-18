


RAPX.ch("racprop",/^(simplifier|extraire-grand)$/,"extraire une racine carrée (forme \\(a\\sqrt{b}\\)).",["Cherche le <b>plus grand carré parfait</b> qui divise le nombre : essaie 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144… (ou décompose en facteurs premiers et groupe-les par deux).","Écris le nombre comme ce carré × le reste, puis sors la racine du carré devant : \\(\\sqrt{k^2 \\cdot b} = k\\sqrt{b}\\).","Vérifie que le reste \\(b\\) ne contient plus de carré parfait (sinon recommence)."],"\\(\\sqrt{637} = \\sqrt{49 \\cdot 13} = 7\\sqrt{13}\\).");
RAPX.ch("racprop",/^extraire-cubique/,"extraire une racine cubique.",["Cherche le plus grand <b>cube parfait</b> qui divise le nombre : 8, 27, 64, 125, 216, 343, 512, 729, 1'000…","Écris le nombre comme ce cube × le reste, puis sors la racine cubique du cube : \\(\\sqrt[3]{k^3 \\cdot b} = k\\sqrt[3]{b}\\).","Nombre négatif : la racine cubique d'un négatif est négative, le signe sort aussi."],"\\(\\sqrt[3]{-1\\text{'}029} = \\sqrt[3]{-343 \\cdot 3} = -7\\sqrt[3]{3}\\).");
RAPX.ch("racprop",/^racine-cubique/,"calculer une racine cubique.",["Cherche le nombre qui, multiplié <b>trois fois</b> par lui-même, donne le nombre sous la racine.","Pense aux cubes connus : \\(2^3 = 8\\), \\(3^3 = 27\\), \\(4^3 = 64\\), \\(5^3 = 125\\), \\(10^3 = 1\\text{'}000\\).","Sous la racine, un négatif donne un résultat négatif."],"\\(\\sqrt[3]{-2\\text{'}744} = -14\\), car \\((-14)^3 = -2\\text{'}744\\).");
RAPX.ch("racprop",/^quotient/,"diviser des racines.",["Regroupe sous une seule racine : \\(\\frac{\\sqrt{a}}{\\sqrt{b}} = \\sqrt{\\frac{a}{b}}\\) ; les nombres devant les racines se divisent entre eux.","Calcule la division sous la racine.","Extrais ensuite la racine si possible (carré parfait, ou forme \\(a\\sqrt{b}\\))."],"\\(\\frac{\\sqrt{147}}{\\sqrt{3}} = \\sqrt{49} = 7\\).");
RAPX.ch("racprop",/^produit/,"multiplier des racines.",["Regroupe sous une seule racine : \\(\\sqrt{a} \\cdot \\sqrt{b} = \\sqrt{a \\cdot b}\\) (de même pour les racines cubiques) ; les nombres devant se multiplient entre eux.","Avant de multiplier de grands nombres, simplifie chaque racine (sors les carrés parfaits).","Extrais la racine du résultat (forme \\(a\\sqrt{b}\\))."],"\\(\\sqrt{6} \\cdot \\sqrt{15} = \\sqrt{90} = \\sqrt{9 \\cdot 10} = 3\\sqrt{10}\\).");
RAPX.ch("racprop",/^carre-radical$/,"le carré d'une racine.",["\\(\\left(\\sqrt{b}\\right)^2 = b\\) : le carré « annule » la racine.","Avec un nombre devant : \\(\\left(a\\sqrt{b}\\right)^2 = a^2 \\cdot b\\) (on élève <b>les deux</b> facteurs au carré)."],"\\(\\left(2\\sqrt{11}\\right)^2 = 4 \\cdot 11 = 44\\).");
RAPX.ch("racprop",/^somme/,"additionner des racines.",["On n'additionne pas sous la racine : \\(\\sqrt{a} + \\sqrt{b} \\neq \\sqrt{a + b}\\).","Extrais chaque racine (forme \\(a\\sqrt{b}\\)) : il apparaît souvent la même racine partout.","Additionne les nombres devant les racines <b>semblables</b>, comme \\(2x + 5x = 7x\\)."],"\\(\\sqrt{44} + \\sqrt{99} = 2\\sqrt{11} + 3\\sqrt{11} = 5\\sqrt{11}\\).");
RAPX.ch("racprop",/^carree-cubique$/,"racine carrée et racine cubique ensemble.",["Calcule chaque racine séparément : la carrée (nombre × lui-même), la cubique (nombre × lui-même × lui-même).","Puis fais l'opération demandée."],"\\(\\sqrt{400} + \\sqrt[3]{-1\\text{'}000} = 20 - 10 = 10\\).");
RAPX.ch("racprop",/^(diag-carre|hauteur|carre|cube|triangle)$/,"une longueur exacte.",["Écris le calcul (Pythagore, aire, diagonale…) en gardant les racines : pas de valeur arrondie.","Sous la racine, calcule le nombre, puis <b>extrais</b> : cherche le plus grand carré parfait qui le divise.","Donne la réponse sous la forme \\(a\\sqrt{b}\\), avec \\(b\\) le plus petit possible."],"\\(\\sqrt{2^2 + 6^2} = \\sqrt{40} = \\sqrt{4 \\cdot 10} = 2\\sqrt{10}\\).");
RAPX.ch("fracadd",/^(jardin|budget|pied|manquant|manquant-neg)$/,"la part qui reste.",["Le tout vaut 1 : additionne d'abord les fractions connues (même dénominateur).","La part qui reste vaut 1 moins cette somme."],
"\\(\\frac{1}{2} + \\frac{1}{3} = \\frac{5}{6}\\), il reste \\(1 - \\frac{5}{6} = \\frac{1}{6}\\).");
RAPX.ch("fracmul",/^(priofrac|parendiv)$/,"respecter les priorités.",["Parenthèses d'abord.","Puis les multiplications et les divisions, de gauche à droite.","Enfin les additions et les soustractions."],
"\\(\\frac{1}{2} + \\frac{1}{3} \\cdot \\frac{3}{4}\\) : on calcule d'abord \\(\\frac{1}{3} \\cdot \\frac{3}{4} = \\frac{1}{4}\\), puis \\(\\frac{1}{2} + \\frac{1}{4}\\).");
RAPX.ch("sci",/^(produit|somme|quotient|calc-carre)$/,"calculer en notation scientifique.",["Produit ou quotient : les nombres devant ensemble, les puissances de 10 ensemble (on additionne ou on soustrait les exposants).",
"Somme : on écrit d'abord les deux nombres avec le même exposant.","On remet le nombre devant entre 1 et 10."],"\\((2 \\cdot 10^3) \\cdot (4 \\cdot 10^5) = 8 \\cdot 10^8\\).");
RAPX.ch("arith",/^(div-eucl|pralines|reste-kn)$/,"la division euclidienne.",["On écrit \\(a = b \\cdot q + r\\), avec un reste \\(0 \\le r \\lt b\\).","Le quotient \\(q\\) est la partie entière de \\(a : b\\) ; le reste vaut \\(r = a - b \\cdot q\\)."],
"\\(47 = 6 \\cdot 7 + 5\\) : quotient 7, reste 5.");
RAPX.ch("arith",/^irred/,"rendre une fraction irréductible.",["Cherche le PGDC du numérateur et du dénominateur (décomposition en facteurs premiers).","Divise les deux par ce PGDC."],"\\(\\frac{18}{24}\\) : PGDC 6, donc \\(\\frac{3}{4}\\).");
RAPX.ch("vitesse",/-(ar|2t)$/,"la vitesse moyenne sur plusieurs trajets.",["Calcule la durée (\\(t = d : v\\)) ou la distance (\\(d = v \\cdot t\\)) de chaque partie.","Vitesse moyenne = distance totale divisée par la durée totale (ce n'est pas la moyenne des vitesses)."],
"60 km à 60 km/h (1 h), puis 60 km à 30 km/h (2 h) : 120 km en 3 h, soit 40 km/h.");
RAPX.ch("reduire",/^fractions/,"réduire des fractions littérales.",["Écris les fractions avec le même dénominateur (le plus petit multiple commun).","Additionne les numérateurs, puis réduis."],
"\\(\\frac{x}{2} + \\frac{x}{3} = \\frac{3x}{6} + \\frac{2x}{6} = \\frac{5x}{6}\\).");
RAPX.ch("eq1",/^(cas-zero|cas-aucune|cas-tous|impossible|indeterminee|cas-identite)$/,"aucune solution, ou tous les nombres ?",["Regroupe les \\(x\\) d'un côté et les nombres de l'autre.",
"Si les \\(x\\) disparaissent : une égalité fausse (\\(1 = 3\\)) donne « aucune » solution ; une égalité vraie (\\(0 = 0\\)) donne « tous » les nombres.","Sinon, c'est une équation ordinaire (\\(x = 0\\) est une vraie solution)."],
"\\(2x + 1 = 2x + 3\\) donne \\(1 = 3\\) : aucune solution.");
RAPX.ch("eq1",/^(carres1|carres-elimines|carres-simples|carres-deux|identites|carre-mots)$/,"des \\(x^2\\) qui s'éliminent.",["Développe chaque membre (identités remarquables comprises).","Les \\(x^2\\) des deux côtés s'annulent : il reste une équation du premier degré."],
"\\(x(x + 2) = x^2 + 6\\) devient \\(x^2 + 2x = x^2 + 6\\), puis \\(2x = 6\\).");
RAPX.ch("eq1",/^(moins-paren|parentheses|paren3)$/,"des parenthèses.",["Développe d'abord ; un « − » devant une parenthèse change le signe de chaque terme.","Puis regroupe les \\(x\\) d'un côté et les nombres de l'autre."],"\\(5 - (x - 3) = 5 - x + 3\\).");
RAPX.ch("ineq",/^(fractions|ineq-frac2)$/,"une inéquation avec des fractions.",["Multiplie les deux membres par le dénominateur commun (positif : le sens ne change pas).","Puis isole \\(x\\) comme d'habitude (diviser par un négatif retourne le sens)."],
"\\(\\frac{x}{2} - 1 \\lt \\frac{x}{3}\\) : on multiplie par 6, \\(3x - 6 \\lt 2x\\).");
RAPX.ch("sysineq",/^double/,"une double inégalité.",["Fais la même opération sur les trois membres à la fois.","Diviser par un nombre négatif retourne les deux signes."],"\\(-1 \\le 2x + 1 \\lt 7\\) : \\(-2 \\le 2x \\lt 6\\), puis \\(-1 \\le x \\lt 3\\).");
RAPX.ch("ineq2",/^(produit|compte-entiers|produit-signe)$/,"le tableau de signes d'un produit.",["Trouve le zéro de chaque facteur et place-les dans l'ordre.","Note le signe de chaque facteur dans chaque intervalle, puis la règle des signes donne celui du produit.",
"Garde les intervalles qui conviennent (bornes comprises pour ≤ et ≥)."],"\\((x - 1)(x + 3)\\) : zéros \\(-3\\) et \\(1\\) ; le produit est négatif entre les deux.");
RAPX.ch("trinfact",/^(double|carre-coef|double-coef|deux-fractions)$/,"factoriser avec une identité.",["Repère deux carrés : \\(a^2\\) et \\(b^2\\).","Vérifie le double produit \\(2ab\\) : \\(a^2 + 2ab + b^2 = (a + b)^2\\) ; une différence de carrés donne \\((a - b)(a + b)\\)."],
"\\(x^2 + 10x + 25 = (x + 5)^2\\), car \\(2 \\cdot x \\cdot 5 = 10x\\).");
RAPX.ch("absval",/^(image|calcul|preimage)$/,"calculer avec des valeurs absolues.",["\\(|a|\\) est la distance de \\(a\\) à 0 : \\(|-7| = 7\\), \\(|7| = 7\\).","Calcule d'abord ce qui est à l'intérieur des barres.","Préimages de \\(k > 0\\) par \\(|x|\\) : \\(k\\) et \\(-k\\)."],
"\\(|3 - 10| = |-7| = 7\\).");
RAPX.ch("ensembles",/^venn/,"un diagramme de Venn.",["Commence par le centre : ceux qui sont dans les deux.","Puis chaque partie seule : le total du groupe moins le centre.","Ceux qui ne sont dans aucun : le total moins tout le reste."],
"20 font du foot, 15 du tennis, 5 les deux : 15 foot seulement, 10 tennis seulement.");
RAPX.ch("affine",/^(coef-expr|type-fonction|trace-pente)$/,"lire la pente dans l'expression.",["Écris \\(f(x) = ax + b\\) : la pente est le coefficient de \\(x\\) (avec son signe), \\(b\\) le terme constant.","\\(b = 0\\) : linéaire ; \\(a = 0\\) : constante."],
"\\(f(x) = 5 - 2x\\) : pente \\(-2\\), ordonnée à l'origine 5.");
RAPX.ch("affine",/^(antecedent|f-sup-g-droites)$/,"préimage, comparaison.",["Préimage de \\(k\\) : résous \\(ax + b = k\\).","Comparer \\(f(x)\\) et \\(g(x)\\) : résous l'inéquation \\(f(x) \\le g(x)\\) comme une équation, en retournant le sens si tu divises par un négatif."],
"\\(f(x) = 2x + 1\\), préimage de 7 : \\(2x + 1 = 7\\).");
RAPX.ch("tabval",/^(lineaire-tableau|situation-coef|expr-tableau|pourcent)$/,"retrouver l'expression.",["Linéaire : \\(f(x) = a \\cdot x\\), avec \\(a = f(x) : x\\) (le même quotient dans tout le tableau).","Affine : \\(a\\) = différence des images divisée par la différence des \\(x\\) ; \\(b = f(0)\\)."],
"\\(f(4) = 10\\) pour une fonction linéaire : \\(a = 10 : 4 = 2{,}5\\).");
RAPX.ch("tabval",/^(antecedent|deux-antecedents|antecedent-hors)$/,"chercher une préimage.",["Une préimage de \\(k\\) est un nombre \\(x\\) tel que \\(f(x) = k\\) : résous cette équation (ou cherche \\(k\\) parmi les images).","Il peut y en avoir une, plusieurs ou aucune."],
"\\(f(x) = 3x - 1\\), préimage de 8 : \\(3x - 1 = 8\\).");
RAPX.ch("fctlec",/^type-(graphe|tableau)$/,"reconnaître le type d'une fonction.",["Graphique : droite par l'origine = linéaire ; autre droite = affine ; droite horizontale = constante ; parabole = quadratique.",
"Tableau : quotient \\(f(x) : x\\) constant = linéaire ; images qui augmentent toujours de la même quantité (pas constant) = affine."],"");
RAPX.ch("fimg",/^(ordonnee-origine|zeros-calcul|axes-triangle)$/,"zéros et ordonnée à l'origine.",["Ordonnée à l'origine : \\(f(0)\\).","Zéros : les solutions de \\(f(x) = 0\\) (un produit est nul si l'un des facteurs est nul).",
"Les points sur les axes sont \\((0 \\,;\\, f(0))\\) et \\((\\text{zéro} \\,;\\, 0)\\)."],"\\(f(x) = (x - 2)(x + 5)\\) : \\(f(0) = -10\\).");
RAPX.ch("pythrec",/^(repere|repere-rect2?|sommet-droit|repere-k)$/,"un triangle rectangle dans un repère ?",["Calcule le carré de chaque côté : \\(AB^2 = \\Delta x^2 + \\Delta y^2\\).","Réciproque de Pythagore : le plus grand carré est-il la somme des deux autres ?","L'angle droit est en face du plus grand côté."],
"\\(O(0 \\,;\\, 0)\\), \\(P(3 \\,;\\, 0)\\), \\(Q(3 \\,;\\, 4)\\) : \\(9 + 16 = 25\\), rectangle en \\(P\\).");
RAPX.ch("volcone",/^(conr-k|cyl-k|agrand-aire|agrand-inverse)$/,"agrandir ou réduire.",["Longueurs multipliées par \\(k\\) : aires par \\(k^2\\), volumes par \\(k^3\\).","Inversement, si le volume est multiplié par \\(m\\), les longueurs le sont par \\(\\sqrt[3]{m}\\)."],
"longueurs \\(\\times 2\\) : aire \\(\\times 4\\), volume \\(\\times 8\\).");




RAPX.ch("volcone",/^pyr-apo/,"la hauteur d'une pyramide à partir de l'apothème.",["\\(O\\) est le centre de la base, \\(M\\) le milieu d'un côté : \\(OM\\) vaut la moitié du côté.","Le triangle \\(SOM\\) est rectangle en \\(O\\) : \\(SO^2 = SM^2 - OM^2\\) (Pythagore). \\(SO\\) est la hauteur.","Volume : \\(V = \\frac{A_{\\text{base}} \\cdot h}{3}\\)."],
"côté 20, apothème 26 : \\(OM = 10\\), \\(SO^2 = 676 - 100 = 576\\), \\(SO = 24\\).");
RAPX.ch("volcone",/^(generatrice|conegen|rayon-depuis-g|coupe-axiale)$/,"rayon, hauteur et génératrice d'un cône.",["Le rayon \\(r\\), la hauteur \\(h\\) et la génératrice \\(g\\) forment un triangle rectangle (angle droit au centre de la base) : \\(g^2 = r^2 + h^2\\).","Il manque la hauteur ou le rayon : \\(h^2 = g^2 - r^2\\) (ou \\(r^2 = g^2 - h^2\\)), puis la racine.","Volume du cône : \\(V = \\frac{\\pi r^2 h}{3}\\).","Coupé par un plan qui contient son axe, le cône donne une section en triangle isocèle : base = diamètre, côtés = génératrices."],
"\\(r = 9\\), \\(h = 40\\) : \\(g^2 = 81 + 1\\text{'}600 = 1\\text{'}681\\), \\(g = 41\\).");

RAPX.ch("volcone",/^section-forme$/,"la section d'un solide par un plan.",["Une boule coupée par un plan : la section est un disque.","Un cône ou un cylindre coupé parallèlement à sa base : un disque.","Un plan qui contient l'axe : un rectangle pour le cylindre, un triangle isocèle pour le cône."],
"Cylindre de rayon \\(5\\) cm et de hauteur \\(3\\) cm coupé par son axe : rectangle de \\(10\\) cm sur \\(3\\) cm.");
RAPX.ch("volcone",/^section-(rayon|distance)$/,"la section d'une boule par un plan.",["La section est un disque. Le centre de la boule, le centre de ce disque et un point de son bord forment un triangle rectangle.","\\(R^2 = d^2 + r^2\\) : \\(R\\) rayon de la boule, \\(d\\) distance du plan au centre, \\(r\\) rayon de la section."],
"\\(R = 26\\), \\(d = 10\\) : \\(r^2 = 676 - 100 = 576\\), \\(r = 24\\).");
RAPX.ch("pythfig",/^(conegen|conehaut)$/,"Pythagore dans un cône.",["Le rayon \\(r\\), la hauteur \\(h\\) et la génératrice \\(g\\) forment un triangle rectangle (angle droit au centre de la base) : \\(g^2 = r^2 + h^2\\).","Il manque la hauteur : \\(h^2 = g^2 - r^2\\), puis la racine."],
"\\(r = 9\\), \\(g = 41\\) : \\(h^2 = 1\\text{'}681 - 81 = 1\\text{'}600\\), \\(h = 40\\).");
RAPX.ch("simil",/^hom-/,"une homothétie dans un repère.",["De \\(C\\) vers l'image : on multiplie les écarts par \\(k\\) : \\(x' = x_C + k(x_A - x_C)\\), de même pour \\(y\\).","\\(k \\lt 0\\) : l'image est de l'autre côté de \\(C\\)."],
"\\(C(1 \\,;\\, 1)\\), \\(A(3 \\,;\\, 2)\\), \\(k = 2\\) : \\(A'(5 \\,;\\, 3)\\).");
RAPX.ch("exactes",/^(demi-equi|diag-rect|cube|carre-disque)$/,"valeurs exactes dans une figure.",["Demi-triangle équilatéral (30°–60°–90°) : le petit côté vaut la moitié de l'hypoténuse, l'autre côté le petit côté fois \\(\\sqrt{3}\\).",
"Rectangle : Pythagore ; cube d'arête \\(a\\) : diagonale \\(a\\sqrt{3}\\).","Carré de côté \\(c\\) : cercle inscrit de rayon \\(\\frac{c}{2}\\), cercle circonscrit de rayon \\(\\frac{c\\sqrt{2}}{2}\\)."],"");
RAPX.ch("trigrel",/^(complement-simple|complement-calc|simplifier|complementaire)$/,"angles complémentaires, simplifier.",["Les deux angles aigus d'un triangle rectangle sont complémentaires : \\(\\sin(90° - \\alpha) = \\cos \\alpha\\) et \\(\\cos(90° - \\alpha) = \\sin \\alpha\\).",
"Pour simplifier : \\(\\sin^2 \\alpha + \\cos^2 \\alpha = 1\\) et \\(\\tan \\alpha = \\frac{\\sin \\alpha}{\\cos \\alpha}\\)."],"");

RAPX.ch("angles",/^justif-/,"justifier une étape.",["Une égalité d'angles se justifie par une propriété précise (angles alternes-internes avec des droites PARALLÈLES, angle inscrit, triangle isocèle…), jamais par « ça se voit ».","Vérifie que l'hypothèse de la propriété est donnée dans l'énoncé (droites parallèles, longueurs égales, diamètre…).","Dans une chaîne de calculs, contrôle chaque étape : la première étape sans justification valable est l'erreur."],"angles alternes-internes égaux seulement si les droites sont parallèles.");

