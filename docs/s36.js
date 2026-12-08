










const CH4C = {};
(function (S) {
if (typeof NOTIONS === "undefined" || typeof GEN === "undefined") return;

const pk = (a) => a[Math.floor(R.rand() * a.length)];
const nz = (a, b) => { let v; do v = R.int(a, b); while (v === 0); return v; };
const r6 = (v) => +(+v).toFixed(9);
const den = (v) => { for (let d = 1; d <= 400; d++) if (Math.abs(v * d - Math.round(v * d)) < 1e-7) return d; return 0; };

const c1v = (c) => (c === 1 ? "" : c === -1 ? "-" : String(c));
const fT = (v) => { v = r6(v); const d = den(v); if (d === 1 || !d || d > 60) return nb(v); const n = Math.round(v * d); return (n < 0 ? "-" : "") + "\\frac{" + Math.abs(n) + "}{" + d + "}"; };

const fS = (v) => { v = r6(v); const d = den(v); if (d === 1) return String(Math.round(v)); if (!d) return String(v); return Math.round(v * d) + "/" + d; };
const par = (v) => (v < 0 ? "(" + fT(v) + ")" : fT(v));
const sg = (v) => (v < 0 ? " - " + fT(-v) : " + " + fT(v));
const P2 = (cs, x = "x") => poly(ptrim(cs), x);

const tp = (cs, x = "x") => { cs = ptrim(cs); const d = cs.length - 1; let o = "";
cs.forEach((c, i) => { const p = d - i; if (!c) return; const a = Math.abs(c), co = p === 0 ? fS(a) : a === 1 ? "" : Number.isInteger(r6(a)) ? fS(a) : "(" + fS(a) + ")";
const t = co + (p === 0 ? "" : p === 1 ? x : x + "^" + p); o += o === "" ? (c < 0 ? "-" : "") + t : (c < 0 ? " - " : " + ") + t; });
return o || "0"; };
const dP = (cs) => cs.slice(0, -1).map((c, i) => c * (cs.length - 1 - i));
const pv = (cs, x) => cs.reduce((a, c) => a * x + c, 0);
const mT = (c, n, x = "x") => (n === 0 ? fT(c) : (c === 1 ? "" : c === -1 ? "-" : fT(c)) + (n === 1 ? x : x + "^{" + n + "}"));
const mS = (c, n, x = "x") => (n === 0 ? fS(c) : (c === 1 ? "" : c === -1 ? "-" : Number.isInteger(r6(c)) ? fS(c) : "(" + fS(c) + ")") + (n === 1 ? x : x + "^" + n));
const lin = (a, b, x = "x") => P2([a, b], x);
const linS = (a, b, x = "x") => tp([a, b], x);
const ftex = (cs) => M("f(x) = " + P2(cs));
const dT = (v, k = 4) => nb(+(+v).toFixed(k));
const dS = (v, k = 4) => String(+(+v).toFixed(k)).replace(".", ",");
const kx = (k, x = "x") => (k === 1 ? x : k === -1 ? "-" + x : k + x);
const cS = (c) => (c === 1 ? "" : c === -1 ? "-" : Number.isInteger(r6(c)) ? fS(c) + "*" : "(" + fS(c) + ")*");
const cT = (c) => (c === 1 ? "" : c === -1 ? "-" : fT(c));

const piT = (c) => { c = r6(c); const d = den(c), n = Math.round(c * d); if (d === 1) return (n === 1 ? "" : n === -1 ? "-" : n) + "\\pi"; return (n < 0 ? "-" : "") + "\\frac{" + (Math.abs(n) === 1 ? "" : Math.abs(n)) + "\\pi}{" + d + "}"; };
const piS = (c) => { c = r6(c); const d = den(c), n = Math.round(c * d); return (n === 1 ? "" : n === -1 ? "-" : n) + "π" + (d === 1 ? "" : "/" + d); };
const Cb = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i; return Math.round(r); };

const PL = (fns, pts, o = {}) => { const yr = o.yr || [-6, 6]; return FIG.plot(fns, pts || [], Object.assign({ numbers: true, xr: [-6, 6], yr: [-6, 6], maxH: 300 }, yr[1] - yr[0] > 11 ? { step: 2 } : {}, o)); };

const shade = (f, g, a, b) => { const Q = []; for (let i = 0; i <= 40; i++) { const x = a + ((b - a) * i) / 40; Q.push([x, f(x)]); } for (let i = 40; i >= 0; i--) { const x = a + ((b - a) * i) / 40; Q.push([x, g(x)]); } return Q; };
const z0 = () => 0;
const yrOf = (fs, a, b) => { let lo = 0, hi = 0; for (const f of fs) for (let i = 0; i <= 60; i++) { const y = f(a + ((b - a) * i) / 60); if (isFinite(y)) { lo = Math.min(lo, y); hi = Math.max(hi, y); } } return [Math.floor(lo) - 1, Math.ceil(hi) + 1]; };

const lawT = (xs, ps) => M("\\begin{array}{c|" + "c".repeat(xs.length) + "} x_i & " + xs.map((x) => (typeof x === "string" ? x : fT(x))).join(" & ") + " \\\\ \\hline P(X = x_i) & " + ps.map((p) => (typeof p === "string" ? p : dT(p))).join(" & ") + " \\end{array}");
const RND = { 1: "arrondi à l'unité", 10: "arrondi à la dizaine", 0.1: "arrondi au dixième", 0.01: "arrondi au centième", 0.001: "arrondi au millième", 0.0001: "arrondi au dix-millième" };
const rd = (v, r) => +(Math.round(v / r) * r).toFixed(6);

const keepT = (spec, traps) => { const seen = new Set(), tol = Math.max(spec.round || 0, 1e-9); return (traps || []).filter((tr) => {
if (!tr) return false;
if (tr.e) { try { const t = Expr.parse(tr.e); if (Expr.equivalent(t, Expr.parse(spec.expr))) return false; if (seen.has(tr.e)) return false; seen.add(tr.e); return true; } catch (e) { return false; } }
if (tr.s) { if (spec.kind !== "set" || !tr.s.every(isFinite)) return false; const k = tr.s.map(r6).sort().join(";"); if (seen.has(k) || checkAnswer(spec, tr.s.map((v) => String(r6(v))).join(" ; ")).status === "correct") return false; seen.add(k); return true; }
if (spec.kind !== "value") return false;
const k = spec.round ? Math.round(tr.v / spec.round) : r6(tr.v);
if (!isFinite(tr.v) || Math.abs(tr.v - spec.value) <= tol || seen.has(k)) return false; seen.add(k); return true; }); };


const vis = (t) => t.replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, (m, a, b) => (a.length > b.length ? a : b)).replace(/\\[a-zA-Z]+/g, "x").replace(/\\[,;!]|[{}\s]/g, "");
const cut = (t) => { const out = []; let d = 0, last = 0;
for (let i = 0; i < t.length; i++) { const c = t[i];
if (c === "{") d++; else if (c === "}") d--; else if (t.startsWith("\\left", i)) d++; else if (t.startsWith("\\right", i)) d--;
else if (d === 0 && i > last + 1) { const m = /^ (=|\\iff|\\approx) /.exec(t.slice(i)); if (m) { out.push(t.slice(last, i)); last = i + 1; i += m[0].length - 2; } } }
out.push(t.slice(last)); return out; };
const wrapM = (h) => (typeof h !== "string" ? h : h.replace(/\\\((.*?)\\\)/g, (m, t) => { if (/\\begin/.test(t) || vis(t).length <= 22) return m; const ps = cut(t); if (ps.length < 2) return m;
const ch = []; let cur = ""; for (const p of ps) { if (cur && vis(cur + p).length > 22) { ch.push(cur); cur = p; } else cur = cur ? cur + " " + p : p; } ch.push(cur);
return ch.map((c) => "\\(" + c + "\\)").join(" "); }));
const mk = (q, spec, sol, o) => { const x = { q: wrapM(q), spec, sol: wrapM(sol), guide: (o.guide || []).map((g) => Object.assign({}, g, { ask: wrapM(g.ask), sol: wrapM(g.sol) })), ctx: o.ctx, traps: keepT(spec, o.traps) }; if (o.fig) x.fig = o.fig; if (o.canon) x.canon = o.canon; return x; };
const QN = (q, value, sol, o) => mk(q, { kind: "value", value }, sol, o);


const tie = (v, r) => { const k = +(v / r).toFixed(6); return r && Math.abs(k - Math.floor(k) - 0.5) < 1e-6 ? +((Math.floor(k) + 1) * r).toFixed(10) : v; };
const QR = (q, value, round, sol, o) => mk(q, { kind: "value", value: tie(value, round), round }, sol, o);
const QPi = (q, c, sol, o) => mk(q, { kind: "value", value: c * Math.PI }, sol, Object.assign({ canon: piS(c) }, o));
const QX = (q, expr, sol, o) => mk(q, Object.assign({ kind: "expr", expr }, o.pos ? { pos: true } : {}), sol, Object.assign({ canon: expr }, o));
const QSet = (q, vals, sol, o) => mk(q, { kind: "set", values: [...new Set(vals.map(r6))].sort((a, b) => a - b) }, sol, o);
const GX = (ask, expr, sol, pos) => ({ ask, spec: Object.assign({ kind: "expr", expr }, pos ? { pos: true } : {}), sol });
const GSet = (ask, vals, sol) => ({ ask, spec: { kind: "set", values: [...new Set(vals.map(r6))].sort((a, b) => a - b) }, sol });
const GPi = (ask, c, sol) => GS(ask, c * Math.PI, sol);
const TX = (e, m) => ({ e, m });
const TSt = (s, m) => ({ s, m });
const TR = TRAP;
const P = (q, parts, hints, sol, fig) => ({ fig, q, sol: wrapM(sol), parts: parts.map(([label, value, round]) => ({ label, spec: Object.assign({ kind: "value", value }, round ? { round } : {}) })), hints });


const PR = {
1: [
() => { const a = pk([3, 6, 9, -3, -6]), b = pk([2, 4, 6, 8, -2, -4, -6]), c = nz(-7, 7), cs = [a, b, c], F = [a / 3, b / 2, c, 0];
return QX("Donne la primitive " + M("F") + " de " + ftex(cs) + " qui vérifie " + M("F(0) = 0") + ".", tp(F),
M("F(x) = " + P2(F)) + ". Chaque terme " + M("a x^n") + " devient " + M("\\frac{a}{n + 1} x^{n + 1}") + " ; avec " + M("F(0) = 0") + ", pas de constante. Vérifie : " + M("F'(x) = f(x)") + ".",
{ ctx: "polynome", guide: [GX("Primitive de " + M(mT(a, 2)) + " ?", mS(a / 3, 3), M(mT(a / 3, 3)) + "."), GX("Primitive de " + M(mT(b, 1)) + " ?", mS(b / 2, 2), M(mT(b / 2, 2)) + "."), GX(M("F(x)") + " (avec " + M("F(0) = 0") + ") ?", tp(F), M(P2(F)) + ".")],
traps: [TX(tp(dP(cs)), "Ça, c'est la dérivée de f. Une primitive F vérifie F' = f : l'exposant augmente."), TX(tp([a, b, c, 0]), "L'exposant augmente de 1, et on divise par le nouvel exposant."), TX(tp([3 * a, 2 * b, c, 0]), "On divise par le nouvel exposant, on ne multiplie pas.")] }); },
() => { const cs = [nz(-3, 3), nz(-5, 5), nz(-6, 6), R.int(2, 9)], f = dP(cs);
return QX("La fonction " + M("F(x) = " + P2(cs)) + " est une primitive de " + M("f") + ". Donne " + M("f(x)") + ".", tp(f),
"Par définition " + M("F' = f") + ", donc " + M("f(x) = F'(x) = " + P2(f)) + ". La constante " + M(cs[3]) + " disparaît en dérivant.",
{ ctx: "verifier", guide: [GX("Dérivée de " + M(mT(cs[0], 3)) + " ?", mS(3 * cs[0], 2), M(mT(3 * cs[0], 2)) + "."), GX(M("f(x) = F'(x)") + " ?", tp(f), M(P2(f)) + ".")],
traps: [TX(tp([cs[0] / 4, cs[1] / 3, cs[2] / 2, cs[3], 0]), "C'est une primitive de F. Ici F est la primitive : on dérive F pour trouver f."), TX(tp(f) + " + " + cs[3], "La dérivée d'une constante est 0."), TX(tp([cs[0], cs[1], cs[2]]), "En dérivant, l'exposant descend devant : (x³)' = 3x².")] }); },
() => { const a = nz(-3, 3), b = nz(-4, 4), C = nz(-8, 8), x0 = pk([1, 2, -1]), F0 = a * x0 ** 3 + b * x0 * x0, y0 = F0 + C, f = [3 * a, 2 * b, 0];
return QN("Les primitives de " + ftex(f) + " s'écrivent " + M("F(x) = " + P2([a, b, 0, 0]) + " + C") + ". Trouve la constante " + M("C") + " pour que " + M("F(" + x0 + ") = " + y0) + ".", C,
M("F(" + x0 + ") = " + F0 + " + C = " + y0) + ", donc " + M("C = " + y0 + " - " + par(F0) + " = " + C) + ".",
{ ctx: "condition", guide: [GS("Calcule " + M(P2([a, b, 0, 0])) + " pour " + M("x = " + x0) + ".", F0, M(F0) + "."), GS("Il reste " + M(F0 + " + C = " + y0) + ". Que vaut " + M("C") + " ?", C, M(C) + ".")],
traps: [TR(y0, "Il faut retirer la valeur de la primitive en " + x0 + " (ici " + F0 + ")."), TR(y0 + F0, "F(" + x0 + ") = " + F0 + " + C : on soustrait " + F0 + "."), TR(y0 - pv(f, x0), "On utilise F (pas f) pour la condition F(" + x0 + ") = " + y0 + ".")] }); },
],
2: [
() => { const k = pk([2, 3, 4, 6, 8, 12]), c = nz(-5, 5), b = pk([2, 3, 4, 6]), v = -k / b + k + c;
return QN("Soit " + M("F") + " la primitive de " + M("f(x) = \\frac{" + k + "}{x^2}") + " (pour " + M("x > 0") + ") telle que " + M("F(1) = " + c) + ". Calcule " + M("F(" + b + ")") + ".", v,
M("F(x) = -\\frac{" + k + "}{x} + C") + " et " + M("F(1) = -" + k + " + C = " + c) + " donne " + M("C = " + (k + c)) + ". Puis " + M("F(" + b + ") = -\\frac{" + k + "}{" + b + "}" + sg(k + c) + " = " + fT(v)) + ".",
{ ctx: "inverse-carre", guide: [GX("Une primitive de " + M("\\frac{" + k + "}{x^2} = " + k + "x^{-2}") + " (sans constante) ?", "-" + k + "/x", M("-\\frac{" + k + "}{x}") + "."), GS("Constante " + M("C") + " (avec " + M("F(1) = " + c) + ") ?", k + c, M(k + c) + "."), GS(M("F(" + b + ")") + " ?", v, M(fT(v)) + ".")],
traps: [TR(k / b - k + c, "La primitive de x⁻² est −x⁻¹ : attention au signe."), TR(-k / b, "N'oublie pas la constante C fixée par F(1) = " + c + "."), TR(k / (b * b), "C'est f(" + b + ") ; on demande F(" + b + ").")] }); },
() => { const t = pk(["rac", "xrac"]), k = t === "rac" ? pk([3, 6, 9, -3, -6]) : pk([5, 10, 15, -5]), e = t === "rac" ? 1.5 : 2.5, c = k / e, eS = t === "rac" ? "3/2" : "5/2", ans = fS(c) + "*x^(" + eS + ")";
const fTx = t === "rac" ? k + "\\sqrt{x}" : k + "x\\sqrt{x}";
return QX("Donne la primitive " + M("F") + " de " + M("f(x) = " + fTx) + " (pour " + M("x \\geq 0") + ") qui vérifie " + M("F(0) = 0") + ".", ans,
M("f(x) = " + k + "x^{" + fT(e - 1) + "}") + " ; l'exposant devient " + M(fT(e)) + " et on divise par " + M(fT(e)) + " : " + M("F(x) = " + fT(c) + "x^{" + fT(e) + "}") + ".",
{ ctx: "puissance-" + t, pos: true, guide: [GS("Écris " + M("f(x) = " + k + "x^{p}") + ". Exposant " + M("p") + " ?", e - 1, M(fT(e - 1)) + "."), GS("Exposant de la primitive ?", e, M(fT(e)) + "."), GX(M("F(x)") + " ?", ans, M(fT(c) + "x^{" + fT(e) + "}") + ".", true)],
traps: [TX(k + "*x^(" + eS + ")", "On divise par le nouvel exposant " + eS + "."), TX(fS(k * e) + "*x^(" + eS + ")", "Diviser par " + eS + ", c'est multiplier par son inverse."), TX(fS(k * (e - 1)) + "*x^(" + fS(e - 2) + ")", "Ça, c'est la dérivée : pour une primitive, l'exposant augmente.")] }); },
() => { if (R.rand() < 0.5) { const a = pk([2, 3]), b = nz(-5, 5), n = pk([2, 3, 4]), x0 = -b / a, D = a * (n + 1), base = linS(a, b), ans = "(" + base + ")^" + (n + 1) + "/" + D;
return QX("Donne la primitive " + M("F") + " de " + M("f(x) = (" + lin(a, b) + ")^{" + n + "}") + " qui s'annule en " + M("x = " + fT(x0)) + ".", ans,
M("F(x) = \\frac{(" + lin(a, b) + ")^{" + (n + 1) + "}}{" + a + " \\cdot " + (n + 1) + "} = \\frac{(" + lin(a, b) + ")^{" + (n + 1) + "}}{" + D + "}") + ". Vérifie en dérivant : le facteur " + M(a) + " de la composée se simplifie.",
{ ctx: "affine-puissance", guide: [GS("Exposant de " + M("F") + " ?", n + 1, M(n + 1) + "."), GS("Par quoi divise-t-on (nouvel exposant × coefficient de " + M("x") + ") ?", D, M((n + 1) + " \\cdot " + a + " = " + D) + "."), GX(M("F(x)") + " ?", ans, M("\\frac{(" + lin(a, b) + ")^{" + (n + 1) + "}}{" + D + "}") + ".")],
traps: [TX("(" + base + ")^" + (n + 1) + "/" + (n + 1), "En dérivant, la composée fait sortir le facteur " + a + " : il faut aussi diviser par " + a + "."), TX(a * n + "*(" + base + ")^" + (n - 1), "Ça, c'est la dérivée : pour une primitive, l'exposant augmente."), TX(a + "*(" + base + ")^" + (n + 1) + "/" + (n + 1), "On divise par " + a + ", on ne multiplie pas.")] }); }
const a = pk([2, 3, 4]), k = pk([1, 2, 3, 5, 6, 8, -2, -3]), c = k / a, ans = cS(c) + "sin(" + a + "x)";
if (k === a) return null;
return QX("Donne la primitive " + M("F") + " de " + M("f(x) = " + cT(k) + "\\cos(" + a + "x)") + " qui vérifie " + M("F(0) = 0") + ".", ans,
M("F(x) = " + cT(c) + "\\sin(" + a + "x)") + ". La dérivée de " + M("\\sin(" + a + "x)") + " est " + M(a + "\\cos(" + a + "x)") + ", donc on divise par " + M(a) + ". Et " + M("\\sin(0) = 0") + ".",
{ ctx: "cosinus", guide: [GX("Une primitive de " + M("\\cos(" + a + "x)") + " ?", "sin(" + a + "x)/" + a, M("\\frac{1}{" + a + "}\\sin(" + a + "x)") + "."), GX(M("F(x)") + " ?", ans, M(cT(c) + "\\sin(" + a + "x)") + ".")],
traps: [TX(cS(k * a) + "sin(" + a + "x)", "On divise par " + a + " (la dérivée de " + a + "x), on ne multiplie pas."), TX(cS(k) + "sin(" + a + "x)", "En dérivant sin(" + a + "x), un facteur " + a + " apparaît : divise par " + a + "."), TX("-(" + ans + ")", "La dérivée de sin est cos (sans signe −) : la primitive de cos est sin.")] }); },
],
3: [
() => { const k = pk([3, 6]), a = pk([2, 4, 6, -2, -4]), b = pk([2, 3]), C = a - k / 3, F = (x) => (k * x ** 3) / 3 - a / x + C, v = F(b);
return QN("Soit " + M("f(x) = \\frac{" + P2([k, 0, 0, 0, a]) + "}{x^2}") + " pour " + M("x > 0") + ", et " + M("F") + " sa primitive telle que " + M("F(1) = 0") + ". Calcule " + M("F(" + b + ")") + ".", v,
M("f(x) = " + k + "x^2 + \\frac{" + a + "}{x^2}") + ", " + M("F(x) = " + mT(k / 3, 3) + " - \\frac{" + a + "}{x} + C") + " ; " + M("F(1) = 0") + " donne " + M("C = " + fT(C)) + ", puis " + M("F(" + b + ") = " + fT(v)) + ".",
{ ctx: "simplifier", guide: [GX("Sépare la fraction en deux termes : " + M("f(x)") + " = ?", k + "x^2 + " + a + "/x^2", M(k + "x^2 + \\frac{" + a + "}{x^2}") + ".", true), GX("Une primitive (sans constante) ?", mS(k / 3, 3) + " - " + a + "/x", M(mT(k / 3, 3) + " - \\frac{" + a + "}{x}") + ".", true), GS("Constante " + M("C") + " ?", C, M(fT(C)) + "."), GS(M("F(" + b + ")") + " ?", v, M(fT(v)) + ".")],
traps: [TR(v - C, "N'oublie pas la constante fixée par F(1) = 0."), TR((k * b ** 3) / 3 + a / b - a - k / 3, "La primitive de a/x² est −a/x : attention au signe."), TR(k * b * b + a / (b * b), "C'est f(" + b + ") ; on demande F(" + b + ").")] }); },
() => { if (R.rand() < 0.5) { const a = pk([3, 6]), b = pk([2, 4, 6]), s0 = R.int(5, 40), T = pk([2, 3, 4, 5]), o = pk([["Un drone s'élève", "drone", "son altitude"], ["Un chariot avance sur un rail", "chariot", "sa position"], ["Un ascenseur de chantier monte", "ascenseur", "sa hauteur"]]), F = [a / 3, b / 2, 0, 0], v = pv(F, T) + s0;
return QN(o[0] + " : sa vitesse vaut " + M("v(t) = " + P2([a, b, 0], "t")) + " m/s après " + M("t") + " secondes. Au départ (" + M("t = 0") + "), " + o[2] + " est " + M(s0 + tu("m")) + ". Que vaut " + o[2] + " (en m) à " + M("t = " + T) + " ?", v,
"La position est une primitive de la vitesse : " + M("s(t) = " + P2(F, "t") + " + " + s0) + ", donc " + M("s(" + T + ") = " + fT(pv(F, T)) + " + " + s0 + " = " + fT(v)) + " m.",
{ ctx: "position-" + o[1], guide: [GX("Une primitive de " + M("v(t)") + " (sans constante, variable " + M("t") + ") ?", tp(F, "t"), M(P2(F, "t")) + "."), GS("Constante (position au départ) ?", s0, M(s0) + " m."), GS(M("s(" + T + ")") + " ?", v, M(fT(v)) + " m.")],
traps: [TR(pv([a, b, 0], T), "C'est la vitesse v(" + T + ") ; la position est une primitive de v."), TR(pv(F, T), "Ajoute la position de départ " + s0 + " m."), TR(2 * a * T + b, "C'est l'accélération v'(" + T + ").")] }); }
const m = pk([0.2, 0.4, 0.5]), c = R.int(8, 20), Ff = R.int(3, 9) * 100, Q = pk([50, 100, 150, 200]), it = pk(["des vélos électriques", "des skis", "des montres"]), v = (m * Q * Q) / 2 + c * Q + Ff;
return QN("Pour produire " + it + ", le coût marginal vaut " + M("C'(q) = " + nb(m) + "q + " + c) + " CHF par pièce, et les coûts fixes " + M("C(0) = " + Ff) + " CHF. Quel est le coût total " + M("C(" + Q + ")") + " (en CHF) ?", v,
M("C(q) = " + nb(m / 2) + "q^2 + " + c + "q + " + Ff) + ", donc " + M("C(" + Q + ") = " + nb((m * Q * Q) / 2) + " + " + nb(c * Q) + " + " + Ff + " = " + nb(v)) + " CHF.",
{ ctx: "cout-marginal", guide: [GX("Une primitive de " + M("C'(q)") + " (sans constante, variable " + M("q") + ") ?", tp([m / 2, c, 0], "q"), M(nb(m / 2) + "q^2 + " + c + "q") + "."), GS("Constante (coûts fixes) ?", Ff, M(Ff) + " CHF."), GS(M("C(" + Q + ")") + " ?", v, M(nb(v)) + " CHF.")],
traps: [TR(m * Q + c, "C'est le coût marginal C'(" + Q + ") : le coût total est une primitive."), TR(v - Ff, "Ajoute les coûts fixes " + Ff + " CHF."), TR(m * Q * Q + c * Q + Ff, "La primitive de q est q²/2 : divise par 2.")] }); },
() => { const a = nz(-2, 2), b = nz(-3, 3), c = nz(-5, 5), y0 = R.int(-6, 6), x1 = pk([2, -1, 3]), F0 = [a, b, c, 0], C = y0 - pv(F0, 1), v = pv(F0, x1) + C, f = [3 * a, 2 * b, c];
return QN("En chaque point d'abscisse " + M("x") + ", la tangente à la courbe " + M("y = F(x)") + " a pour pente " + M(P2(f)) + ". La courbe passe par " + M("(1 \\,;\\, " + y0 + ")") + ". Que vaut " + M("F(" + x1 + ")") + " ?", v,
M("F'(x) = " + P2(f)) + ", donc " + M("F(x) = " + P2(F0) + " + C") + " ; " + M("F(1) = " + pv(F0, 1) + " + C = " + y0) + " donne " + M("C = " + C) + " ; " + M("F(" + x1 + ") = " + v) + ".",
{ ctx: "pente-donnee", guide: [GX("Une primitive de " + M(P2(f)) + " (sans constante) ?", tp(F0), M(P2(F0)) + "."), GS("Constante " + M("C") + " (la courbe passe par " + M("(1 \\,;\\, " + y0 + ")") + ") ?", C, M(C) + "."), GS(M("F(" + x1 + ")") + " ?", v, M(v) + ".")],
traps: [TR(pv(F0, x1), "Il manque la constante C, fixée par le point (1 ; " + y0 + ")."), TR(pv(f, x1), "C'est la pente en " + x1 + " ; on demande F(" + x1 + ")."), TR(pv(F0, x1) + y0, "C = " + y0 + " − F₀(1), pas " + y0 + ".")] }); },
],
};


