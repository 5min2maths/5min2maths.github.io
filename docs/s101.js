
(function () {
if (typeof C2C13 === "undefined") return;
const { r6, fT, fS, QN, QX, QSet, QP, QS, GR, GX, GSet, GP, TX, pk, ri, nz, TR, TP, g2, pt, par, tm, lin, red, exS, cerT, devT, TRIP, choose, L13, T13, C13L, C13, add, pool, old, oldT, perimetre, nature, distParam, TSt, gravite, interAxes, deuxPoints, vectDirCart, perpCart, concours, cr, equationC, posPoint, interAxeX, centreDev, paramC, posDroite, interDev, troisPoints, tangentAxe, interRed, interFrac, mediane, paraParam, triInt, orthocentre, circCentre, tanPtsHoriz, REPS, centreAxe, tanEquation, tanOblique, deuxAxes, __reg } = C2C13;
const __L0 = new Set(Object.keys(L13)), __T0 = new Set(Object.keys(T13));


const pmul = (a, b) => { const r = Array(a.length + b.length - 1).fill(0); a.forEach((x, i) => b.forEach((y, j) => (r[i + j] += x * y))); return r; };
const prod = (...ps) => ps.reduce((a, b) => pmul(a, b), [1]);
const padd = (a, b) => { const n = Math.max(a.length, b.length), A = Array(n - a.length).fill(0).concat(a), B = Array(n - b.length).fill(0).concat(b); return A.map((x, i) => x + B[i]); };
const ptrim = (cs) => { let i = 0; while (i < cs.length - 1 && !r6(cs[i])) i++; return cs.slice(i).map(r6); };
const pval = (cs, x) => cs.reduce((a, c) => a * x + c, 0);
const pT = (cs, x = "x") => { cs = ptrim(cs); const d = cs.length - 1; let o = ""; cs.forEach((c, i) => { const p = d - i; o += tm(c, p === 0 ? "" : p === 1 ? x : x + "^{" + p + "}", o === ""); }); return o || "0"; };
const pS = (cs) => { cs = ptrim(cs); const d = cs.length - 1; let o = ""; cs.forEach((c, i) => { if (!c) return; const p = d - i, a = Math.abs(c), co = p === 0 ? fS(a) : a === 1 ? "" : Number.isInteger(a) ? fS(a) : "(" + fS(a) + ")*"; o += (c < 0 ? (o ? " - " : "-") : o ? " + " : "") + co + (p === 0 ? "" : p === 1 ? "x" : "x^" + p); }); return o || "0"; };

const pdiv = (A, B) => { A = ptrim(A).slice(); B = ptrim(B); const Q = []; while (A.length >= B.length) { const c = A[0] / B[0]; Q.push(c); for (let i = 0; i < B.length; i++) A[i] -= c * B[i]; A.shift(); } return [Q.length ? Q.map(r6) : [0], ptrim(A.length ? A : [0])]; };
const xm = (r) => (r ? "(x" + tm(-r, "", false) + ")" : "x");
const plusP = (cs) => { const t = pT(cs); return t.startsWith("-") ? " - " + t.slice(1) : " + " + t; };
const xmS = (r) => (r ? "(x" + (r < 0 ? " + " + fS(-r) : " - " + fS(r)) + ")" : "x");
const DIVS = [-3, -2, -1, 1, 2, 3];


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
"Horner avec " + M(a) + " sur " + M(A.join(" \;|\; ")) + " : " + M(Q.concat([Rv]).join(" \;|\; ")) + ". Quotient " + M("Q(x) = " + pT(Q)) + ", reste " + M(Rv) + " (" + M("= A(" + a + ")") + ").",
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


add("ineqgraph", 1, [old("ineqgraph", 1, ["signe-f"]), old("ineqgraph", 1, ["f-et-constante"]), old("ineqgraph", 1, ["f-et-g"]), old("ineqgraph", 2, ["entiers"])]);
add("ineqgraph", 2, [old("ineqgraph", 2, ["hyperbole"]), old("ineqgraph", 2, ["racine-double"]), old("ineqgraph", 2, ["entiers"]), old("ineqgraph", 3, ["trois-intersections"])]);
add("ineqgraph", 3, [old("ineqgraph", 2, ["racine-double"]), old("ineqgraph", 3, ["encadrement"]), old("ineqgraph", 3, ["algebre-et-graphe"]), old("ineqgraph", 3, ["trois-intersections"])]);
T13.ineqgraph = [["Signe de f : courbe au-dessus ou au-dessous de l'axe (asymptote, zéro double)", ["signe-f", "hyperbole", "racine-double"]], ["f(x) ≷ k : droite horizontale, encadrement, solutions entières", ["f-et-constante", "entiers", "encadrement"]],
["f(x) ≷ g(x) : deux courbes (trois intersections, intersection à calculer)", ["f-et-g", "trois-intersections", "algebre-et-graphe"]]];
C13L.ineqgraph = ["Lire f(x) ≷ 0, f(x) ≷ k, f(x) ≷ g(x), compter les entiers", "Asymptote verticale, zéro double, solutions entières, trois intersections", "Zéro double, encadrement, intersection à calculer, trois intersections"];

Object.assign(C2C13, { pmul, prod, padd, ptrim, pval, pT, pS, pdiv, xm, plusP, xmS, DIVS, racineTest, divX2, quotReste, divDeg2Reste, restePuiss, resteDeux, horner2x, zerosT, evidenceZeros, produitNul, bicSimple, factComplet, deg4Rat, tricarree, factDeg4, comportement, signeIntervalle, zerosPointVal, deuxConditions, boite, OPS, OPT, NEG, ssT, evidence2, diffCarres, produit4 });
__reg(Object.keys(L13).filter((k) => !__L0.has(k)), Object.keys(T13).filter((k) => !__T0.has(k)));
})();

