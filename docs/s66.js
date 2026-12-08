
const EVACOM = (function () {
const r6 = (v) => Math.round(v * 1e6) / 1e6;
const N = (v) => { const s = r6(v) < 0 ? "-" : ""; let [i, f] = String(Math.abs(r6(v))).split("."); if (i.length >= 4) i = i.replace(/\B(?=(\d{3})+(?!\d))/g, "\\text{'}"); return s + i + (f ? "{,}" + f : ""); };
const A = (v, k) => N(+(+v).toFixed(k));
const un = (s) => "\\ \\text{" + s.replace(/\^([23])/, "}^$1\\text{") + "}";
const Q = (v, s) => M(N(v) + un(s).replace(/\\text\{\}$/, ""));
const pk = (a) => a[Math.floor(R.rand() * a.length)];
const mix = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R.rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const who = () => pk(["Léa", "Noé", "Lina", "Sam", "Yanis", "Inès", "Maël", "Zoé"]);

const qr = (n, d = 1) => { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d) || 1; return [n / g, d / g]; };
const qa = (a, b) => qr(a[0] * b[1] + b[0] * a[1], a[1] * b[1]), qs = (a, b) => qa(a, [-b[0], b[1]]);
const qm = (a, b) => qr(a[0] * b[0], a[1] * b[1]), qd = (a, b) => qr(a[0] * b[1], a[1] * b[0]);
const qt = (a) => frac(a[0], a[1]);
const qp = (a) => (a[0] < 0 ? "\\left(" + qt(a) + "\\right)" : qt(a));
const rf = (neg) => { for (;;) { const d = pk([2, 3, 4, 5, 6, 8, 9, 10]), n = R.int(1, 2 * d - 1); if (gcd(n, d) === 1) return qr(neg && R.rand() < 0.4 ? -n : n, d); } };
const nice = (x) => x[1] <= 24 && Math.abs(x[0]) <= 60 && !(x[1] === 1 && Math.abs(x[0]) <= 1);

const pm = (a, b) => { const r = Array(a.length + b.length - 1).fill(0); a.forEach((x, i) => b.forEach((y, j) => (r[i + j] += x * y))); return r; };
const pa = (a, b, s = 1) => { const r = []; for (let i = 0; i < Math.max(a.length, b.length); i++) r.push((a[i] || 0) + s * (b[i] || 0)); return r; };
const P = (a, v = "x") => poly(a.slice().reverse(), v);
const L = (a, b, v = "x") => P([b, a], v);
const S = (vals) => "S = \\{" + vals.map((x) => (Array.isArray(x) ? qt(x) : N(x))).join(" ; ") + "\\}";
const opts = (list) => "<div class=\"evc-opts\">" + list.map((o) => "<span class=\"evc-opt\">☐ " + o + "</span>").join("") + "</div>";
const sg = (n) => (n < 0 ? "- " + -n : "+ " + n);
const make = (f) => { for (let t = 0; t < 300; t++) { const x = f(); if (x) return x; } return null; };

const rr = (v) => Math.round(v * 1e9) / 1e9;
const fq = (v) => { const s = v < 0 ? "-" : ""; v = Math.abs(rr(v)); if (Math.abs(v - Math.round(v)) < 1e-9) return s + Math.round(v); for (let q = 2; q <= 400; q++) if (Math.abs(v * q - Math.round(v * q)) < 1e-6) return s + "\\frac{" + Math.round(v * q) + "}{" + q + "}"; return s + N(v); };
const mo = (c, x = 0, y = 0) => ({ c, x, y });
const mpN = (T) => { const m = new Map(); T.forEach((t) => { const k = t.x + "," + t.y; m.set(k, (m.get(k) || 0) + t.c); }); return [...m].map(([k, c]) => ({ c: rr(c), x: +k.split(",")[0], y: +k.split(",")[1] })).filter((t) => Math.abs(t.c) > 1e-9).sort((a, b) => b.x + b.y - (a.x + a.y) || b.x - a.x); };
const mpM = (U, V) => U.flatMap((a) => V.map((b) => mo(a.c * b.c, a.x + b.x, a.y + b.y)));
const mpT = (T, vx = "x", vy = "y", raw) => { const L0 = raw ? T : mpN(T); if (!L0.length) return "0"; return L0.map((t, i) => { const ab = Math.abs(t.c), vs = (t.x ? vx + (t.x > 1 ? "^" + t.x : "") : "") + (t.y ? vy + (t.y > 1 ? "^" + t.y : "") : ""), co = vs && Math.abs(ab - 1) < 1e-9 ? "" : fq(ab); return (i ? (t.c < 0 ? " - " : " + ") : t.c < 0 ? "-" : "") + co + vs; }).join(""); };

const sciT = (v, k = 2) => { let e = Math.floor(Math.log10(Math.abs(v)) + 1e-9), m = +(v / 10 ** e).toFixed(k); if (Math.abs(m) >= 10) { m = +(m / 10).toFixed(k); e++; } return N(m) + " \\cdot 10^{" + e + "}"; };

const sciI = (m, e) => { let s = String(m); while (s.length > 1 && s.endsWith("0")) { s = s.slice(0, -1); e++; } return s[0] + (s.length > 1 ? "{,}" + s.slice(1) : "") + " \\cdot 10^{" + (e + s.length - 1) + "}"; };

const decS = (u, m) => { const s = String(u), z = "0".repeat(m - s.length) + s, g = z.replace(/(\d{3})(?=\d)/g, "$1\\,"); return "0{,}" + g; };


const VX = (k, pr) => "d'abord la valeur exacte (avec " + (k === "pi" ? M("\\pi") : k === "rac" ? "une racine" : M("\\pi") + " et une racine") + "), puis la valeur approchée " + pr;
const piq = (q) => (q[1] === 1 ? (q[0] === 1 ? "" : q[0]) : qt(q)) + "\\pi";
const rad = (n) => { let a = 1; for (let k = 2; k * k <= n; k++) while (n % (k * k) === 0) { n /= k * k; a *= k; } return n === 1 ? String(a) : (a > 1 ? a : "") + "\\sqrt{" + n + "}"; };
const hm = (min) => { const h = Math.floor(min / 60 + 1e-9), mn = Math.round(min - 60 * h); return ((h ? h + " h " : "") + (mn ? String(mn).padStart(h ? 2 : 1, "0") + " min" : h ? "" : "0 min")).trim(); };



const FR = {
a: () => { const p1 = rf(), p2 = rf(true), p3 = rf(), pr = qm(p2, p3), r = qs(p1, pr); if (!nice(r) || pr[1] > 30 || p2[1] * p3[1] === pr[1]) return null;
return { e: qt(p1) + " - " + qp(p2) + " \\cdot " + qt(p3), s: qt(p1) + " - " + qp(pr) + " = " + qt(r), w: "la multiplication d'abord" }; },
b: () => { const p1 = rf(), p2 = rf(true), p3 = rf(), sm = qa(p1, p2), r = qd(sm, p3); if (!nice(r) || sm[0] === 0) return null;
return { e: "\\left(" + qt(p1) + " + " + qp(p2) + "\\right) : " + qt(p3), s: qt(sm) + " \\cdot " + qt(qr(p3[1], p3[0])) + " = " + qt(r), w: "la parenthèse d'abord ; diviser, c'est multiplier par l'inverse" }; },
d: () => { const a = R.int(2, 6), b = R.int(2, 4), c = R.int(2, 3), r = -a * a + a * a + b * c ** 3; return { e: "-" + a + "^2 + (-" + a + ")^2 - " + b + " \\cdot (-" + c + ")^3", s: "-" + a * a + " + " + a * a + " - " + b + " \\cdot (-" + c ** 3 + ") = " + r, w: M("-" + a + "^2 = -" + a * a) + " mais " + M("(-" + a + ")^2 = " + a * a) }; },
e: () => { const p1 = rf(), p2 = rf(), p3 = rf(true), dv = qd(p1, [-p2[0], p2[1]]), r = qa(dv, p3); if (!nice(r)) return null;
return { e: qt(p1) + " : \\left(-" + qt(p2) + "\\right) + " + qp(p3), s: qt(p1) + " \\cdot \\left(-" + qt(qr(p2[1], p2[0])) + "\\right) + " + qp(p3) + " = " + qt(dv) + " + " + qp(p3) + " = " + qt(r), w: "la division d'abord" }; },
f: () => { const p1 = rf(), p2 = rf(), d0 = qs([1, 1], p1), sq = qm(d0, d0), r = qd(sq, p2); if (!nice(r) || d0[0] === 0) return null;
return { e: "\\left(1 - " + qt(p1) + "\\right)^2 : " + qt(p2), s: qp(d0) + "^2 : " + qt(p2) + " = " + qt(sq) + " \\cdot " + qt(qr(p2[1], p2[0])) + " = " + qt(r), w: "la parenthèse, puis le carré" }; },

r1: () => { const p = pk([2, 3, 5, 6, 7]), s = R.int(2, 4), f = rf(), r = qs([p * s, 1], f); if (!nice(r)) return null;
return { e: "\\sqrt{" + p + "} \\cdot \\sqrt{" + p * s * s + "} - " + qt(f), s: "\\sqrt{" + p * p * s * s + "} - " + qt(f) + " = " + p * s + " - " + qt(f) + " = " + qt(r), w: M("\\sqrt{a} \\cdot \\sqrt{b} = \\sqrt{ab}") + ", puis même dénominateur" }; },
r2: () => { const c = pk([2, 3, 5, 6, 7]), a = R.int(1, 6), b = R.int(2, 6), f = rf(), mn = R.rand() < 0.5; if (a === b || gcd(a, b) > 1) return null; const r = mn ? qs([a, b], f) : qa([a, b], f); if (!nice(r) || !r[0]) return null; const o = mn ? " - " : " + ";
return { e: "\\frac{\\sqrt{" + c * a * a + "}}{\\sqrt{" + c * b * b + "}}" + o + qt(f), s: "\\sqrt{\\frac{" + c * a * a + "}{" + c * b * b + "}}" + o + qt(f) + " = \\sqrt{\\frac{" + a * a + "}{" + b * b + "}}" + o + qt(f) + " = " + qt([a, b]) + o + qt(f) + " = " + qt(r), w: "on simplifie par " + c + " sous la racine" }; },
r3: () => { const c = pk([2, 3, 4]), a = R.int(1, 4), b = R.int(2, 4), d = R.int(1, 9); if (a === b || gcd(a, b) > 1) return null; const dd = qr(d, 10), r = qa(dd, [a, b]); if (!nice(r)) return null;
return { e: N(d / 10) + " + \\sqrt[3]{\\frac{" + c * a ** 3 + "}{" + c * b ** 3 + "}}", s: qt(dd) + " + \\sqrt[3]{\\frac{" + a ** 3 + "}{" + b ** 3 + "}} = " + qt(dd) + " + " + qt([a, b]) + " = " + qt(r), w: "on simplifie par " + c + " sous la racine cubique" }; },
r4: () => { const a = R.int(2, 6), b = pk([2, 3, 5, 6, 7]), c = R.int(2, 9), r = a * a * b - c * c; if (!r) return null;
return { e: "(" + a + "\\sqrt{" + b + "} + " + c + ")(" + a + "\\sqrt{" + b + "} - " + c + ")", s: "(" + a + "\\sqrt{" + b + "})^2 - " + c + "^2 = " + a * a + " \\cdot " + b + " - " + c * c + " = " + r, w: "identité " + M("(A + B)(A - B) = A^2 - B^2") }; },
r5: () => { const d = R.int(1, 8), k = R.int(2, 4), r = qs(qr(d, 9), [k, 1]);
return { e: "0{,}\\overline{" + d + "} - \\sqrt[3]{" + k ** 3 + "}", ce: "\\frac{" + d + "}{9} - \\sqrt[3]{" + k ** 3 + "}", s: qt(qr(d, 9)) + " - " + k + " = " + qt(r), w: M("0{,}\\overline{" + d + "} = \\frac{" + d + "}{9}") }; },
r6: () => { const t = pk([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 6, 10], [12, 9, 15], [8, 15, 17]]), m = pk([1, 2]), a = t[0] * m, b = t[1] * m, c = t[2] * m, r = qr(c, a + b), f0 = "\\frac{" + c + "}{" + (a + b) + "}";
return { e: "\\frac{\\sqrt{" + a * a + " + " + b * b + "}}{\\sqrt{" + a * a + "} + \\sqrt{" + b * b + "}}", s: "\\frac{\\sqrt{" + c * c + "}}{" + a + " + " + b + "} = " + f0 + (qt(r) === f0 ? "" : " = " + qt(r)), w: "la racine d'une somme n'est pas la somme des racines" }; },
r7: () => { const f = rf(true), n = R.int(4, 15), mn = R.rand() < 0.5, sq = qm(f, f), r = qa(sq, [mn ? -n : n, 1]); if (!nice(r)) return null;
return { e: "\\left(" + qt(f) + "\\right)^2 " + (mn ? "-" : "+") + " \\sqrt{" + n * n + "}", s: qt(sq) + (mn ? " - " : " + ") + n + " = " + qt(r), w: f[0] < 0 ? "le carré d'un nombre négatif est positif" : "on élève au carré le numérateur et le dénominateur" }; },
};
const calcQ = (keys) => () => { const xs = keys.map((k) => make(FR[k])); return { id: "fracops", also: ["racprop", "fracmul"], d: 2, titre: "Calculs",
q: "Calcule et donne la réponse sous la forme d'une fraction irréductible ou d'un nombre entier.", parts: xs.map((x) => M(x.e)), sol: xs.map((x) => M(x.e + " = " + x.s) + " (" + x.w + ")."), chk: xs.map((x) => ["eq", x.ce || x.e, x.s.split(" = ").pop()]) }; };


const DV = [
() => { const a = R.int(2, 4), b = R.int(1, 7), c = R.int(2, 4), d = R.int(1, 6), t1 = pm([-b, a], [-b, a]), t2 = pm([0, c], [-d, 1]); return { e: "(" + L(a, -b) + ")^2 - " + c + "x(" + L(1, -d) + ")", t: [t1, t2], r: pa(t1, t2, -1) }; },
() => { const a = R.int(1, 8), b = R.int(1, 8), c = R.int(2, 6), t1 = pm([a, 1], [-b, 1]), t2 = pm([-c, 1], [c, 1]); return { e: "(" + L(1, a) + ")(" + L(1, -b) + ") - (" + L(1, -c) + ")(" + L(1, c) + ")", t: [t1, t2], r: pa(t1, t2, -1) }; },
() => { const a = R.int(2, 4), b = R.int(1, 5), c = R.int(1, 3), d = R.int(1, 6), e = R.int(1, 5), t1 = pm([b, a], [-d, c]), t2 = pm([-e, 1], [-e, 1]); return { e: "(" + L(a, b) + ")(" + L(c, -d) + ") - (" + L(1, -e) + ")^2", t: [t1, t2], r: pa(t1, t2, -1) }; },
() => { const k = R.int(2, 3), a = R.int(1, 5), b = R.int(2, 7), t1b = pm(pm([k], [a, 1]), [a, 1]), t2 = pm([-b, 1], [b, 1]); return { e: k + "(" + L(1, a) + ")^2 - (" + L(1, -b) + ")(" + L(1, b) + ")", t: [t1b, t2], r: pa(t1b, t2, -1) }; },
];
const DV2 = {
d1: () => { const a = R.int(2, 5), b = R.nz(-6, 6), c = R.nz(-6, 6), d = R.int(2, 7); if (a * c + b * d === 0 || (b > 0 && c > 0)) return null; const F1 = [mo(a, 1), mo(b, 0, 1)], F2 = [mo(c, 0, 1), mo(d, 1)];
return { e: "(" + mpT(F1, "x", "y", 1) + ")(" + mpT(F2, "x", "y", 1) + ")", raw: mpT(mpM(F1, F2), "x", "y", 1), res: mpT(mpM(F1, F2)), w: "double distributivité, puis on réduit les termes en " + M("xy") }; },
d2: () => { const a = R.int(2, 9), b = R.int(2, 9), F1 = [mo(1, 2), mo(-a)], F2 = [mo(b, 0, 1), mo(1, 1)];
return { e: "(" + mpT(F1, "x", "y", 1) + ")(" + mpT(F2, "x", "y", 1) + ")", raw: mpT(mpM(F1, F2), "x", "y", 1), res: mpT(mpM(F1, F2)), w: "aucun terme semblable : il n'y a rien à réduire" }; },
d3: () => { const dn = pk([2, 3, 4, 5]), nn = R.int(1, 2 * dn - 1), q = R.int(1, 6); if (gcd(nn, dn) > 1) return null; const p = nn / dn, F = [mo(p, 1), mo(-q, 0, 1)];
return { e: "\\left(" + mpT(F, "x", "y", 1) + "\\right)^2", raw: "\\left(" + fq(p) + "x\\right)^2 - 2 \\cdot " + fq(p) + "x \\cdot " + (q === 1 ? "y" : q + "y") + " + " + (q === 1 ? "y^2" : "(" + q + "y)^2"), res: mpT(mpM(F, F)), w: "identité " + M("(a - b)^2 = a^2 - 2ab + b^2") }; },
d4: () => { const x = DV[R.int(0, 3)](); if (!x.r.some((c, i) => i > 0 && c)) return null; return { e: x.e, raw: P(x.t[0]) + " - \\left(" + P(x.t[1]) + "\\right)", res: P(x.r), w: "identités remarquables ; attention au signe devant la parenthèse" }; },
d5: () => { const k = R.int(2, 3) * R.sign(), c = R.int(2, 6), e = R.int(2, 6);
return { e: "\\left(" + k + "a^2\\right)^3 + " + c + "a^2 \\cdot " + e + "a^3", raw: par(k) + "^3 \\cdot a^6 + " + c * e + "a^5", res: mpT([mo(k ** 3, 6), mo(c * e, 5)], "a"), w: "puissance d'un produit ; on additionne les exposants" }; },
d6: () => { const fr = () => { const d = pk([2, 3, 4, 5, 6, 8, 10]), n = R.int(1, d - 1); return gcd(n, d) === 1 ? n / d : null; }, p1 = fr(), p2 = fr(), q1 = fr(), q2 = fr(); if ([p1, p2, q1, q2].includes(null) || Math.abs(p1 - p2) < 1e-9 || Math.abs(q1 - q2) < 1e-9) return null;
const den = (v) => { for (let q = 1; q <= 400; q++) if (Math.abs(v * q - Math.round(v * q)) < 1e-6) return q; return 999; }; if (den(p1 + p2) > 24 || den(q2 - q1) > 24) return null;
const T = [mo(p1, 1), mo(-q1, 0, 1), mo(p2, 1), mo(q2, 0, 1)]; if (mpN(T).length < 2) return null;
return { e: mpT(T, "x", "y", 1), raw: mpT(T, "x", "y", 1), res: mpT(T), w: "on regroupe les termes en " + M("x") + " et en " + M("y") + ", au même dénominateur" }; },
};
const devQ = (keys) => () => { const xs = keys.map((k) => make(DV2[k])); return { id: "idrem", also: ["distrib", "reduire"], d: 2, titre: "Développer et réduire", q: "Développe, puis réduis.", parts: xs.map((x) => M(x.e)),
sol: xs.map((x) => M(x.e + " = " + (x.raw !== x.e ? x.raw + " = " : "") + x.res) + " (" + x.w + ")."), chk: xs.flatMap((x) => [["eq", x.e, x.res], ["eq", x.raw, x.res]]) }; };