const IN = {
1: [
() => { const p = pk([3, -3, 6]), q = pk([2, 4, -2, -4, 0]), r = nz(-5, 5), a = R.int(-2, 1), b = a + R.int(1, 3), cs = [p, q, r], F = [p / 3, q / 2, r, 0], Fb = pv(F, b), Fa = pv(F, a), v = Fb - Fa;
return QN("Calcule " + M("\\int_{" + a + "}^{" + b + "} \\left(" + P2(cs) + "\\right) dx") + ".", v, "Primitive " + M("F(x) = " + P2(F)) + ", puis " + M("F(" + b + ") - F(" + a + ") = " + Fb + " - " + par(Fa) + " = " + v) + ".",
{ ctx: "polynome", guide: [GX("Une primitive " + M("F(x)") + " ?", tp(F), M(P2(F)) + "."), GS(M("F(" + b + ")") + " ?", Fb, M(Fb) + "."), GS(M("F(" + a + ")") + " ?", Fa, M(Fa) + "."), GS("Intégrale " + M("F(" + b + ") - F(" + a + ")") + " ?", v, M(v) + ".")],
traps: [TR(Fa - Fb, "Borne du haut moins borne du bas : F(" + b + ") − F(" + a + ")."), TR(pv(cs, b) - pv(cs, a), "On utilise une primitive F, pas f elle-même."), TR(Fb, "Il faut encore soustraire F(" + a + ").")] }); },
() => { const m = pk([0.5, 1, 2, -0.5, -1]), a = R.int(-2, 1), b = a + pk([2, 4]), lo = Math.min(m * a, m * b), p = R.int(1, 2) - lo, f = (x) => m * x + p, fa = f(a), fb = f(b), v = ((fa + fb) / 2) * (b - a);
if (!Number.isInteger(p) || Math.max(fa, fb) > 8) return null;
return QN("Le graphique montre " + M("f(x) = " + lin(m, p)) + ". Sans chercher de primitive, calcule " + M("\\int_{" + a + "}^{" + b + "} f(x)\\,dx") + " grâce à l'aire du domaine coloré (un trapèze).", v,
"Le domaine est un trapèze de bases " + M("f(" + a + ") = " + fT(fa)) + " et " + M("f(" + b + ") = " + fT(fb)) + ", de hauteur " + M(b - a) + " : " + M("\\frac{" + fT(fa) + " + " + fT(fb) + "}{2} \\cdot " + (b - a) + " = " + fT(v)) + ".",
{ ctx: "aire-trapeze", fig: PL([{ f }], [], { xr: [Math.min(-1, a - 1), b + 1], yr: [-1, Math.ceil(Math.max(fa, fb)) + 1], polys: [shade(f, z0, a, b)], label: "aire sous une droite" }),
guide: [GS(M("f(" + a + ")") + " ?", fa, M(fT(fa)) + "."), GS(M("f(" + b + ")") + " ?", fb, M(fT(fb)) + "."), GS("Aire du trapèze ?", v, M(fT(v)) + ".")],
traps: [TR(Math.max(fa, fb) * (b - a), "C'est le rectangle : la droite n'est pas horizontale."), TR((fa + fb) * (b - a), "Aire du trapèze : (somme des bases) × hauteur ÷ 2."), TR((Math.abs(fb - fa) * (b - a)) / 2, "C'est seulement le triangle du haut.")] }); },
() => { const t = pk(["chasles", "inverse", "lin", "const"]), a = R.int(-2, 1), b = a + R.int(1, 3), c = b + R.int(1, 3), A = nz(-9, 9), B = nz(-9, 9);
if (t === "chasles") { const v = A + B;
return QN("On sait que " + M("\\int_{" + a + "}^{" + b + "} f(x)\\,dx = " + A) + " et " + M("\\int_{" + b + "}^{" + c + "} f(x)\\,dx = " + B) + ". Calcule " + M("\\int_{" + a + "}^{" + c + "} f(x)\\,dx") + ".", v, "Relation de Chasles : " + M(A + sg(B) + " = " + v) + ".",
{ ctx: "chasles", guide: [GS("Chasles : on additionne les intégrales des intervalles qui se suivent. Résultat ?", v, M(v) + ".")], traps: [TR(A - B, "Les intervalles se suivent : on additionne."), TR(B - A, "Chasles : les intégrales s'additionnent.")] }); }
if (t === "inverse") { const k = pk([2, 3, -2, 5]), v = -k * A;
return QN("On sait que " + M("\\int_{" + a + "}^{" + b + "} f(x)\\,dx = " + A) + ". Calcule " + M("\\int_{" + b + "}^{" + a + "} " + k + " f(x)\\,dx") + ".", v, "Inverser les bornes change le signe, et la constante sort : " + M("-" + par(k) + " \\cdot " + par(A) + " = " + v) + ".",
{ ctx: "bornes-inversees", guide: [GS(M("\\int_{" + b + "}^{" + a + "} f(x)\\,dx") + " ?", -A, M(-A) + " (bornes inversées)."), GS("Avec le facteur " + M(k) + " ?", v, M(v) + ".")], traps: [TR(k * A, "Les bornes sont inversées : le signe change."), TR(-A, "N'oublie pas le facteur " + k + ".")] }); }
if (t === "lin") { const k = pk([2, 3, 4]), m = pk([2, 3, 5]), v = k * A - m * B;
return QN("On sait que " + M("\\int_{" + a + "}^{" + b + "} f(x)\\,dx = " + A) + " et " + M("\\int_{" + a + "}^{" + b + "} g(x)\\,dx = " + B) + ". Calcule " + M("\\int_{" + a + "}^{" + b + "} \\left(" + k + "f(x) - " + m + "g(x)\\right) dx") + ".", v, "Linéarité : " + M(k + " \\cdot " + par(A) + " - " + m + " \\cdot " + par(B) + " = " + v) + ".",
{ ctx: "linearite", guide: [GS(M(k + " \\cdot " + par(A)) + " ?", k * A, M(k * A) + "."), GS(M(m + " \\cdot " + par(B)) + " ?", m * B, M(m * B) + "."), GS("Résultat ?", v, M(v) + ".")], traps: [TR(k * A + m * B, "Le signe − devant " + m + "g reste : on soustrait."), TR(A - B, "Les constantes " + k + " et " + m + " sortent de l'intégrale.")] }); }
const k = nz(-4, 5), v = A + k * (b - a);
return QN("On sait que " + M("\\int_{" + a + "}^{" + b + "} f(x)\\,dx = " + A) + ". Calcule " + M("\\int_{" + a + "}^{" + b + "} \\left(f(x)" + sg(k) + "\\right) dx") + ".", v, M("\\int_{" + a + "}^{" + b + "} " + k + "\\,dx = " + par(k) + " \\cdot " + (b - a) + " = " + k * (b - a)) + ", donc le total vaut " + M(v) + ".",
{ ctx: "constante", guide: [GS("Intégrale de la constante " + M(k) + " entre " + M(a) + " et " + M(b) + " ?", k * (b - a), M(k * (b - a)) + " (rectangle de largeur " + (b - a) + ")."), GS("Total ?", v, M(v) + ".")], traps: [TR(A + k, "L'intégrale de " + k + " sur un intervalle de longueur " + (b - a) + " vaut " + k * (b - a) + "."), TR(A * k, "On additionne les deux intégrales.")] }); },
],
2: [
() => { if (R.rand() < 0.5) { const k = pk([2, 3, 4, 6, 12]), [a, b] = pk([[1, 2], [1, 3], [2, 4], [1, 4], [2, 3], [3, 6]]), Fb = -k / b, Fa = -k / a, v = Fb - Fa;
return QN("Calcule " + M("\\int_{" + a + "}^{" + b + "} \\frac{" + k + "}{x^2}\\,dx") + ".", v, "Primitive " + M("-\\frac{" + k + "}{x}") + " : " + M(fT(Fb) + " - " + par(Fa) + " = " + fT(v)) + ".",
{ ctx: "inverse-carre", guide: [GX("Une primitive de " + M("\\frac{" + k + "}{x^2}") + " ?", "-" + k + "/x", M("-\\frac{" + k + "}{x}") + "."), GS(M("F(" + b + ")") + " ?", Fb, M(fT(Fb)) + "."), GS(M("F(" + a + ")") + " ?", Fa, M(fT(Fa)) + "."), GS("Intégrale ?", v, M(fT(v)) + ".")],
traps: [TR(-v, "La primitive de x⁻² est −1/x : le signe compte."), TR(k / (b * b) - k / (a * a), "On utilise une primitive, pas f."), TR(Math.log(b / a) * k, "1/x² n'est pas 1/x : sa primitive est −1/x.")] }); }
const k = pk([3, 6, 9]), a = R.int(0, 2), b = a + R.int(1, 2), c = (2 * k) / 3, v = c * (b ** 3 - a ** 3);
return QN("Calcule " + M("\\int_{" + a * a + "}^{" + b * b + "} " + k + "\\sqrt{x}\\,dx") + ".", v, "Primitive " + M(fT(c) + "x^{\\frac{3}{2}} = " + fT(c) + "x\\sqrt{x}") + " : " + M(fT(c) + " \\cdot " + b ** 3 + " - " + fT(c) + " \\cdot " + a ** 3 + " = " + v) + ".",
{ ctx: "racine", guide: [GX("Une primitive de " + M(k + "\\sqrt{x}") + " ?", fS(c) + "*x^(3/2)", M(fT(c) + "x^{\\frac{3}{2}}") + ".", true), GS(M("F(" + b * b + ")") + " ?", c * b ** 3, M(fT(c) + " \\cdot " + b + "^3 = " + c * b ** 3) + "."), GS(M("F(" + a * a + ")") + " ?", c * a ** 3, M(c * a ** 3) + "."), GS("Intégrale ?", v, M(v) + ".")],
traps: [TR(k * (b ** 3 - a ** 3), "On divise par l'exposant 3/2 : facteur 2/3."), TR(k * (b - a), "C'est f(" + b * b + ") − f(" + a * a + ") : il faut une primitive."), TR(1.5 * k * (b ** 3 - a ** 3), "Diviser par 3/2, c'est multiplier par 2/3.")] }); },
() => { const temp = R.rand() < 0.5, a = temp ? pk([-1, -2]) : pk([3, -3, 6]), T = pk([2, 3, 4, 6]), b = temp ? -a * T + pk([0, 2, 4]) : pk([2, 4, -2, -4]), c = temp ? R.int(4, 12) : nz(-5, 5), cs = [a, b, c], I = (a * T ** 3) / 3 + (b * T * T) / 2 + c * T, mu = I / T;
const q = temp ? "Entre 0 h et " + T + " h après le lever du jour, la température suit " + M("\\theta(t) = " + P2(cs, "t")) + " (en °C). Quelle est la température moyenne sur cette période ?" : "Calcule la valeur moyenne de " + ftex(cs) + " sur l'intervalle " + M("[0 \\,;\\, " + T + "]") + ".";
return QN(q, mu, "Valeur moyenne " + M("\\frac{1}{" + T + "}\\int_0^{" + T + "} " + (temp ? "\\theta(t)\\,dt" : "f(x)\\,dx") + " = \\frac{" + fT(I) + "}{" + T + "} = " + fT(mu)) + (temp ? " °C." : "."),
{ ctx: temp ? "moyenne-temperature" : "moyenne", guide: [GS("Intégrale sur " + M("[0 \\,;\\, " + T + "]") + " ?", I, M(fT(I)) + "."), GS("Divisée par la longueur " + M(T) + " ?", mu, M(fT(mu)) + ".")],
traps: [TR(I, "Divise l'intégrale par la longueur de l'intervalle, " + T + "."), TR((pv(cs, 0) + pv(cs, T)) / 2, "La moyenne des valeurs aux bornes n'est pas la valeur moyenne (sauf pour une droite)."), TR(pv(cs, T / 2), "C'est la valeur au milieu ; la valeur moyenne se calcule avec l'intégrale.")] }); },
() => { const t = pk(["sin", "cosc", "cos2"]), k = pk([3, 4, 5, 6, 8]);
if (t === "sin") return QN("Calcule " + M("\\int_0^{\\pi} " + k + "\\sin(x)\\,dx") + ".", 2 * k, "Primitive " + M("-" + k + "\\cos(x)") + " : " + M("-" + k + "\\cos(\\pi) + " + k + "\\cos(0) = " + k + " + " + k + " = " + 2 * k) + ".",
{ ctx: "sinus", guide: [GX("Une primitive de " + M(k + "\\sin(x)") + " ?", "-" + k + "*cos(x)", M("-" + k + "\\cos(x)") + "."), GS("Intégrale ?", 2 * k, M(2 * k) + ".")], traps: [TR(-2 * k, "La primitive de sin est −cos : −cos(π) = 1."), TR(0, "cos(π) = −1 et cos(0) = 1 : ça ne s'annule pas."), TR(k, "−cos(π) + cos(0) = 2.")] });
if (t === "cosc") { const m = pk([2, 4, 6, -2]), v = k + (m * Math.PI) / 2;
return mk("Calcule " + M("\\int_0^{\\frac{\\pi}{2}} \\left(" + k + "\\cos(x)" + sg(m) + "\\right) dx") + " (valeur exacte).", { kind: "value", value: v }, "Primitive " + M(k + "\\sin(x)" + sg(m) + "x") + " : " + M(k + " \\cdot 1 + " + par(m) + " \\cdot \\frac{\\pi}{2} = " + k + (m < 0 ? " - " : " + ") + piT(Math.abs(m) / 2)) + ".",
{ ctx: "cosinus-constante", canon: k + (m < 0 ? " - " : " + ") + piS(Math.abs(m) / 2), guide: [GX("Une primitive ?", k + "*sin(x) " + (m < 0 ? "- " + -m : "+ " + m) + "x", M(k + "\\sin(x)" + sg(m) + "x") + "."), GS("Intégrale ?", v, M(k + (m < 0 ? " - " : " + ") + piT(Math.abs(m) / 2)) + ".")],
traps: [TR(k, "N'oublie pas l'intégrale de la constante " + m + "."), TR((m * Math.PI) / 2, "N'oublie pas la partie " + k + "cos(x)."), TR(k + m, "L'intégrale de " + m + " sur [0 ; π/2] vaut " + m + " · π/2.")] }); }
return QN("Calcule " + M("\\int_0^{\\frac{\\pi}{4}} " + k + "\\cos(2x)\\,dx") + ".", k / 2, "Primitive " + M(fT(k / 2) + "\\sin(2x)") + " : " + M(fT(k / 2) + "\\sin\\left(\\frac{\\pi}{2}\\right) - 0 = " + fT(k / 2)) + ".",
{ ctx: "cosinus-2x", guide: [GX("Une primitive de " + M(k + "\\cos(2x)") + " ?", fS(k / 2) + "*sin(2x)", M(fT(k / 2) + "\\sin(2x)") + "."), GS("Intégrale ?", k / 2, M(fT(k / 2)) + ".")], traps: [TR(k, "La primitive de cos(2x) est sin(2x)/2 : divise par 2."), TR(2 * k, "On divise par 2, on ne multiplie pas.")] }); },
],
3: [
() => { if (R.rand() < 0.5) { const a = pk([1, 2, 3]), c = pk([2, 3, 4]), T = (a * c ** 3) / 3;
return QN("Trouve le nombre " + M("c > 0") + " tel que " + M("\\int_0^{c} " + (a === 1 ? "" : a) + "x^2\\,dx = " + fT(T)) + ".", c, M("\\int_0^c " + (a === 1 ? "" : a) + "x^2\\,dx = " + fT(a / 3) + "c^3 = " + fT(T)) + " donne " + M("c^3 = " + c ** 3) + ", donc " + M("c = " + c) + ".",
{ ctx: "borne-cube", guide: [GS("L'intégrale vaut " + M(fT(a / 3) + "c^3") + ". Que vaut " + M("c^3") + " ?", c ** 3, M(c ** 3) + "."), GS(M("c") + " ?", c, M(c) + ".")], traps: [TR(c ** 3, "C'est c³ : prends la racine cubique."), TR(r6(Math.cbrt(T)), "L'intégrale vaut " + (a === 3 ? "" : fS(a / 3) + "·") + "c³, pas c³."), TR(r6(Math.sqrt(T)), "Primitive de x² : x³/3, donc une racine cubique.")] }); }
const p = pk([1, 2, 3, 4]), c = pk([2, 3, 4, 5, 6]), T = c * c + p * c;
return QN("Trouve le nombre " + M("c > 0") + " tel que " + M("\\int_0^{c} (2x + " + p + ")\\,dx = " + T) + ".", c, M("\\int_0^c (2x + " + p + ")\\,dx = c^2 + " + p + "c = " + T) + " : " + M("c^2 + " + p + "c - " + T + " = 0") + " a pour solutions " + M(c) + " et " + M(-c - p) + " ; on garde " + M("c = " + c) + ".",
{ ctx: "borne-quadratique", guide: [GX("Intégrale en fonction de " + M("c") + " ?", "c^2 + " + p + "c", M("c^2 + " + p + "c") + "."), GSet("Solutions de " + M("c^2 + " + p + "c = " + T) + " ?", [c, -c - p], M(c) + " et " + M(-c - p) + "."), GS("Valeur positive ?", c, M(c) + ".")],
traps: [TR(-c - p, "On cherche c > 0."), TR(r6(Math.sqrt(T)), "La primitive contient aussi " + p + "x : résous c² + " + p + "c = " + T + "."), TR(T / 2, "Intégrale : c² + " + p + "c, une équation du 2e degré.")] }); },
() => { const p = pk([2, 3]), q = nz(-4, 4), n = pk([2, 3]), a = R.int(-1, 1), b = a + 1, ua = p * a + q, ub = p * b + q, D = p * (n + 1), Fb = ub ** (n + 1) / D, Fa = ua ** (n + 1) / D, v = Fb - Fa, ans = "(" + linS(p, q) + ")^" + (n + 1) + "/" + D;
if (Math.abs(ub) > 6 || Math.abs(ua) > 6) return null;
return QN("Calcule " + M("\\int_{" + a + "}^{" + b + "} (" + lin(p, q) + ")^{" + n + "}\\,dx") + ".", v, "Primitive " + M("\\frac{(" + lin(p, q) + ")^{" + (n + 1) + "}}{" + D + "}") + " : " + M("\\frac{" + par(ub) + "^{" + (n + 1) + "} - " + par(ua) + "^{" + (n + 1) + "}}{" + D + "} = " + fT(v)) + ".",
{ ctx: "affine-puissance", guide: [GX("Une primitive ?", ans, M("\\frac{(" + lin(p, q) + ")^{" + (n + 1) + "}}{" + D + "}") + "."), GS(M("F(" + b + ")") + " ?", Fb, M(fT(Fb)) + "."), GS(M("F(" + a + ")") + " ?", Fa, M(fT(Fa)) + "."), GS("Intégrale ?", v, M(fT(v)) + ".")],
traps: [TR(v * p, "Il faut aussi diviser par " + p + " (dérivée de " + p + "x" + (q < 0 ? " − " + -q : " + " + q) + ")."), TR(-v, "F(borne du haut) − F(borne du bas)."), TR(ub ** n - ua ** n, "Il faut une primitive, pas f.")] }); },
() => { if (R.rand() < 0.5) { const k = pk([1, 2, 3]), T = pk([4, 6, 10]), V = (k * T ** 3) / 6, it = pk(["Une citerne se remplit", "Un bassin se remplit", "Un réservoir se remplit"]);
return QN(it + " pendant " + M(T + tu("min")) + " avec un débit " + M("r(t) = " + (k === 1 ? "" : k) + "t(" + T + " - t)") + " litres par minute. Combien de litres entrent en tout ?", V, "Volume " + M("\\int_0^{" + T + "} " + (k === 1 ? "" : k) + "t(" + T + " - t)\\,dt = \\left[" + P2([-k / 3, (k * T) / 2, 0, 0], "t") + "\\right]_0^{" + T + "} = " + fT(V)) + " L.",
{ ctx: "debit", guide: [GX("Une primitive de " + M(P2([-k, k * T, 0], "t")) + " (variable " + M("t") + ") ?", tp([-k / 3, (k * T) / 2, 0, 0], "t"), M(P2([-k / 3, (k * T) / 2, 0, 0], "t")) + "."), GS("Volume (en L) ?", V, M(fT(V)) + " L.")],
traps: [TR(((k * T * T) / 4) * T, "Le débit n'est pas toujours maximal : intègre r(t)."), TR((k * T ** 3) / 2, "Primitive de t² : t³/3."), TR((k * T * T) / 4, "C'est le débit maximal (en L/min), pas le volume.")] }); }
const v0 = pk([20, 24, 30, 36]), a = pk([4, 5, 6, 8]), ts = v0 / a, D = (v0 * v0) / (2 * a);
if (!Number.isInteger(ts * 2)) return null;
return QN("Une voiture freine : sa vitesse vaut " + M("v(t) = " + v0 + " - " + a + "t") + " m/s jusqu'à l'arrêt. Quelle distance (en m) parcourt-elle pendant le freinage ?", D, "Arrêt quand " + M("v(t) = 0") + " : " + M("t = " + fT(ts)) + " s. Distance " + M("\\int_0^{" + fT(ts) + "} (" + v0 + " - " + a + "t)\\,dt = " + fT(D)) + " m.",
{ ctx: "freinage", guide: [GS("Instant de l'arrêt (en s) ?", ts, M(fT(ts)) + " s."), GX("Une primitive de " + M("v(t)") + " ?", tp([-a / 2, v0, 0], "t"), M(P2([-a / 2, v0, 0], "t")) + "."), GS("Distance (en m) ?", D, M(fT(D)) + " m.")],
traps: [TR(v0 * ts, "La vitesse diminue : ce n'est pas " + v0 + " m/s tout le temps."), TR((v0 * v0) / a, "Primitive de t : t²/2."), TR(ts, "C'est la durée du freinage (en s).")] }); },
],
};


const AI = {
1: [
() => { const k = pk([1, 2]), d = pk(k === 1 ? [2, 3, 4] : [2, 3, 4]), p = R.int(-3, 0), q = p + d, cs = [-k, k * (p + q), -k * p * q], f = (x) => pv(cs, x), A = (k * d ** 3) / 6, H = (k * d * d) / 4;
return QN("Calcule l'aire du domaine coloré, compris entre la courbe de " + ftex(cs) + " et l'axe des abscisses.", A,
M("f(x) = " + (k === 1 ? "" : k) + (p === 0 ? "x" : "(x" + sg(-p) + ")") + (q === 0 ? "(-x)" : "(" + q + " - x)")) + " s'annule en " + M(p) + " et " + M(q) + " ; " + M("f \\geq 0") + " entre les deux : aire " + M("\\int_{" + p + "}^{" + q + "} f(x)\\,dx = " + fT(A)) + ".",
{ ctx: "parabole-axe", fig: PL([{ f }], [], { xr: [p - 1, q + 1], yr: [-1, Math.ceil(H) + 1], polys: [shade(f, z0, p, q)], label: "aire sous une parabole" }),
guide: [GSet("Zéros de " + M("f") + " (bornes du domaine) ?", [p, q], M(p) + " et " + M(q) + "."), GX("Une primitive de " + M("f") + " ?", tp([-k / 3, (k * (p + q)) / 2, -k * p * q, 0]), M(P2([-k / 3, (k * (p + q)) / 2, -k * p * q, 0])) + "."), GS("Aire ?", A, M(fT(A)) + ".")],
traps: [TR(-A, "Une aire est positive : vérifie F(borne du haut) − F(borne du bas)."), TR(H * d, "C'est le rectangle qui contient le domaine."), TR((H * d) / 2, "Ce n'est pas un triangle : il faut intégrer.")] }); },
() => { const k = pk([1, 2, 3]), b = pk([1, 2, 3]), f = (x) => x * x + k, A = b ** 3 / 3 + k * b;
return QN("Calcule l'aire du domaine compris entre la courbe de " + M("f(x) = x^2 + " + k) + ", l'axe des abscisses et les droites " + M("x = 0") + " et " + M("x = " + b) + ".", A,
M("f > 0") + " sur " + M("[0 \\,;\\, " + b + "]") + " : aire " + M("\\int_0^{" + b + "} (x^2 + " + k + ")\\,dx = \\frac{" + b ** 3 + "}{3} + " + k * b + " = " + fT(A)) + ".",
{ ctx: "sous-courbe", fig: PL([{ f }], [], { xr: [-2, b + 1], yr: [-1, b * b + k + 1], squash: b * b + k > 6 ? 0.6 : 1, polys: [shade(f, z0, 0, b)], label: "aire sous une courbe" }),
guide: [GX("Une primitive de " + M("x^2 + " + k) + " ?", "x^3/3 + " + k + "x", M("\\frac{x^3}{3} + " + k + "x") + "."), GS("Aire ?", A, M(fT(A)) + ".")],
traps: [TR(f(b) * b, "C'est le rectangle de hauteur f(" + b + ")."), TR(b ** 3 / 3, "N'oublie pas le terme " + k + " : il donne " + k * b + "."), TR(b ** 3 + k * b, "Primitive de x² : x³/3.")] }); },
() => { const m = pk([1, 2, 3, 4]), A = m ** 3 / 6, f = (x) => x * x, g = (x) => m * x;
return QN("Calcule l'aire du domaine compris entre la parabole " + M("y = x^2") + " et la droite " + M("y = " + kx(m)) + ".", A,
"Intersections en " + M("x = 0") + " et " + M("x = " + m) + " ; la droite est au-dessus : " + M("\\int_0^{" + m + "} (" + kx(m) + " - x^2)\\,dx = \\frac{" + m ** 3 + "}{2} - \\frac{" + m ** 3 + "}{3} = " + fT(A)) + ".",
{ ctx: "droite-parabole", fig: PL([{ f }, { f: g, cls: "f-line" }], [], { xr: [-1, m + 1], yr: [-1, m * m + 1], squash: m > 2 ? 0.5 : 1, polys: [shade(g, f, 0, m)], label: "aire entre une droite et une parabole" }),
guide: [GSet("Abscisses des points d'intersection ?", [0, m], M(0) + " et " + M(m) + "."), GX("Différence (courbe du haut − courbe du bas) ?", m + "x - x^2", M(kx(m) + " - x^2") + "."), GS("Aire ?", A, M(fT(A)) + ".")],
traps: [TR(m ** 3 / 3, "C'est l'aire sous la parabole : retire-la de l'aire sous la droite."), TR(m ** 3 / 2, "C'est l'aire sous la droite : retire l'aire sous la parabole."), TR(-A, "Courbe du haut moins courbe du bas : l'aire est positive.")] }); },
],
2: [
() => { const p = pk([1, 2]), d = pk([1, 2]), b = p + d, f = (x) => x * x - p * p, A1 = (2 * p ** 3) / 3, A2 = (b ** 3 - p ** 3) / 3 - p * p * (b - p), A = A1 + A2, I = b ** 3 / 3 - p * p * b;
return QN("Calcule l'aire totale du domaine compris entre la courbe de " + M("f(x) = x^2 - " + p * p) + " et l'axe des abscisses, entre " + M("x = 0") + " et " + M("x = " + b) + ".", A,
M("f") + " change de signe en " + M(p) + ". Aire " + M("= \\left|\\int_0^{" + p + "} f\\right| + \\int_{" + p + "}^{" + b + "} f = " + fT(A1) + " + " + fT(A2) + " = " + fT(A)) + ".",
{ ctx: "changement-signe", fig: PL([{ f }], [], { xr: [-1, b + 1], yr: [-p * p - 1, b * b - p * p + 1], squash: 0.7, polys: [shade(f, z0, 0, b)], label: "aire d'une fonction qui change de signe" }),
guide: [GS("Où " + M("f") + " change-t-elle de signe (entre 0 et " + b + ") ?", p, M(p) + "."), GS("Aire de 0 à " + M(p) + " (positive) ?", A1, M(fT(A1)) + "."), GS("Aire de " + M(p) + " à " + M(b) + " ?", A2, M(fT(A2)) + "."), GS("Aire totale ?", A, M(fT(A)) + ".")],
traps: [TR(I, "C'est l'intégrale : les parties sous l'axe comptent négativement. Une aire se calcule par morceaux."), TR(A2 - A1, "La partie sous l'axe compte positivement dans l'aire."), TR(Math.abs(I), "Sépare en deux morceaux au zéro x = " + p + ".")] }); },
() => { const k = pk([1, 2]), p = R.int(-2, 0), q = p + pk([2, 3]), u = nz(-2, 2), v = R.int(-2, 2), fc = [1, u, v], gc = [1 - k, u + k * (p + q), v - k * p * q], f = (x) => pv(fc, x), g = (x) => pv(gc, x), A = (k * (q - p) ** 3) / 6, diff = [-k, k * (p + q), -k * p * q];
const [y0, y1] = yrOf([f, g], p - 0.5, q + 0.5);
return QN("Calcule l'aire du domaine compris entre les courbes de " + M("f(x) = " + P2(fc)) + " et " + M("g(x) = " + P2(gc)) + ".", A,
M("g(x) - f(x) = " + P2(diff)) + " s'annule en " + M(p) + " et " + M(q) + " et est positive entre les deux : aire " + M("\\int_{" + p + "}^{" + q + "} (g - f)\\,dx = " + fT(A)) + ".",
{ ctx: k === 1 ? "parabole-droite" : "deux-paraboles", fig: PL([{ f }, { f: g, cls: "f-line" }], [], { xr: [p - 1, q + 1], yr: [Math.max(y0, -8), Math.min(y1, 10)], squash: y1 - y0 > 8 ? 0.6 : 1, polys: [shade(g, f, p, q)], label: "aire entre deux courbes" }),
guide: [GX(M("g(x) - f(x)") + " ?", tp(diff), M(P2(diff)) + "."), GSet("Abscisses des points d'intersection ?", [p, q], M(p) + " et " + M(q) + "."), GS("Aire ?", A, M(fT(A)) + ".")],
traps: [TR(-A, "Intègre (courbe du haut − courbe du bas) : g est au-dessus."), TR((k * (q - p) ** 3) / 3, "Primitive de x² : x³/3, et les bornes sont les intersections.")] }); },
() => { const p = pk([1, 2, 3]), f = (x) => x ** 3 - p * p * x, A = p ** 4 / 2;
return QN("Calcule l'aire totale du domaine compris entre la courbe de " + M("f(x) = x^3 - " + (p * p === 1 ? "" : p * p) + "x") + " et l'axe des abscisses.", A,
"Zéros " + M(-p) + ", " + M(0) + ", " + M(p) + ". Par symétrie, deux boucles de même aire " + M("\\frac{" + p ** 4 + "}{4}") + " : total " + M(fT(A)) + ". (L'intégrale de " + M(-p) + " à " + M(p) + " vaut 0 : elle ne donne pas l'aire.)",
{ ctx: "cubique-impaire", fig: p <= 2 ? PL([{ f }], [], { xr: [-p - 1, p + 1], yr: [-Math.ceil(0.39 * p ** 3) - 1, Math.ceil(0.39 * p ** 3) + 1], polys: [shade(f, z0, -p, p)], label: "deux boucles" }) : undefined,
guide: [GSet("Zéros de " + M("f") + " ?", [-p, 0, p], M(-p) + ", " + M(0) + " et " + M(p) + "."), GS("Aire d'une boucle, " + M("\\left|\\int_0^{" + p + "} f(x)\\,dx\\right|") + " ?", p ** 4 / 4, M(fT(p ** 4 / 4)) + "."), GS("Aire totale ?", A, M(fT(A)) + ".")],
traps: [TR(0, "L'intégrale de " + -p + " à " + p + " vaut 0, mais l'aire est la somme des deux boucles."), TR(p ** 4 / 4, "Il y a deux boucles (une de chaque côté de 0)."), TR(p ** 4, "Primitive de x³ : x⁴/4.")] }); },
],
3: [
() => { if (R.rand() < 0.5) { const a = pk([2, 3, 4, 5]), A = a ** 3 / 3;
return QN("Pour quel nombre " + M("a > 0") + " l'aire sous la parabole " + M("y = x^2") + ", entre " + M("x = 0") + " et " + M("x = a") + ", vaut-elle " + M(fT(A)) + " ?", a, M("\\int_0^a x^2\\,dx = \\frac{a^3}{3} = " + fT(A)) + " donne " + M("a^3 = " + a ** 3) + ", " + M("a = " + a) + ".",
{ ctx: "parametre-borne", guide: [GS(M("\\frac{a^3}{3} = " + fT(A)) + ". Que vaut " + M("a^3") + " ?", a ** 3, M(a ** 3) + "."), GS(M("a") + " ?", a, M(a) + ".")], traps: [TR(a ** 3, "C'est a³ : prends la racine cubique."), TR(r6(Math.cbrt(A)), "L'aire vaut a³/3 : multiplie d'abord par 3."), TR(r6(Math.sqrt(3 * A)), "C'est un cube (x³/3), pas un carré.")] }); }
const m = pk([2, 3, 4, 5, 6]), A = m ** 3 / 6;
return QN("Pour quel nombre " + M("m > 0") + " l'aire du domaine entre la parabole " + M("y = x^2") + " et la droite " + M("y = mx") + " vaut-elle " + M(fT(A)) + " ?", m, "Intersections en 0 et " + M("m") + " : " + M("\\int_0^m (mx - x^2)\\,dx = \\frac{m^3}{6} = " + fT(A)) + ", donc " + M("m^3 = " + m ** 3) + " et " + M("m = " + m) + ".",
{ ctx: "parametre-droite", guide: [GX("Aire en fonction de " + M("m") + " ?", "m^3/6", M("\\frac{m^3}{6}") + ".", true), GS(M("m^3") + " ?", m ** 3, M(m ** 3) + "."), GS(M("m") + " ?", m, M(m) + ".")], traps: [TR(r6(Math.cbrt(3 * A)), "L'aire vaut m³/2 − m³/3 = m³/6."), TR(m ** 3, "C'est m³ : prends la racine cubique."), TR(r6(Math.cbrt(2 * A)), "L'aire vaut m³/6, pas m³/2.")] }); },
() => { const m = pk([2, 3]), A = m ** 3 / 6, f = (x) => Math.sqrt(x), g = (x) => x / m;
return QN("Calcule l'aire du domaine compris entre les courbes " + M("y = \\sqrt{x}") + " et " + M("y = \\frac{x}{" + m + "}") + ".", A,
"Intersections : " + M("\\sqrt{x} = \\frac{x}{" + m + "}") + " pour " + M("x = 0") + " et " + M("x = " + m * m) + ". Aire " + M("\\int_0^{" + m * m + "} \\left(\\sqrt{x} - \\frac{x}{" + m + "}\\right) dx = " + fT((2 * m ** 3) / 3) + " - " + fT(m ** 3 / 2) + " = " + fT(A)) + ".",
{ ctx: "racine-droite", fig: PL([{ f }, { f: g, cls: "f-line" }], [], { xr: [-1, m * m + 1], yr: [-1, m + 1], squash: 1.2, polys: [shade(f, g, 0, m * m)], label: "aire entre une racine et une droite" }),
guide: [GSet("Abscisses des points d'intersection ?", [0, m * m], M(0) + " et " + M(m * m) + "."), GS(M("\\int_0^{" + m * m + "} \\sqrt{x}\\,dx") + " ?", (2 * m ** 3) / 3, M(fT((2 * m ** 3) / 3)) + "."), GS(M("\\int_0^{" + m * m + "} \\frac{x}{" + m + "}\\,dx") + " ?", m ** 3 / 2, M(fT(m ** 3 / 2)) + "."), GS("Aire ?", A, M(fT(A)) + ".")],
traps: [TR((2 * m ** 3) / 3, "C'est l'aire sous √x seule : retire l'aire sous la droite."), TR(-A, "√x est au-dessus de la droite entre les intersections."), TR(m * m, "C'est l'abscisse de l'intersection.")] }); },
() => { const p = R.int(-2, 0), q = p + pk([2, 3]), s = p + q, c = -p * q, A = (q - p) ** 3 / 6, f = (x) => x * x, g = (x) => s * x + c;
if (q > 3 || (p === 0 && q === 2 && R.rand() < 0.5)) return null;
return QN("Les points " + M("A(" + p + " \\,;\\, " + p * p + ")") + " et " + M("B(" + q + " \\,;\\, " + q * q + ")") + " sont sur la parabole " + M("y = x^2") + ". Calcule l'aire du domaine compris entre la parabole et le segment " + M("[AB]") + ".", A,
"Droite " + M("(AB) : y = " + lin(s, c)) + ". Aire " + M("\\int_{" + p + "}^{" + q + "} (" + lin(s, c) + " - x^2)\\,dx = " + fT(A)) + ".",
{ ctx: "corde", fig: PL([{ f }, { f: g, cls: "f-line", from: p, to: q }], [[p, p * p, "A"], [q, q * q, "B"]], { xr: [p - 1, q + 1], yr: [-1, Math.max(p * p, q * q) + 1], squash: 0.7, polys: [shade(g, f, p, q)], label: "aire entre une parabole et une corde" }),
guide: [GS("Pente de la droite " + M("(AB)") + " ?", s, M("\\frac{" + q * q + " - " + p * p + "}{" + q + " - " + par(p) + "} = " + s) + "."), GS("Ordonnée à l'origine de " + M("(AB)") + " ?", c, M(c) + "."), GS("Aire ?", A, M(fT(A)) + ".")],
traps: [TR((q ** 3 - p ** 3) / 3, "C'est l'aire sous la parabole : on veut l'aire entre la corde et la parabole."), TR(-A, "La corde est au-dessus de la parabole."), TR((q - p) ** 3 / 3, "Calcule la primitive de (droite − parabole) aux deux bornes.")] }); },
],
};


