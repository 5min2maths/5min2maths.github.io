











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
const add = (id, lv, fns) => { (L10[id] = L10[id] || {})[lv] = C10q(() => { const prev = CUR; CUR = id; try { for (let t = 0; t < 30; t++) { let q = null; try { q = pk(fns)(); } catch (e) { q = null; (globalThis.__E10 = globalThis.__E10 || []).push(id + " " + lv + " " + e.message); } if (q && okId(id, q)) return q; } for (let t = 0; t < 60; t++) { let q = null; try { q = fns[t % fns.length](); } catch (e) { q = null; } if (q && okId(id, q)) return q; } return GEN[id](lv); } finally { CUR = prev; } }); };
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
return V("Donne un ordre de grandeur de " + M(N(a) + " \\times 10^{" + p + "} \\times " + N(b) + " \\times 10^{" + q + "}") + " en arrondissant " + M(N(a)) + " et " + M(N(b)) + " à l'unité. Écris le résultat " + M("k \\times 10^{n}") + " : que vaut " + M("k") + " (avec " + M("n = " + e) + ") ?", est, M(N(a) + " \\approx " + ar) + ", " + M(N(b) + " \\approx " + br) + " : " + M(ar + " \\times " + br + " \\times 10^{" + p + " + " + NP(q) + "} = " + est + " \\times 10^{" + e + "}") + ".", "og-sci", [], [TR(r6(a * b), "On demande un ordre de grandeur : arrondis d'abord.")]); };
const VRAI = [["La masse d'une pomme", ["150 g", true], ["1,5 kg", false], ["15 mg", false]], ["La hauteur d'un immeuble de 5 étages", ["16 m", true], ["160 m", false], ["1,6 m", false]], ["La durée d'un trajet de 600 km en TGV", ["2 h", true], ["20 h", false], ["20 min", false]], ["Le volume d'eau d'une baignoire pleine", ["200 L", true], ["20 L", false], ["2 000 L", false]], ["L'aire d'une salle de classe", ["60 m²", true], ["6 m²", false], ["600 m²", false]], ["La vitesse d'un cycliste en ville", ["15 km/h", true], ["150 km/h", false], ["1,5 km/h", false]]];
const vrais = () => { const [g, ...o] = pk(VRAI); return choose("Une élève a calculé la grandeur suivante : " + g.toLowerCase() + ". Quel résultat est vraisemblable ?", sh(o.map(([t, ok]) => [t, ok, "Compare avec une grandeur que tu connais."])), "Seule une valeur a le bon ordre de grandeur : " + o.find((x) => x[1])[0] + ".", "vraisemblance"); };
own("ordgr", { 1: [old("ordgr", 1, ["somme", "difference", "arrondir"]), old("ordgr", 2, ["verifier"]), old("ordgr", 2, ["produit"]), ogSci(1), vrais],
2: [old("ordgr", 2, ["verifier"]), old("ordgr", 2, ["produit"]), ogSci(2), old("ordgr", 3, ["quotient"]), vrais],
3: [old("ordgr", 3, ["fois-decimal"]), old("ordgr", 3, ["partage"]), old("ordgr", 3, ["quotient"]), ogSci(2), old("ordgr", 2, ["essence"])] },
[["Arrondir puis calculer (somme, produit, quotient)", ["somme", "difference", "arrondir", "produit", "quotient", "fois-decimal"]], ["Vérifier un résultat, vraisemblance", ["verifier", "vraisemblance"]], ["Estimer en situation (prix, partages)", ["essence", "partage"]], ["Ordre de grandeur avec des puissances de 10", ["og-sci"]]],
["Arrondir, estimer une somme, vérifier 89 × 39, estimer 55 × 79, puissances de 10, résultat vraisemblable", "Vérifier, estimer, quotient, puissances de 10, vraisemblance", "0,98 × 222, partage d'une somme, quotient, puissances de 10"]);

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
["E_c = \\frac{1}{2} m v^2", "l'énergie cinétique E_c (en J) d'un objet de masse m = 2 kg", (v) => v * v, "v", "m/s", [3, 4, 5, 6, 10], (v) => "E_c = \\frac{1}{2} \\times 2 \\times " + N(v) + "^2"],
["d = \\frac{1}{2} \\times 9{,}8 \\times t^2", "la distance d (en m) parcourue en chute libre", (t) => r6(4.9 * t * t), "t", "s", [1, 2, 3, 4], (t) => "d = 4{,}9 \\times " + N(t) + "^2"],
["P = m \\times g", "le poids P (en N) d'un objet sur Terre, avec g = 9,8 N/kg", (m) => r6(9.8 * m), "m", "kg", [2, 5, 12, 50, 65], (m) => "P = " + N(m) + " \\times 9{,}8"],
["R = \\frac{U}{I}", "la résistance R (en Ω) d'un conducteur sous U = 12 V", (I) => r6(12 / I), "I", "A", [0.5, 2, 3, 4], (I) => "R = \\frac{12}{" + N(I) + "}"]];
const phys10 = (lv) => () => { const [f, ctx, F, v, u, vals, S] = pk(PHYS), x = pk(vals); return V("On calcule " + ctx + " avec " + M(f) + ". Calcule-la pour " + M(v + " = " + N(x) + "\\ \\text{" + u + "}") + ".", F(x), M(S(x) + " = " + N(F(x))) + ".", "phys10", [], []); };
const geo10 = (lv) => () => { const t = pk(lv === 2 ? [0, 1] : [1, 2]), r = ri(2, 6), h = ri(3, 12);
if (t === 0) return VR("Volume d'un cylindre : " + M("V = \\pi r^2 h") + ". Calcule-le pour " + M("r = " + r + "\\text{ cm}") + " et " + M("h = " + h + "\\text{ cm}") + ", au cm³ près.", Math.PI * r * r * h, 1, M("V = \\pi \\times " + r + "^2 \\times " + h + " = " + r * r * h + "\\pi \\approx " + N(Math.round(Math.PI * r * r * h))) + " cm³.", "geo10");
if (t === 1) return VR("Volume d'un cône : " + M("V = \\frac{1}{3} \\pi r^2 h") + ". Calcule-le pour " + M("r = " + r + "\\text{ cm}") + " et " + M("h = " + h + "\\text{ cm}") + ", au cm³ près.", (Math.PI * r * r * h) / 3, 1, M("V = \\frac{1}{3} \\pi \\times " + r + "^2 \\times " + h + " \\approx " + N(Math.round((Math.PI * r * r * h) / 3))) + " cm³.", "geo10");
return VR("Volume d'une boule : " + M("V = \\frac{4}{3} \\pi r^3") + ". Calcule-le pour " + M("r = " + r + "\\text{ cm}") + ", au cm³ près.", (4 / 3) * Math.PI * r ** 3, 1, M("V = \\frac{4}{3} \\pi \\times " + r + "^3 \\approx " + N(Math.round((4 / 3) * Math.PI * r ** 3))) + " cm³.", "geo10"); };
own("valnum", { 1: [old("valnum", 1, ["lin", "quot-rel", "paren-rel"]), old("valnum", 1, ["poly"]), old("valnum", 1, ["perim", "aire"]), phys10(1)],
2: [old("valnum", 2, ["deux"]), old("valnum", 2, ["dec"]), phys10(2), geo10(2), old("valnum", 2, ["trapeze"])],
3: [old("valnum", 3, ["frac"]), old("valnum", 3, ["cube", "carre"]), phys10(3), geo10(3)] },
[["Substituer dans une expression littérale", ["deux", "dec", "frac", "cube", "carre", "lin", "quot-rel", "paren-rel", "poly"]], ["Appliquer une formule de géométrie", ["trapeze", "geo10", "perim", "aire"]], ["Appliquer une formule d'une autre discipline", ["phys10"]]],
["6 − 2x pour x = −2, 3x² − 6x pour x = −3, périmètre d'un rectangle, P = UI", "Relatifs, décimaux, énergie cinétique, volume d'un cylindre ou d'un cône", "x = −2/3, x³ − 2x, (a − b)², chute libre, volume d'une boule"]);