const FC = {
f0: () => { let a, b; do { a = R.int(1, 5); b = R.int(1, 7); } while (gcd(a, b) > 1 || a === b); const k = R.int(2, 6); return { e: P([0, -k * b, k * a]), f: k + "x(" + L(a, -b) + ")", w: "mise en évidence de " + M(k + "x") }; },
f1: () => { let a, b; do { a = R.int(1, 5); b = R.int(2, 9); } while (gcd(a, b) > 1); return { e: P([-b * b, 0, a * a]), f: "(" + L(a, -b) + ")(" + L(a, b) + ")", w: M("a^2 - b^2 = (a - b)(a + b)") }; },
f2: () => { let a, b; do { a = R.int(1, 4); b = R.int(1, 7); } while (gcd(a, b) > 1); const s = R.sign(); return { e: P([b * b, 2 * a * b * s, a * a]), f: "(" + L(a, s * b) + ")^2", w: "carré parfait " + M("a^2 " + (s > 0 ? "+" : "-") + " 2ab + b^2") }; },
f3: () => { let r1, r2; do { r1 = R.nz(-9, 9); r2 = R.nz(-9, 9); } while (r1 === r2 || r1 === -r2); return { e: P([r1 * r2, -(r1 + r2), 1]), f: "(" + L(1, -r1) + ")(" + L(1, -r2) + ")", w: "deux nombres de produit " + M(r1 * r2) + " et de somme " + M(-(r1 + r2)) }; },
f4: () => { const a = R.int(1, 6), b = R.int(1, 8), c = R.int(2, 8); if (b - c === 0 || b - c === -a) return null; return { e: "(" + L(1, -a) + ")(" + L(1, b) + ") - " + c + "(" + L(1, -a) + ")", f: "(" + L(1, -a) + ")(" + L(1, b - c) + ")", w: "mise en évidence de " + M("(" + L(1, -a) + ")") }; },
f5: () => { const k = R.int(2, 5), m = R.int(2, 6); return { e: P([0, -k * m * m, 0, k]), f: k + "x(" + L(1, -m) + ")(" + L(1, m) + ")", w: "mise en évidence de " + M(k + "x") + ", puis " + M("a^2 - b^2") }; },
f7: () => { const k = pk([2, 3, 5]), a = R.int(1, 4), b = R.int(1, 7), s = R.sign(); if (gcd(a, b) > 1) return null; return { e: P([k * b * b, 2 * k * a * b * s, k * a * a], "y"), f: k + "(" + L(a, s * b, "y") + ")^2", w: "mise en évidence de " + M(k) + ", puis carré parfait" }; },
f8: () => { const k = pk([2, 3, 5, 6, 7]), a = R.int(2, 5), b = R.int(1, 7); if (gcd(a, b) > 1) return null; return { e: P([-k * b * b, 0, k * a * a], "y"), f: k + "(" + L(a, -b, "y") + ")(" + L(a, b, "y") + ")", w: "mise en évidence de " + M(k) + ", puis " + M("a^2 - b^2") }; },
f9: () => { const p = R.int(1, 5), q = R.int(2, 5), s = R.sign(); if (gcd(p, q) > 1) return null; return { e: P([(p * p) / (q * q), (-2 * s * p) / q, 1]), f: "\\left(x " + (s > 0 ? "-" : "+") + " " + qt([p, q]) + "\\right)^2", w: "carré parfait : " + M(qt([p * p, q * q]) + " = \\left(" + qt([p, q]) + "\\right)^2") }; },
f10: () => { const a = R.int(2, 13), b = R.int(2, 12), c = R.int(2, 20); if (gcd(a, b) > 1 || a === b) return null; return { e: "\\frac{" + a * a + "}{" + b * b + "}y^2 - " + c * c, f: "\\left(" + qt([a, b]) + "y - " + c + "\\right)\\left(" + qt([a, b]) + "y + " + c + "\\right)", w: M("a^2 - b^2") + " avec " + M("a = " + qt([a, b]) + "y") }; },
f11: () => { const a = R.int(2, 4), b = R.int(1, 7); if (gcd(a, b) > 1) return null; return { e: P([b * b, 0, 2 * a * b, 0, a * a]), f: "(" + a + "x^2 + " + b + ")^2", w: "carré parfait avec " + M("a = " + a + "x^2") }; },
f12: () => { const k = pk([2, 3, 4, 5]), r1 = R.nz(-7, 7), r2 = R.nz(-7, 7); if (r1 === r2 || r1 === -r2) return null; return { e: P([k * r1 * r2, -k * (r1 + r2), k]), f: k + "(" + L(1, -r1) + ")(" + L(1, -r2) + ")", w: "mise en évidence de " + M(k) + ", puis deux nombres de somme " + M(r1 + r2) + " et de produit " + M(r1 * r2) }; },
};
const factQ = (keys) => () => { const xs = keys.map((k) => make(FC[k])); return { id: "factor", also: ["idrem"], d: 2, titre: "Factoriser au maximum", q: "Factorise au maximum.", parts: xs.map((x) => M(x.e)), sol: xs.map((x) => M(x.e + " = " + x.f) + " (" + x.w + ")."), chk: xs.map((x) => ["eq", x.e, x.f]) }; };


const RB = [2, 3, 5, 6, 7, 10, 11];
const racX = () => { const c = pk([2, 3, 5, 6, 7]), m = pk([3, 5, 7, 11]), k = R.int(2, 9), c2 = pk(RB.filter((v) => v !== c)), n = pk([6, 10, 14, 15, 21]), c3 = pk([2, 3, 5]), kc = R.int(2, 5), dc = pk([2, 3, 4, 5, 6]), cube = R.rand() < 0.5;
const third = cube ? ["\\sqrt[3]{" + kc ** 3 * dc + "}", kc + "\\sqrt[3]{" + dc + "}"] : ["\\sqrt{" + n + "} \\cdot \\sqrt{" + n + "} \\cdot \\sqrt{" + c3 + "}", n + "\\sqrt{" + c3 + "}"];
return { id: "racprop", also: ["rac"], d: 2, titre: "Extraire des racines", q: "Écris chaque nombre sous la forme " + M("a\\sqrt{b}") + " (ou " + M("a\\sqrt[3]{b}") + "), avec " + M("a") + " et " + M("b") + " entiers et " + M("b") + " le plus petit possible.",
parts: [M("\\sqrt{2^4 \\cdot " + c + " \\cdot " + m + "^2}"), M("\\sqrt{" + k * k * c2 + "}"), M(third[0])],
sol: [M("\\sqrt{2^4 \\cdot " + c + " \\cdot " + m + "^2} = 2^2 \\cdot " + m + " \\cdot \\sqrt{" + c + "} = " + 4 * m + "\\sqrt{" + c + "}") + ".", M("\\sqrt{" + k * k * c2 + "} = \\sqrt{" + k * k + " \\cdot " + c2 + "} = " + k + "\\sqrt{" + c2 + "}") + ".",
cube ? M("\\sqrt[3]{" + kc ** 3 * dc + "} = \\sqrt[3]{" + kc ** 3 + " \\cdot " + dc + "} = " + third[1]) + "." : M("\\sqrt{" + n + "} \\cdot \\sqrt{" + n + "} = " + n) + ", donc le produit vaut " + M(third[1]) + "."],
chk: [["eq", "\\sqrt{2^4 \\cdot " + c + " \\cdot " + m + "^2}", 4 * m + "\\sqrt{" + c + "}"], ["eq", "\\sqrt{" + k * k * c2 + "}", k + "\\sqrt{" + c2 + "}"], ["eq", third[0], third[1]]] }; };
const racComp = () => { const c = pk([2, 3, 5, 6, 7, 10]), k = R.int(2, 7), kc = R.int(2, 4), dc = pk([2, 3, 4, 5, 6, 7]); let n; do n = R.int(2, 99); while (Number.isInteger(Math.sqrt(n))); let m; do m = R.int(10, 300); while (Math.round(Math.cbrt(m)) ** 3 === m);
const lo = Math.floor(Math.sqrt(n) * 10) / 10, hi = r6(lo + 0.1), c0 = Math.floor(Math.cbrt(m) + 1e-9);
return { id: "racenc", also: ["racprop", "rac"], d: 2, titre: "Compléter et encadrer", q: "Sans calculatrice.",
parts: ["Complète par un nombre entier : " + M("\\sqrt{" + k * k * c + "} = \\ldots \\cdot \\sqrt{" + c + "}"), "Complète par un nombre entier : " + M(kc + "\\sqrt[3]{\\ldots} = \\sqrt[3]{" + kc ** 3 * dc + "}"), "Encadre " + M("\\sqrt{" + n + "}") + " entre deux nombres décimaux au dixième près. Justifie.", "Encadre " + M("\\sqrt[3]{" + m + "}") + " entre deux nombres entiers consécutifs. Justifie."],
sol: [M("\\sqrt{" + k * k * c + "} = \\sqrt{" + k * k + "} \\cdot \\sqrt{" + c + "} = " + k + "\\sqrt{" + c + "}") + " : il faut " + M(k) + ".", M(kc + "\\sqrt[3]{" + dc + "} = \\sqrt[3]{" + kc ** 3 + " \\cdot " + dc + "} = \\sqrt[3]{" + kc ** 3 * dc + "}") + " : il faut " + M(dc) + ".",
M(N(lo) + "^2 = " + N(r6(lo * lo)) + " < " + n + " < " + N(r6(hi * hi)) + " = " + N(hi) + "^2") + ", donc " + M(N(lo) + " < \\sqrt{" + n + "} < " + N(hi)) + ".", M(c0 + "^3 = " + c0 ** 3 + " < " + m + " < " + (c0 + 1) ** 3 + " = " + (c0 + 1) + "^3") + ", donc " + M(c0 + " < \\sqrt[3]{" + m + "} < " + (c0 + 1)) + "."],
chk: [["eq", "\\sqrt{" + k * k * c + "}", k + "\\sqrt{" + c + "}"], ["eq", kc + "\\sqrt[3]{" + dc + "}", "\\sqrt[3]{" + kc ** 3 * dc + "}"], ["lt", N(r6(lo * lo)), n], ["lt", n, N(r6(hi * hi))], ["lt", c0 ** 3, m], ["lt", m, (c0 + 1) ** 3]] }; };
const intrusQ = () => { const T = pk([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17]]), v = T[2], s = R.int(10, v * v - 10), kk = R.int(2, 5);
const eq1 = mix([["\\sqrt{" + v * v + "}", v], ["\\left(\\sqrt{" + v + "}\\right)^2", v], ["\\sqrt[3]{" + N(v ** 3) + "}", v], ["\\sqrt{" + (v * v - s) + " + " + s + "}", "\\sqrt{" + v * v + "} = " + v], ["\\frac{\\sqrt{" + v * v * kk * kk + "}}{" + kk + "}", "\\frac{" + v * kk + "}{" + kk + "} = " + v]]).slice(0, 3), in1 = ["\\sqrt{" + T[0] ** 2 + "} + \\sqrt{" + T[1] ** 2 + "}", T[0] + " + " + T[1] + " = " + (T[0] + T[1])];
let p; do p = R.int(4, 14); while (p % 3 === 0); const per = N(Math.floor(p / 3)) + "{,}\\overline{" + (p % 3) * 3 + "}";
const eq2 = [[per, "\\frac{" + p + "}{3}", "\\frac{" + p + "}{3}"]].concat(mix([["\\frac{\\sqrt{" + p * p + "}}{3}", "\\frac{" + p + "}{3}"], ["\\sqrt{\\frac{" + p * p + "}{9}}", "\\frac{" + p + "}{3}"], ["\\frac{" + 2 * p + "}{6}", "\\frac{" + p + "}{3}"], ["\\frac{\\sqrt{" + 2 * p * p + "}}{\\sqrt{18}}", "\\sqrt{\\frac{" + 2 * p * p + "}{18}} = \\sqrt{\\frac{" + p * p + "}{9}} = \\frac{" + p + "}{3}"]]).slice(0, 2));
const in2 = pk([["\\frac{" + (p + 2) + "}{5}", "\\frac{" + (p + 2) + "}{5} \\neq \\frac{" + p + "}{3}"], ["\\sqrt{\\frac{" + p + "}{3}}", "\\sqrt{\\frac{" + p + "}{3}} \\neq \\frac{" + p + "}{3}"], ["\\frac{\\sqrt{" + p + "}}{3}", "\\frac{\\sqrt{" + p + "}}{3} \\neq \\frac{" + p + "}{3}"]]);
const s1 = mix(eq1.concat([in1])), s2 = mix(eq2.concat([in2])), sh = (x) => M(x[0] + " = " + x[1]);
return { id: "rac", also: ["racprop", "fracconv"], d: 2, titre: "Trouver l'intrus", q: "Dans chaque série, un nombre n'est pas égal aux trois autres. Coche cet intrus et justifie par le calcul.",
parts: [opts(s1.map((x) => M(x[0]))), opts(s2.map((x) => M(x[0])))],
sol: [eq1.map(sh).join(" ; ") + " ; intrus : <b>" + M(in1[0]) + "</b>, car " + M(in1[1] + " \\neq " + v) + " (la racine d'une somme n'est pas la somme des racines).", eq2.map((x) => M(x[0] + " = " + x[1])).join(" ; ") + " ; intrus : <b>" + M(in2[0]) + "</b> (" + M(in2[1]) + ")."],
chk: eq1.map((x) => ["eq", x[0], v]).concat([["ne", in1[0], v]], eq2.slice(1).map((x) => ["eq", x[0], p / 3]), [["ne", in2[0], p / 3]]) }; };
const sciQ = () => { for (;;) { const u = pk([15, 25, 35, 45, 12, 75]), w = pk([2, 4, 6, 8]), m = R.int(5, 8), n = R.int(5, 8), a = pk([12, 30, 25, 16, 18, 24]), b = pk([3, 4, 5, 6]), c = pk([2, 4, 5, 6, 8, 9]), p = R.int(3, 12), q = R.int(2, 6), k = R.int(2, 9); if ((a * b) % c) continue; const ab = (a * b) / c;
const e1 = decS(u, m) + " \\cdot " + N(w * 10 ** n), e2 = "\\frac{" + a + " \\cdot 10^{" + p + "} \\cdot " + b + " \\cdot 10^{-" + q + "}}{" + c + " \\cdot 10^{" + k + "}}", r1 = sciI(u * w, n - m), r2 = sciI(ab, p - q - k);
return { id: "sci", also: ["puiss"], d: 2, titre: "Notation scientifique", q: "Calcule et donne le résultat en notation scientifique.", parts: [M(e1), M(e2)],
sol: [M(e1 + " = " + u + " \\cdot 10^{-" + m + "} \\cdot " + w + " \\cdot 10^{" + n + "} = " + u * w + " \\cdot 10^{" + (n - m) + "} = " + r1) + ".", M(e2 + " = \\frac{" + a + " \\cdot " + b + "}{" + c + "} \\cdot 10^{" + p + " - " + q + " - " + k + "} = " + ab + " \\cdot 10^{" + (p - q - k) + "} = " + r2) + "."],
chk: [["eq", e1, r1], ["eq", e2, r2]] }; } };
const racC = () => { for (let t = 0; t < 400; t++) {
const k = R.int(2, 4), dv = k + R.int(1, 9) / 10, nS = R.int(k * k + 1, (k + 1) ** 2 - 1), nC = R.int(k ** 3 + 1, (k + 1) ** 3 - 1), qd0 = pk([3, 6, 7, 8, 9]), pn = R.int(k * qd0 + 1, (k + 1) * qd0 - 1);
if (gcd(pn, qd0) !== 1) continue;
const items = [{ t: N(dv), v: dv }, { t: "\\sqrt{" + nS + "}", v: Math.sqrt(nS), j: "s", n: nS }, { t: "\\frac{" + pn + "}{" + qd0 + "}", v: pn / qd0 }, { t: "\\sqrt[3]{" + nC + "}", v: Math.cbrt(nC), j: "c", n: nC }];
const vs = items.map((x) => x.v).sort((a, b) => a - b); if (vs.some((v, i) => i && v - vs[i - 1] < 0.04)) continue;
const just = (x) => { if (!x.j) return x.t === N(x.v) ? M(x.t) + " est déjà un nombre décimal" : M(x.t + " \\approx " + A(x.v, 2));  const lo = Math.floor(x.v * 10) / 10, e = x.j === "s" ? 2 : 3;
return M(N(lo) + "^" + e + " = " + N(r6(lo ** e)) + " < " + x.n + " < " + N(r6((lo + 0.1) ** e)) + " = " + N(r6(lo + 0.1)) + "^" + e) + " : " + M(x.t) + " est entre " + M(N(lo)) + " et " + M(N(r6(lo + 0.1)));
};
const ord = items.slice().sort((a, b) => a.v - b.v);
return { id: "rac", also: ["racprop", "fracconv"], d: 3, titre: "Comparer des nombres",
q: "Range ces nombres dans l'ordre croissant, sans calculatrice. Justifie.", parts: [M(mix(items).map((x) => x.t).join(" \\; ; \\; "))],
sol: [items.map(just).join(" ; ") + ".<br>" + M(ord.map((x) => x.t).join(" < "))] }; } return null; };


