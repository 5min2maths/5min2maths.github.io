
(function () {
if (typeof C34C14 === "undefined") return;
const { r6, fT, fS, QN, QX, QSet, QP, GR, GX, GSet, GP, TX, pk, ri, nz, TR, TSt, TP, g2, par, sg, P2, pv, xm, lim, cases, choose, L14, T14, C14L, prof14, horsMA1, C14, add, pool, old, sinAx, tanAx, cubique, conjCarre, sinFact, desordre, racinePlus, deuxRacines, ahForme, ahTrinomes, positionAH, construire, trouPoint, obliqueParam, obliquePos, ouiNon, discont, prolongParam, __reg } = C34C14;
const __L0 = new Set(Object.keys(L14)), __T0 = new Set(Object.keys(T14));


const sinCarre = () => { const a = pk([3, 5, 7]);
return QN("Soit " + M("f(x) = \\sin^2(" + a + "x)") + ". Calcule " + M("f'\\left(\\frac{\\pi}{" + 12 * a + "}\\right)") + ".", a / 2,
M("f'(x) = 2\\sin(" + a + "x) \\cdot \\cos(" + a + "x) \\cdot " + a + " = " + a + "\\sin(" + 2 * a + "x)") + ". En " + M("x = \\frac{\\pi}{" + 12 * a + "}") + " : " + M(a + "\\sin\\left(\\frac{\\pi}{6}\\right) = " + fT(a / 2)) + ".",
{ ctx: "sin-carre", guide: [GX("Dérivée de " + M("u^2") + " avec " + M("u = \\sin(" + a + "x)") + " : " + M("2u \\cdot u'") + ". Que vaut " + M("u'") + " ? (écris cos(…))", a + "cos(" + a + "x)", M(a + "\\cos(" + a + "x)") + "."), GR(M("f'\\left(\\frac{\\pi}{" + 12 * a + "}\\right)") + " ?", a / 2, M(fT(a / 2)) + ".")],
traps: [TR(1 / 2, "N'oublie pas la dérivée intérieure " + a + " (de " + a + "x)."), TR(a, "sin(π/6) = 1/2."), TR(a * a, "La dérivée de sin(" + a + "x) est " + a + "cos(" + a + "x), une seule fois le facteur " + a + ".")] }); };

const prodPuiss = () => { for (let t = 0; t < 30; t++) { const p = nz(-3, 4), q = pk([1, 2, 3]), r = pk([-1, 1, -2]), n = pk([2, 3, 4]), s = q + r; if (!s || Math.abs(s) > 3 || 1 + p === 0) continue;
const v = 2 * s ** n + (1 + p) * n * s ** (n - 1) * 2 * q;
return QN("Soit " + M("f(x) = (" + P2([1, 0, p]) + ")(" + P2([q, 0, r]) + ")^{" + n + "}") + ". Calcule " + M("f'(1)") + ".", v,
M("f'(x) = 2x(" + P2([q, 0, r]) + ")^{" + n + "} + (" + P2([1, 0, p]) + ") \\cdot " + n + "(" + P2([q, 0, r]) + ")^{" + (n - 1) + "} \\cdot " + 2 * q + "x") + ". En 1 : " + M("2 \\cdot " + par(s) + "^{" + n + "} + " + par(1 + p) + " \\cdot " + n + " \\cdot " + par(s) + "^{" + (n - 1) + "} \\cdot " + 2 * q + " = " + v) + ".",
{ ctx: "produit-puissance", guide: [GR("Dérivée de " + M("(" + P2([q, 0, r]) + ")^{" + n + "}") + " en " + M("x = 1") + " ?", n * s ** (n - 1) * 2 * q, M(n + " \\cdot " + par(s) + "^{" + (n - 1) + "} \\cdot " + 2 * q + " = " + n * s ** (n - 1) * 2 * q) + "."), GR(M("f'(1)") + " ?", v, M(v) + ".")],
traps: [TR(2 * s ** n + (1 + p) * n * s ** (n - 1), "Dérivée intérieure : (" + q + "x² " + (r < 0 ? "− " + -r : "+ " + r) + ")' = " + 2 * q + "x."), TR(2 * n * q * s ** (n - 1), "Règle du produit : (uv)' = u'v + uv'.")] }); } return null; };

const quotCarre = () => { for (let t = 0; t < 30; t++) { const a = pk([1, 2, 3, -1, -2]), b = nz(-4, 4), c = pk([1, 2]), d = nz(-3, 3); if (a * d === b * c) continue; const A = -a * c, B = a * d - 2 * b * c; if (!A || !B) continue;
const e = "(" + fS(A) + "x" + (B < 0 ? " - " + fS(-B) : " + " + fS(B)) + ")/(" + (c === 1 ? "" : c) + "x" + (d < 0 ? " - " + -d : " + " + d) + ")^3";
return QX("Dérive et simplifie : " + M("f(x) = \\frac{" + P2([a, b]) + "}{(" + P2([c, d]) + ")^{2}}") + ". Écris " + M("f'(x)") + " avec le dénominateur " + M("(" + P2([c, d]) + ")^3") + ".", e,
M("f'(x) = \\frac{" + a + "(" + P2([c, d]) + ")^2 - (" + P2([a, b]) + ") \\cdot 2(" + P2([c, d]) + ") \\cdot " + c + "}{(" + P2([c, d]) + ")^4}") + " ; on simplifie par " + M("(" + P2([c, d]) + ")") + " : " + M("f'(x) = \\frac{" + P2([A, B]) + "}{(" + P2([c, d]) + ")^3}") + ".",
{ ctx: "quotient-carre", guide: [GX("Numérateur après simplification par " + M("(" + P2([c, d]) + ")") + " ?", P2([A, B]).replace(/[{}]/g, ""), M(a + "(" + P2([c, d]) + ") - " + 2 * c + "(" + P2([a, b]) + ") = " + P2([A, B])) + ".")],
traps: [TX("(" + P2([-A, -B]).replace(/[{}]/g, "") + ")/(" + (c === 1 ? "" : c) + "x" + (d < 0 ? " - " + -d : " + " + d) + ")^3", "Quotient : u'v − uv', dans cet ordre.")] }); } return null; };

const cbrtInv = () => { const k = pk([3, 6, 9, 12]), c = pk([16, 32, 64, 128]), v = k / 3 - c / 64;
return QN("Soit " + M("f(x) = " + k + "\\sqrt[3]{x^2} + \\frac{" + c + "}{x}") + ". Calcule " + M("f'(8)") + ".", v,
M("f(x) = " + k + "x^{\\frac{2}{3}} + " + c + "x^{-1}") + " ; " + M("f'(x) = " + fT((2 * k) / 3) + "x^{-\\frac{1}{3}} - \\frac{" + c + "}{x^2}") + ". En 8 : " + M(fT((2 * k) / 3) + " \\cdot \\frac{1}{2} - \\frac{" + c + "}{64} = " + fT(v)) + ".",
{ ctx: "racine-cubique-inverse", guide: [GR("Dérivée de " + M(k + "x^{\\frac{2}{3}}") + " en 8 ?", k / 3, M(fT((2 * k) / 3) + " \\cdot 8^{-\\frac{1}{3}} = " + fT(k / 3)) + "."), GR("Dérivée de " + M("\\frac{" + c + "}{x}") + " en 8 ?", -c / 64, M(fT(-c / 64)) + "."), GR(M("f'(8)") + " ?", v, M(fT(v)) + ".")],
traps: [TR(k / 3 + c / 64, "(1/x)' = −1/x² : signe moins."), TR((2 * k) / 3 - c / 64, "\\(8^{−1/3} = 1/2\\).")] }); };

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
T14.derivcomp = [["Puissance ou racine d'une fonction affine", ["puissance-affine", "racine-affine"]], ["Composée trigonométrique (sin(ax), sin²(ax))", ["trigo-sin", "trigo-cos", "sin-carre"]], ["Composée d'un polynôme (carré, inverse, racine)", ["puissance-carre", "inverse-puissance", "racine-carre", "racine-expression"]], ["Produit et composée ; modèles périodiques", ["produit-composee", "produit-puissance", "grande-roue", "maree"]]];
C14L.derivcomp = ["Puissance et racine d'une affine, sin(ax), cos(ax)", "Composée d'un polynôme, sin²(ax), produit et composée", "Racine d'un polynôme, (x² + p)(qx² + r)ⁿ, modèles périodiques"];

const dc = (v) => String(r6(v)).replace(".", "{,}");
const approxAff = () => { if (R.rand() < 0.5) { const x0 = ri(1, 6), y0 = nz(-9, 9), m = nz(-6, 6), h = pk([0.1, 0.2, -0.1, -0.2, 0.05, 0.3]), v = r6(y0 + m * h);
return QN("On sait que " + M("f(" + x0 + ") = " + y0) + " et " + M("f'(" + x0 + ") = " + m) + ". Avec l'approximation affine (la tangente en " + M(x0) + "), donne une valeur approchée de " + M("f(" + dc(x0 + h) + ")") + ".", v,
M("f(" + x0 + " + h) \\approx f(" + x0 + ") + f'(" + x0 + ") \\cdot h") + " avec " + M("h = " + dc(h)) + " : " + M(y0 + " + " + par(m) + " \\cdot " + (h < 0 ? "(" + dc(h) + ")" : dc(h)) + " = " + dc(v)) + ".",
{ ctx: "approx-donnees", guide: [GR(M("h") + " (écart à " + M(x0) + ") ?", h, M(dc(h)) + "."), GR("Valeur approchée ?", v, M(dc(v)) + ".")], traps: [TR(y0 + m, "On multiplie la pente par l'écart h = " + dc(h) + ", pas par 1."), TR(r6(m * h), "On part de f(" + x0 + ") = " + y0 + "."), TR(r6(y0 - m * h), "Signe : f(" + x0 + ") + f'(" + x0 + ") · h.")] }); }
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

