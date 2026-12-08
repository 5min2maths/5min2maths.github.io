




(function () {
if (typeof VARX === "undefined" || typeof solsetSpec === "undefined" || typeof signSet === "undefined") return;
const pk = (a) => a[Math.floor(R.rand() * a.length)], ri = (a, b) => R.int(a, b), nz = (a, b) => R.nz(a, b);
const g2 = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
const isInt = (v) => Math.abs(v - Math.round(v)) < 1e-9, rT = (v) => ratT(v);
const L = (a, b, v = "x") => (a === 1 ? "" : a === -1 ? "-" : a) + v + (b ? (b > 0 ? " + " + b : " - " + -b) : "");
const xm = (r) => (r > 0 ? "x - " + rT(r) : "x + " + rT(-r));
const setT = (vs) => M("S = \\{" + vs.slice().sort((a, b) => a - b).map(rT).join(" \\,;\\, ") + "\\}");
const ASK = " Donne toutes les solutions, séparées par « ; » (∅ ou « aucune » s'il n'y en a pas).";
const TR = (v, m) => ({ v, m }), TSet = (vals, m) => ({ spec: { kind: "set", values: vals }, m });
const Qv = (q, value, sol, o) => ({ q, spec: { kind: "value", value }, sol, guide: o.guide, traps: (o.traps || []).filter((t) => isFinite(t.v) && Math.abs(t.v - value) > 1e-9), ctx: o.ctx });
const GS = (ask, v, sol) => ({ ask, spec: { kind: "value", value: v }, sol });
const GSet = (ask, vals, sol) => ({ ask, spec: { kind: "set", values: vals }, sol });
const GX = (ask, expr, sol, form) => ({ ask, spec: Object.assign({ kind: "expr", expr }, form ? { form } : {}), sol });
const OPT = { "<": "<", "<=": "\\le", ">": ">", ">=": "\\ge" }, FLIP = { "<": ">", "<=": ">=", ">": "<", ">=": "<=" };


const ineqDesordre = () => { for (let t = 0; t < 80; t++) { const a = pk([4, 6, 8, 9, 10, 12]), dv = [2, 3, 4, 5, 6].filter((d) => a % d === 0).concat([1]);
const r1 = nz(-6, 6) / pk(dv), r2 = nz(-6, 6) / pk(dv); if (r1 >= r2 || (isInt(r1) && isInt(r2))) continue;
const b = -a * (r1 + r2), c = a * r1 * r2; if (!isInt(b) || !isInt(c) || Math.round(b) === 0 || Math.round(c) === 0 || Math.abs(b) > 30 || Math.abs(c) > 40) continue;
const B = Math.round(b), C = Math.round(c), op = pk(Object.keys(OPT)), f = (x) => a * (x - r1) * (x - r2), ivs = signSet(f, [r1, r2], [], FLIP[op]);

return { q: "Résous " + M(L(-B, -C) + " " + OPT[op] + " " + a + "x^2") + ".", spec: solsetSpec(ivs), canon: SolSet.show(ivs, false), ctx: "coef-a",
sol: "Tout du même côté : " + M(a + "x^2 " + (B > 0 ? "+ " : "- ") + Math.abs(B) + "x " + (C > 0 ? "+ " : "- ") + Math.abs(C) + " " + OPT[FLIP[op]] + " 0") + ". " + M("\\Delta = " + (B * B - 4 * a * C)) + ", zéros " + M(rT(r1)) + " et " + M(rT(r2)) + " ; " + M("a = " + a + " > 0") + " : négatif entre les zéros. " + M("S = " + SolSet.show(ivs)) + ".",
guide: [GS("Tout à gauche, sous la forme " + M(a + "x^2 + bx + c") + " : que vaut " + M("b") + " ?", B, M("b = " + B) + "."), GSet("Zéros du trinôme ?", [r1, r2], setT([r1, r2]) + "."), { ask: "Ensemble des solutions ?", spec: solsetSpec(ivs), sol: M("S = " + SolSet.show(ivs)) + "." }],
traps: [{ spec: solsetSpec(signSet((x) => -f(x), [r1, r2], [], FLIP[op])), m: "En passant " + M(a + "x^2") + " à gauche, le trinôme a " + M("a = " + a + " > 0") + " : il est négatif ENTRE ses zéros." }, { spec: solsetSpec(signSet((x) => a * (x + r1) * (x + r2), [-r2, -r1], [], FLIP[op])), m: "Vérifie le signe des zéros : remplace " + M("x") + " par " + M(rT(r1)) + " dans le trinôme, il doit s'annuler." }] }; } return null; };

const eqCarreDev = () => { for (let t = 0; t < 80; t++) { const a = pk([2, 3, 4]), p = nz(-3, 3), r1 = nz(-4, 4), r2 = nz(-7, 7) / a; if (isInt(r2) || r1 === r2) continue;
const b = a * (r1 + r2) - 2 * a * p, c = a * p * p - a * r1 * r2; if (!isInt(b) || !isInt(c) || Math.round(b) === 0 || Math.round(c) === 0) continue;
const B = Math.round(b), C = Math.round(c), b2 = -2 * a * p - B, c2 = a * p * p - C, D = b2 * b2 - 4 * a * c2;
return { q: "Résous " + M(a + "(" + L(1, -p) + ")^2 = " + L(B, C)) + "." + ASK, spec: { kind: "set", values: [r1, r2] }, ctx: "developper",
sol: "Développer : " + M(a + "x^2 " + (-2 * a * p > 0 ? "+ " : "- ") + Math.abs(2 * a * p) + "x + " + a * p * p + " = " + L(B, C)) + ", donc " + M(a + "x^2 " + (b2 > 0 ? "+ " : "- ") + Math.abs(b2) + "x " + (c2 > 0 ? "+ " : "- ") + Math.abs(c2) + " = 0") + " ; " + M("\\Delta = " + D) + " : " + setT([r1, r2]) + ".",
guide: [GS("Après développement, tout à gauche (" + M(a + "x^2 + bx + c = 0") + ") : que vaut " + M("c") + " ?", c2, M("c = " + a * p * p + " - (" + C + ") = " + c2) + "."), GS(M("\\Delta") + " ?", D, M("\\Delta = " + D) + "."), GSet("Solutions ?", [r1, r2], setT([r1, r2]) + ".")],
traps: [TSet([-r1, -r2], "Les solutions sont " + M("\\frac{-b \\pm \\sqrt{\\Delta}}{2a}") + " : attention au signe de " + M("-b") + "."), TSet([r1], "Il y a deux solutions (" + M("\\Delta > 0") + ").")] }; } return null; };

const tripleProduit = () => { const k = pk([2, 3]), m = pk([1, 3, 5]), v = pk(["a", "x", "y"]), k2 = k * k, m2 = m * m;
const e = k2 * k2 + "*" + v + "^4-" + m2 * m2;
return { q: "Développe et réduis : " + M("(" + k + v + " + " + m + ")(" + k2 + v + "^2 + " + m2 + ")(" + k + v + " - " + m + ")") + ".", spec: { kind: "expr", expr: e, form: "reduced" }, canon: e, ctx: "trois-facteurs",
sol: "On regroupe le 1er et le 3e facteur : " + M("(" + k + v + " + " + m + ")(" + k + v + " - " + m + ") = " + k2 + v + "^2 - " + m2) + " ; puis " + M("(" + k2 + v + "^2 - " + m2 + ")(" + k2 + v + "^2 + " + m2 + ") = " + k2 * k2 + v + "^4 - " + m2 * m2) + ".",
guide: [GX("D'abord " + M("(" + k + v + " + " + m + ")(" + k + v + " - " + m + ")") + " ?", k2 + "*" + v + "^2-" + m2, M(k2 + v + "^2 - " + m2) + "."), GX("Résultat réduit ?", e, M(k2 * k2 + v + "^4 - " + m2 * m2) + ".")],
traps: [{ e: k2 * k2 + "*" + v + "^4+" + m2 * m2, m: "Le produit " + M("(A - B)(A + B)") + " donne " + M("A^2 - B^2") + " : un « − »." }, m > 1 ? { e: k2 * k2 + "*" + v + "^4-" + m2, m: M("(" + m2 + ")^2 = " + m2 * m2) + "." } : null].filter(Boolean) }; };

const evidenceTrinome = () => { for (let t = 0; t < 80; t++) { const u = pk([2, 3]), v = nz(-5, 5); if (g2(u, v) !== 1) continue; const r1 = nz(-6, 6), r2 = -u - r1; if (!r2 || r1 === r2 || r1 * u === -v || r2 * u === -v) continue;
const e = r1 * r2 - v; if (!e) continue; const A = "(" + L(u, v) + ")", AF = "(" + u + "x" + (v > 0 ? "+" : "") + v + ")", fx = (r) => "(x" + (r > 0 ? "-" + r : "+" + -r) + ")", ans = AF + fx(r1) + fx(r2);
return { q: "Factorise au maximum : " + M(A + "^2 + " + A + "(x^2 " + (e > 0 ? "+ " : "- ") + Math.abs(e) + ")") + ".", spec: { kind: "expr", expr: ans, form: "product", minFactors: 3 }, canon: ans, ctx: "mise-en-evidence",
sol: "Facteur commun " + M(A) + " : " + M(A + "\\left[" + A + " + (x^2 " + (e > 0 ? "+ " : "- ") + Math.abs(e) + ")\\right] = " + A + "(x^2 + " + u + "x " + (v + e > 0 ? "+ " : "- ") + Math.abs(v + e) + ")") + " ; somme " + M(-u) + ", produit " + M(v + e) + " : " + M(A + "(" + xm(r1) + ")(" + xm(r2) + ")") + ".",
guide: [GX("Après la mise en évidence de " + M(A), A + "*(x^2+" + u + "*x+(" + (v + e) + "))", M(A + "(x^2 + " + u + "x " + (v + e > 0 ? "+ " : "- ") + Math.abs(v + e) + ")") + ".", "product"), GX("Factorisation complète", ans, M(A + "(" + xm(r1) + ")(" + xm(r2) + ")") + ".", "product")],
traps: [{ e: AF + fx(-r1) + fx(-r2), m: "Un zéro " + M("r") + " donne le facteur " + M("(x - r)") + "." }] }; } return null; };

const consecutifs = () => { const n = ri(3, 9);
if (R.rand() < 0.5) { const k = n * n - 2 * n - 3;
return Qv("Trois entiers naturels consécutifs sont tels que le carré du plus petit " + (k ? "dépasse de " + M(k) + " la somme des deux autres" : "est égal à la somme des deux autres") + ". Quel est le plus petit ?", n,
"Avec " + M("n") + " le plus petit : " + M("n^2 = (n + 1) + (n + 2)" + (k ? " + " + k : "")) + ", " + M("n^2 - 2n - " + (3 + k) + " = 0") + ", " + M("(n - " + n + ")(n + " + (n - 2) + ") = 0") + " ; " + M(2 - n) + " n'est pas un entier naturel : " + M("n = " + n) + ".",
{ ctx: "consecutifs", guide: [GS("Équation " + M("n^2 - 2n - c = 0") + " : que vaut " + M("c") + " ?", 3 + k, M("c = " + (3 + k)) + "."), GS("Solution entière naturelle ?", n, M(n) + " (l'autre, " + M(2 - n) + ", est négative).")],
traps: [TR(2 - n, "C'est l'autre solution de l'équation, mais elle est négative : pas un entier naturel."), TR(n + 1, "On demande le plus petit des trois.")] }); }
const k = n * n - 2 * n - 6;
return Qv("Trois entiers naturels consécutifs sont tels que le produit des deux plus petits " + (k > 0 ? "dépasse de " + M(k) + " le triple du plus grand" : k < 0 ? "est inférieur de " + M(-k) + " au triple du plus grand" : "est égal au triple du plus grand") + ". Quel est le plus petit ?", n,
"Avec " + M("n") + " le plus petit : " + M("n(n + 1) = 3(n + 2)" + (k > 0 ? " + " + k : k < 0 ? " - " + -k : "")) + ", " + M("n^2 - 2n - " + (6 + k) + " = 0") + ", " + M("(n - " + n + ")(n + " + (n - 2) + ") = 0") + " : " + M("n = " + n) + ".",
{ ctx: "consecutifs", guide: [GS("Équation " + M("n^2 - 2n - c = 0") + " : que vaut " + M("c") + " ?", 6 + k, M("c = " + (6 + k)) + "."), GS("Solution entière naturelle ?", n, M(n) + ".")],
traps: [TR(2 - n, "Solution négative : pas un entier naturel."), TR(n + 2, "On demande le plus petit des trois.")] }); };

const MA2 = { ineq2: { 3: [ineqDesordre] }, eq2disc: { 3: [eqCarreDev] }, polyop: { 3: [tripleProduit] }, factor2: { 3: [evidenceTrinome] }, probeq2: { 3: [consecutifs] } };
for (const [id, lvs] of Object.entries(MA2)) for (const [lv, fns] of Object.entries(lvs)) {
const base = ((VARX[id] && VARX[id][lv]) || []).find((f) => f.co && f.co.includes(12) && f.only); if (!base) continue;
const f = () => { if (R.rand() < 0.5) return base(); for (let t = 0; t < 14; t++) { let q = null; try { q = pk(fns)(); } catch (e) { q = null; } if (q) return Object.assign(q, { co: [12], ma2: true }); } return base(); };
f.co = [12]; f.only = true; f.ma2 = true; VARX[id][lv] = VARX[id][lv].concat([f]);
}
globalThis.MA2_FORMES = Object.assign(globalThis.MA2_FORMES || {}, { 12: Object.keys(MA2) });
})();

