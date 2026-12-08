



(function () {
if (typeof VARX === "undefined") return;
const pk = (a) => a[Math.floor(R.rand() * a.length)], ri = (a, b) => R.int(a, b), nz = (a, b) => R.nz(a, b);
const g2 = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
const rT = (v) => ratT(v), sg = (b) => (b > 0 ? " + " + b : b < 0 ? " - " + -b : "");
const TR = (v, m) => ({ v, m });
const Qv = (q, value, sol, o) => ({ q, spec: { kind: "value", value }, sol, guide: o.guide, traps: (o.traps || []).filter((t) => isFinite(t.v) && Math.abs(t.v - value) > 1e-9), ctx: o.ctx });
const GS = (ask, v, sol) => ({ ask, spec: { kind: "value", value: v }, sol });


const deuxBases = () => { for (let t = 0; t < 200; t++) { const b = pk([2, 3]), B = b * b, q = pk([1, 2]), p = ri(1, 5), x = nz(-4, 4), k = pk([1, 2, 3, 4, -1, -2, -3]); if (Math.abs(x) === 1 || (b === 3 && k > 4)) continue;
const num = -k - (2 * q - 1) * x - p; if (num % 2) continue; const r = num / 2; if (!r || Math.abs(r) > 4) continue;
const rhs = k > 0 ? "\\frac{1}{" + b ** k + "}" : String(b ** -k), ex = (q === 1 ? "x" : q + "x") + sg(r), st = "Résous " + M(b + "^{" + p + " - x} \\cdot " + B + "^{" + ex + "} = " + rhs) + ".";
if (new RegExp("(^|[^0-9])" + Math.abs(x) + "([^0-9]|$)").test(st.replace(/\\[a-z]+/g, ""))) continue;
return Qv(st, x,
M(B + " = " + b + "^2") + " et " + M(rhs + " = " + b + "^{" + -k + "}") + " : " + M((p + " - x") + " + 2(" + ex + ") = " + -k) + ", " + M((2 * q - 1 === 1 ? "" : 2 * q - 1) + "x" + sg(p + 2 * r) + " = " + -k) + ", " + M("x = " + x) + ".",
{ ctx: "deux-bases", guide: [GS(M(rhs) + " comme puissance de " + M(b) + " : exposant ?", -k, M(rhs + " = " + b + "^{" + -k + "}") + "."), GS("Exposant total de " + M(b) + " à gauche : coefficient de " + M("x") + " ?", 2 * q - 1, M("-1 + 2 \\cdot " + q + " = " + (2 * q - 1)) + "."), GS(M("x") + " ?", x, M(x) + ".")],
traps: [TR((k - p - 2 * r) / (2 * q - 1), "Le second membre " + M(rhs) + " vaut " + M(b + "^{" + -k + "}") + " : attention au signe de l'exposant."), q > 1 ? TR((-k - p - r) / (q - 1), M(B + "^{" + ex + "} = " + b + "^{2(" + ex + ")}") + " : l'exposant est doublé.") : null].filter(Boolean) }); } return null; };

const quatreRacines = () => { const rad = (n, e) => (n === 2 ? "\\sqrt{" : "\\sqrt[" + n + "]{") + (e === 1 ? "a" : "a^{" + e + "}") + "}";
for (let t = 0; t < 80; t++) { const T = [0, 1, 2, 3].map(() => { const n = pk([2, 3, 4, 6]); let e = ri(1, 7); while (g2(e, n) !== 1) e++; return [n, e]; }), fr = T.map(([n, e]) => e / n), r = Math.round((fr[0] + fr[1] - fr[2] - fr[3]) * 1e9) / 1e9;
if (Math.abs(r) < 1e-9 || Number.isInteger(Math.round(r * 1e9) / 1e9) || new Set(T.map((x) => x[0])).size < 3) continue;
return Qv("Pour " + M("a > 0") + ", écris " + M("\\frac{" + rad(...T[0]) + " \\cdot " + rad(...T[1]) + "}{" + rad(...T[2]) + " \\cdot " + rad(...T[3]) + "}") + " sous la forme " + M("a^r") + ". Que vaut " + M("r") + " ?", r,
M("\\sqrt[n]{a^e} = a^{\\frac{e}{n}}") + " : " + M("r = " + T.map(([n, e], i) => (i === 2 || i === 3 ? "- " : i ? "+ " : "") + "\\frac{" + e + "}{" + n + "}").join(" ") + " = " + rT(r)) + ".",
{ ctx: "quotient-racines4", guide: [GS("Exposant de " + M(rad(...T[0])) + " ?", fr[0], M(rT(fr[0])) + "."), GS("Exposant du numérateur (somme) ?", fr[0] + fr[1], M(rT(fr[0] + fr[1])) + "."), GS("Exposant du dénominateur ?", fr[2] + fr[3], M(rT(fr[2] + fr[3])) + "."), GS(M("r") + " ?", r, M(rT(r)) + ".")],
traps: [TR(fr[0] + fr[1] + fr[2] + fr[3], "Les exposants du dénominateur se soustraient."), TR(T[0][0] / T[0][1] + T[1][0] / T[1][1] - T[2][0] / T[2][1] - T[3][0] / T[3][1], M("\\sqrt[n]{a^e} = a^{e/n}") + " : l'indice de la racine va au dénominateur.")] }); } return null; };

const logEquation = () => { for (let t = 0; t < 60; t++) { const b = pk([2, 3, 5]), y1 = b * ri(1, 2), S = (y1 * (b + y1)) / b, m = ri(1, 4), n = S - m, x1 = m - y1, x2 = m + b + y1; if (!x1 || Math.abs(x1) === 1) continue;
return Qv("Résous " + M("2\\log_{" + b + "}(" + m + " - x) = \\log_{" + b + "}(x" + sg(n) + ") + 1") + ".", x1,
"Domaine : " + M("x \\lt " + m) + " et " + M("x \\gt " + -n) + ". " + M("1 = \\log_{" + b + "}" + b) + " et " + M("2\\log_{" + b + "}(" + m + " - x) = \\log_{" + b + "}(" + m + " - x)^2") + " : " + M("(" + m + " - x)^2 = " + b + "(x" + sg(n) + ")") + ", solutions " + M(x1) + " et " + M(x2) + " ; " + M(x2) + " sort du domaine : " + M("x = " + x1) + ".",
{ ctx: "eq-log", guide: [GS("On obtient " + M("(" + m + " - x)^2 = k(x" + sg(n) + ")") + " : que vaut " + M("k") + " ?", b, M("1 = \\log_{" + b + "}" + b) + " : " + M("k = " + b) + "."), GS("Solution qui respecte le domaine (" + M(m + " - x \\gt 0") + ") ?", x1, M(x1) + " (l'autre, " + M(x2) + ", rend " + M(m + " - x") + " négatif).")],
traps: [TR(x2, "C'est une solution de l'équation du 2e degré, mais " + M(m + " - " + x2 + " \\lt 0") + " : hors du domaine du logarithme.")] }); } return null; };

const logRacine = () => { const n = pk([3, 4, 5]); let p = ri(1, n - 1); if (g2(p, n) !== 1) p = 1; const q = pk([1, 2]), v = Math.round((p / n - q) * 1e9) / 1e9;
return Qv("Pour " + M("b \\gt 0") + " et " + M("b \\ne 1") + ", calcule " + M("\\log_b\\left(\\frac{\\sqrt[" + n + "]{b^{" + p + "}}}{" + (q === 1 ? "b" : "b^{" + q + "}") + "}\\right)") + ".", v,
M("\\frac{\\sqrt[" + n + "]{b^{" + p + "}}}{" + (q === 1 ? "b" : "b^{" + q + "}") + "} = b^{\\frac{" + p + "}{" + n + "} - " + q + "} = b^{" + rT(v) + "}") + " : le logarithme vaut " + M(rT(v)) + ".",
{ ctx: "log-racine", guide: [GS("Exposant de " + M("\\sqrt[" + n + "]{b^{" + p + "}}") + " ?", p / n, M(rT(p / n)) + "."), GS("Logarithme ?", v, M(rT(v)) + ".")],
traps: [TR(p / n + q, "Diviser par " + M(q === 1 ? "b" : "b^{" + q + "}") + " soustrait " + M(q) + " à l'exposant."), TR(n / p - q, M("\\sqrt[" + n + "]{b^{" + p + "}} = b^{" + p + "/" + n + "}") + ", pas " + M("b^{" + n + "/" + p + "}") + ".")] }); };

const MA2 = { expo: { 3: [deuxBases] }, expfrac: { 3: [quatreRacines] }, log: { 2: [logRacine], 3: [logEquation] } };
for (const [id, lvs] of Object.entries(MA2)) for (const [lv, fns] of Object.entries(lvs)) {
const base = ((VARX[id] && VARX[id][lv]) || []).find((f) => f.co && f.co.includes(13) && f.only); if (!base) continue;
const f = () => { if (R.rand() < 0.5) return base(); for (let t = 0; t < 14; t++) { let q = null; try { q = pk(fns)(); } catch (e) { q = null; } if (q) return Object.assign(q, { co: [13], ma2: true }); } return base(); };
f.co = [13]; f.only = true; f.ma2 = true; VARX[id][lv] = VARX[id][lv].concat([f]);
}
globalThis.MA2_FORMES = Object.assign(globalThis.MA2_FORMES || {}, { 13: Object.keys(MA2) });
})();

