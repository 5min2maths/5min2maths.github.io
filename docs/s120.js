
(function () {
if (typeof C34C15 === "undefined") return;
const { r6, fT, fS, QN, QR, QX, QSet, QP, GR, GX, GSet, GP, TX, pk, ri, nz, TR, TSt, TP, sg, nb2, piS, piT, P2, lin, Cb, mX, mul, det, choose, L15, T15, C15L, prof15, C15, add, pool, old, sok, ren, puissNeg, affineNeg, trigExp, lnAffine, sinPuiss, nombreC, troisCourbes, anneauRacine, oeuf, affineSin, lnSurAffine, r3, sinT, __reg } = C34C15;
const __L0 = new Set(Object.keys(L15)), __T0 = new Set(Object.keys(T15));


const lnQuotient = () => { for (let t = 0; t < 40; t++) { const k = pk([2, 3, 4, 5]), b = ri(1, 6), x = b + ri(1, 6), a = (k * (x - b)) - x; if (a <= 0 || a === b) continue;
return QN("Résous " + M("\\ln(x + " + a + ") - \\ln(x - " + b + ") = \\ln(" + k + ")") + ".", x,
"Domaine : " + M("x > " + b) + ". " + M("\\ln\\frac{x + " + a + "}{x - " + b + "} = \\ln " + k) + " donne " + M("x + " + a + " = " + k + "(x - " + b + ")") + ", d'où " + M((k - 1) + "x = " + (a + k * b)) + " et " + M("x = " + x) + " (qui vérifie " + M("x > " + b) + ").",
{ ctx: "ln-quotient", guide: [GR("Le domaine impose " + M("x > c") + ". Que vaut " + M("c") + " ?", b, M(b) + "."), GR("Après " + M("\\ln A - \\ln B = \\ln\\frac{A}{B}") + " : " + M("x + " + a + " = " + k + "(x - " + b + ")") + ". " + M("x") + " ?", x, M(x) + ".")],
traps: [TR((a - k * b) / (k - 1), "Développe " + k + "(x − " + b + ") = " + k + "x − " + k * b + "."), TR(a + b + k, "ln A − ln B = ln(A/B), pas ln(A − B)."), TR((k * b + a) / (k + 1), "Regroupe les x : x − " + k + "x… attention au signe.")] }); } return null; };
add("lnexp", 1, [old("lnexp", 1, ["exp-simple", "exp-affine"]), ren(old("lnexp", 1, ["ln-affine"]), "ln-equation"), old("lnexp", 1, ["derivee-ln", "derivee-exp"]), old("lnexp", 1, ["ln-puissance"]), old("lnexp", 1, ["integrale-inverse", "integrale-exp"])]);
add("lnexp", 2, [old("lnexp", 2, ["ln-somme"]), old("lnexp", 2, ["exp-quadratique"]), old("lnexp", 2, ["produit-ln", "produit-exp", "produit-x2ln"]), old("lnexp", 2, ["ln-compose", "exp-compose", "ln-affine"]), old("lnexp", 3, ["u-prime-sur-u"])]);
add("lnexp", 3, [old("lnexp", 3, ["minimum-ln", "maximum-exp"]), old("lnexp", 3, ["tangente-ln", "tangente-exp"]), old("lnexp", 3, ["ln-sur-x", "u-prime-exp"]), lnQuotient, old("lnexp", 2, ["exp-quadratique"])]);
T15.lnexp = [["Résoudre une équation (ln, exp)", ["exp-simple", "exp-affine", "ln-equation", "ln-somme", "exp-quadratique", "ln-quotient"]], ["Dériver (ln, exp, produits, composées)", ["derivee-ln", "derivee-exp", "ln-puissance", "produit-ln", "produit-exp", "produit-x2ln", "ln-compose", "exp-compose", "ln-affine"]],
["Intégrer (1/x, eˣ, u'/u, u'·eᵘ)", ["integrale-inverse", "integrale-exp", "u-prime-sur-u", "ln-sur-x", "u-prime-exp"]], ["Tangente, extremum", ["minimum-ln", "maximum-exp", "tangente-ln", "tangente-exp"]]];
C15L.lnexp = ["Équations eˣ = a et ln(ax + b) = c, dérivées simples, intégrales de 1/x et eˣ", "ln(A) + ln(B), e²ˣ − … = 0, produits et composées, u'/u", "Extremum, tangente, ln x ÷ x, x·e^(x²), ln(x + a) − ln(x − b)"];



const deuxMesures = () => { const [who, unit] = pk([["Une culture compte", "heures"], ["Un étang compte", "semaines"], ["Une colonie de fourmis compte", "mois"]]), t1 = pk([2, 3, 4]), dt = pk([2, 3, 4, 5]), ratio = pk([2, 3, 1.5]), A = pk([600, 900, 1200, 1500, 2400]);
const B = A * ratio, k = Math.log(ratio) / dt, N0 = A * Math.exp(-k * t1); if (!Number.isInteger(B)) return null;
const objet = who.startsWith("Une culture") ? "bactéries" : who.startsWith("Un étang") ? "nénuphars" : "fourmis";
return QR(who + " " + M(fT(A)) + " " + objet + " après " + M(t1) + " " + unit + " et " + M(fT(B)) + " après " + M(t1 + dt) + " " + unit + ". Avec le modèle " + M("N(t) = N_0\\,e^{kt}") + ", combien y en avait-il au départ (arrondi à l'unité) ?", N0, 1,
M("\\frac{N(" + (t1 + dt) + ")}{N(" + t1 + ")} = e^{" + dt + "k} = " + nb2(ratio)) + ", donc " + M("k = \\frac{\\ln(" + nb2(ratio) + ")}{" + dt + "} \\approx " + nb2(+k.toFixed(4))) + ". Puis " + M("N_0 = " + A + "\\,e^{-" + t1 + "k} \\approx " + Math.round(N0)) + ".",
{ ctx: "deux-mesures", guide: [GR("Que vaut " + M("e^{" + dt + "k}") + " (quotient des deux mesures) ?", ratio, M(nb2(ratio)) + "."), GR(M("k") + " (au dix-millième) ?", k, M(nb2(+k.toFixed(4))) + ".", 0.0001), GR(M("N_0") + " (à l'unité) ?", N0, M(Math.round(N0)) + ".", 1)],
traps: [TR(A, "C'est la valeur à t = " + t1 + ", pas au départ."), A - ((B - A) / dt) * t1 > 0 ? TR(A - ((B - A) / dt) * t1, "La croissance est exponentielle, pas linéaire.") : null, TR(A * Math.exp(k * t1), "On remonte le temps : \\(N_0 = N(" + t1 + ")·e^{−" + t1 + "k}\\).")] }); };
add("croissance", 1, [old("croissance", 1, ["demi-vie-*"]), old("croissance", 1, ["doublement", "taux-doublement"]), old("croissance", 1, ["vitesse-*"]), old("croissance", 3, ["limitee-valeur-*", "refroidissement-temperature"])]);
add("croissance", 2, [old("croissance", 2, ["seuil"]), old("croissance", 2, ["carbone14", "medicament-temps"]), old("croissance", 2, ["taux-bactéries", "taux-levures", "taux-abonnés"]), old("croissance", 3, ["refroidissement-temps", "limitee-ventes", "limitee-rumeur", "limitee-mots"])]);
add("croissance", 3, [old("croissance", 3, ["doublement-annuel"]), old("croissance", 3, ["taux-continu"]), old("croissance", 3, ["limitee-ventes", "limitee-rumeur", "limitee-mots", "refroidissement-temps"]), deuxMesures]);
T15.croissance = [["Demi-vie, temps de doublement", ["demi-vie-*", "doublement", "taux-doublement", "carbone14", "medicament-temps", "doublement-annuel"]], ["Modèle N₀·e^(kt) : vitesse, k, seuil, deux mesures", ["vitesse-*", "seuil", "taux-bactéries", "taux-levures", "taux-abonnés", "taux-continu", "deux-mesures"]],
["Croissance limitée, refroidissement", ["limitee-*", "refroidissement-*"]]];
C15L.croissance = ["Demi-vie, doublement, vitesse N'(t), croissance limitée", "Seuil, carbone 14, k à partir de deux valeurs, refroidissement", "Doublement annuel, taux continu, croissance limitée, modèle à partir de deux mesures"];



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

const gaussMax = () => { const [bT, b] = pk([["2x^2", 2], ["\\frac{x^2}{2}", 0.5], ["\\frac{x^2}{8}", 0.125], ["8x^2", 8], ["\\frac{x^2}{18}", 1 / 18]]), a = pk([2, 3, 4, 5]), x = 1 / Math.sqrt(2 * b);
return QN("Soit " + M("f(x) = " + a + "x\\,e^{-" + bT + "}") + ". En quelle abscisse " + M("f") + " atteint-elle son maximum ?", x,
M("f'(x) = " + a + "e^{-" + bT + "} + " + a + "x \\cdot \\left(-" + fT(2 * b) + "x\\right)e^{-" + bT + "} = " + a + "e^{-" + bT + "}\\left(1 - " + fT(2 * b) + "x^2\\right)") + ". " + M("f' = 0") + " pour " + M("x^2 = " + fT(1 / (2 * b))) + " ; " + M("f'") + " passe de + à − en " + M("x = " + fT(x)) + " : c'est le maximum.",
{ ctx: "gauss-max", guide: [GR("On écrit " + M("f'(x) = " + a + "e^{-" + bT + "}(1 - kx^2)") + ". Que vaut " + M("k") + " ?", 2 * b, M(fT(2 * b)) + "."), GR("Valeur de " + M("x^2") + " qui annule " + M("f'") + " ?", 1 / (2 * b), M(fT(1 / (2 * b))) + "."), GR("Abscisse du maximum ?", x, M(fT(x)) + ".")],
traps: [TR(-x, "En x = −" + fS(x) + ", f est minimale (f est impaire)."), TR(1 / (2 * b), "C'est x² ; prends la racine carrée."), TR(1 / b, "Dérivée : \\((e^{-bx^2})' = -2bx \\cdot e^{-bx^2}\\).")] }); };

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