const verifQ = () => { for (;;) { const t = pk([-3, -2, -1, 2, 3]), p = R.nz(-5, 5), base = t * (t + p); if (!base) continue; const ds = []; for (let q = -6; q <= 6; q++) if (Math.abs(q) > 1 && base % q === 0) ds.push(q); if (!ds.length) continue;
const q = pk(ds), yes = R.rand() < 0.5; let s = base / q - t; if (!yes) s += R.nz(-2, 2); if (!s) continue; const lhs = t ** 3 + p * t * t, rhs = q * t * (t + s); if (!yes && lhs === rhs) continue;
const a = R.int(2, 6), b = R.int(1, 9), eqL = P([0, 0, p, 1]), eqR = q + "x(" + L(1, s) + ")";
return { id: "eqverif", also: ["valnum", "idrem"], d: 2, titre: "Vérifier et compléter", q: "",
parts: ["Est-ce que " + M(par(t)) + " est une solution de l'équation " + M(eqL + " = " + eqR) + " ? Justifie (une réponse sans justification ne vaut rien).", "Complète pour que l'égalité soit vraie pour tout nombre " + M("x") + " : " + M(a * a + "x^2 + " + 2 * a * b + "x + \\ldots = (\\ldots x + \\ldots)^2")],
sol: ["Membre de gauche : " + M(par(t) + "^3 " + sg(p) + " \\cdot " + par(t) + "^2 = " + t ** 3 + " " + sg(p * t * t) + " = " + lhs) + " ; membre de droite : " + M(q + " \\cdot " + par(t) + " \\cdot (" + par(t) + " " + sg(s) + ") = " + q + " \\cdot " + par(t) + " \\cdot " + par(t + s) + " = " + rhs) + ". " + (lhs === rhs ? "<b>Oui</b>, les deux membres sont égaux : " + M(t) + " est solution." : "<b>Non</b> : " + M(lhs + " \\neq " + rhs) + ", donc " + M(t) + " n'est pas solution."),
M(a * a + "x^2 + " + 2 * a * b + "x + " + b * b + " = (" + a + "x + " + b + ")^2") + " : le double produit " + M("2 \\cdot " + a + "x \\cdot " + b + " = " + 2 * a * b + "x") + " donne " + M(b) + "."],
chk: [[lhs === rhs ? "eq" : "ne", eqL, eqR, { x: t }], ["eq", a * a + "x^2 + " + 2 * a * b + "x + " + b * b, "(" + a + "x + " + b + ")^2"]] }; } };
const identQ = () => { const a = R.int(2, 7), b = R.int(2, 9), c = pk([0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.1, 1.2, 1.3, 1.5]), k = R.int(2, 9), a3 = R.int(2, 6), b3 = R.int(1, 9);
return { id: "idrem", also: ["factor"], d: 2, titre: "Compléter des identités", q: "Complète pour que chaque égalité soit vraie pour tous les nombres " + M("x") + " et " + M("y") + ".",
parts: [M("(" + a + "x - \\ldots)^2 = \\ldots - " + 2 * a * b + "xy + \\ldots"), M("(\\ldots - " + N(c) + ")(\\ldots + " + N(c) + ") = " + k * k + "x^2 - \\ldots"), M(a3 * a3 + "x^2 - \\ldots + " + b3 * b3 + " = (\\ldots - \\ldots)^2")],
sol: [M("(" + a + "x - " + b + "y)^2 = " + a * a + "x^2 - " + 2 * a * b + "xy + " + b * b + "y^2") + " (le double produit " + M("2 \\cdot " + a + "x \\cdot " + b + "y") + " donne " + M(b + "y") + ").", M("(" + k + "x - " + N(c) + ")(" + k + "x + " + N(c) + ") = " + k * k + "x^2 - " + N(r6(c * c))) + ".", M(a3 * a3 + "x^2 - " + 2 * a3 * b3 + "x + " + b3 * b3 + " = (" + a3 + "x - " + b3 + ")^2") + " (ou " + M("(" + b3 + " - " + a3 + "x)^2") + ")."],
chk: [["eq", "(" + a + "x - " + b + "y)^2", a * a + "x^2 - " + 2 * a * b + "xy + " + b * b + "y^2"], ["eq", "(" + k + "x - " + N(c) + ")(" + k + "x + " + N(c) + ")", k * k + "x^2 - " + N(r6(c * c))], ["eq", a3 * a3 + "x^2 - " + 2 * a3 * b3 + "x + " + b3 * b3, "(" + a3 + "x - " + b3 + ")^2"]] }; };
const FOR = [["V = \\frac{2}{3}\\pi r^2 h", "r", "r = \\sqrt{\\frac{3V}{2\\pi h}}", 1], ["A = \\frac{(B + b) \\cdot h}{2}", "b", "b = \\frac{2A}{h} - B"], ["E = \\frac{m v^2}{2}", "v", "v = \\sqrt{\\frac{2E}{m}}", 1], ["V = \\frac{4}{3}\\pi r^3", "r", "r = \\sqrt[3]{\\frac{3V}{4\\pi}}", 1], ["A = 2\\pi r^2 + 2\\pi r h", "h", "h = \\frac{A - 2\\pi r^2}{2\\pi r}"], ["V = \\frac{\\pi r^2 h}{3}", "r", "r = \\sqrt{\\frac{3V}{\\pi h}}", 1], ["P = 2L + 2l", "l", "l = \\frac{P - 2L}{2}"], ["V = \\frac{a^3}{6\\sqrt{2}}", "a", "a = \\sqrt[3]{6\\sqrt{2} \\cdot V}", 1], ["A = \\frac{D \\cdot d}{2}", "d", "d = \\frac{2A}{D}"], ["V = \\pi r^2 h", "h", "h = \\frac{V}{\\pi r^2}"]];
const formQ = () => { let L0; do L0 = mix(FOR).slice(0, 3); while (L0.filter((f) => f[3]).length < 2); return { id: "formule", also: ["eq1"], d: 2, titre: "Transformer une formule", q: "Isole la lettre demandée (toutes les grandeurs sont positives).", parts: L0.map((f) => M(f[1]) + " dans " + M(f[0])), sol: L0.map((f) => M(f[2]) + "."), chk: L0.map((f) => ["iso", f[0], f[2]]) }; };
const eq2Q = () => { const k = R.nz(-9, 9), a = R.int(2, 7), b = R.int(1, 9), g = gcd(a, b), aa = a / g, bb = b / g, p = R.nz(-6, 6), c1 = R.int(2, 5); let c2; do c2 = R.nz(-7, 7); while (c2 === -p * c1);
const e3 = "(" + L(1, -p) + ")(" + L(c1, c2) + ")";
return { id: "eq2fact", also: ["eq2", "factor"], d: 2, titre: "Équations du 2e degré", q: "Résous par factorisation.", parts: [M(P([0, -k, 1]) + " = 0"), M(P([-bb * bb, 0, aa * aa]) + " = 0"), M(e3 + " = 0")],
sol: [M("x(" + L(1, -k) + ") = 0") + " : " + M("x = 0") + " ou " + M("x = " + k) + " ; " + M(S([0, k].sort((u, v) => u - v))) + ".", M("(" + L(aa, -bb) + ")(" + L(aa, bb) + ") = 0") + " ; " + M(S([qr(-bb, aa), qr(bb, aa)])) + ".", "Un produit est nul si un facteur est nul : " + M("x = " + p) + " ou " + M(c1 + "x = " + -c2) + " ; " + M(S([[p, 1], qr(-c2, c1)].sort((u, v) => u[0] / u[1] - v[0] / v[1]))) + "."],
chk: [["eq", P([0, -k, 1]), 0, { x: k }], ["eq", P([-bb * bb, 0, aa * aa]), 0, { x: bb / aa }], ["eq", e3, 0, { x: p }], ["eq", e3, 0, { x: -c2 / c1 }]] }; };


const cadreQ = () => { const a = R.int(2, 5), x0 = R.int(6, 20), A0 = 4 * a * x0 + 4 * a * a, o = pk([["Une photo carrée de côté " + M("x") + " cm est collée au centre d'un carton carré ; il reste tout autour une bordure de " + Q(a, "cm") + " de large.", "la bordure", "de la photo", "cm"], ["Un bassin carré de côté " + M("x") + " m est entouré d'une allée de " + Q(a, "m") + " de large.", "l'allée", "du bassin", "m"], ["Un tableau carré de côté " + M("x") + " cm est entouré d'un cadre de " + Q(a, "cm") + " de large.", "le cadre", "du tableau", "cm"]]), res = L(4 * a, 4 * a * a);
return { id: "litelab", also: ["idrem", "probeq"], d: 3, titre: "Aire d'une bordure", q: o[0], parts: ["Exprime l'aire de " + o[1] + " en fonction de " + M("x") + " (expression réduite).", "Pour quelle valeur de " + M("x") + " l'aire de " + o[1] + " vaut-elle " + Q(A0, o[3] + "^2") + " ? Pose une équation et résous-la.", "Quelle est alors l'aire " + o[2] + " ?"],
sol: ["Grand carré moins petit carré : " + M("(x + " + 2 * a + ")^2 - x^2 = x^2 + " + 4 * a + "x + " + 4 * a * a + " - x^2 = " + res) + " (" + o[3] + "²).", M(res + " = " + A0) + ", " + M(4 * a + "x = " + (A0 - 4 * a * a)) + ", " + M("x = " + x0) + " (" + o[3] + ").", M(x0 + "^2 = " + x0 * x0) + " " + o[3] + "²."],
chk: [["eq", "(x + " + 2 * a + ")^2 - x^2", res], ["eq", res, A0, { x: x0 }]] }; };
const carreQ = () => { for (;;) { const a = pk([2, 3, 4]), half = a === 3 && R.rand() < 0.5, x0 = R.int(2, 9) + (half ? 0.5 : 0), b = R.int(1, 9), d = (a - 1) * x0 + b; if (!Number.isInteger(d) || d > 30) continue; const s = a * x0 + b, res = P([b * d, a * d + b, a]), lieu = pk(["Un potager", "Un enclos", "Un parc"]);
return { id: "litelab", also: ["distrib", "probeq"], d: 3, titre: "Le rectangle qui est un carré", q: lieu + " rectangulaire mesure " + M("(" + L(a, b) + ")") + " m sur " + M("(" + L(1, d) + ")") + " m, avec " + M("x > 0") + ".",
parts: ["Exprime son aire en fonction de " + M("x") + " (expression réduite).", "En réalité, ce rectangle est un carré. Pose une équation et calcule " + M("x") + ".", "Calcule l'aire de ce carré."],
sol: [M("(" + L(a, b) + ")(" + L(1, d) + ") = " + a + "x^2 + " + a * d + "x + " + b + "x + " + b * d + " = " + res) + " (m²).", "Les deux côtés sont égaux : " + M(L(a, b) + " = " + L(1, d)) + ", " + (a - 1 === 1 ? "" : M((a - 1) + "x = " + (d - b)) + ", ") + M("x = " + N(x0)) + ".", "Côté : " + M(a + " \\cdot " + N(x0) + " + " + b + " = " + N(s)) + " m ; aire : " + M(N(s) + "^2 = " + N(s * s)) + " m²."],
chk: [["eq", "(" + L(a, b) + ")(" + L(1, d) + ")", res], ["eq", L(a, b), L(1, d), { x: x0 }], ["eq", res, N(s * s), { x: x0 }]] }; } };
const piscineQ = () => { const a = R.int(2, 9), x0 = pk([4, 8, 12]), P0 = 4.5 * x0 + 2 * a, A0 = x0 * (x0 + a) + (3 * x0 * x0) / 8, per = "\\frac{9}{2}x + " + 2 * a;
return { id: "litelab", also: ["disque", "eq1"], d: 3, titre: "La piscine", q: "Une piscine est formée d'un rectangle de " + M("(x + " + a + ")") + " m sur " + M("x") + " m, prolongé sur un de ses petits côtés (celui de " + M("x") + " m) par un demi-disque de diamètre " + M("x") + " m. Utilise " + M("\\pi = 3") + ".",
parts: ["Fais un croquis, puis exprime le périmètre de la piscine en fonction de " + M("x") + " (expression réduite).", "Pour quelle valeur de " + M("x") + " le périmètre vaut-il " + Q(P0, "m") + " ?", "Calcule alors l'aire de la piscine."],
sol: ["Deux longueurs, une largeur et un demi-cercle : " + M("2(x + " + a + ") + x + \\frac{\\pi x}{2} = 2x + " + 2 * a + " + x + \\frac{3x}{2} = " + per) + " (m).", M(per + " = " + P0) + ", " + M("\\frac{9}{2}x = " + (P0 - 2 * a)) + ", " + M("x = " + (P0 - 2 * a) + " \\cdot \\frac{2}{9} = " + x0) + " m.", "Rectangle : " + M(x0 + " \\cdot " + (x0 + a) + " = " + x0 * (x0 + a)) + " ; demi-disque de rayon " + M(x0 / 2) + " : " + M("\\frac{3 \\cdot " + x0 / 2 + "^2}{2} = " + (3 * x0 * x0) / 8) + ". Aire : " + M(A0) + " m²."],
chk: [["eq", "2(x + " + a + ") + x + \\frac{3x}{2}", per], ["eq", per, P0, { x: x0 }], ["eq", "x(x + " + a + ") + \\frac{3 \\cdot (x/2)^2}{2}", A0, { x: x0 }]] }; };
const conePyrQ = () => { for (;;) { const r = pk([2, 3, 4, 5, 6]), h = R.int(2, 9), c = pk([2, 3, 4, 6]), V = r * r * h, H = (3 * V) / (c * c); if (!Number.isInteger(H) || H > 4 * c || H < c || c === r || H % 4) continue;
return { id: "volmanq", also: ["volcone", "agrand"], d: 3, titre: "Même volume", q: "Un cône a un rayon de " + Q(r, "cm") + " et une hauteur de " + Q(h, "cm") + ". Une pyramide à base carrée de " + Q(c, "cm") + " de côté a le même volume. Utilise " + M("\\pi \\approx 3") + ".",
parts: ["Calcule le volume du cône.", "Calcule la hauteur de la pyramide.", "Une autre pyramide a aussi le même volume, mais le côté de sa base mesure " + Q(2 * c, "cm") + ". Quelle est sa hauteur ? Justifie sans refaire tout le calcul."],
sol: [M("V = \\frac{\\pi r^2 h}{3} \\approx \\frac{3 \\cdot " + r * r + " \\cdot " + h + "}{3} = " + V) + " cm³.", M("\\frac{" + c * c + " \\cdot H}{3} = " + V) + ", donc " + M("H = \\frac{3 \\cdot " + V + "}{" + c * c + "} = " + H) + " cm.", "Côté doublé : l'aire de la base est multipliée par " + M("2^2 = 4") + ". Pour garder le même volume, la hauteur est divisée par 4 : " + M(H + " : 4 = " + H / 4) + " cm."],
chk: [["eq", "\\frac{3 \\cdot " + r * r + " \\cdot " + h + "}{3}", V], ["eq", "\\frac{" + c * c + " \\cdot " + H + "}{3}", V], ["eq", "\\frac{" + 4 * c * c + " \\cdot " + H / 4 + "}{3}", V]] }; } };


