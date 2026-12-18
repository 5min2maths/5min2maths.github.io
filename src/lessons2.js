// Rappels de cours réécrits (13.11, retour de l'utilisateur : « pas clair ») : une idée par phrase (affichage
// une phrase par ligne), exemples rédigés comme de petits corrigés, figure pour la géométrie.
// Chargé après lessons.js : remplace les rappels correspondants. Format : [titre, intro, règle, exemples, piège].
const LESSONS_V2 = {
  // ===================== 11e =====================
  proba: ["Probabilités", "Une probabilité mesure la chance qu'un événement se produise : c'est un nombre entre 0 et 1.",
    "Quand toutes les issues ont la même chance, \\(P = \\frac{\\text{nombre de cas favorables}}{\\text{nombre de cas possibles}}\\). Pour deux tirages successifs, on dessine un arbre et on multiplie les probabilités le long d'une branche. Sans remise, le nombre de boules diminue d'une unité au deuxième tirage.",
    ["Un dé : 3 faces paires sur 6, donc \\(P(\\text{pair}) = \\frac{3}{6} = \\frac{1}{2}\\).",
      "Urne de 3 rouges et 2 bleues, deux tirages sans remise : \\(P(\\text{deux rouges}) = \\frac{3}{5} \\cdot \\frac{2}{4} = \\frac{3}{10}\\)."],
    "Avec deux dés, la somme 7 a 6 cas sur 36 : il faut compter les couples (1 ; 6) et (6 ; 1) séparément."],
  volcone: ["Volumes : pyramide, cône, boule", "Un solide « pointu » contient le tiers du solide droit qui a la même base et la même hauteur.",
    "Pyramide et cône : \\(V = \\frac{1}{3} \\cdot A_{\\text{base}} \\cdot h\\). Pour un cône, la base est un disque : \\(V = \\frac{1}{3}\\pi r^2 h\\). Boule de rayon \\(r\\) : \\(V = \\frac{4}{3}\\pi r^3\\).",
    ["Cône de rayon 3 et de hauteur 4 : \\(V = \\frac{1}{3} \\cdot \\pi \\cdot 9 \\cdot 4 = 12\\pi\\).",
      "Boule de rayon 3 : \\(V = \\frac{4}{3} \\cdot \\pi \\cdot 27 = 36\\pi\\)."],
    "La hauteur \\(h\\) d'un cône n'est pas la génératrice (le côté oblique). Si on donne la génératrice, on calcule d'abord \\(h\\) avec Pythagore."],
  gquot: ["Grandeurs quotients", "Vitesse, masse volumique et débit se calculent tous par une division.",
    "Vitesse : \\(v = \\frac{d}{t}\\). Masse volumique : \\(\\rho = \\frac{m}{V}\\). Débit : \\(\\frac{\\text{volume}}{\\text{durée}}\\). Chaque formule se retourne : \\(d = v \\cdot t\\), \\(m = \\rho \\cdot V\\). Pour passer des km/h aux m/s, on divise par \\(3{,}6\\).",
    ["\\(72\\ \\text{km/h} = 72 : 3{,}6 = 20\\ \\text{m/s}\\).",
      "Aluminium (\\(\\rho = 2{,}7\\ \\text{g/cm}^3\\)), \\(10\\ \\text{cm}^3\\) : \\(m = 2{,}7 \\cdot 10 = 27\\ \\text{g}\\)."],
    "Les unités doivent aller ensemble : des litres avec des L/min, des cm³ avec des g/cm³."],
  thales: ["Le théorème de Thalès", "Deux triangles emboîtés, avec deux côtés parallèles, ont la même forme.",
    "Si \\(D\\) est sur \\([AB]\\), \\(E\\) sur \\([AC]\\) et \\((DE) \\parallel (BC)\\), alors \\(\\frac{AD}{AB} = \\frac{AE}{AC} = \\frac{DE}{BC}\\). Chaque rapport compare le petit triangle \\(ADE\\) au grand triangle \\(ABC\\).",
    ["\\(AD = 2\\), \\(AB = 6\\), \\(BC = 9\\) : \\(\\frac{DE}{9} = \\frac{2}{6}\\), donc \\(DE = 3\\)."],
    "On compare \\(AD\\) à \\(AB\\) (le côté entier), pas à \\(DB\\)."],
  idrem: ["Les identités remarquables", "Trois développements qui reviennent sans cesse : à savoir par cœur.",
    "\\((a + b)^2 = a^2 + 2ab + b^2\\). \\((a - b)^2 = a^2 - 2ab + b^2\\). \\((a + b)(a - b) = a^2 - b^2\\). Le terme \\(2ab\\) s'appelle le double produit.",
    ["\\((x + 4)^2 = x^2 + 2 \\cdot x \\cdot 4 + 16 = x^2 + 8x + 16\\).",
      "\\((2x - 3)^2 = 4x^2 - 12x + 9\\).",
      "\\((x + 6)(x - 6) = x^2 - 36\\)."],
    "\\((x + 3)^2 \\ne x^2 + 9\\) : il manque le double produit \\(6x\\)."],
  factor: ["Factoriser", "Factoriser, c'est le contraire de développer : on transforme une somme en produit.",
    "D'abord, on met en évidence le plus grand facteur commun. Ensuite, on cherche une identité remarquable lue à l'envers : \\(a^2 - b^2 = (a - b)(a + b)\\) et \\(a^2 + 2ab + b^2 = (a + b)^2\\). On vérifie en redéveloppant.",
    ["\\(4x^2 - 8x = 4x(x - 2)\\).", "\\(x^2 - 49 = (x - 7)(x + 7)\\).", "\\(x^2 + 6x + 9 = (x + 3)^2\\)."],
    "Une somme de deux carrés, comme \\(x^2 + 9\\), ne se factorise pas."],
  formule: ["Transformer une formule", "Isoler une lettre, c'est résoudre une équation dont cette lettre est l'inconnue.",
    "On fait la même opération des deux côtés de l'égalité. On défait d'abord ce qui est le plus « à l'extérieur » de la lettre cherchée.",
    ["\\(v = \\frac{d}{t}\\) : on multiplie par \\(t\\), donc \\(d = v \\cdot t\\).",
      "\\(A = \\frac{b \\cdot h}{2}\\) : on multiplie par 2, puis on divise par \\(b\\), donc \\(h = \\frac{2A}{b}\\)."],
    "Dans \\(P = 2(x + y)\\), on divise d'abord par 2, puis on soustrait \\(y\\) : \\(x = \\frac{P}{2} - y\\)."],
  eq2: ["Équations produit nul", "Un produit vaut zéro seulement si l'un de ses facteurs vaut zéro.",
    "On ramène tout d'un côté pour obtenir « … = 0 ». On factorise. On écrit que chaque facteur vaut 0 et on résout chaque petite équation.",
    ["\\((x - 2)(x + 5) = 0\\) : \\(x - 2 = 0\\) ou \\(x + 5 = 0\\), donc \\(x = 2\\) ou \\(x = -5\\).",
      "\\(x^2 = 3x\\) : \\(x^2 - 3x = 0\\), \\(x(x - 3) = 0\\), donc \\(x = 0\\) ou \\(x = 3\\)."],
    "Ne divise jamais les deux membres par \\(x\\) : tu perdrais la solution \\(x = 0\\)."],
  eq2disc: ["Le discriminant", "Une méthode qui marche pour toute équation \\(ax^2 + bx + c = 0\\).",
    "On calcule \\(\\Delta = b^2 - 4ac\\). Si \\(\\Delta > 0\\), il y a deux solutions : \\(x = \\frac{-b - \\sqrt{\\Delta}}{2a}\\) et \\(x = \\frac{-b + \\sqrt{\\Delta}}{2a}\\). Si \\(\\Delta = 0\\), une seule solution : \\(x = \\frac{-b}{2a}\\). Si \\(\\Delta < 0\\), aucune solution.",
    ["\\(x^2 - 5x + 6 = 0\\) : \\(a = 1\\), \\(b = -5\\), \\(c = 6\\), \\(\\Delta = 25 - 24 = 1\\), donc \\(x = \\frac{5 - 1}{2} = 2\\) ou \\(x = \\frac{5 + 1}{2} = 3\\).",
      "\\(x^2 + x + 1 = 0\\) : \\(\\Delta = 1 - 4 = -3 < 0\\), aucune solution."],
    "Attention au signe de \\(b\\) : si \\(b = -5\\), alors \\(-b = 5\\) et \\(b^2 = 25\\)."],
  sys2: ["Systèmes de deux équations", "Deux inconnues : il faut deux équations.",
    "Méthode par combinaison : on additionne ou on soustrait les deux équations pour faire disparaître une inconnue. Méthode par substitution : on isole une inconnue dans une équation et on la remplace dans l'autre. On termine en vérifiant le couple dans les deux équations.",
    ["\\(x + y = 7\\) et \\(x - y = 1\\) : en additionnant, \\(2x = 8\\), donc \\(x = 4\\), puis \\(y = 7 - 4 = 3\\)."],
    "On répond par un couple : \\(x\\) d'abord, puis \\(y\\)."],
  /* 24.11 : la notion angles couvre les parallèles et le cercle (curriculum « Angles : parallèles, cercle », ch11_ang.js) */
  angles: ["Angles : parallèles, cercle", "Avec deux parallèles et une sécante, ou dans un cercle, certains angles sont égaux ou liés.",
    "Deux parallèles coupées par une sécante : les angles alternes-internes (et les angles correspondants) sont égaux ; deux angles entre les parallèles, du même côté de la sécante, sont supplémentaires : leur somme vaut 180°. Dans un cercle, l'angle au centre vaut le double de l'angle inscrit qui intercepte le même arc. Deux angles inscrits qui interceptent le même arc sont égaux. Un angle inscrit dans un demi-cercle est droit.",
    ["Parallèles et sécante : un angle de 70° a un alterne-interne de 70° ; l'angle entre les parallèles, du même côté de la sécante, mesure 110°.",
      "Angle inscrit de 35° : l'angle au centre qui intercepte le même arc mesure 70°.",
      "Si \\([AB]\\) est un diamètre et \\(C\\) un point du cercle, l'angle en \\(C\\) est droit. Avec \\(\\widehat{CAB} = 60°\\), on trouve \\(\\widehat{CBA} = 180° - 90° - 60° = 30°\\) (2e figure)."],
    "Vérifie que les deux angles interceptent bien le même arc."],
  simil: ["Agrandir, réduire", "Deux figures semblables ont la même forme : l'une est un agrandissement de l'autre.",
    "Si les longueurs sont multipliées par \\(k\\), les aires sont multipliées par \\(k^2\\). Les volumes sont multipliés par \\(k^3\\).",
    ["Rapport \\(k = 3\\) : une aire de 5 cm² devient \\(5 \\cdot 9 = 45\\) cm².",
      "Maquette à l'échelle \\(1\\,:\\,10\\) : le volume réel est \\(10^3 = 1000\\) fois plus grand."],
    "Doubler les longueurs ne double pas l'aire : elle est multipliée par 4."],
  pythrec: ["Le triangle est-il rectangle ?", "Le théorème de Pythagore fonctionne aussi dans l'autre sens.",
    "On repère le plus grand côté \\(c\\). On compare \\(c^2\\) et \\(a^2 + b^2\\). S'ils sont égaux, le triangle est rectangle (réciproque de Pythagore). S'ils sont différents, il ne l'est pas (contraposée).",
    ["Côtés 5, 12, 13 : \\(13^2 = 169\\) et \\(5^2 + 12^2 = 25 + 144 = 169\\) : rectangle.",
      "Côtés 5, 7, 9 : \\(9^2 = 81\\) et \\(5^2 + 7^2 = 74\\) : pas rectangle."],
    "C'est toujours le plus grand côté qu'on met seul de son côté."],
  airepyr: ["Aire d'une pyramide régulière", "Les faces latérales d'une pyramide régulière sont des triangles isocèles identiques.",
    "L'apothème \\(a\\) est la hauteur d'une face latérale. Base carrée de côté \\(c\\) : aire latérale \\(= 4 \\cdot \\frac{c \\cdot a}{2} = 2ca\\). Aire totale \\(=\\) aire latérale \\(+ c^2\\). Si on connaît la hauteur \\(h\\) de la pyramide : \\(a^2 = h^2 + \\left(\\frac{c}{2}\\right)^2\\).",
    ["\\(c = 6\\), \\(h = 4\\) : \\(a^2 = 16 + 9 = 25\\), donc \\(a = 5\\).", "Aire latérale : \\(2 \\cdot 6 \\cdot 5 = 60\\). Aire totale : \\(60 + 36 = 96\\)."],
    "L'apothème n'est ni la hauteur de la pyramide, ni l'arête oblique."],
  volcomp: ["Solides composés", "Un solide compliqué est un assemblage de solides simples.",
    "On découpe le solide en morceaux connus et on additionne leurs volumes. Cylindre : \\(\\pi r^2 h\\). Cône : \\(\\frac{1}{3}\\pi r^2 h\\). Demi-boule : \\(\\frac{2}{3}\\pi r^3\\). Pyramide : \\(\\frac{1}{3} A_{\\text{base}} \\cdot h\\).",
    ["Cylindre (\\(r = 3\\), \\(h = 5\\)) surmonté d'un cône de hauteur 4 : \\(45\\pi + 12\\pi = 57\\pi\\)."],
    "Garde \\(\\pi\\) dans les calculs : on n'arrondit qu'à la fin."],
  volmanq: ["Retrouver une dimension", "Une formule de volume est une équation : on peut y isoler n'importe quelle lettre.",
    "On écrit la formule. On remplace les valeurs connues. On isole la dimension cherchée.",
    ["Cylindre : \\(V = 45\\pi\\) et \\(r = 3\\). \\(\\pi \\cdot 9 \\cdot h = 45\\pi\\), donc \\(h = 5\\).",
      "Cône : \\(V = 12\\pi\\) et \\(h = 4\\). \\(\\frac{1}{3}\\pi r^2 \\cdot 4 = 12\\pi\\), donc \\(r^2 = 9\\) et \\(r = 3\\)."],
    "Pour un cône ou une pyramide, n'oublie pas le \\(\\frac{1}{3}\\) : on multiplie d'abord par 3."],
  ucomp: ["Unités composées", "Une unité comme km/h contient deux unités : on convertit chacune.",
    "\\(1\\ \\text{m/s} = 3{,}6\\ \\text{km/h}\\). Des km/h aux m/s, on divise par \\(3{,}6\\). Des m/s aux km/h, on multiplie par \\(3{,}6\\). \\(1\\ \\text{g/cm}^3 = 1000\\ \\text{kg/m}^3\\).",
    ["\\(72\\ \\text{km/h} = 72 : 3{,}6 = 20\\ \\text{m/s}\\).", "\\(2{,}7\\ \\text{g/cm}^3 = 2700\\ \\text{kg/m}^3\\)."],
    "Une même vitesse s'écrit avec un nombre plus petit en m/s qu'en km/h."],
  parenth: ["Supprimer des parenthèses", "Tout dépend du signe écrit devant la parenthèse.",
    "Devant la parenthèse, un \\(+\\) : on recopie l'intérieur tel quel. Devant la parenthèse, un \\(-\\) : on change le signe de chaque terme de l'intérieur. Ensuite, on réduit.",
    ["\\(5 + (2x - 3) = 5 + 2x - 3 = 2x + 2\\).", "\\(x - (3 - 2x) = x - 3 + 2x = 3x - 3\\)."],
    "\\(-(3 - 2x) = -3 + 2x\\) : tous les signes changent, pas seulement le premier."],
  eq2fact: ["Résoudre en factorisant", "Beaucoup d'équations du 2e degré se résolvent sans formule.",
    "On ramène tout d'un côté pour obtenir « … = 0 ». On factorise : mise en évidence ou identité remarquable. On écrit que chaque facteur vaut 0.",
    ["\\(x^2 - 5x = 0\\) : \\(x(x - 5) = 0\\), donc \\(x = 0\\) ou \\(x = 5\\).",
      "\\(x^2 = 49\\) : \\(x^2 - 49 = (x - 7)(x + 7) = 0\\), donc \\(x = 7\\) ou \\(x = -7\\)."],
    "\\(x^2 = 49\\) a deux solutions : 7 et \\(-7\\)."],
  probeq2: ["Problèmes du 2e degré", "Certains problèmes mènent à une équation qui contient \\(x^2\\).",
    "On choisit l'inconnue. On traduit l'énoncé en équation. On la ramène à \\(ax^2 + bx + c = 0\\) et on la résout. On garde seulement les solutions qui ont un sens (pas de longueur négative).",
    ["Rectangle dont la longueur dépasse la largeur de 3, aire 40 : \\(x(x + 3) = 40\\), soit \\(x^2 + 3x - 40 = 0\\), \\((x - 5)(x + 8) = 0\\). La largeur vaut 5."],
    "L'équation a souvent deux solutions, mais le problème n'en garde qu'une."],
  cercthales: ["Cercle de Thalès, tangente", "Deux angles droits à repérer dans un cercle.",
    "Si \\([AB]\\) est un diamètre et \\(C\\) un point du cercle, le triangle \\(ABC\\) est rectangle en \\(C\\). La tangente au cercle en un point \\(T\\) est perpendiculaire au rayon \\([OT]\\). Dans les deux cas, on peut ensuite utiliser Pythagore.",
    ["\\([AB]\\) diamètre et \\(\\widehat{A} = 35°\\) : l'angle en \\(C\\) est droit, donc \\(\\widehat{B} = 90° - 35° = 55°\\).",
      "Rayon \\(OT = 5\\) et \\(OP = 13\\) : le triangle \\(OTP\\) est rectangle en \\(T\\), donc \\(PT = \\sqrt{13^2 - 5^2} = 12\\)."],
    "L'angle droit est au point du cercle (\\(C\\) ou \\(T\\)), pas au centre."],
  thalesrec: ["Les droites sont-elles parallèles ?", "Le théorème de Thalès fonctionne aussi dans l'autre sens.",
    "On calcule \\(\\frac{AD}{AB}\\) et \\(\\frac{AE}{AC}\\). S'ils sont égaux (et les points dans le même ordre), alors \\((DE) \\parallel (BC)\\). S'ils sont différents, les droites ne sont pas parallèles.",
    ["\\(AD = 4\\), \\(AB = 10\\), \\(AE = 6\\), \\(AC = 15\\) : \\(\\frac{4}{10} = \\frac{6}{15} = 0{,}4\\), donc parallèles.",
      "\\(AD = 4\\), \\(AB = 10\\), \\(AE = 6\\), \\(AC = 14\\) : \\(0{,}4 \\ne 0{,}43\\), donc pas parallèles."],
    "Les deux rapports doivent être construits de la même façon : côté du petit triangle sur le côté correspondant du grand triangle (même sommet A)."], /* 14.12 (lecteur critique France 3e ch13) : « petit côté sur grand côté » est faux en configuration papillon */
  sysprob: ["Deux inconnues, deux équations", "Chaque information de l'énoncé donne une équation.",
    "On nomme les deux inconnues \\(x\\) et \\(y\\). On écrit une équation par information. On résout le système. On vérifie dans l'énoncé et on répond à la question posée.",
    ["Poules et lapins : 11 têtes et 30 pattes. \\(x + y = 11\\) et \\(2x + 4y = 30\\). En soustrayant deux fois la première : \\(2y = 8\\), donc 4 lapins et 7 poules."],
    "On ne demande pas toujours les deux inconnues : relis la question."],
  denombr: ["Dénombrer", "Compter toutes les possibilités sans les écrire une à une.",
    "Si on choisit d'abord parmi \\(a\\) possibilités, puis parmi \\(b\\), il y a \\(a \\cdot b\\) possibilités (c'est un arbre). Si un élément ne peut pas être repris, le nombre de choix diminue de 1 à chaque étape.",
    ["3 entrées, 4 plats, 2 desserts : \\(3 \\cdot 4 \\cdot 2 = 24\\) menus.",
      "Codes de 3 chiffres différents choisis parmi 5 : \\(5 \\cdot 4 \\cdot 3 = 60\\) codes."],
    "Entre 5 personnes, il y a \\(\\frac{5 \\cdot 4}{2} = 10\\) poignées de main : chaque poignée a été comptée deux fois."],
  // ===================== 1re (sec. II) =====================
  polyop: ["Développer et réduire", "Développer, c'est transformer un produit en somme.",
    "Chaque terme de la première parenthèse multiplie chaque terme de la seconde. On utilise les identités quand on les reconnaît : \\((a \\pm b)^2 = a^2 \\pm 2ab + b^2\\) et \\((a + b)(a - b) = a^2 - b^2\\). Devant une parenthèse précédée de \\(-\\), on change tous les signes. Pour finir, on réduit et on ordonne.",
    ["\\((2x - 1)^2 - (x + 3)(x - 3)\\) : \\((4x^2 - 4x + 1) - (x^2 - 9)\\).", "On supprime les parenthèses : \\(4x^2 - 4x + 1 - x^2 + 9 = 3x^2 - 4x + 10\\)."],
    "Mets le produit entre parenthèses avant de soustraire : \\(-(x^2 - 9) = -x^2 + 9\\)."],
  factor2: ["Factoriser au maximum", "On cherche à écrire une somme comme un produit de facteurs les plus simples possible.",
    "Étape 1 : mise en évidence d'un facteur commun. Étape 2 : identités remarquables (\\(a^2 - b^2\\), carrés parfaits). Étape 3 : trinôme, méthode \\(m\\) et \\(n\\) : pour \\(ax^2 + bx + c\\), on cherche deux nombres \\(m\\) et \\(n\\) tels que \\(m + n = b\\) et \\(m \\cdot n = a \\cdot c\\) ; on écrit \\(ax^2 + mx + nx + c\\) et on groupe (si \\(a = 1\\) : \\(x^2 + bx + c = (x + m)(x + n)\\)). Étape 4 : groupements de termes. On recommence tant qu'un facteur peut encore se factoriser.",
    ["\\(3x^2 - 12 = 3(x^2 - 4) = 3(x - 2)(x + 2)\\).", "\\(2x^2 + 7x + 3\\) : \\(m + n = 7\\), \\(m \\cdot n = 2 \\cdot 3 = 6\\), donc \\(m = 1\\), \\(n = 6\\) : \\(2x^2 + x + 6x + 3 = x(2x + 1) + 3(2x + 1) = (2x + 1)(x + 3)\\).",
      "\\(x^3 + 2x^2 - 9x - 18 = x^2(x + 2) - 9(x + 2) = (x + 2)(x^2 - 9) = (x + 2)(x - 3)(x + 3)\\)."],
    "\\(3(x^2 - 4)\\) n'est pas fini : \\(x^2 - 4\\) se factorise encore."],
  eq3: ["Équations de degré 3", "On se ramène à un produit nul.",
    "On met tout d'un côté (« … = 0 »). On met \\(x\\) (ou \\(x^2\\)) en évidence. On factorise ce qui reste. On écrit que chaque facteur vaut 0.",
    ["\\(x^3 - 4x = 0\\) : \\(x(x^2 - 4) = x(x - 2)(x + 2) = 0\\), donc \\(x = 0\\), \\(x = 2\\) ou \\(x = -2\\)."],
    "Ne divise pas par \\(x\\) : tu perdrais la solution \\(x = 0\\)."],
  sys3: ["Systèmes à trois inconnues", "Trois équations pour trois inconnues.",
    "On élimine \\(x\\) dans deux des équations (par combinaison). On obtient un système de deux équations en \\(y\\) et \\(z\\), qu'on résout. On remonte ensuite pour trouver \\(x\\). On vérifie le triplet dans les trois équations.",
    ["Système « en escalier » : \\(z = 2\\), puis \\(y + z = 5\\) donne \\(y = 3\\), puis \\(x + y + z = 6\\) donne \\(x = 1\\)."],
    "Réponds dans l'ordre : \\(x\\), puis \\(y\\), puis \\(z\\)."],
  domaine: ["Domaine de définition", "Le domaine est l'ensemble des nombres \\(x\\) pour lesquels on peut calculer \\(f(x)\\).",
    "Deux interdits : on ne divise pas par 0, et on ne prend pas la racine carrée d'un nombre négatif. Un dénominateur doit donc être différent de 0. Une expression sous une racine doit être positive ou nulle.",
    ["\\(f(x) = \\frac{1}{x - 2}\\) : \\(x - 2 \\ne 0\\), donc \\(D = \\mathbb{R} \\setminus \\{2\\}\\).",
      "\\(f(x) = \\sqrt{x - 2}\\) : \\(x - 2 \\ge 0\\), donc \\(D = [2 \\, ; +\\infty[\\)."],
    "Pour \\(\\frac{\\sqrt{x - 1}}{x - 3}\\), il faut les deux conditions à la fois : \\(x \\ge 1\\) et \\(x \\ne 3\\)."],
  fimg: ["Images et préimages", "Une fonction associe à chaque nombre \\(x\\) un seul nombre \\(f(x)\\), son image.",
    "Pour l'image de \\(a\\), on remplace \\(x\\) par \\(a\\) et on calcule \\(f(a)\\). Pour les préimages de \\(b\\), on résout l'équation \\(f(x) = b\\). Un nombre peut avoir plusieurs préimages, ou aucune.",
    ["\\(f(x) = x^2 - 3\\) : l'image de 2 est \\(f(2) = 4 - 3 = 1\\).",
      "Préimages de 6 : \\(x^2 - 3 = 6\\), \\(x^2 = 9\\), donc \\(x = 3\\) ou \\(x = -3\\)."],
    "Remplace \\(x\\) par un nombre négatif entre parenthèses : \\((-3)^2 = 9\\)."],
  f2: ["La parabole", "Le graphe de \\(f(x) = ax^2 + bx + c\\) est une parabole, tournée vers le haut si \\(a > 0\\), vers le bas si \\(a < 0\\).",
    "Ordonnée à l'origine : \\(c\\). Zéros : les solutions de \\(f(x) = 0\\). Sommet : \\(x_S = -\\frac{b}{2a}\\), puis \\(y_S = f(x_S)\\). Le sommet est exactement au milieu des deux zéros.",
    ["\\(f(x) = x^2 - 4x + 3\\) : \\(x_S = \\frac{4}{2} = 2\\) et \\(f(2) = -1\\), donc sommet \\((2 \\, ; -1)\\).",
      "Zéros : \\(x^2 - 4x + 3 = (x - 1)(x - 3) = 0\\), donc 1 et 3 (et 2 est bien au milieu)."],
    "Le sommet se donne par ses deux coordonnées : \\(x\\) puis \\(y\\)."],
  f2expr: ["Retrouver l'expression d'une parabole", "Il faut trois informations pour connaître une parabole.",
    "Si on connaît les zéros \\(x_1\\) et \\(x_2\\) : \\(f(x) = a(x - x_1)(x - x_2)\\). Si on connaît le sommet \\((h \\, ; k)\\) : \\(f(x) = a(x - h)^2 + k\\). Dans les deux cas, un point de plus permet de calculer \\(a\\).",
    ["Zéros \\(-1\\) et \\(3\\), et \\(f(0) = -6\\) : \\(f(x) = a(x + 1)(x - 3)\\), \\(f(0) = -3a = -6\\), donc \\(a = 2\\).", "D'où \\(f(x) = 2(x + 1)(x - 3) = 2x^2 - 4x - 6\\)."],
    "Connaître les zéros ne suffit pas : il faut encore trouver \\(a\\)."],
  inter: ["Intersection de deux graphes", "Deux graphes se coupent là où les deux fonctions ont la même valeur.",
    "On résout \\(f(x) = g(x)\\) : on met tout d'un côté, puis on factorise ou on utilise le discriminant. Les solutions sont les abscisses des points d'intersection. Pour les ordonnées, on calcule \\(f\\) (ou \\(g\\)) en ces abscisses.",
    ["\\(x^2 = x + 2\\) : \\(x^2 - x - 2 = (x - 2)(x + 1) = 0\\), donc \\(x = 2\\) ou \\(x = -1\\).", "Points d'intersection : \\((2 \\, ; 4)\\) et \\((-1 \\, ; 1)\\)."],
    "Si on demande les points, il faut les deux coordonnées."],
  ineq2: ["Inéquations du 2e degré", "On cherche où une parabole est au-dessus ou au-dessous de l'axe des \\(x\\).",
    "On ramène tout d'un côté pour comparer le trinôme \\(ax^2 + bx + c\\) à 0. On cherche les zéros. Entre les zéros, le trinôme a le signe contraire de \\(a\\). À l'extérieur des zéros, il a le signe de \\(a\\).",
    ["\\((x - 1)(x - 4) \\le 0\\) : \\(a = 1 > 0\\), le trinôme est négatif entre les zéros, donc \\(S = [1 \\, ; 4]\\).",
      "\\(x^2 - 5x + 4 > 0\\) : mêmes zéros, positif à l'extérieur, donc \\(S = ]-\\infty \\, ; 1[ \\cup ]4 \\, ; +\\infty[\\)."],
    "S'il n'y a pas de zéro (\\(\\Delta < 0\\)), le signe est toujours celui de \\(a\\) : \\(S = \\mathbb{R}\\) ou \\(S = \\varnothing\\)."],
  racinv: ["Racine carrée et inverse", "Deux fonctions de référence avec des « interdits ».",
    "\\(\\sqrt{x}\\) n'existe que pour \\(x \\ge 0\\). \\(\\frac{1}{x}\\) n'existe que pour \\(x \\ne 0\\). Pour résoudre \\(\\sqrt{x} = \\ldots\\), on élève au carré, puis on vérifie chaque solution. Pour \\(\\frac{1}{x} = \\ldots\\), on multiplie par \\(x\\).",
    ["\\(\\sqrt{x} = x - 2\\) : \\(x = (x - 2)^2\\), \\(x^2 - 5x + 4 = 0\\), donc \\(x = 1\\) ou \\(x = 4\\).", "Vérification : \\(\\sqrt{4} = 2 = 4 - 2\\) ✓ mais \\(\\sqrt{1} = 1 \\ne -1\\) ✗. Seule solution : 4."],
    "Élever au carré peut ajouter de fausses solutions : vérifie toujours."],
  euclide: ["Hauteur et Euclide", "Dans un triangle rectangle, la hauteur issue de l'angle droit coupe l'hypoténuse en deux segments \\(p\\) et \\(q\\).",
    "Théorème de la hauteur : \\(h^2 = p \\cdot q\\). Théorème d'Euclide : chaque côté de l'angle droit, au carré, vaut sa projection multipliée par l'hypoténuse : \\(a^2 = p \\cdot c\\) et \\(b^2 = q \\cdot c\\). La projection de \\(a\\) est le segment \\(p\\) qui touche \\(a\\).",
    ["\\(p = 4\\) et \\(q = 9\\) : \\(h^2 = 36\\), donc \\(h = 6\\).", "\\(c = 13\\) et \\(p = 4\\) : \\(a^2 = 4 \\cdot 13 = 52\\), donc \\(a = \\sqrt{52}\\)."],
    "La hauteur part de l'angle droit et tombe perpendiculairement sur l'hypoténuse."],
  droitesrem: ["Droites remarquables", "Quatre familles de droites dans un triangle, chacune avec son point de rencontre.",
    "Les médianes (sommet → milieu du côté opposé) se coupent au centre de gravité \\(G\\), situé aux \\(\\frac{2}{3}\\) de chaque médiane depuis le sommet. Les médiatrices se coupent au centre du cercle circonscrit. Les bissectrices se coupent au centre du cercle inscrit. Les hauteurs se coupent à l'orthocentre.",
    ["Médiane de 9 cm : \\(CG = \\frac{2}{3} \\cdot 9 = 6\\) cm.", "Triangle rectangle : le centre du cercle circonscrit est le milieu de l'hypoténuse."],
    "Médiane (va au milieu du côté) et médiatrice (perpendiculaire au milieu) sont deux droites différentes."],
  trigo: ["Trigonométrie du triangle rectangle", "Dans un triangle rectangle, un angle aigu et les côtés sont liés.",
    "On repère l'hypoténuse (en face de l'angle droit), le côté opposé à l'angle \\(\\alpha\\) et le côté adjacent. \\(\\sin\\alpha = \\frac{\\text{opposé}}{\\text{hypoténuse}}\\). \\(\\cos\\alpha = \\frac{\\text{adjacent}}{\\text{hypoténuse}}\\). \\(\\tan\\alpha = \\frac{\\text{opposé}}{\\text{adjacent}}\\).",
    ["Hypoténuse 10 et angle 30° : côté opposé \\(= 10 \\cdot \\sin 30° = 5\\).", "Opposé 3 et adjacent 4 : \\(\\tan\\alpha = 0{,}75\\), donc \\(\\alpha \\approx 36{,}9°\\)."],
    "La calculatrice doit être en degrés."],
  exactes: ["Valeurs exactes", "On garde \\(\\sqrt{2}\\), \\(\\sqrt{3}\\) ou \\(\\pi\\) au lieu d'arrondir.",
    "Carré de côté \\(a\\) : diagonale \\(a\\sqrt{2}\\). Triangle équilatéral de côté \\(a\\) : hauteur \\(\\frac{a\\sqrt{3}}{2}\\). Son aire vaut \\(\\frac{a^2\\sqrt{3}}{4}\\).",
    ["Carré de côté 5 : diagonale \\(\\sqrt{25 + 25} = \\sqrt{50} = 5\\sqrt{2}\\).", "Triangle équilatéral de côté 6 : hauteur \\(\\sqrt{36 - 9} = \\sqrt{27} = 3\\sqrt{3}\\), aire \\(\\frac{6 \\cdot 3\\sqrt{3}}{2} = 9\\sqrt{3}\\)."],
    "\\(5\\sqrt{2} \\approx 7{,}07\\) n'est qu'une valeur approchée."],
  eqspec: ["Cas particuliers", "Une équation du premier degré n'a pas toujours une solution unique.",
    "Parfois, les termes en \\(x\\) disparaissent des deux côtés. Si l'égalité qui reste est fausse (comme \\(3 = 5\\)), il n'y a aucune solution. Si elle est vraie (comme \\(6 = 6\\)), tous les nombres sont solutions.",
    ["\\(2x + 3 = 2x + 5\\) donne \\(3 = 5\\) : aucune solution.", "\\(2(x + 3) = 2x + 6\\) donne \\(6 = 6\\) : tous les nombres sont solutions."],
    "« Aucune solution » et « \\(x = 0\\) » ne veulent pas dire la même chose."],
  f2trois: ["Trois points, une parabole", "Trois points (non alignés) déterminent une seule fonction du 2e degré.",
    "On écrit \\(f(x) = ax^2 + bx + c\\). Chaque point donne une équation en \\(a\\), \\(b\\), \\(c\\). Le point d'abscisse 0 donne directement \\(c\\). On résout le système pour trouver \\(a\\) et \\(b\\).",
    ["Points \\((0 \\, ; 1)\\), \\((1 \\, ; 2)\\), \\((-1 \\, ; 6)\\). Le premier donne \\(c = 1\\).", "Les deux autres : \\(a + b + 1 = 2\\) et \\(a - b + 1 = 6\\), donc \\(a = 3\\), \\(b = -2\\) et \\(f(x) = 3x^2 - 2x + 1\\)."],
    "Vérifie en recalculant l'image des trois points."],
  geocomb: ["Enchaîner les théorèmes", "Un problème de géométrie demande souvent deux étapes.",
    "On repère les triangles rectangles cachés dans la figure. Pythagore donne une longueur manquante. Écrire l'aire de deux façons donne une hauteur : \\(a \\cdot b = c \\cdot h\\). La trigonométrie donne un angle.",
    ["Triangle rectangle de côtés 3 et 4 : hypoténuse 5 (Pythagore).", "Aire : \\(\\frac{3 \\cdot 4}{2} = \\frac{5 \\cdot h}{2}\\), donc la hauteur sur l'hypoténuse vaut \\(h = 2{,}4\\)."],
    "Dans l'espace, dessine à part le triangle rectangle que tu utilises."],
  trigexact: ["Valeurs exactes ; pente", "Trois angles ont des sinus et cosinus à connaître par cœur.",
    "\\(\\sin 30° = \\frac{1}{2}\\) et \\(\\cos 30° = \\frac{\\sqrt{3}}{2}\\). \\(\\sin 45° = \\cos 45° = \\frac{\\sqrt{2}}{2}\\) et \\(\\tan 45° = 1\\). \\(\\sin 60° = \\frac{\\sqrt{3}}{2}\\) et \\(\\cos 60° = \\frac{1}{2}\\). La pente d'une route est la tangente de son angle avec l'horizontale.",
    ["Hypoténuse 10 et angle 30° : côté opposé \\(= 10 \\cdot \\frac{1}{2} = 5\\).", "Angle de 45° : \\(\\tan 45° = 1\\), soit une pente de \\(100\\,\\%\\)."],
    "Une pente de \\(100\\,\\%\\) n'est pas verticale : c'est un angle de \\(45°\\)."],
  // ===================== 2e (sec. II) =====================
  polydiv: ["Division de polynômes", "Comme pour les entiers : \\(P = Q \\cdot D + R\\), avec un reste plus petit que le diviseur.",
    "Le reste de la division de \\(P(x)\\) par \\((x - a)\\) vaut \\(P(a)\\). Si \\(P(a) = 0\\), la division tombe juste : \\(P\\) est divisible par \\((x - a)\\). Le schéma de Horner donne le quotient : on écrit les coefficients de \\(P\\), on abaisse le premier, puis à chaque colonne on multiplie par \\(a\\) et on ajoute le coefficient suivant. Le dernier nombre est le reste ; les autres sont les coefficients du quotient.",
    ["\\(P(x) = x^2 - 3x + 5\\) divisé par \\((x - 2)\\) : reste \\(P(2) = 4 - 6 + 5 = 3\\).", "Horner, \\(x^3 - 4x^2 + x + 6\\) par \\((x - 2)\\) : \\(1 \\;|\\; -4 \\;|\\; 1 \\;|\\; 6\\) donne \\(1 \\;|\\; -2 \\;|\\; -3 \\;|\\; 0\\) : quotient \\(x^2 - 2x - 3\\), reste 0."],
    "Diviser par \\((x + 1)\\), c'est calculer \\(P(-1)\\), pas \\(P(1)\\)."],
  polyfact: ["Racine évidente", "Pour factoriser un polynôme de degré 3, on cherche d'abord une racine « facile ».",
    "Une racine entière divise toujours le terme constant. On teste \\(\\pm 1\\), \\(\\pm 2\\), \\(\\pm 3\\)… parmi les diviseurs du terme constant. Si \\(P(a) = 0\\), on divise \\(P\\) par \\((x - a)\\). On factorise ensuite le quotient, qui est du 2e degré.",
    ["\\(P(x) = x^3 - 7x + 6\\) : \\(P(1) = 1 - 7 + 6 = 0\\).", "On divise par \\((x - 1)\\) : \\(x^2 + x - 6 = (x - 2)(x + 3)\\). Donc \\(P(x) = (x - 1)(x - 2)(x + 3)\\)."],
    "Pour une équation en \\(x^4\\) et \\(x^2\\) seulement, pose plutôt \\(X = x^2\\)."],
  fracrat: ["Fractions rationnelles", "Ce sont des fractions dont le numérateur et le dénominateur sont des polynômes.",
    "Pour simplifier, on factorise le numérateur et le dénominateur, puis on supprime les facteurs communs. Pour additionner, on met au même dénominateur. On note les valeurs interdites (dénominateur nul).",
    ["\\(\\frac{x^2 - 9}{x + 3} = \\frac{(x - 3)(x + 3)}{x + 3} = x - 3\\) (pour \\(x \\ne -3\\)).",
      "\\(\\frac{1}{x - 2} + \\frac{1}{x + 2} = \\frac{(x + 2) + (x - 2)}{(x - 2)(x + 2)} = \\frac{2x}{x^2 - 4}\\)."],
    "On simplifie des facteurs, jamais des termes : \\(\\frac{x + 3}{x} \\ne 3\\)."],
  eqrat: ["Équations rationnelles", "L'inconnue se trouve dans un dénominateur.",
    "Étape 1 : on note les valeurs interdites. Étape 2 : on multiplie par le dénominateur commun. Étape 3 : on résout l'équation obtenue. Étape 4 : on écarte les solutions interdites.",
    ["\\(\\frac{6}{x - 1} = 2\\) : valeur interdite 1. On multiplie : \\(6 = 2(x - 1)\\), donc \\(x = 4\\) (permis)."],
    "Une solution égale à une valeur interdite doit être rejetée."],
  /* 24.11 : ineq = inéquations du 1er degré (ch1c_sys.js, défis de la leçon active) ; le tableau des signes relève de ineqfrac et ineq2 */
  ineq: ["Inéquations du 1er degré", "Comme une équation, avec un sens à respecter.",
    "On isole \\(x\\) avec les mêmes opérations que pour une équation. En multipliant ou en divisant les deux membres par un nombre négatif, on retourne le sens de l'inégalité. La solution s'écrit « \\(x \\le 5\\) » ou avec un intervalle.",
    ["\\(3x - 4 \\le 11\\) : \\(3x \\le 15\\), donc \\(x \\le 5\\), soit \\(S = ]-\\infty \\, ; 5]\\).", "\\(-2x > 6\\) : on divise par \\(-2\\) et on retourne le sens, donc \\(x < -3\\)."],
    "\\(-2x > 6\\) donne \\(x < -3\\), pas \\(x > -3\\) : diviser par un nombre négatif retourne le sens."],
  recip: ["Réciproque et composition", "Deux façons d'enchaîner des fonctions.",
    "Composée : \\((f \\circ g)(x) = f(g(x))\\), on calcule d'abord \\(g\\). Réciproque : \\(f^{-1}\\) défait ce que fait \\(f\\). Pour la trouver, on écrit \\(y = f(x)\\), on isole \\(x\\), puis on échange les lettres.",
    ["\\(f(x) = 2x + 1\\) : \\(y = 2x + 1\\) donne \\(x = \\frac{y - 1}{2}\\), donc \\(f^{-1}(x) = \\frac{x - 1}{2}\\).", "Vérification : \\(f(3) = 7\\) et \\(f^{-1}(7) = 3\\)."],
    "\\(f \\circ g\\) et \\(g \\circ f\\) ne sont en général pas égales."],
  absval: ["Valeur absolue", "\\(|x|\\) est la distance entre \\(x\\) et 0 : elle n'est jamais négative.",
    "\\(|A| = b\\) avec \\(b > 0\\) donne deux cas : \\(A = b\\) ou \\(A = -b\\). Si \\(b = 0\\), une seule solution : \\(A = 0\\). Si \\(b < 0\\), aucune solution.",
    ["\\(|x - 3| = 5\\) : \\(x - 3 = 5\\) ou \\(x - 3 = -5\\), donc \\(x = 8\\) ou \\(x = -2\\)."],
    "\\(|x| = -2\\) n'a pas de solution : une distance n'est pas négative."],
  homog: ["Fonctions homographiques", "\\(f(x) = \\frac{ax + b}{cx + d}\\) a pour graphe une hyperbole.",
    "Asymptote verticale : là où le dénominateur s'annule, \\(x = -\\frac{d}{c}\\). Asymptote horizontale : le rapport des coefficients de \\(x\\), \\(y = \\frac{a}{c}\\). Zéro : là où le numérateur s'annule, \\(x = -\\frac{b}{a}\\). Réciproque : on pose \\(y = f(x)\\), on isole \\(x\\), puis on échange \\(x\\) et \\(y\\).",
    ["\\(f(x) = \\frac{2x + 1}{x - 3}\\) : asymptote verticale \\(x = 3\\), horizontale \\(y = 2\\), zéro \\(x = -\\frac{1}{2}\\).", "Réciproque : \\(y(x - 3) = 2x + 1 \\Rightarrow x(y - 2) = 3y + 1 \\Rightarrow f^{-1}(x) = \\frac{3x + 1}{x - 2}\\)."],
    "L'asymptote horizontale se lit sur les coefficients de \\(x\\), pas sur les constantes."],
  trigfn: ["Fonctions trigonométriques", "\\(f(x) = A \\sin(kx) + m\\) est une courbe qui se répète : une sinusoïde.",
    "L'amplitude est \\(|A|\\). La période est \\(\\frac{2\\pi}{k}\\) (ou \\(\\frac{360°}{k}\\)). Les valeurs vont de \\(m - |A|\\) à \\(m + |A|\\).",
    ["\\(f(x) = 3\\sin(2x)\\) : amplitude 3, période \\(\\frac{2\\pi}{2} = \\pi\\), valeurs de \\(-3\\) à 3.", "\\(g(x) = 2\\cos(x) + 1\\) : valeurs de \\(-1\\) à 3."],
    "Plus \\(k\\) est grand, plus la période est courte."],
  expo: ["Exponentielles", "Une grandeur multipliée chaque fois par le même nombre croît (ou décroît) exponentiellement.",
    "Pour résoudre \\(b^{\\ldots} = b^{\\ldots}\\), on écrit les deux membres avec la même base et on égale les exposants. Intérêts composés au taux \\(t\\) pendant \\(n\\) ans : le capital est multiplié par \\((1 + t)^n\\).",
    ["\\(2^x = 32\\) : \\(32 = 2^5\\), donc \\(x = 5\\).", "1000 CHF à \\(2\\,\\%\\) pendant 3 ans : \\(1000 \\cdot 1{,}02^3 \\approx 1061{,}21\\) CHF."],
    "\\(1{,}02^3\\), et non \\(1 + 0{,}02 \\cdot 3\\) : les intérêts rapportent eux aussi des intérêts."],
  log: ["Logarithmes", "Le logarithme répond à la question : « quel exposant faut-il ? »",
    "\\(\\log_b x = y\\) signifie \\(b^y = x\\). Pour résoudre \\(b^x = c\\), on écrit \\(x = \\frac{\\ln c}{\\ln b}\\). Propriétés : \\(\\log(ab) = \\log a + \\log b\\), \\(\\log\\frac{a}{b} = \\log a - \\log b\\), \\(\\log(a^n) = n \\log a\\). Sans base écrite, \\(\\log\\) est le logarithme en base 10 : \\(\\log 100 = 2\\).",
    ["\\(\\log_2 8 = 3\\), car \\(2^3 = 8\\).", "\\(2^x = 7\\) : \\(x = \\frac{\\ln 7}{\\ln 2} \\approx 2{,}81\\)."],
    "\\(\\log(a + b) \\ne \\log a + \\log b\\)."],
  trigcercle: ["Cercle trigonométrique", "Un cercle de rayon 1, centré à l'origine, sur lequel on place les angles.",
    "Le point associé à l'angle \\(\\alpha\\) a pour coordonnées \\((\\cos\\alpha \\, ; \\sin\\alpha)\\). Les angles se mesurent depuis l'axe des \\(x\\), dans le sens inverse des aiguilles d'une montre. \\(180° = \\pi\\) rad, donc \\(1° = \\frac{\\pi}{180}\\) rad. Valeurs à connaître : \\(\\cos 30° = \\sin 60° = \\frac{\\sqrt{3}}{2}\\), \\(\\cos 45° = \\sin 45° = \\frac{\\sqrt{2}}{2}\\), \\(\\cos 60° = \\sin 30° = \\frac{1}{2}\\) ; les autres angles s'en déduisent par symétrie, avec le signe du quadrant.",
    ["\\(90° = \\frac{\\pi}{2}\\) rad, \\(60° = \\frac{\\pi}{3}\\) rad.", "Point associé à 150° : \\(\\left(-\\frac{\\sqrt{3}}{2} \\, ; \\frac{1}{2}\\right)\\), car il est le symétrique de celui de 30°."],
    "Dans le 2e quadrant (entre 90° et 180°), le cosinus est négatif."],
  trigeq: ["Équations trigonométriques", "Sur un tour complet, il y a en général deux solutions.",
    "On trouve une première solution \\(x_1\\) (valeur connue ou calculatrice). \\(\\sin x = s\\) : la deuxième est \\(180° - x_1\\). \\(\\cos x = c\\) : la deuxième est \\(360° - x_1\\). \\(\\tan x = t\\) : la deuxième est \\(x_1 + 180°\\).",
    ["\\(\\sin x = \\frac{1}{2}\\) sur \\([0° \\, ; 360°[\\) : \\(x = 30°\\) ou \\(x = 180° - 30° = 150°\\)."],
    "Ne t'arrête pas à la première solution."],
  sinlaw: ["Triangle quelconque", "Sans angle droit, deux théorèmes remplacent Pythagore et la trigonométrie.",
    "Chaque côté porte le nom de l'angle qui lui fait face : \\(a\\) en face de \\(\\alpha\\). Théorème du sinus : \\(\\frac{a}{\\sin\\alpha} = \\frac{b}{\\sin\\beta} = \\frac{c}{\\sin\\gamma}\\) (utile si on connaît un côté et l'angle en face). Théorème du cosinus : \\(c^2 = a^2 + b^2 - 2ab\\cos\\gamma\\) (utile avec deux côtés et l'angle entre eux, ou avec les trois côtés pour trouver un angle : \\(\\cos\\gamma = \\frac{a^2 + b^2 - c^2}{2ab}\\)).",
    ["\\(a = 5\\), \\(b = 8\\), \\(\\gamma = 60°\\) : \\(c^2 = 25 + 64 - 80 \\cdot \\frac{1}{2} = 49\\), donc \\(c = 7\\)."],
    "Dans le théorème du cosinus, \\(\\gamma\\) est l'angle en face de \\(c\\), entre \\(a\\) et \\(b\\)."],
  cart: ["Distance et milieu", "Dans un repère, on calcule avec les coordonnées.",
    "Distance : \\(AB = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}\\). Milieu \\(M\\) de \\([AB]\\) : la moyenne des abscisses et la moyenne des ordonnées. Pente de \\((AB)\\) : \\(\\frac{y_B - y_A}{x_B - x_A}\\).",
    ["\\(A(1 \\, ; 2)\\) et \\(B(4 \\, ; 6)\\) : \\(AB = \\sqrt{9 + 16} = 5\\).", "Milieu de \\([AB]\\) : \\(M\\left(\\frac{1 + 4}{2} \\, ; \\frac{2 + 6}{2}\\right) = M(2{,}5 \\, ; 4)\\)."],
    "Dans la pente, garde le même ordre (B moins A) en haut et en bas."],
  droites: ["Équations de droites", "\\(y = mx + h\\) : \\(m\\) est la pente, \\(h\\) l'ordonnée à l'origine.",
    "Pente par deux points : \\(m = \\frac{y_B - y_A}{x_B - x_A}\\). On trouve ensuite \\(h\\) en remplaçant les coordonnées d'un point. Deux droites parallèles ont la même pente. Deux droites perpendiculaires ont des pentes dont le produit vaut \\(-1\\).",
    ["Par \\(A(1 \\, ; 3)\\) et \\(B(2 \\, ; 5)\\) : \\(m = \\frac{5 - 3}{2 - 1} = 2\\) ; avec \\(A\\) : \\(3 = 2 \\cdot 1 + h\\), donc \\(h = 1\\) et \\(y = 2x + 1\\).", "Perpendiculaire à \\(y = 2x\\) : pente \\(-\\frac{1}{2}\\)."],
    "Une droite verticale n'a pas de pente : son équation est \\(x = c\\)."],
  cercle: ["Équations de cercles", "Un cercle est l'ensemble des points à la même distance \\(r\\) d'un centre.",
    "Le cercle de centre \\((a \\, ; b)\\) et de rayon \\(r\\) a pour équation \\((x - a)^2 + (y - b)^2 = r^2\\). Si l'équation est développée, on complète les carrés pour retrouver le centre et le rayon.",
    ["\\((x - 1)^2 + (y + 2)^2 = 9\\) : centre \\((1 \\, ; -2)\\), rayon 3.", "\\(x^2 - 6x + y^2 = 0\\) : \\((x - 3)^2 - 9 + y^2 = 0\\), donc centre \\((3 \\, ; 0)\\) et rayon 3."],
    "Le second membre est \\(r^2\\) : rayon 3 si on lit 9."],
  triaire: ["Aire et distances", "Deux côtés et l'angle compris entre eux suffisent pour tout calculer.",
    "Aire du triangle : \\(\\frac{1}{2} \\cdot a \\cdot b \\cdot \\sin\\gamma\\), où \\(\\gamma\\) est l'angle entre les côtés \\(a\\) et \\(b\\). Troisième côté : \\(c^2 = a^2 + b^2 - 2ab\\cos\\gamma\\).",
    ["\\(a = 6\\), \\(b = 8\\), \\(\\gamma = 30°\\) : aire \\(= \\frac{1}{2} \\cdot 48 \\cdot \\frac{1}{2} = 12\\).", "\\(a = 3\\), \\(b = 8\\), \\(\\gamma = 60°\\) : \\(c^2 = 9 + 64 - 24 = 49\\), donc \\(c = 7\\)."],
    "L'angle utilisé doit être celui qui est compris entre les deux côtés."],
  droitesinter: ["Droites particulières", "Avec les équations de droites, on décrit les figures d'un triangle.",
    "Intersection de deux droites : on résout le système de leurs deux équations. Deux droites sont perpendiculaires quand le produit de leurs pentes vaut \\(-1\\). La médiatrice de \\([AB]\\) est perpendiculaire à \\((AB)\\) et passe par le milieu de \\([AB]\\). La hauteur issue de \\(C\\) est perpendiculaire à \\((AB)\\) et passe par \\(C\\).",
    ["\\(y = 2x + 1\\) et \\(y = -x + 4\\) : \\(2x + 1 = -x + 4\\), donc \\(x = 1\\) et \\(y = 3\\).", "\\((AB)\\) a pour pente \\(\\frac{1}{2}\\) : la médiatrice et la hauteur ont pour pente \\(-2\\)."],
    "La médiatrice passe par le milieu du segment ; la hauteur passe par le sommet opposé."],
  fracetage: ["Fractions à étages", "Une grande fraction dont le haut ou le bas contient d'autres fractions.",
    "Méthode 1 : on multiplie le haut et le bas de la grande fraction par un dénominateur commun des petites fractions. Méthode 2 : on écrit chaque étage comme une seule fraction, puis on multiplie par l'inverse du bas.",
    ["\\(\\dfrac{1 + \\frac{2}{x}}{1 - \\frac{2}{x}}\\) : on multiplie haut et bas par \\(x\\), on obtient \\(\\frac{x + 2}{x - 2}\\).", "\\(\\dfrac{\\frac{6}{x}}{\\frac{2}{x^2}} = \\frac{6}{x} \\cdot \\frac{x^2}{2} = 3x\\)."],
    "Tous les termes des deux étages sont multipliés, pas seulement les fractions."],
  // ===================== Maturité professionnelle =====================
  stats: ["Statistiques", "Résumer une série de données en quelques nombres.",
    "Moyenne : la somme des valeurs divisée par l'effectif. Médiane : la valeur du milieu de la série triée (la moyenne des deux valeurs du milieu si l'effectif est pair). Écart-type : la racine de la moyenne des carrés des écarts à la moyenne ; il mesure la dispersion.",
    ["Série 2 ; 4 ; 9 : moyenne \\(\\frac{15}{3} = 5\\), médiane 4.", "Écarts à la moyenne : \\(-3\\), \\(-1\\), 4 ; carrés 9, 1, 16 ; moyenne \\(\\frac{26}{3}\\) ; écart-type \\(\\sqrt{26/3} \\approx 2{,}94\\)."],
    "Trie la série avant de chercher la médiane."],
  // ===================== 9e =====================
  prio: ["Les priorités", "Dans un calcul, on n'effectue pas les opérations dans n'importe quel ordre.",
    "D'abord les calculs entre parenthèses. Ensuite les puissances. Puis les multiplications et les divisions, de gauche à droite. Enfin les additions et les soustractions, de gauche à droite.",
    ["\\(3 + 4 \\cdot 2\\) : d'abord \\(4 \\cdot 2 = 8\\), puis \\(3 + 8 = 11\\).", "\\((3 + 4) \\cdot 2 = 7 \\cdot 2 = 14\\).", "\\(20 - 2 \\cdot 3^2\\) : \\(3^2 = 9\\), puis \\(2 \\cdot 9 = 18\\), puis \\(20 - 18 = 2\\)."],
    "\\(12 : 2 \\cdot 3\\) se calcule de gauche à droite : \\(6 \\cdot 3 = 18\\), et non \\(12 : 6 = 2\\)."],
  arith: ["PGDC et PPMC", "Deux outils pour comparer deux nombres entiers.",
    "On décompose chaque nombre en produit de facteurs premiers. Le PGDC (plus grand diviseur commun) est le produit des facteurs communs, avec le plus petit exposant. Le PPMC (plus petit multiple commun) est le produit de tous les facteurs, avec le plus grand exposant.",
    ["\\(24 = 2^3 \\cdot 3\\) et \\(36 = 2^2 \\cdot 3^2\\).", "PGDC \\(= 2^2 \\cdot 3 = 12\\) ; PPMC \\(= 2^3 \\cdot 3^2 = 72\\)."],
    "« Partager en parts égales les plus grandes possible » : c'est le PGDC. « Se retrouver de nouveau en même temps » : c'est le PPMC."],
  fracadd: ["Additionner des fractions", "On ne peut additionner que des parts de même taille.",
    "On met les fractions au même dénominateur. On additionne (ou on soustrait) les numérateurs. On garde le dénominateur. On simplifie si c'est possible.",
    ["\\(\\frac{2}{3} + \\frac{1}{4} = \\frac{8}{12} + \\frac{3}{12} = \\frac{11}{12}\\).", "\\(\\frac{5}{6} - \\frac{1}{2} = \\frac{5}{6} - \\frac{3}{6} = \\frac{2}{6} = \\frac{1}{3}\\)."],
    "On n'additionne jamais les dénominateurs : \\(\\frac{1}{2} + \\frac{1}{3} \\ne \\frac{2}{5}\\)."],
  diagr: ["Diagrammes et moyennes", "Un diagramme résume une série de données.",
    "Moyenne : on additionne toutes les valeurs et on divise par leur nombre. Si une valeur apparaît plusieurs fois, on la multiplie par son effectif. Diagramme circulaire : l'angle d'un secteur vaut \\(\\frac{\\text{effectif}}{\\text{total}} \\cdot 360°\\).",
    ["Notes 4 ; 5 ; 6 : moyenne \\(\\frac{4 + 5 + 6}{3} = 5\\).", "6 élèves sur 24 viennent à pied : secteur de \\(\\frac{6}{24} \\cdot 360° = 90°\\)."],
    "Pour une moyenne avec effectifs, on divise par l'effectif total, pas par le nombre de valeurs différentes."],
  prop: ["La règle de trois", "Deux grandeurs sont proportionnelles si on passe de l'une à l'autre en multipliant toujours par le même nombre.",
    "On calcule la valeur pour une unité (en divisant). Puis on multiplie par le nombre d'unités voulu.",
    ["3 kg coûtent 7,50 CHF. 1 kg coûte \\(7{,}50 : 3 = 2{,}50\\) CHF. 5 kg coûtent \\(5 \\cdot 2{,}50 = 12{,}50\\) CHF."],
    "Vérifie que la situation est proportionnelle : l'âge et la taille ne le sont pas."],
  valnum: ["La valeur d'une expression", "Une expression avec une lettre prend une valeur dès qu'on remplace la lettre par un nombre.",
    "On remplace chaque lettre par sa valeur, entre parenthèses si elle est négative. On calcule ensuite en respectant les priorités : puissances, puis multiplications, puis additions.",
    ["\\(3x^2 - 2x + 1\\) pour \\(x = 2\\) : \\(3 \\cdot 2^2 - 2 \\cdot 2 + 1 = 12 - 4 + 1 = 9\\).", "\\(x^2\\) pour \\(x = -3\\) : \\((-3)^2 = 9\\)."],
    "\\(2x^2\\) pour \\(x = 3\\) vaut \\(2 \\cdot 9 = 18\\), pas \\(6^2 = 36\\) : la puissance passe avant la multiplication."],
  angtri: ["Somme des angles", "Dans une figure, les angles ne sont pas libres : leur somme est fixée.",
    "Dans un triangle, la somme des trois angles vaut \\(180°\\). Dans un quadrilatère, la somme des quatre angles vaut \\(360°\\). Dans un triangle isocèle, les deux angles à la base sont égaux.",
    ["Deux angles de \\(50°\\) et \\(60°\\) : le troisième vaut \\(180° - 50° - 60° = 70°\\).", "Triangle isocèle avec un angle au sommet de \\(40°\\) : chaque angle à la base vaut \\(\\frac{180° - 40°}{2} = 70°\\)."],
    "Dans un triangle isocèle, repère d'abord le sommet principal (entre les deux côtés égaux)."],
  // ===================== 10e =====================
  rel: ["Calculer avec les nombres relatifs", "Les règles de signe permettent de calculer avec des nombres négatifs.",
    "Multiplier ou diviser deux nombres de même signe donne un résultat positif. Deux nombres de signes différents donnent un résultat négatif. Soustraire un nombre, c'est additionner son opposé. Les priorités restent les mêmes.",
    ["\\((-4) \\cdot (-3) = 12\\) et \\((-4) \\cdot 3 = -12\\).", "\\(5 - (-2) = 5 + 2 = 7\\).", "\\(-2 - 3 \\cdot (-4) = -2 + 12 = 10\\)."],
    "\\(-3^2 = -9\\) (le carré porte seulement sur 3), mais \\((-3)^2 = 9\\)."],
  vol: ["Volumes : prisme et cylindre", "Un prisme droit et un cylindre ont deux bases identiques reliées par des faces droites.",
    "Volume = aire de la base \\(\\cdot\\) hauteur. Pavé : \\(V = a \\cdot b \\cdot c\\). Prisme à base triangulaire : \\(V = \\frac{b \\cdot h_{\\text{triangle}}}{2} \\cdot H\\). Cylindre : la base est un disque, donc \\(V = \\pi r^2 h\\).",
    ["Pavé de 2 cm × 3 cm × 4 cm : \\(V = 24\\ \\text{cm}^3\\).", "Cylindre de rayon 2 cm et de hauteur 5 cm : \\(V = \\pi \\cdot 4 \\cdot 5 = 20\\pi\\ \\text{cm}^3\\)."],
    "La hauteur du prisme est la distance entre les deux bases, pas la hauteur du triangle de base."],
  fracmul: ["Multiplier, diviser des fractions", "Pour multiplier ou diviser, pas besoin de dénominateur commun.",
    "Multiplier : on multiplie les numérateurs entre eux et les dénominateurs entre eux. Diviser par une fraction : on multiplie par son inverse. On simplifie avant de multiplier, c'est plus facile.",
    ["\\(\\frac{2}{3} \\cdot \\frac{9}{4} = \\frac{2 \\cdot 9}{3 \\cdot 4} = \\frac{18}{12} = \\frac{3}{2}\\).", "\\(\\frac{3}{5} : \\frac{2}{7} = \\frac{3}{5} \\cdot \\frac{7}{2} = \\frac{21}{10}\\)."],
    "Pour diviser, on retourne seulement la deuxième fraction."],
  pct: ["Les pourcentages", "« Pour cent » veut dire « sur 100 ».",
    "\\(p\\,\\%\\) d'une quantité \\(N\\) se calcule par \\(\\frac{p}{100} \\cdot N\\). Une hausse de \\(p\\,\\%\\) multiplie par \\(1 + \\frac{p}{100}\\). Une baisse de \\(p\\,\\%\\) multiplie par \\(1 - \\frac{p}{100}\\).",
    ["\\(15\\,\\%\\) de 80 : \\(0{,}15 \\cdot 80 = 12\\).", "Prix de 50 CHF augmenté de \\(20\\,\\%\\) : \\(50 \\cdot 1{,}2 = 60\\) CHF."],
    "\\(+10\\,\\%\\) puis \\(-10\\,\\%\\) ne ramène pas au prix de départ : \\(1{,}1 \\cdot 0{,}9 = 0{,}99\\)."],
  puiss: ["Les puissances", "\\(a^n\\) est le produit de \\(n\\) facteurs égaux à \\(a\\).",
    "Même base, multiplication : on additionne les exposants, \\(a^m \\cdot a^n = a^{m+n}\\). Même base, division : on soustrait, \\(\\frac{a^m}{a^n} = a^{m-n}\\). Puissance d'une puissance : on multiplie, \\((a^m)^n = a^{mn}\\). \\(a^0 = 1\\) et \\(a^{-n} = \\frac{1}{a^n}\\).",
    ["\\(2^3 \\cdot 2^4 = 2^7 = 128\\).", "\\(10^{-2} = \\frac{1}{10^2} = 0{,}01\\)."],
    "\\(2^3 \\cdot 2^4 = 2^7\\), et non \\(2^{12}\\) : on additionne les exposants."],
  sci: ["La notation scientifique", "Pour écrire simplement les nombres très grands ou très petits.",
    "Un nombre en notation scientifique s'écrit \\(a \\cdot 10^n\\), avec \\(a\\) entre 1 (compris) et 10 (exclu). Un exposant positif donne un grand nombre. Un exposant négatif donne un nombre plus petit que 1.",
    ["\\(52'000 = 5{,}2 \\cdot 10^4\\) : la virgule a reculé de 4 rangs.", "\\(0{,}0042 = 4{,}2 \\cdot 10^{-3}\\) : la virgule a avancé de 3 rangs."],
    "\\(42 \\cdot 10^3\\) n'est pas en notation scientifique : on écrit \\(4{,}2 \\cdot 10^4\\)."],
  rac: ["Les racines carrées", "\\(\\sqrt{a}\\) est le nombre positif dont le carré vaut \\(a\\) : \\(\\sqrt{49} = 7\\) car \\(7^2 = 49\\).",
    "La racine carrée « défait » le carré : le côté d'un carré d'aire \\(A\\) vaut \\(\\sqrt{A}\\). Si le nombre n'est pas un carré parfait, on encadre sa racine entre deux entiers grâce aux carrés voisins. De même, la racine cubique \\(\\sqrt[3]{a}\\) est le nombre dont le cube vaut \\(a\\) : c'est l'arête d'un cube de volume \\(a\\).",
    ["\\(\\sqrt{144} = 12\\) car \\(12^2 = 144\\).", "\\(7^2 = 49 < 55 < 64 = 8^2\\), donc \\(7 < \\sqrt{55} < 8\\).", "\\(\\sqrt[3]{125} = 5\\) car \\(5^3 = 125\\)."],
    "\\(\\sqrt{9 + 16} = \\sqrt{25} = 5\\), mais \\(\\sqrt{9} + \\sqrt{16} = 7\\) : on calcule d'abord sous la racine."],
  racprop: ["Racines : propriétés", "Les racines se multiplient et se divisent, mais ne s'additionnent pas n'importe comment.",
    "\\(\\sqrt{a \\cdot b} = \\sqrt{a} \\cdot \\sqrt{b}\\) et \\(\\sqrt{a \\div b} = \\sqrt{a} \\div \\sqrt{b}\\) (\\(a, b\\) positifs). Pour simplifier, on sort le plus grand carré parfait : \\(\\sqrt{72} = \\sqrt{36 \\cdot 2} = 6\\sqrt{2}\\). On additionne seulement des racines semblables : \\(2\\sqrt{3} + 5\\sqrt{3} = 7\\sqrt{3}\\). \\(\\left(\\sqrt{a}\\right)^2 = a\\). La racine cubique existe aussi pour un négatif (\\(\\sqrt[3]{-8} = -2\\)) et suit les mêmes règles pour le produit : on sort les cubes parfaits. Pour encadrer une racine cubique, on cherche les cubes parfaits voisins ; avec un nombre négatif, on encadre sans le signe, puis on le remet (l'ordre s'inverse).",
    ["\\(\\sqrt{12} \\cdot \\sqrt{3} = \\sqrt{36} = 6\\).", "\\(\\sqrt{12} + \\sqrt{27} = 2\\sqrt{3} + 3\\sqrt{3} = 5\\sqrt{3}\\).", "\\(\\sqrt[3]{1080} = \\sqrt[3]{216 \\cdot 5} = 6\\sqrt[3]{5}\\).", "\\(4^3 = 64 < 100 < 125 = 5^3\\), donc \\(4 < \\sqrt[3]{100} < 5\\) et \\(-5 < \\sqrt[3]{-100} < -4\\)."],
    "\\(\\sqrt{a + b} \\neq \\sqrt{a} + \\sqrt{b}\\) : \\(\\sqrt{9 + 16} = 5\\), mais \\(\\sqrt{9} + \\sqrt{16} = 7\\)."],
  disque: ["Cercle et disque", "Le nombre \\(\\pi \\approx 3{,}14\\) relie le rayon au périmètre et à l'aire.",
    "Périmètre du cercle : \\(2\\pi r\\). Aire du disque : \\(\\pi r^2\\). Pour un arc ou un secteur d'angle \\(\\alpha\\), on prend la fraction \\(\\frac{\\alpha}{360°}\\) du cercle entier. Le contour d'un secteur, c'est l'arc plus deux rayons. Si la consigne dit \\(\\pi = 3\\), alors on calcule avec 3 ; sinon, on utilise la touche \\(\\pi\\) et on arrondit comme demandé.",
    ["Rayon 1,5 et \\(\\pi = 3\\) : périmètre \\(2 \\cdot 3 \\cdot 1{,}5 = 9\\), aire \\(3 \\cdot 1{,}5^2 = 6{,}75\\).", "Secteur de \\(72°\\) et de rayon 10, \\(\\pi = 3\\) : arc \\(\\frac{72}{360} \\cdot 60 = 12\\), contour \\(12 + 2 \\cdot 10 = 32\\), aire \\(\\frac{72}{360} \\cdot 300 = 60\\)."],
    "Si on donne le diamètre, on le divise par 2 pour avoir le rayon."],
  vitesse: ["Vitesse, distance, durée", "La vitesse moyenne relie la distance parcourue et la durée du trajet.",
    "\\(v = \\frac{d}{t}\\). On en tire \\(d = v \\cdot t\\) et \\(t = \\frac{d}{v}\\). Les durées se convertissent par 60 : \\(1\\ \\text{h} = 60\\ \\text{min}\\).",
    ["150 km en 2 h : \\(v = \\frac{150}{2} = 75\\) km/h.", "60 km à 120 km/h : \\(t = \\frac{60}{120} = 0{,}5\\) h, soit 30 min."],
    "\\(1{,}5\\) h, ce n'est pas 1 h 50 min, mais 1 h 30 min."],
  pyth: ["Le théorème de Pythagore", "Dans un triangle rectangle, l'hypoténuse est le plus grand côté, en face de l'angle droit.",
    "Le carré de l'hypoténuse vaut la somme des carrés des deux autres côtés : \\(c^2 = a^2 + b^2\\). Pour trouver l'hypoténuse, on additionne les carrés. Pour trouver un autre côté, on soustrait : \\(a^2 = c^2 - b^2\\).",
    ["Côtés de l'angle droit 3 et 4 : \\(c^2 = 9 + 16 = 25\\), donc \\(c = 5\\).", "Hypoténuse 13 et un côté 5 : \\(a^2 = 169 - 25 = 144\\), donc \\(a = 12\\)."],
    "Repère d'abord l'hypoténuse : c'est elle qui est seule de son côté du signe \\(=\\)."],
  reduire: ["Réduire une expression", "Réduire, c'est regrouper les termes semblables pour écrire l'expression le plus simplement possible.",
    "Deux termes sont semblables s'ils ont les mêmes lettres avec les mêmes exposants. On regroupe les \\(x^2\\) ensemble, les \\(x\\) ensemble, et les nombres ensemble. Un signe \\(-\\) devant une parenthèse change le signe de chaque terme.",
    ["\\(5x^2 - 3x + 4 + 2x - x^2 - 1 = 4x^2 - x + 3\\).", "\\(5x - (2x - 3) = 5x - 2x + 3 = 3x + 3\\)."],
    "\\(x + x = 2x\\) mais \\(x \\cdot x = x^2\\). Et \\(3x + 2\\) ne se réduit pas."],
  distrib: ["Développer", "Développer, c'est transformer un produit en somme.",
    "Simple distributivité : \\(k(a + b) = ka + kb\\). Double distributivité : chaque terme de la première parenthèse multiplie chaque terme de la seconde, \\((a + b)(c + d) = ac + ad + bc + bd\\). On réduit à la fin.",
    ["\\(3(2x - 5) = 6x - 15\\).", "\\((x + 3)(x + 5) = x^2 + 5x + 3x + 15 = x^2 + 8x + 15\\)."],
    "\\((x + 2)(x + 3) \\ne x^2 + 6\\) : il manque les produits \\(3x\\) et \\(2x\\)."],
  eq1: ["Équations du 1er degré", "Résoudre une équation, c'est trouver la valeur de \\(x\\) qui rend l'égalité vraie.",
    "On peut faire la même opération des deux côtés sans changer les solutions. On regroupe les termes en \\(x\\) d'un côté et les nombres de l'autre. On divise par le nombre devant \\(x\\). On vérifie en remplaçant.",
    ["\\(3x - 5 = 7\\) : on ajoute 5, \\(3x = 12\\), on divise par 3, \\(x = 4\\).", "\\(2(x + 1) = x + 7\\) : \\(2x + 2 = x + 7\\), donc \\(x = 5\\)."],
    "Vérifie toujours : \\(3 \\cdot 4 - 5 = 7\\) ✓."],
  probeq: ["Mettre un problème en équation", "L'algèbre permet de traduire un énoncé et de le résoudre.",
    "On choisit l'inconnue et on écrit ce qu'elle représente. On traduit l'énoncé par une équation. On la résout. On vérifie dans l'énoncé et on répond par une phrase.",
    ["Trois entiers consécutifs ont pour somme 48. Le premier est \\(n\\) : \\(n + (n + 1) + (n + 2) = 48\\), \\(3n + 3 = 48\\), \\(n = 15\\). Les nombres sont 15, 16 et 17."],
    "Une solution de l'équation peut ne pas convenir à l'énoncé (âge négatif, nombre non entier)."],
  echelle: ["Échelle, agrandissement, réduction", "Une échelle compare les longueurs d'un plan aux longueurs réelles.",
    "Échelle \\(1\\,:\\,200\\) : 1 cm sur le plan représente 200 cm en réalité. Quand les longueurs sont multipliées par \\(k\\), les aires sont multipliées par \\(k^2\\) et les volumes par \\(k^3\\).",
    ["Échelle \\(1\\,:\\,200\\), 3 cm sur le plan : \\(3 \\cdot 200 = 600\\) cm, soit 6 m.", "Rapport \\(k = 3\\) : une aire est multipliée par 9, un volume par 27."],
    "Doubler les côtés multiplie l'aire par 4, pas par 2."],
  affine: ["Fonctions affines", "\\(f(x) = ax + b\\) : son graphe est une droite.",
    "\\(a\\) est la pente : quand \\(x\\) augmente de 1, \\(f(x)\\) augmente de \\(a\\). Entre deux points, \\(a = \\frac{\\Delta y}{\\Delta x}\\). \\(b\\) est l'ordonnée à l'origine : \\(f(0) = b\\).",
    ["\\(f(x) = 2x - 3\\) : \\(f(4) = 8 - 3 = 5\\).", "Pente entre \\((1 \\, ; 2)\\) et \\((3 \\, ; 8)\\) : \\(\\frac{8 - 2}{3 - 1} = 3\\)."],
    "Image : on calcule \\(f(x)\\). Préimage : on résout \\(f(x) = y\\)."],
  polyreg: ["Polygones réguliers", "Un polygone régulier a tous ses côtés égaux et tous ses angles égaux.",
    "Pour un polygone régulier à \\(n\\) côtés, l'angle au centre vaut \\(\\frac{360°}{n}\\). Chaque angle intérieur vaut \\(180° - \\frac{360°}{n}\\).",
    ["Hexagone (\\(n = 6\\)) : angle au centre \\(60°\\), angle intérieur \\(120°\\).", "Octogone (\\(n = 8\\)) : angle au centre \\(45°\\), angle intérieur \\(135°\\)."],
    "La somme de tous les angles intérieurs vaut \\((n - 2) \\cdot 180°\\)."],
};

