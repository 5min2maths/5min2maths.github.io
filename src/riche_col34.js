// 3e et 4e Collège (24.11) : sujets de préparation riches des chapitres de 3e (dérivation) et de 4e (intégration,
// logarithme et exponentielle, algèbre linéaire, probabilités). Problèmes à plusieurs étapes modelés sur les épreuves
// de maturité gymnasiale (Collège de Genève, niveau normal MA1) : modéliser, dériver, optimiser, interpréter.
// Calculatrice autorisée, valeurs exactes quand elles sont simples. Outils communs : RX (riche_mp2.js).
// Banques réservées au Collège (track: "col"). Paquet de chargement « 14 » (build.py).
(function () {
  const { N, A, pk, FR, lin, sg, par, X, ul, who, VF } = RX;
  const FRp = (v) => FR(v).replace(/\\frac\{(\d+)\}\{(\d+)\}/, "$1/$2"); /* forme tapée d'une fraction */
  // Polynôme (coefficients du plus haut degré au terme constant).
  const poly = (c, x = "x") => { const n = c.length - 1; let s = ""; c.forEach((a, i) => { const e = n - i; if (Math.abs(a) < 1e-12) return; const mono = e === 0 ? FR(Math.abs(a)) : (Math.abs(Math.abs(a) - 1) < 1e-12 ? "" : FR(Math.abs(a))) + x + (e > 1 ? "^{" + e + "}" : ""); s += s ? (a < 0 ? " - " : " + ") + mono : (a < 0 ? "-" : "") + mono; }); return s || "0"; };
  const pv = (c, x) => c.reduce((s, a) => s * x + a, 0);
  const fac = (r, x = "x") => "(" + x + (r < 0 ? " + " + FR(-r) : " - " + FR(r)) + ")";
  const pt = (x, y) => "(" + FR(x) + " \\,;\\, " + FR(y) + ")";
  const mX = (m) => "\\begin{pmatrix} " + FR(m[0][0]) + " & " + FR(m[0][1]) + " \\\\ " + FR(m[1][0]) + " & " + FR(m[1][1]) + " \\end{pmatrix}";
  const mul = (P, Q) => [[P[0][0] * Q[0][0] + P[0][1] * Q[1][0], P[0][0] * Q[0][1] + P[0][1] * Q[1][1]], [P[1][0] * Q[0][0] + P[1][1] * Q[1][0], P[1][0] * Q[0][1] + P[1][1] * Q[1][1]]];
  const det = (P) => P[0][0] * P[1][1] - P[0][1] * P[1][0];
  const col = (a, b) => "\\begin{pmatrix} " + FR(a) + " \\\\ " + FR(b) + " \\end{pmatrix}";
  const nzm = (a, b) => [[R.nz(a, b), R.nz(a, b)], [R.nz(a, b), R.nz(a, b)]];
  const E = Math.E;
  const yT = (b) => (b < 0 ? " - " : " + ") + (Math.abs(b) === 1 ? "" : Math.abs(b)) + "y"; /* « + 3y », « - y » */

  // ===================== 3e · Dérivation =====================
  const EXD = [
    // Tangentes à une parabole
    () => { let a, b, c, x0, xk, m, y0, k;
      do { a = pk([2, 3]); b = R.nz(-8, 8); c = R.nz(-6, 6); x0 = pk([1, 2, 3]); xk = x0 + pk([-3, -2, 2]); m = 2 * a * x0 + b; y0 = a * x0 * x0 + b * x0 + c; k = 2 * a * xk + b; }
      while (Math.abs(m) <= 1 || y0 === 0 || c === a * x0 * x0 || xk === 0 || Math.abs(k) <= 1 || k === m);
      const p = c - a * x0 * x0, xh = -b / (2 * a), yh = c - (b * b) / (4 * a), h = pk([-3, 2, 5]);
      return X({ id: "tangente", lv: 1, titre: "Tangentes à une parabole",
        q: "Soit " + M("f(x) = " + poly([a, b, c])) + ".",
        parts: [{ label: "Calcule " + M("f'(x)") + ".", pts: 1 }, { label: "Donne l'équation de la tangente au point d'abscisse " + M(x0) + ".", pts: 2 }, { label: "En quel point la tangente est-elle horizontale ?", pts: 1 }, { label: "En quel point la tangente est-elle parallèle à la droite " + M("d : y = " + lin(k, h)) + " ?", pts: 1 }],
        sol: ul([M("f'(x) = " + lin(2 * a, b)) + ".", M("f(" + x0 + ") = " + y0) + " et " + M("f'(" + x0 + ") = " + m) + ", donc " + M("y = " + FR(m) + "(x - " + x0 + ")" + sg(y0)) + ", soit " + M("y = " + lin(m, p)) + ".", M("f'(x) = 0") + " pour " + M("x = " + FR(xh)) + " : point " + M(pt(xh, yh)) + " (le sommet).", "Même pente " + M(k) + " : " + M(lin(2 * a, b) + " = " + k) + " donne " + M("x = " + xk) + ", point " + M(pt(xk, a * xk * xk + b * xk + c)) + "."]),
        chk: [[m, N(m)], [p, N(p)], [xh, FRp(xh)], [xk, N(xk)]] }); },
    // Étude d'une fonction de degré 3
    () => { let al, be, r, P, Q, fA, fB;
      do { [al, be] = pk([[-1, 3], [-3, 1], [1, 5], [-5, -1], [-2, 4], [-4, 2], [2, 4], [-4, -2]]); r = R.nz(-8, 8); P = (-3 * (al + be)) / 2; Q = 3 * al * be; fA = pv([1, P, Q, r], al); fB = pv([1, P, Q, r], be); } while (fA === 0 || fB === 0);
      const cnt = fB > 0 || fA < 0 ? 1 : 3;
      return X({ id: "variations", lv: 2, titre: "Étude d'une fonction de degré 3",
        q: "Soit " + M("f(x) = " + poly([1, P, Q, r])) + ".",
        parts: [{ label: "Calcule " + M("f'(x)") + " et factorise-la.", pts: 1 }, { label: "Dresse le tableau de signes de " + M("f'") + " et le tableau de variations de " + M("f") + ".", pts: 2 }, { label: "Donne les extrema locaux de " + M("f") + " (abscisse et valeur).", pts: 1 }, { label: "Combien de solutions l'équation " + M("f(x) = 0") + " a-t-elle ? Justifie avec le tableau.", pts: 1 }],
        sol: ul([M("f'(x) = " + poly([3, 2 * P, Q]) + " = 3" + fac(al) + fac(be)) + ".", M("f'") + " est positive à l'extérieur des racines, négative entre elles : " + M("f") + " croît sur " + M("]-\\infty \\,;\\, " + al + "]") + ", décroît sur " + M("[" + al + " \\,;\\, " + be + "]") + ", croît sur " + M("[" + be + " \\,;\\, +\\infty[") + ".", "Maximum local " + M("f(" + al + ") = " + fA) + ", minimum local " + M("f(" + be + ") = " + fB) + ".", cnt === 3 ? "Le maximum local est positif et le minimum local négatif : la courbe traverse l'axe sur chacun des trois intervalles, donc 3 solutions." : (fB > 0 ? "Le minimum local est positif : la courbe ne coupe l'axe qu'avant " + M(al) : "Le maximum local est négatif : la courbe ne coupe l'axe qu'après " + M(be)) + ", donc 1 solution."]),
        chk: [[fA, N(fA)], [fB, N(fB)], [cnt, String(cnt)]] }); },
    // La boîte en carton
    () => { const [L, l, xs] = pk([[16, 10, 2], [24, 9, 2], [21, 16, 3], [45, 24, 5], [40, 25, 5]]), x2 = (L * l) / (12 * xs), Vm = xs * (L - 2 * xs) * (l - 2 * xs), V1 = (L - 2) * (l - 2);
      return X({ id: "optimderiv", lv: 2, titre: "La boîte en carton",
        q: "Dans une plaque de carton de " + M(L) + " cm sur " + M(l) + " cm, on découpe un carré de côté " + M("x") + " cm à chaque coin, puis on plie les bords pour obtenir une boîte sans couvercle.",
        parts: [{ label: "Exprime le volume " + M("V(x)") + " de la boîte ; pour quelles valeurs de " + M("x") + " a-t-il un sens ? Calcule " + M("V(1)") + ".", pts: 1 }, { label: "Calcule " + M("V'(x)") + ".", pts: 1 }, { label: "Pour quelle valeur de " + M("x") + " le volume est-il maximal ? Justifie.", pts: 2 }, { label: "Quel est ce volume maximal ?", pts: 1 }],
        sol: ul([M("V(x) = x(" + L + " - 2x)(" + l + " - 2x)") + " pour " + M("0 \\lt x \\lt " + FR(l / 2)) + " ; " + M("V(1) = " + N(V1)) + " cm³.", "En développant, " + M("V(x) = " + poly([4, -2 * (L + l), L * l, 0])) + ", donc " + M("V'(x) = " + poly([12, -4 * (L + l), L * l])) + ".", M("V'(x) = 0") + " pour " + M("x = " + xs) + " ou " + M("x = " + FR(x2)) + " ; la seconde est hors du domaine. " + M("V'") + " passe de + à − en " + M(xs) + " : maximum.", M("V(" + xs + ") = " + xs + " \\cdot " + (L - 2 * xs) + " \\cdot " + (l - 2 * xs) + " = " + N(Vm)) + " cm³."]),
        chk: [[V1, N(V1)], [xs, N(xs)], [x2, FRp(x2)], [Vm, N(Vm)]] }); },
    // Le coût moyen
    () => { const a = pk([2, 3, 5]), n = pk([10, 20, 30]), b = pk([40, 60, 80]), c = a * n * n, m = 2 * a * n + b;
      return X({ id: "derivprodquot", lv: 3, titre: "Le coût moyen",
        q: "Une entreprise fabrique " + M("q") + " objets par jour ; le coût total (en CHF) est " + M("C(q) = " + a + "q^2 + " + b + "q + " + N(c)) + ". Le coût moyen par objet est " + M("CM(q) = \\frac{C(q)}{q}") + " et le coût marginal est " + M("C'(q)") + ".",
        parts: [{ label: "Calcule le coût moyen pour " + M(n / 2) + " objets.", pts: 1 }, { label: "Calcule " + M("CM'(q)") + " avec la règle du quotient.", pts: 1 }, { label: "Quelle production minimise le coût moyen ? Quel est ce coût moyen minimal ?", pts: 2 }, { label: "Calcule le coût marginal pour cette production. Que constates-tu ?", pts: 1 }],
        sol: ul([M("CM(" + n / 2 + ") = \\frac{C(" + n / 2 + ")}{" + n / 2 + "} = " + N((a * n * n) / 4 + (b * n) / 2 + c) + " \\div " + n / 2 + " = " + N((a * n) / 2 + b + (2 * c) / n)) + " CHF.", M("CM'(q) = \\frac{C'(q) \\cdot q - C(q)}{q^2} = \\frac{(" + 2 * a + "q + " + b + ")q - (" + a + "q^2 + " + b + "q + " + N(c) + ")}{q^2} = \\frac{" + a + "q^2 - " + N(c) + "}{q^2}") + ".", M("CM'(q) = 0") + " pour " + M("q^2 = " + n * n) + ", " + M("q = " + n) + " (q > 0) ; " + M("CM'") + " passe de − à + : minimum " + M("CM(" + n + ") = " + a * n + " + " + b + " + " + a * n + " = " + m) + " CHF.", M("C'(q) = " + 2 * a + "q + " + b) + ", " + M("C'(" + n + ") = " + m) + " : au minimum du coût moyen, coût moyen et coût marginal sont égaux."]),
        chk: [[(a * n) / 2 + b + (2 * c) / n, N((a * n) / 2 + b + (2 * c) / n)], [n, N(n)], [m, N(m)]] }); },
    // Le point le plus proche
    () => { const p = pk([2.5, 6.5, 12.5]), xs = p - 0.5, d = Math.sqrt(p - 0.25);
      return X({ id: "derivcomp", lv: 3, titre: "Le point le plus proche",
        q: "On cherche le point " + M("M(x \\,;\\, \\sqrt{x})") + " de la courbe " + M("y = \\sqrt{x}") + " le plus proche du point " + M("P(" + N(p) + " \\,;\\, 0)") + ".",
        parts: [{ label: "Exprime la distance " + M("d(x) = PM") + " en fonction de " + M("x") + ".", pts: 1 }, { label: "Calcule " + M("d'(x)") + " (dérivée d'une composée).", pts: 2 }, { label: "Pour quelle valeur de " + M("x") + " la distance est-elle minimale ? Quelle est cette distance ?", pts: 1 }, { label: "Vérifie que " + M("(PM)") + " est alors perpendiculaire à la tangente à la courbe en " + M("M") + ".", pts: 1 }],
        sol: ul([M("d(x) = \\sqrt{(x - " + N(p) + ")^2 + x} = \\sqrt{" + poly([1, -(2 * p - 1), p * p]) + "}") + ".", M("d'(x) = \\frac{2x - " + N(2 * p - 1) + "}{2\\sqrt{" + poly([1, -(2 * p - 1), p * p]) + "}}") + " : on dérive la racine, puis on multiplie par la dérivée de l'intérieur.", M("d'(x) = 0") + " pour " + M("x = " + N(xs)) + " (le signe passe de − à +) ; " + M("d = \\sqrt{" + N(xs * xs - 2 * p * xs + p * p + xs) + "} = " + N(d)) + ".", "Pente de la tangente : " + M("\\frac{1}{2\\sqrt{" + N(xs) + "}}") + " ; pente de " + M("(PM)") + " : " + M("\\frac{\\sqrt{" + N(xs) + "}}{" + N(xs) + " - " + N(p) + "} = -2\\sqrt{" + N(xs) + "}") + ". Produit : " + M("-1") + ", donc perpendiculaires."]),
        chk: [[xs, N(xs)], [d, N(d)]] }); },
    // La balle lancée
    () => { const v0 = pk([15, 20, 25]), [t1, t2] = pk([[0.5, 1], [1, 1.5], [0.5, 2]]), h = (t) => 1.5 + v0 * t - 5 * t * t, av = v0 - 5 * (t1 + t2), vi = v0 - 10 * t1, T = v0 / 10, hm = h(T);
      return X({ id: "nbderive", lv: 1, titre: "La balle lancée",
        q: "Une balle est lancée vers le haut ; sa hauteur (en m) après " + M("t") + " secondes est " + M("h(t) = 1{,}5 + " + v0 + "t - 5t^2") + ".",
        parts: [{ label: "Calcule sa vitesse moyenne entre " + M("t = " + N(t1)) + " s et " + M("t = " + N(t2)) + " s.", pts: 1 }, { label: "Calcule sa vitesse instantanée à " + M("t = " + N(t1)) + " s avec la définition du nombre dérivé.", pts: 2 }, { label: "À quel instant la balle est-elle au plus haut ? À quelle hauteur ?", pts: 2 }],
        sol: ul([M("\\frac{h(" + N(t2) + ") - h(" + N(t1) + ")}{" + N(t2) + " - " + N(t1) + "} = \\frac{" + N(h(t2)) + " - " + N(h(t1)) + "}{" + N(t2 - t1) + "} = " + N(av)) + " m/s.", M("\\frac{h(" + N(t1) + " + k) - h(" + N(t1) + ")}{k} = " + N(vi) + " - 5k") + " (après simplification par " + M("k") + "), qui tend vers " + M(N(vi)) + " m/s quand " + M("k \\to 0") + ".", M("h'(t) = " + v0 + " - 10t = 0") + " pour " + M("t = " + N(T)) + " s ; " + M("h(" + N(T) + ") = " + N(hm)) + " m."]),
        chk: [[av, N(av)], [vi, N(vi)], [T, N(T)], [hm, N(hm)]] }); },
  ];
  const RAISOND = [
    () => { const k = pk([2, 3, 4, 5]), w = who();
      return X({ id: "derivprodquot", lv: 1, titre: "Trouve l'erreur",
        q: "Pour " + M("f(x) = x^2(x - " + k + ")") + ", " + w + " écrit : « " + M("f'(x) = 2x \\cdot 1 = 2x") + " ».",
        parts: [{ label: "Développe " + M("f(x)") + ", dérive, et compare.", pts: 1 }, { label: "Refais le calcul avec la règle du produit ; calcule " + M("f'(1)") + ".", pts: 1 }],
        sol: ul([M("f(x) = x^3 - " + k + "x^2") + ", donc " + M("f'(x) = 3x^2 - " + 2 * k + "x") + " : " + w + " a multiplié les dérivées, ce qui est faux.", M("(uv)' = u'v + uv' = 2x(x - " + k + ") + x^2 \\cdot 1 = 3x^2 - " + 2 * k + "x") + " ; " + M("f'(1) = " + (3 - 2 * k)) + "."]),
        chk: [[3 - 2 * k, N(3 - 2 * k)]] }); },
    () => { const a = pk([1, 2, 3]), c = pk([-3, 3, 5]), w = who(), p = c - a * a;
      return X({ id: "tangente", lv: 2, titre: "Trouve l'erreur",
        q: "Tangente à " + M("f(x) = x^2" + sg(c)) + " au point d'abscisse " + M(a) + ". " + w + " écrit : « " + M("f'(" + a + ") = " + 2 * a) + " et " + M("f(" + a + ") = " + (a * a + c)) + ", donc la tangente est " + M("y = " + lin(2 * a, a * a + c)) + " ».",
        parts: [{ label: "Cette droite passe-t-elle par le point de contact ? Où est l'erreur ?", pts: 1 }, { label: "Donne la bonne équation.", pts: 1 }],
        sol: ul(["En " + M("x = " + a) + ", la droite donne " + M(2 * a * a + a * a + c) + ", pas " + M(a * a + c) + " : " + w + " a oublié le " + M("(x - " + a + ")") + " de la formule.", M("y = " + 2 * a + "(x - " + a + ")" + sg(a * a + c) + " = " + lin(2 * a, p)) + "."]),
        chk: [[p, N(p)]] }); },
    () => VF("variations", 2, [["« Si " + M("f'(a) = 0") + ", alors " + M("f") + " a un extremum en " + M("a") + ". »", false, "Contre-exemple : " + M("f(x) = x^3") + " en 0, " + M("f'") + " ne change pas de signe."],
      ["« Si " + M("f'(x) > 0") + " sur un intervalle, " + M("f") + " y est croissante. »", true, "C'est le lien entre le signe de la dérivée et les variations."],
      ["« La dérivée de " + M("(2x + 1)^3") + " est " + M("3(2x + 1)^2") + ". »", false, "Il manque le facteur 2 (dérivée de l'intérieur) : " + M("6(2x + 1)^2") + "."],
      ["« " + M("\\left(\\frac{1}{x}\\right)' = \\frac{1}{x^2}") + ". »", false, M("\\left(x^{-1}\\right)' = -x^{-2} = -\\frac{1}{x^2}") + "."],
      ["« Le taux de variation moyen de " + M("f") + " entre " + M("a") + " et " + M("b") + " est la pente de la sécante. »", true, "C'est " + M("\\frac{f(b) - f(a)}{b - a}") + ", la pente de la droite qui relie les deux points."],
      ["« La tangente au point d'abscisse " + M("a") + " a pour équation " + M("y = f'(a)(x - a) + f(a)") + ". »", true, "Pente " + M("f'(a)") + ", elle passe par " + M("(a \\,;\\, f(a))") + "."],
      ["« La dérivée d'un produit est le produit des dérivées. »", false, M("\\((uv)' = u'v + uv'\\)") + " ; contre-exemple : " + M("(x \\cdot x)' = 2x \\neq 1") + "."]]),
  ];

  // ===================== 4e · Intégration =====================
  const EXI = [
    // La distance de freinage
    () => { const [v0, a] = pk([[20, 4], [24, 6], [30, 5], [25, 5], [28, 4]]), T = v0 / a, dist = (v0 * v0) / (2 * a), d1 = v0 - a / 2;
      return X({ id: "primitives", lv: 1, titre: "La distance de freinage",
        q: "Une voiture roule à " + M(v0 + "\\ \\text{m/s}") + " ; elle freine, et sa vitesse vaut alors " + M("v(t) = " + v0 + " - " + a + "t") + " (en m/s, " + M("t") + " en secondes depuis le début du freinage).",
        parts: [{ label: "Trouve la distance " + M("d(t)") + " parcourue depuis le début du freinage (" + M("d(0) = 0") + ").", pts: 1 }, { label: "Quelle distance parcourt-elle pendant la première seconde ?", pts: 1 }, { label: "Au bout de combien de temps s'arrête-t-elle ? Quelle est sa distance de freinage ?", pts: 2 }, { label: "À quelle vitesse roulait-elle, en km/h ?", pts: 1 }],
        sol: ul([M("d") + " est la primitive de " + M("v") + " qui s'annule en 0 : " + M("d(t) = " + v0 + "t - " + FR(a / 2) + "t^2") + ".", M("d(1) = " + v0 + " - " + FR(a / 2) + " = " + N(d1)) + " m.", M("v(t) = 0") + " pour " + M("t = " + N(T)) + " s ; " + M("d(" + N(T) + ") = " + N(dist)) + " m.", M(v0 + " \\cdot 3{,}6 = " + N(v0 * 3.6)) + " km/h."]),
        chk: [[d1, N(d1)], [T, N(T)], [dist, N(dist)], [v0 * 3.6, N(v0 * 3.6)]] }); },
    // Aire entre une parabole et une droite
    () => { let r1, w, r2, m, p, B, C;
      do { r1 = pk([-3, -2, -1, 1, 2]); w = pk([2, 3, 4, 6]); r2 = r1 + w; m = pk([-2, -1, 1, 2, 3]); p = R.nz(-4, 4); B = r1 + r2 + m; C = p - r1 * r2; } while (r2 === 0 || r2 === 1 || B === 0 || C === 0);
      const ar = w ** 3 / 6, mid = (w * w) / 4;
      return X({ id: "aireint", lv: 2, titre: "Entre une parabole et une droite",
        q: "On donne " + M("f(x) = " + poly([-1, B, C])) + " et " + M("g(x) = " + lin(m, p)) + ".",
        parts: [{ label: "Calcule les abscisses des points d'intersection des deux courbes.", pts: 2 }, { label: "Entre ces abscisses, quelle courbe est au-dessus ? Justifie.", pts: 1 }, { label: "Calcule l'aire du domaine compris entre les deux courbes.", pts: 2 }],
        sol: ul([M("f(x) - g(x) = " + poly([-1, r1 + r2, -r1 * r2]) + " = -" + fac(r1) + fac(r2)) + " : intersections en " + M("x = " + r1) + " et " + M("x = " + r2) + ".", "Au milieu, " + M("f - g") + " vaut " + M(FR(mid) + " > 0") + " : la parabole est au-dessus.", M("\\int_{" + r1 + "}^{" + r2 + "} \\left(" + poly([-1, r1 + r2, -r1 * r2]) + "\\right) dx = " + FR(ar)) + "."]),
        chk: [[r1, N(r1)], [r2, N(r2)], [mid, FRp(mid)], [ar, FRp(ar)]] }); },
    // Le débit d'un ruisseau
    () => { const [k, T] = pk([[1, 6], [2, 6], [3, 4], [3, 8], [1, 12]]), r0 = pk([5, 8, 10, 12]), mx = (k * T * T) / 4 + r0, vol = (k * T ** 3) / 6 + r0 * T, moy = (k * T * T) / 6 + r0;
      return X({ id: "integrale", lv: 2, titre: "Le débit d'un ruisseau",
        q: "Pendant une averse de " + M(T) + " heures, le débit d'un ruisseau (en m³ par heure) vaut " + M("r(t) = " + poly([-k, k * T, r0], "t")) + ", pour " + M("0 \\le t \\le " + T) + ".",
        parts: [{ label: "Quel est le débit au début et à la fin de l'averse ?", pts: 1 }, { label: "Quand le débit est-il maximal ? Que vaut-il ?", pts: 1 }, { label: "Quel volume d'eau s'est écoulé pendant l'averse ?", pts: 2 }, { label: "Quel est le débit moyen ? Compare-le au débit maximal.", pts: 1 }],
        sol: ul([M("r(0) = r(" + T + ") = " + r0) + " m³/h.", M("r'(t) = " + lin(-2 * k, k * T).replace(/x/g, "t") + " = 0") + " pour " + M("t = " + N(T / 2)) + " h ; " + M("r(" + N(T / 2) + ") = " + N(mx)) + " m³/h.", M("\\int_0^{" + T + "} r(t)\\,dt = \\left[" + poly([-k / 3, (k * T) / 2, r0, 0], "t") + "\\right]_0^{" + T + "} = " + N(vol)) + " m³.", M(N(vol) + " \\div " + T + " = " + N(moy)) + " m³/h, nettement moins que le maximum " + M(N(mx)) + "."]),
        chk: [[T / 2, N(T / 2)], [mx, N(mx)], [vol, N(vol)], [moy, N(moy)]] }); },
    // Le vase
    () => { const a = pk([1, 2, 3]), h = pk([6, 8, 10, 12]), Vp = (a * h * h) / 2, rr = Math.sqrt(a * h), hh = h / Math.SQRT2;
      return X({ id: "volrev", lv: 3, titre: "Le vase",
        q: "Un vase est obtenu en faisant tourner la courbe " + M("y = \\sqrt{" + (a === 1 ? "" : a) + "x}") + " autour de l'axe des abscisses, pour " + M("x") + " de 0 à " + M(h) + " (en cm). L'axe des " + M("x") + " est l'axe du vase, posé verticalement sur sa pointe.",
        parts: [{ label: "Calcule le volume du vase (valeur exacte, puis au cm³ près).", pts: 2 }, { label: "Quel est le rayon de l'ouverture (au centième) ?", pts: 1 }, { label: "On remplit le vase à moitié (en volume). À quelle hauteur l'eau arrive-t-elle (au millimètre) ? Pourquoi pas à " + M(h / 2) + " cm ?", pts: 2 }],
        sol: ul([M("V = \\pi \\int_0^{" + h + "} " + (a === 1 ? "" : a) + "x\\,dx = \\pi \\cdot \\frac{" + (a === 1 ? "" : a + " \\cdot ") + h + "^2}{2} = " + N(Vp) + "\\pi \\approx " + A(Vp * Math.PI, 0)) + " cm³.", M("y(" + h + ") = \\sqrt{" + a * h + "} \\approx " + A(rr, 2)) + " cm.", "Jusqu'à la hauteur " + M("x") + " : " + M("\\pi \\frac{" + (a === 1 ? "" : a) + "x^2}{2} = \\frac{" + N(Vp) + "\\pi}{2}") + ", donc " + M("x^2 = " + (h * h) / 2) + ", " + M("x = \\frac{" + h + "}{\\sqrt{2}} \\approx " + A(hh, 1)) + " cm. Le vase s'évase vers le haut : la moitié du volume est dans la partie haute, plus large."]),
        chk: [[Vp * Math.PI, A(Vp * Math.PI, 0), 1], [rr, A(rr, 2), 0.01], [hh, A(hh, 1), 0.1]] }); },
    // La parabole d'Archimède
    () => { const n = pk([2, 3]), ar = (4 * n ** 3) / 3, tg = n === 2 ? 36 : FR(32 / 3), at = n === 2 ? 9 : 4;
      return X({ id: "aireint", lv: 3, titre: "La parabole d'Archimède",
        q: "Soit " + M("f(x) = " + n * n + " - x^2") + ", et plus généralement " + M("f_a(x) = a - x^2") + " avec " + M("a > 0") + ".",
        parts: [{ label: "Calcule les zéros de " + M("f") + " et l'aire du domaine compris entre sa courbe et l'axe des abscisses.", pts: 2 }, { label: "Vérifie que cette aire vaut les deux tiers de celle du rectangle qui entoure le domaine (Archimède).", pts: 1 }, { label: "Exprime l'aire " + M("S(a)") + " pour " + M("f_a") + " et trouve " + M("a") + " pour que l'aire vaille " + M(tg) + ".", pts: 2 }],
        sol: ul(["Zéros " + M("\\pm " + n) + " ; " + M("\\int_{-" + n + "}^{" + n + "} (" + n * n + " - x^2)\\,dx = \\left[" + n * n + "x - \\frac{x^3}{3}\\right]_{-" + n + "}^{" + n + "} = " + FR(ar)) + ".", "Rectangle " + M(2 * n + " \\times " + n * n) + ", aire " + M(2 * n ** 3) + " ; " + M("\\frac{2}{3} \\cdot " + 2 * n ** 3 + " = " + FR(ar)) + " ✓.", M("S(a) = \\frac{4}{3} a\\sqrt{a}") + " (zéros " + M("\\pm\\sqrt{a}") + ") ; " + M("\\frac{4}{3}a\\sqrt{a} = " + tg) + " donne " + M("a\\sqrt{a} = " + (at * Math.sqrt(at))) + ", " + M("a = " + at) + "."]),
        chk: [[n, N(n)], [ar, FRp(ar)], [at, N(at)]] }); },
  ];
  const RAISONI = [
    () => { let a, b; do { a = pk([1, 2, 3]); b = pk([2, 3, 4]); } while (a === b); const w = who(), I = (b * b - a * a) / 2, S = (a * a + b * b) / 2;
      return X({ id: "aireint", lv: 1, titre: "Trouve l'erreur",
        q: "Pour l'aire entre la droite " + M("y = x") + " et l'axe des abscisses, de " + M("x = -" + a) + " à " + M("x = " + b) + ", " + w + " calcule " + M("\\int_{-" + a + "}^{" + b + "} x\\,dx = " + FR(I)) + ".",
        parts: [{ label: "Pourquoi n'est-ce pas l'aire ? Fais un croquis.", pts: 1 }, { label: "Calcule l'aire correcte.", pts: 1 }],
        sol: ul(["Sur " + M("[-" + a + " \\,;\\, 0]") + " la droite est sous l'axe : ce morceau compte négativement dans l'intégrale.", M("\\left|\\int_{-" + a + "}^{0} x\\,dx\\right| + \\int_0^{" + b + "} x\\,dx = " + FR((a * a) / 2) + " + " + FR((b * b) / 2) + " = " + FR(S)) + "."]),
        chk: [[S, FRp(S)]] }); },
    () => VF("integrale", 2, [["« " + M("\\int_a^b f(x)\\,dx") + " est toujours l'aire sous la courbe. »", false, "Seulement si " + M("f \\ge 0") + " ; les parties sous l'axe comptent négativement."],
      ["« Deux primitives d'une même fonction diffèrent d'une constante. »", true, "Leur différence a une dérivée nulle."],
      ["« " + M("\\int_1^3 2x\\,dx = 8") + ". »", true, M("3^2 - 1^2 = 8") + "."],
      ["« Une primitive de " + M("\\cos x") + " est " + M("-\\sin x") + ". »", false, M("(\\sin x)' = \\cos x") + " : c'est " + M("\\sin x") + "."],
      ["« " + M("\\int_a^b f(x)\\,dx = -\\int_b^a f(x)\\,dx") + ". »", true, "Échanger les bornes change le signe."],
      ["« Le volume de révolution vaut " + M("\\pi\\int_a^b f(x)\\,dx") + ". »", false, "On intègre " + M("f(x)^2") + " : " + M("\\pi\\int_a^b f(x)^2\\,dx") + "."]]),
  ];

  // ===================== 4e · Logarithme et exponentielle =====================
  const EXL = [
    // Trois équations
    () => { const c = pk([5, 7, 10, 12]), a = pk([2, 3]), b = pk([1, 2, 4]), k = pk([1, 2, 3]), [p, q] = pk([[2, 3], [2, 5], [3, 4], [2, 4], [3, 5]]);
      const x1 = (Math.log(c) + b) / a, x2 = (Math.exp(k) + 1) / 2;
      return X({ id: "lnexp", lv: 1, titre: "Trois équations",
        q: "Résous les équations suivantes (valeur exacte, puis au millième).",
        parts: [{ label: M("e^{" + a + "x - " + b + "} = " + c), pts: 1 }, { label: M("\\ln(2x - 1) = " + k), pts: 1 }, { label: M("e^{2x} - " + (p + q) + "e^x + " + p * q + " = 0") + " (pose " + M("X = e^x") + ").", pts: 2 }],
        sol: ul([M(a + "x - " + b + " = \\ln " + c) + ", " + M("x = \\frac{\\ln " + c + " + " + b + "}{" + a + "} \\approx " + A(x1, 3)) + ".", M("2x - 1 = e" + (k > 1 ? "^{" + k + "}" : "")) + ", " + M("x = \\frac{e" + (k > 1 ? "^{" + k + "}" : "") + " + 1}{2} \\approx " + A(x2, 3)) + " (et " + M("2x - 1 > 0") + " ✓).", M("X^2 - " + (p + q) + "X + " + p * q + " = (X - " + p + ")(X - " + q + ") = 0") + " : " + M("e^x = " + p) + " ou " + M("e^x = " + q) + ", " + M("x = \\ln " + p + " \\approx " + A(Math.log(p), 3)) + " ou " + M("x = \\ln " + q + " \\approx " + A(Math.log(q), 3)) + "."]),
        chk: [[x1, A(x1, 3), 0.001], [x2, A(x2, 3), 0.001], [Math.log(p), A(Math.log(p), 3), 0.001], [Math.log(q), A(Math.log(q), 3), 0.001]] }); },
    // Une culture de bactéries
    () => { const N0 = pk([800, 2000, 5000]), r = pk([1.5, 1.2, 1.8]), t1 = pk([3, 4, 5]), F = pk([5, 10]), k = Math.log(r) / t1, Td = Math.LN2 / k, tF = Math.log(F) / k, N1 = N0 * r;
      return X({ id: "croissance", lv: 2, titre: "Une culture de bactéries",
        q: "Une culture compte " + M(N(N0)) + " bactéries ; " + M(t1) + " heures plus tard, elle en compte " + M(N(N1)) + ". On suppose une croissance exponentielle " + M("N(t) = N_0 e^{kt}") + " (" + M("t") + " en heures).",
        parts: [{ label: "Détermine " + M("k") + " (valeur exacte, puis au millième).", pts: 1 }, { label: "Calcule le temps de doublement (au dixième d'heure).", pts: 1 }, { label: "Au bout de combien de temps la culture compte-t-elle " + M(N(F * N0)) + " bactéries (au dixième) ?", pts: 2 }, { label: "Le temps de doublement dépend-il de " + M("N_0") + " ? Justifie.", pts: 1 }],
        sol: ul([M("e^{" + t1 + "k} = " + N(r)) + ", " + M("k = \\frac{\\ln " + N(r) + "}{" + t1 + "} \\approx " + A(k, 3)) + ".", M("e^{kT} = 2") + ", " + M("T = \\frac{\\ln 2}{k} \\approx " + A(Td, 1)) + " h.", M("e^{kt} = " + F) + ", " + M("t = \\frac{\\ln " + F + "}{k} \\approx " + A(tF, 1)) + " h.", "Non : " + M("N_0 e^{kT} = 2N_0") + " se simplifie par " + M("N_0") + "."]),
        chk: [[k, A(k, 3), 0.001], [Td, A(Td, 1), 0.1], [tF, A(tF, 1), 0.1]] }); },
    // Le café qui refroidit
    () => { const T0 = pk([80, 90, 95]), Ta = pk([18, 20, 22]), T10 = pk([50, 55, 60]), q = (T10 - Ta) / (T0 - Ta), k = -Math.log(q) / 10, T20 = Ta + (T0 - Ta) * q * q, t30 = Math.log((T0 - Ta) / 10) / k;
      return X({ id: "croissance", lv: 2, titre: "Le café qui refroidit",
        q: "Un café à " + M(T0 + "\\ °\\text{C}") + " refroidit dans une pièce à " + M(Ta + "\\ °\\text{C}") + ". Sa température suit " + M("T(t) = " + Ta + " + " + (T0 - Ta) + "e^{-kt}") + " (" + M("t") + " en minutes). Après 10 minutes, il est à " + M(T10 + "\\ °\\text{C}") + ".",
        parts: [{ label: "Détermine " + M("k") + " (au millième).", pts: 1 }, { label: "Quelle est sa température après 20 minutes (au dixième) ?", pts: 1 }, { label: "Quand atteint-il " + M(Ta + 10 + "\\ °\\text{C}") + " (au dixième de minute) ?", pts: 2 }, { label: "Que devient la température à long terme ?", pts: 1 }],
        sol: ul([M((T0 - Ta) + "e^{-10k} = " + (T10 - Ta)) + ", " + M("k = -\\frac{1}{10}\\ln\\frac{" + (T10 - Ta) + "}{" + (T0 - Ta) + "} \\approx " + A(k, 3)) + ".", M("T(20) = " + Ta + " + " + (T0 - Ta) + "\\left(\\frac{" + (T10 - Ta) + "}{" + (T0 - Ta) + "}\\right)^2 \\approx " + A(T20, 1)) + " °C.", M((T0 - Ta) + "e^{-kt} = 10") + ", " + M("t = \\frac{\\ln " + N((T0 - Ta) / 10) + "}{k} \\approx " + A(t30, 1)) + " min.", M("e^{-kt} \\to 0") + " : la température tend vers " + M(Ta) + " °C (celle de la pièce)."]),
        chk: [[k, A(k, 3), 0.001], [T20, A(T20, 1), 0.1], [t30, A(t30, 1), 0.1]] }); },
    // Le médicament
    () => { const k = pk([8, 10, 12]), a = pk([2, 3, 4]), Cm = (k * a) / E, C2 = (2 * k * a) / (E * E);
      return X({ id: "lnexp", lv: 3, titre: "Le médicament",
        q: "La concentration d'un médicament dans le sang (en mg/L), " + M("t") + " heures après la prise, vaut " + M("C(t) = " + k + "t\\,e^{-t/" + a + "}") + ".",
        parts: [{ label: "Calcule " + M("C'(t)") + " et factorise-la.", pts: 2 }, { label: "Quand la concentration est-elle maximale ? Que vaut-elle (au centième) ?", pts: 1 }, { label: "Calcule " + M("C(" + 2 * a + ")") + " (au centième) et décris l'évolution après le maximum.", pts: 1 }, { label: "Quelle est la pente de la tangente à l'origine ? Que signifie-t-elle ?", pts: 1 }],
        sol: ul([M("C'(t) = " + k + "e^{-t/" + a + "} + " + k + "t \\cdot \\left(-\\frac{1}{" + a + "}\\right)e^{-t/" + a + "} = " + k + "e^{-t/" + a + "}\\left(1 - \\frac{t}{" + a + "}\\right)") + ".", M("C'") + " passe de + à − en " + M("t = " + a) + " : maximum " + M("C(" + a + ") = \\frac{" + k * a + "}{e} \\approx " + A(Cm, 2)) + " mg/L.", M("C(" + 2 * a + ") = \\frac{" + 2 * k * a + "}{e^2} \\approx " + A(C2, 2)) + " mg/L : après le maximum, la concentration décroît et tend vers 0.", M("C'(0) = " + k) + " : au début, la concentration augmente d'environ " + M(k) + " mg/L par heure."]),
        chk: [[a, N(a)], [Cm, A(Cm, 2), 0.01], [C2, A(C2, 2), 0.01], [k, N(k)]] }); },
  ];
  const RAISONL = [
    () => { const [u, v] = pk([[2, 3], [2, 5], [3, 4], [4, 5]]), w = who();
      return X({ id: "lnexp", lv: 1, titre: "Trouve l'erreur",
        q: w + " écrit : « " + M("\\ln(" + u + " + " + v + ") = \\ln " + u + " + \\ln " + v) + " ».",
        parts: [{ label: "Calcule les deux membres (au millième). Conclusion ?", pts: 1 }, { label: "Quelle est la bonne propriété ? Simplifie " + M("\\ln " + u + " + \\ln " + v) + ".", pts: 1 }],
        sol: ul([M("\\ln " + (u + v) + " \\approx " + A(Math.log(u + v), 3)) + " mais " + M("\\ln " + u + " + \\ln " + v + " \\approx " + A(Math.log(u * v), 3)) + " : c'est faux.", M("\\ln a + \\ln b = \\ln(ab)") + " : " + M("\\ln " + u + " + \\ln " + v + " = \\ln " + u * v) + ". Le logarithme transforme les produits en sommes, pas les sommes."]),
        chk: [[Math.log(u + v), A(Math.log(u + v), 3), 0.001], [Math.log(u * v), A(Math.log(u * v), 3), 0.001]] }); },
    () => VF("lnexp", 2, [["« " + M("(e^{3x})' = 3e^{3x}") + ". »", true, M("(e^u)' = u'e^u") + " avec " + M("u = 3x") + "."],
      ["« " + M("\\ln(x^5) = 5\\ln x") + " pour " + M("x > 0") + ". »", true, M("\\ln(a^n) = n\\ln a") + "."],
      ["« L'équation " + M("e^x = -2") + " a une solution. »", false, M("e^x > 0") + " pour tout " + M("x") + "."],
      ["« " + M("(\\ln x)' = \\frac{1}{x}") + ". »", true, "C'est la définition de " + M("\\ln") + " comme primitive de " + M("\\frac{1}{x}") + "."],
      ["« Une croissance de 5 % par an correspond à " + M("N_0e^{0{,}05t}") + ". »", false, "Il faut " + M("k = \\ln 1{,}05 \\approx 0{,}0488") + "."],
      ["« La demi-vie d'une décroissance " + M("N_0e^{-kt}") + " vaut " + M("\\frac{\\ln 2}{k}") + ". »", true, M("e^{-kT} = \\frac{1}{2} \\iff T = \\frac{\\ln 2}{k}") + "."]]),
  ];

  // ===================== 4e · Algèbre linéaire =====================
  const D4 = [
    [[[0, -1], [1, 0]], "la rotation de 90° autour de O"], [[[0, 1], [-1, 0]], "la rotation de −90° autour de O"],
    [[[1, 0], [0, -1]], "la symétrie d'axe Ox"], [[[-1, 0], [0, 1]], "la symétrie d'axe Oy"],
    [[[0, 1], [1, 0]], "la symétrie d'axe \\(y = x\\)"], [[[0, -1], [-1, 0]], "la symétrie d'axe y = −x"],
    [[[-1, 0], [0, -1]], "la symétrie centrale de centre O (rotation de 180°)"], [[[1, 0], [0, 1]], "l'identité"],
  ];
  const nomD4 = (P) => D4.find(([Q]) => Q.every((r, i) => r.every((v, j) => v === P[i][j])))[1];
  const EXA = [
    // Calcul matriciel
    () => { let P, Q; do { P = nzm(-4, 5); Q = nzm(-3, 4); } while (!det(P) || !det(Q) || !mul(P, Q)[0][1]);
      const PQ = mul(P, Q), QP = mul(Q, P), eq = PQ.every((r, i) => r.every((v, j) => v === QP[i][j])), S = P.map((r, i) => r.map((v, j) => 2 * v - Q[i][j]));
      return X({ id: "matrices", lv: 1, titre: "Calcul matriciel",
        q: "On donne " + M("A = " + mX(P)) + " et " + M("B = " + mX(Q)) + ".",
        parts: [{ label: "Calcule " + M("2A - B") + ".", pts: 1 }, { label: "Calcule " + M("AB") + " et " + M("BA") + ". Commente.", pts: 2 }, { label: "Calcule " + M("\\det A") + ", " + M("\\det B") + " et " + M("\\det(AB)") + ". Que constates-tu ?", pts: 2 }],
        sol: ul([M("2A - B = " + mX(S)) + ".", M("AB = " + mX(PQ)) + ", " + M("BA = " + mX(QP)) + (eq ? " : ici égales, mais c'est un hasard." : " : " + M("AB \\neq BA") + ", le produit n'est pas commutatif."), M("\\det A = " + det(P)) + ", " + M("\\det B = " + det(Q)) + ", " + M("\\det(AB) = " + det(PQ) + " = " + par(det(P)) + " \\cdot " + par(det(Q))) + " : " + M("\\det(AB) = \\det A \\cdot \\det B") + "."]),
        chk: [[PQ[0][1], N(PQ[0][1])], [det(P), N(det(P))], [det(Q), N(det(Q))], [det(PQ), N(det(PQ))]] }); },
    // Système et inverse
    () => { let a, b, c, d, D, x0, y0, e, f; do { a = R.nz(-6, 6); b = R.nz(-6, 6); c = R.nz(-6, 6); d = pk([-3, -2, 2, 3]); D = a * d - b * c; x0 = R.nz(-5, 5); y0 = R.nz(-5, 5); e = a * x0 + b * y0; f = c * x0 + d * y0; } while (Math.abs(D) < 2 || !e || !f || x0 === y0);
      const mm = (b * c) / d;
      return X({ id: "matrices", lv: 2, titre: "Un système, deux méthodes",
        q: "On considère le système " + M("\\begin{cases} " + lin(a, 0) + yT(b) + " = " + e + " \\\\ " + lin(c, 0) + yT(d) + " = " + f + " \\end{cases}") + ", de matrice " + M("A = " + mX([[a, b], [c, d]])) + ".",
        parts: [{ label: "Calcule " + M("\\det A") + ". Le système a-t-il une solution unique ?", pts: 1 }, { label: "Résous-le avec la règle de Cramer.", pts: 2 }, { label: "Calcule " + M("A^{-1}") + " et vérifie la solution avec " + M("A^{-1}\\binom{" + e + "}{" + f + "}") + ".", pts: 1 }, { label: "On remplace le coefficient " + M(a) + " par " + M("m") + ". Pour quelle valeur de " + M("m") + " le système n'a-t-il plus une solution unique ?", pts: 1 }],
        sol: ul([M("\\det A = " + par(a) + " \\cdot " + par(d) + " - " + par(b) + " \\cdot " + par(c) + " = " + D) + " ≠ 0 : solution unique.", M("x = \\frac{" + e + " \\cdot " + par(d) + " - " + par(b) + " \\cdot " + par(f) + "}{" + D + "} = " + x0) + ", " + M("y = \\frac{" + par(a) + " \\cdot " + par(f) + " - " + par(e) + " \\cdot " + par(c) + "}{" + D + "} = " + y0) + ".", M("A^{-1} = \\frac{1}{" + D + "}" + mX([[d, -b], [-c, a]])) + " ; le produit donne bien " + M(col(x0, y0)) + ".", M("\\det = " + par(d) + "m - " + par(b) + " \\cdot " + par(c) + " = 0") + " pour " + M("m = " + FR(mm)) + "."]),
        chk: [[D, N(D)], [x0, N(x0)], [y0, N(y0)], [mm, FRp(mm)]] }); },
    // Un triangle transformé
    () => { let P, u1, u2; do { P = nzm(-3, 3); u1 = R.nz(-3, 3); u2 = R.nz(-3, 3); } while (Math.abs(det(P)) < 2 || P[0][0] * u1 + P[0][1] * u2 === 0 || P[1][0] * u1 + P[1][1] * u2 === 0);
      const p = pk([2, 3, 4]), q = pk([2, 3]), s1 = P[0][0] * u1 + P[0][1] * u2, s2 = P[1][0] * u1 + P[1][1] * u2, ar = (p * q) / 2, ai = Math.abs(det(P)) * ar;
      return X({ id: "translin", lv: 2, titre: "Un triangle transformé",
        q: "L'application linéaire " + M("f") + " a pour matrice " + M("A = " + mX(P)) + ". On considère le triangle " + M("O(0 \\,;\\, 0)") + ", " + M("P(" + p + " \\,;\\, 0)") + ", " + M("Q(0 \\,;\\, " + q + ")") + ".",
        parts: [{ label: "Calcule les images " + M("P'") + " et " + M("Q'") + " de " + M("P") + " et " + M("Q") + ".", pts: 1 }, { label: "Calcule l'aire du triangle " + M("OPQ") + " et celle de son image, sans dessin.", pts: 2 }, { label: "Quel point a pour image " + M("S(" + s1 + " \\,;\\, " + s2 + ")") + " ?", pts: 2 }],
        sol: ul([M("P' = " + pt(P[0][0] * p, P[1][0] * p)) + ", " + M("Q' = " + pt(P[0][1] * q, P[1][1] * q)) + " (colonnes de " + M("A") + " multipliées par " + M(p) + " et " + M(q) + ").", "Aire " + M("\\frac{" + p + " \\cdot " + q + "}{2} = " + FR(ar)) + " ; " + M("|\\det A| = " + Math.abs(det(P))) + ", donc aire de l'image " + M(FR(ai)) + ".", M("A^{-1}" + col(s1, s2) + " = " + col(u1, u2)) + " (ou résoudre le système) : c'est " + M(pt(u1, u2)) + "."]),
        chk: [[P[0][0] * p, N(P[0][0] * p)], [ai, FRp(ai)], [u1, N(u1)], [u2, N(u2)]] }); },
    // Composer deux transformations
    () => { let i, j, G; do { i = R.int(0, 5); j = R.int(0, 5); G = mul(D4[j][0], D4[i][0]); } while (i === j || nomD4(G) === "l'identité");
      const [Af, nf] = D4[i], [Bg, ng] = D4[j], F = mul(Af, Bg); let p1, p2; do { p1 = R.nz(-5, 5); p2 = R.nz(-5, 5); } while (Math.abs(p1) === Math.abs(p2));
      const im = [G[0][0] * p1 + G[0][1] * p2, G[1][0] * p1 + G[1][1] * p2];
      return X({ id: "translin", lv: 3, titre: "Composer deux transformations",
        q: M("f") + " est " + nf + " et " + M("g") + " est " + ng + ".",
        parts: [{ label: "Écris la matrice " + M("A") + " de " + M("f") + " et la matrice " + M("B") + " de " + M("g") + " (images de " + M("(1 \\,;\\, 0)") + " et " + M("(0 \\,;\\, 1)") + ").", pts: 1 }, { label: "Calcule la matrice de " + M("g \\circ f") + " (d'abord " + M("f") + "). Quelle transformation est-ce ?", pts: 2 }, { label: "Même question pour " + M("f \\circ g") + ". L'ordre compte-t-il ?", pts: 1 }, { label: "Calcule l'image de " + M("P(" + p1 + " \\,;\\, " + p2 + ")") + " par " + M("g \\circ f") + ".", pts: 1 }],
        sol: ul([M("A = " + mX(Af)) + ", " + M("B = " + mX(Bg)) + ".", M("BA = " + mX(G)) + " : " + nomD4(G) + ".", M("AB = " + mX(F)) + " : " + nomD4(F) + (nomD4(F) === nomD4(G) ? " ; ici l'ordre ne change rien." : " ; l'ordre compte."), M("BA" + col(p1, p2) + " = " + col(im[0], im[1])) + "."]),
        chk: [[im[0], N(im[0])], [im[1], N(im[1])]] }); },
    // La machine qui écrase le plan (24.11 : applications linéaires, noyau et image)
    () => { const b = pk([-3, -2, 2, 3]), m = pk([-2, 2, 3]), a = -b * m, k = pk([-3, -2, 2, 3]), Am = [[a, b], [k * a, k * b]], u = [R.nz(-3, 3), R.nz(-3, 3)];
      if (a * u[0] + b * u[1] === 0) u[0] += u[0] > 0 ? 1 : -1; /* u hors du noyau */
      const fu = [a * u[0] + b * u[1], k * (a * u[0] + b * u[1])];
      return X({ id: "appllin", lv: 2, titre: "La machine qui écrase le plan",
        q: "L'application linéaire " + M("f") + " a pour matrice " + M(mX(Am)) + ".",
        parts: [{ label: "Calcule " + M("\\det A") + ". Que peut-on en conclure ?", pts: 1 }, { label: "Le noyau est engendré par " + M("(1 \\,;\\, m)") + ". Trouve " + M("m") + ".", pts: 1 }, { label: "L'image est la droite " + M("y = px") + ". Trouve " + M("p") + ".", pts: 1 }, { label: "Calcule " + M("f" + pt(u[0], u[1])) + " et vérifie que ce point est sur la droite image.", pts: 1 }],
        sol: ul([M("\\det A = " + FR(a) + " \\cdot " + par(k * b) + " - " + par(b) + " \\cdot " + par(k * a) + " = 0") + " : " + M("f") + " n'est pas inversible ; elle écrase le plan sur une droite.", M(FR(a) + " + " + par(b) + "m = 0") + " : " + M("m = " + m) + ".", "Image engendrée par la première colonne " + M(pt(a, k * a)) + " : " + M("p = " + k) + ".", M("f" + pt(u[0], u[1]) + " = " + pt(fu[0], fu[1])) + " ; " + M(FR(fu[1]) + " = " + k + " \\cdot " + par(fu[0])) + " : il est bien sur " + M("y = " + k + "x") + "."]),
        chk: [[m, N(m)], [k, N(k)], [fu[0], N(fu[0])], [fu[1], N(fu[1])]] }); },
  ];
  const RAISONA = [
    () => { let P, Q; do { P = nzm(-3, 4); Q = nzm(-3, 4); } while (mul(P, Q)[0][0] === P[0][0] * Q[0][0] || !mul(P, Q)[0][0]); const w = who(), PQ = mul(P, Q);
      return X({ id: "matrices", lv: 1, titre: "Trouve l'erreur",
        q: "Pour " + M("A = " + mX(P)) + " et " + M("B = " + mX(Q)) + ", " + w + " écrit : « " + M("AB = " + mX(P.map((r, i) => r.map((v, k) => v * Q[i][k])))) + " ».",
        parts: [{ label: "Quelle est l'erreur ?", pts: 1 }, { label: "Calcule le bon produit.", pts: 1 }],
        sol: ul([w + " a multiplié les coefficients placés au même endroit ; le produit se fait « ligne × colonne ».", M("AB = " + mX(PQ)) + " ; par exemple en haut à gauche " + M(par(P[0][0]) + " \\cdot " + par(Q[0][0]) + " + " + par(P[0][1]) + " \\cdot " + par(Q[1][0]) + " = " + PQ[0][0]) + "."]),
        chk: [[PQ[0][0], N(PQ[0][0])]] }); },
    () => VF("translin", 2, [["« Les colonnes de la matrice d'une application linéaire sont les images de " + M("(1 \\,;\\, 0)") + " et " + M("(0 \\,;\\, 1)") + ". »", true, M("A\\binom{1}{0}") + " est la 1re colonne, " + M("A\\binom{0}{1}") + " la 2e."],
      ["« Une matrice de déterminant nul est inversible. »", false, "Il faut " + M("\\det A \\neq 0") + " ; sinon l'application écrase le plan sur une droite."],
      ["« Une rotation conserve les aires. »", true, M("\\det = \\cos^2\\theta + \\sin^2\\theta = 1") + "."],
      ["« Pour toutes matrices, " + M("AB = BA") + ". »", false, "Exemple : rotation de 90° et symétrie d'axe Ox ne commutent pas."],
      ["« Une homothétie de rapport 3 multiplie les aires par 9. »", true, M("\\det\\begin{pmatrix} 3 & 0 \\\\ 0 & 3 \\end{pmatrix} = 9") + "."],
      ["« " + M("\\det(2A) = 2\\det A") + " pour une matrice " + M("2 \\times 2") + ". »", false, M("\\det(2A) = 2^2 \\det A = 4\\det A") + "."]]),
  ];

  // ===================== 4e · Probabilités =====================
  const EXP = [
    // La loi normale en pratique
    () => { const [ctx, u, mu, s] = pk([["La durée de vie d'une ampoule", "h", 1200, 100], ["La masse des œufs d'un élevage", "g", 62, 4], ["Le temps de trajet de " + who() + " pour aller au Collège", "min", 35, 5], ["La taille des recrues d'une caserne", "cm", 176, 7]]), n = pk([200, 400, 500, 1000]);
      return X({ id: "normale", lv: 1, titre: "La règle 68-95-99,7",
        q: ctx + " suit une loi normale de moyenne " + M(N(mu) + "\\ \\text{" + u + "}") + " et d'écart-type " + M(s + "\\ \\text{" + u + "}") + ".",
        parts: [{ label: "Quel pourcentage se trouve entre " + M(N(mu - s)) + " et " + M(N(mu + s)) + " " + u + " ?", pts: 1 }, { label: "Quel pourcentage dépasse " + M(N(mu + 2 * s)) + " " + u + " ?", pts: 1 }, { label: "Quel pourcentage se trouve entre " + M(N(mu - s)) + " et " + M(N(mu + 2 * s)) + " " + u + " ?", pts: 2 }, { label: "Sur " + M(n) + " cas, combien en attend-on sous " + M(N(mu - s)) + " " + u + " ?", pts: 1 }],
        sol: ul(["À un écart-type de la moyenne : environ 68 %.", M(N(mu + 2 * s) + " = \\mu + 2\\sigma") + " : il reste " + M("\\frac{100 - 95}{2} = 2{,}5") + " %.", "On coupe à la moyenne : " + M("34 + 47{,}5 = 81{,}5") + " %.", "Sous " + M("\\mu - \\sigma") + " : " + M("\\frac{100 - 68}{2} = 16") + " %, soit " + M(n + " \\cdot 0{,}16 = " + N(0.16 * n)) + "."]),
        chk: [[68, "68"], [2.5, "2,5"], [81.5, "81,5"], [0.16 * n, N(0.16 * n)]] }); },
    // Deux machines
    () => { const a = pk([0.6, 0.7, 0.55]), dA = pk([0.02, 0.03]), dB = pk([0.05, 0.04, 0.06]), pD = a * dA + (1 - a) * dB, pAD = (a * dA) / pD, pBn = ((1 - a) * (1 - dB)) / (1 - pD);
      return X({ id: "condbayes", lv: 2, titre: "Deux machines",
        q: "Une usine fabrique des pièces avec deux machines : la machine A produit " + M(N(100 * a) + "\\,\\%") + " des pièces, dont " + M(N(100 * dA) + "\\,\\%") + " sont défectueuses ; la machine B produit les autres, dont " + M(N(100 * dB) + "\\,\\%") + " sont défectueuses. On prend une pièce au hasard.",
        parts: [{ label: "Dessine l'arbre de probabilités.", pts: 1 }, { label: "Quelle est la probabilité que la pièce soit défectueuse ?", pts: 1 }, { label: "La pièce est défectueuse. Quelle est la probabilité qu'elle vienne de A (au millième) ?", pts: 2 }, { label: "La pièce est en bon état. Quelle est la probabilité qu'elle vienne de B (au millième) ?", pts: 1 }],
        sol: ul(["Branches A (" + M(N(a)) + ") et B (" + M(N(1 - a)) + "), puis défectueuse ou non.", "Probabilités totales : " + M(N(a) + " \\cdot " + N(dA) + " + " + N(1 - a) + " \\cdot " + N(dB) + " = " + N(pD)) + ".", "Bayes : " + M("P_D(A) = \\frac{" + N(a * dA) + "}{" + N(pD) + "} \\approx " + A(pAD, 3)) + ".", M("P_{\\overline{D}}(B) = \\frac{" + N(1 - a) + " \\cdot " + N(1 - dB) + "}{1 - " + N(pD) + "} \\approx " + A(pBn, 3)) + "."]),
        chk: [[pD, N(pD)], [pAD, A(pAD, 3), 0.001], [pBn, A(pBn, 3), 0.001]] }); },
    // Le QCM au hasard
    () => { const n = pk([8, 10, 12]), k = pk([3, 4, 5]), p = 1 / k, P0 = (1 - p) ** n, P1 = n * p * (1 - p) ** (n - 1), P2 = 1 - P0 - P1, m = Math.ceil(Math.log(0.01) / Math.log(1 - p));
      return X({ id: "binomiale", lv: 2, titre: "Le QCM au hasard",
        q: "Un QCM a " + M(n) + " questions, chacune avec " + M(k) + " réponses dont une seule juste. " + who() + " répond au hasard à toutes. " + M("X") + " est le nombre de bonnes réponses.",
        parts: [{ label: "Quelle est la loi de " + M("X") + " ? Calcule " + M("E(X)") + ".", pts: 1 }, { label: "Calcule " + M("P(X = 0)") + " (au millième).", pts: 1 }, { label: "Calcule " + M("P(X \\ge 2)") + " (au millième).", pts: 2 }, { label: "Combien de questions faudrait-il au minimum pour que la probabilité d'avoir au moins une bonne réponse dépasse 99 % ?", pts: 1 }],
        sol: ul([M("X \\sim B(" + n + " \\,;\\, " + FR(p) + ")") + " ; " + M("E(X) = " + n + " \\cdot " + FR(p) + " = " + FR(n * p)) + ".", M("P(X = 0) = \\left(" + FR(1 - p) + "\\right)^{" + n + "} \\approx " + A(P0, 3)) + ".", M("P(X = 1) = " + n + " \\cdot " + FR(p) + " \\cdot \\left(" + FR(1 - p) + "\\right)^{" + (n - 1) + "} \\approx " + A(P1, 3)) + ", donc " + M("P(X \\ge 2) = 1 - P(X = 0) - P(X = 1) \\approx " + A(P2, 3)) + ".", M("1 - \\left(" + FR(1 - p) + "\\right)^m \\ge 0{,}99") + " ⟺ " + M("m \\ge \\frac{\\ln 0{,}01}{\\ln " + FR(1 - p) + "} \\approx " + A(Math.log(0.01) / Math.log(1 - p), 2)) + " : " + M(m) + " questions."]),
        chk: [[n * p, FRp(n * p)], [P0, A(P0, 3), 0.001], [P2, A(P2, 3), 0.001], [m, N(m)]] }); },
    // La roue de la fête
    () => { let mz, s, j, Ex, jf; do { mz = pk([2, 3, 4]); s = pk([1, 2]); j = pk([6, 8, 10]); Ex = -mz / 2 + s / 3 + j / 6; jf = 3 * mz - 2 * s; } while (Math.abs(Ex) < 1e-9 || jf <= s || jf === j);
      const V = (mz * mz) / 2 + (s * s) / 3 + (j * j) / 6 - Ex * Ex;
      return X({ id: "varalea", lv: 3, titre: "La roue de la fête",
        q: "Une roue a trois secteurs : rouge (180°), bleu (120°) et vert (60°). On mise " + M(mz) + " CHF : sur le rouge on perd la mise ; sur le bleu, on récupère la mise plus " + M(s) + " CHF ; sur le vert, la mise plus " + M(j) + " CHF. " + M("X") + " est le gain net (en CHF).",
        parts: [{ label: "Donne la loi de " + M("X") + ".", pts: 1 }, { label: "Calcule " + M("E(X)") + ". Le jeu est-il favorable au joueur ?", pts: 1 }, { label: "Calcule l'écart-type de " + M("X") + " (au centième).", pts: 1 }, { label: "Quel gain sur le vert rendrait le jeu équitable ? Et que gagne-t-on en moyenne sur 30 parties avec le gain actuel ?", pts: 2 }],
        sol: ul([M("X") + " vaut " + M("-" + mz) + ", " + M(s) + ", " + M(j) + " avec les probabilités " + M("\\frac{1}{2}") + ", " + M("\\frac{1}{3}") + ", " + M("\\frac{1}{6}") + " (angles ÷ 360°).", M("E(X) = -\\frac{" + mz + "}{2} + \\frac{" + s + "}{3} + \\frac{" + j + "}{6} = " + FR(Ex)) + (Ex > 0 ? " > 0 : favorable au joueur." : " < 0 : défavorable au joueur."), M("V = E(X^2) - E(X)^2 = " + FR((mz * mz) / 2 + (s * s) / 3 + (j * j) / 6) + " - \\left(" + FR(Ex) + "\\right)^2 \\approx " + A(V, 2)) + ", " + M("\\sigma \\approx " + A(Math.sqrt(V), 2)) + ".", M("-\\frac{" + mz + "}{2} + \\frac{" + s + "}{3} + \\frac{g}{6} = 0") + " donne " + M("g = " + jf) + " CHF ; sur 30 parties : " + M("30 \\cdot " + FR(Ex) + " = " + FR(30 * Ex)) + " CHF."]),
        chk: [[Ex, FRp(Ex)], [Math.sqrt(V), A(Math.sqrt(V), 2), 0.01], [jf, N(jf)], [30 * Ex, FRp(30 * Ex)]] }); },
    // Les temps de trajet (24.11 : statistiques ouvertes en 4e)
    () => { let xs, m, sd, k; do { xs = Array.from({ length: 10 }, () => R.int(12, 45)); m = xs.reduce((a, b) => a + b, 0) / 10; sd = Math.sqrt(xs.reduce((a, b) => a + (b - m) ** 2, 0) / 10); k = xs.filter((x) => x >= m - sd && x <= m + sd).length; } while (sd < 4 || new Set(xs).size < 8);
      return X({ id: "statdesc", lv: 2, titre: "Les temps de trajet",
        q: who() + " note ses temps de trajet (en minutes) pendant deux semaines d'école : " + xs.join(" ; ") + ".",
        parts: [{ label: "Calcule la moyenne " + M("\\bar x") + ".", pts: 1 }, { label: "Calcule l'écart-type " + M("\\sigma") + " (au centième).", pts: 2 }, { label: "Combien de trajets sont dans l'intervalle " + M("[\\bar x - \\sigma \\,;\\, \\bar x + \\sigma]") + " ? Quel pourcentage cela représente-t-il ?", pts: 1 }],
        sol: ul([M("\\bar x = \\frac{" + xs.reduce((a, b) => a + b, 0) + "}{10} = " + N(m)) + " min.", M("\\sigma = \\sqrt{\\frac{1}{10}\\sum (x_i - \\bar x)^2} \\approx " + A(sd, 2)) + " min (racine de la moyenne des carrés des écarts).", "Intervalle " + M("[" + A(m - sd, 2) + " \\,;\\, " + A(m + sd, 2) + "]") + " : " + M(k) + " trajets, soit " + M(10 * k + "\\,\\%") + " (pour une loi normale, on en attendrait environ 68 %)."]),
        chk: [[m, N(m)], [sd, A(sd, 2), 0.01], [k, N(k)]] }); },
    // Deux classes, deux boîtes (quartiles)
    () => { const mk11 = () => Array.from({ length: 11 }, () => R.int(20, 60)).sort((a, b) => a - b); let s1, s2; do { s1 = mk11(); s2 = mk11(); } while (s1[8] - s1[2] === s2[8] - s2[2] || s1[5] === s2[5]);
      const iq1 = s1[8] - s1[2], iq2 = s2[8] - s2[2];
      return X({ id: "statdesc", lv: 2, titre: "Deux classes, deux boîtes",
        q: "Points obtenus à un même test (sur 60) dans deux classes de 11 élèves, séries triées. Classe A : " + s1.join(" ; ") + ". Classe B : " + s2.join(" ; ") + ".",
        parts: [{ label: "Donne la médiane, " + M("Q_1") + " et " + M("Q_3") + " de la classe A.", pts: 1 }, { label: "Calcule l'écart interquartile de chaque classe.", pts: 1 }, { label: "Dessine les deux boîtes à moustaches sur un même axe. Quelle classe est la plus homogène ?", pts: 2 }],
        sol: ul(["Classe A : médiane " + M(s1[5]) + " (6e valeur), " + M("Q_1 = " + s1[2]) + ", " + M("Q_3 = " + s1[8]) + " (médianes des 5 premières et des 5 dernières valeurs).", "A : " + M(s1[8] + " - " + s1[2] + " = " + iq1) + " ; B : " + M("Q_1 = " + s2[2]) + ", " + M("Q_3 = " + s2[8]) + ", " + M(s2[8] + " - " + s2[2] + " = " + iq2) + ".", "Boîtes : min, " + M("Q_1") + ", médiane, " + M("Q_3") + ", max. La classe " + (iq1 < iq2 ? "A" : "B") + " a le plus petit écart interquartile : la moitié centrale de ses notes est plus resserrée."]),
        chk: [[s1[5], N(s1[5])], [s1[2], N(s1[2])], [s1[8], N(s1[8])], [iq1, N(iq1)], [iq2, N(iq2)]] }); },
  ];
  const RAISONP = [
    () => { let a, b, c, r; do { a = pk([0.4, 0.5, 0.6]); b = pk([0.2, 0.3]); c = pk([0.25, 0.3, 0.4]); r = (a * b) / c; } while (r > 1 || Math.abs(r - b) < 1e-9); const w = who();
      return X({ id: "condbayes", lv: 2, titre: "Trouve l'erreur",
        q: "Dans un collège, " + M(N(100 * a) + "\\,\\%") + " des élèves font du sport (S) ; parmi les sportifs, " + M(N(100 * b) + "\\,\\%") + " jouent d'un instrument (I) ; en tout, " + M(N(100 * c) + "\\,\\%") + " des élèves jouent d'un instrument. " + w + " affirme : « parmi les musiciens, " + M(N(100 * b) + "\\,\\%") + " font du sport ».",
        parts: [{ label: "Quelle confusion fait " + w + " ?", pts: 1 }, { label: "Calcule la bonne probabilité " + M("P_I(S)") + " (au millième).", pts: 1 }],
        sol: ul(["On connaît " + M("P_S(I) = " + N(b)) + " ; " + w + " le prend pour " + M("P_I(S)") + ", ce n'est pas la même chose.", "Bayes : " + M("P_I(S) = \\frac{P(S) \\cdot P_S(I)}{P(I)} = \\frac{" + N(a) + " \\cdot " + N(b) + "}{" + N(c) + "} \\approx " + A(r, 3)) + "."]),
        chk: [[r, A(r, 3), 0.001]] }); },
    () => VF("binomiale", 2, [["« Si " + M("X \\sim B(10 \\,;\\, 0{,}3)") + ", alors " + M("E(X) = 3") + ". »", true, M("E(X) = np = 10 \\cdot 0{,}3") + "."],
      ["« " + M("P(X = 2) = 0{,}3^2 \\cdot 0{,}7^8") + " pour " + M("X \\sim B(10 \\,;\\, 0{,}3)") + ". »", false, "Il manque le coefficient " + M("\\binom{10}{2} = 45") + " (nombre de chemins)."],
      ["« " + M("P_A(B) = P_B(A)") + " pour tous événements. »", false, "Contre-exemple : un test fiable donne beaucoup de faux positifs quand la maladie est rare."],
      ["« Deux événements indépendants vérifient " + M("P(A \\cap B) = P(A) \\cdot P(B)") + ". »", true, "C'est la définition de l'indépendance."],
      ["« Pour une loi normale, environ 95 % des valeurs sont à moins de deux écarts-types de la moyenne. »", true, "Règle 68-95-99,7."],
      ["« Un jeu d'espérance de gain nulle est équitable. »", true, "En moyenne, on ne gagne ni ne perd."]]),
  ];

  RICH.deriv3c = { ids: ["tauxvar", "nbderive", "derivref", "derivregles", "derivprodquot", "derivcomp", "tangente", "variations", "optimderiv"], track: "col", label: "Dérivation", ex: EXD, raison: RAISOND, minutes: 45 };
  RICH.int4c = { ids: ["primitives", "integrale", "aireint", "volrev"], track: "col", label: "Intégration", ex: EXI, raison: RAISONI, minutes: 45 };
  RICH.exp4c = { ids: ["lnexp", "croissance"], track: "col", label: "Logarithme et exponentielle", ex: EXL, raison: RAISONL, minutes: 45 };
  RICH.alg4c = { ids: ["matrices", "translin", "appllin"], track: "col", label: "Algèbre linéaire", ex: EXA, raison: RAISONA, minutes: 45 };
  RICH.proba4c = { ids: ["condbayes", "varalea", "binomiale", "statdesc", "normale"], track: "col", label: "Probabilités", ex: EXP, raison: RAISONP, minutes: 45 };
})();

/* 03.12 (/contenu, 3e Collège « prête pour le test » ; commentaire de l'auteur sur « Mes compétences » : « 5 notes en analyse
   combinatoire après 3 questions ; tester compétence par compétence ») : formes de chaque ligne de 3e et de 4e qui partage une notion
   avec une autre ligne (comme REF_FORMES de src/ref_formes.js, mais ici, dans le paquet de 3e–4e (src/riche_col34.js, chargé après src/ref_matu.js), pour ne rien ajouter au
   premier chargement des autres classes). Lu par Referentiel.note (« Mes compétences ») et Referentiel.plan (« Me tester »). */
(function () {
  if (typeof REF_MATU === "undefined") return;
  const F = {
    "3.AN.01a": { limites: ["lecture-gauche", "lecture-droite", "polynome", "rationnelle-directe"] },
    "3.AN.01b": { limites: ["factorisation", "deux-factorisations", "cube", "cubique", "conjuguee", "conj-carre", "fractions-etagees", "parametre", "sin-ax-bx", "tan-ax-bx", "sin-factorise"] },
    "3.AN.01d": { asymptotes: ["verticale", "horizontale", "lecture-verticale", "lecture-horizontale", "ah-forme-k", "deux-verticales", "trou", "centre", "ah-trinomes", "position-ah", "croise", "une-seule-verticale", "construire-ab", "trou-point"] },
    "3.AN.01e": { asymptotes: ["oblique", "oblique-parametre", "oblique-position"] },
    "3.AN.02a": { continuite: ["lecture-saut", "lecture-hauteur", "continue-oui-non", "discontinuite"] },
    "3.AN.02b": { continuite: ["affine-morceaux", "parabole-droite", "parametre-deux-cotes", "trois-morceaux", "parametre-carres", "prolongement", "prolongement-racine", "prolong-param", "discontinuite", "tarif-km", "tarif-h"] },
    "3.AN.03b": { nbderive: ["tangente-lue", "derivee-nulle", "eq-tangente-val", "pente-parabole", "vitesse-instantanee"] },
    "3.AN.04a": { nbderive: ["definition-x2", "definition-x2b", "definition-inverse", "definition-cube", "definition-racine", "quotient-h-expr"] },
    "3.AN.03c": { tangente: ["parabole", "donnees", "cubique", "hyperbole", "ordonnee-origine", "point-pente", "tangentes-origine"] },
    "3.AN.03d": { tangente: ["approx-racine", "newton", "approx-donnees", "approx-puissance"] },
    "3.AN.04b": { derivref: ["puissance", "multiple", "inverse-puissance", "racine"] },
    "3.AN.04c": { derivref: ["valeur-puissance", "exposant-x32", "exposant-cbrt", "exposant-x52", "trigo-sin", "trigo-cos", "trigo-valeur", "coefficient"] },
    "3.AN.05b": { derivprodquot: ["produit-affines", "produit-valeur", "produit-racine"] },
    "3.AN.05c": { derivprodquot: ["inverse-affine", "quotient-affines", "quotient-valeur", "quotient-degre2", "quotient-carre", "tangentes-horizontales", "medicament-t", "medicament-C"] },
    "3.AN.05d": { derivcomp: ["racine-affine", "trigo-sin", "trigo-cos", "puissance-affine", "racine-carre", "inverse-puissance", "racine-expression", "sin-carre", "grande-roue", "maree"] },
    "3.AN.05e": { derivcomp: ["puissance-affine", "puissance-carre", "produit-composee", "produit-puissance"] },
    "3.AN.07a": { variations: ["decroissance", "cubique-symetrique", "racine-double"] },
    "3.AN.07b": { variations: ["cubique-max", "somme-inverse-abs", "somme-inverse-val", "rationnelle-min", "parametre-extremum", "degre4", "cubique-symetrique"] },
    "3.AN.07c": { etudefct: ["zeros-cubique", "maximum-cubique", "bicarree", "quartique-palier", "nombre-solutions"] },
    "3.AN.07d": { etudefct: ["domaine", "rationnelle-bosse", "x-plus-inverse", "rationnelle-oblique-max", "rationnelle-oblique-min"] },
    "3.AN.08a": { derivseconde: ["concave-cubique", "convexe-cubique", "lecture-seconde", "valeur-seconde"] },
    "3.AN.08b": { derivseconde: ["inflexion-cubique", "point-inflexion", "inflexion-quartique", "inflexion-cloche", "tangente-inflexion", "parametre-inflexion"] },
    "3.AN.10a": { optimderiv: ["produit-y", "cout-moyen-q", "boite-surface-x", "boite-x", "rectangle-parabole-x", "usine-q", "boite-ouverte-x", "conserve-h", "conserve-r", "camion"] },
    "3.AN.10b": { optimderiv: ["produit-P", "cout-moyen-CM", "boite-surface-V", "boite-V", "rectangle-parabole-A", "usine-B", "boite-ouverte-S"] },
    "3.AN.10c": { optimderiv: ["boite-V", "boite-x", "rectangle-parabole-A", "rectangle-parabole-x", "conserve-h", "conserve-r", "camion", "usine-B", "usine-q"] },
    "3.AN.06a": { derivth: ["vrai-faux-derivabilite", "valeur-absolue-carre", "valeur-absolue-affine"] },
    "3.AN.06b": { derivth: ["valeur-absolue-carre", "valeur-absolue-affine", "demi-tangentes", "raccord-derivable", "angle-demi-tangentes"] },
    "3.AN.09a": { derivth: ["rolle", "rolle-cubique", "tangente-horizontale-delta", "lagrange-cube", "lagrange-inverse", "lagrange-racine", "radar-taf", "majoration", "vrai-faux-derivabilite"] },
    "3.GV.01a": { vect3d: ["composantes", "milieu", "norme", "chasles"] },
    "3.GV.01b": { vect3d: ["combinaison", "parallelogramme", "partage"] },
    "3.GV.01c": { vect3d: ["composantes", "milieu", "norme", "norme-inconnue", "symetrique", "centre-gravite"] },
    "3.GV.01d": { vect3d: ["chasles", "combinaison", "parallelogramme", "partage"] },
    "3.GV.02a": { colin: ["colin-m", "facteur", "colin-parametre", "alignes", "alignes-deux", "laser", "alignes-parametre"] },
    "3.GV.02b": { colin: ["coplanaires", "decomposition", "coplanaires-x"] },
    "3.GV.03a": { droite3d: ["point-t", "parametre", "equation-AB", "parametre-direction", "coordonnee-manquante", "parallele", "intersection", "avion"] },
    "3.GV.03b": { droite3d: ["equation-AB", "plan-coord"], droites: ["vecteur-directeur", "cartesienne-reduite", "perpendiculaire"] },
    "3.GV.03c": { plans: ["point-st", "point-plan-m", "param-appartenance", "parallele", "trois-points", "param-cartesienne", "toit"] },
    "3.GV.03e": { plans: ["trace-axe", "trace-plan"], droite3d: ["plan-coord"] },
    "3.GV.04a": { pscal3d: ["calcul", "rectangle-m", "orthogonal-m", "angle"] },
    "3.GV.04b": { pscal3d: ["orthogonal-m", "rectangle-m", "pied-droite"] },
    "3.GV.04c": { pscal3d: ["angle", "angle-triangle", "pave-arete", "pave-base", "pave-face"] },
    "3.GV.04d": { distances: ["point-plan", "plans-paralleles", "point-droite", "droite-plan", "distance-donnee", "cable"], pscal3d: ["projection-longueur", "projection-vecteur", "pied-droite"] },
    "3.GV.04e": { distances: ["aire-rectangle", "aire-formule", "pyramide"] },
    "3.GV.05a": { sphere: ["plan-normal", "plan-tangent"], droites: ["perpendiculaire"], pvect: ["plan-normal"] },
    "3.GV.05b": { sphere: ["plan-mediateur", "mediatrice-plan", "hauteur-plan"] },
    "3.GV.05c": { sphere: ["sphere-centre", "rayon-point", "sphere-developpee", "cercle-section", "droite-sphere"] },
    "3.GV.05d": { sphere: ["plan-tangent", "sphere-tangente"], cercletan: ["v27-tan-centre", "v27-tan-h"] },
    "3.GV.06a": { pvect: ["produit-vectoriel", "plan-normal", "aire-parallelogramme"] },
    "3.GV.06b": { pvect: ["aire-parallelogramme", "aire-triangle", "plan-normal"] },
    "3.GV.06c": { pvect: ["produit-mixte", "volume-parallelepipede", "volume-tetraedre", "coplanaires-m"] },
    "3.GV.06d": { pvect: ["distance-point-droite", "droites-gauches"], distances: ["point-droite", "cable"] },
    "3.PS.01a": { combi: ["puissance-qcm", "puissance-code", "puissance-cadenas", "chiffres-distincts"] },
    "3.PS.01b": { combi: ["course", "etagere", "photo", "anagramme", "anagramme-repetition", "cote-a-cote", "factorielle-quotient"] },
    "3.PS.01c": { combi: ["podium", "bureau", "tierce", "machines", "factorielle-quotient"] },
    "3.PS.01d": { combi: ["groupe-jass", "groupe-loto", "groupe-livres", "combinaisons-pizza", "combinaisons-mains", "combinaisons-deleg", "poignees-inverse"] },
    "3.PS.01e": { combi: ["comite-exact", "au-moins-une", "cote-a-cote", "chiffres-distincts", "machines"] },
    "3.PS.02a": { probaxiomes: ["au-moins-un-six", "au-moins-un-as", "incompatibles"] },
    "3.PS.02b": { probaxiomes: ["simultane-mixte", "simultane-deux", "tous-differents-lettres", "tous-differents-chiffres", "tous-differents-anniversaires", "jass", "deux-des-produit", "deux-des-six", "deux-des-somme", "deux-des-ecart", "machines-panne"] },
    "3.PS.02c": { probaxiomes: ["reunion", "intersection", "sondage-lecture", "sondage-animaux", "sondage-loisirs", "a-seulement", "de-truque-pair", "de-truque-six", "de-truque-petit", "incompatibles"] },
    /* 4e (formes du 03.12 ; à revoir quand la 4e sera « prête pour le test ») */
    "4.AN.01a": { primitives: ["verifier", "condition", "pente-donnee"] },
    "4.AN.01b": { primitives: ["polynome", "inverse-carre", "affine-puissance", "puissance-rac", "cosinus", "puissance-xrac", "simplifier", "puissance-negative", "affine-negative", "trig-exp", "ln-affine"] },
    "4.AN.01c": { primitives: ["condition", "pente-donnee", "position-drone", "cout-marginal", "position-ascenseur", "position-chariot"] },
    "4.AN.02a": { integrale: ["aire-trapeze", "constante", "sinus"], aireint: ["changement-signe", "cubique-impaire"] },
    "4.AN.02b": { integrale: ["chasles", "bornes-inversees", "linearite"] },
    "4.AN.02c": { integrale: ["moyenne-temperature", "moyenne", "nombre-c"] },
    "4.AN.03a": { integrale: ["polynome", "racine", "inverse-carre", "cosinus-constante", "sinus", "cosinus-2x", "affine-puissance", "borne-quadratique", "borne-cube", "freinage", "debit", "u-prime-u-n"] },
    "4.AN.05a": { aireint: ["sous-courbe", "parabole-axe", "changement-signe", "cubique-impaire", "parametre-borne"] },
    "4.AN.05b": { aireint: ["droite-parabole", "deux-paraboles", "parabole-droite", "racine-droite", "corde", "parametre-droite", "trois-courbes"] },
    "4.AN.06a": { lnexp: ["derivee-ln", "integrale-inverse", "ln-puissance", "ln-equation", "ln-somme", "ln-quotient"] },
    "4.AN.06b": { lnexp: ["exp-simple", "exp-affine", "derivee-exp", "integrale-exp"] },
    "4.AN.06c": { lnexp: ["produit-ln", "produit-exp", "ln-compose", "ln-affine", "exp-quadratique", "exp-compose", "produit-x2ln", "u-prime-exp", "u-prime-sur-u", "integrale-inverse", "integrale-exp"] },
    "4.AN.06d": { lnexp: ["minimum-ln", "maximum-exp", "tangente-ln", "tangente-exp", "ln-sur-x"] },
    "4.AN.07a": { croissance: ["vitesse-bacteries", "vitesse-placement", "vitesse-ville", "taux-bactéries", "taux-levures", "taux-abonnés", "seuil", "medicament-temps", "taux-continu", "deux-mesures"] },
    "4.AN.07b": { croissance: ["demi-vie-jours", "demi-vie-ans", "demi-vie-heures", "taux-doublement", "doublement", "carbone14", "doublement-annuel"] },
    "4.AN.07c": { croissance: ["limitee-valeur-ventes", "limitee-ventes", "refroidissement-temperature", "limitee-rumeur", "refroidissement-temps", "limitee-valeur-mots", "limitee-valeur-rumeur", "limitee-mots"] },
    "4.AN.08a": { eqdiff: ["verifier", "x-y-prime", "ay-plus-f-exp"] },
    "4.AN.08b": { eqdiff: ["y-egal-ky", "separable-xy", "ay-plus-b", "separable-y2", "equilibre"] },
    "4.AN.08c": { eqdiff: ["trouver-k", "ay-plus-f-donnee", "ay-plus-f-affine", "ay-plus-f-exp", "x-y-prime"] },
    "4.AN.09a": { eqdiff: ["refroidissement", "chute", "equilibre"] },
    "4.AN.09b": { eqdiff: ["refroidissement", "chute", "trouver-k"] },
    "4.AN.10a": { suitegeom: ["arith-terme", "raison-arith", "somme-arith-epargne", "somme-arith-gradins", "somme-arith-course"] },
    "4.AN.10b": { suitegeom: ["geo-terme", "raison-geo", "somme-geo-grains", "somme-geo-message", "somme-geo-plante", "seuil", "nombre-termes"] },
    "4.AN.10c": { suitegeom: ["seuil", "arithmetico-geometrique", "epargne"] },
    "4.AN.10d": { serie: ["somme-infinie", "balle", "periodique", "periodique-decale", "flocon", "carres-imbriques"] },
    "4.AN.11a": { serie: ["dalembert", "rang-precision", "telescopique", "telescopique-2"] },
    "4.AN.11b": { serie: ["parametre", "maclaurin-geo", "dalembert"] },
    "4.AN.11c": { serie: ["maclaurin-exp", "maclaurin-ln", "maclaurin-geo"] },
    "4.NC.01a": { cplxalg: ["conjugue", "conjugue-equation", "inverse-re", "inverse-im"] },
    "4.NC.01b": { cplxalg: ["somme", "produit", "puissance-i", "cube", "racine-carree", "equation-lineaire"] },
    "4.NC.01c": { cplxalg: ["inverse-re", "quotient", "inverse-im"] },
    "4.NC.02a": { cplxtrig: ["module", "argument", "module-produit", "module-quotient"] },
    "4.NC.02b": { cplxtrig: ["forme-algebrique-4", "forme-algebrique-3", "argument"] },
    "4.NC.02c": { cplxtrig: ["argument-puissance", "moivre", "module-produit", "argument-produit", "argument-quotient"] },
    "4.NC.02d": { cplxtrig: ["argument-puissance", "moivre", "module-produit", "argument-produit", "argument-quotient", "module-quotient", "argument-quotient-puissances", "plus-petit-n-positif", "partie-puissance-3", "plus-petit-n-reel", "partie-puissance-6"] },
    "4.NC.03a": { cplxeq: ["lieu-mediatrice", "lieu-cercle", "lieu-axe"], cplxtrig: ["module"] },
    "4.NC.03b": { cplxeq: ["lieu-mediatrice", "lieu-cercle", "lieu-axe"] },
    "4.NC.03c": { cplxeq: ["racines-n-argument", "lieu-argument"], cplxtrig: ["plus-petit-n-positif", "plus-petit-n-reel"] },
    "4.NC.04a": { cplxeq: ["trinome", "discriminant", "carre-negatif", "coefficients-b", "coefficients-c", "trinome-a", "autre-racine", "cubique-z"] },
    "4.NC.04b": { cplxeq: ["racine-cubique", "racines-n-argument", "racines-n-module"] },
    "4.NC.04c": { cplxeq: ["racines-n-module"], cplxtrig: ["moivre", "partie-puissance-3", "partie-puissance-6"] },
    "4.GV.01a": { translin: ["image-point", "colonnes", "antecedent"] },
    "4.GV.01b": { translin: ["symdiag", "homothetie", "rot90", "rot-90", "rotation-angle", "projection-droite"] },
    "4.GV.01c": { translin: ["composition", "aire-composee"], matrices: ["produit", "puissance-cisaillement"] },
    "4.GV.01d": { translin: ["aire-image", "aire-composee", "aire-parametre"] },
    "4.GV.02a": { appllin: ["composantes-vers-canonique", "image", "composantes", "changement-base", "image-par-base"] },
    "4.GV.02d": { appllin: ["noyau", "det-nul", "image-appartient", "parametre-noyau"] },
    "4.GV.02b": { matrices: ["matrice-vecteur", "combinaison", "produit", "carre", "puissance-cisaillement"] },
    "4.GV.02c": { matrices: ["determinant", "inverse", "non-inversible", "det-produit", "det-multiple", "det-inverse"] },
    "4.GV.02e": { matrices: ["cramer", "equation-matricielle"] },
    "4.GV.03a": { bases: ["appartenance", "sous-espace", "combinaison-coplanaire"] },
    "4.GV.03b": { bases: ["liee-plan", "liee-espace", "combinaison-coplanaire"] },
    "4.GV.03c": { bases: ["dimension", "liee-espace", "liee-plan"] },
    "4.GV.03d": { bases: ["composantes-plan", "vers-usuelle", "composantes-espace", "changement-base"] },
    "4.GV.04a": { geoesp: ["perspective-dessin", "perspective-reelle", "diag-cube"] },
    "4.GV.04b": { geoesp: ["section-triangle", "section-diagonale", "section-parallele-pyr", "section-hexagone"] },
    "4.GV.04c": { geoesp: ["diag-pave", "diag-cube", "angle-arete-base", "angle-diag-base", "angle-faces"] },
    "4.GV.04d": { geoesp: ["vol-pyr-apotheme", "tronc-cone", "section-parallele-pyr", "section-triangle"] },
    "4.PS.01a": { statdesc: ["moyenne-classes", "effectif-inconnu", "mediane-classes"] },
    "4.PS.01b": { statdesc: ["moyenne-classes", "mediane-classes", "effectif-inconnu", "affine-m-CHF", "affine-m-points", "affine-m-°C", "ajout-valeur"] },
    "4.PS.01c": { statdesc: ["ecart-type-buts", "konig-V", "konig-s", "ecart-type-points", "ecart-type-nombre", "affine-s-CHF", "affine-s-points", "affine-s-°C"] },
    "4.PS.01d": { statdesc: ["deux-groupes", "centree-reduite", "ajout-valeur"] },
    "4.PS.02a": { condbayes: ["arbre-contraire", "tableau-transport", "tableau-colonne-transport", "arbre-produit", "tableau-colonne-lunettes", "tableau-sport", "tableau-colonne-sport", "tableau-lunettes", "definition", "definition-b", "urne-second", "urne-mixte", "urne-deux"] },
    "4.PS.02b": { condbayes: ["probas-totales-defaut", "probas-totales-tennis", "probas-totales-retard", "machines-ampoules", "machines-téléphones", "machines-pièces", "stylos"] },
    "4.PS.02c": { condbayes: ["independance-union", "independance-aucun", "independance-inter", "independance-inconnue"] },
    "4.PS.02d": { condbayes: ["test-maladie", "test-virus", "test-allergie", "machines-ampoules", "machines-téléphones", "machines-pièces", "stylos"] },
    "4.PS.03a": { varalea: ["loi-manquante", "jeu-de", "valeur-inconnue"] },
    "4.PS.03b": { varalea: ["esperance", "ecart-type-ticket", "variance", "jeu-equitable", "transformation-E", "urne-esperance", "transformation-V", "transformation-s", "mise-equitable"] },
    "4.PS.03c": { binomiale: ["au-moins-un-grele", "au-moins-un-de", "loi-germe", "loi-touche", "loi-réussit", "au-moins-un-spam", "au-plus-un", "coefficient-buts", "coefficient-réponses", "coefficient-pile", "au-moins-deux", "qcm-hasard", "taille-minimale", "somme-des"] },
    "4.PS.03d": { binomiale: ["esperance-lancers", "esperance-graines", "esperance-vols", "esperance-questions", "ecart-type", "variance", "retrouver-p", "retrouver-n"] },
    "4.PS.04a": { normale: ["demi-intervalle", "queue", "trouver-mu", "trouver-sigma"] },
    "4.PS.04b": { normale: ["centrer-reduire", "intervalle-asymetrique", "conditionnelle", "seuil", "effectif", "union-queues"] },
    "4.PS.04c": { normale: ["intervalle-centre-trajet", "intervalle-centre-qi", "intervalle-centre-taille", "intervalle-centre-ampoule", "intervalle-centre-pates", "demi-intervalle", "queue", "effectif"] },
  };
  REF_MATU.f = REF_MATU.f || {};
  for (const c in F) REF_MATU.f[c] = Object.assign({}, REF_MATU.f[c] || {}, F[c]);
  /* la projection orthogonale (pscal3d) relève aussi de 3.GV.04d */
  if (REF_MATU.q) { REF_MATU.q["3.GV.04d"] = ["distances", "pscal3d"]; REF_MATU.q["4.PS.02d"] = ["bayes", "condbayes"]; REF_MATU.q["3.GV.03b"] = ["droite3d", "droites"]; REF_MATU.q["3.GV.03e"] = ["plans", "droite3d"]; REF_MATU.q["3.GV.05a"] = ["sphere", "droites", "pvect"]; REF_MATU.q["3.GV.05d"] = ["sphere", "cercletan"]; REF_MATU.q["3.GV.06d"] = ["pvect", "distances"]; REF_MATU.q["4.AN.02a"] = ["integrale", "aireint"]; REF_MATU.q["4.GV.01c"] = ["translin", "matrices"]; REF_MATU.q["4.NC.03a"] = ["cplxeq", "cplxtrig"]; REF_MATU.q["4.NC.03c"] = ["cplxeq", "cplxtrig"]; REF_MATU.q["4.NC.04c"] = ["cplxeq", "cplxtrig"]; /* 07.12 (/contenu, vision par compétence) */ /* les formes « Bayes » de condbayes relèvent de 4.PS.02d */ }
})();

// @paquet 14o — 03.12 (/contenu, 3e Collège « prête pour le test ») : formes de 3e par niveau (VARX f.co = [14], f.only), 3e Collège seule
/* 03.12 (/contenu, mission « 3e Collège prête pour le test », chapitre par chapitre dans l'ordre du cours ; rapport
   tools/archive/contenu_3c_03-12.md). Même mécanisme que la 1re (morceau « 12o » de src/riche_1c.js) et la 2e (« 13o » de
   src/riche_2c.js) : une entrée VARX par niveau, réservée à la 3e Collège (f.co = [14], f.only : grade 14, filière gymnasiale,
   ni MP 3e ni 4e Collège ni France) ; niveaux = difficulté (1 = automatismes de 3e, 2 et 3 = niveau d'une épreuve semestrielle
   de 3e MA1 / MA2), chaque niveau mélange au moins 3 techniques (TECH de 3e par accesseurs) et 4 formes ; formes existantes
   reprises par leur ctx (old) ; toujours des COPIES. Niveau MA1 / MA2 : une forme réservée au MA2 (HORS_MA1 de src/engine.js,
   asymptote oblique…) est écartée du tirage d'un élève MA1 ; les notions entières MA2 gardent leur champ niv "R".
   Étalons : tools/niveau_34c.md (épreuves semestrielles 3MA1 / 3MA2 de Sismondi, déc. 2023, oral de 3e, écrit de maturité). */
(function () {
  if (typeof VARX === "undefined" || typeof TRX === "undefined") return;
  const { r6, fT, fS, QN, QX, QSet, QP, GR, GX, GSet, GP, TX } = TRX;
  const pk = (a) => a[Math.floor(R.rand() * a.length)];
  const ri = (a, b) => R.int(a, b), nz = (a, b) => R.nz(a, b);
  const TR = (v, m) => ({ v, m }), TSt = (s, m) => ({ s, m }), TP = (vals, m) => ({ spec: { kind: "pair", values: vals.map(r6) }, m });
  const g2 = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
  const par = (v) => (v < 0 ? "(" + fT(v) + ")" : fT(v));
  const sg = (v) => (v < 0 ? " - " + fT(-v) : " + " + fT(v));
  /* polynôme (coefficients du plus haut degré au terme constant) en TeX, et tapé */
  const P2 = (cs, x = "x") => { let o = ""; const d = cs.length - 1; cs.forEach((c, i) => { c = r6(c); if (!c) return; const p = d - i, a = Math.abs(c), k = p === 0 ? fT(a) : a === 1 ? "" : fT(a), t = k + (p === 0 ? "" : p === 1 ? x : x + "^{" + p + "}"); o += o === "" ? (c < 0 ? "-" : "") + t : (c < 0 ? " - " : " + ") + t; }); return o || "0"; };
  const pv = (cs, x) => cs.reduce((a, c) => a * x + c, 0);
  const xm = (p, x = "x") => (p === 0 ? x : p > 0 ? x + " - " + fT(p) : x + " + " + fT(-p));
  const lim = (to) => "\\lim_{x \\to " + to + "}";
  const cases = (rows) => "f(x) = \\begin{cases} " + rows.map(([e, c]) => e + " & \\text{si } " + c).join(" \\\\ ") + " \\end{cases}";
  const choose = (q, opts, sol, o) => { const k = opts.findIndex((x) => x[1]) + 1;
    const x = QN(q + opts.map((x, i) => "<br><b>" + (i + 1) + ")</b>&nbsp; " + x[0]).join("") + "<br>Tape le numéro de la bonne proposition.", k, sol + " C'est la proposition " + k + ".",
      { ctx: o.ctx, guide: (o.guide || []).concat([GR("Numéro de la bonne proposition ?", k, k + ") " + opts[k - 1][0] + ".")]), traps: opts.map((x, i) => (x[1] ? null : TR(i + 1, x[2]))).filter(Boolean) });
    return Object.assign(x, { choix: opts.length, shownOk: true }); };
  const L14 = {}, T14 = {}, C14L = {};
  const prof14 = () => { const p = typeof state !== "undefined" && state && state.profile; return !!(p && p.system === "CH" && p.track !== "mp" && p.grade === 14); };
  /* forme réservée au MA2 (HORS_MA1, src/engine.js) : jamais tirée pour un élève MA1 (niv absent ou « N ») */
  const horsMA1 = (id, q) => { const p = (typeof Engine !== "undefined" && Engine.curProf) || (typeof state !== "undefined" && state && state.profile); if (!p || p.niv === "R" || typeof HORS_MA1 === "undefined" || !HORS_MA1[id]) return false;
    const t = String(q.ctx || "") + " " + String(q.q || ""); return HORS_MA1[id].some((r) => r.test(t)); };
  /* copie : une forme d'origine peut renvoyer un objet partagé (jamais de co ou de ctx de 3e sur l'original) */
  const C14 = (f) => () => { const q = f(); return q ? Object.assign({}, q, { co: [14] }) : q; };
  const add = (id, lv, fns) => { (L14[id] = L14[id] || {})[lv] = C14(() => { for (let t = 0; t < 20; t++) { let q = null; try { q = pk(fns)(); } catch (e) { q = null; } if (q && !horsMA1(id, q)) return q; } return GEN[id](lv); }); };
  const pool = (id, lv) => [() => GEN[id](lv)].concat(((typeof VAR !== "undefined" && VAR[id] && VAR[id][lv]) || []).filter((f) => !f.co), ((VARX[id] && VARX[id][lv]) || []).filter((f) => !f.co));
  /* forme existante par son ctx (« abc* » = préfixe) */
  const old = (id, lv, ctxs) => () => { const fs = pool(id, lv), hit = (c) => ctxs.some((x) => (x.endsWith("*") ? String(c || "").startsWith(x.slice(0, -1)) : x === c));
    for (let t = 0; t < 80; t++) { let q = null; try { q = pk(fs)(); } catch (e) { q = null; } if (q && hit(q.ctx)) return q; } return null; };

  /* 08.12 (/entretien, chapitres à la demande ; tools/decoupe_chap.py, tools/poids.md) : outils communs aux chapitres ci-dessous,
     chacun dans sa propre IIFE (marque « // @chapitre », build.py : chargé à la demande) ; registres posés à la fin de
     chaque chapitre, pour ses notions (même texte qu'avant, sur la liste des notions du chapitre). */
  const __reg = (__ks, __ts) => {
    /* ---------- registres : niveaux de 3e (VARX), TECH et COMPS de 3e (accesseurs), notions sans montée de niveau ---------- */
    globalThis.NO14 = (id, lv) => (L14[id] && L14[id][lv] ? L14[id][lv]() : null);
    globalThis.PRET14 = (globalThis.PRET14 || []).concat(__ks);
    for (const id of __ks) for (const lv of [1, 2, 3]) { const f = () => NO14(id, lv); f.co = [14]; f.only = true; VARX[id] = VARX[id] || {}; VARX[id][lv] = (VARX[id][lv] || []).concat([f]); }
    /* accesseur : le profil de 3e lit ses techniques ; les autres classes lisent la valeur précédente (accesseur d'une autre classe compris) */
    const getter = (O, id, v14) => { if (!O) return; const d0 = Object.getOwnPropertyDescriptor(O, id), prev = () => (d0 ? (d0.get ? d0.get.call(O) : d0.value) : undefined);
      Object.defineProperty(O, id, { configurable: true, enumerable: true, get: () => (prof14() ? v14 : prev()), set: (v) => Object.defineProperty(O, id, { value: v, writable: true, configurable: true, enumerable: true }) }); };
    for (const id of __ts) { if (typeof TECH !== "undefined") getter(TECH, id, T14[id]); if (typeof COMPS !== "undefined" && C14L[id]) getter(COMPS, id, C14L[id]); }
  };
  /* 10.12 (/contenu, « Je sais… » de 3e, 1. Prérequis « factoriser un polynôme (racine évidente, degré 3 ou 4) ») : la notion
     polyfact servait en 3e les questions du générateur, sans étiquette (0 forme mesurée, ligne « bientôt ») ; formes du générateur
     étiquetées comme en 2e (oldT de src/riche_2c.js) : racine donnée, racine évidente, bicarrée, racine fractionnaire. */
  const oldT14 = (id, lv, re, ctx) => () => { const fs = pool(id, lv); for (let t = 0; t < 60; t++) { let q = null; try { q = pk(fs)(); } catch (e) { q = null; } if (q && !q.ctx && re.test(String(q.q))) return Object.assign({}, q, { ctx }); } return null; };
  add("polyfact", 1, [oldT14("polyfact", 1, /Sachant que/, "racine-donnee"), oldT14("polyfact", 2, /racine évidente/, "racine-evidente")]);
  add("polyfact", 2, [oldT14("polyfact", 2, /racine évidente/, "racine-evidente"), oldT14("polyfact", 3, /x\^4/, "bicarree"), oldT14("polyfact", 1, /Sachant que/, "racine-donnee")]);
  add("polyfact", 3, [oldT14("polyfact", 3, /^(?!.*x\^4)/, "racine-frac"), oldT14("polyfact", 3, /x\^4/, "bicarree"), oldT14("polyfact", 2, /racine évidente/, "racine-evidente")]);
  T14.polyfact = [["Racine donnée ou évidente, Horner", ["racine-donnee", "racine-evidente"]], ["Bicarrée (t = x²)", ["bicarree"]], ["Deux racines entières et une fractionnaire", ["racine-frac"]]];
  C14L.polyfact = ["Racine donnée, Horner, trinôme restant", "Racine évidente, bicarrée", "Racine fractionnaire, bicarrée (épreuve)"];
  __reg(["polyfact"], ["polyfact"]);
  globalThis.C34C14 = { r6, fT, fS, QN, QX, QSet, QP, GR, GX, GSet, GP, TX, pk, ri, nz, TR, TSt, TP, g2, par, sg, P2, pv, xm, lim, cases, choose, L14, T14, C14L, prof14, horsMA1, C14, add, pool, old, __reg };
})();
// @chapitre asymptotes continuite limites limitinf — Chapitre 2. Limites et continuité (3.AN.01–02 ; étalons E-3.
(function () {
  if (typeof C34C14 === "undefined") return;
  const { r6, fT, fS, QN, QX, QSet, QP, GR, GX, GSet, GP, TX, pk, ri, nz, TR, TSt, TP, g2, par, sg, P2, pv, xm, lim, cases, choose, L14, T14, C14L, prof14, horsMA1, C14, add, pool, old, __reg } = C34C14;
  const __L0 = new Set(Object.keys(L14)), __T0 = new Set(Object.keys(T14));
  /* =================== Chapitre 2. Limites et continuité (3.AN.01–02 ; étalons E-3.2-1 à E-3.2-5) =================== */
  /* ---------- limites : en un point, formes 0/0 ---------- */
  const sinAx = () => { const a = pk([2, 3, 4, 5, 6]), b = pk([2, 3, 4, 5, 7]); if (a === b) return null; const v = a / b;
    return QN("Calcule " + M(lim(0) + " \\frac{\\sin(" + a + "x)}{" + b + "x}") + ".", v,
      M("\\frac{\\sin(" + a + "x)}{" + b + "x} = \\frac{" + a + "}{" + b + "} \\cdot \\frac{\\sin(" + a + "x)}{" + a + "x}") + " et " + M(lim(0) + " \\frac{\\sin u}{u} = 1") + " (avec " + M("u = " + a + "x") + ") : la limite vaut " + M(fT(v)) + ".",
      { ctx: "sin-ax-bx", guide: [GR("On écrit " + M("\\frac{\\sin(" + a + "x)}{" + b + "x} = k \\cdot \\frac{\\sin(" + a + "x)}{" + a + "x}") + ". Que vaut " + M("k") + " ?", v, M("k = \\frac{" + a + "}{" + b + "}") + "."), GR("Limite ?", v, M(fT(v)) + ".")],
        traps: [TR(1 / b, "Il manque le facteur " + a + " : fais apparaître \\(\\sin(" + a + "x) \\div (" + a + "x)\\)."), TR(b / a, "C'est l'inverse."), TR(1, "\\(\\frac{\\sin(u)}{u}\\) tend vers 1 seulement si le dénominateur est exactement \\(u = " + a + "x\\).")] }); };
  const tanAx = () => { const a = pk([2, 3, 4, 5]), b = pk([3, 4, 5, 6, 7]); if (a === b || g2(a, b) === Math.min(a, b) && a % b === 0) return null; const v = a / b;
    return QN("Calcule " + M(lim(0) + " \\frac{\\tan(" + a + "x)}{" + b + "x}") + ".", v,
      M("\\tan(" + a + "x) = \\frac{\\sin(" + a + "x)}{\\cos(" + a + "x)}") + " : " + M("\\frac{\\tan(" + a + "x)}{" + b + "x} = \\frac{" + a + "}{" + b + "} \\cdot \\frac{\\sin(" + a + "x)}{" + a + "x} \\cdot \\frac{1}{\\cos(" + a + "x)}") + " ; les deux derniers facteurs tendent vers 1 : limite " + M(fT(v)) + ".",
      { ctx: "tan-ax-bx", guide: [GR("Limite de " + M("\\frac{1}{\\cos(" + a + "x)}") + " en 0 ?", 1, M("\\cos 0 = 1") + "."), GR("Limite ?", v, M("\\frac{" + a + "}{" + b + "}") + ".")],
        traps: [TR(1 / b, "Fais apparaître sin(" + a + "x) ÷ (" + a + "x) : il reste le facteur " + a + " ÷ " + b + "."), TR(b / a, "C'est l'inverse.")] }); };
  /* E-3.2-1 : (2x³ − 3x² − 11x + 6)/(2x² − x − 15) en 3 → 25/11 */
  const cubique = () => { for (let t = 0; t < 40; t++) { const a = pk([2, 3, -2, 1, -1]), p = pk([1, 2]), q = nz(-4, 4), r = nz(-5, 5), u = pk([1, 2]), w = nz(-6, 6);
      const N2 = [p, q, r], D1 = [u, w], num = [p, q - a * p, r - a * q, -a * r], dn = [u, w - a * u, -a * w], Nv = pv(N2, a), Dv = pv(D1, a); if (!Dv || !Nv || Math.abs(Nv) === Math.abs(Dv) || pv(N2, -w / u) === 0) continue; const v = Nv / Dv;
      if (Number.isInteger(r6(v)) && Math.abs(v) > 12) continue;
      return QN("Calcule " + M(lim(a) + " \\frac{" + P2(num) + "}{" + P2(dn) + "}") + ".", v,
        "En " + M(a) + ", le numérateur et le dénominateur s'annulent (forme " + M("\\frac{0}{0}") + ") : ils sont divisibles par " + M("(" + xm(a) + ")") + ". " + M(P2(num) + " = (" + xm(a) + ")(" + P2(N2) + ")") + " et " + M(P2(dn) + " = (" + xm(a) + ")(" + P2(D1) + ")") + ". On simplifie : " + M("\\frac{" + P2(N2) + "}{" + P2(D1) + "}") + " tend vers " + M("\\frac{" + Nv + "}{" + Dv + "} = " + fT(v)) + ".",
        { ctx: "cubique", guide: [GR("Après division par " + M("(" + xm(a) + ")") + ", le numérateur devient " + M(P2(N2)) + ". Sa valeur en " + M(a) + " ?", Nv, M(Nv) + "."), GR("Le dénominateur devient " + M(P2(D1)) + ". Sa valeur en " + M(a) + " ?", Dv, M(Dv) + "."), GR("Limite ?", v, M(fT(v)) + ".")],
          traps: [TR(0, "0 ÷ 0 n'est pas un résultat : divise par (x − " + fT(a) + ") (Horner)."), TR(Dv / Nv, "Numérateur divisé par dénominateur."), TR(p / u, "Ce serait une limite à l'infini.")] }); } return null; };
  /* E-3.2-2 : (1 − √(1 − x²))/x² → 1/2 ; ici (c − √(c² − kx²))/x² → k/(2c) */
  const conjCarre = () => { const c = pk([1, 2, 3, 4]), k = pk([1, 2, 3, 4, 5, 8, 9]), v = k / (2 * c); if (Number.isInteger(v) && v > 2) return null; const rt = "\\sqrt{" + (c * c) + (k === 1 ? " - x^2" : " - " + k + "x^2") + "}";
    return QN("Calcule " + M(lim(0) + " \\frac{" + c + " - " + rt + "}{x^2}") + ".", v,
      "Forme " + M("\\frac{0}{0}") + ". On multiplie par la quantité conjuguée " + M(c + " + " + rt) + " : le numérateur devient " + M(c * c + " - (" + c * c + (k === 1 ? " - x^2" : " - " + k + "x^2") + ") = " + (k === 1 ? "" : k) + "x^2") + ", d'où " + M("\\frac{" + k + "}{" + c + " + " + rt + "}") + ", qui tend vers " + M("\\frac{" + k + "}{" + 2 * c + "} = " + fT(v)) + ".",
      { ctx: "conj-carre", guide: [GR("Après multiplication par la quantité conjuguée, le numérateur vaut " + M("kx^2") + ". Que vaut " + M("k") + " ?", k, M(k) + "."), GR("Le dénominateur " + M(c + " + " + rt) + " tend vers ?", 2 * c, M(2 * c) + "."), GR("Limite ?", v, M(fT(v)) + ".")],
        traps: [TR(0, "0 ÷ 0 n'est pas un résultat : multiplie par la quantité conjuguée."), TR(k / c, "Le dénominateur tend vers " + c + " + " + c + " = " + 2 * c + "."), TR(-v, "Le numérateur devient " + c * c + " − (" + c * c + " − " + k + "x²) = +" + k + "x².")] }); };
  const sinFact = () => { const a = pk([2, 3, 4, 5, 6]), b = pk([2, 3, 4, 5, -2, -3]); if (Math.abs(a) === Math.abs(b)) return null; const v = a / b;
    return QN("Calcule " + M(lim(0) + " \\frac{\\sin(" + a + "x)}{x^2" + sg(b) + "x}") + ".", v,
      M("x^2" + sg(b) + "x = x(" + xm(-b) + ")") + " : " + M("\\frac{\\sin(" + a + "x)}{x(" + xm(-b) + ")} = \\frac{\\sin(" + a + "x)}{x} \\cdot \\frac{1}{" + xm(-b) + "}") + ". " + M(lim(0) + " \\frac{\\sin(" + a + "x)}{x} = " + a) + " et " + M("\\frac{1}{" + xm(-b) + "} \\to \\frac{1}{" + b + "}") + " : limite " + M(fT(v)) + ".",
      { ctx: "sin-factorise", guide: [GR("Limite de " + M("\\frac{\\sin(" + a + "x)}{x}") + " en 0 ?", a, M(a) + " (car " + M("\\frac{\\sin(" + a + "x)}{x} = " + a + " \\cdot \\frac{\\sin(" + a + "x)}{" + a + "x}") + ")."), GR("Limite ?", v, M(fT(v)) + ".")],
        traps: [TR(1 / b, "sin(" + a + "x) ÷ x tend vers " + a + ", pas vers 1."), TR(a, "Il reste le facteur 1 ÷ (x " + (b < 0 ? "− " + -b : "+ " + b) + "), qui tend vers 1 ÷ " + fT(b) + "."), TR(b / a, "C'est l'inverse.")] }); };
  add("limites", 1, [old("limites", 1, ["lecture-gauche", "lecture-droite"]), old("limites", 1, ["polynome"]), old("limites", 1, ["rationnelle-directe"]), sinAx]);
  add("limites", 2, [old("limites", 2, ["factorisation"]), old("limites", 2, ["deux-factorisations"]), old("limites", 2, ["cube"]), cubique, tanAx, old("limites", 3, ["conjuguee"])]);
  add("limites", 3, [old("limites", 3, ["conjuguee"]), conjCarre, old("limites", 3, ["fractions-etagees"]), old("limites", 3, ["parametre"]), sinFact]);
  T14.limites = [["Lire une limite sur un graphique", ["lecture-gauche", "lecture-droite"]], ["Limite par substitution", ["polynome", "rationnelle-directe"]], ["Forme 0/0 : factoriser et simplifier", ["factorisation", "deux-factorisations", "cube", "cubique", "fractions-etagees", "parametre"]],
    ["Forme 0/0 : quantité conjuguée", ["conjuguee", "conj-carre"]], ["Limites trigonométriques (sin u / u → 1)", ["sin-ax-bx", "tan-ax-bx", "sin-factorise"]]];
  C14L.limites = ["Lire une limite, limite par substitution, sin(ax)/(bx)", "Forme 0/0 : factorisation (Horner), conjuguée, tan(ax)/(bx)", "Conjuguée, fractions étagées, paramètre, sin(ax)/(x² + bx)"];

  /* ---------- limitinf : limites à l'infini ---------- */
  const desordre = () => { const a = pk([2, 3, 4, 5, -2, -3]), d = pk([2, 3, 5, 6, -4]), b = nz(-6, 6), e = nz(-9, 9), c = nz(-7, 7), v = a / d; if (Math.abs(v) === 1 || Number.isInteger(r6(v)) && Math.abs(v) > 3) return null; const inf = pk(["+\\infty", "-\\infty"]);
    const num = fT(c) + (b < 0 ? " - " : " + ") + (Math.abs(b) === 1 ? "" : Math.abs(b)) + "x" + (a < 0 ? " - " : " + ") + Math.abs(a) + "x^2", dn = fT(e) + (d < 0 ? " - " : " + ") + Math.abs(d) + "x^2";
    return QN("Calcule " + M(lim(inf) + " \\frac{" + num + "}{" + dn + "}") + ".", v,
      "Les termes de plus haut degré sont " + M(fT(a) + "x^2") + " et " + M(fT(d) + "x^2") + " (ils ne sont pas écrits en premier) : la limite vaut " + M("\\frac{" + a + "}{" + d + "} = " + fT(v)) + ".",
      { ctx: "degres-desordre", guide: [GR("Coefficient du terme de plus haut degré du numérateur ?", a, M(fT(a) + "x^2") + "."), GR("Limite ?", v, M(fT(v)) + ".")],
        traps: [TR(c / e, "Ce sont les termes constants : à l'infini, ce sont les termes en x² qui comptent."), TR(d / a, "Numérateur divisé par dénominateur."), b && TR(b / d, "Le terme dominant du numérateur est en \\(x^2\\), pas en x.")] }); };
  const racinePlus = () => { const a = pk([2, 3, 4, 5]), c = pk([2, 3, 4, 6, 8, -2, -3]), b = nz(-9, 9), d = nz(-7, 7), v = a / c; if (Math.abs(v) === 1) return null;
    return QN("Calcule " + M(lim("+\\infty") + " \\frac{\\sqrt{" + P2([a * a, b, 0]) + "}}{" + P2([c, d]) + "}") + ".", v,
      "Pour " + M("x > 0") + " : " + M("\\sqrt{" + P2([a * a, b, 0]) + "} = x\\sqrt{" + a * a + (b < 0 ? " - " : " + ") + "\\frac{" + Math.abs(b) + "}{x}}") + " (car " + M("\\sqrt{x^2} = x") + ") ; on divise par " + M("x") + " : la limite vaut " + M("\\frac{\\sqrt{" + a * a + "}}{" + c + "} = " + fT(v)) + ".",
      { ctx: "racine-plus-infini", guide: [GR(M("\\sqrt{" + P2([a * a, b, 0]) + "}") + " se comporte comme " + M("kx") + " pour " + M("x") + " très grand. Que vaut " + M("k") + " ?", a, M("\\sqrt{" + a * a + "} = " + a) + "."), GR("Limite ?", v, M(fT(v)) + ".")],
        traps: [TR((a * a) / c, "La racine de \\(" + a * a + "x^2\\) est \\(" + a + "x\\)."), TR(-v, "Pour x > 0, √(x²) = x : pas de changement de signe ici."), TR(c / a, "C'est l'inverse.")] }); };
  const deuxRacines = () => { const a = nz(-8, 8), b = nz(-8, 8); if (a === b || Math.abs(a - b) < 2) return null; const v = (a - b) / 2;
    return QN("Calcule " + M(lim("+\\infty") + " \\left(\\sqrt{" + P2([1, a, 0]) + "} - \\sqrt{" + P2([1, b, 0]) + "}\\right)") + ".", v,
      "Forme " + M("\\infty - \\infty") + " : on multiplie et on divise par la somme des racines. Le numérateur devient " + M("(" + P2([1, a, 0]) + ") - (" + P2([1, b, 0]) + ") = " + P2([a - b, 0])) + " ; le dénominateur se comporte comme " + M("2x") + " : la limite vaut " + M("\\frac{" + (a - b) + "}{2} = " + fT(v)) + ".",
      { ctx: "deux-racines", guide: [GR("Après multiplication par la quantité conjuguée, le numérateur vaut " + M("kx") + ". Que vaut " + M("k") + " ?", a - b, M(a - b) + "."), GR("Le dénominateur se comporte comme " + M("mx") + ". Que vaut " + M("m") + " ?", 2, M("x + x = 2x") + "."), GR("Limite ?", v, M(fT(v)) + ".")],
        traps: [TR(0, "∞ − ∞ n'est pas 0 : multiplie par la quantité conjuguée."), TR(a - b, "Le dénominateur √… + √… se comporte comme 2x : divise par 2."), TR((b - a) / 2, "Attention à l'ordre de la soustraction.")] }); };
  add("limitinf", 1, [old("limitinf", 1, ["degres-egaux"]), desordre, old("limitinf", 1, ["tableau-valeurs"]), old("limitinf", 1, ["concentration", "abonnes", "parachutiste"])]);
  add("limitinf", 2, [old("limitinf", 2, ["carre"]), old("limitinf", 2, ["produit"]), old("limitinf", 2, ["difference"]), racinePlus]);
  add("limitinf", 3, [old("limitinf", 3, ["conjuguee-infini"]), deuxRacines, old("limitinf", 3, ["racine-moins-infini"]), old("limitinf", 3, ["parametre-infini"]), old("limitinf", 2, ["difference"])]);
  T14.limitinf = [["Termes de plus haut degré (quotient de polynômes)", ["degres-egaux", "degres-desordre", "carre", "produit", "parametre-infini"]], ["Lire une limite dans un tableau de valeurs", ["tableau-valeurs"]], ["Valeur limite d'un modèle", ["concentration", "abonnes", "parachutiste"]],
    ["Réduire au même dénominateur", ["difference"]], ["Racines à l'infini (√(x²) = |x|, quantité conjuguée)", ["racine-plus-infini", "conjuguee-infini", "deux-racines", "racine-moins-infini"]]];
  C14L.limitinf = ["Limite d'un quotient à l'infini, valeur limite d'un modèle", "Quotients développés, différence de fractions, racine à l'infini", "Quantité conjuguée à l'infini, √(x²) = |x|, paramètre"];

  /* ---------- asymptotes ---------- */
  const ahForme = () => { const k = nz(-6, 6), c = nz(-9, 9), a = nz(-5, 5); if (Math.abs(k) === 1 || k === a) return null; const askV = R.rand() < 0.5;
    const f = "f(x) = " + fT(k) + (c < 0 ? " - " : " + ") + "\\frac{" + Math.abs(c) + "}{" + xm(a) + "}";
    return QP("Donne les équations des asymptotes de " + M(f) + " : verticale " + M("x = p") + " et horizontale " + M("y = q") + ". Réponds « p ; q ».", [a, k],
      M("\\frac{" + Math.abs(c) + "}{" + xm(a) + "}") + " n'est pas défini en " + M(a) + " et tend vers 0 à l'infini : asymptote verticale " + M("x = " + a) + ", asymptote horizontale " + M("y = " + k) + ".",
      { ctx: "ah-forme-k", guide: [GR("Valeur interdite (asymptote verticale) ?", a, M(a) + "."), GR("Limite de " + M("f") + " à l'infini ?", k, M(k) + ".")], traps: [TP([-a, k], "x − (" + fT(a) + ") s'annule en x = " + fT(a) + "."), TP([k, a], "Verticale d'abord, horizontale ensuite."), TP([a, c], "Le terme en fraction tend vers 0 : il reste " + fT(k) + ".")] }); };
  const ahTrinomes = () => { for (let t = 0; t < 30; t++) { const a = pk([2, 3, 4, -2, -3]), d = pk([1, 2, 4, -1]), b = nz(-6, 6), c = nz(-9, 9), e = nz(-6, 6), f = nz(-9, 9); if (e * e - 4 * d * f >= 0 && R.rand() < 0.5) continue; const v = a / d; if (Math.abs(v) === 1 || !Number.isInteger(r6(2 * v))) continue;
      return QN("La fonction " + M("f(x) = \\frac{" + P2([a, b, c]) + "}{" + P2([d, e, f]) + "}") + " a une asymptote horizontale " + M("y = k") + ". Que vaut " + M("k") + " ?", v,
        "Numérateur et dénominateur sont de degré 2 : " + M(lim("\\pm\\infty") + " f(x) = \\frac{" + a + "}{" + d + "} = " + fT(v)) + ". Asymptote " + M("y = " + fT(v)) + ".",
        { ctx: "ah-trinomes", guide: [GR("Rapport des coefficients de " + M("x^2") + " ?", v, M(fT(v)) + ".")], traps: [TR(c / f, "C'est f(0) : à l'infini, ce sont les termes en x² qui comptent."), TR(d / a, "Numérateur divisé par dénominateur."), TR(0, "Les degrés sont égaux : l'asymptote n'est pas y = 0.")] }); } return null; };
  const positionAH = () => { const k = nz(-5, 5), c = nz(-8, 8), a = nz(-5, 5), plus = R.rand() < 0.5; const dessus = plus ? c > 0 : c < 0;
    return choose("Soit " + M("f(x) = " + fT(k) + (c < 0 ? " - " : " + ") + "\\frac{" + Math.abs(c) + "}{" + xm(a) + "}") + ". Quand " + M("x \\to " + (plus ? "+\\infty" : "-\\infty")) + ", où est la courbe de " + M("f") + " par rapport à son asymptote horizontale " + M("y = " + k) + " ?",
      [["au-dessus de l'asymptote", dessus, "Étudie le signe de " + M("f(x) - " + par(k)) + " pour " + M("x") + " très " + (plus ? "grand" : "petit") + "."], ["en dessous de l'asymptote", !dessus, "Étudie le signe de " + M("f(x) - " + par(k)) + " pour " + M("x") + " très " + (plus ? "grand" : "petit") + "."]],
      M("f(x) - " + par(k) + " = \\frac{" + c + "}{" + xm(a) + "}") + " ; pour " + M("x") + " très " + (plus ? "grand" : "petit (négatif)") + ", " + M(xm(a)) + " est " + (plus ? "positif" : "négatif") + ", donc " + M("f(x) - " + par(k)) + " est " + (dessus ? "positif : la courbe est au-dessus" : "négatif : la courbe est en dessous") + ".",
      { ctx: "position-ah", guide: [GR("Signe de " + M("f(x) - " + par(k)) + " (tape 1 si positif, −1 si négatif) ?", dessus ? 1 : -1, dessus ? "Positif." : "Négatif.")] }); };
  /* E-3.2 Ex. 2b : construire une fonction à partir de ses asymptotes */
  const construire = () => { for (let t = 0; t < 30; t++) { const p = nz(-5, 5), q = nz(-5, 5), x0 = ri(-4, 4); if (x0 === p) continue; const y0 = ri(-6, 6), a = q, b = y0 * (x0 - p) - q * x0; if (!b || a * -p === b) continue;
      return QP("La fonction " + M("f(x) = \\frac{ax + b}{" + xm(p) + "}") + " a pour asymptote horizontale " + M("y = " + q) + " et sa courbe passe par " + M("(" + x0 + " \\,;\\, " + y0 + ")") + ". Donne " + M("a") + " et " + M("b") + ". Réponds « a ; b ».", [a, b],
        "Asymptote horizontale : " + M(lim("\\infty") + " f(x) = a") + ", donc " + M("a = " + a) + ". Point : " + M("\\frac{" + a + " \\cdot " + par(x0) + " + b}{" + x0 + " - " + par(p) + "} = " + y0) + ", " + M(a * x0 + " + b = " + y0 * (x0 - p)) + ", " + M("b = " + b) + ".",
        { ctx: "construire-ab", guide: [GR(M("a") + " (asymptote horizontale) ?", a, M(a) + "."), GR(M("b") + " ?", b, M(b) + ".")], traps: [TP([a, y0 - a * x0], "Le dénominateur vaut " + (x0 - p) + " au point donné : multiplie par lui."), TP([p, b], "L'asymptote verticale x = " + fT(p) + " vient du dénominateur ; a vient de l'asymptote horizontale.")] }); } return null; };
  /* point « trou » : facteur commun simplifié */
  const trouPoint = () => { for (let t = 0; t < 30; t++) { const a = nz(-4, 4), c = nz(-5, 5), b = nz(-5, 5); if (c === a || b === a || b === c) continue; const y = (a - b) / (a - c);
      return QP("La courbe de " + M("f(x) = \\frac{" + P2([1, -(a + b), a * b]) + "}{" + P2([1, -(a + c), a * c]) + "}") + " a une asymptote verticale et un « trou » (point manquant). Donne les coordonnées du trou. Réponds « x ; y ».", [a, y],
        M(P2([1, -(a + b), a * b]) + " = (" + xm(a) + ")(" + xm(b) + ")") + " et " + M(P2([1, -(a + c), a * c]) + " = (" + xm(a) + ")(" + xm(c) + ")") + " : pour " + M("x \\neq " + a) + ", " + M("f(x) = \\frac{" + xm(b) + "}{" + xm(c) + "}") + ". En " + M("x = " + c) + ", asymptote verticale ; en " + M("x = " + a) + ", un trou à la hauteur " + M("\\frac{" + (a - b) + "}{" + (a - c) + "} = " + fT(y)) + ".",
        { ctx: "trou-point", guide: [GR("Abscisse du trou (facteur commun) ?", a, M(a) + "."), GR("Hauteur du trou ?", y, M(fT(y)) + ".")], traps: [TP([c, y], "En x = " + fT(c) + ", c'est l'asymptote verticale (le facteur ne se simplifie pas)."), TP([a, 0], "Simplifie d'abord, puis remplace x par " + fT(a) + ".")] }); } return null; };
  /* 07.12 (/contenu, vision par compétence : 3.AN.01e « asymptote oblique » n'avait qu'une forme ; MA2 seulement : ctx « oblique-* »,
     écartés en MA1 par HORS_MA1). Modèles : E-3.2-3 (asymptotes et position relative), épreuve 3MA2. */
  const obliqueParam = () => { for (let t = 0; t < 30; t++) { const a = pk([1, 2, 3, -1, -2]), p = nz(-4, 4), q = nz(-6, 6), c = nz(-6, 6), b = q - a * p; if (!b || a * p * p + b * p + c === 0) continue;
      return QN("Pour quelle valeur de " + M("b") + " la droite " + M("y = " + (a === 1 ? "" : a === -1 ? "-" : a) + "x" + sg(q)) + " est-elle asymptote oblique de " + M("f(x) = \\frac{" + (a === 1 ? "" : a === -1 ? "-" : a) + "x^2 + bx" + sg(c) + "}{" + xm(p) + "}") + " ?", b,
        "Division de " + M(fT(a) + "x^2 + bx") + " par " + M(xm(p)) + " : quotient " + M(fT(a) + "x + (b" + sg(a * p) + ")") + ". L'asymptote oblique est " + M("y = " + fT(a) + "x + (b" + sg(a * p) + ")") + " : " + M("b" + sg(a * p) + " = " + q) + ", donc " + M("b = " + b) + ".",
        { ctx: "oblique-parametre", guide: [GR("Ordonnée à l'origine de l'asymptote quand " + M("b = 0") + " (quotient de " + M(fT(a) + "x^2") + " par " + M(xm(p)) + ") ?", a * p, M(fT(a) + "x^2 = (" + xm(p) + ")(" + fT(a) + "x" + sg(a * p) + ") + " + par(a * p * p)) + " : " + M(a * p) + "."), GR(M("b") + " ?", b, M(q + " - " + par(a * p) + " = " + b) + ".")],
          traps: [TR(q + a * p, "On résout b + " + par(a * p) + " = " + q + " : b = " + q + " − " + par(a * p) + "."), TR(q, "Le dénominateur décale l'ordonnée à l'origine : divise vraiment."), TR(q - p, "Le terme " + par(a * p) + " vient de " + fT(a) + " · " + par(p) + " : multiplie par le coefficient de x².")] }); } return null; };
  const obliquePos = () => { for (let t = 0; t < 30; t++) { const a = pk([1, 2, -1]), q = nz(-5, 5), p = nz(-4, 4), r = nz(-6, 6), plus = R.rand() < 0.5, dessus = plus ? r > 0 : r < 0, B = q - a * p, C = r - q * p; if (!B || !C) continue;
      return choose("Soit " + M("f(x) = \\frac{" + P2([a, B, C]) + "}{" + xm(p) + "}") + ", d'asymptote oblique " + M("y = " + P2([a, q])) + ". Quand " + M("x \\to " + (plus ? "+\\infty" : "-\\infty")) + ", où est la courbe de " + M("f") + " par rapport à cette asymptote ?",
        [["au-dessus de l'asymptote", dessus, "Étudie le signe du reste " + M("\\frac{" + r + "}{" + xm(p) + "}") + "."], ["en dessous de l'asymptote", !dessus, "Étudie le signe du reste " + M("\\frac{" + r + "}{" + xm(p) + "}") + "."]],
        M("f(x) = " + P2([a, q]) + " + \\frac{" + r + "}{" + xm(p) + "}") + " ; pour " + M("x") + " très " + (plus ? "grand, " : "petit (négatif), ") + M(xm(p)) + " est " + (plus ? "positif" : "négatif") + " : " + M("f(x) - (" + P2([a, q]) + ")") + " est " + (dessus ? "positif, la courbe est au-dessus." : "négatif, la courbe est en dessous."),
        { ctx: "oblique-position", guide: [GR("Reste de la division de " + M(P2([a, B, C])) + " par " + M(xm(p)) + " ?", r, M(P2([a, B, C]) + " = (" + xm(p) + ")(" + P2([a, q]) + ") " + (r < 0 ? "- " + -r : "+ " + r)) + ".")] }); } return null; };
  add("asymptotes", 1, [old("asymptotes", 1, ["verticale"]), old("asymptotes", 1, ["horizontale"]), old("asymptotes", 1, ["lecture-verticale", "lecture-horizontale"]), ahForme]);
  add("asymptotes", 2, [old("asymptotes", 2, ["deux-verticales"]), old("asymptotes", 2, ["trou"]), old("asymptotes", 2, ["centre"]), ahTrinomes, positionAH]);
  add("asymptotes", 3, [old("asymptotes", 3, ["croise"]), old("asymptotes", 3, ["oblique"]), old("asymptotes", 3, ["une-seule-verticale"]), construire, trouPoint, obliqueParam, obliquePos]);
  T14.asymptotes = [["Asymptote verticale (valeurs interdites, trou)", ["verticale", "deux-verticales", "trou", "trou-point", "une-seule-verticale"]], ["Asymptote horizontale ou oblique", ["horizontale", "ah-forme-k", "ah-trinomes", "centre", "oblique", "oblique-parametre", "oblique-position"]],
    ["Lecture graphique et position relative", ["lecture-verticale", "lecture-horizontale", "position-ah", "croise"]], ["Construire une fonction à partir de ses asymptotes", ["construire-ab"]]];
  C14L.asymptotes = ["Asymptotes verticale et horizontale d'une fonction simple", "Plusieurs asymptotes, trou, centre, position relative", "Intersection avec l'asymptote, paramètre, trou, construire une fonction"];

  /* ---------- continuite ---------- */
  /* E-3.2 Ex. 5.1 : f est-elle continue en x0 ? */
  const ouiNon = () => { const x0 = nz(-3, 3), m = nz(-3, 3), p = pk([1, -1]), yes = R.rand() < 0.5, q = nz(-4, 4), c = p * x0 * x0 + q, d = yes ? c - m * x0 : c - m * x0 + nz(-3, 3);
    const f = cases([[P2([p, 0, q]), "x < " + x0], [P2([m, d]), "x \\ge " + x0]]);
    return choose("La fonction " + M(f) + " est-elle continue en " + M("x = " + x0) + " ?", [["oui", yes, "Compare la limite à gauche et f(" + x0 + ")."], ["non", !yes, "Compare la limite à gauche et f(" + x0 + ")."]],
      "Limite à gauche : " + M(P2([p, 0, q]) + " \\to " + c) + " ; " + M("f(" + x0 + ") = " + m + " \\cdot " + par(x0) + sg(d) + " = " + (m * x0 + d)) + (yes ? " : égales, f est continue en " + M(x0) + "." : " : différentes, f n'est pas continue en " + M(x0) + "."),
      { ctx: "continue-oui-non", guide: [GR("Limite à gauche en " + M(x0) + " ?", c, M(c) + "."), GR(M("f(" + x0 + ")") + " ?", m * x0 + d, M(m * x0 + d) + ".")] }); };
  /* E-3.2 Ex. 5.1b–c : trois morceaux, une seule discontinuité */
  const discont = () => { for (let t = 0; t < 30; t++) { const x1 = ri(-3, 0), x2 = ri(1, 4), m = nz(-3, 3), b = ri(-4, 4), q = nz(-3, 3), s = pk([1, 2]);
      const at1 = R.rand() < 0.5, c1 = x1 * x1 + q, d1 = m * x1 + b, l2 = m * x2 + b, e2 = at1 ? l2 - s * x2 : l2 - s * x2 + nz(-3, 3);
      const q2 = at1 ? q + nz(-3, 3) : q; const cc1 = x1 * x1 + q2; if ((cc1 === d1) === at1) continue;
      const f = cases([[P2([1, 0, q2]), "x < " + x1], [P2([m, b]), x1 + " \\le x \\le " + x2], [P2([s, e2]), "x > " + x2]]); const x = at1 ? x1 : x2;
      return QN("En quelle abscisse la fonction " + M(f) + " n'est-elle pas continue ?", x,
        "En " + M(x1) + " : à gauche " + M(cc1) + ", " + M("f(" + x1 + ") = " + d1) + (at1 ? " (différents)" : " (égaux)") + ". En " + M(x2) + " : " + M("f(" + x2 + ") = " + l2) + ", à droite " + M(s * x2 + e2) + (at1 ? " (égaux)" : " (différents)") + ". Discontinuité en " + M(x) + ".",
        { ctx: "discontinuite", guide: [GR("Limite à gauche en " + M(x1) + " ?", cc1, M(cc1) + "."), GR(M("f(" + x1 + ")") + " ?", d1, M(d1) + "."), GR("Limite à droite en " + M(x2) + " ?", s * x2 + e2, M(s * x2 + e2) + ".")], traps: [TR(at1 ? x2 : x1, "Compare de part et d'autre de chaque raccord.")] }); } return null; };
  /* E-3.2-4 : (x² + 2x)/(x + 2) prolongé par 4x + k */
  const prolongParam = () => { const a = nz(-4, 4), m = nz(-4, 4); if (m === 2) return null; const k = 2 * a - m * a; if (!k) return null;
    const f = cases([["\\frac{" + P2([1, 0, -a * a]) + "}{" + xm(a) + "}", "x < " + a], [P2([m, 0]) + " + k", "x \\ge " + a]]);
    return QN("Pour quelle valeur de " + M("k") + " la fonction " + M(f) + " est-elle continue en " + M(a) + " ?", k,
      "À gauche : " + M("\\frac{" + P2([1, 0, -a * a]) + "}{" + xm(a) + "} = " + xm(-a)) + " (pour " + M("x \\neq " + a) + "), qui tend vers " + M(2 * a) + ". Continuité : " + M(m + " \\cdot " + par(a) + " + k = " + 2 * a) + ", donc " + M("k = " + k) + ".",
      { ctx: "prolong-param", guide: [GR("Limite à gauche en " + M(a) + " (simplifie d'abord) ?", 2 * a, M(xm(-a) + " \\to " + 2 * a) + "."), GR(M("k") + " ?", k, M(k) + ".")], traps: [TR(-m * a, "La limite à gauche n'est pas 0 : simplifie la fraction (forme 0/0)."), TR(2 * a + m * a, "Isole k : on soustrait " + fT(m * a) + ".")] }); };
  add("continuite", 1, [old("continuite", 1, ["affine-morceaux"]), old("continuite", 1, ["lecture-saut"]), old("continuite", 1, ["lecture-hauteur"]), old("continuite", 1, ["prolongement"])]);
  add("continuite", 2, [old("continuite", 2, ["parabole-droite"]), old("continuite", 2, ["parametre-deux-cotes"]), old("continuite", 2, ["tarif-*"]), ouiNon, prolongParam]);
  add("continuite", 3, [old("continuite", 3, ["trois-morceaux"]), old("continuite", 3, ["prolongement-racine"]), old("continuite", 3, ["parametre-carres"]), discont]);
  T14.continuite = [["Lire une discontinuité sur un graphique", ["lecture-saut", "lecture-hauteur"]], ["Paramètre qui rend une fonction continue", ["affine-morceaux", "parabole-droite", "parametre-deux-cotes", "trois-morceaux", "parametre-carres", "tarif-*"]],
    ["Prolongement par continuité (forme 0/0)", ["prolongement", "prolongement-racine", "prolong-param"]], ["Vérifier la continuité d'une fonction par morceaux", ["continue-oui-non", "discontinuite"]]];
  C14L.continuite = ["Lire une discontinuité, paramètre, prolongement", "Fonction par morceaux continue ou non, tarif", "Trois morceaux, deux paramètres, prolongement d'une racine"];

  Object.assign(C34C14, { sinAx, tanAx, cubique, conjCarre, sinFact, desordre, racinePlus, deuxRacines, ahForme, ahTrinomes, positionAH, construire, trouPoint, obliqueParam, obliquePos, ouiNon, discont, prolongParam });
  __reg(Object.keys(L14).filter((k) => !__L0.has(k)), Object.keys(T14).filter((k) => !__T0.has(k)));
})();
// @chapitre derivcomp derivprodquot derivref derivregles derivseconde etudefct nbderive optimderiv tangente tauxvar variations — Chapitre 3. Dérivation (3.AN.03–10 ; étalons E-3.3-1 à E-3.3
(function () {
  if (typeof C34C14 === "undefined") return;
  const { r6, fT, fS, QN, QX, QSet, QP, GR, GX, GSet, GP, TX, pk, ri, nz, TR, TSt, TP, g2, par, sg, P2, pv, xm, lim, cases, choose, L14, T14, C14L, prof14, horsMA1, C14, add, pool, old, sinAx, tanAx, cubique, conjCarre, sinFact, desordre, racinePlus, deuxRacines, ahForme, ahTrinomes, positionAH, construire, trouPoint, obliqueParam, obliquePos, ouiNon, discont, prolongParam, __reg } = C34C14;
  const __L0 = new Set(Object.keys(L14)), __T0 = new Set(Object.keys(T14));
  /* =================== Chapitre 3. Dérivation (3.AN.03–10 ; étalons E-3.3-1 à E-3.3-5) =================== */
  /* E-3.3-2 : dériver sin²(7x) */
  const sinCarre = () => { const a = pk([3, 5, 7]);
    return QN("Soit " + M("f(x) = \\sin^2(" + a + "x)") + ". Calcule " + M("f'\\left(\\frac{\\pi}{" + 12 * a + "}\\right)") + ".", a / 2,
      M("f'(x) = 2\\sin(" + a + "x) \\cdot \\cos(" + a + "x) \\cdot " + a + " = " + a + "\\sin(" + 2 * a + "x)") + ". En " + M("x = \\frac{\\pi}{" + 12 * a + "}") + " : " + M(a + "\\sin\\left(\\frac{\\pi}{6}\\right) = " + fT(a / 2)) + ".",
      { ctx: "sin-carre", guide: [GX("Dérivée de " + M("u^2") + " avec " + M("u = \\sin(" + a + "x)") + " : " + M("2u \\cdot u'") + ". Que vaut " + M("u'") + " ? (écris cos(…))", a + "cos(" + a + "x)", M(a + "\\cos(" + a + "x)") + "."), GR(M("f'\\left(\\frac{\\pi}{" + 12 * a + "}\\right)") + " ?", a / 2, M(fT(a / 2)) + ".")],
        traps: [TR(1 / 2, "N'oublie pas la dérivée intérieure " + a + " (de " + a + "x)."), TR(a, "\\(\\sin\\left(\\frac{\\pi}{6}\\right) = \\frac{1}{2}\\)."), TR(a * a, "La dérivée de sin(" + a + "x) est " + a + "cos(" + a + "x), une seule fois le facteur " + a + ".")] }); };
  /* E-3.3-2 : (x² + 3)(6x² + 2)⁴ : f'(1) */
  const prodPuiss = () => { for (let t = 0; t < 30; t++) { const p = nz(-3, 4), q = pk([1, 2, 3]), r = pk([-1, 1, -2]), n = pk([2, 3, 4]), s = q + r; if (!s || Math.abs(s) > 3 || 1 + p === 0) continue;
      const v = 2 * s ** n + (1 + p) * n * s ** (n - 1) * 2 * q;
      return QN("Soit " + M("f(x) = (" + P2([1, 0, p]) + ")(" + P2([q, 0, r]) + ")^{" + n + "}") + ". Calcule " + M("f'(1)") + ".", v,
        M("f'(x) = 2x(" + P2([q, 0, r]) + ")^{" + n + "} + (" + P2([1, 0, p]) + ") \\cdot " + n + "(" + P2([q, 0, r]) + ")^{" + (n - 1) + "} \\cdot " + 2 * q + "x") + ". En 1 : " + M("2 \\cdot " + par(s) + "^{" + n + "} + " + par(1 + p) + " \\cdot " + n + " \\cdot " + par(s) + "^{" + (n - 1) + "} \\cdot " + 2 * q + " = " + v) + ".",
        { ctx: "produit-puissance", guide: [GR("Dérivée de " + M("(" + P2([q, 0, r]) + ")^{" + n + "}") + " en " + M("x = 1") + " ?", n * s ** (n - 1) * 2 * q, M(n + " \\cdot " + par(s) + "^{" + (n - 1) + "} \\cdot " + 2 * q + " = " + n * s ** (n - 1) * 2 * q) + "."), GR(M("f'(1)") + " ?", v, M(v) + ".")],
          traps: [TR(2 * s ** n + (1 + p) * n * s ** (n - 1), "Dérivée intérieure : (" + q + "x² " + (r < 0 ? "− " + -r : "+ " + r) + ")' = " + 2 * q + "x."), TR(2 * n * q * s ** (n - 1), "Règle du produit : (uv)' = u'v + uv'.")] }); } return null; };
  /* E-3.3-2 : (3x + 1)/(2x − 1)² simplifiée */
  const quotCarre = () => { for (let t = 0; t < 30; t++) { const a = pk([1, 2, 3, -1, -2]), b = nz(-4, 4), c = pk([1, 2]), d = nz(-3, 3); if (a * d === b * c) continue; const A = -a * c, B = a * d - 2 * b * c; if (!A || !B) continue;
      const e = "(" + fS(A) + "x" + (B < 0 ? " - " + fS(-B) : " + " + fS(B)) + ")/(" + (c === 1 ? "" : c) + "x" + (d < 0 ? " - " + -d : " + " + d) + ")^3";
      return QX("Dérive et simplifie : " + M("f(x) = \\frac{" + P2([a, b]) + "}{(" + P2([c, d]) + ")^{2}}") + ". Écris " + M("f'(x)") + " avec le dénominateur " + M("(" + P2([c, d]) + ")^3") + ".", e,
        M("f'(x) = \\frac{" + a + "(" + P2([c, d]) + ")^2 - (" + P2([a, b]) + ") \\cdot 2(" + P2([c, d]) + ") \\cdot " + c + "}{(" + P2([c, d]) + ")^4}") + " ; on simplifie par " + M("(" + P2([c, d]) + ")") + " : " + M("f'(x) = \\frac{" + P2([A, B]) + "}{(" + P2([c, d]) + ")^3}") + ".",
        { ctx: "quotient-carre", guide: [GX("Numérateur après simplification par " + M("(" + P2([c, d]) + ")") + " ?", P2([A, B]).replace(/[{}]/g, ""), M(a + "(" + P2([c, d]) + ") - " + 2 * c + "(" + P2([a, b]) + ") = " + P2([A, B])) + ".")],
          traps: [TX("(" + P2([-A, -B]).replace(/[{}]/g, "") + ")/(" + (c === 1 ? "" : c) + "x" + (d < 0 ? " - " + -d : " + " + d) + ")^3", "Quotient : u'v − uv', dans cet ordre.")] }); } return null; };
  /* E-3.3-2 : ∛(3x²) + 1/(5x) : dérivée en 8 */
  const cbrtInv = () => { const k = pk([3, 6, 9, 12]), c = pk([16, 32, 64, 128]), v = k / 3 - c / 64;
    return QN("Soit " + M("f(x) = " + k + "\\sqrt[3]{x^2} + \\frac{" + c + "}{x}") + ". Calcule " + M("f'(8)") + ".", v,
      M("f(x) = " + k + "x^{\\frac{2}{3}} + " + c + "x^{-1}") + " ; " + M("f'(x) = " + fT((2 * k) / 3) + "x^{-\\frac{1}{3}} - \\frac{" + c + "}{x^2}") + ". En 8 : " + M(fT((2 * k) / 3) + " \\cdot \\frac{1}{2} - \\frac{" + c + "}{64} = " + fT(v)) + ".",
      { ctx: "racine-cubique-inverse", guide: [GR("Dérivée de " + M(k + "x^{\\frac{2}{3}}") + " en 8 ?", k / 3, M(fT((2 * k) / 3) + " \\cdot 8^{-\\frac{1}{3}} = " + fT(k / 3)) + "."), GR("Dérivée de " + M("\\frac{" + c + "}{x}") + " en 8 ?", -c / 64, M(fT(-c / 64)) + "."), GR(M("f'(8)") + " ?", v, M(fT(v)) + ".")],
        traps: [TR(k / 3 + c / 64, "\\(\\left(\\frac{1}{x}\\right)' = -\\frac{1}{x^2}\\) : signe moins."), TR((2 * k) / 3 - c / 64, "\\(8^{−1/3} = 1/2\\).")] }); };
  /* E-3.3-1a : quotient différentiel simplifié (définition) */
  const quotH = () => { const p = pk([-1, 1, 2, -2]), q = nz(-5, 5), r = nz(-5, 5), a = nz(-3, 3), m = 2 * p * a + q;
    return QX("Soit " + M("f(x) = " + P2([p, q, r])) + ". Simplifie le quotient " + M("\\frac{f(" + a + " + h) - f(" + a + ")}{h}") + " (pour " + M("h \\neq 0") + ").", P2([p, m], "h").replace(/[{}]/g, ""),
      M("f(" + a + " + h) - f(" + a + ") = " + P2([p, m, 0], "h")) + " ; divisé par " + M("h") + " : " + M(P2([p, m], "h")) + ". Quand " + M("h \\to 0") + ", il tend vers " + M("f'(" + a + ") = " + m) + ".",
      { ctx: "quotient-h-expr", guide: [GR("Coefficient de " + M("h") + " dans " + M("f(" + a + " + h) - f(" + a + ")") + " ?", m, M(m) + "."), GR("Coefficient de " + M("h^2") + " ?", p, M(p) + ".")],
        traps: [TX(fS(m), "On demande le quotient, pas encore sa limite (h ≠ 0)."), TX(P2([p, -m], "h").replace(/[{}]/g, ""), "Développe (" + a + " + h)² avec soin.")] }); };
  const o = old;
  add("tauxvar", 1, [o("tauxvar", 1, ["graphique"]), o("tauxvar", 1, ["polynome"]), o("tauxvar", 1, ["culture", "balle", "vidange"])]);
  add("tauxvar", 2, [o("tauxvar", 2, ["inverse"]), o("tauxvar", 2, ["chute-bille", "chute-skieur", "chute-luge"]), o("tauxvar", 2, ["inconnue"]), o("tauxvar", 3, ["quotient-h"])]);
  add("tauxvar", 3, [o("tauxvar", 3, ["cout"]), o("tauxvar", 3, ["petit-intervalle"]), o("tauxvar", 3, ["quotient-h"]), o("tauxvar", 2, ["inconnue"])]);
  T14.tauxvar = [["Taux de variation moyen d'une fonction donnée", ["polynome", "inverse", "inconnue", "petit-intervalle"]], ["Lecture graphique (pente d'une sécante)", ["graphique"]], ["Modèles : vitesse moyenne, coût", ["culture", "balle", "vidange", "chute-bille", "chute-skieur", "chute-luge", "cout"]], ["Taux entre a et a + h", ["quotient-h"]]];
  C14L.tauxvar = ["Taux moyen : formule, graphique, modèle", "Taux d'une fonction inverse, vitesse moyenne, inconnue, taux entre a et a + h", "Coût, petit intervalle, taux entre a et a + h"];
  add("nbderive", 1, [o("nbderive", 1, ["definition-x2"]), o("nbderive", 1, ["tangente-lue"]), o("nbderive", 1, ["eq-tangente-val", "eq-tangente-*"]), o("nbderive", 2, ["pente-parabole"])]);
  add("nbderive", 2, [o("nbderive", 2, ["definition-inverse"]), o("nbderive", 2, ["definition-x2b"]), o("nbderive", 2, ["pente-parabole"]), o("nbderive", 2, ["derivee-nulle"]), quotH]);
  add("nbderive", 3, [o("nbderive", 3, ["definition-cube"]), o("nbderive", 3, ["definition-racine"]), o("nbderive", 3, ["vitesse-instantanee"]), quotH]);
  T14.nbderive = [["Lecture graphique du nombre dérivé", ["tangente-lue", "derivee-nulle", "eq-tangente-*"]], ["Définition : polynôme, inverse, quotient en h", ["definition-x2", "definition-x2b", "definition-inverse", "quotient-h-expr"]], ["Définition : cube, racine (conjuguée)", ["definition-cube", "definition-racine"]], ["Pente de la tangente, vitesse instantanée", ["pente-parabole", "vitesse-instantanee"]]];
  C14L.nbderive = ["Lire f'(a), définition pour x², pente d'une tangente", "Définition (inverse, trinôme), quotient en h, dérivée nulle", "Définition (cube, racine), vitesse instantanée, quotient en h"];
  add("derivref", 1, [o("derivref", 1, ["puissance"]), o("derivref", 1, ["multiple"]), o("derivref", 1, ["valeur-puissance"]), o("derivref", 2, ["racine"]), o("derivref", 3, ["trigo-sin", "trigo-cos"])]);
  add("derivref", 2, [o("derivref", 2, ["inverse-puissance"]), o("derivref", 2, ["racine"]), o("derivref", 2, ["exposant-x32", "exposant-cbrt", "exposant-x52"]), o("derivref", 3, ["coefficient"]), o("derivref", 3, ["trigo-valeur"])]);
  add("derivref", 3, [o("derivref", 3, ["trigo-sin", "trigo-cos"]), o("derivref", 3, ["trigo-valeur"]), o("derivref", 3, ["coefficient"]), o("derivref", 2, ["exposant-x32", "exposant-cbrt", "exposant-x52"])]);
  T14.derivref = [["Dérivée d'une puissance de x", ["puissance", "multiple", "valeur-puissance", "coefficient"]], ["Exposants négatifs et fractionnaires (1/xⁿ, √x, ∛x)", ["inverse-puissance", "racine", "exposant-x32", "exposant-cbrt", "exposant-x52"]], ["Sinus et cosinus", ["trigo-sin", "trigo-cos", "trigo-valeur"]]];
  C14L.derivref = ["Puissances de x, √x, sin et cos", "1/xⁿ, racines comme puissances, coefficient, valeur trigonométrique", "Sinus et cosinus, coefficient, exposants fractionnaires"];
  add("derivregles", 1, [o("derivregles", 1, ["degre3"]), o("derivregles", 1, ["degre2"]), o("derivregles", 1, ["valeur-poly"]), o("derivregles", 3, ["parametre"])]);
  add("derivregles", 2, [o("derivregles", 2, ["puissance-inverse"]), o("derivregles", 2, ["simplifier-1", "simplifier-2"]), o("derivregles", 2, ["developper"]), cbrtInv, o("derivregles", 3, ["vitesse-max"])]);
  add("derivregles", 3, [o("derivregles", 3, ["pente-donnee"]), o("derivregles", 3, ["vitesse-max"]), o("derivregles", 3, ["parametre"]), cbrtInv, o("derivregles", 2, ["simplifier-1", "simplifier-2"])]);
  T14.derivregles = [["Dériver un polynôme, une somme de puissances", ["degre2", "degre3", "puissance-inverse", "simplifier-1", "simplifier-2", "developper"]], ["Valeur de la dérivée en un point", ["valeur-poly", "racine-cubique-inverse"]], ["Utiliser la dérivée : paramètre, pente donnée, vitesse", ["parametre", "pente-donnee", "vitesse-max"]]];
  C14L.derivregles = ["Dériver un polynôme, f'(a), tangente horizontale", "Somme de puissances, simplifier, ∛(x²) + c/x, vitesse maximale", "Pente donnée, vitesse, paramètre, ∛(x²) + c/x"];
  add("derivprodquot", 1, [o("derivprodquot", 1, ["produit-affines"]), o("derivprodquot", 1, ["inverse-affine"]), o("derivprodquot", 1, ["produit-valeur"]), o("derivprodquot", 2, ["quotient-affines"])]);
  add("derivprodquot", 2, [o("derivprodquot", 2, ["produit-racine"]), o("derivprodquot", 2, ["quotient-valeur"]), o("derivprodquot", 2, ["quotient-affines"]), quotCarre, o("derivprodquot", 1, ["produit-affines"])]);
  add("derivprodquot", 3, [o("derivprodquot", 3, ["quotient-degre2"]), o("derivprodquot", 3, ["medicament-t", "medicament-C"]), o("derivprodquot", 3, ["tangentes-horizontales"]), quotCarre, o("derivprodquot", 2, ["produit-racine"])]);
  T14.derivprodquot = [["Règle du produit", ["produit-affines"]], ["Règle du quotient (simplifier)", ["inverse-affine", "quotient-affines", "quotient-degre2", "quotient-carre"]], ["Valeur de la dérivée d'un produit ou d'un quotient", ["produit-valeur", "quotient-valeur", "produit-racine"]], ["Utiliser produit et quotient (tangente horizontale, maximum)", ["tangentes-horizontales", "medicament-t", "medicament-C"]]];
  C14L.derivprodquot = ["Produit, inverse, quotient de fonctions affines", "Produit avec racine, quotient, quotient au carré simplifié", "Quotient de degré 2, tangentes horizontales, médicament, quotient au carré"];
  add("derivcomp", 1, [o("derivcomp", 1, ["racine-affine"]), o("derivcomp", 1, ["trigo-sin", "trigo-cos"]), o("derivcomp", 1, ["puissance-affine"]), o("derivcomp", 2, ["puissance-carre"])]);
  add("derivcomp", 2, [o("derivcomp", 2, ["racine-carre"]), o("derivcomp", 2, ["puissance-carre"]), o("derivcomp", 2, ["inverse-puissance"]), sinCarre, o("derivcomp", 3, ["produit-composee"])]);
  add("derivcomp", 3, [o("derivcomp", 3, ["racine-expression"]), o("derivcomp", 3, ["produit-composee"]), o("derivcomp", 3, ["grande-roue", "maree"]), prodPuiss, sinCarre]);
  T14.derivcomp = [["Puissance ou racine d'une fonction affine", ["puissance-affine", "racine-affine"]], ["Composée trigonométrique (sin(ax), sin²(ax))", ["trigo-sin", "trigo-cos", "sin-carre"]], ["Composée d'un polynôme (carré, inverse, racine)", ["puissance-carre", "inverse-puissance", "racine-carre", "racine-expression"]], ["Produit et composée ; modèles périodiques", ["produit-composee", "produit-puissance", "grande-roue", "maree"]], ["Fonctions réciproques arcsin, arccos, arctan (MA2)", ["arc-reference", "arctan-compose", "arcsin-compose", "arccos-compose", "arctan-produit"]]];
  C14L.derivcomp = ["Puissance et racine d'une affine, sin(ax), cos(ax)", "Composée d'un polynôme, sin²(ax), produit et composée", "Racine d'un polynôme, (x² + p)(qx² + r)ⁿ, modèles périodiques"];
  /* 07.12 (/contenu, vision par compétence : 3.AN.03d « approximation affine » n'avait que 2 formes ; programme 3e : f(a + h) ≈ f(a) + f'(a)h) */
  const dc = (v) => String(r6(v)).replace(".", "{,}");
  const approxAff = () => { if (R.rand() < 0.5) { const x0 = ri(1, 6), y0 = nz(-9, 9), m = nz(-6, 6), h = pk([0.1, 0.2, -0.1, -0.2, 0.05, 0.3]), v = r6(y0 + m * h);
      return QN("On sait que " + M("f(" + x0 + ") = " + y0) + " et " + M("f'(" + x0 + ") = " + m) + ". Avec l'approximation affine (la tangente en " + M(x0) + "), donne une valeur approchée de " + M("f(" + dc(x0 + h) + ")") + ".", v,
        M("f(" + x0 + " + h) \\approx f(" + x0 + ") + f'(" + x0 + ") \\cdot h") + " avec " + M("h = " + dc(h)) + " : " + M(y0 + " + " + par(m) + " \\cdot " + (h < 0 ? "(" + dc(h) + ")" : dc(h)) + " = " + dc(v)) + ".",
        { ctx: "approx-donnees", guide: [GR(M("h") + " (écart à " + M(x0) + ") ?", h, M(dc(h)) + "."), GR("Valeur approchée ?", v, M(dc(v)) + ".")], traps: [TR(y0 + m, "On multiplie la pente par l'écart \\(h = " + dc(h) + "\\), pas par 1."), TR(r6(m * h), "On part de \\(f(" + x0 + ") = " + y0 + "\\)."), TR(r6(y0 - m * h), "Signe : f(" + x0 + ") + f'(" + x0 + ") · h.")] }); }
    const n = pk([3, 4, 5, 6, 8, 10]), h = pk([0.01, 0.02, 0.03, -0.01, -0.02]), v = r6(1 + n * h), x = r6(1 + h);
    return QN("Avec l'approximation affine de " + M("f(x) = x^{" + n + "}") + " en " + M("x = 1") + " (la tangente), donne une valeur approchée de " + M(dc(x) + "^{" + n + "}") + ".", v,
      M("f(1) = 1") + " et " + M("f'(x) = " + n + "x^{" + (n - 1) + "}") + ", " + M("f'(1) = " + n) + " : " + M(dc(x) + "^{" + n + "} \\approx 1 + " + n + " \\cdot " + (h < 0 ? "(" + dc(h) + ")" : dc(h)) + " = " + dc(v)) + " (la calculatrice donne " + M(dc(Math.round(x ** n * 1e4) / 1e4)) + ").",
      { ctx: "approx-puissance", guide: [GR(M("f'(1)") + " ?", n, M(n) + "."), GR("Valeur approchée ?", v, M(dc(v)) + ".")], traps: [TR(r6(n * x), "C'est n · x : l'approximation est f(1) + f'(1) · h avec h = " + dc(h) + "."), TR(x, "f'(1) = " + n + " : l'écart h est multiplié par " + n + "."), TR(r6(1 + (n - 1) * h), "La pente en 1 est n = " + n + ".")] }); };
  add("tangente", 1, [o("tangente", 1, ["ordonnee-origine"]), o("tangente", 1, ["parabole"]), o("tangente", 1, ["donnees"]), o("tangente", 2, ["approx-racine"])]);
  add("tangente", 2, [o("tangente", 2, ["hyperbole"]), o("tangente", 2, ["cubique"]), o("tangente", 2, ["approx-racine"]), o("tangente", 3, ["point-pente"]), approxAff]);
  add("tangente", 3, [o("tangente", 3, ["point-pente"]), o("tangente", 3, ["tangentes-origine"]), o("tangente", 3, ["newton"]), o("tangente", 2, ["cubique"])]);
  T14.tangente = [["Équation de la tangente", ["parabole", "donnees", "cubique", "hyperbole"]], ["Utiliser la tangente (ordonnée à l'origine, point de pente donnée)", ["ordonnee-origine", "point-pente"]], ["Approximation affine, méthode de Newton", ["approx-racine", "approx-donnees", "approx-puissance", "newton"]], ["Tangentes issues d'un point", ["tangentes-origine"]]];
  C14L.tangente = ["Équation d'une tangente, ordonnée à l'origine, approximation", "Tangente (cubique, hyperbole), approximation, point de pente donnée", "Point de pente donnée, tangentes par l'origine, Newton"];
  add("variations", 1, [o("variations", 1, ["cubique-symetrique"]), o("variations", 1, ["racine-double"]), o("variations", 2, ["decroissance"]), o("variations", 2, ["somme-inverse-abs", "somme-inverse-val"])]);
  add("variations", 2, [o("variations", 2, ["cubique-max"]), o("variations", 2, ["decroissance"]), o("variations", 2, ["somme-inverse-abs", "somme-inverse-val"]), o("variations", 3, ["parametre-extremum"])]);
  add("variations", 3, [o("variations", 3, ["rationnelle-min"]), o("variations", 3, ["parametre-extremum"]), o("variations", 3, ["degre4"]), o("variations", 2, ["cubique-max"])]);
  T14.variations = [["Extrema par le signe de f'", ["cubique-symetrique", "racine-double", "parametre-extremum"]], ["Variations et valeur d'un extremum (degré 3)", ["cubique-max", "decroissance"]], ["Fonctions avec 1/x, rationnelles, degré 4", ["somme-inverse-abs", "somme-inverse-val", "rationnelle-min", "degre4"]]];
  C14L.variations = ["Extrema avec le signe de f', décroissance, x + k/x", "Maximum d'une cubique, décroissance, x + k/x, paramètre", "Minimum d'une rationnelle, paramètre, degré 4, maximum"];
  add("optimderiv", 1, [o("optimderiv", 1, ["produit-y", "produit-P"]), o("optimderiv", 1, ["cout-moyen-q", "cout-moyen-CM"]), o("optimderiv", 1, ["boite-surface-V", "boite-surface-x"]), o("optimderiv", 2, ["rectangle-parabole-A", "rectangle-parabole-x"])]);
  add("optimderiv", 2, [o("optimderiv", 2, ["boite-V", "boite-x"]), o("optimderiv", 2, ["rectangle-parabole-A", "rectangle-parabole-x"]), o("optimderiv", 2, ["usine-B", "usine-q"])]);
  add("optimderiv", 3, [o("optimderiv", 3, ["boite-ouverte-x", "boite-ouverte-S"]), o("optimderiv", 3, ["camion"]), o("optimderiv", 3, ["conserve-h", "conserve-r"]), o("optimderiv", 2, ["rectangle-parabole-A", "rectangle-parabole-x"])]);
  T14.optimderiv = [["Nombres, coûts, bénéfice (une variable)", ["produit-y", "produit-P", "cout-moyen-q", "cout-moyen-CM", "usine-B", "usine-q", "camion"]], ["Boîtes et conserves (volume, surface)", ["boite-surface-V", "boite-surface-x", "boite-V", "boite-x", "boite-ouverte-x", "boite-ouverte-S", "conserve-h", "conserve-r"]], ["Géométrie : rectangle sous une parabole", ["rectangle-parabole-A", "rectangle-parabole-x"]]];
  C14L.optimderiv = ["Produit, coût moyen, boîte de surface donnée, rectangle sous une parabole", "Boîte découpée, rectangle sous une parabole, bénéfice", "Boîte ouverte, camion, conserve, rectangle sous une parabole"];
  add("derivseconde", 1, [o("derivseconde", 1, ["lecture-seconde"]), o("derivseconde", 1, ["valeur-seconde"]), o("derivseconde", 1, ["inflexion-cubique"]), o("derivseconde", 2, ["concave-cubique", "convexe-cubique"])]);
  add("derivseconde", 2, [o("derivseconde", 2, ["concave-cubique", "convexe-cubique"]), o("derivseconde", 2, ["point-inflexion"]), o("derivseconde", 2, ["inflexion-quartique"]), o("derivseconde", 1, ["valeur-seconde"])]);
  add("derivseconde", 3, [o("derivseconde", 3, ["inflexion-cloche"]), o("derivseconde", 3, ["tangente-inflexion"]), o("derivseconde", 3, ["parametre-inflexion"]), o("derivseconde", 2, ["inflexion-quartique"]), o("derivseconde", 2, ["concave-cubique", "convexe-cubique"])]);
  T14.derivseconde = [["Calculer ou lire f''", ["lecture-seconde", "valeur-seconde"]], ["Point d'inflexion d'un polynôme", ["inflexion-cubique", "point-inflexion", "inflexion-quartique"]], ["Concavité (signe de f'')", ["concave-cubique", "convexe-cubique"]], ["Inflexion : paramètre, tangente, fonction rationnelle", ["inflexion-cloche", "tangente-inflexion", "parametre-inflexion"]]];
  C14L.derivseconde = ["Lire ou calculer f'', inflexion d'une cubique, concavité", "Concavité, point d'inflexion, degré 4, f''(a)", "Inflexions d'une rationnelle, tangente d'inflexion, paramètre"];
  add("etudefct", 1, [o("etudefct", 1, ["domaine"]), o("etudefct", 1, ["maximum-cubique"]), o("etudefct", 1, ["zeros-cubique"]), o("etudefct", 2, ["x-plus-inverse"])]);
  add("etudefct", 2, [o("etudefct", 2, ["bicarree"]), o("etudefct", 2, ["rationnelle-bosse"]), o("etudefct", 2, ["x-plus-inverse"]), o("etudefct", 1, ["maximum-cubique"])]);
  add("etudefct", 3, [o("etudefct", 3, ["rationnelle-oblique-max", "rationnelle-oblique-min"]), o("etudefct", 3, ["nombre-solutions"]), o("etudefct", 3, ["quartique-palier"]), o("etudefct", 2, ["rationnelle-bosse"]), o("etudefct", 2, ["bicarree"])]);
  T14.etudefct = [["Zéros et domaine", ["zeros-cubique", "domaine", "bicarree"]], ["Extremums d'un polynôme", ["maximum-cubique", "quartique-palier"]], ["Extremums d'une fonction rationnelle", ["rationnelle-bosse", "x-plus-inverse", "rationnelle-oblique-max", "rationnelle-oblique-min"]], ["Nombre de solutions de f(x) = m", ["nombre-solutions"]]];
  C14L.etudefct = ["Domaine, zéros, maximum d'une cubique, x + k/x", "Bicarrée, maximum d'une rationnelle, x + k/x, cubique", "Extremum d'une rationnelle, nombre de solutions, palier"];

  Object.assign(C34C14, { sinCarre, prodPuiss, quotCarre, cbrtInv, quotH, o, dc, approxAff });
  __reg(Object.keys(L14).filter((k) => !__L0.has(k)), Object.keys(T14).filter((k) => !__T0.has(k)));
})();
// @chapitre derivth — Chapitre 4. Dérivation (théorie) (3.AN.06, 3.AN.09 ; S3A Ex.
(function () {
  if (typeof C34C14 === "undefined") return;
  const { r6, fT, fS, QN, QX, QSet, QP, GR, GX, GSet, GP, TX, pk, ri, nz, TR, TSt, TP, g2, par, sg, P2, pv, xm, lim, cases, choose, L14, T14, C14L, prof14, horsMA1, C14, add, pool, old, sinAx, tanAx, cubique, conjCarre, sinFact, desordre, racinePlus, deuxRacines, ahForme, ahTrinomes, positionAH, construire, trouPoint, obliqueParam, obliquePos, ouiNon, discont, prolongParam, sinCarre, prodPuiss, quotCarre, cbrtInv, quotH, o, dc, approxAff, __reg } = C34C14;
  const __L0 = new Set(Object.keys(L14)), __T0 = new Set(Object.keys(T14));
  /* =================== Chapitre 4. Dérivation (théorie) (3.AN.06, 3.AN.09 ; S3A Ex. 8, oral de 3e) =================== */
  /* Vrai ou faux justifié (épreuve semestrielle 3MA1, Ex. 8 ; 3MA2, Ex. 7) */
  const VF_DER = [
    ["Si " + M("f") + " est dérivable en " + M("a") + ", alors " + M("f") + " est continue en " + M("a") + ".", true, "Dérivable implique continue (la réciproque est fausse)."],
    ["Si " + M("f") + " est continue en " + M("a") + ", alors " + M("f") + " est dérivable en " + M("a") + ".", false, "Contre-exemple : " + M("|x|") + " est continue en 0 mais pas dérivable."],
    ["Deux fonctions qui ont la même dérivée sur " + M("\\mathbb{R}") + " sont égales.", false, "Elles diffèrent d'une constante : " + M("x^2") + " et " + M("x^2 + 1") + "."],
    ["Si " + M("f'(a) = 0") + ", alors " + M("f") + " a un extremum local en " + M("a") + ".", false, "Contre-exemple : " + M("x^3") + " en 0 (palier)."],
    ["Si " + M("f") + " est dérivable sur " + M("[a \\,;\\, b]") + " et " + M("f(a) = f(b)") + ", la courbe a une tangente horizontale entre " + M("a") + " et " + M("b") + ".", true, "C'est le théorème de Rolle."],
    ["Si " + M("f' > 0") + " sur un intervalle, alors " + M("f") + " est croissante sur cet intervalle.", true, "C'est une conséquence du théorème des accroissements finis."],
    ["Une fonction dont la dérivée est nulle sur un intervalle y est constante.", true, "Accroissements finis : " + M("f(b) - f(a) = f'(c)(b - a) = 0") + "."],
    ["Si " + M("f") + " a un maximum local en " + M("a") + ", alors " + M("f'(a) = 0") + ".", false, "Seulement si " + M("f") + " est dérivable en " + M("a") + " : " + M("-|x|") + " a un maximum en 0 sans dérivée."],
  ];
  const vraiFaux = () => { const [s, v, why] = pk(VF_DER);
    return choose("Cette affirmation est-elle vraie ou fausse ?<br>« " + s + " »", [["vraie", v, why], ["fausse", !v, why]], why, { ctx: "vrai-faux-derivabilite" }); };
  /* S3A Ex. 8b : f(x) = ax³ + bx² + cx + d a-t-elle une tangente horizontale ? (discriminant de f') */
  const tanHoriz = () => { for (let t = 0; t < 40; t++) { const p = ri(-4, 3), q = p + pk([2, 4, 6]), a = pk([1, -1, 2]), d = ri(-6, 6); /* f'(x) = 3a(x − p)(x − q) */
      const cs = [a, -1.5 * a * (p + q), 3 * a * p * q, d]; if (!cs.every((c) => Number.isInteger(c)) || !cs[1] || !cs[2]) continue;
      return QSet("En quelles abscisses la courbe de " + M("f(x) = " + P2(cs)) + " a-t-elle une tangente horizontale ? (séparées par « ; »)", [p, q],
        M("f'(x) = " + P2([3 * a, 2 * cs[1], cs[2]]) + " = " + (3 * a === 1 ? "" : 3 * a === -1 ? "-" : 3 * a) + "(" + xm(p) + ")(" + xm(q) + ")") + " : " + M("f'(x) = 0") + " pour " + M("x = " + p) + " ou " + M("x = " + q) + " : tangente horizontale là où la dérivée s'annule.", /* 14.12 (lecteur critique 14 ch4) : Rolle était cité alors que f(p) ≠ f(q) */
        { ctx: "tangente-horizontale-delta", guide: [GX("Dérivée " + M("f'(x)") + " ?", P2([3 * a, 2 * cs[1], cs[2]]).replace(/[{}]/g, ""), M(P2([3 * a, 2 * cs[1], cs[2]])) + "."), GSet("Zéros de " + M("f'") + " ?", [p, q], M(p + " \\,;\\, " + q) + ".")],
          traps: [TSt([-p, -q], "Attention aux signes des zéros de f'."), TSt([p], "f' est de degré 2 : cherche ses deux zéros.")] }); } return null; };
  add("derivth", 1, [old("derivth", 1, ["valeur-absolue-carre"]), old("derivth", 1, ["valeur-absolue-affine"]), old("derivth", 1, ["demi-tangentes"]), old("derivth", 1, ["rolle"]), vraiFaux]);
  add("derivth", 2, [old("derivth", 2, ["lagrange-cube"]), old("derivth", 2, ["raccord-derivable"]), old("derivth", 2, ["lagrange-inverse"]), old("derivth", 2, ["lagrange-racine"]), tanHoriz, vraiFaux]);
  add("derivth", 3, [old("derivth", 3, ["rolle-cubique"]), old("derivth", 3, ["radar-taf"]), old("derivth", 3, ["majoration"]), old("derivth", 3, ["angle-demi-tangentes"])]);
  T14.derivth = [["Dérivabilité (valeur absolue, demi-tangentes, raccord)", ["valeur-absolue-carre", "valeur-absolue-affine", "demi-tangentes", "raccord-derivable", "angle-demi-tangentes"]],
    ["Théorème de Rolle (tangente horizontale)", ["rolle", "rolle-cubique", "tangente-horizontale-delta"]], ["Théorème des accroissements finis (Lagrange)", ["lagrange-cube", "lagrange-inverse", "lagrange-racine", "radar-taf", "majoration"]],
    ["Énoncés : vrai ou faux justifié", ["vrai-faux-derivabilite"]]];
  C14L.derivth = ["Point non dérivable, demi-tangentes, Rolle, vrai ou faux", "Accroissements finis, raccord dérivable, tangentes horizontales", "Rolle pour une cubique, radar, majoration, angle des demi-tangentes"];

  Object.assign(C34C14, { VF_DER, vraiFaux, tanHoriz });
  __reg(Object.keys(L14).filter((k) => !__L0.has(k)), Object.keys(T14).filter((k) => !__T0.has(k)));
})();
// @chapitre combi probarbre probaxiomes — Chapitre 5. Combinatoire et probabilités (3.PS.01–02 ; étalo
(function () {
  if (typeof C34C14 === "undefined") return;
  const { r6, fT, fS, QN, QX, QSet, QP, GR, GX, GSet, GP, TX, pk, ri, nz, TR, TSt, TP, g2, par, sg, P2, pv, xm, lim, cases, choose, L14, T14, C14L, prof14, horsMA1, C14, add, pool, old, sinAx, tanAx, cubique, conjCarre, sinFact, desordre, racinePlus, deuxRacines, ahForme, ahTrinomes, positionAH, construire, trouPoint, obliqueParam, obliquePos, ouiNon, discont, prolongParam, sinCarre, prodPuiss, quotCarre, cbrtInv, quotH, o, dc, approxAff, VF_DER, vraiFaux, tanHoriz, __reg } = C34C14;
  const __L0 = new Set(Object.keys(L14)), __T0 = new Set(Object.keys(T14));
  /* =================== Chapitre 5. Combinatoire et probabilités (3.PS.01–02 ; étalons E-3.5-1 à E-3.5-4) =================== */
  const fact = (n) => (n <= 1 ? 1 : n * fact(n - 1));
  const Ar = (n, k) => fact(n) / fact(n - k), Cb = (n, k) => Ar(n, k) / fact(k);
  const nbT = (v) => (typeof nb === "function" ? nb(v) : String(v));
  /* ---------- combi ---------- */
  const factQuot = () => { const n = ri(7, 30), k = pk([2, 3]); const v = Ar(n, k);
    return QN("Calcule " + M("\\frac{" + n + "!}{" + (n - k) + "!}") + ".", v, M("\\frac{" + n + "!}{" + (n - k) + "!} = " + Array.from({ length: k }, (_, i) => n - i).join(" \\cdot ") + " = " + nbT(v)) + " (les facteurs de " + M((n - k) + "!") + " se simplifient).",
      { ctx: "factorielle-quotient", guide: [GR("Combien de facteurs restent après simplification ?", k, M(k) + " : de " + M(n) + " à " + M(n - k + 1) + ".")], traps: [TR(n / (n - k), "On ne simplifie pas n!/(n − k)! en n/(n − k)."), TR(fact(k), "C'est " + k + "! ; ici il reste " + Array.from({ length: k }, (_, i) => n - i).join(" · ") + ".")] }); };
  /* E-3.5-1 : 3 amis devant 3 machines parmi 10 */
  const machines = () => { const n = ri(8, 14), k = pk([3, 4]), C = pk([["amis s'installent chacun devant une machine à sous différente d'une rangée de", "machines"], ["amis choisissent chacun un vélo différent dans une station de", "vélos"], ["randonneurs prennent chacun un lit différent d'un dortoir de", "lits"]]), v = Ar(n, k);
    return QN(k + " " + C[0] + " " + n + " " + C[1] + ". De combien de façons peuvent-ils le faire ?", v,
      "Les personnes sont distinctes (l'ordre compte), deux personnes n'ont pas la même place : " + M("A_{" + n + "}^{" + k + "} = " + Array.from({ length: k }, (_, i) => n - i).join(" \\cdot ") + " = " + nbT(v)) + ".",
      { ctx: "machines", guide: [GR("Nombre de choix pour le premier ?", n, M(n) + "."), GR("Nombre total ?", v, M(nbT(v)) + ".")], traps: [TR(Cb(n, k), "C'est le nombre de groupes de " + n + " " + C[1] + " ; ici chacun a SA place : l'ordre compte."), TR(n ** k, "Deux personnes ne prennent pas la même place.")] }); };
  /* permutations avec répétition (anagrammes de mots à lettres répétées) */
  const anaRep = () => { const W = pk([["ANANAS", { A: 3, N: 2, S: 1 }], ["BANANE", { A: 2, N: 2, B: 1, E: 1 }], ["ARRÊTER", { R: 3, E: 1, "Ê": 1, A: 1, T: 1 }], ["PAPAYE", { P: 2, A: 2, Y: 1, E: 1 }], ["COCOTTE", { C: 2, O: 2, T: 2, E: 1 }], ["ASSASSIN", { A: 2, S: 4, I: 1, N: 1 }]]), n = W[0].length, reps = Object.values(W[1]).filter((x) => x > 1), v = fact(n) / reps.reduce((a, x) => a * fact(x), 1);
    return QN("Combien de « mots » différents (anagrammes, avec ou sans signification) peut-on écrire avec toutes les lettres du mot " + W[0] + " ?", v,
      W[0] + " a " + n + " lettres, dont " + Object.entries(W[1]).filter(([, x]) => x > 1).map(([l, x]) => x + " « " + l + " »").join(", ") + " : " + M("\\frac{" + n + "!}{" + reps.map((x) => x + "!").join(" \\cdot ") + "} = " + nbT(v)) + ".",
      { ctx: "anagramme-repetition", guide: [GR("Nombre de lettres ?", n, M(n) + "."), GR("Nombre d'anagrammes ?", v, M(nbT(v)) + ".")], traps: [TR(fact(n), "Les lettres répétées sont indiscernables : divise par les factorielles des répétitions."), TR(fact(n) / reps.reduce((a, x) => a * x, 1), "On divise par la FACTORIELLE du nombre de répétitions.")] }); };
  /* ---------- probaxiomes ---------- */
  const incompatibles = () => { const a = pk([0.15, 0.2, 0.25, 0.3, 0.35]), b = pk([0.1, 0.2, 0.3, 0.4]), inc = true, ab = inc ? 0 : pk([0.05, 0.1]); const v = r6(a + b - ab);
    const C = pk([["Dans un lycée, on choisit un élève au hasard.", "il fait du football", "il fait de la natation"], ["On tire au hasard une carte d'un jeu.", "c'est un as", "c'est un roi"], ["On interroge un client au hasard.", "il paie par carte", "il paie en espèces"]]);
    return QN(C[0] + " " + M("A") + " : « " + C[1] + " », " + M("P(A) = " + nbT(a)) + " ; " + M("B") + " : « " + C[2] + " », " + M("P(B) = " + nbT(b)) + (inc ? ". Les événements " + M("A") + " et " + M("B") + " sont incompatibles." : " ; " + M("P(A \\cap B) = " + nbT(ab)) + ".") + " Calcule " + M("P(A \\cup B)") + ".", v,
      M("P(A \\cup B) = P(A) + P(B) - P(A \\cap B) = " + nbT(a) + " + " + nbT(b) + " - " + nbT(ab) + " = " + nbT(v)) + (inc ? " (incompatibles : " + M("P(A \\cap B) = 0") + ")." : "."),
      { ctx: inc ? "incompatibles" : "reunion-donnee", guide: [GR(M("P(A \\cap B)") + " ?", ab, M(nbT(ab)) + (inc ? " (incompatibles)." : ".")), GR(M("P(A \\cup B)") + " ?", v, M(nbT(v)) + ".")], traps: [inc ? TR(r6(a * b), "Incompatibles : ils ne peuvent pas se produire ensemble, P(A ∩ B) = 0.") : TR(r6(a + b), "Enlève P(A ∩ B), comptée deux fois."), TR(r6(1 - v), "C'est la probabilité de l'événement contraire.")] }); };
  /* E-3.5-2 : 3 amis devant les 3 machines défectueuses parmi 10 */
  const defectueuses = () => { const n = ri(8, 12), k = pk([2, 3]), v = 1 / Cb(n, k);
    return QN("Une rangée de " + n + " machines à café compte " + k + " machines en panne. " + k + " collègues choisissent chacun une machine différente, au hasard. Quelle est la probabilité qu'ils tombent tous sur les machines en panne ? (fraction)", v,
      "Cas possibles : " + M("A_{" + n + "}^{" + k + "} = " + Ar(n, k)) + " ; cas favorables : les " + k + " machines en panne, dans n'importe quel ordre : " + M(k + "! = " + fact(k)) + ". " + M("P = \\frac{" + fact(k) + "}{" + Ar(n, k) + "} = " + fT(v)) + ".",
      { ctx: "machines-panne", guide: [GR("Nombre de cas possibles ?", Ar(n, k), M(Ar(n, k)) + "."), GR("Nombre de cas favorables ?", fact(k), M(fact(k)) + "."), GR("Probabilité ?", v, M(fT(v)) + ".")], traps: [TR(1 / Ar(n, k), "Les " + k + " collègues peuvent se répartir entre les machines en panne de " + fact(k) + " façons."), TR(k / n, "C'est la probabilité pour UN collègue.")] }); };
  /* ---------- probarbre ---------- */
  const deuxEtapes = () => { const C = pk([["Il pleut demain avec la probabilité", "S'il pleut, Léa prend le bus avec la probabilité", "s'il ne pleut pas, avec la probabilité", "Léa prend le bus"], ["Un élève a révisé avec la probabilité", "S'il a révisé, il réussit le test avec la probabilité", "sinon, avec la probabilité", "il réussit le test"], ["Une machine est réglée avec la probabilité", "Si elle est réglée, une pièce est conforme avec la probabilité", "sinon, avec la probabilité", "une pièce tirée au hasard est conforme"]]);
    const p = pk([0.2, 0.3, 0.4, 0.6, 0.7]), a = pk([0.6, 0.7, 0.8, 0.9]), b = pk([0.1, 0.2, 0.3, 0.4]), v = r6(p * a + (1 - p) * b);
    return QN(C[0] + " " + M(nbT(p)) + ". " + C[1] + " " + M(nbT(a)) + " ; " + C[2] + " " + M(nbT(b)) + ". Quelle est la probabilité que " + C[3] + " ?", v,
      "Deux branches de l'arbre mènent à l'événement : " + M(nbT(p) + " \\cdot " + nbT(a) + " + " + nbT(r6(1 - p)) + " \\cdot " + nbT(b) + " = " + nbT(r6(p * a)) + " + " + nbT(r6((1 - p) * b)) + " = " + nbT(v)) + ".",
      { ctx: "arbre-deux-branches", guide: [GR("Probabilité de la première branche ?", p * a, M(nbT(r6(p * a))) + "."), GR("Probabilité de la seconde branche ?", (1 - p) * b, M(nbT(r6((1 - p) * b))) + "."), GR("Probabilité cherchée ?", v, M(nbT(v)) + ".")],
        traps: [TR(r6(p * a), "Il y a deux branches : ajoute la seconde."), TR(r6(a + b), "Multiplie le long de chaque branche avant d'additionner."), TR(r6((a + b) / 2), "Les deux branches n'ont pas le même poids.")] }); };
  /* E-3.5-3 : au moins une fois « 10 » en n lancers de deux dés */
  const dixAuMoins = () => { const S = pk([[10, 3], [9, 4], [11, 2], [8, 5]]), n = pk([3, 4, 5, 6]), p = S[1] / 36, v = r6(1 - (1 - p) ** n);
    return { ...QN("On lance " + n + " fois deux dés équilibrés. Quelle est la probabilité d'obtenir au moins une fois une somme égale à " + S[0] + " ? (arrondi au millième)", v,
      "Somme " + S[0] + " : " + S[1] + " issues sur 36, " + M("p = \\frac{" + S[1] + "}{36}") + ". Contraire : jamais " + S[0] + " en " + n + " lancers, " + M("\\left(1 - \\frac{" + S[1] + "}{36}\\right)^{" + n + "}") + ". " + M("P = 1 - \\left(\\frac{" + (36 - S[1]) + "}{36}\\right)^{" + n + "} \\approx " + nbT(+v.toFixed(3))) + ".",
      { ctx: "somme-au-moins", guide: [GR("Nombre d'issues donnant la somme " + S[0] + " (sur 36) ?", S[1], M(S[1]) + "."), GR("Probabilité de n'obtenir jamais " + S[0] + " (arrondie au millième) ?", +((1 - p) ** n).toFixed(3), M(nbT(+((1 - p) ** n).toFixed(3))) + ".", 0.001), GR("Probabilité cherchée ?", +v.toFixed(3), M(nbT(+v.toFixed(3))) + ".", 0.001)],
        traps: [TR(r6(n * p), "On n'additionne pas les probabilités des lancers : passe par le contraire."), TR(r6((1 - p) ** n), "C'est la probabilité de ne JAMAIS l'obtenir.")] }), spec: { kind: "value", value: +v.toFixed(3), round: 0.001 }, canon: String(+v.toFixed(3)).replace(".", ",") }; };
  add("combi", 1, [old("combi", 1, ["groupe-jass", "groupe-loto", "groupe-livres"]), old("combi", 1, ["podium", "bureau", "tierce"]), old("combi", 1, ["course", "etagere", "photo"]), factQuot]);
  add("combi", 2, [old("combi", 2, ["combinaisons-pizza", "combinaisons-mains", "combinaisons-deleg"]), old("combi", 2, ["puissance-qcm", "puissance-code", "puissance-cadenas"]), old("combi", 2, ["anagramme"]), machines, anaRep]);
  add("combi", 3, [old("combi", 3, ["comite-exact"]), old("combi", 3, ["au-moins-une"]), old("combi", 3, ["poignees-inverse"]), old("combi", 3, ["cote-a-cote"]), old("combi", 3, ["chiffres-distincts"])]);
  T14.combi = [["Principe multiplicatif (avec répétition, chiffres)", ["puissance-qcm", "puissance-code", "puissance-cadenas", "chiffres-distincts"]], ["Permutations (avec ou sans répétition)", ["course", "etagere", "photo", "anagramme", "anagramme-repetition", "cote-a-cote"]],
    ["Arrangements (l'ordre compte)", ["podium", "bureau", "tierce", "machines", "factorielle-quotient"]], ["Combinaisons (l'ordre ne compte pas)", ["groupe-jass", "groupe-loto", "groupe-livres", "combinaisons-pizza", "combinaisons-mains", "combinaisons-deleg", "comite-exact", "poignees-inverse", "au-moins-une"]]];
  C14L.combi = ["Factorielles, permutations, arrangements, combinaisons", "Choisir le modèle : combinaisons, répétitions, anagrammes, places", "Comité exact, au moins un, poignées de main, côte à côte, chiffres distincts"];
  /* 11.12 (/contenu, grille de difficulté) : N1 = une formule ou un comptage direct ; « au moins un », tirages simultanés,
     « tous différents » (événement contraire, produit de probabilités) passent au N2 et au N3 ; le dé truqué (somme des probabilités = 1) reste à tous les niveaux (3 techniques par niveau, tests/ref_matu). */
  add("probaxiomes", 1, [old("probaxiomes", 2, ["intersection", "reunion"]), old("probaxiomes", 2, ["jass"]), old("probaxiomes", 3, ["deux-des-six", "deux-des-somme", "deux-des-ecart", "deux-des-produit"]), incompatibles, old("probaxiomes", 3, ["de-truque-pair", "de-truque-six", "de-truque-petit"])]);
  add("probaxiomes", 2, [old("probaxiomes", 2, ["sondage-lecture", "sondage-animaux", "sondage-loisirs"]), old("probaxiomes", 1, ["simultane-mixte", "simultane-deux"]), old("probaxiomes", 3, ["a-seulement"]), defectueuses, old("probaxiomes", 3, ["de-truque-pair", "de-truque-six", "de-truque-petit"])]);
  add("probaxiomes", 3, [old("probaxiomes", 1, ["tous-differents-lettres", "tous-differents-chiffres", "tous-differents-anniversaires"]), old("probaxiomes", 1, ["au-moins-un-six", "au-moins-un-as"]), old("probaxiomes", 3, ["de-truque-pair", "de-truque-six", "de-truque-petit"]), old("probaxiomes", 1, ["simultane-mixte"])]);
  T14.probaxiomes = [["Équiprobabilité : dénombrer les cas", ["simultane-mixte", "simultane-deux", "tous-differents-lettres", "tous-differents-chiffres", "tous-differents-anniversaires", "jass", "machines-panne", "deux-des-produit", "deux-des-six", "deux-des-somme", "deux-des-ecart"]],
    ["Événement contraire (« au moins un »)", ["au-moins-un-six", "au-moins-un-as"]], ["Réunion, intersection, incompatibles", ["incompatibles", "reunion", "intersection", "sondage-lecture", "sondage-animaux", "sondage-loisirs", "a-seulement"]], ["Axiomes : dé truqué", ["de-truque-pair", "de-truque-six", "de-truque-petit"]]];
  C14L.probaxiomes = ["Réunion et intersection, carte de jass, deux dés, incompatibles, dé truqué", "Sondages, tirage simultané, A seulement, machines en panne, dé truqué", "Tous différents, au moins un (contraire), dé truqué, tirage mixte"];
  add("probarbre", 1, [old("probarbre", 1, ["exactement-une"]), old("probarbre", 1, ["serie-parallele-alarme", "serie-parallele-circuit", "serie-parallele-reseau"]), old("probarbre", 1, ["premier-succes-de", "premier-succes-archere", "premier-succes-basket"]), deuxEtapes]);
  add("probarbre", 2, [old("probarbre", 2, ["urne-sans-remise"]), old("probarbre", 2, ["urne-deux-couleurs"]), old("probarbre", 2, ["au-moins-un-archer", "au-moins-un-feux-rouges", "au-moins-un-graines"]), dixAuMoins]);
  add("probarbre", 3, [old("probarbre", 3, ["deux-urnes-de", "deux-urnes-piece"]), old("probarbre", 3, ["second-tirage"]), old("probarbre", 3, ["trois-meme-couleur"]), dixAuMoins]);
  T14.probarbre = [["Tirages sans remise", ["exactement-une", "urne-sans-remise", "second-tirage", "trois-meme-couleur"]], ["Produit le long d'une branche (indépendance)", ["premier-succes-de", "premier-succes-archere", "premier-succes-basket", "urne-deux-couleurs"]],
    ["Plusieurs branches (deux étapes, deux urnes)", ["arbre-deux-branches", "deux-urnes-de", "deux-urnes-piece"]], ["Contraire et montages (« au moins un », série-parallèle)", ["serie-parallele-alarme", "serie-parallele-circuit", "serie-parallele-reseau", "au-moins-un-archer", "au-moins-un-feux-rouges", "au-moins-un-graines", "somme-au-moins"]]];
  C14L.probarbre = ["Exactement une, série-parallèle, premier succès, deux branches", "Sans remise, avec remise, au moins un, somme de deux dés répétée", "Deux urnes, second tirage, trois de même couleur, au moins une fois"];

  Object.assign(C34C14, { fact, Ar, Cb, nbT, factQuot, machines, anaRep, incompatibles, defectueuses, deuxEtapes, dixAuMoins });
  __reg(Object.keys(L14).filter((k) => !__L0.has(k)), Object.keys(T14).filter((k) => !__T0.has(k)));
})();
// @chapitre colin distances droite3d plans posrel pscal3d pvect sphere vect3d — Chapitre 6. Géométrie vectorielle et analytique de l'espace
(function () {
  if (typeof C34C14 === "undefined") return;
  const { r6, fT, fS, QN, QX, QSet, QP, GR, GX, GSet, GP, TX, pk, ri, nz, TR, TSt, TP, g2, par, sg, P2, pv, xm, lim, cases, choose, L14, T14, C14L, prof14, horsMA1, C14, add, pool, old, sinAx, tanAx, cubique, conjCarre, sinFact, desordre, racinePlus, deuxRacines, ahForme, ahTrinomes, positionAH, construire, trouPoint, obliqueParam, obliquePos, ouiNon, discont, prolongParam, sinCarre, prodPuiss, quotCarre, cbrtInv, quotH, o, dc, approxAff, VF_DER, vraiFaux, tanHoriz, fact, Ar, Cb, nbT, factQuot, machines, anaRep, incompatibles, defectueuses, deuxEtapes, dixAuMoins, __reg } = C34C14;
  const __L0 = new Set(Object.keys(L14)), __T0 = new Set(Object.keys(T14));
  /* =================== Chapitre 6. Géométrie vectorielle et analytique de l'espace (3.GV.01–06 ; étalons E-3.6-1 à E-3.6-4) =================== */
  const v3 = (a) => "\\begin{pmatrix} " + a.map(fT).join(" \\\\ ") + " \\end{pmatrix}";
  const p3 = (n, a) => n + "(" + a.map(fT).join(" \\,;\\, ") + ")";
  const partage = () => { for (let t = 0; t < 30; t++) { const A = [ri(-5, 5), ri(-5, 5), ri(-5, 5)], k = pk([2, 3, 4]), u = [nz(-3, 3), ri(-3, 3), nz(-3, 3)], B = A.map((x, i) => x + k * u[i]), j = ri(1, k - 1), Pt = A.map((x, i) => x + j * u[i]);
      if (B.some((x) => Math.abs(x) > 12)) continue;
      return QP("Soit " + M(p3("A", A)) + " et " + M(p3("B", B)) + ". Donne les coordonnées du point " + M("P") + " tel que " + M("\\vec{AP} = \\frac{" + j + "}{" + k + "}\\,\\vec{AB}") + ". Réponds « x ; y ; z ».", Pt,
        M("\\vec{AB} = " + v3(B.map((x, i) => x - A[i]))) + " ; " + M("\\frac{" + j + "}{" + k + "}\\vec{AB} = " + v3(u.map((x) => j * x))) + " ; " + M("P = A + \\frac{" + j + "}{" + k + "}\\vec{AB} = " + p3("", Pt)) + ".",
        { ctx: "partage", guide: [GP(M("\\vec{AB}") + " ? (« x ; y ; z »)", B.map((x, i) => x - A[i]), M(v3(B.map((x, i) => x - A[i]))) + "."), GP(M("P") + " ? (« x ; y ; z »)", Pt, M(p3("P", Pt)) + ".")],
          traps: [TP(u.map((x) => j * x), "C'est le vecteur AP : ajoute les coordonnées de A."), TP(B.map((x, i) => x - j * u[i]), "On part de A, pas de B.")] }); } return null; };
  const alignesK = () => { for (let t = 0; t < 30; t++) { const A = [ri(-4, 4), ri(-4, 4), ri(-4, 4)], u = [nz(-3, 3), nz(-3, 3), nz(-3, 3)], s = pk([2, 3, -1, -2]), C = A.map((x, i) => x + s * u[i]), B = A.map((x, i) => x + u[i]), k = C[2];
      return QN("Pour quelle valeur de " + M("k") + " les points " + M(p3("A", A)) + ", " + M(p3("B", B)) + " et " + M("C(" + fT(C[0]) + " \\,;\\, " + fT(C[1]) + " \\,;\\, k)") + " sont-ils alignés ?", k,
        M("\\vec{AB} = " + v3(u)) + " ; " + M("\\vec{AC}") + " doit être colinéaire : sa 1re composante " + M(C[0] - A[0]) + " donne le facteur " + M(s) + ", d'où " + M(xm(A[2], "k") + " = " + s + " \\cdot " + par(u[2])) + ", " + M("k = " + k) + ".",
        { ctx: "alignes-parametre", guide: [GR("Facteur " + M("\\lambda") + " tel que " + M("\\vec{AC} = \\lambda \\vec{AB}") + " (1re composante) ?", s, M(s) + "."), GR(M("k") + " ?", k, M(k) + ".")], traps: [TR(s * u[2], "C'est la 3e composante de AC : ajoute celle de A."), TR(A[2] + u[2], "C'est la cote de B.")] }); } return null; };
  const gauches = () => { for (let t = 0; t < 30; t++) { const kind = ri(0, 2), A = [ri(-3, 3), ri(-3, 3), ri(-3, 3)], u = [nz(-2, 2), nz(-2, 2), nz(-2, 2)];
      let v, B; if (kind === 0) { v = u.map((x) => 2 * x); B = [A[0] + ri(1, 3), A[1], A[2] + ri(1, 2)]; } else { v = [nz(-2, 2), nz(-2, 2), nz(-2, 2)]; if (v[0] * u[1] === v[1] * u[0] && v[1] * u[2] === v[2] * u[1]) continue;
        if (kind === 1) { const s = ri(1, 2), r = ri(-2, 2); const I = A.map((x, i) => x + s * u[i]); B = I.map((x, i) => x - r * v[i]); } else B = [A[0] + 1, A[1] - 1, A[2] + 2]; }
      const w = B.map((x, i) => x - A[i]), det = u[0] * (v[1] * w[2] - v[2] * w[1]) - u[1] * (v[0] * w[2] - v[2] * w[0]) + u[2] * (v[0] * w[1] - v[1] * w[0]);
      const par0 = v[0] * u[1] === v[1] * u[0] && v[1] * u[2] === v[2] * u[1] && v[0] * u[2] === v[2] * u[0];
      const real = par0 ? (w[0] * u[1] === w[1] * u[0] && w[1] * u[2] === w[2] * u[1] ? 3 : 0) : det === 0 ? 1 : 2; if (real === 3 || real !== kind) continue;
      const dr = (P, d, l) => M(l + " : \\begin{pmatrix} x \\\\ y \\\\ z \\end{pmatrix} = " + v3(P) + " + " + (l === "d" ? "t" : "s") + v3(d));
      return choose("Quelle est la position relative des droites " + dr(A, u, "d") + " et " + dr(B, v, "g") + " ?", /* 14.12 (lecteur critique 14 ch6, q-posrel-2-2) : messages selon la situation réelle (« non colinéaires » s'affichait pour des vecteurs colinéaires) */
        [["parallèles (distinctes)", real === 0, "Les vecteurs directeurs sont-ils colinéaires ?"], ["sécantes", real === 1, par0 ? "Les vecteurs directeurs sont colinéaires : les droites ne peuvent pas se couper en un seul point." : "Cherche un point commun (système en t et s)."], ["gauches (ni parallèles ni sécantes)", real === 2, par0 ? "Les vecteurs directeurs sont colinéaires : les droites sont parallèles (ou confondues), donc pas gauches." : "Vecteurs directeurs non colinéaires : cherche un point commun."]],
        real === 0 ? "Vecteurs directeurs colinéaires et le point " + M(p3("", B)) + " n'est pas sur " + M("d") + " : parallèles distinctes." : "Vecteurs directeurs non colinéaires ; le système " + M("A + t\\vec{u} = B + s\\vec{v}") + (real === 1 ? " a une solution : sécantes." : " n'a pas de solution : gauches."),
        { ctx: "position-droites" }); } return null; };
  add("vect3d", 1, [old("vect3d", 1, ["composantes"]), old("vect3d", 1, ["milieu"]), old("vect3d", 1, ["combinaison"]), old("vect3d", 2, ["norme"])]);
  add("vect3d", 2, [old("vect3d", 2, ["norme"]), old("vect3d", 2, ["parallelogramme"]), old("vect3d", 2, ["chasles"]), old("vect3d", 3, ["centre-gravite"])]);
  add("vect3d", 3, [old("vect3d", 3, ["symetrique"]), old("vect3d", 3, ["norme-inconnue"]), old("vect3d", 3, ["centre-gravite"]), partage]);
  T14.vect3d = [["Composantes, milieu, symétrique, centre de gravité", ["composantes", "milieu", "symetrique", "centre-gravite"]], ["Combinaisons, relation de Chasles, parallélogramme, partage", ["combinaison", "chasles", "parallelogramme", "partage"]], ["Norme", ["norme", "norme-inconnue"]]];
  C14L.vect3d = ["Composantes, milieu, combinaison, norme", "Norme, parallélogramme, Chasles, centre de gravité", "Symétrique, norme inconnue, centre de gravité, point de partage"];
  add("colin", 1, [old("colin", 1, ["colin-m"]), old("colin", 1, ["facteur"]), old("colin", 1, ["alignes"]), old("colin", 2, ["coplanaires"])]);
  add("colin", 2, [old("colin", 2, ["alignes-deux"]), old("colin", 2, ["decomposition"]), old("colin", 2, ["coplanaires"]), old("colin", 3, ["colin-parametre"])]);
  add("colin", 3, [old("colin", 3, ["colin-parametre"]), old("colin", 3, ["coplanaires-x"]), old("colin", 3, ["laser"]), alignesK]);
  T14.colin = [["Vecteurs colinéaires (facteur, paramètre)", ["colin-m", "facteur", "colin-parametre"]], ["Points alignés", ["alignes", "alignes-deux", "laser", "alignes-parametre"]], ["Coplanarité, décomposition", ["coplanaires", "decomposition", "coplanaires-x"]]];
  C14L.colin = ["Colinéarité, facteur, points alignés, coplanarité", "Alignement, décomposition, coplanarité, paramètre", "Paramètre, coplanarité, laser, alignement avec paramètre"];
  add("droite3d", 1, [old("droite3d", 1, ["point-t"]), old("droite3d", 1, ["parametre"]), old("droite3d", 1, ["equation-AB"]), old("droite3d", 2, ["parallele"])]);
  add("droite3d", 2, [old("droite3d", 2, ["plan-coord"]), old("droite3d", 2, ["coordonnee-manquante"]), old("droite3d", 2, ["parallele"]), old("droite3d", 3, ["parametre-direction"])]);
  add("droite3d", 3, [old("droite3d", 3, ["intersection"]), old("droite3d", 3, ["avion"]), old("droite3d", 3, ["parametre-direction"]), old("droite3d", 2, ["plan-coord"])]);
  T14.droite3d = [["Points d'une droite (paramètre, coordonnée manquante, trace)", ["point-t", "coordonnee-manquante", "plan-coord"]], ["Représentation paramétrique", ["parametre", "equation-AB", "parametre-direction"]], ["Droites parallèles ou sécantes", ["parallele", "intersection", "avion"]]];
  C14L.droite3d = ["Point d'une droite, représentation paramétrique, parallèle", "Trace, coordonnée manquante, parallèle, direction", "Intersection, trajectoire d'avion, direction, trace"];
  add("plans", 1, [old("plans", 1, ["point-st"]), old("plans", 1, ["point-plan-m"]), old("plans", 1, ["trace-axe"]), old("plans", 2, ["parallele"])]);
  add("plans", 2, [old("plans", 2, ["parallele"]), old("plans", 2, ["param-appartenance"]), old("plans", 2, ["trace-plan"]), old("plans", 3, ["trois-points"])]);
  add("plans", 3, [old("plans", 3, ["trois-points"]), old("plans", 3, ["param-cartesienne"]), old("plans", 3, ["toit"]), old("plans", 2, ["trace-plan"]), old("plans", 2, ["param-appartenance"])]);
  T14.plans = [["Points d'un plan", ["point-st", "point-plan-m", "param-appartenance"]], ["Équation cartésienne (trois points, parallèle, paramétrique → cartésienne)", ["parallele", "trois-points", "param-cartesienne", "toit"]], ["Traces sur les axes et les plans de coordonnées", ["trace-axe", "trace-plan"]]];
  C14L.plans = ["Point d'un plan, trace sur un axe, plan parallèle", "Plan parallèle, appartenance, traces, plan par trois points", "Plan par trois points, paramétrique → cartésienne, toit, traces"];
  add("posrel", 1, [old("posrel", 1, ["droite-plan"]), old("posrel", 1, ["parallele-m"]), old("posrel", 1, ["plans-paralleles"]), old("posrel", 2, ["secantes-m"])]);
  add("posrel", 2, [old("posrel", 2, ["deux-plans"]), old("posrel", 2, ["droite-contenue"]), old("posrel", 2, ["secantes-m"]), gauches]);
  add("posrel", 3, [old("posrel", 3, ["trois-plans"]), old("posrel", 3, ["droite-AB-plan"]), old("posrel", 3, ["ombre"]), gauches]);
  T14.posrel = [["Droite et plan", ["droite-plan", "parallele-m", "droite-contenue", "droite-AB-plan", "ombre"]], ["Deux ou trois plans", ["plans-paralleles", "deux-plans", "trois-plans"]], ["Deux droites (parallèles, sécantes, gauches)", ["secantes-m", "position-droites"]]];
  C14L.posrel = ["Droite et plan, plans parallèles, droites sécantes", "Deux plans, droite contenue, droites gauches ou sécantes", "Trois plans, droite AB et plan, ombre, position de deux droites"];
  add("pscal3d", 1, [old("pscal3d", 1, ["calcul"]), old("pscal3d", 1, ["orthogonal-m"]), old("pscal3d", 1, ["angle"]), old("pscal3d", 2, ["projection-longueur"])]);
  add("pscal3d", 2, [old("pscal3d", 2, ["angle-triangle"]), old("pscal3d", 2, ["projection-longueur"]), old("pscal3d", 2, ["rectangle-m"]), old("pscal3d", 3, ["projection-vecteur"])]);
  add("pscal3d", 3, [old("pscal3d", 3, ["projection-vecteur"]), old("pscal3d", 3, ["pied-droite"]), old("pscal3d", 3, ["pave-*"]), old("pscal3d", 2, ["angle-triangle"]), old("pscal3d", 2, ["rectangle-m"])]);
  T14.pscal3d = [["Calcul du produit scalaire, orthogonalité", ["calcul", "orthogonal-m", "rectangle-m"]], ["Angle entre deux vecteurs", ["angle", "angle-triangle", "pave-*"]], ["Projection orthogonale", ["projection-longueur", "projection-vecteur", "pied-droite"]]];
  C14L.pscal3d = ["Produit scalaire, orthogonalité, angle, projection", "Angle d'un triangle, projection, triangle rectangle", "Projection d'un vecteur, pied de la perpendiculaire, pavé, angle"];
  add("distances", 1, [old("distances", 1, ["point-plan"]), old("distances", 1, ["plans-paralleles"]), old("distances", 1, ["aire-rectangle"]), old("distances", 2, ["point-droite"])]);
  add("distances", 2, [old("distances", 2, ["point-droite"]), old("distances", 2, ["aire-formule"]), old("distances", 2, ["droite-plan"]), old("distances", 3, ["pyramide"])]);
  add("distances", 3, [old("distances", 3, ["pyramide"]), old("distances", 3, ["distance-donnee"]), old("distances", 3, ["cable"]), old("distances", 2, ["aire-formule"])]);
  T14.distances = [["Distance d'un point à un plan (plans parallèles, droite parallèle)", ["point-plan", "plans-paralleles", "droite-plan", "distance-donnee"]], ["Distance d'un point à une droite", ["point-droite", "cable"]], ["Aires et volumes", ["aire-rectangle", "aire-formule", "pyramide"]]];
  C14L.distances = ["Distance point-plan, plans parallèles, aire, point-droite", "Point-droite, aire d'un triangle, droite-plan, pyramide", "Pyramide, distance donnée, câble, aire"];
  /* 07.12 (/contenu, vision par compétence : 3.GV.05b « hauteur, médiatrice, plan médiateur » n'avait qu'une forme) : dans le plan,
     vecteur normal AB ; médiatrice par le milieu, hauteur issue de C. */
  const normal2D = () => { for (let t = 0; t < 30; t++) { const A = [nz(-6, 6), nz(-6, 6)], d = [2 * nz(-4, 4), 2 * nz(-4, 4)], B = [A[0] + d[0], A[1] + d[1]], g = g2(d[0], d[1]) * (d[0] < 0 ? -1 : 1), n = [d[0] / g, d[1] / g]; if (Math.abs(n[0]) === Math.abs(n[1])) continue;
      const med = R.rand() < 0.5, C = [nz(-6, 6), nz(-6, 6)], P = med ? [A[0] + d[0] / 2, A[1] + d[1] / 2] : C, c = -(n[0] * P[0] + n[1] * P[1]); if (!c || (!med && (C[0] - A[0]) * d[1] === (C[1] - A[1]) * d[0])) continue;
      const eq = M(P2([n[0], 0]) + (n[1] < 0 ? " - " : " + ") + (Math.abs(n[1]) === 1 ? "" : Math.abs(n[1])) + "y + c = 0"), pt = (X, Y) => "(" + X + " \\,;\\, " + Y + ")";
      return QN((med ? "Dans le plan, la médiatrice de " + M("[AB]") + ", avec " + M("A" + pt(...A)) + " et " + M("B" + pt(...B)) : "Dans le triangle " + M("A" + pt(...A)) + ", " + M("B" + pt(...B)) + ", " + M("C" + pt(...C)) + ", la hauteur issue de " + M("C")) + " a une équation de la forme " + eq + ". Que vaut " + M("c") + " ?", c,
        "Elle est perpendiculaire à " + M("(AB)") + " : " + M("\\overrightarrow{AB} = " + pt(...d)) + " est un vecteur normal, comme " + M(pt(...n)) + ". Elle passe par " + (med ? "le milieu " + M("M" + pt(...P)) + " de " + M("[AB]") : M("C" + pt(...C))) + " : " + M(n[0] + " \\cdot " + par(P[0]) + " + " + par(n[1]) + " \\cdot " + par(P[1]) + " + c = 0") + ", donc " + M("c = " + c) + ".",
        { ctx: med ? "mediatrice-plan" : "hauteur-plan", guide: (med ? [GP("Milieu " + M("M") + " de " + M("[AB]") + " ? Réponds « x ; y ».", P, M(pt(...P)) + ".")] : [GP("Composantes de " + M("\\overrightarrow{AB}") + " ? Réponds « x ; y ».", d, M(pt(...d)) + ".")]).concat([GR(M("c") + " ?", c, M(c) + ".")]),
          traps: [TR(-c, "Signe : " + M("c = -(" + n[0] + "x_0 + " + par(n[1]) + "y_0)") + "."), med ? TR(-(n[0] * A[0] + n[1] * A[1]), "La médiatrice passe par le MILIEU de [AB], pas par A.") : TR(-(n[0] * A[0] + n[1] * A[1]), "La hauteur issue de C passe par C, pas par A.")] }); } return null; };
  add("sphere", 1, [old("sphere", 1, ["plan-normal"]), old("sphere", 1, ["sphere-centre"]), old("sphere", 1, ["rayon-point"]), old("sphere", 2, ["plan-tangent"])]);
  add("sphere", 2, [old("sphere", 2, ["plan-mediateur"]), old("sphere", 2, ["sphere-developpee"]), old("sphere", 2, ["plan-tangent"]), old("sphere", 3, ["cercle-section"]), normal2D]);
  add("sphere", 3, [old("sphere", 3, ["cercle-section"]), old("sphere", 3, ["sphere-tangente"]), old("sphere", 3, ["droite-sphere"]), old("sphere", 2, ["sphere-developpee"])]);
  T14.sphere = [["Plan normal, plan médiateur ; médiatrice et hauteur dans le plan", ["plan-normal", "plan-mediateur", "mediatrice-plan", "hauteur-plan"]], ["Équation d'une sphère (centre, rayon)", ["sphere-centre", "rayon-point", "sphere-developpee"]], ["Plan tangent, sphère tangente", ["plan-tangent", "sphere-tangente"]], ["Intersections (cercle de section, droite et sphère)", ["cercle-section", "droite-sphere"]]];
  C14L.sphere = ["Plan normal, sphère (centre, rayon), plan tangent", "Plan médiateur, équation développée, plan tangent, section", "Cercle de section, sphère tangente, droite et sphère"];
  add("pvect", 1, [old("pvect", 1, ["produit-vectoriel"]), old("pvect", 1, ["aire-parallelogramme"]), old("pvect", 1, ["produit-mixte"]), old("pvect", 2, ["aire-triangle"])]);
  add("pvect", 2, [old("pvect", 2, ["aire-triangle"]), old("pvect", 2, ["volume-parallelepipede", "volume-tetraedre"]), old("pvect", 2, ["plan-normal"]), old("pvect", 3, ["distance-point-droite"])]);
  add("pvect", 3, [old("pvect", 3, ["distance-point-droite"]), old("pvect", 3, ["droites-gauches"]), old("pvect", 3, ["coplanaires-m"]), old("pvect", 2, ["volume-parallelepipede", "volume-tetraedre"])]);
  T14.pvect = [["Produit vectoriel, vecteur normal", ["produit-vectoriel", "plan-normal"]], ["Aires et volumes", ["aire-parallelogramme", "aire-triangle", "volume-parallelepipede", "volume-tetraedre"]], ["Produit mixte, coplanarité", ["produit-mixte", "coplanaires-m"]], ["Distances (point-droite, droites gauches)", ["distance-point-droite", "droites-gauches"]]];
  C14L.pvect = ["Produit vectoriel, aire, produit mixte", "Aire d'un triangle, volume, vecteur normal, distance", "Distance point-droite, droites gauches, coplanarité, volume"];

  Object.assign(C34C14, { v3, p3, partage, alignesK, gauches, normal2D });
  __reg(Object.keys(L14).filter((k) => !__L0.has(k)), Object.keys(T14).filter((k) => !__T0.has(k)));
})();

// @chapitre ineqpoly limites limitinf derivcomp derivth probaxiomes distances — formes MA2 de 3e (après les chapitres) (08.12, chapitres à la demande)
/* 06.12 soir (enseignant : oui aux formes réservées au MA2 en 3e–4e, dans les chapitres communs) : une forme MA2 au moins par
   chapitre commun de 3e, aux niveaux 2–3, modelée sur les épreuves 3MA2 (tools/niveau_34c.md, étalons E-3.x). Mécanisme de la
   1re–2e (VARX f.ma2, src/engine.js) : MA1 et « sans choix » inchangés ; ctx = une technique existante. */
(function () {
  if (typeof VARX === "undefined" || typeof solsetSpec === "undefined" || typeof signSet === "undefined") return;
  const pk = (a) => a[Math.floor(R.rand() * a.length)], ri = (a, b) => R.int(a, b), nz = (a, b) => R.nz(a, b);
  const g2 = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
  const r9 = (v) => Math.round(v * 1e9) / 1e9, rT = (v) => ratT(v), sg = (b) => (b > 0 ? " + " + b : b < 0 ? " - " + -b : "");
  const Cn = (n, k) => { let r = 1; for (let i = 0; i < k; i++) r = (r * (n - i)) / (i + 1); return Math.round(r); };
  const TR = (v, m) => ({ v, m }), TP = (vals, m) => ({ spec: { kind: "pair", values: vals.map(r9) }, m });
  const Qv = (q, value, sol, o) => ({ q, spec: Object.assign({ kind: "value", value }, o.round ? { round: o.round } : {}), sol, guide: o.guide, traps: (o.traps || []).filter((t) => isFinite(t.v) && Math.abs(t.v - value) > (o.round || 1e-9)), ctx: o.ctx });
  const QPv = (q, vals, sol, o) => ({ q, spec: { kind: "pair", values: vals.map(r9) }, sol, guide: o.guide, canon: vals.map(rT).join(" ; ").replace(/\\frac\{(\d+)\}\{(\d+)\}/g, "$1/$2"), traps: (o.traps || []).filter((t) => t.spec.values.some((x, i) => Math.abs(x - r9(vals[i])) > 1e-9)), ctx: o.ctx });
  const GS = (ask, v, sol, round) => ({ ask, spec: Object.assign({ kind: "value", value: v }, round ? { round } : {}), sol });
  const GP = (ask, vals, sol) => ({ ask, spec: { kind: "pair", values: vals.map(r9) }, sol });
  /* une entrée f.ma2 par notion et niveau : une fois sur deux la forme commune de la classe (base), sinon la forme MA2 ;
     sans entrée commune propre à la classe, l'entrée n'est pas « only » (elle s'ajoute au tirage du MA2) */
  const reg = (G, MA2) => { for (const [id, lvs] of Object.entries(MA2)) for (const [lv, fns] of Object.entries(lvs)) {
    VARX[id] = VARX[id] || {}; const base = (VARX[id][lv] || []).find((f) => f.co && f.co.includes(G) && f.only);
    const f = () => { if (base && R.rand() < 0.5) return base(); for (let t = 0; t < 14; t++) { let q = null; try { q = pk(fns)(); } catch (e) { q = null; } if (q) return Object.assign(q, { co: [G], ma2: true }); } return base ? base() : GEN[id](+lv); };
    f.co = [G]; f.ma2 = true; if (base) f.only = true; VARX[id][lv] = (VARX[id][lv] || []).concat([f]); }
    globalThis.MA2_FORMES = Object.assign(globalThis.MA2_FORMES || {}, { [G]: Object.keys(MA2) }); };
  const pT = (cs) => { const d = cs.length - 1; let s = ""; cs.forEach((c, i) => { const e = d - i; if (!c) return; const a = Math.abs(c), co = a === 1 && e ? "" : String(a); s += (s ? (c < 0 ? " - " : " + ") : c < 0 ? "-" : "") + co + (e ? "x" + (e > 1 ? "^" + e : "") : ""); }); return s || "0"; };
  const OPT = { "<": "<", "<=": "\\le", ">": ">", ">=": "\\ge" };
  /* 1. Prérequis (épreuves 3MA2 : polynômes de degré 3 sans calculatrice) : inéquation de degré 3, une racine entière évidente, une racine demi-entière */
  const ineqDegre3 = () => { for (let t = 0; t < 60; t++) { const r1 = nz(-3, 3), r2 = nz(-4, 4), r3 = nz(-7, 7) / 2; if (Number.isInteger(r3) || r1 === r2) continue;
      const s1 = r1 + r2 + r3, s2 = r1 * r2 + r1 * r3 + r2 * r3, s3 = r1 * r2 * r3, cs = [2, -2 * s1, 2 * s2, -2 * s3].map(r9); if (cs.some((c) => !Number.isInteger(c)) || !cs[1] || !cs[3]) continue;
      const op = pk(Object.keys(OPT)), f = (x) => 2 * (x - r1) * (x - r2) * (x - r3), ivs = signSet(f, [r1, r2, r3], [], op), fx = (r) => (r > 0 ? "x - " + rT(r) : "x + " + rT(-r));
      return { q: "Résous " + M(pT(cs) + " " + OPT[op] + " 0") + " (sans calculatrice : une racine est un entier entre −3 et 3).", spec: solsetSpec(ivs), canon: SolSet.show(ivs, false), ctx: "racine-evidente",
        sol: M("P(" + r1 + ") = 0") + " : on divise par " + M("(" + fx(r1) + ")") + " (Horner), puis le trinôme : " + M("P(x) = 2(" + fx(r1) + ")(" + fx(r2) + ")(" + fx(r3) + ")") + ". Tableau des signes : " + M("S = " + SolSet.show(ivs)) + ".",
        guide: [GS("Racine entière (essaie les diviseurs du terme constant) ?", r1, M("P(" + r1 + ") = 0") + "."), { ask: "Les trois racines ?", spec: { kind: "set", values: [r1, r2, r3] }, sol: M(r1) + ", " + M(rT(r2)) + " et " + M(rT(r3)) + "." }, { ask: "Ensemble des solutions ?", spec: solsetSpec(ivs), sol: M("S = " + SolSet.show(ivs)) + "." }],
        traps: [{ spec: solsetSpec(signSet((x) => -f(x), [r1, r2, r3], [], op)), m: "Coefficient dominant positif : le signe est celui de " + M("x^3") + " à droite de la plus grande racine." }] }; } return null; };
  /* 2. Limites (E-3.2-2, S3A Ex.1b) : 0/0 par la conjuguée, lim (a − √(a² − kx²))/x² */
  const conjZero = () => { const a = pk([1, 2, 3]), k = ri(1, 5), plus = R.rand() < 0.5, v = k / (2 * a), sq = "\\sqrt{" + a * a + (plus ? " + " : " - ") + (k === 1 ? "" : k) + "x^2}";
    return Qv("Calcule " + M("\\lim_{x \\to 0} \\frac{" + (plus ? sq + " - " + a : a + " - " + sq) + "}{x^2}") + " (valeur exacte).", v,
      "Forme " + M("\\frac{0}{0}") + " : on multiplie par la conjuguée " + M(sq + " + " + a) + ". Numérateur " + M((k === 1 ? "" : k) + "x^2") + ", donc " + M("\\frac{" + k + "}{" + sq + " + " + a + "} \\to \\frac{" + k + "}{" + 2 * a + "} = " + rT(v)) + ".",
      { ctx: "conjuguee", guide: [GS("Après multiplication par la conjuguée, le numérateur vaut " + M("c \\cdot x^2") + " : que vaut " + M("c") + " ?", k, M("(" + a * a + (plus ? " + " : " - ") + k + "x^2) - " + a * a) + (plus ? "" : " au signe près") + " : " + M(k) + "."), GS("Limite en 0 du dénominateur restant " + M(sq + " + " + a) + " ?", 2 * a, M(2 * a) + "."), GS("Limite ?", v, M(rT(v)) + ".")],
        traps: [TR(k / a, "La conjuguée donne " + M(sq + " + " + a) + ", qui tend vers " + M(2 * a) + ", pas " + M(a) + "."), TR(-v, "Vérifie le signe : " + (plus ? M(sq + " - " + a) + " est positif près de 0." : M(a + " - " + sq) + " est positif près de 0.")), TR(0, "Ce n'est pas 0 : la forme 0/0 se lève avec la conjuguée.")] }); };
  /* 2. Limites (E-3.2-5, S3B Ex.4, MA2) : ∞ − ∞ en +∞, √(a²x² + bx + c) − ax → b/(2a) */
  const conjInfini = () => { const a = pk([1, 2, 3]), b = nz(-9, 9), c = R.rand() < 0.5 ? ri(1, 9) : nz(-9, 9), inv = R.rand() < 0.5, v = (inv ? -b : b) / (2 * a); if (b * b === 4 * a * a * c) return null; /* carré parfait : la racine se simplifie, plus de conjuguée */
    const sqx = "\\sqrt{" + (a * a === 1 ? "" : a * a) + "x^2 " + (b > 0 ? "+ " : "- ") + (Math.abs(b) === 1 ? "" : Math.abs(b)) + "x" + sg(c) + "}", ax = (a === 1 ? "" : a) + "x";
    return Qv("Calcule " + M("\\lim_{x \\to +\\infty} \\left(" + (inv ? ax + " - " + sqx : sqx + " - " + ax) + "\\right)") + " (valeur exacte).", v,
      "Forme " + M("\\infty - \\infty") + " : conjuguée. " + M("\\frac{" + (inv ? "-" : "") + "(" + (Math.abs(b) === 1 ? (b < 0 ? "-" : "") : b) + "x" + sg(c) + ")}{" + sqx + " + " + ax + "}") + " ; on divise par " + M("x") + " : " + M("\\frac{" + (inv ? -b : b) + "}{" + a + " + " + a + "} = " + rT(v)) + ".",
      { ctx: "conjuguee-infini", guide: [GS("Après la conjuguée, le numérateur est " + M("bx + c") + " (au signe près) : que vaut le coefficient de " + M("x") + " du numérateur ?", inv ? -b : b, M(inv ? -b : b) + "."), GS("Le dénominateur divisé par " + M("x") + " tend vers ?", 2 * a, M(a + " + " + a + " = " + 2 * a) + "."), GS("Limite ?", v, M(rT(v)) + ".")],
        traps: [TR(0, M("\\infty - \\infty") + " n'est pas 0 : multiplie par la conjuguée."), TR((inv ? -b : b) / a, "Le dénominateur " + M(sqx + " + " + ax) + " se comporte comme " + M(2 * a + "x") + "."), TR(-v, "Vérifie le signe du numérateur.")] }); };
  /* 3. Dérivation (E-3.3-2, S3A Ex.7) : produit et composée, (x² + a)(bx² + c)ⁿ, nombre dérivé en 1 */
  const prodComp = () => { for (let t = 0; t < 40; t++) { const a = ri(1, 4), b = pk([1, 2, 3]), c = nz(-2, 2), n = pk([2, 3, 4]), w = b + c; if (w < 1 || w > 3 || (w === 3 && n === 4)) continue;
      const v = 2 * w ** n + (1 + a) * n * w ** (n - 1) * 2 * b, f = "(x^2 + " + a + ")(" + (b === 1 ? "" : b) + "x^2" + sg(c) + ")^" + n;
      return Qv("Pour " + M("f(x) = " + f) + ", calcule " + M("f'(1)") + ".", v,
        M("f'(x) = 2x(" + (b === 1 ? "" : b) + "x^2" + sg(c) + ")^" + n + " + (x^2 + " + a + ") \\cdot " + n + "(" + (b === 1 ? "" : b) + "x^2" + sg(c) + ")^{" + (n - 1) + "} \\cdot " + 2 * b + "x") + " ; " + M("f'(1) = 2 \\cdot " + w + "^" + n + " + " + (1 + a) + " \\cdot " + n + " \\cdot " + w + "^{" + (n - 1) + "} \\cdot " + 2 * b + " = " + v) + ".",
        { ctx: "produit-composee", guide: [GS("Dérivée du premier facteur en 1, multipliée par le second en 1 : " + M("2 \\cdot " + w + "^" + n) + " = ?", 2 * w ** n, M(2 * w ** n) + "."), GS("Premier facteur en 1, multiplié par la dérivée du second en 1 (n'oublie pas la dérivée intérieure " + M(2 * b + "x") + ") ?", (1 + a) * n * w ** (n - 1) * 2 * b, M((1 + a) + " \\cdot " + n + " \\cdot " + w + "^{" + (n - 1) + "} \\cdot " + 2 * b + " = " + (1 + a) * n * w ** (n - 1) * 2 * b) + "."), GS(M("f'(1)") + " ?", v, M(v) + ".")],
          traps: [TR(2 * w ** n + (1 + a) * n * w ** (n - 1), "Composée : multiplie aussi par la dérivée intérieure " + M(2 * b + "x") + "."), TR(2 * n * w ** (n - 1) * 2 * b, "La dérivée d'un produit n'est pas le produit des dérivées : " + M("\\((uv)' = u'v + uv'\\)") + ".")] }); } return null; };
  /* 4. Dérivation (théorie, épreuves 3MA2) : raccord dérivable, deux paramètres */
  const raccord = () => { const k = nz(-4, 4), x0 = pk([1, 2]), kf = (c, d) => (c < 0 ? "-" : "") + "\\frac{" + Math.abs(c) + "}{" + d + "}", a = -k / (2 * x0 ** 3), b = (3 * k) / (2 * x0), kx = k === 1 ? "" : k === -1 ? "-" : k;
    return QPv("On pose " + M("f(x) = ax^2 + b") + " si " + M("x \\le " + x0) + " et " + M("f(x) = " + kf(k, "x")) + " si " + M("x \\gt " + x0) + ". Trouve " + M("a") + " et " + M("b") + " pour que " + M("f") + " soit dérivable en " + M(x0) + " (réponds « a ; b »).", [a, b],
      "Dérivabilité (pentes égales) : " + M("2a \\cdot " + x0 + " = " + kf(-k, x0 * x0)) + ", " + M("a = " + rT(a)) + ". Continuité : " + M("a \\cdot " + x0 * x0 + " + b = " + kf(k, x0)) + ", " + M("b = " + rT(b)) + ".",
      { ctx: "raccord-derivable", guide: [GS("Pente à droite en " + M(x0) + " (dérivée de " + M(kf(k, "x")) + ") ?", -k / x0 ** 2, M(rT(-k / x0 ** 2)) + "."), GS(M("a") + " (pente à gauche " + M("2a \\cdot " + x0) + ") ?", a, M(rT(a)) + "."), GS(M("b") + " (continuité) ?", b, M(rT(b)) + ".")],
        traps: [TP([-a, k / x0 - (-a) * x0 * x0], "La dérivée de " + M(kf(k, "x")) + " est " + M(kf(-k, "x^2")) + " : attention au signe."), TP([a, k / x0], "Continuité : " + M("a \\cdot " + x0 * x0 + " + b = " + kf(k, x0)) + ", il faut retrancher " + M("a \\cdot " + x0 * x0) + ".")] }); void kx; };
  /* 5. Combinatoire et probabilités (E-3.5-2, M13 Ex.6) : amis devant des machines, au moins une défectueuse (sans remise) */
  const machines = () => { for (let t = 0; t < 40; t++) { const n = pk([8, 10, 12]), d = pk([2, 3]), k = pk([2, 3]), v = 1 - Cn(n - d, k) / Cn(n, k);
      return Qv("Une salle compte " + M(n) + " machines à café, dont " + M(d) + " sont défectueuses. " + M(k) + " amis choisissent chacun une machine différente, au hasard. Probabilité qu'au moins un ami tombe sur une machine défectueuse (valeur exacte) ?", v,
        "Contraire : aucun sur une défectueuse, " + M("\\frac{C(" + (n - d) + " ; " + k + ")}{C(" + n + " ; " + k + ")} = \\frac{" + Cn(n - d, k) + "}{" + Cn(n, k) + "}") + ". " + M("P = 1 - \\frac{" + Cn(n - d, k) + "}{" + Cn(n, k) + "} = " + rT(v)) + ".",
        { ctx: "au-moins-un-as", guide: [GS("Nombre de façons de choisir les " + M(k) + " machines (" + M("C(" + n + " ; " + k + ")") + ") ?", Cn(n, k), M(Cn(n, k)) + "."), GS("Dont aucune défectueuse (" + M("C(" + (n - d) + " ; " + k + ")") + ") ?", Cn(n - d, k), M(Cn(n - d, k)) + "."), GS("Probabilité cherchée ?", v, M(rT(v)) + ".")],
          traps: [TR(1 - ((n - d) / n) ** k, "Les amis prennent des machines DIFFÉRENTES : tirage sans remise, pas " + M("(\\frac{" + (n - d) + "}{" + n + "})^" + k) + "."), TR(Cn(n - d, k) / Cn(n, k), "C'est la probabilité du contraire (aucune défectueuse)."), TR((k * d) / n, "On n'additionne pas les probabilités (les événements ne sont pas incompatibles).")] }); } return null; };
  /* 6. Géométrie vectorielle (E-3.6-2, oral 4MA1 ; MA2 : un point de plus) : projeté orthogonal d'un point sur un plan */
  const projPlan = () => { for (let t = 0; t < 40; t++) { const n = pk([[1, 2, 2], [2, -1, 2], [1, -2, 2], [2, 1, -2], [1, 1, 1], [1, -1, 2], [2, 1, 1]]), H = [nz(-3, 3), ri(-3, 3), nz(-3, 3)], k = nz(-2, 2), A = H.map((h, i) => h + k * n[i]), d = n.reduce((s, x, i) => s + x * H[i], 0);
      if (A.some((x) => Math.abs(x) > 9)) continue; const nn = n.reduce((s, x) => s + x * x, 0);
      const pl = M("\\pi : " + pT3(n) + " = " + d), Ap = M("A(" + A.join(" \\,;\\, ") + ")");
      return QPv("Donne les coordonnées du projeté orthogonal " + M("H") + " du point " + Ap + " sur le plan " + pl + " (« x ; y ; z »).", H,
        "Droite par " + M("A") + " de direction " + M("\\vec n = (" + n.join(" \\,;\\, ") + ")") + " : " + M("A + t\\vec n") + ". Dans " + M("\\pi") + " : " + M(n.reduce((s, x, i) => s + x * A[i], 0) + " + " + nn + "t = " + d) + ", " + M("t = " + -k) + ", " + M("H(" + H.join(" \\,;\\, ") + ")") + ".",
        { ctx: "point-plan", guide: [GS("Vecteur normal au carré : " + M("\\|\\vec n\\|^2") + " ?", nn, M(nn) + "."), GS("Paramètre " + M("t") + " du point " + M("A + t\\vec n") + " qui est dans " + M("\\pi") + " ?", -k, M("t = " + -k) + "."), GP(M("H") + " ?", H, M("(" + H.join(" \\,;\\, ") + ")") + ".")],
          traps: [TP(H.map((h, i) => h - k * n[i]), "C'est le symétrique de " + M("A") + " par rapport au plan : H est au milieu."), TP(A.map((x, i) => x + k * n[i]), "Le signe de " + M("t") + " : remplace dans l'équation du plan pour vérifier."), TP(A, "C'est le point A lui-même.")] }); } return null; };
  const pT3 = (n) => n.map((c, i) => (c === 0 ? "" : (c < 0 ? " - " : i ? " + " : "") + (Math.abs(c) === 1 ? "" : Math.abs(c)) + "xyz"[i])).join("").trim();
  /* 10.12 (/contenu, « Je sais… » de 3e MA2 « dériver arcsin, arccos, arctan ») : dérivées de référence (choix), composée avec une
     fonction affine (nombre dérivé exact, valeurs de Pythagore pour arcsin / arccos), produit x · arctan x (arrondi). */
  const shfA = (a) => a.map((v) => [R.rand(), v]).sort((p, q) => p[0] - q[0]).map((p) => p[1]);
  const parA = (v) => (v < 0 ? "(" + v + ")" : String(v)), D2 = (v) => String(Math.round(v * 100) / 100).replace(".", "{,}");
  const axA = (a, b) => (a === 1 ? "" : a === -1 ? "-" : a) + "x" + sg(b);
  const arcRef = () => { const k = pk(["arcsin", "arccos", "arctan"]), S = "\\frac{1}{\\sqrt{1 - x^2}}", T = "\\frac{1}{1 + x^2}";
    const good = k === "arcsin" ? S : k === "arccos" ? "-" + S : T, all = [[S, "C'est la dérivée de " + M("\\arcsin x") + "."], ["-" + S, "C'est la dérivée de " + M("\\arccos x") + "."], [T, "C'est la dérivée de " + M("\\arctan x") + "."], ["-" + T, "Aucune des trois fonctions n'a cette dérivée."]];
    const opts = shfA(all.map(([e, m]) => [M(e), e === good, m])), kk = opts.findIndex((x) => x[1]) + 1;
    return Object.assign(Qv("Quelle est la dérivée de " + M("f(x) = \\" + k + " x") + " ?" + opts.map((x, i) => "<br><b>" + (i + 1) + ")</b>&nbsp; " + x[0]).join("") + "<br>Tape le numéro de la bonne proposition.", kk,
      "Réciproque de " + M(k === "arctan" ? "\\tan" : k === "arcsin" ? "\\sin" : "\\cos") + ", donc " + M("f'(x) = " + good) + (k === "arccos" ? " (" + M("\\arccos") + " est décroissante)" : "") + ". C'est la proposition " + kk + ".",
      { ctx: "arc-reference", guide: [GS(M("\\" + k) + " est-elle croissante (1) ou décroissante (−1) ?", k === "arccos" ? -1 : 1, k === "arccos" ? "Décroissante : sa dérivée est négative." : "Croissante : sa dérivée est positive."), GS("Numéro de la bonne proposition ?", kk, "La proposition " + kk + ".")], traps: opts.map((x, i) => (x[1] ? null : TR(i + 1, x[2]))).filter(Boolean) }), { choix: 4, shownOk: true }); };
  const arcCompose = () => { const k = pk(["arctan", "arctan", "arcsin", "arccos"]);
    if (k === "arctan") { const a = nz(-4, 4), b = nz(-3, 3), x0 = ri(-2, 2), u = a * x0 + b, v = a / (1 + u * u);
      return Qv("Pour " + M("f(x) = \\arctan(" + axA(a, b) + ")") + ", calcule " + M("f'(" + x0 + ")") + " (valeur exacte).", v,
        M("f'(x) = \\frac{" + a + "}{1 + (" + axA(a, b) + ")^2}") + " (dérivée intérieure " + M(a) + "). En " + M("x = " + x0) + ", " + M(axA(a, b)) + " vaut " + M(u) + ", donc " + M("f'(" + x0 + ") = \\frac{" + a + "}{1 + " + parA(u) + "^2} = " + rT(v)) + ".",
        { ctx: "arctan-compose", guide: [GS("Valeur de " + M(axA(a, b)) + " en " + M("x = " + x0) + " ?", u, M(u) + "."), GS("Dérivée intérieure ?", a, M(a) + "."), GS(M("f'(" + x0 + ")") + " ?", v, M(rT(v)) + ".")],
          traps: [TR(1 / (1 + u * u), "Composée : multiplie par la dérivée intérieure " + M(a) + "."), TR(a / (1 + a * a * x0 * x0), "Mets au carré toute l'expression " + M(axA(a, b)) + ", constante comprise.")] }); }
    const [p, q] = pk([[3, 5], [4, 5], [5, 13], [12, 13]]), a = pk([1, 2, 3]), x0 = p / (q * a), w = Math.sqrt(1 - (p / q) ** 2), v = (k === "arccos" ? -a : a) / w;
    return Qv("Pour " + M("f(x) = \\" + k + "(" + (a === 1 ? "" : a) + "x)") + ", calcule " + M("f'\\left(" + rT(x0) + "\\right)") + " (valeur exacte).", v,
      M("f'(x) = " + (k === "arccos" ? "-" : "") + "\\frac{" + a + "}{\\sqrt{1 - " + (a === 1 ? "x^2" : "(" + a + "x)^2") + "}}") + ". En " + M("x = " + rT(x0)) + ", " + (a === 1 ? "" : M(a + "x = " + rT(p / q)) + " et ") + M("\\sqrt{1 - \\frac{" + p * p + "}{" + q * q + "}} = " + rT(w)) + ", donc " + M("f'\\left(" + rT(x0) + "\\right) = " + rT(v)) + ".",
      { ctx: k + "-compose", guide: [GS("Valeur de " + M(a === 1 ? "x" : a + "x") + " en " + M(rT(x0)) + " ?", p / q, M(rT(p / q)) + "."), GS(M("\\sqrt{1 - \\left(" + rT(p / q) + "\\right)^2}") + " ?", w, M(rT(w)) + "."), GS(M("f'") + " en ce point ?", v, M(rT(v)) + ".")],
        traps: [TR(-v, k === "arccos" ? M("\\arccos") + " est décroissante, sa dérivée est négative." : M("\\arcsin") + " est croissante, sa dérivée est positive."), TR(v / a, "Composée : multiplie par la dérivée intérieure " + M(a) + "."), TR((k === "arccos" ? -a : a) / (1 - (p / q) ** 2), "N'oublie pas la racine carrée au dénominateur.")] }); };
  const arcProduit = () => { const x0 = pk([1, -1, 2, 3]), at = Math.atan(x0), q = x0 / (1 + x0 * x0), v = at + q, c = (t) => Math.round(t * 100) / 100;
    return Qv("Pour " + M("f(x) = x \\arctan x") + ", calcule " + M("f'(" + x0 + ")") + " (arrondi au centième, calculatrice en radians).", c(v),
      M("f'(x) = \\arctan x + \\frac{x}{1 + x^2}") + " (dérivée d'un produit). " + M("f'(" + x0 + ") = \\arctan(" + x0 + ") + \\frac{" + x0 + "}{" + (1 + x0 * x0) + "} \\approx " + D2(at) + (q < 0 ? " - " + D2(-q) : " + " + D2(q)) + " \\approx " + D2(v)) + ".",
      { ctx: "arctan-produit", round: 0.011, guide: [GS(M("\\arctan(" + x0 + ")") + " (en radians, au centième) ?", c(at), M("\\approx " + D2(at)) + ".", 0.011), GS(M("\\frac{" + x0 + "}{1 + " + parA(x0) + "^2}") + " ?", q, M(rT(q)) + "."), GS(M("f'(" + x0 + ")") + " (au centième) ?", c(v), M("\\approx " + D2(v)) + ".", 0.011)],
        traps: [TR(c(1 / (1 + x0 * x0)), "Dérivée d'un produit : " + M("\\((uv)' = u'v + uv'\\)") + ", pas " + M("u'v'") + "."), TR(c((at * 180) / Math.PI + q), "Calculatrice en RADIANS."), TR(c(at), "Il manque le terme " + M("x \\cdot \\frac{1}{1 + x^2}") + ".")] }); };
  reg(14, { ineqpoly: { 3: [ineqDegre3] }, limites: { 3: [conjZero] }, limitinf: { 3: [conjInfini] }, derivcomp: { 2: [arcRef, arcCompose], 3: [prodComp, arcCompose, arcProduit] }, derivth: { 3: [raccord] }, probaxiomes: { 3: [machines] }, distances: { 3: [projPlan] } });
})();

// @chapitre - — 14.12 (/contenu, synthèse b4) : indices propres aux formes de 3e (indicesForme, « seul: 14 » : morceau 14o)
/* 14.12 (/contenu, synthèse b4) : indice propre à chaque forme (indicesForme, src/generators.js) : premier pas de CETTE question, sans calcul tout fait ni résultat. */
indicesForme("combi", {
  "bureau": "Les trois postes sont différents, donc l'ordre compte : combien de choix pour le premier poste, puis pour le deuxième, puis pour le troisième ?",
  "course": "Combien de choix pour la 1re place, puis pour la 2e, et ainsi de suite ?",
  "etagere": "Combien de choix pour la 1re place, puis pour la 2e, et ainsi de suite ?",
  "factorielle-quotient": "Écris la grande factorielle comme un produit qui contient la petite : presque tout se simplifie.",
  "groupe-jass": "Une main ne dépend pas de l'ordre des cartes : c'est un nombre de combinaisons.",
  "groupe-livres": "Le choix ne dépend pas de l'ordre des livres : c'est un nombre de combinaisons.",
  "photo": "Combien de choix pour la 1re place, puis pour la 2e, et ainsi de suite ?",
  "podium": "Les trois médailles sont différentes, donc l'ordre compte : combien de choix pour l'or, puis l'argent, puis le bronze ?",
  "tierce": "Dans l'ordre : combien de choix pour le 1er, puis le 2e, puis le 3e ?",
  "anagramme": "Toutes les lettres sont différentes : combien d'ordres possibles pour les placer ?",
  "anagramme-repetition": "Compte les ordres comme si les lettres étaient toutes différentes, puis divise pour chaque lettre répétée (les échanger ne change pas le mot).",
  "combinaisons-mains": "Une poignée de main relie deux personnes, sans ordre : combien de paires différentes ?",
  "machines": "Chaque ami prend un vélo différent et les amis sont distincts : l'ordre compte.",
  "puissance-cadenas": "Chaque roue est indépendante des autres : combien de possibilités par roue, et combien de roues ?",
  "puissance-code": "Les répétitions sont permises : combien de possibilités pour chaque lettre, et combien de lettres ?",
  "puissance-qcm": "Chaque question est indépendante : combien de réponses possibles par question, et combien de questions ?",
  "au-moins-une": "« Au moins une » : compte tous les comités, puis enlève ceux qui n'ont aucune fille.",
  "chiffres-distincts": "Choisis les chiffres un par un : combien de choix pour le premier (pas 0), puis pour le deuxième, puis le troisième ?",
  "comite-exact": "Choisis séparément les filles et les garçons du comité, puis multiplie.",
  "cote-a-cote": "Colle les deux amis en un seul « bloc » : combien d'ordres pour les blocs ? Et dans combien d'ordres le bloc peut-il être ?",
  "poignees-inverse": "Avec n invités, le nombre de poignées de main est le nombre de paires : écris-le en fonction de n et résous.",
}, { seul: 14 });
indicesForme("ineqfrac", {
  "coef-negatif": "Cherche les zéros du numérateur et du dénominateur, puis fais un tableau des signes (attention aux coefficients négatifs).",
  "numerateur-constant": "Le numérateur a un signe fixe : seul le signe du dénominateur décide ; exclus la valeur interdite.",
  "simple": "Cherche les zéros du numérateur et du dénominateur, puis fais un tableau des signes ; la valeur interdite est exclue.",
  "comparer-k": "Ne multiplie pas par le dénominateur (son signe change) : ramène tout à « … ≥ 0 » en soustrayant, sur un même dénominateur.",
  "diff-carres": "Factorise le numérateur (différence de deux carrés), puis fais un tableau des signes.",
  "trois-facteurs": "Repère les zéros de chaque facteur, puis fais un tableau des signes avec une ligne par facteur.",
  "cout-moyen": "Écris le coût moyen comme une fraction (coût total ÷ nombre de pièces), puis traduis la condition par une inéquation.",
  "deux-fractions": "Ne multiplie pas en croix (le signe des dénominateurs change) : soustrais et mets au même dénominateur.",
  "x-et-1sur-x": "Ne multiplie pas par x (son signe change) : ramène tout à « … < 0 » sur un même dénominateur.",
}, { seul: 14 });
indicesForme("probaxiomes", {
  "deux-des-ecart": "Fais le tableau des couples (rouge ; bleu), tous équiprobables : compte ceux qui ont l'écart demandé.",
  "deux-des-produit": "Fais le tableau des couples équiprobables : un produit est impair seulement si les deux dés sont impairs ; passe par le contraire.",
  "deux-des-six": "« Au moins un » : passe par l'événement contraire (aucun 6).",
  "deux-des-somme": "Fais le tableau des couples équiprobables : compte ceux dont la somme convient.",
  "incompatibles": "Les deux événements ne peuvent pas se produire en même temps : la probabilité de la réunion est la somme.",
  "intersection": "Utilise P(A ∪ B) = P(A) + P(B) − P(A ∩ B) et isole l'intersection.",
  "jass": "Compte les cartes favorables sans compter deux fois celles qui remplissent les deux conditions.",
  "reunion": "Utilise P(A ∪ B) = P(A) + P(B) − P(A ∩ B).",
  "a-seulement": "Trouve d'abord P(A ∩ B) ; « A mais pas B », c'est A sans la partie commune.",
  "machines-panne": "Compte les choix possibles des deux collègues, puis ceux qui donnent l'événement demandé.",
  "simultane-deux": "Un tirage simultané : compte les paires possibles et les paires favorables (combinaisons).",
  "simultane-mixte": "Une perle de chaque couleur : choisis une noire et une blanche, puis divise par le nombre de paires possibles.",
  "sondage-animaux": "Fais un diagramme (ou un tableau) : les élèves qui font les deux sont comptés dans chaque groupe.",
  "sondage-lecture": "Fais un diagramme (ou un tableau) : les élèves qui font les deux sont comptés dans chaque groupe.",
  "sondage-loisirs": "Fais un diagramme (ou un tableau) : les élèves qui font les deux sont comptés dans chaque groupe.",
  "au-moins-un-as": "« Au moins un » : passe par le contraire (aucun as), avec des combinaisons.",
  "au-moins-un-six": "« Au moins un » : passe par le contraire (aucun 6 sur tous les dés).",
  "tous-differents-anniversaires": "Choisis les mois un par un : combien de choix pour que chaque nouveau soit différent des précédents ?",
  "tous-differents-chiffres": "Choisis les symboles un par un : combien de choix pour que chaque nouveau soit différent des précédents ?",
  "tous-differents-lettres": "Choisis les lettres une par une : combien de choix pour que chaque nouvelle soit différente des précédentes ?",
}, { seul: 14 });
indicesForme("asymptotes", {
  "horizontale": "À l'infini, seuls comptent les termes de plus haut degré du numérateur et du dénominateur.",
  "lecture-horizontale": "Repère la droite horizontale en pointillés que la courbe approche : lis son ordonnée.",
  "lecture-verticale": "Repère la droite verticale en pointillés que la courbe longe : lis son abscisse.",
  "centre": "Trouve l'asymptote verticale (zéro du dénominateur) et l'asymptote horizontale (limite à l'infini) : leur point commun.",
  "deux-verticales": "Cherche les zéros du dénominateur ; vérifie que le numérateur ne s'y annule pas.",
  "exp-horizontale": "Quand x tend vers +∞, que devient l'exponentielle d'exposant négatif ?",
  "ln-verticale": "Le logarithme tend vers −∞ quand son argument tend vers 0 : où l'argument s'annule-t-il ?",
  "trou": "Factorise numérateur et dénominateur : un facteur commun donne un « trou », pas une asymptote.",
  "croise": "Trouve l'asymptote horizontale, puis résous f(x) = cette valeur.",
  "exp-quotient": "En +∞, mets l'exponentielle en évidence ; en −∞, l'exponentielle tend vers 0.",
  "limites-lues": "Une limite finie à l'infini donne une asymptote horizontale ; une limite infinie en un point donne une verticale.",
  "parametres-asymptotes": "L'asymptote verticale donne k, l'horizontale donne a ; le point de la courbe donne ensuite b.",
  "une-seule-verticale": "Une seule asymptote verticale : le dénominateur a un seul zéro (zéro double) ; que vaut alors son discriminant ?",
}, { seul: 14 });
// @paquet 15o — 03.12 (/contenu, 4e Collège « prête pour le test ») : formes de 4e par niveau (VARX f.co = [15], f.only), 4e Collège seule
/* 03.12 (/contenu, mission « 4e Collège prête pour le test », chapitre par chapitre dans l'ordre du cours ; rapport
   tools/archive/contenu_4c_03-12.md). Même mécanisme que la 1re (« 12o »), la 2e (« 13o ») et la 3e (« 14o ») : une entrée VARX
   par niveau, réservée à la 4e Collège (f.co = [15], f.only : grade 15, filière gymnasiale, ni MP 4e ni France) ; niveaux =
   difficulté (1 = automatismes de 4e, 2 et 3 = niveau des épreuves semestrielles 4MA1 / 4MA2, 4 = défis existants au niveau
   de la maturité) ; chaque niveau mélange au moins 3 techniques (TECH de 4e par accesseurs) et 4 formes ; formes existantes
   reprises par leur ctx (old) ; toujours des COPIES. Les notions entières MA2 gardent leur champ niv "R" (absentes en MA1).
   Étalons : tools/niveau_34c.md (épreuves semestrielles 4MA1 / 4MA2, déc. 2023 ; écrits de maturité 2013 et 2014 ; oral de 4e). */
(function () {
  if (typeof VARX === "undefined" || typeof TRX === "undefined") return;
  const { r6, fT, fS, QN, QR, QX, QSet, QP, GR, GX, GSet, GP, TX } = TRX;
  const pk = (a) => a[Math.floor(R.rand() * a.length)];
  const ri = (a, b) => R.int(a, b), nz = (a, b) => R.nz(a, b);
  const TR = (v, m) => ({ v, m }), TSt = (s, m) => ({ s, m }), TP = (vals, m) => ({ spec: { kind: "pair", values: vals.map(r6) }, m });
  const sg = (v) => (v < 0 ? " - " + fT(-v) : " + " + fT(v));
  const nb2 = (v) => String(+(+v).toFixed(6)).replace(".", ",");
  const piS = (c) => { c = r6(c); const d = TRX.den(c), n = Math.round(c * d); return (n === 1 ? "" : n === -1 ? "-" : n) + "π" + (d === 1 ? "" : "/" + d); };
  const piT = (c) => { c = r6(c); const d = TRX.den(c), n = Math.round(c * d); return d === 1 ? (n === 1 ? "" : n) + "\\pi" : "\\frac{" + (n === 1 ? "" : n) + "\\pi}{" + d + "}"; };
  const P2 = (cs, x = "x") => { let o = ""; const d = cs.length - 1; cs.forEach((c, i) => { c = r6(c); if (!c) return; const p = d - i, a = Math.abs(c), k = p === 0 ? fT(a) : a === 1 ? "" : fT(a), t = k + (p === 0 ? "" : p === 1 ? x : x + "^{" + p + "}"); o += o === "" ? (c < 0 ? "-" : "") + t : (c < 0 ? " - " : " + ") + t; }); return o || "0"; };
  const lin = (a, b, x = "x") => (a === 1 ? "" : a === -1 ? "-" : fT(a)) + x + (b ? sg(b) : "");
  const Cb = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i; return Math.round(r); };
  const mX = (m) => "\\begin{pmatrix} " + fT(m[0][0]) + " & " + fT(m[0][1]) + " \\\\ " + fT(m[1][0]) + " & " + fT(m[1][1]) + " \\end{pmatrix}";
  const mul = (P, Q) => [[P[0][0] * Q[0][0] + P[0][1] * Q[1][0], P[0][0] * Q[0][1] + P[0][1] * Q[1][1]], [P[1][0] * Q[0][0] + P[1][1] * Q[1][0], P[1][0] * Q[0][1] + P[1][1] * Q[1][1]]];
  const det = (P) => P[0][0] * P[1][1] - P[0][1] * P[1][0];
  const choose = (q, opts, sol, o) => { const k = opts.findIndex((x) => x[1]) + 1;
    const x = QN(q + opts.map((x, i) => "<br><b>" + (i + 1) + ")</b>&nbsp; " + x[0]).join("") + "<br>Tape le numéro de la bonne proposition.", k, sol + " C'est la proposition " + k + ".",
      { ctx: o.ctx, guide: (o.guide || []).concat([GR("Numéro de la bonne proposition ?", k, k + ") " + opts[k - 1][0] + ".")]), traps: opts.map((x, i) => (x[1] ? null : TR(i + 1, x[2]))).filter(Boolean) });
    return Object.assign(x, { choix: opts.length, shownOk: true }); };
  const L15 = {}, T15 = {}, C15L = {};
  const prof15 = () => { const p = typeof state !== "undefined" && state && state.profile; return !!(p && p.system === "CH" && p.track !== "mp" && p.grade === 15); };
  /* copie : une forme d'origine peut renvoyer un objet partagé (jamais de co ou de ctx de 4e sur l'original) */
  const C15 = (f) => () => { const q = f(); return q ? Object.assign({}, q, { co: [15] }) : q; };
  const add = (id, lv, fns) => { (L15[id] = L15[id] || {})[lv] = C15(() => { for (let t = 0; t < 20; t++) { let q = null; try { q = pk(fns)(); } catch (e) { q = null; (globalThis.__E15 = globalThis.__E15 || []).push(id + " " + lv + " " + e.message); } if (q) return q; } return GEN[id](lv); }); };
  const pool = (id, lv) => [() => GEN[id](lv)].concat(((typeof VAR !== "undefined" && VAR[id] && VAR[id][lv]) || []).filter((f) => !f.co), ((VARX[id] && VARX[id][lv]) || []).filter((f) => !f.co));
  /* forme existante par son ctx (« abc* » = préfixe) */
  const old = (id, lv, ctxs) => () => { const fs = pool(id, lv), hit = (c) => ctxs.some((x) => (x.endsWith("*") ? String(c || "").startsWith(x.slice(0, -1)) : x === c));
    for (let t = 0; t < 120; t++) { let q = null; try { q = pk(fs)(); } catch (e) { q = null; } if (q && hit(q.ctx)) return q; } return null; };
  /* même forme, autre ctx (un ctx servait à deux techniques différentes selon le niveau) */
  /* réponse par nature lisible parmi les données (dimension 2 ou 3) : l'engin ne la refait pas (q.shownOk) */
  const sok = (f) => () => { const q = f(); return q ? Object.assign({}, q, { shownOk: true }) : q; };
  const ren = (f, ctx) => () => { const q = f(); return q ? Object.assign({}, q, { ctx }) : q; };

  /* 08.12 (/entretien, chapitres à la demande ; tools/decoupe_chap.py, tools/poids.md) : outils communs aux chapitres ci-dessous,
     chacun dans sa propre IIFE (marque « // @chapitre », build.py : chargé à la demande) ; registres posés à la fin de
     chaque chapitre, pour ses notions (même texte qu'avant, sur la liste des notions du chapitre). */
  const __reg = (__ks, __ts) => {
    /* ---------- registres : niveaux de 4e (VARX), TECH et COMPS de 4e (accesseurs) ---------- */
    globalThis.NO15 = (id, lv) => (L15[id] && L15[id][lv] ? L15[id][lv]() : null);
    globalThis.PRET15 = (globalThis.PRET15 || []).concat(__ks.filter((id) => GEN[id]));
    for (const id of __ks) { if (!GEN[id]) continue; for (const lv of [1, 2, 3]) { const f = () => NO15(id, lv); f.co = [15]; f.only = true; VARX[id] = VARX[id] || {}; VARX[id][lv] = (VARX[id][lv] || []).concat([f]); } }
    /* accesseur : le profil de 4e lit ses techniques ; les autres classes lisent la valeur précédente (accesseur d'une autre classe compris) */
    const getter = (O, id, v15) => { if (!O) return; const d0 = Object.getOwnPropertyDescriptor(O, id), prev = () => (d0 ? (d0.get ? d0.get.call(O) : d0.value) : undefined);
      Object.defineProperty(O, id, { configurable: true, enumerable: true, get: () => (prof15() ? v15 : prev()), set: (v) => Object.defineProperty(O, id, { value: v, writable: true, configurable: true, enumerable: true }) }); };
    for (const id of __ts) { if (typeof TECH !== "undefined") getter(TECH, id, T15[id]); if (typeof COMPS !== "undefined" && C15L[id]) getter(COMPS, id, C15L[id]); }
  };
  globalThis.C34C15 = { r6, fT, fS, QN, QR, QX, QSet, QP, GR, GX, GSet, GP, TX, pk, ri, nz, TR, TSt, TP, sg, nb2, piS, piT, P2, lin, Cb, mX, mul, det, choose, L15, T15, C15L, prof15, C15, add, pool, old, sok, ren, __reg };
})();
// @chapitre aireint integrale intparties intsubst primitives volrev — Chapitre 1. Intégration (4.AN.01–05 ; étalons E-4.1-1 à E-4.
(function () {
  if (typeof C34C15 === "undefined") return;
  const { r6, fT, fS, QN, QR, QX, QSet, QP, GR, GX, GSet, GP, TX, pk, ri, nz, TR, TSt, TP, sg, nb2, piS, piT, P2, lin, Cb, mX, mul, det, choose, L15, T15, C15L, prof15, C15, add, pool, old, sok, ren, __reg } = C34C15;
  const __L0 = new Set(Object.keys(L15)), __T0 = new Set(Object.keys(T15));
  /* =================== Chapitre 1. Intégration (4.AN.01–05 ; étalons E-4.1-1 à E-4.1-5) =================== */
  /* ---------- primitives ---------- */
  /* E-4.1-1 (1) : 5x² + 3/x³ */
  const puissNeg = () => { const a = pk([3, 6, 9, -3, -6]), b = pk([4, 8, 16, -8, -4]), v = (7 * a) / 3 + (3 * b) / 8;
    return QN("Soit " + M("F") + " la primitive de " + M("f(x) = " + fT(a) + "x^2 " + (b < 0 ? "-" : "+") + " \\frac{" + Math.abs(b) + "}{x^3}") + " (pour " + M("x > 0") + ") telle que " + M("F(1) = 0") + ". Calcule " + M("F(2)") + ".", v,
      M("\\frac{" + Math.abs(b) + "}{x^3} = " + Math.abs(b) + "x^{-3}") + " a pour primitive " + M(Math.abs(b) + " \\cdot \\frac{x^{-2}}{-2} = -\\frac{" + Math.abs(b) / 2 + "}{x^2}") + ". Donc " + M("F(x) = " + fT(a / 3) + "x^3 " + (b < 0 ? "+" : "-") + " \\frac{" + fT(Math.abs(b) / 2) + "}{x^2} + C") + ", " + M("F(1) = 0") + " donne " + M("C = " + fT(-(a / 3 - b / 2))) + ", et " + M("F(2) = " + fT(v)) + ".",
      { ctx: "puissance-negative", guide: [GX("Une primitive de " + M("x^{-3}") + " ?", "-1/(2x^2)", M("\\frac{x^{-2}}{-2} = -\\frac{1}{2x^2}") + "."), GR("Constante " + M("C") + " ?", -(a / 3 - b / 2), M(fT(-(a / 3 - b / 2))) + "."), GR(M("F(2)") + " ?", v, M(fT(v)) + ".")],
        traps: [TR((8 * a) / 3 - b / 8, "N'oublie pas la constante fixée par \\(F(1) = 0\\)."), TR((7 * a) / 3 - (3 * b) / 8, "La primitive de \\(x^{-3}\\) est \\(\\frac{x^{-2}}{-2}\\) : attention au signe."), TR((7 * a) / 3 + (15 * b) / 64, "L'exposant AUGMENTE : \\(x^{-3}\\) devient \\(x^{-2}\\), pas \\(x^{-4}\\).")] }); };
  /* E-4.1-1 (2) : (3 − 2x)¹⁰ */
  const affineNeg = () => { const c = pk([1, 2]), k = pk([2, 3, 4]), n = pk([2, 3, 4, 5]), D = k * (n + 1), v = -(c ** (n + 1)) / D; if (Math.abs(v) < 0.1 || Math.abs(v) > 30) return null;
    return QN("Soit " + M("F") + " la primitive de " + M("f(x) = (" + c + " - " + k + "x)^{" + n + "}") + " qui s'annule en " + M("x = " + fT(c / k)) + ". Calcule " + M("F(0)") + ".", v,
      M("F(x) = \\frac{(" + c + " - " + k + "x)^{" + (n + 1) + "}}{-" + k + " \\cdot " + (n + 1) + "} = -\\frac{(" + c + " - " + k + "x)^{" + (n + 1) + "}}{" + D + "}") + " (on divise par la dérivée " + M("-" + k) + " de " + M(c + " - " + k + "x") + ") ; elle s'annule bien en " + M(fT(c / k)) + ". " + M("F(0) = -\\frac{" + c ** (n + 1) + "}{" + D + "} = " + fT(v)) + ".",
      { ctx: "affine-negative", guide: [GR("Par quel nombre divise-t-on " + M("(" + c + " - " + k + "x)^{" + (n + 1) + "}") + " (nouvel exposant × dérivée de " + M(c + " - " + k + "x") + ") ?", -D, M((n + 1) + " \\cdot (-" + k + ") = " + -D) + "."), GR(M("F(0)") + " ?", v, M(fT(v)) + ".")],
        traps: [TR(-v, "La dérivée de " + c + " − " + k + "x est −" + k + " : la primitive change de signe."), TR(-(c ** (n + 1)) / (n + 1), "Il faut aussi diviser par " + k + " (dérivée de l'intérieur, au signe près)."), TR(-(c ** (n + 1)) / (k * n), "On divise par le NOUVEL exposant " + (n + 1) + ".")] }); };
  /* E-4.1-1 (3) : 2sin(x/6) + e^{5x − 4} */
  const trigExp = () => { const m = pk([2, 3, 4, 6]), a = pk([2, 3, 4, -2]), k = pk([2, 3, 5]), c = pk([1, 2, 3, 4, 5, 6]), am = a * m, ck = c / k; if (c % k === 0) return null;
    const ans = (am === 1 ? "" : fS(am) + "*") + "sin(x/" + m + ") + " + fS(ck) + "*(exp(" + k + "x) - 1)";
    return QX("Donne la primitive " + M("F") + " de " + M("f(x) = " + fT(a) + "\\cos\\left(\\frac{x}{" + m + "}\\right) + " + (c === 1 ? "" : c) + "e^{" + k + "x}") + " qui vérifie " + M("F(0) = 0") + ".", ans,
      "Une primitive de " + M("\\cos\\left(\\frac{x}{" + m + "}\\right)") + " est " + M(m + "\\sin\\left(\\frac{x}{" + m + "}\\right)") + " (on divise par " + M("\\frac{1}{" + m + "}") + ") et une primitive de " + M("e^{" + k + "x}") + " est " + M("\\frac{1}{" + k + "}e^{" + k + "x}") + ". " + M("F(x) = " + fT(am) + "\\sin\\left(\\frac{x}{" + m + "}\\right) + " + fT(ck) + "e^{" + k + "x} + C") + " et " + M("F(0) = " + fT(ck) + " + C = 0") + " : " + M("C = " + fT(-ck)) + ", donc " + M("F(x) = " + fT(am) + "\\sin\\left(\\frac{x}{" + m + "}\\right) + " + fT(ck) + "\\left(e^{" + k + "x} - 1\\right)") + ".",
      { ctx: "trig-exp", guide: [GX("Une primitive de " + M(fT(a) + "\\cos\\left(\\frac{x}{" + m + "}\\right)") + " ?", fS(am) + "*sin(x/" + m + ")", M(fT(am) + "\\sin\\left(\\frac{x}{" + m + "}\\right)") + "."), GX("Une primitive de " + M((c === 1 ? "" : c) + "e^{" + k + "x}") + " ?", fS(ck) + "*exp(" + k + "x)", M(fT(ck) + "e^{" + k + "x}") + "."), GX(M("F(x)") + " (avec " + M("F(0) = 0") + ") ?", ans, M(fT(am) + "\\sin\\left(\\frac{x}{" + m + "}\\right) + " + fT(ck) + "\\left(e^{" + k + "x} - 1\\right)") + ".")],
        traps: [TX(fS(a / m) + "*sin(x/" + m + ") + " + fS(ck) + "*(exp(" + k + "x) - 1)", "La dérivée de x/" + m + " est 1/" + m + " : on DIVISE par 1/" + m + ", donc on multiplie par " + m + "."), TX(fS(am) + "*sin(x/" + m + ") + " + fS(ck) + "*exp(" + k + "x)", "Avec F(0) = 0, il faut une constante (car e⁰ = 1)."), TX(fS(-am) + "*sin(x/" + m + ") + " + fS(ck) + "*(exp(" + k + "x) - 1)", "La primitive de cos est sin (sans signe −).")] }); };
  /* E-4.1-1 (4) : 12/(4x − 3) */
  const lnAffine = () => { const a = pk([2, 3, 4, 5]), b = pk([1, 2, 3, 5]), kk = pk([1, 2, 3]), k = a * kk, m = pk([2, 3, 5, 7]); if (b % a === 0) return null; const x1 = (m + b) / a, v = kk * Math.log(m);
    return QN("Soit " + M("F") + " la primitive de " + M("f(x) = \\frac{" + k + "}{" + a + "x - " + b + "}") + " (pour " + M("x > " + fT(b / a)) + ") telle que " + M("F\\left(" + fT((1 + b) / a) + "\\right) = 0") + ". Calcule " + M("F\\left(" + fT(x1) + "\\right)") + " (valeur exacte).", v,
      M("\\frac{" + k + "}{" + a + "x - " + b + "} = " + fT(kk) + " \\cdot \\frac{" + a + "}{" + a + "x - " + b + "}") + " est de la forme " + M("\\frac{u'}{u}") + " : " + M("F(x) = " + (kk === 1 ? "" : kk) + "\\ln(" + a + "x - " + b + ") + C") + ". En " + M(fT((1 + b) / a)) + ", " + M(a + "x - " + b + " = 1") + " et " + M("\\ln 1 = 0") + ", donc " + M("C = 0") + " ; " + M("F\\left(" + fT(x1) + "\\right) = " + (kk === 1 ? "" : kk) + "\\ln(" + m + ")") + ".",
      { ctx: "ln-affine", canon: (kk === 1 ? "" : kk) + "ln(" + m + ")", guide: [GR("Écris " + M("f(x) = c \\cdot \\frac{" + a + "}{" + a + "x - " + b + "}") + ". Que vaut " + M("c") + " ?", kk, M(kk) + "."), GR("Valeur de " + M(a + "x - " + b) + " en " + M("x = " + fT(x1)) + " ?", m, M(m) + "."), GR(M("F\\left(" + fT(x1) + "\\right)") + " ?", v, M((kk === 1 ? "" : kk) + "\\ln(" + m + ")") + ".")],
        traps: [TR(k * Math.log(m), "La dérivée de " + a + "x − " + b + " vaut " + a + " : divise par " + a + "."), TR(kk * Math.log10(m), "ln est le logarithme naturel (base e)."), kk === 1 ? null : TR(Math.log(m), "N'oublie pas le facteur " + kk + " (" + k + " = " + kk + " · " + a + ").")] }); };
  add("primitives", 1, [old("primitives", 1, ["verifier"]), old("primitives", 1, ["polynome"]), old("primitives", 1, ["condition"]), old("primitives", 2, ["cosinus"]), puissNeg]);
  add("primitives", 2, [old("primitives", 2, ["inverse-carre"]), old("primitives", 2, ["puissance-rac", "puissance-xrac"]), old("primitives", 2, ["affine-puissance"]), trigExp, old("primitives", 3, ["cout-marginal"])]);
  add("primitives", 3, [old("primitives", 3, ["simplifier"]), affineNeg, lnAffine, old("primitives", 3, ["pente-donnee"]), old("primitives", 3, ["position-*"])]);
  T15.primitives = [["Vérifier une primitive par dérivation", ["verifier"]], ["Primitives des puissances (polynômes, 1/xⁿ, racines)", ["polynome", "inverse-carre", "puissance-rac", "puissance-xrac", "puissance-negative", "simplifier"]],
    ["Composée affine et fonctions de référence (cos, sin, eˣ, 1/x)", ["cosinus", "affine-puissance", "affine-negative", "trig-exp", "ln-affine"]], ["Condition initiale ; problèmes (position, coût)", ["condition", "pente-donnee", "position-*", "cout-marginal"]]];
  C15L.primitives = ["Vérifier par dérivation, polynômes, 1/x³, condition initiale", "Puissances, racines, composée affine, cos et eˣ, coût marginal", "Simplifier, (c − kx)ⁿ, k/(ax − b), pente donnée, position"];

  /* ---------- integrale ---------- */
  /* S4A Ex. 3b2 : ∫ 9cos(x) sin³(x) dx (forme u'·uⁿ) */
  const sinPuiss = () => { const n = pk([2, 3, 4]), up = pk(["2", "6"]), a = (n + 1) * pk([1, 2, 3]), s = up === "2" ? 1 : 0.5, v = (a / (n + 1)) * s ** (n + 1);
    const ub = up === "2" ? "\\frac{\\pi}{2}" : "\\frac{\\pi}{6}";
    return QN("Calcule " + M("\\int_0^{" + ub + "} " + a + "\\cos(x)\\sin^{" + n + "}(x)\\,dx") + ".", v,
      M(a + "\\cos(x)\\sin^{" + n + "}(x)") + " est de la forme " + M("c \\cdot u' u^{" + n + "}") + " avec " + M("u = \\sin x") + " : une primitive est " + M(fT(a / (n + 1)) + "\\sin^{" + (n + 1) + "}(x)") + ". " + M("\\sin\\left(" + ub + "\\right) = " + fT(s)) + " et " + M("\\sin 0 = 0") + " : l'intégrale vaut " + M(fT(a / (n + 1)) + " \\cdot " + (s === 1 ? "1" : "\\left(\\frac{1}{2}\\right)^{" + (n + 1) + "}") + " = " + fT(v)) + ".",
      { ctx: "u-prime-u-n", guide: [GX("Une primitive de " + M(a + "\\cos(x)\\sin^{" + n + "}(x)") + " ?", fS(a / (n + 1)) + "*sin(x)^" + (n + 1), M(fT(a / (n + 1)) + "\\sin^{" + (n + 1) + "}(x)") + "."), GR("Valeur de " + M("\\sin\\left(" + ub + "\\right)") + " ?", s, M(fT(s)) + "."), GR("Intégrale ?", v, M(fT(v)) + ".")],
        traps: [TR(a * s ** (n + 1), "On divise par le nouvel exposant " + (n + 1) + "."), TR((a / n) * s ** n, "L'exposant augmente : \\(\\sin^{" + n + "}\\) devient \\(\\sin^{" + (n + 1) + "}\\)."), TR(-v, "La dérivée de sin est cos : pas de signe −.")] }); };
  /* E-4.1-2 : nombre c du théorème de la moyenne */
  const nombreC = () => { for (let t = 0; t < 60; t++) { const a = pk([3, 6, -3]), b = nz(-6, 6), c = ri(-4, 6), L = pk([2, 3]);
      const I = (a * L ** 3) / 3 + (b * L * L) / 2 + c * L, m = I / L, D = b * b - 4 * a * (c - m); if (D <= 0) continue; const s = Math.sqrt(D), r1 = (-b - s) / (2 * a), r2 = (-b + s) / (2 * a);
      const ins = [r1, r2].filter((r) => r > 0.05 && r < L - 0.05); if (ins.length !== 1 || Number.isInteger(r6(ins[0] * 10))) continue; const cc = ins[0], other = cc === r1 ? r2 : r1;
      return QR("Théorème de la moyenne : trouve le nombre " + M("c") + " de " + M("[0 \\,;\\, " + L + "]") + " tel que " + M("g(c)") + " soit la valeur moyenne de " + M("g(x) = " + P2([a, b, c])) + " sur " + M("[0 \\,;\\, " + L + "]") + " (arrondi au centième).", cc, 0.01,
        "Valeur moyenne : " + M("m = \\frac{1}{" + L + "}\\int_0^{" + L + "} g(x)\\,dx = \\frac{" + fT(I) + "}{" + L + "} = " + fT(m)) + ". On résout " + M("g(c) = " + fT(m)) + " : " + M(P2([a, b, c - m], "c") + " = 0") + ", d'où " + M("c \\approx " + nb2(+r1.toFixed(2))) + " ou " + M("c \\approx " + nb2(+r2.toFixed(2))) + ". Seul " + M("c \\approx " + nb2(+cc.toFixed(2))) + " est dans " + M("[0 \\,;\\, " + L + "]") + ".",
        { ctx: "nombre-c", guide: [GR(M("\\int_0^{" + L + "} g(x)\\,dx") + " ?", I, M(fT(I)) + "."), GR("Valeur moyenne " + M("m") + " ?", m, M(fT(m)) + "."), GR(M("c") + " dans " + M("[0 \\,;\\, " + L + "]") + " (au centième) ?", cc, M(nb2(+cc.toFixed(2))) + ".", 0.01)],
          traps: [TR(m, "C'est la valeur moyenne \\(m\\) ; on cherche l'abscisse \\(c\\) où \\(g(c) = m\\)."), TR(other, "Cette solution n'est pas dans [0 ; " + L + "]."), TR(L / 2, "c n'est pas forcément le milieu de l'intervalle.")] }); } return null; };
  add("integrale", 1, [old("integrale", 2, ["moyenne"]), old("integrale", 1, ["aire-trapeze", "constante"]), old("integrale", 1, ["polynome"]), old("integrale", 1, ["chasles", "bornes-inversees"]), old("integrale", 1, ["linearite"]), old("integrale", 2, ["sinus"])]);
  add("integrale", 2, [old("integrale", 2, ["racine", "inverse-carre"]), old("integrale", 2, ["cosinus-constante", "cosinus-2x"]), old("integrale", 2, ["moyenne", "moyenne-temperature"]), sinPuiss, old("integrale", 3, ["freinage"])]);
  add("integrale", 3, [old("integrale", 3, ["affine-puissance"]), sinPuiss, nombreC, old("integrale", 3, ["debit"]), old("integrale", 3, ["borne-quadratique", "borne-cube"])]);
  T15.integrale = [["Intégrale et aire ; propriétés (Chasles, linéarité)", ["aire-trapeze", "constante", "chasles", "bornes-inversees", "linearite"]], ["Calculer une intégrale avec une primitive", ["polynome", "racine", "inverse-carre", "cosinus-constante", "sinus", "cosinus-2x", "affine-puissance", "u-prime-u-n"]],
    ["Valeur moyenne ; théorème de la moyenne", ["moyenne", "moyenne-temperature", "nombre-c"]], ["Problèmes (vitesse, débit, borne inconnue)", ["freinage", "debit", "borne-quadratique", "borne-cube"]], ["Fonction définie par une intégrale (MA2)", ["fint-derivee", "fint-valeur", "fint-composee", "fint-extremum"]]];
  C15L.integrale = ["Aire, Chasles, linéarité, polynômes, sinus, valeur moyenne", "Racines, cos, valeur moyenne, cos · sinⁿ, freinage", "Composée affine, cos · sinⁿ, nombre c de la moyenne, débit, borne"];

  /* ---------- aireint ---------- */
  /* E-4.1-3 : f(x) = x, g(x) = x/4, h(x) = 4/x */
  const troisCourbes = () => { const m = pk([2, 3]), k = pk([1, 4, 9]), r = Math.sqrt(k), v = k * Math.log(m), gT = "\\frac{x}{" + m * m + "}", hT = k === 1 ? "\\frac{1}{x}" : "\\frac{" + k + "}{x}";
    return QN("Dans le premier quadrant, on considère le domaine délimité par les courbes de " + M("f(x) = x") + ", " + M("g(x) = " + gT) + " et " + M("h(x) = " + hT) + " (" + M("x > 0") + "). Calcule son aire (valeur exacte).", v,
      "Intersections : " + M("f = h") + " en " + M("x = " + r) + " ; " + M("g = h") + " en " + M("x = " + m * r) + ". Aire " + M("= \\int_0^{" + r + "} \\left(x - " + gT + "\\right) dx + \\int_{" + r + "}^{" + m * r + "} \\left(" + hT + " - " + gT + "\\right) dx = " + fT((k * (1 - 1 / (m * m))) / 2) + " + \\left(" + (k === 1 ? "" : k) + "\\ln(" + m + ") - " + fT((k * (1 - 1 / (m * m))) / 2) + "\\right) = " + (k === 1 ? "" : k) + "\\ln(" + m + ")") + ".",
      { ctx: "trois-courbes", canon: (k === 1 ? "" : k) + "ln(" + m + ")", guide: [GR("Abscisse de l'intersection de " + M("f") + " et " + M("h") + " ?", r, M(r) + "."), GR("Abscisse de l'intersection de " + M("g") + " et " + M("h") + " ?", m * r, M(m * r) + "."), GR("Aire sur " + M("[0 \\,;\\, " + r + "]") + " (entre " + M("f") + " et " + M("g") + ") ?", (k * (1 - 1 / (m * m))) / 2, M(fT((k * (1 - 1 / (m * m))) / 2)) + "."), GR("Aire totale ?", v, M((k === 1 ? "" : k) + "\\ln(" + m + ")") + ".")],
        traps: [TR((k * (1 - 1 / (m * m))) / 2, "Ce n'est que la première partie : au-delà de x = " + r + ", la courbe du haut est h."), TR(2 * v, "La primitive de " + k + "/x est " + k + "ln(x) : ln(" + m * r + ") − ln(" + r + ") = ln(" + m + ")."), TR(k * Math.log(m * r), "Soustrais la valeur de la primitive à la borne " + r + ".")] }); };
  add("aireint", 1, [old("aireint", 1, ["sous-courbe"]), old("aireint", 1, ["parabole-axe"]), old("aireint", 1, ["droite-parabole"]), old("aireint", 2, ["changement-signe"])]);
  add("aireint", 2, [old("aireint", 2, ["changement-signe"]), old("aireint", 2, ["cubique-impaire"]), old("aireint", 2, ["deux-paraboles"]), old("aireint", 2, ["parabole-droite"]), old("aireint", 3, ["parametre-borne"])]);
  add("aireint", 3, [old("aireint", 3, ["racine-droite"]), old("aireint", 3, ["corde"]), troisCourbes, old("aireint", 3, ["parametre-droite"]), old("aireint", 2, ["cubique-impaire"])]);
  T15.aireint = [["Aire sous une courbe positive", ["sous-courbe", "parabole-axe"]], ["Fonction qui change de signe", ["changement-signe", "cubique-impaire"]],
    ["Aire entre deux ou trois courbes", ["droite-parabole", "deux-paraboles", "parabole-droite", "racine-droite", "corde", "trois-courbes"]], ["Aire avec un paramètre", ["parametre-borne", "parametre-droite"]]];
  C15L.aireint = ["Aire sous une courbe, entre une droite et une parabole, changement de signe", "Changement de signe, cubique, deux courbes, paramètre", "Racine et droite, corde, trois courbes (x, x/4, 4/x), paramètre"];

  /* ---------- volrev ---------- */
  const anneauRacine = () => { const a = pk([2, 3, 4, 6]), c = (a ** 3) / 6;
    return QN("Le domaine compris entre les courbes " + M("y = \\sqrt{" + a + "x}") + " et " + M("y = x") + " (pour " + M("0 \\leq x \\leq " + a) + ") tourne autour de l'axe des abscisses. Calcule le volume du solide obtenu (valeur exacte).", c * Math.PI,
      "Sur " + M("[0 \\,;\\, " + a + "]") + ", " + M("\\sqrt{" + a + "x} \\geq x") + " (elles se coupent en 0 et en " + M(a) + "). Volume " + M("= \\pi\\int_0^{" + a + "} \\left(" + a + "x - x^2\\right) dx = \\pi\\left(" + fT((a ** 3) / 2) + " - " + fT((a ** 3) / 3) + "\\right) = " + piT(c)) + ".",
      { ctx: "anneau-racine", canon: piS(c), guide: [GR("Abscisse du second point d'intersection ?", a, M(a) + "."), GR(M("\\int_0^{" + a + "} " + a + "x\\,dx") + " ?", (a ** 3) / 2, M(fT((a ** 3) / 2)) + "."), GR(M("\\int_0^{" + a + "} x^2\\,dx") + " ?", (a ** 3) / 3, M(fT((a ** 3) / 3)) + "."), GR("Volume ?", c * Math.PI, M(piT(c)) + ".")],
        traps: [TR((Math.PI * a ** 3) / 30, "On soustrait les CARRÉS \\((f^2 - g^2)\\), pas le carré de la différence \\((f - g)^2\\)."), TR((Math.PI * a ** 3) / 2, "Il faut retirer le volume engendré par \\(y = x\\) (le trou)."), TR(c, "N'oublie pas le facteur π.")] }); };
  /* E-4.1-4 : « œuf » f(x) = c·√(x²(L − x)) */
  const oeuf = () => { const [cn, cd] = pk([[1, 4], [1, 2], [1, 3]]), L = pk([3, 4, 6]), c2 = (cn * cn) / (cd * cd), v = (c2 * L ** 4) / 12; if (TRX.den(r6(v)) > 40) return null;
    const cT = "\\frac{" + cn + "}{" + cd + "}";
    return QN("En tournant autour de l'axe des abscisses, le graphe de " + M("f(x) = " + cT + "\\sqrt{x^2(" + L + " - x)}") + " entre " + M("x = 0") + " et " + M("x = " + L) + " engendre un solide en forme d'œuf. Calcule son volume (valeur exacte).", v * Math.PI,
      M("f(x)^2 = " + fT(c2) + "\\left(" + L + "x^2 - x^3\\right)") + ". Volume " + M("= \\pi \\cdot " + fT(c2) + "\\int_0^{" + L + "} \\left(" + L + "x^2 - x^3\\right) dx = \\pi \\cdot " + fT(c2) + "\\left(" + fT(L ** 4 / 3) + " - " + fT(L ** 4 / 4) + "\\right) = " + piT(v)) + ".",
      { ctx: "oeuf", canon: piS(v), guide: [GX("Développe " + M("f(x)^2") + ".", "(" + fS(c2 * L) + ")*x^2 - (" + fS(c2) + ")*x^3", M(fT(c2 * L) + "x^2 - " + fT(c2) + "x^3") + "."), GR(M("\\int_0^{" + L + "} \\left(" + L + "x^2 - x^3\\right) dx") + " ?", L ** 4 / 12, M(fT(L ** 4 / 12)) + "."), GR("Volume ?", v * Math.PI, M(piT(v)) + ".")],
        traps: [TR((Math.PI * L ** 4) / 12, "\\(f(x)^2\\) contient aussi le facteur \\(\\left(\\frac{" + cn + "}{" + cd + "}\\right)^2 = " + fS(c2) + "\\)."), TR(v, "N'oublie pas le facteur π."), TR((Math.PI * cn * L ** 4) / (12 * cd), "On élève f au carré : le coefficient devient (" + cn + "/" + cd + ")².")] }); };
  add("volrev", 1, [old("volrev", 1, ["cylindre"]), old("volrev", 1, ["cone"]), old("volrev", 1, ["paraboloide"]), old("volrev", 2, ["corolle"]), old("volrev", 3, ["parametre-cone"])]);
  add("volrev", 2, [old("volrev", 1, ["tronc-cone"]), old("volrev", 2, ["boule", "demi-boule"]), old("volrev", 2, ["trompette"]), anneauRacine, old("volrev", 3, ["parametre-borne"])]);
  add("volrev", 3, [old("volrev", 3, ["anneau"]), old("volrev", 3, ["vase"]), oeuf, old("volrev", 3, ["parametre-borne"]), anneauRacine]);
  T15.volrev = [["Cône, cylindre, tronc de cône", ["cylindre", "cone", "tronc-cone"]], ["Volume par l'intégrale π∫f(x)² dx", ["paraboloide", "corolle", "boule", "demi-boule", "trompette", "vase", "oeuf"]],
    ["Domaine entre deux courbes (solide creux)", ["anneau", "anneau-racine"]], ["Volume avec un paramètre", ["parametre-borne", "parametre-cone"]]];
  C15L.volrev = ["Cylindre, cône, paraboloïde, corolle, paramètre", "Tronc de cône, boule, trompette, solide creux, paramètre", "Solide creux, vase, œuf (√(x²(L − x))), paramètre"];

  /* ---------- intparties (MA2) ---------- */
  /* E-4.1-5 : ∫ (2x + 1)sin x dx */
  const affineSin = () => { const a = pk([2, 3, 4]), b = pk([1, 2, 3, -1]), up = pk(["pi", "pi2"]), v = up === "pi" ? a * Math.PI + 2 * b : a + b, ub = up === "pi" ? "\\pi" : "\\frac{\\pi}{2}";
    const canon = up === "pi" ? a + "π" + (b < 0 ? " - " : " + ") + Math.abs(2 * b) : String(a + b);
    return QN("Calcule " + M("\\int_0^{" + ub + "} (" + lin(a, b) + ")\\sin(x)\\,dx") + " en intégrant par parties (valeur exacte).", v,
      M("u = " + lin(a, b)) + ", " + M("v' = \\sin x") + " : " + M("u' = " + a) + ", " + M("v = -\\cos x") + ". " + M("\\int = \\left[-(" + lin(a, b) + ")\\cos x\\right]_0^{" + ub + "} + " + a + "\\int_0^{" + ub + "} \\cos x\\,dx") + (up === "pi" ? " " + M("= (" + a + "\\pi" + sg(b) + ") + " + fT(b) + " + 0") : " " + M("= (0 + " + fT(b) + ") + " + a + " \\cdot 1")) + " " + M("= " + (up === "pi" ? a + "\\pi" + sg(2 * b) : fT(a + b))) + ".",
      { ctx: "affine-sin", canon, guide: [GX("Avec " + M("v' = \\sin x") + ", que vaut " + M("v") + " ?", "-cos(x)", M("-\\cos x") + "."), GR("Crochet " + M("\\left[-(" + lin(a, b) + ")\\cos x\\right]_0^{" + ub + "}") + " ?", up === "pi" ? a * Math.PI + 2 * b : b, up === "pi" ? M(a + "\\pi" + sg(2 * b)) + "." : M(fT(b)) + "."), GR("Intégrale ?", v, M(up === "pi" ? a + "\\pi" + sg(2 * b) : fT(a + b)) + ".")],
        traps: [TR(up === "pi" ? a * Math.PI : a, "N'oublie pas la contribution du terme constant " + b + " dans le crochet."), TR(up === "pi" ? -(a * Math.PI + 2 * b) : -(a + b), "Une primitive de sin x est −cos x : attention aux signes."), TR(up === "pi" ? a * Math.PI + b : b, "Il reste à ajouter " + a + "∫cos x dx.")] }); };
  add("intparties", 1, [old("intparties", 1, ["primitive-x-exp"]), old("intparties", 1, ["x-exp"]), old("intparties", 1, ["ln-seul"]), old("intparties", 2, ["x-cos"])]);
  add("intparties", 2, [old("intparties", 2, ["x-sin"]), old("intparties", 2, ["x-exp-neg"]), old("intparties", 2, ["affine-exp"]), affineSin, old("intparties", 3, ["xn-ln"])]);
  add("intparties", 3, [old("intparties", 3, ["x2-exp"]), old("intparties", 3, ["exp-cos", "exp-sin"]), old("intparties", 3, ["xn-ln"]), affineSin]);
  T15.intparties = [["Polynôme × exponentielle", ["primitive-x-exp", "x-exp", "x-exp-neg", "affine-exp"]], ["Polynôme × sinus ou cosinus", ["x-sin", "x-cos", "affine-sin"]], ["Logarithme par parties (ln x, xⁿ ln x)", ["ln-seul", "xn-ln"]],
    ["Deux intégrations ; intégrale qui revient", ["x2-exp", "exp-cos", "exp-sin"]]];
  C15L.intparties = ["x·eˣ, ln x, x·cos x", "x·sin x, x·e^(−x), (ax + b)eˣ, (ax + b)sin x, xⁿ ln x", "x²eˣ, eˣcos x, eˣsin x, xⁿ ln x, (ax + b)sin x"];

  /* ---------- intsubst (MA2) ---------- */
  /* S4B Ex. 1a2 : ln(2x + 1)/(2x + 1) */
  const lnSurAffine = () => { const a = pk([2, 3, 4]), n = pk([1, 2, 3]), v = (n * n) / (2 * a); if (n === 1 && a === 2) return null;
    return QN("Calcule " + M("\\int_0^{\\frac{e^{" + n + "} - 1}{" + a + "}} \\frac{\\ln(" + a + "x + 1)}{" + a + "x + 1}\\,dx") + " avec la substitution " + M("u = \\ln(" + a + "x + 1)") + ".", v,
      M("u = \\ln(" + a + "x + 1)") + ", " + M("du = \\frac{" + a + "}{" + a + "x + 1}\\,dx") + " : l'intégrale devient " + M("\\frac{1}{" + a + "}\\int_0^{" + n + "} u\\,du = \\frac{1}{" + a + "} \\cdot \\frac{" + n * n + "}{2} = " + fT(v)) + " (bornes : " + M("x = 0 \\Rightarrow u = 0") + ", " + M("x = \\frac{e^{" + n + "} - 1}{" + a + "} \\Rightarrow u = " + n) + ").",
      { ctx: "ln-sur-affine", guide: [GR("Nouvelle borne supérieure (valeur de " + M("u") + ") ?", n, M(n) + "."), GR("Facteur devant " + M("\\int u\\,du") + " ?", 1 / a, M("\\frac{1}{" + a + "}") + " (car " + M("dx = \\frac{" + a + "x + 1}{" + a + "}\\,du") + ")."), GR("Intégrale ?", v, M(fT(v)) + ".")],
        traps: [TR((n * n) / 2, "Comme du = " + a + "/(" + a + "x + 1) dx, il reste un facteur 1/" + a + "."), TR(n / a, "∫u du = u²/2."), TR(((Math.exp(n) - 1) / a) ** 2 / 2 / a, "Change aussi les bornes : u va de 0 à " + n + ".")] }); };
  /* S4B Ex. 1b3 : substitution x = r·sin t */
  const r3 = (c) => { const d = TRX.den(r6(c)), n = Math.round(c * d); return (n === 1 ? "" : n) + "√3" + (d === 1 ? "" : "/" + d); };
  const sinT = () => { const r = pk([1, 2, 3, 4]), w = pk(["moitie", "entier", "racine2"]), r2 = r * r;
    const [ubT, tT, val, can] = w === "entier" ? [String(r), "\\frac{\\pi}{2}", (r2 * Math.PI) / 4, piS(r2 / 4)] : w === "moitie" ? [r === 1 ? "\\frac{1}{2}" : fT(r / 2), "\\frac{\\pi}{6}", r2 * (Math.PI / 12 + Math.sqrt(3) / 8), piS(r2 / 12) + " + " + r3(r2 / 8)] : [r === 1 ? "\\frac{\\sqrt{2}}{2}" : r === 2 ? "\\sqrt{2}" : "\\frac{" + r + "\\sqrt{2}}{2}", "\\frac{\\pi}{4}", r2 * (Math.PI / 8 + 0.25), piS(r2 / 8) + " + " + fS(r2 / 4)];
    return QN("Calcule " + M("\\int_0^{" + ubT + "} \\sqrt{" + r2 + " - x^2}\\,dx") + " avec le changement de variable " + M("x = " + (r === 1 ? "" : r) + "\\sin t") + " (valeur exacte).", val,
      M("dx = " + (r === 1 ? "" : r) + "\\cos t\\,dt") + ", " + M("\\sqrt{" + r2 + " - x^2} = " + (r === 1 ? "" : r) + "\\cos t") + " ; " + M("t") + " va de 0 à " + M(tT) + ". L'intégrale devient " + M((r2 === 1 ? "" : r2) + "\\int_0^{" + tT + "} \\cos^2 t\\,dt = \\frac{" + r2 + "}{2}\\left[t + \\frac{\\sin 2t}{2}\\right]_0^{" + tT + "}") + ", soit " + M(can.replace(/π/g, "\\pi").replace(/√3/g, "\\sqrt{3}")) + ".",
      { ctx: "sin-t", canon: can, guide: [GR("Nouvelle borne supérieure " + M("t") + " (en radians) ?", w === "entier" ? Math.PI / 2 : w === "moitie" ? Math.PI / 6 : Math.PI / 4, M(tT) + "."), GR("Après substitution, l'intégrale s'écrit " + M("c\\int \\cos^2 t\\,dt") + ". Que vaut " + M("c") + " ?", r2, M(r2) + "."), GR("Intégrale ?", val, M(can.replace(/π/g, "\\pi").replace(/√3/g, "\\sqrt{3}")) + ".")],
        traps: [TR(w === "entier" ? r2 * Math.PI / 2 : w === "moitie" ? r2 * Math.PI / 6 : r2 * Math.PI / 4, "cos²t vaut (1 + cos 2t)/2 : il faut diviser par 2 et garder le terme en sin 2t."), TR(val / r, "Comme dx = " + r + " cos t dt, le facteur est " + r2 + ", pas " + r + "."), TR(w === "entier" ? r : w === "moitie" ? r / 2 : r * Math.SQRT2 / 2, "Change aussi les bornes (en t), puis intègre cos²t.")] }); };
  add("intsubst", 1, [old("intsubst", 1, ["affine-puissance"]), old("intsubst", 1, ["racine-affine"]), old("intsubst", 1, ["u-prime-puissance"]), old("intsubst", 2, ["trigo"])]);
  add("intsubst", 2, [old("intsubst", 2, ["x-sur-quadratique"]), old("intsubst", 2, ["un-sur-xlnx"]), old("intsubst", 2, ["trigo"]), lnSurAffine, old("intsubst", 1, ["racine-affine"])]);
  add("intsubst", 3, [old("intsubst", 3, ["x-sur-racine", "x-racine"]), old("intsubst", 3, ["exp-sur-exp"]), sinT, lnSurAffine]);
  T15.intsubst = [["Substitution affine u = ax + b", ["affine-puissance", "racine-affine"]], ["u = g(x) avec g'(x) dx (puissances, quotients, eˣ)", ["u-prime-puissance", "x-sur-quadratique", "x-sur-racine", "x-racine", "exp-sur-exp"]],
    ["u = sin x, u = ln x", ["trigo", "un-sur-xlnx", "ln-sur-affine"]], ["Substitution trigonométrique x = r sin t", ["sin-t"]]];
  C15L.intsubst = ["u = ax + b, u = x² + c, u = sin x", "x ÷ (x² + c), 1 ÷ (x ln x), ln(ax + 1) ÷ (ax + 1)", "x ÷ √(x² + c), eˣ ÷ (eˣ + c), x = r sin t, ln(ax + 1) ÷ (ax + 1)"];

  Object.assign(C34C15, { puissNeg, affineNeg, trigExp, lnAffine, sinPuiss, nombreC, troisCourbes, anneauRacine, oeuf, affineSin, lnSurAffine, r3, sinT });
  __reg(Object.keys(L15).filter((k) => !__L0.has(k)), Object.keys(T15).filter((k) => !__T0.has(k)));
})();
// @chapitre croissance eqdiff etudelnexp lnexp — Chapitre 2. Logarithme et exponentielle (4.AN.06–09 ; E-4.2-
(function () {
  if (typeof C34C15 === "undefined") return;
  const { r6, fT, fS, QN, QR, QX, QSet, QP, GR, GX, GSet, GP, TX, pk, ri, nz, TR, TSt, TP, sg, nb2, piS, piT, P2, lin, Cb, mX, mul, det, choose, L15, T15, C15L, prof15, C15, add, pool, old, sok, ren, puissNeg, affineNeg, trigExp, lnAffine, sinPuiss, nombreC, troisCourbes, anneauRacine, oeuf, affineSin, lnSurAffine, r3, sinT, __reg } = C34C15;
  const __L0 = new Set(Object.keys(L15)), __T0 = new Set(Object.keys(T15));
  /* =================== Chapitre 2. Logarithme et exponentielle (4.AN.06–09 ; E-4.2-1 à E-4.2-4) =================== */
  /* ---------- lnexp ---------- */
  const lnQuotient = () => { for (let t = 0; t < 40; t++) { const k = pk([2, 3, 4, 5]), b = ri(1, 6), x = b + ri(1, 6), a = (k * (x - b)) - x; if (a <= 0 || a === b) continue;
      return QN("Résous " + M("\\ln(x + " + a + ") - \\ln(x - " + b + ") = \\ln(" + k + ")") + ".", x,
        "Domaine : " + M("x > " + b) + ". " + M("\\ln\\frac{x + " + a + "}{x - " + b + "} = \\ln " + k) + " donne " + M("x + " + a + " = " + k + "(x - " + b + ")") + ", d'où " + M((k - 1) + "x = " + (a + k * b)) + " et " + M("x = " + x) + " (qui vérifie " + M("x > " + b) + ").",
        { ctx: "ln-quotient", guide: [GR("Le domaine impose " + M("x > c") + ". Que vaut " + M("c") + " ?", b, M(b) + "."), GR("Après " + M("\\ln A - \\ln B = \\ln\\frac{A}{B}") + " : " + M("x + " + a + " = " + k + "(x - " + b + ")") + ". " + M("x") + " ?", x, M(x) + ".")],
          traps: [TR((a - k * b) / (k - 1), "Développe \\(" + k + "(x - " + b + ") = " + k + "x - " + k * b + "\\)."), TR(a + b + k, "\\(\\ln A - \\ln B = \\ln\\left(\\frac{A}{B}\\right)\\), pas \\(\\ln(A - B)\\)."), TR((k * b + a) / (k + 1), "Regroupe les x : x − " + k + "x… attention au signe.")] }); } return null; };
  add("lnexp", 1, [old("lnexp", 1, ["exp-simple", "exp-affine"]), ren(old("lnexp", 1, ["ln-affine"]), "ln-equation"), old("lnexp", 1, ["derivee-ln", "derivee-exp"]), old("lnexp", 1, ["ln-puissance"]), old("lnexp", 1, ["integrale-inverse", "integrale-exp"])]);
  add("lnexp", 2, [old("lnexp", 2, ["ln-somme"]), old("lnexp", 2, ["exp-quadratique"]), old("lnexp", 2, ["produit-ln", "produit-exp", "produit-x2ln"]), old("lnexp", 2, ["ln-compose", "exp-compose", "ln-affine"]), old("lnexp", 3, ["u-prime-sur-u"])]);
  add("lnexp", 3, [old("lnexp", 3, ["minimum-ln", "maximum-exp"]), old("lnexp", 3, ["tangente-ln", "tangente-exp"]), old("lnexp", 3, ["ln-sur-x", "u-prime-exp"]), lnQuotient, old("lnexp", 2, ["exp-quadratique"])]);
  T15.lnexp = [["Résoudre une équation (ln, exp)", ["exp-simple", "exp-affine", "ln-equation", "ln-somme", "exp-quadratique", "ln-quotient"]], ["Dériver (ln, exp, produits, composées)", ["derivee-ln", "derivee-exp", "ln-puissance", "produit-ln", "produit-exp", "produit-x2ln", "ln-compose", "exp-compose", "ln-affine"]],
    ["Intégrer (1/x, eˣ, u'/u, u'·eᵘ)", ["integrale-inverse", "integrale-exp", "u-prime-sur-u", "ln-sur-x", "u-prime-exp"]], ["Tangente, extremum", ["minimum-ln", "maximum-exp", "tangente-ln", "tangente-exp"]]];
  C15L.lnexp = ["Équations eˣ = a et ln(ax + b) = c, dérivées simples, intégrales de 1/x et eˣ", "ln(A) + ln(B), e²ˣ − … = 0, produits et composées, u'/u", "Extremum, tangente, ln x ÷ x, x·e^(x²), ln(x + a) − ln(x − b)"];

  /* ---------- croissance ---------- */
  /* E-4.2-4 : modèle à partir de deux mesures (aucune au temps 0) */
  const deuxMesures = () => { const [who, unit] = pk([["Une culture compte", "heures"], ["Un étang compte", "semaines"], ["Une colonie de fourmis compte", "mois"]]), t1 = pk([2, 3, 4]), dt = pk([2, 3, 4, 5]), ratio = pk([2, 3, 1.5]), A = pk([600, 900, 1200, 1500, 2400]);
    const B = A * ratio, k = Math.log(ratio) / dt, N0 = A * Math.exp(-k * t1); if (!Number.isInteger(B)) return null;
    const objet = who.startsWith("Une culture") ? "bactéries" : who.startsWith("Un étang") ? "nénuphars" : "fourmis";
    return QR(who + " " + M(fT(A)) + " " + objet + " après " + M(t1) + " " + unit + " et " + M(fT(B)) + " après " + M(t1 + dt) + " " + unit + ". Avec le modèle " + M("N(t) = N_0\\,e^{kt}") + ", combien y en avait-il au départ (arrondi à l'unité) ?", N0, 1,
      M("\\frac{N(" + (t1 + dt) + ")}{N(" + t1 + ")} = e^{" + dt + "k} = " + nb2(ratio)) + ", donc " + M("k = \\frac{\\ln(" + nb2(ratio) + ")}{" + dt + "} \\approx " + nb2(+k.toFixed(4))) + ". Puis " + M("N_0 = " + A + "\\,e^{-" + t1 + "k} \\approx " + Math.round(N0)) + ".",
      { ctx: "deux-mesures", guide: [GR("Que vaut " + M("e^{" + dt + "k}") + " (quotient des deux mesures) ?", ratio, M(nb2(ratio)) + "."), GR(M("k") + " (au dix-millième) ?", k, M(nb2(+k.toFixed(4))) + ".", 0.0001), GR(M("N_0") + " (à l'unité) ?", N0, M(Math.round(N0)) + ".", 1)],
        traps: [TR(A, "C'est la valeur à \\(t = " + t1 + "\\), pas au départ."), A - ((B - A) / dt) * t1 > 0 ? TR(A - ((B - A) / dt) * t1, "La croissance est exponentielle, pas linéaire.") : null, TR(A * Math.exp(k * t1), "On remonte le temps : \\(N_0 = N(" + t1 + ")·e^{−" + t1 + "k}\\).")] }); };
  add("croissance", 1, [old("croissance", 1, ["demi-vie-*"]), old("croissance", 1, ["doublement", "taux-doublement"]), old("croissance", 1, ["vitesse-*"]), old("croissance", 3, ["limitee-valeur-*", "refroidissement-temperature"])]);
  add("croissance", 2, [old("croissance", 2, ["seuil"]), old("croissance", 2, ["carbone14", "medicament-temps"]), old("croissance", 2, ["taux-bactéries", "taux-levures", "taux-abonnés"]), old("croissance", 3, ["refroidissement-temps", "limitee-ventes", "limitee-rumeur", "limitee-mots"])]);
  add("croissance", 3, [old("croissance", 3, ["doublement-annuel"]), old("croissance", 3, ["taux-continu"]), old("croissance", 3, ["limitee-ventes", "limitee-rumeur", "limitee-mots", "refroidissement-temps"]), deuxMesures]);
  T15.croissance = [["Demi-vie, temps de doublement", ["demi-vie-*", "doublement", "taux-doublement", "carbone14", "medicament-temps", "doublement-annuel"]], ["Modèle N₀·e^(kt) : vitesse, k, seuil, deux mesures", ["vitesse-*", "seuil", "taux-bactéries", "taux-levures", "taux-abonnés", "taux-continu", "deux-mesures"]],
    ["Croissance limitée, refroidissement", ["limitee-*", "refroidissement-*"]]];
  C15L.croissance = ["Demi-vie, doublement, vitesse N'(t), croissance limitée", "Seuil, carbone 14, k à partir de deux valeurs, refroidissement", "Doublement annuel, taux continu, croissance limitée, modèle à partir de deux mesures"];

  /* ---------- etudelnexp ---------- */
  /* E-4.2-1 : f(x) = (1 − x)²/eˣ ; S4B Ex. 5 : (2 − x²)/eˣ */
  const polyExp = () => { if (R.rand() < 0.5) { const a = pk([-2, -1, 1, 2, 3]), num = "(" + (a < 0 ? "x + " + -a : a + " - x") + ")^2";
      return QSet("Soit " + M("f(x) = \\frac{" + num + "}{e^{x}}") + ". En quelles abscisses " + M("f") + " a-t-elle un extremum ? Sépare les réponses par « ; ».", [a, a + 2],
        M("f(x) = (x" + sg(-a) + ")^2 e^{-x}") + " ; " + M("f'(x) = e^{-x}\\left[2(x" + sg(-a) + ") - (x" + sg(-a) + ")^2\\right] = (x" + sg(-a) + ")(" + fT(a + 2) + " - x)e^{-x}") + ". " + M("f'") + " s'annule et change de signe en " + M("x = " + a) + " (minimum) et " + M("x = " + (a + 2)) + " (maximum).",
        { ctx: "extremums-poly-exp", guide: [GX("Dérivée de " + M("e^{-x}") + " ?", "-exp(-x)", M("-e^{-x}") + "."), GSet("Zéros de " + M("f'") + " ?", [a, a + 2], M(a) + " et " + M(a + 2) + ".")],
          traps: [TSt([a], "f' a deux zéros : le facteur (" + fT(a + 2) + " − x) compte aussi."), TSt([a, a - 2], "(x − a)² e^(−x) : f' = (x − a)(2 − (x − a))e^(−x).")] }); }
    const b = pk([3, 8, 15]), s = Math.sqrt(1 + b);
    return QSet("Soit " + M("f(x) = \\frac{" + b + " - x^2}{e^{x}}") + ". En quelles abscisses " + M("f") + " a-t-elle un extremum ? Sépare les réponses par « ; ».", [1 - s, 1 + s],
      M("f'(x) = \\frac{-2x \\cdot e^{x} - (" + b + " - x^2)e^{x}}{e^{2x}} = \\frac{x^2 - 2x - " + b + "}{e^{x}}") + ". " + M("x^2 - 2x - " + b + " = 0") + " donne " + M("x = " + (1 - s)) + " ou " + M("x = " + (1 + s)) + " ; le signe de " + M("f'") + " change en chacun.",
      { ctx: "extremums-poly-exp", guide: [GX("Numérateur de " + M("f'(x)") + " (le dénominateur est " + M("e^{x}") + ") ?", "x^2 - 2x - " + b, M("x^2 - 2x - " + b) + "."), GSet("Ses zéros ?", [1 - s, 1 + s], M(1 - s) + " et " + M(1 + s) + ".")],
        traps: [TSt([1 + s], "f' change de signe deux fois : deux extremums."), TSt([-1 - s, -1 + s], "f'(x) = (x² − 2x − " + b + ")/eˣ : attention au signe de −2x.")] }); };
  /* E-4.2-2 : f(x) = a·x·e^(−bx²) */
  const gaussMax = () => { const [bT, b] = pk([["2x^2", 2], ["\\frac{x^2}{2}", 0.5], ["\\frac{x^2}{8}", 0.125], ["8x^2", 8], ["\\frac{x^2}{18}", 1 / 18]]), a = pk([2, 3, 4, 5]), x = 1 / Math.sqrt(2 * b);
    return QN("Soit " + M("f(x) = " + a + "x\\,e^{-" + bT + "}") + ". En quelle abscisse " + M("f") + " atteint-elle son maximum ?", x,
      M("f'(x) = " + a + "e^{-" + bT + "} + " + a + "x \\cdot \\left(-" + fT(2 * b) + "x\\right)e^{-" + bT + "} = " + a + "e^{-" + bT + "}\\left(1 - " + fT(2 * b) + "x^2\\right)") + ". " + M("f' = 0") + " pour " + M("x^2 = " + fT(1 / (2 * b))) + " ; " + M("f'") + " passe de + à − en " + M("x = " + fT(x)) + " : c'est le maximum.",
      { ctx: "gauss-max", guide: [GR("On écrit " + M("f'(x) = " + a + "e^{-" + bT + "}(1 - kx^2)") + ". Que vaut " + M("k") + " ?", 2 * b, M(fT(2 * b)) + "."), GR("Valeur de " + M("x^2") + " qui annule " + M("f'") + " ?", 1 / (2 * b), M(fT(1 / (2 * b))) + "."), GR("Abscisse du maximum ?", x, M(fT(x)) + ".")],
        traps: [TR(-x, "En x = −" + fS(x) + ", f est minimale (f est impaire)."), TR(1 / (2 * b), "C'est x² ; prends la racine carrée."), TR(1 / b, "Dérivée : \\((e^{-bx^2})' = -2bx \\cdot e^{-bx^2}\\).")] }); };
  /* E-4.2-3 / S4A Ex. 8d : F est-elle une primitive de f ? */
  const verifPrim = () => { const n = pk([2, 3, 4]), juste = R.rand() < 0.5, q = juste ? n : pk([n + 1, n - 1 || 2].filter((x) => x !== n)), dn = juste ? n + 1 : pk([n + 1, 2 * n]), fq = q === 1 ? "" : q;
    const fT2 = "\\frac{1 - " + fq + "\\ln(x)}{x^{" + dn + "}}", Fd = "\\frac{1 - " + (n === 1 ? "" : n) + "\\ln(x)}{x^{" + (n + 1) + "}}", ok = juste && dn === n + 1;
    const opts = ok ? [["Vrai : " + M("F'(x) = f(x)"), true], ["Faux : " + M("F'(x) = \\frac{1 - " + n + "\\ln(x)}{x^{" + 2 * n + "}}"), false, "Simplifie le quotient : " + M("x^{" + n + "} \\cdot \\ldots \\div x^{" + 2 * n + "} = \\ldots \\div x^{" + (n + 1) + "}") + "."], ["Faux : " + M("F'(x) = \\frac{1}{" + n + "x^{" + n + "}}"), false, "On dérive un quotient : (u/v)' = (u'v − uv')/v²."]]
      : [["Vrai : " + M("F'(x) = f(x)"), false, "Calcule F'(x) avec la règle du quotient et compare."], ["Faux : " + M("F'(x) = " + Fd), true], ["Faux : " + M("F'(x) = \\frac{1}{" + n + "x^{" + n + "}}"), false, "On dérive un quotient : (u/v)' = (u'v − uv')/v²."]];
    return choose("Vrai ou faux ? « La fonction " + M("F(x) = \\frac{\\ln(x)}{x^{" + n + "}}") + " est une primitive de " + M("f(x) = " + fT2) + " (pour " + M("x > 0") + "). »", opts,
      M("F'(x) = \\frac{\\frac{1}{x} \\cdot x^{" + n + "} - \\ln(x) \\cdot " + n + "x^{" + (n - 1) + "}}{x^{" + 2 * n + "}} = " + Fd) + (ok ? " = f(x)" : " ≠ f(x)") + ".", { ctx: "verif-primitive", guide: [GX("Calcule " + M("F'(x)") + ".", "(1 - " + n + "ln(x))/x^" + (n + 1), M(Fd) + ".")] }); };
  add("etudelnexp", 1, [old("etudelnexp", 1, ["domaine-ln"]), old("etudelnexp", 1, ["zero-ln"]), old("etudelnexp", 1, ["lim-ln-x", "lim-exp-puissance"]), old("etudelnexp", 2, ["min-affine-exp"])]);
  add("etudelnexp", 2, [old("etudelnexp", 2, ["max-ln-sur-x"]), old("etudelnexp", 2, ["min-xlnx"]), polyExp, old("etudelnexp", 3, ["zero-ln-quadratique"]), old("etudelnexp", 1, ["lim-exp-puissance"]), verifPrim]);
  add("etudelnexp", 3, [old("etudelnexp", 3, ["zero-ln-quadratique"]), old("etudelnexp", 3, ["min-exp-param"]), old("etudelnexp", 3, ["min-xn-ln"]), polyExp, gaussMax, verifPrim]);
  T15.etudelnexp = [["Domaine, zéros", ["domaine-ln", "zero-ln", "zero-ln-quadratique"]], ["Limites (croissances comparées)", ["lim-ln-x", "lim-exp-puissance"]],
    ["Dérivée et extremums", ["min-affine-exp", "max-ln-sur-x", "min-xlnx", "min-exp-param", "min-xn-ln", "extremums-poly-exp", "gauss-max"]], ["Vrai ou faux justifié (primitive)", ["verif-primitive"]]];
  C15L.etudelnexp = ["Domaine de ln, zéro, croissances comparées, minimum de (x + b)eˣ", "Extremum de ln(kx) ÷ x, x ln x, (a − x)² ÷ eˣ ; (ln x)² ; vrai ou faux", "(ln x)², minimum avec paramètre, xⁿ ln x, (a − x)² ÷ eˣ, x·e^(−bx²), vrai ou faux"];

  /* ---------- eqdiff (MA2) ---------- */
  /* S4B Ex. 7a : xy' − 3y = 2x⁴ − 3x², y(−1) = 10 */
  const xyPrime = () => { const n = pk([2, 3]), al = pk([1, 2, 3, -1]), be = pk([1, 2, 3, -2]), x0 = pk([-1, 1, 2]), C = nz(-5, 5); const y0 = C * x0 ** n + al * x0 ** (n + 1) + be * x0 ** (n - 1);
    const rhs = (al === 1 ? "" : al === -1 ? "-" : al) + "x^{" + (n + 1) + "}" + (be < 0 ? " + " + (be === -1 ? "" : -be) : " - " + (be === 1 ? "" : be)) + (n - 1 === 1 ? "x" : "x^{" + (n - 1) + "}");
    const yp = (al === 1 ? "" : al === -1 ? "-" : al) + "x^{" + (n + 1) + "}" + (be < 0 ? " - " + (be === -1 ? "" : -be) : " + " + (be === 1 ? "" : be)) + (n - 1 === 1 ? "x" : "x^{" + (n - 1) + "}");
    return QN("On résout " + M("xy' - " + n + "y = " + rhs) + " avec " + M("y(" + x0 + ") = " + y0) + ". Les solutions s'écrivent " + M("y(x) = Cx^{" + n + "} + " + "\\alpha x^{" + (n + 1) + "} + \\beta " + (n === 2 ? "x" : "x^{" + (n - 1) + "}")) + ". Que vaut la constante " + M("C") + " ?", C,
      "Homogène : " + M("xy' = " + n + "y") + " donne " + M("y = Cx^{" + n + "}") + ". Particulière : avec " + M("y = \\alpha x^{" + (n + 1) + "} + \\beta " + (n === 2 ? "x" : "x^{" + (n - 1) + "}")) + ", " + M("xy' - " + n + "y = \\alpha x^{" + (n + 1) + "} - \\beta " + (n === 2 ? "x" : "x^{" + (n - 1) + "}")) + ", d'où " + M("\\alpha = " + al) + ", " + M("\\beta = " + be) + ". Condition : " + M(C === 0 ? "" : "C \\cdot (" + x0 + ")^{" + n + "} + " + fT(al * x0 ** (n + 1) + be * x0 ** (n - 1)) + " = " + y0) + ", donc " + M("C = " + C) + ". Solution : " + M("y = " + C + "x^{" + n + "} + " + yp) + ".",
      { ctx: "x-y-prime", guide: [GR(M("\\alpha") + " (coefficient de " + M("x^{" + (n + 1) + "}") + " de la solution particulière) ?", al, M("\\alpha (" + (n + 1) + " - " + n + ") = " + al) + "."), GR(M("\\beta") + " ?", be, M("\\beta (" + (n - 1) + " - " + n + ") = -\\beta") + " doit valoir " + M(-be) + "."), GR(M("C") + " ?", C, M(C) + ".")],
        traps: [TR(y0, "C n'est pas y(" + x0 + ") : il faut retirer la solution particulière."), TR((y0 - al * x0 ** (n + 1) + be * x0 ** (n - 1)) / x0 ** n, "Attention au signe de β : −βxⁿ⁻¹ dans le second membre donne +βxⁿ⁻¹ dans y."), x0 < 0 ? TR(-C, "(" + x0 + ")^" + n + " : attention au signe.") : null] }); };
  add("eqdiff", 1, [old("eqdiff", 1, ["y-egal-ky"]), old("eqdiff", 1, ["verifier"]), old("eqdiff", 1, ["trouver-k"]), old("eqdiff", 2, ["ay-plus-b"])]);
  add("eqdiff", 2, [old("eqdiff", 2, ["equilibre"]), old("eqdiff", 2, ["separable-xy"]), old("eqdiff", 2, ["ay-plus-b", "ay-plus-f-donnee"]), old("eqdiff", 3, ["refroidissement"])]);
  add("eqdiff", 3, [old("eqdiff", 3, ["separable-y2"]), old("eqdiff", 3, ["ay-plus-f-affine", "ay-plus-f-exp"]), old("eqdiff", 3, ["chute", "refroidissement"]), xyPrime]);
  T15.eqdiff = [["y' = ky ; trouver k", ["y-egal-ky", "trouver-k"]], ["Vérifier une solution", ["verifier"]], ["y' = ay + f(x) ; équilibre ; solution particulière", ["ay-plus-b", "equilibre", "ay-plus-f-donnee", "ay-plus-f-affine", "ay-plus-f-exp", "x-y-prime"]],
    ["Variables séparables", ["separable-xy", "separable-y2"]], ["Modèles (refroidissement, chute)", ["refroidissement", "chute"]]];
  C15L.eqdiff = ["y' = ky, vérifier, trouver k, y' = ay + b", "Équilibre, y' = kxy, solution particulière donnée, refroidissement", "y' = −y², solution particulière à chercher, xy' − ny = …, chute"];

  Object.assign(C34C15, { lnQuotient, deuxMesures, polyExp, gaussMax, verifPrim, xyPrime });
  __reg(Object.keys(L15).filter((k) => !__L0.has(k)), Object.keys(T15).filter((k) => !__T0.has(k)));
})();
// @chapitre appllin bases matrices syslin translin — Chapitre 3. Algèbre linéaire (4.GV.01–03 ; E-4.3-1 à E-4.3-4
(function () {
  if (typeof C34C15 === "undefined") return;
  const { r6, fT, fS, QN, QR, QX, QSet, QP, GR, GX, GSet, GP, TX, pk, ri, nz, TR, TSt, TP, sg, nb2, piS, piT, P2, lin, Cb, mX, mul, det, choose, L15, T15, C15L, prof15, C15, add, pool, old, sok, ren, puissNeg, affineNeg, trigExp, lnAffine, sinPuiss, nombreC, troisCourbes, anneauRacine, oeuf, affineSin, lnSurAffine, r3, sinT, lnQuotient, deuxMesures, polyExp, gaussMax, verifPrim, xyPrime, __reg } = C34C15;
  const __L0 = new Set(Object.keys(L15)), __T0 = new Set(Object.keys(T15));
  /* =================== Chapitre 3. Algèbre linéaire (4.GV.01–03 ; E-4.3-1 à E-4.3-4) =================== */
  /* ---------- matrices ---------- */
  /* E-4.3-1 : X tel que A·X = B */
  const eqMat = () => { for (let t = 0; t < 40; t++) { const A = [[nz(-3, 3), nz(-3, 3)], [nz(-3, 3), nz(-3, 3)]], d = det(A); if (Math.abs(d) !== 1 && Math.abs(d) !== 2) continue;
      const X = [[nz(-4, 4), ri(-4, 4)], [ri(-4, 4), nz(-4, 4)]], B = mul(A, X), inv = [[A[1][1] / d, -A[0][1] / d], [-A[1][0] / d, A[0][0] / d]], wrong = mul(B, inv);
      if (wrong[0][0] === X[0][0] && wrong[0][1] === X[0][1]) continue;
      return QP("Avec " + M("A = " + mX(A)) + " et " + M("B = " + mX(B)) + ", trouve la matrice " + M("X") + " telle que " + M("A \\cdot X = B") + ". Donne sa première ligne, « a ; b ».", X[0],
        M("\\det A = " + d) + " : " + M("A^{-1} = " + mX(inv)) + ". On multiplie à GAUCHE par " + M("A^{-1}") + " : " + M("X = A^{-1}B = " + mX(X)) + ".",
        { ctx: "equation-matricielle", guide: [GR(M("\\det A") + " ?", d, M(d) + "."), GP("Première ligne de " + M("A^{-1}") + " ?", inv[0], M("(" + fT(inv[0][0]) + " \\,;\\, " + fT(inv[0][1]) + ")") + "."), GP("Première ligne de " + M("X = A^{-1}B") + " ?", X[0], M("(" + X[0][0] + " \\,;\\, " + X[0][1] + ")") + ".")],
          traps: [TP(wrong[0], "Le produit n'est pas commutatif : \\(X = A^{-1}B\\) \\((A^{-1}\\) à gauche), pas \\(BA^{-1}\\)."), TP(mul(A, B)[0], "On multiplie par l'INVERSE de A."), TP([B[0][0] / A[0][0], B[0][1] / A[0][1]], "On ne divise pas une matrice terme à terme.")] }); } return null; };
  /* E-4.3-3 : cisaillement, puissances */
  const cisaillement = () => { const a = pk([1, 1, 2, -1]), k = nz(-4, 4), n = pk([3, 4, 5]); if (a === 2 && n === 5) return null; const v = n * a ** (n - 1) * k;
    return QN("Soit " + M("A = " + mX([[a, k], [0, a]])) + ". Calcule " + M("A^{" + n + "}") + " et donne son coefficient en haut à droite.", v,
      M("A^2 = " + mX([[a * a, 2 * a * k], [0, a * a]])) + ", " + M("A^3 = " + mX([[a ** 3, 3 * a * a * k], [0, a ** 3]])) + "… Par récurrence, " + M("A^{n} = " + "\\begin{pmatrix} a^{n} & n\\,a^{n-1}k \\\\ 0 & a^{n} \\end{pmatrix}") + " : ici " + M(n + " \\cdot " + par0(a ** (n - 1)) + " \\cdot " + par0(k) + " = " + v) + ".",
      { ctx: "puissance-cisaillement", guide: [GR("Coefficient en haut à droite de " + M("A^2") + " ?", 2 * a * k, M(2 * a * k) + "."), GR("Coefficient en haut à droite de " + M("A^3") + " ?", 3 * a * a * k, M(3 * a * a * k) + "."), GR("Et pour " + M("A^{" + n + "}") + " ?", v, M(v) + ".")],
        traps: [TR(k ** n, "On ne met pas chaque coefficient à la puissance : calcule A², A³…"), TR(n * k, a === 1 ? "" : "Le coefficient diagonal " + a + " intervient aussi : \\(n·a^{n−1}·k\\)."), TR(a ** n * k, "Calcule A² puis A³ : le coefficient en haut à droite vaut \\(n·a^{n−1}·k\\).")].filter((x) => x.m) }); };
  const par0 = (v) => (v < 0 ? "(" + v + ")" : String(v));
  add("matrices", 1, [old("matrices", 1, ["matrice-vecteur"]), old("matrices", 1, ["combinaison"]), old("matrices", 1, ["determinant"]), old("matrices", 2, ["produit"]), old("matrices", 2, ["non-inversible"])]);
  add("matrices", 2, [old("matrices", 2, ["inverse"]), old("matrices", 2, ["non-inversible"]), old("matrices", 3, ["carre"]), old("matrices", 3, ["det-produit"]), cisaillement]);
  add("matrices", 3, [old("matrices", 3, ["det-multiple", "det-inverse"]), old("matrices", 3, ["cramer"]), eqMat, cisaillement]);
  T15.matrices = [["Opérations (combinaison, produit, puissances, matrice × vecteur)", ["matrice-vecteur", "combinaison", "produit", "carre", "puissance-cisaillement"]], ["Déterminant et ses propriétés", ["determinant", "det-produit", "det-multiple", "det-inverse"]],
    ["Inverse ; équation A·X = B", ["inverse", "non-inversible", "equation-matricielle"]], ["Système par Cramer", ["cramer"]]];
  C15L.matrices = ["Matrice × vecteur, combinaison, déterminant, produit, inversibilité", "Inverse, inversibilité, A², det(AB), puissances d'un cisaillement", "det(kA), det(A⁻¹), Cramer, A·X = B, puissances d'un cisaillement"];

  /* ---------- translin ---------- */
  /* E-4.3-2 : projection orthogonale sur une droite */
  const projDroite = () => { for (let t = 0; t < 60; t++) { const m = pk([1, 2, 3, -1, -2]), x = nz(-8, 8), y = nz(-8, 8), s = x + m * y, D = 1 + m * m; if (s % D !== 0 || s === 0) continue; const u = s / D, img = [u, m * u]; if (img[0] === x && img[1] === y) continue;
      const dT = "y = " + (m === 1 ? "" : m === -1 ? "-" : m) + "x";
      return QP("La projection orthogonale sur la droite " + M(dT) + " a pour matrice " + M("\\frac{1}{" + D + "}" + mX([[1, m], [m, m * m]])) + ". Donne l'image du point " + M("P(" + x + " \\,;\\, " + y + ")") + ". Réponds « x ; y ».", img,
        M("\\frac{1}{" + D + "}\\begin{pmatrix} " + x + sg(m * y) + " \\\\ " + (m * x) + sg(m * m * y) + " \\end{pmatrix} = \\frac{1}{" + D + "}\\begin{pmatrix} " + s + " \\\\ " + m * s + " \\end{pmatrix} = \\begin{pmatrix} " + u + " \\\\ " + m * u + " \\end{pmatrix}") + ". Vérification : le point est sur " + M(dT) + ".",
        { ctx: "projection-droite", guide: [GR("Première composante avant division par " + M(D) + " ?", s, M(s) + "."), GP("Image ?", img, M("(" + u + " \\,;\\, " + m * u + ")") + ".")],
          traps: [TP([s, m * s], "N'oublie pas le facteur 1/" + D + "."), TP([2 * u - x, 2 * m * u - y], "C'est l'image par la symétrie d'axe " + dT + " ; on demande la projection.")] }); } return null; };
  add("translin", 1, [old("translin", 1, ["image-point"]), old("translin", 1, ["symdiag", "homothetie"]), old("translin", 1, ["rot90", "rot-90"]), old("translin", 1, ["aire-image"])]);
  add("translin", 2, [old("translin", 2, ["antecedent"]), old("translin", 2, ["colonnes"]), old("translin", 2, ["composition"]), old("translin", 3, ["rotation-angle"]), projDroite]);
  add("translin", 3, [old("translin", 3, ["aire-composee"]), old("translin", 3, ["aire-parametre"]), old("translin", 3, ["rotation-angle"]), projDroite, old("translin", 2, ["antecedent"])]);
  T15.translin = [["Matrices des transformations usuelles (rotations, symétries, projections)", ["symdiag", "homothetie", "rot90", "rot-90", "rotation-angle", "projection-droite"]], ["Image, antécédent, matrice par les images", ["image-point", "antecedent", "colonnes"]],
    ["Composition de transformations", ["composition", "aire-composee"]], ["Déterminant et aires", ["aire-image", "aire-parametre"]]];
  C15L.translin = ["Image d'un point, symétrie, homothétie, rotation d'un quart de tour, aire image", "Antécédent, matrice par les images, composition, rotation d'angle quelconque, projection", "Aire après composition, paramètre, rotation, projection sur une droite, antécédent"];

  /* ---------- appllin ---------- */
  add("appllin", 1, [old("appllin", 1, ["noyau"]), old("appllin", 1, ["det-nul"]), old("appllin", 1, ["composantes-vers-canonique"]), old("appllin", 2, ["image"])]);
  add("appllin", 2, [old("appllin", 2, ["image"]), old("appllin", 2, ["image-appartient"]), old("appllin", 2, ["composantes"]), old("appllin", 3, ["parametre-noyau"])]);
  add("appllin", 3, [old("appllin", 3, ["image-par-base"]), old("appllin", 3, ["parametre-noyau"]), old("appllin", 3, ["changement-base"]), old("appllin", 2, ["image-appartient"])]);
  T15.appllin = [["Noyau ; matrice non inversible", ["noyau", "det-nul", "parametre-noyau"]], ["Image d'une application linéaire", ["image", "image-appartient"]], ["Composantes dans une base ; image par une base", ["composantes-vers-canonique", "composantes", "changement-base", "image-par-base"]]];
  C15L.appllin = ["Noyau, paramètre pour un noyau non nul, composantes, image", "Image, appartenance à l'image, composantes, paramètre et noyau", "Image par une base, paramètre et noyau, changement de base, appartenance"];

  /* ---------- syslin ---------- */
  add("syslin", 1, [old("syslin", 1, ["det-systeme"]), old("syslin", 1, ["determinant-Dx", "determinant-Dy"]), old("syslin", 1, ["cramer-x", "cramer-y"]), old("syslin", 2, ["parametre-m"])]);
  add("syslin", 2, [old("syslin", 2, ["det3"]), old("syslin", 2, ["parametre-m"]), old("syslin", 2, ["inverse"]), old("syslin", 1, ["cramer-x", "cramer-y"]), old("syslin", 3, ["probleme-*"])]);
  add("syslin", 3, [old("syslin", 3, ["cramer3"]), old("syslin", 3, ["infinite"]), old("syslin", 3, ["probleme-*"]), old("syslin", 2, ["det3"])]);
  T15.syslin = [["Forme matricielle ; déterminants D, Dₓ, D_y", ["det-systeme", "determinant-Dx", "determinant-Dy"]], ["Règle de Cramer (2 × 2, 3 × 3) ; inverse", ["cramer-x", "cramer-y", "cramer3", "inverse"]],
    ["Système avec paramètre", ["parametre-m", "infinite"]], ["Déterminant 3 × 3", ["det3"]], ["Problème à mettre en système", ["probleme-*"]]];
  C15L.syslin = ["Forme matricielle, Dₓ, D_y, Cramer, paramètre", "Déterminant 3 × 3, paramètre, inverse, Cramer, problème", "Cramer 3 × 3, infinité de solutions, problème, déterminant 3 × 3"];

  /* ---------- bases ---------- */
  /* 07.12 (/contenu, vision par compétence : 4.GV.03a « reconnaître un sous-espace vectoriel » n'avait qu'une forme) */
  const sevQ = () => { const k = nz(-4, 4), c = nz(-5, 5), ok = pk([["\\{(x \\,;\\, y) : y = " + fT(k) + "x\\}", "droite par l'origine"], ["\\{(x \\,;\\, y) : " + (k < 0 ? "x - " + -k : "x + " + k) + "y = 0\\}", "droite par l'origine"], ["\\{(t \\,;\\, " + fT(k) + "t) : t \\in \\mathbb{R}\\}", "droite par l'origine"]]);
    const opts = [["\\(" + ok[0] + "\\)", true], ["\\(\\{(x \\,;\\, y) : y = " + fT(k) + "x " + (c < 0 ? "- " + -c : "+ " + c) + "\\}\\)", false, "Ne contient pas le vecteur nul (0 ; 0) : pas un sous-espace."], ["\\(\\{(x \\,;\\, y) : xy = 0\\}\\)", false, "Réunion de deux droites : (1 ; 0) + (0 ; 1) = (1 ; 1) n'y est plus (pas stable par addition)."], ["\\(\\{(x \\,;\\, y) : x \\geq 0\\}\\)", false, "Pas stable par multiplication par −1 : (1 ; 0) y est, (−1 ; 0) non."]];
    for (let i = opts.length - 1; i > 0; i--) { const j = Math.floor(R.rand() * (i + 1)); [opts[i], opts[j]] = [opts[j], opts[i]]; }
    return choose("Lequel de ces ensembles est un sous-espace vectoriel de " + M("\\mathbb{R}^2") + " ?", opts, "Un sous-espace contient le vecteur nul et est stable par addition et par multiplication par un réel : seule la " + ok[1] + " convient.",
      { ctx: "sous-espace", guide: [GR("Combien de ces ensembles contiennent le vecteur nul (0 ; 0) ?", 3, "Tous sauf la droite qui ne passe pas par l'origine : 3.")] }); };
  add("bases", 1, [old("bases", 1, ["composantes-plan"]), old("bases", 1, ["vers-usuelle"]), old("bases", 1, ["liee-plan"]), sok(old("bases", 3, ["dimension"])), sevQ]);
  add("bases", 2, [old("bases", 2, ["composantes-espace"]), old("bases", 2, ["combinaison-coplanaire"]), old("bases", 2, ["liee-espace"]), old("bases", 3, ["changement-base"])]);
  add("bases", 3, [old("bases", 3, ["changement-base"]), old("bases", 3, ["appartenance"]), sok(old("bases", 3, ["dimension"])), old("bases", 2, ["combinaison-coplanaire"])]);
  T15.bases = [["Composantes dans une base", ["composantes-plan", "vers-usuelle", "composantes-espace"]], ["Famille liée ou libre, coplanarité", ["liee-plan", "liee-espace", "combinaison-coplanaire"]], ["Sous-espace, sous-espace engendré, dimension", ["sous-espace", "appartenance", "dimension"]], ["Changement de base", ["changement-base"]]];
  C15L.bases = ["Composantes dans une base du plan, retour aux coordonnées, famille liée, dimension", "Composantes dans l'espace, coplanarité, famille liée, changement de base", "Changement de base, appartenance à un sous-espace, dimension, coplanarité"];

  Object.assign(C34C15, { eqMat, cisaillement, par0, projDroite, sevQ });
  __reg(Object.keys(L15).filter((k) => !__L0.has(k)), Object.keys(T15).filter((k) => !__T0.has(k)));
})();
// @chapitre approxnorm bayes binomiale condbayes densite normale statdesc varalea — Chapitre 4. Probabilités et statistique (4.PS.01–04 ; E-4.4-
(function () {
  if (typeof C34C15 === "undefined") return;
  const { r6, fT, fS, QN, QR, QX, QSet, QP, GR, GX, GSet, GP, TX, pk, ri, nz, TR, TSt, TP, sg, nb2, piS, piT, P2, lin, Cb, mX, mul, det, choose, L15, T15, C15L, prof15, C15, add, pool, old, sok, ren, puissNeg, affineNeg, trigExp, lnAffine, sinPuiss, nombreC, troisCourbes, anneauRacine, oeuf, affineSin, lnSurAffine, r3, sinT, lnQuotient, deuxMesures, polyExp, gaussMax, verifPrim, xyPrime, eqMat, cisaillement, par0, projDroite, sevQ, __reg } = C34C15;
  const __L0 = new Set(Object.keys(L15)), __T0 = new Set(Object.keys(T15));
  /* =================== Chapitre 4. Probabilités et statistique (4.PS.01–04 ; E-4.4-1 à E-4.4-5) =================== */
  /* ---------- condbayes ---------- */
  /* E-4.4-1 : stylos de 4 couleurs */
  const stylos = () => { const parts = pk([[40, 30, 20, 10], [35, 30, 25, 10], [50, 20, 20, 10], [30, 30, 25, 15]]), taux = [pk([1, 2]), pk([2, 3]), pk([1, 4]), pk([5, 6, 8])], cols = ["rouges", "bleus", "noirs", "verts"];
    const pD = parts.reduce((s, p, i) => s + (p / 100) * (taux[i] / 100), 0), v = ((parts[3] / 100) * (taux[3] / 100)) / pD;
    return QR("Une usine fabrique des stylos : " + parts.map((p, i) => M(p + " \\%") + " de " + cols[i] + " (dont " + M(taux[i] + " \\%") + " défectueux)").join(", ") + ". On prend un stylo défectueux au hasard. Quelle est la probabilité qu'il soit vert (arrondi au millième) ?", v, 0.001,
      M("P(D) = " + parts.map((p, i) => "0{,}" + String(p).padStart(2, "0") + " \\cdot 0{,}" + String(taux[i]).padStart(2, "0")).join(" + ") + " = " + nb2(+pD.toFixed(5))) + " (probabilités totales). Bayes : " + M("P(V \\mid D) = \\frac{P(V)P(D \\mid V)}{P(D)} = \\frac{" + nb2(+((parts[3] * taux[3]) / 10000).toFixed(5)) + "}{" + nb2(+pD.toFixed(5)) + "} \\approx " + nb2(+v.toFixed(3))) + ".",
      { ctx: "stylos", guide: [GR(M("P(D)") + " (probabilités totales, au dix-millième) ?", pD, M(nb2(+pD.toFixed(4))) + ".", 0.0001), GR(M("P(V \\cap D)") + " ?", (parts[3] * taux[3]) / 10000, M(nb2((parts[3] * taux[3]) / 10000))), GR(M("P(V \\mid D)") + " (au millième) ?", v, M(nb2(+v.toFixed(3))) + ".", 0.001)],
        traps: [TR(taux[3] / 100, "C'est P(D | V) ; on demande P(V | D) : Bayes."), TR((parts[3] * taux[3]) / 10000, "C'est P(V ∩ D) ; divise par P(D)."), TR(parts[3] / 100, "C'est P(V) avant de savoir que le stylo est défectueux.")] }); };
  add("condbayes", 1, [old("condbayes", 1, ["arbre-contraire", "arbre-produit"]), old("condbayes", 1, ["tableau-*"]), old("condbayes", 1, ["independance-*"]), old("condbayes", 2, ["probas-totales-*"])]);
  add("condbayes", 2, [old("condbayes", 2, ["probas-totales-*"]), old("condbayes", 2, ["definition", "definition-b"]), old("condbayes", 2, ["urne-*"]), old("condbayes", 3, ["independance-inconnue"]), old("condbayes", 3, ["test-*"])]);
  add("condbayes", 3, [old("condbayes", 3, ["machines-*"]), old("condbayes", 3, ["test-*"]), old("condbayes", 3, ["independance-inconnue"]), stylos, old("condbayes", 2, ["urne-deux"])]);
  T15.condbayes = [["Probabilité conditionnelle (arbre, tableau, définition, tirages)", ["arbre-contraire", "arbre-produit", "tableau-*", "definition", "definition-b", "urne-*"]], ["Événements indépendants", ["independance-*"]],
    ["Probabilités totales", ["probas-totales-*"]], ["Théorème de Bayes", ["test-*", "machines-*", "stylos"]]];
  C15L.condbayes = ["Arbre, tableau, indépendance, probabilités totales", "Probabilités totales, définition, tirages sans remise, indépendance, test", "Bayes (machines, tests, stylos de 4 couleurs), indépendance, tirages"];

  /* ---------- varalea ---------- */
  /* E-4.4-3 : jeu de dés, mise équitable */
  const miseEquitable = () => { const G1 = pk([18, 36, 72]), G2 = pk([9, 12, 18, 36]); const v = (G1 + 5 * G2) / 36; if (G2 >= G1) return null;
    return QN("On lance deux dés équilibrés. Avec un double six, on gagne " + M(G1 + " \\text{ CHF}") + " ; avec un autre double, " + M(G2 + " \\text{ CHF}") + " ; sinon rien. Quelle mise (en CHF) rend le jeu équitable ?", v,
      "Gain moyen : " + M("E = " + G1 + " \\cdot \\frac{1}{36} + " + G2 + " \\cdot \\frac{5}{36} = \\frac{" + (G1 + 5 * G2) + "}{36} = " + fT(v)) + " CHF. Le jeu est équitable si la mise vaut l'espérance de gain : " + M(fT(v)) + " CHF.",
      { ctx: "mise-equitable", guide: [GR("Probabilité d'un double autre que le double six ?", 5 / 36, M("\\frac{5}{36}") + "."), GR("Espérance de gain (sans la mise) ?", v, M(fT(v)) + ".")],
        traps: [TR((G1 + 6 * G2) / 36, "Le double six est déjà compté à part : il reste 5 autres doubles."), TR((G1 + G2) / 36, "Il y a 5 doubles (hors double six), chacun de probabilité 1/36."), TR((G1 + G2) / 2, "Pondère chaque gain par sa probabilité.")] }); };
  add("varalea", 1, [old("varalea", 1, ["esperance"]), old("varalea", 1, ["jeu-de"]), old("varalea", 1, ["loi-manquante"]), old("varalea", 3, ["transformation-E"])]); /* 11.12 (grille de difficulté) : variance hors du N1 ; E(aX + b) (une étape) au N1 et au N2, V(aX + b) au N2 et au N3 (3 techniques par niveau, tests/ref_matu) */
  add("varalea", 2, [old("varalea", 2, ["ecart-type-ticket", "variance"]), old("varalea", 2, ["jeu-equitable"]), old("varalea", 3, ["transformation-E"]), old("varalea", 3, ["transformation-V", "transformation-s"])]);
  add("varalea", 3, [old("varalea", 3, ["urne-esperance"]), old("varalea", 3, ["valeur-inconnue"]), miseEquitable, old("varalea", 3, ["transformation-V", "transformation-s"])]);
  T15.varalea = [["Loi de probabilité (compléter, établir)", ["loi-manquante", "jeu-de", "valeur-inconnue"]], ["Espérance ; jeu équitable", ["esperance", "jeu-equitable", "urne-esperance", "mise-equitable"]], ["Variance, écart-type", ["variance", "ecart-type-ticket"]], ["Transformation aX + b", ["transformation-*"]]];
  C15L.varalea = ["Espérance, loi d'un jeu de dé, loi à compléter, E(aX + b)", "Variance, écart-type, jeu équitable, E(aX + b), V(aX + b)", "Espérance d'un tirage, valeur inconnue, mise équitable, V(aX + b)"];

  /* ---------- binomiale ---------- */
  /* E-4.4-4 : exactement k fois une somme donnée en n lancers de deux dés */
  const sommeDes = () => { const [s, c] = pk([[10, 3], [11, 2], [9, 4], [7, 6], [4, 3]]), n = pk([5, 6, 8]), k = c >= 4 ? pk([2, 3]) : 2, p = c / 36, v = Cb(n, k) * p ** k * (1 - p) ** (n - k);
    return QR("On lance " + M(n) + " fois deux dés équilibrés. Quelle est la probabilité d'obtenir exactement " + M(k) + " fois une somme égale à " + M(s) + " (arrondi au millième) ?", v, 0.001,
      "Une somme " + s + " : " + c + " cas sur 36, " + M("p = \\frac{" + c + "}{36}") + ". " + M("X \\sim B(" + n + " \\,;\\, p)") + " et " + M("P(X = " + k + ") = \\binom{" + n + "}{" + k + "}p^{" + k + "}(1 - p)^{" + (n - k) + "} = " + Cb(n, k) + " \\cdot \\left(\\frac{" + c + "}{36}\\right)^{" + k + "}\\left(\\frac{" + (36 - c) + "}{36}\\right)^{" + (n - k) + "} \\approx " + nb2(+v.toFixed(3))) + ".",
      { ctx: "somme-des", guide: [GR("Nombre de cas (sur 36) qui donnent une somme " + s + " ?", c, M(c) + "."), GR(M("\\binom{" + n + "}{" + k + "}") + " ?", Cb(n, k), M(Cb(n, k)) + "."), GR(M("P(X = " + k + ")") + " (au millième) ?", v, M(nb2(+v.toFixed(3))) + ".", 0.001)],
        traps: [TR(p ** k * (1 - p) ** (n - k), "Il manque le nombre de façons de placer les " + k + " succès : C(" + n + " ; " + k + ") = " + Cb(n, k) + "."), TR(Cb(n, k) * p ** k, "Les " + (n - k) + " autres lancers doivent être des échecs : facteur \\((1 − p)^{" + (n - k) + "}\\)."), TR(Cb(n, k) * (1 / 11) ** k * (10 / 11) ** (n - k), "Les 11 sommes ne sont pas équiprobables : compte les cas sur 36.")] }); };
  add("binomiale", 1, [old("binomiale", 1, ["loi-*"]), old("binomiale", 1, ["au-moins-un-*"]), old("binomiale", 1, ["esperance-*"]), old("binomiale", 2, ["coefficient-*"])]);
  add("binomiale", 2, [old("binomiale", 2, ["au-plus-un", "au-moins-deux"]), old("binomiale", 2, ["coefficient-*"]), old("binomiale", 2, ["ecart-type", "variance"]), sommeDes, old("binomiale", 3, ["qcm-hasard"])]);
  add("binomiale", 3, [old("binomiale", 3, ["retrouver-p", "retrouver-n"]), old("binomiale", 3, ["taille-minimale"]), old("binomiale", 3, ["qcm-hasard"]), sommeDes, old("binomiale", 2, ["au-moins-deux"])]);
  T15.binomiale = [["Loi binomiale : P(X = k)", ["loi-*", "coefficient-*", "somme-des"]], ["« Au moins », « au plus »", ["au-moins-un-*", "au-plus-un", "au-moins-deux", "qcm-hasard"]], ["Espérance, variance, écart-type", ["esperance-*", "ecart-type", "variance"]], ["Retrouver n ou p ; taille minimale", ["retrouver-p", "retrouver-n", "taille-minimale"]]];
  C15L.binomiale = ["P(X = k), au moins un, espérance, coefficient binomial", "Au plus un, au moins deux, écart-type, somme de deux dés, QCM au hasard", "Retrouver n ou p, taille minimale, QCM au hasard, somme de deux dés, au moins deux"];

  /* ---------- normale ---------- */
  add("normale", 1, [old("normale", 1, ["intervalle-centre-*"]), old("normale", 1, ["demi-intervalle", "queue"]), old("normale", 2, ["effectif"]), old("normale", 2, ["centrer-reduire"])]);
  add("normale", 2, [old("normale", 2, ["effectif"]), old("normale", 2, ["trouver-sigma"]), old("normale", 2, ["centrer-reduire"]), old("normale", 2, ["intervalle-asymetrique"])]);
  add("normale", 3, [old("normale", 3, ["conditionnelle", "union-queues"]), old("normale", 3, ["trouver-mu"]), old("normale", 3, ["seuil"]), old("normale", 2, ["trouver-sigma"]), old("normale", 2, ["effectif"])]);
  T15.normale = [["Intervalles usuels (68-95-99,7)", ["intervalle-centre-*", "demi-intervalle", "queue"]], ["Centrer et réduire (table)", ["centrer-reduire", "intervalle-asymetrique", "conditionnelle", "union-queues", "seuil"]], ["Retrouver μ ou σ", ["trouver-mu", "trouver-sigma"]], ["Effectif attendu", ["effectif"]]];
  C15L.normale = ["Intervalles centrés, demi-intervalle, queue, effectif, valeur centrée réduite", "Effectif, retrouver σ, centrer-réduire, intervalle non centré", "Conditionnelle, union de queues, retrouver μ, seuil, retrouver σ, effectif"];

  /* ---------- statdesc ---------- */
  add("statdesc", 1, [old("statdesc", 1, ["moyenne-classes"]), old("statdesc", 1, ["ecart-type-*"]), old("statdesc", 1, ["konig-*"]), old("statdesc", 2, ["affine-m-*"])]);
  add("statdesc", 2, [old("statdesc", 2, ["effectif-inconnu"]), old("statdesc", 2, ["mediane-classes"]), old("statdesc", 2, ["affine-s-*", "affine-m-*"]), old("statdesc", 3, ["centree-reduite"])]);
  add("statdesc", 3, [old("statdesc", 2, ["affine-s-*"]), old("statdesc", 3, ["deux-groupes"]), old("statdesc", 3, ["ajout-valeur"]), old("statdesc", 3, ["centree-reduite"]), old("statdesc", 2, ["mediane-classes"])]);
  T15.statdesc = [["Moyenne et médiane d'une série en classes", ["moyenne-classes", "mediane-classes", "effectif-inconnu"]], ["Écart-type ; formule de König", ["ecart-type-*", "konig-*"]], ["Transformation affine des données", ["affine-*"]], ["Comparer, regrouper, valeur centrée réduite", ["deux-groupes", "ajout-valeur", "centree-reduite"]]];
  C15L.statdesc = ["Moyenne d'une série en classes, écart-type, König, moyenne après transformation", "Effectif inconnu, médiane interpolée, transformation affine, valeur centrée réduite", "Écart-type après transformation, deux groupes, ajout d'une valeur, valeur centrée réduite, médiane interpolée"];

  /* ---------- bayes (MA2) ---------- */
  add("bayes", 1, [old("bayes", 1, ["arbre-*"]), old("bayes", 1, ["tableau-*"]), old("bayes", 1, ["formule"]), old("bayes", 2, ["effectifs"])]);
  add("bayes", 2, [old("bayes", 2, ["faux-negatif"]), old("bayes", 2, ["effectifs"]), old("bayes", 2, ["trois-causes-*"]), old("bayes", 1, ["arbre-*"]), stylos]);
  add("bayes", 3, [old("bayes", 3, ["prevalence"]), old("bayes", 3, ["inconnue"]), old("bayes", 3, ["deux-tests"]), old("bayes", 2, ["trois-causes-*"])]);
  T15.bayes = [["Bayes avec un arbre", ["arbre-*"]], ["Bayes avec un tableau d'effectifs", ["tableau-*", "effectifs"]], ["Formule de Bayes ; probabilité inconnue", ["formule", "inconnue"]], ["Plusieurs causes", ["trois-causes-*", "stylos"]], ["Tests diagnostiques (faux négatifs, prévalence, deux tests)", ["faux-negatif", "prevalence", "deux-tests"]]];
  C15L.bayes = ["Bayes avec un arbre, un tableau, la formule, des effectifs", "Faux négatifs, effectifs, trois causes, quatre causes (stylos)", "Prévalence, probabilité inconnue, deux tests, trois causes"];

  /* ---------- densite (MA2) ---------- */
  add("densite", 1, [old("densite", 1, ["constante-*"]), old("densite", 1, ["uniforme-*"]), old("densite", 2, ["proba-lineaire"]), old("densite", 2, ["exponentielle-*"])]);
  add("densite", 2, [old("densite", 2, ["exponentielle-*"]), old("densite", 2, ["proba-lineaire", "esperance-lineaire"]), old("densite", 2, ["mediane"]), old("densite", 1, ["constante-carre"])]);
  add("densite", 3, [old("densite", 3, ["densite-parabole"]), old("densite", 3, ["variance-uniforme"]), old("densite", 3, ["sans-memoire-*"]), old("densite", 3, ["exponentielle-mediane-*"])]);
  T15.densite = [["Constante d'une densité", ["constante-*"]], ["Loi uniforme", ["uniforme-*", "variance-uniforme"]], ["Probabilité, espérance, médiane avec une densité", ["proba-lineaire", "esperance-lineaire", "mediane", "densite-parabole"]], ["Loi exponentielle", ["exponentielle-*", "sans-memoire-*"]]];
  C15L.densite = ["Constante, loi uniforme, probabilité, loi exponentielle", "Loi exponentielle, probabilité et espérance, médiane, constante", "Densité parabolique, variance d'une loi uniforme, absence de mémoire, médiane exponentielle"];

  /* ---------- approxnorm (MA2) ---------- */
  add("approxnorm", 1, [old("approxnorm", 1, ["correction-z"]), old("approxnorm", 1, ["parametres-sigma"]), old("approxnorm", 1, ["regle-68-95"]), old("approxnorm", 2, ["proba-inf"])]);
  add("approxnorm", 2, [old("approxnorm", 2, ["proba-sup"]), old("approxnorm", 2, ["proba-stricte"]), old("approxnorm", 3, ["proba-intervalle"]), old("approxnorm", 1, ["correction-z"]), old("approxnorm", 1, ["regle-68-95"])]);
  add("approxnorm", 3, [old("approxnorm", 3, ["surreservation"]), old("approxnorm", 3, ["proba-intervalle"]), old("approxnorm", 3, ["seuil"]), old("approxnorm", 2, ["proba-stricte"]), old("approxnorm", 1, ["correction-z"])]);
  T15.approxnorm = [["Paramètres μ et σ ; règle 68-95-99,7", ["parametres-sigma", "regle-68-95"]], ["Valeur centrée réduite avec correction de continuité", ["correction-z"]], ["Probabilités P(X ≤ k), P(X ≥ k), P(a ≤ X ≤ b)", ["proba-inf", "proba-sup", "proba-stricte", "proba-intervalle"]], ["Problèmes (surréservation, seuil)", ["surreservation", "seuil"]]];
  C15L.approxnorm = ["Valeur centrée réduite, σ, règle 68-95-99,7, P(X ≤ k)", "P(X ≥ k), inégalité stricte, intervalle, correction de continuité", "Surréservation, intervalle, seuil, inégalité stricte"];

  Object.assign(C34C15, { stylos, miseEquitable, sommeDes });
  __reg(Object.keys(L15).filter((k) => !__L0.has(k)), Object.keys(T15).filter((k) => !__T0.has(k)));
})();
// @chapitre cplxalg cplxeq cplxtrig — Chapitre 5. Nombres complexes (MA2, 4.NC)
(function () {
  if (typeof C34C15 === "undefined") return;
  const { r6, fT, fS, QN, QR, QX, QSet, QP, GR, GX, GSet, GP, TX, pk, ri, nz, TR, TSt, TP, sg, nb2, piS, piT, P2, lin, Cb, mX, mul, det, choose, L15, T15, C15L, prof15, C15, add, pool, old, sok, ren, puissNeg, affineNeg, trigExp, lnAffine, sinPuiss, nombreC, troisCourbes, anneauRacine, oeuf, affineSin, lnSurAffine, r3, sinT, lnQuotient, deuxMesures, polyExp, gaussMax, verifPrim, xyPrime, eqMat, cisaillement, par0, projDroite, sevQ, stylos, miseEquitable, sommeDes, __reg } = C34C15;
  const __L0 = new Set(Object.keys(L15)), __T0 = new Set(Object.keys(T15));
  /* =================== Chapitre 5. Nombres complexes (MA2, 4.NC) =================== */
  /* S4B Ex. 7b : 3z³ − 2z² + 2z = 0 */
  const cubiqueZ = () => { const a = pk([1, 2, 3]), p = nz(-3, 3), q = pk([1, 2, 3]), b = -2 * a * p, c = a * (p * p + q * q);
    const poly = (a === 1 ? "" : a) + "z^3" + (b < 0 ? " - " + (b === -1 ? "" : -b) : " + " + (b === 1 ? "" : b)) + "z^2 + " + c + "z";
    return QP("Résous dans " + M("\\mathbb{C}") + " l'équation " + M(poly + " = 0") + ". Ses solutions non réelles s'écrivent " + M("p \\pm qi") + " avec " + M("q > 0") + ". Réponds « p ; q ».", [p, q],
      M(poly + " = z\\left(" + (a === 1 ? "" : a) + "z^2" + (b < 0 ? " - " + -b : " + " + b) + "z + " + c + "\\right)") + " : " + M("z = 0") + " ou " + M("\\Delta = " + b * b + " - " + 4 * a * c + " = " + (b * b - 4 * a * c) + " = (" + 2 * a * q + "i)^2") + ", d'où " + M("z = \\frac{" + -b + " \\pm " + 2 * a * q + "i}{" + 2 * a + "} = " + p + " \\pm " + (q === 1 ? "" : q) + "i") + ".",
      { ctx: "cubique-z", guide: [GR("Une solution réelle évidente ?", 0, M("z = 0") + " (on met " + M("z") + " en facteur)."), GR(M("\\Delta") + " du facteur du second degré ?", b * b - 4 * a * c, M(b * b - 4 * a * c) + "."), GP("« p ; q » ?", [p, q], M("(" + p + " \\,;\\, " + q + ")") + ".")],
        traps: [TP([-p, q], "z = −b/(2a) ± … : attention au signe de b."), TP([p, 2 * a * q], "Divise aussi la partie imaginaire par 2a = " + 2 * a + "."), TP([p, q * q], "√Δ = " + 2 * a * q + "i, pas son carré.")] }); };
  add("cplxalg", 1, [old("cplxalg", 1, ["conjugue"]), old("cplxalg", 1, ["somme", "produit"]), old("cplxalg", 1, ["puissance-i"]), old("cplxalg", 2, ["equation-lineaire"])]);
  add("cplxalg", 2, [old("cplxalg", 2, ["equation-lineaire"]), old("cplxalg", 2, ["inverse-re", "inverse-im"]), old("cplxalg", 2, ["quotient"]), old("cplxalg", 3, ["cube"])]);
  add("cplxalg", 3, [old("cplxalg", 3, ["cube"]), old("cplxalg", 3, ["conjugue-equation"]), old("cplxalg", 3, ["racine-carree"]), old("cplxalg", 2, ["quotient"])]);
  T15.cplxalg = [["Opérations (somme, produit, puissances de i)", ["somme", "produit", "puissance-i", "cube"]], ["Conjugué, inverse, quotient", ["conjugue", "inverse-re", "inverse-im", "quotient"]], ["Équations dans ℂ", ["equation-lineaire", "conjugue-equation", "racine-carree"]]];
  C15L.cplxalg = ["Conjugué, somme, produit, puissances de i, équation du 1er degré", "Équation du 1er degré, inverse, quotient, cube", "Cube, équation avec le conjugué, racine carrée d'un complexe, quotient"];
  add("cplxtrig", 1, [old("cplxtrig", 1, ["module", "argument"]), old("cplxtrig", 1, ["forme-algebrique-*"]), old("cplxtrig", 2, ["module-produit"]), old("cplxtrig", 2, ["moivre"])]);
  add("cplxtrig", 2, [old("cplxtrig", 2, ["argument-puissance", "moivre"]), old("cplxtrig", 2, ["module-produit", "argument-produit"]), old("cplxtrig", 2, ["argument-quotient", "module-quotient"]), old("cplxtrig", 1, ["argument"])]);
  add("cplxtrig", 3, [old("cplxtrig", 3, ["argument-quotient-puissances"]), old("cplxtrig", 3, ["plus-petit-n-*"]), old("cplxtrig", 3, ["partie-puissance-*"]), old("cplxtrig", 1, ["forme-algebrique-3"])]);
  T15.cplxtrig = [["Module, argument, forme algébrique", ["module", "argument", "forme-algebrique-*"]], ["Produit et quotient sous forme trigonométrique", ["module-produit", "argument-produit", "argument-quotient", "module-quotient", "argument-quotient-puissances"]], ["Formule de Moivre, puissances", ["moivre", "argument-puissance", "plus-petit-n-*", "partie-puissance-*"]]];
  C15L.cplxtrig = ["Module, argument, forme algébrique, module d'un produit, Moivre", "Argument d'une puissance, Moivre, produit, quotient, argument", "Quotient de puissances, plus petit n, partie réelle d'une puissance, forme algébrique"];
  /* 07.12 (/contenu, vision par compétence : 4.NC.03b et 4.NC.03c avaient 1 à 2 formes). Modèles : épreuves 4MA2 et oral de 4e
     (tools/niveau_34c.md : lieux |z − a| = r, arg(z − a) = θ). */
  const par = (v) => (v < 0 ? "(" + v + ")" : String(v));
  const cZ = (p, q) => fT(p) + (q < 0 ? " - " : " + ") + (Math.abs(q) === 1 ? "" : fT(Math.abs(q))) + "i";
  const lieuAxe = () => { const [q0, s, r] = pk([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [6, 8, 10], [8, 6, 10]]), q = q0 * pk([1, -1]), p = nz(-5, 5), v = p + s;
    return QN("Dans le plan complexe, les points d'affixe " + M("z") + " tels que " + M("|z - (" + cZ(p, q) + ")| = " + r) + " forment un cercle. Il coupe l'axe réel en deux points : donne l'abscisse du plus à droite.", v,
      "Cercle de centre " + M("(" + p + " \\,;\\, " + q + ")") + " et de rayon " + M(r) + ". Sur l'axe réel, " + M("z = x") + " : " + M("(x - " + par(p) + ")^2 + " + par(q) + "^2 = " + r * r) + ", donc " + M("(x - " + par(p) + ")^2 = " + s * s) + " et " + M("x = " + p + " \\pm " + s) + " ; le plus à droite : " + M(v) + ".",
      { ctx: "lieu-axe", guide: [GR("Ordonnée du centre ?", q, M(q) + "."), GR(M("(x - " + par(p) + ")^2") + " = ?", s * s, M(r * r + " - " + q * q + " = " + s * s) + "."), GR("Abscisse du point le plus à droite ?", v, M(p + " + " + s + " = " + v) + ".")],
        traps: [TR(p + r, "Le centre n'est pas sur l'axe réel : il faut Pythagore avec son ordonnée " + q + "."), TR(p - s, "C'est l'autre point (le plus à gauche)."), TR(-p + s, "|z − a| : le centre est a = " + p + (q < 0 ? " − " : " + ") + Math.abs(q) + "i, pas −a.")] }); };
  const lieuArg = () => { const a = nz(-4, 4), b = nz(-4, 4), k = pk([1, 3, -1, -3]), dx = Math.abs(k) === 1 ? 1 : -1, dy = k > 0 ? 1 : -1, d = ri(2, 6), x0 = a + dx * d, y = b + dy * d;
    const th = (k < 0 ? "-" : "") + (Math.abs(k) === 3 ? "\\frac{3\\pi}{4}" : "\\frac{\\pi}{4}"); if (!x0 || !y) return null;
    return QN("Dans le plan complexe, les points d'affixe " + M("z") + " tels que " + M("\\arg(z - (" + cZ(a, b) + ")) = " + th) + " forment une demi-droite. Le point de cette demi-droite d'abscisse " + M(x0) + " a pour ordonnée ?", y,
      "Demi-droite issue de " + M("A(" + a + " \\,;\\, " + b + ")") + " (exclu), de direction " + M("(" + dx + " \\,;\\, " + dy + ")") + " (angle " + M(th) + ") : on se déplace de " + M(d) + " vers " + (dx > 0 ? "la droite" : "la gauche") + ", donc de " + M(d) + " vers " + (dy > 0 ? "le haut" : "le bas") + " : " + M("y = " + b + (dy > 0 ? " + " : " - ") + d + " = " + y) + ".",
      { ctx: "lieu-argument", guide: [GR("Écart horizontal entre le point et " + M("A") + " ?", d, M("|" + x0 + " - " + par(a) + "| = " + d) + "."), GR("Ordonnée ?", y, M(y) + ".")],
        traps: [TR(b - dy * d, "Un argument " + (dy > 0 ? "positif" : "négatif") + " : la demi-droite va vers " + (dy > 0 ? "le haut" : "le bas") + "."), TR(dy * d, "La demi-droite part de A(" + a + " ; " + b + "), pas de l'origine."), TR(b + (x0 - a), "Ce n'est pas la droite de pente 1 : regarde l'angle " + (Math.abs(k) === 3 ? "3π/4" : "π/4") + ".")] }); };
  add("cplxeq", 1, [old("cplxeq", 1, ["trinome"]), old("cplxeq", 1, ["discriminant"]), old("cplxeq", 1, ["carre-negatif"]), old("cplxeq", 2, ["lieu-cercle"]), old("cplxeq", 2, ["coefficients-b"])]);
  add("cplxeq", 2, [old("cplxeq", 2, ["coefficients-b", "coefficients-c"]), old("cplxeq", 2, ["trinome-a"]), old("cplxeq", 2, ["lieu-mediatrice", "lieu-cercle"]), cubiqueZ, lieuAxe]);
  add("cplxeq", 3, [old("cplxeq", 3, ["autre-racine"]), old("cplxeq", 3, ["racine-cubique"]), old("cplxeq", 3, ["racines-n-*"]), cubiqueZ, lieuArg]);
  T15.cplxeq = [["Équations du 2e (et 3e) degré dans ℂ", ["trinome", "discriminant", "carre-negatif", "trinome-a", "cubique-z"]], ["Coefficients à partir d'une racine", ["coefficients-b", "coefficients-c", "autre-racine"]], ["Racines n-ièmes", ["racine-cubique", "racines-n-*"]], ["Lieux géométriques (|z − a| = r, |z − a| = |z − b|, arg(z − a) = θ)", ["lieu-*"]]];
  C15L.cplxeq = ["Trinôme, discriminant, z² = −c, cercle, coefficient à partir d'une racine", "Coefficients, trinôme avec a ≠ 1, lieux, équation de degré 3", "Autre racine, racine cubique, racines n-ièmes, équation de degré 3"];

  Object.assign(C34C15, { cubiqueZ, par, cZ, lieuAxe, lieuArg });
  __reg(Object.keys(L15).filter((k) => !__L0.has(k)), Object.keys(T15).filter((k) => !__T0.has(k)));
})();
// @chapitre serie suitegeom — Chapitre 6. Suites et séries (MA2, 4.AN.10–11)
(function () {
  if (typeof C34C15 === "undefined") return;
  const { r6, fT, fS, QN, QR, QX, QSet, QP, GR, GX, GSet, GP, TX, pk, ri, nz, TR, TSt, TP, sg, nb2, piS, piT, P2, lin, Cb, mX, mul, det, choose, L15, T15, C15L, prof15, C15, add, pool, old, sok, ren, puissNeg, affineNeg, trigExp, lnAffine, sinPuiss, nombreC, troisCourbes, anneauRacine, oeuf, affineSin, lnSurAffine, r3, sinT, lnQuotient, deuxMesures, polyExp, gaussMax, verifPrim, xyPrime, eqMat, cisaillement, par0, projDroite, sevQ, stylos, miseEquitable, sommeDes, cubiqueZ, par, cZ, lieuAxe, lieuArg, __reg } = C34C15;
  const __L0 = new Set(Object.keys(L15)), __T0 = new Set(Object.keys(T15));
  /* =================== Chapitre 6. Suites et séries (MA2, 4.AN.10–11) =================== */
  add("suitegeom", 1, [old("suitegeom", 1, ["geo-terme", "arith-terme"]), old("suitegeom", 1, ["raison-arith"]), old("suitegeom", 1, ["raison-geo"]), old("suitegeom", 2, ["seuil"])]);
  add("suitegeom", 2, [old("suitegeom", 2, ["seuil"]), old("suitegeom", 2, ["somme-geo-*"]), old("suitegeom", 2, ["somme-arith-*"]), old("suitegeom", 3, ["nombre-termes"])]);
  add("suitegeom", 3, [old("suitegeom", 3, ["epargne"]), old("suitegeom", 3, ["nombre-termes"]), old("suitegeom", 3, ["arithmetico-geometrique"]), old("suitegeom", 2, ["somme-geo-*"])]);
  T15.suitegeom = [["Suite arithmétique (terme, raison, somme)", ["arith-terme", "raison-arith", "somme-arith-*"]], ["Suite géométrique (terme, raison, somme)", ["geo-terme", "raison-geo", "somme-geo-*"]], ["Seuil, nombre de termes", ["seuil", "nombre-termes"]], ["Problèmes (épargne, suite arithmético-géométrique)", ["epargne", "arithmetico-geometrique"]]];
  C15L.suitegeom = ["Terme général, raison arithmétique ou géométrique, seuil", "Seuil, sommes géométriques et arithmétiques, nombre de termes", "Épargne, nombre de termes, suite arithmético-géométrique, somme géométrique"];
  add("serie", 1, [old("serie", 1, ["somme-infinie", "balle"]), old("serie", 1, ["periodique", "periodique-decale"]), old("serie", 3, ["telescopique", "telescopique-2"]), old("serie", 2, ["parametre"])]);
  add("serie", 2, [old("serie", 2, ["rang-precision"]), old("serie", 2, ["dalembert"]), old("serie", 2, ["parametre"]), old("serie", 3, ["flocon"]), old("serie", 3, ["maclaurin-geo"])]);
  add("serie", 3, [old("serie", 3, ["carres-imbriques", "flocon"]), old("serie", 3, ["maclaurin-exp", "maclaurin-ln"]), old("serie", 3, ["telescopique", "telescopique-2"]), old("serie", 2, ["dalembert"])]);
  T15.serie = [["Série géométrique (somme, rebonds, figures)", ["somme-infinie", "balle", "flocon", "carres-imbriques", "parametre"]], ["Nombre périodique en fraction", ["periodique", "periodique-decale"]], ["Convergence (d'Alembert, séries télescopiques, rang)", ["dalembert", "telescopique", "telescopique-2", "rang-precision"]], ["Développement de Mac-Laurin", ["maclaurin-*"]]];
  C15L.serie = ["Somme d'une série géométrique, balle, nombre périodique, série télescopique", "Rang, d'Alembert, paramètre, flocon, Mac-Laurin de 1 ÷ (1 − x)", "Carrés imbriqués, flocon, Mac-Laurin, série télescopique, d'Alembert"];

  __reg(Object.keys(L15).filter((k) => !__L0.has(k)), Object.keys(T15).filter((k) => !__T0.has(k)));
})();
// @chapitre geoesp — Chapitre 7. Géométrie dans l'espace (4.GV.04, sujet à choix)
(function () {
  if (typeof C34C15 === "undefined") return;
  const { r6, fT, fS, QN, QR, QX, QSet, QP, GR, GX, GSet, GP, TX, pk, ri, nz, TR, TSt, TP, sg, nb2, piS, piT, P2, lin, Cb, mX, mul, det, choose, L15, T15, C15L, prof15, C15, add, pool, old, sok, ren, puissNeg, affineNeg, trigExp, lnAffine, sinPuiss, nombreC, troisCourbes, anneauRacine, oeuf, affineSin, lnSurAffine, r3, sinT, lnQuotient, deuxMesures, polyExp, gaussMax, verifPrim, xyPrime, eqMat, cisaillement, par0, projDroite, sevQ, stylos, miseEquitable, sommeDes, cubiqueZ, par, cZ, lieuAxe, lieuArg, __reg } = C34C15;
  const __L0 = new Set(Object.keys(L15)), __T0 = new Set(Object.keys(T15));
  /* =================== Chapitre 7. Géométrie dans l'espace (4.GV.04, sujet à choix) =================== */
  add("geoesp", 1, [old("geoesp", 1, ["diag-pave", "diag-cube"]), old("geoesp", 1, ["vol-pyr-apotheme"]), old("geoesp", 1, ["perspective-*"]), old("geoesp", 2, ["section-triangle"])]);
  add("geoesp", 2, [old("geoesp", 2, ["angle-arete-base", "angle-diag-base"]), old("geoesp", 2, ["section-triangle", "section-diagonale"]), old("geoesp", 1, ["vol-pyr-apotheme"]), old("geoesp", 3, ["tronc-cone"])]);
  add("geoesp", 3, [old("geoesp", 3, ["section-parallele-pyr", "section-hexagone"]), old("geoesp", 3, ["tronc-cone"]), old("geoesp", 3, ["angle-faces"]), old("geoesp", 2, ["angle-diag-base"])]);
  T15.geoesp = [["Diagonales, aires et volumes", ["diag-pave", "diag-cube", "vol-pyr-apotheme", "tronc-cone"]], ["Perspective cavalière", ["perspective-*"]], ["Angles dans un solide", ["angle-*"]], ["Sections planes", ["section-*"]]];
  C15L.geoesp = ["Diagonales, volume d'une pyramide, perspective, section d'un cube", "Angles arête-base et diagonale-base, sections, volume, tronc de cône", "Section parallèle, hexagone, tronc de cône, angle entre deux faces"];

  __reg(Object.keys(L15).filter((k) => !__L0.has(k)), Object.keys(T15).filter((k) => !__T0.has(k)));
})();

// @chapitre aireint etudelnexp matrices varalea — formes MA2 de 4e (après les chapitres) (08.12, chapitres à la demande)
/* 06.12 soir (enseignant : oui aux formes réservées au MA2 en 3e–4e, dans les chapitres communs) : une forme MA2 au moins par
   chapitre commun de 4e, aux niveaux 2–3, modelée sur les épreuves 4MA2 (tools/niveau_34c.md, étalons E-4.x). Mécanisme de la
   1re–2e (VARX f.ma2, src/engine.js) : MA1 et « sans choix » inchangés ; ctx = une technique existante. */
(function () {
  if (typeof VARX === "undefined" || typeof solsetSpec === "undefined" || typeof signSet === "undefined") return;
  const pk = (a) => a[Math.floor(R.rand() * a.length)], ri = (a, b) => R.int(a, b), nz = (a, b) => R.nz(a, b);
  const g2 = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
  const r9 = (v) => Math.round(v * 1e9) / 1e9, rT = (v) => ratT(v), sg = (b) => (b > 0 ? " + " + b : b < 0 ? " - " + -b : "");
  const Cn = (n, k) => { let r = 1; for (let i = 0; i < k; i++) r = (r * (n - i)) / (i + 1); return Math.round(r); };
  const TR = (v, m) => ({ v, m }), TP = (vals, m) => ({ spec: { kind: "pair", values: vals.map(r9) }, m });
  const Qv = (q, value, sol, o) => ({ q, spec: Object.assign({ kind: "value", value }, o.round ? { round: o.round } : {}), sol, guide: o.guide, traps: (o.traps || []).filter((t) => isFinite(t.v) && Math.abs(t.v - value) > (o.round || 1e-9)), ctx: o.ctx });
  const QPv = (q, vals, sol, o) => ({ q, spec: { kind: "pair", values: vals.map(r9) }, sol, guide: o.guide, canon: vals.map(rT).join(" ; ").replace(/\\frac\{(\d+)\}\{(\d+)\}/g, "$1/$2"), traps: (o.traps || []).filter((t) => t.spec.values.some((x, i) => Math.abs(x - r9(vals[i])) > 1e-9)), ctx: o.ctx });
  const GS = (ask, v, sol, round) => ({ ask, spec: Object.assign({ kind: "value", value: v }, round ? { round } : {}), sol });
  const GP = (ask, vals, sol) => ({ ask, spec: { kind: "pair", values: vals.map(r9) }, sol });
  /* une entrée f.ma2 par notion et niveau : une fois sur deux la forme commune de la classe (base), sinon la forme MA2 ;
     sans entrée commune propre à la classe, l'entrée n'est pas « only » (elle s'ajoute au tirage du MA2) */
  const reg = (G, MA2) => { for (const [id, lvs] of Object.entries(MA2)) for (const [lv, fns] of Object.entries(lvs)) {
    VARX[id] = VARX[id] || {}; const base = (VARX[id][lv] || []).find((f) => f.co && f.co.includes(G) && f.only);
    const f = () => { if (base && R.rand() < 0.5) return base(); for (let t = 0; t < 14; t++) { let q = null; try { q = pk(fns)(); } catch (e) { q = null; } if (q) return Object.assign(q, { co: [G], ma2: true }); } return base ? base() : GEN[id](+lv); };
    f.co = [G]; f.ma2 = true; if (base) f.only = true; VARX[id][lv] = (VARX[id][lv] || []).concat([f]); }
    globalThis.MA2_FORMES = Object.assign(globalThis.MA2_FORMES || {}, { [G]: Object.keys(MA2) }); };
  /* 1. Intégration (programme 4e MA2 : intégration par parties, en plus du MA1) : aire sous x^n ln x, x e^(−x) ou ln x */
  const dec2 = (v) => (Math.round(v * 100) / 100).toFixed(2).replace(".", "{,}");
  const ippAire = () => { const t = pk([0, 1, 2]);
    if (t === 0) { const n = pk([1, 2]), E = Math.exp(n + 1), v = (n * E + 1) / ((n + 1) * (n + 1)), xn = n === 1 ? "x" : "x^2", e1 = "e^{" + (n + 1) + "}";
      return Qv("Calcule l'aire du domaine compris entre la courbe de " + M("f(x) = " + xn + " \\ln x") + ", l'axe " + M("Ox") + " et les droites " + M("x = 1") + " et " + M("x = e") + " (arrondie au centième).", v,
        "Par parties, " + M("u = \\ln x") + ", " + M("v' = " + xn) + " : " + M("\\int " + xn + " \\ln x \\, dx = \\frac{x^{" + (n + 1) + "}}{" + (n + 1) + "} \\ln x - \\frac{x^{" + (n + 1) + "}}{" + (n + 1) * (n + 1) + "}") + ". Entre 1 et " + M("e") + " (" + M("f \\ge 0") + ") : " + M("\\frac{" + (n === 1 ? "" : n) + e1 + " + 1}{" + (n + 1) * (n + 1) + "} \\approx " + dec2(v)) + ".",
        { ctx: "sous-courbe", round: 0.01, guide: [GS("Valeur de la primitive en " + M("x = e") + " (au centième) ?", (n * E) / ((n + 1) * (n + 1)), M("\\frac{" + e1 + "}{" + (n + 1) + "} - \\frac{" + e1 + "}{" + (n + 1) * (n + 1) + "} \\approx " + dec2((n * E) / ((n + 1) * (n + 1)))) + ".", 0.01), GS("Valeur de la primitive en " + M("x = 1") + " ?", -1 / ((n + 1) * (n + 1)), M("\\ln 1 = 0") + ", il reste " + M("-\\frac{1}{" + (n + 1) * (n + 1) + "}") + "."), GS("Aire (au centième) ?", v, M("\\approx " + dec2(v)) + ".", 0.01)],
          traps: [TR(E / (n + 1), "Tu as oublié le terme " + M("-\\int u'v") + " de l'intégration par parties."), TR((n * E) / ((n + 1) * (n + 1)), "N'oublie pas la valeur en " + M("x = 1") + " : " + M("-\\frac{1}{" + (n + 1) * (n + 1) + "}") + ", qu'on soustrait.")] }); }
    if (t === 1) { const a = pk([1, 2, 3, 4]), ea = Math.exp(-a), v = 1 - (a + 1) * ea;
      return Qv("Calcule l'aire du domaine compris entre la courbe de " + M("f(x) = x \\, e^{-x}") + ", l'axe " + M("Ox") + " et la droite " + M("x = " + a) + " (arrondie au centième).", v,
        "Par parties, " + M("u = x") + ", " + M("v' = e^{-x}") + " : " + M("\\int x e^{-x} dx = -x e^{-x} - e^{-x} = -(x + 1)e^{-x}") + ". Entre 0 et " + a + " : " + M("1 - " + (a + 1) + "e^{-" + a + "} \\approx " + dec2(v)) + ".",
        { ctx: "sous-courbe", round: 0.01, guide: [GS("Valeur de la primitive " + M("-(x + 1)e^{-x}") + " en " + M("x = 0") + " ?", -1, M("-(0 + 1) e^0 = -1") + "."), GS("Aire (au centième) ?", v, M("-" + (a + 1) + "e^{-" + a + "} - (-1) \\approx " + dec2(v)) + ".", 0.01)],
          traps: [TR(-(a - 1) * ea + 1, "Erreur de signe : la primitive de " + M("e^{-x}") + " est " + M("-e^{-x}") + ", donc " + M("-\\int u'v = -\\int (-e^{-x}) dx") + " donne " + M("-e^{-x}") + "."), TR((a * a / 2) * ea, "On n'intègre pas un produit facteur par facteur : il faut intégrer par parties.")] }); }
    const b = pk([2, 3, 4, 5]), v = b * Math.log(b) - b + 1;
    return Qv("Calcule l'aire du domaine compris entre la courbe de " + M("f(x) = \\ln x") + ", l'axe " + M("Ox") + " et la droite " + M("x = " + b) + " (arrondie au centième).", v,
      "La courbe coupe l'axe en " + M("x = 1") + ". Par parties, " + M("u = \\ln x") + ", " + M("v' = 1") + " : " + M("\\int \\ln x \\, dx = x \\ln x - x") + ". Entre 1 et " + b + " : " + M(b + "\\ln " + b + " - " + b + " + 1 \\approx " + dec2(v)) + ".",
      { ctx: "sous-courbe", round: 0.01, guide: [GS("Borne inférieure du domaine (là où la courbe coupe l'axe) ?", 1, M("\\ln x = 0") + " pour " + M("x = 1") + "."), GS("Aire (au centième) ?", v, M("\\left[x \\ln x - x\\right]_1^{" + b + "} \\approx " + dec2(v)) + ".", 0.01)],
        traps: [TR(b * Math.log(b), "La primitive de " + M("\\ln x") + " est " + M("x \\ln x - x") + " : il manque le " + M("-x") + "."), TR(b * Math.log(b) - b, "N'oublie pas la valeur en " + M("x = 1") + " : " + M("1 \\ln 1 - 1 = -1") + ", qu'on soustrait.")] }); };
  /* 2. Logarithme et exponentielle (E-4.2-1, S4A Ex.7 : (1 − x)²/eˣ) : extremum de (x − p)² e^{kx} */
  const extremumExp = () => { for (let t = 0; t < 30; t++) { const p = nz(-3, 3), k = pk([-1, -2, -0.5]), xm = r9(p - 2 / k); if (!xm || Math.abs(xm) === Math.abs(p)) continue;
      const ek = k === -1 ? "e^{-x}" : k === -2 ? "e^{-2x}" : "e^{-\\frac{x}{2}}", kk = k === -0.5 ? "\\frac{1}{2}" : k === -1 ? "" : String(-k), xp = p > 0 ? "x - " + p : "x + " + -p;
      return Qv("Soit " + M("f(x) = (" + xp + ")^2 \\, " + ek) + ". En quelle abscisse " + M("f") + " a-t-elle un maximum local ?", xm,
        M("f'(x) = 2(" + xp + ")" + ek + " - " + kk + "(" + xp + ")^2" + ek + " = (" + xp + ")" + ek + "\\left(2 - " + kk + "(" + xp + ")\\right)") + ". Zéros " + M(p) + " (minimum, " + M("f = 0") + ") et " + M(rT(xm)) + " : " + M("f'") + " passe de + à − en " + M(rT(xm)) + ", maximum local.",
        { ctx: "extremums-poly-exp", guide: [GS("Zéro de " + M("f'") + " où " + M("f") + " vaut 0 ?", p, M(p) + " : c'est un minimum (" + M("f \\ge 0") + ")."), GS("Autre zéro de " + M("f'") + " ?", xm, M("2 - " + kk + "(" + xp + ") = 0") + " : " + M(rT(xm)) + ".")],
          traps: [TR(p, "En " + M(p) + ", " + M("f = 0") + " : c'est le minimum (un carré fois une exponentielle est ≥ 0)."), TR(r9(p + 2 / k), "Dérivée de " + M(ek) + " : " + M("-" + kk + " \\, " + ek) + " ; vérifie le signe."), TR(r9(p - 2 * k), "Résous " + M("2 - " + kk + "(" + xp + ") = 0") + " : on divise par " + M(kk) + ".")] }); } return null; };
  /* 3. Algèbre linéaire (E-4.3-1, M14 Q1) : X tel que A · X = B */
  const eqMatrice = () => { for (let t = 0; t < 40; t++) { const A = pk([[[2, 1], [1, 1]], [[3, 2], [1, 1]], [[1, 2], [1, 3]], [[2, 3], [1, 2]], [[3, 1], [2, 1]], [[1, 1], [1, 2]]]), X = [[nz(-3, 3), ri(-3, 3)], [ri(-3, 3), nz(-3, 3)]];
      const mul = (P, Q) => [[P[0][0] * Q[0][0] + P[0][1] * Q[1][0], P[0][0] * Q[0][1] + P[0][1] * Q[1][1]], [P[1][0] * Q[0][0] + P[1][1] * Q[1][0], P[1][0] * Q[0][1] + P[1][1] * Q[1][1]]];
      const Ai = [[A[1][1], -A[0][1]], [-A[1][0], A[0][0]]], B = mul(A, X), W = mul(B, Ai), mt = (P) => "\\begin{pmatrix} " + P[0].join(" & ") + " \\\\ " + P[1].join(" & ") + " \\end{pmatrix}", fl = (P) => P[0].concat(P[1]);
      if (fl(W).every((x, i) => x === fl(X)[i])) continue;
      return QPv("Soit " + M("A = " + mt(A)) + " et " + M("B = " + mt(B)) + ". Trouve la matrice " + M("X") + " telle que " + M("A \\cdot X = B") + " (réponds « a ; b ; c ; d », ligne par ligne).", fl(X),
        M("\\det A = 1") + ", " + M("A^{-1} = " + mt(Ai)) + " ; " + M("X = A^{-1} \\cdot B = " + mt(X)) + " (à gauche : l'ordre compte).",
        { ctx: "equation-matricielle", guide: [GS(M("\\det A") + " ?", 1, M(A[0][0] * A[1][1] + " - " + A[0][1] * A[1][0] + " = 1") + "."), GP(M("A^{-1}") + " (« a ; b ; c ; d ») ?", fl(Ai), M(mt(Ai)) + "."), GP(M("X = A^{-1}B") + " ?", fl(X), M(mt(X)) + ".")],
          traps: [TP(fl(W), "C'est " + M("B \\cdot A^{-1}") + " : on multiplie " + M("A \\cdot X = B") + " par " + M("A^{-1}") + " à GAUCHE, " + M("X = A^{-1}B") + "."), TP(fl(mul(A, B)), "On multiplie par l'inverse " + M("A^{-1}") + ", pas par " + M("A") + ".")] }); } return null; };
  /* 4. Probabilités et statistique (E-4.4-3, M13 Ex.6d : espérance de gain) : deux boules sans remise, gain net */
  const gainUrne = () => { for (let t = 0; t < 40; t++) { const r = ri(2, 5), b = ri(2, 5), n = r + b, N = Cn(n, 2), G2 = pk([10, 12, 15, 20]), G1 = pk([2, 3, 4, 5]), m = pk([3, 4, 5, 6]);
      const P2 = Cn(r, 2) / N, P1 = (r * b) / N, v = G2 * P2 + G1 * P1 - m; if (Math.abs(v) < 0.05 || Math.round(v * N) !== r9(v * N)) continue;
      return Qv("Une urne contient " + M(r) + " boules rouges et " + M(b) + " blanches. On paie " + M(m) + " CHF pour tirer deux boules sans remise ; on reçoit " + M(G2) + " CHF si les deux sont rouges, " + M(G1) + " CHF si une seule est rouge, rien sinon. Espérance du gain net (en CHF, valeur exacte) ?", v,
        M("P(2R) = \\frac{" + Cn(r, 2) + "}{" + N + "}") + ", " + M("P(1R) = \\frac{" + r * b + "}{" + N + "}") + " ; " + M("E = " + G2 + " \\cdot \\frac{" + Cn(r, 2) + "}{" + N + "} + " + G1 + " \\cdot \\frac{" + r * b + "}{" + N + "} - " + m + " = " + rT(v)) + " CHF.",
        { ctx: "esperance", guide: [GS("Nombre de paires de boules (" + M("C(" + n + " ; 2)") + ") ?", N, M(N) + "."), GS(M("P") + "(deux rouges) ?", P2, M("\\frac{" + Cn(r, 2) + "}{" + N + "}") + "."), GS(M("P") + "(une seule rouge) ?", P1, M("\\frac{" + r * b + "}{" + N + "}") + "."), GS("Espérance du gain net ?", v, M(rT(v)) + " CHF.")],
          traps: [TR(v + m, "Gain NET : retranche la mise de " + m + " CHF."), TR(G2 * (r / n) ** 2 + G1 * ((2 * r * b) / (n * n)) - m, "Tirage SANS remise : la deuxième boule se tire parmi " + M(n - 1) + "."), TR(G2 * P2 + G1 * (P1 / 2) - m, "Une seule rouge : rouge puis blanche OU blanche puis rouge, " + M(r * b) + " paires.")] }); } return null; };
  /* 10.12 (/contenu, « Je sais… » de 4e MA2 « étudier une fonction définie par une intégrale ») : F(x) = ∫ₐˣ f(t) dt, théorème
     fondamental (F' = f), valeur de F, borne composée (G(x) = ∫₀^{x²} f), extremum de F au changement de signe de f. */
  const pT4 = (cs, v = "t") => { const d = cs.length - 1; let s = ""; cs.forEach((c, i) => { const e = d - i; if (!c) return; const a = Math.abs(c), co = a === 1 && e ? "" : String(a); s += (s ? (c < 0 ? " - " : " + ") : c < 0 ? "-" : "") + co + (e ? v + (e > 1 ? "^" + e : "") : ""); }); return s || "0"; };
  const ev4 = (cs, x) => cs.reduce((a, c) => a * x + c, 0);
  const fintDerivee = () => { const cs = [nz(-3, 3), nz(-5, 5), nz(-6, 6)], a = ri(-2, 2), x0 = ri(-3, 3), v = ev4(cs, x0); if (x0 === a || !v) return null;
    return Qv("On pose " + M("F(x) = \\int_{" + a + "}^{x} (" + pT4(cs) + ")\\,dt") + ". Calcule " + M("F'(" + x0 + ")") + ".", v,
      "Théorème fondamental : " + M("F'(x) = " + pT4(cs, "x")) + " (inutile de calculer l'intégrale). " + M("F'(" + x0 + ") = " + v) + ".",
      { ctx: "fint-derivee", guide: [GS("Théorème fondamental : " + M("F'(x)") + " est la fonction sous l'intégrale, évaluée en " + M("x") + ". Coefficient de " + M("x^2") + " dans " + M("F'(x)") + " ?", cs[0], M(cs[0]) + "."), GS("Valeur de " + M("F'(" + x0 + ")") + " ?", v, M(v) + ".")],
        traps: [TR(v - ev4(cs, a), "On n'enlève pas " + M("f(" + a + ")") + " : " + M("F'(x) = f(x)") + "."), TR(r9(cs[0] * x0 ** 3 / 3 + cs[1] * x0 * x0 / 2 + cs[2] * x0 - (cs[0] * a ** 3 / 3 + cs[1] * a * a / 2 + cs[2] * a)), "C'est " + M("F(" + x0 + ")") + " ; on demande la DÉRIVÉE " + M("F'(" + x0 + ")") + ".")] }); };
  const fintValeur = () => { const p = nz(-3, 3) * 3, q = nz(-4, 4) * 2, r = nz(-5, 5), a = pk([0, 1]), x0 = pk([2, 3, -1]), Pr = (x) => (p / 3) * x ** 3 + (q / 2) * x * x + r * x, v = r9(Pr(x0) - Pr(a)); if (!v || x0 === a) return null;
    return Qv("On pose " + M("F(x) = \\int_{" + a + "}^{x} (" + pT4([p, q, r]) + ")\\,dt") + ". Calcule " + M("F(" + x0 + ")") + ".", v,
      "Une primitive : " + M("P(t) = " + pT4([p / 3, q / 2, r, 0]) + "") + ". " + M("F(" + x0 + ") = P(" + x0 + ") - P(" + a + ") = " + r9(Pr(x0)) + (Pr(a) < 0 ? " + " + r9(-Pr(a)) : " - " + r9(Pr(a))) + " = " + v) + ".",
      { ctx: "fint-valeur", guide: [GS(M("P(" + x0 + ")") + " ?", r9(Pr(x0)), M(r9(Pr(x0))) + "."), GS(M("P(" + a + ")") + " ?", r9(Pr(a)), M(r9(Pr(a))) + "."), GS(M("F(" + x0 + ")") + " ?", v, M(v) + ".")],
        traps: [TR(p * x0 * x0 + q * x0 + r, "C'est " + M("F'(" + x0 + ") = f(" + x0 + ")") + " ; on demande " + M("F(" + x0 + ")") + "."), TR(r9(Pr(x0)), "Retranche la primitive à la borne " + M(a) + "."), TR(-v, "Borne du haut moins borne du bas.")] }); };
  const fintCompose = () => { const cs = [nz(-3, 3), nz(-4, 4)], x0 = pk([1, 2, -1, -2]), u = x0 * x0, f = ev4(cs, u), v = 2 * x0 * f; if (!f) return null;
    return Qv("On pose " + M("G(x) = \\int_{0}^{x^2} (" + pT4(cs) + ")\\,dt") + ". Calcule " + M("G'(" + x0 + ")") + ".", v,
      M("G(x) = F(x^2)") + " avec " + M("F'(u) = " + pT4(cs, "u")) + " : dérivée d'une composée, " + M("G'(x) = 2x \\cdot f(x^2)") + ". " + M("G'(" + x0 + ") = 2 \\cdot " + (x0 < 0 ? "(" + x0 + ")" : x0) + " \\cdot f(" + u + ") = " + 2 * x0 + " \\cdot " + (f < 0 ? "(" + f + ")" : f) + " = " + v) + ".",
      { ctx: "fint-composee", guide: [GS(M("f(x^2)") + " en " + M("x = " + x0) + ", soit " + M("f(" + u + ")") + " ?", f, M(f) + "."), GS("Dérivée intérieure " + M("2x") + " en " + M(x0) + " ?", 2 * x0, M(2 * x0) + "."), GS(M("G'(" + x0 + ")") + " ?", v, M(v) + ".")],
        traps: [TR(f, "Borne composée : multiplie par la dérivée de " + M("x^2") + ", soit " + M("2x") + "."), TR(ev4(cs, x0), "On évalue " + M("f") + " en " + M("x^2 = " + u) + ", pas en " + M(x0) + "."), TR(2 * x0 * ev4(cs, x0), "La fonction sous l'intégrale est évaluée en " + M("x^2") + ".")] }); };
  const fintExtremum = () => { const p = ri(-4, 3), q = p + ri(1, 5), mx = R.rand() < 0.5, k = mx ? 1 : -1, cs = [k, -k * (p + q), k * p * q];
    return Qv("On pose " + M("F(x) = \\int_{0}^{x} (" + pT4(cs) + ")\\,dt") + ". En quelle valeur de " + M("x") + " la fonction " + M("F") + " admet-elle un " + (mx ? "maximum" : "minimum") + " local ?", p,
      M("F'(x) = " + pT4(cs, "x") + " = " + (k < 0 ? "-" : "") + "(x" + sg(-p) + ")(x" + sg(-q) + ")") + ". " + (mx ? "Coefficient dominant positif : " + M("F'") + " est positive avant " + M(p) + ", négative entre " + M(p) + " et " + M(q) + " : maximum local en " + M("x = " + p) + "." : "Coefficient dominant négatif : " + M("F'") + " est négative avant " + M(p) + ", positive entre " + M(p) + " et " + M(q) + " : minimum local en " + M("x = " + p) + "."),
      { ctx: "fint-extremum", guide: [GS("Plus petite racine de " + M("F'(x)") + " ?", p, M(p) + "."), GS("Signe de " + M("F'") + " juste avant (1 pour +, −1 pour −) ?", k, k > 0 ? "Positif." : "Négatif."), GS((mx ? "Maximum" : "Minimum") + " local en ?", p, M("x = " + p) + ".")],
        traps: [TR(q, "En " + M(q) + ", " + M("F'") + " passe de " + (mx ? "− à +" : "+ à −") + " : c'est un " + (mx ? "minimum" : "maximum") + "."), TR((p + q) / 2, "C'est l'extremum de " + M("F'") + ", pas de " + M("F") + " : cherche où " + M("F' = f") + " change de signe.")] }); };
  reg(15, { aireint: { 3: [ippAire] }, etudelnexp: { 3: [extremumExp] }, matrices: { 3: [eqMatrice] }, varalea: { 3: [gainUrne] }, integrale: { 2: [fintDerivee, fintValeur], 3: [fintCompose, fintExtremum, fintValeur] } });
})();
// @chapitre - — 14.12 (/contenu, synthèse b4) : indices propres aux formes de 4e (indicesForme, « seul: 15 » : morceau 15o)
/* 14.12 (/contenu, synthèse b4) : indice propre à chaque forme (indicesForme, src/generators.js) : premier pas de CETTE question, sans calcul tout fait ni résultat. */
indicesForme("appllin", {
  "composantes-vers-canonique": "Les composantes dans la base donnent une combinaison des deux vecteurs de base : calcule-la coordonnée par coordonnée.",
  "det-nul": "Noyau non réduit à zéro : la matrice n'est pas inversible, son déterminant est nul.",
  "image": "L'image est engendrée par les colonnes de la matrice : elles sont proportionnelles, une seule suffit à donner la direction.",
  "noyau": "Résous \\(A \\cdot v = 0\\) : les deux lignes donnent la même équation, elle fixe le rapport entre les deux composantes.",
  "composantes": "Écris w = α·u + β·v coordonnée par coordonnée : un système de deux équations.",
  "image-appartient": "L'image est la droite dirigée par une colonne de la matrice : le vecteur doit lui être colinéaire.",
  "parametre-noyau": "Commence par la valeur du paramètre qui annule le déterminant, puis résous « matrice × vecteur = 0 ».",
  "changement-base": "Les composantes donnent une combinaison des vecteurs de la première base ; calcule ce vecteur, puis exprime-le dans l'autre base.",
  "image-par-base": "Écris le vecteur comme combinaison des deux vecteurs dont l'image est connue, puis utilise la linéarité.",
}, { seul: 15 });
indicesForme("bases", {
  "composantes-plan": "Écris le vecteur comme α·u + β·v coordonnée par coordonnée : un système de deux équations.",
  "dimension": "Cherche si un des vecteurs est combinaison des autres (déterminant ou échelonnement) : combien sont indépendants ?",
  "liee-plan": "Deux vecteurs du plan sont liés si leur déterminant est nul (coordonnées proportionnelles).",
  "sous-espace": "Un sous-espace contient 0 et est stable par addition et par multiplication par un nombre : teste chaque ensemble.",
  "vers-usuelle": "Calcule α·u + β·v coordonnée par coordonnée.",
  "changement-base": "Calcule d'abord le vecteur dans la base usuelle, puis exprime-le dans la nouvelle base.",
  "combinaison-coplanaire": "Écris w = α·u + β·v : trois équations à deux inconnues ; résous avec deux, vérifie avec la troisième.",
  "composantes-espace": "Écris le vecteur comme combinaison des trois vecteurs de base : un système de trois équations.",
  "liee-espace": "Trois vecteurs de l'espace sont liés si le déterminant de la matrice qu'ils forment est nul.",
  "appartenance": "Écris le vecteur comme combinaison des vecteurs générateurs ; deux équations donnent les coefficients, la troisième donne r.",
}, { seul: 15 });
indicesForme("geoesp", {
  "diag-cube": "Calcule d'abord la diagonale d'une face (Pythagore), puis la grande diagonale dans un triangle rectangle qui la contient.",
  "diag-pave": "Calcule d'abord la diagonale de la base, puis utilise le triangle rectangle formé avec l'arête verticale.",
  "perspective-dessin": "En perspective cavalière, seules les arêtes fuyantes sont réduites par le coefficient ; les autres restent en vraie grandeur.",
  "perspective-reelle": "Les arêtes fuyantes du dessin sont réduites : pour retrouver la vraie longueur, fais l'opération inverse.",
  "section-triangle": "Les côtés de la section sont des diagonales de faces : quelle sorte de triangle obtiens-tu ?",
  "vol-pyr-apotheme": "Trouve la hauteur de la pyramide dans le triangle rectangle formé par la hauteur, l'apothème et la demi-base.",
  "angle-arete-base": "L'angle se lit dans le triangle rectangle formé par la hauteur, l'arête et la demi-diagonale de la base.",
  "angle-diag-base": "L'angle se lit dans le triangle rectangle formé par la diagonale, sa projection sur la base et l'arête verticale.",
  "section-diagonale": "La section est un rectangle : un côté est une arête verticale, l'autre la diagonale de la base.",
  "tronc-cone": "La section parallèle donne un petit cône semblable : quel est le rapport de réduction ? Les volumes sont multipliés par son cube.",
  "angle-faces": "L'angle se lit dans le triangle rectangle formé par la hauteur, l'apothème et le segment qui joint le centre au milieu d'un côté.",
  "section-hexagone": "La section est un hexagone régulier : la longueur de son côté est la moitié d'une diagonale de face.",
  "section-parallele-pyr": "La section parallèle à la base est une réduction de la base : quel est le rapport des hauteurs ?",
}, { seul: 15 });
indicesForme("matrices", {
  "combinaison": "Multiplie chaque matrice par son coefficient, puis additionne coefficient par coefficient.",
  "determinant": "Déterminant d'une matrice 2 × 2 : produit de la diagonale principale moins produit de l'autre diagonale.",
  "matrice-vecteur": "Chaque composante du résultat : une ligne de la matrice multipliée terme à terme par le vecteur, puis additionnée.",
  "non-inversible": "Une matrice n'est pas inversible si son déterminant est nul : écris-le en fonction de m.",
  "produit": "Coefficient (i ; j) du produit : la ligne i de A multipliée terme à terme par la colonne j de B, puis additionnée.",
  "carre": "Multiplie la matrice par elle-même : chaque coefficient est une ligne fois une colonne.",
  "det-produit": "Le déterminant d'un produit est le produit des déterminants.",
  "inverse": "Pour une matrice 2 × 2 : échange les coefficients de la diagonale, change le signe des autres, puis divise par le déterminant.",
  "puissance-cisaillement": "Calcule A², puis A³ : quelle régularité vois-tu dans le coefficient en haut à droite ?",
  "cramer": "Calcule d'abord le déterminant du système, puis ceux obtenus en remplaçant une colonne par le second membre.",
  "det-inverse": "Le produit d'une matrice et de son inverse est l'identité : que vaut le produit de leurs déterminants ?",
  "det-multiple": "Multiplier une matrice 2 × 2 par un nombre multiplie chacune de ses deux lignes par ce nombre : le déterminant est multiplié par son carré.",
  "equation-matricielle": "Isole la matrice inconnue en multipliant par l'inverse de A, du bon côté (l'ordre compte).",
}, { seul: 15 });
indicesForme("syslin", {
  "cramer-x": "Calcule le déterminant du système, puis celui obtenu en remplaçant la colonne des x par le second membre.",
  "determinant-Dx": "D_x : remplace la colonne des coefficients de x par les seconds membres, puis calcule le déterminant.",
  "determinant-Dy": "D_y : remplace la colonne des coefficients de y par les seconds membres, puis calcule le déterminant.",
  "det-systeme": "Le déterminant du système est celui de la matrice des coefficients de x et y.",
  "parametre-m": "Pas de solution unique : le déterminant du système est nul ; écris-le en fonction de m.",
  "cramer-y": "Calcule le déterminant du système, puis celui obtenu en remplaçant la colonne des y par le second membre.",
  "det3": "Développe selon une ligne ou une colonne (choisis-en une avec des zéros), ou utilise la règle de Sarrus.",
  "inverse": "Calcule l'inverse de la matrice 2 × 2 (déterminant d'abord), puis multiplie-le par la colonne des seconds membres.",
  "probleme-fleurs": "Choisis deux inconnues (nombre de chaque sorte) : une équation pour le nombre total, une pour le prix total.",
  "cramer3": "Calcule le déterminant du système 3 × 3, puis ceux obtenus en remplaçant une colonne par les seconds membres.",
  "infinite": "Infinité de solutions : les deux équations sont proportionnelles, y compris les seconds membres.",
  "probleme-billets": "Choisis deux inconnues (nombre de chaque sorte) : une équation pour le nombre total, une pour la recette.",
  "probleme-plateaux": "Choisis deux inconnues (nombre de chaque sorte) : une équation pour le nombre total, une pour le prix total.",
}, { seul: 15 });
indicesForme("translin", {
  "aire-image": "Une application linéaire multiplie les aires par la valeur absolue de son déterminant.",
  "homothetie": "Une homothétie de centre O multiplie chaque coordonnée par le rapport.",
  "image-point": "Multiplie la matrice par le vecteur des coordonnées du point.",
  "rot-90": "Cherche l'image des deux vecteurs de base par cette rotation : ce sont les colonnes de la matrice.",
  "rot90": "Cherche l'image des deux vecteurs de base par cette rotation : ce sont les colonnes de la matrice.",
  "symdiag": "La symétrie d'axe y = x échange les deux vecteurs de base : que devient chaque point ?",
  "antecedent": "Pose P = (x ; y) et écris l'égalité matrice × P = Q : un système de deux équations.",
  "colonnes": "Les images des vecteurs de base sont les colonnes de la matrice ; puis multiplie par le point.",
  "composition": "Appliquer f puis g, c'est multiplier par la matrice de g fois celle de f (dans cet ordre).",
  "projection-droite": "Multiplie la matrice par le vecteur des coordonnées du point (sans oublier le facteur devant).",
  "rotation-angle": "Matrice d'une rotation d'angle θ : cos θ et sin θ ; écris l'abscisse de l'image avec ces deux valeurs.",
  "aire-composee": "Chaque transformation multiplie l'aire par la valeur absolue de son déterminant.",
  "aire-parametre": "L'aire est multipliée par le déterminant : écris-le en fonction de k, puis résous.",
}, { seul: 15 });
