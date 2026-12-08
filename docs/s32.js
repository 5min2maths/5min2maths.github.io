








const FR2NDE = {};
(function (S) {
const pk = (a) => a[Math.floor(R.rand() * a.length)];
const nz = (a, b) => { let v; do v = R.int(a, b); while (v === 0); return v; };
const g2 = (a, b) => (b ? g2(b, a % b) : Math.abs(a));
const r9 = (v) => +(+v).toFixed(9);

const grp = (i) => (i.length >= 4 ? i.replace(/\B(?=(\d{3})+(?!\d))/g, "\\,") : i);
const nf = (v) => { v = r9(v); const [i, f] = String(Math.abs(v)).split("."); return (v < 0 ? "-" : "") + grp(i) + (f ? "{,}" + f : ""); };
const nt = (v) => nf(v).replace(/\\,/g, "\u202f").replace("{,}", ",").replace(/^-/, "−");

const eu = (v) => { const c = Math.round(v * 100) / 100, s = Number.isInteger(c) ? String(Math.abs(c)) : Math.abs(c).toFixed(2), [i, f] = s.split("."); return (c < 0 ? "-" : "") + grp(i) + (f ? "{,}" + f : ""); };
const EUR = (v) => M(eu(v) + "\\ \\text{€}");
const PC = (v) => M(nf(v) + "\\,\\%");
const par = (v) => (v < 0 ? "(" + nf(v) + ")" : nf(v));

const FT = (n, d) => { if (d < 0) { n = -n; d = -d; } const g = g2(n, d) || 1; n /= g; d /= g; return d === 1 ? String(n) : (n < 0 ? "-" : "") + "\\frac{" + Math.abs(n) + "}{" + d + "}"; };
const den = (v) => { for (let d = 1; d <= 400; d++) if (Math.abs(v * d - Math.round(v * d)) < 1e-9) return d; return 0; };
const fT = (v) => { const d = den(v); if (d === 1) return nf(Math.round(v)); if (!d || d > 40) return nf(+v.toFixed(4)); return FT(Math.round(v * d), d); };
const sg = (v) => (v < 0 ? " - " + nf(-v) : " + " + nf(v));
const lin = (a, b) => (a === 1 ? "" : a === -1 ? "-" : nf(a)) + "x" + (b ? sg(b) : "");
const linE = (a, b) => a + "*x" + (b < 0 ? "-" + -b : b ? "+" + b : "");
const OPT = { ">": ">", "<": "<", ">=": "\\ge", "<=": "\\le" };
const IV = (ivs) => (ivs.length ? ivs.map(([a, ai, b, bi]) => (ai ? "[" : "]") + (a === -Infinity ? "-\\infty" : fT(a)) + " \\,;\\, " + (b === Infinity ? "+\\infty" : fT(b)) + (bi ? "]" : "[")).join(" \\cup ") : "\\varnothing");

const show = (spec) => (spec.kind === "pair" || spec.kind === "set" ? spec.values.map((v) => { const d = den(v); return d > 1 && d <= 40 ? Math.round(v * d) + "/" + d : String(r9(v)); }).join(" ; ") : SolSet.show(spec.ivs, false));
const keepT = (spec, traps) => { const seen = new Set(); return (traps || []).filter((tr) => { if (!tr) return false; if (tr.e) return true;
if (tr.spec) { let c; try { c = show(tr.spec); if (seen.has(c) || tr.spec.kind !== spec.kind || checkAnswer(tr.spec, c).status !== "correct" || checkAnswer(spec, c).status === "correct") return false; } catch (e) { return false; }
seen.add(c); return true; }
if (!isFinite(tr.v) || seen.has(r9(tr.v))) return false; seen.add(r9(tr.v)); return Math.abs(tr.v - spec.value) > Math.max(spec.round || 0, 1e-9); }); };
const mk = (q, spec, sol, o) => { const x = { q, spec, sol, guide: o.guide, ctx: o.ctx, traps: keepT(spec, o.traps) }; if (o.fig) x.fig = o.fig; if (o.canon) x.canon = o.canon; if (o.shownOk) x.shownOk = true; return x; };
const QN = (q, value, sol, o) => mk(q, Object.assign({ kind: "value", value }, o.round ? { round: o.round } : {}), sol, o);
const QP = (q, vals, sol, o) => mk(q, { kind: "pair", values: vals }, sol, Object.assign({ canon: vals.map((v) => String(v)).join(" ; ") }, o));
const QSet = (q, vals, sol, o) => mk(q, { kind: "set", values: [...new Set(vals)] }, sol, o);
const QS = (q, ivs, sol, o) => mk(q, solsetSpec(ivs), sol, Object.assign({ canon: SolSet.show(ivs, false) }, o));
const GP = (ask, vals, sol) => ({ ask, spec: { kind: "pair", values: vals }, sol });
const GSS = (ask, ivs, sol) => ({ ask, spec: solsetSpec(ivs), sol });
const GSet = (ask, vals, sol) => ({ ask, spec: { kind: "set", values: [...new Set(vals)] }, sol });
const TP = (vals, m) => ({ spec: { kind: "pair", values: vals }, m });
const TS = (ivs, m) => ({ spec: solsetSpec(ivs), m });
const TSet = (vals, m) => ({ spec: { kind: "set", values: [...new Set(vals)] }, m });
const TR = TRAP;
const FA = " (fraction acceptée)";
const SETQ = " Donne l'ensemble des solutions (intervalle ou réunion d'intervalles).";
const P = (q, parts, hints, sol, fig) => ({ fig, q, parts: parts.map(([label, value]) => ({ label, spec: { kind: "value", value } })), hints, sol });


let uid = 0;
const svg = (w, h, g, label) => '<svg class="fig" viewBox="0 0 ' + w + " " + h + '" role="img" aria-label="' + label + '" xmlns="http://www.w3.org/2000/svg">' + g + "</svg>";
const tx = (x, y, s, o = {}) => '<text x="' + (+x).toFixed(1) + '" y="' + (+y).toFixed(1) + '" class="' + (o.cls || "f-txt") + '" text-anchor="' + (o.a || "middle") + '" font-size="' + (o.size || 13) + '">' + s + "</text>";
const ln = (x1, y1, x2, y2, cls = "f-line", extra = "") => '<line x1="' + (+x1).toFixed(1) + '" y1="' + (+y1).toFixed(1) + '" x2="' + (+x2).toFixed(1) + '" y2="' + (+y2).toFixed(1) + '" class="' + cls + '" ' + extra + "/>";

function vecGrid(vecs, pts = [], xr = [0, 9], yr = [0, 7]) {
const id = "fv" + ++uid, U = 30, W = (xr[1] - xr[0]) * U + 24, H = (yr[1] - yr[0]) * U + 24, X = (x) => 12 + (x - xr[0]) * U, Y = (y) => H - 12 - (y - yr[0]) * U;
let g = '<defs><marker id="' + id + '" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0,0 L9,4.5 L0,9 z" class="f-headacc"/></marker></defs>';
for (let x = xr[0]; x <= xr[1]; x++) g += ln(X(x), Y(yr[0]), X(x), Y(yr[1]), "f-grid");
for (let y = yr[0]; y <= yr[1]; y++) g += ln(X(xr[0]), Y(y), X(xr[1]), Y(y), "f-grid");
vecs.forEach(([x0, y0, u1, u2, nm]) => {
g += ln(X(x0), Y(y0), X(x0 + u1), Y(y0 + u2), "f-accent", 'stroke-width="2.6" marker-end="url(#' + id + ')"');
const mx = (X(x0) + X(x0 + u1)) / 2, my = (Y(y0) + Y(y0 + u2)) / 2, nx = -u2, ny = u1, nn = Math.hypot(nx, ny) || 1;
if (nm) g += tx(mx + (14 * nx) / nn, my - (14 * ny) / nn + 5, nm, { cls: "f-accent f-txt", size: 15 });
});
pts.forEach(([x, y, nm]) => (g += '<circle cx="' + X(x) + '" cy="' + Y(y) + '" r="3.5" class="f-dot"/>' + tx(X(x) + 9, Y(y) - 7, nm, { a: "start", size: 13 })));
return svg(W, H, g, "quadrillage avec vecteurs");
}

function treeFig(lab, p) {
const f = (v) => (v === null ? "?" : nt(v)), [A, B] = lab;
const R0 = [18, 110], N1 = [[130, 55], [130, 165]], N2 = [[262, 28], [262, 82], [262, 138], [262, 192]];
let g = '<circle cx="' + R0[0] + '" cy="' + R0[1] + '" r="4" class="f-dot"/>';
const lb = [[A, f(p[0])], [A + "\u0305", p[0] === null ? "?" : nt(r9(1 - p[0]))]];
N1.forEach((n, i) => { g += ln(R0[0], R0[1], n[0] - 12, n[1]) + tx(n[0], n[1] + 5, lb[i][0], { size: 15 }) + tx((R0[0] + n[0]) / 2 - 4, (R0[1] + n[1]) / 2 + (i ? 18 : -8), lb[i][1], { cls: "f-accent f-txt", size: 13 }); });
const q = [p[1], p[2]];
N2.forEach((n, j) => { const i = j >> 1, top = !(j & 1), v = q[i] === null ? null : top ? q[i] : r9(1 - q[i]);
g += ln(N1[i][0] + 12, N1[i][1], n[0] - 14, n[1]) + tx(n[0], n[1] + 5, top ? B : B + "\u0305", { size: 15 }) + tx((N1[i][0] + n[0]) / 2 + 4, (N1[i][1] + n[1]) / 2 + (top ? -6 : 16), q[i] === null ? "?" : nt(v), { cls: "f-accent f-txt", size: 13 }); });
return svg(300, 214, g, "arbre pondéré");
}


function signTable(factors, last, signs) {
const zs = [...new Set(factors.map((f) => r9(f[1])))].sort((a, b) => a - b), W = 330, c0 = 96, rh = 30, H = rh * (factors.length + 2) + 4;
const X = (k) => c0 + 26 + ((W - c0 - 52) * (k + 1)) / (zs.length + 1);
let g = '<rect x="2" y="2" width="' + (W - 4) + '" height="' + (H - 4) + '" class="f-line" fill="none"/>' + ln(c0, 2, c0, H - 2);
g += tx(c0 / 2, 22, "x", { size: 14 }) + tx(c0 + 14, 22, "−∞", { size: 13 }) + tx(W - 16, 22, "+∞", { size: 13 });
zs.forEach((z, k) => (g += tx(X(k), 22, nt(z), { size: 13 })));
const rows = factors.map((f) => [f[0], f]).concat([[last, null]]);
rows.forEach(([name, f], r) => {
const y = rh * (r + 1) + 2;
g += ln(2, y, W - 2, y) + tx(c0 / 2, y + 20, name, { size: name.length > 11 ? 11 : 13 });
zs.forEach((z, k) => {
if (f && Math.abs(f[1] - z) > 1e-9) return;
const isDen = f ? f[2] : factors.some((ff) => ff[2] && Math.abs(ff[1] - z) < 1e-9);
g += isDen ? ln(X(k) - 2, y, X(k) - 2, y + rh) + ln(X(k) + 2, y, X(k) + 2, y + rh) : tx(X(k), y + 20, "0", { size: 13 }) + ln(X(k), y, X(k), y + rh, "f-grid");
});
if (signs && signs[r]) signs[r].forEach((sgn, k) => (g += tx(k === 0 ? (c0 + X(0)) / 2 + 6 : k === zs.length ? (X(k - 1) + W) / 2 - 4 : (X(k - 1) + X(k)) / 2, y + 21, sgn, { cls: "f-accent f-txt", size: 16 })));
});
return svg(W, H, g, "tableau de signes à compléter");
}

function rayFig(a, right, incl) {
const W = 320, H = 64, x0 = a - 5, X = (x) => 20 + ((x - x0) * (W - 40)) / 10, y = 34;
let g = ln(10, y, W - 10, y);
for (let x = x0; x <= x0 + 10; x++) g += ln(X(x), y - 4, X(x), y + 4) + (x === a || x === x0 + 1 || x === x0 + 9 || x === 0 ? tx(X(x), y + 20, nt(x), { size: 12 }) : "");
g += ln(X(a), y, right ? W - 12 : 12, y, "f-accent", 'stroke-width="4"');
const open = right ? !incl : incl, d = open ? -7 : 7;
g += '<path d="M' + (X(a) + d) + "," + (y - 10) + " L" + X(a) + "," + (y - 10) + " L" + X(a) + "," + (y + 10) + " L" + (X(a) + d) + "," + (y + 10) + '" class="f-accent" stroke-width="2.6" fill="none"/>';
return svg(W, H, g, "droite graduée");
}

window.FR2NDE_FIG = { vecGrid, treeFig, signTable };


const fval = (fs, x) => fs.reduce((p, [a, b]) => p * (a * x + b), 1);
function signSet(nums, dens, op) {
const zd = dens.map(([a, b]) => -b / a), cr = [...new Set(nums.concat(dens).map(([a, b]) => r9(-b / a)))].sort((u, v) => u - v), pts = [-Infinity, ...cr, Infinity];
const isD = (x) => zd.some((z) => Math.abs(z - x) < 1e-9);
const ok = (x) => { if (isD(x)) return false; const v = fval(nums, x) / fval(dens, x), e = Math.abs(v) < 1e-12 ? 0 : v; return op === ">" ? e > 0 : op === "<" ? e < 0 : op === ">=" ? e >= 0 : e <= 0; };
const ivs = [];
for (let i = 0; i < pts.length - 1; i++) {
const lo = pts[i], hi = pts[i + 1], mid = lo === -Infinity ? (hi === Infinity ? 0 : hi - 1) : hi === Infinity ? lo + 1 : (lo + hi) / 2;
if (!ok(mid)) continue;
const loIn = isFinite(lo) && ok(lo), hiIn = isFinite(hi) && ok(hi), last = ivs[ivs.length - 1];
if (last && last[2] === lo && last[3]) { last[2] = hi; last[3] = hiIn; } else ivs.push([lo, loIn, hi, hiIn]);
}
return ivs;
}


const facT = ([a, b]) => (b === 0 ? (a < 0 ? "(" + lin(a, 0) + ")" : lin(a, 0)) : "(" + lin(a, b) + ")");
const facS = ([a, b]) => lin(a, b).replace(/\{,\}/g, ",").replace(/ - /g, " − ").replace(/^-/, "−");
const facZ = () => { const a = pk([1, 1, 1, 2, 3, -1, -2]), z = R.int(-6, 6); return [a, -a * z]; };
const zero = ([a, b]) => r9(-b / a);
const complement = (ivs) => { const out = []; let lo = -Infinity, li = false; for (const [a, ai, b, bi] of ivs) { if (a > lo || (a === lo && !ai && !li && isFinite(a))) out.push([lo, li, a, !ai]); lo = b; li = !bi; } if (lo < Infinity) out.push([lo, li, Infinity, false]); return out.filter(([a, , b]) => a < b); };
const twoFac = (allowNeg) => { let f1, f2; do { f1 = facZ(); f2 = facZ(); } while (zero(f1) === zero(f2) || (!allowNeg && (f1[0] < 0 || f2[0] < 0)) || (f1[1] === 0 && f2[1] === 0)); return zero(f1) < zero(f2) ? [f1, f2] : [f2, f1]; };

const INEQ1 = {
1: [
() => { const a = pk([2, 3, 4, 5]), b = nz(-6, 6), op = pk([">", ">=", "<", "<="]), c = R.int(-5, 15), L = pickN([-3, -2, -1, 0, 1, 2, 3, 4, 5, 6], 5).sort((u, v) => u - v), okv = (x) => { const v = a * x + b; return op === ">" ? v > c : op === ">=" ? v >= c : op === "<" ? v < c : v <= c; }, n = L.filter(okv).length;
if (n < 2 || n > 4) return null;
return QN("Parmi les nombres " + L.map((x) => M(x)).join(" ; ") + ", combien sont solutions de l'inéquation " + M(lin(a, b) + " " + OPT[op] + " " + c) + " ?", n, "On teste chaque nombre : " + L.map((x) => M(lin(a, b).replace("x", "\\times " + par(x)).replace(/^(\d)/, "$1") + " = " + (a * x + b)) + (okv(x) ? " ✓" : " ✗")).join(" ; ") + ". Il y en a " + M(n) + ".",
{ ctx: "tester", guide: [GS("Valeur de " + M(lin(a, b)) + " pour " + M("x = " + L[0]) + " ?", a * L[0] + b, M(a * L[0] + b) + (okv(L[0]) ? " : solution." : " : pas solution.")), GS("Nombre de solutions dans la liste ?", n, M(n) + ".")],
traps: [TR(5 - n, "Tu as compté les nombres qui ne sont PAS solutions."), TR(L.filter((x) => { const v = a * x + b; return op.length === 2 ? v > c || v < c ? (op[0] === ">" ? v > c : v < c) : false : (op[0] === ">" ? v >= c : v <= c); }).length, "Attention au cas d'égalité : « " + (op.length === 2 ? "≥ / ≤ » inclut" : "> / < » exclut") + " l'égalité.")] }); },
() => { const a = pk([2, 3, 4, 5, 6, 8]), s = nz(-9, 9), op = pk([">", ">=", "<", "<="]), b = a * s + (R.rand() < 0.3 ? pk([1, 2, -1]) : 0), sol = b / a, ivs = op[0] === ">" ? [[sol, op === ">=", Infinity, false]] : [[-Infinity, false, sol, op === "<="]];
return QS("Résous " + M(a + "x " + OPT[op] + " " + nf(b)) + "." + SETQ, ivs, "On divise par " + M(a) + ", positif : le sens ne change pas. " + M("x " + OPT[op] + " " + fT(sol)) + ", " + M("S = " + IV(ivs)) + ".",
{ ctx: "ax-b", guide: [GS("Borne : " + M("\\frac{" + nf(b) + "}{" + a + "}") + " = ?" + FA, sol, M(fT(sol)) + "."), GSS("Ensemble des solutions ?", ivs, M(IV(ivs)) + ".")],
traps: [TS(op[0] === ">" ? [[-Infinity, false, sol, op === ">="]] : [[sol, op === "<=", Infinity, false]], "On divise par " + a + ", qui est positif : le sens de l'inégalité ne change pas."), TS(op[0] === ">" ? [[b - a, op === ">=", Infinity, false]] : [[-Infinity, false, b - a, op === "<="]], a + "x, c'est " + a + " × x : on divise par " + a + " (on ne soustrait pas).")] }); },
() => { const a = pk([2, 3, 4, 5]), b = nz(-9, 9), c = R.int(-10, 20), big = R.rand() < 0.5, op = big ? pk([">", ">="]) : pk(["<", "<="]), t = (c - b) / a;
if (Number.isInteger(t) && op.length === 1 && R.rand() < 0.5) return null;
const v = big ? (op === ">=" ? Math.ceil(t - 1e-9) : Math.floor(t + 1e-9) + 1) : op === "<=" ? Math.floor(t + 1e-9) : Math.ceil(t - 1e-9) - 1;
return QN("Quel est le " + (big ? "plus petit" : "plus grand") + " nombre entier solution de " + M(lin(a, b) + " " + OPT[op] + " " + c) + " ?", v, M(lin(a, b) + " " + OPT[op] + " " + c + " \\iff " + a + "x " + OPT[op] + " " + (c - b) + " \\iff x " + OPT[op] + " " + fT(t)) + ". " + (big ? "Le plus petit" : "Le plus grand") + " entier qui convient est " + M(v) + ".",
{ ctx: "entier", guide: [GS("Borne : " + M("x " + OPT[op] + " ?") + FA, t, M(fT(t)) + (Number.isInteger(t) ? (op.length === 2 ? " (incluse)." : " (exclue).") : ".")), GS((big ? "Plus petit" : "Plus grand") + " entier ?", v, M(v) + ".")],
traps: [TR(big ? v - 1 : v + 1, Number.isInteger(t) ? "L'inégalité est " + (op.length === 2 ? "large : " + t + " est solution." : "stricte : " + t + " n'est pas solution.") : "Vérifie avec x = " + (big ? v - 1 : v + 1) + " : ça ne marche pas.")] }); },
],
2: [
() => { const a = pk([2, 3, 4, 5]), s = nz(-8, 8), b = nz(-9, 9), c = -a * s + b, op = pk([">", ">=", "<", "<="]), ivs = signSet([[-a, b - c]], [], op);
return QS("Résous " + M(lin(-a, b) + " " + OPT[op] + " " + c) + "." + SETQ, ivs, M("-" + a + "x " + OPT[op] + " " + (c - b)) + ". On divise par " + M("-" + a) + ", négatif : on change le sens. " + M("x " + OPT[{ ">": "<", "<": ">", ">=": "<=", "<=": ">=" }[op]] + " " + s) + ", " + M("S = " + IV(ivs)) + ".",
{ ctx: "coef-negatif", guide: [GS("Après avoir retiré " + M(nf(b)) + " : " + M("-" + a + "x " + OPT[op] + " ?"), c - b, M(c - b) + "."), GS("On divise par " + M("-" + a) + " : borne ?", s, M(s) + " — et le sens de l'inégalité change."), GSS("Ensemble des solutions ?", ivs, M(IV(ivs)) + ".")],
traps: [TS(complement(ivs).map(([lo, li, hi, hi2]) => [lo, isFinite(lo) ? op.length === 2 : li, hi, isFinite(hi) ? op.length === 2 : hi2]), "On divise par un nombre négatif (−" + a + ") : le sens de l'inégalité change.")] }); },
() => { let a, c; do { a = nz(-6, 7); c = nz(-6, 7); } while (a === c); const s = nz(-7, 7), b = nz(-9, 9), d = (a - c) * s + b, op = pk([">", ">=", "<", "<="]), ivs = signSet([[a - c, b - d]], [], op);
return QS("Résous " + M(lin(a, b) + " " + OPT[op] + " " + lin(c, d)) + "." + SETQ, ivs, "On regroupe les " + M("x") + " à gauche : " + M(lin(a - c, 0) + " " + OPT[op] + " " + (d - b)) + (a - c < 0 ? " ; on divise par " + M(a - c) + ", négatif : le sens change" : "") + ". " + M("S = " + IV(ivs)) + ".",
{ ctx: "deux-membres", guide: [GS("Coefficient de " + M("x") + " après regroupement à gauche ?", a - c, M(nf(a) + " - " + par(c) + " = " + (a - c)) + "."), GS("Nombre à droite ?", d - b, M(nf(d) + " - " + par(b) + " = " + (d - b)) + "."), GSS("Ensemble des solutions ?", ivs, M(IV(ivs)) + ".")],
traps: [TS(signSet([[Math.abs(a - c), (a - c > 0 ? 1 : -1) * (b - d)]], [], op), a - c < 0 ? "Le coefficient " + (a - c) + " est négatif : on change le sens en divisant." : "Vérifie le sens."), TS(complement(ivs).map(([lo, li, hi, hi2]) => [lo, isFinite(lo) ? op.length === 2 : li, hi, isFinite(hi) ? op.length === 2 : hi2]), "C'est l'ensemble contraire.")] }); },
() => { const a = nz(-4, 4), right = R.rand() < 0.5, incl = R.rand() < 0.5, ivs = right ? [[a, incl, Infinity, false]] : [[-Infinity, false, a, incl]];
return QS("La droite graduée représente l'ensemble des solutions d'une inéquation (le crochet indique si " + M(a) + " est compris). Écris cet ensemble sous forme d'intervalle.", ivs, "Le trait part de " + M(a) + " vers la " + (right ? "droite" : "gauche") + " ; le crochet est tourné " + (incl ? "vers le trait : " + M(a) + " est compris" : "vers l'extérieur : " + M(a) + " est exclu") + ". " + M(IV(ivs)) + ".",
{ ctx: "droite-graduee", fig: rayFig(a, right, incl), guide: [GS("Le trait va-t-il vers la droite (1) ou vers la gauche (−1) ?", right ? 1 : -1, right ? "Vers la droite : jusqu'à " + M("+\\infty") + "." : "Vers la gauche : depuis " + M("-\\infty") + "."), GSS("Intervalle ?", ivs, M(IV(ivs)) + ".")],
traps: [TS(right ? [[-Infinity, false, a, incl]] : [[a, incl, Infinity, false]], "Regarde de quel côté de " + a + " va le trait.")], shownOk: true }); },
],
3: [
() => { const S = pk([["Un cinéma de Lille", "la séance", "la carte d'abonnement", "séances", "elle"], ["Une piscine de Grenoble", "l'entrée", "la carte annuelle", "entrées", "elle"], ["Un musée de Lyon", "la visite", "le pass", "visites", "il"]]), p = pk([8, 9, 10, 12]), r = pk([4, 5, 6, 7].filter((v) => v < p)), F = R.int(3, 12) * 5, t = F / (p - r), n = Math.floor(t + 1e-9) + 1;
return QN(S[0] + " propose deux tarifs : " + EUR(p) + " " + S[1] + ", ou " + S[2] + " à " + EUR(F) + " puis " + EUR(r) + " " + S[1] + ". À partir de combien " + (/^[aeiouéè]/.test(S[3]) ? "d'" : "de ") + S[3] + " " + S[2] + " est-" + S[4] + " strictement plus avantageu" + (S[4] === "il" ? "x" : "se") + " ?", n, "Avec " + M("n") + " " + S[3] + " : " + M(F + " + " + r + "n < " + p + "n \\iff " + F + " < " + (p - r) + "n \\iff n > " + fT(t)) + ". Le plus petit entier est " + M(n) + ".",
{ ctx: "tarifs", guide: [GS("Inéquation : " + M(F + " + " + r + "n < " + p + "n") + ". Après regroupement, " + M((p - r) + "n > ?"), F, M(F) + "."), GS("Borne " + M("n > ?") + FA, t, M(fT(t)) + "."), GS("Plus petit nombre entier ?", n, M(n) + (Number.isInteger(t) ? " (à " + t + ", les deux tarifs sont égaux : pas strictement plus avantageux)." : "."))],
traps: [TR(Math.floor(t + 1e-9), Number.isInteger(t) ? "Pour " + t + ", les deux tarifs sont égaux : il faut un de plus." : "Pour " + Math.floor(t) + ", la carte coûte encore plus cher : vérifie."), TR(Math.ceil(F / p), "Il faut comparer les deux tarifs, pas seulement le prix de la carte.")] }); },
() => { const n1 = R.int(6, 16), n2 = R.int(5, 16), goal = pk([10, 11, 12, 13, 14]), need = 3 * goal - n1 - n2; if (need <= 8 || need > 20) return null;
return QN("Inès a eu " + M(n1) + " et " + M(n2) + " sur 20 à ses deux premiers devoirs de mathématiques. Quelle note minimale doit-elle avoir au troisième pour que sa moyenne soit au moins de " + M(goal) + " ?", need, "Avec la note " + M("x") + " : " + M("\\frac{" + n1 + " + " + n2 + " + x}{3} \\ge " + goal + " \\iff " + (n1 + n2) + " + x \\ge " + 3 * goal + " \\iff x \\ge " + need) + ".",
{ ctx: "moyenne", guide: [GS("Total de points nécessaire sur les trois devoirs ?", 3 * goal, M("3 \\times " + goal + " = " + 3 * goal) + "."), GS("Note minimale ?", need, M(3 * goal + " - " + (n1 + n2) + " = " + need) + ".")],
traps: [TR(goal, "Avec " + goal + ", la moyenne n'atteint pas " + goal + " : les deux premières notes la tirent vers le bas (ou le haut)."), TR(2 * goal - n1 - n2 + goal - goal, "Il y a trois notes : on multiplie " + goal + " par 3.")] }); },
() => { const pc = pk([4, 5, 6]), km = pk([1.5, 2, 2.5]), B = R.int(20, 60), t = (B - pc) / km, n = Math.floor(t + 1e-9), C = pk(["Toulouse", "Marseille", "Nice", "Lyon"]);
if (Number.isInteger(t) && R.rand() < 0.5) return null;
return QN("À " + C + ", un taxi facture " + EUR(pc) + " de prise en charge puis " + EUR(km) + " par kilomètre. Avec " + EUR(B) + " au plus, quelle distance entière maximale (en km) peut-on parcourir ?", n, M(nf(pc) + " + " + nf(km) + "d \\le " + B + " \\iff d \\le " + fT(t) + (Number.isInteger(t) ? "" : " \\approx " + nf(+t.toFixed(2))))  + " : au plus " + M(n) + " km.",
{ ctx: "budget", guide: [GS("Budget restant après la prise en charge (€) ?", B - pc, M(B + " - " + pc + " = " + (B - pc)) + "."), GS("Nombre entier maximal de km ?", n, M(nf(B - pc) + " \\div " + nf(km) + (Number.isInteger(t) ? " = " : " \\approx ") + nf(+t.toFixed(2))) + " : " + M(n) + ".")],
traps: [TR(n + 1, "Avec " + (n + 1) + " km, on dépasse " + B + " € : on arrondit vers le bas."), TR(Math.floor(B / km), "N'oublie pas la prise en charge de " + pc + " €.")] }); },
],
};


const PROBA2 = {
1: [
() => { const S = pk([["qu'il pleuve demain à Brest", "qu'il ne pleuve pas"], ["que le TER Rouen–Paris soit en retard", "qu'il soit à l'heure"], ["qu'une graine de tournesol germe", "qu'elle ne germe pas"], ["qu'un client d'une boulangerie de Tours prenne un croissant", "qu'il n'en prenne pas"]]), p = pk([0.12, 0.15, 0.27, 0.35, 0.38, 0.42, 0.58, 0.63, 0.7, 0.85]);
return QN("La probabilité " + S[0] + " est " + M(nf(p)) + ". Quelle est la probabilité " + S[1] + " ?", r9(1 - p), "Évènement contraire : " + M("P(\\bar{A}) = 1 - P(A) = 1 - " + nf(p) + " = " + nf(r9(1 - p))) + ".",
{ ctx: "contraire", guide: [GS(M("1 - " + nf(p)) + " = ?", r9(1 - p), M(nf(r9(1 - p))) + ".")], traps: [TR(p, "C'est la probabilité de l'évènement lui-même ; on demande le contraire."), TR(r9(100 - p), "Une probabilité est entre 0 et 1 : on calcule 1 − " + nt(p) + ".")] }); },
() => { const r = R.int(3, 9), b = R.int(2, 8), v = R.int(1, 6), N = r + b + v, c = pk([["rouge", r], ["bleue", b], ["verte", v]]);
return QN("Un sac contient " + M(r) + " billes rouges, " + M(b) + " bleues et " + M(v) + " vertes. On tire une bille au hasard. Quelle est la probabilité qu'elle ne soit pas " + c[0] + " ?" + FA, (N - c[1]) / N, M("P(\\text{" + c[0] + "}) = " + FT(c[1], N)) + ", donc " + M("P(\\text{pas " + c[0] + "}) = 1 - " + FT(c[1], N) + " = " + FT(N - c[1], N)) + ".",
{ ctx: "contraire-sac", guide: [GS("Nombre total de billes ?", N, M(N) + "."), GS("Probabilité de tirer une bille " + c[0] + " ?" + FA, c[1] / N, M(FT(c[1], N)) + "."), GS("Probabilité de l'évènement contraire ?" + FA, (N - c[1]) / N, M(FT(N - c[1], N)) + ".")], traps: [TR(c[1] / N, "C'est la probabilité de tirer une bille " + c[0] + " ; on veut l'évènement contraire."), TR((N - c[1]) / c[1], "On divise par le nombre total de billes, " + N + ".")] }); },
() => { const ps = pk([[0.15, 0.4, 0.25], [0.1, 0.35, 0.3], [0.05, 0.45, 0.2], [0.22, 0.18, 0.4], [0.3, 0.12, 0.33]]), miss = r9(1 - ps[0] - ps[1] - ps[2]), k = R.int(0, 3), L = ps.slice(); L.splice(k, 0, null);
return QN("Une roue de loterie a quatre secteurs, notés 1 à 4. On connaît les probabilités : " + L.map((p, i) => M("P(" + (i + 1) + ") = " + (p === null ? "?" : nf(p)))).join(" ; ") + ". Calcule la probabilité manquante.", miss, "La somme des probabilités de toutes les issues vaut 1 : " + M("1 - " + ps.map(nf).join(" - ") + " = " + nf(miss)) + ".",
{ ctx: "loi", guide: [GS("Somme des trois probabilités connues ?", r9(1 - miss), M(nf(r9(1 - miss)))+ "."), GS("Probabilité manquante ?", miss, M("1 - " + nf(r9(1 - miss)) + " = " + nf(miss)) + ".")], traps: [TR(r9(1 - miss), "Ça, c'est la somme des probabilités connues ; il manque ce qu'il faut pour arriver à 1.")] }); },
],
2: [
() => { const E = pk([[["un dé équilibré à 6 faces", 6], [["obtenir un 6", 1], ["obtenir un nombre pair", 3], ["obtenir un multiple de 3", 2]]], [["une roue à 8 secteurs égaux numérotés de 1 à 8", 8], [["obtenir 8", 1], ["obtenir un nombre impair", 4], ["obtenir plus que 5", 3]]], [["une pièce équilibrée", 2], [["obtenir pile", 1]]]]), F = pk([[["un dé équilibré à 6 faces", 6], [["obtenir un 6", 1], ["obtenir un nombre premier", 3], ["obtenir moins que 3", 2]]], [["une pièce équilibrée", 2], [["obtenir face", 1]]], [["un dé équilibré à 4 faces", 4], [["obtenir 4", 1], ["obtenir 1 ou 2", 2]]]]);
if (E[0][0] === F[0][0]) return null;
const a = pk(E[1]), b = pk(F[1]), v = (a[1] * b[1]) / (E[0][1] * F[0][1]);
return QN("On lance " + E[0][0] + ", puis " + F[0][0] + ". Quelle est la probabilité d'" + a[0] + " avec le premier, puis d'" + b[0] + " avec le second ?" + FA, v, "Les deux épreuves sont indépendantes : on multiplie le long de la branche, " + M(FT(a[1], E[0][1]) + " \\times " + FT(b[1], F[0][1]) + " = " + FT(a[1] * b[1], E[0][1] * F[0][1])) + ".",
{ ctx: "independantes", guide: [GS("Probabilité de " + a[0] + " ?" + FA, a[1] / E[0][1], M(FT(a[1], E[0][1])) + "."), GS("Probabilité de " + b[0] + " avec " + F[0][0] + " ?" + FA, b[1] / F[0][1], M(FT(b[1], F[0][1])) + "."), GS("Produit ?" + FA, v, M(FT(a[1] * b[1], E[0][1] * F[0][1])) + ".")], traps: [TR(a[1] / E[0][1] + b[1] / F[0][1], "Pour « … puis … », on multiplie (on n'additionne pas).")] }); },
() => { const r = R.int(3, 7), b = R.int(2, 6), N = r + b, v = (r * (r - 1)) / (N * (N - 1)), C = pk(["rouges", "noires", "jaunes"]);
return QN("Une urne contient " + M(r) + " boules " + C + " et " + M(b) + " blanches. On tire deux boules successivement, sans remise. Quelle est la probabilité d'obtenir deux boules " + C + " ?" + FA, v, M(FT(r, N) + " \\times " + FT(r - 1, N - 1) + " = " + FT(r * (r - 1), N * (N - 1))) + " : au second tirage, il reste " + M(N - 1) + " boules dont " + M(r - 1) + " " + C + ".",
{ ctx: "sans-remise", guide: [GS("Probabilité au 1er tirage ?" + FA, r / N, M(FT(r, N)) + "."), GS("Au 2e tirage (une boule " + C.replace(/s$/, "") + " en moins) ?" + FA, (r - 1) / (N - 1), M(FT(r - 1, N - 1)) + "."), GS("Produit ?" + FA, v, M(FT(r * (r - 1), N * (N - 1))) + ".")], traps: [TR((r * r) / (N * N), "Sans remise, il reste " + (N - 1) + " boules au second tirage, dont " + (r - 1) + " " + C + "."), TR(r / N + (r - 1) / (N - 1), "Le long d'une branche, on multiplie.")] }); },
() => { const r = R.int(2, 7), b = R.int(2, 7), N = r + b, v = (2 * r * b) / (N * N);
if (r === b) return null;
return QN("Une urne contient " + M(r) + " jetons verts et " + M(b) + " jetons orange. On tire un jeton, on le remet, puis on en tire un second. Quelle est la probabilité d'obtenir deux jetons de couleurs différentes ?" + FA, v, "Deux chemins : vert puis orange, et orange puis vert. " + M(FT(r, N) + " \\times " + FT(b, N) + " + " + FT(b, N) + " \\times " + FT(r, N) + " = " + FT(2 * r * b, N * N)) + ".",
{ ctx: "deux-chemins", guide: [GS("Probabilité de « vert puis orange » ?" + FA, (r * b) / (N * N), M(FT(r * b, N * N)) + "."), GS("Combien de chemins donnent deux couleurs différentes ?", 2, "Deux : VO et OV."), GS("Probabilité totale ?" + FA, v, M(FT(2 * r * b, N * N)) + ".")], traps: [TR((r * b) / (N * N), "Il y a deux chemins : vert puis orange ET orange puis vert."), TR((2 * r * b) / (N * (N - 1)), "Avec remise, il y a toujours " + N + " jetons au second tirage.")] }); },
],
3: [
() => { const pa = pk([0.3, 0.35, 0.4, 0.45, 0.5, 0.6]), pb = pk([0.2, 0.25, 0.3, 0.4, 0.5]), pi = pk([0.05, 0.1, 0.15].filter((x) => x < Math.min(pa, pb))), v = r9(pa + pb - pi), S = pk(["Dans un lycée de Poitiers, on choisit un élève au hasard. A : « il pratique un sport en club » ; B : « il joue d'un instrument ».", "On choisit au hasard un abonné d'une médiathèque d'Amiens. A : « il emprunte des romans » ; B : « il emprunte des BD ».", "On choisit au hasard un client d'un camping des Landes. A : « il loue un vélo » ; B : « il loue un kayak »."]);
return QN(S + " On sait que " + M("P(A) = " + nf(pa)) + ", " + M("P(B) = " + nf(pb)) + " et " + M("P(A \\cap B) = " + nf(pi)) + ". Calcule " + M("P(A \\cup B)") + ".", v, M("P(A \\cup B) = P(A) + P(B) - P(A \\cap B) = " + nf(pa) + " + " + nf(pb) + " - " + nf(pi) + " = " + nf(v)) + ".",
{ ctx: "reunion", guide: [GS(M("P(A) + P(B)") + " = ?", r9(pa + pb), M(nf(r9(pa + pb)))+ "."), GS("On retire l'intersection, comptée deux fois : " + M("P(A \\cup B)") + " = ?", v, M(nf(v)) + ".")], traps: [TR(r9(pa + pb), "Les éléments de A ∩ B sont comptés deux fois : on retire P(A ∩ B)."), TR(r9(pa + pb + pi), "On retire P(A ∩ B), on ne l'ajoute pas.")] }); },
() => { const [deck, A, nA, B, nB, nI] = pk([[32, "un cœur", 8, "un roi", 4, 1], [32, "une carte rouge", 16, "un as", 4, 2], [32, "une figure (valet, dame ou roi)", 12, "un pique", 8, 3], [52, "un cœur", 13, "un roi", 4, 1], [52, "une figure (valet, dame ou roi)", 12, "un trèfle", 13, 3]]), v = (nA + nB - nI) / deck;
return QN("On tire une carte au hasard dans un jeu de " + deck + " cartes. Quelle est la probabilité de tirer " + A + " ou " + B + " ?" + FA, v, M("P = \\frac{" + nA + "}{" + deck + "} + \\frac{" + nB + "}{" + deck + "} - \\frac{" + nI + "}{" + deck + "} = " + FT(nA + nB - nI, deck)) + " (" + (nI === 1 ? "la carte qui est les deux à la fois est comptée une seule fois" : "les " + nI + " cartes qui sont les deux à la fois sont comptées une seule fois") + ").",
{ ctx: "cartes", guide: [GS("Nombre de cartes qui sont " + A + " ?", nA, M(nA) + "."), GS("Nombre de cartes qui sont à la fois " + A + " et " + B + " ?", nI, M(nI) + "."), GS("Nombre de cartes favorables (sans compter deux fois) ?", nA + nB - nI, M(nA + " + " + nB + " - " + nI + " = " + (nA + nB - nI)) + "."), GS("Probabilité ?" + FA, v, M(FT(nA + nB - nI, deck)) + ".")],
traps: [TR((nA + nB) / deck, "Les cartes qui sont à la fois " + A + " et " + B + " sont comptées deux fois."), TR(nI / deck, "« ou » : l'une, l'autre ou les deux (c'est la réunion, pas l'intersection).")] }); },
() => { const pa = pk([0.4, 0.45, 0.5, 0.55, 0.6]), pb = pk([0.3, 0.35, 0.45, 0.5]), pi = pk([0.1, 0.15, 0.2, 0.25].filter((x) => x < Math.min(pa, pb))), pu = r9(pa + pb - pi);
return QN("Pour deux évènements " + M("A") + " et " + M("B") + ", on sait que " + M("P(A) = " + nf(pa)) + ", " + M("P(B) = " + nf(pb)) + " et " + M("P(A \\cup B) = " + nf(pu)) + ". Calcule " + M("P(A \\cap B)") + ".", pi, M("P(A \\cap B) = P(A) + P(B) - P(A \\cup B) = " + nf(pa) + " + " + nf(pb) + " - " + nf(pu) + " = " + nf(pi)) + ".",
{ ctx: "intersection", guide: [GS(M("P(A) + P(B)") + " = ?", r9(pa + pb), M(nf(r9(pa + pb)))+ "."), GS(M("P(A \\cap B)") + " = ?", pi, M(nf(r9(pa + pb)) + " - " + nf(pu) + " = " + nf(pi)) + ".")], traps: [TR(r9(pa * pb), "On ne sait pas si A et B sont indépendants : on utilise P(A ∪ B) = P(A) + P(B) − P(A ∩ B)."), TR(r9(pa + pb + pu), "On isole P(A ∩ B) : P(A) + P(B) − P(A ∪ B).")] }); },
],
};




const PR = (ctx, q, parts, hints, sol) => ({ ctx, q, hints, sol, parts: parts.map(([label, value, round]) => ({ label, spec: Object.assign({ kind: "value", value: r9(value) }, round ? { round } : {}) })) });
const rdv = (v, s) => r9(Math.round(r9(v / s)) * s);
const nett = (v, s) => Math.abs((r9(v / s) % 1) - 0.5) > 0.02;
const et = (v) => eu(v).replace(/\\,/g, " ").replace("{,}", ",");
const fx = (v) => { const d = den(v); return d > 1 && d <= 400 ? Math.round(v * d) + "/" + d : nt(v); };
const VL = ["Nantes", "Rennes", "Lille", "Bordeaux", "Toulouse", "Strasbourg", "Lyon", "Montpellier", "Dijon", "Clermont-Ferrand", "Orléans", "Amiens"];
const PROBA2P = [() => {
const cx = pk(["de", "urne", "sondage", "qcm"]);
if (cx === "de") {
const n = pk([6, 8, 10, 12, 20]), sup = R.rand() < 0.5; let k, f;
if (sup) { k = R.int(Math.ceil(n / 2) + 1, n - 1); f = n - k + 1; } else { k = pk([3, 4, 5].filter((m) => Math.floor(n / m) >= 2)); f = Math.floor(n / k); }
const p = f / n, a = p * p, b = (1 - p) * (1 - p), c = 1 - b, lab = sup ? "un nombre supérieur ou égal à " + k : "un multiple de " + k, jeu = pk(["Pour un jeu de société", "Pour un jeu de rôle", "Pendant une partie de jeu de plateau"]);
return PR(cx, jeu + ", on lance deux fois un dé équilibré à " + n + " faces numérotées de 1 à " + n + ". On note S l'évènement « obtenir " + lab + " » à un lancer.",
[["a) P(S aux deux lancers)" + FA, a], ["b) P(S à aucun des deux lancers)" + FA, b], ["c) P(S au moins une fois)" + FA, c]],
["À un lancer : " + f + " issues favorables sur " + n + ".", "« Au moins une fois » est le contraire de « aucune fois »."],
"À un lancer, " + M("P(S) = " + FT(f, n)) + ". a) Les lancers sont indépendants : " + M(FT(f, n) + " \\times " + FT(f, n) + " = " + fT(a)) + " ; b) " + M(fT(1 - p) + " \\times " + fT(1 - p) + " = " + fT(b)) + " ; c) contraire de b) : " + M("1 - " + fT(b) + " = " + fT(c)) + ".");
}
if (cx === "urne") {
const [cont, sg1, pl, f1, f2, a1, a2, fem, sorte] = pk([["Un sac", "bille", "billes", "rouges", "bleues", "rouge", "bleue", true, "couleur"], ["Une trousse", "feutre", "feutres", "noirs", "verts", "noir", "vert", false, "couleur"], ["Une boîte", "chocolat", "chocolats", "noirs", "au lait", "noir", "au lait", false, "sorte"], ["Un bocal", "bonbon", "bonbons", "à la fraise", "à la menthe", "à la fraise", "à la menthe", false, "sorte"]]);
let r, v; do { r = R.int(3, 8); v = R.int(2, 7); } while (r + v > 12 || r === v);
const N = r + v, a = (r * (r - 1)) / (N * (N - 1)), b = (r * (r - 1) + v * (v - 1)) / (N * (N - 1)), c = 1 - a, un = fem ? "une" : "un";
return PR(cx, cont + " contient " + r + " " + pl + " " + f1 + " et " + v + " " + pl + " " + f2 + ". On tire au hasard " + un + " " + sg1 + ", on " + (fem ? "la" : "le") + " garde, puis on en tire " + un + " second" + (fem ? "e" : "") + " (tirage sans remise).",
[["a) P(deux " + pl + " " + f1 + ")" + FA, a], ["b) P(deux " + pl + " de la même " + sorte + ")" + FA, b], ["c) P(au moins " + un + " " + sg1 + " " + a2 + ")" + FA, c]],
["Sans remise : au second tirage, il reste " + (N - 1) + " " + pl + ".", "« Au moins " + un + " " + a2 + " » est le contraire de « deux " + f1 + " »."],
"a) " + M("\\frac{" + r + "}{" + N + "} \\times \\frac{" + (r - 1) + "}{" + (N - 1) + "} = " + fT(a)) + " ; b) on ajoute « deux " + f2 + " » : " + M(fT(a) + " + \\frac{" + v + "}{" + N + "} \\times \\frac{" + (v - 1) + "}{" + (N - 1) + "} = " + fT(b)) + " ; c) " + M("1 - " + fT(a) + " = " + fT(c)) + ".");
}
if (cx === "sondage") {
const N = pk([200, 250, 400, 500]), [e1, e2] = pk([["pratique un sport en club", "joue d'un instrument de musique"], ["lit au moins un livre par mois", "va au cinéma au moins une fois par mois"], ["a un abonnement de bus ou de TER", "vient au lycée à vélo au moins une fois par semaine"], ["est inscrit à l'association sportive", "fait partie de la chorale"]]);
let a, b, c; do { a = R.int(Math.round(N * 0.2), Math.round(N * 0.55)); b = R.int(Math.round(N * 0.15), Math.round(N * 0.5)); c = R.int(Math.round(N * 0.05), Math.round(N * 0.15)); } while (c >= Math.min(a, b) || a + b - c >= N || a === b);
const u = a + b - c;
return PR(cx, "Dans un lycée de " + pk(VL) + ", on interroge " + N + " élèves. Soit A : « l'élève " + e1 + " » et B : « l'élève " + e2 + " ». " + a + " élèves sont dans A, " + b + " dans B, et " + c + " dans les deux. On choisit un de ces élèves au hasard.",
[["a) P(A ∩ B) (en décimal)", c / N], ["b) P(A ∪ B) (en décimal)", u / N], ["c) P(ni A ni B) (en décimal)", 1 - u / N]],
["P(A ∪ B) = P(A) + P(B) − P(A ∩ B) : les élèves des deux groupes ne sont comptés qu'une fois.", "« Ni A ni B » est le contraire de « A ou B »."],
"a) " + M("\\frac{" + c + "}{" + N + "} = " + nf(c / N)) + " ; b) " + M(nf(a / N) + " + " + nf(b / N) + " - " + nf(c / N) + " = " + nf(u / N)) + " ; c) " + M("1 - " + nf(u / N) + " = " + nf(r9(1 - u / N))) + ".");
}
const k = pk([3, 4, 5]), n = pk([2, 3]), q = (k - 1) / k, a = Math.pow(1 / k, n), b = Math.pow(q, n), c = 1 - b, quiz = pk(["un QCM de SVT", "un quiz de culture générale", "un QCM d'histoire-géographie", "un jeu télévisé"]);
return PR(cx, "Dans " + quiz + ", chaque question propose " + k + " réponses dont une seule est juste. Sans réfléchir, " + pk(["Hugo", "Léa", "Nathan", "Manon", "Yanis", "Chloé"]) + " répond au hasard à " + n + " questions (réponses indépendantes).",
[["a) P(" + (n === 2 ? "les deux" : "les trois") + " réponses justes)" + FA, a], ["b) P(aucune réponse juste)" + FA, b], ["c) P(au moins une réponse juste)" + FA, c]],
["Pour une question : P(juste) = 1/" + k + ", P(fausse) = " + (k - 1) + "/" + k + ".", "On multiplie le long d'une branche ; « au moins une » est le contraire de « aucune »."],
"a) " + M("\\left(\\frac{1}{" + k + "}\\right)^{" + n + "} = " + fT(a)) + " ; b) " + M("\\left(\\frac{" + (k - 1) + "}{" + k + "}\\right)^{" + n + "} = " + fT(b)) + " ; c) " + M("1 - " + fT(b) + " = " + fT(c)) + ".");
}];
Object.assign(S, { pk, nz, g2, r9, grp, nf, nt, eu, EUR, PC, par, FT, den, fT, sg, lin, linE, OPT, IV, show, keepT, mk, QN, QP, QSet, QS, GP, GSS, GSet, TP, TS, TSet, TR, FA, SETQ, P, uid, svg, tx, ln, vecGrid, treeFig, signTable, rayFig, fval, signSet, facT, facS, facZ, zero, complement, twoFac, INEQ1, PROBA2, PR, rdv, nett, et, fx, VL, PROBA2P });
})(FR2NDE);