// Figures des rappels réécrits (sans valeurs numériques de question).
const LESSON_FIGS_V2 = {
  // 9e–10e
  prio: 0 /* écrasé plus loin partout ; clé gardée pour l ordre (16.12) */,
  angtri: () => FIG.triAngles(["α", "β", "γ"]),
  diagr: () => FIG.sector("", 90, "90°"),
  rel: () => FIG.numberLine(-2, [5]),
  vol: () => FIG.cylinder("r", "h"),
  fracadd: () => FIG.fractionBars([[2, 3], [1, 4]]),
  fracmul: () => FIG.fractionBars([[2, 3], [3, 4]]),
  pct: () => FIG.percentBar(15, 80),
  disque: () => FIG.sector("r", 90, "α"),
  pyth: () => GF.rightTri(3, 4, { la: "a", lb: "b", lc: "c" }),
  echelle: () => FIG.scaling(2, "rect"),
  affine: () => FIG.plot([{ f: (x) => 2 * x - 3 }], [[0, -3, "b"], [4, 5, ""]], { numbers: true, xr: [-2, 5], yr: [-4, 6], squash: 0.6 }),
  polyreg: () => FIG.regPoly(6, "60°"),
  perim: () => GF.rect(7, 4, { lw: "L", lh: "l" }),
  aire1: () => FIG.triangleFig("b", "h"),
  aire2: () => GF.para(8, 5, { lb: "b", lh: "h" }),
  aire3: () => GF.house(8, 4, 3, { a: "", b: "", h: "" }),
  volpave: () => FIG.box("a", "b", "c"),
  solides: () => FIG.box("", "", ""),
  angtype: () => GF.straight(65, "65°", "115°"),
  quadri: () => GF.rect(8, 5, { diag: " " }),
  uaire: () => {
    const g = GEO().add([0, 0], [10, 10]).poly([[0, 0], [10, 0], [10, 10], [0, 10]], "f-shape");
    for (let i = 1; i < 10; i++) g.seg([i, 0], [i, 10], { cls: "f-line" }).seg([0, i], [10, i], { cls: "f-line" });
    g.poly([[0, 0], [1, 0], [1, 1], [0, 1]], "f-fill").side([0, 0], [10, 0], "1 m").side([10, 0], [10, 10], "10 dm");
    return g.svg("1 m² = 100 dm²");
  },
  uvol: () => FIG.box("1 dm", "1 dm", "1 dm"),
  relrep: () => FIG.numberLine(-4, [7]),
  reladd: () => FIG.numberLine(-3, [5]),
  fracrep: () => FIG.fractionBars([[2, 3], [5, 6]]),
  fractout: () => FIG.fractionOf(3, 4, 20),
  agrand: () => FIG.scaling(2.5, "rect"),
  grandmanq: () => FIG.triangleFig("b", "h = ?"),
  airelat: () => FIG.cylinder("r", "h"),
  voldecomp: () => GF.house(8, 4, 3, { a: "", b: "", h: "" }),
  pythfig: () => GF.isoH(10, 13, { lb: "base", ls: "côté", lh: "h" }),
  rotation: () => GF.clock(3),
  repere: () => FIG.plot([], [[-3, 2, "A(−3 ; 2)"]], { numbers: true, xr: [-5, 5], yr: [-4, 4], squash: 0.7 }),
  pente: () => GF.slope(10, { a: "", h: "distance horizontale", v: "dénivelé" }),
  // 1re–2e (rappels écrits le matin, sans figure jusqu'ici)
  sysgraph: () => FIG.plot([{ f: (x) => 2 * x + 1 }, { f: (x) => 2 * x - 3, cls: "f-line" }], [], { numbers: true, xr: [-3, 4], yr: [-4, 6], squash: 0.6 }),
  optim: () => FIG.plot([{ f: (t) => (-5 * t * t + 20 * t) / 5 }], [[2, 4, "maximum"]], { numbers: false, ticks: false, xr: [-0.5, 4.5], yr: [-0.6, 5], squash: 0.6 }),
  lectgraph: () => FIG.plot([{ f: (x) => (x - 0) ** 3 - 3 * x }], [], { numbers: true, xr: [-3, 3], yr: [-4, 4], hlines: [1], squash: 0.6 }),
  affzero: () => FIG.plot([{ f: (x) => 2 * x - 6 }], [[3, 0, "zéro"]], { numbers: true, xr: [-1, 6], yr: [-6, 5], squash: 0.6 }),
  f2formes: () => FIG.plot([{ f: (x) => (x - 3) ** 2 - 4 }], [[3, -4, "S(3 ; −4)"], [1, 0, ""], [5, 0, ""]], { numbers: true, xr: [-1, 7], yr: [-5, 6], squash: 0.6 }),
  f2trois: () => FIG.plot([{ f: (x) => 3 * x * x - 2 * x + 1 }], [[0, 1, ""], [1, 2, ""], [-1, 6, ""]], { numbers: true, xr: [-2, 2], yr: [-1, 8], squash: 0.6 }),
  interpar: () => FIG.plot([{ f: (x) => x * x - 1 }, { f: (x) => -x * x + 2 * x + 3, cls: "f-line" }], [[-1, 0, ""], [2, 3, ""]], { numbers: true, xr: [-3, 4], yr: [-2, 6], squash: 0.6 }),
  modaff: () => FIG.plot([{ f: (n) => n }, { f: (n) => 4 + 0.6 * n, cls: "f-line" }], [[10, 10, "10 entrées"]], { numbers: false, ticks: false, xr: [0, 15], yr: [0, 15], squash: 0.6 }),
  bicarre: () => FIG.plot([{ f: (x) => x ** 4 - 5 * x * x + 4 }], [[-2, 0, ""], [-1, 0, ""], [1, 0, ""], [2, 0, ""]], { numbers: true, xr: [-3, 3], yr: [-3, 6], squash: 0.6 }),
  trinfact: () => FIG.plot([{ f: (x) => x * x - 5 * x + 6 }], [[2, 0, "2"], [3, 0, "3"]], { numbers: false, xr: [-1, 6], yr: [-1, 6], squash: 0.6 }),
  valint: () => FIG.plot([{ f: (x) => (Math.abs(x - 4) > 0.03 ? 5 / (x - 4) : NaN) }], [], { numbers: true, xr: [-2, 10], yr: [-6, 6], vlines: [4], squash: 0.6 }),
  modexp: () => FIG.plot([{ f: (t) => 2 ** (t / 3) }], [[3, 2, ""], [6, 4, ""], [9, 8, ""]], { numbers: true, xr: [-1, 10], yr: [-1, 9], squash: 0.6 }),
  bijection: () => FIG.plot([{ f: (x) => (x - 3) ** 2 + 1, from: 3 }, { f: (x) => (x - 3) ** 2 + 1, to: 3, dash: true, cls: "f-line" }], [[3, 1, "(3 ; 1)"]], { numbers: true, xr: [-1, 7], yr: [-1, 8], squash: 0.6 }),
  homogrec: () => FIG.plot([{ f: (x) => (Math.abs(x - 3) > 0.02 ? (2 * x + 1) / (x - 3) : NaN) }, { f: (x) => (Math.abs(x - 2) > 0.02 ? (3 * x + 1) / (x - 2) : NaN), cls: "f-line" }, { f: (x) => x, dash: true, cls: "f-line" }], [], { numbers: true, step: 2, xr: [-6, 10], yr: [-6, 10], squash: 0.6 }),
  trigassoc: () => GF.assoc(40, 140, "α", "180° − α"),
  trigeq2: () => FIG.plot([{ f: (x) => Math.sin((2 * x * 10 * Math.PI) / 180) }], [[1.5, 0.5, ""], [7.5, 0.5, ""]], { numbers: false, ticks: false, xr: [-1, 19], yr: [-1.4, 1.4], hlines: [0.5], squash: 2.5, tags: [[1.5, -0.42, "15°"], [7.5, -0.42, "75°"]] }), /* 12.12 (robot) : « 15° » sur l'axe vertical → solutions lues sous l'axe des abscisses */
  logbase: () => FIG.plot([{ f: (x) => (x > 0 ? Math.log(x) / Math.log(2) : NaN) }, { f: (x) => (x > 0 ? Math.log(x) / Math.log(4) : NaN), cls: "f-line" }], [[8, 3, ""], [8, 1.5, ""]], { numbers: true, xr: [-1, 9], yr: [-3, 4], squash: 0.6 }),
  polyexpr: () => FIG.plot([{ f: (x) => 2 * (x + 1) * (x - 1) * (x - 2) }], [[-1, 0, ""], [1, 0, ""], [2, 0, ""], [0, 4, "4"]], { numbers: true, xr: [-2, 3], yr: [-4, 6], squash: 0.6 }),
  statfreq: () => FIG.sector("", 90, "90°"),
  quartiles: () => {
    const g = GEO().add([0, -1], [10, 1]).seg([0, 0], [2.5, 0]).seg([7, 0], [10, 0]).poly([[2.5, -0.6], [7, -0.6], [7, 0.6], [2.5, 0.6]], "f-shape").seg([4.5, -0.6], [4.5, 0.6], { cls: "f-accent", w: 2 }).seg([0, -0.4], [0, 0.4]).seg([10, -0.4], [10, 0.4]);
    [[0, "min"], [2.5, "Q₁"], [4.5, "médiane"], [7, "Q₃"], [10, "max"]].forEach(([x, t]) => g.text([x, -0.6], t, 0, 18));
    return g.svg("boîte à moustaches");
  },
  ensembles: () => FIG.numberLine(-3, [8]),
  vabs: () => FIG.numberLine(-7, [7]),
  volcone: () => FIG.cone("r", "h"),
  thales: () => GF.thales(0.45, {}),
  thalesrec: () => GF.thales(0.45, {}),
  // 14.11 (retour testeur) : angles marqués ; seconde figure pour le cas du diamètre.
  angles: () => {
    const P = (deg) => [3 * Math.cos((deg * Math.PI) / 180), 3 * Math.sin((deg * Math.PI) / 180)];
    const f1 = GEO().circle([0, 0], 3, "f-soft").pt("O", 0, 0).dot("O").pt("A", ...P(210)).pt("B", ...P(330)).pt("C", ...P(95))
      .seg("O", "A").seg("O", "B").seg("C", "A").seg("C", "B").angle("O", "A", "B", "2α", { r: 18 }).angle("C", "A", "B", "α", { r: 26 }).svg("angle au centre et angle inscrit");
    const f2 = GEO().circle([0, 0], 3, "f-soft").pt("O", 0, 0).dot("O").pt("A", -3, 0).pt("B", 3, 0).pt("C", ...P(120))
      .seg("A", "B").seg("A", "C").seg("C", "B").right("C", "A", "B").angle("A", "B", "C", "60°", { r: 22 }).angle("B", "C", "A", "?", { r: 26 }).svg("[AB] diamètre : angle droit en C");
    return '<div class="figstack">' + f1 + f2 + '</div>';
  },
  pythrec: () => GF.rightTri(3, 4, { la: "a", lb: "b", lc: "c" }),
  airepyr: () => FIG.pyramid("c", "h"),
  volcomp: () => GF.profile("cone", 6, 5, 3, { r: "r", h1: "h", h2: "h'" }),
  volmanq: () => FIG.cylinder("r", "h"),
  probeq2: () => GF.rect(8, 5, { lw: "x + 3", lh: "x" }),
  cercthales: () => GF.diam(70, { right: true }), /* 04.12 : équerre dans la leçon seulement */
  idrem: () => {
    const a = 3, b = 1.6, g = GEO().add([0, 0], [a + b, a + b]);
    g.poly([[0, 0], [a, 0], [a, a], [0, a]], "f-shape").poly([[a, 0], [a + b, 0], [a + b, a], [a, a]], "f-fill2").poly([[0, a], [a, a], [a, a + b], [0, a + b]], "f-fill2").poly([[a, a], [a + b, a], [a + b, a + b], [a, a + b]], "f-shape2");
    g.text([a / 2, a / 2], "a²", 0, 4).text([a + b / 2, a / 2], "ab", 0, 4).text([a / 2, a + b / 2], "ab", 0, 4).text([a + b / 2, a + b / 2], "b²", 0, 4);
    g.side([0, 0], [a, 0], "a").side([a, 0], [a + b, 0], "b");
    return g.svg("(a + b)² = a² + 2ab + b²");
  },
  euclide: () => GF.altitude(4, 9, { lp: "p", lq: "q", lh: "h", la: "a", lb: "b", lc: "c" }),
  trigo: () => GF.rightTri(3, 4, { la: "opposé", lb: "adjacent", lc: "hypoténuse", angA: "α" }),
  trigexact: () => GF.rightTri(1, Math.sqrt(3), { la: "1", lb: "√3", lc: "2", angA: "30°" }),
  exactes: () => GF.isoH(6, 6, { lb: "a", ls: "a", lh: "h" }),
  geocomb: () => GF.altitude(1.8, 3.2, { lp: "", lq: "", lh: "h", la: "3", lb: "4", lc: "5" }),
  f2: () => FIG.plot([{ f: (x) => x * x - 4 * x + 3 }], [[2, -1, "S"], [1, 0, ""], [3, 0, ""]], { numbers: true, xr: [-1, 5], yr: [-2, 5] , squash: 0.5}),
  inter: () => FIG.plot([{ f: (x) => x * x }, { f: (x) => x + 2, cls: "f-line" }], [[2, 4, "(2 ; 4)"], [-1, 1, "(−1 ; 1)"]], { numbers: true, xr: [-3, 4], yr: [-1, 6] , squash: 0.6}),
  ineq2: () => FIG.plot([{ f: (x) => (x - 1) * (x - 4) }], [[1, 0, "1"], [4, 0, "4"]], { numbers: false, xr: [-1, 6], yr: [-3, 5] , squash: 0.55}),
  racinv: () => FIG.plot([{ f: (x) => (x >= 0 ? Math.sqrt(x) : NaN) }, { f: (x) => (x !== 0 ? 1 / x : NaN), cls: "f-line" }], [], { numbers: true, xr: [-4, 5], yr: [-4, 4] , squash: 0.7}),
  homog: () => FIG.plot([{ f: (x) => (Math.abs(x - 3) > 0.02 ? (2 * x + 1) / (x - 3) : NaN) }], [], { numbers: true, step: 2, xr: [-6, 10], yr: [-6, 10], vlines: [3], hlines: [2] , squash: 0.6}),
  trigfn: () => FIG.plot([{ f: (x) => 3 * Math.sin(2 * x) }], [], { numbers: true, xr: [-1, 7], yr: [-4, 4] , squash: 0.6}),
  expo: () => FIG.plot([{ f: (x) => 2 ** x }], [[3, 8, "(3 ; 8)"]], { numbers: true, step: 2, xr: [-3, 4], yr: [-1, 11], squash: 0.6 }), // 24.11 : le point (5 ; 32) étirait le repère jusqu'à 33, courbe écrasée
  trigcercle: () => GF.assoc(30, 150, "30°", "150°"),
  sinlaw: () => GF.sas(5, 8, 60, { la: "a", lb: "b", lc: "c", lg: "γ" }),
  triaire: () => GF.sas(6, 8, 30, { la: "a", lb: "b", lg: "γ" }),
  cart: () => FIG.plot([], [[1, 2, "A"], [4, 6, "B"], [2.5, 4, "M"]], { numbers: true, xr: [-1, 6], yr: [-1, 7] , squash: 0.55}),
  droites: () => FIG.plot([{ f: (x) => 2 * x + 1 }], [[1, 3, "A"], [2, 5, "B"]], /* 12.12 (robot) : A(0 ; 1) sur l'axe ET la droite, étiquette sans place */ { numbers: true, xr: [-2, 4], yr: [-2, 7] , squash: 0.4}),
  cercle: () => FIG.plot([], [[1, -2, "(1 ; −2)"]], { numbers: true, xr: [-3, 5], yr: [-6, 2], circles: [[1, -2, 3]], segs: [[1, -2, 4, -2, "f-accent"]], label: "cercle de centre (1 ; −2) et de rayon 3" }),
  droitesrem: () => FIG.triLines("medianes", {}),
  sys2: () => FIG.plot([{ f: (x) => 7 - x }, { f: (x) => x - 1, cls: "f-line" }], [[4, 3, "(4 ; 3)"]], { numbers: true, step: 2, xr: [-2, 8], yr: [-2, 8] , squash: 0.6}),
};

