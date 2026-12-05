






(() => {
const VZ = (id, lv, ...fns) => { VARX[id] = VARX[id] || {}; VARX[id][lv] = (VARX[id][lv] || []).concat(fns); };
const QS = (q, v, sol, o = {}) => Object.assign(QV(q, v, sol, o), o.shownOk ? { shownOk: true } : {});
const P2 = (q, values, sol, o) => Object.assign({ q, spec: { kind: "pair", values }, sol }, o);
const pt = (n, x, y) => M(n + "(" + x + " ; " + y + ")");
const vc = (a, b) => "\\begin{pmatrix} " + a + " \\\\ " + b + " \\end{pmatrix}";


VZ("relrep", 1,
() => { const a = R.int(3, 15), up = R.rand() < 0.5, v = up ? -a + 1 : -a - 1;
return QS("Quel est le plus " + (up ? "petit" : "grand") + " nombre entier strictement " + (up ? "supérieur" : "inférieur") + " à " + M(-a) + " ?", v,
"Sur la droite graduée, " + (up ? "juste à droite de " : "juste à gauche de ") + M(-a) + " : " + M(v) + (up ? " (on se rapproche de zéro)." : " (on s'éloigne de zéro)."),
{ ctx: "v27-voisin", traps: [TRAP(up ? -a - 1 : -a + 1, up ? M(-a - 1) + " est plus petit que " + M(-a) + " : il est à sa gauche." : M(-a + 1) + " est plus grand que " + M(-a) + " : il est à sa droite."), TRAP(up ? a + 1 : a - 1, "Le nombre cherché est négatif, comme " + M(-a) + ".")],
guide: [GS("Plus un nombre est à gauche sur la droite graduée, plus il est petit. Le nombre cherché est le voisin " + (up ? "de droite" : "de gauche") + " de " + M(-a) + " : lequel ?", v, M(v) + ".")] }); },
() => { let a, b; do { a = R.int(3, 9); b = R.int(2, 8); } while (a + b - 1 === a || a + b - 1 === b);
const n = a + b - 1;
return QS("Combien y a-t-il de nombres entiers strictement compris entre " + M(-a) + " et " + M(b) + " ?", n,
"De " + M(-a + 1) + " à " + M(-1) + " : " + (a - 1) + " nombres ; puis " + M(0) + " ; puis de " + M(1) + " à " + M(b - 1) + " : " + (b - 1) + " nombres. En tout " + M((a - 1) + " + 1 + " + (b - 1) + " = " + n) + ".",
{ ctx: "v27-entre", traps: [TRAP(n + 2, "« Strictement compris » : les deux bornes " + (-a) + " et " + b + " ne comptent pas."), TRAP(n - 1, "N'oublie pas le nombre 0."), TRAP(Math.abs(b - a) - 1, "Les nombres négatifs et positifs sont de part et d'autre de zéro : on ajoute.")],
guide: [GS("Entiers négatifs strictement entre " + M(-a) + " et " + M(0) + " : combien ?", a - 1, "De " + M(-a + 1) + " à " + M(-1) + " : " + (a - 1) + "."), GS("Entiers positifs strictement entre " + M(0) + " et " + M(b) + " : combien ?", b - 1, "De 1 à " + (b - 1) + " : " + (b - 1) + "."), GS("En comptant aussi 0 : total ?", n, M((a - 1) + " + 1 + " + (b - 1) + " = " + n) + ".")] }); },
() => { let ts; do ts = pickN([-14, -11, -9, -7, -6, -4, -3, -2, 1, 3, 4, 6, 8], 5); while (ts.filter((t) => t < 0).length < 3); const s = ts.slice().sort((x, y) => x - y), hot = R.rand() < 0.35, v = hot ? s[4] : s[0];
const neg = ts.filter((t) => t < 0).sort((x, y) => y - x);
return QS("Cinq relevés de température, faits à 6 h dans un village de montagne : " + ts.map((t) => M(t) + " °C").join(" ; ") + ". Quelle est la température la plus " + (hot ? "haute" : "basse") + " (en °C) ?", v,
"Dans l'ordre croissant : " + M(s.join(" < ")) + ". La plus " + (hot ? "haute" : "basse") + " : " + M(v) + " °C.",
{ ctx: "v27-releves", shownOk: true, traps: [TRAP(hot ? s[0] : s[4], "C'est la plus " + (hot ? "basse" : "haute") + "."), TRAP(hot ? NaN : neg[0], "Parmi les températures négatives, la plus basse est la plus loin de zéro : " + s[0] + " °C.")],
guide: hot ? [GS("Les températures positives sont plus hautes que les négatives. La plus haute ?", v, M(v) + " °C.")] : [GS("La plus basse est négative, et la plus loin de zéro. Laquelle ?", v, M(v) + " °C.")] }); },
);


VZ("symetries", 1,
() => { const a = R.nz(-5, 5), b = R.nz(-4, 4), ax = R.pick(["Oy", "Ox"]), A = ax === "Oy" ? [-a, b] : [a, -b];
return P2("Le point " + pt("A'", a, b) + " est l'image d'un point " + M("A") + " par la symétrie d'axe " + M(ax) + " (l'axe " + (ax === "Oy" ? "vertical" : "horizontal") + "). Quelles sont les coordonnées de " + M("A") + " ? Réponds « x ; y ».", A,
"La symétrie échange " + M("A") + " et son image : " + (ax === "Oy" ? "l'abscisse change de signe" : "l'ordonnée change de signe") + ", " + pt("A", A[0], A[1]) + ".",
{ ctx: "v27-sym-inv", fig: symFig([[a, b, "A'"]]), guide: [GS(ax === "Oy" ? "Axe vertical : l'abscisse change de signe. Abscisse de A ?" : "Axe horizontal : l'abscisse ne change pas. Abscisse de A ?", A[0], M(A[0]) + "."), GS(ax === "Oy" ? "L'ordonnée ne change pas. Ordonnée de A ?" : "L'ordonnée change de signe. Ordonnée de A ?", A[1], M(A[1]) + "."), { ask: "Coordonnées de " + M("A") + " ? Réponds « x ; y ».", spec: { kind: "pair", values: A }, sol: pt("A", A[0], A[1]) + "." }] }); },
() => { let a, b, ax, v; do { a = R.nz(-5, 5); b = R.nz(-4, 4); ax = R.pick(["Oy", "Ox"]); v = 2 * Math.abs(ax === "Oy" ? a : b); } while (v === Math.abs(a) || v === Math.abs(b) || v < 4);
const d = Math.abs(ax === "Oy" ? a : b);
return QS("Le point " + M("B") + " est l'image de " + pt("A", a, b) + " par la symétrie d'axe " + M(ax) + " (l'axe " + (ax === "Oy" ? "vertical" : "horizontal") + "). Quelle est la longueur du segment " + M("[AB]") + " (en unités du repère) ?", v,
M("A") + " est à " + d + " unité" + (d > 1 ? "s" : "") + " de l'axe " + M(ax) + " ; " + M("B") + " est à la même distance de l'autre côté : " + M("AB = 2 \\cdot " + d + " = " + v) + ".",
{ ctx: "v27-sym-dist", fig: symFig([[a, b, "A"]]), traps: [TRAP(d, "C'est la distance de A à l'axe ; B est de l'autre côté, à la même distance."), TRAP(2 * Math.abs(ax === "Oy" ? b : a), (ax === "Oy" ? "Axe vertical : c'est l'abscisse qui compte." : "Axe horizontal : c'est l'ordonnée qui compte."))],
guide: [GS("Distance de " + M("A") + " à l'axe " + M(ax) + " ?", d, (ax === "Oy" ? "|abscisse| = " : "|ordonnée| = ") + d + "."), GS(M("B") + " est à la même distance de l'autre côté. Longueur " + M("AB") + " ?", v, M("2 \\cdot " + d + " = " + v) + ".")] }); },
);


VZ("cart", 1,
() => { const A = [R.int(-5, 4), R.int(-4, 4)], Mm = [A[0] + R.nz(-4, 4), A[1] + R.nz(-4, 4)], B = [2 * Mm[0] - A[0], 2 * Mm[1] - A[1]];
return P2("Le point " + pt("M", Mm[0], Mm[1]) + " est le milieu du segment " + M("[AB]") + ", avec " + pt("A", A[0], A[1]) + ". Quelles sont les coordonnées de " + M("B") + " ? Réponds « x ; y ».", B,
"De " + M("A") + " à " + M("M") + ", on se déplace de " + M("(" + (Mm[0] - A[0]) + " ; " + (Mm[1] - A[1]) + ")") + " ; on recommence depuis " + M("M") + " : " + pt("B", B[0], B[1]) + ".",
{ ctx: "v27-cart-inv", traps: [{ spec: { kind: "pair", values: [(A[0] + Mm[0]) / 2, (A[1] + Mm[1]) / 2] }, m: "C'est le milieu de [AM]. M est le milieu de [AB] : B est de l'autre côté de M." }],
guide: [GS("Abscisse : " + M("x_B = 2 \\cdot " + par(Mm[0]) + " - " + par(A[0])) + " = ?", B[0], M(B[0]) + "."), GS("Ordonnée : " + M("y_B = 2 \\cdot " + par(Mm[1]) + " - " + par(A[1])) + " = ?", B[1], M(B[1]) + "."), { ask: "Coordonnées de " + M("B") + " ? Réponds « x ; y ».", spec: { kind: "pair", values: B }, sol: pt("B", B[0], B[1]) + "." }] }); },
() => { const [p, q, c] = R.pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 6, 10], [4, 3, 5], [12, 5, 13]]), P = [R.int(-4, 3), R.int(-4, 3)], B = [P[0] + R.sign() * p, P[1] + R.sign() * q];
return QS("Sur une carte munie d'un repère (unité : 1 km), un phare est en " + pt("P", P[0], P[1]) + " et un bateau en " + pt("B", B[0], B[1]) + ". À quelle distance du phare se trouve le bateau (en km) ?", c,
M("PB = \\sqrt{(" + B[0] + " - " + par(P[0]) + ")^2 + (" + B[1] + " - " + par(P[1]) + ")^2} = \\sqrt{" + p * p + " + " + q * q + "} = " + c) + " km.",
{ ctx: "v27-phare", traps: [TRAP(p + q, "On n'additionne pas les écarts : Pythagore, " + M("\\sqrt{\\Delta x^2 + \\Delta y^2}") + "."), TRAP(c * c, "C'est le carré de la distance : prends la racine.")],
guide: [GS("Écart horizontal (en valeur absolue) ?", p, M(p) + " km."), GS("Écart vertical (en valeur absolue) ?", q, M(q) + " km."), GS("Distance " + M("\\sqrt{" + p + "^2 + " + q + "^2}") + " ?", c, M(c) + " km.")] }); },
);


