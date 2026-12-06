








(function () {
if (typeof VARX === "undefined" || typeof TRX === "undefined") return;
const { r6, fT, fS, QN, QX, QSet, QP, GR, GX, GSet, GP, TX } = TRX;
const pk = (a) => a[Math.floor(R.rand() * a.length)];
const ri = (a, b) => R.int(a, b), nz = (a, b) => R.nz(a, b);
const TR = (v, m) => ({ v, m }), TSt = (s, m) => ({ s, m }), TP = (vals, m) => ({ spec: { kind: "pair", values: vals.map(r6) }, m });
const g2 = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
const par = (v) => (v < 0 ? "(" + fT(v) + ")" : fT(v));
const sg = (v) => (v < 0 ? " - " + fT(-v) : " + " + fT(v));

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

const horsMA1 = (id, q) => { const p = (typeof Engine !== "undefined" && Engine.curProf) || (typeof state !== "undefined" && state && state.profile); if (!p || p.niv === "R" || typeof HORS_MA1 === "undefined" || !HORS_MA1[id]) return false;
const t = String(q.ctx || "") + " " + String(q.q || ""); return HORS_MA1[id].some((r) => r.test(t)); };

const C14 = (f) => () => { const q = f(); return q ? Object.assign({}, q, { co: [14] }) : q; };
const add = (id, lv, fns) => { (L14[id] = L14[id] || {})[lv] = C14(() => { for (let t = 0; t < 20; t++) { let q = null; try { q = pk(fns)(); } catch (e) { q = null; } if (q && !horsMA1(id, q)) return q; } return GEN[id](lv); }); };
const pool = (id, lv) => [() => GEN[id](lv)].concat(((typeof VAR !== "undefined" && VAR[id] && VAR[id][lv]) || []).filter((f) => !f.co), ((VARX[id] && VARX[id][lv]) || []).filter((f) => !f.co));

const old = (id, lv, ctxs) => () => { const fs = pool(id, lv), hit = (c) => ctxs.some((x) => (x.endsWith("*") ? String(c || "").startsWith(x.slice(0, -1)) : x === c));
for (let t = 0; t < 80; t++) { let q = null; try { q = pk(fs)(); } catch (e) { q = null; } if (q && hit(q.ctx)) return q; } return null; };



const sinAx = () => { const a = pk([2, 3, 4, 5, 6]), b = pk([2, 3, 4, 5, 7]); if (a === b) return null; const v = a / b;
return QN("Calcule " + M(lim(0) + " \\frac{\\sin(" + a + "x)}{" + b + "x}") + ".", v,
M("\\frac{\\sin(" + a + "x)}{" + b + "x} = \\frac{" + a + "}{" + b + "} \\cdot \\frac{\\sin(" + a + "x)}{" + a + "x}") + " et " + M(lim(0) + " \\frac{\\sin u}{u} = 1") + " (avec " + M("u = " + a + "x") + ") : la limite vaut " + M(fT(v)) + ".",
{ ctx: "sin-ax-bx", guide: [GR("On écrit " + M("\\frac{\\sin(" + a + "x)}{" + b + "x} = k \\cdot \\frac{\\sin(" + a + "x)}{" + a + "x}") + ". Que vaut " + M("k") + " ?", v, M("k = \\frac{" + a + "}{" + b + "}") + "."), GR("Limite ?", v, M(fT(v)) + ".")],
traps: [TR(1 / b, "Il manque le facteur " + a + " : fais apparaître sin(" + a + "x) ÷ (" + a + "x)."), TR(b / a, "C'est l'inverse."), TR(1, "sin(u)/u tend vers 1 seulement si le dénominateur est exactement u = " + a + "x.")] }); };
const tanAx = () => { const a = pk([2, 3, 4, 5]), b = pk([3, 4, 5, 6, 7]); if (a === b || g2(a, b) === Math.min(a, b) && a % b === 0) return null; const v = a / b;
return QN("Calcule " + M(lim(0) + " \\frac{\\tan(" + a + "x)}{" + b + "x}") + ".", v,
M("\\tan(" + a + "x) = \\frac{\\sin(" + a + "x)}{\\cos(" + a + "x)}") + " : " + M("\\frac{\\tan(" + a + "x)}{" + b + "x} = \\frac{" + a + "}{" + b + "} \\cdot \\frac{\\sin(" + a + "x)}{" + a + "x} \\cdot \\frac{1}{\\cos(" + a + "x)}") + " ; les deux derniers facteurs tendent vers 1 : limite " + M(fT(v)) + ".",
{ ctx: "tan-ax-bx", guide: [GR("Limite de " + M("\\frac{1}{\\cos(" + a + "x)}") + " en 0 ?", 1, M("\\cos 0 = 1") + "."), GR("Limite ?", v, M("\\frac{" + a + "}{" + b + "}") + ".")],
traps: [TR(1 / b, "Fais apparaître sin(" + a + "x) ÷ (" + a + "x) : il reste le facteur " + a + " ÷ " + b + "."), TR(b / a, "C'est l'inverse.")] }); };

const cubique = () => { for (let t = 0; t < 40; t++) { const a = pk([2, 3, -2, 1, -1]), p = pk([1, 2]), q = nz(-4, 4), r = nz(-5, 5), u = pk([1, 2]), w = nz(-6, 6);
const N2 = [p, q, r], D1 = [u, w], num = [p, q - a * p, r - a * q, -a * r], dn = [u, w - a * u, -a * w], Nv = pv(N2, a), Dv = pv(D1, a); if (!Dv || !Nv || Math.abs(Nv) === Math.abs(Dv) || pv(N2, -w / u) === 0) continue; const v = Nv / Dv;
if (Number.isInteger(r6(v)) && Math.abs(v) > 12) continue;
return QN("Calcule " + M(lim(a) + " \\frac{" + P2(num) + "}{" + P2(dn) + "}") + ".", v,
"En " + M(a) + ", le numérateur et le dénominateur s'annulent (forme " + M("\\frac{0}{0}") + ") : ils sont divisibles par " + M("(" + xm(a) + ")") + ". " + M(P2(num) + " = (" + xm(a) + ")(" + P2(N2) + ")") + " et " + M(P2(dn) + " = (" + xm(a) + ")(" + P2(D1) + ")") + ". On simplifie : " + M("\\frac{" + P2(N2) + "}{" + P2(D1) + "}") + " tend vers " + M("\\frac{" + Nv + "}{" + Dv + "} = " + fT(v)) + ".",
{ ctx: "cubique", guide: [GR("Après division par " + M("(" + xm(a) + ")") + ", le numérateur devient " + M(P2(N2)) + ". Sa valeur en " + M(a) + " ?", Nv, M(Nv) + "."), GR("Le dénominateur devient " + M(P2(D1)) + ". Sa valeur en " + M(a) + " ?", Dv, M(Dv) + "."), GR("Limite ?", v, M(fT(v)) + ".")],
traps: [TR(0, "0 ÷ 0 n'est pas un résultat : divise par (x − " + fT(a) + ") (Horner)."), TR(Dv / Nv, "Numérateur divisé par dénominateur."), TR(p / u, "Ce serait une limite à l'infini.")] }); } return null; };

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


const desordre = () => { const a = pk([2, 3, 4, 5, -2, -3]), d = pk([2, 3, 5, 6, -4]), b = nz(-6, 6), e = nz(-9, 9), c = nz(-7, 7), v = a / d; if (Math.abs(v) === 1 || Number.isInteger(r6(v)) && Math.abs(v) > 3) return null; const inf = pk(["+\\infty", "-\\infty"]);
const num = fT(c) + (b < 0 ? " - " : " + ") + (Math.abs(b) === 1 ? "" : Math.abs(b)) + "x" + (a < 0 ? " - " : " + ") + Math.abs(a) + "x^2", dn = fT(e) + (d < 0 ? " - " : " + ") + Math.abs(d) + "x^2";
return QN("Calcule " + M(lim(inf) + " \\frac{" + num + "}{" + dn + "}") + ".", v,
"Les termes de plus haut degré sont " + M(fT(a) + "x^2") + " et " + M(fT(d) + "x^2") + " (ils ne sont pas écrits en premier) : la limite vaut " + M("\\frac{" + a + "}{" + d + "} = " + fT(v)) + ".",
{ ctx: "degres-desordre", guide: [GR("Coefficient du terme de plus haut degré du numérateur ?", a, M(fT(a) + "x^2") + "."), GR("Limite ?", v, M(fT(v)) + ".")],
traps: [TR(c / e, "Ce sont les termes constants : à l'infini, ce sont les termes en x² qui comptent."), TR(d / a, "Numérateur divisé par dénominateur."), b && TR(b / d, "Le terme dominant du numérateur est en x², pas en x.")] }); };
const racinePlus = () => { const a = pk([2, 3, 4, 5]), c = pk([2, 3, 4, 6, 8, -2, -3]), b = nz(-9, 9), d = nz(-7, 7), v = a / c; if (Math.abs(v) === 1) return null;
return QN("Calcule " + M(lim("+\\infty") + " \\frac{\\sqrt{" + P2([a * a, b, 0]) + "}}{" + P2([c, d]) + "}") + ".", v,
"Pour " + M("x > 0") + " : " + M("\\sqrt{" + P2([a * a, b, 0]) + "} = x\\sqrt{" + a * a + (b < 0 ? " - " : " + ") + "\\frac{" + Math.abs(b) + "}{x}}") + " (car " + M("\\sqrt{x^2} = x") + ") ; on divise par " + M("x") + " : la limite vaut " + M("\\frac{\\sqrt{" + a * a + "}}{" + c + "} = " + fT(v)) + ".",
{ ctx: "racine-plus-infini", guide: [GR(M("\\sqrt{" + P2([a * a, b, 0]) + "}") + " se comporte comme " + M("kx") + " pour " + M("x") + " très grand. Que vaut " + M("k") + " ?", a, M("\\sqrt{" + a * a + "} = " + a) + "."), GR("Limite ?", v, M(fT(v)) + ".")],
traps: [TR((a * a) / c, "La racine de " + a * a + "x² est " + a + "x."), TR(-v, "Pour x > 0, √(x²) = x : pas de changement de signe ici."), TR(c / a, "C'est l'inverse.")] }); };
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

const construire = () => { for (let t = 0; t < 30; t++) { const p = nz(-5, 5), q = nz(-5, 5), x0 = ri(-4, 4); if (x0 === p) continue; const y0 = ri(-6, 6), a = q, b = y0 * (x0 - p) - q * x0; if (!b || a * -p === b) continue;
return QP("La fonction " + M("f(x) = \\frac{ax + b}{" + xm(p) + "}") + " a pour asymptote horizontale " + M("y = " + q) + " et sa courbe passe par " + M("(" + x0 + " \\,;\\, " + y0 + ")") + ". Donne " + M("a") + " et " + M("b") + ". Réponds « a ; b ».", [a, b],
"Asymptote horizontale : " + M(lim("\\infty") + " f(x) = a") + ", donc " + M("a = " + a) + ". Point : " + M("\\frac{" + a + " \\cdot " + par(x0) + " + b}{" + x0 + " - " + par(p) + "} = " + y0) + ", " + M(a * x0 + " + b = " + y0 * (x0 - p)) + ", " + M("b = " + b) + ".",
{ ctx: "construire-ab", guide: [GR(M("a") + " (asymptote horizontale) ?", a, M(a) + "."), GR(M("b") + " ?", b, M(b) + ".")], traps: [TP([a, y0 - a * x0], "Le dénominateur vaut " + (x0 - p) + " au point donné : multiplie par lui."), TP([p, b], "L'asymptote verticale x = " + fT(p) + " vient du dénominateur ; a vient de l'asymptote horizontale.")] }); } return null; };

const trouPoint = () => { for (let t = 0; t < 30; t++) { const a = nz(-4, 4), c = nz(-5, 5), b = nz(-5, 5); if (c === a || b === a || b === c) continue; const y = (a - b) / (a - c);
return QP("La courbe de " + M("f(x) = \\frac{" + P2([1, -(a + b), a * b]) + "}{" + P2([1, -(a + c), a * c]) + "}") + " a une asymptote verticale et un « trou » (point manquant). Donne les coordonnées du trou. Réponds « x ; y ».", [a, y],
M(P2([1, -(a + b), a * b]) + " = (" + xm(a) + ")(" + xm(b) + ")") + " et " + M(P2([1, -(a + c), a * c]) + " = (" + xm(a) + ")(" + xm(c) + ")") + " : pour " + M("x \\neq " + a) + ", " + M("f(x) = \\frac{" + xm(b) + "}{" + xm(c) + "}") + ". En " + M("x = " + c) + ", asymptote verticale ; en " + M("x = " + a) + ", un trou à la hauteur " + M("\\frac{" + (a - b) + "}{" + (a - c) + "} = " + fT(y)) + ".",
{ ctx: "trou-point", guide: [GR("Abscisse du trou (facteur commun) ?", a, M(a) + "."), GR("Hauteur du trou ?", y, M(fT(y)) + ".")], traps: [TP([c, y], "En x = " + fT(c) + ", c'est l'asymptote verticale (le facteur ne se simplifie pas)."), TP([a, 0], "Simplifie d'abord, puis remplace x par " + fT(a) + ".")] }); } return null; };
add("asymptotes", 1, [old("asymptotes", 1, ["verticale"]), old("asymptotes", 1, ["horizontale"]), old("asymptotes", 1, ["lecture-verticale", "lecture-horizontale"]), ahForme]);
add("asymptotes", 2, [old("asymptotes", 2, ["deux-verticales"]), old("asymptotes", 2, ["trou"]), old("asymptotes", 2, ["centre"]), ahTrinomes, positionAH]);
add("asymptotes", 3, [old("asymptotes", 3, ["croise"]), old("asymptotes", 3, ["oblique"]), old("asymptotes", 3, ["une-seule-verticale"]), construire, trouPoint]);
T14.asymptotes = [["Asymptote verticale (valeurs interdites, trou)", ["verticale", "deux-verticales", "trou", "trou-point", "une-seule-verticale"]], ["Asymptote horizontale ou oblique", ["horizontale", "ah-forme-k", "ah-trinomes", "centre", "oblique"]],
["Lecture graphique et position relative", ["lecture-verticale", "lecture-horizontale", "position-ah", "croise"]], ["Construire une fonction à partir de ses asymptotes", ["construire-ab"]]];
C14L.asymptotes = ["Asymptotes verticale et horizontale d'une fonction simple", "Plusieurs asymptotes, trou, centre, position relative", "Intersection avec l'asymptote, paramètre, trou, construire une fonction"];



const ouiNon = () => { const x0 = nz(-3, 3), m = nz(-3, 3), p = pk([1, -1]), yes = R.rand() < 0.5, q = nz(-4, 4), c = p * x0 * x0 + q, d = yes ? c - m * x0 : c - m * x0 + nz(-3, 3);
const f = cases([[P2([p, 0, q]), "x < " + x0], [P2([m, d]), "x \\ge " + x0]]);
return choose("La fonction " + M(f) + " est-elle continue en " + M("x = " + x0) + " ?", [["oui", yes, "Compare la limite à gauche et f(" + x0 + ")."], ["non", !yes, "Compare la limite à gauche et f(" + x0 + ")."]],
"Limite à gauche : " + M(P2([p, 0, q]) + " \\to " + c) + " ; " + M("f(" + x0 + ") = " + m + " \\cdot " + par(x0) + sg(d) + " = " + (m * x0 + d)) + (yes ? " : égales, f est continue en " + M(x0) + "." : " : différentes, f n'est pas continue en " + M(x0) + "."),
{ ctx: "continue-oui-non", guide: [GR("Limite à gauche en " + M(x0) + " ?", c, M(c) + "."), GR(M("f(" + x0 + ")") + " ?", m * x0 + d, M(m * x0 + d) + ".")] }); };

const discont = () => { for (let t = 0; t < 30; t++) { const x1 = ri(-3, 0), x2 = ri(1, 4), m = nz(-3, 3), b = ri(-4, 4), q = nz(-3, 3), s = pk([1, 2]);
const at1 = R.rand() < 0.5, c1 = x1 * x1 + q, d1 = m * x1 + b, l2 = m * x2 + b, e2 = at1 ? l2 - s * x2 : l2 - s * x2 + nz(-3, 3);
const q2 = at1 ? q + nz(-3, 3) : q; const cc1 = x1 * x1 + q2; if ((cc1 === d1) === at1) continue;
const f = cases([[P2([1, 0, q2]), "x < " + x1], [P2([m, b]), x1 + " \\le x \\le " + x2], [P2([s, e2]), "x > " + x2]]); const x = at1 ? x1 : x2;
return QN("En quelle abscisse la fonction " + M(f) + " n'est-elle pas continue ?", x,
"En " + M(x1) + " : à gauche " + M(cc1) + ", " + M("f(" + x1 + ") = " + d1) + (at1 ? " (différents)" : " (égaux)") + ". En " + M(x2) + " : " + M("f(" + x2 + ") = " + l2) + ", à droite " + M(s * x2 + e2) + (at1 ? " (égaux)" : " (différents)") + ". Discontinuité en " + M(x) + ".",
{ ctx: "discontinuite", guide: [GR("Limite à gauche en " + M(x1) + " ?", cc1, M(cc1) + "."), GR(M("f(" + x1 + ")") + " ?", d1, M(d1) + "."), GR("Limite à droite en " + M(x2) + " ?", s * x2 + e2, M(s * x2 + e2) + ".")], traps: [TR(at1 ? x2 : x1, "Compare de part et d'autre de chaque raccord.")] }); } return null; };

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
traps: [TR(k / 3 + c / 64, "(1/x)' = −1/x² : signe moins."), TR((2 * k) / 3 - c / 64, "8^(−1/3) = 1/2.")] }); };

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
add("tangente", 1, [o("tangente", 1, ["ordonnee-origine"]), o("tangente", 1, ["parabole"]), o("tangente", 1, ["donnees"]), o("tangente", 2, ["approx-racine"])]);
add("tangente", 2, [o("tangente", 2, ["hyperbole"]), o("tangente", 2, ["cubique"]), o("tangente", 2, ["approx-racine"]), o("tangente", 3, ["point-pente"])]);
add("tangente", 3, [o("tangente", 3, ["point-pente"]), o("tangente", 3, ["tangentes-origine"]), o("tangente", 3, ["newton"]), o("tangente", 2, ["cubique"])]);
T14.tangente = [["Équation de la tangente", ["parabole", "donnees", "cubique", "hyperbole"]], ["Utiliser la tangente (ordonnée à l'origine, point de pente donnée)", ["ordonnee-origine", "point-pente"]], ["Approximation affine, méthode de Newton", ["approx-racine", "newton"]], ["Tangentes issues d'un point", ["tangentes-origine"]]];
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

