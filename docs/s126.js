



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