const progQ = () => { for (;;) { const a = R.int(2, 5), m = R.int(2, 9), b = a * m, c = R.int(1, 9), k = pk([1, 2, 3]), d = m - c, n0 = R.int(3, 15), Rf = (k + 1) * n0 + d; if (!d || Rf <= 0) continue;
const kw = k === 1 ? "le nombre choisi au départ" : k === 2 ? "le double du nombre choisi au départ" : "le triple du nombre choisi au départ", res = L(k + 1, d, "n");
return { id: "litelab", also: ["reduire", "eq1"], d: 3, titre: "Le jeu de calcul", q: "Voici un jeu : <ol class=\"small\"><li>choisis un nombre entier ;</li><li>multiplie-le par " + M(a) + " ;</li><li>ajoute " + M(b) + " au résultat ;</li><li>divise le résultat par " + M(a) + " ;</li><li>soustrais " + M(c) + " au résultat ;</li><li>ajoute " + kw + " : c'est le résultat final.</li></ol>",
parts: [who() + " obtient " + M(Rf) + " comme résultat final. Quel nombre a été choisi au départ ? Justifie.", "Exprime le résultat final en fonction du nombre de départ " + M("n") + " (expression réduite).", "Explique comment retrouver, à coup sûr, le nombre de départ à partir de n'importe quel résultat final."],
sol: ["Avec b) : " + M(res + " = " + Rf) + ", " + M((k + 1) + "n = " + (Rf - d)) + ", " + M("n = " + n0) + ". (On peut aussi remonter les étapes.)", M("\\frac{" + a + "n + " + b + "}{" + a + "} - " + c + " + " + (k === 1 ? "" : k) + "n = n + " + m + " - " + c + " + " + (k === 1 ? "" : k) + "n = " + res) + ".", "On " + (d > 0 ? "soustrait " + d : "ajoute " + -d) + " au résultat final, puis on divise par " + (k + 1) + "."],
chk: [["eq", "\\frac{" + a + "n + " + b + "}{" + a + "} - " + c + " + " + k + "n", res], ["eq", res, Rf, { n: n0 }]] }; } };
const periQ = () => { for (;;) { const m = pk([3, 4, 5]), a1 = R.int(1, 4), a2 = R.int(1, 4), b1 = R.int(-3, 9), b2 = R.int(-3, 9), s = R.int(1, 3), t = R.int(1, 5), a3 = m * s - a1 - a2, b3 = m * t - b1 - b2; if (a3 < 1 || a3 > 5 || b3 < -5 || b3 > 12) continue;
const sd = [[a1, b1], [a2, b2], [a3, b3]], x0 = R.int(3, 12), len = sd.map(([u, v]) => u * x0 + v), tot = len.reduce((u, v) => u + v); if (len.some((l) => l <= 0 || 2 * l >= tot)) continue;
const P0 = m * (s * x0 + t), ex = sd.map(([u, v]) => "(" + L(u, v) + ")"), res = L(m * s, m * t);
return { id: "litelab", also: ["reduire"], d: 3, titre: "Un périmètre toujours multiple de " + m, q: "Les côtés d'un triangle mesurent " + ex.map((e) => M(e)).join(", ").replace(/, ([^,]*)$/, " et $1") + " cm, où " + M("x") + " est un nombre entier (assez grand pour que le triangle existe).",
parts: ["Exprime le périmètre en fonction de " + M("x") + " (expression réduite).", "Prouve que ce périmètre est toujours un multiple de " + M(m) + ".", "Pour quelle valeur de " + M("x") + " le périmètre vaut-il " + Q(P0, "cm") + " ?"],
sol: [M(ex.join(" + ") + " = " + res) + ".", M(res + " = " + m + "(" + L(s, t) + ")") + " : comme " + M("x") + " est entier, " + M(L(s, t)) + " est entier, donc le périmètre est " + M(m) + " fois un entier.", M(res + " = " + P0) + ", " + M((m * s) + "x = " + (P0 - m * t)) + ", " + M("x = " + x0) + "."],
chk: [["eq", ex.join(" + "), res], ["eq", res, m + "(" + L(s, t) + ")"], ["eq", res, P0, { x: x0 }]] }; } };
const carresQ = () => { const k = R.int(2, 6), f = R.int(0, 2);
const B = [["Montre que la somme de 3 nombres entiers consécutifs est toujours un multiple de 3.", "Avec " + M("n") + ", " + M("n + 1") + ", " + M("n + 2") + " : " + M("n + (n + 1) + (n + 2) = 3n + 3 = 3(n + 1)") + ", un multiple de 3.", ["n + (n + 1) + (n + 2)", "3(n + 1)"]],
["Montre que la somme de 5 nombres entiers consécutifs est toujours un multiple de 5.", "Avec " + M("n") + " à " + M("n + 4") + " : " + M("n + (n + 1) + (n + 2) + (n + 3) + (n + 4) = 5n + 10 = 5(n + 2)") + ", un multiple de 5.", ["n + (n + 1) + (n + 2) + (n + 3) + (n + 4)", "5(n + 2)"]],
["Montre que la différence des carrés de deux nombres entiers consécutifs est toujours un nombre impair.", M("(n + 1)^2 - n^2 = n^2 + 2n + 1 - n^2 = 2n + 1") + " : un nombre pair plus 1, donc impair.", ["(n + 1)^2 - n^2", "2n + 1"]]][f];
return { id: "idrem", also: ["litelab"], d: 3, titre: "Prouver avec le calcul littéral", q: "",
parts: ["Montre que, pour tout nombre entier " + M("n") + ", " + M("(n + " + k + ")^2 - (n - " + k + ")^2") + " est un multiple de " + M(4 * k) + ".", B[0]],
sol: [M("n^2 + " + 2 * k + "n + " + k * k + " - (n^2 - " + 2 * k + "n + " + k * k + ") = " + 4 * k + "n") + " : c'est " + M(4 * k) + " fois un entier.", B[1]],
chk: [["eq", "(n + " + k + ")^2 - (n - " + k + ")^2", 4 * k + "n"], ["eq", B[2][0], B[2][1]]] }; };
const carreParfQ = () => { const k = R.int(1, 5), n1 = R.int(4, 12), n2 = R.int(13, 30), fx = (n) => M("(" + n + " - " + k + ")(" + n + " + " + k + ") + " + k * k + " = " + (n - k) + " \\cdot " + (n + k) + " + " + k * k + " = " + n * n + " = " + n + "^2");
return { id: "idrem", also: ["litelab"], d: 3, titre: "Toujours un carré", q: "On choisit un nombre entier " + M("n") + " plus grand que " + M(k) + ". On multiplie le nombre qui le précède de " + M(k) + " par celui qui le suit de " + M(k) + ", puis on ajoute " + M(k * k) + ".",
parts: ["Fais le calcul pour " + M("n = " + n1) + ", puis pour " + M("n = " + n2) + ". Que remarques-tu ?", "Prouve que le résultat est toujours le carré du nombre choisi."],
sol: [fx(n1) + " ; " + fx(n2) + ". On obtient le carré du nombre choisi.", M("(n - " + k + ")(n + " + k + ") + " + k * k + " = n^2 - " + k * k + " + " + k * k + " = n^2") + " (identité " + M("(a - b)(a + b) = a^2 - b^2") + ")."],
chk: [["eq", "(n - " + k + ")(n + " + k + ") + " + k * k, "n^2"]] }; };



const resQ = () => { for (;;) { const b = pk([2, 3, 4, 5, 6]), e = pk([2, 3, 4, 5, 6]), x0 = R.int(-5, 9), a = R.int(-6, 8), c = R.int(1, 4), d = R.int(-7, 7); if (b === e) continue;
const f = qs(qr(x0 + a, b), qr(c * x0 - d, e)); if (f[1] !== 1) continue; const Lc = (b * e) / gcd(b, e), ca = Lc / b, ce = Lc / e; if (ca - ce * c === 0) continue;
const k = R.int(2, 5), u = R.int(2, 5), v = R.int(1, 7), none = R.rand() < 0.5, w = none ? pk([-1, 1]) * R.int(1, 9) : -k * v; if (none && w === -k * v) continue;
const e1 = "\\frac{" + L(1, a) + "}{" + b + "} - \\frac{" + L(c, -d) + "}{" + e + "}", e2 = k + "(" + L(u, -v) + ")", e2r = P([w, k * u]);
return { id: "eqfrac", also: ["eq1"], d: 3, titre: "Résoudre des équations", q: "Résous les équations suivantes et donne l'ensemble des solutions.", parts: [M(e1 + " = " + f[0]), M(e2 + " = " + e2r)],
sol: [M("\\cdot " + Lc) + " : " + M((ca === 1 ? "" : ca) + "(" + L(1, a) + ") - " + (ce === 1 ? "" : ce) + "(" + L(c, -d) + ") = " + Lc * f[0]) + ", " + M(P([ca * a + ce * d, ca - ce * c]) + " = " + Lc * f[0]) + ", " + M(S([x0])) + ".", M(P([-k * v, k * u]) + " = " + e2r + "\\ \\Rightarrow\\ " + -k * v + " = " + w) + (none ? " : égalité fausse, " + M("S = \\emptyset") + " (aucune solution)." : " : toujours vrai, " + M("S = \\mathbb{R}") + " (tous les nombres sont solutions).")],
chk: [["eq", e1, f[0], { x: x0 }], [none ? "ne" : "eq", e2, e2r]] }; } };
const res2Q = () => { for (;;) { const a = pk([2, 3, 4]), c = pk([3, 5, 6]), e = pk([4, 6, 12]), b = R.int(1, 6), d = R.int(1, 8); if (a === c || c === e || a === e) continue;
const Lc = [a, c, e].reduce((m, x) => (m * x) / gcd(m, x)), co = Lc / a + Lc / c - Lc / e, cst = (Lc / e) * d + (Lc / c) * b; if (!co) continue; const sol = qr(cst, co); if (sol[1] === 1 && Math.abs(sol[0]) < 2) continue;
const p = R.int(2, 5), q = R.int(2, 4), r = R.int(1, 6), s = R.int(2, 4), t = R.int(1, 5), x1 = R.int(-4, 6); if (p * q - s === 0) continue; const u = p * q * x1 - p * r - s * x1 - s * t;
const e1 = "\\frac{x}{" + a + "} + \\frac{" + L(1, -b) + "}{" + c + "}", e1r = "\\frac{" + L(1, d) + "}{" + e + "}", e2 = p + "(" + L(q, -r) + ") - " + s + "(" + L(1, t) + ")";
return { id: "eqfrac", also: ["eq1"], d: 3, titre: "Résoudre des équations", q: "Résous les équations suivantes et donne l'ensemble des solutions.", parts: [M(e1 + " = " + e1r), M(e2 + " = " + u)],
sol: [M("\\cdot " + Lc) + " : " + M((Lc / a) + "x + " + Lc / c + "(" + L(1, -b) + ") = " + (Lc / e === 1 ? "" : Lc / e) + "(" + L(1, d) + ")") + ", " + M(co + "x = " + cst) + ", " + M(S([sol])) + ".", M(P([-p * r, p * q]) + " - " + (s === 1 ? "" : s) + "x - " + s * t + " = " + u) + ", " + M(P([-p * r - s * t, p * q - s]) + " = " + u) + ", " + M(S([x1])) + "."],
chk: [["eq", e1, e1r, { x: sol[0] / sol[1] }], ["eq", e2, u, { x: x1 }]] }; } };
const res3Q = () => { for (;;) { const a = R.int(2, 9), b = R.int(2, 9), c = R.int(1, 5), d = R.nz(-9, 9); if (a === b) continue; const s1 = qr(b * c + d, b - a); if (s1[1] > 9 || (s1[1] === 1 && Math.abs(s1[0]) < 2)) continue;
const p = R.int(2, 9), q = R.int(1, 9), r = pk([3, 4, 5, 7]), w = 2 * r, u = R.int(1, 6), v = R.int(1, 9), x1 = R.int(-5, 8), sw = 2 * (p * x1 - q) - (u * x1 + v); if (2 * p - u === 0 || sw % w) continue; const s = sw / w; if (!s) continue;
const ea = "x(" + L(1, -a) + ") - x^2", ear = b + "(" + c + " - x) " + sg(d), eb = "\\frac{" + L(p, -q) + "}{" + r + "} " + (s > 0 ? "- " + s : "+ " + -s), ebr = "\\frac{" + L(u, v) + "}{" + w + "}";
return { id: "eqfrac", also: ["eq1", "distrib"], d: 3, titre: "Résoudre des équations", q: "Résous les équations suivantes et donne l'ensemble des solutions.", parts: [M(ea + " = " + ear), M(eb + " = " + ebr)],
sol: [M("x^2 - " + a + "x - x^2 = " + (b * c) + " - " + b + "x " + sg(d)) + ", " + M("-" + a + "x + " + b + "x = " + (b * c + d)) + ", " + M((b - a === 1 ? "" : b - a === -1 ? "-" : b - a) + "x = " + (b * c + d)) + " : " + M(S([s1])) + " (les " + M("x^2") + " s'éliminent).", M("\\cdot " + w) + " : " + M("2(" + L(p, -q) + ") " + (s > 0 ? "- " + s * w : "+ " + -s * w) + " = " + L(u, v)) + ", " + M((2 * p - u === 1 ? "" : 2 * p - u === -1 ? "-" : 2 * p - u) + "x = " + (2 * q + s * w + v)) + ", " + M(S([x1])) + "."],
chk: [["eq", ea, ear, { x: s1[0] / s1[1] }], ["eq", eb, ebr, { x: x1 }]] }; } };


const pythQcm = () => { const lt = mix(["R", "K", "E", "T", "M", "S", "U"]).slice(0, 3), [P1, Rr, P3] = lt, a = R.int(8, 30) / 10, b = R.int(15, 45) / 10, c2 = r6(a * a + b * b);
return { id: "pyth", also: ["pythrec"], d: 2, titre: "Pythagore", q: "Pour chaque énoncé, mets une croix devant la proposition correcte.",
parts: ["Dans un triangle rectangle, le carré de l'hypoténuse est égal :" + opts(mix(["au carré de la somme des deux autres côtés", "à la somme des carrés des deux autres côtés", "au produit des deux autres côtés", "à la somme des deux autres côtés"])),
"Si le triangle " + M(P1 + Rr + P3) + " est rectangle en " + M(Rr) + ", alors :" + opts(mix([M(P1 + P3 + "^2 = " + P1 + Rr + "^2 + " + Rr + P3 + "^2"), M(P1 + Rr + "^2 = " + P1 + P3 + "^2 + " + Rr + P3 + "^2"), M(Rr + P3 + "^2 = " + P1 + P3 + "^2 + " + P1 + Rr + "^2"), M(P1 + P3 + "^2 = " + P1 + Rr + "^2 - " + Rr + P3 + "^2")])),
"Dans le triangle " + M("XYZ") + ", " + M("XY = " + N(a)) + " m, " + M("YZ = " + N(b)) + " m et " + M("XZ = \\sqrt{" + N(c2) + "}") + " m. Alors :" + opts(mix(["les segments " + M("[XY]") + " et " + M("[YZ]") + " sont perpendiculaires", "les segments " + M("[XZ]") + " et " + M("[YZ]") + " sont perpendiculaires", "le triangle n'est pas rectangle", "le triangle est rectangle en " + M("Z")]))],
sol: ["<b>À la somme des carrés des deux autres côtés.</b>", "<b>" + M(P1 + P3 + "^2 = " + P1 + Rr + "^2 + " + Rr + P3 + "^2") + "</b> : l'hypoténuse " + M("[" + P1 + P3 + "]") + " est en face de l'angle droit.", "<b>" + M("[XY]") + " et " + M("[YZ]") + " sont perpendiculaires</b> : " + M(N(a) + "^2 + " + N(b) + "^2 = " + N(c2) + " = XZ^2") + ", donc (réciproque de Pythagore) le triangle est rectangle en " + M("Y") + "."],
chk: [["eq", N(a) + "^2 + " + N(b) + "^2", N(c2)]] }; };
const TRI = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 40, 41]];
const recipQ = () => { for (;;) { const n = R.int(4, 9); let p; do p = R.int(2, n * n - 3); while (Number.isInteger(Math.sqrt(p)) || Number.isInteger(Math.sqrt(n * n - p))); const ok1 = R.rand() < 0.5, q = n * n - p - (ok1 ? 0 : pk([1, 2])); if (q < 2 || Number.isInteger(Math.sqrt(q))) continue;
const [V1, V2, V3] = mix(["A", "B", "C"]), t = pk(TRI.slice(0, 5)), k = pk([0.5, 1.5, 2.5, 0.2, 0.4]), ok2 = R.rand() < 0.5, sd = [r6(t[0] * k), r6(t[1] * k), r6(t[2] * k + (ok2 ? 0 : pk([-0.1, 0.1, 0.2])))], c2 = r6(sd[0] ** 2 + sd[1] ** 2), h2 = r6(sd[2] ** 2);
const st = (x) => "Par la " + x[0] + " du théorème de Pythagore, le triangle " + (x[1] ? "est rectangle en " + M("F") : "n'est pas rectangle");
return { id: "pythrec", also: ["pyth", "rac"], d: 2, titre: "Rectangle ou pas ?", q: "",
parts: ["Le triangle " + M(V1 + V2 + V3) + " est-il rectangle sachant que " + M(V1 + V2 + " = \\sqrt{" + p + "}") + ", " + M(V1 + V3 + " = \\sqrt{" + q + "}") + " et " + M(V2 + V3 + " = " + n) + " ? Justifie en nommant le théorème utilisé (en toutes lettres).",
"Le triangle " + M("DEF") + " a pour côtés " + M("DF = " + N(sd[0])) + " cm, " + M("EF = " + N(sd[1])) + " cm et " + M("DE = " + N(sd[2])) + " cm. Coche la bonne réponse et justifie par un calcul." + opts([["réciproque", 1], ["réciproque", 0], ["contraposée", 1], ["contraposée", 0]].map(st))],
sol: ["Le plus grand côté est " + M("[" + V2 + V3 + "]") + " : " + M(V1 + V2 + "^2 + " + V1 + V3 + "^2 = " + p + " + " + q + " = " + (p + q)) + " et " + M(V2 + V3 + "^2 = " + n * n) + ". " + (ok1 ? "Égalité : par la <b>réciproque</b> du théorème de Pythagore, le triangle est rectangle en " + M(V1) + "." : "Pas d'égalité : par la <b>contraposée</b> du théorème de Pythagore, le triangle n'est pas rectangle.") + " Orthographe exacte : « " + (ok1 ? "réciproque" : "contraposée") + " », « théorème », « Pythagore » (une faute compte).",
M("DF^2 + EF^2 = " + N(sd[0]) + "^2 + " + N(sd[1]) + "^2 = " + N(c2)) + " et " + M("DE^2 = " + N(h2)) + " : <b>" + st(ok2 ? ["réciproque", 1] : ["contraposée", 0]) + "</b>" + (ok2 ? " (l'angle droit est en face du plus grand côté)." : ".")],
chk: [[ok1 ? "eq" : "ne", "(\\sqrt{" + p + "})^2 + (\\sqrt{" + q + "})^2", n * n], [ok2 ? "eq" : "ne", N(sd[0]) + "^2 + " + N(sd[1]) + "^2", N(sd[2]) + "^2"]] }; } };
const hauteurQ = () => { for (;;) { const right = R.rand() < 0.5; let AB, AC, AH, HB;
if (right) { const k = pk([1.5, 2, 2.5, 3, 3.5, 4, 5]), sw = R.rand() < 0.5; AB = (sw ? 4 : 3) * k; AC = (sw ? 3 : 4) * k; AH = 2.4 * k; HB = (sw ? 3.2 : 1.8) * k; }
else { const t = pk(TRI.slice(0, 5)), k = pk([0.2, 0.25, 0.4, 0.5]); AH = t[0] * k; HB = t[1] * k; AB = t[2] * k; AC = r6(AH + R.int(15, 60) / 10); }
[AB, AC, AH, HB] = [AB, AC, AH, HB].map(r6); const CH = Math.sqrt(AC * AC - AH * AH), BC = CH + HB, s2 = r6(AB * AB + AC * AC), dif = s2 - BC * BC; if (!right && Math.abs(dif) < 2) continue;
return { id: "pythrec", also: ["pyth"], d: 3, titre: "Rectangle ou pas ?", q: "Dans le triangle " + M("ABC") + ", " + M("H") + " est le pied de la hauteur issue de " + M("A") + " (" + M("H") + " est sur " + M("[BC]") + "). On sait que " + M("AC = " + N(AC)) + " cm, " + M("AH = " + N(AH)) + " cm, " + M("HB = " + N(HB)) + " cm et " + M("AB = " + N(AB)) + " cm.",
parts: ["Fais un croquis à main levée, puis calcule " + M("CH") + " et " + M("BC") + (right ? "." : " (garde les valeurs exactes en mémoire)."), "Le triangle " + M("ABC") + " est-il rectangle en " + M("A") + " ? Justifie."],
sol: ["Dans le triangle " + M("AHC") + ", rectangle en " + M("H") + " : " + M("CH = \\sqrt{" + N(AC) + "^2 - " + N(AH) + "^2} = \\sqrt{" + N(r6(AC * AC - AH * AH)) + "}" + (right ? " = " + N(r6(CH)) : " \\approx " + A(CH, 2))) + " cm ; " + M("BC = CH + HB " + (right ? "= " + N(r6(BC)) : "\\approx " + A(BC, 2))) + " cm.",
M("AB^2 + AC^2 = " + N(AB) + "^2 + " + N(AC) + "^2 = " + N(s2)) + " et " + M("BC^2 " + (right ? "= " + N(r6(BC * BC)) : "\\approx " + A(BC * BC, 2))) + ". " + (right ? "Égalité : par la réciproque du théorème de Pythagore, " + M("ABC") + " est rectangle en " + M("A") + "." : "Pas d'égalité : par la contraposée du théorème de Pythagore, " + M("ABC") + " n'est pas rectangle.")],
chk: [[right ? "eq" : "ne", N(AB) + "^2 + " + N(AC) + "^2", "(\\sqrt{" + N(AC) + "^2 - " + N(AH) + "^2} + " + N(HB) + ")^2"], ["eq", N(AH) + "^2 + " + N(HB) + "^2", N(AB) + "^2"]] }; } };
const poteauQ = () => { for (;;) { const t = pk([[20, 21, 29], [9, 12, 15], [8, 15, 17], [12, 16, 20], [5, 12, 13], [6, 8, 10]]), s = pk([0.25, 0.4, 0.5, 1]), sw = R.rand() < 0.5, EH = r6((sw ? t[1] : t[0]) * s), DH = r6((sw ? t[0] : t[1]) * s), ED = r6(t[2] * s); if (DH < 4 || DH > 14 || EH < 3 || EH > 18) continue;
const hm = pk([1, 1.2, 1.5, 2]), Lp = r6(DH + hm), ok = R.rand() < 0.5, EDm = ok ? ED : r6(ED + pk([-0.3, -0.2, 0.2, 0.3])), s2 = r6(EH * EH + DH * DH);
return { id: "pythrec", also: ["pyth"], d: 3, titre: "Le poteau est-il droit ?", q: "Un poteau " + M("[CD]") + " de " + Q(Lp, "m") + " est planté sur un sol horizontal ; sa base est " + M("C") + ". Une marque " + M("H") + " est peinte sur le poteau, à " + Q(hm, "m") + " de " + M("C") + ". Un géomètre place un laser en " + M("E") + ", à la hauteur de la marque (" + M("(EH)") + " est parallèle au sol), et mesure " + M("EH = " + N(EH)) + " m et " + M("ED = " + N(EDm)) + " m.",
parts: ["Calcule " + M("DH") + ".", "D'après ces mesures, le poteau est-il perpendiculaire au sol ? Justifie."],
sol: [M("DH = " + N(Lp) + " - " + N(hm) + " = " + N(DH)) + " m.", M("EH^2 + DH^2 = " + N(EH) + "^2 + " + N(DH) + "^2 = " + N(s2)) + " et " + M("ED^2 = " + N(EDm) + "^2 = " + N(r6(EDm * EDm))) + ". " + (ok ? "Égalité : par la réciproque du théorème de Pythagore, l'angle en " + M("H") + " est droit ; comme " + M("(EH)") + " est parallèle au sol, le poteau est perpendiculaire au sol." : "Pas d'égalité : par la contraposée du théorème de Pythagore, l'angle en " + M("H") + " n'est pas droit : le poteau n'est pas perpendiculaire au sol.")],
chk: [[ok ? "eq" : "ne", N(EH) + "^2 + " + N(DH) + "^2", N(EDm) + "^2"]] }; } };
const terrainQ = () => { const t = pk(TRI.slice(0, 4)), m = pk([5, 6, 8, 10, 12]) / (t[2] > 20 ? 2 : 1), a = t[0] * m, b = t[1] * m, c = t[2] * m, mes = R.rand() < 0.5 ? c : c + pk([-0.6, 0.4]), l = R.int(40, 90), w = R.int(20, 60), dg = Math.sqrt(l * l + w * w);
return { id: "pythrec", also: ["pyth"], d: 3, titre: "Sur le terrain",
q: "", parts: ["Un géomètre vérifie l'angle d'un terrain : il mesure " + Q(a, "m") + " sur un bord, " + Q(b, "m") + " sur l'autre, et " + Q(mes, "m") + " entre les deux marques. Le coin est-il droit ? Justifie.", "Un terrain rectangulaire mesure " + Q(l, "m") + " sur " + Q(w, "m") + ". Combien de mètres gagne-t-on en le traversant en diagonale plutôt qu'en longeant deux côtés ? (au décimètre)"],
sol: [M(N(a) + "^2 + " + N(b) + "^2 = " + N(r6(a * a + b * b))) + " et " + M(N(mes) + "^2 = " + N(r6(mes * mes))) + (mes === c ? " : égalité, le coin est droit (réciproque de Pythagore)." : " : pas d'égalité, le coin n'est pas droit (contraposée)."), "Diagonale : " + M("\\sqrt{" + l + "^2 + " + w + "^2} = \\sqrt{" + (l * l + w * w) + "} \\approx " + A(dg, 1)) + " m ; gain : " + M(l + w + " - " + A(dg, 1) + " \\approx " + A(l + w - dg, 1)) + " m."] }; };


