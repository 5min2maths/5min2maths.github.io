










(function () {
if (typeof VARX === "undefined" || typeof TRX === "undefined" || typeof GEN === "undefined" || typeof NOFR6 === "undefined") return;
const { r6, fS, QN, GR } = TRX;
const pk = (a) => a[Math.floor(R.rand() * a.length)];
const ri = (a, b) => R.int(a, b);
const TR = (v, m) => ({ v, m });
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
const N = (v) => { const s = String(+(+v).toFixed(6)), neg = s.startsWith("-"), [i, f] = s.replace("-", "").split("."); return (neg ? "-" : "") + (+i >= 1000 ? i.replace(/\B(?=(\d{3})+(?!\d))/g, "\\,") : i) + (f ? "{,}" + f : ""); };
const Fr = (n, d) => "\\frac{" + n + "}{" + d + "}";
const FrS = (n, d) => { const g = gcd(n, d); return d / g === 1 ? String(n / g) : Fr(n / g, d / g); };
const U = (u) => "\\ \\text{" + u + "}";
const sh = (a) => a.map((x) => [R.rand(), x]).sort((p, q) => p[0] - q[0]).map((x) => x[1]);
const D6 = (v) => N(v).replace("{,}", ",").replace(/\\,/g, " ");
const L5 = {}, T5 = {}, C5 = {};
const prof5 = () => { const p = typeof state !== "undefined" && state && state.profile; return !!(p && p.system === "FR" && p.grade === 7); };
const voc5 = (t) => (typeof t !== "string" ? t : t.replace(/[Rr]ends la fraction (\\\(.*?\\\)) irréductible/g, "Simplifie au maximum la fraction $1").replace(/fractions? irréductibles?/g, (m) => (m.startsWith("fractions") ? "fractions simplifiées au maximum" : "fraction simplifiée au maximum")).replace(/irréductibles?/g, "simplifiée au maximum"));
const C5q = (f) => () => { const q = f(); if (!q) return q; const o = Object.assign({}, q, { fr: [7], q: voc5(q.q), sol: voc5(q.sol) }); if (q.guide) o.guide = q.guide.map((g) => Object.assign({}, g, { ask: voc5(g.ask), sol: voc5(g.sol) })); if (q.hints) o.hints = q.hints.map(voc5); return o; };


const NEGX = /\(-\d[\d{},]*\)\s*(?:\\times|\\cdot|\\div|\^)|(?:\\times|\\cdot|\\div)\s*\(?-\s?\d|-\d+\^|x\s*=\s*-\s*\d|\\frac\{-|-\\frac/;

const LOOSE5 = new Set(["repere", "relrep", "reladd", "symetries"]);
let CUR5 = null;
const add = (id, lv, fns) => { (L5[id] = L5[id] || {})[lv] = C5q(() => { const prev = CUR5; CUR5 = id; try { for (let t = 0; t < 25; t++) { let q = null; try { q = pk(fns)(); } catch (e) { q = null; (globalThis.__E5 = globalThis.__E5 || []).push(id + " " + lv + " " + e.message); } if (q && okId(id, q)) return q; } return GEN[id](lv); } finally { CUR5 = prev; } }); };
const okId = (id, q) => !!q && (LOOSE5.has(id) || !NEGX.test(String(q.q) + " " + String(q.sol || ""))) && !(id === "eqverif" && /\\\(-\d|;\s*-\d/.test(String(q.q)))  && !(NOTES5.has(id) && /\b[Nn]otes?\b/.test(String(q.q)) && !/sur 20|[Oo]n note|la note en parts/.test(String(q.q)));

const NOTES5 = new Set(["statfreq", "diagr", "probeq", "eq1"]);
const pool = (id, lv) => [() => GEN[id](lv)].concat(((typeof VAR !== "undefined" && VAR[id] && VAR[id][lv]) || []).filter((f) => !f.co && !f.fr), ((VARX[id] && VARX[id][lv]) || []).filter((f) => !f.co && !f.fr));
const hit = (ctxs) => (c) => ctxs.some((x) => (x.endsWith("*") ? String(c || "").startsWith(x.slice(0, -1)) : x === c));
const old = (id, lv, ctxs) => () => { const fs = pool(id, lv), h = hit(ctxs); for (let t = 0; t < 120; t++) { let q = null; try { q = pk(fs)(); } catch (e) { q = null; } if (q && h(q.ctx) && okId(CUR5 || id, q)) return q; } return null; };

const oldRe = (id, lv, re, ctx) => () => { const fs = pool(id, lv); for (let t = 0; t < 120; t++) { let q = null; try { q = pk(fs)(); } catch (e) { q = null; } if (q && !q.ctx && okId(CUR5 || id, q) && re.test(String(q.q))) return Object.assign({}, q, { ctx }); } return null; };
const gen = (id, lv, ctx, re, no) => () => { for (let t = 0; t < 40; t++) { const q = GEN[id](lv); if (q && !q.ctx && okId(CUR5 || id, q) && (!re || re.test(q.q)) && (!no || !no.test(q.q))) return Object.assign({}, q, { ctx }); } return null; };

const six = (id, lv, ctxs) => () => { const h = ctxs ? hit(ctxs) : () => true; for (let t = 0; t < 60; t++) { const q = NOFR6(id, lv); if (q && h(q.ctx)) return q; } return null; };
const V = (q, v, sol, ctx, guide, traps) => QN(q, v, sol, { ctx, guide, traps: traps || [], canon: String(r6(v)).replace(".", ",") });
const VF = (q, v, sol, ctx, guide, traps) => QN(q, v, sol, { ctx, guide, traps: traps || [], canon: fS(v) });
const choose = (q, opts, sol, ctx) => { const k = opts.findIndex((x) => x[1]) + 1;
const x = QN(q + opts.map((x, i) => "<br><b>" + (i + 1) + ")</b>&nbsp; " + x[0]).join("") + "<br>Tape le numéro de la bonne proposition.", k, sol + " C'est la proposition " + k + ".", { ctx, canon: String(k), traps: opts.map((x, i) => (x[1] ? null : TR(i + 1, x[2] || "Relis la situation."))).filter(Boolean) });
return Object.assign(x, { choix: opts.length, shownOk: true }); };
const T6 = globalThis.TECH6 || {}, C6 = globalThis.COMPS6 || {};

const reprise = (id, ext, tech, comps) => { ext = ext || {};
for (const lv of [1, 2, 3]) add(id, lv, [six(id, Math.min(lv + 1, 3))].concat(ext[lv] || []));
T5[id] = (T6[id] || []).concat(tech || []); C5[id] = comps || C6[id]; };



const tablesDec = () => { const a = ri(2, 9), b = ri(3, 9), t = pk([0, 1, 2]), X = t === 1 ? b * 10 : r6(a / 10), Y = t === 0 ? b : t === 1 ? r6(a / 100) : r6(b / 10), v = r6(X * Y);
return V("Sans poser l'opération : " + M(N(X) + " \\times " + N(Y)) + " = ?", v, M(a + " \\times " + b + " = " + a * b) + " ; on place la virgule : " + M(N(X) + " \\times " + N(Y) + " = " + N(v)) + ".", "tables-dec", [GR(M(a + " \\times " + b) + " = ?", a * b, M(a * b) + ".")], [TR(a * b, "Pense à la virgule."), TR(r6(v * 10), "Compte les chiffres après la virgule.")]); };

const divDec = (lv) => () => { const d = lv === 1 ? pk([0.5, 0.2, 0.1, 0.25]) : pk([0.4, 0.6, 0.8, 1.2, 1.5, 2.5, 0.3]), q = lv === 1 ? ri(6, 40) : ri(4, 25) * (lv === 3 ? 1 : 1) + (lv === 3 ? pk([0, 0.5]) : 0), a = r6(d * q); if (String(a).split(".")[1] && String(a).split(".")[1].length > 2) return null;
return V("Calcule " + M(N(a) + " \\div " + N(d)) + ".", q, "On multiplie le dividende et le diviseur par " + (r6(d * 10) % 1 === 0 ? 10 : 100) + " : " + M(N(a) + " \\div " + N(d) + " = " + N(r6(a * (r6(d * 10) % 1 === 0 ? 10 : 100))) + " \\div " + N(r6(d * (r6(d * 10) % 1 === 0 ? 10 : 100))) + " = " + N(q)) + ".", lv === 1 ? "div-dec1" : "div-dec", [GR("On multiplie les deux nombres par 10 (ou 100) : nouveau diviseur ?", r6(d * (r6(d * 10) % 1 === 0 ? 10 : 100)), "Le diviseur devient entier.")], [TR(r6(a * d), "Diviser n'est pas multiplier : diviser par " + N(d).replace("{,}", ",") + " donne un nombre plus " + (d < 1 ? "GRAND." : "petit.")), TR(r6(q / 10), "Vérifie : " + N(q).replace("{,}", ",") + " × " + N(d).replace("{,}", ",") + " = " + N(a).replace("{,}", ",") + ".")]); };
const bouteilles = () => { const c = pk([[0.75, "bouteilles de 0,75 L", "L"], [0.25, "gobelets de 0,25 L", "L"], [1.5, "bidons de 1,5 L", "L"], [0.2, "verres de 0,2 L", "L"]]), n = ri(6, 30), T = r6(c[0] * n);
return V("Combien de " + c[1] + " peut-on remplir entièrement avec " + M(N(T) + U("L")) + " ?", n, M(N(T) + " \\div " + N(c[0]) + " = " + n) + " (vérification : " + M(n + " \\times " + N(c[0]) + " = " + N(T)) + ").", "div-dec-pb", [], [TR(r6(T * c[0]), "On cherche combien de fois " + N(c[0]).replace("{,}", ",") + " L dans " + N(T).replace("{,}", ",") + " L : on divise.")]); };
const prixKgDec = () => { const m = pk([1.5, 2.5, 0.8, 1.2, 0.4]), p = ri(18, 75) / 10, P = r6(m * p); if (String(P).split(".")[1] && String(P).split(".")[1].length > 2) return null;
return V("Un sachet de " + M(N(m) + U("kg")) + " de noix coûte " + M(N(P) + U("€")) + ". Quel est le prix d'un kilogramme (en €) ?", p, M(N(P) + " \\div " + N(m) + " = " + N(p)) + " €.", "div-dec-prix", [], [TR(r6(P * m), "On divise le prix par la masse."), TR(r6(m / P), "Prix ÷ masse, pas l'inverse.")]); };

const nbDiv = () => { const n = pk([12, 18, 20, 24, 28, 30, 36, 40, 45, 48, 60]), L = []; for (let k = 1; k <= n; k++) if (n % k === 0) L.push(k);
return V("Combien le nombre " + M(n) + " a-t-il de diviseurs (1 et " + n + " compris) ?", L.length, "Diviseurs de " + n + " : " + L.join(", ") + " (on les trouve par paires : " + L.slice(0, Math.ceil(L.length / 2)).map((d) => d + " × " + n / d).join(" ; ") + ") : " + L.length + " diviseurs.", "nb-diviseurs", [GR("Plus petit diviseur différent de 1 ?", L[1], M(L[1]) + ".")], [TR(L.length - 2, "1 et " + n + " sont aussi des diviseurs."), TR(L.length / 2, "Compte les deux nombres de chaque paire.")]); };
const multEntre = () => { const k = pk([6, 7, 8, 9, 11, 12, 15]), a = ri(40, 150), b = a + ri(60, 140), v = Math.floor(b / k) - Math.floor((a - 1) / k);
return V("Combien y a-t-il de multiples de " + M(k) + " entre " + M(a) + " et " + M(b) + " (compris) ?", v, "Premier multiple : " + M(k * Math.ceil(a / k)) + " ; dernier : " + M(k * Math.floor(b / k)) + " ; " + M("(" + k * Math.floor(b / k) + " - " + k * Math.ceil(a / k) + ") \\div " + k + " + 1 = " + v) + ".", "multiples-entre", [GR("Plus petit multiple de " + k + " supérieur ou égal à " + a + " ?", k * Math.ceil(a / k), M(k * Math.ceil(a / k)) + ".")], [TR(v - 1, "Compte aussi le premier multiple."), TR(Math.floor((b - a) / k), "Cherche le premier et le dernier multiple.")]); };
const memeTemps = () => { const a = pk([4, 6, 8, 10, 12]), b = pk([6, 9, 10, 15, 14]); if (a === b) return null; const l = (a * b) / gcd(a, b); if (l === a * b && a * b > 90) return null;
return V("Un phare clignote toutes les " + a + " secondes, un autre toutes les " + b + " secondes. Ils clignotent ensemble à l'instant 0. Au bout de combien de secondes clignoteront-ils de nouveau ensemble ?", l, "On cherche le plus petit multiple commun non nul de " + a + " et " + b + " : multiples de " + Math.max(a, b) + " : " + [1, 2, 3, 4, 5, 6].map((k) => k * Math.max(a, b)).filter((x) => x <= l).join(", ") + " ; le premier multiple de " + Math.min(a, b) + " est " + M(l) + ".", "multiple-commun", [], [TR(a * b === l ? a + b : a * b, a * b === l ? "On cherche un multiple commun, pas une somme." : a + " × " + b + " = " + a * b + " convient, mais il y a plus petit."), TR(Math.max(a, b), "Ce n'est pas un multiple de " + Math.min(a, b) + ".")]); };

const cmpFr = (lv) => () => { let a, b, c, d; if (lv === 2) { b = pk([3, 4, 5, 6, 7]); d = b * pk([2, 3]); a = ri(1, b - 1); c = ri(1, d - 1); } else { [b, d] = pk([[4, 6], [6, 9], [8, 12], [10, 12], [6, 8], [9, 12], [10, 15]]); a = ri(1, b - 1); c = ri(1, d - 1); }
if (gcd(a, b) !== 1 || gcd(c, d) !== 1 || a * d === b * c || a === c) return null; const big = a / b > c / d ? [a, b] : [c, d], l = (b * d) / gcd(b, d);
return VF("Quelle est la plus grande des deux fractions " + M(Fr(a, b)) + " et " + M(Fr(c, d)) + " ? (tape-la)", big[0] / big[1], "Au dénominateur " + l + " : " + M(Fr(a, b) + " = " + Fr((a * l) / b, l)) + " et " + M(Fr(c, d) + " = " + Fr((c * l) / d, l)) + " ; la plus grande est " + M(Fr(big[0], big[1])) + ".", lv === 2 ? "compare-multiple" : "compare-quelconque", [GR("Dénominateur commun (le plus petit) ?", l, M(l) + ".")], [TR(big[0] === a ? c / d : a / b, "Écris les deux fractions avec le même dénominateur avant de comparer.")]); };

const fracQ = () => { const [b, d] = pk([[4, 6], [6, 8], [6, 9], [10, 4], [12, 8], [9, 12], [10, 15]]), a = ri(1, b - 1), c = ri(1, d - 1); if (gcd(a, b) !== 1 || gcd(c, d) !== 1) return null; const l = (b * d) / gcd(b, d), s = pk([1, -1]), n = (a * l) / b + s * (c * l) / d; if (n <= 0) return null;
return VF("Calcule " + M(Fr(a, b) + (s > 0 ? " + " : " - ") + Fr(c, d)) + " (fraction simplifiée au maximum).", n / l, "Dénominateur commun " + l + " : " + M(Fr((a * l) / b, l) + (s > 0 ? " + " : " - ") + Fr((c * l) / d, l) + " = " + Fr(n, l) + (gcd(n, l) > 1 ? " = " + FrS(n, l) : "")) + ".", "quelconques5", [GR("Plus petit dénominateur commun ?", l, M(l) + ".")], [TR((a + s * c) / (b + d) > 0 ? (a + s * c) / (b + d) : 7, "On n'additionne pas les dénominateurs.")]); };
const fracPb = () => { const [p, q] = pk([[[1, 3], [2, 5]], [[1, 4], [1, 3]], [[2, 5], [1, 4]], [[1, 6], [3, 8]], [[3, 10], [1, 4]], [[1, 2], [1, 5]]]), l = (p[1] * q[1]) / gcd(p[1], q[1]), u = (p[0] * l) / p[1] + (q[0] * l) / q[1], r = l - u, F = (x) => M(Fr(x[0], x[1]));
const t = pk([["Dans un club de sport, " + F(p) + " des membres font du football et " + F(q) + " du basket. Quelle fraction des membres pratique un autre sport ?", "des membres"], ["Léa dépense " + F(p) + " de son argent de poche en livres et " + F(q) + " en sorties. Quelle fraction de son argent de poche lui reste-t-il ?", "de l'argent"], ["Noé fait " + F(p) + " de son trajet à vélo, " + F(q) + " en bus, et le reste à pied. Quelle fraction du trajet fait-il à pied ?", "du trajet"]]);
return VF(t[0] + " (fraction simplifiée)", r / l, M(Fr(p[0], p[1]) + " + " + Fr(q[0], q[1]) + " = " + Fr(u, l)) + " ; il reste " + M("1 - " + Fr(u, l) + " = " + FrS(r, l)) + " " + t[1] + ".", "probleme5", [GR("Fraction déjà prise (tape-la) ?", u / l, M(FrS(u, l)) + ".")], [TR(u / l, "C'est la part déjà prise ; on demande ce qui reste."), TR((p[1] + q[1] - p[0] - q[0]) / (p[1] + q[1]), "On n'additionne pas les dénominateurs.")]); };

const partEnt = () => { const d = pk([3, 4, 5, 6, 7, 8]), e = ri(2, 6), r = ri(1, d - 1), n = e * d + r;
return V("Complète : " + M(Fr(n, d) + " = " + e + " + " + Fr("\\ldots", d)) + ". Quel est le numérateur manquant ?", r, M(n + " = " + e + " \\times " + d + " + " + r) + ", donc " + M(Fr(n, d) + " = " + e + " + " + Fr(r, d)) + ".", "partie-entiere", [GR(M(e + " \\times " + d) + " = ?", e * d, M(e * d) + ".")], [TR(n - e, "On retire " + e + " unités, soit " + e * d + " " + (d === 4 ? "quarts" : "parts") + ".")]); };

const pct1 = () => { const p = pk([1, 10, 50, 1, 10]), c = p === 1 ? ri(3, 90) * 100 : ri(12, 98) * 10, v = r6((p * c) / 100);
return V("Sans calculatrice : " + M(p + "\\,\\%") + " de " + M(N(c)) + " = ?", v, M(p + "\\,\\%") + " = " + (p === 1 ? "un centième" : p === 10 ? "un dixième" : "la moitié") + " : " + M(N(c) + " \\div " + 100 / p + " = " + N(v)) + ".", "pct-1-10-50", [], [TR(r6(c / p), "Prendre " + p + " %, c'est diviser par " + 100 / p + ".")].filter((t) => t.v !== v)); };
const election = () => { const tot = pk([20, 25, 24, 40, 50]), ps = pk([[50, 25, 15, 10], [40, 30, 20, 10], [45, 25, 20, 10], [35, 30, 25, 10]]).map((x) => (x * tot) / 100); if (ps.some((x) => x % 1)) return null; const noms = ["Alexis", "Chloé", "Salma", "Djibril"], k = ri(0, 3), v = (ps[k] / tot) * 100;
return V("Élection des délégués (" + tot + " votants, un vote chacun) : " + noms.map((n, i) => n + " " + ps[i]).join(" ; ") + ". Quel pourcentage des voix a obtenu " + noms[k] + " ?", v, M(Fr(ps[k], tot) + " = " + Fr(v, 100) + " = " + v + "\\,\\%") + ".", "election", [GR("Fraction des voix de " + noms[k] + " (tape-la) ?", ps[k] / tot, M(FrS(ps[k], tot)) + ".")], [TR(ps[k], "C'est le nombre de voix ; on demande un pourcentage.")]); };

const recette = () => { const n0 = pk([4, 6]), n1 = pk(n0 === 4 ? [2, 6, 10] : [3, 9, 4]), [ing, q, u] = pk([["farine", 200, "g"], ["lait", 50, "cL"], ["sucre", 120, "g"], ["beurre", 80, "g"]]), v = r6((q * n1) / n0);
return V("Une recette pour " + n0 + " personnes demande " + q + " " + u + " de " + ing + ". Quelle quantité de " + ing + " faut-il pour " + n1 + " personnes (en " + u + ") ?", v, "Pour 1 personne : " + M(q + " \\div " + n0 + " = " + N(r6(q / n0))) + " ; pour " + n1 + " : " + M(N(r6(q / n0)) + " \\times " + n1 + " = " + N(v)) + " " + u + ".", "recette", [GR("Quantité pour une personne ?", r6(q / n0), M(N(r6(q / n0))) + " " + u + ".")], [TR(q + n1 - n0, "Ce n'est pas une différence : la quantité est proportionnelle au nombre de personnes.")]); };
const graphProp = () => { const ok = pk([0, 1, 2]), opts = [["Des points alignés sur une droite qui passe par l'origine du repère", true], ["Des points alignés sur une droite qui ne passe pas par l'origine", false, "Il faut aussi que la droite passe par l'origine."], ["Des points qui ne sont pas alignés, mais qui partent de l'origine", false, "Les points doivent être alignés."]];
return choose("Quel graphique représente une situation de proportionnalité ?", sh(opts), "Proportionnalité : points alignés sur une droite passant par l'origine.", "graphique-prop"); };

const convA5 = () => { const t = pk([["m", "cm", 10000, 2], ["cm", "mm", 100, 1], ["km", "m", 1000000, 0], ["dm", "mm", 10000, 2], ["m", "mm", 1000000, 3]]), inv = R.rand() < 0.5, x = inv ? ri(2, 95) * pk([100, 1000]) : ri(2, 95) / pk([10, 100]), v = inv ? r6(x / t[2]) : r6(x * t[2]); if (v > 1e7 || v < 0.001) return null;
const [a, b] = inv ? [t[1], t[0]] : [t[0], t[1]];
return V("Convertis " + M(N(x) + U(a) + "^2") + " en " + b + "².", v, "1 " + t[0] + "² = " + N(t[2]).replace(/\\,/g, " ") + " " + t[1] + "² : " + M(N(x) + U(a) + "^2 = " + N(v) + U(b) + "^2") + ".", "conv-aire5", [GR("Combien de " + t[1] + "² dans 1 " + t[0] + "² ?", t[2], M(N(t[2]))) ], [TR(inv ? r6(x / Math.sqrt(t[2])) : r6(x * Math.sqrt(t[2])), "Pour les aires, on multiplie (ou divise) par " + N(t[2]).replace(/\\,/g, " ") + ", pas par " + Math.sqrt(t[2]) + ".")]); };

const aireTri = (lv) => () => { const b = lv === 2 ? ri(4, 14) : ri(31, 89) / 10, h = lv === 2 ? ri(3, 12) : ri(21, 69) / 10, v = r6((b * h) / 2); if (String(v).split(".")[1] && String(v).split(".")[1].length > 2) return null;
return V("Un triangle a une base de " + M(N(b) + U("cm")) + " et une hauteur relative à cette base de " + M(N(h) + U("cm")) + ". Quelle est son aire (en cm²) ?", v, M("A = \\frac{b \\times h}{2} = \\frac{" + N(b) + " \\times " + N(h) + "}{2} = " + N(v)) + " cm².", lv === 2 ? "triangle5" : "triangle5-dec", [GR("Produit base × hauteur ?", r6(b * h), M(N(r6(b * h)))) ], [TR(r6(b * h), "N'oublie pas de diviser par 2."), TR(r6(b + h), "L'aire est un produit.")]); };
const triRect = () => { const a = ri(3, 12), b = ri(4, 15), v = r6((a * b) / 2);
return V("Un triangle rectangle a des côtés de l'angle droit de " + M(a + U("m")) + " et " + M(b + U("m")) + ". Quelle est son aire (en m²) ?", v, "Un côté de l'angle droit est la hauteur relative à l'autre : " + M("\\frac{" + a + " \\times " + b + "}{2} = " + N(v)) + " m².", "triangle-rectangle", [], [TR(a * b, "C'est l'aire du rectangle ; le triangle en est la moitié.")]); };
const hauteurTri = () => { const b = ri(4, 16), h = ri(3, 12), A = (b * h) / 2; if (A % 1) return null;
return V("Un triangle a une aire de " + M(A + U("cm") + "^2") + " et une base de " + M(b + U("cm")) + ". Quelle est la hauteur relative à cette base (en cm) ?", h, M("b \\times h = 2 \\times " + A + " = " + 2 * A) + ", donc " + M("h = " + 2 * A + " \\div " + b + " = " + h) + " cm.", "hauteur-aire", [GR("Base × hauteur ?", 2 * A, M(2 * A) + ".")], [TR(r6(A / b), "L'aire est la MOITIÉ de b × h : double-la d'abord.")]); };

const aireDisque = (lv) => () => { const r = lv === 2 ? ri(2, 12) : ri(3, 12), dia = lv === 3 && R.rand() < 0.5, v = r6(3.14 * r * r), half = lv === 3 && !dia;
const val = half ? r6(v / 2) : v;
return V((half ? "Calcule l'aire d'un demi-disque de rayon " : "Calcule l'aire d'un disque de " + (dia ? "diamètre " : "rayon ")) + M((dia ? 2 * r : r) + U("cm")) + " (en cm², avec " + M("\\pi \\approx 3{,}14") + ").", val, (dia ? "Rayon " + M(2 * r + " \\div 2 = " + r) + " cm ; " : "") + M("A = \\pi \\times r^2 \\approx 3{,}14 \\times " + r + "^2 = " + N(v)) + " cm²" + (half ? " ; demi-disque : " + M(N(v) + " \\div 2 = " + N(val)) + " cm²" : "") + ".", lv === 2 ? "aire-disque" : dia ? "aire-disque-diam" : "aire-demi-disque", [GR("Rayon au carré ?", r * r, M(r * r) + ".")], [TR(r6(2 * 3.14 * r), "C'est le périmètre ; l'aire est π × r²."), TR(r6(3.14 * 2 * r * 2 * r) / (half ? 2 : 1), "Le rayon, pas le diamètre, est au carré.")]); };

const equerre = () => { const e = pk([[30, 60], [60, 30], [45, 45]]);
return V("Une équerre a un angle droit et un angle de " + M(e[0] + "°") + ". Combien mesure son troisième angle (en degrés) ?", e[1], M("180° - 90° - " + e[0] + "° = " + e[1] + "°") + ".", "equerre", [], [TR(90 - e[0] + 90, "La somme des angles d'un triangle est 180°."), TR(180 - e[0], "N'oublie pas l'angle droit.")].filter((t) => t.v !== e[1])); };

const circRect = () => { const h = ri(6, 20) * pk([1, 0.5]), r = r6(h / 2);
return V("Le triangle " + M("ABC") + " est rectangle en " + M("A") + " et " + M("BC = " + N(h)) + " cm. Quel est le rayon de son cercle circonscrit (en cm) ?", r, "Le centre du cercle circonscrit à un triangle rectangle est le milieu de l'hypoténuse " + M("[BC]") + " : rayon " + M(N(h) + " \\div 2 = " + N(r)) + " cm.", "circonscrit-rectangle", [], [TR(h, "C'est le diamètre : [BC] est un diamètre du cercle.")]); };

const motifFormule = () => { for (let t = 0; t < 60; t++) { const q = GEN.motifs(3); if (q && /en fonction de/.test(String(q.q))) return Object.assign({}, q, { ctx: "formule" }); } return null; };

reprise("decmul", { 1: [tablesDec], 2: [tablesDec] }, [["Produits en lien avec les tables (0,6 × 7 ; 40 × 0,03)", ["tables-dec"]]]);
reprise("decdiv", { 1: [divDec(1)], 2: [divDec(2), bouteilles], 3: [divDec(3), bouteilles, prixKgDec] }, [["Diviser par un nombre décimal", ["div-dec*"]]], ["Division posée, ÷ 0,5 ; 0,2 ; 0,1, partage", "Division par un décimal, combien de bouteilles, problèmes de partage", "Division par un décimal, prix au kilo, bouteilles, division posée"]);
reprise("dec10"); reprise("decadd"); reprise("decprob"); reprise("fracsimp"); reprise("fractout"); reprise("proptab"); reprise("ulong"); reprise("perim"); reprise("volpave"); reprise("angtri");
reprise("multdiv", { 2: [nbDiv, multEntre], 3: [nbDiv, multEntre, memeTemps] }, [["Diviseurs, multiples communs", ["nb-diviseurs", "multiples-entre", "multiple-commun"]]]);
reprise("fracrep", { 2: [cmpFr(2)], 3: [cmpFr(3), cmpFr(2)] }, [["Comparer des fractions de dénominateurs différents", ["compare-multiple", "compare-quelconque"]]]);
reprise("fracadd", { 3: [fracQ, fracPb] });
T5.fracadd = (T6.fracadd || []).map((x, i) => (i === 1 ? [x[0] + " ; dénominateurs quelconques", x[1].concat(["quelconques5"])] : i === 2 ? [x[0], x[1].concat(["probleme5"])] : x));
reprise("fracconv", { 1: [partEnt], 2: [partEnt] });
T5.fracconv = (T6.fracconv || []).map((x, i) => (i === 0 ? [x[0] + " ; partie entière", x[1].concat(["partie-entiere"])] : x));
reprise("pct", { 1: [pct1], 2: [election, pct1], 3: [election] });
T5.pct = (T6.pct || []).map((x, i) => (i === 0 ? [x[0], x[1].concat(["pct-1-10-50"])] : i === 1 ? [x[0], x[1].concat(["election"])] : x));
reprise("prop", { 1: [recette], 2: [recette, graphProp], 3: [graphProp] });
T5.prop = (T6.prop || []).map((x, i) => (i === 0 ? [x[0], x[1].concat(["recette"])] : i === 2 ? [x[0] + " (tableau, graphique)", x[1].concat(["graphique-prop"])] : x));
reprise("uaire", { 2: [convA5], 3: [convA5] }, [["Convertir des aires (km², m², cm², mm²)", ["conv-aire5"]]]);
reprise("aire1", { 2: [aireTri(2), triRect], 3: [aireTri(3), hauteurTri, triRect] }, [["Aire d'un triangle", ["triangle5*", "triangle-rectangle", "hauteur-aire"]]], ["Aire du rectangle, côté, figures composées", "Aire d'un triangle, triangle rectangle, figures composées, périmètre puis aire", "Aire d'un triangle (décimaux), hauteur à partir de l'aire, cadre, agrandir"]);
reprise("disque", { 2: [aireDisque(2)], 3: [aireDisque(3), aireDisque(3)] }, [["Aire d'un disque (π ≈ 3,14)", ["aire-*"]]], ["Périmètre, rayon et diamètre, cercle et disque", "Aire d'un disque, périmètre, roue, couronne", "Aire d'un disque ou d'un demi-disque, tours de roue, chèvre, couronne"]);
reprise("angtype", { 1: [equerre], 2: [equerre] });
T5.angtype = (T6.angtype || []).map((x, i) => (i === 0 ? [x[0] + " ; angles de l'équerre", x[1].concat(["equerre"])] : x));
reprise("symax"); reprise("echelle6"); reprise("proba6"); reprise("automat");
reprise("mediatrice", { 3: [circRect] });
T5.mediatrice = (T6.mediatrice || []).map((x, i) => (i === 2 ? [x[0], x[1].concat(["circonscrit-rectangle"])] : x));
reprise("motifs", { 3: [motifFormule, motifFormule] }, [["Écrire la formule d'un motif (étape n)", ["formule"]]]);



const ligne2 = () => { const a = ri(2, 5), p = pk([12.5, 9.9, 14.5, 7.5, 11]), b = ri(2, 6), q = pk([18, 15, 22, 16.5]), B = pk([100, 150, 200]), v = r6(B - (a * p + b * q)); if (v <= 0) return null;
return V("Un club achète " + a + " ballons à " + M(N(p)) + " € et " + b + " maillots à " + M(N(q)) + " €. Il paie avec " + M(B) + " €. Écris le calcul en une seule expression, puis donne la somme rendue (en €).", v, M(B + " - (" + a + " \\times " + N(p) + " + " + b + " \\times " + N(q) + ") = " + B + " - " + N(r6(a * p + b * q)) + " = " + N(v)) + " €.", "ligne2", [GR("Prix total des achats (€) ?", r6(a * p + b * q), M(N(r6(a * p + b * q))) + " €.")], [TR(r6(B - a * p + b * q), "Les parenthèses regroupent TOUS les achats : on retire le total."), TR(r6(a * p + b * q), "C'est le prix des achats ; on demande la monnaie.")]); };
const ligne3 = () => { const n = pk([20, 24, 25, 30]), c = n * ri(8, 20), e = pk([4.5, 6, 7.5, 8]), v = r6(c / n + e);
return V("Pour une sortie, une classe de " + n + " élèves paie le car " + M(N(c)) + " € et l'entrée " + M(N(e)) + " € par élève. Le coût total est partagé également. Écris le calcul en une seule expression, puis donne ce que paie chaque élève (en €).", v, M("(" + N(c) + " + " + n + " \\times " + N(e) + ") \\div " + n + " = " + N(r6(c + n * e)) + " \\div " + n + " = " + N(v)) + " €.", "ligne3", [GR("Coût total (€) ?", r6(c + n * e), M(N(r6(c + n * e))) + " €.")], [TR(r6(c + e), "Le car est partagé, mais chaque élève paie SON entrée : (car + entrées) ÷ " + n + "."), TR(r6(c + n * e), "C'est le coût total ; on le partage.")]); };
const carre5 = () => { const t = pk([0, 1, 2]), a = ri(2, 6), b = ri(2, 9), c = ri(2, 9), d = ri(1, 6); let e, v;
if (t === 0) { e = a + " \\times " + b + "^2 - " + c * d; v = a * b * b - c * d; } else if (t === 1) { e = "(" + a + " + " + b + ")^2 - " + c + " \\times " + d; v = (a + b) ** 2 - c * d; } else { e = a + "^2 + " + b + " \\times (" + (c + d) + " - " + d + ")"; v = a * a + b * c; }
if (v <= 0) return null;
return V("Calcule : " + M(e) + ".", v, "D'abord les parenthèses, puis les carrés, puis les produits, enfin + et − : " + M(e + " = " + v) + ".", "carre5", [], [TR(t === 0 ? (a * b) ** 2 - c * d : t === 1 ? a * a + b * b - c * d : a * a + b * (c + d) - d, "Le carré porte seulement sur ce qui est juste avant l'exposant (ou sur la parenthèse).")].filter((x) => x.v !== v)); };
add("prio", 1, [old("prio", 1, ["pm"]), old("prio", 1, ["div"]), old("prio", 1, ["2prod"]), old("prio", 1, ["achat", "piscine", "taxi"]), old("prio", 2, ["paren"])]);
add("prio", 2, [old("prio", 2, ["paren"]), old("prio", 2, ["crochet"]), old("prio", 2, ["barre"]), old("prio", 2, ["erreur"]), ligne2]);
add("prio", 3, [old("prio", 3, ["crochet3"]), carre5, ligne3, old("prio", 2, ["erreur"]), old("prio", 2, ["barre"])]);
T5.prio = [["Priorités : × et ÷ avant + et −, carrés", ["pm", "div", "2prod", "carre5"]], ["Parenthèses, crochets, trait de fraction", ["paren", "crochet*", "barre"]], ["Traduire un problème en une seule expression", ["achat", "piscine", "taxi", "ligne*"]], ["Repérer une erreur de priorité", ["erreur"]]];
C5.prio = ["× avant +, ÷ avant −, deux produits, problème en une ligne, parenthèses", "Parenthèses, crochets, trait de fraction, erreur, monnaie rendue", "Crochets emboîtés, carrés, coût partagé, erreur, trait de fraction"];


const ranger5 = (lv) => () => { const xs = new Set(); while (xs.size < 5) xs.add(lv === 2 ? ri(-15, 15) / 2 : ri(-60, 60) / 10); const L = [...xs], S = L.slice().sort((a, b) => a - b), k = ri(1, 4);
return V("Range dans l'ordre croissant : " + L.map((x) => M(N(x))).join(" ; ") + ". Quel nombre est en " + (k + 1) + "e position ?", S[k], "Ordre croissant : " + S.map((x) => M(N(x))).join(" < ") + ".", lv === 2 ? "ranger5" : "ranger5-dec", [GR("Le plus petit ?", S[0], M(N(S[0])) + ".")], [TR(S[4 - k], "Croissant : du plus petit au plus grand ; parmi les négatifs, le plus petit est le plus éloigné de 0.")].filter((t) => t.v !== S[k])); };
const entreDec = () => { const a = -(ri(15, 89) / 10), b = ri(11, 79) / 10; if (a % 1 === 0 || b % 1 === 0) return null; const v = Math.floor(b) - Math.ceil(a) + 1;
return V("Combien de nombres entiers relatifs sont compris entre " + M(N(a)) + " et " + M(N(b)) + " ?", v, "Ce sont les entiers de " + M(Math.ceil(a)) + " à " + M(Math.floor(b)) + " : " + M(Math.floor(b) + " - (" + Math.ceil(a) + ") + 1 = " + v) + " (zéro compris).", "entre-dec", [GR("Plus petit entier supérieur à " + M(N(a)) + " ?", Math.ceil(a), M(Math.ceil(a)) + ".")], [TR(v - 1, "N'oublie pas zéro."), TR(Math.floor(b) - Math.floor(a), "Le plus petit entier compris est " + Math.ceil(a) + ".")]); };
add("relrep", 1, [gen("relrep", 1, "plus-grand", /plus grand de ces/), old("relrep", 1, ["v27-releves"]), old("relrep", 1, ["v27-voisin"]), old("relrep", 1, ["v27-entre"]), old("relrep", 2, ["v27-rel-gauche"])]);
add("relrep", 2, [old("relrep", 2, ["v27-rel-gauche"]), old("relrep", 2, ["v27-rel-alti"]), oldRe("relrep", 2, /monté|baissé/, "monte"), gen("relrep", 2, "distance", /distance/), ranger5(2)]);
add("relrep", 3, [gen("relrep", 3, "milieu", /égale distance/), old("relrep", 3, ["v27-rel-plongeurs"]), old("relrep", 3, ["v27-rel-tiers"]), ranger5(3), entreDec]);
T5.relrep = [["Comparer, ranger des relatifs", ["plus-grand", "v27-releves", "ranger5*"]], ["Repérer sur une droite graduée (abscisse, distance, milieu)", ["v27-rel-gauche", "distance", "milieu", "v27-rel-plongeurs", "v27-rel-tiers"]], ["Entiers relatifs : voisins, entiers compris entre deux nombres", ["v27-voisin", "v27-entre", "entre-dec"]], ["Relatifs en situation (températures, altitudes)", ["v27-rel-alti", "monte"]]];
C5.relrep = ["Plus grand, relevés, entier voisin, entiers compris, abscisse", "Abscisse, altitudes, écart de température, distance, ranger", "Milieu, plongeurs, partage en trois, ranger des décimaux, entiers compris"];


const trouRel = () => { const a = -(ri(11, 95) / 10), v = ri(-80, 80) / 10, b = r6(a + v); if (v === 0) return null;
return V("Complète : " + M("(" + N(a) + ") + \\ldots = " + (b < 0 ? "(" + N(b) + ")" : N(b))) + ".", v, "Le nombre cherché est " + M(N(b) + " - (" + N(a) + ") = " + N(v)) + " (pour compléter une addition, on soustrait).", "trou-rel", [], [TR(r6(b + a), "On soustrait " + N(a).replace("{,}", ",") + " : soustraire un négatif, c'est ajouter son opposé.")].filter((t) => t.v !== v)); };
const decRel = () => { const a = ri(-90, 90) / 10, b = ri(-90, 90) / 10; if (!a || !b || (a > 0 && b > 0)) return null; const P = (x) => (x < 0 ? "(" + N(x) + ")" : N(x)), v = r6(a - b);
return V("Calcule : " + M(P(a) + " - " + P(b)) + ".", v, "Soustraire, c'est ajouter l'opposé : " + M(P(a) + " - " + P(b) + " = " + P(a) + " + " + P(-b) + " = " + N(v)) + ".", "dec-rel", [GR("Opposé de " + M(N(b)) + " ?", -b, M(N(-b)) + ".")], [TR(r6(a + b), "On ajoute l'OPPOSÉ de " + N(b).replace("{,}", ",") + ".")].filter((t) => t.v !== v)); };
add("reladd", 1, [old("reladd", 1, ["signes-contraires", "meme-signe"]), old("reladd", 1, ["droite"]), old("reladd", 1, ["compte", "ascenseur"]), old("reladd", 2, ["moins-positif"])]);
add("reladd", 2, [old("reladd", 2, ["moins-negatif", "moins-positif"]), old("reladd", 2, ["erreur"]), old("reladd", 2, ["ecart-temperature", "ecart-altitude"]), old("reladd", 2, ["temperature", "plongeur"]), old("reladd", 3, ["regrouper"])]);
add("reladd", 3, [old("reladd", 3, ["opposes"]), old("reladd", 3, ["solde"]), old("reladd", 3, ["regrouper"]), trouRel, decRel]);
T5.reladd = [["Additionner deux relatifs", ["signes-contraires", "meme-signe", "droite", "trou-rel"]], ["Soustraire un relatif (ajouter l'opposé)", ["moins-*", "erreur", "dec-rel"]], ["Problèmes (températures, altitudes, comptes)", ["compte", "ascenseur", "plongeur", "temperature", "ecart-*", "solde"]], ["Sommes de plusieurs relatifs", ["opposes", "regrouper"]]];
C5.reladd = ["Signes contraires ou même signe, droite graduée, compte, soustraire un positif", "Soustraire un négatif, erreur, écarts, température, regrouper", "Termes opposés, solde, regrouper, addition à trou, décimaux relatifs"];


const PR = (x) => (x < 0 ? "(" + N(x) + ")" : "(+" + N(x) + ")");
const sansPar = (lv) => () => { const n = lv === 1 ? 3 : lv === 2 ? 4 : 5, xs = Array.from({ length: n }, () => (lv === 3 ? ri(-95, 95) / 10 : ri(-12, 12))).filter((x) => x), sg = xs.map((_, i) => (i === 0 ? 1 : pk([1, -1]))); if (xs.length < n) return null;
const e = xs.map((x, i) => (i === 0 ? PR(x) : (sg[i] > 0 ? " + " : " - ") + PR(x))).join(""), v = r6(xs.reduce((a, x, i) => a + sg[i] * x, 0)), simp = xs.map((x, i) => { const y = sg[i] * x; return i === 0 ? N(y) : (y < 0 ? " - " + N(-y) : " + " + N(y)); }).join("");
return V("Écris sans parenthèses, puis calcule : " + M(e) + ".", v, "Sans parenthèses : " + M(simp) + " ; on regroupe : " + M("= " + N(v)) + ".", lv === 3 ? "sans-par-dec" : "sans-par", [GR("Somme des termes positifs, une fois les parenthèses supprimées ?", r6(xs.reduce((a, x, i) => a + (sg[i] * x > 0 ? sg[i] * x : 0), 0)), "On regroupe les positifs.")], [TR(r6(xs.reduce((a, x) => a + x, 0)), "Un « − » devant une parenthèse change le signe du nombre : −(−3) = +3.")].filter((t) => t.v !== v)); };
const utile = () => { const a = ri(2, 9), b = ri(2, 9), c = ri(2, 9), L = sh([["(" + a + " + " + b + ") \\times " + c, false, "Sans parenthèses, on calculerait " + b + " × " + c + " d'abord."], [a + " + (" + b + " \\times " + c + ")", true], ["(" + (a + 10) + " - " + b + ") - " + c, true], [(a + 10) + " - (" + b + " + " + c + ")", false, "Sans parenthèses, on retirerait " + b + " puis on AJOUTERAIT " + c + "."]]).slice(0, 3); if (!L.some((x) => x[1])) return null; const one = L.filter((x) => x[1]); if (one.length !== 1) return null;
return choose("Dans lequel de ces calculs peut-on enlever les parenthèses sans changer le résultat ?", L.map((x) => [M(x[0]), x[1], x[2]]), "Les parenthèses sont inutiles quand elles entourent un calcul déjà prioritaire ou une suite d'additions au début.", "utile"); };
const erreurPar = () => { const a = ri(3, 12), b = ri(2, 9), c = ri(2, 9), v = a - b + c;
return V("Lou écrit : « " + M(a + " - (" + b + " - " + c + ") = " + a + " - " + b + " - " + c + " = " + (a - b - c)) + " ». Trouve l'erreur, puis calcule correctement.", v, "Le « − » devant la parenthèse change le signe de chaque terme : " + M(a + " - (" + b + " - " + c + ") = " + a + " - " + b + " + " + c + " = " + v) + ".", "erreur5", [], [TR(a - b - c, "C'est le résultat de Lou ; −(" + b + " − " + c + ") = −" + b + " + " + c + ".")]); };
add("parenth", 1, [sansPar(1), sansPar(1), utile, erreurPar, old("reladd", 3, ["regrouper"])]);
add("parenth", 2, [sansPar(2), utile, erreurPar, old("reladd", 3, ["regrouper"])]);
add("parenth", 3, [sansPar(3), sansPar(2), erreurPar, old("reladd", 3, ["opposes"]), utile]);
T5.parenth = [["Supprimer les parenthèses d'une somme de relatifs", ["sans-par*"]], ["Regrouper, termes opposés", ["regrouper", "opposes"]], ["Parenthèses utiles ou inutiles ; erreurs de signe", ["utile", "erreur5"]]];
C5.parenth = ["Trois relatifs sans parenthèses, parenthèses utiles, erreur de signe", "Quatre relatifs, parenthèses utiles, erreur, regrouper", "Décimaux relatifs, quatre relatifs, erreur, termes opposés, parenthèses utiles"];


const crit2510 = () => { const n = ri(1000, 99999), k = pk([2, 5, 10]);
return choose("Le nombre " + M(N(n)) + " est-il divisible par " + k + " ?", [["Oui", n % k === 0, "Regarde le chiffre des unités."], ["Non", n % k !== 0, "Le chiffre des unités est " + (n % 10) + "."]], "Divisible par " + k + " : chiffre des unités " + (k === 2 ? "pair" : k === 5 ? "0 ou 5" : "0") + " ; ici " + (n % 10) + ".", "crit-2-5-10"); };
const resteCrit = (lv) => () => { const k = lv === 2 ? pk([2, 5, 10]) : pk([3, 9]), n = ri(1000, 99999), v = n % k, sd = String(n).split("").reduce((a, c) => a + +c, 0);
return V("Sans poser la division : quel est le reste de la division de " + M(N(n)) + " par " + k + " ?", v, k === 3 || k === 9 ? "Somme des chiffres : " + sd + " ; reste de " + sd + " par " + k + " : " + v + " (même reste que " + N(n).replace(/\\,/g, " ") + ")." : "Le reste se lit sur le chiffre des unités (" + (n % 10) + ") : " + v + ".", lv === 2 ? "reste-crit" : "reste-crit39", [], [TR(n % 10, "Ce n'est pas toujours le chiffre des unités.")].filter((t) => t.v !== v)); };
add("divcrit", 1, [crit2510, old("divcrit", 1, ["lequel-3", "lequel-9"]), old("divcrit", 1, ["chiffre-3", "chiffre-9"]), old("divcrit", 1, ["combien-crit"])]);
add("divcrit", 2, [old("divcrit", 2, ["chiffre-6"]), old("divcrit", 2, ["compte-6", "compte-15"]), old("divcrit", 2, ["plus-petit-30", "plus-petit-18", "plus-petit-45"]), old("divcrit", 3, ["combien-chiffres-3"]), resteCrit(2)]);
add("divcrit", 3, [old("divcrit", 3, ["compte-intervalle-6", "compte-intervalle-15", "compte-intervalle-18"]), old("divcrit", 3, ["combien-chiffres-3", "combien-chiffres-9"]), old("divcrit", 2, ["plus-petit-45", "plus-petit-18"]), resteCrit(3), resteCrit(2)]);
T5.divcrit = [["Divisibilité par 2, 5 et 10", ["crit-2-5-10", "reste-crit"]], ["Divisibilité par 3 et par 9", ["lequel-*", "chiffre-3", "chiffre-9", "combien-chiffres-*", "reste-crit39"]], ["Combiner des critères (6, 15, 18, 30, 45)", ["combien-crit", "chiffre-6", "plus-petit-*", "compte-6", "compte-15", "compte-intervalle-*"]]];
C5.divcrit = ["Par 2, 5, 10 ; lequel est divisible par 3 ou 9 ; chiffre manquant ; combien de critères", "Chiffre pour 6, compter, plus petit multiple, chiffres possibles, reste par 2, 5, 10", "Compter dans un intervalle, chiffres possibles, plus petit multiple, reste par 3 ou 9"];


const carreTable = () => { const n = ri(4, 12), c = R.rand() < 0.7;
return V("Calcule " + M(n + (c ? "^2" : "^3")) + ".", c ? n * n : n ** 3, M(n + (c ? "^2 = " + n + " \\times " + n + " = " + n * n : "^3 = " + n + " \\times " + n + " \\times " + n + " = " + n ** 3)) + ".", c ? "carre-table" : "cube-table", [], [TR(c ? 2 * n : 3 * n, "Ce n'est pas " + (c ? "2" : "3") + " × " + n + " : on multiplie " + n + " par lui-même.")]); };
const cube10 = () => { const t = pk([0, 1, 2]);
if (t === 0) return V("Calcule " + M("10^3") + ".", 1000, M("10^3 = 10 \\times 10 \\times 10 = 1\\,000") + ".", "cube10", [], [TR(30, "10³ = 10 × 10 × 10.")]);
if (t === 1) return V("Un cube a une arête de 1 dm, soit 10 cm. Combien de cubes de 1 cm³ contient-il ?", 1000, M("10^3 = 1\\,000") + " : 1 dm³ = 1 000 cm³.", "cube10", [], [TR(100, "Il y a 10 couches de 10 × 10 cubes.")]);
const a = ri(3, 9); return V("Quel est le volume d'un cube d'arête " + a + " cm (en cm³) ?", a ** 3, M(a + "^3 = " + a ** 3) + " cm³.", "cube-volume", [], [TR(a * a, "C'est l'aire d'une face ; le volume est a³."), TR(3 * a, "a³ = a × a × a.")]); };
const ecrirePuiss = (lv) => () => { if (lv === 1) { const n = ri(2, 9), k = pk([2, 3]); return V("Écris " + M(Array(k).fill(n).join(" \\times ")) + " sous la forme " + M(n + "^{\\ldots}") + ". Quel est l'exposant ?", k, M(Array(k).fill(n).join(" \\times ") + " = " + n + "^" + k) + ".", "ecrire-puissance", [], [TR(n * k, "On compte les facteurs.")]); }
const n = ri(2, 12), c = R.rand() < 0.6, v = c ? n * n : n ** 3; if (!c && n > 9) return null;
return V(M(N(v)) + " est " + (c ? "le carré" : "le cube") + " de quel nombre entier ?", n, M(n + (c ? "^2" : "^3") + " = " + N(v)) + ".", "ecrire-puissance2", [], [TR(c ? v / 2 : v / 3, (c ? "Le carré" : "Le cube") + " n'est pas le " + (c ? "double" : "triple") + ".")].filter((t) => Number.isInteger(t.v) && t.v !== n)); };
const exprLettre = () => { const a = ri(2, 6), b = ri(1, 9), c = ri(1, 9), x = ri(2, 6), t = pk([0, 1]), e = t ? a + "x^2 + " + b + "x" : a + "x^2 - " + c, v = t ? a * x * x + b * x : a * x * x - c; if (v <= 0) return null;
return V("Calcule " + M(e) + " pour " + M("x = " + x) + ".", v, M(t ? a + " \\times " + x + "^2 + " + b + " \\times " + x + " = " + a + " \\times " + x * x + " + " + b * x + " = " + v : a + " \\times " + x + "^2 - " + c + " = " + a * x * x + " - " + c + " = " + v) + ".", "expr-lettre", [GR(M(x + "^2") + " = ?", x * x, M(x * x) + ".")], [TR(t ? (a * x) ** 2 + b * x : (a * x) ** 2 - c, "Le carré porte sur x seulement, pas sur " + a + "x.")]); };
const carreCube = () => { const n = ri(2, 6);
return V("Le carré d'un nombre entier vaut " + M(n * n) + ". Que vaut son cube ?", n ** 3, "Le nombre est " + n + " (" + M(n + "^2 = " + n * n) + ") ; son cube : " + M(n + "^3 = " + n ** 3) + ".", "carre-cube2", [GR("Quel est ce nombre ?", n, M(n) + ".")], [TR(n * n * 3 / 2, "Retrouve d'abord le nombre."), TR(n * n * n * n, "Le cube de " + n + ", pas le carré de " + n * n + ".")].filter((t) => Number.isInteger(t.v))); };
const expr1 = () => { const a = ri(2, 9), b = ri(2, 9), t = pk([0, 1]), e = t ? a + " \\times " + b + "^2" : a + "^2 + " + b, v = t ? a * b * b : a * a + b;
return V("Calcule " + M(e) + ".", v, "Le carré d'abord : " + M(e + " = " + (t ? a + " \\times " + b * b : a * a + " + " + b) + " = " + v) + ".", "expr1", [], [TR(t ? (a * b) ** 2 : (a + b) ** 2, "Le carré porte seulement sur le nombre juste avant l'exposant.")]); };
add("pow9", 1, [gen("pow9", 1, "carre-cube"), carreTable, cube10, ecrirePuiss(1), expr1]);
add("pow9", 2, [old("pow9", 2, ["erreur"]), gen("pow9", 3, "expr-puiss"), ecrirePuiss(2), cube10, carreTable]);
add("pow9", 3, [gen("pow9", 3, "expr-puiss"), exprLettre, carreCube, ecrirePuiss(2), old("pow9", 2, ["erreur"])]);
T5.pow9 = [["Carrés et cubes ; 10³", ["carre-cube", "carre-table", "cube-table", "cube10", "cube-volume", "carre-cube2"]], ["Écrire un nombre comme un carré ou un cube", ["ecrire-puissance*"]], ["Expressions avec des puissances (priorités, lettre)", ["expr-puiss", "erreur", "expr-lettre", "expr1"]]];
C5.pow9 = ["Carré ou cube, carrés de 0 à 12, 10³, écrire une puissance", "Erreur 2 × 3², expression avec puissances, carré de quel nombre, volume du cube", "Expressions, valeur de ax² + bx, carré puis cube, carré ou cube de quel nombre"];


const natureCalc = (lv) => () => { const a = ri(2, 9), b = ri(2, 9), c = ri(2, 9), L = lv === 1 ? [[a + " \\times (" + b + " + " + c + ")", "produit"], ["(" + a + " + " + b + ") + " + c, "somme"], [a + " + " + b + " \\times " + c, "somme"], [a * b + " - " + b + " \\times " + c, "différence"], ["(" + a + " + " + b + ") \\times " + c, "produit"]] : [["(" + a + " + " + b + ") \\times (" + c + " - 1)", "produit"], [a + " \\times " + b + " + " + c + " \\times " + a, "somme"], [a + " \\times (" + b + " + " + c + ") - " + c, "différence"], ["(" + (a + b + c) + " - " + b + ") \\times " + c, "produit"]], e = pk(L);
return choose("Le calcul " + M(e[0]) + " est :", [["une somme", e[1] === "somme"], ["une différence", e[1] === "différence"], ["un produit", e[1] === "produit"]], "C'est la DERNIÈRE opération effectuée (priorités) qui donne le nom du calcul : ici " + (e[1] === "produit" ? "un produit" : "une " + e[1]) + ".", lv === 1 ? "nature" : "nature2"); };
const probExpr = () => { const a = ri(30, 80), p = pk([8, 9, 7.5, 6.5]), b = ri(20, 60), q = pk([5, 6, 4.5]), v = r6(a * p + b * q);
return V("Un cinéma vend " + a + " places à " + M(N(p)) + " € et " + b + " places à " + M(N(q)) + " €. Écris la recette en une seule expression, puis calcule-la (en €).", v, M(a + " \\times " + N(p) + " + " + b + " \\times " + N(q) + " = " + N(r6(a * p)) + " + " + N(r6(b * q)) + " = " + N(v)) + " €.", "probleme-expr", [GR("Recette des places à " + N(p).replace("{,}", ",") + " € ?", r6(a * p), M(N(r6(a * p))) + " €.")], [TR(r6((a + b) * (p + q)), "Chaque groupe de places a son prix : on multiplie, puis on ajoute.")]); };
add("tradexpr", 1, [old("tradexpr", 1, ["double-somme", "triple-diff"]), old("tradexpr", 1, ["quotient-somme", "somme-produit"]), natureCalc(1), old("tradexpr", 2, ["litteral"])]);
add("tradexpr", 2, [old("tradexpr", 2, ["diff-prod-quot", "prod-somme-diff"]), old("tradexpr", 2, ["moitie-produit"]), old("tradexpr", 2, ["litteral"]), natureCalc(2), probExpr]);
add("tradexpr", 3, [old("tradexpr", 3, ["carre-somme*", "somme-carres"]), old("tradexpr", 3, ["carre-diff", "diff-carre", "moitie-carre"]), probExpr, natureCalc(2)]);
T5.tradexpr = [["Calculer à partir d'une phrase", ["double-somme", "triple-diff", "quotient-somme", "somme-produit", "diff-prod-quot", "prod-somme-diff", "moitie-produit", "carre-somme*", "somme-carres"]], ["Traduire une phrase en expression littérale", ["litteral", "carre-diff", "diff-carre", "moitie-carre"]], ["Nommer un calcul : somme, différence, produit", ["nature*"]], ["Traduire un problème en une seule expression", ["probleme-expr"]]];
C5.tradexpr = ["Double d'une somme, quotient d'une somme, nommer un calcul, expression littérale", "Différence d'un produit et d'un quotient, moitié d'un produit, expression littérale, nommer, problème", "Carré d'une somme, expressions avec carrés, problème en une expression, nommer"];


const natureLit = (lv) => () => { const a = ri(2, 9), b = ri(2, 9), L = lv === 1 ? [[a + "x + " + b, "somme"], [a + "(x + " + b + ")", "produit"], [a + "x \\times " + b, "produit"], ["x^2 + " + b, "somme"]] : [[a + "(x + " + b + ") - " + a, "somme"], ["(x + " + a + ")(x + " + b + ")", "produit"], [a + "x^2 + " + b + "x", "somme"], ["(" + a + "x + " + b + ") \\times " + a, "produit"], ["x(x + " + b + ") + " + a + "x", "somme"]], e = pk(L);
return choose("L'expression " + M(e[0]) + " est :", [["une somme", e[1] === "somme"], ["un produit", e[1] === "produit"]], "On regarde la dernière opération à effectuer : " + (e[1] === "produit" ? "une multiplication, c'est un produit." : "une addition (ou soustraction), c'est une somme."), lv === 1 ? "nature-expr" : "nature-expr2"); };
const termeVal = () => { const a = ri(2, 9), k = ri(2, 6), b = ri(1, 9), x = ri(2, 7), first = R.rand() < 0.5, v = first ? a * x : k * (x + b);
return V("La somme " + M("A = " + a + "x + " + k + "(x + " + b + ")") + " a deux termes. Calcule son " + (first ? "premier" : "second") + " terme pour " + M("x = " + x) + ".", v, "Premier terme : " + M(a + "x") + " ; second terme : " + M(k + "(x + " + b + ")") + ". Pour " + M("x = " + x) + " : " + M(first ? a + " \\times " + x + " = " + v : k + " \\times (" + x + " + " + b + ") = " + v) + ".", "terme-valeur", [], [TR(a * x + k * (x + b), "On demande UN terme, pas toute la somme."), TR(first ? k * (x + b) : a * x, "Le premier terme est " + a + "x, le second " + k + "(x + " + b + ").")]); };
add("structexpr", 1, [old("structexpr", 1, ["compter"]), termeVal, natureLit(1), old("structexpr", 3, ["phrase"])]);
add("structexpr", 2, [old("structexpr", 2, ["terme"]), old("structexpr", 2, ["facteur"]), natureLit(2), old("structexpr", 3, ["phrase"])]);
add("structexpr", 3, [old("structexpr", 3, ["commun2", "commun-carre"]), old("structexpr", 3, ["phrase"]), natureLit(2), old("structexpr", 2, ["terme", "facteur"])]);
T5.structexpr = [["Somme ou produit : la dernière opération", ["nature-expr*"]], ["Termes, facteurs, coefficients", ["compter", "terme-valeur", "terme", "facteur"]], ["Écrire une expression à partir d'une phrase", ["phrase"]], ["Repérer un facteur commun", ["commun*"]]];
C5.structexpr = ["Compter les termes, coefficient, somme ou produit, phrase", "Second terme, premier facteur, somme ou produit, phrase", "Facteur commun, phrase, somme ou produit, terme ou facteur"];


const QE = (q, expr, sol, ctx, form, guide) => ({ q, spec: Object.assign({ kind: "expr", expr }, form ? { form } : {}), sol, ctx, guide: guide || [], traps: [], canon: expr.replace(/\./g, ",").replace(/\*/g, "") });
const lin = (a, b, v = "x") => (a === 1 ? "" : String(r6(a))) + v + (b ? (b > 0 ? "+" : "-") + String(r6(Math.abs(b))) : "");
const linT = (a, b, v = "x") => (a === 1 ? "" : N(a)) + v + (b ? (b > 0 ? " + " : " - ") + N(Math.abs(b)) : "");


const formPerim = () => { const f = pk([["d'un carré de côté " + M("c"), "4c", "4c", "c"], ["d'un rectangle de longueur " + M("L") + " et de largeur " + M("\\ell") + " (écris l à la place de ℓ)", "2L+2l", "2L + 2\\ell", "L"], ["d'un triangle équilatéral de côté " + M("a"), "3a", "3a", "a"], ["d'un hexagone régulier de côté " + M("c"), "6c", "6c", "c"]]);
return QE("Écris le périmètre " + f[0] + ".", f[1], "Périmètre : " + M(f[2]) + ".", "formule-perim"); };
const situation1 = () => { const k = ri(3, 9), t = pk([["Un cahier coûte " + M("a") + " €. Écris le prix de " + k + " cahiers.", k + "a", k + "a"], ["Léo a " + M("n") + " billes ; il en gagne " + k + ". Écris son nombre de billes.", "n+" + k, "n + " + k], ["Un car transporte " + M("p") + " passagers ; " + k + " descendent. Écris le nombre de passagers restants.", "p-" + k, "p - " + k], ["Une boîte contient " + M("b") + " biscuits. Écris le nombre de biscuits dans " + k + " boîtes.", k + "b", k + "b"]]);
return QE(t[0], t[1], M(t[2]) + ".", "situation1"); };
add("litelab", 1, [old("litelab", 1, ["phrase", "phrase-somme"]), old("litelab", 1, ["carre"]), formPerim, situation1]);
add("litelab", 2, [old("litelab", 2, ["aire"]), old("litelab", 2, ["perim"]), old("litelab", 2, ["entiers"]), old("litelab", 1, ["phrase-somme"]), situation1]);
const phrase3 = () => { const k = ri(2, 5), b = ri(2, 9), t = pk([0, 1]);
return t ? QE("Écris puis réduis : « le " + ["", "", "double", "triple", "quadruple", "quintuple"][k] + " de la somme de " + M("x") + " et de " + b + ", augmenté de " + M("x") + " ».", lin(k + 1, k * b), M(k + "(x + " + b + ") + x = " + k + "x + " + k * b + " + x = " + (k + 1) + "x + " + k * b) + ".", "phrase3", "reduced")
: QE("Écris puis réduis : « la somme de " + M("x") + ", de son " + ["", "", "double", "triple", "quadruple", "quintuple"][k] + " et de " + b + " ».", lin(k + 1, b), M("x + " + k + "x + " + b + " = " + (k + 1) + "x + " + b) + ".", "phrase3", "reduced"); };
add("litelab", 3, [phrase3, old("litelab", 3, ["magie"]), old("litelab", 3, ["age", "taxi", "prix"]), old("litelab", 3, ["decoupe"]), old("litelab", 2, ["aire", "perim"])]);
T5.litelab = [["Traduire une phrase en expression littérale", ["phrase*", "carre"]], ["Formules de périmètre et d'aire", ["formule-perim", "aire", "perim", "decoupe"]], ["Modéliser une situation (prix, âges, tour de magie)", ["situation1", "entiers", "magie", "age", "taxi", "prix"]]];
C5.litelab = ["Phrase, carré d'une somme, périmètre d'une figure, situation simple", "Aire et périmètre d'un rectangle, entiers consécutifs, phrase, situation", "Tour de magie, âges, taxi, prix, aire d'une découpe"];


const subst1 = (lv) => () => { const a = ri(2, 9), b = ri(1, 12), x = lv === 1 ? ri(2, 9) : ri(11, 49) / 10, t = pk([0, 1, 2]), e = t === 0 ? a + "x + " + b : t === 1 ? a + "(x + " + b + ")" : b * 10 + " - " + a + "x", v = r6(t === 0 ? a * x + b : t === 1 ? a * (x + b) : b * 10 - a * x); if (v < 0) return null;
return V("Calcule " + M(e) + " pour " + M("x = " + N(x)) + ".", v, "On remplace " + M("x") + " par " + M(N(x)) + " : " + M(t === 0 ? a + " \\times " + N(x) + " + " + b : t === 1 ? a + " \\times (" + N(x) + " + " + b + ")" : b * 10 + " - " + a + " \\times " + N(x)) + " " + M("= " + N(v)) + ".", lv === 1 ? "subst1" : "subst-dec", [], (t === 1 ? [TR(r6(a * x + b), "Le " + a + " multiplie toute la parenthèse.")] : t === 2 ? [TR(r6((b * 10 - a) * x), "La multiplication est prioritaire sur la soustraction.")] : []).filter((q) => q.v !== v && q.v >= 0)); };
const subst2 = (lv) => () => { const a = lv === 1 ? ri(2, 9) : ri(11, 59) / 10, b = lv === 1 ? ri(2, 9) : ri(2, 9), t = pk(lv === 3 ? [2, 3] : [0, 1]), e = ["2a + 3b", "a \\times b - a", "a^2 + 2b", "3a^2 - b"][t], v = r6([2 * a + 3 * b, a * b - a, a * a + 2 * b, 3 * a * a - b][t]); if (v < 0) return null;
return V("Calcule " + M(e) + " pour " + M("a = " + N(a)) + " et " + M("b = " + N(b)) + ".", v, "On remplace : " + M(["2 \\times " + N(a) + " + 3 \\times " + N(b), N(a) + " \\times " + N(b) + " - " + N(a), N(a) + "^2 + 2 \\times " + N(b), "3 \\times " + N(a) + "^2 - " + N(b)][t] + " = " + N(v)) + ".", "subst2", [], [TR(t === 2 ? r6(2 * a + 2 * b) : t === 3 ? r6(9 * a * a - b) : r6(a + b), t >= 2 ? "Le carré porte sur a seulement." : "Remplace chaque lettre par sa valeur.")].filter((q) => q.v !== v && q.v >= 0)); };
const formulePrix = () => { const f = pk([["Le prix d'une location de voiture est " + M("P = 25 + 0{,}3k") + " (en €), où " + M("k") + " est le nombre de kilomètres. Calcule " + M("P") + " pour ", (k) => 25 + 0.3 * k, [80, 120, 150, 210], "€", "k"], ["La température en degrés Fahrenheit est " + M("F = 1{,}8C + 32") + ", où " + M("C") + " est la température en degrés Celsius. Calcule " + M("F") + " pour ", (c) => 1.8 * c + 32, [10, 15, 20, 25, 35], "°F", "C"], ["Le nombre de chaises autour de " + M("n") + " tables carrées mises bout à bout est " + M("2n + 2") + ". Calcule-le pour ", (n) => 2 * n + 2, [8, 12, 15, 25], "chaises", "n"]]), x = pk(f[2]), v = r6(f[1](x));
return V(f[0] + M(f[4] + " = " + x) + ".", v, "On remplace : " + M("= " + N(v)) + " " + f[3] + ".", "formule-prix", [], []); };
const substCarre = () => { const a = ri(2, 5), b = ri(1, 9), c = ri(1, 9), x = ri(2, 6), v = a * x * x - b * x + c; if (v < 0) return null;
return V("Calcule " + M(a + "x^2 - " + b + "x + " + c) + " pour " + M("x = " + x) + ".", v, M(a + " \\times " + x + "^2 - " + b + " \\times " + x + " + " + c + " = " + a * x * x + " - " + b * x + " + " + c + " = " + v) + ".", "subst-carre", [GR(M(x + "^2") + " = ?", x * x, M(x * x) + ".")], [TR((a * x) ** 2 - b * x + c, "Le carré porte sur x seulement.")]); };
add("valnum", 1, [old("valnum", 1, ["perim", "aire"]), subst1(1), subst2(1), formulePrix]);
add("valnum", 2, [old("valnum", 2, ["trapeze"]), old("valnum", 2, ["dec"]), subst1(2), subst2(2), formulePrix]);
add("valnum", 3, [substCarre, subst2(3), formulePrix, old("valnum", 2, ["dec"]), old("valnum", 2, ["trapeze"])]);
T5.valnum = [["Remplacer une lettre par un nombre", ["subst1", "subst-dec", "dec", "subst-carre"]], ["Utiliser une formule (périmètre, aire, prix, température)", ["perim", "aire", "trapeze", "formule-prix"]], ["Expressions à deux lettres", ["subst2"]]];
C5.valnum = ["Formule du périmètre ou de l'aire, 3x + 5 pour x entier, deux lettres, formule de prix", "Aire d'un trapèze, carré pour x décimal, x décimal, deux lettres décimales, formule", "ax² − bx + c, carrés à deux lettres, formule, x décimal, trapèze"];


const testEg = (lv) => () => { const x = lv === 1 ? ri(2, 9) : lv === 2 ? ri(11, 49) / 10 : ri(2, 6), a = ri(2, 7), b = ri(1, 12), c = ri(2, 9), vrai = R.rand() < 0.5; if (c === a) return null;
let L, Rr, d; if (lv < 3) { d = r6(a * x + b - c * x); if (!vrai) d = r6(d + pk([1, 2, -1])); L = a + "x + " + N(b); Rr = c + "x" + (d >= 0 ? " + " + N(d) : " - " + N(-d)); }
else { d = r6(x * x + b - a * x); if (!vrai) d = r6(d + pk([1, 3])); L = "x^2 + " + b; Rr = a + "x" + (d >= 0 ? " + " + N(d) : " - " + N(-d)); }
const gv = lv < 3 ? r6(a * x + b) : x * x + b, dv = lv < 3 ? r6(c * x + d) : r6(a * x + d), ok = Math.abs(gv - dv) < 1e-9;
return choose("L'égalité " + M(L + " = " + Rr) + " est-elle vraie pour " + M("x = " + N(x)) + " ?", [["Oui", ok, "Calcule chaque membre."], ["Non", !ok, "Les deux membres valent " + N(gv).replace("{,}", ",") + "."]], "Membre de gauche : " + M(N(gv)) + " ; membre de droite : " + M(N(dv)) + " : " + (ok ? "l'égalité est vraie." : "elle est fausse pour cette valeur."), lv === 1 ? "test-egalite" : lv === 2 ? "test-egalite-dec" : "test-egalite-carre"); };
const contreEx = () => { const t = pk([["Le double d'un nombre est toujours plus grand que ce nombre.", [0, 1, 3], 0, "Pour 0 : 2 × 0 = 0, qui n'est pas plus grand que 0."], ["Le carré d'un nombre est toujours plus grand que ce nombre.", [0.5, 2, 3], 0.5, "Pour 0,5 : 0,5 × 0,5 = 0,25, plus petit que 0,5."], ["Un nombre multiplié par lui-même donne toujours un nombre pair.", [2, 3, 4], 3, "Pour 3 : 3 × 3 = 9, qui est impair."], ["La somme de deux nombres impairs est toujours impaire.", [1, 3, 5], null, ""]]);
if (t[2] === null) return null;
return V("Paul affirme : « " + t[0] + " » Lequel de ces nombres est un contre-exemple : " + t[1].map((x) => M(N(x))).join(" ; ") + " ?", t[2], t[3] + " Un seul contre-exemple suffit à prouver que l'affirmation est fausse.", "contre-exemple", [], t[1].filter((x) => x !== t[2]).map((x) => TR(x, "Pour " + String(x).replace(".", ",") + ", l'affirmation est vraie : ce n'est pas un contre-exemple."))); };
add("eqverif", 1, [gen("eqverif", 1, "parmi"), testEg(1), testEg(2), contreEx]);
add("eqverif", 2, [testEg(2), old("eqverif", 3, ["v27-ver-seul"]), gen("eqverif", 1, "parmi"), contreEx, gen("eqverif", 3, "combien-sol")]);
add("eqverif", 3, [gen("eqverif", 3, "combien-sol"), old("eqverif", 3, ["v27-ver-seul"]), testEg(3), contreEx]);
T5.eqverif = [["Tester une égalité pour une valeur", ["test-egalite*"]], ["Trouver une solution parmi plusieurs nombres", ["parmi", "v27-ver-seul", "combien-sol"]], ["Égalité toujours vraie ? contre-exemple", ["contre-exemple"]]];
C5.eqverif = ["Solution parmi trois nombres, tester une égalité, contre-exemple", "Tester avec un décimal, une seule solution, contre-exemple, combien de solutions", "Combien de solutions, une seule solution, égalité avec x², contre-exemple"];


const distNum = (lv) => () => { const k = lv === 1 ? ri(3, 9) : ri(12, 48), t = pk(lv === 1 ? [101, 102, 103, 99, 98] : [101, 99, 1001, 999]), v = k * t, d = t - (t > 500 ? 1000 : 100);
return V("Calcule astucieusement " + M(k + " \\times " + N(t)) + ".", v, M(k + " \\times " + N(t) + " = " + k + " \\times (" + (t > 500 ? "1\\,000" : "100") + (d > 0 ? " + " + d : " - " + -d) + ") = " + N(k * (t - d)) + (d > 0 ? " + " : " - ") + Math.abs(k * d) + " = " + N(v)) + ".", lv === 1 ? "dist-num" : "dist-num2", [GR(M(k + " \\times " + (t > 500 ? "1\\,000" : "100")) + " = ?", k * (t - d), M(N(k * (t - d))) + ".")], [TR(k * (t - d) + d, "Le " + k + " multiplie AUSSI " + Math.abs(d) + ".")]); };
const factNum = () => { const k = ri(6, 29), a = ri(2, 8), b = 10 - a, m = pk([1, 10]), v = k * 10 * m;
return V("Calcule astucieusement " + M(k + " \\times " + a * m + " + " + k + " \\times " + b * m) + ".", v, M(k + " \\times " + a * m + " + " + k + " \\times " + b * m + " = " + k + " \\times (" + a * m + " + " + b * m + ") = " + k + " \\times " + 10 * m + " = " + N(v)) + ".", "factor-num", [], [TR(k * a * m + b * m, "Chaque produit contient " + k + ".")]); };
const devK = (lv) => () => { const k = lv === 1 ? ri(2, 9) : pk([2.5, 1.5, 0.5, 3, 4, 6]), a = lv === 1 ? ri(2, 9) : ri(2, 8), b = lv === 1 ? ri(1, 9) : pk([ri(1, 9), ri(11, 39) / 10]), sg = pk([1, -1]), e = lin(r6(k * a), r6(sg * k * b));
return QE("Développe : " + M(N(k) + "(" + linT(a, sg * b) + ")") + ".", e, M(N(k) + "(" + linT(a, sg * b) + ") = " + N(k) + " \\times " + a + "x " + (sg > 0 ? "+" : "-") + " " + N(k) + " \\times " + N(b) + " = " + linT(r6(k * a), r6(sg * k * b))) + ".", lv === 1 ? "simple5" : "dist-dec", "expanded"); };
const devRed = (lv) => () => { const k = ri(2, 6), a = ri(1, 6), b = ri(1, 9), c = ri(1, 9), d = lv === 3 ? ri(1, 9) : 0, m = lv === 3 ? ri(2, 5) : 0, e = lin(k * a + c + m, k * b + m * d);
const T = N(k) + "(" + linT(a, b) + ") + " + c + "x" + (lv === 3 ? " + " + m + "(x + " + d + ")" : "");
return QE("Développe et réduis : " + M(T) + ".", e, M(T + " = " + k * a + "x + " + k * b + " + " + c + "x" + (lv === 3 ? " + " + m + "x + " + m * d : "") + " = " + linT(k * a + c + m, k * b + m * d)) + ".", lv === 3 ? "deux-dev" : "dev-reduire", "reduced"); };
const aireDist = () => { const k = ri(3, 9), b = ri(2, 12);
return QE("Un rectangle a pour largeur " + M(k + "\\ \\text{cm}") + " et pour longueur " + M("(x + " + b + ")\\ \\text{cm}") + ". Écris son aire sous forme développée.", lin(k, k * b), M(k + "(x + " + b + ") = " + k + "x + " + k * b) + " (cm²) : c'est l'aire de deux rectangles accolés, " + M(k + " \\times x") + " et " + M(k + " \\times " + b) + ".", "aire-dist", "expanded"); };
add("distrib", 1, [devK(1), old("distrib", 1, ["v27-dist-aire"]), distNum(1), factNum, devRed(1)]);
add("distrib", 2, [devK(2), devRed(1), distNum(2), aireDist, old("distrib", 1, ["v27-dist-aire"])]);
add("distrib", 3, [devRed(3), aireDist, distNum(2), devK(2), factNum]);
T5.distrib = [["Développer k(a + b), k(a − b)", ["simple5", "dist-dec", "v27-dist-aire", "aire-dist"]], ["Calcul mental par distributivité", ["dist-num*", "factor-num"]], ["Développer et réduire", ["dev-reduire", "deux-dev"]]];
C5.distrib = ["k(ax + b), aire d'un rectangle, 7 × 102, 13 × 7 + 13 × 3, développer et réduire", "k décimal, développer et réduire, 23 × 99, aire développée", "Deux développements, aire, 37 × 101, k décimal, factoriser un calcul"];


const red = (lv) => () => { const dec = lv > 1, P = () => (dec ? pk([ri(2, 9), ri(11, 59) / 10]) : ri(1, 9)), a = P(), b = P(), c = P(), d = P(), s1 = lv === 3 ? pk([1, -1]) : 1, s2 = lv >= 2 ? pk([1, -1]) : 1, A = r6(a + s1 * c), B = r6(b + s2 * d); if (A <= 0 || A === 1 && lv === 1) return null;
const T = linT(a, b) + (s1 > 0 ? " + " : " - ") + N(c) + "x" + (s2 > 0 ? " + " : " - ") + N(d);
return QE("Réduis : " + M(T) + ".", lin(A, B), "On regroupe les termes en " + M("x") + " et les nombres : " + M("(" + N(a) + (s1 > 0 ? " + " : " - ") + N(c) + ")x + (" + N(b) + (s2 > 0 ? " + " : " - ") + N(d) + ") = " + linT(A, B)) + ".", lv === 1 ? "red1" : lv === 2 ? "red-dec" : "red-moins", "reduced"); };
const redPerim = () => { const a = ri(1, 4), b = ri(1, 9), c = ri(1, 4), d = pk([0.5, 1.5, 2.5, 3]), e = ri(1, 3);
return QE("Un triangle a des côtés de longueurs " + M(linT(a, b)) + ", " + M(c + "x") + " et " + M(linT(e, d)) + " (en cm). Écris son périmètre sous forme réduite.", lin(a + c + e, r6(b + d)), M(linT(a, b) + " + " + c + "x + " + linT(e, d) + " = " + linT(a + c + e, r6(b + d))) + ".", "red-perim", "reduced"); };
const redErr = () => { const a = ri(2, 9), b = ri(2, 9), c = ri(2, 9);
return QE("Lina écrit : « " + M(a + "x + " + b + " = " + (a + b) + "x") + " ». Elle se trompe. Réduis correctement " + M(a + "x + " + b + " + " + c + "x") + ".", lin(a + c, b), "On n'additionne pas des " + M("x") + " et des nombres : " + M(a + "x + " + b + " + " + c + "x = " + (a + c) + "x + " + b) + ".", "red-erreur", "reduced"); };
const redVal = () => { const a = ri(2, 6), b = ri(1, 9), c = ri(1, 5), d = ri(1, 9), x = ri(2, 9), v = (a + c) * x + b + d;
return V("Réduis " + M(a + "x + " + b + " + " + c + "x + " + d) + ", puis calcule sa valeur pour " + M("x = " + x) + ".", v, "Forme réduite : " + M((a + c) + "x + " + (b + d)) + " ; pour " + M("x = " + x) + " : " + M((a + c) + " \\times " + x + " + " + (b + d) + " = " + v) + ".", "red-valeur", [GR("Coefficient de x après réduction ?", a + c, M(a + c) + ".")], [TR(a * c * x + b + d, "On ADDITIONNE les coefficients de x.")]); };
add("reduire", 1, [red(1), red(1), old("reduire", 1, ["lin"]), redErr, redVal]);
add("reduire", 2, [red(2), redPerim, redErr, redVal]);
add("reduire", 3, [red(3), redPerim, red(2), redVal, redErr]);
T5.reduire = [["Réduire ax + b (regrouper)", ["red1", "red-dec", "red-moins", "lin"]], ["Réduire pour un périmètre, puis calculer", ["red-perim", "red-valeur"]], ["Termes qui ne se regroupent pas (x et nombres)", ["red-erreur"]]];
C5.reduire = ["Regrouper les x et les nombres, erreur classique, réduire puis calculer", "Coefficients décimaux, périmètre d'un triangle, erreur, réduire puis calculer", "Avec des soustractions, périmètre, coefficients décimaux, réduire puis calculer"];


const prodTables = (lv) => () => { const a = lv === 1 ? ri(3, 9) : pk([7, 11, 13, 17]), b = lv === 1 ? ri(3, 9) : ri(3, 13), n = a * b; if (a === b) return null;
return V("Complète : " + M(N(n) + " = " + a + " \\times \\ldots") + ".", b, M(a + " \\times " + b + " = " + n) + ".", lv === 1 ? "produit-tables" : "produit-tables2", [], [TR(n - a, "C'est un PRODUIT : on cherche le facteur qui manque.")]); };
const factK = (lv) => () => { const k = lv === 1 ? ri(2, 9) : ri(2, 12), a = ri(1, 9), b = ri(1, 9), sg = pk([1, -1]); if (gcd(a, b) !== 1 || a === 1 && lv > 1) return null;
return QE("Factorise : " + M(linT(k * a, sg * k * b)) + ".", k + "(" + lin(a, sg * b) + ")", M(linT(k * a, sg * k * b) + " = " + k + " \\times " + a + "x " + (sg > 0 ? "+" : "-") + " " + k + " \\times " + b + " = " + k + "(" + linT(a, sg * b) + ")") + ".", lv === 1 ? "factor-k" : "factor-k2", "product", [GR("Plus grand facteur commun de " + k * a + " et " + k * b + " ?", k, M(k) + ".")]); };
const facteurCommun = () => { const k = ri(2, 9), xs = [ri(1, 9), ri(1, 9), ri(1, 9)]; if (gcd(gcd(xs[0], xs[1]), xs[2]) !== 1) return null;
return V("Quel est le plus grand nombre entier qui divise tous les coefficients de " + M(k * xs[0] + "x + " + k * xs[1] + "y + " + k * xs[2]) + " ?", k, M(k * xs[0] + "x + " + k * xs[1] + "y + " + k * xs[2] + " = " + k + "(" + xs[0] + "x + " + xs[1] + "y + " + xs[2] + ")") + ".", "facteur-commun", [], [TR(k * gcd(xs[0], xs[1]) === k ? 1 : k * gcd(xs[0], xs[1]), "Il doit diviser AUSSI " + k * xs[2] + ".")].filter((t) => t.v !== k)); };
const factCalc = (lv) => () => { const k = lv === 1 ? ri(11, 49) : pk([2.5, 1.5, 3.7, 0.8, 12.5]), a = ri(2, 8), b = (lv === 3 ? 100 : 10) - a, v = r6(k * (a + b));
return V("Calcule astucieusement " + M(N(k) + " \\times " + a + " + " + N(k) + " \\times " + b) + ".", v, M(N(k) + " \\times (" + a + " + " + b + ") = " + N(k) + " \\times " + (a + b) + " = " + N(v)) + ".", lv === 1 ? "factor-calc" : "factor-calc2", [], [TR(r6(k * a + b), "Les deux produits contiennent " + N(k).replace("{,}", ",") + ".")]); };
add("factor", 1, [prodTables(1), factK(1), factCalc(1), facteurCommun, old("factor", 1, ["nombre"])]);
add("factor", 2, [prodTables(2), factK(2), factCalc(2), old("factor", 1, ["nombre"])]);
add("factor", 3, [factK(2), facteurCommun, factCalc(3), prodTables(2), old("factor", 1, ["nombre"])]);
T5.factor = [["Écrire un entier comme produit (tables)", ["produit-tables*"]], ["Factoriser ka + kb (facteur numérique)", ["nombre", "factor-k*", "facteur-commun"]], ["Calcul astucieux par factorisation", ["factor-calc*"]]];
C5.factor = ["Produit de deux facteurs, factoriser 3x + 6, 17 × 6 + 17 × 4, facteur commun", "56 = 7 × …, factoriser, facteur décimal, mise en facteur", "Factoriser, facteur commun à trois termes, k × 37 + k × 63, produit"];


const eqAdd = (lv) => () => { const b = lv === 1 ? ri(2, 30) : ri(11, 99) / 10, x = lv === 1 ? ri(2, 40) : ri(11, 99) / 10, t = pk([0, 1]), c = r6(t ? x + b : x - b); if (c <= 0) return null;
return V("Résous : " + M(t ? "x + " + N(b) + " = " + N(c) : "x - " + N(b) + " = " + N(c)) + ".", x, "Pour compléter " + (t ? "une addition, on soustrait : " + M("x = " + N(c) + " - " + N(b)) : "une soustraction, on ajoute : " + M("x = " + N(c) + " + " + N(b))) + " " + M("= " + N(x)) + ".", lv === 1 ? "eq-add" : "eq-add-dec", [], [TR(t ? r6(c + b) : r6(c - b), "Vérifie en remplaçant x dans l'équation.")].filter((q) => q.v > 0 && q.v !== x)); };
const eqMul = (lv) => () => { const a = ri(2, 9), x = lv === 1 ? ri(2, 15) : lv === 2 ? ri(11, 99) / 10 : ri(3, 40) / 4, c = r6(a * x); if (String(c).split(".")[1] && String(c).split(".")[1].length > 2) return null;
return V("Résous : " + M(a + "x = " + N(c)) + ".", x, M(a + "x") + " veut dire " + M(a + " \\times x") + " : " + M("x = " + N(c) + " \\div " + a + " = " + N(x)) + ".", lv === 1 ? "eq-mul" : "eq-mul-dec", [], [TR(r6(c - a), a + "x signifie " + a + " × x : on divise."), TR(r6(c * a), "On divise par " + a + ".")]); };
const eqQuot = () => { const a = pk([3, 6, 7, 9, 11, 12]), c = ri(1, 20); if (gcd(a, c) !== 1 || c % a === 0) return null;
return VF("Résous " + M(a + "x = " + c) + " (donne la solution sous forme de fraction).", c / a, "La solution est le quotient de " + c + " par " + a + " : " + M("x = " + Fr(c, a)) + " (car " + M(a + " \\times " + Fr(c, a) + " = " + c) + ").", "eq-quot", [], [TR(a / c, "C'est " + c + " ÷ " + a + ", pas l'inverse.")]); };
const eqFr = () => { const [b, d] = pk([[3, 4], [2, 3], [4, 6], [5, 2], [6, 4]]), n1 = ri(1, b - 1), n2 = ri(1, 2 * d), l = (b * d) / gcd(b, d), x = (n2 * l) / d - (n1 * l) / b; if (x <= 0 || gcd(n1, b) !== 1) return null;
return VF("Résous : " + M("x + " + Fr(n1, b) + " = " + Fr(n2, d)) + " (fraction simplifiée).", x / l, M("x = " + Fr(n2, d) + " - " + Fr(n1, b) + " = " + Fr((n2 * l) / d, l) + " - " + Fr((n1 * l) / b, l) + " = " + FrS(x, l)) + ".", "eq-fraction", [], []); };
const eqPb = (lv) => () => { const t = pk(lv === 1 ? [0, 1] : [2, 3, 4]); let q, v, eq;
if (t === 0) { const n = ri(3, 8), p = ri(12, 45) / 10; v = p; q = n + " cahiers identiques coûtent " + M(N(r6(n * p))) + " €. On note " + M("x") + " le prix d'un cahier : " + M(n + "x = " + N(r6(n * p))) + ". Quel est le prix d'un cahier (en €) ?"; eq = M("x = " + N(r6(n * p)) + " \\div " + n + " = " + N(p)) + " €."; }
else if (t === 1) { const a = ri(5, 30), b = ri(10, 50); v = a; q = "Léa avait " + M("x") + " €. Elle reçoit " + b + " € et a maintenant " + (a + b) + " €. Écris l'équation " + M("x + " + b + " = " + (a + b)) + " et donne " + M("x") + "."; eq = M("x = " + (a + b) + " - " + b + " = " + a) + " €."; }
else if (t === 2) { const c = ri(21, 99) / 10 * 4; v = r6(c / 4); q = "Un carré a un périmètre de " + M(N(r6(c)) + "\\ \\text{cm}") + ". Combien mesure son côté (en cm) ? (équation " + M("4c = " + N(r6(c))) + ")"; eq = M("c = " + N(r6(c)) + " \\div 4 = " + N(v)) + " cm."; }
else if (t === 3) { const n = pk([4, 5, 8]), x = ri(21, 95) / 10 * (n === 8 ? 1 : 1), T = r6(n * x); if (String(T).split(".")[1] && String(T).split(".")[1].length > 2) return null; v = x; q = "Je pense à un nombre. Je le multiplie par " + n + " et j'obtiens " + M(N(T)) + ". Quel est ce nombre ?"; eq = M(n + "x = " + N(T)) + ", donc " + M("x = " + N(T) + " \\div " + n + " = " + N(x)) + "."; }
else { const p = ri(120, 480) / 10, r = ri(15, 90) / 10, P = r6(p + r); v = p; q = "Après avoir payé " + M(N(r)) + " € de livraison, une commande revient à " + M(N(P)) + " €. Quel est le prix des articles seuls (en €) ? (équation " + M("x + " + N(r) + " = " + N(P)) + ")"; eq = M("x = " + N(P) + " - " + N(r) + " = " + N(p)) + " €."; }
return V(q, v, eq, lv === 1 ? "eq-pb1" : "eq-pb2", [], []); };
add("eq1", 1, [eqAdd(1), eqMul(1), eqPb(1), eqQuot]);
add("eq1", 2, [eqAdd(2), eqMul(2), eqQuot, eqPb(2)]);
add("eq1", 3, [eqMul(3), eqFr, eqQuot, eqPb(2), eqAdd(2)]);
T5.eq1 = [["Équations x + b = c, x − b = c (opération inverse)", ["eq-add*", "eq-fraction"]], ["Équations ax = c (diviser), nombre quotient", ["eq-mul*", "eq-quot"]], ["Modéliser un problème par une équation", ["eq-pb*"]]];
C5.eq1 = ["x + b = c, ax = c, prix d'un cahier, somme reçue", "Décimaux, solution en fraction, périmètre d'un carré, nombre pensé", "ax = c à solution décimale, x + a/b = c/d, nombre quotient, problèmes"];


const pbYaourt = () => { const n = pk([4, 6, 8, 12]), p = ri(25, 95) / 100 * (n === 12 ? 1 : 1), T = r6(n * p); if (String(T).split(".")[1] && String(T).split(".")[1].length > 2) return null;
return V("Un lot de " + n + " yaourts coûte " + M(N(T)) + " €. On note " + M("x") + " le prix d'un yaourt. Écris l'équation, puis donne " + M("x") + " (en €).", p, "Équation : " + M(n + "x = " + N(T)) + " ; " + M("x = " + N(T) + " \\div " + n + " = " + N(p)) + " €.", "pb-ax", [], [TR(r6(T - n), n + "x signifie " + n + " × x : on divise.")]); };
const pbAge = () => { const a = ri(8, 15), b = ri(20, 35);
return V("Le père de Tom a " + b + " ans de plus que lui. Il a " + (a + b) + " ans. On note " + M("x") + " l'âge de Tom : " + M("x + " + b + " = " + (a + b)) + ". Quel âge a Tom ?", a, M("x = " + (a + b) + " - " + b + " = " + a) + " ans.", "pb-xb", [], [TR(a + 2 * b, "On SOUSTRAIT " + b + ".")]); };
const pbTrou = () => { const f = pk([[2, 5], [3, 4], [1, 3], [3, 5]]), x = f[1] * ri(3, 12), part = (x * f[0]) / f[1], rest = x - part;
return V("Dans une boîte de chocolats, " + M(Fr(f[0], f[1])) + " sont au lait et les " + rest + " autres sont noirs. Combien y a-t-il de chocolats en tout ?", x, "Les chocolats noirs représentent " + M(Fr(f[1] - f[0], f[1])) + " de la boîte : " + M(Fr(f[1] - f[0], f[1]) + " \\times x = " + rest) + ", donc " + M("x = " + rest + " \\div " + (f[1] - f[0]) + " \\times " + f[1] + " = " + x) + ".", "pb-fraction", [GR("Fraction de chocolats noirs (tape-la) ?", (f[1] - f[0]) / f[1], M(Fr(f[1] - f[0], f[1])) + ".")], [TR(rest + part, "Les " + rest + " chocolats noirs sont une PARTIE de la boîte.")]); };
add("probeq", 1, [pbYaourt, pbAge, pbTrou, eqPb(1)]);
add("probeq", 2, [old("probeq", 2, ["reduction"]), pbYaourt, pbTrou, pbAge]);
add("probeq", 3, [old("probeq", 2, ["fractions"]), pbTrou, old("probeq", 2, ["reduction"]), eqPb(2), pbAge]);
T5.probeq = [["Choisir l'inconnue, écrire ax = c", ["pb-ax", "reduction", "eq-pb*"]], ["Écrire x + b = c", ["pb-xb"]], ["Problèmes de fractions (une partie connue)", ["fractions", "pb-fraction"]]];
C5.probeq = ["Prix d'un yaourt, âge, note manquante, prix d'un cahier", "Prix avant réduction, lot de yaourts, partie d'une boîte, âge", "Fractions d'une liste, partie d'une boîte, réduction, problèmes, note"];


add("progcalc", 1, [old("progcalc", 1, ["appliquer", "depart"]), old("progcalc", 1, ["carre"]), old("progcalc", 2, ["remonter"]), old("progcalc", 2, ["expression"])]);
add("progcalc", 2, [old("progcalc", 2, ["remonter"]), old("progcalc", 2, ["expression"]), old("progcalc", 2, ["equation"]), old("progcalc", 1, ["carre", "depart"])]);
add("progcalc", 3, [old("progcalc", 3, ["retrouver-etape"]), old("progcalc", 3, ["prouver-constant"]), old("progcalc", 3, ["prouver-egal"]), old("progcalc", 2, ["remonter", "equation"]), old("progcalc", 1, ["appliquer", "depart"])]);
T5.progcalc = [["Appliquer un programme de calcul", ["appliquer", "depart", "carre"]], ["Remonter un programme (nombre de départ)", ["remonter", "equation"]], ["Écrire le résultat en fonction de x ; prouver", ["expression", "prouver-*", "retrouver-etape"]]];
C5.progcalc = ["Appliquer, élever au carré, remonter, écrire en fonction de x", "Remonter, expression, nombre de départ, appliquer", "Retrouver une étape, résultat constant, deux programmes égaux, remonter"];



const centreMil = () => { const d = ri(15, 75) / 10, inv = R.rand() < 0.5;
return inv ? V(M("A'") + " est le symétrique de " + M("A") + " par rapport au point " + M("O") + ", et " + M("AA' = " + N(r6(2 * d))) + " cm. Combien mesure " + M("OA") + " (en cm) ?", d, M("O") + " est le milieu de " + M("[AA']") + " : " + M(N(r6(2 * d)) + " \\div 2 = " + N(d)) + " cm.", "centre-milieu", [], [TR(r6(2 * d), "O est le MILIEU de [AA'].")])
: V(M("A'") + " est le symétrique de " + M("A") + " par rapport au point " + M("O") + ", et " + M("OA = " + N(d)) + " cm. Combien mesure " + M("AA'") + " (en cm) ?", r6(2 * d), M("O") + " est le milieu de " + M("[AA']") + " : " + M("AA' = 2 \\times " + N(d) + " = " + N(r6(2 * d))) + " cm.", "centre-milieu", [], [TR(d, "C'est OA ; A' est aussi loin de O, de l'autre côté.")]); };
const demiTourProp = (lv) => () => { if (lv === 1) { const a = ri(21, 89) / 10; return V("Le segment " + M("[A'B']") + " est le symétrique du segment " + M("[AB]") + " par rapport au point " + M("O") + ", et " + M("AB = " + N(a)) + " cm. Combien mesure " + M("A'B'") + " (en cm) ?", a, "Le demi-tour conserve les longueurs : " + M("A'B' = AB = " + N(a)) + " cm.", "demi-tour-longueur", [], [TR(r6(2 * a), "Le demi-tour ne double pas les longueurs.")]); }
const x = ri(35, 80), y = ri(30, 75), z = 180 - x - y; if (z < 20) return null;
return V("Le triangle " + M("A'B'C'") + " est l'image du triangle " + M("ABC") + " par le demi-tour de centre " + M("O") + ". On sait que " + M("\\widehat{A} = " + x + "°") + " et " + M("\\widehat{B} = " + y + "°") + ". Combien mesure " + M("\\widehat{C'}") + " (en degrés) ?", z, M("\\widehat{C} = 180° - " + x + "° - " + y + "° = " + z + "°") + " ; le demi-tour conserve les angles : " + M("\\widehat{C'} = " + z + "°") + ".", "demi-tour-angle", [GR(M("\\widehat{C}") + " ?", z, M(z + "°") + ".")], [TR(x + y, "Calcule le troisième angle : 180° − " + x + "° − " + y + "°.")]); };
const demiTourGrad = (lv) => () => { const a = lv === 2 ? ri(1, 6) : ri(5, 45) / 10, o = lv === 2 ? a + ri(1, 5) : r6(a + ri(5, 35) / 10), v = r6(2 * o - a);
return V("Sur une droite graduée, " + M("A") + " a pour abscisse " + M(N(a)) + " et " + M("O") + " a pour abscisse " + M(N(o)) + ". Quelle est l'abscisse du symétrique " + M("A'") + " de " + M("A") + " par rapport à " + M("O") + " ?", v, M("O") + " est le milieu de " + M("[AA']") + " : " + M("A") + " est à " + M(N(r6(o - a))) + " de " + M("O") + ", donc " + M("A'") + " a pour abscisse " + M(N(o) + " + " + N(r6(o - a)) + " = " + N(v)) + ".", lv === 2 ? "demi-tour-graduee" : "demi-tour-graduee2", [GR("Distance de " + M("A") + " à " + M("O") + " ?", r6(o - a), M(N(r6(o - a)))) ], [TR(r6(o - a), "C'est la distance AO ; on demande l'abscisse de A'."), TR(r6(o + a), "A' est à la même distance de O que A, de l'autre côté.")]); };
const demiTourPara = () => { const b = ri(25, 79) / 10, c = ri(25, 79) / 10; if (b === c) return null; const v = r6(2 * (b + c));
return V("Dans le triangle " + M("ABC") + ", " + M("AB = " + N(b)) + " cm et " + M("AC = " + N(c)) + " cm. " + M("O") + " est le milieu de " + M("[BC]") + " et " + M("A'") + " est le symétrique de " + M("A") + " par rapport à " + M("O") + ". Quel est le périmètre du quadrilatère " + M("ABA'C") + " (en cm) ?", v, "Le demi-tour de centre " + M("O") + " échange " + M("B") + " et " + M("C") + " : " + M("A'C = AB") + " et " + M("A'B = AC") + ". " + M("ABA'C") + " est un parallélogramme de périmètre " + M("2 \\times (" + N(b) + " + " + N(c) + ") = " + N(v)) + " cm.", "demi-tour-perimetre", [GR(M("A'C") + " (en cm) ?", b, M(N(b)) + " cm.")], [TR(r6(b + c), "Il y a quatre côtés : deux de " + D6(b) + " cm et deux de " + D6(c) + " cm.")]); };
add("symetries", 1, [centreMil, gen("symetries", 1, "image-axe"), demiTourProp(1), old("symetries", 1, ["v27-sym-dist", "v27-sym-inv"])]);
add("symetries", 2, [demiTourGrad(2), gen("symetries", 2, "image-centre"), demiTourProp(2), old("symetries", 1, ["v27-sym-inv"])]);
add("symetries", 3, [old("symetries", 3, ["v27-sym-axe-h"]), demiTourGrad(3), demiTourPara, gen("symetries", 2, "image-centre")]);
T5.symetries = [["Symétrie centrale : O milieu de [AA']", ["centre-milieu", "demi-tour-graduee*"]], ["Le demi-tour conserve longueurs et angles", ["demi-tour-longueur", "demi-tour-angle", "demi-tour-perimetre"]], ["Coordonnées de l'image (axes, centre)", ["image-axe", "image-centre", "v27-sym-*"]]];
C5.symetries = ["O milieu de [AA'], image par un axe, longueur conservée, distance AA'", "Droite graduée, image par un demi-tour, angles conservés, retrouver A", "Axe horizontal, droite graduée (décimaux), parallélogramme ABA'C, demi-tour"];


add("angles", 1, [old("angles", 1, ["oppose", "adjacent"]), old("angles", 1, ["plat-trois"]), old("angles", 1, ["correspondants", "alternes"]), old("angles", 3, ["paralleles-ou-non"])]);
add("angles", 2, [old("angles", 2, ["deux-etapes"]), old("angles", 2, ["para-triangle"]), old("angles", 1, ["correspondants", "alternes"]), old("angles", 1, ["plat-trois", "oppose"])]);
add("angles", 3, [old("angles", 3, ["para-iso"]), old("angles", 3, ["paralleles-ou-non"]), old("angles", 2, ["deux-etapes"]), old("angles", 2, ["para-triangle"]), old("angles", 1, ["plat-trois"])]);
T5.angles = [["Angles opposés par le sommet, adjacents, angle plat", ["oppose", "adjacent", "plat-trois"]], ["Parallèles et sécante : alternes-internes, correspondants", ["correspondants", "alternes", "deux-etapes"]], ["Reconnaître des parallèles ; angles dans un triangle", ["paralleles-ou-non", "para-triangle", "para-iso"]]];
C5.angles = ["Opposés par le sommet, angle plat, correspondants ou alternes-internes, parallèles ou non", "Deux étapes, parallèle à un côté du triangle, correspondants, angle plat", "Triangle isocèle et parallèle, parallèles ou non, deux étapes, angle plat"];


const paraCotes = (lv) => () => { const a = ri(31, 95) / 10, b = ri(21, 79) / 10; if (a === b) return null; const P = r6(2 * (a + b));
return lv === 1 ? V(M("ABCD") + " est un parallélogramme avec " + M("AB = " + N(a)) + " cm et " + M("BC = " + N(b)) + " cm. Quel est son périmètre (en cm) ?", P, "Les côtés opposés d'un parallélogramme ont la même longueur : " + M("2 \\times (" + N(a) + " + " + N(b) + ") = " + N(P)) + " cm.", "para-cotes", [], [TR(r6(a + b), "Il y a quatre côtés.")])
: V(M("ABCD") + " est un parallélogramme de périmètre " + M(N(P)) + " cm, avec " + M("AB = " + N(a)) + " cm. Combien mesure " + M("BC") + " (en cm) ?", b, "Demi-périmètre : " + M(N(r6(P / 2))) + " cm ; " + M("BC = " + N(r6(P / 2)) + " - " + N(a) + " = " + N(b)) + " cm.", "para-cotes2", [], [TR(r6(P - a), "Le périmètre compte deux fois AB et deux fois BC : divise d'abord par 2."), TR(r6(P / 4), "Les côtés ne sont pas tous égaux.")]); };
const paraAngle = () => { const a = ri(35, 145); if (a === 90) return null; const t = pk([0, 1]);
return V(M("ABCD") + " est un parallélogramme et " + M("\\widehat{A} = " + a + "°") + ". Combien mesure " + (t ? M("\\widehat{C}") : M("\\widehat{B}")) + " (en degrés) ?", t ? a : 180 - a, t ? "Les angles opposés d'un parallélogramme sont égaux : " + M("\\widehat{C} = " + a + "°") + "." : "Deux angles consécutifs d'un parallélogramme sont supplémentaires : " + M("180° - " + a + "° = " + (180 - a) + "°") + ".", "para-angle-oppose", [], [TR(t ? 180 - a : a, t ? "Â et Ĉ sont OPPOSÉS : ils sont égaux." : "Â et B̂ sont consécutifs : leur somme vaut 180°.")]); };
const paraDiag = (lv) => () => { const d = ri(41, 189) / 10, f = pk([["parallélogramme", false], ["rectangle", true]]);
if (lv === 1) return V("Les diagonales du parallélogramme " + M("ABCD") + " se coupent en " + M("O") + ", et " + M("AC = " + N(d)) + " cm. Combien mesure " + M("AO") + " (en cm) ?", r6(d / 2), "Les diagonales d'un parallélogramme se coupent en leur milieu : " + M("AO = " + N(d) + " \\div 2 = " + N(r6(d / 2))) + " cm.", "para-diag", [], [TR(d, "O est le milieu de [AC].")]);
return V("Les diagonales du rectangle " + M("ABCD") + " se coupent en " + M("O") + ", et " + M("AC = " + N(d)) + " cm. Combien mesure " + M("OB") + " (en cm) ?", r6(d / 2), "Les diagonales d'un rectangle ont la même longueur et se coupent en leur milieu : " + M("BD = " + N(d)) + " cm, " + M("OB = " + N(r6(d / 2))) + " cm.", "rect-diag5", [GR(M("BD") + " (en cm) ?", d, M(N(d)) + " cm.")], [TR(d, "OB est la MOITIÉ de BD.")]); };
const natureQ = (lv) => () => { const L = lv === 1 ? [["un parallélogramme qui a un angle droit", "rectangle"], ["un parallélogramme qui a deux côtés consécutifs de même longueur", "losange"], ["un rectangle dont deux côtés consécutifs ont la même longueur", "carré"], ["un parallélogramme dont les diagonales ont la même longueur", "rectangle"]] : [["un parallélogramme dont les diagonales sont perpendiculaires", "losange"], ["un parallélogramme dont les diagonales sont perpendiculaires et de même longueur", "carré"], ["un losange qui a un angle droit", "carré"], ["un quadrilatère dont les diagonales se coupent en leur milieu", "parallélogramme"]], e = pk(L), opts = ["parallélogramme", "rectangle", "losange", "carré"];
return choose("Quelle est la nature la plus précise d'" + e[0].replace(/^un /, "un ") + " ?", opts.map((o) => [o === "parallélogramme" ? "un parallélogramme (quelconque)" : "un " + o, o === e[1], "Relis la propriété caractéristique."]), "C'est " + (e[1] === "parallélogramme" ? "un parallélogramme" : "un " + e[1]) + ".", lv === 1 ? "nature-quadri" : "nature-quadri2"); };
add("quadri", 1, [gen("quadri", 1, "losange-perim"), paraCotes(1), paraAngle, paraDiag(1), natureQ(1)]);
add("quadri", 2, [gen("quadri", 2, "para-angles"), paraDiag(2), natureQ(2), paraCotes(2)]);
add("quadri", 3, [gen("quadri", 3, "axes-para"), gen("quadri", 2, "para-angles"), paraDiag(2), natureQ(2), paraCotes(2)]);
T5.quadri = [["Côtés et angles d'un parallélogramme", ["losange-perim", "para-cotes*", "para-angle*", "para-angles"]], ["Diagonales (se coupent en leur milieu, même longueur…)", ["para-diag", "rect-diag5"]], ["Reconnaître un parallélogramme particulier", ["nature-quadri*", "axes-para"]]];
C5.quadri = ["Périmètre d'un losange, d'un parallélogramme, angles, diagonales, nature", "Angles (double du voisin), diagonales du rectangle, nature par les diagonales, côté manquant", "Axes de symétrie, angles, diagonales, nature, côté manquant"];


const paraAire = (lv) => () => { const b = lv === 1 ? ri(4, 15) : ri(31, 99) / 10, h = lv === 1 ? ri(2, 12) : ri(21, 79) / 10, o = r6(h + ri(5, 25) / 10), v = r6(b * h), piege = lv === 3;
return V("Un parallélogramme a une base de " + M(N(b) + U("cm")) + (piege ? ", un côté oblique de " + M(N(o) + U("cm")) : "") + " et une hauteur relative à cette base de " + M(N(h) + U("cm")) + ". Quelle est son aire (en cm²) ?", v, M("A = b \\times h = " + N(b) + " \\times " + N(h) + " = " + N(v)) + " cm²" + (piege ? " (le côté oblique ne sert pas)" : "") + ".", lv === 1 ? "para-aire" : lv === 2 ? "para-aire-dec" : "para-piege", [], [TR(r6((b * h) / 2), "Pas de division par 2 : c'est un parallélogramme."), TR(r6(b * o), "On multiplie la base par la HAUTEUR, pas par le côté oblique.")].filter((t) => piege || t.v !== r6(b * o))); };
const paraUnite = () => { const b = pk([1.2, 1.5, 2.4, 0.8]), h = pk([45, 60, 35, 75]), v = r6(b * 100 * h);
return V("Un parallélogramme a une base de " + M(N(b) + U("m")) + " et une hauteur de " + M(h + U("cm")) + ". Quelle est son aire (en cm²) ?", v, M(N(b)) + " m = " + M(N(r6(b * 100))) + " cm ; " + M(N(r6(b * 100)) + " \\times " + h + " = " + N(v)) + " cm².", "para-aire-unite", [GR("Base en cm ?", r6(b * 100), M(N(r6(b * 100))) + " cm.")], [TR(r6(b * h), "Convertis d'abord dans la même unité.")]); };
const paraBase = () => { const b = ri(31, 99) / 10, h = ri(2, 9), A = r6(b * h);
return V("Un parallélogramme a une aire de " + M(N(A) + U("cm") + "^2") + " et une hauteur de " + M(h + U("cm")) + ". Combien mesure la base correspondante (en cm) ?", b, M("b = A \\div h = " + N(A) + " \\div " + h + " = " + N(b)) + " cm.", "para-base", [], [TR(r6(A * h), "A = b × h, donc b = A ÷ h."), TR(r6((2 * A) / h), "Pas de division par 2 : c'est un parallélogramme.")]); };
add("aire2", 1, [paraAire(1), gen("aire2", 1, "hauteur-para"), paraUnite, paraAire(3)]);
add("aire2", 2, [paraAire(2), gen("aire2", 2, "losange-diag"), paraAire(3), paraUnite]);
add("aire2", 3, [gen("aire2", 3, "bonne-hauteur"), paraBase, paraUnite, paraAire(3)]);
T5.aire2 = [["Aire d'un parallélogramme (base × hauteur)", ["para-aire*"]], ["Retrouver une dimension", ["hauteur-para", "losange-diag", "para-base"]], ["Choisir la bonne hauteur (côté oblique inutile)", ["para-piege", "bonne-hauteur"]]];
C5.aire2 = ["Base × hauteur, hauteur à partir de l'aire, unités différentes, côté oblique inutile", "Décimaux, diagonale d'un losange, côté oblique, unités différentes", "Bonne hauteur, base à partir de l'aire, unités, côté oblique"];


const aireSomme = (lv) => () => { const a = ri(4, 12), b = ri(3, 8), c = ri(2, a - 1), d = ri(2, 6), tri = lv === 3, v = tri ? r6(a * b + (a * d) / 2) : a * b + c * d; if (!Number.isInteger(v * 2)) return null;
return V(tri ? "Une figure est formée d'un rectangle de " + a + " cm sur " + b + " cm surmonté d'un triangle de base " + a + " cm et de hauteur " + d + " cm. Quelle est son aire (en cm²) ?" : "Une figure est formée d'un rectangle de " + a + " cm sur " + b + " cm et d'un rectangle de " + c + " cm sur " + d + " cm accolés. Quelle est son aire (en cm²) ?", v, tri ? M(a + " \\times " + b + " + \\frac{" + a + " \\times " + d + "}{2} = " + a * b + " + " + N(r6((a * d) / 2)) + " = " + N(v)) + " cm²." : M(a + " \\times " + b + " + " + c + " \\times " + d + " = " + v) + " cm².", tri ? "aire-somme-tri" : "aire-somme", [], [TR(tri ? a * b + a * d : 2 * (a + b), tri ? "Aire du triangle : base × hauteur ÷ 2." : "On demande une aire.")]); };
const aireDiff = () => { const a = ri(8, 20), b = ri(6, 15), c = ri(2, Math.min(a, b) - 2), v = a * b - c * c;
return V("Dans une plaque rectangulaire de " + a + " cm sur " + b + " cm, on découpe un carré de " + c + " cm de côté. Quelle est l'aire de la plaque restante (en cm²) ?", v, M(a + " \\times " + b + " - " + c + " \\times " + c + " = " + a * b + " - " + c * c + " = " + v) + " cm².", "aire-diff", [], [TR(a * b - 4 * c, "On retire l'AIRE du carré : " + c + " × " + c + ".")]); };
const aireDisqueComp = (lv) => () => { const c = pk([4, 6, 8, 10, 12]), t = lv === 1 ? 0 : pk([1, 2]), r = c / 2, D = r6(3.14 * r * r), v = t === 0 ? r6(c * c + D / 2) : t === 1 ? r6(c * c - D) : r6(c * c - D / 2);
const q = t === 0 ? "Une figure est formée d'un carré de " + c + " cm de côté et d'un demi-disque construit sur un de ses côtés (à l'extérieur)." : t === 1 ? "Dans un carré de " + c + " cm de côté, on découpe le plus grand disque possible." : "Dans un carré de " + c + " cm de côté, on découpe un demi-disque dont le diamètre est un côté du carré.";
return V(q + " Quelle est l'aire de la figure " + (t === 0 ? "" : "restante ") + "(en cm², avec " + M("\\pi \\approx 3{,}14") + ") ?", v, "Disque de rayon " + M(r) + " cm : " + M("3{,}14 \\times " + r + "^2 = " + N(D)) + " cm² ; " + M(c * c + (t === 0 ? " + " + N(r6(D / 2)) : t === 1 ? " - " + N(D) : " - " + N(r6(D / 2))) + " = " + N(v)) + " cm².", lv === 1 ? "disque-compose" : "disque-compose2", [GR("Rayon du disque (cm) ?", r, M(r) + " cm.")], [TR(t === 0 ? r6(c * c + D) : r6(c * c - 3.14 * c * c), t === 0 ? "C'est un DEMI-disque." : "Le rayon est la moitié du côté.")]); };
add("aire3", 1, [gen("aire3", 1, "maison"), aireSomme(1), aireDiff, aireDisqueComp(1)]);
add("aire3", 2, [gen("aire3", 2, "trapeze-decoupe"), aireDiff, aireDisqueComp(2), aireSomme(1)]);
add("aire3", 3, [gen("aire3", 3, "pelouse"), aireDisqueComp(2), aireSomme(3), aireDiff]);
T5.aire3 = [["Décomposer en figures simples (somme d'aires)", ["maison", "aire-somme*", "trapeze-decoupe"]], ["Aire par différence", ["aire-diff", "pelouse"]], ["Figures avec un disque (π ≈ 3,14)", ["disque-compose*"]]];
C5.aire3 = ["Maison (carré et triangle), deux rectangles, découpe d'un carré, carré et demi-disque", "Trapèze découpé, découpe, disque retiré, deux rectangles", "Pelouse autour d'un bassin, disque retiré, rectangle et triangle, découpe"];


const cube5 = () => { const a = pk([1.5, 2.5, 0.5, 1.2, 3]), v = r6(a ** 3);
return V("Calcule le volume d'un cube d'arête " + M(N(a) + U("cm")) + " (en cm³).", v, M(N(a) + "^3 = " + N(a) + " \\times " + N(a) + " \\times " + N(a) + " = " + N(v)) + " cm³.", "cube5", [], [TR(r6(3 * a), "Volume = arête × arête × arête."), TR(r6(a * a), "C'est l'aire d'une face.")]); };
const hauteurPave = () => { const L = ri(4, 12), l = ri(3, 9), h = ri(2, 15) / (pk([1, 2])), V0 = r6(L * l * h);
return V("Un pavé droit a un volume de " + M(N(V0) + U("cm") + "^3") + ", une longueur de " + L + " cm et une largeur de " + l + " cm. Quelle est sa hauteur (en cm) ?", h, "Aire de la base : " + M(L + " \\times " + l + " = " + L * l) + " cm² ; hauteur : " + M(N(V0) + " \\div " + L * l + " = " + N(h)) + " cm.", "hauteur-pave", [GR("Aire de la base (cm²) ?", L * l, M(L * l) + " cm².")], [TR(r6(V0 / L), "On divise par l'aire de la BASE (" + L + " × " + l + ").")]); };
const prismeL = () => { const b = ri(4, 12), h = ri(3, 10), L = ri(5, 20), v = r6((b * h * L) / 2 / 1000 * 1000);
return V("Une tente a la forme d'un prisme droit dont la base est un triangle de base " + b + " dm et de hauteur " + h + " dm ; sa longueur est " + L + " dm. Quel est son volume, en litres ?", r6((b * h * L) / 2), "Aire de la base : " + M("\\frac{" + b + " \\times " + h + "}{2} = " + N(r6((b * h) / 2))) + " dm² ; volume : " + M(N(r6((b * h) / 2)) + " \\times " + L + " = " + N(r6((b * h * L) / 2))) + " dm³, soit autant de litres (1 dm³ = 1 L).", "prisme-litres", [GR("Aire du triangle de base (dm²) ?", r6((b * h) / 2), M(N(r6((b * h) / 2))) + " dm².")], [TR(b * h * L, "La base est un triangle : base × hauteur ÷ 2.")]); };
const cylH = () => { const r = pk([2, 3, 4, 5]), h = ri(4, 20), V0 = r6(3.14 * r * r * h);
return V("Un cylindre de rayon " + r + " cm a un volume de " + M(N(V0) + U("cm") + "^3") + " (avec " + M("\\pi \\approx 3{,}14") + "). Quelle est sa hauteur (en cm) ?", h, "Aire de la base : " + M("3{,}14 \\times " + r + "^2 = " + N(r6(3.14 * r * r))) + " cm² ; hauteur : " + M(N(V0) + " \\div " + N(r6(3.14 * r * r)) + " = " + h) + " cm.", "cylindre-hauteur", [GR("Aire de la base (cm²) ?", r6(3.14 * r * r), M(N(r6(3.14 * r * r))) + " cm².")], [TR(r6(V0 / (3.14 * 2 * r)), "L'aire de la base est π × r², pas 2 × π × r.")]); };
add("vol", 1, [old("vol", 1, ["pave"]), old("vol", 1, ["prisme"]), old("vol", 1, ["cylindre"]), cube5]);
add("vol", 2, [old("vol", 2, ["trapeze"]), old("vol", 2, ["aquarium", "bac"]), old("vol", 2, ["verre", "canette", "conserve"]), old("vol", 1, ["prisme"]), cube5]);
add("vol", 3, [hauteurPave, prismeL, cylH, old("vol", 3, ["tuyau"]), old("vol", 2, ["trapeze"])]);
T5.vol = [["Pavé droit, cube (volume, dimension manquante)", ["pave", "cube5", "aquarium", "bac", "hauteur-pave"]], ["Prisme droit : aire de la base × hauteur", ["prisme", "trapeze", "prisme-litres"]], ["Cylindre : π × r² × h", ["cylindre", "verre", "canette", "conserve", "tuyau", "cylindre-hauteur"]]];
C5.vol = ["Pavé, prisme à base triangulaire, cylindre, cube", "Prisme à base trapèze, aquarium en litres, contenance d'un cylindre, cube décimal", "Hauteur d'un pavé, tente en litres, hauteur d'un cylindre, tuyau, prisme"];


const capa = (lv) => () => { const t = lv === 1 ? pk([["cL", "L", 0.01], ["mL", "L", 0.001], ["L", "mL", 1000], ["dL", "cL", 10]]) : lv === 2 ? pk([["dm³", "L", 1], ["cm³", "mL", 1], ["L", "cm³", 1000], ["m³", "L", 1000]]) : pk([["m³", "L", 1000], ["cm³", "L", 0.001], ["mL", "cm³", 1], ["dm³", "cL", 100]]), x = lv === 1 ? ri(12, 950) / (t[2] < 1 ? 1 : 10) : ri(11, 95) / pk([1, 10]), v = r6(x * t[2]);
const u = (s0) => s0.replace("³", "^3");
return V("Convertis " + M(N(x) + "\\ \\text{" + t[0].replace("³", "") + "}" + (t[0].includes("³") ? "^3" : "")) + " en " + t[1] + ".", v, M(N(x) + "\\ \\text{" + t[0].replace("³", "") + "}" + (t[0].includes("³") ? "^3" : "") + " = " + N(v) + "\\ \\text{" + t[1].replace("³", "") + "}" + (t[1].includes("³") ? "^3" : "")) + (lv > 1 ? " (1 dm³ = 1 L ; 1 cm³ = 1 mL)." : "."), lv === 1 ? "capa2" : lv === 2 ? "vol-capa" : "vol-capa2", [], [TR(r6(x / t[2]), "Une unité plus petite donne un nombre plus grand.")].filter((q) => q.v !== v)); };
add("uvol", 1, [gen("uvol", 1, "capacite"), capa(1), gen("uvol", 2, "volume"), capa(2)]);
add("uvol", 2, [gen("uvol", 2, "volume"), capa(2), gen("uvol", 3, "vol-capa-g"), capa(1)]);
add("uvol", 3, [gen("uvol", 3, "vol-capa-g"), capa(3), gen("uvol", 2, "volume"), capa(2), gen("uvol", 1, "capacite")]);
T5.uvol = [["Capacités (L, dL, cL, mL)", ["capacite", "capa2"]], ["Volumes (m³, dm³, cm³)", ["volume"]], ["Volume et capacité (1 dm³ = 1 L)", ["vol-capa*"]]];
C5.uvol = ["L en dL, cL en L, m³ en dm³, dm³ en L", "m³ en dm³, cm³ en mL, L en cm³, capacités", "L en cm³, m³ en L, m³ en dm³, dm³ en L"];


add("repere", 1, [old("repere", 1, ["ordonnee", "abscisse", "lire-coord"]), old("repere", 1, ["abscisse-donnee"]), old("repere", 2, ["longueur", "milieu"]), old("repere", 3, ["sym-centre"])]);
add("repere", 2, [old("repere", 2, ["demi-unite"]), old("repere", 2, ["milieu", "milieu-lu"]), old("repere", 2, ["longueur", "longueur-lue"]), old("repere", 2, ["parallelogramme"])]);
add("repere", 3, [old("repere", 3, ["triangle", "aire-lue"]), old("repere", 3, ["aire"]), old("repere", 3, ["sym-centre"]), old("repere", 2, ["demi-unite"]), old("repere", 2, ["parallelogramme"])]);
T5.repere = [["Lire, placer des points (coordonnées)", ["ordonnee", "abscisse", "lire-coord", "abscisse-donnee", "demi-unite"]], ["Longueurs, milieux, aires dans un repère", ["dist-*", "longueur*", "milieu*", "triangle", "aire*"]], ["Symétriques, parallélogramme", ["sym-*", "parallelogramme"]]];
C5.repere = ["Lire des coordonnées, point d'abscisse donnée, distance aux axes, symétriques", "Graduation intermédiaire, milieu, longueur, parallélogramme", "Aire d'un triangle, d'un rectangle, symétrique par rapport à un point, graduation, parallélogramme"];


add("empil", 1, [old("empil", 1, ["compter", "dessus-nombres"]), old("empil", 1, ["vue-dessus", "vue-face"]), old("empil", 2, ["completer-pave"])]);
add("empil", 2, [old("empil", 2, ["completer-pave"]), old("empil", 2, ["vue-droite"]), old("empil", 2, ["compter-grand"]), old("empil", 1, ["dessus-nombres"])]);
add("empil", 3, [old("empil", 3, ["escalier"]), old("empil", 3, ["completer-cube"]), old("empil", 3, ["trois-vues"]), old("empil", 2, ["compter-grand"])]);
T5.empil = [["Dénombrer les cubes d'un empilement", ["compter*", "dessus-nombres", "escalier"]], ["Vues (dessus, face, droite)", ["vue-*", "trois-vues"]], ["Compléter en pavé ou en cube", ["completer-*"]]];
C5.empil = ["Compter, vue de dessus ou de face, compléter un pavé", "Compléter un pavé, vue de droite, grand empilement, vue de dessus chiffrée", "Escalier, compléter un cube, trois vues, grand empilement"];


add("hauteurs5", 1, [old("hauteurs5", 1, ["aire"]), old("hauteurs5", 1, ["hauteur-depuis-aire"]), old("hauteurs5", 1, ["rectangle-hauteurs"]), old("hauteurs5", 2, ["angle-hauteur"])]);
add("hauteurs5", 2, [old("hauteurs5", 2, ["deux-hauteurs"]), old("hauteurs5", 2, ["angle-hauteur"]), old("hauteurs5", 2, ["obtus"]), old("hauteurs5", 1, ["hauteur-depuis-aire"])]);
add("hauteurs5", 3, [old("hauteurs5", 3, ["orthocentre"]), old("hauteurs5", 3, ["isocele-moitie"]), old("hauteurs5", 3, ["hauteur-hypotenuse"]), old("hauteurs5", 2, ["deux-hauteurs"])]);
T5.hauteurs5 = [["Aire d'un triangle avec une hauteur", ["aire", "rectangle-hauteurs", "obtus", "isocele-moitie"]], ["Hauteur à partir de l'aire ; deux hauteurs", ["hauteur-depuis-aire", "deux-hauteurs", "hauteur-hypotenuse"]], ["Hauteurs et angles ; orthocentre", ["angle-hauteur", "orthocentre"]]];
C5.hauteurs5 = ["Aire, hauteur à partir de l'aire, triangle rectangle, angle avec une hauteur", "Deux hauteurs, angle, triangle obtusangle, hauteur à partir de l'aire", "Orthocentre, triangle isocèle, hauteur relative à l'hypoténuse, deux hauteurs"];



const moyManq = (lv) => () => { const n = lv === 2 ? 4 : 5, m = lv === 2 ? ri(10, 15) : ri(110, 160) / 10, xs = Array.from({ length: n - 1 }, () => ri(6, 19)), x = r6(n * m - xs.reduce((a, b) => a + b, 0)); if (x < 4 || x > 20 || (lv === 2 && x % 1)) return null;
return V("Les " + (n - 1) + " premières notes de Lina (sur 20) sont " + xs.join(" ; ") + ". Quelle note doit-elle obtenir au " + n + "e contrôle (même coefficient) pour avoir exactement " + M(N(m)) + " de moyenne ?", x, "Avec " + n + " notes de moyenne " + M(N(m)) + ", la somme doit valoir " + M(n + " \\times " + N(m) + " = " + N(r6(n * m))) + " ; il faut " + M(N(r6(n * m)) + " - " + xs.reduce((a, b) => a + b, 0) + " = " + N(x)) + ".", "moyenne-manquante", [GR("Somme nécessaire ?", r6(n * m), M(N(r6(n * m))) + ".")], [TR(m, "Il faut compenser les notes précédentes.")]); };
const secteur = (lv) => () => { const tot = pk([24, 36, 40, 60, 72, 90, 120]), k = pk([1, 2, 3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20, 30]); if (k >= tot || (360 * k) % tot) return null; const a = (360 * k) / tot;
return V("Dans une enquête auprès de " + tot + " élèves, " + k + " ont choisi le théâtre. Dans un diagramme circulaire, quel est l'angle (en degrés) du secteur « théâtre » ?", a, "Angle proportionnel à l'effectif : " + M("\\frac{" + k + "}{" + tot + "} \\times 360° = " + a + "°") + ".", "secteur-angle", [GR("Angle pour un élève (en degrés) ?", 360 / tot, M("360 \\div " + tot + " = " + N(360 / tot)) + "°.")], [TR(r6((k / tot) * 100), "C'est un pourcentage ; on demande un angle (sur 360°).")]); };
const moyInterp = (lv) => () => { if (lv === 2) { const n = pk([20, 24, 25]), m = ri(100, 140) / 10, x = ri(15, 19), v = r6((n * m + x) / (n + 1));
if (String(v).split(".")[1] && String(v).split(".")[1].length > 2) return null;
return V("La moyenne des " + n + " élèves d'une classe à un contrôle est " + M(N(m)) + ". Un élève absent passe le contrôle et obtient " + x + ". Quelle est la nouvelle moyenne de la classe ?", v, "Somme des " + n + " notes : " + M(n + " \\times " + N(m) + " = " + N(r6(n * m))) + " ; nouvelle somme " + M(N(r6(n * m + x))) + " ; moyenne " + M(N(r6(n * m + x)) + " \\div " + (n + 1) + " = " + N(v)) + ".", "moyenne-ajout", [GR("Somme des " + n + " premières notes ?", r6(n * m), M(N(r6(n * m))) + ".")], [TR(r6((m + x) / 2), "Chaque élève compte autant : on ne fait pas la moyenne de " + D6(m) + " et " + x + ".")]); }
const m = ri(9, 14), x = pk([m + ri(2, 6), m - ri(2, 6)]);
return choose("La moyenne d'une série de notes (sur 20) est " + m + ". On ajoute une note de " + x + ". La nouvelle moyenne :", [["augmente", x > m], ["diminue", x < m], ["ne change pas", false, "Elle ne reste la même que si la note ajoutée vaut exactement la moyenne."]], "La note ajoutée est " + (x > m ? "supérieure" : "inférieure") + " à la moyenne : la moyenne " + (x > m ? "augmente" : "diminue") + ".", "moyenne-interp"); };
add("diagr", 1, [gen("diagr", 1, "moyenne"), old("diagr", 1, ["v27-moy-velo", "v27-moy-vélo", "v27-moy-saut", "v27-moy-lecture"]), secteur(1), moyInterp(1)]);
add("diagr", 2, [old("diagr", 1, ["v27-moy-somme"]), gen("diagr", 2, "secteur-effectif"), moyManq(2), moyInterp(1)]);
add("diagr", 3, [moyManq(3), secteur(3), moyInterp(2), gen("diagr", 2, "secteur-effectif")]);
T5.diagr = [["Calculer une moyenne simple", ["moyenne", "v27-moy-*", "moyenne-manquante"]], ["Diagramme circulaire : angle et effectif", ["secteur-*"]], ["Interpréter une moyenne", ["moyenne-interp", "moyenne-ajout"]]];
C5.diagr = ["Moyenne d'une série, d'une situation, angle d'un secteur, effet d'une note ajoutée", "Somme à partir de la moyenne, effectif d'un secteur, note manquante, interpréter", "Note manquante (décimale), angle d'un secteur, nouvelle moyenne, effectif d'un secteur"];


const freqFrac = () => { const tot = pk([20, 24, 25, 30, 32, 40]), k = ri(2, tot - 2), g = gcd(k, tot); if (g === 1) return null;
return VF("Dans un club de " + tot + " membres, " + k + " jouent au basket. Quelle est la fréquence des joueurs de basket, sous forme de fraction simplifiée ?", k / tot, M(Fr(k, tot) + " = " + FrS(k, tot)) + ".", "freq-frac", [], [TR(k / 100, "La fréquence est effectif ÷ effectif total.")]); };
add("statfreq", 1, [old("statfreq", 1, ["frequence"]), old("statfreq", 1, ["effectif"]), old("statfreq", 1, ["tableau"]), old("statfreq", 2, ["cumule"]), old("statfreq", 3, ["angle"])]);
add("statfreq", 2, [old("statfreq", 2, ["cumule"]), freqFrac, old("statfreq", 3, ["angle"]), old("statfreq", 1, ["tableau"])]);
add("statfreq", 3, [old("statfreq", 3, ["angle-vers-pourcent"]), old("statfreq", 3, ["angle-vers-effectif"]), freqFrac, old("statfreq", 2, ["cumule"])]);
T5.statfreq = [["Effectif et fréquence (décimal, fraction, %)", ["frequence", "effectif", "tableau", "freq-frac"]], ["Lire un tableau d'effectifs", ["cumule"]], ["Diagramme circulaire", ["angle*"]]];
C5.statfreq = ["Fréquence en %, effectif, tableau, lecture d'un tableau, angle", "Lecture d'un tableau, fréquence en fraction, angle, tableau", "Angle en %, angle en effectif, fréquence en fraction, lecture d'un tableau"];


const echelle = (lv) => () => { const E = lv === 1 ? [["obtenir pile en lançant une pièce équilibrée", "une chance sur deux"], ["obtenir 7 avec un dé à six faces numérotées de 1 à 6", "impossible"], ["obtenir un nombre entre 1 et 6 avec un dé à six faces numérotées de 1 à 6", "certain"]] : [["ne pas gagner au loto avec une seule grille", "presque certain"], ["obtenir 10 fois de suite 1 en lançant un dé à six faces", "presque impossible"], ["tirer une boule rouge dans une urne de 5 rouges et 5 bleues", "une chance sur deux"], ["obtenir 6 avec un dé à six faces numérotées de 1 à 6", "peu probable"]], e = pk(E), O = ["impossible", "presque impossible", "peu probable", "une chance sur deux", "presque certain", "certain"].filter((o) => lv === 2 || ["impossible", "une chance sur deux", "certain", "peu probable"].includes(o));
return choose("Où placer l'événement « " + e[0] + " » sur une échelle de probabilité ?", O.map((o) => [o, o === e[1]]), "L'événement est : " + e[1] + ".", lv === 1 ? "echelle-proba" : "echelle-proba2"); };
const chance = () => { const n = pk([2, 4, 5, 10, 20]), t = pk([0, 1]);
return t ? V("Un événement a « une chance sur " + n + " » de se produire. Quelle est sa probabilité en pourcentage ? (donne seulement le nombre)", 100 / n, M(Fr(1, n) + " = " + N(1 / n) + " = " + N(100 / n) + "\\,\\%") + ".", "chance-sur", [], [TR(n, "Une chance sur " + n + " : probabilité 1/" + n + ".")])
: V("La probabilité d'un événement est " + M(N(r6(1 / n))) + ". Il a « une chance sur combien » de se produire ?", n, M(N(r6(1 / n)) + " = " + Fr(1, n)) + " : une chance sur " + n + ".", "chance-sur", [], []); };
const contraire = () => { const p = pk([0.15, 0.2, 0.35, 0.4, 0.65, 0.12, 0.05]), pct = R.rand() < 0.5;
return V("La probabilité qu'un bus soit en retard est " + (pct ? M(Math.round(p * 100) + "\\,\\%") : M(N(p))) + ". Quelle est la probabilité qu'il ne soit pas en retard " + (pct ? "(en %, donne seulement le nombre)" : "(en nombre décimal)") + " ?", pct ? Math.round((1 - p) * 100) : r6(1 - p), "Événement contraire : " + (pct ? M("100 - " + Math.round(p * 100) + " = " + Math.round((1 - p) * 100)) + " %" : M("1 - " + N(p) + " = " + N(r6(1 - p)))) + ".", "complement", [], [TR(pct ? Math.round(p * 100) : p, "C'est la probabilité d'être en retard.")]); };
const urnePct = () => { const r = ri(2, 9), b = ri(2, 9), v = ri(1, 6), n = r + b + v, k = pk([[r, "rouge"], [b, "bleue"], [v, "verte"]]), P = (k[0] / n) * 100; if (P % 1) return null;
return V("Une urne contient " + r + " boules rouges, " + b + " bleues et " + v + " vertes. On tire une boule au hasard. Quelle est la probabilité, en pourcentage, de tirer une boule " + k[1] + " ? (donne seulement le nombre)", P, M(Fr(k[0], n) + " = " + N(P) + "\\,\\%") + ".", "urne-pct", [GR("Nombre de boules en tout ?", n, M(n) + ".")], [TR(k[0], "On divise par le nombre total de boules.")]); };
add("proba", 1, [old("proba", 1, ["urne"]), old("proba", 1, ["de-pair", "de-mult3", "de-sup4", "de-premier"]), echelle(1), chance]);
add("proba", 2, [old("proba", 1, ["mot"]), old("proba", 1, ["ampoules"]), old("proba", 1, ["tombola"]), contraire, echelle(2)]);
add("proba", 3, [old("proba", 1, ["de-premier", "de-mult3", "de-sup4"]), contraire, urnePct, echelle(2), old("proba", 1, ["tombola"])]);
T5.proba = [["Situer un événement sur une échelle de probabilité", ["echelle-proba*"]], ["Calculer une probabilité (équiprobabilité)", ["urne", "mot", "ampoules", "de-*", "urne-pct"]], ["Événement contraire ; écritures d'une probabilité", ["tombola", "complement", "chance-sur"]]];
C5.proba = ["Urne, dé, échelle de probabilité, une chance sur n", "Lettres d'un mot, ampoules, tombola, événement contraire, échelle", "Dé à n faces, événement contraire, probabilité en %, échelle, tombola"];


add("tabform5", 1, [old("tabform5", 1, ["formule-valeur"]), old("tabform5", 1, ["tableau-formule"]), old("tabform5", 1, ["lecture-inverse"]), old("tabform5", 2, ["retrouver-nombre"]), old("tabform5", 3, ["deux-tarifs"])]);
add("tabform5", 2, [old("tabform5", 2, ["retrouver-nombre"]), old("tabform5", 2, ["graphique-lecture"]), old("tabform5", 2, ["deux-etapes"]), old("tabform5", 3, ["variation"])]);
add("tabform5", 3, [old("tabform5", 3, ["deux-tarifs"]), old("tabform5", 3, ["graphique-valeurs"]), old("tabform5", 3, ["variation"]), old("tabform5", 2, ["deux-etapes"])]);
T5.tabform5 = [["Calculer avec une formule (tableau de valeurs)", ["formule-valeur", "tableau-formule", "deux-etapes"]], ["Lire un tableau ou un graphique (dans les deux sens)", ["lecture-inverse", "retrouver-nombre", "graphique-*"]], ["Comparer, interpréter (tarifs, variation)", ["deux-tarifs", "variation"]]];
C5.tabform5 = ["Valeur d'une formule, tableau, lecture inverse, deux tarifs", "Retrouver un nombre, lire un graphique, deux étapes, variation", "Deux tarifs, valeurs d'un graphique, variation, deux étapes"];


const pickP = (id, lv, re, ctx, no) => () => { const fs = pool(id, lv); for (let t = 0; t < 150; t++) { let q = null; try { q = pk(fs)(); } catch (e) { q = null; } const tx = String(q && q.q); if (q && re.test(tx) && (!no || !no.test(tx)) && okId(CUR5 || id, q)) return Object.assign({}, q, { ctx }); } return null; };
const vitMin = (lv) => () => { const v = pk([12, 15, 18, 24, 30, 36, 45, 60, 90]), m = pk([10, 15, 20, 30, 40, 45, 50]), d = r6((v * m) / 60); if (String(d).split(".")[1] && String(d).split(".")[1].length > 1) return null;
const qui = v <= 24 ? pk(["Un cycliste", "Une cycliste"]) : v <= 45 ? pk(["Un scooter", "Un bus en ville"]) : pk(["Une voiture", "Un car sur l'autoroute"]);
if (lv === 1) return V(qui + " roule à " + v + " km/h pendant " + m + " min. Quelle distance parcourt-il (en km) ?", d, m + " min = " + M(Fr(m, 60) + " = " + N(r6(m / 60))) + " h ; " + M(v + " \\times " + N(r6(m / 60)) + " = " + N(d)) + " km.", "vit-minutes", [GR(m + " min, c'est quelle fraction d'heure (en décimal) ?", r6(m / 60), M(N(r6(m / 60)))) ], [TR(r6(v * m), "Convertis d'abord les minutes en heures."), TR(r6(v * m / 100), "Une heure compte 60 min, pas 100.")]);
if (lv === 2) return V(qui + " parcourt " + M(N(d) + U("km")) + " en " + m + " min. Quelle est sa vitesse moyenne (en km/h) ?", v, "En une heure (60 min) : " + M(N(d) + " \\times \\frac{60}{" + m + "} = " + v) + " km/h.", "vit-moy-min", [GR("Distance parcourue en 1 min (km) ?", r6(d / m), M(N(r6(d / m)))) ], [TR(r6(d / m), "C'est la distance en UNE minute ; une heure en compte 60."), TR(r6(d * m / 60), "On cherche la distance parcourue en 60 min.")]);
return V("Combien de minutes faut-il pour parcourir " + M(N(d) + U("km")) + " à " + v + " km/h ?", m, "Durée en heures : " + M(N(d) + " \\div " + v + " = " + N(r6(m / 60))) + " h, soit " + M(N(r6(m / 60)) + " \\times 60 = " + m) + " min.", "vit-duree-min", [GR("Durée en heures (décimal) ?", r6(m / 60), M(N(r6(m / 60))) + " h.")], [TR(r6(m / 60), "C'est la durée en heures ; convertis en minutes."), TR(Math.round((m / 60) * 100), "Une heure compte 60 min.")]); };
add("vitesse", 1, [pickP("vitesse", 1, /vitesse moyenne/, "vit-moy"), pickP("vitesse", 1, /distance|Quelle distance/, "vit-dist"), pickP("vitesse", 1, /Combien d'heures|combien de temps/i, "vit-duree"), vitMin(1)]);
add("vitesse", 2, [pickP("vitesse", 2, /vitesse moyenne en km\/h \?/, "vit-moy", /ordre de grandeur/), pickP("vitesse", 2, /De combien de mètres|Quelle distance/, "vit-dist"), pickP("vitesse", 2, /ordre de grandeur/, "vit-estim"), vitMin(2), vitMin(3)]);
add("vitesse", 3, [pickP("vitesse", 3, /Trouve l'erreur/, "vit-erreur"), pickP("vitesse", 3, /puis/, "vit-deux", /aller|record/), vitMin(2), vitMin(3), vitMin(1)]);
T5.vitesse = [["Calculer une vitesse moyenne", ["vit-moy*", "vit-erreur", "vit-deux"]], ["Calculer une distance", ["vit-dist", "vit-minutes"]], ["Calculer une durée", ["vit-duree*"]], ["Estimer un ordre de grandeur", ["vit-estim"]]];
C5.vitesse = ["Vitesse moyenne, distance, durée, distance en minutes", "Vitesse en km/h, distance, ordre de grandeur, vitesse sur des minutes, durée en minutes", "Erreur d'heures décimales, trajet en deux parties, vitesse sur des minutes, durée en minutes"];


add("cercle6", 1, [old("cercle6", 1, ["graduee-distance"]), old("cercle6", 1, ["disque-ensemble"]), old("cercle6", 1, ["diametre-rayon"]), old("cercle6", 2, ["tresor"])]);
add("cercle6", 2, [old("cercle6", 2, ["triangle-rayons"]), old("cercle6", 2, ["segment-cercle"]), old("cercle6", 2, ["tresor"]), old("cercle6", 1, ["disque-ensemble"])]);
add("cercle6", 3, [old("cercle6", 3, ["deux-cercles"]), old("cercle6", 3, ["couronne"]), old("cercle6", 3, ["chevres"]), old("cercle6", 3, ["chevre-diametre"])]);
T5.cercle6 = [["Rayon, diamètre, distances au centre", ["diametre-rayon", "triangle-rayons", "segment-cercle", "chevre-diametre"]], ["Cercle et disque : ensembles de points", ["disque-ensemble", "couronne", "graduee-distance"]], ["Problèmes (trésor, chèvres, deux cercles)", ["tresor", "chevres", "deux-cercles"]]];
C5.cercle6 = ["Points à une distance donnée, disque, rayon, trésor", "Triangle de rayons, segment et cercle, trésor, disque", "Deux cercles, couronne, chèvres, diamètre"];
add("bissec6", 1, [old("bissec6", 1, ["ecart-bissectrice", "double", "moitie"]), old("bissec6", 2, ["angle-plat"]), old("bissec6", 2, ["isocele"]), old("bissec6", 1, ["double"])]);
add("bissec6", 2, [old("bissec6", 2, ["triangle"]), old("bissec6", 2, ["isocele"]), old("bissec6", 2, ["angle-plat"]), old("bissec6", 1, ["double"])]);
add("bissec6", 3, [old("bissec6", 3, ["trois-demi-droites"]), old("bissec6", 3, ["deux-bissectrices"]), old("bissec6", 3, ["bissectrice-de-bissectrice"]), old("bissec6", 2, ["triangle"]), old("bissec6", 1, ["ecart-bissectrice"])]);
T5.bissec6 = [["Bissectrice : moitié, double", ["moitie", "double", "ecart-bissectrice"]], ["Bissectrice dans un triangle", ["triangle", "isocele"]], ["Plusieurs demi-droites, angle plat", ["angle-plat", "trois-demi-droites", "deux-bissectrices", "bissectrice-de-bissectrice"]]];
C5.bissec6 = ["Moitié, double, écart, angle plat, triangle isocèle", "Triangle, isocèle, angle plat, double", "Trois demi-droites, deux bissectrices, bissectrice d'une bissectrice, triangle"];
add("filtre6", 1, [old("filtre6", 1, ["deux-criteres"]), old("filtre6", 1, ["min-sous-critere"]), old("filtre6", 1, ["un-critere"]), old("filtre6", 2, ["total"])]);
add("filtre6", 2, [old("filtre6", 2, ["ou"]), old("filtre6", 2, ["choix"]), old("filtre6", 2, ["total"]), old("filtre6", 1, ["un-critere"])]);
add("filtre6", 3, [old("filtre6", 3, ["budget"]), old("filtre6", 3, ["ecart"]), old("filtre6", 3, ["trois-criteres"]), old("filtre6", 2, ["choix"])]);
T5.filtre6 = [["Filtrer selon un ou plusieurs critères", ["un-critere", "deux-criteres", "trois-criteres", "ou"]], ["Choisir, optimiser (minimum, budget)", ["min-sous-critere", "choix", "budget"]], ["Calculer à partir du tableau (total, écart)", ["total", "ecart"]]];
C5.filtre6 = ["Deux critères, minimum sous un critère, un critère, total", "« ou », choix, total, un critère", "Budget, écart, trois critères, choix"];


globalThis.NOFR5 = (id, lv) => (L5[id] && L5[id][lv] ? L5[id][lv]() : null);
globalThis.TECH5 = T5; globalThis.COMPS5 = C5;
globalThis.PRETFR5 = (globalThis.PRETFR5 || []).concat(Object.keys(L5).filter((id) => GEN[id]));
for (const id of Object.keys(L5)) { if (!GEN[id]) continue; for (const lv of [1, 2, 3]) { if (!L5[id][lv]) continue; const f = () => NOFR5(id, lv); f.fr = [7]; f.co = [];  f.only = true; VARX[id] = VARX[id] || {}; VARX[id][lv] = (VARX[id][lv] || []).concat([f]); } }
const getter = (O, id, v5) => { if (!O) return; const d0 = Object.getOwnPropertyDescriptor(O, id), prev = () => (d0 ? (d0.get ? d0.get.call(O) : d0.value) : undefined);
Object.defineProperty(O, id, { configurable: true, enumerable: true, get: () => (prof5() ? v5 : prev()), set: (v) => Object.defineProperty(O, id, { value: v, writable: true, configurable: true, enumerable: true }) }); };
for (const id of Object.keys(T5)) { if (typeof TECH !== "undefined") getter(TECH, id, T5[id]); if (typeof COMPS !== "undefined" && C5[id]) getter(COMPS, id, C5[id]); }
})();



(function () {
const G = 7;
if (typeof PROBX === "undefined" || typeof FIG === "undefined") return;
const { ri, pk, r6, N, X, NP, SET, PB, PX, lin } = frDefis(G);
PX("eq1", () => {
const F = ri(8, 25), p = ri(3, 9), n1 = ri(4, 9), n2 = ri(8, 16), tot = F + p * n2, B = ri(60, 120), nmax = Math.floor((B - F) / p);
return PB("forfait5", "Un club de sport fait payer une inscription de " + F + " € puis " + p + " € par séance. Pour " + M("n") + " séances, on paie " + M(F + " + " + p + " \\times n") + " euros.",
[["a) Prix pour " + n1 + " séances (€)", F + p * n1], ["b) Hugo a payé " + tot + " €. Prix de ses séances seules (€)", tot - F], ["c) Combien de séances a-t-il faites ?", n2], ["d) Avec " + B + " €, combien de séances au plus peut-on payer (inscription comprise) ?", nmax]],
["b) On enlève d'abord l'inscription : " + tot + " − " + F + ". c) Le prix des séances vaut " + p + " × n : on divise par " + p + ".", "d) Il reste " + B + " − " + F + " € pour les séances ; combien de fois " + p + " € dans ce reste ?"],
"a) " + M(F + " + " + p + " \\times " + n1 + " = " + (F + p * n1)) + " €. b) " + M(tot + " - " + F + " = " + (tot - F)) + " €. c) " + M(p + " \\times n = " + (tot - F)) + ", donc " + M("n = " + (tot - F) + " \\div " + p + " = " + n2) + ". d) " + M(B + " - " + F + " = " + (B - F)) + " ; " + M((B - F) + " = " + p + " \\times " + nmax + " + " + ((B - F) % p)) + " : " + nmax + " séances au plus.");
});
PX("eq1", () => {
const a = ri(3, 9), b = ri(5, 30), x = ri(4, 15), r = a * x + b, y = ri(3, 12);
return PB("mystere5", "Léo pense à un nombre. Il le multiplie par " + a + ", puis il ajoute " + b + " au résultat. Il obtient " + r + ".",
[["a) Quel nombre avait-il obtenu avant d'ajouter " + b + " ?", r - b], ["b) Quel nombre Léo avait-il choisi ?", x], ["c) Vérifie : que donne le programme si on choisit " + y + " ?", a * y + b], ["d) Résous l'équation " + M(a + "x = " + a * y), y]],
["On remonte le programme en faisant les opérations inverses, dans l'ordre inverse : on enlève d'abord " + b + ", puis on divise par " + a + ".", "d) " + a + "x = … : x est le nombre qui, multiplié par " + a + ", donne ce résultat."],
"a) " + M(r + " - " + b + " = " + (r - b)) + ". b) " + M((r - b) + " \\div " + a + " = " + x) + " (vérifie : " + M(a + " \\times " + x + " + " + b + " = " + r) + "). c) " + M(a + " \\times " + y + " + " + b + " = " + (a * y + b)) + ". d) " + M("x = " + a * y + " \\div " + a + " = " + y) + ".");
});
PX("eq1", () => {
const base = ri(4, 12), side = ri(Math.floor(base / 2) + 1, 15), P = base + 2 * side, P2 = ri(20, 40) * 3;
return PB("isocele5", "Un triangle isocèle a une base de " + base + " cm et deux côtés égaux de longueur " + M("x") + " cm. Son périmètre vaut " + P + " cm.",
[["a) Écris l'égalité : " + M(base + " + 2x = " + P) + ". Que vaut " + M("2x") + " ?", P - base], ["b) Longueur " + M("x") + " de chaque côté égal (cm)", side], ["c) Un triangle équilatéral a un périmètre de " + P2 + " cm : longueur de son côté (cm)", P2 / 3]],
["a) Le périmètre est la somme des trois côtés. On enlève la base : " + P + " − " + base + ".", "b) 2x = " + (P - base) + " : on divise par 2. c) Trois côtés égaux : 3c = " + P2 + "."],
"a) " + M("2x = " + P + " - " + base + " = " + (P - base)) + ". b) " + M("x = " + (P - base) + " \\div 2 = " + side) + " cm. c) " + M("3c = " + P2) + ", " + M("c = " + P2 / 3) + " cm.");
});
})();