VZ("vecteurs", 1,
() => { const A = [R.int(-5, 5), R.int(-5, 5)], u = [R.nz(-6, 6), R.nz(-6, 6)], B = [A[0] + u[0], A[1] + u[1]];
return P2("On donne " + pt("A", A[0], A[1]) + " et " + M("\\vec{AB} = " + vc(u[0], u[1])) + ". Quelles sont les coordonnées de " + M("B") + " ? Réponds « x ; y ».", B,
M("\\vec{AB} = B - A") + ", donc " + M("B = A + \\vec{AB}") + " : " + M("(" + A[0] + " + " + par(u[0]) + " ; " + A[1] + " + " + par(u[1]) + ")") + " = " + pt("B", B[0], B[1]) + ".",
{ ctx: "v27-vec-B", traps: [{ spec: { kind: "pair", values: [A[0] - u[0], A[1] - u[1]] }, m: "Pour aller de A à B, on ajoute les composantes de AB à celles de A." }],
guide: [GS("Abscisse de B : " + M(A[0] + " + " + par(u[0])) + " = ?", B[0], M(B[0]) + "."), GS("Ordonnée de B : " + M(A[1] + " + " + par(u[1])) + " = ?", B[1], M(B[1]) + "."), { ask: "Coordonnées de " + M("B") + " ? Réponds « x ; y ».", spec: { kind: "pair", values: B }, sol: pt("B", B[0], B[1]) + "." }] }); },
() => { const B = [R.int(-5, 5), R.int(-5, 5)], u = [R.nz(-6, 6), R.nz(-6, 6)], A = [B[0] - u[0], B[1] - u[1]];
return P2("On donne " + pt("B", B[0], B[1]) + " et " + M("\\vec{AB} = " + vc(u[0], u[1])) + ". Quelles sont les coordonnées du point de départ " + M("A") + " ? Réponds « x ; y ».", A,
M("A = B - \\vec{AB}") + " : " + M("(" + B[0] + " - " + par(u[0]) + " ; " + B[1] + " - " + par(u[1]) + ")") + " = " + pt("A", A[0], A[1]) + ".",
{ ctx: "v27-vec-A", traps: [{ spec: { kind: "pair", values: [B[0] + u[0], B[1] + u[1]] }, m: "A est le point de départ : on retire les composantes de AB aux coordonnées de B." }],
guide: [GS("Abscisse de A : " + M(B[0] + " - " + par(u[0])) + " = ?", A[0], M(A[0]) + "."), GS("Ordonnée de A : " + M(B[1] + " - " + par(u[1])) + " = ?", A[1], M(A[1]) + "."), { ask: "Coordonnées de " + M("A") + " ? Réponds « x ; y ».", spec: { kind: "pair", values: A }, sol: pt("A", A[0], A[1]) + "." }] }); },
() => { const P = [R.int(-5, 5), R.int(-5, 5)], u = [R.nz(-5, 5), R.nz(-5, 5)], Q = [P[0] + u[0], P[1] + u[1]];
return P2("Sur un écran, un personnage de jeu vidéo est en " + pt("P", P[0], P[1]) + ". Il subit la translation de vecteur " + M("\\vec{u} = " + vc(u[0], u[1])) + ". Quelles sont les coordonnées de sa nouvelle position ? Réponds « x ; y ».", Q,
"Une translation ajoute les composantes du vecteur : " + M("(" + P[0] + " + " + par(u[0]) + " ; " + P[1] + " + " + par(u[1]) + ")") + " = " + M("(" + Q[0] + " ; " + Q[1] + ")") + ".",
{ ctx: "v27-vec-jeu", traps: [{ spec: { kind: "pair", values: [P[0] - u[0], P[1] - u[1]] }, m: "La translation ajoute le vecteur : on ne le retranche pas." }, { spec: { kind: "pair", values: [u[0], u[1]] }, m: "Ce sont les composantes du vecteur, pas la nouvelle position." }],
guide: [GS("Nouvelle abscisse : " + M(P[0] + " + " + par(u[0])) + " = ?", Q[0], M(Q[0]) + "."), GS("Nouvelle ordonnée : " + M(P[1] + " + " + par(u[1])) + " = ?", Q[1], M(Q[1]) + "."), { ask: "Nouvelle position ? Réponds « x ; y ».", spec: { kind: "pair", values: Q }, sol: M("(" + Q[0] + " ; " + Q[1] + ")") + "." }] }); },
);


VZ("sinlaw", 1,
() => R.rand() < 0.5 ? GEN.sinlaw(1) : (() => { let al, be, c, g, b; do { al = R.int(35, 75); be = R.int(35, 75); g = 180 - al - be; c = 10 * R.int(8, 40); b = (c * Math.sin(rad(be))) / Math.sin(rad(g)); } while (g < 30);
const v = Math.round(b);
return Object.assign(QS("Deux promeneurs " + M("A") + " et " + M("B") + ", distants de " + M(c) + " m, voient une montgolfière " + M("C") + " : l'angle " + M("\\widehat{BAC}") + " mesure " + M(al + "°") + " et l'angle " + M("\\widehat{ABC}") + " mesure " + M(be + "°") + ". Calcule la distance " + M("AC") + " (au mètre près).", v,
M("\\gamma = 180° - " + al + "° - " + be + "° = " + g + "°") + " ; sinus : " + M("\\frac{AC}{\\sin " + be + "°} = \\frac{" + c + "}{\\sin " + g + "°}") + ", donc " + M("AC = \\frac{" + c + " \\cdot \\sin " + be + "°}{\\sin " + g + "°} \\approx " + v) + " m.",
{ ctx: "v27-sin-ballon", round: 1, traps: [TRAP(Math.round((c * Math.sin(rad(be))) / Math.sin(rad(al))), "AC est opposé à l'angle en B ; le côté connu AB est opposé à l'angle en C : calcule d'abord cet angle."), TRAP(Math.round((c * Math.sin(rad(al))) / Math.sin(rad(g))), "C'est BC (opposé à l'angle en A). AC est opposé à l'angle en B.")],
guide: [GS("Angle en " + M("C") + " (en degrés) ?", g, M("180 - " + al + " - " + be + " = " + g) + "°."), GS(M("AC") + " est opposé à l'angle en " + M("B") + " ; " + M("AB = " + c) + " est opposé à l'angle en " + M("C") + ". " + M("AC = \\frac{" + c + " \\cdot \\sin " + be + "°}{\\sin " + g + "°}") + " ≈ ? (au mètre)", v, M("\\approx " + v) + " m.", 1)] }), { co: [13, 14, 15], mp: [13, 14, 15] }); })(),
);


VZ("cercletan", 1,
() => { let C, P, r2; do { C = [R.int(-4, 4), R.int(-4, 4)]; P = [C[0] + R.nz(-5, 5), C[1] + R.nz(-5, 5)]; r2 = (P[0] - C[0]) ** 2 + (P[1] - C[1]) ** 2; } while ([...C, ...P].some((t) => Math.abs(t) === r2) || r2 < 5);
const dx = P[0] - C[0], dy = P[1] - C[1];
return QS("Le cercle de centre " + pt("C", C[0], C[1]) + " passe par le point " + pt("P", P[0], P[1]) + ". Son équation s'écrit " + M("(x - a)^2 + (y - b)^2 = r^2") + ". Que vaut " + M("r^2") + " ?", r2,
M("r = CP") + ", donc " + M("r^2 = (" + P[0] + " - " + par(C[0]) + ")^2 + (" + P[1] + " - " + par(C[1]) + ")^2 = " + dx * dx + " + " + dy * dy + " = " + r2) + ".",
{ ctx: "v27-cer-P", traps: [TRAP(Math.abs(dx) + Math.abs(dy), "On n'additionne pas les écarts : " + M("r^2 = \\Delta x^2 + \\Delta y^2") + "."), TRAP(4 * r2, "C'est le carré du diamètre. Le rayon va du centre au point P.")],
guide: [GS("Écart horizontal " + M("x_P - x_C") + " ?", dx, M(dx) + "."), GS("Écart vertical " + M("y_P - y_C") + " ?", dy, M(dy) + "."), GS(M("r^2 = " + par(dx) + "^2 + " + par(dy) + "^2") + " = ?", r2, M(r2) + ".")] }); },
() => { const [p, q, r] = R.pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [3, 4, 5], [4, 3, 5]]), A = [R.int(-6, 2), R.int(-6, 2)], B = [A[0] + 2 * p * R.sign(), A[1] + 2 * q * R.sign()];
return QS("Les points " + pt("A", A[0], A[1]) + " et " + pt("B", B[0], B[1]) + " sont diamétralement opposés sur un cercle. Quel est le rayon de ce cercle ?", r,
M("AB = \\sqrt{" + (2 * p) + "^2 + " + (2 * q) + "^2} = " + 2 * r) + " : c'est un diamètre, donc " + M("r = " + 2 * r + " : 2 = " + r) + ".",
{ ctx: "v27-cer-diam", traps: [TRAP(2 * r, "C'est le diamètre AB. Le rayon en est la moitié."), TRAP(r * r, "C'est " + M("r^2") + ". On demande le rayon.")],
guide: [GS("Longueur " + M("AB = \\sqrt{\\Delta x^2 + \\Delta y^2}") + " ?", 2 * r, M("\\sqrt{" + 4 * p * p + " + " + 4 * q * q + "} = " + 2 * r) + "."), GS("[AB] est un diamètre : rayon ?", r, M(2 * r + " : 2 = " + r) + ".")] }); },
);


VZ("eqrat", 1,
() => { let a, c, d, x; do { x = R.nz(-6, 6); c = R.nz(-5, 5); d = c + R.nz(-4, 4); a = x * (d - c); } while (Math.abs(x) < 2 || d === 0 || Math.abs(d - c) < 2 || Math.abs(a) < 2 || [a, c, d].includes(x) || a === d || a === c);
return { q: "Résous " + M("\\frac{" + a + "}{x}" + sg(c) + " = " + d) + ".", spec: { kind: "set", values: [x] }, ctx: "v27-rat-x",
sol: "Domaine " + M("x \\ne 0") + " ; " + M("\\frac{" + a + "}{x} = " + d + " - " + par(c) + " = " + (d - c)) + ", donc " + M("x = \\frac{" + a + "}{" + (d - c) + "} = " + x) + ".",
traps: [{ s: [(d - c) / a], m: "On a inversé la fraction : " + M("\\frac{" + a + "}{x} = " + (d - c)) + " donne " + M("x = \\frac{" + a + "}{" + (d - c) + "}") + "." }, ...(d + c ? [{ s: [a / (d + c)], m: "On retranche " + c + " des deux côtés (on ne l'ajoute pas)." }] : [])],
guide: [GS("Isole la fraction : " + M("\\frac{" + a + "}{x}") + " = ?", d - c, M(d + " - " + par(c) + " = " + (d - c)) + "."), GS("Donc " + M("x = \\frac{" + a + "}{" + (d - c) + "}") + " = ?", x, M("x = " + x) + " (différent de 0 : accepté)."), { ask: "Ensemble des solutions ? (sépare par « ; », ou « aucune »)", spec: { kind: "set", values: [x] }, sol: M("S = \\{" + x + "\\}") + "." }] }; },
() => { let p, r, b, x; do { r = R.nz(-5, 5); b = R.pick([-3, -2, 2, 3, 4]); x = R.nz(-8, 8); p = b * (x - r) - x; } while (x === r || p === 0 || p === -r || Math.abs(x) < 2);
return { q: "Résous " + M("\\frac{x" + sg(p) + "}{" + xm(r) + "} = " + b) + ".", spec: { kind: "set", values: [x] }, ctx: "v27-rat-lin",
sol: "Domaine " + M("x \\ne " + r) + " ; " + M("x" + sg(p) + " = " + b + "(" + xm(r) + ")") + ", " + M("x" + sg(p) + " = " + b + "x" + sg(-b * r)) + ", donc " + M(poly([1 - b, 0]) + " = " + (-b * r - p)) + " et " + M("x = " + x) + ".",
traps: [{ s: [r], m: "C'est la valeur interdite : elle annule le dénominateur." }],
guide: [GS("Valeur interdite ?", r, M("x \\ne " + r) + "."), GS("On multiplie par " + M(xm(r)) + " : " + M("x" + sg(p) + " = " + b + "(" + xm(r) + ")") + ". On développe et on regroupe : x = ?", x, M("x = " + x) + "."), { ask: "Ensemble des solutions ? (sépare par « ; », ou « aucune »)", spec: { kind: "set", values: [x] }, sol: M("S = \\{" + x + "\\}") + "." }] }; },
);

VZ("distrib", 1,
() => { const k = R.int(2, 9), a = R.int(2, 6), b = R.int(2, 9), e = k * a + "*x+" + k * b;
return Object.assign(QX("Un rectangle mesure " + M(k) + " cm de large et " + M("(" + a + "x + " + b + ")") + " cm de long. Écris son aire (en cm²) sous forme développée.", e, "Aire = largeur · longueur : " + M(k + "(" + a + "x + " + b + ") = " + k * a + "x + " + k * b) + " (cm²).", { form: "expanded", ctx: "v27-dist-aire",
guide: [GS("Aire = " + M(k + "(" + a + "x + " + b + ")") + ". Coefficient de " + M("x") + " : " + M(k + " \\cdot " + a) + " = ?", k * a, M(k * a) + "."), GS("Terme constant : " + M(k + " \\cdot " + b) + " = ?", k * b, M(k * b) + "."), { ask: "Aire développée ?", spec: { kind: "expr", expr: e, form: "expanded" }, sol: M(k * a + "x + " + k * b) + "." }] }),
{ traps: [{ e: k * a + "*x+" + b, m: "Le " + k + " multiplie les deux termes de la parenthèse : " + M(k + " \\cdot " + b) + " aussi." }, { e: "2*(" + k + "+" + a + "*x+" + b + ")", m: "Ça, c'est le périmètre. L'aire est largeur · longueur." }] }); },
() => { const a = R.int(2, 9), b = R.nz(-9, 9), e = -a + "*x+(" + -b + ")";
return Object.assign(QX("Développe : " + M("-(" + poly([a, b]) + ")"), e, "Un « − » devant la parenthèse change le signe de chaque terme : " + M("-(" + poly([a, b]) + ") = " + poly([-a, -b])) + ".", { form: "expanded", ctx: "v27-dist-moins",
guide: [GS("Le « − » devant la parenthèse multiplie chaque terme par " + M("-1") + ". Coefficient de " + M("x") + " ?", -a, M(-a) + "."), GS("Terme constant ?", -b, M(-b) + "."), { ask: "Expression développée ?", spec: { kind: "expr", expr: e, form: "expanded" }, sol: M(poly([-a, -b])) + "." }] }),
{ traps: [{ e: -a + "*x+(" + b + ")", m: "Le « − » change le signe de TOUS les termes de la parenthèse, le second aussi." }] }); },
);