const losangeQ = () => { const D = 2 * R.int(15, 45), d = 2 * R.int(8, D / 2 - 3), Ar = (D * d) / 2, cote = Math.sqrt((D / 2) ** 2 + (d / 2) ** 2), c2 = (D / 2) ** 2 + (d / 2) ** 2;
return { id: "uaire", also: ["formule", "pyth"], d: 3, titre: "La place en losange", q: "Une place piétonne a la forme d'un losange d'aire " + Q(Ar / 100, "dam^2") + ". Sa grande diagonale mesure " + Q(D * 10, "dm") + ".",
parts: ["Convertis l'aire en m² et la grande diagonale en m.", "Calcule la longueur de la petite diagonale, en m.", "Calcule la longueur d'un côté de la place : " + VX("rac", "au centimètre près") + "."],
sol: [M(N(Ar / 100) + un("dam^2") + " = " + N(Ar) + un("m^2")) + " (1 dam² = 100 m²) ; " + M(N(D * 10) + un("dm") + " = " + D + un("m")) + ".", M("A = \\frac{D \\cdot d}{2}") + ", donc " + M("d = \\frac{2A}{D} = \\frac{2 \\cdot " + N(Ar) + "}{" + D + "} = " + d) + " m.", "Les diagonales se coupent en leur milieu à angle droit : " + M("c = \\sqrt{" + D / 2 + "^2 + " + d / 2 + "^2} = \\sqrt{" + c2 + "}" + (rad(c2) !== "\\sqrt{" + c2 + "}" ? " = " + rad(c2) : "")) + " m (valeur exacte), " + M("c \\approx " + A(cote, 2)) + " m."],
chk: [["eq", "\\frac{" + D + " \\cdot " + d + "}{2}", N(Ar)], ["eq", rad(c2), A(cote, 9)]] }; };
const sciCtxQ = () => { const f = R.int(0, 2);
if (f === 0) { const C = pk([[5, 2.35, "5 francs"], [2, 2.15, "2 francs"], [1, 1.55, "1 franc"], [0.5, 1.25, "50 centimes"]]), Sm = pk([1, 2, 3, 5, 8]), n = (Sm * 1e6) / C[0], h = n * C[1] * 1e-3;
return { id: "sci", also: ["scicalc", "ucomp"], d: 3, titre: "La pile de pièces", q: "On empile " + Sm + " million" + (Sm > 1 ? "s" : "") + " de francs en pièces de " + C[2] + ". Une pièce a une épaisseur de " + Q(C[1], "mm") + ".",
parts: ["Combien faut-il de pièces ? Donne la réponse en notation scientifique.", "Quelle est la hauteur de la pile, en mètres ? Donne-la en notation scientifique, puis en écriture décimale."],
sol: [M(Sm + " \\cdot 10^6 : " + N(C[0]) + " = " + N(n) + " = " + sciT(n, 6)) + " pièces.", M(N(C[1]) + un("mm") + " = " + N(C[1]) + " \\cdot 10^{-3}" + un("m")) + " ; " + M(sciT(n, 6) + " \\cdot " + N(C[1]) + " \\cdot 10^{-3} = " + sciT(h, 6)) + " m, soit " + M(N(r6(h))) + " m."],
chk: [["eq", Sm + " \\cdot 10^6 : " + N(C[0]), sciT(n, 6)], ["eq", N(n) + " \\cdot " + N(C[1]) + " \\cdot 10^{-3}", N(r6(h))]] }; }
if (f === 1) { const g = pk([20, 25, 40, 50]), sac = pk([10, 25, 40]), Mt = pk([12, 18, 20, 24]), n1 = sac / (g * 1e-6), n2 = (Mt * 1000) / (g * 1e-6);
return { id: "sci", also: ["scicalc", "ucomp"], d: 3, titre: "Les grains de riz", q: "Un grain de riz pèse en moyenne " + Q(g, "mg") + ", c'est-à-dire " + M(g + " \\cdot 10^{-6}") + " kg.",
parts: ["Combien y a-t-il de grains dans un sac de " + Q(sac, "kg") + " ? (notation scientifique)", "Un conteneur transporte " + Q(Mt, "t") + " de riz. Convertis cette masse en kg, puis calcule le nombre de grains (notation scientifique)."],
sol: [M(sac + " : (" + g + " \\cdot 10^{-6}) = " + sciT(n1, 6)) + " grains.", M(Mt + un("t") + " = " + N(Mt * 1000) + un("kg")) + " ; " + M(N(Mt * 1000) + " : (" + g + " \\cdot 10^{-6}) = " + sciT(n2, 6)) + " grains."],
chk: [["eq", sac + " : (" + g + " \\cdot 10^{-6})", sciT(n1, 6)], ["eq", N(Mt * 1000) + " : (" + g + " \\cdot 10^{-6})", sciT(n2, 6)]] }; }
const Lg = pk([20, 25, 50]), lg = pk([8, 10, 12.5]), pr = pk([1.6, 1.8, 2]), V = r6(Lg * lg * pr), n = V / 5e-8, gs = pk([2, 3, 4]), an = n / (gs * 3600 * 24 * 365);
return { id: "sci", also: ["scicalc", "uvol"], d: 3, titre: "Goutte à goutte", q: "Une goutte d'eau a un volume de " + Q(0.05, "mL") + ", c'est-à-dire " + M("5 \\cdot 10^{-8}" + un("m^3")) + ". Une piscine mesure " + Q(Lg, "m") + " sur " + Q(lg, "m") + " et elle est remplie sur " + Q(pr, "m") + " de profondeur.",
parts: ["Calcule le volume d'eau de la piscine en m³.", "Combien de gouttes contient-elle ? (notation scientifique)", "Un robinet qui fuit perd " + gs + " gouttes par seconde. Combien d'années faudrait-il pour remplir la piscine goutte à goutte ? (au dixième)"],
sol: [M(Lg + " \\cdot " + N(lg) + " \\cdot " + N(pr) + " = " + N(V)) + " m³.", M(N(V) + " : (5 \\cdot 10^{-8}) = " + sciT(n, 6)) + " gouttes.", "En une année : " + M(gs + " \\cdot 3600 \\cdot 24 \\cdot 365 = " + N(gs * 3600 * 24 * 365)) + " gouttes ; " + M(sciT(n, 6) + " : " + N(gs * 3600 * 24 * 365) + " \\approx " + A(an, 1)) + " ans."],
chk: [["eq", N(V) + " : (5 \\cdot 10^{-8})", sciT(n, 6)]] }; };
const unitesQ = () => { const G = [["débit", pk(["m^3/h", "L/min", "L/s"])], ["masse volumique", pk(["g/cm^3", "kg/m^3", "kg/L"])], ["vitesse", pk(["km/s", "m/s", "km/h"])]], dis = mix(["kg/m^2", "s/m", "kg/m", "m^2/s", "h/km"]).slice(0, 3), U = (u) => M(un(u).replace("\\ ", "")), all = mix(G.map((g) => g[1]).concat(dis));
const v = pk([54, 72, 90, 108, 126]), q = pk([15, 25, 40, 50, 120]), Vc = pk([1.5, 2.4, 3, 4.5, 6].filter((x) => (x * 1000) % q === 0)), qh = r6((q * 60) / 1000), tmin = (Vc * 1000) / q;
return { id: "ucomp", also: ["gquot", "vitesse"], d: 3, titre: "Grandeurs et unités", q: "",
parts: ["Associe à chaque grandeur (débit, masse volumique, vitesse) une unité qui convient, parmi : " + all.map(U).join(" ; ") + ".", "Un train roule à " + Q(v, "km/h") + ". Exprime sa vitesse en m/s.", "Un tuyau a un débit de " + Q(q, "L/min") + ". Exprime ce débit en m³/h.", "Avec ce tuyau, combien de temps faut-il pour remplir une cuve de " + Q(Vc, "m^3") + " ? (en h et min)"],
sol: [G.map((g) => g[0] + " : " + U(g[1])).join(" ; ") + ".", M(v + "\\ \\text{km/h} = \\frac{" + N(v * 1000) + "\\ \\text{m}}{3600\\ \\text{s}} = " + N(r6(v / 3.6)) + "\\ \\text{m/s}") + " (on divise par 3,6).", M(q + "\\ \\text{L/min} = " + N(q * 60) + "\\ \\text{L/h} = " + N(qh) + "\\ \\text{m}^3\\text{/h}") + ".", M(N(Vc) + un("m^3") + " = " + N(Vc * 1000) + un("L")) + " ; " + M(N(Vc * 1000) + " : " + q + " = " + N(r6(tmin))) + " min = " + hm(tmin) + "."],
chk: [["eq", v + " : 3{,}6", v / 3.6], ["eq", q + " \\cdot 60 : 1000", N(qh)]] }; };
const citerneQ = () => { let V, q; do { V = pk([4000, 5000, 6000, 7500, 9000]); q = pk([20, 25, 30, 40, 50]); } while (V % q); const rho = pk([0.84, 0.85, 0.86]), d = R.int(90, 180), tm = pk([75, 90, 105, 120]), t = V / q;
return { id: "gquot", also: ["vitesse", "utemps"], d: 3, titre: "La livraison de mazout", q: "", parts: ["Une citerne de " + Q(V, "L") + " se remplit avec un débit de " + Q(q, "L/min") + ". Combien de temps faut-il ? (en h et min)", "Le mazout a une masse volumique de " + Q(rho, "kg/L") + ". Quelle est la masse du mazout dans la citerne pleine ?", "Le camion a parcouru " + Q(d, "km") + " en " + Math.floor(tm / 60) + " h " + String(tm % 60).padStart(2, "0") + " min. Quelle est sa vitesse moyenne ? (au dixième)"],
sol: [M(N(V) + " : " + q + " = " + N(t)) + " min = " + hm(t) + ".", M(N(V) + " \\cdot " + N(rho) + " = " + N(r6(V * rho))) + " kg.", M(Math.floor(tm / 60) + "\\text{ h }" + (tm % 60) + "\\text{ min} = " + N(tm / 60) + "\\text{ h}") + " ; " + M("v = " + d + " : " + N(tm / 60) + " \\approx " + A(d / (tm / 60), 1)) + " km/h."] }; };
const MET = [["aluminium", 2.7], ["fer", 7.9], ["cuivre", 8.9], ["argent", 10.5], ["plomb", 11.3], ["or", 19.3]];
const lingotQ = () => { const mt = pk(MET), a = R.int(4, 10), b = R.int(2, 5), c = R.int(1, 3), V = a * b * c, m = r6(+(mt[1] * V).toFixed(1)), Vq = pk([60, 80, 120, 150]), q = pk([4, 5, 6, 8]);
return { id: "gquot", also: ["vol", "ucomp"], d: 3, titre: "Masse volumique et débit", q: "", parts: ["Un lingot en forme de pavé mesure " + Q(a, "cm") + " sur " + Q(b, "cm") + " sur " + Q(c, "cm") + " et pèse " + Q(m, "g") + ". Calcule sa masse volumique et trouve le métal (" + MET.map((x) => x[0] + " " + String(x[1]).replace(".", ",")).join(", ") + " g/cm³).", "Exprime cette masse volumique en kg/m³.", "Un aquarium de " + Q(Vq, "L") + " est rempli par un tuyau de débit " + Q(q, "L/min") + ". Combien de temps faut-il ? (en min et s)"],
sol: [M("V = " + a + " \\cdot " + b + " \\cdot " + c + " = " + V) + " cm³ ; " + M("\\rho = " + N(m) + " : " + V + " = " + N(r6(m / V))) + " g/cm³ : " + mt[0] + ".", M("1" + un("g/cm^3") + " = 1000" + un("kg/m^3")) + " : " + M(N(r6(m / V * 1000))) + " kg/m³.", M(Vq + " : " + q + " = " + N(r6(Vq / q))) + " min" + (Number.isInteger(Vq / q) ? "." : " = " + Math.floor(Vq / q) + " min " + Math.round((Vq / q - Math.floor(Vq / q)) * 60) + " s.")] }; };