const LE = {
1: [
() => { const t = pk(["e", "eaff", "lnaff"]);
if (t === "e") { const a = pk([2, 3, 5, 7, 10]);
return QN("Résous " + M("e^{x} = " + a) + " (valeur exacte).", Math.log(a), "On applique " + M("\\ln") + " (réciproque de " + M("e^x") + ") : " + M("x = \\ln(" + a + ")") + ".",
{ ctx: "exp-simple", canon: "ln(" + a + ")", guide: [GS("On applique " + M("\\ln") + " des deux côtés : " + M("x") + " = ?", Math.log(a), M("\\ln(" + a + ")") + ".")], traps: [TR(Math.log10(a), "ln est le logarithme de base e, pas de base 10."), TR(a / Math.E, "\\(e^x\\) n'est pas \\(e · x\\) : on applique ln."), TR(Math.exp(a), "C'est \\(e^{" + a + "}\\) ; on cherche x tel que \\(e^x = " + a + "\\).")] }); }
if (t === "eaff") { const p = pk([2, 3]), q = nz(-3, 3), a = pk([2, 3, 5]), v = (Math.log(a) - q) / p;
return QN("Résous " + M("e^{" + lin(p, q) + "} = " + a) + " (valeur exacte).", v, M(lin(p, q) + " = \\ln(" + a + ")") + ", donc " + M("x = \\frac{\\ln(" + a + ")" + sg(-q) + "}{" + p + "}") + ".",
{ ctx: "exp-affine", canon: "(ln(" + a + ")" + (q < 0 ? " + " + -q : " - " + q) + ")/" + p, guide: [GS(M(lin(p, q)) + " = ?", Math.log(a), M("\\ln(" + a + ")") + "."), GS(M("x") + " ?", v, M("\\frac{\\ln(" + a + ")" + sg(-q) + "}{" + p + "}") + ".")],
traps: [TR(Math.log(a) / p - q, (q < 0 ? "On ajoute " + -q : "On retire " + q) + " avant de diviser par " + p + "."), TR((Math.log(a) + q) / p, "Attention au signe : on " + (q < 0 ? "ajoute " + -q : "retire " + q) + "."), TR((a - q) / p, "Applique d'abord ln : " + p + "x " + (q < 0 ? "−" : "+") + " " + Math.abs(q) + " = ln(" + a + ").")] }); }
const p = pk([2, 3]), q = nz(-4, 4), k = pk([1, 2]), v = (Math.exp(k) - q) / p;
return QN("Résous " + M("\\ln(" + lin(p, q) + ") = " + k) + " (valeur exacte).", v, M(lin(p, q) + " = e^{" + k + "}") + ", donc " + M("x = \\frac{e^{" + k + "}" + sg(-q) + "}{" + p + "}") + ".",
{ ctx: "ln-affine", canon: "(e^" + k + (q < 0 ? " + " + -q : " - " + q) + ")/" + p, guide: [GS(M(lin(p, q)) + " = ?", Math.exp(k), M("e^{" + k + "}") + "."), GS(M("x") + " ?", v, M("\\frac{e^{" + k + "}" + sg(-q) + "}{" + p + "}") + ".")],
traps: [TR((k - q) / p, "\\(\\ln(u) = " + k + "\\) donne \\(u = e^{" + k + "}\\), pas \\(u = " + k + "\\)."), TR((Math.log(k) - q) / p, "On applique l'exponentielle (réciproque de ln)."), TR(Math.exp(k) / p - q, (q < 0 ? "On ajoute " + -q : "On retire " + q) + " avant de diviser par " + p + ".")] }); },
() => { const t = pk(["exp", "ln", "lnpow"]);
if (t === "exp") { const a = pk([2, 3, 4, 5, -2, -3]), k = pk([2, 3, -1, -2]), b = nz(-5, 5), kS = k === -1 ? "-x" : k + "x", bS = (b < 0 ? " - " + -b : " + " + b), ans = a * k + "*exp(" + kS + ")" + bS;
return QX("Dérive " + M("f(x) = " + a + "e^{" + kx(k) + "}" + sg(b) + "x") + ".", ans, M("(e^{" + kx(k) + "})' = " + k + "e^{" + kx(k) + "}") + ", donc " + M("f'(x) = " + a * k + "e^{" + kx(k) + "}" + sg(b)) + ".",
{ ctx: "derivee-exp", guide: [GX("Dérivée de " + M("e^{" + kx(k) + "}") + " ?", k + "*exp(" + kS + ")", M(k + "e^{" + kx(k) + "}") + "."), GX(M("f'(x)") + " ?", ans, M(a * k + "e^{" + kx(k) + "}" + sg(b)) + ".")],
traps: [TX(a + "*exp(" + kS + ")" + bS, "\\(e^{" + kS + "}\\) est une composée : multiplie par la dérivée de " + kS + "."), TX(a * k + "*exp(" + kS + ")" + bS + "x", "La dérivée de " + b + "x est " + b + "."), TX(a * k + "*x*exp(" + kS + " - 1)" + bS, "\\(e^u\\) n'est pas une puissance : \\((e^u)' = u'·e^u\\), l'exposant ne change pas.")] }); }
if (t === "ln") { const a = pk([2, 3, 4, 5, -2, -3]), b = nz(-4, 4), ans = a + "/x " + (b < 0 ? "- " + -2 * b : "+ " + 2 * b) + "x";
return QX("Dérive " + M("f(x) = " + a + "\\ln(x)" + sg(b) + "x^2") + " (pour " + M("x > 0") + ").", ans, M("(\\ln x)' = \\frac{1}{x}") + ", donc " + M("f'(x) = \\frac{" + a + "}{x}" + sg(2 * b) + "x") + ".",
{ ctx: "derivee-ln", pos: true, guide: [GX("Dérivée de " + M("\\ln(x)") + " ?", "1/x", M("\\frac{1}{x}") + ".", true), GX(M("f'(x)") + " ?", ans, M("\\frac{" + a + "}{x}" + sg(2 * b) + "x") + ".", true)],
traps: [TX(a + "*ln(x) " + (b < 0 ? "- " + -2 * b : "+ " + 2 * b) + "x", "La dérivée de ln(x) est 1/x."), TX(a + "/x " + (b < 0 ? "- " + -b : "+ " + b) + "x", "(x²)' = 2x."), TX(-a + "/x^2 " + (b < 0 ? "- " + -2 * b : "+ " + 2 * b) + "x", "1/x est la dérivée de ln(x) ; −1/x² est celle de 1/x.")] }); }
const n = pk([2, 3, 4, 5]), a = pk([1, 2, 3]), ans = a * n + "/x";
return QX("Dérive " + M("f(x) = " + (a === 1 ? "" : a) + "\\ln\\left(x^{" + n + "}\\right)") + " (pour " + M("x > 0") + "). Simplifie d'abord avec une propriété de " + M("\\ln") + ".", ans, M("\\ln(x^{" + n + "}) = " + n + "\\ln(x)") + ", donc " + M("f'(x) = \\frac{" + a * n + "}{x}") + ".",
{ ctx: "ln-puissance", pos: true, guide: [GX("Écris " + M("f(x)") + " avec " + M("\\ln(x)") + " seul.", a * n + "*ln(x)", M(a * n + "\\ln(x)") + ".", true), GX(M("f'(x)") + " ?", ans, M("\\frac{" + a * n + "}{x}") + ".", true)],
traps: [TX(a + "/x^" + n, "ln(xⁿ) = n·ln(x) : sa dérivée est n/x."), TX(a + "/x", "\\(\\ln(x^{" + n + "}) = " + n + "\\ln(x)\\) : le facteur " + n + " reste."), TX(a * n + "*ln(x)", "Il reste à dériver : (ln x)' = 1/x.")] }); },
() => { const t = pk(["inv", "exp", "exp2"]);
if (t === "inv") { const a = pk([1, 2, 3]), m = pk([2, 3, 4, 5]), k = pk([2, 3, 5]), b = a * m, v = k * Math.log(m);
return QN("Calcule " + M("\\int_{" + a + "}^{" + b + "} \\frac{" + k + "}{x}\\,dx") + " (valeur exacte).", v, "Primitive " + M(k + "\\ln(x)") + " : " + M(k + "\\ln(" + b + ") - " + k + "\\ln(" + a + ") = " + k + "\\ln\\left(\\frac{" + b + "}{" + a + "}\\right) = " + k + "\\ln(" + m + ")") + ".",
{ ctx: "integrale-inverse", canon: k + "*ln(" + m + ")", guide: [GX("Une primitive de " + M("\\frac{" + k + "}{x}") + " (pour " + M("x > 0") + ") ?", k + "*ln(x)", M(k + "\\ln(x)") + ".", true), GS("Intégrale ?", v, M(k + "\\ln(" + m + ")") + ".")],
traps: [TR(Math.log(m), "N'oublie pas le facteur " + k + "."), TR(k / a - k / b, "La primitive de 1/x est ln(x), pas −1/x."), TR(k * Math.log(b), "Il faut soustraire F(" + a + ") = " + k + "ln(" + a + ")" + (a === 1 ? " = 0 : vérifie tes bornes" : "") + ".")] }); }
if (t === "exp") { const m = pk([2, 3, 4, 5]), k = pk([2, 3, 4]), v = k * (m - 1);
return QN("Calcule " + M("\\int_0^{\\ln(" + m + ")} " + k + "e^{x}\\,dx") + ".", v, "Primitive " + M(k + "e^x") + " : " + M(k + "e^{\\ln(" + m + ")} - " + k + "e^0 = " + k * m + " - " + k + " = " + v) + ".",
{ ctx: "integrale-exp", guide: [GS("Que vaut " + M("e^{\\ln(" + m + ")}") + " ?", m, M(m) + "."), GS("Intégrale " + M("\\left[" + k + "e^x\\right]_0^{\\ln(" + m + ")}") + " ?", v, M(v) + ".")],
traps: [TR(k * m, "Il faut soustraire " + k + "e⁰ = " + k + "."), TR(k * Math.log(m), "La primitive de \\(e^x\\) est \\(e^x\\)."), TR(k * (m - 1) * Math.log(m), "\\(e^{\\ln " + m + "} = " + m + "\\).")] }); }
const k = pk([2, 4, 6]), v = (k / 2) * (Math.E ** 2 - 1);
return QN("Calcule " + M("\\int_0^{1} " + k + "e^{2x}\\,dx") + " (valeur exacte).", v, "Primitive " + M(fT(k / 2) + "e^{2x}") + " : " + M(fT(k / 2) + "(e^{2} - 1)") + ".",
{ ctx: "integrale-exp2x", canon: fS(k / 2) + "*(e^2 - 1)", guide: [GX("Une primitive de " + M(k + "e^{2x}") + " ?", fS(k / 2) + "*exp(2x)", M(fT(k / 2) + "e^{2x}") + "."), GS("Intégrale ?", v, M(fT(k / 2) + "(e^2 - 1)") + ".")],
traps: [TR(k * (Math.E ** 2 - 1), "La primitive de \\(e^{2x}\\) est \\(e^{2x}/2\\)."), TR((k / 2) * Math.E ** 2, "Il faut soustraire la valeur en 0 : e⁰ = 1."), TR(2 * k * (Math.E ** 2 - 1), "On divise par 2, on ne multiplie pas.")] }); },
],
2: [
() => { const t = pk(["xln", "xexp", "x2ln"]);
if (t === "xln") { const a = pk([2, 3, 4, -2]), ans = a + "*ln(x) + " + a;
return QX("Dérive " + M("f(x) = " + a + "x\\ln(x)") + " (pour " + M("x > 0") + ").", ans, "Règle du produit : " + M("f'(x) = " + a + "\\ln(x) + " + a + "x \\cdot \\frac{1}{x} = " + a + "\\ln(x)" + sg(a)) + ".",
{ ctx: "produit-ln", pos: true, guide: [GX(M("u = " + a + "x") + ", " + M("v = \\ln(x)") + ". Que vaut " + M("u'v") + " ?", a + "*ln(x)", M(a + "\\ln(x)") + ".", true), GX(M("uv'") + " (simplifié) ?", String(a), M(a) + ".", true), GX(M("f'(x)") + " ?", ans, M(a + "\\ln(x)" + sg(a)) + ".", true)],
traps: [TX(a + "/x", "C'est un produit : (uv)' = u'v + uv'."), TX(a + "*ln(x)", "Il manque uv' = " + a + "x · 1/x = " + a + "."), TX(String(a), "Il manque u'v = " + a + "ln(x).")] }); }
if (t === "xexp") { const b = nz(-4, 4), ans = "(x " + (b + 1 < 0 ? "- " + -(b + 1) : "+ " + (b + 1)) + ")*exp(x)";
if (b === -1) return null;
return QX("Dérive " + M("f(x) = (" + lin(1, b) + ")e^{x}") + ".", ans, M("f'(x) = 1 \\cdot e^x + (" + lin(1, b) + ")e^x = (" + lin(1, b + 1) + ")e^x") + ".",
{ ctx: "produit-exp", guide: [GX(M("u'v") + " avec " + M("u = " + lin(1, b)) + ", " + M("v = e^x") + " ?", "exp(x)", M("e^x") + "."), GX(M("uv'") + " ?", "(" + linS(1, b) + ")*exp(x)", M("(" + lin(1, b) + ")e^x") + "."), GX(M("f'(x)") + " (factorisé par " + M("e^x") + ") ?", ans, M("(" + lin(1, b + 1) + ")e^x") + ".")],
traps: [TX("exp(x)", "C'est un produit : (uv)' = u'v + uv'."), TX("(" + linS(1, b) + ")*exp(x)", "Il manque \\(u'v = 1 · e^x\\)."), TX("(" + linS(1, b - 1) + ")*exp(x)", "u'v + uv' : on additionne \\(e^x\\).")] }); }
const a = pk([1, 2, 3]), aX = (a === 1 ? "" : a) + "x", ans = 2 * a + "x*ln(x) + " + aX;
return QX("Dérive " + M("f(x) = " + (a === 1 ? "" : a) + "x^2\\ln(x)") + " (pour " + M("x > 0") + ").", ans, M("f'(x) = " + 2 * a + "x\\ln(x) + " + (a === 1 ? "" : a) + "x^2 \\cdot \\frac{1}{x} = " + 2 * a + "x\\ln(x) + " + (a === 1 ? "" : a) + "x") + ".",
{ ctx: "produit-x2ln", pos: true, guide: [GX(M("u'v") + " ?", 2 * a + "x*ln(x)", M(2 * a + "x\\ln(x)") + ".", true), GX(M("uv'") + " (simplifié) ?", aX, M(aX) + ".", true), GX(M("f'(x)") + " ?", ans, M(2 * a + "x\\ln(x) + " + (a === 1 ? "" : a) + "x") + ".", true)],
traps: [TX(2 * a + "x/x", "C'est un produit : (uv)' = u'v + uv'."), TX(2 * a + "x*ln(x)", "Il manque uv' = " + (a === 1 ? "" : a) + "x² · 1/x."), TX(2 * a + "x*ln(x) + " + a, "x² · 1/x = x.")] }); },
() => { if (R.rand() < 0.5) { const [p, q] = pk([[2, 3], [2, 5], [3, 4], [2, 4], [3, 5], [2, 6], [4, 5]]), S = p + q, Pr = p * q;
return QSet("Résous " + M("e^{2x} - " + S + "e^{x} + " + Pr + " = 0") + " (valeurs exactes ; sépare-les par « ; »).", [Math.log(p), Math.log(q)],
"Avec " + M("X = e^x") + " : " + M("X^2 - " + S + "X + " + Pr + " = (X - " + p + ")(X - " + q + ") = 0") + ", donc " + M("e^x = " + p) + " ou " + M("e^x = " + q) + " : " + M("x = \\ln(" + p + ")") + " ou " + M("x = \\ln(" + q + ")") + ".",
{ ctx: "exp-quadratique", guide: [GSet("Avec " + M("X = e^x") + ", résous " + M("X^2 - " + S + "X + " + Pr + " = 0") + ".", [p, q], M(p) + " et " + M(q) + "."), GSet("Valeurs de " + M("x") + " ?", [Math.log(p), Math.log(q)], M("\\ln(" + p + ")") + " et " + M("\\ln(" + q + ")") + ".")],
traps: [TSt([p, q], "Ce sont les valeurs de \\(X = e^x\\) : il reste à prendre ln."), TSt([Math.log10(p), Math.log10(q)], "ln, pas log de base 10."), TSt([Math.log(p)], "Il y a deux solutions.")] }); }
const x0 = pk([2, 3, 4]), a = R.int(1, 5), b = x0 * (x0 + a);
return QN("Résous " + M("\\ln(x) + \\ln(x + " + a + ") = \\ln(" + b + ")") + ".", x0, M("\\ln(x(x + " + a + ")) = \\ln(" + b + ")") + " donne " + M("x^2 + " + a + "x - " + b + " = 0") + " : " + M("x = " + x0) + " ou " + M("x = " + (-x0 - a)) + ". Seul " + M("x = " + x0) + " est positif (ln).",
{ ctx: "ln-somme", guide: [GSet("Solutions de " + M("x(x + " + a + ") = " + b) + " ?", [x0, -x0 - a], M(x0) + " et " + M(-x0 - a) + "."), GS("Solution admissible (" + M("x > 0") + ") ?", x0, M(x0) + ".")],
traps: [TR(-x0 - a, "ln(x) n'existe que pour x > 0 : cette valeur est exclue."), TR(b - a, "ln(x) + ln(x + " + a + ") = ln(x(x + " + a + ")), pas ln(2x + " + a + ")."), TR(r6((b - a) / 2), "ln(a) + ln(b) = ln(a·b) : on multiplie.")] }); },
() => { const t = pk(["lnq", "expq", "lnl"]);
if (t === "lnq") { const a = pk([1, 2, 3]), b = pk([1, 2, 4, 5]), ans = 2 * a + "x/(" + tp([a, 0, b]) + ")";
return QX("Dérive " + M("f(x) = \\ln(" + P2([a, 0, b]) + ")") + ".", ans, M("(\\ln u)' = \\frac{u'}{u}") + " : " + M("f'(x) = \\frac{" + 2 * a + "x}{" + P2([a, 0, b]) + "}") + ".",
{ ctx: "ln-compose", guide: [GX("Dérivée de " + M("u(x) = " + P2([a, 0, b])) + " ?", 2 * a + "x", M(2 * a + "x") + "."), GX(M("f'(x) = \\frac{u'}{u}") + " ?", ans, M("\\frac{" + 2 * a + "x}{" + P2([a, 0, b]) + "}") + ".")],
traps: [TX("1/(" + tp([a, 0, b]) + ")", "Composée : multiplie par u'(x) = " + 2 * a + "x."), TX(2 * a + "x", "(ln u)' = u'/u : on divise par u."), TX("1/(" + 2 * a + "x)", "C'est u'/u, pas 1/u'.")] }); }
if (t === "expq") { const c = nz(-3, 3), k = pk([1, 2, 3]), ans = 2 * k + "x*exp(" + tp([k, 0, c]) + ")";
return QX("Dérive " + M("f(x) = e^{" + P2([k, 0, c]) + "}") + ".", ans, M("(e^u)' = u'e^u") + " : " + M("f'(x) = " + 2 * k + "x\\,e^{" + P2([k, 0, c]) + "}") + ".",
{ ctx: "exp-compose", guide: [GX("Dérivée de l'exposant " + M(P2([k, 0, c])) + " ?", 2 * k + "x", M(2 * k + "x") + "."), GX(M("f'(x)") + " ?", ans, M(2 * k + "x\\,e^{" + P2([k, 0, c]) + "}") + ".")],
traps: [TX("exp(" + tp([k, 0, c]) + ")", "Composée : multiplie par la dérivée de l'exposant."), TX("(" + tp([k, 0, c]) + ")*exp(" + tp([k, 0, c]) + " - 1)", "\\(e^u\\) n'est pas une puissance de u : \\((e^u)' = u'·e^u\\)."), TX(2 * k + "x*exp(" + 2 * k + "x)", "On garde l'exposant tel quel et on multiplie par sa dérivée.")] }); }
const a = pk([2, 3, 5]), b = nz(-4, 4), ans = a + "/(" + linS(a, b) + ")";
return QX("Dérive " + M("f(x) = \\ln(" + lin(a, b) + ")") + ".", ans, M("f'(x) = \\frac{" + a + "}{" + lin(a, b) + "}") + " (" + M("\\frac{u'}{u}") + ").",
{ ctx: "ln-affine", guide: [GX(M("u'(x)") + " pour " + M("u = " + lin(a, b)) + " ?", String(a), M(a) + "."), GX(M("f'(x)") + " ?", ans, M("\\frac{" + a + "}{" + lin(a, b) + "}") + ".")],
traps: [TX("1/(" + linS(a, b) + ")", "Composée : multiplie par u' = " + a + "."), TX("1/x", "ln(" + linS(a, b) + ") n'est pas ln(x)."), TX(a + "/x", "u'/u : on divise par u = " + linS(a, b) + ".")] }); },
],
3: [
() => { if (R.rand() < 0.5) { const a = pk([2, 3, 5]), v = Math.log(a) - 1;
return QN("Donne l'ordonnée à l'origine de la tangente au graphe de " + M("f(x) = \\ln(x)") + " au point d'abscisse " + M(a) + " (valeur exacte).", v, M("f(" + a + ") = \\ln(" + a + ")") + ", " + M("f'(" + a + ") = \\frac{1}{" + a + "}") + " : " + M("y = \\frac{1}{" + a + "}(x - " + a + ") + \\ln(" + a + ") = \\frac{x}{" + a + "} + \\ln(" + a + ") - 1") + " ; ordonnée à l'origine " + M("\\ln(" + a + ") - 1") + "." ,
{ ctx: "tangente-ln", canon: "ln(" + a + ") - 1", guide: [GS(M("f(" + a + ")") + " ?", Math.log(a), M("\\ln(" + a + ")") + "."), GS("Pente " + M("f'(" + a + ")") + " ?", 1 / a, M("\\frac{1}{" + a + "}") + "."), GS("Ordonnée à l'origine ?", v, M("\\ln(" + a + ") - 1") + ".")],
traps: [TR(Math.log(a), "C'est f(" + a + ") ; l'ordonnée à l'origine est la valeur de la tangente en x = 0."), TR(Math.log(a) + 1, "y = (1/" + a + ")(x − " + a + ") + ln(" + a + ") : en x = 0, on retire 1."), TR(1 / a, "C'est la pente.")] }); }
const a = pk([2, 3, -1, -2]), v = Math.exp(a) * (1 - a);
return QN("Donne l'ordonnée à l'origine de la tangente au graphe de " + M("f(x) = e^{x}") + " au point d'abscisse " + M(a) + " (valeur exacte).", v, "Pente et valeur " + M("e^{" + a + "}") + " : " + M("y = e^{" + a + "}(x" + sg(-a) + ") + e^{" + a + "}") + ", en " + M("x = 0") + " : " + M("e^{" + a + "}(1" + sg(-a) + ") = " + fT(1 - a) + "e^{" + a + "}") + ".",
{ ctx: "tangente-exp", canon: fS(1 - a) + "*e^(" + a + ")", guide: [GS(M("f(" + a + ") = f'(" + a + ")") + " ?", Math.exp(a), M("e^{" + a + "}") + "."), GS("Ordonnée à l'origine ?", v, M(fT(1 - a) + "e^{" + a + "}") + ".")],
traps: [TR(Math.exp(a), "C'est f(" + a + ") ; calcule la tangente en x = 0."), TR(Math.exp(a) * (1 + a), "\\(y = e^a(x − a) + e^a\\) : en \\(x = 0\\), \\(e^a(1 − a)\\)."), TR(1, "C'est f(0), pas la tangente en 0.")] }); },
() => { if (R.rand() < 0.5) { const a = pk([2, 3, 4, 5]), v = a - a * Math.log(a);
return QN("Quelle est la valeur minimale de " + M("f(x) = x - " + a + "\\ln(x)") + " sur " + M("]0 \\,;\\, +\\infty[") + " (valeur exacte) ?", v, M("f'(x) = 1 - \\frac{" + a + "}{x}") + " s'annule en " + M("x = " + a) + " (− puis +) : minimum " + M("f(" + a + ") = " + a + " - " + a + "\\ln(" + a + ")") + ".",
{ ctx: "minimum-ln", canon: a + " - " + a + "*ln(" + a + ")", guide: [GX(M("f'(x)") + " ?", "1 - " + a + "/x", M("1 - \\frac{" + a + "}{x}") + ".", true), GS("Où " + M("f'") + " s'annule-t-elle ?", a, M(a) + "."), GS("Valeur minimale ?", v, M(a + " - " + a + "\\ln(" + a + ")") + ".")],
traps: [TR(a, "C'est l'abscisse du minimum ; on demande la valeur f(" + a + ")."), TR(a - Math.log(a), "f(" + a + ") = " + a + " − " + a + "·ln(" + a + ")."), TR(1 - Math.log(a), "Remplace x par " + a + " dans f, pas dans f'.")] }); }
const k = pk([2, 3, 4]), v = k / Math.E;
return QN("Quelle est la valeur maximale de " + M("f(x) = x\\,e^{-\\frac{x}{" + k + "}}") + " pour " + M("x \\geq 0") + " (valeur exacte) ?", v, M("f'(x) = \\left(1 - \\frac{x}{" + k + "}\\right)e^{-\\frac{x}{" + k + "}}") + " s'annule en " + M("x = " + k) + " : maximum " + M("f(" + k + ") = " + k + "e^{-1} = \\frac{" + k + "}{e}") + ".",
{ ctx: "maximum-exp", canon: k + "/e", guide: [GX(M("f'(x)") + " ?", "(1 - x/" + k + ")*exp(-x/" + k + ")", M("\\left(1 - \\frac{x}{" + k + "}\\right)e^{-\\frac{x}{" + k + "}}") + "."), GS("Où " + M("f'") + " s'annule-t-elle ?", k, M(k) + "."), GS("Valeur maximale ?", v, M("\\frac{" + k + "}{e}") + ".")],
traps: [TR(k, "C'est l'abscisse du maximum ; calcule f(" + k + ")."), TR(k * Math.E, "\\(e^{−1} = 1/e\\)."), TR(1 / Math.E, "f(" + k + ") = " + k + "\\(· e^{−1}\\).")] }); },
() => { const t = pk(["uu", "uexp", "lnx"]);
if (t === "uu") { const a = pk([1, 2, 3]), v = Math.log(a * a + 1);
return QN("Calcule " + M("\\int_0^{" + a + "} \\frac{2x}{x^2 + 1}\\,dx") + " (valeur exacte).", v, "Forme " + M("\\frac{u'}{u}") + " avec " + M("u = x^2 + 1 > 0") + " : primitive " + M("\\ln(x^2 + 1)") + ", donc " + M("\\ln(" + (a * a + 1) + ") - \\ln(1) = \\ln(" + (a * a + 1) + ")") + ".",
{ ctx: "u-prime-sur-u", canon: "ln(" + (a * a + 1) + ")", guide: [GX("Une primitive ?", "ln(x^2 + 1)", M("\\ln(x^2 + 1)") + "."), GS("Intégrale ?", v, M("\\ln(" + (a * a + 1) + ")") + ".")],
traps: [TR(v / 2, "Le numérateur 2x est exactement u' : pas de facteur 1/2."), TR(1 - 1 / (a * a + 1), "u'/u se primitive en ln(u)."), TR(2 * v, "Le numérateur 2x est déjà u'.")] }); }
if (t === "uexp") { const a = pk([1, 2]), v = (Math.exp(a * a) - 1) / 2;
return QN("Calcule " + M("\\int_0^{" + a + "} x\\,e^{x^2}\\,dx") + " (valeur exacte).", v, "Forme " + M("\\frac{1}{2}u'e^{u}") + " avec " + M("u = x^2") + " : primitive " + M("\\frac{1}{2}e^{x^2}") + ", donc " + M("\\frac{e^{" + a * a + "} - 1}{2}") + ".",
{ ctx: "u-prime-exp", canon: "(e^" + a * a + " - 1)/2", guide: [GX("Une primitive de " + M("x\\,e^{x^2}") + " ?", "exp(x^2)/2", M("\\frac{1}{2}e^{x^2}") + "."), GS("Intégrale ?", v, M("\\frac{e^{" + a * a + "} - 1}{2}") + ".")],
traps: [TR(Math.exp(a * a) - 1, "\\((e^{x^2})' = 2x·e^{x^2}\\) : il faut le facteur 1/2."), TR(Math.exp(a * a) / 2, "Il faut soustraire la valeur en 0 : e⁰/2."), TR(a * Math.exp(a * a), "Il faut une primitive, pas f(" + a + ").")] }); }
const k = pk([2, 3, 4]), v = (k * k) / 2;
return QN("Calcule " + M("\\int_1^{e^{" + k + "}} \\frac{\\ln(x)}{x}\\,dx") + ".", v, "Forme " + M("u'u") + " avec " + M("u = \\ln(x)") + " : primitive " + M("\\frac{(\\ln x)^2}{2}") + ", donc " + M("\\frac{" + k + "^2}{2} - 0 = " + fT(v)) + ".",
{ ctx: "ln-sur-x", guide: [GX("Une primitive de " + M("\\frac{\\ln(x)}{x}") + " ?", "ln(x)^2/2", M("\\frac{(\\ln x)^2}{2}") + ".", true), GS("Que vaut " + M("\\ln\\left(e^{" + k + "}\\right)") + " ?", k, M(k) + "."), GS("Intégrale ?", v, M(fT(v)) + ".")],
traps: [TR(k * k, "(u²)' = 2u·u' : primitive de u·u' = u²/2."), TR(k, "\\(\\ln(e^{" + k + "}) = " + k + "\\), mais la primitive est (ln x)²/2."), TR(k / 2, "La primitive de ln(x)/x est (ln x)²/2 : on élève au carré.")] }); },
],
};


