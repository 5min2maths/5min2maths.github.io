
(function () {
if (typeof C34C15 === "undefined") return;
const { r6, fT, fS, QN, QR, QX, QSet, QP, GR, GX, GSet, GP, TX, pk, ri, nz, TR, TSt, TP, sg, nb2, piS, piT, P2, lin, Cb, mX, mul, det, choose, L15, T15, C15L, prof15, C15, add, pool, old, sok, ren, __reg } = C34C15;
const __L0 = new Set(Object.keys(L15)), __T0 = new Set(Object.keys(T15));



const puissNeg = () => { const a = pk([3, 6, 9, -3, -6]), b = pk([4, 8, 16, -8, -4]), v = (7 * a) / 3 + (3 * b) / 8;
return QN("Soit " + M("F") + " la primitive de " + M("f(x) = " + fT(a) + "x^2 " + (b < 0 ? "-" : "+") + " \\frac{" + Math.abs(b) + "}{x^3}") + " (pour " + M("x > 0") + ") telle que " + M("F(1) = 0") + ". Calcule " + M("F(2)") + ".", v,
M("\\frac{" + Math.abs(b) + "}{x^3} = " + Math.abs(b) + "x^{-3}") + " a pour primitive " + M(Math.abs(b) + " \\cdot \\frac{x^{-2}}{-2} = -\\frac{" + Math.abs(b) / 2 + "}{x^2}") + ". Donc " + M("F(x) = " + fT(a / 3) + "x^3 " + (b < 0 ? "+" : "-") + " \\frac{" + fT(Math.abs(b) / 2) + "}{x^2} + C") + ", " + M("F(1) = 0") + " donne " + M("C = " + fT(-(a / 3 - b / 2))) + ", et " + M("F(2) = " + fT(v)) + ".",
{ ctx: "puissance-negative", guide: [GX("Une primitive de " + M("x^{-3}") + " ?", "-1/(2x^2)", M("\\frac{x^{-2}}{-2} = -\\frac{1}{2x^2}") + "."), GR("Constante " + M("C") + " ?", -(a / 3 - b / 2), M(fT(-(a / 3 - b / 2))) + "."), GR(M("F(2)") + " ?", v, M(fT(v)) + ".")],
traps: [TR((8 * a) / 3 - b / 8, "N'oublie pas la constante fixée par F(1) = 0."), TR((7 * a) / 3 - (3 * b) / 8, "La primitive de x⁻³ est x⁻²/(−2) : attention au signe."), TR((7 * a) / 3 + (15 * b) / 64, "L'exposant AUGMENTE : x⁻³ devient x⁻², pas x⁻⁴.")] }); };

const affineNeg = () => { const c = pk([1, 2]), k = pk([2, 3, 4]), n = pk([2, 3, 4, 5]), D = k * (n + 1), v = -(c ** (n + 1)) / D; if (Math.abs(v) < 0.1 || Math.abs(v) > 30) return null;
return QN("Soit " + M("F") + " la primitive de " + M("f(x) = (" + c + " - " + k + "x)^{" + n + "}") + " qui s'annule en " + M("x = " + fT(c / k)) + ". Calcule " + M("F(0)") + ".", v,
M("F(x) = \\frac{(" + c + " - " + k + "x)^{" + (n + 1) + "}}{-" + k + " \\cdot " + (n + 1) + "} = -\\frac{(" + c + " - " + k + "x)^{" + (n + 1) + "}}{" + D + "}") + " (on divise par la dérivée " + M("-" + k) + " de " + M(c + " - " + k + "x") + ") ; elle s'annule bien en " + M(fT(c / k)) + ". " + M("F(0) = -\\frac{" + c ** (n + 1) + "}{" + D + "} = " + fT(v)) + ".",
{ ctx: "affine-negative", guide: [GR("Par quel nombre divise-t-on " + M("(" + c + " - " + k + "x)^{" + (n + 1) + "}") + " (nouvel exposant × dérivée de " + M(c + " - " + k + "x") + ") ?", -D, M((n + 1) + " \\cdot (-" + k + ") = " + -D) + "."), GR(M("F(0)") + " ?", v, M(fT(v)) + ".")],
traps: [TR(-v, "La dérivée de " + c + " − " + k + "x est −" + k + " : la primitive change de signe."), TR(-(c ** (n + 1)) / (n + 1), "Il faut aussi diviser par " + k + " (dérivée de l'intérieur, au signe près)."), TR(-(c ** (n + 1)) / (k * n), "On divise par le NOUVEL exposant " + (n + 1) + ".")] }); };

const trigExp = () => { const m = pk([2, 3, 4, 6]), a = pk([2, 3, 4, -2]), k = pk([2, 3, 5]), c = pk([1, 2, 3, 4, 5, 6]), am = a * m, ck = c / k; if (c % k === 0) return null;
const ans = (am === 1 ? "" : fS(am) + "*") + "sin(x/" + m + ") + " + fS(ck) + "*(exp(" + k + "x) - 1)";
return QX("Donne la primitive " + M("F") + " de " + M("f(x) = " + fT(a) + "\\cos\\left(\\frac{x}{" + m + "}\\right) + " + (c === 1 ? "" : c) + "e^{" + k + "x}") + " qui vérifie " + M("F(0) = 0") + ".", ans,
"Une primitive de " + M("\\cos\\left(\\frac{x}{" + m + "}\\right)") + " est " + M(m + "\\sin\\left(\\frac{x}{" + m + "}\\right)") + " (on divise par " + M("\\frac{1}{" + m + "}") + ") et une primitive de " + M("e^{" + k + "x}") + " est " + M("\\frac{1}{" + k + "}e^{" + k + "x}") + ". " + M("F(x) = " + fT(am) + "\\sin\\left(\\frac{x}{" + m + "}\\right) + " + fT(ck) + "e^{" + k + "x} + C") + " et " + M("F(0) = " + fT(ck) + " + C = 0") + " : " + M("C = " + fT(-ck)) + ", donc " + M("F(x) = " + fT(am) + "\\sin\\left(\\frac{x}{" + m + "}\\right) + " + fT(ck) + "\\left(e^{" + k + "x} - 1\\right)") + ".",
{ ctx: "trig-exp", guide: [GX("Une primitive de " + M(fT(a) + "\\cos\\left(\\frac{x}{" + m + "}\\right)") + " ?", fS(am) + "*sin(x/" + m + ")", M(fT(am) + "\\sin\\left(\\frac{x}{" + m + "}\\right)") + "."), GX("Une primitive de " + M((c === 1 ? "" : c) + "e^{" + k + "x}") + " ?", fS(ck) + "*exp(" + k + "x)", M(fT(ck) + "e^{" + k + "x}") + "."), GX(M("F(x)") + " (avec " + M("F(0) = 0") + ") ?", ans, M(fT(am) + "\\sin\\left(\\frac{x}{" + m + "}\\right) + " + fT(ck) + "\\left(e^{" + k + "x} - 1\\right)") + ".")],
traps: [TX(fS(a / m) + "*sin(x/" + m + ") + " + fS(ck) + "*(exp(" + k + "x) - 1)", "La dérivée de x/" + m + " est 1/" + m + " : on DIVISE par 1/" + m + ", donc on multiplie par " + m + "."), TX(fS(am) + "*sin(x/" + m + ") + " + fS(ck) + "*exp(" + k + "x)", "Avec F(0) = 0, il faut une constante (car e⁰ = 1)."), TX(fS(-am) + "*sin(x/" + m + ") + " + fS(ck) + "*(exp(" + k + "x) - 1)", "La primitive de cos est sin (sans signe −).")] }); };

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



const sinPuiss = () => { const n = pk([2, 3, 4]), up = pk(["2", "6"]), a = (n + 1) * pk([1, 2, 3]), s = up === "2" ? 1 : 0.5, v = (a / (n + 1)) * s ** (n + 1);
const ub = up === "2" ? "\\frac{\\pi}{2}" : "\\frac{\\pi}{6}";
return QN("Calcule " + M("\\int_0^{" + ub + "} " + a + "\\cos(x)\\sin^{" + n + "}(x)\\,dx") + ".", v,
M(a + "\\cos(x)\\sin^{" + n + "}(x)") + " est de la forme " + M("c \\cdot u' u^{" + n + "}") + " avec " + M("u = \\sin x") + " : une primitive est " + M(fT(a / (n + 1)) + "\\sin^{" + (n + 1) + "}(x)") + ". " + M("\\sin\\left(" + ub + "\\right) = " + fT(s)) + " et " + M("\\sin 0 = 0") + " : l'intégrale vaut " + M(fT(a / (n + 1)) + " \\cdot " + (s === 1 ? "1" : "\\left(\\frac{1}{2}\\right)^{" + (n + 1) + "}") + " = " + fT(v)) + ".",
{ ctx: "u-prime-u-n", guide: [GX("Une primitive de " + M(a + "\\cos(x)\\sin^{" + n + "}(x)") + " ?", fS(a / (n + 1)) + "*sin(x)^" + (n + 1), M(fT(a / (n + 1)) + "\\sin^{" + (n + 1) + "}(x)") + "."), GR("Valeur de " + M("\\sin\\left(" + ub + "\\right)") + " ?", s, M(fT(s)) + "."), GR("Intégrale ?", v, M(fT(v)) + ".")],
traps: [TR(a * s ** (n + 1), "On divise par le nouvel exposant " + (n + 1) + "."), TR((a / n) * s ** n, "L'exposant augmente : \\(\\sin^{" + n + "}\\) devient \\(\\sin^{" + (n + 1) + "}\\)."), TR(-v, "La dérivée de sin est cos : pas de signe −.")] }); };

const nombreC = () => { for (let t = 0; t < 60; t++) { const a = pk([3, 6, -3]), b = nz(-6, 6), c = ri(-4, 6), L = pk([2, 3]);
const I = (a * L ** 3) / 3 + (b * L * L) / 2 + c * L, m = I / L, D = b * b - 4 * a * (c - m); if (D <= 0) continue; const s = Math.sqrt(D), r1 = (-b - s) / (2 * a), r2 = (-b + s) / (2 * a);
const ins = [r1, r2].filter((r) => r > 0.05 && r < L - 0.05); if (ins.length !== 1 || Number.isInteger(r6(ins[0] * 10))) continue; const cc = ins[0], other = cc === r1 ? r2 : r1;
return QR("Théorème de la moyenne : trouve le nombre " + M("c") + " de " + M("[0 \\,;\\, " + L + "]") + " tel que " + M("g(c)") + " soit la valeur moyenne de " + M("g(x) = " + P2([a, b, c])) + " sur " + M("[0 \\,;\\, " + L + "]") + " (arrondi au centième).", cc, 0.01,
"Valeur moyenne : " + M("m = \\frac{1}{" + L + "}\\int_0^{" + L + "} g(x)\\,dx = \\frac{" + fT(I) + "}{" + L + "} = " + fT(m)) + ". On résout " + M("g(c) = " + fT(m)) + " : " + M(P2([a, b, c - m], "c") + " = 0") + ", d'où " + M("c \\approx " + nb2(+r1.toFixed(2))) + " ou " + M("c \\approx " + nb2(+r2.toFixed(2))) + ". Seul " + M("c \\approx " + nb2(+cc.toFixed(2))) + " est dans " + M("[0 \\,;\\, " + L + "]") + ".",
{ ctx: "nombre-c", guide: [GR(M("\\int_0^{" + L + "} g(x)\\,dx") + " ?", I, M(fT(I)) + "."), GR("Valeur moyenne " + M("m") + " ?", m, M(fT(m)) + "."), GR(M("c") + " dans " + M("[0 \\,;\\, " + L + "]") + " (au centième) ?", cc, M(nb2(+cc.toFixed(2))) + ".", 0.01)],
traps: [TR(m, "C'est la valeur moyenne m ; on cherche l'abscisse c où g(c) = m."), TR(other, "Cette solution n'est pas dans [0 ; " + L + "]."), TR(L / 2, "c n'est pas forcément le milieu de l'intervalle.")] }); } return null; };
add("integrale", 1, [old("integrale", 2, ["moyenne"]), old("integrale", 1, ["aire-trapeze", "constante"]), old("integrale", 1, ["polynome"]), old("integrale", 1, ["chasles", "bornes-inversees"]), old("integrale", 1, ["linearite"]), old("integrale", 2, ["sinus"])]);
add("integrale", 2, [old("integrale", 2, ["racine", "inverse-carre"]), old("integrale", 2, ["cosinus-constante", "cosinus-2x"]), old("integrale", 2, ["moyenne", "moyenne-temperature"]), sinPuiss, old("integrale", 3, ["freinage"])]);
add("integrale", 3, [old("integrale", 3, ["affine-puissance"]), sinPuiss, nombreC, old("integrale", 3, ["debit"]), old("integrale", 3, ["borne-quadratique", "borne-cube"])]);
T15.integrale = [["Intégrale et aire ; propriétés (Chasles, linéarité)", ["aire-trapeze", "constante", "chasles", "bornes-inversees", "linearite"]], ["Calculer une intégrale avec une primitive", ["polynome", "racine", "inverse-carre", "cosinus-constante", "sinus", "cosinus-2x", "affine-puissance", "u-prime-u-n"]],
["Valeur moyenne ; théorème de la moyenne", ["moyenne", "moyenne-temperature", "nombre-c"]], ["Problèmes (vitesse, débit, borne inconnue)", ["freinage", "debit", "borne-quadratique", "borne-cube"]]];
C15L.integrale = ["Aire, Chasles, linéarité, polynômes, sinus, valeur moyenne", "Racines, cos, valeur moyenne, cos · sinⁿ, freinage", "Composée affine, cos · sinⁿ, nombre c de la moyenne, débit, borne"];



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


const anneauRacine = () => { const a = pk([2, 3, 4, 6]), c = (a ** 3) / 6;
return QN("Le domaine compris entre les courbes " + M("y = \\sqrt{" + a + "x}") + " et " + M("y = x") + " (pour " + M("0 \\leq x \\leq " + a) + ") tourne autour de l'axe des abscisses. Calcule le volume du solide obtenu (valeur exacte).", c * Math.PI,
"Sur " + M("[0 \\,;\\, " + a + "]") + ", " + M("\\sqrt{" + a + "x} \\geq x") + " (elles se coupent en 0 et en " + M(a) + "). Volume " + M("= \\pi\\int_0^{" + a + "} \\left(" + a + "x - x^2\\right) dx = \\pi\\left(" + fT((a ** 3) / 2) + " - " + fT((a ** 3) / 3) + "\\right) = " + piT(c)) + ".",
{ ctx: "anneau-racine", canon: piS(c), guide: [GR("Abscisse du second point d'intersection ?", a, M(a) + "."), GR(M("\\int_0^{" + a + "} " + a + "x\\,dx") + " ?", (a ** 3) / 2, M(fT((a ** 3) / 2)) + "."), GR(M("\\int_0^{" + a + "} x^2\\,dx") + " ?", (a ** 3) / 3, M(fT((a ** 3) / 3)) + "."), GR("Volume ?", c * Math.PI, M(piT(c)) + ".")],
traps: [TR((Math.PI * a ** 3) / 30, "On soustrait les CARRÉS (f² − g²), pas le carré de la différence (f − g)²."), TR((Math.PI * a ** 3) / 2, "Il faut retirer le volume engendré par y = x (le trou)."), TR(c, "N'oublie pas le facteur π.")] }); };

const oeuf = () => { const [cn, cd] = pk([[1, 4], [1, 2], [1, 3]]), L = pk([3, 4, 6]), c2 = (cn * cn) / (cd * cd), v = (c2 * L ** 4) / 12; if (TRX.den(r6(v)) > 40) return null;
const cT = "\\frac{" + cn + "}{" + cd + "}";
return QN("En tournant autour de l'axe des abscisses, le graphe de " + M("f(x) = " + cT + "\\sqrt{x^2(" + L + " - x)}") + " entre " + M("x = 0") + " et " + M("x = " + L) + " engendre un solide en forme d'œuf. Calcule son volume (valeur exacte).", v * Math.PI,
M("f(x)^2 = " + fT(c2) + "\\left(" + L + "x^2 - x^3\\right)") + ". Volume " + M("= \\pi \\cdot " + fT(c2) + "\\int_0^{" + L + "} \\left(" + L + "x^2 - x^3\\right) dx = \\pi \\cdot " + fT(c2) + "\\left(" + fT(L ** 4 / 3) + " - " + fT(L ** 4 / 4) + "\\right) = " + piT(v)) + ".",
{ ctx: "oeuf", canon: piS(v), guide: [GX("Développe " + M("f(x)^2") + ".", "(" + fS(c2 * L) + ")*x^2 - (" + fS(c2) + ")*x^3", M(fT(c2 * L) + "x^2 - " + fT(c2) + "x^3") + "."), GR(M("\\int_0^{" + L + "} \\left(" + L + "x^2 - x^3\\right) dx") + " ?", L ** 4 / 12, M(fT(L ** 4 / 12)) + "."), GR("Volume ?", v * Math.PI, M(piT(v)) + ".")],
traps: [TR((Math.PI * L ** 4) / 12, "f(x)² contient aussi le facteur (" + cn + "/" + cd + ")² = " + fS(c2) + "."), TR(v, "N'oublie pas le facteur π."), TR((Math.PI * cn * L ** 4) / (12 * cd), "On élève f au carré : le coefficient devient (" + cn + "/" + cd + ")².")] }); };
add("volrev", 1, [old("volrev", 1, ["cylindre"]), old("volrev", 1, ["cone"]), old("volrev", 1, ["paraboloide"]), old("volrev", 2, ["corolle"]), old("volrev", 3, ["parametre-cone"])]);
add("volrev", 2, [old("volrev", 1, ["tronc-cone"]), old("volrev", 2, ["boule", "demi-boule"]), old("volrev", 2, ["trompette"]), anneauRacine, old("volrev", 3, ["parametre-borne"])]);
add("volrev", 3, [old("volrev", 3, ["anneau"]), old("volrev", 3, ["vase"]), oeuf, old("volrev", 3, ["parametre-borne"]), anneauRacine]);
T15.volrev = [["Cône, cylindre, tronc de cône", ["cylindre", "cone", "tronc-cone"]], ["Volume par l'intégrale π∫f(x)² dx", ["paraboloide", "corolle", "boule", "demi-boule", "trompette", "vase", "oeuf"]],
["Domaine entre deux courbes (solide creux)", ["anneau", "anneau-racine"]], ["Volume avec un paramètre", ["parametre-borne", "parametre-cone"]]];
C15L.volrev = ["Cylindre, cône, paraboloïde, corolle, paramètre", "Tronc de cône, boule, trompette, solide creux, paramètre", "Solide creux, vase, œuf (√(x²(L − x))), paramètre"];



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



const lnSurAffine = () => { const a = pk([2, 3, 4]), n = pk([1, 2, 3]), v = (n * n) / (2 * a); if (n === 1 && a === 2) return null;
return QN("Calcule " + M("\\int_0^{\\frac{e^{" + n + "} - 1}{" + a + "}} \\frac{\\ln(" + a + "x + 1)}{" + a + "x + 1}\\,dx") + " avec la substitution " + M("u = \\ln(" + a + "x + 1)") + ".", v,
M("u = \\ln(" + a + "x + 1)") + ", " + M("du = \\frac{" + a + "}{" + a + "x + 1}\\,dx") + " : l'intégrale devient " + M("\\frac{1}{" + a + "}\\int_0^{" + n + "} u\\,du = \\frac{1}{" + a + "} \\cdot \\frac{" + n * n + "}{2} = " + fT(v)) + " (bornes : " + M("x = 0 \\Rightarrow u = 0") + ", " + M("x = \\frac{e^{" + n + "} - 1}{" + a + "} \\Rightarrow u = " + n) + ").",
{ ctx: "ln-sur-affine", guide: [GR("Nouvelle borne supérieure (valeur de " + M("u") + ") ?", n, M(n) + "."), GR("Facteur devant " + M("\\int u\\,du") + " ?", 1 / a, M("\\frac{1}{" + a + "}") + " (car " + M("dx = \\frac{" + a + "x + 1}{" + a + "}\\,du") + ")."), GR("Intégrale ?", v, M(fT(v)) + ".")],
traps: [TR((n * n) / 2, "Comme du = " + a + "/(" + a + "x + 1) dx, il reste un facteur 1/" + a + "."), TR(n / a, "∫u du = u²/2."), TR(((Math.exp(n) - 1) / a) ** 2 / 2 / a, "Change aussi les bornes : u va de 0 à " + n + ".")] }); };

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

