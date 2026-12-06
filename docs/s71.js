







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

const C15 = (f) => () => { const q = f(); return q ? Object.assign({}, q, { co: [15] }) : q; };
const add = (id, lv, fns) => { (L15[id] = L15[id] || {})[lv] = C15(() => { for (let t = 0; t < 20; t++) { let q = null; try { q = pk(fns)(); } catch (e) { q = null; (globalThis.__E15 = globalThis.__E15 || []).push(id + " " + lv + " " + e.message); } if (q) return q; } return GEN[id](lv); }); };
const pool = (id, lv) => [() => GEN[id](lv)].concat(((typeof VAR !== "undefined" && VAR[id] && VAR[id][lv]) || []).filter((f) => !f.co), ((VARX[id] && VARX[id][lv]) || []).filter((f) => !f.co));

const old = (id, lv, ctxs) => () => { const fs = pool(id, lv), hit = (c) => ctxs.some((x) => (x.endsWith("*") ? String(c || "").startsWith(x.slice(0, -1)) : x === c));
for (let t = 0; t < 120; t++) { let q = null; try { q = pk(fs)(); } catch (e) { q = null; } if (q && hit(q.ctx)) return q; } return null; };


const sok = (f) => () => { const q = f(); return q ? Object.assign({}, q, { shownOk: true }) : q; };
const ren = (f, ctx) => () => { const q = f(); return q ? Object.assign({}, q, { ctx }) : q; };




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
traps: [TR(a * s ** (n + 1), "On divise par le nouvel exposant " + (n + 1) + "."), TR((a / n) * s ** n, "L'exposant augmente : sin^" + n + " devient sin^" + (n + 1) + "."), TR(-v, "La dérivée de sin est cos : pas de signe −.")] }); };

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
traps: [TR(A, "C'est la valeur à t = " + t1 + ", pas au départ."), A - ((B - A) / dt) * t1 > 0 ? TR(A - ((B - A) / dt) * t1, "La croissance est exponentielle, pas linéaire.") : null, TR(A * Math.exp(k * t1), "On remonte le temps : N₀ = N(" + t1 + ")·e^(−" + t1 + "k).")] }); };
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
traps: [TR(-x, "En x = −" + fS(x) + ", f est minimale (f est impaire)."), TR(1 / (2 * b), "C'est x² ; prends la racine carrée."), TR(1 / b, "Dérivée de e^(−bx²) = −2bx·e^(−bx²).")] }); };

