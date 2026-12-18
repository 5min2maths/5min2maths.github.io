// 2e Collège (23.11) : sujets de préparation riches des chapitres de 2e (équations cartésiennes, polynômes, fonctions
// rationnelles, exponentielles, composition et réciproque, logarithmes, trigonométrie, vecteurs). Niveau Collège de
// Genève (DF), nettement au-dessus de la MP : paramètres, valeurs exactes, justification. Outils communs : RX
// (riche_mp2.js). Banques réservées au Collège (track: "col").
(function () {
  const { N, A, Q, pk, g2, FR, lin, cx, sg, par, X, ul, who, tab, VF, shuffle, D } = RX;
  const T = (v) => M(N(v));
  const FRp = (v) => FR(v).replace(/\\frac\{(\d+)\}\{(\d+)\}/, "$1/$2"); // forme tapée d'une fraction
  // Racine simplifiée : n = k²·m → [latex, forme tapée].
  const sq = (n) => { let k = 1; for (let d = 2; d * d <= n; d++) while (n % (d * d) === 0) { n /= d * d; k *= d; } return n === 1 ? [String(k), String(k)] : [(k === 1 ? "" : k) + "\\sqrt{" + n + "}", (k === 1 ? "" : k) + "√" + n]; };
  // Polynôme (coefficients du plus haut degré au terme constant), coefficients exacts.
  const poly = (c, x = "x") => { const n = c.length - 1; let s = ""; c.forEach((a, i) => { const e = n - i; if (Math.abs(a) < 1e-12) return; const mono = e === 0 ? FR(Math.abs(a)) : (Math.abs(Math.abs(a) - 1) < 1e-12 ? "" : FR(Math.abs(a))) + x + (e > 1 ? "^{" + e + "}" : ""); s += s ? (a < 0 ? " - " : " + ") + mono : (a < 0 ? "-" : "") + mono; }); return s || "0"; };
  const pv = (c, x) => c.reduce((s, a) => s * x + a, 0);
  const fac = (r, x = "x") => "(" + x + (r < 0 ? " + " + FR(-r) : " - " + FR(r)) + ")";
  const pt = (x, y) => "(" + FR(x) + " \\,;\\, " + FR(y) + ")";
  const sh = (x, v) => (Math.abs(v) < 1e-12 ? x : "(" + x + sg(-v) + ")"); // (x - v), ou x si v = 0

  // ===================== 2e · 1. Équations cartésiennes =====================
  const EXC = [
    // Le triangle rectangle caché (distance, milieu, cercle circonscrit)
    () => { const xa = R.int(-4, 0), ya = R.int(-3, 1), [p0, q0] = pk([[2, 1], [1, 2], [3, 1], [1, 3], [2, 3], [3, 2]]), s1 = pk([1, -1]), p = p0 * s1, q = q0, k = pk([1, 2]);
      const C = [xa + p, ya + q], B = [C[0] - k * q, C[1] + k * p], O = [(xa + B[0]) / 2, (ya + B[1]) / 2], r2 = ((1 + k * k) * (p * p + q * q)) / 4, on = R.rand() < 0.5, Dp = [xa + B[0] - C[0] + (on ? 0 : 1), ya + B[1] - C[1]], dd = (Dp[0] - O[0]) ** 2 + (Dp[1] - O[1]) ** 2;
      const AC = sq(p * p + q * q), BC = sq(k * k * (p * p + q * q)), AB = sq((1 + k * k) * (p * p + q * q));
      return X({ id: "cart", lv: 1, titre: "Le triangle et son cercle",
        q: "On donne " + M("A" + pt(xa, ya)) + ", " + M("B" + pt(B[0], B[1])) + " et " + M("C" + pt(C[0], C[1])) + ".",
        parts: [{ label: "Calcule les longueurs exactes " + M("AB") + ", " + M("AC") + " et " + M("BC") + ".", pts: 2 }, { label: "Montre que le triangle " + M("ABC") + " est rectangle. En quel sommet ?", pts: 1 }, { label: "Donne le centre, le rayon et l'équation du cercle circonscrit au triangle.", pts: 2 }, { label: "Le point " + M("D" + pt(Dp[0], Dp[1])) + " est-il sur ce cercle ? Justifie.", pts: 1 }],
        sol: ul([M("AB = \\sqrt{" + (1 + k * k) * (p * p + q * q) + "} = " + AB[0]) + ", " + M("AC = " + AC[0]) + ", " + M("BC = " + BC[0]) + ".", M("AC^2 + BC^2 = " + (p * p + q * q) + " + " + k * k * (p * p + q * q) + " = " + (1 + k * k) * (p * p + q * q) + " = AB^2") + " : rectangle en " + M("C") + " (réciproque de Pythagore).", "L'hypoténuse est un diamètre : centre " + M("\\Omega" + pt(O[0], O[1])) + " (milieu de " + M("[AB]") + "), rayon " + M("\\frac{AB}{2}") + ", " + M("r^2 = " + FR(r2)) + " : " + M(sh("x", O[0]) + "^2 + " + sh("y", O[1]) + "^2 = " + FR(r2)) + ".", M((Math.abs(O[0]) < 1e-12 ? par(Dp[0]) : "(" + FR(Dp[0]) + sg(-O[0]) + ")") + "^2 + " + (Math.abs(O[1]) < 1e-12 ? par(Dp[1]) : "(" + FR(Dp[1]) + sg(-O[1]) + ")") + "^2 = " + FR(dd)) + (on ? " : oui, " + M("D") + " est sur le cercle (c'est le symétrique de " + M("C") + " par rapport à " + M("\\Omega") + ")." : " ≠ " + M(FR(r2)) + " : non.")]),
        chk: [[Math.hypot(B[0] - xa, B[1] - ya), AB[1]], [r2, FRp(r2)], [dd, FRp(dd)]] }); },
    // La route et la maison (perpendiculaire, intersection, distance point-droite)
    () => { const [p, q] = pk([[2, 1], [1, 2], [-1, 2], [-2, 1], [1, 3], [3, 1], [-3, 1], [-1, 3]]), m = p / q, F = [pk([-3, -2, -1, 1, 2, 3]), R.int(-2, 3)], k = pk([1, 2]) * pk([1, -1]);
      const R1 = [F[0] - q, F[1] - p], R2 = [F[0] + 2 * q, F[1] + 2 * p], H = [F[0] - k * p, F[1] + k * q], h = F[1] - m * F[0], mp = -1 / m, hp = H[1] - mp * H[0], dist = sq(k * k * (p * p + q * q)), cost = pk([80, 120, 150]);
      return X({ id: "droitesinter", lv: 2, titre: "La route et la maison",
        q: "Dans un repère (unité : 10 m), une route rectiligne passe par " + M("R_1" + pt(R1[0], R1[1])) + " et " + M("R_2" + pt(R2[0], R2[1])) + ". Une maison est en " + M("H" + pt(H[0], H[1])) + ". On veut la relier à la route par le chemin le plus court ; il coûte " + Q(cost, "CHF") + " par mètre.",
        parts: [{ label: "Donne l'équation de la route " + M("d") + ".", pts: 1 }, { label: "Donne l'équation de la droite " + M("p") + " perpendiculaire à " + M("d") + " passant par " + M("H") + ".", pts: 1 }, { label: "Calcule le point " + M("F") + " où le chemin rejoint la route.", pts: 2 }, { label: "Calcule la longueur du chemin (valeur exacte, puis en mètres au décimètre) et son coût.", pts: 2 }],
        sol: ul(["Pente " + M(FR(m)) + " ; " + M("d : y = " + lin(m, h)) + ".", "Pente " + M(FR(mp)) + " (produit des pentes −1) ; " + M("p : y = " + lin(mp, hp)) + ".", M(lin(m, h) + " = " + lin(mp, hp)) + " ⟺ " + M("x = " + F[0]) + " ; " + M("F" + pt(F[0], F[1])) + ".", M("HF = \\sqrt{" + (k * p) ** 2 + " + " + (k * q) ** 2 + "} = " + dist[0]) + " unités, soit " + M("\\approx " + A(10 * Math.hypot(k * p, k * q), 1)) + " m ; coût " + M("\\approx " + N(Math.round(10 * Math.hypot(k * p, k * q) * cost))) + " CHF."]),
        chk: [[(hp - h) / (m - mp), String(F[0])], [Math.hypot(H[0] - F[0], H[1] - F[1]), dist[1]], [10 * Math.hypot(k * p, k * q), A(10 * Math.hypot(k * p, k * q), 1), 0.1]] }); },
    // Cercle donné sous forme développée, corde
    () => { let a, b, s; do { a = pk([-3, -2, -1, 1, 2, 3]); b = pk([-2, -1, 1, 2, 4]); s = pk([1, 2]); } while (a * a + b * b === 25 * s * s);
      const r2 = 25 * s * s, F = a * a + b * b - r2, h = b - a + s, P1 = [a + 3 * s, b + 4 * s], P2 = [a - 4 * s, b - 3 * s], Pq = [a + pk([1, 2]) * s, b - pk([3, 6]) * s], dq = (Pq[0] - a) ** 2 + (Pq[1] - b) ** 2;
      return X({ id: "cercle", lv: 2, titre: "Un cercle déguisé",
        q: "On considère l'équation " + M("x^2 + y^2" + (a ? sg(-2 * a) + "x" : "") + sg(-2 * b) + "y" + sg(F) + " = 0") + " et la droite " + M("d : y = " + lin(1, h)) + ".",
        parts: [{ label: "Montre que c'est l'équation d'un cercle ; donne son centre et son rayon.", pts: 2 }, { label: "Le point " + M("P" + pt(Pq[0], Pq[1])) + " est-il à l'intérieur ou à l'extérieur du cercle ?", pts: 1 }, { label: "Calcule les points d'intersection du cercle et de " + M("d") + ".", pts: 2 }, { label: "Calcule la longueur de la corde obtenue.", pts: 1 }],
        sol: ul(["On complète les carrés : " + M("(x" + sg(-a) + ")^2 + (y" + sg(-b) + ")^2 = " + (a * a) + " + " + (b * b) + sg(-F) + " = " + r2) + " : centre " + M(pt(a, b)) + ", rayon " + M(5 * s) + ".", "Distance au centre au carré : " + M(dq) + (dq < r2 ? " \\lt " : " > ") + M(r2) + " : " + (dq < r2 ? "à l'intérieur." : "à l'extérieur."), "On remplace " + M("y") + " : " + M(sh("x", a) + "^2 + " + sh("x", b - h) + "^2 = " + r2) + ", soit " + M(poly([2, -2 * a + 2 * (h - b), a * a + (h - b) ** 2 - r2]) + " = 0") + " ; " + M("x = " + P1[0]) + " ou " + M("x = " + P2[0]) + " : " + M(pt(P1[0], P1[1])) + " et " + M(pt(P2[0], P2[1])) + ".", M("\\sqrt{" + (7 * s) ** 2 + " + " + (7 * s) ** 2 + "} = " + 7 * s + "\\sqrt{2}") + "."]),
        chk: [[Math.sqrt(a * a + b * b - F), String(5 * s)], [P1[0] + h, String(P1[1])], [P2[0] + h, String(P2[1])], [Math.hypot(P1[0] - P2[0], P1[1] - P2[1]), 7 * s + "√2"]] }); },
    // Tangentes à un cercle
    () => { const a = pk([-2, -1, 1, 2, 3]), [u0, v0] = pk([[3, 4], [4, 3]]), u = u0 * pk([1, -1]), v = v0 * pk([1, -1]), b = pk([-3, -1, 1, 2].filter((y) => y + v !== 0 && y - v !== 0)), T1 = [a + u, b + v], T2 = [a - u, b - v];
      const mt = -u / v, h1 = T1[1] - mt * T1[0], h2 = T2[1] - mt * T2[0];
      return X({ id: "cercletan", lv: 3, titre: "Deux tangentes parallèles",
        q: "Le cercle " + M("\\Gamma") + " a pour équation " + M("(x" + sg(-a) + ")^2 + (y" + sg(-b) + ")^2 = 25") + ". On considère le point " + M("T" + pt(T1[0], T1[1])) + ".",
        parts: [{ label: "Vérifie que " + M("T") + " est sur " + M("\\Gamma") + ".", pts: 1 }, { label: "Donne l'équation de la tangente " + M("t") + " à " + M("\\Gamma") + " en " + M("T") + ".", pts: 2 }, { label: "Une autre tangente est parallèle à " + M("t") + ". En quel point touche-t-elle le cercle ? Donne son équation.", pts: 2 }, { label: "Quelle est la distance entre ces deux tangentes ? Justifie sans calcul.", pts: 1 }],
        sol: ul([M("(" + T1[0] + sg(-a) + ")^2 + (" + T1[1] + sg(-b) + ")^2 = " + u * u + " + " + v * v + " = 25") + " ✓.", "La tangente est perpendiculaire au rayon " + M("\\Omega T") + ", de pente " + M(FR(v / u)) + " : pente " + M(FR(mt)) + ", " + M("t : y = " + lin(mt, h1)) + ".", "Au point diamétralement opposé " + M("T'" + pt(T2[0], T2[1])) + " (symétrique de " + M("T") + " par rapport au centre) : " + M("y = " + lin(mt, h2)) + ".", "Elle vaut le diamètre, 10 : les deux tangentes sont perpendiculaires au même diamètre " + M("[TT']") + "."]),
        chk: [[(T1[0] - a) ** 2 + (T1[1] - b) ** 2, "25"], [mt * T2[0] + h2, String(T2[1])], [Math.abs(h1 - h2) / Math.sqrt(1 + mt * mt), "10"]] }); },
  ];
  const RAISONC = [
    () => { const xa = R.int(-5, -1), ya = R.int(1, 6), xb = pk([2, 3, 4, 6, 7, 8].filter((x) => x !== -xa)), yb = R.int(-4, -1), w = who();
      return X({ id: "cart", lv: 1, titre: "Trouve l'erreur",
        q: w + " calcule le milieu de " + M("[AB]") + " avec " + M("A" + pt(xa, ya)) + " et " + M("B" + pt(xb, yb)) + " : « " + M("M = \\left(\\frac{" + xb + " - " + par(xa) + "}{2} \\,;\\, \\frac{" + yb + " - " + ya + "}{2}\\right) = " + pt((xb - xa) / 2, (yb - ya) / 2)) + " ».",
        parts: [{ label: "Calcule " + M("AM") + " et " + M("MB") + " avec son point. Que constates-tu ?", pts: 1 }, { label: "Corrige.", pts: 1 }],
        sol: ul(["Les deux distances ne sont pas égales (son point n'est d'ailleurs pas sur le segment) : ce n'est pas le milieu.", "On fait la moyenne des coordonnées : " + M("M = \\left(\\frac{" + xa + " + " + xb + "}{2} \\,;\\, \\frac{" + ya + " + " + par(yb) + "}{2}\\right) = " + pt((xa + xb) / 2, (ya + yb) / 2)) + "."]),
        chk: [[(xa + xb) / 2, FRp((xa + xb) / 2)]] }); },
    () => VF("cercle", 2, [["« " + M("x^2 + y^2 + 4 = 0") + " est l'équation d'un cercle. »", false, "On aurait " + M("x^2 + y^2 = -4") + " : impossible, aucun point."],
      ["« Le cercle " + M("(x - 1)^2 + (y + 2)^2 = 9") + " passe par l'origine. »", false, M("1 + 4 = 5 \\neq 9") + "."],
      ["« Une tangente à un cercle est perpendiculaire au rayon au point de contact. »", true, "C'est la propriété de la tangente (distance minimale au centre)."],
      ["« Les droites " + M("2x - y + 1 = 0") + " et " + M("x + 2y = 5") + " sont perpendiculaires. »", true, "Pentes 2 et " + M("-\\frac{1}{2}") + " : produit −1."],
      ["« Une droite coupe toujours un cercle en deux points. »", false, "Elle peut être tangente (1 point) ou extérieure (aucun)."],
      ["« La médiatrice de " + M("[AB]") + " est l'ensemble des points équidistants de " + M("A") + " et " + M("B") + ". »", true, "C'est sa définition ; elle passe par le milieu, perpendiculairement à " + M("(AB)") + "."]]),
  ];

  // ===================== 2e · 3. Fonctions polynomiales =====================
  const EXP = [
    // Racine évidente, factorisation, inéquation
    () => { let r1, r2, r3; do { r1 = pk([1, -1, 2]); r2 = R.int(-4, 4); r3 = R.int(-4, 4); } while (new Set([r1, r2, r3]).size < 3 || r2 * r3 === 0 || r2 + r3 === 0 || r1 + r2 + r3 === 0 || r1 * r2 + r1 * r3 + r2 * r3 === 0);
      const c = [1, -(r1 + r2 + r3), r1 * r2 + r1 * r3 + r2 * r3, -r1 * r2 * r3], [q1, q2, q3] = [r1, r2, r3].sort((x, y) => x - y);
      return X({ id: "polyfact", lv: 2, titre: "Une racine évidente",
        q: "Soit " + M("P(x) = " + poly(c)) + ".",
        parts: [{ label: "Calcule " + M("P(" + r1 + ")") + ". Que peux-tu en déduire ?", pts: 1 }, { label: "Divise " + M("P(x)") + " par " + M(fac(r1).slice(1, -1)) + " (schéma de Horner ou division).", pts: 1 }, { label: "Factorise complètement " + M("P(x)") + ".", pts: 1 }, { label: "Résous " + M("P(x) \\ge 0") + " (tableau de signes).", pts: 2 }],
        sol: ul([M("P(" + r1 + ") = 0") + " : " + M(r1) + " est une racine, donc " + M(fac(r1)) + " divise " + M("P(x)") + ".", "Quotient " + M(poly([1, -(r2 + r3), r2 * r3])) + ", reste 0.", M("P(x) = " + fac(q1) + fac(q2) + fac(q3)) + ".", "Signe d'un polynôme de degré 3 de coefficient dominant positif : −, +, −, + : " + M("S = [" + q1 + " \\,;\\, " + q2 + "] \\cup [" + q3 + " \\,;\\, +\\infty[") + "."]),
        chk: [[r2 + r3, String(r2 + r3)], [pv(c, q1 - 0.5) < 0 ? 1 : 0, "1"]] }); },
    // La boîte sans couvercle (modéliser, racine connue, factoriser)
    () => { const [L, l, x0] = pk([[20, 12, 2], [24, 16, 2], [30, 20, 3], [16, 10, 1], [24, 14, 3], [30, 16, 2], [40, 24, 4]]), V0 = x0 * (L - 2 * x0) * (l - 2 * x0), b = -2 * (L + l) + 4 * x0, c = L * l + b * x0, Dl = b * b - 16 * c, r = [(-b - Math.sqrt(Dl)) / 8, (-b + Math.sqrt(Dl)) / 8], ok = r.filter((x) => x > 0 && x < l / 2), no = r.filter((x) => !(x > 0 && x < l / 2));
      return X({ id: "polyexpr", lv: 2, titre: "La boîte sans couvercle",
        q: "Dans une plaque de carton de " + Q(L, "cm") + " sur " + Q(l, "cm") + ", on découpe un carré de côté " + M("x") + " cm à chaque coin, puis on relève les bords pour former une boîte sans couvercle.",
        parts: [{ label: "Exprime le volume " + M("V(x)") + " sous forme factorisée puis développée.", pts: 2 }, { label: "Pour quelles valeurs de " + M("x") + " la boîte existe-t-elle ?", pts: 1 }, { label: "Calcule " + M("V(" + x0 + ")") + ".", pts: 1 }, { label: "Trouve toutes les autres valeurs de " + M("x") + " qui donnent le même volume (au centième).", pts: 2 }],
        sol: ul([M("V(x) = x(" + L + " - 2x)(" + l + " - 2x) = " + poly([4, -2 * (L + l), L * l, 0])) + ".", M("0 \\lt x \\lt " + l / 2) + " (la largeur " + M(l + " - 2x") + " doit rester positive).", M("V(" + x0 + ") = " + x0 + " \\cdot " + (L - 2 * x0) + " \\cdot " + (l - 2 * x0) + " = " + V0) + " cm³.", M(poly([4, -2 * (L + l), L * l, -V0]) + " = 0") + " a la racine " + M(x0) + " ; division par " + M("(x - " + x0 + ")") + " : " + M(poly([4, b, c]) + " = 0") + ", " + M("x = \\frac{" + -b + " \\pm \\sqrt{" + Dl + "}}{8}") + ", soit " + M("x \\approx " + A(r[0], 2)) + " ou " + M("x \\approx " + A(r[1], 2)) + ". Seule " + M(A(ok[0], 2)) + " convient (" + M(A(no[0], 2)) + " est hors du domaine)."]),
        chk: [[V0, String(V0)], [ok[0], A(ok[0], 2), 0.01], [ok[0] * (L - 2 * ok[0]) * (l - 2 * ok[0]), String(V0), 1e-6]] }); },
    // Retrouver un polynôme à partir de son graphe
    () => { let r, a, y0; do { r = shuffle([-3, -2, -1, 1, 2, 3]).slice(0, 3).sort((x, y) => x - y); a = pk([0.5, -0.5, 1, -1]); y0 = -a * r[0] * r[1] * r[2]; } while (Math.abs(y0) > 7 || Math.abs(y0) < 2 || Number.isInteger(y0) === false);
      const c = [a, -a * (r[0] + r[1] + r[2]), a * (r[0] * r[1] + r[0] * r[2] + r[1] * r[2]), y0], f = (x) => a * (x - r[0]) * (x - r[1]) * (x - r[2]);
      const neg = a > 0 ? "]-\\infty \\,;\\, " + r[0] + "[ \\cup \\,]" + r[1] + " \\,;\\, " + r[2] + "[" : "]" + r[0] + " \\,;\\, " + r[1] + "[ \\cup \\,]" + r[2] + " \\,;\\, +\\infty[";
      return X({ id: "polyexpr", lv: 3, titre: "Retrouver le polynôme",
        q: "Le graphe ci-dessous est celui d'un polynôme " + M("P") + " de degré 3. Ses zéros et son ordonnée à l'origine sont des nombres entiers.", fig: FIG.plot([{ f }], [[r[0], 0, ""], [r[1], 0, ""], [r[2], 0, ""], [0, y0, ""]], { numbers: true, xr: [-5, 5], yr: [-8, 8], step: 2, squash: 0.6 }),
        parts: [{ label: "Lis les zéros et écris " + M("P(x)") + " sous forme factorisée avec un coefficient " + M("a") + " inconnu.", pts: 1 }, { label: "Détermine " + M("a") + " à l'aide de l'ordonnée à l'origine.", pts: 2 }, { label: "Écris " + M("P(x)") + " sous forme développée.", pts: 1 }, { label: "Résous " + M("P(x) \\lt 0") + ".", pts: 1 }],
        sol: ul([M("P(x) = a" + fac(r[0]) + fac(r[1]) + fac(r[2])) + ".", M("P(0) = " + -r[0] * r[1] * r[2] + "a = " + y0) + " (produit des opposés des zéros)" + " : " + M("a = " + FR(a)) + ".", M("P(x) = " + poly(c)) + ".", M("S = " + neg) + " (lu sur le graphe ou par le tableau de signes)."]),
        chk: [[y0 / (-r[0] * r[1] * r[2]), FRp(a)], [pv(c, 0), String(y0)], [pv(c, r[1]) === 0 ? 7 : 0, "7"]] }); },
    // Paramètre : divisibilité, reste
    () => { let a, r2, r3, k; do { a = pk([2, -2, 3, -1]); r2 = R.int(-4, 4); r3 = R.int(-4, 4); k = -(a + r2 + r3); } while (new Set([a, r2, r3]).size < 3 || r2 * r3 === 0 || k === 0 || a * r2 + a * r3 + r2 * r3 === 0);
      const b = a * r2 + a * r3 + r2 * r3, c = -a * r2 * r3, t = pk([1, -3, 4].filter((x) => ![a, r2, r3].includes(x)).concat([5])), cP = [1, k, b, c], rest = pv(cP, t);
      return X({ id: "polydiv", lv: 2, titre: "Trouver le paramètre",
        q: "Soit " + M("P(x) = x^3 + kx^2" + ((t2) => (t2.startsWith("-") ? " - " + t2.slice(1) : " + " + t2))(poly([b, c]))) + ", où " + M("k") + " est un nombre réel.",
        parts: [{ label: "Détermine " + M("k") + " pour que " + M("P(x)") + " soit divisible par " + M(fac(a).slice(1, -1)) + ".", pts: 2 }, { label: "Avec cette valeur, factorise " + M("P(x)") + " complètement.", pts: 2 }, { label: "Sans effectuer la division, donne le reste de la division de " + M("P(x)") + " par " + M(fac(t).slice(1, -1)) + ".", pts: 1 }],
        sol: ul(["Il faut " + M("P(" + a + ") = 0") + " : " + M(a ** 3 + " + " + a * a + "k" + sg(b * a) + sg(c) + " = 0") + " ⟺ " + M("k = " + k) + ".", M("P(x) = " + poly(cP)) + " ; division par " + M(fac(a)) + " : " + M(poly([1, -(r2 + r3), r2 * r3])) + ", d'où " + M("P(x) = " + fac(a) + fac(Math.min(r2, r3)) + fac(Math.max(r2, r3))) + ".", "Le reste est " + M("P(" + t + ") = " + rest) + "."]),
        chk: [[-(a ** 3 + b * a + c) / (a * a), String(k)], [rest, String(rest)]] }); },
  ];
  const RAISONP = [
    () => { const k = pk([4, 9, 16, 25]), w = who();
      return X({ id: "ineq", lv: 1, titre: "Trouve l'erreur",
        q: w + " résout " + M("x^2 > " + k) + " : « " + M("x > " + Math.sqrt(k)) + " ».",
        parts: [{ label: "Teste " + M("x = " + -(Math.sqrt(k) + 1)) + ". Que constates-tu ?", pts: 1 }, { label: "Donne l'ensemble des solutions.", pts: 1 }],
        sol: ul([M("(" + -(Math.sqrt(k) + 1) + ")^2 = " + (Math.sqrt(k) + 1) ** 2 + " > " + k) + " : c'est une solution oubliée.", M("x^2 - " + k + " = (x - " + Math.sqrt(k) + ")(x + " + Math.sqrt(k) + ") > 0") + " : " + M("S = \\,]-\\infty \\,;\\, " + -Math.sqrt(k) + "[ \\cup \\,]" + Math.sqrt(k) + " \\,;\\, +\\infty[") + "."]),
        chk: [[Math.sqrt(k), String(Math.sqrt(k))]] }); },
    () => VF("polydiv", 2, [["« Un polynôme de degré 3 a toujours au moins un zéro réel. »", true, "Ses valeurs vont de " + M("-\\infty") + " à " + M("+\\infty") + " (ou l'inverse) : le graphe coupe l'axe des x."],
      ["« Si " + M("P(2) = 0") + ", alors " + M("(x + 2)") + " divise " + M("P(x)") + ". »", false, "C'est " + M("(x - 2)") + " qui divise " + M("P(x)") + "."],
      ["« Le reste de la division de " + M("P(x)") + " par " + M("(x - a)") + " est " + M("P(a)") + ". »", true, M("P(x) = (x - a)Q(x) + r") + " ; en " + M("x = a") + " : " + M("P(a) = r") + "."],
      ["« Le produit de deux polynômes de degré 2 est de degré 4. »", true, "Les degrés s'additionnent (les coefficients dominants ne s'annulent pas)."],
      ["« Un polynôme de degré 4 a toujours 4 zéros réels. »", false, M("x^4 + 1") + " n'en a aucun."],
      ["« " + M("x^3 - x") + " est négatif pour tout " + M("x \\lt 0") + ". »", false, "Pour " + M("x = -\\frac{1}{2}") + " : " + M("-\\frac{1}{8} + \\frac{1}{2} > 0") + "."]]),
  ];

  // ===================== 2e · 4. Fonctions rationnelles =====================
  const EXR = [
    // Le coût moyen (fonction homographique en situation)
    () => { const F = pk([400, 600, 900, 1200]), c = pk([3, 4, 5, 8]), d = pk([1, 2, 3]), x1 = pk([50, 100]), x2 = pk([200, 300]), xs = F / d, mq = c + pk([0.5, 2.5]), xq = F / (mq - c);
      return X({ id: "homog", lv: 1, titre: "Le coût moyen",
        q: "Un artisan fabrique des tasses. Ses frais fixes sont de " + Q(F, "CHF") + " par mois et chaque tasse lui coûte " + Q(c, "CHF") + " de matière. Le coût moyen d'une tasse, quand il en fabrique " + M("x") + ", est " + M("m(x) = \\frac{" + F + " + " + c + "x}{x}") + ".",
        parts: [{ label: "Calcule " + M("m(" + x1 + ")") + " et " + M("m(" + x2 + ")") + ". Interprète.", pts: 1 }, { label: "Quelle est l'asymptote horizontale du graphe de " + M("m") + " ? Que signifie-t-elle pour l'artisan ?", pts: 2 }, { label: "Combien de tasses doit-il fabriquer pour que le coût moyen soit au plus de " + Q(c + d, "CHF") + " ?", pts: 1 }, { label: "Exprime " + M("x") + " en fonction de " + M("m") + " (fonction réciproque), puis calcule " + M("x") + " pour un coût moyen de " + Q(mq, "CHF") + ".", pts: 2 }],
        sol: ul([M("m(" + x1 + ") = " + N(c + F / x1)) + " CHF, " + M("m(" + x2 + ") = " + N(c + F / x2)) + " CHF : plus il en fabrique, moins chaque tasse coûte.", M("m(x) = " + c + " + \\frac{" + F + "}{x}") + " : asymptote " + M("y = " + c) + ". Le coût moyen s'approche de " + c + " CHF (la matière) sans jamais l'atteindre.", M(c + " + \\frac{" + F + "}{x} \\le " + (c + d)) + " ⟺ " + (Number.isInteger(xs) ? M("x \\ge " + xs) + " tasses." : M("x \\ge \\frac{" + F + "}{" + d + "} \\approx " + N(+xs.toFixed(1))) + " : au moins " + Math.ceil(xs) + " tasses."), /* 26.11 : et non « x ≥ 133.33333333333334 » */ M("m = " + c + " + \\frac{" + F + "}{x}") + " ⟺ " + M("x = \\frac{" + F + "}{m - " + c + "}") + " ; " + M("x = \\frac{" + F + "}{" + N(mq - c) + "} = " + N(xq)) + " tasses."]),
        chk: [[c + F / x1, N(c + F / x1)], [F / d, String(xs)], [F / (mq - c), N(xq)]] }); },
    // Le cycliste (équation rationnelle)
    () => { const [v, dv, dt, d] = pk([[20, 5, 1, 100], [15, 5, 1, 60], [24, 6, 1, 120], [30, 10, 0.5, 60], [40, 10, 0.5, 100]]), o = -v - dv;
      return X({ id: "probrat", lv: 2, titre: "Le cycliste",
        q: "Un cycliste parcourt " + Q(d, "km") + ". S'il roulait " + Q(dv, "km/h") + " plus vite, il mettrait " + (dt === 1 ? "1 heure" : "30 minutes") + " de moins. On note " + M("v") + " sa vitesse (km/h).",
        parts: [{ label: "Exprime la durée du trajet en fonction de " + M("v") + " dans les deux cas, puis écris une équation.", pts: 2 }, { label: "Quelles sont les valeurs interdites ?", pts: 1 }, { label: "Résous l'équation et conclus.", pts: 2 }],
        sol: ul(["Durées " + M("\\frac{" + d + "}{v}") + " et " + M("\\frac{" + d + "}{v + " + dv + "}") + " ; " + M("\\frac{" + d + "}{v} - \\frac{" + d + "}{v + " + dv + "} = " + N(dt)) + ".", M("v \\neq 0") + " et " + M("v \\neq -" + dv) + ".", "On multiplie par " + M("v(v + " + dv + ")") + " : " + M(d * dv + " = " + N(dt) + "v(v + " + dv + ")") + ", soit " + M(poly([dt, dt * dv, -d * dv], "v") + " = 0") + " ; " + M("v = " + v) + " ou " + M("v = " + o) + " (négative, rejetée). Il roule à " + v + " km/h et met " + M(N(d / v)) + " h."]),
        chk: [[d / v - d / (v + dv), N(dt)], [v + o, String(-dv)]] }); },
    // Équation rationnelle, fraction à étages, simplification
    () => { const a = pk([2, 3, 4, 5]);
      return X({ id: "eqrat", lv: 2, titre: "Une solution de trop",
        q: "Soit " + M("a = " + a) + ". On considère l'équation " + M("\\frac{x}{x - " + a + "} + \\frac{" + a + "}{x + " + a + "} = \\frac{" + 2 * a * a + "}{x^2 - " + a * a + "}") + ".",
        parts: [{ label: "Donne les valeurs interdites.", pts: 1 }, { label: "Résous l'équation.", pts: 2 }, { label: "Simplifie " + M("\\frac{1 + \\frac{" + a + "}{x}}{1 - \\frac{" + a * a + "}{x^2}}") + " en précisant les conditions.", pts: 2 }, { label: "Simplifie " + M("\\frac{x^2 - " + a * a + "}{x^2 + " + a + "x}") + ".", pts: 1 }],
        sol: ul([M("x \\neq " + a) + " et " + M("x \\neq -" + a) + " (" + M("x^2 - " + a * a + " = (x - " + a + ")(x + " + a + ")") + ").", "Dénominateur commun : " + M("x(x + " + a + ") + " + a + "(x - " + a + ") = " + 2 * a * a) + " ⟺ " + M("x^2 + " + 2 * a + "x - " + 3 * a * a + " = 0") + " ⟺ " + M("(x - " + a + ")(x + " + 3 * a + ") = 0") + ". " + M("x = " + a) + " est interdite : " + M("S = \\{-" + 3 * a + "\\}") + ".", "On multiplie haut et bas par " + M("x^2") + " : " + M("\\frac{x^2 + " + a + "x}{x^2 - " + a * a + "} = \\frac{x(x + " + a + ")}{(x - " + a + ")(x + " + a + ")} = \\frac{x}{x - " + a + "}") + ", pour " + M("x \\neq 0") + ", " + M("x \\neq \\pm " + a) + ".", M("\\frac{(x - " + a + ")(x + " + a + ")}{x(x + " + a + ")} = \\frac{x - " + a + "}{x}") + " pour " + M("x \\neq 0") + ", " + M("x \\neq -" + a) + "."]),
        chk: [[-3 * a, String(-3 * a)], [-3 * a * (-3 * a + a) + a * (-3 * a - a), String(2 * a * a)]] }); },
    // Inéquation fractionnaire
    () => { let p, q; do { p = R.int(-4, 5); q = R.int(-3, 3); } while (p + q <= 0 || q === 0 || p === 0 || p + 2 * q === 0);
      const z = p + 2 * q;
      return X({ id: "ineqfrac", lv: 3, titre: "Une inéquation fractionnaire",
        q: "On veut résoudre " + M("\\frac{x" + sg(p) + "}{x" + sg(-q) + "} \\le 2") + ".",
        parts: [{ label: "Pourquoi ne peut-on pas simplement multiplier les deux membres par " + M("x" + sg(-q)) + " ?", pts: 1 }, { label: "Ramène l'inéquation à la forme " + M("\\frac{\\ldots}{\\ldots} \\le 0") + ".", pts: 1 }, { label: "Dresse le tableau de signes et donne l'ensemble des solutions.", pts: 2 }],
        sol: ul(["Son signe dépend de " + M("x") + " : s'il est négatif, le sens de l'inégalité change.", M("\\frac{x" + sg(p) + " - 2(x" + sg(-q) + ")}{x" + sg(-q) + "} = \\frac{" + lin(-1, z) + "}{x" + sg(-q) + "} \\le 0") + ".", "Le numérateur s'annule en " + M(z) + " (positif avant, négatif après), le dénominateur en " + M(q) + " (valeur interdite). " + M("S = \\,]-\\infty \\,;\\, " + q + "[ \\cup [" + z + " \\,;\\, +\\infty[") + "."]),
        chk: [[z, String(z)], [((z + 1 + p) / (z + 1 - q) <= 2 && (q - 0.5 + p) / (q - 0.5 - q) <= 2 && !((q + 0.5 + p) / (q + 0.5 - q) <= 2)) ? 1 : 0, "1"]] }); },
    // Fonction homographique et sa réciproque
    () => { let a, b, c, x1; do { a = pk([2, 3, -2]); c = pk([-3, -1, 2, 4]); b = R.int(-6, 6); x1 = R.int(-5, 5); } while (b === a * c || b === 0 || x1 === 0 || x1 === -c || (a * x1 + b) % (x1 + c) !== 0 || a * x1 + b === 0);
      const k = (a * x1 + b) / (x1 + c), f = (x) => (a * x + b) / (x + c);
      return X({ id: "homogrec", lv: 2, titre: "Fonction homographique",
        q: "Soit " + M("f(x) = \\frac{" + lin(a, b) + "}{x" + sg(c) + "}") + ".", fig: FIG.plot([{ f }], [], { numbers: true, xr: [-8, 8], yr: [-8, 8], step: 2, squash: 0.7, vlines: [-c] }),
        parts: [{ label: "Donne le domaine de " + M("f") + " et les équations des asymptotes.", pts: 2 }, { label: "Calcule le zéro de " + M("f") + " et son ordonnée à l'origine.", pts: 1 }, { label: "Détermine la fonction réciproque " + M("f^{-1}") + " et son domaine.", pts: 2 }, { label: "Pour quel " + M("x") + " a-t-on " + M("f(x) = " + k) + " ? Utilise " + M("f^{-1}") + ".", pts: 1 }],
        sol: ul([M("D = \\mathbb{R} \\setminus \\{" + -c + "\\}") + " ; asymptote verticale " + M("x = " + -c) + ", horizontale " + M("y = " + a) + " (quotient des coefficients de " + M("x") + ").", "Zéro " + M(FR(-b / a)) + " ; " + M("f(0) = " + FR(b / c)) + ".", M("y(x" + sg(c) + ") = " + lin(a, b)) + " ⟺ " + M("x(y" + sg(-a) + ") = " + lin(-c, b, "y")) + " : " + M("f^{-1}(x) = \\frac{" + lin(-c, b) + "}{x" + sg(-a) + "}") + ", domaine " + M("\\mathbb{R} \\setminus \\{" + a + "\\}") + ".", M("f^{-1}(" + k + ") = \\frac{" + (b - c * k) + "}{" + (k - a) + "} = " + x1) + "."]),
        chk: [[(b - c * k) / (k - a), String(x1)], [f((b - c * 7) / (7 - a)), "7", 1e-9]] }); },
  ];
  const RAISONR = [
    () => { const a = pk([2, 3, 4]), w = who();
      return X({ id: "eqrat", lv: 1, titre: "Trouve l'erreur",
        q: w + " résout " + M("\\frac{x^2}{x - " + a + "} = \\frac{" + a * a + "}{x - " + a + "}") + " : « " + M("x^2 = " + a * a) + ", donc " + M("S = \\{-" + a + " \\,;\\, " + a + "\\}") + " ».",
        parts: [{ label: "Quelle étape a été oubliée ?", pts: 1 }, { label: "Donne le bon ensemble des solutions.", pts: 1 }],
        sol: ul(["Les valeurs interdites : " + M("x \\neq " + a) + ".", M(a) + " est interdite : " + M("S = \\{-" + a + "\\}") + "."]),
        chk: [[-a, String(-a)]] }); },
    () => VF("fracrat", 2, [["« " + M("\\frac{x + 3}{x + 5} = \\frac{3}{5}") + " (on simplifie par " + M("x") + "). »", false, "On ne simplifie que des facteurs : pour " + M("x = 1") + ", " + M("\\frac{4}{6} \\neq \\frac{3}{5}") + "."],
      ["« " + M("\\frac{x^2 - 1}{x - 1} = x + 1") + " pour tout " + M("x") + ". »", false, "Seulement pour " + M("x \\neq 1") + " : en 1, la fraction n'est pas définie."],
      ["« La fonction " + M("f(x) = \\frac{2x + 1}{x - 3}") + " a pour asymptote horizontale " + M("y = 2") + ". »", true, M("f(x) = 2 + \\frac{7}{x - 3}") + " ; le second terme tend vers 0."],
      ["« Une fonction homographique est bijective de son domaine vers " + M("\\mathbb{R}") + ". »", false, "Elle n'atteint jamais la valeur de l'asymptote horizontale : vers " + M("\\mathbb{R}") + " privé de cette valeur."],
      ["« " + M("\\frac{1}{x} \\lt 1") + " équivaut à " + M("x > 1") + ". »", false, "Les nombres négatifs sont aussi solutions : " + M("S = \\,]-\\infty \\,;\\, 0[ \\cup \\,]1 \\,;\\, +\\infty[") + "."]]),
  ];

  RICH.cart2c = { ids: ["droites", "cart", "droitesinter", "cercle", "cercletan"], track: "col", label: "Équations cartésiennes", ex: EXC, raison: RAISONC, minutes: 45 };
  RICH.poly2c = { ids: ["ineq", "polydiv", "polyfact", "polyexpr"], track: "col", label: "Fonctions polynomiales", ex: EXP, raison: RAISONP, minutes: 45 };
  RICH.rat2c = { ids: ["ineqfrac", "valint", "fracrat", "fracetage", "eqrat", "probrat", "homog", "homogrec"], track: "col", label: "Fonctions rationnelles", ex: EXR, raison: RAISONR, minutes: 45 };
})();

// 2e Collège · 5. Exponentielles, 6. Composition et réciproque, 7. Logarithmes (23.11).
(function () {
  const { N, A, Q, pk, FR, lin, sg, par, X, ul, who, VF } = RX;
  const FRp = (v) => FR(v).replace(/\\frac\{(\d+)\}\{(\d+)\}/, "$1/$2");
  const lg = Math.log10;

  // ===================== 5. Exponentielles =====================
  const EXE = [
    // Le placement (intérêts composés, comparaison, doublement par essais)
    () => { const C0 = pk([2000, 5000, 8000, 10000]), t = pk([2, 2.5, 3, 4]), n = pk([5, 8, 10]), Cn = C0 * (1 + t / 100) ** n, Cs = C0 * (1 + (n * t) / 100), nd = Math.ceil(Math.log(2) / Math.log(1 + t / 100));
      return X({ id: "modexp", lv: 1, titre: "Le placement",
        q: "On place " + Q(C0, "CHF") + " à " + N(t).replace("{,}", ",") + " % d'intérêts composés par an (les intérêts s'ajoutent au capital chaque année).",
        parts: [{ label: "Exprime le capital " + M("C(n)") + " après " + M("n") + " années.", pts: 1 }, { label: "Calcule le capital après " + n + " ans (au centime).", pts: 1 }, { label: "Avec des intérêts simples (" + N(t).replace("{,}", ",") + " % du capital de départ chaque année), combien aurait-on après " + n + " ans ? Compare.", pts: 1 }, { label: "Par essais successifs, après combien d'années entières le capital aura-t-il doublé ?", pts: 2 }],
        sol: ul([M("C(n) = " + N(C0) + " \\cdot " + N(1 + t / 100) + "^n") + " (fonction exponentielle de base " + M(N(1 + t / 100)) + ").", M("C(" + n + ") \\approx " + A(Cn, 2)) + " CHF.", M(N(C0) + " + " + n + " \\cdot " + N((C0 * t) / 100) + " = " + N(Cs)) + " CHF : moins que les intérêts composés (les intérêts rapportent eux aussi des intérêts).", M("C(" + (nd - 1) + ") \\approx " + A(C0 * (1 + t / 100) ** (nd - 1), 2)) + " < " + N(2 * C0) + " et " + M("C(" + nd + ") \\approx " + A(C0 * (1 + t / 100) ** nd, 2)) + " ≥ " + N(2 * C0) + " : après " + nd + " ans."]),
        chk: [[Cn, A(Cn, 2), 0.01], [Cs, N(Cs)], [(1 + t / 100) ** nd >= 2 && (1 + t / 100) ** (nd - 1) < 2 ? nd : -1, String(nd)]] }); },
    // Le médicament (décroissance, modèle à partir de deux mesures)
    () => { const D0 = pk([400, 500, 800]), p = pk([20, 25, 30]), b = 1 - p / 100, t1 = 2, t2 = 4, q1 = D0 * b ** t1, q2 = D0 * b ** t2, h = pk([3, 5]), qh = D0 * b ** h;
      return X({ id: "modexp", lv: 2, titre: "Le médicament",
        q: "Après une injection, la quantité de médicament dans le sang diminue de façon exponentielle : " + M("Q(t) = Q_0 \\cdot b^t") + " (" + M("t") + " en heures). On mesure " + Q(q1, "mg") + " après " + t1 + " h et " + Q(q2, "mg") + " après " + t2 + " h.",
        parts: [{ label: "Calcule " + M("b") + " (indice : " + M("\\frac{Q(" + t2 + ")}{Q(" + t1 + ")}") + ").", pts: 2 }, { label: "Calcule la dose injectée " + M("Q_0") + ".", pts: 1 }, { label: "De quel pourcentage la quantité diminue-t-elle chaque heure ?", pts: 1 }, { label: "Quelle quantité reste-t-il après " + h + " h (au dixième de mg) ?", pts: 1 }],
        sol: ul([M("\\frac{Q_0 b^{" + t2 + "}}{Q_0 b^{" + t1 + "}} = b^2 = \\frac{" + N(q2) + "}{" + N(q1) + "} = " + N(b * b)) + ", d'où " + M("b = " + N(b)) + " (" + M("b > 0") + ").", M("Q_0 = \\frac{" + N(q1) + "}{" + N(b) + "^2} = " + N(D0)) + " mg.", M("1 - " + N(b) + " = " + N(p / 100)) + " : " + p + " % par heure.", M("Q(" + h + ") = " + D0 + " \\cdot " + N(b) + "^{" + h + "} \\approx " + A(qh, 1)) + " mg."]),
        chk: [[Math.sqrt(q2 / q1), N(b)], [q1 / (b * b), String(D0)], [qh, A(qh, 1), 0.1]] }); },
    // Exposants fractionnaires
    () => { const [base, e] = pk([[8, 3], [27, 3], [16, 4], [32, 5]]), r = Math.round(base ** (1 / e)), k = pk([2, 3]), m = pk([2, 3]), n = pk([2, 5]);
      return X({ id: "expfrac", lv: 2, titre: "Exposants fractionnaires",
        q: "Sans calculatrice.",
        parts: [{ label: "Calcule " + M(base + "^{\\frac{" + k + "}{" + e + "}}") + " et " + M(base + "^{-\\frac{1}{" + e + "}}") + ".", pts: 2 }, { label: "Écris " + M("\\sqrt[" + n + "]{x^{" + m + "}} \\cdot \\sqrt{x}") + " sous la forme " + M("x^r") + " (" + M("x > 0") + ").", pts: 1 }, { label: "Résous " + M(r + "^x = " + base + "\\sqrt{" + r + "}") + ".", pts: 2 }],
        sol: ul([M(base + "^{\\frac{" + k + "}{" + e + "}} = (\\sqrt[" + e + "]{" + base + "})^{" + k + "} = " + r + "^{" + k + "} = " + r ** k) + " ; " + M(base + "^{-\\frac{1}{" + e + "}} = \\frac{1}{" + r + "}") + ".", M("x^{\\frac{" + m + "}{" + n + "}} \\cdot x^{\\frac{1}{2}} = x^{" + FR(m / n + 0.5) + "}") + ".", M(base + "\\sqrt{" + r + "} = " + r + "^{" + e + "} \\cdot " + r + "^{\\frac{1}{2}} = " + r + "^{" + FR(e + 0.5) + "}") + " : " + M("x = " + FR(e + 0.5)) + "."]),
        chk: [[base ** (k / e), String(r ** k), 1e-9], [m / n + 0.5, FRp(m / n + 0.5)], [Math.log(base * Math.sqrt(r)) / Math.log(r), FRp(e + 0.5), 1e-9]] }); },
    // Lecture du graphe d'une exponentielle
    () => { const a = pk([1, 2, 3]), b = pk([2, 3, 0.5]), f = (x) => a * b ** x, x3 = b > 1 ? 3 : -3, y3 = f(x3);
      return X({ id: "expo", lv: 2, titre: "Lire une exponentielle",
        q: "Le graphe ci-dessous est celui de " + M("f(x) = a \\cdot b^x") + ". Il passe par deux points à coordonnées entières, en " + M("x = 0") + " et en " + M("x = 1") + ".", fig: FIG.plot([{ f }], [[0, a, ""], [1, f(1), ""]], { numbers: true, xr: [-4, 4], yr: [-1, 8], squash: 0.8 }),
        parts: [{ label: "Lis " + M("a") + " et " + M("b") + ". La fonction est-elle croissante ou décroissante ?", pts: 2 }, { label: "Quelle est l'asymptote du graphe ?", pts: 1 }, { label: "Résous " + M("f(x) = " + N(y3)) + " sans calculatrice.", pts: 1 }, { label: "Donne l'expression de la fonction dont le graphe est le symétrique de celui de " + M("f") + " par rapport à l'axe des ordonnées.", pts: 1 }],
        sol: ul([M("f(0) = a = " + a) + ", " + M("f(1) = ab = " + N(f(1))) + " : " + M("b = " + N(b)) + " ; " + (b > 1 ? "croissante (" + M("b > 1") + ")." : "décroissante (" + M("0 \\lt b \\lt 1") + ")."), "L'axe des abscisses " + M("y = 0") + " (du côté " + (b > 1 ? "gauche" : "droit") + ").", M(a + " \\cdot " + N(b) + "^x = " + N(y3)) + " ⟺ " + M(N(b) + "^x = " + N(y3 / a)) + " ⟺ " + M("x = " + x3) + ".", M("g(x) = f(-x) = " + a + " \\cdot \\left(" + FR(1 / b) + "\\right)^x") + "."]),
        chk: [[f(x3), N(y3)], [1 / b, FRp(1 / b)]] }); },
  ];
  const RAISONE = [
    () => { const a = pk([2, 3, 5]), b = pk([3, 4, 7]), x = pk([2, 3]), w = who();
      return X({ id: "expo", lv: 1, titre: "Trouve l'erreur",
        q: w + " écrit : « " + M(a + " \\cdot " + b + "^x = " + a * b + "^x") + " ».",
        parts: [{ label: "Teste avec " + M("x = " + x) + ".", pts: 1 }, { label: "Explique l'erreur.", pts: 1 }],
        sol: ul([M(a + " \\cdot " + b + "^" + x + " = " + a * b ** x) + " mais " + M(a * b + "^" + x + " = " + (a * b) ** x) + ".", "L'exposant ne porte que sur " + b + ", pas sur le facteur " + a + "."]),
        chk: [[a * b ** x, String(a * b ** x)]] }); },
    () => VF("expo", 1, [["« " + M("f(x) = \\left(\\frac{1}{2}\\right)^x") + " est décroissante. »", true, "Base entre 0 et 1."],
      ["« " + M("2^x") + " peut être négatif. »", false, "Une exponentielle de base positive est toujours strictement positive."],
      ["« Deux hausses de 5 % font une hausse de 10 %. »", false, M("1{,}05^2 = 1{,}1025") + " : 10,25 %."],
      ["« " + M("8^{\\frac{1}{3}} = 2") + ". »", true, M("2^3 = 8") + "."],
      ["« " + M("a^0 = 1") + " pour tout " + M("a > 0") + ". »", true, M("a^0 = \\frac{a^n}{a^n} = 1") + "."],
      ["« Le graphe de " + M("3^x") + " coupe l'axe des abscisses. »", false, "Il s'en approche sans jamais l'atteindre (asymptote)."]]),
  ];

  // ===================== 6. Composition et réciproque =====================
  const EXF = [
    // Composer
    () => { let a, b, c, x1, v; do { a = pk([2, 3, -2]); b = pk([-3, -1, 1, 4]); c = pk([-4, -1, 2, 5]); x1 = pk([-2, 2, 3]); v = pk([1, 2, 3]); } while ((a * x1 + b) ** 2 + c === 0 || a * (x1 * x1 + c) + b === 0 || a * c + b === 0 || v * v + c === 0 || v === b || v === -b || a * x1 + b === 0 || x1 * x1 + c === 0);
      const gf = (x) => (a * x + b) ** 2 + c, fg = (x) => a * (x * x + c) + b, target = v * v + c, s1 = (v - b) / a, s2 = (-v - b) / a;
      return X({ id: "compo", lv: 1, titre: "Composer deux fonctions",
        q: "Soit " + M("f(x) = " + lin(a, b)) + " et " + M("g(x) = x^2" + sg(c)) + ".",
        parts: [{ label: "Calcule " + M("(g \\circ f)(" + x1 + ")") + " et " + M("(f \\circ g)(" + x1 + ")") + ".", pts: 1 }, { label: "Donne les expressions de " + M("(g \\circ f)(x)") + " et " + M("(f \\circ g)(x)") + ". La composition est-elle commutative ?", pts: 2 }, { label: "Résous " + M("(g \\circ f)(x) = " + target) + ".", pts: 2 }],
        sol: ul([M("f(" + x1 + ") = " + (a * x1 + b)) + ", " + M("g(" + (a * x1 + b) + ") = " + gf(x1)) + " ; " + M("g(" + x1 + ") = " + (x1 * x1 + c)) + ", " + M("f(" + (x1 * x1 + c) + ") = " + fg(x1)) + ".", M("(g \\circ f)(x) = (" + lin(a, b) + ")^2" + sg(c)) + " ; " + M("(f \\circ g)(x) = " + a + "(x^2" + sg(c) + ")" + sg(b) + " = " + a + "x^2" + sg(a * c + b)) + ". Non : les résultats diffèrent.", M("(" + lin(a, b) + ")^2 = " + v * v) + " ⟺ " + M(lin(a, b) + " = \\pm " + v) + " : " + M("x = " + FR(s1)) + " ou " + M("x = " + FR(s2)) + "."]),
        chk: [[gf(x1), String(gf(x1))], [fg(x1), String(fg(x1))], [gf(s1), String(target), 1e-9], [s2, FRp(s2)]] }); },
    // Décomposer et domaine
    () => { const a = pk([2, 3, 4]), b = pk([-8, -6, 6]), c = pk([1, 2, 5]), x0 = -b / a, xv = pk([5, 6, 7]), val = Math.sqrt(a * xv + b) - c;
      return X({ id: "decomp", lv: 2, titre: "Décomposer une fonction",
        q: "Soit " + M("h(x) = \\sqrt{" + lin(a, b) + "}" + sg(-c)) + ".",
        parts: [{ label: "Écris " + M("h") + " comme composée de deux fonctions " + M("f") + " et " + M("g") + " : " + M("h = g \\circ f") + ".", pts: 1 }, { label: "Détermine le domaine de " + M("h") + ".", pts: 1 }, { label: "Calcule " + M("h(" + xv + ")") + " (au centième).", pts: 1 }, { label: "Pour quel " + M("x") + " a-t-on " + M("h(x) = " + (2 * c)) + " ?", pts: 2 }],
        sol: ul(["Par exemple " + M("f(x) = " + lin(a, b)) + " puis " + M("g(x) = \\sqrt{x}" + sg(-c)) + " (on calcule d'abord " + M(lin(a, b)) + ").", M(lin(a, b) + " \\ge 0") + " ⟺ " + M("x \\ge " + FR(x0)) + " : " + M("D = [" + FR(x0) + " \\,;\\, +\\infty[") + ".", M("h(" + xv + ") = \\sqrt{" + (a * xv + b) + "}" + sg(-c) + " \\approx " + A(val, 2)) + ".", M("\\sqrt{" + lin(a, b) + "} = " + 3 * c) + " ⟺ " + M(lin(a, b) + " = " + 9 * c * c) + " ⟺ " + M("x = " + FR((9 * c * c - b) / a)) + " (dans le domaine)."]),
        chk: [[val, A(val, 2), 0.01], [(9 * c * c - b) / a, FRp((9 * c * c - b) / a)]] }); },
    // Le parking (fonction définie par morceaux)
    () => { const g = pk([0.5, 1]), p1 = pk([2, 3]), p2 = pk([1.5, 2]), f = (t) => (t <= g ? 0 : t <= 3 ? p1 * (t - g) : p1 * (3 - g) + p2 * (t - 3)), tq = pk([2, 2.5]), tr = pk([5, 6]), pay = f(tr);
      return X({ id: "morceaux", lv: 2, titre: "Le tarif du parking",
        q: "Un parking est gratuit pendant " + (g === 1 ? "la première heure" : "la première demi-heure") + ". Ensuite, il coûte " + Q(p1, "CHF") + " par heure jusqu'à 3 h de stationnement, puis " + Q(p2, "CHF") + " par heure au-delà (tarif proportionnel au temps).",
        parts: [{ label: "Écris le prix " + M("P(t)") + " (" + M("t") + " en heures) comme fonction définie par morceaux.", pts: 2 }, { label: "Calcule " + M("P(" + N(tq) + ")") + " et " + M("P(" + tr + ")") + ".", pts: 1 }, { label: "La fonction est-elle continue en " + M("t = 3") + " ? Justifie.", pts: 1 }, { label: "Un automobiliste a payé " + Q(pay, "CHF") + ". Combien de temps est-il resté ?", pts: 1 }],
        sol: ul([M("P(t) = 0") + " si " + M("0 \\le t \\le " + N(g)) + " ; " + M(p1 + "(t - " + N(g) + ")") + " si " + M(N(g) + " \\lt t \\le 3") + " ; " + M(N(p1 * (3 - g)) + " + " + N(p2) + "(t - 3)") + " si " + M("t > 3") + ".", M("P(" + N(tq) + ") = " + N(f(tq))) + " CHF ; " + M("P(" + tr + ") = " + N(pay)) + " CHF.", "Oui : les deux morceaux donnent " + M(N(p1 * (3 - g))) + " en " + M("t = 3") + ".", "Plus que " + N(p1 * (3 - g)) + " CHF, donc " + M("t > 3") + " : " + M(N(p1 * (3 - g)) + " + " + N(p2) + "(t - 3) = " + N(pay)) + ", " + M("t = " + tr) + " h."]),
        chk: [[f(tq), N(f(tq))], [3 + (pay - p1 * (3 - g)) / p2, String(tr)]] }); },
    // Tolérance de fabrication (valeur absolue)
    () => { const L = pk([40, 50, 80]), e = pk([0.2, 0.5]), m = pk([0.3, 0.6, 0.1]), vals = [L - 0.7, L + e, L - m, L + 0.05].map((v) => Math.round(v * 100) / 100);
      return X({ id: "absval", lv: 2, titre: "La pièce usinée",
        q: "Une pièce doit mesurer " + Q(L, "mm") + " avec une tolérance de " + Q(e, "mm") + " : sa longueur " + M("x") + " doit vérifier " + M("|x - " + L + "| \\le " + N(e)) + ".",
        parts: [{ label: "Écris cette condition sous forme d'intervalle.", pts: 1 }, { label: "Les pièces mesurant " + vals.map((v) => Q(v, "mm")).join(", ") + " sont-elles acceptées ?", pts: 2 }, { label: "Résous " + M("|2x - " + 2 * L + "| = " + N(3 * e)) + " et interprète.", pts: 2 }],
        sol: ul([M("-" + N(e) + " \\le x - " + L + " \\le " + N(e)) + " ⟺ " + M("x \\in [" + N(L - e) + " \\,;\\, " + N(L + e) + "]") + ".", vals.map((v) => N(v).replace("{,}", ",") + (Math.abs(v - L) <= e + 1e-9 ? " oui" : " non")).join(" ; ") + " (on compare l'écart " + M("|x - " + L + "|") + " à " + N(e).replace("{,}", ",") + ").", M("|2x - " + 2 * L + "| = 2|x - " + L + "| = " + N(3 * e)) + " ⟺ " + M("|x - " + L + "| = " + N(1.5 * e)) + " : " + M("x = " + N(L - 1.5 * e)) + " ou " + M("x = " + N(L + 1.5 * e)) + " ; deux pièces à " + N(1.5 * e).replace("{,}", ",") + " mm de la cote, refusées."]),
        chk: [[L + 1.5 * e, N(L + 1.5 * e)], [L - e, N(L - e)]] }); },
    // Réciproque d'une restriction
    () => { let a, b, y1, x1; do { a = pk([-2, 1, 2, 3]); b = pk([-4, -1, 3, 5]); y1 = b + pk([4, 9, 16]); x1 = a + Math.sqrt(y1 - b); } while (x1 === 0 || y1 === 0 || b === -1);
      return X({ id: "recip", lv: 3, titre: "Restreindre pour inverser",
        q: "Soit " + M("f(x) = (x" + sg(-a) + ")^2" + sg(b)) + ".",
        parts: [{ label: "Montre que " + M("f") + " n'est pas injective sur " + M("\\mathbb{R}") + " (donne deux nombres qui ont la même image).", pts: 1 }, { label: "Sur quel intervalle " + M("[a \\,;\\, +\\infty[") + " la fonction est-elle bijective vers " + M("[" + b + " \\,;\\, +\\infty[") + " ?", pts: 1 }, { label: "Détermine la réciproque de cette restriction.", pts: 2 }, { label: "Calcule " + M("f^{-1}(" + y1 + ")") + " et vérifie.", pts: 1 }],
        sol: ul([M("f(" + (a - 1) + ") = f(" + (a + 1) + ") = " + (1 + b)) + " (symétrie par rapport à " + M("x = " + a) + ").", "Sur " + M("[" + a + " \\,;\\, +\\infty[") + " (à droite du sommet " + M("(" + a + " \\,;\\, " + b + ")") + "), " + M("f") + " est strictement croissante.", M("y = (x" + sg(-a) + ")^2" + sg(b)) + " ⟺ " + M("x" + sg(-a) + " = \\sqrt{y" + sg(-b) + "}") + " (racine positive car " + M("x \\ge " + a) + ") : " + M("f^{-1}(x) = " + a + " + \\sqrt{x" + sg(-b) + "}") + ", pour " + M("x \\ge " + b) + ".", M("f^{-1}(" + y1 + ") = " + a + " + \\sqrt{" + (y1 - b) + "} = " + x1) + " ; " + M("f(" + x1 + ") = " + (x1 - a) ** 2 + sg(b) + " = " + y1) + " ✓."]),
        chk: [[x1, String(x1)], [(x1 - a) ** 2 + b, String(y1)]] }); },
  ];
  const RAISONF = [
    () => { const w = who(), x = pk([2, 3]);
      return X({ id: "compo", lv: 1, titre: "Trouve l'erreur",
        q: "Avec " + M("f(x) = x + 1") + " et " + M("g(x) = x^2") + ", " + w + " écrit : « " + M("(g \\circ f)(x) = g(x) \\cdot f(x) = x^3 + x^2") + " ».",
        parts: [{ label: "Calcule " + M("(g \\circ f)(" + x + ")") + " directement et avec la formule de " + w + ".", pts: 1 }, { label: "Donne la bonne expression.", pts: 1 }],
        sol: ul([M("g(f(" + x + ")) = g(" + (x + 1) + ") = " + (x + 1) ** 2) + ", mais " + M(x + "^3 + " + x + "^2 = " + (x ** 3 + x * x)) + ".", "Composer, c'est appliquer " + M("g") + " au résultat de " + M("f") + " : " + M("(g \\circ f)(x) = (x + 1)^2") + "."]),
        chk: [[(x + 1) ** 2, String((x + 1) ** 2)]] }); },
    () => VF("bijection", 2, [["« " + M("|a + b| = |a| + |b|") + " pour tous réels " + M("a, b") + ". »", false, M("|3 + (-3)| = 0 \\neq 6") + "."],
      ["« " + M("f(x) = x^2") + " est injective sur " + M("\\mathbb{R}") + ". »", false, M("f(-2) = f(2)") + "."],
      ["« " + M("(f \\circ f^{-1})(x) = x") + " pour tout " + M("x") + " du domaine de " + M("f^{-1}") + ". »", true, "C'est la définition de la réciproque."],
      ["« Le graphe de " + M("f^{-1}") + " est le symétrique de celui de " + M("f") + " par rapport à la droite " + M("y = x") + ". »", true, "On échange les coordonnées de chaque point."],
      ["« " + M("|-x| = x") + " pour tout réel " + M("x") + ". »", false, "Pour " + M("x = -3") + " : " + M("|3| = 3 \\neq -3") + "."],
      ["« Une fonction strictement croissante sur un intervalle y est injective. »", true, "Deux nombres différents ont des images différentes."]]),
  ];

  // ===================== 7. Logarithmes =====================
  const EXL = [
    // Doubler un placement
    () => { const t = pk([2, 3, 4, 5]), C0 = pk([3000, 5000]), S = pk([8000, 10000]), n2 = Math.log(2) / Math.log(1 + t / 100), nS = Math.log(S / C0) / Math.log(1 + t / 100);
      return X({ id: "log", lv: 1, titre: "Quand le capital double-t-il ?",
        q: "Un capital de " + Q(C0, "CHF") + " est placé à " + t + " % d'intérêts composés : " + M("C(n) = " + N(C0) + " \\cdot " + N(1 + t / 100) + "^n") + ".",
        parts: [{ label: "Écris l'équation qui donne le temps de doublement et résous-la avec les logarithmes (au centième).", pts: 2 }, { label: "Le temps de doublement dépend-il du capital de départ ? Justifie.", pts: 1 }, { label: "Après combien d'années entières le capital dépasse-t-il " + Q(S, "CHF") + " ?", pts: 2 }],
        sol: ul([M(N(C0) + " \\cdot " + N(1 + t / 100) + "^n = " + N(2 * C0)) + " ⟺ " + M(N(1 + t / 100) + "^n = 2") + " ⟺ " + M("n = \\frac{\\log 2}{\\log " + N(1 + t / 100) + "} \\approx " + A(n2, 2)) + " ans.", "Non : " + M("C_0") + " se simplifie, il reste " + M(N(1 + t / 100) + "^n = 2") + ".", M("n > \\frac{\\log(" + N(S) + " : " + N(C0) + ")}{\\log " + N(1 + t / 100) + "} \\approx " + A(nS, 2)) + " : après " + Math.ceil(nS) + " ans."]),
        chk: [[n2, A(n2, 2), 0.01], [Math.ceil(nS), String(Math.ceil(nS))]] }); },
    // Les décibels
    () => { const L1 = pk([60, 70, 80]), k = pk([2, 4, 10]), dL = pk([20, 30]), add = 10 * lg(k);
      return X({ id: "log", lv: 2, titre: "Les décibels",
        q: "Le niveau sonore (en dB) d'un son d'intensité " + M("I") + " est " + M("L = 10 \\log\\left(\\frac{I}{I_0}\\right)") + ", où " + M("I_0 = 10^{-12}") + " W/m² est le seuil d'audition. Une tondeuse produit " + Q(L1, "dB") + ".",
        parts: [{ label: "Calcule l'intensité " + M("I") + " de la tondeuse.", pts: 1 }, { label: "Quel est le niveau sonore de " + k + " tondeuses identiques ensemble (au dixième de dB) ?", pts: 2 }, { label: "Par combien l'intensité est-elle multipliée quand le niveau augmente de " + dL + " dB ?", pts: 1 }],
        sol: ul([M("\\log\\left(\\frac{I}{I_0}\\right) = " + L1 / 10) + " ⟺ " + M("I = 10^{" + L1 / 10 + "} \\cdot 10^{-12} = 10^{" + (L1 / 10 - 12) + "}") + " W/m².", M("10 \\log\\left(\\frac{" + k + "I}{I_0}\\right) = 10\\log " + k + " + " + L1 + " \\approx " + A(L1 + add, 1)) + " dB (et non " + k * L1 + " dB !).", M("10^{" + dL / 10 + "} = " + N(10 ** (dL / 10))) + " : l'intensité est multipliée par " + N(10 ** (dL / 10)).replace(/\\text\{'\}/g, "'") + "."]),
        chk: [[L1 + add, A(L1 + add, 1), 0.1], [10 ** (dL / 10), String(10 ** (dL / 10))]] }); },
    // Équation logarithmique, changement de base
    () => { const [x0, d, k] = pk([[4, 2, 3], [8, 4, 5], [4, 3, 2], [8, 6, 4], [16, 8, 7]]), c = pk([5, 7, 20, 40]), b = pk([2, 3]), sol = Math.log(c) / Math.log(b), m = pk([48, 80, 24]);
      return X({ id: "logbase", lv: 2, titre: "Équations et changement de base",
        q: "Résous ou calcule.",
        parts: [{ label: M("\\log_2(x) + \\log_2(x - " + d + ") = " + k) + " (attention au domaine).", pts: 2 }, { label: M(b + "^x = " + c) + " (au millième).", pts: 1 }, { label: "Calcule " + M("\\log_2(" + m + ")") + " avec le changement de base (au millième), puis vérifie qu'il est entre deux entiers que tu préciseras.", pts: 2 }],
        sol: ul(["Domaine " + M("x > " + d) + ". " + M("\\log_2(x(x - " + d + ")) = " + k) + " ⟺ " + M("x^2 - " + d + "x - " + 2 ** k + " = 0") + " ⟺ " + M("x = " + x0) + " ou " + M("x = " + (d - x0)) + " (hors du domaine) : " + M("S = \\{" + x0 + "\\}") + ".", M("x = \\frac{\\log " + c + "}{\\log " + b + "} \\approx " + A(sol, 3)) + ".", M("\\log_2(" + m + ") = \\frac{\\log " + m + "}{\\log 2} \\approx " + A(Math.log2(m), 3)) + " ; " + M("2^{" + Math.floor(Math.log2(m)) + "} = " + 2 ** Math.floor(Math.log2(m)) + " \\lt " + m + " \\lt " + 2 ** Math.ceil(Math.log2(m)) + " = 2^{" + Math.ceil(Math.log2(m)) + "}") + "."]),
        chk: [[x0, String(x0)], [x0 * (x0 - d), String(2 ** k)], [sol, A(sol, 3), 0.001], [Math.log2(m), A(Math.log2(m), 3), 0.001]] }); },
    // Le pH
    () => { const c1 = pk([2, 3, 5]), e1 = pk([3, 4, 5]), H = c1 * 10 ** -e1, ph = -lg(H), ph2 = pk([2.5, 3.5, 6.2]), H2 = 10 ** -ph2, f = pk([10, 100]);
      return X({ id: "log", lv: 2, titre: "Le pH d'une solution",
        q: "Le pH d'une solution est " + M("\\text{pH} = -\\log[\\text{H}^+]") + ", où " + M("[\\text{H}^+]") + " est la concentration en ions hydrogène (mol/L).",
        parts: [{ label: "Calcule le pH d'une solution où " + M("[\\text{H}^+] = " + c1 + " \\cdot 10^{-" + e1 + "}") + " (au centième).", pts: 1 }, { label: "Une boisson a un pH de " + N(ph2).replace("{,}", ",") + ". Calcule sa concentration (notation scientifique, 3 chiffres significatifs).", pts: 2 }, { label: "On dilue une solution " + f + " fois (la concentration est divisée par " + f + "). Comment varie le pH ? Justifie avec une propriété du logarithme.", pts: 1 }],
        sol: ul([M("-\\log(" + c1 + " \\cdot 10^{-" + e1 + "}) = " + e1 + " - \\log " + c1 + " \\approx " + A(ph, 2)) + ".", M("[\\text{H}^+] = 10^{-" + N(ph2) + "} \\approx " + A(H2 * 10 ** Math.ceil(ph2), 2) + " \\cdot 10^{-" + Math.ceil(ph2) + "}") + " mol/L.", M("-\\log\\left(\\frac{c}{" + f + "}\\right) = -\\log c + \\log " + f + " = \\text{pH} + " + lg(f)) + " : le pH augmente de " + lg(f) + "."]),
        chk: [[ph, A(ph, 2), 0.01], [H2 * 10 ** Math.ceil(ph2), A(H2 * 10 ** Math.ceil(ph2), 2), 0.01]] }); },
  ];
  const RAISONL = [
    () => { const a = pk([2, 5]), b = pk([3, 8]), w = who();
      return X({ id: "log", lv: 1, titre: "Trouve l'erreur",
        q: w + " écrit : « " + M("\\log(" + a + " + " + b + ") = \\log " + a + " + \\log " + b) + " ».",
        parts: [{ label: "Compare les deux membres avec la calculatrice (au millième).", pts: 1 }, { label: "Quelle propriété " + w + " a-t-" + (["Lina", "Inès", "Mia", "Elsa"].includes(w) ? "elle" : "il") + " déformée ?", pts: 1 }],
        sol: ul([M("\\log " + (a + b) + " \\approx " + A(lg(a + b), 3)) + " mais " + M("\\log " + a + " + \\log " + b + " = \\log " + a * b + " \\approx " + A(lg(a * b), 3)) + ".", "La propriété concerne le produit : " + M("\\log(ab) = \\log a + \\log b") + ". Il n'y a pas de règle pour " + M("\\log(a + b)") + "."]),
        chk: [[lg(a * b), A(lg(a * b), 3), 0.001]] }); },
    () => VF("logbase", 2, [["« " + M("\\log 100 = 2") + ". »", true, M("10^2 = 100") + "."],
      ["« " + M("\\log(-10) = -1") + ". »", false, "Le logarithme n'est défini que pour les nombres strictement positifs."],
      ["« " + M("\\log_2 8 = 3") + ". »", true, M("2^3 = 8") + "."],
      ["« " + M("\\frac{\\log a}{\\log b} = \\log(a - b)") + ". »", false, "C'est " + M("\\log_b a") + " (changement de base)."],
      ["« " + M("\\log(x^3) = 3\\log x") + " pour " + M("x > 0") + ". »", true, "Propriété de la puissance."],
      ["« La fonction " + M("\\log") + " est la réciproque de " + M("10^x") + ". »", true, M("10^{\\log x} = x") + " et " + M("\\log(10^x) = x") + "."]]),
  ];

  RICH.exp2c = { ids: ["expo", "expfrac", "modexp"], track: "col", label: "Exponentielles", ex: EXE, raison: RAISONE, minutes: 45 };
  RICH.compo2c = { ids: ["absval", "morceaux", "compo", "decomp", "bijection", "recip"], track: "col", label: "Composition et réciproque", ex: EXF, raison: RAISONF, minutes: 45 };
  RICH.log2c = { ids: ["log", "logbase"], track: "col", label: "Logarithmes", ex: EXL, raison: RAISONL, minutes: 45 };
})();

// 2e Collège · 8. Triangle quelconque, 9. Fonctions trigonométriques, Géométrie vectorielle (23.11).
(function () {
  const { N, A, Q, pk, FR, sg, par, X, ul, who, VF, D } = RX;
  const FRp = (v) => FR(v).replace(/\\frac\{(\d+)\}\{(\d+)\}/, "$1/$2");
  const pt = (x, y) => "(" + FR(x) + " \\,;\\, " + FR(y) + ")";
  const sh = (x, v) => (Math.abs(v) < 1e-12 ? x : "(" + x + sg(-v) + ")"); // (x - v), ou x si v = 0
  const vec = (x, y) => "\\begin{pmatrix} " + FR(x) + " \\\\ " + FR(y) + " \\end{pmatrix}";
  const sq = (n) => { let k = 1; for (let d = 2; d * d <= n; d++) while (n % (d * d) === 0) { n /= d * d; k *= d; } return n === 1 ? [String(k), String(k)] : [(k === 1 ? "" : k) + "\\sqrt{" + n + "}", (k === 1 ? "" : k) + "√" + n]; };

  // ===================== 8. Trigonométrie du triangle quelconque =====================
  const EXT = [
    // Trois côtés connus
    () => { let a, b, c; do { a = R.int(5, 14); b = R.int(5, 14); c = R.int(5, 14); } while (a + b <= c + 2 || a + c <= b + 2 || b + c <= a + 2 || new Set([a, b, c]).size < 3);
      const M3 = Math.max(a, b, c), [p, q] = [a, b, c].filter((x) => x !== M3), gm = Math.acos((p * p + q * q - M3 * M3) / (2 * p * q)) / D, S = 0.5 * p * q * Math.sin(gm * D), s = (a + b + c) / 2, H = Math.sqrt(s * (s - a) * (s - b) * (s - c));
      return X({ id: "sinlaw", lv: 1, titre: "Un triangle de côtés connus",
        q: "Un triangle a des côtés de " + Q(a, "cm") + ", " + Q(b, "cm") + " et " + Q(c, "cm") + ".",
        parts: [{ label: "Calcule son plus grand angle (au centième de degré). Le triangle est-il obtusangle ?", pts: 2 }, { label: "Calcule son aire (au centième de cm²).", pts: 1 }, { label: "Vérifie l'aire avec la formule de Héron " + M("\\mathcal{A} = \\sqrt{s(s - a)(s - b)(s - c)}") + ", " + M("s") + " étant le demi-périmètre.", pts: 1 }],
        sol: ul(["Il est opposé au plus grand côté (" + M3 + ") : " + M("\\cos\\gamma = \\frac{" + p + "^2 + " + q + "^2 - " + M3 + "^2}{2 \\cdot " + p + " \\cdot " + q + "}") + ", " + M("\\gamma \\approx " + A(gm, 2) + "°") + (gm > 90 ? " : obtusangle." : " : le triangle est acutangle (plus grand angle aigu)."), M("\\mathcal{A} = \\frac{1}{2} \\cdot " + p + " \\cdot " + q + " \\cdot \\sin\\gamma \\approx " + A(S, 2)) + " cm².", M("s = " + N(s)) + " ; " + M("\\sqrt{" + N(s) + " \\cdot " + N(s - a) + " \\cdot " + N(s - b) + " \\cdot " + N(s - c) + "} \\approx " + A(H, 2)) + " ✓."]),
        chk: [[gm, A(gm, 2), 0.01], [S, A(S, 2), 0.01], [H, A(S, 2), 0.01]] }); },
    // La tour inaccessible
    () => { const al = R.int(20, 32), be = al + R.int(12, 25), d = pk([40, 50, 60, 80]), BS = (d * Math.sin(al * D)) / Math.sin((be - al) * D), h = BS * Math.sin(be * D), eye = 1.6;
      return X({ id: "sinlaw", lv: 2, titre: "La tour inaccessible",
        q: "Une tour se dresse au milieu d'un étang. D'un point " + M("A") + ", on voit son sommet sous un angle d'élévation de " + M(al + "°") + ". On avance de " + Q(d, "m") + " vers la tour jusqu'en " + M("B") + " : l'angle devient " + M(be + "°") + ". Les angles sont mesurés à " + Q(eye, "m") + " du sol.",
        parts: [{ label: "Calcule les angles du triangle " + M("ABS") + " (" + M("S") + " = sommet).", pts: 1 }, { label: "Calcule " + M("BS") + " (au centimètre).", pts: 2 }, { label: "Calcule la hauteur de la tour (au centimètre).", pts: 2 }],
        sol: ul([M("\\widehat{A} = " + al + "°") + ", " + M("\\widehat{ABS} = 180° - " + be + "° = " + (180 - be) + "°") + ", " + M("\\widehat{S} = " + be + "° - " + al + "° = " + (be - al) + "°") + ".", "Théorème du sinus : " + M("BS = \\frac{" + d + " \\cdot \\sin " + al + "°}{\\sin " + (be - al) + "°} \\approx " + A(BS, 2)) + " m.", M("BS \\cdot \\sin " + be + "° \\approx " + A(h, 2)) + " m au-dessus des yeux, soit " + M("\\approx " + A(h + eye, 2)) + " m."]),
        chk: [[BS, A(BS, 2), 0.01], [h + eye, A(h + eye, 2), 0.01]] }); },
    // Le cas ambigu
    () => { const al = R.int(28, 45), b = pk([10, 12, 15]), lo = b * Math.sin(al * D), a = Math.round((lo + (b - lo) * pk([0.4, 0.6])) * 10) / 10, b1 = Math.asin((b * Math.sin(al * D)) / a) / D, b2 = 180 - b1, g1 = 180 - al - b1, g2 = 180 - al - b2, c1 = (a * Math.sin(g1 * D)) / Math.sin(al * D), c2 = (a * Math.sin(g2 * D)) / Math.sin(al * D);
      return X({ id: "sinlaw", lv: 3, titre: "Deux triangles possibles",
        q: "Dans un triangle " + M("ABC") + ", on connaît " + M("\\alpha = " + al + "°") + ", " + M("b = AC = " + b) + " cm et " + M("a = BC = " + N(a)) + " cm.",
        parts: [{ label: "Calcule " + M("\\sin\\beta") + ". Pourquoi y a-t-il deux valeurs possibles de " + M("\\beta") + " ?", pts: 2 }, { label: "Calcule les deux valeurs de " + M("\\beta") + " et de " + M("\\gamma") + " (au centième de degré).", pts: 1 }, { label: "Calcule les deux longueurs possibles de " + M("c") + " (au centième).", pts: 2 }],
        sol: ul([M("\\sin\\beta = \\frac{" + b + " \\sin " + al + "°}{" + N(a) + "} \\approx " + A(Math.sin(b1 * D), 4)) + ". Deux angles ont ce sinus (" + M("\\beta") + " et " + M("180° - \\beta") + ") ; les deux conviennent car " + M("\\alpha + 180° - \\beta \\lt 180°") + " (le côté " + M("a") + " est plus court que " + M("b") + ").", M("\\beta_1 \\approx " + A(b1, 2) + "°, \\gamma_1 \\approx " + A(g1, 2) + "°") + " ; " + M("\\beta_2 \\approx " + A(b2, 2) + "°, \\gamma_2 \\approx " + A(g2, 2) + "°") + ".", M("c = \\frac{a \\sin\\gamma}{\\sin\\alpha}") + " : " + M("c_1 \\approx " + A(c1, 2)) + " cm, " + M("c_2 \\approx " + A(c2, 2)) + " cm."]),
        chk: [[b1, A(b1, 2), 0.01], [g2, A(g2, 2), 0.01], [c1, A(c1, 2), 0.01], [c2, A(c2, 2), 0.01]] }); },
    // Le parallélogramme
    () => { const a = pk([6, 8, 9, 12]), b = pk([4, 5, 7]), th = R.int(50, 75), d1 = Math.sqrt(a * a + b * b - 2 * a * b * Math.cos(th * D)), d2 = Math.sqrt(a * a + b * b + 2 * a * b * Math.cos(th * D)), S = a * b * Math.sin(th * D), S2 = Math.round(a * b * 0.6), t2 = Math.asin(S2 / (a * b)) / D;
      return X({ id: "triaire", lv: 2, titre: "Le parallélogramme",
        q: "Un parallélogramme a des côtés de " + Q(a, "cm") + " et " + Q(b, "cm") + " ; ils forment un angle de " + M(th + "°") + ".",
        parts: [{ label: "Calcule les longueurs des deux diagonales (au centième).", pts: 2 }, { label: "Calcule son aire (au centième).", pts: 1 }, { label: "Quel angle faudrait-il entre les côtés pour une aire de " + Q(S2, "cm^2") + " ? (deux réponses)", pts: 2 }],
        sol: ul(["Petite diagonale : " + M("d_1^2 = " + a + "^2 + " + b + "^2 - 2 \\cdot " + a + " \\cdot " + b + " \\cos " + th + "°") + ", " + M("d_1 \\approx " + A(d1, 2)) + " cm ; l'autre angle vaut " + M((180 - th) + "°") + " : " + M("d_2 \\approx " + A(d2, 2)) + " cm.", "Deux triangles égaux : " + M("\\mathcal{A} = " + a + " \\cdot " + b + " \\cdot \\sin " + th + "° \\approx " + A(S, 2)) + " cm².", M("\\sin\\theta = \\frac{" + S2 + "}{" + a * b + "}") + " : " + M("\\theta \\approx " + A(t2, 2) + "°") + " ou " + M(A(180 - t2, 2) + "°") + " (même parallélogramme vu de l'autre angle)."]),
        chk: [[d1, A(d1, 2), 0.01], [d2, A(d2, 2), 0.01], [S, A(S, 2), 0.01], [t2, A(t2, 2), 0.01]] }); },
  ];
  const RAISONT = [
    () => { const w = who();
      return X({ id: "sinlaw", lv: 2, titre: "Trouve l'erreur",
        q: "Dans un triangle, " + M("\\alpha = 30°") + ", " + M("a = 6") + " et " + M("b = 10") + ". " + w + " calcule " + M("\\sin\\beta = \\frac{10 \\sin 30°}{6} = \\frac{5}{6}") + " et conclut : « " + M("\\beta \\approx 56{,}44°") + ", c'est la seule possibilité ».",
        parts: [{ label: "Montre que " + M("\\beta \\approx 123{,}56°") + " donne aussi un triangle.", pts: 1 }, { label: "Dans quel cas n'y a-t-il qu'une seule solution ?", pts: 1 }],
        sol: ul([M("30° + 123{,}56° = 153{,}56° \\lt 180°") + " : il reste " + M("\\gamma \\approx 26{,}44°") + ", un vrai triangle.", "Quand le côté opposé à l'angle connu est le plus long (" + M("a \\ge b") + ") : l'angle obtus est alors impossible."]),
        chk: [[180 - Math.asin(5 / 6) / D, "123,56", 0.01]] }); },
    () => VF("triaire", 1, [["« Dans tout triangle, " + M("\\frac{a}{\\sin\\alpha} = \\frac{b}{\\sin\\beta}") + ". »", true, "Théorème du sinus."],
      ["« L'aire d'un triangle vaut " + M("\\frac{1}{2}ab\\sin\\gamma") + ", où " + M("\\gamma") + " est l'angle entre " + M("a") + " et " + M("b") + ". »", true, "La hauteur relative à " + M("a") + " vaut " + M("b\\sin\\gamma") + "."],
      ["« Si " + M("\\cos\\gamma \\lt 0") + ", le triangle est obtusangle. »", true, M("\\gamma > 90°") + "."],
      ["« Deux côtés et un angle déterminent toujours un seul triangle. »", false, "Pas si l'angle n'est pas compris entre les côtés : cas ambigu."],
      ["« Un triangle de côtés 3, 4 et 8 existe. »", false, M("3 + 4 \\lt 8") + " : inégalité triangulaire violée."]]),
  ];

  // ===================== 9. Fonctions trigonométriques =====================
  // Graphe de A·sin(bx) + c sur [0 ; 2π], graduations en π/2 (SVG lisible à 360 px).
  const trigFig = (Am, b, c) => {
    const y0 = c - Am - 1, y1 = c + Am + 1, H = 30 + 24 * (y1 - y0), X0 = 36, W = 270, Xs = (x) => X0 + (x / (2 * Math.PI)) * W, Ys = (y) => 12 + ((y1 - y) / (y1 - y0)) * (H - 30);
    const ln = (a, bb, e, f, k, x = "") => '<line x1="' + a + '" y1="' + bb + '" x2="' + e + '" y2="' + f + '" class="' + k + '" ' + x + "/>", tx = (x, y, s, an = "middle") => '<text x="' + x + '" y="' + y + '" class="f-txt f-tick" text-anchor="' + an + '" font-size="11">' + s + "</text>";
    let g = "";
    for (let y = Math.ceil(y0); y <= y1; y++) g += ln(X0, Ys(y), X0 + W, Ys(y), "f-grid") + tx(X0 - 6, Ys(y) + 4, y < 0 ? "−" + -y : y, "end");
    ["", "π/2", "π", "3π/2", "2π"].forEach((s, i) => { const x = Xs((i * Math.PI) / 2); g += ln(x, Ys(y0), x, Ys(y1), "f-grid") + (s ? tx(x, Ys(y0) + 14, s) : ""); });
    g += ln(X0, Ys(Math.max(y0, Math.min(0, y1))), X0 + W + 6, Ys(Math.max(y0, Math.min(0, y1))), "f-line") + ln(X0, Ys(y0), X0, Ys(y1), "f-line");
    let d = ""; for (let i = 0; i <= 240; i++) { const x = (i / 240) * 2 * Math.PI; d += (i ? " L" : "M") + Xs(x).toFixed(1) + "," + Ys(Am * Math.sin(b * x) + c).toFixed(1); }
    return '<svg class="fig" viewBox="0 0 320 ' + (H + 6) + '" role="img" aria-label="graphe d\'une fonction sinusoïdale" xmlns="http://www.w3.org/2000/svg">' + g + '<path d="' + d + '" class="f-accent" fill="none" stroke-width="2.4"/></svg>';
  };
  const EXG = [
    // La grande roue (modèle, équation)
    () => { const H = pk([20, 25, 30]), Rr = pk([16, 18, 20]), T = pk([12, 18, 24]) /* 26.11 : T/6 entier (et non « après 2.5 minutes ») */, h = (t) => H - Rr * Math.cos((2 * Math.PI * t) / T);
      return X({ id: "trigeq2", lv: 3, titre: "Un tour de grande roue",
        q: "La hauteur (en m) d'une cabine de grande roue est " + M("h(t) = " + H + " - " + Rr + "\\cos\\left(\\frac{2\\pi t}{" + T + "}\\right)") + ", " + M("t") + " en minutes.",
        parts: [{ label: "Donne la hauteur au départ, la hauteur maximale et la durée d'un tour.", pts: 2 }, { label: "Calcule la hauteur après " + T / 6 + " minutes (valeur exacte).", pts: 1 }, { label: "À quels instants du premier tour la cabine est-elle à " + Q(H + Rr / 2, "m") + " ?", pts: 2 }, { label: "Pendant combien de temps par tour est-elle au-dessus de " + Q(H + Rr / 2, "m") + " ?", pts: 1 }],
        sol: ul([M("h(0) = " + H + " - " + Rr + " = " + (H - Rr)) + " m ; maximum " + M(H + " + " + Rr + " = " + (H + Rr)) + " m (quand le cosinus vaut −1) ; période " + M("\\frac{2\\pi}{2\\pi / " + T + "} = " + T) + " min.", M("h(" + T / 6 + ") = " + H + " - " + Rr + "\\cos\\frac{\\pi}{3} = " + (H - Rr / 2)) + " m.", M("\\cos\\left(\\frac{2\\pi t}{" + T + "}\\right) = -\\frac{1}{2}") + " ⟺ " + M("\\frac{2\\pi t}{" + T + "} = \\frac{2\\pi}{3}") + " ou " + M("\\frac{4\\pi}{3}") + " : " + M("t = " + T / 3) + " min ou " + M("t = " + (2 * T) / 3) + " min.", "Entre " + T / 3 + " et " + (2 * T) / 3 + " min : " + T / 3 + " minutes."]),
        chk: [[h(T / 6), String(H - Rr / 2), 1e-9], [h(T / 3), N(H + Rr / 2), 1e-9], [h((2 * T) / 3), N(H + Rr / 2), 1e-9]] }); },
    // Relations et angles associés
    () => { const [p, q] = pk([[3, 5], [4, 5], [5, 13], [12, 13], [8, 17], [15, 17]]), r = Math.sqrt(q * q - p * p);
      return X({ id: "trigrel", lv: 2, titre: "Un angle du 2e quadrant",
        q: "On sait que " + M("\\sin\\alpha = \\frac{" + p + "}{" + q + "}") + " et que " + M("\\frac{\\pi}{2} \\lt \\alpha \\lt \\pi") + ".",
        parts: [{ label: "Calcule la valeur exacte de " + M("\\cos\\alpha") + ". Justifie son signe.", pts: 2 }, { label: "Calcule " + M("\\tan\\alpha") + ".", pts: 1 }, { label: "Déduis-en " + M("\\sin(\\pi - \\alpha)") + ", " + M("\\cos(\\pi + \\alpha)") + " et " + M("\\sin\\left(\\frac{\\pi}{2} - \\alpha\\right)") + ".", pts: 2 }],
        sol: ul([M("\\cos^2\\alpha = 1 - \\frac{" + p * p + "}{" + q * q + "} = \\frac{" + r * r + "}{" + q * q + "}") + " ; au 2e quadrant le cosinus est négatif : " + M("\\cos\\alpha = -\\frac{" + r + "}{" + q + "}") + ".", M("\\tan\\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha} = -\\frac{" + p + "}{" + r + "}") + ".", M("\\sin(\\pi - \\alpha) = \\sin\\alpha = \\frac{" + p + "}{" + q + "}") + " ; " + M("\\cos(\\pi + \\alpha) = -\\cos\\alpha = \\frac{" + r + "}{" + q + "}") + " ; " + M("\\sin\\left(\\frac{\\pi}{2} - \\alpha\\right) = \\cos\\alpha = -\\frac{" + r + "}{" + q + "}") + "."]),
        chk: [[-Math.sqrt(1 - (p / q) ** 2), "-" + r + "/" + q, 1e-9], [Math.tan(Math.PI - Math.asin(p / q)), "-" + p + "/" + r, 1e-9]] }); },
    // Équation du second degré en sinus ou cosinus
    () => { const s = R.rand() < 0.5, eq = s ? "2\\sin^2 x - \\sin x - 1 = 0" : "2\\cos^2 x + \\cos x - 1 = 0", u = s ? "\\sin x" : "\\cos x", roots = s ? ["1", "-\\frac{1}{2}"] : ["\\frac{1}{2}", "-1"], sols = s ? ["\\frac{\\pi}{2}", "\\frac{7\\pi}{6}", "\\frac{11\\pi}{6}"] : ["\\frac{\\pi}{3}", "\\pi", "\\frac{5\\pi}{3}"], num = s ? [Math.PI / 2, (7 * Math.PI) / 6, (11 * Math.PI) / 6] : [Math.PI / 3, Math.PI, (5 * Math.PI) / 3], k = pk([2, 3]);
      return X({ id: "trigeq", lv: 2, titre: "Une équation qui se ramène au degré 2",
        q: "Résous dans " + M("[0 \\,;\\, 2\\pi[") + " sans calculatrice.",
        parts: [{ label: M(eq) + " (pose " + M("u = " + u) + ").", pts: 3 }, { label: M("\\cos(" + k + "x) = \\frac{1}{2}") + " : combien de solutions dans " + M("[0 \\,;\\, 2\\pi[") + " ? Donne-les.", pts: 2 }],
        sol: ul([M("2u^2 " + (s ? "- u" : "+ u") + " - 1 = 0") + " : " + M("u = " + roots[0]) + " ou " + M("u = " + roots[1]) + ". Solutions " + sols.map((x) => M(x)).join(", ") + ".", M(k + "x = \\pm\\frac{\\pi}{3} + 2n\\pi") + ", " + M("x = \\pm\\frac{\\pi}{" + 3 * k + "} + \\frac{2n\\pi}{" + k + "}") + " : " + 2 * k + " solutions, " + Array.from({ length: k }, (_, n) => [1 + 6 * n, 6 * (n + 1) - 1]).flat().map((m) => M("\\frac{" + m + "\\pi}{" + 3 * k + "}")).join(", ") + "."]),
        chk: [...num.map((x) => [s ? 2 * Math.sin(x) ** 2 - Math.sin(x) : 2 * Math.cos(x) ** 2 + Math.cos(x), "1", 1e-9]), [Math.cos(k * (Math.PI / (3 * k))), "1/2", 1e-9]] }); },
    // Lire le graphe d'une fonction sinusoïdale
    () => { const Am = pk([1, 2, 3]), b = pk([1, 2]), c = pk([-1, 1, 2].filter((y) => y + Am !== 0 && y !== Am));
      return X({ id: "trigfn", lv: 2, titre: "Lire une sinusoïde",
        q: "Le graphe ci-dessous est celui de " + M("f(x) = A\\sin(bx) + c") + " sur " + M("[0 \\,;\\, 2\\pi]") + ", avec " + M("A > 0") + " et " + M("b > 0") + ".", fig: trigFig(Am, b, c),
        parts: [{ label: "Lis le maximum et le minimum de " + M("f") + ". Déduis-en " + M("A") + " et " + M("c") + ".", pts: 2 }, { label: "Lis la période et déduis-en " + M("b") + ".", pts: 1 }, { label: "Pour quels " + M("x") + " de " + M("[0 \\,;\\, 2\\pi]") + " la fonction atteint-elle son maximum ?", pts: 1 }],
        sol: ul(["Max " + M(c + Am) + ", min " + M(c - Am) + " : " + M("A = \\frac{" + (c + Am) + " - " + par(c - Am) + "}{2} = " + Am) + ", " + M("c = \\frac{" + (c + Am) + " + " + par(c - Am) + "}{2} = " + c) + ".", "Période " + M(b === 1 ? "2\\pi" : "\\pi") + " ; " + M("\\frac{2\\pi}{b} = " + (b === 1 ? "2\\pi" : "\\pi")) + " : " + M("b = " + b) + ".", M((b === 1 ? "" : b) + "x = \\frac{\\pi}{2} + 2n\\pi") + " : " + (b === 1 ? M("x = \\frac{\\pi}{2}") : M("x = \\frac{\\pi}{4}") + " et " + M("x = \\frac{5\\pi}{4}")) + "."]),
        chk: [[Am * Math.sin(b * (Math.PI / (2 * b))) + c, String(Am + c)], [Am, String(Am)]] }); },
    // Cercle trigonométrique et longueur d'arc
    () => { const [n, d] = pk([[5, 6], [3, 4], [2, 3], [7, 6], [5, 4], [5, 3], [11, 6]]), deg = (180 * n) / d, r = pk([3, 5, 12]), s = r * (n / d) * Math.PI;
      const ex = { 30: ["\\frac{\\sqrt{3}}{2}", "\\frac{1}{2}"], 45: ["\\frac{\\sqrt{2}}{2}", "\\frac{\\sqrt{2}}{2}"], 60: ["\\frac{1}{2}", "\\frac{\\sqrt{3}}{2}"] }, ref = deg <= 90 ? deg : deg <= 180 ? 180 - deg : deg <= 270 ? deg - 180 : 360 - deg, cs = (deg > 90 && deg < 270 ? "-" : "") + ex[ref][0], sn = (deg > 180 ? "-" : "") + ex[ref][1];
      return X({ id: "trigcercle", lv: 1, titre: "Sur le cercle trigonométrique",
        q: "On considère l'angle " + M("\\theta = \\frac{" + n + "\\pi}{" + d + "}") + ".", fig: FIG.unitCircle(deg, ""),
        parts: [{ label: "Convertis " + M("\\theta") + " en degrés et donne son quadrant.", pts: 1 }, { label: "Donne les coordonnées exactes du point du cercle trigonométrique associé à " + M("\\theta") + ".", pts: 2 }, { label: "Sur un cercle de rayon " + Q(r, "cm") + ", quelle est la longueur de l'arc intercepté par cet angle au centre (au centième) ?", pts: 1 }],
        sol: ul([M("\\frac{" + n + " \\cdot 180°}{" + d + "} = " + deg + "°") + " ; " + (deg < 90 ? "1er" : deg < 180 ? "2e" : deg < 270 ? "3e" : "4e") + " quadrant.", "Angle de référence " + M(ref + "°") + " ; " + M("(\\cos\\theta \\,;\\, \\sin\\theta) = \\left(" + cs + " \\,;\\, " + sn + "\\right)") + ".", M("\\ell = r\\theta = " + r + " \\cdot \\frac{" + n + "\\pi}{" + d + "} \\approx " + A(s, 2)) + " cm."]),
        chk: [[deg, String(deg)], [s, A(s, 2), 0.01]] }); },
  ];
  const RAISONG = [
    () => { const w = who();
      return X({ id: "trigrel", lv: 1, titre: "Trouve l'erreur",
        q: w + " écrit : « " + M("\\sin(2x) = 2\\sin x") + " ».",
        parts: [{ label: "Teste avec " + M("x = \\frac{\\pi}{2}") + ".", pts: 1 }, { label: "Quelle est la bonne formule ?", pts: 1 }],
        sol: ul([M("\\sin\\pi = 0") + " mais " + M("2\\sin\\frac{\\pi}{2} = 2") + ".", M("\\sin(2x) = 2\\sin x\\cos x") + "."]),
        chk: [[2 * Math.sin(Math.PI / 2), "2"]] }); },
    () => VF("trigfn", 2, [["« " + M("\\sin^2 x + \\cos^2 x = 1") + " pour tout " + M("x") + ". »", true, "Pythagore dans le cercle trigonométrique."],
      ["« " + M("\\cos(\\pi - x) = \\cos x") + ". »", false, "Symétrie par rapport à l'axe vertical : " + M("\\cos(\\pi - x) = -\\cos x") + "."],
      ["« La période de " + M("\\sin(2x)") + " est " + M("\\pi") + ". »", true, M("\\frac{2\\pi}{2} = \\pi") + "."],
      ["« La tangente est définie pour tout réel. »", false, "Pas en " + M("\\frac{\\pi}{2} + k\\pi") + " (cosinus nul)."],
      ["« " + M("\\sin x = 2\\cos x") + " équivaut à " + M("\\tan x = 2") + ". »", true, "On divise par " + M("\\cos x") + ", qui n'est pas nul ici (sinon " + M("\\sin x") + " le serait aussi)."]]),
  ];

  // ===================== Géométrie vectorielle =====================
  const EXV = [
    // Le parallélogramme
    () => { let A0, u, v; do { A0 = [R.int(-4, 0), R.int(-3, 1)]; u = [pk([3, 4, 5]), pk([-1, 1, 2])]; v = [pk([-2, -1, 1]), pk([3, 4])]; } while (A0[0] + v[0] === 0 || A0[1] + v[1] === 0 || 2 * A0[0] + u[0] + v[0] === 0);
      const B = [A0[0] + u[0], A0[1] + u[1]], Dd = [A0[0] + v[0], A0[1] + v[1]], C = [B[0] + v[0], B[1] + v[1]], ps = u[0] * v[0] + u[1] * v[1];
      return X({ id: "vecteurs", lv: 1, titre: "Compléter un parallélogramme",
        q: "On donne " + M("A" + pt(A0[0], A0[1])) + ", " + M("B" + pt(B[0], B[1])) + " et " + M("C" + pt(C[0], C[1])) + ".",
        parts: [{ label: "Calcule les composantes de " + M("\\vec{AB}") + " et " + M("\\vec{BC}") + ".", pts: 1 }, { label: "Détermine " + M("D") + " pour que " + M("ABCD") + " soit un parallélogramme.", pts: 2 }, { label: "Calcule le centre du parallélogramme.", pts: 1 }, { label: "Est-ce un rectangle ? Justifie avec un produit scalaire.", pts: 1 }],
        sol: ul([M("\\vec{AB} = " + vec(u[0], u[1])) + ", " + M("\\vec{BC} = " + vec(v[0], v[1])) + ".", M("\\vec{AD} = \\vec{BC}") + " : " + M("D = A + \\vec{BC} = " + pt(Dd[0], Dd[1])) + ".", "Milieu de " + M("[AC]") + " : " + M(pt((A0[0] + C[0]) / 2, (A0[1] + C[1]) / 2)) + ".", M("\\vec{AB} \\cdot \\vec{BC} = " + u[0] + " \\cdot " + par(v[0]) + " + " + par(u[1]) + " \\cdot " + v[1] + " = " + ps) + (ps === 0 ? " : oui, angle droit." : " ≠ 0 : non.")]),
        chk: [[Dd[0], String(Dd[0])], [Dd[1], String(Dd[1])], [(A0[0] + C[0]) / 2, FRp((A0[0] + C[0]) / 2)]] }); },
    // Angle d'un triangle par le produit scalaire
    () => { let A0, B, C, ps; do { A0 = [R.int(-3, 1), R.int(-3, 1)]; B = [A0[0] + R.int(2, 6), A0[1] + R.int(-2, 2)]; C = [A0[0] + R.int(-1, 3), A0[1] + R.int(3, 6)]; ps = (B[0] - A0[0]) * (C[0] - A0[0]) + (B[1] - A0[1]) * (C[1] - A0[1]); } while (ps === 0);
      const u = [B[0] - A0[0], B[1] - A0[1]], v = [C[0] - A0[0], C[1] - A0[1]], nu = u[0] ** 2 + u[1] ** 2, nv = v[0] ** 2 + v[1] ** 2, ang = Math.acos(ps / Math.sqrt(nu * nv)) / D;
      return X({ id: "vecteurs", lv: 2, titre: "L'angle en A",
        q: "On donne le triangle " + M("A" + pt(A0[0], A0[1])) + ", " + M("B" + pt(B[0], B[1])) + ", " + M("C" + pt(C[0], C[1])) + ".",
        parts: [{ label: "Calcule " + M("\\vec{AB}") + ", " + M("\\vec{AC}") + " et leurs normes (valeurs exactes).", pts: 2 }, { label: "Calcule le produit scalaire " + M("\\vec{AB} \\cdot \\vec{AC}") + ".", pts: 1 }, { label: "Calcule l'angle " + M("\\widehat{BAC}") + " (au centième de degré).", pts: 2 }],
        sol: ul([M("\\vec{AB} = " + vec(u[0], u[1])) + ", " + M("\\|\\vec{AB}\\| = " + sq(nu)[0]) + " ; " + M("\\vec{AC} = " + vec(v[0], v[1])) + ", " + M("\\|\\vec{AC}\\| = " + sq(nv)[0]) + ".", M(u[0] + " \\cdot " + par(v[0]) + " + " + par(u[1]) + " \\cdot " + par(v[1]) + " = " + ps) + ".", M("\\cos\\widehat{A} = \\frac{" + ps + "}{" + sq(nu)[0] + " \\cdot " + sq(nv)[0] + "}") + ", " + M("\\widehat{A} \\approx " + A(ang, 2) + "°") + "."]),
        chk: [[ps, String(ps)], [Math.sqrt(nu), sq(nu)[1]], [ang, A(ang, 2), 0.01]] }); },
    // Le bateau et le courant
    () => { const b = [0, pk([3, 4, 5])], c = [pk([1, 1.5, 2]), 0], w = 120 * pk([1, 2, 3]), res = [b[0] + c[0], b[1] + c[1]], sp = Math.hypot(res[0], res[1]), ang = Math.atan(c[0] / b[1]) / D, t = w / b[1], drift = c[0] * t;
      return X({ id: "vecteurs", lv: 2, titre: "Traverser la rivière",
        q: "Un bateau traverse une rivière de " + Q(w, "m") + " de large. Il vise la rive d'en face perpendiculairement, à " + Q(b[1], "m/s") + " (vecteur " + M(vec(b[0], b[1])) + "). Le courant le pousse à " + Q(c[0], "m/s") + " (vecteur " + M(vec(c[0], 0)) + ").",
        parts: [{ label: "Calcule le vecteur vitesse réelle et la vitesse réelle (au centième).", pts: 2 }, { label: "Quel angle fait la trajectoire avec la direction visée (au dixième de degré) ?", pts: 1 }, { label: "Combien de temps dure la traversée ? De combien est-il déporté ?", pts: 2 }],
        sol: ul([M("\\vec{v} = " + vec(res[0], res[1])) + ", " + M("\\|\\vec{v}\\| = \\sqrt{" + N(res[0] ** 2) + " + " + res[1] ** 2 + "} \\approx " + A(sp, 2)) + " m/s.", M("\\tan\\varphi = \\frac{" + N(c[0]) + "}{" + b[1] + "}") + ", " + M("\\varphi \\approx " + A(ang, 1) + "°") + ".", "Seule la composante perpendiculaire fait traverser : " + M(w + " : " + b[1] + " = " + N(t)) + " s ; déport " + M(N(c[0]) + " \\cdot " + N(t) + " = " + N(drift)) + " m."]),
        chk: [[sp, A(sp, 2), 0.01], [ang, A(ang, 1), 0.1], [drift, N(drift)]] }); },
    // Paramètre : colinéaires, perpendiculaires
    () => { const k = pk([2, 3, 4]), p = pk([2, 3, 5]), q = pk([1, 3, 4]);
      return X({ id: "vecteurs", lv: 2, titre: "Choisir le paramètre",
        q: "Soit " + M("\\vec{u} = \\begin{pmatrix} m \\\\ 2 \\end{pmatrix}") + " et " + M("\\vec{v} = " + "\\begin{pmatrix} " + 2 * k * k + " \\\\ m \\end{pmatrix}") + ", où " + M("m") + " est un réel.",
        parts: [{ label: "Pour quelles valeurs de " + M("m") + " les vecteurs sont-ils colinéaires ?", pts: 2 }, { label: "Pour quelle valeur de " + M("m") + " le vecteur " + M("\\vec{u}") + " est-il perpendiculaire à " + M("\\vec{w} = " + vec(p, -q)) + " ?", pts: 1 }, { label: "Pour " + M("m = " + 2 * k) + ", calcule " + M("\\|\\vec{u} + \\vec{v}\\|") + " (valeur exacte).", pts: 2 }],
        sol: ul(["Déterminant nul : " + M("m \\cdot m - 2 \\cdot " + 2 * k * k + " = 0") + " ⟺ " + M("m^2 = " + 4 * k * k) + " ⟺ " + M("m = \\pm " + 2 * k) + ".", M(p + "m - 2 \\cdot " + q + " = 0") + " ⟺ " + M("m = " + FR((2 * q) / p)) + ".", M("\\vec{u} + \\vec{v} = " + vec(2 * k + 2 * k * k, 2 + 2 * k)) + " ; norme " + M("\\sqrt{" + ((2 * k + 2 * k * k) ** 2 + (2 + 2 * k) ** 2) + "} = " + sq((2 * k + 2 * k * k) ** 2 + (2 + 2 * k) ** 2)[0]) + "."]),
        chk: [[Math.sqrt(4 * k * k), String(2 * k)], [(2 * q) / p, FRp((2 * q) / p)], [Math.hypot(2 * k + 2 * k * k, 2 + 2 * k), sq((2 * k + 2 * k * k) ** 2 + (2 + 2 * k) ** 2)[1]]] }); },
    // Le travail d'une force
    () => { const F = [pk([30, 40, 60]), pk([10, 20, 30])], d = [pk([5, 8, 10]), 0], W = F[0] * d[0], nF = Math.hypot(F[0], F[1]), ang = Math.atan(F[1] / F[0]) / D, F2 = pk([50, 80]), a2 = pk([30, 45, 60]), W2 = F2 * d[0] * Math.cos(a2 * D);
      return X({ id: "vecteurs", lv: 3, titre: "Tirer une luge",
        q: "On tire au hasard une luge avec une force " + M("\\vec{F} = " + vec(F[0], F[1])) + " (en N) ; elle se déplace de " + M("\\vec{d} = " + vec(d[0], 0)) + " (en m). Le travail de la force est " + M("W = \\vec{F} \\cdot \\vec{d}") + " (en J).",
        parts: [{ label: "Calcule le travail " + M("W") + ".", pts: 1 }, { label: "Calcule l'intensité de la force et l'angle entre la corde et le sol (au dixième).", pts: 2 }, { label: "Avec une force de " + Q(F2, "N") + " inclinée à " + M(a2 + "°") + ", quel serait le travail sur le même déplacement (au joule) ? Pourquoi la composante verticale ne travaille-t-elle pas ?", pts: 2 }],
        sol: ul([M("W = " + F[0] + " \\cdot " + d[0] + " + " + F[1] + " \\cdot 0 = " + W) + " J.", M("\\|\\vec{F}\\| = \\sqrt{" + F[0] ** 2 + " + " + F[1] ** 2 + "} \\approx " + A(nF, 1)) + " N ; " + M("\\tan\\theta = \\frac{" + F[1] + "}{" + F[0] + "}") + ", " + M("\\theta \\approx " + A(ang, 1) + "°") + ".", M("W = " + F2 + " \\cdot " + d[0] + " \\cdot \\cos " + a2 + "° \\approx " + A(W2, 0)) + " J. La composante verticale est perpendiculaire au déplacement : produit scalaire nul."]),
        chk: [[W, String(W)], [nF, A(nF, 1), 0.1], [W2, A(W2, 0), 1]] }); },
  ];
  const RAISONV = [
    () => { const A0 = [R.int(-4, -1), R.int(1, 5)], B = [R.int(2, 6), R.int(-3, 0)], w = who();
      return X({ id: "vecteurs", lv: 1, titre: "Trouve l'erreur",
        q: "Avec " + M("A" + pt(A0[0], A0[1])) + " et " + M("B" + pt(B[0], B[1])) + ", " + w + " écrit : « " + M("\\vec{AB} = " + vec(A0[0] - B[0], A0[1] - B[1])) + " ».",
        parts: [{ label: "Quelle est l'erreur ?", pts: 1 }, { label: "Donne le bon vecteur et vérifie avec " + M("A + \\vec{AB} = B") + ".", pts: 1 }],
        sol: ul([w + " a calculé " + M("A - B") + " (c'est " + M("\\vec{BA}") + ").", M("\\vec{AB} = B - A = " + vec(B[0] - A0[0], B[1] - A0[1])) + " ; " + M(pt(A0[0], A0[1]) + " + " + vec(B[0] - A0[0], B[1] - A0[1]) + " = " + pt(B[0], B[1])) + " ✓."]),
        chk: [[B[0] - A0[0], String(B[0] - A0[0])]] }); },
    () => VF("vecteurs", 2, [["« " + M("\\|\\vec{u} + \\vec{v}\\| = \\|\\vec{u}\\| + \\|\\vec{v}\\|") + " pour tous vecteurs. »", false, "Contre-exemple : " + M(vec(1, 0)) + " et " + M(vec(0, 1)) + " : " + M("\\sqrt{2} \\neq 2") + "."],
      ["« Deux vecteurs non nuls de produit scalaire nul sont perpendiculaires. »", true, M("\\cos\\theta = 0") + ", " + M("\\theta = 90°") + "."],
      ["« Le produit scalaire de deux vecteurs est un vecteur. »", false, "C'est un nombre réel."],
      ["« " + M(vec(2, 3)) + " et " + M(vec(4, 6)) + " sont colinéaires. »", true, "Le second est le double du premier."],
      ["« " + M("\\vec{u} \\cdot \\vec{u} = \\|\\vec{u}\\|^2") + ". »", true, M("x^2 + y^2") + "."]]),
  ];

  RICH.tri2c = { ids: ["sinlaw", "triaire"], track: "col", label: "Trigonométrie du triangle quelconque", ex: EXT, raison: RAISONT, minutes: 45 };
  RICH.trigfn2c = { ids: ["trigrel", "trigcercle", "trigassoc", "trigeq", "trigfn", "trigeq2"], track: "col", label: "Fonctions trigonométriques", ex: EXG, raison: RAISONG, minutes: 45 };
  RICH.vec2c = { ids: ["vecteurs"], track: "col", label: "Géométrie vectorielle", ex: EXV, raison: RAISONV, minutes: 45 };
})();

// @paquet 13o — 03.12 (/contenu, 2e Collège « prête pour le test ») : formes de 2e par niveau (VARX f.co = [13], f.only), 2e Collège seule
/* 03.12 (/contenu, mission « 2e Collège prête pour le test », chapitre par chapitre dans l'ordre du cours ; rapport
   tools/archive/contenu_2c_03-12.md). Même mécanisme que la 1re (morceau « 12o » de src/riche_1c.js) : une entrée VARX par
   niveau, réservée à la 2e Collège (f.co = [13], f.only : grade 13, filière gymnasiale, ni MP 2e ni 3e–4e Collège ni France) ;
   niveaux = difficulté (1 = automatismes de 2e, 2 et 3 = niveau d'une épreuve regroupée de 2e), chaque niveau mélange au
   moins 3 techniques (TECH de 2e par accesseurs) et 4 formes ; formes existantes reprises par leur ctx (old, oldT pour les
   formes sans ctx). Ces notions ne montent plus de niveau en 2e (UPC : PRET13, src/engine.js). Étalons : tools/niveau_2c.md
   (épreuves regroupées 2MA1 / 2MA2, brochure 2MA, Sésamath Ma2). Le croquis reste à l'élève (géométrie analytique). */
(function () {
  if (typeof VARX === "undefined" || typeof TRX === "undefined") return;
  const { r6, fT, fS, QN, QX, QSet, QP, QS, GR, GX, GSet, GP, TX } = TRX;
  const pk = (a) => a[Math.floor(R.rand() * a.length)];
  const ri = (a, b) => R.int(a, b), nz = (a, b) => R.nz(a, b);
  const TR = (v, m) => ({ v, m }), TP = (vals, m) => ({ spec: { kind: "pair", values: vals.map(r6) }, m });
  const g2 = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
  const pt = (n, x, y) => n + "(" + fT(x) + " \\,;\\, " + fT(y) + ")";
  const par = (v) => (v < 0 ? "(" + fT(v) + ")" : fT(v));
  /* terme c·v en TeX (v = "" : constante) ; first : premier terme (pas de « + ») */
  const tm = (c, v, first) => { c = r6(c); if (!c) return ""; const a = Math.abs(c); return (c < 0 ? (first ? "-" : " - ") : first ? "" : " + ") + (a === 1 && v ? "" : fT(a)) + v; };
  const lin = (a, b) => tm(a, "x", true) + tm(b, "y", !a);             // ax + by
  const red = (m, h) => "y = " + ((tm(m, "x", true) + tm(h, "", !m)) || "0"); // y = mx + h
  const exS = (m, h) => { m = r6(m); h = r6(h); const s = (m ? (m === 1 ? "x" : m === -1 ? "-x" : Number.isInteger(m) ? fS(m) + "x" : "(" + fS(m) + ")*x") : "") + (h ? (h < 0 ? " - " + fS(-h) : (m ? " + " : "") + fS(h)) : ""); return s || "0"; };
  const cerT = (a, b, r2) => "(" + (a ? "x" + tm(-a, "", false) : "x") + ")^2 + (" + (b ? "y" + tm(-b, "", false) : "y") + ")^2 = " + fT(r2);
  const devT = (p, q, c) => "x^2 + y^2" + tm(p, "x", false) + tm(q, "y", false) + tm(c, "", false) + " = 0";
  const TRIP = [[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13]];
  const choose = (q, opts, sol, o) => { const k = opts.findIndex((x) => x[1]) + 1;
    const x = QN(q + opts.map((x, i) => "<br><b>" + (i + 1) + ")</b>&nbsp; " + x[0]).join("") + "<br>Tape le numéro de la bonne proposition.", k, sol + " C'est la proposition " + k + ".",
      { ctx: o.ctx, guide: (o.guide || []).concat([GR("Numéro de la bonne proposition ?", k, k + ") " + opts[k - 1][0] + ".")]), traps: opts.map((x, i) => (x[1] ? null : TR(i + 1, x[2]))).filter(Boolean) });
    return Object.assign(x, { choix: opts.length, shownOk: true }); };
  const L13 = {}, T13 = {}, C13L = {};
  /* copie : une forme d'origine peut renvoyer un objet partagé (on ne marque jamais l'original d'un co ou d'un ctx de 2e) */
  const C13 = (f) => () => { const q = f(); return q ? Object.assign({}, q, { co: [13] }) : q; };
  const add = (id, lv, fns) => { (L13[id] = L13[id] || {})[lv] = C13(() => { for (let t = 0; t < 14; t++) { let q = null; try { q = pk(fns)(); } catch (e) { q = null; } if (q) return q; } return GEN[id](lv); }); };
  const pool = (id, lv) => [() => GEN[id](lv)].concat(((typeof VAR !== "undefined" && VAR[id] && VAR[id][lv]) || []).filter((f) => !f.co), ((VARX[id] && VARX[id][lv]) || []).filter((f) => !f.co));
  /* forme existante par son ctx (« abc* » = préfixe) */
  const old = (id, lv, ctxs) => () => { const fs = pool(id, lv), hit = (c) => ctxs.some((x) => (x.endsWith("*") ? String(c || "").startsWith(x.slice(0, -1)) : x === c));
    for (let t = 0; t < 60; t++) { let q = null; try { q = pk(fs)(); } catch (e) { q = null; } if (q && hit(q.ctx)) return q; } return null; };
  /* forme existante sans ctx, reconnue à son énoncé : elle reçoit un ctx (technique du Jour J) */
  const oldT = (id, lv, re, ctx) => () => { const fs = pool(id, lv);
    for (let t = 0; t < 200; t++) { let q = null; try { q = pk(fs)(); } catch (e) { q = null; } if (q && !q.ctx && re.test(String(q.q))) return Object.assign({}, q, { ctx }); } return null; };

  /* 08.12 (/entretien, chapitres à la demande ; tools/decoupe_chap.py, tools/poids.md) : outils communs aux chapitres ci-dessous,
     chacun dans sa propre IIFE (marque « // @chapitre », build.py : chargé à la demande) ; registres posés à la fin de
     chaque chapitre, pour ses notions (même texte qu'avant, sur la liste des notions du chapitre). */
  const __reg = (__ks, __ts) => {
    /* ---------- registres : niveaux de 2e (VARX), TECH et COMPS de 2e (accesseurs), notions sans montée de niveau ---------- */
    globalThis.NO13 = (id, lv) => (L13[id] && L13[id][lv] ? L13[id][lv]() : null);
    globalThis.PRET13 = (globalThis.PRET13 || []).concat(__ks);
    for (const id of __ks) for (const lv of [1, 2, 3]) { const f = () => NO13(id, lv); f.co = [13]; f.only = true; VARX[id] = VARX[id] || {}; VARX[id][lv] = (VARX[id][lv] || []).concat([f]); }
    const prof13 = () => { const p = typeof state !== "undefined" && state && state.profile; return !!(p && p.system === "CH" && p.track !== "mp" && p.grade === 13); };
    /* accesseur : le profil de 2e lit ses techniques ; les autres classes lisent la valeur précédente (accesseur d'une autre classe compris) */
    const getter = (O, id, v13) => { if (!O) return; const d0 = Object.getOwnPropertyDescriptor(O, id), prev = () => (d0 ? (d0.get ? d0.get.call(O) : d0.value) : undefined);
      Object.defineProperty(O, id, { configurable: true, enumerable: true, get: () => (prof13() ? v13 : prev()), set: (v) => Object.defineProperty(O, id, { value: v, writable: true, configurable: true, enumerable: true }) }); };
    for (const id of __ts) { if (typeof TECH !== "undefined") getter(TECH, id, T13[id]); if (typeof COMPS !== "undefined" && C13L[id]) getter(COMPS, id, C13L[id]); }
  };
  /* 11.12 après-midi (/contenu, GRILLE N1–N3 en 2e Collège, tools/grille_difficulte.md) : recomposition d'une notion de 2e par
     déplacement de ses formes (ctx) entre niveaux. spec[lv] : « n:ctx1|ctx2 » (forme du niveau n d'avant) ou une fonction (forme
     neuve) ; N3 : aucun QCM, et sans figure si geo (l'élève fait son croquis). Appelée à la fin de chaque chapitre, avant __reg. */
  const grille13 = (id, spec, geo) => { const S = { 1: L13[id][1], 2: L13[id][2], 3: L13[id][3] };
    const fx = (lv, cs) => () => { for (let t = 0; t < 80; t++) { let q = null; try { q = S[lv](); } catch (e) { q = null; } if (q && cs.includes(q.ctx)) return q; } return null; };
    const nf = (f) => () => { const q = f(); if (q) { delete q.fig; q.q = String(q.q).replace(/\s*\(voir la figure\)/g, "").replace(/\s*\(Schéma pas à l'échelle\.\)/g, ""); } return q; };
    const nq = (f) => () => { const q = f(); return q && q.choix ? null : q; };
    for (const lv of [1, 2, 3]) add(id, lv, spec[lv].map((s) => { const f = typeof s === "string" ? fx(+s[0], s.slice(2).split("|")) : s; return lv === 3 ? (geo ? nf(nq(f)) : nq(f)) : f; })); };
  globalThis.C2C13 = { r6, fT, fS, QN, QX, QSet, QP, QS, GR, GX, GSet, GP, TX, pk, ri, nz, TR, TP, g2, pt, par, tm, lin, red, exS, cerT, devT, TRIP, choose, L13, T13, C13L, C13, add, grille13, pool, old, oldT, __reg };
})();
// @chapitre cart cercle cercletan droites droitesinter — Chapitre 1. Équations cartésiennes (2.GE.03–05 ; étalons E1.
(function () {
  if (typeof C2C13 === "undefined") return;
  const { r6, fT, fS, QN, QX, QSet, QP, QS, GR, GX, GSet, GP, TX, pk, ri, nz, TR, TP, g2, pt, par, tm, lin, red, exS, cerT, devT, TRIP, choose, L13, T13, C13L, C13, add, pool, old, oldT, __reg } = C2C13;
  const __L0 = new Set(Object.keys(L13)), __T0 = new Set(Object.keys(T13));
  /* =================== Chapitre 1. Équations cartésiennes (2.GE.03–05 ; étalons E1.1–E1.4) =================== */
  /* ---------- cart : distance, milieu, points, triangles ---------- */
  const perimetre = () => { const [p, q, h] = pk(TRIP), sx = pk([-1, 1]), sy = pk([-1, 1]), a = ri(-5, 5), b = ri(-5, 5), B = [a + sx * p, b], C = [a, b + sy * q], P = p + q + h;
    return QN("Calcule le périmètre du triangle " + M("ABC") + " avec " + M(pt("A", a, b)) + ", " + M(pt("B", B[0], B[1])) + " et " + M(pt("C", C[0], C[1])) + ".", P,
      M("AB = " + p) + " et " + M("AC = " + q) + " (côtés parallèles aux axes) ; " + M("BC = \\sqrt{" + p + "^2 + " + q + "^2} = " + h) + ". Périmètre : " + M(p + " + " + q + " + " + h + " = " + P) + ".",
      { ctx: "perimetre", guide: [GR("Longueur " + M("BC") + " ?", h, M("\\sqrt{" + p * p + " + " + q * q + "} = " + h) + "."), GR("Périmètre ?", P, M(P) + ".")],
        traps: [TR(2 * (p + q), M("BC") + " n'est pas " + M("AB + AC") + " : calcule la distance."), TR((p * q) / 2, "Ça, c'est l'aire du triangle.")] }); };
  const nature = () => { for (let t = 0; t < 30; t++) { const k = ri(0, 3), [p0, q0] = pk([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5]]), p = p0 * pk([1, -1]), q = q0 * pk([1, -1]), A = [ri(-4, 4), ri(-4, 4)];
      const m = pk([2, 3]), u = [p, q], v = k === 0 ? [-q * m, p * m] : k === 1 ? [q, p] : k === 2 ? [-q, p] : [q + pk([1, 2]), -p + pk([1, 2])];
      const B = [A[0] + u[0], A[1] + u[1]], C = [A[0] + v[0], A[1] + v[1]], d = u[0] * v[0] + u[1] * v[1], n1 = u[0] ** 2 + u[1] ** 2, n2 = v[0] ** 2 + v[1] ** 2;
      const rect = d === 0, iso = n1 === n2; if (k === 3 && (rect || iso)) continue; const good = rect && iso ? 2 : rect ? 0 : iso ? 1 : 3;
      const DOT = "Calcule " + M("\\vec{AB} \\cdot \\vec{AC}") + " : est-il nul ?", LEN = "Compare les longueurs " + M("AB") + " et " + M("AC") + ".";
      const msg = (r, i) => r !== rect && i !== iso ? "Revois les deux conditions. " + LEN + " " + DOT : r !== rect ? DOT : LEN;
      return choose("Soit " + M(pt("A", A[0], A[1])) + ", " + M(pt("B", B[0], B[1])) + " et " + M(pt("C", C[0], C[1])) + ". Que peut-on dire du triangle " + M("ABC") + " ?",
        /* 14.12 (lecteur critique 13 ch1, q-cart-2-1) : messages selon la condition réellement mal jugée (« une des deux conditions
           est vérifiée » s'affichait quand les deux l'étaient) */
        [["rectangle en " + M("A") + ", pas isocèle", good === 0, msg(true, false)], ["isocèle en " + M("A") + ", pas rectangle", good === 1, msg(false, true)],
          ["rectangle et isocèle en " + M("A"), good === 2, msg(true, true)], ["ni rectangle ni isocèle en " + M("A"), good === 3, msg(false, false)]],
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

  /* ---------- droites : équations réduite et cartésienne, parallèles et perpendiculaires (2.GE.03b–c) ---------- */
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

  /* ---------- cercle : équation, centre et rayon, position, intersection avec une droite (2.GE.04–05a, E1.3) ---------- */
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

  /* ---------- droitesinter : intersection, droites remarquables du triangle, problèmes (2.GE.03d–e) ---------- */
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
  /* triangle à sommets entiers dont l'orthocentre / le centre du cercle circonscrit sont entiers */
  const triInt = (want) => { for (let t = 0; t < 400; t++) { const A = [ri(-6, 6), ri(-6, 6)], B = [ri(-6, 6), ri(-6, 6)], C = [ri(-6, 6), ri(-6, 6)], D = 2 * (A[0] * (B[1] - C[1]) + B[0] * (C[1] - A[1]) + C[0] * (A[1] - B[1]));
      if (!D) continue; const s = (P) => P[0] * P[0] + P[1] * P[1], ux = (s(A) * (B[1] - C[1]) + s(B) * (C[1] - A[1]) + s(C) * (A[1] - B[1])) / D, uy = (s(A) * (C[0] - B[0]) + s(B) * (A[0] - C[0]) + s(C) * (B[0] - A[0])) / D;
      const H = [A[0] + B[0] + C[0] - 2 * ux, A[1] + B[1] + C[1] - 2 * uy], O = [ux, uy], X = want === "H" ? H : O; if (!X.every((v) => Number.isInteger(r6(v)) && Math.abs(v) <= 9)) continue;
      const sq = [[A, B], [B, C], [C, A]].map(([P, Q]) => (P[0] - Q[0]) ** 2 + (P[1] - Q[1]) ** 2); if (new Set(sq).size < 3) continue; /* scalène */
      if ([A, B, C].some((P) => P[0] === X[0] && P[1] === X[1])) continue; /* pas rectangle (H ou O sur un sommet) */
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
  /* droitesinter est dans UPC : ses formes d'origine sont aux niveaux 2 (intersection, offres, médiatrice) et 3 (hauteur, rencontre, aire) */
  add("droitesinter", 1, [old("droitesinter", 2, ["deux-points-inter"]), interRed, mediane, old("droitesinter", 2, ["offres-sport"])]);
  add("droitesinter", 2, [interFrac, old("droitesinter", 2, ["mediatrice"]), old("droitesinter", 3, ["hauteur"]), old("droitesinter", 3, ["rencontre"])]);
  add("droitesinter", 3, [paraParam, orthocentre, circCentre, old("droitesinter", 3, ["aire-triangle"])]);
  T13.droitesinter = [["Intersection de deux droites (substitution, combinaison, parallèles)", ["deux-points-inter", "inter-reduites", "inter-frac", "parallele-param"]], ["Médiane, médiatrice, hauteur ; orthocentre, centre du cercle circonscrit", ["mediane", "mediatrice", "hauteur", "orthocentre", "circ-centre"]],
    ["Problèmes (offres, rencontre, aire d'un triangle)", ["offres-sport", "rencontre", "aire-triangle"]]];
  C13L.droitesinter = ["Intersection, médiane, comparer deux offres", "Intersection fractionnaire, médiatrice, hauteur, rencontre", "Droites parallèles (paramètre), orthocentre, cercle circonscrit, aire"];

  /* ---------- cercletan : cercle par conditions, cercle tangent, tangente en un point (2.GE.04c, 2.GE.05b–c, E1.4) ---------- */
  const tanPtsHoriz = () => { const a = nz(-6, 6), b = nz(-6, 6), r = ri(2, 7);
    return QSet("En quels points la tangente au cercle " + M(cerT(a, b, r * r)) + " est-elle horizontale ? Donne leurs ordonnées.", [b - r, b + r],
      "La tangente est perpendiculaire au rayon : elle est horizontale quand le rayon est vertical, au-dessus et au-dessous du centre " + M(pt("C", a, b)) + " : " + M("y = " + b + " \\pm " + r) + ", soit " + M("y = " + (b - r)) + " et " + M("y = " + (b + r)) + ".",
      { ctx: "tan-pts-horiz", guide: [GP("Centre ? (« x ; y »)", [a, b], M(pt("C", a, b)) + "."), GSet("Ordonnées ?", [b - r, b + r], M((b - r) + " \\,;\\, " + (b + r)) + ".")], traps: [TSt([a - r, a + r], "Ce sont les abscisses des points à tangente verticale."), TSt([b - r * r, b + r * r], "Le rayon est " + M(r) + ", pas " + M(r * r) + ".")] }); };
  const REPS = [[[3, 4], [4, 3], [5, 0]], [[1, 7], [5, 5], [7, 1]], [[1, 8], [4, 7], [7, 4], [8, 1]], [[2, 3], [3, 2]], [[1, 3], [3, 1]], [[1, 4], [4, 1]], [[1, 5], [5, 1]], [[2, 5], [5, 2]]];
  const centreAxe = () => { for (let t = 0; t < 60; t++) { const a = ri(-5, 5), R0 = pk(REPS), u = pk(R0), v = pk(R0), A = [a + u[0] * pk([1, -1]), u[1] * pk([1, -1])], B = [a + v[0] * pk([1, -1]), v[1] * pk([1, -1])];
      if (a === 0 || a === 1 /* 17.12 (robot : cercletan-2 réponse = 1) */ || A[1] === 0 || B[1] === 0 || A[0] === B[0] || Math.abs(A[0]) > 9 || Math.abs(B[0]) > 9) continue; const r2 = (A[0] - a) ** 2 + A[1] ** 2;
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
  /* 11.12 après-midi (/contenu, grille N1–N3 en 2e) : chapitre 1. */
  { const G = globalThis.C2C13.grille13;
    /* forme d'un niveau d'avant (filtrée par ctx) ; sansRep : refuse un tirage dont un piège écrit la réponse (« = 5 ») */
    const fx13 = (id, lv, c) => { const f = L13[id][lv]; return () => { for (let t = 0; t < 80; t++) { let q = null; try { q = f(); } catch (e) { q = null; } if (q && q.ctx === c) return q; } return null; }; };
    const sansRep = (f) => () => { const q = f(); if (!q || !q.spec || !isFinite(q.spec.value)) return q; const a = String(Math.round(q.spec.value * 1e6) / 1e6);
      return (q.traps || []).some((t) => new RegExp("=\\s*" + a.replace(".", "\\.") + "(?![\\d,.])").test(String(t.m))) ? null : q; };
    /* nature (N2) : indice propre à la forme (l'indice général de la notion cite distance, milieu, pente) */
    const natureH = (() => { const f = fx13("cart", 2, "nature"); return () => { const q = f(); if (q) q.hint = "Calcule les carrés des trois longueurs et compare-les : deux égales (isocèle), la somme de deux égale à la troisième (rectangle)."; return q; }; })();
    const rhsR2 = () => { const a = nz(-6, 6), b = nz(-6, 6), r = ri(2, 9);
      return QN("Le cercle de centre " + M(pt("C", a, b)) + " et de rayon " + M(r) + " a pour équation " + M("(x" + tm(-a, "", false) + ")^2 + (y" + tm(-b, "", false) + ")^2 = k") + ". Que vaut " + M("k") + " ?", r * r,
        "Équation d'un cercle : " + M("(x - a)^2 + (y - b)^2 = r^2") + ", donc " + M("k = " + r + "^2 = " + r * r) + ".",
        { ctx: "rhs-r2", guide: [GR("Le membre de droite est le carré du rayon : " + M(r + "^2") + " = ?", r * r, M(r * r) + ".")], traps: [TR(r, "Le membre de droite est " + M("r^2") + ", pas " + M("r") + "."), TR(2 * r, M("r^2") + " veut dire " + M("r \\cdot r") + ".")] }); };
    const interAbs = () => { const a = nz(-4, 4), c = nz(-4, 4), x = nz(-6, 6); if (a === c) return null; const b = ri(-9, 9), d = (a - c) * x + b;
      return QN("Les droites " + M(red(a, b)) + " et " + M(red(c, d)) + " se coupent en un point. Quelle est son abscisse ?", x,
        "Au point commun, les deux ordonnées sont égales : " + M(exS(a, b) + " = " + exS(c, d)) + ", donc " + M(fT(a - c) + "x = " + fT(d - b)) + " et " + M("x = " + fT(x)) + ".",
        { ctx: "inter-abs", guide: [GR("On écrit " + M(exS(a, b) + " = " + exS(c, d)) + ". Que vaut " + M("x") + " ?", x, M("x = " + fT(x)) + ".")], traps: [TR(a * x + b, "C'est l'ordonnée du point ; on demande l'abscisse.")] }); };
    const interVert = () => { const a = nz(-5, 5), b = ri(-9, 9), x = nz(-6, 6), y = a * x + b;
      return QN("Les droites " + M(red(a, b)) + " et " + M("x = " + fT(x)) + " se coupent en un point. Quelle est son ordonnée ?", y,
        "Le point commun a pour abscisse " + M(fT(x)) + " : " + M("y = " + fT(a) + " \\cdot " + par(x) + (b ? (b > 0 ? " + " : " - ") + Math.abs(b) : "") + " = " + fT(y)) + ".",
        { ctx: "inter-vert", guide: [GR("Remplace " + M("x") + " par " + M(fT(x)) + " dans " + M(red(a, b)) + " : " + M("y") + " = ?", y, M(fT(y)) + ".")], traps: [TR(x, "C'est l'abscisse du point ; on demande l'ordonnée.")] }); };
    const perpPente = () => { const p = pk([2, 3, 4, 5, -2, -3, -4, 0.5, -0.5]), v = -1 / p;
      return QN("Une droite a pour pente " + M(fT(p)) + ". Quelle est la pente d'une droite qui lui est perpendiculaire ? (fraction acceptée)", v,
        "Deux droites (non verticales) sont perpendiculaires si le produit de leurs pentes vaut " + M("-1") + " : " + M("m' = -\\frac{1}{" + fT(p) + "} = " + fS(v)) + ".",
        { ctx: "perp-pente", guide: [GR("Produit des pentes = " + M("-1") + ". Pente cherchée ?", v, M(fS(v)) + ".")], traps: [TR(-p, "On prend l'inverse ET l'opposé."), TR(1 / p, "Il faut aussi changer le signe.")] }); };
    G("cercle", { 1: ["1:centre-rayon", "1:point-position", rhsR2, "1:equation-c"], 2: ["1:inter-axe-x", "2:centre-dev", "2:position-droite", "2:rayon-dev", "2:param-c"], 3: ["3:inter-droite", "3:trois-points", "3:inter-dev", "3:rayon-tangent"] });
    G("droitesinter", { 1: ["1:inter-reduites", interAbs, perpPente, interVert], 2: ["1:deux-points-inter", "1:mediane", "2:inter-frac", "2:hauteur", "2:mediatrice"], 3: ["1:offres-sport", "2:rencontre", "3:aire-triangle", "3:orthocentre", "3:parallele-param", "3:circ-centre"] }, true);
    /* 12.12 (/contenu, grille de 2e, demande de l'enseignant) : « v27-cart-inv » (retrouver B depuis le milieu : à rebours) monte
       au N2 ; le N1 garde 4 formes avec une forme vraiment directe : distance d'un point à l'origine (une formule). */
    const distO = () => { const [p, q, h] = pk(TRIP), sx = pk([-1, 1]), sy = pk([-1, 1]), x = sx * p, y = sy * q;
      return QN("Calcule la distance entre l'origine " + M("O(0 \\,;\\, 0)") + " et le point " + M(pt("A", x, y)) + ".", h,
        M("OA = \\sqrt{" + par(x) + "^2 + " + par(y) + "^2} = \\sqrt{" + (p * p + q * q) + "} = " + h) + ".",
        { ctx: "dist-origine", guide: [GR(M("OA^2 = " + par(x) + "^2 + " + par(y) + "^2") + " = ?", h * h, M(h * h) + ".")], traps: [TR(p + q, "On additionne les CARRÉS des coordonnées, puis on prend la racine."), TR(h * h, "C'est " + M("OA^2") + " : prends la racine.")] }); };
    G("cart", { 1: ["1:cart-n2-0", "1:cart-n1-0", "1:v27-phare", distO], 2: ["1:v27-cart-inv", "1:perimetre", natureH, "2:parallelogramme", "2:symetrique", "2:centre-gravite", "2:distance-param", "2:partage"], 3: ["3:gravite-inverse", "3:equidistant", "3:aire-determinant", "3:angle-droit"] }, true);
    { const t = T13.cart && T13.cart.find((x) => /^Distance et milieu/.test(x[0])); if (t && !t[1].includes("dist-origine")) t[1].push("dist-origine"); }
    const penteAB = () => { const x1 = ri(-6, 4), y1 = ri(-6, 6), dx = pk([1, 2, 3, 4, 5]), m = pk([2, 3, -2, -3, 0.5, -0.5, 1.5]), dy = m * dx; if (!Number.isInteger(dy)) return null;
      return QN("Quelle est la pente de la droite qui passe par " + M(pt("A", x1, y1)) + " et " + M(pt("B", x1 + dx, y1 + dy)) + " ? (fraction acceptée)", m,
        M("m = \\frac{y_B - y_A}{x_B - x_A} = \\frac{" + fT(dy) + "}{" + dx + "} = " + fS(m)) + ".",
        { ctx: "pente-ab", guide: [GR(M("\\frac{y_B - y_A}{x_B - x_A}") + " = ?", m, M(fS(m)) + ".")], traps: [TR(1 / m, "Différence des ordonnées en haut, des abscisses en bas.")] }); };
    G("droites", { 1: ["1:cartesienne-reduite", "1:inter-axes", "1:vecteur-directeur", penteAB], 2: ["1:pente-perp", "2:deux-points", "2:parallele", "2:vect-dir-cart", "2:perpendiculaire", "2:parametre"], 3: ["3:perp-cart", "3:systeme", "3:concours", "3:point-sur-droite"] });
    const tanH = sansRep(fx13("cercletan", 2, "tan-droite-h"));
    G("cercletan", { 1: ["1:v27-cer-P", "1:tan-pts-horiz", "1:diam-r2", "1:v27-cer2-axe", "1:v27-cer-diam"], 2: ["2:tan-equation", "2:v27-cer2-deux", tanH, "2:centre-axe"], 3: ["3:v27-tan-centre", "3:v27-tan-h", "3:deux-axes", "3:pente-tan", "3:tangent-oblique"] }, true);
    for (const [id, i, c] of [["cercle", 0, "rhs-r2"], ["droitesinter", 0, "inter-abs"], ["droitesinter", 1, "perp-pente"], ["droitesinter", 0, "inter-vert"], ["droites", 0, "pente-ab"]]) if (T13[id] && T13[id][i]) T13[id][i][1].push(c); }
  __reg(Object.keys(L13).filter((k) => !__L0.has(k)), Object.keys(T13).filter((k) => !__T0.has(k)));
})();
// @chapitre ineqgraph ineqpoly polydiv polyexpr polyfact — Chapitre 3. Fonctions polynomiales (2.AL.01, 2.AL.04b–c, 2.F
(function () {
  if (typeof C2C13 === "undefined") return;
  const { r6, fT, fS, QN, QX, QSet, QP, QS, GR, GX, GSet, GP, TX, pk, ri, nz, TR, TP, g2, pt, par, tm, lin, red, exS, cerT, devT, TRIP, choose, L13, T13, C13L, C13, add, pool, old, oldT, perimetre, nature, distParam, TSt, gravite, interAxes, deuxPoints, vectDirCart, perpCart, concours, cr, equationC, posPoint, interAxeX, centreDev, paramC, posDroite, interDev, troisPoints, tangentAxe, interRed, interFrac, mediane, paraParam, triInt, orthocentre, circCentre, tanPtsHoriz, REPS, centreAxe, tanEquation, tanOblique, deuxAxes, __reg } = C2C13;
  const __L0 = new Set(Object.keys(L13)), __T0 = new Set(Object.keys(T13));
  /* =================== Chapitre 3. Fonctions polynomiales (2.AL.01, 2.AL.04b–c, 2.FO.04 ; étalons E3.1–E3.5) =================== */
  /* polynômes : tableaux de coefficients, degré décroissant */
  const pmul = (a, b) => { const r = Array(a.length + b.length - 1).fill(0); a.forEach((x, i) => b.forEach((y, j) => (r[i + j] += x * y))); return r; };
  const prod = (...ps) => ps.reduce((a, b) => pmul(a, b), [1]);
  const padd = (a, b) => { const n = Math.max(a.length, b.length), A = Array(n - a.length).fill(0).concat(a), B = Array(n - b.length).fill(0).concat(b); return A.map((x, i) => x + B[i]); };
  const ptrim = (cs) => { let i = 0; while (i < cs.length - 1 && !r6(cs[i])) i++; return cs.slice(i).map(r6); };
  const pval = (cs, x) => cs.reduce((a, c) => a * x + c, 0);
  const pT = (cs, x = "x") => { cs = ptrim(cs); const d = cs.length - 1; let o = ""; cs.forEach((c, i) => { const p = d - i; o += tm(c, p === 0 ? "" : p === 1 ? x : x + "^{" + p + "}", o === ""); }); return o || "0"; };
  const pS = (cs) => { cs = ptrim(cs); const d = cs.length - 1; let o = ""; cs.forEach((c, i) => { if (!c) return; const p = d - i, a = Math.abs(c), co = p === 0 ? fS(a) : a === 1 ? "" : Number.isInteger(a) ? fS(a) : "(" + fS(a) + ")*"; o += (c < 0 ? (o ? " - " : "-") : o ? " + " : "") + co + (p === 0 ? "" : p === 1 ? "x" : "x^" + p); }); return o || "0"; };
  /* division euclidienne A = BQ + R */
  const pdiv = (A, B) => { A = ptrim(A).slice(); B = ptrim(B); const Q = []; while (A.length >= B.length) { const c = A[0] / B[0]; Q.push(c); for (let i = 0; i < B.length; i++) A[i] -= c * B[i]; A.shift(); } return [Q.length ? Q.map(r6) : [0], ptrim(A.length ? A : [0])]; };
  const xm = (r) => (r ? "(x" + tm(-r, "", false) + ")" : "x");
  const plusP = (cs) => { const t = pT(cs); return t.startsWith("-") ? " - " + t.slice(1) : " + " + t; };
  const xmS = (r) => (r ? "(x" + (r < 0 ? " + " + fS(-r) : " - " + fS(r)) + ")" : "x");
  const DIVS = [-3, -2, -1, 1, 2, 3];

  /* ---------- polydiv : théorème du reste, Horner, division par un trinôme (2.AL.01a–c) ---------- */
  const racineTest = () => { for (let t = 0; t < 30; t++) { const r = pk(DIVS), q2 = [nz(-3, 3), ri(-5, 5), nz(-6, 6)], P = pmul([1, -r], q2), others = [-2, -1, 1, 2].filter((v) => v !== r && Math.abs(pval(P, v)) > 1e-9); if (others.length < 3 || ![1, -1, 2, -2].includes(r)) continue;
      const opts = [r].concat(others.slice(0, 3)).sort((u, v) => u - v);
      return choose("Lequel de ces nombres est une racine de " + M("P(x) = " + pT(P)) + " ?", opts.map((v) => [M(v), v === r, M("P(" + v + ") = " + pval(P, v)) + " : ce n'est pas 0."]),
        "On calcule " + M("P(" + r + ") = 0") + " : " + M(r) + " est racine, donc " + M(xm(r)) + " divise " + M("P") + ".", { ctx: "racine-test", guide: [GR(M("P(" + r + ")") + " ?", 0, M("0") + ".")] }); } return null; };
  const divX2 = () => { const k = pk([1, 2, 3, -1, -2]), B = [1, 0, k], Q = [nz(-4, 4), ri(-5, 5)], Rr = [nz(-6, 6), ri(-7, 7)], A = padd(pmul(B, Q), Rr);
    return QX("Effectue la division euclidienne de " + M("A(x) = " + pT(A)) + " par " + M("B(x) = " + pT(B)) + ". Donne le reste " + M("R(x)") + ".", pS(Rr),
      M("A(x) = (" + pT(B) + ")(" + pT(Q) + ")" + plusP(Rr)) + " : quotient " + M(pT(Q)) + ", reste " + M("R(x) = " + pT(Rr)) + " (degré inférieur à 2).",
      { ctx: "div-x2", guide: [GX("Quotient " + M("Q(x)") + " ?", pS(Q), M(pT(Q)) + "."), GX("Reste ?", pS(Rr), M(pT(Rr)) + ".")], traps: [TX(pS(Q), "C'est le quotient ; le reste est ce qui reste après la soustraction.")] }); };
  const quotReste = () => { const a = pk(DIVS), Q = [nz(-3, 3), ri(-4, 4), ri(-5, 5), nz(-6, 6)], Rv = nz(-9, 9), A = padd(pmul([1, -a], Q), [Rv]);
    return QX("Divise " + M("A(x) = " + pT(A)) + " par " + M(xm(a)) + " (schéma de Horner). Donne le quotient " + M("Q(x)") + " (le reste n'est pas nul).", pS(Q),
      "Horner avec " + M(a) + " sur " + M(A.join(" \\;|\\; ")) + " : " + M(Q.concat([Rv]).join(" \\;|\\; ")) + ". Quotient " + M("Q(x) = " + pT(Q)) + ", reste " + M(Rv) + " (" + M("= A(" + a + ")") + ").",
      { ctx: "quotient-reste", guide: [GR("Reste (dernier nombre du schéma, " + M("= A(" + a + ")") + ") ?", Rv, M(Rv) + "."), GX("Quotient ?", pS(Q), M(pT(Q)) + ".")], traps: [TX(pS(pdiv(A, [1, a])[0]), "Diviser par " + M(xm(a)) + " : Horner avec " + M(a) + ", pas " + M(-a) + ".")] }); };
  const divDeg2Reste = () => { for (let t = 0; t < 30; t++) { const B = [1, nz(-3, 3), nz(-4, 4)], Q = [nz(-3, 3), ri(-4, 4)], Rr = [nz(-6, 6), ri(-8, 8)], A = padd(pmul(B, Q), Rr); if (A.some((c) => Math.abs(c) > 30)) continue;
      return QX("Effectue la division euclidienne de " + M("A(x) = " + pT(A)) + " par " + M("B(x) = " + pT(B)) + ". Donne le reste " + M("R(x)") + ".", pS(Rr),
        "Quotient " + M(pT(Q)) + " (premier terme " + M(tm(Q[0], "x", true)) + ", on soustrait " + M(tm(Q[0], "x", true) + " \\cdot (" + pT(B) + ")") + ", et ainsi de suite) : " + M("A(x) = (" + pT(B) + ")(" + pT(Q) + ")" + plusP(Rr)) + ", reste " + M("R(x) = " + pT(Rr)) + ".",
        { ctx: "div-deg2-reste", guide: [GX("Quotient " + M("Q(x)") + " ?", pS(Q), M(pT(Q)) + "."), GX("Reste ?", pS(Rr), M(pT(Rr)) + ".")], traps: [TX(pS(Q), "C'est le quotient.")] }); } return null; };
  const restePuiss = () => { const n = ri(20, 99), m = ri(11, n - 1), a = pk([1, -1]), b = nz(-6, 6), c = nz(-9, 9), Rv = a ** n + b * a ** m + c;
    if (!Rv) return null;
    return QN("Quel est le reste de la division de " + M("P(x) = x^{" + n + "}" + tm(b, "x^{" + m + "}", false) + tm(c, "", false)) + " par " + M(xm(a)) + " ?", Rv,
      "Théorème du reste : le reste vaut " + M("P(" + a + ") = " + par(a) + "^{" + n + "}" + tm(b, "\\cdot " + par(a) + "^{" + m + "}", false) + tm(c, "", false) + " = " + (a ** n) + tm(b * a ** m, "", false) + tm(c, "", false) + " = " + Rv) + ".",
      { ctx: "reste-puissance", guide: [GR(M(par(a) + "^{" + n + "}") + " ?", a ** n, M(a ** n) + "."), GR(M(par(a) + "^{" + m + "}") + " ?", a ** m, M(a ** m) + "."), GR("Reste ?", Rv, M(Rv) + ".")], traps: [TR(1 + b + c, "Diviser par " + M(xm(a)) + " : on calcule " + M("P(" + a + ")") + ", attention à la parité des exposants."), TR(pval([1, 0, 0], 0) + c, "Le reste est " + M("P(" + a + ")") + ", pas " + M("P(0)") + ".")] }); };
  const resteDeux = () => { for (let t = 0; t < 40; t++) { const a = ri(-5, 5), b = ri(-9, 9), c = nz(-9, 9), u = pk([1, 2, -1, -2]), v = pk([1, 2, -1, -2, 3]); if (u === v || !a || !b) continue; const P = [1, a, b, c], r1 = pval(P, u), r2 = pval(P, v);
      return QP("Le polynôme " + M("P(x) = x^3 + ax^2 + bx" + tm(c, "", false)) + " a pour reste " + M(r1) + " dans la division par " + M(xm(u)) + " et pour reste " + M(r2) + " dans la division par " + M(xm(v)) + ". Détermine " + M("a") + " et " + M("b") + ". Réponds « a ; b ».", [a, b],
        "Théorème du reste : " + M("P(" + u + ") = " + r1) + " et " + M("P(" + v + ") = " + r2) + ", soit " + M("\\begin{cases} " + u * u + "a" + tm(u, "b", false) + " = " + (r1 - u ** 3 - c) + " \\\\ " + v * v + "a" + tm(v, "b", false) + " = " + (r2 - v ** 3 - c) + " \\end{cases}") + " : " + M("a = " + a) + ", " + M("b = " + b) + ".",
        { ctx: "reste-deux", guide: [GR("Équation " + M("P(" + u + ") = " + r1) + " : " + M(u * u + "a" + tm(u, "b", false) + " = \\ldots"), r1 - u ** 3 - c, M(r1 - u ** 3 - c) + "."), GP("Solution « a ; b » ?", [a, b], M("(" + a + " \\,;\\, " + b + ")") + ".")], traps: [TP([b, a], "Réponds dans l'ordre « a ; b ».")] }); } return null; };
  const horner2x = () => { const Q = [nz(-3, 3), ri(-4, 4), nz(-5, 5)], Rv = nz(-6, 6), A = padd(pmul([2, -1], Q), [Rv]);
    return QX("Effectue la division de " + M("A(x) = " + pT(A)) + " par " + M("2x - 1") + ". Donne le quotient " + M("Q(x)") + ".", pS(Q),
      "Division (ou Horner avec " + M("\\frac{1}{2}") + ", puis on divise les coefficients par 2) : " + M("A(x) = (2x - 1)(" + pT(Q) + ")" + tm(Rv, "", false)) + ". Quotient " + M(pT(Q)) + ", reste " + M(Rv) + ".",
      { ctx: "horner-2x", guide: [GR("Reste " + M("= A\\left(\\frac{1}{2}\\right)") + " ?", Rv, M(Rv) + "."), GX("Quotient ?", pS(Q), M(pT(Q)) + ".")], traps: [TX(pS(Q.map((c) => 2 * c)), "Horner avec " + M("\\frac{1}{2}") + " donne le quotient par " + M("x - \\frac{1}{2}") + " : divise-le par 2.")] }); };
  add("polydiv", 1, [oldT("polydiv", 1, /reste/, "reste-xa"), oldT("polydiv", 2, /quotient/, "quotient-xa"), divX2, racineTest]);
  add("polydiv", 2, [oldT("polydiv", 3, /Détermine/, "param-k"), restePuiss, quotReste, divDeg2Reste]);
  add("polydiv", 3, [old("polydiv", 3, ["division-deg2"]), old("polydiv", 3, ["divisible-deg2"]), resteDeux, horner2x]);
  T13.polydiv = [["Théorème du reste (reste par x − a, racine, paramètre)", ["reste-xa", "racine-test", "param-k", "reste-puissance", "reste-deux"]], ["Diviser par x − a ou 2x − 1 (schéma de Horner)", ["quotient-xa", "quotient-reste", "horner-2x"]],
    ["Diviser par un polynôme de degré 2 (quotient, reste, divisibilité)", ["div-x2", "div-deg2-reste", "division-deg2", "divisible-deg2"]]];
  C13L.polydiv = ["Reste par x − a, quotient (Horner), division par x² + k", "Paramètre, reste d'une grande puissance, quotient et reste, division par un trinôme", "Division de degré 4, divisibilité par un trinôme, deux restes, division par 2x − 1"];

  /* ---------- polyfact : racine évidente, bicarrées, factorisation complète (2.AL.01d–e, 2.FO.04a) ---------- */
  const zerosT = (zs) => zs.slice().sort((u, v) => u - v).map(fT).join(" \\,;\\, ");
  const evidenceZeros = () => { for (let t = 0; t < 30; t++) { const r1 = nz(-6, 6), r2 = nz(-6, 6), k = pk([1, 1, 2, -1]); if (r1 === r2 || r1 === -r2) continue; const P = pmul([k, 0], pmul([1, -r1], [1, -r2]));
      return QSet("Résous " + M(pT(P) + " = 0") + ".", [0, r1, r2], "Mise en évidence : " + M((k === 1 ? "" : k === -1 ? "-" : k) + "x(" + pT(pmul([1, -r1], [1, -r2])) + ") = 0") + ", puis le trinôme : " + M((k === 1 ? "" : k === -1 ? "-" : k) + "x" + xm(r1) + xm(r2) + " = 0") + ". Solutions " + M(zerosT([0, r1, r2])) + ".",
        { ctx: "evidence-zeros", guide: [GSet("Solutions du trinôme (après la mise en évidence de " + M("x") + ") ?", [r1, r2], M(zerosT([r1, r2])) + "."), GSet("Toutes les solutions ?", [0, r1, r2], M(zerosT([0, r1, r2])) + ".")], traps: [TSt([r1, r2], "Après la mise en évidence de " + M("x") + ", " + M("x = 0") + " est aussi solution.")] }); } return null; };
  const produitNul = () => { for (let t = 0; t < 30; t++) { const a = ri(2, 6), r1 = nz(-6, 6), r2 = nz(-6, 6), c = nz(-7, 7); if (r1 === r2 || [a, -a].includes(c) || [r1, r2].includes(c) || [a, -a].some((v) => v === r1 || v === r2)) continue;
      return QSet("Résous " + M("(x^2 - " + a * a + ")(" + pT(pmul([1, -r1], [1, -r2])) + ")" + xm(c) + " = 0") + ".", [a, -a, r1, r2, c],
        "Produit nul : " + M("x^2 = " + a * a) + " (" + M("x = \\pm " + a) + "), le trinôme " + M(xm(r1) + xm(r2) + " = 0") + ", et " + M("x = " + c) + ". Solutions " + M(zerosT([a, -a, r1, r2, c])) + ".",
        { ctx: "produit-nul", guide: [GSet("Solutions de " + M("x^2 - " + a * a + " = 0") + " ?", [a, -a], M("\\pm " + a) + "."), GSet("Solutions du trinôme ?", [r1, r2], M(zerosT([r1, r2])) + ".")], traps: [TSt([a, r1, r2, c], M("x^2 = " + a * a) + " a deux solutions : " + M("\\pm " + a) + ".")] }); } return null; };
  const bicSimple = (neg) => () => { for (let t = 0; t < 30; t++) { const a = ri(1, 4), b = ri(2, 6); if (a === b) continue; const A = a * a, B = neg ? -b * b : b * b; const P = [1, 0, -(A + B), 0, A * B], sols = neg ? [a, -a] : [a, -a, b, -b];
      return QSet("Résous " + M(pT(P) + " = 0") + ".", sols,
        "On pose " + M("t = x^2") + " : " + M("t^2" + tm(-(A + B), "t", false) + tm(A * B, "", false) + " = 0") + ", " + M("t = " + A) + " ou " + M("t = " + B) + (neg ? " (impossible : " + M("x^2 \\ge 0") + ")" : "") + ". Donc " + M(zerosT(sols)) + ".",
        { ctx: neg ? "bicarree-neg" : "bicarree-simple", guide: [GSet("Solutions en " + M("t = x^2") + " ?", [A, B], M(zerosT([A, B])) + "."), GSet("Solutions en " + M("x") + " ?", sols, M(zerosT(sols)) + ".")], traps: [TSt([A, B], "Ce sont les valeurs de " + M("t = x^2") + " : il faut encore en tirer " + M("x") + "."), TSt(neg ? [a, -a, b, -b] : [a, b], neg ? M("x^2 = " + B) + " n'a pas de solution." : "Chaque " + M("x^2 = t > 0") + " donne deux solutions.")] }); } return null; };
  const factComplet = () => { for (let t = 0; t < 30; t++) { const rs = [nz(-4, 4), nz(-4, 4), nz(-5, 5)]; if (new Set(rs).size < 3) continue; const k = pk([1, 1, 2, -1]), P = pmul([k], prod(...rs.map((r) => [1, -r])));
      if (P.some((c) => Math.abs(c) > 60)) continue; const ex = (k === 1 ? "" : k === -1 ? "-" : k + "*") + rs.map(xmS).join("*");
      return Object.assign(QX("Factorise complètement " + M("P(x) = " + pT(P)) + ".", ex,
        "Racine évidente " + M(rs[0]) + " (" + M("P(" + rs[0] + ") = 0") + ") ; Horner : " + M("P(x) = " + xm(rs[0]) + "(" + pT(pmul([k], pmul([1, -rs[1]], [1, -rs[2]]))) + ")") + " ; le trinôme se factorise : " + M("P(x) = " + (k === 1 ? "" : k === -1 ? "-" : k) + rs.map(xm).join("")) + ".",
        { ctx: "factor-complet", guide: [GR("Une racine évidente (diviseur du terme constant) ?", rs[0], M(rs[0]) + " (il y en a d'autres)."), GX("Forme factorisée ?", ex, M((k === 1 ? "" : k === -1 ? "-" : k) + rs.map(xm).join("")) + ".")] }), { spec: { kind: "expr", expr: ex, form: "product", minFactors: 3 } }); } return null; };
  const deg4Rat = () => { for (let t = 0; t < 40; t++) { const r1 = nz(-3, 3), r2 = nz(-4, 4), num = pk([1, -1, 3, -3, 5]), den = pk([2, 3]), r3 = nz(-3, 3); if (new Set([r1, r2, r3]).size < 3 || g2(num, den) !== 1) continue;
      const P = prod([1, -r1], [1, -r2], [1, -r3], [den, -num]); if (P.some((c) => Math.abs(c) > 99)) continue; const sols = [r1, r2, r3, num / den];
      return QSet("Résous " + M(pT(P) + " = 0") + ".", sols,
        "Racines évidentes parmi les diviseurs : " + M(zerosT([r1, r2, r3].slice(0, 2))) + " ; deux divisions de Horner laissent " + M(pT(pmul([1, -r3], [den, -num]))) + ", de zéros " + M(fT(r3)) + " et " + M(fT(num / den)) + ". Solutions " + M(zerosT(sols)) + ".",
        { ctx: "deg4-rationnelles", guide: [GSet("Racines entières ?", [r1, r2, r3], M(zerosT([r1, r2, r3])) + "."), GSet("Toutes les solutions ?", sols, M(zerosT(sols)) + ".")], traps: [TSt([r1, r2, r3], "Le polynôme est de degré 4 : il reste une racine fractionnaire.")] }); } return null; };
  const tricarree = () => { const [a, b] = pk([[1, 2], [-1, 2], [1, -2], [-1, -2], [2, 3], [-1, 3], [1, 3]]), A = a ** 3, B = b ** 3, P = [1, 0, 0, -(A + B), 0, 0, A * B];
    return QSet("Résous " + M(pT(P) + " = 0") + ".", [a, b], "On pose " + M("t = x^3") + " : " + M("t^2" + tm(-(A + B), "t", false) + tm(A * B, "", false) + " = 0") + ", " + M("t = " + A) + " ou " + M("t = " + B) + ". " + M("x^3 = t") + " a une seule solution réelle : " + M(zerosT([a, b])) + ".",
      { ctx: "tricarree", guide: [GSet("Solutions en " + M("t = x^3") + " ?", [A, B], M(zerosT([A, B])) + "."), GSet("Solutions en " + M("x") + " ?", [a, b], M(zerosT([a, b])) + ".")], traps: [TSt([A, B], "Ce sont les valeurs de " + M("t = x^3") + "."), TSt([a, -a, b, -b], M("x^3 = t") + " n'a qu'une solution réelle (pas de ±).")] }); };
  const factDeg4 = () => { for (let t = 0; t < 30; t++) { const r1 = nz(-4, 4), r2 = nz(-4, 4), k = pk([1, 2, 3, 4, 5]); if (r1 === r2) continue; const P = prod([1, -r1], [1, -r2], [1, 0, k]); if (P.some((c) => Math.abs(c) > 60)) continue;
      const ex = xmS(r1) + "*" + xmS(r2) + "*(x^2 + " + k + ")";
      return Object.assign(QX("Factorise complètement " + M("P(x) = " + pT(P)) + " (un des facteurs n'a pas de zéro).", ex,
        "Racines évidentes " + M(r1) + " et " + M(r2) + " ; deux divisions de Horner laissent " + M("x^2 + " + k) + ", qui n'a pas de zéro (" + M("\\Delta < 0") + ") : " + M("P(x) = " + xm(r1) + xm(r2) + "(x^2 + " + k + ")") + ".",
        { ctx: "factor-deg4", guide: [GSet("Racines évidentes ?", [r1, r2], M(zerosT([r1, r2])) + "."), GX("Forme factorisée ?", ex, M(xm(r1) + xm(r2) + "(x^2 + " + k + ")") + ".")] }), { spec: { kind: "expr", expr: ex, form: "product", minFactors: 3 } }); } return null; };
  add("polyfact", 1, [oldT("polyfact", 1, /racine/, "racine-donnee"), evidenceZeros, bicSimple(false), produitNul]);
  add("polyfact", 2, [oldT("polyfact", 2, /racine évidente/, "racine-evidente"), oldT("polyfact", 3, /x\^4/, "bicarree"), bicSimple(true), factComplet]);
  add("polyfact", 3, [oldT("polyfact", 3, /^(?!.*x\^4)/, "racine-frac"), deg4Rat, tricarree, factDeg4]);
  T13.polyfact = [["Racine connue ou évidente, Horner, puis le trinôme", ["racine-donnee", "racine-evidente", "racine-frac", "deg4-rationnelles"]], ["Équations bicarrées (changement de variable)", ["bicarree-simple", "bicarree", "bicarree-neg", "tricarree"]],
    ["Factoriser complètement (mise en évidence, produit nul)", ["evidence-zeros", "produit-nul", "factor-complet", "factor-deg4"]]];
  C13L.polyfact = ["Racine donnée, mise en évidence, bicarrée simple, produit nul", "Racine évidente, bicarrée (t < 0 écarté), factorisation complète", "Racine fractionnaire, degré 4, x⁶ en x³, facteur sans zéro"];

  /* ---------- polyexpr : expression d'une fonction polynomiale, esquisse (2.FO.04c–d, E3.3) ---------- */
  const comportement = () => { const n = pk([2, 3, 4, 5]), a = pk([-3, -2, -1, 1, 2, 3]), side = pk(["+", "-"]);
    const rs = []; while (rs.length < Math.min(n, 3)) { const r = nz(-4, 4); if (!rs.includes(r)) rs.push(r); }
    const f = (a === 1 ? "" : a === -1 ? "-" : fT(a)) + rs.map(xm).join("") + (n === 4 ? xm(nz(5, 6)) : n === 5 ? "(x^2 + 1)" : "");
    const deg = n === 4 ? 4 : n === 5 ? 5 : rs.length;
    const lm = a * (side === "-" && deg % 2 ? -1 : 1) > 0;
    return choose("Soit " + M("f(x) = " + f) + ". Quand " + M("x") + " tend vers " + M(side + "\\infty") + ", que fait " + M("f(x)") + " ?", [["il tend vers " + M("+\\infty"), lm, "Regarde le terme de plus haut degré " + M(fT(a) + "x^{" + deg + "}") + " et le signe de " + M("x^{" + deg + "}") + "."], ["il tend vers " + M("-\\infty"), !lm, "Le signe dépend de " + M("a = " + a) + " et de la parité du degré " + M(deg) + "."]],
      "Le terme dominant est " + M(fT(a) + "x^{" + deg + "}") + " (degré " + M(deg) + (deg % 2 ? ", impair" : ", pair") + ", coefficient " + M(a) + ") : en " + M(side + "\\infty") + ", " + M("f(x) \\to " + (lm ? "+" : "-") + "\\infty") + ".",
      { ctx: "comportement", guide: [GR("Degré de " + M("f") + " ?", deg, M(deg) + ".")] }); };
  const signeIntervalle = () => { for (let t = 0; t < 30; t++) { const rs = []; while (rs.length < 3) { const r = ri(-5, 5); if (!rs.includes(r)) rs.push(r); } rs.sort((u, v) => u - v); const a = pk([1, -1, 2, -2]), dbl = pk([0, 1, 2]), mult = rs.map((_, i) => (i === dbl ? 2 : 1));
      const k = ri(0, 3), lo = k === 0 ? -Infinity : rs[k - 1], hi = k === 3 ? Infinity : rs[k], x0 = k === 0 ? rs[0] - 1 : k === 3 ? rs[2] + 1 : (lo + hi) / 2; if (hi - lo < 2 && k > 0 && k < 3) continue;
      const v = a * rs.reduce((p, r, i) => p * (x0 - r) ** mult[i], 1), pos = v > 0, iv = (k === 0 ? "]-\\infty \\,;\\, " + rs[0] : k === 3 ? "]" + rs[2] + " \\,;\\, +\\infty" : "]" + lo + " \\,;\\, " + hi) + "[";
      const f = (a === 1 ? "" : a === -1 ? "-" : a) + rs.map((r, i) => xm(r) + (mult[i] === 2 ? "^2" : "")).join("");
      return choose("Soit " + M("f(x) = " + f) + ". Quel est le signe de " + M("f(x)") + " sur l'intervalle " + M(iv) + " ?", [["toujours positif", pos, "Tableau des signes : compte les facteurs négatifs sur cet intervalle (le carré est toujours positif)."], ["toujours négatif", !pos, "Tableau des signes : compte les facteurs négatifs sur cet intervalle, sans oublier le signe de " + M(a) + "."]],
        "Tableau des signes (un carré ne change pas de signe) ; par exemple " + M("f(" + fT(x0) + ") = " + fT(v)) + (pos ? " > 0" : " < 0") + " : " + (pos ? "positif" : "négatif") + " sur tout l'intervalle.",
        { ctx: "signe-intervalle", guide: [GR("Valeur de " + M("f(" + fT(x0) + ")") + " (un point de l'intervalle) ?", v, M(fT(v)) + ".")] }); } return null; };
  const zerosPointVal = () => { for (let t = 0; t < 40; t++) { const rs = []; while (rs.length < 3) { const r = nz(-4, 4); if (!rs.includes(r)) rs.push(r); } const x1 = pk([-5, 5, 6, -6].filter((v) => !rs.includes(v))), g = (x) => rs.reduce((p, r) => p * (x - r), 1), a = pk([2, -2, 3, 0.5, -0.5]), y1 = a * g(x1), x2 = pk([0, 1, -1, 2].filter((v) => !rs.includes(v))), y2 = a * g(x2);
      if (!Number.isInteger(r6(y1)) || !Number.isInteger(r6(y2)) || Math.abs(y1) > 400 || !y2) continue;
      return QN("Une fonction polynomiale " + M("f") + " de degré 3 a pour zéros " + M(rs.join(" \\,;\\, ")) + " et son graphe passe par " + M(pt("P", x1, y1)) + ". Calcule " + M("f(" + x2 + ")") + ".", y2,
        M("f(x) = a" + rs.map(xm).join("")) + " ; avec " + M("P") + " : " + M(fT(y1) + " = a \\cdot " + par(g(x1))) + ", " + M("a = " + fT(a)) + ". Puis " + M("f(" + x2 + ") = " + fT(a) + " \\cdot " + par(g(x2)) + " = " + fT(y2)) + ".",
        { ctx: "zeros-point-valeur", guide: [GR(M("a") + " ?", a, M(fT(a)) + "."), GR(M("f(" + x2 + ")") + " ?", y2, M(fT(y2)) + ".")], traps: [TR(g(x2), "N'oublie pas le coefficient " + M("a = " + fT(a)) + "."), TR(y1, "C'est " + M("f(" + x1 + ")") + ".")] }); } return null; };
  const deuxConditions = () => { for (let t = 0; t < 40; t++) { const r = nz(-4, 4), b = ri(-5, 5), c = nz(-6, 6), P = pmul([1, -r], [1, b, c]), x1 = pk([1, -1, 2].filter((v) => v !== r)), y0 = pval(P, 0), y1 = pval(P, x1); if (!b || y1 === 0) continue;
      return QP("Une fonction polynomiale de degré 3 s'écrit " + M("f(x) = " + xm(r) + "(x^2 + bx + c)") + ". On sait que " + M("f(0) = " + y0) + " et " + M("f(" + x1 + ") = " + y1) + ". Détermine " + M("b") + " et " + M("c") + ". Réponds « b ; c ».", [b, c],
        M("f(0) = " + fT(-r) + "c = " + y0) + " donne " + M("c = " + c) + " ; " + M("f(" + x1 + ") = " + fT(x1 - r) + "(" + x1 * x1 + tm(x1, "b", false) + tm(c, "", false) + ") = " + y1) + " donne " + M("b = " + b) + ".",
        { ctx: "deux-conditions", guide: [GR(M("c") + " (avec " + M("f(0)") + ") ?", c, M(c) + "."), GR(M("b") + " ?", b, M(b) + ".")], traps: [TP([c, b], "Réponds dans l'ordre « b ; c »."), TP([b, -c], M("f(0) = " + fT(-r) + "c") + " : attention au signe.")] }); } return null; };
  /* 07.12 (/contenu, vision par compétence : 2.FO.12c « modéliser par une fonction polynomiale et interpréter » n'avait que 2 formes) :
     boîte sans couvercle pliée dans une feuille (problème type des épreuves regroupées de 2e) */
  const boite = () => { const [L, l] = pk([[30, 20], [24, 16], [40, 30], [32, 18], [28, 22]]), dom = R.rand() < 0.5, x0 = ri(2, l / 2 - 2), V = x0 * (L - 2 * x0) * (l - 2 * x0);
    const q = "Dans une feuille de carton de " + M(L + " \\times " + l) + " cm, on découpe un carré de côté " + M("x") + " cm à chaque coin, puis on plie pour obtenir une boîte sans couvercle, de volume " + M("V(x) = x(" + L + " - 2x)(" + l + " - 2x)") + " cm³. ";
    if (dom) return QN(q + "Le modèle n'a de sens que pour " + M("0 < x < b") + ". Que vaut " + M("b") + " ?", l / 2, "Les dimensions " + M(L + " - 2x") + " et " + M(l + " - 2x") + " doivent être positives : " + M("x < " + L / 2) + " et " + M("x < " + l / 2) + ", donc " + M("b = " + l / 2) + " (la plus petite contrainte).",
      { ctx: "modele-domaine", guide: [GR("Zéro de " + M(L + " - 2x") + " ?", L / 2, M(L / 2) + "."), GR("Zéro de " + M(l + " - 2x") + " ?", l / 2, M(l / 2) + "."), GR(M("b") + " (la plus petite contrainte) ?", l / 2, M(l / 2) + ".")], traps: [TR(L / 2, "Il faut aussi " + M(l + " - 2x > 0") + " : c'est la contrainte la plus forte."), TR(l, "On découpe DEUX carrés sur chaque côté : " + M("2x < " + l) + ".")] });
    return QN(q + "Calcule le volume de la boîte pour " + M("x = " + x0) + ".", V, M("V(" + x0 + ") = " + x0 + " \\cdot " + (L - 2 * x0) + " \\cdot " + (l - 2 * x0) + " = " + V) + " cm³ (fond de " + M((L - 2 * x0) + " \\times " + (l - 2 * x0)) + " cm, hauteur " + M(x0) + " cm).",
      { ctx: "modele-volume", guide: [GR("Longueur du fond ?", L - 2 * x0, M(L + " - 2 \\cdot " + x0 + " = " + (L - 2 * x0)) + "."), GR("Volume ?", V, M(V) + " cm³.")], traps: [TR(x0 * (L - x0) * (l - x0), "On enlève " + M("x") + " de CHAQUE côté : " + M(L + " - 2x") + "."), TR(L * l * x0, "Le fond n'est plus la feuille entière.")] }); };
  add("polyexpr", 1, [oldT("polyexpr", 1, /f\(0\)/, "a-par-f0"), old("polyexpr", 1, ["v27-poly-parab"]), old("polyexpr", 1, ["v27-poly-pt"]), old("polyexpr", 2, ["v27-poly2-val"]), comportement]);
  add("polyexpr", 2, [oldT("polyexpr", 2, /double/, "double-f0"), old("polyexpr", 2, ["v27-poly2-pt"]), signeIntervalle, zerosPointVal, boite]);
  add("polyexpr", 3, [old("polyexpr", 3, ["deg4-conditions"]), old("polyexpr", 3, ["trois-zeros-point"]), old("polyexpr", 3, ["zero-double-point"]), deuxConditions]);
  T13.polyexpr = [["Zéros simples et un point : le coefficient a", ["a-par-f0", "v27-poly-parab", "v27-poly-pt", "zeros-point-valeur", "trois-zeros-point"]], ["Zéro double (multiplicité) et un point", ["v27-poly2-val", "double-f0", "v27-poly2-pt", "zero-double-point"]],
    ["Esquisse (comportement, signe) et polynôme sous conditions", ["comportement", "signe-intervalle", "deg4-conditions", "deux-conditions", "modele-domaine", "modele-volume"]]];
  C13L.polyexpr = ["Coefficient a par f(0) ou un point, comportement à l'infini", "Zéro double, signe sur un intervalle, image après avoir trouvé a", "Degré 4 sous conditions, forme développée, deux conditions"];

  /* ---------- ineqpoly : inéquations polynomiales, tableau des signes (2.AL.04b–c, E3.4) ---------- */
  const OPS = ["<", "<=", ">", ">="], OPT = { "<": "<", "<=": "\\le", ">": ">", ">=": "\\ge" }, NEG = { "<": ">=", "<=": ">", ">": "<=", ">=": "<" };
  const ssT = (ivs) => SolSet.show(ivs, true);
  const evidence2 = () => { for (let t = 0; t < 20; t++) { const a = nz(-9, 9), k = pk([1, 1, 2, -1]), op = pk(OPS), f = (x) => k * x * (x - a), ivs = signSet(f, [0, a], [], op);
      return QS("Résous " + M(pT([k, -k * a, 0]) + " " + OPT[op] + " 0") + ". Donne l'ensemble des solutions (intervalles).", ivs,
        "Mise en évidence : " + M((k === 1 ? "" : k === -1 ? "-" : k) + "x" + xm(a)) + ", zéros " + M(zerosT([0, a])) + " ; tableau des signes : " + M("S = " + ssT(ivs)) + ".",
        { ctx: "evidence-2", guide: [GSet("Zéros ?", [0, a], M(zerosT([0, a])) + "."), { ask: "Ensemble des solutions ?", spec: solsetSpec(ivs), sol: M(ssT(ivs)) + "." }], traps: [{ spec: solsetSpec(signSet(f, [0, a], [], NEG[op])), m: "Tu as pris les intervalles du signe contraire." }] }); } return null; };
  const diffCarres = () => { for (let t = 0; t < 30; t++) { const a = ri(2, 6), b = nz(-6, 6); if (Math.abs(b) === a) continue; const op = pk(OPS), f = (x) => (x * x - a * a) * (x - b), z = [-a, a, b], ivs = signSet(f, z, [], op);
      return QS("Résous " + M("(x^2 - " + a * a + ")" + xm(b) + " " + OPT[op] + " 0") + ". Donne l'ensemble des solutions (intervalles).", ivs,
        M("x^2 - " + a * a + " = (x - " + a + ")(x + " + a + ")") + " : trois facteurs, zéros " + M(zerosT(z)) + ". Tableau des signes : " + M("S = " + ssT(ivs)) + ".",
        { ctx: "diff-carres", guide: [GSet("Zéros ?", z, M(zerosT(z)) + "."), { ask: "Ensemble des solutions ?", spec: solsetSpec(ivs), sol: M(ssT(ivs)) + "." }], traps: [{ spec: solsetSpec(signSet((x) => (x - a) * (x - b), [a, b], [], op)), m: M("x^2 - " + a * a) + " s'annule aussi en " + M(-a) + "." }] }); } return null; };
  const produit4 = () => { for (let t = 0; t < 40; t++) { const k = nz(-5, 5), d = nz(-5, 5), e = nz(-6, 6), n = pk([1, -1, 3, -3]); if (new Set([k, d, e, n / 2]).size < 4) continue; const op = pk(OPS), f = (x) => (k - x) * (x - d) ** 2 * (x - e) * (2 * x - n), z = [k, d, e, n / 2], ivs = signSet(f, z, [], op);
      return QS("Résous " + M("(" + k + " - x)" + xm(d) + "^2" + xm(e) + "(2x" + tm(-n, "", false) + ") " + OPT[op] + " 0") + ". Donne l'ensemble des solutions (intervalles, fractions acceptées ; un point isolé s'écrit par exemple « x = 2 »).", ivs,
        "Zéros " + M(zerosT(z)) + " ; " + M(xm(d) + "^2") + " ne change pas de signe (zéro double), " + M("(" + k + " - x)") + " est négatif à droite de " + M(k) + ". Tableau des signes : " + M("S = " + ssT(ivs)) + ".",
        { ctx: "produit-4", guide: [GSet("Zéros du membre de gauche ?", z, M(zerosT(z)) + "."), { ask: "Ensemble des solutions ?", spec: solsetSpec(ivs), sol: M(ssT(ivs)) + "." }],
          traps: [{ spec: solsetSpec(signSet((x) => (x - k) * (x - d) ** 2 * (x - e) * (2 * x - n), z, [], op)), m: "Le facteur " + M("(" + k + " - x)") + " est négatif quand " + M("x > " + k) + "." }, { spec: solsetSpec(signSet((x) => (k - x) * (x - d) * (x - e) * (2 * x - n), z, [], op)), m: "Le carré ne change pas de signe en " + M(d) + "." }] }); } return null; };
  add("ineqpoly", 1, [old("ineqpoly", 1, ["facteur-negatif"]), old("ineqpoly", 1, ["produit-3"]), old("ineqpoly", 1, ["zero-double"]), evidence2]);
  add("ineqpoly", 2, [old("ineqpoly", 2, ["mise-en-evidence"]), old("ineqpoly", 2, ["trinome-positif"]), old("ineqpoly", 2, ["demi-entier"]), diffCarres]);
  add("ineqpoly", 3, [old("ineqpoly", 3, ["bicarree"]), old("ineqpoly", 3, ["racine-evidente"]), old("ineqpoly", 3, ["comparer"]), produit4]);
  T13.ineqpoly = [["Inéquation produit (tableau des signes)", ["facteur-negatif", "produit-3", "demi-entier", "produit-4"]], ["Factoriser d'abord (mise en évidence, différence de carrés, racine évidente, bicarrée)", ["evidence-2", "mise-en-evidence", "diff-carres", "racine-evidente", "bicarree"]],
    ["Zéro double, facteur toujours positif, comparer deux membres", ["zero-double", "trinome-positif", "comparer"]]];
  C13L.ineqpoly = ["Produit de facteurs, facteur négatif, zéro double, mise en évidence", "Mise en évidence, facteur toujours positif, différence de carrés", "Bicarrée, racine évidente, comparer, cinq facteurs"];

  /* ---------- ineqgraph : résoudre graphiquement (2.AL.04e) — formes graphiques de ch1c_trous.js réparties par difficulté ---------- */
  add("ineqgraph", 1, [old("ineqgraph", 1, ["signe-f"]), old("ineqgraph", 1, ["f-et-constante"]), old("ineqgraph", 1, ["f-et-g"]), old("ineqgraph", 2, ["entiers"])]);
  add("ineqgraph", 2, [old("ineqgraph", 2, ["hyperbole"]), old("ineqgraph", 2, ["racine-double"]), old("ineqgraph", 2, ["entiers"]), old("ineqgraph", 3, ["trois-intersections"])]);
  add("ineqgraph", 3, [old("ineqgraph", 2, ["racine-double"]), old("ineqgraph", 3, ["encadrement"]), old("ineqgraph", 3, ["algebre-et-graphe"]), old("ineqgraph", 3, ["trois-intersections"])]);
  T13.ineqgraph = [["Signe de f : courbe au-dessus ou au-dessous de l'axe (asymptote, zéro double)", ["signe-f", "hyperbole", "racine-double"]], ["f(x) ≷ k : droite horizontale, encadrement, solutions entières", ["f-et-constante", "entiers", "encadrement"]],
    ["f(x) ≷ g(x) : deux courbes (trois intersections, intersection à calculer)", ["f-et-g", "trois-intersections", "algebre-et-graphe"]]];
  C13L.ineqgraph = ["Lire f(x) ≷ 0, f(x) ≷ k, f(x) ≷ g(x), compter les entiers", "Asymptote verticale, zéro double, solutions entières, trois intersections", "Zéro double, encadrement, intersection à calculer, trois intersections"];

  Object.assign(C2C13, { pmul, prod, padd, ptrim, pval, pT, pS, pdiv, xm, plusP, xmS, DIVS, racineTest, divX2, quotReste, divDeg2Reste, restePuiss, resteDeux, horner2x, zerosT, evidenceZeros, produitNul, bicSimple, factComplet, deg4Rat, tricarree, factDeg4, comportement, signeIntervalle, zerosPointVal, deuxConditions, boite, OPS, OPT, NEG, ssT, evidence2, diffCarres, produit4 });
  /* 11.12 après-midi (/contenu, grille N1–N3 en 2e) : chapitre 3. */
  { const G = globalThis.C2C13.grille13;
    const zerosFact = () => { const a = nz(-7, 7), b = nz(-7, 7), c = pk([1, 3, 5, -1, -3]); if (a === b) return null;
      return QSet("Résous " + M("(x" + tm(-a, "", false) + ")(x" + tm(-b, "", false) + ")(2x" + tm(-c, "", false) + ") = 0") + ". Sépare les solutions par « ; ».", [a, b, c / 2],
        "Un produit est nul si l'un de ses facteurs est nul : " + M("x = " + fT(a)) + ", " + M("x = " + fT(b)) + " ou " + M("2x = " + fT(c)) + ", soit " + M("x = " + fS(c / 2)) + ".",
        { ctx: "zeros-facteurs", guide: [GR("Le facteur " + M("2x" + tm(-c, "", false)) + " s'annule pour " + M("x") + " = ?", c / 2, M(fS(c / 2)) + ".")] }); };
    const valP = () => { const a = pk([-2, -1, 1, 2, 3]), b = ri(-5, 5), c = ri(-9, 9), d = ri(-12, 12), v = a ** 3 + b * a * a + c * a + d;
      return QN("Soit " + M("P(x) = x^3" + tm(b, "x^2", false) + tm(c, "x", false) + tm(d, "", false)) + ". Calcule " + M("P(" + fT(a) + ")") + ".", v,
        M("P(" + fT(a) + ") = " + par(a) + "^3" + (b ? " + " + par(b) + " \\cdot " + par(a) + "^2" : "") + (c ? " + " + par(c) + " \\cdot " + par(a) : "") + (d ? " + " + par(d) : "") + " = " + fT(v)) + "." + (v ? "" : " Donc " + M(fT(a)) + " est une racine de " + M("P") + "."),
        { ctx: "valeur-P", guide: [GR(M(par(a) + "^3") + " = ?", a ** 3, M(fT(a ** 3)) + "."), GR(M("P(" + fT(a) + ")") + " = ?", v, M(fT(v)) + ".")], traps: [TR(-(a ** 3) + b * a * a + c * a + d, M(par(a) + "^3") + " : attention au signe.")] }); };
    /* 12.12 (/contenu, grille de 2e, demande de l'enseignant) : « evidence-zeros » (mise en évidence PUIS trinôme à résoudre) monte au
       N2 ; forme directe au N1 : compléter une mise en évidence (une étape). */
    const evSimple = () => { const a = pk([2, 3, 4, 5]), b = ri(2, 9), n = pk([1, 2]);
      const xn = n === 1 ? "x" : "x^2", lhs = a + "x^{" + (n + 1) + "} + " + a * b + xn;
      return QN("Complète la mise en évidence : " + M(lhs.replace("x^{2}", "x^2") + " = " + a + xn + "(x + \\square)") + ". Quel nombre remplace " + M("\\square") + " ?", b,
        M(a * b + xn + " = " + a + xn + " \\cdot " + b) + ", donc " + M(lhs.replace("x^{2}", "x^2") + " = " + a + xn + "(x + " + b + ")") + ".",
        { ctx: "evidence-simple", guide: [GR(M(a * b + xn) + " = " + M(a + xn) + " · ?", b, M(b) + ".")], traps: [TR(a * b, "On divise " + M(a * b + xn) + " par le facteur mis en évidence " + M(a + xn) + "."), TR(a, "C'est le facteur mis en évidence ; le nombre cherché reste dans la parenthèse.")] }); };
    G("polyfact", { 1: ["1:produit-nul", zerosFact, valP, evSimple], 2: ["1:evidence-zeros", "1:bicarree-simple", "1:racine-donnee", "2:racine-evidente", "2:factor-complet", "2:bicarree", "2:bicarree-neg"], 3: ["3:racine-frac", "3:factor-deg4", "3:tricarree", "3:deg4-rationnelles"] });
    { const t = T13.polyfact && T13.polyfact.find((x) => /mise en évidence/.test(x[0])); if (t && !t[1].includes("evidence-simple")) t[1].push("evidence-simple"); }
    G("polydiv", { 1: ["1:racine-test", "1:quotient-xa", "1:reste-xa", "1:div-x2"], 2: ["2:quotient-reste", "2:div-deg2-reste", "2:reste-puissance", "2:param-k"], 3: ["3:reste-deux", "3:divisible-deg2", "3:division-deg2", "3:horner-2x"] });
    for (const [id, i, c] of [["polyfact", 0, "zeros-facteurs"], ["polyfact", 0, "valeur-P"]]) if (T13[id] && T13[id][i]) T13[id][i][1].push(c); }
  __reg(Object.keys(L13).filter((k) => !__L0.has(k)), Object.keys(T13).filter((k) => !__T0.has(k)));
})();
// @chapitre eqrat fracetage fracrat homog homogrec ineqfrac probrat valint — Chapitre 4. Fonctions rationnelles (2.AL.02–04d, 2.FO.06, 2.
(function () {
  if (typeof C2C13 === "undefined") return;
  const { r6, fT, fS, QN, QX, QSet, QP, QS, GR, GX, GSet, GP, TX, pk, ri, nz, TR, TP, g2, pt, par, tm, lin, red, exS, cerT, devT, TRIP, choose, L13, T13, C13L, C13, add, pool, old, oldT, perimetre, nature, distParam, TSt, gravite, interAxes, deuxPoints, vectDirCart, perpCart, concours, cr, equationC, posPoint, interAxeX, centreDev, paramC, posDroite, interDev, troisPoints, tangentAxe, interRed, interFrac, mediane, paraParam, triInt, orthocentre, circCentre, tanPtsHoriz, REPS, centreAxe, tanEquation, tanOblique, deuxAxes, pmul, prod, padd, ptrim, pval, pT, pS, pdiv, xm, plusP, xmS, DIVS, racineTest, divX2, quotReste, divDeg2Reste, restePuiss, resteDeux, horner2x, zerosT, evidenceZeros, produitNul, bicSimple, factComplet, deg4Rat, tricarree, factDeg4, comportement, signeIntervalle, zerosPointVal, deuxConditions, boite, OPS, OPT, NEG, ssT, evidence2, diffCarres, produit4, __reg } = C2C13;
  const __L0 = new Set(Object.keys(L13)), __T0 = new Set(Object.keys(T13));
  /* =================== Chapitre 4. Fonctions rationnelles (2.AL.02–04d, 2.FO.06, 2.FO.12c ; étalons E4.1–E4.4) =================== */
  const QF = (q, ex, sol, o, form) => { const x = QX(q, ex, sol, o); if (x && form) x.spec = Object.assign({}, x.spec, { form }); return x; };
  const fr = (n, d) => "\\frac{" + n + "}{" + d + "}";
  const lnT = (a, b) => tm(a, "x", true) + tm(b, "", !a);              // ax + b en TeX
  const lnS = (a, b) => (a === 1 ? "x" : a === -1 ? "-x" : a + "*x") + (b ? (b < 0 ? " - " + -b : " + " + b) : "");
  /* ---------- fracrat ---------- */
  const produitSimple = () => { for (let t = 0; t < 30; t++) { const a = nz(-6, 6), b = nz(-6, 6), c = nz(-6, 6); if (new Set([a, b, c, -a]).size < 4) continue;
      return QF("Simplifie " + M(fr(pT([1, 0, -a * a]), xm(b).slice(1, -1) || "x") + " \\cdot " + fr(xm(b).slice(1, -1) || "x", xm(a).slice(1, -1))) + " (pour les valeurs de " + M("x") + " permises).", lnS(1, a),
        M(pT([1, 0, -a * a]) + " = " + xm(a) + xm(-a)) + " ; on simplifie par " + M(xm(a)) + " et " + M(xm(b)) + " : il reste " + M(lnT(1, a)) + ".",
        { ctx: "produit-simple", guide: [GX("Factorise " + M(pT([1, 0, -a * a])), xmS(a) + "*" + xmS(-a), M(xm(a) + xm(-a)) + ".")], traps: [TX(lnS(1, -a), "Il reste le facteur " + M(xm(-a)) + ", pas " + M(xm(a)) + ".")] }, "nodiv"); } return null; };
  const sommeMemeDen = () => { for (let t = 0; t < 30; t++) { const a = nz(-6, 6), c = nz(-8, 8), k = pk([2, 3, -2]), num2 = k * a; if (c + num2 <= 0) continue;
      /* (k x + c)/(x − a) − (c + k a)/(x − a) = k(x − a)/(x − a) = k */
      return QX("Simplifie " + M(fr(lnT(k, c), lnT(1, -a)) + " - " + fr(fT(c + num2), lnT(1, -a))) + " (pour " + M("x \\ne " + a) + ").", String(k),
        "Même dénominateur : " + M(fr(lnT(k, c) + " - " + par(c + num2), lnT(1, -a)) + " = " + fr(lnT(k, -num2), lnT(1, -a)) + " = " + fr(k + xm(a), lnT(1, -a)) + " = " + k) + ".",
        { ctx: "somme-meme-den", guide: [GX("Numérateur réduit ?", lnS(k, -num2), M(lnT(k, -num2)) + "."), GR("Résultat ?", k, M(k) + ".")], traps: [TR(-k, "Le signe « − » devant la fraction porte sur tout le numérateur.")] }); } return null; };
  const quotientFrac = () => { for (let t = 0; t < 30; t++) { const a = ri(2, 6), b = nz(-6, 6); if (Math.abs(b) === a) continue;
      /* (x² − a²)/(x + b) ÷ (x − a)/(x² − b²) = (x + a)(x − b) */
      const ex = "(x + " + a + ")*" + xmS(b);
      return QF("Simplifie " + M(fr(pT([1, 0, -a * a]), lnT(1, b)) + " \\div " + fr(lnT(1, -a), pT([1, 0, -b * b]))) + " (pour les valeurs de " + M("x") + " permises).", ex,
        "On multiplie par l'inverse : " + M(fr(xm(a) + xm(-a), xm(-b)) + " \\cdot " + fr(xm(b) + xm(-b), xm(a))) + " " + M("= " + xm(-a) + xm(b)) + ".",
        { ctx: "quotient-frac", guide: [GX("Factorise " + M(pT([1, 0, -b * b])), xmS(b) + "*" + xmS(-b), M(xm(b) + xm(-b)) + ".")], traps: [TX("(x - " + a + ")*" + xmS(-b), "Diviser par une fraction, c'est multiplier par son INVERSE.")] }, "nodiv"); } return null; };
  const sommeDeux = () => { for (let t = 0; t < 30; t++) { const a = ri(1, 6), u = nz(-5, 5), v = nz(-5, 5); if (u + v === 0) continue; const A = u + v, B = a * (u - v);
      const ex = "(" + lnS(A, B) + ")/(x^2 - " + a * a + ")";
      return QF("Écris comme une seule fraction : " + M(fr(u, "x - " + a) + (v < 0 ? " - " : " + ") + fr(Math.abs(v), "x + " + a)) + ".", ex,
        "Dénominateur commun " + M("(x - " + a + ")(x + " + a + ") = x^2 - " + a * a) + " : " + M(fr(u + "(x + " + a + ")" + tm(v, "(x - " + a + ")", false), "x^2 - " + a * a) + " = " + fr(lnT(A, B), "x^2 - " + a * a)) + ".",
        { ctx: "somme-deux", guide: [GX("Numérateur réduit ?", lnS(A, B), M(lnT(A, B)) + ".")], traps: [TX("(" + (u + v) + ")/(2*x)", "On n'additionne pas les dénominateurs : dénominateur commun " + M("(x - " + a + ")(x + " + a + ")") + ".")] }, "onefrac"); } return null; };
  add("fracrat", 1, [old("fracrat", 1, ["diff-carres"]), old("fracrat", 1, ["trinome"]), old("fracrat", 1, ["evidence"]), produitSimple, sommeMemeDen]);
  add("fracrat", 2, [old("fracrat", 2, ["oppose"]), old("fracrat", 2, ["evidence-diff"]), old("fracrat", 2, ["deux-trinomes"]), quotientFrac, sommeDeux]);
  add("fracrat", 3, [old("fracrat", 3, ["produit"]), old("fracrat", 3, ["carre-parfait"]), old("fracrat", 3, ["division"]), old("fracrat", 3, ["difference"])]);
  T13.fracrat = [["Simplifier (factoriser numérateur et dénominateur)", ["diff-carres", "trinome", "evidence", "oppose", "evidence-diff", "deux-trinomes", "carre-parfait"]], ["Multiplier et diviser des fractions rationnelles", ["produit-simple", "quotient-frac", "produit", "division"]],
    ["Additionner et soustraire (dénominateur commun)", ["somme-meme-den", "somme-deux", "difference"]]];
  C13L.fracrat = ["Simplifier, produit simple, même dénominateur", "Opposé, deux trinômes, quotient, somme de deux fractions", "Produit, carré parfait, division, différence"];

  /* ---------- eqrat ---------- */
  const xKsurX = () => { const a = ri(2, 9), b = pk([1, 2, 3]), k = b * a * a;
    return QSet("Résous " + M(fr(k, "x") + " = " + (b === 1 ? "" : b) + "x") + ".", [a, -a], "Domaine " + M("x \\ne 0") + " ; on multiplie par " + M("x") + " : " + M((b === 1 ? "" : b) + "x^2 = " + k) + ", " + M("x^2 = " + a * a) + " : " + M("x = " + -a) + " ou " + M("x = " + a) + ".",
      { ctx: "x-egal-k-sur-x", guide: [GR(M("x^2") + " ?", a * a, M(a * a) + "."), GSet("Solutions ?", [a, -a], M(-a + " \\,;\\, " + a) + ".")], traps: [TSt([a], M("x^2 = " + a * a) + " a deux solutions.")] }); };
  const memeDen = () => { for (let t = 0; t < 30; t++) { const a = nz(-6, 6), k = pk([2, 3, -1, 4]);
      const p = R.int(-6, 6), q = nz(-9, 9); /* (x + p)/(x − a) − q/(x − a) = k  ⇔ x + p − q = k(x − a) ⇔ x(1 − k) = −ka − p + q */ if (k === 1 || p === q) continue; const x0 = (-k * a - p + q) / (1 - k); if (!Number.isInteger(r6(x0)) || x0 === a) continue;
      return QSet("Résous " + M(fr(lnT(1, p), lnT(1, -a)) + " - " + fr(q, lnT(1, -a)) + " = " + k) + ".", [x0],
        "Domaine " + M("x \\ne " + a) + " ; même dénominateur : " + M(lnT(1, p - q) + " = " + k + "(" + lnT(1, -a) + ")") + ", donc " + M("x = " + x0) + " (admissible).",
        { ctx: "meme-den", guide: [GR("Valeur interdite ?", a, M(a) + "."), GSet("Solution ?", [x0], M(x0) + ".")], traps: [TSt([(-k * a - p - q) / (1 - k)], "Le « − » devant la fraction : " + M("-" + q) + ", et non " + M("+" + q) + ".")] }); } return null; };
  const deg2Simple = () => { for (let t = 0; t < 40; t++) { const r1 = nz(-6, 6), r2 = nz(-6, 6), b = r1 + r2; if (r1 === r2 || !b || (r1 * r2) % b) continue; const a = (r1 * r2) / b; if (!a || [r1, r2].includes(a)) continue;
      return QSet("Résous " + M(fr("x", lnT(1, -a)) + " = " + fr(b, "x")) + ".", [r1, r2],
        "Domaine " + M("x \\ne 0") + " et " + M("x \\ne " + a) + " ; produit en croix : " + M("x^2 = " + b + "(" + lnT(1, -a) + ")") + ", soit " + M(pT([1, -b, a * b]) + " = 0") + " : " + M("x = " + r1) + " ou " + M("x = " + r2) + ".",
        { ctx: "deg2-simple", guide: [GX("Équation du 2e degré obtenue (= 0) ?", pS([1, -b, a * b]), M(pT([1, -b, a * b]) + " = 0") + "."), GSet("Solutions ?", [r1, r2], M(zerosT([r1, r2])) + ".")], traps: [TSt([r1], "Deux solutions, toutes deux admissibles.")] }); } return null; };
  const etrangere = () => { for (let t = 0; t < 60; t++) { const a = nz(-5, 5), r = nz(-6, 6), b = nz(-5, 5), q = nz(-4, 4); if (r === a || r === -a || r === -b || a === -b) continue; const p = -(a + r) - b - q, R0 = p * b - q * a - a * r;
      if (Math.abs(p) > 9 || !R0) continue; const D = xm(a) + xm(-b);
      return QSet("Résous " + M(fr(lnT(1, p), lnT(1, -a)) + (q < 0 ? " - " : " + ") + fr(Math.abs(q), lnT(1, b)) + " = " + fr(R0, D)) + ".", [r],
        "Domaine " + M("x \\ne " + a) + " et " + M("x \\ne " + -b) + ". On multiplie par " + M(D) + " : " + M(pT([1, p + b + q, p * b - q * a - R0]) + " = 0") + ", de solutions " + M(a) + " et " + M(r) + ". Or " + M(a) + " est interdite : " + M("S = \\{" + r + "\\}") + ".",
        { ctx: "etrangere", guide: [GSet("Solutions de l'équation du 2e degré ?", [a, r], M(zerosT([a, r])) + "."), GR("Laquelle est admissible ?", r, M(r) + " (" + M(a) + " annule un dénominateur).")], traps: [TSt([a, r], M(a) + " est une valeur interdite : on l'écarte.")] }); } return null; };
  add("eqrat", 1, [oldT("eqrat", 1, /= /, "proportion-simple"), old("eqrat", 1, ["v27-rat-x"]), old("eqrat", 1, ["v27-rat-lin"]), xKsurX, memeDen]);
  add("eqrat", 2, [old("eqrat", 2, ["v27-rat2-x"]), oldT("eqrat", 2, /= /, "produit-croix"), old("eqrat", 2, ["v27-rat2-somme"]), deg2Simple]);
  add("eqrat", 3, [old("eqrat", 3, ["v27-rat3-lin"]), old("eqrat", 3, ["v27-rat3-xx"]), oldT("eqrat", 3, /= /, "denominateur-commun"), etrangere]);
  T13.eqrat = [["Proportion, produit en croix", ["proportion-simple", "v27-rat-x", "v27-rat-lin", "v27-rat2-x", "produit-croix", "v27-rat3-lin"]], ["Multiplier par x : se ramener au 2e degré", ["x-egal-k-sur-x", "deg2-simple", "v27-rat3-xx"]],
    ["Dénominateur commun, solution étrangère écartée", ["meme-den", "v27-rat2-somme", "denominateur-commun", "etrangere"]]];
  C13L.eqrat = ["Proportion, a/x = b, même dénominateur, k/x = x", "Proportions, sommes, se ramener au 2e degré", "2e degré, dénominateur commun, solution interdite écartée"];

  /* ---------- ineqfrac ---------- */
  const SS = (q, ivs, sol, o) => QS(q, ivs, sol, o);
  const GSSv = (ask, ivs) => ({ ask, spec: solsetSpec(ivs), sol: M(ssT(ivs)) + "." });
  const TSv = (ivs, m) => ({ spec: solsetSpec(ivs), m });
  const comparerSimple = () => { for (let t = 0; t < 30; t++) { const a = nz(-5, 5), k = pk([1, 2, 3, -1, -2]), c = k * ri(2, 5) * pk([1, -1]), op = pk(OPS); const z = a + c / k; if (z === a) continue;
      /* c/(x − a) op k ⇔ (c − k(x − a))/(x − a) op 0 ⇔ (−kx + c + ka)/(x − a) */ const f = (x) => (c - k * (x - a)) / (x - a), ivs = signSet(f, [z], [a], op);
      return SS("Résous " + M(fr(c, lnT(1, -a)) + " " + OPT[op] + " " + k) + ". Donne l'ensemble des solutions (intervalles).", ivs,
        "On ne multiplie pas par " + M(lnT(1, -a)) + " (signe inconnu) : " + M(fr(c, lnT(1, -a)) + " - " + par(k) + " = " + fr(lnT(-k, c + k * a), lnT(1, -a))) + " " + M(OPT[op] + " 0") + ". Zéro " + M(fT(z)) + ", valeur interdite " + M(a) + " : " + M("S = " + ssT(ivs)) + ".",
        { ctx: "comparer-simple", guide: [GR("Zéro du numérateur ?", z, M(fT(z)) + "."), GSSv("Ensemble des solutions ?", ivs)], traps: [TSv(signSet((x) => c - k * (x - a), [z], [], op), "On ne peut pas multiplier par " + M(lnT(1, -a)) + " sans connaître son signe."), TSv(signSet(f, [z], [a], NEG[op]), "Tu as pris le signe contraire.")] }); } return null; };
  const domaineRacine = (hard) => () => { for (let t = 0; t < 30; t++) { const a = nz(-6, 6), b = nz(-6, 6), c = ri(2, 5); if (a === b || (hard && (c === Math.abs(b)))) continue;
      const f = hard ? (x) => (x * x - c * c) / (x - b) : (x) => (x - a) / (x - b), z = hard ? [-c, c] : [a], ivs = signSet(f, z, [b], ">="), num = hard ? "x^2 - " + c * c : lnT(1, -a);
      return SS("Donne le domaine de définition de " + M("f(x) = \\sqrt{" + fr(num, lnT(1, -b)) + "}") + " (intervalles).", ivs,
        "Il faut " + M(fr(num, lnT(1, -b)) + " \\ge 0") + " (et " + M("x \\ne " + b) + ") : zéros " + M(zerosT(z)) + ", valeur interdite " + M(b) + ". Tableau des signes : " + M("D_f = " + ssT(ivs)) + ".",
        { ctx: hard ? "domaine-racine3" : "domaine-racine", guide: [GSSv("Ensemble où " + M(fr(num, lnT(1, -b)) + " \\ge 0") + " ?", ivs)], traps: [TSv(signSet(f, z.concat([b]), [], ">="), "La valeur " + M(b) + " annule le dénominateur : elle est exclue."), TSv(signSet(f, z, [b], ">"), "Une racine de 0 existe : les zéros du numérateur sont dans le domaine.")] }); } return null; };
  const quotientTrinomes = () => { for (let t = 0; t < 40; t++) { const a = nz(-5, 5), b = nz(-5, 5), c = nz(-5, 5), d = nz(-5, 5); if (new Set([a, b, c, d]).size < 4) continue; const op = pk(OPS), f = (x) => ((x - a) * (b - x)) / ((x - c) * (x - d)), ivs = signSet(f, [a, b], [c, d], op);
      const N = pmul([1, -a], [-1, b]), Dn = pmul([1, -c], [1, -d]);
      return SS("Résous " + M(fr(pT(N), pT(Dn)) + " " + OPT[op] + " 0") + ". Donne l'ensemble des solutions (intervalles).", ivs,
        "On factorise : " + M(fr(xm(a) + "(" + lnT(-1, b) + ")", xm(c) + xm(d))) + ". Zéros " + M(zerosT([a, b])) + ", valeurs interdites " + M(zerosT([c, d])) + " (exclues). Tableau des signes : " + M("S = " + ssT(ivs)) + ".",
        { ctx: "quotient-trinomes", guide: [GSet("Zéros du numérateur ?", [a, b], M(zerosT([a, b])) + "."), GSet("Valeurs interdites ?", [c, d], M(zerosT([c, d])) + "."), GSSv("Ensemble des solutions ?", ivs)],
          traps: [TSv(signSet(f, [a, b, c, d], [], op), "Les valeurs interdites " + M(zerosT([c, d])) + " sont toujours exclues."), TSv(signSet((x) => -f(x), [a, b], [c, d], op), "Le facteur " + M("(" + lnT(-1, b) + ")") + " est négatif à droite de " + M(b) + ".")] }); } return null; };
  add("ineqfrac", 1, [old("ineqfrac", 1, ["simple"]), old("ineqfrac", 1, ["coef-negatif"]), old("ineqfrac", 1, ["numerateur-constant"]), comparerSimple, old("ineqfrac", 3, ["cout-moyen"])]);
  add("ineqfrac", 2, [old("ineqfrac", 2, ["comparer-k"]), old("ineqfrac", 2, ["trois-facteurs"]), old("ineqfrac", 2, ["diff-carres"]), domaineRacine(false)]);
  add("ineqfrac", 3, [old("ineqfrac", 3, ["deux-fractions"]), old("ineqfrac", 3, ["x-et-1sur-x"]), quotientTrinomes, domaineRacine(true)]);
  T13.ineqfrac = [["Quotient de facteurs (tableau des signes, valeurs interdites exclues)", ["simple", "coef-negatif", "numerateur-constant", "trois-facteurs", "diff-carres", "quotient-trinomes"]], ["Ramener à 0 (comparer à un nombre, deux fractions, x et 1/x)", ["comparer-simple", "comparer-k", "deux-fractions", "x-et-1sur-x"]],
    ["Applications (coût moyen, domaine d'une racine)", ["cout-moyen", "domaine-racine", "domaine-racine3"]]];
  C13L.ineqfrac = ["Quotient simple, numérateur constant, comparer à un nombre, coût moyen", "Comparer, trois facteurs, différence de carrés, domaine d'une racine", "Deux fractions, x et 1/x, quotient de trinômes, domaine"];

  /* ---------- homog : fonctions homographiques (2.FO.06a–c) ---------- */
  /* f(x) = (ax + b)/(cx + d), c ≠ 0, ad − bc ≠ 0 */
  const hom = () => { for (let t = 0; t < 40; t++) { const a = nz(-5, 5), b = nz(-9, 9), c = pk([1, 1, 2, -1]), d = nz(-6, 6); if (a * d - b * c === 0) continue; return { a, b, c, d, T: "f(x) = " + fr(lnT(a, b), lnT(c, d)) }; } return null; };
  const zeroHomog = () => { for (let t = 0; t < 30; t++) { const H = hom(); if (!H) continue; const z = -H.b / H.a; if (!z || Math.abs(den0(z)) > 5) continue;
      return QN("Soit " + M(H.T) + ". Quel est le zéro de " + M("f") + " ?", z, "Le numérateur s'annule : " + M(lnT(H.a, H.b) + " = 0") + ", " + M("x = " + fT(z)) + " (le dénominateur n'y est pas nul).",
        { ctx: "zero-homog", guide: [GR("Zéro du numérateur ?", z, M(fT(z)) + ".")], traps: [TR(-H.d / H.c, "C'est la valeur interdite (asymptote verticale), pas le zéro."), TR(-z, "Attention au signe : " + M(lnT(H.a, H.b) + " = 0") + ".")] }); } return null; };
  const den0 = (v) => { for (let k = 1; k <= 12; k++) if (Math.abs(v * k - Math.round(v * k)) < 1e-9) return k; return 99; };
  const formeRedK = () => { const h = nz(-6, 6), k = nz(-5, 5), cc = nz(-9, 9), b = cc - k * h; /* k + cc/(x − h) = (kx + cc − kh)/(x − h) */
    return QN("On écrit " + M(fr(lnT(k, b), lnT(1, -h)) + " = " + k + " + " + fr("c", lnT(1, -h))) + ". Que vaut " + M("c") + " ?", cc,
      M(k + " + " + fr("c", lnT(1, -h)) + " = " + fr(k + "(" + lnT(1, -h) + ") + c", lnT(1, -h))) + " ; on identifie les numérateurs : " + M(tm(-k * h, "", true) + " + c = " + b) + ", " + M("c = " + cc) + ".",
      { ctx: "forme-reduite-k", guide: [GR("Terme constant de " + M(k + "(" + lnT(1, -h) + ")") + " ?", -k * h, M(-k * h) + "."), GR(M("c") + " ?", cc, M(cc) + ".")], traps: [TR(b, "Il faut retrancher " + M(k + " \\cdot " + par(-h)) + "."), TR(b + k * h + k * h, "Signe de " + M(-k * h) + ".")] }); };
  const axesHomog = () => { for (let t = 0; t < 30; t++) { const H = hom(); if (!H) continue; const z = -H.b / H.a, y0 = H.b / H.d; if (den0(z) > 4 || den0(y0) > 6) continue;
      return QP("Soit " + M(H.T) + ". Son graphe coupe l'axe des abscisses en " + M("(p \\,;\\, 0)") + " et l'axe des ordonnées en " + M("(0 \\,;\\, q)") + ". Réponds « p ; q ».", [z, y0],
        "Zéro : " + M(lnT(H.a, H.b) + " = 0") + ", " + M("p = " + fT(z)) + " ; ordonnée à l'origine " + M("f(0) = " + fr(H.b, H.d) + " = " + fT(y0)) + ".",
        { ctx: "axes", guide: [GR(M("p") + " ?", z, M(fT(z)) + "."), GR(M("q = f(0)") + " ?", y0, M(fT(y0)) + ".")], traps: [TP([y0, z], "Réponds dans l'ordre « p ; q »."), TP([-H.d / H.c, H.a / H.c], "Ce sont les asymptotes, pas les points sur les axes.")] }); } return null; };
  const centreHomog = () => { const H = hom(); if (!H) return null; const X = -H.d / H.c, Y = H.a / H.c;
    return QP("Soit " + M(H.T) + ". Donne les coordonnées du point d'intersection des deux asymptotes. Réponds « x ; y ».", [X, Y],
      "Asymptote verticale " + M("x = " + fT(X)) + " (dénominateur nul) ; horizontale " + M("y = " + fr(H.a, H.c) + " = " + fT(Y)) + " (quotient des coefficients de " + M("x") + ") : " + M(pt("", X, Y)) + ".",
      { ctx: "centre", guide: [GR("Asymptote verticale : " + M("x") + " = ?", X, M(fT(X)) + "."), GR("Asymptote horizontale : " + M("y") + " = ?", Y, M(fT(Y)) + ".")], traps: [TP([Y, X], "x d'abord : l'asymptote verticale."), TP([X, H.b / H.d], M("f(0)") + " n'est pas l'asymptote horizontale.")] }); };
  const formeRed = () => { const h = nz(-6, 6), k = nz(-5, 5), cc = nz(-9, 9), b = cc - k * h;
    return QP("Écris " + M("f(x) = " + fr(lnT(k, b), lnT(1, -h))) + " sous la forme " + M("f(x) = k + " + fr("c", lnT(1, -h))) + ". Réponds « k ; c ».", [k, cc],
      "Division : " + M(lnT(k, b) + " = " + k + "(" + lnT(1, -h) + ")" + tm(cc, "", false)) + ", donc " + M("f(x) = " + k + " + " + fr(cc, lnT(1, -h))) + " : " + M("k = " + k) + ", " + M("c = " + cc) + ".",
      { ctx: "forme-reduite", guide: [GR(M("k") + " (quotient des coefficients de " + M("x") + ") ?", k, M(k) + "."), GR(M("c") + " ?", cc, M(cc) + ".")], traps: [TP([k, b], "Il faut retrancher " + M(k + "(" + lnT(1, -h) + ")") + " au numérateur.")] }); };
  const ahParam = () => { const c = pk([2, 3, -2, 4]), d = nz(-6, 6), Y = nz(-5, 5), a = Y * c, b = nz(-7, 7); if (a * d - b * c === 0) return null;
    return QN("Pour quelle valeur de " + M("a") + " la fonction " + M("f(x) = " + fr("ax" + tm(b, "", false), lnT(c, d))) + " a-t-elle pour asymptote horizontale " + M("y = " + Y) + " ?", a,
      "L'asymptote horizontale est " + M("y = " + fr("a", c)) + " : " + M(fr("a", c) + " = " + Y) + ", " + M("a = " + a) + ".", { ctx: "ah-param", guide: [GR(M("a") + " ?", a, M(a) + ".")], traps: [TR(Y, M("y = " + fr("a", c)) + " : multiplie par " + M(c) + "."), TR(-d * Y, "C'est le coefficient de " + M("x") + " au dénominateur qui compte.")] }); };
  const interDroiteH = () => { for (let t = 0; t < 40; t++) { const r1 = nz(-5, 5), r2 = nz(-5, 5), m = pk([1, 2, -1]), h0 = ri(-5, 5); if (r1 === r2) continue;
      /* (ax + b)/(x + d) = m x + h0 ⇔ (x + d)(m x + h0) − (a x + b) = m(x − r1)(x − r2) */ const d = nz(-5, 5); if ([r1, r2].includes(-d)) continue; const P = pmul([1, d], [m, h0]), Q = [m, -m * (r1 + r2), m * r1 * r2], a = P[1] - Q[1], b = P[2] - Q[2];
      if (P[0] !== Q[0] || !a || Math.abs(a) > 9 || Math.abs(b) > 30 || a * d === b) continue;
      return QSet("Donne les abscisses des points d'intersection du graphe de " + M("f(x) = " + fr(lnT(a, b), lnT(1, d))) + " et de la droite " + M(red(m, h0)) + ".", [r1, r2],
        "On résout " + M(fr(lnT(a, b), lnT(1, d)) + " = " + lnT(m, h0)) + " (" + M("x \\ne " + -d) + ") : " + M(lnT(a, b) + " = (" + lnT(1, d) + ")(" + lnT(m, h0) + ")") + ", soit " + M(pT(Q) + " = 0") + " : " + M("x = " + r1) + " ou " + M("x = " + r2) + ".",
        { ctx: "inter-droite", guide: [GX("Équation du 2e degré (= 0) ?", pS(Q), M(pT(Q) + " = 0") + "."), GSet("Abscisses ?", [r1, r2], M(zerosT([r1, r2])) + ".")], traps: [TSt([r1], "Deux points d'intersection.")] }); } return null; };
  const paramAsym = () => { const X = nz(-6, 6), Y = nz(-5, 5), c = pk([1, 2]), b = nz(-9, 9); /* (a x + b)/(c x + d) : x = −d/c = X, y = a/c = Y */ const d = -c * X, a = Y * c; if (a * d - b * c === 0) return null;
    return QP("La fonction " + M("f(x) = " + fr("ax" + tm(b, "", false), tm(c, "x", true) + " + d")) + " a pour asymptotes " + M("x = " + X) + " et " + M("y = " + Y) + ". Détermine " + M("a") + " et " + M("d") + ". Réponds « a ; d ».", [a, d],
      "Asymptote verticale : " + M(tm(c, "x", true) + " + d = 0") + " pour " + M("x = " + X) + ", donc " + M("d = " + d) + " ; horizontale : " + M(fr("a", c) + " = " + Y) + ", " + M("a = " + a) + ".",
      { ctx: "param-asymptotes", guide: [GR(M("d") + " ?", d, M(d) + "."), GR(M("a") + " ?", a, M(a) + ".")], traps: [TP([a, -d], M(tm(c, "x", true) + " + d = 0") + " en " + M("x = " + X) + " : " + M("d = " + d) + "."), TP([d, a], "Réponds dans l'ordre « a ; d ».")] }); };
  const formeAsym = () => { for (let t = 0; t < 30; t++) { const h = nz(-5, 5), k = nz(-5, 5), x1 = h + pk([1, 2, -1, -2, 3]), cc = nz(-8, 8), y1 = k + cc / (x1 - h); if (!Number.isInteger(r6(y1))) continue;
      return QN("Une fonction " + M("f(x) = k + " + fr("c", "x - h")) + " a pour asymptotes " + M("x = " + h) + " et " + M("y = " + k) + ", et son graphe passe par " + M(pt("P", x1, y1)) + ". Que vaut " + M("c") + " ?", cc,
        M("f(x) = " + k + " + " + fr("c", lnT(1, -h))) + " ; avec " + M("P") + " : " + M(y1 + " = " + k + " + " + fr("c", x1 - h)) + ", " + M("c = " + (y1 - k) + " \\cdot " + par(x1 - h) + " = " + cc) + ".",
        { ctx: "forme-depuis-asymptotes", guide: [GR(M(fr("c", x1 - h)) + " = ?", y1 - k, M(y1 - k) + "."), GR(M("c") + " ?", cc, M(cc) + ".")], traps: [TR(y1 * (x1 - h), "Retranche d'abord l'asymptote horizontale " + M(k) + ".")] }); } return null; };
  add("homog", 1, [oldT("homog", 1, /verticale/, "av"), oldT("homog", 2, /horizontale/, "ah"), zeroHomog, formeRedK]);
  add("homog", 2, [axesHomog, centreHomog, formeRed, ahParam]);
  add("homog", 3, [interDroiteH, paramAsym, oldT("homog", 3, /réciproque/, "homog-recip"), formeAsym]);
  T13.homog = [["Domaine, zéro, intersections (axes, droite)", ["zero-homog", "axes", "inter-droite"]], ["Asymptotes verticale et horizontale", ["av", "ah", "centre", "ah-param", "param-asymptotes"]],
    ["Forme k + c/(x − h), réciproque", ["forme-reduite-k", "forme-reduite", "homog-recip", "forme-depuis-asymptotes"]]];
  C13L.homog = ["Asymptotes, zéro, forme k + c/(x − h)", "Points sur les axes, centre de symétrie, forme réduite, paramètre", "Intersection avec une droite, asymptotes données, réciproque"];

  /* ---------- valint : valeurs interdites (2.AL.02a) ---------- */
  const paramInterdite = () => { const x0 = nz(-5, 5), a = pk([2, 3, 4, -2, -3]), c = a * x0;
    return QN("Pour quelle valeur de " + M("a") + " la fraction " + M(fr(nz(-9, 9), "ax" + tm(-c, "", false))) + " a-t-elle pour valeur interdite " + M("x = " + x0) + " ?", a,
      "La valeur interdite annule le dénominateur : " + M(par(x0) + "a" + tm(-c, "", false) + " = 0") + ", donc " + M("a = " + a) + ".", { ctx: "param-interdite", guide: [GR(M("a") + " ?", a, M(a) + ".")], traps: [TR(-a, "Isole " + M("a") + " : attention au signe."), TR(c, "C'est le terme constant ; divise par " + M(x0) + ".")] }); };
  const sommeTrinome = () => { for (let t = 0; t < 30; t++) { const a = nz(-6, 6), b = ri(2, 6); if (Math.abs(a) === b) continue;
      return QSet("Quelles sont les valeurs interdites de " + M(fr(1, lnT(1, -a)) + " - " + fr("x", "x^2 - " + b * b)) + " ?", [a, b, -b], "Chaque dénominateur doit être non nul : " + M("x \\ne " + a) + " et " + M("x^2 \\ne " + b * b) + " (" + M("x \\ne \\pm " + b) + ") : " + M(zerosT([a, b, -b])) + ".",
        { ctx: "somme-trinome", guide: [GSet("Valeurs qui annulent " + M("x^2 - " + b * b) + " ?", [b, -b], M("\\pm " + b) + ".")], traps: [TSt([a, b], M("x^2 = " + b * b) + " a deux solutions."), TSt([a, -b * b, b * b], "On résout " + M("x^2 = " + b * b) + ".")] }); } return null; };
  const quotientFractions = () => { for (let t = 0; t < 30; t++) { const a = nz(-6, 6), b = nz(-6, 6), c = nz(-6, 6), d = nz(-6, 6); if (new Set([a, b, c]).size < 3 || d === -a) continue;
      return QSet("Quelles sont les valeurs interdites de " + M(fr(lnT(1, d), lnT(1, -a)) + " \\div " + fr(lnT(1, -c), lnT(1, -b))) + " ?", [a, b, c],
        "Les deux dénominateurs " + M(lnT(1, -a)) + " et " + M(lnT(1, -b)) + " ne doivent pas s'annuler, et on divise par la deuxième fraction : elle ne doit pas valoir 0, donc " + M(lnT(1, -c) + " \\ne 0") + ". Valeurs interdites " + M(zerosT([a, b, c])) + ".",
        { ctx: "quotient-fractions", guide: [GSet("Valeurs interdites des deux dénominateurs ?", [a, b], M(zerosT([a, b])) + "."), GSet("Toutes les valeurs interdites ?", [a, b, c], M(zerosT([a, b, c])) + ".")], traps: [TSt([a, b], "On divise par la deuxième fraction : son numérateur ne doit pas être nul non plus.")] }); } return null; };
  const paramAucune = () => { const p = pk([2, 4, 6, -2, -4, -6]), k0 = (p * p) / 4, n = k0 + 1;
    return QN("Quelle est la plus petite valeur entière de " + M("k") + " pour laquelle la fraction " + M(fr(1, "x^2" + tm(p, "x", false) + " + k")) + " n'a aucune valeur interdite ?", n,
      "Aucune valeur interdite : le dénominateur ne s'annule jamais, " + M("\\Delta = " + p * p + " - 4k < 0") + ", soit " + M("k > " + k0) + ". Plus petit entier : " + M(n) + ".",
      { ctx: "param-aucune", guide: [GR("Pour quelle valeur de " + M("k") + " a-t-on " + M("\\Delta = 0") + " ?", k0, M(k0) + "."), GR("Plus petit entier qui convient ?", n, M(n) + ".")], traps: [TR(k0, "Pour " + M("k = " + k0) + ", " + M("\\Delta = 0") + " : une valeur interdite (zéro double).")] }); };
  add("valint", 1, [old("valint", 1, ["lineaire"]), old("valint", 1, ["simple"]), old("valint", 1, ["carre"]), old("valint", 2, ["somme"])]);
  add("valint", 2, [old("valint", 2, ["evidence"]), old("valint", 2, ["trinome"]), paramInterdite, sommeTrinome]);
  add("valint", 3, [old("valint", 3, ["cube"]), old("valint", 3, ["delta"]), old("valint", 3, ["etagee"]), quotientFractions, paramAucune]);
  T13.valint = [["Un facteur du 1er degré ; paramètre", ["lineaire", "simple", "param-interdite", "param-aucune"]], ["Factoriser le dénominateur (carré, mise en évidence, trinôme, degré 3, Δ < 0)", ["carre", "evidence", "trinome", "cube", "delta"]],
    ["Plusieurs dénominateurs (sommes, étages, quotient de fractions)", ["somme", "somme-trinome", "etagee", "quotient-fractions"]]];
  C13L.valint = ["Une ou deux valeurs, carré, somme de fractions", "Mise en évidence, trinôme, paramètre, somme avec un carré", "Degré 3, Δ < 0, étages, quotient de fractions, paramètre k"];

  /* ---------- fracetage : fractions à étages (2.AL.02e) ---------- */
  const etageInverse = () => { const a = ri(1, 6), s = pk([1, -1]);
    return QF("Écris comme une seule fraction : " + M("\\dfrac{1 + " + fr(a, "x") + "}{1 - " + fr(a, "x") + "}") + ".", "(x + " + a + ")/(x - " + a + ")",
      "On multiplie les deux étages par " + M("x") + " : " + M(fr("x + " + a, "x - " + a)) + ".", { ctx: "etage-inverse", guide: [GX("Numérateur (multiplié par " + M("x") + ") ?", "x + " + a, M("x + " + a) + ".")], traps: [TX("(x - " + a + ")/(x + " + a + ")", "Le numérateur est " + M("1 + " + fr(a, "x")) + ".")] }, "onefrac"); };
  const etageProduit = () => { const a = ri(1, 6);
    return QF("Simplifie " + M("\\dfrac{x - " + fr(a * a, "x") + "}{1 + " + fr(a, "x") + "}") + ".", "x - " + a,
      "On multiplie par " + M("x") + " : " + M(fr("x^2 - " + a * a, "x + " + a) + " = " + fr("(x - " + a + ")(x + " + a + ")", "x + " + a) + " = x - " + a) + ".", { ctx: "etage-produit", guide: [GX("Numérateur multiplié par " + M("x") + " ?", "x^2 - " + a * a, M("x^2 - " + a * a) + ".")], traps: [TX("x + " + a, "Différence de carrés : " + M("x^2 - " + a * a + " = (x - " + a + ")(x + " + a + ")") + ".")] }, "nodiv"); };
  const continue1 = () => { const a = ri(2, 7);
    return QF("Écris comme une seule fraction : " + M("\\dfrac{1}{1 + " + fr(a, "x") + "}") + ".", "x/(x + " + a + ")", M("1 + " + fr(a, "x") + " = " + fr("x + " + a, "x")) + " ; l'inverse : " + M(fr("x", "x + " + a)) + ".",
      { ctx: "continue1", guide: [GX(M("1 + " + fr(a, "x")) + " en une fraction ?", "(x + " + a + ")/x", M(fr("x + " + a, "x")) + ".")], traps: [TX("(x + " + a + ")/x", "On demande l'INVERSE de " + M("1 + " + fr(a, "x")) + ".")] }, "onefrac"); };
  const etageQuotient = (v) => () => { const a = ri(1, 6), b = ri(1, 6);
    if (v === 0) return QF("Simplifie " + M("\\dfrac{" + fr("x^2 - " + a * a, "x") + "}{" + fr("x + " + a, "x^2") + "}") + ".", "x*(x - " + a + ")", M(fr("x^2 - " + a * a, "x") + " \\cdot " + fr("x^2", "x + " + a) + " = " + fr("(x - " + a + ")(x + " + a + ") \\cdot x^2", "x(x + " + a + ")") + " = x(x - " + a + ")") + ".",
      { ctx: "etage-quotient", guide: [GX("On multiplie par l'inverse du dénominateur. Après simplification ?", "x*(x - " + a + ")", M("x(x - " + a + ")") + ".")], traps: [TX("(x - " + a + ")/x", "Diviser par " + M(fr("x + " + a, "x^2")) + ", c'est multiplier par " + M(fr("x^2", "x + " + a)) + ".")] }, "nodiv");
    if (v === 1) { if (a === b) return null; return QF("Simplifie " + M("\\dfrac{" + fr("x + " + a, "x - " + b) + "}{" + fr("x^2 - " + a * a, "(x - " + b + ")^2") + "}") + ".", "(x - " + b + ")/(x - " + a + ")",
      M(fr("x + " + a, "x - " + b) + " \\cdot " + fr("(x - " + b + ")^2", "(x - " + a + ")(x + " + a + ")") + " = " + fr("x - " + b, "x - " + a)) + ".", { ctx: "etage-quotient-b", guide: [GX("Factorise " + M("x^2 - " + a * a), "(x - " + a + ")*(x + " + a + ")", M("(x - " + a + ")(x + " + a + ")") + ".")], traps: [TX("(x - " + a + ")/(x - " + b + ")", "Multiplie par l'INVERSE du dénominateur.")] }, "onefrac"); }
    for (let t = 0; t < 20; t++) { const r = nz(-5, 5), s = nz(-5, 5), c = ri(1, 5); if (new Set([r, s, c, -c]).size < 4) continue; const T1 = pT(pmul([1, -r], [1, -s]));
      return QF("Simplifie " + M("\\dfrac{" + fr(T1, "x + " + c) + "}{" + fr(lnT(1, -r), "x^2 - " + c * c) + "}") + " (réponse développée).", pS(pmul([1, -s], [1, -c])),
        M(fr(xm(r) + xm(s), "x + " + c) + " \\cdot " + fr("(x - " + c + ")(x + " + c + ")", xm(r).slice(1, -1)) + " = " + xm(s) + "(x - " + c + ") = " + pT(pmul([1, -s], [1, -c]))) + ".",
        { ctx: "etage-quotient3", guide: [GX("Factorise " + M(T1), xmS(r) + "*" + xmS(s), M(xm(r) + xm(s)) + ".")], traps: [TX(pS(pmul([1, -s], [1, c])), "Il reste " + M("x - " + c) + " (le " + M("x + " + c) + " se simplifie).")] }, "expanded"); } return null; };
  const continue2 = () => { const a = ri(2, 6);
    /* 1/(1 − a/(a − x)) = (a − x)/(−x) = (x − a)/x */
    return QF("Écris comme une seule fraction : " + M("\\dfrac{1}{1 - " + fr(a, a + " - x") + "}") + ".", "(x - " + a + ")/x",
      M("1 - " + fr(a, a + " - x") + " = " + fr(a + " - x - " + a, a + " - x") + " = " + fr("-x", a + " - x")) + " ; l'inverse : " + M(fr(a + " - x", "-x") + " = " + fr("x - " + a, "x")) + ".",
      { ctx: "continue2", guide: [GX(M("1 - " + fr(a, a + " - x")) + " en une fraction ?", "(-x)/(" + a + " - x)", M(fr("-x", a + " - x")) + ".")], traps: [TX("x/(x - " + a + ")", "On demande l'INVERSE.")] }, "onefrac"); };
  const etageDouble = () => { const a = ri(2, 7);
    return QF("Simplifie " + M("\\dfrac{" + fr(1, "x") + " - " + fr(1, a) + "}{" + fr(1, "x^2") + " - " + fr(1, a * a) + "}") + ".", a + "*x/(x + " + a + ")",
      "On multiplie les deux étages par " + M(a * a + "x^2") + " : " + M(fr(a * a + "x - " + a + "x^2", a * a + " - x^2") + " = " + fr(a + "x(" + a + " - x)", "(" + a + " - x)(" + a + " + x)") + " = " + fr(a + "x", "x + " + a)) + ".",
      { ctx: "etage-double", guide: [GX("Numérateur multiplié par " + M(a * a + "x^2") + " ?", a * a + "*x - " + a + "*x^2", M(a * a + "x - " + a + "x^2") + ".")], traps: [TX(a + "*x/(x - " + a + ")", M(a * a + " - x^2 = (" + a + " - x)(" + a + " + x)") + ".")] }, "onefrac"); };
  const continue3 = () => { const a = ri(1, 4);
    /* x/(1 + x/(a − x)) = x(a − x)/a */
    return QF("Simplifie " + M("\\dfrac{x}{1 + " + fr("x", a + " - x") + "}") + " (réponse développée).", a === 1 ? "x - x^2" : "x - (1/" + a + ")*x^2",
      M("1 + " + fr("x", a + " - x") + " = " + fr(a, a + " - x")) + " ; donc " + M(fr("x(" + a + " - x)", a) + " = " + (a === 1 ? "x - x^2" : "x - " + fr(1, a) + "x^2")) + ".",
      { ctx: "continue3", guide: [GX(M("1 + " + fr("x", a + " - x")) + " en une fraction ?", a + "/(" + a + " - x)", M(fr(a, a + " - x")) + ".")], traps: [TX("x^2 - x", "Signe : " + M("x(" + a + " - x)") + ".")] }, "expanded"); };
  add("fracetage", 1, [oldT("fracetage", 1, /Simplifie/, "etage-monome"), etageInverse, etageProduit, continue1]);
  add("fracetage", 2, [etageQuotient(0), oldT("fracetage", 2, /seule fraction/, "etage-somme"), continue2, etageQuotient(1)]);
  add("fracetage", 3, [etageQuotient(2), oldT("fracetage", 3, /seule fraction/, "etage-diff"), etageDouble, continue3]);
  T13.fracetage = [["Quotient de deux fractions (multiplier par l'inverse)", ["etage-monome", "etage-quotient", "etage-quotient-b", "etage-quotient3"]], ["Multiplier les deux étages par le dénominateur commun", ["etage-inverse", "etage-produit", "etage-somme", "etage-diff", "etage-double"]],
    ["Fractions emboîtées (inverse d'une somme)", ["continue1", "continue2", "continue3"]]];
  C13L.fracetage = ["Quotient de monômes, 1 + a/x sur 1 − a/x, inverse d'une somme", "Quotient de fractions, somme sur fraction, emboîtées", "Quotients de trinômes, différences, 1/x − 1/a, emboîtées"];

  /* ---------- probrat : problèmes menant à une équation rationnelle (2.AL.03c, 2.FO.12c) ---------- */
  const PR = (q, v, sol, ctx, guide, traps, unit) => QN(q, v, sol, { ctx, guide, traps });
  const vidange = () => { const [a, b] = pk([[3, 6], [4, 12], [2, 6], [6, 10], [4, 6], [3, 4]]), T = (a * b) / (b - a); if (!Number.isInteger(T)) return null;
    return PR("Un robinet remplit une cuve en " + M(a) + " h ; la bonde, ouverte, la vide en " + M(b) + " h. On ouvre les deux en même temps, cuve vide. En combien d'heures la cuve est-elle pleine ?", T,
      "En une heure : " + M(fr(1, a) + " - " + fr(1, b) + " = " + fr(1, T)) + " de cuve. Il faut " + M(T) + " h.", "robinet-vidange", [GR("Fraction de cuve remplie en 1 h ?", 1 / T, M(fr(1, T)) + ".")], [TR(b - a, "Les durées ne se soustraient pas : ce sont les débits " + M(fr(1, "t")) + " qui s'ajoutent ou se retranchent."), TR((a * b) / (a + b), "La bonde VIDE : son débit se soustrait.")]); };
  const allerRetour = () => { const [v1, v2] = pk([[60, 40], [90, 60], [30, 20], [80, 120], [12, 6], [15, 10]]), vm = (2 * v1 * v2) / (v1 + v2);
    return PR("Un trajet se fait à " + M(v1) + " km/h à l'aller et à " + M(v2) + " km/h au retour (même distance). Quelle est la vitesse moyenne sur l'aller-retour (en km/h) ?", vm,
      "Avec une distance " + M("d") + " : durée " + M(fr("d", v1) + " + " + fr("d", v2)) + ", vitesse moyenne " + M(fr("2d", fr("d", v1) + " + " + fr("d", v2)) + " = " + fr(2 * v1 * v2, v1 + v2) + " = " + fT(vm)) + " km/h.", "aller-retour",
      [GR("Pour " + M("d = " + v1 * v2 / g2(v1, v2)) + " km, durée totale (h) ?", (v1 * v2 / g2(v1, v2)) * (1 / v1 + 1 / v2), M(fT((v1 * v2 / g2(v1, v2)) * (1 / v1 + 1 / v2))) + " h.")], [TR((v1 + v2) / 2, "La moyenne des vitesses n'est pas la vitesse moyenne : on roule plus longtemps à la vitesse lente.")]); };
  const melange = () => { for (let t = 0; t < 30; t++) { const V = pk([5, 8, 10, 12, 20]), p = pk([30, 40, 50, 60]), q = pk([10, 20, 25, 30]); if (q >= p) continue; const x = (V * p) / q - V; if (!Number.isInteger(r6(x * 2))) continue;
      return PR("On a " + M(V) + " L de sirop dilué à " + M(p) + " % de sucre. Combien de litres d'eau faut-il ajouter pour descendre à " + M(q) + " % ?", x,
        "Le sucre ne change pas : " + M(nb((V * p) / 100)) + " L. " + M(fr(nb((V * p) / 100), V + " + x") + " = " + nb(q / 100)) + ", donc " + M(V + " + x = " + fT((V * p) / q)) + " et " + M("x = " + fT(x)) + " L.", "melange",
        [GR("Volume de sucre (L) ?", (V * p) / 100, M(nb((V * p) / 100)) + "."), GR("Volume total final (L) ?", (V * p) / q, M(nb((V * p) / q)) + ".")], [TR((V * (p - q)) / 100, "On cherche le volume d'eau qui rend la part de sucre égale à " + q + " %, pas la différence de pourcentages."), TR((V * p) / q, "C'est le volume total final ; on demande l'eau ajoutée.")]); } return null; };
  const courant = () => { for (let t = 0; t < 30; t++) { const v = pk([8, 10, 12, 15, 20]), c = pk([2, 3, 4, 5]), d = pk([12, 18, 24, 30, 36, 48]); if (c >= v) continue; const T = d / (v - c) + d / (v + c); if (!Number.isInteger(r6(T * 4))) continue;
      return PR("Un bateau avance à " + M(v) + " km/h en eau calme. Il remonte une rivière sur " + M(d) + " km puis redescend, en " + M(fT(T)) + " h au total. Quelle est la vitesse du courant (en km/h) ?", c,
        M(fr(d, v + " - c") + " + " + fr(d, v + " + c") + " = " + fT(T)) + " ; on multiplie par " + M("(" + v + " - c)(" + v + " + c)") + " : " + M(2 * d * v + " = " + fT(T) + "(" + v * v + " - c^2)") + ", " + M("c^2 = " + c * c) + ", " + M("c = " + c) + " km/h (positif).", "courant",
        [GR(M("c^2") + " ?", c * c, M(c * c) + ".")], [TR(-c, "Une vitesse est positive."), TR(c * c, "C'est " + M("c^2") + ".")]); } return null; };
  const concentration2 = () => { for (let t = 0; t < 30; t++) { const m = pk([100, 200, 300, 400, 500]), p = pk([2, 4, 5, 10]), q = pk([10, 20, 25]); if (q <= p) continue; const x = (m * (q - p)) / (100 - q); if (!Number.isInteger(r6(x * 2))) continue;
      return PR("On a " + M(m) + " g d'eau salée à " + M(p) + " % de sel. Combien de grammes de sel faut-il ajouter pour obtenir " + M(q) + " % ?", x,
        M(fr(nb((m * p) / 100) + " + x", m + " + x") + " = " + nb(q / 100)) + " ; " + M(nb((m * p) / 100) + " + x = " + nb((m * q) / 100) + " + " + nb(q / 100) + "x") + ", " + M(nb(1 - q / 100) + "x = " + nb((m * (q - p)) / 100)) + ", " + M("x = " + nb(x)) + " g.", "concentration2",
        [GR("Sel au départ (g) ?", (m * p) / 100, M(nb((m * p) / 100)) + ".")], [TR((m * (q - p)) / 100, "En ajoutant du sel, la masse totale augmente aussi : " + M(m + " + x") + " au dénominateur.")]); } return null; };
  const moyInverse = () => { const [v1, vm] = pk([[30, 40], [40, 60], [60, 80], [20, 30], [45, 60], [12, 15]]), v2 = (vm * v1) / (2 * v1 - vm); if (!Number.isInteger(v2) || v2 <= 0) return null;
    return PR("Un cycliste fait l'aller à " + M(v1) + " km/h. À quelle vitesse doit-il faire le retour (même distance) pour que sa vitesse moyenne sur l'aller-retour soit de " + M(vm) + " km/h ?", v2,
      M(fr(2, fr(1, v1) + " + " + fr(1, "v")) + " = " + vm) + ", donc " + M(fr(1, "v") + " = " + fr(2, vm) + " - " + fr(1, v1) + " = " + fr(1, v2)) + " : " + M(v2) + " km/h.", "vitesse-moyenne-inverse",
      [GR(M(fr(1, "v")) + " = ?", 1 / v2, M(fr(1, v2)) + ".")], [TR(2 * vm - v1, "La vitesse moyenne n'est pas la moyenne des vitesses.")]); };
  const travailEcart = () => { for (let t = 0; t < 30; t++) { const tb = pk([4, 6, 10, 12, 15, 20]), e = pk([2, 3, 5, 6, 10]), ta = tb + e, T = (ta * tb) / (ta + tb); if (!Number.isInteger(r6(T * 2))) continue;
      return PR("Deux imprimantes impriment ensemble un lot de brochures en " + M(fT(T)) + " h. Seule, la plus lente met " + M(e) + " h de plus que la plus rapide. Combien d'heures met la plus rapide, seule ?", tb,
        M(fr(1, "t") + " + " + fr(1, "t + " + e) + " = " + fr(1, fT(T))) + " ; on multiplie par " + M("t(t + " + e + ")") + " : " + M(pT([1, e - 2 * T, -e * T], "t") + " = 0") + ", dont la solution positive est " + M("t = " + tb) + " h.", "travail-ecart",
        [GX("Équation du 2e degré en " + M("t") + " (= 0) ?", pS([1, e - 2 * T, -e * T]).replace(/x/g, "t"), M(pT([1, e - 2 * T, -e * T], "t") + " = 0") + ".")], [TR(ta, "C'est la durée de la plus LENTE."), TR(2 * T, "Les deux ne vont pas à la même vitesse : il faut résoudre l'équation.")]); } return null; };
  const prixUnitaire = () => { for (let t = 0; t < 40; t++) { const p = pk([4, 5, 6, 8, 10, 12, 15, 20]), d = pk([1, 2, 3, 5]), n = pk([12, 15, 20, 24, 30, 40]), S = n * p; if (d >= p || S % (p - d)) continue; const k = S / (p - d) - n; if (k <= 0 || !Number.isInteger(k)) continue;
      return PR("Avec " + M(S) + " CHF, on achète des livres tous au même prix. S'ils coûtaient " + M(d) + " CHF de moins, on pourrait en acheter " + M(k) + " de plus. Quel est le prix d'un livre (en CHF) ?", p,
        M(fr(S, "p - " + d) + " - " + fr(S, "p") + " = " + k) + " ; on multiplie par " + M("p(p - " + d + ")") + " : " + M(k + "p^2 - " + k * d + "p - " + S * d + " = 0") + ", solution positive " + M("p = " + p) + " CHF.", "prix-unitaire",
        [GR("Nombre de livres au prix normal ?", n, M(fr(S, p) + " = " + n) + ".")], [TR(n, "C'est le nombre de livres."), TR(p - d, "C'est le prix réduit.")]); } return null; };
  const tempsGagne = () => { for (let t = 0; t < 40; t++) { const v = pk([40, 50, 60, 80, 90, 100]), w = pk([10, 20, 30]), gm = pk([10, 12, 15, 20, 30]); const g = gm / 60, d = (g * v * (v + w)) / w; if (!Number.isInteger(r6(d)) || d > 400) continue;
      return PR("Pour un trajet de " + M(d) + " km, en roulant " + M(w) + " km/h plus vite, on gagnerait " + M(gm) + " minutes. Quelle est la vitesse habituelle (en km/h) ?", v,
        M(fr(d, "v") + " - " + fr(d, "v + " + w) + " = " + fr(gm, 60)) + " ; on multiplie par " + M("v(v + " + w + ")") + " : " + M("v^2 + " + w + "v - " + fT((d * w) / g) + " = 0") + ", solution positive " + M("v = " + v) + " km/h.", "temps-gagne",
        [GR("Temps gagné en heures ?", g, M(fT(g)) + " h.")], [TR(v + w, "C'est la vitesse augmentée."), TR(-(v + w), "Une vitesse est positive.")]); } return null; };
  add("probrat", 1, [oldT("probrat", 1, /robinets/, "robinets"), vidange, allerRetour, melange]);
  add("probrat", 2, [oldT("probrat", 2, /ensemble|Ensemble/, "travail-second"), courant, concentration2, moyInverse]);
  add("probrat", 3, [oldT("probrat", 3, /vitesse/, "cycliste"), travailEcart, prixUnitaire, tempsGagne]);
  T13.probrat = [["Travail en commun (débits 1/t qui s'ajoutent)", ["robinets", "robinet-vidange", "travail-second", "travail-ecart"]], ["Vitesses, durées, distances", ["aller-retour", "courant", "vitesse-moyenne-inverse", "cycliste", "temps-gagne"]],
    ["Proportions : mélanges, concentrations, prix", ["melange", "concentration2", "prix-unitaire"]]];
  C13L.probrat = ["Robinets, bonde, vitesse moyenne, dilution", "Durée du second, courant, sel ajouté, vitesse de retour", "Écart de durées, vitesse et temps gagné, prix unitaire"];

  /* ---------- homogrec : réciproque d'une homographique (2.FO.06d) ---------- */
  const imageInterdite = () => { const H = hom(); if (!H || Math.abs(H.c) === 1 || Number.isInteger(H.a / H.c)) return null; const Y = H.a / H.c;
    return QN("Quelle valeur la fonction " + M(H.T) + " n'atteint-elle jamais ?", Y, "L'équation " + M("f(x) = y") + " donne " + M("x(" + tm(H.c, "y", true) + tm(-H.a, "", false) + ") = " + tm(-H.d, "y", true) + tm(H.b, "", false)) + " : impossible pour " + M("y = " + fT(Y)) + " (asymptote horizontale).",
      { ctx: "image-interdite", guide: [GR("Asymptote horizontale : " + M("y") + " = ?", Y, M(fT(Y)) + ".")], traps: [TR(-H.d / H.c, "C'est la valeur interdite de " + M("x") + " (asymptote verticale) ; on demande une valeur de " + M("y") + "."), TR(H.b / H.d, "C'est " + M("f(0)") + ".")] }); };
  const pointFixe = () => { for (let t = 0; t < 40; t++) { const r1 = nz(-5, 5), r2 = nz(-5, 5), d = nz(-5, 5); if (r1 === r2 || [r1, r2].includes(-d)) continue; const a = r1 + r2 + d, b = -r1 * r2; /* (ax + b)/(x + d) = x ⇔ x² + (d − a)x − b = 0 */ if (!a || a * d === b || a === -d) continue; /* 14.12 (lecteur critique 13 ch3) : a + d = 0 → f est sa propre réciproque, graphes confondus */
      return QSet("Les graphes de " + M("f(x) = " + fr(lnT(a, b), lnT(1, d))) + " et de sa réciproque " + M("f^{-1}") + " se coupent sur la droite " + M("y = x") + ". Donne les abscisses de ces points.", [r1, r2],
        "Sur " + M("y = x") + " : " + M("f(x) = x") + ", " + M(lnT(a, b) + " = x(" + lnT(1, d) + ")") + ", " + M(pT([1, d - a, -b]) + " = 0") + " : " + M("x = " + r1) + " ou " + M("x = " + r2) + ".",
        { ctx: "point-fixe", guide: [GX("Équation (= 0) ?", pS([1, d - a, -b]), M(pT([1, d - a, -b]) + " = 0") + "."), GSet("Abscisses ?", [r1, r2], M(zerosT([r1, r2])) + ".")], traps: [TSt([r1], "Deux points communs.")] }); } return null; };
  const recipGeneral = () => { for (let t = 0; t < 30; t++) { const a = nz(-5, 5), b = nz(-9, 9), c = pk([2, 3, -2]), d = nz(-6, 6); if (a * d - b * c === 0 || a === -d) continue;
      const ex = "(" + lnS(-d, b) + ")/(" + lnS(c, -a) + ")";
      return QF("Soit " + M("f(x) = " + fr(lnT(a, b), lnT(c, d))) + ". Donne l'expression de " + M("f^{-1}(x)") + " sous la forme d'une seule fraction.", ex,
        "On pose " + M("y = " + fr(lnT(a, b), lnT(c, d))) + " : " + M("y(" + lnT(c, d) + ") = " + lnT(a, b)) + ", " + M("x(" + tm(c, "y", true) + tm(-a, "", false) + ") = " + tm(-d, "y", true) + tm(b, "", false)) + ". On échange les lettres : " + M("f^{-1}(x) = " + fr(lnT(-d, b), lnT(c, -a))) + ".",
        { ctx: "recip-general", guide: [GX("Numérateur de " + M("f^{-1}(x)") + " ?", lnS(-d, b), M(lnT(-d, b)) + "."), GX("Dénominateur ?", lnS(c, -a), M(lnT(c, -a)) + ".")], traps: [TX("(" + lnS(c, d) + ")/(" + lnS(a, b) + ")", "La réciproque n'est pas l'inverse " + M(fr(1, "f(x)")) + ".")] }, "onefrac"); } return null; };
  add("homogrec", 1, [oldT("homogrec", 1, /f\^\{-1\}\(x\)/, "recip-simple"), old("homogrec", 1, ["v27-hom-expr"]), old("homogrec", 1, ["v27-hom-val"]), imageInterdite]);
  add("homogrec", 2, [old("homogrec", 2, ["v27-hom2-c"]), oldT("homogrec", 2, /seule fraction/, "recip-onefrac"), old("homogrec", 2, ["v27-hom2-interdit"]), oldT("homogrec", 3, /Calcule/, "preimage")]);
  add("homogrec", 3, [old("homogrec", 3, ["v27-hom3-graphe"]), pointFixe, old("homogrec", 3, ["v27-hom3-affiches"]), recipGeneral]);
  T13.homogrec = [["Expression de la réciproque (isoler x)", ["recip-simple", "v27-hom-expr", "v27-hom2-c", "recip-onefrac", "recip-general"]], ["Valeurs de f⁻¹, graphe de f⁻¹ (droite y = x)", ["v27-hom-val", "preimage", "v27-hom3-graphe", "point-fixe"]],
    ["Ensembles : valeur jamais atteinte, valeur interdite de f⁻¹, problème", ["image-interdite", "v27-hom2-interdit", "v27-hom3-affiches"]]];
  C13L.homogrec = ["Réciproque de a/x + b, f⁻¹(k), valeur jamais atteinte", "Réciproque en une fraction, valeur interdite de f⁻¹, préimage", "Point du graphe de f⁻¹, points sur y = x, réciproque générale, coût moyen"];

  Object.assign(C2C13, { QF, fr, lnT, lnS, produitSimple, sommeMemeDen, quotientFrac, sommeDeux, xKsurX, memeDen, deg2Simple, etrangere, SS, GSSv, TSv, comparerSimple, domaineRacine, quotientTrinomes, hom, zeroHomog, den0, formeRedK, axesHomog, centreHomog, formeRed, ahParam, interDroiteH, paramAsym, formeAsym, paramInterdite, sommeTrinome, quotientFractions, paramAucune, etageInverse, etageProduit, continue1, etageQuotient, continue2, etageDouble, continue3, PR, vidange, allerRetour, melange, courant, concentration2, moyInverse, travailEcart, prixUnitaire, tempsGagne, imageInterdite, pointFixe, recipGeneral });
  /* 11.12 après-midi (/contenu, grille N1–N3 en 2e) : chapitre 4. */
  { const G = globalThis.C2C13.grille13;
    const etageSimple = () => { const a = pk([2, 3, 4, 6, 8, 9, 12]), b = pk([2, 3, 4]); if (a % b) return null;
      return QX("Simplifie " + M("\\dfrac{\\frac{" + a + "}{x}}{\\frac{" + b + "}{x^2}}") + " (pour " + M("x \\ne 0") + ").", (a / b) + "*x",
        "Diviser par une fraction, c'est multiplier par son inverse : " + M("\\frac{" + a + "}{x} \\cdot \\frac{x^2}{" + b + "} = " + (a / b === 1 ? "" : a / b) + "x") + ".",
        { ctx: "etage-simple", guide: [GX("Écris le produit par l'inverse, puis simplifie :", (a / b) + "*x", M((a / b === 1 ? "" : a / b) + "x") + ".")], traps: [TX((a * b) + "/x^3", "On multiplie par l'INVERSE de la fraction du bas.")] }); };
    const robGuide = () => { const [a, b, t] = pk([[3, 6, 2], [4, 12, 3], [6, 12, 4], [10, 15, 6], [12, 24, 8], [6, 3, 2], [20, 30, 12]]);
      return QN("Un robinet remplit une cuve en " + M(a) + " h, un autre en " + M(b) + " h. En une heure, ils remplissent ensemble " + M("\\frac{1}{" + a + "} + \\frac{1}{" + b + "}") + " de la cuve. On note " + M("t") + " la durée du remplissage avec les deux robinets : " + M("\\frac{1}{t} = \\frac{1}{" + a + "} + \\frac{1}{" + b + "}") + ". Que vaut " + M("t") + " (en h) ?", t,
        M("\\frac{1}{" + a + "} + \\frac{1}{" + b + "} = \\frac{1}{" + t + "}") + ", donc " + M("t = " + t) + " h.",
        { ctx: "robinets-guide", guide: [GR(M("\\frac{1}{" + a + "} + \\frac{1}{" + b + "}") + " = ? (fraction)", 1 / t, M("\\frac{1}{" + t + "}") + "."), GR(M("t") + " = ?", t, M(t) + " h.")], traps: [TR(a + b, "Les débits s'ajoutent, pas les durées."), TR((a + b) / 2, "Ce n'est pas une moyenne : ensemble, c'est plus rapide que chacun.")] }); };
    const melGuide = () => { const [V, p, q] = pk([[12, 40, 30], [10, 30, 20], [20, 25, 20], [6, 50, 30], [8, 60, 40], [15, 20, 12]]), s = V * p / 100, x = s / (q / 100) - V; if (!Number.isInteger(x) || x <= 0) return null;
      return QN("On a " + M(V) + " L de sirop dilué à " + M(p) + " % de sucre, soit " + M(fT(s)) + " L de sucre. On ajoute " + M("x") + " litres d'eau pour obtenir une concentration de " + M(q) + " % : " + M("\\frac{" + fT(s) + "}{" + V + " + x} = " + fT(q / 100)) + ". Que vaut " + M("x") + " ?", x,
        M(fT(s) + " = " + fT(q / 100) + "(" + V + " + x)") + ", donc " + M(V + " + x = " + fT(V + x)) + " et " + M("x = " + x) + " L.",
        { ctx: "melange-guide", guide: [GR("Volume total " + M(V + " + x") + " = ?", V + x, M(fT(s) + " : " + fT(q / 100) + " = " + fT(V + x)) + " L."), GR(M("x") + " = ?", x, M(x) + " L.")], traps: [TR(V + x, "C'est le volume total ; on demande l'eau ajoutée.")] }); };
    G("fracrat", { 1: ["1:evidence", "1:somme-meme-den", "1:diff-carres", "1:trinome"], 2: ["1:produit-simple", "2:deux-trinomes", "2:somme-deux", "2:oppose", "2:evidence-diff", "2:quotient-frac"], 3: ["3:difference", "3:produit", "3:carre-parfait", "3:division"] });
    G("fracetage", { 1: ["1:etage-monome", "1:continue1", "2:etage-somme", etageSimple], 2: ["1:etage-produit", "1:etage-inverse", "2:etage-quotient-b", "2:etage-quotient", "2:continue2"], 3: ["3:etage-diff", "3:continue3", "3:etage-double", "3:etage-quotient3"] });
    /* 12.12 (/contenu, grille de 2e, demande de l'enseignant) : « v27-hom-expr » (réciproque de a/(x + b) + c : deux étapes) et
       « robinet-vidange » (débits qui se soustraient) montent au N2 ; formes directes au N1 : valeur interdite de f (une
       équation du premier degré) et fraction de cuve remplie en k heures. */
    const xInterdit = () => { const c = pk([1, 1, 2, 3]), r = nz(-6, 6), d = -c * r, a = nz(-5, 5), b = ri(-9, 9); if (a * d - b * c === 0) return null;
      const den = (c === 1 ? "x" : c + "x") + (d ? (d > 0 ? " + " : " - ") + Math.abs(d) : ""), num = (a === 1 ? "" : a === -1 ? "-" : a) + "x" + (b ? (b > 0 ? " + " : " - ") + Math.abs(b) : "");
      return QN("Pour quelle valeur de " + M("x") + " la fonction " + M("f(x) = \\frac{" + num + "}{" + den + "}") + " n'est-elle pas définie ?", r,
        "Le dénominateur s'annule : " + M(den + " = 0") + ", donc " + M("x = " + fT(r)) + ".",
        { ctx: "x-interdit", guide: [GR("On résout " + M(den + " = 0") + " : " + M("x") + " = ?", r, M(fT(r)) + ".")], traps: [TR(-r, "Résous " + M(den + " = 0") + " : attention au signe."), ...(a !== c ? [TR(a / c, "C'est la valeur que " + M("f") + " n'atteint jamais ; on demande la valeur de " + M("x") + " interdite.")] : [])] }); };
    const fracHeure = () => { const [T, k] = pk([[6, 2], [8, 2], [9, 3], [10, 4], [12, 3], [12, 4], [15, 5], [6, 4], [8, 6], [10, 6]]), v = k / T;
      return QN("Deux robinets remplissent ensemble une cuve en " + M(T) + " h. Quelle fraction de la cuve remplissent-ils en " + M(k) + " h ? (fraction acceptée)", v,
        "En une heure : " + M("\\frac{1}{" + T + "}") + " de la cuve ; en " + M(k) + " h : " + M("\\frac{" + k + "}{" + T + "} = \\frac{" + k / g2(k, T) + "}{" + T / g2(k, T) + "}") + ".",
        { ctx: "fraction-heure", guide: [GR("Fraction de cuve remplie en 1 h ? (fraction acceptée)", 1 / T, M("\\frac{1}{" + T + "}") + ".")], traps: [TR(T / k, "C'est le nombre de fois " + M(k) + " h dans " + M(T) + " h ; on demande la FRACTION de cuve."), TR(1 / T, "C'est la fraction remplie en UNE heure.")] }); };
    G("homogrec", { 1: ["1:recip-simple", "1:v27-hom-val", "1:image-interdite", xInterdit], 2: ["1:v27-hom-expr", "2:v27-hom2-interdit", "2:v27-hom2-c", "2:recip-onefrac", "2:preimage"], 3: ["3:recip-general", "3:v27-hom3-graphe", "3:v27-hom3-affiches", "3:point-fixe"] });
    { const t = T13.homogrec && T13.homogrec.find((x) => /valeur interdite/.test(x[0])); if (t && !t[1].includes("x-interdit")) t[1].push("x-interdit"); }
    G("probrat", { 1: [robGuide, melGuide, "1:aller-retour", fracHeure], 2: ["1:robinet-vidange", "1:robinets", "1:melange", "2:vitesse-moyenne-inverse", "2:travail-second", "2:concentration2", "2:courant"], 3: ["3:travail-ecart", "3:temps-gagne", "3:cycliste", "3:prix-unitaire"] });
    { const t = T13.probrat && T13.probrat.find((x) => /^Travail en commun/.test(x[0])); if (t && !t[1].includes("fraction-heure")) t[1].push("fraction-heure"); }
    for (const [id, i, c] of [["fracetage", 0, "etage-simple"], ["probrat", 0, "robinets-guide"]]) if (T13[id] && T13[id][i]) T13[id][i][1].push(c);
    if (T13.probrat) T13.probrat[T13.probrat.length - 1][1].push("melange-guide"); }
  __reg(Object.keys(L13).filter((k) => !__L0.has(k)), Object.keys(T13).filter((k) => !__T0.has(k)));
})();
// @chapitre expfrac expo modexp — Chapitre 5. Exponentielles (2.FO.10a–b, 2.FO.11a, 2.FO.12a ;
(function () {
  if (typeof C2C13 === "undefined") return;
  const { r6, fT, fS, QN, QX, QSet, QP, QS, GR, GX, GSet, GP, TX, pk, ri, nz, TR, TP, g2, pt, par, tm, lin, red, exS, cerT, devT, TRIP, choose, L13, T13, C13L, C13, add, pool, old, oldT, perimetre, nature, distParam, TSt, gravite, interAxes, deuxPoints, vectDirCart, perpCart, concours, cr, equationC, posPoint, interAxeX, centreDev, paramC, posDroite, interDev, troisPoints, tangentAxe, interRed, interFrac, mediane, paraParam, triInt, orthocentre, circCentre, tanPtsHoriz, REPS, centreAxe, tanEquation, tanOblique, deuxAxes, pmul, prod, padd, ptrim, pval, pT, pS, pdiv, xm, plusP, xmS, DIVS, racineTest, divX2, quotReste, divDeg2Reste, restePuiss, resteDeux, horner2x, zerosT, evidenceZeros, produitNul, bicSimple, factComplet, deg4Rat, tricarree, factDeg4, comportement, signeIntervalle, zerosPointVal, deuxConditions, boite, OPS, OPT, NEG, ssT, evidence2, diffCarres, produit4, QF, fr, lnT, lnS, produitSimple, sommeMemeDen, quotientFrac, sommeDeux, xKsurX, memeDen, deg2Simple, etrangere, SS, GSSv, TSv, comparerSimple, domaineRacine, quotientTrinomes, hom, zeroHomog, den0, formeRedK, axesHomog, centreHomog, formeRed, ahParam, interDroiteH, paramAsym, formeAsym, paramInterdite, sommeTrinome, quotientFractions, paramAucune, etageInverse, etageProduit, continue1, etageQuotient, continue2, etageDouble, continue3, PR, vidange, allerRetour, melange, courant, concentration2, moyInverse, travailEcart, prixUnitaire, tempsGagne, imageInterdite, pointFixe, recipGeneral, __reg } = C2C13;
  const __L0 = new Set(Object.keys(L13)), __T0 = new Set(Object.keys(T13));
  /* =================== Chapitre 5. Exponentielles (2.FO.10a–b, 2.FO.11a, 2.FO.12a ; étalons E5.1–E5.3) =================== */
  const { QR } = TRX;
  const pw = (b, e) => b + "^{" + e + "}";
  /* ---------- expo ---------- */
  const puissNeg = () => { const b = pk([2, 3, 5, 10]), n = pk(b === 2 ? [2, 3, 4, 5] : b === 3 ? [2, 3, 4] : [2, 3]), D = b ** n;
    return QN("Résous " + M(pw(b, "x") + " = " + fr(1, D)) + ".", -n, M(fr(1, D) + " = " + fr(1, pw(b, n)) + " = " + pw(b, -n)) + ", donc " + M("x = " + -n) + ".",
      { ctx: "puissance-negative", guide: [GR("Exposant de " + M(b) + " pour obtenir " + M(D) + " ?", n, M(D + " = " + pw(b, n)) + ".")], traps: [TR(n, M(fr(1, pw(b, n)) + " = " + pw(b, -n)) + " : exposant négatif.")] }); };
  const coefPuiss = () => { const b = pk([2, 3, 5]), n = pk(b === 2 ? [3, 4, 5, 6] : b === 3 ? [2, 3, 4] : [2, 3]), k = pk([2, 3, 4, 5, 6].filter((v) => v !== b)), R0 = k * b ** n;
    return QN("Résous " + M(k + " \\cdot " + pw(b, "x") + " = " + nb(R0)) + ".", n, "On divise par " + M(k) + " : " + M(pw(b, "x") + " = " + b ** n + " = " + pw(b, n)) + ", donc " + M("x = " + n) + ".",
      { ctx: "coef-puissance", guide: [GR(M(pw(b, "x")) + " = ?", b ** n, M(b ** n) + ".")], traps: [TR(Math.log(R0) / Math.log(k * b), M(k + " \\cdot " + pw(b, "x")) + " n'est pas " + M(pw("(" + k * b + ")", "x")) + " : la puissance passe avant le produit.")] }); };
  const lectureFn = () => { const a = pk([2, 3, 4, 5]), b = pk([2, 3, 4]), x1 = pk([2, 3]), y1 = a * b ** x1;
    return QN("La fonction " + M("f(x) = a \\cdot " + pw("b", "x")) + " (avec " + M("b > 0") + ") vérifie " + M("f(0) = " + a) + " et " + M("f(" + x1 + ") = " + y1) + ". Que vaut " + M("b") + " ?", b,
      M("f(0) = a = " + a) + " ; " + M(a + " \\cdot " + pw("b", x1) + " = " + y1) + ", " + M(pw("b", x1) + " = " + b ** x1) + ", donc " + M("b = " + b) + " (" + M("b > 0") + ").",
      { ctx: "lecture-fonction", guide: [GR(M(pw("b", x1)) + " = ?", b ** x1, M(b ** x1) + ".")], traps: [TR(b ** x1, "C'est " + M(pw("b", x1)) + " : prends la racine " + (x1 === 2 ? "carrée" : "cubique") + "."), TR(y1 / x1, "Le modèle est exponentiel, pas linéaire.")] }); };
  const baseFraction = () => { const [b, k] = pk([[2, 2], [2, 3], [3, 2]]), m = pk([3, 5, 7]), B = b ** k, x = -m / k;
    return QN("Résous " + M(pw("\\left(" + fr(1, B) + "\\right)", "x") + " = " + b ** m) + " (fraction acceptée).", x,
      M(fr(1, B) + " = " + pw(b, -k)) + " : " + M(pw(b, -k + "x") + " = " + pw(b, m)) + ", donc " + M(-k + "x = " + m) + " et " + M("x = " + fT(x)) + ".",
      { ctx: "base-fraction", guide: [GR("Exposant de " + M(b) + " dans " + M(fr(1, B)) + " ?", -k, M(fr(1, B) + " = " + pw(b, -k)) + ".")], traps: [TR(-x, M(fr(1, B) + " = " + pw(b, -k)) + " : l'exposant est négatif."), TR(m / k, "Attention au signe.")] }); };
  const comparerExp = () => { const [b, q] = pk([[2, "0{,}5"], [3, "\\left(" + fr(1, 3) + "\\right)"], [4, "0{,}25"], [5, "0{,}2"]]), n = pk([2, 3]), op = pk([">", ">=", "<", "<="]), K = b ** n;
    /* q^x op K ⇔ b^(−x) op b^n ⇔ −x op n ⇔ x opp −n */ const flip = { ">": "<", ">=": "<=", "<": ">", "<=": ">=" }[op], ivs = signSet((x) => (flip[0] === "<" ? -n - x : x + n), [-n], [], flip.length === 2 ? ">=" : ">");
    return QS("Résous " + M(pw(q, "x") + " " + OPT[op] + " " + K) + ". Donne l'ensemble des solutions (intervalles).", ivs,
      M(q + " = " + pw(b, -1)) + " et " + M(K + " = " + pw(b, n)) + " : " + M(pw(b, "-x") + " " + OPT[op] + " " + pw(b, n)) + " ; " + M("t \\mapsto " + pw(b, "t")) + " est croissante, donc " + M("-x " + OPT[op] + " " + n) + ", " + M("x " + OPT[flip] + " " + -n) + " : " + M("S = " + ssT(ivs)) + ".",
      { ctx: "comparer", guide: [{ ask: "Ensemble des solutions ?", spec: solsetSpec(ivs), sol: M(ssT(ivs)) + "." }], traps: [{ spec: solsetSpec(signSet((x) => (flip[0] === "<" ? x + n : -n - x), [-n], [], flip.length === 2 ? ">=" : ">")), m: "Diviser par −1 (ou une base < 1) retourne l'inégalité." }] }); };
  const deuxBases = () => { for (let t = 0; t < 30; t++) { const a = ri(1, 4), b = ri(1, 3), c = pk([2, 3, 4, 5]); /* 2^(a − x) · 4^(2x + b) = 2^(−c) ⇔ a − x + 4x + 2b = −c */ const x = (-c - a - 2 * b) / 3; if (!Number.isInteger(r6(x * 3))) continue;
      return QN("Résous " + M(pw(2, a + " - x") + " \\cdot " + pw(4, "2x + " + b) + " = " + fr(1, 2 ** c)) + " (fraction acceptée).", x,
        "Tout en base 2 : " + M(pw(4, "2x + " + b) + " = " + pw(2, "4x + " + 2 * b)) + " et " + M(fr(1, 2 ** c) + " = " + pw(2, -c)) + ". " + M(a + " - x + 4x + " + 2 * b + " = " + -c) + ", " + M("3x = " + (-c - a - 2 * b)) + ", " + M("x = " + fT(x)) + ".",
        { ctx: "deux-bases", guide: [GX("Exposant de 2 du membre de gauche ?", "3x + " + (a + 2 * b), M("3x + " + (a + 2 * b)) + "."), GR(M("x") + " ?", x, M(fT(x)) + ".")], traps: [TR((c - a - 2 * b) / 3, M(fr(1, 2 ** c) + " = " + pw(2, -c)) + " : exposant négatif."), TR((-c - a - b) / 3, M(pw(4, "2x + " + b) + " = " + pw(2, "2(2x + " + b + ")")) + ".")] }); } return null; };
  const sommePuiss = () => { const b = pk([2, 3]), k = pk([1, 2, 3]), n = pk([2, 3, 4]), c = b ** k + 1, R0 = c * b ** n;
    return QN("Résous " + M(pw(b, "x + " + k) + " + " + pw(b, "x") + " = " + R0) + ".", n, "Mise en évidence : " + M(pw(b, "x") + "(" + pw(b, k) + " + 1) = " + c + " \\cdot " + pw(b, "x") + " = " + R0) + ", " + M(pw(b, "x") + " = " + b ** n) + ", " + M("x = " + n) + ".",
      { ctx: "somme-puissances", guide: [GR("Coefficient de " + M(pw(b, "x")) + " après mise en évidence ?", c, M(c) + "."), GR(M(pw(b, "x")) + " ?", b ** n, M(b ** n) + ".")], traps: [TR(Math.log(R0) / Math.log(b) - k, "On ne peut pas additionner les exposants d'une SOMME : mets " + M(pw(b, "x")) + " en évidence.")] }); };
  const changeVar = () => { for (let t = 0; t < 30; t++) { const b = pk([2, 3]), n = pk([1, 2, 3]), T = b ** n, s = -pk([1, 2, 3, 4]); /* (t − T)(t − s) avec s < 0 rejeté */ const B = -(T + s), C = T * s;
      return QN("Résous " + M(pw(b * b, "x") + (B === -1 ? " - " : B === 1 ? " + " : tm(B, "", false) + " \\cdot ") + pw(b, "x") + tm(C, "", false) + " = 0") + ".", n,
        "On pose " + M("t = " + pw(b, "x") + " > 0") + " : " + M("t^2" + tm(B, "t", false) + tm(C, "", false) + " = 0") + ", " + M("t = " + T) + " ou " + M("t = " + s) + " (impossible, " + M("t > 0") + "). " + M(pw(b, "x") + " = " + T) + ", " + M("x = " + n) + ".",
        { ctx: "changement-variable", guide: [GSet("Solutions en " + M("t") + " ?", [T, s], M(zerosT([T, s])) + "."), GR(M("x") + " ?", n, M(n) + ".")], traps: [TR(T, "C'est " + M("t = " + pw(b, "x")) + " ; il reste à trouver " + M("x") + ".")] }); } return null; };
  add("expo", 1, [oldT("expo", 1, /Résous/, "meme-base-simple"), puissNeg, coefPuiss, lectureFn]);
  add("expo", 2, [oldT("expo", 2, /Résous/, "meme-base-affine"), baseFraction, old("expo", 2, ["erreur"]), comparerExp]);
  add("expo", 3, [deuxBases, sommePuiss, changeVar, oldT("expo", 3, /capital|doubl/, "doublement")]);
  T13.expo = [["Même base (équations exponentielles)", ["meme-base-simple", "puissance-negative", "meme-base-affine", "base-fraction", "deux-bases"]], ["Facteur, somme de puissances, changement de variable", ["coef-puissance", "erreur", "somme-puissances", "changement-variable"]],
    ["Fonction exponentielle (modèle, croissance, inéquation)", ["lecture-fonction", "comparer", "doublement"]]];
  C13L.expo = ["Même base, exposant négatif, coefficient, modèle a·bˣ", "Exposant affine, base fractionnaire, erreur, inéquation", "Deux bases, somme de puissances, changement de variable, doublement"];

  /* ---------- modexp ---------- */
  const tauxDeuxAns = () => { const [q, n] = pk([[1.1, 2], [1.2, 2], [0.9, 2], [0.8, 2], [1.1, 3], [1.5, 2], [0.5, 3]]), V0 = pk([100, 200, 500, 1000]), V1 = r6(V0 * q ** n), t = r6((q - 1) * 100);
    return QN("Une grandeur passe de " + M(nb(V0)) + " à " + M(nb(V1)) + " en " + M(n) + " ans, avec un même taux de variation chaque année. Quel est ce taux (en %, négatif si elle diminue) ?", t,
      M(pw("(1 + t)", n) + " = " + fr(nb(V1), nb(V0)) + " = " + nb(r6(q ** n))) + ", donc " + M("1 + t = " + nb(q)) + " : taux " + M(nb(t)) + " %.",
      { ctx: "taux-deux-ans", guide: [GR("Coefficient multiplicateur total ?", r6(q ** n), M(nb(r6(q ** n))) + "."), GR("Coefficient annuel ?", q, M(nb(q)) + ".")], traps: [TR(r6(((V1 - V0) / V0 / n) * 100), "Le taux ne se divise pas par le nombre d'années : prends la racine " + (n === 2 ? "carrée" : "cubique") + ".")] }); };
  const demiVieInv = () => { const T = pk([2, 3, 4, 5, 6, 8]), k = pk([2, 3, 4, 5]), D = T * k;
    return QN("Après " + M(D) + " jours, il ne reste que " + M(fr(1, 2 ** k)) + " d'une substance radioactive. Quelle est sa demi-vie (en jours) ?", T,
      M(fr(1, 2 ** k) + " = " + pw("\\left(" + fr(1, 2) + "\\right)", k)) + " : " + M(k) + " demi-vies en " + M(D) + " jours, soit " + M(T) + " jours.", { ctx: "demi-vie-inverse", guide: [GR("Nombre de demi-vies ?", k, M(k) + ".")], traps: [TR(D / 2 ** k, M(fr(1, 2 ** k)) + " correspond à " + M(k) + " demi-vies, pas à " + M(2 ** k) + ".")] }); };
  const demiSeuil = () => { const p = pk([5, 6, 8, 10, 12, 15]), q = 1 - p / 100, x = Math.log(0.5) / Math.log(q), n = Math.ceil(x - 1e-9);
    return QN("Une population diminue de " + M(p) + " % par an. Au bout de combien d'années complètes aura-t-elle diminué de moitié (au moins) ?", n,
      M(pw(nb(q), "n") + " \\le 0{,}5") + " : " + M("n \\ge " + fr("\\log 0{,}5", "\\log " + nb(q)) + " \\approx " + nb(r6(Math.round(x * 100) / 100))) + " (on divise par un logarithme négatif : l'inégalité change de sens), donc " + M(n) + " ans.",
      { ctx: "demi-seuil", guide: [GR("Valeur de " + M(fr("\\log 0{,}5", "\\log " + nb(q))) + " (au centième) ?", Math.round(x * 100) / 100, M(nb(Math.round(x * 100) / 100)) + ".", 0.01)], traps: [TR(Math.round(50 / p), "La baisse se calcule sur ce qui reste : ce n'est pas " + M("50 \\div " + p) + "."), TR(n - 1, "Arrondis vers le HAUT : on veut au moins la moitié.")] }); };
  const demiVieCalc = () => { const T0 = pk([3000, 5000, 5730, 8000]), p = pk([30, 40, 60, 70]), t = Math.round((T0 * Math.log(p / 100)) / Math.log(0.5) / 100) * 100, T = (t * Math.log(0.5)) / Math.log(p / 100);
    return QR("Dans un échantillon, il reste " + M(p) + " % du carbone 14 après " + M(nb(t)) + " ans. Quelle est la demi-vie du carbone 14 selon cette mesure (en années, à l'unité) ?", T, 1,
      M(pw("\\left(" + fr(1, 2) + "\\right)", fr(nb(t), "T")) + " = " + nb(p / 100)) + " ; " + M(fr(nb(t), "T") + " = " + fr("\\log " + nb(p / 100), "\\log 0{,}5")) + ", " + M("T \\approx " + nb(Math.round(T))) + " ans.",
      { ctx: "demi-vie-calcul", guide: [GR("Nombre de demi-vies écoulées (au centième) ?", Math.round((Math.log(p / 100) / Math.log(0.5)) * 100) / 100, M(nb(Math.round((Math.log(p / 100) / Math.log(0.5)) * 100) / 100)) + ".", 0.01)], traps: [TR((t * p) / 100, "Le modèle est exponentiel : utilise le logarithme.")] }); };
  const chf = (v) => { const [i, f] = (Math.round(v * 100) / 100).toFixed(2).split("."); return (Math.abs(+i) >= 10000 ? i.replace(/\B(?=(\d{3})+(?!\d))/g, "\\text{'}") : i) + "{,}" + f; };
  const comparerPlac = () => { const C = pk([5000, 10000, 20000]), ta = pk([3, 4, 2.4]), tm0 = r6(ta / 12), n = pk([5, 8, 10]), A = C * (1 + ta / 100) ** n, B = C * (1 + tm0 / 100) ** (12 * n), Dv = B - A;
    return QR("On place " + M(nb(C)) + " CHF pendant " + M(n) + " ans. Placement A : " + M(nb(ta)) + " % par an ; placement B : " + M(nb(tm0)) + " % par mois (intérêts composés chaque mois). Combien le placement B rapporte-t-il de plus (au centime) ?", Dv, 0.01,
      "A : " + M(nb(C) + " \\cdot " + pw(nb(1 + ta / 100), n) + " \\approx " + chf(A)) + " ; B : " + M(nb(C) + " \\cdot " + pw(nb(r6(1 + tm0 / 100)), 12 * n) + " \\approx " + chf(B)) + ". Différence " + M("\\approx " + chf(Dv)) + " CHF.",
      { ctx: "comparer-placements", guide: [GR("Capital final A (au centime) ?", A, M(nb(Math.round(A * 100) / 100)) + ".", 0.01), GR("Capital final B (au centime) ?", B, M(nb(Math.round(B * 100) / 100)) + ".", 0.01)], traps: [TR(0, "Les intérêts mensuels produisent eux-mêmes des intérêts : B rapporte un peu plus.")] }); };
  add("modexp", 1, [old("modexp", 1, ["modexp-n2-0", "modexp-n2-1", "modexp-n2-2"]), old("modexp", 1, ["modexp-n3-0", "modexp-n3-1", "modexp-n3-2"]), old("modexp", 1, ["capital"]), old("modexp", 1, ["erreur"]), tauxDeuxAns]);
  add("modexp", 2, [old("modexp", 2, ["taux-global"]), old("modexp", 2, ["remonter-le-temps"]), old("modexp", 2, ["erreur", "capital"]), demiVieInv, demiSeuil]);
  add("modexp", 3, [old("modexp", 3, ["taux-cible"]), old("modexp", 3, ["taux-mensuel"]), old("modexp", 3, ["seuil"]), demiVieCalc, comparerPlac]);
  T13.modexp = [["Doublements, triplements, demi-vies", ["modexp-n2-0", "modexp-n2-1", "modexp-n2-2", "modexp-n3-0", "modexp-n3-1", "modexp-n3-2", "demi-vie-inverse", "demi-vie-calcul"]], ["Intérêts composés et taux (valeur, valeur initiale, taux global)", ["capital", "erreur", "taux-global", "remonter-le-temps", "comparer-placements"]],
    ["Trouver un taux ou une durée (racine n-ième, logarithme)", ["taux-deux-ans", "demi-seuil", "taux-cible", "taux-mensuel", "seuil"]]];
  C13L.modexp = ["Doublements, demi-vies, capital, taux sur deux ans", "Taux global, valeur initiale, demi-vie, durée de la moitié", "Taux cible, taux mensuel, seuil, demi-vie calculée, deux placements"];

  /* ---------- expfrac ---------- */
  const puissSimple = () => { const [b, q] = pk([[4, 2], [8, 3], [9, 2], [16, 4], [27, 3], [25, 2], [32, 5], [81, 4]]), r = Math.round(b ** (1 / q)), p = pk([2, 3].filter((x) => x % q !== 0 && g2(x, q) === 1)) || 3; const V = r ** p;
    return QN("Calcule " + M(pw(b, fr(p, q))) + ".", V, M(pw(b, fr(p, q)) + " = " + pw("\\left(\\sqrt" + (q === 2 ? "" : "[" + q + "]") + "{" + b + "}\\right)", p) + " = " + pw(r, p) + " = " + V) + ".", { ctx: "puiss-simple", guide: [GR(M("\\sqrt" + (q === 2 ? "" : "[" + q + "]") + "{" + b + "}") + " ?", r, M(r) + ".")], traps: [TR((b * p) / q, M(pw(b, fr(p, q))) + " n'est pas " + M(b + " \\cdot " + fr(p, q)) + ".")] }); };
  const racineVersPuiss = () => { const n = pk([2, 3, 4, 5]), m = pk([1, 3, 5, 7].filter((v) => g2(v, n) === 1 && v !== n)), sq = n === 2 ? "\\sqrt{x^{" + m + "}}" : "\\sqrt[" + n + "]{x^{" + m + "}}";
    return QN("On écrit " + M(sq) + " sous la forme " + M(pw("x", "r")) + " (avec " + M("x > 0") + "). Que vaut " + M("r") + " ? (fraction acceptée)", m / n, M(sq + " = " + pw("x", fr(m, n))) + " : " + M("r = " + fr(m, n)) + ".",
      { ctx: "racine-vers-puiss", guide: [GR(M("r") + " ?", m / n, M(fr(m, n)) + ".")], traps: [TR(n / m, "L'exposant de " + M("x") + " va au numérateur, l'indice de la racine au dénominateur.")] }); };
  const xPuiss = (k) => () => { if (k === 1) { const q = pk([2, 3, 4]), a = pk([2, 3, 4, 5]); return QN("Résous " + M(pw("x", fr(1, q)) + " = " + a) + " (avec " + M("x > 0") + ").", a ** q, "On élève à la puissance " + M(q) + " : " + M("x = " + pw(a, q) + " = " + a ** q) + ".", { ctx: "x-puiss", guide: [GR(M("x") + " ?", a ** q, M(a ** q) + ".")], traps: [TR(a * q, "On élève à la puissance " + M(q) + ", on ne multiplie pas.")] }); }
    if (k === 2) { const [p, q] = pk([[2, 3], [3, 2], [3, 4], [2, 5]]), r = pk([2, 3]), x = r ** q, rhs = r ** p; return QN("Résous " + M(pw("x", fr(p, q)) + " = " + rhs) + " (avec " + M("x > 0") + ").", x, "On élève à la puissance " + M(fr(q, p)) + " : " + M("x = " + pw(rhs, fr(q, p)) + " = " + pw(r, q) + " = " + x) + ".", { ctx: "x-puiss-23", guide: [GR(M("x") + " ?", x, M(x) + ".")], traps: [TR(rhs ** (p / q), "Exposant inverse : " + M(fr(q, p)) + ", pas " + M(fr(p, q)) + ".")] }); }
    const [p, q] = pk([[3, 2], [2, 3], [3, 4]]), r = pk([2, 3, 4]), x = r ** q, rhs = r ** p; return QN("Résous " + M(pw("x", "-" + fr(p, q)) + " = " + fr(1, rhs)) + " (avec " + M("x > 0") + ").", x, M(pw("x", fr(p, q)) + " = " + rhs) + " ; on élève à la puissance " + M(fr(q, p)) + " : " + M("x = " + x) + ".", { ctx: "x-puiss-neg", guide: [GR(M(pw("x", fr(p, q))) + " = ?", rhs, M(rhs) + ".")], traps: [TR(1 / x, "L'exposant négatif renvoie à l'inverse : " + M(pw("x", fr(p, q)) + " = " + rhs) + ".")] }); };
  const produitRacines2 = () => { const [m, n] = pk([[2, 3], [2, 5], [3, 4], [2, 4]]), r = 1 / m + 1 / n;
    return QN("On écrit " + M("\\sqrt" + (m === 2 ? "" : "[" + m + "]") + "{x} \\cdot \\sqrt[" + n + "]{x}") + " sous la forme " + M(pw("x", "r")) + " (avec " + M("x > 0") + "). Que vaut " + M("r") + " ?", r,
      M(pw("x", fr(1, m)) + " \\cdot " + pw("x", fr(1, n)) + " = " + pw("x", fr(1, m) + " + " + fr(1, n)) + " = " + pw("x", fT(r))) + ".", { ctx: "produit-racines2", guide: [GR(M("r") + " ?", r, M(fT(r)) + ".")], traps: [TR(1 / (m * n), "Pour un produit, on ADDITIONNE les exposants.")] }); };
  const puissFracBase = () => { const [a, b, q] = pk([[8, 27, 3], [4, 9, 2], [16, 81, 4], [1, 8, 3], [25, 4, 2]]), p = pk([1, 2, 3].filter((x) => x % q !== 0)), ra = Math.round(a ** (1 / q)), rb = Math.round(b ** (1 / q)), V = (rb / ra) ** p;
    return QN("Calcule " + M(pw("\\left(" + fr(a, b) + "\\right)", "-" + fr(p, q))) + " (fraction acceptée).", V, M("= " + pw("\\left(" + fr(b, a) + "\\right)", fr(p, q)) + " = " + pw("\\left(" + fr(rb, ra) + "\\right)", p) + " = " + fT(V)) + ".",
      { ctx: "puiss-frac-base", guide: [GR(M("\\sqrt[" + q + "]{" + fr(b, a) + "}") + " ?", rb / ra, M(fT(rb / ra)) + ".")], traps: [TR(1 / V, "L'exposant négatif renverse la fraction.")] }); };
  const calculMixte = () => { const v = (27 ** (2 / 3)) * (16 ** (-3 / 4)), w = pk([0, 1]);
    if (w) return QN("Calcule " + M(pw(27, fr(2, 3)) + " \\cdot " + pw(16, "-" + fr(3, 4))) + " (fraction acceptée).", 9 / 8, M("9 \\cdot " + fr(1, 8) + " = " + fr(9, 8)) + " : " + M(pw(27, fr(2, 3)) + " = 3^2 = 9") + ", " + M(pw(16, "-" + fr(3, 4)) + " = " + fr(1, pw(2, 3)) + " = " + fr(1, 8)) + ".", { ctx: "calcul-mixte", guide: [GR(M(pw(27, fr(2, 3))) + " ?", 9, M(9) + "."), GR(M(pw(16, "-" + fr(3, 4))) + " ?", 1 / 8, M(fr(1, 8)) + ".")], traps: [TR(72, "Exposant négatif : c'est " + M(fr(1, 8)) + ", pas 8.")] });
    return QN("Calcule " + M(fr(pw(8, fr(2, 3)) + " \\cdot " + pw(9, fr(3, 2)), pw(81, fr(3, 4)))) + ".", 4, M(fr("4 \\cdot 27", 27) + " = 4") + " : " + M(pw(8, fr(2, 3)) + " = 4") + ", " + M(pw(9, fr(3, 2)) + " = 27") + ", " + M(pw(81, fr(3, 4)) + " = 27") + ".", { ctx: "calcul-mixte", guide: [GR(M(pw(8, fr(2, 3))) + " ?", 4, M(4) + "."), GR(M(pw(81, fr(3, 4))) + " ?", 27, M(27) + ".")], traps: [TR(108, "Le dénominateur vaut " + M(pw(81, fr(3, 4)) + " = 27") + ".")] }); };
  const quotientRacines4 = () => { const [p, q, r] = pk([[5, 4, 3], [3, 4, 5], [5, 3, 1], [7, 6, 5]]), e = p / 4 + q / 2 - r / 3 - 1 / 6;
    return QN("Écris " + M(fr("\\sqrt[4]{a^{" + p + "}} \\cdot \\sqrt{a^{" + q + "}}", "\\sqrt[3]{a^{" + r + "}} \\cdot \\sqrt[6]{a}")) + " sous la forme " + M(pw("a", "e")) + " (avec " + M("a > 0") + "). Que vaut " + M("e") + " ? (fraction acceptée)", e,
      M(fr(p, 4) + " + " + fr(q, 2) + " - " + fr(r, 3) + " - " + fr(1, 6) + " = " + fT(e)) + ".", { ctx: "quotient-racines4", guide: [GR("Exposant du numérateur ?", p / 4 + q / 2, M(fT(p / 4 + q / 2)) + "."), GR("Exposant du dénominateur ?", r / 3 + 1 / 6, M(fT(r / 3 + 1 / 6)) + ".")], traps: [TR(p / 4 + q / 2 + r / 3 + 1 / 6, "Le dénominateur divise : on SOUSTRAIT ses exposants.")] }); };
  add("expfrac", 1, [oldT("expfrac", 1, /Calcule/, "rac-somme"), puissSimple, racineVersPuiss, xPuiss(1)]);
  add("expfrac", 2, [oldT("expfrac", 2, /Calcule/, "puiss-negative-frac"), puissFracBase, produitRacines2, xPuiss(2)]);
  add("expfrac", 3, [calculMixte, oldT("expfrac", 3, /forme/, "produit-racines"), quotientRacines4, xPuiss(3)]);
  T13.expfrac = [["Calculer une puissance à exposant rationnel (racine n-ième)", ["rac-somme", "puiss-simple", "puiss-negative-frac", "puiss-frac-base", "calcul-mixte"]], ["Écrire des racines comme une puissance", ["racine-vers-puiss", "produit-racines2", "produit-racines", "quotient-racines4"]],
    ["Équations xʳ = a", ["x-puiss", "x-puiss-23", "x-puiss-neg"]]];
  C13L.expfrac = ["Racines, a^(p/q), racine en puissance, x^(1/q) = a", "Exposants négatifs, fractions, produit de racines, x^(p/q) = a", "Calculs mêlés, quotients de racines, exposant négatif"];

  Object.assign(C2C13, { QR, pw, puissNeg, coefPuiss, lectureFn, baseFraction, comparerExp, deuxBases, sommePuiss, changeVar, tauxDeuxAns, demiVieInv, demiSeuil, demiVieCalc, chf, comparerPlac, puissSimple, racineVersPuiss, xPuiss, produitRacines2, puissFracBase, calculMixte, quotientRacines4 });
  /* 11.12 après-midi (/contenu, grille N1–N3 en 2e) : chapitre 5. */
  { const G = globalThis.C2C13.grille13;
    G("modexp", { 1: ["1:capital", "1:modexp-n2-2", "1:modexp-n2-0", "1:modexp-n2-1"], 2: ["1:erreur", "1:taux-deux-ans", "1:modexp-n3-2|modexp-n3-1|modexp-n3-0", "2:taux-global", "2:demi-vie-inverse", "2:demi-seuil"], 3: ["3:seuil", "3:taux-mensuel", "3:comparer-placements", "3:demi-vie-calcul", "3:taux-cible", "2:remonter-le-temps"] });
    /* produit-racines au N3 : indice propre à la forme (l'indice du niveau parle d'exposant négatif) */
    const prodRacH = (() => { const f = L13.expfrac[3]; return () => { for (let t = 0; t < 80; t++) { let q = null; try { q = f(); } catch (e) { q = null; } if (q && q.ctx === "produit-racines") { q.hint = "Écris chaque racine comme une puissance : \\(\\sqrt[n]{x^p} = x^{p/n}\\) ; puis additionne les exposants."; return q; } } return null; }; })();
    G("expfrac", { 1: ["1:x-puiss", "1:rac-somme", "1:puiss-simple", "1:racine-vers-puiss"], 2: ["2:puiss-negative-frac", "2:produit-racines2", "2:puiss-frac-base", "2:x-puiss-23"], 3: [prodRacH, "3:x-puiss-neg", "3:quotient-racines4", "3:calcul-mixte"] }); }
  __reg(Object.keys(L13).filter((k) => !__L0.has(k)), Object.keys(T13).filter((k) => !__T0.has(k)));
})();
// @chapitre log logbase — Chapitre 7. Logarithmes (2.FO.10c–e, 2.FO.11b–c ; étalons E7
(function () {
  if (typeof C2C13 === "undefined") return;
  const { r6, fT, fS, QN, QX, QSet, QP, QS, GR, GX, GSet, GP, TX, pk, ri, nz, TR, TP, g2, pt, par, tm, lin, red, exS, cerT, devT, TRIP, choose, L13, T13, C13L, C13, add, pool, old, oldT, perimetre, nature, distParam, TSt, gravite, interAxes, deuxPoints, vectDirCart, perpCart, concours, cr, equationC, posPoint, interAxeX, centreDev, paramC, posDroite, interDev, troisPoints, tangentAxe, interRed, interFrac, mediane, paraParam, triInt, orthocentre, circCentre, tanPtsHoriz, REPS, centreAxe, tanEquation, tanOblique, deuxAxes, pmul, prod, padd, ptrim, pval, pT, pS, pdiv, xm, plusP, xmS, DIVS, racineTest, divX2, quotReste, divDeg2Reste, restePuiss, resteDeux, horner2x, zerosT, evidenceZeros, produitNul, bicSimple, factComplet, deg4Rat, tricarree, factDeg4, comportement, signeIntervalle, zerosPointVal, deuxConditions, boite, OPS, OPT, NEG, ssT, evidence2, diffCarres, produit4, QF, fr, lnT, lnS, produitSimple, sommeMemeDen, quotientFrac, sommeDeux, xKsurX, memeDen, deg2Simple, etrangere, SS, GSSv, TSv, comparerSimple, domaineRacine, quotientTrinomes, hom, zeroHomog, den0, formeRedK, axesHomog, centreHomog, formeRed, ahParam, interDroiteH, paramAsym, formeAsym, paramInterdite, sommeTrinome, quotientFractions, paramAucune, etageInverse, etageProduit, continue1, etageQuotient, continue2, etageDouble, continue3, PR, vidange, allerRetour, melange, courant, concentration2, moyInverse, travailEcart, prixUnitaire, tempsGagne, imageInterdite, pointFixe, recipGeneral, QR, pw, puissNeg, coefPuiss, lectureFn, baseFraction, comparerExp, deuxBases, sommePuiss, changeVar, tauxDeuxAns, demiVieInv, demiSeuil, demiVieCalc, chf, comparerPlac, puissSimple, racineVersPuiss, xPuiss, produitRacines2, puissFracBase, calculMixte, quotientRacines4, __reg } = C2C13;
  const __L0 = new Set(Object.keys(L13)), __T0 = new Set(Object.keys(T13));
  /* =================== Chapitre 7. Logarithmes (2.FO.10c–e, 2.FO.11b–c ; étalons E7.1–E7.3) =================== */
  const lg = (b, x) => "\\log_{" + b + "} " + x;
  /* ---------- log ---------- */
  const logFraction = () => { const b = pk([2, 3, 5]), n = pk(b === 2 ? [2, 3, 4, 5] : [2, 3]);
    return QN("Calcule " + M(lg(b, fr(1, b ** n))) + ".", -n, M(fr(1, b ** n) + " = " + pw(b, -n)) + ", donc " + M(lg(b, fr(1, b ** n)) + " = " + -n) + ".", { ctx: "log-fraction", guide: [GR("Exposant de " + M(b) + " qui donne " + M(fr(1, b ** n)) + " ?", -n, M(-n) + ".")], traps: [TR(n, M(fr(1, b ** n) + " = " + pw(b, -n)) + " : exposant négatif.")] }); };
  const logRacine = () => { const b = pk([2, 3]), n = pk([3, 5]), k = pk([2, 3].filter((v) => v !== n)), X = "\\sqrt" + (k === 2 ? "" : "[" + k + "]") + "{" + b ** n + "}";
    return QN("Calcule " + M(lg(b, X)) + " (fraction acceptée).", n / k, M(X + " = " + pw(b, fr(n, k))) + ", donc " + M(lg(b, X) + " = " + fr(n, k)) + ".", { ctx: "log-racine", guide: [GR("Exposant de " + M(b) + " ?", n / k, M(fr(n, k)) + ".")], traps: [TR(n, "La racine divise l'exposant : " + M(fr(n, k)) + "."), TR(n * k, "Racine " + M(k) + "-ième : on DIVISE l'exposant par " + M(k) + ".")] }); };
  const propSimple = () => { const b = pk([2, 3, 5]), n = pk([2, 3, 4]), c = pk([3, 5, 7, 11].filter((v) => v !== b)), A = c * b ** n;
    return QN("Calcule sans calculatrice " + M(lg(b, A) + " - " + lg(b, c)) + ".", n, M(lg(b, A) + " - " + lg(b, c) + " = " + lg(b, fr(A, c)) + " = " + lg(b, b ** n) + " = " + n) + ".", { ctx: "prop-simple", guide: [GR("Quotient " + M(fr(A, c)) + " ?", b ** n, M(b ** n) + ".")], traps: [TR(A - c, "La différence des logarithmes est le logarithme du QUOTIENT.")] }); };
  const eqDef = () => { if (pk([0, 1])) { const b = pk([2, 3, 4, 5]), n = pk([2, 3, 4]); return QN("Résous " + M(lg(b, "x") + " = " + n) + ".", b ** n, "Par définition, " + M("x = " + pw(b, n) + " = " + b ** n) + ".", { ctx: "eq-def", guide: [GR(M("x") + " ?", b ** n, M(b ** n) + ".")], traps: [TR(b * n, M(lg(b, "x") + " = " + n) + " signifie " + M("x = " + pw(b, n)) + ".")] }); }
    const b = pk([2, 3, 4, 5]), n = pk([2, 3, 4]), X = b ** n; return QN("Résous " + M(lg("x", X) + " = " + n) + " (avec " + M("x > 0") + ").", b, M(pw("x", n) + " = " + X) + ", donc " + M("x = " + b) + " (base positive).", { ctx: "eq-def", guide: [GR(M(pw("x", n)) + " = ?", X, M(X) + ".")], traps: [TR(X / n, M(pw("x", n) + " = " + X) + " : racine " + M(n) + "-ième.")] }); };
  const logBaseInv = () => { const [b, B] = pk([[2, "0{,}5"], [2, fr(1, 2)], [3, fr(1, 3)], [5, "0{,}2"]]), n = pk([2, 3, 4]), X = b ** n;
    return QN("Calcule " + M(lg(B, X)) + ".", -n, M(B + " = " + pw(b, -1)) + " : " + M(pw("(" + pw(b, -1) + ")", "y") + " = " + pw(b, n)) + ", " + M("-y = " + n) + ", " + M("y = " + -n) + ".", { ctx: "log-base-inverse", guide: [GR(M("y") + " tel que " + M(pw(b, "-y") + " = " + X) + " ?", -n, M(-n) + ".")], traps: [TR(n, "La base est inférieure à 1 : le logarithme d'un nombre > 1 est négatif.")] }); };
  const exprimer = () => { const p = pk([2, 3]), q = pk([1, 2, 3]), u = pk([2, 3, 4]), v = pk([2, 3]), r = pk([2, 3]), V = u * p - (q * v) / r;
    return QN("On sait que " + M("\\log a = " + p) + " et " + M("\\log b = " + q) + ". Calcule " + M("\\log\\left(" + fr(pw("a", u), "\\sqrt" + (r === 2 ? "" : "[" + r + "]") + "{" + pw("b", v) + "}") + "\\right)") + " (fraction acceptée).", V,
      M(u + "\\log a - " + fr(v, r) + "\\log b = " + u * p + " - " + fT((q * v) / r) + " = " + fT(V)) + ".", { ctx: "exprimer", guide: [GR(M("\\log(" + pw("a", u) + ")") + " ?", u * p, M(u * p) + "."), GR("Logarithme du dénominateur ?", (q * v) / r, M(fT((q * v) / r)) + ".")], traps: [TR(u * p + (q * v) / r, "Le logarithme d'un quotient est une DIFFÉRENCE."), TR(u * p - q * v * r, "La racine " + M(r) + "-ième divise par " + M(r) + ".")] }); };
  const eqLogSimple = () => { const b = pk([2, 3, 5]), n = pk([2, 3, 4]), c = nz(-6, 6), x = b ** n + c;
    return QN("Résous " + M(lg(b, "(x" + tm(-c, "", false) + ")") + " = " + n) + ".", x, M("x" + tm(-c, "", false) + " = " + pw(b, n) + " = " + b ** n) + ", donc " + M("x = " + x) + " (on vérifie que " + M("x" + tm(-c, "", false) + " > 0") + ").", { ctx: "eq-log-simple", guide: [GR(M("x" + tm(-c, "", false)) + " = ?", b ** n, M(b ** n) + ".")], traps: [TR(b * n + c, M(lg(b, "(\\ldots)") + " = " + n) + " signifie " + M("(\\ldots) = " + pw(b, n)) + ".")] }); };
  const eqLog = () => { for (let t = 0; t < 40; t++) { const b = pk([2, 3]), r1 = ri(-6, 1), r2 = ri(3, 9); /* (p − x)² = b(x + q) : x² − (2p + b)x + p² − bq = 0, racines r1 (admise, r1 < p) et r2 (> p, exclue) */ const S = r1 + r2, P = r1 * r2, p = (S - b) / 2; if (!Number.isInteger(p) || r1 >= p || r2 <= p) continue; const q = (p * p - P) / b; if (!Number.isInteger(q) || r1 + q <= 0 || q === 0) continue;
      return QN("Résous " + M("2" + lg(b, "(" + p + " - x)") + " = " + lg(b, "(x" + tm(q, "", false) + ")") + " + 1") + ".", r1,
        "Conditions : " + M(p + " - x > 0") + " et " + M("x" + tm(q, "", false) + " > 0") + ". " + M(lg(b, "(" + p + " - x)^2") + " = " + lg(b, "\\big(" + b + "(x" + tm(q, "", false) + ")\\big)")) + " : " + M(pw("(" + p + " - x)", 2) + " = " + b + "(x" + tm(q, "", false) + ")") + ", " + M(pT([1, -(2 * p + b), p * p - b * q]) + " = 0") + ", solutions " + M(r1) + " et " + M(r2) + " ; " + M(r2) + " est exclue (" + M(p + " - " + r2 + " < 0") + ") : " + M("x = " + r1) + ".",
        { ctx: "eq-log", guide: [GSet("Solutions de l'équation du 2e degré ?", [r1, r2], M(zerosT([r1, r2])) + "."), GR("Solution qui respecte les conditions ?", r1, M(r1) + ".")], traps: [TR(r2, M("x = " + r2) + " rend " + M(p + " - x") + " négatif : le logarithme n'existe pas.")] }); } return null; };
  const eqExpLog = () => { const [a, b] = pk([[3, 5], [2, 3], [5, 7], [2, 5]]), k = pk([1, 2]), x = (k * Math.log(a)) / (Math.log(b) - Math.log(a));
    return QR("Résous " + M(pw(a, "x + " + k) + " = " + pw(b, "x")) + " (au centième).", x, 0.01, "On prend le logarithme : " + M("(x + " + k + ")\\log " + a + " = x\\log " + b) + ", " + M("x(\\log " + b + " - \\log " + a + ") = " + k + "\\log " + a) + ", " + M("x = " + fr(k + "\\log " + a, "\\log " + b + " - \\log " + a) + " \\approx " + nb(Math.round(x * 100) / 100)) + ".",
      { ctx: "eq-exp-log", guide: [GR("Valeur de " + M(fr("\\log " + a, "\\log " + b + " - \\log " + a)) + " (au centième) ?", Math.log(a) / (Math.log(b) - Math.log(a)), M(nb(Math.round((Math.log(a) / (Math.log(b) - Math.log(a))) * 100) / 100)) + ".", 0.01)], traps: [TR((k * Math.log(a)) / Math.log(b), "Regroupe les termes en " + M("x") + " d'un côté.")] }); };
  add("log", 1, [oldT("log", 1, /Calcule/, "calcul"), logFraction, logRacine, propSimple, eqDef]);
  add("log", 2, [oldT("log", 2, /Résous/, "resoudre-10x"), old("log", 2, ["erreur"]), exprimer, eqLogSimple, logBaseInv]);
  add("log", 3, [oldT("log", 3, /Calcule/, "proprietes"), old("log", 3, ["v27-log-puiss"]), old("log", 3, ["v27-log-base"]), eqLog, eqExpLog]);
  T13.log = [["Calculer un logarithme (définition)", ["calcul", "log-fraction", "log-racine", "log-base-inverse", "v27-log-base"]], ["Propriétés (produit, quotient, puissance)", ["prop-simple", "erreur", "exprimer", "proprietes", "v27-log-puiss"]],
    ["Équations exponentielles et logarithmiques", ["eq-def", "resoudre-10x", "eq-log-simple", "eq-log", "eq-exp-log"]]];
  C13L.log = ["log_b de puissances, fractions, racines ; quotient ; log_b x = n", "10ˣ = a, propriétés, log(a²/√b), log_b(x − c) = n", "Propriétés, changement de base, équation logarithmique, aˣ⁺ᵏ = bˣ"];

  /* ---------- logbase ---------- */
  const calcLog2 = () => { const b = pk([2, 3, 5]), X = pk([10, 20, 50, 100, 7, 12].filter((v) => v !== b)), v = Math.log(X) / Math.log(b);
    return QR("Calcule " + M(lg(b, X)) + " (au centième).", v, 0.01, "Changement de base : " + M(lg(b, X) + " = " + fr("\\ln " + X, "\\ln " + b) + " \\approx " + nb(Math.round(v * 100) / 100)) + ".", { ctx: "calc-log2", guide: [GR("Valeur (au centième) ?", v, M(nb(Math.round(v * 100) / 100)) + ".", 0.01)], traps: [TR(Math.log(b) / Math.log(X), "C'est " + M(fr("\\ln " + X, "\\ln " + b)) + ", pas l'inverse."), TR(Math.log10(X), "C'est " + M("\\log " + X) + " en base 10 : change de base.")] }); };
  const inverseLog = () => { const k = pk([2, 3, 4, 5, -2, -3]);
    return QN("On sait que " + M(lg("a", "b") + " = " + k) + ". Que vaut " + M(lg("b", "a")) + " ? (fraction acceptée)", 1 / k, M(lg("b", "a") + " = " + fr("\\ln a", "\\ln b") + " = " + fr(1, lg("a", "b")) + " = " + fT(1 / k)) + ".", { ctx: "inverse", guide: [GR(M(lg("b", "a")) + " ?", 1 / k, M(fT(1 / k)) + ".")], traps: [TR(-k, "Échanger base et argument donne l'INVERSE."), TR(k, "Ce n'est pas le même logarithme : base et argument échangés.")] }); };
  const exacteInv = () => { const [b, n] = pk([[2, 3], [2, 4], [3, 2], [3, 3], [2, 5], [5, 2]]), B = b ** n;
    return QN("Calcule " + M(lg(B, b)) + " (fraction acceptée).", 1 / n, M(b + " = " + pw(B, fr(1, n))) + " (car " + M(B + " = " + pw(b, n)) + "), donc " + M(lg(B, b) + " = " + fr(1, n)) + ".", { ctx: "exacte-inverse", guide: [GR(M(lg(b, B)) + " ?", n, M(n) + ".")], traps: [TR(n, "C'est " + M(lg(b, B)) + " ; ici la base est " + M(B) + ".")] }); };
  const baseRacine = () => { const [b, n] = pk([[2, 3], [2, 5], [3, 2], [3, 4], [5, 2]]), X = b ** n;
    return QN("Calcule " + M(lg("\\sqrt{" + b + "}", X)) + ".", 2 * n, M("\\sqrt{" + b + "} = " + pw(b, fr(1, 2))) + " : " + M(lg("\\sqrt{" + b + "}", X) + " = " + fr(lg(b, X), fr(1, 2)) + " = 2 \\cdot " + n + " = " + 2 * n) + ".", { ctx: "base-racine", guide: [GR(M(lg(b, X)) + " ?", n, M(n) + ".")], traps: [TR(n / 2, "Diviser par " + M(fr(1, 2)) + ", c'est multiplier par 2.")] }); };
  const produitChaine = () => { const [a, b, c] = pk([[2, 3, 8], [3, 5, 9], [2, 7, 16], [5, 2, 25], [3, 4, 27]]), v = Math.log(c) / Math.log(a);
    return QN("Calcule sans calculatrice " + M(lg(a, b) + " \\cdot " + lg(b, c)) + ".", v, M(fr("\\ln " + b, "\\ln " + a) + " \\cdot " + fr("\\ln " + c, "\\ln " + b) + " = " + fr("\\ln " + c, "\\ln " + a) + " = " + lg(a, c) + " = " + fT(v)) + ".", { ctx: "produit-chaine", guide: [GR(M(lg(a, c)) + " ?", v, M(fT(v)) + ".")], traps: [TR(Math.log(b) / Math.log(a) + Math.log(c) / Math.log(b), "Un produit, pas une somme : simplifie par " + M("\\ln " + b) + ".")] }); };
  const calcBaseFrac = () => { const b = pk([0.5, 0.2, 0.25]), X = pk([20, 30, 50, 12]), v = Math.log(X) / Math.log(b);
    return QR("Calcule " + M(lg(nb(b), X)) + " (au centième).", v, 0.01, M(lg(nb(b), X) + " = " + fr("\\ln " + X, "\\ln " + nb(b)) + " \\approx " + nb(Math.round(v * 100) / 100)) + " (négatif : la base est inférieure à 1).", { ctx: "calc-base-frac", guide: [GR("Valeur (au centième) ?", v, M(nb(Math.round(v * 100) / 100)) + ".", 0.01)], traps: [TR(-v, M("\\ln " + nb(b) + " < 0") + " : le résultat est négatif.")] }); };
  const equationBase = () => { const [a, b] = pk([[2, 3], [3, 5], [2, 5], [5, 7]]), k = pk([1, 2]), x = (k * Math.log(b)) / (Math.log(b) - Math.log(a));
    return QR("Résous " + M(pw(a, "x") + " = " + pw(b, "x - " + k)) + " (au centième).", x, 0.01, M("x\\ln " + a + " = (x - " + k + ")\\ln " + b) + ", " + M("x(\\ln " + b + " - \\ln " + a + ") = " + k + "\\ln " + b) + ", " + M("x \\approx " + nb(Math.round(x * 100) / 100)) + ".", { ctx: "equation-base", guide: [GR("Coefficient de " + M("x") + " : " + M("\\ln " + b + " - \\ln " + a) + " (au centième) ?", Math.log(b) - Math.log(a), M(nb(Math.round((Math.log(b) - Math.log(a)) * 100) / 100)) + ".", 0.01)], traps: [TR((k * Math.log(b)) / Math.log(a), "Regroupe les termes en " + M("x") + ".")] }); };
  const sommeBases = () => { const [b, m] = pk([[2, 2], [3, 2], [2, 3]]), n = pk([2, 3, 4]), X = b ** (m * n), K = n + m * n;
    /* log_{b^m} x + log_b x = K ⇒ (1/m + 1) log_b x = K ⇒ log_b x = m n */ return QN("Résous " + M(lg(b ** m, "x") + " + " + lg(b, "x") + " = " + K) + ".", X,
      M(lg(b ** m, "x") + " = " + fr(lg(b, "x"), m)) + " : " + M(fr(m + 1, m) + lg(b, "x") + " = " + K) + ", " + M(lg(b, "x") + " = " + m * n) + ", " + M("x = " + pw(b, m * n) + " = " + nb(X)) + ".",
      { ctx: "somme-bases", guide: [GR(M(lg(b, "x")) + " ?", m * n, M(m * n) + ".")], traps: [TR(m * n, "C'est " + M(lg(b, "x")) + " ; il reste à trouver " + M("x") + "."), TR(b ** K, M(lg(b ** m, "x")) + " n'est pas égal à " + M(lg(b, "x")) + ".")] }); };
  const exacteComp = () => { const [B, X, p, eB, eX] = pk([[8, "\\sqrt{2}", 2, 3, fr(1, 2)], [27, fr(1, 9), 3, 3, "-2"], [4, "\\sqrt[3]{2}", 2, 2, fr(1, 3)], [9, "\\sqrt{27}", 3, 2, fr(3, 2)], [16, fr(1, 8), 2, 4, "-3"]]), v = { "\\sqrt{2}": 1 / 6, "\\sqrt[3]{2}": 1 / 6, "\\sqrt{27}": 3 / 4 }[X] || (B === 27 ? -2 / 3 : -3 / 4);
    return QN("Calcule " + M(lg(B, X)) + " (fraction acceptée).", v, "Tout en base " + M(p) + " : " + M(B + " = " + pw(p, eB)) + " et " + M(X + " = " + pw(p, eX)) + " ; " + M(lg(B, X) + " = " + fr(eX, eB) + " = " + fT(v)) + ".",
      { ctx: "exacte-composee", guide: [GR("Exposant de " + M(p) + " dans " + M(X) + " ?", v * eB, M(eX) + ".")], traps: [TR(1 / v, "Divise l'exposant de l'argument par celui de la base (pas l'inverse)."), TR(-v, "Attention au signe.")] }); };
  add("logbase", 1, [oldT("logbase", 1, /Calcule/, "exacte"), calcLog2, inverseLog, exacteInv]);
  add("logbase", 2, [oldT("logbase", 2, /puissance/, "calculatrice"), produitChaine, baseRacine, calcBaseFrac]);
  add("logbase", 3, [oldT("logbase", 3, /Calcule/, "quotient"), sommeBases, equationBase, exacteComp]);
  T13.logbase = [["Changer de base : valeur exacte", ["exacte", "exacte-inverse", "base-racine", "exacte-composee"]], ["Changer de base à la calculatrice", ["calc-log2", "calculatrice", "calc-base-frac", "equation-base"]],
    ["Enchaîner (inverse, produits, quotients, sommes de logarithmes)", ["inverse", "produit-chaine", "quotient", "somme-bases"]]];
  C13L.logbase = ["Valeurs exactes, calculatrice, log_b a = 1/log_a b", "Base √b, chaîne de logarithmes, base < 1", "Quotient, somme de bases, aˣ = bˣ⁻ᵏ, puissances fractionnaires"];

  Object.assign(C2C13, { lg, logFraction, logRacine, propSimple, eqDef, logBaseInv, exprimer, eqLogSimple, eqLog, eqExpLog, calcLog2, inverseLog, exacteInv, baseRacine, produitChaine, calcBaseFrac, equationBase, sommeBases, exacteComp });
  /* 11.12 après-midi (/contenu, grille N1–N3 en 2e) : chapitre 7. */
  { const G = globalThis.C2C13.grille13;
    G("log", { 1: ["1:log-fraction", "1:prop-simple", "1:calcul", "1:eq-def"], 2: ["1:log-racine", "2:eq-log-simple", "2:log-base-inverse", "2:resoudre-10x", "2:exprimer", "2:erreur", "3:proprietes"], 3: ["3:v27-log-base", "3:eq-exp-log", "3:eq-log", "3:v27-log-puiss"] });
    G("logbase", { 1: ["1:calc-log2", "1:inverse", "1:exacte-inverse", "1:exacte"], 2: ["2:calculatrice", "2:base-racine", "2:calc-base-frac", "3:exacte-composee"], 3: ["3:equation-base", "3:somme-bases", "3:quotient", "2:produit-chaine"] }); }
  __reg(Object.keys(L13).filter((k) => !__L0.has(k)), Object.keys(T13).filter((k) => !__T0.has(k)));
})();
// @chapitre absval bijection compo decomp morceaux recip — Chapitre 6. Composition et réciproque (2.FO.01–03, 2.FO.05 ;
(function () {
  if (typeof C2C13 === "undefined") return;
  const { r6, fT, fS, QN, QX, QSet, QP, QS, GR, GX, GSet, GP, TX, pk, ri, nz, TR, TP, g2, pt, par, tm, lin, red, exS, cerT, devT, TRIP, choose, L13, T13, C13L, C13, add, pool, old, oldT, perimetre, nature, distParam, TSt, gravite, interAxes, deuxPoints, vectDirCart, perpCart, concours, cr, equationC, posPoint, interAxeX, centreDev, paramC, posDroite, interDev, troisPoints, tangentAxe, interRed, interFrac, mediane, paraParam, triInt, orthocentre, circCentre, tanPtsHoriz, REPS, centreAxe, tanEquation, tanOblique, deuxAxes, pmul, prod, padd, ptrim, pval, pT, pS, pdiv, xm, plusP, xmS, DIVS, racineTest, divX2, quotReste, divDeg2Reste, restePuiss, resteDeux, horner2x, zerosT, evidenceZeros, produitNul, bicSimple, factComplet, deg4Rat, tricarree, factDeg4, comportement, signeIntervalle, zerosPointVal, deuxConditions, boite, OPS, OPT, NEG, ssT, evidence2, diffCarres, produit4, QF, fr, lnT, lnS, produitSimple, sommeMemeDen, quotientFrac, sommeDeux, xKsurX, memeDen, deg2Simple, etrangere, SS, GSSv, TSv, comparerSimple, domaineRacine, quotientTrinomes, hom, zeroHomog, den0, formeRedK, axesHomog, centreHomog, formeRed, ahParam, interDroiteH, paramAsym, formeAsym, paramInterdite, sommeTrinome, quotientFractions, paramAucune, etageInverse, etageProduit, continue1, etageQuotient, continue2, etageDouble, continue3, PR, vidange, allerRetour, melange, courant, concentration2, moyInverse, travailEcart, prixUnitaire, tempsGagne, imageInterdite, pointFixe, recipGeneral, QR, pw, puissNeg, coefPuiss, lectureFn, baseFraction, comparerExp, deuxBases, sommePuiss, changeVar, tauxDeuxAns, demiVieInv, demiSeuil, demiVieCalc, chf, comparerPlac, puissSimple, racineVersPuiss, xPuiss, produitRacines2, puissFracBase, calculMixte, quotientRacines4, lg, logFraction, logRacine, propSimple, eqDef, logBaseInv, exprimer, eqLogSimple, eqLog, eqExpLog, calcLog2, inverseLog, exacteInv, baseRacine, produitChaine, calcBaseFrac, equationBase, sommeBases, exacteComp, __reg } = C2C13;
  const __L0 = new Set(Object.keys(L13)), __T0 = new Set(Object.keys(T13));
  /* =================== Chapitre 6. Composition et réciproque (2.FO.01–03, 2.FO.05 ; étalons E6.1–E6.4) =================== */
  /* ---------- recip ---------- */
  const cubeSimple = () => { const k = nz(-9, 9), a = pk([2, 3, -2, -1]), V = a ** 3 + k;
    return QN("La fonction " + M("f(x) = x^3" + tm(k, "", false)) + " est une bijection de " + M("\\mathbb{R}") + " vers " + M("\\mathbb{R}") + ". Calcule " + M("f^{-1}(" + V + ")") + ".", a, M("x^3" + tm(k, "", false) + " = " + V) + ", " + M("x^3 = " + a ** 3) + ", " + M("x = " + a) + ".",
      { ctx: "cube-simple", guide: [GR(M("x^3") + " = ?", a ** 3, M(a ** 3) + ".")], traps: [TR(V ** 3 + k, "On cherche " + M("x") + " tel que " + M("f(x) = " + V) + ", pas " + M("f(" + V + ")") + ".")] }); };
  const pointSym = () => { const x = nz(-8, 8), y = nz(-8, 8); if (x === y) return null;
    return QP("Le point " + M(pt("P", x, y)) + " est sur le graphe d'une bijection " + M("f") + ". Quel point est sûrement sur le graphe de " + M("f^{-1}") + " ? Réponds « x ; y ».", [y, x],
      M("f(" + x + ") = " + y) + " donc " + M("f^{-1}(" + y + ") = " + x) + " : le point " + M(pt("", y, x)) + " (symétrique de " + M("P") + " par rapport à la droite " + M("y = x") + ").",
      { ctx: "point-symetrique", guide: [GR(M("f^{-1}(" + y + ")") + " ?", x, M(x) + ".")], traps: [TP([-x, -y], "Symétrie par rapport à la droite " + M("y = x") + " : on ÉCHANGE les coordonnées."), TP([x, -y], "On échange x et y.")] }); };
  const recipAffFrac = () => { for (let t = 0; t < 30; t++) { const a = nz(-5, 5), b = nz(-7, 7), d = pk([2, 3, 4, 5, 7]); if (Math.abs(a) === 1 || g2(a, d) !== 1) continue;
      const ex = "(" + d + "*x" + (b < 0 ? " + " + -b : " - " + b) + ")/(" + a + ")";
      return QX("Soit " + M("f(x) = " + fr(lnT(a, b), d)) + ". Donne l'expression de " + M("f^{-1}(x)") + ".", ex,
        M("y = " + fr(lnT(a, b), d)) + " : " + M(d + "y = " + lnT(a, b)) + ", " + M("x = " + fr(d + "y" + tm(-b, "", false), a)) + ". On échange les lettres : " + M("f^{-1}(x) = " + fr(d + "x" + tm(-b, "", false), a)) + ".",
        { ctx: "recip-affine-frac", guide: [GX("Isole " + M("x") + " dans " + M(d + "y = " + lnT(a, b)) + " (réponse en y)", "(" + d + "*y" + (b < 0 ? " + " + -b : " - " + b) + ")/(" + a + ")", M(fr(d + "y" + tm(-b, "", false), a)) + ".")], traps: [TX("(" + a + "*x" + (b < 0 ? " - " + -b : " + " + b) + ")/" + d, "C'est " + M("f") + " ; la réciproque inverse les opérations."), TX(d + "/(" + lnS(a, b) + ")", "La réciproque n'est pas l'inverse " + M(fr(1, "f(x)")) + ".")] }); } return null; };
  const racineVal = () => { const h = ri(-5, 6), k = nz(-4, 4), y0 = k + pk([2, 3, 4, 5]), x0 = (y0 - k) ** 2 + h;
    return QN("La fonction " + M("f(x) = \\sqrt{" + lnT(1, -h) + "}" + tm(k, "", false)) + " est une bijection de " + M("[" + h + " \\,;\\, +\\infty[") + " vers " + M("[" + k + " \\,;\\, +\\infty[") + ". Calcule " + M("f^{-1}(" + y0 + ")") + ".", x0,
      M("\\sqrt{" + lnT(1, -h) + "} = " + (y0 - k)) + ", " + M(lnT(1, -h) + " = " + (y0 - k) ** 2) + ", " + M("x = " + x0) + ".", { ctx: "racine-valeur", guide: [GR(M("\\sqrt{" + lnT(1, -h) + "}") + " = ?", y0 - k, M(y0 - k) + ".")], traps: [TR(Math.sqrt(Math.abs(y0 - h)) + k, "On cherche " + M("x") + " tel que " + M("f(x) = " + y0) + ".")] }); };
  const verifRecip = () => { const a = pk([2, 3, 4, 5]), b = nz(-9, 9), c = -b / a; if (!Number.isInteger(c * 2)) return null;
    return QN("Pour quelle valeur de " + M("c") + " les fonctions " + M("f(x) = " + lnT(a, b)) + " et " + M("g(x) = " + fr("x", a) + " + c") + " sont-elles réciproques l'une de l'autre ? (fraction acceptée)", c,
      M("(g \\circ f)(x) = " + fr(lnT(a, b), a) + " + c = x" + tm(b / a, "", false) + " + c") + " doit valoir " + M("x") + " : " + M("c = " + fT(c)) + ".", { ctx: "verif-recip", guide: [GX(M("(g \\circ f)(x)") + " avec c inconnu, sans c : " + M("\\frac{" + lnT(a, b) + "}{" + a + "}") + " = ?", "x + " + fS(b / a), M("x" + tm(b / a, "", false)) + ".")], traps: [TR(b, "Divise aussi " + M(b) + " par " + M(a) + "."), TR(-c, "Attention au signe : " + M("c") + " doit annuler " + M(fT(b / a)) + ".")] }); };
  const compoRecip = () => { const a = pk([2, 3]), b = nz(-6, 6), r = pk([2, 3, 4, 5]), V = a * r * r + b;
    return QN("Soit " + M("f(x) = " + lnT(a, b)) + " et " + M("g(x) = x^2") + " (pour " + M("x \\ge 0") + "). Calcule " + M("(f \\circ g)^{-1}(" + V + ")") + ".", r,
      "On cherche " + M("x \\ge 0") + " tel que " + M("f(g(x)) = " + V) + " : " + M(a + "x^2" + tm(b, "", false) + " = " + V) + ", " + M("x^2 = " + r * r) + ", " + M("x = " + r) + " (car " + M("x \\ge 0") + ").",
      { ctx: "compo-recip", guide: [GR(M("f^{-1}(" + V + ")") + " = ?", r * r, M(r * r) + "."), GR(M("g^{-1}(" + r * r + ")") + " = ?", r, M(r) + ".")], traps: [TR(-r, "Le domaine impose " + M("x \\ge 0") + "."), TR(r * r, "C'est " + M("f^{-1}(" + V + ")") + " ; applique ensuite " + M("g^{-1}") + ".")] }); };
  const recipPoints = () => { const m = nz(-4, 4), h = nz(-6, 6), x1 = ri(-3, 2), x2 = x1 + ri(2, 4), y1 = m * x1 + h, y2 = m * x2 + h;
    return QX("Une fonction affine " + M("f") + " vérifie " + M("f^{-1}(" + y1 + ") = " + x1) + " et " + M("f^{-1}(" + y2 + ") = " + x2) + ". Donne l'expression de " + M("f(x)") + ".", lnS(m, h),
      M("f(" + x1 + ") = " + y1) + " et " + M("f(" + x2 + ") = " + y2) + " : pente " + M(fr(y2 + " - " + par(y1), x2 + " - " + par(x1)) + " = " + m) + ", " + M("f(x) = " + lnT(m, h)) + ".",
      { ctx: "recip-points", guide: [GR("Pente de " + M("f") + " ?", m, M(m) + ".")], traps: [TX(lnS(1 / m, x1 - y1 / m), "Ce serait " + M("f^{-1}") + " : on demande " + M("f") + ".")] }); };
  /* 07.12 (/contenu, vision par compétence : 2.FO.03b « f et f⁻¹ dans le même repère, symétrie d'axe y = x » n'avait qu'une forme) */
  const recipInter = () => { const a = pk([2, 3, 4, -2, -3]), x0 = nz(-6, 6), b = x0 * (1 - a);
    return QP("Soit " + M("f(x) = " + red(a, b).slice(4)) + ". Les graphes de " + M("f") + " et de " + M("f^{-1}") + ", symétriques par rapport à la droite " + M("y = x") + ", se coupent sur cette droite. Donne les coordonnées de leur point d'intersection. Réponds « x ; y ».", [x0, x0],
      "Le point est sur " + M("y = x") + " : on résout " + M("f(x) = x") + ", " + M(red(a, b).slice(4) + " = x") + ", " + M(tm(a - 1, "x", true) + " = " + fT(-b)) + ", " + M("x = " + x0) + ". Point " + M(pt("", x0, x0)) + ".",
      { ctx: "recip-intersection", guide: [GR("Équation " + M("f(x) = x") + " : solution ?", x0, M("x = " + x0) + ".")], traps: [TP([-b / a, 0], "C'est le zéro de \\(f\\) (intersection avec l'axe des \\(x\\)), pas avec la droite \\(y = x\\)."), TP([x0, -x0], "Sur la droite \\(y = x\\), les deux coordonnées sont égales."), TP([0, b], "C'est l'ordonnée à l'origine de \\(f\\).")] }); };
  add("recip", 1, [oldT("recip", 1, /Calcule/, "recip-valeur"), old("recip", 2, ["recip-n3-0"]), cubeSimple, pointSym, recipInter]);
  add("recip", 2, [recipAffFrac, racineVal, old("recip", 2, ["recip-n2-0"]), verifRecip]);
  add("recip", 3, [old("recip", 3, ["sommet-restreint"]), old("recip", 3, ["parabole-restreinte"]), old("recip", 3, ["racine"]), old("recip", 3, ["cube"]), compoRecip, recipPoints]);
  T13.recip = [["Réciproque d'une fonction affine (valeur, expression)", ["recip-valeur", "recip-n3-0", "recip-affine-frac", "recip-points"]], ["Réciproque d'une bijection (cube, racine, parabole restreinte)", ["cube-simple", "racine-valeur", "sommet-restreint", "parabole-restreinte", "racine", "cube"]],
    ["Composée et réciproque, graphe (symétrie par rapport à y = x)", ["point-symetrique", "recip-intersection", "recip-n2-0", "verif-recip", "compo-recip"]]];
  C13L.recip = ["f⁻¹(k) affine, expression, cube, point de f⁻¹", "Affine fractionnaire, racine, composée, vérifier par composition", "Parabole restreinte, racine, cube, (f∘g)⁻¹, f par deux points de f⁻¹"];

  /* ---------- absval ---------- */
  const sansAbs = () => { const a = nz(-5, 5), b = nz(-5, 5); if (a === b) return null; const lo = Math.min(a, b), hi = Math.max(a, b), zone = pk(["gauche", "milieu"]);
    /* |x − a| + |x − b| : à gauche (x < lo) = −2x + a + b ; au milieu = hi − lo */ const ex = zone === "gauche" ? lnS(-2, a + b) : String(hi - lo), cond = zone === "gauche" ? "x < " + lo : lo + " \\le x \\le " + hi;
    return QX("Pour " + M(cond) + ", écris " + M("|" + lnT(1, -a) + "| + |" + lnT(1, -b) + "|") + " sans valeur absolue (expression réduite).", ex,
      (zone === "gauche" ? "Les deux expressions sont négatives : " + M("-(" + lnT(1, -a) + ") - (" + lnT(1, -b) + ") = " + lnT(-2, a + b)) : "Une expression est positive, l'autre négative : " + M("(x - " + par(lo) + ") - (x - " + par(hi) + ") = " + (hi - lo))) + ".",
      { ctx: "sans-abs", guide: [GX(M("|" + lnT(1, -a) + "|") + " sans valeur absolue ?", zone === "gauche" || a === hi ? lnS(-1, a) : lnS(1, -a), "Signe de " + M(lnT(1, -a)) + " sur l'intervalle.")], traps: [TX(lnS(2, -a - b), "Sur cet intervalle, " + M(lnT(1, -lo)) + (zone === "gauche" ? " est négatif." : " est positif, " + M(lnT(1, -hi)) + " négatif."))] }); };
  const absCarre = () => { const k = pk([1, 4, 9]), s = pk([2, 3, 4, 5]), c = s * s - k, d = s * s - 2 * k; /* |x² − k| = c ⇒ x² = k ± c */ const sols = [s, -s].concat(k - c > 0 ? [Math.sqrt(k - c), -Math.sqrt(k - c)] : k - c === 0 ? [0] : []).filter((v) => Number.isInteger(r6(v)));
    if (c <= 0 || k - c > 0 && !Number.isInteger(Math.sqrt(k - c))) return null;
    return QSet("Résous " + M("|x^2 - " + k + "| = " + c) + ".", sols, M("x^2 - " + k + " = " + c) + " donne " + M("x^2 = " + s * s) + ", " + M("x = \\pm " + s) + " ; " + M("x^2 - " + k + " = -" + c) + " donne " + M("x^2 = " + (k - c)) + (k - c < 0 ? " (impossible)" : k - c === 0 ? ", " + M("x = 0") : ", " + M("x = \\pm " + Math.sqrt(k - c))) + ". " + M("S = \\{" + zerosT(sols) + "\\}") + ".",
      { ctx: "abs-carre", guide: [GSet("Solutions de " + M("x^2 = " + s * s) + " ?", [s, -s], M("\\pm " + s) + ".")], traps: [TSt([s], M("x^2 = " + s * s) + " a deux solutions.")] }); };
  const absSommeEq = () => { for (let t = 0; t < 30; t++) { const a = nz(-4, 4), b = nz(-4, 4); if (a >= b) continue; const L = b - a, c = L + 2 * ri(1, 4), x1 = (a + b - c) / 2, x2 = (a + b + c) / 2;
      return QSet("Résous " + M("|" + lnT(1, -a) + "| + |" + lnT(1, -b) + "| = " + c) + ".", [x1, x2],
        "La somme des distances de " + M("x") + " à " + M(a) + " et à " + M(b) + " vaut " + M(c) + " (plus que " + M(L) + ") : " + M("x") + " est hors de " + M("[" + a + " \\,;\\, " + b + "]") + ". À gauche : " + M(lnT(-2, a + b) + " = " + c) + ", " + M("x = " + fT(x1)) + " ; à droite : " + M(lnT(2, -a - b) + " = " + c) + ", " + M("x = " + fT(x2)) + ".",
        { ctx: "abs-somme-eq", guide: [GR("Solution à gauche de " + M(a) + " ?", x1, M(fT(x1)) + "."), GR("Solution à droite de " + M(b) + " ?", x2, M(fT(x2)) + ".")], traps: [TSt([x2], "Il y a une solution de chaque côté."), TSt([(a + b) / 2], "Entre " + M(a) + " et " + M(b) + ", la somme vaut toujours " + M(L) + ".")] }); } return null; };
  add("absval", 1, [old("absval", 1, ["eq-simple"]), old("absval", 1, ["image"]), old("absval", 3, ["distance-inf"]), old("absval", 2, ["eq-lin"])]);
  add("absval", 2, [old("absval", 2, ["isoler"]), old("absval", 2, ["impossible"]), old("absval", 2, ["preimage"]), old("absval", 3, ["inequation"]), sansAbs]);
  add("absval", 3, [old("absval", 3, ["plus-proche"]), old("absval", 3, ["distance-sup"]), old("absval", 3, ["verif"]), absCarre, absSommeEq]);
  T13.absval = [["Équations avec valeur absolue (isoler, deux cas, aucune solution, vérification)", ["eq-simple", "eq-lin", "isoler", "impossible", "preimage", "verif", "abs-carre"]], ["Inéquations |ax + b| ≷ c (distance)", ["distance-inf", "inequation", "distance-sup", "plus-proche"]],
    ["Fonctions avec valeur absolue (image, sans valeur absolue, somme)", ["image", "sans-abs", "abs-somme-eq"]]];
  C13L.absval = ["|x − a| = b, |ax + b| = c, image, |x − a| < b", "Isoler, aucune solution, préimages, inéquation, sans valeur absolue", "Plus proche, |ax + b| ≥ c, vérification, |x² − k| = c, somme"];

  /* ---------- morceaux ---------- */
  const absDeux = () => { const a = nz(-4, 3), b = a + ri(2, 5);
    return QX("Pour " + M(a + " \\le x < " + b) + ", écris " + M("f(x) = |" + lnT(1, -b) + "| - |" + lnT(1, -a) + "|") + " sans valeur absolue (expression réduite).", lnS(-2, a + b),
      "Sur cet intervalle, " + M(lnT(1, -b) + " < 0") + " et " + M(lnT(1, -a) + " \\ge 0") + " : " + M("f(x) = -(" + lnT(1, -b) + ") - (" + lnT(1, -a) + ") = " + lnT(-2, a + b)) + ".",
      { ctx: "abs-deux-morceaux", guide: [GX(M("|" + lnT(1, -b) + "|") + " sur l'intervalle ?", lnS(-1, b), M(lnT(-1, b)) + ".")], traps: [TX(String(a - b), M(lnT(1, -b)) + " est négatif sur l'intervalle : " + M("|" + lnT(1, -b) + "| = " + lnT(-1, b)) + ".")] }); };
  const contParam2 = () => { for (let t = 0; t < 30; t++) { const x0 = pk([1, 2, -1]), a = nz(-4, 4), b = nz(-6, 6), x1 = x0 + pk([1, 2]), c = x0 * x0 + b; if (a * x0 + (c - a * x0) !== c) continue; const d = c - a * x0; /* f(x) = ax + d (x < x0) ; x² + b (x ≥ x0) continue ⇔ a x0 + d = x0² + b */ const y1 = x1 * x1 + b;
      return QP("On donne " + M("f(x) = \\begin{cases} ax" + tm(d, "", false) + " & \\text{si } x < " + x0 + " \\\\ x^2 + b & \\text{si } x \\ge " + x0 + " \\end{cases}") + ". On sait que " + M("f(" + x1 + ") = " + y1) + " et que le graphe de " + M("f") + " est continu. Détermine " + M("a") + " et " + M("b") + ". Réponds « a ; b ».", [a, b],
        M("f(" + x1 + ") = " + x1 * x1 + " + b = " + y1) + " (second morceau, " + M(x1 + " \\ge " + x0) + ") : " + M("b = " + b) + ". Continuité en " + M(x0) + " : " + M(par(x0) + "a" + tm(d, "", false) + " = " + par(x0) + "^2 + " + par(b)) + ", " + M("a = " + a) + ".",
        { ctx: "continuite-param2", guide: [GR(M("b") + " ?", b, M(b) + "."), GR(M("a") + " ?", a, M(a) + ".")], traps: [TP([b, a], "Réponds « a ; b »."), TP([-a, b], "Continuité : les deux morceaux donnent la même valeur en " + M(x0) + ".")] }); } return null; };
  const troisMorceaux = () => { const p = ri(-3, 0), q = p + ri(2, 4), a = nz(-3, 3), u = nz(-5, 5), v = nz(-4, 4);
    const f = (x) => (x < p ? a * x + u : x < q ? x * x + v : -x + u + v); const S = f(p - 1) + f(p) + f(q);
    return QN("On donne " + M("f(x) = \\begin{cases} " + lnT(a, u) + " & \\text{si } x < " + p + " \\\\ x^2" + tm(v, "", false) + " & \\text{si } " + p + " \\le x < " + q + " \\\\ " + lnT(-1, u + v) + " & \\text{si } x \\ge " + q + " \\end{cases}") + ". Calcule " + M("f(" + (p - 1) + ") + f(" + p + ") + f(" + q + ")") + ".", S,
      M("f(" + (p - 1) + ") = " + f(p - 1)) + " (1er morceau), " + M("f(" + p + ") = " + f(p)) + " (2e morceau, car " + M(p + " \\le " + p) + "), " + M("f(" + q + ") = " + f(q)) + " (3e morceau). Somme : " + M(S) + ".",
      { ctx: "trois-morceaux", guide: [GR(M("f(" + p + ")") + " ?", f(p), M(f(p)) + " (deuxième morceau).")], traps: [TR(f(p - 1) + (a * p + u) + f(q), "En " + M("x = " + p) + ", c'est le DEUXIÈME morceau (inégalité large)."), TR(f(p - 1) + f(p) + (q * q + v), "En " + M("x = " + q) + ", c'est le TROISIÈME morceau.")] }); };
  add("morceaux", 1, [old("morceaux", 1, ["image"]), old("morceaux", 1, ["lecture"]), old("morceaux", 1, ["tarif-taxi", "tarif-forfait", "tarif-velo", "tarif-parking"]), old("morceaux", 2, ["absmorceaux"])]);
  add("morceaux", 2, [old("morceaux", 3, ["fof"]), old("morceaux", 2, ["equation"]), old("morceaux", 2, ["tarifinv-forfait", "tarifinv-velo", "tarifinv-taxi", "tarifinv-parking"]), old("morceaux", 3, ["continuite"])]);
  add("morceaux", 3, [troisMorceaux, old("morceaux", 3, ["deux-affines"]), absDeux, contParam2]);
  T13.morceaux = [["Image d'une fonction par morceaux (lecture, f(f(x)), frontières)", ["image", "lecture", "fof", "trois-morceaux"]], ["Équations et tarifs (problème inverse)", ["tarif-taxi", "tarif-forfait", "tarif-velo", "tarif-parking", "equation", "tarifinv-forfait", "tarifinv-velo", "tarifinv-taxi", "tarifinv-parking", "deux-affines"]],
    ["Valeur absolue par morceaux, continuité", ["absmorceaux", "continuite", "abs-deux-morceaux", "continuite-param2"]]];
  C13L.morceaux = ["Image, lecture, tarif, |x − a| par morceaux", "f(f(x)), équation, tarif inverse, continuité", "Trois morceaux, deux affines, deux valeurs absolues, continuité à deux paramètres"];

  /* ---------- compo ---------- */
  const domaineSimple = () => { const a = pk([2, 3, 4, 5, 6]), k = pk([1, 2, 3, -2]);
    return QSet("Soit " + M("f(x) = " + fr(k, "x")) + " et " + M("g(x) = x^2 - " + a * a) + ". Quelles valeurs faut-il exclure du domaine de " + M("f \\circ g") + " ?", [a, -a],
      M("(f \\circ g)(x) = " + fr(k, "x^2 - " + a * a)) + " : il faut " + M("g(x) \\ne 0") + ", soit " + M("x \\ne " + -a) + " et " + M("x \\ne " + a) + ".", { ctx: "domaine-simple", guide: [GSet("Valeurs où " + M("g(x) = 0") + " ?", [a, -a], M("\\pm " + a) + ".")], traps: [TSt([0], "C'est la valeur interdite de " + M("f") + " ; pour " + M("f \\circ g") + ", c'est " + M("g(x)") + " qui ne doit pas valoir 0."), TSt([a * a], "Résous " + M("x^2 = " + a * a) + ".")] }); };
  const compoFracVal = () => { for (let t = 0; t < 30; t++) { const a = nz(-4, 4), b = nz(-6, 6), d = nz(-5, 5), c = pk([1, 2, -1]), x0 = nz(-3, 3), gx = x0 * x0 + c, den = gx + d; if (!den || a * gx + b === 0) continue; const v = (a * gx + b) / den; if (Number.isInteger(r6(v)) && Math.abs(v) < 2) continue;
      return QN("Soit " + M("f(x) = " + fr(lnT(a, b), lnT(1, d))) + " et " + M("g(x) = x^2" + tm(c, "", false)) + ". Calcule " + M("(f \\circ g)(" + x0 + ")") + " (fraction acceptée).", v,
        M("g(" + x0 + ") = " + gx) + ", puis " + M("f(" + gx + ") = " + fr(a * gx + b, den) + " = " + fT(v)) + ".", { ctx: "compo-frac-valeur", guide: [GR(M("g(" + x0 + ")") + " ?", gx, M(gx) + "."), GR(M("f(" + gx + ")") + " ?", v, M(fT(v)) + ".")], traps: [TR(((a * x0 + b) / (x0 + d)) ** 2 + c, "C'est " + M("g \\circ f") + " : on applique d'abord " + M("g") + ".")] }); } return null; };
  const compoEq = () => { const a = pk([2, 3, -2]), b = nz(-6, 6), r = pk([2, 3, 4, 5]), V = a * r * r + b;
    return QSet("Soit " + M("f(x) = " + lnT(a, b)) + " et " + M("g(x) = x^2") + ". Résous " + M("(f \\circ g)(x) = " + V) + ".", [r, -r],
      M("(f \\circ g)(x) = " + a + "x^2" + tm(b, "", false)) + " ; " + M(a + "x^2" + tm(b, "", false) + " = " + V) + ", " + M("x^2 = " + r * r) + ", " + M("x = " + -r) + " ou " + M("x = " + r) + ".",
      { ctx: "compo-equation", guide: [GX("Expression de " + M("(f \\circ g)(x)") + " ?", a + "*x^2" + (b < 0 ? " - " + -b : " + " + b), M(a + "x^2" + tm(b, "", false)) + ".")], traps: [TSt([r], M("x^2 = " + r * r) + " a deux solutions."), TSt([Math.sqrt(Math.abs((V - b) * a)) || 99], "C'est " + M("f \\circ g") + " : on applique d'abord " + M("g") + ".")] }); };
  const compoParam = () => { for (let t = 0; t < 30; t++) { const b = nz(-6, 6), c = pk([2, 3, -2, 4]), d = nz(-6, 6); /* f(x) = ax + b, g(x) = cx + d ; f∘g = g∘f ⇔ ad + b = cb + d */ const a = (c * b + d - b) / d; if (!Number.isInteger(r6(a)) || a === 0 || a === 1 || a === c) continue;
      return QN("Soit " + M("f(x) = ax" + tm(b, "", false)) + " et " + M("g(x) = " + lnT(c, d)) + ". Pour quelle valeur de " + M("a") + " a-t-on " + M("f \\circ g = g \\circ f") + " ?", a,
        M("(f \\circ g)(x) = a(" + lnT(c, d) + ")" + tm(b, "", false) + " = " + c + "ax + " + par(d) + "a" + tm(b, "", false)) + " ; " + M("(g \\circ f)(x) = " + c + "(ax" + tm(b, "", false) + ")" + tm(d, "", false) + " = " + c + "ax" + tm(c * b + d, "", false)) + ". On égale les constantes : " + M(par(d) + "a" + tm(b, "", false) + " = " + (c * b + d)) + ", " + M("a = " + a) + ".",
        { ctx: "compo-param", guide: [GR("Constante de " + M("(g \\circ f)(x)") + " ?", c * b + d, M(c * b + d) + ".")], traps: [TR(c, "Les coefficients de " + M("x") + " sont toujours égaux ; ce sont les constantes qui décident.")] }); } return null; };
  add("compo", 1, [old("compo", 1, ["v27-compo-tab"]), oldT("compo", 1, /Calcule/, "compo-valeur"), old("compo", 1, ["v27-compo-temp"]), old("compo", 1, ["v27-compo-expr"]), domaineSimple]);
  add("compo", 2, [old("compo", 2, ["compo-n3-0"]), old("compo", 2, ["v27-compo-ff"]), old("compo", 2, ["compo-n2-0"]), compoEq]);
  add("compo", 3, [old("compo", 3, ["domaine-racine"]), old("compo", 3, ["domaine-composee"]), old("compo", 3, ["homographique-affine"]), compoParam, compoFracVal]);
  T13.compo = [["Image par une composée (tableau, contexte, f∘f, homographique)", ["v27-compo-tab", "compo-valeur", "v27-compo-temp", "compo-n3-0", "v27-compo-ff", "compo-frac-valeur"]], ["Expression d'une composée (affine, carré, homographique ; paramètre)", ["v27-compo-expr", "compo-n2-0", "homographique-affine", "compo-param"]],
    ["Domaine d'une composée, équation", ["domaine-simple", "compo-equation", "domaine-racine", "domaine-composee"]]];
  C13L.compo = ["(f∘g)(a), tableau de valeurs, contexte, expression, valeur exclue", "Différence de composées, f∘f, expression, (f∘g)(x) = k", "Domaine avec racine, domaine de h∘f, homographique, f∘g = g∘f"];

  /* ---------- bijection ---------- */
  const injChoix = () => { const L = [["x^3", true], ["2x - 5", true], ["x^2", false], ["|x|", false], ["x^2 + 1", false], ["\\sqrt{x^2}", false]], good = pk(L.filter((x) => x[1])), bads = L.filter((x) => !x[1]).sort(() => R.rand() - 0.5).slice(0, 3), opts = [good].concat(bads).sort(() => R.rand() - 0.5);
    return choose("Laquelle de ces fonctions, définies sur " + M("\\mathbb{R}") + ", est injective (deux nombres différents ont toujours des images différentes) ?", opts.map((o) => [M("f(x) = " + o[0]), o[1], M(o[0]) + " prend la même valeur en " + M("x") + " et en " + M("-x") + " : par exemple en " + M("2") + " et " + M("-2") + "."]),
      M("f(x) = " + good[0]) + " est strictement croissante : elle ne prend jamais deux fois la même valeur.", { ctx: "injective-choix" }); };
  const imageIntervalle = (neg) => () => { for (let t = 0; t < 30; t++) { const h = ri(-3, 3), k = nz(-6, 6), p = h - ri(1, 3), q = h + ri(1, 4), s = neg ? -1 : 1, f = (x) => s * (x - h) ** 2 + k, vals = [f(p), f(q), k], m = Math.min(...vals), Mx = Math.max(...vals);
      const fx = (neg ? "-" : "") + (h ? "(x" + tm(-h, "", false) + ")^2" : "x^2") + tm(k, "", false);
      return QP("Soit " + M("f(x) = " + fx) + ", restreinte à " + M("[" + p + " \\,;\\, " + q + "]") + ". Son ensemble image est un intervalle " + M("[m \\,;\\, M]") + ". Réponds « m ; M ».", [m, Mx],
        "Le sommet " + M(pt("S", h, k)) + " est dans l'intervalle ; " + M("f(" + p + ") = " + f(p)) + ", " + M("f(" + q + ") = " + f(q)) + ". " + (neg ? "Maximum au sommet " : "Minimum au sommet ") + M(k) + " : image " + M("[" + m + " \\,;\\, " + Mx + "]") + ".",
        { ctx: neg ? "image-intervalle-neg" : "image-intervalle", guide: [GR(M("f(" + p + ")") + " ?", f(p), M(f(p)) + "."), GR(M("f(" + q + ")") + " ?", f(q), M(f(q)) + ".")], traps: [TP([Math.min(f(p), f(q)), Math.max(f(p), f(q))], "Le sommet est dans l'intervalle : " + (neg ? "le maximum" : "le minimum") + " est " + M(k) + ".")] }); } return null; };
  /* frac (niveau 3, E6.2) : sommet d'abscisse fractionnaire (b impair) */
  const restreindreNeg = (frac) => () => { const b = frac ? pk([-7, -5, -3, -1, 1, 3, 5, 7]) : 2 * nz(-5, 5), c = nz(-6, 6), h = b / 2, k = c + (b * b) / 4, side = pk(["droite", "gauche"]);
    return QP("La fonction " + M("f(x) = -x^2" + tm(b, "x", false) + tm(c, "", false)) + " est une bijection de " + (side === "droite" ? M("[a \\,;\\, +\\infty[") + ", avec " + M("a") + " le plus petit possible," : M("]-\\infty \\,;\\, a]") + ", avec " + M("a") + " le plus grand possible,") + " vers " + M("]-\\infty \\,;\\, b]") + ". Réponds « a ; b ».", [h, k],
      "Forme canonique : " + M("f(x) = -(x" + tm(-h, "", false) + ")^2" + tm(k, "", false)) + ", sommet " + M(pt("S", h, k)) + " (maximum). On garde une branche : " + M("a = " + fT(h)) + ", et les images forment " + M("]-\\infty \\,;\\, " + fT(k) + "]") + " : " + M("b = " + fT(k)) + ".",
      { ctx: "restreindre-neg", guide: [GR("Abscisse du sommet " + M(fr("-b", "2a")) + " ?", h, M(fT(h)) + "."), GR("Ordonnée du sommet ?", k, M(fT(k)) + ".")], traps: [TP([-h, k], "Sommet " + M("x = " + fr("-b", "2a")) + " avec " + M("a = -1") + " : attention au signe."), TP([h, c], "Le maximum est atteint au sommet, pas en " + M("x = 0") + ".")] }); };
  const preimageNeg = () => { const h = nz(-4, 4), k = nz(-3, 8), d = pk([2, 3, 4]), y = k - d * d, x = h - d;
    return QN("La fonction " + M("f(x) = -(x" + tm(-h, "", false) + ")^2" + tm(k, "", false)) + " est une bijection de " + M("]-\\infty \\,;\\, " + h + "]") + " vers " + M("]-\\infty \\,;\\, " + k + "]") + ". Quel nombre de " + M("]-\\infty \\,;\\, " + h + "]") + " a pour image " + M(y) + " ?", x,
      M("-(x" + tm(-h, "", false) + ")^2" + tm(k, "", false) + " = " + y) + ", " + M("(x" + tm(-h, "", false) + ")^2 = " + d * d) + ", " + M("x = " + h + " \\pm " + d) + " ; dans " + M("]-\\infty \\,;\\, " + h + "]") + " : " + M("x = " + x) + ".",
      { ctx: "preimage-neg", guide: [GR(M("(x" + tm(-h, "", false) + ")^2") + " = ?", d * d, M(d * d) + ".")], traps: [TR(h + d, "Cette solution n'est pas dans " + M("]-\\infty \\,;\\, " + h + "]") + ".")] }); };
  const restreindreNegFrac = () => { const q = restreindreNeg(true)(); return q && Object.assign(q, { ctx: "restreindre-frac" }); };
  add("bijection", 1, [old("bijection", 1, ["v27-bij-preimage"]), old("bijection", 1, ["v27-bij-gauche"]), oldT("bijection", 2, /plus petit possible/, "bij-canonique"), injChoix]);
  add("bijection", 2, [old("bijection", 2, ["v27-bij2-gauche"]), old("bijection", 2, ["v27-bij2-preimage"]), imageIntervalle(false), restreindreNeg(false)]);
  add("bijection", 3, [oldT("bijection", 3, /injectives/, "compter-injectives"), preimageNeg, imageIntervalle(true), restreindreNegFrac]);
  /* ctx distinct pour la forme à sommet fractionnaire */
  T13.bijection = [["Restreindre une parabole (A et B les plus grands possibles)", ["v27-bij-gauche", "bij-canonique", "v27-bij2-gauche", "restreindre-neg", "restreindre-frac"]], ["Préimage par une bijection restreinte", ["v27-bij-preimage", "v27-bij2-preimage", "preimage-neg"]],
    ["Injective, ensemble image", ["injective-choix", "image-intervalle", "image-intervalle-neg", "compter-injectives"]]];
  C13L.bijection = ["Branche gauche ou droite, préimage, fonction injective", "Forme développée, préimage, ensemble image, parabole tournée vers le bas", "Compter les injectives, préimage sur la branche gauche, image d'un intervalle"];

  /* ---------- decomp ---------- */
  const decOrdre = () => { const c = ri(2, 7), first = pk([0, 1]), opts = [["h(x) = \\sqrt{x + " + c + "}", true, "Ici, on ajoute " + M(c) + " APRÈS la racine : c'est " + M("g \\circ f") + "."], ["h(x) = \\sqrt{x} + " + c, false, "On applique d'abord " + M("g") + " (ajouter " + M(c) + "), puis " + M("f") + " (la racine)."]];
    if (first) opts.reverse();
    return choose("Soit " + M("f(x) = \\sqrt{x}") + " et " + M("g(x) = x + " + c) + ". Laquelle de ces fonctions est " + M("h = f \\circ g") + " ?", opts, M("(f \\circ g)(x) = f(g(x)) = \\sqrt{x + " + c + "}") + " : on applique " + M("g") + " d'abord.", { ctx: "dec-ordre" }); };
  const decTrois = () => { const c = nz(-5, 5), n = pk([2, 3, 4]);
    return QX("On écrit " + M("h(x) = (\\sqrt{x}" + tm(c, "", false) + ")^{" + n + "}") + " sous la forme " + M("h = f \\circ g \\circ k") + " avec " + M("k(x) = \\sqrt{x}") + " et " + M("f(x) = x^{" + n + "}") + ". Donne " + M("g(x)") + ".", lnS(1, c),
      "On part de " + M("x") + " : " + M("k") + " donne " + M("\\sqrt{x}") + ", " + M("g") + " ajoute " + M(c) + ", puis " + M("f") + " élève à la puissance " + M(n) + " : " + M("g(x) = " + lnT(1, c)) + ".", { ctx: "dec-trois", guide: [GX(M("g(x)") + " ?", lnS(1, c), M(lnT(1, c)) + ".")], traps: [TX("sqrt(x) + " + c, "C'est " + M("g \\circ k") + " ; " + M("g") + " seule ajoute " + M(c) + ".")] }); };
  const decFFrac = () => { const a = pk([2, 3, 4]), b = nz(-5, 5), k = pk([3, 5, 7]), c = nz(-4, 4);
    return QX("On écrit " + M("h(x) = " + fr(k, "(" + lnT(a, b) + ")^2") + tm(c, "", false)) + " sous la forme " + M("h(x) = f(g(x))") + " avec " + M("g(x) = " + lnT(a, b)) + ". Donne " + M("f(x)") + ".", k + "/x^2" + (c < 0 ? " - " + -c : " + " + c),
      "On remplace " + M(lnT(a, b)) + " par " + M("x") + " : " + M("f(x) = " + fr(k, "x^2") + tm(c, "", false)) + ".", { ctx: "dec-f-frac", guide: [GX(M("f(x)") + " ?", k + "/x^2" + (c < 0 ? " - " + -c : " + " + c), M(fr(k, "x^2") + tm(c, "", false)) + ".")], traps: [TX(k + "/x" + (c < 0 ? " - " + -c : " + " + c), "Le carré reste : " + M("f(x) = " + fr(k, "x^2") + "\\ldots") + ".")] }); };
  const decMax = () => { const h = nz(-4, 4), q = pk([1, 2, 3, 4]), k = q * pk([2, 3, 4, 5]), M0 = k / q;
    return QN("La fonction " + M("h(x) = " + fr(k, "(x" + tm(-h, "", false) + ")^2 + " + q)) + " s'écrit " + M("f(g(x))") + " avec " + M("g(x) = (x" + tm(-h, "", false) + ")^2 + " + q) + " et " + M("f(x) = " + fr(k, "x")) + ". Quel est le maximum de " + M("h") + " ?", M0,
      M("g(x) \\ge " + q) + " (minimum en " + M("x = " + h) + ") et " + M("f") + " est décroissante pour " + M("x > 0") + " : " + M("h") + " est maximale quand " + M("g") + " est minimale, " + M("h(" + h + ") = " + fr(k, q) + " = " + fT(M0)) + ".",
      { ctx: "dec-max", guide: [GR("Minimum de " + M("g") + " ?", q, M(q) + "."), GR("Maximum de " + M("h") + " ?", M0, M(fT(M0)) + ".")], traps: [TR(k, "Le dénominateur ne descend jamais sous " + M(q) + "."), TR(h, "C'est l'abscisse du maximum ; on demande la valeur.")] }); };
  add("decomp", 1, [oldT("decomp", 1, /avec \\\(f\(x\)/, "dec-g-puiss"), old("decomp", 1, ["v27-dec-f"]), decOrdre, old("decomp", 2, ["v27-dec2-rac"])]);
  add("decomp", 2, [old("decomp", 2, ["v27-dec2-f"]), oldT("decomp", 2, /avec \\\(f\(x\)/, "dec-g-puiss"), decTrois, decFFrac]);
  add("decomp", 3, [oldT("decomp", 3, /avec \\\(g\(x\)/, "dec-f-canon"), old("decomp", 3, ["v27-dec3-somme"]), old("decomp", 3, ["v27-dec3-g"]), decMax]);
  T13.decomp = [["Trouver la fonction intérieure g", ["dec-g-puiss", "v27-dec2-rac", "v27-dec3-g"]], ["Trouver la fonction extérieure f", ["v27-dec-f", "v27-dec2-f", "dec-f-frac", "dec-f-canon", "v27-dec3-somme"]],
    ["Ordre de composition, trois fonctions, extremum par décomposition", ["dec-ordre", "dec-trois", "dec-max"]]];
  C13L.decomp = ["Intérieur d'une puissance ou d'une racine, extérieur, ordre de composition", "Extérieur d'une fraction, intérieur, trois fonctions", "Forme canonique, somme, intérieur, maximum par décomposition"];

  Object.assign(C2C13, { cubeSimple, pointSym, recipAffFrac, racineVal, verifRecip, compoRecip, recipPoints, recipInter, sansAbs, absCarre, absSommeEq, absDeux, contParam2, troisMorceaux, domaineSimple, compoFracVal, compoEq, compoParam, injChoix, imageIntervalle, restreindreNeg, preimageNeg, restreindreNegFrac, decOrdre, decTrois, decFFrac, decMax });
  /* 11.12 après-midi (/contenu, grille N1–N3 en 2e) : chapitre 6. */
  { const G = globalThis.C2C13.grille13;
    G("recip", { 1: ["1:recip-n3-0", "1:recip-valeur", "1:point-symetrique", "1:cube-simple"], 2: ["1:recip-intersection", "2:racine-valeur", "2:recip-n2-0", "2:recip-affine-frac", "2:verif-recip"], 3: ["3:racine", "3:recip-points", "3:parabole-restreinte", "3:sommet-restreint", "3:compo-recip", "3:cube"] });
    G("bijection", { 1: ["1:v27-bij-gauche", "1:injective-choix", "1:v27-bij-preimage", "1:bij-canonique"], 2: ["2:restreindre-neg", "2:image-intervalle", "2:v27-bij2-gauche", "2:v27-bij2-preimage"], 3: ["3:restreindre-frac", "3:image-intervalle-neg", "3:preimage-neg", "3:compter-injectives"] }); }
  __reg(Object.keys(L13).filter((k) => !__L0.has(k)), Object.keys(T13).filter((k) => !__T0.has(k)));
})();
// @chapitre sinlaw triaire — Chapitre 8. Trigonométrie du triangle quelconque (2.GE.01–02
(function () {
  if (typeof C2C13 === "undefined") return;
  const { r6, fT, fS, QN, QX, QSet, QP, QS, GR, GX, GSet, GP, TX, pk, ri, nz, TR, TP, g2, pt, par, tm, lin, red, exS, cerT, devT, TRIP, choose, L13, T13, C13L, C13, add, pool, old, oldT, perimetre, nature, distParam, TSt, gravite, interAxes, deuxPoints, vectDirCart, perpCart, concours, cr, equationC, posPoint, interAxeX, centreDev, paramC, posDroite, interDev, troisPoints, tangentAxe, interRed, interFrac, mediane, paraParam, triInt, orthocentre, circCentre, tanPtsHoriz, REPS, centreAxe, tanEquation, tanOblique, deuxAxes, pmul, prod, padd, ptrim, pval, pT, pS, pdiv, xm, plusP, xmS, DIVS, racineTest, divX2, quotReste, divDeg2Reste, restePuiss, resteDeux, horner2x, zerosT, evidenceZeros, produitNul, bicSimple, factComplet, deg4Rat, tricarree, factDeg4, comportement, signeIntervalle, zerosPointVal, deuxConditions, boite, OPS, OPT, NEG, ssT, evidence2, diffCarres, produit4, QF, fr, lnT, lnS, produitSimple, sommeMemeDen, quotientFrac, sommeDeux, xKsurX, memeDen, deg2Simple, etrangere, SS, GSSv, TSv, comparerSimple, domaineRacine, quotientTrinomes, hom, zeroHomog, den0, formeRedK, axesHomog, centreHomog, formeRed, ahParam, interDroiteH, paramAsym, formeAsym, paramInterdite, sommeTrinome, quotientFractions, paramAucune, etageInverse, etageProduit, continue1, etageQuotient, continue2, etageDouble, continue3, PR, vidange, allerRetour, melange, courant, concentration2, moyInverse, travailEcart, prixUnitaire, tempsGagne, imageInterdite, pointFixe, recipGeneral, QR, pw, puissNeg, coefPuiss, lectureFn, baseFraction, comparerExp, deuxBases, sommePuiss, changeVar, tauxDeuxAns, demiVieInv, demiSeuil, demiVieCalc, chf, comparerPlac, puissSimple, racineVersPuiss, xPuiss, produitRacines2, puissFracBase, calculMixte, quotientRacines4, lg, logFraction, logRacine, propSimple, eqDef, logBaseInv, exprimer, eqLogSimple, eqLog, eqExpLog, calcLog2, inverseLog, exacteInv, baseRacine, produitChaine, calcBaseFrac, equationBase, sommeBases, exacteComp, cubeSimple, pointSym, recipAffFrac, racineVal, verifRecip, compoRecip, recipPoints, recipInter, sansAbs, absCarre, absSommeEq, absDeux, contParam2, troisMorceaux, domaineSimple, compoFracVal, compoEq, compoParam, injChoix, imageIntervalle, restreindreNeg, preimageNeg, restreindreNegFrac, decOrdre, decTrois, decFFrac, decMax, __reg } = C2C13;
  const __L0 = new Set(Object.keys(L13)), __T0 = new Set(Object.keys(T13));
  /* =================== Chapitre 8. Trigonométrie du triangle quelconque (2.GE.01–02 ; étalons E8.1–E8.3) =================== */
  const DG = Math.PI / 180, sn = (a) => Math.sin(a * DG), cs = (a) => Math.cos(a * DG), dg = (v) => nb(v) + "°";
  /* ---------- sinlaw ---------- */
  const cosExact = () => { const [a, b, c] = pk([[5, 8, 7], [3, 8, 7], [8, 15, 13], [5, 3, 7], [16, 10, 14], [6, 10, 14]]), g = a * a + b * b - c * c === a * b ? 60 : 120;
    return QN("Dans le triangle " + M("ABC") + ", " + M("a = " + a) + ", " + M("b = " + b) + " et l'angle compris " + M("\\gamma = " + g + "°") + ". Calcule " + M("c") + " (valeur exacte).", c,
      "Théorème du cosinus : " + M("c^2 = " + a + "^2 + " + b + "^2 - 2 \\cdot " + a + " \\cdot " + b + " \\cdot \\cos " + g + "° = " + (a * a + b * b) + (g === 60 ? " - " + a * b : " + " + a * b) + " = " + c * c) + ", " + M("c = " + c) + ".",
      { ctx: "cosinus-exact", guide: [GR(M("c^2") + " ?", c * c, M(c * c) + ".")], traps: [TR(Math.sqrt(a * a + b * b), "Pythagore ne vaut que pour un angle droit : il manque " + M("-2ab\\cos\\gamma") + "."), TR(c * c, "C'est " + M("c^2") + ".")] }); };
  const angleExact = () => { const [a, b, c, g] = pk([[5, 8, 7, 60], [3, 8, 7, 60], [8, 15, 13, 60], [3, 5, 7, 120], [5, 16, 19, 120]]); /* γ opposé à c */ const C = (a * a + b * b - c * c) / (2 * a * b);
    return QN("Un triangle a pour côtés " + M("a = " + a) + ", " + M("b = " + b) + " et " + M("c = " + c) + ". Calcule l'angle " + M("\\gamma") + " opposé à " + M("c") + " (en degrés, valeur exacte).", g,
      M("\\cos\\gamma = " + fr("a^2 + b^2 - c^2", "2ab") + " = " + fr(a * a + b * b - c * c, 2 * a * b) + " = " + fT(C)) + ", donc " + M("\\gamma = " + g + "°") + ".",
      { ctx: "angle-exact", guide: [GR(M("\\cos\\gamma") + " ?", C, M(fT(C)) + ".")], traps: [TR(180 - g, "Le signe de " + M("\\cos\\gamma") + " décide : " + (C > 0 ? "positif, angle aigu." : "négatif, angle obtus."))] }); };
  const ambigu = () => { for (let t = 0; t < 40; t++) { const al = pk([30, 35, 40, 42, 45, 50]), a = ri(5, 9), b = a + ri(1, 4); const s = (b * sn(al)) / a; if (s >= 0.97) continue; const b1 = Math.asin(s) / DG, b2 = 180 - b1; if (al + b2 >= 179) continue;
      return QR("Dans le triangle " + M("ABC") + ", " + M("a = " + a) + ", " + M("b = " + b) + " et " + M("\\alpha = " + al + "°") + ". Deux triangles conviennent (cas ambigu). Donne la plus grande valeur possible de " + M("\\beta") + " (au dixième de degré).", b2, 0.1,
        "Théorème du sinus : " + M("\\sin\\beta = " + fr(b + " \\sin " + al + "°", a) + " \\approx " + nb(Math.round(s * 1000) / 1000)) + " ; " + M("\\beta \\approx " + dg(Math.round(b1 * 10) / 10)) + " ou " + M("\\beta \\approx 180° - " + dg(Math.round(b1 * 10) / 10) + " = " + dg(Math.round(b2 * 10) / 10)) + " (possible, car " + M(al + "° + " + dg(Math.round(b2 * 10) / 10) + " < 180°") + ").",
        { ctx: "ambigu", guide: [GR("Valeur aiguë de " + M("\\beta") + " (au dixième) ?", b1, M(dg(Math.round(b1 * 10) / 10)) + ".", 0.1)], traps: [TR(b1, "C'est la solution aiguë ; l'angle obtus " + M("180° - \\beta") + " convient aussi.")] }); } return null; };
  const angleObtus = () => { for (let t = 0; t < 30; t++) { const a = ri(4, 9), b = ri(4, 9), c = ri(Math.max(a, b) + 2, a + b - 1); const C = (a * a + b * b - c * c) / (2 * a * b); if (C >= -0.05) continue; const g = Math.acos(C) / DG;
      return QR("Un triangle a pour côtés " + M("a = " + a) + " cm, " + M("b = " + b) + " cm et " + M("c = " + c) + " cm. Calcule son plus grand angle " + M("\\gamma") + " (au dixième de degré).", g, 0.1,
        "Le plus grand angle est opposé au plus grand côté " + M("c") + " : " + M("\\cos\\gamma = " + fr(a * a + b * b - c * c, 2 * a * b) + " \\approx " + nb(Math.round(C * 1000) / 1000)) + " (négatif : angle obtus), " + M("\\gamma \\approx " + dg(Math.round(g * 10) / 10)) + ".",
        { ctx: "angle-obtus", guide: [GR(M("\\cos\\gamma") + " (au millième) ?", C, M(nb(Math.round(C * 1000) / 1000)) + ".", 0.001)], traps: [TR(180 - g, M("\\cos\\gamma < 0") + " : l'angle est obtus."), TR(Math.acos(Math.abs(C)) / DG, "Garde le signe moins de " + M("\\cos\\gamma") + ".")] }); } return null; };
  const deuxVisees = () => { const d = pk([50, 80, 100, 120, 150]), al = pk([25, 28, 30, 32, 35]), be = al + pk([10, 15, 20, 25]); const h = (d * sn(al) * sn(be)) / sn(be - al);
    return QR("Pour mesurer la hauteur d'une tour, on vise son sommet depuis un point " + M("A") + " (angle d'élévation " + M(al + "°") + "), puis on avance de " + M(d) + " m vers la tour jusqu'en " + M("B") + " (angle d'élévation " + M(be + "°") + "). Quelle est la hauteur de la tour (en m, au dixième) ?", h, 0.1,
      "Dans le triangle " + M("ABS") + " (" + M("S") + " désigne le sommet de la tour), l'angle en " + M("S") + " vaut " + M(be + "° - " + al + "° = " + (be - al) + "°") + ". Sinus : " + M("BS = " + fr(d + " \\sin " + al + "°", "\\sin " + (be - al) + "°") + " \\approx " + nb(Math.round((d * sn(al)) / sn(be - al) * 10) / 10)) + " m ; hauteur " + M("BS \\sin " + be + "° \\approx " + nb(Math.round(h * 10) / 10)) + " m.",
      { ctx: "deux-visees", guide: [GR("Angle au sommet du triangle " + M("ABS") + " (en degrés) ?", be - al, M(be - al) + "°."), GR(M("BS") + " (au dixième) ?", (d * sn(al)) / sn(be - al), M(nb(Math.round((d * sn(al)) / sn(be - al) * 10) / 10)) + " m.", 0.1)], traps: [TR(d * Math.tan(al * DG), "On ne connaît pas la distance de " + M("A") + " au pied de la tour : passe par le triangle " + M("ABS") + ".")] }); };
  const medianeCos = () => { for (let t = 0; t < 30; t++) { const a = ri(5, 12), b = ri(5, 12), c = ri(Math.abs(a - b) + 2, a + b - 2); const m = Math.sqrt((2 * a * a + 2 * b * b - c * c) / 4);
      return QR("Dans le triangle " + M("ABC") + ", " + M("a = BC = " + a) + ", " + M("b = AC = " + b) + " et " + M("c = AB = " + c) + ". Calcule la longueur de la médiane issue de " + M("C") + " (au centième).", m, 0.01,
        "Angle " + M("\\alpha") + " par le cosinus : " + M("\\cos\\alpha = " + fr(b * b + c * c - a * a, 2 * b * c)) + " ; dans le triangle " + M("AMC") + " (" + M("M") + " milieu de " + M("[AB]") + ", " + M("AM = " + nb(c / 2)) + ") : " + M("CM^2 = " + b * b + " + " + nb((c * c) / 4) + " - 2 \\cdot " + b + " \\cdot " + nb(c / 2) + " \\cos\\alpha") + ", " + M("CM \\approx " + nb(Math.round(m * 100) / 100)) + ".",
        { ctx: "mediane-cos", guide: [GR(M("\\cos\\alpha") + " (au millième) ?", (b * b + c * c - a * a) / (2 * b * c), M(nb(Math.round(((b * b + c * c - a * a) / (2 * b * c)) * 1000) / 1000)) + ".", 0.001)], traps: [TR((a + b) / 2, "La médiane n'est pas la moyenne des deux côtés.")] }); } return null; };
  add("sinlaw", 1, [old("sinlaw", 1, ["sinus-cote"]), old("sinlaw", 1, ["sinus-angle"]), old("sinlaw", 1, ["troisieme-angle", "v27-sin-ballon"]), cosExact, angleExact]);
  add("sinlaw", 2, [ambigu, old("sinlaw", 2, ["cosinus-cote"]), old("sinlaw", 2, ["bateaux", "sentiers", "parallelogramme"]), old("sinlaw", 2, ["erreur"]), angleObtus]);
  add("sinlaw", 3, [old("sinlaw", 3, ["cosinus-angle"]), old("sinlaw", 3, ["cosinus-puis-sinus"]), old("sinlaw", 3, ["resolution"]), old("sinlaw", 3, ["bouee"]), deuxVisees, medianeCos]);
  T13.sinlaw = [["Théorème du sinus (côté, angle, cas ambigu, distance inaccessible)", ["sinus-cote", "sinus-angle", "troisieme-angle", "v27-sin-ballon", "ambigu", "bouee", "deux-visees"]], ["Théorème du cosinus : un côté", ["cosinus-exact", "cosinus-cote", "bateaux", "sentiers", "parallelogramme", "erreur", "mediane-cos"]],
    ["Théorème du cosinus : un angle, résolution complète", ["angle-exact", "angle-obtus", "cosinus-angle", "cosinus-puis-sinus", "resolution"]]];
  C13L.sinlaw = ["Sinus : côté, angle ; cosinus : côté, angle exacts", "Cas ambigu, cosinus, distances, erreur, angle obtus", "Angle par le cosinus, cosinus puis sinus, résolution, deux visées, médiane"];

  /* ---------- triaire ---------- */
  const coteAire = () => { const [g, sg] = pk([[30, 0.5], [150, 0.5], [90, 1]]), a = pk([6, 8, 10, 12]), b = pk([5, 7, 9, 11, 14]), A = 0.5 * a * b * sg;
    return QN("Un triangle a une aire de " + M(nb(A)) + " cm². Deux de ses côtés forment un angle de " + M(g + "°") + " ; l'un mesure " + M(a) + " cm. Combien mesure l'autre (en cm) ?", b,
      M(nb(A) + " = " + fr(1, 2) + " \\cdot " + a + " \\cdot b \\cdot \\sin " + g + "°") + " avec " + M("\\sin " + g + "° = " + (sg === 1 ? "1" : fr(1, 2))) + " : " + M("b = " + b) + " cm.", { ctx: "cote-depuis-aire", guide: [GR(M("\\sin " + g + "°") + " ?", sg, M(sg === 1 ? "1" : fr(1, 2)) + ".")], traps: [TR((2 * A) / a, "N'oublie pas le facteur " + M("\\sin " + g + "°") + ".")] }); };
  const aireIsocele = () => { const l = pk([6, 8, 10, 12]), g = pk([40, 50, 70, 80, 100]), A = 0.5 * l * l * sn(g);
    return QR("Un triangle isocèle a deux côtés égaux de " + M(l) + " cm qui forment un angle de " + M(g + "°") + ". Calcule son aire (en cm², au centième).", A, 0.01, M("\\mathcal{A} = " + fr(1, 2) + " \\cdot " + l + "^2 \\cdot \\sin " + g + "° \\approx " + nb(Math.round(A * 100) / 100)) + " cm².",
      { ctx: "aire-isocele", fig: FIG.anyTriangle(["a = " + l, "b = " + l, "", "γ = " + g + "°", "C"]) /* 12.12 : figure (triaire N1 sans figure), comme « exact » et « calculatrice » */, guide: [GR("Aire (au centième) ?", A, M(nb(Math.round(A * 100) / 100)) + ".", 0.01)], traps: [TR(l * l * sn(g), "Ne pas oublier le " + M(fr(1, 2)) + "."), TR(0.5 * l * l * Math.sin(g), "Calculatrice en degrés !")] }); };
  const losange = () => { const a = pk([5, 6, 8, 10]), g = pk([40, 50, 60, 70, 110]), A = a * a * sn(g);
    return QR("Un losange a des côtés de " + M(a) + " cm et un angle de " + M(g + "°") + ". Calcule son aire (en cm², au centième).", A, 0.01, "Deux triangles égaux : " + M("\\mathcal{A} = 2 \\cdot " + fr(1, 2) + " \\cdot " + a + "^2 \\cdot \\sin " + g + "° \\approx " + nb(Math.round(A * 100) / 100)) + " cm².",
      { ctx: "losange", guide: [GR("Aire d'un des deux triangles (au centième) ?", A / 2, M(nb(Math.round((A / 2) * 100) / 100)) + ".", 0.01)], traps: [TR(A / 2, "Le losange contient DEUX triangles.")] }); };
  const aireTroisCotes = () => { for (let t = 0; t < 30; t++) { const a = ri(5, 12), b = ri(5, 12), c = ri(Math.abs(a - b) + 2, a + b - 2); const C = (a * a + b * b - c * c) / (2 * a * b), A = 0.5 * a * b * Math.sqrt(1 - C * C);
      return QR("Un triangle a des côtés de " + M(a) + " cm, " + M(b) + " cm et " + M(c) + " cm. Calcule son aire (en cm², au centième).", A, 0.01,
        "Angle " + M("\\gamma") + " (opposé à " + M(c) + ") par le cosinus : " + M("\\cos\\gamma = " + fr(a * a + b * b - c * c, 2 * a * b)) + ", " + M("\\gamma \\approx " + dg(Math.round((Math.acos(C) / DG) * 10) / 10)) + " ; puis " + M("\\mathcal{A} = " + fr(1, 2) + " \\cdot " + a + " \\cdot " + b + " \\cdot \\sin\\gamma \\approx " + nb(Math.round(A * 100) / 100)) + " cm².",
        { ctx: "aire-trois-cotes", guide: [GR(M("\\gamma") + " (au dixième de degré) ?", Math.acos(C) / DG, M(dg(Math.round((Math.acos(C) / DG) * 10) / 10)) + ".", 0.1)], traps: [TR((a * b) / 2, "Ce serait l'aire d'un triangle rectangle : multiplie par " + M("\\sin\\gamma") + ".")] }); } return null; };
  add("triaire", 1, [old("triaire", 1, ["exact"]), old("triaire", 1, ["calculatrice"]), old("triaire", 1, ["parallelogramme"]), coteAire, aireIsocele]);
  add("triaire", 2, [old("triaire", 2, ["terrain"]), old("triaire", 2, ["equilateral"]), old("triaire", 2, ["angle-depuis-aire"]), losange]);
  add("triaire", 3, [old("triaire", 3, ["hexagone"]), old("triaire", 3, ["randonneurs"]), old("triaire", 3, ["hauteur"]), aireTroisCotes]);
  T13.triaire = [["Aire ½ab sin γ (exacte ou à la calculatrice)", ["exact", "calculatrice", "aire-isocele", "terrain", "aire-trois-cotes"]], ["Figures (parallélogramme, losange, triangle équilatéral, hexagone)", ["parallelogramme", "losange", "equilateral", "hexagone"]],
    ["Problème inverse ou combiné (côté, angle, hauteur, distance)", ["cote-depuis-aire", "angle-depuis-aire", "randonneurs", "hauteur"]]];
  C13L.triaire = ["½ab sin γ exact ou calculé, parallélogramme, côté depuis l'aire", "Terrain, triangle équilatéral, angle depuis l'aire, losange", "Hexagone, randonneurs, hauteur, aire par trois côtés"];

  Object.assign(C2C13, { DG, sn, cs, dg, cosExact, angleExact, ambigu, angleObtus, deuxVisees, medianeCos, coteAire, aireIsocele, losange, aireTroisCotes });
  /* 11.12 après-midi (/contenu, grille N1–N3 en 2e) : chapitre 8 (géométrie : N1 tout sur la figure, N3 sans figure). */
  { const G = globalThis.C2C13.grille13;
    G("sinlaw", { 1: ["1:sinus-cote", "1:sinus-angle", "2:cosinus-cote", "1:troisieme-angle"], 2: ["1:cosinus-exact", "1:angle-exact", "1:v27-sin-ballon", "2:angle-obtus", "2:erreur", "2:bateaux", "2:ambigu", "2:parallelogramme", "2:sentiers", "3:cosinus-angle"], 3: ["3:resolution", "3:cosinus-puis-sinus", "3:deux-visees", "3:bouee", "3:mediane-cos"] }, true);
    G("triaire", { 1: ["1:calculatrice", "1:exact", "1:aire-isocele", "1:parallelogramme"], 2: ["1:cote-depuis-aire", "2:angle-depuis-aire", "2:equilateral", "2:losange", "2:terrain"], 3: ["3:randonneurs", "3:aire-trois-cotes", "3:hauteur", "3:hexagone"] }, true); }
  __reg(Object.keys(L13).filter((k) => !__L0.has(k)), Object.keys(T13).filter((k) => !__T0.has(k)));
})();
// @chapitre trigassoc trigcercle trigeq trigeq2 trigfn — Chapitre 9. Fonctions trigonométriques (2.FO.07–09, 2.FO.12b
(function () {
  if (typeof C2C13 === "undefined") return;
  const { r6, fT, fS, QN, QX, QSet, QP, QS, GR, GX, GSet, GP, TX, pk, ri, nz, TR, TP, g2, pt, par, tm, lin, red, exS, cerT, devT, TRIP, choose, L13, T13, C13L, C13, add, pool, old, oldT, perimetre, nature, distParam, TSt, gravite, interAxes, deuxPoints, vectDirCart, perpCart, concours, cr, equationC, posPoint, interAxeX, centreDev, paramC, posDroite, interDev, troisPoints, tangentAxe, interRed, interFrac, mediane, paraParam, triInt, orthocentre, circCentre, tanPtsHoriz, REPS, centreAxe, tanEquation, tanOblique, deuxAxes, pmul, prod, padd, ptrim, pval, pT, pS, pdiv, xm, plusP, xmS, DIVS, racineTest, divX2, quotReste, divDeg2Reste, restePuiss, resteDeux, horner2x, zerosT, evidenceZeros, produitNul, bicSimple, factComplet, deg4Rat, tricarree, factDeg4, comportement, signeIntervalle, zerosPointVal, deuxConditions, boite, OPS, OPT, NEG, ssT, evidence2, diffCarres, produit4, QF, fr, lnT, lnS, produitSimple, sommeMemeDen, quotientFrac, sommeDeux, xKsurX, memeDen, deg2Simple, etrangere, SS, GSSv, TSv, comparerSimple, domaineRacine, quotientTrinomes, hom, zeroHomog, den0, formeRedK, axesHomog, centreHomog, formeRed, ahParam, interDroiteH, paramAsym, formeAsym, paramInterdite, sommeTrinome, quotientFractions, paramAucune, etageInverse, etageProduit, continue1, etageQuotient, continue2, etageDouble, continue3, PR, vidange, allerRetour, melange, courant, concentration2, moyInverse, travailEcart, prixUnitaire, tempsGagne, imageInterdite, pointFixe, recipGeneral, QR, pw, puissNeg, coefPuiss, lectureFn, baseFraction, comparerExp, deuxBases, sommePuiss, changeVar, tauxDeuxAns, demiVieInv, demiSeuil, demiVieCalc, chf, comparerPlac, puissSimple, racineVersPuiss, xPuiss, produitRacines2, puissFracBase, calculMixte, quotientRacines4, lg, logFraction, logRacine, propSimple, eqDef, logBaseInv, exprimer, eqLogSimple, eqLog, eqExpLog, calcLog2, inverseLog, exacteInv, baseRacine, produitChaine, calcBaseFrac, equationBase, sommeBases, exacteComp, cubeSimple, pointSym, recipAffFrac, racineVal, verifRecip, compoRecip, recipPoints, recipInter, sansAbs, absCarre, absSommeEq, absDeux, contParam2, troisMorceaux, domaineSimple, compoFracVal, compoEq, compoParam, injChoix, imageIntervalle, restreindreNeg, preimageNeg, restreindreNegFrac, decOrdre, decTrois, decFFrac, decMax, DG, sn, cs, dg, cosExact, angleExact, ambigu, angleObtus, deuxVisees, medianeCos, coteAire, aireIsocele, losange, aireTroisCotes, __reg } = C2C13;
  const __L0 = new Set(Object.keys(L13)), __T0 = new Set(Object.keys(T13));
  /* =================== Chapitre 9. Fonctions trigonométriques (2.FO.07–09, 2.FO.12b ; étalons E9.1–E9.3) =================== */
  /* ---------- trigfn ---------- */
  const amplitudeNeg = () => { const a = pk([2, 3, 4, 5]), b = pk([2, 3]), d = nz(-4, 4), f = pk(["sin", "cos"]);
    return QN("Quelle est la valeur maximale de " + M("f(x) = -" + a + "\\" + f + "(" + b + "x)" + tm(d, "", false)) + " ?", a + d,
      M("\\" + f + "(" + b + "x)") + " varie entre " + M("-1") + " et " + M("1") + " ; " + M("-" + a + "\\" + f + "(" + b + "x)") + " entre " + M(-a) + " et " + M(a) + " : maximum " + M(a + tm(d, "", false) + " = " + (a + d)) + ".",
      { ctx: "amplitude-neg", guide: [GR("Amplitude ?", a, M(a) + ".")], traps: [TR(d - a, "Le signe « − » échange maximum et minimum, mais l'amplitude reste " + M(a) + "."), TR(-a + d + 2 * a, "Maximum = d + amplitude.")] }); };
  const zeroRad = () => { const [c, k] = pk([[3, 2], [6, 2], [4, 2], [3, 3], [6, 3], [2, 3]]), sh = Math.PI / c, x0 = sh / k; /* sin(kx − π/c) = 0 ⇒ kx = π/c */
    const n = 1, den = c * k;
    return QN("Quel est le plus petit zéro strictement positif de " + M("f(x) = \\sin\\left(" + k + "x - " + fr("\\pi", c) + "\\right)") + " (x en radians) ? (valeur exacte, avec " + M("\\pi") + ")", x0,
      M("\\sin u = 0") + " pour " + M("u = m\\pi") + " ; " + M(k + "x - " + fr("\\pi", c) + " = 0") + " donne " + M("x = " + fr("\\pi", den)) + " (plus petit positif).", { ctx: "zero-rad", canon: "π/" + den, guide: [GR("Valeur de " + M(k + "x") + " (avec π) ?", sh, M(fr("\\pi", c)) + ".")], traps: [TR(sh, "Divise encore par " + M(k) + "."), TR(-sh / k, "Erreur de signe en isolant " + M("x") + " : le terme " + M("-" + fr("\\pi", c)) + " passe de l'autre côté avec un « + ».") /* 14.12 (lecteur critique 13 ch8) : −π/(ck) n'est (en général) pas un zéro */] }); };
  const periodeParam = () => { const [b, P, Pt] = pk([[0.5, 4 * Math.PI, "4\\pi"], [0.25, 8 * Math.PI, "8\\pi"], [3, (2 * Math.PI) / 3, fr("2\\pi", 3)], [4, Math.PI / 2, fr("\\pi", 2)], [1 / 3, 6 * Math.PI, "6\\pi"]]), a = pk([2, 3, -2]);
    return QN("Pour quelle valeur de " + M("b > 0") + " la fonction " + M("f(x) = " + a + "\\sin(bx)") + " (x en radians) a-t-elle pour période " + M(Pt) + " ? (fraction acceptée)", b,
      "La période de " + M("\\sin(bx)") + " est " + M(fr("2\\pi", "b")) + " : " + M(fr("2\\pi", "b") + " = " + Pt) + ", " + M("b = " + fT(b)) + ".", { ctx: "periode-param", guide: [GR(M("b") + " ?", b, M(fT(b)) + ".")], traps: [TR(1 / b, M("b = " + fr("2\\pi", "\\text{période}")) + ", pas l'inverse."), TR(Math.abs(a), "L'amplitude ne change pas la période.")] }); };
  add("trigfn", 1, [old("trigfn", 1, ["amplitude"]), old("trigfn", 1, ["extremum"]), old("trigfn", 1, ["position-min", "position-max"]), old("trigfn", 2, ["periode-deg"])]);
  add("trigfn", 2, [old("trigfn", 2, ["periode-rad"]), old("trigfn", 2, ["image"]), amplitudeNeg, zeroRad]);
  add("trigfn", 3, [old("trigfn", 3, ["max-min-d", "max-min-a"]), old("trigfn", 3, ["zeros"]), old("trigfn", 3, ["min-cos", "max-sin"]), periodeParam]);
  T13.trigfn = [["Amplitude, extremums, axe d'équilibre", ["amplitude", "extremum", "amplitude-neg", "max-min-d", "max-min-a"]], ["Période (degrés, radians)", ["periode-deg", "periode-rad", "periode-param"]],
    ["Position des extremums, zéros, image", ["position-min", "position-max", "image", "zero-rad", "zeros", "min-cos", "max-sin"]]];
  C13L.trigfn = ["Amplitude, extremum, position du maximum, période en degrés", "Période en radians, image, maximum avec a < 0, zéro en radians", "a et d par max et min, nombre de zéros, premier extremum, b par la période"];

  /* ---------- trigcercle ---------- */
  const EX = { 30: [["\\frac{\\sqrt{3}}{2}", Math.sqrt(3) / 2], ["\\frac{1}{2}", 0.5]], 45: [["\\frac{\\sqrt{2}}{2}", Math.SQRT1_2], ["\\frac{\\sqrt{2}}{2}", Math.SQRT1_2]], 60: [["\\frac{1}{2}", 0.5], ["\\frac{\\sqrt{3}}{2}", Math.sqrt(3) / 2]] };
  const exactSimple = () => { const a = pk([30, 60]), f = pk(["cos", "sin"]), v = f === "cos" ? Math.cos(a * DG) : Math.sin(a * DG);
    return QN("Donne la valeur exacte de " + M("\\" + f + " " + a + "°") + ".", v, M("\\" + f + " " + a + "° = " + (Math.abs(v - 0.5) < 1e-9 ? fr(1, 2) : fr("\\sqrt{3}", 2))) + " (triangle équilatéral coupé en deux).", { ctx: "exact-simple", canon: Math.abs(v - 0.5) < 1e-9 ? "1/2" : "√3/2", guide: [GR("Valeur ?", v, M(Math.abs(v - 0.5) < 1e-9 ? fr(1, 2) : fr("\\sqrt{3}", 2)) + ".")], traps: [TR(Math.abs(v - 0.5) < 1e-9 ? Math.sqrt(3) / 2 : 0.5, "Sinus et cosinus de " + M("30°") + " et " + M("60°") + " sont échangés.")] }); };
  const coordAxe = () => { const a = pk([90, 180, 270, 360, -90]), P = [Math.round(Math.cos(a * DG)), Math.round(Math.sin(a * DG))];
    return QP("Donne les coordonnées du point du cercle trigonométrique associé à l'angle " + M(a + "°") + ". Réponds « x ; y ».", P, "Le point est " + M("(\\cos(" + a + "°) \\,;\\, \\sin(" + a + "°)) = (" + P[0] + " \\,;\\, " + P[1] + ")") + " : sur un axe, à une distance 1 de l'origine.",
      { ctx: "coord-axe", guide: [GR(M("\\cos " + a + "°") + " ?", P[0], M(P[0]) + ".")], traps: [TP([P[1], P[0]], "x = cos, y = sin.")] }); };
  const arc = () => { const r = pk([3, 4, 5, 6, 8, 10]), [tT, tv] = pk([[fr("\\pi", 3), Math.PI / 3], [fr("2\\pi", 3), (2 * Math.PI) / 3], [fr("3\\pi", 4), (3 * Math.PI) / 4], [fr("5\\pi", 6), (5 * Math.PI) / 6], ["1{,}5", 1.5], ["2", 2]]), L = r * tv;
    return QR("Calcule la longueur d'un arc de cercle de rayon " + M(r) + " cm et d'angle au centre " + M(tT) + " rad (en cm, au centième).", L, 0.01, "En radians, " + M("L = r\\theta = " + r + " \\cdot " + tT + " \\approx " + nb(Math.round(L * 100) / 100)) + " cm.",
      { ctx: "arc", guide: [GR("Longueur (au centième) ?", L, M(nb(Math.round(L * 100) / 100)) + ".", 0.01)], traps: [TR((L * Math.PI) / 180, "L'angle est déjà en radians : " + M("L = r\\theta") + ".")] }); };
  const radTours = () => { const [n, d] = pk([[17, 6], [13, 4], [11, 3], [19, 6], [9, 4], [-5, 6], [-7, 4]]), v = ((((n / d) % 2) + 2) % 2), num = Math.round(v * d);
    return QN("Quel angle de " + M("[0 \\,;\\, 2\\pi[") + " a le même point sur le cercle trigonométrique que " + M(fr((n < 0 ? "-" : "") + Math.abs(n) + "\\pi", d)) + " ? (valeur exacte, avec " + M("\\pi") + ")", v * Math.PI,
      "On " + (n > 0 ? "retire" : "ajoute") + " des tours de " + M("2\\pi = " + fr(2 * d + "\\pi", d)) + " : " + M(fr(num + "\\pi", d)) + ".", { ctx: "rad-tours", canon: num + "π/" + d, guide: [GR("Valeur (avec π) ?", v * Math.PI, M(fr(num + "\\pi", d)) + ".")], traps: [TR(((n / d) * Math.PI) % Math.PI, "Un tour vaut " + M("2\\pi") + ", pas " + M("\\pi") + ".")] }); };
  add("trigcercle", 1, [old("trigcercle", 1, ["deg-rad", "rad-deg"]), old("trigcercle", 1, ["quadrant"]), exactSimple, coordAxe]);
  add("trigcercle", 2, [old("trigcercle", 2, ["angle-cos", "angle-sin"]), old("trigcercle", 2, ["coordonnees"]), old("trigcercle", 2, ["sin-exact", "cos-exact"]), arc]);
  add("trigcercle", 3, [old("trigcercle", 3, ["tours"]), old("trigcercle", 3, ["coord-rad"]), old("trigcercle", 3, ["tan-exact"]), radTours]);
  T13.trigcercle = [["Degrés et radians, quadrants, tours, longueur d'arc", ["deg-rad", "rad-deg", "quadrant", "arc", "tours", "rad-tours"]], ["Valeurs exactes (sin, cos, tan)", ["exact-simple", "sin-exact", "cos-exact", "tan-exact"]],
    ["Coordonnées d'un point du cercle, angle depuis sin ou cos", ["coord-axe", "coordonnees", "angle-cos", "angle-sin", "coord-rad"]]];
  C13L.trigcercle = ["Conversions, quadrant, sin et cos de 30° et 60°, points sur les axes", "Angle depuis sin ou cos, coordonnées, valeurs exactes, longueur d'arc", "Tours, coordonnées en radians, tangente, angle ramené à [0 ; 2π["];

  /* ---------- trigeq ---------- */
  const sinXPlus = () => { const c = pk([10, 20, 30, 40, 50, 60]), f = pk(["sin", "cos"]), v = f === "sin" ? 90 : 0, x = (((v - c) % 360) + 360) % 360;
    return QSet("Résous " + M("\\" + f + "(x + " + c + "°) = 1") + " pour " + M("0° \\le x < 360°") + ". (en degrés)", [x], M("\\" + f + " u = 1") + " pour " + M("u = " + v + "° + k \\cdot 360°") + " : " + M("x + " + c + "° = " + (v || 360) + "°") + ", " + M("x = " + x + "°") + ".",
      { ctx: "sin-x-plus", guide: [GR("Angle " + M("u = x + " + c + "°") + " tel que " + M("\\" + f + " u = 1") + ", avec " + M(c + "° \\le u < " + (360 + c) + "°") + " ?", v || 360, M((v || 360) + "°") + (v ? "." : " (0° est hors de cet intervalle).")) /* 14.12 (lecteur critique 13 ch8) : « entre 0° et 360° → 360° » était faux ; u = x + c parcourt [c ; 360 + c[ */], traps: [TSt([v + c], "On SOUSTRAIT " + M(c + "°") + " pour isoler " + M("x") + ".")] }); };
  const cosIntervalle = () => { const [k, r, f] = pk([["\\frac{1}{2}", 60, "cos"], ["\\frac{\\sqrt{2}}{2}", 45, "cos"], ["\\frac{\\sqrt{3}}{2}", 30, "cos"], ["\\frac{1}{2}", 30, "sin"], ["\\frac{\\sqrt{2}}{2}", 45, "sin"]]), sols = f === "cos" ? [r, -r, 360 - r, r - 360] : [r, 180 - r, r - 360, -180 - r];
    return QSet("Résous " + M("\\" + f + " x = " + k) + " pour " + M("-360° \\le x < 360°") + ". (en degrés)", sols,
      "Angle de référence " + M(r + "°") + " ; sur un tour " + M("[0° \\,;\\, 360°[") + " : " + M(zerosT(sols.filter((v) => v >= 0))) + " ; on retire un tour pour l'autre : " + M(zerosT(sols.filter((v) => v < 0))) + ". En tout " + M(zerosT(sols)) + ".",
      { ctx: "cos-intervalle", guide: [GSet("Solutions dans " + M("[0° \\,;\\, 360°[") + " ?", sols.filter((v) => v >= 0), M(zerosT(sols.filter((v) => v >= 0))) + ".")], traps: [TSt(sols.filter((v) => v >= 0), "L'intervalle contient DEUX tours : il y a quatre solutions.")] }); };
  add("trigeq", 1, [old("trigeq", 1, ["cos-pos", "sin-pos"]), old("trigeq", 1, ["valeurs-cles"]), old("trigeq", 2, ["isoler-sin", "isoler-cos"]), sinXPlus]);
  add("trigeq", 2, [old("trigeq", 2, ["tan"]), old("trigeq", 2, ["2cos+1", "2sin+1"]), old("trigeq", 1, ["cos-neg", "sin-neg"]), old("trigeq", 3, ["sin=cos"])]);
  add("trigeq", 3, [old("trigeq", 3, ["sin-kx"]), old("trigeq", 3, ["sin-egal-sin"]), old("trigeq", 3, ["carre"]), old("trigeq", 3, ["isoler2-sin", "isoler2-cos"]), cosIntervalle]);
  T13.trigeq = [["sin x = k, cos x = k (valeurs clés, intervalle de deux tours)", ["cos-pos", "sin-pos", "valeurs-cles", "cos-neg", "sin-neg", "cos-intervalle"]], ["Isoler la fonction, tangente", ["isoler-sin", "isoler-cos", "tan", "2cos+1", "2sin+1", "isoler2-sin", "isoler2-cos"]],
    ["sin(x + c), sin(kx), sin A = sin B, sin x = cos x, carré", ["sin-x-plus", "sin=cos", "sin-kx", "sin-egal-sin", "carre"]]];
  C13L.trigeq = ["Valeurs clés, isoler, sin(x + c) = 1", "Tangente, 2 sin x + 1 = 0, cos et sin négatifs, sin x = cos x", "sin(kx), sin A = sin B, carré, deux tours"];

  /* ---------- trigassoc ---------- */
  const complSimple = () => { const v = pk([0.2, 0.3, 0.6, 0.75, 0.8]), f = pk(["sin", "cos"]), g = f === "sin" ? "cos" : "sin";
    return QN("On sait que " + M("\\" + f + "\\alpha = " + nb(v)) + ". Que vaut " + M("\\" + g + "(90° - \\alpha)") + " ?", v, "Angles complémentaires : " + M("\\" + g + "(90° - \\alpha) = \\" + f + "\\alpha = " + nb(v)) + ".",
      { ctx: "compl-simple", guide: [GR("Valeur ?", v, M(nb(v)) + ".")], traps: [TR(-v, "Pas de changement de signe : " + M("90° - \\alpha") + " est aussi un angle aigu si " + M("\\alpha") + " l'est."), TR(Math.sqrt(1 - v * v), "Avec " + M("90° - \\alpha") + ", sinus et cosinus s'échangent.")] }); };
  const assocDeux = () => { const [s, c] = pk([[0.6, 0.8], [0.8, 0.6], [0.28, 0.96], [0.96, 0.28]]), w = pk(["cos180", "cos-180+", "sin360"]);
    const V = w === "cos180" ? -c : w === "cos-180+" ? -c : -s, E = w === "cos180" ? "\\cos(180° - \\alpha)" : w === "cos-180+" ? "\\cos(180° + \\alpha)" : "\\sin(360° - \\alpha)";
    return QN("L'angle " + M("\\alpha") + " est aigu et " + M("\\sin\\alpha = " + nb(s)) + ". Calcule " + M(E) + ".", V,
      M("\\cos\\alpha = \\sqrt{1 - " + nb(s) + "^2} = " + nb(c)) + " (angle aigu) ; " + M(E + " = " + (w === "sin360" ? "-\\sin\\alpha" : "-\\cos\\alpha") + " = " + nb(V)) + ".",
      { ctx: "assoc-deux", guide: [GR(M("\\cos\\alpha") + " ?", c, M(nb(c)) + ".")], traps: [TR(-V, "Attention au signe de l'angle associé."), TR(w === "sin360" ? -c : -s, "Associé de " + M("\\alpha") + " : " + (w === "sin360" ? "on garde le sinus." : "on garde le cosinus."))] }); };
  const assocRad = () => { const v = pk([0.2, 0.3, 0.4, 0.6]), V = v + v + v;
    return QN("On sait que " + M("\\sin x = " + nb(v)) + " (x en radians). Calcule " + M("\\sin(\\pi - x) + \\cos\\left(" + fr("\\pi", 2) + " - x\\right) - \\sin(-x)") + ".", V,
      M("\\sin(\\pi - x) = \\sin x") + ", " + M("\\cos\\left(" + fr("\\pi", 2) + " - x\\right) = \\sin x") + ", " + M("\\sin(-x) = -\\sin x") + " : " + M("3\\sin x = " + nb(V)) + ".",
      { ctx: "assoc-rad", guide: [GR(M("\\cos\\left(" + fr("\\pi", 2) + " - x\\right)") + " ?", v, M(nb(v)) + ".")], traps: [TR(v, M("-\\sin(-x) = +\\sin x") + "."), TR(-v, "Trois termes valent " + M("\\sin x") + ".")] }); };
  add("trigassoc", 1, [old("trigassoc", 1, ["reference"]), old("trigassoc", 1, ["assoc-sin180-alpha", "assoc-cos180-alpha", "assoc-sin180+alpha", "assoc-sin-alpha", "assoc-cos-alpha", "assoc-cos360-alpha"]), old("trigassoc", 1, ["pythagore"]), complSimple]);
  add("trigassoc", 2, [old("trigassoc", 2, ["complementaire"]), old("trigassoc", 2, ["tan"]), old("trigassoc", 2, ["obtus"]), assocDeux]);
  add("trigassoc", 3, [old("trigassoc", 3, ["quadrant-1", "quadrant-4"]), old("trigassoc", 3, ["expression"]), old("trigassoc", 3, ["combinaison"]), assocRad]);
  T13.trigassoc = [["Angles associés (−α, 180° ± α, 360° − α, π − x)", ["reference", "assoc-sin180-alpha", "assoc-cos180-alpha", "assoc-sin180+alpha", "assoc-sin-alpha", "assoc-cos-alpha", "assoc-cos360-alpha", "assoc-deux", "assoc-rad"]],
    ["Relations fondamentales (sin² + cos² = 1, tangente, quadrant)", ["pythagore", "tan", "obtus", "quadrant-1", "quadrant-4", "expression"]], ["Angles complémentaires, combinaisons", ["compl-simple", "complementaire", "combinaison"]]];
  C13L.trigassoc = ["Angle de référence, angles associés, Pythagore, complémentaire", "90° + α, tangente, angle obtus, associé et Pythagore", "Quadrant donné, sin² − cos², combinaison, radians"];

  /* ---------- trigeq2 ---------- */
  const tripleSin = () => { const [k, r, kT] = pk([["\\frac{1}{2}", 30, "1/2"], ["\\frac{\\sqrt{2}}{2}", 45, "√2/2"], ["\\frac{\\sqrt{3}}{2}", 60, "√3/2"]]), sols = [r, 180 - r, 360 + r, 540 - r].map((u) => u / 3).filter((x) => x < 180);
    return QSet("Résous " + M("\\sin(3x) = " + k) + " pour " + M("0° \\le x < 180°") + ". (en degrés)", sols,
      "On pose " + M("u = 3x") + ", avec " + M("0° \\le u < 540°") + " : " + M("u = " + r + "°, " + (180 - r) + "°, " + (360 + r) + "°") + (540 - r < 540 ? " ou " + M((540 - r) + "°") : "") + " ; puis " + M("x = " + fr("u", 3)) + " : " + M(zerosT(sols)) + ".",
      { ctx: "triple-sin", guide: [GSet("Valeurs de " + M("u") + " dans " + M("[0° \\,;\\, 540°[") + " ?", [r, 180 - r, 360 + r, 540 - r], M(zerosT([r, 180 - r, 360 + r, 540 - r])) + ".")], traps: [TSt([r / 3, (180 - r) / 3], "Avec " + M("3x") + ", l'angle " + M("u") + " fait un tour et demi : il y a plus de solutions.")] }); };
  const valeurModele = () => { const d = pk([4, 5, 6, 8, 10]), a = pk([1, 2, 3]), w = pk([30, 15]), t = pk(w === 30 ? [1, 5, 7, 11] : [2, 10, 14, 22]), v = d + a * sn(w * t);
    return QN("La hauteur d'eau d'un port (en m) est " + M("h(t) = " + d + " + " + (a === 1 ? "" : a) + "\\sin(" + w + "t)") + " (t en heures, angle en degrés). Calcule " + M("h(" + t + ")") + ".", v,
      M("h(" + t + ") = " + d + " + " + (a === 1 ? "" : a + " \\cdot ") + "\\sin(" + w * t + "°) = " + d + " + " + (a === 1 ? "" : a + " \\cdot ") + (sn(w * t) < 0 ? "\\left(" + fT(sn(w * t)) + "\\right)" : fT(sn(w * t))) + " = " + nb(v)) + " m.",
      { ctx: "valeur-modele", guide: [GR(M("\\sin(" + w * t + "°)") + " ?", sn(w * t), M(fT(sn(w * t))) + ".")], traps: [TR(d + a * Math.sin(w * t), "L'angle est en degrés."), TR(d + a, M("\\sin(" + w * t + "°)") + " ne vaut pas 1.")] }); };
  add("trigeq2", 1, [old("trigeq2", 1, ["double-sin", "double-cos"]), old("trigeq2", 1, ["modele-max-bassin", "modele-min-serre", "modele-max-serre", "modele-min-bassin"]), old("trigeq2", 1, ["periode-min", "periode-h"]), valeurModele]);
  add("trigeq2", 2, [tripleSin, old("trigeq2", 2, ["sinusoide-d", "sinusoide-a"]), old("trigeq2", 2, ["port-hauteur"]), old("trigeq2", 2, ["port-heure"])]);
  add("trigeq2", 3, [old("trigeq2", 3, ["cos-bx-0"]), old("trigeq2", 3, ["roue-max", "roue-min"]), old("trigeq2", 3, ["port-equation"])]);
  T13.trigeq2 = [["Équations sin(bx) = k, cos(bx) = k", ["double-sin", "double-cos", "triple-sin", "cos-bx-0"]], ["Modèle : amplitude, axe, période", ["modele-max-bassin", "modele-min-serre", "modele-max-serre", "modele-min-bassin", "periode-min", "periode-h", "sinusoide-d", "sinusoide-a", "roue-max", "roue-min"]],
    ["Modèle : valeur, instant (marée, grande roue)", ["valeur-modele", "port-hauteur", "port-heure", "port-equation"]]];
  C13L.trigeq2 = ["sin(2x) = k, maximum d'un modèle, période, valeur du modèle", "sin(3x) = k, a et d d'une sinusoïde, hauteur et heure de marée", "cos(bx) = 0, grande roue, équation du port"];

  Object.assign(C2C13, { amplitudeNeg, zeroRad, periodeParam, EX, exactSimple, coordAxe, arc, radTours, sinXPlus, cosIntervalle, complSimple, assocDeux, assocRad, tripleSin, valeurModele });
  /* 11.12 après-midi (/contenu, grille N1–N3 en 2e) : chapitre 9. */
  { const G = globalThis.C2C13.grille13;
    G("trigassoc", { 1: ["1:compl-simple", "1:assoc-cos-alpha|assoc-sin-alpha|assoc-sin180+alpha|assoc-sin180-alpha|assoc-cos180-alpha|assoc-cos360-alpha", "2:complementaire"], 2: ["1:reference", "1:pythagore", "2:obtus", "2:assoc-deux", "2:tan"], 3: ["3:combinaison", "3:assoc-rad", "3:expression", "3:quadrant-1|quadrant-4"] });
    G("trigeq", { 1: ["1:valeurs-cles", "1:isoler-cos", "1:isoler-sin", "1:sin-pos|cos-pos"], 2: ["1:sin-x-plus", "3:isoler2-cos|isoler2-sin", "2:sin=cos", "2:2sin+1", "2:tan", "2:sin-neg", "2:cos-neg", "2:2cos+1"], 3: ["3:sin-kx", "3:sin-egal-sin", "3:cos-intervalle", "3:carre"] });
    G("trigeq2", { 1: ["1:periode-h|periode-min", "1:valeur-modele", "1:modele-max-serre|modele-max-bassin", "1:modele-min-serre|modele-min-bassin"], 2: ["1:double-sin|double-cos", "2:port-hauteur", "2:triple-sin", "2:sinusoide-a", "2:port-heure", "2:sinusoide-d"], 3: ["3:port-equation", "3:cos-bx-0", "3:roue-min", "3:roue-max"] }); }
  __reg(Object.keys(L13).filter((k) => !__L0.has(k)), Object.keys(T13).filter((k) => !__T0.has(k)));
})();
// @chapitre vecteurs — Chapitre 10. Géométrie vectorielle (étalons E10.1–E10.3)
(function () {
  if (typeof C2C13 === "undefined") return;
  const { r6, fT, fS, QN, QX, QSet, QP, QS, GR, GX, GSet, GP, TX, pk, ri, nz, TR, TP, g2, pt, par, tm, lin, red, exS, cerT, devT, TRIP, choose, L13, T13, C13L, C13, add, pool, old, oldT, perimetre, nature, distParam, TSt, gravite, interAxes, deuxPoints, vectDirCart, perpCart, concours, cr, equationC, posPoint, interAxeX, centreDev, paramC, posDroite, interDev, troisPoints, tangentAxe, interRed, interFrac, mediane, paraParam, triInt, orthocentre, circCentre, tanPtsHoriz, REPS, centreAxe, tanEquation, tanOblique, deuxAxes, pmul, prod, padd, ptrim, pval, pT, pS, pdiv, xm, plusP, xmS, DIVS, racineTest, divX2, quotReste, divDeg2Reste, restePuiss, resteDeux, horner2x, zerosT, evidenceZeros, produitNul, bicSimple, factComplet, deg4Rat, tricarree, factDeg4, comportement, signeIntervalle, zerosPointVal, deuxConditions, boite, OPS, OPT, NEG, ssT, evidence2, diffCarres, produit4, QF, fr, lnT, lnS, produitSimple, sommeMemeDen, quotientFrac, sommeDeux, xKsurX, memeDen, deg2Simple, etrangere, SS, GSSv, TSv, comparerSimple, domaineRacine, quotientTrinomes, hom, zeroHomog, den0, formeRedK, axesHomog, centreHomog, formeRed, ahParam, interDroiteH, paramAsym, formeAsym, paramInterdite, sommeTrinome, quotientFractions, paramAucune, etageInverse, etageProduit, continue1, etageQuotient, continue2, etageDouble, continue3, PR, vidange, allerRetour, melange, courant, concentration2, moyInverse, travailEcart, prixUnitaire, tempsGagne, imageInterdite, pointFixe, recipGeneral, QR, pw, puissNeg, coefPuiss, lectureFn, baseFraction, comparerExp, deuxBases, sommePuiss, changeVar, tauxDeuxAns, demiVieInv, demiSeuil, demiVieCalc, chf, comparerPlac, puissSimple, racineVersPuiss, xPuiss, produitRacines2, puissFracBase, calculMixte, quotientRacines4, lg, logFraction, logRacine, propSimple, eqDef, logBaseInv, exprimer, eqLogSimple, eqLog, eqExpLog, calcLog2, inverseLog, exacteInv, baseRacine, produitChaine, calcBaseFrac, equationBase, sommeBases, exacteComp, cubeSimple, pointSym, recipAffFrac, racineVal, verifRecip, compoRecip, recipPoints, recipInter, sansAbs, absCarre, absSommeEq, absDeux, contParam2, troisMorceaux, domaineSimple, compoFracVal, compoEq, compoParam, injChoix, imageIntervalle, restreindreNeg, preimageNeg, restreindreNegFrac, decOrdre, decTrois, decFFrac, decMax, DG, sn, cs, dg, cosExact, angleExact, ambigu, angleObtus, deuxVisees, medianeCos, coteAire, aireIsocele, losange, aireTroisCotes, amplitudeNeg, zeroRad, periodeParam, EX, exactSimple, coordAxe, arc, radTours, sinXPlus, cosIntervalle, complSimple, assocDeux, assocRad, tripleSin, valeurModele, __reg } = C2C13;
  const __L0 = new Set(Object.keys(L13)), __T0 = new Set(Object.keys(T13));
  /* =================== Chapitre 10. Géométrie vectorielle (étalons E10.1–E10.3) =================== */
  const vc = (x, y) => "\\begin{pmatrix} " + fT(x) + " \\\\ " + fT(y) + " \\end{pmatrix}";
  const combinaison = () => { const u = [nz(-5, 5), nz(-5, 5)], v = [nz(-5, 5), nz(-5, 5)], p = pk([2, 3, -2]), q = pk([2, 3, -3]), W = [p * u[0] + q * v[0], p * u[1] + q * v[1]];
    return QP("Soit " + M("\\vec{u} = " + vc(u[0], u[1])) + " et " + M("\\vec{v} = " + vc(v[0], v[1])) + ". Donne les composantes de " + M(p + "\\vec{u}" + (q < 0 ? " - " + -q : " + " + q) + "\\vec{v}") + ". Réponds « x ; y ».", W,
      M(p + "\\vec{u} = " + vc(p * u[0], p * u[1])) + ", " + M(q + "\\vec{v} = " + vc(q * v[0], q * v[1])) + " ; somme : " + M(vc(W[0], W[1])) + ".", { ctx: "combinaison", guide: [GR("Première composante ?", W[0], M(W[0]) + ".")], traps: [TP([p * u[0] - q * v[0], p * u[1] - q * v[1]], "Attention au signe devant " + M("\\vec{v}") + ".")] }); };
  const orthoK = () => { const a = nz(-5, 5), b = nz(-5, 5), k0 = nz(-6, 6), m = pk([2, 3, 5, 10]); /* (a ; b)·(k ; m') = 0 */ const mp = a * k0 % b === 0 ? -(a * k0) / b : null; if (mp === null || !mp) return null;
    return QN("Pour quelle valeur de " + M("k") + " les vecteurs " + M(vc(a, b)) + " et " + M("\\begin{pmatrix} k \\\\ " + fT(mp) + " \\end{pmatrix}") + " sont-ils orthogonaux ?", k0,
      "Produit scalaire nul : " + M(a + "k + " + par(b) + " \\cdot " + par(mp) + " = 0") + ", " + M(a + "k = " + -b * mp) + ", " + M("k = " + k0) + ".", { ctx: "orthogonal-k", guide: [GR("Produit " + M(par(b) + " \\cdot " + par(mp)) + " ?", b * mp, M(b * mp) + ".")], traps: [TR(-k0, "Résous " + M(a + "k = " + -b * mp) + " : attention au signe."), TR((mp * a) / b, "Orthogonaux : produit scalaire NUL (pas colinéaires).")] }); };
  const normeParam = () => { const [p, q, r] = pk([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13]]);
    return QSet("Pour quelles valeurs de " + M("k") + " le vecteur " + M("\\begin{pmatrix} k \\\\ " + q + " \\end{pmatrix}") + " a-t-il une norme de " + M(r) + " ?", [p, -p],
      M("k^2 + " + q * q + " = " + r * r) + ", " + M("k^2 = " + p * p) + ", " + M("k = " + -p) + " ou " + M("k = " + p) + ".", { ctx: "norme-param", guide: [GR(M("k^2") + " ?", p * p, M(p * p) + ".")], traps: [TSt([p], "Deux valeurs opposées conviennent."), TSt([r - q], "La norme n'est pas la somme des composantes.")] }); };
  /* 10.12 (/contenu, « Je sais… » de 2e « écrire une droite en équation vectorielle, paramétrique ») : point d'un paramètre donné,
     paramètre d'un point, vecteur directeur par deux points, passage à l'équation réduite, intersection avec un axe. */
  const eqv = (A, d) => M("\\begin{pmatrix} x \\\\ y \\end{pmatrix} = " + vc(A[0], A[1]) + " + t" + vc(d[0], d[1]));
  const dirP = () => { let d; do { d = [nz(-5, 5), nz(-5, 5)]; } while (g2(d[0], d[1]) !== 1); return d; };
  const paramPoint = () => { const A = [ri(-6, 6), ri(-6, 6)], d = dirP(), t = pk([2, 3, -1, -2, 4]), P = [A[0] + t * d[0], A[1] + t * d[1]];
    return QP("La droite " + M("d") + " a pour équation vectorielle " + eqv(A, d) + ". Donne le point de " + M("d") + " obtenu pour " + M("t = " + t) + ". Réponds « x ; y ».", P,
      M("x = " + A[0] + " + " + par(t) + " \\cdot " + par(d[0]) + " = " + P[0]) + " et " + M("y = " + A[1] + " + " + par(t) + " \\cdot " + par(d[1]) + " = " + P[1]) + ".",
      { ctx: "param-point", guide: [GR(M("x") + " ?", P[0], M(P[0]) + "."), GR(M("y") + " ?", P[1], M(P[1]) + ".")], traps: [TP([A[0] + d[0], A[1] + d[1]], "C'est le point pour " + M("t = 1") + "."), TP([t * d[0], t * d[1]], "On part du point " + M(pt("A", A[0], A[1])) + ".")] }); };
  const paramT = () => { const A = [ri(-6, 6), ri(-6, 6)], d = dirP(), t = nz(-4, 4), P = [A[0] + t * d[0], A[1] + t * d[1]];
    return QN("Le point " + M(pt("P", P[0], P[1])) + " est sur la droite " + eqv(A, d) + ". Pour quelle valeur de " + M("t") + " ?", t,
      "Première ligne : " + M(P[0] + " = " + A[0] + " + " + par(d[0]) + "t") + ", donc " + M("t = " + t) + " ; on vérifie avec la deuxième : " + M(A[1] + " + " + par(d[1]) + " \\cdot " + par(t) + " = " + P[1]) + ".",
      { ctx: "param-t", guide: [GR("Avec la première ligne, " + M("t") + " ?", t, M("t = \\frac{" + P[0] + " - " + par(A[0]) + "}{" + d[0] + "} = " + t) + "."), GR("Vérification : " + M(A[1] + " + " + par(d[1]) + " \\cdot " + par(t)) + " ?", P[1], M(P[1]) + ", c'est bien l'ordonnée de " + M("P") + ".")],
        traps: [TR((P[0] + A[0]) / d[0], "On isole " + M("t") + " : on SOUSTRAIT d'abord " + M(A[0]) + "."), TR(P[0] - A[0], "Divise encore par " + M(d[0]) + ".")] }); };
  const paramDeuxPoints = () => { const A = [ri(-6, 6), ri(-6, 6)], d = [nz(-6, 6), nz(-6, 6)], B = [A[0] + d[0], A[1] + d[1]];
    return QP("On écrit une équation vectorielle de la droite " + M("(AB)") + ", avec " + M(pt("A", A[0], A[1])) + " et " + M(pt("B", B[0], B[1])) + ", sous la forme " + M("\\begin{pmatrix} x \\\\ y \\end{pmatrix} = \\overrightarrow{OA} + t\\,\\overrightarrow{AB}") + ". Donne les composantes de " + M("\\overrightarrow{AB}") + " (« x ; y »).", d,
      M("\\overrightarrow{AB} = \\begin{pmatrix} " + B[0] + " - " + par(A[0]) + " \\\\ " + B[1] + " - " + par(A[1]) + " \\end{pmatrix} = " + vc(d[0], d[1])) + ", donc " + eqv(A, d) + ".",
      { ctx: "param-deux-points", guide: [GR(M("x_B - x_A") + " ?", d[0], M(d[0]) + "."), GR(M("y_B - y_A") + " ?", d[1], M(d[1]) + ".")], traps: [TP([-d[0], -d[1]], "C'est " + M("\\overrightarrow{BA}") + " : arrivée moins départ."), TP([A[0] + B[0], A[1] + B[1]], "On soustrait les coordonnées.")] }); };
  const paramReduite = () => { const A = [ri(-5, 5), ri(-5, 5)], d = dirP(); if (Math.abs(d[0]) === 1 && Math.abs(d[1]) === 1) return null; const m = d[1] / d[0], h = A[1] - m * A[0]; if (!h) return null;
    return QX("La droite " + M("d") + " a pour représentation paramétrique " + M("x = " + A[0] + tm(d[0], "t", false) + ", \\; y = " + A[1] + tm(d[1], "t", false)) + ". Donne son équation réduite « y = … » (fractions acceptées).", exS(m, h),
      "Vecteur directeur " + M(vc(d[0], d[1])) + " : pente " + M("m = \\frac{" + d[1] + "}{" + d[0] + "} = " + fT(m)) + ". Elle passe par " + M(pt("A", A[0], A[1])) + " : " + M("h = " + A[1] + " - " + (m < 0 ? "\\left(" + fT(m) + "\\right)" : fT(m)) + " \\cdot " + par(A[0]) + " = " + fT(h)) + ". " + M(red(m, h)) + ".",
      { ctx: "param-reduite", guide: [GR("Pente " + M("m") + " ?", m, M(fT(m)) + "."), GR(M("h") + " ?", h, M(fT(h)) + ".")], traps: [TX(exS(d[0] / d[1], A[1] - (d[0] / d[1]) * A[0]), "Pente " + M("= \\frac{\\Delta y}{\\Delta x}") + " : composante en " + M("y") + " sur composante en " + M("x") + "."), TX(exS(m, A[1]), M("h") + " n'est pas " + M(A[1]) + " : le point de départ n'est pas sur l'axe des ordonnées.")] }); };
  const paramAxe = () => { const A = [ri(-6, 6), nz(-6, 6)], d = dirP(), t = -A[1] / d[1], x = A[0] + t * d[0]; if (!Number.isInteger(r6(t))) return null;
    return QN("La droite " + eqv(A, d) + " coupe l'axe des abscisses en un point. Quelle est son abscisse ?", x,
      "Sur l'axe des abscisses, " + M("y = 0") + " : " + M(A[1] + tm(d[1], "t", false) + " = 0") + ", " + M("t = " + fT(t)) + ". Alors " + M("x = " + A[0] + " + " + par(d[0]) + " \\cdot " + par(fT(t)) + " = " + fT(x)) + ".",
      { ctx: "param-axe", guide: [GR(M("t") + " pour lequel " + M("y = 0") + " ?", t, M("t = " + fT(t)) + "."), GR(M("x") + " ?", x, M(fT(x)) + ".")], traps: [TR(t, "C'est la valeur du paramètre ; on demande l'abscisse " + M("x") + "."), TR(A[0], "Le point de départ n'est pas sur l'axe : cherche d'abord " + M("t") + ".")] }); };
  /* 11.12 (/contenu intégration, grille du 10.12) : orthogonalité à paramètre et point d'une équation vectorielle sortent du N1 ;
     le produit scalaire garde au N1 sa forme d'une étape (tests/ref_matu : ≥ 3 techniques par niveau, règle tenue). */
  const scalSimple = () => { const u = [nz(-5, 5), nz(-5, 5)], v = [nz(-5, 5), nz(-5, 5)], w = u[0] * v[0] + u[1] * v[1];
    return QN("Calcule le produit scalaire " + M("\\vec{u} \\cdot \\vec{v}") + " avec " + M("\\vec{u} = " + vc(u[0], u[1])) + " et " + M("\\vec{v} = " + vc(v[0], v[1])) + ".", w,
      M("\\vec{u} \\cdot \\vec{v} = " + par(u[0]) + " \\cdot " + par(v[0]) + " + " + par(u[1]) + " \\cdot " + par(v[1]) + " = " + w) + ".",
      { ctx: "scalaire-simple", guide: [GR("Produit scalaire ?", w, M(w) + ".")], traps: [TR(u[0] * v[1] + u[1] * v[0], "On multiplie composante par composante : \\(x\\) avec \\(x'\\), \\(y\\) avec \\(y'\\)."), TR(u[0] * v[0] - u[1] * v[1], "C'est une somme : \\(x x' + y y'\\).")] }); };
  add("vecteurs", 1, [oldT("vecteurs", 1, /composantes/, "composantes"), old("vecteurs", 1, ["v27-vec-A", "v27-vec-B", "v27-vec-jeu"]), combinaison, scalSimple]);
  add("vecteurs", 2, [() => (R.rand(), R.rand(), pk([paramPoint, paramDeuxPoints]))(), old("vecteurs", 2, ["vecteurs-n3-0"]), old("vecteurs", 2, ["vecteurs-n2-0"]), old("vecteurs", 3, ["colineaire"]), orthoK, old("vecteurs", 3, ["angle"]), () => (R.rand(), R.rand(), pk([paramT, paramReduite]))()]);
  add("vecteurs", 3, [old("vecteurs", 3, ["colineaire"]), old("vecteurs", 3, ["norme-combinaison"]), old("vecteurs", 3, ["angle"]), normeParam, () => (R.rand(), R.rand(), pk([paramReduite, paramAxe]))()]);
  T13.vecteurs = [["Composantes, points, norme", ["composantes", "v27-vec-A", "v27-vec-B", "v27-vec-jeu", "vecteurs-n2-0", "norme-param"]], ["Combinaisons, colinéarité", ["combinaison", "colineaire", "norme-combinaison"]],
    ["Produit scalaire, orthogonalité, angle", ["vecteurs-n3-0", "orthogonal-k", "angle", "scalaire-simple"]], ["Équation vectorielle, paramétrique d'une droite", ["param-point", "param-t", "param-deux-points", "param-reduite", "param-axe"]]];
  C13L.vecteurs = ["Composantes, points, combinaison, produit scalaire (calcul direct)", "Point d'une équation vectorielle, perpendicularité à paramètre, norme, colinéarité, orthogonalité, angle, paramètre d'un point, équation réduite", "Colinéarité, norme d'une combinaison, angle, norme donnée, intersection avec un axe"];

  Object.assign(C2C13, { vc, combinaison, orthoK, normeParam });
  /* 11.12 après-midi (/contenu, grille N1–N3 en 2e) : chapitre 10 (pas de figure pour les calculs sur composantes). */
  { const G = globalThis.C2C13.grille13;
    G("vecteurs", { 1: ["1:combinaison", "1:composantes", "1:scalaire-simple", "1:v27-vec-B|v27-vec-A|v27-vec-jeu"], 2: ["2:colineaire", "2:vecteurs-n2-0", "2:vecteurs-n3-0", "2:angle", "2:param-deux-points", "2:param-reduite", "2:param-point", "2:param-t", "2:orthogonal-k"], 3: ["3:norme-param", "3:norme-combinaison", "3:angle", "3:param-reduite", "3:param-axe"] }, true); }
  __reg(Object.keys(L13).filter((k) => !__L0.has(k)), Object.keys(T13).filter((k) => !__T0.has(k)));
})();
// @chapitre expo expfrac log — formes MA2 de 2e (après les chapitres 5 et 7) (08.12, chapitres à la demande)
/* 06.12 (enseignant : « le niveau avancé se différencie TOUJOURS du niveau de base ») : formes réservées au MA2 de 2e (VARX
   f.ma2, src/engine.js), modelées sur l'épreuve 2MA2 du 10.06.2024 (tools/niveau_2c.md : E5.1, E5.3, E7.1, E7.2). Une fois sur
   deux la forme commune, une fois sur deux la forme MA2 ; MA1 et « sans choix » inchangés. ctx = une technique existante. */
(function () {
  if (typeof VARX === "undefined") return;
  const pk = (a) => a[Math.floor(R.rand() * a.length)], ri = (a, b) => R.int(a, b), nz = (a, b) => R.nz(a, b);
  const g2 = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
  const rT = (v) => ratT(v), sg = (b) => (b > 0 ? " + " + b : b < 0 ? " - " + -b : "");
  const TR = (v, m) => ({ v, m });
  const Qv = (q, value, sol, o) => ({ q, spec: { kind: "value", value }, sol, guide: o.guide, traps: (o.traps || []).filter((t) => isFinite(t.v) && Math.abs(t.v - value) > 1e-9), ctx: o.ctx });
  const GS = (ask, v, sol) => ({ ask, spec: { kind: "value", value: v }, sol });

  /* E5.1 (2MA2 Q3b) « 2^(3 − x) · 4^(2x + 1) = 1/16 » : tout en base b, exposants additionnés */
  const deuxBases = () => { for (let t = 0; t < 200; t++) { const b = pk([2, 3]), B = b * b, q = pk([1, 2]), p = ri(1, 5), x = nz(-4, 4), k = pk([1, 2, 3, 4, -1, -2, -3]); if (Math.abs(x) === 1 || (b === 3 && k > 4)) continue;
      const num = -k - (2 * q - 1) * x - p; if (num % 2) continue; const r = num / 2; if (!r || Math.abs(r) > 4) continue;
      const rhs = k > 0 ? "\\frac{1}{" + b ** k + "}" : String(b ** -k), ex = (q === 1 ? "x" : q + "x") + sg(r), st = "Résous " + M(b + "^{" + p + " - x} \\cdot " + B + "^{" + ex + "} = " + rhs) + ".";
      if (new RegExp("(^|[^0-9])" + Math.abs(x) + "([^0-9]|$)").test(st.replace(/\\[a-z]+/g, ""))) continue; /* réponse visible dans l'énoncé : refusée par le moteur */
      return Qv(st, x,
        M(B + " = " + b + "^2") + " et " + M(rhs + " = " + b + "^{" + -k + "}") + " : " + M((p + " - x") + " + 2(" + ex + ") = " + -k) + ", " + M((2 * q - 1 === 1 ? "" : 2 * q - 1) + "x" + sg(p + 2 * r) + " = " + -k) + ", " + M("x = " + x) + ".",
        { ctx: "deux-bases", guide: [GS(M(rhs) + " comme puissance de " + M(b) + " : exposant ?", -k, M(rhs + " = " + b + "^{" + -k + "}") + "."), GS("Exposant total de " + M(b) + " à gauche : coefficient de " + M("x") + " ?", 2 * q - 1, M("-1 + 2 \\cdot " + q + " = " + (2 * q - 1)) + "."), GS(M("x") + " ?", x, M(x) + ".")],
          traps: [TR((k - p - 2 * r) / (2 * q - 1), "Le second membre " + M(rhs) + " vaut " + M(b + "^{" + -k + "}") + " : attention au signe de l'exposant."), q > 1 ? TR((-k - p - r) / (q - 1), M(B + "^{" + ex + "} = " + b + "^{2(" + ex + ")}") + " : l'exposant est doublé.") : null].filter(Boolean) }); } return null; };
  /* E5.3 (2MA2 Q8b) « ⁴√(a⁵)·√(a³) / (∛(a⁷)·⁶√a) » : une seule puissance de a, exposants fractionnaires */
  const quatreRacines = () => { const rad = (n, e) => (n === 2 ? "\\sqrt{" : "\\sqrt[" + n + "]{") + (e === 1 ? "a" : "a^{" + e + "}") + "}";
    for (let t = 0; t < 80; t++) { const T = [0, 1, 2, 3].map(() => { const n = pk([2, 3, 4, 6]); let e = ri(1, 7); while (g2(e, n) !== 1) e++; return [n, e]; }), fr = T.map(([n, e]) => e / n), r = Math.round((fr[0] + fr[1] - fr[2] - fr[3]) * 1e9) / 1e9;
      if (Math.abs(r) < 1e-9 || Number.isInteger(Math.round(r * 1e9) / 1e9) || new Set(T.map((x) => x[0])).size < 3) continue;
      return Qv("Pour " + M("a > 0") + ", écris " + M("\\frac{" + rad(...T[0]) + " \\cdot " + rad(...T[1]) + "}{" + rad(...T[2]) + " \\cdot " + rad(...T[3]) + "}") + " sous la forme " + M("a^r") + ". Que vaut " + M("r") + " ?", r,
        M("\\sqrt[n]{a^e} = a^{\\frac{e}{n}}") + " : " + M("r = " + T.map(([n, e], i) => (i === 2 || i === 3 ? "- " : i ? "+ " : "") + "\\frac{" + e + "}{" + n + "}").join(" ") + " = " + rT(r)) + ".",
        { ctx: "quotient-racines4", guide: [GS("Exposant de " + M(rad(...T[0])) + " ?", fr[0], M(rT(fr[0])) + "."), GS("Exposant du numérateur (somme) ?", fr[0] + fr[1], M(rT(fr[0] + fr[1])) + "."), GS("Exposant du dénominateur ?", fr[2] + fr[3], M(rT(fr[2] + fr[3])) + "."), GS(M("r") + " ?", r, M(rT(r)) + ".")],
          traps: [TR(fr[0] + fr[1] + fr[2] + fr[3], "Les exposants du dénominateur se soustraient."), TR(T[0][0] / T[0][1] + T[1][0] / T[1][1] - T[2][0] / T[2][1] - T[3][0] / T[3][1], M("\\sqrt[n]{a^e} = a^{e/n}") + " : l'indice de la racine va au dénominateur.")] }); } return null; };
  /* E7.1 (2MA2 Q3a) « 2 log₃(2 − x) = log₃(x + 4) + 1 » : propriétés, équation du 2e degré, une solution hors domaine */
  const logEquation = () => { for (let t = 0; t < 60; t++) { const b = pk([2, 3, 5]), y1 = b * ri(1, 2), S = (y1 * (b + y1)) / b, m = ri(1, 4), n = S - m, x1 = m - y1, x2 = m + b + y1; if (!x1 || Math.abs(x1) === 1) continue;
      return Qv("Résous " + M("2\\log_{" + b + "}(" + m + " - x) = \\log_{" + b + "}(x" + sg(n) + ") + 1") + ".", x1,
        "Domaine : " + M("x \\lt " + m) + " et " + M("x \\gt " + -n) + ". " + M("1 = \\log_{" + b + "}" + b) + " et " + M("2\\log_{" + b + "}(" + m + " - x) = \\log_{" + b + "}(" + m + " - x)^2") + " : " + M("(" + m + " - x)^2 = " + b + "(x" + sg(n) + ")") + ", solutions " + M(x1) + " et " + M(x2) + " ; " + M(x2) + " sort du domaine : " + M("x = " + x1) + ".",
        { ctx: "eq-log", guide: [GS("On obtient " + M("(" + m + " - x)^2 = k(x" + sg(n) + ")") + " : que vaut " + M("k") + " ?", b, M("1 = \\log_{" + b + "}" + b) + " : " + M("k = " + b) + "."), GS("Solution qui respecte le domaine (" + M(m + " - x \\gt 0") + ") ?", x1, M(x1) + " (l'autre, " + M(x2) + ", rend " + M(m + " - x") + " négatif).")],
          traps: [TR(x2, "C'est une solution de l'équation du 2e degré, mais " + M(m + " - " + x2 + " \\lt 0") + " : hors du domaine du logarithme.")] }); } return null; };
  /* E7.2 (2MA2 Q8d) « log_b(∛(b²) / b) » : exposant fractionnaire puis définition */
  const logRacine = () => { const n = pk([3, 4, 5]); let p = ri(1, n - 1); if (g2(p, n) !== 1) p = 1; const q = pk([1, 2]), v = Math.round((p / n - q) * 1e9) / 1e9;
    return Qv("Pour " + M("b \\gt 0") + " et " + M("b \\ne 1") + ", calcule " + M("\\log_b\\left(\\frac{\\sqrt[" + n + "]{b^{" + p + "}}}{" + (q === 1 ? "b" : "b^{" + q + "}") + "}\\right)") + ".", v,
      M("\\frac{\\sqrt[" + n + "]{b^{" + p + "}}}{" + (q === 1 ? "b" : "b^{" + q + "}") + "} = b^{\\frac{" + p + "}{" + n + "} - " + q + "} = b^{" + rT(v) + "}") + " : le logarithme vaut " + M(rT(v)) + ".",
      { ctx: "log-racine", guide: [GS("Exposant de " + M("\\sqrt[" + n + "]{b^{" + p + "}}") + " ?", p / n, M(rT(p / n)) + "."), GS("Logarithme ?", v, M(rT(v)) + ".")],
        traps: [TR(p / n + q, "Diviser par " + M(q === 1 ? "b" : "b^{" + q + "}") + " soustrait " + M(q) + " à l'exposant."), TR(n / p - q, M("\\sqrt[" + n + "]{b^{" + p + "}} = b^{" + p + "/" + n + "}") + ", pas " + M("b^{" + n + "/" + p + "}") + ".")] }); };

  const MA2 = { expo: { 3: [deuxBases] }, expfrac: { 3: [quatreRacines] }, log: { 2: [logRacine], 3: [logEquation] } };
  for (const [id, lvs] of Object.entries(MA2)) for (const [lv, fns] of Object.entries(lvs)) {
    const base = ((VARX[id] && VARX[id][lv]) || []).find((f) => f.co && f.co.includes(13) && f.only); if (!base) continue;
    const f = () => { if (R.rand() < 0.5) return base(); for (let t = 0; t < 14; t++) { let q = null; try { q = pk(fns)(); } catch (e) { q = null; } if (q) return Object.assign(q, { co: [13], ma2: true }); } return base(); };
    f.co = [13]; f.only = true; f.ma2 = true; VARX[id][lv] = VARX[id][lv].concat([f]);
  }
  globalThis.MA2_FORMES = Object.assign(globalThis.MA2_FORMES || {}, { 13: Object.keys(MA2) });
})();
// @chapitre - — 14.12 (/contenu, synthèse b4) : indices propres aux formes de 2e (indicesForme, « seul: 13 » : morceau 13o)
/* 14.12 (/contenu, synthèse b4) : indice propre à chaque forme (indicesForme, src/generators.js) : premier pas de CETTE question, sans calcul tout fait ni résultat. */
indicesForme("expo", {
  "coef-puissance": "Isole d'abord la puissance : divise les deux membres par le coefficient.",
  "meme-base-simple": "Écris les deux nombres comme puissances d'une même base, puis compare les exposants.",
  "puissance-negative": "Une fraction 1 sur une puissance s'écrit avec un exposant négatif : écris le membre de droite comme puissance de la même base.",
  "base-fraction": "Écris la base et le membre de droite comme puissances d'une même base (exposant négatif pour la fraction).",
  "comparer": "Écris les deux membres comme puissances d'une même base ; attention, si la base est entre 0 et 1, l'inégalité change de sens.",
  "erreur": "Le produit d'un nombre par une puissance n'est pas une puissance du produit : isole d'abord la puissance.",
  "meme-base-affine": "Écris le membre de droite comme puissance de la même base, puis égale les exposants.",
  "changement-variable": "L'une des puissances est le carré de l'autre : pose t égal à la plus petite, puis résous l'équation en t.",
  "deux-bases": "Écris chaque base comme puissance d'une même base, puis additionne les exposants du membre de gauche.",
  "doublement": "Chaque année le capital est multiplié par le même coefficient : écris le capital final en fonction du capital de départ.",
  "somme-puissances": "Les deux termes contiennent la même puissance : mets-la en évidence.",
}, { seul: 13 });
indicesForme("log", {
  "calcul": "Écris le nombre comme une puissance de la base : le logarithme est l'exposant.",
  "eq-def": "Si le logarithme en base b de x vaut n, alors x est b puissance n.",
  "log-fraction": "Écris la fraction comme une puissance de la base (exposant négatif).",
  "prop-simple": "Une différence de logarithmes de même base est le logarithme d'un quotient.",
  "eq-log-simple": "Par définition du logarithme, l'argument vaut la base puissance le membre de droite.",
  "erreur": "Le logarithme d'un carré n'est pas le produit de deux logarithmes : quelle propriété relie \\(\\log(a^2)\\) et \\(\\log(a)\\) ?",
  "exprimer": "Découpe l'expression : logarithme d'un quotient, puis d'une puissance (une racine est une puissance fractionnaire).",
  "log-base-inverse": "Écris la base et le nombre comme puissances de 2 : la base est une puissance négative.",
  "log-racine": "Écris la racine comme une puissance fractionnaire de la base.",
  "proprietes": "Une somme de logarithmes est le logarithme d'un produit.",
  "resoudre-10x": "Pour isoler l'exposant, applique le logarithme (ln pour la base e) aux deux membres.",
  "eq-exp-log": "Applique le logarithme aux deux membres, puis rassemble les termes en x.",
  "eq-log": "Écris chaque membre comme un seul logarithme de même base, puis égale les arguments ; vérifie le domaine.",
  "v27-log-base": "Écris la base et le nombre comme puissances d'une même base.",
  "v27-log-puiss": "Écris le coefficient comme exposant à l'intérieur du logarithme, puis regroupe en un seul logarithme.",
}, { seul: 13 });
indicesForme("logbase", {
  "calc-log2": "Change de base : le logarithme en base 2 est un quotient de deux logarithmes calculables à la machine.",
  "exacte": "Écris la base et le nombre comme puissances d'une même base.",
  "exacte-inverse": "Écris la base comme puissance du nombre : le logarithme est l'inverse de cet exposant.",
  "inverse": "Change de base : que vaut le logarithme de a en base b par rapport à celui de b en base a ?",
  "base-racine": "La racine est une puissance fractionnaire : écris la base et le nombre comme puissances de 2.",
  "calc-base-frac": "Change de base : quotient de deux logarithmes calculables à la machine (attention au signe).",
  "calculatrice": "L'exposant cherché est un logarithme en base 2 : change de base pour le calculer.",
  "exacte-composee": "Écris la base et le nombre comme puissances d'une même base.",
  "equation-base": "Applique le logarithme aux deux membres, puis rassemble les termes en x.",
  "produit-chaine": "Écris chaque logarithme comme un quotient de logarithmes naturels : des facteurs se simplifient.",
  "quotient": "Un quotient de logarithmes de même base est un logarithme de changement de base.",
  "somme-bases": "Écris les deux logarithmes dans la même base : un logarithme dans la base au carré vaut la moitié de celui dans la base.",
}, { seul: 13 });
indicesForme("polydiv", {
  "div-x2": "Pose la division : divise le terme de plus haut degré de A par celui de B pour obtenir le premier terme du quotient.",
  "quotient-xa": "Diviser par x + a : utilise le schéma de Horner avec −a.",
  "racine-test": "Calcule P pour chaque nombre proposé : une racine annule P.",
  "reste-xa": "Le reste de la division par \\(x + a\\) est la valeur de \\(P\\) en \\(-a\\).",
  "div-deg2-reste": "Pose la division : divise le terme de plus haut degré de A par celui de B ; continue jusqu'à un reste de degré plus petit que B.",
  "param-k": "Divisible par \\(x + a\\) signifie que \\(P\\) s'annule en \\(-a\\) : écris cette condition, il reste une équation en \\(k\\).",
  "quotient-reste": "Schéma de Horner avec 1 : n'oublie aucun coefficient (même nul).",
  "reste-puissance": "Le reste de la division par \\(x + 1\\) est la valeur de \\(P\\) en −1 : une puissance de −1 vaut 1 ou −1 selon la parité.",
  "divisible-deg2": "Trouve les zéros du diviseur : P doit s'annuler en chacun d'eux, cela donne deux équations.",
  "division-deg2": "Pose la division : divise le terme de plus haut degré de A par celui de B, puis continue.",
  "horner-2x": "Diviser par 2x − 1, c'est diviser par x − 1/2 puis par 2 : commence par le schéma de Horner avec 1/2.",
  "reste-deux": "Le reste de la division par x − r est la valeur de P en r : écris les deux conditions, puis résous le système.",
}, { seul: 13 });
indicesForme("polyexpr", {
  "a-par-f0": "Remplace x par 0 dans l'expression factorisée : il reste une équation en a.",
  "comportement": "Pour x très grand, seul compte le terme de plus haut degré : quel est son coefficient et son degré ?",
  "v27-poly2-val": "Écris f(x) avec ses zéros (un zéro double donne un facteur au carré) et le coefficient a, puis calcule.",
  "v27-poly-parab": "Remplace x par 0 dans l'expression factorisée : f(0) est l'ordonnée à l'origine.",
  "v27-poly-pt": "Remplace x et f(x) par les coordonnées du point : il reste une équation en a.",
  "modele-domaine": "Les longueurs de la boîte doivent rester positives : quelles conditions sur x ?",
  "modele-volume": "Fais un croquis : après la découpe, la base mesure (longueur − 2x) sur (largeur − 2x) et la hauteur vaut x.",
  "signe-intervalle": "Étudie le signe de chaque facteur sur l'intervalle (un carré est toujours positif), puis la règle des signes.",
  "zeros-point-valeur": "Écris \\(f(x) = a(x - x_1)(x - x_2)(x - x_3)\\) avec les zéros, puis trouve \\(a\\) avec le point.",
  "deg4-conditions": "Écris P(x) comme produit : facteurs des racines, x² + 1 et un coefficient a ; trouve a avec la valeur donnée.",
  "deux-conditions": "Remplace x par 0, puis par 2, dans l'expression : deux équations en b et c.",
  "trois-zeros-point": "Écris \\(f(x) = a(x - x_1)(x - x_2)(x - x_3)\\) avec les zéros, trouve \\(a\\) avec la valeur donnée, puis développe.",
  "zero-double-point": "Un zéro double donne un facteur au carré : écris f(x) avec a, trouve a avec le point, puis développe.",
}, { seul: 13 });
indicesForme("polyfact", {
  "evidence-simple": "Divise le second terme par le facteur mis en évidence.",
  "produit-nul": "Un produit est nul si l'un des facteurs est nul : résous chaque facteur séparément.",
  "valeur-P": "Remplace x par le nombre, puis respecte les priorités (puissances d'abord).",
  "zeros-facteurs": "Un produit est nul si l'un des facteurs est nul : résous chaque facteur séparément.",
  "bicarree": "Pose \\(t = x^2\\) : tu obtiens une équation du 2e degré en \\(t\\).",
  "bicarree-neg": "Pose t = x² ; une solution négative en t ne donne pas de x.",
  "bicarree-simple": "Pose \\(t = x^2\\) : tu obtiens une équation du 2e degré en \\(t\\).",
  "evidence-zeros": "Mets d'abord x en évidence, puis résous le trinôme qui reste.",
  "factor-complet": "Mets d'abord en évidence le facteur commun, puis cherche une racine évidente parmi les diviseurs du terme constant.",
  "racine-evidente": "Essaie les diviseurs du terme constant ; puis divise par x moins la racine trouvée.",
  "deg4-rationnelles": "Cherche d'abord les racines entières parmi les diviseurs du terme constant, puis divise.",
  "factor-deg4": "Cherche des racines évidentes parmi les diviseurs du terme constant ; le facteur qui reste peut n'avoir aucun zéro.",
  "racine-frac": "Cherche d'abord une racine entière parmi les diviseurs du terme constant, puis divise pour trouver les autres.",
  "tricarree": "Pose t = x³ : tu obtiens une équation du 2e degré en t.",
}, { seul: 13 });
indicesForme("trigassoc", {
  "assoc-cos180-alpha": "Place les deux angles sur le cercle trigonométrique : ils sont symétriques par rapport à l'axe vertical ; que devient l'abscisse ?",
  "assoc-cos360-alpha": "Place les deux angles sur le cercle trigonométrique : ils sont symétriques par rapport à l'axe horizontal ; que devient l'abscisse ?",
  "assoc-sin180+alpha": "Place les deux angles sur le cercle trigonométrique : ils sont diamétralement opposés ; que devient l'ordonnée ?",
  "assoc-sin-alpha": "Place les deux angles sur le cercle trigonométrique : ils sont symétriques par rapport à l'axe horizontal ; que devient l'ordonnée ?",
  "complementaire": "Deux angles complémentaires : le cosinus de l'un est le sinus de l'autre.",
  "compl-simple": "Deux angles complémentaires : le cosinus de l'un est le sinus de l'autre.",
  "assoc-deux": "Place l'angle sur le cercle : par rapport à α, le sinus garde-t-il sa valeur ou change-t-il de signe ?",
  "obtus": "Utilise sin² + cos² = 1 ; pour un angle obtus, le cosinus est négatif.",
  "reference": "Repère l'angle de référence (l'angle aigu avec l'axe horizontal) et le quadrant : le signe du cosinus en dépend.",
  "tan": "Calcule d'abord le cosinus avec sin² + cos² = 1 (angle aigu : positif), puis tan = sin ÷ cos.",
  "assoc-rad": "Exprime chaque terme à l'aide de sin x, en plaçant chaque angle sur le cercle.",
  "combinaison": "Exprime chaque terme à l'aide de sin α en plaçant chaque angle sur le cercle.",
  "expression": "Calcule d'abord sin² α avec sin² + cos² = 1.",
  "quadrant-1": "Utilise sin² + cos² = 1 ; dans le premier quadrant, le sinus est positif.",
  "quadrant-4": "Utilise sin² + cos² = 1 ; dans le quatrième quadrant, le sinus est négatif.",
}, { seul: 13 });
indicesForme("trigcercle", {
  "coord-axe": "Le point est sur un axe : place-le sur le cercle trigonométrique, ses coordonnées sont 0, 1 ou −1.",
  "deg-rad": "180° correspondent à π radians : quelle fraction de 180° vaut cet angle ?",
  "exact-simple": "Pense au triangle équilatéral coupé en deux (ou au demi-carré) pour retrouver la valeur.",
  "quadrant": "Compare l'angle avec 90°, 180° et 270°.",
  "rad-deg": "π radians valent 180° : remplace π par 180°.",
  "angle-cos": "Trouve d'abord l'angle aigu qui a ce cosinus, puis place l'angle dans le quadrant demandé.",
  "angle-sin": "Trouve d'abord l'angle aigu qui a ce sinus, puis place l'angle dans le quadrant demandé.",
  "arc": "Longueur d'un arc = rayon × angle en radians.",
  "coordonnees": "Abscisse = cosinus, ordonnée = sinus : trouve l'angle de référence et les signes selon le quadrant.",
  "cos-exact": "Trouve l'angle de référence (aigu), puis le signe du cosinus dans ce quadrant.",
  "sin-exact": "Trouve l'angle de référence (aigu), puis le signe du sinus dans ce quadrant.",
  "coord-rad": "Convertis l'angle en degrés si tu préfères, puis angle de référence et signes selon le quadrant.",
  "rad-tours": "Enlève des tours complets (2π) jusqu'à tomber dans [0 ; 2π[.",
  "tan-exact": "Trouve l'angle de référence, puis le signe de tan dans ce quadrant (sinus et cosinus de même signe ?).",
  "tours": "Enlève des tours complets de 360° jusqu'à tomber entre 0° et 360°.",
}, { seul: 13 });
indicesForme("trigeq", {
  "cos-pos": "Trouve l'angle de référence, puis les deux angles du cercle qui ont ce cosinus (symétriques par rapport à l'axe horizontal).",
  "isoler-cos": "Isole d'abord cos x, puis cherche les deux angles qui ont ce cosinus.",
  "isoler-sin": "Isole d'abord sin x, puis cherche les deux angles qui ont ce sinus.",
  "sin-pos": "Trouve l'angle de référence, puis les deux angles du cercle qui ont ce sinus (symétriques par rapport à l'axe vertical).",
  "valeurs-cles": "Sur le cercle trigonométrique, quels points ont cette abscisse (ou cette ordonnée) ?",
  "2cos+1": "Isole d'abord cos x ; la valeur est négative : dans quels quadrants ?",
  "2sin+1": "Isole d'abord sin x ; la valeur est négative : dans quels quadrants ?",
  "cos-neg": "Trouve l'angle de référence avec la valeur positive, puis les angles des quadrants où le cosinus est négatif.",
  "isoler2-cos": "Isole d'abord cos x, puis cherche les deux angles qui ont ce cosinus.",
  "isoler2-sin": "Isole d'abord sin x, puis cherche les deux angles qui ont ce sinus.",
  "sin=cos": "Divise par cos x : l'équation devient tan x = 1 (vérifie que cos x n'est pas nul).",
  "sin-neg": "Trouve l'angle de référence avec la valeur positive, puis les angles des quadrants où le sinus est négatif.",
  "sin-x-plus": "Pose u = l'angle entre parenthèses : résous pour u, puis reviens à x dans l'intervalle demandé.",
  "tan": "Trouve l'angle de référence, puis les angles où la tangente a ce signe (elle se répète tous les 180°).",
  "carre": "Prends la racine : le cosinus vaut la racine ou son opposé ; résous les deux équations.",
  "cos-intervalle": "Résous d'abord entre 0° et 360°, puis enlève 360° pour couvrir l'autre partie de l'intervalle.",
  "sin-egal-sin": "Deux sinus égaux : les angles sont égaux, ou supplémentaires (à 360° près) ; écris les deux cas.",
  "sin-kx": "Pose \\(u = 3x\\) : \\(u\\) parcourt un intervalle trois fois plus grand ; trouve toutes les valeurs de \\(u\\), puis divise.",
}, { seul: 13 });
indicesForme("trigeq2", {
  "modele-max-bassin": "Le sinus vaut au plus 1 : remplace-le par 1.",
  "modele-max-serre": "Le sinus vaut au plus 1 : remplace-le par 1.",
  "modele-min-bassin": "Le sinus vaut au moins −1 : remplace-le par −1.",
  "modele-min-serre": "Le sinus vaut au moins −1 : remplace-le par −1.",
  "periode-h": "Le sinus fait un tour complet quand son angle augmente de 360° : de combien t doit-il augmenter ?",
  "periode-min": "Le sinus fait un tour complet quand son angle augmente de 360° : de combien t doit-il augmenter ?",
  "valeur-modele": "Remplace t, calcule l'angle, puis son sinus (valeur connue).",
  "double-cos": "Pose u = 2x : u parcourt un intervalle deux fois plus grand ; trouve toutes les valeurs de u, puis divise par 2.",
  "double-sin": "Pose u = 2x : u parcourt un intervalle deux fois plus grand ; trouve toutes les valeurs de u, puis divise par 2.",
  "port-hauteur": "Remplace t par l'heure, calcule l'angle, puis son sinus.",
  "port-heure": "Marée haute : le sinus vaut 1 ; pour quel angle ? Déduis t.",
  "sinusoide-a": "L'amplitude est la moitié de l'écart entre le maximum et le minimum.",
  "sinusoide-d": "La valeur d est au milieu entre le maximum et le minimum.",
  "triple-sin": "Pose \\(u = 3x\\) : \\(u\\) parcourt un intervalle trois fois plus grand ; trouve toutes les valeurs de \\(u\\), puis divise.",
  "cos-bx-0": "Pose u = l'angle entre parenthèses : u parcourt un intervalle plus grand ; trouve toutes les valeurs de u, puis divise.",
  "port-equation": "Isole le sinus, puis trouve les angles qui ont cette valeur ; reviens à t dans le premier cycle.",
  "roue-max": "L'axe donne la hauteur moyenne, le rayon l'amplitude : la cabine est au plus haut quand le sinus (ou cosinus) vaut son maximum.",
  "roue-min": "L'axe donne la hauteur moyenne, le rayon l'amplitude : la cabine est au plus bas quand le sinus (ou cosinus) vaut son minimum.",
}, { seul: 13 });
indicesForme("trigfn", {
  "amplitude": "L'amplitude est le coefficient devant le sinus (en valeur absolue).",
  "extremum": "Le cosinus vaut au plus 1 : remplace-le par 1.",
  "periode-deg": "La période de cos(x) est 360° ; le facteur devant x divise la période.",
  "position-max": "Avec un coefficient négatif, f est maximale quand le sinus est minimal : pour quel angle ?",
  "position-min": "f est minimale quand le cosinus est minimal (signe du coefficient) : pour quel angle ?",
  "amplitude-neg": "Le cosinus varie entre −1 et 1 ; avec le coefficient négatif, quelle valeur du cosinus donne le maximum ?",
  "image": "Remplace x par l'angle, utilise la valeur connue du sinus, puis calcule.",
  "periode-rad": "La période de sin(x) est 2π ; le facteur devant x divise la période.",
  "zero-rad": "Le sinus s'annule quand son angle vaut 0, π, 2π… : écris cette condition et isole x.",
  "max-min-a": "L'amplitude a est la moitié de l'écart entre le maximum et le minimum.",
  "max-min-d": "d est au milieu entre le maximum et le minimum.",
  "max-sin": "Le sinus vaut 1 pour 90° : écris que l'angle vaut 90° et isole x.",
  "min-cos": "Le cosinus vaut −1 pour 180° : écris que l'angle vaut 180° et isole x.",
  "periode-param": "Période de sin(bx) = 2π ÷ b : écris l'égalité avec la période voulue.",
  "zeros": "Combien de périodes tiennent dans l'intervalle ? Le sinus s'annule deux fois par période (compte les bords).",
}, { seul: 13 });