VZ("diagr", 1,
() => { const n = R.int(4, 8), m = R.pick([R.int(11, 19), R.int(11, 19) + 0.5]), v = r6(n * m);
return QS("La moyenne de " + M(n) + " nombres est " + M(dec(m)) + ". Quelle est leur somme ?", v, "Moyenne = somme : effectif, donc somme = moyenne · effectif : " + M(dec(m) + " \\cdot " + n + " = " + dec(v)) + ".",
{ ctx: "v27-moy-somme", traps: [TRAP(r6(m / n), "On ne divise pas : la moyenne est la somme divisée par l'effectif, donc la somme est la moyenne MULTIPLIÉE par l'effectif."), TRAP(r6(m + n), "On multiplie la moyenne par le nombre de valeurs.")],
guide: [GS("Moyenne = somme : " + n + ". Donc somme = moyenne · " + n + " = ?", v, M(dec(m) + " \\cdot " + n + " = " + dec(v)) + ".")] }); },
() => { const C = R.pick([["vélo", "Pendant cinq jours, Noé note la distance parcourue à vélo", "km", "Quelle distance a-t-il parcourue en moyenne par jour (en km) ?", [4, 25]], ["lecture", "Pendant cinq soirs, Lina note le temps passé à lire", "min", "Combien de minutes a-t-elle lu en moyenne par soir ?", [10, 45]], ["saut", "Aux cinq essais du saut en longueur, Sam mesure ses sauts", "cm", "Quelle est la longueur moyenne de ses sauts (en cm) ?", [260, 340]]]);
let xs, sum; do { xs = Array.from({ length: 5 }, () => R.int(C[4][0], C[4][1])); sum = xs.reduce((a, b) => a + b, 0); } while ((sum * 2) % 5 || new Set(xs).size < 4);
const v = sum / 5;
return QS(C[1] + " : " + xs.map((x) => M(x) + " " + C[2]).join(" ; ") + ". " + C[3], v, "Somme : " + M(xs.join(" + ") + " = " + sum) + " ; moyenne : " + M(sum + " : 5 = " + dec(v)) + " " + C[2] + ".",
{ ctx: "v27-moy-" + C[0], traps: [TRAP(sum, "C'est le total. La moyenne est le total divisé par le nombre de valeurs (5)."), TRAP(xs.slice().sort((a, b) => a - b)[2], "C'est la médiane (la valeur du milieu). La moyenne est le total divisé par 5.")],
guide: [GS("Total des cinq valeurs ?", sum, M(xs.join(" + ") + " = " + sum) + "."), GS("Moyenne = total : 5 ?", v, M(sum + " : 5 = " + dec(v)) + ".")] }); },
);


VZ("idrem", 1,
() => { const a = R.int(2, 9), e = "x^2+" + 2 * a + "*x+" + a * a;
return Object.assign(QX("Un carré a pour côté " + M("(x + " + a + ")") + " cm. Écris son aire (en cm²) sous forme développée.", e, "Aire = côté · côté : " + M("(x + " + a + ")^2 = x^2 + 2 \\cdot " + a + "x + " + a + "^2 = x^2 + " + 2 * a + "x + " + a * a) + " (cm²).", { form: "expanded", ctx: "v27-idrem-carre",
guide: [GS("Aire " + M("(x + " + a + ")^2") + " : le double produit " + M("2 \\cdot x \\cdot " + a) + " donne quel coefficient de " + M("x") + " ?", 2 * a, M(2 * a) + "."), GS("Terme constant " + M(a + "^2") + " = ?", a * a, M(a * a) + "."), { ask: "Aire développée ?", spec: { kind: "expr", expr: e, form: "expanded" }, sol: M("x^2 + " + 2 * a + "x + " + a * a) + "." }] }),
{ traps: [{ e: "x^2+" + a * a, m: "Il manque le double produit : " + M("(x + " + a + ")^2 = x^2 + 2 \\cdot " + a + "x + " + a * a) + "." }, { e: "4*x+" + 4 * a, m: "Ça, c'est le périmètre. L'aire d'un carré est côté · côté." }] }); },
() => { const a = R.int(3, 9), sgn = R.rand() < 0.5 ? 1 : -1, v = 2 * a;
return QS("Complète l'identité : " + M("(x " + (sgn > 0 ? "+" : "-") + " " + a + ")^2 = x^2 " + (sgn > 0 ? "+" : "-") + " \\square\\, x + " + a * a) + ". Quel nombre remplace le carré " + M("\\square") + " ?", v,
"Le double produit : " + M("2 \\cdot x \\cdot " + a + " = " + v + "x") + ", donc " + M("(x " + (sgn > 0 ? "+" : "-") + " " + a + ")^2 = x^2 " + (sgn > 0 ? "+" : "-") + " " + v + "x + " + a * a) + " : il manque " + M(v) + ".",
{ ctx: "v27-idrem-trou", traps: [TRAP(a, "C'est le double produit : " + M("2 \\cdot " + a) + "."), TRAP(a * a, "C'est le dernier terme. Il manque le double produit " + M("2 \\cdot " + a) + ".")],
guide: [GS("Le terme du milieu est le double produit " + M("2 \\cdot x \\cdot " + a) + ". Quel nombre devant " + M("x") + " ?", v, M(v) + ".")] }); },
);


VZ("polyexpr", 1,
() => { let rs, a, p, P, v; do { rs = pickN([-3, -2, -1, 1, 2, 3], 3).sort((x, y) => x - y); a = R.pick([2, -2, 3, -3, 4, -1]); p = R.pick([-4, 4, 5, -5]); P = (p - rs[0]) * (p - rs[1]) * (p - rs[2]); v = a * P; } while (Math.abs(v) > 300 || rs.includes(p));
return QS("Une fonction polynomiale de degré 3 a pour zéros " + M(rs.join(" ;\\ ")) + ", et son graphe passe par le point " + M("P(" + p + " \\, ; " + v + ")") + ". On écrit " + M("f(x) = a(x" + sg(-rs[0]) + ")(x" + sg(-rs[1]) + ")(x" + sg(-rs[2]) + ")") + ". Que vaut " + M("a") + " ?", a,
M("f(" + p + ") = a \\cdot " + par(p - rs[0]) + " \\cdot " + par(p - rs[1]) + " \\cdot " + par(p - rs[2]) + " = " + P + "a") + " ; " + M(P + "a = " + v) + ", donc " + M("a = " + a) + ".",
{ ctx: "v27-poly-pt", traps: [TRAP(-a, "Attention aux signes des facteurs " + M("(" + p + " - x_i)") + "."), TRAP(v, "C'est " + M("f(" + p + ")") + ". Divise-le par le produit des trois facteurs.")],
guide: [GS("Produit " + M("(" + p + sg(-rs[0]) + ")(" + p + sg(-rs[1]) + ")(" + p + sg(-rs[2]) + ")") + " = ?", P, M(par(p - rs[0]) + " \\cdot " + par(p - rs[1]) + " \\cdot " + par(p - rs[2]) + " = " + P) + "."), GS(M(P + "a = " + v) + " : a = ?", a, M("a = " + a) + ".")] }); },
() => { let r1, r2, a, c; do { r1 = R.nz(-5, 5); r2 = R.nz(-5, 5); a = R.pick([2, -2, 3, -3, -1, 4]); c = a * r1 * r2; } while (r1 >= r2 || Math.abs(c) < 2 || [r1, r2, c].includes(a) || [r1, r2, c].includes(-a));
return QS("Une parabole coupe l'axe des abscisses en " + M(r1) + " et en " + M(r2) + ", et l'axe des ordonnées au point " + M("(0 \\, ; " + c + ")") + ". On écrit " + M("f(x) = a(x" + sg(-r1) + ")(x" + sg(-r2) + ")") + ". Que vaut " + M("a") + " ?", a,
M("f(0) = a \\cdot " + par(-r1) + " \\cdot " + par(-r2) + " = " + r1 * r2 + "a") + " ; " + M(r1 * r2 + "a = " + c) + ", donc " + M("a = " + a) + ".",
{ ctx: "v27-poly-parab", traps: [TRAP(-a, "Attention aux signes : en " + M("x = 0") + ", chaque facteur vaut l'opposé du zéro."), TRAP(c, "C'est " + M("f(0)") + ". Divise-le par le produit " + M(par(-r1) + " \\cdot " + par(-r2)) + ".")],
guide: [GS("En " + M("x = 0") + " : " + M(par(-r1) + " \\cdot " + par(-r2)) + " = ?", r1 * r2, M(r1 * r2) + "."), GS(M(r1 * r2 + "a = " + c) + " : a = ?", a, M("a = " + a) + ".")] }); },
);


VZ("compo", 1,
() => { const T = 273 + 5 * R.int(-6, 9), C = T - 273, v = r6(1.8 * C + 32);
return QS("La fonction " + M("g(t) = t - 273") + " convertit une température de kelvins en degrés Celsius, et " + M("f(c) = 1{,}8c + 32") + " convertit des degrés Celsius en degrés Fahrenheit. Calcule " + M("(f \\circ g)(" + T + ")") + " (en °F).", v,
M("g(" + T + ") = " + C) + " °C, puis " + M("f(" + C + ") = 1{,}8 \\cdot " + par(C) + " + 32 = " + dec(v)) + " °F.",
{ ctx: "v27-compo-temp", traps: [TRAP(r6(1.8 * T + 32 - 273), "Ça, c'est " + M("(g \\circ f)(" + T + ")") + " : dans " + M("f \\circ g") + ", on applique d'abord " + M("g") + "."), TRAP(r6(1.8 * T + 32), "On convertit d'abord les kelvins en degrés Celsius avec " + M("g") + ".")],
guide: [GS("D'abord " + M("g(" + T + ")") + " (en °C) ?", C, M(T + " - 273 = " + C) + "."), GS("Puis " + M("f(" + C + ")") + " (en °F) ?", v, M("1{,}8 \\cdot " + par(C) + " + 32 = " + dec(v)) + ".")] }); },
() => { let g, f, k; do { g = shuffle([1, 2, 3, 4]); f = [1, 2, 3, 4].map(() => R.nz(-7, 9)); k = R.int(1, 4); } while (g[k - 1] === k || f[g[k - 1] - 1] === f[k - 1] || Math.abs(f[g[k - 1] - 1]) < 2 || new Set(f).size < 4);
const v = f[g[k - 1] - 1], tab = (n, t) => [1, 2, 3, 4].map((x) => M(n + "(" + x + ") = " + t[x - 1])).join(", ");
return QS("On connaît quelques valeurs de deux fonctions : " + tab("f", f) + " ; " + tab("g", g) + ". Calcule " + M("(f \\circ g)(" + k + ")") + ".", v,
M("g(" + k + ") = " + g[k - 1]) + ", puis " + M("f(" + g[k - 1] + ") = " + v) + ".",
{ ctx: "v27-compo-tab", shownOk: true, traps: [TRAP(f[k - 1], "C'est " + M("f(" + k + ")") + " : on applique d'abord " + M("g") + ", puis " + M("f") + " au résultat.")],
guide: [GS("D'abord " + M("g(" + k + ")") + " = ?", g[k - 1], M(g[k - 1]) + "."), GS("Puis " + M("f(" + g[k - 1] + ")") + " = ?", v, M(v) + ".")] }); },
() => { const a = R.pick([2, 3, -2, 4]), b = R.nz(-6, 6), c = R.pick([2, 3, -3, 5]), e = R.nz(-5, 5), A = a * c, B = a * e + b, ex = A + "*x+(" + B + ")";
if (B === 0) return GEN.compo(1);
return Object.assign(QX("Soit " + M("f(x) = " + lin(a, b)) + " et " + M("g(x) = " + lin(c, e)) + ". Donne l'expression réduite de " + M("(f \\circ g)(x)") + ".", ex, M("(f \\circ g)(x) = f(" + lin(c, e) + ") = " + a + "(" + lin(c, e) + ")" + sg(b) + " = " + lin(A, B)) + ".", { form: "expanded", ctx: "v27-compo-expr",
guide: [GS("On remplace " + M("x") + " par " + M("g(x)") + " dans " + M("f") + " : " + M(a + "(" + lin(c, e) + ")" + sg(b)) + ". Coefficient de " + M("x") + " ?", A, M(A) + "."), GS("Terme constant ?", B, M(B) + "."), { ask: "Expression réduite ?", spec: { kind: "expr", expr: ex, form: "expanded" }, sol: M(lin(A, B)) + "." }] }),
{ traps: [{ e: "(" + c + ")*((" + a + ")*x+(" + b + "))+(" + e + ")", m: "Ça, c'est " + M("(g \\circ f)(x)") + " : dans " + M("f \\circ g") + ", on remplace " + M("x") + " par " + M("g(x)") + " dans " + M("f") + "." }] }); },
);