const verifPrim = () => { const n = pk([2, 3, 4]), juste = R.rand() < 0.5, q = juste ? n : pk([n + 1, n - 1 || 2].filter((x) => x !== n)), dn = juste ? n + 1 : pk([n + 1, 2 * n]), fq = q === 1 ? "" : q;
const fT2 = "\\frac{1 - " + fq + "\\ln(x)}{x^{" + dn + "}}", Fd = "\\frac{1 - " + (n === 1 ? "" : n) + "\\ln(x)}{x^{" + (n + 1) + "}}", ok = juste && dn === n + 1;
const opts = ok ? [["Vrai : " + M("F'(x) = f(x)"), true], ["Faux : " + M("F'(x) = \\frac{1 - " + n + "\\ln(x)}{x^{" + 2 * n + "}}"), false, "Simplifie le quotient : x^" + n + " · … ÷ x^" + 2 * n + " = … ÷ x^" + (n + 1) + "."], ["Faux : " + M("F'(x) = \\frac{1}{" + n + "x^{" + n + "}}"), false, "On dérive un quotient : (u/v)' = (u'v − uv')/v²."]]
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




const eqMat = () => { for (let t = 0; t < 40; t++) { const A = [[nz(-3, 3), nz(-3, 3)], [nz(-3, 3), nz(-3, 3)]], d = det(A); if (Math.abs(d) !== 1 && Math.abs(d) !== 2) continue;
const X = [[nz(-4, 4), ri(-4, 4)], [ri(-4, 4), nz(-4, 4)]], B = mul(A, X), inv = [[A[1][1] / d, -A[0][1] / d], [-A[1][0] / d, A[0][0] / d]], wrong = mul(B, inv);
if (wrong[0][0] === X[0][0] && wrong[0][1] === X[0][1]) continue;
return QP("Avec " + M("A = " + mX(A)) + " et " + M("B = " + mX(B)) + ", trouve la matrice " + M("X") + " telle que " + M("A \\cdot X = B") + ". Donne sa première ligne, « a ; b ».", X[0],
M("\\det A = " + d) + " : " + M("A^{-1} = " + mX(inv)) + ". On multiplie à GAUCHE par " + M("A^{-1}") + " : " + M("X = A^{-1}B = " + mX(X)) + ".",
{ ctx: "equation-matricielle", guide: [GR(M("\\det A") + " ?", d, M(d) + "."), GP("Première ligne de " + M("A^{-1}") + " ?", inv[0], M("(" + fT(inv[0][0]) + " \\,;\\, " + fT(inv[0][1]) + ")") + "."), GP("Première ligne de " + M("X = A^{-1}B") + " ?", X[0], M("(" + X[0][0] + " \\,;\\, " + X[0][1] + ")") + ".")],
traps: [TP(wrong[0], "Le produit n'est pas commutatif : X = A⁻¹B (A⁻¹ à gauche), pas BA⁻¹."), TP(mul(A, B)[0], "On multiplie par l'INVERSE de A."), TP([B[0][0] / A[0][0], B[0][1] / A[0][1]], "On ne divise pas une matrice terme à terme.")] }); } return null; };

const cisaillement = () => { const a = pk([1, 1, 2, -1]), k = nz(-4, 4), n = pk([3, 4, 5]); if (a === 2 && n === 5) return null; const v = n * a ** (n - 1) * k;
return QN("Soit " + M("A = " + mX([[a, k], [0, a]])) + ". Calcule " + M("A^{" + n + "}") + " et donne son coefficient en haut à droite.", v,
M("A^2 = " + mX([[a * a, 2 * a * k], [0, a * a]])) + ", " + M("A^3 = " + mX([[a ** 3, 3 * a * a * k], [0, a ** 3]])) + "… Par récurrence, " + M("A^{n} = " + "\\begin{pmatrix} a^{n} & n\\,a^{n-1}k \\\\ 0 & a^{n} \\end{pmatrix}") + " : ici " + M(n + " \\cdot " + par0(a ** (n - 1)) + " \\cdot " + par0(k) + " = " + v) + ".",
{ ctx: "puissance-cisaillement", guide: [GR("Coefficient en haut à droite de " + M("A^2") + " ?", 2 * a * k, M(2 * a * k) + "."), GR("Coefficient en haut à droite de " + M("A^3") + " ?", 3 * a * a * k, M(3 * a * a * k) + "."), GR("Et pour " + M("A^{" + n + "}") + " ?", v, M(v) + ".")],
traps: [TR(k ** n, "On ne met pas chaque coefficient à la puissance : calcule A², A³…"), TR(n * k, a === 1 ? "" : "Le coefficient diagonal " + a + " intervient aussi : n·a^(n−1)·k."), TR(a ** n * k, "Calcule A² puis A³ : le coefficient en haut à droite vaut n·a^(n−1)·k.")].filter((x) => x.m) }); };
const par0 = (v) => (v < 0 ? "(" + v + ")" : String(v));
add("matrices", 1, [old("matrices", 1, ["matrice-vecteur"]), old("matrices", 1, ["combinaison"]), old("matrices", 1, ["determinant"]), old("matrices", 2, ["produit"]), old("matrices", 2, ["non-inversible"])]);
add("matrices", 2, [old("matrices", 2, ["inverse"]), old("matrices", 2, ["non-inversible"]), old("matrices", 3, ["carre"]), old("matrices", 3, ["det-produit"]), cisaillement]);
add("matrices", 3, [old("matrices", 3, ["det-multiple", "det-inverse"]), old("matrices", 3, ["cramer"]), eqMat, cisaillement]);
T15.matrices = [["Opérations (combinaison, produit, puissances, matrice × vecteur)", ["matrice-vecteur", "combinaison", "produit", "carre", "puissance-cisaillement"]], ["Déterminant et ses propriétés", ["determinant", "det-produit", "det-multiple", "det-inverse"]],
["Inverse ; équation A·X = B", ["inverse", "non-inversible", "equation-matricielle"]], ["Système par Cramer", ["cramer"]]];
C15L.matrices = ["Matrice × vecteur, combinaison, déterminant, produit, inversibilité", "Inverse, inversibilité, A², det(AB), puissances d'un cisaillement", "det(kA), det(A⁻¹), Cramer, A·X = B, puissances d'un cisaillement"];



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


add("appllin", 1, [old("appllin", 1, ["noyau"]), old("appllin", 1, ["det-nul"]), old("appllin", 1, ["composantes-vers-canonique"]), old("appllin", 2, ["image"])]);
add("appllin", 2, [old("appllin", 2, ["image"]), old("appllin", 2, ["image-appartient"]), old("appllin", 2, ["composantes"]), old("appllin", 3, ["parametre-noyau"])]);
add("appllin", 3, [old("appllin", 3, ["image-par-base"]), old("appllin", 3, ["parametre-noyau"]), old("appllin", 3, ["changement-base"]), old("appllin", 2, ["image-appartient"])]);
T15.appllin = [["Noyau ; matrice non inversible", ["noyau", "det-nul", "parametre-noyau"]], ["Image d'une application linéaire", ["image", "image-appartient"]], ["Composantes dans une base ; image par une base", ["composantes-vers-canonique", "composantes", "changement-base", "image-par-base"]]];
C15L.appllin = ["Noyau, paramètre pour un noyau non nul, composantes, image", "Image, appartenance à l'image, composantes, paramètre et noyau", "Image par une base, paramètre et noyau, changement de base, appartenance"];


add("syslin", 1, [old("syslin", 1, ["det-systeme"]), old("syslin", 1, ["determinant-Dx", "determinant-Dy"]), old("syslin", 1, ["cramer-x", "cramer-y"]), old("syslin", 2, ["parametre-m"])]);
add("syslin", 2, [old("syslin", 2, ["det3"]), old("syslin", 2, ["parametre-m"]), old("syslin", 2, ["inverse"]), old("syslin", 1, ["cramer-x", "cramer-y"]), old("syslin", 3, ["probleme-*"])]);
add("syslin", 3, [old("syslin", 3, ["cramer3"]), old("syslin", 3, ["infinite"]), old("syslin", 3, ["probleme-*"]), old("syslin", 2, ["det3"])]);
T15.syslin = [["Forme matricielle ; déterminants D, Dₓ, D_y", ["det-systeme", "determinant-Dx", "determinant-Dy"]], ["Règle de Cramer (2 × 2, 3 × 3) ; inverse", ["cramer-x", "cramer-y", "cramer3", "inverse"]],
["Système avec paramètre", ["parametre-m", "infinite"]], ["Déterminant 3 × 3", ["det3"]], ["Problème à mettre en système", ["probleme-*"]]];
C15L.syslin = ["Forme matricielle, Dₓ, D_y, Cramer, paramètre", "Déterminant 3 × 3, paramètre, inverse, Cramer, problème", "Cramer 3 × 3, infinité de solutions, problème, déterminant 3 × 3"];


add("bases", 1, [old("bases", 1, ["composantes-plan"]), old("bases", 1, ["vers-usuelle"]), old("bases", 1, ["liee-plan"]), sok(old("bases", 3, ["dimension"]))]);
add("bases", 2, [old("bases", 2, ["composantes-espace"]), old("bases", 2, ["combinaison-coplanaire"]), old("bases", 2, ["liee-espace"]), old("bases", 3, ["changement-base"])]);
add("bases", 3, [old("bases", 3, ["changement-base"]), old("bases", 3, ["appartenance"]), sok(old("bases", 3, ["dimension"])), old("bases", 2, ["combinaison-coplanaire"])]);
T15.bases = [["Composantes dans une base", ["composantes-plan", "vers-usuelle", "composantes-espace"]], ["Famille liée ou libre, coplanarité", ["liee-plan", "liee-espace", "combinaison-coplanaire"]], ["Sous-espace engendré, dimension", ["appartenance", "dimension"]], ["Changement de base", ["changement-base"]]];
C15L.bases = ["Composantes dans une base du plan, retour aux coordonnées, famille liée, dimension", "Composantes dans l'espace, coplanarité, famille liée, changement de base", "Changement de base, appartenance à un sous-espace, dimension, coplanarité"];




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



const miseEquitable = () => { const G1 = pk([18, 36, 72]), G2 = pk([9, 12, 18, 36]); const v = (G1 + 5 * G2) / 36; if (G2 >= G1) return null;
return QN("On lance deux dés équilibrés. Avec un double six, on gagne " + M(G1 + " \\text{ CHF}") + " ; avec un autre double, " + M(G2 + " \\text{ CHF}") + " ; sinon rien. Quelle mise (en CHF) rend le jeu équitable ?", v,
"Gain moyen : " + M("E = " + G1 + " \\cdot \\frac{1}{36} + " + G2 + " \\cdot \\frac{5}{36} = \\frac{" + (G1 + 5 * G2) + "}{36} = " + fT(v)) + " CHF. Le jeu est équitable si la mise vaut l'espérance de gain : " + M(fT(v)) + " CHF.",
{ ctx: "mise-equitable", guide: [GR("Probabilité d'un double autre que le double six ?", 5 / 36, M("\\frac{5}{36}") + "."), GR("Espérance de gain (sans la mise) ?", v, M(fT(v)) + ".")],
traps: [TR((G1 + 6 * G2) / 36, "Le double six est déjà compté à part : il reste 5 autres doubles."), TR((G1 + G2) / 36, "Il y a 5 doubles (hors double six), chacun de probabilité 1/36."), TR((G1 + G2) / 2, "Pondère chaque gain par sa probabilité.")] }); };
add("varalea", 1, [old("varalea", 1, ["esperance"]), old("varalea", 1, ["jeu-de"]), old("varalea", 1, ["loi-manquante"]), old("varalea", 2, ["variance"])]);
add("varalea", 2, [old("varalea", 2, ["ecart-type-ticket", "variance"]), old("varalea", 2, ["jeu-equitable"]), old("varalea", 3, ["valeur-inconnue"]), old("varalea", 3, ["transformation-E"]), miseEquitable]);
add("varalea", 3, [old("varalea", 3, ["transformation-V", "transformation-s"]), old("varalea", 3, ["urne-esperance"]), old("varalea", 3, ["valeur-inconnue"]), miseEquitable]);
T15.varalea = [["Loi de probabilité (compléter, établir)", ["loi-manquante", "jeu-de", "valeur-inconnue"]], ["Espérance ; jeu équitable", ["esperance", "jeu-equitable", "urne-esperance", "mise-equitable"]], ["Variance, écart-type", ["variance", "ecart-type-ticket"]], ["Transformation aX + b", ["transformation-*"]]];
C15L.varalea = ["Espérance, loi d'un jeu de dé, loi à compléter, variance", "Écart-type, jeu équitable, valeur inconnue, E(aX + b), mise équitable", "V(aX + b), espérance d'un tirage, valeur inconnue, mise équitable"];



const sommeDes = () => { const [s, c] = pk([[10, 3], [11, 2], [9, 4], [7, 6], [4, 3]]), n = pk([5, 6, 8]), k = c >= 4 ? pk([2, 3]) : 2, p = c / 36, v = Cb(n, k) * p ** k * (1 - p) ** (n - k);
return QR("On lance " + M(n) + " fois deux dés équilibrés. Quelle est la probabilité d'obtenir exactement " + M(k) + " fois une somme égale à " + M(s) + " (arrondi au millième) ?", v, 0.001,
"Une somme " + s + " : " + c + " cas sur 36, " + M("p = \\frac{" + c + "}{36}") + ". " + M("X \\sim B(" + n + " \\,;\\, p)") + " et " + M("P(X = " + k + ") = \\binom{" + n + "}{" + k + "}p^{" + k + "}(1 - p)^{" + (n - k) + "} = " + Cb(n, k) + " \\cdot \\left(\\frac{" + c + "}{36}\\right)^{" + k + "}\\left(\\frac{" + (36 - c) + "}{36}\\right)^{" + (n - k) + "} \\approx " + nb2(+v.toFixed(3))) + ".",
{ ctx: "somme-des", guide: [GR("Nombre de cas (sur 36) qui donnent une somme " + s + " ?", c, M(c) + "."), GR(M("\\binom{" + n + "}{" + k + "}") + " ?", Cb(n, k), M(Cb(n, k)) + "."), GR(M("P(X = " + k + ")") + " (au millième) ?", v, M(nb2(+v.toFixed(3))) + ".", 0.001)],
traps: [TR(p ** k * (1 - p) ** (n - k), "Il manque le nombre de façons de placer les " + k + " succès : C(" + n + " ; " + k + ") = " + Cb(n, k) + "."), TR(Cb(n, k) * p ** k, "Les " + (n - k) + " autres lancers doivent être des échecs : facteur (1 − p)^" + (n - k) + "."), TR(Cb(n, k) * (1 / 11) ** k * (10 / 11) ** (n - k), "Les 11 sommes ne sont pas équiprobables : compte les cas sur 36.")] }); };
add("binomiale", 1, [old("binomiale", 1, ["loi-*"]), old("binomiale", 1, ["au-moins-un-*"]), old("binomiale", 1, ["esperance-*"]), old("binomiale", 2, ["coefficient-*"])]);
add("binomiale", 2, [old("binomiale", 2, ["au-plus-un", "au-moins-deux"]), old("binomiale", 2, ["coefficient-*"]), old("binomiale", 2, ["ecart-type", "variance"]), sommeDes, old("binomiale", 3, ["qcm-hasard"])]);
add("binomiale", 3, [old("binomiale", 3, ["retrouver-p", "retrouver-n"]), old("binomiale", 3, ["taille-minimale"]), old("binomiale", 3, ["qcm-hasard"]), sommeDes, old("binomiale", 2, ["au-moins-deux"])]);
T15.binomiale = [["Loi binomiale : P(X = k)", ["loi-*", "coefficient-*", "somme-des"]], ["« Au moins », « au plus »", ["au-moins-un-*", "au-plus-un", "au-moins-deux", "qcm-hasard"]], ["Espérance, variance, écart-type", ["esperance-*", "ecart-type", "variance"]], ["Retrouver n ou p ; taille minimale", ["retrouver-p", "retrouver-n", "taille-minimale"]]];
C15L.binomiale = ["P(X = k), au moins un, espérance, coefficient binomial", "Au plus un, au moins deux, écart-type, somme de deux dés, QCM au hasard", "Retrouver n ou p, taille minimale, QCM au hasard, somme de deux dés, au moins deux"];


add("normale", 1, [old("normale", 1, ["intervalle-centre-*"]), old("normale", 1, ["demi-intervalle", "queue"]), old("normale", 2, ["effectif"]), old("normale", 2, ["centrer-reduire"])]);
add("normale", 2, [old("normale", 2, ["effectif"]), old("normale", 2, ["trouver-sigma"]), old("normale", 2, ["centrer-reduire"]), old("normale", 2, ["intervalle-asymetrique"])]);
add("normale", 3, [old("normale", 3, ["conditionnelle", "union-queues"]), old("normale", 3, ["trouver-mu"]), old("normale", 3, ["seuil"]), old("normale", 2, ["trouver-sigma"]), old("normale", 2, ["effectif"])]);
T15.normale = [["Intervalles usuels (68-95-99,7)", ["intervalle-centre-*", "demi-intervalle", "queue"]], ["Centrer et réduire (table)", ["centrer-reduire", "intervalle-asymetrique", "conditionnelle", "union-queues", "seuil"]], ["Retrouver μ ou σ", ["trouver-mu", "trouver-sigma"]], ["Effectif attendu", ["effectif"]]];
C15L.normale = ["Intervalles centrés, demi-intervalle, queue, effectif, valeur centrée réduite", "Effectif, retrouver σ, centrer-réduire, intervalle non centré", "Conditionnelle, union de queues, retrouver μ, seuil, retrouver σ, effectif"];


add("statdesc", 1, [old("statdesc", 1, ["moyenne-classes"]), old("statdesc", 1, ["ecart-type-*"]), old("statdesc", 1, ["konig-*"]), old("statdesc", 2, ["affine-m-*"])]);
add("statdesc", 2, [old("statdesc", 2, ["effectif-inconnu"]), old("statdesc", 2, ["mediane-classes"]), old("statdesc", 2, ["affine-s-*", "affine-m-*"]), old("statdesc", 3, ["centree-reduite"])]);
add("statdesc", 3, [old("statdesc", 2, ["affine-s-*"]), old("statdesc", 3, ["deux-groupes"]), old("statdesc", 3, ["ajout-valeur"]), old("statdesc", 3, ["centree-reduite"]), old("statdesc", 2, ["mediane-classes"])]);
T15.statdesc = [["Moyenne et médiane d'une série en classes", ["moyenne-classes", "mediane-classes", "effectif-inconnu"]], ["Écart-type ; formule de König", ["ecart-type-*", "konig-*"]], ["Transformation affine des données", ["affine-*"]], ["Comparer, regrouper, valeur centrée réduite", ["deux-groupes", "ajout-valeur", "centree-reduite"]]];
C15L.statdesc = ["Moyenne d'une série en classes, écart-type, König, moyenne après transformation", "Effectif inconnu, médiane interpolée, transformation affine, valeur centrée réduite", "Écart-type après transformation, deux groupes, ajout d'une valeur, valeur centrée réduite, médiane interpolée"];


add("bayes", 1, [old("bayes", 1, ["arbre-*"]), old("bayes", 1, ["tableau-*"]), old("bayes", 1, ["formule"]), old("bayes", 2, ["effectifs"])]);
add("bayes", 2, [old("bayes", 2, ["faux-negatif"]), old("bayes", 2, ["effectifs"]), old("bayes", 2, ["trois-causes-*"]), old("bayes", 1, ["arbre-*"]), stylos]);
add("bayes", 3, [old("bayes", 3, ["prevalence"]), old("bayes", 3, ["inconnue"]), old("bayes", 3, ["deux-tests"]), old("bayes", 2, ["trois-causes-*"])]);
T15.bayes = [["Bayes avec un arbre", ["arbre-*"]], ["Bayes avec un tableau d'effectifs", ["tableau-*", "effectifs"]], ["Formule de Bayes ; probabilité inconnue", ["formule", "inconnue"]], ["Plusieurs causes", ["trois-causes-*", "stylos"]], ["Tests diagnostiques (faux négatifs, prévalence, deux tests)", ["faux-negatif", "prevalence", "deux-tests"]]];
C15L.bayes = ["Bayes avec un arbre, un tableau, la formule, des effectifs", "Faux négatifs, effectifs, trois causes, quatre causes (stylos)", "Prévalence, probabilité inconnue, deux tests, trois causes"];


add("densite", 1, [old("densite", 1, ["constante-*"]), old("densite", 1, ["uniforme-*"]), old("densite", 2, ["proba-lineaire"]), old("densite", 2, ["exponentielle-*"])]);
add("densite", 2, [old("densite", 2, ["exponentielle-*"]), old("densite", 2, ["proba-lineaire", "esperance-lineaire"]), old("densite", 2, ["mediane"]), old("densite", 1, ["constante-carre"])]);
add("densite", 3, [old("densite", 3, ["densite-parabole"]), old("densite", 3, ["variance-uniforme"]), old("densite", 3, ["sans-memoire-*"]), old("densite", 3, ["exponentielle-mediane-*"])]);
T15.densite = [["Constante d'une densité", ["constante-*"]], ["Loi uniforme", ["uniforme-*", "variance-uniforme"]], ["Probabilité, espérance, médiane avec une densité", ["proba-lineaire", "esperance-lineaire", "mediane", "densite-parabole"]], ["Loi exponentielle", ["exponentielle-*", "sans-memoire-*"]]];
C15L.densite = ["Constante, loi uniforme, probabilité, loi exponentielle", "Loi exponentielle, probabilité et espérance, médiane, constante", "Densité parabolique, variance d'une loi uniforme, absence de mémoire, médiane exponentielle"];


add("approxnorm", 1, [old("approxnorm", 1, ["correction-z"]), old("approxnorm", 1, ["parametres-sigma"]), old("approxnorm", 1, ["regle-68-95"]), old("approxnorm", 2, ["proba-inf"])]);
add("approxnorm", 2, [old("approxnorm", 2, ["proba-sup"]), old("approxnorm", 2, ["proba-stricte"]), old("approxnorm", 3, ["proba-intervalle"]), old("approxnorm", 1, ["correction-z"]), old("approxnorm", 1, ["regle-68-95"])]);
add("approxnorm", 3, [old("approxnorm", 3, ["surreservation"]), old("approxnorm", 3, ["proba-intervalle"]), old("approxnorm", 3, ["seuil"]), old("approxnorm", 2, ["proba-stricte"]), old("approxnorm", 1, ["correction-z"])]);
T15.approxnorm = [["Paramètres μ et σ ; règle 68-95-99,7", ["parametres-sigma", "regle-68-95"]], ["Valeur centrée réduite avec correction de continuité", ["correction-z"]], ["Probabilités P(X ≤ k), P(X ≥ k), P(a ≤ X ≤ b)", ["proba-inf", "proba-sup", "proba-stricte", "proba-intervalle"]], ["Problèmes (surréservation, seuil)", ["surreservation", "seuil"]]];
C15L.approxnorm = ["Valeur centrée réduite, σ, règle 68-95-99,7, P(X ≤ k)", "P(X ≥ k), inégalité stricte, intervalle, correction de continuité", "Surréservation, intervalle, seuil, inégalité stricte"];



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
add("cplxeq", 1, [old("cplxeq", 1, ["trinome"]), old("cplxeq", 1, ["discriminant"]), old("cplxeq", 1, ["carre-negatif"]), old("cplxeq", 2, ["lieu-cercle"]), old("cplxeq", 2, ["coefficients-b"])]);
add("cplxeq", 2, [old("cplxeq", 2, ["coefficients-b", "coefficients-c"]), old("cplxeq", 2, ["trinome-a"]), old("cplxeq", 2, ["lieu-mediatrice", "lieu-cercle"]), cubiqueZ]);
add("cplxeq", 3, [old("cplxeq", 3, ["autre-racine"]), old("cplxeq", 3, ["racine-cubique"]), old("cplxeq", 3, ["racines-n-*"]), cubiqueZ]);
T15.cplxeq = [["Équations du 2e (et 3e) degré dans ℂ", ["trinome", "discriminant", "carre-negatif", "trinome-a", "cubique-z"]], ["Coefficients à partir d'une racine", ["coefficients-b", "coefficients-c", "autre-racine"]], ["Racines n-ièmes", ["racine-cubique", "racines-n-*"]], ["Lieux géométriques (|z − a| = r, |z − a| = |z − b|)", ["lieu-*"]]];
C15L.cplxeq = ["Trinôme, discriminant, z² = −c, cercle, coefficient à partir d'une racine", "Coefficients, trinôme avec a ≠ 1, lieux, équation de degré 3", "Autre racine, racine cubique, racines n-ièmes, équation de degré 3"];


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


add("geoesp", 1, [old("geoesp", 1, ["diag-pave", "diag-cube"]), old("geoesp", 1, ["vol-pyr-apotheme"]), old("geoesp", 1, ["perspective-*"]), old("geoesp", 2, ["section-triangle"])]);
add("geoesp", 2, [old("geoesp", 2, ["angle-arete-base", "angle-diag-base"]), old("geoesp", 2, ["section-triangle", "section-diagonale"]), old("geoesp", 1, ["vol-pyr-apotheme"]), old("geoesp", 3, ["tronc-cone"])]);
add("geoesp", 3, [old("geoesp", 3, ["section-parallele-pyr", "section-hexagone"]), old("geoesp", 3, ["tronc-cone"]), old("geoesp", 3, ["angle-faces"]), old("geoesp", 2, ["angle-diag-base"])]);
T15.geoesp = [["Diagonales, aires et volumes", ["diag-pave", "diag-cube", "vol-pyr-apotheme", "tronc-cone"]], ["Perspective cavalière", ["perspective-*"]], ["Angles dans un solide", ["angle-*"]], ["Sections planes", ["section-*"]]];
C15L.geoesp = ["Diagonales, volume d'une pyramide, perspective, section d'un cube", "Angles arête-base et diagonale-base, sections, volume, tronc de cône", "Section parallèle, hexagone, tronc de cône, angle entre deux faces"];


globalThis.NO15 = (id, lv) => (L15[id] && L15[id][lv] ? L15[id][lv]() : null);
globalThis.PRET15 = (globalThis.PRET15 || []).concat(Object.keys(L15).filter((id) => GEN[id]));
for (const id of Object.keys(L15)) { if (!GEN[id]) continue; for (const lv of [1, 2, 3]) { const f = () => NO15(id, lv); f.co = [15]; f.only = true; VARX[id] = VARX[id] || {}; VARX[id][lv] = (VARX[id][lv] || []).concat([f]); } }

const getter = (O, id, v15) => { if (!O) return; const d0 = Object.getOwnPropertyDescriptor(O, id), prev = () => (d0 ? (d0.get ? d0.get.call(O) : d0.value) : undefined);
Object.defineProperty(O, id, { configurable: true, enumerable: true, get: () => (prof15() ? v15 : prev()), set: (v) => Object.defineProperty(O, id, { value: v, writable: true, configurable: true, enumerable: true }) }); };
for (const id of Object.keys(T15)) { if (typeof TECH !== "undefined") getter(TECH, id, T15[id]); if (typeof COMPS !== "undefined" && C15L[id]) getter(COMPS, id, C15L[id]); }
})();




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