const PB = [
() => { const d = R.int(2, 9), n1 = R.int(3, 5), n2 = n1 + R.int(2, 3); let p, r, t = 0; for (;;) { p = R.int(d + 3, n2 * d + 25); r = (n1 + 1) * p - n2 * (p - d); if (r > 0 && r < p) break; if (++t > 300) return null; } const nm = who(), [obj, f] = pk([["mangas", 0], ["bandes dessinées", 1], ["places de concert", 1], ["livres de poche", 0]]), un1 = f ? "une des " : "un des ";
return { x: "le prix d'" + un1 + obj + " (en CHF)", t: nm + " veut acheter des " + obj + " qui ont " + (f ? "toutes" : "tous") + " le même prix. Pour en acheter " + (n1 + 1) + ", il lui manque " + r + " CHF. Mais si " + (f ? "chacune" : "chacun") + " coûtait " + d + " CHF de moins, son argent lui permettrait d'en acheter exactement " + n2 + ". Quel est le prix d'" + un1 + obj + " ?", eq: (n1 + 1) + "x - " + r + " = " + n2 + "(x - " + d + ")", v: p }; },
() => { const f = R.int(8, 14), dif = R.int(22, 32), k = pk([2, 3]); const yrs = (k * f - f - dif) / (1 - k); if (!Number.isInteger(yrs) || yrs <= 0 || yrs > 30) return null;
return { x: "l'âge actuel de la fille (en années)", t: "Une mère a " + dif + " ans de plus que sa fille. Dans " + yrs + " ans, elle aura " + (k === 2 ? "le double" : "le triple") + " de l'âge de sa fille. Quel âge a la fille aujourd'hui ?", eq: "x + " + dif + " + " + yrs + " = " + k + "(x + " + yrs + ")", v: f }; },
() => { const l = R.int(4, 15), k = R.int(2, 4), m = R.int(1, 5), Lg = k * l - m, Pr = 2 * (l + Lg); if (Lg <= l) return null;
return { x: "la largeur du rectangle (en m)", t: "La longueur d'un rectangle mesure " + m + " m de moins que " + (k === 2 ? "le double" : k === 3 ? "le triple" : "le quadruple") + " de sa largeur. Son périmètre vaut " + Pr + " m. Quelles sont ses dimensions ?", eq: "2(x + " + k + "x - " + m + ") = " + Pr, v: l }; },
() => { const n = R.int(12, 80), k = pk([3, 4, 5]), s = k * n + (k * (k - 1)) / 2;
return { x: "le plus petit des " + k + " nombres", t: "La somme de " + k + " nombres entiers consécutifs vaut " + s + ". Quels sont ces nombres ?", eq: Array.from({ length: k }, (_, i) => (i ? "(x + " + i + ")" : "x")).join(" + ") + " = " + s, v: n }; },
];
const poserQ = () => { const k = R.int(0, PB.length - 1), x = make(PB[k]); return { id: "probeq", d: 3, titre: "Mettre en équation", q: "Identifie l'inconnue, puis pose l'équation qui permet de résoudre le problème (<b>sans la résoudre</b>).<br>« " + x.t + " »", parts: ["L'inconnue " + M("x") + " représente :", "L'équation est :"], sol: [M("x") + " : " + x.x + ".", M(x.eq) + ". (Pour vérifier : la solution est " + M(x.v) + ".)"], chk: [["eq", x.eq.split(" = ")[0], x.eq.split(" = ")[1], { x: x.v }]] }; };
const billetsQ = () => { for (;;) { const N0 = pk([120, 150, 180, 200, 240, 300]), pa0 = pk([14, 15, 16, 18, 20]), pe = pa0 - pk([4, 5, 6, 8]), e = R.int(30, N0 - 30), T = pa0 * (N0 - e) + pe * e; if (e % 5) continue;
return { id: "probeq", also: ["eq1"], d: 3, titre: "Mettre en équation et résoudre", q: "Un " + pk(["cinéma", "musée", "zoo", "théâtre"]) + " a vendu " + N0 + " billets : " + M(pa0) + " CHF pour un adulte, " + M(pe) + " CHF pour un enfant. La recette est de " + M(N(T)) + " CHF.", parts: ["Identifie l'inconnue et pose l'équation.", "Résous-la : combien d'enfants y avait-il ?"],
sol: [M("x") + " = nombre d'enfants ; adultes : " + M(N0 + " - x") + " ; " + M(pa0 + "(" + N0 + " - x) + " + pe + "x = " + N(T)) + ".", M(N(pa0 * N0) + " - " + (pa0 - pe) + "x = " + N(T)) + ", " + M((pa0 - pe) + "x = " + N(pa0 * N0 - T)) + ", " + M("x = " + e) + " : " + e + " enfants (et " + (N0 - e) + " adultes)."],
chk: [["eq", pa0 + "(" + N0 + " - x) + " + pe + "x", T, { x: e }]] }; } };
const deg2Q = () => { if (R.rand() < 0.6) { const w = R.int(3, 12), k = R.int(2, 7), Ar = w * (w + k);
return { id: "probeq2", also: ["eq2fact"], d: 3, titre: "Problème du 2e degré", q: "Un jardin rectangulaire a une longueur de " + Q(k, "m") + " de plus que sa largeur et une aire de " + Q(Ar, "m^2") + ".", parts: ["Pose l'équation (inconnue : la largeur " + M("x") + ").", "Résous-la par factorisation et donne les dimensions du jardin."],
sol: [M("x(x + " + k + ") = " + Ar) + ", soit " + M(P([-Ar, k, 1]) + " = 0") + ".", M("(" + L(1, w + k) + ")(" + L(1, -w) + ") = 0") + " : " + M("x = " + w) + " ou " + M("x = " + -(w + k)) + " (impossible, une longueur est positive). Le jardin mesure " + w + " m sur " + (w + k) + " m."],
chk: [["eq", "x(x + " + k + ")", Ar, { x: w }], ["eq", "(" + L(1, w + k) + ")(" + L(1, -w) + ")", P([-Ar, k, 1])]] }; }
const k = R.int(3, 12); return { id: "probeq2", also: ["eq2"], d: 3, titre: "Problème du 2e degré", q: "Le carré d'un nombre est égal à " + k + " fois ce nombre.", parts: ["Pose l'équation.", "Résous-la par factorisation : quels nombres conviennent ?"], sol: [M("x^2 = " + k + "x") + ", soit " + M("x^2 - " + k + "x = 0") + ".", M("x(x - " + k + ") = 0") + " : " + M(S([0, k])) + ". Les deux nombres conviennent (ne pas diviser par " + M("x") + " : on perdrait 0)."], chk: [["eq", "x^2", k + "x", { x: k }]] }; };
const consecQ = () => { const n = R.int(12, 30), N0 = n * (n + 1), f = R.rand() < 0.5;
return { id: "probeq2", also: ["eq2fact", "factor"], d: 3, titre: "Problème du 2e degré", q: f ? "La somme d'un nombre positif et de son carré vaut " + M(N0) + ". Quel est ce nombre ?" : "Le produit de deux nombres entiers positifs consécutifs vaut " + M(N0) + ". Quels sont ces nombres ?",
parts: ["Pose une équation" + (f ? "." : " (inconnue : le plus petit des deux nombres).") , "Résous-la par factorisation et réponds à la question."],
sol: [M(f ? "x + x^2 = " + N0 : "x(x + 1) = " + N0) + ", soit " + M("x^2 + x - " + N0 + " = 0") + ".", "On cherche deux nombres de produit " + M(-N0) + " et de somme " + M(1) + " : " + M(n + 1) + " et " + M(-n) + ". " + M("(x - " + n + ")(x + " + (n + 1) + ") = 0") + " : " + M("x = " + n) + " ou " + M("x = " + -(n + 1)) + " (refusé, il faut un nombre positif). " + (f ? "Le nombre est " + M(n) + "." : "Les nombres sont " + M(n) + " et " + M(n + 1) + ".")],
chk: [["eq", "x^2 + x", N0, { x: n }], ["eq", "(x - " + n + ")(x + " + (n + 1) + ")", "x^2 + x - " + N0]] }; };


const etangQ = () => { for (;;) { const ad = R.int(6, 15), db = R.int(10, 30), de = R.int(5, 14), ab = ad + db, bc = r6((de * ab) / ad), ac = R.int(20, 45), ae = r6((ac * ad) / ab); if (Math.abs(bc * 10 - Math.round(bc * 10)) > 1e-9 || Math.abs(ae * 100 - Math.round(ae * 100)) > 1e-9) continue;
return { id: "thales", d: 3, titre: "La largeur de l'étang", q: "Pour mesurer la largeur " + M("BC") + " d'un étang, on plante des piquets : " + M("D \\in [AB]") + ", " + M("E \\in [AC]") + " et " + M("(DE) \\parallel (BC)") + ". On mesure " + M("AD = " + ad) + " m, " + M("DB = " + db) + " m, " + M("DE = " + N(de)) + " m et " + M("AC = " + ac) + " m.", fig: FIG.thales([[110, 52, ad + " m"], [80, 124, db + " m"], [150, 70, de + " m"]]), parts: ["Calcule " + M("BC") + ".", "Calcule " + M("AE") + "."],
sol: [M("AB = " + ad + " + " + db + " = " + ab) + " ; Thalès : " + M("\\frac{BC}{DE} = \\frac{AB}{AD}") + ", donc " + M("BC = " + de + " \\cdot \\frac{" + ab + "}{" + ad + "} = " + N(bc)) + " m.", M("\\frac{AE}{AC} = \\frac{AD}{AB}") + ", donc " + M("AE = " + ac + " \\cdot \\frac{" + ad + "}{" + ab + "} = " + N(ae)) + " m."],
chk: [["eq", de + " \\cdot \\frac{" + ab + "}{" + ad + "}", N(bc)], ["eq", ac + " \\cdot \\frac{" + ad + "}{" + ab + "}", N(ae)]] }; } };
const ombreQ = () => { const b = pk([1, 1.2, 1.5, 2]), s = R.int(8, 25) / 10, S0 = R.int(60, 200) / 10, H = (b * S0) / s, p = pk([1.6, 1.7, 1.8]), sp = (p * s) / b;
return { id: "thales", d: 3, titre: "L'arbre et son ombre", q: "Au même moment (rayons du soleil parallèles), un bâton vertical de " + Q(b, "m") + " a une ombre de " + Q(s, "m") + ", et un arbre a une ombre de " + Q(S0, "m") + ".", parts: ["Fais un croquis (configuration de Thalès) et calcule la hauteur de l'arbre (au centimètre près).", "Quelle est, au même moment, la longueur de l'ombre d'une personne de " + Q(p, "m") + " ? (au centimètre)"],
sol: [M("\\frac{H}{" + N(b) + "} = \\frac{" + N(S0) + "}{" + N(s) + "}") + ", donc " + M("H = " + N(b) + " \\cdot \\frac{" + N(S0) + "}{" + N(s) + "} \\approx " + A(H, 2)) + " m.", M(N(p) + " \\cdot \\frac{" + N(s) + "}{" + N(b) + "} \\approx " + A(sp, 2)) + " m."] }; };
const papillonQ = () => { for (;;) { const ca = R.int(3, 9), k = pk([1.5, 2, 2.5, 3]), ce = r6(ca * k), ab = R.int(4, 12), de = r6(ab * k), cb = R.int(3, 10), cd = r6(cb * k); if (ce === ca) continue;
return { id: "thales", d: 3, titre: "Configuration papillon", q: "Les droites " + M("(AE)") + " et " + M("(BD)") + " se coupent en " + M("C") + ", et " + M("(AB) \\parallel (DE)") + ". On sait que " + M("CA = " + ca) + " cm, " + M("CE = " + N(ce)) + " cm, " + M("AB = " + ab) + " cm et " + M("CB = " + cb) + " cm.", parts: ["Calcule " + M("DE") + ".", "Calcule " + M("CD") + "."],
sol: [M("\\frac{DE}{AB} = \\frac{CE}{CA} = \\frac{" + N(ce) + "}{" + ca + "}") + ", donc " + M("DE = " + ab + " \\cdot \\frac{" + N(ce) + "}{" + ca + "} = " + N(de)) + " cm.", M("CD = " + cb + " \\cdot \\frac{" + N(ce) + "}{" + ca + "} = " + N(cd)) + " cm."],
chk: [["eq", ab + " \\cdot \\frac{" + N(ce) + "}{" + ca + "}", N(de)], ["eq", cb + " \\cdot \\frac{" + N(ce) + "}{" + ca + "}", N(cd)]] }; } };
const maquetteQ = () => { const k = pk([20, 25, 40, 50]), H = R.int(3, 12), v = pk([0.8, 1.2, 1.5, 2.4]), Vr = r6((v * k ** 3) / 1000);
return { id: "agrand", also: ["echelle"], d: 3, titre: "La maquette", q: "La maquette d'un monument est à l'échelle " + M("1\\,:\\," + k) + ".", parts: ["Le monument mesure " + Q(H, "m") + " de haut. Quelle est la hauteur de la maquette, en cm ?", "La maquette a un volume de " + Q(v, "dm^3") + ". Quel est le volume du monument, en m³ ?"],
sol: [M(H + un("m") + " = " + H * 100 + un("cm")) + " ; " + M(H * 100 + " : " + k + " = " + N(r6((H * 100) / k))) + " cm.", "Les volumes sont multipliés par " + M(k + "^3 = " + N(k ** 3)) + " : " + M(N(v) + " \\cdot " + N(k ** 3) + " = " + N(r6(v * k ** 3))) + " dm³ " + M("= " + N(Vr)) + " m³."] }; };
const agrandQ = () => { const c = R.int(2, 6), k = pk([1.5, 2.5, 3, 0.5]), V = pk([240, 360, 480]), kr = pk([0.5, 2, 3]);
return { id: "agrand", d: 3, titre: "Agrandir, réduire", q: "", parts: ["Un carré de " + Q(c * c, "cm^2") + " est " + (k < 1 ? "réduit" : "agrandi") + " avec le rapport " + M(N(k)) + ". Calcule le côté et l'aire du nouveau carré.", "Une boîte de " + Q(V, "cm^3") + " est " + (kr < 1 ? "réduite" : "agrandie") + " avec le rapport " + M(N(kr)) + ". Calcule le volume de la nouvelle boîte."],
sol: ["Côté : " + M(c + " \\cdot " + N(k) + " = " + N(c * k)) + " cm ; aire : " + M(c * c + " \\cdot " + N(k) + "^2 = " + N(r6(c * c * k * k))) + " cm² (les aires sont multipliées par " + M("k^2") + ").", M(V + " \\cdot " + N(kr) + "^3 = " + N(r6(V * kr ** 3))) + " cm³ (les volumes sont multipliés par " + M("k^3") + ")."] }; };


const tenteCubeQ = () => { const t = pk([[12, 5, 13], [24, 7, 25], [15, 8, 17], [20, 15, 25], [16, 12, 20], [12, 9, 15], [9, 12, 15], [8, 6, 10]]), hb = t[0], h = t[1], ap = t[2], a = 2 * hb, V = a ** 3, H = a + h, Sf = 4 * a * a + 2 * a * ap;
return { id: "airepyr", also: ["pythfig", "volcomp"], d: 3, titre: "La tente", q: "Une tente est formée d'un cube surmonté d'un toit en forme de pyramide régulière à base carrée. Les quatre parois et le toit sont en tissu (pas le sol). La tente mesure " + Q(H, "dm") + " de haut et le volume du cube est de " + Q(V, "dm^3") + ".",
parts: ["Calcule l'arête du cube.", "Calcule la hauteur du toit, puis la hauteur d'une face triangulaire du toit.", "Calcule l'aire de tissu nécessaire pour cette tente."],
sol: [M("a = \\sqrt[3]{" + N(V) + "} = " + a) + " dm.", "Toit : " + M(H + " - " + a + " = " + h) + " dm. La hauteur du toit, la moitié de l'arête et la hauteur d'une face forment un triangle rectangle : " + M("\\sqrt{" + h + "^2 + " + hb + "^2} = \\sqrt{" + (h * h + hb * hb) + "} = " + ap) + " dm.", "Parois : " + M("4 \\cdot " + a + "^2 = " + N(4 * a * a)) + " ; toit : " + M("4 \\cdot \\frac{" + a + " \\cdot " + ap + "}{2} = " + N(2 * a * ap)) + ". Tissu : " + M(N(Sf)) + " dm²."],
chk: [["eq", "\\sqrt[3]{" + V + "}", a], ["eq", "\\sqrt{" + h + "^2 + " + hb + "^2}", ap], ["eq", "4 \\cdot " + a + "^2 + 4 \\cdot \\frac{" + a + " \\cdot " + ap + "}{2}", Sf]] }; };