VZ("homogrec", 1,
() => { let a, b, c, v; do { a = R.pick([6, 8, 10, 12, 15, 18, 20, 24]); b = R.nz(-6, 6); c = R.pick(divisors(a).filter((d) => d > 1 && d < a)) * R.pick([1, -1]); v = a / c + b; } while (v === 0 || Math.abs(v) === 1 || [a, b, c].includes(v));
return QS("Soit " + M("f(x) = \\frac{" + a + "}{x" + sg(-b) + "}") + ". Calcule " + M("f^{-1}(" + c + ")") + ".", v,
"On cherche " + M("x") + " tel que " + M("\\frac{" + a + "}{x" + sg(-b) + "} = " + c) + " : " + M("x" + sg(-b) + " = \\frac{" + a + "}{" + c + "} = " + a / c) + ", donc " + M("x = " + v) + ".",
{ ctx: "v27-hom-val", traps: [TRAP(r6(a / (c - b)), "Tu as calculé " + M("f(" + c + ")") + ". " + M("f^{-1}(" + c + ")") + " est le nombre dont l'image est " + M(c) + ".")],
guide: [GS("On cherche " + M("x") + " tel que " + M("f(x) = " + c) + ". Que vaut " + M("x" + sg(-b)) + " ?", a / c, M("\\frac{" + a + "}{" + c + "} = " + a / c) + "."), GS("Donc x = ?", v, M("x = " + v) + ".")] }); },
() => { const a = R.int(2, 9), b = R.nz(-6, 6), c = R.nz(-6, 6), ex = a + "/(x-(" + c + "))+(" + b + ")";
return QX("Soit " + M("f(x) = \\frac{" + a + "}{x" + sg(-b) + "}" + sg(c)) + ". Donne l'expression de " + M("f^{-1}(x)") + ".", ex,
M("y = \\frac{" + a + "}{x" + sg(-b) + "}" + sg(c) + " \\iff y" + sg(-c) + " = \\frac{" + a + "}{x" + sg(-b) + "} \\iff x" + sg(-b) + " = \\frac{" + a + "}{y" + sg(-c) + "}") + ", donc " + M("f^{-1}(x) = \\frac{" + a + "}{x" + sg(-c) + "}" + sg(b)) + ".",
{ ctx: "v27-hom-expr", guide: [GS("On pose " + M("y = f(x)") + " et on isole la fraction : " + M("y" + sg(-c) + " = \\frac{" + a + "}{x" + sg(-b) + "}") + ". Puis " + M("x" + sg(-b) + " = \\frac{" + a + "}{y" + sg(-c) + "}") + ". On ajoute quel nombre pour isoler x ?", b, M(b) + "."), { ask: "Expression de " + M("f^{-1}(x)") + " ?", spec: { kind: "expr", expr: ex }, sol: M("f^{-1}(x) = \\frac{" + a + "}{x" + sg(-c) + "}" + sg(b)) + "." }] }); },
);


VZ("bijection", 1,
() => { const h = R.pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]), k = R.pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]), askK = R.rand() < 0.5;
return QS("La fonction " + M("f(x) = (x" + sg(-h) + ")^2" + sg(k)) + " est une bijection de " + M("]-\\infty \\, ; a]") + " vers " + M("[b \\, ; +\\infty[") + ", avec " + M("a") + " le plus grand possible. Que vaut " + M(askK ? "b" : "a") + " ?", askK ? k : h,
"Le sommet de la parabole est " + M("(" + h + " \\, ; " + k + ")") + " : on garde la branche de gauche, " + M("a = " + h) + ", et les images forment " + M("[" + k + " \\, ; +\\infty[") + ".",
{ ctx: "v27-bij-gauche", shownOk: true, traps: askK ? [TRAP(h, "C'est a, l'abscisse du sommet. b est l'ordonnée du sommet.")] : [TRAP(-h, "Attention au signe : " + M("(x - a)^2") + " s'annule en " + M("x = a") + ", et " + M("(x + a)^2") + " en " + M("x = -a") + "."), TRAP(k, "C'est b, l'ordonnée du sommet. a est l'abscisse du sommet.")],
guide: [GS("Abscisse du sommet (là où " + M("(x" + sg(-h) + ")^2") + " s'annule) ?", h, M(h) + "."), GS(askK ? "b = ordonnée du sommet ?" : "La branche de gauche s'arrête au sommet : a = ?", askK ? k : h, M(askK ? k : h) + ".")] }); },
() => { const h = R.pick([-5, -4, -3, -2, 2, 3, 4, 5]), k = R.pick([-6, -4, -3, -2, 2, 3, 5]), s = R.int(2, 5), v = k + s * s, x = h + s;
if ([h, k, v].includes(x) || Math.abs(x) < 2) return GEN.bijection(1);
return QS("La fonction " + M("f(x) = (x" + sg(-h) + ")^2" + sg(k)) + " est une bijection de " + M("[" + h + " \\, ; +\\infty[") + " vers " + M("[" + k + " \\, ; +\\infty[") + ". Quel nombre " + M("x") + " de " + M("[" + h + " \\, ; +\\infty[") + " a pour image " + M(v) + " ?", x,
M("(x" + sg(-h) + ")^2 = " + v + sg(-k) + " = " + s * s) + ", donc " + M("x" + sg(-h) + " = " + s) + " ou " + M("-" + s) + " ; dans " + M("[" + h + " \\, ; +\\infty[") + " : " + M("x = " + x) + ".",
{ ctx: "v27-bij-preimage", traps: [TRAP(h - s, "Cette valeur a aussi pour image " + v + ", mais elle n'est pas dans " + M("[" + h + " \\, ; +\\infty[") + " : la bijection n'en garde qu'une.")],
guide: [GS(M("(x" + sg(-h) + ")^2 = " + v + sg(-k)) + " = ?", s * s, M(s * s) + "."), GS("Donc " + M("x" + sg(-h) + " = \\pm " + s) + ". La solution dans " + M("[" + h + " \\, ; +\\infty[") + " ?", x, M("x = " + x) + ".")] }); },
);


VZ("decomp", 1,
() => { const a = R.int(2, 7), b = R.nz(-9, 9), t = R.int(0, 2), F = [["\\sqrt{" + lin(a, b) + "}", "\\sqrt{x}", "sqrt(x)"], ["(" + lin(a, b) + ")^3", "x^3", "x^3"], ["\\frac{1}{" + lin(a, b) + "}", "\\frac{1}{x}", "1/x"]][t];
return QX("On écrit " + M("h(x) = " + F[0]) + " sous la forme " + M("h(x) = f(g(x))") + " avec " + M("g(x) = " + lin(a, b)) + ". Donne " + M("f(x)") + ".", F[2],
"On remplace " + M(lin(a, b)) + " par " + M("x") + " : " + M("f(x) = " + F[1]) + ". Vérification : " + M("f(g(x)) = " + F[0]) + ".",
{ ctx: "v27-dec-f", guide: [{ ask: "On remplace " + M(lin(a, b)) + " par " + M("x") + " dans " + M(F[0]) + " : " + M("f(x)") + " = ?", spec: { kind: "expr", expr: F[2] }, sol: M("f(x) = " + F[1]) + "." }] }); },
);


VZ("relrep", 2,
() => { const a = R.int(3, 14), d = R.int(3, 9), v = -a - d;
return QS("Sur une droite graduée, le point " + M("A") + " a pour abscisse " + M(-a) + ". Le point " + M("B") + " est à " + M(d) + " unités à gauche de " + M("A") + ". Quelle est l'abscisse de " + M("B") + " ?", v,
"À gauche, on soustrait : " + M(-a + " - " + d + " = " + v) + ".", { ctx: "v27-rel-gauche", traps: [TRAP(-a + d, "À gauche, les nombres sont plus petits : on soustrait " + d + "."), TRAP(a + d, "B est à gauche de A, qui est déjà négatif : B est négatif.")],
guide: [GS("Vers la gauche, on soustrait. " + M(-a + " - " + d) + " = ?", v, M(v) + ".")] }); },
() => { const lac = R.int(12, 95), som = 10 * R.int(40, 320), v = lac + som;
return QS("Le fond d'un lac est à l'altitude " + M(-lac) + " m par rapport à la surface de l'eau, et le sommet de la montagne voisine à " + M(nb(som)) + " m. Quelle est la différence d'altitude entre ces deux points (en m) ?", v,
"Du fond à la surface : " + lac + " m ; de la surface au sommet : " + nb(som) + " m. Différence : " + M(lac + " + " + nb(som) + " = " + nb(v)) + " m.", { ctx: "v27-rel-alti", traps: [TRAP(som - lac, "Le fond du lac est sous la surface : on additionne les deux distances à 0.")],
guide: [GS("Distance du fond du lac à la surface (0 m) ?", lac, M(lac) + " m."), GS("Plus la distance de 0 m au sommet : différence totale ?", v, M(lac + " + " + nb(som) + " = " + nb(v)) + " m.")] }); },
);


VZ("cercletan", 3,
() => { let [p, q, r] = R.pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13]]); p *= R.sign(); q *= R.sign(); const h = (r * r) / q;
return QS("La tangente au cercle " + M("x^2 + y^2 = " + r * r) + " au point " + M("(" + p + " \\, ; " + q + ")") + " a pour équation " + M("y = mx + h") + ". Que vaut " + M("h") + " ? Donne la valeur exacte.", h,
"Pente du rayon " + M(frac(q, p)) + ", pente de la tangente " + M("m = " + frac(-p, q)) + ". Elle passe par " + M("(" + p + " \\, ; " + q + ")") + " : " + M("h = y - mx = " + q + " + \\frac{" + p * p + "}{" + q + "} = " + frac(r * r, q)) + ".",
{ ctx: "v27-tan-h", traps: [TRAP(q, "C'est l'ordonnée du point de contact ; h est l'ordonnée à l'origine de la tangente.")],
guide: [GS("Pente de la tangente (perpendiculaire au rayon) ?", -p / q, M(frac(-p, q)) + "."), GS(M("h = y - mx") + " au point de contact : h = ?", h, M(h) + ".")] }); },
() => { const [p0, q0] = R.pick([[3, 4], [4, 3], [5, 12], [12, 5], [6, 8], [8, 6]]), p = p0 * R.sign(), q = q0 * R.sign(), a = R.nz(-4, 4), b = R.nz(-4, 4), r2 = p * p + q * q;
return QS("Quelle est la pente de la tangente au cercle " + M("(x" + sg(-a) + ")^2 + (y" + sg(-b) + ")^2 = " + r2) + " au point " + M("(" + (a + p) + " \\, ; " + (b + q) + ")") + " ? Donne la valeur exacte.", -p / q,
"Le centre est " + M("(" + a + " \\, ; " + b + ")") + " ; le rayon vers le point a pour pente " + M(frac(q, p)) + ". La tangente lui est perpendiculaire : pente " + M(frac(-p, q)) + ".",
{ ctx: "v27-tan-centre", traps: [TRAP(q / p, "C'est la pente du rayon. La tangente lui est perpendiculaire."), TRAP((b + q) / (a + p), "Le rayon part du centre " + M("(" + a + " \\, ; " + b + ")") + ", pas de l'origine.")],
guide: [GS("Centre du cercle : pente du rayon du centre au point ?", q / p, M("\\frac{" + q + "}{" + p + "}") + "."), GS("Pente de la tangente (produit des pentes = −1) ?", -p / q, M(frac(-p, q)) + ".")] }); },
);