// 22.11 : seconde (France), notions de src/fr_2nde.js. Vocabulaire et notations français (antécédent, ×, euros).
Object.assign(LESSONS_V2, {
  ineq1: ["Inéquations du premier degré", "Une inéquation compare deux expressions avec <, >, ≤ ou ≥ : ses solutions forment en général un intervalle.",
    "On la résout comme une équation : on ajoute ou on soustrait le même nombre des deux côtés. On peut multiplier ou diviser par un nombre positif sans rien changer. Si on multiplie ou divise par un nombre négatif, on change le sens de l'inégalité.",
    ["\\(3x - 4 \\ge 5 \\iff 3x \\ge 9 \\iff x \\ge 3\\) : \\(S = [3 \\,;\\, +\\infty[\\).",
      "\\(-2x + 1 > 7 \\iff -2x > 6 \\iff x < -3\\) (division par \\(-2\\) : le sens change) : \\(S = ]-\\infty \\,;\\, -3[\\)."],
    "Le crochet est tourné vers l'intérieur si la borne est comprise (≤, ≥), vers l'extérieur si elle est exclue (<, >). Du côté de l'infini, il est toujours ouvert."],
  proba2: ["Probabilités : contraire, deux épreuves, réunion", "Trois outils pour calculer une probabilité sans tout énumérer.",
    "Évènement contraire : \\(P(\\bar{A}) = 1 - P(A)\\). Deux épreuves successives : on dessine un arbre ; le long d'une branche on multiplie, et on additionne les branches qui conviennent. « A ou B » : \\(P(A \\cup B) = P(A) + P(B) - P(A \\cap B)\\).",
    ["Probabilité de pluie \\(0{,}3\\) : probabilité qu'il ne pleuve pas \\(1 - 0{,}3 = 0{,}7\\).",
      "Urne de 3 rouges et 2 blanches, deux tirages sans remise : \\(P(\\text{deux rouges}) = \\frac{3}{5} \\times \\frac{2}{4} = \\frac{3}{10}\\).",
      "Jeu de 32 cartes : \\(P(\\text{cœur ou roi}) = \\frac{8}{32} + \\frac{4}{32} - \\frac{1}{32} = \\frac{11}{32}\\)."],
    "Le roi de cœur est à la fois un cœur et un roi : sans le « − P(A ∩ B) », on le compterait deux fois."],
  tabsignes: ["Tableau de signes", "Pour savoir quand un produit ou un quotient est positif, on étudie le signe de chaque facteur.",
    "\\(ax + b\\) s'annule en \\(x = -\\frac{b}{a}\\) ; à droite de ce zéro, il a le signe de \\(a\\), à gauche le signe contraire. Dans le tableau : une ligne pour les valeurs de \\(x\\) (zéros rangés dans l'ordre), une ligne par facteur, puis la règle des signes. Une valeur qui annule un dénominateur est interdite : double barre, toujours exclue.",
    ["\\((x - 1)(x + 3) < 0\\) : zéros \\(-3\\) et \\(1\\) ; le produit est négatif entre eux, \\(S = ]-3 \\,;\\, 1[\\).",
      "\\(\\frac{x - 2}{x + 1} \\ge 0\\) : \\(S = ]-\\infty \\,;\\, -1[ \\cup [2 \\,;\\, +\\infty[\\) (\\(-1\\) est interdite)."],
    "Ne divise pas les deux membres par une expression en \\(x\\) : son signe change selon \\(x\\). On ramène tout à « … ≥ 0 » et on fait le tableau."],
  tauxevol: ["Évolutions en pourcentage", "Une évolution en pourcentage revient toujours à une multiplication.",
    "Augmenter de \\(t\\,\\%\\), c'est multiplier par \\(1 + \\frac{t}{100}\\) ; diminuer de \\(t\\,\\%\\), c'est multiplier par \\(1 - \\frac{t}{100}\\) : c'est le coefficient multiplicateur. Taux d'évolution : \\(\\frac{V_A - V_D}{V_D}\\). Évolutions successives : on multiplie les coefficients. Taux réciproque : on prend l'inverse du coefficient.",
    ["\\(+20\\,\\%\\) puis \\(-10\\,\\%\\) : \\(1{,}2 \\times 0{,}9 = 1{,}08\\), soit \\(+8\\,\\%\\) (et non \\(+10\\,\\%\\)).",
      "Après une hausse de \\(25\\,\\%\\) (coefficient \\(1{,}25\\)), le coefficient réciproque est \\(\\frac{1}{1{,}25} = 0{,}8\\) : il faut baisser de \\(20\\,\\%\\) pour revenir au départ."],
    "Les pourcentages successifs ne s'additionnent pas, car le second porte sur une valeur déjà modifiée."],
  vect3e: ["Vecteurs et coordonnées", "Un vecteur est un déplacement : une direction, un sens et une longueur.",
    "Dans un repère, \\(\\overrightarrow{AB}\\) a pour coordonnées \\(\\begin{pmatrix} x_B - x_A \\\\ y_B - y_A \\end{pmatrix}\\). On additionne deux vecteurs coordonnée par coordonnée ; relation de Chasles : \\(\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}\\). \\(\\vec{u}\\) et \\(\\vec{v}\\) sont colinéaires si et seulement si \\(\\det(\\vec{u}, \\vec{v}) = x_u y_v - y_u x_v = 0\\).",
    ["\\(A(1 \\,;\\, 2)\\), \\(B(4 \\,;\\, -1)\\) : \\(\\overrightarrow{AB}\\begin{pmatrix} 3 \\\\ -3 \\end{pmatrix}\\).",
      "\\(ABCD\\) est un parallélogramme si et seulement si \\(\\overrightarrow{AD} = \\overrightarrow{BC}\\).",
      "\\(\\det\\left(\\begin{pmatrix} 2 \\\\ 3 \\end{pmatrix}, \\begin{pmatrix} 4 \\\\ 6 \\end{pmatrix}\\right) = 2 \\times 6 - 3 \\times 4 = 0\\) : colinéaires."],
    "\\(\\overrightarrow{AB}\\), c'est « arrivée moins départ » : \\(B - A\\), pas \\(A - B\\)."],
  fref: ["Fonctions de référence", "Carré, inverse, racine carrée : connaître leur courbe permet de comparer et de résoudre sans calculer.",
    "Carré : décroissante sur \\(]-\\infty \\,;\\, 0]\\), croissante sur \\([0 \\,;\\, +\\infty[\\) ; \\(x^2 = k\\) a deux solutions \\(\\pm\\sqrt{k}\\) si \\(k > 0\\). Inverse : décroissante sur \\(]-\\infty \\,;\\, 0[\\) et sur \\(]0 \\,;\\, +\\infty[\\). Racine carrée : définie et croissante sur \\([0 \\,;\\, +\\infty[\\). Une fonction croissante conserve l'ordre ; une fonction décroissante l'inverse.",
    ["\\(x^2 \\le 9 \\iff -3 \\le x \\le 3\\), et \\(x^2 > 9 \\iff x < -3\\) ou \\(x > 3\\).",
      "\\(2 \\le x \\le 5 \\Rightarrow \\frac{1}{5} \\le \\frac{1}{x} \\le \\frac{1}{2}\\) (l'ordre s'inverse).",
      "\\(-3 < -2\\), mais \\((-3)^2 > (-2)^2\\) : sur les négatifs, le carré inverse l'ordre."],
    "Si \\(-2 \\le x \\le 3\\), alors \\(0 \\le x^2 \\le 9\\) (et non \\(4 \\le x^2 \\le 9\\)) : l'intervalle contient 0."],
  probcond: ["Probabilités conditionnelles", "« Sachant A » : on ne regarde plus que les cas où A est réalisé.",
    "\\(P_A(B) = \\frac{P(A \\cap B)}{P(A)}\\). Dans un tableau croisé, on se place dans la ligne (ou la colonne) de A et on divise par son total. Dans un arbre pondéré, les branches du second niveau portent des probabilités conditionnelles ; le long d'un chemin on multiplie, \\(P(A \\cap B) = P(A) \\times P_A(B)\\), et on additionne les chemins qui mènent au même évènement.",
    ["Tableau : 40 filles dont 12 externes. \\(P_F(E) = \\frac{12}{40} = 0{,}3\\).",
      "Arbre : \\(P(A) = 0{,}6\\), \\(P_A(B) = 0{,}5\\), \\(P_{\\bar{A}}(B) = 0{,}25\\) : \\(P(B) = 0{,}6 \\times 0{,}5 + 0{,}4 \\times 0{,}25 = 0{,}4\\)."],
    "\\(P_A(B)\\) et \\(P_B(A)\\) sont différentes : un test positif chez 95 % des malades ne veut pas dire 95 % de malades parmi les tests positifs (faux positifs)."],
  algopy: ["Lire un programme Python", "Pour savoir ce qu'affiche un programme, on l'exécute à la main, ligne par ligne.",
    "On note la valeur de chaque variable après chaque ligne. Une affectation \\(\\texttt{a = b - a}\\) calcule d'abord à droite avec les anciennes valeurs. \\(\\texttt{if} \\dots \\texttt{elif} \\dots \\texttt{else}\\) : seule la première condition vraie est exécutée. \\(\\texttt{range(a, b)}\\) va de \\(a\\) à \\(b - 1\\) ; \\(\\texttt{while}\\) répète tant que la condition est vraie.",
    ["\\(\\texttt{s = 0}\\), puis \\(\\texttt{for i in range(1, 4): s = s + i}\\) : \\(s\\) vaut \\(1 + 2 + 3 = 6\\).",
      "\\(\\texttt{x**2}\\) est \\(x^2\\) ; \\(\\texttt{n \\% 2}\\) est le reste de la division par 2 ; \\(\\texttt{n // 2}\\) est le quotient entier."],
    "\\(\\texttt{range(5)}\\) fait 5 tours (0, 1, 2, 3, 4) : la borne 5 n'est jamais atteinte."],
});
LESSON_FIGS_V2.vect3e = () => (typeof FR2NDE_FIG !== "undefined" ? FR2NDE_FIG.vecGrid([[1, 1, 3, 2, "u"], [4, 3, 2, -2, "v"], [1, 1, 5, 0, "u + v"]], [], [0, 7], [0, 4]) : "");
LESSON_FIGS_V2.probcond = () => (typeof FR2NDE_FIG !== "undefined" ? FR2NDE_FIG.treeFig(["A", "B"], [0.6, 0.5, 0.25]) : "");
LESSON_FIGS_V2.tabsignes = () => (typeof FR2NDE_FIG !== "undefined" ? FR2NDE_FIG.signTable([["x − 1", 1], ["x + 3", -3]], "produit", [["−", "−", "+"], ["−", "+", "+"], ["+", "−", "+"]]) : "");
for (const [id, v] of Object.entries(LESSONS_V2)) LESSONS[id] = L_(...v);
// Commentaires testeurs du 14.11 (traités le 15.11) :
// « priorités : illustration incompréhensible » → étapes verticales, une flèche par opération, sous la ligne qu'elle transforme ;
// « multiples et diviseurs : mettre les paires de facteurs en accolade » → diviseurs alignés, paires reliées par une accolade.
LESSON_FIGS_V2.prio = () => {
  const rows = [["20 − 2 · ", "3²", ""], ["20 − ", "2 · 9", ""], ["", "20 − 18", ""], ["", "2", ""]], ops = ["1. la puissance : 3² = 9", "2. la multiplication : 2 · 9 = 18", "3. la soustraction : 20 − 18 = 2"];
  let g = "", y = 24;
  rows.forEach((r, i) => {
    const last = i === rows.length - 1;
    g += '<text x="150" y="' + y + '" class="f-txt" text-anchor="middle" font-size="17">' + (i ? "= " : "") + r[0] + '<tspan style="fill:' + (last ? "var(--ok)" : "var(--margin)") + '" font-weight="700">' + r[1] + "</tspan>" + r[2] + "</text>";
    if (!last) { g += '<path d="M150,' + (y + 7) + " L150," + (y + 25) + '" class="f-line" stroke-width="1.4"/><path d="M146,' + (y + 20) + " L150," + (y + 26) + " L154," + (y + 20) + '" class="f-line" fill="none" stroke-width="1.4"/>';
      g += '<text x="160" y="' + (y + 21) + '" class="f-txt" font-size="11.5">' + ops[i] + "</text>"; }
    y += 46;
  });
  return '<svg class="fig" viewBox="0 0 330 ' + (y - 18) + '" role="img" aria-label="calcul de 20 − 2 · 3² étape par étape">' + g + "</svg>";
};
LESSON_FIGS_V2.multdiv = () => {
  const d = [1, 2, 3, 4, 6, 12], X = (i) => 30 + i * 52, pairs = [[0, 5], [1, 4], [2, 3]];
  let g = "";
  d.forEach((v, i) => (g += '<text x="' + X(i) + '" y="26" class="f-txt" text-anchor="middle" font-size="18" font-weight="700">' + v + "</text>"));
  pairs.forEach(([a, b], k) => {
    const yb = 40 + (2 - k) * 22, xa = X(a), xb = X(b);
    g += '<path d="M' + xa + ",34 L" + xa + "," + yb + " L" + xb + "," + yb + " L" + xb + ',34" fill="none" class="f-accent" stroke="currentColor" stroke-width="1.6"/>';
    g += '<text x="' + (xa + xb) / 2 + '" y="' + (yb + 14) + '" class="f-accent f-txt" text-anchor="middle" font-size="12">' + d[a] + " · " + d[b] + " = 12</text>";
  });
  return '<svg class="fig" viewBox="0 0 320 124" role="img" aria-label="diviseurs de 12 reliés par paires">' + g + "</svg>";
};
if (typeof LESSON_FIGS !== "undefined") Object.assign(LESSON_FIGS, LESSON_FIGS_V2);