const tanHoriz = () => { for (let t = 0; t < 40; t++) { const p = ri(-4, 3), q = p + pk([2, 4, 6]), a = pk([1, -1, 2]), d = ri(-6, 6);
const cs = [a, -1.5 * a * (p + q), 3 * a * p * q, d]; if (!cs.every((c) => Number.isInteger(c)) || !cs[1] || !cs[2]) continue;
return QSet("En quelles abscisses la courbe de " + M("f(x) = " + P2(cs)) + " a-t-elle une tangente horizontale ? (séparées par « ; »)", [p, q],
M("f'(x) = " + P2([3 * a, 2 * cs[1], cs[2]]) + " = " + (3 * a === 1 ? "" : 3 * a === -1 ? "-" : 3 * a) + "(" + xm(p) + ")(" + xm(q) + ")") + " : " + M("f'(x) = 0") + " pour " + M("x = " + p) + " ou " + M("x = " + q) + " (Rolle : entre deux points de même hauteur, il y a une tangente horizontale).",
{ ctx: "tangente-horizontale-delta", guide: [GX("Dérivée " + M("f'(x)") + " ?", P2([3 * a, 2 * cs[1], cs[2]]).replace(/[{}]/g, ""), M(P2([3 * a, 2 * cs[1], cs[2]])) + "."), GSet("Zéros de " + M("f'") + " ?", [p, q], M(p + " \\,;\\, " + q) + ".")],
traps: [TSt([-p, -q], "Attention aux signes des zéros de f'."), TSt([p], "f' est de degré 2 : cherche ses deux zéros.")] }); } return null; };
add("derivth", 1, [old("derivth", 1, ["valeur-absolue-carre"]), old("derivth", 1, ["valeur-absolue-affine"]), old("derivth", 1, ["demi-tangentes"]), old("derivth", 1, ["rolle"]), vraiFaux]);
add("derivth", 2, [old("derivth", 2, ["lagrange-cube"]), old("derivth", 2, ["raccord-derivable"]), old("derivth", 2, ["lagrange-inverse"]), old("derivth", 2, ["lagrange-racine"]), tanHoriz, vraiFaux]);
add("derivth", 3, [old("derivth", 3, ["rolle-cubique"]), old("derivth", 3, ["radar-taf"]), old("derivth", 3, ["majoration"]), old("derivth", 3, ["angle-demi-tangentes"])]);
T14.derivth = [["Dérivabilité (valeur absolue, demi-tangentes, raccord)", ["valeur-absolue-carre", "valeur-absolue-affine", "demi-tangentes", "raccord-derivable", "angle-demi-tangentes"]],
["Théorème de Rolle (tangente horizontale)", ["rolle", "rolle-cubique", "tangente-horizontale-delta"]], ["Théorème des accroissements finis (Lagrange)", ["lagrange-cube", "lagrange-inverse", "lagrange-racine", "radar-taf", "majoration"]],
["Énoncés : vrai ou faux justifié", ["vrai-faux-derivabilite"]]];
C14L.derivth = ["Point non dérivable, demi-tangentes, Rolle, vrai ou faux", "Accroissements finis, raccord dérivable, tangentes horizontales", "Rolle pour une cubique, radar, majoration, angle des demi-tangentes"];