VZ("symetries", 3,
() => { const a = R.nz(-5, 5), b = R.int(-4, 4), c = R.nz(-3, 3); if (c === b) return GEN.symetries(3); const B = [a, 2 * c - b];
return P2("Quelles sont les coordonnées de l'image de " + pt("A", a, b) + " par la symétrie d'axe horizontal " + M("y = " + c) + " ? Réponds « x ; y ».", B,
M("A") + " est à " + Math.abs(b - c) + " de l'axe ; son image est à la même distance de l'autre côté : ordonnée " + M(c + sg(c - b) + " = " + B[1]) + ", " + pt("A'", B[0], B[1]) + " (l'abscisse ne change pas).",
{ ctx: "v27-sym-axe-h", fig: symFig([[a, b, "A"]]), traps: [{ spec: { kind: "pair", values: [a, -b] }, m: "L'axe est la droite y = " + c + ", pas l'axe Ox." }],
guide: [GS("Distance de A à l'axe " + M("y = " + c) + " ?", Math.abs(b - c), M(Math.abs(b - c)) + "."), GS("Même distance de l'autre côté : ordonnée de l'image ?", B[1], M(B[1]) + "."), { ask: "Image " + M("A'") + " ? Réponds « x ; y ».", spec: { kind: "pair", values: B }, sol: pt("A'", B[0], B[1]) + "." }] }); },
);


VZ("eqverif", 3,
() => { let r1, r2, cs, good; do { r1 = R.int(2, 7); r2 = R.int(2, 9); cs = pickN([1, 2, 3, 4, 5, 6, 7, 8, 9].filter((v) => v !== r1 && v !== r2), 3); } while (r1 === r2);
const S = r1 + r2, P = r1 * r2, L = shuffle([r1, ...cs]);
return QS("Un seul de ces nombres est solution de l'équation " + M("x^2 + " + P + " = " + S + "x") + " : " + L.map((v) => M(v)).join(" ; ") + ". Lequel ?", r1,
M(r1 + "^2 + " + P + " = " + (r1 * r1 + P)) + " et " + M(S + " \\cdot " + r1 + " = " + S * r1) + " : égalité vraie. Pour les autres, les deux membres diffèrent.",
{ ctx: "v27-ver-seul", shownOk: true, traps: cs.map((v) => TRAP(v, "Remplace x par " + v + " : " + M(v + "^2 + " + P + " = " + (v * v + P)) + ", mais " + M(S + " \\cdot " + v + " = " + S * v) + ".")),
guide: [GS("Remplace " + M("x") + " par chaque nombre. Pour " + M("x = " + r1) + " : membre de gauche " + M(r1 + "^2 + " + P) + " = ?", r1 * r1 + P, M(r1 * r1 + P) + "."), GS("Membre de droite " + M(S + " \\cdot " + r1) + " = ?", S * r1, M(S * r1) + " : les deux membres sont égaux."), GS("Le nombre solution ?", r1, M(r1) + ".")] }); },
() => { let k, c, p; do { k = R.nz(-6, 6); c = R.int(2, 40); p = (c - k * k) / k; } while (!Number.isInteger(p) || p === 0 || Math.abs(k) < 2 || [k, c].includes(p) || [k, c].includes(-p));
return QS("Pour quelle valeur de " + M("p") + " le nombre " + M(k) + " est-il solution de l'équation " + M("x^2 + px = " + c) + " ?", p,
"On remplace " + M("x") + " par " + M(k) + " : " + M(par(k) + "^2 + " + par(k) + "p = " + c) + ", " + M(k * k + sg(k) + "p = " + c) + ", donc " + M(k + "p = " + (c - k * k)) + " et " + M("p = " + p) + ".",
{ ctx: "v27-ver-p", traps: [TRAP(-p, "Attention au signe en isolant p : " + M(k + "p = " + (c - k * k)) + ".")],
guide: [GS("On remplace " + M("x") + " par " + M(k) + ". Que vaut " + M(par(k) + "^2") + " ?", k * k, M(k * k) + "."), GS("Donc " + M(k + "p = " + c + " - " + k * k) + " : p = ?", p, M("p = " + p) + ".")] }); },
);


VZ("compo", 2,
() => { const c = R.int(2, 6), k = R.nz(-3, 3), f1 = k * k - c, v = f1 * f1 - c; if ([k, c, f1].includes(v) || Math.abs(v) < 2) return GEN.compo(2);
return QS("Soit " + M("f(x) = x^2 - " + c) + ". Calcule " + M("(f \\circ f)(" + k + ")") + ".", v,
M("f(" + k + ") = " + par(k) + "^2 - " + c + " = " + f1) + ", puis " + M("f(" + f1 + ") = " + par(f1) + "^2 - " + c + " = " + v) + ".",
{ ctx: "v27-compo-ff", traps: [TRAP(f1, "C'est " + M("f(" + k + ")") + " : il faut appliquer " + M("f") + " une deuxième fois."), TRAP(f1 * f1, "N'oublie pas le « − " + c + " » de la deuxième application de f.")],
guide: [GS(M("f(" + k + ")") + " = ?", f1, M(f1) + "."), GS("Puis " + M("f(" + f1 + ")") + " = ?", v, M(v) + ".")] }); },
);

VZ("p8droite", 1,
() => { const [st, n] = R.pick([[2, 5], [5, 4], [10, 5], [25, 4], [20, 5]]), A = st * 10 * R.int(1, 9), v = st;
return QS("Sur une droite graduée, on lit " + M(A) + " sous un trait et " + M(A + n * st) + " sous un autre trait. Entre les deux, il y a " + M(n) + " intervalles égaux. Combien vaut une graduation ?", v,
"Écart : " + M(A + n * st + " - " + A + " = " + n * st) + " ; partagé en " + n + " intervalles : " + M(n * st + " : " + n + " = " + v) + ".",
{ ctx: "v27-p8-pas", traps: [TRAP(n * st, "C'est l'écart entre les deux nombres. Divise-le par le nombre d'intervalles (" + n + ")."), TRAP((n * st) / (n + 1), "On compte les intervalles (" + n + "), pas les traits.")],
guide: [GS("Écart entre les deux nombres ?", n * st, M(n * st) + "."), GS("Divisé par " + n + " intervalles ?", v, M(v) + ".")] }); },
() => { const st = R.pick([2, 5, 10, 25, 50]), A = st * R.int(2, 20), k = R.int(3, 8), v = A + k * st;
return QS("Sur une droite graduée, les graduations vont de " + M(st) + " en " + M(st) + ". Le point " + M("A") + " est " + M(k) + " graduations après le nombre " + M(A) + ". Quel nombre correspond au point " + M("A") + " ?", v,
M(k + " \\cdot " + st + " = " + k * st) + " ; " + M(A + " + " + k * st + " = " + v) + ".",
{ ctx: "v27-p8-compte", traps: [TRAP(A + k, "Chaque graduation vaut " + st + ", pas 1."), TRAP(A + (k - 1) * st, "Compte bien " + k + " graduations à partir de " + A + ".")],
guide: [GS(k + " graduations de " + st + " : combien en tout ?", k * st, M(k + " \\cdot " + st + " = " + k * st) + "."), GS("Ajoute-le à " + A + " ?", v, M(v) + ".")] }); },
);
VZ("p8droite", 2,
() => { const [n, d] = R.pick([[10, 0.1], [4, 0.25], [5, 0.2], [2, 0.5]]), U = R.int(1, 8), k = R.int(1, n - 1), v = r6(U + k * d);
if (Number.isInteger(v)) return GEN.p8droite(2);
return QS("Sur une droite graduée, l'intervalle de " + M(U) + " à " + M(U + 1) + " est partagé en " + M(n) + " parts égales. Quel nombre se trouve " + M(k) + " graduation" + (k > 1 ? "s" : "") + " après " + M(U) + " ?", v,
"Une graduation vaut " + M("1 : " + n + " = " + dec(d)) + " ; " + M(U + " + " + k + " \\cdot " + dec(d) + " = " + dec(v)) + ".",
{ ctx: "v27-p8-decpas", traps: [TRAP(r6(U + k / 10), "L'intervalle est partagé en " + n + " parts : une graduation vaut " + dec(d) + "."), TRAP(U + k, "Une graduation ne vaut pas 1 : l'intervalle de " + U + " à " + (U + 1) + " est partagé.")],
guide: [GS("Une graduation vaut 1 : " + n + " = ?", d, M(dec(d)) + "."), GS(M(U + " + " + k + " \\cdot " + dec(d)) + " = ?", v, M(dec(v)) + ".")] }); },
);
VZ("p8droite", 3,
() => { const U = r6(R.int(1, 9) + R.int(1, 9) / 10), k = R.int(2, 9), v = r6(U + k / 100);
return QS("Sur une droite graduée, les graduations vont de " + M("0{,}01") + " en " + M("0{,}01") + ". Le point " + M("A") + " est " + M(k) + " graduations après " + M(dec(U)) + ". Quel nombre correspond au point " + M("A") + " ?", v,
M(dec(U) + " + " + k + " \\cdot 0{,}01 = " + dec(U) + " + 0{,}0" + k + " = " + dec(v)) + ".",
{ ctx: "v27-p8-cent", traps: [TRAP(r6(U + k / 10), "Une graduation vaut 0,01 (un centième), pas 0,1."), TRAP(r6(U + k), "Une graduation vaut 0,01, pas 1.")],
guide: [GS(k + " graduations de 0,01 : combien ?", k / 100, M("0{,}0" + k) + "."), GS(M(dec(U) + " + 0{,}0" + k) + " = ?", v, M(dec(v)) + ".")] }); },
() => { let st, A, i, v; do { [st, A] = R.pick([[50, 100 * R.int(2, 9)], [25, 100 * R.int(1, 9)], [500, 1000 * R.int(2, 9)]]); i = R.int(3, 6); v = A - i * st; } while (v <= 0);
return QS("Sur une droite graduée, les graduations vont de " + M(st) + " en " + M(st) + ". Le point " + M("B") + " est " + M(i) + " graduations avant le nombre " + M(nb(A)) + ". Quel nombre correspond au point " + M("B") + " ?", v,
"Avant, on recule : " + M(nb(A) + " - " + i + " \\cdot " + st + " = " + nb(A) + " - " + i * st + " = " + nb(v)) + ".",
{ ctx: "v27-p8-avant", traps: [TRAP(A + i * st, "« Avant » : on recule sur la droite, on soustrait."), TRAP(A - i, "Chaque graduation vaut " + st + ", pas 1.")],
guide: [GS(i + " graduations de " + st + " : combien ?", i * st, M(i * st) + "."), GS("On recule depuis " + nb(A) + " : ?", v, M(nb(v)) + ".")] }); },
);


VZ("p8calcadd", 1,
() => { let a, b; do { a = R.int(24, 69); b = R.int(15, 48); } while ((a % 10) + (b % 10) < 10 || a % 10 === 0 || b % 10 === 0); const v = a + b;
return QS("Dans un bus, il y a " + M(a) + " passagers. À l'arrêt, " + M(b) + " personnes montent et personne ne descend. Combien de passagers y a-t-il maintenant ?", v,
M(a + " + " + b + " = " + v) + " (dizaines : " + M((a - (a % 10)) + " + " + (b - (b % 10))) + ", unités : " + M((a % 10) + " + " + (b % 10)) + ").",
{ ctx: "v27-p8-bus", traps: [TRAP(Math.abs(a - b), "Des personnes montent : on ajoute."), TRAP(v - 10, "N'oublie pas la retenue des unités.")],
guide: [GS("Les dizaines : " + M((a - (a % 10)) + " + " + (b - (b % 10))) + " = ?", a - (a % 10) + b - (b % 10), M(a - (a % 10) + b - (b % 10)) + "."), GS("Avec les unités " + M((a % 10) + " + " + (b % 10)) + " : total ?", v, M(v) + ".")] }); },
);
VZ("p8calcadd", 2,
() => { const n = R.int(180, 420), r = R.int(65, n - 60); if (r % 10 === 0 || n % 10 === 0) return GEN.p8calcadd(2); const v = n - r;
return QS("Un livre compte " + M(n) + " pages. Léa en a déjà lu " + M(r) + ". Combien de pages lui reste-t-il à lire ?", v,
M(n + " - " + r + " = " + v) + ". Vérification : " + M(r + " + " + v + " = " + n) + ".",
{ ctx: "v27-p8-livre", traps: [TRAP(n + r, "Il reste des pages : on soustrait."), TRAP(v + 10, "Attention aux retenues de la soustraction.")],
guide: [GS("De " + r + " à la dizaine suivante, puis jusqu'à " + n + " : combien faut-il ajouter à " + r + " pour obtenir " + n + " ?", v, M(r + " + " + v + " = " + n) + ".")] }); },
);


