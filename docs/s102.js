
(function () {
if (typeof C2C13 === "undefined") return;
const { r6, fT, fS, QN, QX, QSet, QP, QS, GR, GX, GSet, GP, TX, pk, ri, nz, TR, TP, g2, pt, par, tm, lin, red, exS, cerT, devT, TRIP, choose, L13, T13, C13L, C13, add, pool, old, oldT, perimetre, nature, distParam, TSt, gravite, interAxes, deuxPoints, vectDirCart, perpCart, concours, cr, equationC, posPoint, interAxeX, centreDev, paramC, posDroite, interDev, troisPoints, tangentAxe, interRed, interFrac, mediane, paraParam, triInt, orthocentre, circCentre, tanPtsHoriz, REPS, centreAxe, tanEquation, tanOblique, deuxAxes, pmul, prod, padd, ptrim, pval, pT, pS, pdiv, xm, plusP, xmS, DIVS, racineTest, divX2, quotReste, divDeg2Reste, restePuiss, resteDeux, horner2x, zerosT, evidenceZeros, produitNul, bicSimple, factComplet, deg4Rat, tricarree, factDeg4, comportement, signeIntervalle, zerosPointVal, deuxConditions, boite, OPS, OPT, NEG, ssT, evidence2, diffCarres, produit4, __reg } = C2C13;
const __L0 = new Set(Object.keys(L13)), __T0 = new Set(Object.keys(T13));

const QF = (q, ex, sol, o, form) => { const x = QX(q, ex, sol, o); if (x && form) x.spec = Object.assign({}, x.spec, { form }); return x; };
const fr = (n, d) => "\\frac{" + n + "}{" + d + "}";
const lnT = (a, b) => tm(a, "x", true) + tm(b, "", !a);
const lnS = (a, b) => (a === 1 ? "x" : a === -1 ? "-x" : a + "*x") + (b ? (b < 0 ? " - " + -b : " + " + b) : "");

const produitSimple = () => { for (let t = 0; t < 30; t++) { const a = nz(-6, 6), b = nz(-6, 6), c = nz(-6, 6); if (new Set([a, b, c, -a]).size < 4) continue;
return QF("Simplifie " + M(fr(pT([1, 0, -a * a]), xm(b).slice(1, -1) || "x") + " \\cdot " + fr(xm(b).slice(1, -1) || "x", xm(a).slice(1, -1))) + " (pour les valeurs de " + M("x") + " permises).", lnS(1, a),
M(pT([1, 0, -a * a]) + " = " + xm(a) + xm(-a)) + " ; on simplifie par " + M(xm(a)) + " et " + M(xm(b)) + " : il reste " + M(lnT(1, a)) + ".",
{ ctx: "produit-simple", guide: [GX("Factorise " + M(pT([1, 0, -a * a])), xmS(a) + "*" + xmS(-a), M(xm(a) + xm(-a)) + ".")], traps: [TX(lnS(1, -a), "Il reste le facteur " + M(xm(-a)) + ", pas " + M(xm(a)) + ".")] }, "nodiv"); } return null; };
const sommeMemeDen = () => { for (let t = 0; t < 30; t++) { const a = nz(-6, 6), c = nz(-8, 8), k = pk([2, 3, -2]), num2 = k * a; if (c + num2 <= 0) continue;

return QX("Simplifie " + M(fr(lnT(k, c), lnT(1, -a)) + " - " + fr(fT(c + num2), lnT(1, -a))) + " (pour " + M("x \\ne " + a) + ").", String(k),
"Même dénominateur : " + M(fr(lnT(k, c) + " - " + par(c + num2), lnT(1, -a)) + " = " + fr(lnT(k, -num2), lnT(1, -a)) + " = " + fr(k + xm(a), lnT(1, -a)) + " = " + k) + ".",
{ ctx: "somme-meme-den", guide: [GX("Numérateur réduit ?", lnS(k, -num2), M(lnT(k, -num2)) + "."), GR("Résultat ?", k, M(k) + ".")], traps: [TR(-k, "Le signe « − » devant la fraction porte sur tout le numérateur.")] }); } return null; };
const quotientFrac = () => { for (let t = 0; t < 30; t++) { const a = ri(2, 6), b = nz(-6, 6); if (Math.abs(b) === a) continue;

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


const xKsurX = () => { const a = ri(2, 9), b = pk([1, 2, 3]), k = b * a * a;
return QSet("Résous " + M(fr(k, "x") + " = " + (b === 1 ? "" : b) + "x") + ".", [a, -a], "Domaine " + M("x \\ne 0") + " ; on multiplie par " + M("x") + " : " + M((b === 1 ? "" : b) + "x^2 = " + k) + ", " + M("x^2 = " + a * a) + " : " + M("x = " + -a) + " ou " + M("x = " + a) + ".",
{ ctx: "x-egal-k-sur-x", guide: [GR(M("x^2") + " ?", a * a, M(a * a) + "."), GSet("Solutions ?", [a, -a], M(-a + " \\,;\\, " + a) + ".")], traps: [TSt([a], M("x^2 = " + a * a) + " a deux solutions.")] }); };
const memeDen = () => { for (let t = 0; t < 30; t++) { const a = nz(-6, 6), k = pk([2, 3, -1, 4]);
const p = R.int(-6, 6), q = nz(-9, 9);  if (k === 1 || p === q) continue; const x0 = (-k * a - p + q) / (1 - k); if (!Number.isInteger(r6(x0)) || x0 === a) continue;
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


const SS = (q, ivs, sol, o) => QS(q, ivs, sol, o);
const GSSv = (ask, ivs) => ({ ask, spec: solsetSpec(ivs), sol: M(ssT(ivs)) + "." });
const TSv = (ivs, m) => ({ spec: solsetSpec(ivs), m });
const comparerSimple = () => { for (let t = 0; t < 30; t++) { const a = nz(-5, 5), k = pk([1, 2, 3, -1, -2]), c = k * ri(2, 5) * pk([1, -1]), op = pk(OPS); const z = a + c / k; if (z === a) continue;
const f = (x) => (c - k * (x - a)) / (x - a), ivs = signSet(f, [z], [a], op);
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



const hom = () => { for (let t = 0; t < 40; t++) { const a = nz(-5, 5), b = nz(-9, 9), c = pk([1, 1, 2, -1]), d = nz(-6, 6); if (a * d - b * c === 0) continue; return { a, b, c, d, T: "f(x) = " + fr(lnT(a, b), lnT(c, d)) }; } return null; };
const zeroHomog = () => { for (let t = 0; t < 30; t++) { const H = hom(); if (!H) continue; const z = -H.b / H.a; if (!z || Math.abs(den0(z)) > 5) continue;
return QN("Soit " + M(H.T) + ". Quel est le zéro de " + M("f") + " ?", z, "Le numérateur s'annule : " + M(lnT(H.a, H.b) + " = 0") + ", " + M("x = " + fT(z)) + " (le dénominateur n'y est pas nul).",
{ ctx: "zero-homog", guide: [GR("Zéro du numérateur ?", z, M(fT(z)) + ".")], traps: [TR(-H.d / H.c, "C'est la valeur interdite (asymptote verticale), pas le zéro."), TR(-z, "Attention au signe : " + M(lnT(H.a, H.b) + " = 0") + ".")] }); } return null; };
const den0 = (v) => { for (let k = 1; k <= 12; k++) if (Math.abs(v * k - Math.round(v * k)) < 1e-9) return k; return 99; };
const formeRedK = () => { const h = nz(-6, 6), k = nz(-5, 5), cc = nz(-9, 9), b = cc - k * h;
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
const d = nz(-5, 5); if ([r1, r2].includes(-d)) continue; const P = pmul([1, d], [m, h0]), Q = [m, -m * (r1 + r2), m * r1 * r2], a = P[1] - Q[1], b = P[2] - Q[2];
if (P[0] !== Q[0] || !a || Math.abs(a) > 9 || Math.abs(b) > 30 || a * d === b) continue;
return QSet("Donne les abscisses des points d'intersection du graphe de " + M("f(x) = " + fr(lnT(a, b), lnT(1, d))) + " et de la droite " + M(red(m, h0)) + ".", [r1, r2],
"On résout " + M(fr(lnT(a, b), lnT(1, d)) + " = " + lnT(m, h0)) + " (" + M("x \\ne " + -d) + ") : " + M(lnT(a, b) + " = (" + lnT(1, d) + ")(" + lnT(m, h0) + ")") + ", soit " + M(pT(Q) + " = 0") + " : " + M("x = " + r1) + " ou " + M("x = " + r2) + ".",
{ ctx: "inter-droite", guide: [GX("Équation du 2e degré (= 0) ?", pS(Q), M(pT(Q) + " = 0") + "."), GSet("Abscisses ?", [r1, r2], M(zerosT([r1, r2])) + ".")], traps: [TSt([r1], "Deux points d'intersection.")] }); } return null; };
const paramAsym = () => { const X = nz(-6, 6), Y = nz(-5, 5), c = pk([1, 2]), b = nz(-9, 9);  const d = -c * X, a = Y * c; if (a * d - b * c === 0) return null;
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

return QF("Écris comme une seule fraction : " + M("\\dfrac{1}{1 - " + fr(a, a + " - x") + "}") + ".", "(x - " + a + ")/x",
M("1 - " + fr(a, a + " - x") + " = " + fr(a + " - x - " + a, a + " - x") + " = " + fr("-x", a + " - x")) + " ; l'inverse : " + M(fr(a + " - x", "-x") + " = " + fr("x - " + a, "x")) + ".",
{ ctx: "continue2", guide: [GX(M("1 - " + fr(a, a + " - x")) + " en une fraction ?", "(-x)/(" + a + " - x)", M(fr("-x", a + " - x")) + ".")], traps: [TX("x/(x - " + a + ")", "On demande l'INVERSE.")] }, "onefrac"); };
const etageDouble = () => { const a = ri(2, 7);
return QF("Simplifie " + M("\\dfrac{" + fr(1, "x") + " - " + fr(1, a) + "}{" + fr(1, "x^2") + " - " + fr(1, a * a) + "}") + ".", a + "*x/(x + " + a + ")",
"On multiplie les deux étages par " + M(a * a + "x^2") + " : " + M(fr(a * a + "x - " + a + "x^2", a * a + " - x^2") + " = " + fr(a + "x(" + a + " - x)", "(" + a + " - x)(" + a + " + x)") + " = " + fr(a + "x", "x + " + a)) + ".",
{ ctx: "etage-double", guide: [GX("Numérateur multiplié par " + M(a * a + "x^2") + " ?", a * a + "*x - " + a + "*x^2", M(a * a + "x - " + a + "x^2") + ".")], traps: [TX(a + "*x/(x - " + a + ")", M(a * a + " - x^2 = (" + a + " - x)(" + a + " + x)") + ".")] }, "onefrac"); };
const continue3 = () => { const a = ri(1, 4);

return QF("Simplifie " + M("\\dfrac{x}{1 + " + fr("x", a + " - x") + "}") + " (réponse développée).", a === 1 ? "x - x^2" : "x - (1/" + a + ")*x^2",
M("1 + " + fr("x", a + " - x") + " = " + fr(a, a + " - x")) + " ; donc " + M(fr("x(" + a + " - x)", a) + " = " + (a === 1 ? "x - x^2" : "x - " + fr(1, a) + "x^2")) + ".",
{ ctx: "continue3", guide: [GX(M("1 + " + fr("x", a + " - x")) + " en une fraction ?", a + "/(" + a + " - x)", M(fr(a, a + " - x")) + ".")], traps: [TX("x^2 - x", "Signe : " + M("x(" + a + " - x)") + ".")] }, "expanded"); };
add("fracetage", 1, [oldT("fracetage", 1, /Simplifie/, "etage-monome"), etageInverse, etageProduit, continue1]);
add("fracetage", 2, [etageQuotient(0), oldT("fracetage", 2, /seule fraction/, "etage-somme"), continue2, etageQuotient(1)]);
add("fracetage", 3, [etageQuotient(2), oldT("fracetage", 3, /seule fraction/, "etage-diff"), etageDouble, continue3]);
T13.fracetage = [["Quotient de deux fractions (multiplier par l'inverse)", ["etage-monome", "etage-quotient", "etage-quotient-b", "etage-quotient3"]], ["Multiplier les deux étages par le dénominateur commun", ["etage-inverse", "etage-produit", "etage-somme", "etage-diff", "etage-double"]],
["Fractions emboîtées (inverse d'une somme)", ["continue1", "continue2", "continue3"]]];
C13L.fracetage = ["Quotient de monômes, 1 + a/x sur 1 − a/x, inverse d'une somme", "Quotient de fractions, somme sur fraction, emboîtées", "Quotients de trinômes, différences, 1/x − 1/a, emboîtées"];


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


const imageInterdite = () => { const H = hom(); if (!H || Math.abs(H.c) === 1 || Number.isInteger(H.a / H.c)) return null; const Y = H.a / H.c;
return QN("Quelle valeur la fonction " + M(H.T) + " n'atteint-elle jamais ?", Y, "L'équation " + M("f(x) = y") + " donne " + M("x(" + tm(H.c, "y", true) + tm(-H.a, "", false) + ") = " + tm(-H.d, "y", true) + tm(H.b, "", false)) + " : impossible pour " + M("y = " + fT(Y)) + " (asymptote horizontale).",
{ ctx: "image-interdite", guide: [GR("Asymptote horizontale : " + M("y") + " = ?", Y, M(fT(Y)) + ".")], traps: [TR(-H.d / H.c, "C'est la valeur interdite de " + M("x") + " (asymptote verticale) ; on demande une valeur de " + M("y") + "."), TR(H.b / H.d, "C'est " + M("f(0)") + ".")] }); };
const pointFixe = () => { for (let t = 0; t < 40; t++) { const r1 = nz(-5, 5), r2 = nz(-5, 5), d = nz(-5, 5); if (r1 === r2 || [r1, r2].includes(-d)) continue; const a = r1 + r2 + d, b = -r1 * r2;  if (!a || a * d === b) continue;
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
__reg(Object.keys(L13).filter((k) => !__L0.has(k)), Object.keys(T13).filter((k) => !__T0.has(k)));
})();

