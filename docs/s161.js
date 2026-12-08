














(function () {
if (typeof VARX === "undefined" || typeof TRX === "undefined" || typeof GEN === "undefined" || typeof NOFR4 === "undefined" || typeof NOFR5 === "undefined" || typeof NOFR6 === "undefined") return;
const { r6, fS, QN, QR, QSet, GR } = TRX;
const pk = (a) => a[Math.floor(R.rand() * a.length)];
const ri = (a, b) => R.int(a, b);
const TR = (v, m) => ({ v, m });
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
const lcm = (a, b) => (a * b) / gcd(a, b);
const N = (v) => { const s = String(+(+v).toFixed(6)), neg = s.startsWith("-"), [i, f] = s.replace("-", "").split("."); return (neg ? "-" : "") + (+i >= 1000 ? i.replace(/\B(?=(\d{3})+(?!\d))/g, "\\,") : i) + (f ? "{,}" + f : ""); };
const NP = (v) => (v < 0 ? "(" + N(v) + ")" : N(v));
const D = (v) => N(v).replace("{,}", ",").replace(/\\,/g, " ");
const Fr = (n, d) => "\\frac{" + n + "}{" + d + "}";
const FrS = (n, d) => { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d) || 1, a = n / g, b = d / g; return b === 1 ? String(a) : (a < 0 ? "-" : "") + Fr(Math.abs(a), b); };
const U = (u) => "\\ \\text{" + u + "}";
const sh = (a) => a.map((x) => [R.rand(), x]).sort((p, q) => p[0] - q[0]).map((x) => x[1]);
const fac = (n) => { const o = []; for (let p = 2; n > 1; p++) { let e = 0; while (n % p === 0) { n /= p; e++; } if (e) o.push(e > 1 ? p + "^{" + e + "}" : String(p)); } return o.join(" \\times "); };
const L3 = {}, T3 = {}, C3 = {};
const prof3 = () => { const p = typeof state !== "undefined" && state && state.profile; return !!(p && p.system === "FR" && p.grade === 9); };

const voc3 = (t) => (typeof t !== "string" ? t : t.replace(/Simplifie au maximum la fraction (\\\(.*?\\\))/g, "Rends la fraction $1 irréductible").replace(/fractions simplifiées au maximum/g, "fractions irréductibles").replace(/fraction simplifiée au maximum/g, "fraction irréductible"));

const PENTE = new Set(["affine", "tabval", "linfn", "modaff"]);
const vocP = (t) => (typeof t !== "string" ? t : t.replace(/\b([Cc])alcule sa pente\b/g, "$1alcule son coefficient directeur").replace(/\b([Ll])is la pente\b/g, "$1is le coefficient directeur").replace(/\b([Ll])is sa pente\b/g, "$1is son coefficient directeur").replace(/\b([Ss])a pente\b/g, (m, a) => (a === "S" ? "S" : "s") + "on coefficient directeur").replace(/\b([Ll])a pente\b/g, (m, a) => (a === "L" ? "L" : "l") + "e coefficient directeur").replace(/\b([Uu])ne pente\b/g, (m, a) => (a === "U" ? "U" : "u") + "n coefficient directeur").replace(/\bde pente\b/g, "de coefficient directeur").replace(/\bPente\b/g, "Coefficient directeur").replace(/\bpente\b/g, "coefficient directeur"));
const voc = (id) => (t) => (PENTE.has(id) ? vocP(voc3(t)) : voc3(t));
const C3q = (id, f) => () => { const q = f(); if (!q) return q; const v = voc(id), o = Object.assign({}, q, { fr: [9], q: v(q.q), sol: v(q.sol) }); if (q.guide) o.guide = q.guide.map((g) => Object.assign({}, g, { ask: v(g.ask), sol: v(g.sol) })); if (q.hints) o.hints = q.hints.map(v); return o; };

const HORS3 = /[Qq]uartile|\\cap\b|\\cup\b|arbre (?:de probabilit|pondéré)|vecteur|\\vec\b|\\overrightarrow|\\sqrt\[3\]|racine cubique|\d\s*\\sqrt|tableau de variations|in[ée]quation|discriminant|forme canonique|f\(f\(|\\circ\b|tangente (?:en|à|au)\b|tangentes\b|syst[èe]me d'équations/;
const ST3 = { profile: { system: "FR", grade: 9, track: "college" } };
const horsFR3 = (id, q) => { if (typeof horsCO !== "function") return false; const h = Object.assign({}, q); delete h.fr; try { return !!horsCO(ST3, id, h); } catch (e) { return false; } };
const okId = (id, q) => !!q && !HORS3.test(String(q.q) + " " + String(q.sol || "")) && !horsFR3(id, q);
let CUR3 = null;
const add = (id, lv, fns) => { (L3[id] = L3[id] || {})[lv] = C3q(id, () => { const prev = CUR3; CUR3 = id; try { for (let t = 0; t < 30; t++) { let q = null; try { q = pk(fns)(); } catch (e) { q = null; (globalThis.__E3 = globalThis.__E3 || []).push(id + " " + lv + " " + e.message); } if (q && okId(id, q)) return q; } for (let t = 0; t < 60; t++) { const q = fns[t % fns.length](); if (q && okId(id, q)) return q; } return GEN[id](lv); } finally { CUR3 = prev; } }); };
const pool = (id, lv) => [() => GEN[id](lv)].concat(((typeof VAR !== "undefined" && VAR[id] && VAR[id][lv]) || []).filter((f) => !f.co && !f.fr), ((VARX[id] && VARX[id][lv]) || []).filter((f) => !f.co && !f.fr));
const hit = (ctxs) => (c) => ctxs.some((x) => (x.endsWith("*") ? String(c || "").startsWith(x.slice(0, -1)) : x === c));
const old = (id, lv, ctxs) => () => { const fs = pool(id, lv), h = hit(ctxs); for (let t = 0; t < 150; t++) { let q = null; try { q = pk(fs)(); } catch (e) { q = null; } if (q && h(q.ctx) && okId(CUR3 || id, q)) return q; } return null; };

const gen = (id, lv, ctx, re, no) => () => { const fs = pool(id, lv); for (let t = 0; t < 120; t++) { let q = null; try { q = pk(fs)(); } catch (e) { q = null; } if (q && !q.ctx && okId(CUR3 || id, q) && (!re || re.test(q.q)) && (!no || !no.test(q.q))) return Object.assign({}, q, { ctx }); } return null; };

const four = (id, lv, ctxs) => () => { const h = ctxs ? hit(ctxs) : () => true; for (let t = 0; t < 60; t++) { const q = NOFR4(id, lv); if (q && h(q.ctx) && okId(CUR3 || id, q)) return q; } return null; };
const five = (id, lv, ctxs) => () => { const h = ctxs ? hit(ctxs) : () => true; for (let t = 0; t < 60; t++) { const q = NOFR5(id, lv); if (q && h(q.ctx) && okId(CUR3 || id, q)) return q; } return null; };
const six = (id, lv, ctxs) => () => { const h = ctxs ? hit(ctxs) : () => true; for (let t = 0; t < 60; t++) { const q = NOFR6(id, lv); if (q && h(q.ctx)) return q; } return null; };
const V = (q, v, sol, ctx, guide, traps) => QN(q, v, sol, { ctx, guide, traps: traps || [], canon: String(r6(v)).replace(".", ",") });
const VF = (q, v, sol, ctx, guide, traps) => QN(q, v, sol, { ctx, guide, traps: traps || [], canon: fS(v) });
const VR = (q, v, rd, sol, ctx, guide, traps) => QR(q, v, rd, sol, { ctx, guide, traps: traps || [] });
const SO = (f) => (...a) => { const q = f(...a); return q ? Object.assign(q, { shownOk: true }) : q; };
const choose = (q, opts, sol, ctx) => { const k = opts.findIndex((x) => x[1]) + 1;
const x = QN(q + opts.map((x, i) => "<br><b>" + (i + 1) + ")</b>&nbsp; " + x[0]).join("") + "<br>Tape le numéro de la bonne proposition.", k, sol + " C'est la proposition " + k + ".", { ctx, canon: String(k), traps: opts.map((x, i) => (x[1] ? null : TR(i + 1, x[2] || "Relis la situation."))).filter(Boolean) });
return Object.assign(x, { choix: opts.length, shownOk: true }); };
const QE = (q, expr, sol, ctx, form, guide) => ({ q, spec: Object.assign({ kind: "expr", expr }, form ? { form } : {}), sol, ctx, guide: guide || [], traps: [], canon: expr.replace(/\./g, ",").replace(/\*/g, "") });
const T4 = globalThis.TECH4 || {}, C4 = globalThis.COMPS4 || {}, T5 = globalThis.TECH5 || {}, C5 = globalThis.COMPS5 || {}, T6 = globalThis.TECH6 || {}, C6 = globalThis.COMPS6 || {};
const L4has = (id) => typeof PRETFR4 !== "undefined" && PRETFR4.includes(id);
const L5has = (id) => typeof PRETFR5 !== "undefined" && PRETFR5.includes(id);

const reprise = (id, ext, tech, comps) => { ext = ext || {}; const from = L4has(id) ? four : L5has(id) ? five : six;
for (const lv of [1, 2, 3]) add(id, lv, (ext["only" + lv] ? [] : [from(id, Math.min(lv + 1, 3))]).concat(ext[lv] || []));
T3[id] = (T4[id] || T5[id] || T6[id] || []).concat(tech || []); C3[id] = comps || C4[id] || C5[id] || C6[id]; };

const own = (id, lvs, tech, comps) => { for (const lv of [1, 2, 3]) add(id, lv, lvs[lv]); T3[id] = tech; C3[id] = comps; };



const rectDec3x = () => { const T = pk([[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17]]), k = pk([0.1, 0.2, 0.3, 0.5]), ok = R.rand() < 0.5, s = T.map((x) => r6(x * k)); if (!ok) s[2] = r6(s[2] + 0.1);
const q2 = s.map((x) => r6(x * x)), sm = r6(q2[0] + q2[1]);
return choose("Un triangle a pour côtés " + M(N(s[0]) + U("m")) + ", " + M(N(s[1]) + U("m")) + " et " + M(N(s[2]) + U("m")) + ". Est-il rectangle ?", [["oui", ok, "Compare " + M(N(s[2]) + "^2") + " et " + M(N(s[0]) + "^2 + " + N(s[1]) + "^2") + "."], ["non", !ok, "Compare " + M(N(s[2]) + "^2") + " et " + M(N(s[0]) + "^2 + " + N(s[1]) + "^2") + "."]],
"Plus grand côté : " + M(N(s[2])) + " ; " + M(N(s[2]) + "^2 = " + N(q2[2])) + " et " + M(N(s[0]) + "^2 + " + N(s[1]) + "^2 = " + N(q2[0]) + " + " + N(q2[1]) + " = " + N(sm)) + (ok ? " : égalité, le triangle est rectangle (réciproque du théorème de Pythagore)." : " : pas d'égalité, le triangle n'est pas rectangle."), "rect-decimal"); };
const dblProd3x = () => { const a = ri(2, 12), m = pk([1, -1]), b = pk([1, 1, 2, 3]), v = 2 * a * b * m, X = (b > 1 ? b : "") + "x", sg = m > 0 ? " + " : " - ";
return V("Quand on développe " + M("(" + X + sg + a + ")^2") + ", quel est le coefficient de " + M("x") + " ?", v,
"Le terme en " + M("x") + " est le double produit " + M("2 \\times " + X + " \\times " + (m > 0 ? a : "(-" + a + ")") + " = " + N(v) + "x") + " : " + M("(" + X + sg + a + ")^2 = " + (b > 1 ? b * b : "") + "x^2" + sg + Math.abs(v) + "x + " + a * a) + ".", "double-produit", [],
[TR(a * b * m, "Le terme en x est le DOUBLE produit : 2 × " + X + " × " + a + "."), TR(0, "N'oublie pas le double produit : le carré d'une somme n'est pas la somme des carrés."), TR(-v, "Attention au signe.")]); };
const lin3x = () => { const a = pk([2, 3, 4, 5, 1.5, 0.5]) * pk([1, -1]), b = ri(1, 9), c = ri(2, 9), t = pk([0, 0, 1, 2]);
const f = t === 0 ? N(a) + "x" : t === 1 ? Fr("x", c) : "-x", co = t === 0 ? N(a) : t === 1 ? Fr(1, c) : "-1";
const opts = sh([[M("f(x) = " + f), true], [M("g(x) = " + N(a) + "x + " + b), false, "Il y a un terme constant (+ " + b + ") : c'est une fonction affine, mais pas linéaire."], [M("h(x) = " + (c > 5 ? "" : c) + "x^2"), false, "x est au carré : ce n'est pas de la forme ax."], [M("k(x) = " + Fr(c, "x")), false, "x est au dénominateur : ce n'est pas de la forme ax."]]);
return choose("Laquelle de ces fonctions est linéaire ?", opts, "Une fonction linéaire s'écrit " + M("x \\mapsto ax") + " : c'est le cas de " + M("f") + ", avec " + M("a = " + co) + ".", "reconnaitre-lineaire"); };
const egalMono3x = () => { const a = ri(2, 7), b = ri(2, 7); if (a === b) return null; const p = a * b;
const opts = sh([[M(a + "x \\times " + b + "x"), true], [M(a + "x + " + b + "x"), false, "C'est une somme : elle vaut " + (a + b) + "x."], [M(a + " \\times " + b + "x"), false, "Ici, x n'apparaît qu'une fois : le résultat est " + p + "x."], [M(a + "x^2 \\times " + b + "x"), false, "x² × x = x³ : le résultat est " + p + "x³."]]);
return choose("Laquelle de ces expressions est égale à " + M(p + "x^2") + " ?", opts, M(a + "x \\times " + b + "x = " + a + " \\times " + b + " \\times x \\times x = " + p + "x^2") + ".", "egal-monome"); };
const carreSigne3x = () => { const a = pk([2, 3, 4, 5, 6, 7, 8, 9, 0.3, 0.5, 1.2]), t = pk([0, 1, 2]), e = t === 0 ? "(-" + N(a) + ")^2" : t === 1 ? "-" + N(a) + "^2" : "-(-" + N(a) + ")^2", sq = r6(a * a), v = t === 0 ? sq : -sq;
return V("Calcule " + M(e) + ".", v, (t === 0 ? "Le carré porte sur " + M("-" + N(a)) + " (parenthèses) : " + M(e + " = (-" + N(a) + ") \\times (-" + N(a) + ") = " + N(sq)) : t === 1 ? "Le carré ne porte que sur " + M(N(a)) + " : " + M(e + " = -(" + N(a) + " \\times " + N(a) + ") = " + N(-sq)) : M("(-" + N(a) + ")^2 = " + N(sq)) + ", puis on prend l'opposé : " + M(e + " = " + N(-sq))) + ".", "carre-signe", [],
[TR(-v, t === 1 ? "Sans parenthèses, le carré ne porte que sur le nombre : le signe « − » reste devant." : "Le carré d'un nombre négatif est positif."), TR(r6(2 * (v < 0 ? -a : a)), "Le carré, c'est le nombre multiplié par lui-même, pas par 2.")]); };
const kVol3x = () => { const k = pk([2, 3, 4, 10, 0.5]), v = r6(k * k * k);
return V("On " + (k < 1 ? "réduit" : "agrandit") + " " + pk(["un solide", "une boîte", "un aquarium"]) + " : toutes ses longueurs sont multipliées par " + M(N(k)) + ". Par quel nombre son volume est-il multiplié ?", v, "Les volumes sont multipliés par " + M("k^3 = " + N(k) + "^3 = " + N(v)) + ".", "volume-coef", [],
[TR(k, "Les longueurs sont multipliées par k, le volume par k³."), TR(r6(k * k), "k² concerne les aires ; pour un volume, c'est k³."), TR(r6(3 * k), "k³ = k × k × k, pas 3 × k.")].filter((t) => t.v !== v)); };



const ecrireP3 = (lv) => () => { const t = pk(lv === 1 ? [0, 1] : [1, 2]), a = pk([2, 3, 5, 6, 7, 8]), n = ri(3, 6);
if (t === 0) return V("Complète : " + M(Array(n).fill(a).join(" \\times ") + " = " + a + "^{\\square}") + ". Quel est l'exposant ?", n, "Le facteur " + a + " apparaît " + n + " fois : " + M(a + "^{" + n + "}") + ".", "ecrire-p3", [], [TR(a * n, "Ce n'est pas " + a + " × " + n + ".")]);
if (t === 1) return V("Complète : " + M(Fr(1, Array(n).fill(a).join(" \\times ")) + " = " + a + "^{\\square}") + ". Quel est l'exposant ?", -n, M(Fr(1, a + "^{" + n + "}") + " = " + a + "^{-" + n + "}") + " (l'inverse de " + M(a + "^{" + n + "}") + ").", "ecrire-inv", [], [TR(n, "L'inverse d'une puissance s'écrit avec un exposant négatif.")]);
const d = pk([0.3, 0.2, 0.5, 1.5]); return V("Complète : " + M(Array(n).fill(N(d)).join(" \\times ") + " = " + N(d) + "^{\\square}") + ". Quel est l'exposant ?", n, "Le facteur " + M(N(d)) + " apparaît " + n + " fois : " + M(N(d) + "^{" + n + "}") + ".", "ecrire-p3", [], [TR(r6(d * n), "On demande l'exposant.")]); };
const quotP = (lv) => () => { const a = pk([2, 3, 5, 7]), p = ri(2, 5), q = p + ri(1, 3) + (lv === 3 ? 1 : 0);
return V("Écris " + M(Fr(a + "^{" + p + "}", a + "^{" + q + "}")) + " sous la forme " + M(a + "^{n}") + ". Que vaut " + M("n") + " ?", p - q, M(Fr(a + "^{" + p + "}", a + "^{" + q + "}")) + " : on simplifie " + p + " facteurs " + a + " ; il en reste " + (q - p) + " au dénominateur : " + M(Fr(1, a + "^{" + (q - p) + "}") + " = " + a + "^{" + (p - q) + "}") + ".", "quot-inv", [], [TR(q - p, "Il reste des facteurs au dénominateur : l'exposant est négatif."), TR(r6(p / q), "Les exposants se soustraient.")]); };
reprise("puiss", { 1: [ecrireP3(1), old("puiss", 1, ["prod", "quot"]), quotP(1)], 2: [old("puiss", 2, ["negexp"]), old("puiss", 2, ["quotneg"]), ecrireP3(2), quotP(2)], 3: [old("puiss", 3, ["fracneg"]), old("puiss", 3, ["mix"]), old("puiss", 3, ["sommeneg"]), quotP(3)] },
[["Écrire un produit ou un quotient avec une puissance (exposant négatif)", ["ecrire-p3", "ecrire-inv", "quot-inv", "negexp", "quotneg"]], ["Puissances d'exposant négatif dans un calcul", ["fracneg", "mix", "sommeneg"]]],
["8 × 8 × 8 = 8ⁿ, 1/(6 × 6 × 6) = 6⁻³, 10⁻³ en décimal, quotient de puissances", "Exposants négatifs (2⁻³), quotient 3²/3⁵, 0,3 × 0,3 × 0,3, erreurs", "Fractions et puissances d'exposant négatif, sommes, calculs mêlés"]);


const rebond = (lv) => () => { const f = pk([[3, 4], [2, 3], [4, 5], [1, 2]]), n = lv === 1 ? 2 : 3, h = pk([1, 2, 5]), num = h * Math.pow(f[0], n), den = Math.pow(f[1], n);
return VF("On laisse tomber une balle d'une hauteur de " + M(h + U("m")) + ". À chaque rebond, elle remonte aux " + M(Fr(f[0], f[1])) + " de la hauteur d'où elle est tombée. Quelle hauteur atteint-elle au " + (n === 2 ? "deuxième" : "troisième") + " rebond (en m, fraction irréductible) ?", num / den, "À chaque rebond on multiplie par " + M(Fr(f[0], f[1])) + " : " + M(h + " \\times " + Array(n).fill(Fr(f[0], f[1])).join(" \\times ") + " = " + FrS(num, den)) + " m.", "rebond", [GR("Hauteur au premier rebond (m) ?", (h * f[0]) / f[1], M(FrS(h * f[0], f[1])) + " m.")], [TR(h - (n * f[0]) / f[1], "On multiplie à chaque rebond, on ne soustrait pas."), TR((h * f[0] * n) / f[1], "Les fractions se multiplient : il faut une puissance.")]); };
reprise("fracops", { 1: [rebond(1)], 2: [rebond(2)], 3: [rebond(3)] }, [["Problème : fractions successives (balle qui rebondit)", ["rebond"]]]);


const decomp3 = (lv) => () => { const N0 = pk(lv === 1 ? [60, 84, 90, 126, 150, 132, 180] : lv === 2 ? [306, 124, 2220, 504, 735, 1100, 462] : [2310, 1386, 3150, 2772, 6468]), F = fac(N0), ps = [...new Set(F.split(" \\times ").map((x) => +x.split("^")[0]))], t = pk([0, 1, 2]);
if (t === 0) return V("Décompose " + M(N(N0)) + " en produit de facteurs premiers. Quel est le plus grand facteur premier ?", Math.max(...ps), M(N(N0) + " = " + F) + " ; le plus grand facteur premier est " + Math.max(...ps) + ".", "decomp3", [GR("Plus petit facteur premier ?", Math.min(...ps), Math.min(...ps) + ".")], [TR(Math.min(...ps), "On demande le plus grand.")]);
if (t === 1) return V("Décompose " + M(N(N0)) + " en produit de facteurs premiers. Combien de facteurs premiers DIFFÉRENTS contient-il ?", ps.length, M(N(N0) + " = " + F) + " : " + ps.length + " facteurs premiers différents (" + ps.join(", ") + ").", "decomp3", [], []);
const p = pk(ps), e = (() => { let k = 0, m = N0; while (m % p === 0) { m /= p; k++; } return k; })();
return V("Dans la décomposition de " + M(N(N0)) + " en produit de facteurs premiers, quel est l'exposant de " + p + " ?", e, M(N(N0) + " = " + F) + " : l'exposant de " + p + " est " + e + ".", "decomp3", [], []); };
const conj = (lv) => () => { const P = lv === 1 ? [[6, 8], [10, 15], [12, 18], [9, 12]] : lv === 2 ? [[12, 20], [18, 24], [15, 25], [14, 21], [24, 36]] : [[153, 187], [84, 126], [120, 144], [90, 108]], [a, b] = pk(P), L = lcm(a, b), t = lv === 3 ? 1 : pk([0, 1]);
if (t === 0) return V("À un arrêt, un bus passe toutes les " + a + " minutes et un tramway toutes les " + b + " minutes. Ils passent ensemble à 8 h. Dans combien de minutes repasseront-ils ensemble pour la première fois ?", L, "Il faut un multiple commun de " + a + " et " + b + ", le plus petit : " + M(a + " = " + fac(a)) + ", " + M(b + " = " + fac(b)) + ", donc " + L + " minutes.", "conjonction", [GR("Premier multiple de " + b + " qui est aussi multiple de " + a + " ?", L, L + ".")], [TR(a * b, "C'est un multiple commun, mais pas le plus petit."), TR(gcd(a, b), "On cherche un multiple commun, pas un diviseur commun.")]);
return V("Deux ampoules clignotent. L'une s'allume toutes les " + a + " secondes, l'autre toutes les " + b + " secondes. À minuit, elles s'allument ensemble. Au bout de combien de secondes s'allumeront-elles de nouveau ensemble ?", L, "Décompositions : " + M(a + " = " + fac(a)) + " et " + M(b + " = " + fac(b)) + ". Le plus petit multiple commun est " + M(N(L)) + " s" + (L >= 60 ? " (soit " + Math.floor(L / 60) + " min " + (L % 60) + " s)" : "") + ".", "conjonction", [], [TR(a * b, "C'est un multiple commun, mais pas le plus petit."), TR(gcd(a, b), "On cherche un multiple commun, pas un diviseur commun.")]); };
const engr = (lv) => () => { const [a, b] = pk(lv === 1 ? [[12, 18], [10, 15], [8, 12]] : [[24, 36], [18, 30], [28, 42], [45, 60], [16, 40]]), L = lcm(a, b), t = lv === 1 ? 0 : pk([0, 1]);
return V("Deux roues dentées s'engrènent : la première a " + a + " dents, la seconde " + b + " dents. Deux dents marquées sont en contact. Combien de tours doit faire la " + (t ? "seconde" : "première") + " roue pour que ces deux dents soient de nouveau en contact pour la première fois ?", L / (t ? b : a), "Le nombre de dents qui passent est un multiple commun de " + a + " et " + b + ", le plus petit : " + L + ". La " + (t ? "seconde" : "première") + " roue fait " + M(L + " \\div " + (t ? b : a) + " = " + L / (t ? b : a)) + " tours.", "engrenage", [GR("Nombre de dents qui passent (plus petit multiple commun) ?", L, L + ".")], [TR(L, "On demande le nombre de tours, pas le nombre de dents."), TR(L / (t ? a : b), "Divise par le nombre de dents de la roue demandée.")]); };
const bouq3 = (lv) => () => { const [a, b] = pk(lv === 1 ? [[24, 36], [18, 30], [20, 28]] : [[84, 126], [126, 210], [90, 150], [144, 180], [105, 147]]), g = gcd(a, b);
return V("Un fleuriste dispose de " + a + " roses et " + b + " tulipes. Il veut faire le plus grand nombre possible de bouquets identiques en utilisant toutes les fleurs. Combien de bouquets fait-il ?", g, M(a + " = " + fac(a)) + " et " + M(b + " = " + fac(b)) + " : le plus grand diviseur commun est " + g + ", donc " + g + " bouquets (de " + a / g + " roses et " + b / g + " tulipes).", "bouquets3", [], [TR(lcm(a, b), "On partage : c'est un diviseur commun, pas un multiple."), TR(a / g, "C'est le nombre de roses par bouquet.")]); };
reprise("premiers", { 1: [decomp3(1), conj(1)], 2: [decomp3(2), conj(2), engr(2), bouq3(2)], 3: [decomp3(3), conj(3), engr(3), bouq3(3)] },
[["Décomposer un nombre en produit de facteurs premiers (3e)", ["decomp3"]], ["Problèmes de divisibilité (phénomènes périodiques, engrenages, partages)", ["conjonction", "engrenage", "bouquets3"]]],
["Nombres premiers, décomposer 60 ou 126, bouquets, bus et tramway", "Décomposer 306, 2 220 ; phénomènes périodiques, engrenages, bouquets", "Décomposer 2 310 ; ampoules (153 s et 187 s), engrenages, partages"]);
own("divcrit", { 1: [old("divcrit", 1, ["lequel-*", "chiffre-3", "chiffre-9", "combien-crit"]), old("divcrit", 2, ["compte-6", "compte-15", "plus-petit-*"]), conj(1), engr(1)],
2: [old("divcrit", 2, ["chiffre-6", "compte-4", "compte-25"]), old("divcrit", 2, ["plus-petit-*", "compte-6", "compte-15"]), old("divcrit", 3, ["combien-chiffres-*"]), conj(2), bouq3(1)],
3: [old("divcrit", 3, ["combien-chiffres-*", "chiffre-12"]), old("divcrit", 3, ["compte-intervalle-*"]), conj(3), engr(2)] },
[["Critères de divisibilité par 2, 3, 4, 5, 9, 10, 25", ["lequel-*", "chiffre-3", "chiffre-9", "combien-crit", "chiffre-6", "compte-4", "compte-25", "combien-chiffres-*"]], ["Divisible par deux nombres à la fois (6, 12, 15, 18, 30, 45)", ["compte-6", "compte-15", "plus-petit-*", "compte-intervalle-*", "chiffre-12"]], ["Problèmes de divisibilité (phénomènes périodiques, engrenages, partages)", ["conjonction", "engrenage", "bouquets3"]]],
["Critères par 3 et 9, divisible par 6 ou 15, bus et tramway, engrenages", "Chiffre manquant (6, 4, 25), plus petit multiple commun, phénomènes périodiques, bouquets", "Chiffres possibles, multiples communs dans un intervalle, ampoules, engrenages"]);

const irred = (lv) => () => { const g = pk(lv === 1 ? [2, 3, 5, 6] : lv === 2 ? [10, 12, 14, 15, 20, 35] : [30, 42, 70, 105, 210]), ab = pk(lv === 1 ? [[11, 5], [2, 17], [7, 3], [5, 9]] : [[7, 17], [2, 11], [13, 3], [17, 4], [7, 33], [11, 13]]), n = ab[0] * g, d = ab[1] * g;
return VF("Rends la fraction " + M(Fr(N(n), N(d))) + " irréductible.", n / d, M(N(n) + " = " + fac(n)) + " et " + M(N(d) + " = " + fac(d)) + " : on simplifie par " + g + " : " + M(Fr(N(n), N(d)) + " = " + FrS(n, d)) + ".", "irreductible", [GR("Plus grand diviseur commun de " + n + " et " + d + " ?", g, g + ".")], []); };


const irredDonne = () => { const g = pk([12, 18, 20, 24, 28, 30, 36, 45]), ab = pk([[5, 7], [7, 11], [11, 5], [13, 7], [5, 11], [7, 13], [11, 7]]); const n = ab[0] * g, d = ab[1] * g;
return VF("On donne les décompositions " + M(N(n) + " = " + fac(n)) + " et " + M(N(d) + " = " + fac(d)) + ". Écris la fraction " + M(Fr(N(n), N(d))) + " sous forme irréductible.", n / d, "On barre les facteurs communs (" + M(fac(g)) + ", soit " + g + ") : " + M(Fr(N(n), N(d)) + " = " + Fr(ab[0], ab[1])) + ".", "irred-decomp-donnee", [GR("Produit des facteurs communs ?", g, M(fac(g) + " = " + g) + ".")], [TR(r6(d / n), "Numérateur et dénominateur sont inversés.")]); };
const IRR = [[21, 40], [25, 36], [27, 32], [35, 48], [49, 60], [26, 45], [33, 40], [39, 56]], RED = [[21, 35], [39, 65], [51, 85], [57, 76], [33, 121], [91, 117], [26, 65], [34, 51], [77, 91], [85, 119]];
const laquelleIrr = () => { const ok = pk(IRR), ko = sh(RED).slice(0, 3), ops = sh([[ok, true]].concat(ko.map((f) => [f, false])));
return choose("Laquelle de ces fractions est irréductible ?", ops.map(([f, t]) => [M(Fr(f[0], f[1])), t, t ? "" : M(f[0] + " = " + fac(f[0])) + " et " + M(f[1] + " = " + fac(f[1])) + " : facteur commun " + gcd(f[0], f[1]) + "."]),
ops.filter(([, t]) => !t).map(([f]) => M(Fr(f[0], f[1])) + " se simplifie par " + gcd(f[0], f[1])).join(" ; ") + ". En revanche " + M(ok[0] + " = " + fac(ok[0])) + " et " + M(ok[1] + " = " + fac(ok[1])) + " n'ont aucun facteur premier commun : " + M(Fr(ok[0], ok[1])) + " est irréductible.", "laquelle-irreductible"); };
const parQuoi = () => { const g = pk([6, 12, 14, 15, 18, 21, 24]), ab = pk([[5, 7], [7, 11], [11, 13], [7, 5], [13, 11], [5, 11]]); if (gcd(ab[0] * ab[1], g) > 1) return null; const n = ab[0] * g, d = ab[1] * g, p = Math.min(...fac(g).split(" \\times ").map((x) => +x.split("^")[0]));
return V("Par quel nombre faut-il diviser le numérateur et le dénominateur de " + M(Fr(N(n), N(d))) + " pour obtenir directement une fraction irréductible ?", g, M(N(n) + " = " + fac(n)) + " et " + M(N(d) + " = " + fac(d)) + " : leur plus grand diviseur commun est " + M(fac(g) + " = " + g) + ", et " + M(Fr(N(n), N(d)) + " = " + Fr(ab[0], ab[1])) + ".", "simplifier-en-une-fois", [GR("Facteurs premiers communs : leur produit ?", g, g + ".")], [TR(p, "En divisant par " + p + ", la fraction se simplifie encore : cherche le plus grand diviseur commun.")]); };
const vfIrr = () => { const red = R.rand() < 0.5, f = red ? pk(RED) : pk(IRR);
return choose("La fraction " + M(Fr(f[0], f[1])) + " est-elle irréductible ?", [["oui", !red, "Décompose " + f[0] + " et " + f[1] + " : ont-ils un facteur premier commun ?"], ["non", red, "Décompose " + f[0] + " et " + f[1] + " : cherche un facteur premier commun."]],
M(f[0] + " = " + fac(f[0])) + " et " + M(f[1] + " = " + fac(f[1])) + (red ? " : facteur commun " + gcd(f[0], f[1]) + ", donc elle n'est pas irréductible (" + M(Fr(f[0], f[1]) + " = " + FrS(f[0], f[1])) + ")." : " : aucun facteur premier commun, elle est irréductible."), "vrai-faux-irreductible"); };
reprise("fracsimp", { 1: [irred(1), irredDonne, laquelleIrr, parQuoi, vfIrr], 2: [irred(2), parQuoi], 3: [irred(3)] }, [["Rendre une fraction irréductible (décomposition)", ["irreductible", "irred-decomp-donnee", "simplifier-en-une-fois"]], ["Reconnaître une fraction irréductible", ["laquelle-irreductible", "vrai-faux-irreductible"]]]);

const racMm = (lv) => () => { const a = pk(lv === 1 ? [17, 20, 30, 45, 50] : [17, 28, 40, 60, 75, 90, 130]), u = pk(["cm", "m"]), v = Math.sqrt(a);
return VR("Un carré a une aire de " + M(a + U(u + "²")) + ". Donne la longueur de son côté " + (u === "cm" ? "au millimètre près (en cm)" : "au centimètre près (en m)") + ".", +v.toFixed(u === "cm" ? 1 : 2), u === "cm" ? 0.1 : 0.01, "Côté " + M("c") + " : " + M("c^2 = " + a) + ", donc " + M("c = \\sqrt{" + a + "} \\approx " + N(+v.toFixed(3))) + " " + u + ", soit environ " + M(N(+v.toFixed(u === "cm" ? 1 : 2))) + " " + u + ".", "arrondi-mm", [GR("Valeur approchée de √" + a + " au millième ?", +v.toFixed(3), M(N(+v.toFixed(3))) + ".", 0.001)], [TR(a / 4, "L'aire n'est pas 4 × côté."), TR(a / 2, "Le côté est la racine carrée de l'aire.")]); };
own("rac", { 1: [old("rac", 1, ["carre-parfait", "racine-decimal"]), old("rac", 1, ["carrelage", "jardin", "terrain"]), old("rac", 2, ["encadrer"]), racMm(1), old("rac", 2, ["erreur"])],
2: [old("rac", 2, ["perimetre-*"]), old("rac", 2, ["encadrer"]), old("rac", 2, ["erreur"]), racMm(2), old("rac", 1, ["racine-fraction"])],
3: [old("rac", 3, ["meme-aire-*"]), old("rac", 3, ["deux-carres"]), old("rac", 2, ["erreur"]), racMm(3), old("rac", 2, ["encadrer"])] },
[["Racine carrée d'un carré parfait, d'un décimal, d'une fraction", ["carre-parfait", "racine-decimal", "racine-fraction", "encadrer"]], ["Côté d'un carré d'aire donnée (valeur exacte, approchée)", ["carrelage", "jardin", "terrain", "perimetre-*", "arrondi-mm"]], ["Problèmes (aires égales, somme de deux aires, erreur sur √(a + b))", ["meme-aire-*", "deux-carres", "erreur"]]],
["√144, √0,04, côté d'un carré de 121 cm², encadrer √282, côté au millimètre", "Périmètre d'un carré d'aire donnée, √(a + b) ≠ √a + √b, √(1/16), côté au millimètre", "Carré de même aire qu'un rectangle, somme de deux aires, encadrer, côté approché"]);

const bact = (lv) => () => { const h = pk(lv === 2 ? [5, 6, 8] : [10, 12, 15, 18]), p = pk([30, 60]), n = (h * 60) / p, v = Math.pow(2, n);
return VR("Une bactérie se divise en deux toutes les " + p + " minutes. On part d'une seule bactérie. Combien de bactéries y a-t-il au bout de " + h + " h ? Donne l'écriture scientifique arrondie : " + M("a \\times 10^{n}") + ", réponds par l'exposant " + M("n") + ".", Math.floor(Math.log10(v)), 1, "En " + h + " h il y a " + n + " divisions : " + M("2^{" + n + "} \\approx " + N(+(v / Math.pow(10, Math.floor(Math.log10(v)))).toFixed(2)) + " \\times 10^{" + Math.floor(Math.log10(v)) + "}") + ".", "bacteries", [GR("Nombre de divisions ?", n, n + ".")], [TR(n, "C'est le nombre de divisions, pas l'exposant de 10.")]); };
own("scicalc", { 1: [old("scicalc", 1, ["prod", "prod-renorm", "quot"]), old("scicalc", 1, ["ordi", "dechets", "abeilles", "fibre"]), old("scicalc", 2, ["carre"])],
2: [old("scicalc", 2, ["quot-renorm", "prodneg"]), old("scicalc", 2, ["sable", "feuille", "globules", "gouttes"]), old("scicalc", 2, ["erreur", "carre"]), bact(2)],
3: [old("scicalc", 3, ["frac"]), old("scicalc", 3, ["lumiere", "riz", "abeille", "terrelune", "fourmi"]), old("scicalc", 2, ["erreur"]), bact(3)] },
[["Produit, quotient en notation scientifique", ["prod", "prod-renorm", "quot", "quot-renorm", "prodneg", "frac"]], ["Problèmes de sciences (masses, distances, populations)", ["ordi", "dechets", "abeilles", "fibre", "sable", "feuille", "globules", "gouttes", "lumiere", "riz", "abeille", "terrelune", "fourmi", "billets", "bacteries"]], ["Puissances d'un nombre en notation scientifique, erreurs", ["carre", "erreur"]]],
["Produit, quotient, déchets d'un pays, carré d'une écriture scientifique", "Renormaliser, grain de sable, globules, erreur, bactéries", "Quotient de produits, lumière, masses comparées, bactéries au bout de 18 h"]);

const coefTaux = (lv) => () => { const t = pk([0, 1]), p = pk(lv === 1 ? [5, 10, 20, 25, 50] : [2, 3, 15, 35, 12, 8]), c = r6(t ? 1 + p / 100 : 1 - p / 100);
return V("Multiplier une quantité par " + M(N(c)) + " revient à " + (t ? "l'augmenter" : "la diminuer") + " de combien de pour cent ? (donne seulement le nombre)", p, M(N(c) + " = 1 " + (t ? "+ " : "- ") + N(p / 100)) + " : " + (t ? "hausse" : "baisse") + " de " + M(p + "\\,\\%") + ".", "coef-taux", [], [TR(r6(c * 100), "Compare le coefficient à 1."), TR(100 - p, "Regarde de combien le coefficient s'écarte de 1.")]); };
const avantSimple = () => { const p = pk([10, 20, 25, 50]), v0 = ri(4, 30) * 10, v1 = r6(v0 * (1 + p / 100));
return V("Après une hausse de " + M(p + "\\,\\%") + ", un article coûte " + M(N(v1) + U("€")) + ". Quel était son prix avant la hausse (en €) ?", v0, "Le prix a été multiplié par " + M(N(1 + p / 100)) + " : " + M(N(v1) + " \\div " + N(1 + p / 100) + " = " + v0) + " €.", "avant-hausse", [GR("Coefficient multiplicateur ?", 1 + p / 100, M(N(1 + p / 100)) + ".")], [TR(r6(v1 * (1 - p / 100)), "On divise par le coefficient ; on ne retire pas " + p + " % du nouveau prix.")]); };
own("pctvar", { 1: [old("pctvar", 1, ["hausse", "baisse"]), old("pctvar", 1, ["coefficient"]), coefTaux(1), avantSimple],
2: [old("pctvar", 2, ["taux"]), old("pctvar", 2, ["avant-hausse"]), old("pctvar", 2, ["erreur"]), old("pctvar", 2, ["quotidien"]), coefTaux(2)],
3: [old("pctvar", 3, ["successives"]), old("pctvar", 3, ["avant-baisse"]), old("pctvar", 2, ["taux"]), old("pctvar", 2, ["quotidien"])] },
[["Appliquer une évolution (coefficient multiplicateur)", ["hausse", "baisse", "quotidien", "coefficient"]], ["Taux d'évolution, évolutions successives", ["taux", "successives", "erreur", "coef-taux"]], ["Retrouver la valeur de départ", ["avant-*"]]],
["Hausse, baisse, coefficient multiplicateur (+ 5 % = × 1,05), × 0,8 = − 20 %, prix avant une hausse simple", "Taux d'évolution, prix avant une hausse, + 30 % puis − 30 %, salaire", "Évolutions successives, prix avant une baisse, taux, salaire"]);

own("autodnb", { 1: [old("autodnb", 1, ["fractions", "puissances"]), old("autodnb", 1, ["pythagore", "evolution"]), old("autodnb", 2, ["equation"])],
2: [old("autodnb", 2, ["developper", "equation"]), old("autodnb", 2, ["identite"]), old("autodnb", 2, ["proba"]), old("autodnb", 1, ["evolution"])],
3: [old("autodnb", 3, ["vitesse", "evolutions"]), old("autodnb", 3, ["image"]), old("autodnb", 3, ["fractions-puissances"]), old("autodnb", 2, ["developper"])] },
[["Calcul numérique (fractions, puissances, a² − b²)", ["fractions", "puissances", "fractions-puissances", "identite"]], ["Calcul littéral (développer, équation, image)", ["developper", "equation", "image"]], ["Grandeurs, évolutions, probabilités, Pythagore", ["pythagore", "evolution", "evolutions", "proba", "vitesse"]]],
["Fractions, puissances de 10, Pythagore, évolution, équation", "Développer, équation, 102² − 98², probabilité, évolution", "Vitesse, évolutions successives, image, fractions et puissances, développer"]);




const bin = (a, b) => (a === 1 ? "" : a === -1 ? "-" : a) + "x" + (b < 0 ? " - " + -b : " + " + b);
const tri = (a, b, c) => { const t = (k, x, first) => (k === 0 ? "" : (first ? (k < 0 ? "-" : "") : k < 0 ? " - " : " + ") + (Math.abs(k) === 1 && x ? "" : Math.abs(k)) + x); return (t(a, "x^2", true) + t(b, "x", !a) + t(c, "", !a && !b)) || "0"; };
const coefDbl = () => { const a = pk([1, 2, 3]), c = pk([1, 2, 3, 5]), b = pk([1, -1]) * ri(2, 9), d = pk([1, -1]) * ri(2, 9), k = a * d + b * c, cst = R.rand() < 0.35;
if (k === 0 || Math.abs(k) === 1 || a * c === 1 && cst || [a, b, c, d].includes(k)) return null;
const v = cst ? b * d : k, E = "(" + bin(a, b) + ")(" + bin(c, d) + ")";
return V("Quand on développe et réduit " + M(E) + ", quel est " + (cst ? "le terme constant (sans " + M("x") + ")" : "le coefficient de " + M("x")) + " ?", v,
M(E + " = " + tri(a * c, k, b * d)) + (cst ? " : le terme constant est " + M(NP(b) + " \\times " + NP(d) + " = " + N(v)) + "." : " : le terme en " + M("x") + " vient de " + M((a === 1 ? "" : a) + "x \\times " + NP(d)) + " et de " + M(NP(b) + " \\times " + (c === 1 ? "" : c) + "x") + ", soit " + M(N(a * d) + " + " + NP(b * c) + " = " + N(k)) + "."),
"coef-double-distrib", [], cst ? [TR(b + d, "Le terme constant est un produit, pas une somme.")] : [TR(b + d, "N'oublie pas les coefficients devant x."), TR(b * d, "C'est le terme constant.")].filter((t) => t.v !== v)); };
const qcmDev = () => { const b = pk([1, -1]) * ri(2, 9), d = pk([1, -1]) * ri(2, 9); if (b + d === 0 || Math.abs(b) === Math.abs(d)) return null;
const E = "(x" + (b < 0 ? " - " + -b : " + " + b) + ")(x" + (d < 0 ? " - " + -d : " + " + d) + ")", ok = tri(1, b + d, b * d);
const ko = [[tri(1, 0, b * d), "Il manque les deux produits « en croix » (termes en x)."], [tri(1, b + d, -(b * d)), "Erreur de signe sur le terme constant : " + M(NP(b) + " \\times " + NP(d)) + "."], [tri(1, b * d, b + d), "Termes en x et constant échangés."]].filter((x, i, A) => x[0] !== ok && A.findIndex((y) => y[0] === x[0]) === i);
if (ko.length < 3) return null;
const ops = sh([[M(ok), true]].concat(ko.map(([t, m]) => [M(t), false, m])));
return choose("Quel est le développement réduit de " + M(E) + " ?", ops, M(E + " = x^2 " + (d < 0 ? "- " + -d : "+ " + d) + "x " + (b < 0 ? "- " + -b : "+ " + b) + "x " + (b * d < 0 ? "- " + -(b * d) : "+ " + b * d) + " = " + ok) + ".", "qcm-developpement"); };
reprise("distrib", { 1: [old("distrib", 1, ["double1", "double"]), old("distrib", 2, ["deuxsimples"]), old("distrib", 1, ["v27-dist-aire"]), old("distrib", 1, ["negatif", "v27-dist-moins"]), coefDbl, qcmDev],
2: [old("distrib", 2, ["double2", "trinome"]), old("distrib", 2, ["erreur"]), old("distrib", 3, ["difference", "deuxdev"]), old("distrib", 2, ["deuxsimples"])],
3: [old("distrib", 3, ["difference", "deuxdev"]), old("distrib", 3, ["dec-deux", "troisdev"]), old("distrib", 3, ["deuxlettres"]), old("distrib", 2, ["trinome"])] },
[["Double distributivité (a + b)(c + d)", ["double", "double1", "double2", "trinome", "deuxlettres", "dec-deux", "coef-double-distrib", "qcm-developpement"]], ["Développer et réduire une somme ou une différence de produits", ["deuxsimples", "difference", "deuxdev", "troisdev"]], ["Simple distributivité (facteur négatif, aire d'un rectangle)", ["negatif", "v27-dist-moins", "v27-dist-aire"]]],
["k(a + b), −(a + b), double distributivité (x + 3)(x + 5), coefficient de x, bon développement, aire d'un rectangle", "(2x − 3)(5x + 7), binôme × trinôme réduit, erreur, 3(2x + 1) − (6 − x)", "Différence de produits, décimaux, deux lettres, trois développements"]);
reprise("factor", { 1: [old("factor", 1, ["diffcarres"]), old("factor", 1, ["maximal1"]), old("factor", 2, ["parenthese"])],
2: [old("factor", 2, ["diffcarres2", "diffcarres-inv"]), old("factor", 2, ["parenthese"]), old("factor", 2, ["lettre2", "erreur-mise"]), old("factor", 1, ["maximal1"])],
3: [old("factor", 3, ["maximal"]), old("factor", 3, ["binome-identite"]), old("factor", 2, ["diffcarres2", "diffcarres-inv"]), old("factor", 2, ["parenthese"])] },
[["Factoriser a² − b² (x² − 64, 4x² − 49, 16x² − 144)", ["diffcarres", "diffcarres2", "diffcarres-inv", "binome-identite"]], ["Facteur commun entre parenthèses ; factoriser au maximum", ["parenthese", "maximal", "maximal1", "cube"]]],
["Facteur commun, x² − 64, 5a + 15b, (x + 1)(…) + (x + 1)(…)", "4x² − 49, 16x² − 144, facteur commun entre parenthèses, erreurs", "Factoriser au maximum, a² − b² avec des binômes, facteur commun"]);
own("idrem", { 1: [old("idrem", 1, ["diff"]), old("idrem", 1, ["plus", "moins", "v27-idrem-carre"]), old("idrem", 1, ["v27-idrem-trou"]), dblProd3x],
2: [old("idrem", 2, ["diff2"]), old("idrem", 2, ["deuxlettres", "coef"]), old("idrem", 2, ["erreur"]), old("idrem", 3, ["diffcarres"])],
3: [old("idrem", 3, ["mental"]), old("idrem", 3, ["completer", "diffcarres"]), old("idrem", 2, ["deuxlettres", "coef"]), old("idrem", 2, ["diff2"])] },
[["Développer (a + b)(a − b)", ["diff", "diff2", "mental"]], ["Développer un carré (a + b)², (a − b)² (double distributivité)", ["plus", "moins", "v27-idrem-carre", "double-produit", "deuxlettres", "coef", "erreur"]], ["Compléter une égalité ; différence de deux carrés", ["v27-idrem-trou", "completer", "diffcarres"]]],
["(x + 3)(x − 3), (x + 6)², aire d'un carré de côté x + 2, égalité à compléter", "(4x − 5)(4x + 5), (5x + 7)², erreur (2x + 9)² ≠ 4x² + 81, (x + 4)² − (x − 2)²", "71² et 102 × 98 mentalement, compléter, carrés à deux lettres"]);
own("parenth", { 1: [old("parenth", 1, ["moins", "moins2"]), old("parenth", 1, ["deux"]), old("parenth", 2, ["oppose"]), old("parenth", 3, ["erreur"])],
2: [old("parenth", 2, ["opposes", "trois"]), old("parenth", 2, ["oppose"]), old("parenth", 3, ["erreur"]), old("parenth", 1, ["deux"])],
3: [old("parenth", 3, ["crochets", "emboite"]), old("parenth", 3, ["erreur"]), old("parenth", 2, ["opposes", "trois"]), old("parenth", 2, ["oppose"])] },
[["Opposé d'une expression : −(3x − 7) = −3x + 7", ["oppose", "moins", "moins2"]], ["Supprimer des parenthèses précédées de − et réduire", ["deux", "trois", "opposes"]], ["Crochets, parenthèses emboîtées, erreurs de signe", ["crochets", "emboite", "erreur"]]],
["Opposé de 4x + 6y − 3, 6 − (4x + 5), (3x − 3) − (8x − 9), erreur", "−(4x − 7) − (8 − x) + 4x, trois parenthèses, erreur de signe", "Crochets, x − (x − (x − 5)), erreurs, sommes de parenthèses"]);

const rentable = (lv) => () => { const f = ri(40, 70) * 10 + 5, e = ri(4, 8) * 10 + 5 * ri(0, 1), c = ri(15, 30) * 10 - 1, m = ri(1, 3) * 5 + ri(0, 4), n = Math.floor(c / (e - m)) + 1; if (e <= m || c / (e - m) === Math.floor(c / (e - m))) return null;
return V("La facture d'eau d'un jardinier s'élève à " + M(f + U("€")) + " par an. Il prévoit d'économiser " + M(e + U("€")) + " par an en installant un récupérateur d'eau de pluie. Le récupérateur coûte " + M(c + U("€")) + " à l'achat et " + M(m + U("€")) + " d'entretien chaque année. Au bout de combien d'années (nombre entier) l'installation sera-t-elle rentable ?", n, "Gain net par an : " + M(e + " - " + m + " = " + (e - m)) + " €. On veut " + M((e - m) + "n > " + c) + ", soit " + M("n > " + N(+(c / (e - m)).toFixed(2))) + " : il faut " + n + " ans.", "rentable", [GR("Gain net par an (€) ?", e - m, M(e - m) + " €.")], [TR(Math.ceil(c / e), "N'oublie pas l'entretien annuel."), TR(n - 1, "Au bout de " + (n - 1) + " ans, le gain ne couvre pas encore l'achat.")]); };
reprise("probeq", { 2: [rentable(2)], 3: [rentable(3), old("probeq", 3, ["tarifs", "salaire"])] }, [["Problèmes de rentabilité, de tarifs (mise en équation)", ["rentable", "tarifs", "salaire"]]]);

const eqTest3x = () => { const r = pk([1, 2, 3, 4, 5]) * pk([1, -1]), s = pk([1, 2, 3, 4, 5, 6]) * pk([1, -1]); if (r === s) return null; const ok = R.rand() < 0.5, x = ok ? r : pk([1, -1]) * ri(1, 6); if (!ok && (x === r || x === s)) return null;
const b = -(r + s), c = r * s, E = "x^2" + (b ? (b > 0 ? " + " : " - ") + (Math.abs(b) === 1 ? "" : Math.abs(b)) + "x" : "") + (c > 0 ? " + " : " - ") + Math.abs(c), val = x * x + b * x + c;
return choose("Le nombre " + M(N(x)) + " est-il solution de l'équation " + M(E + " = 0") + " ?", [["oui", ok, "Remplace x par " + x + " et calcule."], ["non", !ok, "Remplace x par " + x + " et calcule."]],
"Pour " + M("x = " + N(x)) + " : " + M(NP(x) + "^2" + (b ? (b > 0 ? " + " : " - ") + Math.abs(b) + " \\times " + NP(x) : "") + (c > 0 ? " + " : " - ") + Math.abs(c) + " = " + N(val)) + (ok ? " : on obtient 0, donc " + M(N(x)) + " est solution." : " : on n'obtient pas 0, donc " + M(N(x)) + " n'est pas solution."), "tester-solution"); };
const eqNeg3x = () => { const x = pk([1, -1]) * ri(1, 9), a = -ri(2, 9), b = pk([1, -1]) * ri(1, 15), c = a * x + b;
return V("Résous : " + M(a + "x " + (b < 0 ? "- " + -b : "+ " + b) + " = " + c) + ".", x, M(a + "x = " + c + (b < 0 ? " + " + -b : " - " + b) + " = " + (c - b)) + ", puis " + M("x = " + (c - b) + " \\div (" + a + ") = " + x) + ".", "eq-neg",
[GR(M(a + "x") + " = ?", c - b, M(a + "x = " + (c - b)) + ".")], [TR(-x, "On divise par " + a + " : attention au signe."), TR(r6((c + b) / a), (b < 0 ? "On ajoute " + -b : "On enlève " + b) + " des deux côtés.")].filter((t) => t.v !== x)); };
const penseNombre3x = () => { const x = ri(2, 15) * pk([1, 1, -1]), a = ri(2, 6), b = ri(2, 20), t = pk([0, 1]), r = t ? a * (x + b) : a * x + b;
return V("Je pense à un nombre. " + (t ? "Je lui ajoute " + b + ", puis je multiplie le résultat par " + a : "Je le multiplie par " + a + ", puis j'ajoute " + b) + ". J'obtiens " + M(N(r)) + ". Quel est le nombre de départ ?", x,
"Avec " + M("x") + " le nombre de départ : " + M((t ? a + "(x + " + b + ")" : a + "x + " + b) + " = " + N(r)) + " ; " + (t ? M("x + " + b + " = " + N(r / a)) : M(a + "x = " + N(r - b))) + ", donc " + M("x = " + N(x)) + ".", "pense-nombre", [],
[TR(r6(t ? r / a + b : (r + b) / a), "On remonte le programme avec les opérations inverses."), TR(r6(t ? (r - b) / a : r / a - b), "Les opérations inverses se font dans l'ordre inverse.")].filter((q) => q.v !== x)); };
reprise("eq1", { 1: [old("eq1", 2, ["decimaux"]), old("eq1", 2, ["moins-paren"]), eqTest3x, eqNeg3x, penseNombre3x], 2: [old("eq1", 2, ["carres-elimines", "carres-simples"]), old("eq1", 3, ["decparen"]), old("eq1", 2, ["moins-paren", "decimaux"])], 3: [old("eq1", 3, ["decparen", "dec-deuxparen"]), old("eq1", 3, ["paren3"]), old("eq1", 3, ["carres-deux"]), old("eq1", 2, ["carres-elimines"])] },
[["Tester une solution ; ax + b = c ; « je pense à un nombre »", ["tester-solution", "eq-neg", "pense-nombre"]], ["Équations à parenthèses et décimaux (5(7 − 2,2x) = 9 − 6x)", ["decparen", "dec-deuxparen", "paren3", "moins-paren"]], ["Équations où les x² s'éliminent", ["carres-elimines", "carres-simples", "carres-deux"]]],
["4x − 8 = 7x + 4, x + 9 = 5, 7x = 5, décimaux, −(…)", "Les x² s'éliminent, 5(7 − 2,2x) = 9 − 6x, parenthèses précédées de −", "Parenthèses et décimaux des deux côtés, (x + 2)² = x(x + 1), x² qui s'éliminent"]);
const eqOwn = (id, T) => { const P = {}; for (const lv of [1, 2, 3]) P[lv] = T[lv].map((cs) => old(id, lv, cs)); return P; };


const facteurCommun = () => { const a = pk([1, 2, 3, 4, 5, 6, 7, 9, -1, -2, -3, -4, -5, -6]), r = pk([1, 2, 3, 4, 5, 6, -1, -2, -3, -4, -5]); if (r === -a) return null;
const plus = R.rand() < 0.5, d = ri(1, 4), b = plus ? ri(1, 3) : d + ri(1, 3), k = plus ? b + d : b - d, e = ri(1, 9), c = plus ? -k * r - e : e - k * r; if (!c || c === e) return null;
const m = -k * r, F = "x " + (a > 0 ? "+ " + a : "- " + -a), L = (u, v) => (u === 1 ? "" : u) + "x " + (v > 0 ? "+ " + v : "- " + -v);
const eq = "(" + F + ")(" + L(b, c) + ") " + (plus ? "+" : "-") + " (" + F + ")(" + L(d, e) + ") = 0";
return QSet("Résous : " + M(eq) + ". Donne toutes les solutions, séparées par « ; ».", [-a, r],
"Le facteur " + M("(" + F + ")") + " est commun aux deux termes : " + M("(" + F + ")\\big[(" + L(b, c) + ") " + (plus ? "+" : "-") + " (" + L(d, e) + ")\\big] = 0") + ", soit " + M("(" + F + ")(" + L(k, m) + ") = 0") + ". Un produit est nul si l'un de ses facteurs est nul : " + M(F + " = 0") + " ou " + M(L(k, m) + " = 0") + ", donc " + M("x = " + -a) + " ou " + M("x = " + r) + ".",
{ ctx: "facteur-commun", guide: [GR("On factorise par " + M("(" + F + ")") + " : le second facteur réduit s'écrit " + M((k === 1 ? "" : k) + "x + m") + ". Que vaut " + M("m") + " ?", m, M((plus ? c + " + " + e : c + " - " + (e < 0 ? "(" + e + ")" : e)) + " = " + m) + "."), TRX.GSet("Les solutions ?", [-a, r], M((-a) + " \\,;\\, " + r) + ".")],
traps: [{ s: [a, -r], m: "Attention aux signes : x + " + Math.abs(a) + " = 0 donne x = −" + Math.abs(a) + "." }, { s: [-a], m: "Le second facteur s'annule aussi : il y a deux solutions." }, { s: [r], m: "N'oublie pas le facteur commun : il donne une solution." }] }); };
{ const E2 = eqOwn("eq2", { 1: [["deux-facteurs", "a-moins-x"], ["x-facteur"], ["carre-nul1", "facteur-frac"], ["construire1"]], 2: [["trois-facteurs", "facteur-positif"], ["carre-nul", "difference-carres"], ["erreur", "ramener-x"], ["construire-eq"]], 3: [["trois-mix", "carre-ramener"], ["simplifier-interdit"], ["construire"]] });
E2[3].push(facteurCommun, facteurCommun);

E2[3] = E2[3].map((f) => () => { const q = f(); if (q && q.traps) q.traps = q.traps.map((t) => Object.assign({}, t, { m: String(t.m || "").replace(/Tu as perdu \\\(x = [^)]*\\\)\./, "Tu as perdu une solution : celle qui annule ce facteur.") })); return q; });
own("eq2", E2, (TECH.eq2 || []).map((x) => [x[0], x[1].filter((c) => c !== "pas-zero")]).concat([["Factoriser par un facteur commun, puis produit nul", ["facteur-commun"]]]), COMPS.eq2); }
own("eq2fact", { 1: [old("eq2fact", 1, ["direct", "direct-plus"]), old("eq2fact", 1, ["direct-frac"]), old("eq2fact", 1, ["evidence"]), old("eq2fact", 1, ["diffcarres1"])],
2: [old("eq2fact", 2, ["carre-egal"]), old("eq2fact", 2, ["evidence-frac"]), old("eq2fact", 2, ["methode"]), old("eq2fact", 1, ["diffcarres1"]), old("eq2fact", 1, ["direct-frac"])],
3: [old("eq2fact", 3, ["frac-coef"]), old("eq2fact", 3, ["facteur-commun"]), old("eq2fact", 3, ["carres-egaux"]), old("eq2fact", 2, ["carre-egal"]), old("eq2fact", 2, ["evidence-frac"])] },
[["Équations x² = a (et (x − 3)² = 25)", ["direct", "direct-plus", "direct-frac", "carre-egal", "frac-coef"]], ["Factoriser pour se ramener à un produit nul", ["evidence", "evidence-frac", "facteur-commun"]], ["Différence de deux carrés = 0 ; choisir la méthode", ["diffcarres1", "carres-egaux", "methode"]]],
["x² = 49, x² + 1 = −24 (aucune solution), 4x² = 1, y² = 2y, x² − 36 = 0", "(x − 3)² = 25, 14t² + 35t = 0, choisir la méthode, x² − 36 = 0", "(x² − 58)/3 = 2, facteur commun, (5x − 13)² = (3x − 11)², (x − 3)² = 25"]);



const HIST = [["l'âge auquel des personnes ont trouvé leur premier emploi", "Âge (ans)", 18, 4, "personnes"], ["la taille des élèves d'un collège", "Taille (cm)", 140, 10, "élèves"], ["la durée du trajet domicile–collège", "Durée (min)", 0, 10, "élèves"], ["la masse des pommes d'une récolte", "Masse (g)", 100, 20, "pommes"]];
const histo = (lv) => () => { const [obj, col, a0, w, who] = pk(HIST), k = 5, st = lv === 1 ? 10 : 5, E = Array.from({ length: k }, () => ri(2, 30) * st), tot = E.reduce((a, b) => a + b, 0);
const cls = (i) => "[" + (a0 + i * w) + " \\,;\\, " + (a0 + (i + 1) * w) + "[";
const t = pk(lv === 1 ? [0, 1, 4] : lv === 2 ? [0, 2, 3, 4] : [2, 3, 5]), miss = t === 4 ? ri(0, k - 1) : -1;
const tab = M("\\begin{array}{c|c} \\text{" + col + "} & \\text{Effectif} \\\\ \\hline " + E.map((e, i) => cls(i) + " & " + (i === miss ? "?" : e)).join(" \\\\ ") + " \\end{array}");
const pre = "Une enquête porte sur " + obj + ". Les résultats (classes de même amplitude, représentés par un histogramme) sont dans ce tableau :<br>" + tab + "<br>";
const j = ri(1, k - 2), b = a0 + j * w;
if (t === 0) { const v = E.slice(j).reduce((a, x) => a + x, 0); return V(pre + "Combien de " + who + " ont une valeur supérieure ou égale à " + b + " ?", v, "On additionne les effectifs des classes à partir de " + b + " : " + M(E.slice(j).join(" + ") + " = " + v) + ".", "histo-aumoins", [], [TR(E[j], "Il faut toutes les classes à partir de " + b + "."), TR(tot - v, "C'est le nombre de valeurs inférieures à " + b + ".")]); }
if (t === 1) { const v = E.slice(0, j).reduce((a, x) => a + x, 0); return V(pre + "Combien de " + who + " ont une valeur strictement inférieure à " + b + " ?", v, "Classes avant " + b + " : " + M(E.slice(0, j).join(" + ") + " = " + v) + ".", "histo-moins", [], [TR(v + E[j], "La classe " + cls(j).replace(/\\,/g, "") + " commence à " + b + " : elle n'est pas comptée.")]); }
if (t === 2) { const i = ri(0, k - 1), f = (E[i] / tot) * 100; return VR(pre + "Quelle est la fréquence de la classe " + M(cls(i)) + ", en % arrondi au dixième ? (donne seulement le nombre)", +f.toFixed(1), 0.1, "Effectif total " + M(N(tot)) + " ; " + M(Fr(E[i], N(tot)) + " \\approx " + N(+(E[i] / tot).toFixed(4))) + ", soit environ " + M(N(+f.toFixed(1)) + "\\,\\%") + ".", "histo-freq", [GR("Effectif total ?", tot, M(N(tot)) + ".")], [TR(E[i], "C'est l'effectif ; la fréquence est effectif ÷ total.")]); }
if (t === 3) { const i = ri(0, k - 1); let jj = ri(0, k - 1); if (jj === i || E[i] === E[jj]) return null; const s = st; return V(pre + "Dans l'histogramme, le rectangle de la classe " + M(cls(i)) + " a une hauteur de " + M(N(E[i] / s) + U("cm")) + ". Quelle est la hauteur du rectangle de la classe " + M(cls(jj)) + " (en cm) ?", r6(E[jj] / s), "Les classes ont la même amplitude : les hauteurs sont proportionnelles aux effectifs. " + M(N(E[i] / s)) + " cm pour " + E[i] + ", donc 1 cm pour " + s + " ; " + M(E[jj] + " \\div " + s + " = " + N(r6(E[jj] / s))) + " cm.", "histo-hauteur", [GR("Effectif représenté par 1 cm ?", s, s + ".")], [TR(E[jj], "On demande une hauteur en cm, pas un effectif.")]); }
if (t === 4) return SO(() => V(pre + "L'effectif de la classe " + M(cls(miss)) + " a été effacé. L'effectif total est " + M(N(tot)) + ". Quel est l'effectif manquant ?", E[miss], M(N(tot) + " - (" + E.filter((_, i) => i !== miss).join(" + ") + ") = " + E[miss]) + ".", "histo-manquant", [], [TR(tot, "On demande l'effectif de la classe effacée.")]))();
const v = E.slice(j).reduce((a, x) => a + x, 0), f = (v / tot) * 100; return VR(pre + "Quel pourcentage des " + who + " ont une valeur d'au moins " + b + " ? (en %, arrondi au dixième ; donne seulement le nombre)", +f.toFixed(1), 0.1, "Effectif : " + M(E.slice(j).join(" + ") + " = " + v) + " sur " + M(N(tot)) + " ; " + M(Fr(v, N(tot)) + " \\approx " + N(+(v / tot).toFixed(4))) + ", soit environ " + M(N(+f.toFixed(1)) + "\\,\\%") + ".", "histo-pct", [GR("Effectif concerné ?", v, M(v) + ".")], [TR(v, "C'est l'effectif ; on demande un pourcentage.")]); };
reprise("diagr", { 1: [histo(1)], 2: [histo(2), histo(2)], 3: [histo(3), histo(3)] }, [["Histogramme (classes de même amplitude) : lire, compléter, fréquences", ["histo-*"]]],
["Moyenne, diagramme circulaire, histogramme : effectifs au moins / moins que", "Moyenne à compléter, histogramme : fréquence, hauteur des rectangles, effectif manquant", "Histogramme : fréquences, hauteurs, pourcentage « au moins » ; moyenne"]);

reprise("quartiles", { 1: [old("quartiles", 1, ["etendue"])], 2: [old("quartiles", 1, ["etendue", "temperature"]), old("quartiles", 2, ["mediane-sens"])], 3: [old("quartiles", 3, ["mediane-effectifs"]), old("quartiles", 3, ["mediane-ajout"]), old("quartiles", 1, ["etendue", "temperature"])] },
[["Étendue d'une série (3e)", ["etendue", "temperature", "max"]]], ["Médiane, étendue d'une série brute", "Médiane d'un tableau, étendue, températures, interpréter", "Médiane d'un tableau d'effectifs, ajout d'une valeur, étendue"]);

const enfants = () => { const t = pk([0, 1, 2]);
if (t === 0) return VF("On suppose que la probabilité d'avoir une fille ou un garçon est la même. Un couple a deux enfants. Quelle est la probabilité qu'ils aient deux garçons ? (fraction)", 0.25, "Issues équiprobables (aîné, cadet) : GG, GF, FG, FF. Une seule est favorable : " + M(Fr(1, 4)) + ".", "deux-enfants", [GR("Nombre d'issues ?", 4, "4.")], [TR(1 / 3, "GF et FG sont deux issues différentes."), TR(0.5, "Il faut deux garçons.")]);
if (t === 1) return VF("On suppose que la probabilité d'avoir une fille ou un garçon est la même. Un couple a deux enfants. Quelle est la probabilité qu'ils aient au moins une fille ? (fraction)", 0.75, "C'est l'événement contraire de « deux garçons » : " + M("1 - " + Fr(1, 4) + " = " + Fr(3, 4)) + ".", "deux-enfants", [GR("Probabilité de deux garçons ?", 0.25, M(Fr(1, 4)) + ".")], [TR(0.5, "Compte les issues GF, FG, FF."), TR(0.25, "C'est la probabilité de deux filles.")]);
return VF("On suppose que la probabilité d'avoir une fille ou un garçon est la même. Un couple a deux enfants. Quelle est la probabilité qu'ils aient un garçon et une fille ? (fraction)", 0.5, "Issues GG, GF, FG, FF : GF et FG sont favorables, " + M(Fr(2, 4) + " = " + Fr(1, 2)) + ".", "deux-enfants", [], [TR(0.25, "GF et FG sont deux issues différentes."), TR(1 / 3, "Les 4 issues sont équiprobables.")]); };
const urne2 = (lv) => () => { const a = ri(1, 3), b = ri(1, 3), c = pk(["bleue", "rouge", "verte"]), d = pk(["violette", "jaune", "blanche"]), n = a + b, t = pk([0, 1]);
const fav = t ? 2 * a * b : b * b; return VF("Une urne contient " + a + " boule" + (a > 1 ? "s " + c + "s" : " " + c) + " et " + b + " boule" + (b > 1 ? "s " + d + "s" : " " + d) + ". On tire une boule, on note sa couleur, on la remet, puis on en tire une seconde. Quelle est la probabilité de tirer " + (t ? "deux boules de couleurs différentes" : "deux boules " + d + "s") + " ? (fraction ; aide : tableau à double entrée)", fav / (n * n), "Le tableau à double entrée a " + M(n + " \\times " + n + " = " + n * n) + " cases équiprobables ; " + fav + " sont favorables : " + M(FrS(fav, n * n)) + ".", "urne-remise", [GR("Nombre de cases du tableau ?", n * n, M(n * n) + ".")], [TR(b / n, "Il y a deux tirages."), TR((2 * b) / n, "Les probabilités ne s'additionnent pas ici.")]); };
const stab = (lv) => () => { const t = lv === 1 ? 0 : pk([0, 1, 2]);
if (t === 0) { const n = pk([1000, 10000, 5000]), k = Math.round((n / 6) * (1 + (R.rand() - 0.5) * 0.06)); return choose("On lance un dé équilibré " + N(n).replace(/\\,/g, " ") + " fois ; la face 6 sort " + D(k) + " fois. De quel nombre la fréquence d'apparition du 6 est-elle proche ?", sh([[M(Fr(1, 6)) + " (la probabilité d'obtenir 6)", true], [M(Fr(1, 2)), false, "Il y a 6 faces équiprobables."], [M("0{,}6"), false, "Ce n'est pas 6 dixièmes."]]), "Fréquence " + M(Fr(D(k).replace(/ /g, "\\,"), N(n)) + " \\approx " + N(+(k / n).toFixed(3))) + " : pour un grand nombre de lancers, elle se stabilise autour de la probabilité " + M(Fr(1, 6) + " \\approx 0{,}167") + ".", "freq-stab"); }
if (t === 1) { const n = pk([20, 50]), k = Math.round(n * pk([0.3, 0.4, 0.06])); return choose("Sur " + n + " lancers d'un dé équilibré, Noé obtient " + k + " fois le 6. Que peut-on dire ?", sh([["Rien d'anormal : sur peu de lancers, la fréquence peut s'éloigner de la probabilité", true], ["Le dé est forcément truqué", false, "Avec peu de lancers, la fréquence varie beaucoup."], ["La probabilité d'obtenir 6 vaut " + D(r6(k / n)), false, "Une fréquence n'est pas la probabilité."]]), "La fréquence " + M(Fr(k, n)) + " varie d'une série à l'autre ; elle ne se stabilise autour de " + M(Fr(1, 6)) + " que pour un grand nombre de lancers.", "freq-stab"); }
const p = pk([0.25, 0.4, 0.15, 0.3]), n = pk([2000, 5000, 10000]); return V("Une simulation de " + D(n) + " tirages donne une fréquence qui se stabilise autour de " + D(p) + " pour l'événement « gagner ». Environ combien de parties gagnantes peut-on prévoir sur " + D(n * 2) + " parties ?", r6(p * n * 2), "La fréquence se stabilise autour de la probabilité " + D(p) + " : " + M(N(p) + " \\times " + N(n * 2) + " = " + N(r6(p * n * 2))) + ".", "freq-prevoir", [], [TR(r6(p * n), "On demande pour " + D(n * 2) + " parties.")]); };


const freqEst = (lv) => () => { const o = pk([["une punaise", "tombe sur la pointe"], ["un bouchon de bouteille", "retombe debout"], ["une pièce de jeu en forme de cône", "tombe sur sa base"], ["un gobelet en plastique", "retombe sur le côté"]]),
n = pk(lv === 1 ? [200, 500] : lv === 2 ? [400, 800, 2000] : [1500, 2500, 3000]), p = ri(18, 72) / 100, k = Math.round(n * p * (1 + (R.rand() - 0.5) * 0.04)), f = k / n;
if (Math.abs(f - 0.5) < 0.04) return null;
return VR("On lance " + o[0] + " " + D(n) + " fois : " + (o[0].startsWith("un ") ? "il " : "elle ") + o[1] + " " + D(k) + " fois. Donne une estimation de la probabilité qu'" + (o[0].startsWith("un ") ? "il" : "elle") + " " + o[1] + " (nombre décimal, arrondi au centième).", f, 0.01,
"Sur un grand nombre de lancers, la fréquence se stabilise autour de la probabilité : " + M(Fr(D(k).replace(/ /g, "\\,"), D(n).replace(/ /g, "\\,")) + " \\approx " + N(+f.toFixed(2))) + ".", "freq-estimer", [GR("Fréquence observée (fraction acceptée) ?", f, M(Fr(D(k).replace(/ /g, "\\,"), D(n).replace(/ /g, "\\,"))) + ".")], [TR(r6(1 - f), "On demande l'événement « " + o[1] + " ».")]); };
reprise("proba", { 1: [stab(1), old("proba", 2, ["remise"]), freqEst(1)], 2: [enfants, urne2(2), stab(2), old("proba", 2, ["somme", "produit"]), freqEst(2)], 3: [old("proba", 3, ["au-moins-de2", "au-moins-pieces3"]), old("proba", 3, ["meme-couleur"]), enfants, urne2(3), stab(3), freqEst(3)] },
[["Deux épreuves : tableau à double entrée, au moins un", ["deux-enfants", "urne-remise", "remise", "somme", "produit", "au-moins-*", "meme-couleur", "pieces"]], ["Fréquences et probabilités (stabilisation)", ["freq-stab", "freq-prevoir", "freq-estimer"]]],
["Probabilité à une épreuve, contraire, fréquence et probabilité, tirage avec remise", "Deux enfants, urne avec remise (tableau), somme de deux dés, fréquences", "Au moins un 6 en deux lancers, même couleur, deux enfants, simulation"]);
own("proba2", { 1: [old("proba2", 1, ["contraire"]), old("proba2", 1, ["contraire-sac"]), old("proba2", 1, ["loi"]), old("proba2", 2, ["deux-chemins"]), enfants, old("proba2", 3, ["cartes"])],
2: [old("proba2", 2, ["independantes"]), old("proba2", 2, ["deux-chemins"]), old("proba2", 2, ["sans-remise"]), old("proba2", 1, ["loi"]), urne2(2), old("proba2", 3, ["cartes"])],
3: [old("proba2", 3, ["cartes"]), old("proba2", 2, ["sans-remise"]), old("proba2", 2, ["independantes"]), urne2(3), old("proba2", 1, ["contraire-sac"])] },
[["Événement contraire, somme des probabilités", ["contraire", "contraire-sac", "loi"]], ["Deux épreuves (tableau à double entrée)", ["independantes", "deux-chemins", "sans-remise", "urne-remise", "deux-enfants"]], ["Dénombrer des issues (jeu de cartes)", ["cartes"]]],
["Contraire, loi d'une roue, deux tirages avec remise, deux enfants", "Dé puis pièce, avec et sans remise, urne (tableau)", "Jeu de 32 cartes, sans remise, deux épreuves, contraire"]);

const notation = (lv) => () => { const g = pk(["f", "g", "h"]), a = ri(-6, 9) || 3, b = ri(-20, 30) || 15, t = pk([0, 1]), A = M(a), B = M(b), G = M(g);
const opts = t === 0 ? [[B + " est l'image de " + A + " par " + G, true], [A + " est l'image de " + B + " par " + G, false, "L'image est le résultat, à droite du signe égal."], [B + " est un antécédent de " + A + " par " + G, false, "Un antécédent est le nombre entre parenthèses."]]
: [[A + " est un antécédent de " + B + " par " + G, true], [B + " est un antécédent de " + A + " par " + G, false, "Un antécédent est le nombre entre parenthèses."], [A + " est l'image de " + B + " par " + G, false, "L'image est le résultat, à droite du signe égal."]];
return choose("L'égalité " + M(g + "(" + a + ") = " + b) + " signifie :", sh(opts), M(g + "(" + a + ") = " + b) + " : " + B + " est l'image de " + A + ", et " + A + " est un antécédent de " + B + ".", "notation"); };
const antEq = (lv) => () => { const a = pk([-3, -2, 2, 3, 4, 5, -4, 6]), b = ri(-9, 9), y = ri(-12, 15); if ((y - b) % a === 0 && lv === 3) return null; if (lv < 3 && (y - b) % a !== 0) return null;
return VF("Détermine par le calcul l'antécédent de " + M(y) + " par la fonction " + M("f") + " définie par " + M("f(x) = " + a + "x " + (b < 0 ? "- " + -b : "+ " + b)) + "." + (lv === 3 ? " (fraction irréductible)" : ""), (y - b) / a, "On résout " + M(a + "x " + (b < 0 ? "- " + -b : "+ " + b) + " = " + y) + " : " + M(a + "x = " + (y - b)) + ", donc " + M("x = " + FrS(y - b, a)) + ".", "antecedent-eq", [GR("Valeur de " + a + "x ?", y - b, M(y - b) + ".")], [TR(a * y + b, "C'est l'image de " + y + " ; on cherche le nombre dont l'image est " + y + "."), TR((y + b) / a, "Attention au signe en passant " + b + " de l'autre côté.")]); };
const antProd = () => { const p = ri(-6, 6), q = ri(-9, 9), a = pk([1, 2, 3]); if (p === q || !a) return null; const r1 = p, r2 = q;
return QSet("Détermine les antécédents de 0 par la fonction " + M("g") + " définie par " + M("g(x) = (" + (a === 1 ? "" : a) + "x " + (a * p < 0 ? "+ " + -a * p : "- " + a * p) + ")(x " + (q < 0 ? "+ " + -q : "- " + q) + ")") + ". Donne les solutions séparées par « ; ».", [r1, r2], "On résout " + M("g(x) = 0") + " : un produit est nul si l'un de ses facteurs est nul : " + M("x = " + r1) + " ou " + M("x = " + r2) + ".", { ctx: "antecedents-produit", traps: [] }); };
const aireFn = (lv) => () => { const P = pk([20, 24, 30, 36, 40]), h = P / 2, x = ri(2, h - 2);
if (lv === 1) return QE("Un rectangle a un périmètre de " + M(P + U("cm")) + " et un côté de longueur " + M("x") + " (en cm). Exprime son aire " + M("A(x)") + " en fonction de " + M("x") + ".", "x*(" + h + "-x)", "L'autre côté mesure " + M(h + " - x") + " (demi-périmètre " + h + ") : " + M("A(x) = x(" + h + " - x)") + ".", "aire-fonction");
return V("Un rectangle a un périmètre de " + M(P + U("cm")) + ". On note " + M("x") + " la longueur d'un côté et " + M("A(x)") + " son aire. Calcule " + M("A(" + x + ")") + " (en cm²).", x * (h - x), "L'autre côté mesure " + M(h + " - " + x + " = " + (h - x)) + " : " + M("A(" + x + ") = " + x + " \\times " + (h - x) + " = " + x * (h - x)) + ".", "aire-fonction", [GR("Longueur de l'autre côté ?", h - x, M(h - x) + ".")], [TR(x * (P - x), "Le demi-périmètre est " + h + ".")]); };
own("fimg", { 1: [old("fimg", 1, ["image-poly"]), old("fimg", 1, ["lire-image"]), old("fimg", 1, ["preimage-aff"]), notation(1), antEq(1)],
2: [old("fimg", 2, ["lire-preimages"]), old("fimg", 2, ["preimage-carre"]), old("fimg", 2, ["erreur"]), antEq(2), antProd, notation(2)],
3: [antProd, antEq(3), aireFn(3), old("fimg", 3, ["parametre"]), old("fimg", 2, ["lire-preimages"]), old("fimg", 1, ["ordonnee-origine"])] },
[["Notations et vocabulaire (image, antécédent) ; calculer une image", ["notation", "image-poly", "ordonnee-origine", "erreur", "parametre", "aire-fonction"]], ["Lire une image ou des antécédents sur une courbe", ["lire-image", "lire-preimages"]], ["Antécédent par le calcul (équation, produit nul)", ["preimage-aff", "antecedent-eq", "antecedents-produit", "preimage-carre"]]],
["g(3) = 15 : image et antécédent, image par le calcul, lecture graphique, antécédent de 10 par f(x) = −3x − 4", "Antécédents lus sur une courbe, antécédents de 22 par x² − 3, antécédents de 0 par (3x + 6)(x − 9)", "Antécédent fractionnaire, produit nul, aire d'un rectangle de périmètre 30 cm, f(x) = ax²"]);
const allure = () => { const a = pk([1, -1]), b = pk([1, -1]);
return choose("La droite qui représente une fonction affine " + M("f(x) = ax + b") + " " + (a > 0 ? "monte" : "descend") + " de gauche à droite et coupe l'axe des ordonnées " + (b > 0 ? "au-dessus" : "au-dessous") + " de l'origine. Que peut-on dire de " + M("a") + " et " + M("b") + " ?", [[M("a > 0") + " et " + M("b > 0"), a > 0 && b > 0], [M("a > 0") + " et " + M("b < 0"), a > 0 && b < 0], [M("a < 0") + " et " + M("b > 0"), a < 0 && b > 0], [M("a < 0") + " et " + M("b < 0"), a < 0 && b < 0]], "Le signe de " + M("a") + " (coefficient directeur) se lit au sens de la droite ; " + M("b") + " (ordonnée à l'origine) est l'ordonnée du point d'intersection avec l'axe des ordonnées.", "allure"); };
own("affine", { 1: [old("affine", 1, ["image"]), old("affine", 1, ["image-lue", "b-lu"]), old("affine", 1, ["taxi", "velo"]), allure, old("affine", 1, ["pente"])],
2: [old("affine", 2, ["antecedent"]), old("affine", 2, ["expression"]), old("affine", 2, ["expression-lue", "graphe"]), allure, old("affine", 1, ["pente"])],
3: [old("affine", 3, ["parallele"]), old("affine", 3, ["expression-fraction"]), old("affine", 3, ["forfaits", "temperature"]), old("affine", 2, ["pente-fraction"])] },
[["Image, antécédent par une fonction affine", ["image", "antecedent", "taxi", "velo", "forfaits", "temperature"]], ["Lire une fonction affine sur sa droite (signes de a et b, ordonnée à l'origine)", ["image-lue", "b-lu", "allure", "expression-lue", "graphe", "pente-fraction", "expression-fraction"]], ["Déterminer l'expression d'une fonction affine", ["expression", "pente", "parallele"]]],
["Image, lecture sur la droite, location, signes de a et b", "Antécédent, expression à partir de deux images, lecture graphique, signes", "Droites parallèles, lecture fine, comparer deux forfaits, Celsius → Fahrenheit"]);
const linea = (lv) => () => { const a = pk([1.5, 2.5, 3, 4, 0.8, 1.2]), x = pk([2, 4, 5]), k = pk([3, 2, 5, 1.5]), y = r6(a * x);
return V("Une fonction linéaire " + M("f") + " vérifie " + M("f(" + x + ") = " + N(y)) + ". Sans calculer son coefficient, calcule " + M("f(" + N(r6(k * x)) + ")") + ".", r6(k * y), M(N(r6(k * x))) + " = " + M(N(k) + " \\times " + x) + ", donc " + M("f(" + N(r6(k * x)) + ") = " + N(k) + " \\times " + N(y) + " = " + N(r6(k * y))) + " (linéarité).", "linearite", [], [TR(r6(y + r6(k * x) - x), "Une fonction linéaire multiplie, elle n'ajoute pas.")]); };
own("linfn", { 1: [old("linfn", 1, ["coef", "image"]), old("linfn", 1, ["antecedent"]), old("linfn", 2, ["contexte-*"]), linea(1), lin3x],
2: [old("linfn", 2, ["point"]), old("linfn", 2, ["contexte-*"]), old("linfn", 2, ["pourcentage-*"]), linea(2)],
3: [old("linfn", 3, ["composition"]), old("linfn", 3, ["intersection"]), old("linfn", 3, ["somme-images"]), old("linfn", 2, ["point"])] },
[["Reconnaître une fonction linéaire ; image, antécédent, coefficient", ["reconnaitre-lineaire", "coef", "image", "antecedent", "point"]], ["Modéliser (proportionnalité, pourcentages)", ["contexte-*", "pourcentage-*", "composition"]], ["Propriétés : linéarité, intersection avec une droite", ["linearite", "somme-images", "intersection"]]],
["Coefficient, image, antécédent, d(x) = 5x, linéarité", "Droite passant par un point, proportionnalité, + 5 % = × 1,05, linéarité", "Évolutions successives, intersection avec une fonction affine, f(3) + f(5)"]);
const phen = () => { const h0 = pk([20, 24, 30, 15]), r = pk([1.5, 2, 2.5, 3]), t = ri(2, Math.floor(h0 / r) - 1);
return V("Une bougie mesure " + M(h0 + U("cm")) + ". En brûlant, elle diminue de " + M(N(r) + U("cm")) + " par heure. Quelle est sa hauteur (en cm) au bout de " + t + " h ?", r6(h0 - r * t), "Fonction affine " + M("h(t) = " + h0 + " - " + N(r) + "t") + " : " + M("h(" + t + ") = " + h0 + " - " + N(r) + " \\times " + t + " = " + N(r6(h0 - r * t))) + " cm.", "bougie", [], [TR(r6(r * t), "C'est la longueur brûlée, pas la hauteur restante.")]); };
own("modaff", { 1: [old("modaff", 1, ["musique", "forfait", "piscine", "taxi"]), old("modaff", 1, ["cartes", "velos"]), phen, old("modaff", 2, ["abonnement"])],
2: [old("modaff", 2, ["abonnement", "location"]), old("modaff", 2, ["expr-seance", "expr-km"]), old("modaff", 3, ["bougie"]), old("modaff", 1, ["musique", "forfait"])],
3: [old("modaff", 3, ["bougie", "reservoir"]), old("modaff", 3, ["benefice"]), old("modaff", 2, ["expr-km", "expr-seance"]), old("modaff", 2, ["location"])] },
[["Calculer avec un tarif (part fixe + prix unitaire)", ["musique", "taxi", "forfait", "piscine"]], ["Écrire la fonction (expression, à partir de deux valeurs)", ["expr-*", "cartes", "velos"]], ["Comparer deux offres, seuil de rentabilité", ["abonnement", "location", "benefice"]], ["Phénomène continu (bougie, réservoir)", ["bougie", "reservoir"]]],
["Tarif avec part fixe, deux valeurs → tarif, bougie, abonnement", "Comparer deux offres, écrire C(x), bougie, réservoir", "Bougie, réservoir, bénéfice, comparer, écrire C(x)"]);
own("tabval", { 1: [old("tabval", 1, ["affine", "carre"]), old("tabval", 1, ["lire-image", "lire-antecedent"]), old("tabval", 1, ["tableau"])],
2: [old("tabval", 2, ["second-degre", "location"]), old("tabval", 2, ["antecedent"]), old("tabval", 2, ["deux-antecedents", "tableau-lu"]), old("tabval", 1, ["tableau"])],
3: [old("tabval", 3, ["produit"]), old("tabval", 3, ["prolonger", "antecedent-hors"]), old("tabval", 3, ["pente", "ordonnee"]), old("tabval", 2, ["antecedent"])] },
[["Calculer des images pour compléter un tableau de valeurs", ["affine", "carre", "second-degre", "location", "produit"]], ["Passer du graphique au tableau (lire images et antécédents)", ["lire-image", "lire-antecedent", "deux-antecedents", "tableau-lu", "prolonger", "antecedent-hors"]], ["Antécédent par le calcul ; fonction affine à partir d'un tableau", ["tableau", "antecedent", "pente", "ordonnee"]]],
["Images (x + 8, x² − 3), lecture graphique, tableau d'une fonction affine", "2x² + x, location, antécédent par le calcul, lecture de deux antécédents", "(x − 2)(x + 3), prolonger une droite, a et b à partir d'un tableau, antécédent"]);
reprise("lectgraph", { 1: [old("lectgraph", 1, ["lire-image", "lire-antecedent"]), old("lectgraph", 1, ["ordonnee"])], 2: [old("lectgraph", 1, ["lire-image", "lire-antecedent"]), old("lectgraph", 2, ["valeur-max", "valeur-min"]), old("lectgraph", 2, ["nb-solutions"])], 3: [old("lectgraph", 3, ["f-egal-g"]), old("lectgraph", 2, ["nb-solutions", "max-intervalle", "min-intervalle"]), old("lectgraph", 1, ["nb-zeros", "zero"])] },
[["Images et antécédents lus sur une courbe (notation f(x))", ["lire-image", "lire-antecedent", "ordonnee", "nb-solutions", "nb-zeros", "zero", "f-egal-g"]], ["Maximum, minimum d'une fonction sur un graphique", ["valeur-max", "valeur-min", "max-intervalle", "min-intervalle"]]],
["Graphiques de grandeurs, lire f(2), lire un antécédent", "Lire des images et des antécédents, maximum, nombre de solutions de f(x) = k", "Résoudre f(x) = g(x) graphiquement, antécédents de 0, maximum sur un intervalle"]);
own("ratio", { 1: [old("ratio", 1, ["recette"]), old("ratio", 1, ["partage"]), old("ratio", 1, ["simplifier"]), old("ratio", 2, ["partconnue"])],
2: [old("ratio", 2, ["partconnue"]), old("ratio", 2, ["ages"]), old("ratio", 2, ["trois"]), old("ratio", 1, ["simplifier"]), old("ratio", 1, ["recette"])],
3: [old("ratio", 3, ["ecart"]), old("ratio", 3, ["melange"]), old("ratio", 3, ["fraction"]), old("ratio", 2, ["trois"])] },
[["Écrire, simplifier un ratio ; recette", ["simplifier", "recette", "melange"]], ["Partager selon un ratio (deux ou trois parts)", ["partage", "trois", "ages"]], ["Une part, un écart ou une fraction connus", ["partconnue", "ecart", "fraction"]]],
["Recette, partager 210 € selon 2 : 5, simplifier 12 : 42, une part connue", "Une part connue, gain partagé, trois parts, ratio simplifié", "Écart entre deux parts, mélange de peinture, fraction d'un total, trois parts"]);

const propGeo = () => { const t = pk([0, 1, 2]);
if (t === 0) return choose("Le périmètre d'un cercle est-il proportionnel à son rayon ?", [["Oui : " + M("P = 2\\pi r") + ", coefficient " + M("2\\pi"), true], ["Non, car " + M("\\pi") + " n'est pas un nombre décimal", false, "Le coefficient peut être un nombre quelconque."], ["Non : quand le rayon double, le périmètre quadruple", false, "C'est l'aire qui est multipliée par 4."]], "Le périmètre se calcule en multipliant le rayon par " + M("2\\pi") + " : c'est une situation de proportionnalité.", "prop-geo");
if (t === 1) return choose("L'aire d'un carré est-elle proportionnelle à la longueur de son côté ?", [["Non : quand le côté double, l'aire est multipliée par 4", true], ["Oui, coefficient 4", false, "4 est le coefficient du périmètre, pas de l'aire."], ["Oui, coefficient 2", false, "Teste : côté 1 → aire 1 ; côté 2 → aire 4."]], "Côté 1 → aire 1 ; côté 2 → aire 4 : on ne multiplie pas par un même nombre. L'aire n'est pas proportionnelle au côté (le périmètre, si).", "prop-geo");
const r = ri(2, 9), k = pk([2, 3, 4]); return V("Le périmètre d'un cercle de rayon " + M(r + U("cm")) + " vaut environ " + M(N(r6(2 * Math.PI * r).toFixed(1)) + U("cm")) + ". Sans calculatrice, quel est le périmètre (au dixième) d'un cercle de rayon " + M(r * k + U("cm")) + " ?", +(2 * Math.PI * r).toFixed(1) * k, "Le périmètre est proportionnel au rayon : le rayon est multiplié par " + k + ", le périmètre aussi : " + M(N(+(2 * Math.PI * r).toFixed(1)) + " \\times " + k + " = " + N(r6(+(2 * Math.PI * r).toFixed(1) * k))) + " cm.", "prop-geo", [], [TR(+(2 * Math.PI * r).toFixed(1) * k * k, "Le périmètre est proportionnel au rayon (pas comme l'aire).")]); };
reprise("prop", { 2: [propGeo], 3: [propGeo] }, [["Proportionnalité en géométrie (périmètre, aire)", ["prop-geo"]]]);
const debit1 = (lv) => () => { const t = lv === 1 ? 0 : 1;
if (t === 0) { const d = pk([12, 15, 18, 8, 25]), m = ri(3, 9); return V("Un robinet a un débit de " + M(d + U("L/min")) + ". Combien de litres coulent en " + m + " minutes ?", d * m, M(d + " \\times " + m + " = " + d * m) + " L.", "debit-simple", [], [TR(r6(d / m), "Volume = débit × durée.")]); }
const d = pk([328, 250, 410, 180]), m = pk([2, 3, 5]); return V("Le débit moyen d'un fleuve est de " + M(d + U("m³/s")) + ". Combien de litres d'eau passent en " + m + " min ? (donne la valeur exacte)", d * m * 60 * 1000, m + " min = " + m * 60 + " s ; " + M(d + " \\times " + m * 60 + " = " + N(d * m * 60)) + " m³, et 1 m³ = 1 000 L : " + M(N(d * m * 60 * 1000)) + " L.", "debit-fleuve", [GR("Volume en m³ ?", d * m * 60, M(N(d * m * 60)) + " m³.")], [TR(d * m * 60, "Convertis les m³ en litres."), TR(d * m * 1000, "Convertis les minutes en secondes.")]); };
own("gquot", { 1: [old("gquot", 1, ["argent", "cuivre", "plomb", "verre", "alu", "fer", "or"]), old("gquot", 1, ["essence", "huile", "lait", "miel"]), old("gquot", 2, ["sable", "neige", "pierre", "sapin"]), old("gquot", 1, ["fer-obj", "or-obj", "argent-obj", "cuivre-obj", "verre-obj", "plomb-obj", "alu-obj"]), debit1(1)],
2: [old("gquot", 2, ["fer-bijou", "plomb-bijou", "alu-bijou", "cuivre-bijou", "argent-bijou", "or-bijou"]), old("gquot", 2, ["sable", "neige", "pierre", "sapin"]), old("gquot", 2, ["chambre", "classe", "musique", "estim-air"]), old("gquot", 2, ["erreur"]), debit1(2), debit1(1)],
3: [old("gquot", 3, ["cuve", "aquarium", "piscine"]), old("gquot", 3, ["arrosoir", "bouteille", "fontaine"]), old("gquot", 3, ["jardin", "douche", "cuisine"]), debit1(2), old("gquot", 2, ["fer-bijou", "plomb-bijou", "alu-bijou", "cuivre-bijou", "argent-bijou", "or-bijou"])] },
[["Masse volumique : calculer ρ, m ou V", ["argent", "cuivre", "plomb", "verre", "alu", "fer", "or", "essence", "huile", "lait", "miel", "fer-obj", "or-obj", "argent-obj", "cuivre-obj", "verre-obj", "plomb-obj", "alu-obj", "fer-bijou", "plomb-bijou", "alu-bijou", "cuivre-bijou", "argent-bijou", "or-bijou", "erreur"]], ["Conversions d'unités composées (kg/m³, g/cm³, t, m³)", ["sable", "neige", "pierre", "sapin", "chambre", "classe", "musique", "estim-air", "debit-fleuve"]], ["Débit : volume, durée (L/min, m³)", ["debit-simple", "cuve", "aquarium", "piscine", "arrosoir", "bouteille", "fontaine", "jardin", "douche", "cuisine"]]],
["Masse volumique d'un métal, masse d'un liquide, volume d'un objet, débit d'un robinet", "Bijoux (g/cm³ ↔ kg/m³), sable en t/m³, masse de l'air d'une salle, débit d'un fleuve en L", "Remplir une cuve, débit en L/min, durées en min et s, fleuve"]);
const reaction = () => { const v = pk([50, 80, 90, 110, 130]), t = pk([1, 2]);
return VR("Un conducteur met " + t + " s avant de commencer à freiner quand il voit un obstacle. Quelle distance parcourt-il pendant ce temps s'il roule à " + M(v + U("km/h")) + " ? (en m, au dixième)", +((v / 3.6) * t).toFixed(1), 0.1, M(v + U("km/h")) + " = " + M(N(v * 1000) + U("m") + " \\div 3\\,600" + U("s") + " \\approx " + N(+(v / 3.6).toFixed(2)) + U("m/s")) + " ; en " + t + " s : environ " + M(N(+((v / 3.6) * t).toFixed(1))) + " m.", "reaction", [GR("Vitesse en m/s (au centième) ?", +(v / 3.6).toFixed(2), M(N(+(v / 3.6).toFixed(2))) + ".", 0.01)], [TR(v * t, "Convertis d'abord les km/h en m/s.")]); };


const uniteRes = (lv) => () => { const C = [["Un cycliste parcourt " + M("45" + U("km")) + " en " + M("1{,}5" + U("h")) + ". On calcule " + M("45 \\div 1{,}5 = 30") + ".", "km/h", ["h/km", "km", "km·h"], "kilomètres divisés par des heures"],
["Un bloc de métal de " + M("540" + U("g")) + " a un volume de " + M("200" + U("cm³")) + ". On calcule " + M("540 \\div 200 = 2{,}7") + ".", "g/cm³", ["cm³/g", "g·cm³", "g"], "grammes divisés par des centimètres cubes"],
["Une baignoire de " + M("180" + U("L")) + " se remplit en " + M("12" + U("min")) + ". On calcule " + M("180 \\div 12 = 15") + ".", "L/min", ["min/L", "L", "L·min"], "litres divisés par des minutes"],
["Un sac de " + M("2{,}5" + U("kg")) + " de pommes coûte " + M("6" + U("€")) + ". On calcule " + M("6 \\div 2{,}5 = 2{,}4") + ".", "€/kg", ["kg/€", "€", "kg"], "euros divisés par des kilogrammes"]],
P = [["Un radiateur de " + M("2" + U("kW")) + " fonctionne pendant " + M("3" + U("h")) + ". On calcule " + M("2 \\times 3 = 6") + ".", "kWh", ["kW/h", "kW", "h/kW"], "kilowatts multipliés par des heures"],
["Une voiture roule à " + M("90" + U("km/h")) + " pendant " + M("2{,}5" + U("h")) + ". On calcule " + M("90 \\times 2{,}5 = 225") + ".", "km", ["km/h", "km·h²", "h"], "(km/h) × h : les heures se simplifient"],
["Un train parcourt " + M("390" + U("km")) + " à la vitesse moyenne de " + M("260" + U("km/h")) + ". On calcule " + M("390 \\div 260 = 1{,}5") + ".", "h", ["km/h", "km²/h", "km"], "km ÷ (km/h) : les kilomètres se simplifient"],
["Un robinet débite " + M("12" + U("L/min")) + " pendant " + M("25" + U("min")) + ". On calcule " + M("12 \\times 25 = 300") + ".", "L", ["L/min", "L·min²", "min"], "(L/min) × min : les minutes se simplifient"]];
const o = pk(lv === 1 ? C : lv === 2 ? C.concat(P) : P);
return choose(o[0] + " Quelle est l'unité de ce résultat ?", sh([[o[1], true]].concat(o[2].map((x) => [x, false, "Écris les unités dans le calcul : " + o[3] + "."]))), "Les unités suivent le calcul (" + o[3] + ") : le résultat est en " + o[1] + ".", "unite-resultat"); };

const errConv = () => { const w = pk(["Hugo", "Chloé", "Nathan", "Manon", "Lucas", "Jade"]), t = ri(0, 2);
if (t === 0) { const ms = pk([15, 20, 25, 12.5]), kmh = r6(ms * 3.6), bad = +(ms / 3.6).toFixed(1);
return V(w + " convertit " + M(N(ms) + U("m/s")) + " en km/h : « " + M(N(ms) + " \\div 3{,}6 \\approx " + N(bad)) + " km/h ». Trouve l'erreur, puis donne la bonne vitesse en km/h.", kmh,
"Erreur : en une heure, on parcourt bien plus qu'en une seconde ; des m/s vers les km/h, le nombre augmente, on multiplie par 3,6. " + M(N(ms) + " \\times 3{,}6 = " + N(kmh)) + " km/h.", "erreur",
[GR("Des m/s vers les km/h, le nombre doit augmenter : on multiplie par 3,6. Résultat ?", kmh, M(N(ms) + " \\times 3{,}6 = " + N(kmh)) + " km/h.")], [TR(bad, "C'est le résultat de " + w + " : " + D(bad) + " km/h, c'est l'allure d'une tortue !")]); }
if (t === 1) { const d = pk([12, 15, 18, 24, 30]), bad = r6(d / 60);
return V("Un robinet débite " + M(d + U("L/min")) + ". " + w + " convertit en litres par heure : « " + M(d + " \\div 60 = " + N(bad)) + " L/h ». Trouve l'erreur, puis donne le bon débit en L/h.", d * 60,
"Erreur : en une heure (60 min), il coule 60 fois plus qu'en une minute ; on multiplie par 60. " + M(d + " \\times 60 = " + N(d * 60)) + " L/h.", "erreur",
[GR("En une heure, il y a 60 minutes : combien de litres coulent en une heure ?", d * 60, M(d + " \\times 60 = " + N(d * 60)) + " L.")], [TR(bad, "C'est le résultat de " + w + " : moins d'un litre en une heure, alors qu'il en coule " + d + " chaque minute !")]); }
const m3 = pk([1.2, 1.8, 2.4, 3, 4.5]), lmin = r6(m3 * 1000 / 60), bad = r6(m3 * 1000);
return V("Une pompe débite " + M(N(m3) + U("m³/h")) + ". " + w + " convertit en litres par minute : « " + M(N(m3) + " \\times 1\\,000 = " + N(bad)) + " L/min ». Trouve l'erreur, puis donne le bon débit en L/min.", lmin,
"Erreur : " + M(N(m3) + U("m³")) + " = " + M(N(bad) + U("L")) + " coulent en une <b>heure</b>, pas en une minute ; il faut encore diviser par 60. " + M(N(bad) + " \\div 60 = " + N(lmin)) + " L/min.", "erreur",
[GR("Combien de litres en une heure ? (1 m³ = 1 000 L)", bad, M(N(m3) + " \\times 1\\,000 = " + N(bad)) + " L."), GR("Et en une minute ?", lmin, M(N(bad) + " \\div 60 = " + N(lmin)) + " L/min.")], [TR(bad, "C'est le résultat de " + w + " : ce sont des litres par heure, pas par minute.")]); };
reprise("ucomp", { 1: [uniteRes(1)], 2: [reaction, uniteRes(2), errConv], 3: [reaction, uniteRes(3)] }, [["Distance parcourue (km/h → m/s)", ["reaction"]], ["Unité d'un résultat (cohérence des unités)", ["unite-resultat"]]]);
reprise("valnum"); reprise("pow9"); reprise("relrep"); reprise("pct"); reprise("sci"); reprise("pyth"); reprise("reduire"); reprise("echelle"); reprise("statfreq"); reprise("progcalc"); reprise("structexpr"); reprise("cos4e"); reprise("thales4e"); reprise("fracadd");

const fourNo = (lv) => () => { for (let t = 0; t < 40; t++) { const q = NOFR4("automat", lv); if (q && !/^yohaku/.test(q.ctx || "") && okId(CUR3 || "automat", q)) return q; } return null; };
const yo3 = (lv) => () => lv === 1 ? YOHAKU({ n: 2, op: "+", den: 10, dec: true, ctx: "yohaku-decimaux", val: () => { let x; do x = ri(-99, 99); while (x % 10 === 0); return x; }, ok: (vs) => vs.some((x) => x < 0) && vs.some((x) => x > 0) })
: lv === 2 ? YOHAKU({ n: 2, op: "+", den: 12, ctx: "yohaku-fractions", val: () => { let x; do x = ri(-23, 23); while (x % 12 === 0); return x; }, ok: (vs) => new Set(vs.map((x) => 12 / gcd(Math.abs(x), 12))).size >= 3 })
: YOHAKU({ n: 2, op: "+", lin: true, ctx: "yohaku-expressions", val: () => { let a; do a = ri(-5, 5); while (!a); return [a, ri(-9, 9)]; } });
reprise("automat", { only1: true, 1: [fourNo(2), fourNo(2), fourNo(2), fourNo(2), yo3(1)], only2: true, 2: [fourNo(3), fourNo(3), fourNo(3), fourNo(3), yo3(2)],
3: [fourNo(3), old("automat", 3, ["hausse", "baisse"]), old("automat", 3, ["difcarres"]), yo3(3)] }, [["Pourcentages d'évolution, a² − b² en calcul mental", ["hausse", "baisse", "difcarres"]], ["Grilles Yohaku : décimaux, fractions, expressions littérales", ["yohaku-decimaux", "yohaku-fractions", "yohaku-expressions"]]]);
const fnAire = () => { const P = pk([20, 24, 30, 36]), h = P / 2; return QE("Complète : l'aire d'un rectangle de périmètre " + M(P + U("cm")) + " dont un côté a pour longueur " + M("x") + " est donnée par " + M("A(x) = \\ldots") + ". Écris " + M("A(x)") + ".", "x*(" + h + "-x)", "L'autre côté mesure " + M(h + " - x") + " : " + M("A(x) = x(" + h + " - x)") + ".", "fonction-aire"); };
reprise("litelab", { 2: [fnAire], 3: [fnAire] }, [["Exprimer une grandeur en fonction de x (aire d'un rectangle)", ["fonction-aire"]]]);


reprise("volcone", { 1: [old("volcone", 1, ["boule", "sphere-boule"]), old("volcone", 1, ["revolution", "revol-diametre"])], 2: [old("volcone", 2, ["demiboule"]), old("volcone", 2, ["section-forme", "section-rayon"]), old("volcone", 3, ["boule", "boule3"])], 3: [old("volcone", 3, ["boule3"]), old("volcone", 3, ["section-distance"]), old("volcone", 2, ["demiboule"]), old("volcone", 3, ["coupe-axiale"])] },
[["Volume d'une boule, d'une demi-boule (3e)", ["boule", "boule3", "sphere", "sphere-boule", "demiboule"]], ["Sections planes d'une boule, d'un cylindre, d'un cône", ["section-*", "coupe-axiale"]]],
["Volume d'une boule, pyramide, cône, solides de révolution", "Demi-boule, section d'une boule par un plan, volume d'un cône", "Boule et sphère, distance d'une section au centre, coupe axiale, demi-boule"]);
const paveEv = () => { const a = ri(8, 14), b = ri(5, 9), c = ri(4, 8), k = ri(2, 3);
return V("Dans un pavé droit de " + M(a + U("cm")) + " sur " + M(b + U("cm")) + " sur " + M(c + U("cm")) + ", on creuse un trou en forme de cube d'arête " + M(k + U("cm")) + ". Quel est le volume du solide obtenu (en cm³) ?", a * b * c - k * k * k, M(a + " \\times " + b + " \\times " + c + " - " + k + "^3 = " + a * b * c + " - " + k * k * k + " = " + (a * b * c - k * k * k)) + " cm³.", "pave-evide", [GR("Volume du pavé (cm³) ?", a * b * c, M(a * b * c) + ".")], [TR(a * b * c - 3 * k, "Le volume du cube est k³, pas 3k.")]); };
const boulesBoite = () => { const r = pk([3, 4, 5]), n = 3, h = 2 * r * n;
return VR("Une boîte cylindrique de rayon " + M(r + U("cm")) + " et de hauteur " + M(h + U("cm")) + " contient " + n + " boules identiques de rayon " + M(r + U("cm")) + ", empilées. Quel est le volume (en cm³, à l'unité) de l'espace libre dans la boîte ?", Math.round(Math.PI * r * r * h - n * (4 / 3) * Math.PI * r * r * r), 1, "Cylindre : " + M("\\pi \\times " + r + "^2 \\times " + h + " = " + r * r * h + "\\pi") + " ; boules : " + M(n + " \\times \\frac{4}{3}\\pi \\times " + r + "^3 = " + 4 * r * r * r + "\\pi") + " ; espace libre : " + M((r * r * h - 4 * r * r * r) + "\\pi \\approx " + Math.round(Math.PI * r * r * h - n * (4 / 3) * Math.PI * r * r * r)) + " cm³.", "boules-boite", [GR("Volume de la boîte (cm³, à l'unité) ?", Math.round(Math.PI * r * r * h), Math.round(Math.PI * r * r * h) + ".", 1)], [TR(Math.round(n * (4 / 3) * Math.PI * r * r * r), "C'est le volume des boules ; on cherche l'espace libre.")]); };
own("volcomp", { 1: [old("volcomp", 1, ["cubepyr", "maison"]), old("volcomp", 1, ["cylcone"]), old("volcomp", 2, ["silo"]), paveEv],
2: [old("volcomp", 2, ["silo", "gelule"]), old("volcomp", 2, ["cubetrou"]), old("volcomp", 3, ["tente"]), paveEv, boulesBoite],
3: [old("volcomp", 3, ["decoupe"]), old("volcomp", 3, ["tente"]), old("volcomp", 3, ["glace"]), boulesBoite] },
[["Prisme ou cylindre surmonté d'une pyramide, d'un cône ; prismes", ["cubepyr", "maison", "cylcone", "tente"]], ["Solides avec une boule ou une demi-boule", ["silo", "gelule", "glace"]], ["Solides évidés, découpés (différence de volumes)", ["cubetrou", "decoupe", "pave-evide", "boules-boite"]]],
["Cube surmonté d'une pyramide, maison, cylindre et cône, silo, pavé évidé", "Gélule, silo, cube percé, tente, boîte de trois boules", "Pyramide découpée dans un cube, tente, glace, boîte de trois boules"]);
const section3 = (lv) => () => { const S = [["un pavé droit", "parallèle à une face", "un rectangle de mêmes dimensions que cette face", ["un triangle", "un disque"]], ["un cylindre", "parallèle à ses bases", "un disque de même rayon que les bases", ["un rectangle", "un disque plus petit que les bases"]], ["un cylindre", "parallèle à son axe", "un rectangle", ["un disque", "un triangle"]], ["un cône", "parallèle à sa base", "un disque, réduction de la base", ["un triangle", "un rectangle"]], ["une pyramide", "parallèle à sa base", "une réduction de la base", ["un agrandissement de la base", "toujours un triangle"]], ["une boule", "quelconque", "un disque", ["un carré", "un rectangle"]]], [s, p, ok, no] = pk(S);
return choose("On coupe " + s + " par un plan " + p + ". Quelle est la nature de la section ?", sh([[ok, true]].concat(no.map((x) => [x, false, "Imagine la coupe : la section garde la forme de la face ou de la base."]))), "La section " + s.replace(/^un /, "d'un ").replace(/^une /, "d'une ") + " par un plan " + p + " est " + ok + ".", "section"); };
reprise("solides", { 1: [section3(1)], 2: [section3(2)], 3: [section3(3)] }, [["Sections planes de solides", ["section"]]]);
reprise("agrand", { 1: [four("agrand", 2), kVol3x] }, [["Volumes : × k³", ["volume-coef"]]]);

const VILLES = [["Paris", 49, "N", 2, "E"], ["Sydney", 34, "S", 151, "E"], ["Dakar", 15, "N", 17, "O"], ["Le Cap", 34, "S", 18, "E"], ["Rio de Janeiro", 23, "S", 43, "O"], ["Montréal", 46, "N", 74, "O"], ["Tokyo", 36, "N", 140, "E"], ["Lima", 12, "S", 77, "O"]];
const sphere3 = (lv) => () => { const t = pk(lv === 1 ? [0, 1] : lv === 2 ? [1, 2, 3] : [2, 3]), [v, la, ns, lo, eo] = pk(VILLES);
if (t === 0) return choose(v + " a pour coordonnées géographiques environ (" + la + "° " + ns + " ; " + lo + "° " + eo + "). Dans quel hémisphère se trouve cette ville ?", [["hémisphère Nord", ns === "N"], ["hémisphère Sud", ns === "S"]], "La latitude (" + la + "° " + ns + ") indique la position par rapport à l'équateur : hémisphère " + (ns === "N" ? "Nord" : "Sud") + ".", "sphere-geo");
if (t === 1) return choose("Sur le globe terrestre, quelle ligne a pour latitude 0° ?", sh([["l'équateur", true], ["le méridien de Greenwich", false, "Le méridien de Greenwich a pour longitude 0°."], ["le pôle Nord", false, "Le pôle Nord a pour latitude 90° N."]]), "L'équateur est le grand cercle de latitude 0° ; le méridien de Greenwich est la référence des longitudes.", "sphere-geo");
const a = ri(20, 60), b = ri(5, 50), sud = R.rand() < 0.5, ec = sud ? a + b : Math.abs(a - b); if (!ec || a === b) return null;
if (t === 2) return V("Deux villes sont sur le même méridien. La première a pour latitude " + a + "° N, la seconde " + b + "° " + (sud ? "S" : "N") + ". Quel angle (en degrés) font les rayons de la Terre qui passent par ces deux villes ?", ec, sud ? "L'équateur les sépare : " + M(a + " + " + b + " = " + ec) + "°." : "Même hémisphère : " + M(Math.max(a, b) + " - " + Math.min(a, b) + " = " + ec) + "°.", "sphere-ecart", [], [TR(sud ? Math.abs(a - b) : a + b, sud ? "Les villes sont de part et d'autre de l'équateur : on additionne." : "Même hémisphère : on soustrait.")]);
const R0 = 6370, d = (2 * Math.PI * R0 * ec) / 360; return VR("La Terre est assimilée à une boule de rayon " + M("6\\,370" + U("km")) + ". Deux villes sont sur le même méridien, à " + a + "° N et " + b + "° " + (sud ? "S" : "N") + ". Quelle distance (en km, à l'unité) les sépare en suivant le méridien ?", Math.round(d), 1, "Écart de latitude " + ec + "° ; le méridien est un grand cercle de périmètre " + M("2\\pi \\times 6\\,370") + " km : " + M(Fr(ec, 360) + " \\times 2\\pi \\times 6\\,370 \\approx " + N(Math.round(d))) + " km.", "sphere-meridien", [GR("Écart de latitude (degrés) ?", ec, ec + ".")], [TR(Math.round((Math.PI * R0 * ec) / 360), "Le périmètre du méridien est 2πR.")]); };
reprise("repere", { 1: [sphere3(1)], 2: [sphere3(2), sphere3(2)], 3: [sphere3(3), sphere3(3)] }, [["Se repérer sur une sphère (latitude, longitude)", ["sphere-*"]]]);

const rotPoly = (lv) => () => { const n = pk(lv === 1 ? [4, 6, 8, 5, 3] : [5, 6, 8, 9, 10, 12]), k = lv === 1 ? 1 : ri(1, n - 1);
return V("Un polygone régulier à " + n + " côtés tourne autour de son centre. Quel est le plus petit angle de rotation (en degrés, strictement positif) qui le ramène sur lui-même" + (k > 1 ? ", en faisant passer un sommet " + k + " places plus loin" : "") + " ?", (360 / n) * k, "Les " + n + " sommets sont régulièrement espacés : " + M("360 \\div " + n + " = " + N(360 / n)) + "°" + (k > 1 ? ", et " + k + " places : " + M(N(360 / n) + " \\times " + k + " = " + N((360 / n) * k)) + "°" : "") + ".", "rot-polygone", [], [TR(180, "Le demi-tour n'est pas le plus petit angle."), TR(360, "Un tour complet le ramène sur lui-même, mais ce n'est pas le plus petit angle.")]); };
const rotCons = (lv) => SO(() => { const t = pk(lv === 1 ? [0, 1, 2, 3] : [1, 2, 3]), a = ri(3, 12), b = ri(25, 140), ang = pk([60, 90, 120, 45]);
if (t === 0) return V("Par une rotation de centre O et d'angle " + ang + "°, le segment " + M("[AB]") + " de longueur " + M(a + U("cm")) + " a pour image " + M("[A'B']") + ". Quelle est la longueur de " + M("[A'B']") + " (en cm) ?", a, "Une rotation conserve les longueurs : " + M("A'B' = AB = " + a) + " cm.", "rot-conserve", [], [TR(r6((a * ang) / 90), "Une rotation ne change pas les longueurs.")]);
if (t === 1) return V("Par une rotation de centre O et d'angle " + ang + "°, le triangle " + M("ABC") + " a pour image " + M("A'B'C'") + ". On sait que " + M("\\widehat{ABC} = " + b + "°") + ". Combien mesure " + M("\\widehat{A'B'C'}") + " (en degrés) ?", b, "Une rotation conserve les angles : " + M(b + "°") + ".", "rot-conserve", [], [TR(b + ang, "Une rotation conserve les angles de la figure.")]);
if (t === 2) return V("On fait tourner un triangle d'aire " + M(a + U("cm²")) + " autour d'un de ses sommets " + (ang === 60 ? 5 : 3) + " fois de suite d'un angle de " + (ang === 60 ? 60 : 90) + "° ; les " + (ang === 60 ? 6 : 4) + " triangles ne se chevauchent pas et forment une rosace. Quelle est l'aire de la rosace (en cm²) ?", a * (ang === 60 ? 6 : 4), "Une rotation conserve les aires : " + (ang === 60 ? 6 : 4) + " triangles d'aire " + a + " cm², soit " + M(a * (ang === 60 ? 6 : 4)) + " cm².", "rot-rosace", [], [TR(a * (ang === 60 ? 5 : 3), "Compte aussi le triangle de départ.")]);
return V("La rotation de centre " + M("A") + " et d'angle " + M("60°") + " transforme " + M("B") + " en " + M("C") + ". On sait que " + M("AB = " + a + U("cm")) + ". Quel est le périmètre du triangle " + M("ABC") + " (en cm) ?", 3 * a, M("AC = AB = " + a) + " (la rotation conserve les longueurs) et " + M("\\widehat{BAC} = 60°") + " : le triangle isocèle " + M("ABC") + " a un angle de 60°, il est équilatéral ; périmètre " + M("3 \\times " + a + " = " + 3 * a) + " cm.", "rot-equilateral", [GR("Longueur AC (cm) ?", a, M(a) + ".")], [TR(2 * a, "Le triangle est équilatéral : BC = " + a + " aussi.")]); });
own("rotation", { 1: [gen("rotation", 1, "rot-angle", /aiguille|horloge|tourn/, /centre/), rotPoly(1), rotCons(1), gen("rotation", 2, "rot-angle", /pales|tourn|roue|régulièrement/, /centre/)],
2: [gen("rotation", 2, "rot-angle", /pales|tourn|roue|régulièrement/, /centre/), rotPoly(2), rotCons(2), rotCons(2)],
3: [rotPoly(3), rotCons(3), rotCons(3), gen("rotation", 2, "rot-angle", /pales|tourn|roue|régulièrement/, /centre/)] },
[["Angle d'une rotation (horloge, roue, polygone régulier)", ["rot-angle", "rot-polygone"]], ["Propriétés conservées (longueurs, angles, aires)", ["rot-conserve", "rot-rosace"]], ["Rotation et configurations (triangle équilatéral, rosaces)", ["rot-equilateral"]]],
["Angle d'une horloge, d'une éolienne, d'un polygone régulier ; longueurs conservées", "Polygone régulier, angles et aires conservés, rosace, triangle équilatéral", "Polygones réguliers (k sommets plus loin), rosaces, triangle équilatéral"]);

own("simil", { 1: [old("simil", 1, ["cote", "rapport"]), old("simil", 1, ["hom-OA", "hom-k"]), old("simil", 2, ["aire", "perimetre"]), old("simil", 1, ["carte"])],
2: [old("simil", 2, ["erreur", "kdepuisaire", "aire"]), old("simil", 2, ["hom-longueur"]), old("simil", 2, ["perimetre"]), old("simil", 1, ["cote"]), old("simil", 3, ["hom-kneg"])],
3: [old("simil", 3, ["hom-aire", "maquette", "aire-perimetre"]), old("simil", 3, ["homothetie", "hom-kneg"]), old("simil", 2, ["kdepuisaire"]), old("simil", 1, ["cote"])] },
[["Triangles semblables, agrandissement : rapport, longueurs", ["cote", "rapport", "carte", "perimetre"]], ["Homothétie : longueurs, rapport positif ou négatif", ["hom-OA", "hom-k", "hom-longueur", "hom-kneg", "homothetie"]], ["Aires et volumes (× k², × k³)", ["aire", "kdepuisaire", "erreur", "hom-aire", "maquette", "aire-perimetre"]]],
["Côtés de triangles semblables, rapport, homothétie de rapport 4, aire agrandie", "Rapport à partir des aires, homothétie de rapport −2, périmètre, erreur sur les aires", "Aire par une homothétie de rapport −0,5, maquette (volume), aire et périmètre"]);

const nommer = () => { const [A, B, C] = pk([["A", "B", "C"], ["E", "F", "G"], ["R", "S", "T"], ["K", "L", "M"]]), t = pk([0, 1, 2]), ang = pk([B, C]), oth = ang === B ? C : B;
const r = [["cos", A + ang, ang + oth], ["sin", A + oth, ang + oth], ["tan", A + oth, A + ang]][t];
return choose("Le triangle " + M(A + B + C) + " est rectangle en " + M(A) + ". Quel rapport est égal à " + M("\\" + r[0] + " \\widehat{" + ang + "}") + " ?", sh([[M(Fr(r[1], r[2])), true], [M(Fr(r[2], r[1])), false, "Le rapport est inversé."], [M(Fr(t === 1 ? A + ang : A + oth, ang + oth)), false, "Repère le côté opposé et le côté adjacent à l'angle " + ang + "."]]), "Pour l'angle " + M("\\widehat{" + ang + "}") + " : hypoténuse " + M(ang + oth) + ", côté adjacent " + M(A + ang) + ", côté opposé " + M(A + oth) + ". " + M("\\" + r[0] + " \\widehat{" + ang + "} = " + Fr(r[1], r[2])) + ".", "nommer"); };
own("trigo", { 1: [old("trigo", 1, ["sin-opp", "tan-opp"]), old("trigo", 1, ["cos-adj"]), nommer, old("trigo", 2, ["atan"])],
2: [old("trigo", 2, ["asin", "atan"]), old("trigo", 2, ["erreur"]), old("trigo", 2, ["hyp"]), nommer, old("trigo", 1, ["tan-opp"])],
3: [old("trigo", 3, ["route", "echelle"]), old("trigo", 3, ["immeuble"]), old("trigo", 2, ["erreur"]), old("trigo", 2, ["asin"])] },
[["Choisir le bon rapport (cosinus, sinus, tangente)", ["nommer", "erreur"]], ["Calculer une longueur", ["sin-opp", "tan-opp", "cos-adj", "hyp"]], ["Calculer un angle", ["asin", "atan"]], ["Problèmes (route, échelle, hauteur d'un immeuble)", ["route", "echelle", "immeuble"]]],
["Côté opposé, côté adjacent, quel rapport pour cos, sin, tan, angle par la tangente", "Angle par sin ou tan, hypoténuse, erreur de rapport", "Pente d'une route, échelle, hauteur d'un immeuble, angle"]);

const TH = TECH.thales || [], TR3 = TECH.thalesrec || [];
own("thales", { 1: [old("thales", 1, ["DE", "AE"]), old("thales", 1, ["papillon"]), old("thales", 1, ["egalite", "semblables"]), old("thales", 1, ["immeuble", "mat", "arbre"])],
2: [old("thales", 2, ["decimal", "DB"]), old("thales", 2, ["papillon-dec"]), old("thales", 2, ["erreur", "semblables-aire"]), old("thales", 2, ["homme-ombre"])],
3: [old("thales", 3, ["trapeze", "equation"]), old("thales", 3, ["papillon-somme"]), old("thales", 3, ["puits", "etang", "riviere"])] }, TH, COMPS.thales);
own("thalesrec", { 1: [old("thalesrec", 1, ["AB", "AC"]), old("thalesrec", 1, ["papillon"]), old("thalesrec", 1, ["para-oui-non", "compter"]), old("thalesrec", 1, ["toit", "etagere"])],
2: [old("thalesrec", 2, ["contraposee"]), old("thalesrec", 2, ["decimaux"]), old("thalesrec", 2, ["para-somme"]), old("thalesrec", 2, ["papillon-oui-non"])],
3: [old("thalesrec", 3, ["papillon-BC"]), old("thalesrec", 3, ["compter-decimaux"]), old("thalesrec", 3, ["EC"]), old("thalesrec", 3, ["prouver-calculer"])] }, TR3, COMPS.thalesrec);





const prioErr = () => { const a = ri(14, 40), b = ri(2, 6), c = ri(3, 9), d = ri(2, 9), v = a - b * c + d, w = (a - b) * c + d; if (v === w) return null;
return V("Pour calculer " + M(a + " - " + b + " \\times " + c + " + " + d) + ", Noé effectue les opérations de gauche à droite et trouve " + M(N(w)) + ". Quel est le bon résultat ?", v,
"La multiplication est prioritaire : " + M(b + " \\times " + c + " = " + b * c) + ", puis " + M(a + " - " + b * c + " + " + d + " = " + N(v)) + ". Noé a calculé " + M("(" + a + " - " + b + ") \\times " + c + " + " + d) + ".", "prio-erreur",
[GR(M(b + " \\times " + c) + " = ?", b * c, M(b * c) + ".")], [TR(w, "C'est le calcul de Noé : la multiplication passe avant la soustraction."), TR(a - b * c - d, "Seul " + b + " × " + c + " est retranché ; + " + d + " reste une addition.")]); };
const prioCarre = () => { const a = ri(2, 12), b = ri(2, 5), c = ri(1, 6), d = c + ri(2, 5), e = c - d, v = a - b * e * e;
return V("Calcule " + M("A = " + a + " - " + b + " \\times (" + c + " - " + d + ")^2") + ".", v,
"Parenthèses : " + M(c + " - " + d + " = " + e) + " ; puissance : " + M("(" + e + ")^2 = " + e * e) + " ; produit : " + M(b + " \\times " + e * e + " = " + b * e * e) + " ; enfin " + M("A = " + a + " - " + b * e * e + " = " + v) + ".", "prio-carre",
[GR(M("(" + c + " - " + d + ")^2") + " = ?", e * e, M("(" + e + ")^2 = " + e * e) + "."), GR(M("A") + " = ?", v, M(v) + ".")], [TR((a - b) * e * e, "La multiplication passe avant la soustraction : on ne calcule pas " + a + " − " + b + " d'abord."), TR(a + b * e * e, "(" + e + ")² est positif, mais on le RETRANCHE."), TR(a - b * 2 * e, "Le carré n'est pas le double : (" + e + ")² = " + e * e + "."), TR(a - (b * e) ** 2, "Seule la parenthèse est au carré, pas " + b + ".")]); };
const relSigne = () => { const n = ri(4, 6), neg = ri(1, n - 1); const f = sh(Array.from({ length: n }, (_, i) => (i < neg ? -1 : 1) * ri(2, 9))); const pos = neg % 2 === 0;
return choose("Sans calculer, quel est le signe du produit " + M(f.map(NP).join(" \\times ")) + " ?", [["positif", pos, "Compte les facteurs négatifs."], ["négatif", !pos, "Compte les facteurs négatifs : leur nombre est pair."]],
"Il y a " + neg + " facteur" + (neg > 1 ? "s" : "") + " négatif" + (neg > 1 ? "s" : "") + " : un nombre " + (pos ? "pair" : "impair") + ", donc le produit est " + (pos ? "positif" : "négatif") + ".", "signe-produit"); };
const fracFrac = () => { const [p1, q1] = pk([[3, 5], [2, 3], [3, 4], [4, 5], [5, 8], [2, 5]]), [p2, q2] = pk([[2, 3], [1, 4], [3, 4], [1, 3], [3, 5], [5, 6]]), [qui, sous] = pk([["élèves du collège", "sont demi-pensionnaires ; parmi eux,", "mangent du fromage au déjeuner"], ["adhérents d'un club", "font de la course à pied ; parmi eux,", "courent un semi-marathon"], ["habitants d'une commune", "ont un vélo ; parmi eux,", "l'utilisent pour aller travailler"]].map((x) => [x[0], x[1] + " " + "__F__" + " " + x[2]]));
const n = p1 * p2, d = q1 * q2;
return VF("Les " + M(Fr(p1, q1)) + " des " + qui + " " + sous.replace("__F__", M(Fr(p2, q2))) + ". Quelle fraction de l'ensemble des " + qui + " cela représente-t-il ? (fraction irréductible)", n / d,
"On prend les " + M(Fr(p2, q2)) + " des " + M(Fr(p1, q1)) + " : " + M(Fr(p2, q2) + " \\times " + Fr(p1, q1) + " = " + Fr(n, d) + (gcd(n, d) > 1 ? " = " + FrS(n, d) : "")) + ".", "fraction-de-fraction",
[GR("Produit des numérateurs ?", n, M(n) + "."), GR("Produit des dénominateurs ?", d, M(d) + ".")], [TR(r6(p1 / q1 + p2 / q2), "« Les … de … » : on multiplie, on n'additionne pas."), TR(r6(p2 / q2), "C'est la part PARMI eux, pas parmi tous."), TR(r6(p1 / q1 - p2 / q2), "On multiplie les deux fractions.")]); };
const monoAire = () => { const a = ri(2, 9), b = ri(2, 9), t = pk([0, 1, 2]); if (a === b) return null;
if (t === 2) return QE("Un pavé droit a pour dimensions " + M(a + "x") + ", " + M(b + "x") + " et " + M("x") + " (en cm). Exprime son volume en fonction de " + M("x") + " (en cm³), sous la forme la plus simple.", a * b + "x^3",
"Volume : " + M(a + "x \\times " + b + "x \\times x = " + a * b + "x^3") + ".", "volume-monome", "reduced", [{ ask: "Produit des nombres : " + M(a + " \\times " + b) + " = ?", spec: { kind: "value", value: a * b }, sol: M(a * b) + "." }]);
return QE("Un rectangle a pour longueur " + M(a + "x") + " et pour largeur " + M(b + "x") + " (en cm). Exprime " + (t ? "le double de son aire" : "son aire") + " en fonction de " + M("x") + " (en cm²), sous la forme la plus simple.", (t ? 2 : 1) * a * b + "x^2",
"Aire : " + M(a + "x \\times " + b + "x = " + a * b + "x^2") + (t ? " ; le double : " + M(2 * a * b + "x^2") : "") + ".", "aire-monome", "reduced", [{ ask: "Produit des nombres : " + M(a + " \\times " + b) + " = ?", spec: { kind: "value", value: a * b }, sol: M(a * b) + "." }]); };

const B3 = (id, lv) => { const f = (L4has(id) ? four : L5has(id) ? five : six)(id, lv); return [f, f]; };
reprise("prio", { 2: B3("prio", 3).concat([prioErr]), 3: B3("prio", 3).concat([prioCarre]) }, [["Priorités avec puissances, repérer une erreur de priorité", ["prio-erreur", "prio-carre"]]]);
reprise("rel", { 2: B3("rel", 3).concat([relSigne]), 3: B3("rel", 3).concat([relSigne]) }, [["Signe d'un produit de plusieurs facteurs", ["signe-produit"]]]);
reprise("fracmul", { 2: B3("fracmul", 3).concat([fracFrac]), 3: B3("fracmul", 3).concat([fracFrac]) }, [["Fraction d'une fraction (problème)", ["fraction-de-fraction"]]]);
reprise("monomes", { 1: [four("monomes", 2), egalMono3x], 2: B3("monomes", 3).concat([monoAire]), 3: B3("monomes", 3).concat([monoAire]) }, [["Aire, volume en monômes ; reconnaître un produit", ["aire-monome", "volume-monome", "egal-monome"]]]);
reprise("pythrec", { 1: [four("pythrec", 2), rectDec3x] }, [["Décider avec des longueurs décimales", ["rect-decimal"]]]); reprise("carres", { 1: [four("carres", 2), carreSigne3x] }, [["Carré d'un nombre négatif : (−a)² et −a²", ["carre-signe"]]]);reprise("eqfrac"); reprise("racenc"); reprise("pythfig");



for (const id of ["ordgr", "utemps", "multdiv", "fracrep", "decread", "deccomp", "angtype", "volpave", "vol", "uvol", "ulong", "uaire", "tradexpr", "tabform5", "symetries", "reladd", "quadri", "proptab", "proba6", "perim", "motifs", "mediatrice", "hauteurs5", "fractout", "filtre6", "eqverif", "empil", "decprob", "decmul", "decdiv", "decarr", "decadd", "dec10", "cercle6", "bissec6", "angtri", "aire3", "aire2", "aire1"])  if (GEN[id] && !L3[id]) reprise(id);




if (typeof REF_FR !== "undefined") {
const F = {
"3e.NC.05": { premiers: ["decomp3", "exposant", "grand-facteur", "petit-facteur", "recompose", "nb-facteurs", "est-premier"] },
"3e.NC.06": { premiers: ["simplifier-premiers", "fractions-egales"] },
"3e.NC.07": { premiers: ["conjonction", "engrenage", "bouquets3", "pb-sachets", "pb-rectangle"] },
"3e.NC.09": { factor: ["facteur-commun", "factor-k2", "factor-neg", "lettre", "lettre2", "parenthese", "erreur-mise", "factor-calc2"] },
"3e.DP.04": { proba: ["cible", "complement", "contraire4", "de-premier", "de-sup4", "deux-enfants", "echelle-proba2", "erreur", "issues", "meme-couleur", "osselet", "produit", "remise", "somme", "urne-remise", "au-moins-de2", "au-moins-pieces3"] },
"3e.DP.05": { proba: ["freq-stab", "freq-prevoir", "freq-estimer"] },
"3e.PF.03": { prop: ["prop-geo"], thales: ["arbre", "immeuble", "mat", "homme-ombre", "etang", "puits", "riviere"], simil: ["carte", "maquette", "cote", "rapport", "perimetre", "aire"] },
"3e.PF.04": { fimg: ["notation", "lire-image", "image-poly", "erreur"] },
"3e.PF.13": { fimg: ["aire-fonction", "parametre"], affine: ["forfaits", "taxi", "velo"] },
"3e.GM.03": { gquot: ["alu", "alu-obj", "argent", "cuivre", "cuivre-obj", "debit-fleuve", "debit-simple", "essence", "estim-air", "fer", "fer-obj", "huile", "lait", "miel", "or", "plomb", "plomb-obj", "verre"] },
"3e.GM.05": { gquot: ["erreur"] },
"3e.EG.08": { thalesrec: ["contraposee", "papillon-oui-non", "para-oui-non", "prouver-calculer", "compter"], thales: ["erreur"], trigo: ["erreur"], rotation: ["rot-conserve"] },
};
const Q = { "3e.NC.06": ["premiers"], "3e.PF.13": ["affine"], "3e.GM.05": ["gquot"], "3e.EG.08": ["thalesrec", "thales", "trigo", "rotation"] };
REF_FR.f = REF_FR.f || {}; for (const c in F) REF_FR.f[c] = Object.assign({}, REF_FR.f[c] || {}, F[c]);
REF_FR.q = REF_FR.q || {}; for (const c in Q) REF_FR.q[c] = [...new Set([...(REF_FR.q[c] || []), ...Q[c]])];
}


globalThis.FR_HIDE = Object.assign(globalThis.FR_HIDE || {}, { 9: ["cercthales", "milieux", "ineq1", "vecgeo"] });
globalThis.NOFR3 = (id, lv) => (L3[id] && L3[id][lv] ? L3[id][lv]() : null);
globalThis.PRETFR3 = (globalThis.PRETFR3 || []).concat(Object.keys(L3).filter((id) => GEN[id]));
if (typeof UPFR !== "undefined" && UPFR[9]) for (const id of Object.keys(L3)) delete UPFR[9][id];
for (const id of Object.keys(L3)) { if (!GEN[id]) continue; for (const lv of [1, 2, 3]) { if (!L3[id][lv]) continue; const f = () => NOFR3(id, lv); f.fr = [9]; f.co = [];  f.only = true; VARX[id] = VARX[id] || {}; VARX[id][lv] = (VARX[id][lv] || []).concat([f]); } }
const getter = (O, id, v3) => { if (!O) return; const d0 = Object.getOwnPropertyDescriptor(O, id), prev = () => (d0 ? (d0.get ? d0.get.call(O) : d0.value) : undefined);
Object.defineProperty(O, id, { configurable: true, enumerable: true, get: () => (prof3() ? v3 : prev()), set: (v) => Object.defineProperty(O, id, { value: v, writable: true, configurable: true, enumerable: true }) }); };
for (const id of Object.keys(T3)) { if (typeof TECH !== "undefined" && T3[id] && T3[id].length) getter(TECH, id, T3[id]); if (typeof COMPS !== "undefined" && C3[id]) getter(COMPS, id, C3[id]); }
})();



