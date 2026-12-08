






(function () {
if (typeof VARX === "undefined" || typeof solsetSpec === "undefined") return;
const pk = (a) => a[Math.floor(R.rand() * a.length)];
const ri = (a, b) => R.int(a, b);
const g2 = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
const F = (n, d = 1) => { if (d < 0) { n = -n; d = -d; } const g = g2(n, d) || 1; return [n / g, d / g]; };
const fT = (x) => (x[0] < 0 ? "-" : "") + (x[1] === 1 ? Math.abs(x[0]) : "\\frac{" + Math.abs(x[0]) + "}{" + x[1] + "}");
const fC = (x) => (x[1] === 1 ? String(x[0]) : x[0] + "/" + x[1]);
const par = (v) => (v < 0 ? "(" + v + ")" : String(v));
const sg = (v) => (v < 0 ? " - " + -v : " + " + v);
const TR = (v, m) => ({ v, m });
const Qv = (q, value, sol, o = {}) => { const x = { q, spec: { kind: "value", value }, sol, guide: o.guide, traps: (o.traps || []).filter((t) => t && isFinite(t.v) && Math.abs(t.v - value) > 1e-9), ctx: o.ctx, co: [12] }; if (o.canon) x.canon = o.canon; if (o.fig) x.fig = o.fig; if (o.shownOk) x.shownOk = true; return x; };
const QS = (q, ivs, sol, o = {}) => ({ q, spec: solsetSpec(ivs), sol, guide: o.guide, traps: o.traps || [], ctx: o.ctx, co: [12], canon: SolSet.show(ivs, false) });
const QSet = (q, vals, sol, o = {}) => ({ q, spec: { kind: "set", values: [...new Set(vals)] }, sol, guide: o.guide, traps: o.traps || [], ctx: o.ctx, co: [12] });
const QP = (q, vals, sol, o = {}) => ({ q, spec: { kind: "pair", values: vals }, sol, guide: o.guide, traps: o.traps || [], ctx: o.ctx, co: [12], canon: vals.join(" ; ") });
const QX = (q, expr, sol, o = {}) => ({ q, spec: { kind: "expr", expr }, sol, guide: o.guide, traps: o.traps || [], ctx: o.ctx, co: [12], canon: o.canon || expr });
const GSS = (ask, ivs, sol) => ({ ask, spec: solsetSpec(ivs), sol });
const GSet = (ask, vals, sol) => ({ ask, spec: { kind: "set", values: [...new Set(vals)] }, sol });
const old = (id, lv, ctxs) => () => { const fs = [() => GEN[id](lv)].concat(((typeof VAR !== "undefined" && VAR[id] && VAR[id][lv]) || []).filter((f) => !f.co), ((typeof VARX !== "undefined" && VARX[id] && VARX[id][lv]) || []).filter((f) => !f.co));
const hit = (c) => ctxs.some((x) => (x.endsWith("*") ? String(c || "").startsWith(x.slice(0, -1)) : x === c));
for (let t = 0; t < 80; t++) { let q = null; try { q = pk(fs)(); } catch (e) { q = null; } if (q && hit(q.ctx)) return Object.assign(q, { co: [12] }); } return null; };
const L12 = {}, T12 = {}, C12L = {};
const add = (id, lv, fns) => { (L12[id] = L12[id] || {})[lv] = () => { for (let t = 0; t < 14; t++) { let q = null; try { q = pk(fns)(); } catch (e) { q = null; } if (q) { q.co = [12]; return q; } } return GEN[id](lv); }; };


const imageRat = () => { for (let t = 0; t < 40; t++) { const a = ri(1, 3), c = R.nz(-5, 5), b = ri(1, 3), d = R.nz(-4, 4), x = F(R.nz(-3, 3), pk([2, 3])); if (x[1] === 1) continue;
const num = F(a * x[0] * x[0] + c * x[1] * x[1], x[1] * x[1]), den = F(b * x[0] + d * x[1], x[1]); if (den[0] === 0 || num[0] === 0) continue; const v = F(num[0] * den[1], num[1] * den[0]); if (Math.abs(v[0]) > 60 || v[1] > 40) continue;
const fx = "\\frac{" + (a === 1 ? "" : a) + "x^2" + sg(c) + "}{" + (b === 1 ? "" : b) + "x" + sg(d) + "}";
return Qv("Soit " + M("f(x) = " + fx) + ". Calcule " + M("f\\left(" + fT(x) + "\\right)") + " (fraction irréductible).", v[0] / v[1],
"Numérateur " + M((a === 1 ? "" : a + " \\cdot ") + "\\left(" + fT(x) + "\\right)^2" + sg(c) + " = " + fT(num)) + " ; dénominateur " + M((b === 1 ? "" : b + " \\cdot ") + "\\left(" + fT(x) + "\\right)" + sg(d) + " = " + fT(den)) + " ; " + M("f\\left(" + fT(x) + "\\right) = " + fT(num) + " : " + (den[0] < 0 ? "\\left(" + fT(den) + "\\right)" : fT(den)) + " = " + fT(v)) + ".",
{ ctx: "image-rat", canon: fC(v), guide: [GS("Numérateur ?", num[0] / num[1], M(fT(num)) + "."), GS("Dénominateur ?", den[0] / den[1], M(fT(den)) + "."), GS("Image (fraction irréductible) ?", v[0] / v[1], M(fT(v)) + ".")],
traps: [TR((a * -x[0] * x[0] / x[1] / x[1] + c) / (b * x[0] / x[1] + d), "Le carré d'un nombre négatif est positif : " + M("\\left(" + fT(x) + "\\right)^2 > 0") + ".")] }); } return null; };
const tableauQuad = () => { for (let t = 0; t < 30; t++) { const a = R.nz(-3, 3), c = ri(-9, 9), x1 = ri(1, 3), x2 = x1 + ri(1, 2), k = ri(4, 7); if (Math.abs(a) === 1 && c === 0) continue; const v = a * k * k + c;
return Qv("Ce tableau est celui d'une fonction " + M("f(x) = ax^2 + c") + " :<br>" + M("\\begin{array}{c|c|c} x & " + x1 + " & " + x2 + " \\\\ \\hline f(x) & " + (a * x1 * x1 + c) + " & " + (a * x2 * x2 + c) + " \\end{array}") + "<br>Calcule " + M("f(" + k + ")") + ".", v,
M(a * x2 * x2 + c + " - " + par(a * x1 * x1 + c) + " = a(" + x2 * x2 + " - " + x1 * x1 + ")") + " donne " + M("a = " + a) + " ; puis " + M("c = " + c) + " ; " + M("f(" + k + ") = " + a + " \\cdot " + k * k + sg(c) + " = " + v) + ".",
{ ctx: "tableau-quad", guide: [GS("Coefficient " + M("a") + " (soustrais les deux lignes) ?", a, M("a = " + a) + "."), GS(M("c") + " ?", c, M(c) + "."), GS(M("f(" + k + ")") + " ?", v, M(v) + ".")], traps: [TR(a * k + c, "C'est " + M("x^2") + " qui est multiplié par " + M("a") + ".")] }); } return null; };
const racineFrac2 = () => { for (let t = 0; t < 30; t++) { const a = ri(-6, 3), b = ri(1, 5); if (-b <= a && b <= a) continue; const cut = [-b, b].filter((v) => v > a).sort((p, q) => p - q), ivs = []; let lo = a, lc = true;
for (const v of cut) { ivs.push([lo, lc, v, false]); lo = v; lc = false; } ivs.push([lo, lc, Infinity, false]); if (cut.length === 0) continue;
return QS("Détermine le domaine de définition de " + M("f(x) = \\frac{\\sqrt{x" + sg(-a) + "}}{x^2 - " + b * b + "}") + ".", ivs,
"Racine : " + M("x" + sg(-a) + " \\ge 0 \\iff x \\ge " + a) + " ; dénominateur : " + M("x^2 \\neq " + b * b + " \\iff x \\neq \\pm " + b) + " ; dans " + M("[" + a + " \\,;\\, +\\infty[") + " on retire " + cut.map((v) => M(v)).join(" et ") + " : " + M(SolSet.show(ivs, true)) + ".",
{ ctx: "racine-frac2", guide: [GSS("Condition de la racine ?", [[a, true, Infinity, false]], M("x \\ge " + a) + "."), GSet("Valeurs interdites du dénominateur ?", [-b, b], M("\\pm " + b) + "."), GSS("Domaine ?", ivs, M(SolSet.show(ivs, true)) + ".")],
traps: [{ spec: solsetSpec([[a, true, Infinity, false]]), m: "Le dénominateur s'annule aussi : retire " + cut.join(" et ") + "." }] }); } return null; };
const preimageSqrt = () => { for (let t = 0; t < 30; t++) { const a = pk([2, 3, 4]), b = R.nz(-5, 5), c = R.nz(-3, 3), k = ri(2, 5), y = k + c, x = F(k * k - b, a); if (x[0] / x[1] < -10) continue;
return Qv("Soit " + M("f(x) = \\sqrt{" + a + "x" + sg(b) + "}" + sg(c)) + ". Détermine la préimage de " + M(y) + " (fraction acceptée).", x[0] / x[1],
M("\\sqrt{" + a + "x" + sg(b) + "}" + sg(c) + " = " + y + " \\iff \\sqrt{" + a + "x" + sg(b) + "} = " + k + " \\iff " + a + "x" + sg(b) + " = " + k * k + " \\iff x = " + fT(x)) + " (" + M(k) + " est positif : la solution convient).",
{ ctx: "preimage-sqrt", canon: fC(x), guide: [GS("Valeur de la racine " + M("\\sqrt{" + a + "x" + sg(b) + "}") + " ?", k, M(y + sg(-c) + " = " + k) + "."), GS("En élevant au carré : " + M(a + "x" + sg(b)) + " = ?", k * k, M(k * k) + "."), GS(M("x") + " ?", x[0] / x[1], M(fT(x)) + ".")],
traps: [TR((y * y - b) / a, "Isole d'abord la racine (enlève " + c + ") avant d'élever au carré."), TR((k - b) / a, "Il faut élever au carré pour enlever la racine.")] }); } return null; };
const invAff2 = () => { for (let t = 0; t < 40; t++) { const p = R.nz(-4, 4), q = pk([2, 3]), r = R.nz(-5, 5);
const b = q, c = -(q * r + p), a = -p * r; if (a === 0 || g2(p, q) !== 1 || r * q === p) continue; const s1 = F(p, q);
return QSet("Pour quelles valeurs de " + M("x") + " les graphes de " + M("f(x) = \\frac{" + a + "}{x}") + " et " + M("g(x) = " + b + "x" + (c ? sg(c) : "")) + " se coupent-ils ? Sépare-les par « ; » (fractions acceptées).", [s1[0] / s1[1], r],
M("\\frac{" + a + "}{x} = " + b + "x" + (c ? sg(c) : "")) + " ; on multiplie par " + M("x \\neq 0") + " : " + M(b + "x^2" + (c ? sg(c) + "x" : "") + sg(-a) + " = 0") + ", soit " + M("(" + q + "x" + sg(-p) + ")(x" + sg(-r) + ") = 0") + " : " + M("x = " + fT(s1)) + " ou " + M("x = " + r) + " (non nuls : ils conviennent).",
{ ctx: "inv-aff2", guide: [{ ask: "Équation du 2e degré obtenue : coefficient de " + M("x") + " ?", spec: { kind: "value", value: c }, sol: M(b + "x^2" + (c ? sg(c) + "x" : "") + sg(-a) + " = 0") + "." }, GSet("Solutions ?", [s1[0] / s1[1], r], M(fT(s1) + " \\,;\\, " + r) + ".")] }); } return null; };
const invFrac = () => { for (let t = 0; t < 30; t++) { const a = pk([4, 6, 8, 12, 10]), h = R.nz(-4, 4), c = R.nz(-3, 3), dv = pk([1, 2, 3, 4, 6].filter((d) => a % d === 0)) * pk([1, -1]), y = dv + c, x = a / dv + h;
return Qv("Soit " + M("f(x) = \\frac{" + a + "}{x" + sg(-h) + "}" + sg(c)) + ". Détermine la préimage de " + M(y) + ".", x,
M("\\frac{" + a + "}{x" + sg(-h) + "} = " + y + sg(-c) + " = " + dv) + " ; " + M("x" + sg(-h) + " = \\frac{" + a + "}{" + dv + "} = " + a / dv) + " ; " + M("x = " + x) + ".",
{ ctx: "inv-frac", guide: [GS("Valeur de " + M("\\frac{" + a + "}{x" + sg(-h) + "}") + " ?", dv, M(dv) + "."), GS(M("x" + sg(-h)) + " ?", a / dv, M(a / dv) + "."), GS(M("x") + " ?", x, M(x) + ".")],
traps: [TR(a / y + h, "Enlève d'abord " + c + " des deux côtés."), TR(a / dv - h, M("x" + sg(-h) + " = " + a / dv) + " : on " + (h > 0 ? "ajoute " + h : "soustrait " + -h) + ".")] }); } return null; };
const exprDeuxPoints = () => { for (let t = 0; t < 30; t++) { const F0 = ri(4, 40), p = pk([1.5, 2, 2.5, 3, 4, 5, 6]), n1 = ri(2, 6), n2 = n1 + ri(3, 8), c1 = F0 + p * n1, c2 = F0 + p * n2, [obj, u] = pk([["Un loueur de kayaks", "heures"], ["Un service de livraison", "km"], ["Une salle de sport (entrées)", "entrées"], ["Un imprimeur", "affiches"]]);
const D = (v) => String(v).replace(".", "{,}");
return QX(obj + " facture " + M(D(c1)) + " CHF pour " + n1 + " " + u + " et " + M(D(c2)) + " CHF pour " + n2 + " " + u + " (part fixe + prix par unité). Écris le coût " + M("C(x)") + " pour " + M("x") + " " + u + ".", F0 + "+" + p + "*x",
"Prix par unité " + M("\\frac{" + D(c2) + " - " + D(c1) + "}{" + n2 + " - " + n1 + "} = " + D(p)) + " ; part fixe " + M(D(c1) + " - " + D(p) + " \\cdot " + n1 + " = " + F0) + " : " + M("C(x) = " + F0 + " + " + D(p) + "x") + ".",
{ ctx: "expr-deux-points", canon: F0 + " + " + D(p) + "x", guide: [GS("Prix par unité (pente) ?", p, M(D(p)) + " CHF."), GS("Part fixe (ordonnée à l'origine) ?", F0, M(F0) + " CHF."), { ask: "Expression de " + M("C(x)"), spec: { kind: "expr", expr: F0 + "+" + p + "*x" }, sol: M(F0 + " + " + D(p) + "x") + "." }],
traps: [{ e: (c1 / n1) + "*x", m: "Il y a une part fixe : le prix n'est pas proportionnel." }] }); } return null; };
const etirementSommet = () => { for (let t = 0; t < 30; t++) { const h = R.nz(-4, 4), k = R.nz(-5, 5), a = pk([-3, -2, 2, 3]), u = R.nz(-3, 3), v = R.nz(-4, 4), X = h + u, Y = a * k + v;
return QP("Soit " + M("f(x) = (x" + sg(-h) + ")^2" + sg(k)) + " et " + M("g(x) = " + a + "f(x" + sg(-u) + ")" + sg(v)) + ". Quel est le sommet de la parabole de " + M("g") + " ? Réponds « x ; y ».", [X, Y],
"Sommet de " + M("f") + " : " + M("(" + h + " \\,;\\, " + k + ")") + ". " + M("f(x" + sg(-u) + ")") + " : décalage de " + M(u) + " horizontalement (" + M("x = " + X) + ") ; " + M(a + "f(\\ldots)" + sg(v)) + " : ordonnée " + M(a + " \\cdot " + par(k) + sg(v) + " = " + Y) + ". Sommet " + M("(" + X + " \\,;\\, " + Y + ")") + (a < 0 ? " (la parabole est retournée)." : "."),
{ ctx: "etirement-sommet", guide: [GS("Abscisse du sommet de " + M("g") + " ?", X, M(h + sg(u) + " = " + X) + "."), GS("Ordonnée du sommet de " + M("g") + " ?", Y, M(a + " \\cdot " + par(k) + sg(v) + " = " + Y) + ".")],
traps: [{ spec: { kind: "pair", values: [h - u, Y] }, m: M("f(x" + sg(-u) + ")") + " décale de " + u + " (signe contraire de celui écrit dans la parenthèse)." }, { spec: { kind: "pair", values: [X, k + v] }, m: "Le facteur " + a + " multiplie aussi l'ordonnée du sommet." }] }); } return null; };

const decalage = () => { for (let t = 0; t < 20; t++) { const h = pk([-5, -4, -3, -2, 2, 3, 4, 5]), k = pk([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]), [nom, f, g] = pk([["x^2", "f(x) = x^2", (s) => "(" + s + ")^2"], ["|x|", "f(x) = |x|", (s) => "|" + s + "|"], ["\\sqrt{x}", "f(x) = \\sqrt{x}", (s) => "\\sqrt{" + s + "}"], ["\\frac{1}{x}", "f(x) = \\frac{1}{x}", (s) => "\\frac{1}{" + s + "}"]]), hz = R.rand() < 0.6;
return Qv("Le graphe de " + M("g(x) = " + g("x" + sg(-h)) + sg(k)) + " est celui de " + M(f) + " déplacé. " + (hz ? "De combien d'unités est-il décalé horizontalement (vers la droite : positif, vers la gauche : négatif) ?" : "De combien d'unités est-il décalé verticalement (vers le haut : positif) ?"), hz ? h : k,
M("g(x) = f(x" + sg(-h) + ")" + sg(k)) + " : décalage horizontal de " + M(h) + " (" + (h > 0 ? "vers la droite" : "vers la gauche") + ", signe contraire de celui écrit dans la parenthèse), vertical de " + M(k) + ".",
{ ctx: "decalage", shownOk: true, guide: [GS(hz ? "Valeur de x qui annule la parenthèse ?" : "Nombre ajouté après la fonction ?", hz ? h : k, M(hz ? h : k) + ".")], traps: hz ? [TR(-h, "Dans " + M("x" + sg(-h)) + ", le décalage a le signe CONTRAIRE : " + M(h) + "."), TR(k, "Ça, c'est le décalage vertical.")] : [TR(h, "Ça, c'est le décalage horizontal.")] }); } return null; };


add("tabval", 1, [old("tabval", 2, ["second-degre", "location"]), old("tabval", 2, ["antecedent"]), old("tabval", 3, ["pente"])]);
add("tabval", 2, [old("tabval", 3, ["produit"]), old("tabval", 2, ["tableau-lu"]), old("tabval", 2, ["deux-antecedents"]), old("tabval", 3, ["ordonnee"])]);
add("tabval", 3, [imageRat, old("tabval", 3, ["antecedent-hors"]), old("tabval", 3, ["prolonger"]), tableauQuad]);
T12.tabval = [["Calculer des images, compléter un tableau", ["second-degre", "location", "produit", "tableau-lu", "image-rat"]], ["Préimages dans un tableau ou sur le graphe", ["antecedent", "deux-antecedents", "antecedent-hors"]], ["Retrouver la fonction depuis un tableau ou une droite (pente, ordonnée, prolonger)", ["pente", "ordonnee", "prolonger", "tableau-quad"]]];
C12L.tabval = ["Images, préimage, pente d'après un tableau", "Produits, lecture, deux préimages, ordonnée", "Image d'une fraction, f(x) = ax² + c, prolonger"];
add("domaine", 1, [old("domaine", 1, ["frac", "frac-lin"]), old("domaine", 1, ["racine"]), old("domaine", 2, ["inv-racine"])]);
add("domaine", 2, [old("domaine", 2, ["racine-neg"]), old("domaine", 2, ["frac-produit", "frac-carre"]), old("domaine", 3, ["racine-frac"])]);
add("domaine", 3, [old("domaine", 3, ["racine-tri-ext", "racine-tri-int"]), old("domaine", 3, ["frac-tri"]), racineFrac2]);
T12.domaine = [["Quotient : valeurs interdites", ["frac", "frac-lin", "frac-produit", "frac-carre", "frac-tri"]], ["Racine carrée : sous la racine ≥ 0", ["racine", "racine-neg", "racine-tri-ext", "racine-tri-int"]], ["Racine et quotient combinés (intervalles)", ["inv-racine", "racine-frac", "racine-frac2"]]];
C12L.domaine = ["Fraction, racine, 1/√", "Racine de ax + b, deux valeurs interdites, √ sur quotient", "Trinômes sous la racine ou au dénominateur, √ et x² − b²"];
T12.fimg = [["Calculer une image", ["image-poly", "image-racine", "erreur", "compose", "parametre"]], ["Préimages : résoudre f(x) = b", ["preimage-aff", "preimage-carre", "preimage-tri"]], ["Zéros et ordonnée à l'origine", ["ordonnee-origine", "zeros-calcul", "axes-triangle"]], ["Lire images et préimages sur le graphique", ["lire-image", "lire-preimages", "nb-preimages", "lire-toutes-preimages", "lire-vocab"]]];
add("racinv", 1, [old("racinv", 1, ["image-inv", "preimage-inv"]), old("racinv", 1, ["image-sqrt"]), old("racinv", 2, ["sqrt-const"]), old("racinv", 2, ["inv-lin"])]);
add("racinv", 2, [old("racinv", 2, ["sqrt-lin"]), preimageSqrt, old("racinv", 3, ["inv-aff"]), old("racinv", 2, ["inv-lin"])]);
add("racinv", 3, [old("racinv", 3, ["sqrt-param"]), old("racinv", 3, ["inv-param"]), invAff2, invFrac]);
T12.racinv = [["Images et préimages par √x et 1/x", ["image-inv", "preimage-inv", "image-sqrt", "preimage-sqrt", "inv-param", "inv-frac"]], ["Équations avec racine carrée (vérifier les solutions)", ["sqrt-const", "sqrt-lin", "sqrt-param"]], ["Équations avec 1/x : intersections (se ramener au 2e degré)", ["inv-lin", "inv-aff", "inv-aff2"]]];
C12L.racinv = ["Images, préimages, √(x − a) = c, a/x = bx", "√x = x − c, préimage par √, a/x = x + c", "√(x + a) = x − b, a/x = bx + c, 1/x décalée"];
add("absval", 1, [old("absval", 1, ["image", "calcul"]), old("absval", 1, ["eq-simple"]), old("absval", 3, ["distance-inf"])]);
add("absval", 2, [old("absval", 2, ["isoler", "impossible", "eq-lin"]), old("absval", 2, ["preimage"]), old("absval", 3, ["inequation"])]);
add("absval", 3, [old("absval", 3, ["plus-proche"]), old("absval", 3, ["distance-sup"]), old("absval", 3, ["milieu", "verif"])]);
T12.absval = [["Fonction valeur absolue : images, préimages", ["image", "calcul", "preimage"]], ["Équations avec valeur absolue", ["eq-simple", "isoler", "impossible", "eq-lin", "milieu", "verif"]], ["Inéquations (distance à un nombre)", ["distance-inf", "inequation", "distance-sup"]], ["Comparer deux distances", ["plus-proche"]]];
C12L.absval = ["Images, |x − a| = b, |x − a| < r", "Isoler, aucune solution, |ax + b| = c, inéquation", "|x − a| ≤ |x − b|, |ax + b| ≥ c, vérifier"];
add("lectgraph", 1, [old("lectgraph", 1, ["lire-antecedent", "zero", "lire-image"]), old("lectgraph", 2, ["valeur-min", "valeur-max"]), old("lectgraph", 2, ["nb-solutions"])]);
add("lectgraph", 2, [old("lectgraph", 2, ["max-intervalle", "min-intervalle"]), old("lectgraph", 2, ["decroissance", "max-local", "symetrie"]), old("lectgraph", 1, ["nb-zeros", "ordonnee"]), old("lectgraph", 3, ["signe-graph"])]);
add("lectgraph", 3, [old("lectgraph", 3, ["f-sup-g", "f-egal-g"]), old("lectgraph", 3, ["variations"]), old("lectgraph", 3, ["f-de-f"])]);
T12.lectgraph = [["Lire images, préimages, zéros, ordonnée à l'origine", ["lire-antecedent", "zero", "lire-image", "nb-zeros", "ordonnee", "f-de-f"]], ["Extremums, variations, symétrie", ["valeur-min", "valeur-max", "max-intervalle", "min-intervalle", "decroissance", "max-local", "symetrie", "variations"]], ["Résoudre graphiquement f(x) = k, f(x) < 0, f(x) > g(x)", ["nb-solutions", "signe-graph", "f-sup-g", "f-egal-g"]]];
C12L.lectgraph = ["Images, préimages, zéros, minimum, nombre de solutions", "Extremums sur un intervalle, variations, signe", "f(x) > g(x), f(x) = g(x), intervalles de croissance, f(f(x))"];
add("modaff", 1, [old("modaff", 1, ["piscine", "musique", "forfait"]), old("modaff", 1, ["velos", "cartes"]), old("modaff", 2, ["expr-km"])]);
add("modaff", 2, [old("modaff", 1, ["taxi"]), old("modaff", 2, ["expr-seance"]), old("modaff", 2, ["abonnement", "location"]), old("modaff", 3, ["bougie"])]);
add("modaff", 3, [old("modaff", 3, ["benefice"]), old("modaff", 3, ["reservoir"]), exprDeuxPoints, old("modaff", 3, ["bougie"])]);
T12.modaff = [["Calculer un coût, un nombre d'unités", ["piscine", "musique", "forfait", "taxi", "reservoir"]], ["Retrouver le tarif à partir de deux points (pente, part fixe)", ["velos", "cartes", "bougie"]], ["Écrire l'expression de la fonction", ["expr-km", "expr-seance", "expr-deux-points"]], ["Comparer deux offres, seuil de rentabilité", ["abonnement", "location", "benefice"]]];
C12L.modaff = ["Coût total, tarif d'après deux points, expression", "Budget, expression, comparer deux offres, bougie", "Seuil de rentabilité, réservoir, expression d'après deux tarifs"];

const lT = (a, b) => (a === 1 ? "" : a === -1 ? "-" : a) + "x" + (b ? sg(b) : "");
const P3 = (f1, c1, f2, c2, f3) => M("f(x) = \\begin{cases} " + f1 + " & \\text{si } x < " + c1 + " \\\\ " + f2 + " & \\text{si } " + c1 + " \\le x < " + c2 + " \\\\ " + f3 + " & \\text{si } x \\ge " + c2 + " \\end{cases}");
const troisMorceaux = () => { for (let t = 0; t < 80; t++) { const c1 = ri(-3, -1), c2 = ri(1, 3), y = ri(-3, 8), r = ri(1, 4), e = y - r * r, a1 = R.nz(-3, 3), x1 = ri(-6, 1), b1 = y - a1 * x1, a3 = R.nz(-3, 3), x3 = ri(-1, 6), b3 = y - a3 * x3;
if (Math.abs(b1) > 12 || Math.abs(b3) > 12 || e === 0) continue;
const ok1 = x1 < c1, ok2 = [-r, r].filter((x) => x >= c1 && x < c2), ok3 = x3 >= c2, sols = [...new Set([...(ok1 ? [x1] : []), ...ok2, ...(ok3 ? [x3] : [])])].sort((u, v) => u - v), all = [...new Set([x1, -r, r, x3])];
if (!sols.length || sols.length === all.length || all.length < 4) continue;
const k1 = ok1 ? "gardé" : "rejeté, pas " + M("< " + c1), k3 = ok3 ? "gardé" : "rejeté, pas " + M("\\ge " + c2);
return QSet("On donne " + P3(lT(a1, b1), c1, "x^2" + sg(e), c2, lT(a3, b3)) + ". Résous " + M("f(x) = " + y) + ". (Sépare les solutions par « ; ».)", sols,
"Morceau 1 : " + M(lT(a1, b1) + " = " + y + " \\Rightarrow x = " + x1) + " (" + k1 + "). Morceau 2 : " + M("x^2 = " + r * r + " \\Rightarrow x = \\pm " + r) + ", on garde ceux de " + M("[" + c1 + " \\,;\\, " + c2 + "[") + ". Morceau 3 : " + M("x = " + x3) + " (" + k3 + "). " + M("S = \\{" + sols.join(" \\,;\\, ") + "\\}") + ".",
{ ctx: "trois-morceaux", guide: [GS("Morceau 1, " + M(lT(a1, b1) + " = " + y) + " : " + M("x") + " = ?", x1, M("x = " + x1) + " : " + k1 + "."), GS("Morceau 2 : " + M("x^2") + " = ?", r * r, M("x = \\pm " + r) + " ; on garde ceux de " + M("[" + c1 + " \\,;\\, " + c2 + "[") + "."), GS("Morceau 3, " + M(lT(a3, b3) + " = " + y) + " : " + M("x") + " = ?", x3, M("x = " + x3) + " : " + k3 + "."), GSet("Solutions retenues ?", sols, M("S = \\{" + sols.join(" \\,;\\, ") + "\\}") + ".")],
traps: [{ spec: { kind: "set", values: all }, m: "Chaque solution doit être dans l'intervalle de son morceau." }] }); } return null; };
const sommeImages = () => { for (let t = 0; t < 60; t++) { const c1 = ri(-3, -1), c2 = ri(1, 3), a1 = R.nz(-3, 3), b1 = ri(-5, 5), e = R.nz(-4, 4), a3 = R.nz(-3, 3), b3 = ri(-5, 5), u = ri(c2 + 1, c2 + 3);
const f = (x) => (x < c1 ? a1 * x + b1 : x < c2 ? x * x + e : a3 * x + b3), v = f(c1) + f(c2) + f(u), w = (a1 * c1 + b1) + (c2 * c2 + e) + f(u);
if (w === v || Math.abs(v) > 80) continue;
return Qv("On donne " + P3(lT(a1, b1), c1, "x^2" + sg(e), c2, lT(a3, b3)) + ". Calcule " + M("f(" + c1 + ") + f(" + c2 + ") + f(" + u + ")") + ".", v,
M(c1) + " est dans le 2e morceau (" + M(c1 + " \\le x") + ") : " + M("f(" + c1 + ") = " + f(c1)) + " ; " + M(c2) + " est dans le 3e (" + M("x \\ge " + c2) + ") : " + M("f(" + c2 + ") = " + f(c2)) + " ; " + M("f(" + u + ") = " + f(u)) + ". Somme : " + M(v) + ".",
{ ctx: "somme-images", guide: [GS(M("f(" + c1 + ")") + " (quel morceau ?) = ?", f(c1), "2e morceau : " + M(par(c1) + "^2" + sg(e) + " = " + f(c1)) + "."), GS(M("f(" + c2 + ")") + " = ?", f(c2), "3e morceau : " + M(f(c2)) + "."), GS(M("f(" + u + ")") + " = ?", f(u), M(f(u)) + "."), GS("Somme ?", v, M(v) + ".")],
traps: [TR(w, "Aux frontières : « x < " + c1 + " » exclut " + c1 + ", et « x < " + c2 + " » exclut " + c2 + " : regarde où est le signe ≤.")] }); } return null; };
const continuite2 = () => { for (let t = 0; t < 60; t++) { const c1 = ri(-3, -1), c2 = ri(1, 3), a1 = R.nz(-3, 3), e = R.nz(-4, 4), p = R.nz(-4, 4), m = c1 * c1 + e - a1 * c1, d = c2 * c2 + e - p * c2; if (!d || !m || Math.abs(m) > 20) continue; const cp = c2 === 1 ? "p" : c2 + "p";
return QP("On donne " + P3(lT(a1, 0) + " + m", c1, "x^2" + sg(e), c2, "px" + sg(d)) + ". Trouve " + M("m") + " et " + M("p") + " pour que le graphe de " + M("f") + " soit continu (sans saut). Réponds « m ; p ».", [m, p],
"En " + M("x = " + c1) + " : " + M((a1 === 1 ? "" : a1 === -1 ? "-" : a1 + " \\cdot ") + par(c1) + " + m = " + par(c1) + "^2" + sg(e) + " = " + (c1 * c1 + e)) + ", donc " + M("m = " + m) + ". En " + M("x = " + c2) + " : " + M(cp + sg(d) + " = " + c2 * c2 + sg(e) + " = " + (c2 * c2 + e)) + ", donc " + M("p = " + p) + ".",
{ ctx: "continuite2", guide: [GS("Hauteur du 2e morceau en " + M("x = " + c1) + " ?", c1 * c1 + e, M(c1 * c1 + e) + "."), GS(M("m") + " = ?", m, M("m = " + (c1 * c1 + e) + sg(-a1 * c1) + " = " + m) + "."), GS("Hauteur du 2e morceau en " + M("x = " + c2) + " ?", c2 * c2 + e, M(c2 * c2 + e) + "."), GS(M("p") + " = ?", p, M(cp + " = " + (c2 * c2 + e) + sg(-d) + " = " + p * c2) + ", " + M("p = " + p) + ".")],
traps: [] }); } return null; };
add("morceaux", 1, [old("morceaux", 1, ["tarif-*", "image"]), old("morceaux", 1, ["lecture"]), old("morceaux", 2, ["tarifinv-*"])]);
add("morceaux", 2, [old("morceaux", 2, ["equation"]), old("morceaux", 2, ["absmorceaux"]), old("morceaux", 2, ["tarifinv-*"]), old("morceaux", 3, ["fof"])]);
add("morceaux", 3, [old("morceaux", 3, ["continuite"]), old("morceaux", 3, ["deux-affines"]), troisMorceaux, sommeImages, continuite2]);
T12.morceaux = [["Calculer une image (tarifs par paliers, f définie par morceaux)", ["tarif-*", "image", "fof", "somme-images"]], ["Lire sur le graphique", ["lecture"]], ["Résoudre f(x) = k", ["tarifinv-*", "equation", "deux-affines", "trois-morceaux"]], ["Écrire sans valeur absolue, raccorder les morceaux", ["absmorceaux", "continuite", "continuite2"]]];
C12L.morceaux = ["Tarifs par paliers, image, lecture, tarif inverse", "Équation, |x − a| par morceaux, f(f(x))", "Trois morceaux : équation, images aux frontières, continuité"];
add("transf", 1, [old("transf", 1, ["ecrire-g"]), old("transf", 1, ["sommet"]), decalage, old("transf", 2, ["point"])]);
add("transf", 2, [old("transf", 2, ["abs-xmin", "sommet-compose", "abs-min"]), old("transf", 2, ["point"]), old("transf", 3, ["canonique"])]);
add("transf", 3, [old("transf", 3, ["point-k", "calcul-g"]), old("transf", 3, ["canonique"]), etirementSommet]);
T12.transf = [["Écrire l'expression après translation, forme canonique", ["ecrire-g", "canonique"]], ["Sommet, minimum après translation ou étirement", ["sommet", "sommet-compose", "abs-xmin", "abs-min", "etirement-sommet"]], ["Image d'un point, valeur de g", ["point", "point-k", "calcul-g"]], ["Lire un décalage (x², |x|, √x, 1/x)", ["decalage"]]];
C12L.transf = ["Écrire g, sommet, décalage, image d'un point", "Sommet ou minimum après deux translations, forme canonique", "Étirement : point, valeur de g, sommet"];
add("graphefct", 1, [old("graphefct", 1, ["quatre-courbes", "droite-verticale"]), old("graphefct", 1, ["couples"]), old("graphefct", 2, ["demi-cercle"])]);
add("graphefct", 2, [old("graphefct", 2, ["cercle-verticales"]), old("graphefct", 2, ["equations"]), old("graphefct", 2, ["demi-cercle"]), old("graphefct", 3, ["parabole-couchee"])]);
add("graphefct", 3, [old("graphefct", 3, ["raccord", "demi-cercle-domaine"]), old("graphefct", 3, ["parabole-couchee"]), old("graphefct", 2, ["cercle-verticales"])]);
T12.graphefct = [["Reconnaître un graphe de fonction (droites verticales)", ["quatre-courbes", "droite-verticale", "cercle-verticales"]], ["Tableaux de couples, équations qui définissent une fonction", ["couples", "equations", "parabole-couchee"]], ["Demi-cercles, raccords, ensemble de définition", ["demi-cercle", "demi-cercle-domaine", "raccord"]]];

globalThis.FCT12 = (id, lv) => (L12[id] && L12[id][lv] ? L12[id][lv]() : null);
globalThis.PRET12 = (globalThis.PRET12 || []).concat(Object.keys(L12));
for (const id of Object.keys(L12)) for (const lv of [1, 2, 3]) { const f = () => FCT12(id, lv); f.co = [12]; f.only = true; VARX[id] = VARX[id] || {}; VARX[id][lv] = (VARX[id][lv] || []).concat([f]); }
const prof12 = () => { const p = typeof state !== "undefined" && state && state.profile; return !!(p && p.system === "CH" && p.track !== "mp" && p.grade === 12); };
const getter = (O, id, v12) => { if (!O) return; const d0 = Object.getOwnPropertyDescriptor(O, id), prev = () => (d0 ? (d0.get ? d0.get.call(O) : d0.value) : undefined);
Object.defineProperty(O, id, { configurable: true, enumerable: true, get: () => (prof12() ? v12 : prev()), set: (v) => Object.defineProperty(O, id, { value: v, writable: true, configurable: true, enumerable: true }) }); };
for (const id of Object.keys(T12)) { if (typeof TECH !== "undefined") getter(TECH, id, T12[id]); if (typeof COMPS !== "undefined" && C12L[id]) getter(COMPS, id, C12L[id]); }
})();