VZ("f2trois", 3,
() => { let a, b, c, xs, k; do { a = R.nz(-3, 3); b = R.int(-6, 6); c = R.int(-8, 8); xs = pickN([-3, -2, -1, 1, 2, 3], 3).sort((x, y) => x - y); k = R.pick([4, -4, 5]); } while (Math.abs(a * k * k + b * k + c) > 150 || xs.includes(0));
const f = (x) => a * x * x + b * x + c, v = f(k);
return QS("Une parabole d'équation " + M("y = f(x)") + " passe par les points " + xs.map((x) => M("(" + x + " \\, ; " + f(x) + ")")).join(", ") + ". Calcule " + M("f(" + k + ")") + ".", v,
"On cherche " + M("f(x) = ax^2 + bx + c") + " : le système donne " + M("f(x) = " + poly([a, b, c])) + " ; " + M("f(" + k + ") = " + v) + ".",
{ ctx: "v27-f2-val", traps: [TRAP(-v, "Vérifie le signe de a.")],
guide: [GS("Écris " + M("f(x) = ax^2 + bx + c") + " et résous le système des trois points. Que vaut " + M("a") + " ?", a, M("a = " + a) + "."), GS("Que vaut " + M("b") + " ?", b, M("b = " + b) + "."), GS("Que vaut " + M("c") + " ?", c, M("c = " + c) + "."), GS(M("f(" + k + ")") + " = ?", v, M(v) + ".")] }); },
);


VZ("polyexpr", 2,
() => { let p, q, a, m, P, v; do { p = R.pick([-2, -1, 1, 2]); q = R.pick([-3, -1, 1, 3]); a = R.pick([2, -2, 3, -3, -1]); m = R.pick([3, -3, 4]); P = (m - p) ** 2 * (m - q); v = a * P; } while (p === q || [p, q].includes(m) || Math.abs(v) > 400 || P === 0);
return QS("Une fonction polynomiale de degré 3 a un zéro double en " + M(p) + " et un zéro simple en " + M(q) + ". Son graphe passe par le point " + M("(" + m + " \\, ; " + v + ")") + ". On écrit " + M("f(x) = a(x" + sg(-p) + ")^2(x" + sg(-q) + ")") + ". Que vaut " + M("a") + " ?", a,
M("f(" + m + ") = a \\cdot " + par(m - p) + "^2 \\cdot " + par(m - q) + " = " + P + "a") + " ; " + M(P + "a = " + v) + ", donc " + M("a = " + a) + ".",
{ ctx: "v27-poly2-pt", traps: [TRAP(-a, "Attention aux signes des facteurs."), TRAP(v / (m - p) / (m - q), "Le zéro double donne un facteur au carré : " + M(par(m - p) + "^2") + ".")],
guide: [GS(M(par(m - p) + "^2 \\cdot " + par(m - q)) + " = ?", P, M(P) + "."), GS(M(P + "a = " + v) + " : a = ?", a, M("a = " + a) + ".")] }); },
() => R.rand() < 0.5 ? GEN.polyexpr(2) : (() => { let p, q, a, m, v; do { p = R.pick([-2, -1, 1, 2]); q = R.pick([-3, -1, 1, 3]); a = R.pick([2, -2, 3, -1]); m = R.pick([3, -3, 0, 4]); v = a * (m - p) ** 2 * (m - q); } while (p === q || [p, q].includes(m) || Math.abs(v) < 2 || Math.abs(v) > 300 || [a, p, q].includes(v));
return QS("Une fonction polynomiale de degré 3 a un zéro double en " + M(p) + ", un zéro simple en " + M(q) + ", et son coefficient " + M("a") + " vaut " + M(a) + ". Calcule " + M("f(" + m + ")") + ".", v,
M("f(x) = " + a + "(x" + sg(-p) + ")^2(x" + sg(-q) + ")") + " ; " + M("f(" + m + ") = " + a + " \\cdot " + par(m - p) + "^2 \\cdot " + par(m - q) + " = " + v) + ".",
{ ctx: "v27-poly2-val", traps: [TRAP(a * (m - p) * (m - q), "Le zéro double donne un facteur au carré.")],
guide: [GS("Écris " + M("f(x) = " + a + "(x" + sg(-p) + ")^2(x" + sg(-q) + ")") + ". Que vaut " + M(par(m - p) + "^2") + " ?", (m - p) ** 2, M((m - p) ** 2) + "."), GS(M("f(" + m + ")") + " = ?", v, M(v) + ".")] }); })(),
);


VZ("homogrec", 2,
() => { const a = R.int(2, 5), b = R.nz(-6, 6), c = R.pick([2, 3]), d = R.nz(-6, 6); if (a * d === b * c) return GEN.homogrec(2); const ex = "((" + b + ")-(" + d + ")*x)/((" + c + ")*x-" + a + ")";
return QX("Soit " + M("f(x) = \\frac{" + lin(a, b) + "}{" + lin(c, d) + "}") + ". Donne l'expression de " + M("f^{-1}(x)") + " sous la forme d'une seule fraction.", ex,
M("y(" + lin(c, d) + ") = " + lin(a, b) + " \\iff x(" + c + "y - " + a + ") = " + b + sg(-d) + "y") + ", donc " + M("f^{-1}(x) = \\frac{" + poly([-d, b]) + "}{" + c + "x - " + a + "}") + ".",
{ form: "onefrac", ctx: "v27-hom2-c", guide: [GS("On pose y = f(x) et on regroupe les termes en x : " + M("x(" + c + "y - " + a + ") = " + b + sg(-d) + "y") + ". Coefficient de y à gauche, dans la parenthèse ?", c, M(c) + "."), { ask: "Expression de " + M("f^{-1}(x)") + " (une seule fraction) ?", spec: { kind: "expr", expr: ex, form: "onefrac" }, sol: M("f^{-1}(x) = \\frac{" + poly([-d, b]) + "}{" + c + "x - " + a + "}") + "." }] }); },
() => { const a = R.int(2, 6), b = R.nz(-6, 6), d = R.nz(-6, 6); if (a * d === b) return GEN.homogrec(2);
return QS("Soit " + M("f(x) = \\frac{" + lin(a, b) + "}{x" + sg(d) + "}") + ". Pour quelle valeur de " + M("x") + " l'expression de " + M("f^{-1}(x)") + " n'est-elle pas définie ?", a,
M("f^{-1}(x) = \\frac{" + poly([-d, b]) + "}{x - " + a + "}") + " n'est pas définie pour " + M("x = " + a) + " : c'est la valeur que " + M("f") + " n'atteint jamais (asymptote horizontale " + M("y = " + a) + ").",
{ ctx: "v27-hom2-interdit", shownOk: true, traps: [TRAP(-d, "C'est la valeur interdite de f. Celle de " + M("f^{-1}") + " est la valeur que f n'atteint jamais.")],
guide: [GS("Quand x devient très grand, " + M("f(x)") + " s'approche de quel nombre (quotient des coefficients de x) ?", a, M(a) + " : f n'atteint jamais cette valeur."), GS("C'est la valeur interdite de " + M("f^{-1}") + " : x = ?", a, M("x = " + a) + ".")] }); },
);
VZ("homogrec", 3,
() => { const a = R.pick([2, 3, 4]), b = R.pick([40, 60, 90, 120]), n = R.pick(divisors(b).filter((t) => t >= 5 && t <= 60)), k = r6(a + b / n);
return Object.assign(QS("Imprimer " + M("n") + " affiches coûte " + M(b) + " francs de mise en route, plus " + M(a) + " francs par affiche. Le coût moyen par affiche est " + M("C(n) = \\frac{" + a + "n + " + b + "}{n}") + ". Pour combien d'affiches le coût moyen vaut-il " + M(dec(k)) + " francs ?", n,
M("\\frac{" + a + "n + " + b + "}{n} = " + dec(k) + " \\iff " + a + "n + " + b + " = " + dec(k) + "n \\iff " + b + " = " + dec(r6(k - a)) + "n") + ", donc " + M("n = " + n) + ".",
{ ctx: "v27-hom3-affiches", traps: [TRAP(r6((a * k + b) / k), "Tu as calculé autre chose : on cherche n tel que " + M("C(n) = " + dec(k)) + ".")],
guide: [GS("On multiplie par n : " + M(a + "n + " + b + " = " + dec(k) + "n") + ". Combien vaut " + M(dec(k) + " - " + a) + " ?", r6(k - a), M(dec(r6(k - a))) + "."), GS(M(b + " = " + dec(r6(k - a)) + "n") + " : n = ?", n, M("n = " + n) + ".")] }), { co: [13, 14, 15] }); },
() => { const a = R.int(2, 5), b = R.nz(-6, 6), x0 = R.pick([-5, -4, -3, -2, 2, 3, 4, 5, 6]), d = 1 - x0, k = a * x0 + b; if (a * d === b || k === 0) return GEN.homogrec(3);
return QS("Soit " + M("f(x) = \\frac{" + lin(a, b) + "}{x" + sg(d) + "}") + ". Le point " + M("(" + k + " \\, ; m)") + " est sur le graphe de " + M("f^{-1}") + ". Que vaut " + M("m") + " ?", x0,
M("(" + k + " \\, ; m)") + " sur le graphe de " + M("f^{-1}") + " : " + M("m = f^{-1}(" + k + ")") + ", donc " + M("f(m) = " + k) + " : " + M(lin(a, b) + " = " + k + "(x" + sg(d) + ")") + " donne " + M("m = " + x0) + ".",
{ ctx: "v27-hom3-graphe", traps: [TRAP(r6((a * k + b) / (k + d)), "C'est " + M("f(" + k + ")") + ". Sur le graphe de " + M("f^{-1}") + ", m est le nombre dont l'image par f est " + k + ".")],
guide: [GS("m = " + M("f^{-1}(" + k + ")") + " : on résout " + M("f(x) = " + k) + ". " + M(lin(a, b) + " = " + k + "(x" + sg(d) + ")") + " : x = ?", x0, M("m = " + x0) + ".")] }); },
);


