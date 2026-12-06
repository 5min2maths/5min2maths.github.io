

RAPX.both("sci", /^(mg|nm|um|km6|dist-km|cm2|km2|mm2|km3|cm3|dm3|conv-renorm|conv-vitesse)$/, "convertir des unités.", ["Écris le préfixe en puissance de 10 : kilo \\(= 10^3\\), milli \\(= 10^{-3}\\), micro (µ) \\(= 10^{-6}\\), nano \\(= 10^{-9}\\).",
"Aire : on élève au carré (\\(1\\ \\text{cm}^2 = 10^{-4}\\ \\text{m}^2\\)) ; volume : au cube (\\(1\\ \\text{cm}^3 = 10^{-6}\\ \\text{m}^3\\)).", "Remets le nombre devant entre 1 et 10, en corrigeant l'exposant."],
"\\(3\\ \\text{mm} = 3 \\cdot 10^{-3}\\ \\text{m}\\).");
RAPX.both("puiss", /^(astuce|decomp|somme-egale|mise-en-evidence)$/, "calculer astucieusement.", ["Même exposant : \\(a^n \\cdot b^n = (a \\cdot b)^n\\) ; cherche un produit simple (10, 100…).",
"Somme de termes égaux : \\(2^n + 2^n = 2 \\cdot 2^n = 2^{n+1}\\).", "Mise en évidence : \\(3^{n+1} - 3^n = 3^n(3 - 1)\\)."], "\\(2^5 \\cdot 5^5 = 10^5\\).");
RAPX.both("denombr", /^(poignees|diagonales|tournoi|tournoi-ar)$/, "compter des paires.", ["Chacune des \\(n\\) personnes (ou équipes) a \\(n - 1\\) partenaires : \\(n(n - 1)\\) couples.",
"Si l'ordre ne compte pas (poignée de main, match simple), chaque paire est comptée deux fois : on divise par 2 ; en aller et retour, on ne divise pas.", "Diagonales : chaque sommet est relié à \\(n - 3\\) autres sommets, puis on divise par 2."],
"5 personnes : \\(5 \\cdot 4 : 2 = 10\\) poignées de main.");
RAPX.both("denombr", /^complement$/, "compter le contraire.", ["Compte toutes les issues.", "Compte celles qui ne conviennent pas.", "Fais la différence."], "codes de 2 chiffres sans le chiffre 0 : \\(100 - 19 = 81\\).");
RAPX.both("idrem", /^(mental|racines)$/, "calculer avec une identité remarquable.", ["Écris le nombre comme une somme ou une différence simple : \\(49 = 50 - 1\\).", "Applique l'identité : \\((a - b)^2 = a^2 - 2ab + b^2\\), \\((a + b)(a - b) = a^2 - b^2\\)."],
"\\(51 \\cdot 49 = (50 + 1)(50 - 1) = 2\\text{'}500 - 1\\).");
RAPX.both("eq2disc", /^(ramener1?|developper)$/, "se ramener à \\(ax^2 + bx + c = 0\\).", ["Développe s'il le faut, puis passe tout du même côté : \\(\\ldots = 0\\).", "Lis \\(a\\), \\(b\\) et \\(c\\) avec leur signe, puis calcule \\(\\Delta\\)."],
"\\(x^2 = 3x + 4\\) devient \\(x^2 - 3x - 4 = 0\\) : \\(a = 1\\), \\(b = -3\\), \\(c = -4\\).");
RAPX.both("ensembles", /^(inter|inter-compte|union|complement|difference|inter-infini)$/, "opérations sur les intervalles.", ["Dessine les intervalles sur une même droite graduée.",
"\\(\\cap\\) : la partie commune ; \\(\\cup\\) : tout ce qui est dans l'un ou l'autre ; \\(A \\setminus B\\) : dans \\(A\\) mais pas dans \\(B\\) ; complémentaire : le reste de \\(\\mathbb{R}\\).", "Regarde chaque borne : comprise ou exclue."],
"\\([0 \\,;\\, 5] \\cap [3 \\,;\\, 8[ = [3 \\,;\\, 5]\\).");
RAPX.both("f2", /^(canonique-lue|a-sommet-point|a-zeros-f0)$/, "retrouver l'expression d'une parabole.", ["Lis le sommet \\((h \\,;\\, k)\\) : \\(f(x) = a(x - h)^2 + k\\).", "Trouve \\(a\\) avec un autre point lisible (souvent l'ordonnée à l'origine) ; ouverte vers le haut : \\(a > 0\\)."],
"sommet \\((1 \\,;\\, 2)\\) et point \\((0 \\,;\\, 5)\\) : \\(a \\cdot 1 + 2 = 5\\).");
RAPX.both("lectgraph", /^(valeur-min|valeur-max|max-intervalle|min-intervalle|decroissance|max-local|symetrie|variations)$/, "extremums et variations.", ["Maximum : l'ordonnée du point le plus haut (une valeur de \\(y\\)) ; il est atteint en son abscisse.",
"Croissante là où la courbe monte (de gauche à droite), décroissante là où elle descend.", "Sur un intervalle, ne regarde que la partie de la courbe au-dessus de cet intervalle."], "");
RAPX.both("pyth", /^(repere|repere-inv|repere-isocele|repere-param)$/, "une distance dans un repère.", ["Écarts : \\(\\Delta x = x_B - x_A\\) et \\(\\Delta y = y_B - y_A\\) (le signe ne compte pas : on les élève au carré).", "Pythagore : \\(AB^2 = \\Delta x^2 + \\Delta y^2\\), puis la racine."],
"\\(A(1 \\,;\\, 2)\\), \\(B(4 \\,;\\, 6)\\) : \\(AB^2 = 3^2 + 4^2 = 25\\), \\(AB = 5\\).");
RAPX.both("thales", /^papillon/, "la configuration papillon.", ["Les droites \\((MR)\\) et \\((NT)\\) se coupent en \\(S\\), avec \\((MN) \\parallel (RT)\\) : les triangles \\(SMN\\) et \\(SRT\\) sont tête-bêche.",
"Mêmes rapports : \\(\\frac{SM}{SR} = \\frac{SN}{ST} = \\frac{MN}{RT}\\) (côté du petit triangle sur le côté correspondant du grand)."], "si \\(SR = 2 \\cdot SM\\), alors \\(RT = 2 \\cdot MN\\).");
RAPX.both("etudefct", /^nombre-solutions$/, "le nombre de solutions de \\(f(x) = m\\).", ["Dresse le tableau de variations (valeurs des extremums et limites).", "Compte combien de fois la courbe traverse la droite horizontale \\(y = m\\)."], "");