const CR = {
1: [



() => { const c = pk([["bacteries", "Une culture compte", "bactéries", "heures", "bactéries par heure", [200, 500, 1000], [0.3, 0.4, 0.5], [3, 4, 5, 6]], ["ville", "Une ville compte", "habitants", "ans", "habitants par an", [12000, 25000, 40000], [0.015, 0.02, 0.025], [10, 15, 20]], ["placement", "Un capital placé à intérêt continu vaut", "CHF", "ans", "CHF par an", [5000, 8000, 10000], [0.02, 0.03, 0.04], [5, 10, 15]]]),
N0 = pk(c[5]), k = pk(c[6]), T = pk(c[7]), kT = r6(k * T), NT = N0 * Math.exp(kT), v = k * NT;
return QR(c[1] + " " + M(nb(N0)) + " " + c[2] + " au départ et suit le modèle " + M("N(t) = " + nb(N0) + "\\,e^{" + nb(k) + "t}") + " (" + M("t") + " en " + c[3] + "). À quelle vitesse " + M("N") + " augmente-t-il à l'instant " + M("t = " + T) + ", c'est-à-dire combien vaut " + M("N'(" + T + ")") + " (en " + c[4] + ", " + RND[1] + ") ?", v, 1,
M("N'(t) = " + nb(k) + " \\cdot " + nb(N0) + "\\,e^{" + nb(k) + "t} = " + nb(k) + "\\,N(t)") + " ; " + M("N(" + T + ") \\approx " + nb(Math.round(NT))) + ", donc " + M("N'(" + T + ") \\approx " + nb(Math.round(v))) + " " + c[4] + ".",
{ ctx: "vitesse-" + c[0], guide: [GS(M("N(" + T + ")") + " (" + RND[1] + ") ?", NT, M("\\approx " + nb(Math.round(NT))) + ".", 1), GS(M("N'(" + T + ") = " + nb(k) + " \\cdot N(" + T + ")") + " (" + RND[1] + ") ?", v, M("\\approx " + nb(Math.round(v))) + ".", 1)],
traps: [TR(NT, "C'est la valeur N(" + T + ") ; la vitesse est la dérivée N'(" + T + ") = k · N(" + T + ")."), TR(k * N0, "C'est la vitesse au départ (t = 0) ; ici t = " + T + "."), TR(NT / T, "N(t) ÷ t est un taux moyen ; on veut la vitesse instantanée N'(t).")] }); },
() => { if (R.rand() < 0.5) { const k = pk([0.02, 0.035, 0.05, 0.07, 0.1, 0.25]), u = k >= 0.25 ? "heures" : "ans", T = Math.log(2) / k;
return QR("Une grandeur suit le modèle " + M("N(t) = N_0\\,e^{" + nb(k) + "t}") + " (" + M("t") + " en " + u + "). Quel est son temps de doublement, en " + u + " (" + RND[0.1] + ") ?", T, 0.1,
M("e^{" + nb(k) + "T} = 2 \\iff T = \\frac{\\ln 2}{" + nb(k) + "} \\approx " + dT(T, 1)) + " " + u + ".",
{ ctx: "doublement", guide: [GS(M("e^{" + nb(k) + "T} = 2") + " donne " + M(nb(k) + "T = \\ln 2") + ". Que vaut " + M("\\ln 2") + " (" + RND[0.001] + ") ?", Math.log(2), M("\\approx 0{,}693") + ".", 0.001), GS(M("T") + " (" + RND[0.1] + ") ?", T, M("\\approx " + dT(T, 1)) + ".", 0.1)],
traps: [TR(2 / k, "On résout \\(e^{kT} = 2\\), donc T = ln(2) ÷ k."), TR(1 / k, "Il manque le facteur ln 2."), TR(Math.log(2) * k, "On divise ln 2 par k.")] }); }
const T = pk([20, 30, 45, 5, 8]), u = T >= 20 ? "minutes" : "heures", k = Math.log(2) / T;
return QR("Une population de cellules double toutes les " + M(T) + " " + u + ". Dans le modèle " + M("N(t) = N_0\\,e^{kt}") + " (" + M("t") + " en " + u + "), que vaut " + M("k") + " (" + RND[0.001] + ") ?", k, 0.001,
M("e^{" + T + "k} = 2 \\iff k = \\frac{\\ln 2}{" + T + "} \\approx " + dT(k, 3)) + ".",
{ ctx: "taux-doublement", guide: [GS("Équation : " + M("e^{" + T + "k} = 2") + ". Que vaut " + M(T + "k") + " (" + RND[0.001] + ") ?", Math.log(2), M("\\ln 2 \\approx 0{,}693") + ".", 0.001), GS(M("k") + " (" + RND[0.001] + ") ?", k, M("\\approx " + dT(k, 3)) + ".", 0.001)],
traps: [TR(2 / T, "On résout \\(e^{kT} = 2\\), donc k = ln(2) ÷ T."), TR(1 / (2 * T), "On cherche \\(e^{kT} = 2\\) (la quantité double), puis on applique ln."), TR(Math.log(2) * T, "On divise ln 2 par " + T + ".")] }); },
() => { const s = pk([["de l'iode 131", 8, "jours", [5, 12, 20]], ["du césium 137", 30, "ans", [10, 45, 75]], ["d'un médicament", 6, "heures", [3, 9, 15]], ["du strontium 90", 29, "ans", [10, 50, 70]]]), t = pk(s[3]), m0 = pk([20, 40, 50, 80]), u = s[0] === "d'un médicament" ? "mg" : "g", k = Math.log(2) / s[1], v = m0 * Math.exp(-k * t);
return QR("La demi-vie " + s[0] + " est " + M(s[1]) + " " + s[2] + ". Il y en a " + M(m0 + tu(u)) + " au départ. Avec le modèle " + M("m(t) = m_0\\,e^{-kt}") + ", combien en reste-t-il (en " + u + ", " + RND[0.1] + ") après " + M(t) + " " + s[2] + " ?", v, 0.1,
M("e^{-" + s[1] + "k} = \\frac{1}{2} \\iff k = \\frac{\\ln 2}{" + s[1] + "} \\approx " + dT(k, 4)) + " ; " + M("m(" + t + ") = " + m0 + "\\,e^{-" + t + "k} = " + m0 + " \\cdot 2^{-\\frac{" + t + "}{" + s[1] + "}} \\approx " + dT(v, 1)) + " " + u + ".",
{ ctx: "demi-vie-" + s[2], guide: [GS(M("k = \\frac{\\ln 2}{" + s[1] + "}") + " (" + RND[0.0001] + ") ?", k, M("\\approx " + dT(k, 4)) + ".", 0.0001), GS("Masse restante (" + RND[0.1] + ") ?", v, M("\\approx " + dT(v, 1)) + " " + u + ".", 0.1)],
traps: [TR(m0 * (1 - t / (2 * s[1])), "La décroissance n'est pas linéaire : \\(m_0 · e^{−kt}\\)."), TR(m0 / 2 / (t / s[1]), "On ne divise pas par le nombre de demi-vies : \\(m_0 · (1/2)^{t/T}\\)."), TR(m0 * Math.exp(-t / s[1]), "k = ln 2 ÷ T, pas 1 ÷ T.")] }); },
],
2: [
() => { const r = pk([2, 3, 1.5, 4, 2.5]), t1 = pk([4, 5, 8, 10]), N0 = pk([100, 200, 500]), N1 = N0 * r, k = Math.log(r) / t1, it = pk([["bactéries", "heures"], ["levures", "heures"], ["abonnés", "mois"]]);
return QR("Au départ, on compte " + M(nb(N0)) + " " + it[0] + " ; après " + M(t1) + " " + it[1] + ", il y en a " + M(nb(N1)) + ". Dans le modèle " + M("N(t) = " + N0 + "\\,e^{kt}") + ", que vaut " + M("k") + " (" + RND[0.001] + ") ?", k, 0.001,
M(N0 + "\\,e^{" + t1 + "k} = " + nb(N1) + " \\iff e^{" + t1 + "k} = " + nb(r) + " \\iff k = \\frac{\\ln(" + nb(r) + ")}{" + t1 + "} \\approx " + dT(k, 3)) + ".",
{ ctx: "taux-" + it[0], guide: [GS("Rapport " + M("\\frac{N(" + t1 + ")}{N(0)}") + " ?", r, M(nb(r)) + "."), GS(M("\\ln") + " de ce rapport (" + RND[0.001] + ") ?", Math.log(r), M("\\approx " + dT(Math.log(r), 3)) + ".", 0.001), GS(M("k") + " (" + RND[0.001] + ") ?", k, M("\\approx " + dT(k, 3)) + ".", 0.001)],
traps: [TR((r - 1) / t1, "Ce serait un taux linéaire : ici, k = ln(" + dS(r) + ") ÷ " + t1 + "."), TR(r / t1, "Prends le logarithme du rapport."), TR(Math.log(N1) / t1, "On prend ln du rapport N(" + t1 + ")/N(0), pas ln(N(" + t1 + ")).")] }); },
() => { const N0 = pk([100, 200, 500]), m = pk([5, 10, 20, 50]), S = N0 * m, k = pk([0.2, 0.35, 0.15, 0.5]), t = Math.log(m) / k;
return QR("Une colonie suit " + M("N(t) = " + N0 + "\\,e^{" + nb(k) + "t}") + " (" + M("t") + " en jours). Après combien de jours atteint-elle " + M(nb(S)) + " individus (" + RND[0.1] + ") ?", t, 0.1,
M("e^{" + nb(k) + "t} = \\frac{" + nb(S) + "}{" + N0 + "} = " + m + " \\iff t = \\frac{\\ln(" + m + ")}{" + nb(k) + "} \\approx " + dT(t, 1)) + " jours.",
{ ctx: "seuil", guide: [GS("Que doit valoir " + M("e^{" + nb(k) + "t}") + " ?", m, M(m) + "."), GS(M(nb(k) + "t = \\ln(" + m + ")") + ". Que vaut " + M("\\ln(" + m + ")") + " (" + RND[0.001] + ") ?", Math.log(m), M("\\approx " + dT(Math.log(m), 3)) + ".", 0.001), GS(M("t") + " (" + RND[0.1] + ") ?", t, M("\\approx " + dT(t, 1)) + " jours.", 0.1)],
traps: [TR(m / k, "Prends ln : t = ln(" + m + ") ÷ " + dS(k) + "."), TR(Math.log(S) / k, "On divise d'abord par N₀ = " + N0 + "."), TR(Math.log(m) * k, "On divise par k.")] }); },
() => { if (R.rand() < 0.6) { const p = pk([0.8, 0.6, 0.4, 0.35, 0.7]), n = -Math.log(p) / Math.log(2), t = 5730 * n;
return QR("Un os ne contient plus que " + M(dT(p * 100, 0) + " \\%") + " du carbone 14 qu'il contenait à sa formation. La demi-vie du carbone 14 est " + M("5\\text{'}730") + " ans. Quel est son âge (" + RND[10] + ") ?", t, 10,
M("\\left(\\frac{1}{2}\\right)^{n} = " + dT(p) + " \\iff n = -\\frac{\\ln(" + dT(p) + ")}{\\ln 2} \\approx " + dT(n, 3)) + " demi-vies, soit " + M("t \\approx " + nb(Math.round(t / 10) * 10)) + " ans.",
{ ctx: "carbone14", guide: [GS("Nombre de demi-vies " + M("n") + " tel que " + M("0{,}5^{n} = " + dT(p)) + " (" + RND[0.001] + ") ?", n, M("\\approx " + dT(n, 3)) + ".", 0.001), GS("Âge (" + RND[10] + ") ?", t, M("\\approx " + nb(Math.round(t / 10) * 10)) + " ans.", 10)],
traps: [TR(5730 * 2 * (1 - p), "La décroissance n'est pas linéaire : utilise ln."), TR(5730 * p, "On cherche le nombre de demi-vies n avec 0,5ⁿ = " + dS(p) + "."), TR(-5730 * Math.log(p), "Divise aussi par ln 2.")] }); }
const h = pk([4, 6, 8]), p = pk([0.2, 0.3, 0.1]), t = (-h * Math.log(p)) / Math.log(2);
return QR("La concentration d'un médicament dans le sang diminue de moitié toutes les " + M(h) + " heures. Après combien d'heures n'en reste-t-il que " + M(dT(p * 100, 0) + " \\%") + " (" + RND[0.1] + ") ?", t, 0.1,
M("0{,}5^{\\frac{t}{" + h + "}} = " + dT(p) + " \\iff t = " + h + " \\cdot \\frac{\\ln(" + dT(p) + ")}{\\ln(0{,}5)} \\approx " + dT(t, 1)) + " h.",
{ ctx: "medicament-temps", guide: [GS("Nombre de demi-vies (" + RND[0.001] + ") ?", t / h, M("\\approx " + dT(t / h, 3)) + ".", 0.001), GS("Durée en heures (" + RND[0.1] + ") ?", t, M("\\approx " + dT(t, 1)) + " h.", 0.1)],
traps: [TR(h * (1 - p) * 2, "La décroissance n'est pas linéaire."), TR(-h * Math.log(p), "Divise par ln 2 (ou par −ln 0,5)."), TR(t / h, "C'est le nombre de demi-vies : multiplie par " + h + " h.")] }); },
],
3: [
() => { const Ta = pk([18, 20, 22]), T0 = pk([80, 90, 95]), k = pk([0.05, 0.08, 0.1]);
if (R.rand() < 0.5) { const t = pk([10, 15, 20]), v = Ta + (T0 - Ta) * Math.exp(-k * t);
return QR("Un thé à " + M(T0 + tu("°C")) + " refroidit dans une pièce à " + M(Ta + tu("°C")) + " : " + M("T(t) = " + Ta + " + " + (T0 - Ta) + "e^{-" + nb(k) + "t}") + " (" + M("t") + " en minutes). Quelle est sa température après " + M(t) + " minutes (" + RND[0.1] + ") ?", v, 0.1,
M("T(" + t + ") = " + Ta + " + " + (T0 - Ta) + "e^{-" + nb(r6(k * t)) + "} \\approx " + dT(v, 1)) + " °C.",
{ ctx: "refroidissement-temperature", guide: [GS(M("e^{-" + nb(r6(k * t)) + "}") + " (" + RND[0.0001] + ") ?", Math.exp(-k * t), M("\\approx " + dT(Math.exp(-k * t), 4)) + ".", 0.0001), GS("Température (" + RND[0.1] + ") ?", v, M("\\approx " + dT(v, 1)) + " °C.", 0.1)],
traps: [TR((T0 - Ta) * Math.exp(-k * t), "Ajoute la température de la pièce, " + Ta + " °C."), TR(T0 * Math.exp(-k * t), "Le thé tend vers " + Ta + " °C, pas vers 0 : \\(T = " + Ta + " + " + (T0 - Ta) + "e^{−kt}\\)."), TR(T0 - k * t * (T0 - Ta), "La décroissance est exponentielle.")] }); }
const Tc = pk([40, 50]), r = (T0 - Ta) / (Tc - Ta), t = Math.log(r) / k;
return QR("Un thé à " + M(T0 + tu("°C")) + " refroidit dans une pièce à " + M(Ta + tu("°C")) + " : " + M("T(t) = " + Ta + " + " + (T0 - Ta) + "e^{-" + nb(k) + "t}") + " (" + M("t") + " en minutes). Au bout de combien de minutes atteint-il " + M(Tc + tu("°C")) + " (" + RND[0.1] + ") ?", t, 0.1,
M(Ta + " + " + (T0 - Ta) + "e^{-" + nb(k) + "t} = " + Tc + " \\iff e^{-" + nb(k) + "t} = \\frac{" + (Tc - Ta) + "}{" + (T0 - Ta) + "} \\iff t = \\frac{\\ln(" + fT(r) + ")}{" + nb(k) + "} \\approx " + dT(t, 1)) + " min.",
{ ctx: "refroidissement-temps", guide: [GS("Que doit valoir " + M("e^{-" + nb(k) + "t}") + " ? (fraction)", 1 / r, M("\\frac{" + (Tc - Ta) + "}{" + (T0 - Ta) + "}") + "."), GS("Durée (" + RND[0.1] + ") ?", t, M("t = \\frac{-\\ln(" + fT(1 / r) + ")}{" + nb(k) + "} \\approx " + dT(t, 1)) + " min.", 0.1)],
traps: [TR(Math.log(T0 / Tc) / k, "Retire d'abord la température de la pièce (" + Ta + " °C)."), TR((T0 - Tc) / (k * (T0 - Ta)), "La décroissance est exponentielle : utilise ln."), TR(-t, "Une durée est positive : ln(" + (Tc - Ta) + "/" + (T0 - Ta) + ") < 0 et on divise par −" + dS(k) + ".")] }); },
() => { const c = pk([["mots", "Une élève apprend du vocabulaire : après", "jours, elle connaît", "mots", 500, [0.1, 0.15, 0.2]], ["rumeur", "Dans un collège, après", "heures,", "élèves connaissent une rumeur", 800, [0.3, 0.25, 0.4]], ["ventes", "Un nouveau jeu se vend : après", "semaines,", "exemplaires ont été vendus", 2000, [0.2, 0.3, 0.15]]]),
L = c[4], k = pk(c[5]);
if (R.rand() < 0.5) { const t = Math.log(10) / k;
return QR(c[1] + " " + M("t") + " " + c[2] + " " + M("N(t) = " + nb(L) + "\\left(1 - e^{-" + nb(k) + "t}\\right)") + " " + c[3] + ". Quand atteint-on " + M("90\\,\\%") + " du maximum " + M(nb(L)) + " (" + RND[0.1] + ") ?", t, 0.1,
M(nb(L) + "\\left(1 - e^{-" + nb(k) + "t}\\right) = " + nb(0.9 * L) + " \\iff e^{-" + nb(k) + "t} = 0{,}1 \\iff t = \\frac{\\ln 10}{" + nb(k) + "} \\approx " + dT(t, 1)) + ".",
{ ctx: "limitee-" + c[0], guide: [GS("Que doit valoir " + M("e^{-" + nb(k) + "t}") + " ?", 0.1, M("0{,}1") + "."), GS(M("t") + " (" + RND[0.1] + ") ?", t, M("\\approx " + dT(t, 1)) + ".", 0.1)],
traps: [TR(-Math.log(0.9) / k, "Il faut \\(e^{−kt} = 0{,}1\\) (il reste 10 % à atteindre), pas 0,9."), TR(0.9 / k, "Utilise ln : t = ln(10) ÷ " + dS(k) + "."), TR(Math.log(10) * k, "On divise par k.")] }); }
const t = pk([5, 10]), v = L * (1 - Math.exp(-k * t));
return QR(c[1] + " " + M("t") + " " + c[2] + " " + M("N(t) = " + nb(L) + "\\left(1 - e^{-" + nb(k) + "t}\\right)") + " " + c[3] + ". Que vaut " + M("N(" + t + ")") + " (" + RND[1] + ") ?", v, 1,
M("N(" + t + ") = " + nb(L) + "\\left(1 - e^{-" + nb(r6(k * t)) + "}\\right) \\approx " + nb(Math.round(v))) + ".",
{ ctx: "limitee-valeur-" + c[0], guide: [GS(M("e^{-" + nb(r6(k * t)) + "}") + " (" + RND[0.0001] + ") ?", Math.exp(-k * t), M("\\approx " + dT(Math.exp(-k * t), 4)) + ".", 0.0001), GS(M("N(" + t + ")") + " (" + RND[1] + ") ?", v, M("\\approx " + nb(Math.round(v))) + ".", 1)],
traps: [TR(L * Math.exp(-k * t), "C'est la part qui manque : \\(N = L(1 − e^{−kt})\\)."), TR(L * (1 - Math.exp(k * t)), "L'exposant est négatif : −" + dS(k) + "t."), TR(L * k * t, "Le modèle n'est pas linéaire.")] }); },
() => { const p = pk([2, 3, 4, 5, 6, 8]);
if (R.rand() < 0.5) { const k = Math.log(1 + p / 100);
return QR("Une population augmente de " + M(p + "\\,\\%") + " par an. Écris ce modèle sous la forme " + M("N(t) = N_0\\,e^{kt}") + " : que vaut " + M("k") + " (" + RND[0.0001] + ") ?", k, 0.0001,
M("N_0 \\cdot " + nb(1 + p / 100) + "^{t} = N_0\\,e^{kt} \\iff e^{k} = " + nb(1 + p / 100) + " \\iff k = \\ln(" + nb(1 + p / 100) + ") \\approx " + dT(k, 4)) + ".",
{ ctx: "taux-continu", guide: [GS("Facteur annuel " + M("e^{k}") + " ?", 1 + p / 100, M(nb(1 + p / 100)) + "."), GS(M("k") + " (" + RND[0.0001] + ") ?", k, M("\\approx " + dT(k, 4)) + ".", 0.0001)],
traps: [TR(p / 100, "Proche, mais k = ln(1 + " + dS(p / 100) + "), un peu plus petit."), TR(Math.log(p / 100), "Le facteur annuel est 1 + " + dS(p / 100) + "."), TR(Math.exp(p / 100) - 1, "\\(e^k = " + dT(1 + p / 100) + "\\) : on applique ln.")] }); }
const T = Math.log(2) / Math.log(1 + p / 100);
return QR("Un capital rapporte " + M(p + "\\,\\%") + " d'intérêts par an (composés). Au bout de combien d'années double-t-il (" + RND[0.1] + ") ?", T, 0.1,
M(nb(1 + p / 100) + "^{T} = 2 \\iff T = \\frac{\\ln 2}{\\ln(" + nb(1 + p / 100) + ")} \\approx " + dT(T, 1)) + " ans.",
{ ctx: "doublement-annuel", guide: [GS(M("\\ln(" + nb(1 + p / 100) + ")") + " (" + RND[0.0001] + ") ?", Math.log(1 + p / 100), M("\\approx " + dT(Math.log(1 + p / 100), 4)) + ".", 0.0001), GS(M("T") + " (" + RND[0.1] + ") ?", T, M("\\approx " + dT(T, 1)) + " ans.", 0.1)],
traps: [TR(100 / p, "Les intérêts sont composés : ce n'est pas 100 ÷ " + p + "."), TR(72 / p, "C'est la règle approchée « 72 ÷ taux » : calcule ln 2 ÷ ln(" + dS(1 + p / 100) + ")."), TR(2 / Math.log(1 + p / 100), "On résout \\((1 + \\text{taux})^T = 2\\) : T = ln 2 ÷ ln(1 + taux).")] }); },
],
};


const CB = {
1: [
() => { const c = pk([
["sport", ["\\text{Sport}", "\\text{Pas de sport}"], ["\\text{1re}", "\\text{2e}"], "un élève de 2e", "qu'il fasse du sport", "un élève qui fait du sport", "qu'il soit en 1re"],
["lunettes", ["\\text{Lunettes}", "\\text{Sans}"], ["\\text{Filles}", "\\text{Garçons}"], "un garçon", "qu'il porte des lunettes", "une personne à lunettes", "que ce soit une fille"],
["transport", ["\\text{Bus}", "\\text{Vélo}"], ["\\text{Matin}", "\\text{Soir}"], "un trajet du soir", "qu'il se fasse en bus", "un trajet en bus", "qu'il ait lieu le matin"]]);
const a = R.int(8, 30), b = R.int(8, 30), cc = R.int(8, 30), d = R.int(8, 30), N = a + b + cc + d, ask = pk(["ligne", "colonne"]);
const tab = M("\\begin{array}{l|c|c} & " + c[1][0] + " & " + c[1][1] + " \\\\ \\hline " + c[2][0] + " & " + a + " & " + b + " \\\\ " + c[2][1] + " & " + cc + " & " + d + " \\end{array}");
if (ask === "ligne") { const v = cc / (cc + d);
return QN("Résultats d'un sondage :<br>" + tab + "<br>On choisit au hasard " + c[3] + ". Quelle est la probabilité " + c[4] + " ?", v, "On se place dans la ligne " + M(c[2][1]) + " (" + M(cc + d) + " cas) : " + M("\\frac{" + cc + "}{" + (cc + d) + "}" + (den(v) < cc + d ? " = " + fT(v) : "")) + ".",
{ ctx: "tableau-" + c[0], guide: [GS("Nombre de cas dans la ligne " + M(c[2][1]) + " ?", cc + d, M(cc + d) + "."), GS("Probabilité ?", v, M(fT(v)) + ".")], traps: [TR(cc / N, "On sait déjà dans quelle ligne on est : on divise par le total de la ligne, pas par " + N + "."), TR(cc / (a + cc), "On se place dans la ligne, pas dans la colonne."), TR(d / (cc + d), "Vérifie la colonne : tu as compté l'autre cas.")] }); }
const v = a / (a + cc);
return QN("Résultats d'un sondage :<br>" + tab + "<br>On choisit au hasard " + c[5] + ". Quelle est la probabilité " + c[6] + " ?", v, "On se place dans la colonne " + M(c[1][0]) + " (" + M(a + cc) + " cas) : " + M("\\frac{" + a + "}{" + (a + cc) + "}" + (den(v) < a + cc ? " = " + fT(v) : "")) + ".",
{ ctx: "tableau-colonne-" + c[0], guide: [GS("Nombre de cas dans la colonne " + M(c[1][0]) + " ?", a + cc, M(a + cc) + "."), GS("Probabilité ?", v, M(fT(v)) + ".")], traps: [TR(a / N, "On sait déjà dans quelle colonne on est : on divise par son total, pas par " + N + "."), TR(a / (a + b), "On se place dans la colonne, pas dans la ligne.")] }); },
() => { const p = pk([0.2, 0.3, 0.4, 0.6, 0.7, 0.8]), q1 = pk([0.1, 0.2, 0.3, 0.4, 0.5, 0.25, 0.15]), q2 = pk([0.05, 0.1, 0.6, 0.7, 0.35]), cpl = R.rand() < 0.5, c = pk([["Un élève vient en bus (événement B) ou à pied", "B", "arrive en retard (R)", "R", "Il"], ["Une graine est de la variété A ou d'une autre variété", "A", "germe (G)", "G", "Elle"], ["Un client paie par carte (C) ou en espèces", "C", "achète un dessert (D)", "D", "Il"]]);
const v = cpl ? r6((1 - p) * q2) : r6(p * q1), L = c[1], E = c[3];
if (q1 === q2) return null;
return QN(c[0] + " : " + M("P(" + L + ") = " + dT(p)) + ". " + c[4] + " " + c[2] + " avec " + M("P_{" + L + "}(" + E + ") = " + dT(q1)) + " et " + M("P_{\\overline{" + L + "}}(" + E + ") = " + dT(q2)) + ". Calcule " + M(cpl ? "P(\\overline{" + L + "} \\cap " + E + ")" : "P(" + L + " \\cap " + E + ")") + ".", v,
"On multiplie le long du chemin : " + M(cpl ? dT(1 - p) + " \\cdot " + dT(q2) + " = " + dT(v) : dT(p) + " \\cdot " + dT(q1) + " = " + dT(v)) + ".",
{ ctx: cpl ? "arbre-contraire" : "arbre-produit", guide: cpl ? [GS(M("P(\\overline{" + L + "})") + " ?", 1 - p, M(dT(1 - p)) + "."), GS("Produit le long du chemin ?", v, M(dT(v)) + ".")] : [GS("Produit le long du chemin " + M(L + " \\to " + E) + " ?", v, M(dT(v)) + ".")],
traps: [TR(cpl ? q2 : q1, "C'est la probabilité conditionnelle ; pour l'intersection, multiplie par la probabilité de la première branche."), TR(cpl ? r6(1 - p + q2) : r6(p + q1), "Le long d'un chemin, on multiplie."), TR(cpl ? r6(p * q2) : r6((1 - p) * q1), "Vérifie la première branche du chemin.")] }); },
() => { const a = pk([0.2, 0.3, 0.4, 0.5, 0.6]), b = pk([0.1, 0.3, 0.5, 0.7, 0.8]), t = pk(["inter", "union", "aucun"]), v = t === "inter" ? r6(a * b) : t === "union" ? r6(a + b - a * b) : r6((1 - a) * (1 - b));
const ask = t === "inter" ? "P(A \\cap B)" : t === "union" ? "P(A \\cup B)" : "P(\\overline{A} \\cap \\overline{B})";
return QN("Les événements " + M("A") + " et " + M("B") + " sont indépendants, avec " + M("P(A) = " + dT(a)) + " et " + M("P(B) = " + dT(b)) + ". Calcule " + M(ask) + ".", v,
t === "inter" ? "Indépendants : " + M("P(A \\cap B) = " + dT(a) + " \\cdot " + dT(b) + " = " + dT(v)) + "." : t === "union" ?  "Indépendants, donc " + M("P(A \\cap B) = P(A) \\cdot P(B) = " + dT(a) + " \\cdot " + dT(b) + " = " + dT(r6(a * b))) + ". Puis " + M("P(A \\cup B) = P(A) + P(B) - P(A \\cap B) = " + dT(a) + " + " + dT(b) + " - " + dT(r6(a * b)) + " = " + dT(v)) + "." : M("\\overline{A}") + " et " + M("\\overline{B}") + " sont aussi indépendants : " + M(dT(1 - a) + " \\cdot " + dT(1 - b) + " = " + dT(v)) + ".",
{ ctx: "independance-" + t, guide: t === "inter" ? [GS("Produit ?", v, M(dT(v)) + ".")] : t === "union" ? [GS("Indépendants : " + M("P(A \\cap B) = P(A) \\cdot P(B)") + " ?", a * b, M(dT(r6(a * b))) + "."), GS(M("P(A \\cup B)") + " ?", v, M(dT(v)) + ".")] : [GS(M("P(\\overline{A}) \\cdot P(\\overline{B})") + " ?", v, M(dT(v)) + ".")],
traps: [TR(r6(a + b), t === "union" ? "Il faut retirer P(A ∩ B), comptée deux fois." : "Pour une intersection d'événements indépendants, on multiplie."), TR(r6(1 - a * b), "Ce n'est pas le contraire de A ∩ B."), TR(r6(a * b), "C'est P(A ∩ B).")] }); },
],
2: [
() => { const p = pk([0.3, 0.4, 0.6, 0.7]), q1 = pk([0.1, 0.2, 0.15, 0.05]), q2 = pk([0.3, 0.25, 0.4, 0.35]), v = r6(p * q1 + (1 - p) * q2), c = pk([["En hiver, un élève vient à vélo", "il vient à pied", "il arrive en retard", "qu'il arrive en retard", "retard"], ["Un appareil est fabriqué dans l'usine U", "il est fabriqué dans l'usine V", "il est défectueux", "qu'il soit défectueux", "defaut"], ["Une joueuse de tennis réussit son premier service", "elle joue un second service", "elle perd le point", "qu'elle perde le point", "tennis"]]);
return QN(c[0] + " avec la probabilité " + M(dT(p)) + " ; sinon, " + c[1] + ". Dans le premier cas, " + c[2] + " avec la probabilité " + M(dT(q1)) + " ; dans le second, avec la probabilité " + M(dT(q2)) + ". Quelle est la probabilité " + c[3] + " ?", v,
"Probabilités totales : " + M(dT(p) + " \\cdot " + dT(q1) + " + " + dT(1 - p) + " \\cdot " + dT(q2) + " = " + dT(v)) + ".",
{ ctx: "probas-totales-" + c[4], guide: [GS("Premier chemin " + M(dT(p) + " \\cdot " + dT(q1)) + " ?", p * q1, M(dT(r6(p * q1))) + "."), GS("Second chemin " + M(dT(1 - p) + " \\cdot " + dT(q2)) + " ?", (1 - p) * q2, M(dT(r6((1 - p) * q2))) + "."), GS("Somme ?", v, M(dT(v)) + ".")],
traps: [TR(r6((q1 + q2) / 2), "Pondère par les probabilités des deux cas (" + dS(p) + " et " + dS(1 - p) + ")."), TR(r6(p * q1), "Il manque le second chemin."), TR(r6(q1 + q2), "Chaque probabilité conditionnelle est multipliée par la probabilité de son cas.")] }); },
() => { const pa = pk([0.4, 0.5, 0.25, 0.8, 0.2]), q = pk([0.3, 0.6, 0.75, 0.2, 0.4]), inter = r6(pa * q), pb = r6(inter + pk([0.1, 0.15, 0.2])), sw = R.rand() < 0.5;
if (pb >= 1) return null;
if (!sw) return QN("On sait que " + M("P(A) = " + dT(pa)) + " et " + M("P(A \\cap B) = " + dT(inter)) + ". Calcule " + M("P_A(B)") + ".", q, M("P_A(B) = \\frac{P(A \\cap B)}{P(A)} = \\frac{" + dT(inter) + "}{" + dT(pa) + "} = " + dT(q)) + ".",
{ ctx: "definition", guide: [GS(M("\\frac{P(A \\cap B)}{P(A)}") + " ?", q, M(dT(q)) + ".")], traps: [TR(r6(inter * pa), "On divise par P(A), on ne multiplie pas."), TR(r6(pa / inter), "C'est l'inverse : P(A ∩ B) ÷ P(A)."), TR(inter, "C'est P(A ∩ B) ; on demande la probabilité de B sachant A.")] });
const v = inter / pb;
return QR("On sait que " + M("P(B) = " + dT(pb)) + " et " + M("P(A \\cap B) = " + dT(inter)) + ". Calcule " + M("P_B(A)") + " (" + RND[0.001] + ").", v, 0.001, M("P_B(A) = \\frac{" + dT(inter) + "}{" + dT(pb) + "} \\approx " + dT(v, 3)) + ".",
{ ctx: "definition-b", guide: [GS(M("\\frac{P(A \\cap B)}{P(B)}") + " (" + RND[0.001] + ") ?", v, M("\\approx " + dT(v, 3)) + ".", 0.001)], traps: [TR(inter / pa, "Sachant B : on divise par P(B)."), TR(inter * pb, "On divise par P(B)."), TR(inter, "C'est P(A ∩ B).")] }); },
() => { const r = R.int(3, 6), b = R.int(2, 5), n = r + b, t = pk(["deux", "second", "mixte"]), it = pk([["boules", "rouges", "bleues", "rouge"], ["billes", "vertes", "jaunes", "verte"], ["jetons", "noirs", "blancs", "noir"]]);
const base = "Une boîte contient " + r + " " + it[0] + " " + it[1] + " et " + b + " " + it[0] + " " + it[2] + ". On en tire deux successivement, sans remise. ";
if (t === "deux") { const v = (r * (r - 1)) / (n * (n - 1));
return QN(base + "Quelle est la probabilité que les deux soient " + it[1] + " ?", v, M("\\frac{" + r + "}{" + n + "} \\cdot \\frac{" + (r - 1) + "}{" + (n - 1) + "} = " + fT(v)) + ".",
{ ctx: "urne-deux", guide: [GS("Probabilité au premier tirage ?", r / n, M(fT(r / n)) + "."), GS("Au second, sachant que le premier tirage a donné " + it[3] + " ?", (r - 1) / (n - 1), M(fT((r - 1) / (n - 1))) + "."), GS("Produit ?", v, M(fT(v)) + ".")], traps: [TR((r / n) ** 2, "Sans remise : au second tirage, il en reste " + (r - 1) + " sur " + (n - 1) + "."), TR((r - 1) / (n - 1), "C'est la probabilité conditionnelle du second tirage seul.")] }); }
if (t === "second") { const v = (r - 1) / (n - 1);
return QN(base + "Le premier tirage donne " + it[3] + ". Quelle est la probabilité que le second aussi ?", v, "Il en reste " + M(r - 1) + " sur " + M(n - 1) + " : " + M(fT(v)) + ".",
{ ctx: "urne-second", guide: [GS("Nombre de " + it[0] + " restant dans la boîte ?", n - 1, M(n - 1) + "."), GS("Probabilité ?", v, M(fT(v)) + ".")], traps: [TR(r / n, "Sans remise : la boîte a changé."), TR((r * (r - 1)) / (n * (n - 1)), "On sait déjà ce qu'a donné le premier tirage : c'est une probabilité conditionnelle.")] }); }
const v = (2 * r * b) / (n * (n - 1));
return QN(base + "Quelle est la probabilité d'obtenir deux couleurs différentes ?", v, "Deux chemins : " + M("\\frac{" + r + "}{" + n + "} \\cdot \\frac{" + b + "}{" + (n - 1) + "} + \\frac{" + b + "}{" + n + "} \\cdot \\frac{" + r + "}{" + (n - 1) + "} = " + fT(v)) + ".",
{ ctx: "urne-mixte", guide: [GS("Premier chemin (" + it[1] + " puis " + it[2] + ") ?", (r * b) / (n * (n - 1)), M(fT((r * b) / (n * (n - 1)))) + "."), GS("Total (deux chemins) ?", v, M(fT(v)) + ".")], traps: [TR((r * b) / (n * (n - 1)), "Il y a deux ordres possibles : on additionne les deux chemins."), TR((2 * r * b) / (n * n), "Sans remise : au second tirage, il en reste " + (n - 1) + ".")] }); },
],
3: [
() => { const p = pk([0.01, 0.02, 0.05, 0.1]), se = pk([0.9, 0.95, 0.99]), sp = pk([0.9, 0.95, 0.98]), a = r6(p * se), b = r6((1 - p) * (1 - sp)), v = a / (a + b), mal = pk(["une maladie", "une allergie", "un virus"]);
return QR("Dans une population, " + M(dT(p * 100) + "\\,\\%") + " des personnes ont " + mal + ". Un test est positif chez " + M(dT(se * 100) + "\\,\\%") + " des malades et négatif chez " + M(dT(sp * 100) + "\\,\\%") + " des personnes saines. Une personne a un test positif : quelle est la probabilité qu'elle soit malade (" + RND[0.001] + ") ?", v, 0.001,
"Bayes : " + M("P_{+}(M) = \\frac{" + dT(p) + " \\cdot " + dT(se) + "}{" + dT(p) + " \\cdot " + dT(se) + " + " + dT(1 - p) + " \\cdot " + dT(r6(1 - sp)) + "} = \\frac{" + dT(a, 6) + "}{" + dT(r6(a + b), 6) + "} \\approx " + dT(v, 3)) + ". Peu de malades : beaucoup de « faux positifs ».",
{ ctx: "test-" + mal.split(" ")[1], guide: [GS(M("P(M \\cap +)") + " ?", a, M(dT(a, 6)) + "."), GS(M("P(\\overline{M} \\cap +)") + " (faux positifs) ?", b, M(dT(b, 6)) + "."), GS(M("P(+)") + " ?", a + b, M(dT(r6(a + b), 6)) + "."), GS(M("P_{+}(M)") + " (" + RND[0.001] + ") ?", v, M("\\approx " + dT(v, 3)) + ".", 0.001)],
traps: [TR(se, "C'est P₊ sachant M (le test chez les malades) ; on cherche M sachant +."), TR(a, "C'est P(M ∩ +) ; divise par P(+)."), TR(p, "C'est la probabilité d'être malade avant le test.")] }); },
() => { const a = pk([0.6, 0.7, 0.4, 0.55]), dA = pk([0.02, 0.03, 0.05]), dB = pk([0.01, 0.04, 0.06]), pa = r6(a * dA), pb = r6((1 - a) * dB), v = pa / (pa + pb), it = pk(["ampoules", "téléphones", "pièces"]);
return QR("Une usine produit des " + it + " sur deux machines : " + M("A") + " en fait " + M(dT(a * 100) + "\\,\\%") + ", avec " + M(dT(dA * 100) + "\\,\\%") + " de défauts ; " + M("B") + " le reste, avec " + M(dT(dB * 100) + "\\,\\%") + " de défauts. Une pièce est défectueuse : quelle est la probabilité qu'elle vienne de " + M("A") + " (" + RND[0.001] + ") ?", v, 0.001,
M("P_D(A) = \\frac{" + dT(a) + " \\cdot " + dT(dA) + "}{" + dT(a) + " \\cdot " + dT(dA) + " + " + dT(r6(1 - a)) + " \\cdot " + dT(dB) + "} = \\frac{" + dT(pa, 6) + "}{" + dT(r6(pa + pb), 6) + "} \\approx " + dT(v, 3)) + ".",
{ ctx: "machines-" + it, guide: [GS(M("P(A \\cap D)") + " ?", pa, M(dT(pa, 6)) + "."), GS(M("P(B \\cap D)") + " ?", pb, M(dT(pb, 6)) + "."), GS(M("P_D(A)") + " (" + RND[0.001] + ") ?", v, M("\\approx " + dT(v, 3)) + ".", 0.001)],
traps: [TR(a, "C'est P(A) avant de savoir que la pièce est défectueuse."), TR(dA, "C'est \\(P_A(D)\\) : on cherche \\(P_D(A)\\)."), TR(pa, "C'est P(A ∩ D) : divise par P(D).")] }); },
() => { const a = pk([0.2, 0.3, 0.4, 0.5, 0.6]), b = pk([0.2, 0.25, 0.4, 0.5, 0.7]), u = r6(a + b - a * b);
return QN("Les événements " + M("A") + " et " + M("B") + " sont indépendants, avec " + M("P(A) = " + dT(a)) + " et " + M("P(A \\cup B) = " + dT(u)) + ". Calcule " + M("P(B)") + ".", b,
M(dT(u) + " = " + dT(a) + " + P(B) - " + dT(a) + "P(B) = " + dT(a) + " + " + dT(r6(1 - a)) + "P(B)") + ", donc " + M("P(B) = \\frac{" + dT(r6(u - a)) + "}{" + dT(r6(1 - a)) + "} = " + dT(b)) + ".",
{ ctx: "independance-inconnue", guide: [GS("Avec " + M("P(A \\cup B) = P(A) + P(B) - P(A)P(B)") + " : que vaut " + M("(1 - " + dT(a) + ")P(B)") + " ?", u - a, M(dT(r6(u - a))) + "."), GS(M("P(B)") + " ?", b, M(dT(b)) + ".")],
traps: [TR(r6(u - a), "Indépendants : P(A ∩ B) = P(A)·P(B) n'est pas nul ; divise par 1 − " + dS(a) + "."), TR(r6(u / a), "Utilise P(A ∪ B) = P(A) + P(B) − P(A)·P(B)."), TR(r6((u - a) / a), "On divise par 1 − P(A).")] }); },
],
};