VZ("eqrat", 2,
() => { let p, b, x; do { p = R.nz(-6, 6); b = R.pick([-3, -2, 2, 3, 4]); x = (b * p) / (1 - b); } while (!Number.isInteger(x) || x === -p || x === 0 || Math.abs(x) < 2);
return Object.assign(QSet("Résous " + M("\\frac{x}{x" + sg(p) + "} = " + b) + ". (Réponds « aucune » s'il n'y a pas de solution.)", [x], "Domaine " + M("x \\ne " + -p) + " ; " + M("x = " + b + "(x" + sg(p) + ")") + ", " + M(poly([1 - b, 0]) + " = " + b * p) + ", donc " + M("x = " + x) + "."), { ctx: "v27-rat2-x", traps: [{ s: [-p], m: "C'est la valeur interdite : elle annule le dénominateur." }, { s: [-x], m: "Attention au signe en isolant x." }], guide: [GS("Valeur interdite (le dénominateur s'annule) ?", -p, M("x \\ne " + -p) + "."), GS("On multiplie par " + M("x" + sg(p)) + " : " + M("x = " + b + "(x" + sg(p) + ")") + ". x = ?", x, M("x = " + x) + "."), { ask: "Ensemble des solutions ? (sépare par « ; », ou « aucune »)", spec: { kind: "set", values: [x] }, sol: M("S = \\{" + x + "\\}") + "." }] });
},
() => { let a, b, c, x; do { a = R.int(2, 9); b = R.nz(-9, 9); c = R.nz(-5, 5); x = (a + b) / c; } while (!Number.isInteger(x) || x === 0 || Math.abs(x) < 2 || a + b === 0);
return Object.assign(QSet("Résous " + M("\\frac{" + a + "}{x} " + (b < 0 ? "-" : "+") + " \\frac{" + Math.abs(b) + "}{x} = " + c) + ".", [x], "Domaine " + M("x \\ne 0") + " ; même dénominateur : " + M("\\frac{" + (a + b) + "}{x} = " + c) + ", donc " + M("x = \\frac{" + (a + b) + "}{" + c + "} = " + x) + "."), { ctx: "v27-rat2-somme", traps: [{ s: [c / (a + b)], m: "On a inversé : " + M("\\frac{a}{x} = c") + " donne " + M("x = \\frac{a}{c}") + " (pas " + M("\\frac{c}{a}") + ")." }], guide: [GS("Même dénominateur x : numérateur " + M(a + (b < 0 ? " - " + -b : " + " + b)) + " = ?", a + b, M(a + b) + "."), GS(M("\\frac{" + (a + b) + "}{x} = " + c) + " : x = ?", x, M("x = " + x) + "."), { ask: "Ensemble des solutions ? (sépare par « ; », ou « aucune »)", spec: { kind: "set", values: [x] }, sol: M("S = \\{" + x + "\\}") + "." }] });
},
);
VZ("eqrat", 3,
() => { let r1, r2; do { r1 = R.nz(-6, 6); r2 = R.nz(-6, 6); } while (r1 >= r2 || r1 * r2 === 0 || r1 + r2 === 0);
return Object.assign(QSet("Résous " + M("x + \\frac{" + r1 * r2 + "}{x} = " + (r1 + r2)) + ". Sépare les solutions par « ; ».", [r1, r2], "Domaine " + M("x \\ne 0") + " ; on multiplie par " + M("x") + " : " + M(poly([1, -(r1 + r2), r1 * r2]) + " = 0") + ", soit " + M("(x" + sg(-r1) + ")(x" + sg(-r2) + ") = 0") + " : " + M("S = \\{" + r1 + " ; " + r2 + "\\}") + "."), { ctx: "v27-rat3-xx", traps: [{ s: [-r1, -r2], m: "Les nombres sont bons, pas les signes : " + M("x - a = 0") + " donne " + M("x = a") + ", et " + M("x + a = 0") + " donne " + M("x = -a") + "." }], guide: [GS("On multiplie par " + M("x") + " : " + M(poly([1, -(r1 + r2), r1 * r2]) + " = 0") + ". Plus petite solution ?", r1, M(r1) + "."), GS("Plus grande solution ?", r2, M(r2) + " (aucune n'est 0 : les deux sont acceptées)."), { ask: "Ensemble des solutions ? (sépare par « ; », ou « aucune »)", spec: { kind: "set", values: [r1, r2] }, sol: M("S = \\{" + r1 + " ; " + r2 + "\\}") + "." }] });
},
() => { let p, q, r1, r2, a; do { p = R.nz(-4, 4); q = R.nz(-5, 5); r1 = R.nz(-6, 6); r2 = p + q - r1; a = p * q - r1 * r2; } while (a === 0 || r1 === r2 || r1 === p || r2 === p);
return Object.assign(QSet("Résous " + M("\\frac{" + a + "}{x" + sg(-p) + "} = x" + sg(-q)) + ". Sépare les solutions par « ; ».", [r1, r2].sort((u, w) => u - w), "Domaine " + M("x \\ne " + p) + " ; " + M("(x" + sg(-p) + ")(x" + sg(-q) + ") = " + a) + ", " + M(poly([1, -(p + q), p * q - a]) + " = 0") + " : " + M("S = \\{" + Math.min(r1, r2) + " ; " + Math.max(r1, r2) + "\\}") + "."), { ctx: "v27-rat3-lin", traps: [{ s: [-r1, -r2], m: "Attention aux signes des solutions." }], guide: [GS("Valeur interdite ?", p, M("x \\ne " + p) + "."), GS("On multiplie par " + M("x" + sg(-p)) + " : " + M("(x" + sg(-p) + ")(x" + sg(-q) + ") = " + a) + ". On développe et on passe tout à gauche : " + M("x^2" + (p + q ? sg(-(p + q)) + "x" : "") + " + c = 0") + ". Que vaut c ?", p * q - a, M(poly([1, -(p + q), p * q - a]) + " = 0") + "."), GS("Plus petite solution ?", Math.min(r1, r2), M(Math.min(r1, r2)) + "."), GS("Plus grande solution ?", Math.max(r1, r2), M(Math.max(r1, r2)) + "."), { ask: "Ensemble des solutions ? (sépare par « ; », ou « aucune »)", spec: { kind: "set", values: [r1, r2].sort((u, w) => u - w) }, sol: M("S = \\{" + Math.min(r1, r2) + " ; " + Math.max(r1, r2) + "\\}") + "." }] });
},
);


VZ("decomp", 2,
() => { const a = R.int(2, 6), b = R.nz(-7, 7);
return QX("On écrit " + M("h(x) = \\frac{1}{(" + lin(a, b) + ")^2}") + " sous la forme " + M("h(x) = f(g(x))") + " avec " + M("g(x) = " + lin(a, b)) + ". Donne " + M("f(x)") + ".", "1/x^2",
"On remplace " + M(lin(a, b)) + " par " + M("x") + " : " + M("f(x) = \\frac{1}{x^2}") + ".", { ctx: "v27-dec2-f", guide: [{ ask: "On remplace " + M(lin(a, b)) + " par " + M("x") + " : " + M("f(x)") + " = ?", spec: { kind: "expr", expr: "1/x^2" }, sol: M("f(x) = \\frac{1}{x^2}") + "." }] }); },
() => { const c = R.int(2, 9);
return QX("On écrit " + M("h(x) = \\sqrt{x^2 + " + c + "}") + " sous la forme " + M("h(x) = f(g(x))") + " avec " + M("f(x) = \\sqrt{x}") + ". Donne " + M("g(x)") + ".", "x^2+" + c,
M("g(x) = x^2 + " + c) + " : c'est ce qui se trouve sous la racine.", { ctx: "v27-dec2-rac", guide: [{ ask: "Ce qui est sous la racine : " + M("g(x)") + " = ?", spec: { kind: "expr", expr: "x^2+" + c }, sol: M("g(x) = x^2 + " + c) + "." }] }); },
);
VZ("decomp", 3,
() => { const a = R.pick([2, 3, -2]), b = R.nz(-5, 5), c = R.nz(-6, 6);
return QX("On écrit " + M("h(x) = " + a + "(x" + sg(b) + ")^2" + sg(c)) + " sous la forme " + M("h(x) = f(g(x))") + " avec " + M("f(x) = " + poly([a, 0, c])) + ". Donne " + M("g(x)") + ".", "x+(" + b + ")",
M("f(g(x)) = " + a + "g(x)^2" + sg(c)) + " : il faut " + M("g(x) = x" + sg(b)) + ".", { ctx: "v27-dec3-g", guide: [{ ask: "Ce qui remplace x dans f : " + M("g(x)") + " = ?", spec: { kind: "expr", expr: "x+(" + b + ")" }, sol: M("g(x) = x" + sg(b)) + "." }] }); },
() => { const a = R.int(2, 5), b = R.nz(-6, 6), k = R.nz(-5, 5);
return QX("On écrit " + M("h(x) = (" + lin(a, b) + ")^2" + sg(k) + "(" + lin(a, b) + ")") + " sous la forme " + M("h(x) = f(g(x))") + " avec " + M("g(x) = " + lin(a, b)) + ". Donne " + M("f(x)") + ".", "x^2+(" + k + ")*x",
"On remplace " + M(lin(a, b)) + " par " + M("x") + " : " + M("f(x) = " + poly([1, k, 0])) + ".", { ctx: "v27-dec3-somme", guide: [{ ask: "On remplace " + M(lin(a, b)) + " par " + M("x") + " : " + M("f(x)") + " = ?", spec: { kind: "expr", expr: "x^2+(" + k + ")*x" }, sol: M("f(x) = " + poly([1, k, 0])) + "." }] }); },
);


VZ("bijection", 2,
() => { const h = R.pick([-5, -4, -3, -2, 2, 3, 4, 5]), k = R.pick([-6, -5, -3, -2, 2, 3, 4, 6]), askK = R.rand() < 0.5;
return QS("La fonction " + M("f(x) = " + poly([1, -2 * h, h * h + k])) + " est une bijection de " + M("]-\\infty \\, ; a]") + " vers " + M("[b \\, ; +\\infty[") + ", avec " + M("a") + " le plus grand possible. Que vaut " + M(askK ? "b" : "a") + " ?", askK ? k : h,
"Sommet : " + M("x = -\\frac{" + -2 * h + "}{2} = " + h) + ", " + M("f(" + h + ") = " + k) + ". Branche de gauche : " + M("a = " + h) + " et " + M("b = " + k) + ".",
{ ctx: "v27-bij2-gauche", traps: askK ? [TRAP(h, "C'est a, l'abscisse du sommet."), TRAP(h * h + k, "C'est " + M("f(0)") + ". b est la valeur au sommet.")] : [TRAP(-h, "Attention au signe : " + M("x = -\\frac{b}{2a}") + ".")],
guide: [GS("Abscisse du sommet " + M("-\\frac{b}{2a}") + " ?", h, M(h) + "."), GS(askK ? "b = f(" + h + ") ?" : "a = abscisse du sommet ?", askK ? k : h, M(askK ? k : h) + ".")] }); },
() => { const h = R.pick([-4, -3, -2, 2, 3, 4]), k = R.pick([-5, -3, -2, 2, 3, 5]), s = R.int(2, 4), v = k + s * s, x = h + s;
if ([h, k, v].includes(x) || Math.abs(x) < 2) return GEN.bijection(2);
return QS("La fonction " + M("f(x) = " + poly([1, -2 * h, h * h + k])) + " est une bijection de " + M("[" + h + " \\, ; +\\infty[") + " vers " + M("[" + k + " \\, ; +\\infty[") + ". Quel nombre " + M("x") + " de " + M("[" + h + " \\, ; +\\infty[") + " a pour image " + M(v) + " ?", x,
"Forme canonique : " + M("f(x) = (x" + sg(-h) + ")^2" + sg(k)) + ". " + M("(x" + sg(-h) + ")^2 = " + s * s) + ", et dans " + M("[" + h + " \\, ; +\\infty[") + " : " + M("x = " + x) + ".",
{ ctx: "v27-bij2-preimage", traps: [TRAP(h - s, "Cette valeur a aussi pour image " + v + ", mais elle n'est pas dans " + M("[" + h + " \\, ; +\\infty[") + ".")],
guide: [GS("Forme canonique : " + M("f(x) = (x" + sg(-h) + ")^2 + k") + ". Que vaut k ?", k, M(k) + "."), GS(M("(x" + sg(-h) + ")^2 = " + v + sg(-k)) + " = ?", s * s, M(s * s) + "."), GS("La solution dans " + M("[" + h + " \\, ; +\\infty[") + " ?", x, M("x = " + x) + ".")] }); },
);


