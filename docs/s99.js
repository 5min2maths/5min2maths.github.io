







(function () {
if (typeof VARX === "undefined" || typeof TRX === "undefined") return;
const { r6, fT, fS, QN, QX, QSet, QP, QS, GR, GX, GSet, GP, TX } = TRX;
const pk = (a) => a[Math.floor(R.rand() * a.length)];
const ri = (a, b) => R.int(a, b), nz = (a, b) => R.nz(a, b);
const TR = (v, m) => ({ v, m }), TP = (vals, m) => ({ spec: { kind: "pair", values: vals.map(r6) }, m });
const g2 = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
const pt = (n, x, y) => n + "(" + fT(x) + " \\,;\\, " + fT(y) + ")";
const par = (v) => (v < 0 ? "(" + fT(v) + ")" : fT(v));

const tm = (c, v, first) => { c = r6(c); if (!c) return ""; const a = Math.abs(c); return (c < 0 ? (first ? "-" : " - ") : first ? "" : " + ") + (a === 1 && v ? "" : fT(a)) + v; };
const lin = (a, b) => tm(a, "x", true) + tm(b, "y", !a);
const red = (m, h) => "y = " + ((tm(m, "x", true) + tm(h, "", !m)) || "0");
const exS = (m, h) => { m = r6(m); h = r6(h); const s = (m ? (m === 1 ? "x" : m === -1 ? "-x" : Number.isInteger(m) ? fS(m) + "x" : "(" + fS(m) + ")*x") : "") + (h ? (h < 0 ? " - " + fS(-h) : (m ? " + " : "") + fS(h)) : ""); return s || "0"; };
const cerT = (a, b, r2) => "(" + (a ? "x" + tm(-a, "", false) : "x") + ")^2 + (" + (b ? "y" + tm(-b, "", false) : "y") + ")^2 = " + fT(r2);
const devT = (p, q, c) => "x^2 + y^2" + tm(p, "x", false) + tm(q, "y", false) + tm(c, "", false) + " = 0";
const TRIP = [[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13]];
const choose = (q, opts, sol, o) => { const k = opts.findIndex((x) => x[1]) + 1;
const x = QN(q + opts.map((x, i) => "<br><b>" + (i + 1) + ")</b>&nbsp; " + x[0]).join("") + "<br>Tape le numéro de la bonne proposition.", k, sol + " C'est la proposition " + k + ".",
{ ctx: o.ctx, guide: (o.guide || []).concat([GR("Numéro de la bonne proposition ?", k, k + ") " + opts[k - 1][0] + ".")]), traps: opts.map((x, i) => (x[1] ? null : TR(i + 1, x[2]))).filter(Boolean) });
return Object.assign(x, { choix: opts.length, shownOk: true }); };
const L13 = {}, T13 = {}, C13L = {};

const C13 = (f) => () => { const q = f(); return q ? Object.assign({}, q, { co: [13] }) : q; };
const add = (id, lv, fns) => { (L13[id] = L13[id] || {})[lv] = C13(() => { for (let t = 0; t < 14; t++) { let q = null; try { q = pk(fns)(); } catch (e) { q = null; } if (q) return q; } return GEN[id](lv); }); };
const pool = (id, lv) => [() => GEN[id](lv)].concat(((typeof VAR !== "undefined" && VAR[id] && VAR[id][lv]) || []).filter((f) => !f.co), ((VARX[id] && VARX[id][lv]) || []).filter((f) => !f.co));

const old = (id, lv, ctxs) => () => { const fs = pool(id, lv), hit = (c) => ctxs.some((x) => (x.endsWith("*") ? String(c || "").startsWith(x.slice(0, -1)) : x === c));
for (let t = 0; t < 60; t++) { let q = null; try { q = pk(fs)(); } catch (e) { q = null; } if (q && hit(q.ctx)) return q; } return null; };

const oldT = (id, lv, re, ctx) => () => { const fs = pool(id, lv);
for (let t = 0; t < 200; t++) { let q = null; try { q = pk(fs)(); } catch (e) { q = null; } if (q && !q.ctx && re.test(String(q.q))) return Object.assign({}, q, { ctx }); } return null; };




const __reg = (__ks, __ts) => {

globalThis.NO13 = (id, lv) => (L13[id] && L13[id][lv] ? L13[id][lv]() : null);
globalThis.PRET13 = (globalThis.PRET13 || []).concat(__ks);
for (const id of __ks) for (const lv of [1, 2, 3]) { const f = () => NO13(id, lv); f.co = [13]; f.only = true; VARX[id] = VARX[id] || {}; VARX[id][lv] = (VARX[id][lv] || []).concat([f]); }
const prof13 = () => { const p = typeof state !== "undefined" && state && state.profile; return !!(p && p.system === "CH" && p.track !== "mp" && p.grade === 13); };

const getter = (O, id, v13) => { if (!O) return; const d0 = Object.getOwnPropertyDescriptor(O, id), prev = () => (d0 ? (d0.get ? d0.get.call(O) : d0.value) : undefined);
Object.defineProperty(O, id, { configurable: true, enumerable: true, get: () => (prof13() ? v13 : prev()), set: (v) => Object.defineProperty(O, id, { value: v, writable: true, configurable: true, enumerable: true }) }); };
for (const id of __ts) { if (typeof TECH !== "undefined") getter(TECH, id, T13[id]); if (typeof COMPS !== "undefined" && C13L[id]) getter(COMPS, id, C13L[id]); }
};
globalThis.C2C13 = { r6, fT, fS, QN, QX, QSet, QP, QS, GR, GX, GSet, GP, TX, pk, ri, nz, TR, TP, g2, pt, par, tm, lin, red, exS, cerT, devT, TRIP, choose, L13, T13, C13L, C13, add, pool, old, oldT, __reg };
})();