(function () {
const G = 9;
if (typeof PROBX === "undefined" || typeof FIG === "undefined") return;
const { ri, pk, r6, N, X, NP, SET, PB, PX, lin } = frDefis(G);
const sg = (v) => (v < 0 ? " - " + N(-v) : " + " + N(v));

PX("fimg", () => {
const k = ri(2, 7), x1 = ri(2, 5), x2 = -ri(2, 6); if (x2 === -k) return null;
const f = (x) => x * (x + k);
return PB("programme-f", "Voici un programme de calcul : • choisir un nombre ; • lui ajouter " + k + " ; • multiplier le résultat par le nombre choisi au départ. On note " + M("f(x)") + " le résultat quand on choisit " + M("x") + ".",
[["a) Résultat du programme quand on choisit " + M(x1), f(x1)], ["b) " + M("f(" + x2 + ")"), f(x2)], ["c) Développe " + M("f(x)") + " : coefficient de " + M("x"), k], ["d) Antécédents de 0 par " + M("f") + " (sépare par « ; »)", SET([0, -k])]],
["Applique le programme pas à pas. b) Avec un nombre négatif, mets-le entre parenthèses : (" + x2 + " + " + k + ") × (" + x2 + ").", "c) f(x) = x(x + " + k + ") = x² + " + k + "x. d) f(x) = 0 : un produit est nul si l'un de ses facteurs est nul."],
"a) " + M("(" + x1 + " + " + k + ") \\times " + x1 + " = " + f(x1)) + ". b) " + M("f(" + x2 + ") = (" + x2 + " + " + k + ") \\times (" + x2 + ") = " + f(x2)) + ". c) " + M("f(x) = x(x + " + k + ") = x^2 + " + k + "x") + " : " + X(k) + ". d) " + M("x(x + " + k + ") = 0") + " : " + M("x = 0") + " ou " + M("x = " + -k) + ".");
});
PX("fimg", () => {
const a = ri(2, 5), b = R.nz(-6, 6), c = -ri(1, 3), d = ri(2, 12), x0 = R.nz(-4, 4); if ((d - b) % (a - c) !== 0 || d === b) return null;
const xs = (d - b) / (a - c), f = (x) => a * x + b, g = (x) => c * x + d, y = f(ri(2, 5)); if (y === f(x0) || xs === x0) return null;
return PB("deux-affines", "On considère les fonctions " + M("f : x \\mapsto " + a + "x" + sg(b)) + " et " + M("g : x \\mapsto " + c + "x" + sg(d)) + ".",
[["a) Image de " + M(x0) + " par " + M("f"), f(x0)], ["b) Image de " + M(x0) + " par " + M("g"), g(x0)], ["c) Antécédent de " + M(y) + " par " + M("f"), (y - b) / a], ["d) Pour quelle valeur de " + M("x") + " les deux fonctions donnent-elles la même image ?", xs]],
["a) et b) Remplace x par " + x0 + " (entre parenthèses s'il est négatif). c) Résous " + a + "x" + (b < 0 ? " − " + -b : " + " + b) + " = " + y + ".", "d) Résous f(x) = g(x) : " + a + "x" + (b < 0 ? " − " + -b : " + " + b) + " = " + c + "x + " + d + "."],
"a) " + M("f(" + x0 + ") = " + a + " \\times " + NP(x0) + sg(b) + " = " + f(x0)) + ". b) " + M("g(" + x0 + ") = " + c + " \\times " + NP(x0) + " + " + d + " = " + g(x0)) + ". c) " + M(a + "x" + sg(b) + " = " + y) + " donne " + M("x = " + N((y - b) / a)) + ". d) " + M(a + "x" + sg(b) + " = " + c + "x + " + d) + ", " + M((a - c) + "x = " + (d - b)) + ", " + M("x = " + N(xs)) + ".");
});
PX("fimg", () => {
const L = ri(8, 14), l = ri(5, 7), x1 = ri(1, 3), f = (x) => L * l - x * x, t = ri(1, l - 1);
return PB("aire-f", "Dans un rectangle de " + M(L + "\\ \\text{cm}") + " sur " + M(l + "\\ \\text{cm}") + ", on découpe un carré de côté " + M("x") + " cm dans un coin (" + M("0 < x < " + l) + "). On note " + M("A(x)") + " l'aire de la partie restante, en cm².",
[["a) " + M("A(" + x1 + ")"), f(x1)], ["b) Exprime " + M("A(x)") + " : " + M("A(x) = k - x^2") + ". Que vaut " + M("k") + " ?", L * l], ["c) Antécédent de " + M(f(t)) + " par " + M("A"), t], ["d) Aire restante (cm²) quand le carré a un côté de " + M("2{,}5") + " cm", r6(f(2.5))]],
["L'aire restante = aire du rectangle − aire du carré.", "c) Résous " + L * l + " − x² = " + f(t) + " : x² = " + t * t + ", et x est une longueur (positive)."],
"a) " + M(L + " \\times " + l + " - " + x1 + "^2 = " + f(x1)) + ". b) " + M("A(x) = " + L * l + " - x^2") + " : " + X(L * l) + ". c) " + M(L * l + " - x^2 = " + f(t)) + ", " + M("x^2 = " + t * t) + ", " + M("x = " + t) + " (longueur positive). d) " + M(L * l + " - 2{,}5^2 = " + N(f(2.5))) + " cm².");
});

PX("lectgraph", () => {
const a = pk([1, -1]), h = ri(-2, 2), k = a > 0 ? ri(-4, -1) : ri(1, 4), f = (x) => a * (x - h) ** 2 + k;
const xi = [h - 2, h - 1, h + 1, h + 2].filter((x) => Math.abs(x) <= 5 && Math.abs(f(x)) <= 5), x1 = pk(xi); if (x1 === undefined) return null;
const yv = k + a, ants = [h - 1, h + 1];
const m = R.nz(-2, 2), p0 = ri(-3, 3), g = (x) => m * x + p0, ints = []; for (let x = -5; x <= 5; x++) if (f(x) === g(x)) ints.push(x);
if (ints.length !== 2 || ints.some((x) => Math.abs(g(x)) > 5)) return null; const x10 = pk([7, 8, 10]);
return PB("lecture-fg", "Sur le graphique, la courbe est celle d'une fonction " + M("f") + " et la droite celle de la fonction " + M("g : x \\mapsto " + (m === 1 ? "" : m === -1 ? "-" : m) + "x" + (p0 ? sg(p0) : "")) + ". Les points utiles sont sur le quadrillage.",
[["a) Lis l'image de " + M(x1) + " par " + M("f"), f(x1)], ["b) Lis les antécédents de " + M(yv) + " par " + M("f") + " (sépare par « ; »)", SET(ants)], ["c) Lis les solutions de " + M("f(x) = g(x)") + " (sépare par « ; »)", SET(ints)], ["d) Calcule " + M("g(" + x10 + ")") + " (hors du dessin)", g(x10)]],
["a) Pars de " + x1 + " sur l'axe des abscisses, monte (ou descends) jusqu'à la courbe, lis l'ordonnée. b) Pars de " + yv + " sur l'axe des ordonnées : la droite horizontale coupe la courbe en deux points.", "c) Abscisses des points communs à la courbe et à la droite. d) Remplace x par " + x10 + " dans l'expression de g."],
"a) " + M("f(" + x1 + ") = " + f(x1)) + ". b) Antécédents de " + yv + " : " + M(ants[0]) + " et " + M(ants[1]) + ". c) Points d'intersection d'abscisses " + M(ints[0]) + " et " + M(ints[1]) + ". d) " + M("g(" + x10 + ") = " + (m === 1 ? "" : m === -1 ? "-" : m + " \\times ") + x10 + (p0 ? sg(p0) : "") + " = " + g(x10)) + ".",
FIG.plot([{ f }, { f: g }], [], { numbers: true, xr: [-6, 6], yr: [-6, 6], label: "courbe et droite" }));
});
PX("lectgraph", () => {
const T = pk([4, 6, 8]), hm = pk([4, 8].filter((v) => v <= 8)), a = (4 * hm) / (T * T), h = (t) => r6(a * t * (T - t)), ts = [];
for (let t = 1; t < T / 2; t++) if (Number.isInteger(h(t)) && h(t) > 0) ts.push(t); if (!ts.length) return null; const t1 = pk(ts), y1 = h(t1);
return PB("ballon-f", "Un ballon est lancé depuis le sol. Le graphique donne sa hauteur " + M("h(t)") + " (en m, en ordonnée) en fonction du temps " + M("t") + " (en s, en abscisse).",
[["a) Hauteur maximale atteinte (m)", hm], ["b) À quel instant (s) le ballon atteint-il cette hauteur ?", T / 2], ["c) Antécédents de " + M(y1) + " par la fonction " + M("h") + " (sépare par « ; »)", SET([t1, T - t1])], ["d) Combien de temps (s) le ballon reste-t-il en l'air ?", T]],
["a) et b) Le point le plus haut de la courbe donne la hauteur maximale (ordonnée) et l'instant (abscisse).", "c) Les antécédents de " + y1 + " sont les instants où la hauteur vaut " + y1 + " m (deux points de la courbe). d) Le ballon retombe quand h(t) = 0."],
"a) " + X(hm) + " m, b) à " + X(T / 2) + " s (sommet de la courbe). c) " + M("h(" + t1 + ") = h(" + (T - t1) + ") = " + y1) + " : " + X(t1) + " et " + X(T - t1) + ". d) " + M("h(" + T + ") = 0") + " : " + X(T) + " s.",
FIG.plot([{ f: h, from: 0, to: T }], [], { numbers: true, xr: [-1, T + 1], yr: [-1, hm + 1], maxH: 260, label: "hauteur du ballon" }));
});
})();


