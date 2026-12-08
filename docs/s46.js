





const FR3E = {};
(function (S) {
const { pk, nz, rnd, g2, den, N, NP, F, FS, sg, X, co, lin, linE, QN, QR, QX, QS, QSet, QP, GR, GX, GP, TR, TX, TS, P, reg } = FRX;
const deg = (r) => (r * 180) / Math.PI, rad = (d) => (d * Math.PI) / 180;
const cm = (v) => M(N(v) + "\\ \\text{cm}"), m_ = (v) => M(N(v) + "\\ \\text{m}");
const EUR = (v) => M(N(v) + "\\ \\text{€}");


const LF = {
1: [
() => { const a = pk([1.5, 2.5, 3, 4, -2, -3, 0.4, 0.6, 1.2]), x = pk([2, 4, 5, 6, 8, 10]), y = rnd(a * x);
return QN("La fonction linéaire " + M("f") + " vérifie " + M("f(" + x + ") = " + N(y)) + ". Quel est son coefficient " + M("a") + " (" + M("f(x) = ax") + ") ?", a,
M("f(x) = ax") + " et " + M("f(" + x + ") = " + N(y)) + " : " + M(x + "a = " + N(y)) + ", donc " + M("a = \\frac{" + N(y) + "}{" + x + "} = " + N(a)) + ".",
{ ctx: "coef", guide: [GX("Écris " + M("f(" + x + ")") + " avec la lettre " + M("a") + ".", x + "*a", M(x + "a") + "."), GR(M("a") + " ?", a, M(N(a)) + ".")],
traps: [TR(rnd(y * x), "On divise l'image par " + x + ", on ne multiplie pas."), TR(rnd(x / y, 6), "a = f(x) ÷ x : l'image au numérateur."), TR(rnd(y - x), "Une fonction linéaire multiplie : a = f(x) ÷ x.")] }); },
() => { const a = pk([1.2, 0.8, 1.5, 2.5, -1.5, 0.25, 0.75, -0.4]), x = pk([12, 20, 24, 30, 35, 40, -8, -16]), v = rnd(a * x);
return QN("Soit la fonction linéaire " + M("f : x \\mapsto " + N(a) + "x") + ". Calcule l'image de " + M(N(x)) + ".", v,
M("f(" + N(x) + ") = " + N(a) + X + NP(x) + " = " + N(v)) + ".",
{ ctx: "image", guide: [GR(M("f(" + N(x) + ") = " + N(a) + X + NP(x)) + " = ?", v, M(N(v)) + ".")],
traps: [TR(rnd(x / a, 6), "L'image : on multiplie par " + N(a).replace("{,}", ",") + "."), TR(rnd(a + x), "f(x) = ax est un produit.")] }); },
() => { const a = pk([0.8, 1.25, 1.5, 2.5, 0.6, 4, -3, 0.75]), x = pk([12, 20, 24, 30, 40, 48, 60]), y = rnd(a * x);
return QN("Soit la fonction linéaire " + M("f(x) = " + N(a) + "x") + ". Quel est l'antécédent de " + M(N(y)) + " par " + M("f") + " ?", x,
"On résout " + M(N(a) + "x = " + N(y)) + " : " + M("x = \\frac{" + N(y) + "}{" + N(a) + "} = " + N(x)) + ".",
{ ctx: "antecedent", guide: [GX("Quelle équation faut-il résoudre ? Écris son membre de gauche.", a + "*x", M(N(a) + "x = " + N(y)) + "."), GR(M("x") + " ?", x, M(N(x)) + ".")],
traps: [TR(rnd(a * y), "C'est l'image de " + N(y).replace("{,}", ",") + " : on cherche le nombre qui a pour image " + N(y).replace("{,}", ",") + "."), TR(rnd(a / y, 6), "x = " + N(y).replace("{,}", ",") + " ÷ " + N(a).replace("{,}", ",") + ".")] }); },
],
2: [
() => { const t = pk([5, 12, 15, 18, 20, 25, 30, 35, 40]), up = R.rand() < 0.5, k = rnd(up ? 1 + t / 100 : 1 - t / 100), x = pk([40, 60, 80, 120, 150, 250]), v = rnd(k * x);
const c = pk([["Un prix", "€", "soldes"], ["Une facture d'électricité", "€", "facture"], ["La population d'un village", "habitants", "population"]]);
return QN(c[0] + " " + (up ? "augmente" : "baisse") + " de " + M(t + "\\,\\%") + ". On note " + M("f(x)") + " la nouvelle valeur quand la valeur de départ est " + M("x") + " ; la fonction " + M("f") + " est linéaire. Quel est son coefficient ?", k,
(up ? "Augmenter" : "Baisser") + " de " + M(t + "\\,\\%") + ", c'est multiplier par " + M("1 " + (up ? "+" : "-") + " \\frac{" + t + "}{100} = " + N(k)) + " : " + M("f(x) = " + N(k) + "x") + ". Par exemple " + M("f(" + x + ") = " + N(v)) + ".",
{ ctx: "pourcentage-" + c[2], guide: [GR(M(t + "\\,\\%") + " en écriture décimale ?", t / 100, M(N(t / 100)) + "."), GR("Coefficient ?", k, M(N(k)) + ".")],
traps: [TR(rnd(t / 100), "C'est la variation seule : on garde aussi la valeur de départ (1 " + (up ? "+" : "−") + " …)."), TR(rnd(up ? 1 - t / 100 : 1 + t / 100), up ? "Une hausse : 1 + t/100." : "Une baisse : 1 − t/100."), TR(t, "Le coefficient est un nombre décimal, pas un pourcentage.")] }); },
() => { const a = nz(-4, 4) * pk([1, 0.5, 1.5]), xA = pk([2, 4, 6, -2, -4]), yA = rnd(a * xA), x = pk([5, 7, 9, 10, -3, -5]), v = rnd(a * x); if (!a || x === xA) return null;
return QN("La droite qui représente la fonction linéaire " + M("f") + " passe par le point " + M("A(" + N(xA) + " \\,;\\, " + N(yA) + ")") + ". Calcule " + M("f(" + N(x) + ")") + ".", v,
"La droite passe par l'origine et par " + M("A") + " : " + M("a = \\frac{" + N(yA) + "}{" + N(xA) + "} = " + N(a)) + ", puis " + M("f(" + N(x) + ") = " + N(a) + X + NP(x) + " = " + N(v)) + ".",
{ ctx: "point", guide: [GR("Coefficient " + M("a") + " ?", a, M(N(a)) + "."), GR(M("f(" + N(x) + ")") + " ?", v, M(N(v)) + ".")],
traps: [TR(rnd((xA / yA) * x, 6), "a = ordonnée ÷ abscisse de A."), TR(rnd(yA + x - xA), "Une fonction linéaire est proportionnelle : on multiplie, on n'ajoute pas.")] }); },
() => { const c = pk([["Le prix du fromage à la coupe est proportionnel à sa masse", "kg", "€", "fromage"], ["La distance parcourue par un TGV à vitesse constante est proportionnelle à la durée", "h", "km", "tgv"], ["La masse d'un câble est proportionnelle à sa longueur", "m", "kg", "cable"]]);
const a = pk({ fromage: [18, 24, 32], tgv: [240, 280, 320], cable: [2.5, 4.5, 12] }[c[3]]) , x1 = pk([0.5, 1.5, 2.5, 0.75]), x2 = pk([1.25, 3.5, 4, 0.4]), y1 = rnd(a * x1), v = rnd(a * x2); if (x1 === x2) return null;
return QN(c[0] + " : " + M(N(x1) + "\\ \\text{" + c[1] + "}") + " correspondent à " + M(N(y1) + "\\ \\text{" + c[2] + "}") + ". Avec la fonction linéaire " + M("f(x) = ax") + ", calcule ce qui correspond à " + M(N(x2) + "\\ \\text{" + c[1] + "}") + ".", v,
M("a = \\frac{" + N(y1) + "}{" + N(x1) + "} = " + N(a)) + " (en " + c[2] + " par " + c[1] + ") et " + M("f(" + N(x2) + ") = " + N(a) + X + N(x2) + " = " + N(v)) + " " + c[2] + ".",
{ ctx: "contexte-" + c[3], guide: [GR("Coefficient " + M("a") + " ?", a, M(N(a)) + "."), GR(M("f(" + N(x2) + ")") + " ?", v, M(N(v)) + ".")],
traps: [TR(rnd(y1 * x2), "On passe d'abord par 1 " + c[1] + " : a = " + N(y1).replace("{,}", ",") + " ÷ " + N(x1).replace("{,}", ",") + "."), TR(rnd(y1 + x2 - x1), "C'est proportionnel : on multiplie par a.")] }); },
],
3: [
() => { const a = nz(-5, 6) * pk([1, 1.5]), p = R.int(2, 5), q = R.int(3, 7), r = R.int(6, 11), s = rnd(a * (p + q)); if (!a || p === q) return null;
return QN("Pour une fonction linéaire " + M("f") + ", on sait que " + M("f(" + p + ") + f(" + q + ") = " + N(s)) + ". Calcule " + M("f(" + r + ")") + ".", rnd(a * r),
M("f(" + p + ") + f(" + q + ") = " + p + "a + " + q + "a = " + (p + q) + "a = " + N(s)) + " : " + M("a = " + N(a)) + ". Donc " + M("f(" + r + ") = " + N(rnd(a * r))) + ". (Ou : " + M("f(" + p + ") + f(" + q + ") = f(" + (p + q) + ")") + ", propriété de linéarité.)",
{ ctx: "somme-images", guide: [GR(M("f(" + p + ") + f(" + q + ")") + " = combien de fois " + M("a") + " ?", p + q, M(p + q) + "."), GR(M("a") + " ?", a, M(N(a)) + "."), GR(M("f(" + r + ")") + " ?", rnd(a * r), M(N(rnd(a * r))) + ".")],
traps: [TR(rnd((s / 2 / p) * r, 6), "f(" + p + ") et f(" + q + ") ne sont pas égales : écris-les avec a."), TR(rnd(s / (p + q)), "C'est a ; il reste à calculer f(" + r + ").")] }); },
() => { const t1 = pk([10, 20, 25, 30, 50]), t2 = pk([10, 20, 25, 40]), up1 = R.rand() < 0.6, up2 = R.rand() < 0.4, k = rnd((1 + (up1 ? 1 : -1) * t1 / 100) * (1 + (up2 ? 1 : -1) * t2 / 100));
if (Math.abs(k - 1) < 1e-9) return null;
return QN("Un article " + (up1 ? "augmente" : "baisse") + " de " + M(t1 + "\\,\\%") + ", puis " + (up2 ? "augmente" : "baisse") + " de " + M(t2 + "\\,\\%") + ". Le prix final est " + M("f(x) = kx") + " où " + M("x") + " est le prix de départ. Que vaut " + M("k") + " ?", k,
"On compose deux fonctions linéaires : " + M("k = " + N(rnd(1 + (up1 ? 1 : -1) * t1 / 100)) + X + N(rnd(1 + (up2 ? 1 : -1) * t2 / 100)) + " = " + N(k)) + " (évolution globale de " + M(N(rnd((k - 1) * 100)) + "\\,\\%") + ").",
{ ctx: "composition", guide: [GR("Premier coefficient ?", rnd(1 + (up1 ? 1 : -1) * t1 / 100), M(N(rnd(1 + (up1 ? 1 : -1) * t1 / 100))) + "."), GR("Second coefficient ?", rnd(1 + (up2 ? 1 : -1) * t2 / 100), M(N(rnd(1 + (up2 ? 1 : -1) * t2 / 100))) + "."), GR(M("k") + " ?", k, M(N(k)) + ".")],
traps: [TR(rnd(1 + ((up1 ? 1 : -1) * t1 + (up2 ? 1 : -1) * t2) / 100), "Les pourcentages ne s'ajoutent pas : on multiplie les coefficients."), TR(rnd(((up1 ? 1 : -1) * t1 / 100) * ((up2 ? 1 : -1) * t2 / 100)), "On multiplie les coefficients 1 ± t/100, pas les taux.")] }); },
() => { const a = pk([1.5, 2, 2.5, 3, 0.5]), b = pk([2, 3, 4]) * pk([1, -1]), c = pk([4, 6, 8, 10, 12, -6]), x = rnd(c / (a - b), 6); if (a === b || !Number.isInteger(x * 2)) return null;
return QN("Soit la fonction linéaire " + M("f(x) = " + N(a) + "x") + " et la fonction affine " + M("g(x) = " + lin(b, c)) + ". Pour quelle valeur de " + M("x") + " a-t-on " + M("f(x) = g(x)") + " ?", x,
M(N(a) + "x = " + lin(b, c)) + " : " + M(N(rnd(a - b)) + "x = " + N(c)) + ", " + M("x = " + N(x)) + ". Les deux droites se coupent au point d'abscisse " + M(N(x)) + ".",
{ ctx: "intersection", guide: [GX("Après avoir regroupé les " + M("x") + " à gauche : " + M("(\\dots)x = " + N(c)) + ". Que vaut le coefficient ?", String(rnd(a - b)), M(N(rnd(a - b))) + "."), GR(M("x") + " ?", x, M(N(x)) + ".")],
traps: [TR(rnd(c / (a + b), 6), "En passant " + N(b).replace("{,}", ",") + "x à gauche, on change son signe."), TR(rnd(-c / (a - b), 6), "Attention au signe de " + c + ".")] }); },
],
};


const CS = {
1: [
() => { const h = pk([5, 6, 7, 8, 9, 10, 12, 15]), a = R.int(20, 70), v = h * Math.cos(rad(a));
return QR("Le triangle " + M("ABC") + " est rectangle en " + M("B") + ", avec " + M("AC = " + h) + " cm et " + M("\\widehat{BAC} = " + a + "°") + ". Calcule " + M("AB") + " (au dixième de cm).", v, 0.1,
M("[AB]") + " est le côté adjacent à " + M("\\widehat{A}") + " et " + M("[AC]") + " l'hypoténuse : " + M("\\cos \\widehat{A} = \\frac{AB}{AC}") + ", donc " + M("AB = " + h + X + "\\cos " + a + "° \\approx " + N(rnd(v, 1))) + " cm.",
{ ctx: "adjacent", guide: [GR("Valeur approchée de " + M("\\cos " + a + "°") + " (au millième) ?", Math.cos(rad(a)), M("\\approx " + N(rnd(Math.cos(rad(a)), 3))) + ".", 0.001), GR(M("AB") + " ?", v, M("\\approx " + N(rnd(v, 1))) + " cm.", 0.1)],
traps: [TR(rnd(h / Math.cos(rad(a)), 1), "AB = AC × cos A : on multiplie (AC est l'hypoténuse)."), TR(rnd(h * Math.sin(rad(a)), 1), "Le cosinus utilise le côté adjacent, pas l'opposé.")] }); },
() => { const adj = pk([4, 5, 6, 7, 8, 9, 12]), a = R.int(25, 65), v = adj / Math.cos(rad(a));
return QR("Le triangle " + M("EFG") + " est rectangle en " + M("F") + ", avec " + M("EF = " + adj) + " cm et " + M("\\widehat{FEG} = " + a + "°") + ". Calcule l'hypoténuse " + M("EG") + " (au dixième de cm).", v, 0.1,
M("\\cos \\widehat{E} = \\frac{EF}{EG}") + ", donc " + M("EG = \\frac{EF}{\\cos " + a + "°} = \\frac{" + adj + "}{\\cos " + a + "°} \\approx " + N(rnd(v, 1))) + " cm.",
{ ctx: "hypotenuse", guide: [GX("Écris " + M("\\cos \\widehat{E}") + " comme un quotient de longueurs : numérateur ? (tape EF ou EG)", "EF", M("\\frac{EF}{EG}") + " : adjacent sur hypoténuse."), GR(M("EG") + " ?", v, M("\\approx " + N(rnd(v, 1))) + " cm.", 0.1)],
traps: [TR(rnd(adj * Math.cos(rad(a)), 1), "L'hypoténuse est le plus grand côté : on divise par cos A."), TR(rnd(adj / Math.sin(rad(a)), 1), "Cosinus, pas sinus.")] }); },
() => { const [p, q] = pk([[3, 5], [4, 5], [5, 13], [12, 13], [8, 17], [15, 17], [7, 25], [6, 10]]), v = p / q;
return QN("Le triangle " + M("RST") + " est rectangle en " + M("S") + ", avec " + M("RS = " + p) + " cm et " + M("RT = " + q) + " cm. Donne la valeur exacte de " + M("\\cos \\widehat{SRT}") + " (fraction ou décimal).", v,
M("[RS]") + " est adjacent à l'angle " + M("\\widehat{R}") + " et " + M("[RT]") + " est l'hypoténuse : " + M("\\cos \\widehat{R} = \\frac{RS}{RT} = \\frac{" + p + "}{" + q + "}" + (FS(v).includes("/") && FS(v) !== p + "/" + q ? " = " + F(v) : "")) + ".",
{ ctx: "rapport", guide: [GR("Longueur de l'hypoténuse ?", q, M("RT = " + q) + " (en face de l'angle droit)."), GR(M("\\cos \\widehat{SRT}") + " ?", v, M(F(v)) + ".")],
traps: [TR(q / p, "Cosinus = adjacent ÷ hypoténuse : il est inférieur à 1."), TR(rnd(Math.sqrt(q * q - p * p) / q), "C'est le côté adjacent RS qui compte, pas ST.")] }); },
],
2: [
() => { const [adj, h] = pk([[4, 7], [5, 8], [6, 9], [3, 8], [7, 10], [9, 12], [5, 11]]), v = deg(Math.acos(adj / h));
return QR("Le triangle " + M("KLM") + " est rectangle en " + M("L") + ", avec " + M("KL = " + adj) + " cm et " + M("KM = " + h) + " cm. Calcule " + M("\\widehat{LKM}") + " (au degré près).", v, 1,
M("\\cos \\widehat{K} = \\frac{KL}{KM} = \\frac{" + adj + "}{" + h + "}") + " ; à la calculatrice, " + M("\\widehat{K} = \\arccos\\left(\\frac{" + adj + "}{" + h + "}\\right) \\approx " + Math.round(v) + "°") + ".",
{ ctx: "angle", guide: [GR(M("\\cos \\widehat{K}") + " (au millième) ?", adj / h, M("\\frac{" + adj + "}{" + h + "} \\approx " + N(rnd(adj / h, 3))) + ".", 0.001), GR("Angle (touche arccos ou cos⁻¹) ?", v, M("\\approx " + Math.round(v) + "°") + ".", 1)],
traps: [TR(Math.round(deg(Math.asin(adj / h))), "C'est l'arcsinus : avec l'adjacent et l'hypoténuse, on utilise arccos."), TR(Math.round(90 - v), "C'est l'autre angle aigu.")] }); },
() => { const L = pk([3, 4, 4.5, 5, 6]), a = R.int(60, 80), v = L * Math.cos(rad(a));
return QR("Une échelle de " + m_(L) + " est appuyée contre un mur vertical. Elle fait un angle de " + M(a + "°") + " avec le sol horizontal. À quelle distance du mur se trouve son pied (au centimètre près, en m) ?", v, 0.01,
"Le mur, le sol et l'échelle forment un triangle rectangle ; l'échelle est l'hypoténuse et la distance au mur est adjacente à l'angle au sol : " + M("d = " + N(L) + X + "\\cos " + a + "° \\approx " + N(rnd(v, 2))) + " m.",
{ ctx: "echelle", guide: [GR("Longueur de l'hypoténuse (en m) ?", L, m_(L) + " : l'échelle."), GR("Distance (au cm) ?", v, M("\\approx " + N(rnd(v, 2))) + " m.", 0.01)],
traps: [TR(rnd(L * Math.sin(rad(a)), 2), "C'est la hauteur atteinte sur le mur : la distance au mur est adjacente à l'angle au sol."), TR(rnd(L / Math.cos(rad(a)), 2), "L'échelle est l'hypoténuse : on multiplie par cos.")] }); },
() => { const c = pk([["Un toboggan aquatique", "toboggan"], ["Une rampe d'accès pour fauteuil roulant", "rampe"], ["Un tapis roulant de gare", "tapis"]]), d = pk([6, 8, 10, 12, 15]), a = pk([5, 8, 10, 12, 15, 20]), v = d / Math.cos(rad(a));
return QR(c[0] + " couvre une distance horizontale de " + m_(d) + " et fait un angle de " + M(a + "°") + " avec l'horizontale. Quelle est sa longueur (au centimètre près, en m) ?", v, 0.01,
"La longueur est l'hypoténuse, la distance horizontale le côté adjacent : " + M("L = \\frac{" + d + "}{\\cos " + a + "°} \\approx " + N(rnd(v, 2))) + " m.",
{ ctx: c[1], guide: [GR(M("\\cos " + a + "°") + " (au millième) ?", Math.cos(rad(a)), M("\\approx " + N(rnd(Math.cos(rad(a)), 3))) + ".", 0.001), GR("Longueur (au cm) ?", v, M("\\approx " + N(rnd(v, 2))) + " m.", 0.01)],
traps: [TR(rnd(d * Math.cos(rad(a)), 2), "La longueur est plus grande que la distance horizontale : on divise par cos."), TR(d, "La pente allonge la longueur.")] }); },
],
3: [
() => { const h = pk([10, 12, 13, 15, 17, 20]), a = R.int(30, 60), adj = h * Math.cos(rad(a)), opp = Math.sqrt(h * h - adj * adj);
return QR("Le triangle " + M("ABC") + " est rectangle en " + M("C") + ", avec " + M("AB = " + h) + " cm et " + M("\\widehat{BAC} = " + a + "°") + ". Calcule " + M("AC") + " avec le cosinus, puis " + M("BC") + " avec le théorème de Pythagore. Donne " + M("BC") + " au dixième de cm.", opp, 0.1,
M("AC = " + h + X + "\\cos " + a + "° \\approx " + N(rnd(adj, 2))) + " cm ; " + M("BC = \\sqrt{AB^2 - AC^2} \\approx " + N(rnd(opp, 1))) + " cm.",
{ ctx: "deux-etapes", guide: [GR(M("AC") + " (au centième) ?", adj, M("\\approx " + N(rnd(adj, 2))) + " cm.", 0.01), GR(M("BC") + " (au dixième) ?", opp, M("\\approx " + N(rnd(opp, 1))) + " cm.", 0.1)],
traps: [TR(rnd(adj, 1), "C'est AC ; on demande BC (Pythagore ensuite)."), TR(rnd(Math.sqrt(h * h + adj * adj), 1), "AB est l'hypoténuse : BC² = AB² − AC².")] }); },
() => { const b = pk([6, 8, 10, 12]), s = pk([5, 6, 7, 8, 9, 10]).valueOf(), side = Math.max(s, b / 2 + 1), v = deg(Math.acos(b / 2 / side));
return QR("Le triangle " + M("ABC") + " est isocèle en " + M("A") + ", avec " + M("AB = AC = " + side) + " cm et " + M("BC = " + b) + " cm. Calcule l'angle " + M("\\widehat{ABC}") + " au degré près (trace la hauteur issue de " + M("A") + ").", v, 1,
"La hauteur issue de " + M("A") + " coupe " + M("[BC]") + " en son milieu " + M("H") + " : " + M("BH = " + N(b / 2)) + ". Dans le triangle " + M("ABH") + " rectangle en " + M("H") + " : " + M("\\cos \\widehat{B} = \\frac{BH}{AB} = \\frac{" + N(b / 2) + "}{" + side + "}") + ", " + M("\\widehat{B} \\approx " + Math.round(v) + "°") + ".",
{ ctx: "isocele", guide: [GR(M("BH") + " ?", b / 2, M(N(b / 2)) + " cm (milieu de [BC])."), GR(M("\\widehat{ABC}") + " ?", v, M("\\approx " + Math.round(v) + "°") + ".", 1)],
traps: [TR(Math.round(deg(Math.acos(Math.min(1, b / side)))), "La hauteur partage [BC] en deux : BH = " + b / 2 + "."), TR(Math.round(180 - 2 * v), "C'est l'angle au sommet A.")] }); },
() => { const h = pk([8, 10, 12, 15]), a = R.int(25, 65), v = h * Math.cos(rad(a)), w = h * Math.sin(rad(a)), nm = pk(["Lina", "Yanis", "Inès", "Noé"]);
return QR("Dans le triangle " + M("PQR") + " rectangle en " + M("Q") + ", " + M("PR = " + h) + " cm et " + M("\\widehat{QPR} = " + a + "°") + ". " + nm + " écrit : « " + M("\\cos \\widehat{P} = \\frac{QR}{PR}") + ", donc " + M("QR = " + h + X + "\\cos " + a + "°") + " ». Trouve l'erreur, puis calcule " + M("PQ") + " au dixième de cm.", v, 0.1,
"Le côté adjacent à " + M("\\widehat{P}") + " est " + M("[PQ]") + ", pas " + M("[QR]") + " (opposé) : " + M("\\cos \\widehat{P} = \\frac{PQ}{PR}") + ", " + M("PQ = " + h + X + "\\cos " + a + "° \\approx " + N(rnd(v, 1))) + " cm.",
{ ctx: "erreur", guide: [GX("Quel côté est adjacent à l'angle " + M("\\widehat{P}") + " ? (tape PQ ou QR)", "PQ", M("[PQ]") + " : il touche P et n'est pas l'hypoténuse."), GR(M("PQ") + " ?", v, M("\\approx " + N(rnd(v, 1))) + " cm.", 0.1)],
traps: [TR(rnd(w, 1), "C'est QR (le côté opposé)."), TR(rnd(h / Math.cos(rad(a)), 1), "PQ = PR × cos P.")] }); },
],
};




const tri = () => { for (;;) { const k = pk([[1, 2], [1, 3], [2, 3], [3, 4], [2, 5], [3, 5], [1, 4]]), q = k[0] / k[1], u = pk([1, 1.5, 2, 2.5, 3]), t = { q, k, AB: rnd(k[1] * u * pk([2, 3, 4])), AC: rnd(k[1] * u * pk([2, 3, 5])), BC: rnd(k[1] * pk([2, 3, 4, 5])) };
if (t.BC < t.AB + t.AC && t.AB < t.AC + t.BC && t.AC < t.AB + t.BC) return t; } };
const cfg = "Dans le triangle " + M("ABC") + ", " + M("M \\in [AB]") + ", " + M("N \\in [AC]") + " et " + M("(MN) \\parallel (BC)") + ". ";
const TH = {
1: [
() => { const t = tri(), AM = rnd(t.q * t.AB), v = rnd(t.q * t.BC);
return QN(cfg + "On sait que " + M("AM = " + N(AM)) + " cm, " + M("AB = " + N(t.AB)) + " cm et " + M("BC = " + N(t.BC)) + " cm. Calcule " + M("MN") + ".", v,
"D'après le théorème de Thalès, " + M("\\frac{AM}{AB} = \\frac{AN}{AC} = \\frac{MN}{BC}") + ". Donc " + M("MN = BC" + X + "\\frac{AM}{AB} = " + N(t.BC) + X + "\\frac{" + N(AM) + "}{" + N(t.AB) + "} = " + N(v)) + " cm.",
{ ctx: "MN", guide: [GR("Rapport " + M("\\frac{AM}{AB}") + " ?", t.q, M(F(t.q)) + "."), GR(M("MN") + " ?", v, M(N(v)) + " cm.")],
traps: [TR(rnd(t.BC / t.q), "Le petit triangle est une réduction : MN < BC."), TR(rnd(t.BC * (1 - t.q)), "Le rapport est AM/AB, pas MB/AB.")] }); },
() => { const t = tri(), AM = rnd(t.q * t.AB), v = rnd(t.q * t.AC);
return QN(cfg + "On sait que " + M("AM = " + N(AM)) + " cm, " + M("AB = " + N(t.AB)) + " cm et " + M("AC = " + N(t.AC)) + " cm. Calcule " + M("AN") + ".", v,
M("\\frac{AN}{AC} = \\frac{AM}{AB}") + " (Thalès), donc " + M("AN = " + N(t.AC) + X + "\\frac{" + N(AM) + "}{" + N(t.AB) + "} = " + N(v)) + " cm.",
{ ctx: "AN", guide: [GR(M("\\frac{AM}{AB}") + " ?", t.q, M(F(t.q)) + "."), GR(M("AN") + " ?", v, M(N(v)) + " cm.")],
traps: [TR(rnd(t.AC / t.q), "AN est plus petit que AC."), TR(rnd(t.AC - v), "C'est NC = AC − AN : on demande AN.")] }); },
() => { const t = tri(), AM = rnd(t.q * t.AB);
return QN(cfg + "On sait que " + M("AM = " + N(AM)) + " cm et " + M("AB = " + N(t.AB)) + " cm. Par quel nombre faut-il multiplier les longueurs du triangle " + M("ABC") + " pour obtenir celles du triangle " + M("AMN") + " (fraction acceptée) ?", t.q,
"Le triangle " + M("AMN") + " est une réduction de " + M("ABC") + " de rapport " + M("\\frac{AM}{AB} = \\frac{" + N(AM) + "}{" + N(t.AB) + "} = " + F(t.q)) + ".",
{ ctx: "rapport", guide: [GR(M("\\frac{AM}{AB}") + " ?", t.q, M(F(t.q)) + ".")],
traps: [TR(rnd(1 / t.q, 6), "On passe du grand au petit triangle : le rapport est inférieur à 1."), TR(rnd(1 - t.q, 6), "Le rapport est AM/AB.")] }); },
],
2: [
() => { const t = tri(), AM = rnd(t.q * t.AB), MB = rnd(t.AB - AM), v = rnd(t.q * t.BC);
return QN(cfg + "On sait que " + M("AM = " + N(AM)) + " cm, " + M("MB = " + N(MB)) + " cm et " + M("BC = " + N(t.BC)) + " cm. Calcule " + M("MN") + ".", v,
M("AB = AM + MB = " + N(t.AB)) + " cm ; " + M("MN = BC" + X + "\\frac{AM}{AB} = " + N(t.BC) + X + "\\frac{" + N(AM) + "}{" + N(t.AB) + "} = " + N(v)) + " cm.",
{ ctx: "MB", guide: [GR(M("AB") + " ?", t.AB, M(N(t.AB)) + " cm."), GR(M("MN") + " ?", v, M(N(v)) + " cm.")],
traps: [TR(rnd(t.BC * AM / MB), "Le rapport de Thalès est AM/AB, pas AM/MB."), TR(rnd(t.BC * MB / t.AB), "C'est MB/AB : prends AM/AB.")] }); },
() => { const t = tri(), AM = rnd(t.q * t.AB), AN = rnd(t.q * t.AC), v = rnd(t.AC - AN);
return QN(cfg + "On sait que " + M("AM = " + N(AM)) + " cm, " + M("AB = " + N(t.AB)) + " cm et " + M("AN = " + N(AN)) + " cm. Calcule " + M("NC") + ".", v,
M("\\frac{AN}{AC} = \\frac{AM}{AB}") + " donne " + M("AC = AN" + X + "\\frac{AB}{AM} = " + N(t.AC)) + " cm, puis " + M("NC = AC - AN = " + N(v)) + " cm.",
{ ctx: "NC", guide: [GR(M("AC") + " ?", t.AC, M(N(t.AC)) + " cm."), GR(M("NC") + " ?", v, M(N(v)) + " cm.")],
traps: [TR(t.AC, "C'est AC ; on demande NC = AC − AN."), TR(rnd(AN * t.q), "AC = AN × AB / AM (le grand côté est au dénominateur du rapport).")] }); },
() => { const c = pk([["Sur la charpente d'un toit, une entretoise horizontale", "entretoise", "charpente"], ["Sur une échelle double, une barre de sécurité horizontale", "barre", "echelle-double"], ["Dans un chevalet de peintre, une traverse", "traverse", "chevalet"]]);
const base = pk([1.2, 1.5, 1.8, 2, 2.4]), L = pk([2, 2.5, 3]), d = pk([0.5, 0.8, 1, 1.2]), v = rnd((base * d) / L, 4); if (d >= L) return null;
return QR(c[0] + " relie deux montants de " + m_(L) + " de long, à " + m_(d) + " du sommet, parallèlement au sol. Les pieds des montants sont écartés de " + m_(base) + ". Quelle est la longueur de " + (/^[aeioué]/.test(c[1]) ? "l'" : "la ") + c[1] + " (au centimètre près, en m) ?", v, 0.01,
"Triangles emboîtés au sommet, côtés parallèles : " + M("\\frac{\\ell}{" + N(base) + "} = \\frac{" + N(d) + "}{" + N(L) + "}") + ", donc " + M("\\ell = " + N(base) + X + "\\frac{" + N(d) + "}{" + N(L) + "} \\approx " + N(rnd(v, 2))) + " m.",
{ ctx: c[2], guide: [GR("Rapport de réduction " + M("\\frac{" + N(d) + "}{" + N(L) + "}") + " ?", d / L, M(F(d / L)) + "."), GR("Longueur (au cm) ?", v, M("\\approx " + N(rnd(v, 2))) + " m.", 0.01)],
traps: [TR(rnd(base * (L - d) / L, 2), "La distance au sommet est " + N(d).replace("{,}", ",") + " m : le rapport est " + N(d).replace("{,}", ",") + "/" + N(L).replace("{,}", ",") + "."), TR(rnd(base * L / d, 2), "La traverse est plus courte que l'écart au sol.")] }); },
],
3: [
() => { const t = tri(), AM = rnd(t.q * t.AB), AN = rnd(t.q * t.AC), MN = rnd(t.q * t.BC), v = rnd(MN + (t.AC - AN) + t.BC + (t.AB - AM));
return QN(cfg + "On sait que " + M("AM = " + N(AM)) + ", " + M("AB = " + N(t.AB)) + ", " + M("AN = " + N(AN)) + " et " + M("MN = " + N(MN)) + " (en cm). Calcule le périmètre du trapèze " + M("MNCB") + ".", v,
"Rapport " + M("\\frac{AM}{AB} = " + F(t.q)) + " : " + M("BC = \\frac{MN}{" + F(t.q) + "} = " + N(t.BC)) + ", " + M("AC = " + N(t.AC)) + ". Périmètre " + M("= MN + NC + CB + BM = " + N(MN) + " + " + N(rnd(t.AC - AN)) + " + " + N(t.BC) + " + " + N(rnd(t.AB - AM)) + " = " + N(v)) + " cm.",
{ ctx: "perimetre", guide: [GR(M("BC") + " ?", t.BC, M(N(t.BC)) + " cm."), GR(M("NC") + " ?", rnd(t.AC - AN), M(N(rnd(t.AC - AN))) + " cm."), GR("Périmètre ?", v, M(N(v)) + " cm.")],
traps: [TR(rnd(t.AB + t.AC + t.BC), "C'est le périmètre de ABC ; le trapèze est MNCB."), TR(rnd(MN + t.AC + t.BC + t.AB), "NC = AC − AN et BM = AB − AM.")] }); },
() => { const k = pk([2, 3, 4]), x = pk([2, 3, 4, 5, 6]), MB = rnd(x * (k - 1)), AN = pk([3, 4, 5, 6]), NC = rnd(AN * (k - 1));
return QN(cfg + "On sait que " + M("AM = x") + ", " + M("MB = " + N(MB)) + ", " + M("AN = " + N(AN)) + " et " + M("NC = " + N(NC)) + " (en cm). Que vaut " + M("x") + " ?", x,
M("\\frac{AM}{AB} = \\frac{AN}{AC}") + " : " + M("\\frac{x}{x + " + N(MB) + "} = \\frac{" + N(AN) + "}{" + N(AN + NC) + "}") + ". Produit en croix : " + M(N(AN + NC) + "x = " + N(AN) + "x + " + N(AN * MB)) + ", " + M("x = " + N(x)) + ".",
{ ctx: "equation", guide: [GR("Rapport " + M("\\frac{AN}{AC}") + " ?", AN / (AN + NC), M("\\frac{" + AN + "}{" + (AN + NC) + "} = " + F(AN / (AN + NC))) + "."), GR(M("x") + " ?", x, M(N(x)) + ".")],
traps: [TR(rnd(MB * AN / (AN + NC)), "AB = x + " + MB + " : x est aussi dans AB."), TR(rnd(MB * (AN + NC) / AN), "Écris AM/AB = AN/AC avec AM = x et AB = x + " + MB + ".")] }); },
() => { const t = tri(), AM = rnd(t.q * t.AB), MB = rnd(t.AB - AM), v = rnd(t.q * t.BC), wrong = rnd((AM / MB) * t.BC), nm = pk(["Lina", "Sam", "Inès", "Noé"]);
if (Math.abs(wrong - v) < 1e-9) return null;
return QN(cfg + "On sait que " + M("AM = " + N(AM)) + ", " + M("MB = " + N(MB)) + " et " + M("BC = " + N(t.BC)) + " (en cm). " + nm + " écrit : « " + M("\\frac{AM}{MB} = \\frac{MN}{BC}") + ", donc " + M("MN = " + N(wrong)) + " ». Trouve l'erreur, puis calcule " + M("MN") + ".", v,
"Les rapports de Thalès comparent le petit triangle " + M("AMN") + " au grand " + M("ABC") + " : " + M("\\frac{AM}{AB}") + ", pas " + M("\\frac{AM}{MB}") + ". " + M("MN = " + N(t.BC) + X + "\\frac{" + N(AM) + "}{" + N(t.AB) + "} = " + N(v)) + " cm.",
{ ctx: "erreur", guide: [GR(M("AB") + " ?", t.AB, M(N(t.AB)) + " cm."), GR(M("MN") + " ?", v, M(N(v)) + " cm.")],
traps: [TR(wrong, "C'est l'erreur de " + nm + " : le rapport est AM/AB.")] }); },
],
};


const SC = "Sans calculatrice : ";
const fr = (n, d) => { const g = g2(n, d) || 1; n /= g; d /= g; return d === 1 ? N(n) : (n < 0 ? "-" : "") + "\\frac{" + Math.abs(n) + "}{" + d + "}"; };
const AD = {
1: [
() => { const [a, b] = pk([[2, 3], [3, 4], [1, 6], [5, 6], [3, 8], [2, 5]]), [c, d] = pk([[5, 6], [1, 4], [2, 9], [3, 10], [1, 12]]), [e, f] = pk([[3, 5], [2, 3], [4, 3], [6, 5], [3, 2]]), v = a / b + (c / d) * (e / f);
{ const dv = FRX.den(v); if (!dv || dv > 60) return null; }
return QN(SC + "calcule " + M(fr(a, b) + " + " + fr(c, d) + X + fr(e, f)) + ". Donne le résultat sous forme de fraction irréductible.", v,
"La multiplication d'abord : " + M(fr(c, d) + X + fr(e, f) + " = " + F((c * e) / (d * f))) + ", puis " + M(fr(a, b) + " + " + F((c * e) / (d * f)) + " = " + F(v)) + ".",
{ ctx: "fractions", guide: [GR("Produit " + M(fr(c, d) + X + fr(e, f)) + " ?", (c * e) / (d * f), M(F((c * e) / (d * f))) + "."), GR("Résultat ?", v, M(F(v)) + ".")],
traps: [TR((a / b + c / d) * (e / f), "La multiplication est prioritaire sur l'addition."), TR((a + c) / (b + d) * (e / f) + 0, "On n'additionne pas les dénominateurs.")] }); },
() => { const a = pk([2, 3, 4, 5, 6, 8]), b = pk([2, 3, 4, 5, 1.5, 2.5]), p = R.int(3, 7), q = -R.int(1, 5), v = rnd(a * b * 10 ** (p + q));
return QN(SC + "donne l'écriture décimale de " + M(N(a) + " \\times 10^{" + p + "} \\times " + N(b) + " \\times 10^{" + q + "}") + ".", v,
M(N(a) + X + N(b) + " = " + N(rnd(a * b))) + " et " + M("10^{" + p + "} \\times 10^{" + q + "} = 10^{" + (p + q) + "}") + " : " + M(N(rnd(a * b)) + " \\times 10^{" + (p + q) + "} = " + N(v)) + ".",
{ ctx: "puissances", guide: [GR(M("10^{" + p + "} \\times 10^{" + q + "} = 10^{n}") + " : " + M("n") + " ?", p + q, M(p + q) + " (on ajoute les exposants)."), GR("Écriture décimale ?", v, M(N(v)) + ".")],
traps: [TR(rnd(a * b * 10 ** (p * q)), "\\(10^p \\times 10^q = 10^{p+q}\\) : on ajoute les exposants."), TR(rnd((a + b) * 10 ** (p + q)), "On multiplie " + a + " par " + N(b).replace("{,}", ",") + ".")] }); },
() => { const x = pk([40, 60, 80, 120, 150, 200, 250]), t = pk([5, 10, 15, 20, 25, 30]), up = R.rand() < 0.6, v = rnd(x * (1 + (up ? 1 : -1) * t / 100)), c = pk(["Un vélo", "Un forfait de téléphone", "Un billet de concert", "Une paire de chaussures"]);
return QN(SC + c.toLowerCase() + " coûte " + EUR(x) + ". Son prix " + (up ? "augmente" : "baisse") + " de " + M(t + "\\,\\%") + ". Quel est son nouveau prix (en €) ?", v,
M(t + "\\,\\%") + " de " + M(x) + " : " + M(N(rnd((x * t) / 100))) + ". Nouveau prix : " + M(x + (up ? " + " : " - ") + N(rnd((x * t) / 100)) + " = " + N(v)) + " € (ou " + M(x + X + N(rnd(1 + (up ? 1 : -1) * t / 100)) + ")") + ".",
{ ctx: "evolution", guide: [GR(M(t + "\\,\\%") + " de " + M(x) + " ?", rnd((x * t) / 100), M(N(rnd((x * t) / 100))) + "."), GR("Nouveau prix ?", v, EUR(v) + ".")],
traps: [TR(rnd((x * t) / 100), "C'est la " + (up ? "hausse" : "baisse") + " : il reste à l'" + (up ? "ajouter" : "enlever") + "."), TR(x + (up ? t : -t), "Un pourcentage s'applique au prix : " + t + " % de " + x + ".")] }); },
() => { const [a, b, c] = pk([[6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [12, 16, 20], [7, 24, 25]]), hyp = R.rand() < 0.6;
return QN(SC + "le triangle " + M("ABC") + " est rectangle en " + M("A") + ", " + (hyp ? M("AB = " + a) + " cm et " + M("AC = " + b) + " cm. Calcule " + M("BC") : M("AB = " + a) + " cm et " + M("BC = " + c) + " cm. Calcule " + M("AC")) + " (en cm).", hyp ? c : b,
"Pythagore : " + (hyp ? M("BC^2 = " + a + "^2 + " + b + "^2 = " + (a * a + b * b)) + ", " + M("BC = " + c) : M("AC^2 = " + c + "^2 - " + a + "^2 = " + (c * c - a * a)) + ", " + M("AC = " + b)) + " cm.",
{ ctx: "pythagore", guide: [GR((hyp ? M("BC^2") : M("AC^2")) + " ?", hyp ? c * c : b * b, M(hyp ? c * c : b * b) + "."), GR("Longueur ?", hyp ? c : b, M(hyp ? c : b) + " cm.")],
traps: [TR(hyp ? a + b : c - a, "Pythagore porte sur les carrés des longueurs."), TR(hyp ? Math.round(Math.sqrt(Math.abs(b * b - a * a)) * 100) / 100 : Math.round(Math.sqrt(c * c + a * a) * 100) / 100, "L'hypoténuse est le côté opposé à l'angle droit : " + (hyp ? "BC." : "BC est connu."))] }); },
],
2: [
() => { const a = pk([2, 3, 5]), b = nz(-7, 7), e = (a * a) + "*x^2" + (b < 0 ? "-" : "+") + Math.abs(2 * a * b) + "*x+" + b * b;
return QX(SC + "développe et réduis " + M("(" + lin(a, b) + ")^2") + ".", e, M("(" + lin(a, b) + ")^2 = " + N(a * a) + "x^2" + sg(2 * a * b) + "x + " + N(b * b)) + " (identité " + M(b > 0 ? "(u + v)^2 = u^2 + 2uv + v^2" : "(u - v)^2 = u^2 - 2uv + v^2") + ").",
{ ctx: "developper", guide: [GR("Coefficient de " + M("x^2") + " ?", a * a, M(N(a * a)) + "."), GR("Coefficient de " + M("x") + " (double produit) ?", 2 * a * b, M(N(2 * a * b)) + "."), GX("Résultat ?", e, M(N(a * a) + "x^2" + sg(2 * a * b) + "x + " + N(b * b)) + ".")],
traps: [TX((a * a) + "*x^2+" + b * b, "N'oublie pas le double produit 2uv."), TX(a + "*x^2+" + (2 * a * b) + "*x+" + b * b, "(" + a + "x)² = " + a * a + "x²."), TX((a * a) + "*x^2+" + (a * b) + "*x+" + b * b, "Le double produit vaut 2 × " + a + "x × " + b + ".")] }); },
() => { const m = pk([50, 100, 200, 30, 70]), d = pk([1, 2, 3]), v = 4 * m * d;
return QN(SC + "calcule " + M((m + d) + "^2 - " + (m - d) + "^2") + ".", v,
M("a^2 - b^2 = (a - b)(a + b)") + " : " + M("(" + (m + d) + " - " + (m - d) + ")(" + (m + d) + " + " + (m - d) + ") = " + 2 * d + X + 2 * m + " = " + N(v)) + ".",
{ ctx: "identite", guide: [GR(M((m + d) + " - " + (m - d)) + " ?", 2 * d, M(2 * d) + "."), GR(M((m + d) + " + " + (m - d)) + " ?", 2 * m, M(2 * m) + "."), GR("Résultat ?", v, M(N(v)) + ".")],
traps: [TR((2 * d) ** 2, "a² − b² n'est pas (a − b)²."), TR(2 * d, "a² − b² = (a − b)(a + b) : il manque le facteur a + b.")] }); },
() => { const r = R.int(2, 7), b = R.int(2, 7), g = R.int(1, 6), n = r + b + g, which = pk([["ne soit pas bleue", r + g], ["soit rouge ou verte", r + g], ["ne soit pas rouge", b + g]]), v = which[1] / n;
return QN(SC + "un sac contient " + r + " boules rouges, " + b + " bleues et " + g + " vertes, indiscernables au toucher. On tire une boule au hasard. Quelle est la probabilité qu'elle " + which[0] + " ? (fraction irréductible)", v,
"Il y a " + M(n) + " boules en tout, dont " + M(which[1]) + " favorables : " + M("P = \\frac{" + which[1] + "}{" + n + "}" + (FS(v) !== which[1] + "/" + n ? " = " + F(v) : "")) + ".",
{ ctx: "proba", guide: [GR("Nombre total de boules ?", n, M(n) + "."), GR("Probabilité ?", v, M(F(v)) + ".")],
traps: [TR(1 - v, "C'est la probabilité de l'évènement contraire."), TR(which[1] / (n - which[1]), "On divise par le nombre total de boules.")] }); },
() => { const a = pk([3, 4, 5, 6]), b = pk([2, 3, 4]), c = pk([1, 2]), x = nz(-5, 8), d = a * (x - b) - c * x; if (a === c) return null;
return QN(SC + "résous l'équation " + M(N(a) + "(x - " + b + ") = " + (c === 1 ? "" : c) + "x" + sg(d)) + ".", x,
M(N(a) + "x - " + a * b + " = " + (c === 1 ? "" : c) + "x" + sg(d)) + ", " + M(N(a - c) + "x = " + N(d + a * b)) + ", " + M("x = " + N(x)) + ".",
{ ctx: "equation", guide: [GX("Développe le membre de gauche.", a + "*x-" + a * b, M(N(a) + "x - " + a * b) + "."), GR(M("x") + " ?", x, M(N(x)) + ".")],
traps: [TR((d + b) / (a - c), "Le " + a + " multiplie aussi le " + b + "."), TR((d + a * b) / (a + c), "En passant " + c + "x à gauche, on le soustrait.")] }); },
],
3: [
() => { const [a, b] = pk([[2, 3], [3, 4], [3, 2], [4, 5], [5, 3]]), [c, d] = pk([[9, 4], [16, 9], [4, 9], [25, 16], [9, 25]]), [e, f] = pk([[1, 2], [1, 3], [5, 6], [3, 4]]), v = (a * a) / (b * b) * (c / d) - e / f;
{ const dv = FRX.den(v); if (!dv || dv > 40 || Math.abs(v) < 1e-9) return null; }
return QN(SC + "calcule " + M("\\left(" + fr(a, b) + "\\right)^2" + X + fr(c, d) + " - " + fr(e, f)) + ". Donne le résultat sous forme de fraction irréductible.", v,
M("\\left(" + fr(a, b) + "\\right)^2 = " + fr(a * a, b * b)) + ", " + M(fr(a * a, b * b) + X + fr(c, d) + " = " + F((a * a * c) / (b * b * d))) + ", puis " + M(F((a * a * c) / (b * b * d)) + " - " + fr(e, f) + " = " + F(v)) + ".",
{ ctx: "fractions-puissances", guide: [GR(M("\\left(" + fr(a, b) + "\\right)^2") + " ?", (a * a) / (b * b), M(fr(a * a, b * b)) + "."), GR("Produit ?", (a * a * c) / (b * b * d), M(F((a * a * c) / (b * b * d))) + "."), GR("Résultat ?", v, M(F(v)) + ".")],
traps: [TR((2 * a) / b * (c / d) - e / f, "Le carré n'est pas le double : (a/b)² = a²/b²."), TR((a * a) / (b * b) * (c / d - e / f), "Puissance, puis multiplication, puis soustraction.")] }); },
() => { const t1 = pk([10, 20, 25, 50]), t2 = pk([10, 20, 30, 40]), d1 = pk([1, -1]), d2 = pk([1, 1, -1]), k = (1 + (d1 * t1) / 100) * (1 + (d2 * t2) / 100), v = rnd((k - 1) * 100, 6);
if (Math.abs(v) < 1e-9 || !Number.isInteger(v * 2)) return null;
return QN(SC + "un prix " + (d1 > 0 ? "augmente" : "baisse") + " de " + M(t1 + "\\,\\%") + " puis " + (d2 > 0 ? "augmente" : "baisse") + " de " + M(t2 + "\\,\\%") + ". Quel est le taux d'évolution global, en % ? (négatif pour une baisse)", v,
"Coefficients : " + M(N(rnd(1 + (d1 * t1) / 100)) + X + N(rnd(1 + (d2 * t2) / 100)) + " = " + N(rnd(k))) + ", soit une évolution de " + M(N(v) + "\\,\\%") + ".",
{ ctx: "evolutions", guide: [GR("Coefficient global ?", rnd(k), M(N(rnd(k))) + "."), GR("Taux global (%) ?", v, M(N(v)) + ".")],
traps: [TR(d1 * t1 + d2 * t2, "Les pourcentages ne s'ajoutent pas : on multiplie les coefficients."), TR(rnd(k), "Le coefficient " + N(rnd(k)).replace("{,}", ",") + " correspond à " + N(v).replace("{,}", ",") + " %.")] }); },
() => {
const [c, D] = pk([["Une coureuse de trail", [[3, 15], [6, 30], [9, 45], [6, 36], [8, 48], [3, 12]]], ["Un cycliste", [[6, 15], [12, 30], [18, 45], [10, 24], [12, 36], [16, 48]]],
["Un bus", [[15, 36], [18, 24], [24, 36], [30, 45], [10, 15]]], ["Un TER", [[45, 36], [90, 72], [60, 45], [30, 24], [24, 15]]]]), [dist, mins] = pk(D), v = dist / (mins / 60);
return QN(SC + c.toLowerCase() + " parcourt " + M(dist + "\\ \\text{km}") + " en " + M(mins + "\\ \\text{min}") + ". Quelle est sa vitesse moyenne en km/h ?", v,
M(mins + "\\ \\text{min} = \\frac{" + mins + "}{60}\\ \\text{h} = " + N(mins / 60) + "\\ \\text{h}") + " ; " + M("v = \\frac{" + dist + "}{" + N(mins / 60) + "} = " + N(v)) + " km/h.",
{ ctx: "vitesse", guide: [GR("Durée en heures ?", mins / 60, M(N(mins / 60)) + " h."), GR("Vitesse (km/h) ?", v, M(N(v)) + " km/h.")],
traps: [TR(rnd(dist / mins, 6), "La durée doit être en heures."), TR(rnd(dist / (mins / 100), 6), "1 h = 60 min, pas 100 min.")] }); },
() => { const a = pk([1, 2, -1, 3]), b = nz(-5, 5), x = pk([-2, -3, -4, -5, 3, 4]), v = a * x * x + b * x; if (!v) return null;
return QN(SC + "soit " + M("f(x) = " + (a === 1 ? "" : a === -1 ? "-" : a) + "x^2" + sg(b) + "x") + ". Calcule l'image de " + M(N(x)) + " par " + M("f") + ".", v,
M("f(" + N(x) + ") = " + (a === 1 ? "" : a === -1 ? "-" : a + X) + NP(x) + "^2" + sg(b) + X + NP(x) + " = " + (a === 1 ? "" : a === -1 ? "-" : a + X) + x * x + sg(b * x) + " = " + N(v)) + ".",
{ ctx: "image", guide: [GR(M(NP(x) + "^2") + " ?", x * x, M(x * x) + " (un carré est positif)."), GR(M("f(" + N(x) + ")") + " ?", v, M(N(v)) + ".")],
traps: [TR(-a * x * x + b * x, M(NP(x) + "^2 = " + x * x) + ", le carré d'un nombre négatif est positif (attention, " + M(N(x) + "^2 = " + -x * x) + ")." ), TR(a * 2 * x + b * x, "x² n'est pas 2x.")] }); },
],
};




const PR = (ctx, q, parts, hints, sol) => ({ ctx, q, hints, sol, parts: parts.map(([label, value, round]) => ({ label, spec: Object.assign({ kind: "value", value: rnd(value) }, round ? { round } : {}) })) });
const T = (v) => N(v).replace(/\\,/g, " ").replace("{,}", ",").replace(/^-/, "−");
const ADP = [() => {
const cx = pk(["calcul", "puissances", "mesures", "equation"]), parts = [], sol = [];
if (cx === "calcul") {
let a, b, c, d, e, f, v; do { b = pk([3, 4, 5, 6]); a = R.int(1, b - 1); c = R.int(1, 5); d = pk([2, 3, 4, 5]); e = R.int(1, 5); f = pk([2, 3, 4, 5, 6]); v = a / b - (c * e) / (d * f); } while (g2(a, b) !== 1 || g2(c, d) !== 1 || g2(e, f) !== 1 || c === d || e === f || Math.abs(v) < 1e-9 || den(v) > 36);
const P0 = pk([20, 40, 60, 80, 120]), t = pk([5, 10, 15, 20, 25, 30]), obj = pk(["Un pull", "Une place de concert", "Un abonnement de téléphone", "Un sac à dos"]), m = pk([20, 30, 40, 50, 60, 100]), k = R.int(1, 4);
parts.push(["a) " + a + "/" + b + " − " + c + "/" + d + " × " + e + "/" + f + " (fraction irréductible ou décimal)", v], ["b) " + obj + " à " + P0 + " € augmente de " + t + " %. Nouveau prix (€)", (P0 * (100 + t)) / 100], ["c) " + (m + k) + "² − " + (m - k) + "²", 4 * m * k]);
sol.push("a) La multiplication d'abord : " + M("\\frac{" + a + "}{" + b + "} - \\frac{" + c * e + "}{" + d * f + "} = " + F(v)), "b) " + M(P0 + " \\times " + N(rnd(1 + t / 100)) + " = " + N(rnd((P0 * (100 + t)) / 100))) + " €", "c) " + M("(" + (m + k) + " - " + (m - k) + ")(" + (m + k) + " + " + (m - k) + ") = " + 2 * k + " \\times " + 2 * m + " = " + 4 * m * k));
} else if (cx === "puissances") {
let p, q, r; do { p = R.int(-4, 9); q = R.int(-6, 6); r = R.int(-4, 8); } while (!p || !q || !r || p + q - r === 0);
const [cont, o1, o2, o3, un] = pk([["Un sac contient", "billes rouges", "billes vertes", "billes jaunes", "une"], ["Une urne contient", "boules bleues", "boules blanches", "boules noires", "une"], ["Une boîte contient", "crayons rouges", "crayons verts", "crayons bleus", "un"]]), x = R.int(2, 7), y = R.int(2, 7), z = R.int(2, 6), tt = pk([5, 15, 25, 30, 75]), NN = 20 * R.int(2, 12);
parts.push(["a) " + M("10^{" + p + "} \\times 10^{" + q + "} \\div 10^{" + r + "}") + " s'écrit " + M("10^n") + " : valeur de " + M("n"), p + q - r], ["b) " + cont + " " + x + " " + o1 + ", " + y + " " + o2 + " et " + z + " " + o3 + ". On en tire " + un + " au hasard. P(" + o2.split(" ")[0].replace(/s$/, "") + " " + o2.split(" ")[1].replace(/s$/, "") + ") (fraction acceptée)", y / (x + y + z)], ["c) " + tt + " % de " + NN, (tt * NN) / 100]);
sol.push("a) " + M("10^{" + p + " + " + NP(q) + " - " + NP(r) + "} = 10^{" + (p + q - r) + "}"), "b) " + M("\\frac{" + y + "}{" + (x + y + z) + "}" + (g2(y, x + y + z) > 1 ? " = " + F(y / (x + y + z)) : "")), "c) " + M(NN + " \\times " + N(tt / 100) + " = " + N((tt * NN) / 100)));
} else if (cx === "mesures") {
const [a0, b0, c0] = pk([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [12, 16, 20]]), [tr, vs] = pk([["Un TGV", [240, 270, 300, 320]], ["Un TER", [90, 120, 150]], ["Un Intercités", [120, 150, 180]]]), v = pk(vs), mn = pk([15, 20, 30, 40, 45]), dk = (v * mn) / 60, r = R.int(3, 12);
parts.push(["a) Un triangle est rectangle ; les côtés de l'angle droit mesurent " + a0 + " cm et " + b0 + " cm. Hypoténuse (cm)", c0], ["b) " + tr + " parcourt " + T(dk) + " km en " + mn + " min. Vitesse moyenne (km/h)", v], ["c) Un disque a pour rayon " + r + " cm ; son aire s'écrit k × π cm². Valeur de k", r * r]);
sol.push("a) " + M("\\sqrt{" + a0 + "^2 + " + b0 + "^2} = \\sqrt{" + c0 * c0 + "} = " + c0), "b) en 1 h = 60 min : " + M(N(dk) + " \\div " + mn + " \\times 60 = " + v) + " km/h", "c) " + M("\\pi \\times " + r + "^2 = " + r * r + "\\pi"));
} else {
let a, b, c, d, xs; do { a = R.int(2, 9); c = R.int(-5, 9); xs = R.int(-6, 8); b = R.int(-12, 12); d = (a - c) * xs + b; } while (a === c || !c || !b || !xs || Math.abs(d) > 30);
let t1, t2; do { t1 = pk([10, 20, 25, 30, 50]); t2 = pk([10, 20, 25, 30, 40]); } while ((100 + t1) * (100 - t2) === 10000);
const g = ((100 + t1) * (100 - t2) - 10000) / 100, ka = pk([2, 3, -2, 5]), kb = R.int(-9, 9), x0 = -R.int(2, 5), im = ka * x0 * x0 + kb;
const lin2 = (p, q) => (p === 1 ? "" : p === -1 ? "−" : T(p)) + "x" + (q ? (q < 0 ? " − " + T(-q) : " + " + T(q)) : "");
parts.push(["a) Solution de " + lin2(a, b) + " = " + lin2(c, d), xs], ["b) Un prix augmente de " + t1 + " %, puis baisse de " + t2 + " %. Taux d'évolution global (en %, négatif pour une baisse)", g], ["c) Image de " + T(x0) + " par la fonction f(x) = " + (ka === 1 ? "" : T(ka)) + "x²" + (kb ? (kb < 0 ? " − " + T(-kb) : " + " + T(kb)) : ""), im]);
sol.push("a) " + M(N(a - c) + "x = " + N(d - b)) + ", " + M("x = " + xs), "b) " + M(N(rnd(1 + t1 / 100)) + " \\times " + N(rnd(1 - t2 / 100)) + " = " + N(rnd(1 + g / 100))) + " : " + M(N(g) + "\\,\\%"), "c) " + M(N(ka) + " \\times " + NP(x0) + "^2" + sg(kb) + " = " + N(ka) + " \\times " + x0 * x0 + sg(kb) + " = " + N(im)) + " (le carré d'un négatif est positif)");
}
return PR(cx, "Partie 1 du brevet (automatismes), sans calculatrice.", parts, ["Priorités : puissances, puis × et ÷, puis + et −.", cx === "calcul" ? "a² − b² = (a − b)(a + b)." : cx === "puissances" ? "\\(10^p \\times 10^q = 10^{p + q}\\) et \\(10^p \\div 10^q = 10^{p - q}\\)." : cx === "mesures" ? "Pythagore : hypoténuse² = somme des carrés des deux autres côtés." : "Deux évolutions successives : on multiplie les coefficients."], sol.join(" ; ") + ".");
}];
Object.assign(S, { pk, nz, rnd, g2, den, N, NP, F, FS, sg, X, co, lin, linE, QN, QR, QX, QS, QSet, QP, GR, GX, GP, TR, TX, TS, P, reg, deg, rad, cm, m_, EUR, LF, CS, tri, cfg, TH, SC, fr, AD, PR, T, ADP });
})(FR3E);