const tenths = (n) => { for (;;) { const c = Array.from({ length: n - 1 }, () => R.int(1, 4)), s = c.reduce((x, y) => x + y, 0); if (s <= 9) return [...c, 10 - s].map((x) => x / 10); } };
const EX = (xs, ps) => r6(xs.reduce((s, x, i) => s + x * ps[i], 0));
const EX2 = (xs, ps) => r6(xs.reduce((s, x, i) => s + x * x * ps[i], 0));
const VA = {
1: [
() => { const xs = [nz(-4, -1), R.int(0, 2), R.int(3, 5), R.int(6, 9)], ps = (() => { for (;;) { const c = [1, 2, 3].map(() => pk([0.05, 0.1, 0.15, 0.2, 0.25, 0.3])), s = r6(c[0] + c[1] + c[2]); if (s < 0.9) return [...c, r6(1 - s)]; } })(), i = R.int(0, 3), shown = ps.map((p, j) => (j === i ? "p" : p)), known = r6(1 - ps[i]);
return QN("Voici la loi de probabilité de " + M("X") + " :<br>" + lawT(xs, shown) + "<br>Que vaut " + M("p") + " ?", ps[i], "La somme des probabilités vaut 1 : " + M("p = 1 - " + dT(known) + " = " + dT(ps[i])) + ".",
{ ctx: "loi-manquante", guide: [GS("Somme des probabilités connues ?", known, M(dT(known)) + "."), GS(M("p") + " ?", ps[i], M(dT(ps[i])) + ".")], traps: [TR(known, "C'est la somme des autres ; p = 1 − " + dS(known) + "."), TR(r6(1 - known) * 2, "La somme de toutes les probabilités vaut 1."), TR(0.25, "Les valeurs ne sont pas équiprobables : utilise que la somme des probabilités vaut 1.")] }); },
() => { const xs = [nz(-5, -1), R.int(1, 3), R.int(4, 8)], ps = tenths(3), E = EX(xs, ps);
return QN("Voici la loi de probabilité de " + M("X") + " :<br>" + lawT(xs, ps) + "<br>Calcule l'espérance " + M("E(X)") + ".", E, M("E(X) = " + xs.map((x, i) => par(x) + " \\cdot " + dT(ps[i])).join(" + ") + " = " + dT(E)) + ".",
{ ctx: "esperance", guide: [GS("Premier produit " + M(par(xs[0]) + " \\cdot " + dT(ps[0])) + " ?", xs[0] * ps[0], M(dT(r6(xs[0] * ps[0]))) + "."), GS(M("E(X)") + " (somme des " + M("x_i \\cdot p_i") + ") ?", E, M(dT(E)) + ".")],
traps: [TR(r6((xs[0] + xs[1] + xs[2]) / 3), "Chaque valeur compte selon sa probabilité : E = Σ xᵢ·pᵢ."), TR(r6(E - 2 * xs[0] * ps[0]), "Le premier produit est négatif : " + dS(r6(xs[0] * ps[0])) + "."), TR(EX2(xs, ps), "C'est E(X²) : on ne met pas les valeurs au carré.")] }); },
() => { const a = pk([6, 9, 12, 15]), b = pk([2, 3, 4]), c = pk([1, 2, 3]), E = (a + 2 * b - 3 * c) / 6;
if (Math.abs(E) < 1e-9) return null;
return QN("On lance un dé équilibré. Avec un 6, on gagne " + M(a + tu("CHF")) + " ; avec un 4 ou un 5, on gagne " + M(b + tu("CHF")) + " ; sinon, on perd " + M(c + tu("CHF")) + ". Quelle est l'espérance du gain " + M("G") + " (en CHF) ?", E,
M("E(G) = " + a + " \\cdot \\frac{1}{6} + " + b + " \\cdot \\frac{2}{6} - " + c + " \\cdot \\frac{3}{6} = \\frac{" + (a + 2 * b - 3 * c) + "}{6} = " + fT(E)) + " CHF.",
{ ctx: "jeu-de", guide: [GS(M("P(G = " + b + ")") + " (un 4 ou un 5) ?", 1 / 3, M("\\frac{2}{6} = \\frac{1}{3}") + "."), GS(M("P(G = -" + c + ")") + " ?", 0.5, M("\\frac{3}{6} = \\frac{1}{2}") + "."), GS(M("E(G)") + " ?", E, M(fT(E)) + " CHF.")],
traps: [TR((a + b - c) / 3, "Les trois gains n'ont pas la même probabilité."), TR((a + 2 * b + 3 * c) / 6, "Une perte compte négativement : −" + c + "."), TR(a + 2 * b - 3 * c, "Chaque face a la probabilité 1/6 : divise par 6.")] }); },
],
2: [
() => { const xs = [R.int(0, 1), R.int(2, 3), R.int(4, 6)], ps = tenths(3), E = EX(xs, ps), E2 = EX2(xs, ps), V = r6(E2 - E * E);
return QN("Voici la loi de probabilité de " + M("X") + " :<br>" + lawT(xs, ps) + "<br>Calcule la variance " + M("V(X)") + ".", V, M("E(X) = " + dT(E)) + ", " + M("E(X^2) = " + dT(E2)) + ", " + M("V(X) = E(X^2) - E(X)^2 = " + dT(E2) + " - " + dT(r6(E * E)) + " = " + dT(V)) + ".",
{ ctx: "variance", guide: [GS(M("E(X)") + " ?", E, M(dT(E)) + "."), GS(M("E(X^2) = \\sum x_i^2 p_i") + " ?", E2, M(dT(E2)) + "."), GS(M("V(X) = E(X^2) - E(X)^2") + " ?", V, M(dT(V)) + ".")],
traps: [TR(E2, "C'est E(X²) : retire encore E(X)²."), TR(r6(E2 - E), "On retire le carré de l'espérance : E(X)² = " + dS(r6(E * E)) + "."), TR(r6(Math.sqrt(V)), "C'est l'écart-type ; on demande la variance.")] }); },
() => { const g = pk([10, 20, 50]), q = pk([0.1, 0.2, 0.25, 0.4]), m = pk([2, 5]), xs = [-m, g - m], ps = [r6(1 - q), q], E = EX(xs, ps), V = r6(EX2(xs, ps) - E * E), s = Math.sqrt(V);
return QR("Un ticket coûte " + M(m + tu("CHF")) + " ; il fait gagner " + M(g + tu("CHF")) + " avec la probabilité " + M(dT(q)) + " (rien sinon). Le gain net " + M("X") + " vaut donc " + M(g - m) + " ou " + M(-m) + ". Calcule l'écart-type " + M("\\sigma(X)") + " (" + RND[0.01] + ").", s, 0.01,
M("E(X) = " + dT(E)) + ", " + M("V(X) = " + dT(V)) + ", " + M("\\sigma(X) = \\sqrt{" + dT(V) + "} \\approx " + dT(s, 2)) + " CHF.",
{ ctx: "ecart-type-ticket", guide: [GS(M("E(X)") + " ?", E, M(dT(E)) + "."), GS(M("V(X)") + " ?", V, M(dT(V)) + "."), GS(M("\\sigma(X)") + " (" + RND[0.01] + ") ?", s, M("\\approx " + dT(s, 2)) + ".", 0.01)],
traps: [TR(V, "C'est la variance : l'écart-type est sa racine."), TR(Math.sqrt(EX2(xs, ps)), "σ = √(E(X²) − E(X)²)."), TR(Math.abs(E), "C'est l'espérance (en valeur absolue).")] }); },
() => { const N = pk([100, 200, 500]), A = pk([100, 200, 300]), k = pk([5, 10, 20]), B = pk([5, 10]), tot = A + k * B, m = tot / N;
return QN("Une tombola vend " + M(N) + " billets. Il y a un gros lot de " + M(A + tu("CHF")) + " et " + M(k) + " lots de " + M(B + tu("CHF")) + ". Quel prix " + M("m") + " (en CHF) faut-il demander par billet pour que le jeu soit équitable (espérance du gain net nulle) ?", m,
"Espérance du lot : " + M("\\frac{" + A + " + " + k + " \\cdot " + B + "}{" + N + "} = " + fT(m)) + " CHF. Équitable si le prix vaut cette espérance : " + M("m = " + fT(m)) + " CHF.",
{ ctx: "jeu-equitable", guide: [GS("Total des lots (CHF) ?", tot, M(tot) + "."), GS("Espérance du lot pour un billet ?", m, M(fT(m)) + " CHF.")], traps: [TR((A + B) / 2, "Chaque billet a une chance sur " + N + " : divise le total des lots par " + N + "."), TR((A + B) / N, "Il y a " + k + " lots de " + B + " CHF."), TR(tot, "C'est le total des lots, à répartir sur " + N + " billets.")] }); },
],
3: [
() => { const r = R.int(2, 5), b = R.int(2, 5), n = r + b, D = n * (n - 1), p2 = (r * (r - 1)) / D, p1 = (2 * r * b) / D, E = p1 + 2 * p2;
return QN("Une urne contient " + r + " boules rouges et " + b + " bleues. On en tire deux sans remise ; " + M("X") + " est le nombre de boules rouges tirées. Calcule " + M("E(X)") + ".", E,
M("P(X = 2) = " + fT(p2)) + ", " + M("P(X = 1) = " + fT(p1)) + ", " + M("E(X) = 1 \\cdot " + fT(p1) + " + 2 \\cdot " + fT(p2) + " = " + fT(E)) + ".",
{ ctx: "urne-esperance", guide: [GS(M("P(X = 2)") + " ?", p2, M("\\frac{" + r + "}{" + n + "} \\cdot \\frac{" + (r - 1) + "}{" + (n - 1) + "} = " + fT(p2)) + "."), GS(M("P(X = 1)") + " (deux ordres) ?", p1, M(fT(p1)) + "."), GS(M("E(X)") + " ?", E, M(fT(E)) + ".")],
traps: [TR(p1 + p2, "E(X) = 1·P(X = 1) + 2·P(X = 2) : la valeur 2 compte double."), TR(r / n, "C'est la probabilité d'une rouge au premier tirage."), TR(p1 / 2 + 2 * p2, "P(X = 1) compte les deux ordres : rouge-bleue et bleue-rouge.")] }); },
() => { const m = nz(-4, 6), v = pk([4, 9, 2, 3, 16]), a = pk([2, 3, -2, -3]), b = nz(-5, 5), t = pk(["E", "V", "s"]);
if (t === "s" && ![4, 9, 16].includes(v)) return null;
const val = t === "E" ? a * m + b : t === "V" ? a * a * v : Math.abs(a) * Math.sqrt(v), lab = t === "E" ? "E(Y)" : t === "V" ? "V(Y)" : "\\sigma(Y)";
return QN("On sait que " + M("E(X) = " + m) + " et " + M("V(X) = " + v) + ". Soit " + M("Y = " + a + "X" + sg(b)) + ". Calcule " + M(lab) + ".", val,
t === "E" ? M("E(Y) = " + a + "E(X)" + sg(b) + " = " + val) + "." : t === "V" ? M("V(Y) = " + par(a) + "^2 V(X) = " + a * a + " \\cdot " + v + " = " + val) + " (la constante " + M(b) + " ne change pas la dispersion)." : M("\\sigma(Y) = |" + a + "| \\cdot \\sqrt{" + v + "} = " + val) + ".",
{ ctx: "transformation-" + t, guide: t === "E" ? [GS(M(a + "E(X)") + " ?", a * m, M(a * m) + "."), GS(M("E(Y)") + " ?", val, M(val) + ".")] : t === "V" ? [GS(M(par(a) + "^2") + " ?", a * a, M(a * a) + "."), GS(M("V(Y)") + " ?", val, M(val) + ".")] : [GS(M("\\sigma(X)") + " ?", Math.sqrt(v), M(Math.sqrt(v)) + "."), GS(M("\\sigma(Y)") + " ?", val, M(val) + ".")],
traps: t === "E" ? [TR(a * m, b < 0 ? "N'oublie pas de retirer " + -b + "." : "N'oublie pas d'ajouter " + b + "."), TR(m + b, "E(aX + b) = a·E(X) + b."), TR(a * (m + b), "E(aX + b) = a·E(X) + b : seul E(X) est multiplié par " + a + ".")] : t === "V" ? [TR(a * v, "La variance est multipliée par a² = " + a * a + "."), TR(a * a * v + b, "Ajouter une constante ne change pas la variance."), TR(a * a * v + b * b, "La constante b ne compte pas dans la variance.")] : [TR(a * Math.sqrt(v), "L'écart-type est positif : |a|·σ."), TR(a * a * Math.sqrt(v), "σ(aX + b) = |a|·σ(X)."), TR(Math.abs(a) * Math.sqrt(v) + b, "Ajouter une constante ne change pas l'écart-type.")] }); },
() => { const ps = tenths(3), x1 = nz(-3, 1), x2 = R.int(2, 4), x = R.int(5, 12), E = EX([x1, x2, x], ps), part = r6(x1 * ps[0] + x2 * ps[1]);
return QN("La variable " + M("X") + " prend les valeurs " + M(x1) + ", " + M(x2) + " et " + M("a") + " :<br>" + lawT([x1, x2, "a"], ps) + "<br>Sachant que " + M("E(X) = " + dT(E)) + ", que vaut " + M("a") + " ?", x,
M(dT(part) + " + " + dT(ps[2]) + "a = " + dT(E)) + " donne " + M("a = \\frac{" + dT(r6(E - part)) + "}{" + dT(ps[2]) + "} = " + x) + ".",
{ ctx: "valeur-inconnue", guide: [GS("Contribution des deux valeurs connues " + M(par(x1) + " \\cdot " + dT(ps[0]) + " + " + x2 + " \\cdot " + dT(ps[1])) + " ?", part, M(dT(part)) + "."), GS("Que vaut " + M(dT(ps[2]) + "a") + " ?", E - part, M(dT(r6(E - part))) + "."), GS(M("a") + " ?", x, M(x) + ".")],
traps: [TR(r6(E - part), "C'est " + dS(ps[2]) + "·a : divise par " + dS(ps[2]) + "."), TR(r6(E / ps[2]), "Retire d'abord la contribution des autres valeurs."), TR(r6((E + part) / ps[2]), "On soustrait la contribution des valeurs connues.")] }); },
],
};


const bp = (n, p, k) => Cb(n, k) * p ** k * (1 - p) ** (n - k);
const BN = {
1: [
() => { const n = pk([4, 5, 6]), p = pk([0.2, 0.3, 0.4, 0.6, 0.7]), k = R.int(1, n - 1), c = Cb(n, k), pp = p ** k * (1 - p) ** (n - k), v = c * pp, it = pk([["Un archer touche la cible", "tirs", "touche"], ["Une graine germe", "graines semées", "germe"], ["Un joueur marque un penalty", "tirs au but", "réussit"]]);
return QR(it[0] + " avec la probabilité " + M(dT(p)) + ", indépendamment. Sur " + M(n) + " " + it[1] + ", quelle est la probabilité d'exactement " + M(k) + " succès (" + RND[0.001] + ") ?", v, 0.001,
M("X \\sim B(" + n + " \\,;\\, " + dT(p) + ")") + " : " + M("P(X = " + k + ") = \\binom{" + n + "}{" + k + "} \\cdot " + dT(p) + "^{" + k + "} \\cdot " + dT(r6(1 - p)) + "^{" + (n - k) + "} \\approx " + dT(v, 3)) + ".",
{ ctx: "loi-" + it[2], guide: [GS("Nombre de chemins " + M("\\binom{" + n + "}{" + k + "}") + " ?", c, M(c) + "."), GS("Probabilité d'un chemin " + M(dT(p) + "^{" + k + "} \\cdot " + dT(r6(1 - p)) + "^{" + (n - k) + "}") + " (" + RND[0.0001] + ") ?", pp, M("\\approx " + dT(pp, 4)) + ".", 0.0001), GS(M("P(X = " + k + ")") + " (" + RND[0.001] + ") ?", v, M("\\approx " + dT(v, 3)) + ".", 0.001)],
traps: [TR(pp, "C'est la probabilité d'un seul chemin : il y en a " + c + "."), TR(c * (1 - p) ** k * p ** (n - k), "Puissance k pour la probabilité de succès " + dS(p) + "."), TR(c * p ** k, n - k === 1 ? "N'oublie pas l'échec : facteur " + dS(1 - p) + "." : "N'oublie pas les " + (n - k) + " échecs.")] }); },
() => { const c = pk([["Une basketteuse réussit un lancer franc", 20, 0.7, "lancers", "lancers réussis"], ["En répondant au hasard à une question d'un QCM à 4 choix, on trouve la bonne réponse", 12, 0.25, "questions", "bonnes réponses"], ["Une graine germe", 40, 0.85, "graines semées", "graines qui germent"], ["Un vol est en retard", 50, 0.12, "vols", "vols en retard"]]), n = c[1], p = c[2], E = n * p;
return QN(c[0] + " avec la probabilité " + M(dT(p)) + " (essais indépendants). Sur " + M(n) + " " + c[3] + ", combien de " + c[4] + " attend-on en moyenne (espérance) ?", E, M("X \\sim B(" + n + " \\,;\\, " + dT(p) + ")") + " : " + M("E(X) = np = " + n + " \\cdot " + dT(p) + " = " + dT(E)) + ".",
{ ctx: "esperance-" + c[3].split(" ")[0], guide: [GS("Nombre d'épreuves " + M("n") + " ?", n, M(n) + "."), GS(M("E(X) = np") + " ?", E, M(dT(E)) + ".")], traps: [TR(r6(n * (1 - p)), "np compte les succès ; n(1 − p) compte les échecs."), TR(r6(n * p * (1 - p)), "C'est la variance."), TR(r6(n / 2), "La probabilité de succès est " + dS(p) + ", pas 0,5.")] }); },
() => { const t = pk(["de", "grele", "spam"]), [n, p, txt] = t === "de" ? [pk([3, 4, 5]), 1 / 6, "On lance un dé équilibré"] : t === "grele" ? [pk([5, 8, 10]), pk([0.1, 0.15, 0.2]), "Chaque jour d'été, il grêle avec une probabilité"] : [pk([10, 20]), pk([0.05, 0.08]), "Chaque message reçu est un pourriel avec une probabilité"], none = (1 - p) ** n, v = 1 - none;
const q = t === "de" ? txt + " " + M(n) + " fois. Quelle est la probabilité d'obtenir au moins un 6 (" + RND[0.001] + ") ?" : txt + " " + M(dT(p)) + ", indépendamment. Sur " + M(n) + (t === "grele" ? " jours" : " messages") + ", quelle est la probabilité " + (t === "grele" ? "qu'il grêle au moins une fois" : "d'avoir au moins un pourriel") + " (" + RND[0.001] + ") ?";
return QR(q, v, 0.001, M("P(X \\geq 1) = 1 - P(X = 0) = 1 - " + (t === "de" ? "\\left(\\frac{5}{6}\\right)" : dT(r6(1 - p))) + "^{" + n + "} \\approx " + dT(v, 3)) + ".",
{ ctx: "au-moins-un-" + t, guide: [GS(M("P(X = 0)") + ", aucun succès (" + RND[0.0001] + ") ?", none, M("\\approx " + dT(none, 4)) + ".", 0.0001), GS(M("P(X \\geq 1) = 1 - P(X = 0)") + " (" + RND[0.001] + ") ?", v, M("\\approx " + dT(v, 3)) + ".", 0.001)],
traps: [TR(n * p, "n·p est l'espérance, pas une probabilité : passe par le contraire « aucun »."), TR(1 - p ** n, "Le contraire de « au moins un » est « aucun » : (1 − p)ⁿ."), TR(none, "C'est P(X = 0) ; on demande le contraire.")] }); },
],
2: [
() => { const n = pk([5, 6, 8, 10]), p = pk([0.1, 0.2, 0.3]), p0 = (1 - p) ** n, p1 = n * p * (1 - p) ** (n - 1), le = p0 + p1, ge = R.rand() < 0.5, v = ge ? 1 - le : le;
return QR("Une machine produit une pièce défectueuse avec la probabilité " + M(dT(p)) + ", indépendamment. On prélève " + M(n) + " pièces. Quelle est la probabilité " + (ge ? "d'au moins deux pièces défectueuses" : "d'au plus une pièce défectueuse") + " (" + RND[0.001] + ") ?", v, 0.001,
M("P(X = 0) = " + dT(r6(1 - p)) + "^{" + n + "}") + ", " + M("P(X = 1) = " + n + " \\cdot " + dT(p) + " \\cdot " + dT(r6(1 - p)) + "^{" + (n - 1) + "}") + " ; " + M((ge ? "P(X \\geq 2) = 1 - P(X \\leq 1)" : "P(X \\leq 1)") + " \\approx " + dT(v, 3)) + ".",
{ ctx: ge ? "au-moins-deux" : "au-plus-un", guide: [GS(M("P(X = 0)") + " (" + RND[0.0001] + ") ?", p0, M("\\approx " + dT(p0, 4)) + ".", 0.0001), GS(M("P(X = 1)") + " (" + RND[0.0001] + ") ?", p1, M("\\approx " + dT(p1, 4)) + ".", 0.0001), GS("Réponse (" + RND[0.001] + ") ?", v, M("\\approx " + dT(v, 3)) + ".", 0.001)],
traps: ge ? [TR(1 - p0, "C'est P(X ≥ 1) : retire aussi P(X = 1)."), TR(le, "C'est P(X ≤ 1) ; on demande le contraire."), TR(1 - p0 - p * (1 - p) ** (n - 1), "P(X = 1) contient " + n + " chemins.")] : [TR(p0, "Au plus un : P(X = 0) + P(X = 1)."), TR(p0 + p * (1 - p) ** (n - 1), "P(X = 1) contient " + n + " chemins."), TR(1 - le, "C'est P(X ≥ 2).")] }); },
() => { const n = pk([20, 25, 40, 50, 100]), p = pk([0.2, 0.4, 0.1, 0.3, 0.5]), V = r6(n * p * (1 - p)), s = Math.sqrt(V), askS = R.rand() < 0.6;
if (askS) return QR("Soit " + M("X \\sim B(" + n + " \\,;\\, " + dT(p) + ")") + ". Calcule l'écart-type " + M("\\sigma(X)") + " (" + RND[0.01] + ").", s, 0.01, M("V(X) = np(1 - p) = " + n + " \\cdot " + dT(p) + " \\cdot " + dT(r6(1 - p)) + " = " + dT(V)) + ", " + M("\\sigma(X) = \\sqrt{" + dT(V) + "} \\approx " + dT(s, 2)) + ".",
{ ctx: "ecart-type", guide: [GS(M("V(X) = np(1 - p)") + " ?", V, M(dT(V)) + "."), GS(M("\\sigma(X)") + " (" + RND[0.01] + ") ?", s, M("\\approx " + dT(s, 2)) + ".", 0.01)], traps: [TR(V, "C'est la variance : prends la racine."), TR(Math.sqrt(n * p), "σ = √(np(1 − p))."), TR(n * p, "C'est l'espérance.")] });
return QN("Soit " + M("X \\sim B(" + n + " \\,;\\, " + dT(p) + ")") + ". Calcule la variance " + M("V(X)") + ".", V, M("V(X) = np(1 - p) = " + n + " \\cdot " + dT(p) + " \\cdot " + dT(r6(1 - p)) + " = " + dT(V)) + ".",
{ ctx: "variance", guide: [GS(M("np") + " ?", n * p, M(dT(r6(n * p))) + "."), GS(M("V(X) = np(1 - p)") + " ?", V, M(dT(V)) + ".")], traps: [TR(r6(n * p), "C'est l'espérance ; multiplie encore par 1 − p."), TR(s, "C'est l'écart-type."), TR(r6(n * p * p), "V = np(1 − p), pas np².")] }); },
() => { const n = R.int(5, 10), k = R.int(2, n - 2), c = Cb(n, k), ff = Array.from({ length: k }, (_, i) => n - i).reduce((a, b) => a * b, 1), kf = Array.from({ length: k }, (_, i) => i + 1).reduce((a, b) => a * b, 1), prodT = k <= 4 ? Array.from({ length: k }, (_, i) => n - i).join(" \\cdot ") : n + " \\cdot " + (n - 1) + " \\cdots " + (n - k + 1), it = pk([["On lance une pièce", "fois", "pile"], ["Un élève répond à un vrai-faux de", "questions", "réponses justes"], ["On tire au but", "fois", "buts"]]);
return QN(it[0] + " " + M(n) + " " + it[1] + ". Dans l'arbre des issues, combien de chemins comportent exactement " + M(k) + " " + it[2] + " ?", c, M("\\binom{" + n + "}{" + k + "} = \\frac{" + prodT + "}{" + k + "!} = \\frac{" + ff + "}{" + kf + "} = " + c) + ".",
{ ctx: "coefficient-" + it[2].split(" ")[0], guide: [GS("Produit " + M(prodT) + " (" + k + " facteurs) ?", ff, M(ff) + "."), GS("Divisé par " + M(k + "! = " + kf) + " ?", c, M(c) + ".")],
traps: [TR(ff, "L'ordre des " + k + " succès ne compte pas : divise par " + k + "! = " + kf + "."), TR(2 ** n, "C'est le nombre total de chemins."), TR(n * k, "Utilise le coefficient binomial (n k).")] }); },
],
3: [
() => { const p = pk([0.1, 0.2, 0.05, 0.15]), c = pk([0.9, 0.95, 0.99]), q = Math.log(1 - c) / Math.log(1 - p), n = Math.ceil(q - 1e-9);
return QN("Un tir réussit avec la probabilité " + M(dT(p)) + ". Combien de tirs faut-il au minimum pour que la probabilité d'au moins une réussite dépasse " + M(dT(c)) + " ?", n,
M("1 - " + dT(r6(1 - p)) + "^{n} \\geq " + dT(c) + " \\iff " + dT(r6(1 - p)) + "^{n} \\leq " + dT(r6(1 - c)) + " \\iff n \\geq \\frac{\\ln(" + dT(r6(1 - c)) + ")}{\\ln(" + dT(r6(1 - p)) + ")} \\approx " + dT(q, 2)) + " : " + M("n = " + n) + ".",
{ ctx: "taille-minimale", guide: [GS(M("\\frac{\\ln(" + dT(r6(1 - c)) + ")}{\\ln(" + dT(r6(1 - p)) + ")}") + " (" + RND[0.01] + ") ?", q, M("\\approx " + dT(q, 2)) + ".", 0.01), GS("Plus petit entier " + M("n") + " qui convient ?", n, M(n) + ".")],
traps: [TR(n - 1, "n doit être au moins " + dS(r6(Math.round(q * 100) / 100)) + " : on arrondit vers le haut."), TR(Math.ceil(c / p), "Passe par le contraire : (1 − p)ⁿ ≤ " + dS(r6(1 - c)) + ", puis ln."), TR(Math.ceil(Math.log(c) / Math.log(p)), "On travaille avec 1 − p et 1 − " + dS(c) + ".")] }); },
() => { const n = pk([20, 25, 40, 50]), p = pk([0.2, 0.4, 0.6, 0.8]), mu = r6(n * p), v = r6(n * p * (1 - p)), askN = R.rand() < 0.5;
return QN("Une variable " + M("X") + " suit une loi binomiale " + M("B(n \\,;\\, p)") + " avec " + M("E(X) = " + dT(mu)) + " et " + M("V(X) = " + dT(v)) + ". Que vaut " + M(askN ? "n" : "p") + " ?", askN ? n : p,
M("\\frac{V}{E} = 1 - p = " + dT(r6(1 - p))) + ", donc " + M("p = " + dT(p)) + " et " + M("n = \\frac{" + dT(mu) + "}{" + dT(p) + "} = " + n) + ".",
{ ctx: askN ? "retrouver-n" : "retrouver-p", guide: [GS(M("1 - p = \\frac{V(X)}{E(X)}") + " ?", 1 - p, M(dT(r6(1 - p))) + "."), GS(M("p") + " ?", p, M(dT(p)) + ".")].concat(askN ? [GS(M("n = \\frac{E(X)}{p}") + " ?", n, M(n) + ".")] : []),
traps: askN ? [TR(r6(mu / (1 - p)), "n = E(X) ÷ p, pas ÷ (1 − p)."), TR(r6(mu / v), "Trouve d'abord p avec V/E = 1 − p."), TR(r6(mu * p), "n = E(X) ÷ p.")] : [TR(r6(1 - p), "C'est 1 − p = V/E."), TR(r6(v / mu / 2), "V/E = 1 − p.")] }); },
() => { const n = pk([5, 6]), ch = pk([3, 4]), p = 1 / ch, a = bp(n, p, n - 1), b = bp(n, p, n), v = a + b;
return QR("Un élève répond au hasard aux " + M(n) + " questions d'un QCM (" + ch + " réponses proposées, une seule juste). Quelle est la probabilité qu'il ait au moins " + M(n - 1) + " réponses justes (" + RND[0.001] + ") ?", v, 0.001,
M("X \\sim B\\left(" + n + " \\,;\\, \\frac{1}{" + ch + "}\\right)") + " : " + M("P(X = " + (n - 1) + ") + P(X = " + n + ") = " + n + " \\cdot \\left(\\frac{1}{" + ch + "}\\right)^{" + (n - 1) + "} \\cdot \\frac{" + (ch - 1) + "}{" + ch + "} + \\left(\\frac{1}{" + ch + "}\\right)^{" + n + "} \\approx " + dT(v, 3)) + ". Répondre au hasard ne marche pas !",
{ ctx: "qcm-hasard", guide: [GS(M("P(X = " + (n - 1) + ")") + " (" + RND[0.0001] + ") ?", a, M("\\approx " + dT(a, 4)) + ".", 0.0001), GS(M("P(X = " + n + ")") + " (" + RND[0.0001] + ") ?", b, M("\\approx " + dT(b, 4)) + ".", 0.0001), GS("Total (" + RND[0.001] + ") ?", v, M("\\approx " + dT(v, 3)) + ".", 0.001)],
traps: [TR(a / n + b, "P(X = " + (n - 1) + ") contient " + n + " chemins."), TR(1 - b, "« Au moins " + (n - 1) + " » : seulement " + (n - 1) + " ou " + n + " réponses justes."), TR((n - 1) / n, "Utilise la loi binomiale avec p = 1/" + ch + ".")] }); },
],
};




const canP = (vals) => vals.map(fS).join(" ; ");
const QP2 = (q, vals, sol, o) => { const spec = { kind: "pair", values: vals.slice() }, x = mk(q, spec, sol, Object.assign({}, o, { traps: [] })), seen = new Set();
x.traps = (o.traps || []).filter((tr) => { if (!tr || !tr.spec || tr.spec.values.length !== vals.length || !tr.spec.values.every(isFinite)) return false; const c = canP(tr.spec.values); if (seen.has(c)) return false;
try { if (checkAnswer(spec, c).status !== "wrong") return false; } catch (e) { return false; } seen.add(c); return true; });
return x; };
const GP2 = (ask, vals, sol) => ({ ask, spec: { kind: "pair", values: vals.slice() }, sol });
const TP2 = (vals, m) => ({ spec: { kind: "pair", values: vals.slice() }, m });
const PAIR2 = " Réponds « x ; y ».";

const chk = (q) => (q && typeof answerShown === "function" && (answerShown(q) || trivialQ(q, 0)) ? null : q);



const eT = (p) => (r6(p) === 1 ? "e" : "e^{" + fT(p) + "}");
const eS = (p) => (r6(p) === 1 ? "e" : "e^(" + fS(p) + ")");
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));


