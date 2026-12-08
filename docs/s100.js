
(function () {
if (typeof C2C13 === "undefined") return;
const { r6, fT, fS, QN, QX, QSet, QP, QS, GR, GX, GSet, GP, TX, pk, ri, nz, TR, TP, g2, pt, par, tm, lin, red, exS, cerT, devT, TRIP, choose, L13, T13, C13L, C13, add, pool, old, oldT, __reg } = C2C13;
const __L0 = new Set(Object.keys(L13)), __T0 = new Set(Object.keys(T13));


const perimetre = () => { const [p, q, h] = pk(TRIP), sx = pk([-1, 1]), sy = pk([-1, 1]), a = ri(-5, 5), b = ri(-5, 5), B = [a + sx * p, b], C = [a, b + sy * q], P = p + q + h;
return QN("Calcule le périmètre du triangle " + M("ABC") + " avec " + M(pt("A", a, b)) + ", " + M(pt("B", B[0], B[1])) + " et " + M(pt("C", C[0], C[1])) + ".", P,
M("AB = " + p) + " et " + M("AC = " + q) + " (côtés parallèles aux axes) ; " + M("BC = \\sqrt{" + p + "^2 + " + q + "^2} = " + h) + ". Périmètre : " + M(p + " + " + q + " + " + h + " = " + P) + ".",
{ ctx: "perimetre", guide: [GR("Longueur " + M("BC") + " ?", h, M("\\sqrt{" + p * p + " + " + q * q + "} = " + h) + "."), GR("Périmètre ?", P, M(P) + ".")],
traps: [TR(2 * (p + q), M("BC") + " n'est pas " + M("AB + AC") + " : calcule la distance."), TR((p * q) / 2, "Ça, c'est l'aire du triangle.")] }); };
const nature = () => { for (let t = 0; t < 30; t++) { const k = ri(0, 3), [p0, q0] = pk([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5]]), p = p0 * pk([1, -1]), q = q0 * pk([1, -1]), A = [ri(-4, 4), ri(-4, 4)];
const m = pk([2, 3]), u = [p, q], v = k === 0 ? [-q * m, p * m] : k === 1 ? [q, p] : k === 2 ? [-q, p] : [q + pk([1, 2]), -p + pk([1, 2])];
const B = [A[0] + u[0], A[1] + u[1]], C = [A[0] + v[0], A[1] + v[1]], d = u[0] * v[0] + u[1] * v[1], n1 = u[0] ** 2 + u[1] ** 2, n2 = v[0] ** 2 + v[1] ** 2;
const rect = d === 0, iso = n1 === n2; if (k === 3 && (rect || iso)) continue; const good = rect && iso ? 2 : rect ? 0 : iso ? 1 : 3;
return choose("Soit " + M(pt("A", A[0], A[1])) + ", " + M(pt("B", B[0], B[1])) + " et " + M(pt("C", C[0], C[1])) + ". Que peut-on dire du triangle " + M("ABC") + " ?",
[["rectangle en " + M("A") + ", pas isocèle", good === 0, "Compare aussi les longueurs " + M("AB") + " et " + M("AC") + "."], ["isocèle en " + M("A") + ", pas rectangle", good === 1, "Calcule " + M("\\vec{AB} \\cdot \\vec{AC}") + " : est-il nul ?"],
["rectangle et isocèle en " + M("A"), good === 2, "Vérifie les deux conditions : " + M("AB = AC") + " et " + M("\\vec{AB} \\cdot \\vec{AC} = 0") + "."], ["ni rectangle ni isocèle en " + M("A"), good === 3, "Une des deux conditions est vérifiée : refais le calcul."]],
M("\\vec{AB} = " + "\\begin{pmatrix} " + u[0] + " \\\\ " + u[1] + " \\end{pmatrix}") + ", " + M("\\vec{AC} = \\begin{pmatrix} " + v[0] + " \\\\ " + v[1] + " \\end{pmatrix}") + " : " + M("AB^2 = " + n1) + ", " + M("AC^2 = " + n2) + ", " + M("\\vec{AB} \\cdot \\vec{AC} = " + d) + ".",
{ ctx: "nature", guide: [GR(M("AB^2") + " ?", n1, M(u[0] + "^2 + " + par(u[1]) + "^2 = " + n1) + "."), GR(M("AC^2") + " ?", n2, M(n2) + "."), GR(M("\\vec{AB} \\cdot \\vec{AC}") + " ?", d, M(u[0] + " \\cdot " + par(v[0]) + " + " + par(u[1]) + " \\cdot " + par(v[1]) + " = " + d) + ".")] }); } return null; };
const distParam = () => { const [d, e, r] = pk(TRIP), a = ri(-5, 5), b = ri(-5, 5), c = b + e * pk([1, -1]);
return QSet("Pour quelles valeurs de " + M("k") + " le point " + M(pt("P", 0, c).replace("0 \\,;", "k \\,;")) + " est-il à la distance " + M(r) + " du point " + M(pt("A", a, b)) + " ?", [a - d, a + d],
M("(k" + tm(-a, "", false) + ")^2 + (" + c + " - " + par(b) + ")^2 = " + r * r) + ", donc " + M("(k" + tm(-a, "", false) + ")^2 = " + (r * r - e * e) + " = " + d + "^2") + " : " + M("k = " + (a - d)) + " ou " + M("k = " + (a + d)) + ".",
{ ctx: "distance-param", guide: [GR(M("(k" + tm(-a, "", false) + ")^2") + " = ?", d * d, M(r * r + " - " + e * e + " = " + d * d) + "."), GSet("Valeurs de " + M("k") + " ?", [a - d, a + d], M((a - d) + " \\,;\\, " + (a + d)) + ".")],
traps: [TSt([a + d], "Il y a deux valeurs : " + M("k" + tm(-a, "", false) + " = \\pm " + d) + "."), TSt([a - r, a + r], "La distance est " + M(r) + ", mais la différence des ordonnées compte aussi.")] }); };
const TSt = (s, m) => ({ s, m });
const gravite = (inv) => () => { for (let t = 0; t < 30; t++) { const G = [ri(-4, 4), ri(-4, 4)], A = [ri(-7, 7), ri(-7, 7)], B = [ri(-7, 7), ri(-7, 7)], C = [3 * G[0] - A[0] - B[0], 3 * G[1] - A[1] - B[1]];
if (Math.abs(C[0]) > 12 || Math.abs(C[1]) > 12 || (A[0] - C[0]) * (B[1] - C[1]) === (A[1] - C[1]) * (B[0] - C[0]) || (G[0] === 0 && G[1] === 0)) continue;
if (!inv) return QP("Donne les coordonnées du centre de gravité " + M("G") + " du triangle " + M("ABC") + " avec " + M(pt("A", A[0], A[1])) + ", " + M(pt("B", B[0], B[1])) + " et " + M(pt("C", C[0], C[1])) + ". Réponds « x ; y ».", G,
M("G") + " est la moyenne des sommets : " + M("x_G = \\frac{" + A[0] + " + " + par(B[0]) + " + " + par(C[0]) + "}{3} = " + G[0]) + ", " + M("y_G = \\frac{" + A[1] + " + " + par(B[1]) + " + " + par(C[1]) + "}{3} = " + G[1]) + ".",
{ ctx: "centre-gravite", guide: [GR(M("x_G") + " ?", G[0], M(G[0]) + "."), GR(M("y_G") + " ?", G[1], M(G[1]) + ".")], traps: [TP([(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], "C'est le milieu de " + M("[AB]") + ".")] });
return QP("Le point " + M(pt("G", G[0], G[1])) + " est le centre de gravité du triangle " + M("ABC") + ", avec " + M(pt("A", A[0], A[1])) + " et " + M(pt("B", B[0], B[1])) + ". Donne les coordonnées de " + M("C") + ". Réponds « x ; y ».", C,
M("x_A + x_B + x_C = 3x_G") + " : " + M("x_C = 3 \\cdot " + par(G[0]) + " - " + par(A[0]) + " - " + par(B[0]) + " = " + C[0]) + " ; de même " + M("y_C = 3 \\cdot " + par(G[1]) + " - " + par(A[1]) + " - " + par(B[1]) + " = " + C[1]) + ".",
{ ctx: "gravite-inverse", guide: [GR(M("x_C") + " ?", C[0], M(C[0]) + "."), GR(M("y_C") + " ?", C[1], M(C[1]) + ".")], traps: [TP([G[0] - A[0] - B[0], G[1] - A[1] - B[1]], "Les coordonnées de " + M("G") + " sont des MOYENNES : multiplie par 3."), TP([2 * G[0] - A[0], 2 * G[1] - A[1]], "Ce serait le symétrique de " + M("A") + " par rapport à " + M("G") + ".")] }); } return null; };
add("cart", 1, [old("cart", 1, ["cart-n1-0"]), old("cart", 1, ["cart-n2-0"]), old("cart", 1, ["v27-phare"]), old("cart", 1, ["v27-cart-inv"]), perimetre]);
add("cart", 2, [old("cart", 2, ["parallelogramme"]), old("cart", 2, ["symetrique"]), old("cart", 2, ["partage"]), gravite(false), nature, distParam]);
add("cart", 3, [old("cart", 3, ["angle-droit"]), old("cart", 3, ["aire-determinant"]), old("cart", 3, ["equidistant"]), gravite(true)]);
T13.cart = [["Distance et milieu", ["cart-n1-0", "cart-n2-0", "v27-phare"]], ["Construire un point (milieu, symétrique, parallélogramme, partage, centre de gravité)", ["v27-cart-inv", "parallelogramme", "symetrique", "partage", "centre-gravite", "gravite-inverse"]],
["Nature, périmètre et aire d'un triangle", ["perimetre", "nature", "angle-droit", "aire-determinant"]], ["Point défini par une distance (point équidistant, distance donnée)", ["distance-param", "equidistant"]]];
C13L.cart = ["Distance, milieu, périmètre", "Parallélogramme, centre de gravité, nature d'un triangle, distance donnée", "Angle droit, aire, point équidistant, sommet par le centre de gravité"];


const interAxes = () => { for (let t = 0; t < 30; t++) { const p = nz(-6, 6), q = nz(-6, 6); if (Math.abs(p) === Math.abs(q)) continue; const g = g2(p, q), a = q / g, b = p / g, c = (p * q) / g, k = pk([1, 2]);
return QP("La droite " + M(lin(k * a, k * b) + " = " + fT(k * c)) + " coupe l'axe des abscisses au point " + M("(p \\,;\\, 0)") + " et l'axe des ordonnées au point " + M("(0 \\,;\\, q)") + ". Réponds « p ; q ».", [p, q],
M("y = 0") + " : " + M(fT(k * a) + "x = " + fT(k * c)) + ", " + M("p = " + p) + " ; " + M("x = 0") + " : " + M(fT(k * b) + "y = " + fT(k * c)) + ", " + M("q = " + q) + ".",
{ ctx: "inter-axes", guide: [GR("Avec " + M("y = 0") + " : " + M("p") + " ?", p, M(p) + "."), GR("Avec " + M("x = 0") + " : " + M("q") + " ?", q, M(q) + ".")], traps: [TP([q, p], "Axe des abscisses : on pose " + M("y = 0") + ".")] }); } return null; };
const deuxPoints = () => { for (let t = 0; t < 40; t++) { const x1 = ri(-6, 6), x2 = ri(-6, 6), y1 = ri(-6, 6), y2 = ri(-6, 6); if (x1 === x2 || y1 === y2) continue; const m = (y2 - y1) / (x2 - x1), h = y1 - m * x1;
if (Number.isInteger(r6(m)) || !h) continue;
return QX("Donne l'équation de la droite qui passe par " + M(pt("A", x1, y1)) + " et " + M(pt("B", x2, y2)) + ". Écris « y = … » (fractions acceptées).", exS(m, h),
"Pente " + M("m = \\frac{" + y2 + " - " + par(y1) + "}{" + x2 + " - " + par(x1) + "} = " + fT(m)) + " ; avec " + M("A") + " : " + M("h = " + y1 + " - \\left(" + fT(m) + "\\right) \\cdot " + par(x1) + " = " + fT(h)) + ". " + M(red(m, h)) + ".",
{ ctx: "deux-points", guide: [GR("Pente " + M("m") + " ?", m, M(fT(m)) + "."), GR("Ordonnée à l'origine " + M("h") + " ?", h, M(fT(h)) + ".")], traps: [TX(exS(1 / m, h), "La pente est " + M("\\frac{\\Delta y}{\\Delta x}") + ", pas l'inverse."), TX(exS(m, y1 + m * x1), "Signe de " + M("h") + " : " + M("h = y_A - m x_A") + ".")] }); } return null; };
const vectDirCart = () => { for (let t = 0; t < 30; t++) { const a = nz(-6, 6), b = nz(-6, 6), c = nz(-9, 9); if (g2(a, b) !== 1) continue; const k = pk([2, 3, -2]), x1 = k * b;
return QN("La droite " + M(lin(a, b) + " = " + c) + " a un vecteur directeur de la forme " + M("\\vec{d} = \\begin{pmatrix} " + x1 + " \\\\ k \\end{pmatrix}") + ". Que vaut " + M("k") + " ?", -k * a,
"Un vecteur directeur de " + M("ax + by = c") + " est " + M("\\begin{pmatrix} b \\\\ -a \\end{pmatrix} = \\begin{pmatrix} " + b + " \\\\ " + -a + " \\end{pmatrix}") + " ; multiplié par " + M(k) + " : " + M("\\begin{pmatrix} " + x1 + " \\\\ " + -k * a + " \\end{pmatrix}") + ".",
{ ctx: "vect-dir-cart", guide: [GR("Pente de la droite ?", -a / b, M("m = " + fT(-a / b)) + "."), GR(M("k") + " = pente " + M("\\cdot " + par(x1)) + " ?", -k * a, M(-k * a) + ".")], traps: [TR(k * a, "Vecteur directeur " + M("\\begin{pmatrix} b \\\\ -a \\end{pmatrix}") + " : attention au signe.")] }); } return null; };
const perpCart = () => { for (let t = 0; t < 40; t++) { const a = nz(-6, 6), b = nz(-6, 6), c = nz(-9, 9), x0 = ri(-6, 6), y0 = ri(-6, 6); const m = b / a, h = y0 - m * x0; if (Math.abs(a) === Math.abs(b) || Number.isInteger(r6(m)) || !h) continue;
return QX("Donne l'équation de la droite perpendiculaire à " + M(lin(a, b) + tm(c, "", false) + " = 0") + " qui passe par " + M(pt("P", x0, y0)) + ". Écris « y = … » (fractions acceptées).", exS(m, h),
"Pente de la droite donnée : " + M(fT(-a / b)) + " ; pente perpendiculaire : " + M("m = " + fT(m)) + " (produit des pentes " + M("= -1") + "). " + M("h = " + y0 + " - " + fT(m) + " \\cdot " + par(x0) + " = " + fT(h)) + " : " + M(red(m, h)) + ".",
{ ctx: "perp-cart", guide: [GR("Pente de la droite donnée ?", -a / b, M(fT(-a / b)) + "."), GR("Pente de la perpendiculaire ?", m, M(fT(m)) + "."), GR(M("h") + " ?", h, M(fT(h)) + ".")],
traps: [TX(exS(-a / b, y0 + (a / b) * x0), "C'est la parallèle : la perpendiculaire a la pente " + M("-\\frac{1}{m}") + "."), TX(exS(-m, y0 + m * x0), "Pente perpendiculaire : l'inverse ET l'opposé.")] }); } return null; };
const concours = () => { for (let t = 0; t < 40; t++) { const x0 = ri(-5, 5), y0 = ri(-5, 5), a1 = nz(-4, 4), b1 = nz(-4, 4), a2 = nz(-4, 4), b2 = nz(-4, 4), b3 = nz(-5, 5), k = pk([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]);
if (a1 * b2 === a2 * b1 || !x0) continue; const c1 = a1 * x0 + b1 * y0, c2 = a2 * x0 + b2 * y0, c3 = k * x0 + b3 * y0; if (k * b1 === a1 * b3 || k * b2 === a2 * b3) continue;
return QN("Pour quelle valeur de " + M("k") + " les trois droites " + M(lin(a1, b1) + " = " + c1) + ", " + M(lin(a2, b2) + " = " + c2) + " et " + M("kx" + tm(b3, "y", false) + " = " + c3) + " passent-elles par un même point ?", k,
"Intersection des deux premières (système) : " + M(pt("I", x0, y0)) + ". La troisième passe par " + M("I") + " : " + M(par(x0) + "k" + tm(b3 * y0, "", false) + " = " + c3) + ", donc " + M("k = " + k) + ".",
{ ctx: "concours", guide: [GP("Point d'intersection des deux premières droites ? (« x ; y »)", [x0, y0], M(pt("I", x0, y0)) + "."), GR(M("k") + " ?", k, M(k) + ".")], traps: [TR(c3 - b3 * y0, "Divise par " + M(fT(x0)) + " pour isoler " + M("k") + ".")] }); } return null; };
add("droites", 1, [old("droites", 1, ["cartesienne-reduite"]), old("droites", 1, ["vecteur-directeur"]), old("droites", 1, ["pente-perp"]), interAxes]);
add("droites", 2, [deuxPoints, old("droites", 2, ["perpendiculaire"]), old("droites", 2, ["parallele"]), old("droites", 2, ["parametre"]), vectDirCart]);
add("droites", 3, [old("droites", 3, ["point-sur-droite"]), perpCart, old("droites", 3, ["systeme"]), concours]);
T13.droites = [["Équation d'une droite (réduite, cartésienne, par deux points, axes)", ["cartesienne-reduite", "inter-axes", "deux-points", "point-sur-droite"]], ["Droites parallèles et perpendiculaires", ["pente-perp", "perpendiculaire", "parallele", "parametre", "perp-cart"]],
["Vecteur directeur, intersection de droites", ["vecteur-directeur", "vect-dir-cart", "systeme", "concours"]]];
C13L.droites = ["Cartésienne → réduite, pente perpendiculaire, axes, vecteur directeur", "Droite par deux points, parallèle, perpendiculaire, paramètre", "Perpendiculaire à une cartésienne, intersection, droites concourantes"];


const cr = () => { const a = nz(-6, 6), b = nz(-6, 6), r = ri(2, 7); return [a, b, r]; };
const equationC = () => { const [a, b, r] = cr(), p = -2 * a, q = -2 * b, c = a * a + b * b - r * r;
return QP("Le cercle de centre " + M(pt("C", a, b)) + " et de rayon " + M(r) + " a pour équation " + M("x^2 + y^2 + px + qy + c = 0") + ". Donne " + M("p") + ", " + M("q") + " et " + M("c") + ". Réponds « p ; q ; c ».", [p, q, c],
M(cerT(a, b, r * r)) + " ; on développe : " + M("x^2" + tm(p, "x", false) + tm(a * a, "", false) + " + y^2" + tm(q, "y", false) + tm(b * b, "", false) + " = " + r * r) + ", donc " + M(devT(p, q, c)) + " : " + M("p = " + p) + ", " + M("q = " + q) + ", " + M("c = " + c) + ".",
{ ctx: "equation-c", guide: [GR(M("p") + " ?", p, M("-2 \\cdot " + par(a) + " = " + p) + "."), GR(M("c") + " ?", c, M(a * a + " + " + b * b + " - " + r * r + " = " + c) + ".")], traps: [TP([2 * a, 2 * b, c], M("(x - a)^2 = x^2 - 2ax + a^2") + " : le signe change."), TP([p, q, a * a + b * b + r * r], "Le rayon passe de l'autre côté : " + M("- r^2") + ".")] }); };
const posPoint = () => { const k = ri(0, 2), [u, v, h] = pk(TRIP); for (let t = 0; t < 60; t++) { const a = nz(-6, 6), b = nz(-6, 6), r = k === 0 ? h : ri(3, 7), dx = k === 0 ? u * pk([1, -1]) : ri(-r - 1, r + 1), dy = k === 0 ? v * pk([1, -1]) : ri(-r - 1, r + 1), d2 = dx * dx + dy * dy, R2 = r * r;
const want = k === 0 ? d2 === R2 : k === 1 ? d2 < R2 && d2 >= R2 - 6 && dx * dy !== 0 : d2 > R2 && d2 <= R2 + 6 && dx * dy !== 0; if (!want) continue; const P = [a + dx, b + dy];
return choose("Le point " + M(pt("P", P[0], P[1])) + " est-il sur le cercle " + M(cerT(a, b, R2)) + " ?", [["oui, il est sur le cercle", k === 0, "Compare la distance " + M("CP") + " au rayon " + M(r) + "."], ["non, il est à l'intérieur du cercle", k === 1, "Compare " + M("CP^2") + " et " + M("r^2 = " + R2) + "."], ["non, il est à l'extérieur du cercle", k === 2, "Compare " + M("CP^2") + " et " + M("r^2 = " + R2) + "."]],
"Centre " + M(pt("C", a, b)) + ", " + M("r^2 = " + R2) + " ; " + M("CP^2 = " + par(dx) + "^2 + " + par(dy) + "^2 = " + d2) + (k === 0 ? " = " : k === 1 ? " < " : " > ") + M(R2) + ".",
{ ctx: "point-position", guide: [GR(M("CP^2") + " ?", d2, M(d2) + ".")] }); } return null; };
const interAxeX = () => { const [d, e, r] = pk(TRIP), a = ri(-5, 5), b = e * pk([1, -1]);
return QSet("Donne les abscisses des points où le cercle " + M(cerT(a, b, r * r)) + " coupe l'axe des abscisses.", [a - d, a + d],
"Sur l'axe des abscisses, " + M("y = 0") + " : " + M("(x" + tm(-a, "", false) + ")^2 + " + b * b + " = " + r * r) + ", " + M("(x" + tm(-a, "", false) + ")^2 = " + d * d) + ", " + M("x = " + a + " \\pm " + d) + " : " + M("x = " + (a - d)) + " ou " + M("x = " + (a + d)) + ".",
{ ctx: "inter-axe-x", guide: [GR(M("(x" + tm(-a, "", false) + ")^2") + " = ?", d * d, M(r * r + " - " + b * b + " = " + d * d) + "."), GSet("Abscisses ?", [a - d, a + d], M((a - d) + " \\,;\\, " + (a + d)) + ".")], traps: [TSt([a - r, a + r], "On pose " + M("y = 0") + " : le terme " + M(par(-b) + "^2") + " reste.")] }); };
const centreDev = () => { const [a, b, r] = cr(), p = -2 * a, q = -2 * b, c = a * a + b * b - r * r;
return QP("Donne le centre " + M("C(a \\,;\\, b)") + " et le rayon " + M("r") + " du cercle " + M(devT(p, q, c)) + ". Réponds « a ; b ; r ».", [a, b, r],
"On complète les carrés : " + M("(x" + tm(-a, "", false) + ")^2 - " + a * a + " + (y" + tm(-b, "", false) + ")^2 - " + b * b + tm(c, "", false) + " = 0") + ", soit " + M(cerT(a, b, r * r)) + " : centre " + M(pt("C", a, b)) + ", rayon " + M(r) + ".",
{ ctx: "centre-dev", guide: [GR("Abscisse du centre " + M("a = -\\frac{p}{2}") + " ?", a, M(a) + "."), GR(M("r^2") + " ?", r * r, M(a * a + " + " + b * b + tm(-c, "", false) + " = " + r * r) + "."), GR(M("r") + " ?", r, M(r) + ".")],
traps: [TP([-a, -b, r], "Le centre de " + M("(x - a)^2") + " est " + M("a") + " : signe opposé au coefficient de " + M("x") + " divisé par 2."), TP([a, b, r * r], "Le rayon est la racine de " + M("r^2") + ".")] }); };
const paramC = () => { const [a, b, r] = cr(), p = -2 * a, q = -2 * b, x0 = ri(-6, 6), y0 = ri(-6, 6), c = -(x0 * x0 + y0 * y0 + p * x0 + q * y0);
return QN("Pour quelle valeur de " + M("c") + " le cercle " + M("x^2 + y^2" + tm(p, "x", false) + tm(q, "y", false) + " + c = 0") + " passe-t-il par le point " + M(pt("P", x0, y0)) + " ?", c,
"On remplace " + M("x") + " et " + M("y") + " par les coordonnées de " + M("P") + " : " + M(par(x0) + "^2 + " + par(y0) + "^2" + tm(p, "\\cdot " + par(x0), false) + tm(q, "\\cdot " + par(y0), false) + " + c = 0") + ", donc " + M("c = " + c) + ".",
{ ctx: "param-c", guide: [GR("Valeur de " + M("x^2 + y^2" + tm(p, "x", false) + tm(q, "y", false)) + " en " + M("P") + " ?", -c, M(-c) + "."), GR(M("c") + " ?", c, M(c) + ".")], traps: [TR(-c, "L'équation vaut 0 : " + M("c") + " est l'OPPOSÉ de la somme.")] }); };
const posDroite = () => { const [m, R, kt] = pk([[1, 2, 2], [2, 5, 5], [1, 8, 4], [3, 10, 10], [2, 20, 10], [-1, 2, 2], [-2, 5, 5]]), w = ri(0, 2), k = (w === 1 ? kt : w === 0 ? kt - ri(1, Math.max(1, kt - 1)) : kt + ri(1, 3)) * pk([1, -1]), D = R * (1 + m * m) - k * k, n = D > 0 ? 2 : D === 0 ? 1 : 0;
return choose("Quelle est la position de la droite " + M(red(m, k)) + " par rapport au cercle " + M("x^2 + y^2 = " + R) + " ?", [["sécante : deux points communs", n === 2, "Calcule le discriminant de l'équation en " + M("x") + " : son signe décide."], ["tangente : un seul point commun", n === 1, "Tangente si " + M("\\Delta = 0") + " exactement."], ["extérieure : aucun point commun", n === 0, "Extérieure si " + M("\\Delta < 0") + "."]],
"On remplace " + M("y") + " : " + M("x^2 + (" + (tm(m, "x", true) + tm(k, "", false)) + ")^2 = " + R) + ", soit " + M(tm(1 + m * m, "x^2", true) + tm(2 * m * k, "x", false) + tm(k * k - R, "", false) + " = 0") + ". " + M("\\Delta = " + 4 * D) + (D > 0 ? " > 0 : deux points (sécante)." : D === 0 ? " : un point (tangente)." : " < 0 : aucun point (extérieure)."),
{ ctx: "position-droite", guide: [GR("Discriminant de l'équation en " + M("x") + " ?", 4 * D, M(4 * D) + ".")] }); };
const interDev = () => { const [d, e, r] = pk(TRIP), a = ri(-4, 4), b = ri(-4, 4), k = a + d - b - e, p = -2 * a, q = -2 * b, c = a * a + b * b - r * r;
return QSet("Donne les abscisses des points d'intersection du cercle " + M(devT(p, q, c)) + " et de la droite " + M("x - y = " + k) + ".", [a + d, a - e],
"On remplace " + M(red(1, -k)) + " dans l'équation du cercle : " + M(tm(2, "x^2", true) + tm(-2 * k + p + q, "x", false) + tm(k * k - q * k + c, "", false) + " = 0") + " ; solutions " + M("x = " + (a + d)) + " et " + M("x = " + (a - e)) + ".",
{ ctx: "inter-dev", guide: [GX("Exprime " + M("y") + " en fonction de " + M("x") + " : " + M("y = \\ldots"), exS(1, -k), M(red(1, -k)) + "."), GSet("Abscisses ?", [a + d, a - e], M((a + d) + " \\,;\\, " + (a - e)) + ".")], traps: [TSt([a + d], "Une droite sécante coupe le cercle en deux points.")] }); };
const troisPoints = () => { const [d, e, r] = pk(TRIP), a = ri(-4, 4), b = ri(-4, 4), A = [a + d, b + e], B = [a - d, b - e], C = [a + e, b - d];
return QP("Le cercle passe par " + M(pt("A", A[0], A[1])) + ", " + M(pt("B", B[0], B[1])) + " et " + M(pt("C", C[0], C[1])) + ". Donne son centre " + M("(a \\,;\\, b)") + " et son rayon " + M("r") + ". Réponds « a ; b ; r ».", [a, b, r],
M("\\vec{CA} \\cdot \\vec{CB} = " + (A[0] - C[0]) + " \\cdot " + par(B[0] - C[0]) + " + " + par(A[1] - C[1]) + " \\cdot " + par(B[1] - C[1]) + " = 0") + " : l'angle en " + M("C") + " est droit, " + M("[AB]") + " est un diamètre (Thalès). Centre : milieu " + M(pt("", a, b)) + " ; rayon " + M("\\frac{AB}{2} = \\frac{" + 2 * r + "}{2} = " + r) + ".",
{ ctx: "trois-points", guide: [GR(M("\\vec{CA} \\cdot \\vec{CB}") + " ?", 0, M("0") + " : angle droit en " + M("C") + "."), GP("Centre (milieu de " + M("[AB]") + ") ? (« x ; y »)", [a, b], M(pt("", a, b)) + "."), GR("Rayon ?", r, M(r) + ".")], traps: [TP([a, b, 2 * r], "Le rayon est la MOITIÉ du diamètre " + M("AB") + "."), TP([a, b, r * r], "Le rayon est la racine de " + M("r^2") + ".")] }); };
const tangentAxe = () => { const a = nz(-6, 6), b = nz(-6, 6), p = -2 * a, q = -2 * b, c = a * a;
return QN("Pour quelle valeur de " + M("c") + " le cercle " + M("x^2 + y^2" + tm(p, "x", false) + tm(q, "y", false) + " + c = 0") + " est-il tangent à l'axe des abscisses ?", c,
"Centre " + M(pt("C", a, b)) + " ; tangent à l'axe des abscisses : rayon " + M("r = |" + b + "| = " + Math.abs(b)) + ". Or " + M("r^2 = " + a * a + " + " + b * b + " - c") + ", donc " + M(b * b + " = " + (a * a + b * b) + " - c") + " et " + M("c = " + c) + ".",
{ ctx: "rayon-tangent", guide: [GP("Centre ? (« x ; y »)", [a, b], M(pt("C", a, b)) + "."), GR("Rayon (tangent à l'axe des abscisses) ?", Math.abs(b), M(Math.abs(b)) + "."), GR(M("c") + " ?", c, M(c) + ".")], traps: [TR(b * b, "Tangent à l'axe des ABSCISSES : le rayon est " + M("|b|") + ", pas " + M("|a|") + " ; puis " + M("c = a^2 + b^2 - r^2") + "."), TR(a * a + b * b, "Le rayon n'est pas nul.")] }); };
add("cercle", 1, [oldT("cercle", 1, /a pour centre/, "centre-rayon"), equationC, posPoint, interAxeX]);
add("cercle", 2, [oldT("cercle", 2, /Détermine le rayon/, "rayon-dev"), centreDev, paramC, posDroite]);
add("cercle", 3, [oldT("cercle", 3, /intersection/, "inter-droite"), interDev, troisPoints, tangentAxe]);
T13.cercle = [["Équation d'un cercle ↔ centre et rayon (compléter les carrés)", ["centre-rayon", "equation-c", "rayon-dev", "centre-dev", "rayon-tangent"]], ["Point et cercle (position, cercle par trois points, paramètre)", ["point-position", "param-c", "trois-points"]],
["Intersection d'un cercle et d'une droite", ["inter-axe-x", "position-droite", "inter-droite", "inter-dev"]]];
C13L.cercle = ["Centre et rayon, équation développée, position d'un point, axe des abscisses", "Compléter les carrés, point sur le cercle, nombre de points communs", "Intersection avec une droite, cercle par trois points, tangent à un axe"];


const interRed = () => { for (let t = 0; t < 40; t++) { const x0 = ri(-5, 5), y0 = ri(-6, 6), m = nz(-4, 4), a = nz(-5, 5), b = nz(-5, 5); if (a * 1 === -b * m || g2(a, b) !== 1 || !x0) continue; const h = y0 - m * x0, c = a * x0 + b * y0;
return QP("Donne le point d'intersection des droites " + M(red(m, h)) + " et " + M(lin(a, b) + " = " + c) + ". Réponds « x ; y ».", [x0, y0],
"Substitution : " + M(fT(a) + "x" + tm(b, "(" + (tm(m, "x", true) + tm(h, "", false)) + ")", false) + " = " + c) + ", " + M(tm(a + b * m, "x", true) + " = " + (c - b * h)) + ", " + M("x = " + x0) + " ; " + M("y = " + y0) + ".",
{ ctx: "inter-reduites", guide: [GR(M("x") + " ?", x0, M(x0) + "."), GR(M("y") + " ?", y0, M(y0) + ".")], traps: [TP([y0, x0], "Réponds dans l'ordre « x ; y ».")] }); } return null; };
const interFrac = () => { for (let t = 0; t < 60; t++) { const a1 = nz(-5, 5), b1 = nz(-5, 5), a2 = nz(-5, 5), b2 = nz(-5, 5), c1 = nz(-9, 9), c2 = nz(-9, 9), D = a1 * b2 - a2 * b1; if (!D) continue;
const x = (c1 * b2 - c2 * b1) / D, y = (a1 * c2 - a2 * c1) / D; if (Number.isInteger(r6(x)) && Number.isInteger(r6(y))) continue; if (Math.abs(D) > 30 || Number.isInteger(r6(x)) === Number.isInteger(r6(y)) && Number.isInteger(r6(x))) continue;
return QP("Donne le point d'intersection des droites " + M(lin(a1, b1) + " = " + c1) + " et " + M(lin(a2, b2) + " = " + c2) + ". Réponds « x ; y » (fractions acceptées).", [x, y],
"Combinaison (ou déterminant " + M("D = " + par(a1) + " \\cdot " + par(b2) + " - " + par(a2) + " \\cdot " + par(b1) + " = " + D) + ") : " + M("x = " + fT(x)) + ", " + M("y = " + fT(y)) + ".",
{ ctx: "inter-frac", guide: [GR(M("x") + " ?", x, M(fT(x)) + "."), GR(M("y") + " ?", y, M(fT(y)) + ".")], traps: [TP([y, x], "Réponds dans l'ordre « x ; y ».")] }); } return null; };
const mediane = () => { for (let t = 0; t < 40; t++) { const A = [ri(-6, 6), ri(-6, 6)], B = [ri(-6, 6), ri(-6, 6)], C = [B[0] + 2 * ri(-3, 3), B[1] + 2 * ri(-3, 3)], Mx = (B[0] + C[0]) / 2, My = (B[1] + C[1]) / 2;
if (Mx === A[0] || (B[0] === C[0] && B[1] === C[1])) continue; const m = (My - A[1]) / (Mx - A[0]), h = A[1] - m * A[0]; if (!m || (A[0] - B[0]) * (C[1] - B[1]) === (A[1] - B[1]) * (C[0] - B[0])) continue;
return QX("Dans le triangle " + M("ABC") + " avec " + M(pt("A", A[0], A[1])) + ", " + M(pt("B", B[0], B[1])) + " et " + M(pt("C", C[0], C[1])) + ", donne l'équation de la médiane issue de " + M("A") + ". Écris « y = … » (fractions acceptées).", exS(m, h),
"La médiane passe par " + M("A") + " et par le milieu de " + M("[BC]") + " : " + M(pt("M", Mx, My)) + ". Pente " + M("\\frac{" + My + " - " + par(A[1]) + "}{" + Mx + " - " + par(A[0]) + "} = " + fT(m)) + " : " + M(red(m, h)) + ".",
{ ctx: "mediane", guide: [GP("Milieu de " + M("[BC]") + " ? (« x ; y »)", [Mx, My], M(pt("M", Mx, My)) + "."), GR("Pente ?", m, M(fT(m)) + ".")], traps: [TX(exS(-1 / m, A[1] + A[0] / m), "C'est une perpendiculaire : la médiane passe par le MILIEU du côté opposé.")] }); } return null; };
const paraParam = () => { for (let t = 0; t < 40; t++) { const r1 = nz(-6, 6), r2 = nz(-6, 6); if (r1 === r2 || r1 * r2 >= 0) continue; const s = -(r1 + r2), P = -r1 * r2, a = pk([1, 2, 3, 4, 6].filter((x) => P % x === 0)), b = P / a, c1 = nz(-9, 9), c2 = nz(-9, 9);
if ([r1, r2].some((k) => k * c2 === b * c1)) continue; const L2 = "kx" + tm(a, "y", false) + " = " + c1, L3 = fT(b) + "x + (k" + tm(s, "", false) + ")y = " + c2;
return QSet("Pour quelles valeurs de " + M("k") + " les droites " + M(L2) + " et " + M(L3) + " sont-elles parallèles (sans point commun) ?", [r1, r2],
"Parallèles : coefficients proportionnels, " + M("k(k" + tm(s, "", false) + ") - " + a + " \\cdot " + par(b) + " = 0") + ", soit " + M("k^2" + tm(s, "k", false) + tm(-P, "", false) + " = 0") + " : " + M("k = " + r1) + " ou " + M("k = " + r2) + " (les seconds membres ne sont pas proportionnels : droites distinctes).",
{ ctx: "parallele-param", guide: [GR("Coefficient de " + M("x") + " de la 2e droite multiplié par celui de " + M("y") + " de la 1re ?", a * b, M(fT(b) + " \\cdot " + par(a) + " = " + a * b) + " : il doit valoir " + M("k(k" + tm(s, "", false) + ")") + "."), GSet("Valeurs de " + M("k") + " ?", [r1, r2], M(r1 + " \\,;\\, " + r2) + ".")],
traps: [TSt([-r1, -r2], "Résous " + M("k^2" + tm(s, "k", false) + tm(-P, "", false) + " = 0") + " : attention aux signes.")] }); } return null; };

const triInt = (want) => { for (let t = 0; t < 400; t++) { const A = [ri(-6, 6), ri(-6, 6)], B = [ri(-6, 6), ri(-6, 6)], C = [ri(-6, 6), ri(-6, 6)], D = 2 * (A[0] * (B[1] - C[1]) + B[0] * (C[1] - A[1]) + C[0] * (A[1] - B[1]));
if (!D) continue; const s = (P) => P[0] * P[0] + P[1] * P[1], ux = (s(A) * (B[1] - C[1]) + s(B) * (C[1] - A[1]) + s(C) * (A[1] - B[1])) / D, uy = (s(A) * (C[0] - B[0]) + s(B) * (A[0] - C[0]) + s(C) * (B[0] - A[0])) / D;
const H = [A[0] + B[0] + C[0] - 2 * ux, A[1] + B[1] + C[1] - 2 * uy], O = [ux, uy], X = want === "H" ? H : O; if (!X.every((v) => Number.isInteger(r6(v)) && Math.abs(v) <= 9)) continue;
const sq = [[A, B], [B, C], [C, A]].map(([P, Q]) => (P[0] - Q[0]) ** 2 + (P[1] - Q[1]) ** 2); if (new Set(sq).size < 3) continue;
if ([A, B, C].some((P) => P[0] === X[0] && P[1] === X[1])) continue;
if (want === "O" && [[A, B], [B, C], [C, A]].some(([P, Q]) => (P[0] + Q[0]) === 2 * X[0] && (P[1] + Q[1]) === 2 * X[1])) continue;
return { A, B, C, X }; } return null; };
const orthocentre = () => { const T = triInt("H"); if (!T) return null; const { A, B, C, X } = T;
return QP("Donne l'orthocentre " + M("H") + " (point commun des hauteurs) du triangle " + M("ABC") + " avec " + M(pt("A", A[0], A[1])) + ", " + M(pt("B", B[0], B[1])) + " et " + M(pt("C", C[0], C[1])) + ". Réponds « x ; y ».", X,
"Hauteur issue de " + M("A") + " : perpendiculaire à " + M("(BC)") + " par " + M("A") + " ; hauteur issue de " + M("B") + " : perpendiculaire à " + M("(AC)") + " par " + M("B") + ". Leur intersection : " + M(pt("H", X[0], X[1])) + ".",
{ ctx: "orthocentre", guide: [GP("Vecteur " + M("\\vec{BC}") + " ? (« x ; y »)", [C[0] - B[0], C[1] - B[1]], M("(" + (C[0] - B[0]) + " \\,;\\, " + (C[1] - B[1]) + ")") + " : la hauteur issue de " + M("A") + " lui est perpendiculaire."), GP("Orthocentre ? (« x ; y »)", X, M(pt("H", X[0], X[1])) + ".")],
traps: [TP([(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3], "C'est le centre de gravité (médianes), pas l'orthocentre (hauteurs).")] }); };
const circCentre = () => { const T = triInt("O"); if (!T) return null; const { A, B, C, X } = T, r2 = (A[0] - X[0]) ** 2 + (A[1] - X[1]) ** 2;
return QP("Donne le centre " + M("O") + " du cercle circonscrit au triangle " + M("ABC") + " avec " + M(pt("A", A[0], A[1])) + ", " + M(pt("B", B[0], B[1])) + " et " + M(pt("C", C[0], C[1])) + ". Réponds « x ; y ».", X,
M("O") + " est l'intersection des médiatrices de " + M("[AB]") + " et de " + M("[BC]") + " : " + M(pt("O", X[0], X[1])) + ". Vérification : " + M("OA^2 = OB^2 = OC^2 = " + r2) + ".",
{ ctx: "circ-centre", guide: [GP("Milieu de " + M("[AB]") + " ? (« x ; y »)", [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], M(pt("", (A[0] + B[0]) / 2, (A[1] + B[1]) / 2)) + " : la médiatrice y passe, perpendiculaire à " + M("(AB)") + "."), GP("Centre ? (« x ; y »)", X, M(pt("O", X[0], X[1])) + ".")],
traps: [TP([(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3], "C'est le centre de gravité ; le centre du cercle circonscrit est sur les MÉDIATRICES.")] }); };

add("droitesinter", 1, [old("droitesinter", 2, ["deux-points-inter"]), interRed, mediane, old("droitesinter", 2, ["offres-sport"])]);
add("droitesinter", 2, [interFrac, old("droitesinter", 2, ["mediatrice"]), old("droitesinter", 3, ["hauteur"]), old("droitesinter", 3, ["rencontre"])]);
add("droitesinter", 3, [paraParam, orthocentre, circCentre, old("droitesinter", 3, ["aire-triangle"])]);
T13.droitesinter = [["Intersection de deux droites (substitution, combinaison, parallèles)", ["deux-points-inter", "inter-reduites", "inter-frac", "parallele-param"]], ["Médiane, médiatrice, hauteur ; orthocentre, centre du cercle circonscrit", ["mediane", "mediatrice", "hauteur", "orthocentre", "circ-centre"]],
["Problèmes (offres, rencontre, aire d'un triangle)", ["offres-sport", "rencontre", "aire-triangle"]]];
C13L.droitesinter = ["Intersection, médiane, comparer deux offres", "Intersection fractionnaire, médiatrice, hauteur, rencontre", "Droites parallèles (paramètre), orthocentre, cercle circonscrit, aire"];


const tanPtsHoriz = () => { const a = nz(-6, 6), b = nz(-6, 6), r = ri(2, 7);
return QSet("En quels points la tangente au cercle " + M(cerT(a, b, r * r)) + " est-elle horizontale ? Donne leurs ordonnées.", [b - r, b + r],
"La tangente est perpendiculaire au rayon : elle est horizontale quand le rayon est vertical, au-dessus et au-dessous du centre " + M(pt("C", a, b)) + " : " + M("y = " + b + " \\pm " + r) + ", soit " + M("y = " + (b - r)) + " et " + M("y = " + (b + r)) + ".",
{ ctx: "tan-pts-horiz", guide: [GP("Centre ? (« x ; y »)", [a, b], M(pt("C", a, b)) + "."), GSet("Ordonnées ?", [b - r, b + r], M((b - r) + " \\,;\\, " + (b + r)) + ".")], traps: [TSt([a - r, a + r], "Ce sont les abscisses des points à tangente verticale."), TSt([b - r * r, b + r * r], "Le rayon est " + M(r) + ", pas " + M(r * r) + ".")] }); };
const REPS = [[[3, 4], [4, 3], [5, 0]], [[1, 7], [5, 5], [7, 1]], [[1, 8], [4, 7], [7, 4], [8, 1]], [[2, 3], [3, 2]], [[1, 3], [3, 1]], [[1, 4], [4, 1]], [[1, 5], [5, 1]], [[2, 5], [5, 2]]];
const centreAxe = () => { for (let t = 0; t < 60; t++) { const a = ri(-5, 5), R0 = pk(REPS), u = pk(R0), v = pk(R0), A = [a + u[0] * pk([1, -1]), u[1] * pk([1, -1])], B = [a + v[0] * pk([1, -1]), v[1] * pk([1, -1])];
if (A[1] === 0 || B[1] === 0 || A[0] === B[0] || Math.abs(A[0]) > 9 || Math.abs(B[0]) > 9) continue; const r2 = (A[0] - a) ** 2 + A[1] ** 2;
return QN("Un cercle a son centre sur l'axe des abscisses et passe par " + M(pt("A", A[0], A[1])) + " et " + M(pt("B", B[0], B[1])) + ". Donne l'abscisse de son centre.", a,
"Centre " + M("(a \\,;\\, 0)") + " : " + M("CA^2 = CB^2") + ", " + M("(" + A[0] + " - a)^2 + " + A[1] * A[1] + " = (" + B[0] + " - a)^2 + " + B[1] * B[1]) + " ; les " + M("a^2") + " s'éliminent : " + M("a = " + a) + " (rayon " + M("\\sqrt{" + r2 + "}") + ").",
{ ctx: "centre-axe", guide: [GR("Équation " + M("CA^2 = CB^2") + " : coefficient de " + M("a") + " (après élimination de " + M("a^2") + ") ?", 2 * (B[0] - A[0]), M("-2 \\cdot " + par(A[0]) + " + 2 \\cdot " + par(B[0]) + " = " + 2 * (B[0] - A[0])) + "."), GR(M("a") + " ?", a, M(a) + ".")], traps: [TR((A[0] + B[0]) / 2, "Le milieu de " + M("[AB]") + " n'est pas sur l'axe en général : écris " + M("CA = CB") + ".")] }); } return null; };
const tanEquation = () => { const [p, q, r] = pk(TRIP), x0 = p * pk([1, -1]), y0 = q * pk([1, -1]), m = -x0 / y0, h = (r * r) / y0;
return QX("Donne l'équation de la tangente au cercle " + M("x^2 + y^2 = " + r * r) + " au point " + M(pt("T", x0, y0)) + ". Écris « y = … » (fractions acceptées).", exS(m, h),
"Le rayon " + M("[OT]") + " a pour pente " + M(fT(y0 / x0)) + " ; la tangente lui est perpendiculaire : pente " + M(fT(m)) + ". Par " + M("T") + " : " + M("h = " + y0 + " - " + "\\left(" + fT(m) + "\\right) \\cdot " + par(x0) + " = " + fT(h)) + " : " + M(red(m, h)) + ".",
{ ctx: "tan-equation", guide: [GR("Pente du rayon " + M("[OT]") + " ?", y0 / x0, M(fT(y0 / x0)) + "."), GR("Pente de la tangente ?", m, M(fT(m)) + "."), GR(M("h") + " ?", h, M(fT(h)) + ".")], traps: [TX(exS(y0 / x0, 0), "C'est la droite " + M("(OT)") + " : la tangente lui est perpendiculaire.")] }); };
const tanOblique = () => { for (let t = 0; t < 40; t++) { const [a, b, n] = pk([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 6, 10]]), sa = pk([1, -1]), sb = pk([1, -1]), A = a * sa, B = b * sb, x0 = ri(-6, 6), y0 = ri(-6, 6), rr = ri(2, 7), c = n * rr * pk([1, -1]) - A * x0 - B * y0;
if (Math.abs(c) > 70 || !c) continue; const r = Math.abs(A * x0 + B * y0 + c) / n;
return QN("Quel est le rayon du cercle de centre " + M(pt("Q", x0, y0)) + " tangent à la droite " + M(lin(A, B) + tm(c, "", false) + " = 0") + " ?", r,
"Le rayon est la distance du centre à la droite : " + M("\\frac{|" + A + " \\cdot " + par(x0) + tm(B, "\\cdot " + par(y0), false) + tm(c, "", false) + "|}{\\sqrt{" + A * A + " + " + B * B + "}} = \\frac{" + Math.abs(A * x0 + B * y0 + c) + "}{" + n + "} = " + fT(r)) + ".",
{ ctx: "tangent-oblique", guide: [GR("Numérateur " + M("|ax_Q + by_Q + c|") + " ?", Math.abs(A * x0 + B * y0 + c), M(Math.abs(A * x0 + B * y0 + c)) + "."), GR(M("\\sqrt{a^2 + b^2}") + " ?", n, M(n) + "."), GR("Rayon ?", r, M(fT(r)) + ".")],
traps: [TR(Math.abs(A * x0 + B * y0 + c), "Divise par " + M("\\sqrt{a^2 + b^2} = " + n) + "."), TR(Math.abs(A * x0 + B * y0 + c) / (a + b), "Le dénominateur est " + M("\\sqrt{a^2 + b^2}") + ", pas " + M("|a| + |b|") + ".")] }); } return null; };
const deuxAxes = () => { const [u, v] = pk([[1, 2], [2, 4], [1, 8], [2, 9], [3, 6], [4, 8], [2, 1], [4, 2], [8, 1], [9, 2]]), s = u + v, w = Math.sqrt(2 * u * v), r1 = s - w, r2 = s + w;
return QSet("Un cercle est tangent aux deux axes et passe par le point " + M(pt("P", u, v)) + ". Quels sont les rayons possibles ?", [r1, r2],
"Tangent aux deux axes et passant par un point du premier quadrant : centre " + M("(r \\,;\\, r)") + ". " + M("(" + u + " - r)^2 + (" + v + " - r)^2 = r^2") + " donne " + M("r^2 - " + 2 * s + "r + " + (u * u + v * v) + " = 0") + " : " + M("r = " + r1) + " ou " + M("r = " + r2) + ".",
{ ctx: "deux-axes", guide: [GR("Équation " + M("r^2 + pr + q = 0") + " : que vaut " + M("q") + " ?", u * u + v * v, M(u * u + " + " + v * v + " = " + (u * u + v * v)) + "."), GSet("Rayons ?", [r1, r2], M(r1 + " \\,;\\, " + r2) + ".")], traps: [TSt([r1], "Deux cercles conviennent (deux solutions)."), TSt([Math.hypot(u, v)], "Le centre n'est pas l'origine : il est en " + M("(r \\,;\\, r)") + ".")] }); };
add("cercletan", 1, [old("cercletan", 1, ["v27-cer-diam"]), old("cercletan", 1, ["v27-cer-P"]), oldT("cercletan", 1, /de diamètre/, "diam-r2"), old("cercletan", 2, ["v27-cer2-axe"]), tanPtsHoriz]);
add("cercletan", 2, [old("cercletan", 2, ["v27-cer2-deux"]), oldT("cercletan", 2, /tangent à la droite/, "tan-droite-h"), centreAxe, tanEquation]);
add("cercletan", 3, [oldT("cercletan", 3, /pente de la tangente au cercle \\\(x\^2/, "pente-tan"), old("cercletan", 3, ["v27-tan-centre"]), old("cercletan", 3, ["v27-tan-h"]), tanOblique, deuxAxes]);
T13.cercletan = [["Cercle par conditions (diamètre, point, centre sur un axe, tangent aux deux axes)", ["v27-cer-diam", "v27-cer-P", "diam-r2", "centre-axe", "deux-axes"]], ["Cercle tangent à une droite ou à un autre cercle (rayon)", ["v27-cer2-axe", "v27-cer2-deux", "tan-droite-h", "tangent-oblique"]],
["Tangente en un point du cercle", ["tan-pts-horiz", "tan-equation", "pente-tan", "v27-tan-centre", "v27-tan-h"]]];
C13L.cercletan = ["Diamètre, point, tangent à un axe, tangentes horizontales", "Cercles tangents, centre sur un axe, équation d'une tangente", "Pente de la tangente, rayon tangent à une droite oblique, tangent aux deux axes"];

Object.assign(C2C13, { perimetre, nature, distParam, TSt, gravite, interAxes, deuxPoints, vectDirCart, perpCart, concours, cr, equationC, posPoint, interAxeX, centreDev, paramC, posDroite, interDev, troisPoints, tangentAxe, interRed, interFrac, mediane, paraParam, triInt, orthocentre, circCentre, tanPtsHoriz, REPS, centreAxe, tanEquation, tanOblique, deuxAxes });
__reg(Object.keys(L13).filter((k) => !__L0.has(k)), Object.keys(T13).filter((k) => !__T0.has(k)));
})();