const GRP = [["des élèves d'un lycée", "élèves", "sont internes"], ["des adhérents d'un club", "adhérents", "font de la compétition"], ["des habitants d'un village", "habitants", "ont plus de 60 ans"], ["des spectateurs d'un concert", "spectateurs", "sont venus en train"]];
const pcPartie = (lv) => () => { const [g, w, v] = pk(GRP), p = pk(lv === 1 ? [10, 20, 25, 50, 75] : lv === 2 ? [12, 15, 35, 45, 64] : [2.5, 12.5, 17.5, 37.5]), T = pk(lv === 1 ? [40, 80, 120, 200, 360] : [240, 360, 480, 520, 840, 1200]), x = r6((p * T) / 100); if (!Number.isInteger(x)) return null;
return V(M(PC(p)) + " " + g + " " + v + ". Il y a " + M(N(T)) + " " + w + " en tout. Combien d'entre eux " + v + " ?", x, M(PC(p) + " \\text{ de } " + N(T) + " = \\frac{" + N(p) + "}{100} \\times " + N(T) + " = " + N(x)) + ".", "pc-partie",
[GR("Proportion en écriture décimale ?", p / 100, M(N(p / 100)) + ".")], [TR(r6(T / p), "On multiplie le total par la proportion " + N(p / 100).replace("{,}", ",") + ".")]); };
const pcProp = (lv) => () => { const T = pk([20, 25, 40, 50, 80, 125, 200, 250]), p = pk(lv === 1 ? [10, 20, 30, 40, 60, 75, 80] : [12, 28, 36, 44, 52, 64, 88]), x = r6((p * T) / 100); if (!Number.isInteger(x) || x === 0) return null; const [g, w] = pk(GRP);
const t = lv === 3 ? 2 : pk([0, 1]);
if (t === 0) return V("Dans un groupe de " + M(N(T)) + " " + w + ", " + M(N(x)) + " ont répondu « oui ». Quelle proportion (en %) cela représente-t-il ?", p, M("\\frac{" + N(x) + "}{" + N(T) + "} = " + N(p / 100) + " = " + PC(p)) + ".", "pc-prop", [GR("Proportion en écriture décimale ?", p / 100, M(N(p / 100)) + ".")], [TR(r6(T / x), "La proportion est partie ÷ total, pas total ÷ partie."), TR(p / 100, "Donne la proportion en %, pas en écriture décimale.")]);
if (t === 1) return VF("Dans un groupe de " + M(N(T)) + " " + w + ", " + M(N(x)) + " ont répondu « oui ». Écris cette proportion sous forme de fraction irréductible.", x / T, M("\\frac{" + N(x) + "}{" + N(T) + "} = " + FrS(x, T)) + ".", "pc-prop", [], [TR(T / x, "Partie sur total.")]);
const a = pk([0.4, 0.6, 0.25, 0.75]), b = pk([0.3, 0.5, 0.2]); return V("Dans un lycée, " + M(PC(r6(a * 100))) + " des élèves sont en seconde, et " + M(PC(r6(b * 100))) + " des élèves de seconde font de l'allemand. Quelle proportion (en %) des élèves du lycée sont en seconde et font de l'allemand ?", r6(a * b * 100), "Proportion d'une proportion : " + M(N(a) + " \\times " + N(b) + " = " + N(r6(a * b)) + " = " + PC(r6(a * b * 100))) + ".", "pc-prop-prop", [], [TR(r6((a + b) * 100), "Les proportions se multiplient, elles ne s'additionnent pas.")]); };
const pcTout = (lv) => () => { const p = pk(lv === 1 ? [10, 20, 25, 50] : [12, 15, 30, 35, 40, 60]), T = pk([60, 80, 120, 140, 200, 240, 300]), x = r6((p * T) / 100); if (!Number.isInteger(x)) return null;
return V("Les " + M(N(x)) + " élèves qui font du latin représentent " + M(PC(p)) + " des élèves de seconde d'un lycée. Combien d'élèves de seconde y a-t-il ?", T, M(N(p / 100) + " \\times T = " + N(x)) + ", donc " + M("T = " + N(x) + " \\div " + N(p / 100) + " = " + N(T)) + ".", "pc-tout",
[GR("Combien d'élèves représente 1 % ?", r6(x / p), M(N(x) + " \\div " + p + " = " + N(r6(x / p))) + ".")], [TR(r6((x * p) / 100), "Ici on connaît la partie : on cherche le tout, on divise par la proportion.")]); };
own("pct", { 1: [pcPartie(1), pcProp(1), pcTout(1), gen("pct", 1, "pc-evol"), old("pct", 1, ["erreur"])],
2: [pcPartie(2), pcProp(2), pcTout(2), old("pct", 2, ["erreur"])],
3: [pcProp(3), pcTout(3), gen("pct", 3, "pc-depart"), pcPartie(3)] },
[["Appliquer une proportion (partie connaissant le tout)", ["pc-partie", "pc-evol"]], ["Calculer et exprimer une proportion (décimal, fraction, %)", ["pc-prop", "pc-prop-prop"]], ["Retrouver le tout connaissant une partie", ["pc-tout", "pc-depart"]], ["Repérer une erreur", ["erreur"]]],
["25 % de 120, proportion en %, le tout connaissant une partie, baisse de 30 %, erreur", "35 % de 840, proportion en fraction, le tout, erreur", "Proportion d'une proportion, le tout, prix de départ, 12,5 % d'un effectif"]);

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
if (imp) { const m = ri(5, 40), S2 = 3 * (2 * m + 1) + 6; return V("La somme de trois nombres impairs consécutifs vaut " + M(S2) + ". Quel est le plus petit ?", 2 * m + 1, "Trois impairs consécutifs : " + M("2k + 1") + ", " + M("2k + 3") + ", " + M("2k + 5") + " ; leur somme " + M("6k + 9 = " + S2) + " donne " + M("k = " + m) + " : le plus petit est " + (2 * m + 1) + ".", "consecutifs", [], [TR(S2 / 3, "C'est le nombre du milieu.")]); }
return V("La somme de " + k + " nombres entiers consécutifs vaut " + M(S) + ". Quel est le plus petit de ces nombres ?", n, "Avec " + M("n, n + 1, \\ldots") + " : " + M(k + "n + " + (k * (k - 1)) / 2 + " = " + S) + ", donc " + M("n = " + n) + ".", "consecutifs", [GR("Nombre du milieu ?", n + (k - 1) / 2, M(S + " \\div " + k + " = " + (n + (k - 1) / 2)) + ".")], [TR(S / k, "C'est le nombre du milieu, pas le plus petit.")]); };
const partage10 = (lv) => () => { const g = pk(lv === 2 ? [6, 8, 9, 12] : [14, 15, 18, 24]), [a, b] = pk([[5, 7], [4, 9], [7, 8], [3, 10], [11, 6]]), A = a * g, B = b * g;
return V("Un fleuriste a " + A + " roses et " + B + " tulipes. Il veut faire le plus grand nombre possible de bouquets identiques en utilisant toutes les fleurs. Combien de bouquets ?", g, "Le nombre de bouquets divise " + A + " et " + B + " : c'est leur plus grand diviseur commun, " + M(A + " = " + fac(A)) + ", " + M(B + " = " + fac(B)) + ", donc " + g + " bouquets (" + a + " roses et " + b + " tulipes chacun).", "partage10", [], [TR(A * B / g, "On partage : c'est un diviseur commun, pas un multiple.")]); };
const periodique10 = (lv) => () => { const [a, b] = pk(lv === 1 ? [[4, 6], [6, 8], [10, 15], [6, 9]] : [[12, 18], [15, 20], [18, 24], [24, 36], [21, 28]]), L = lcm(a, b);
return V("Deux phares s'allument ensemble à minuit. L'un s'allume toutes les " + a + " secondes, l'autre toutes les " + b + " secondes. Au bout de combien de secondes s'allumeront-ils de nouveau ensemble ?", L, "Il faut un multiple commun de " + a + " et " + b + ", le plus petit : " + L + " s.", "periodique10", [], [TR(a * b, "C'est un multiple commun, mais pas le plus petit."), TR(gcd(a, b), "On cherche un multiple commun.")]); };
own("multdiv", { 1: [gen("multdiv", 1, "plus-petit-multiple", /multiple/), gen("multdiv", 2, "diviseurs", /diviseurs/), pairImpair(1), consec(1), periodique10(1)],
2: [gen("multdiv", 3, "multiples-compte", /multiples/), gen("multdiv", 2, "diviseurs", /diviseurs/), pairImpair(2), consec(2), partage10(2)],
3: [pairImpair(3), partage10(3), periodique10(3), consec(3), gen("multdiv", 3, "multiples-compte", /multiples/)] },
[["Multiples et diviseurs", ["diviseurs", "multiples-compte", "plus-petit-multiple"]], ["Pair, impair : écritures 2k et 2k + 1", ["pair-impair", "consecutifs"]], ["Problèmes (partages, phénomènes périodiques)", ["partage10", "periodique10"]]],
["Nombre de diviseurs, 2n + 3 pair ou impair, trois entiers consécutifs, deux phares", "Multiples dans un intervalle, n² + n toujours pair, entiers consécutifs, bouquets", "(2n + 1)² impair, bouquets, phares, trois impairs consécutifs"]);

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
if (t === 0) return V("Sur " + M(T) + " personnes interrogées, " + M(x) + " préfèrent le cinéma. Quelle est la fréquence de cette réponse (en %) ?", p, "Fréquence " + M("\\frac{" + x + "}{" + T + "} = " + N(p / 100) + " = " + PC(p)) + ".", "freq10", [], [TR(p / 100, "Donne la fréquence en %."), TR(r6((T / x) * 100), "Effectif ÷ effectif total.")]);
const f = pk([0.15, 0.24, 0.32, 0.45]), N0 = pk([250, 400, 500, 1200]); return V("Dans une enquête, la réponse « vélo » a une fréquence de " + M(N(f)) + ". " + M(N(r6(f * N0))) + " personnes ont donné cette réponse. Combien de personnes ont été interrogées ?", N0, M("N = " + N(r6(f * N0)) + " \\div " + N(f) + " = " + N0) + ".", "freq10", [], [TR(r6(f * f * N0), "Effectif = fréquence × effectif total, donc effectif total = effectif ÷ fréquence.")]); };
own("statfreq", { 1: [freq10(1), old("statfreq", 1, ["frequence", "effectif"]), old("statfreq", 1, ["tableau"]), old("statfreq", 2, ["frequence-cumulee", "cumule"]), old("statfreq", 3, ["angle"])],
2: [freq10(2), old("statfreq", 2, ["cumule"]), old("statfreq", 2, ["frequence-cumulee"]), old("statfreq", 2, ["mode"]), old("statfreq", 3, ["angle-vers-pourcent"])],
3: [old("statfreq", 3, ["angle-vers-pourcent"]), old("statfreq", 3, ["angle"]), old("statfreq", 3, ["angle-vers-effectif"]), freq10(3), old("statfreq", 2, ["cumule"])] },
[["Effectifs, fréquences, mode", ["freq10", "mode-20", "frequence", "effectif", "tableau"]], ["Effectifs et fréquences cumulés", ["frequence-cumulee", "cumul-20", "cumule"]], ["Diagramme circulaire", ["angle", "angle-vers-pourcent", "angle-vers-effectif"]]],
["Fréquence en %, fréquence cumulée, effectif cumulé, mode, angle d'un secteur", "Fréquence, effectifs cumulés, angle → pourcentage", "Angle, effectif d'un secteur, effectif total connaissant une fréquence"]);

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