/* 06.12 soir (/contenu, contrôle global « le rappel parle-t-il de la question posée ? », suite du commentaire de l'auteur sur
   racprop) : rappels PROPRES À UNE TECHNIQUE, pour les techniques que le rappel général de la notion ne couvre pas (inventaire :
   tools/archive/contenu_rappels_06-12.md). Lus par rappelCtx (src/app.js), en tête du rappel de cours, avec les entrées RAPPEL_CTX
   de app.js. RAPPEL_X[id] = [[ctx, HTML, système]] : méthode en 2–3 étapes et un exemple, jamais la réponse ; « CH » / « FR » :
   séparation France / Suisse (vocabulaire PGDC / PGCD, préimage / antécédent, notations). Poids : les entrées sont rangées par
   paquet (morceaux « // @paquet » : cos = CO 9e–11e, 11s = dès la 11e, 13c = dès la 2e Collège, frx = France) ; ici, seules les
   fonctions d'ajout (les entrées au vocabulaire commun sont dans le morceau 11s, chargé aussi en France). */
globalThis.RAPPEL_X = globalThis.RAPPEL_X || {};
globalThis.RAPX = {
  put(id, re, titre, etapes, ex, sys) { (RAPPEL_X[id] = RAPPEL_X[id] || []).push([re,
    "<b>Pour cette question : " + titre + "</b><ol class=\"small\">" + etapes.map((e) => "<li>" + e + "</li>").join("") + "</ol>" + (ex ? "<p class=\"small\">Exemple : " + ex + "</p>" : ""), sys]); },
  ch(id, re, titre, etapes, ex) { RAPX.put(id, re, titre, etapes, ex, "CH"); },
  fr(id, re, titre, etapes, ex) { RAPX.put(id, re, titre, etapes, ex, "FR"); },
  both(id, re, titre, etapes, ex) { RAPX.put(id, re, titre, etapes, ex, "CH"); RAPX.put(id, re, titre, etapes, ex, "FR"); },
};
// @paquet cos — 06.12 soir (/contenu) : rappels de technique du CO 9e–10e (suisses)
  RAPX.ch("pow9", /^racine$/, "retrouver la base.", ["Cherche le nombre qui, multiplié par lui-même (2 fois pour un carré, 3 fois pour un cube), donne le résultat.", "Essaie des nombres simples, puis ajuste."], "\\(? \\cdot ? = 49\\) : \\(7 \\cdot 7 = 49\\).");
  RAPX.ch("relrep", /^(milieu|milieu-b|v27-rel-plongeurs|v27-rel-tiers)$/, "milieu et partage d'un segment.", ["Distance entre les deux nombres : le plus grand moins le plus petit.", "Milieu : on avance de la moitié de cette distance depuis le plus petit (ou : la somme des deux nombres divisée par 2).", "Partage en 3 : on avance d'un tiers de la distance."],
    "entre \\(-4\\) et \\(6\\) : distance 10, milieu \\(-4 + 5 = 1\\).");
  RAPX.ch("fracper", /^rang-groupe$/, "le chiffre d'un rang donné.", ["Repère la période et sa longueur \\(p\\) (le groupe de chiffres qui se répète).", "Divise le rang cherché par \\(p\\) : le reste dit quel chiffre du groupe on obtient (reste 0 : le dernier du groupe)."],
    "\\(0{,}\\overline{142857}\\) : 6 chiffres ; rang 20 = 3 groupes et reste 2, donc le 2e chiffre du groupe : 4.");
  RAPX.ch("volpave", /^(pave-hauteur|cube-arete|recipient-hauteur)$/, "retrouver une dimension.", ["Écris la formule : \\(V = a \\cdot b \\cdot c\\) (cube : \\(V = a^3\\)).", "Divise le volume par le produit des dimensions connues (cube : cherche le nombre dont le cube vaut \\(V\\))."],
    "\\(V = 60\\ \\text{cm}^3\\), base \\(5 \\times 4\\) : hauteur \\(60 : 20 = 3\\) cm.");
  RAPX.ch("vol", /^(pave-dim|cyl-h)$/, "retrouver une dimension.", ["Volume = aire de la base × hauteur.", "Hauteur = volume divisé par l'aire de la base (cylindre : base \\(\\pi r^2\\))."], "\\(V = 300\\ \\text{cm}^3\\), base \\(50\\ \\text{cm}^2\\) : hauteur 6 cm.");
  RAPX.ch("agrand", /^(perim-moitie|perim-k|angle-k|angle|perimetre)$/, "ce qui change, ce qui ne change pas.", ["Toutes les longueurs sont multipliées par \\(k\\) : le périmètre aussi.", "Les angles ne changent pas : la forme est gardée."], "facteur 3 : un périmètre de 10 cm devient 30 cm, un angle de 40° reste 40°.");
  RAPX.ch("decadd", /^(parenthese|regrouper)$/, "parenthèses, regrouper.", ["Calcule d'abord les parenthèses.", "Sans parenthèses, on peut changer l'ordre des termes d'une somme : regroupe ceux qui font un compte rond."],
    "\\(2{,}7 + 5{,}6 + 7{,}3 = (2{,}7 + 7{,}3) + 5{,}6 = 10 + 5{,}6\\).");
  RAPX.ch("rel", /^(puiss-sans-par|puiss-par|puiss-comp)$/, "puissances de nombres relatifs.", ["\\((-3)^2\\) : l'exposant porte sur \\(-3\\), \\((-3) \\cdot (-3) = 9\\).", "\\(-3^2\\) : l'exposant porte seulement sur 3, le « − » reste devant : \\(-(3 \\cdot 3) = -9\\).", "Exposant pair : résultat positif ; impair : le signe reste."], "");
  RAPX.ch("ordgr", /^(arrondir|arrondir-dec)$/, "arrondir.", ["Repère le chiffre du rang demandé.", "Regarde le chiffre juste après : 0 à 4, on garde ; 5 à 9, on augmente de 1 le chiffre du rang."], "\\(3{,}467\\) au dixième : le chiffre suivant est 6, donc \\(3{,}5\\).");
  RAPX.ch("premiers", /^(decomp-simp|decomp-pgdc|decomp-ppmc|carre-decomp)$/, "utiliser la décomposition.", ["PGDC : les facteurs premiers communs, avec le plus petit exposant ; PPMC : tous les facteurs, avec le plus grand exposant.",
    "Simplifier une fraction : on barre les facteurs communs au numérateur et au dénominateur.", "Carré parfait : tous les exposants de la décomposition sont pairs."], "\\(12 = 2^2 \\cdot 3\\) et \\(18 = 2 \\cdot 3^2\\) : PGDC \\(2 \\cdot 3 = 6\\), PPMC \\(2^2 \\cdot 3^2 = 36\\).");
  RAPX.ch("aire3", /^(stade-perim|fenetre-perim|perim-quart)$/, "un périmètre par décomposition.", ["Le périmètre suit seulement le contour extérieur : les côtés intérieurs ne comptent pas.", "Un demi-cercle de rayon \\(r\\) mesure \\(\\pi r\\), un quart de cercle \\(\\frac{\\pi r}{2}\\)."],
    "rectangle 10 × 4 terminé par deux demi-cercles de rayon 2 : \\(2 \\cdot 10 + 2 \\cdot \\pi \\cdot 2\\).");
  RAPX.ch("pct", /^(part-pct|pct-de-pct)$/, "exprimer une proportion en pourcentage.", ["Divise la part par le total.", "Multiplie par 100."], "12 élèves sur 30 : \\(12 : 30 = 0{,}4\\), soit 40 %.");
  RAPX.ch("polyreg", /^(construire|possible|aire-apotheme)$/, "polygone régulier : angles et aire.", ["Angle au centre : \\(\\frac{360°}{n}\\) ; un polygone régulier existe pour un angle intérieur donné si \\(n\\) est entier.", "Aire : \\(n\\) triangles égaux, chacun d'aire \\(\\frac{\\text{côté} \\cdot \\text{apothème}}{2}\\)."],
    "hexagone de côté 4 cm et d'apothème 3,5 cm : \\(6 \\cdot \\frac{4 \\cdot 3{,}5}{2}\\).");
  RAPX.ch("grandmanq", /^(para-meme-aire|tri-meme-aire|losange-diag)$/, "même aire, diagonale d'un losange.", ["Calcule l'aire connue.", "Losange : \\(A = \\frac{D \\cdot d}{2}\\), donc \\(d = \\frac{2A}{D}\\) ; triangle : \\(h = \\frac{2A}{b}\\)."], "losange d'aire 24 et de grande diagonale 8 : \\(d = 48 : 8\\).");
  RAPX.ch("grandmanq", /^(r-perim|r-aire)$/, "rayon ou diamètre d'un cercle.", ["Périmètre : \\(P = 2 \\pi r\\), donc \\(r = P : (2\\pi)\\).", "Aire : \\(A = \\pi r^2\\), donc \\(r^2 = A : \\pi\\), puis la racine."], "avec \\(\\pi = 3\\) : \\(P = 36\\) donne \\(r = 36 : 6\\).");
  RAPX.ch("pythfig", /^(losange-carreau|losange-vitrail|losange-panneau|trapeze-rect)$/, "losange, trapèze.", ["Losange : les diagonales sont perpendiculaires et se coupent en leur milieu ; un côté est l'hypoténuse d'un triangle rectangle de cathètes les demi-diagonales.",
    "Trapèze rectangle : trace la hauteur depuis le sommet ; elle découpe un rectangle et un triangle rectangle."], "diagonales 6 et 8 : demi-diagonales 3 et 4, côté 5.");
  RAPX.ch("eqverif", /^(verif-trouve|v27-ver-p)$/, "trouver un coefficient.", ["Remplace l'inconnue par la solution donnée.", "Il reste une équation dont l'inconnue est le coefficient : résous-la."], "\\(x = 2\\) est solution de \\(ax + 3 = 11\\) : \\(2a + 3 = 11\\).");
  /* 11.12 nuit (/contenu, formes des « Je sais… » de 9e) : conventions d'écriture (litelab, technique « Conventions d'écriture ») */
  RAPX.ch("litelab", /^(plus-court|puissance-qcm|sens|conv-carre|conv-parenth|erreur-ecriture)$/, "les conventions d'écriture.", ["Entre un nombre et une lettre, ou entre deux lettres, le point « · » est sous-entendu : \\(3a = 3 \\cdot a\\), \\(ab = a \\cdot b\\).", "\\(a^2 = a \\cdot a\\) (pas \\(2a\\)) et \\(a^3 = a \\cdot a \\cdot a\\).", "On écrit le nombre devant les lettres ; devant une parenthèse aussi, le « · » est sous-entendu : \\(2(a + b) = 2 \\cdot (a + b)\\)."], "\\(2 \\cdot a \\cdot 5 \\cdot a = 10a^2\\).");
  /* 10.12 (/contenu, « Je sais… » de 9e) : suites de nombres (litelab, formes suite-*) */
  RAPX.ch("litelab", /^suite-/, "une suite de nombres.", ["Calcule les écarts entre deux nombres voisins (le suivant moins le précédent).", "Écarts égaux : on ajoute toujours le même nombre ; écarts qui changent : regarde comment ils changent, ou si l'on multiplie.", "Rang \\(n\\) : du 1<sup>er</sup> au \\(n\\)<sup>e</sup> nombre, on ajoute l'écart \\(n - 1\\) fois."], "\\(3 \\;;\\; 7 \\;;\\; 11\\) : écart 4 ; le 10<sup>e</sup> nombre vaut \\(3 + 9 \\cdot 4\\).");