const rsimp = (n) => { let k = 1; for (let i = 2; i * i <= n; i++) while (n % (i * i) === 0) { n /= i * i; k *= i; } return n === 1 ? String(k) : (k === 1 ? "" : k) + "\\sqrt{" + n + "}"; };
const tentePaveQ = () => { const c = pk([4, 6, 8]), w = pk([2, 2.5, 3]), h = pk([1, 2, 3]), n1 = h * h + (c * c) / 2, n2 = h * h + (c * c) / 4, V = c * c * w + (c * c * h) / 3, AB = Math.sqrt(h * h + (c * c) / 2), ap = Math.sqrt(h * h + (c * c) / 4), At = 2 * c * ap;
return { id: "airepyr", also: ["volcomp", "pythfig", "solides"], d: 3, titre: "La tente de fête", q: "Une tente de fête est formée d'un pavé droit à base carrée de " + Q(c, "m") + " de côté et de " + Q(w, "m") + " de haut, surmonté d'un toit pyramidal régulier de " + Q(h, "m") + " de haut (le sommet " + M("A") + " est à la verticale du centre de la base).",
parts: ["Nomme précisément, en toutes lettres, les deux solides qui composent cette tente.", "Calcule le volume de la tente (au centième de m³).", "Calcule la longueur d'une arête du toit, du sommet " + M("A") + " à un coin : " + VX("rac", "au centimètre près") + ".", "Calcule l'aire totale des faces triangulaires du toit : " + VX("rac", "au centième de m²") + "."],
sol: ["Un parallélépipède rectangle (pavé droit) à base carrée et une pyramide régulière à base carrée. Orthographe exacte : « parallélépipède » (trois é, « pipède »), « pyramide » (un y) ; une faute compte.", M(N(c) + "^2 \\cdot " + N(w) + " + \\frac{" + N(c) + "^2 \\cdot " + N(h) + "}{3} \\approx " + A(V, 2)) + " m³.", "La demi-diagonale de la base vaut " + M("\\frac{" + N(c) + "\\sqrt{2}}{2}") + ", et son carré " + M(N(r6((c * c) / 2))) + " : " + M("\\sqrt{" + N(h) + "^2 + " + N(r6((c * c) / 2)) + "} = \\sqrt{" + n1 + "}" + (rsimp(n1) !== "\\sqrt{" + n1 + "}" ? " = " + rsimp(n1) : "")) + " m (valeur exacte), " + M("\\approx " + A(AB, 2)) + " m.", "Hauteur d'une face : " + M("\\sqrt{" + N(h) + "^2 + " + N(c / 2) + "^2} = \\sqrt{" + n2 + "}" + (rsimp(n2) !== "\\sqrt{" + n2 + "}" ? " = " + rsimp(n2) : "")) + " ; aire : " + M("4 \\cdot \\frac{" + N(c) + " \\cdot " + rsimp(n2) + "}{2} = " + (/sqrt/.test(rsimp(n2)) ? (2 * c * (+(rsimp(n2).split("\\")[0]) || 1)) + "\\sqrt{" + rsimp(n2).match(/sqrt\{(\d+)\}/)[1] + "}" : N(2 * c * +rsimp(n2)))) + " m² (valeur exacte), " + M("\\approx " + A(At, 2)) + " m² (sans arrondi intermédiaire)."],
chk: [["eq", rsimp(n1), A(AB, 9)], ["eq", N(2 * c) + "\\cdot " + rsimp(n2), A(At, 9)], ["eq", "\\sqrt{" + N(h) + "^2 + (\\frac{" + N(c) + "\\sqrt{2}}{2})^2}", "\\sqrt{" + N(h) + "^2 + " + N(r6((c * c) / 2)) + "}"]] }; };
const sablierQ = () => { const D = pk([4, 6, 8]), H = pk([9, 12, 15, 18]), r = D / 2, k = pk([[1, 2], [2, 3], [1, 3]]), cv = qr(r * r * H, 6), sab = qr(r * r * H, 3), sand = qm(cv, [k[0] ** 3, k[1] ** 3]), pi = (q) => (q[1] === 1 ? (q[0] === 1 ? "" : q[0]) : qt(q)) + "\\pi";
return { id: "volcone", also: ["agrand", "volcomp"], d: 3, titre: "Le sablier", q: "On modélise un sablier par deux cônes identiques de même sommet " + M("S") + ", dont la base a un diamètre de " + Q(D, "cm") + ". Le sablier est contenu exactement dans un cylindre de " + Q(H, "cm") + " de haut, de même base que les cônes.",
parts: ["Calcule la valeur exacte du volume du sablier (les deux cônes), en cm³.", "Quelle fraction du volume du cylindre le sablier occupe-t-il ?", "Au départ, le sable est dans le cône du haut (pointe en bas) : il forme un petit cône de sommet " + M("S") + ", dont la hauteur vaut les " + M(qt(k)) + " de celle du cône. Calcule le volume de sable : valeur exacte, puis au centième de cm³."],
sol: ["Chaque cône a un rayon de " + M(r) + " cm et une hauteur de " + M(N(H / 2)) + " cm : " + M("2 \\cdot \\frac{\\pi \\cdot " + r + "^2 \\cdot " + N(H / 2) + "}{3} = " + pi(sab)) + " cm³.", "Cylindre : " + M("\\pi \\cdot " + r + "^2 \\cdot " + H + " = " + r * r * H + "\\pi") + " ; " + M("\\frac{" + pi(sab) + "}{" + r * r * H + "\\pi} = \\frac{1}{3}") + " : le sablier occupe le tiers du cylindre.", "Le petit cône est une réduction de rapport " + M(qt(k)) + " : son volume est multiplié par " + M("\\left(" + qt(k) + "\\right)^3 = " + qt([k[0] ** 3, k[1] ** 3])) + ". " + M(qt([k[0] ** 3, k[1] ** 3]) + " \\cdot " + pi(cv) + " = " + pi(sand) + " \\approx " + A((Math.PI * sand[0]) / sand[1], 2)) + " cm³."],
chk: [["eq", "2 \\cdot \\frac{π \\cdot " + r + "^2 \\cdot " + H / 2 + "}{3}", pi(sab)], ["eq", "\\frac{π \\cdot " + r + "^2 \\cdot " + (H / 2) * k[0] / k[1] + "}{3} \\cdot " + qt(k) + "^2", pi(sand)]] }; };
const bagueQ = () => { const D = pk([18, 20, 22]), dd = D - pk([2, 4]), h = pk([3, 4, 5]), pr = pk([0.5, 0.4, 0.8]), R1 = D / 2, R2 = dd / 2, Ab = 2 * Math.PI * (R1 * R1 - R2 * R2), Ae = 2 * Math.PI * R1 * h, Ai = 2 * Math.PI * R2 * h, At = Ab + Ae + Ai, cost = Math.ceil(At * pr);
return { id: "airelat", also: ["volcomp"], d: 3, titre: "La bague", q: "Une bague est un cylindre creux : diamètre extérieur " + Q(D, "mm") + ", diamètre intérieur " + Q(dd, "mm") + ", hauteur " + Q(h, "mm") + ". On la recouvre d'or sur toutes ses faces ; recouvrir " + M("1" + un("mm^2")) + " coûte " + M(N(pr)) + " CHF.", parts: ["Fais un croquis et calcule l'aire totale à recouvrir (valeur exacte avec " + M("\\pi") + ", puis au centième).", "Combien coûte la dorure ? Calcule-la à partir de la valeur exacte de l'aire, puis arrondis au franc supérieur."],
sol: ["Deux couronnes : " + M("2\\pi(" + N(R1) + "^2 - " + N(R2) + "^2) = " + N(r6(2 * (R1 * R1 - R2 * R2))) + "\\pi") + " ; face extérieure : " + M("2\\pi \\cdot " + N(R1) + " \\cdot " + h + " = " + N(2 * R1 * h) + "\\pi") + " ; face intérieure : " + M("2\\pi \\cdot " + N(R2) + " \\cdot " + h + " = " + N(2 * R2 * h) + "\\pi") + ". Total : " + M(N(r6(At / Math.PI)) + "\\pi \\approx " + A(At, 2)) + " mm².", M(N(r6(At / Math.PI)) + "\\pi \\cdot " + N(pr) + " \\approx " + A(At * pr, 2)) + " : " + cost + " CHF (au franc supérieur ; calcul fait avec la valeur exacte)."] }; };
const crayonQ = () => { const r = pk([3, 3.5, 4]), T = pk([150, 160, 175, 180]), l = R.int(15, 25), h0 = T - l, V = Math.round(Math.PI * r * r * (h0 + l / 3)), q0 = V / (Math.PI * r * r), h = (3 * q0 - T) / 2, Al = 2 * Math.PI * r * h,
hX = "h = " + (Number.isInteger(2 * r * r) ? ((q) => "\\frac{" + N(q[0]) + "}{" + (q[1] === 1 ? "" : q[1]) + "\\pi}")(qr(3 * V, 2 * r * r)) : "\\frac{3 \\cdot " + N(V) + "}{" + N(2 * r * r) + "\\pi}") + " - \\frac{" + T + "}{2}", AlX = (Number.isInteger(3 * V / r) ? N(3 * V / r) : Number.isInteger(r) ? ((q) => "\\frac{" + N(q[0]) + "}{" + q[1] + "}")(qr(3 * V, r)) : "\\frac{3 \\cdot " + N(V) + "}{" + N(r) + "}") + " - " + N(r * T) + "\\pi";
return { id: "volcomp", also: ["volcone", "eq1", "airelat"], d: 3, titre: "Le crayon", q: "Un crayon neuf est formé d'un cylindre de " + Q(2 * r, "mm") + " de diamètre, prolongé par une pointe en forme de cône de même diamètre. Il mesure " + Q(T, "mm") + " de long en tout et son volume est de " + Q(V, "mm^3") + ".",
parts: ["Nomme, en toutes lettres, les deux solides qui composent ce crayon.", "Calcule la longueur " + M("h") + " de la partie cylindrique : " + VX("pi", "au millimètre près") + ".", "Calcule l'aire latérale de la partie cylindrique : " + VX("pi", "au mm² près") + ", avec la valeur exacte de " + M("h") + "."],
sol: ["Un cylindre et un cône. Orthographe exacte : « cylindre » (un y), « cône » (accent circonflexe) ; une faute compte.", "Le cône a pour hauteur " + M(T + " - h") + " : " + M("\\pi \\cdot " + N(r) + "^2 \\cdot h + \\frac{\\pi \\cdot " + N(r) + "^2 \\cdot (" + T + " - h)}{3} = " + N(V)) + ". On divise par " + M("\\pi \\cdot " + N(r) + "^2") + " : " + M("h + \\frac{" + T + " - h}{3} = \\frac{" + N(V) + "}{" + N(r * r) + "\\pi}") + ", donc " + M("\\frac{2h + " + T + "}{3} = \\frac{" + N(V) + "}{" + N(r * r) + "\\pi}") + " et " + M(hX + " \\approx " + A(h, 0)) + " mm.", M("2\\pi \\cdot " + N(r) + " \\cdot h = " + AlX + " \\approx " + A(Al, 0)) + " mm² (on remplace " + M("h") + " par sa valeur exacte)."],
chk: [["eq", hX.slice(4), A(h, 9)], ["eq", AlX, A(Al, 9)], ["eq", "π \\cdot " + N(r) + "^2 \\cdot x + \\frac{π \\cdot " + N(r) + "^2 \\cdot (" + T + " - x)}{3}", V, { x: h }]] }; };
const cornetQ = () => { const r = R.int(2, 4), h = R.int(8, 12), kc = (r * r * h) / 3, kb = (2 * r ** 3) / 3, k = kc + kb, Ad = 2 * r * r;
return { id: "volcone", also: ["volcomp"], d: 3, titre: "Le cornet de glace", q: "Un cornet de glace est un cône de rayon " + Q(r, "cm") + " et de hauteur " + Q(h, "cm") + ", surmonté d'une demi-boule de glace de même rayon.", parts: ["Calcule le volume total : valeur exacte (avec " + M("\\pi") + "), puis au centième.", "Calcule l'aire de la surface de la demi-boule (sans le disque) : " + VX("pi", "au centième") + "."],
sol: ["Cône : " + M("\\frac{\\pi \\cdot " + r * r + " \\cdot " + h + "}{3} = " + qt(qr(3 * kc, 3)) + "\\pi") + " ; demi-boule : " + M("\\frac{1}{2} \\cdot \\frac{4}{3}\\pi \\cdot " + r ** 3 + " = " + qt(qr(3 * kb, 3)) + "\\pi") + ". Total : " + M(qt(qr(Math.round(3 * k), 3)) + "\\pi \\approx " + A(k * Math.PI, 2)) + " cm³.", M("\\frac{4\\pi r^2}{2} = 2\\pi \\cdot " + r * r + " = " + Ad + "\\pi \\approx " + A(Ad * Math.PI, 2)) + " cm²."],
chk: [["eq", qt(qr(Math.round(3 * k), 3)) + "\\pi", A(k * Math.PI, 9)], ["eq", Ad + "\\pi", A(Ad * Math.PI, 9)]] }; };


const bacQ = () => { for (;;) { const a = pk([5, 6, 8, 10, 12]), p = pk([80, 85, 90, 95]), r = pk([1.5, 2, 2.5, 3, 3.5, 4]), Vw = (a ** 3 * p) / 100, free = a ** 3 - Vw, Vb = (4 / 3) * Math.PI * r ** 3, Vq = qr((2 * r) ** 3, 6); if (2 * r > (a * p) / 100 || Math.abs(Vb - free) < 2) continue; const over = Vb > free;
return { id: "volmanq", also: ["sphere", "pct", "vol"], d: 3, titre: "Le bac et la boule", q: "Un bac cubique d'arête " + Q(a, "cm") + " est rempli d'eau à " + p + " % de sa capacité. On y plonge une boule en plomb de " + Q(r, "cm") + " de rayon (elle coule au fond).",
parts: ["Calcule le volume d'eau et le volume encore libre dans le bac.", "Calcule le volume de la boule : " + VX("pi", "au dixième de cm³") + ".", "L'eau déborde-t-elle ? Si oui, quel volume d'eau déborde ; sinon, quel volume reste libre ? (valeur exacte, puis au dixième)"],
sol: ["Bac : " + M(a + "^3 = " + N(a ** 3)) + " cm³ ; eau : " + M(N(a ** 3) + " \\cdot " + N(p / 100) + " = " + N(Vw)) + " cm³ ; libre : " + M(N(a ** 3) + " - " + N(Vw) + " = " + N(free)) + " cm³.", M("\\frac{4}{3}\\pi \\cdot " + N(r) + "^3 = " + piq(Vq)) + " cm³ (valeur exacte), " + M("\\approx " + A(Vb, 1)) + " cm³.", over ? "<b>Oui</b> : " + M(A(Vb, 1) + " > " + N(free)) + " ; il déborde " + M(piq(Vq) + " - " + N(free) + " \\approx " + A(Vb - free, 1)) + " cm³." : "<b>Non</b> : " + M(A(Vb, 1) + " < " + N(free)) + " ; il reste " + M(N(free) + " - " + piq(Vq) + " \\approx " + A(free - Vb, 1)) + " cm³ de libre."],
chk: [["eq", N(a) + "^3 \\cdot " + N(p / 100), N(Vw)], ["eq", "\\frac{4}{3}π \\cdot " + N(r) + "^3", piq(Vq)], ["eq", over ? piq(Vq) + " - " + N(free) : N(free) + " - " + piq(Vq), A(over ? Vb - free : free - Vb, 9)]] }; } };
const verreQ = () => { for (;;) { const h = pk([8, 9, 10, 12]), f = pk([[3, 4], [2, 3], [4, 5], [3, 5]]), T = R.int(60, 250), V = (T * f[0]) / f[1]; if (!Number.isInteger(V)) continue; const r = Math.sqrt((3 * T) / (Math.PI * h)), hw = h * Math.cbrt(f[0] / f[1]); if (2 * r < 4 || 2 * r > 10) continue;
return { id: "volcone", also: ["volmanq", "agrand", "fracmul"], d: 3, titre: "Le verre conique", q: "Un verre a la forme d'un cône (pointe en bas) de " + Q(h, "cm") + " de haut. On y verse " + Q(V, "cm^3") + " d'eau : le verre est alors rempli aux " + M(qt(f)) + " de sa capacité.",
parts: ["Calcule la capacité du verre.", "Calcule le diamètre du verre : " + VX("pirac", "au millimètre près") + ".", "L'eau forme un petit cône, réduction du verre. Calcule la hauteur de l'eau : " + VX("rac", "au millimètre près") + ". Est-ce les " + M(qt(f)) + " de la hauteur du verre ?"],
sol: [M(V + " : " + qt(f) + " = " + V + " \\cdot " + qt([f[1], f[0]]) + " = " + T) + " cm³.", M("\\frac{\\pi r^2 \\cdot " + h + "}{3} = " + T) + ", donc " + M("r = \\sqrt{\\frac{3 \\cdot " + T + "}{" + h + "\\pi}} \\approx " + A(r, 3)) + " cm et " + M("d = 2\\sqrt{\\frac{3 \\cdot " + T + "}{" + h + "\\pi}} \\approx " + A(2 * r, 1)) + " cm (valeur exacte, puis au millimètre).", "Le volume est multiplié par " + M(qt(f) + " = k^3") + ", donc " + M("k = \\sqrt[3]{" + qt(f) + "} \\approx " + A(Math.cbrt(f[0] / f[1]), 3)) + " et la hauteur de l'eau vaut " + M(h + " \\cdot \\sqrt[3]{" + qt(f) + "} \\approx " + A(hw, 1)) + " cm : <b>non</b>, c'est plus que les " + M(qt(f)) + " de " + M(h) + " cm (" + M(qt(qr(h * f[0], f[1])) + ((h * f[0]) % f[1] ? " \\approx " + A((h * f[0]) / f[1], 2) : "")) + " cm)."],
chk: [["eq", "\\frac{π \\cdot (" + A(r, 9) + ")^2 \\cdot " + h + "}{3}", T], ["eq", "2\\sqrt{\\frac{3 \\cdot " + T + "}{" + h + "\\pi}}", A(2 * r, 9)], ["eq", h + " \\cdot \\sqrt[3]{" + qt(f) + "}", A(hw, 9)]] }; } };
const bouleCylQ = () => { const Vb = pk([1500, 2000, 2500, 3000, 4000]), p = pk([20, 25, 30, 40]), r = Math.cbrt((3 * Vb) / (4 * Math.PI)), Vc = (Vb * (100 - p)) / 100, hh = Vc / (Math.PI * r * r), cf = qr(4 * (100 - p), 300), hX = (cf[0] === cf[1] ? "" : qt(cf)) + "\\sqrt[3]{\\frac{3 \\cdot " + N(Vb) + "}{4\\pi}}";
return { id: "volmanq", also: ["sphere", "pct", "formule"], d: 3, titre: "La boule et le cylindre", q: "Une boule et un cylindre ont le même rayon. Le volume de la boule est de " + Q(Vb, "mm^3") + " ; celui du cylindre est inférieur de " + p + " % à celui de la boule.",
parts: ["Calcule le rayon de la boule : " + VX("pirac", "au centième de mm") + ".", "Calcule le volume du cylindre.", "Calcule la hauteur du cylindre : " + VX("pirac", "au centième de mm") + ", sans arrondi intermédiaire."],
sol: [M("\\frac{4}{3}\\pi r^3 = " + N(Vb)) + ", donc " + M("r = \\sqrt[3]{\\frac{3 \\cdot " + N(Vb) + "}{4\\pi}} \\approx " + A(r, 2)) + " mm.", M(N(Vb) + " \\cdot " + N((100 - p) / 100) + " = " + N(Vc)) + " mm³.", M("h = \\frac{" + N(Vc) + "}{\\pi r^2}") + " ; comme " + M(N(Vc) + " = " + N((100 - p) / 100) + " \\cdot \\frac{4}{3}\\pi r^3") + ", " + M("h = " + (cf[0] === cf[1] ? "" : qt(cf) + " \\cdot ") + "r = " + hX + " \\approx " + A(hh, 2)) + " mm (avec " + M("r") + " en mémoire, pas " + M(A(r, 2)) + ")."],
chk: [["eq", "\\sqrt[3]{\\frac{3 \\cdot " + N(Vb) + "}{4\\pi}}", A(r, 9)], ["eq", hX, A(hh, 9)], ["eq", "\\frac{4}{3}π \\cdot (" + A(r, 9) + ")^3", N(Vb)], ["eq", "π \\cdot (" + A(r, 9) + ")^2 \\cdot " + A(hh, 9), N(Vc)]] }; };
const puitsQ = () => { for (;;) { const r = pk([0.5, 0.6, 0.75, 0.8, 1]), p = pk([40, 60, 75, 80]), Dp = R.int(60, 200) / 10, V = +((p / 100) * Math.PI * r * r * Dp).toFixed(1); if (V < 1) continue; const Ct = V / (p / 100), D = Ct / (Math.PI * r * r), q = pk([50, 80, 100, 120]), t = (V * 1000) / q;
return { id: "volmanq", also: ["pct", "gquot", "vol"], d: 3, titre: "Le puits", q: "Un puits cylindrique a un rayon de " + Q(r, "m") + ". Il contient actuellement " + Q(V, "m^3") + " d'eau, ce qui représente " + p + " % de sa capacité.",
parts: ["Calcule la capacité totale du puits.", "Calcule la profondeur du puits : " + VX("pi", "au centimètre près") + ".", "Une pompe vide le puits avec un débit de " + Q(q, "L/min") + ". Combien de temps faut-il pour pomper toute l'eau ? (en h et min)"],
sol: [M(N(V) + " : " + N(p / 100) + (Math.abs(Ct - r6(Ct)) < 1e-9 ? " = " + N(r6(Ct)) : " \\approx " + A(Ct, 3))) + " m³.", M("P = \\frac{" + N(V) + " : " + N(p / 100) + "}{\\pi \\cdot " + N(r) + "^2} = \\frac{" + N(V) + "}{" + N(r6((p / 100) * r * r)) + "\\pi} \\approx " + A(D, 2)) + " m.", M(N(V) + un("m^3") + " = " + N(V * 1000) + un("L")) + " ; " + M(N(V * 1000) + " : " + q + (Math.abs(t - Math.round(t)) < 1e-9 ? " = " : " \\approx ") + A(t, 0)) + " min" + (t >= 60 ? " = " + hm(Math.round(t)) : "") + "."],
chk: [["eq", "π \\cdot " + N(r) + "^2 \\cdot " + A(D, 9) + " \\cdot " + N(p / 100), N(V)], ["eq", "\\frac{" + N(V) + "}{" + N(r6((p / 100) * r * r)) + "\\pi}", A(D, 9)]] }; } };
const dessertQ = () => { const h = pk([8, 9, 10, 12]), D = pk([6, 7, 7.5, 8]), f = pk([[2, 9], [1, 4], [1, 3], [3, 8]]), r = D / 2, Vt = (Math.PI * r * r * h) / 3, Vm = Vt * (1 - f[0] / f[1]), hc = h * Math.cbrt(f[0] / f[1]), Vtq = qr(Math.round(2 * D) ** 2 * h, 48) , Vmq = qm(qs([1, 1], f), Vtq);
return { id: "volcone", also: ["fracmul", "agrand"], d: 3, titre: "La coupe de dessert", q: "Un dessert est servi dans une coupe conique (pointe en bas) de " + Q(h, "cm") + " de haut et de " + Q(D, "cm") + " de diamètre. Au fond, un coulis de fruits occupe les " + M(qt(f)) + " du volume de la coupe ; le reste est rempli de mousse.",
parts: ["Calcule le volume de la coupe : " + VX("pi", "au dixième de cm³") + ".", "Calcule le volume de mousse : " + VX("pi", "au dixième de cm³") + ".", "Le coulis forme un petit cône, réduction de la coupe. Calcule la hauteur de la couche de coulis : " + VX("rac", "au millimètre près") + "."],
sol: [M("\\frac{\\pi \\cdot " + N(r) + "^2 \\cdot " + h + "}{3} = " + piq(Vtq) + " \\approx " + A(Vt, 1)) + " cm³.", "La mousse occupe " + M("1 - " + qt(f) + " = " + qt(qs([1, 1], f))) + " du volume : " + M(qt(qs([1, 1], f)) + " \\cdot " + piq(Vtq) + " = " + piq(Vmq) + " \\approx " + A(Vm, 1)) + " cm³.", "Volume multiplié par " + M(qt(f) + " = k^3") + " : " + M("k = \\sqrt[3]{" + qt(f) + "}") + " ; hauteur : " + M(h + " \\cdot \\sqrt[3]{" + qt(f) + "} \\approx " + A(hc, 1)) + " cm."],
chk: [["eq", "\\frac{π \\cdot (" + A(r * Math.cbrt(f[0] / f[1]), 9) + ")^2 \\cdot " + A(hc, 9) + "}{3}", A(Vt * f[0] / f[1], 9)], ["eq", "\\frac{π \\cdot " + N(r) + "^2 \\cdot " + h + "}{3}", piq(Vtq)], ["eq", piq(Vmq), A(Vm, 9)], ["eq", h + " \\cdot \\sqrt[3]{" + qt(f) + "}", A(hc, 9)]] }; };


