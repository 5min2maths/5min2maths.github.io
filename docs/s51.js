
(function (S) {
const { pk, nz, rnd, g2, N, NP, F, FS, sg, X, co, mk, QN, QR, QX, QS, GR, GX, TR, TX, TS, P, reg, D, QD, QF, GD, TD, dec1, who, cm, deg, sv, tx, ln, dot, pg, AX, grille, graduee, FIGS, regFig, shapeFig, SA, medFig, MD, EC, wheel, PR, cubesFig, vueFig, heights, sumH, faceV, sideV, top, NOTE, EM, PX, ang, pw, lw, fr, em, smooth, PROBS } = S;

const CD = {
1: [
() => { let a, b, c, d, k; for (let t = 0; t < 60; t++) { b = R.int(5, 12); d = R.int(b + 1, 16); a = R.int(2, b - 1); c = Math.round((a * d) / b); k = a * d - c * b; if (k && Math.abs(k) <= 3 && g2(a, b) === 1 && g2(c, d) === 1 && c > 1) break; k = 0; } if (!k) return null;
const v = k / (b * d);
return QF("Pour comparer " + M("A = \\frac{" + a + "}{" + b + "}") + " et " + M("B = \\frac{" + c + "}{" + d + "}") + ", on calcule " + M("A - B") + ". Donne " + M("A - B") + " sous forme de fraction.", v,
M("A - B = \\frac{" + a * d + "}{" + b * d + "} - \\frac{" + c * b + "}{" + b * d + "} = " + F(v)) + ". " + (v > 0 ? M("A - B > 0") + ", donc " + M("A > B") : M("A - B < 0") + ", donc " + M("A < B")) + ".",
{ ctx: "diff-fractions", guide: [GR("Dénominateur commun (produit des dénominateurs) ?", b * d, M(b + " \\times " + d + " = " + b * d) + "."), GR("Numérateur de " + M("A - B") + " ?", k, M(a * d + " - " + c * b + " = " + k) + "."), GR(M("A - B") + " ?", v, M(F(v)) + ".")],
traps: [TR((a - c) / (b - d), "On ne soustrait pas numérateurs et dénominateurs : mets au même dénominateur."), TR(-v, "C'est B − A : attention à l'ordre.")] }); },
() => { const [p, q, u, e1, e2] = pk([[2, 4, 2, 5, 9], [2, 4, 2, 6, 10], [2, 8, 3, 3, 7], [3, 9, 2, 4, 6], [3, 9, 2, 3, 7], [5, 25, 2, 3, 5], [2, 8, 3, 4, 10], [3, 27, 3, 2, 8]]), ex = u * e1 - e2, v = p ** ex; if (!ex) return null;
return QF("Pour comparer les nombres positifs " + M("A = " + q + "^{" + e1 + "}") + " et " + M("B = " + p + "^{" + e2 + "}") + ", on calcule " + M("\\frac{A}{B}") + ". Que vaut ce quotient ? (fraction ou entier)", v,
M(q + " = " + p + "^{" + u + "}") + ", donc " + M("A = " + p + "^{" + u * e1 + "}") + " et " + M("\\frac{A}{B} = " + p + "^{" + u * e1 + " - " + e2 + "} = " + p + "^{" + ex + "} = " + F(v)) + ". " + (v > 1 ? "Quotient > 1 : " + M("A > B") : "Quotient < 1 : " + M("A < B")) + ".",
{ ctx: "quotient-puissances", guide: [GR(M(q) + " s'écrit " + M(p + "^k") + " : " + M("k") + " = ?", u, M(q + " = " + p + "^{" + u + "}") + "."), GR("Exposant de " + M(p) + " dans " + M("\\frac{A}{B}") + " ?", ex, M(u * e1 + " - " + e2 + " = " + ex) + "."), GR(M("\\frac{A}{B}") + " ?", v, M(F(v)) + ".")],
traps: [TR(p ** (e1 - e2), "Écris d'abord " + q + " comme une puissance de " + p + "."), TR(1 / v, "C'est B ÷ A.")] }); },
() => { const a = nz(-6, 7), c = R.int(-20, 30), k = a * a - c; if (Math.abs(k) < 2 || Math.abs(a) < 2 || !c) return null;
return QN("Pour tout réel " + M("x") + ", on compare " + M("A = (x" + sg(a) + ")^2") + " et " + M("B = x^2" + sg(2 * a) + "x" + sg(c)) + " en calculant " + M("A - B") + ". Que vaut " + M("A - B") + " ?", k,
M("A = x^2" + sg(2 * a) + "x" + sg(a * a)) + ", donc " + M("A - B = " + a * a + " - " + NP(c) + " = " + k) + " : " + (k > 0 ? M("A > B") : M("A < B")) + " pour tout " + M("x") + ".",
{ ctx: "diff-identite", guide: [GR("Terme constant de " + M("A") + " développé ?", a * a, M(NP(a) + "^2 = " + a * a) + "."), GR(M("A - B") + " ?", k, M(k) + ".")],
traps: [TR(a - c, "Développe (x " + (a > 0 ? "+ " : "− ") + Math.abs(a) + ")² : le terme constant est " + a * a + "."), TR(-k, "C'est B − A.")] }); },
],
2: [
() => { const r = pk([1.2, 1.25, 1.5, 0.8, 0.75, 1.15, 0.85, 1.4, 0.6]), o = pk([["Une ville A compte", "habitants, une ville B en compte", "habitants", 2000, "villes"], ["Une entreprise A a vendu", "téléphones, une entreprise B en a vendu", "téléphones", 500, "ventes"], ["Un site A a reçu", "visites, un site B en a reçu", "visites", 1000, "visites"]]), B = o[3] * R.int(12, 60), A = rnd(B * r, 6); if (!Number.isInteger(A)) return null;
return QD(o[0] + " " + M(N(A)) + " " + o[1] + " " + M(N(B)) + ". Pour comparer, on calcule le quotient " + M("\\frac{A}{B}") + " (écriture décimale).", r,
M("\\frac{" + N(A) + "}{" + N(B) + "} = " + N(r)) + " : " + (r > 1 ? "A a " + M(N(rnd((r - 1) * 100, 6)) + "\\,\\%") + " de plus que B" : "A a " + M(N(rnd((1 - r) * 100, 6)) + "\\,\\%") + " de moins que B") + ".",
{ ctx: "quotient-" + o[4], guide: [GD(M("\\frac{A}{B}") + " ?", r, M(N(r)) + ".")],
traps: [TD(1 / r, "C'est B ÷ A : on demande A ÷ B."), TD(A - B, "C'est la différence ; on demande le quotient.")] }); },
() => { const a = R.int(3, 8);
return QN("Pour tout réel " + M("x") + ", on compare " + M("A = x^2 + " + a * a) + " et " + M("B = " + 2 * a + "x") + ". On obtient " + M("A - B = (x - k)^2") + ". Que vaut " + M("k") + " ? (" + M("A - B") + " est un carré : " + M("A \\geqslant B") + ", avec égalité pour " + M("x = k") + ".)", a,
M("A - B = x^2 - " + 2 * a + "x + " + a * a + " = (x - " + a + ")^2 \\geqslant 0") + " : " + M("k = " + a) + ". " + M("A \\geqslant B") + " pour tout " + M("x") + ", et " + M("A = B") + " seulement pour " + M("x = " + a) + ".",
{ ctx: "diff-carre", guide: [GX("Écris " + M("A - B") + " (développé).", "x^2-" + 2 * a + "*x+" + a * a, M("x^2 - " + 2 * a + "x + " + a * a) + "."), GR(M("k") + " ?", a, M("(x - " + a + ")^2 = x^2 - " + 2 * a + "x + " + a * a) + ".")],
traps: [TR(a * a, "Dans (x − k)², le terme constant est k² = " + a * a + " : k = " + a + "."), TR(2 * a, "Le double produit vaut 2k = " + 2 * a + " : k = " + a + ".")] }); },
() => { const [a, b] = pk([[2, 8], [3, 12], [2, 18], [5, 20], [3, 27], [8, 18], [6, 24]]), v = 2 * Math.sqrt(a * b);
return QN("On compare les nombres positifs " + M("A = \\sqrt{" + a + "} + \\sqrt{" + b + "}") + " et " + M("B = \\sqrt{" + (a + b) + "}") + " par leurs carrés. Que vaut " + M("A^2 - B^2") + " ?", v,
M("A^2 = " + a + " + 2\\sqrt{" + a * b + "} + " + b + " = " + (a + b) + " + " + v) + " et " + M("B^2 = " + (a + b)) + " : " + M("A^2 - B^2 = " + v + " > 0") + ". " + M("A") + " et " + M("B") + " sont positifs, donc " + M("A > B") + ".",
{ ctx: "racines-carres", guide: [GR(M("\\sqrt{" + a + "} \\times \\sqrt{" + b + "}") + " ?", Math.sqrt(a * b), M("\\sqrt{" + a * b + "} = " + Math.sqrt(a * b)) + "."), GR(M("A^2 - B^2") + " ?", v, M("2 \\times " + Math.sqrt(a * b) + " = " + v) + ".")],
traps: [TR(Math.sqrt(a * b), "(√a + √b)² = a + 2√a√b + b : il y a un double produit."), TR(a + b, "On n'a pas (√a + √b)² = a + b.")] }); },
],
3: [
() => { const [t1, t2] = pk([[30, 20], [20, 30], [25, 25], [50, 40], [40, 25], [10, 20], [60, 50], [15, 10]]), q = rnd((1 + t1 / 100) * (1 - t2 / 100), 6); if (q === 1) return null; const o = pk(["Un prix", "Le loyer d'un local", "Le nombre d'abonnés d'un club"]);
return QD(o + " augmente de " + M(t1 + "\\,\\%") + ", puis baisse de " + M(t2 + "\\,\\%") + ". On compare la valeur finale " + M("V_f") + " à la valeur de départ " + M("V_0") + " par le quotient " + M("\\frac{V_f}{V_0}") + ". Que vaut-il ?", q,
M("\\frac{V_f}{V_0} = " + N(1 + t1 / 100) + " \\times " + N(1 - t2 / 100) + " = " + N(q)) + (q > 1 ? " > 1 : la valeur a augmenté de " : " < 1 : la valeur a baissé de ") + M(N(rnd(Math.abs(q - 1) * 100, 6)) + "\\,\\%") + ".",
{ ctx: "evolutions", guide: [GD("Coefficient de la hausse ?", 1 + t1 / 100, M(N(1 + t1 / 100))), GD("Coefficient de la baisse ?", 1 - t2 / 100, M(N(1 - t2 / 100))), GD(M("\\frac{V_f}{V_0}") + " ?", q, M(N(q)) + ".")],
traps: [TD(1 + (t1 - t2) / 100, "Les pourcentages ne s'ajoutent pas : on multiplie les coefficients."), TD(q * 100, "Le quotient est un nombre sans unité, proche de 1.")] }); },
() => { const [p, r] = pk([[1, 2], [2, 1], [1, 3], [3, 1], [2, 2], [2, 3], [3, 2], [3, 3]]), q = p + r, k = p * r;
return QN("Pour tout entier " + M("n \\geqslant 1") + ", on compare " + M("A = \\frac{n + " + p + "}{n}") + " et " + M("B = \\frac{n + " + q + "}{n + " + r + "}") + ". On obtient " + M("A - B = \\frac{k}{n(n + " + r + ")}") + ". Que vaut " + M("k") + " ?", k,
"Même dénominateur " + M("n(n + " + r + ")") + " : numérateur " + M("(n + " + p + ")(n + " + r + ") - n(n + " + q + ") = n^2 + " + q + "n + " + k + " - n^2 - " + q + "n = " + k) + ". " + M("A - B > 0") + " : " + M("A > B") + " pour tout " + M("n") + ".",
{ ctx: "diff-fractions-n", guide: [GX("Développe " + M("(n + " + p + ")(n + " + r + ")") + ".", "n^2+" + q + "*n+" + k, M("n^2 + " + q + "n + " + k) + "."), GR(M("k") + " ?", k, M(k) + ".")],
traps: [TR(p - q + r === 0 ? q : p + r, "Développe (n + " + p + ")(n + " + r + ") : le terme constant est " + p + " × " + r + "."), TR(-k, "On calcule A − B, pas B − A.")] }); },
() => { const [a, b, q, k, ka, kb] = pk([[2, 3, "\\frac{32}{27}", 20, 5, 3], [2, 3, "\\frac{8}{9}", 10, 3, 2], [5, 2, "\\frac{125}{128}", 10, 3, 7], [3, 2, "\\frac{9}{8}", 20, 2, 3], [7, 2, "\\frac{49}{64}", 15, 2, 6]]), v = a ** ka / b ** kb;
return QF("On compare " + M("A = " + a + "^{" + ka * k + "}") + " et " + M("B = " + b + "^{" + kb * k + "}") + " : " + M("\\frac{A}{B} = q^{" + k + "}") + ". Quelle est la fraction " + M("q") + " ? (puis compare-la à 1)", v,
M("A = (" + a + "^{" + ka + "})^{" + k + "}") + " et " + M("B = (" + b + "^{" + kb + "})^{" + k + "}") + ", donc " + M("\\frac{A}{B} = \\left(\\frac{" + a ** ka + "}{" + b ** kb + "}\\right)^{" + k + "}") + ". " + M("q = " + q) + (v > 1 ? " > 1, donc " + M("A > B") : " < 1, donc " + M("A < B")) + ".",
{ ctx: "grandes-puissances", guide: [GR(M(a + "^{" + ka + "}") + " ?", a ** ka, M(a ** ka) + "."), GR(M(b + "^{" + kb + "}") + " ?", b ** kb, M(b ** kb) + "."), GR(M("q") + " ?", v, M(q) + ".")],
traps: [TR(1 / v, "C'est B ÷ A."), TR(rnd(a / b, 9), "Regroupe les exposants : " + M(a + "^{" + ka * k + "} = (" + a + "^{" + ka + "})^{" + k + "}") + ".")] }); },
],
};


const plot2 = (f, g, xr, yr, lab) => FIG.plot([{ f }, { f: g, cls: "f-blue" }], [], { xr, yr, numbers: true, label: lab });
const lr = (a, b) => (a === 1 ? "x" : a === -1 ? "-x" : N(a) + "x") + (b ? sg(b) : "");
const PC = {
1: [
() => { const a = R.int(-4, 4), b = R.int(-6, 6), c = a + nz(-4, 4), d = R.int(-8, 8), m = a - c, r = (d - b) / m; if (!Number.isInteger(r * 2) || !r) return null;
const ivs = m > 0 ? [[r, false, Infinity, false]] : [[-Infinity, false, r, false]];
return QS("Soit " + M("f(x) = x^2" + (a ? sg(a) + "x" : "") + (b ? sg(b) : "")) + " et " + M("g(x) = x^2" + (c ? sg(c) + "x" : "") + (d ? sg(d) : "")) + ". Sur quel intervalle la courbe de " + M("f") + " est-elle strictement au-dessus de celle de " + M("g") + " ?", ivs,
M("f(x) - g(x) = " + lr(m, b - d)) + ". " + M("f(x) - g(x) > 0 \\iff x " + (m > 0 ? ">" : "<") + " " + F(r)) + " (on divise par " + M(N(m)) + (m < 0 ? ", négatif : le sens change" : "") + ").",
{ ctx: "affine-diff", guide: [GX(M("f(x) - g(x)") + " ?", (m === 1 ? "" : m === -1 ? "-" : m + "*") + "x" + (b - d < 0 ? "-" + (d - b) : b - d ? "+" + (b - d) : ""), M(lr(m, b - d)) + "."), GR("Valeur qui annule " + M("f(x) - g(x)") + " ?", r, M(F(r)) + "."), { ask: "Intervalle ?", spec: solsetSpec(ivs), sol: M(m > 0 ? "]" + F(r) + " \\,;\\, +\\infty[" : "]-\\infty \\,;\\, " + F(r) + "[") + "." }],
traps: [TS(m > 0 ? [[-Infinity, false, r, false]] : [[r, false, Infinity, false]], m < 0 ? "En divisant par un nombre négatif, le sens de l'inégalité change." : "C'est là où \\(C_f\\) est au-dessous.")] }); },
() => { const a = R.int(-3, 3), b = R.int(-6, 6), m = nz(-4, 4), r = nz(-5, 5), c = a - m, d = b + m * r;
return QN("Les courbes de " + M("f(x) = 2x^2" + (a ? sg(a) + "x" : "") + (b ? sg(b) : "")) + " et " + M("g(x) = 2x^2" + (c ? sg(c) + "x" : "") + (d ? sg(d) : "")) + " se coupent en un seul point. Quelle est son abscisse ?", r,
M("f(x) = g(x) \\iff f(x) - g(x) = 0 \\iff " + lr(m, b - d) + " = 0 \\iff x = " + r) + ".",
{ ctx: "intersection", guide: [GR("Coefficient de " + M("x") + " dans " + M("f(x) - g(x)") + " ?", m, M(a + " - " + NP(c) + " = " + m) + "."), GR("Abscisse ?", r, M("x = " + r) + ".")],
traps: [TR(-r, "Résous " + m + "x " + (b - d < 0 ? "− " + (d - b) : "+ " + (b - d)) + " = 0 avec soin (signe)."), TR(b - d, "Il faut diviser par le coefficient de x.")] }); },
() => { const a = pk([3, 4, 5, 6, -3, -4]);
return QN("Soit " + M("f(x) = x^2 + " + a * a) + " et " + M("g(x) = " + 2 * a + "x") + ". On a " + M("f(x) - g(x) = (x " + (a > 0 ? "-" : "+") + " " + Math.abs(a) + ")^2 \\geqslant 0") + " : la courbe de " + M("f") + " est au-dessus de celle de " + M("g") + ". En quelle abscisse se touchent-elles ?", a,
M("f(x) - g(x) = (x " + (a > 0 ? "-" : "+") + " " + Math.abs(a) + ")^2") + " s'annule seulement en " + M("x = " + a) + " : les courbes se touchent en ce point (la droite est tangente à la parabole) ; partout ailleurs, " + M("C_f") + " est strictement au-dessus.",
{ ctx: "contact", fig: plot2((x) => x * x + a * a, (x) => 2 * a * x, a > 0 ? [-2, a + 3] : [a - 3, 2], [-2, a * a * 2 + 4], "parabole et droite tangente"), guide: [GR("Valeur qui annule " + M("(x " + (a > 0 ? "-" : "+") + " " + Math.abs(a) + ")^2") + " ?", a, M(a) + ".")],
traps: [TR(-a, "(x − k)² s'annule pour x = k : attention au signe."), TR(a * a, "C'est la valeur de f(x) − g(x) en 0, pas une abscisse de contact.")] }); },
],
2: [
() => { const [r1, r2] = pk([[-1, 3], [-2, 1], [1, 4], [-3, 2], [0.5, 3], [-1, 2], [2, 5]]), s = r1 + r2, p = r1 * r2;
return QS("Sur quel intervalle la parabole " + M("y = x^2") + " est-elle strictement au-dessous de la droite " + M("y = " + lr(s, -p)) + " ?", [[r1, false, r2, false]],
M("x^2 - (" + lr(s, -p) + ") = x^2" + (s ? sg(-s) + "x" : "") + (p ? sg(p) : "") + " = (x" + sg(-r1) + ")(x" + sg(-r2) + ")") + " : négatif entre les racines " + M(F(r1)) + " et " + M(F(r2)) + ". La parabole est au-dessous de la droite sur " + M("]" + F(r1) + " \\,;\\, " + F(r2) + "[") + ".",
{ ctx: "parabole-droite", fig: plot2((x) => x * x, (x) => s * x - p, [Math.min(r1, 0) - 2, Math.max(r2, 0) + 2], [-3, Math.max(r1 * r1, r2 * r2) + 3], "parabole et droite"), guide: [GSet2("Racines de " + M("x^2" + (s ? sg(-s) + "x" : "") + (p ? sg(p) : "")) + " ?", [r1, r2]), { ask: "Intervalle ?", spec: solsetSpec([[r1, false, r2, false]]), sol: M("]" + F(r1) + " \\,;\\, " + F(r2) + "[") + "." }],
traps: [TS([[-Infinity, false, r1, false], [r2, false, Infinity, false]], "C'est là où la parabole est au-dessus : un trinôme (a > 0) est négatif entre ses racines.")] }); },
() => { const [r1, r2] = pk([[-2, 3], [-1, 4], [1, 3], [-4, -1], [-3, 2], [2, 6]]), s = r1 + r2, p = r1 * r2, b = R.int(-3, 3), c = R.int(-4, 4);
const ivs = [[-Infinity, false, r1, false], [r2, false, Infinity, false]];
return QS("Soit " + M("f(x) = 2x^2" + (b - s ? sg(b - s) + "x" : "") + (c + p ? sg(c + p) : "")) + " et " + M("g(x) = x^2" + (b ? sg(b) + "x" : "") + (c ? sg(c) : "")) + ". Sur quel ensemble la courbe de " + M("f") + " est-elle strictement au-dessus de celle de " + M("g") + " ?", ivs,
M("f(x) - g(x) = x^2" + (s ? sg(-s) + "x" : "") + (p ? sg(p) : "") + " = (x" + sg(-r1) + ")(x" + sg(-r2) + ")") + ", positif à l'extérieur des racines : " + M("]-\\infty \\,;\\, " + r1 + "[ \\cup ]" + r2 + " \\,;\\, +\\infty[") + ".",
{ ctx: "deux-paraboles", guide: [GX(M("f(x) - g(x)") + " ?", "x^2" + (s ? (-s > 0 ? "+" : "") + -s + "*x" : "") + (p ? (p > 0 ? "+" : "") + p : ""), M("x^2" + (s ? sg(-s) + "x" : "") + (p ? sg(p) : "")) + "."), GSet2("Racines ?", [r1, r2]), { ask: "Ensemble ?", spec: solsetSpec(ivs), sol: M("]-\\infty \\,;\\, " + r1 + "[ \\cup ]" + r2 + " \\,;\\, +\\infty[") + "." }],
traps: [TS([[r1, false, r2, false]], "Entre les racines, f − g est négatif : \\(C_f\\) y est au-dessous.")] }); },
() => { const k = pk([2, 3, 4, 1.5, 2.5]), m = rnd(k - k * Math.log(k), 9);
return QR("On étudie la position de la courbe de " + M("x \\mapsto e^x") + " par rapport à la droite " + M("y = " + N(k) + "x") + " avec " + M("h(x) = e^x - " + N(k) + "x") + ". Quel est le minimum de " + M("h") + " sur " + M("\\mathbb{R}") + " ? (au centième)", m, 0.01,
M("h'(x) = e^x - " + N(k)) + ", nulle en " + M("x = \\ln " + N(k)) + " (négative avant, positive après) : minimum " + M("h(\\ln " + N(k) + ") = " + N(k) + " - " + N(k) + "\\ln " + N(k) + " \\approx " + N(rnd(m, 2))) + ". " + (m > 0 ? "Il est positif : la courbe est toujours au-dessus de la droite." : "Il est négatif : la courbe passe au-dessous de la droite autour de " + M("\\ln " + N(k)) + "."),
{ ctx: "exp-droite", guide: [GR("Abscisse du minimum (" + M("h'(x) = 0") + ", au centième) ?", Math.log(k), M("\\ln " + N(k) + " \\approx " + N(rnd(Math.log(k), 2))) + ".", 0.01), GR("Minimum (au centième) ?", m, M("\\approx " + N(rnd(m, 2))) + ".", 0.01)],
traps: [TR(rnd(1 - k * Math.log(k), 9), "\\(h(\\ln k) = e^{\\ln k} − k \\ln k = k − k \\ln k\\) : \\(e^{\\ln k}\\) vaut k, pas 1."), TR(rnd(Math.log(k), 9), "C'est l'abscisse du minimum ; on demande sa valeur.")] }); },
],
3: [
() => { const a = pk([2, 3, -2, -3]);
return QN("La tangente à la courbe de " + M("f(x) = x^3") + " au point d'abscisse " + M(a) + " a pour équation " + M("y = " + 3 * a * a + "x" + sg(-2 * a ** 3)) + ". En quelle autre abscisse la tangente recoupe-t-elle la courbe ? (On étudie " + M("d(x) = x^3 - " + 3 * a * a + "x" + sg(2 * a ** 3)) + ", dont " + M(a) + " est racine double.)", -2 * a,
M("(x" + sg(-a) + ")^2(x" + sg(2 * a) + ") = 0 \\iff x = " + a + " \\text{ ou } x = " + -2 * a) + ". En " + M(a) + ", c'est le point de contact ; l'autre point commun est en " + M(-2 * a) + ". Le signe de " + M("x" + sg(2 * a)) + " donne la position : courbe au-dessus de la tangente pour " + M("x > " + -2 * a) + ".",
{ ctx: "tangente-recoupe", fig: plot2((x) => x ** 3, (x) => 3 * a * a * x - 2 * a ** 3, [-Math.abs(2 * a) - 1, Math.abs(2 * a) + 1], [-30, 30], "cubique et tangente"), guide: [GX("Factorise " + M("d(x)") + " sous la forme " + M("(x" + sg(-a) + ")^2(x + c)") + " : écris " + M("d(x)") + " factorisé.", "(x" + (a > 0 ? "-" : "+") + Math.abs(a) + ")^2*(x" + (2 * a > 0 ? "+" : "-") + Math.abs(2 * a) + ")", M("(x" + sg(-a) + ")^2(x" + sg(2 * a) + ")") + " (le terme constant donne " + M("a^2 c = " + 2 * a ** 3) + ")."), GR("Autre abscisse ?", -2 * a, M(-2 * a) + ".")],
traps: [TR(a, "C'est le point de contact ; on cherche l'autre point commun."), TR(2 * a, "x " + (2 * a > 0 ? "+ " : "− ") + Math.abs(2 * a) + " = 0 donne x = " + -2 * a + ".")] }); },
() => { const p = nz(-4, 4), q = R.int(p * p + 2, p * p + 12), mx = q - p * p;
return QS("Pour quelles valeurs du réel " + M("m") + " la droite " + M("y = m") + " est-elle strictement au-dessous de la parabole " + M("y = x^2" + sg(-2 * p) + "x" + sg(q)) + " pour tout réel " + M("x") + " ?", [[-Infinity, false, mx, false]],
M("x^2" + sg(-2 * p) + "x" + sg(q) + " = (x" + sg(-p) + ")^2 + " + mx) + " : la parabole a pour minimum " + M(mx) + " (en " + M("x = " + p) + "). La droite est au-dessous partout si " + M("m < " + mx) + ".",
{ ctx: "parametre-m", guide: [GR("Abscisse du sommet ?", p, M("\\frac{" + 2 * p + "}{2} = " + p) + "."), GR("Minimum de la parabole ?", mx, M(mx) + "."), { ask: "Valeurs de " + M("m") + " ?", spec: solsetSpec([[-Infinity, false, mx, false]]), sol: M("m < " + mx) + "." }],
traps: [TS([[-Infinity, false, mx, true]], "Pour m = " + mx + ", la droite touche la parabole : « strictement au-dessous » exclut ce cas."), TS([[-Infinity, false, q, false]], "Le minimum de la parabole n'est pas " + q + " (valeur en 0) : cherche le sommet.")] }); },
() => { const r = R.int(2, 4), c = R.int(-3, 3), d = R.int(-5, 5), ivs = [[-r, false, 0, false], [r, false, Infinity, false]];
return QS("Soit " + M("f(x) = x^3" + (c ? sg(c) + "x^2" : "") + (d ? sg(d) : "")) + " et " + M("g(x) = " + (c ? co(c, "x^2") + " + " : "") + r * r + "x" + (d ? sg(d) : "")) + ". Sur quel ensemble la courbe de " + M("f") + " est-elle strictement au-dessus de celle de " + M("g") + " ?", ivs,
M("f(x) - g(x) = x^3 - " + r * r + "x = x(x - " + r + ")(x + " + r + ")") + ". Tableau de signes : positif sur " + M("]-" + r + " \\,;\\, 0[ \\cup ]" + r + " \\,;\\, +\\infty[") + ".",
{ ctx: "cubique-signe", guide: [GX(M("f(x) - g(x)") + " ?", "x^3-" + r * r + "*x", M("x^3 - " + r * r + "x") + "."), GSet2("Valeurs qui l'annulent ?", [-r, 0, r]), { ask: "Ensemble ?", spec: solsetSpec(ivs), sol: M("]-" + r + " \\,;\\, 0[ \\cup ]" + r + " \\,;\\, +\\infty[") + "." }],
traps: [TS([[r, false, Infinity, false]], "x³ − " + r * r + "x = x(x² − " + r * r + ") : trois racines, fais un tableau de signes."), TS([[-Infinity, false, -r, false], [0, false, r, false]], "C'est là où \\(C_f\\) est au-dessous.")] }); },
],
};
function GSet2(ask, vals) { return { ask, spec: { kind: "set", values: [...new Set(vals)] }, sol: vals.map((v) => M(F(v))).join(" ; ") + "." }; }


const IM = {
1: [
() => { const a = R.int(-2, 3), b = a + R.int(2, 5), m = R.int(1, 4), Mx = m + R.int(2, 5), up = R.rand() < 0.5, v = (up ? Mx : m) * (b - a);
return QN("Une fonction " + M("f") + " continue vérifie " + M(m + " \\leqslant f(x) \\leqslant " + Mx) + " pour tout " + M("x \\in [" + a + " \\,;\\, " + b + "]") + ". Quel " + (up ? "majorant" : "minorant") + " de " + M("\\int_{" + a + "}^{" + b + "} f(x)\\,dx") + " obtient-on en intégrant cet encadrement ?", v,
"Par positivité de l'intégrale (croissance) : " + M(m + "(" + b + " - " + NP(a) + ") \\leqslant \\int_{" + a + "}^{" + b + "} f(x)\\,dx \\leqslant " + Mx + "(" + b + " - " + NP(a) + ")") + ", soit " + M((m * (b - a)) + " \\leqslant I \\leqslant " + Mx * (b - a)) + ".",
{ ctx: "encadrement-" + (up ? "max" : "min"), guide: [GR("Longueur de l'intervalle ?", b - a, M(b + " - " + NP(a) + " = " + (b - a)) + "."), GR((up ? "Majorant" : "Minorant") + " ?", v, M(v) + ".")],
traps: [TR(up ? Mx : m, "On intègre la constante sur l'intervalle : on multiplie par sa longueur " + (b - a) + "."), TR((up ? m : Mx) * (b - a), up ? "C'est le minorant." : "C'est le majorant.")] }); },
() => { const [fx, f, a, b, fa, fb, nm] = pk([["\\sqrt{x^2 + 9}", (x) => Math.sqrt(x * x + 9), 0, 4, 3, 5, "rac9"], ["\\sqrt{x^2 + 16}", (x) => Math.sqrt(x * x + 16), 0, 3, 4, 5, "rac16"], ["\\sqrt{x^2 + 36}", (x) => Math.sqrt(x * x + 36), 0, 8, 6, 10, "rac36"], ["\\frac{12}{x + 2}", (x) => 12 / (x + 2), 1, 4, 4, 2, "inverse"], ["\\sqrt{x^2 + 25}", (x) => Math.sqrt(x * x + 25), 0, 12, 5, 13, "rac25"]]), up = R.rand() < 0.5, mn = Math.min(fa, fb), mx = Math.max(fa, fb), v = (up ? mx : mn) * (b - a);
return QN("La fonction " + M("f(x) = " + fx) + " est " + (fa < fb ? "croissante" : "décroissante") + " sur " + M("[" + a + " \\,;\\, " + b + "]") + ", avec " + M("f(" + a + ") = " + fa) + " et " + M("f(" + b + ") = " + fb) + ". Quel " + (up ? "majorant" : "minorant") + " de " + M("\\int_{" + a + "}^{" + b + "} f(x)\\,dx") + " en déduit-on ?", v,
"Sur l'intervalle, " + M(mn + " \\leqslant f(x) \\leqslant " + mx) + " ; en intégrant : " + M(mn * (b - a) + " \\leqslant \\int_{" + a + "}^{" + b + "} f(x)\\,dx \\leqslant " + mx * (b - a)) + ".",
{ ctx: "monotone-" + nm, guide: [GR("Valeur " + (up ? "maximale" : "minimale") + " de " + M("f") + " sur l'intervalle ?", up ? mx : mn, M(up ? mx : mn) + "."), GR((up ? "Majorant" : "Minorant") + " ?", v, M(v) + ".")],
traps: [TR((up ? mn : mx) * (b - a), up ? "Pour majorer, on prend la plus grande valeur de f." : "Pour minorer, on prend la plus petite valeur de f."), TR(up ? mx : mn, "Multiplie par la longueur de l'intervalle (" + (b - a) + ").")] }); },
() => { const a = R.int(0, 4), b = a + R.int(2, 6), mu = dec1(1.5, 8.5), v = rnd(mu * (b - a), 6);
return QD("La valeur moyenne d'une fonction continue " + M("f") + " sur " + M("[" + a + " \\,;\\, " + b + "]") + " vaut " + M(N(mu)) + ". Que vaut " + M("\\int_{" + a + "}^{" + b + "} f(x)\\,dx") + " ?", v,
"Valeur moyenne " + M("\\mu = \\frac{1}{b - a}\\int_a^b f(x)\\,dx") + ", donc " + M("\\int_{" + a + "}^{" + b + "} f(x)\\,dx = " + (b - a) + " \\times " + N(mu) + " = " + N(v)) + ".",
{ ctx: "valeur-moyenne", guide: [GR("Longueur " + M("b - a") + " ?", b - a, M(b - a) + "."), GD("Intégrale ?", v, M(N(v)) + ".")],
traps: [TD(mu / (b - a), "μ = I ÷ (b − a), donc I = μ × (b − a)."), TD(mu * b, "On multiplie par la longueur b − a, pas par b.")] }); },
],
2: [
() => { const b = pk([1, 2, 3]), v = rnd(1 - Math.exp(-b), 9);
return QR("Sur " + M("[0 \\,;\\, " + b + "]") + ", " + M("0 \\leqslant \\sin x \\leqslant 1") + ". Majore " + M("I = \\int_0^{" + b + "} e^{-x}\\sin x\\,dx") + " par l'intégrale de " + M("e^{-x}") + " : quel majorant obtient-on ? (au centième)", v, 0.01,
M("e^{-x} > 0") + " et " + M("\\sin x \\leqslant 1") + " : " + M("e^{-x}\\sin x \\leqslant e^{-x}") + ". Donc " + M("I \\leqslant \\int_0^{" + b + "} e^{-x}\\,dx = \\left[-e^{-x}\\right]_0^{" + b + "} = 1 - e^{-" + b + "} \\approx " + N(rnd(v, 2))) + ".",
{ ctx: "majorer-exp-sin", guide: [GX("Une primitive de " + M("e^{-x}") + " ?", "-exp(-x)", M("-e^{-x}") + "."), GR("Majorant (au centième) ?", v, M("1 - e^{-" + b + "} \\approx " + N(rnd(v, 2))) + ".", 0.01)],
traps: [TR(b, "On intègre " + M("e^{-x}") + ", pas 1 : " + M("\\int_0^{" + b + "} e^{-x}\\,dx = 1 - e^{-" + b + "}") + "."), TR(rnd(Math.exp(-b) - 1, 9), M("\\left[-e^{-x}\\right]_0^{" + b + "} = -e^{-" + b + "} + 1") + ".")] }); },
() => { const a = R.int(0, 3), b = a + R.int(1, 4), up = R.rand() < 0.5, v = up ? (b - a) / (1 + a) : (b - a) / (1 + b);
return QF("La fonction " + M("f(x) = \\frac{1}{1 + x}") + " est décroissante sur " + M("[" + a + " \\,;\\, " + b + "]") + ". En déduis un " + (up ? "majorant" : "minorant") + " de " + M("\\int_{" + a + "}^{" + b + "} \\frac{dx}{1 + x}") + " (fraction).", v,
M("f(" + b + ") \\leqslant f(x) \\leqslant f(" + a + ")") + ", soit " + M(F(1 / (1 + b)) + " \\leqslant f(x) \\leqslant " + F(1 / (1 + a))) + ". En intégrant sur un intervalle de longueur " + M(b - a) + " : " + M(F((b - a) / (1 + b)) + " \\leqslant I \\leqslant " + F((b - a) / (1 + a))) + ".",
{ ctx: "decroissante-" + (up ? "max" : "min"), guide: [GR("Valeur " + (up ? "maximale" : "minimale") + " de " + M("f") + " ?", up ? 1 / (1 + a) : 1 / (1 + b), M(F(up ? 1 / (1 + a) : 1 / (1 + b))) + " (en " + (up ? a : b) + ")."), GR((up ? "Majorant" : "Minorant") + " ?", v, M(F(v)) + ".")],
traps: [TR(up ? (b - a) / (1 + b) : (b - a) / (1 + a), "f est décroissante : son maximum est en " + a + ", son minimum en " + b + "."), TR(up ? 1 / (1 + a) : 1 / (1 + b), "Multiplie par la longueur de l'intervalle.")] }); },
() => { const [fx, gx, v, sens, nm, why] = pk([["e^{x^2}", "e^{x}", Math.E - 1, "majorant", "ex2", "x^2 \\leqslant x"], ["e^{x^3}", "e^{x}", Math.E - 1, "majorant", "ex3", "x^3 \\leqslant x"], ["\\frac{1}{1 + x^2}", "\\frac{1}{1 + x}", Math.log(2), "minorant", "inv", "1 + x^2 \\leqslant 1 + x"], ["\\sqrt{x}", "x", 0.5, "minorant", "rac", "x \\leqslant \\sqrt{x}"]]);
return QR("Sur " + M("[0 \\,;\\, 1]") + ", on a " + M(why) + ". En comparant " + M(fx) + " et " + M(gx) + ", quel " + sens + " de " + M("\\int_0^{\\,1} " + fx + "\\,dx") + " obtient-on ? (au centième)", rnd(v, 9), 0.01,
"Sur " + M("[0 \\,;\\, 1]") + " : " + M(why) + ", donc " + M(fx + (sens === "majorant" ? " \\leqslant " : " \\geqslant ") + gx) + ". Par croissance de l'intégrale : " + M("\\int_0^{\\,1} " + fx + "\\,dx" + (sens === "majorant" ? " \\leqslant " : " \\geqslant ") + "\\int_0^{\\,1} " + gx + "\\,dx \\approx " + N(rnd(v, 2))) + ".",
{ ctx: "comparer-" + nm, guide: [GR(M("\\int_0^{\\,1} " + gx + "\\,dx") + " (au centième) ?", rnd(v, 9), M("\\approx " + N(rnd(v, 2))) + ".", 0.01)],
traps: [TR(1, "On intègre " + M(gx) + " sur [0 ; 1], pas la constante 1."), TR(rnd(Math.E, 9), "∫₀¹ eˣ dx = e − 1.")] }); },
],
3: [
() => { const n = pk([2, 3, 4]), up = R.rand() < 0.5; let s = 0; for (let k = up ? 0 : 1; k < (up ? n : n + 1); k++) s += 1 / (n + k);
return QF("On encadre " + M("\\int_1^2 \\frac{dx}{x}") + " par la méthode des rectangles avec " + M(n) + " rectangles de même largeur. " + M("x \\mapsto \\frac{1}{x}") + " est décroissante : les rectangles de hauteur la valeur " + (up ? "à gauche" : "à droite") + " donnent un " + (up ? "majorant" : "minorant") + ". Lequel ? (fraction)", s,
"Largeur " + M("\\frac{1}{" + n + "}") + ". Hauteurs : " + Array.from({ length: n }, (_, k) => M(F(1 / (1 + (k + (up ? 0 : 1)) / n)))).join(", ") + ". Somme des aires : " + M(F(s) + " \\approx " + N(rnd(s, 3))) + " (et " + M("\\ln 2 \\approx 0{,}693") + ").",
{ ctx: "rectangles-" + (up ? "gauche" : "droite"), guide: [GR("Largeur d'un rectangle ?", 1 / n, M("\\frac{1}{" + n + "}") + "."), GR("Hauteur du premier rectangle ?", 1 / (1 + (up ? 0 : 1) / n), M(F(1 / (1 + (up ? 0 : 1) / n))) + "."), GR((up ? "Majorant" : "Minorant") + " ?", s, M(F(s)) + ".")],
traps: [TR(rnd(Math.log(2), 9), "C'est la valeur exacte ln 2 ; on demande la somme des rectangles."), TR(rnd(s * n, 9), "Chaque aire = largeur × hauteur : multiplie par 1/" + n + ".")] }); },
() => { const n = R.int(4, 12), up = R.rand() < 0.5, v = up ? 1 / (n + 1) : 1 / (2 * (n + 1));
return QF("Soit " + M("I_n = \\int_0^{\\,1} \\frac{x^{" + "n}}{1 + x}\\,dx") + ". Pour " + M("x \\in [0 \\,;\\, 1]") + ", " + M("\\frac{x^n}{2} \\leqslant \\frac{x^n}{1 + x} \\leqslant x^n") + ". Donne le " + (up ? "majorant" : "minorant") + " de " + M("I_{" + n + "}") + " obtenu en intégrant (fraction).", v,
M("\\int_0^{\\,1} x^n\\,dx = \\frac{1}{n + 1}") + " : " + M("\\frac{1}{2(n + 1)} \\leqslant I_n \\leqslant \\frac{1}{n + 1}") + ". Pour " + M("n = " + n) + " : " + M(F(1 / (2 * (n + 1))) + " \\leqslant I_{" + n + "} \\leqslant " + F(1 / (n + 1))) + ". Donc " + M("I_n \\to 0") + ".",
{ ctx: "majorant-xn-" + (up ? "max" : "min"), guide: [GR(M("\\int_0^{\\,1} x^{" + n + "}\\,dx") + " ?", 1 / (n + 1), M("\\frac{1}{" + (n + 1) + "}") + "."), GR((up ? "Majorant" : "Minorant") + " ?", v, M(F(v)) + ".")],
traps: [TR(up ? 1 / n : 1 / (n + 1), up ? "Une primitive de \\(x^n\\) est \\(\\frac{x^{n+1}}{n + 1}\\)." : "Le minorant vient de xⁿ/2 : on divise encore par 2."), TR(up ? 1 / (2 * (n + 1)) : 1 / (2 * n), up ? "C'est le minorant." : "∫₀¹ xⁿ dx = 1/(n + 1).")] }); },
() => { const [s, n] = pk([[0.01, 99], [0.02, 49], [0.04, 24], [0.05, 19], [0.005, 199], [0.025, 39]]);
return QN("On sait que " + M("0 \\leqslant I_n \\leqslant \\frac{1}{n + 1}") + " pour tout entier " + M("n") + ". À partir de quel entier " + M("n") + " l'encadrement garantit-il " + M("I_n \\leqslant " + N(s)) + " ?", n,
M("\\frac{1}{n + 1} \\leqslant " + N(s) + " \\iff n + 1 \\geqslant " + N(rnd(1 / s, 6)) + " \\iff n \\geqslant " + n) + ". La suite " + M("(I_n)") + " tend vers 0 (théorème des gendarmes).",
{ ctx: "seuil", guide: [GR(M("\\frac{1}{" + N(s) + "}") + " ?", rnd(1 / s, 9), M(N(rnd(1 / s, 6))) + "."), GR(M("n") + " ?", n, M(n) + ".")],
traps: [TR(n + 1, "1/(n + 1) ≤ " + D(s) + " ⇔ n + 1 ≥ " + (n + 1) + ", donc n ≥ " + n + "."), TR(n - 1, "Pour n = " + (n - 1) + ", 1/(n + 1) = 1/" + n + " > " + D(s) + ".")] }); },
],
};


const SI = {
1: [
() => { const b = pk([2, 3]), n = pk([2, 3, 4]), v = b ** (n + 1) / (n + 1);
return QF("Pour tout entier " + M("n \\geqslant 0") + ", on pose " + M("I_n = \\int_0^{" + b + "} x^n\\,dx") + ". Calcule " + M("I_{" + n + "}") + ".", v,
"Une primitive de " + M("x^n") + " est " + M("\\frac{x^{n+1}}{n + 1}") + " : " + M("I_{" + n + "} = \\left[\\frac{x^{" + (n + 1) + "}}{" + (n + 1) + "}\\right]_0^{" + b + "} = \\frac{" + b ** (n + 1) + "}{" + (n + 1) + "}" + (Number.isInteger(v) ? " = " + v : "")) + ".",
{ ctx: "puissance", guide: [GR(M(b + "^{" + (n + 1) + "}") + " ?", b ** (n + 1), M(b ** (n + 1)) + "."), GR(M("I_{" + n + "}") + " ?", v, M(F(v)) + ".")],
traps: [TR(b ** n / n, "Une primitive de \\(x^n\\) est \\(\\frac{x^{n+1}}{n + 1}\\)."), TR(b ** (n + 1), "N'oublie pas de diviser par n + 1.")] }); },
() => { const n = R.int(2, 7), v = 1 / ((n + 1) * (n + 2));
return QF("On pose " + M("I_n = \\int_0^{\\,1} x^n\\,dx") + ". Calcule " + M("I_{" + n + "} - I_{" + (n + 1) + "}") + " (fraction). Son signe donne le sens de variation de la suite.", v,
M("I_n = \\frac{1}{n + 1}") + " : " + M("I_{" + n + "} - I_{" + (n + 1) + "} = \\frac{1}{" + (n + 1) + "} - \\frac{1}{" + (n + 2) + "} = " + F(v) + " > 0") + " : la suite est décroissante (sur " + M("[0 \\,;\\, 1]") + ", " + M("x^{n+1} \\leqslant x^n") + ").",
{ ctx: "difference", guide: [GR(M("I_{" + n + "}") + " ?", 1 / (n + 1), M("\\frac{1}{" + (n + 1) + "}") + "."), GR(M("I_{" + (n + 1) + "}") + " ?", 1 / (n + 2), M("\\frac{1}{" + (n + 2) + "}") + "."), GR("Différence ?", v, M(F(v)) + ".")],
traps: [TR(-v, "C'est \\(I_{n+1} - I_n\\)."), TR(1 / (n + 1), "C'est " + M("I_{" + n + "}") + " seul.")] }); },
() => { const n = pk([2, 3, 4, 5]), v = rnd((1 - Math.exp(-n)) / n, 9);
return QR("Pour tout entier " + M("n \\geqslant 1") + ", " + M("J_n = \\int_0^{\\,1} e^{-nx}\\,dx") + ". Calcule " + M("J_{" + n + "}") + " (au centième).", v, 0.01,
"Une primitive de " + M("e^{-nx}") + " est " + M("-\\frac{1}{n}e^{-nx}") + " : " + M("J_{" + n + "} = \\frac{1 - e^{-" + n + "}}{" + n + "} \\approx " + N(rnd(v, 2))) + ".",
{ ctx: "exponentielle", guide: [GX("Une primitive de " + M("e^{-" + n + "x}") + " ?", "-exp(-" + n + "*x)/" + n, M("-\\frac{1}{" + n + "}e^{-" + n + "x}") + "."), GR(M("J_{" + n + "}") + " (au centième) ?", v, M("\\approx " + N(rnd(v, 2))) + ".", 0.01)],
traps: [TR(rnd(1 - Math.exp(-n), 9), "La primitive de \\(e^{-nx}\\) a un facteur \\(\\frac{1}{n}\\)."), TR(rnd(Math.exp(-n), 9), "\\(J_n = \\left[-\\frac{e^{-nx}}{n}\\right]_0^1 = \\frac{1 - e^{-n}}{n}\\).")] }); },
],
2: [
() => { const n = pk([2, 3]), I = [Math.E - 1]; for (let k = 0; k < 3; k++) I.push(Math.E - (k + 1) * I[k]); const v = rnd(I[n], 9);
return QR("Soit " + M("I_n = \\int_0^{\\,1} x^n e^x\\,dx") + ". Une intégration par parties donne " + M("I_{n+1} = e - (n + 1)I_n") + ", et " + M("I_0 = e - 1") + ". Calcule " + M("I_{" + n + "}") + " (au centième).", v, 0.01,
M("I_1 = e - (e - 1) = 1") + (n >= 2 ? ", " + M("I_2 = e - 2 \\times 1 = e - 2 \\approx 0{,}72") : "") + (n >= 3 ? ", " + M("I_3 = e - 3(e - 2) = 6 - 2e \\approx 0{,}56") : "") + ".",
{ ctx: "ipp-recurrence", guide: [GR(M("I_1") + " ?", 1, M("e - (e - 1) = 1") + "."), GR(M("I_" + n) + " (au centième) ?", v, M("\\approx " + N(rnd(v, 2))) + ".", 0.01)],
traps: [TR(rnd(Math.E - I[n - 1], 9), "La relation est \\(I_{n+1} = e - (n + 1) I_n\\) : le coefficient change à chaque étape."), TR(rnd(I[n - 1], 9), "C'est " + M("I_{" + (n - 1) + "}") + ".")] }); },
() => { const n = pk([1, 2, 3]), I = [Math.log(2)]; for (let k = 0; k < 3; k++) I.push(1 / (k + 1) - I[k]); const v = rnd(I[n], 9);
return QR("Soit " + M("I_n = \\int_0^{\\,1} \\frac{x^n}{1 + x}\\,dx") + ". On a " + M("I_n + I_{n+1} = \\int_0^{\\,1} x^n\\,dx = \\frac{1}{n + 1}") + " et " + M("I_0 = \\ln 2") + ". Calcule " + M("I_{" + n + "}") + " (au centième).", v, 0.01,
M("I_1 = 1 - \\ln 2 \\approx 0{,}31") + (n >= 2 ? ", " + M("I_2 = \\frac{1}{2} - I_1 = \\ln 2 - \\frac{1}{2} \\approx 0{,}19") : "") + (n >= 3 ? ", " + M("I_3 = \\frac{1}{3} - I_2 = \\frac{5}{6} - \\ln 2 \\approx 0{,}14") : "") + ".",
{ ctx: "somme-consecutifs", guide: [GR(M("I_1") + " (au centième) ?", rnd(I[1], 9), M("1 - \\ln 2 \\approx 0{,}31") + ".", 0.01), GR(M("I_" + n) + " (au centième) ?", v, M("\\approx " + N(rnd(v, 2))) + ".", 0.01)].slice(n === 1 ? 1 : 0),
traps: [TR(rnd(1 / (n + 1), 9), "C'est \\(I_n + I_{n+1}\\) ; il faut retrancher le terme précédent."), TR(rnd(1 / n + I[n - 1], 9), "\\(I_n = \\frac{1}{n} - I_{n-1}\\) : on soustrait.")] }); },
() => { const n = R.int(2, 6), v = 1 / ((n + 1) * (n + 2));
return QF("Pour tout entier " + M("n \\geqslant 0") + ", " + M("I_n = \\int_0^{\\,1} x^n(1 - x)\\,dx") + ". Calcule " + M("I_{" + n + "}") + " (fraction).", v,
M("I_n = \\int_0^{\\,1} (x^n - x^{n+1})\\,dx = \\frac{1}{n + 1} - \\frac{1}{n + 2} = \\frac{1}{(n + 1)(n + 2)}") + " : " + M("I_{" + n + "} = " + F(v)) + ". La suite est décroissante et tend vers 0.",
{ ctx: "beta", guide: [GR(M("\\int_0^{\\,1} x^{" + n + "}\\,dx") + " ?", 1 / (n + 1), M("\\frac{1}{" + (n + 1) + "}") + "."), GR(M("\\int_0^{\\,1} x^{" + (n + 1) + "}\\,dx") + " ?", 1 / (n + 2), M("\\frac{1}{" + (n + 2) + "}") + "."), GR(M("I_{" + n + "}") + " ?", v, M(F(v)) + ".")],
traps: [TR(1 / (n + 1), "Développe \\(x^n(1 - x) = x^n - x^{n+1}\\) et intègre les deux termes."), TR(1 / ((n + 1) * n), "\\(\\int_0^1 x^{n+1}\\,dx = \\frac{1}{n + 2}\\).")] }); },
],
3: [
() => { const [txt, v, nm, why] = pk([["x^n e^x", Math.E, "ex", "I_{n+1} = e - (n + 1)I_n"], ["x^n e^{-x}", 1 / Math.E, "emx", "I_{n+1} = (n + 1)I_n - e^{-1}"], ["\\frac{x^n}{1 + x}", 0.5, "inv", "I_n + I_{n+1} = \\frac{1}{n + 1}"]]);
return QR("Soit " + M("I_n = \\int_0^{\\,1} " + txt + "\\,dx") + ". On sait que " + M(why) + ", que " + M("(I_n)") + " est décroissante et tend vers 0. Vers quelle limite tend " + M("n I_n") + " ? (au centième)", rnd(v, 9), 0.01,
nm === "ex" ? M("(n + 1)I_n = e - I_{n+1} \\to e") + ", et " + M("nI_n = (n + 1)I_n - I_n \\to e \\approx 2{,}72") + "." : nm === "emx" ? M("(n + 1)I_n = I_{n+1} + e^{-1} \\to e^{-1}") + ", donc " + M("nI_n \\to e^{-1} \\approx 0{,}37") + "." : "La suite décroît : " + M("2I_{n+1} \\leqslant I_n + I_{n+1} = \\frac{1}{n + 1} \\leqslant 2I_n") + ", d'où " + M("\\frac{n}{2(n + 1)} \\leqslant nI_n \\leqslant \\frac{n}{2n}") + " (au rang suivant) : " + M("nI_n \\to \\frac{1}{2}") + ".",
{ ctx: "limite-nIn-" + nm, guide: [GR("Limite (au centième) ?", rnd(v, 9), M("\\approx " + N(rnd(v, 2))) + ".", 0.01)],
traps: [TR(1, "Utilise la relation : isole \\((n + 1) I_n\\), puis passe à la limite (\\(I_n \\to 0\\))."), TR(rnd(2 * v, 9), "Reprends la relation : seul un terme tend vers 0.")] }); },
() => { const n = pk([3, 4, 5]), I = [Math.PI / 2, 1]; for (let k = 2; k <= 5; k++) I.push(((k - 1) / k) * I[k - 2]); const v = rnd(I[n], 9), ex = n === 3 ? "\\frac{2}{3}" : n === 5 ? "\\frac{8}{15}" : "\\frac{3\\pi}{16}";
return QR("Soit " + M("W_n = \\int_0^{\\frac{\\pi}{2}} \\sin^n x\\,dx") + " (intégrales de Wallis). Par parties, " + M("W_{n+2} = \\frac{n + 1}{n + 2}W_n") + ", avec " + M("W_0 = \\frac{\\pi}{2}") + " et " + M("W_1 = 1") + ". Calcule " + M("W_{" + n + "}") + " (au centième).", v, 0.01,
(n % 2 ? M("W_3 = \\frac{2}{3}W_1 = \\frac{2}{3}") + (n === 5 ? ", " + M("W_5 = \\frac{4}{5}W_3 = \\frac{8}{15}") : "") : M("W_2 = \\frac{1}{2}W_0 = \\frac{\\pi}{4}") + ", " + M("W_4 = \\frac{3}{4}W_2 = \\frac{3\\pi}{16}")) + " : " + M("W_{" + n + "} = " + ex + " \\approx " + N(rnd(v, 2))) + ".",
{ ctx: "wallis", guide: [GR(M("W_{" + (n - 2) + "}") + " (au centième) ?", rnd(I[n - 2], 9), M("\\approx " + N(rnd(I[n - 2], 2))) + ".", 0.01), GR(M("W_{" + n + "}") + " (au centième) ?", v, M(ex + " \\approx " + N(rnd(v, 2))) + ".", 0.01)],
traps: [TR(rnd(((n - 1) / n) * I[n - 1], 9), "La relation relie \\(W_{n+2}\\) à \\(W_n\\) (deux rangs plus bas)."), TR(rnd((n / (n + 1)) * I[n - 2], 9), M("W_{n+2} = \\frac{n + 1}{n + 2} \\times W_n") + " : pour " + M("W_{" + n + "}") + ", le coefficient est " + M("\\frac{" + (n - 1) + "}{" + n + "}") + ".")] }); },
() => { const s = pk([0.1, 0.2, 0.125, 0.25]) , n = Math.round(1 / s);
return QN("Pour tout entier " + M("n \\geqslant 1") + ", " + M("J_n = \\int_0^{\\,1} e^{-nx}\\,dx = \\frac{1 - e^{-n}}{n}") + ". La suite est décroissante. Quel est le plus petit entier " + M("n") + " tel que " + M("J_n < " + N(s)) + " ?", n,
M("J_n < \\frac{1}{n}") + " ; pour " + M("n = " + n) + " : " + M("J_{" + n + "} = " + N(s) + "(1 - e^{-" + n + "}) < " + N(s)) + ". Pour " + M("n = " + (n - 1)) + " : " + M("J_{" + (n - 1) + "} \\approx " + N(rnd((1 - Math.exp(-(n - 1))) / (n - 1), 4)) + " > " + N(s)) + ". Donc " + M("n = " + n) + ".",
{ ctx: "seuil-exp", guide: [GR(M("J_{" + (n - 1) + "}") + " (au millième) ?", rnd((1 - Math.exp(-(n - 1))) / (n - 1), 9), M("\\approx " + N(rnd((1 - Math.exp(-(n - 1))) / (n - 1), 3))) + " : encore trop grand.", 0.001), GR(M("n") + " ?", n, M(n) + ".")],
traps: [TR(n - 1, M("J_{" + (n - 1) + "}") + " ≈ " + D(rnd((1 - Math.exp(-(n - 1))) / (n - 1), 3)) + " n'est pas encore sous " + D(s) + "."), TR(n + 1, M("J_{" + n + "}") + " est déjà sous " + D(s) + ".")] }); },
],
};

Object.assign(PROBS, {
compdiff: [
() => { const prod = pk(["café", "fromage", "chocolat", "thé"]); let pa = 24, pb = 25; for (let k = 0; k < 60; k++) { const b = pk([16, 20, 25, 40, 50]), a = rnd(b * pk([0.8, 0.85, 0.88, 0.9, 0.92, 0.95, 0.96, 1.04, 1.05, 1.08, 1.1, 1.12, 1.2, 1.25]), 6); if (Number.isInteger(a) && a !== b) { pa = a; pb = b; break; } }
const mA = pk([250, 400, 500, 750, 200]), mB = pk([250, 400, 500, 1000, 200].filter((u) => u !== mA)), prA = rnd((pa * mA) / 1000, 2), prB = rnd((pb * mB) / 1000, 2), q = rnd(pa / pb, 4), eu = (v) => M(em(v)) + " €";
return PX("prix-kg-" + prod, "Au rayon " + prod + ", on compare deux paquets : A coûte " + eu(prA) + " pour " + M(mA) + " g, B coûte " + eu(prB) + " pour " + M(mB) + " g.",
[["a) Prix de A au kg (€)", pa], ["b) Prix de B au kg (€)", pb], ["c) Quotient prix de A ÷ prix de B, au kg", q]],
["Prix au kg = prix ÷ masse en kg.", "c) Un quotient inférieur à 1 : A est moins cher au kilo ; supérieur à 1 : plus cher."],
"a) " + M(em(prA) + " \\div " + N(mA / 1000) + " = " + N(pa)) + " € ; b) " + M(em(prB) + " \\div " + N(mB / 1000) + " = " + N(pb)) + " € ; c) " + M("\\frac{" + N(pa) + "}{" + N(pb) + "} = " + N(q) + (q < 1 ? " < 1" : " > 1")) + " : A est " + N(Math.abs(rnd((1 - q) * 100, 2))).replace("{,}", ",") + " % " + (q < 1 ? "moins" : "plus") + " cher au kilo."); },
() => { const p1 = 100 * R.int(80, 400), k1 = pk([1.04, 1.05, 1.06, 1.08]), q1 = 100 * R.int(10, 40), k2 = pk([1.15, 1.2, 1.25, 1.3]), p2 = Math.round(p1 * k1), q2 = Math.round(q1 * k2);
return PX("population", "En dix ans, la ville A est passée de " + M(N(p1)) + " à " + M(N(p2)) + " habitants, et le village B de " + M(N(q1)) + " à " + M(N(q2)) + " habitants.",
[["a) Augmentation de A (habitants)", p2 - p1], ["b) Augmentation de B (habitants)", q2 - q1], ["c) Quotient nouvelle population ÷ ancienne pour B", k2]],
["Comparer par différence : nouvelle − ancienne.", "Comparer par quotient : nouvelle ÷ ancienne ; c'est le coefficient multiplicateur."],
"a) " + M(N(p2) + " - " + N(p1) + " = " + N(p2 - p1)) + " ; b) " + M(N(q2) + " - " + N(q1) + " = " + N(q2 - q1)) + " ; c) " + M(N(q2) + " \\div " + N(q1) + " = " + N(k2)) + " (+ " + Math.round((k2 - 1) * 100) + " %, contre + " + Math.round((k1 - 1) * 100) + " % pour A) : A gagne plus d'habitants, mais B grandit plus vite."); },
() => { const cA = pk([5.5, 6, 6.4, 7, 7.5, 8]), cB = pk([4, 4.5, 5, 5.2, 5.6].filter((u) => u < cA - 0.3)), dA = pk([250, 400, 500, 600, 800]), dB = pk([250, 400, 500, 600, 800].filter((u) => u !== dA)), lA = rnd((cA * dA) / 100, 2), lB = rnd((cB * dB) / 100, 2);
return PX("consommation", "La voiture A a consommé " + M(N(lA)) + " L d'essence pour " + M(dA) + " km, la voiture B " + M(N(lB)) + " L pour " + M(dB) + " km.",
[["a) Consommation de A aux 100 km (L)", cA], ["b) Consommation de B aux 100 km (L)", cB], ["c) Différence des consommations aux 100 km, A − B (L)", rnd(cA - cB, 6)]],
["Aux 100 km : litres ÷ km × 100.", "On ne compare les litres consommés qu'à distance égale."],
"a) " + M(N(lA) + " \\div " + dA + " \\times 100 = " + N(cA)) + " L ; b) " + M(N(lB) + " \\div " + dB + " \\times 100 = " + N(cB)) + " L ; c) " + M(N(cA) + " - " + N(cB) + " = " + N(rnd(cA - cB, 6))) + " L : B consomme moins."); },
],
posrelc: [
() => { const r1 = R.int(-3, 3), w = pk([2, 4, 6]), r2 = r1 + w, m = pk([-3, -2, -1, 1, 2, 3]), p = R.int(-4, 4), b = m - (r1 + r2), c = r1 * r2 + p, mn = -((w / 2) ** 2);
return PX("parabole-droite", "Soit " + M("f(x) = " + pw(1, b, c)) + " et " + M("g(x) = " + lw(m, p)) + ". On étudie " + M("d(x) = f(x) - g(x)") + " pour comparer les courbes de f et g.",
[["a) Plus petite abscisse d'un point commun", r1], ["b) Plus grande abscisse d'un point commun", r2], ["c) Valeur minimale de d(x)", mn]],
["d(x) = " + pw(1, -(r1 + r2), r1 * r2).replace(/\^2/, "²").replace(/-/g, "−") + " : cherche ses racines.", "Le minimum d'un trinôme est atteint au milieu des racines, ici en x = " + String((r1 + r2) / 2).replace("-", "−") + "."],
"a) et b) " + M("d(x) = " + pw(1, -(r1 + r2), r1 * r2) + " = (x " + (r1 < 0 ? "+ " + -r1 : "- " + r1) + ")(x " + (r2 < 0 ? "+ " + -r2 : "- " + r2) + ")").replace("(x - 0)", "x") + " s'annule en " + M(r1) + " et " + M(r2) + " ; la courbe de f est au-dessous de celle de g entre ces deux valeurs ; c) " + M("d(" + (r1 + r2) / 2 + ") = " + mn) + "."); },
() => { const r1 = R.int(-3, 2), w = pk([2, 4]), r2 = r1 + w, u = R.int(-3, 3), v = R.int(-2, 5), s = r1 + r2, P0 = r1 * r2, b = u - 2 * s, c = v + 2 * P0, mn = -2 * (w / 2) ** 2;
return PX("deux-paraboles", "Soit " + M("f(x) = " + pw(1, b, c)) + " et " + M("g(x) = " + pw(-1, u, v)) + ". On étudie la position relative des deux paraboles.",
[["a) Plus petite abscisse d'un point d'intersection", r1], ["b) Plus grande abscisse d'un point d'intersection", r2], ["c) Valeur minimale de f(x) − g(x)", mn]],
["f(x) − g(x) = " + pw(2, -2 * s, 2 * P0).replace(/\^2/, "²").replace(/-/g, "−") + " = 2(" + pw(1, -s, P0).replace(/\^2/, "²").replace(/-/g, "−") + ").", "Le minimum est atteint en x = " + String(s / 2).replace("-", "−") + ", au milieu des racines."],
"a) et b) " + M("f(x) - g(x) = " + pw(2, -2 * s, 2 * P0) + " = 2(x " + (r1 < 0 ? "+ " + -r1 : "- " + r1) + ")(x " + (r2 < 0 ? "+ " + -r2 : "- " + r2) + ")").replace("(x - 0)", "x") + " : intersections en " + M(r1) + " et " + M(r2) + " ; c) en " + M("x = " + s / 2) + " : " + M("2 \\times (" + -w / 2 + ") \\times " + w / 2 + " = " + mn) + "."); },
() => { const r1 = R.int(1, 4), w = pk([2, 4, 6]), r2 = r1 + w, m = R.int(r1 + r2 + 1, r1 + r2 + 6), al = m - r1 - r2, bmax = (w / 2) ** 2;
return PX("benefice", "Une entreprise fabrique x centaines d'objets (" + M("0 \\leqslant x \\leqslant 12") + "). Le coût de production est " + M("C(x) = " + pw(1, al, r1 * r2)) + " et la recette " + M("R(x) = " + m + "x") + ", en milliers d'euros.",
[["a) Plus petite production (en centaines) pour laquelle R(x) = C(x)", r1], ["b) Plus grande production (en centaines) pour laquelle R(x) = C(x)", r2], ["c) Bénéfice maximal R(x) − C(x) (en milliers d'euros)", bmax]],
["R(x) − C(x) = " + pw(-1, r1 + r2, -r1 * r2).replace(/\^2/, "²").replace(/-/g, "−") + " : la courbe de R est au-dessus de celle de C entre ses racines.", "Le maximum est atteint au milieu des racines."],
"a) et b) " + M("R(x) - C(x) = " + pw(-1, r1 + r2, -r1 * r2) + " = -(x - " + r1 + ")(x - " + r2 + ")") + " : " + M("R = C") + " pour " + M("x = " + r1) + " et " + M("x = " + r2) + " ; bénéfice entre les deux ; c) en " + M("x = " + (r1 + r2) / 2) + " : " + M("-(" + (r1 + r2) / 2 + " - " + r1 + ")(" + (r1 + r2) / 2 + " - " + r2 + ") = " + bmax) + (bmax === 1 ? " millier" : " milliers") + " d'euros."); },
],
intmaj: [
() => { const [f, a, b, fa, fb] = pk([["\\sqrt{1 + x^3}", 0, 2, 1, 3], ["\\sqrt{9 + x^2}", 0, 4, 3, 5], ["\\sqrt{16 + x^2}", 0, 3, 4, 5], ["\\sqrt{36 + x^2}", 0, 8, 6, 10], ["\\sqrt{64 + x^2}", 0, 6, 8, 10]]), L = b - a;
return PX("croissante-amplitude", "Soit " + M("I = \\int_{" + a + "}^{" + b + "} " + f + "\\,dx") + ". La fonction " + M("x \\mapsto " + f) + " est croissante sur " + M("[" + a + " \\,;\\, " + b + "]") + ".",
[["a) Valeur de la fonction en " + a, fa], ["b) Valeur de la fonction en " + b, fb], ["c) Amplitude de l'encadrement obtenu (majorant − minorant)", L * (fb - fa)]],
["Croissante : f(" + a + ") ≤ f(x) ≤ f(" + b + ").", "Intègre l'encadrement sur un intervalle de longueur " + L + "."],
"a) " + M(fa) + " ; b) " + M(fb) + " ; c) " + M(L * fa + " \\leqslant I \\leqslant " + L * fb) + ", amplitude " + M(L * fb + " - " + L * fa + " = " + L * (fb - fa)) + "."); },
() => { const [f, a, b, fa, fb] = pk([["\\frac{1}{1 + x^2}", 0, 1, 1, 0.5], ["\\frac{1}{1 + x^2}", 0, 2, 1, 0.2], ["\\frac{1}{1 + x^2}", 0, 3, 1, 0.1], ["\\frac{6}{1 + x}", 1, 5, 3, 1], ["\\frac{12}{x + 2}", 0, 4, 6, 2], ["\\frac{10}{x^2 + 1}", 1, 3, 5, 1], ["\\frac{8}{x^2 + 4}", 0, 2, 2, 1]]), L = b - a, lo = rnd(L * fb, 9), hi = rnd(L * fa, 9);
return PX("decroissante-centre", "Soit " + M("J = \\int_{" + a + "}^{" + b + "} " + f + "\\,dx") + ". La fonction " + M("x \\mapsto " + f) + " est décroissante sur " + M("[" + a + " \\,;\\, " + b + "]") + ".",
[["a) Minorant de J obtenu", lo], ["b) Majorant de J obtenu", hi], ["c) Centre de l'encadrement (valeur approchée de J)", rnd((lo + hi) / 2, 9)]],
["Décroissante : f(" + b + ") ≤ f(x) ≤ f(" + a + ") sur l'intervalle.", "Multiplie par la longueur de l'intervalle, " + L + "."],
"Sur " + M("[" + a + " \\,;\\, " + b + "]") + " : " + M(N(fb) + " \\leqslant " + f + " \\leqslant " + N(fa)) + ", donc a) " + M(L + " \\times " + N(fb) + " = " + N(lo)) + " ; b) " + M(L + " \\times " + N(fa) + " = " + N(hi)) + " ; c) " + M("\\frac{" + N(lo) + " + " + N(hi) + "}{2} = " + N(rnd((lo + hi) / 2, 9))) + "."); },
() => { const c = R.int(1, 3), k = pk([2, 3, 4]), T = k * k;
return PX("debit-source", "Le débit d'une source (en L/min) vaut " + M("d(t) = " + c + " + \\sqrt{t}") + ", où t est le temps en minutes. Le volume écoulé entre 0 et " + T + " minutes est " + M("V = \\int_0^{" + T + "} d(t)\\,dt") + ".",
[["a) Débit au départ (L/min)", c], ["b) Débit au bout de " + T + " minutes (L/min)", c + k], ["c) Majorant de V obtenu avec le débit maximal (L)", T * (c + k)]],
["d est croissante sur [0 ; " + T + "] : d(0) ≤ d(t) ≤ d(" + T + ").", "Intègre sur " + T + " minutes."],
"a) " + M("d(0) = " + c) + " ; b) " + M("d(" + T + ") = " + c + " + " + k + " = " + (c + k)) + " ; c) " + M(T + " \\times " + c + " \\leqslant V \\leqslant " + T + " \\times " + (c + k) + " = " + T * (c + k)) + " L."); },
],
suiteint: [
() => { const k = R.int(0, 3), I = (n) => 1 / (n + 1) - 2 / (n + 2) + 1 / (n + 3), Is = (n) => fr(2, (n + 1) * (n + 2) * (n + 3)), wr = (n) => M("I_{" + n + "} = \\frac{1}{" + (n + 1) + "} - \\frac{2}{" + (n + 2) + "} + \\frac{1}{" + (n + 3) + "} = " + Is(n));
return PX("x-n-1-x-carre", "Soit " + M("I_n = \\int_0^{\\,1} x^n(1 - x)^2\\,dx") + " (n ≥ 0).",
[["a) " + M("I_{" + k + "}") + " (fraction)", I(k)], ["b) " + M("I_{" + (k + 1) + "}") + " (fraction)", I(k + 1)], ["c) " + M("I_{" + (k + 2) + "}") + " (fraction)", I(k + 2)]],
["Développe xⁿ(1 − x)² = xⁿ − 2xⁿ⁺¹ + xⁿ⁺².", "Iₙ = 1/(n + 1) − 2/(n + 2) + 1/(n + 3)."],
"a) " + wr(k) + " ; b) " + wr(k + 1) + " ; c) " + wr(k + 2) + " : la suite décroît vers 0."); },
() => { const k = R.int(1, 4), s = pk([50, 100, 200, 500]), I = (n) => 1 / ((n + 1) * (n + 2)); let n0 = 0; while ((n0 + 1) * (n0 + 2) <= s) n0++;
return PX("x-n-1-x-seuil", "Soit " + M("I_n = \\int_0^{\\,1} x^n(1 - x)\\,dx") + " (n ≥ 0).",
[["a) " + M("I_{" + k + "}") + " (fraction)", I(k)], ["b) " + M("I_{" + (k + 1) + "}") + " (fraction)", I(k + 1)], ["c) Plus petit entier n tel que " + M("I_n < \\frac{1}{" + s + "}"), n0]],
["Iₙ = 1/(n + 1) − 1/(n + 2) = 1/((n + 1)(n + 2)).", "c) Il faut (n + 1)(n + 2) > " + s + "."],
"a) " + M("I_{" + k + "} = \\frac{1}{" + (k + 1) * (k + 2) + "}") + " ; b) " + M("I_{" + (k + 1) + "} = \\frac{1}{" + (k + 2) * (k + 3) + "}") + " ; c) " + M("(n + 1)(n + 2) > " + s) + " : pour " + M("n = " + (n0 - 1)) + ", " + M(n0 * (n0 + 1) + " \\leqslant " + s) + " ; pour " + M("n = " + n0) + ", " + M((n0 + 1) * (n0 + 2) + " > " + s) + ". Donc " + M("n = " + n0) + "."); },
() => { const a = R.int(1, 3), k = R.int(1, 4), I = (n) => a / (n + 1) + 1 / (n + 2), Is = (n) => fr(a * (n + 2) + n + 1, (n + 1) * (n + 2)), ex = a === 1 ? "1 + x" : a + " + x";
return PX("x-n-a-plus-x", "Soit " + M("I_n = \\int_0^{\\,1} x^n(" + ex + ")\\,dx") + " (n ≥ 0).",
[["a) " + M("I_{" + k + "}") + " (fraction)", I(k)], ["b) " + M("I_{" + (k + 1) + "}") + " (fraction)", I(k + 1)], ["c) Limite de " + M("n I_n") + " quand n tend vers l'infini", a + 1]],
["Iₙ = " + a + "/(n + 1) + 1/(n + 2).", "c) n × " + a + "/(n + 1) tend vers " + a + ", et n/(n + 2) vers 1."],
"a) " + M("I_{" + k + "} = \\frac{" + a + "}{" + (k + 1) + "} + \\frac{1}{" + (k + 2) + "} = " + Is(k)) + " ; b) " + M("I_{" + (k + 1) + "} = \\frac{" + a + "}{" + (k + 2) + "} + \\frac{1}{" + (k + 3) + "} = " + Is(k + 1)) + " ; c) " + M("nI_n = \\frac{" + a + "n}{n + 1} + \\frac{n}{n + 2} \\to " + a + " + 1 = " + (a + 1)) + "."); },
],
});
reg([
{ id: "compdiff", theme: "no", label: "Comparer par différence ou par quotient", ex: "A - B > 0 \\iff A > B", FR: [10, 1], againFR: [11], g: CD, probs: PROBS.compdiff,
hint: "A > B ⇔ A − B > 0 : on calcule la différence et on étudie son signe. Si A et B sont strictement positifs : A > B ⇔ A/B > 1. Pour des nombres positifs, on peut aussi comparer leurs carrés.",
comps: ["Différence de fractions, quotient de puissances, identité", "Quotient de grandeurs, différence carrée, comparer des carrés", "Évolutions successives, fractions en n, très grandes puissances"],
lesson: ["Comparer deux nombres", "Pour comparer deux nombres, on étudie le signe de leur différence, ou on compare leur quotient à 1.",
"\\(A > B \\iff A - B > 0\\). On réduit \\(A - B\\) au même dénominateur, on factorise ou on reconnaît un carré pour lire son signe. Si \\(A > 0\\) et \\(B > 0\\) : \\(A > B \\iff \\frac{A}{B} > 1\\) (utile pour des puissances ou des grandeurs). Pour des nombres positifs, \\(A > B \\iff A^2 > B^2\\).",
["\\(\\frac{7}{9} - \\frac{10}{13} = \\frac{91 - 90}{117} = \\frac{1}{117} > 0\\), donc \\(\\frac{7}{9} > \\frac{10}{13}\\).", "\\(x^2 + 9 - 6x = (x - 3)^2 \\geqslant 0\\), donc \\(x^2 + 9 \\geqslant 6x\\) pour tout \\(x\\)."],
"Le quotient se compare à 1 seulement pour des nombres strictement positifs."] },
{ id: "posrelc", theme: "fa", label: "Position relative de deux courbes", ex: "f(x) - g(x) > 0 \\iff C_f \\text{ au-dessus}", FR: [11, 4], g: PC, probs: PROBS.posrelc,
hint: "On étudie le signe de d(x) = f(x) − g(x) : là où d(x) > 0, \\(C_f\\) est au-dessus de \\(C_g\\) ; là où d(x) = 0, les courbes se coupent. Factorise d(x), fais un tableau de signes, ou étudie ses variations (minimum positif ⇒ toujours au-dessus).",
comps: ["Différence affine, intersection, contact", "Parabole et droite, deux paraboles, exponentielle et droite", "Tangente qui recoupe, paramètre, tableau de signes"],
lesson: ["Position relative de deux courbes", "Comparer deux fonctions, c'est étudier le signe de leur différence.",
"On pose \\(d(x) = f(x) - g(x)\\). Si \\(d(x) > 0\\) sur un intervalle, la courbe \\(C_f\\) est au-dessus de \\(C_g\\) ; si \\(d(x) < 0\\), au-dessous ; les solutions de \\(d(x) = 0\\) sont les abscisses des points communs. On étudie le signe de \\(d\\) en factorisant (tableau de signes), ou par ses variations : si le minimum de \\(d\\) est positif, \\(C_f\\) est toujours au-dessus.",
["\\(f(x) = x^2\\), \\(g(x) = x + 2\\) : \\(d(x) = (x - 2)(x + 1)\\) ; \\(C_f\\) est au-dessous de la droite sur \\(]-1 \\,;\\, 2[\\).", "\\(e^x - (x + 1)\\) a pour minimum 0 (en 0) : la courbe de exp est au-dessus de sa tangente en 0."],
"On compare les ordonnées \\(f(x)\\) et \\(g(x)\\) pour un même \\(x\\), pas les formules."] },
{ id: "intmaj", theme: "fa", label: "Majorer, encadrer une intégrale", ex: "m \\leqslant f \\leqslant M \\Rightarrow m(b - a) \\leqslant \\int_a^b f \\leqslant M(b - a)", FR: [12, 6], g: IM, probs: PROBS.intmaj,
hint: "Croissance de l'intégrale (a ≤ b) : si f ≤ g sur [a ; b], alors ∫ f ≤ ∫ g. En particulier, m ≤ f ≤ M donne m(b − a) ≤ ∫ f ≤ M(b − a). Valeur moyenne : μ = (1/(b − a)) ∫ f. Méthode des rectangles : pour f monotone, les rectangles encadrent l'intégrale.",
comps: ["Encadrement constant, fonction monotone, valeur moyenne", "Majorer par une fonction plus simple, comparer deux fonctions", "Rectangles, majorant d'une suite d'intégrales, seuil"],
lesson: ["Majorer, encadrer une intégrale", "On encadre une intégrale qu'on ne sait pas calculer en encadrant la fonction.",
"Pour \\(a \\leqslant b\\) : si \\(f(x) \\leqslant g(x)\\) sur \\([a \\,;\\, b]\\), alors \\(\\int_a^b f(x)\\,dx \\leqslant \\int_a^b g(x)\\,dx\\) (croissance de l'intégrale). En particulier, si \\(m \\leqslant f(x) \\leqslant M\\), alors \\(m(b - a) \\leqslant \\int_a^b f(x)\\,dx \\leqslant M(b - a)\\). La valeur moyenne de \\(f\\) sur \\([a \\,;\\, b]\\) est \\(\\mu = \\frac{1}{b - a}\\int_a^b f(x)\\,dx\\). Pour une fonction monotone, les rectangles « à gauche » et « à droite » encadrent l'intégrale.",
["Sur \\([0 \\,;\\, 1]\\), \\(e^{x^2} \\leqslant e^x\\), donc \\(\\int_0^{\\,1} e^{x^2}\\,dx \\leqslant e - 1\\).", "\\(0 \\leqslant \\frac{x^n}{1 + x} \\leqslant x^n\\) donne \\(0 \\leqslant I_n \\leqslant \\frac{1}{n + 1}\\), donc \\(I_n \\to 0\\)."],
"On multiplie la borne par la longueur de l'intervalle : \\(\\int_1^4 5\\,dx = 15\\), pas 5."] },
{ id: "suiteint", theme: "fa", label: "Suites d'intégrales", ex: "I_n = \\int_0^{\\,1} x^n e^x\\,dx", FR: [12, 6], g: SI, probs: PROBS.suiteint,
hint: "Calcule les premiers termes. Monotonie : signe de \\(I_{n+1} - I_n\\) = ∫ (différence des fonctions). Relation de récurrence : intégration par parties ou somme de deux termes consécutifs. Limite : encadrement puis théorème des gendarmes.",
comps: ["Premiers termes, différence de deux termes, exponentielle", "Récurrence par parties, somme de deux termes, développer", "Limite de nIₙ, Wallis, seuil"],
lesson: ["Suites d'intégrales", "Une intégrale qui dépend d'un entier \\(n\\) définit une suite \\((I_n)\\).",
"Premiers termes : on calcule \\(I_0\\), \\(I_1\\). Sens de variation : \\(I_{n+1} - I_n = \\int_a^b (f_{n+1} - f_n)\\) a le signe de la fonction intégrée (par exemple \\(x^{n+1} \\leqslant x^n\\) sur \\([0 \\,;\\, 1]\\)). Relation de récurrence : par une intégration par parties (\\(I_{n+1} = e - (n + 1)I_n\\) pour \\(\\int_0^{\\,1} x^n e^x\\,dx\\)) ou en additionnant deux termes. Limite : on encadre \\(I_n\\) (par exemple \\(0 \\leqslant I_n \\leqslant \\frac{1}{n + 1}\\)) et on conclut avec le théorème des gendarmes.",
["\\(I_n = \\int_0^{\\,1} x^n\\,dx = \\frac{1}{n + 1}\\) : décroissante, de limite 0.", "\\(I_n = \\int_0^{\\,1} x^n e^x\\,dx\\) : \\(I_0 = e - 1\\), \\(I_1 = 1\\), \\(I_2 = e - 2\\)."],
"Dans la relation de récurrence, le coefficient dépend de \\(n\\) : il change à chaque étape."] },
]);
Object.assign(S, { CD, plot2, lr, PC, GSet2, IM, SI });
})(FRFIN);