// @paquet 11s — 06.12 soir (/contenu) : rappels de technique au vocabulaire commun (Suisse dès la 11e, France)
  /* vocabulaire commun (relu pour la France) : une entrée par système ; paquet 11s, chargé en Suisse dès la 11e et en France */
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
// @paquet 11s — 06.12 soir (/contenu) : rappels de technique de 11e CO et de 1re Collège (suisses)
  /* 06.12 nuit (commentaire de l'auteur, racprop-2-aqy : « le rappel de cours ne va pas » ; « pour extraire une racine, le
     rappel c'est toujours la multiplication de racines ») : un rappel PAR FORME de racprop (11e et 1re), en tête du rappel. */
  RAPX.ch("racprop", /^(simplifier|extraire-grand)$/, "extraire une racine carrée (forme \\(a\\sqrt{b}\\)).", ["Cherche le <b>plus grand carré parfait</b> qui divise le nombre : essaie 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144… (ou décompose en facteurs premiers et groupe-les par deux).", "Écris le nombre comme ce carré × le reste, puis sors la racine du carré devant : \\(\\sqrt{k^2 \\cdot b} = k\\sqrt{b}\\).", "Vérifie que le reste \\(b\\) ne contient plus de carré parfait (sinon recommence)."], "\\(\\sqrt{637} = \\sqrt{49 \\cdot 13} = 7\\sqrt{13}\\).");
  RAPX.ch("racprop", /^extraire-cubique/, "extraire une racine cubique.", ["Cherche le plus grand <b>cube parfait</b> qui divise le nombre : 8, 27, 64, 125, 216, 343, 512, 729, 1'000…", "Écris le nombre comme ce cube × le reste, puis sors la racine cubique du cube : \\(\\sqrt[3]{k^3 \\cdot b} = k\\sqrt[3]{b}\\).", "Nombre négatif : la racine cubique d'un négatif est négative, le signe sort aussi."], "\\(\\sqrt[3]{-1\\text{'}029} = \\sqrt[3]{-343 \\cdot 3} = -7\\sqrt[3]{3}\\).");
  RAPX.ch("racprop", /^racine-cubique/, "calculer une racine cubique.", ["Cherche le nombre qui, multiplié <b>trois fois</b> par lui-même, donne le nombre sous la racine.", "Pense aux cubes connus : \\(2^3 = 8\\), \\(3^3 = 27\\), \\(4^3 = 64\\), \\(5^3 = 125\\), \\(10^3 = 1\\text{'}000\\).", "Sous la racine, un négatif donne un résultat négatif."], "\\(\\sqrt[3]{-2\\text{'}744} = -14\\), car \\((-14)^3 = -2\\text{'}744\\).");
  RAPX.ch("racprop", /^quotient/, "diviser des racines.", ["Regroupe sous une seule racine : \\(\\frac{\\sqrt{a}}{\\sqrt{b}} = \\sqrt{\\frac{a}{b}}\\) ; les nombres devant les racines se divisent entre eux.", "Calcule la division sous la racine.", "Extrais ensuite la racine si possible (carré parfait, ou forme \\(a\\sqrt{b}\\))."], "\\(\\frac{\\sqrt{147}}{\\sqrt{3}} = \\sqrt{49} = 7\\).");
  RAPX.ch("racprop", /^produit/, "multiplier des racines.", ["Regroupe sous une seule racine : \\(\\sqrt{a} \\cdot \\sqrt{b} = \\sqrt{a \\cdot b}\\) (de même pour les racines cubiques) ; les nombres devant se multiplient entre eux.", "Avant de multiplier de grands nombres, simplifie chaque racine (sors les carrés parfaits).", "Extrais la racine du résultat (forme \\(a\\sqrt{b}\\))."], "\\(\\sqrt{6} \\cdot \\sqrt{15} = \\sqrt{90} = \\sqrt{9 \\cdot 10} = 3\\sqrt{10}\\).");
  RAPX.ch("racprop", /^carre-radical$/, "le carré d'une racine.", ["\\(\\left(\\sqrt{b}\\right)^2 = b\\) : le carré « annule » la racine.", "Avec un nombre devant : \\(\\left(a\\sqrt{b}\\right)^2 = a^2 \\cdot b\\) (on élève <b>les deux</b> facteurs au carré)."], "\\(\\left(2\\sqrt{11}\\right)^2 = 4 \\cdot 11 = 44\\).");
  RAPX.ch("racprop", /^somme/, "additionner des racines.", ["On n'additionne pas sous la racine : \\(\\sqrt{a} + \\sqrt{b} \\neq \\sqrt{a + b}\\).", "Extrais chaque racine (forme \\(a\\sqrt{b}\\)) : il apparaît souvent la même racine partout.", "Additionne les nombres devant les racines <b>semblables</b>, comme \\(2x + 5x = 7x\\)."], "\\(\\sqrt{44} + \\sqrt{99} = 2\\sqrt{11} + 3\\sqrt{11} = 5\\sqrt{11}\\).");
  RAPX.ch("racprop", /^carree-cubique$/, "racine carrée et racine cubique ensemble.", ["Calcule chaque racine séparément : la carrée (nombre × lui-même), la cubique (nombre × lui-même × lui-même).", "Puis fais l'opération demandée."], "\\(\\sqrt{400} + \\sqrt[3]{-1\\text{'}000} = 20 - 10 = 10\\).");
  RAPX.ch("racprop", /^(diag-carre|hauteur|carre|cube|triangle)$/, "une longueur exacte.", ["Écris le calcul (Pythagore, aire, diagonale…) en gardant les racines : pas de valeur arrondie.", "Sous la racine, calcule le nombre, puis <b>extrais</b> : cherche le plus grand carré parfait qui le divise.", "Donne la réponse sous la forme \\(a\\sqrt{b}\\), avec \\(b\\) le plus petit possible."], "\\(\\sqrt{2^2 + 6^2} = \\sqrt{40} = \\sqrt{4 \\cdot 10} = 2\\sqrt{10}\\).");
  RAPX.ch("fracadd", /^(jardin|budget|pied|manquant|manquant-neg)$/, "la part qui reste.", ["Le tout vaut 1 : additionne d'abord les fractions connues (même dénominateur).", "La part qui reste vaut 1 moins cette somme."],
    "\\(\\frac{1}{2} + \\frac{1}{3} = \\frac{5}{6}\\), il reste \\(1 - \\frac{5}{6} = \\frac{1}{6}\\).");
  RAPX.ch("fracmul", /^(priofrac|parendiv)$/, "respecter les priorités.", ["Parenthèses d'abord.", "Puis les multiplications et les divisions, de gauche à droite.", "Enfin les additions et les soustractions."],
    "\\(\\frac{1}{2} + \\frac{1}{3} \\cdot \\frac{3}{4}\\) : on calcule d'abord \\(\\frac{1}{3} \\cdot \\frac{3}{4} = \\frac{1}{4}\\), puis \\(\\frac{1}{2} + \\frac{1}{4}\\).");
  RAPX.ch("sci", /^(produit|somme|quotient|calc-carre)$/, "calculer en notation scientifique.", ["Produit ou quotient : les nombres devant ensemble, les puissances de 10 ensemble (on additionne ou on soustrait les exposants).",
    "Somme : on écrit d'abord les deux nombres avec le même exposant.", "On remet le nombre devant entre 1 et 10."], "\\((2 \\cdot 10^3) \\cdot (4 \\cdot 10^5) = 8 \\cdot 10^8\\).");
  RAPX.ch("arith", /^(div-eucl|pralines|reste-kn)$/, "la division euclidienne.", ["On écrit \\(a = b \\cdot q + r\\), avec un reste \\(0 \\le r \\lt b\\).", "Le quotient \\(q\\) est la partie entière de \\(a : b\\) ; le reste vaut \\(r = a - b \\cdot q\\)."],
    "\\(47 = 6 \\cdot 7 + 5\\) : quotient 7, reste 5.");
  RAPX.ch("arith", /^irred/, "rendre une fraction irréductible.", ["Cherche le PGDC du numérateur et du dénominateur (décomposition en facteurs premiers).", "Divise les deux par ce PGDC."], "\\(\\frac{18}{24}\\) : PGDC 6, donc \\(\\frac{3}{4}\\).");
  RAPX.ch("vitesse", /-(ar|2t)$/, "la vitesse moyenne sur plusieurs trajets.", ["Calcule la durée (\\(t = d : v\\)) ou la distance (\\(d = v \\cdot t\\)) de chaque partie.", "Vitesse moyenne = distance totale divisée par la durée totale (ce n'est pas la moyenne des vitesses)."],
    "60 km à 60 km/h (1 h), puis 60 km à 30 km/h (2 h) : 120 km en 3 h, soit 40 km/h.");
  RAPX.ch("reduire", /^fractions/, "réduire des fractions littérales.", ["Écris les fractions avec le même dénominateur (le plus petit multiple commun).", "Additionne les numérateurs, puis réduis."],
    "\\(\\frac{x}{2} + \\frac{x}{3} = \\frac{3x}{6} + \\frac{2x}{6} = \\frac{5x}{6}\\).");
  RAPX.ch("eq1", /^(cas-zero|cas-aucune|cas-tous|impossible|indeterminee|cas-identite)$/, "aucune solution, ou tous les nombres ?", ["Regroupe les \\(x\\) d'un côté et les nombres de l'autre.",
    "Si les \\(x\\) disparaissent : une égalité fausse (\\(1 = 3\\)) donne « aucune » solution ; une égalité vraie (\\(0 = 0\\)) donne « tous » les nombres.", "Sinon, c'est une équation ordinaire (\\(x = 0\\) est une vraie solution)."],
    "\\(2x + 1 = 2x + 3\\) donne \\(1 = 3\\) : aucune solution.");
  RAPX.ch("eq1", /^(carres1|carres-elimines|carres-simples|carres-deux|identites|carre-mots)$/, "des \\(x^2\\) qui s'éliminent.", ["Développe chaque membre (identités remarquables comprises).", "Les \\(x^2\\) des deux côtés s'annulent : il reste une équation du premier degré."],
    "\\(x(x + 2) = x^2 + 6\\) devient \\(x^2 + 2x = x^2 + 6\\), puis \\(2x = 6\\).");
  RAPX.ch("eq1", /^(moins-paren|parentheses|paren3)$/, "des parenthèses.", ["Développe d'abord ; un « − » devant une parenthèse change le signe de chaque terme.", "Puis regroupe les \\(x\\) d'un côté et les nombres de l'autre."], "\\(5 - (x - 3) = 5 - x + 3\\).");
  RAPX.ch("ineq", /^(fractions|ineq-frac2)$/, "une inéquation avec des fractions.", ["Multiplie les deux membres par le dénominateur commun (positif : le sens ne change pas).", "Puis isole \\(x\\) comme d'habitude (diviser par un négatif retourne le sens)."],
    "\\(\\frac{x}{2} - 1 \\lt \\frac{x}{3}\\) : on multiplie par 6, \\(3x - 6 \\lt 2x\\).");
  RAPX.ch("sysineq", /^double/, "une double inégalité.", ["Fais la même opération sur les trois membres à la fois.", "Diviser par un nombre négatif retourne les deux signes."], "\\(-1 \\le 2x + 1 \\lt 7\\) : \\(-2 \\le 2x \\lt 6\\), puis \\(-1 \\le x \\lt 3\\).");
  RAPX.ch("ineq2", /^(produit|compte-entiers|produit-signe)$/, "le tableau de signes d'un produit.", ["Trouve le zéro de chaque facteur et place-les dans l'ordre.", "Note le signe de chaque facteur dans chaque intervalle, puis la règle des signes donne celui du produit.",
    "Garde les intervalles qui conviennent (bornes comprises pour ≤ et ≥)."], "\\((x - 1)(x + 3)\\) : zéros \\(-3\\) et \\(1\\) ; le produit est négatif entre les deux.");
  RAPX.ch("trinfact", /^(double|carre-coef|double-coef|deux-fractions)$/, "factoriser avec une identité.", ["Repère deux carrés : \\(a^2\\) et \\(b^2\\).", "Vérifie le double produit \\(2ab\\) : \\(a^2 + 2ab + b^2 = (a + b)^2\\) ; une différence de carrés donne \\((a - b)(a + b)\\)."],
    "\\(x^2 + 10x + 25 = (x + 5)^2\\), car \\(2 \\cdot x \\cdot 5 = 10x\\).");
  RAPX.ch("absval", /^(image|calcul|preimage)$/, "calculer avec des valeurs absolues.", ["\\(|a|\\) est la distance de \\(a\\) à 0 : \\(|-7| = 7\\), \\(|7| = 7\\).", "Calcule d'abord ce qui est à l'intérieur des barres.", "Préimages de \\(k > 0\\) par \\(|x|\\) : \\(k\\) et \\(-k\\)."],
    "\\(|3 - 10| = |-7| = 7\\).");
  RAPX.ch("ensembles", /^venn/, "un diagramme de Venn.", ["Commence par le centre : ceux qui sont dans les deux.", "Puis chaque partie seule : le total du groupe moins le centre.", "Ceux qui ne sont dans aucun : le total moins tout le reste."],
    "20 font du foot, 15 du tennis, 5 les deux : 15 foot seulement, 10 tennis seulement.");
  RAPX.ch("affine", /^(coef-expr|type-fonction|trace-pente)$/, "lire la pente dans l'expression.", ["Écris \\(f(x) = ax + b\\) : la pente est le coefficient de \\(x\\) (avec son signe), \\(b\\) le terme constant.", "\\(b = 0\\) : linéaire ; \\(a = 0\\) : constante."],
    "\\(f(x) = 5 - 2x\\) : pente \\(-2\\), ordonnée à l'origine 5.");
  RAPX.ch("affine", /^(antecedent|f-sup-g-droites)$/, "préimage, comparaison.", ["Préimage de \\(k\\) : résous \\(ax + b = k\\).", "Comparer \\(f(x)\\) et \\(g(x)\\) : résous l'inéquation \\(f(x) \\le g(x)\\) comme une équation, en retournant le sens si tu divises par un négatif."],
    "\\(f(x) = 2x + 1\\), préimage de 7 : \\(2x + 1 = 7\\).");
  RAPX.ch("tabval", /^(lineaire-tableau|situation-coef|expr-tableau|pourcent)$/, "retrouver l'expression.", ["Linéaire : \\(f(x) = a \\cdot x\\), avec \\(a = f(x) : x\\) (le même quotient dans tout le tableau).", "Affine : \\(a\\) = différence des images divisée par la différence des \\(x\\) ; \\(b = f(0)\\)."],
    "\\(f(4) = 10\\) pour une fonction linéaire : \\(a = 10 : 4 = 2{,}5\\).");
  RAPX.ch("tabval", /^(antecedent|deux-antecedents|antecedent-hors)$/, "chercher une préimage.", ["Une préimage de \\(k\\) est un nombre \\(x\\) tel que \\(f(x) = k\\) : résous cette équation (ou cherche \\(k\\) parmi les images).", "Il peut y en avoir une, plusieurs ou aucune."],
    "\\(f(x) = 3x - 1\\), préimage de 8 : \\(3x - 1 = 8\\).");
  RAPX.ch("fctlec", /^type-(graphe|tableau)$/, "reconnaître le type d'une fonction.", ["Graphique : droite par l'origine = linéaire ; autre droite = affine ; droite horizontale = constante ; parabole = quadratique.",
    "Tableau : quotient \\(f(x) : x\\) constant = linéaire ; images qui augmentent toujours de la même quantité (pas constant) = affine."], "");
  RAPX.ch("fimg", /^(ordonnee-origine|zeros-calcul|axes-triangle)$/, "zéros et ordonnée à l'origine.", ["Ordonnée à l'origine : \\(f(0)\\).", "Zéros : les solutions de \\(f(x) = 0\\) (un produit est nul si l'un des facteurs est nul).",
    "Les points sur les axes sont \\((0 \\,;\\, f(0))\\) et \\((\\text{zéro} \\,;\\, 0)\\)."], "\\(f(x) = (x - 2)(x + 5)\\) : \\(f(0) = -10\\).");
  RAPX.ch("pythrec", /^(repere|repere-rect2?|sommet-droit|repere-k)$/, "un triangle rectangle dans un repère ?", ["Calcule le carré de chaque côté : \\(AB^2 = \\Delta x^2 + \\Delta y^2\\).", "Réciproque de Pythagore : le plus grand carré est-il la somme des deux autres ?", "L'angle droit est en face du plus grand côté."],
    "\\(O(0 \\,;\\, 0)\\), \\(P(3 \\,;\\, 0)\\), \\(Q(3 \\,;\\, 4)\\) : \\(9 + 16 = 25\\), rectangle en \\(P\\).");
  RAPX.ch("volcone", /^(conr-k|cyl-k|agrand-aire|agrand-inverse)$/, "agrandir ou réduire.", ["Longueurs multipliées par \\(k\\) : aires par \\(k^2\\), volumes par \\(k^3\\).", "Inversement, si le volume est multiplié par \\(m\\), les longueurs le sont par \\(\\sqrt[3]{m}\\)."],
    "longueurs \\(\\times 2\\) : aire \\(\\times 4\\), volume \\(\\times 8\\).");
  /* 12.12 (commentaire volcone-3-fp4, 11e : « Rappel aucun rapport ; il me semble que c'était un problème réglé ») : le correctif du
     06.12 (rappel propre à la forme) ne couvrait que les formes inventoriées ce jour-là ; les formes arrivées depuis dans volcone
     (pyramide par l'apothème, 11.12 ; cône par la génératrice, sections) n'avaient aucun rappel propre, et le rappel de la notion
     (cônes versés dans un cylindre) ne parle ni d'apothème ni de génératrice. Contrôle : tests/enonces.html, section rappel_mots. */
  RAPX.ch("volcone", /^pyr-apo/, "la hauteur d'une pyramide à partir de l'apothème.", ["\\(O\\) est le centre de la base, \\(M\\) le milieu d'un côté : \\(OM\\) vaut la moitié du côté.", "Le triangle \\(SOM\\) est rectangle en \\(O\\) : \\(SO^2 = SM^2 - OM^2\\) (Pythagore). \\(SO\\) est la hauteur.", "Volume : \\(V = \\frac{A_{\\text{base}} \\cdot h}{3}\\)."],
    "côté 20, apothème 26 : \\(OM = 10\\), \\(SO^2 = 676 - 100 = 576\\), \\(SO = 24\\).");
  RAPX.ch("volcone", /^(generatrice|conegen|rayon-depuis-g|coupe-axiale)$/, "rayon, hauteur et génératrice d'un cône.", ["Le rayon \\(r\\), la hauteur \\(h\\) et la génératrice \\(g\\) forment un triangle rectangle (angle droit au centre de la base) : \\(g^2 = r^2 + h^2\\).", "Il manque la hauteur ou le rayon : \\(h^2 = g^2 - r^2\\) (ou \\(r^2 = g^2 - h^2\\)), puis la racine.", "Volume du cône : \\(V = \\frac{\\pi r^2 h}{3}\\).", "Coupé par un plan qui contient son axe, le cône donne une section en triangle isocèle : base = diamètre, côtés = génératrices."],
    "\\(r = 9\\), \\(h = 40\\) : \\(g^2 = 81 + 1\\text{'}600 = 1\\text{'}681\\), \\(g = 41\\).");
  /* 13.12 (tests/enonces#rappel_mots, page enfin complète) : section-forme (perco.js) sans rappel qui parle de section */
  RAPX.ch("volcone", /^section-forme$/, "la section d'un solide par un plan.", ["Une boule coupée par un plan : la section est un disque.", "Un cône ou un cylindre coupé parallèlement à sa base : un disque.", "Un plan qui contient l'axe : un rectangle pour le cylindre, un triangle isocèle pour le cône."],
    "Cylindre de rayon \\(5\\) cm et de hauteur \\(3\\) cm coupé par son axe : rectangle de \\(10\\) cm sur \\(3\\) cm.");
  RAPX.ch("volcone", /^section-(rayon|distance)$/, "la section d'une boule par un plan.", ["La section est un disque. Le centre de la boule, le centre de ce disque et un point de son bord forment un triangle rectangle.", "\\(R^2 = d^2 + r^2\\) : \\(R\\) rayon de la boule, \\(d\\) distance du plan au centre, \\(r\\) rayon de la section."],
    "\\(R = 26\\), \\(d = 10\\) : \\(r^2 = 676 - 100 = 576\\), \\(r = 24\\).");
  RAPX.ch("pythfig", /^(conegen|conehaut)$/, "Pythagore dans un cône.", ["Le rayon \\(r\\), la hauteur \\(h\\) et la génératrice \\(g\\) forment un triangle rectangle (angle droit au centre de la base) : \\(g^2 = r^2 + h^2\\).", "Il manque la hauteur : \\(h^2 = g^2 - r^2\\), puis la racine."],
    "\\(r = 9\\), \\(g = 41\\) : \\(h^2 = 1\\text{'}681 - 81 = 1\\text{'}600\\), \\(h = 40\\).");
  RAPX.ch("simil", /^hom-/, "une homothétie dans un repère.", ["De \\(C\\) vers l'image : on multiplie les écarts par \\(k\\) : \\(x' = x_C + k(x_A - x_C)\\), de même pour \\(y\\).", "\\(k \\lt 0\\) : l'image est de l'autre côté de \\(C\\)."],
    "\\(C(1 \\,;\\, 1)\\), \\(A(3 \\,;\\, 2)\\), \\(k = 2\\) : \\(A'(5 \\,;\\, 3)\\).");
  RAPX.ch("exactes", /^(demi-equi|diag-rect|cube|carre-disque)$/, "valeurs exactes dans une figure.", ["Demi-triangle équilatéral (30°–60°–90°) : le petit côté vaut la moitié de l'hypoténuse, l'autre côté le petit côté fois \\(\\sqrt{3}\\).",
    "Rectangle : Pythagore ; cube d'arête \\(a\\) : diagonale \\(a\\sqrt{3}\\).", "Carré de côté \\(c\\) : cercle inscrit de rayon \\(\\frac{c}{2}\\), cercle circonscrit de rayon \\(\\frac{c\\sqrt{2}}{2}\\)."], "");
  RAPX.ch("trigrel", /^(complement-simple|complement-calc|simplifier|complementaire)$/, "angles complémentaires, simplifier.", ["Les deux angles aigus d'un triangle rectangle sont complémentaires : \\(\\sin(90° - \\alpha) = \\cos \\alpha\\) et \\(\\cos(90° - \\alpha) = \\sin \\alpha\\).",
    "Pour simplifier : \\(\\sin^2 \\alpha + \\cos^2 \\alpha = 1\\) et \\(\\tan \\alpha = \\frac{\\sin \\alpha}{\\cos \\alpha}\\)."], "");
  /* 10.12 (/contenu, « Je sais… » de 1re Collège, 1.GE.01e) : justifier un calcul d'angle (angles, formes justif-*) */
  RAPX.ch("angles", /^justif-/, "justifier une étape.", ["Une égalité d'angles se justifie par une propriété précise (angles alternes-internes avec des droites PARALLÈLES, angle inscrit, triangle isocèle…), jamais par « ça se voit ».", "Vérifie que l'hypothèse de la propriété est donnée dans l'énoncé (droites parallèles, longueurs égales, diamètre…).", "Dans une chaîne de calculs, contrôle chaque étape : la première étape sans justification valable est l'erreur."], "angles alternes-internes égaux seulement si les droites sont parallèles.");