const fact = (n) => (n <= 1 ? 1 : n * fact(n - 1));
const Ar = (n, k) => fact(n) / fact(n - k), Cb = (n, k) => Ar(n, k) / fact(k);
const nbT = (v) => (typeof nb === "function" ? nb(v) : String(v));

const factQuot = () => { const n = ri(7, 30), k = pk([2, 3]); const v = Ar(n, k);
return QN("Calcule " + M("\\frac{" + n + "!}{" + (n - k) + "!}") + ".", v, M("\\frac{" + n + "!}{" + (n - k) + "!} = " + Array.from({ length: k }, (_, i) => n - i).join(" \\cdot ") + " = " + nbT(v)) + " (les facteurs de " + M((n - k) + "!") + " se simplifient).",
{ ctx: "factorielle-quotient", guide: [GR("Combien de facteurs restent après simplification ?", k, M(k) + " : de " + M(n) + " à " + M(n - k + 1) + ".")], traps: [TR(n / (n - k), "On ne simplifie pas n!/(n − k)! en n/(n − k)."), TR(fact(k), "C'est " + k + "! ; ici il reste " + Array.from({ length: k }, (_, i) => n - i).join(" · ") + ".")] }); };

const machines = () => { const n = ri(8, 14), k = pk([3, 4]), C = pk([["amis s'installent chacun devant une machine à sous différente d'une rangée de", "machines"], ["amis choisissent chacun un vélo différent dans une station de", "vélos"], ["randonneurs prennent chacun un lit différent d'un dortoir de", "lits"]]), v = Ar(n, k);
return QN(k + " " + C[0] + " " + n + " " + C[1] + ". De combien de façons peuvent-ils le faire ?", v,
"Les personnes sont distinctes (l'ordre compte), deux personnes n'ont pas la même place : " + M("A_{" + n + "}^{" + k + "} = " + Array.from({ length: k }, (_, i) => n - i).join(" \\cdot ") + " = " + nbT(v)) + ".",
{ ctx: "machines", guide: [GR("Nombre de choix pour le premier ?", n, M(n) + "."), GR("Nombre total ?", v, M(nbT(v)) + ".")], traps: [TR(Cb(n, k), "C'est le nombre de groupes de " + n + " " + C[1] + " ; ici chacun a SA place : l'ordre compte."), TR(n ** k, "Deux personnes ne prennent pas la même place.")] }); };