const reg = (G, MA2) => { for (const [id, lvs] of Object.entries(MA2)) for (const [lv, fns] of Object.entries(lvs)) {
VARX[id] = VARX[id] || {}; const base = (VARX[id][lv] || []).find((f) => f.co && f.co.includes(G) && f.only);
const f = () => { if (base && R.rand() < 0.5) return base(); for (let t = 0; t < 14; t++) { let q = null; try { q = pk(fns)(); } catch (e) { q = null; } if (q) return Object.assign(q, { co: [G], ma2: true }); } return base ? base() : GEN[id](+lv); };
f.co = [G]; f.ma2 = true; if (base) f.only = true; VARX[id][lv] = (VARX[id][lv] || []).concat([f]); }
globalThis.MA2_FORMES = Object.assign(globalThis.MA2_FORMES || {}, { [G]: Object.keys(MA2) }); };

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

const extremumExp = () => { for (let t = 0; t < 30; t++) { const p = nz(-3, 3), k = pk([-1, -2, -0.5]), xm = r9(p - 2 / k); if (!xm || Math.abs(xm) === Math.abs(p)) continue;
const ek = k === -1 ? "e^{-x}" : k === -2 ? "e^{-2x}" : "e^{-\\frac{x}{2}}", kk = k === -0.5 ? "\\frac{1}{2}" : k === -1 ? "" : String(-k), xp = p > 0 ? "x - " + p : "x + " + -p;
return Qv("Soit " + M("f(x) = (" + xp + ")^2 \\, " + ek) + ". En quelle abscisse " + M("f") + " a-t-elle un maximum local ?", xm,
M("f'(x) = 2(" + xp + ")" + ek + " - " + kk + "(" + xp + ")^2" + ek + " = (" + xp + ")" + ek + "\\left(2 - " + kk + "(" + xp + ")\\right)") + ". Zéros " + M(p) + " (minimum, " + M("f = 0") + ") et " + M(rT(xm)) + " : " + M("f'") + " passe de + à − en " + M(rT(xm)) + ", maximum local.",
{ ctx: "extremums-poly-exp", guide: [GS("Zéro de " + M("f'") + " où " + M("f") + " vaut 0 ?", p, M(p) + " : c'est un minimum (" + M("f \\ge 0") + ")."), GS("Autre zéro de " + M("f'") + " ?", xm, M("2 - " + kk + "(" + xp + ") = 0") + " : " + M(rT(xm)) + ".")],
traps: [TR(p, "En " + M(p) + ", " + M("f = 0") + " : c'est le minimum (un carré fois une exponentielle est ≥ 0)."), TR(r9(p + 2 / k), "Dérivée de " + M(ek) + " : " + M("-" + kk + " \\, " + ek) + " ; vérifie le signe."), TR(r9(p - 2 * k), "Résous " + M("2 - " + kk + "(" + xp + ") = 0") + " : on divise par " + M(kk) + ".")] }); } return null; };

