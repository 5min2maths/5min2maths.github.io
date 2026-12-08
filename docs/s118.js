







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




const __reg = (__ks, __ts) => {

globalThis.NO15 = (id, lv) => (L15[id] && L15[id][lv] ? L15[id][lv]() : null);
globalThis.PRET15 = (globalThis.PRET15 || []).concat(__ks.filter((id) => GEN[id]));
for (const id of __ks) { if (!GEN[id]) continue; for (const lv of [1, 2, 3]) { const f = () => NO15(id, lv); f.co = [15]; f.only = true; VARX[id] = VARX[id] || {}; VARX[id][lv] = (VARX[id][lv] || []).concat([f]); } }

const getter = (O, id, v15) => { if (!O) return; const d0 = Object.getOwnPropertyDescriptor(O, id), prev = () => (d0 ? (d0.get ? d0.get.call(O) : d0.value) : undefined);
Object.defineProperty(O, id, { configurable: true, enumerable: true, get: () => (prof15() ? v15 : prev()), set: (v) => Object.defineProperty(O, id, { value: v, writable: true, configurable: true, enumerable: true }) }); };
for (const id of __ts) { if (typeof TECH !== "undefined") getter(TECH, id, T15[id]); if (typeof COMPS !== "undefined" && C15L[id]) getter(COMPS, id, C15L[id]); }
};
globalThis.C34C15 = { r6, fT, fS, QN, QR, QX, QSet, QP, GR, GX, GSet, GP, TX, pk, ri, nz, TR, TSt, TP, sg, nb2, piS, piT, P2, lin, Cb, mX, mul, det, choose, L15, T15, C15L, prof15, C15, add, pool, old, sok, ren, __reg };
})();