VZ("rotation", 3,
() => { const x = R.nz(-5, 5), y = R.nz(-5, 5); if (x === y || x === -y) return GEN.rotation(3); const B = [y, -x];
return P2("Par la rotation de centre " + M("O(0 ; 0)") + " et d'angle " + M("90°") + " dans le sens des aiguilles d'une montre, quelle est l'image du point " + pt("A", x, y) + " ? Réponds « x ; y ».", B,
"Un quart de tour dans le sens des aiguilles d'une montre : " + M("(x ; y) \\to (y ; -x)") + ", donc " + M("A'(" + B[0] + " ; " + B[1] + ")") + ".",
{ ctx: "v27-rot-horaire", traps: [{ spec: { kind: "pair", values: [-y, x] }, m: "C'est le quart de tour dans l'autre sens (sens inverse des aiguilles d'une montre)." }],
guide: [GS("Sens des aiguilles d'une montre : " + M("(x ; y) \\to (y ; -x)") + ". Abscisse de l'image ?", y, M(y) + "."), GS("Ordonnée de l'image ?", -x, M(-x) + "."), { ask: "Image ? Réponds « x ; y ».", spec: { kind: "pair", values: B }, sol: M("A'(" + B[0] + " ; " + B[1] + ")") + "." }] }); },
() => { const C = [R.nz(-3, 3), R.nz(-3, 3)], A = [R.int(-5, 5), R.int(-5, 5)]; if (A[0] === C[0] && A[1] === C[1]) return GEN.rotation(3); const B = [2 * C[0] - A[0], 2 * C[1] - A[1]];
return P2("Par la rotation de centre " + pt("C", C[0], C[1]) + " et d'angle " + M("180°") + ", quelle est l'image du point " + pt("A", A[0], A[1]) + " ? Réponds « x ; y ».", B,
"Un demi-tour de centre " + M("C") + " : " + M("C") + " est le milieu de " + M("[AA']") + ", donc " + M("A'(2 \\cdot " + par(C[0]) + " - " + par(A[0]) + " ; 2 \\cdot " + par(C[1]) + " - " + par(A[1]) + ") = (" + B[0] + " ; " + B[1] + ")") + ".",
{ ctx: "v27-rot-demi", traps: [{ spec: { kind: "pair", values: [-A[0], -A[1]] }, m: "Le centre est C, pas l'origine O." }],
guide: [GS("C est le milieu de [AA']. Abscisse : " + M("2 \\cdot " + par(C[0]) + " - " + par(A[0])) + " = ?", B[0], M(B[0]) + "."), GS("Ordonnée : " + M("2 \\cdot " + par(C[1]) + " - " + par(A[1])) + " = ?", B[1], M(B[1]) + "."), { ask: "Image ? Réponds « x ; y ».", spec: { kind: "pair", values: B }, sol: M("A'(" + B[0] + " ; " + B[1] + ")") + "." }] }); },
);


VZ("relrep", 3,
() => { let a, b; do { a = R.int(10, 30); b = R.int(2, a - 4); } while ((a + b) % 2); const v = -(a + b) / 2;
return QS("Deux plongeurs sont aux altitudes " + M(-a) + " m et " + M(-b) + " m (sous la surface de l'eau). Un troisième se place exactement à mi-chemin entre eux. À quelle altitude se trouve-t-il (en m) ?", v,
"Écart : " + M(a - b) + " m ; la moitié : " + M((a - b) / 2) + " m ; " + M(-a + " + " + (a - b) / 2 + " = " + v) + " m.",
{ ctx: "v27-rel-plongeurs", traps: [TRAP((a + b) / 2, "Les plongeurs sont sous la surface : l'altitude est négative."), TRAP(-(a - b) / 2, "C'est la moitié de l'écart ; pars de " + (-a) + " et remonte de cette moitié.")],
guide: [GS("Écart entre les deux plongeurs (en m) ?", a - b, M(a - b) + " m."), GS("Moitié de l'écart ?", (a - b) / 2, M((a - b) / 2) + " m."), GS("Pars de " + M(-a) + " et remonte de " + (a - b) / 2 + " : ?", v, M(v) + " m.")] }); },
() => { let a, b; do { a = R.int(4, 15); b = R.int(2, 15); } while ((a + b) % 3); const t = (a + b) / 3, v = -a + t;
if (v === 0 || Math.abs(v) === 1) return GEN.relrep(3);
return QS("On partage le segment allant de " + M(-a) + " à " + M(b) + " sur la droite graduée en trois parts égales. Quelle est l'abscisse du point de partage le plus proche de " + M(-a) + " ?", v,
"Longueur " + M(a + " + " + b + " = " + (a + b)) + " ; un tiers : " + M(t) + " ; " + M(-a + " + " + t + " = " + v) + ".",
{ ctx: "v27-rel-tiers", traps: [TRAP(-a + 2 * t, "C'est le point de partage le plus proche de " + b + "."), TRAP(t, "C'est la longueur d'une part ; pars de " + (-a) + ".")],
guide: [GS("Longueur du segment ?", a + b, M(a + b) + "."), GS("Un tiers ?", t, M(t) + "."), GS("Pars de " + M(-a) + " et avance d'un tiers : ?", v, M(v) + ".")] }); },
);


VZ("log", 3,
() => { const [b, n, B] = R.pick([[4, 8, 2], [8, 4, 2], [9, 27, 3], [27, 9, 3], [4, 32, 2], [8, 16, 2], [25, 125, 5]]), eb = Math.round(Math.log(b) / Math.log(B)), en = Math.round(Math.log(n) / Math.log(B)), k = en / eb;
return Object.assign(QS("Calcule sans calculatrice : " + M("\\log_{" + b + "} " + n) + ". (Fraction acceptée.)", k,
"On écrit les deux nombres comme puissances de " + M(B) + " : " + M(b + " = " + B + "^{" + eb + "}") + " et " + M(n + " = " + B + "^{" + en + "}") + ". On cherche " + M("x") + " tel que " + M(B + "^{" + eb + "x} = " + B + "^{" + en + "}") + " : " + M(eb + "x = " + en) + ", donc " + M("\\log_{" + b + "} " + n + " = " + frac(en, eb)) + ".",
{ ctx: "v27-log-base", traps: [TRAP(r6(n / b), "Le logarithme n'est pas un quotient : cherche x tel que " + M(b + "^x = " + n) + "."), TRAP(eb / en, "C'est l'inverse : " + M(b + "^x = " + n) + " donne " + M(eb + "x = " + en) + ".")],
guide: [GS(M(b + " = " + B + "^{?}") + " : exposant ?", eb, M(b + " = " + B + "^{" + eb + "}") + "."), GS(M(n + " = " + B + "^{?}") + " : exposant ?", en, M(n + " = " + B + "^{" + en + "}") + "."), GS(M(eb + "x = " + en) + " : x = ? (fraction acceptée)", k, M(frac(en, eb)) + ".")] }), { co: [13, 14, 15] }); },
() => { const [a, c] = R.pick([[5, 4], [2, 25], [4, 25], [5, 40], [20, 25], [50, 4]]), v = Math.round(Math.log10(a * a * c));
if (Math.abs(10 ** v - a * a * c) > 1e-9) return GEN.log(3);
return Object.assign(QS("Calcule sans calculatrice : " + M("2\\log " + a + " + \\log " + c) + ".", v,
M("2\\log " + a + " = \\log " + a * a) + ", puis " + M("\\log " + a * a + " + \\log " + c + " = \\log " + a * a * c + " = " + v) + ".",
{ ctx: "v27-log-puiss", traps: [TRAP(Math.log10(2 * a * c), "2 log a = log(a²), pas log(2a).")],
guide: [GS(M("2\\log " + a + " = \\log ?"), a * a, M(a + "^2 = " + a * a) + "."), GS("Somme de log = log du produit : " + M(a * a + " \\cdot " + c) + " = ?", a * a * c, M(a * a * c) + "."), GS(M("\\log " + a * a * c) + " = ?", v, M(v) + ".")] }), { co: [13, 14, 15] }); },
);


VZ("cercletan", 2,
() => { const a = R.nz(-6, 6), b = R.int(-5, 5), ax = R.rand() < 0.5, v = Math.abs(ax ? a : b);
if (v < 2 || (ax ? b : a) === v) return GEN.cercletan(2);
return QS("Le cercle de centre " + M("C(" + a + " \\, ; " + b + ")") + " est tangent à l'axe des " + (ax ? "ordonnées" : "abscisses") + ". Quel est son rayon ?", v,
"Le rayon est la distance du centre à l'axe des " + (ax ? "ordonnées : " + M("|" + a + "| = " + v) : "abscisses : " + M("|" + b + "| = " + v)) + ".",
{ ctx: "v27-cer2-axe", shownOk: true, traps: [TRAP(Math.abs(ax ? b : a), ax ? "Distance à l'axe des ordonnées (vertical) : c'est l'abscisse qui compte." : "Distance à l'axe des abscisses (horizontal) : c'est l'ordonnée qui compte."), TRAP(Math.hypot(a, b), "C'est la distance du centre à l'origine, pas à l'axe.")],
guide: [GS("Distance du centre à l'axe des " + (ax ? "ordonnées (|abscisse|)" : "abscisses (|ordonnée|)") + " ?", v, M(v) + " : c'est le rayon.")] }); },
() => { const [p, q, d] = R.pick([[6, 8, 10], [8, 6, 10], [5, 12, 13], [9, 12, 15], [12, 9, 15]]), C1 = [R.int(-4, 2), R.int(-4, 2)], C2 = [C1[0] + p * R.sign(), C1[1] + q * R.sign()], r1 = R.int(2, d - 3), v = d - r1;
if (v === r1) return GEN.cercletan(2);
return QS("Deux cercles sont tangents extérieurement. Le premier a pour centre " + M("A(" + C1[0] + " \\, ; " + C1[1] + ")") + " et pour rayon " + M(r1) + ", le second a pour centre " + M("B(" + C2[0] + " \\, ; " + C2[1] + ")") + ". Quel est le rayon du second cercle ?", v,
"Tangents extérieurement : " + M("AB = r_1 + r_2") + ". " + M("AB = \\sqrt{" + p * p + " + " + q * q + "} = " + d) + ", donc " + M("r_2 = " + d + " - " + r1 + " = " + v) + ".",
{ ctx: "v27-cer2-deux", traps: [TRAP(d, "C'est la distance des centres : elle vaut la somme des deux rayons."), TRAP(d + r1, "Tangents extérieurement : AB = r₁ + r₂, donc r₂ = AB − r₁.")],
guide: [GS("Distance des centres " + M("AB") + " ?", d, M("\\sqrt{" + p * p + " + " + q * q + "} = " + d) + "."), GS(M("r_2 = AB - r_1") + " = ?", v, M(d + " - " + r1 + " = " + v) + ".")] }); },
);


VZ("trigrel", 2,
() => R.rand() < 0.5 ? GEN.trigrel(2) : (() => { const [o, a, h] = R.pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17]]);
return QS("Dans un triangle rectangle, un angle aigu " + M("\\alpha") + " vérifie " + M("\\cos\\alpha = \\frac{" + a + "}{" + h + "}") + ". Calcule " + M("\\tan\\alpha") + " (fraction acceptée).", o / a,
"Côté adjacent " + M(a) + ", hypoténuse " + M(h) + " : côté opposé " + M("\\sqrt{" + h * h + " - " + a * a + "} = " + o) + ". " + M("\\tan\\alpha = \\frac{" + o + "}{" + a + "}") + ".",
{ ctx: "v27-trig-tri", traps: [TRAP(a / o, "La tangente est opposé : adjacent, pas l'inverse."), TRAP(o / h, "C'est le sinus.")],
guide: [GS("Côté opposé " + M("\\sqrt{" + h + "^2 - " + a + "^2}") + " = ?", o, M(o) + "."), GS(M("\\tan\\alpha") + " = opposé : adjacent ? (fraction acceptée)", o / a, M("\\frac{" + o + "}{" + a + "}") + ".")] }); })(),
() => R.rand() < 0.5 ? GEN.trigrel(2) : (() => { const [o, a, h] = R.pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17]]);
return Object.assign(QS("L'angle " + M("\\alpha") + " est obtus (entre " + M("90°") + " et " + M("180°") + ") et " + M("\\sin\\alpha = \\frac{" + o + "}{" + h + "}") + ". Calcule " + M("\\cos\\alpha") + " (fraction acceptée).", -a / h,
M("\\cos^2\\alpha = 1 - \\frac{" + o * o + "}{" + h * h + "} = \\frac{" + a * a + "}{" + h * h + "}") + " ; l'angle est obtus, donc le cosinus est négatif : " + M("\\cos\\alpha = -\\frac{" + a + "}{" + h + "}") + ".",
{ ctx: "v27-trig-obtus", traps: [TRAP(a / h, "L'angle est obtus : son cosinus est négatif.")],
guide: [GS(M("\\cos^2\\alpha = 1 - \\sin^2\\alpha") + " = ? (fraction)", (a * a) / (h * h), M("\\frac{" + a * a + "}{" + h * h + "}") + "."), GS("Angle obtus : le cosinus est négatif. " + M("\\cos\\alpha") + " = ?", -a / h, M("-\\frac{" + a + "}{" + h + "}") + ".")] }), { co: [13, 14, 15] }); })(),
);
})();