const eqMatrice = () => { for (let t = 0; t < 40; t++) { const A = pk([[[2, 1], [1, 1]], [[3, 2], [1, 1]], [[1, 2], [1, 3]], [[2, 3], [1, 2]], [[3, 1], [2, 1]], [[1, 1], [1, 2]]]), X = [[nz(-3, 3), ri(-3, 3)], [ri(-3, 3), nz(-3, 3)]];
const mul = (P, Q) => [[P[0][0] * Q[0][0] + P[0][1] * Q[1][0], P[0][0] * Q[0][1] + P[0][1] * Q[1][1]], [P[1][0] * Q[0][0] + P[1][1] * Q[1][0], P[1][0] * Q[0][1] + P[1][1] * Q[1][1]]];
const Ai = [[A[1][1], -A[0][1]], [-A[1][0], A[0][0]]], B = mul(A, X), W = mul(B, Ai), mt = (P) => "\\begin{pmatrix} " + P[0].join(" & ") + " \\\\ " + P[1].join(" & ") + " \\end{pmatrix}", fl = (P) => P[0].concat(P[1]);
if (fl(W).every((x, i) => x === fl(X)[i])) continue;
return QPv("Soit " + M("A = " + mt(A)) + " et " + M("B = " + mt(B)) + ". Trouve la matrice " + M("X") + " telle que " + M("A \\cdot X = B") + " (réponds « a ; b ; c ; d », ligne par ligne).", fl(X),
M("\\det A = 1") + ", " + M("A^{-1} = " + mt(Ai)) + " ; " + M("X = A^{-1} \\cdot B = " + mt(X)) + " (à gauche : l'ordre compte).",
{ ctx: "equation-matricielle", guide: [GS(M("\\det A") + " ?", 1, M(A[0][0] * A[1][1] + " - " + A[0][1] * A[1][0] + " = 1") + "."), GP(M("A^{-1}") + " (« a ; b ; c ; d ») ?", fl(Ai), M(mt(Ai)) + "."), GP(M("X = A^{-1}B") + " ?", fl(X), M(mt(X)) + ".")],
traps: [TP(fl(W), "C'est " + M("B \\cdot A^{-1}") + " : on multiplie " + M("A \\cdot X = B") + " par " + M("A^{-1}") + " à GAUCHE, " + M("X = A^{-1}B") + "."), TP(fl(mul(A, B)), "On multiplie par l'inverse " + M("A^{-1}") + ", pas par " + M("A") + ".")] }); } return null; };

