












(function () {
if (typeof VARX === "undefined" || typeof TRX === "undefined" || typeof GEN === "undefined" || typeof NOFR5 === "undefined" || typeof NOFR6 === "undefined") return;
const { r6, fS, QN, QR, QP, GR } = TRX;
const pk = (a) => a[Math.floor(R.rand() * a.length)];
const ri = (a, b) => R.int(a, b);
const TR = (v, m) => ({ v, m });
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
const N = (v) => { const s = String(+(+v).toFixed(6)), neg = s.startsWith("-"), [i, f] = s.replace("-", "").split("."); return (neg ? "-" : "") + (+i >= 1000 ? i.replace(/\B(?=(\d{3})+(?!\d))/g, "\\,") : i) + (f ? "{,}" + f : ""); };
const NP = (v) => (v < 0 ? "(" + N(v) + ")" : N(v));
const D = (v) => N(v).replace("{,}", ",").replace(/\\,/g, " ");
const Fr = (n, d) => "\\frac{" + n + "}{" + d + "}";
const FrS = (n, d) => { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d) || 1, a = n / g, b = d / g; return b === 1 ? String(a) : (a < 0 ? "-" : "") + Fr(Math.abs(a), b); };
const FrP = (n, d) => (n * d < 0 ? "\\left(" + FrS(n, d) + "\\right)" : FrS(n, d));
const U = (u) => "\\ \\text{" + u + "}";
const sh = (a) => a.map((x) => [R.rand(), x]).sort((p, q) => p[0] - q[0]).map((x) => x[1]);
const isP = (n) => { if (n < 2) return false; for (let k = 2; k * k <= n; k++) if (n % k === 0) return false; return true; };
const fac = (n) => { const o = []; for (let p = 2; n > 1; p++) { let e = 0; while (n % p === 0) { n /= p; e++; } if (e) o.push(e > 1 ? p + "^{" + e + "}" : String(p)); } return o.join(" \\times "); };
const L4 = {}, T4 = {}, C4 = {};
const prof4 = () => { const p = typeof state !== "undefined" && state && state.profile; return !!(p && p.system === "FR" && p.grade === 8); };
const voc4 = (t) => (typeof t !== "string" ? t : t.replace(/[Rr]ends la fraction (\\\(.*?\\\)) irréductible/g, "Simplifie au maximum la fraction $1").replace(/fractions? irréductibles?/g, (m) => (m.startsWith("fractions") ? "fractions simplifiées au maximum" : "fraction simplifiée au maximum")).replace(/irréductibles?/g, "simplifiée au maximum"));
const C4q = (f) => () => { const q = f(); if (!q) return q; const o = Object.assign({}, q, { fr: [8], q: voc4(q.q), sol: voc4(q.sol) }); if (q.guide) o.guide = q.guide.map((g) => Object.assign({}, g, { ask: voc4(g.ask), sol: voc4(g.sol) })); if (q.hints) o.hints = q.hints.map(voc4); return o; };


const HORS4 = /\)\s*\(\s*[0-9a-z]+\s*[+-]|\)\^\{?2\}?\s*-\s*\(|\d\s*\\sqrt|\\sqrt\[3\]|(?:^|[^0-9])(?:[2-9]|1[1-9])\^\{?-\d|\\right\)\^\{?-|\bboule\b|\bsphère\b|[ée]tendue|quartile/;
const OK4 = new Set(["quartiles", "volcone"]);
const okId = (id, q) => !!q && (OK4.has(id) || !HORS4.test(String(q.q) + " " + String(q.sol || "")));
let CUR4 = null;
const add = (id, lv, fns) => { (L4[id] = L4[id] || {})[lv] = C4q(() => { const prev = CUR4; CUR4 = id; try { for (let t = 0; t < 30; t++) { let q = null; try { q = pk(fns)(); } catch (e) { q = null; (globalThis.__E4 = globalThis.__E4 || []).push(id + " " + lv + " " + e.message); } if (q && okId(id, q)) return q; } for (let t = 0; t < 60; t++) { const q = fns[t % fns.length](); if (q && okId(id, q)) return q; } return GEN[id](lv); } finally { CUR4 = prev; } }); };
const pool = (id, lv) => [() => GEN[id](lv)].concat(((typeof VAR !== "undefined" && VAR[id] && VAR[id][lv]) || []).filter((f) => !f.co && !f.fr), ((VARX[id] && VARX[id][lv]) || []).filter((f) => !f.co && !f.fr));
const hit = (ctxs) => (c) => ctxs.some((x) => (x.endsWith("*") ? String(c || "").startsWith(x.slice(0, -1)) : x === c));
const old = (id, lv, ctxs) => () => { const fs = pool(id, lv), h = hit(ctxs); for (let t = 0; t < 150; t++) { let q = null; try { q = pk(fs)(); } catch (e) { q = null; } if (q && h(q.ctx) && okId(CUR4 || id, q)) return q; } return null; };

const gen = (id, lv, ctx, re, no) => () => { const fs = pool(id, lv); for (let t = 0; t < 120; t++) { let q = null; try { q = pk(fs)(); } catch (e) { q = null; } if (q && !q.ctx && okId(CUR4 || id, q) && (!re || re.test(q.q)) && (!no || !no.test(q.q))) return Object.assign({}, q, { ctx }); } return null; };

const five = (id, lv, ctxs) => () => { const h = ctxs ? hit(ctxs) : () => true; for (let t = 0; t < 60; t++) { const q = NOFR5(id, lv); if (q && h(q.ctx) && okId(CUR4 || id, q)) return q; } return null; };
const six = (id, lv, ctxs) => () => { const h = ctxs ? hit(ctxs) : () => true; for (let t = 0; t < 60; t++) { const q = NOFR6(id, lv); if (q && h(q.ctx)) return q; } return null; };
const V = (q, v, sol, ctx, guide, traps) => QN(q, v, sol, { ctx, guide, traps: traps || [], canon: String(r6(v)).replace(".", ",") });
const VF = (q, v, sol, ctx, guide, traps) => QN(q, v, sol, { ctx, guide, traps: traps || [], canon: fS(v) });
const SO = (f) => (...a) => { const q = f(...a); return q ? Object.assign(q, { shownOk: true }) : q; };
const VR = (q, v, rd, sol, ctx, guide, traps) => QR(q, v, rd, sol, { ctx, guide, traps: traps || [] });
const choose = (q, opts, sol, ctx) => { const k = opts.findIndex((x) => x[1]) + 1;
const x = QN(q + opts.map((x, i) => "<br><b>" + (i + 1) + ")</b>&nbsp; " + x[0]).join("") + "<br>Tape le numéro de la bonne proposition.", k, sol + " C'est la proposition " + k + ".", { ctx, canon: String(k), traps: opts.map((x, i) => (x[1] ? null : TR(i + 1, x[2] || "Relis la situation."))).filter(Boolean) });
return Object.assign(x, { choix: opts.length, shownOk: true }); };
const QE = (q, expr, sol, ctx, form, guide) => ({ q, spec: Object.assign({ kind: "expr", expr }, form ? { form } : {}), sol, ctx, guide: guide || [], traps: [], canon: expr.replace(/\./g, ",").replace(/\*/g, "") });
const T5 = globalThis.TECH5 || {}, C5 = globalThis.COMPS5 || {}, T6 = globalThis.TECH6 || {}, C6 = globalThis.COMPS6 || {};



const inv4x = () => { const t = pk([0, 1, 1, 2]);
if (t === 0) { const a = pk([2, 3, 4, 5, 8, 10]) * pk([1, -1]), g = FrS(1, a);
return VF("Quel est l'inverse de " + M(N(a)) + " ? (fraction acceptée)", 1 / a, "L'inverse de " + M(N(a)) + " est " + M(g) + " car " + M(NP(a) + " \\times " + (a < 0 ? "\\left(" + g + "\\right)" : g) + " = 1") + ".", "inverse", [],
[TR(-a, "C'est l'opposé : l'inverse d'un nombre est le nombre qui, multiplié par lui, donne 1."), TR(-1 / a, "Un nombre et son inverse ont le même signe.")]); }
if (t === 1) { const [n, d] = pk([[2, 3], [3, 4], [2, 5], [3, 5], [4, 7], [5, 8], [3, 7], [5, 6]]), s = pk([1, -1]), f = (s < 0 ? "-" : "") + Fr(n, d), g = FrS(s * d, n);
return VF("Quel est l'inverse de " + M(f) + " ? (fraction acceptée)", (s * d) / n, "On échange le numérateur et le dénominateur, le signe ne change pas : " + M(f + " \\times " + (s < 0 ? "\\left(" + g + "\\right)" : g) + " = 1") + ".", "inverse", [],
[TR((-s * n) / d, "C'est l'opposé : pour l'inverse, on échange le numérateur et le dénominateur."), TR((-s * d) / n, "Un nombre et son inverse ont le même signe.")]); }
const [a, v] = pk([[0.5, 2], [0.25, 4], [0.2, 5], [0.1, 10]]);
return V("Quel est l'inverse de " + M(N(a)) + " ?", v, M(N(a) + " \\times " + v + " = 1") + " : l'inverse de " + M(N(a)) + " est " + M(v) + ".", "inverse", [], [TR(-a, "C'est l'opposé : l'inverse multiplié par le nombre donne 1."), TR(-v, "Un nombre et son inverse ont le même signe.")]); };
const memeDen4x = () => { let d, a, b, s, t = 0; do { d = pk([5, 7, 9, 11, 12]); a = pk([1, -1]) * ri(1, 2 * d); b = pk([1, -1]) * ri(1, 2 * d); s = a + b; } while (((a > 0 && b > 0) || !s || gcd(a, d) !== 1 || gcd(b, d) !== 1) && ++t < 40);
if ((a > 0 && b > 0) || !s || gcd(a, d) !== 1 || gcd(b, d) !== 1) return null;
const T = (a < 0 ? "-" : "") + Fr(Math.abs(a), d) + (b < 0 ? " - " : " + ") + Fr(Math.abs(b), d);
return VF("Calcule " + M(T) + " (fraction acceptée).", s / d, "Même dénominateur : on ajoute les numérateurs. " + M(T + " = " + Fr(a + (b < 0 ? " - " + -b : " + " + b), d) + " = " + FrS(s, d)) + ".", "meme-den-rel", [],
[TR(s / (2 * d), "On garde le dénominateur commun : on n'additionne pas les dénominateurs."), TR(-s / d, "Attention au signe du résultat.")]); };
const cosRap4x = () => { const [A, B, C] = sh(pk([["E", "F", "G"], ["A", "B", "C"], ["R", "S", "T"], ["I", "J", "K"]])), hyp = A + C, adj = A + B, opp = B + C, ang = "\\widehat{" + B + A + C + "}";
const opts = sh([[Fr(adj, hyp), true], [Fr(opp, hyp), false, M("[" + opp + "]") + " est le côté opposé à l'angle, pas le côté adjacent."], [Fr(adj, opp), false, "Le dénominateur est l'hypoténuse, le côté opposé à l'angle droit."], [Fr(hyp, adj), false, "C'est l'inverse : le cosinus d'un angle aigu est inférieur à 1."]]).map((o) => [M(o[0]), o[1], o[2]]);
return choose("Le triangle " + M(A + B + C) + " est rectangle en " + M(B) + ". Que vaut " + M("\\cos" + ang) + " ?", opts, "L'hypoténuse est " + M("[" + hyp + "]") + " (en face de l'angle droit) et le côté adjacent à " + M(ang) + " est " + M("[" + adj + "]") + " : " + M("\\cos" + ang + " = " + Fr(adj, hyp)) + ".", "quel-rapport"); };
const cos60_4x = () => { const [A, B, C] = pk([["A", "B", "C"], ["E", "F", "G"], ["R", "S", "T"]]), h = 2 * ri(3, 15), ang = "\\widehat{" + B + A + C + "}";
return V("Le triangle " + M(A + B + C) + " est rectangle en " + M(B) + ", avec " + M(ang + " = 60°") + " et " + M(A + C + " = " + h + U("cm")) + ". On sait que " + M("\\cos 60° = 0{,}5") + ". Calcule " + M(A + B) + " (en cm).", h / 2,
M("\\cos" + ang + " = " + Fr(A + B, A + C)) + ", donc " + M(A + B + " = " + A + C + " \\times \\cos 60° = " + h + " \\times 0{,}5 = " + N(h / 2)) + " cm.", "cos-60",
[GR("Quel côté est l'hypoténuse ? Donne sa longueur (en cm).", h, M("[" + A + C + "]") + ", en face de l'angle droit : " + M(h + U("cm")) + ".")], [TR(2 * h, "Le côté adjacent est plus court que l'hypoténuse : on multiplie par 0,5, on ne divise pas.")]); };
const rangMed4x = () => { const n = 2 * ri(5, 20) + 1, quoi = pk(["les tailles (en cm) de " + n + " élèves", "les temps de course de " + n + " coureurs", "les notes de " + n + " élèves", "les masses de " + n + " colis"]);
return V("On a relevé " + quoi + " et rangé ces " + n + " valeurs dans l'ordre croissant. Quel est le rang de la valeur médiane ?", (n + 1) / 2,
n + " est impair : la médiane est la valeur du milieu, de rang " + M(Fr(n + " + 1", 2) + " = " + (n + 1) / 2) + " (" + (n - 1) / 2 + " valeurs avant elle, " + (n - 1) / 2 + " après).", "mediane-rang", [],
[TR((n - 1) / 2, "Il doit y avoir autant de valeurs avant qu'après la médiane : " + (n - 1) / 2 + " valeurs avant, la médiane est donc la suivante.")]); };
const egalThales4x = () => { const [A, B, C, P, Q] = pk([["A", "B", "C", "M", "N"], ["O", "R", "S", "E", "F"], ["S", "T", "U", "K", "L"], ["A", "D", "E", "B", "C"]]);
const ch = (r) => r.map((x) => Fr(x[0], x[1])).join(" = ");
const ok = ch([[A + P, A + B], [A + Q, A + C], [P + Q, B + C]]);
const opts = sh([[ok, true], [ch([[A + P, P + B], [A + Q, Q + C], [P + Q, B + C]]), false, M("[" + P + B + "]") + " n'est pas un côté du grand triangle : le dernier rapport ne serait pas égal aux autres."],
[ch([[A + P, A + B], [A + C, A + Q], [P + Q, B + C]]), false, "Le deuxième rapport est à l'envers : petit triangle au numérateur, grand triangle au dénominateur."],
[ch([[A + P, A + C], [A + Q, A + B], [P + Q, B + C]]), false, "On associe les côtés portés par la même droite : " + M(A + P) + " avec " + M(A + B) + "."]]).map((o) => [M(o[0]), o[1], o[2]]);
return choose("Dans le triangle " + M(A + B + C) + ", " + M(P + " \\in [" + A + B + "]") + ", " + M(Q + " \\in [" + A + C + "]") + " et les droites " + M("(" + P + Q + ")") + " et " + M("(" + B + C + ")") + " sont parallèles. Quelle égalité donne le théorème de Thalès ?", opts,
"Les côtés du triangle " + M(A + P + Q) + " sont au numérateur, les côtés correspondants du triangle " + M(A + B + C) + " au dénominateur : " + M(ok) + ".", "egalites"); };
const kAire4x = () => { const k = pk([2, 3, 4, 5, 10, 0.5]), v = r6(k * k);
return V("On " + (k < 1 ? "réduit" : "agrandit") + " une figure : toutes ses longueurs sont multipliées par " + M(N(k)) + ". Par quel nombre son aire est-elle multipliée ?", v, "Les aires sont multipliées par " + M("k^2 = " + N(k) + "^2 = " + N(v)) + ".", "aire-coef", [],
[TR(k, "Les longueurs sont multipliées par k, mais l'aire est multipliée par k²."), TR(r6(2 * k), "k² = k × k, pas 2 × k.")].filter((t) => t.v !== v)); };
const lequelRect4x = () => { const T = pk([[3, 4, 5], [6, 8, 10], [9, 12, 15], [5, 12, 13], [8, 15, 17], [12, 16, 20]]), sq = (t) => t[0] * t[0] + t[1] * t[1];
const F = sh([[6, 7, 9], [5, 6, 8], [4, 6, 7], [9, 12, 16], [6, 9, 11], [10, 11, 15], [7, 8, 11], [5, 11, 12], [T[0], T[1], T[2] + 1], [T[0] + 1, T[1], T[2]]]).filter((t) => sq(t) !== t[2] * t[2]).slice(0, 2);
const lab = (t) => M(t[0]) + " cm, " + M(t[1]) + " cm et " + M(t[2]) + " cm";
return choose("Voici les longueurs des côtés de trois triangles. Lequel est rectangle ?", sh([[lab(T), true]].concat(F.map((t) => [lab(t), false, "Compare " + M(t[0] + "^2 + " + t[1] + "^2 = " + sq(t)) + " et " + M(t[2] + "^2 = " + t[2] * t[2]) + " : ce n'est pas égal."]))),
"On compare le carré du plus grand côté à la somme des carrés des deux autres : " + M(T[0] + "^2 + " + T[1] + "^2 = " + sq(T)) + " et " + M(T[2] + "^2 = " + T[2] * T[2]) + " ; l'égalité est vérifiée, donc ce triangle est rectangle (réciproque du théorème de Pythagore).", "lequel-rectangle"); };
const fracEgal4x = () => { const [p, q] = pk([[2, 3], [3, 4], [3, 5], [4, 5], [5, 6], [2, 7], [5, 8]]), m = ri(2, 6), k = ri(2, 9); if (m === k) return null; const eq = R.rand() < 0.5;
const a = p * m, b = q * m, c = p * k + (eq ? 0 : pk([1, -1])), d = q * k, pc = M(a + " \\times " + d + " = " + N(a * d)) + " et " + M(b + " \\times " + c + " = " + N(b * c));
return choose("Les fractions " + M(Fr(a, b)) + " et " + M(Fr(c, d)) + " sont-elles égales ?", [["oui", eq, "Compare les produits en croix " + M(a + " \\times " + d) + " et " + M(b + " \\times " + c) + "."], ["non", !eq, "Compare les produits en croix " + M(a + " \\times " + d) + " et " + M(b + " \\times " + c) + "."]],
"Produits en croix : " + pc + (eq ? " : ils sont égaux, les fractions sont égales (toutes deux égales à " + M(Fr(p, q)) + ")." : " : ils sont différents, les fractions ne sont pas égales."), "egales-croix"); };

const reprise = (id, ext, tech, comps) => { ext = ext || {}; const from = L5has(id) ? five : six;
for (const lv of [1, 2, 3]) add(id, lv, (ext["only" + lv] ? [] : [from(id, Math.min(lv + 1, 3))]).concat(ext[lv] || []));
T4[id] = (T5[id] || T6[id] || []).concat(tech || []); C4[id] = comps || C5[id] || C6[id]; };
const L5has = (id) => typeof PRETFR5 !== "undefined" && PRETFR5.includes(id);



const decRel = (lv) => () => { const s = () => pk([1, -1]), t = pk([0, 1]); let a, b, v, op;
if (t === 0) { a = s() * (lv === 1 ? ri(2, 9) : ri(11, 49) / 10); b = s() * (lv === 1 ? ri(2, 9) : pk([2, 4, 5, 0.5, 3])); v = r6(a * b); op = " \\times "; }
else { v = s() * (lv === 1 ? ri(2, 9) : lv === 2 ? ri(11, 39) / 10 : ri(20, 90)); b = s() * (lv === 1 ? ri(2, 9) : lv === 2 ? pk([2, 4, 5]) : pk([0.7, 0.5, 0.2, 0.4])); a = r6(v * b); op = " \\div "; v = r6(v); }
if (a < 0 && b < 0 && lv === 1 && R.rand() < 0.3) return null;
return V("Calcule mentalement : " + M(N(a) + op + NP(b)) + ".", v, "Signe : " + (a * b > 0 ? "deux facteurs de même signe, résultat positif" : "signes contraires, résultat négatif") + " ; " + M(N(Math.abs(a)) + op + N(Math.abs(b)) + " = " + N(Math.abs(v))) + ", donc " + M(N(a) + op + NP(b) + " = " + N(v)) + ".", "dec-rel", [GR("Le résultat est-il positif (1) ou négatif (2) ?", v > 0 ? 1 : 2, v > 0 ? "Positif." : "Négatif.")], [TR(-v, "Règle des signes : compte les facteurs négatifs.")]); };
const signProd = (lv) => () => { const n = lv === 1 ? 3 : 4, xs = Array.from({ length: n }, () => pk([1, -1]) * (ri(2, 99) / (pk([1, 10, 100])))); const neg = xs.filter((x) => x < 0).length; if (!neg) return null;
return choose("Sans calculer, quel est le signe de " + M(xs.map((x, i) => (i ? NP(x) : x < 0 ? "(" + N(x) + ")" : N(x))).join(" \\times ")) + " ?", [["positif", neg % 2 === 0, "Compte les facteurs négatifs : " + neg + "."], ["négatif", neg % 2 === 1, "Compte les facteurs négatifs : " + neg + "."], ["on ne peut pas savoir sans calculer", false, "Le signe d'un produit se lit au nombre de facteurs négatifs."]], neg + " facteur" + (neg > 1 ? "s" : "") + " négatif" + (neg > 1 ? "s" : "") + " : nombre " + (neg % 2 ? "impair, le produit est négatif." : "pair, le produit est positif."), "signe-produit"); };
add("rel", 1, [old("rel", 1, ["produit"]), old("rel", 1, ["division"]), decRel(1), signProd(1), old("rel", 2, ["puiss-par"]), old("rel", 3, ["moyenne"])]);
add("rel", 2, [old("rel", 2, ["priorite"]), old("rel", 2, ["puiss-sans-par"]), old("rel", 3, ["gauche-droite"]), decRel(2), signProd(2), old("rel", 3, ["fraction-rel"])]);
add("rel", 3, [old("rel", 3, ["crochets"]), old("rel", 3, ["fraction-rel"]), old("rel", 3, ["puiss-prio"]), old("rel", 3, ["valeur-x"]), decRel(3)]);
T4.rel = [["Multiplier, diviser des relatifs (règle des signes)", ["produit", "division", "dec-rel", "signe-produit"]], ["Puissances et priorités", ["puiss-*", "priorite", "gauche-droite", "crochets"]], ["Quotients, valeur d'une expression, moyenne", ["fraction-rel", "valeur-x", "moyenne"]]];
C4.rel = ["Produit, quotient, décimaux relatifs, signe d'un produit, carré d'un négatif, moyenne", "Priorités, −3² et (−3)², gauche à droite, décimaux, signe, quotient", "Crochets, quotient, puissances et priorités, valeur d'une expression, −63 ÷ (−0,7)"];


const inverse = (lv) => () => { const t = pk(lv === 1 ? [0, 1] : [1, 2]), s = pk([1, -1]);
if (t === 0) { const n = s * ri(2, 12); return VF("Quel est l'inverse de " + M(N(n)) + " ? (fraction)", 1 / n, "L'inverse de " + M(N(n)) + " est " + M(FrS(1, n)) + " car " + M(NP(n) + " \\times " + FrP(1, n) + " = 1") + ".", "inverse", [], [TR(-n, "L'inverse n'est pas l'opposé."), TR(-1 / n, "L'inverse a le même signe que le nombre.")]); }
if (t === 1) { let a = ri(1, 9), b = ri(2, 11); if (gcd(a, b) !== 1 || a === b) return null; return VF("Quel est l'inverse de " + M(s < 0 ? "-" + Fr(a, b) : Fr(a, b)) + " ? (fraction)", s * b / a, "On échange numérateur et dénominateur (même signe) : " + M(FrS(s * b, a)) + ", car " + M(FrP(s * a, b) + " \\times " + FrP(s * b, a) + " = 1") + ".", "inverse", [], [TR(-s * a / b, "C'est l'opposé ; l'inverse échange numérateur et dénominateur."), TR(-s * b / a, "L'inverse a le même signe.")]); }
const d = pk([0.25, 0.2, 0.5, 1.25, 0.4, 2.5]) * s; return VF("Quel est l'inverse de " + M(N(d)) + " ? (nombre décimal ou fraction)", 1 / d, M(N(d) + " = " + FrS(Math.round(d * 100), 100)) + ", son inverse est " + M(FrS(100, Math.round(d * 100)) + " = " + N(r6(1 / d))) + ".", "inverse", [], [TR(-d, "L'inverse n'est pas l'opposé.")]); };
add("fracmul", 1, [old("fracmul", 1, ["produit"]), old("fracmul", 1, ["entierx"]), inverse(1), old("fracmul", 1, ["cantine", "sentier", "velo"]), old("fracmul", 2, ["parentier"])]);
add("fracmul", 2, [old("fracmul", 2, ["division"]), old("fracmul", 2, ["signes"]), old("fracmul", 2, ["erreur"]), old("fracmul", 2, ["recette", "ruban", "bouteilles"]), inverse(2)]);
add("fracmul", 3, [old("fracmul", 3, ["etagee"]), old("fracmul", 3, ["priofrac"]), old("fracmul", 3, ["parendiv"]), old("fracmul", 3, ["heritage"]), old("fracmul", 2, ["signes"])]);
T4.fracmul = [["Multiplier des fractions (signes compris)", ["produit", "entierx", "signes", "priofrac"]], ["Diviser : multiplier par l'inverse", ["inverse", "division", "parentier", "erreur", "parendiv", "etagee"]], ["Problèmes (fraction d'une quantité, combien de fois)", ["cantine", "sentier", "velo", "recette", "ruban", "bouteilles", "heritage"]]];
C4.fracmul = ["Produit, entier × fraction, inverse, fraction d'une quantité, fraction ÷ entier", "Quotient, signes, erreur d'inverse, combien de fois, inverse d'un décimal", "Fraction de fractions, priorités, parenthèses et quotient, héritage, signes"];


const sommeRel = (lv) => () => { const ds = lv === 2 ? pk([[4, 6], [6, 8], [3, 4], [5, 10], [6, 9]]) : pk([[4, 6, 12], [3, 4, 6], [2, 5, 10], [6, 8, 12]]); const ns = ds.map((d) => pk([1, -1]) * ri(1, 2 * d - 1)); if (ns.some((n, i) => gcd(n, ds[i]) !== 1) || ns.every((n) => n > 0)) return null;
const l = ds.reduce((a, b) => (a * b) / gcd(a, b)), S = ns.reduce((a, n, i) => a + (n * l) / ds[i], 0); if (!S) return null;
const T = ns.map((n, i) => (i === 0 ? FrS(n, ds[i]) : (n < 0 ? " - " : " + ") + Fr(Math.abs(n), ds[i]))).join("");
return VF("Calcule " + M(T) + " (fraction simplifiée au maximum).", S / l, "Dénominateur commun " + l + " : " + M(ns.map((n, i) => (i === 0 ? (n < 0 ? "-" : "") : n < 0 ? " - " : " + ") + Fr(Math.abs((n * l) / ds[i]), l)).join("") + " = " + FrS(S, l)) + ".", "somme-rel4", [GR("Dénominateur commun ?", l, M(l) + ".")], [TR(-S / l, "Attention au signe du résultat.")]); };
const pbFrac = (lv) => () => { const p = pk([[1, 3], [2, 5], [1, 4], [3, 8], [2, 3], [3, 4]]), q = pk([[1, 2], [1, 3], [2, 3], [1, 4], [3, 5]]);
if (lv === 1) { const v = (p[0] * q[0]) / (p[1] * q[1]);
return VF("Les " + M(Fr(p[0], p[1])) + " des élèves d'un collège sont demi-pensionnaires, et les " + M(Fr(q[0], q[1])) + " des demi-pensionnaires mangent du poisson le vendredi. Quelle fraction des élèves du collège mange du poisson le vendredi ?", v, "On prend les " + M(Fr(q[0], q[1])) + " des " + M(Fr(p[0], p[1])) + " : " + M(Fr(q[0], q[1]) + " \\times " + Fr(p[0], p[1]) + " = " + FrS(p[0] * q[0], p[1] * q[1])) + ".", "pb-frac4", [], [TR(p[0] / p[1] + q[0] / q[1], "« Les … de » se traduit par une multiplication.")]); }
const v = (1 - p[0] / p[1]) * (1 - q[0] / q[1]), r = (p[1] - p[0]) * (q[1] - q[0]), d = p[1] * q[1];
return VF("Lina dépense les " + M(Fr(p[0], p[1])) + " de son argent de poche, puis les " + M(Fr(q[0], q[1])) + " de ce qui lui reste. Quelle fraction de son argent de poche lui reste-t-il à la fin ?", v, "Après la 1re dépense, il reste " + M(FrS(p[1] - p[0], p[1])) + " ; elle en dépense les " + M(Fr(q[0], q[1])) + ", il en reste les " + M(FrS(q[1] - q[0], q[1])) + " : " + M(FrS(q[1] - q[0], q[1]) + " \\times " + FrS(p[1] - p[0], p[1]) + " = " + FrS(r, d)) + ".", "pb-frac4", [GR("Fraction restante après la 1re dépense ?", 1 - p[0] / p[1], M(FrS(p[1] - p[0], p[1])) + ".")], [TR(1 - p[0] / p[1] - q[0] / q[1], "La 2e fraction porte sur ce qui reste, pas sur le total.")]); };
add("fracops", 1, [old("fracops", 1, ["diff-negative"]), old("fracops", 1, ["produit"]), old("fracops", 1, ["quotient"]), pbFrac(1), inv4x, memeDen4x]);
add("fracops", 2, [old("fracops", 2, ["priorite"]), old("fracops", 2, ["parenthese"]), old("fracops", 2, ["div-entier"]), sommeRel(2), pbFrac(2)]);
add("fracops", 3, [old("fracops", 3, ["carre"]), old("fracops", 3, ["fraction-etagee"]), old("fracops", 3, ["reservoir"]), sommeRel(3), pbFrac(2)]);
T4.fracops = [["Additionner, soustraire des rationnels", ["diff-negative", "somme-rel4", "meme-den-rel"]], ["Multiplier, diviser ; priorités ; inverse", ["inverse", "produit", "quotient", "priorite", "parenthese", "div-entier", "carre", "fraction-etagee"]], ["Problèmes avec des fractions", ["reservoir", "pb-frac4"]]];
C4.fracops = ["Différence négative, produit, quotient, fraction d'une fraction", "Priorités, parenthèses, division par un entier, somme de relatifs, fraction du reste", "Carré d'une fraction, fraction étagée, réservoir, trois fractions, fraction du reste"];


const p10 = (lv) => () => { const t = pk(lv === 1 ? [0, 1, 2] : [0, 1, 3]), n = ri(2, lv === 1 ? 5 : 7);
if (t === 0) return V("Écris " + M("10^{-" + n + "}") + " sous forme décimale.", r6(Math.pow(10, -n)), M("10^{-" + n + "} = " + Fr(1, "10^{" + n + "}") + " = " + N(r6(Math.pow(10, -n))) ) + " (" + n + " chiffre" + (n > 1 ? "s" : "") + " après la virgule, le dernier est 1).", "p10dec", [], [TR(-Math.pow(10, n), "Un exposant négatif ne donne pas un nombre négatif."), TR(r6(Math.pow(10, -n + 1)), "Compte les chiffres après la virgule.")]);
if (t === 1) return V("Complète : " + M(N(r6(Math.pow(10, -n))) + " = 10^{\\square}") + ". Quel est l'exposant ?", -n, M(N(r6(Math.pow(10, -n))) + " = " + Fr(1, "10^{" + n + "}") + " = 10^{-" + n + "}") + ".", "p10dec", [], [TR(n, "Le nombre est plus petit que 1 : l'exposant est négatif."), TR(-(n - 1), "Compte les chiffres après la virgule.")]);
if (t === 2) return V("Écris " + M("10^{" + n + "}") + " sous forme d'un nombre entier.", Math.pow(10, n), M("10^{" + n + "}") + " = 1 suivi de " + n + " zéros = " + M(N(Math.pow(10, n))) + ".", "p10dec", [], [TR(10 * n, "Ce n'est pas 10 × " + n + ".")]);
const a = ri(2, 6), b = ri(-6, -1); return V("Complète : " + M("10^{" + a + "} \\times 10^{" + b + "} = 10^{\\square}") + ". Quel est l'exposant ?", a + b, M("10^{" + a + "} \\times 10^{" + b + "}") + " : on multiplie par 10 " + a + " fois puis on divise par 10 " + -b + " fois : " + M("10^{" + (a + b) + "}") + ".", "p10dec", [], [TR(a * b, "Les exposants s'additionnent, ils ne se multiplient pas.")]); };
const ecrireP = (lv) => () => { const t = pk(lv === 1 ? [0, 1] : [1, 2]);
if (t === 0) { const a = ri(2, 9), n = ri(3, 6); return V("Complète : " + M(Array(n).fill(a).join(" \\times ") + " = " + a + "^{\\square}") + ". Quel est l'exposant ?", n, "Le facteur " + a + " apparaît " + n + " fois : " + M(a + "^{" + n + "}") + ".", "ecrire-puiss", [], [TR(a * n, "Ce n'est pas " + a + " × " + n + ".")]); }
if (t === 1) { const a = -ri(2, 5), n = ri(3, 5); return V("Complète : " + M(Array(n).fill("(" + a + ")").join(" \\times ") + " = (" + a + ")^{\\square}") + ". Quel est l'exposant ? Puis réfléchis au signe du résultat.", n, "Le facteur " + M("(" + a + ")") + " apparaît " + n + " fois : " + M("(" + a + ")^{" + n + "} = " + Math.pow(a, n)) + " (" + (n % 2 ? "nombre impair de facteurs négatifs : négatif" : "nombre pair : positif") + ").", "ecrire-puiss", [], [TR(Math.pow(a, n), "On demande l'exposant.")]); }
const p = ri(2, 4), q = ri(2, 5); return V("On écrit " + M(Array(p).fill("a").concat(Array(q).fill("b")).join(" \\times ") + " \\times a") + " sous la forme " + M("a^{m} \\times b^{n}") + ". Que vaut " + M("m + n") + " ?", p + 1 + q, M("a") + " apparaît " + (p + 1) + " fois, " + M("b") + " " + q + " fois : " + M("a^{" + (p + 1) + "} \\times b^{" + q + "}") + ", donc " + M("m + n = " + (p + 1 + q)) + ".", "ecrire-puiss", [], [TR(p + q, "Compte aussi le dernier facteur a.")]); };
const cmp10 = (lv) => () => { const e1 = ri(lv === 3 ? -6 : 2, 8), e2 = e1 + pk([-1, 1]) * ri(1, 2), a = ri(11, 98) / 10, b = ri(11, 98) / 10; if (a * Math.pow(10, e1) === b * Math.pow(10, e2)) return null;
const A = N(a) + " \\times 10^{" + e1 + "}", B = N(b) + " \\times 10^{" + e2 + "}", big = a * Math.pow(10, e1) > b * Math.pow(10, e2);
return choose("Quel est le plus grand de ces deux nombres ?", [[M(A), big, "Compare d'abord les puissances de 10."], [M(B), !big, "Compare d'abord les puissances de 10."]], "En notation scientifique, on compare d'abord les exposants : " + M("10^{" + Math.max(e1, e2) + "} > 10^{" + Math.min(e1, e2) + "}") + ", donc le plus grand est " + M(big ? A : B) + ".", "cmp10"); };
add("puiss", 1, [p10(1), ecrireP(1), old("puiss", 1, ["prod"]), old("puiss", 1, ["signe"]), old("puiss", 1, ["quot", "pp"])]);
add("puiss", 2, [old("puiss", 2, ["dix"]), old("puiss", 2, ["erreur"]), old("puiss", 2, ["astuce"]), p10(2), ecrireP(2), cmp10(2)]);
add("puiss", 3, [old("puiss", 3, ["decomp"]), old("puiss", 2, ["dix"]), cmp10(3), ecrireP(2), old("puiss", 1, ["pp"]), old("puiss", 2, ["astuce"])]);
T4.puiss = [["Puissances de 10 (exposants positifs ou négatifs)", ["p10dec", "dix", "cmp10"]], ["Écrire un produit avec une puissance", ["ecrire-puiss", "prod", "quot", "pp"]], ["Calculer avec des puissances (signe, astuce, erreur)", ["signe", "astuce", "erreur", "decomp"]]];
C4.puiss = ["10⁻³ en décimal, 7 × 7 × 7 = 7ⁿ, 10³ × 10⁵, −2⁴, quotient de puissances", "Puissances de 10 à exposants négatifs, erreur d'exposant, 2² × 50², comparer deux écritures scientifiques", "Simplifier un quotient (15⁵ ÷ (3⁴ × 5³)), 10⁻² × 10⁻⁶ ÷ 10⁵, comparer, (a^m)^n"];


const SCX = ["coeur", "cheveu", "virus", "bacterie", "dist", "pop", "lune"];
add("sci", 1, [old("sci", 1, ["grand"]), old("sci", 1, ["versdec"]), old("sci", 1, ["petit"]), old("sci", 1, SCX), old("sci", 2, ["comparer"])]);
add("sci", 2, [old("sci", 2, ["renorm"]), old("sci", 2, ["comparer"]), old("sci", 2, ["mg", "um", "nm"]), old("sci", 2, ["km6", "dist-km"]), old("sci", 1, SCX)]);
add("sci", 3, [old("sci", 3, ["somme"]), old("sci", 3, ["renorm-petit"]), old("sci", 3, ["dm3", "cm3", "km3"]), old("sci", 3, ["km2", "cm2", "mm2"]), old("sci", 2, ["nm", "um"])]);
T4.sci = [["Écrire en notation scientifique (et inversement)", ["grand", "versdec", "petit", "renorm", "renorm-petit"]], ["Ordres de grandeur en sciences (préfixes de nano à giga)", SCX.concat(["mg", "um", "nm", "km6", "dist-km"])], ["Comparer, calculer, convertir", ["comparer", "somme", "dm3", "km2", "cm3", "cm2", "mm2", "km3"]]];
C4.sci = ["Grand ou petit nombre en notation scientifique, écriture décimale, objets des sciences, comparer", "Renormaliser, comparer, préfixes (mg, µm, nm), distances", "Somme, renormaliser un petit nombre, volumes et aires en notation scientifique, préfixes"];


const estPremier = (lv) => () => { const P = lv === 1 ? [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37] : [41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97], C = lv === 1 ? [9, 15, 21, 25, 27, 33, 35, 39, 49] : [51, 57, 69, 77, 87, 91, 93, 63, 81, 99, 119, 133], p = pk(P), cs = sh(C).slice(0, 3), opts = sh([[M(p), true]].concat(cs.map((c) => [M(c), false, M(c + " = " + fac(c)) + " : il n'est pas premier."])));
return choose("Lequel de ces nombres est premier ?", opts, p + " n'a que deux diviseurs, 1 et lui-même (aucun nombre premier jusqu'à " + Math.floor(Math.sqrt(p)) + " ne le divise).", "est-premier"); };
const fracEg = (lv) => () => { const [a, b] = pk([[2, 7], [2, 5], [3, 7], [3, 5], [4, 9], [5, 8], [2, 9], [3, 11]]), ps = sh([7, 11, 13, 17, 19, 23, 31]).slice(0, 4), k = ri(0, 3);
const opts = ps.map((p, i) => { if (i === k) return [M(Fr(a * p, b * p)), true]; let c = a, d = b + pk([1, 2, -1]); if (gcd(c, d) !== 1 || d <= c) d = b + 3; return [M(Fr(c * p, d * p)), false, M(Fr(c * p, d * p) + " = " + FrS(c, d)) + "."]; });
return choose("Laquelle de ces fractions est égale à " + M(Fr(a, b)) + " ? (décompose numérateur et dénominateur)", opts, M(Fr(a * ps[k], b * ps[k]) + " = " + Fr(a + " \\times " + ps[k], b + " \\times " + ps[k]) + " = " + Fr(a, b)) + " : on simplifie par le facteur premier commun " + ps[k] + ".", "fractions-egales"); };
const simpPrem = (lv) => () => { const g = pk(lv === 1 ? [2, 3, 5, 6, 7] : [6, 10, 12, 14, 15, 21, 35, 9, 45]), n = ri(2, lv === 1 ? 12 : 30), d = ri(2, lv === 1 ? 12 : 30); if (gcd(n, d) !== 1 || n === d || n * g > 999 || d * g > 999) return null;
return V("Simplifie au maximum la fraction " + M(Fr(n * g, d * g)) + " à l'aide des décompositions en facteurs premiers. Quel est le dénominateur obtenu ?", d, M(n * g + " = " + fac(n * g)) + " et " + M(d * g + " = " + fac(d * g)) + " ; on simplifie par les facteurs communs (" + M(g + " = " + fac(g)) + ") : " + M(Fr(n * g, d * g) + " = " + Fr(n, d)) + ".", "simplifier-premiers", [GR("Plus grand facteur commun au numérateur et au dénominateur ?", g, M(g) + ".")], [TR(n, "On demande le dénominateur.")]); };
const bouquets = () => { const g = pk([6, 8, 9, 10, 12, 14, 15, 18, 21, 24]), a = ri(5, 40), b = ri(5, 40), t = pk([0, 1]); if (gcd(a, b) !== 1 || a === b) return null; const R1 = g * a, T1 = g * b;
return V("Un fleuriste a " + R1 + " roses et " + T1 + " tulipes. Il veut réaliser le plus grand nombre possible de bouquets identiques en utilisant toutes les fleurs. " + (t ? "Combien de roses y aura-t-il dans chaque bouquet ?" : "Combien de bouquets réalisera-t-il ?"), t ? a : g, M(R1 + " = " + fac(R1)) + " et " + M(T1 + " = " + fac(T1)) + " ; le plus grand diviseur commun est " + M(g) + " : " + g + " bouquets de " + a + " roses et " + b + " tulipes.", "bouquets", [GR("Plus grand nombre de bouquets ?", g, M(g) + ".")], [TR(t ? g : a, t ? "C'est le nombre de bouquets." : "C'est le nombre de roses par bouquet."), TR(R1 + T1, "Le nombre de bouquets divise les deux nombres de fleurs.")]); };

const sachets = (lv) => () => { const PR = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31], p = pk(lv === 1 ? [3, 5, 7] : lv === 2 ? [7, 11] : [11, 13, 17]), qs = PR.filter((q) => q >= p && p * q <= (lv === 1 ? 99 : lv === 2 ? 200 : 400)), q = pk(qs), n = p * q;
if (!q || (lv > 1 && q === p)) return null; const o = pk([["billes", "sachets", "Léa"], ["photos", "pages d'un album", "Hugo"], ["bonbons", "paquets", "Inès"]]);
return V(o[2] + " a " + n + " " + o[0] + ". " + (o[1] === "pages d'un album" ? "Il" : "Elle") + " veut les répartir " + (o[1] === "pages d'un album" ? "sur les " : "dans des ") + o[1] + " qui en contiennent tous le même nombre, sans qu'il en reste, avec au moins 2 " + o[0] + " par " + (o[1] === "pages d'un album" ? "page" : o[1].slice(0, -1)) + " et au moins 2 " + o[1].split(" ")[0] + ". Quel est le plus petit nombre de " + o[0] + " possible par " + (o[1] === "pages d'un album" ? "page" : o[1].slice(0, -1)) + " ?", p,
M(n + " = " + p + " \\times " + q) + " : " + n + (p === 3 ? " n'est pas divisible par 2" : " n'est divisible par aucun des nombres premiers " + PR.filter((x) => x < p).slice(0, -1).join(", ") + " et " + PR.filter((x) => x < p).slice(-1)[0]) + " ; son plus petit diviseur autre que 1 est le nombre premier " + p + ".", "pb-sachets",
[GR(n + " est-il pair (1 : oui ; 2 : non) ?", 2, n + " est impair : pas de groupes de 2.")], [TR(q, "C'est le nombre de " + o[1].split(" ")[0] + " ; on demande le nombre par " + (o[1] === "pages d'un album" ? "page" : o[1].slice(0, -1)) + "."), TR(2, n + " est impair.")]); };
const rectPlant = (lv) => () => { const P = lv === 2 ? [53, 59, 61, 67, 71, 73, 79, 83, 89, 97] : [101, 103, 107, 109, 113, 127, 131, 137, 139, 149, 151, 157], C = lv === 2 ? [51, 57, 63, 69, 77, 81, 87, 91, 93, 95, 99] : [119, 121, 133, 143, 161, 169, 187, 117, 153], p = pk(P), cs = sh(C).slice(0, 3);
const opts = sh([[M(p), true]].concat(cs.map((c) => [M(c), false, M(c + " = " + fac(c)) + " : on peut faire un rectangle."])));
return choose("Un jardinier veut planter ses salades en rectangle : au moins 2 rangées, toutes avec le même nombre de salades (au moins 2 par rangée), sans salade en trop. Pour lequel de ces nombres de salades est-ce impossible ?", opts, p + " est premier : ses seuls diviseurs sont 1 et " + p + ", on ne peut faire qu'une seule rangée.", "pb-rectangle"); };
add("premiers", 1, [gen("premiers", 1, "compter-premiers", /Combien y a-t-il de nombres premiers/), gen("premiers", 1, "premier-voisin", /nombre premier strictement/), estPremier(1), gen("premiers", 2, "petit-facteur", /plus petit facteur premier/), simpPrem(1), sachets(1)]);
add("premiers", 2, [gen("premiers", 2, "petit-facteur", /plus petit facteur premier/), gen("premiers", 2, "exposant", /exposant/), gen("premiers", 2, "grand-facteur", /plus grand facteur premier/), fracEg(2), estPremier(2), sachets(2), rectPlant(2)]);
add("premiers", 3, [gen("premiers", 3, "recompose", /a pour décomposition/), gen("premiers", 3, "nb-facteurs", /Combien (de nombres premiers différents|de facteurs)/), simpPrem(3), bouquets, estPremier(2), sachets(3), rectPlant(3)]);
T4.premiers = [["Reconnaître les nombres premiers (inférieurs à 100)", ["compter-premiers", "premier-voisin", "est-premier"]], ["Décomposer en produit de facteurs premiers", ["petit-facteur", "exposant", "grand-facteur", "recompose", "nb-facteurs"]], ["Utiliser la décomposition (fractions égales, simplifier, problèmes)", ["fractions-egales", "simplifier-premiers", "bouquets", "pb-sachets", "pb-rectangle"]]];
C4.premiers = ["Compter les nombres premiers, premier voisin, lequel est premier, plus petit facteur premier, simplifier", "Plus petit facteur, exposant, plus grand facteur premier, fractions égales, lequel est premier (< 100)", "Retrouver le nombre, nombre de facteurs, simplifier 140/135, bouquets, nombre premier"];


const carreParfait = () => { const k = ri(4, 12), sq = k * k, cs = sh([sq + pk([1, 2, -1]), sq + k, (k + 1) * (k + 1) - 2, sq * 2]).filter((x) => x !== sq && Math.sqrt(x) % 1).slice(0, 3);
return choose("Lequel de ces nombres est un carré parfait ?", sh([[M(sq), true]].concat(cs.map((c) => [M(c), false, c + " n'est le carré d'aucun entier."]))), M(sq + " = " + k + "^2 = " + k + " \\times " + k) + ".", "carre-parfait"); };
const defRac = (lv) => () => { const t = pk(lv === 2 ? [0, 1] : [1, 2]), n = pk([2, 3, 5, 6, 7, 10, 11, 13]), k = ri(4, 15);
if (t === 0) return V("Sans calculatrice : " + M("\\left(\\sqrt{" + n + "}\\right)^2") + " = ?", n, "Par définition, " + M("\\sqrt{" + n + "}") + " est le nombre positif dont le carré vaut " + n + ".", "def-racine", [], [TR(n * n, "C'est la définition de la racine carrée.")]);
if (t === 1) return V("Quel nombre positif " + M("x") + " vérifie " + M("\\sqrt{x} = " + k) + " ?", k * k, M("x = " + k + "^2 = " + k * k) + ".", "def-racine", [], [TR(Math.sqrt(k), "On élève au carré."), TR(2 * k, "Le carré n'est pas le double.")]);
const a = ri(2, 12); return V("Calcule " + M("\\sqrt{" + a * a + "} + \\sqrt{" + k * k + "}") + ".", a + k, M("\\sqrt{" + a * a + "} = " + a) + " et " + M("\\sqrt{" + k * k + "} = " + k) + " : " + M(a + k) + ".", "def-racine", [], [TR(r6(Math.sqrt(a * a + k * k)), "On calcule chaque racine séparément.")]); };
const perimCarre = (lv) => () => { const A = pk(lv === 2 ? [15, 20, 30, 40, 50] : [12, 18, 24, 45, 60, 75]), c = Math.sqrt(A), P = 4 * c;
return VR("Un carré a une aire de " + M(A + U("cm²")) + ". Calcule son périmètre, arrondi au dixième de cm (calculatrice permise).", P, 0.1, "Côté : " + M("\\sqrt{" + A + "} \\approx " + N(+c.toFixed(3))) + " cm ; périmètre " + M("4 \\times \\sqrt{" + A + "} \\approx " + N(+P.toFixed(1))) + " cm.", "perim-carre", [GR("Côté du carré, au centième ?", c, M("\\sqrt{" + A + "}") + ".", 0.01)], [TR(A / 4, "Le côté est la racine carrée de l'aire, pas l'aire ÷ 4.")]); };
add("carres", 1, [old("carres", 1, ["racine"]), old("carres", 1, ["carre"]), old("carres", 1, ["aire", "potager", "chaises"]), carreParfait]);
add("carres", 2, [old("carres", 2, ["decimal"]), old("carres", 2, ["somme-carres"]), old("carres", 2, ["carre-3chiffres"]), defRac(2), perimCarre(2)]);
add("carres", 3, [old("carres", 3, ["racine-somme"]), old("carres", 3, ["encadrer"]), perimCarre(3), defRac(3), carreParfait]);
T4.carres = [["Carrés parfaits de 1 à 144", ["carre", "carre-parfait", "carre-3chiffres", "encadrer"]], ["Racine carrée : définition et calcul", ["racine", "decimal", "somme-carres", "racine-somme", "def-racine"]], ["Problèmes (côté d'un carré, aire, périmètre)", ["aire", "potager", "chaises", "perim-carre"]]];
C4.carres = ["√144, 14², côté d'un carré d'aire donnée, carré parfait", "√1,21, √(6² + 8²), carré de 784, (√7)², périmètre d'un carré d'aire 15 cm²", "√(a² + b²), carré parfait suivant, périmètre arrondi, √x = 9, carré parfait"];


const calcRac = () => { const n = pk([2, 3, 5, 6, 7, 8, 10, 11, 13, 15, 17, 19, 20, 22, 30]); return VR("À la calculatrice, donne une valeur approchée de " + M("\\sqrt{" + n + "}") + " au centième.", Math.sqrt(n), 0.01, M("\\sqrt{" + n + "} \\approx " + N(+Math.sqrt(n).toFixed(2))) + " (contrôle : " + M(N(+Math.sqrt(n).toFixed(2)) + "^2 \\approx " + N(+(Math.sqrt(n).toFixed(2) ** 2).toFixed(2))) + ").", "calculatrice", [], [TR(n / 2, "La racine carrée n'est pas la moitié.")]); };
const racAire = () => { const A = pk([50, 70, 90, 120, 150, 200, 250, 300]), t = pk(["Un jardin carré", "Une pièce carrée", "Une terrasse carrée"]);
return VR(t + " a une aire de " + M(A + U("m²")) + ". Quelle est la longueur de son côté, au dixième de mètre près ?", Math.sqrt(A), 0.1, "Côté " + M("c") + " tel que " + M("c^2 = " + A) + " : " + M("c = \\sqrt{" + A + "} \\approx " + N(+Math.sqrt(A).toFixed(1))) + " m (entre " + Math.floor(Math.sqrt(A)) + " et " + Math.ceil(Math.sqrt(A)) + ").", "racine-aire", [GR("Entier juste en dessous de la racine ?", Math.floor(Math.sqrt(A)), M(Math.floor(Math.sqrt(A))) + ".")], [TR(A / 4, "On cherche le côté, pas le quart de l'aire.")]); };
add("racenc", 1, [old("racenc", 1, ["encadre-bas", "encadre-haut"]), old("racenc", 1, ["proche"]), old("racenc", 1, ["comparer"]), calcRac]);
add("racenc", 2, [old("racenc", 2, ["ranger"]), old("racenc", 2, ["dixieme"]), racAire, old("racenc", 1, ["encadre-bas", "encadre-haut"]), calcRac]);
add("racenc", 3, [old("racenc", 3, ["entre-racines"]), old("racenc", 3, ["plus-grand-n"]), old("racenc", 3, ["compte-n"]), racAire, old("racenc", 2, ["ranger"])]);
T4.racenc = [["Encadrer une racine entre deux entiers", ["encadre-bas", "encadre-haut", "proche", "entre-racines", "compte-n", "plus-grand-n"]], ["Comparer, ranger", ["comparer", "ranger"]], ["Valeur approchée (calculatrice, dixième), situations", ["dixieme", "calculatrice", "racine-aire"]]];
C4.racenc = ["Encadrer √96, entier le plus proche, comparer 12 et √142, valeur approchée à la calculatrice", "Ranger, encadrer au dixième, côté d'un carré, encadrer, calculatrice", "Entiers entre deux racines, plus grand n, compter les n, côté d'un carré, ranger"];


add("monomes", 1, [old("monomes", 1, ["simple"]), old("monomes", 1, ["exposants"]), old("monomes", 1, ["signe"]), old("monomes", 2, ["erreur"])]);
add("monomes", 2, [old("monomes", 2, ["deuxlettres"]), old("monomes", 2, ["carre"]), old("monomes", 2, ["erreur"]), old("monomes", 2, ["trois"])]);
add("monomes", 3, [old("monomes", 3, ["manquant"]), old("monomes", 3, ["racine"]), old("monomes", 2, ["trois"]), old("monomes", 3, ["quotient"]), old("monomes", 2, ["carre"])]);
T4.monomes = [["Produit de monômes (coefficients, exposants)", ["simple", "exposants", "deuxlettres", "trois"]], ["Signes et carrés", ["signe", "carre", "racine"]], ["Erreurs, facteur manquant, quotient", ["erreur", "manquant", "quotient"]]];
C4.monomes = ["7y × 4y, 3x² × 4x³, signes, erreur d'exposant", "Deux lettres, carré d'un monôme, erreur, trois facteurs", "Facteur manquant, M² = 81x⁸, trois facteurs, quotient, carré"];


add("eqfrac", 1, [old("eqfrac", 1, ["xsura"]), old("eqfrac", 1, ["diviser"]), old("eqfrac", 1, ["coefficient", "numerateur"]), old("eqfrac", 2, ["croix"])]);
add("eqfrac", 2, [old("eqfrac", 2, ["croix"]), old("eqfrac", 2, ["xdeuxcotes"]), old("eqfrac", 2, ["deuxfractions"]), old("eqfrac", 1, ["numerateur"]), old("eqfrac", 1, ["diviser"])]);
add("eqfrac", 3, [old("eqfrac", 3, ["deuxnumerateurs"]), old("eqfrac", 3, ["erreur"]), old("eqfrac", 3, ["sommefractions"]), old("eqfrac", 2, ["xdeuxcotes"]), old("eqfrac", 1, ["coefficient"])]);
T4.eqfrac = [["Équations avec x divisé par un nombre", ["xsura", "coefficient", "numerateur"]], ["Égalité de deux fractions (produit en croix)", ["croix", "deuxfractions", "xdeuxcotes"]], ["Méthodes : diviser d'abord, plusieurs fractions, erreurs", ["diviser", "deuxnumerateurs", "erreur", "sommefractions"]]];
C4.eqfrac = ["x/7 − 4 = −1, 3(x − 5) = −24, 7x/3 = −6, produit en croix", "Produit en croix, x des deux côtés, deux fractions, numérateur, diviser d'abord", "Deux numérateurs, erreur, somme de fractions, x des deux côtés, coefficient fractionnaire"];



const hypArr = (lv) => () => { const a = lv === 2 ? ri(3, 15) : ri(21, 89) / 10, b = lv === 2 ? ri(3, 15) : ri(21, 89) / 10, c = Math.sqrt(a * a + b * b); if (Math.abs(c - Math.round(c)) < 0.01) return null; const [P, Q, Rr] = pk([["A", "B", "C"], ["E", "F", "G"], ["R", "S", "T"]]);
return VR("Le triangle " + M(P + Q + Rr) + " est rectangle en " + M(P) + ", avec " + M(P + Q + " = " + N(a)) + " cm et " + M(P + Rr + " = " + N(b)) + " cm. Calcule " + M(Q + Rr) + ", arrondie au dixième de cm.", c, 0.1, "Théorème de Pythagore : " + M(Q + Rr + "^2 = " + N(a) + "^2 + " + N(b) + "^2 = " + N(r6(a * a + b * b))) + ", donc " + M(Q + Rr + " = \\sqrt{" + N(r6(a * a + b * b)) + "} \\approx " + N(+c.toFixed(1))) + " cm.", "hyp-arrondi", [GR(M(Q + Rr + "^2") + " = ?", r6(a * a + b * b), M(N(r6(a * a + b * b))) + ".")], [TR(a + b, "On n'additionne pas les longueurs, mais leurs carrés.")]); };
const cathArr = () => { const c = ri(61, 150) / 10, a = ri(20, Math.floor(c * 10) - 8) / 10, b = Math.sqrt(c * c - a * a); if (b < 1) return null;
return VR("Le triangle " + M("KLM") + " est rectangle en " + M("L") + ", avec " + M("KM = " + N(c)) + " cm et " + M("KL = " + N(a)) + " cm. Calcule " + M("LM") + ", arrondie au dixième de cm.", b, 0.1, "Pythagore : " + M("KM^2 = KL^2 + LM^2") + ", donc " + M("LM^2 = " + N(c) + "^2 - " + N(a) + "^2 = " + N(r6(c * c - a * a))) + " et " + M("LM \\approx " + N(+b.toFixed(1))) + " cm.", "cath-arrondi", [], [TR(Math.sqrt(c * c + a * a), "[KM] est l'hypoténuse : on soustrait les carrés.")]); };
add("pyth", 1, [old("pyth", 1, ["hyp"]), old("pyth", 1, ["cath"]), old("pyth", 1, ["echelle", "cerfvolant", "mat"]), old("pyth", 2, ["erreur"])]);
add("pyth", 2, [old("pyth", 2, ["parc", "terrain"]), old("pyth", 2, ["erreur"]), hypArr(2), cathArr, old("pyth", 1, ["cerfvolant", "echelle"])]);
add("pyth", 3, [old("pyth", 3, ["carrecercle"]), old("pyth", 3, ["toboggan", "rampe"]), old("pyth", 3, ["perimetre"]), hypArr(3), cathArr]);
T4.pyth = [["Calculer l'hypoténuse", ["hyp", "parc", "terrain", "toboggan", "rampe", "hyp-arrondi"]], ["Calculer un côté de l'angle droit", ["cath", "echelle", "cerfvolant", "mat", "cath-arrondi"]], ["Problèmes en plusieurs étapes, erreurs", ["erreur", "perimetre", "carrecercle"]]];
C4.pyth = ["Hypoténuse, côté de l'angle droit, échelle ou cerf-volant, erreur", "Raccourci en diagonale, erreur, valeurs décimales arrondies", "Carré inscrit dans un cercle, rampe, périmètre, longueurs arrondies"];


const etagere = (lv) => () => {
const [a, b, c, ks] = pk([[3, 4, 5, [8, 10, 12, 15]], [5, 12, 13, [3, 4, 5]], [8, 15, 17, [2, 3, 4]], [20, 21, 29, [1, 2, 3]], [9, 40, 41, [1, 2]], [7, 24, 25, [2, 3]]]), k = pk(ks) * (lv === 1 ? 1 : pk([1, 1.5, 2.5])), ok = R.rand() < 0.5, A = r6(a * k), B = r6(b * k), C = r6(c * k + (ok ? 0 : pk([1, -1]) * (Number.isInteger(c * k) ? 1 : 0.5)));
return choose("Alan pose une étagère [RS] contre un mur vertical [RT] ; elle est maintenue par un support [ST]. Il mesure " + M("RS = " + N(B)) + " cm, " + M("RT = " + N(A)) + " cm et " + M("ST = " + N(C)) + " cm. L'étagère est-elle perpendiculaire au mur (triangle RST rectangle en R) ?", [["Oui", ok, "Compare ST² et RS² + RT²."], ["Non", !ok, "Compare ST² et RS² + RT²."]], M("ST^2 = " + N(r6(C * C))) + " et " + M("RS^2 + RT^2 = " + N(r6(A * A + B * B))) + " : " + (ok ? "égaux, donc d'après la réciproque du théorème de Pythagore, RST est rectangle en R." : "différents, donc RST n'est pas rectangle (sinon on aurait l'égalité)."), "etagere"); };
add("pythrec", 1, [old("pythrec", 1, ["somme"]), old("pythrec", 1, ["ecart"]), old("pythrec", 1, ["compter"]), etagere(1), old("pythrec", 2, ["trouverx"]), lequelRect4x]);
add("pythrec", 2, [old("pythrec", 2, ["decimaux"]), old("pythrec", 2, ["repere"]), old("pythrec", 2, ["trouverx"]), etagere(2)]);
add("pythrec", 3, [old("pythrec", 3, ["racines"]), old("pythrec", 3, ["cadre"]), old("pythrec", 3, ["menuisier"]), etagere(3), old("pythrec", 1, ["compter"])]);
T4.pythrec = [["Calculer et comparer les carrés des côtés", ["somme", "ecart", "decimaux", "racines"]], ["Décider si un triangle est rectangle", ["compter", "etagere", "lequel-rectangle"]], ["Construire ou contrôler un angle droit (problèmes)", ["trouverx", "cadre", "menuisier", "repere"]]];
C4.pythrec = ["Somme des carrés, écart, compter les triangles rectangles, étagère, côté manquant", "Côtés décimaux, repère, côté manquant, étagère", "Côtés en racines, cadre, menuisier, étagère, compter"];


const diagCarre = (lv) => () => { const c = lv === 1 ? ri(3, 12) : ri(21, 99) / 10; return VR("Calcule la longueur de la diagonale d'un carré de côté " + M(N(c)) + " cm, arrondie au dixième.", c * Math.SQRT2, 0.1, "La diagonale est l'hypoténuse d'un triangle rectangle isocèle : " + M("d^2 = " + N(c) + "^2 + " + N(c) + "^2 = " + N(r6(2 * c * c))) + ", " + M("d \\approx " + N(+(c * Math.SQRT2).toFixed(1))) + " cm.", "diag-carre", [GR(M("d^2") + " = ?", r6(2 * c * c), M(N(r6(2 * c * c))) + ".")], [TR(2 * c, "La diagonale n'est pas le double du côté.")]); };
const hautEqui = () => { const c = ri(4, 16); return VR("Calcule la hauteur d'un triangle équilatéral de côté " + M(c) + " cm, arrondie au dixième.", (c * Math.sqrt(3)) / 2, 0.1, "La hauteur coupe la base en son milieu : " + M("h^2 = " + c + "^2 - " + N(c / 2) + "^2 = " + N(r6(0.75 * c * c))) + ", " + M("h \\approx " + N(+((c * Math.sqrt(3)) / 2).toFixed(1))) + " cm.", "haut-equi", [GR("Demi-base (cm) ?", c / 2, M(N(c / 2)) + ".")], [TR(Math.sqrt(c * c + (c / 2) ** 2), "Le côté est l'hypoténuse : on soustrait.")]); };
const diagCube = () => { const a = ri(2, 12); return VR("Un cube a une arête de " + M(a) + " cm. Calcule la longueur d'une diagonale d'une face, puis celle de la grande diagonale du cube (d'un sommet au sommet opposé). Donne la grande diagonale, arrondie au dixième.", a * Math.sqrt(3), 0.1, "Diagonale d'une face : " + M("d^2 = " + a + "^2 + " + a + "^2 = " + 2 * a * a) + " ; grande diagonale : " + M("D^2 = d^2 + " + a + "^2 = " + 3 * a * a) + ", " + M("D \\approx " + N(+(a * Math.sqrt(3)).toFixed(1))) + " cm.", "diag-cube", [GR(M("d^2") + " (diagonale d'une face) ?", 2 * a * a, M(2 * a * a) + ".")], [TR(a * Math.SQRT2, "C'est la diagonale d'une face.")]); };
const losange = () => { const [p, q] = pk([[3, 4], [6, 8], [5, 12], [8, 15], [9, 12], [12, 16], [7, 24]]);
return V("Les diagonales d'un losange mesurent " + M(2 * p) + " cm et " + M(2 * q) + " cm. Quelle est la longueur d'un côté (en cm) ?", Math.sqrt(p * p + q * q), "Les diagonales se coupent en leur milieu et à angle droit : triangle rectangle de côtés " + p + " et " + q + " ; " + M("c^2 = " + p + "^2 + " + q + "^2 = " + (p * p + q * q)) + ", " + M("c = " + Math.sqrt(p * p + q * q)) + " cm.", "losange", [GR("Demi-diagonale la plus courte (cm) ?", p, M(p) + ".")], [TR(Math.sqrt(4 * p * p + 4 * q * q), "Prends les MOITIÉS des diagonales.")]); };
add("pythfig", 1, [old("pythfig", 1, ["ecran", "rect", "portail"]), old("pythfig", 1, ["isocele"]), diagCarre(1), losange, old("pythfig", 2, ["pave"])]);
add("pythfig", 2, [old("pythfig", 2, ["pave"]), hautEqui, diagCarre(2), diagCube, losange, old("pythfig", 1, ["isocele"])]);
add("pythfig", 3, [old("pythfig", 3, ["conehaut", "conegen"]), old("pythfig", 3, ["pyrhaut"]), old("pythfig", 3, ["louvre"]), hautEqui, diagCube, diagCarre(2)]);
T4.pythfig = [["Diagonales (rectangle, carré, écran, portail)", ["ecran", "rect", "portail", "diag-carre"]], ["Hauteurs et côtés (triangle isocèle, équilatéral, losange)", ["isocele", "haut-equi", "losange"]], ["Dans l'espace (pavé, cube, cône, pyramide)", ["pave", "diag-cube", "conehaut", "pyrhaut", "conegen", "louvre"]]];
C4.pythfig = ["Diagonale d'un rectangle, hauteur d'un triangle isocèle, diagonale d'un carré, côté d'un losange, diagonale d'un pavé", "Pavé, hauteur d'un triangle équilatéral, diagonale d'un carré, cube, losange", "Cône, pyramide, pyramide du Louvre, triangle équilatéral, cube, carré"];


const anglePb = (lv) => () => { const [L, d] = pk([[13, 5], [10, 3], [8, 2.5], [6, 2], [5, 1.5], [12, 4]]), a = (Math.acos(d / L) * 180) / Math.PI;
return VR("Une échelle de " + M(N(L) + U("m")) + " est posée contre un mur vertical, son pied à " + M(N(d) + U("m")) + " du mur. Quel angle fait-elle avec le sol ? (au degré près)", a, 1, "Dans le triangle rectangle (angle droit au pied du mur), le côté adjacent à l'angle cherché est la distance au mur : " + M("\\cos \\alpha = " + Fr(N(d), N(L))) + ", " + M("\\alpha \\approx " + Math.round(a) + "°") + "." + (L === 13 ? " Un constructeur recommande entre 65° et 75° : c'est respecté." : ""), "angle-pb", [GR("Valeur de cos α (arrondie au centième) ?", d / L, M(Fr(N(d), N(L))) + ".", 0.01)], [TR(90 - a, "C'est l'angle avec le mur."), TR((Math.asin(d / L) * 180) / Math.PI, "Le côté adjacent à l'angle au sol est la distance au mur.")]); };
add("cos4e", 1, [old("cos4e", 1, ["rapport"]), old("cos4e", 1, ["adjacent"]), old("cos4e", 1, ["hypotenuse"]), old("cos4e", 2, ["angle"]), cosRap4x, cos60_4x]);
add("cos4e", 2, [old("cos4e", 2, ["angle"]), old("cos4e", 2, ["echelle"]), old("cos4e", 2, ["tapis", "toboggan", "rampe"]), anglePb(2), old("cos4e", 1, ["rapport"])]);
add("cos4e", 3, [old("cos4e", 3, ["isocele"]), old("cos4e", 3, ["erreur"]), old("cos4e", 3, ["deux-etapes"]), anglePb(3)]);
T4.cos4e = [["Cosinus : côté adjacent ÷ hypoténuse", ["rapport", "erreur", "quel-rapport"]], ["Calculer une longueur", ["cos-60", "adjacent", "hypotenuse", "echelle", "tapis", "toboggan", "rampe", "deux-etapes"]], ["Calculer un angle", ["angle", "isocele", "angle-pb"]]];
C4.cos4e = ["Cosinus exact, côté adjacent, hypoténuse, angle", "Angle, échelle, tapis roulant ou rampe, angle d'une échelle, cosinus", "Triangle isocèle, erreur de côté, deux étapes avec Pythagore, angle d'une échelle"];


const recip = (lv) => () => { const AB = ri(6, 20), k = pk(lv === 1 ? [0.5, 0.25, 0.75] : [0.4, 0.6, 0.3, 0.8, 0.75]), AC = ri(6, 20), ok = R.rand() < 0.5, AM = r6(AB * k), AN = r6(AC * k + (ok ? 0 : pk([0.5, -0.5, 1]))); if (AN <= 0 || AN >= AC || AB === AC) return null;
return choose("Dans le triangle " + M("ABC") + ", " + M("M \\in [AB]") + " et " + M("N \\in [AC]") + ", avec " + M("AM = " + N(AM)) + ", " + M("AB = " + N(AB)) + ", " + M("AN = " + N(AN)) + " et " + M("AC = " + N(AC)) + " (en cm). Les droites " + M("(MN)") + " et " + M("(BC)") + " sont-elles parallèles ?", [["Oui", ok, "Compare AM/AB et AN/AC."], ["Non", !ok, "Compare AM/AB et AN/AC."]], M("\\frac{AM}{AB} = " + Fr(N(AM), AB) + " = " + N(r6(AM / AB))) + " et " + M("\\frac{AN}{AC} = " + Fr(N(AN), AC) + (Math.abs(AN / AC - Math.round(AN / AC * 1000) / 1000) < 1e-9 ? " = " : " \\approx ") + N(+(AN / AC).toFixed(3))) + " : " + (ok ? "rapports égaux, donc (réciproque du théorème de Thalès) (MN) // (BC)." : "rapports différents, donc les droites ne sont pas parallèles (sinon les rapports seraient égaux)."), "reciproque"); };
add("thales4e", 1, [old("thales4e", 1, ["rapport"]), old("thales4e", 1, ["MN"]), old("thales4e", 1, ["AN"]), recip(1), old("thales4e", 2, ["MB"]), egalThales4x]);
add("thales4e", 2, [old("thales4e", 1, ["rapport"]), old("thales4e", 2, ["MB"]), old("thales4e", 2, ["NC"]), old("thales4e", 2, ["chevalet", "charpente", "echelle-double"]), recip(2), old("thales4e", 1, ["MN"])]);
add("thales4e", 3, [old("thales4e", 3, ["equation"]), old("thales4e", 3, ["erreur"]), old("thales4e", 3, ["perimetre"]), recip(2), old("thales4e", 2, ["NC"])]);
T4.thales4e = [["Calculer une longueur (triangles emboîtés, situations)", ["MN", "AN", "MB", "NC", "chevalet", "charpente", "echelle-double"]], ["Égalités de Thalès, rapport de réduction ; équation", ["egalites", "rapport", "equation"]], ["Réciproque, erreurs, périmètre", ["reciproque", "erreur", "perimetre"]]];
C4.thales4e = ["Rapport, MN, AN, droites parallèles ?, MB", "MB, NC, chevalet ou charpente, réciproque, MN", "Équation, erreur de rapport, périmètre du trapèze, réciproque, NC"];


const paveRed = (lv) => () => { const k = lv === 1 ? pk([[1, 2], [2, 1]]) : pk([[1, 3], [2, 3], [3, 2], [1, 2]]), L = k[1] * ri(2, 6) * (k[0] === 1 ? 1 : 1), l = k[1] * ri(1, 4), h = k[1] * ri(1, 3), r = k[0] / k[1], V0 = L * l * h, V1 = r6(V0 * r * r * r); if (V1 % 1 && lv === 1) return null;
return V("Un pavé droit mesure " + M(L + U("cm")) + " × " + M(l + U("cm")) + " × " + M(h + U("cm")) + ". On " + (r < 1 ? "le réduit" : "l'agrandit") + " : toutes ses dimensions sont multipliées par " + M(FrS(k[0], k[1])) + ". Quel est le volume du nouveau pavé (en cm³) ?", V1, "Volume de départ " + M(L + " \\times " + l + " \\times " + h + " = " + V0) + " cm³ ; les volumes sont multipliés par " + M("\\left(" + FrS(k[0], k[1]) + "\\right)^3 = " + FrS(k[0] ** 3, k[1] ** 3)) + " : " + M(N(V1)) + " cm³.", "pave-reduit", [GR("Volume de départ (cm³) ?", V0, M(V0) + ".")], [TR(r6(V0 * r), "Les volumes sont multipliés par k³, pas par k."), TR(r6(V0 * r * r), "k² : c'est pour les aires.")]); };
add("echelle", 1, [gen("echelle", 1, "echelle-carte", /distants de .* en réalité/), gen("echelle", 1, "echelle-trouver", /représentent/), gen("echelle", 1, "echelle-plan", /Sur un plan à l'échelle/), gen("echelle", 2, "aire-k2", /nouvelle aire/), paveRed(1)]);
add("echelle", 2, [gen("echelle", 2, "aire-depart", /aire de départ|de départ/), old("echelle", 2, ["reduction-*"]), old("echelle", 2, ["rapport-inconnu"]), old("echelle", 2, ["erreur"]), paveRed(2)]);
add("echelle", 3, [gen("echelle", 3, "volume-k", /arêtes/), gen("echelle", 3, "volume-maquette", /maquette/), paveRed(3), old("echelle", 2, ["rapport-inconnu"]), old("echelle", 2, ["erreur"])]);
T4.echelle = [["Échelles : plan, carte", ["echelle-*", "erreur"]], ["Effet sur les aires (× k²)", ["aire-*", "reduction-*", "rapport-inconnu"]], ["Effet sur les volumes (× k³)", ["volume-*", "pave-reduit"]]];
C4.echelle = ["Distance sur une carte, trouver l'échelle, plan, nouvelle aire, pavé réduit", "Aire de départ, réduction d'une aire, rapport inconnu, erreur d'échelle, pavé réduit", "Arête d'un cube agrandi, maquette, pavé réduit au tiers, rapport inconnu, erreur"];


const aireAgr = (lv) => () => { const a = ri(2, 9), b = ri(2, 9), k = lv === 1 ? pk([2, 3]) : pk([1.5, 2.5, 0.5, 4]);
return V("Un rectangle de " + M(a + U("cm")) + " sur " + M(b + U("cm")) + " est " + (k > 1 ? "agrandi" : "réduit") + " à l'échelle " + M(N(k)) + ". Quelle est l'aire du nouveau rectangle (en cm²) ?", r6(a * b * k * k), "Aire de départ " + M(a * b) + " cm² ; les aires sont multipliées par " + M(N(k) + "^2 = " + N(r6(k * k))) + " : " + M(N(r6(a * b * k * k))) + " cm².", "aire-agr", [GR("Aire de départ (cm²) ?", a * b, M(a * b) + ".")], [TR(r6(a * b * k), "Les aires sont multipliées par k², pas par k.")]); };
const volAgr = () => { const a = ri(2, 6), k = pk([2, 3, 1.5, 0.5]);
return V("Un cube d'arête " + M(a + U("cm")) + " est " + (k > 1 ? "agrandi" : "réduit") + " à l'échelle " + M(N(k)) + ". Quel est le volume du nouveau cube (en cm³) ?", r6(a ** 3 * k ** 3), "Volume de départ " + M(a + "^3 = " + a ** 3) + " cm³ ; les volumes sont multipliés par " + M(N(k) + "^3 = " + N(r6(k ** 3))) + " : " + M(N(r6(a ** 3 * k ** 3))) + " cm³.", "volume-agr", [GR("Volume de départ (cm³) ?", a ** 3, M(a ** 3) + ".")], [TR(r6(a ** 3 * k), "Les volumes sont multipliés par k³.")]); };
const aireRac = () => { const t = pk([0, 1]);
if (t) { const k = pk([2, 3, 4, 5]); return V("On agrandit une figure : son aire est multipliée par " + M(k * k) + ". Par combien ses longueurs sont-elles multipliées ?", k, "Les aires sont multipliées par " + M("k^2") + " : " + M("k^2 = " + k * k) + ", donc " + M("k = \\sqrt{" + k * k + "} = " + k) + ".", "aire-racine", [], [TR(k * k / 2, "Cherche k tel que k² = " + k * k + ".")]); }
const m = pk([2, 3, 5, 10]); return VR("On agrandit un carré pour que son aire soit multipliée par " + M(m) + ". Par combien faut-il multiplier son côté ? (au centième)", Math.sqrt(m), 0.01, M("k^2 = " + m) + ", donc " + M("k = \\sqrt{" + m + "} \\approx " + N(+Math.sqrt(m).toFixed(2))) + ".", "aire-racine", [], [TR(m / 2, "Cherche k tel que k² = " + m + ".")]); };
add("agrand", 1, [gen("agrand", 1, "coef-rect", /agrandi en un rectangle/), gen("agrand", 1, "coef-photo", /réduite à/), gen("agrand", 1, "coef-copie", /photocopie/), gen("agrand", 2, "longueur-k", /agrandi d'un facteur/), aireAgr(1), kAire4x]);
add("agrand", 2, [gen("agrand", 2, "longueur-k", /agrandi d'un facteur/), gen("agrand", 2, "perimetre-k", /périmètre/), gen("agrand", 2, "proportion", /nouvelle longueur/), aireAgr(2), aireRac]);
add("agrand", 3, [gen("agrand", 3, "longueur-frac", /multipliée par/), gen("agrand", 3, "proportion2", /est devenu|On transforme/), volAgr, aireRac, aireAgr(2)]);
T4.agrand = [["Trouver le rapport (coefficient)", ["coef-*", "aire-racine"]], ["Calculer des longueurs (agrandissement, réduction)", ["longueur-*", "proportion*", "perimetre-k"]], ["Aires et volumes (× k², × k³)", ["aire-agr", "volume-agr", "aire-coef"]]];
C4.agrand = ["Rapport d'agrandissement, de réduction, photocopie, longueur agrandie, aire agrandie", "Longueur agrandie, périmètre réduit, nouvelle longueur, aire, rapport à partir d'une aire", "Rapport fractionnaire, longueur correspondante, volume d'un cube agrandi, rapport à partir d'une aire, aire"];


const pyrCompte = (lv) => () => { const n = ri(3, lv === 1 ? 6 : 10), nom = { 3: "triangulaire", 4: "carrée", 5: "pentagonale", 6: "hexagonale", 8: "octogonale" }[n], t = pk(lv === 3 ? [3, 4] : [0, 1, 2]);
if (t === 3) return V("Une pyramide possède " + M(2 * n) + " arêtes. Combien sa base a-t-elle de côtés ?", n, "Une pyramide dont la base a " + M("n") + " côtés a " + M("n") + " arêtes de base et " + M("n") + " arêtes latérales : " + M("2n = " + 2 * n) + ", " + M("n = " + n) + ".", "pyramide-compte", [], [TR(2 * n - 1, "Chaque côté de la base donne une arête de base et une arête latérale.")]);
if (t === 4) return V("Le patron d'une pyramide est formé d'un polygone et de " + M(n) + " triangles. Combien la pyramide a-t-elle de sommets ?", n + 1, "La base a " + n + " côtés (un triangle par côté), donc " + n + " sommets, plus le sommet principal : " + M(n + 1) + ".", "pyramide-compte", [], [TR(n, "N'oublie pas le sommet principal.")]);
if (!nom) return null; const w = ["faces", "arêtes", "sommets"][t], v = [n + 1, 2 * n, n + 1][t];
return V("Combien de " + w + " possède une pyramide à base " + nom + " ?", v, "Base à " + n + " côtés : " + n + " faces latérales + 1 base = " + (n + 1) + " faces ; " + n + " + " + n + " = " + 2 * n + " arêtes ; " + n + " + 1 = " + (n + 1) + " sommets.", "pyramide-compte", [], [TR(n, "Compte aussi la base (ou le sommet principal).")]); };
const conePatron = () => choose("Le patron d'un cône de révolution est formé d'un disque (la base) et :", sh([["d'un secteur circulaire (portion de disque)", true], ["d'un rectangle", false, "C'est le patron d'un cylindre."], ["d'un triangle isocèle", false, "La surface latérale d'un cône est courbe : elle s'étale en portion de disque."], ["d'un second disque", false, "Un cône n'a qu'une base."]]), "La surface latérale s'étale en un secteur circulaire dont le rayon est la génératrice.", "cone-patron");
add("solides", 1, [gen("solides", 1, "pave-compte", /Combien (de faces|de sommets|d'arêtes) un pavé/), gen("solides", 1, "aretes-cube", /longueur totale de ses arêtes/), gen("solides", 2, "prisme-faces", /base un polygone/), pyrCompte(1)]);
add("solides", 2, [gen("solides", 2, "prisme-faces", /base un polygone/), gen("solides", 3, "fil-de-fer", /fil de fer/), pyrCompte(2), conePatron, gen("solides", 1, "pave-compte", /Combien (de faces|de sommets|d'arêtes) un pavé/)]);
add("solides", 3, [gen("solides", 3, "prisme-aretes", /Combien a-t-il d'arêtes/), gen("solides", 3, "prisme-sommets", /Combien de sommets/), gen("solides", 3, "fil-de-fer", /fil de fer/), pyrCompte(3), conePatron]);
T4.solides = [["Pavé droit et cube (faces, arêtes, sommets)", ["pave-compte", "aretes-cube", "fil-de-fer"]], ["Prismes droits", ["prisme-*"]], ["Pyramides et cônes (éléments, patrons)", ["pyramide-compte", "cone-patron"]]];
C4.solides = ["Faces, sommets, arêtes d'un pavé, longueur des arêtes d'un cube, prisme, pyramide", "Faces d'un prisme, fil de fer, pyramide, patron d'un cône, pavé", "Arêtes et sommets d'un prisme, fil de fer, pyramide (arêtes, patron), patron d'un cône"];


add("volcone", 1, [old("volcone", 1, ["pyr"]), old("volcone", 1, ["cone"]), old("volcone", 1, ["revolution"]), old("volcone", 1, ["revol-diametre"])]);
add("volcone", 2, [old("volcone", 2, ["pyrcube", "pyrrect"]), old("volcone", 2, ["cornet"]), old("volcone", 2, ["erreur"]), old("volcone", 2, ["generatrice"])]);
add("volcone", 3, [old("volcone", 3, ["conegen"]), old("volcone", 3, ["rayon-depuis-g"]), old("volcone", 3, ["pyr", "conr", "cube"]), old("volcone", 2, ["pyrrect"]), old("volcone", 2, ["erreur"])]);
T4.volcone = [["Volume d'une pyramide (base × hauteur ÷ 3)", ["pyr", "pyrcube", "pyrrect"]], ["Volume d'un cône (π × r² × h ÷ 3)", ["cone", "cornet", "erreur", "conegen", "rayon-depuis-g"]], ["Solides de révolution, génératrice, agrandissement", ["revolution", "revol-diametre", "generatrice", "conr", "cube"]]];
C4.volcone = ["Volume d'une pyramide, d'un cône, solide de révolution, diamètre", "Pyramide dans un cube, base rectangulaire, cornet, erreur (÷ 3), génératrice", "Cône à partir de la génératrice, diamètre, effet d'un agrandissement, pyramide, erreur"];


const VIT = ["tgv", "ski", "oiseau", "guepard", "course", "marche", "sprint", "nage", "vent", "velo", "escalator", "cheval", "drone", "trott", "tram"], LENT = ["paresseux", "fourmi", "coccinelle", "tortue"], DEB = ["pompier", "fontaine", "pompe", "robinet"], MV = ["mer", "fer", "argent", "cuivre", "granit", "verre", "alu", "beton", "or", "glace", "chene", "plomb"];
add("ucomp", 1, [old("ucomp", 1, VIT), old("ucomp", 2, DEB), old("ucomp", 2, MV), old("ucomp", 1, VIT)]);
add("ucomp", 2, [old("ucomp", 2, LENT), old("ucomp", 2, DEB), old("ucomp", 2, MV), old("ucomp", 2, ["erreur"])]);
add("ucomp", 3, [old("ucomp", 3, ["cascade", "lavage", "jardin", "cave"]), old("ucomp", 3, ["son-air", "son-eau", "colibri", "pingpong"]), old("ucomp", 3, ["parc", "montagne", "oiseaux", "route"]), old("ucomp", 2, ["erreur"])]);
T4.ucomp = [["Vitesses : km/h, m/s, m/min", VIT.concat(LENT, ["son-air", "son-eau", "colibri", "pingpong"])], ["Débits : L/min, m³/h", DEB.concat(["cascade", "lavage", "jardin", "cave"])], ["Masses volumiques ; comparer, erreurs", MV.concat(["erreur", "parc", "montagne", "oiseaux", "route"])]];
C4.ucomp = ["km/h en m/s et inversement, débit en m³/h, masse volumique", "Vitesses lentes en km/h, débits, masses volumiques, erreur ×/÷ 3,6", "Débit en L/min, vitesse en m/s, comparer deux vitesses, erreur"];



const medTab = (lv) => SO(() => { const v = lv === 1 ? [1, 2, 3, 4] : pk([[8, 10, 12, 14, 16], [0, 1, 2, 3, 4, 5], [11, 13, 14, 15]]), e = v.map(() => ri(1, lv === 1 ? 5 : 8)), Nn = e.reduce((a, b) => a + b, 0); if (Nn > 30 || (lv === 1 && Nn % 2 === 0)) return null;
const s = v.flatMap((x, k) => Array(e[k]).fill(x)), m = Nn % 2 ? s[(Nn - 1) / 2] : (s[Nn / 2 - 1] + s[Nn / 2]) / 2, cum = e.map((x, k) => e.slice(0, k + 1).reduce((a, b) => a + b, 0)), lab = lv === 1 ? ["nombre de frères et sœurs", "élèves"] : v[0] === 8 ? ["note", "élèves"] : v[0] === 0 ? ["nombre de livres lus", "élèves"] : ["âge (ans)", "adhérents"];
return V("Tableau des effectifs : " + M("\\begin{array}{c|" + "c".repeat(v.length) + "} \\text{" + lab[0] + "} & " + v.join(" & ") + " \\\\ \\hline \\text{effectif} & " + e.join(" & ") + " \\end{array}") + ". Quelle est la valeur médiane ?", m, "Effectif total " + M(Nn) + " ; " + (Nn % 2 ? "la médiane est la " + (Nn + 1) / 2 + "e valeur" : "la médiane est la moyenne des " + Nn / 2 + "e et " + (Nn / 2 + 1) + "e valeurs") + " (effectifs cumulés : " + cum.join(" ; ") + ") : " + M(N(m)) + ".", "mediane-tableau", [GR("Effectif total ?", Nn, M(Nn) + ".")], [TR(v[Math.floor(v.length / 2)], "La valeur du milieu du tableau n'est pas forcément la médiane : compte les " + lab[1] + "."), TR(r6(s.reduce((a, b) => a + b, 0) / Nn), "C'est la moyenne.")]); });
const medMoy = (lv) => () => { const n = lv === 1 ? 5 : 7, s = Array.from({ length: n }, () => ri(2, 20)).sort((a, b) => a - b), m = s[(n - 1) / 2], big = lv === 1 ? 0 : ri(25, 60); if (big) s[n - 1] = big; const moy = r6(s.reduce((a, b) => a + b, 0) / n); if (String(moy).split(".")[1] && String(moy).split(".")[1].length > 1) return null;
return V("Série : " + M(sh(s).join(" \\,;\\, ")) + ". Calcule la différence « moyenne − médiane »." + (big ? " (Que remarques-tu ?)" : ""), r6(moy - m), "Série rangée : " + s.join(" ; ") + " ; médiane " + M(m) + " ; moyenne " + M(N(moy)) + " ; différence " + M(N(r6(moy - m))) + "." + (big ? " La valeur " + big + ", très grande, tire la moyenne vers le haut, pas la médiane." : ""), "med-moy", [GR("Médiane ?", m, M(m) + "."), GR("Moyenne ?", moy, M(N(moy)) + ".")], [TR(r6(m - moy), "On demande moyenne − médiane.")]); };
add("quartiles", 1, [old("quartiles", 1, ["mediane-triee"]), old("quartiles", 1, ["mediane-5"]), medTab(1), medMoy(1), rangMed4x]);
add("quartiles", 2, [old("quartiles", 2, ["mediane-sens"]), old("quartiles", 2, ["mediane-paire"]), old("quartiles", 2, ["mediane-trajet"]), medTab(2), medMoy(2)]);
add("quartiles", 3, [old("quartiles", 3, ["mediane-effectifs"]), old("quartiles", 3, ["mediane-ajout"]), old("quartiles", 3, ["mediane-temp"]), medMoy(3), medTab(2)]);
T4.quartiles = [["Médiane d'une série (effectif pair ou impair)", ["mediane-triee", "mediane-5", "mediane-rang", "mediane-paire", "mediane-trajet", "mediane-temp"]], ["Médiane d'un tableau d'effectifs", ["mediane-effectifs", "mediane-tableau"]], ["Interpréter ; comparer médiane et moyenne", ["mediane-sens", "mediane-ajout", "med-moy"]]];
C4.quartiles = ["Médiane d'une série rangée, de 5 valeurs, d'un tableau, moyenne et médiane", "Sens de la médiane, effectif pair, temps de trajet, tableau, valeur extrême", "Tableau de notes, valeur ajoutée, températures, moyenne et médiane, tableau"];


const GRA = [["Une randonneuse part de son gîte. Le graphique donne sa distance au gîte (en km) en fonction du temps (en h).", "h", "km", "sa distance au gîte", "la distance"], ["Le graphique donne la hauteur d'eau (en dm) dans une cuve en fonction du temps (en min).", "min", "dm", "la hauteur d'eau", "la hauteur d'eau"], ["Le graphique donne la vitesse (en m/s) d'un cycliste en fonction du temps (en s).", "s", "m/s", "sa vitesse", "la vitesse"], ["Le graphique donne la température (en °C) d'une boisson sortie du réfrigérateur en fonction du temps (en min).", "min", "°C", "sa température", "la température"]];
const courbe = () => { const ys = [ri(0, 2)]; for (let x = 1; x <= 8; x++) ys.push(Math.max(0, Math.min(8, ys[x - 1] + pk([-2, -1, 0, 1, 1, 2, 2, 3])))); if (Math.max(...ys) < 4 || new Set(ys).size < 4) return null; const f = (x) => { const i = Math.min(7, Math.floor(x)); return ys[i] + (ys[i + 1] - ys[i]) * (x - i); }; return { ys, f }; };
const fig = (C) => FIG.plot([{ f: C.f, from: 0, to: 8 }], C.ys.map((y, x) => [x, y, ""]), { numbers: true, xr: [0, 8], yr: [0, 8], maxH: 260, label: "graphique" });
const lg = (t, lv) => () => { const C = courbe(); if (!C) return null; const g = pk(GRA), ys = C.ys;
if (t === "y") { const x = ri(1, 8); return Object.assign(V(g[0] + " Quelle est " + g[4] + " au bout de " + x + " " + g[1] + " ?", ys[x], "On part de " + x + " sur l'axe des abscisses (temps), on monte jusqu'à la courbe, puis on lit sur l'axe des ordonnées : " + M(ys[x]) + " " + g[2] + ".", "lg-y", [], [TR(x, "On lit la réponse sur l'axe des ordonnées.")]), { fig: fig(C) }); }
if (t === "x") { const once = (y) => { let n = 0; for (let i = 0; i < 8; i++) { if (ys[i] === y && ys[i + 1] === y) return false; if ((ys[i] - y) * (ys[i + 1] - y) < 0) n++; } return n + ys.filter((v) => v === y).length === 1; }; const cand = []; for (let x = 1; x <= 8; x++) if (ys[x] > 0 && once(ys[x])) cand.push(x); if (!cand.length) return null; const x = pk(cand);
return Object.assign(V(g[0] + " Au bout de combien de " + g[1] + " " + g[3] + " est-elle de " + ys[x] + " " + g[2] + " ? (une seule réponse)", x, "On part de " + ys[x] + " sur l'axe des ordonnées, on va jusqu'à la courbe, puis on lit l'abscisse : " + M(x) + " " + g[1] + ".", "lg-x", [], [TR(ys[x], "On lit la réponse sur l'axe des abscisses (temps).")]), { fig: fig(C) }); }
if (t === "max") { const mx = Math.max(...ys), ix = ys.indexOf(mx); if (lv === 1) return Object.assign(V(g[0] + " Quelle est la valeur la plus grande atteinte par " + g[4] + " (en " + g[2] + ") ?", mx, "Le point le plus haut de la courbe a pour ordonnée " + M(mx) + ".", "lg-max", [], [TR(ix, "C'est l'instant ; on demande la valeur.")]), { fig: fig(C) });
if (ys.filter((y) => y === mx).length > 1) return null; return Object.assign(V(g[0] + " À quel instant (en " + g[1] + ") " + g[4] + " est-elle la plus grande ?", ix, "Le point le plus haut de la courbe a pour abscisse " + M(ix) + ".", "lg-max-t", [], [TR(mx, "C'est la valeur ; on demande l'instant.")]), { fig: fig(C) }); }
if (t === "dep") return Object.assign(V(g[0] + " Quelle est " + g[4] + " au départ (instant 0) ?", ys[0], "Au temps 0, la courbe part de l'ordonnée " + M(ys[0]) + ".", "lg-depart", [], []), { fig: fig(C) });
if (t === "duree") { const s = ri(2, 6), d = []; for (let x = 0; x < 8; x++) if (ys[x] >= s && ys[x + 1] >= s) d.push(x); let n = 0; for (let x = 0; x < 8; x++) { if (ys[x] >= s && ys[x + 1] >= s) n++; else if ((ys[x] - s) * (ys[x + 1] - s) < 0) return null; } if (!n || n === 8) return null;
return Object.assign(V(g[0] + " Pendant combien de " + g[1] + " " + g[4] + " est-elle supérieure ou égale à " + s + " " + g[2] + " ?", n, "On trace la droite horizontale d'ordonnée " + s + " : la courbe est au-dessus sur " + n + " intervalle" + (n > 1 ? "s" : "") + " d'une unité, soit " + M(n) + " " + g[1] + ".", "lg-duree", [], []), { fig: fig(C) }); }

const a = pk([0.5, 1, 1.5, 2]), b = pk([0, 0, ri(1, 2)]), curved = !b && R.rand() < 0.35, pts = [1, 2, 3, 4, 5, 6].filter(() => R.rand() < 0.8).map((x) => [x, r6(curved ? (x * x) / 4 : a * x + b), ""]).filter((p) => p[1] <= 8);
const ok = !b && !curved; if (pts.length < 3) return null;
return Object.assign(choose("On a placé les points d'un relevé de deux grandeurs. Ces deux grandeurs sont-elles proportionnelles ?", [["Oui : points alignés avec l'origine", ok, "Regarde si la droite passe par l'origine et si les points sont alignés."], ["Non", !ok, "Des points alignés sur une droite qui passe par l'origine traduisent la proportionnalité."]], ok ? "Les points sont alignés sur une droite qui passe par l'origine : situation de proportionnalité." : curved ? "Les points ne sont pas alignés : pas de proportionnalité." : "Les points sont alignés, mais la droite ne passe pas par l'origine : pas de proportionnalité.", "lg-prop"), { fig: FIG.plot([], pts, { numbers: true, xr: [0, 8], yr: [0, 8], maxH: 260, label: "graphique" }) }); };
add("lectgraph", 1, [lg("y", 1), lg("x", 1), lg("dep", 1), lg("max", 1)]);
add("lectgraph", 2, [lg("x", 2), lg("max", 2), lg("y", 2), lg("prop", 2), lg("duree", 2)]);
add("lectgraph", 3, [lg("duree", 3), lg("prop", 3), lg("max", 3), lg("x", 3), lg("y", 3)]);
T4.lectgraph = [["Lire une valeur sur l'axe des ordonnées", ["lg-y", "lg-depart"]], ["Lire une valeur sur l'axe des abscisses", ["lg-x", "lg-max-t"]], ["Interpréter (maximum, durée, proportionnalité)", ["lg-max", "lg-duree", "lg-prop"]]];
C4.lectgraph = ["Lire une valeur, retrouver un instant, valeur au départ, valeur la plus grande", "Instant, instant du maximum, valeur, proportionnalité, durée au-dessus d'un seuil", "Durée au-dessus d'un seuil, proportionnalité, instant du maximum, instant"];



const cmpRat = (lv) => () => { const mk = () => { const d = ri(2, lv === 1 ? 8 : 12), n = pk([1, -1]) * ri(1, 3 * d); return [n, d]; }; let [a, b] = mk(), [c, d] = mk(); if (lv === 1 && R.rand() < 0.5) { c = Math.round(a / b) * 1; d = 1; } if (gcd(a, b) !== 1 || gcd(c, d) !== 1 || (a < 0) !== (c < 0) && lv > 1 && R.rand() < 0.6) return null;
const x = a / b, y = c / d; if (Math.abs(x - y) < 1e-9 || b === d) return null;
return choose("Compare " + M(FrS(a, b)) + " et " + M(FrS(c, d)) + ".", [[M(FrS(a, b) + " \\lt " + FrS(c, d)), x < y, "Mets au même dénominateur (attention aux négatifs)."], [M(FrS(a, b) + " \\gt " + FrS(c, d)), x > y, "Mets au même dénominateur (attention aux négatifs)."], [M(FrS(a, b) + " = " + FrS(c, d)), false, "Les deux nombres sont différents."]], "Au dénominateur " + (b * d) / gcd(b, d) + " : " + M(FrS(a, b) + " = " + (a < 0 ? "-" : "") + Fr(Math.abs((a * d) / gcd(b, d)), (b * d) / gcd(b, d))) + " et " + M(FrS(c, d) + " = " + (c < 0 ? "-" : "") + Fr(Math.abs((c * b) / gcd(b, d)), (b * d) / gcd(b, d))) + (x < 0 && y < 0 ? " ; entre deux négatifs, le plus petit est le plus éloigné de 0." : "") + " Donc " + M(FrS(a, b) + (x < y ? " \\lt " : " \\gt ") + FrS(c, d)) + ".", "cmp-rat"); };
const rangerRat = SO(() => { const xs = sh([[-3, 4], [-7, 10], [-5, 6], [2, 3], [-1, 2], [3, 5], [-4, 5]]).slice(0, 4), vs = xs.map(([n, d]) => n / d), so = vs.slice().sort((a, b) => a - b), k = ri(1, 2);
return VF("On range dans l'ordre croissant : " + xs.map(([n, d], i) => M(i % 2 && [2, 4, 5, 10].includes(d) ? N(r6(n / d)) : FrS(n, d))).join(" ; ") + ". Quel nombre est en " + (k + 1) + "e position ? (tape-le)", so[k], "Valeurs approchées : " + xs.map(([n, d]) => N(+(n / d).toFixed(2))).join(" ; ") + " ; ordre croissant : " + M(so.map((v) => N(+v.toFixed(2))).join(" \\lt ")) + ".", "ranger-rat", [], [TR(so[3 - k], "Ordre croissant : du plus petit au plus grand (les négatifs d'abord).")]); });
reprise("relrep", { 2: [cmpRat(1)], 3: [cmpRat(2), rangerRat] }, [["Comparer, ranger des nombres rationnels", ["cmp-rat", "ranger-rat"]]]);
reprise("fracrep", { 2: [cmpRat(1)], 3: [cmpRat(2), rangerRat] }, [["Comparer, ranger des nombres rationnels (négatifs compris)", ["cmp-rat", "ranger-rat"]]]);

reprise("fracsimp", { 1: [five("fracsimp", 2), fracEgal4x], 2: [simpPrem(1)], 3: [simpPrem(3), fracEg(3)] }, [["Simplifier, reconnaître des fractions égales (nombres premiers, produits en croix)", ["simplifier-premiers", "fractions-egales", "egales-croix"]]]);

reprise("fracadd", { 2: [old("fracadd", 2, ["negatif", "trois"])], 3: [old("fracadd", 3, ["rel3"]), old("fracadd", 3, ["parmoins"]), old("fracadd", 3, ["manquant"])] }, [["Sommes de rationnels relatifs", ["negatif", "trois", "rel3", "parmoins", "manquant"]]]);
reprise("reladd"); reprise("fracconv"); reprise("dec10"); reprise("aire1"); reprise("fractout"); reprise("vol"); reprise("pow9"); reprise("tradexpr"); reprise("quadri");

{ const yr = globalThis.YOREL, fNo = (lv) => () => { for (let t = 0; t < 40; t++) { const q = NOFR5("automat", lv); if (q && !/^yohaku/.test(q.ctx || "") && okId(CUR4 || "automat", q)) return q; } return null; };
if (yr) reprise("automat", { only1: true, 1: [fNo(2), fNo(2), fNo(2), fNo(2), yr(2, 1, "×", 2, 9, "yohaku-produit-relatifs")], only2: true, 2: [fNo(3), fNo(3), fNo(3), fNo(3), yr(3, 4, "+", 1, 25, "yohaku-relatifs")], only3: true, 3: [fNo(3), fNo(3), fNo(3), fNo(3), yr(3, 5, "×", 2, 5, "yohaku-produit-relatifs")] },
[["Grilles Yohaku de relatifs (sommes et produits)", ["yohaku-relatifs", "yohaku-produit-relatifs"]]]); else reprise("automat"); }
reprise("progcalc"); reprise("structexpr", { 1: [old("structexpr", 1, ["compter"])], 2: [old("structexpr", 1, ["compter"])] }); reprise("empil"); reprise("tabform5"); reprise("hauteurs5"); reprise("statfreq"); reprise("diagr");

const ordSci = () => { const o = pk([["la taille d'une bactérie", "10^{-6}\\ \\text{m}", ["10^{-2}\\ \\text{m}", "10^{-10}\\ \\text{m}", "10^{2}\\ \\text{m}"]], ["la taille d'un atome", "10^{-10}\\ \\text{m}", ["10^{-6}\\ \\text{m}", "10^{-3}\\ \\text{m}", "10^{-20}\\ \\text{m}"]], ["la distance Terre–Lune", "4 \\times 10^{5}\\ \\text{km}", ["4 \\times 10^{3}\\ \\text{km}", "4 \\times 10^{8}\\ \\text{km}", "4 \\times 10^{2}\\ \\text{km}"]], ["la longueur d'une piscine olympique", "5 \\times 10^{1}\\ \\text{m}", ["5 \\times 10^{3}\\ \\text{m}", "5\\ \\text{m}", "5 \\times 10^{-1}\\ \\text{m}"]], ["le diamètre d'une alvéole pulmonaire", "2 \\times 10^{-4}\\ \\text{m}", ["2 \\times 10^{-1}\\ \\text{m}", "2 \\times 10^{2}\\ \\text{m}", "2 \\times 10^{-9}\\ \\text{m}"]], ["la distance Terre–Soleil", "1{,}5 \\times 10^{8}\\ \\text{km}", ["1{,}5 \\times 10^{4}\\ \\text{km}", "1{,}5 \\times 10^{12}\\ \\text{km}", "1{,}5 \\times 10^{5}\\ \\text{km}"]]]);
return choose("Quel est l'ordre de grandeur de " + o[0] + " ?", sh([[M(o[1]), true]].concat(o[2].map((x) => [M(x), false, "Pense à des objets connus pour situer cet ordre de grandeur."]))), "Ordre de grandeur : " + M(o[1]) + ".", "ordgr-sciences"); };
reprise("ordgr", { 3: [ordSci], 2: [ordSci] }, [["Ordres de grandeur en sciences (atome, bactérie, Terre–Lune…)", ["ordgr-sciences"]]]);

reprise("pct", { 2: [gen("pct", 2, "hausse-baisse", /augmente de|baisse de/)], 3: [gen("pct", 2, "hausse-baisse", /augmente de|baisse de/)] }, [["Appliquer une hausse ou une baisse en %", ["hausse-baisse"]]]);
const briques = (lv) => () => { const n1 = ri(3, 12), m = ri(12, 35) / 10, n2 = ri(2, 15), tot = r6(n1 * m); if (n1 === n2 || String(tot).split(".")[1] && String(tot).split(".")[1].length > 1) return null; const o = pk([["briques identiques pèsent", "kg", "la masse de"], ["cahiers identiques coûtent", "€", "le prix de"], ["bouteilles identiques contiennent", "L", "le contenu de"]]);
return V(n1 + " " + o[0] + " " + M(N(tot) + U(o[1])) + ". Calcule " + o[2] + " " + n2 + " " + o[0].split(" ")[0] + " (en " + o[1] + ").", r6(m * n2), "Par exemple : " + M(N(tot) + " \\div " + n1 + " = " + N(m)) + " pour un, puis " + M(N(m) + " \\times " + n2 + " = " + N(r6(m * n2))) + " (ou directement " + M(n2 + " \\times " + N(tot) + " \\div " + n1) + ").", "briques", [GR("Valeur pour un seul (en " + o[1] + ") ?", m, M(N(m)) + ".")], [TR(r6(tot + n2 - n1), "Ce n'est pas une situation additive."), TR(r6(tot * n1 / n2), "Inverse : plus d'objets, plus de " + o[1] + ".")]); };
const formProp = () => { const t = pk([0, 1, 2, 3]);
if (t === 0) { const Rr = pk([10, 20, 47, 100, 220]), I = pk([0.05, 0.1, 0.2, 0.25, 0.5]); return V("Loi d'Ohm : " + M("U = R \\times I") + ". Une résistance de " + M(Rr + "\\ \\Omega") + " est traversée par un courant de " + M(N(I) + U("A")) + ". Quelle est la tension " + M("U") + " (en V) ?", r6(Rr * I), M("U = " + Rr + " \\times " + N(I) + " = " + N(r6(Rr * I))) + " V : la tension est proportionnelle à l'intensité.", "formule-prop", [], [TR(r6(Rr / I), "U = R × I.")]); }
if (t === 1) { const d = ri(4, 30); return VR("La longueur d'un cercle est proportionnelle à son diamètre : " + M("L = \\pi \\times d") + ". Calcule la longueur d'un cercle de diamètre " + M(d + U("cm")) + ", arrondie au dixième.", Math.PI * d, 0.1, M("L = \\pi \\times " + d + " \\approx " + N(+(Math.PI * d).toFixed(1))) + " cm.", "formule-prop", [], [TR(2 * Math.PI * d, "Ici on utilise le diamètre : L = π × d.")]); }
if (t === 2) { const v = pk([4, 5, 12, 15, 18, 80, 90]), h = pk([0.5, 1.5, 2.5, 0.25, 3]); return V("À vitesse constante, la distance parcourue est proportionnelle à la durée : " + M("d = " + v + " \\times t") + " (" + M("d") + " en km, " + M("t") + " en h). Quelle distance est parcourue en " + M(N(h) + U("h")) + " ?", r6(v * h), M("d = " + v + " \\times " + N(h) + " = " + N(r6(v * h))) + " km.", "formule-prop", [], [TR(r6(v / h), "d = v × t.")]); }
const P = pk([24, 36, 40, 60, 72]), a = pk([30, 45, 60, 90, 120, 180]); return V("Sur un cercle de périmètre " + M(P + U("cm")) + ", la longueur d'un arc est proportionnelle à l'angle au centre. Quelle est la longueur de l'arc intercepté par un angle au centre de " + M(a + "°") + " (en cm) ?", r6((P * a) / 360), "360° correspondent à " + P + " cm : " + M(P + " \\times " + Fr(a, 360) + " = " + N(r6((P * a) / 360))) + " cm.", "formule-prop", [], [TR(r6((360 * a) / P), "L'arc est la fraction " + a + "/360 du périmètre.")]); };


const FK4 = [["Le prix " + M("P") + " (en €) d'un tissu est proportionnel à sa longueur", "\\ell", "m", "€", "quelle longueur de tissu", "de tissu", [3, 4, 6, 8, 9, 12], [2.5, 4.5, 7.5, 12.5], "P"],
["Le prix " + M("P") + " (en €) de pommes vendues au poids est proportionnel à leur masse", "m", "kg", "€", "quelle masse de pommes", "de pommes", [2, 3, 4], [2.5, 3.5, 1.5, 2.4], "P"],
["Le prix " + M("P") + " (en €) payé à la pompe est proportionnel au volume de carburant", "V", "L", "€", "quel volume de carburant", "de carburant", [2], [1.8, 1.9, 1.75, 1.85], "P"],
["Le volume " + M("V") + " (en L) d'eau qui coule d'un robinet est proportionnel à la durée", "t", "min", "L", "quelle durée d'écoulement", "d'écoulement", [6, 8, 12, 15], [7.5, 2.5, 4.5], "V"]];
const formAnte = (lv) => () => { const o = pk(FK4), k = lv === 1 ? pk(o[6]) : pk(o[7]), x = lv === 1 ? ri(3, 15) : ri(12, 95) / 10, y = r6(k * x), v = o[1], Y = o[8];
if (lv === 1 && (x === k || x === 1)) return null; if (lv > 1 && (x === Math.round(x) || String(y).split(".")[1] && String(y).split(".")[1].length > 2)) return null;
if (lv === 3 && R.rand() < 0.5) { const d = ri(35, 95), L = Math.round(Math.PI * d); return VR("Le périmètre " + M("L") + " d'un cercle est proportionnel à son diamètre " + M("d") + " : " + M("L = \\pi \\times d") + ". Une roue de vélo a un périmètre de " + M(N(L) + U("cm")) + ". Quel est son diamètre (en cm, arrondi à l'unité) ?", L / Math.PI, 1,
M("d = \\frac{L}{\\pi} = \\frac{" + N(L) + "}{\\pi} \\approx " + Math.round(L / Math.PI)) + " cm.", "formule-antecedent", [GR("Par quelle opération passe-t-on de L à d (1 : × π ; 2 : ÷ π) ?", 2, "On divise par " + M("\\pi") + ".")], [TR(L * Math.PI, "On cherche d : on divise L par π."), TR(L / (2 * Math.PI), "C'est le diamètre, pas le rayon : L = π × d.")]); }
return V(o[0] + " " + M(v) + " (en " + o[2] + ") : " + M(Y + " = " + N(k) + " \\times " + v) + ". Pour " + M(Y + " = " + N(y)) + " " + o[3] + ", " + o[4] + " a-t-on (en " + o[2] + ") ?", x,
M(N(y) + " = " + N(k) + " \\times " + v) + ", donc " + M(v + " = " + N(y) + " \\div " + N(k) + " = " + N(x)) + " " + o[2] + ".", "formule-antecedent", [GR("Quelle opération fait-on (1 : " + N(y) + " × " + N(k) + " ; 2 : " + N(y) + " ÷ " + N(k) + ") ?", 2, "On cherche le facteur inconnu : on divise.")], [TR(r6(y * k), "On connaît " + Y + " : on divise par le coefficient.")]); };
const formCoef = (lv) => () => { const o = pk(FK4), k = lv === 1 ? pk(o[6]) : pk(o[7]), x = lv === 1 ? ri(3, 9) : lv === 2 ? ri(2, 6) : ri(12, 48) / 10, y = r6(k * x), v = o[1], Y = o[8];
if (x === k || (lv === 3 && x === Math.round(x)) || String(y).split(".")[1] && String(y).split(".")[1].length > 2) return null;
return V(o[0] + " " + M(v) + " (en " + o[2] + ") ; on note " + M(Y + " = k \\times " + v) + ". Pour " + M(N(x) + U(o[2])) + " " + o[5] + ", on a " + M(Y + " = " + N(y)) + " " + o[3] + ". Quelle est la valeur du coefficient " + M("k") + " ?", k,
M("k = \\frac{" + Y + "}{" + v + "} = \\frac{" + N(y) + "}{" + N(x) + "} = " + N(k)) + " : c'est la valeur de " + M(Y) + " pour 1 " + o[2] + ".", "formule-coef", [GR("Valeur de " + Y + " pour 1 " + o[2] + " ?", k, M(N(y) + " \\div " + N(x) + " = " + N(k)) + ".")], [TR(r6(x / y), "k = " + Y + " ÷ " + v.replace("\\", "") + ", pas l'inverse."), TR(r6(y - x), "La relation est multiplicative.")]); };
reprise("prop", { 1: [briques(1), formAnte(1), formCoef(1)], 2: [briques(2), formProp, formAnte(2), formCoef(2)], 3: [formProp, briques(2), formAnte(3), formCoef(3)] }, [["Quatrième proportionnelle (procédure au choix)", ["briques"]], ["Formules de proportionnalité (loi d'Ohm, cercle, vitesse, arc)", ["formule-prop", "formule-antecedent", "formule-coef"]]]);

const aireRest = () => { const L = ri(12, 30), l = ri(8, L - 2), k = pk([4, 2]);
return QE("On enlève " + (k === 4 ? "quatre carrés de côté " + M("x") + " (en cm) aux quatre coins" : "deux carrés de côté " + M("x") + " (en cm) à deux coins") + " d'un rectangle de " + M(L + U("cm")) + " sur " + M(l + U("cm")) + ". Exprime l'aire de la figure restante en fonction de " + M("x") + ".", L * l + "-" + k + "x^2", "Aire du rectangle " + M(L + " \\times " + l + " = " + L * l) + " ; on retire " + k + " carrés d'aire " + M("x^2") + " : " + M(L * l + " - " + k + "x^2") + ".", "aire-restante", "reduced"); };
reprise("litelab", { 2: [aireRest], 3: [aireRest] }, [["Formule de la dépendance de deux grandeurs (aire restante)", ["aire-restante"]]]);

const perEg = () => { const a = ri(2, 9), t = pk([0, 1, 2]);
if (t === 0) return V("Un triangle équilatéral a pour côté " + M("x + " + a) + " (en cm) et un carré a pour côté " + M("x") + ". Pour quelle valeur de " + M("x") + " ont-ils le même périmètre ?", 3 * a, "Mise en équation : " + M("3(x + " + a + ") = 4x") + ", " + M("3x + " + 3 * a + " = 4x") + ", " + M("x = " + 3 * a) + " cm.", "perimetres-egaux", [GR("Périmètre du triangle pour x = 1 ?", 3 * (1 + a), M(3 * (1 + a)) + ".")], [TR(a, "Écris l'égalité des périmètres : 3(x + " + a + ") = 4x.")]);
if (t === 1) return V("Un carré a pour côté " + M("x + " + a) + " (en cm) et un hexagone régulier a pour côté " + M("x") + ". Pour quelle valeur de " + M("x") + " ont-ils le même périmètre ?", 2 * a, "Mise en équation : " + M("4(x + " + a + ") = 6x") + ", " + M("4x + " + 4 * a + " = 6x") + ", " + M("2x = " + 4 * a) + ", " + M("x = " + 2 * a) + " cm.", "perimetres-egaux", [], [TR(a, "Écris l'égalité des périmètres : 4(x + " + a + ") = 6x.")]);
const b = a + ri(1, 6); return V("Un rectangle a pour longueur " + M("x + " + b) + " et pour largeur " + M("x") + " (en cm). Un triangle équilatéral a pour côté " + M("x + " + a) + ". Pour quelle valeur de " + M("x") + " ont-ils le même périmètre ?", 3 * a - 2 * b > 0 ? 3 * a - 2 * b : null, "Mise en équation : " + M("2(x + " + b + ") + 2x = 3(x + " + a + ")") + ", " + M("4x + " + 2 * b + " = 3x + " + 3 * a) + ", " + M("x = " + (3 * a - 2 * b)) + " cm.", "perimetres-egaux", [], []); };
const perEg2 = () => { const q = perEg(); return q && q.spec && isFinite(q.spec.value) && q.spec.value > 0 ? q : null; };
reprise("probeq", { 2: [perEg2], 3: [perEg2] }, [["Mettre un problème de géométrie en équation", ["perimetres-egaux"]]]);

reprise("valnum", { 1: [old("valnum", 1, ["lin"])], 2: [old("valnum", 1, ["poly"]), old("valnum", 2, ["deux"])], 3: [old("valnum", 3, ["cube"]), old("valnum", 3, ["carre"]), old("valnum", 3, ["frac"])] }, [["Valeur d'une expression pour un nombre négatif ou une fraction", ["lin", "poly", "deux", "cube", "carre", "frac"]]]);
reprise("reduire", { 1: [old("reduire", 1, ["ab", "trois"])], 2: [old("reduire", 2, ["x2", "xy", "desordre"])], 3: [old("reduire", 3, ["erreur"]), old("reduire", 3, ["a2b"]), old("reduire", 3, ["fractions"])] }, [["Réduire avec x², xy, plusieurs lettres ; erreurs", ["ab", "trois", "x2", "xy", "desordre", "a2b", "fractions", "erreur"]]]);
const test4 = (lv) => () => { const x = pk([-1, 1]) * ri(1, 6), a = ri(2, 7), c = ri(-5, 6), b = ri(-9, 9), ok = R.rand() < 0.5; if (a === c || !c) return null; let d = a * x + b - c * x; if (!ok) d += pk([1, -1, 2]);
const L = a + "x" + (b ? (b > 0 ? " + " : " - ") + Math.abs(b) : ""), Rr = (c === 1 ? "" : c === -1 ? "-" : c) + "x" + (d ? (d > 0 ? " + " : " - ") + Math.abs(d) : ""), gv = a * x + b, dv = c * x + d;
return choose("Le nombre " + M(x) + " est-il solution de l'équation " + M(L + " = " + Rr) + " ?", [["Oui", gv === dv, "Remplace x par " + x + " dans chaque membre."], ["Non", gv !== dv, "Remplace x par " + x + " dans chaque membre."]], "Pour " + M("x = " + x) + " : membre de gauche " + M(a + " \\times " + NP(x) + (b ? (b > 0 ? " + " : " - ") + Math.abs(b) : "") + " = " + gv) + " ; membre de droite " + M(c + " \\times " + NP(x) + (d ? (d > 0 ? " + " : " - ") + Math.abs(d) : "") + " = " + dv) + " : " + (gv === dv ? "égaux, " + x + " est solution." : "différents, " + x + " n'est pas solution."), "test-4e"); };
reprise("eqverif", { 2: [test4(2), gen("eqverif", 2, "parmi-rel", /solution de l'équation/)], 3: [test4(3), gen("eqverif", 2, "parmi-rel", /solution de l'équation/)] }, [["Tester si un nombre (relatif) est solution", ["test-4e", "parmi-rel"]]]);
const devRed4 = (lv) => () => { const t = pk(lv === 2 ? [0, 1] : [1, 2, 3]), a = ri(2, 6), b = ri(2, 9), c = ri(2, 9), d = ri(2, 20);
if (t === 0) return QE("Développe : " + M(a + "x(" + b + " + " + c + "x)") + ".", a * c + "x^2+" + a * b + "x", M(a + "x \\times " + b + " + " + a + "x \\times " + c + "x = " + a * b + "x + " + a * c + "x^2") + ".", "dev-red4", "expanded");
if (t === 1) return QE("Développe et réduis : " + M(d + "x + " + a + "x(" + b + " - x)") + ".", "-" + a + "x^2+" + (d + a * b) + "x", M(d + "x + " + a * b + "x - " + a + "x^2 = -" + a + "x^2 + " + (d + a * b) + "x") + ".", "dev-red4", "reduced");
if (t === 2) { const k = pk([4, 6, 8]), m = pk([1.5, 0.5, 2.5]); return QE("Développe et réduis : " + M(k + "(" + b + " - " + N(m) + "x) - " + c + "x") + ".", r6(k * b) + "-" + r6(k * m + c) + "x", M(k * b + " - " + N(r6(k * m)) + "x - " + c + "x = " + k * b + " - " + N(r6(k * m + c)) + "x") + ".", "dev-red4", "reduced"); }
return QE("Développe et réduis : " + M("-" + a + "(" + b + "x - " + c + ") + " + d + "(x + 1)") + ".", (d - a * b) + "x+" + (a * c + d), M("-" + a * b + "x + " + a * c + " + " + d + "x + " + d + " = " + (d - a * b) + "x + " + (a * c + d)) + " (le « − » devant " + a + " change le signe des deux termes).", "dev-red4", "reduced"); };
reprise("distrib", { 1: [old("distrib", 1, ["negatif"]), old("distrib", 1, ["v27-dist-moins"])], only2: true, 2: [old("distrib", 1, ["negatif"]), old("distrib", 1, ["lettre"]), old("distrib", 2, ["erreur"]), devRed4(2), five("distrib", 3)], only3: true, 3: [devRed4(3), old("distrib", 1, ["lettre"]), old("distrib", 2, ["erreur"]), five("distrib", 3, ["dist-num*", "factor-num"]), devRed4(2)] }, [["Développer avec un facteur négatif ou littéral ; −(a + b)", ["negatif", "lettre", "v27-dist-moins", "erreur", "dev-red4"]]]);
T4.distrib = [["Développer k(a + b) (k positif, négatif ou littéral) ; −(a + b)", ["simple5", "dist-dec", "v27-dist-aire", "aire-dist", "negatif", "lettre", "v27-dist-moins"]], ["Calcul mental par distributivité", ["dist-num*", "factor-num"]], ["Développer et réduire ; erreurs de signe", ["dev-reduire", "deux-dev", "dev-red4", "erreur"]]];
const factN = (lv) => () => { const k = lv === 2 ? ri(2, 9) : ri(2, 9), a = ri(1, 9), b = ri(1, 9), t = pk(lv === 2 ? [0] : [0, 1]); if (gcd(a, b) !== 1) return null;
if (t === 0) return QE("Factorise : " + M(k * a + "x - " + k * b) + ".", k + "(" + a + "x-" + b + ")", M(k * a + "x - " + k * b + " = " + k + " \\times " + a + "x - " + k + " \\times " + b + " = " + k + "(" + a + "x - " + b + ")") + ".", "factor-neg", "product");
return QE("Factorise : " + M(k * a + "x^2 + " + k * b + "x") + ".", k + "x(" + a + "x+" + b + ")", "Facteur commun " + M(k + "x") + " : " + M(k * a + "x^2 + " + k * b + "x = " + k + "x(" + a + "x + " + b + ")") + ".", "factor-neg", "product"); };
reprise("factor", { 1: [old("factor", 1, ["nombre"]), old("factor", 1, ["lettre"])], 2: [old("factor", 1, ["lettre"]), old("factor", 2, ["lettre2"]), old("factor", 2, ["erreur-mise"]), factN(2)], 3: [old("factor", 2, ["lettre2"]), old("factor", 2, ["erreur-mise"]), factN(3)] }, [["Factoriser par un facteur littéral (x, 3x)", ["nombre", "lettre", "lettre2", "erreur-mise", "factor-neg"]]]);
const eqZero = (lv) => () => { const t = pk(lv === 2 ? [0] : [0, 1]);
if (t === 0) { const a = ri(2, 9), b = pk([1, -1]) * ri(1, 15); if (b % a === 0 && lv === 3) return null; return VF("Résous : " + M(a + "x " + (b > 0 ? "+ " : "- ") + Math.abs(b) + " = 0") + " (valeur exacte).", -b / a, M(a + "x = " + -b) + ", donc " + M("x = " + FrS(-b, a)) + ".", "eq4-zero", [], [TR(b / a, "Attention au signe : on soustrait " + b + " des deux côtés."), TR(-b - a, "On divise par " + a + ".")]); }
const x = pk([-1, 1]) * ri(1, 6), a = ri(2, 7), c = -ri(1, 5), b = ri(-9, 9), d = (a - c) * x + b; if (!b) return null;
return V("Résous : " + M(a + "x " + (b > 0 ? "+ " : "- ") + Math.abs(b) + " = " + (c === -1 ? "-" : c) + "x " + (d >= 0 ? "+ " : "- ") + Math.abs(d)) + ".", x, "On ajoute " + M(-c + "x") + " des deux côtés : " + M((a - c) + "x " + (b > 0 ? "+ " : "- ") + Math.abs(b) + " = " + d) + " ; " + M((a - c) + "x = " + (d - b)) + " ; " + M("x = " + x) + ".", "eq4-zero", [], [TR(r6((d - b) / (a + c)), "On ajoute " + -c + "x des deux côtés (et non on soustrait).")]); };
reprise("eq1", { only1: true, 1: [old("eq1", 1, ["simple"]), old("eq1", 1, ["negatif"]), old("eq1", 1, ["deuxcotes"]), five("eq1", 3), eqZero(2)], only2: true, 2: [old("eq1", 1, ["deuxcotes"]), old("eq1", 1, ["fraction"]), old("eq1", 2, ["decimaux"]), old("eq1", 2, ["erreur"]), old("eq1", 2, ["parentheses"]), eqZero(3)], only3: true, 3: [old("eq1", 2, ["parentheses"]), old("eq1", 2, ["erreur"]), old("eq1", 2, ["decimaux"]), old("eq1", 1, ["fraction"]), eqZero(3)] }, [["Équations ax + b = c, ax + b = 0 (relatifs)", ["simple", "negatif", "eq4-zero"]], ["Inconnue des deux côtés : ax + b = cx + d", ["deuxcotes", "fraction", "decimaux"]], ["Parenthèses, erreurs", ["parentheses", "erreur"]]]);

const issues = (lv) => SO(() => { if (lv === 1) { const nb = ri(5, 12), col = ri(2, 4), t = pk([0, 1]);
return V("Une urne contient " + nb + " boules numérotées de 1 à " + nb + ", de " + col + " couleurs différentes. On tire une boule au hasard. " + (t ? "Si on s'intéresse au numéro de la boule, combien y a-t-il d'issues possibles ?" : "Si on s'intéresse à la couleur de la boule, combien y a-t-il d'issues possibles ?"), t ? nb : col, "Les issues sont les résultats possibles de l'expérience : " + (t ? "les " + nb + " numéros." : "les " + col + " couleurs."), "issues", [], [TR(t ? col : nb, "Regarde ce qu'on observe : " + (t ? "le numéro." : "la couleur."))]); }
const n = pk([8, 10, 12, 20]), k = pk([2, 3, 4, 5]), v = Math.floor(n / k);
return V("On fait tourner une roue partagée en " + n + " secteurs identiques numérotés de 1 à " + n + ". Combien d'issues réalisent l'événement « obtenir un multiple de " + k + " » ?", v, "Multiples de " + k + " jusqu'à " + n + " : " + Array.from({ length: v }, (_, i) => k * (i + 1)).join(", ") + " : " + v + " issues.", "issues", [], [TR(v + 1, "0 n'est pas un numéro de la roue.")]); });
const osselet = (lv) => () => { const ps = pk([[0.1, 0.1, 0.4, 0.4], [0.12, 0.13, 0.37, 0.38], [0.1, 0.15, 0.35, 0.4], [0.08, 0.12, 0.4, 0.4]]), k = ri(0, 3), F = ["le creux", "la bosse", "le plat", "le trou"], rest = ps.filter((_, i) => i !== k);
if (lv === 3) { const [i, j] = sh([0, 1, 2, 3]).slice(0, 2); return V("Un osselet a 4 faces : " + F.map((f, m) => f + " (probabilité " + D(ps[m]) + ")").join(", ") + ". On le lance. Quelle est la probabilité de ne tomber ni sur " + F[i] + " ni sur " + F[j] + " ? (nombre décimal)", r6(1 - ps[i] - ps[j]), "Événement contraire de « " + F[i] + " ou " + F[j] + " » : " + M("1 - (" + N(ps[i]) + " + " + N(ps[j]) + ") = " + N(r6(1 - ps[i] - ps[j]))) + ".", "osselet", [], [TR(r6(ps[i] + ps[j]), "C'est la probabilité de l'événement contraire.")]); }
return V("Un osselet a 4 faces, qui ne sont pas équiprobables. On admet que " + rest.map((p, m) => "la probabilité de tomber sur " + F.filter((_, i) => i !== k)[m] + " est " + D(p)).join(", ") + ". Quelle est la probabilité de tomber sur " + F[k] + " ? (nombre décimal)", ps[k], "La somme des probabilités des 4 issues vaut 1 : " + M("1 - (" + rest.map(N).join(" + ") + ") = " + N(ps[k])) + ".", "osselet", [GR("Somme des trois probabilités connues ?", r6(1 - ps[k]), M(N(r6(1 - ps[k]))) + ".")], [TR(0.25, "Les faces ne sont pas équiprobables : utilise la somme égale à 1.")]); };
const cible = (lv) => () => { const c = pk([10, 20, 40]), a = c * pk([0.5, 0.25, 0.4, 0.3, 0.6]), t = lv === 3;
const p = t ? 1 - (a * a) / (c * c) : (a * a) / (c * c); if (Math.round(p * 1000) / 10 % 1) return null;
return V("Une cible est un carré de " + M(c + U("cm")) + " de côté, au centre duquel est peint un carré de " + M(N(a) + U("cm")) + " de côté. Une fléchette atteint la cible au hasard (chaque point a la même chance). Quelle est la probabilité, en %, qu'elle atteigne " + (t ? "la zone extérieure au petit carré" : "le petit carré") + " ? (donne seulement le nombre)", r6(p * 100), "La probabilité est proportionnelle à l'aire : " + M(Fr(N(a * a), c * c) + " = " + N(r6((a * a) / (c * c)))) + (t ? ", et la zone extérieure : " + M("1 - " + N(r6((a * a) / (c * c))) + " = " + N(r6(p))) : "") + ", soit " + M(N(r6(p * 100)) + "\\,\\%") + ".", "cible", [GR("Aire du petit carré (cm²) ?", r6(a * a), M(N(r6(a * a))) + ".")], [TR(r6((a / c) * 100), "La probabilité dépend des aires, pas des côtés.")]); };
const contraire4 = () => { const g = pk([0.35, 0.4, 0.25, 0.45, 0.3]), n = pk([0.2, 0.15, 0.1, 0.25]);
return V("À un jeu, la probabilité de gagner est " + D(g) + " et celle de faire match nul est " + D(n) + ". Quelle est la probabilité de perdre ? (nombre décimal)", r6(1 - g - n), "Les trois issues gagner, nul, perdre ont des probabilités de somme 1 : " + M("1 - " + N(g) + " - " + N(n) + " = " + N(r6(1 - g - n))) + ".", "contraire4", [], [TR(r6(1 - g), "N'oublie pas le match nul.")]); };
reprise("proba", { 1: [issues(1), contraire4], 2: [issues(2), osselet(2), cible(2), old("proba", 2, ["erreur"])], 3: [osselet(3), cible(3), contraire4, old("proba", 2, ["erreur"])] }, [["Issues, événements ; probabilités non équiprobables (osselet, cible)", ["issues", "osselet", "cible"]], ["Somme des probabilités égale à 1, événement contraire", ["contraire4", "erreur"]]]);

const pt = (x, y) => "(" + x + " \\,;\\, " + y + ")";
const transImg = (lv) => () => { const A = [ri(-5, 5), ri(-5, 5)], B = lv === 1 ? [A[0] + pk([1, -1]) * ri(2, 6), A[1]] : [ri(-6, 6), ri(-6, 6)], C = [ri(-5, 5), ri(-5, 5)], u = [B[0] - A[0], B[1] - A[1]]; if (!u[0] && !u[1]) return null; const Dd = [C[0] + u[0], C[1] + u[1]];
if (lv === 3) return QP("La translation qui transforme " + M("A" + pt(A[0], A[1])) + " en " + M("B" + pt(B[0], B[1])) + " transforme le point " + M("C") + " en " + M("D" + pt(Dd[0], Dd[1])) + ". Quelles sont les coordonnées de " + M("C") + " ? Réponds « x ; y ».", C, "Pour aller de A à B : " + (u[0] >= 0 ? "+" : "") + u[0] + " en abscisse, " + (u[1] >= 0 ? "+" : "") + u[1] + " en ordonnée. On fait le trajet inverse depuis D : " + M("C" + pt(C[0], C[1])) + ".", { ctx: "transl-ab", traps: [] });
return QP("La translation qui transforme " + M("A" + pt(A[0], A[1])) + " en " + M("B" + pt(B[0], B[1])) + " transforme " + M("C" + pt(C[0], C[1])) + " en " + M("D") + ". Quelles sont les coordonnées de " + M("D") + " ? Réponds « x ; y ».", Dd, "De A à B : " + (u[0] >= 0 ? "+" : "") + u[0] + " en abscisse, " + (u[1] >= 0 ? "+" : "") + u[1] + " en ordonnée ; on applique le même déplacement à C : " + M("D" + pt(Dd[0], Dd[1])) + ".", { ctx: "transl-ab", traps: [] }); };
const transCons = (lv) => SO(() => { const t = pk(lv === 2 ? [0, 1, 2] : [1, 2, 3]), a = ri(3, 12), b = ri(25, 140);
if (t === 0) return V("Par une translation, le segment " + M("[EF]") + " de longueur " + M(a + U("cm")) + " a pour image le segment " + M("[E'F']") + ". Quelle est la longueur de " + M("[E'F']") + " (en cm) ?", a, "Une translation conserve les longueurs : " + M("E'F' = EF = " + a) + " cm.", "transl-conserve", [], [TR(2 * a, "Une translation ne change pas les longueurs.")]);
if (t === 1) return V("Par une translation, le triangle " + M("ABC") + " a pour image " + M("A'B'C'") + ". On sait que " + M("\\widehat{ABC} = " + b + "°") + ". Combien mesure " + M("\\widehat{A'B'C'}") + " (en degrés) ?", b, "Une translation conserve les angles : " + M(b + "°") + ".", "transl-conserve", [], [TR(180 - b, "Une translation conserve les angles.")]);
if (t === 2) return V("Un trapèze a une aire de " + M(a * 4 + U("cm²")) + ". Quelle est l'aire de son image par une translation (en cm²) ?", a * 4, "Une translation conserve les aires (c'est un glissement).", "transl-conserve", [], []);
return choose("Par une translation, la droite " + M("(d)") + " a pour image la droite " + M("(d')") + ". Que peut-on dire de " + M("(d)") + " et " + M("(d')") + " ?", [["elles sont parallèles (ou confondues)", true], ["elles sont perpendiculaires", false, "Une translation conserve les directions."], ["elles sont sécantes", false, "Une translation fait glisser la droite sans la tourner."]], "Une translation conserve le parallélisme : l'image d'une droite est une droite parallèle.", "transl-conserve"); });
const transPara = (lv) => SO(() => { const a = ri(3, 12), b = ri(3, 12), t = lv === 3;
return V("La translation qui transforme " + M("A") + " en " + M("B") + " transforme " + M("C") + " en " + M("D") + " (" + M("A, B, C") + " non alignés). On sait que " + M("AB = " + a) + " cm et " + M("AC = " + b) + " cm." + (t ? " Quelle est la longueur " + M("BD") + " (en cm) ?" : " Quel est le périmètre du quadrilatère " + M("ABDC") + " (en cm) ?"), t ? b : 2 * (a + b), M("ABDC") + " est un parallélogramme (" + M("[AD]") + " et " + M("[BC]") + " ont le même milieu) : " + M("CD = AB = " + a) + " et " + M("BD = AC = " + b) + (t ? "." : " ; périmètre " + M("2 \\times (" + a + " + " + b + ") = " + 2 * (a + b)) + " cm."), "transl-para", [GR("Longueur CD (cm) ?", a, M(a) + ".")], [TR(a + b, t ? "BD et AC sont des côtés opposés du parallélogramme." : "Le périmètre compte les quatre côtés.")]); });
reprise("symetries", { 1: [gen("symetries", 2, "translation", /translation/), transImg(1)], 2: [transImg(2), gen("symetries", 2, "translation", /translation/), transCons(2), transPara(2)], 3: [transImg(3), transPara(3), transCons(3), transImg(2)] }, [["Translation : image d'un point", ["translation", "transl-ab"]], ["Propriétés conservées par une translation", ["transl-conserve"]], ["Translation et parallélogramme", ["transl-para"]]]);

const pave3d = (lv) => SO(() => { const a = ri(2, 8), b = ri(2, 8), c = ri(2, 8), t = pk(lv === 1 ? [0, 1] : lv === 2 ? [1, 2] : [2, 3]);
const pre = "Un pavé droit " + M("OABCDEFG") + " a pour sommet l'origine " + M("O" + "(0 \\,;\\, 0 \\,;\\, 0)") + " ; ses arêtes issues de O sont sur les axes : " + M("OA = " + a) + " sur l'axe des abscisses, " + M("OC = " + b) + " sur l'axe des ordonnées, " + M("OD = " + c) + " sur l'axe des altitudes (F est le sommet opposé à O). ";
if (t === 0) { const w = pk([["abscisse", a], ["ordonnée", b], ["altitude", c]]); return V(pre + "Quelle est l'" + w[0] + " du point " + M("F") + " ?", w[1], M("F(" + a + " \\,;\\, " + b + " \\,;\\, " + c + ")") + " : son " + w[0] + " est " + w[1] + ".", "pave3d", [], []); }
if (t === 1) return V(pre + "Quelle est l'altitude du point " + M("E") + ", sommet au-dessus de " + M("A") + " ?", c, M("E") + " est au-dessus de " + M("A(" + a + " \\,;\\, 0 \\,;\\, 0)") + ", à la hauteur du pavé : " + M("E(" + a + " \\,;\\, 0 \\,;\\, " + c + ")") + ".", "pave3d", [], [TR(a, "L'altitude est la troisième coordonnée.")]);
if (t === 2) { const w = pk([["abscisse", r6(a / 2)], ["ordonnée", r6(b / 2)]]); return V(pre + "Le point " + M("M") + " est le centre de la face du dessus. Quelle est son " + w[0] + " ?", w[1], M("M(" + N(r6(a / 2)) + " \\,;\\, " + N(r6(b / 2)) + " \\,;\\, " + c + ")") + " : milieu de la face supérieure.", "pave3d-centre", [], [TR(w[0] === "abscisse" ? a : b, "Le centre est au milieu de la face.")]); }
const P = [ri(0, a + 2), ri(0, b + 2), ri(0, c + 2)], ok = P[0] <= a && P[1] <= b && P[2] <= c;
return choose(pre + "Le point " + M("P(" + P.join(" \\,;\\, ") + ")") + " est-il à l'intérieur du pavé (ou sur sa surface) ?", [["Oui", ok, "Compare chaque coordonnée aux dimensions."], ["Non", !ok, "Compare chaque coordonnée aux dimensions."]], "Il faut " + M("x \\le " + a) + ", " + M("y \\le " + b) + " et " + M("z \\le " + c) + " : " + (ok ? "c'est le cas." : "ce n'est pas le cas."), "pave3d-dedans"); });
reprise("repere", { 1: [pave3d(1)], 2: [pave3d(2), pave3d(1)], 3: [pave3d(3), pave3d(2)] }, [["Se repérer dans un pavé droit (abscisse, ordonnée, altitude)", ["pave3d*"]]]);





add("ratio", 1, [old("ratio", 1, ["recette"]), old("ratio", 1, ["partage"]), old("ratio", 1, ["simplifier"]), old("ratio", 2, ["partconnue"])]);
add("ratio", 2, [old("ratio", 2, ["partconnue"]), old("ratio", 2, ["ages"]), old("ratio", 2, ["trois"]), old("ratio", 1, ["simplifier"]), old("ratio", 1, ["recette"])]);
add("ratio", 3, [old("ratio", 3, ["ecart"]), old("ratio", 3, ["melange"]), old("ratio", 3, ["fraction"]), old("ratio", 2, ["trois"])]);
T4.ratio = [["Écrire, simplifier un ratio ; recette", ["simplifier", "recette", "melange"]], ["Partager selon un ratio (deux ou trois parts)", ["partage", "trois", "ages"]], ["Une part, un écart ou une fraction connus", ["partconnue", "ecart", "fraction"]]];
C4.ratio = ["Recette, partager selon 2 : 5, simplifier 12 : 42, une part connue", "Une part connue, gain partagé, trois parts, ratio simplifié", "Écart entre deux parts, mélange de peinture, fraction d'un total, trois parts"];







if (typeof REF_FR !== "undefined") {
const F = {
"4e.NC.07": { sci: ["comparer"] },
"4e.NC.10": { sci: ["cheveu", "virus", "bacterie", "dist", "coeur"] },
"4e.NC.13": { fracmul: ["inverse", "produit", "entierx", "parentier", "division", "erreur", "signes", "priofrac", "parendiv", "etagee"] },
"4e.NC.14": { fracmul: ["cantine", "velo", "sentier", "bouteilles", "recette", "ruban", "heritage"] },
"4e.NC.16": { pyth: ["hyp", "cath", "hyp-arrondi", "cath-arrondi"], pythfig: ["diag-carre", "haut-equi", "diag-cube", "isocele", "losange"], carres: ["perim-carre", "aire", "potager"], racenc: ["racine-aire"], agrand: ["aire-racine"] },
"4e.NC.18": { premiers: ["compter-premiers", "est-premier", "premier-voisin"] },
"4e.NC.19": { premiers: ["petit-facteur", "exposant", "grand-facteur", "recompose", "nb-facteurs"] },
"4e.NC.20": { premiers: ["fractions-egales", "simplifier-premiers"], fracsimp: ["simplifier-premiers", "fractions-egales", "egales-croix", "simplifier3", "chaine", "compter"] },
"4e.NC.21": { premiers: ["bouquets", "pb-sachets", "pb-rectangle"] },
"4e.NC.24": { progcalc: ["prouver-egal", "prouver-constant", "expression"] },
"4e.NC.25": { progcalc: ["equation", "remonter", "retrouver-etape"] },
"4e.DP.03": { proba: ["issues-compte", "issues", "echelle-proba2", "complement"] },
"4e.DP.05": { proba: ["ampoules", "mot", "de-mult3", "de-premier", "de-sup4", "cible", "osselet", "erreur"] },
"4e.DP.06": { proba: ["echelle-proba2", "osselet", "contraire4"] },
"4e.DP.07": { proba: ["chance-comparer", "cible", "complement", "tombola"] },
"4e.PF.01": { prop: ["graphique-prop", "nuage-coef", "nuage-intrus"] },
"4e.PF.02": { prop: ["briques", "pdt", "pommes35", "recette", "inverse"] },
"4e.PF.03": { prop: ["formule-prop", "formule-antecedent", "formule-coef"] },
"4e.PF.04": { prop: [], agrand: ["coef-photo", "coef-copie", "coef-rect", "longueur-k", "longueur-frac", "proportion", "perimetre-k"], thales4e: ["MN", "AN", "MB", "NC", "charpente", "chevalet", "echelle-double", "perimetre"] },
"4e.PF.06": { lectgraph: ["lg-prop", "lg-depart", "lg-duree"] },
"4e.PF.07": { lectgraph: ["lg-y", "lg-depart", "lg-x", "lg-max-t", "lg-max", "lg-duree", "lg-prop"] },
"4e.EG.01": { agrand: ["coef-photo", "coef-copie", "coef-rect", "aire-racine", "longueur-k", "longueur-frac", "proportion", "perimetre-k", "aire-agr", "aire-coef", "volume-agr"] },
"4e.EG.03": { symetries: ["transl-conserve", "transl-para", "translation"] },
"4e.EG.08": { symetries: ["translation", "transl-ab", "transl-para"] },
"4e.EG.04": { repere: ["pave3d", "demi-unite", "pave3d-centre", "milieu-lu"] },
"4e.EG.05": { repere: ["pave3d", "pave3d-centre", "pave3d-dedans"] },
"4e.EG.07": { thales4e: [], cos4e: [], pyth: [], pythrec: ["cadre", "menuisier", "etagere"] },
"4e.EG.10": { symetries: ["transl-conserve", "demi-tour-perimetre", "demi-tour-angle"], thales4e: ["MN", "AN", "MB", "NC", "charpente", "chevalet", "echelle-double", "egalites", "rapport", "equation", "reciproque", "erreur", "perimetre"], cos4e: ["rapport", "adjacent", "angle", "cos-60", "hypotenuse", "quel-rapport", "angle-pb", "echelle", "rampe", "tapis", "toboggan", "deux-etapes", "erreur", "isocele"], pyth: ["hyp", "cath", "parc", "terrain", "toboggan", "rampe", "hyp-arrondi", "echelle", "cerfvolant", "mat", "cath-arrondi", "erreur", "perimetre", "carrecercle"], pythfig: ["ecran", "rect", "portail", "diag-carre", "isocele", "haut-equi", "losange", "pave", "diag-cube", "conehaut", "pyrhaut", "conegen", "louvre"], pythrec: ["somme", "ecart", "decimaux", "racines", "compter", "lequel-rectangle", "trouverx", "repere"] },
"4e.EG.11": { thales4e: ["reciproque", "erreur", "egalites"], pythrec: ["lequel-rectangle", "compter", "etagere"], pyth: ["erreur"], cos4e: ["erreur", "quel-rapport"] },
};
const Q = { "4e.NC.07": ["sci"], "4e.NC.10": ["sci"], "4e.NC.14": ["fracmul"], "4e.NC.24": ["progcalc"], "4e.EG.10": ["thales4e", "cos4e", "pyth", "pythfig", "pythrec"], "4e.EG.11": ["thales4e", "pythrec", "pyth", "cos4e"] };
REF_FR.f = REF_FR.f || {}; for (const c in F) REF_FR.f[c] = Object.assign({}, REF_FR.f[c] || {}, F[c]);
REF_FR.q = REF_FR.q || {}; for (const c in Q) REF_FR.q[c] = [...new Set([...(REF_FR.q[c] || []), ...Q[c]])];
}


globalThis.FR_HIDE = Object.assign(globalThis.FR_HIDE || {}, { 8: ["cercthales", "milieux"] });


for (const id of ["aire3", "prio", "aire2", "divcrit", "uvol", "parenth", "decprob", "decdiv", "angtri", "proba6", "decmul", "deccomp", "perim", "decarr", "mediatrice", "cercle6", "volpave", "utemps", "ulong", "multdiv", "uaire", "proptab", "filtre6", "disque", "bissec6", "angtype", "motifs", "decread", "decadd"])  if (GEN[id] && !L4[id]) reprise(id);
globalThis.NOFR4 = (id, lv) => (L4[id] && L4[id][lv] ? L4[id][lv]() : null);
globalThis.TECH4 = T4; globalThis.COMPS4 = C4;
globalThis.PRETFR4 = (globalThis.PRETFR4 || []).concat(Object.keys(L4).filter((id) => GEN[id]));
if (typeof UPFR !== "undefined" && UPFR[8]) for (const id of Object.keys(L4)) delete UPFR[8][id];
for (const id of Object.keys(L4)) { if (!GEN[id]) continue; for (const lv of [1, 2, 3]) { if (!L4[id][lv]) continue; const f = () => NOFR4(id, lv); f.fr = [8]; f.co = [];  f.only = true; VARX[id] = VARX[id] || {}; VARX[id][lv] = (VARX[id][lv] || []).concat([f]); } }
const getter = (O, id, v4) => { if (!O) return; const d0 = Object.getOwnPropertyDescriptor(O, id), prev = () => (d0 ? (d0.get ? d0.get.call(O) : d0.value) : undefined);
Object.defineProperty(O, id, { configurable: true, enumerable: true, get: () => (prof4() ? v4 : prev()), set: (v) => Object.defineProperty(O, id, { value: v, writable: true, configurable: true, enumerable: true }) }); };
for (const id of Object.keys(T4)) { if (typeof TECH !== "undefined") getter(TECH, id, T4[id]); if (typeof COMPS !== "undefined" && C4[id]) getter(COMPS, id, C4[id]); }
})();



(function () {
const G = 8;
if (typeof PROBX === "undefined" || typeof FIG === "undefined") return;
const { ri, pk, r6, N, X, NP, SET, PB, PX, lin } = frDefis(G);

const plot = (fs, ys, o) => FIG.plot(fs, (ys || []).map((y, x) => [x, y, ""]), Object.assign({ numbers: true, xr: [0, 8], yr: [0, 8], maxH: 260, label: "graphique" }, o || {}));
PX("lectgraph", () => {
const a = ri(2, 4), v1 = ri(1, 4), p = ri(1, 2), d1 = a * v1, r = pk([2, 3, 4, 5].filter((k) => d1 % k === 0 && a + p + k <= 8));
if (!r || d1 < 4 || d1 > 8) return null;
const v2 = d1 / r, T = a + p + r, ys = []; for (let x = 0; x <= T; x++) ys.push(x <= a ? v1 * x : x <= a + p ? d1 : d1 - v2 * (x - a - p));
const ds = []; for (let d = 1; d < d1; d++) if (d % v1 === 0 && (d1 - d) % v2 === 0) ds.push(d); if (!ds.length) return null; const d = pk(ds), t1 = d / v1, t2 = a + p + (d1 - d) / v2;
return PB("randonnee4", "Une randonneuse part de son gîte. Le graphique donne sa distance au gîte (en km, en ordonnée) en fonction du temps écoulé depuis le départ (en h, en abscisse). Elle fait un aller, une pause, puis revient au gîte.",
[["a) À quelle distance du gîte est-elle allée au plus loin (km) ?", d1], ["b) Combien de temps a duré la pause (h) ?", p], ["c) À quelle vitesse est-elle revenue au gîte (km/h) ?", v2], ["d) À quels instants (en h) était-elle à " + d + " km du gîte ? (sépare par « ; »)", SET([t1, t2])]],
["Le point le plus haut donne la distance la plus grande ; un palier horizontal, c'est une pause (la distance ne change pas).", "c) Vitesse = distance ÷ durée sur la partie qui descend. d) Trace la droite horizontale d'ordonnée " + d + " : elle coupe la courbe deux fois (à l'aller et au retour)."],
"a) Point le plus haut : " + X(d1) + " km. b) Palier de " + M(a) + " h à " + M(a + p) + " h : " + X(p) + " h. c) Retour : " + X(d1) + " km en " + X(r) + " h, " + M(N(d1) + " \\div " + r + " = " + N(v2)) + " km/h. d) À l'aller à " + X(t1) + " h, au retour à " + X(t2) + " h.", plot([{ f: lin(ys), from: 0, to: T }], ys));
});
PX("lectgraph", () => {
const vA = ri(2, 3), vB = vA - 1, h = ri(2, 4), tm = h / (vA - vB), dm = vA * tm;
if (dm > 8 || tm < 2) return null;
const fA = (x) => vA * x, fB = (x) => h + vB * x, tq = ri(1, tm - 1);
return PB("rencontre4", "Ali part à pied d'un village A. Au même moment, Bilal, qui a de l'avance, part du même chemin un peu plus loin. Le graphique donne la distance (en km, en ordonnée) de chacun au village A en fonction du temps (en h, en abscisse) : la droite qui part de l'origine est celle d'Ali.",
[["a) Quelle avance (km) Bilal a-t-il au départ ?", h], ["b) Au bout de combien d'heures Ali rattrape-t-il Bilal ?", tm], ["c) À quelle distance du village A se rejoignent-ils (km) ?", dm], ["d) Au bout de " + tq + " h, quel est l'écart entre les deux marcheurs (km) ?", r6(h - (vA - vB) * tq)]],
["a) Au temps 0, lis l'ordonnée de départ de la droite de Bilal. b) et c) Les deux droites se coupent quand les deux marcheurs sont au même endroit.", "d) Lis les deux distances au même instant et fais la différence."],
"a) Au départ, Bilal est à " + X(h) + " km. b) et c) Les droites se coupent au point " + M("(" + tm + " \\,;\\, " + dm + ")") + " : au bout de " + X(tm) + " h, à " + X(dm) + " km du village. d) À " + tq + " h : Ali à " + X(fA(tq)) + " km, Bilal à " + X(fB(tq)) + " km, écart " + X(r6(fB(tq) - fA(tq))) + " km.",
plot([{ f: fA, from: 0, to: 10 / vA }, { f: fB, from: 0, to: (10 - h) / vB }], [], { yr: [0, 10] }));
});
PX("lectgraph", () => {
const up = ri(2, 4), sp = ri(1, 2), hmax = up * sp; if (hmax < 3 || hmax > 8) return null;
const st = ri(1, 2), dn = pk([2, 3, 4].filter((k) => hmax % k === 0 && up + st + k <= 8)); if (!dn) return null;
const vd = hmax / dn, T = up + st + dn, ys = []; for (let x = 0; x <= T; x++) ys.push(x <= up ? sp * x : x <= up + st ? hmax : hmax - vd * (x - up - st));
const s = pk([...Array(hmax).keys()].slice(1).filter((y) => y % sp === 0 && (hmax - y) % vd === 0)); if (!s) return null;
const dur = (up + st + (hmax - s) / vd) - s / sp;
return PB("cuve4", "On remplit une cuve, on attend, puis on la vide. Le graphique donne la hauteur d'eau (en dm, en ordonnée) en fonction du temps (en min, en abscisse).",
[["a) Hauteur d'eau maximale (dm)", hmax], ["b) Pendant combien de minutes la hauteur reste-t-elle maximale ?", st], ["c) De combien de dm la hauteur baisse-t-elle chaque minute pendant la vidange ?", vd], ["d) Pendant combien de minutes la hauteur est-elle supérieure ou égale à " + s + " dm ?", dur]],
["Un palier horizontal : la hauteur ne change pas. Pendant la vidange, regarde de combien la hauteur baisse en une minute.", "d) Trace la droite horizontale d'ordonnée " + s + " : lis les deux instants où la courbe la coupe, puis calcule la durée entre les deux."],
"a) " + X(hmax) + " dm. b) De " + M(up) + " à " + M(up + st) + " min : " + X(st) + " min. c) " + X(hmax) + " dm en " + X(dn) + " min : " + X(vd) + " dm par minute. d) La hauteur atteint " + s + " dm à " + X(s / sp) + " min et y redescend à " + X(up + st + (hmax - s) / vd) + " min : " + X(dur) + " min.", plot([{ f: lin(ys), from: 0, to: T }], ys));
});

const lin2 = (a, b, v = "x") => (a === 0 ? N(b) : (a === 1 ? "" : a === -1 ? "-" : N(a)) + v + (b ? (b < 0 ? " - " + N(-b) : " + " + N(b)) : ""));
PX("distrib", () => {
const k = ri(2, 6), m = ri(2, 9), c = ri(2, 5), n = ri(1, 9); const A = k * c - c, B = -m * c - n * c;
if (A === 0) return null; const x0 = -ri(2, 6), E0 = A * x0 + B, V = A * ri(2, 9) + B;
return PB("programme4", "Programme de calcul : choisir un nombre " + M("x") + " ; calculer " + M(c + "(" + lin2(k, -m) + ")") + " ; lui soustraire " + M(c + "(x + " + n + ")") + ". Le résultat s'écrit " + M("E = " + c + "(" + lin2(k, -m) + ") - " + c + "(x + " + n + ")") + ".",
[["a) Développe et réduis " + M("E") + " : coefficient de " + M("x"), A], ["b) Terme constant de " + M("E") + " réduite", B], ["c) Résultat du programme pour " + M("x = " + x0), E0], ["d) Quel nombre de départ donne " + M(V) + " ?", (V - B) / A]],
["Développe chaque produit : " + c + " × chaque terme de la parenthèse. Attention au « − » devant le second produit : il change le signe de chaque terme.", "c) Remplace x par " + x0 + " dans l'expression réduite. d) Résous " + A + "x " + (B < 0 ? "− " + -B : "+ " + B) + " = " + V + "."],
M("E = " + (c * k) + "x - " + c * m + " - " + c + "x - " + c * n + " = " + lin2(A, B)) + " : a) " + X(A) + " ; b) " + X(B) + ". c) " + M(A + " \\times " + NP(x0) + (B < 0 ? " - " + -B : " + " + B) + " = " + N(E0)) + ". d) " + M(lin2(A, B) + " = " + V) + " donne " + M(A + "x = " + (V - B)) + ", " + M("x = " + N((V - B) / A)) + ".");
});
PX("distrib", () => {
const L = ri(3, 6), a = ri(2, 4), b = ri(1, 9), w = ri(2, 4), c = ri(1, 5); if (w >= L || c > b) return null;
const A = L * a - w, B = L * b - w * c, x0 = ri(2, 8), Ar = A * x0 + B;
return PB("rectangle4", "Un panneau rectangulaire mesure " + M(L + "\\ \\text{dm}") + " sur " + M("(" + lin2(a, b) + ")\\ \\text{dm}") + ", avec " + M("x > 0") + ". On y découpe une fenêtre rectangulaire de " + M(w + "\\ \\text{dm}") + " sur " + M("(x + " + c + ")\\ \\text{dm}") + ". L'aire restante est " + M("A = " + L + "(" + lin2(a, b) + ") - " + w + "(x + " + c + ")") + " (en dm²).",
[["a) Développe et réduis " + M("A") + " : coefficient de " + M("x"), A], ["b) Terme constant", B], ["c) Aire restante pour " + M("x = " + x0) + " (dm²)", Ar], ["d) Pour quelle valeur de " + M("x") + " l'aire restante vaut-elle " + M(N(A * (x0 + 2) + B)) + " dm² ?", x0 + 2]],
["Développe : " + L + " × (" + lin2(a, b) + ") puis " + w + " × (x + " + c + ") ; le « − » devant le second produit change le signe des deux termes.", "d) Résous l'équation A = " + (A * (x0 + 2) + B) + " avec l'expression réduite."],
M("A = " + L * a + "x + " + L * b + " - " + w + "x - " + w * c + " = " + lin2(A, B)) + " : a) " + X(A) + " ; b) " + X(B) + ". c) " + M(A + " \\times " + x0 + (B < 0 ? " - " + -B : " + " + B) + " = " + N(Ar)) + " dm². d) " + M(lin2(A, B) + " = " + (A * (x0 + 2) + B)) + " donne " + M("x = " + (x0 + 2)) + ".");
});
PX("distrib", () => {
const n = ri(13, 49), k = pk([99, 101, 98, 102, 999]), e = ri(11, 39);
return PB("mental4", "Sans calculatrice, en utilisant la distributivité.",
[["a) " + M(n + " \\times " + k), n * k], ["b) " + M(e + " \\times 7 + " + e + " \\times 3"), e * 10], ["c) " + M("-" + n + " \\times 4 - " + n + " \\times 6"), -n * 10]],
["a) Écris " + k + " = " + (k > 500 ? "1 000 − 1" : k > 100 ? "100 + " + (k - 100) : "100 − " + (100 - k)) + ", puis développe.", "b) et c) Le même nombre est multiplié deux fois : factorise (k × a + k × b = k × (a + b))."],
"a) " + M(n + " \\times " + k + " = " + n + " \\times (" + (k > 500 ? "1\\,000 - 1" : k > 100 ? "100 + " + (k - 100) : "100 - " + (100 - k)) + ") = " + N(n * k)) + ". b) " + M(e + " \\times (7 + 3) = " + e + " \\times 10 = " + N(e * 10)) + ". c) " + M("-" + n + " \\times (4 + 6) = -" + n + " \\times 10 = " + N(-n * 10)) + ".");
});
})();


