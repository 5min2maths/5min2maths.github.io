











(function () {
if (typeof VARX === "undefined" || typeof TRX === "undefined" || typeof GEN === "undefined") return;
const { r6, fS, QN, QR, QX, QSet, QS, GR } = TRX;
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
const PC = (v) => N(v) + "\\,\\%";
const sh = (a) => a.map((x) => [R.rand(), x]).sort((p, q) => p[0] - q[0]).map((x) => x[1]);
const fac = (n) => { const o = []; for (let p = 2; n > 1; p++) { let e = 0; while (n % p === 0) { n /= p; e++; } if (e) o.push(e > 1 ? p + "^{" + e + "}" : String(p)); } return o.join(" \\times "); };
const sg = (v) => (v < 0 ? " - " + N(-v) : " + " + N(v));
const L10 = {}, T10 = {}, C10 = {};
const prof10 = () => { const p = typeof state !== "undefined" && state && state.profile; return !!(p && p.system === "FR" && p.grade === 10); };
const C10q = (f) => () => { const q = f(); return q ? Object.assign({}, q, { fr: [10] }) : q; };

const HORS10 = /forme canonique|discriminant|\\Delta\b|trinôme|syst[èe]me d'équations|produit scalaire|\\sqrt\[3\]|racine cubique|probabilités totales|dérivée|Jass|\bjass\b/;
const ST10 = { profile: { system: "FR", grade: 10, track: "college" } };
const horsFR10 = (id, q) => { if (typeof horsCO !== "function") return false; const h = Object.assign({}, q); delete h.fr; try { return !!horsCO(ST10, id, h); } catch (e) { return false; } };
const okId = (id, q) => !!q && !HORS10.test(String(q.q) + " " + String(q.sol || "")) && !horsFR10(id, q);
let CUR = null;
const FN10 = {};
const add = (id, lv, fns) => { (FN10[id] = FN10[id] || {})[lv] = fns; (L10[id] = L10[id] || {})[lv] = C10q(() => { const prev = CUR; CUR = id; try { for (let t = 0; t < 30; t++) { let q = null; try { q = pk(fns)(); } catch (e) { q = null; (globalThis.__E10 = globalThis.__E10 || []).push(id + " " + lv + " " + e.message); } if (q && okId(id, q)) return q; } for (let t = 0; t < 60; t++) { let q = null; try { q = fns[t % fns.length](); } catch (e) { q = null; } if (q && okId(id, q)) return q; } return GEN[id](lv); } finally { CUR = prev; } }); };
const pool = (id, lv) => [() => GEN[id](lv)].concat(((typeof VAR !== "undefined" && VAR[id] && VAR[id][lv]) || []).filter((f) => !f.co && !f.fr), ((VARX[id] && VARX[id][lv]) || []).filter((f) => !f.co && !f.fr));
const hit = (ctxs) => (c) => ctxs.some((x) => (x.endsWith("*") ? String(c || "").startsWith(x.slice(0, -1)) : x === c));
const old = (id, lv, ctxs) => () => { const fs = pool(id, lv), h = hit(ctxs); for (let t = 0; t < 150; t++) { let q = null; try { q = pk(fs)(); } catch (e) { q = null; } if (q && h(q.ctx) && okId(CUR || id, q)) return q; } return null; };

const gen = (id, lv, ctx, re, no) => () => { const fs = pool(id, lv); for (let t = 0; t < 120; t++) { let q = null; try { q = pk(fs)(); } catch (e) { q = null; } if (q && !q.ctx && okId(CUR || id, q) && (!re || re.test(q.q)) && (!no || !no.test(q.q))) return Object.assign({}, q, { ctx }); } return null; };
const V = (q, v, sol, ctx, guide, traps) => QN(q, v, sol, { ctx, guide: guide || [], traps: traps || [], canon: String(r6(v)).replace(".", ",") });
const VF = (q, v, sol, ctx, guide, traps) => QN(q, v, sol, { ctx, guide: guide || [], traps: traps || [], canon: fS(v) });
const VR = (q, v, rd, sol, ctx, guide, traps) => QR(q, v, rd, sol, { ctx, guide: guide || [], traps: traps || [] });
const VX = (q, e, sol, ctx, guide, traps) => QX(q, e, sol, { ctx, guide: guide || [], traps: traps || [] });
const VS = (q, vals, sol, ctx, guide) => QSet(q, vals, sol, { ctx, guide: guide || [], traps: [] });
const choose = (q, opts, sol, ctx) => { const k = opts.findIndex((x) => x[1]) + 1;
const x = QN(q + opts.map((x, i) => "<br><b>" + (i + 1) + ")</b>&nbsp; " + x[0]).join("") + "<br>Tape le numéro de la bonne proposition.", k, sol + " C'est la proposition " + k + ".", { ctx, canon: String(k), traps: opts.map((x, i) => (x[1] ? null : TR(i + 1, x[2] || "Relis la situation."))).filter(Boolean) });
return Object.assign(x, { choix: opts.length, shownOk: true }); };
const own = (id, lvs, tech, comps) => { for (const lv of [1, 2, 3]) add(id, lv, lvs[lv]); T10[id] = tech; C10[id] = comps; };
const ctxOf = (T) => T.flatMap((x) => x[1]);



const frCmp = (lv) => () => { const P = lv === 1 ? [[2, 3], [3, 4], [4, 5], [5, 6], [3, 5], [5, 8], [7, 10]] : [[5, 7], [7, 9], [8, 11], [9, 13], [11, 15], [13, 18]], [a, b] = pk(P); let [c, d] = pk(P); if (a * d === b * c) return null;
const big = a * d > b * c ? [a, b] : [c, d];
return VF("Sans calculatrice, quelle est la plus grande des deux fractions " + M(Fr(a, b)) + " et " + M(Fr(c, d)) + " ? (tape la fraction)", big[0] / big[1], "On compare " + M(a + " \\times " + d + " = " + a * d) + " et " + M(b + " \\times " + c + " = " + b * c) + " (même dénominateur " + b * d + ") : la plus grande est " + M(Fr(big[0], big[1])) + ".", "comparer-frac",
[GR("Numérateur de " + Fr(a, b) + " sur le dénominateur commun " + b * d + " ?", a * d, M(Fr(a * d, b * d)) + ".")], [TR(big[0] === a ? c / d : a / b, "Compare sur un même dénominateur (ou par la différence).")]); };
const irred10 = (lv) => () => { const g = pk(lv === 1 ? [4, 6, 8, 9, 12] : lv === 2 ? [14, 18, 24, 35, 45] : [42, 56, 63, 72, 105]), ab = pk([[5, 7], [7, 11], [3, 13], [11, 4], [13, 9], [5, 17], [8, 15]]), n = ab[0] * g, d = ab[1] * g;
return VF("Écris la fraction " + M(Fr(N(n), N(d))) + " sous forme irréductible.", n / d, M(N(n) + " = " + fac(n)) + " et " + M(N(d) + " = " + fac(d)) + " : on simplifie par " + g + " : " + M(Fr(N(n), N(d)) + " = " + FrS(n, d)) + ".", "irreductible10",
[GR("Plus grand diviseur commun de " + n + " et " + d + " ?", g, g + ".")], [TR(n / 2 / (d / 2), "Simplifier par 2 ne suffit pas : décompose les deux nombres.")]); };
own("fracops", { 1: [old("fracops", 1, ["diff-negative"]), old("fracops", 1, ["produit", "quotient"]), frCmp(1), irred10(1), old("fracops", 2, ["priorite"])],
2: [old("fracops", 2, ["parenthese"]), old("fracops", 2, ["div-entier", "priorite"]), irred10(2), frCmp(2), old("fracops", 3, ["reservoir"])],
3: [old("fracops", 3, ["carre"]), old("fracops", 3, ["fraction-etagee"]), old("fracops", 3, ["reservoir"]), irred10(3), old("fracmul", 3, ["heritage"])] },
[["Opérations sur des fractions simples ; comparer", ["diff-negative", "produit", "quotient", "comparer-frac"]], ["Rendre une fraction irréductible", ["irreductible10"]], ["Enchaîner les calculs (priorités, parenthèses, carré, fractions étagées)", ["parenthese", "div-entier", "priorite", "carre", "fraction-etagee"]], ["Problèmes de fractions", ["reservoir", "heritage"]]],
["1/3 − 4/5, produit, quotient, comparer 3/4 et 5/7, irréductible", "Parenthèses, priorités, fraction irréductible (décomposition), comparer", "Carré, fractions étagées, réservoir, héritage, irréductible"]);

const sci10 = (lv) => () => { const m = pk([1.2, 2.5, 3.4, 4.8, 6.1, 7.5, 9.2]), e = lv === 1 ? pk([5, 6, 7, -3, -4, -5]) : 0;
if (lv === 1) { const x = r6(m * Math.pow(10, e)); return V("Écris " + M(N(x)) + " en écriture scientifique " + M("a \\times 10^{n}") + " (avec " + M("1 \\le a < 10") + "). Que vaut " + M("n") + " ?", e, M(N(x) + " = " + N(m) + " \\times 10^{" + e + "}") + ".", "sci10", [], [TR(e > 0 ? e + 1 : e - 1, "La virgule se place après le premier chiffre non nul : compte les rangs.")]); }
const a = pk([2, 3, 4, 5, 6, 8]), b = pk([2, 3, 4, 5]), p = ri(2, 8), q = -ri(3, 9);
if (lv === 2) { const pr = a * b, ee = p + q + (pr >= 10 ? 1 : 0); return V("Calcule " + M("(" + a + " \\times 10^{" + p + "}) \\times (" + b + " \\times 10^{" + q + "})") + " et écris le résultat en écriture scientifique " + M("a \\times 10^{n}") + ". Que vaut " + M("n") + " ?", ee, M(a + " \\times " + b + " = " + pr) + " et " + M("10^{" + p + "} \\times 10^{" + q + "} = 10^{" + (p + q) + "}") + " ; " + M(pr + " \\times 10^{" + (p + q) + "} = " + N(pr >= 10 ? pr / 10 : pr) + " \\times 10^{" + ee + "}") + ".", "sci10", [GR("Exposant de 10 avant d'ajuster a ?", p + q, (p + q) + ".")], [TR(p + q, "Le produit " + pr + " n'est pas entre 1 et 10 : ajuste l'exposant."), TR(p * q, "On ajoute les exposants.")]); }
const A = a * b, ee = p - q - (b >= 1 ? 0 : 0); return V("Calcule " + M(Fr(N(A) + " \\times 10^{" + p + "}", b + " \\times 10^{" + q + "}")) + " et écris le résultat " + M("a \\times 10^{n}") + " avec " + M("a = " + a) + ". Que vaut " + M("n") + " ?", ee, M(Fr(N(A), b) + " = " + a) + " et " + M(Fr("10^{" + p + "}", "10^{" + q + "}") + " = 10^{" + p + " - (" + q + ")} = 10^{" + (p - q) + "}") + ".", "sci10", [], [TR(p + q, "Pour un quotient, on soustrait les exposants : " + p + " − (" + q + ").")]); };
own("puiss", { 1: [old("puiss", 1, ["prod", "quot", "pp"]), old("puiss", 1, ["signe"]), old("puiss", 2, ["negexp"]), old("puiss", 2, ["astuce"]), sci10(1)],
2: [old("puiss", 2, ["dix", "quotneg"]), old("puiss", 2, ["erreur"]), old("puiss", 3, ["decomp"]), old("puiss", 3, ["fracneg"]), sci10(2)],
3: [old("puiss", 3, ["mix"]), old("puiss", 3, ["sommeneg"]), old("puiss", 3, ["fracneg"]), old("puiss", 3, ["decomp"]), sci10(3)] },
[["Règles de calcul (produit, quotient, puissance de puissance, puissance de 10)", ["prod", "quot", "pp", "dix", "quotneg", "mix", "erreur"]], ["Exposants négatifs, inverses ; signe", ["negexp", "fracneg", "sommeneg", "signe"]], ["Calcul astucieux, décomposition", ["astuce", "decomp"]], ["Écriture scientifique", ["sci10"]]],
["4³ × 4⁵, 5⁶/5⁴, (4³)², −3², 4⁻³, 2³ × 50³, écriture scientifique", "Quotient de puissances, 10⁴ ÷ (2³ × 5²), (4/7)⁻³, produit en écriture scientifique", "Puissances mêlées, 5⁻¹ + 2⁻², (4/7)⁻³, quotient en écriture scientifique"]);

own("fracconv", { 1: [old("fracconv", 1, ["p2d", "f2d"]), old("fracconv", 1, ["d2f"]), old("fracconv", 1, ["test", "sport", "billes"]), old("fracconv", 2, ["per1"]), old("fracconv", 2, ["compare"])],
2: [old("fracconv", 2, ["per1"]), old("fracconv", 2, ["p2f", "f2p"]), old("fracconv", 2, ["compare"]), old("fracconv", 3, ["per2"]), old("fracconv", 3, ["pdefrac"])],
3: [old("fracconv", 3, ["soldes"]), old("fracconv", 3, ["permixte"]), old("fracconv", 3, ["pdefrac"]), old("fracconv", 3, ["per2"])] },
[["Fraction ↔ pourcentage ↔ décimal", ["p2f", "f2p", "pdefrac", "p2d", "f2d", "d2f", "test", "sport", "billes"]], ["Décimal périodique → fraction (nombre rationnel)", ["per1", "per2", "permixte"]], ["Comparer des nombres écrits de façons différentes", ["compare", "soldes"]]],
["2,5 % en décimal, 7/20 en décimal, 0,15 en fraction, pourcentage de réussite, 0,777… en fraction, comparer", "0,63 63… en fraction, % d'une fraction, comparer", "Baisses successives en fraction et en %, 0,4666…, 60 % de 8/9"]);

const ogSci = (lv) => () => { const a = pk([2.1, 3.2, 4.9, 6.8, 7.7, 1.9]), b = pk([1.8, 2.9, 3.1, 4.2, 5.1]), p = ri(2, 6), q = lv === 1 ? ri(2, 4) : -ri(1, 4), ar = Math.round(a), br = Math.round(b), est = ar * br, e = p + q;
return V("Donne un ordre de grandeur de " + M(N(a) + " \\times 10^{" + p + "} \\times " + N(b) + " \\times 10^{" + q + "}") + " en arrondissant " + M(N(a)) + " et " + M(N(b)) + " à l'unité. Écris le résultat " + M("k \\times 10^{n}") + " : que vaut " + M("k") + " (avec " + M("n = " + e) + ") ?", est, M(N(a) + " \\approx " + ar) + ", " + M(N(b) + " \\approx " + br) + " : " + M(ar + " \\times " + br + " \\times 10^{" + p + " + " + NP(q) + "} = " + est + " \\times 10^{" + e + "}") + ".", "og-sci", [GR("Arrondis " + M(N(a)) + " à l'unité.", ar, M(N(a) + " \\approx " + ar) + "."), GR("Calcule " + M(ar + " \\times " + br) + ".", est, M(ar + " \\times " + br + " = " + est) + ".")], [TR(r6(a * b), "On demande un ordre de grandeur : arrondis d'abord.")]); };
const VRAI = [["La masse d'une pomme", ["150 g", true], ["1,5 kg", false], ["15 mg", false]], ["La hauteur d'un immeuble de 5 étages", ["16 m", true], ["160 m", false], ["1,6 m", false]], ["La durée d'un trajet de 600 km en TGV", ["2 h", true], ["20 h", false], ["20 min", false]], ["Le volume d'eau d'une baignoire pleine", ["200 L", true], ["20 L", false], ["2 000 L", false]], ["L'aire d'une salle de classe", ["60 m²", true], ["6 m²", false], ["600 m²", false]], ["La vitesse d'un cycliste en ville", ["15 km/h", true], ["150 km/h", false], ["1,5 km/h", false]]];
const vrais = () => { const [g, ...o] = pk(VRAI); return choose("Une élève a calculé la grandeur suivante : " + g.toLowerCase() + ". Quel résultat est vraisemblable ?", sh(o.map(([t, ok]) => [t, ok, "Compare avec une grandeur que tu connais."])), "Seule une valeur a le bon ordre de grandeur : " + o.find((x) => x[1])[0] + ".", "vraisemblance"); };





const P10 = (e) => "10^{" + e + "}";
const nOf = (v) => Math.floor(Math.log10(Math.abs(v)) + 1e-9);
const SCIT = (v) => { const n = nOf(v), a = r6(v / Math.pow(10, n)); return N(a) + " \\times " + P10(n); };
const ogErr = (lv) => () => { const a = pk([2, 3, 4]), b = pk([2, 3]), p = lv === 1 ? ri(2, 6) : -ri(2, 7), q = ri(3, 8), e = p + q, nom = pk(["Léa", "Hugo", "Inès", "Tom", "Jade"]);
if (p * q === e) return null;
return V(nom + " estime " + M(a + " \\times " + P10(p) + " \\times " + b + " \\times " + P10(q)) + " et écrit " + M(a * b + " \\times " + P10(p * q)) + ". Trouve l'erreur, puis donne " + M("n") + " tel que le produit vaut " + M(a * b + " \\times " + P10("n")) + ".", e,
M(P10(p) + " \\times " + P10(q) + " = " + P10(p + " + " + NP(q)) + " = " + P10(e)) + " : on ADDITIONNE les exposants (" + nom + " les a multipliés). Le produit vaut " + M(a * b + " \\times " + P10(e)) + ".", "og-erreur",
[GR("Pour multiplier " + M(P10(p)) + " par " + M(P10(q)) + ", que fait-on des exposants ? Calcule " + M(p + " + " + NP(q)) + ".", e, M(p + " + " + NP(q) + " = " + e) + ".")], [TR(p * q, "C'est l'erreur à corriger : on additionne les exposants, on ne les multiplie pas.")]); };
const OGQ = { 2: [[4, 3, 6], [6, 4, 8], [8, 3, 4], [9, 2, 6], [6, 3, 9], [8, 4, 2], [3, 3, 9]], 3: [[5, 8, 4], [6, 5, 2], [9, 4, 3], [8, 5, 2], [7, 6, 3], [4, 3, 6], [9, 2, 6]] };
const near = (k) => r6(k + pk([-0.3, -0.2, -0.1, 0.1, 0.2, 0.3, 0.4]));
const ogQuot = (lv) => () => { const [ka, kb, kc] = pk(OGQ[lv]), a = near(ka), b = near(kb), c = near(kc), p = ri(2, 7), q = -ri(2, 6), r = lv === 2 ? ri(2, 5) : -ri(2, 5), e = p + q - r, k = (ka * kb) / kc, n = e + (k >= 10 ? 1 : 0);
if (a === ka || b === kb || c === kc) return null;
const traps = [TR(p + q + r, "Diviser par " + M(P10(r)) + ", c'est SOUSTRAIRE son exposant : " + M(p + " + " + NP(q) + " - " + NP(r)) + ".")];
if (k >= 10) traps.push(TR(e, "On obtient " + M(k + " \\times " + P10(e)) + " : ramène le nombre devant la puissance de 10 entre 1 et 10."));
return V("Sans calculatrice, donne un ordre de grandeur de " + M("A = \\dfrac{" + N(a) + " \\times " + P10(p) + " \\times " + N(b) + " \\times " + P10(q) + "}{" + N(c) + " \\times " + P10(r) + "}") + " en arrondissant " + M(N(a)) + ", " + M(N(b)) + " et " + M(N(c)) + " à l'unité. Écris-le " + M("a \\times 10^{n}") + " avec " + M("1 \\le a < 10") + " : que vaut " + M("n") + " ?", n,
M("A \\approx \\dfrac{" + ka + " \\times " + kb + "}{" + kc + "} \\times 10^{" + p + " + " + NP(q) + " - " + NP(r) + "} = " + N(k) + " \\times " + P10(e) + (k >= 10 ? " = " + N(k / 10) + " \\times " + P10(n) : "")) + ", donc " + M("n = " + n) + ".", "og-quot",
[GR("Arrondis à l'unité et calcule " + M("\\dfrac{" + ka + " \\times " + kb + "}{" + kc + "}") + ".", k, M("\\dfrac{" + ka * kb + "}{" + kc + "} = " + N(k)) + "."), GR("Exposant de 10 : " + M(p + " + " + NP(q) + " - " + NP(r)) + " = ?", e, M(P10(p) + " \\times " + P10(q) + " \\div " + P10(r) + " = " + P10(e)) + ".")], traps); };

const TAILLE = { 2: [["le diamètre d'un atome", 1, -10], ["la taille d'un virus", 1, -7], ["la longueur d'une bactérie", 2, -6], ["le diamètre d'un globule rouge", 7, -6], ["l'épaisseur d'un cheveu", 8, -5], ["la taille d'un grain de sable", 5, -4], ["la longueur d'une fourmi", 5, -3]],
3: [["la hauteur de la tour Eiffel", 3.3, 2], ["l'altitude du mont Blanc", 4.8, 3], ["la distance Paris–Marseille à vol d'oiseau", 6.6, 5], ["le diamètre de la Terre", 1.3, 7], ["la distance Terre–Lune", 3.8, 8], ["la distance Terre–Soleil", 1.5, 11]] };
const ogRatio = (lv) => () => { const T = TAILLE[lv], P = []; for (let i = 0; i < T.length; i++) for (let j = i + 1; j < T.length; j++) if (T[j][2] - T[i][2] >= 2) P.push([i, j]);
const [i, j] = pk(P), [ns, ms, es] = T[i], [nb, mb, eb] = T[j];
const v = (mb / ms) * Math.pow(10, eb - es), n = nOf(v), ok = mb / ms < 1;
return V("Ordres de grandeur (en m) : " + ns + " ≈ " + M(N(ms) + " \\times " + P10(es)) + " ; " + nb + " ≈ " + M(N(mb) + " \\times " + P10(eb)) + ". Calcule le rapport « " + nb + " ÷ " + ns + " » (combien de fois plus grand) et écris-le " + M("a \\times 10^{n}") + " avec " + M("1 \\le a < 10") + " : que vaut " + M("n") + " ?", n,
M("\\dfrac{" + N(mb) + " \\times " + P10(eb) + "}{" + N(ms) + " \\times " + P10(es) + "} \\approx " + N(r6(Math.round((mb / ms) * 100) / 100)) + " \\times " + P10(eb - es) + (ok ? " = " + SCIT(r6(Number(v.toPrecision(3)))) : "")) + ", donc " + M("n = " + n) + ".", "og-ratio",
[GR("Exposant : " + M(eb + " - " + NP(es)) + " = ?", eb - es, M(P10(eb) + " \\div " + P10(es) + " = " + P10(eb - es)) + "."), GR("Le nombre devant vaut " + M(N(mb) + " \\div " + N(ms) + " \\approx " + N(r6(Math.round((mb / ms) * 100) / 100))) + (ok ? " (plus petit que 1)" : "") + " : écris le rapport " + M("a \\times 10^{n}") + " avec " + M("1 \\le a < 10") + ". Que vaut " + M("n") + " ?", n, M(SCIT(v)) + ".")],
[TR(eb + es, "Diviser des puissances de 10 : on SOUSTRAIT les exposants."), ok ? TR(eb - es, "Le nombre devant est inférieur à 1 : " + M(N(r6(mb / ms)) + " = " + N(r6((mb / ms) * 10)) + " \\times 10^{-1}") + ".") : null].filter((t) => t && t.v !== n)); };

const FERMI = { 2: [
() => { const f = pk([60, 70, 80]); return ["Un cœur bat environ " + f + " fois par minute. Combien de fois bat-il en un an (365 jours) ?", f * 60 * 24 * 365, [["battements par jour", f * 60 * 24, f + " × 60 × 24"]]]; },
() => { const r = pk([12, 15, 18]); return ["Au repos, on respire environ " + r + " fois par minute. Combien de respirations fait-on en une journée ?", r * 60 * 24, [["respirations par heure", r * 60, r + " × 60"]]]; },
() => { const a = pk([15, 16, 17]); return ["Combien de minutes a vécu une personne de " + a + " ans (années de 365 jours) ?", a * 365 * 24 * 60, [["minutes par jour", 24 * 60, "24 × 60"]]]; },
() => ["Combien de secondes y a-t-il dans une année de 365 jours ?", 365 * 24 * 3600, [["secondes par jour", 86400, "24 × 3 600"]]]],
3: [
() => { const g = pk([1, 2, 3]); return ["Un robinet qui fuit perd " + g + " goutte" + (g > 1 ? "s" : "") + " par seconde ; une goutte fait environ 0,05 mL. Quel volume perd-il en un an (365 jours), en litres ?", (g * 0.05 * 365 * 86400) / 1000, [["secondes dans un an", 365 * 86400, "365 × 86 400"], ["volume perdu en mL", g * 0.05 * 365 * 86400, g + " × 0,05 × 31 536 000"]]]; },
() => { const p = pk([6000, 8000, 10000, 12000]); return ["Une personne fait environ " + D(p) + " pas par jour, et un pas mesure environ 0,7 m. Quelle distance parcourt-elle en un an (365 jours), en kilomètres ?", (p * 0.7 * 365) / 1000, [["distance par jour en m", p * 0.7, D(p) + " × 0,7"], ["distance en un an en m", p * 0.7 * 365, D(p * 0.7) + " × 365"]]]; },
() => { const v = pk([0.3, 0.4, 0.5]); return ["Un cheveu pousse d'environ " + D(v) + " mm par jour. De combien pousse-t-il en un an (365 jours), en mètres ?", (v * 365) / 1000, [["pousse en un an en mm", v * 365, D(v) + " × 365"]]]; },
() => ["La lumière parcourt environ 300 000 km par seconde. Quelle distance parcourt-elle en un an (365 jours), en kilomètres ? (c'est une année-lumière)", 3e5 * 365 * 86400, [["secondes dans un an", 365 * 86400, "365 × 86 400"]]],
() => { const d = pk([20, 25, 30]); return ["Un élève passe environ " + d + " minutes par jour dans les transports scolaires, 180 jours par an, pendant ses 7 années de collège et de lycée. Combien de secondes cela fait-il en tout ?", d * 60 * 180 * 7, [["minutes en tout", d * 180 * 7, d + " × 180 × 7"]]]; }] };
const ogFermi = (lv) => () => { const [txt, v, steps] = pk(FERMI[lv])(), n = nOf(v);
return V(txt + " Donne l'ordre de grandeur du résultat : écris-le " + M("a \\times 10^{n}") + " avec " + M("1 \\le a < 10") + ", que vaut " + M("n") + " ?", n,
steps.map(([lab, x, calc]) => lab + " : " + calc + " = " + D(r6(x))).join(" ; ") + " ; résultat " + M("\\approx " + SCIT(r6(Number(v.toPrecision(3))))) + ", donc " + M("n = " + n) + ".", "og-fermi",
steps.map(([lab, x, calc]) => GR("Calcule : " + lab + " (" + calc + ").", r6(x), D(r6(x)) + ".")), [TR(n + 1, "Compte les rangs : " + M(SCIT(r6(Number(v.toPrecision(3)))))), TR(n - 1, "Compte les rangs : " + M(SCIT(r6(Number(v.toPrecision(3))))))]); };

const ogCtrl = () => { const [ka, kb, kc] = pk(OGQ[2]), a = near(ka), b = near(kb), c = near(kc), p = ri(3, 7), q = -ri(2, 6), r = -ri(2, 4), v = (a * b) / c * Math.pow(10, p + q - r), n = nOf(v), m = r6(Math.round((v / Math.pow(10, n)) * 100) / 100), nom = pk(["Hugo", "Léa", "Nina", "Adam", "Lou"]);
if (nOf(((ka * kb) / kc) * Math.pow(10, p + q - r)) !== n) return null;
const S = (e) => N(m) + " \\times " + P10(e), wrong = [[n + 2 * r, "Diviser par " + M(P10(r)) + ", c'est soustraire " + NP(r) + "."], [n - 2 * q, "Attention au signe de l'exposant " + q + "."], [n - 2, "Fais une estimation avec des nombres arrondis."]].filter(([e]) => e !== n);
const o = [[M(S(n)), true]].concat(wrong.slice(0, 2).map(([e, t]) => [M(S(e)), false, t]));
if (new Set(o.map((x) => x[0])).size < 3) return null;
return choose(nom + " calcule " + M("\\dfrac{" + N(a) + " \\times " + P10(p) + " \\times " + N(b) + " \\times " + P10(q) + "}{" + N(c) + " \\times " + P10(r) + "}") + " à la calculatrice. Sans refaire le calcul exact, quel affichage est vraisemblable ?", sh(o),
"Ordre de grandeur : " + M("\\dfrac{" + ka + " \\times " + kb + "}{" + kc + "} \\times 10^{" + p + " + " + NP(q) + " - " + NP(r) + "} = " + N((ka * kb) / kc) + " \\times " + P10(p + q - r)) + " : seul " + M(S(n)) + " convient.", "og-ctrl"); };
own("ordgr", { 1: [old("ordgr", 2, ["verifier"]), old("ordgr", 2, ["produit"]), ogSci(1), vrais, ogErr(1)],
2: [ogQuot(2), ogRatio(2), ogFermi(2), ogErr(2), ogCtrl],
3: [ogQuot(3), ogRatio(3), ogFermi(3), ogCtrl] },
[["Arrondir puis calculer, vérifier un produit", ["produit", "verifier"]], ["Puissances de 10 : produit, quotient, normaliser", ["og-sci", "og-quot", "og-erreur"]], ["Estimer en sciences (comparer des tailles, estimations en plusieurs étapes)", ["og-ratio", "og-fermi"]], ["Vraisemblance d'un résultat, affichage de calculatrice", ["vraisemblance", "og-ctrl"]]],
["Vérifier 89 × 39, estimer 55 × 79, puissances de 10, résultat vraisemblable, erreur d'exposant", "Erreur d'exposant, quotient a × 10ⁿ, tailles en sciences, battements de cœur en un an", "Quotient à normaliser, distances astronomiques, robinet qui fuit, année-lumière, affichage de calculatrice"]);

const SPEED1 = ["cheval", "vent", "nage", "marche", "sprint", "tram", "escalator", "ski", "trott", "drone", "guepard", "oiseau", "tgv", "velo"], DEBIT = ["robinet", "pompe", "fontaine", "lavage", "cascade", "cave", "jardin"], MASSE = ["glace", "fer", "granit", "or", "argent", "chene", "mer", "cuivre", "beton", "verre"];
const sansCH = /Genève|Lausanne|\bBerne\b/;
own("ucomp", { 1: [old("ucomp", 1, SPEED1.concat(["course"])), gen("uvol", 1, "conv-vol"), gen("uaire", 1, "conv-aire"), old("utemps", 2, ["conv", "conv-s", "trajet", "gps", "batterie", "appli"])],
2: [old("ucomp", 2, DEBIT), old("ucomp", 2, MASSE), old("ucomp", 2, ["erreur", "paresseux", "coccinelle", "fourmi"]), gen("uaire", 2, "conv-aire"), old("utemps", 2, ["trajet", "natation", "concert", "conv"])],
3: [old("ucomp", 3, ["lavage", "cascade", "cave", "jardin"]), old("ucomp", 3, ["montagne", "oiseaux", "route", "parc"]), old("ucomp", 3, ["son-air", "son-eau", "colibri", "pingpong"]), old("ucomp", 2, MASSE)] },
[["Vitesses : km/h, m/s, m/min", SPEED1.concat(["course", "son-air", "son-eau", "colibri", "pingpong", "paresseux", "coccinelle", "fourmi"])], ["Débits, masses volumiques", DEBIT.concat(MASSE)], ["Volumes, contenances, aires", ["conv-vol", "conv-aire"]], ["Durées (heures décimales)", ["conv", "conv-s", "trajet", "gps", "batterie", "appli", "natation", "concert"]], ["Comparer deux vitesses ; repérer une erreur", ["erreur", "montagne", "oiseaux", "route", "parc"]]],
["km/h ↔ m/s, volumes et contenances, aires, durées", "Débits en m³/h, masses volumiques, cm/s en km/h, erreur, durées", "Débits en L/min, comparer deux vitesses, m/min en m/s, masses volumiques"]);

const opDiff = () => { const a = ri(2, 9), b = ri(2, 9), t = pk([0, 1]);
return choose("Laquelle de ces écritures est égale à " + M("-(" + (t ? a + "x - " + b : a + " - " + b + "x") + ")") + " ?", sh([[M(t ? b + " - " + a + "x" : b + "x - " + a), true], [M(t ? "-" + a + "x - " + b : "-" + a + " - " + b + "x"), false, "Le signe − change le signe de CHAQUE terme de la parenthèse."], [M(t ? a + "x - " + b : a + " + " + b + "x"), false, "On a oublié de changer les signes."]]), M("-(a - b) = -a + b = b - a") + ".", "oppose-diff"); };
const ecrMult = (lv) => () => { const t = lv === 1 ? pk([0, 1]) : pk([1, 2]), a = ri(2, 9), b = ri(2, 9);
if (t === 0) return VF("Complète : " + M("\\frac{x}{" + a + "} = k \\times x") + ". Que vaut " + M("k") + " ? (fraction)", 1 / a, M("\\frac{x}{" + a + "} = \\frac{1}{" + a + "} \\times x") + ".", "ecr-mult", [], [TR(a, "Diviser par " + a + ", c'est multiplier par 1/" + a + ".")]);
if (t === 1) return VF("Complète : " + M("\\frac{" + a + "x}{" + b + "} = k \\times x") + ". Que vaut " + M("k") + " ? (fraction)", a / b, M("\\frac{" + a + "x}{" + b + "} = \\frac{" + a + "}{" + b + "} \\times x") + ".", "ecr-mult", [], [TR(b / a, "Le coefficient est a/b, pas b/a.")]);
const c = ri(2, 6); return VF("Complète : " + M("\\frac{1}{\\frac{" + a + "}{" + c + "}} = k") + ". Que vaut " + M("k") + " ? (fraction)", c / a, "Diviser par une fraction, c'est multiplier par son inverse : " + M("\\frac{1}{\\frac{" + a + "}{" + c + "}} = \\frac{" + c + "}{" + a + "}") + ".", "ecr-mult", [], [TR(a / c, "L'inverse de a/b est b/a.")]); };
const divFrac = (lv) => () => { const P = lv === 1 ? [[2, 3], [3, 4], [1, 2], [4, 5]] : [[5, 6], [7, 4], [9, 10], [3, 8], [5, 12]], [a, b] = pk(P), [c, d] = pk(P); if (a * d === b * c) return null;
return VF("Calcule " + M("\\frac{" + Fr(a, b) + "}{" + Fr(c, d) + "}") + " (fraction irréductible).", (a * d) / (b * c), M(Fr(a, b) + " \\div " + Fr(c, d) + " = " + Fr(a, b) + " \\times " + Fr(d, c) + " = " + FrS(a * d, b * c)) + ".", "div-frac", [], [TR((a * c) / (b * d), "Diviser par une fraction, c'est multiplier par son INVERSE.")]); };
own("parenth", { 1: [old("parenth", 1, ["opposes", "trois"]), old("parenth", 1, ["oppose"]), opDiff, ecrMult(1), divFrac(1), old("parenth", 3, ["emboite"])],
2: [old("parenth", 2, ["opposes"]), old("parenth", 2, ["trois"]), old("parenth", 3, ["crochets"]), ecrMult(2), old("parenth", 3, ["erreur"]), divFrac(2)],
3: [old("parenth", 3, ["crochets"]), old("parenth", 3, ["emboite"]), old("parenth", 3, ["erreur"]), divFrac(2), ecrMult(3)] },
[["Parenthèses précédées d'un signe − : −(a − b) = b − a", ["opposes", "oppose", "trois", "oppose-diff"]], ["Parenthèses emboîtées, crochets", ["crochets", "emboite"]], ["Écritures multiplicatives : x/a, inverse, quotient de fractions", ["ecr-mult", "div-frac"]], ["Repérer une erreur", ["erreur"]]],
["−(5x − 4), opposé d'une somme, −(a − b) = b − a, x/5 = (1/5)x, a/b ÷ c/d", "Réduire, crochets, coefficient de 3x/7, erreur de signe, quotient de fractions", "Crochets, parenthèses emboîtées, erreur, 1/(a/b), quotient de fractions"]);

own("distrib", { 1: [old("distrib", 1, ["simple", "negatif", "lettre", "v27-dist-moins"]), old("distrib", 1, ["v27-dist-aire"]), old("distrib", 1, ["double1"]), old("distrib", 2, ["double"]), old("distrib", 3, ["deuxdev"])],
2: [old("distrib", 2, ["double"]), old("distrib", 2, ["double2"]), old("distrib", 3, ["difference"]), old("distrib", 3, ["deuxdev"]), old("distrib", 2, ["erreur"])],
3: [old("distrib", 3, ["degre3"]), old("distrib", 3, ["difference"]), old("distrib", 3, ["deuxdev"]), old("distrib", 2, ["double2"])] },
[["Simple distributivité, erreur de signe", ["trinome", "erreur", "simple", "negatif", "lettre", "v27-dist-moins", "v27-dist-aire"]], ["Double distributivité", ["double", "double1", "double2"]], ["Développer et réduire une somme de produits", ["difference", "deuxdev"]], ["Produit de degré 3", ["degre3"]]],
["5(2x − 2), −2(4x − 6), x(3x − 8), aire d'un rectangle, (x + 3)(x + 5), x(2x − 1) − 3(x² + 2)", "Double distributivité, différence de produits, erreur", "Degré 3, différence de deux produits, (4x − 3)(4x + 2)"]);
own("idrem", { 1: [old("idrem", 1, ["plus", "moins"]), old("idrem", 1, ["diff"]), old("idrem", 1, ["v27-idrem-carre", "v27-idrem-trou"]), old("idrem", 2, ["erreur"])],
2: [old("idrem", 2, ["diff2"]), old("idrem", 2, ["deuxlettres", "coef"]), old("idrem", 2, ["erreur"]), old("idrem", 3, ["completer"])],
3: [old("idrem", 3, ["racines"]), old("idrem", 3, ["mental"]), old("idrem", 3, ["diffcarres"]), old("idrem", 3, ["completer"])] },
[["(a + b)², (a − b)²", ["coef", "deuxlettres", "completer", "plus", "moins", "v27-idrem-carre", "v27-idrem-trou"]], ["(a + b)(a − b)", ["diff", "diff2", "diffcarres"]], ["Repérer une erreur", ["erreur"]], ["Calcul mental, radicaux", ["mental", "racines"]]],
["(x + 5)², (x − 4)², (x + 5)(x − 5), aire d'un carré, compléter, erreur", "Identités avec coefficients, compléter un carré, erreur", "(2√2 − 5√3)(2√2 + 5√3), 51², (x + 6)² − (x − 2)², compléter"]);
own("factor", { 1: [old("factor", 1, ["carre"]), old("factor", 1, ["lettre", "nombre"]), old("factor", 1, ["erreur-id"]), old("factor", 1, ["diffcarres"]), old("factor", 1, ["maximal1"])],
2: [old("factor", 2, ["lettre2"]), old("factor", 2, ["carre2"]), old("factor", 2, ["parenthese"]), old("factor", 2, ["erreur-mise"]), old("factor", 2, ["diffcarres-inv", "diffcarres2"])],
3: [old("factor", 3, ["maximal-carre"]), old("factor", 3, ["maximal"]), old("factor", 3, ["binome-identite"]), old("factor", 3, ["cube"])] },
[["Facteur commun (ax + bx, ax² + bx, facteur entre parenthèses)", ["nombre", "lettre", "lettre2", "erreur-mise", "parenthese", "maximal1", "maximal", "cube"]], ["Identité a² − b²", ["diffcarres", "diffcarres2", "diffcarres-inv", "erreur-id", "binome-identite"]], ["Carré parfait (a ± b)²", ["carre", "carre2", "maximal-carre"]]],
["x² + 2x + 1, 4x² + 8x, x² − 16, erreur, 5x² − 45", "10x³ − 15x², 9x² − 6x + 1, facteur entre parenthèses, 36 − x², 9x² − 4", "3x² + 6x + 3, 3x² − 12, (x − 5)² − 4, x³ − 4x"]);

const axFrac = (lv) => () => { const a = pk(lv === 1 ? [3, 4, 6, 7, 9] : [-3, -4, -6, -8, 12]), b = R.nz(-20, 20); if (b % a === 0) return null;
return VF("Résous " + M(a + "x = " + b) + " (solution exacte, fraction acceptée).", b / a, M("x = \\frac{" + b + "}{" + a + "}" + (FrS(b, a) === "\\frac{" + b + "}{" + a + "}" ? "" : " = " + FrS(b, a))) + ".", "ax-frac", [], [TR(a / b, "On divise par " + a + " : x = " + b + "/" + a + "."), TR(b - a, "On divise, on ne soustrait pas.")]); };
const aSurX = (lv) => () => { const b = R.nz(-6, 6), s = R.nz(-9, 9), c = lv === 3 ? R.nz(-5, 5) : 0, a = b * s; if (lv > 1 && Math.abs(s) < 2) return null;
const X = c ? "x" + sg(c) : "x";
return V("Résous " + M("\\frac{" + a + "}{" + X + "} = " + b) + (c ? " (avec " + M("x \\neq " + -c) + ")" : " (avec " + M("x \\neq 0") + ")") + ".", s - c, (c ? M(X + " = \\frac{" + a + "}{" + b + "} = " + s) + ", donc " + M("x = " + (s - c)) : M("x = \\frac{" + a + "}{" + b + "} = " + s)) + ".", "a-sur-x", [], [TR(a * b, "On divise " + a + " par " + b + ", on ne multiplie pas."), TR(r6(b / a), "x = " + a + " ÷ " + b + ".")]); };
own("eq1", { 1: [old("eq1", 1, ["simple", "negatif"]), old("eq1", 1, ["deuxcotes", "fraction"]), axFrac(1), aSurX(1), old("eq1", 2, ["erreur"])],
2: [old("eq1", 2, ["parentheses"]), old("eq1", 2, ["carres-elimines"]), old("eq1", 2, ["decimaux"]), aSurX(2), axFrac(2), old("eq1", 2, ["erreur"])],
3: [old("eq1", 3, ["identites"]), old("eq1", 3, ["lit-*"]), old("eq1", 3, ["parametre"]), aSurX(3)] },
[["ax + b = cx + d (parenthèses, décimaux, carrés qui s'éliminent)", ["simple", "negatif", "deuxcotes", "fraction", "decimaux", "parentheses", "carres-elimines", "identites"]], ["ax = b, a/x = b (solution exacte)", ["ax-frac", "a-sur-x"]], ["Repérer une erreur", ["erreur"]], ["Équations littérales ou à paramètre", ["parametre", "lit-*"]]],
["−2x + 7 = 17, 8x − 3 = 3x − 43, 7x = −12, 42/x = 6, erreur", "Parenthèses, carrés qui s'éliminent, décimaux, a/x = b, erreur", "Identités, équations littérales, paramètre, a/(x + c) = b"]);
own("eq2fact", { 1: [old("eq2fact", 1, ["direct", "direct-plus"]), old("eq2fact", 1, ["direct-frac"]), old("eq2fact", 1, ["evidence"]), old("eq2fact", 1, ["diffcarres1"]), old("eq2fact", 2, ["carre-egal"])],
2: [old("eq2fact", 2, ["carre-parfait"]), old("eq2fact", 2, ["evidence-frac"]), old("eq2fact", 2, ["carre-egal"]), old("eq2fact", 1, ["direct-frac"])],
3: [old("eq2fact", 3, ["carre-desordre"]), old("eq2fact", 3, ["frac-coef"]), old("eq2fact", 3, ["facteur-commun"]), old("eq2fact", 3, ["carres-egaux"])] },
[["x² = a", ["direct", "direct-plus", "direct-frac", "frac-coef"]], ["Produit nul après factorisation", ["evidence", "evidence-frac", "diffcarres1", "facteur-commun", "carre-parfait", "carre-desordre"]], ["(A)² = k, (A)² = (B)²", ["carre-egal", "carres-egaux"]]],
["x² + 5 = 105, x² + 10 = −6, 9x² = 4, x² = −3x, x² − 25 = 0, (x + 7)² = 64", "x² − 4x + 4 = 0, 10t² − 4t = 0, (x + 7)² = 64, 16x² = 9", "3x² − 12x + 12 = 0, (x² − 78)/3 = 1, facteur commun, (5x + 18)² = (3x + 6)²"]);
own("ineq1", { 1: [old("ineq1", 1, ["entier"]), old("ineq1", 1, ["tester"]), old("ineq1", 1, ["ax-b"]), old("ineq1", 2, ["droite-graduee"])],
2: [old("ineq1", 2, ["coef-negatif"]), old("ineq1", 2, ["droite-graduee"]), old("ineq1", 2, ["deux-membres"]), old("ineq1", 1, ["entier"])],
3: [old("ineq1", 3, ["moyenne"]), old("ineq1", 3, ["tarifs"]), old("ineq1", 3, ["budget"]), old("ineq1", 2, ["deux-membres"]), old("ineq1", 2, ["droite-graduee"])] },
[["Tester une valeur, solutions entières", ["tester", "entier"]], ["Résoudre (coefficient négatif, deux membres)", ["ax-b", "coef-negatif", "deux-membres"]], ["Représenter les solutions (intervalle, droite graduée)", ["droite-graduee"]], ["Modéliser un problème par une inéquation", ["moyenne", "tarifs", "budget"]]],
["Plus petit entier solution, tester des valeurs, 2x < −4, droite graduée", "Coefficient négatif, deux membres, droite graduée, entier", "Moyenne visée, deux tarifs, budget"]);

own("formule", { 1: [old("formule", 1, ["duree", "force", "pression", "moyenne", "electricite", "vitesse", "perimetre"]), old("formule", 1, ["droite"]), old("formule", 2, ["erreur"]), old("formule", 2, ["milieu", "rectangle"])],
2: [old("formule", 2, ["acceleration", "chaleur", "gaz", "temperature"]), old("formule", 2, ["vitesse", "triangle"]), old("formule", 2, ["erreur"]), old("formule", 3, ["disque", "cone"])],
3: [old("formule", 3, ["sphere", "cinetique", "puissance"]), old("formule", 3, ["lentille", "pythagore", "chute"]), old("formule", 2, ["gaz", "chaleur", "temperature"]), old("formule", 2, ["erreur"])] },
[["Isoler dans un produit ou un quotient (d = vt, U = RI, p = F/S)", ["duree", "force", "pression", "moyenne", "electricite", "vitesse", "perimetre", "triangle", "gaz"]], ["Isoler dans une formule à plusieurs termes", ["droite", "acceleration", "chaleur", "milieu", "rectangle", "temperature"]], ["Avec un carré ou un inverse (racine, 1/f)", ["sphere", "cinetique", "puissance", "lentille", "cone", "pythagore", "chute", "disque"]], ["Repérer une erreur", ["erreur"]]],
["d = vt, U = RI, p = F/S, y = 3x + b, milieu, erreur", "v = u + at, Q = mc(f − i), A = bh/2, V = πr²h/3, erreur", "A = 4πr², K = mv²/2, 1/f = 1/p + 1/q, c² = a² + b², pV = nRT"]);
const PHYS = [["P = U \\times I", "la puissance électrique P (en W) d'un appareil branché sous U = 230 V", (I) => 230 * I, "I", "A", [2, 3, 5, 8, 10], (I) => "P = 230 \\times " + N(I)],
["E_c = \\frac{1}{2} m v^2", "l'énergie cinétique \\(E_c\\) (en J) d'un objet de masse m = 2 kg", (v) => v * v, "v", "m/s", [3, 4, 5, 6, 10], (v) => "E_c = \\frac{1}{2} \\times 2 \\times " + N(v) + "^2"],
["d = \\frac{1}{2} \\times 9{,}8 \\times t^2", "la distance d (en m) parcourue en chute libre", (t) => r6(4.9 * t * t), "t", "s", [1, 2, 3, 4], (t) => "d = 4{,}9 \\times " + N(t) + "^2"],
["P = m \\times g", "le poids P (en N) d'un objet sur Terre, avec g = 9,8 N/kg", (m) => r6(9.8 * m), "m", "kg", [2, 5, 12, 50, 65], (m) => "P = " + N(m) + " \\times 9{,}8"],
["R = \\frac{U}{I}", "la résistance R (en Ω) d'un conducteur sous U = 12 V", (I) => r6(12 / I), "I", "A", [0.5, 2, 3, 4], (I) => "R = \\frac{12}{" + N(I) + "}"]];
const phys10 = (lv) => () => { const [f, ctx, F, v, u, vals, S] = pk(PHYS), x = pk(vals); return V("On calcule " + ctx + " avec " + M(f) + ". Calcule-la pour " + M(v + " = " + N(x) + "\\ \\text{" + u + "}") + ".", F(x), M(S(x) + " = " + N(F(x))) + ".", "phys10", [GR("Remplace " + M(v) + " par " + M(N(x)) + " : calcule " + M(S(x)) + ".", F(x), M(S(x) + " = " + N(F(x))) + ".")], []); };




const vnQuot = (lv) => () => { const a = R.nz(-5, 5), b = R.nz(-7, 7), c = R.nz(-4, 4), d = R.nz(-6, 6), q = lv === 2 ? 1 : pk([2, 3, 4, 5]), p = lv === 2 ? R.nz(-6, 6) : R.nz(-7, 7);
if (gcd(p, q) !== 1 || Math.abs(a) === 1 && Math.abs(c) === 1) return null;
const num = a * p + b * q, den = c * p + d * q; if (!den || !num || Math.abs(num) === Math.abs(den) || a * d === b * c) return null;
const X = q === 1 ? String(p) : (p < 0 ? "-" : "") + Fr(Math.abs(p), q), XP = q === 1 ? NP(p) : "\\left(" + X + "\\right)", Ex = (t) => (a === 1 ? "" : a === -1 ? "-" : a) + t + sg(b), Dx = (t) => (c === 1 ? "" : c === -1 ? "-" : c) + t + sg(d);
return VF("Calcule " + M("A = \\dfrac{" + Ex("x") + "}{" + Dx("x") + "}") + " pour " + M("x = " + X) + " (fraction irréductible).", num / den,
M("A = \\dfrac{" + a + " \\times " + XP + sg(b) + "}{" + c + " \\times " + XP + sg(d) + "} = \\dfrac{" + FrS(num, q) + "}{" + FrS(den, q) + "} = " + FrS(num, den)) + ".", "vn-quot",
[GR("Numérateur : " + M(a + " \\times " + XP + sg(b)) + " = ? (fraction acceptée)", num / q, M(FrS(num, q)) + "."), GR("Dénominateur : " + M(c + " \\times " + XP + sg(d)) + " = ? (fraction acceptée)", den / q, M(FrS(den, q)) + ".")],
[TR(den / num, "C'est l'inverse : le numérateur reste en haut."), TR((a * p + b) / (c * p + d), q === 1 ? "Vérifie les signes." : "Multiplie bien " + M(a) + " par la fraction entière.")]); };
const vnRac = (lv) => () => { const b = pk([2, 3, 5, 6, 7]);
if (lv === 2) { const a = pk([2, 3, 4]), k = R.nz(-4, 4), c = R.nz(-20, 20), v = k * a * a * b + c; if (k === 1 || !v) return null;
return V("Calcule " + M((k === -1 ? "-" : k) + "x^2" + sg(c)) + " pour " + M("x = " + a + "\\sqrt{" + b + "}") + " (valeur exacte).", v, M("x^2 = (" + a + "\\sqrt{" + b + "})^2 = " + a * a + " \\times " + b + " = " + a * a * b) + ", donc " + M(k + " \\times " + a * a * b + sg(c) + " = " + v) + ".", "vn-rac",
[GR("Calcule " + M("(" + a + "\\sqrt{" + b + "})^2") + ".", a * a * b, M(a + "^2 \\times (\\sqrt{" + b + "})^2 = " + a * a + " \\times " + b + " = " + a * a * b) + ".")], [TR(k * a * b + c, "Le carré porte aussi sur " + a + " : " + M("(" + a + "\\sqrt{" + b + "})^2 = " + a + "^2 \\times " + b) + "."), TR(k * 2 * a * b + c, "(a√b)² = a² × b, pas 2a × b.")]); }
const a = R.nz(-3, 3), c = R.nz(-9, 9), v = b - a * a + c; if (v === 0 && R.rand() < 0.6) return null;
const X = (a < 0 ? "-" : "") + Math.abs(a) + " + \\sqrt{" + b + "}";
return V("Calcule " + M("x^2" + sg(-2 * a) + "x" + sg(c)) + " pour " + M("x = " + X) + " (valeur exacte).", v,
M("x^2 = (" + X + ")^2 = " + (a * a + b) + sg(2 * a) + "\\sqrt{" + b + "}") + " et " + M((-2 * a) + "x = " + (-2 * a * a) + sg(-2 * a) + "\\sqrt{" + b + "}") + " : les radicaux s'éliminent, " + M((a * a + b) + sg(-2 * a * a) + sg(c) + " = " + v) + ".", "vn-rac",
[GR("Développe " + M("(" + X + ")^2 = p" + sg(2 * a) + "\\sqrt{" + b + "}") + " : que vaut " + M("p") + " ?", a * a + b, M((a < 0 ? "(" + a + ")" : a) + "^2 + (\\sqrt{" + b + "})^2 = " + (a * a + b)) + "."), GR("Développe " + M((-2 * a) + "(" + X + ") = q" + sg(-2 * a) + "\\sqrt{" + b + "}") + " : que vaut " + M("q") + " ?", -2 * a * a, M(NP(-2 * a) + " \\times " + NP(a) + " = " + (-2 * a * a)) + ".")],
[TR(a * a + b - 2 * a * a + c + 2 * a * a, "N'oublie pas le terme " + M((-2 * a) + "x") + "."), TR(a * a + c - 2 * a * a, "(√" + b + ")² = " + b + " : ce terme compte aussi.")]); };
const vnPi = (lv) => () => { const t = lv === 2 ? pk([0, 1]) : pk([2, 3]);
if (t === 0) { const r = ri(2, 6), h = ri(3, 10), dia = R.rand() < 0.5, k = r * r * h;
return V("Un cylindre a pour " + (dia ? "diamètre " + M(2 * r + U("cm")) : "rayon " + M(r + U("cm"))) + " et pour hauteur " + M(h + U("cm")) + ". Son volume est " + M("V = \\pi r^2 h") + ". Écris-le sous la forme " + M("k\\pi\\ \\text{cm}^3") + " : que vaut " + M("k") + " ?", k,
(dia ? "Le rayon vaut " + M(2 * r + " \\div 2 = " + r) + " cm ; " : "") + M("V = \\pi \\times " + r + "^2 \\times " + h + " = " + k + "\\pi") + " cm³.", "vn-pi", dia ? [GR("Rayon (cm) ?", r, M(2 * r + " \\div 2 = " + r) + "."), GR("Calcule " + M(r + "^2 \\times " + h) + ".", k, k + ".")] : [GR("Calcule " + M(r + "^2") + ".", r * r, r * r + "."), GR("Calcule " + M(r * r + " \\times " + h) + ".", k, k + ".")],
[TR(4 * k, "Le diamètre n'est pas le rayon : divise-le par 2."), TR(2 * r * h, "Le rayon est au carré.")].filter((x) => dia || x.v !== 4 * k)); }
if (t === 1) { const r = ri(2, 6), h = 3 * ri(1, 4), k = (r * r * h) / 3;
return V("Un cône a pour rayon " + M(r + U("cm")) + " et pour hauteur " + M(h + U("cm")) + ". Son volume est " + M("V = \\frac{1}{3}\\pi r^2 h") + ". Écris-le sous la forme " + M("k\\pi\\ \\text{cm}^3") + " : que vaut " + M("k") + " ?", k,
M("V = \\frac{1}{3} \\times \\pi \\times " + r + "^2 \\times " + h + " = \\frac{" + r * r * h + "}{3}\\pi = " + k + "\\pi") + " cm³.", "vn-pi", [GR("Calcule " + M(r + "^2 \\times " + h) + ".", r * r * h, r * r * h + "."), GR("Divise par 3.", k, M(r * r * h + " \\div 3 = " + k) + ".")], [TR(r * r * h, "N'oublie pas le facteur 1/3 du cône."), TR(2 * r * h / 3, "Le rayon est au carré.")]); }
if (t === 2) { const r = pk([3, 6, 9]), k = (4 * r ** 3) / 3;
return V("Une boule a pour rayon " + M(r + U("cm")) + ". Son volume est " + M("V = \\frac{4}{3}\\pi r^3") + ". Écris-le sous la forme " + M("k\\pi\\ \\text{cm}^3") + " : que vaut " + M("k") + " ?", k,
M("V = \\frac{4}{3} \\times \\pi \\times " + r + "^3 = \\frac{4 \\times " + r ** 3 + "}{3}\\pi = " + k + "\\pi") + " cm³.", "vn-pi", [GR("Calcule " + M(r + "^3") + ".", r ** 3, r ** 3 + "."), GR("Calcule " + M("\\frac{4}{3} \\times " + r ** 3) + ".", k, k + ".")], [TR(4 * r * r / 3 * 1, "C'est r³, pas r²."), TR(r ** 3, "N'oublie pas le facteur 4/3.")].filter((x) => x.v !== k)); }
const r = pk([3, 6]), h = ri(2, 8), k = r * r * h + (2 * r ** 3) / 3;
return V("Un silo est formé d'un cylindre de rayon " + M(r + U("m")) + " et de hauteur " + M(h + U("m")) + ", surmonté d'une demi-boule de même rayon. Écris son volume sous la forme " + M("k\\pi\\ \\text{m}^3") + " (cylindre : " + M("\\pi r^2 h") + " ; boule : " + M("\\frac{4}{3}\\pi r^3") + ") : que vaut " + M("k") + " ?", k,
M("V = \\pi \\times " + r + "^2 \\times " + h + " + \\frac{1}{2} \\times \\frac{4}{3}\\pi \\times " + r + "^3 = " + r * r * h + "\\pi + " + (2 * r ** 3) / 3 + "\\pi = " + k + "\\pi") + " m³.", "vn-pi",
[GR("Volume du cylindre : " + M("k_1\\pi") + ", que vaut " + M("k_1") + " ?", r * r * h, M(r + "^2 \\times " + h + " = " + r * r * h) + "."), GR("Volume de la demi-boule : " + M("k_2\\pi") + ", que vaut " + M("k_2") + " ?", (2 * r ** 3) / 3, M("\\frac{1}{2} \\times \\frac{4}{3} \\times " + r ** 3 + " = " + (2 * r ** 3) / 3) + ".")],
[TR(r * r * h + (4 * r ** 3) / 3, "C'est une DEMI-boule : divise le volume de la boule par 2.")]); };
const SCIF = [
(lv) => { const m = pk([1, 2, 3, 4, 5]), e = -ri(1, 3); return ["L'énergie de masse d'un objet est " + M("E = m c^2") + " (E en J), avec " + M("c = 3 \\times 10^{8}") + " m/s. Calcule-la pour " + M("m = " + m + " \\times " + P10(e)) + " kg.", m * 9 * Math.pow(10, 16 + e), [["Nombre devant la puissance de 10 : " + M(m + " \\times 9"), m * 9], ["Exposant de 10 avant de ramener le nombre entre 1 et 10 : " + M("16 + (" + e + ")"), 16 + e]]]; },
(lv) => { const [o, dm, de] = pk([["le Soleil", 1.5, 11], ["la Lune", 3.9, 8], ["Mars (au plus près)", 7.8, 10], ["Jupiter (au plus près)", 6.3, 11]]); return ["La lumière va à " + M("c = 3 \\times 10^{8}") + " m/s. Elle met " + M("t = \\dfrac{d}{c}") + " secondes pour nous venir de " + o + ", à " + M("d = " + N(dm) + " \\times " + P10(de)) + " m. Calcule " + M("t") + ".", (dm / 3) * Math.pow(10, de - 8), [["Nombre devant la puissance de 10 : " + M(N(dm) + " \\div 3"), r6(dm / 3)], ["Exposant de 10 : " + M(de + " - 8"), de - 8]]]; },
(lv) => { const g = pk([150, 210, 240, 300]); return ["Un verre contient " + g + " g d'eau ; une molécule d'eau a une masse d'environ " + M("3 \\times 10^{-23}") + " g. Le nombre de molécules est " + M("N = \\dfrac{\\text{masse d'eau}}{\\text{masse d'une molécule}}") + ". Calcule " + M("N") + ".", (g / 3) * 1e23, [["Nombre devant la puissance de 10 : " + M(g + " \\div 3"), r6(g / 3)], ["Exposant de 10 : " + M("0 - (-23)"), 23]]]; },
(lv) => { const d = pk([2, 4, 5, 8]), m = pk([6, 7]); return ["La masse volumique de l'or est " + M("\\rho = 1{,}9 \\times 10^{4}") + " kg/m³. Une pépite a un volume " + M("V = " + d + " \\times 10^{-" + m + "}") + " m³. Sa masse est " + M("m = \\rho V") + " (en kg). Calcule " + M("m") + ".", 1.9 * d * Math.pow(10, 4 - m), [["Nombre devant la puissance de 10 : " + M("1{,}9 \\times " + d), r6(1.9 * d)], ["Exposant de 10 : " + M("4 - " + m), 4 - m]]]; }];
const vnSci = (lv) => () => { const f = lv === 2 ? pk(SCIF.slice(0, 2)) : pk(SCIF.slice(1)), [txt, v, steps] = f(lv), n = nOf(v), S = SCIT(r6(Number(v.toPrecision(4))));
return V(txt + " Écris le résultat " + M("a \\times 10^{n}") + " avec " + M("1 \\le a < 10") + " : que vaut " + M("n") + " ?", n,
steps.map(([lab, x]) => lab + " = " + D(x)).join(" ; ") + " ; donc le résultat vaut " + M(S) + " et " + M("n = " + n) + ".", "vn-sci",
steps.map(([lab, x]) => GR(lab + " = ?", x, D(x) + ".")), [TR(steps[1][1], "Ramène le nombre devant la puissance de 10 entre 1 et 10 : " + M(S) + ".")].filter((t) => t.v !== n)); };
own("valnum", { 1: [old("valnum", 1, ["lin", "quot-rel", "paren-rel"]), old("valnum", 1, ["poly"]), old("valnum", 1, ["perim", "aire"]), phys10(1)],
2: [old("valnum", 3, ["frac"]), vnQuot(2), vnRac(2), vnPi(2), vnSci(2)],
3: [vnQuot(3), vnRac(3), vnPi(3), vnSci(3)] },
[["Substituer dans une expression littérale (relatifs, fractions)", ["lin", "quot-rel", "paren-rel", "poly", "frac", "vn-quot"]], ["Valeurs exactes avec des radicaux", ["vn-rac"]], ["Formules de géométrie (valeurs exactes en π)", ["perim", "aire", "vn-pi"]], ["Formules d'autres disciplines, puissances de 10", ["phys10", "vn-sci"]]],
["6 − 2x pour x = −2, 3x² − 6x pour x = −3, périmètre d'un rectangle, P = UI", "x = −3/2, quotient pour x entier, x = 2√3, cylindre ou cône en kπ, E = mc²", "Quotient pour x fractionnaire, x = 1 + √2, boule et silo en kπ, lumière du Soleil, molécules, pépite d'or"]);



const GRP = [["des élèves d'un lycée", "élèves", "sont internes"], ["des adhérents d'un club", "adhérents", "font de la compétition"], ["des habitants d'un village", "habitants", "ont plus de 60 ans"], ["des spectateurs d'un concert", "spectateurs", "sont venus en train"]];
const pcPartie = (lv) => () => { const [g, w, v] = pk(GRP), p = pk(lv === 1 ? [10, 20, 25, 50, 75] : lv === 2 ? [12, 15, 35, 45, 64] : [2.5, 12.5, 17.5, 37.5]), T = pk(lv === 1 ? [40, 80, 120, 200, 360] : [240, 360, 480, 520, 840, 1200]), x = r6((p * T) / 100); if (!Number.isInteger(x)) return null;
return V(M(PC(p)) + " " + g + " " + v + ". Il y a " + M(N(T)) + " " + w + " en tout. Combien d'entre eux " + v + " ?", x, M(PC(p) + " \\text{ de } " + N(T) + " = \\frac{" + N(p) + "}{100} \\times " + N(T) + " = " + N(x)) + ".", "pc-partie",
[GR("Proportion en écriture décimale ?", p / 100, M(N(p / 100)) + ".")], [TR(r6(T / p), "On multiplie le total par la proportion " + N(p / 100).replace("{,}", ",") + ".")]); };
const pcProp = (lv) => () => { const T = pk([20, 25, 40, 50, 80, 125, 200, 250]), p = pk(lv === 1 ? [10, 20, 30, 40, 60, 75, 80] : [12, 28, 36, 44, 52, 64, 88]), x = r6((p * T) / 100); if (!Number.isInteger(x) || x === 0) return null; const [g, w] = pk(GRP);
const t = lv === 3 ? 2 : pk([0, 1]);
if (t === 0) return V("Dans un groupe de " + M(N(T)) + " " + w + ", " + M(N(x)) + " ont répondu « oui ». Quelle proportion (en %) cela représente-t-il ?", p, M("\\frac{" + N(x) + "}{" + N(T) + "} = " + N(p / 100) + " = " + PC(p)) + ".", "pc-prop", [GR("Proportion en écriture décimale ?", p / 100, M(N(p / 100)) + ".")], [TR(r6(T / x), "La proportion est partie ÷ total, pas total ÷ partie."), TR(p / 100, "Donne la proportion en %, pas en écriture décimale.")]);
if (t === 1) return VF("Dans un groupe de " + M(N(T)) + " " + w + ", " + M(N(x)) + " ont répondu « oui ». Écris cette proportion sous forme de fraction irréductible.", x / T, M("\\frac{" + N(x) + "}{" + N(T) + "} = " + FrS(x, T)) + ".", "pc-prop", [GR("Plus grand diviseur commun de " + x + " et " + T + " ?", gcd(x, T), gcd(x, T) + ".")], [TR(T / x, "Partie sur total.")]);
const a = pk([0.4, 0.6, 0.25, 0.75]), b = pk([0.3, 0.5, 0.2]); return V("Dans un lycée, " + M(PC(r6(a * 100))) + " des élèves sont en seconde, et " + M(PC(r6(b * 100))) + " des élèves de seconde font de l'allemand. Quelle proportion (en %) des élèves du lycée sont en seconde et font de l'allemand ?", r6(a * b * 100), "Proportion d'une proportion : " + M(N(a) + " \\times " + N(b) + " = " + N(r6(a * b)) + " = " + PC(r6(a * b * 100))) + ".", "pc-prop-prop", [GR("Proportion d'une proportion : on multiplie. " + M(N(a) + " \\times " + N(b)) + " = ?", r6(a * b), M(N(r6(a * b))) + ".")], [TR(r6((a + b) * 100), "Les proportions se multiplient, elles ne s'additionnent pas.")]); };
const pcTout = (lv) => () => { const p = pk(lv === 1 ? [10, 20, 25, 50] : [12, 15, 30, 35, 40, 60]), T = pk([60, 80, 120, 140, 200, 240, 300]), x = r6((p * T) / 100); if (!Number.isInteger(x)) return null;
return V("Les " + M(N(x)) + " élèves qui font du latin représentent " + M(PC(p)) + " des élèves de seconde d'un lycée. Combien d'élèves de seconde y a-t-il ?", T, M(N(p / 100) + " \\times T = " + N(x)) + ", donc " + M("T = " + N(x) + " \\div " + N(p / 100) + " = " + N(T)) + ".", "pc-tout",
[GR("Combien d'élèves représente 1 % ?", r6(x / p), M(N(x) + " \\div " + p + " = " + N(r6(x / p))) + ".")], [TR(r6((x * p) / 100), "Ici on connaît la partie : on cherche le tout, on divise par la proportion.")]); };


const MIX = [["élèves d'un lycée", "filles", "garçons", "font partie de l'association sportive"], ["salariés d'une entreprise", "cadres", "employés", "viennent au travail à vélo"], ["spectateurs d'un festival", "Lyonnais", "visiteurs venus d'ailleurs", "ont acheté un pass trois jours"], ["adhérents d'une médiathèque", "adultes", "jeunes", "empruntent des BD"]];
const pcMix = (lv) => () => { const [pop, A, B, act] = pk(MIX), a = pk([40, 45, 55, 60, 70]), pa = pk([10, 20, 25, 30, 40]), pb = pk([15, 35, 45, 50, 60]); if (pa === pb) return null;
const tot = r6((a * pa + (100 - a) * pb) / 100); if (!Number.isInteger(lv === 2 ? r6(tot * 10) : tot)) return null;
if (lv === 2) return V("Parmi les " + pop + ", " + M(PC(a)) + " sont des " + A + " et les autres des " + B + ". " + M(PC(pa)) + " des " + A + " et " + M(PC(pb)) + " des " + B + " " + act + ". Quelle proportion (en %) de l'ensemble " + act + " ?", tot,
M(N(a / 100) + " \\times " + N(pa / 100) + " + " + N((100 - a) / 100) + " \\times " + N(pb / 100) + " = " + N(tot / 100) + " = " + PC(tot)) + ".", "pc-mix",
[GR("Part de l'ensemble formée des " + A + " qui " + act + " (en %) ?", r6((a * pa) / 100), M(N(a / 100) + " \\times " + PC(pa) + " = " + PC(r6((a * pa) / 100))) + "."), GR("Même chose pour les " + B + " (en %) ?", r6(((100 - a) * pb) / 100), M(N((100 - a) / 100) + " \\times " + PC(pb) + " = " + PC(r6(((100 - a) * pb) / 100))) + ".")],
[TR((pa + pb) / 2, "Les deux groupes n'ont pas le même effectif : pondère par leurs proportions."), TR(pa + pb, "On n'additionne pas des pourcentages de groupes différents.")]);
return V("Parmi les " + pop + ", " + M(PC(a)) + " sont des " + A + " et les autres des " + B + ". En tout, " + M(PC(tot)) + " de l'ensemble " + act + ", dont " + M(PC(pa)) + " des " + A + ". Quel pourcentage des " + B + " " + act + " ?", pb,
M(N(a / 100) + " \\times " + N(pa / 100) + " + " + N((100 - a) / 100) + " \\times p = " + N(tot / 100)) + " donne " + M("p = \\dfrac{" + N(tot / 100) + " - " + N(r6((a * pa) / 10000)) + "}{" + N((100 - a) / 100) + "} = " + N(pb / 100)) + ", soit " + M(PC(pb)) + ".", "pc-mix-inv",
[GR("Part de l'ensemble formée des " + A + " qui " + act + " (en %) : " + M(PC(pa) + " \\times " + PC(a)) + " = ?", r6((a * pa) / 100), PC(r6((a * pa) / 100)) + "."), GR("Il reste " + M(PC(r6(tot - (a * pa) / 100))) + " de l'ensemble pour les " + B + ", qui font " + M(PC(100 - a)) + " de l'ensemble. Proportion parmi les " + B + " (en %) ?", pb, M(Fr(N(r6(tot - (a * pa) / 100)), 100 - a) + " = " + PC(pb)) + ".")],
[TR(r6(tot - pa), "On ne soustrait pas des pourcentages de groupes différents."), TR(r6(tot - (a * pa) / 100), "C'est une proportion de l'ensemble : divise par la part des " + B + ".")]); };
own("pct", { 1: [pcPartie(1), pcProp(1), pcTout(1), gen("pct", 1, "pc-evol"), old("pct", 1, ["erreur"])],
2: [pcProp(3), pcTout(2), pcMix(2), gen("pct", 3, "pc-depart"), old("pct", 2, ["erreur"])],
3: [pcMix(3), pcMix(2), pcTout(3), gen("pct", 3, "pc-depart"), pcPartie(3)] },
[["Appliquer une proportion (partie connaissant le tout)", ["pc-partie", "pc-evol"]], ["Calculer et exprimer une proportion (décimal, fraction, %)", ["pc-prop", "pc-prop-prop"]], ["Proportions de proportions, réunion de deux groupes", ["pc-mix", "pc-mix-inv"]], ["Retrouver le tout connaissant une partie", ["pc-tout", "pc-depart"]], ["Repérer une erreur", ["erreur"]]],
["25 % de 120, proportion en %, le tout connaissant une partie, baisse de 30 %, erreur", "Proportion d'une proportion, le tout, deux groupes réunis, prix de départ, erreur", "Proportion manquante d'un groupe, deux groupes réunis, le tout, prix de départ, 12,5 % d'un effectif"]);

own("tauxevol", { 1: [old("tauxevol", 1, ["cm-vers-taux"]), old("tauxevol", 1, ["taux-vers-cm"]), old("tauxevol", 1, ["quotient", "difference"]), old("tauxevol", 1, ["taux-deux-valeurs"]), old("tauxevol", 2, ["successives"])],
2: [old("tauxevol", 2, ["pourcentage-de-pourcentage"]), old("tauxevol", 2, ["valeur-initiale"]), old("tauxevol", 2, ["successives"]), old("tauxevol", 1, ["taux-deux-valeurs"])],
3: [old("tauxevol", 3, ["reciproque"]), old("tauxevol", 3, ["repetees"]), old("tauxevol", 3, ["taux-inconnu"]), old("tauxevol", 2, ["valeur-initiale"])] },
[["Coefficient multiplicateur ; valeur initiale ou finale", ["cm-vers-taux", "taux-vers-cm", "valeur-initiale"]], ["Taux d'évolution entre deux valeurs ; variation absolue", ["quotient", "taux-deux-valeurs", "difference"]], ["Évolutions successives ; pourcentage de pourcentage", ["successives", "repetees", "taux-inconnu", "pourcentage-de-pourcentage"]], ["Taux réciproque", ["reciproque"]]],
["× 1,04 = + 4 %, − 6 % = × 0,94, taux entre deux valeurs, évolutions successives", "Pourcentage de pourcentage, valeur avant une baisse, taux global", "Taux réciproque, évolutions répétées, taux inconnu, valeur initiale"]);

own("compdiff", { 1: [old("compdiff", 1, ["diff-identite"]), old("compdiff", 1, ["quotient-puissances"]), old("compdiff", 1, ["diff-fractions"]), old("compdiff", 2, ["quotient-ventes", "quotient-villes", "quotient-visites"]), old("compdiff", 2, ["racines-carres"])],
2: [old("compdiff", 2, ["diff-carre"]), old("compdiff", 2, ["racines-carres"]), old("compdiff", 2, ["quotient-ventes"]), old("compdiff", 2, ["quotient-villes", "quotient-visites"])],
3: [old("compdiff", 3, ["grandes-puissances"]), old("compdiff", 3, ["evolutions"]), old("compdiff", 3, ["diff-fractions-n"]), old("compdiff", 2, ["diff-carre"])] },
[["Comparer par la différence", ["diff-identite", "diff-fractions", "diff-carre", "diff-fractions-n"]], ["Comparer par le quotient (nombres positifs)", ["quotient-puissances", "quotient-ventes", "quotient-villes", "quotient-visites", "grandes-puissances"]], ["Comparer des racines carrées, des évolutions", ["racines-carres", "evolutions"]]],
["A − B pour une identité, quotient de puissances, différence de fractions, rapport de ventes", "(x − k)², racines par leurs carrés, rapports (ventes, villes, visites)", "3⁴⁰ et 2⁶⁰, + 25 % puis − 25 %, différence de fractions en n"]);

const PAR = [["2n + 3", "impair", "2n + 3 = 2(n + 1) + 1"], ["n^2 + n", "pair", "n^2 + n = n(n + 1) : produit de deux entiers consécutifs, dont l'un est pair"], ["4n + 6", "pair", "4n + 6 = 2(2n + 3)"], ["3n + 1", "dépend", "pour n = 1, 3n + 1 = 4 est pair ; pour n = 2, 3n + 1 = 7 est impair"], ["(2n + 1)^2", "impair", "(2n + 1)^2 = 4n^2 + 4n + 1 = 2(2n^2 + 2n) + 1"], ["n(n + 1)(n + 2)", "pair", "parmi trois entiers consécutifs, au moins un est pair"], ["2n + 2n + 1", "impair", "2n + 2n + 1 = 2(2n) + 1"], ["5n", "dépend", "5 × 1 = 5 est impair, 5 × 2 = 10 est pair"]];
const pairImpair = (lv) => () => { const L = lv === 1 ? PAR.filter((x) => /^2n|^4n|^5n|^3n/.test(x[0])) : PAR.filter((x) => !/^2n \+ 3|^4n/.test(x[0])), [e, r, why] = pk(L);
return choose("Soit " + M("n") + " un nombre entier. Le nombre " + M(e) + " est…", [["toujours pair", r === "pair"], ["toujours impair", r === "impair"], ["pair ou impair selon la valeur de " + M("n"), r === "dépend"]], M(why.split(" : ")[0]) + (why.includes(" : ") ? " : " + why.split(" : ")[1] : "") + ".", "pair-impair"); };
const consec = (lv) => () => { const k = lv === 1 ? 3 : pk([3, 5]), n = ri(lv === 1 ? 8 : 20, lv === 1 ? 40 : 120), S = k * n + (k * (k - 1)) / 2, imp = lv === 3;
if (imp) { const m = ri(5, 40), S2 = 3 * (2 * m + 1) + 6; return V("La somme de trois nombres impairs consécutifs vaut " + M(S2) + ". Quel est le plus petit ?", 2 * m + 1, "Trois impairs consécutifs : " + M("2k + 1") + ", " + M("2k + 3") + ", " + M("2k + 5") + " ; leur somme " + M("6k + 9 = " + S2) + " donne " + M("k = " + m) + " : le plus petit est " + (2 * m + 1) + ".", "consecutifs", [GR("Nombre du milieu ?", S2 / 3, M(S2 + " \\div 3 = " + S2 / 3) + "."), GR("Plus petit (le milieu moins 2) ?", 2 * m + 1, M(S2 / 3 + " - 2 = " + (2 * m + 1)) + ".")], [TR(S2 / 3, "C'est le nombre du milieu.")]); }
return V("La somme de " + k + " nombres entiers consécutifs vaut " + M(S) + ". Quel est le plus petit de ces nombres ?", n, "Avec " + M("n, n + 1, \\ldots") + " : " + M(k + "n + " + (k * (k - 1)) / 2 + " = " + S) + ", donc " + M("n = " + n) + ".", "consecutifs", [GR("Nombre du milieu ?", n + (k - 1) / 2, M(S + " \\div " + k + " = " + (n + (k - 1) / 2)) + ".")], [TR(S / k, "C'est le nombre du milieu, pas le plus petit.")]); };
const partage10 = (lv) => () => { const g = pk(lv === 2 ? [6, 8, 9, 12] : [14, 15, 18, 24]), [a, b] = pk([[5, 7], [4, 9], [7, 8], [3, 10], [11, 6]]), A = a * g, B = b * g;
return V("Un fleuriste a " + A + " roses et " + B + " tulipes. Il veut faire le plus grand nombre possible de bouquets identiques en utilisant toutes les fleurs. Combien de bouquets ?", g, "Le nombre de bouquets divise " + A + " et " + B + " : c'est leur plus grand diviseur commun, " + M(A + " = " + fac(A)) + ", " + M(B + " = " + fac(B)) + ", donc " + g + " bouquets (" + a + " roses et " + b + " tulipes chacun).", "partage10", [GR("Décompose : " + M(A + " = " + fac(A)) + " et " + M(B + " = " + fac(B)) + ". Produit des facteurs communs ?", g, g + ".")], [TR(A * B / g, "On partage : c'est un diviseur commun, pas un multiple.")]); };
const periodique10 = (lv) => () => { const [a, b] = pk(lv === 1 ? [[4, 6], [6, 8], [10, 15], [6, 9]] : [[12, 18], [15, 20], [18, 24], [24, 36], [21, 28]]), L = lcm(a, b);
return V("Deux phares s'allument ensemble à minuit. L'un s'allume toutes les " + a + " secondes, l'autre toutes les " + b + " secondes. Au bout de combien de secondes s'allumeront-ils de nouveau ensemble ?", L, "Il faut un multiple commun de " + a + " et " + b + ", le plus petit : " + L + " s.", "periodique10", [GR("Multiples de " + b + " : " + [1, 2, 3, 4].map((i) => b * i).join(", ") + "… Le premier qui est aussi multiple de " + a + " ?", L, L + ".")], [TR(a * b, "C'est un multiple commun, mais pas le plus petit."), TR(gcd(a, b), "On cherche un multiple commun.")]); };



const PREUVE = { 2: [["n + (n + 1) + (n + 2)", 3, "n + (n + 1) + (n + 2) = 3n + 3 = 3(n + 1)", "somme de trois entiers consécutifs"], ["(n - 2) + (n - 1) + n + (n + 1) + (n + 2)", 5, "la somme vaut 5n", "somme de cinq entiers consécutifs"],
["(2n + 1) + (2n + 3)", 4, "(2n + 1) + (2n + 3) = 4n + 4 = 4(n + 1)", "somme de deux impairs consécutifs"], ["(n + 1)^2 - (n - 1)^2", 4, "(n + 1)^2 - (n - 1)^2 = 4n", "différence de deux carrés"]],
3: [["(2n + 1)^2 - 1", 8, "(2n + 1)^2 - 1 = 4n^2 + 4n = 4n(n + 1) et n(n + 1) est pair (deux entiers consécutifs)", "carré d'un impair moins 1"], ["n(n + 1)(n + 2)", 6, "parmi trois entiers consécutifs, l'un est pair et l'un est multiple de 3", "produit de trois entiers consécutifs"],
["(2n + 1) + (2n + 3) + (2n + 5)", 3, "la somme vaut 6n + 9 = 3(2n + 3)", "somme de trois impairs consécutifs"], ["(n + 3)^2 - (n + 1)^2", 4, "(n + 3)^2 - (n + 1)^2 = 4n + 8 = 4(n + 2)", "différence de deux carrés"]] };
const mdPreuve = (lv) => () => { const [e, k, why, lab] = pk(PREUVE[lv]), o = lv === 2 ? [k, 2 * k, k + 1].filter((x, i, a) => a.indexOf(x) === i) : [k, 2 * k, k % 2 ? 3 * k : k / 2];
return choose("Soit " + M("n") + " un entier. Quel est le plus grand des nombres proposés dont " + M(e) + " (" + lab + ") est TOUJOURS un multiple ?", sh(o.map((x) => [M(x), x === k, x > k ? "Essaie avec " + M("n = 1") + " : ce n'est pas toujours un multiple de " + x + "." : "C'est vrai, mais il y a mieux."])), M(why.split(" et ")[0]) + (why.includes(" et ") ? " et " + why.split(" et ").slice(1).join(" et ") : "") + " : c'est toujours un multiple de " + k + ".", "md-preuve"); };
const PRI = [7, 11, 13, 17, 19, 23, 29, 31];
const isPr = (n) => { for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return n > 1; };
const mdPremier = (lv) => () => { const prime = R.rand() < 0.3; let n, p;
if (prime) { const L = []; for (let x = lv === 2 ? 101 : 211; x < (lv === 2 ? 200 : 400); x++) if (isPr(x)) L.push(x); n = pk(L); p = n; }
else { const a = pk(lv === 2 ? [7, 11, 13] : [13, 17, 19]), b = pk(PRI.filter((x) => x >= a && x <= (lv === 2 ? 17 : 31))); n = a * b; p = a; }
const r = Math.floor(Math.sqrt(n));
return V("Le nombre " + M(n) + " est-il premier ? Donne son plus petit diviseur premier (si " + M(n) + " est premier, tape " + M(n) + ").", p,
"On teste les nombres premiers jusqu'à " + M("\\sqrt{" + n + "} \\approx " + N(r6(Math.round(Math.sqrt(n) * 10) / 10))) + " : " + (prime ? "aucun ne divise " + n + ", donc " + n + " est premier." : M(n + " = " + p + " \\times " + n / p) + " : il n'est pas premier, son plus petit diviseur premier est " + p + "."), "md-premier",
[GR("Jusqu'à quel entier faut-il tester les diviseurs (partie entière de " + M("\\sqrt{" + n + "}") + ") ?", r, M(r + "^2 = " + r * r + " \\le " + n + " < " + (r + 1) * (r + 1)) + ".")], [TR(prime ? 1 : n, prime ? "1 n'est pas premier ; si le nombre est premier, tape-le." : "Il a un diviseur plus petit : teste 7, 11, 13…")].concat(prime ? [] : [TR(n / p, "C'est un diviseur, mais pas le plus petit.")])); };
const mdCarre = () => () => { const k = pk([2, 3, 5, 6, 7, 10]), s = pk([2, 3, 4, 5, 6]), n = k * s * s; if (n < 40 || n > 600) return null;
return V("Par quel plus petit entier positif faut-il multiplier " + M(n) + " pour obtenir le carré d'un entier ?", k, M(n + " = " + fac(n)) + " : il faut que chaque exposant soit pair, on multiplie par " + M(k) + " : " + M(n + " \\times " + k + " = " + n * k + " = " + s * k + "^2") + ".", "md-carre",
[GR("Décompose " + M(n) + " en facteurs premiers. Quel est le produit des facteurs premiers dont l'exposant est impair ?", k, M(n + " = " + fac(n)) + ".")], [TR(n, "On cherche le PLUS PETIT entier."), TR(s, "Regarde les exposants impairs de la décomposition.")]); };
own("multdiv", { 1: [gen("multdiv", 1, "plus-petit-multiple", /multiple/), gen("multdiv", 2, "diviseurs", /diviseurs/), pairImpair(1), consec(1), periodique10(1)],
2: [mdPreuve(2), mdPremier(2), pairImpair(2), consec(2), partage10(2)],
3: [mdPreuve(3), mdPremier(3), mdCarre(), pairImpair(3), consec(3), periodique10(3)] },
[["Multiples et diviseurs, nombres premiers", ["diviseurs", "plus-petit-multiple", "md-premier", "md-carre"]], ["Pair, impair, multiple : justifier par le calcul littéral", ["pair-impair", "consecutifs", "md-preuve"]], ["Problèmes (partages, phénomènes périodiques)", ["partage10", "periodique10"]]],
["Nombre de diviseurs, 2n + 3 pair ou impair, trois entiers consécutifs, deux phares", "Somme d'entiers consécutifs multiple de 3, 221 premier ?, n² + n toujours pair, bouquets", "(2n + 1)² − 1 multiple de 8, nombre premier, rendre un carré, bouquets, phares, trois impairs consécutifs"]);

const enc10 = (lv) => () => { const t = pk(lv === 1 ? [0, 1] : [1, 2]), n = lv === 1 ? 1 : 2, P = Math.pow(10, n);
let v, nom; if (t === 0) { const d = pk([3, 7, 9, 11]), a = ri(1, d * 3); if (a % d === 0) return null; v = a / d; nom = M(Fr(a, d)); } else if (t === 1) { const k = pk([2, 3, 5, 6, 7, 10, 11, 13]); v = Math.sqrt(k); nom = M("\\sqrt{" + k + "}"); } else { v = Math.PI * pk([1, 2, 3]); nom = M(v === Math.PI ? "\\pi" : (v / Math.PI) + "\\pi"); }
const lo = Math.floor(v * P) / P, hi = r6(lo + 1 / P), bs = pk([0, 1]);
return V("Donne un encadrement de " + nom + " d'amplitude " + M(N(1 / P)) + " par deux décimaux : " + M("a \\le x \\le b") + ". Quelle est la borne " + (bs ? "supérieure " + M("b") : "inférieure " + M("a")) + " ?", bs ? hi : lo, nom + " ≈ " + M(N(r6(Math.round(v * 1e5) / 1e5))) + " : " + M(N(lo) + " \\le x \\le " + N(hi)) + ".", "enc10", [], [TR(Math.round(v * P) / P === (bs ? hi : lo) ? (bs ? lo : hi) : Math.round(v * P) / P, "On encadre, on n'arrondit pas.")]); };
const arr10 = (lv) => () => { const v = r6(ri(10000, 99999) / (lv === 1 ? 1000 : 10000)), n = lv === 1 ? 1 : 2, r = Math.round(v * Math.pow(10, n)) / Math.pow(10, n); if (Math.abs(v * Math.pow(10, n + 1) % 10 - 5) < 1e-9) return null;
return V("Arrondis " + M(N(v)) + " au " + (n === 1 ? "dixième" : "centième") + ".", r6(r), "On regarde le chiffre suivant : " + M(N(v) + " \\approx " + N(r6(r))) + ".", "arr10", [], [TR(Math.floor(v * Math.pow(10, n)) / Math.pow(10, n), "Le chiffre suivant est 5 ou plus : on arrondit au-dessus.")]); };
const cs10 = (lv) => () => { if (lv === 3) { const r = ri(21, 89) / 10, A = Math.PI * r * r, e = Math.floor(Math.log10(A)) - 2, a3 = Math.round(A / Math.pow(10, e)) * Math.pow(10, e);
return V("Un disque a un rayon de " + M(N(r) + "\\text{ cm}") + " (mesure donnée avec 2 chiffres significatifs). Calcule son aire et donne-la avec 3 chiffres significatifs (en cm²).", r6(a3), M("\\pi \\times " + N(r) + "^2 \\approx " + N(r6(Math.round(A * 1000) / 1000))) + " ; avec 3 chiffres significatifs : " + M(N(r6(a3))) + " cm².", "cs10", [], [TR(r6(Math.round(A * 100) / 100), "On demande 3 chiffres significatifs, pas 2 décimales.")]); }
const m = ri(1001, 9999), v = r6(m / Math.pow(10, pk([5, 6]))), k = lv === 1 ? 2 : 3, ex = Math.floor(Math.log10(v)) - (k - 1), r = r6(Math.round(v / Math.pow(10, ex)) * Math.pow(10, ex));
return V("Arrondis " + M(N(v)) + " avec " + k + " chiffres significatifs.", r, "Les 0 placés avant le premier chiffre non nul ne comptent pas : on garde les " + k + " premiers chiffres non nuls, " + M(N(v) + " \\approx " + N(r)) + ".", "cs10", [], [TR(r6(Math.round(v * Math.pow(10, k)) / Math.pow(10, k)), "Les chiffres significatifs commencent au premier chiffre non nul.")]); };
const csn10 = () => { const [s, n] = pk([["0{,}0305", 3], ["0{,}004\\,20", 3], ["12{,}50", 4], ["0{,}7", 1], ["3{,}020", 4], ["0{,}000\\,18", 2], ["1{,}05", 3]]);
return V("Combien de chiffres significatifs a l'écriture " + M(s) + " ?", n, "On compte à partir du premier chiffre non nul ; les 0 écrits à la fin, après la virgule, comptent : " + n + ".", "csn10", [], []); };
const balayage = (lv) => () => { const k = pk([2, 3, 5, 7, 10]), n = lv === 2 ? 1 : 2, P = Math.pow(10, n), lo = Math.floor(Math.sqrt(k) * P) / P, hi = r6(lo + 1 / P);
return V("Par balayage : " + M(N(lo) + "^2 = " + N(r6(lo * lo))) + " et " + M(N(hi) + "^2 = " + N(r6(hi * hi))) + ". Donne la borne supérieure de l'encadrement de " + M("\\sqrt{" + k + "}") + " d'amplitude " + M(N(1 / P)) + ".", hi, M(N(r6(lo * lo)) + " < " + k + " < " + N(r6(hi * hi))) + ", donc " + M(N(lo) + " < \\sqrt{" + k + "} < " + N(hi)) + ".", "balayage", [], [TR(lo, "On demande la borne supérieure.")]); };
own("decarr", { 1: [enc10(1), arr10(1), cs10(1), csn10],
2: [enc10(2), arr10(2), cs10(2), balayage(2)],
3: [balayage(3), cs10(3), enc10(3), arr10(2)] },
[["Encadrer un réel par des décimaux (amplitude 10⁻ⁿ)", ["enc10", "balayage"]], ["Arrondir à une précision donnée", ["arr10"]], ["Chiffres significatifs", ["cs10", "csn10"]]],
["Encadrer 7/3 ou √5 au dixième, arrondir, 2 chiffres significatifs, compter les chiffres significatifs", "Encadrer au centième, arrondir, 3 chiffres significatifs, balayage", "Encadrer √k au centième par balayage, aire avec 3 chiffres significatifs"]);

const racProd = (lv) => () => { const t = lv === 1 ? 0 : pk([0, 1]), [a, b, r] = pk(lv === 1 ? [[2, 8, 4], [3, 12, 6], [5, 20, 10], [2, 18, 6], [3, 27, 9]] : [[6, 24, 12], [5, 45, 15], [7, 28, 14], [8, 18, 12], [12, 27, 18]]);
if (t === 0) return V("Calcule " + M("\\sqrt{" + a + "} \\times \\sqrt{" + b + "}") + ".", r, M("\\sqrt{" + a + "} \\times \\sqrt{" + b + "} = \\sqrt{" + a * b + "} = " + r) + ".", "rac-prod", [], [TR(r6(Math.sqrt(a + b)), "√a × √b = √(ab), pas √(a + b).")]);
const b2 = ri(3, 9); return V("Calcule " + M("\\frac{\\sqrt{" + a * b2 * b2 + "}}{\\sqrt{" + a + "}}") + ".", b2, M("\\frac{\\sqrt{" + a * b2 * b2 + "}}{\\sqrt{" + a + "}} = \\sqrt{" + b2 * b2 + "} = " + b2) + ".", "rac-prod", [], []); };
const racSimpl = (lv) => () => { const s = pk([2, 3, 5, 6, 7]), k = ri(2, lv === 1 ? 5 : 9);
if (lv < 3) return V("Écris " + M("\\sqrt{" + k * k * s + "}") + " sous la forme " + M("a\\sqrt{" + s + "}") + ". Que vaut " + M("a") + " ?", k, M("\\sqrt{" + k * k * s + "} = \\sqrt{" + k * k + " \\times " + s + "} = " + k + "\\sqrt{" + s + "}") + ".", "rac-simpl", [GR("Plus grand carré parfait qui divise " + k * k * s + " ?", k * k, k * k + ".")], [TR(k * k, "a est la racine du carré : √" + k * k + " = " + k + ".")]);
const k2 = ri(2, 7); if (k2 === k) return null; return V("Écris " + M("\\sqrt{" + k * k * s + "} + \\sqrt{" + k2 * k2 * s + "}") + " sous la forme " + M("a\\sqrt{" + s + "}") + ". Que vaut " + M("a") + " ?", k + k2, M(k + "\\sqrt{" + s + "} + " + k2 + "\\sqrt{" + s + "} = " + (k + k2) + "\\sqrt{" + s + "}") + ".", "rac-simpl", [], [TR(r6(Math.sqrt((k * k + k2 * k2) * s)), "√a + √b n'est pas √(a + b) : simplifie chaque racine.")]); };
const racAbs = (lv) => () => { const a = -ri(3, 12), t = lv === 1 ? 0 : 1;
if (t === 0) return V("Calcule " + M("\\sqrt{(" + a + ")^2}") + ".", -a, M("\\sqrt{(" + a + ")^2} = \\sqrt{" + a * a + "} = " + -a) + " (et non " + a + " : " + M("\\sqrt{x^2} = |x|") + ").", "rac-abs", [], [TR(a, "Une racine carrée est positive : √(x²) = |x|.")]);
const x = ri(1, 9), b = ri(x + 1, x + 9); return V("Pour " + M("x = " + x) + ", calcule " + M("\\sqrt{(x - " + b + ")^2}") + ".", b - x, M("\\sqrt{(" + x + " - " + b + ")^2} = |" + (x - b) + "| = " + (b - x)) + ".", "rac-abs", [], [TR(x - b, "√(A²) = |A| est positif.")]); };
own("rac", { 1: [racProd(1), racSimpl(1), racAbs(1), old("rac", 1, ["jardin", "terrain", "carrelage"]), old("rac", 1, ["racine-fraction", "racine-decimal"])],
2: [racProd(2), racSimpl(2), racAbs(2), old("rac", 2, ["perimetre-salle", "perimetre-champ", "perimetre-tapis"]), old("rac", 2, ["erreur"])],
3: [racSimpl(3), racProd(2), old("rac", 3, ["cube-aire", "deux-carres", "meme-aire-*"]), racAbs(2)] },
[["Calculer avec des racines carrées (√a × √b, √(a²) = |a|, √(4/9), erreur)", ["rac-prod", "rac-abs", "racine-fraction", "racine-decimal", "erreur"]], ["Écrire a√b", ["rac-simpl"]], ["Problèmes (côtés, aires, volumes)", ["cube-aire", "meme-aire-rectangle", "deux-carres", "meme-aire-terrasse", "jardin", "terrain", "carrelage", "perimetre-salle", "perimetre-champ", "perimetre-tapis"]]],
["√3 × √12, √50 = a√2, √((−7)²), côté d'un carré", "√6 × √24, √(ab²)/√a, a√b, |x − b|, carré de même aire", "√18 + √50 = a√2, problèmes d'aires et de volumes"]);



const FF = [(a, b) => ["x^2" + sg(a), (x) => x * x + a], (a, b) => [a + "x^2" + sg(b), (x) => a * x * x + b], (a, b) => ["(x" + sg(a) + ")(x" + sg(b) + ")", (x) => (x + a) * (x + b)], (a, b) => [a + "x" + sg(b), (x) => a * x + b]];
const appartient10 = (lv) => () => { const a = R.nz(-5, 5), b = R.nz(-4, 4), [e, f] = pk(lv === 1 ? FF.slice(0, 1).concat(FF.slice(3)) : FF)(a, b), x = R.nz(-4, 4), ok = pk([true, false]), y = ok ? f(x) : f(x) + R.nz(-3, 3);
return choose("On note " + M("\\mathcal{C}") + " la courbe représentative de la fonction " + M("f(x) = " + e) + ". Le point " + M("A(" + x + " \\,;\\, " + y + ")") + " appartient-il à " + M("\\mathcal{C}") + " ?", [["Oui", ok, "Calcule f(" + x + ") et compare avec l'ordonnée de A."], ["Non", !ok, "Calcule f(" + x + ") et compare avec l'ordonnée de A."]], M("f(" + x + ") = " + f(x)) + (ok ? " : c'est l'ordonnée de A, donc A est sur la courbe." : " ≠ " + y + " : A n'est pas sur la courbe."), "appartient10"); };
const coord10 = (lv) => () => { const a = R.nz(-5, 5), b = R.nz(-4, 4), [e, f] = pk(lv === 1 ? FF.slice(0, 2) : FF)(a, b);
if (lv < 3) { const x = R.nz(-4, 4); return V("Le point " + M("B") + " d'abscisse " + M(x) + " est sur la courbe de " + M("f(x) = " + e) + ". Quelle est son ordonnée ?", f(x), M("y_B = f(" + x + ") = " + f(x)) + ".", "coord10", [], [TR(-f(x), "Attention aux signes : mets " + x + " entre parenthèses.")]); }
const m = ri(2, 5), p = R.nz(-6, 6), y0 = R.nz(-9, 9), x0 = r6((y0 - p) / m); if (!Number.isInteger(x0)) return null;
return V("Le point " + M("C") + " d'ordonnée " + M(y0) + " est sur la droite d'équation " + M("y = " + m + "x" + sg(p)) + ". Quelle est son abscisse ?", x0, M(m + "x" + sg(p) + " = " + y0) + ", donc " + M("x = " + x0) + ".", "coord10", [], [TR(m * y0 + p, "On connaît l'ordonnée : on résout une équation.")]); };
own("fimg", { 1: [old("fimg", 1, ["lire-image"]), old("fimg", 1, ["preimage-aff"]), old("fimg", 1, ["image-poly", "ordonnee-origine"]), appartient10(1), coord10(1), old("fimg", 2, ["preimage-carre"])],
2: [old("fimg", 2, ["erreur"]), old("fimg", 2, ["preimage-carre"]), appartient10(2), coord10(2), old("fimg", 2, ["lire-preimages", "image-racine"])],
3: [old("fimg", 3, ["compose"]), old("fimg", 3, ["parametre"]), appartient10(3), coord10(3), old("fimg", 2, ["preimage-carre"])] },
[["Calculer ou lire une image", ["image-racine", "erreur", "compose", "image-poly", "ordonnee-origine", "lire-image"]], ["Antécédents par le calcul ou sur le graphique", ["preimage-carre", "lire-preimages", "preimage-aff"]], ["Exploiter l'équation d'une courbe (appartenance, coordonnées)", ["appartient10", "coord10", "parametre"]]],
["Lire f(1), antécédent par f(x) = −x + 6, f(−4), A sur la courbe ?, ordonnée d'un point", "Erreur de signe, antécédents, appartenance, coordonnées", "f(f(−2)), paramètre, appartenance, abscisse d'un point d'une droite"]);

own("lectgraph", { 1: [old("lectgraph", 1, ["lire-image", "ordonnee"]), old("lectgraph", 1, ["lire-antecedent"]), old("lectgraph", 1, ["zero", "nb-zeros"]), old("lectgraph", 2, ["valeur-max", "valeur-min"]), old("lectgraph", 3, ["signe-graph"])],
2: [old("lectgraph", 2, ["nb-solutions", "symetrie"]), old("lectgraph", 2, ["max-intervalle", "min-intervalle"]), old("lectgraph", 2, ["decroissance", "max-local"]), old("lectgraph", 2, ["valeur-min", "valeur-max"]), old("lectgraph", 3, ["f-egal-g"])],
3: [old("lectgraph", 3, ["signe-graph"]), old("lectgraph", 3, ["f-de-f"]), old("lectgraph", 3, ["f-sup-g"]), old("lectgraph", 3, ["f-egal-g"]), old("lectgraph", 3, ["variations"])] },
[["Lire des images et des antécédents", ["lire-image", "lire-antecedent", "ordonnee", "zero", "nb-zeros", "nb-solutions", "symetrie", "f-de-f"]], ["Variations, extremums", ["max-intervalle", "valeur-min", "min-intervalle", "valeur-max", "decroissance", "max-local", "variations"]], ["Résoudre graphiquement (f(x) = g(x), f(x) > g(x), signe)", ["signe-graph", "f-sup-g", "f-egal-g"]]],
["Lire f(2), f(0), résoudre f(x) = −3, racines, maximum, signe", "Nombre de solutions, maximum sur un intervalle, décroissance, f(x) = g(x)", "f(x) < 0, f(f(1)), f(x) > g(x), f(x) = g(x), intervalle où f croît"]);

const reconnaitre10 = (lv) => () => { const a = R.nz(-6, 6), b = R.nz(-9, 9), c = ri(2, 7), lin = lv === 2 && pk([0, 1]);
const good = lin ? [M("f(x) = " + (a === 1 ? "" : a === -1 ? "-" : a) + "x"), "linéaire"] : pk([[M("f(x) = \\frac{" + a + "x" + sg(b) + "}{" + c + "}"), "affine"], [M("f(x) = " + b + sg(a) + "x"), "affine"], [M("f(x) = " + c + "(x" + sg(b) + ")"), "affine"]]);
const bad = sh([[M("g(x) = " + a + "x^2" + sg(b)), false, "x est au carré : la courbe n'est pas une droite."], [M("h(x) = \\frac{" + c + "}{x}" + sg(b)), false, "x est au dénominateur : ce n'est pas une fonction affine."], [M("k(x) = \\sqrt{x}" + sg(b)), false, "Racine de x : pas une fonction affine."]]).slice(0, 2);
return choose("Laquelle de ces fonctions est " + (lin ? "linéaire" : "affine") + " (représentée par une droite" + (lin ? " qui passe par l'origine" : "") + ") ?", sh([[good[0], true]].concat(bad)), "Une fonction affine s'écrit " + M("ax + b") + (lin ? " ; elle est linéaire si " + M("b = 0") : "") + " : " + good[0] + ".", "reconnaitre10"); };
own("affine", { 1: [reconnaitre10(1), old("affine", 1, ["image", "image-lue"]), old("affine", 1, ["b-lu"]), old("affine", 1, ["pente"]), old("affine", 2, ["antecedent"])],
2: [old("affine", 2, ["expression"]), old("affine", 2, ["antecedent"]), old("affine", 2, ["pente-fraction"]), reconnaitre10(2), old("affine", 3, ["forfaits"])],
3: [old("affine", 3, ["parallele"]), old("affine", 3, ["f-sup-g-droites"]), old("affine", 3, ["temperature", "forfaits"]), old("affine", 3, ["expression-fraction"]), old("affine", 2, ["antecedent"])] },
[["Reconnaître une fonction affine ou linéaire", ["reconnaitre10"]], ["Expression à partir de deux points ou du graphique", ["pente", "b-lu", "expression", "expression-lue", "graphe", "pente-fraction", "expression-fraction", "parallele"]], ["Images, antécédents", ["antecedent", "image", "image-lue"]], ["Problèmes (comparer deux tarifs, conversions)", ["forfaits", "temperature", "f-sup-g-droites"]]],
["Reconnaître une fonction affine, f(4), lire f(−4), lire b, pente par deux images, antécédent", "f(x) à partir de deux images, antécédent, pente fractionnaire, linéaire, forfaits", "Droite parallèle, f(x) ≤ g(x) lu, Fahrenheit, ordonnée à l'origine fractionnaire"]);
const sens10 = (lv) => () => { const t = lv === 3 ? 1 : 0;
if (t === 0) { const k = pk([2, 3]), m = pk([4, 5, 7]), sgn = pk([1, -1]), a = lv === 1 ? R.nz(-5, 5) : (sgn * k) / m, b = R.nz(-9, 9), A = lv === 1 ? String(a) : FrS(sgn * k, m);
return choose("La fonction " + M("f(x) = " + A + "x" + sg(b)) + " est…", [["croissante sur ℝ", a > 0], ["décroissante sur ℝ", a < 0], ["constante sur ℝ", false, "Le coefficient de x n'est pas nul."]], "Le coefficient directeur " + M(A) + " est " + (a > 0 ? "positif : f est croissante." : "négatif : f est décroissante."), "sens10"); }
const x1 = ri(-5, 0), x2 = x1 + ri(2, 6), y1 = R.nz(-9, 9), y2 = y1 + R.nz(-8, 8);
return choose("Une fonction affine " + M("f") + " vérifie " + M("f(" + x1 + ") = " + y1) + " et " + M("f(" + x2 + ") = " + y2) + ". Elle est…", [["croissante", y2 > y1], ["décroissante", y2 < y1]], "De " + x1 + " à " + x2 + ", l'image passe de " + y1 + " à " + y2 + " : f est " + (y2 > y1 ? "croissante" : "décroissante") + " (coefficient " + M(FrS(y2 - y1, x2 - x1)) + ").", "sens10"); };
own("affzero", { 1: [old("affzero", 1, ["signe+"]), old("affzero", 1, ["zero"]), old("affzero", 1, ["bougie", "reservoir"]), sens10(1)],
2: [old("affzero", 2, ["signe-"]), old("affzero", 2, ["zerofrac"]), old("affzero", 2, ["large"]), sens10(2)],
3: [old("affzero", 3, ["trottinette"]), old("affzero", 3, ["develop"]), old("affzero", 3, ["fg"]), sens10(3)] },
[["Racine d'une fonction affine", ["zero", "zerofrac", "bougie", "reservoir"]], ["Signe ; inéquation", ["signe+", "signe-", "large", "develop", "fg"]], ["Sens de variation", ["sens10"]], ["Problèmes", ["trottinette"]]],
["f(x) > 0, racine, bougie qui raccourcit, croissante ou décroissante", "Signe avec coefficient négatif, racine fractionnaire, inéquation large, sens de variation", "Deux formules, développer puis résoudre, f(x) > g(x), sens d'après deux valeurs"]);

own("modaff", { 1: [old("modaff", 1, ["piscine", "musique"]), old("modaff", 1, ["taxi"]), old("modaff", 1, ["velos", "cartes"]), old("modaff", 1, ["forfait"])],
2: [old("modaff", 2, ["location"]), old("modaff", 2, ["expr-seance", "expr-km"]), old("modaff", 2, ["abonnement"]), old("modaff", 1, ["velos", "cartes"]), old("modaff", 3, ["reservoir"])],
3: [old("modaff", 3, ["benefice"]), old("modaff", 3, ["bougie"]), old("modaff", 3, ["reservoir"]), old("modaff", 2, ["location"])] },
[["Calculer avec un modèle affine", ["piscine", "musique", "forfait"]], ["Retrouver la part fixe et le prix unitaire", ["velos", "cartes", "bougie"]], ["Écrire le modèle, comparer deux offres", ["expr-seance", "expr-km", "location", "abonnement"]], ["Seuil, rentabilité", ["taxi", "benefice", "reservoir"]]],
["Coût d'un abonnement, km possibles en taxi, part fixe et prix unitaire", "Comparer deux offres, écrire C(x), seuil de rentabilité d'un abonnement", "Bénéfice, bougie, réservoir, deux offres de location"]);

own("absval", { 1: [old("absval", 1, ["image", "calcul"]), old("absval", 1, ["eq-simple"]), old("absval", 1, ["droite", "altitude", "temperature"]), old("absval", 3, ["distance-inf"])],
2: [old("absval", 2, ["isoler", "impossible"]), old("absval", 2, ["preimage", "eq-lin"]), old("absval", 3, ["distance-inf"]), old("absval", 1, ["droite", "altitude", "temperature"])],
3: [old("absval", 3, ["plus-proche"]), old("absval", 3, ["distance-sup", "inequation"]), old("absval", 3, ["milieu", "verif"]), old("absval", 1, ["image"])] },
[["Valeur absolue, distance, image", ["calcul", "droite", "altitude", "temperature", "image"]], ["Équations avec une valeur absolue", ["eq-simple", "isoler", "impossible", "preimage", "eq-lin", "milieu", "verif"]], ["Inéquations (distance à un nombre)", ["plus-proche", "distance-sup", "distance-inf", "inequation"]]],
["|−4| − |1 − 3|, distance sur une droite graduée, |x − 6| = 3, |x − 4| < 5", "3|x − 2| − 8 = 7, pas de solution, antécédents, distance", "|x − 4| ≤ |x − 2|, |3x + 5| ≥ 3, |x + 1| = |x − 1|, image"]);

own("ensembles", { 1: [old("ensembles", 1, ["ecrire-int"]), old("ensembles", 1, ["compte-ferme", "compte-ouvert"]), old("ensembles", 1, ["plus-grand-entier", "plus-petit-entier"]), old("ensembles", 2, ["union"])],
2: [old("ensembles", 2, ["inter"]), old("ensembles", 2, ["inter-compte"]), old("ensembles", 2, ["union"]), old("ensembles", 2, ["complement"]), old("ensembles", 3, ["double-ineq"])],
3: [old("ensembles", 3, ["double-ineq"]), old("ensembles", 3, ["distance"]), old("ensembles", 3, ["inter-infini"]), old("ensembles", 2, ["inter"])] },
[["Écrire un intervalle", ["ecrire-int"]], ["Entiers d'un intervalle", ["compte-ferme", "compte-ouvert", "plus-grand-entier", "plus-petit-entier", "inter-compte", "inter-infini"]], ["Intersection, réunion, complémentaire", ["inter", "union", "complement"]], ["Inégalités, distance", ["double-ineq", "distance"]]],
["−2 ≤ x ≤ 3 en intervalle, entiers de [−4 ; 5], plus grand entier, réunion", "Intersection, entiers communs, réunion, complémentaire, double inégalité", "−3 < 2x − 1 ≤ 9, distance à −6, intersection infinie"]);

const cube10 = (lv) => () => { const t = lv === 1 ? 0 : 1, a = R.nz(-5, 5);
if (t === 0) return V("Résous " + M("x^3 = " + a * a * a) + ".", a, "La fonction cube est strictement croissante : une seule solution, " + M("x = " + a) + " car " + M("(" + a + ")^3 = " + a * a * a) + ".", "cube10", [], [TR(-a, "Le cube d'un nombre négatif est négatif.")]);
const b = R.nz(-5, 5), a2 = -Math.abs(a); if (Math.abs(a2) === Math.abs(b)) return null; const big = Math.max(a2, b);
return V("Sans calculer, lequel des deux nombres " + M(a2) + " et " + M(b) + " a le plus grand cube ? Donne ce nombre.", big, "La fonction cube est croissante sur ℝ : le plus grand nombre a le plus grand cube, " + M(big) + ".", "cube10", [], [TR(Math.abs(a2) > Math.abs(b) ? a2 : b, "Le cube garde l'ordre (contrairement au carré).")]); };
own("fref", { 1: [old("fref", 1, ["carre-egal", "carre-negatif"]), old("fref", 1, ["comparer-carres", "carre-lu"]), old("fref", 1, ["inverse-lu", "comparer-inverses", "comparer-inverses-neg"]), old("fref", 2, ["racine-lue"]), cube10(1)],
2: [old("fref", 2, ["carre-sup", "carre-inf"]), old("fref", 2, ["carre-droite"]), old("fref", 2, ["racine-droite", "racine-lue"]), old("fref", 2, ["racine-inf", "racine-sup"]), old("fref", 3, ["inverse-inf"]), cube10(2)],
3: [old("fref", 3, ["encadrer-0", "encadrement-carre"]), old("fref", 3, ["inverse-inf", "inverse-sup"]), old("fref", 3, ["encadrer-inverse", "inverse-droite"]), old("fref", 2, ["racine-sup", "racine-inf"])] },
[["Fonction carré", ["carre-egal", "carre-negatif", "comparer-carres", "carre-lu", "carre-sup", "carre-inf", "carre-droite", "encadrer-0", "encadrement-carre"]], ["Fonction inverse", ["inverse-lu", "comparer-inverses", "comparer-inverses-neg", "inverse-inf", "inverse-sup", "encadrer-inverse", "inverse-droite"]], ["Fonctions racine carrée et cube", ["racine-droite", "racine-lue", "racine-inf", "racine-sup", "cube10"]]],
["x² = 144, x² = −64, comparer des carrés, des inverses, √x lu, x³ = −8", "x² > 16, x² ≤ 9, √x ≤ 9, x² = 2x lu, 1/x < 0,5, comparer des cubes", "Encadrer x² et 1/x, 1/x > 5, 1/x = x lu, √x ≥ 9"]);

const valInterdite10 = (lv) => () => { const a = ri(1, 5), b = R.nz(-9, 9), c = ri(2, 6), d = R.nz(-12, 12); const vi = -d / c;
return VF("Pour quelle valeur de " + M("x") + " le quotient " + M("\\frac{" + a + "x" + sg(b) + "}{" + c + "x" + sg(d) + "}") + " n'est-il pas défini (valeur interdite) ?", vi, "Le dénominateur s'annule : " + M(c + "x" + sg(d) + " = 0") + ", " + M("x = " + FrS(-d, c)) + ".", "valeur-interdite10", [], [TR(-b / a, "La valeur interdite annule le DÉNOMINATEUR.")]); };
const lireTab10 = (lv) => () => { const p = R.nz(-6, 6), q = p + ri(2, 7), quot = pk([0, 1]), neg = pk([0, 1]), op = pk([">", "<"]);
const s = (x) => (neg ? -1 : 1) * (x - p) * (x - q), mid = s((p + q) / 2) > 0 ? "+" : "-", out = mid === "+" ? "-" : "+";
const tab = "\\begin{array}{c|ccccccc} x & -\\infty & & " + p + " & & " + q + " & & +\\infty \\\\ \\hline \\text{signe} & & " + out + " & 0 & " + mid + " & " + (quot ? "\\|" : "0") + " & " + out + " & \\end{array}";
const want = op === ">" ? "+" : "-", ivs = mid === want ? [[p, false, q, false]] : [[-Infinity, false, p, false], [q, false, Infinity, false]];
return QS("Voici le tableau de signes d'une expression " + M(quot ? "Q(x)" : "P(x)") + (quot ? " (la double barre marque une valeur interdite)" : "") + " : " + M(tab) + ". Résous " + M((quot ? "Q(x) " : "P(x) ") + op + " 0") + ". Donne l'ensemble des solutions (intervalle ou réunion d'intervalles).", ivs, "On lit les intervalles où le signe est « " + want + " », bornes exclues (inégalité stricte) : " + M(SolSet.show(ivs, true)) + ".", { ctx: quot ? "lire-tab-quot10" : "lire-tab10", guide: [], traps: [] }); };
own("tabsignes", { 1: [old("tabsignes", 1, ["valeurs-ligne"]), old("tabsignes", 1, ["zero-affine", "signe-affine"]), valInterdite10(1), lireTab10(1)],
2: [old("tabsignes", 2, ["factoriser"]), old("tabsignes", 2, ["produit-negatif", "produit"]), old("tabsignes", 1, ["signe-affine"]), old("tabsignes", 3, ["quotient"]), lireTab10(2)],
3: [old("tabsignes", 3, ["quotient-negatif", "quotient"]), old("tabsignes", 3, ["ramener"]), old("tabsignes", 2, ["produit-negatif"]), lireTab10(3)] },
[["Signe d'une fonction affine ; valeurs à placer ; valeur interdite", ["zero-affine", "signe-affine", "valeurs-ligne", "valeur-interdite10"]], ["Signe d'un produit", ["produit", "produit-negatif", "factoriser", "lire-tab10"]], ["Signe d'un quotient", ["quotient", "quotient-negatif", "lire-tab-quot10"]], ["Se ramener à une comparaison à 0", ["ramener"]]],
["Valeurs à placer dans le tableau, racine d'une fonction affine, valeur interdite, lire un tableau de signes", "2x² + 10x > 0, produit, signe affine, quotient, lire un tableau", "Quotient négatif, 6/(x − 5) ≤ −2, produit, lire un tableau"]);

const optim10 = (lv) => () => { const P = pk([20, 24, 28, 36, 40]), h = P / 4, A = h * h;
return Object.assign(V("Un rectangle a un périmètre de " + M(P + "\\text{ cm}") + ". Si une de ses dimensions mesure " + M("x") + " cm, son aire vaut " + M("A(x) = x(" + P / 2 + " - x)") + ". Tableau de variations de " + M("A") + " sur " + M("[0 \\,;\\, " + P / 2 + "]") + " : " + M("\\begin{array}{c|ccccc} x & 0 & & " + h + " & & " + P / 2 + " \\\\ \\hline A(x) & 0 & \\nearrow & " + A + " & \\searrow & 0 \\end{array}") + ". Quelle est l'aire maximale (en cm²) ?", A, "Le maximum se lit dans le tableau : " + M(A) + " cm², atteint pour " + M("x = " + h) + " (le rectangle est un carré).", "optim10", [], [TR(h, "On demande l'aire maximale, pas la valeur de x.")]), { shownOk: true }); };
own("tabvar", { 1: [old("tabvar", 1, ["comparer"]), old("tabvar", 1, ["decroissante", "croissante"]), old("tabvar", 1, ["maximum", "minimum"]), old("tabvar", 3, ["image-intervalle"])],
2: [old("tabvar", 2, ["extremum-partiel"]), old("tabvar", 2, ["nb-solutions"]), old("tabvar", 2, ["zeros"]), old("tabvar", 3, ["image-intervalle"]), optim10(2)],
3: [old("tabvar", 3, ["image-intervalle"]), old("tabvar", 3, ["nb-solutions-partiel"]), optim10(3), old("tabvar", 2, ["extremum-partiel"])] },
[["Lire un tableau de variations (sens, extremums)", ["decroissante", "croissante", "maximum", "minimum", "extremum-partiel"]], ["Comparer des images, nombre de solutions", ["comparer", "nb-solutions", "nb-solutions-partiel", "zeros"]], ["Image d'un intervalle, encadrement", ["image-intervalle"]], ["Optimisation", ["optim10"]]],
["Comparer f(a) et f(b), intervalle où f décroît, maximum, encadrer f(x)", "Extremum sur une partie, nombre de solutions, encadrement, aire maximale", "Image d'un intervalle, solutions sur une partie, aire maximale, extremum"]);



const nature10 = () => { for (let k = 0; k < 40; k++) { const A = [R.nz(-4, 4), R.nz(-4, 4)], u = [R.nz(-4, 4), R.nz(-4, 4)], t = pk([0, 1, 2]);
const v = t === 0 ? [-u[1], u[0]] : t === 1 ? [u[1], u[0]] : [u[0] + ri(1, 2), u[1] - ri(1, 2)];
const B = [A[0] + u[0], A[1] + u[1]], C = [A[0] + v[0], A[1] + v[1]], d2 = (P, Q) => (P[0] - Q[0]) ** 2 + (P[1] - Q[1]) ** 2, ab = d2(A, B), ac = d2(A, C), bc = d2(B, C);
if (!ab || !ac || !bc || [A, B, C].some((P) => Math.abs(P[0]) > 7 || Math.abs(P[1]) > 7)) continue;
const rect = ab + ac === bc, iso = ab === ac; if (t === 0 && (!rect || iso)) continue; if (t === 1 && (!iso || rect)) continue; if (t === 2 && (iso || rect || ab + bc === ac || ac + bc === ab || ab === bc || ac === bc)) continue;
return choose("Dans un repère orthonormé, on donne " + M("A(" + A.join(" \\,;\\, ") + ")") + ", " + M("B(" + B.join(" \\,;\\, ") + ")") + " et " + M("C(" + C.join(" \\,;\\, ") + ")") + ". Le triangle " + M("ABC") + " est…", [["rectangle en A", t === 0], ["isocèle en A (et pas rectangle)", t === 1], ["ni rectangle ni isocèle", t === 2]], M("AB^2 = " + ab) + ", " + M("AC^2 = " + ac) + ", " + M("BC^2 = " + bc) + (t === 0 ? " : " + M(ab + " + " + ac + " = " + bc) + ", rectangle en A (réciproque de Pythagore)." : t === 1 ? " : AB = AC, isocèle en A." : " : aucune égalité."), "nature10"); }
return null; };
own("cart", { 1: [old("cart", 1, ["cart-n1-*", "v27-phare"]), old("cart", 1, ["cart-n2-*"]), old("cart", 1, ["v27-cart-inv"]), old("cart", 2, ["parallelogramme"])],
2: [old("cart", 2, ["parallelogramme"]), old("cart", 2, ["partage"]), old("cart", 2, ["symetrique"]), old("cart", 1, ["v27-phare", "cart-n1-*"]), nature10],
3: [old("cart", 3, ["equidistant"]), nature10, old("cart", 2, ["partage"]), old("cart", 2, ["symetrique"]), old("cart", 2, ["parallelogramme"])] },
[["Distance entre deux points ; nature d'un triangle", ["cart-n1-*", "v27-phare", "equidistant", "nature10"]], ["Milieu d'un segment, symétrique", ["cart-n2-*", "v27-cart-inv", "symetrique"]], ["Problèmes (parallélogramme, partage)", ["parallelogramme", "partage"]]],
["Distance AB, milieu, extrémité connaissant le milieu, quatrième sommet", "Parallélogramme, partage d'un segment, symétrique, distance, nature d'un triangle", "Point équidistant sur un axe, nature d'un triangle, partage, symétrique"]);

const deuxPts10 = (lv) => () => { const m = lv === 1 ? R.nz(-3, 3) : pk([-2, -1, 1, 2]) / pk([2, 3]), x1 = ri(-4, 1), x2 = x1 + (lv === 1 ? ri(1, 4) : pk([2, 3, 6])), p = R.nz(-5, 5), y1 = r6(m * x1 + p), y2 = r6(m * x2 + p); if (!Number.isInteger(y1) || !Number.isInteger(y2)) return null; const t = pk([0, 1]);
return (t ? VF : V)("La droite " + M("(AB)") + " passe par " + M("A(" + x1 + " \\,;\\, " + y1 + ")") + " et " + M("B(" + x2 + " \\,;\\, " + y2 + ")") + ". Son équation réduite est " + M("y = mx + p") + ". Que vaut " + M(t ? "m" : "p") + " ?" + (t ? " (fraction acceptée)" : ""), t ? m : p, M("m = \\frac{" + y2 + " - " + NP(y1) + "}{" + x2 + " - " + NP(x1) + "} = " + FrS(y2 - y1, x2 - x1)) + ", puis " + M("p = y_A - m x_A = " + N(p)) + ".", "deux-points10", [GR("Pente m ?", m, M(FrS(y2 - y1, x2 - x1)) + ".")], [TR(r6(1 / m), "m = (différence des y) ÷ (différence des x).")]); };
const penteLue10 = (lv) => () => { const a = R.nz(-6, 6), b = R.nz(-5, 5), c = R.nz(-9, 9); if (b === 1) return null;
return VF("Quelle est la pente de la droite d'équation cartésienne " + M(a + "x" + sg(b) + "y" + sg(c) + " = 0") + " ? (fraction acceptée)", -a / b, "On isole " + M("y") + " : " + M((b === 1 ? "" : b === -1 ? "-" : b) + "y = " + -a + "x" + sg(-c)) + ", donc " + M("y = " + FrS(-a, b) + "x" + (c ? " + " + FrS(-c, b) : "")) + " : pente " + M(FrS(-a, b)) + ".", "pente-lue10", [], [TR(a / b, "Attention au signe : on passe ax de l'autre côté."), TR(-b / a, "La pente est −a/b.")]); };
const paraSec10 = (lv) => () => { const m = R.nz(-4, 4), p = R.nz(-6, 6), k = pk([2, 3, -2]), para = pk([true, false]), m2 = para ? m : m + R.nz(-2, 2), q = R.nz(-6, 6); if (m2 === 0) return null;

const A = k * m2, B = -k, C = k * q;
return choose("Les droites " + M("d_1 : y = " + (m === 1 ? "" : m === -1 ? "-" : m) + "x" + sg(p)) + " et " + M("d_2 : " + A + "x" + sg(B) + "y" + sg(C) + " = 0") + " sont…", [["parallèles", para], ["sécantes", !para]], "On écrit " + M("d_2") + " sous forme réduite : " + M("y = " + m2 + "x" + sg(q)) + ". Pentes " + m + " et " + m2 + " : " + (para ? "égales, les droites sont parallèles." : "différentes, les droites sont sécantes."), "para-secantes10"); };
const aligne10 = (lv) => () => { const m = R.nz(-3, 3), p = R.nz(-5, 5), xs = sh([-3, -2, -1, 0, 1, 2, 3, 4]).slice(0, 3), ok = pk([true, false]), ys = xs.map((x, i) => m * x + p + (!ok && i === 2 ? R.nz(-2, 2) : 0));
return choose("Les points " + M("A(" + xs[0] + " \\,;\\, " + ys[0] + ")") + ", " + M("B(" + xs[1] + " \\,;\\, " + ys[1] + ")") + " et " + M("C(" + xs[2] + " \\,;\\, " + ys[2] + ")") + " sont-ils alignés ?", [["Oui", ok], ["Non", !ok]], "La droite " + M("(AB)") + " a pour équation " + M("y = " + m + "x" + sg(p)) + " ; pour " + M("x = " + xs[2]) + ", " + M("y = " + (m * xs[2] + p)) + (ok ? " : C est sur (AB), les points sont alignés." : " ≠ " + ys[2] + " : C n'est pas sur (AB)."), "aligne10"); };
own("droites", { 1: [old("droites", 1, ["vecteur-directeur"]), old("droites", 1, ["cartesienne-reduite"]), deuxPts10(1), paraSec10(1)],
2: [old("droites", 2, ["parallele"]), deuxPts10(2), aligne10(2), penteLue10(2), paraSec10(2)],
3: [old("droites", 3, ["bougie", "taxi"]), old("droites", 3, ["point-sur-droite"]), aligne10(3), penteLue10(3), deuxPts10(2)] },
[["Équation réduite ; pente", ["cartesienne-reduite", "parallele", "pente-lue10"]], ["Équation à partir de deux points, d'un point et d'un vecteur directeur", ["vecteur-directeur", "deux-points10", "point-sur-droite"]], ["Droites parallèles ou sécantes ; points alignés", ["para-secantes10", "aligne10"]], ["Modéliser par une droite", ["bougie", "taxi"]]],
["Vecteur directeur, cartésienne → réduite, droite par deux points, parallèles ou sécantes", "Parallèle par un point, pente fractionnaire, points alignés, pente d'une équation cartésienne", "Bougie, taxi, point d'une droite, alignement, pente"]);
own("droitesinter", { 1: [old("droitesinter", 1, ["horizontale"]), old("droitesinter", 1, ["axe-x", "axe-y"]), old("droitesinter", 1, ["egaliser"]), old("droitesinter", 2, ["offres-sport"])],
2: [old("droitesinter", 2, ["deux-points-inter"]), old("droitesinter", 2, ["offres-sport"]), old("droitesinter", 2, ["offres-location"]), old("droitesinter", 1, ["egaliser"]), old("droitesinter", 1, ["axe-x", "axe-y"])],
3: [old("droitesinter", 3, ["rencontre"]), old("droitesinter", 3, ["aire-triangle"]), old("droitesinter", 2, ["deux-points-inter"]), old("droitesinter", 2, ["offres-location"])] },
[["Intersection avec un axe ou une horizontale", ["horizontale", "axe-x", "axe-y"]], ["Intersection de deux droites (équations réduites)", ["egaliser", "deux-points-inter"]], ["Problèmes (offres, rencontres)", ["offres-sport", "offres-location", "rencontre"]], ["Aire d'un triangle formé par des droites", ["aire-triangle"]]],
["Intersection avec y = −5, avec les axes, de deux droites, deux offres", "Droite par deux points coupée, offres de sport et de location", "Rencontre de deux cyclistes, aire d'un triangle, deux offres"]);

own("vect3e", { 1: [old("vect3e", 1, ["ab"]), old("vect3e", 1, ["lire"]), old("vect3e", 1, ["chasles"]), old("vect3e", 2, ["parallelogramme"])],
2: [old("vect3e", 2, ["parallelogramme"]), old("vect3e", 2, ["point-image"]), old("vect3e", 2, ["combinaison"]), old("vect3e", 2, ["norme"])],
3: [old("vect3e", 3, ["parametre"]), old("vect3e", 3, ["determinant"]), old("vect3e", 3, ["alignement"]), old("vect3e", 2, ["combinaison"]), old("vect3e", 2, ["parallelogramme"])] },
[["Coordonnées d'un vecteur (lecture, AB, norme)", ["ab", "lire", "norme"]], ["Somme, produit par un réel, Chasles", ["chasles", "combinaison", "point-image"]], ["Parallélogramme", ["parallelogramme"]], ["Colinéarité : déterminant, alignement, parallélisme", ["determinant", "alignement", "parametre"]]],
["Coordonnées de AB, lecture sur le quadrillage, Chasles, parallélogramme", "Quatrième sommet, translation d'un point, 2u − 3v, norme", "Colinéarité avec un paramètre, déterminant, alignement"]);


const CL = (lv) => { const b = pk([[0, 10], [10, 5], [150, 10], [0, 20]]), n = 4, e = Array.from({ length: n }, () => ri(2, 12)), cls = e.map((x, i) => [b[0] + i * b[1], b[0] + (i + 1) * b[1]]); return { e, cls, N: e.reduce((a, c) => a + c, 0) }; };
const clTab = (C, lab) => M("\\begin{array}{c|" + "c".repeat(C.e.length) + "} \\text{" + lab + "} & " + C.cls.map(([a, b]) => "[" + a + " \\,;\\, " + b + "[").join(" & ") + " \\\\ \\hline \\text{effectif} & " + C.e.join(" & ") + " \\end{array}");
const classesMoy = (lv) => () => { const C = CL(lv), ctr = C.cls.map(([a, b]) => (a + b) / 2), S = C.e.reduce((a, x, i) => a + x * ctr[i], 0), m = r6(S / C.N); if (String(m).split(".")[1] && String(m).split(".")[1].length > 2) return null;
return V("Une série est regroupée en classes : " + clTab(C, "classe") + ". Calcule la moyenne en prenant le centre de chaque classe.", m, "Centres : " + ctr.join(" ; ") + ". Moyenne " + M("\\frac{" + C.e.map((x, i) => x + " \\times " + N(ctr[i])).join(" + ") + "}{" + C.N + "} = " + N(m)) + ".", "classes-moy", [GR("Effectif total ?", C.N, C.N + ".")], [TR(r6(ctr.reduce((a, b) => a + b, 0) / ctr.length), "Pondère chaque centre par l'effectif de sa classe.")]); };
const classeMed = (lv) => () => { const C = CL(lv), half = C.N / 2; let c = 0, k = 0; for (; k < C.e.length; k++) { c += C.e[k]; if (c >= half) break; } if (c === half) return null;
return Object.assign(V("Série regroupée en classes : " + clTab(C, "classe") + ". Quelle est la borne inférieure de la classe médiane ?", C.cls[k][0], "Effectif total " + C.N + ", la moitié vaut " + N(half) + ". Effectifs cumulés : " + C.e.map((x, i) => C.e.slice(0, i + 1).reduce((a, b) => a + b, 0)).join(" ; ") + " : la médiane est dans la classe " + M("[" + C.cls[k][0] + " \\,;\\, " + C.cls[k][1] + "[") + ".", "classe-mediane", [], []), { shownOk: true }); };

own("stats", { 1: [old("stats", 1, ["moyenne"]), old("stats", 1, ["mode"]), old("stats", 1, ["ponderee"]), old("stats", 2, ["mediane-impair"]), old("stats", 3, ["decalage-moyenne"])],
2: [old("stats", 2, ["mediane-impair", "mediane-pair"]), old("stats", 2, ["mediane-tableau"]), old("stats", 2, ["valeur-manquante"]), classesMoy(2), classeMed(2)],
3: [old("stats", 3, ["ecart-type"]), old("stats", 3, ["transformation", "decalage-sigma", "decalage-moyenne"]), classesMoy(3), old("stats", 2, ["valeur-manquante"])] },
[["Moyenne (simple, pondérée, valeur manquante)", ["moyenne", "ponderee", "ponderee-20", "valeur-manquante", "note-manquante-20"]], ["Médiane, mode", ["mode", "mode-20", "mediane-impair", "mediane-pair", "mediane-tableau"]], ["Écart type ; effet d'une transformation", ["ecart-type", "decalage-moyenne", "transformation", "decalage-sigma"]], ["Séries regroupées en classes", ["classes-moy", "classe-mediane"]]],
["Moyenne, mode, moyenne pondérée, note manquante, médiane, + 10 à toutes les valeurs", "Médiane (pair, impair, tableau), moyenne pondérée, moyenne d'une série en classes, classe médiane", "Écart type, transformation d'une série, moyenne en classes, note à obtenir"]);

const freq10 = (lv) => () => { const T = pk([25, 40, 50, 80, 120, 200]), p = pk(lv === 1 ? [20, 40, 60, 75] : [12, 35, 45, 64, 85]), x = r6((p * T) / 100); if (!Number.isInteger(x)) return null; const t = lv === 3 ? 1 : 0;
if (t === 0) return V("Sur " + M(T) + " personnes interrogées, " + M(x) + " préfèrent le cinéma. Quelle est la fréquence de cette réponse (en %) ?", p, "Fréquence " + M("\\frac{" + x + "}{" + T + "} = " + N(p / 100) + " = " + PC(p)) + ".", "freq10", [GR("Fréquence en écriture décimale : " + M(x + " \\div " + T) + " = ?", p / 100, M(N(p / 100)) + ".")], [TR(p / 100, "Donne la fréquence en %."), TR(r6((T / x) * 100), "Effectif ÷ effectif total.")]);
const f = pk([0.15, 0.24, 0.32, 0.45]), N0 = pk([250, 400, 500, 1200]); return V("Dans une enquête, la réponse « vélo » a une fréquence de " + M(N(f)) + ". " + M(N(r6(f * N0))) + " personnes ont donné cette réponse. Combien de personnes ont été interrogées ?", N0, M("N = " + N(r6(f * N0)) + " \\div " + N(f) + " = " + N0) + ".", "freq10", [GR("Effectif total = effectif ÷ fréquence : " + M(N(r6(f * N0)) + " \\div " + N(f)) + " = ?", N0, M(N(N0)) + ".")], [TR(r6(f * f * N0), "Effectif = fréquence × effectif total, donc effectif total = effectif ÷ fréquence.")]); };


const FUS = [["deux classes de seconde", "la classe A", "la classe B", "élèves", "ont une calculatrice graphique"], ["deux lycées", "le lycée A", "le lycée B", "élèves", "mangent à la cantine"], ["deux salles de cinéma", "la salle A", "la salle B", "spectateurs", "ont moins de 25 ans"]];
const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);
const freqFus = (lv) => () => { const [what, A, B, w, act] = pk(FUS), big = /lycée/.test(what); let nA, nB, fA, fB, xA, xB, f, ok = false;
for (let t = 0; t < 200 && !ok; t++) { nA = pk(big ? [400, 600, 800, 1000] : [20, 24, 25, 28, 30, 32, 36, 40]); nB = pk(big ? [500, 900, 1200] : [20, 24, 25, 28, 30, 32, 36, 40]); fA = pk([20, 25, 40, 50, 60, 75]); fB = pk([20, 25, 40, 50, 60, 75]);
xA = (nA * fA) / 100; xB = (nB * fB) / 100; f = r6(((xA + xB) / (nA + nB)) * 100); ok = fA !== fB && nA !== nB && Number.isInteger(xA) && Number.isInteger(xB) && (lv === 2 || Number.isInteger(r6(f * 10))); }
if (!ok) return null; if (lv === 2) f = Math.round(f * 10) / 10;
if (lv === 2) return V("On réunit les résultats de " + what + ". " + cap(A) + " : " + nA + " " + w + ", dont " + M(PC(fA)) + " " + act + ". " + cap(B) + " : " + nB + " " + w + ", dont " + M(PC(fB)) + ". Quelle est la fréquence (en %, au dixième) de ceux qui " + act + " sur l'ensemble ?", f,
M("\\dfrac{" + xA + " + " + xB + "}{" + nA + " + " + nB + "} = \\dfrac{" + (xA + xB) + "}{" + (nA + nB) + "} \\approx " + PC(f)) + ".", "freq-fusion",
[GR("Effectif concerné dans " + A + " ?", xA, M(PC(fA) + " \\times " + nA + " = " + xA) + "."), GR("Effectif concerné dans " + B + " ?", xB, M(PC(fB) + " \\times " + nB + " = " + xB) + ".")],
[TR(r6((fA + fB) / 2), "Les deux séries n'ont pas le même effectif : on ne fait pas la moyenne des fréquences.")]);
return V("On réunit les résultats de " + what + " : " + (nA + nB) + " " + w + " en tout, dont " + M(PC(f)) + " " + act + ". " + cap(A) + " compte " + nA + " " + w + ", dont " + M(PC(fA)) + " " + act + ". Quelle est la fréquence (en %) de ceux qui " + act + " dans " + B + " ?", fB,
"Effectif total concerné : " + M(PC(f) + " \\times " + (nA + nB) + " = " + (xA + xB)) + " ; dans " + A + " : " + M(xA) + " ; dans " + B + " : " + M((xA + xB) - xA + " \\div " + nB + " = " + N(fB / 100) + " = " + PC(fB)) + ".", "freq-fusion-inv",
[GR("Effectif total qui " + act + " ?", xA + xB, M(PC(f) + " \\times " + (nA + nB) + " = " + (xA + xB)) + "."), GR("Dont dans " + A + " ?", xA, M(PC(fA) + " \\times " + nA + " = " + xA) + "."), GR("Effectif concerné dans " + B + " ?", xB, M((xA + xB) + " - " + xA + " = " + xB) + ".")],
[TR(r6(2 * f - fA), "On ne fait pas la moyenne des fréquences : passe par les effectifs."), TR(xB, "C'est un effectif : divise par " + nB + " pour la fréquence.")]); };
own("statfreq", { 1: [freq10(1), old("statfreq", 1, ["frequence", "effectif"]), old("statfreq", 1, ["tableau"]), old("statfreq", 2, ["frequence-cumulee", "cumule"]), old("statfreq", 3, ["angle"])],
2: [freq10(2), freqFus(2), old("statfreq", 2, ["frequence-cumulee"]), old("statfreq", 3, ["angle-vers-effectif"]), old("statfreq", 2, ["cumule"])],
3: [freqFus(3), freqFus(2), old("statfreq", 3, ["angle-vers-effectif"]), freq10(3), old("statfreq", 2, ["frequence-cumulee"])] },
[["Effectifs, fréquences, mode", ["freq10", "mode-20", "frequence", "effectif", "tableau"]], ["Réunir deux séries, fréquence manquante", ["freq-fusion", "freq-fusion-inv"]], ["Effectifs et fréquences cumulés", ["frequence-cumulee", "cumul-20", "cumule"]], ["Diagramme circulaire", ["angle", "angle-vers-pourcent", "angle-vers-effectif"]]],
["Fréquence en %, fréquence cumulée, effectif cumulé, mode, angle d'un secteur", "Fréquence, réunion de deux séries, fréquences cumulées, effectif d'un secteur", "Fréquence manquante d'une série, réunion de deux séries, effectif total connaissant une fréquence"]);

own("quartiles", { 1: [old("quartiles", 1, ["q1"]), old("quartiles", 1, ["mediane-5", "mediane-triee", "etendue", "max", "temperature"]), old("quartiles", 2, ["lecture-boite", "boite"]), old("quartiles", 3, ["valeur-extreme"])],
2: [old("quartiles", 2, ["quartile-Q1", "quartile-Q3"]), old("quartiles", 2, ["lecture-boite", "boite"]), old("quartiles", 2, ["salaires"]), old("quartiles", 3, ["eiq"]), old("quartiles", 3, ["valeur-extreme"])],
3: [old("quartiles", 3, ["eiq-15"]), old("quartiles", 3, ["eiq"]), old("quartiles", 3, ["valeur-extreme"]), old("quartiles", 2, ["lecture-boite"])] },
[["Médiane, quartiles, étendue d'une série", ["quartile-Q1", "quartile-Q3", "eiq-15", "eiq", "q1", "mediane-5", "mediane-triee", "etendue", "max", "temperature"]], ["Lire une boîte à moustaches ; écart interquartile", ["lecture-boite", "boite", "salaires"]], ["Interpréter (valeur extrême)", ["valeur-extreme"]]],
["Q1 d'une série triée, médiane, étendue, lire une boîte à moustaches, valeur extrême", "Quartiles, boîte, salaires, écart interquartile", "Écart interquartile de 15 valeurs, valeur extrême, boîte"]);

const pInt = () => { const ok = pk(["0", "1", "0{,}999", "\\frac{3}{7}", "37\\,\\%"]), bad = pk(["1{,}2", "-0{,}3", "\\frac{7}{5}", "120\\,\\%"]);
const o = sh([[M(ok), false], [M(bad), true, "Une probabilité est comprise entre 0 et 1."], [M(pk(["0{,}5", "\\frac{1}{3}", "0{,}05"])), false]]);
return choose("Lequel de ces nombres ne peut PAS être la probabilité d'un évènement ?", o, "Une probabilité est un nombre entre 0 et 1 (de 0 % à 100 %) : " + M(bad) + " ne convient pas.", "p-intervalle"); };
const pContraire = (lv) => () => { if (lv === 3) { const n = ri(2, 4), d = pk([6, 2]), Pn = Math.pow(d === 6 ? 5 / 6 : 1 / 2, n); return VF("On lance " + n + " fois " + (d === 6 ? "un dé équilibré à 6 faces" : "une pièce équilibrée") + ". Quelle est la probabilité d'obtenir au moins une fois " + (d === 6 ? "un 6" : "« pile »") + " ? (fraction)", 1 - Pn, "Évènement contraire : « jamais " + (d === 6 ? "de 6" : "pile") + " », de probabilité " + M(FrS(Math.round(Pn * Math.pow(d, n)), Math.pow(d, n))) + " ; donc " + M("1 - " + FrS(Math.round(Pn * Math.pow(d, n)), Math.pow(d, n)) + " = " + FrS(Math.round((1 - Pn) * Math.pow(d, n)), Math.pow(d, n))) + ".", "p-contraire", [], [TR(Pn, "C'est la probabilité du contraire.")]); }
const p = lv === 1 ? ri(5, 95) / 100 : ri(11, 89) / 100; return V("La probabilité qu'un évènement " + M("A") + " se réalise est " + M(N(p)) + ". Quelle est la probabilité de l'évènement contraire " + M("\\overline{A}") + " ?", r6(1 - p), M("P(\\overline{A}) = 1 - P(A) = 1 - " + N(p) + " = " + N(r6(1 - p))) + ".", "p-contraire", [], [TR(p, "C'est P(A) ; on demande l'évènement contraire.")]); };
const pSomme = (lv) => () => { const u = lv === 1 ? 0.05 : 0.01, ps = Array.from({ length: 5 }, () => r6(ri(lv === 1 ? 1 : 4, lv === 1 ? 4 : 19) * u)); if (ps.reduce((a, b) => a + b, 0) > 0.92) return null; const last = r6(1 - ps.reduce((a, b) => a + b, 0)), t = lv === 1 ? 0 : pk([0, 1]);
const tab = M("\\begin{array}{c|cccccc} \\text{face} & 1 & 2 & 3 & 4 & 5 & 6 \\\\ \\hline P & " + ps.map(N).join(" & ") + " & ? \\end{array}");
if (t === 0) return V("Un dé truqué a la loi de probabilité suivante : " + tab + ". Quelle est la probabilité d'obtenir 6 ?", last, "La somme des probabilités vaut 1 : " + M("1 - (" + ps.map(N).join(" + ") + ") = " + N(last)) + ".", "p-somme", [], [TR(r6(1 / 6), "Le dé est truqué : utilise la somme des probabilités.")]);
const pp = r6(ps[1] + ps[3] + last); return V("Un dé truqué a la loi de probabilité suivante : " + tab + ". Quelle est la probabilité d'obtenir un nombre pair ?", pp, "P(6) = " + M(N(last)) + " ; " + M("P(\\text{pair}) = P(2) + P(4) + P(6) = " + N(ps[1]) + " + " + N(ps[3]) + " + " + N(last) + " = " + N(pp)) + ".", "p-somme", [GR("P(6) ?", last, M(N(last)) + ".")], [TR(0.5, "Le dé est truqué : additionne les probabilités des issues.")]); };
const pCard = (lv) => () => { const r = ri(2, 9), v = ri(2, 9), b = ri(1, 6), T = r + v + b, t = lv === 1 ? 0 : 1;
if (t === 0) return VF("Une urne contient " + r + " boules rouges, " + v + " vertes et " + b + " bleues, indiscernables au toucher. On tire une boule au hasard. Quelle est la probabilité qu'elle soit verte ? (fraction)", v / T, "Équiprobabilité : " + M("P = \\frac{\\text{Card}(A)}{\\text{Card}(\\Omega)} = \\frac{" + v + "}{" + T + "}" + (gcd(v, T) > 1 ? " = " + FrS(v, T) : "")) + ".", "p-card", [], [TR(v / (T - v), "On divise par le nombre TOTAL de boules.")]);
const n = pk([20, 30, 40, 50]), k = pk([3, 4, 5]), m = Math.floor(n / k); return VF("On tire au hasard une carte parmi " + n + " cartes numérotées de 1 à " + n + ". Quelle est la probabilité d'obtenir un multiple de " + k + " ? (fraction)", m / n, "Il y a " + m + " multiples de " + k + " entre 1 et " + n + " : " + M("P = \\frac{" + m + "}{" + n + "} = " + FrS(m, n)) + ".", "p-card", [], [TR(1 / k, "Compte les multiples de " + k + " entre 1 et " + n + ".")]); };
own("proba", { 1: [pInt, pContraire(1), pSomme(1), pCard(1), old("proba", 1, ["urne", "tombola", "ampoules", "de-*"]), old("proba", 2, ["somme", "produit"])],
2: [pSomme(2), pCard(2), old("proba", 2, ["pieces", "remise"]), old("proba", 2, ["somme", "produit"]), pContraire(2)],
3: [old("proba", 3, ["meme-couleur", "sans-remise-rv", "sans-remise-rr"]), old("proba", 3, ["au-moins-*"]), pSomme(3), pContraire(3)] },
[["Probabilité entre 0 et 1 ; évènement contraire", ["p-intervalle", "p-contraire", "erreur"]], ["Somme des probabilités des issues ; équiprobabilité", ["p-somme", "p-card", "urne", "tombola", "ampoules", "de-*"]], ["Deux épreuves ou plus (tableau, arbre)", ["pieces", "remise", "somme", "produit", "meme-couleur", "au-moins-*", "sans-remise-*"]]],
["Probabilité entre 0 et 1, évènement contraire, dé truqué, Card(A)/Card(Ω), deux dés", "Somme des issues, multiples de k, pièces, tirage avec remise", "Tirage sans remise, au moins une fois, dé truqué, contraire"]);

own("probcond", { 1: [old("probcond", 1, ["case-manquante"]), old("probcond", 1, ["marginale"]), old("probcond", 1, ["conditionnelle"]), old("probcond", 2, ["arbre-inter"])],
2: [old("probcond", 2, ["pab-tableau"]), old("probcond", 2, ["arbre-inter"]), old("probcond", 1, ["case-manquante"]), old("probcond", 3, ["definition"])],
3: [old("probcond", 3, ["faux-positifs"]), old("probcond", 3, ["definition"]), old("probcond", 3, ["pba-tableau"]), old("probcond", 2, ["arbre-inter"])] },
[["Tableau croisé : compléter, fréquences marginales", ["case-manquante", "marginale"]], ["Probabilité conditionnelle (tableau)", ["conditionnelle", "pab-tableau", "pba-tableau", "definition"]], ["Arbre pondéré : probabilité d'un chemin", ["arbre-inter"]], ["Inverser le conditionnement (faux positifs)", ["faux-positifs"]]],
["Compléter un tableau croisé, fréquence marginale, fréquence conditionnelle, chemin d'un arbre", "P_A(B) dans un tableau, chemin d'un arbre, case manquante, définition", "Faux positifs, P(A ∩ B) ÷ P(A), P_B(A) dans un tableau, arbre"]);

own("algopy", { 1: [old("algopy", 1, ["affectations"]), old("algopy", 1, ["fonction"]), old("algopy", 1, ["remise"]), old("algopy", 2, ["ecart"]), old("algopy", 3, ["boucle-for"])],
2: [old("algopy", 2, ["si-sinon"]), old("algopy", 2, ["syracuse"]), old("algopy", 2, ["ecart"]), old("algopy", 1, ["fonction"]), old("algopy", 3, ["suite"])],
3: [old("algopy", 3, ["boucle-while"]), old("algopy", 3, ["boucle-for"]), old("algopy", 3, ["suite"]), old("algopy", 2, ["syracuse"]), old("algopy", 1, ["remise"])] },
[["Affectations, formule, fonction", ["affectations", "fonction", "remise"]], ["Instruction conditionnelle", ["si-sinon", "syracuse", "ecart"]], ["Boucles bornées et non bornées", ["boucle-for", "boucle-while", "suite"]]],
["Affectations, fonction, remise, si-sinon, boucle for", "Si-sinon, Syracuse, écart, fonction, suite", "Boucle while, boucle for, suite, Syracuse, remise"]);


own("trigo", { 1: [old("trigo", 1, ["cos-adj"]), old("trigo", 1, ["tan-opp"]), old("trigo", 1, ["sin-opp"]), old("trigo", 2, ["atan"]), old("trigo", 2, ["erreur"])],
2: [old("trigo", 2, ["hyp"]), old("trigo", 2, ["asin"]), old("trigo", 2, ["erreur"]), old("trigo", 2, ["atan"])],
3: [old("trigo", 3, ["echelle", "route"]), old("trigo", 3, ["immeuble"]), old("trigo", 2, ["asin", "atan"]), old("trigo", 2, ["hyp"])] },
[["Calculer une longueur (cosinus, sinus, tangente)", ["cos-adj", "tan-opp", "sin-opp", "hyp"]], ["Calculer un angle", ["asin", "atan"]], ["Problèmes (échelle, pente d'une route, hauteur)", ["echelle", "route", "immeuble"]], ["Repérer une erreur de rapport", ["erreur"]]],
["Côté adjacent, opposé, par cos, sin, tan ; angle par la tangente ; erreur", "Hypoténuse, angle par le sinus ou la tangente, erreur de rapport", "Échelle, pente d'une route, hauteur d'un immeuble, angle"]);
own("pyth", { 1: [old("pyth", 1, ["cath", "hyp"]), old("pyth", 1, ["echelle-fenetre", "rando"]), old("pyth", 1, ["cerfvolant", "mat", "echelle"]), old("pyth", 2, ["repere"])],
2: [old("pyth", 2, ["parc", "tyrolienne", "rampe-sol", "terrain"]), old("pyth", 2, ["repere"]), old("pyth", 2, ["hyp-exact", "cath-exact"]), old("pyth", 2, ["erreur"])],
3: [old("pyth", 3, ["rampe", "jogging", "toboggan"]), old("pyth", 3, ["hauteur-angle-droit", "perimetre"]), old("pyth", 3, ["carrecercle"]), old("pyth", 3, ["isorect"])] },
[["Calculer l'hypoténuse ou un côté de l'angle droit", ["cath", "hyp", "hyp-exact", "cath-exact", "erreur", "isorect"]], ["Problèmes concrets", ["echelle-fenetre", "rando", "cerfvolant", "echelle", "mat", "parc", "tyrolienne", "rampe-sol", "terrain", "rampe", "jogging", "toboggan"]], ["Pythagore dans une figure ou un repère", ["repere", "hauteur-angle-droit", "perimetre", "carrecercle"]]],
["Hypoténuse, côté de l'angle droit, échelle, randonnée, distance dans un repère", "Traverser un parc, tyrolienne, valeur exacte, erreur, repère", "Rampe, jogging, triangle rectangle isocèle, carré inscrit, périmètre"]);
own("thales", { 1: [old("thales", 1, ["DE", "AE"]), old("thales", 1, ["papillon", "egalite"]), old("thales", 1, ["immeuble", "mat", "arbre"]), old("thales", 1, ["semblables"])],
2: [old("thales", 2, ["papillon-dec"]), old("thales", 2, ["erreur"]), old("thales", 2, ["homme-ombre"]), old("thales", 2, ["DB", "decimal"]), old("thales", 2, ["semblables-aire"])],
3: [old("thales", 3, ["equation", "trapeze"]), old("thales", 3, ["papillon-somme"]), old("thales", 3, ["etang", "riviere", "puits"]), old("thales", 2, ["semblables-aire"])] },
[["Configuration triangle : calculer une longueur", ["DE", "AE", "DB", "decimal", "equation", "trapeze"]], ["Configuration papillon", ["papillon", "papillon-dec", "papillon-somme", "egalite"]], ["Problèmes (ombres, distances inaccessibles)", ["immeuble", "mat", "arbre", "homme-ombre", "etang", "riviere", "puits"]], ["Triangles semblables ; repérer une erreur", ["semblables", "semblables-aire", "erreur"]]],
["Calculer DE ou AE, papillon, ombre d'un immeuble, triangles semblables", "Papillon décimal, erreur, ombre d'une personne, DB, aires de triangles semblables", "Équation, trapèze, papillon et somme, étang, rivière, puits"]);
globalThis.FR_SHOW = Object.assign(globalThis.FR_SHOW || {}, { 10: ["pyth", "thales", "trigo"] });

if (typeof PROBX !== "undefined" && typeof FIG !== "undefined") (function () {
const G = 10, { ri: ri2, pk: pk2, N: N2, X, NP: NP2, SET, PB, PX } = frDefis(G);
const lin = (a, b) => (a === 1 ? "" : a === -1 ? "-" : a) + "x" + (b ? (b < 0 ? " - " + -b : " + " + b) : "");


const ETOILE = [["Proxima du Centaure", 4.0, 13], ["Sirius", 8.1, 13], ["Véga", 2.4, 14], ["Arcturus", 3.5, 14]];
PX("ordgr", () => { const [e, m, x] = pk2(ETOILE), AL = 3e5 * 365 * 86400, d = m * Math.pow(10, x), an = Math.round((d / AL) * 10) / 10;
return PB("annee-lumiere10", "La lumière parcourt environ " + M("3 \\times 10^{5}") + " km par seconde. L'étoile " + e + " est à environ " + M(N2(m) + " \\times 10^{" + x + "}") + " km de la Terre.",
[["a) Nombre de secondes dans une année de 365 jours", 365 * 86400], ["b) Distance parcourue par la lumière en un an (km) : écris-la " + M("a \\times 10^{n}") + " avec " + M("1 \\le a < 10") + ", tape " + M("n"), 12], ["c) Combien d'années la lumière de " + e + " met-elle à nous parvenir ? (au dixième, calculatrice permise)", an, 0.1]],
["a) 365 × 24 × 3 600. b) 3 × 10⁵ × 3,15 × 10⁷ : additionne les exposants.", "c) Divise la distance de l'étoile par la distance parcourue en un an."],
"a) " + M("365 \\times 86\\,400 = 31\\,536\\,000") + " s. b) " + M("3 \\times 10^{5} \\times 3{,}1536 \\times 10^{7} \\approx 9{,}46 \\times 10^{12}") + " km : " + M("n = 12") + ". c) " + M("\\dfrac{" + N2(m) + " \\times 10^{" + x + "}}{9{,}46 \\times 10^{12}} \\approx " + N2(an)) + " ans.");
});
PX("ordgr", () => { const P = pk2([[1.2, 5], [2.5, 5], [5, 5], [8, 5]]), h = P[0] * Math.pow(10, P[1]), l = pk2([140, 150, 160]), jour = h * l, an = (jour / 1000) * 365, pis = an / 2500, nOf2 = (v) => Math.floor(Math.log10(v) + 1e-9);
return PB("eau-ville10", "Une ville compte environ " + M(N2(P[0]) + " \\times 10^{" + P[1] + "}") + " habitants ; chaque habitant utilise en moyenne " + l + " L d'eau par jour. Pour chaque question, écris le résultat " + M("a \\times 10^{n}") + " avec " + M("1 \\le a < 10") + " et tape " + M("n") + ".",
[["a) Volume d'eau utilisé par la ville en un jour (L)", nOf2(jour)], ["b) Volume utilisé en un an (365 jours), en m³ (1 m³ = 1 000 L)", nOf2(an)], ["c) Une piscine olympique contient 2 500 m³. Combien de piscines olympiques la ville remplirait-elle en un an ?", nOf2(pis)]],
["a) Multiplie le nombre d'habitants par " + l + ".", "b) Divise par 1 000, puis multiplie par 365. c) Divise par 2 500 = 2,5 × 10³."],
"a) " + M(N2(P[0]) + " \\times 10^{" + P[1] + "} \\times " + l + " \\approx " + N2(Number((jour / Math.pow(10, nOf2(jour))).toPrecision(3))) + " \\times 10^{" + nOf2(jour) + "}") + " L. b) " + M("\\approx " + N2(Number((an / Math.pow(10, nOf2(an))).toPrecision(3))) + " \\times 10^{" + nOf2(an) + "}") + " m³. c) " + M("\\approx " + N2(Number((pis / Math.pow(10, nOf2(pis))).toPrecision(3))) + " \\times 10^{" + nOf2(pis) + "}") + " piscines.");
});
PX("valnum", () => { const kmh = pk2([216, 252, 288, 324]), v = kmh / 3.6, E = 0.5 * 4e5 * v * v, n = Math.floor(Math.log10(E) + 1e-9);
return PB("tgv-energie10", "Une rame de TGV a une masse d'environ " + M("m = 4 \\times 10^{5}") + " kg et roule à " + kmh + " km/h. Son énergie cinétique est " + M("E = \\frac{1}{2} m v^2") + " (E en J, v en m/s).",
[["a) Vitesse en m/s", v], ["b) Énergie cinétique : écris-la " + M("a \\times 10^{n}") + " avec " + M("1 \\le a < 10") + ", tape " + M("n"), n], ["c) Par combien l'énergie est-elle multipliée si la vitesse double ?", 4]],
["a) Divise par 3,6.", "b) " + M("\\frac{1}{2} \\times 4 \\times 10^{5} = 2 \\times 10^{5}") + ". c) La vitesse est au carré."],
"a) " + M(kmh + " \\div 3{,}6 = " + v) + " m/s. b) " + M("E = 2 \\times 10^{5} \\times " + v + "^2 = " + N2(E / Math.pow(10, n)) + " \\times 10^{" + n + "}") + " J. c) " + M("(2v)^2 = 4v^2") + " : l'énergie est multipliée par 4.");
});
PX("valnum", () => { const a = pk2([1, 2, 3]), b = pk2([2, 3, 5, 7]), c = a * a - b, X = a + " - \\sqrt{" + b + "}";
return PB("racine-solution10", "On pose " + M("x = " + X) + " et " + M("E = x^2 - " + 2 * a + "x" + (c < 0 ? " - " + -c : " + " + c)) + ".",
[["a) " + M("x^2 = p - q\\sqrt{" + b + "}") + " : que vaut " + M("p") + " ?", a * a + b], ["b) Que vaut " + M("q") + " ?", 2 * a], ["c) Valeur exacte de " + M("E"), 0]],
["a) Identité " + M("(u - v)^2 = u^2 - 2uv + v^2") + ".", "c) Remplace " + M("x^2") + " et " + M(2 * a + "x") + " : les radicaux s'éliminent. Que peut-on dire de " + M("x") + " ?"],
"a) " + M("(" + X + ")^2 = " + a * a + " - " + 2 * a + "\\sqrt{" + b + "} + " + b + " = " + (a * a + b) + " - " + 2 * a + "\\sqrt{" + b + "}") + ". c) " + M("E = " + (a * a + b) + " - " + 2 * a + "\\sqrt{" + b + "} - " + 2 * a * a + " + " + 2 * a + "\\sqrt{" + b + "}" + (c < 0 ? " - " + -c : " + " + c) + " = 0") + " : " + M(X) + " est solution de l'équation " + M("E = 0") + ".");
});
PX("fimg", () => {
const a = ri2(1, 5), b = R.nz(-6, 6), c = ri2(2, 3), d = R.nz(-5, 5); if (b === 0 || d === 0 || c * (-b) === -d * 1) return null;
const f = (x) => (x - a) * (c * x + d), A = c, B = d - a * c, C0 = -a * d;
if (B === 0) return null; const z2 = -d / c, y = C0;
return PB("formes10", "On considère " + M("f(x) = (x - " + a + ")(" + lin(c, d) + ")") + ".",
[["a) Développe " + M("f(x)") + " : coefficient de " + M("x"), B], ["b) Antécédents de 0 par " + M("f") + " (sépare par « ; », fraction acceptée)", SET([a, z2])], ["c) Image de 0 par " + M("f"), C0], ["d) Antécédents de " + M(y) + " par " + M("f") + " (sépare par « ; », fraction acceptée)", SET([0, -B / A])]],
["b) Utilise la forme factorisée : un produit est nul si l'un de ses facteurs est nul.", "d) Utilise la forme développée : " + A + "x² + " + B + "x + " + C0 + " = " + C0 + " donne " + A + "x² + " + B + "x = 0, puis factorise par x."],
"a) " + M("f(x) = " + A + "x^2" + (B < 0 ? " - " + -B : " + " + B) + "x" + (C0 < 0 ? " - " + -C0 : " + " + C0)) + " : " + X(B) + ". b) " + M("x - " + a + " = 0") + " ou " + M(lin(c, d) + " = 0") + " : " + M(a) + " et " + M(z2 === Math.round(z2) ? String(z2) : (z2 < 0 ? "-" : "") + "\\frac{" + Math.abs(d) + "}{" + c + "}") + ". c) " + M("f(0) = " + C0) + ". d) " + M(A + "x^2" + (B < 0 ? " - " + -B : " + " + B) + "x = 0 \\iff x(" + lin(A, B) + ") = 0") + " : 0 et " + M(N2(-B / A).replace(/\{,\}/, "{,}")) + ".");
});
PX("fimg", () => {
const k = R.nz(-5, 5), cc = R.nz(-6, 6), x1 = R.nz(-3, 3); if (k === 0) return null;
const f = (x) => x * x + cc, g = (x) => k * x + cc;
return PB("intersection10", "On considère " + M("f(x) = x^2" + (cc < 0 ? " - " + -cc : " + " + cc)) + " et " + M("g(x) = " + lin(k, cc)) + ", de courbes " + M("\\mathcal{C}_f") + " et " + M("\\mathcal{C}_g") + ".",
[["a) Ordonnée du point de " + M("\\mathcal{C}_f") + " d'abscisse " + M(x1), f(x1)], ["b) Le point " + M("A(" + x1 + " \\,;\\, " + g(x1) + ")") + " est-il sur " + M("\\mathcal{C}_f") + " ? Tape 1 pour oui, 0 pour non.", f(x1) === g(x1) ? 1 : 0], ["c) Abscisses des points d'intersection de " + M("\\mathcal{C}_f") + " et " + M("\\mathcal{C}_g") + " (sépare par « ; »)", SET([0, k])]],
["a) Calcule f(" + x1 + "). b) Compare f(" + x1 + ") avec l'ordonnée de A.", "c) Résous f(x) = g(x) : x² = " + k + "x, puis factorise par x."],
"a) " + M("f(" + x1 + ") = " + f(x1)) + ". b) " + (f(x1) === g(x1) ? "Oui : " + M("f(" + x1 + ") = " + g(x1)) + "." : "Non : " + M("f(" + x1 + ") = " + f(x1) + " \\neq " + g(x1)) + ".") + " c) " + M("x^2" + (cc < 0 ? " - " + -cc : " + " + cc) + " = " + lin(k, cc) + " \\iff x(x" + (k < 0 ? " + " + -k : " - " + k) + ") = 0") + " : 0 et " + M(k) + ".");
});
PX("lectgraph", () => {
const a = pk2([1, -1]), h = ri2(-2, 2), kk = a > 0 ? ri2(-4, -1) : ri2(1, 4), f = (x) => a * (x - h) ** 2 + kk;
const m = R.nz(-2, 2), p0 = ri2(-3, 3), g = (x) => m * x + p0, ints = []; for (let x = -6; x <= 6; x++) if (f(x) === g(x)) ints.push(x);
if (ints.length !== 2 || ints.some((x) => Math.abs(g(x)) > 5)) return null; const [p, q] = ints, x1 = pk2([h - 1, h + 1, h + 2].filter((x) => Math.abs(f(x)) <= 5)); if (x1 === undefined) return null;
const op = pk2(["\\le", "\\ge"]), below = op === "\\le", ivs = (a > 0) === below ? [[p, true, q, true]] : [[-Infinity, false, p, true], [q, true, Infinity, false]];
return PB("lecture-ineq10", "Le graphique montre la courbe d'une fonction " + M("f") + " et la droite d'une fonction affine " + M("g") + ". Les points utiles sont sur le quadrillage.",
[["a) Lis " + M("f(" + x1 + ")"), f(x1)], ["b) Lis " + M("g(0)") + ", puis donne le coefficient directeur de " + M("g") + " : tape le coefficient directeur.", m], ["c) Solutions de " + M("f(x) = g(x)") + " (sépare par « ; »)", SET([p, q])], ["d) Solutions de " + M("f(x) " + op + " g(x)") + " (intervalle ou réunion d'intervalles)", { kind: "solset", ivs }]],
["a) Pars de " + x1 + " sur l'axe des abscisses jusqu'à la courbe. b) La droite passe par (0 ; " + p0 + ") ; quand x augmente de 1, de combien varie y ?", "c) Abscisses des points d'intersection. d) f(x) " + (below ? "≤" : "≥") + " g(x) là où la courbe est " + (below ? "sous" : "au-dessus de") + " la droite (bornes comprises)."],
"a) " + M("f(" + x1 + ") = " + f(x1)) + ". b) " + M("g(0) = " + p0) + ", coefficient directeur " + M(m) + ". c) " + M(p) + " et " + M(q) + ". d) " + M(SolSet.show(ivs, true)) + ".",
FIG.plot([{ f }, { f: g }], [], { numbers: true, xr: [-6, 6], yr: [-6, 6], label: "courbe et droite" }));
});
})();



const plus10 = (id, lv, fns, tech) => { const L = FN10[id] && FN10[id][lv]; if (!L) return; L.push(...fns);
const T = (T10[id] = T10[id] || []), g = T.find((x) => x[0] === tech[0]); if (g) tech[1].forEach((c) => g[1].includes(c) || g[1].push(c)); else T.push([tech[0], tech[1].slice()]);
if (C10[id] && typeof C10[id][lv - 1] === "string" && !C10[id][lv - 1].includes(tech[0])) C10[id][lv - 1] += " ; " + tech[0]; };
const rt10 = (f) => () => { for (let k = 0; k < 60; k++) { const q = f(); if (q) return q; } return null; };
const PF = [[2, 3], [2, 5], [3, 5], [2, 7], [3, 7], [5, 7], [2, 11], [3, 11]];
const irrDec = () => { const [p, q] = pk(PF), r = pk([3, 5, 7, 11, 13].filter((x) => x !== p && x !== q)), e = [ri(1, 3), ri(1, 2), ri(0, 2), ri(1, 2)];
const num = Math.pow(p, e[0]) * Math.pow(q, e[1]) * (e[2] ? Math.pow(r, e[2]) : 1), den = Math.pow(p, e[3]) * Math.pow(q, ri(1, 2)) * (e[2] ? 1 : r);
if (num > 3000 || den > 3000 || gcd(num, den) === 1) return null;
const pw = (b, k) => (k === 1 ? String(b) : b + "^{" + k + "}"), D = (n) => { const o = []; for (const b of [2, 3, 5, 7, 11, 13]) { let k = 0, m = n; while (m % b === 0) { m /= b; k++; } if (k) o.push(pw(b, k)); } return o.join(" \\times "); };
const g = gcd(num, den);
return VF("On donne " + M(num + " = " + D(num)) + " et " + M(den + " = " + D(den)) + ". Écris " + M(Fr(num, den)) + " sous forme irréductible.", num / den,
"On simplifie par les facteurs communs (" + M(D(g)) + ", soit " + M(g) + ") : " + M(Fr(num, den) + " = " + Fr(D(num), D(den)) + " = " + FrS(num, den)) + ".", "irreductible-decomp",
[GR("Produit des facteurs communs ?", g, M(D(g) + " = " + g) + ".")], []); };
const irrQ = () => { const ok = (() => { for (let t = 0; t < 50; t++) { const a = ri(7, 60), b = ri(7, 90); if (a !== b && gcd(a, b) === 1 && a % 2 + b % 2 >= 1) return [a, b]; } return [13, 21]; })();
const bad = [3, 7, 11].map((k) => { const a = k * ri(2, 9), b = k * ri(3, 12); return a === b || gcd(a, b) === 1 ? null : [a, b]; }).filter(Boolean);
if (bad.length < 3) return null;
const opts = sh([[M(Fr(ok[0], ok[1])), true, ""], ...bad.map(([a, b]) => [M(Fr(a, b)), false, "Numérateur et dénominateur sont tous deux divisibles par " + gcd(a, b) + " : " + M(Fr(a, b) + " = " + FrS(a, b)) + "."])]);
return choose("Laquelle de ces fractions est irréductible ?", opts, M(Fr(ok[0], ok[1])) + " : " + M(ok[0]) + " et " + M(ok[1]) + " n'ont aucun diviseur commun autre que 1. Les autres se simplifient.", "irreductible-qcm"); };
plus10("fracops", 1, [rt10(irrDec), rt10(irrQ)], ["Forme irréductible (décompositions, reconnaître)", ["irreductible-decomp", "irreductible-qcm"]]);
plus10("fracops", 2, [rt10(irrDec)], ["Forme irréductible (décompositions, reconnaître)", ["irreductible-decomp"]]);
const encQ = () => { const [n, d] = pk([[22, 7], [10, 3], [17, 6], [25, 7], [11, 9], [29, 11], [40, 13], [5, 12]]), k = pk([1, 2]), st = Math.pow(10, -k), lo = r6(Math.floor((n / d) / st) * st);
return V("Donne l'encadrement de " + M(Fr(n, d)) + " par deux décimaux consécutifs d'amplitude " + M(N(st)) + " : " + M("a \\lt " + Fr(n, d) + " \\lt a + " + N(st)) + ". Que vaut " + M("a") + " ?", lo,
M(Fr(n, d) + " \\approx " + N(r6(Math.floor((n / d) * 1e5) / 1e5))) + "… donc " + M(N(lo) + " \\lt " + Fr(n, d) + " \\lt " + N(r6(lo + st))) + " : " + M("a = " + N(lo)) + " (troncature, pas arrondi).", "encadrement-quotient",
[GR("Valeur approchée de " + M(Fr(n, d)) + " à " + M("10^{-4}") + " près ?", r6(Math.floor((n / d) * 1e4) / 1e4), M(N(r6(Math.floor((n / d) * 1e4) / 1e4))) + ".")], [TR(r6(Math.round((n / d) / st) * st), "On veut a < " + n + "/" + d + " : on tronque, on n'arrondit pas."), TR(r6(lo + st), "C'est la borne supérieure a + " + N(st) + ".")]); };
const encR = () => { const n = pk([2, 3, 5, 6, 7, 8, 10, 11, 13, 15, 17, 19]), k = pk([1, 2]), st = Math.pow(10, -k), lo = r6(Math.floor(Math.sqrt(n) / st) * st);
return V("Donne l'encadrement de " + M("\\sqrt{" + n + "}") + " par deux décimaux consécutifs d'amplitude " + M(N(st)) + " : " + M("a \\lt \\sqrt{" + n + "} \\lt a + " + N(st)) + ". Que vaut " + M("a") + " ? (vérifie en élevant au carré)", lo,
M(N(lo) + "^2 = " + N(r6(lo * lo)) + " \\lt " + n) + " et " + M(N(r6(lo + st)) + "^2 = " + N(r6((lo + st) * (lo + st))) + " \\gt " + n) + " : " + M(N(lo) + " \\lt \\sqrt{" + n + "} \\lt " + N(r6(lo + st))) + ", donc " + M("a = " + N(lo)) + ".", "encadrement-racine",
[GR("Carré de " + M(N(lo)) + " ?", r6(lo * lo), M(N(r6(lo * lo))) + ".")], [TR(r6(Math.round(Math.sqrt(n) / st) * st), "Encadrement : a est la troncature (a² < " + n + "), pas l'arrondi."), TR(r6(lo + st), "C'est la borne supérieure.")]); };
plus10("decarr", 1, [rt10(encQ)], ["Encadrer un quotient, une racine carrée (amplitude donnée)", ["encadrement-quotient"]]);
plus10("decarr", 2, [rt10(encR), rt10(encQ)], ["Encadrer un quotient, une racine carrée (amplitude donnée)", ["encadrement-racine", "encadrement-quotient"]]);
const drInter = () => { const x = ri(-5, 6), y = ri(-6, 6); let m1, m2; do { m1 = pk([1, -1]) * ri(1, 4); m2 = pk([1, -1]) * ri(1, 4); } while (m1 === m2); const p1 = y - m1 * x, p2 = y - m2 * x;
const eq = (m, p) => "y = " + (m === 1 ? "" : m === -1 ? "-" : m) + "x" + (p ? sg(p) : "");
if (!p1 || !p2 || [Math.abs(m1), Math.abs(m2), Math.abs(p1), Math.abs(p2)].includes(Math.abs(x))) return null;
return V("Les droites " + M("d_1 : " + eq(m1, p1)) + " et " + M("d_2 : " + eq(m2, p2)) + " sont sécantes. Quelle est l'abscisse de leur point d'intersection ?", x,
"Les coefficients directeurs sont différents (" + M(m1) + " et " + M(m2) + ") : les droites sont sécantes. On résout " + M((m1 === 1 ? "" : m1 === -1 ? "-" : m1) + "x" + (p1 ? sg(p1) : "") + " = " + (m2 === 1 ? "" : m2 === -1 ? "-" : m2) + "x" + (p2 ? sg(p2) : "")) + " : " + M((m1 - m2) + "x = " + (p2 - p1)) + ", " + M("x = " + x) + " (et " + M("y = " + y) + ").", "secantes-intersection",
[GR("Coefficient de " + M("x") + " après regroupement (" + M((m1) + " - " + NP(m2)) + ") ?", m1 - m2, M(m1 - m2) + ".")], [TR(y, "C'est l'ordonnée ; on demande l'abscisse x."), TR(-x, "Attention au signe en divisant.")]); };
const drParQ = () => { const a = pk([1, 2, 3, -1, -2]), b = pk([1, 2, 3, -1, -3]), k = pk([2, 3, -1, -2]), par = R.rand() < 0.5, a2 = par ? k * a : k * a + pk([1, -1]), b2 = k * b, c1 = ri(1, 9) * pk([1, -1]), c2 = ri(1, 9) * pk([1, -1]);
if (!par && a2 * b === a * b2) return null; if (par && c2 === k * c1) return null;
const eq = (u, v, w) => (u === 1 ? "" : u === -1 ? "-" : u) + "x" + (v < 0 ? " - " + (v === -1 ? "" : -v) : " + " + (v === 1 ? "" : v)) + "y" + sg(w) + " = 0";
const opts = [["parallèles (et distinctes)", par], ["sécantes", !par]];
return choose("Les droites " + M("d_1 : " + eq(a, b, c1)) + " et " + M("d_2 : " + eq(a2, b2, c2)) + " sont-elles parallèles ou sécantes ?", opts.map((o) => [o[0], o[1], "Compare les vecteurs directeurs (−b ; a) : colinéaires ↔ parallèles."]),
"Vecteurs directeurs " + M("\\vec{u}(" + -b + " \\,;\\, " + a + ")") + " et " + M("\\vec{v}(" + -b2 + " \\,;\\, " + a2 + ")") + " : " + M(NP(-b) + " \\times " + NP(a2) + " - " + NP(a) + " \\times " + NP(-b2) + " = " + (-b * a2 + a * b2)) + (par ? " : ils sont colinéaires, les droites sont parallèles (et distinctes)." : " ≠ 0 : ils ne sont pas colinéaires, les droites sont sécantes."), "parallele-qcm"); };
plus10("droites", 1, [rt10(drParQ)], ["Droites parallèles ou sécantes ; point d'intersection", ["parallele-qcm"]]);
plus10("droites", 2, [rt10(drInter), rt10(drParQ)], ["Droites parallèles ou sécantes ; point d'intersection", ["secantes-intersection", "parallele-qcm"]]);
const tabPct = () => { const [G, A, B] = pk([["élèves", "filles", "demi-pensionnaires"], ["salariés", "cadres", "télétravailleurs"], ["clients", "adhérents", "acheteurs en ligne"], ["joueurs", "juniors", "licenciés"]]), n = pk([200, 400, 500, 800, 250]), nA = n * pk([0.4, 0.45, 0.6, 0.55, 0.36]), p = pk([20, 25, 30, 40, 60, 75, 80]), nAB = r6(nA * p / 100);
if (!Number.isInteger(nA) || !Number.isInteger(nAB)) return null; const nB = nAB + ri(10, Math.max(11, (n - nA) / 2)), nnAB = r6(n - nA - (nB - nAB));
if (nnAB <= 0) return null;
return V("Parmi " + M(n) + " " + G + ", " + M(nA) + " sont des " + A + " ; " + M(p + "\\,\\%") + " des " + A + " sont des " + B + ", et il y a " + M(nB) + " " + B + " en tout. Complète le tableau croisé : combien de " + G + " ne sont ni des " + A + " ni des " + B + " ?", nnAB,
A.charAt(0).toUpperCase() + A.slice(1) + " et " + B + " : " + M(p + "\\,\\% \\times " + nA + " = " + nAB) + ". " + B.charAt(0).toUpperCase() + B.slice(1) + " qui ne sont pas des " + A + " : " + M(nB + " - " + nAB + " = " + (nB - nAB)) + ". Ni l'un ni l'autre : " + M(n + " - " + nA + " - " + (nB - nAB) + " = " + nnAB) + ".", "tableau-completer-pct",
[GR("Combien de " + A + " sont des " + B + " ?", nAB, M(nAB) + "."), GR("Combien de " + B + " ne sont pas des " + A + " ?", nB - nAB, M(nB - nAB) + ".")], [TR(n - nA, "Il faut encore retirer les " + B + " qui ne sont pas des " + A + "."), TR(r6(n - nA - nB), "Seuls les " + B + " qui ne sont pas des " + A + " sont à retirer, pas tous.")]); };
plus10("probcond", 2, [rt10(tabPct)], ["Compléter un tableau croisé à partir de pourcentages", ["tableau-completer-pct"]]);
plus10("probcond", 3, [rt10(tabPct)], ["Compléter un tableau croisé à partir de pourcentages", ["tableau-completer-pct"]]);
const AR = () => { const [A, B] = pk([["le client vient le matin", "il achète un gâteau"], ["la pièce vient de la machine A", "elle est défectueuse"], ["l'élève est interne", "il fait du sport"], ["le jour est pluvieux", "le train est en retard"]]), pA = pk([0.2, 0.3, 0.4, 0.6, 0.25, 0.35]), pB = pk([0.1, 0.15, 0.2, 0.4, 0.7, 0.05]);
return { A, B, pA, pB, txt: "On note " + M("A") + " l'événement « " + A + " » et " + M("B") + " l'événement « " + B + " ». Dans l'arbre pondéré, la branche de la racine vers " + M("A") + " porte " + M(N(pA)) + " et la branche de " + M("A") + " vers " + M("B") + " porte " + M(N(pB)) + "." }; };
const arBranche = () => { const { pA, pB, txt } = AR(), t = ri(0, 1), v = r6(t ? 1 - pA : 1 - pB), L = t ? "P(\\overline{A})" : "P_A(\\overline{B})";
return V(txt + " Quelle probabilité porte la branche " + (t ? "de la racine vers " + M("\\overline{A}") : "de " + M("A") + " vers " + M("\\overline{B}")) + " ?", v,
"Les branches issues d'un même nœud ont une somme égale à 1 : " + M(L + " = 1 - " + N(t ? pA : pB) + " = " + N(v)) + ".", "arbre-branche",
[GR("Somme des probabilités des branches issues d'un même nœud ?", 1, M("1") + ".")], [TR(r6(1 - (t ? pB : pA)), "Regarde la bonne branche : celle qui part du même nœud."), TR(r6(pA * pB), "C'est le produit le long d'un chemin, pas une branche.")]); };
const arRetr = () => { const { A, B, pA, pB } = AR(), pAB = r6(pA * pB);
return V("On note " + M("A") + " l'événement « " + A + " » et " + M("B") + " l'événement « " + B + " ». On sait que " + M("P(A) = " + N(pA)) + " et " + M("P(A \\cap B) = " + N(pAB)) + ". Quelle probabilité porte, dans l'arbre pondéré, la branche de " + M("A") + " vers " + M("B") + " ?", pB,
"La probabilité d'un chemin est le produit des branches : " + M("P(A \\cap B) = P(A) \\times P_A(B)") + ", donc " + M("P_A(B) = \\frac{" + N(pAB) + "}{" + N(pA) + "} = " + N(pB)) + ".", "arbre-retrouver",
[GR("Quelle opération relie " + M("P(A)") + ", la branche cherchée et " + M("P(A \\cap B)") + " ? (tape 1 pour produit, 2 pour somme)", 1, "Un produit, le long du chemin.")], [TR(r6(pA * pAB), "On divise P(A ∩ B) par P(A), on ne multiplie pas."), TR(r6(pA - pAB), "La branche n'est pas une différence : \\(P(A ∩ B) = P(A) × P_A(B)\\).")]); };
const arLect = () => { const { pB, txt } = AR();
const opts = sh([[M("P_A(B)") + ", la probabilité de " + M("B") + " sachant " + M("A"), true, ""], [M("P(B)") + ", la probabilité de " + M("B"), false, "Une branche de second niveau porte une probabilité conditionnelle : on est déjà dans A."], [M("P(A \\cap B)") + ", la probabilité de " + M("A") + " et " + M("B"), false, "Ça, c'est le produit des deux branches du chemin."], [M("P_B(A)") + ", la probabilité de " + M("A") + " sachant " + M("B"), false, "La branche part de A : elle donne B sachant A, pas l'inverse."]]);
return choose(txt + " Que représente le nombre " + M(N(pB)) + " ?", opts, "Une branche qui part de " + M("A") + " porte une probabilité conditionnelle : " + M("P_A(B) = " + N(pB)) + ", probabilité de " + M("B") + " sachant " + M("A") + ".", "arbre-lecture-qcm"); };
plus10("probcond", 1, [rt10(arBranche), rt10(arLect)], ["Lire et compléter un arbre pondéré ; retrouver une branche", ["arbre-branche", "arbre-lecture-qcm"]]);
plus10("probcond", 2, [rt10(arRetr), rt10(arBranche)], ["Lire et compléter un arbre pondéré ; retrouver une branche", ["arbre-retrouver", "arbre-branche"]]);

if (typeof REF_FR !== "undefined") {
const F = {
"2nde.AU.19": { "absval": ["droite", "altitude", "temperature"], "ensembles": ["plus-grand-entier", "plus-petit-entier", "compte-ferme", "compte-ouvert"] },
"2nde.NC.03": { "ensembles": ["compte-ferme", "compte-ouvert", "plus-grand-entier", "plus-petit-entier", "distance"], "absval": ["droite", "distance-inf", "distance-sup", "milieu", "plus-proche", "calcul"] },
"2nde.NC.04": { "ensembles": ["ecrire-int", "union", "inter", "inter-compte", "inter-infini", "complement", "double-ineq"] },
"2nde.AN.03": { "fref": ["carre-lu", "inverse-lu", "racine-lue", "cube10", "carre-negatif"], "absval": ["image", "calcul", "eq-simple", "preimage", "verif"] },
"2nde.AN.13": { "fref": ["comparer-carres", "carre-inf", "carre-sup", "encadrement-carre", "encadrer-0"], "absval": ["eq-lin", "impossible", "isoler", "inequation", "distance-inf", "distance-sup"] },
"2nde.AN.04": { "fref": ["carre-egal", "carre-inf", "carre-sup", "inverse-inf", "inverse-sup", "racine-inf", "racine-sup"], "lectgraph": ["lire-antecedent", "nb-solutions", "zero", "nb-zeros", "signe-graph"] },
"2nde.AN.07": { "fref": ["carre-egal", "carre-droite", "carre-inf", "carre-sup", "inverse-inf", "inverse-sup", "inverse-droite", "racine-droite", "racine-inf", "racine-sup", "cube10", "racine-lue"] },
"2nde.AN.14": { "fref": ["comparer-carres", "comparer-inverses", "comparer-inverses-neg", "encadrement-carre", "encadrer-0", "encadrer-inverse"] },
"2nde.AP.03": { "algopy": ["affectations", "fonction", "remise"] },
"2nde.AP.05": { "algopy": ["boucle-for", "boucle-while", "syracuse", "suite"] },
"2nde.AP.06": { "algopy": ["fonction", "remise", "ecart", "suite"] },
"2nde.AP.07": { "algopy": ["ecart"], "stats": ["moyenne", "ecart-type", "ponderee-20", "transformation"] },
"2nde.AP.08": { "algopy": ["boucle-for", "boucle-while", "syracuse"] },
"2nde.AU.20": { "vect3e": ["lire"], "cart": ["v27-phare", "v27-cart-inv", "cart-n1-0", "cart-n2-0"] },
"2nde.AU.22": { "cart": ["nature10", "equidistant"] },
"2nde.GE.04": { "cart": ["cart-n1-0", "cart-n2-0", "v27-cart-inv", "v27-phare", "symetrique", "partage", "parallelogramme", "equidistant", "nature10"] },
"2nde.GE.07": { "vect3e": ["parallelogramme", "combinaison", "point-image", "parametre", "norme"], "cart": ["parallelogramme", "nature10", "symetrique", "equidistant", "partage"] },
"2nde.AU.01": { "compdiff": ["diff-fractions", "diff-identite", "quotient-puissances", "racines-carres", "diff-carre", "grandes-puissances", "diff-fractions-n"] },
"2nde.NC.10": { "compdiff": ["quotient-ventes", "quotient-villes", "quotient-visites", "evolutions"], "tauxevol": ["taux-deux-valeurs", "quotient", "cm-vers-taux"] },
"2nde.NC.05": { "decarr": ["enc10", "balayage", "encadrement-quotient", "encadrement-racine"] },
"2nde.NC.06": { "decarr": ["arr10", "cs10", "csn10"] },
"2nde.AU.09": { "distrib": ["simple", "negatif", "lettre", "double", "double1", "double2", "deuxdev", "difference", "erreur", "v27-dist-aire", "v27-dist-moins", "degre3"], "idrem": ["plus", "moins", "diff", "erreur", "coef", "deuxlettres", "diff2", "v27-idrem-carre", "v27-idrem-trou", "mental", "racines"], "factor": ["nombre", "carre", "diffcarres", "erreur-id", "maximal1", "lettre2", "carre2", "diffcarres-inv", "diffcarres2", "parenthese", "erreur-mise"] },
"2nde.NC.09": { "factor": ["maximal", "maximal-carre", "binome-identite", "cube"], "distrib": ["degre3", "deuxdev", "difference"], "idrem": ["completer", "diffcarres"], "eq2fact": ["carre-desordre", "carres-egaux", "facteur-commun", "frac-coef", "evidence", "evidence-frac"] },
"2nde.GE.08": { "droites": ["deux-points10", "cartesienne-reduite", "vecteur-directeur", "point-sur-droite", "bougie", "taxi"] },
"2nde.GE.09": { "droites": ["pente-lue10", "vecteur-directeur", "cartesienne-reduite"] },
"2nde.GE.11": { "droites": ["aligne10", "point-sur-droite"], "vect3e": ["alignement", "determinant"] },
"2nde.GE.12": { "droites": ["para-secantes10", "parallele", "parallele-qcm", "secantes-intersection"] },
"2nde.NC.12": { "eq1": ["simple", "negatif", "fraction", "deuxcotes", "a-sur-x", "ax-frac", "decimaux", "parentheses", "carres-elimines", "erreur", "identites", "lit-a", "lit-b", "lit-d", "parametre"], "ineq1": ["ax-b", "coef-negatif", "deux-membres", "droite-graduee", "entier", "tester"], "eq2fact": ["direct", "direct-frac", "direct-plus", "diffcarres1", "carre-egal", "carre-parfait"] },
"2nde.NC.11": { "ineq1": ["budget", "moyenne", "tarifs"] },
"2nde.AN.01": { "fimg": ["appartient10", "coord10", "image-poly", "ordonnee-origine", "preimage-aff", "preimage-carre", "image-racine", "compose", "parametre", "erreur"] },
"2nde.AU.11": { "formule": ["droite", "duree", "electricite", "force", "milieu", "moyenne", "pression", "rectangle", "vitesse", "erreur"] },
"2nde.NC.08": { "formule": ["acceleration", "chaleur", "cone", "disque", "gaz", "temperature", "triangle", "chute", "cinetique", "lentille", "puissance", "pythagore", "sphere"] },
"2nde.NC.02": { "fracops": ["irreductible10", "irreductible-decomp", "irreductible-qcm"] },
"2nde.NC.07": { "fracops": ["priorite", "produit", "quotient", "diff-negative", "parenthese", "carre", "fraction-etagee"], "puiss": ["prod", "quot", "pp", "signe", "negexp", "dix", "quotneg", "decomp", "fracneg", "mix", "sommeneg", "astuce"] },
"2nde.AU.24": { "statfreq": ["angle", "angle-vers-pourcent", "angle-vers-effectif", "cumule", "frequence-cumulee", "tableau"], "lectgraph": ["lire-image", "valeur-max", "valeur-min", "ordonnee", "decroissance"] },
"2nde.AN.06": { "lectgraph": ["f-egal-g", "f-sup-g", "f-de-f"] },
"2nde.AN.08": { "tabvar": ["croissante", "decroissante", "comparer", "image-intervalle"], "lectgraph": ["variations", "decroissance", "symetrie"] },
"2nde.AN.09": { "tabvar": ["maximum", "minimum", "extremum-partiel"], "lectgraph": ["valeur-max", "valeur-min", "max-intervalle", "min-intervalle", "max-local"] },
"2nde.AN.12": { "tabvar": ["optim10", "nb-solutions", "nb-solutions-partiel", "zeros"] },
"2nde.AU.06": { "ordgr": ["verifier", "vraisemblance", "og-ctrl", "og-erreur"] },
"2nde.SP.01": { "pct": ["pc-partie", "pc-prop", "pc-tout", "pc-prop-prop", "erreur", "pc-mix", "pc-mix-inv"], "statfreq": ["effectif", "freq10", "frequence", "mode-20", "cumul-20", "freq-fusion", "freq-fusion-inv"] },
"2nde.SP.02": { "tauxevol": ["pourcentage-de-pourcentage"], "pct": ["pc-prop-prop", "pc-depart", "pc-evol", "pc-mix", "pc-mix-inv"] },
"2nde.AU.27": { "proba": ["p-intervalle", "p-contraire", "p-card"] },
"2nde.SP.07": { "probcond": ["conditionnelle", "marginale", "case-manquante", "tableau-completer-pct"] },
"2nde.SP.08": { "probcond": ["case-manquante", "marginale", "tableau-completer-pct"] },
"2nde.SP.11": { "probcond": ["conditionnelle", "pab-tableau", "pba-tableau", "definition"] },
"2nde.SP.12": { "probcond": ["arbre-inter", "definition", "arbre-branche", "arbre-lecture-qcm"] },
"2nde.SP.13": { "probcond": ["arbre-inter", "arbre-retrouver", "definition"] },
"2nde.SP.14": { "probcond": ["faux-positifs", "pba-tableau", "pab-tableau", "arbre-lecture-qcm"] },
"2nde.AU.26": { "quartiles": ["boite", "lecture-boite", "eiq", "eiq-15"] },
"2nde.SP.06": { "stats": ["ecart-type", "decalage-sigma", "transformation"], "quartiles": ["eiq", "boite", "lecture-boite", "eiq-15", "valeur-extreme"] },
"2nde.SP.05": { "stats": ["classes-moy", "classe-mediane", "ponderee-20", "mediane-tableau", "moyenne", "mediane-impair", "mediane-pair", "mode", "mode-20", "note-manquante-20", "decalage-moyenne"] },
"2nde.SP.03": { "tauxevol": ["taux-deux-valeurs", "valeur-initiale", "cm-vers-taux", "taux-vers-cm", "quotient"] },
"2nde.SP.04": { "tauxevol": ["successives", "reciproque", "repetees", "taux-inconnu"] },
"2nde.AU.21": { "valnum": ["aire", "perim", "vn-pi"] },
"2nde.GE.02": { "vect3e": ["lire", "ab", "point-image"] },
"2nde.GE.03": { "vect3e": ["chasles", "combinaison", "parallelogramme"] },
"2nde.GE.05": { "vect3e": ["alignement", "determinant", "parametre", "parallelogramme"] },
"2nde.GE.06": { "vect3e": ["chasles", "combinaison", "parallelogramme", "point-image", "parametre"] },
};
const Q = {};
REF_FR.f = REF_FR.f || {}; for (const c in F) REF_FR.f[c] = Object.assign({}, REF_FR.f[c] || {}, F[c]);
REF_FR.q = REF_FR.q || {}; for (const c in Q) REF_FR.q[c] = [...new Set([...(REF_FR.q[c] || []), ...Q[c]])];
}





globalThis.FR_HIDE = Object.assign(globalThis.FR_HIDE || {}, { 10: ["fracadd", "fracmul", "fracsimp", "fractout", "premiers", "relrep", "uvol", "racenc", "pctvar", "racinv", "ineq", "probaxiomes", "proba2", "linfn", "vecgeo", "diagr"] });



globalThis.JJ_FR_GARDE = Object.assign(globalThis.JJ_FR_GARDE || {}, { 10: ["4e.NC.12", "3e.NC.01", "6e.NC.41", "3e.NC.09", "3e.NC.11", "3e.PF.06", "3e.PF.07", "4e.GM.02", "3e.EG.05", "4e.DP.04"] });
globalThis.NOFR10 = (id, lv) => (L10[id] && L10[id][lv] ? L10[id][lv]() : null);
globalThis.TECH10 = T10; globalThis.COMPS10 = C10;
globalThis.PRETFR10 = (globalThis.PRETFR10 || []).concat(Object.keys(L10).filter((id) => GEN[id]));
if (typeof UPFR !== "undefined" && UPFR[10]) for (const id of Object.keys(L10)) delete UPFR[10][id];
for (const id of Object.keys(L10)) { if (!GEN[id]) continue; for (const lv of [1, 2, 3]) { if (!L10[id][lv]) continue; const f = () => NOFR10(id, lv); f.fr = [10]; f.co = [];  f.only = true; VARX[id] = VARX[id] || {}; VARX[id][lv] = (VARX[id][lv] || []).concat([f]); } }
const getter = (O, id, v) => { if (!O) return; const d0 = Object.getOwnPropertyDescriptor(O, id), prev = () => (d0 ? (d0.get ? d0.get.call(O) : d0.value) : undefined);
Object.defineProperty(O, id, { configurable: true, enumerable: true, get: () => (prof10() ? v : prev()), set: (x) => Object.defineProperty(O, id, { value: x, writable: true, configurable: true, enumerable: true }) }); };
for (const id of Object.keys(T10)) { if (typeof TECH !== "undefined" && T10[id] && T10[id].length) getter(TECH, id, T10[id]); if (typeof COMPS !== "undefined" && C10[id]) getter(COMPS, id, C10[id]); }
})();