const gainUrne = () => { for (let t = 0; t < 40; t++) { const r = ri(2, 5), b = ri(2, 5), n = r + b, N = Cn(n, 2), G2 = pk([10, 12, 15, 20]), G1 = pk([2, 3, 4, 5]), m = pk([3, 4, 5, 6]);
const P2 = Cn(r, 2) / N, P1 = (r * b) / N, v = G2 * P2 + G1 * P1 - m; if (Math.abs(v) < 0.05 || Math.round(v * N) !== r9(v * N)) continue;
return Qv("Une urne contient " + M(r) + " boules rouges et " + M(b) + " blanches. On paie " + M(m) + " CHF pour tirer deux boules sans remise ; on reçoit " + M(G2) + " CHF si les deux sont rouges, " + M(G1) + " CHF si une seule est rouge, rien sinon. Espérance du gain net (en CHF, valeur exacte) ?", v,
M("P(2R) = \\frac{" + Cn(r, 2) + "}{" + N + "}") + ", " + M("P(1R) = \\frac{" + r * b + "}{" + N + "}") + " ; " + M("E = " + G2 + " \\cdot \\frac{" + Cn(r, 2) + "}{" + N + "} + " + G1 + " \\cdot \\frac{" + r * b + "}{" + N + "} - " + m + " = " + rT(v)) + " CHF.",
{ ctx: "esperance", guide: [GS("Nombre de paires de boules (" + M("C(" + n + " ; 2)") + ") ?", N, M(N) + "."), GS(M("P") + "(deux rouges) ?", P2, M("\\frac{" + Cn(r, 2) + "}{" + N + "}") + "."), GS(M("P") + "(une seule rouge) ?", P1, M("\\frac{" + r * b + "}{" + N + "}") + "."), GS("Espérance du gain net ?", v, M(rT(v)) + " CHF.")],
traps: [TR(v + m, "Gain NET : retranche la mise de " + m + " CHF."), TR(G2 * (r / n) ** 2 + G1 * ((2 * r * b) / (n * n)) - m, "Tirage SANS remise : la deuxième boule se tire parmi " + M(n - 1) + "."), TR(G2 * P2 + G1 * (P1 / 2) - m, "Une seule rouge : rouge puis blanche OU blanche puis rouge, " + M(r * b) + " paires.")] }); } return null; };
reg(15, { aireint: { 3: [ippAire] }, etudelnexp: { 3: [extremumExp] }, matrices: { 3: [eqMatrice] }, varalea: { 3: [gainUrne] } });
})();

