
(function () {
if (typeof ACTIVE === "undefined" || !window.AMP34H) return;
const { nb, n0, clamp, svg, T, Tx, L, plain, tu, dot, hunt, hunt0, W, guide } = window.AMP34H;
Object.assign(ACTIVE, {

coordmp: {

retiens: { regle: "Distance \\(AB = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}\\) (Pythagore sur les écarts). Milieu : la moyenne des coordonnées \\(\\left(\\frac{x_A + x_B}{2} ; \\frac{y_A + y_B}{2}\\right)\\). Coordonnées polaires \\((r ; \\theta)\\) : \\(x = r\\cos\\theta\\), \\(y = r\\sin\\theta\\).", exemple: ["\\(A(1 ; 2)\\), \\(B(4 ; 6)\\) : \\(AB = \\sqrt{3^2 + 4^2} = 5\\)", "Milieu de \\(A(-2 ; 5)\\) et \\(B(6 ; 1)\\) : abscisse \\(\\frac{-2 + 6}{2} = 2\\)", "\\((6 ; 60°)\\) : \\(x = 6\\cos 60° = 3\\)"], piege: "\\(AB = \\sqrt{3^2 + 4^2} = 5\\), pas \\(3 + 4 = 7\\)." },
predict: { q: "Distance entre \\(A(1 \\,;\\, 2)\\) et \\(B(4 \\,;\\, 6)\\) ?", choices: ["5", "7", "25"], good: 0,
why: "On applique Pythagore aux écarts : Δx = 3, Δy = 4, AB = √(3² + 4²) = √25 = 5. (7 = 3 + 4 et 25 = AB².)" },
defis: ["Milieu de \\(A(-2 \\,;\\, 5)\\) et \\(B(6 \\,;\\, 1)\\) : quelle est son abscisse ?", "Le point de coordonnées polaires \\((6 \\,;\\, 60°)\\) : que vaut son abscisse \\(x = r\\cos\\theta\\) ?"],
play: guide(["Abscisse du milieu = moyenne des abscisses : (−2 + 6) ÷ 2", "x = 6 · cos 60° et cos 60° = 0,5"],
[W(2, "(−2 + 6) ÷ 2 = 2 ; ordonnée (5 + 1) ÷ 2 = 3 : milieu (2 ; 3)."),
W(3, "x = 6 · 0,5 = 3 ; et y = 6 · sin 60° ≈ 5,2.")]),
},
scalmp: {

retiens: { regle: "\\(\\vec{u} \\cdot \\vec{v} = x_1 x_2 + y_1 y_2 = \\|\\vec{u}\\| \\, \\|\\vec{v}\\| \\cos\\alpha\\) : c'est un nombre. Nul : vecteurs orthogonaux. Angle : \\(\\cos\\alpha = \\frac{\\vec{u} \\cdot \\vec{v}}{\\|\\vec{u}\\| \\, \\|\\vec{v}\\|}\\)." },
predict: { q: "\\(\\vec{u} = (2 \\,;\\, 1)\\) et \\(\\vec{v} = (-1 \\,;\\, 2)\\). Le produit scalaire \\(\\vec{u} \\cdot \\vec{v}\\) vaut…", choices: ["0", "4", "(−2 ; 2)"], good: 0,
why: "x avec x, y avec y, puis on additionne : 2 · (−1) + 1 · 2 = 0. Les vecteurs sont orthogonaux. Le produit scalaire est un nombre, pas un vecteur." },
defis: ["\\(\\vec{u} = (6 \\,;\\, k)\\) et \\(\\vec{v} = (2 \\,;\\, -3)\\) sont orthogonaux. Que vaut \\(k\\) ?", "\\(\\vec{u} = (2 \\,;\\, 1)\\), \\(\\vec{v} = (1 \\,;\\, 3)\\). Angle entre \\(\\vec{u}\\) et \\(\\vec{v}\\), en degrés ?"],
play: guide(["Orthogonaux : produit scalaire nul, 6 · 2 + k · (−3) = 0", "u · v = 5, ‖u‖ = √5, ‖v‖ = √10 : cos α = 5 ÷ (√5 · √10) = 5 ÷ √50"],
[W(4, "12 − 3k = 0, donc k = 4."),
W(45, "cos α = 5 ÷ √50 ≈ 0,707, donc α = 45°.")]),
},

projmp: {

retiens: { regle: "Projection scalaire de \\(\\vec{u}\\) sur la direction de \\(\\vec{v}\\) : \\(\\frac{\\vec{u} \\cdot \\vec{v}}{\\|\\vec{v}\\|}\\) (la longueur de l'« ombre »). Vecteur projeté : \\(\\vec{p} = \\frac{\\vec{u} \\cdot \\vec{v}}{\\|\\vec{v}\\|^2}\\,\\vec{v}\\) ; la partie \\(\\vec{u} - \\vec{p}\\) est orthogonale à \\(\\vec{v}\\).", exemple: ["\\(\\vec{u} = (4 ; 7)\\), \\(\\vec{v} = (3 ; 4)\\) : \\(\\vec{u} \\cdot \\vec{v} = 40\\), projection \\(40 \\div 5 = 8\\)", "\\(\\vec{u} = (7 ; 1)\\), \\(\\vec{v} = (1 ; 1)\\) : \\(\\vec{p} = \\frac{8}{2}(1 ; 1) = (4 ; 4)\\)"] },
predict: { q: "L'« ombre » du vecteur \\(\\vec{u} = (3 \\,;\\, 4)\\) sur l'axe des x, quand la lumière tombe à angle droit, est…", choices: ["(3 ; 0)", "(0 ; 4)", "(3 ; 4)"], good: 0,
why: "On garde seulement la partie de u dans la direction de l'axe : (3 ; 0). Le reste, (0 ; 4), est orthogonal à l'axe. C'est la projection orthogonale." },
defis: ["\\(\\vec{u} = (4 \\,;\\, 7)\\) et \\(\\vec{v} = (3 \\,;\\, 4)\\). Projection scalaire de \\(\\vec{u}\\) sur \\(\\vec{v}\\), \\(\\frac{\\vec{u} \\cdot \\vec{v}}{\\|\\vec{v}\\|}\\) ?", "Vecteur projeté de \\(\\vec{u} = (7 \\,;\\, 1)\\) sur \\(\\vec{v} = (1 \\,;\\, 1)\\) : que vaut sa première composante ?"],
play: guide(["u · v = 4 · 3 + 7 · 4 = 40 et ‖v‖ = √(9 + 16) = 5", "u · v = 8 et ‖v‖² = 2 : coefficient 8 ÷ 2, puis on multiplie v par ce coefficient"],
[W(8, "40 ÷ 5 = 8 : l'ombre de u sur la direction de v mesure 8."),
W(4, "Coefficient 8 ÷ 2 = 4, donc p = 4 · (1 ; 1) = (4 ; 4). Et u − p = (3 ; −3) est bien orthogonal à v : 3 − 3 = 0.")]),
},
pvectmp: {

retiens: { regle: "Dans l'espace, \\(\\vec{u} \\times \\vec{v} = \\begin{pmatrix} u_2 v_3 - u_3 v_2 \\\\ u_3 v_1 - u_1 v_3 \\\\ u_1 v_2 - u_2 v_1 \\end{pmatrix}\\) (on « croise » les composantes). C'est un vecteur orthogonal à \\(\\vec{u}\\) et à \\(\\vec{v}\\). Sa norme \\(\\|\\vec{u} \\times \\vec{v}\\|\\) est l'aire du parallélogramme construit sur \\(\\vec{u}\\) et \\(\\vec{v}\\) ; le triangle en est la moitié.", exemple: ["\\((1 ; 2 ; 2) \\times (2 ; -1 ; 2)\\) : première composante \\(2 \\cdot 2 - 2 \\cdot (-1) = 6\\)", "\\(\\vec{u} \\times \\vec{v} = (2 ; 3 ; 6)\\) : aire \\(\\sqrt{4 + 9 + 36} = 7\\), triangle 3,5"], piege: "Le produit scalaire donne un nombre ; le produit vectoriel donne un vecteur." },
predict: { q: "Le produit vectoriel \\(\\vec{u} \\times \\vec{v}\\) de deux vecteurs de l'espace est…", choices: ["un vecteur orthogonal à u et à v", "un nombre", "un vecteur parallèle à u"], good: 0,
why: "Contrairement au produit scalaire (un nombre), le produit vectoriel est un vecteur, perpendiculaire à u et à v. Sa longueur est l'aire du parallélogramme construit sur u et v." },
defis: ["\\(\\vec{u} = (1 \\,;\\, 2 \\,;\\, 2)\\) et \\(\\vec{v} = (2 \\,;\\, -1 \\,;\\, 2)\\). Première composante de \\(\\vec{u} \\times \\vec{v}\\), c'est-à-dire \\(u_2 v_3 - u_3 v_2\\) ?", "On a trouvé \\(\\vec{u} \\times \\vec{v} = (2 \\,;\\, 3 \\,;\\, 6)\\). Aire du parallélogramme construit sur \\(\\vec{u}\\) et \\(\\vec{v}\\) ?"],
play: guide(["u₂v₃ − u₃v₂ = 2 · 2 − 2 · (−1)", "L'aire est la norme du produit vectoriel : √(2² + 3² + 6²)"],
[W(6, "4 + 2 = 6. En entier, u × v = (6 ; 2 ; −5), et (6 ; 2 ; −5) · (1 ; 2 ; 2) = 6 + 4 − 10 = 0 : orthogonal à u ✓."),
W(7, "√(4 + 9 + 36) = √49 = 7. Le triangle construit sur u et v aurait une aire de 3,5.")]),
},
posdroites: {
predict: { q: "Dans l'espace, deux droites qui n'ont aucun point commun sont…", choices: ["parallèles ou gauches", "forcément parallèles", "forcément confondues"], good: 0,
why: "Dans le plan, pas de point commun veut dire parallèles. Dans l'espace, il y a aussi les droites gauches : ni parallèles, ni sécantes (une route et un pont qui passe au-dessus en biais)." },
defis: ["\\(d\\) a pour vecteur directeur \\((2 \\,;\\, -1)\\) et \\(g\\) a pour vecteur directeur \\((-6 \\,;\\, m)\\). Pour quelle valeur de \\(m\\) les droites sont-elles parallèles ?", "Dans l'espace, \\(d : x = 1 + t,\\ y = 2 - t,\\ z = 3 + 2t\\) et \\(g : x = 5 + 2s,\\ y = 1 + s,\\ z = m - s\\). Les équations en x et en y donnent \\(t = 2\\) et \\(s = -1\\). Pour quelle valeur de \\(m\\) les droites sont-elles sécantes ?"],
play: guide(["Parallèles : (−6 ; m) = k · (2 ; −1). La première composante donne k = −3", "Point commun : les cotes doivent aussi être égales, 3 + 2 · 2 = m − (−1)"],
[W(3, "k = −3, donc m = −3 · (−1) = 3 : (−6 ; 3) = −3 · (2 ; −1), les droites sont parallèles (ou confondues)."),
W(6, "7 = m + 1, donc m = 6 : point commun (3 ; 0 ; 7). Pour toute autre valeur de m, les droites seraient gauches.")]),
},
fratmp: {

retiens: { regle: "\\(f(x) = \\frac{ax + b}{cx + d}\\) n'existe pas quand \\(cx + d = 0\\) : valeur interdite, asymptote verticale \\(x = -\\frac{d}{c}\\). Zéro : \\(ax + b = 0\\). Pour x très grand, \\(f(x) \\approx \\frac{ax}{cx} = \\frac{a}{c}\\) : asymptote horizontale \\(y = \\frac{a}{c}\\). Pour résoudre \\(f(x) = k\\), on multiplie par le dénominateur, puis on vérifie que la solution n'est pas interdite." },
predict: { q: "\\(f(x) = \\frac{2x - 6}{x + 4}\\). Où est l'asymptote verticale ?", choices: ["x = −4", "x = 3", "y = 2"], good: 0,
why: "Le dénominateur s'annule en x = −4 : c'est la valeur interdite, la courbe s'envole près de cette droite verticale. x = 3 est le zéro (numérateur) ; y = 2 est l'asymptote horizontale." },
defis: ["\\(f(x) = \\frac{3x + 6}{x - 1}\\). Asymptote horizontale \\(y = \\ldots\\) ?", "Résous \\(\\frac{2x + 1}{x - 2} = 3\\)."],
play: guide(["Pour x très grand, f(x) ≈ 3x ÷ x", "On multiplie les deux membres par (x − 2) : 2x + 1 = 3(x − 2)"],
[W(3, "3x ÷ x = 3 : asymptote y = 3. (Valeur interdite 1, zéro −2.)"),
W(7, "2x + 1 = 3x − 6, donc x = 7, qui n'est pas la valeur interdite 2. Vérification : 15 ÷ 5 = 3 ✓.")]),
},

ineqmp: {
predict: { q: "\\(-2x > 6\\). Laquelle est juste ?", choices: ["\\(x < -3\\)", "\\(x > -3\\)", "\\(x > 3\\)"], good: 0,
why: "On divise par −2, un nombre négatif : le sens de l'inégalité se retourne, x < −3. Vérifie avec x = −4 : −2 · (−4) = 8 > 6 ✓." },
defis: ["Quel est le plus grand nombre entier \\(x\\) tel que \\(5 - 3x \\ge 17\\) ?", "\\((x - 1)(x + 4) < 0\\) : combien de nombres entiers sont solutions ?"],
play: guide(["5 − 3x ≥ 17 ⟺ −3x ≥ 12 : on divise par −3, le sens se retourne", "Zéros des facteurs : 1 et −4. Tableau des signes : le produit est négatif entre les deux zéros"],
[W(-4, "−3x ≥ 12 ⟺ x ≤ −4 : le plus grand entier est −4 (5 + 12 = 17 ✓)."),
W(4, "S = ]−4 ; 1[ (crochets ouverts, car l'inégalité est stricte) : les entiers −3, −2, −1 et 0, soit 4 nombres.")]),
},
fctmp: {

retiens: { regle: "Réciproque : si \\(f(a) = b\\), alors \\(f^{-1}(b) = a\\). Composition : \\((f \\circ g)(x) = f(g(x))\\), d'abord \\(g\\), puis \\(f\\) ; l'ordre compte. Le graphe de \\(f(x - 2)\\) est celui de \\(f\\) décalé de 2 vers la droite ; \\(f(x) + 2\\), vers le haut ; \\(k \\cdot f(x)\\), étiré verticalement d'un facteur \\(k\\) ; \\(f(kx)\\), comprimé horizontalement d'un facteur \\(k\\) (\\(k > 1\\)). \\(f\\) est paire si \\(f(-x) = f(x)\\) (graphe symétrique par rapport à l'axe des y), impaire si \\(f(-x) = -f(x)\\).", exemple: ["\\(f(x) = 2x + 6\\) : \\(2x + 6 = 10\\), donc \\(f^{-1}(10) = 2\\)", "\\(f(x) = x^2\\), \\(g(x) = x + 3\\) : \\((f \\circ g)(1) = f(4) = 16\\), mais \\((g \\circ f)(1) = 4\\)", "Graphe de \\(f\\) par \\((2 \\,;\\, 5)\\) : celui de \\(3f(x)\\) passe par \\((2 \\,;\\, 15)\\)", "Graphe de \\(f\\) par \\((6 \\,;\\, 1)\\) : celui de \\(f(2x)\\) passe par \\((3 \\,;\\, 1)\\)"] },

plus: [{ d: "\\(f\\) est paire, \\(f(-4) = 9\\) et \\(f(1) = 2\\). Que vaut \\(f(4) - f(-1)\\) ?", ans: 7, ok: "Paire : f(−x) = f(x), le graphe est symétrique par rapport à l'axe des y. f(4) = 9 et f(−1) = 2 : 9 − 2 = 7. (Impaire : f(−x) = −f(x).)", no: "Paire veut dire f(−x) = f(x)." },
{ d: "Le graphe de \\(f\\) passe par \\((2 \\,;\\, 5)\\). Celui de \\(3f(x)\\) passe par \\((2 \\,;\\, k)\\). Que vaut \\(k\\) ?", ans: 15, ok: "3f(x) multiplie chaque ordonnée par 3 : 5 · 3 = 15. Le graphe est étiré verticalement d'un facteur 3.", no: "Le facteur 3 multiplie la valeur f(2)." },
{ d: "Le graphe de \\(f\\) passe par \\((6 \\,;\\, 1)\\). Celui de \\(f(2x)\\) passe par \\((m \\,;\\, 1)\\). Que vaut \\(m\\) ?", ans: 3, ok: "f(2x) vaut f(6) quand 2x = 6, donc en x = 3 : le graphe est comprimé horizontalement d'un facteur 2.", no: "Cherche x tel que 2x = 6." }],
predict: { q: "Le graphe de \\(f(x - 2)\\) est celui de \\(f\\), décalé…", choices: ["de 2 vers la droite", "de 2 vers la gauche", "de 2 vers le haut"], good: 0,
why: "f(x − 2) prend en x la valeur que f prenait en x − 2 : tout arrive 2 unités plus tard, donc plus à droite. (Vers le haut, ce serait f(x) + 2.)" },
defis: ["\\(f(x) = 2x + 6\\). Que vaut \\(f^{-1}(10)\\) ?", "\\(f(x) = x^2\\) et \\(g(x) = x + 3\\). Que vaut \\((f \\circ g)(1)\\) ?"],
play: guide(["f⁻¹(10) est le nombre dont l'image par f vaut 10 : 2x + 6 = 10", "(f ∘ g)(1) = f(g(1)) : on applique d'abord g, puis f"],
[W(2, "2x + 6 = 10, donc x = 2. En effet, f(2) = 10, donc f⁻¹(10) = 2."),
W(16, "g(1) = 4, puis f(4) = 16. (Dans l'autre ordre, (g ∘ f)(1) = 4 : l'ordre compte.)")]),
},
polymp: {

retiens: { regle: "Si \\(P(a) = 0\\), \\(a\\) est un zéro et \\(P\\) est divisible par \\((x - a)\\). Le reste de la division de \\(P\\) par \\((x - a)\\) est \\(P(a)\\) (théorème du reste). Une fois \\(P\\) factorisé, on lit ses zéros sur chaque facteur.", exemple: ["\\(x^3 + 2x^2 - 5\\) divisé par \\((x - 2)\\) : reste \\(P(2) = 11\\)", "\\(x^3 - 7x + 6 = (x - 1)(x + 3)(x - 2)\\) : zéros \\(1\\), \\(2\\), \\(-3\\)"] },
predict: { q: "\\(P(x) = x^3 - 2x^2 - 5x + 6\\). Que vaut \\(P(1)\\) ?", choices: ["0", "6", "−2"], good: 0,
why: "P(1) = 1 − 2 − 5 + 6 = 0 : 1 est un zéro de P, donc P est divisible par (x − 1)." },
defis: ["Quel est le reste de la division de \\(P(x) = x^3 + 2x^2 - 5\\) par \\((x - 2)\\) ?", "\\(x^3 - 7x + 6 = (x - 1)(x^2 + x - 6)\\). Quel est le plus petit zéro ?"],
play: guide(["Théorème du reste : le reste de la division par (x − 2) vaut P(2)", "Factorise x² + x − 6 : deux nombres de produit −6 et de somme 1"],
[W(11, "P(2) = 8 + 8 − 5 = 11 : c'est le reste (2 n'est donc pas un zéro)."),
W(-3, "x² + x − 6 = (x + 3)(x − 2) : les zéros sont 1, 2 et −3. Le plus petit : −3.")]),
},
explogfn: {

retiens: { regle: "\\(f(x) = a \\cdot b^x\\) (\\(b > 0\\)) : \\(f(0) = a\\), et \\(f(x)\\) est multiplié par \\(b\\) quand x augmente de 1. \\(\\log_b(x - h)\\) n'existe que pour \\(x > h\\) ; il s'annule quand \\(x - h = 1\\).", exemple: ["Par \\((0 ; 5)\\) et \\((1 ; 15)\\) : \\(a = 5\\), \\(b = 15 \\div 5 = 3\\)", "\\(\\log_2(x - 3) = 0\\) quand \\(x - 3 = 1\\) : zéro \\(x = 4\\)"] },
predict: { q: "\\(f(x) = 3 \\cdot 2^x\\). Quand \\(x\\) augmente de 1, \\(f(x)\\) est…", choices: ["multiplié par 2", "augmenté de 2", "multiplié par 3"], good: 0,
why: "f(x + 1) = 3 · 2 puissance (x + 1) = 2 · f(x) : la base b = 2 est le facteur multiplicatif. Le 3 est la valeur de départ, f(0)." },
defis: ["\\(f(x) = a \\cdot b^x\\) passe par \\((0 \\,;\\, 5)\\) et \\((1 \\,;\\, 15)\\). Que vaut \\(b\\) ?", "\\(g(x) = \\log_2(x - 3)\\). Quel est son zéro ?"],
play: guide(["f(0) = a = 5, puis f(1) = 5 · b = 15", "g(x) = 0 ⟺ log₂(x − 3) = 0 ⟺ x − 3 = 2⁰ = 1"],
[W(3, "a = 5 et 5b = 15, donc b = 3, et f(x) = 5 · 3 puissance x."),
W(4, "x − 3 = 1, donc x = 4. (Domaine de g : x > 3.)")]),
},
});



{
const XR = [-4, 7], YR = [-2, 5], U = 25, ml = 20, mt = 12, X = (v) => ml + (v - XR[0]) * U, Y = (v) => mt + (YR[1] - v) * U, Wd = 2 * ml + (XR[1] - XR[0]) * U, Hd = mt + 14 + (YR[1] - YR[0]) * U;
const P = (t) => [-3 + 2 * t, 4 - t];
const fig = (s, t) => {
let g = "";
for (let v = XR[0]; v <= XR[1]; v++) g += L(X(v), Y(YR[0]), X(v), Y(YR[1]), v ? "f-grid" : "f-line", v ? 0.7 : 1.2);
for (let v = YR[0]; v <= YR[1]; v++) g += L(X(XR[0]), Y(v), X(XR[1]), Y(v), v ? "f-grid" : "f-line", v ? 0.7 : 1.2);
g += T(X(1), Y(0) + 12, "1", "middle", 9) + T(X(0) - 4, Y(1) + 3, "1", "end", 9);
g += `<defs><clipPath id="dp-clip"><rect x="${X(XR[0])}" y="${Y(YR[1])}" width="${X(XR[1]) - X(XR[0])}" height="${Y(YR[0]) - Y(YR[1])}"/></clipPath></defs>`;
const a = P(-1), b = P(7); g += `<g clip-path="url(#dp-clip)">${L(X(a[0]), Y(a[1]), X(b[0]), Y(b[1]), "f-accent", 2.2)}</g>` + T(X(-3) + 6, Y(4) - 6, "A (t = 0)", "start", 10);
g += `<circle cx="${X(-3)}" cy="${Y(4)}" r="3.5" class="f-dot"/>` + L(X(-3), Y(4), X(-1), Y(3), "f-blue", 2.4) + T(X(-1) + 2, Y(3) - 6, "d = (2 ; −1)", "start", 10, "f-txt f-blue");
if (s === 0) g += `<circle cx="${X(3)}" cy="${Y(1)}" r="4" fill="none" stroke="var(--ink)" stroke-width="1.6"/>` + T(X(3) + 6, Y(1) - 6, "P(3 ; 1)", "start", 11);
let out = "";
if (t !== null) {
const [mx, my] = P(t), inside = mx >= XR[0] && mx <= XR[1] && my >= YR[0] && my <= YR[1];
if (inside) g += `<circle cx="${X(mx)}" cy="${Y(my)}" r="5" class="f-accent"/>` + T(X(mx), Y(my) + 16, "M", "middle", 11, "f-txt f-accent");
out = plain(`t = ${nb(t)} : M(−3 + 2 · ${nb(t)} ; 4 − ${nb(t)}) = <b>M(${nb(mx)} ; ${nb(my)})</b>` + (inside ? "" : " (hors du dessin)"));
}
return svg(Wd, Hd, g, "droite paramétrique dans un repère") + out;
};
ACTIVE.droiteparam = {

retiens: { regle: "La droite passant par \\(A\\) de vecteur directeur \\(\\vec{d}\\) : \\(x = x_A + t\\,d_x\\), \\(y = y_A + t\\,d_y\\). Chaque valeur de \\(t\\) donne un point. Un point est sur la droite s'il existe un même \\(t\\) pour toutes les coordonnées. Pour couper l'axe des x, on pose \\(y = 0\\) ; l'axe des y, \\(x = 0\\).", exemple: ["\\(d : x = -3 + 2t\\), \\(y = 4 - t\\) : \\(P(3 ; 1)\\) pour \\(t = 3\\)", "\\(y = 0\\) pour \\(t = 4\\) : \\(d\\) coupe l'axe des x en \\((5 ; 0)\\)"], piege: "Trouve \\(t\\) avec une coordonnée, puis vérifie qu'il donne aussi l'autre." },
predict: { q: "La droite \\(x = 1 + 2t\\), \\(y = 3 - t\\). Pour \\(t = 2\\), on obtient le point…", choices: ["(5 ; 1)", "(3 ; 2)", "(2 ; 2)"], good: 0,
why: "On remplace t par 2 dans les deux coordonnées : x = 1 + 2 · 2 = 5 et y = 3 − 2 = 1. (Le point (3 ; 2), c'est t = 1.)" },
defis: ["La droite d : x = −3 + 2t, y = 4 − t. Quelle valeur de t donne le point P(3 ; 1) ?", "Pour quel t la droite d coupe-t-elle l'axe des x (y = 0) ?", "Pour quel t coupe-t-elle l'axe des y (x = 0) ?"],
play: hunt({ ask: true, label: "t =", blank: (s) => fig(s, null), show: (t, s) => fig(s, t),
wins: [W(3, "x : −3 + 2t = 3 donne t = 3 ; y : 4 − 3 = 1 ✓. Le même t convient pour les deux coordonnées : P est sur d."),
W(4, "y = 0 ⟺ 4 − t = 0 ⟺ t = 4 ; alors x = −3 + 8 = 5 : d coupe l'axe des x en (5 ; 0)."),
W(1.5, "x = 0 ⟺ −3 + 2t = 0 ⟺ t = 1,5 ; alors y = 4 − 1,5 = 2,5 : d coupe l'axe des y en (0 ; 2,5).")] }),
};
}

{
const ml = 30, mb = 22, W0 = 320, H0 = 200, X = (t) => ml + (t / 24) * (W0 - ml - 10), Y = (v) => H0 - mb - (v / 7) * (H0 - mb - 10);
const h = (t) => 2.5 * Math.sin((Math.PI / 6) * (t - 2)) + 3.5;
const fig = (s, x) => {
let g = "";
for (let t = 0; t <= 24; t += 2) g += L(X(t), Y(0), X(t), Y(7), "f-grid", 0.7) + (t % 4 ? "" : T(X(t), Y(0) + 14, String(t), "middle", 9));
for (let v = 0; v <= 7; v++) g += L(X(0), Y(v), X(24), Y(v), "f-grid", 0.7) + T(X(0) - 4, Y(v) + 3, String(v), "end", 9);
g += L(X(0), Y(0), X(24), Y(0), "f-line", 1.2) + L(X(0), Y(0), X(0), Y(7), "f-line", 1.2) + T(X(24), Y(0) - 4, "t (h)", "end", 9) + T(X(0) + 4, Y(7) + 9, "h (m)", "start", 9);
let p = ""; for (let i = 0; i <= 96; i++) { const t = i / 4; p += (i ? " L" : "M") + X(t).toFixed(1) + "," + Y(h(t)).toFixed(1); }
g += `<path d="${p}" class="f-accent" fill="none" stroke-width="2.2"/>`;
let out = "";
if (x !== null) {
if (s === 0) { if (x >= 0 && x <= 7) g += L(X(0), Y(x), X(24), Y(x), "f-blue", 1.6) + T(X(24) - 2, Y(x) - 4, "h = " + nb(x), "end", 10, "f-txt f-blue");
out = plain(`Hauteur ${nb(x)} m : ` + (Math.abs(x - 6) < 1e-9 ? '<b class="act-ok">la ligne touche juste les sommets</b>' : x > 6 ? "la courbe ne monte jamais si haut" : "la courbe passe au-dessus de cette ligne")); }
else if (s === 1) { const e = 2 + x; if (x > 0 && e <= 24) g += L(X(2), Y(3.5), X(e), Y(3.5), "f-blue", 2.4) + `<circle cx="${X(2)}" cy="${Y(3.5)}" r="4" class="f-dot"/><circle cx="${X(e)}" cy="${Y(3.5)}" r="4" class="f-dot"/>`;
out = plain(`De t = 2 à t = ${nb(e)} : h(2) = 3,5 m, h(${nb(e)}) ≈ ${nb(Math.round(h(e) * 100) / 100)} m` + (Math.abs(x - 12) < 1e-9 ? ' <b class="act-ok">la courbe recommence exactement</b>' : "")); }
else { if (x >= 0 && x <= 24) g += L(X(x), Y(0), X(x), Y(7), "f-blue", 1.6) + `<circle cx="${X(x)}" cy="${Y(h(x))}" r="4.5" class="f-dot"/>`;
out = plain(`t = ${nb(x)} h : h ≈ ${nb(Math.round(h(x) * 100) / 100)} m`); }
}
return svg(W0, H0, g, "courbe de la marée sur 24 heures") + out;
};
ACTIVE.sinusmp = {

retiens: { regle: "\\(f(x) = a\\sin(b(x - c)) + d\\) : amplitude \\(|a|\\), période \\(\\frac{2\\pi}{b}\\), déphasage \\(c\\) (si \\(a > 0\\), la courbe coupe l'axe en montant en \\(x = c\\)), axe \\(y = d\\). Valeurs entre \\(d - |a|\\) et \\(d + |a|\\). Le maximum arrive un quart de période après \\(c\\).", exemple: ["Marée \\(h(t) = 2{,}5\\sin\\left(\\frac{\\pi}{6}(t - 2)\\right) + 3{,}5\\) : max 6 m, période 12 h, marée haute en \\(t = 2 + 3 = 5\\) h"] },
predict: { q: "\\(f(x) = 3\\sin x + 2\\). La plus grande valeur de \\(f\\) est…", choices: ["5", "3", "6"], good: 0,
why: "sin x est entre −1 et 1, donc 3 sin x est entre −3 et 3 : f est entre 2 − 3 = −1 et 2 + 3 = 5. Amplitude 3, axe y = 2." },
defis: ["Marée : h(t) = 2,5 sin(π/6 · (t − 2)) + 3,5 (h en m, t en heures). Hauteur maximale de l'eau ?", "Période de la marée, en heures (période = 2π ÷ b) ?", "À quel instant (t > 0) a lieu la première marée haute ?"],
play: hunt({ ask: true, label: "Ta réponse", blank: (s) => fig(s, null), show: (x, s) => fig(s, x),
wins: [W(6, "Axe y = 3,5, amplitude 2,5 : maximum 3,5 + 2,5 = 6 m (et minimum 3,5 − 2,5 = 1 m)."),
W(12, "b = π/6 : période 2π ÷ (π/6) = 12 heures. Deux marées hautes par jour."),
W(5, "En t = 2 (le déphasage), la courbe coupe l'axe en montant ; le sommet arrive un quart de période plus tard : 2 + 12 ÷ 4 = 5 h.")] }),
};
}


if (typeof manipLesson === "undefined") return;


{
const U = 26, XR = [-1, 9], YR = [-3, 6], OX = 22 + U, OY = 18 + 6 * U, X = (x) => OX + x * U, Y = (y) => OY - y * U;
const Wd = X(XR[1]) + 18, Hd = Y(YR[0]) + 14;
const P3 = { A: [0, 0], B: [5, 1], C: [7, 4] };
const arrow = (P, Q, col) => { const x1 = X(P[0]), y1 = Y(P[1]), x2 = X(Q[0]), y2 = Y(Q[1]), l = Math.hypot(x2 - x1, y2 - y1); if (l < 1) return ""; const ux = (x2 - x1) / l, uy = (y2 - y1) / l;
return `<line x1="${x1}" y1="${y1}" x2="${(x2 - ux * 9).toFixed(1)}" y2="${(y2 - uy * 9).toFixed(1)}" stroke="${col}" stroke-width="3"/><path d="M${x2},${y2} L${(x2 - ux * 12 - uy * 6).toFixed(1)},${(y2 - uy * 12 + ux * 6).toFixed(1)} L${(x2 - ux * 12 + uy * 6).toFixed(1)},${(y2 - uy * 12 - ux * 6).toFixed(1)} Z" fill="${col}"/>`; };
const pt = (P, lab, col = "var(--ink)") => `<circle cx="${X(P[0])}" cy="${Y(P[1])}" r="4.5" fill="${col}"/>` + Tx(X(P[0]) - 7, Y(P[1]) - 7, lab, "end", 13, ' font-weight="700"');
const cp = (v) => "(" + n0(v[0]) + " ; " + n0(v[1]) + ")";
const norm = (v) => { const q = v[0] * v[0] + v[1] * v[1], r = Math.sqrt(q); return Number.isInteger(r) ? String(r) : "√" + q + " ≈ " + nb(Math.round(r * 100) / 100); };
ACTIVE.vectmp = {

retiens: { regle: "\\(\\overrightarrow{AB}\\) a pour composantes \\(B - A\\) (arrivée moins départ). Norme \\(\\|\\vec{u}\\| = \\sqrt{x^2 + y^2}\\). ABCD parallélogramme \\(\\iff \\overrightarrow{AD} = \\overrightarrow{BC}\\)." },
predict: { q: "\\(A(1 \\,;\\, 2)\\) et \\(B(4 \\,;\\, 6)\\). Les composantes du vecteur \\(\\overrightarrow{AB}\\) sont…", choices: ["(3 ; 4)", "(−3 ; −4)", "(5 ; 8)"], good: 0,
why: "AB = B − A, arrivée moins départ : (4 − 1 ; 6 − 2) = (3 ; 4). Pour aller de A à B : 3 vers la droite, 4 vers le haut." },
defis: ["A(1 ; 1) est fixe. Glisse la pointe B pour que le vecteur AB ait les composantes (3 ; −2).", "Place B pour que la norme de AB vaille 5, sans aller tout droit (deux composantes non nulles).", "Voici A(0 ; 0), B(5 ; 1) et C(7 ; 4). Place D pour que ABCD soit un parallélogramme."],
play: manipLesson({ W: Wd, H: Hd, aria: "quadrillage avec un vecteur à régler",
note: (st, s) => (s === 2 ? "Glisse le point D (ou flèches du clavier)." : "Glisse la pointe B de la flèche (ou flèches du clavier). On vérifie quand tu la lâches."),
init: (s) => (s === 2 ? { D: [1, 5] } : { B: s === 0 ? [5, 3] : [3, 2] }),
handles: (st, s) => { const P = s === 2 ? st.D : st.B; return [{ x: X(P[0]), y: Y(P[1]), label: (s === 2 ? "point D " : "pointe B ") + cp(P), svg: dot("var(--margin)", s === 2 ? "D" : "B") }]; },
move: (st, k, p, s) => { const q = [clamp(Math.round((p.x - OX) / U), XR[0], XR[1]), clamp(Math.round((OY - p.y) / U), YR[0], YR[1])]; if (s === 2) st.D = q; else st.B = q; },
nudge: (st, k, dx, dy, s) => { const P = s === 2 ? st.D : st.B, q = [clamp(P[0] + dx, XR[0], XR[1]), clamp(P[1] + dy, YR[0], YR[1])]; if (s === 2) st.D = q; else st.B = q; },
draw: (st, s) => { let g = "";
for (let x = XR[0]; x <= XR[1]; x++) g += L(X(x), Y(YR[0]), X(x), Y(YR[1]), x ? "f-grid" : "f-line", x ? 0.7 : 1.3);
for (let y = YR[0]; y <= YR[1]; y++) g += L(X(XR[0]), Y(y), X(XR[1]), Y(y), y ? "f-grid" : "f-line", y ? 0.7 : 1.3);
g += T(X(1), Y(0) + 12, "1", "middle", 9) + T(X(0) - 4, Y(1) + 3, "1", "end", 9);
if (s < 2) return g + arrow([1, 1], st.B, "var(--blue)") + pt([1, 1], "A");
const { A, B, C } = P3, D = st.D;
g += `<polygon points="${[A, B, C, D].map((P) => X(P[0]) + "," + Y(P[1])).join(" ")}" fill="var(--blue-soft)" stroke="var(--ink-soft)" stroke-dasharray="4 3"/>`;
return g + arrow(B, C, "var(--blue)") + arrow(A, D, "var(--margin)") + pt(A, "A") + pt(B, "B") + pt(C, "C"); },
out: (st, s) => { if (s < 2) { const v = [st.B[0] - 1, st.B[1] - 1]; return `AB = B − A = (${n0(st.B[0])} − 1 ; ${n0(st.B[1])} − 1) = <b>${cp(v)}</b> · norme ‖AB‖ = ${norm(v)}`; }
const { A, B, C } = P3, bc = [C[0] - B[0], C[1] - B[1]], ad = [st.D[0] - A[0], st.D[1] - A[1]];
return `<span style="color:var(--blue)">BC = C − B = <b>${cp(bc)}</b></span><br><span style="color:var(--margin)">AD = D − A = <b>${cp(ad)}</b></span>` + (ad[0] === bc[0] && ad[1] === bc[1] ? ' <b class="act-ok">✓ mêmes composantes</b>' : ""); },
hint: (st, s) => { if (s === 0) { const v = [st.B[0] - 1, st.B[1] - 1]; return v[0] === -3 && v[1] === 2 ? "C'est A − B : le vecteur AB va de A vers B, arrivée moins départ." : ""; }
if (s === 1) { const v = [st.B[0] - 1, st.B[1] - 1]; return v[0] * v[0] + v[1] * v[1] === 25 && !(v[0] && v[1]) ? "Bien, mais tout droit : cherche avec deux composantes non nulles (pense au triangle 3, 4, 5)." : ""; }
return "AD doit avoir les mêmes composantes que BC."; },
goal: [(st) => (st.B[0] === 4 && st.B[1] === -1 ? "AB = (3 ; −2) : depuis A, 3 vers la droite et 2 vers le bas. B = A + (3 ; −2) = (4 ; −1)." : ""),
(st) => { const v = [st.B[0] - 1, st.B[1] - 1]; return v[0] && v[1] && v[0] * v[0] + v[1] * v[1] === 25 ? "‖AB‖ = √(" + v[0] * v[0] + " + " + v[1] * v[1] + ") = √25 = 5 : c'est Pythagore sur les composantes " + cp(v) + "." : ""; },
(st) => (st.D[0] === 2 && st.D[1] === 3 ? "AD = BC = (2 ; 3) : [AD] et [BC] sont parallèles et de même longueur, ABCD est un parallélogramme. D = A + BC = (2 ; 3)." : "")],
ask: [null, { q: "Sans la figure : quelle est la norme du vecteur (6 ; −8) ?", ans: 10, ok: "√(36 + 64) = √100 = 10.", no: "Norme = √(x² + y²)." },
{ q: "Sans la figure : A(2 ; 1), B(5 ; 3) et C(6 ; 7). Quelle est l'ordonnée de D pour que ABCD soit un parallélogramme ?", ans: 5, ok: "BC = (1 ; 4), donc D = A + BC = (3 ; 5) : ordonnée 5.", no: "Il faut AD = BC = C − B, puis D = A + BC." }] }),
};
}
})();