const IP = {
1: [
() => { const a = pk([2, 3, 4]), v = (a - 1) * Math.exp(a) + 1, c1 = a - 1;
return QN("Calcule " + M("\\int_0^{" + a + "} x\\,e^{x}\\,dx") + " par parties (valeur exacte).", v,
M("u = x") + ", " + M("v' = e^x") + " : " + M("u' = 1") + ", " + M("v = e^x") + ". " + M("\\int_0^{" + a + "} x e^x\\,dx = \\left[x e^x\\right]_0^{" + a + "} - \\int_0^{" + a + "} e^x\\,dx = " + a + "e^{" + a + "} - (e^{" + a + "} - 1) = " + cT(c1) + "e^{" + a + "} + 1") + ".",
{ ctx: "x-exp", canon: (c1 === 1 ? "" : c1 + "*") + "e^" + a + " + 1",
guide: [GS("Avec " + M("u = x") + " et " + M("v = e^x") + ", que vaut " + M("\\left[x e^x\\right]_0^{" + a + "}") + " ?", a * Math.exp(a), M(a + "e^{" + a + "}") + "."), GS("Que vaut " + M("\\int_0^{" + a + "} u'v\\,dx = \\int_0^{" + a + "} e^x\\,dx") + " ?", Math.exp(a) - 1, M("e^{" + a + "} - 1") + "."), GS("Intégrale (différence des deux) ?", v, M(cT(c1) + "e^{" + a + "} + 1") + ".")],
traps: [TR(a * Math.exp(a), "Il manque le second terme : − ∫ u'v dx."), TR(c1 * Math.exp(a), "La primitive (x − 1)eˣ vaut −1 en 0 : il faut soustraire F(0) = −1."), TR((a + 1) * Math.exp(a) - 1, "Par parties : [uv] MOINS ∫ u'v dx."), TR((a * a / 2) * Math.exp(a), "On ne primitive pas les deux facteurs séparément : c'est pour cela qu'on intègre par parties.")] }); },
() => { const a = pk([2, 3, 4, 5]), v = a * Math.log(a) - a + 1;
return QN("Calcule " + M("\\int_1^{" + a + "} \\ln(x)\\,dx") + " (valeur exacte). Indication : écris " + M("\\ln(x)") + " comme le produit " + M("1 \\cdot \\ln(x)") + " et intègre par parties.", v,
M("u = \\ln(x)") + ", " + M("v' = 1") + " : " + M("u' = \\frac{1}{x}") + ", " + M("v = x") + ". " + M("\\left[x\\ln(x)\\right]_1^{" + a + "} - \\int_1^{" + a + "} x \\cdot \\frac{1}{x}\\,dx = " + a + "\\ln(" + a + ") - " + (a - 1)) + ".",
{ ctx: "ln-seul", canon: a + "*ln(" + a + ") - " + (a - 1),
guide: [GS("Que vaut " + M("\\left[x\\ln(x)\\right]_1^{" + a + "}") + " ?", a * Math.log(a), M(a + "\\ln(" + a + ") - 0") + "."), GS("Que vaut " + M("\\int_1^{" + a + "} x \\cdot \\frac{1}{x}\\,dx") + " ?", a - 1, M(a + " - 1 = " + (a - 1)) + "."), GS("Intégrale ?", v, M(a + "\\ln(" + a + ") - " + (a - 1)) + ".")],
traps: [TR(a * Math.log(a), "Il manque − ∫ u'v dx = −(" + a + " − 1)."), TR(1 / a - 1, "1/x est la dérivée de ln(x), pas sa primitive."), TR(a * Math.log(a) + a - 1, "Par parties : [uv] MOINS ∫ u'v dx."), TR(Math.log(a), "La primitive de ln(x) n'est pas ln(x) : on intègre par parties.")] }); },
() => { const b = pk([-4, -3, -2, 2, 3, 4]), c = b - 1, base = "(" + linS(1, c) + ")*exp(x)", ans = base + (c > 0 ? " - " + c : " + " + -c);
return QX("Donne la primitive " + M("F") + " de " + M("f(x) = (" + lin(1, b) + ")e^{x}") + " qui vérifie " + M("F(0) = 0") + ".", ans,
M("u = " + lin(1, b)) + ", " + M("v' = e^x") + " : " + M("\\int f = (" + lin(1, b) + ")e^x - \\int e^x\\,dx = (" + lin(1, c) + ")e^x + C") + ". " + M("F(0) = " + c + " + C = 0") + " donne " + M("C = " + -c) + " : " + M("F(x) = (" + lin(1, c) + ")e^x" + sg(-c)) + ".",
{ ctx: "primitive-x-exp",
guide: [GX("Avec " + M("u = " + lin(1, b)) + " et " + M("v = e^x") + ", que vaut " + M("uv") + " ?", "(" + linS(1, b) + ")*exp(x)", M("(" + lin(1, b) + ")e^x") + "."), GX("Une primitive (sans constante) : " + M("uv - \\int u'v\\,dx") + " ?", base, M("(" + lin(1, c) + ")e^x") + "."), GX(M("F(x)") + " avec " + M("F(0) = 0") + " ?", ans, M("(" + lin(1, c) + ")e^x" + sg(-c)) + ".")],
traps: [TX("(" + linS(1, b) + ")*exp(x)", "Il manque − ∫ u'v dx = −eˣ ; vérifie en dérivant."), TX(base, "Cette primitive vaut " + c + " en 0 : ajuste la constante pour avoir F(0) = 0."), TX("(" + linS(1, b + 1) + ")*exp(x)" + (b + 1 > 0 ? " - " + (b + 1) : " + " + -(b + 1)), "Par parties : uv MOINS ∫ u'v dx (ici − eˣ)."), TX("(x^2/2 " + (b < 0 ? "- " + -b : "+ " + b) + "x)*exp(x)", "On ne primitive pas les deux facteurs séparément.")] }); },
],
2: [
() => { const k = pk([2, 3, 4, 6]);
if (R.rand() < 0.5) { const v = (k * Math.PI) / 2 - k;
return QN("Calcule " + M("\\int_0^{\\frac{\\pi}{2}} " + k + "x\\cos(x)\\,dx") + " (valeur exacte).", v,
M("u = " + k + "x") + ", " + M("v' = \\cos(x)") + " : " + M("v = \\sin(x)") + ". " + M("\\left[" + k + "x\\sin(x)\\right]_0^{\\frac{\\pi}{2}} - \\int_0^{\\frac{\\pi}{2}} " + k + "\\sin(x)\\,dx = " + piT(k / 2) + " - " + k) + ".",
{ ctx: "x-cos", canon: piS(k / 2) + " - " + k,
guide: [GS("Que vaut " + M("\\left[" + k + "x\\sin(x)\\right]_0^{\\frac{\\pi}{2}}") + " ?", (k * Math.PI) / 2, M(piT(k / 2)) + "."), GS("Que vaut " + M("\\int_0^{\\frac{\\pi}{2}} " + k + "\\sin(x)\\,dx") + " ?", k, M("\\left[-" + k + "\\cos(x)\\right]_0^{\\frac{\\pi}{2}} = " + k) + "."), GS("Intégrale ?", v, M(piT(k / 2) + " - " + k) + ".")],
traps: [TR((k * Math.PI) / 2, "Il manque − ∫ u'v dx."), TR((k * Math.PI) / 2 + k, "Par parties : [uv] MOINS ∫ u'v dx."), TR((k * Math.PI * Math.PI) / 8, "On ne primitive pas x et cos(x) séparément.")] }); }
const v = k * Math.PI;
return QPi("Calcule " + M("\\int_0^{\\pi} " + k + "x\\sin(x)\\,dx") + " (valeur exacte).", k,
M("u = " + k + "x") + ", " + M("v' = \\sin(x)") + " : " + M("v = -\\cos(x)") + ". " + M("\\left[-" + k + "x\\cos(x)\\right]_0^{\\pi} + \\int_0^{\\pi} " + k + "\\cos(x)\\,dx = " + piT(k) + " + 0 = " + piT(k)) + ".",
{ ctx: "x-sin",
guide: [GS("Que vaut " + M("\\left[-" + k + "x\\cos(x)\\right]_0^{\\pi}") + " ?", v, M("-" + k + "\\pi\\cos(\\pi) = " + piT(k)) + "."), GS("Que vaut " + M("\\int_0^{\\pi} " + k + "\\cos(x)\\,dx") + " ?", 0, M("\\left[" + k + "\\sin(x)\\right]_0^{\\pi} = 0") + "."), GS("Intégrale ?", v, M(piT(k)) + ".")],
traps: [TR(-v, "Une primitive de sin(x) est −cos(x), et cos(π) = −1 : le crochet est positif."), TR(2 * k, "C'est ∫ " + k + "sin(x) dx ; ici x multiplie sin(x) : intègre par parties."), TR((k * Math.PI * Math.PI) / 2, "On ne primitive pas x et sin(x) séparément.")] }); },
() => { const a = pk([2, 3]), b = pk([-3, -1, 1, 3, 4]), s = a + b, d = a - b, v = s * Math.exp(2) + d; if (s === 0 || d === 0) return null;
return QN("Calcule " + M("\\int_0^{2} (" + lin(a, b) + ")e^{x}\\,dx") + " (valeur exacte).", v,
M("u = " + lin(a, b)) + ", " + M("v' = e^x") + " : primitive " + M("(" + lin(a, b) + ")e^x - " + a + "e^x = (" + lin(a, b - a) + ")e^x") + ". En 2 : " + M(cT(s) + "e^{2}") + " ; en 0 : " + M(b - a) + ". Intégrale " + M(cT(s) + "e^{2}" + sg(d)) + ".",
{ ctx: "affine-exp", canon: (s === 1 ? "" : s === -1 ? "-" : s + "*") + "e^2" + (d > 0 ? " + " + d : " - " + -d),
guide: [GX("Une primitive (sans constante) de " + M("(" + lin(a, b) + ")e^x") + " ?", "(" + linS(a, b - a) + ")*exp(x)", M("(" + lin(a, b - a) + ")e^x") + "."), GS("Sa valeur en " + M("x = 2") + " ?", s * Math.exp(2), M(cT(s) + "e^{2}") + "."), GS("Sa valeur en " + M("x = 0") + " ?", b - a, M(b - a) + "."), GS("Intégrale ?", v, M(cT(s) + "e^{2}" + sg(d)) + ".")],
traps: [TR(s * Math.exp(2), "Il faut soustraire la valeur de la primitive en 0 : " + (b - a) + "."), TR((2 * a + b) * Math.exp(2) - b, "Il manque − ∫ u'v dx = −" + a + "eˣ."), TR((3 * a + b) * Math.exp(2) - (b + a), "Par parties : uv MOINS ∫ u'v dx.")] }); },
() => { const a = pk([2, 3, 4]), v = 1 - (a + 1) * Math.exp(-a);
return QN("Calcule " + M("\\int_0^{" + a + "} x\\,e^{-x}\\,dx") + " (valeur exacte).", v,
M("u = x") + ", " + M("v' = e^{-x}") + ", " + M("v = -e^{-x}") + " : " + M("\\left[-x e^{-x}\\right]_0^{" + a + "} + \\int_0^{" + a + "} e^{-x}\\,dx = -" + a + "e^{-" + a + "} + 1 - e^{-" + a + "} = 1 - " + (a + 1) + "e^{-" + a + "}") + ".",
{ ctx: "x-exp-neg", canon: "1 - " + (a + 1) + "*e^(-" + a + ")",
guide: [GS("Que vaut " + M("\\left[-x e^{-x}\\right]_0^{" + a + "}") + " ?", -a * Math.exp(-a), M("-" + a + "e^{-" + a + "}") + "."), GS("Que vaut " + M("\\int_0^{" + a + "} e^{-x}\\,dx") + " ?", 1 - Math.exp(-a), M("1 - e^{-" + a + "}") + "."), GS("Intégrale ?", v, M("1 - " + (a + 1) + "e^{-" + a + "}") + ".")],
traps: [TR(-a * Math.exp(-a), "Il manque le second terme, \\(+ ∫ e^{−x} dx\\)."), TR(-(a + 1) * Math.exp(-a), "La primitive \\(−(x + 1)e^{−x}\\) vaut −1 en 0 : il faut la soustraire."), TR((a + 1) * Math.exp(-a) - 1, "Une primitive de \\(e^{−x}\\) est \\(−e^{−x}\\) (attention au signe).")] }); },
],
3: [
() => { const [lo, hi] = pk([[0, 2], [0, 3], [-1, 0], [-2, 0]]), pp = (t) => t * t - 2 * t + 2, F = (t) => pp(t) * Math.exp(t), v = F(hi) - F(lo);
const tT = (t) => (t === 0 ? "2" : pp(t) + "e^{" + t + "}"), tS = (t) => (t === 0 ? "2" : pp(t) + "*e^(" + t + ")");
const G = (g) => g(hi) - g(lo);
return QN("Calcule " + M("\\int_{" + lo + "}^{" + hi + "} x^2 e^{x}\\,dx") + " (valeur exacte ; deux intégrations par parties).", v,
"Première fois " + M("u = x^2") + " : " + M("x^2e^x - \\int 2x e^x\\,dx") + " ; deuxième fois " + M("u = 2x") + " : " + M("\\int 2xe^x\\,dx = (2x - 2)e^x") + ". Primitive " + M("(x^2 - 2x + 2)e^x") + ", donc " + M(tT(hi) + " - " + tT(lo)) + ".",
{ ctx: "x2-exp", canon: tS(hi) + " - " + tS(lo),
guide: [GX("Première intégration par parties (" + M("u = x^2") + ", " + M("v' = e^x") + ") : " + M("\\int x^2e^x\\,dx = x^2e^x - \\int g(x)\\,dx") + ". Que vaut " + M("g(x)") + " ?", "2x*exp(x)", M("2xe^x") + "."), GX("Une primitive de " + M("x^2e^x") + " ?", "(x^2 - 2x + 2)*exp(x)", M("(x^2 - 2x + 2)e^x") + "."), GS("Intégrale ?", v, M(tT(hi) + " - " + tT(lo)) + ".")],
traps: [TR(G((t) => (t * t - 2 * t) * Math.exp(t)), "La seconde intégration par parties donne (2x − 2)eˣ : il reste + 2eˣ."), TR(G((t) => (t * t + 2 * t + 2) * Math.exp(t)), "Par parties : uv MOINS ∫ u'v dx (signe de 2x)."), TR(G((t) => t * t * Math.exp(t)), "x²eˣ n'est pas une primitive de x²eˣ : dérive-la pour vérifier.")] }); },
() => { const k = pk([2, 4, 6]), h = k / 2, sin = R.rand() < 0.5, A = sin ? Math.exp(Math.PI) + 1 : Math.exp(Math.PI / 2) - 1, v = h * A;
const fn = sin ? "\\sin" : "\\cos", bT = sin ? "\\pi" : "\\frac{\\pi}{2}", AT = sin ? "e^{\\pi} + 1" : "e^{\\frac{\\pi}{2}} - 1", AS = sin ? "e^π + 1" : "e^(π/2) - 1";
return QN("Calcule " + M("\\int_0^{" + bT + "} " + k + "e^{x}" + fn + "(x)\\,dx") + " (valeur exacte).", v,
"On note " + M("I = \\int_0^{" + bT + "} e^{x}" + fn + "(x)\\,dx") + ". Deux intégrations par parties (" + M("v' = e^x") + " les deux fois) ramènent à " + M("I") + " lui-même : " + M("I = " + AT + " - I") + ", donc " + M("I = \\frac{" + AT + "}{2}") + " et l'intégrale vaut " + M(cT(h) + (h === 1 ? "" : "\\cdot") + "\\left(" + AT + "\\right)") + ".",
{ ctx: sin ? "exp-sin" : "exp-cos", canon: (h === 1 ? "" : h + "*") + "(" + AS + ")",
guide: [GS("Sans le facteur " + M(k) + " : deux intégrations par parties donnent " + M("I = A - I") + ". Que vaut " + M("A") + " ?", A, M(AT) + "."), GS(M("I = \\frac{A}{2}") + " ?", A / 2, M("\\frac{" + AT + "}{2}") + "."), GS("Avec le facteur " + M(k) + " ?", v, M(cT(h) + (h === 1 ? "" : "\\cdot") + "\\left(" + AT + "\\right)") + ".")],
traps: [TR(k * A, "On trouve I = A − I, donc 2I = A : divise par 2."), TR(sin ? h * (Math.exp(Math.PI) - 1) : h * (Math.exp(Math.PI / 2) + 1), "Attention aux signes : " + (sin ? "cos(π) = −1." : "cos(0) = 1 et sin(0) = 0.")), TR(h * (sin ? Math.exp(Math.PI) : Math.exp(Math.PI / 2)), "N'oublie pas les valeurs en 0 : e⁰ = 1.")] }); },
() => { const n = pk([1, 2, 3]), a = pk([1, 2, 3, 4]), m = n + 1, c1 = a / m, c2 = a / (m * m);
const ans = "(" + fS(c1) + ")*x^" + m + "*ln(x) - (" + fS(c2) + ")*x^" + m + " + " + fS(c2);
const fx = (a === 1 ? "" : a) + (n === 1 ? "x" : "x^{" + n + "}") + "\\ln(x)", FT = cT(c1) + "x^{" + m + "}\\ln(x) - " + cT(c2) + "x^{" + m + "} + " + fT(c2);
return QX("Donne la primitive " + M("F") + " de " + M("f(x) = " + fx) + " (pour " + M("x > 0") + ") qui s'annule en " + M("x = 1") + ".", ans,
M("u = \\ln(x)") + ", " + M("v' = " + mT(a, n)) + " : " + M("v = " + mT(c1, m)) + ", " + M("u'v = " + mT(c1, n)) + ", dont une primitive est " + M(mT(c2, m)) + ". Avec " + M("F(1) = 0") + " : " + M("F(x) = " + FT) + ".",
{ ctx: "xn-ln", pos: true,
guide: [GX("Avec " + M("u = \\ln(x)") + " et " + M("v' = " + mT(a, n)) + ", que vaut " + M("v") + " ?", mS(c1, m), M(mT(c1, m)) + ".", true), GX("Une primitive de " + M("u'v = " + mT(c1, n)) + " ?", mS(c2, m), M(mT(c2, m)) + ".", true), GX(M("F(x)") + " avec " + M("F(1) = 0") + " ?", ans, M(FT) + ".", true)],
traps: [TX("(" + fS(c1) + ")*x^" + m + "*ln(x) - (" + fS(c2) + ")*x^" + m, "Cette primitive vaut −" + fS(c2) + " en 1 : ajuste la constante."), TX("(" + fS(c1) + ")*x^" + m + "*ln(x) + (" + fS(c2) + ")*x^" + m + " - " + fS(c2), "Par parties : uv MOINS ∫ u'v dx."), TX("(" + fS(c1) + ")*x^" + m + "*ln(x)", "Il manque − ∫ u'v dx.")] }); },
],
};


const EL = {
1: [
() => { const a = pk([2, 3, 4, 5]); let b; do b = nz(-9, 9); while (Math.abs(b) === a);
const inv = R.rand() < 0.5, v = inv ? b / a : -b / a, arg = inv ? b + " - " + (a === 1 ? "" : a) + "x" : lin(a, b);
return QN("La fonction " + M("f(x) = \\ln(" + arg + ")") + " est définie pour " + M(inv ? "x < c" : "x > c") + ". Donne " + M("c") + ".", v,
"Le logarithme n'existe que pour un argument strictement positif : " + M(arg + " > 0 \\iff x " + (inv ? "<" : ">") + " " + fT(v)) + ".",
{ ctx: "domaine-ln",
guide: [GS("Pour quelle valeur de " + M("x") + " l'argument " + M(arg) + " s'annule-t-il ?", v, M("x = " + fT(v)) + "."), GS(M("c") + " ?", v, M(fT(v)) + ".")],
traps: [TR(-v, "Isole x avec soin : attention au signe."), TR(inv ? b : -b, "Divise aussi par " + a + "."), TR(inv ? a / b : -a / b, "x = " + (inv ? "" : "−") + "b ÷ a, pas a ÷ b.")] }); },
() => { const a = pk([2, 3, 4]); let b; do b = nz(-6, 6); while (Math.abs(b) === a); const p = -b / a, v = Math.exp(p);
return QN("Trouve le zéro de " + M("f(x) = " + a + "\\ln(x)" + sg(b)) + " (valeur exacte).", v,
M(a + "\\ln(x)" + sg(b) + " = 0 \\iff \\ln(x) = " + fT(p) + " \\iff x = " + eT(p)) + ".",
{ ctx: "zero-ln", canon: eS(p),
guide: [GS("Que vaut " + M("\\ln(x)") + " ?", p, M(fT(p)) + "."), GS(M("x") + " ?", v, M(eT(p)) + ".")],
traps: [TR(p, "C'est ln(x) ; applique l'exponentielle pour trouver x."), TR(Math.exp(-p), "Attention au signe : ln(x) = " + fS(p) + "."), TR(Math.exp(-b) / a, "Isole d'abord ln(x) en divisant par " + a + ".")] }); },
() => { let a, c; do { a = pk([2, 3, 5, -2, -3]); c = pk([3, 4, 6, 5]); } while (Math.abs(a) === c); const b = nz(-9, 9), v = a / c;
if (R.rand() < 0.5) { const n = pk([2, 3, 5]), mm = pk([2, 4]);
return QN("Calcule " + M("\\lim_{x \\to +\\infty} \\frac{" + cT(a) + "e^{x}" + sg(b) + "x^{" + n + "}}{" + c + "e^{x} + x^{" + mm + "}}") + ".", v,
"Croissances comparées : " + M("x^{" + n + "}") + " et " + M("x^{" + mm + "}") + " sont négligeables devant " + M("e^x") + ". On divise par " + M("e^x") + " : " + M("\\frac{" + a + sg(b) + "\\frac{x^{" + n + "}}{e^x}}{" + c + " + \\frac{x^{" + mm + "}}{e^x}} \\to \\frac{" + a + "}{" + c + "} = " + fT(v)) + ".",
{ ctx: "lim-exp-puissance",
guide: [GS("Limite de " + M("\\frac{x^{" + n + "}}{e^x}") + " en " + M("+\\infty") + " ?", 0, M("0") + " (l'exponentielle l'emporte)."), GS("Limite cherchée ?", v, M(fT(v)) + ".")],
traps: [TR(0, "Les deux exponentielles se compensent : on divise par eˣ en haut et en bas."), TR(b, "\\(x^{" + n + "}\\) est négligeable devant eˣ."), TR(c / a, "Numérateur sur dénominateur : " + a + " ÷ " + c + ".")] }); }
return QN("Calcule " + M("\\lim_{x \\to +\\infty} \\frac{" + cT(a) + "x" + sg(b) + "\\ln(x)}{" + c + "x - \\ln(x)}") + ".", v,
"Croissances comparées : " + M("\\frac{\\ln x}{x} \\to 0") + ". On divise par " + M("x") + " : " + M("\\frac{" + a + sg(b) + "\\frac{\\ln x}{x}}{" + c + " - \\frac{\\ln x}{x}} \\to \\frac{" + a + "}{" + c + "} = " + fT(v)) + ".",
{ ctx: "lim-ln-x",
guide: [GS("Limite de " + M("\\frac{\\ln(x)}{x}") + " en " + M("+\\infty") + " ?", 0, M("0") + "."), GS("Limite cherchée ?", v, M(fT(v)) + ".")],
traps: [TR(0, "On divise par x en haut et en bas : il reste " + a + " ÷ " + c + "."), TR(-b, "ln(x) est négligeable devant x."), TR(c / a, "Numérateur sur dénominateur.")] }); },
],
2: [
() => { const k = pk([2, 3, -2, -3]), p = k - 1, x0 = Math.exp(p), v = -x0;
return QN("Quelle est la valeur minimale de " + M("f(x) = x\\ln(x)" + sg(-k) + "x") + " sur " + M("]0 \\,;\\, +\\infty[") + " (valeur exacte) ?", v,
M("f'(x) = \\ln(x) + 1" + sg(-k) + " = \\ln(x)" + sg(1 - k)) + " s'annule en " + M("x = " + eT(p)) + " (− puis +) : " + M("f(" + eT(p) + ") = " + eT(p) + " \\cdot " + par(p) + sg(-k) + "\\cdot " + eT(p) + " = -" + eT(p)) + ".",
{ ctx: "min-xlnx", canon: "-" + eS(p),
guide: [GX(M("f'(x)") + " ?", "ln(x)" + (1 - k > 0 ? " + " + (1 - k) : " - " + (k - 1)), M("\\ln(x)" + sg(1 - k)) + ".", true), GS("Où " + M("f'") + " s'annule-t-elle ?", x0, M(eT(p)) + "."), GS("Valeur minimale ?", v, M("-" + eT(p)) + ".")],
traps: [TR(x0, "C'est l'abscisse du minimum ; calcule " + M("f(" + eT(p) + ")") + "."), TR(p * x0, "N'oublie pas le terme " + (-k) + "x."), TR(-Math.exp(k), "(x ln x)' = ln(x) + 1 : le zéro de f' est \\(e^{" + p + "}\\).")] }); },
() => { const b = pk([-4, -3, 1, 2, 3]), x0 = -b - 1;
return QN("En quelle abscisse " + M("f(x) = (" + lin(1, b) + ")e^{x}") + " atteint-elle son minimum ?", x0,
M("f'(x) = e^x + (" + lin(1, b) + ")e^x = (" + lin(1, b + 1) + ")e^x") + " ; " + M("e^x > 0") + ", donc " + M("f'") + " a le signe de " + M(lin(1, b + 1)) + " : − puis +, minimum en " + M("x = " + x0) + ".",
{ ctx: "min-affine-exp",
guide: [GX(M("f'(x)") + " ?", "(" + linS(1, b + 1) + ")*exp(x)", M("(" + lin(1, b + 1) + ")e^x") + "."), GS("Zéro de " + M("f'") + " ?", x0, M(x0) + ".")],
traps: [TR(-b, "C'est le zéro de f ; l'extremum annule f'."), TR(1 - b, "(uv)' = u'v + uv' : f'(x) = (" + linS(1, b + 1) + ")eˣ."), TR(-Math.exp(x0), "C'est la valeur du minimum ; on demande l'abscisse.")] }); },
() => { const k = pk([2, 3, 4, 5]), yQ = R.rand() < 0.5, x0 = Math.E / k, y0 = k / Math.E;
const base = { guide: [GX(M("f'(x)") + " ?", "(1 - ln(" + k + "x))/x^2", M("\\frac{1 - \\ln(" + k + "x)}{x^2}") + ".", true), GS("Où " + M("f'") + " s'annule-t-elle ?", x0, M("\\ln(" + k + "x) = 1 \\iff x = \\frac{e}{" + k + "}") + ".")] };
const q = "Soit " + M("f(x) = \\frac{\\ln(" + k + "x)}{x}") + " pour " + M("x > 0") + ". ";
const sol = M("f'(x) = \\frac{1 - \\ln(" + k + "x)}{x^2}") + " s'annule en " + M("x = \\frac{e}{" + k + "}") + " (+ puis −) : maximum " + M("f\\left(\\frac{e}{" + k + "}\\right) = \\frac{1}{e/" + k + "} = \\frac{" + k + "}{e}") + ".";
if (yQ) return QN(q + "Quelle est sa valeur maximale (valeur exacte) ?", y0, sol,
{ ctx: "max-ln-sur-x", canon: k + "/e", guide: base.guide.concat([GS("Valeur maximale ?", y0, M("\\frac{" + k + "}{e}") + ".")]),
traps: [TR(x0, "C'est l'abscisse du maximum ; calcule f(e/" + k + ")."), TR(1 / Math.E, "ln(" + k + " · e/" + k + ") = 1, mais on divise par e/" + k + "."), TR(k * Math.E, "1 ÷ (e/" + k + ") = " + k + "/e.")] });
return QN(q + "En quelle abscisse atteint-elle son maximum (valeur exacte) ?", x0, sol,
{ ctx: "max-ln-sur-x", canon: "e/" + k, guide: base.guide,
traps: [TR(Math.E, "f'(x) = 0 donne ln(" + k + "x) = 1, soit " + k + "x = e."), TR(y0, "C'est la valeur du maximum ; on demande l'abscisse."), TR(1 / k, "ln(" + k + "x) = 1 (pas 0) : " + k + "x = e.")] }); },
],
3: [
() => { const a = pk([2, 3, 4, 5]), b = nz(-5, 5), v = a - a * Math.log(a) + b;
return QN("Quelle est la valeur minimale de " + M("f(x) = e^{x} - " + a + "x" + sg(b)) + " (valeur exacte) ?", v,
M("f'(x) = e^x - " + a) + " s'annule en " + M("x = \\ln(" + a + ")") + " (− puis +) : " + M("f(\\ln " + a + ") = " + a + " - " + a + "\\ln(" + a + ")" + sg(b)) + ".",
{ ctx: "min-exp-param", canon: (a + b === 0 ? "-" : (a + b) + " - ") + a + "*ln(" + a + ")",
guide: [GX(M("f'(x)") + " ?", "exp(x) - " + a, M("e^x - " + a) + "."), GS("Abscisse du minimum ?", Math.log(a), M("\\ln(" + a + ")") + "."), GS("Valeur minimale ?", v, M(a + " - " + a + "\\ln(" + a + ")" + sg(b)) + ".")],
traps: [TR(Math.log(a), "C'est l'abscisse ; on demande f(ln " + a + ")."), TR(a - a * Math.log(a), "N'oublie pas la constante " + b + "."), TR(1 - a * Math.log(a) + b, "\\(e^{\\ln " + a + "} = " + a + "\\).")] }); },
() => { const n = pk([2, 3, 4]), a = pk([1, 2, 3, 6]), g = gcd(a, n), nu = a / g, de = n / g, v = -a / (n * Math.E), x0 = Math.exp(-1 / n);
const vT = "-\\frac{" + nu + "}{" + (de === 1 ? "" : de) + "e}", vS = "-" + nu + (de === 1 ? "/e" : "/(" + de + "e)");
return QN("Quelle est la valeur minimale de " + M("f(x) = " + (a === 1 ? "" : a) + "x^{" + n + "}\\ln(x)") + " sur " + M("]0 \\,;\\, +\\infty[") + " (valeur exacte) ?", v,
M("f'(x) = " + mT(a, n - 1) + "(" + n + "\\ln(x) + 1)") + " s'annule en " + M("x = e^{-\\frac{1}{" + n + "}}") + " (− puis +) ; " + M("x^{" + n + "} = e^{-1}") + " et " + M("\\ln(x) = -\\frac{1}{" + n + "}") + ", donc " + M("f = " + vT) + ".",
{ ctx: "min-xn-ln", canon: vS,
guide: [GX(M("f'(x)") + " ?", mS(a, n - 1) + "*(" + n + "*ln(x) + 1)", M(mT(a, n - 1) + "(" + n + "\\ln(x) + 1)") + ".", true), GS("Abscisse du minimum ?", x0, M("e^{-\\frac{1}{" + n + "}}") + "."), GS("Valeur minimale ?", v, M(vT) + ".")],
traps: [TR(x0, "C'est l'abscisse ; calcule \\(f(e^{−1/" + n + "})\\)."), TR(-a / Math.E, "ln(x) = −1/" + n + " : n'oublie pas de diviser par " + n + "."), TR(-a / n, "\\(x^{" + n + "} = e^{−1}\\), pas 1.")] }); },
() => { const [p, q] = pk([[1, 2], [-1, 2], [1, 3], [-1, 3], [2, 3], [-2, 1], [-1, -2]]), S = p + q, Pp = p * q;
const lnT = (S === 1 || S === -1 ? " " + (S === 1 ? "-" : "+") + " \\ln(x)" : sg(-S) + "\\ln(x)");
return QSet("Résous " + M("(\\ln x)^2" + lnT + sg(Pp) + " = 0") + " (valeurs exactes ; sépare-les par « ; »).", [Math.exp(p), Math.exp(q)],
"Avec " + M("X = \\ln(x)") + " : " + M("X^2" + (S === 1 ? " - X" : S === -1 ? " + X" : sg(-S) + "X") + sg(Pp) + " = (X" + sg(-p) + ")(X" + sg(-q) + ") = 0") + ", donc " + M("\\ln(x) = " + p) + " ou " + M("\\ln(x) = " + q) + " : " + M("x = " + eT(p)) + " ou " + M("x = " + eT(q)) + ".",
{ ctx: "zero-ln-quadratique",
guide: [GSet("Avec " + M("X = \\ln(x)") + ", valeurs de " + M("X") + " ?", [p, q], M(p) + " et " + M(q) + "."), GSet("Valeurs de " + M("x") + " ?", [Math.exp(p), Math.exp(q)], M(eT(p)) + " et " + M(eT(q)) + ".")],
traps: [TSt([p, q], "Ce sont les valeurs de ln(x) : il reste à prendre l'exponentielle."), TSt([10 ** p, 10 ** q], "ln est le logarithme de base e : \\(x = e^X\\)."), TSt([Math.exp(-p), Math.exp(-q)], "Attention aux signes des racines de X² − (somme)X + (produit).")] }); },
],
};