const SLOTS = [
{ p: 1, n: 1, forms: [calcQ(["a", "r1", "r3"]), calcQ(["b", "r2", "r5"]), calcQ(["e", "r4", "r6"]), calcQ(["f", "r7", "r2"]), calcQ(["d", "r6", "r1"])] },
{ p: 1, n: 1, forms: [devQ(["d1", "d3", "d4"]), devQ(["d2", "d5", "d4"]), devQ(["d6", "d1", "d3"]), devQ(["d5", "d3", "d2"])] },
{ p: 1, n: 2, forms: [factQ(["f3", "f8", "f7", "f9"]), factQ(["f2", "f5", "f12", "f11"]), factQ(["f1", "f7", "f12", "f4"]), factQ(["f0", "f8", "f5", "f10"])] },
{ p: 1, n: 2, forms: [racX, racComp, intrusQ, sciQ, racC] },
{ p: 1, n: 2, forms: [verifQ, identQ, formQ, eq2Q] },
{ p: 1, n: 3, forms: [cadreQ, carreQ, piscineQ, conePyrQ] },
{ p: 1, n: 3, forms: [progQ, periQ, carresQ, carreParfQ] },
{ p: 2, n: 1, forms: [resQ, res2Q, res3Q] },
{ p: 2, n: 1, forms: [pythQcm, recipQ, hauteurQ, poteauQ, terrainQ] },
{ p: 2, n: 2, forms: [losangeQ, sciCtxQ, unitesQ, citerneQ, lingotQ] },
{ p: 2, n: 2, forms: [poserQ, billetsQ, deg2Q, consecQ] },
{ p: 2, n: 2, forms: [etangQ, ombreQ, papillonQ, maquetteQ, agrandQ] },
{ p: 2, n: 3, forms: [tenteCubeQ, tentePaveQ, sablierQ, bagueQ, crayonQ, cornetQ] },
{ p: 2, n: 3, forms: [bacQ, verreQ, bouleCylQ, puitsQ, dessertQ] },
];
const LV = { 1: ["★", "Niveau 1 · application directe"], 2: ["★★", "Niveau 2 · enchaînements"], 3: ["★★★", "Niveau 3 · problèmes"] };
const V = 2;
const seed = () => Math.floor(Math.random() * 46655) + 1;

function plan(prev) {
return SLOTS.map((s, i) => { let f = Math.floor(Math.random() * s.forms.length); if (prev && s.forms.length > 1 && prev[i] && prev[i].f === f) f = (f + 1 + Math.floor(Math.random() * (s.forms.length - 1))) % s.forms.length; return { s: i, f, seed: seed() }; });
}
function build(it) { R.seed(it.seed); const q = SLOTS[it.s].forms[it.f](); return Object.assign({ p: SLOTS[it.s].p, n: SLOTS[it.s].n, slot: it.s }, q); }
return { SLOTS, LV, V, plan, build };
})();


let evcBack = "test";
function evacomNew() {
const E = state.evacom || {};
state.evacom = { v: EVACOM.V, items: EVACOM.plan(E.v === EVACOM.V ? E.items : null), date: day(), done: null, runs: (E.runs || []).slice(-20) };
save();
}
function evacomQs() { return state.evacom.items.map((it) => EVACOM.build(it)); }

const evcLvH = (qs, i) => (i === 0 || qs[i - 1].p !== qs[i].p || qs[i - 1].n !== qs[i].n ? `<h4 class="evc-lv-h"><span class="evc-st">${EVACOM.LV[qs[i].n][0]}</span> ${EVACOM.LV[qs[i].n][1]}</h4>` : "");
function screenEvacom(fresh) {
if (!evacomOk()) return screenHome();
if (typeof homeTab !== "undefined" && (homeTab === "test" || homeTab === "prog")) evcBack = homeTab;
if (fresh || !evacomCur() || state.evacom.done) evacomNew();
const qs = evacomQs();
const qHtml = (x, k) => `${evcLvH(qs, k)}<div class="mock-q"><b>Question ${k + 1} · ${x.titre} <span class="evc-st">${EVACOM.LV[x.n][0]}</span></b>${x.q ? `<div>${x.q}</div>` : ""}${x.fig ? `<div class="figwrap">${x.fig}</div>` : ""}
    ${x.parts && x.parts.length ? `<ol type="a" class="mock-parts">${x.parts.map((p) => `<li>${p}<div class="mock-space"></div></li>`).join("")}</ol>` : '<div class="mock-space"></div>'}</div>`;
const part = (p) => qs.map((x, k) => (x.p === p ? qHtml(x, k) : "")).join("");
h(`<div class="mock-head">${brand}<div class="eyebrow">Sujet blanc · évaluation bilan de 11e · 95 minutes</div><h2>Évaluation bilan blanche</h2>
  <p class="small muted">Partie 1 : 50 min, sans calculatrice · Partie 2 : 45 min, calculatrice autorisée</p></div>
  <div class="card flat"><ul class="small evc-rules"><li>Fais-le sur une feuille, en temps réel, sans regarder tes cours : à l'épreuve, <b>pas d'aide-mémoire</b>, les formules doivent être sues. Matériel : une règle graduée.</li>
    <li>Dans chaque partie, les questions vont du niveau <b>★</b> (application directe) au niveau <b>★★</b> (plusieurs étapes à enchaîner), puis <b>★★★</b> (problèmes aussi exigeants que l'évaluation bilan, parfois plus).</li>
    <li>Les raisonnements et les calculs doivent figurer sur la feuille ; une réponse sans justification ne vaut rien ; les fausses égalités et les erreurs d'écriture sont sanctionnées.</li>
    <li>Partie 2 : utilise la touche π de ta calculatrice et garde les valeurs exactes jusqu'au bout (pas d'arrondi intermédiaire). Quand c'est demandé, donne <b>d'abord la valeur exacte</b> (avec π ou √), <b>puis la valeur approchée</b> à la précision indiquée.</li>
    <li>Le vocabulaire mathématique (noms des solides, des théorèmes…) doit être écrit sans faute : une faute d'orthographe compte comme une erreur.</li>
    <li><b>Ce n'est pas une évaluation</b> : pas de note, personne d'autre que toi ne voit le résultat. Sujet préparé pour la section LS.</li></ul></div>
  <section class="mock-part"><h3>Partie 1 · 50 minutes · sans calculatrice</h3>${part(1)}<p class="small muted evc-end">Fin de la partie 1 : range ta feuille, prends ta calculatrice.</p></section>
  <section class="mock-part"><h3>Partie 2 · 45 minutes · calculatrice autorisée</h3>${part(2)}<p class="small muted evc-end">Fin de l'épreuve.</p></section>
  <div class="stack no-print">
    <button class="btn-primary btn-big" id="corr">J'ai fini : voir le corrigé</button>
    <div class="row"><button class="btn-primary" id="print">🖨 Imprimer / PDF</button><button class="btn-ghost" id="again">Un autre sujet</button><button class="btn-ghost" id="back">Retour</button></div>
  </div>`);
document.getElementById("corr").onclick = screenEvacomCorr;
document.getElementById("print").onclick = () => window.print();
document.getElementById("again").onclick = () => screenEvacom(true);
document.getElementById("back").onclick = () => { homeTab = evcBack; screenHome(); };
}
function screenEvacomCorr() {
const qs = evacomQs(), marks = qs.map(() => null);
h(`${brand}<div class="eyebrow">Évaluation bilan blanche · corrigé</div><h2>Corrige-toi</h2>
  <p class="small muted">Compare avec ta feuille, question par question. <b>À moitié</b> : la démarche est juste mais il y a une erreur de calcul, ou il manque une justification, une unité, l'arrondi demandé.</p>
  <div class="mock-list">${qs.map((x, i) => `${i === 0 || qs[i - 1].p !== x.p ? `<h3>${x.p === 1 ? "Partie 1 · sans calculatrice" : "Partie 2 · calculatrice"}</h3>` : ""}${evcLvH(qs, i)}<div class="mock-q card flat"><b>Question ${i + 1} · ${x.titre} <span class="evc-st">${EVACOM.LV[x.n][0]}</span></b>
    ${x.q ? `<div class="small">${x.q}</div>` : ""}
    <div class="rule"><b>Corrigé</b>${x.parts && x.parts.length ? `<ol type="a" class="mock-parts">${x.sol.map((s) => `<li>${s}</li>`).join("")}</ol>` : " · " + x.sol.join(" ")}</div>
    <div class="seg mock-mark" data-i="${i}"><button type="button" data-v="1">✓ Juste</button><button type="button" data-v="0.5">½ À moitié</button><button type="button" data-v="0">✗ Faux</button></div></div>`).join("")}</div>
  <p class="small muted" id="merr"></p>
  <button class="btn-primary btn-big" id="valid">Valider ma correction</button>
  <button class="btn-ghost" id="back">Revenir au sujet</button>`);
app.querySelectorAll(".mock-mark").forEach((g) => g.querySelectorAll("button").forEach((b) => (b.onclick = () => {
marks[+g.dataset.i] = +b.dataset.v; g.querySelectorAll("button").forEach((y) => y.setAttribute("aria-pressed", y === b));
})));
document.getElementById("back").onclick = () => screenEvacom();
document.getElementById("valid").onclick = () => {
const miss = marks.findIndex((m) => m === null);
if (miss >= 0) { document.getElementById("merr").textContent = "Il te reste " + marks.filter((m) => m === null).length + " question(s) à cocher."; app.querySelectorAll(".mock-mark")[miss].scrollIntoView({ behavior: "smooth", block: "center" }); return; }
qs.forEach((x, i) => { Engine.recordComp(state, x.id, x.d || 2, marks[i]); (x.also || []).forEach((a) => Engine.recordComp(state, a, Math.min(x.d || 2, 2), marks[i])); });
const cnt = { juste: marks.filter((m) => m === 1).length, partie: marks.filter((m) => m === 0.5).length, faux: marks.filter((m) => m === 0).length };
state.evacom.done = Object.assign({ date: day(), marks, n: marks.length }, cnt);
state.evacom.runs = (state.evacom.runs || []).concat([Object.assign({ date: day(), n: marks.length }, cnt)]).slice(-20);
Badges.check(state); save();
screenEvacomResult();
};
}

function screenEvacomResult() {
const E = state.evacom; if (!E || !E.done || !evacomCur()) return screenEvacom();
const qs = evacomQs(), mk = E.done.marks, n = mk.length, by = {};
qs.forEach((x, i) => { (by[x.id] = by[x.id] || []).push(mk[i]); });
const ids = Object.keys(by).filter((id) => NOTIONS.find((m) => m.id === id));
const ok = ids.filter((id) => by[id].every((m) => m === 1)), weak = ids.filter((id) => by[id].some((m) => m < 1)).sort((a, b) => Math.min(...by[a]) - Math.min(...by[b]));
const cnt = (f) => { const L0 = qs.map((x, i) => (f(x) ? mk[i] : null)).filter((m) => m !== null); return `<b>${L0.filter((m) => m === 1).length}</b> sur ${L0.length}`; };
const lv1 = qs.every((x, i) => x.n !== 1 || mk[i] === 1);
h(`${brand}<div class="eyebrow">Évaluation bilan blanche · résultats</div><h2>Où tu en es</h2>
  <div class="card stack"><p><b>${E.done.juste}</b> question${E.done.juste > 1 ? "s" : ""} juste${E.done.juste > 1 ? "s" : ""} sur ${n}${E.done.partie ? ` · <b>${E.done.partie}</b> à moitié` : ""}${E.done.faux ? ` · <b>${E.done.faux}</b> à revoir` : ""}</p>
    <p class="small">Partie 1 (sans calculatrice) : ${cnt((x) => x.p === 1)} · Partie 2 (calculatrice) : ${cnt((x) => x.p === 2)}</p>
    <p class="small evc-lvres">Par niveau : ${[1, 2, 3].map((l) => `<span class="evc-st">${EVACOM.LV[l][0]}</span> ${cnt((x) => x.n === l)}`).join(" · ")}</p>
    <p class="small muted">${lv1 ? "Les questions ★ sont acquises : vise maintenant les ★★, puis les ★★★." : "Commence par les questions ★ : ce sont des points sûrs, à ne pas laisser filer."} Ce n'est pas une note : c'est pour savoir quoi travailler d'ici l'évaluation bilan.</p></div>
  ${weak.length ? `<div class="card flat stack"><h3>À retravailler</h3><ul class="evc-weak">${weak.map((id) => `<li><span>${esc(nLabel(id))}</span>${typeof LESSONS !== "undefined" && LESSONS[id] ? `<button type="button" class="btn-ghost small evc-les" data-id="${id}">📖 Rappel</button>` : ""}</li>`).join("")}</ul>
    <button class="btn-primary" id="rev">Réviser ces notions maintenant</button></div>` : '<div class="card flat"><p>Tout est juste : bravo ! Refais un sujet blanc dans quelques jours pour le garder.</p></div>'}
  ${ok.length ? `<div class="card flat"><h3>✓ Acquis</h3><ul>${ok.map((id) => `<li>${esc(nLabel(id))}</li>`).join("")}</ul></div>` : ""}
  <div class="card flat"><p class="small muted">À l'épreuve, l'écriture mathématique (pas de fausse égalité) et l'absence d'arrondi intermédiaire comptent aussi : relis-toi avec ces deux points en tête.</p></div>
  <div class="row"><button class="btn-primary" id="again">Un autre sujet blanc</button><button class="btn-ghost" id="home">Retour</button></div>`);
if (E.done.juste >= 0.8 * n && typeof burst === "function") burst();
app.querySelectorAll(".evc-les").forEach((b) => (b.onclick = () => screenLesson(b.dataset.id, screenEvacomResult, true)));
if (document.getElementById("rev")) document.getElementById("rev").onclick = () => {
const plan = weak.filter((id) => typeof GEN === "undefined" || GEN[id]).slice(0, 6).flatMap((id) => [id + "|2", id + "|3"]);
if (!plan.length) return;
session = { plan, i: 0, score: 0, answered: 0, start: Date.now(), elo0: state.elo.r, ids: new Set(), prep: true };
nextQuestion();
};
document.getElementById("again").onclick = () => screenEvacom(true);
document.getElementById("home").onclick = () => { homeTab = evcBack; screenHome(); };
}


