
(function () {
if (typeof C34C15 === "undefined") return;
const { r6, fT, fS, QN, QR, QX, QSet, QP, GR, GX, GSet, GP, TX, pk, ri, nz, TR, TSt, TP, sg, nb2, piS, piT, P2, lin, Cb, mX, mul, det, choose, L15, T15, C15L, prof15, C15, add, pool, old, sok, ren, puissNeg, affineNeg, trigExp, lnAffine, sinPuiss, nombreC, troisCourbes, anneauRacine, oeuf, affineSin, lnSurAffine, r3, sinT, lnQuotient, deuxMesures, polyExp, gaussMax, verifPrim, xyPrime, eqMat, cisaillement, par0, projDroite, sevQ, stylos, miseEquitable, sommeDes, __reg } = C34C15;
const __L0 = new Set(Object.keys(L15)), __T0 = new Set(Object.keys(T15));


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