const ED = {
1: [
() => { const k = pk([2, 3, -2, -3, 0.5, -0.5]), y0 = pk([2, 3, 4, 5, -2]), kx_ = mS(k, 1), ans = y0 + "*exp(" + kx_ + ")";
return QX("Donne la solution de " + M("y' = " + cT(k) + "y") + " qui vérifie " + M("y(0) = " + y0) + ".", ans,
"Les solutions de " + M("y' = ky") + " sont " + M("y = Ce^{kx}") + ". Ici " + M("y = Ce^{" + mT(k, 1) + "}") + " et " + M("y(0) = C = " + y0) + " : " + M("y(x) = " + y0 + "e^{" + mT(k, 1) + "}") + ".",
{ ctx: "y-egal-ky",
guide: [GX("Solution qui vaut 1 en 0 ?", "exp(" + kx_ + ")", M("e^{" + mT(k, 1) + "}") + "."), GX(M("y(x)") + " avec " + M("y(0) = " + y0) + " ?", ans, M(y0 + "e^{" + mT(k, 1) + "}") + ".")],
traps: [TX(y0 + "*exp(x)", "Le coefficient " + fS(k) + " va dans l'exposant : \\(e^{" + kx_ + "}\\)."), TX(fS(k) + "*exp(" + y0 + "x)", "C'est y(0) = " + y0 + " qui multiplie, et k = " + fS(k) + " qui va dans l'exposant."), TX(y0 + " + exp(" + kx_ + ")", "La condition initiale multiplie l'exponentielle : \\(y = Ce^{kx}\\).")] }); },
() => { const [y0, mm] = pk([[3, 2], [4, 3], [5, 2], [2, 5], [6, 0.5], [9, 1 / 3], [8, 0.25]]), t1 = pk([2, 3, 4]), y1 = y0 * mm, v = Math.log(mm) / t1;
return QN("La fonction " + M("y") + " vérifie " + M("y' = ky") + ", " + M("y(0) = " + y0) + " et " + M("y(" + t1 + ") = " + fT(y1)) + ". Trouve " + M("k") + " (valeur exacte).", v,
M("y = " + y0 + "e^{kx}") + " ; " + M(y0 + "e^{" + t1 + "k} = " + fT(y1) + " \\iff e^{" + t1 + "k} = " + fT(mm) + " \\iff k = \\frac{\\ln\\left(" + fT(mm) + "\\right)}{" + t1 + "}") + ".",
{ ctx: "trouver-k", canon: "ln(" + fS(mm) + ")/" + t1,
guide: [GS("Que vaut " + M("e^{" + t1 + "k}") + " ?", mm, M(fT(y1) + " \\div " + y0 + " = " + fT(mm)) + "."), GS(M("k") + " ?", v, M("\\frac{\\ln\\left(" + fT(mm) + "\\right)}{" + t1 + "}") + ".")],
traps: [TR(mm / t1, "\\(e^{" + t1 + "k} = " + fS(mm) + "\\) : applique ln avant de diviser."), TR(Math.log(mm) * t1, "On divise par " + t1 + "."), TR(Math.log(y1) / t1, "Divise d'abord par y(0) = " + y0 + ".")] }); },
() => { const a = pk([2, 3, -2, -3, 4]); let m; do m = nz(-6, 6); while (Math.abs(m) === 1 || m === a || m === -a); const v = -a * m;
return QN("Pour toute constante " + M("C") + ", la fonction " + M("y(x) = Ce^{" + mT(a, 1) + "}" + sg(m)) + " est solution de " + M("y' = " + cT(a) + "y + b") + ". Trouve " + M("b") + ".", v,
M("y' = " + cT(a) + "Ce^{" + mT(a, 1) + "}") + " et " + M(cT(a) + "y = " + cT(a) + "Ce^{" + mT(a, 1) + "}" + sg(a * m)) + ", donc " + M("b = y' - " + par(a) + "y = " + fT(v)) + ". (La constante " + M(m) + " est la solution d'équilibre : " + M(cT(a) + "\\cdot " + par(m) + " + b = 0") + ".)",
{ ctx: "verifier",
guide: [GS("La fonction constante " + M("y = " + m) + " est solution (" + M("C = 0") + ") : " + M("y' = 0") + ". Que vaut " + M(par(a) + " \\cdot " + par(m)) + " ?", a * m, M(fT(a * m)) + "."), GS(M("0 = " + fT(a * m) + " + b") + " : " + M("b") + " ?", v, M(fT(v)) + ".")],
traps: [TR(a * m, "y' − ay = b : b = −a·m (attention au signe)."), TR(m, "b n'est pas la constante " + m + " : remplace y dans l'équation."), TR(-m / a, "On multiplie par a : b = −a·m.")] }); },
],
2: [
() => { const a = pk([2, -2, 3, -3]); let m, y0; do { m = nz(-5, 5); y0 = nz(-5, 5); } while (Math.abs(m) === 1 || y0 === m || m === a || y0 + m === 0 || y0 === -a * m); const b = -a * m, c = y0 - m;
const ans = cS(c) + "exp(" + mS(a, 1) + ")" + (m > 0 ? " + " + m : " - " + -m);
return QX("Donne la solution de " + M("y' = " + cT(a) + "y" + sg(b)) + " qui vérifie " + M("y(0) = " + y0) + ".", ans,
"Équilibre : " + M("y' = 0 \\iff y = " + m) + ". Les solutions sont " + M("y = Ce^{" + mT(a, 1) + "}" + sg(m)) + " ; " + M("y(0) = C" + sg(m) + " = " + y0) + " donne " + M("C = " + c) + " : " + M("y(x) = " + cT(c) + "e^{" + mT(a, 1) + "}" + sg(m)) + ".",
{ ctx: "ay-plus-b",
guide: [GS("Solution constante (équilibre) " + M("y = ") + " ?", m, M(cT(a) + "y" + sg(b) + " = 0 \\iff y = " + m) + "."), GS("Constante " + M("C") + " (avec " + M("y(0) = C" + sg(m) + " = " + y0) + ") ?", c, M(c) + "."), GX(M("y(x)") + " ?", ans, M(cT(c) + "e^{" + mT(a, 1) + "}" + sg(m)) + ".")],
traps: [TX(cS(y0) + "exp(" + mS(a, 1) + ")" + (m > 0 ? " + " + m : " - " + -m), "Avec y(0) = C " + (m < 0 ? "− " + -m : "+ " + m) + " = " + y0 + ", la constante C vaut " + c + ", pas " + y0 + "."), TX(cS(y0 + m) + "exp(" + mS(a, 1) + ")" + (m > 0 ? " - " + m : " + " + -m), "L'équilibre vaut −b ÷ a = " + m + " (attention au signe)."), TX(cS(y0 - b) + "exp(" + mS(a, 1) + ")" + (b > 0 ? " + " + b : " - " + -b), "La solution constante est −b ÷ a, pas b.")] }); },
() => { if (R.rand() < 0.5) { const k = pk([0.2, 0.25, 0.4, 0.5, 0.7]), g = 9.8, v = g / k;
return QN("La vitesse " + M("v") + " (en m/s) d'un parachutiste vérifie " + M("v' = " + dT(g) + " - " + dT(k) + "v") + ". Vers quelle vitesse limite " + M("v(t)") + " tend-elle ?", v,
"À la limite, la vitesse ne change plus : " + M("v' = 0 \\iff " + dT(k) + "v = " + dT(g) + " \\iff v = " + dT(v)) + " m/s.",
{ ctx: "equilibre", guide: [GS("À la limite, " + M("v' = 0") + ". Que vaut alors " + M(dT(k) + "v") + " ?", g, M(dT(g)) + "."), GS("Vitesse limite ?", v, M(dT(v)) + " m/s.")],
traps: [TR(k / g, "v = 9,8 ÷ " + dS(k) + ", pas l'inverse."), TR(g * k, "On divise par " + dS(k) + "."), TR(g, "La vitesse limite annule v' = 9,8 − " + dS(k) + "v.")] }); }
let k, b; do { k = pk([2, 3, 4, 5]); b = pk([3, 5, 7, 9, 10]); } while (b % k === 0); const y0 = nz(-4, 4), v = b / k;
return QN("La fonction " + M("y") + " vérifie " + M("y' = -" + k + "y + " + b) + " et " + M("y(0) = " + y0) + ". Vers quelle valeur " + M("y(x)") + " tend-elle quand " + M("x \\to +\\infty") + " ?", v,
M("y = Ce^{-" + k + "x} + \\frac{" + b + "}{" + k + "}") + " et " + M("e^{-" + k + "x} \\to 0") + " : la limite est la solution d'équilibre " + M("\\frac{" + b + "}{" + k + "}") + ", quelle que soit " + M("y(0)") + ".",
{ ctx: "equilibre", guide: [GS("Solution constante : " + M("0 = -" + k + "y + " + b) + ", " + M("y = ") + " ?", v, M("\\frac{" + b + "}{" + k + "}") + "."), GS("Limite ?", v, M(fT(v)) + ".")],
traps: [TR(k / b, "y = " + b + " ÷ " + k + ", pas l'inverse."), TR(y0, "e^(−" + k + "x) → 0 : la condition initiale s'efface."), TR(-v, "Attention au signe : " + k + "y = " + b + ".")] }); },
() => { const a = pk([0.5, 1, 2, -1, -0.5, 1.5]), y0 = pk([2, 3, 4, -3]), ax2 = mS(a, 2), ans = y0 + "*exp(" + ax2 + ")", c2 = 2 * a;
return QX("Résous " + M("y' = " + (c2 === 1 ? "" : c2 === -1 ? "-" : fT(c2)) + "xy") + " avec " + M("y(0) = " + y0) + " (variables séparables).", ans,
"On sépare : " + M("\\frac{dy}{y} = " + (c2 === 1 ? "" : c2 === -1 ? "-" : fT(c2)) + "x\\,dx") + ", donc " + M("\\ln|y| = " + mT(a, 2) + " + C") + " et " + M("y = Ke^{" + mT(a, 2) + "}") + " ; " + M("y(0) = K = " + y0) + ", donc " + M("y = " + y0 + "e^{" + mT(a, 2) + "}") + ".",
{ ctx: "separable-xy",
guide: [GX("En intégrant " + M("\\frac{dy}{y} = " + (c2 === 1 ? "" : c2 === -1 ? "-" : fT(c2)) + "x\\,dx") + " : " + M("\\ln|y| = g(x) + C") + ". Que vaut " + M("g(x)") + " ?", ax2, M(mT(a, 2)) + "."), GX(M("y(x)") + " ?", ans, M(y0 + "e^{" + mT(a, 2) + "}") + ".")],
traps: [TX(y0 + "*exp(" + mS(c2, 1) + ")", "On intègre " + fS(c2) + "x : la primitive est " + ax2 + "."), TX(y0 + "*exp(" + mS(c2, 2) + ")", "Primitive de " + fS(c2) + "x : " + fS(c2) + "x² ÷ 2."), TX("exp(" + ax2 + ")" + (y0 - 1 > 0 ? " + " + (y0 - 1) : " - " + (1 - y0)), "ln|y| = … + C donne \\(y = K·e^{…}\\) : la constante multiplie.")] }); },
],
3: [
() => { const Ta = pk([18, 20, 22]), D0 = pk([60, 72]), r = pk([2, 3, 4]), t1 = pk([5, 10, 15]), T0 = Ta + D0, T1 = Ta + D0 / r, v = Math.log(r) / t1;
return QN("Un café refroidit dans une pièce à " + Ta + " °C selon la loi de Newton " + M("T' = -k(T - " + Ta + ")") + " (t en minutes). Il est à " + T0 + " °C au départ et à " + T1 + " °C après " + t1 + " minutes. Trouve " + M("k") + " (valeur exacte).", v,
M("T - " + Ta + " = " + D0 + "e^{-kt}") + " ; " + M(D0 + "e^{-" + t1 + "k} = " + (D0 / r)) + " donne " + M("e^{" + t1 + "k} = " + r) + ", donc " + M("k = \\frac{\\ln(" + r + ")}{" + t1 + "}") + ".",
{ ctx: "refroidissement", canon: "ln(" + r + ")/" + t1,
guide: [GS("Écart avec la pièce au départ ?", D0, M(T0 + " - " + Ta + " = " + D0) + "."), GS("Écart après " + t1 + " minutes ?", D0 / r, M(T1 + " - " + Ta + " = " + D0 / r) + "."), GS(M("k") + " ?", v, M("\\frac{\\ln(" + D0 + " \\div " + D0 / r + ")}{" + t1 + "} = \\frac{\\ln(" + r + ")}{" + t1 + "}") + ".")],
traps: [TR(Math.log(T0 / T1) / t1, "Le café tend vers " + Ta + " °C : on travaille avec l'écart T − " + Ta + "."), TR(Math.log(r), "Divise par la durée, " + t1 + " minutes."), TR((r - 1) / t1, "La décroissance est exponentielle : utilise ln.")] }); },
() => { const a = pk([1, 2, -1]), y0 = pk([2, 3, 4, -2, -3]), p = a * y0, ans = y0 + "/(" + tp([-p, 1]) + ")";
return QX("Résous " + M("y' = " + cT(a) + "y^2") + " avec " + M("y(0) = " + y0) + " (variables séparables ; donne " + M("y(x)") + " près de " + M("x = 0") + ").", ans,
M("\\frac{dy}{y^2} = " + cT(a) + "dx") + " donne " + M("-\\frac{1}{y} = " + mT(a, 1) + " + C") + " ; en " + M("x = 0") + " : " + M("C = " + fT(-1 / y0)) + ". Donc " + M("y = \\frac{-1}{" + mT(a, 1) + sg(-1 / y0) + "} = \\frac{" + y0 + "}{" + P2([-p, 1]) + "}") + ".",
{ ctx: "separable-y2",
guide: [GS("On intègre : " + M("-\\frac{1}{y} = " + mT(a, 1) + " + C") + ". Que vaut " + M("C") + " ?", -1 / y0, M("-\\frac{1}{y(0)} = " + fT(-1 / y0)) + "."), GX(M("y(x)") + " ?", ans, M("\\frac{" + y0 + "}{" + P2([-p, 1]) + "}") + ".")],
traps: [TX(y0 + "*exp(" + mS(a, 1) + ")", "y' = ay² n'est pas linéaire : sépare dy/y² = a dx."), TX(y0 + "/(" + tp([p, 1]) + ")", "Primitive de 1/y² : −1/y (attention au signe)."), TX("1/(" + tp([-a, 1]) + ")", "La condition y(0) = " + y0 + " fixe la constante.")] }); },
() => { const k = pk([0.2, 0.4, 0.5]), t = pk([2, 3, 5]), g = 9.8, L = g / k, v = L * (1 - Math.exp(-k * t));
return QR("Une bille tombe dans l'huile avec " + M("v' = " + dT(g) + " - " + dT(k) + "v") + " et " + M("v(0) = 0") + " (" + M("v") + " en m/s, " + M("t") + " en s). Calcule " + M("v(" + t + ")") + " (au dixième).", v, 0.1,
"Équilibre " + M("v = \\frac{" + dT(g) + "}{" + dT(k) + "} = " + dT(L)) + " ; " + M("v(t) = " + dT(L) + "\\left(1 - e^{-" + dT(k) + "t}\\right)") + " ; " + M("v(" + t + ") = " + dT(L) + "\\left(1 - e^{-" + dT(k * t) + "}\\right) \\approx " + dT(rd(v, 0.1))) + " m/s.",
{ ctx: "chute",
guide: [GS("Vitesse limite (équilibre) ?", L, M(dT(L)) + "."), GS(M("v(" + t + ")") + " (au dixième) ?", v, M(dT(L) + "\\left(1 - e^{-" + dT(k * t) + "}\\right) \\approx " + dT(rd(v, 0.1))) + ".", 0.1)],
traps: [TR(g * t, "Sans frottement on aurait 9,8t ; ici v' dépend de v."), TR(L, "C'est la vitesse limite, atteinte seulement quand t → +∞."), TR(L * Math.exp(-k * t), "v(0) = 0 : \\(v(t) = " + dT(L) + "(1 − e^{−" + dT(k) + "t})\\).")] }); },
],
};


ED[2].push(() => { const a = pk([2, -2, 3, -3, 1, -1]), m = nz(-4, 4), q = nz(-5, 5); let y0; do y0 = nz(-6, 6); while (y0 === q); const C = y0 - q, c1 = -a * m, c0 = m - a * q;
if (!c0) return null;
const pT = P2([m, q]), pS = tp([m, q]), ans = cS(C) + "exp(" + mS(a, 1) + ") + (" + pS + ")";
return QX("On considère l'équation " + M("y' = " + cT(a) + "y + f(x)") + " avec " + M("f(x) = " + P2([c1, c0])) + ". La fonction " + M("p(x) = " + pT) + " en est une solution particulière. Donne la solution qui vérifie " + M("y(0) = " + y0) + ".", ans,
"Les solutions de " + M("y' = " + cT(a) + "y") + " sont " + M("Ce^{" + mT(a, 1) + "}") + " ; celles de l'équation complète : " + M("y = Ce^{" + mT(a, 1) + "} + " + pT) + ". " + M("y(0) = C" + sg(q) + " = " + y0) + " donne " + M("C = " + C) + " : " + M("y(x) = " + cT(C) + "e^{" + mT(a, 1) + "} + " + pT) + ".",
{ ctx: "ay-plus-f-donnee",
guide: [GS(M("p(0)") + " ?", q, M(q) + "."), GS("Constante " + M("C") + " (avec " + M("y(0) = C + p(0) = " + y0) + ") ?", C, M(C) + "."), GX(M("y(x)") + " ?", ans, M(cT(C) + "e^{" + mT(a, 1) + "} + " + pT) + ".")],
traps: [TX(cS(y0) + "exp(" + mS(a, 1) + ") + (" + pS + ")", "y(0) = C + p(0) : C vaut " + y0 + " − (" + q + "), pas " + y0 + "."), TX(cS(y0) + "exp(" + mS(a, 1) + ")", "Il manque la solution particulière : \\(y = Ce^{ax} + p(x)\\)."), TX(cS(C) + "exp(" + mS(-a, 1) + ") + (" + pS + ")", "Les solutions de y' = ay sont \\(Ce^{ax}\\), avec le même signe que a.")] }); });
ED[3].push(() => { const a = pk([2, -2, 3, -3, 4, -1]), m = nz(-3, 3), q = nz(-4, 4), c = -a * m, d = m - a * q, ans = tp([m, q]);
return QX("Trouve la solution particulière de la forme " + M("p(x) = mx + q") + " de l'équation " + M("y' = " + cT(a) + "y + g(x)") + " avec " + M("g(x) = " + P2([c, d])) + ". Donne " + M("p(x)") + ".", ans,
M("p' = m") + " et " + M(cT(a) + "p + g(x) = " + cT(a) + "(mx + q) + " + (c < 0 ? "(" + P2([c, d]) + ")" : P2([c, d]))) + " : on identifie. Coefficient de " + M("x") + " : " + M("0 = " + fT(a) + "m" + sg(c)) + ", donc " + M("m = " + m) + " ; constante : " + M("m = " + fT(a) + "q" + (d ? sg(d) : "")) + ", donc " + M("q = " + q) + ". " + M("p(x) = " + P2([m, q])) + ".",
{ ctx: "ay-plus-f-affine",
guide: [GS("Coefficient de " + M("x") + " : " + M("0 = " + fT(a) + "m" + sg(c)) + ". Que vaut " + M("m") + " ?", m, M(m) + "."), GS("Constante : " + M("m = " + fT(a) + "q" + (d ? sg(d) : "")) + ". Que vaut " + M("q") + " ?", q, M(q) + "."), GX(M("p(x)") + " ?", ans, M(P2([m, q])) + ".")],
traps: [TX(tp([c, d || 0]), "p n'est pas le second membre : remplace y par mx + q dans l'équation et identifie."), TX(tp([-m, q]), "0 = am + c : attention au signe de m."), TX(tp([m, -q]), "Constante : m = aq + d, attention au signe de q.")] }); });
ED[3].push(() => { const a = pk([1, 2, -1, -2, 3]); let b; do b = pk([1, 2, 3, -1, -2]); while (b === a); const k = pk([2, 3, 4, -2, -3, -4]), c = k * (b - a);
return QN("On cherche une solution particulière de la forme " + M("p(x) = ke^{" + mT(b, 1) + "}") + " de l'équation " + M("y' = " + cT(a) + "y" + (c < 0 ? " - " + cT(-c) : " + " + cT(c)) + "e^{" + mT(b, 1) + "}") + ". Que vaut " + M("k") + " ?", k,
M("p' = " + cT(b) + "ke^{" + mT(b, 1) + "}") + ". En remplaçant : " + M(cT(b) + "k = " + cT(a) + "k" + sg(c)) + ", donc " + M("(" + fT(b) + sg(-a) + ")k = " + c) + " et " + M("k = " + k) + ".",
{ ctx: "ay-plus-f-exp",
guide: [GS("En remplaçant, " + M("(b - a)k") + " vaut le coefficient du second membre. Que vaut " + M("b - a") + " ?", b - a, M(fT(b) + sg(-a) + " = " + (b - a)) + "."), GS(M("k") + " ?", k, M("\\frac{" + c + "}{" + (b - a) + "} = " + k) + ".")],
traps: [TR(c / b, "La dérivée de \\(ke^{" + b + "x}\\) est \\(" + b + "ke^{" + b + "x}\\) ; il faut aussi retirer le terme " + a + "k."), TR(-k, "(b − a)k = c : attention à l'ordre de la soustraction."), TR(c, "c est le coefficient du second membre ; divise par b − a.")] }); });

const PROBS = {


intparties: [() => { const tau = pk([2, 3, 4]), k = pk([3, 4, 5, 6]), T = pk([2, 3]) * tau, cmax = (k * tau) / Math.E, A = k * tau * tau * (1 - (1 + T / tau) * Math.exp(-T / tau));
return P("La concentration d'un médicament dans le sang vaut \\(C(t) = " + k + "t·e^{−t/" + tau + "}\\) (en mg/L, t en heures).", [["a) Instant du maximum (h)", tau], ["b) Concentration maximale (mg/L, au centième)", cmax, 0.01], ["c) ∫ de 0 à " + T + " de C(t) dt (au dixième)", A, 0.1]],
["\\(C'(t) = " + k + "(1 − t/" + tau + ")e^{−t/" + tau + "}\\).", "Par parties : u = " + k + "t, \\(v' = e^{−t/" + tau + "}\\), \\(v = −" + tau + "e^{−t/" + tau + "}\\)."],
"a) " + M("C'(t) = 0") + " pour " + M("t = " + tau) + " ; b) " + M("C(" + tau + ") = \\frac{" + k * tau + "}{e} \\approx " + dT(rd(cmax, 0.01))) + " ; c) primitive " + M("-" + k * tau + "\\left(t + " + tau + "\\right)e^{-\\frac{t}{" + tau + "}}") + ", d'où " + M(k * tau * tau + "\\left(1 - " + (1 + T / tau) + "e^{-" + T / tau + "}\\right) \\approx " + dT(rd(A, 0.1))) + ".");
}],
etudelnexp: [() => { const a = pk([1, 2, 3, 4, 5]), k = pk([2, 3, 4, 5]), cx = pk(["xexp", "x2exp", "lnx"]), aT = a === 1 ? "" : a;
if (cx === "xexp") { const ym = (a * k) / Math.E;
return Object.assign(P("Soit \\(f(x) = " + aT + "x·e^{−x/" + k + "}\\) pour x ≥ 0.", [["a) Abscisse du maximum local", k], ["b) Valeur du maximum (au centième)", rd(ym, 0.01), 0.01], ["c) Limite de f en +∞", 0]],
["\\(f'(x) = " + (a === 1 ? "" : a) + "(1 − x/" + k + ")e^{−x/" + k + "}\\).", "Croissances comparées : \\(x ÷ e^{x/" + k + "}\\) tend vers 0."],
"a) " + M("f'(x) = 0") + " pour " + M("x = " + k) + " (+ puis −) ; b) " + M("f(" + k + ") = " + a * k + "e^{-1} \\approx " + dT(rd(ym, 0.01))) + " ; c) l'exponentielle l'emporte : " + M("0") + "."), { ctx: cx }); }
if (cx === "x2exp") { const xm = 2 * k, ym = 4 * a * k * k * Math.exp(-2);
return Object.assign(P("Soit \\(f(x) = " + aT + "x^2·e^{−x/" + k + "}\\) pour x ≥ 0.", [["a) Abscisse du maximum local", xm], ["b) Valeur du maximum (au centième)", rd(ym, 0.01), 0.01], ["c) Limite de f en +∞", 0]],
["\\(f'(x) = " + (a === 1 ? "" : a) + "x(2 − x/" + k + ")e^{−x/" + k + "}\\).", "Croissances comparées : \\(x^2 ÷ e^{x/" + k + "}\\) tend vers 0."],
"a) " + M("f'(x) = 0") + " pour " + M("x = " + xm) + " (+ puis −) ; b) " + M("f(" + xm + ") = " + 4 * a * k * k + "e^{-2} \\approx " + dT(rd(ym, 0.01))) + " ; c) l'exponentielle l'emporte : " + M("0") + "."), { ctx: cx }); }
const ym = a / Math.E;
return Object.assign(P("Soit f(x) = " + aT + "ln(x)/x pour x > 0.", [["a) Abscisse du maximum (au centième)", rd(Math.E, 0.01), 0.01], ["b) Valeur du maximum (au centième)", rd(ym, 0.01), 0.01], ["c) Limite de f en +∞", 0]],
["f'(x) = " + (a === 1 ? "" : a) + "(1 − ln x)/x².", "Croissances comparées : ln(x) ÷ x tend vers 0."],
"a) " + M("f'(x) = 0 \\iff \\ln x = 1 \\iff x = e \\approx 2{,}72") + " (+ puis −) ; b) " + M("f(e) = \\frac{" + a + "}{e} \\approx " + dT(rd(ym, 0.01))) + " ; c) le logarithme croît moins vite que " + M("x") + " : " + M("0") + "."), { ctx: cx }); }],
eqdiff: [() => { const d = pk([2, 3, 4, 5, 6]), k = pk([0.2, 0.25, 0.4, 0.5]), t1 = pk([2, 4, 5]), L = d / k, Q1 = L * (1 - Math.exp(-k * t1)), T90 = Math.log(10) / k;
return P("Un médicament est perfusé : la quantité Q (en mg) dans le sang vérifie Q' = " + d + " − " + dS(k) + "Q et Q(0) = 0 (t en heures).", [["a) Quantité d'équilibre (mg)", L], ["b) Q(" + t1 + ") (mg, au dixième)", Q1, 0.1], ["c) Temps pour atteindre 90 % de l'équilibre (h, au dixième)", T90, 0.1]],
["Équilibre : Q' = 0.", "\\(Q(t) = " + dT(L) + "(1 − e^{−" + dT(k) + "t})\\) ; 90 % : \\(e^{−" + dT(k) + "t} = 0{,}1\\)."],
"a) " + M("\\frac{" + d + "}{" + dT(k) + "} = " + dT(L)) + " mg ; b) " + M(dT(L) + "\\left(1 - e^{-" + dT(k * t1) + "}\\right) \\approx " + dT(rd(Q1, 0.1))) + " mg ; c) " + M("t = \\frac{\\ln(10)}{" + dT(k) + "} \\approx " + dT(rd(T90, 0.1))) + " h.");
}],

};