// @paquet 13c — 06.12 soir (/contenu) : rappels de technique de 2e–4e Collège (suisses)
  RAPX.ch("trigfn", /^(position-min|position-max|zero-rad|zeros|min-cos|max-sin)$/, "position des extremums et des zéros.", ["\\(\\sin u\\) vaut 1 pour \\(u = 90°\\) (\\(\\frac{\\pi}{2}\\)), \\(-1\\) pour \\(u = 270°\\), 0 pour \\(u = 0°\\) ou \\(180°\\) ; \\(\\cos u\\) vaut 1 pour \\(u = 0\\), \\(-1\\) pour \\(u = 180°\\).", "Avec \\(u = kx\\) : on divise ensuite par \\(k\\)."],
    "\\(\\sin(2x)\\) est maximal pour \\(2x = 90°\\), soit \\(x = 45°\\).");
  RAPX.ch("expo", /^(coef-puissance|somme-puissances|changement-variable)$/, "facteur, somme de puissances.", ["\\(b^{x + 1} = b \\cdot b^x\\) : sors les puissances de la même base.", "Somme : mets \\(b^x\\) en évidence, \\(2^x + 2^{x + 1} = 3 \\cdot 2^x\\).", "Changement de variable : pose \\(X = b^x\\) (toujours positif)."], "");
  RAPX.ch("trigcercle", /^(exact-simple|sin-exact|cos-exact|tan-exact)$/, "valeurs exactes.", ["Repère l'angle de référence (30°, 45°, 60°) : \\(\\sin 30° = \\frac{1}{2}\\), \\(\\sin 45° = \\frac{\\sqrt{2}}{2}\\), \\(\\sin 60° = \\frac{\\sqrt{3}}{2}\\) (et l'inverse pour le cosinus).", "Le quadrant donne le signe : \\(\\cos\\) est l'abscisse, \\(\\sin\\) l'ordonnée du point du cercle."],
    "\\(\\cos 120°\\) : référence 60°, point à gauche, donc négatif.");
  RAPX.ch("homogrec", /^(image-interdite|v27-hom2-interdit|v27-hom3-affiches)$/, "valeur jamais atteinte.", ["La valeur que \\(f\\) n'atteint jamais est l'asymptote horizontale \\(y = \\frac{a}{c}\\).", "C'est aussi la valeur interdite de \\(f^{-1}\\) (son dénominateur s'annule)."], "");
  RAPX.ch("expfrac", /^(x-puiss|x-puiss-23|x-puiss-neg)$/, "résoudre \\(x^r = a\\).", ["Élève les deux membres à la puissance \\(\\frac{1}{r}\\) : \\(x = a^{\\frac{1}{r}}\\) (pour \\(x > 0\\)).", "\\(x^{\\frac{2}{3}} = 4\\) donne \\(x = 4^{\\frac{3}{2}}\\)."], "");
  RAPX.ch("probaxiomes", /^de-truque/, "un dé truqué.", ["La somme des probabilités des six faces vaut 1.", "Écris chaque probabilité avec la même inconnue (« deux fois plus probable » : \\(2p\\)), puis résous."], "");
  RAPX.ch("distances", /^(aire-rectangle|aire-formule|pyramide)$/, "aires et volumes dans l'espace.", ["Longueurs : la norme des vecteurs côtés ; aire d'un parallélogramme : \\(\\|\\vec{u} \\times \\vec{v}\\|\\).", "Pyramide : \\(V = \\frac{1}{3} \\cdot \\text{aire de la base} \\cdot h\\), où \\(h\\) est la distance du sommet au plan de la base."], "");
  RAPX.ch("binomiale", /^(retrouver-p|retrouver-n|taille-minimale)$/, "retrouver \\(n\\) ou \\(p\\).", ["Avec l'espérance : \\(E = np\\) ; avec la variance : \\(V = np(1 - p)\\).", "« Au moins un succès » : \\(1 - (1 - p)^n \\ge\\) seuil, puis on cherche le plus petit \\(n\\) (logarithme ou essais)."], "");
  RAPX.ch("normale", /^(trouver-mu|trouver-sigma)$/, "retrouver \\(\\mu\\) ou \\(\\sigma\\).", ["La courbe est symétrique autour de \\(\\mu\\) : 50 % au-dessous, 50 % au-dessus.", "Repère l'intervalle \\(\\mu \\pm \\sigma\\) (68 %) ou \\(\\mu \\pm 2\\sigma\\) (95 %) dans l'énoncé, et déduis-en \\(\\sigma\\)."], "");
  RAPX.ch("normale", /^effectif$/, "un effectif attendu.", ["Calcule la probabilité avec la règle 68-95-99,7.", "Effectif attendu = effectif total × cette probabilité."], "");
  /* 10.12 (/contenu, « Je sais… » de 2e et 3e Collège) : droite paramétrique (vecteurs, param-*), équation bicarrée (polyfact) */
  RAPX.ch("vecteurs", /^param-/, "équation vectorielle d'une droite.", ["Forme : \\(\\begin{pmatrix} x \\\\ y \\end{pmatrix} = \\overrightarrow{OA} + t\\,\\vec d\\), avec un point \\(A\\) et un vecteur directeur \\(\\vec d\\) (par deux points : \\(\\vec d = \\overrightarrow{AB}\\)).", "Un point de la droite : remplace \\(t\\) ; un point donné : trouve \\(t\\) avec une ligne, vérifie avec l'autre.", "Équation réduite : pente \\(\\frac{d_y}{d_x}\\), puis \\(h\\) avec le point \\(A\\)."], "\\(A(1 \\,;\\, 2)\\), \\(\\vec d = \\begin{pmatrix} 3 \\\\ 1 \\end{pmatrix}\\) : pour \\(t = 2\\), le point \\((7 \\,;\\, 4)\\).");
  RAPX.ch("derivcomp", /^(arc-reference|arctan-compose|arcsin-compose|arccos-compose|arctan-produit)$/, "dériver arcsin, arccos, arctan.", ["\\((\\arcsin x)' = \\frac{1}{\\sqrt{1 - x^2}}\\), \\((\\arccos x)' = -\\frac{1}{\\sqrt{1 - x^2}}\\), \\((\\arctan x)' = \\frac{1}{1 + x^2}\\).", "Composée : multiplie par la dérivée intérieure ; produit : \\((uv)' = u'v + uv'\\)."], "\\((\\arctan(3x))' = \\frac{3}{1 + 9x^2}\\).");
  RAPX.ch("integrale", /^fint-/, "une fonction définie par une intégrale.", ["\\(F(x) = \\int_a^x f(t)\\,dt\\) a pour dérivée \\(F'(x) = f(x)\\) (théorème fondamental) et \\(F(a) = 0\\).", "Borne \\(u(x)\\) : \\(G'(x) = u'(x) \\cdot f(u(x))\\).", "Extremum de \\(F\\) : là où \\(f\\) change de signe."], "\\(F(x) = \\int_0^x (t - 2)\\,dt\\) : \\(F'(x) = x - 2\\), minimum en \\(x = 2\\).");
  RAPX.ch("polyfact", /^bicarree$/, "une équation bicarrée.", ["Pose \\(t = x^2\\) : l'équation devient du 2<sup>e</sup> degré en \\(t\\).", "Résous en \\(t\\), puis garde les \\(t \\ge 0\\) : \\(x = \\pm\\sqrt{t}\\)."], "\\(x^4 - 5x^2 + 4 = 0\\) : \\(t = 1\\) ou \\(4\\), donc \\(x = \\pm 1\\) ou \\(\\pm 2\\).");