const anaRep = () => { const W = pk([["ANANAS", { A: 3, N: 2, S: 1 }], ["BANANE", { A: 2, N: 2, B: 1, E: 1 }], ["ARRÊTER", { R: 3, E: 1, "Ê": 1, A: 1, T: 1 }], ["PAPAYE", { P: 2, A: 2, Y: 1, E: 1 }], ["COCOTTE", { C: 2, O: 2, T: 2, E: 1 }], ["ASSASSIN", { A: 2, S: 4, I: 1, N: 1 }]]), n = W[0].length, reps = Object.values(W[1]).filter((x) => x > 1), v = fact(n) / reps.reduce((a, x) => a * fact(x), 1);
return QN("Combien de « mots » différents (anagrammes, avec ou sans signification) peut-on écrire avec toutes les lettres du mot " + W[0] + " ?", v,
W[0] + " a " + n + " lettres, dont " + Object.entries(W[1]).filter(([, x]) => x > 1).map(([l, x]) => x + " « " + l + " »").join(", ") + " : " + M("\\frac{" + n + "!}{" + reps.map((x) => x + "!").join(" \\cdot ") + "} = " + nbT(v)) + ".",
{ ctx: "anagramme-repetition", guide: [GR("Nombre de lettres ?", n, M(n) + "."), GR("Nombre d'anagrammes ?", v, M(nbT(v)) + ".")], traps: [TR(fact(n), "Les lettres répétées sont indiscernables : divise par les factorielles des répétitions."), TR(fact(n) / reps.reduce((a, x) => a * x, 1), "On divise par la FACTORIELLE du nombre de répétitions.")] }); };

const incompatibles = () => { const a = pk([0.15, 0.2, 0.25, 0.3, 0.35]), b = pk([0.1, 0.2, 0.3, 0.4]), inc = true, ab = inc ? 0 : pk([0.05, 0.1]); const v = r6(a + b - ab);
const C = pk([["Dans un lycée, on choisit un élève au hasard.", "il fait du football", "il fait de la natation"], ["On tire une carte d'un jeu.", "c'est un as", "c'est un roi"], ["On interroge un client au hasard.", "il paie par carte", "il paie en espèces"]]);
return QN(C[0] + " " + M("A") + " : « " + C[1] + " », " + M("P(A) = " + nbT(a)) + " ; " + M("B") + " : « " + C[2] + " », " + M("P(B) = " + nbT(b)) + (inc ? ". Les événements " + M("A") + " et " + M("B") + " sont incompatibles." : " ; " + M("P(A \\cap B) = " + nbT(ab)) + ".") + " Calcule " + M("P(A \\cup B)") + ".", v,
M("P(A \\cup B) = P(A) + P(B) - P(A \\cap B) = " + nbT(a) + " + " + nbT(b) + " - " + nbT(ab) + " = " + nbT(v)) + (inc ? " (incompatibles : " + M("P(A \\cap B) = 0") + ")." : "."),
{ ctx: inc ? "incompatibles" : "reunion-donnee", guide: [GR(M("P(A \\cap B)") + " ?", ab, M(nbT(ab)) + (inc ? " (incompatibles)." : ".")), GR(M("P(A \\cup B)") + " ?", v, M(nbT(v)) + ".")], traps: [inc ? TR(r6(a * b), "Incompatibles : ils ne peuvent pas se produire ensemble, P(A ∩ B) = 0.") : TR(r6(a + b), "Enlève P(A ∩ B), comptée deux fois."), TR(r6(1 - v), "C'est la probabilité de l'événement contraire.")] }); };