const NEW = [
{ id: "primitives", theme: "fa", label: "Primitives", ex: "F' = f", CH: [15], codesMATU: "4\\.AN\\.01[abc]", lv: PR,
hint: "F est une primitive de f si F' = f. Pour xⁿ : xⁿ⁺¹ ÷ (n + 1). Une condition comme F(0) = 0 fixe la constante.",
lesson: ["Primitives", "Faire le chemin inverse de la dérivée.", "\\(F\\) est une primitive de \\(f\\) si \\(F'(x) = f(x)\\). Primitives de référence : \\(x^n \\to \\frac{x^{n + 1}}{n + 1}\\) (\\(n \\neq -1\\)), \\(\\frac{1}{x^2} \\to -\\frac{1}{x}\\), \\(\\cos x \\to \\sin x\\), \\(\\sin x \\to -\\cos x\\). On primitive terme à terme. Toutes les primitives diffèrent d'une constante \\(C\\) : une condition (\\(F(a) = b\\)) la fixe.",
["\\(f(x) = 6x^2 - 4x + 1\\) : \\(F(x) = 2x^3 - 2x^2 + x + C\\).", "Avec \\(F(1) = 5\\) : \\(1 + C = 5\\), donc \\(C = 4\\)."], "Vérifie toujours en dérivant : \\(F'\\) doit redonner \\(f\\). Et pour \\((ax + b)^n\\), divise aussi par \\(a\\)."],
comps: ["Trouver une primitive d'un polynôme ; vérifier par dérivation", "Primitives de référence (puissances, racines, cosinus, composée affine)", "Déterminer la primitive qui vérifie une condition (position, coût)"] },
{ id: "integrale", theme: "fa", label: "Intégrale définie", ex: "\\int_a^b f(x)\\,dx = F(b) - F(a)", CH: [15], codesMATU: "4\\.AN\\.02[abc]|4\\.AN\\.03a", lv: IN,
hint: "∫ de a à b de f = F(b) − F(a), avec F une primitive de f. Valeur moyenne : l'intégrale divisée par b − a.",
lesson: ["Intégrale définie", "Une aire algébrique, calculée avec une primitive.", "Théorème fondamental : \\(\\int_a^b f(x)\\,dx = F(b) - F(a)\\) où \\(F\\) est une primitive de \\(f\\). Si \\(f \\geq 0\\), c'est l'aire sous la courbe ; les parties sous l'axe comptent négativement. Propriétés : linéarité, Chasles \\(\\int_a^b + \\int_b^c = \\int_a^c\\), \\(\\int_b^a = -\\int_a^b\\). Valeur moyenne : \\(\\frac{1}{b - a}\\int_a^b f(x)\\,dx\\).",
["\\(\\int_1^3 2x\\,dx = \\left[x^2\\right]_1^3 = 9 - 1 = 8\\)", "Valeur moyenne de \\(x^2\\) sur \\([0 \\,;\\, 3]\\) : \\(\\frac{9}{3} = 3\\)."], "Borne du haut moins borne du bas, et une primitive (pas \\(f\\))."],
comps: ["Calculer une intégrale avec une primitive ; propriétés (Chasles, linéarité)", "Intégrales de référence ; valeur moyenne", "Trouver une borne ; intégrer une vitesse ou un débit"] },
{ id: "aireint", theme: "fa", label: "Aires avec une intégrale", ex: "\\int_a^b \\left(g(x) - f(x)\\right) dx", CH: [15], codesMATU: "4\\.AN\\.05[ab]", lv: AI,
hint: "Aire entre deux courbes : intégrale de (courbe du haut − courbe du bas) entre les intersections. Si f change de signe, on coupe aux zéros.",
lesson: ["Aires avec une intégrale", "Une aire est toujours positive.", "Aire entre la courbe de \\(f\\) et l'axe : on cherche les zéros, on intègre morceau par morceau et on additionne les valeurs absolues. Aire entre deux courbes : on cherche les abscisses d'intersection \\(a\\) et \\(b\\), puis \\(\\int_a^b (\\text{haut} - \\text{bas})\\,dx\\).",
["Entre \\(y = x^2\\) et \\(y = 2x\\) : intersections 0 et 2, aire \\(\\int_0^2 (2x - x^2)\\,dx = 4 - \\frac{8}{3} = \\frac{4}{3}\\)."], "Une intégrale peut valoir 0 alors que l'aire n'est pas nulle (exemple : \\(x^3\\) entre −1 et 1)."],
comps: ["Aire sous une courbe positive", "Aire entre deux courbes ; fonction qui change de signe", "Problèmes d'aire (paramètre, corde)"] },
{ id: "volrev", theme: "fa", label: "Volume d'un corps de révolution", ex: "V = \\pi\\int_a^b f(x)^2\\,dx", CH: [15], codesMATU: "4\\.AN\\.05c",
hint: "En tournant autour de l'axe des abscisses : V = π · ∫ de a à b de f(x)². On intègre le carré de f.",
lesson: ["Volume de révolution", "Empiler des disques très fins.", "Quand le graphe de \\(f\\) tourne autour de l'axe des abscisses entre \\(a\\) et \\(b\\), chaque tranche est un disque de rayon \\(f(x)\\) : \\(V = \\pi \\int_a^b f(x)^2\\,dx\\). Entre deux courbes (solide creux) : \\(\\pi \\int_a^b \\left(R(x)^2 - r(x)^2\\right) dx\\).",
["Cône : \\(f(x) = \\frac{r}{h}x\\) sur \\([0 \\,;\\, h]\\) donne \\(\\frac{1}{3}\\pi r^2 h\\).", "Boule : \\(f(x) = \\sqrt{r^2 - x^2}\\) sur \\([-r \\,;\\, r]\\) donne \\(\\frac{4}{3}\\pi r^3\\)."], "On intègre \\(f(x)^2\\), pas \\(f(x)\\) ; et le facteur \\(\\pi\\) reste."],
comps: ["Volume d'un cône, d'un cylindre, d'un paraboloïde", "Volume d'une boule et d'autres solides de révolution", "Solide creux ; volume arrondi ; paramètre"] },
{ id: "lnexp", theme: "fa", label: "Logarithme et exponentielle", ex: "(\\ln x)' = \\frac{1}{x}, \\ (e^x)' = e^x", CH: [15], codesMATU: "4\\.AN\\.06[abcd]", lv: LE,
hint: "ln et exp sont réciproques : \\(e^x = a\\) ⇔ x = ln a. \\((e^u)' = u'·e^u\\), (ln u)' = u'/u ; une primitive de 1/x est ln(x) (x > 0).",
lesson: ["Logarithme naturel et exponentielle", "Deux fonctions réciproques, base e ≈ 2,718.", "\\(\\ln\\) est la primitive de \\(\\frac{1}{x}\\) qui s'annule en 1 ; \\(e^x\\) est sa réciproque : \\(e^x = a \\iff x = \\ln a\\) (\\(a > 0\\)). Propriétés : \\(\\ln(ab) = \\ln a + \\ln b\\), \\(\\ln(a^n) = n\\ln a\\). Dérivées : \\((e^{u})' = u'e^{u}\\), \\((\\ln u)' = \\frac{u'}{u}\\). Primitives : \\(\\frac{u'}{u} \\to \\ln(u)\\) (\\(u > 0\\)), \\(u'e^u \\to e^u\\).",
["\\(e^{2x - 1} = 5 \\iff x = \\frac{\\ln 5 + 1}{2}\\)", "\\((x\\ln x)' = \\ln x + 1\\)", "\\(\\int_1^{e} \\frac{dx}{x} = 1\\)"], "\\(e^x\\) n'est pas une puissance de \\(x\\) : sa dérivée est \\(e^x\\), pas \\(x e^{x - 1}\\). Au clavier : x*e^x ou x*exp(x)."],
comps: ["Résoudre une équation ; dériver et intégrer ln et exp", "Dérivées de produits et de composées ; équations", "Tangente, extremum, intégrales u'/u et u'e^u"] },
{ id: "croissance", theme: "fa", label: "Modèles de croissance exponentielle", ex: "N(t) = N_0\\,e^{kt}", CH: [15], codesMATU: "4\\.AN\\.07[abc]", lv: CR,
hint: "\\(N(t) = N_0·e^{kt}\\) : doublement T = ln 2 ÷ k ; pour trouver un temps, isole l'exponentielle puis applique ln.",
lesson: ["Croissance et décroissance exponentielles", "Une quantité qui varie proportionnellement à elle-même.", "Modèle \\(N(t) = N_0 e^{kt}\\) : croissance si \\(k > 0\\), décroissance si \\(k < 0\\). Temps de doublement \\(T = \\frac{\\ln 2}{k}\\) ; demi-vie \\(\\frac{\\ln 2}{|k|}\\). Pour trouver \\(t\\) : isoler \\(e^{kt}\\), puis appliquer \\(\\ln\\). Autres modèles : refroidissement \\(T(t) = T_a + (T_0 - T_a)e^{-kt}\\), croissance limitée \\(L(1 - e^{-kt})\\).",
["\\(N(t) = 500e^{0{,}2t}\\) atteint 2'000 quand \\(e^{0{,}2t} = 4\\), soit \\(t = \\frac{\\ln 4}{0{,}2} \\approx 6{,}9\\).", "Après 3 demi-vies, il reste \\(\\frac{1}{8}\\) de la quantité."], "Une croissance de \\(p\\,\\%\\) par an correspond à \\(k = \\ln(1 + p/100)\\), pas à \\(p/100\\)."],
comps: ["Utiliser un modèle exponentiel ; doublement, demi-vie", "Trouver k ou un temps à partir de données ; datation", "Refroidissement, croissance limitée, taux annuel et continu"] },
{ id: "intparties", niv: "R", theme: "fa", label: "Intégration par parties", ex: "\\int u v' = \\left[uv\\right] - \\int u' v", CH: [15], codesMATU: "4\\.AN\\.04a", lv: IP,
hint: "∫ u·v' dx = [u·v] − ∫ u'·v dx. Choisis pour u le facteur qui se simplifie en dérivant (x, x², ln x) et pour v' celui qu'on sait primitiver (eˣ, cos x, sin x, 1).",
lesson: ["Intégration par parties", "La règle du produit, lue à l'envers.", "Comme \\((uv)' = u'v + uv'\\) : \\(\\int_a^b u(x)v'(x)\\,dx = \\left[u(x)v(x)\\right]_a^b - \\int_a^b u'(x)v(x)\\,dx\\). On choisit \\(u\\) qui devient plus simple en dérivant (\\(x\\), \\(x^2\\), \\(\\ln x\\)) et \\(v'\\) dont on connaît une primitive (\\(e^x\\), \\(\\cos x\\), \\(\\sin x\\), \\(1\\)). Parfois il faut le faire deux fois (\\(x^2e^x\\)), ou on retombe sur l'intégrale de départ (\\(e^x\\sin x\\)) : on résout alors une équation.",
["\\(\\int_0^{2} x e^x\\,dx = \\left[xe^x\\right]_0^2 - \\int_0^2 e^x\\,dx = 2e^2 - (e^2 - 1) = e^2 + 1\\)", "\\(\\int \\ln x\\,dx = x\\ln x - x + C\\) (avec \\(u = \\ln x\\), \\(v' = 1\\))"], "C'est « [uv] MOINS ∫ u'v » ; et on ne primitive jamais les deux facteurs séparément."],
comps: ["Intégrer par parties x·eˣ, ln x ; trouver une primitive", "Choisir u et v' (x·cos x, x·e^(−x), polynôme · eˣ)", "Deux intégrations par parties ; intégrale qui revient ; xⁿ·ln x"] },
{ id: "intsubst", niv: "R", theme: "fa", label: "Intégration par substitution", ex: "u = g(x), \\ du = g'(x)\\,dx", CH: [15], codesMATU: "4\\.AN\\.04b",
hint: "Pose u = g(x), calcule du = g'(x) dx et remplace tout (y compris dx). Change les bornes : u va de g(a) à g(b). Puis intègre en u.",
lesson: ["Intégration par substitution", "La dérivée d'une composée, lue à l'envers.", "Si l'intégrande contient \\(g(x)\\) et (à un facteur près) \\(g'(x)\\), on pose \\(u = g(x)\\), \\(du = g'(x)\\,dx\\) : \\(\\int_a^b f(g(x))g'(x)\\,dx = \\int_{g(a)}^{g(b)} f(u)\\,du\\). Les bornes changent avec la variable. Cas fréquents : \\(u = ax + b\\) (\\(dx = \\frac{du}{a}\\)), \\(u = x^2 + c\\) (\\(x\\,dx = \\frac{du}{2}\\)), \\(u = \\sin x\\), \\(u = \\ln x\\), \\(u = e^x + c\\).",
["\\(\\int_0^{2} 2x(x^2 + 1)^2\\,dx = \\int_1^{5} u^2\\,du = \\frac{125 - 1}{3} = \\frac{124}{3}\\)", "\\(\\int_0^{\\frac{\\pi}{2}} \\sin^2 x\\cos x\\,dx = \\int_0^1 u^2\\,du = \\frac{1}{3}\\)"], "On change les bornes (ou on revient à x avant de les utiliser), et on n'oublie pas le facteur de dx (\\(\\frac{1}{a}\\), \\(\\frac{1}{2}\\))."],
comps: ["Substitution affine u = ax + b ; u = x² + c avec 2x dx = du", "Facteur à ajuster (x dx = du/2) ; u = sin x ; u = ln x", "Racines et quotients (x√(x² + c), eˣ ÷ (eˣ + c))"] },
{ id: "etudelnexp", theme: "fa", label: "Étude de fonctions avec ln et exp", ex: "\\lim_{x \\to +\\infty} \\frac{x^n}{e^x} = 0", CH: [15], codesMATU: "4\\.AN\\.06d", lv: EL,
hint: "Domaine de ln(u) : u > 0. Extremum : zéro de f' (eˣ > 0 ne change pas le signe). Croissances comparées : eˣ l'emporte sur toute puissance, toute puissance l'emporte sur ln x.",
lesson: ["Étudier une fonction avec ln et exp", "Domaine, zéros, variations, limites.", "Domaine : \\(\\ln(u)\\) exige \\(u > 0\\) ; \\(e^u\\) existe toujours et \\(e^u > 0\\). Zéros : \\(\\ln(x) = c \\iff x = e^c\\). Variations : on dérive (\\((\\ln u)' = \\frac{u'}{u}\\), \\((e^u)' = u'e^u\\)) et on étudie le signe ; dans \\((x + b)e^x\\), le facteur \\(e^x\\) est positif. Croissances comparées en \\(+\\infty\\) : \\(\\frac{x^n}{e^x} \\to 0\\), \\(\\frac{\\ln x}{x} \\to 0\\) ; en \\(0^+\\) : \\(x\\ln x \\to 0\\).",
["\\(f(x) = x\\ln x\\) : \\(f'(x) = \\ln x + 1 = 0\\) en \\(x = e^{-1}\\), minimum \\(-\\frac{1}{e}\\)", "\\(\\lim_{x \\to +\\infty} \\frac{2e^x + x^3}{5e^x} = \\frac{2}{5}\\)"], "Dans un quotient où \\(e^x\\) est en haut ET en bas, la limite n'est pas 0 : on divise par \\(e^x\\)."],
comps: ["Domaine d'une fonction avec ln ; zéro ; limite par croissances comparées", "Extremum de x·ln x, (x + b)eˣ, ln(kx) ÷ x", "Minimum avec paramètre ; équation en ln x du second degré"] },
{ id: "eqdiff", niv: "R", theme: "fa", label: "Équations différentielles", ex: "y' = ay + b", CH: [15], codesMATU: "4\\.AN\\.0[89][abc]", lv: ED,
hint: "y' = ky : \\(y = Ce^{kx}\\), C = y(0). y' = ay + b : \\(y = Ce^{ax} − b/a\\) (équilibre −b/a). Variables séparables : dy/g(y) = f(x) dx, puis on intègre les deux côtés.",
lesson: ["Équations différentielles", "Une équation dont l'inconnue est une fonction.", "\\(y' = ky\\) a pour solutions \\(y = Ce^{kx}\\) ; la condition initiale donne \\(C = y(0)\\). \\(y' = ay + b\\) : la solution constante (équilibre) est \\(y = -\\frac{b}{a}\\), et \\(y = Ce^{ax} - \\frac{b}{a}\\) ; si \\(a < 0\\), \\(y\\) tend vers l'équilibre. Variables séparables \\(y' = f(x)g(y)\\) : \\(\\int \\frac{dy}{g(y)} = \\int f(x)\\,dx\\). Modèles : croissance, refroidissement de Newton, chute avec frottement, perfusion.",
["\\(y' = -2y + 6\\), \\(y(0) = 1\\) : équilibre 3, \\(y = 3 - 2e^{-2x}\\)", "\\(y' = 2xy\\), \\(y(0) = 5\\) : \\(\\ln|y| = x^2 + C\\), \\(y = 5e^{x^2}\\)"], "La condition initiale fixe la constante après l'intégration ; dans \\(y' = ay + b\\), \\(C = y(0) + \\frac{b}{a}\\), pas \\(y(0)\\)."],
comps: ["Résoudre y' = ky avec une condition initiale ; trouver k", "y' = ay + b, équilibre et limite ; variables séparables simples", "Modèles (refroidissement, chute) ; équations non linéaires séparables"] },
{ id: "matrices", theme: "fa", label: "Matrices 2 × 2 : calcul, déterminant, inverse", ex: "\\det\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} = ad - bc", CH: [15], codesMATU: "4\\.GV\\.02[bce]",
hint: "Produit : ligne de la première matrice × colonne de la seconde. det = ad − bc. Inverse : (1 ÷ det) · (d −b ; −c a), si det ≠ 0. Système : x = Dx ÷ D, y = Dy ÷ D (Cramer).",
lesson: ["Matrices 2 × 2", "Un tableau de nombres qui calcule.", "On additionne et on multiplie par un nombre coefficient par coefficient. Produit \\(AB\\) : chaque coefficient est « ligne de \\(A\\) × colonne de \\(B\\) » ; en général \\(AB \\neq BA\\). Déterminant \\(\\det\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} = ad - bc\\). Si \\(\\det A \\neq 0\\), \\(A^{-1} = \\frac{1}{\\det A}\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}\\). Système \\(A\\binom{x}{y} = \\binom{e}{f}\\) : \\(x = \\frac{D_x}{D}\\), \\(y = \\frac{D_y}{D}\\) (Cramer), où \\(D_x\\) remplace la colonne des x par le second membre. \\(\\det(AB) = \\det A \\cdot \\det B\\), \\(\\det(kA) = k^2 \\det A\\).",
["\\(\\det\\begin{pmatrix} 2 & 1 \\\\ 5 & 3 \\end{pmatrix} = 6 - 5 = 1\\), inverse \\(\\begin{pmatrix} 3 & -1 \\\\ -5 & 2 \\end{pmatrix}\\)"], "Le produit matriciel ne se fait pas coefficient par coefficient, et l'inverse non plus."],
comps: ["Déterminant ; combinaison de matrices ; matrice × vecteur", "Produit de matrices ; inverse ; matrice non inversible", "Système par Cramer ; propriétés du déterminant ; A²"] },
{ id: "translin", theme: "es", label: "Transformations linéaires du plan", ex: "f(P) = A \\cdot P", CH: [15], codesMATU: "4\\.GV\\.01[abcd]",
hint: "Image d'un point : matrice × coordonnées. Les colonnes de la matrice sont les images de (1 ; 0) et (0 ; 1). Les aires sont multipliées par |det|. Composer : d'abord f puis g, matrice BA.",
lesson: ["Transformations linéaires", "Une matrice déplace tous les points du plan à la fois.", "L'image de \\(P(x ; y)\\) par l'application de matrice \\(A\\) est \\(A\\binom{x}{y}\\). Les colonnes de \\(A\\) sont les images de \\((1 ; 0)\\) et \\((0 ; 1)\\) : rotation de 90° \\(\\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}\\), symétrie d'axe Ox \\(\\begin{pmatrix} 1 & 0 \\\\ 0 & -1 \\end{pmatrix}\\), homothétie de rapport k \\(\\begin{pmatrix} k & 0 \\\\ 0 & k \\end{pmatrix}\\), rotation d'angle θ \\(\\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix}\\). Les aires sont multipliées par \\(|\\det A|\\). Appliquer \\(f\\) (matrice A) puis \\(g\\) (matrice B) : matrice \\(BA\\).",
["Rotation de 90° : \\((3 ; 1) \\mapsto (-1 ; 3)\\)", "\\(\\det = -6\\) : les aires sont multipliées par 6"], "Pour composer, l'ordre compte : d'abord f, puis g, c'est \\(B \\cdot A\\)."],
comps: ["Image d'un point ; transformations usuelles ; rapport des aires", "Antécédent ; composition ; matrice à partir des images", "Rotation d'angle quelconque ; aire avec paramètre ; aires et composition"] },
{ id: "appllin", theme: "fa", label: "Applications linéaires : noyau, image, bases", ex: "\\ker f = \\{\\vec v : A\\vec v = \\vec 0\\}", CH: [15], codesMATU: "4\\.GV\\.02[ad]",
hint: "Noyau : vecteurs envoyés sur 0 (résoudre Av = 0) ; il n'est pas réduit à 0 exactement quand det A = 0. Image : si det A = 0, droite engendrée par une colonne non nulle. Composantes dans une base (u ; v) : résoudre αu + βv = w.",
lesson: ["Noyau, image, bases", "Ce qu'une matrice écrase, et ce qu'elle atteint.", "Le noyau de \\(f\\) est l'ensemble des vecteurs \\(\\vec v\\) tels que \\(A\\vec v = \\vec 0\\). Si \\(\\det A \\neq 0\\), il est réduit à \\(\\vec 0\\) et l'image est tout le plan ; si \\(\\det A = 0\\), le noyau est une droite et l'image est la droite engendrée par une colonne non nulle. Deux vecteurs non colinéaires \\((\\vec u ; \\vec v)\\) forment une base : tout \\(\\vec w\\) s'écrit de façon unique \\(\\alpha\\vec u + \\beta\\vec v\\) (composantes \\((\\alpha ; \\beta)\\)), et \\(f(\\vec w) = \\alpha f(\\vec u) + \\beta f(\\vec v)\\).",
["\\(A = \\begin{pmatrix} 2 & -4 \\\\ 3 & -6 \\end{pmatrix}\\) : noyau engendré par \\((2 ; 1)\\), image : la droite \\(y = 1{,}5x\\)."], "Le noyau se cherche au départ (Av = 0) ; l'image est formée des vecteurs d'arrivée (engendrée par les colonnes)."],
comps: ["Noyau d'une matrice non inversible ; paramètre pour un noyau non nul ; composantes vers coordonnées", "Image d'une matrice non inversible ; composantes dans une base ; appartenance à l'image", "Paramètre puis noyau ; image par linéarité ; changement de base"] },
{ id: "condbayes", theme: "no", label: "Probabilités conditionnelles, totales, indépendance", ex: "P_A(B) = \\frac{P(A \\cap B)}{P(A)}", CH: [15], codesMATU: "4\\.PS\\.02[abc]", lv: CB,
hint: "\\(P_A(B) = P(A ∩ B) ÷ P(A)\\). Arbre : on multiplie le long d'un chemin, on additionne les chemins. Bayes : \\(P_B(A) = P(A)·P_A(B) ÷ P(B)\\).",
lesson: ["Probabilités conditionnelles", "Recalculer une probabilité quand on sait quelque chose.", "\\(P_A(B) = \\frac{P(A \\cap B)}{P(A)}\\). Dans un arbre : \\(P(A \\cap B) = P(A) \\cdot P_A(B)\\) ; probabilités totales \\(P(B) = P(A)P_A(B) + P(\\overline{A})P_{\\overline{A}}(B)\\). Bayes : \\(P_B(A) = \\frac{P(A)P_A(B)}{P(B)}\\). \\(A\\) et \\(B\\) indépendants : \\(P(A \\cap B) = P(A)P(B)\\).",
["Test : \\(P(M) = 0{,}01\\), \\(P_M(+) = 0{,}99\\), \\(P_{\\overline{M}}(+) = 0{,}05\\) : \\(P_+(M) = \\frac{0{,}0099}{0{,}0099 + 0{,}0495} \\approx 0{,}17\\)."], "Ne confonds pas \\(P_A(B)\\) et \\(P_B(A)\\) : un test fiable peut donner beaucoup de faux positifs quand la maladie est rare."],
comps: ["Probabilité conditionnelle (tableau, arbre) ; indépendance", "Probabilités totales ; tirages sans remise", "Théorème de Bayes ; indépendance avec une inconnue"] },
{ id: "varalea", theme: "no", label: "Variable aléatoire : espérance, variance", ex: "E(X) = \\sum x_i p_i", CH: [15], codesMATU: "4\\.PS\\.03[ab]", lv: VA,
hint: "Somme des probabilités = 1. E(X) = Σ xᵢ·pᵢ ; V(X) = E(X²) − E(X)² ; σ = √V. Jeu équitable : espérance du gain nulle.",
lesson: ["Variable aléatoire", "Un nombre qui dépend du hasard.", "Loi de \\(X\\) : valeurs \\(x_i\\) et probabilités \\(p_i\\) (somme 1). Espérance (moyenne à long terme) \\(E(X) = \\sum x_i p_i\\). Variance \\(V(X) = E(X^2) - E(X)^2\\), écart-type \\(\\sigma = \\sqrt{V}\\). Pour \\(Y = aX + b\\) : \\(E(Y) = aE(X) + b\\), \\(V(Y) = a^2V(X)\\).",
["Gains 10, 0, −2 avec 0,1 ; 0,5 ; 0,4 : \\(E = 1 - 0{,}8 = 0{,}2\\)."], "L'espérance pondère chaque valeur par sa probabilité : ce n'est pas la moyenne des valeurs."],
comps: ["Compléter une loi ; calculer une espérance", "Variance, écart-type ; jeu équitable", "Établir une loi ; transformation aX + b ; valeur inconnue"] },
{ id: "binomiale", theme: "no", label: "Loi binomiale", ex: "P(X = k) = \\binom{n}{k}p^k(1 - p)^{n - k}", CH: [15], codesMATU: "4\\.PS\\.03[cd]", lv: BN,
hint: "n épreuves indépendantes, succès p : P(X = k) = (n k)·pᵏ·(1 − p)ⁿ⁻ᵏ. E = np, V = np(1 − p). « Au moins un » : 1 − (1 − p)ⁿ.",
lesson: ["Loi binomiale", "Compter les succès dans des épreuves répétées.", "Schéma de Bernoulli : \\(n\\) épreuves identiques et indépendantes, chacune un succès avec la probabilité \\(p\\). \\(X\\) = nombre de succès suit \\(B(n \\,;\\, p)\\) : \\(P(X = k) = \\binom{n}{k} p^k (1 - p)^{n - k}\\), où \\(\\binom{n}{k}\\) compte les chemins de l'arbre avec \\(k\\) succès. \\(E(X) = np\\), \\(V(X) = np(1 - p)\\).",
["\\(B(5 \\,;\\, 0{,}3)\\) : \\(P(X = 2) = 10 \\cdot 0{,}09 \\cdot 0{,}343 \\approx 0{,}309\\).", "Au moins un 6 en 4 lancers : \\(1 - \\left(\\frac{5}{6}\\right)^4 \\approx 0{,}518\\)."], "N'oublie pas le coefficient \\(\\binom{n}{k}\\) : \\(p^k(1 - p)^{n - k}\\) n'est la probabilité que d'un seul chemin."],
comps: ["Calculer P(X = k) ; espérance ; « au moins un »", "P(X ≤ 1), P(X ≥ 2) ; variance, écart-type ; coefficient binomial", "Taille minimale d'un échantillon ; retrouver n et p ; QCM au hasard"] },
{ id: "normale", theme: "no", label: "Loi normale (règle 68-95-99,7)", ex: "P(\\mu - \\sigma \\le X \\le \\mu + \\sigma) \\approx 68\\,\\%", CH: [15], codesMATU: "4\\.PS\\.04[abc]",
hint: "À 1, 2, 3 écarts-types de la moyenne : 68 %, 95 %, 99,7 % (intervalle centré). La courbe est symétrique : chaque moitié vaut la moitié ; ce qui reste dehors se partage également entre les deux côtés.",
lesson: ["Loi normale", "La courbe en cloche, symétrique autour de la moyenne.", "Si \\(X\\) suit une loi normale de moyenne \\(\\mu\\) et d'écart-type \\(\\sigma\\) : \\(P(\\mu - \\sigma \\le X \\le \\mu + \\sigma) \\approx 68\\,\\%\\), \\(P(\\mu - 2\\sigma \\le X \\le \\mu + 2\\sigma) \\approx 95\\,\\%\\), \\(P(\\mu - 3\\sigma \\le X \\le \\mu + 3\\sigma) \\approx 99{,}7\\,\\%\\). Par symétrie, chaque moitié d'intervalle vaut la moitié (34 %, 47,5 %, 49,85 %) et chaque « queue » la moitié du reste (16 %, 2,5 %, 0,15 %). Valeur centrée réduite \\(z = \\frac{x - \\mu}{\\sigma}\\) : à combien d'écarts-types \\(x\\) se trouve de la moyenne.",
["\\(\\mu = 170\\), \\(\\sigma = 8\\) : \\(P(X \\ge 186) = \\frac{100 - 95}{2} = 2{,}5\\,\\%\\)", "\\(P(162 \\le X \\le 186) = 34 + 47{,}5 = 81{,}5\\,\\%\\)"], "Pour un intervalle qui n'est pas centré, coupe à la moyenne et additionne les deux moitiés."],
comps: ["Intervalles centrés, demi-intervalles, queues (68-95-99,7)", "Intervalle non centré ; effectif attendu ; retrouver σ ; valeur centrée réduite", "Deux queues ; retrouver μ ; seuil ; probabilité conditionnelle"] },
{ id: "statdesc", theme: "no", label: "Statistique descriptive : classes, écart-type", ex: "\\sigma = \\sqrt{\\overline{x^2} - \\bar x^2}", CH: [15], codesMATU: "4\\.PS\\.01[a-d]",
hint: "Série en classes : on remplace chaque classe par son centre. σ² = moyenne des carrés − carré de la moyenne. Pour y = ax + b : moyenne \\(a\\bar{x} + b\\), écart-type |a|·σ.",
lesson: ["Statistique descriptive", "Résumer une série : sa position et sa dispersion.", "Moyenne pondérée \\(\\bar x = \\frac{1}{N}\\sum n_i x_i\\) (série en classes : \\(x_i\\) = centre de la classe). Écart-type \\(\\sigma = \\sqrt{\\frac{1}{N}\\sum n_i (x_i - \\bar x)^2} = \\sqrt{\\overline{x^2} - \\bar x^2}\\). Si \\(y = ax + b\\) : \\(\\bar y = a\\bar x + b\\) et \\(\\sigma_y = |a|\\,\\sigma_x\\). Médiane d'une série en classes : interpolation linéaire dans la classe qui contient la valeur de rang \\(\\frac{N}{2}\\).",
["Classes \\([10 \\,;\\, 20[\\), \\([20 \\,;\\, 30[\\) d'effectifs 4 et 6 : \\(\\bar x = \\frac{15 \\cdot 4 + 25 \\cdot 6}{10} = 21\\).", "\\(\\bar x = 30\\), \\(\\overline{x^2} = 925\\) : \\(\\sigma = \\sqrt{925 - 900} = 5\\)."], "Regrouper deux séries : on ne fait pas la moyenne des écarts-types ; on regroupe les moyennes des carrés."],
comps: ["Moyenne d'une série en classes ; écart-type ; formule de König", "Transformation affine ; effectif inconnu ; médiane par interpolation", "Ajouter une valeur ; regrouper deux séries ; comparer par la valeur centrée réduite"] },

{ id: "bayes", theme: "no", label: "Théorème de Bayes", ex: "P_B(A) = \\frac{P(A)\\,P_A(B)}{P(B)}", CH: [15], codesMATU: "4\\.PS\\.02d",
hint: "\\(P_B(A) = P(A)·P_A(B) ÷ P(B)\\), et P(B) se calcule par les probabilités totales (tous les chemins qui mènent à B). Avec des effectifs : vrais positifs ÷ (vrais + faux positifs).",
lesson: ["Théorème de Bayes", "Retourner une probabilité conditionnelle.", "On connaît \\(P_A(B)\\) (le test sachant la maladie) et on veut \\(P_B(A)\\) (la maladie sachant le test). Bayes : \\(P_B(A) = \\frac{P(A) \\cdot P_A(B)}{P(B)}\\), où \\(P(B) = P(A)P_A(B) + P(\\overline{A})P_{\\overline{A}}(B)\\) (probabilités totales ; avec trois causes, trois chemins). Avec des effectifs (sur 10'000 personnes), on compte les vrais et les faux positifs. Deux tests positifs indépendants : la probabilité obtenue après le premier sert de point de départ au second.",
["\\(P(M) = 0{,}01\\), \\(P_M(+) = 0{,}9\\), \\(P_{\\overline{M}}(+) = 0{,}05\\) : \\(P_+(M) = \\frac{0{,}009}{0{,}009 + 0{,}0495} \\approx 0{,}154\\)", "Sur 10'000 personnes : 90 vrais positifs, 495 faux positifs, \\(\\frac{90}{585} \\approx 15{,}4\\,\\%\\)"], "\\(P_B(A)\\) et \\(P_A(B)\\) ne sont pas égales : quand \\(A\\) est rare, la plupart des alertes sont fausses."],
comps: ["Appliquer la formule de Bayes (arbre à deux branches, tableau d'effectifs)", "Bayes avec trois causes ; faux négatifs ; raisonner sur des effectifs", "Deux tests successifs ; prévalence pour une probabilité donnée ; probabilité inconnue"] },
{ id: "syslin", theme: "fa", label: "Systèmes linéaires et matrices (Cramer, inverse)", ex: "x = \\frac{D_x}{D}", CH: [15], codesMATU: "4\\.GV\\.02e",
hint: "AX = B. Si D = det A ≠ 0 : une seule solution, x = Dx ÷ D (Dx : colonne des x remplacée par le second membre), ou X = A⁻¹B. Si D = 0 : aucune solution ou une infinité.",
lesson: ["Systèmes linéaires et matrices", "Résoudre un système avec des déterminants.", "Le système \\(\\begin{cases} ax + by = e \\\\ cx + dy = f \\end{cases}\\) s'écrit \\(AX = B\\) avec \\(A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}\\). Si \\(D = \\det A \\neq 0\\), une seule solution : \\(x = \\frac{D_x}{D}\\), \\(y = \\frac{D_y}{D}\\) (règle de Cramer ; \\(D_x\\) : la colonne des \\(x\\) remplacée par \\(\\binom{e}{f}\\)), ou \\(X = A^{-1}B\\). Si \\(D = 0\\) : aucune solution, ou une infinité si les équations sont proportionnelles. En 3 × 3 : même règle, déterminants par Sarrus.",
["\\(\\begin{cases} 2x + y = 7 \\\\ x - 3y = 7 \\end{cases}\\) : \\(D = -7\\), \\(D_x = -28\\), \\(x = 4\\) ; \\(D_y = 7\\), \\(y = -1\\)."], "Dans \\(D_x\\), on remplace la colonne des \\(x\\), pas une ligne ; et \\(x = \\frac{D_x}{D}\\), pas \\(\\frac{D}{D_x}\\)."],
comps: ["Écrire un système sous forme matricielle ; déterminants D, Dx, Dy ; règle de Cramer", "Résoudre avec l'inverse ; système avec paramètre ; déterminant 3 × 3", "Système 3 × 3 ; problème mis en équations ; infinité de solutions"] },
{ id: "bases", theme: "es", label: "Familles libres, bases, composantes", ex: "\\vec w = \\alpha\\vec u + \\beta\\vec v", CH: [15], codesMATU: "4\\.GV\\.03[abcd]",
hint: "Une famille est libre si aucun vecteur n'est combinaison des autres : det ≠ 0 (2 vecteurs du plan, 3 de l'espace). Composantes dans une base : résoudre αu + βv (+ γw) = vecteur.",
lesson: ["Familles libres et bases", "Écrire chaque vecteur avec quelques vecteurs de référence.", "Une combinaison linéaire de \\(\\vec u\\) et \\(\\vec v\\) est un vecteur \\(\\alpha\\vec u + \\beta\\vec v\\). La famille est liée si un vecteur est combinaison des autres (dans le plan : \\(\\det(\\vec u \\,;\\, \\vec v) = 0\\) ; dans l'espace : \\(\\det(\\vec u \\,;\\, \\vec v \\,;\\, \\vec w) = 0\\), vecteurs coplanaires), libre sinon. Une famille libre de 2 vecteurs du plan (3 de l'espace) est une base : tout vecteur s'y écrit de façon unique, ses composantes \\((\\alpha \\,;\\, \\beta)\\) se trouvent en résolvant un système. La dimension du sous-espace engendré est le nombre maximal de vecteurs libres.",
["\\(\\vec u = \\binom{1}{2}\\), \\(\\vec v = \\binom{3}{1}\\), \\(\\vec w = \\binom{5}{5}\\) : \\(\\vec w = 2\\vec u + \\vec v\\), composantes \\((2 \\,;\\, 1)\\)."], "Les composantes dépendent de la base : dans la base \\((\\vec u \\,;\\, \\vec v)\\), \\(\\vec w = \\binom{5}{5}\\) a pour composantes \\((2 \\,;\\, 1)\\), pas \\((5 \\,;\\, 5)\\)."],
comps: ["Composantes dans une base du plan ; famille liée ; retour aux coordonnées usuelles", "Coplanarité avec un paramètre ; composantes dans une base de l'espace ; combinaison", "Dimension d'un sous-espace engendré ; appartenance ; changement de base"] },
{ id: "cplxalg", niv: "R", theme: "no", label: "Nombres complexes : forme algébrique", ex: "i^2 = -1", CH: [15], codesMATU: "4\\.NC\\.01[abc]",
hint: "Calcule comme avec des polynômes en i, puis remplace i² par −1. Quotient : multiplie en haut et en bas par le conjugué du dénominateur. Réponse : a + bi (touche i du clavier).",
lesson: ["Nombres complexes", "Un nombre i tel que i² = −1.", "Un nombre complexe s'écrit \\(z = a + bi\\) (\\(a\\) : partie réelle, \\(b\\) : partie imaginaire). On additionne partie par partie ; on multiplie en développant, avec \\(i^2 = -1\\). Conjugué : \\(\\bar z = a - bi\\), et \\(z\\bar z = a^2 + b^2\\) est réel. Pour diviser, on multiplie numérateur et dénominateur par le conjugué du dénominateur. Puissances de \\(i\\) : \\(i, -1, -i, 1\\), puis ça recommence.",
["\\((2 + 3i)(1 - i) = 2 - 2i + 3i - 3i^2 = 5 + i\\)", "\\(\\frac{5 + 5i}{1 + 2i} = \\frac{(5 + 5i)(1 - 2i)}{5} = 3 - i\\)"], "\\(i^2 = -1\\) : le produit des parties imaginaires passe dans la partie réelle avec le signe opposé."],
comps: ["Somme, produit, conjugué ; puissances de i", "Quotient ; équation du premier degré ; inverse d'un complexe", "Équation avec le conjugué ; puissance ; racine carrée d'un complexe"] },
{ id: "cplxtrig", niv: "R", theme: "no", label: "Complexes : module, argument, Moivre", ex: "z = r\\,e^{i\\theta}", CH: [15], codesMATU: "4\\.NC\\.02[abcd]",
hint: "Module |a + bi| = √(a² + b²) ; argument : angle du point (a ; b), ramené dans ]−π ; π]. En multipliant, les modules se multiplient et les arguments s'additionnent ; \\(z^n = r^ne^{in\\theta}\\) (Moivre).",
lesson: ["Forme trigonométrique et exponentielle", "Une longueur et un angle.", "Le point \\((a \\,;\\, b)\\) d'affixe \\(z = a + bi\\) est à la distance \\(r = |z| = \\sqrt{a^2 + b^2}\\) de l'origine, dans la direction \\(\\theta = \\arg z\\) : \\(z = r(\\cos\\theta + i\\sin\\theta) = re^{i\\theta}\\). Produit : \\(r_1e^{i\\theta_1} \\cdot r_2e^{i\\theta_2} = r_1r_2e^{i(\\theta_1 + \\theta_2)}\\) ; quotient : modules divisés, arguments soustraits. Moivre : \\((re^{i\\theta})^n = r^ne^{in\\theta}\\). L'argument principal est ramené dans \\(]-\\pi \\,;\\, \\pi]\\).",
["\\(1 + i = \\sqrt{2}e^{i\\frac{\\pi}{4}}\\), donc \\((1 + i)^8 = 16e^{2i\\pi} = 16\\)", "\\(\\arg(-1 + \\sqrt{3}i) = \\frac{2\\pi}{3}\\) (2e quadrant)"], "L'argument n'est pas toujours \\(\\arctan\\frac{b}{a}\\) : si \\(a < 0\\), le point est à gauche, on ajoute ou retire \\(\\pi\\)."],
comps: ["Module, argument ; passer à la forme algébrique", "Moivre ; produit et quotient sous forme exponentielle ; argument d'une puissance", "Parties d'une puissance ; plus petit n pour un réel ; argument d'un quotient de puissances"] },
{ id: "cplxeq", niv: "R", theme: "no", label: "Équations dans ℂ, racines n-ièmes, lieux", ex: "z = \\frac{-b \\pm i\\sqrt{-\\Delta}}{2a}", CH: [15], codesMATU: "4\\.NC\\.0[34][abc]",
hint: "az² + bz + c = 0 avec Δ < 0 : z = (−b ± i√(−Δ)) ÷ 2a, deux solutions conjuguées. \\(z^n = Re^{i\\varphi}\\) : module ⁿ√R, arguments φ/n + 2kπ/n. |z − a| = r : cercle de centre a.",
lesson: ["Équations dans ℂ", "Toute équation du second degré a des solutions.", "Si \\(\\Delta = b^2 - 4ac < 0\\), on écrit \\(\\Delta = (i\\sqrt{-\\Delta})^2\\) : \\(z = \\frac{-b \\pm i\\sqrt{-\\Delta}}{2a}\\), deux solutions conjuguées (coefficients réels). Somme des solutions \\(-\\frac{b}{a}\\), produit \\(\\frac{c}{a}\\). L'équation \\(z^n = Re^{i\\varphi}\\) a \\(n\\) solutions de module \\(\\sqrt[n]{R}\\) et d'arguments \\(\\frac{\\varphi}{n} + \\frac{2k\\pi}{n}\\) : un polygone régulier. Lieux : \\(|z - a| = r\\) est le cercle de centre \\(a\\) et de rayon \\(r\\) ; \\(|z - a| = |z - b|\\) est la médiatrice de \\([ab]\\).",
["\\(z^2 - 4z + 13 = 0\\) : \\(\\Delta = -36 = (6i)^2\\), \\(z = 2 \\pm 3i\\)", "\\(z^3 = 8i\\) : \\(-2i\\), \\(\\sqrt{3} + i\\), \\(-\\sqrt{3} + i\\)"], "Avec des coefficients complexes, l'autre solution n'est pas forcément le conjugué : utilise la somme des solutions."],
comps: ["Équation z² = −c ; discriminant ; trinôme à coefficients réels", "Trinôme avec a ≠ 1 ; coefficients à partir d'une solution ; lieux (cercle, médiatrice)", "Racines n-ièmes ; racines cubiques ; équation à coefficients complexes"] },
{ id: "suitegeom", niv: "R", theme: "fa", label: "Suites arithmétiques et géométriques", ex: "u_n = u_1 \\cdot q^{n - 1}", CH: [15], codesMATU: "4\\.AN\\.10[abc]",
hint: "Arithmétique : \\(u_n = u_1 + (n − 1)r\\), \\(S = n(u_1 + u_n) ÷ 2\\). Géométrique : \\(u_n = u_1·q^{n−1}\\), S = u₁·(qⁿ − 1) ÷ (q − 1). Seuil : on isole l'exposant avec ln.",
lesson: ["Suites arithmétiques et géométriques", "Ajouter toujours la même chose, ou multiplier.", "Suite arithmétique de raison \\(r\\) : \\(u_{n + 1} = u_n + r\\), \\(u_n = u_1 + (n - 1)r\\), somme des \\(n\\) premiers termes \\(S_n = \\frac{n(u_1 + u_n)}{2}\\). Suite géométrique de raison \\(q\\) : \\(u_{n + 1} = q \\cdot u_n\\), \\(u_n = u_1q^{n - 1}\\), \\(S_n = u_1\\frac{q^n - 1}{q - 1}\\) (\\(q \\neq 1\\)). Pour trouver un rang, on isole \\(q^{n - 1}\\), puis on applique \\(\\ln\\). Une suite \\(u_{n + 1} = au_n + b\\) devient géométrique en retirant son point fixe \\(\\ell = \\frac{b}{1 - a}\\).",
["\\(1 + 3 + 5 + \\ldots + 99\\) : 50 termes, \\(S = \\frac{50 \\cdot 100}{2} = 2\\text{'}500\\)", "\\(3 + 6 + 12 + \\ldots\\) (8 termes) : \\(3 \\cdot \\frac{2^8 - 1}{1} = 765\\)"], "De \\(u_1\\) à \\(u_n\\), il y a \\(n - 1\\) pas (pas \\(n\\))."],
comps: ["Terme général d'une suite arithmétique ou géométrique ; trouver la raison", "Sommes de termes ; rang de dépassement d'un seuil", "Nombre de termes pour une somme ; épargne à versements réguliers ; suites u(n+1) = a·u(n) + b"] },
{ id: "serie", niv: "R", theme: "fa", label: "Séries : géométriques, convergence, Taylor", ex: "\\sum_{n = 0}^{+\\infty} q^n = \\frac{1}{1 - q}", CH: [15], codesMATU: "4\\.AN\\.10d|4\\.AN\\.11[abc]",
hint: "Si |q| < 1 : u₀ + u₀q + u₀q² + … = u₀ ÷ (1 − q). D'Alembert : si a(n+1)/a(n) tend vers L < 1, la série converge. Mac-Laurin : eᵘ = Σ uᵏ/k!, 1/(1 − u) = Σ uᵏ.",
lesson: ["Séries", "Additionner une infinité de termes.", "Une série est la limite des sommes partielles \\(S_n\\). Série géométrique de raison \\(q\\) : elle converge si \\(|q| < 1\\), vers \\(\\frac{u_0}{1 - q}\\) ; sinon elle diverge. Critère de d'Alembert (termes positifs) : si \\(\\frac{a_{n + 1}}{a_n} \\to L\\), la série converge si \\(L < 1\\) et diverge si \\(L > 1\\). Série télescopique : les termes se simplifient deux à deux. Développements de Mac-Laurin : \\(e^u = \\sum \\frac{u^k}{k!}\\), \\(\\frac{1}{1 - u} = \\sum u^k\\) (\\(|u| < 1\\)), \\(\\ln(1 + u) = u - \\frac{u^2}{2} + \\frac{u^3}{3} - \\ldots\\)",
["\\(0{,}\\overline{36} = \\frac{36}{100} \\cdot \\frac{1}{1 - \\frac{1}{100}} = \\frac{36}{99} = \\frac{4}{11}\\)", "\\(\\sum_{n = 1}^{N} \\frac{1}{n(n + 1)} = 1 - \\frac{1}{N + 1}\\)"], "La formule \\(\\frac{u_0}{1 - q}\\) n'a de sens que si \\(|q| < 1\\) ; et \\(u_0\\) est le premier terme de la série."],
comps: ["Somme d'une série géométrique ; nombre périodique ; balle qui rebondit", "Paramètre pour une somme donnée ; critère de d'Alembert ; rang pour une précision", "Aires limites (carrés, flocon de Koch) ; séries télescopiques ; coefficients de Mac-Laurin"] },
];


for (const n of NEW) {
if (!NOTIONS.some((x) => x.id === n.id)) NOTIONS.push(Object.assign({ id: n.id, theme: n.theme, label: n.label, ex: n.ex, CH: n.CH, MP: null, FR: null }, n.niv ? { niv: n.niv } : {}));
if (!n.lv) continue;
GEN[n.id] = (d) => pickForm(n.lv[Math.min(Math.max(d, 1), 3)]);
HINTS_EXTRA[n.id] = n.hint;
LESSONS_EXTRA[n.id] = n.lesson;
if (typeof COMPS !== "undefined") COMPS[n.id] = n.comps;
if (typeof PROB_EXTRA !== "undefined") PROB_EXTRA[n.id] = PROBS[n.id];
}

if (typeof LESSON_FIGS !== "undefined") {
const fq = (x) => 0.5 * x * x + 1;
LESSON_FIGS.integrale = () => PL([{ f: fq }], [], { xr: [-1, 4], yr: [-1, 6], polys: [shade(fq, z0, 0.5, 2.5)], label: "aire sous la courbe entre a et b" });
LESSON_FIGS.aireint = () => PL([{ f: (x) => x * x }, { f: (x) => 2 * x, cls: "f-line" }], [], { xr: [-1, 3], yr: [-1, 5], polys: [shade((x) => 2 * x, (x) => x * x, 0, 2)], label: "aire entre y = 2x et y = x²" });
}
Object.assign(S, { pk, nz, r6, den, c1v, fT, fS, par, sg, tp, mT, mS, lin, dT, dS, kx, cT, piT, RND, rd, QN, QR, QPi, QX, GX, GPi, TX, TR, P, QP2, GP2, TP2, PAIR2, chk, NEW });
})(CH4C);

