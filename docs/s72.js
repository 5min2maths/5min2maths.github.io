
(function () {
if (typeof VARX === "undefined") return;
const pk = (a) => a[Math.floor(R.rand() * a.length)];
const r6 = (v) => Math.round(v * 1e6) / 1e6;
const gcdI = (a, b) => (b ? gcdI(b, a % b) : Math.abs(a));
const rq = (n, d) => { if (d < 0) { n = -n; d = -d; } const g = gcdI(n, d) || 1; return [n / g, d / g]; };
const qa = (x, y) => rq(x[0] * y[1] + y[0] * x[1], x[1] * y[1]), qs = (x, y) => qa(x, [-y[0], y[1]]);
const qm = (x, y) => rq(x[0] * y[0], x[1] * y[1]), qd = (x, y) => rq(x[0] * y[1], x[1] * y[0]);
const qv = (x) => x[0] / x[1], qT = (x) => frac(x[0], x[1]), qS = (x) => (x[1] === 1 ? String(x[0]) : x[0] + "/" + x[1]);
const qP = (x) => (x[0] < 0 ? "\\left(" + qT(x) + "\\right)" : qT(x));
const D = (v) => { const s = r6(v) < 0 ? "-" : ""; let [i, f] = String(Math.abs(r6(v))).split("."); if (i.length >= 4) i = i.replace(/\B(?=(\d{3})+(?!\d))/g, "\\text{'}"); return s + i + (f ? "{,}" + f : ""); };
const sD = (v) => (v < 0 ? "(" + D(v) + ")" : "(+" + D(v) + ")");
const TR = (v, m) => ({ v, m });


const MW = (tex) => { const out = []; let d = 0, cur = ""; for (let k = 0; k < tex.length; k++) { const ch = tex[k]; if (ch === "{" || ch === "(") d++; if (ch === "}" || ch === ")") d--;
const rest = tex.slice(k); const m = d === 0 && /^ (\\cdot|\\div|\+|-) /.exec(rest); if (m) { out.push(cur + " " + m[1]); cur = ""; k += m[0].length - 1; continue; } cur += ch; }
out.push(cur); return out.map((x) => M(x.trim())).join(" "); };
const keep = (value, traps) => { const seen = new Set(), k = (v) => v.toPrecision(8); return (traps || []).filter((t) => t && isFinite(t.v) && Math.abs(t.v - value) > 1e-9 * Math.max(1e-300, Math.min(1, Math.abs(value))) && !seen.has(k(t.v)) && seen.add(k(t.v))); };
const Qv = (q, value, sol, o = {}) => { const x = { q, spec: Object.assign({ kind: "value", value }, o.radical ? { radical: true } : {}), sol, guide: o.guide, traps: keep(value, o.traps), ctx: o.ctx, co: [11] }; if (o.canon) x.canon = o.canon; if (o.hint) x.hint = o.hint;  return x; };
const QF = (q, x, sol, o = {}) => Qv(q, qv(x), sol, Object.assign({ canon: qS(x) }, o));
const IRR = " Donne le résultat sous forme de fraction irréductible (ou d'entier).";

const old = (id, lv, ctxs) => () => { const fs = [() => GEN[id](lv)].concat(((typeof VAR !== "undefined" && VAR[id] && VAR[id][lv]) || []).filter((f) => !f.co), ((typeof VARX !== "undefined" && VARX[id] && VARX[id][lv]) || []).filter((f) => !f.co));
for (let t = 0; t < 40; t++) { let q = null; try { q = pk(fs)(); } catch (e) { q = null; } if (q && ctxs.includes(q.ctx)) return Object.assign(q, { co: [11] }); } return null; };


const relSomme = () => { const n = 6, t = []; let s = 0; for (let i = 0; i < n; i++) { const v = (R.rand() < 0.55 ? -1 : 1) * R.int(11, 159) / 10, op = i === 0 ? "+" : pk(["+", "-"]); t.push([op, v]); s += op === "+" ? v : -v; }
s = r6(s); if (Math.abs(s) < 1 || Number.isInteger(s)) return null;
const npos = t.filter(([op, v]) => (op === "+" ? v : -v) > 0).length; if (npos < 2 || npos > 4) return null;
const E = t.map(([op, v], i) => (i ? " " + op + " " : "") + sD(v)).join(""), E2 = t.map(([op, v], i) => { const w = op === "+" ? v : -v; return (i ? (w < 0 ? " - " : " + ") : w < 0 ? "-" : "") + D(Math.abs(w)); }).join("");
const pos = r6(t.reduce((a, [op, v]) => a + Math.max(0, op === "+" ? v : -v), 0)), neg = r6(t.reduce((a, [op, v]) => a + Math.min(0, op === "+" ? v : -v), 0));
return Qv("Calcule (nombre décimal relatif) : " + MW(E), s, "On supprime les parenthèses (moins devant un négatif = plus) : " + M(E2) + ". Positifs : " + M(D(pos)) + " ; négatifs : " + M(D(neg)) + " ; total " + M(D(s)) + ".",
{ ctx: "dec-somme", guide: [GS("Retire les parenthèses : « − (−a) » devient « + a ». Somme des termes positifs ?", pos, M(D(pos)) + "."), GS("Somme des termes négatifs ?", neg, M(D(neg)) + "."), GS("Résultat ?", s, M(D(pos) + " + (" + D(neg) + ") = " + D(s)) + ".")],
traps: [TR(r6(t.reduce((a, [, v]) => a + v, 0)), "Un « − » devant une parenthèse change le signe du nombre : " + t.filter(([op]) => op === "-").map(([, v]) => M("-" + sD(v) + " = " + (v < 0 ? "+" : "-") + D(Math.abs(v)))).join(" et ") + ".") , TR(-s, "Vérifie le signe : compare le total des positifs et celui des négatifs."), TR(r6(pos - neg), "Les négatifs se soustraient : positifs + négatifs.")] }); };
const relProduit = () => { const P0 = pk([[0.2, 5], [0.25, 4], [0.5, 2], [0.125, 8], [0.4, 25]]), P1 = pk([[100, 0.01], [400, 0.25], [20, 0.5], [0.04, 25], [300, 0.02]]);
const fs = R.rand() < 0.5 ? [P0[0], P0[1], P1[0], P1[1], pk([3, 6, 30, 0.3, 7])] : [P0[0], P1[0], P0[1], pk([0.5, 2, 5]), P1[1], pk([3, 30, 0.3])];
const sg = fs.map(() => (R.rand() < 0.5 ? -1 : 1)), v = r6(fs.reduce((a, f, i) => a * f * sg[i], 1)), nneg = sg.filter((x) => x < 0).length; if (!isFinite(v) || Math.abs(v) < 0.01 || Math.abs(v) > 1e5) return null;
const E = fs.map((f, i) => sD(sg[i] * f)).join(" \\cdot "), av = Math.abs(v), rest = fs.length === 5 ? [fs[4]] : [fs[3], fs[5]];
return Qv("Calcule sans calculatrice (nombre décimal relatif) : " + MW(E), v, "Signe : " + nneg + " facteur" + (nneg > 1 ? "s" : "") + " négatif" + (nneg > 1 ? "s" : "") + ", donc " + (nneg % 2 ? "négatif" : "positif") + ". Valeur absolue : on groupe les facteurs deux par deux (" + M(D(P0[0]) + " \\cdot " + D(P0[1]) + " = " + D(r6(P0[0] * P0[1]))) + " et " + M(D(P1[0]) + " \\cdot " + D(P1[1]) + " = " + D(r6(P1[0] * P1[1]))) + ") : " + M(D(av)) + ". Résultat " + M(D(v)) + ".",
{ ctx: "dec-produit", guide: [GS("Combien de facteurs négatifs ? (pair → produit positif, impair → négatif)", nneg, nneg + " : produit " + (nneg % 2 ? "négatif" : "positif") + "."), GS("Groupe les facteurs astucieusement : " + M(D(P0[0]) + " \\cdot " + D(P0[1])) + " = ?", r6(P0[0] * P0[1]), M(D(r6(P0[0] * P0[1]))) + "."), GS("Puis " + M(D(P1[0]) + " \\cdot " + D(P1[1])) + " = ?", r6(P1[0] * P1[1]), M(D(r6(P1[0] * P1[1]))) + "."),  GS("Valeur absolue du produit : " + M([r6(P0[0] * P0[1]), r6(P1[0] * P1[1])].concat(rest).map(D).join(" \\cdot ")) + " = ?", av, M(D(av)) + "."), GS("Résultat (avec le signe) ?", v, M(D(v)) + ".")],
traps: [TR(-v, "Compte les facteurs négatifs : " + nneg + " (" + (nneg % 2 ? "impair → négatif" : "pair → positif") + ")."), TR(r6(v * 10), "Attention aux virgules : compte les décimales."), TR(r6(v / 10), "Attention aux virgules : compte les décimales.")] }); };
const relDiv = (hard) => () => { const d = pk(hard ? [0.25, 0.125, 0.04, 0.05, 0.2] : [0.5, 0.25, 0.2, 0.1]), k = hard ? pk([3, 6, 12, 15, 30, 75]) : pk([2, 3, 4, 6, 8]), a = r6(k * (hard ? pk([10, 100, 0.1]) : 10)), sa = pk([-1, 1]), sd = sa === 1 ? -1 : pk([-1, 1]), v = r6((sa * a) / (sd * d));
if (!Number.isInteger(v) && !hard) return null; if (Math.abs(v) > 1e5 || Math.abs(v) < 1) return null;
return Qv("Calcule sans calculatrice (nombre " + (Number.isInteger(v) ? "entier" : "décimal") + " relatif) : " + M(sD(sa * a) + " \\div " + sD(sd * d)), v, "Diviser par " + M(D(d)) + ", c'est multiplier par " + M(D(r6(1 / d))) + " : " + M(D(a) + " \\cdot " + D(r6(1 / d)) + " = " + D(Math.abs(v))) + " ; signes " + (sa * sd < 0 ? "contraires : négatif" : "égaux : positif") + " ; résultat " + M(D(v)) + "." ,
{ ctx: hard ? "dec-division2" : "dec-division", guide: [GS("Diviser par " + M(D(d)) + " revient à multiplier par quel nombre ?", r6(1 / d), M("1 \\div " + D(d) + " = " + D(r6(1 / d))) + "."), GS("Signe du résultat : 1 si positif, −1 si négatif ?", sa * sd, sa * sd < 0 ? "Signes contraires : négatif." : "Même signe : positif."), GS("Résultat ?", v, M(D(v)) + ".")],
traps: [TR(r6((sa * a) * (sd * d)), "On divise par " + D(d) + ", on ne multiplie pas : diviser par un nombre plus petit que 1 AGRANDIT."), TR(-v, "Règle des signes : " + (sa * sd < 0 ? "signes contraires → négatif" : "même signe → positif") + ".")] }); };


const PAIRES = [[36, 60], [24, 90], [18, 30], [28, 42], [45, 60], [16, 40], [20, 48], [27, 36], [35, 50], [21, 35]];
const ppcm = (a, b) => (a * b) / gcdI(a, b);
const grandPpcm = () => { const [d1, d2] = pk(PAIRES), n1 = R.int(1, d1 - 1), n2 = R.int(1, d2 - 1); if (gcdI(n1, d1) !== 1 || gcdI(n2, d2) !== 1) return null; const L = ppcm(d1, d2), op = pk(["-", "+"]), x = op === "-" ? qs([n1, d1], [n2, d2]) : qa([n1, d1], [n2, d2]);
if (x[1] === L && R.rand() < 0.3) return null; const a = n1 * (L / d1), b = n2 * (L / d2), raw = op === "-" ? a - b : a + b;
return QF("Calcule." + IRR + " " + M("\\frac{" + n1 + "}{" + d1 + "} " + op + " \\frac{" + n2 + "}{" + d2 + "}"), x, "Plus petit dénominateur commun : " + M("\\text{ppcm}(" + d1 + " ; " + d2 + ") = " + L) + ". " + M("\\frac{" + a + "}{" + L + "} " + op + " \\frac{" + b + "}{" + L + "} = \\frac{" + raw + "}{" + L + "}" + (x[1] !== L ? " = " + qT(x) : "")) + ".",
{ ctx: "grand-ppcm", guide: [GS("Plus petit dénominateur commun de " + d1 + " et " + d2 + " ?", L, M(L) + " (décompose : " + d1 + " et " + d2 + ")."), GS("Numérateur obtenu sur " + L + " ?", raw, M(a + " " + op + " " + b + " = " + raw) + "."), GS("Résultat simplifié ?", qv(x), M(qT(x)) + ".")],
traps: [TR(qv(rq(op === "-" ? n1 - n2 : n1 + n2, d1 + d2)), "On n'additionne pas les dénominateurs : on met au même dénominateur."), TR(-qv(x), "Vérifie le signe.")] }); };
const grandPpcm3 = () => { const D3 = pk([[12, 18, 8], [15, 6, 4], [10, 12, 15], [9, 12, 8], [14, 21, 6], [20, 15, 6]]), ns = D3.map((d) => { let n; do n = R.int(1, d - 1); while (gcdI(n, d) !== 1); return n * (R.rand() < 0.4 ? -1 : 1); });
const ops = [pk(["+", "-"]), pk(["+", "-"])], fr = ns.map((n, i) => [n, D3[i]]); let x = fr[0]; x = ops[0] === "+" ? qa(x, fr[1]) : qs(x, fr[1]); x = ops[1] === "+" ? qa(x, fr[2]) : qs(x, fr[2]); if (x[0] === 0) return null;
const L = ppcm(ppcm(D3[0], D3[1]), D3[2]), E = qT(fr[0]) + " " + ops[0] + " " + qP(fr[1]) + " " + ops[1] + " " + qP(fr[2]);
return QF("Calcule." + IRR + " " + M(E), x, "Dénominateur commun " + M(L) + " ; on transforme chaque fraction, on garde les signes : " + M(E + " = " + qT(x)) + ".",
{ ctx: "grand-ppcm3", guide: [GS("Plus petit dénominateur commun de " + D3.join(", ") + " ?", L, M(L) + "."), GS("Résultat simplifié ?", qv(x), M(qT(x)) + ".")],
traps: [TR(-qv(x), "« − » devant une fraction négative donne « + » : " + M("- \\left(-\\frac{a}{b}\\right) = +\\frac{a}{b}") + "."), TR(qv(rq(ns[0] + ns[1] + ns[2], D3[0] + D3[1] + D3[2])), "On n'additionne pas les dénominateurs.")] }); };


const puissFrac = () => { const [a, b] = pk([[2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [1, 3], [5, 6]]), k = pk([29, 17, 13, 11, 7, 9, 12, 15]), e = pk([2, 3]), sgn = e === 3 && R.rand() < 0.4 ? -1 : 1, x = rq(sgn * a ** e, b ** e);
return QF("Calcule." + IRR + " " + M("\\left(" + (sgn < 0 ? "-" : "") + "\\frac{" + a * k + "}{" + b * k + "}\\right)^" + e), x, "On simplifie d'abord : " + M("\\frac{" + a * k + "}{" + b * k + "} = \\frac{" + a + "}{" + b + "}") + " (par " + k + "), puis " + M("\\left(" + (sgn < 0 ? "-" : "") + "\\frac{" + a + "}{" + b + "}\\right)^" + e + " = " + qT(x)) + ".",
{ ctx: "puiss-frac", guide: [GS("Simplifie la fraction " + M("\\frac{" + a * k + "}{" + b * k + "}") + " : numérateur de la fraction irréductible ?", a, M("\\frac{" + a + "}{" + b + "}") + " (on divise par " + k + ")."), GS("Élève à la puissance " + e + " : résultat ?", qv(x), M(qT(x)) + ".")],
traps: [TR(sgn * a / b, "Tu as simplifié, mais oublié d'élever à la puissance " + e + " : " + M("\\left(\\frac{a}{b}\\right)^" + e + " = \\frac{a^" + e + "}{b^" + e + "}") + "."), sgn < 0 ? TR(-qv(x), "Une puissance impaire d'un nombre négatif est négative.") : null].filter(Boolean)  }); };
const etagee2 = () => { const [A, B, C] = pk([[[45, 8], [27, 4], [16, 15]], [[35, 6], [14, 3], [9, 10]], [[21, 4], [7, 2], [8, 9]], [[28, 9], [7, 3], [3, 8]], [[27, 10], [9, 5], [10, 21]], [[25, 12], [15, 8], [9, 20]]]), w = pk([1, 2, 3]);
const q1 = qd(A, B), pr = qm(q1, C), x = qs([w, 1], pr); if (x[1] > 60 || Math.abs(x[0]) > 200) return null;
return QF("Calcule." + IRR + " " + M(w + " - \\dfrac{\\frac{" + A[0] + "}{" + A[1] + "}}{\\frac{" + B[0] + "}{" + B[1] + "}} \\cdot \\frac{" + C[0] + "}{" + C[1] + "}"), x, "Le quotient d'abord : " + M("\\frac{" + A[0] + "}{" + A[1] + "} \\cdot \\frac{" + B[1] + "}{" + B[0] + "} = " + qT(q1)) + " ; puis " + M(qT(q1) + " \\cdot \\frac{" + C[0] + "}{" + C[1] + "} = " + qT(pr)) + " ; enfin " + M(w + " - " + qP(pr) + " = " + qT(x)) + ".",
{ ctx: "etagee-prio", guide: [GS("Quotient " + M("\\frac{" + A[0] + "}{" + A[1] + "} \\div \\frac{" + B[0] + "}{" + B[1] + "}") + " (on multiplie par l'inverse) ?", qv(q1), M(qT(q1)) + "."), GS("Multiplie par " + M("\\frac{" + C[0] + "}{" + C[1] + "}") + " :", qv(pr), M(qT(pr)) + "."), GS("Résultat final ?", qv(x), M(w + " - " + qP(pr) + " = " + qT(x)) + ".")],
traps: [TR(qv(qm(qs([w, 1], q1), C)), "La multiplication passe avant la soustraction : " + w + " − (quotient · fraction)."), TR(qv(qs([w, 1], qm(qm(A, B), C))), "Diviser par une fraction, c'est multiplier par son INVERSE.")] }); };


const decFrac = () => { const a = pk([2.5, 1.5, 0.75, 1.25, 3.5, 0.6]), A = pk([[90, 24], [35, 14], [27, 18], [40, 15], [33, 22]]), B = pk([[75, 16], [5, 4], [9, 8], [10, 3], [15, 8]]), op = pk(["-", "+"]);
const ad = rq(Math.round(a * 100), 100), qq = qd(rq(A[0], A[1]), rq(B[0], B[1])), x = op === "-" ? qs(ad, qq) : qa(ad, qq); if (x[1] > 48 || x[0] === 0) return null;
return QF("Calcule." + IRR + " " + M(D(a) + " " + op + " \\frac{" + A[0] + "}{" + A[1] + "} \\div \\frac{" + B[0] + "}{" + B[1] + "}"), x, M(D(a) + " = " + qT(ad)) + " ; la division d'abord : " + M("\\frac{" + A[0] + "}{" + A[1] + "} \\cdot \\frac{" + B[1] + "}{" + B[0] + "} = " + qT(qq)) + " ; puis " + M(qT(ad) + " " + op + " " + qT(qq) + " = " + qT(x)) + ".",
{ ctx: "dec-frac", guide: [GS("Écris " + M(D(a)) + " en fraction : dénominateur de la fraction irréductible ?", ad[1], M(D(a) + " = " + qT(ad)) + "."), GS("Calcule d'abord la division (priorité) :", qv(qq), M(qT(qq)) + "."), GS("Résultat ?", qv(x), M(qT(x)) + ".")],
traps: [TR(qv(qd(op === "-" ? qs(ad, rq(A[0], A[1])) : qa(ad, rq(A[0], A[1])), rq(B[0], B[1]))), "La division passe avant " + (op === "-" ? "la soustraction" : "l'addition") + "."), TR(qv(op === "-" ? qs(ad, qm(rq(A[0], A[1]), rq(B[0], B[1]))) : qa(ad, qm(rq(A[0], A[1]), rq(B[0], B[1])))), "Diviser par une fraction, c'est multiplier par son inverse.")] }); };
const carreDiv = () => { const a = pk([[1, 2], [1, 3], [2, 3], [3, 4]]), b = pk([[3, 4], [5, 6], [2, 3], [1, 2]]), c = pk([[5, 3], [1, 6], [3, 2], [5, 4]]), d = pk([[11, 6], [5, 3], [7, 4], [3, 8], [5, 2]]);
const df = qs(b, c), sq = qm(df, df), dv = qd(sq, d), x = qa(a, dv); if (df[0] === 0 || x[1] > 80) return null;
return QF("Calcule." + IRR + " " + M(qT(a) + " + \\left(" + qT(b) + " - " + qT(c) + "\\right)^2 \\div " + qT(d)), x, "Parenthèse : " + M(qT(b) + " - " + qT(c) + " = " + qT(df)) + " ; carré : " + M(qT(sq)) + " ; division : " + M(qT(sq) + " \\cdot " + qT([d[1], d[0]]) + " = " + qT(dv)) + " ; enfin " + M(qT(a) + " + " + qT(dv) + " = " + qT(x)) + ".",
{ ctx: "carre-div", guide: [GS("Parenthèse d'abord :", qv(df), M(qT(df)) + "."), GS("Son carré ?", qv(sq), M(qT(sq)) + " (positif)."), GS("Divise par " + M(qT(d)) + " :", qv(dv), M(qT(dv)) + "."), GS("Résultat ?", qv(x), M(qT(x)) + ".")],
traps: [TR(qv(qa(a, qd(qm(df, [2, 1]), d))), "Le carré n'est pas le double : " + M("\\left(" + qT(df) + "\\right)^2 = " + qT(sq)) + "."), TR(qv(qa(a, qd(qm(sq, [-1, 1]), d))), "Un carré est toujours positif.")] }); };


const pctDec = () => { const p = pk([45, 15, 35, 12, 8, 65, 24]), dd = pk([0.075, 0.025, 0.15, 0.125, 0.05, 0.375]), x = qa(rq(p, 100), rq(Math.round(dd * 1000), 1000));
return QF("Calcule." + IRR + " " + M(p + "\\,\\% + " + D(dd)), x, M(p + "\\,\\% = " + D(p / 100)) + " ; " + M(D(p / 100) + " + " + D(dd) + " = " + D(r6(p / 100 + dd)) + " = " + qT(x)) + ".",
{ ctx: "pct-dec", guide: [GS("Écris " + M(p + "\\,\\%") + " en nombre décimal :", p / 100, M(D(p / 100)) + "."), GS("Somme (décimal) ?", r6(p / 100 + dd), M(D(r6(p / 100 + dd))) + "."), GS("En fraction irréductible :", qv(x), M(qT(x)) + ".")],
traps: [TR(r6(p + dd), M(p + "\\,\\%") + " vaut " + D(p / 100) + ", pas " + p + "."), TR(r6(p / 10 + dd), M(p + "\\,\\% = \\frac{" + p + "}{100}") + ".")] }); };
const PER = [[[11, 3], "3{,}\\overline{6}"], [[13, 3], "4{,}\\overline{3}"], [[8, 3], "2{,}\\overline{6}"], [[4, 3], "1{,}\\overline{3}"], [[5, 3], "1{,}\\overline{6}"], [[7, 3], "2{,}\\overline{3}"], [[2, 3], "0{,}\\overline{6}"], [[1, 3], "0{,}\\overline{3}"], [[10, 9], "1{,}\\overline{1}"], [[7, 9], "0{,}\\overline{7}"]];
const perPct = () => { const [f, t] = pk(PER.slice(0, 6)), p = pk([20, 30, 15, 60, 75, 45]), dd = pk([0.75, 0.25, 0.5, 1.5, 0.2]), op = pk(["+", "-"]), pr = qm(f, rq(p, 100)), x = op === "+" ? qa(pr, rq(Math.round(dd * 100), 100)) : qs(pr, rq(Math.round(dd * 100), 100));
if (x[1] > 60) return null;
return QF("Calcule." + IRR + " " + M(t + " \\cdot " + p + "\\,\\% " + op + " " + D(dd)), x, M(t + " = " + qT(f)) + ", " + M(p + "\\,\\% = " + qT(rq(p, 100))) + " ; produit " + M(qT(pr)) + " ; " + M(qT(pr) + " " + op + " " + qT(rq(Math.round(dd * 100), 100)) + " = " + qT(x)) + ".",
{ ctx: "per-pct", guide: [GS("Écris " + M(t) + " en fraction : numérateur sur " + f[1] + " ?", f[0], M(t + " = " + qT(f)) + " (x = " + t + " ; 10x − x = …)."), GS("Multiplie par " + M(p + "\\,\\% = " + qT(rq(p, 100))) + " :", qv(pr), M(qT(pr)) + "."), GS("Résultat ?", qv(x), M(qT(x)) + ".")],
traps: [TR(qv(op === "+" ? qa(qm(rq(Math.round(qv(f) * 10), 10), rq(p, 100)), rq(Math.round(dd * 100), 100)) : qs(qm(rq(Math.round(qv(f) * 10), 10), rq(p, 100)), rq(Math.round(dd * 100), 100))), "Le nombre est périodique : " + M(t) + " n'est pas " + D(Math.round(qv(f) * 10) / 10) + " ; écris-le en fraction.")] }); };
const perQuot = () => { let a, b, c; do { [a, b, c] = [pk(PER), pk(PER), pk(PER.slice(3, 8))]; } while (a === b || qv(a[0]) <= qv(b[0]));
const x = qd(qs(a[0], b[0]), c[0]); if (x[1] > 30) return null;
return QF("Calcule." + IRR + " " + M("\\dfrac{" + a[1] + " - " + b[1] + "}{" + c[1] + "}"), x, M(a[1] + " = " + qT(a[0])) + ", " + M(b[1] + " = " + qT(b[0])) + ", " + M(c[1] + " = " + qT(c[0])) + " ; " + M("\\dfrac{" + qT(qs(a[0], b[0])) + "}{" + qT(c[0]) + "} = " + qT(x)) + ".",
{ ctx: "per-quot", guide: [GS("Écris " + M(a[1]) + " en fraction irréductible :", qv(a[0]), M(a[1] + " = " + qT(a[0])) + " (avec " + M("x = " + a[1]) + ", " + M("10x - x") + " est entier)."), GS("Écris " + M(b[1]) + " en fraction irréductible :", qv(b[0]), M(b[1] + " = " + qT(b[0])) + "."), GS("Numérateur : " + M(qT(a[0]) + " - " + qT(b[0])) + " = ?", qv(qs(a[0], b[0])), M(qT(qs(a[0], b[0]))) + "."), GS("Écris " + M(c[1]) + " en fraction irréductible :", qv(c[0]), M(c[1] + " = " + qT(c[0])) + "."), GS("Quotient " + M("\\dfrac{" + qT(qs(a[0], b[0])) + "}{" + qT(c[0]) + "}") + " ?", qv(x), M(qT(x)) + ".")] ,
traps: [TR(r6((Math.round(qv(a[0]) * 10) / 10 - Math.round(qv(b[0]) * 10) / 10) / (Math.round(qv(c[0]) * 10) / 10)), "Les nombres sont périodiques : passe par les fractions, pas par des décimaux arrondis."), TR(qv(qm(qs(a[0], b[0]), c[0])), "Diviser par une fraction, c'est multiplier par son inverse.")] }); };


const expoBase = () => { const b = pk([2, 3, 5, 7]), a = -R.int(20, 50), m = R.int(5, 12), k = pk([2, 3, 4]), c = -R.int(5, 15), d = -R.int(3, 12), e = a + m * k - (c + d);
return Qv("Complète : " + M("\\dfrac{" + b + "^{" + a + "} \\cdot (" + b + "^{" + m + "})^{" + k + "}}{" + b + "^{" + c + "} \\cdot " + b + "^{" + d + "}} = " + b + "^{\\square}") + ". Quel est l'exposant ?", e,
"Numérateur : " + M(b + "^{" + a + " + " + m * k + "} = " + b + "^{" + (a + m * k) + "}") + " ; dénominateur : " + M(b + "^{" + (c + d) + "}") + " ; quotient : " + M(b + "^{" + (a + m * k) + " - (" + (c + d) + ")} = " + b + "^{" + e + "}") + ".",
{ ctx: "expo-relatifs", guide: [GS("Puissance de puissance : " + M("(" + b + "^{" + m + "})^{" + k + "} = " + b + "^{\\square}") + " ?", m * k, M(m + " \\cdot " + k + " = " + m * k) + "."), GS("Exposant du numérateur ?", a + m * k, M(a + " + " + m * k + " = " + (a + m * k)) + "."), GS("Exposant du dénominateur ?", c + d, M(c + " + (" + d + ") = " + (c + d)) + "."), GS("Exposant final (numérateur − dénominateur) ?", e, M((a + m * k) + " - (" + (c + d) + ") = " + e) + ".")],
traps: [TR(a + m + k - (c + d), "Puissance de puissance : on MULTIPLIE les exposants."), TR(a + m * k + c + d, "Diviser : on SOUSTRAIT l'exposant du dénominateur (attention aux « − − »)."), TR(a + m * k - c + d, "Le dénominateur vaut \\(" + b + "^{" + (c + d) + "}\\) : soustrais " + (c + d) + " en entier.")] }); };
const prodDix = () => { const n = R.int(5, 12), m = pk([2 * n, n + R.int(2, 6), n - R.int(2, 4)]), e = n - m;
return Qv("Complète : " + M("\\dfrac{2^{" + n + "} \\cdot 5^{" + n + "}}{10^{" + m + "}} = 10^{\\square}") + ". Quel est l'exposant ?", e, M("2^{" + n + "} \\cdot 5^{" + n + "} = (2 \\cdot 5)^{" + n + "} = 10^{" + n + "}") + " ; " + M("\\frac{10^{" + n + "}}{10^{" + m + "}} = 10^{" + e + "}") + ".",
{ ctx: "dix-produit", guide: [GS("Même exposant : " + M("2^{" + n + "} \\cdot 5^{" + n + "} = 10^{\\square}") + " ?", n, M("(2 \\cdot 5)^{" + n + "} = 10^{" + n + "}") + "."), GS("Exposant final ?", e, M(n + " - " + m + " = " + e) + ".")],
traps: [TR(2 * n - m, "On n'additionne pas les exposants de bases différentes : " + M("2^{" + n + "} \\cdot 5^{" + n + "} = 10^{" + n + "}") + "."), TR(n + m, "Diviser : on SOUSTRAIT les exposants.")] }); };
const dixMix = () => { const a = -R.int(2, 4), b = -R.int(2, 5), c = -R.int(8, 15), k = R.int(3, 9), d = -R.int(5, 12), f = R.int(10, 18), g = -R.int(3, 7), h = 2;
const num = a * b + c + k, den = d + f + g * h, e = num - den;
return Qv("On pose " + M("A =") + " " + MW("(10^{" + a + "})^{" + b + "} \\cdot 2^{" + k + "} \\cdot 10^{" + c + "} \\cdot 5^{" + k + "}") + " et " + M("B = 10^{" + d + "} \\cdot 10^{" + f + "} \\cdot (10^{" + g + "})^{" + h + "}") + ". Complète : " + M("\\dfrac{A}{B} = 10^{\\square}") + ". Quel est l'exposant ?", e,
"Numérateur : " + M("10^{" + a * b + "} \\cdot 10^{" + c + "} \\cdot 10^{" + k + "} = 10^{" + num + "}") + " (car " + M("2^{" + k + "} \\cdot 5^{" + k + "} = 10^{" + k + "}") + ") ; dénominateur : " + M("10^{" + den + "}") + " ; " + M("10^{" + num + " - (" + den + ")} = 10^{" + e + "}") + ".",
{ ctx: "dix-mix", guide: [GS(M("(10^{" + a + "})^{" + b + "} = 10^{\\square}") + " ?", a * b, M(a + " \\cdot (" + b + ") = " + a * b) + "."), GS("Exposant du numérateur (avec " + M("2^{" + k + "} \\cdot 5^{" + k + "} = 10^{" + k + "}") + ") ?", num, M(num) + "."), GS("Exposant du dénominateur ?", den, M(d + " + " + f + " + (" + g * h + ") = " + den) + "."), GS("Exposant final ?", e, M(num + " - (" + den + ") = " + e) + ".")],
traps: [TR(num + den, "Diviser : on soustrait l'exposant du dénominateur."), TR(-a * b + c + k - den, "Moins par moins : " + M(a + " \\cdot (" + b + ") = " + a * b) + ".")] }); };


const sciNorm = (v) => { const e = Math.floor(Math.log10(Math.abs(v)) + 1e-9); return [r6(v / 10 ** e), e]; };
const sciT = (v) => { const [m, e] = sciNorm(v); return D(m) + " \\cdot 10^{" + e + "}"; };
const longProd = () => { const fac = pk([[0.004, 25], [0.002, 50], [0.008, 125], [0.04, 2.5], [0.005, 2]]), big = pk([300000, 20000, 6000, 400000]), es = [-R.int(8, 14), R.int(5, 10), -R.int(4, 9), -R.int(10, 16)];
const man = r6(fac[0] * fac[1] * big), tot = es.reduce((a, b) => a + b, 0), v = man * 10 ** tot, [m, e] = sciNorm(man), E = e + tot;
const T = D(fac[0]) + " \\cdot 10^{" + es[0] + "} \\cdot " + D(fac[1]) + " \\cdot 10^{" + es[1] + "} \\cdot 10^{" + es[2] + "} \\cdot " + D(big) + " \\cdot 10^{" + es[3] + "}";
return Object.assign(Qv("Calcule sans calculatrice et donne le résultat en notation scientifique : " + MW(T), v, "Les nombres : " + M(D(fac[0]) + " \\cdot " + D(fac[1]) + " \\cdot " + D(big) + " = " + D(man) + " = " + D(m) + " \\cdot 10^{" + e + "}") + " ; les puissances : " + M("10^{" + tot + "}") + " ; résultat " + M(D(m) + " \\cdot 10^{" + E + "}") + ".",
{ ctx: "long-produit", guide: [GS("Produit des nombres sans puissance de 10 ?", man, M(D(fac[0]) + " \\cdot " + D(fac[1]) + " \\cdot " + D(big) + " = " + D(man)) + "."), GS("Somme des exposants des puissances de 10 ?", tot, M(es.join(" + ").replace(/\+ -/g, "- ") + " = " + tot) + "."), GS("Exposant final, une fois " + M(D(man)) + " écrit " + M(D(m) + " \\cdot 10^{" + e + "}") + " ?", E, M(e + " + (" + tot + ") = " + E) + ".")],
traps: [TR(m * 10 ** tot, "Tu as écrit " + D(m) + " à la place de " + D(man) + " sans corriger l'exposant : " + D(man) + " n'est pas entre 1 et 10.") , TR(m * 10 ** (E + 1), "Recompte les exposants.")] }), { canon: String(m).replace(".", ",") + "*10^" + E }); };
const sciQuot = () => { const [A, Bn] = pk([[[8100, -6, 0.028], [0.7, 0.18]], [[6400, -5, 0.015], [0.8, 0.12]], [[3600, -4, 0.021], [0.6, 0.35]], [[4800, -6, 0.025], [0.4, 0.15]]]), p = R.int(4, 7), k = R.int(4, 6), s = R.int(3, 7), t = R.int(5, 9);
const nm = r6(A[0] * A[2]), dn = r6(Bn[0] * Bn[1]), eN = A[1] + p * k, eD = s * 5 - (-t), man = nm / dn, tot = eN - eD; if (!isFinite(man)) return null;
const [m, e] = sciNorm(man); if (String(m).length > 6) return null; const E = e + tot;
const TA = D(A[0]) + " \\cdot 10^{" + A[1] + "} \\cdot " + D(A[2]) + " \\cdot (10^{-" + p + "})^{-" + k + "}", TB = D(Bn[0]) + " \\cdot " + D(Bn[1]) + " \\cdot (10^{" + s + "})^{5} \\div 10^{-" + t + "}";
return Object.assign(Qv("Calcule sans calculatrice " + M("\\dfrac{A}{B}") + " et donne le résultat en notation scientifique, avec " + M("A =") + " " + MW(TA) + " et " + M("B =") + " " + MW(TB) + ".", man * 10 ** tot, "Nombres : " + M("\\frac{" + D(nm) + "}{" + D(dn) + "} = " + D(r6(man))) + " ; puissances : numérateur " + M("10^{" + eN + "}") + ", dénominateur " + M("10^{" + (s * 5) + "} \\div 10^{-" + t + "} = 10^{" + eD + "}") + " ; " + M("10^{" + tot + "}") + ". Résultat " + M(D(m) + " \\cdot 10^{" + E + "}") + ".",
{ ctx: "sci-quotient", guide: [GS("Quotient des nombres sans puissance de 10 " + M("\\frac{" + D(nm) + "}{" + D(dn) + "}") + " ?", r6(man), M(D(r6(man))) + "."), GS("Exposant de 10 au numérateur ?", eN, M(A[1] + " + " + p * k + " = " + eN) + "."), GS("Exposant de 10 au dénominateur ?", eD, M(s * 5 + " - (-" + t + ") = " + eD) + "."), GS("Exposant final de la notation scientifique ?", E, M(E) + ".")],
traps: [TR(m * 10 ** (eN + eD + e), "Le dénominateur divise : on SOUSTRAIT son exposant."), TR(m * 10 ** (A[1] - p * k - eD + e), M("(10^{-" + p + "})^{-" + k + "} = 10^{" + p * k + "}") + " : moins par moins.")] }), { canon: String(m).replace(".", ",") + "*10^" + E }); };


const rT = (k, m) => (m === 1 ? String(k) : (k === 1 ? "" : k === -1 ? "-" : k) + "\\sqrt{" + m + "}");
const sqf = (n) => { let k = 1, m = n; for (let p = 2; p * p <= m; p++) while (m % (p * p) === 0) { m /= p * p; k *= p; } return [k, m]; };
const rationaliser = () => { const [a, p, q] = pk([[24, 2, 6], [12, 3, 6], [18, 2, 6], [30, 5, 15], [20, 5, 10], [15, 3, 15], [14, 7, 14], [10, 2, 10]]), n = (a * a * p) / q; if (!Number.isInteger(n)) return null;
const [k, m] = sqf(n), val = a * Math.sqrt(p / q), num = a * a * p * q;
return Qv("Écris " + M("\\dfrac{" + a + "\\sqrt{" + p + "}}{\\sqrt{" + q + "}}") + " sous la forme " + M("a\\sqrt{b}") + ", avec " + M("b") + " le plus petit possible.", val,
"On multiplie en haut et en bas par " + M("\\sqrt{" + q + "}") + " : " + M("\\dfrac{" + a + "\\sqrt{" + p * q + "}}{" + q + "}") + " ; " + M("\\sqrt{" + p * q + "} = " + rT(sqf(p * q)[0], sqf(p * q)[1])) + ", donc " + M("\\dfrac{" + a * sqf(p * q)[0] + "\\sqrt{" + sqf(p * q)[1] + "}}{" + q + "} = " + rT(k, m)) + ".",
{ ctx: "rationaliser", radical: true, canon: k + "√" + m,
guide: [GS("Multiplie en haut et en bas par " + M("\\sqrt{" + q + "}") + " : nombre sous la racine du numérateur ?", p * q, M(p + " \\cdot " + q + " = " + p * q) + "."), GSR("Simplifie " + M("\\dfrac{" + a + "\\sqrt{" + p * q + "}}{" + q + "}") + " :", val, M(rT(k, m)) + ".")],
traps: [TR(a * Math.sqrt(p * q), "Après avoir multiplié par " + M("\\sqrt{" + q + "}") + ", le dénominateur vaut " + q + " : divise."), TR(val * Math.sqrt(q), "Il ne reste pas de racine au dénominateur.")] }); };
const prodQuot = () => { const c = pk([[6, 14, 48, 90, 6, 72, 2, 7], [3, 10, 12, 30, 5, 8, 1, 6], [5, 6, 10, 21, 7, 5, 1, 2], [2, 15, 27, 20, 3, 5, 1, 12]]); const [k1, a, b, cc, d, e, k2, f] = c;
const val = (k1 * Math.sqrt(a) * Math.sqrt(b) * Math.sqrt(cc)) / (Math.sqrt(d) * Math.sqrt(e) * k2 * Math.sqrt(f)), R2 = r6(val * val); const r = rq(Math.round(R2 * 1e4), 1e4); if (r[1] !== 1) return null; const [k, m] = sqf(r[0]);
return Qv("Écris " + M("\\dfrac{" + k1 + "\\sqrt{" + a + "} \\cdot \\sqrt{" + b + "} \\cdot \\sqrt{" + cc + "}}{\\sqrt{" + d + "} \\cdot \\sqrt{" + e + "} \\cdot " + (k2 === 1 ? "" : k2) + "\\sqrt{" + f + "}}") + " sous la forme " + M("a\\sqrt{b}") + ", avec " + M("b") + " le plus petit possible.", val,
"On regroupe tout sous une seule racine : " + M((k2 === 1 ? k1 : "\\frac{" + k1 + "}{" + k2 + "}") + "\\sqrt{\\frac{" + a + " \\cdot " + b + " \\cdot " + cc + "}{" + d + " \\cdot " + e + " \\cdot " + f + "}} = " + rT(k, m)) + ".",
{ ctx: "prod-quot", radical: true, canon: k + "√" + m,
guide: [GS("Quotient des produits sous les racines " + M("\\frac{" + a * b * cc + "}{" + d * e * f + "}") + " ?", r6((a * b * cc) / (d * e * f)), M(D(r6((a * b * cc) / (d * e * f)))) + "."), GSR("Résultat (avec le coefficient " + M(k2 === 1 ? String(k1) : "\\frac{" + k1 + "}{" + k2 + "}") + ") ?", val, M(rT(k, m)) + ".")],
traps: [TR(r6(val * val), "Le résultat garde une racine : " + M(rT(k, m)) + "."), TR(val / k1 * k2, "N'oublie pas les coefficients devant les racines.")] }); };




const reservoirInv = () => { const [p1, q1] = pk([[1, 3], [1, 4], [2, 5], [1, 5], [3, 8]]), [p2, q2] = pk([[1, 2], [1, 3], [3, 4], [2, 3], [3, 5]]), f1 = qs([1, 1], [p1, q1]), rest = qm(f1, qs([1, 1], [p2, q2]));
const V = pk([120, 240, 300, 360, 480, 600]), v = qv(rest) * V; if (!Number.isInteger(v) || !Number.isInteger(V * qv(f1))) return null;
const x = pk([["Un réservoir de mazout", "on en utilise", "L", "litres", "il"], ["Une citerne d'eau de pluie", "on en utilise", "L", "litres", "elle"], ["Un tonneau de jus de pomme", "on en vend", "L", "litres", "il"]]);
return Qv(x[0] + " est plein. Au premier mois, " + x[1] + " " + M(qT([p1, q1])) + " ; au deuxième, " + x[1] + " " + M(qT([p2, q2])) + " de ce qui reste. Il reste alors " + M(v) + " " + x[2] + ". Combien de " + x[3] + " contenait-" + x[4] + " au départ ?", V,
"Après le 1er mois, il reste " + M(qT(f1)) + " du contenu ; après le 2e, " + M(qT(f1) + " \\cdot " + qT(qs([1, 1], [p2, q2])) + " = " + qT(rest)) + ". Donc " + M(qT(rest) + " \\cdot V = " + v) + " et " + M("V = " + v + " \\div " + qT(rest) + " = " + V) + " " + x[2] + ".",
{ ctx: "reservoir-inv", guide: [GS("Fraction du contenu qui reste après le 1er mois (fraction acceptée) ?", qv(f1), M("1 - " + qT([p1, q1]) + " = " + qT(f1)) + "."), GS("Fraction qui reste après le 2e mois (fraction acceptée) ?", qv(rest), M(qT(f1) + " \\cdot \\left(1 - " + qT([p2, q2]) + "\\right) = " + qT(rest)) + "."), GS(M(qT(rest)) + " du contenu valent " + M(v) + " " + x[2] + ". Contenu de départ ?", V, M(v + " \\div " + qT(rest) + " = " + V) + " " + x[2] + ".")],
traps: [TR(r6(v / (1 - p1 / q1 - p2 / q2)), "La 2e fraction porte sur ce qui reste après le 1er mois, pas sur le contenu de départ."), TR(r6(v * qv(rest)), "Le contenu de départ est plus grand que ce qui reste : on divise par la fraction restante."), TR(r6(v / qv(f1)), "Il faut tenir compte des deux mois.")] }); };
const prodDix3 = () => { const [a, b, p] = pk([[4, 25, 2], [25, 4, 2], [20, 5, 2], [8, 125, 3], [125, 8, 3], [50, 2, 2]]), n = R.int(3, 7), m = R.int(2, 3 * n), e = p * n - m;
if (e === 0 || e === n - m) return null;
return Qv("Complète : " + M("\\dfrac{" + a + "^{" + n + "} \\cdot " + b + "^{" + n + "}}{10^{" + m + "}} = 10^{\\square}") + ". Quel est l'exposant ?", e,
M(a + "^{" + n + "} \\cdot " + b + "^{" + n + "} = (" + a + " \\cdot " + b + ")^{" + n + "} = " + a * b + "^{" + n + "} = (10^{" + p + "})^{" + n + "} = 10^{" + p * n + "}") + " ; " + M("\\frac{10^{" + p * n + "}}{10^{" + m + "}} = 10^{" + e + "}") + ".",
{ ctx: "dix-produit3", guide: [GS("Même exposant : " + M(a + "^{" + n + "} \\cdot " + b + "^{" + n + "} = (" + a + " \\cdot " + b + ")^{" + n + "}") + ". Et " + M(a * b + " = 10^{\\square}") + " ?", p, M(a * b + " = 10^{" + p + "}") + "."), GS("Puissance d'une puissance : " + M("(10^{" + p + "})^{" + n + "} = 10^{\\square}") + " ?", p * n, M(p + " \\cdot " + n + " = " + p * n) + "."), GS("Exposant final ?", e, M(p * n + " - " + m + " = " + e) + ".")],
traps: [TR(n - m, M(a * b + " = 10^{" + p + "}") + ", pas 10 : " + M("(" + a + " \\cdot " + b + ")^{" + n + "} = 10^{" + p * n + "}") + "."), TR(p * n + m, "Diviser : on SOUSTRAIT les exposants."), TR(p + n - m, "Puissance d'une puissance : on MULTIPLIE les exposants.")] }); };
const manquantNeg = () => { const [b, e] = pk([[6, 4], [5, 3], [8, 6], [9, 6], [10, 4], [12, 8], [4, 10], [6, 9]]), a = R.int(1, b - 1), c = R.int(1, e - 1); if (gcdI(a, b) !== 1 || gcdI(c, e) !== 1) return null;
const x = qa([a, b], [c, e]), L = ppcm(b, e);
return QF("Quelle fraction faut-il soustraire de " + M(qT([a, b])) + " pour obtenir " + M(qT([-c, e])) + " ?" + IRR, x, M(qT([a, b]) + " - x = " + qT([-c, e])) + ", donc " + M("x = " + qT([a, b]) + " - \\left(" + qT([-c, e]) + "\\right) = " + qT([a, b]) + " + " + qT([c, e]) + " = " + qT(x)) + ". Vérification : " + M(qT([a, b]) + " - " + qT(x) + " = " + qT([-c, e])) + ".",
{ ctx: "manquant-neg", guide: [GS("On cherche " + M("x") + " tel que " + M(qT([a, b]) + " - x = " + qT([-c, e])) + ". Le résultat est négatif : " + M("x") + " est-il plus grand (1) ou plus petit (0) que " + M(qT([a, b])) + " ?", 1, "Plus grand : on retire plus que " + M(qT([a, b])) + "."), GS("Plus petit dénominateur commun de " + b + " et " + e + " ?", L, M(L) + "."), GS(M("x = " + qT([a, b]) + " - \\left(" + qT([-c, e]) + "\\right)") + " = ? (fraction irréductible)", qv(x), M(qT(x)) + ".")],
traps: [TR(qv(qs([a, b], [c, e])), "Le résultat est négatif : il faut retirer PLUS que " + M(qT([a, b])) + "."), TR(-qv(x), "On soustrait une quantité : vérifie le signe de ta réponse."), TR(qv(rq(a + c, b + e)), "On n'additionne pas les dénominateurs.")] }); };
const C11 = (f) => () => { const q = f(); if (q) q.co = [11]; return q; };
const L11 = {};
const add = (id, lv, fns) => { (L11[id] = L11[id] || {})[lv] = C11(() => { for (let t = 0; t < 14; t++) { const q = pk(fns)(); if (q) return q; } return GEN[id](lv);  }); };
globalThis.NO11 = (id, lv) => (L11[id] && L11[id][lv] ? L11[id][lv]() : null);
add("rel", 1, [old("rel", 1, ["addition", "moins-negatif"]), old("rel", 1, ["produit", "division"]), old("rel", 3, ["puiss-prio", "gauche-droite"]), relDiv(false)]);
add("rel", 2, [old("rel", 3, ["fraction-rel", "crochets"]), old("rel", 3, ["moyenne", "valeur-x"]), relDiv(false), relSomme]);
add("rel", 3, [relSomme, relProduit, relDiv(true), old("rel", 3, ["crochets", "valeur-x"])]);
add("fracadd", 1, [old("fracadd", 2, ["ppcm", "negatif"]), old("fracadd", 2, ["trois"]), old("fracadd", 2, ["erreur"]), old("fracadd", 2, ["jardin", "budget", "pied"])]);
add("fracadd", 2, [grandPpcm, old("fracadd", 2, ["budget", "pied", "jardin"]), old("fracadd", 3, ["manquant"]), old("fracadd", 3, ["parmoins"])]);
add("fracadd", 3, [grandPpcm, grandPpcm3, old("fracadd", 3, ["rel3"]), old("fracadd", 3, ["parmoins"]), manquantNeg]);
add("fracmul", 1, [old("fracmul", 2, ["division", "parentier"]), old("fracmul", 2, ["signes"]), old("fracmul", 2, ["erreur"]), old("fracmul", 2, ["recette", "bouteilles", "ruban"])]);
add("fracmul", 2, [old("fracmul", 3, ["priofrac"]), old("fracmul", 3, ["heritage"]), old("fracmul", 3, ["etagee"]), puissFrac]);
add("fracmul", 3, [puissFrac, etagee2, old("fracmul", 3, ["parendiv"]), old("fracmul", 3, ["heritage"])]);
add("fracops", 1, [old("fracops", 2, ["parenthese"]), old("fracops", 2, ["div-entier"]), old("fracops", 2, ["priorite"]), old("fracops", 3, ["carre"])]);
add("fracops", 2, [old("fracops", 3, ["carre"]), old("fracops", 3, ["fraction-etagee"]), old("fracops", 3, ["reservoir"]), decFrac]);
add("fracops", 3, [decFrac, carreDiv, old("fracops", 3, ["fraction-etagee"]), reservoirInv]);
add("fracconv", 1, [old("fracconv", 2, ["per1"]), old("fracconv", 2, ["p2f", "f2p"]), old("fracconv", 2, ["compare"]), old("fracconv", 3, ["pdefrac"])]);
add("fracconv", 2, [old("fracconv", 3, ["permixte", "per2"]), old("fracconv", 3, ["pdefrac"]), pctDec, old("fracconv", 3, ["soldes"])]);
add("fracconv", 3, [perPct, perQuot, pctDec, old("fracconv", 3, ["soldes"])]);
add("puiss", 1, [old("puiss", 2, ["negexp"]), old("puiss", 2, ["dix", "quotneg"]), old("puiss", 2, ["erreur"]), old("puiss", 2, ["astuce"])]);
add("puiss", 2, [old("puiss", 3, ["mix"]), old("puiss", 3, ["fracneg", "sommeneg"]), old("puiss", 3, ["decomp"]), prodDix]);
add("puiss", 3, [expoBase, dixMix, prodDix3, old("puiss", 3, ["sommeneg", "fracneg"])]);
add("sci", 1, [old("sci", 2, ["renorm"]), old("sci", 2, ["comparer"]), old("sci", 2, ["mg", "nm", "um"])]);
add("sci", 2, [old("sci", 2, ["km6", "dist-km"]), old("sci", 3, ["renorm-petit"]), old("sci", 3, ["cm2", "km2", "mm2"]), old("sci", 3, ["somme"])]);
add("sci", 3, [old("sci", 3, ["conv-renorm"]), old("sci", 3, ["renorm-petit"]), old("sci", 3, ["somme"]), old("sci", 3, ["km3", "cm3", "dm3"]), old("sci", 3, ["cm2", "km2", "mm2"])]);
add("scicalc", 1, [old("scicalc", 2, ["prodneg", "carre"]), old("scicalc", 2, ["quot-renorm"]), old("scicalc", 2, ["erreur"]), old("scicalc", 2, ["sable", "globules", "feuille", "gouttes"])]);
add("scicalc", 2, [old("scicalc", 3, ["frac"]), old("scicalc", 3, ["lumiere", "billets"]), old("scicalc", 3, ["riz", "fourmi", "abeille", "terrelune"]), longProd]);
add("scicalc", 3, [longProd, sciQuot, old("scicalc", 3, ["frac"]), old("scicalc", 3, ["lumiere", "terrelune"])]);
add("racprop", 1, [old("racprop", 1, ["racine-cubique", "racine-cubique-neg"]), old("racprop", 3, ["carree-cubique"]), old("racprop", 1, ["carre-radical"]), old("racprop", 1, ["produit-entier"]), old("racprop", 2, ["simplifier", "quotient"])]);
add("racprop", 2, [old("racprop", 2, ["extraire-grand", "simplifier"]), old("racprop", 2, ["extraire-cubique", "extraire-cubique-neg", "extraire-cubique-grand"]), old("racprop", 2, ["encadrer-cubique", "encadrer-cubique-neg"]), old("racprop", 3, ["produit-radicaux", "quotient-radicaux"]), old("racprop", 3, ["somme"])]);
add("racprop", 3, [old("racprop", 3, ["somme-coef"]), old("racprop", 3, ["produit-radicaux", "produit-cubique"]), rationaliser, prodQuot, old("racprop", 3, ["hauteur", "diag-carre"])]);
const T11 = {
rel: [["Additionner et soustraire des relatifs", ["addition", "moins-negatif", "moyenne", "dec-somme"]], ["Multiplier et diviser des relatifs (règle des signes)", ["produit", "division", "gauche-droite", "dec-division", "dec-division2", "dec-produit"]], ["Enchaîner les opérations (priorités, crochets, valeur d'une expression)", ["puiss-prio", "fraction-rel", "crochets", "valeur-x"]]],
fracadd: [["Additionner et soustraire (plus petit dénominateur commun)", ["ppcm", "negatif", "trois", "grand-ppcm", "grand-ppcm3"]], ["Trouver et corriger une erreur", ["erreur"]], ["Résoudre un problème (le reste, la fraction manquante)", ["jardin", "budget", "pied", "manquant", "manquant-neg"]], ["Parenthèses et fractions négatives", ["parmoins", "rel3"]]],
fracmul: [["Multiplier et diviser des fractions (signes, inverse)", ["division", "parentier", "signes"]], ["Trouver et corriger une erreur", ["erreur"]], ["Simplifier avant de calculer (puissance, quotient étagé)", ["puiss-frac", "etagee", "etagee-prio"]], ["Respecter les priorités", ["priofrac", "parendiv"]], ["Problème : fraction d'une fraction", ["recette", "bouteilles", "ruban", "heritage"]]],
fracops: [["Calculer d'abord la parenthèse", ["parenthese", "div-entier"]], ["La multiplication avant l'addition", ["priorite"]], ["Carrés et fractions étagées", ["carre", "fraction-etagee", "carre-div"]], ["Décimaux et fractions mêlés", ["dec-frac"]], ["Problème en plusieurs étapes", ["reservoir", "reservoir-inv"]]],
fracconv: [["Fraction, décimal, pourcentage", ["p2f", "f2p", "compare", "pct-dec"]], ["Nombres périodiques en fraction", ["per1", "permixte", "per2", "per-quot"]], ["Calculer avec des écritures mêlées (pourcentage d'une fraction, rabais)", ["pdefrac", "per-pct", "soldes"]]],
puiss: [["Exposants négatifs (fraction)", ["negexp", "fracneg", "sommeneg"]], ["Propriétés des puissances (produit, quotient, puissance de puissance)", ["dix", "quotneg", "mix", "expo-relatifs", "erreur"]], ["Puissances de 10 et bases différentes (2 · 5 = 10)", ["astuce", "decomp", "dix-produit", "dix-produit3", "dix-mix"]]],
sci: [["Écrire en notation scientifique", ["renorm", "renorm-petit"]], ["Comparer, additionner", ["comparer", "somme"]], ["Convertir des unités en notation scientifique", ["mg", "nm", "um", "km6", "dist-km", "cm2", "km2", "mm2", "km3", "cm3", "dm3", "conv-renorm"]]],
scicalc: [["Multiplier en notation scientifique (produits, carrés, longs produits)", ["prodneg", "carre", "long-produit"]], ["Diviser en notation scientifique (quotients)", ["quot-renorm", "erreur", "frac", "sci-quotient"]], ["Problèmes (très grands et très petits nombres)", ["sable", "globules", "feuille", "gouttes", "lumiere", "billets", "riz", "fourmi", "abeille", "terrelune"]]],
racprop: [["Racines carrées et cubiques exactes", ["racine-cubique", "racine-cubique-neg", "carre-radical", "produit-entier", "encadrer-cubique", "encadrer-cubique-neg", "carree-cubique"]], ["Simplifier une racine (a√b, a∛b)", ["simplifier", "extraire-grand", "extraire-cubique", "extraire-cubique-neg", "extraire-cubique-grand", "somme", "somme-coef"]], ["Produits et quotients de racines, rationaliser", ["quotient", "produit-radicaux", "quotient-radicaux", "produit-cubique", "rationaliser", "prod-quot"]], ["Valeur exacte dans une figure", ["hauteur", "diag-carre"]]] };
const C11L = {
rel: ["Les 4 opérations avec des relatifs", "Expressions avec priorités, divisions par un décimal", "Longues sommes et longs produits de décimaux relatifs"],
fracadd: ["Additionner, soustraire, corriger une erreur", "Grand dénominateur commun, problèmes, parenthèses", "Trois fractions relatives, grand dénominateur commun"],
fracmul: ["Multiplier, diviser, règle des signes", "Priorités, fractions étagées, puissance d'une fraction", "Simplifier avant de calculer, quotients étagés avec priorités"],
fracops: ["Parenthèses et priorités", "Carrés, fractions étagées, décimaux et fractions", "Expressions complètes (carré, division, décimaux)"],
fracconv: ["Fraction, décimal, pourcentage, périodique simple", "Périodiques mixtes, pourcentages et décimaux mêlés", "Calculs avec périodiques, pourcentages et décimaux"],
puiss: ["Exposant négatif, propriétés", "Exposants relatifs enchaînés, 2ⁿ · 5ⁿ = 10ⁿ", "Quotients de puissances (évaluation)"],
sci: ["Écrire, comparer, convertir", "Petits nombres, aires, sommes", "Volumes, sommes, renormaliser"],
scicalc: ["Produit, quotient, carré", "Quotients, problèmes, longs produits", "Longs calculs sans calculatrice"],
racprop: ["Racines exactes, carrés de racines", "Simplifier, racines cubiques, encadrer", "Sommes, produits, quotients, rationaliser"] };
const prof11 = () => { const p = typeof state !== "undefined" && state && state.profile; return !!(p && p.system === "CH" && p.track !== "mp" && p.grade === 11); };
const getter = (O, id, v11) => { if (!O) return; const v0 = O[id]; Object.defineProperty(O, id, { configurable: true, enumerable: true, get: () => (prof11() ? v11 : v0), set: (v) => Object.defineProperty(O, id, { value: v, writable: true, configurable: true, enumerable: true }) }); };
for (const id of Object.keys(T11)) { if (typeof TECH !== "undefined") getter(TECH, id, T11[id]); if (typeof COMPS !== "undefined") getter(COMPS, id, C11L[id]); }
})();