// @paquet frx — 06.12 soir (/contenu) : rappels de technique de la France (vocabulaire français : antécédent, PGCD, ×, ÷)
  /* 07.12 (/contenu, passe lycée FR 2) : techniques nouvelles de 2nde (fraction irréductible), 1re (notations d'une variable aléatoire), Tle (base du cube) */
  RAPX.fr("fracops", /^irreductible-/, "la fraction irréductible.", ["Décompose le numérateur et le dénominateur en produits de facteurs premiers.", "Barre les facteurs communs : il n'en reste aucun quand la fraction est irréductible."], "\\(\\frac{12}{18} = \\frac{2 \\times 2 \\times 3}{2 \\times 3 \\times 3} = \\frac{2}{3}\\).");
  RAPX.fr("vaesp", /^(p-x-sup|notation-qcm)$/, "les notations \\(\\{X = a\\}\\), \\(\\{X \\le a\\}\\), \\(P(X > a)\\).", ["\\(\\{X \\le a\\}\\) est l'évènement « X prend une valeur inférieure ou égale à a » : on additionne les probabilités de ces valeurs.", "\\(P(X > a) = 1 - P(X \\le a)\\) : passer par l'évènement contraire est souvent plus court."], "loi \\(1 ; 2 ; 3\\) avec \\(0{,}2 ; 0{,}5 ; 0{,}3\\) : \\(P(X \\le 2) = 0{,}2 + 0{,}5 = 0{,}7\\).");
  RAPX.fr("colin", /^(decomposition-cube|base-cube|decomposition-milieu)$/, "décomposer dans une base du cube.", ["Choisis un sommet de départ et les trois arêtes qui en partent : ce sont les trois vecteurs de base.", "Va d'un point à l'autre en suivant les arêtes (relation de Chasles) ; chaque arête parcourue à l'envers compte avec un signe −.", "Trois vecteurs forment une base s'ils ne sont pas dans un même plan."], "dans le cube \\(ABCDEFGH\\), \\(\\overrightarrow{AG} = \\overrightarrow{AB} + \\overrightarrow{AD} + \\overrightarrow{AE}\\).");
  RAPX.fr("distances", /^(aire-rectangle|aire-formule|pyramide)$/, "aires et volumes dans l'espace.", ["Longueurs : la norme des vecteurs côtés ; un angle droit se vérifie avec un produit scalaire nul.", "Pyramide : \\(V = \\frac{1}{3} \\times \\text{aire de la base} \\times h\\), où \\(h\\) est la distance du sommet au plan de la base."], "");
  /* 08.12 (/contenu niveau 2nde) : formes de 2nde d'ordgr, valnum, pct */
  RAPX.fr("ordgr", /^(produit|verifier)$/, "estimer un produit pour vérifier un calcul.", ["Arrondis chaque facteur à un seul chiffre significatif (53 ≈ 50, 74 ≈ 70).", "Calcule mentalement le produit des arrondis : il donne l'ordre de grandeur du résultat exact."], "\\(53 \\times 74 \\approx 50 \\times 70 = 3\\,500\\) : un résultat de 39 220 est faux.");
  RAPX.fr("ordgr", /^og-(sci|quot|erreur)$/, "l'ordre de grandeur avec des puissances de 10.", ["Arrondis les nombres devant les puissances de 10 à l'unité et calcule-les à part.", "Exposants : on ADDITIONNE pour un produit, on SOUSTRAIT pour un quotient (attention aux exposants négatifs).", "Ramène le nombre devant la puissance de 10 entre 1 et 10 : \\(15 \\times 10^{2} = 1{,}5 \\times 10^{3}\\)."], "\\(\\dfrac{6 \\times 10^{4} \\times 2 \\times 10^{-3}}{4 \\times 10^{-2}} = 3 \\times 10^{4 - 3 + 2} = 3 \\times 10^{3}\\).");
  RAPX.fr("valnum", /^vn-rac$/, "remplacer x par une valeur avec un radical.", ["\\((a\\sqrt{b})^2 = a^2 \\times b\\) et \\((\\sqrt{b})^2 = b\\).", "\\((a + \\sqrt{b})^2 = a^2 + 2a\\sqrt{b} + b\\) : développe avec l'identité remarquable, puis regroupe les nombres et les radicaux."], "pour \\(x = 1 + \\sqrt{3}\\) : \\(x^2 = 4 + 2\\sqrt{3}\\).");
  RAPX.fr("valnum", /^vn-pi$/, "un volume en valeur exacte (kπ).", ["Remplace les longueurs dans la formule sans arrondir π : garde π comme une lettre.", "Si l'énoncé donne le diamètre, prends le rayon : la moitié.", "Cylindre \\(\\pi r^2 h\\), cône \\(\\frac{1}{3}\\pi r^2 h\\), boule \\(\\frac{4}{3}\\pi r^3\\)."], "cylindre de rayon 3 et de hauteur 5 : \\(V = \\pi \\times 9 \\times 5 = 45\\pi\\).");
  RAPX.fr("pct", /^pc-mix/, "réunir deux groupes.", ["Calcule pour chaque groupe la part de l'ensemble concernée : proportion du groupe × proportion dans le groupe.", "Additionne ces parts (on n'additionne jamais directement les pourcentages des groupes)."], "60 % de filles dont 25 % sportives, 40 % de garçons dont 40 % : \\(0{,}6 \\times 0{,}25 + 0{,}4 \\times 0{,}4 = 0{,}31\\), soit 31 %.");
  RAPX.fr("multdiv", /^(div-|dividende|mixte)/, "la division euclidienne.", ["On écrit \\(a = b \\times q + r\\), avec un reste \\(0 \\le r \\lt b\\).", "Le quotient \\(q\\) est le nombre de fois que \\(b\\) tient dans \\(a\\) ; le reste \\(r = a - b \\times q\\)."], "\\(47 = 6 \\times 7 + 5\\).");
  RAPX.fr("multdiv", /^(pair-impair|consecutifs)$/, "écritures \\(2k\\) et \\(2k + 1\\).", ["Un nombre pair s'écrit \\(2k\\), un impair \\(2k + 1\\) (\\(k\\) entier).", "Deux entiers consécutifs : \\(n\\) et \\(n + 1\\) ; on développe puis on factorise par 2 pour conclure."], "\\(2k + (2k + 2) = 4k + 2 = 2(2k + 1)\\).");
  RAPX.fr("aire1", /^(cote|largeur|perimetre-aire|carre-perim)$/, "retrouver une dimension.", ["Écris la formule (rectangle \\(A = L \\times \\ell\\), carré \\(A = c^2\\), périmètre \\(P = 4c\\)…).", "Remplace ce qui est connu et isole la dimension cherchée : \\(\\ell = A \\div L\\)."], "rectangle d'aire 24 cm² et de longueur 6 cm : \\(\\ell = 24 \\div 6\\).");
  RAPX.fr("aire1", /^(compose|parquet|cadre)/, "une figure composée.", ["Découpe la figure en rectangles, carrés et triangles (ou pars d'un grand rectangle et enlève ce qui manque).", "Calcule chaque aire, puis additionne (ou soustrais)."], "cadre : aire du grand rectangle moins aire du petit.");
  RAPX.fr("aire2", /^(hauteur-para|losange-diag|para-base)$/, "retrouver une dimension.", ["Parallélogramme : \\(A = b \\times h\\), donc \\(h = A \\div b\\).", "Losange : \\(A = \\frac{D \\times d}{2}\\), donc \\(d = \\frac{2A}{D}\\)."], "");
  RAPX.fr("pct", /^(boules|demi-pension|classe-pct|comparer-pct|election|pc-prop|pc-prop-prop)$/, "exprimer une proportion.", ["Divise la partie par le total.", "Pour un pourcentage, multiplie par 100."], "12 élèves sur 30 : \\(12 \\div 30 = 0{,}4\\), soit 40 %.");
  RAPX.fr("pct", /^(pc-tout|pc-depart)$/, "retrouver le tout.", ["La partie vaut la proportion fois le tout : partie \\(= p \\times\\) tout.", "Donc tout \\(=\\) partie \\(\\div p\\)."], "30 % du total valent 12 : total \\(= 12 \\div 0{,}3\\).");
  RAPX.fr("reladd", /^(opposes|regrouper)$/, "sommes de plusieurs relatifs.", ["Deux nombres opposés s'annulent : \\((-7) + 7 = 0\\).", "Regroupe les positifs d'un côté et les négatifs de l'autre, puis fais la différence."], "");
  RAPX.fr("premiers", /^(fractions-egales|simplifier-premiers|bouquets)$/, "utiliser la décomposition.", ["Décompose numérateur et dénominateur en produits de facteurs premiers.", "Simplifier : on barre les facteurs communs. Bouquets identiques : le nombre de bouquets divise chaque quantité (on cherche le plus grand diviseur commun)."], "\\(\\frac{12}{18} = \\frac{2 \\times 2 \\times 3}{2 \\times 3 \\times 3} = \\frac{2}{3}\\).");
  RAPX.fr("agrand", /^(aire-agr|volume-agr|volume-coef)$/, "aires et volumes.", ["Longueurs multipliées par \\(k\\) : aires par \\(k^2\\), volumes par \\(k^3\\)."], "longueurs \\(\\times 2\\) : aire \\(\\times 4\\), volume \\(\\times 8\\).");
  RAPX.fr("volcone", /^(revolution|revol-diametre|generatrice|conr|cube)$/, "solides de révolution.", ["Un rectangle qui tourne autour d'un côté donne un cylindre ; un triangle rectangle qui tourne autour d'un côté de l'angle droit donne un cône.", "La génératrice du cône est l'hypoténuse : \\(g^2 = r^2 + h^2\\).", "Agrandissement de rapport \\(k\\) : volume \\(\\times k^3\\)."], "");
  RAPX.fr("sci", /^(coeur|cheveu|virus|bacterie|dist|pop|lune)$/, "ordres de grandeur, préfixes.", ["Préfixes : giga \\(10^9\\), méga \\(10^6\\), kilo \\(10^3\\), milli \\(10^{-3}\\), micro \\(10^{-6}\\), nano \\(10^{-9}\\).", "Écris la valeur \\(a \\times 10^n\\), avec \\(1 \\le a \\lt 10\\)."], "\\(5\\ \\mu\\text{m} = 5 \\times 10^{-6}\\ \\text{m}\\).");
  RAPX.fr("ucomp", /^(pompier|fontaine|pompe|robinet|cascade|lavage|jardin|cave)$/, "un débit.", ["Débit = volume \\(\\div\\) durée (en L/min, en m³/h, …).", "Pour changer d'unité : \\(1\\ \\text{m}^3 = 1\\,000\\ \\text{L}\\), \\(1\\ \\text{h} = 60\\ \\text{min}\\)."], "\\(120\\ \\text{L}\\) en 4 min : 30 L/min.");
  RAPX.fr("ucomp", /^(conv-vol|conv-aire)$/, "volumes, contenances, aires.", ["Aires : \\(\\times 100\\) d'une unité à la suivante ; volumes : \\(\\times 1\\,000\\).", "\\(1\\ \\text{dm}^3 = 1\\ \\text{L}\\) et \\(1\\ \\text{cm}^3 = 1\\ \\text{mL}\\)."], "\\(2{,}5\\ \\text{dm}^3 = 2{,}5\\ \\text{L}\\).");
  RAPX.fr("ucomp", /^(conv|conv-s|trajet|gps|batterie|appli|natation|concert)$/, "durées en heures décimales.", ["Minutes \\(\\div 60\\) donne la fraction d'heure : 15 min \\(= 0{,}25\\) h.", "Dans l'autre sens : la partie décimale \\(\\times 60\\) donne les minutes."], "\\(1{,}75\\) h \\(= 1\\) h 45 min.");
  RAPX.fr("diagr", /^histo-/, "un histogramme.", ["Chaque rectangle représente une classe ; avec des classes de même amplitude, sa hauteur est l'effectif.", "Fréquence d'une classe = effectif de la classe \\(\\div\\) effectif total."], "");
  RAPX.fr("proba", /^(deux-enfants|urne-remise|remise|somme|produit|au-moins-|meme-couleur)/, "deux épreuves.", ["Dresse un tableau à double entrée (ou un arbre) avec toutes les issues équiprobables.", "« Au moins un » : 1 moins la probabilité de « aucun »."], "deux dés : 36 issues.");
  RAPX.fr("parenth", /^(ecr-mult|div-frac)$/, "écritures multiplicatives.", ["\\(\\frac{x}{a} = \\frac{1}{a} \\times x\\) ; diviser par un nombre, c'est multiplier par son inverse.", "\\(\\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\times \\frac{d}{c}\\)."], "");
  RAPX.fr("puiss", /^sci10$/, "l'écriture scientifique.", ["\\(a \\times 10^n\\) avec \\(1 \\le a \\lt 10\\).", "Déplacer la virgule d'un rang vers la gauche augmente l'exposant de 1."], "\\(3\\,450 = 3{,}45 \\times 10^3\\).");
  RAPX.fr("rac", /^rac-simpl$/, "écrire \\(a\\sqrt{b}\\).", ["Cherche le plus grand carré parfait qui divise le nombre sous la racine.", "\\(\\sqrt{k^2 \\times b} = k\\sqrt{b}\\)."], "\\(\\sqrt{72} = \\sqrt{36 \\times 2} = 6\\sqrt{2}\\).");
  RAPX.fr("affine", /^(reconnaitre10|coef-expr|type-fonction)$/, "reconnaître une fonction affine.", ["Développe et réduis : une fonction affine s'écrit \\(f(x) = ax + b\\) ; linéaire si \\(b = 0\\).", "Un \\(x^2\\), un \\(\\frac{1}{x}\\) ou un \\(\\sqrt{x}\\) qui reste : elle n'est pas affine."], "");
  RAPX.fr("factor", /^(trinome|trinome-pos|methode|trinome-complete|trinome-max)$/, "factoriser un trinôme.", ["Cherche les racines \\(x_1\\), \\(x_2\\) (racine évidente ou discriminant).", "\\(ax^2 + bx + c = a(x - x_1)(x - x_2)\\)."], "");
  RAPX.fr("ensembles", /^(double-ineq|distance)$/, "inégalités et distance.", ["\\(|x - a| \\le r\\) : la distance de \\(x\\) à \\(a\\) est au plus \\(r\\), donc \\(x \\in [a - r \\,;\\, a + r]\\).", "Double inégalité : même opération sur les trois membres."], "");
  RAPX.fr("stats", /^(classes-moy|classe-mediane)$/, "séries regroupées en classes.", ["Chaque classe est représentée par son centre (milieu de la classe).", "Moyenne : somme des centres × effectifs, divisée par l'effectif total."], "");
  RAPX.fr("stats", /^(transformation|decalage-sigma|decalage-moyenne)$/, "effet d'une transformation.", ["Ajouter \\(b\\) à toutes les valeurs : la moyenne augmente de \\(b\\), l'écart-type ne change pas.", "Multiplier par \\(a > 0\\) : moyenne et écart-type multipliés par \\(a\\)."], "");
  RAPX.fr("quartiles", /^valeur-extreme$/, "une valeur extrême.", ["La moyenne est sensible aux valeurs extrêmes ; la médiane et les quartiles beaucoup moins."], "");
  RAPX.fr("algopy", /^(boucle-for|boucle-while|suite)$/, "les boucles.", ["\\(\\texttt{for i in range(n)}\\) : le bloc est répété \\(n\\) fois (i va de 0 à \\(n - 1\\)).", "\\(\\texttt{while}\\) : le bloc est répété tant que la condition est vraie ; note les valeurs à chaque tour."], "");
  RAPX.fr("ineq2", /^(carre-borne|carre-parfait)$/, "\\(x^2 \\le k\\).", ["Pour \\(k > 0\\) : \\(x^2 \\le k\\) équivaut à \\(-\\sqrt{k} \\le x \\le \\sqrt{k}\\).", "\\(x^2 \\ge k\\) : \\(x \\le -\\sqrt{k}\\) ou \\(x \\ge \\sqrt{k}\\)."], "");
  RAPX.fr("suitedef", /^(difference|sens-variation)$/, "le sens de variation d'une suite.", ["Calcule \\(u_{n+1} - u_n\\) et simplifie.", "Toujours positif : suite croissante ; toujours négatif : décroissante."], "");
  RAPX.fr("suitedef", /^(algo-seuil|conjecture-limite|point-fixe)$/, "seuil et limite.", ["Calcule les termes un à un (ou fais tourner l'algorithme) jusqu'à dépasser le seuil.", "Si les termes se stabilisent, leur valeur limite \\(\\ell\\) vérifie souvent \\(\\ell = f(\\ell)\\)."], "");
  RAPX.fr("derivregles", /^vitesse-max$/, "une vitesse maximale.", ["La vitesse est la dérivée de la position.", "Elle est maximale là où sa propre dérivée s'annule en changeant de signe (de + à −)."], "");
  RAPX.fr("probarbre", /^(premier-succes-|au-moins-un-|bernoulli-)/, "épreuves de Bernoulli répétées.", ["Chaque épreuve : succès avec la probabilité \\(p\\), échec avec \\(1 - p\\).", "« Au moins un succès » : \\(1 - (1 - p)^n\\) ; premier succès à la \\(k\\)-ième : \\((1 - p)^{k - 1} \\times p\\)."], "");
  RAPX.fr("trigrad", /^(valeur-sin|valeur-cos|lecture-cos|lecture-sin|somme)$/, "valeurs remarquables.", ["\\(\\cos \\frac{\\pi}{3} = \\frac{1}{2}\\), \\(\\cos \\frac{\\pi}{4} = \\frac{\\sqrt{2}}{2}\\), \\(\\cos \\frac{\\pi}{6} = \\frac{\\sqrt{3}}{2}\\) (et l'inverse pour le sinus).", "Le point du cercle donne le signe : \\(\\cos\\) est l'abscisse, \\(\\sin\\) l'ordonnée."], "");
  RAPX.fr("trigrad", /^(comparer|image-intervalle)$/, "comparer, encadrer.", ["Sur \\([0 \\,;\\, \\pi]\\), \\(\\cos\\) est décroissante (de 1 à \\(-1\\)).", "Sur \\(\\left[-\\frac{\\pi}{2} \\,;\\, \\frac{\\pi}{2}\\right]\\), \\(\\sin\\) est croissante."], "");
  RAPX.fr("denombr", /^(election|file|podium|relais|livres)$/, "arrangements, permutations.", ["Ranger \\(n\\) objets : \\(n! = n \\times (n - 1) \\times \\ldots \\times 1\\).", "Choisir \\(k\\) objets dans l'ordre parmi \\(n\\) : \\(n \\times (n - 1) \\times \\ldots\\) (\\(k\\) facteurs)."], "podium de 3 parmi 8 : \\(8 \\times 7 \\times 6\\).");
  RAPX.fr("combi", /^(puissance-|au-moins-une)/, "\\(k\\)-uplets.", ["\\(k\\) choix successifs avec répétition parmi \\(n\\) : \\(n^k\\) possibilités.", "« Au moins une » : le total moins les cas où il n'y en a aucune."], "code de 4 chiffres : \\(10^4\\).");
  RAPX.fr("suitelim", /^(croissance-comparee|seuil-limite)$/, "croissances comparées.", ["À l'infini, \\(e^n\\) l'emporte sur toute puissance de \\(n\\), et \\(n\\) l'emporte sur \\(\\ln n\\).", "Seuil : cherche le premier rang où la condition est vraie (calculatrice ou algorithme)."], "");
  /* 13.12 (lecture critique Tle ch. 1, n° 3) : suite auxiliaire, le rappel ne donnait pas la méthode */
  RAPX.fr("suitelim", /^suite-auxiliaire$/, "suite arithmético-géométrique.", ["Si \\(u_{n+1} = a u_n + b\\) et \\(\\ell = a\\ell + b\\), alors \\(v_n = u_n - \\ell\\) est géométrique de raison \\(a\\).", "Donc \\(v_n = v_0 \\times a^n\\) et \\(u_n = \\ell + (u_0 - \\ell) \\times a^n\\)."], "\\(u_0 = 10\\), \\(u_{n+1} = \\frac{1}{2}u_n + 3\\) : \\(\\ell = 6\\), \\(u_n = 6 + 4 \\times \\left(\\frac{1}{2}\\right)^n\\).");
  RAPX.fr("limitinf", /^comparaison-/, "théorèmes de comparaison.", ["Encadre : \\(-1 \\le \\cos x \\le 1\\).", "Si \\(g \\le f \\le h\\) et si \\(g\\), \\(h\\) ont la même limite, \\(f\\) aussi (gendarmes)."], "");
  RAPX.fr("primitives", /^(position-|cout-marginal)/, "position à partir de la vitesse.", ["La position est une primitive de la vitesse (le coût total, une primitive du coût marginal).", "La constante se trouve avec la valeur connue au départ."], "");
  RAPX.fr("integrale", /^(aire-trapeze|constante)$/, "intégrale et aire.", ["Si \\(f \\ge 0\\), l'intégrale est l'aire sous la courbe.", "Pour une droite, c'est l'aire d'un rectangle ou d'un trapèze : \\(\\frac{(B + b) \\times h}{2}\\)."], "");
  RAPX.fr("trigfr", /^(derivee|derivee-compose-cos|derivee-compose-sin|etude)$/, "dériver sin et cos.", ["\\(\\sin' = \\cos\\) et \\(\\cos' = -\\sin\\).", "\\((\\sin(ax + b))' = a\\cos(ax + b)\\) et \\((\\cos(ax + b))' = -a\\sin(ax + b)\\)."], "");
  RAPX.fr("tvi", /^point-fixe$/, "le point fixe d'une suite.", ["Si \\(u_{n+1} = f(u_n)\\) converge vers \\(\\ell\\) et si \\(f\\) est continue, alors \\(\\ell = f(\\ell)\\).", "Résous cette équation et garde la solution compatible avec les termes."], "");
  /* 10.12 (/contenu, lignes « Je sais… » « bientôt » de France) : rappels des techniques nouvelles */
  RAPX.fr("prop", /^relation-/, "double, moitié, triple, tiers, quart.", ["Le double : × 2 ; le triple : × 3 ; le quadruple : × 4.", "La moitié : ÷ 2 ; le tiers : ÷ 3 ; le quart : ÷ 4.", "« A est le double de B » veut aussi dire « B est la moitié de A »."], "le tiers de 36 : 36 ÷ 3 = 12 ; donc 36 est le triple de 12.");
  RAPX.fr("prop", /^fois-/, "« n fois plus », « n fois moins ».", ["Repère la quantité de référence (celle qui suit « que ») : c'est elle qu'on multiplie ou qu'on divise.", "« n fois plus que » : on multiplie par n.", "« n fois moins que » : on divise par n (et non on soustrait n)."], "un vélo roule 4 fois moins vite qu'une voiture à 80 km/h : 80 ÷ 4 = 20 km/h.");
  RAPX.fr("utemps", /^horloge-/, "lire et régler une horloge à aiguilles.", ["La petite aiguille indique l'heure, la grande aiguille les minutes.", "Grande aiguille : chaque chiffre vaut 5 minutes (sur le 3 : 15 min ; sur le 6 : 30 min ; sur le 9 : 45 min).", "La petite aiguille avance avec les minutes : à 2 h 30, elle est à mi-chemin entre le 2 et le 3. L'après-midi, 14 h se lit 2 h sur le cadran (14 − 12)."], "grande aiguille sur le 4, petite aiguille juste après le 7 : il est 7 h 20.");
  RAPX.fr("utemps", /^(annee-|siecle$|millenaire$)/, "années, siècles, millénaires.", ["Une année compte 365 jours ; une année bissextile en compte 366 (le 29 février), une année sur quatre (2028, 2032…).", "Une décennie = 10 ans ; un siècle = 100 ans ; un millénaire = 1 000 ans = 10 siècles."], "3 siècles et 2 décennies : 300 + 20 = 320 ans.");
  RAPX.fr("empil", /^patron-/, "patron du cube.", ["Un patron de cube a 6 faces carrées ; en le pliant, deux faces ne doivent jamais se superposer.", "Jamais 4 carrés en carré 2 × 2, ni 5 carrés alignés.", "Faces opposées : sur une rangée de 3 carrés, le 1er et le 3e sont opposés (un carré les sépare)."], "dans une croix (4 carrés en colonne et un carré de chaque côté du 2e), les deux carrés des côtés sont des faces opposées.");
  RAPX.fr("proba", /^p-(union|incompatibles|inter-union|union-cartes)$/, "\\(P(A \\cup B)\\) et \\(P(A \\cap B)\\).", ["\\(P(A \\cup B) = P(A) + P(B) - P(A \\cap B)\\).", "Si \\(A\\) et \\(B\\) sont incompatibles (\\(A \\cap B = \\emptyset\\)) : \\(P(A \\cup B) = P(A) + P(B)\\).", "Connaissant trois des quatre nombres, on retrouve le quatrième."], "\\(P(A) = 0{,}5\\), \\(P(B) = 0{,}4\\), \\(P(A \\cap B) = 0{,}2\\) : \\(P(A \\cup B) = 0{,}5 + 0{,}4 - 0{,}2 = 0{,}7\\).");
  RAPX.fr("ensembles", /^(inclusion|implication|contre-exemple)$/, "∈, ⊂, implication, contre-exemple.", ["\\(x \\in E\\) : l'élément \\(x\\) appartient à l'ensemble \\(E\\) ; \\(A \\subset B\\) : tout élément de \\(A\\) est dans \\(B\\).", "« Si P alors Q » est vraie quand tout objet qui vérifie P vérifie aussi Q.", "Un seul contre-exemple (il vérifie P mais pas Q) suffit à prouver qu'une implication est fausse."], "« si n est pair, alors n est multiple de 4 » est fausse : 6 est pair mais n'est pas multiple de 4.");
// @paquet -