globalThis.FR_HIDE = Object.assign(globalThis.FR_HIDE || {}, { 10: ["fracadd", "fracmul", "fracsimp", "fractout", "premiers", "relrep", "uvol", "racenc", "pctvar", "racinv", "ineq", "probaxiomes", "proba2", "linfn", "vecgeo", "diagr"] });
globalThis.NOFR10 = (id, lv) => (L10[id] && L10[id][lv] ? L10[id][lv]() : null);
globalThis.TECH10 = T10; globalThis.COMPS10 = C10;
globalThis.PRETFR10 = (globalThis.PRETFR10 || []).concat(Object.keys(L10).filter((id) => GEN[id]));
if (typeof UPFR !== "undefined" && UPFR[10]) for (const id of Object.keys(L10)) delete UPFR[10][id];
for (const id of Object.keys(L10)) { if (!GEN[id]) continue; for (const lv of [1, 2, 3]) { if (!L10[id][lv]) continue; const f = () => NOFR10(id, lv); f.fr = [10]; f.co = [];  f.only = true; VARX[id] = VARX[id] || {}; VARX[id][lv] = (VARX[id][lv] || []).concat([f]); } }
const getter = (O, id, v) => { if (!O) return; const d0 = Object.getOwnPropertyDescriptor(O, id), prev = () => (d0 ? (d0.get ? d0.get.call(O) : d0.value) : undefined);
Object.defineProperty(O, id, { configurable: true, enumerable: true, get: () => (prof10() ? v : prev()), set: (x) => Object.defineProperty(O, id, { value: x, writable: true, configurable: true, enumerable: true }) }); };
for (const id of Object.keys(T10)) { if (typeof TECH !== "undefined" && T10[id] && T10[id].length) getter(TECH, id, T10[id]); if (typeof COMPS !== "undefined" && C10[id]) getter(COMPS, id, C10[id]); }
})();