const defectueuses = () => { const n = ri(8, 12), k = pk([2, 3]), v = 1 / Cb(n, k);
return QN("Une rangée de " + n + " machines à café compte " + k + " machines en panne. " + k + " collègues choisissent chacun une machine différente, au hasard. Quelle est la probabilité qu'ils tombent tous sur les machines en panne ? (fraction)", v,
"Cas possibles : " + M("A_{" + n + "}^{" + k + "} = " + Ar(n, k)) + " ; cas favorables : les " + k + " machines en panne, dans n'importe quel ordre : " + M(k + "! = " + fact(k)) + ". " + M("P = \\frac{" + fact(k) + "}{" + Ar(n, k) + "} = " + fT(v)) + ".",
{ ctx: "machines-panne", guide: [GR("Nombre de cas possibles ?", Ar(n, k), M(Ar(n, k)) + "."), GR("Nombre de cas favorables ?", fact(k), M(fact(k)) + "."), GR("Probabilité ?", v, M(fT(v)) + ".")], traps: [TR(1 / Ar(n, k), "Les " + k + " collègues peuvent se répartir entre les machines en panne de " + fact(k) + " façons."), TR(k / n, "C'est la probabilité pour UN collègue.")] }); };

const deuxEtapes = () => { const C = pk([["Il pleut demain avec la probabilité", "S'il pleut, Léa prend le bus avec la probabilité", "s'il ne pleut pas, avec la probabilité", "Léa prend le bus"], ["Un élève a révisé avec la probabilité", "S'il a révisé, il réussit le test avec la probabilité", "sinon, avec la probabilité", "il réussit le test"], ["Une machine est réglée avec la probabilité", "Si elle est réglée, une pièce est conforme avec la probabilité", "sinon, avec la probabilité", "une pièce tirée au hasard est conforme"]]);
const p = pk([0.2, 0.3, 0.4, 0.6, 0.7]), a = pk([0.6, 0.7, 0.8, 0.9]), b = pk([0.1, 0.2, 0.3, 0.4]), v = r6(p * a + (1 - p) * b);
return QN(C[0] + " " + M(nbT(p)) + ". " + C[1] + " " + M(nbT(a)) + " ; " + C[2] + " " + M(nbT(b)) + ". Quelle est la probabilité que " + C[3] + " ?", v,
"Deux branches de l'arbre mènent à l'événement : " + M(nbT(p) + " \\cdot " + nbT(a) + " + " + nbT(r6(1 - p)) + " \\cdot " + nbT(b) + " = " + nbT(r6(p * a)) + " + " + nbT(r6((1 - p) * b)) + " = " + nbT(v)) + ".",
{ ctx: "arbre-deux-branches", guide: [GR("Probabilité de la première branche ?", p * a, M(nbT(r6(p * a))) + "."), GR("Probabilité de la seconde branche ?", (1 - p) * b, M(nbT(r6((1 - p) * b))) + "."), GR("Probabilité cherchée ?", v, M(nbT(v)) + ".")],
traps: [TR(r6(p * a), "Il y a deux branches : ajoute la seconde."), TR(r6(a + b), "Multiplie le long de chaque branche avant d'additionner."), TR(r6((a + b) / 2), "Les deux branches n'ont pas le même poids.")] }); };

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
add("probaxiomes", 1, [old("probaxiomes", 1, ["simultane-mixte", "simultane-deux"]), old("probaxiomes", 1, ["tous-differents-lettres", "tous-differents-chiffres", "tous-differents-anniversaires"]), old("probaxiomes", 1, ["au-moins-un-six", "au-moins-un-as"]), incompatibles]);
add("probaxiomes", 2, [old("probaxiomes", 2, ["sondage-lecture", "sondage-animaux", "sondage-loisirs"]), old("probaxiomes", 2, ["jass"]), old("probaxiomes", 2, ["intersection", "reunion"]), defectueuses, old("probaxiomes", 3, ["de-truque-pair", "de-truque-six", "de-truque-petit"])]);
add("probaxiomes", 3, [old("probaxiomes", 3, ["a-seulement"]), old("probaxiomes", 3, ["deux-des-produit", "deux-des-six", "deux-des-somme", "deux-des-ecart"]), old("probaxiomes", 3, ["de-truque-pair", "de-truque-six", "de-truque-petit"])]);
T14.probaxiomes = [["Équiprobabilité : dénombrer les cas", ["simultane-mixte", "simultane-deux", "tous-differents-lettres", "tous-differents-chiffres", "tous-differents-anniversaires", "jass", "machines-panne", "deux-des-produit", "deux-des-six", "deux-des-somme", "deux-des-ecart"]],
["Événement contraire (« au moins un »)", ["au-moins-un-six", "au-moins-un-as"]], ["Réunion, intersection, incompatibles", ["incompatibles", "reunion", "intersection", "sondage-lecture", "sondage-animaux", "sondage-loisirs", "a-seulement"]], ["Axiomes : dé truqué", ["de-truque-pair", "de-truque-six", "de-truque-petit"]]];
C14L.probaxiomes = ["Tirage simultané, tous différents, au moins un, incompatibles", "Réunion et intersection, carte de jass, machines en panne, dé truqué", "A seulement, deux dés, dé truqué"];
add("probarbre", 1, [old("probarbre", 1, ["exactement-une"]), old("probarbre", 1, ["serie-parallele-alarme", "serie-parallele-circuit", "serie-parallele-reseau"]), old("probarbre", 1, ["premier-succes-de", "premier-succes-archere", "premier-succes-basket"]), deuxEtapes]);
add("probarbre", 2, [old("probarbre", 2, ["urne-sans-remise"]), old("probarbre", 2, ["urne-deux-couleurs"]), old("probarbre", 2, ["au-moins-un-archer", "au-moins-un-feux-rouges", "au-moins-un-graines"]), dixAuMoins]);
add("probarbre", 3, [old("probarbre", 3, ["deux-urnes-de", "deux-urnes-piece"]), old("probarbre", 3, ["second-tirage"]), old("probarbre", 3, ["trois-meme-couleur"]), dixAuMoins]);
T14.probarbre = [["Tirages sans remise", ["exactement-une", "urne-sans-remise", "second-tirage", "trois-meme-couleur"]], ["Produit le long d'une branche (indépendance)", ["premier-succes-de", "premier-succes-archere", "premier-succes-basket", "urne-deux-couleurs"]],
["Plusieurs branches (deux étapes, deux urnes)", ["arbre-deux-branches", "deux-urnes-de", "deux-urnes-piece"]], ["Contraire et montages (« au moins un », série-parallèle)", ["serie-parallele-alarme", "serie-parallele-circuit", "serie-parallele-reseau", "au-moins-un-archer", "au-moins-un-feux-rouges", "au-moins-un-graines", "somme-au-moins"]]];
C14L.probarbre = ["Exactement une, série-parallèle, premier succès, deux branches", "Sans remise, avec remise, au moins un, somme de deux dés répétée", "Deux urnes, second tirage, trois de même couleur, au moins une fois"];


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
return choose("Quelle est la position relative des droites " + dr(A, u, "d") + " et " + dr(B, v, "g") + " ?", [["parallèles (distinctes)", real === 0, "Les vecteurs directeurs sont-ils colinéaires ?"], ["sécantes", real === 1, "Cherche un point commun (système en t et s)."], ["gauches (ni parallèles ni sécantes)", real === 2, "Vecteurs directeurs non colinéaires : cherche un point commun."]],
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
add("sphere", 1, [old("sphere", 1, ["plan-normal"]), old("sphere", 1, ["sphere-centre"]), old("sphere", 1, ["rayon-point"]), old("sphere", 2, ["plan-tangent"])]);
add("sphere", 2, [old("sphere", 2, ["plan-mediateur"]), old("sphere", 2, ["sphere-developpee"]), old("sphere", 2, ["plan-tangent"]), old("sphere", 3, ["cercle-section"])]);
add("sphere", 3, [old("sphere", 3, ["cercle-section"]), old("sphere", 3, ["sphere-tangente"]), old("sphere", 3, ["droite-sphere"]), old("sphere", 2, ["sphere-developpee"])]);
T14.sphere = [["Plan normal, plan médiateur", ["plan-normal", "plan-mediateur"]], ["Équation d'une sphère (centre, rayon)", ["sphere-centre", "rayon-point", "sphere-developpee"]], ["Plan tangent, sphère tangente", ["plan-tangent", "sphere-tangente"]], ["Intersections (cercle de section, droite et sphère)", ["cercle-section", "droite-sphere"]]];
C14L.sphere = ["Plan normal, sphère (centre, rayon), plan tangent", "Plan médiateur, équation développée, plan tangent, section", "Cercle de section, sphère tangente, droite et sphère"];
add("pvect", 1, [old("pvect", 1, ["produit-vectoriel"]), old("pvect", 1, ["aire-parallelogramme"]), old("pvect", 1, ["produit-mixte"]), old("pvect", 2, ["aire-triangle"])]);
add("pvect", 2, [old("pvect", 2, ["aire-triangle"]), old("pvect", 2, ["volume-parallelepipede", "volume-tetraedre"]), old("pvect", 2, ["plan-normal"]), old("pvect", 3, ["distance-point-droite"])]);
add("pvect", 3, [old("pvect", 3, ["distance-point-droite"]), old("pvect", 3, ["droites-gauches"]), old("pvect", 3, ["coplanaires-m"]), old("pvect", 2, ["volume-parallelepipede", "volume-tetraedre"])]);
T14.pvect = [["Produit vectoriel, vecteur normal", ["produit-vectoriel", "plan-normal"]], ["Aires et volumes", ["aire-parallelogramme", "aire-triangle", "volume-parallelepipede", "volume-tetraedre"]], ["Produit mixte, coplanarité", ["produit-mixte", "coplanaires-m"]], ["Distances (point-droite, droites gauches)", ["distance-point-droite", "droites-gauches"]]];
C14L.pvect = ["Produit vectoriel, aire, produit mixte", "Aire d'un triangle, volume, vecteur normal, distance", "Distance point-droite, droites gauches, coplanarité, volume"];


globalThis.NO14 = (id, lv) => (L14[id] && L14[id][lv] ? L14[id][lv]() : null);
globalThis.PRET14 = (globalThis.PRET14 || []).concat(Object.keys(L14));
for (const id of Object.keys(L14)) for (const lv of [1, 2, 3]) { const f = () => NO14(id, lv); f.co = [14]; f.only = true; VARX[id] = VARX[id] || {}; VARX[id][lv] = (VARX[id][lv] || []).concat([f]); }

const getter = (O, id, v14) => { if (!O) return; const d0 = Object.getOwnPropertyDescriptor(O, id), prev = () => (d0 ? (d0.get ? d0.get.call(O) : d0.value) : undefined);
Object.defineProperty(O, id, { configurable: true, enumerable: true, get: () => (prof14() ? v14 : prev()), set: (v) => Object.defineProperty(O, id, { value: v, writable: true, configurable: true, enumerable: true }) }); };
for (const id of Object.keys(T14)) { if (typeof TECH !== "undefined") getter(TECH, id, T14[id]); if (typeof COMPS !== "undefined" && C14L[id]) getter(COMPS, id, C14L[id]); }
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
const pT = (cs) => { const d = cs.length - 1; let s = ""; cs.forEach((c, i) => { const e = d - i; if (!c) return; const a = Math.abs(c), co = a === 1 && e ? "" : String(a); s += (s ? (c < 0 ? " - " : " + ") : c < 0 ? "-" : "") + co + (e ? "x" + (e > 1 ? "^" + e : "") : ""); }); return s || "0"; };
const OPT = { "<": "<", "<=": "\\le", ">": ">", ">=": "\\ge" };

const ineqDegre3 = () => { for (let t = 0; t < 60; t++) { const r1 = nz(-3, 3), r2 = nz(-4, 4), r3 = nz(-7, 7) / 2; if (Number.isInteger(r3) || r1 === r2) continue;
const s1 = r1 + r2 + r3, s2 = r1 * r2 + r1 * r3 + r2 * r3, s3 = r1 * r2 * r3, cs = [2, -2 * s1, 2 * s2, -2 * s3].map(r9); if (cs.some((c) => !Number.isInteger(c)) || !cs[1] || !cs[3]) continue;
const op = pk(Object.keys(OPT)), f = (x) => 2 * (x - r1) * (x - r2) * (x - r3), ivs = signSet(f, [r1, r2, r3], [], op), fx = (r) => (r > 0 ? "x - " + rT(r) : "x + " + rT(-r));
return { q: "Résous " + M(pT(cs) + " " + OPT[op] + " 0") + " (sans calculatrice : une racine est un entier entre −3 et 3).", spec: solsetSpec(ivs), canon: SolSet.show(ivs, false), ctx: "racine-evidente",
sol: M("P(" + r1 + ") = 0") + " : on divise par " + M("(" + fx(r1) + ")") + " (Horner), puis le trinôme : " + M("P(x) = 2(" + fx(r1) + ")(" + fx(r2) + ")(" + fx(r3) + ")") + ". Tableau des signes : " + M("S = " + SolSet.show(ivs)) + ".",
guide: [GS("Racine entière (essaie les diviseurs du terme constant) ?", r1, M("P(" + r1 + ") = 0") + "."), { ask: "Les trois racines ?", spec: { kind: "set", values: [r1, r2, r3] }, sol: M(r1) + ", " + M(rT(r2)) + " et " + M(rT(r3)) + "." }, { ask: "Ensemble des solutions ?", spec: solsetSpec(ivs), sol: M("S = " + SolSet.show(ivs)) + "." }],
traps: [{ spec: solsetSpec(signSet((x) => -f(x), [r1, r2, r3], [], op)), m: "Coefficient dominant positif : le signe est celui de " + M("x^3") + " à droite de la plus grande racine." }] }; } return null; };

const conjZero = () => { const a = pk([1, 2, 3]), k = ri(1, 5), plus = R.rand() < 0.5, v = k / (2 * a), sq = "\\sqrt{" + a * a + (plus ? " + " : " - ") + (k === 1 ? "" : k) + "x^2}";
return Qv("Calcule " + M("\\lim_{x \\to 0} \\frac{" + (plus ? sq + " - " + a : a + " - " + sq) + "}{x^2}") + " (valeur exacte).", v,
"Forme " + M("\\frac{0}{0}") + " : on multiplie par la conjuguée " + M(sq + " + " + a) + ". Numérateur " + M((k === 1 ? "" : k) + "x^2") + ", donc " + M("\\frac{" + k + "}{" + sq + " + " + a + "} \\to \\frac{" + k + "}{" + 2 * a + "} = " + rT(v)) + ".",
{ ctx: "conjuguee", guide: [GS("Après multiplication par la conjuguée, le numérateur vaut " + M("c \\cdot x^2") + " : que vaut " + M("c") + " ?", k, M("(" + a * a + (plus ? " + " : " - ") + k + "x^2) - " + a * a) + (plus ? "" : " au signe près") + " : " + M(k) + "."), GS("Limite en 0 du dénominateur restant " + M(sq + " + " + a) + " ?", 2 * a, M(2 * a) + "."), GS("Limite ?", v, M(rT(v)) + ".")],
traps: [TR(k / a, "La conjuguée donne " + M(sq + " + " + a) + ", qui tend vers " + M(2 * a) + ", pas " + M(a) + "."), TR(-v, "Vérifie le signe : " + (plus ? M(sq + " - " + a) + " est positif près de 0." : M(a + " - " + sq) + " est positif près de 0.")), TR(0, "Ce n'est pas 0 : la forme 0/0 se lève avec la conjuguée.")] }); };

const conjInfini = () => { const a = pk([1, 2, 3]), b = nz(-9, 9), c = R.rand() < 0.5 ? ri(1, 9) : nz(-9, 9), inv = R.rand() < 0.5, v = (inv ? -b : b) / (2 * a); if (b * b === 4 * a * a * c) return null;
const sqx = "\\sqrt{" + (a * a === 1 ? "" : a * a) + "x^2 " + (b > 0 ? "+ " : "- ") + (Math.abs(b) === 1 ? "" : Math.abs(b)) + "x" + sg(c) + "}", ax = (a === 1 ? "" : a) + "x";
return Qv("Calcule " + M("\\lim_{x \\to +\\infty} \\left(" + (inv ? ax + " - " + sqx : sqx + " - " + ax) + "\\right)") + " (valeur exacte).", v,
"Forme " + M("\\infty - \\infty") + " : conjuguée. " + M("\\frac{" + (inv ? "-" : "") + "(" + (Math.abs(b) === 1 ? (b < 0 ? "-" : "") : b) + "x" + sg(c) + ")}{" + sqx + " + " + ax + "}") + " ; on divise par " + M("x") + " : " + M("\\frac{" + (inv ? -b : b) + "}{" + a + " + " + a + "} = " + rT(v)) + ".",
{ ctx: "conjuguee-infini", guide: [GS("Après la conjuguée, le numérateur est " + M("bx + c") + " (au signe près) : que vaut le coefficient de " + M("x") + " du numérateur ?", inv ? -b : b, M(inv ? -b : b) + "."), GS("Le dénominateur divisé par " + M("x") + " tend vers ?", 2 * a, M(a + " + " + a + " = " + 2 * a) + "."), GS("Limite ?", v, M(rT(v)) + ".")],
traps: [TR(0, M("\\infty - \\infty") + " n'est pas 0 : multiplie par la conjuguée."), TR((inv ? -b : b) / a, "Le dénominateur " + M(sqx + " + " + ax) + " se comporte comme " + M(2 * a + "x") + "."), TR(-v, "Vérifie le signe du numérateur.")] }); };

const prodComp = () => { for (let t = 0; t < 40; t++) { const a = ri(1, 4), b = pk([1, 2, 3]), c = nz(-2, 2), n = pk([2, 3, 4]), w = b + c; if (w < 1 || w > 3 || (w === 3 && n === 4)) continue;
const v = 2 * w ** n + (1 + a) * n * w ** (n - 1) * 2 * b, f = "(x^2 + " + a + ")(" + (b === 1 ? "" : b) + "x^2" + sg(c) + ")^" + n;
return Qv("Pour " + M("f(x) = " + f) + ", calcule " + M("f'(1)") + ".", v,
M("f'(x) = 2x(" + (b === 1 ? "" : b) + "x^2" + sg(c) + ")^" + n + " + (x^2 + " + a + ") \\cdot " + n + "(" + (b === 1 ? "" : b) + "x^2" + sg(c) + ")^{" + (n - 1) + "} \\cdot " + 2 * b + "x") + " ; " + M("f'(1) = 2 \\cdot " + w + "^" + n + " + " + (1 + a) + " \\cdot " + n + " \\cdot " + w + "^{" + (n - 1) + "} \\cdot " + 2 * b + " = " + v) + ".",
{ ctx: "produit-composee", guide: [GS("Dérivée du premier facteur en 1, multipliée par le second en 1 : " + M("2 \\cdot " + w + "^" + n) + " = ?", 2 * w ** n, M(2 * w ** n) + "."), GS("Premier facteur en 1, multiplié par la dérivée du second en 1 (n'oublie pas la dérivée intérieure " + M(2 * b + "x") + ") ?", (1 + a) * n * w ** (n - 1) * 2 * b, M((1 + a) + " \\cdot " + n + " \\cdot " + w + "^{" + (n - 1) + "} \\cdot " + 2 * b + " = " + (1 + a) * n * w ** (n - 1) * 2 * b) + "."), GS(M("f'(1)") + " ?", v, M(v) + ".")],
traps: [TR(2 * w ** n + (1 + a) * n * w ** (n - 1), "Composée : multiplie aussi par la dérivée intérieure " + M(2 * b + "x") + "."), TR(2 * n * w ** (n - 1) * 2 * b, "La dérivée d'un produit n'est pas le produit des dérivées : " + M("(uv)' = u'v + uv'") + ".")] }); } return null; };

const raccord = () => { const k = nz(-4, 4), x0 = pk([1, 2]), kf = (c, d) => (c < 0 ? "-" : "") + "\\frac{" + Math.abs(c) + "}{" + d + "}", a = -k / (2 * x0 ** 3), b = (3 * k) / (2 * x0), kx = k === 1 ? "" : k === -1 ? "-" : k;
return QPv("On pose " + M("f(x) = ax^2 + b") + " si " + M("x \\le " + x0) + " et " + M("f(x) = " + kf(k, "x")) + " si " + M("x \\gt " + x0) + ". Trouve " + M("a") + " et " + M("b") + " pour que " + M("f") + " soit dérivable en " + M(x0) + " (réponds « a ; b »).", [a, b],
"Dérivabilité (pentes égales) : " + M("2a \\cdot " + x0 + " = " + kf(-k, x0 * x0)) + ", " + M("a = " + rT(a)) + ". Continuité : " + M("a \\cdot " + x0 * x0 + " + b = " + kf(k, x0)) + ", " + M("b = " + rT(b)) + ".",
{ ctx: "raccord-derivable", guide: [GS("Pente à droite en " + M(x0) + " (dérivée de " + M(kf(k, "x")) + ") ?", -k / x0 ** 2, M(rT(-k / x0 ** 2)) + "."), GS(M("a") + " (pente à gauche " + M("2a \\cdot " + x0) + ") ?", a, M(rT(a)) + "."), GS(M("b") + " (continuité) ?", b, M(rT(b)) + ".")],
traps: [TP([-a, k / x0 - (-a) * x0 * x0], "La dérivée de " + M(kf(k, "x")) + " est " + M(kf(-k, "x^2")) + " : attention au signe."), TP([a, k / x0], "Continuité : " + M("a \\cdot " + x0 * x0 + " + b = " + kf(k, x0)) + ", il faut retrancher " + M("a \\cdot " + x0 * x0) + ".")] }); void kx; };

const machines = () => { for (let t = 0; t < 40; t++) { const n = pk([8, 10, 12]), d = pk([2, 3]), k = pk([2, 3]), v = 1 - Cn(n - d, k) / Cn(n, k);
return Qv("Une salle compte " + M(n) + " machines à café, dont " + M(d) + " sont défectueuses. " + M(k) + " amis choisissent chacun une machine différente, au hasard. Probabilité qu'au moins un ami tombe sur une machine défectueuse (valeur exacte) ?", v,
"Contraire : aucun sur une défectueuse, " + M("\\frac{C(" + (n - d) + " ; " + k + ")}{C(" + n + " ; " + k + ")} = \\frac{" + Cn(n - d, k) + "}{" + Cn(n, k) + "}") + ". " + M("P = 1 - \\frac{" + Cn(n - d, k) + "}{" + Cn(n, k) + "} = " + rT(v)) + ".",
{ ctx: "au-moins-un-as", guide: [GS("Nombre de façons de choisir les " + M(k) + " machines (" + M("C(" + n + " ; " + k + ")") + ") ?", Cn(n, k), M(Cn(n, k)) + "."), GS("Dont aucune défectueuse (" + M("C(" + (n - d) + " ; " + k + ")") + ") ?", Cn(n - d, k), M(Cn(n - d, k)) + "."), GS("Probabilité cherchée ?", v, M(rT(v)) + ".")],
traps: [TR(1 - ((n - d) / n) ** k, "Les amis prennent des machines DIFFÉRENTES : tirage sans remise, pas " + M("(\\frac{" + (n - d) + "}{" + n + "})^" + k) + "."), TR(Cn(n - d, k) / Cn(n, k), "C'est la probabilité du contraire (aucune défectueuse)."), TR((k * d) / n, "On n'additionne pas les probabilités (les événements ne sont pas incompatibles).")] }); } return null; };

const projPlan = () => { for (let t = 0; t < 40; t++) { const n = pk([[1, 2, 2], [2, -1, 2], [1, -2, 2], [2, 1, -2], [1, 1, 1], [1, -1, 2], [2, 1, 1]]), H = [nz(-3, 3), ri(-3, 3), nz(-3, 3)], k = nz(-2, 2), A = H.map((h, i) => h + k * n[i]), d = n.reduce((s, x, i) => s + x * H[i], 0);
if (A.some((x) => Math.abs(x) > 9)) continue; const nn = n.reduce((s, x) => s + x * x, 0);
const pl = M("\\pi : " + pT3(n) + " = " + d), Ap = M("A(" + A.join(" \\,;\\, ") + ")");
return QPv("Donne les coordonnées du projeté orthogonal " + M("H") + " du point " + Ap + " sur le plan " + pl + " (« x ; y ; z »).", H,
"Droite par " + M("A") + " de direction " + M("\\vec n = (" + n.join(" \\,;\\, ") + ")") + " : " + M("A + t\\vec n") + ". Dans " + M("\\pi") + " : " + M(n.reduce((s, x, i) => s + x * A[i], 0) + " + " + nn + "t = " + d) + ", " + M("t = " + -k) + ", " + M("H(" + H.join(" \\,;\\, ") + ")") + ".",
{ ctx: "point-plan", guide: [GS("Vecteur normal au carré : " + M("\\|\\vec n\\|^2") + " ?", nn, M(nn) + "."), GS("Paramètre " + M("t") + " du point " + M("A + t\\vec n") + " qui est dans " + M("\\pi") + " ?", -k, M("t = " + -k) + "."), GP(M("H") + " ?", H, M("(" + H.join(" \\,;\\, ") + ")") + ".")],
traps: [TP(H.map((h, i) => h - k * n[i]), "C'est le symétrique de " + M("A") + " par rapport au plan : H est au milieu."), TP(A.map((x, i) => x + k * n[i]), "Le signe de " + M("t") + " : remplace dans l'équation du plan pour vérifier."), TP(A, "C'est le point A lui-même.")] }); } return null; };
const pT3 = (n) => n.map((c, i) => (c === 0 ? "" : (c < 0 ? " - " : i ? " + " : "") + (Math.abs(c) === 1 ? "" : Math.abs(c)) + "xyz"[i])).join("").trim();
reg(14, { ineqpoly: { 3: [ineqDegre3] }, limites: { 3: [conjZero] }, limitinf: { 3: [conjInfini] }, derivcomp: { 3: [prodComp] }, derivth: { 3: [raccord] }, probaxiomes: { 3: [machines] }, distances: { 3: [projPlan] } });
})();


