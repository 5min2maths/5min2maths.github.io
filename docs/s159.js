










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

const recette = () => { const n0 = pk([4, 6]), n1 = pk(n0 === 4 ? [2, 6, 10] : [3, 9, 4]), [ing, q, u] = pk([["farine", 200, "g"], ["lait", 50, "cL"], ["sucre", 120, "g"], ["beurre", 80, "g"]]), v = r6((q * n1) / n0), d = gcd(n0, n1), s1 = r6((q * d) / n0), k = n0 / d;
if (!Number.isInteger(r6(v * 100)) || !Number.isInteger(r6(s1 * 100))) return null;
const pd = d === 1 ? "1 personne" : d + " personnes";
return V("Une recette pour " + n0 + " personnes demande " + q + " " + u + " de " + ing + ". Quelle quantité de " + ing + " faut-il pour " + n1 + " personnes (en " + u + ") ?", v, "Pour " + pd + " : " + M(q + " \\div " + k + " = " + N(s1)) + (n1 === d ? "" : " ; pour " + n1 + " : " + M(N(s1) + " \\times " + n1 / d + " = " + N(v))) + " " + u + ".", "recette", [GR("Quantité pour " + pd + " ?", s1, M(N(s1)) + " " + u + ".")], [TR(q + n1 - n0, "Ce n'est pas une différence : la quantité est proportionnelle au nombre de personnes.")]); };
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


const demo180 = () => { const [A, B, C] = pk([["A", "B", "C"], ["E", "F", "G"], ["R", "S", "T"]]), step = pk([0, 1, 2]);
const intro = "Pour démontrer que la somme des angles du triangle " + M(A + B + C) + " vaut 180°, on trace la droite " + M("(d)") + " parallèle à " + M("(" + B + C + ")") + " passant par " + M(A) + ". ";
if (step < 2) return choose(intro + (step === 0 ? "L'angle formé en " + M(A) + " par " + M("(d)") + " et " + M("(" + A + B + ")") + " a la même mesure que l'angle " + M("\\widehat{" + A + B + C + "}") + ". Pourquoi ?" : "Les deux angles formés en " + M(A) + " par " + M("(d)") + " et les côtés du triangle, avec l'angle " + M("\\widehat{" + B + A + C + "}") + ", forment ensemble un seul angle. Lequel ?"),
step === 0 ? sh([["Ce sont des angles alternes-internes formés par deux droites parallèles", true], ["Ce sont des angles opposés par le sommet", false, "Les deux angles n'ont pas le même sommet."], ["Le triangle est isocèle", false, "Rien ne dit que le triangle est isocèle : la preuve vaut pour tous les triangles."]]) : sh([["Un angle plat (180°), car " + M("(d)") + " est une droite", true], ["Un angle droit (90°)", false, "Les trois angles sont « posés » le long de la droite (d)."], ["Un angle plein (360°)", false, "Ils ne font pas le tour complet du point " + A + " : ils sont d'un même côté de (d)."]]),
step === 0 ? "La sécante " + M("(" + A + B + ")") + " coupe les parallèles " + M("(d)") + " et " + M("(" + B + C + ")") + " : les angles alternes-internes ont la même mesure." : "Les trois angles sont côte à côte le long de " + M("(d)") + " : ils forment un angle plat, donc leur somme vaut 180°.", "demo-180");
const b = ri(35, 75), a = ri(40, 80); if (a + b >= 165) return null;
return V(intro + "L'angle formé en " + M(A) + " par " + M("(d)") + " et " + M("(" + A + B + ")") + " mesure " + M(b + "°") + ", et " + M("\\widehat{" + B + A + C + "} = " + a + "°") + ". Combien mesure l'angle formé en " + M(A) + " par " + M("(d)") + " et " + M("(" + A + C + ")") + " (en degrés) ?", 180 - a - b,
"Les trois angles en " + M(A) + " forment un angle plat : " + M("180° - " + b + "° - " + a + "° = " + (180 - a - b) + "°") + ". C'est aussi la mesure de " + M("\\widehat{" + A + C + B + "}") + " (angles alternes-internes).", "demo-180",
[GR("Somme des trois angles en " + A + " (en degrés) ?", 180, M("180°") + " : angle plat.")], [TR(180 - b, "Il faut aussi retirer l'angle du triangle en " + A + "."), TR(a + b, "On soustrait de 180°.")]); };

const equerre = () => { const e = pk([[30, 60], [60, 30], [45, 45]]);
return V("Une équerre a un angle droit et un angle de " + M(e[0] + "°") + ". Combien mesure son troisième angle (en degrés) ?", e[1], M("180° - 90° - " + e[0] + "° = " + e[1] + "°") + ".", "equerre", [], [TR(90 - e[0] + 90, "La somme des angles d'un triangle est 180°."), TR(180 - e[0], "N'oublie pas l'angle droit.")].filter((t) => t.v !== e[1])); };

const circRect = () => { const h = ri(6, 20) * pk([1, 0.5]), r = r6(h / 2);
return V("Le triangle " + M("ABC") + " est rectangle en " + M("A") + " et " + M("BC = " + N(h)) + " cm. Quel est le rayon de son cercle circonscrit (en cm) ?", r, "Le centre du cercle circonscrit à un triangle rectangle est le milieu de l'hypoténuse " + M("[BC]") + " : rayon " + M(N(h) + " \\div 2 = " + N(r)) + " cm.", "circonscrit-rectangle", [], [TR(h, "C'est le diamètre : [BC] est un diamètre du cercle.")]); };

const motifFormule = () => { for (let t = 0; t < 60; t++) { const q = GEN.motifs(3); if (q && /en fonction de/.test(String(q.q))) return Object.assign({}, q, { ctx: "formule" }); } return null; };

reprise("decmul", { 1: [tablesDec], 2: [tablesDec] }, [["Produits en lien avec les tables (0,6 × 7 ; 40 × 0,03)", ["tables-dec"]]]);
reprise("decdiv", { 1: [divDec(1)], 2: [divDec(2), bouteilles], 3: [divDec(3), bouteilles, prixKgDec] }, [["Diviser par un nombre décimal", ["div-dec*"]]], ["Division posée, ÷ 0,5 ; 0,2 ; 0,1, partage", "Division par un décimal, combien de bouteilles, problèmes de partage", "Division par un décimal, prix au kilo, bouteilles, division posée"]);


const nuageIntrus = () => { const k = pk([1.5, 2, 2.5, 3, 4, 0.5]), xs = sh([1, 2, 3, 4, 5, 6, 8, 10]).slice(0, 4).sort((a, b) => a - b), bad = ri(0, 3), L = ["A", "B", "C", "D"];
const pts = xs.map((x, i) => [x, i === bad ? r6(k * x + pk([1, -1, 2])) : r6(k * x)]); if (pts[bad][1] <= 0) return null;
return choose("Dans un repère, on place les points " + pts.map((q, i) => M(L[i] + "(" + N(q[0]) + " \\,;\\, " + N(q[1]) + ")")).join(", ") + ". Un seul de ces points empêche le nuage de représenter une situation de proportionnalité. Lequel ?",
L.map((l, i) => [M(l), i === bad, "Pour " + M(l) + ", " + M(N(pts[i][1]) + " \\div " + N(pts[i][0]) + " = " + N(k)) + " : ce point est bien sur la droite qui passe par l'origine."]),
"Proportionnalité : les points sont alignés avec l'origine, l'ordonnée vaut " + M(N(k)) + " fois l'abscisse. Pour " + M(L[bad]) + " : " + M(N(k) + " \\times " + N(pts[bad][0]) + " = " + N(r6(k * pts[bad][0]))) + " et non " + M(N(pts[bad][1])) + ".", "nuage-intrus"); };
const nuageCoef = () => { const k = pk([1.5, 2.5, 3, 4, 6, 7, 1.2]), a = ri(2, 4), b = a + ri(2, 4), x = pk([10, 12, 15, 20].filter((t) => t !== a && t !== b)), v = r6(k * x);
return V("Dans un repère, les points " + M("(" + a + " \\,;\\, " + N(r6(k * a)) + ")") + " et " + M("(" + b + " \\,;\\, " + N(r6(k * b)) + ")") + " sont sur une droite qui passe par l'origine (situation de proportionnalité). Quelle est l'ordonnée du point de cette droite d'abscisse " + M(x) + " ?", v,
"Coefficient : " + M(N(r6(k * a)) + " \\div " + a + " = " + N(k)) + ". Ordonnée : " + M(N(k) + " \\times " + x + " = " + N(v)) + ".", "nuage-coef",
[GR("Par quel nombre multiplie-t-on l'abscisse pour obtenir l'ordonnée ?", k, M(N(r6(k * a)) + " \\div " + a + " = " + N(k)) + ".")], [TR(r6(k * b + (x - b)), "On ne rajoute pas : on multiplie par le coefficient."), TR(r6(k * a * x), "Divise d'abord par " + a + " pour trouver le coefficient.")]); };
const natureTri = () => { const t = ri(0, 4); let a, b;
if (t === 0) { a = 60; b = 60; } else if (t === 1) { a = pk([25, 32, 38, 52, 58, 67]); b = 90 - a; } else if (t === 2) { a = pk([50, 70, 35, 75, 40]); b = pk([0, 1]) ? a : 180 - 2 * a; } else if (t === 3) { a = 45; b = pk([45, 90]); } else { a = pk([40, 50, 65, 35]); b = pk([70, 75, 85, 55].filter((y) => y !== a && 180 - a - y !== a && 180 - a - y !== y && a + y !== 90 && 180 - a - y !== 90)); if (b === undefined) return null; }
const c = 180 - a - b, A = [a, b, c], rect = A.includes(90), iso = new Set(A).size < 3, eq = new Set(A).size === 1, nat = eq ? "équilatéral" : rect && iso ? "rectangle et isocèle" : rect ? "rectangle" : iso ? "isocèle" : "quelconque";
return choose("Dans un triangle, deux angles mesurent " + M(a + "°") + " et " + M(b + "°") + ". Quelle est la nature la plus précise de ce triangle ?", ["isocèle", "rectangle", "rectangle et isocèle", "équilatéral", "quelconque"].map((o) => [o, o === nat, "Calcule d'abord le troisième angle : " + M("180° - " + a + "° - " + b + "° = " + c + "°") + "."]),
"Troisième angle : " + M("180° - " + a + "° - " + b + "° = " + c + "°") + ". Angles " + M(A.join("°,\\ ") + "°") + " : triangle " + nat + ".", "nature-triangle"); };
const eqSomme = () => { const [a, b] = sh([30, 45, 60]).slice(0, 2), v = a + b;
return V("On accole, sans qu'ils se chevauchent, l'angle de " + M(a + "°") + " d'une équerre et l'angle de " + M(b + "°") + " d'une autre équerre (un côté commun). Quel angle obtient-on (en degrés) ?", v, M(a + "° + " + b + "° = " + v + "°") + ".", "equerre-somme", [], [TR(Math.abs(a - b), "Les angles sont accolés : on ajoute."), TR(180 - v, "On ne cherche pas le supplémentaire.")]); };
const eqDiff = () => { const [b, a] = pk([[30, 45], [45, 60], [30, 60], [30, 90], [45, 90], [60, 90]]), v = a - b;
return V("On pose l'angle de " + M(b + "°") + " d'une équerre sur l'angle de " + M(a + "°") + " d'une autre équerre, sommets et un côté communs. Quel angle reste-t-il entre les deux autres côtés (en degrés) ?", v, M(a + "° - " + b + "° = " + v + "°") + ".", "equerre-diff", [], [TR(a + b, "Les angles sont superposés : on soustrait."), TR(180 - v, "On ne cherche pas le supplémentaire.")]); };
reprise("dec10"); reprise("decadd"); reprise("decprob"); reprise("fracsimp"); reprise("fractout"); reprise("proptab"); reprise("ulong"); reprise("perim"); reprise("volpave"); reprise("angtri", { 1: [natureTri], 2: [demo180, natureTri], 3: [demo180].concat(globalThis.ANG6X && globalThis.ANG6X.aligne ? [globalThis.ANG6X.aligne] : []) }, [["Démontrer la somme des angles, alignement par un angle plat", ["demo-180", "aligne"]], ["Nature d'un triangle d'après ses angles", ["nature-triangle"]]]);
reprise("multdiv", { 2: [nbDiv, multEntre], 3: [nbDiv, multEntre, memeTemps] }, [["Diviseurs, multiples communs", ["nb-diviseurs", "multiples-entre", "multiple-commun"]]]);
reprise("fracrep", { 2: [cmpFr(2)], 3: [cmpFr(3), cmpFr(2)] }, [["Comparer des fractions de dénominateurs différents", ["compare-multiple", "compare-quelconque"]]]);
reprise("fracadd", { 3: [fracQ, fracPb] });
T5.fracadd = (T6.fracadd || []).map((x, i) => (i === 1 ? [x[0] + " ; dénominateurs quelconques", x[1].concat(["quelconques5"])] : i === 2 ? [x[0], x[1].concat(["probleme5"])] : x));
reprise("fracconv", { 1: [partEnt], 2: [partEnt] });
T5.fracconv = (T6.fracconv || []).map((x, i) => (i === 0 ? [x[0] + " ; partie entière", x[1].concat(["partie-entiere"])] : x));
reprise("pct", { 1: [pct1], 2: [election, pct1], 3: [election] });
T5.pct = (T6.pct || []).map((x, i) => (i === 0 ? [x[0], x[1].concat(["pct-1-10-50"])] : i === 1 ? [x[0], x[1].concat(["election"])] : x));
reprise("prop", { 1: [recette, nuageCoef], 2: [recette, graphProp, nuageIntrus, six("prop", 2, ["unite1", "unite-prix", "robinet", "imprimante", "pommes35"])], 3: [graphProp, nuageIntrus] });
T5.prop = (T6.prop || []).map((x, i) => (i === 0 ? [x[0], x[1].concat(["recette"])] : i === 2 ? [x[0] + " (tableau, graphique, nuage de points)", x[1].concat(["graphique-prop", "nuage-*"])] : x));
reprise("uaire", { 2: [convA5], 3: [convA5] }, [["Convertir des aires (km², m², cm², mm²)", ["conv-aire5"]]]);
reprise("aire1", { 2: [aireTri(2), triRect], 3: [aireTri(3), hauteurTri, triRect] }, [["Aire d'un triangle", ["triangle5*", "triangle-rectangle", "hauteur-aire"]]], ["Aire du rectangle, côté, figures composées", "Aire d'un triangle, triangle rectangle, figures composées, périmètre puis aire", "Aire d'un triangle (décimaux), hauteur à partir de l'aire, cadre, agrandir"]);
reprise("disque", { 2: [aireDisque(2)], 3: [aireDisque(3), aireDisque(3)] }, [["Aire d'un disque (π ≈ 3,14)", ["aire-*"]]], ["Périmètre, rayon et diamètre, cercle et disque", "Aire d'un disque, périmètre, roue, couronne", "Aire d'un disque ou d'un demi-disque, tours de roue, chèvre, couronne"]);


const A6 = globalThis.ANG6X || {}, a6 = (k) => (A6[k] ? [A6[k]] : []);
reprise("angtype", { 1: [equerre, eqSomme].concat(a6("adjacentSec"), a6("quatre")), 2: [equerre, eqSomme, eqDiff].concat(a6("quatre"), a6("supRel")), 3: a6("supRel").concat(a6("quatre")) });
T5.angtype = (T6.angtype || []).map((x, i) => (i === 0 ? [x[0] + " ; angles de l'équerre", x[1].concat(["equerre", "equerre-somme", "equerre-diff"])] : x)).concat([["Angles adjacents, supplémentaires, opposés par le sommet", ["adjacent", "quatre-angles", "sup-relation"]]]);
reprise("symax"); reprise("echelle6"); reprise("proba6");

const yoRel = (n, given, op, lo, hi, ctx) => () => YOHAKU({ n, op, given, ctx, val: () => { let x; do x = ri(-hi, hi); while (Math.abs(x) < lo); return x; }, ok: (vs) => vs.filter((x) => x < 0).length >= 2 && vs.some((x) => x > 0) });
globalThis.YOREL = yoRel;
const sixNoYo = (lv) => () => { for (let t = 0; t < 40; t++) { const q = NOFR6("automat", lv); if (q && !/^yohaku/.test(q.ctx || "")) return q; } return null; };
reprise("automat", { 1: [sixNoYo(2), sixNoYo(2), sixNoYo(2), yoRel(2, 1, "+", 1, 15, "yohaku-relatifs")], 2: [sixNoYo(3), sixNoYo(3), sixNoYo(3), yoRel(3, 5, "+", 1, 12, "yohaku-relatifs")], 3: [sixNoYo(3), sixNoYo(3), sixNoYo(3), yoRel(3, 4, "+", 1, 20, "yohaku-relatifs")] },
[["Grilles Yohaku de nombres relatifs (sommes)", ["yohaku-relatifs"]]]);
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

const somProd5x = () => { const a = ri(2, 9), b = ri(2, 9), c = ri(2, 9), t = pk([0, 1, 2, 3]);
const [e, prod, last] = [[a + " \\times (" + b + " + " + c + ")", true, "la multiplication par " + a], [a + " \\times " + b + " + " + c, false, "l'addition de " + c], ["(" + a + " + " + b + ") \\times " + c, true, "la multiplication par " + c], [a + " + " + b + " \\times " + c, false, "l'addition de " + a]][t];
return choose("L'expression " + M(e) + " est-elle une somme ou un produit ?", [["une somme", !prod, "Cherche la DERNIÈRE opération à effectuer."], ["un produit", prod, "Cherche la DERNIÈRE opération à effectuer."]],
"La dernière opération effectuée est " + last + " : c'est " + (prod ? "un produit" : "une somme") + ".", "somme-ou-produit"); };
add("prio", 1, [old("prio", 1, ["pm"]), old("prio", 1, ["div"]), old("prio", 1, ["2prod"]), old("prio", 1, ["achat", "piscine", "taxi"]), old("prio", 2, ["paren"]), somProd5x]);
add("prio", 2, [old("prio", 2, ["paren"]), old("prio", 2, ["crochet"]), old("prio", 2, ["barre"]), old("prio", 2, ["erreur"]), ligne2]);
add("prio", 3, [old("prio", 3, ["crochet3"]), carre5, ligne3, old("prio", 2, ["erreur"]), old("prio", 2, ["barre"])]);
T5.prio = [["Priorités : × et ÷ avant + et −, carrés", ["pm", "div", "2prod", "carre5", "somme-ou-produit"]], ["Parenthèses, crochets, trait de fraction", ["paren", "crochet*", "barre"]], ["Traduire un problème en une seule expression", ["achat", "piscine", "taxi", "ligne*"]], ["Repérer une erreur de priorité", ["erreur"]]];
C5.prio = ["× avant +, ÷ avant −, deux produits, problème en une ligne, parenthèses", "Parenthèses, crochets, trait de fraction, erreur, monnaie rendue", "Crochets emboîtés, carrés, coût partagé, erreur, trait de fraction"];


const ranger5 = (lv) => () => { const xs = new Set(); while (xs.size < 5) xs.add(lv === 2 ? ri(-15, 15) / 2 : ri(-60, 60) / 10); const L = [...xs], S = L.slice().sort((a, b) => a - b), k = ri(1, 4);
return V("Range dans l'ordre croissant : " + L.map((x) => M(N(x))).join(" ; ") + ". Quel nombre est en " + (k + 1) + "e position ?", S[k], "Ordre croissant : " + S.map((x) => M(N(x))).join(" < ") + ".", lv === 2 ? "ranger5" : "ranger5-dec", [GR("Le plus petit ?", S[0], M(N(S[0])) + ".")], [TR(S[4 - k], "Croissant : du plus petit au plus grand ; parmi les négatifs, le plus petit est le plus éloigné de 0.")].filter((t) => t.v !== S[k])); };
const entreDec = () => { const a = -(ri(15, 89) / 10), b = ri(11, 79) / 10; if (a % 1 === 0 || b % 1 === 0) return null; const v = Math.floor(b) - Math.ceil(a) + 1;
return V("Combien de nombres entiers relatifs sont compris entre " + M(N(a)) + " et " + M(N(b)) + " ?", v, "Ce sont les entiers de " + M(Math.ceil(a)) + " à " + M(Math.floor(b)) + " : " + M(Math.floor(b) + " - (" + Math.ceil(a) + ") + 1 = " + v) + " (zéro compris).", "entre-dec", [GR("Plus petit entier supérieur à " + M(N(a)) + " ?", Math.ceil(a), M(Math.ceil(a)) + ".")], [TR(v - 1, "N'oublie pas zéro."), TR(Math.floor(b) - Math.floor(a), "Le plus petit entier compris est " + Math.ceil(a) + ".")]); };

const absOpp = () => { const a = ri(13, 89) / 10;
return V("Sur une droite graduée, les points " + M("A") + " et " + M("B") + " ont des abscisses opposées et " + M("AB = " + N(2 * a)) + ". Le point " + M("A") + " est à gauche de zéro. Quelle est son abscisse ?", -a,
"Deux nombres opposés sont à la même distance de zéro : " + M(N(2 * a) + " \\div 2 = " + N(a)) + ", donc " + M("A") + " a pour abscisse " + M(N(-a)) + " (et " + M("B") + ", " + M(N(a)) + ").", "abscisses-opposees",
[GR("À quelle distance de zéro est chacun des deux points ?", a, M(N(2 * a) + " \\div 2 = " + N(a)) + ".")], [TR(a, "A est à gauche de zéro : son abscisse est négative."), TR(-2 * a, "Les deux points sont de part et d'autre de zéro : chacun en est à la moitié de AB.")]); };
const plusLoin = () => { const m = ri(41, 95) / 10, L = sh([-m, r6(m - ri(2, 9) / 10), -r6(m - ri(11, 25) / 10), r6(ri(5, 30) / 10)]); if (new Set(L.map(Math.abs)).size < 4) return null;
return V("Parmi ces nombres, lequel est le plus éloigné de zéro : " + L.map((x) => M(N(x))).join(" ; ") + " ?", -m, "Distances à zéro : " + L.map((x) => M(N(Math.abs(x)))).join(" ; ") + ". La plus grande est " + M(N(m)) + ", pour " + M(N(-m)) + ".", "plus-loin-zero", [],
[TR(Math.max(...L), "C'est le plus GRAND nombre ; on cherche le plus éloigné de zéro (la distance ne tient pas compte du signe)."), TR(m, "Le nombre est négatif : garde son signe.")]); };
const pairesOpp = () => { const k = ri(1, 3), base = sh([2, 3, 4, 5, 6, 7, 8, 9, 11, 12]), L = []; for (let i = 0; i < k; i++) L.push(base[i], -base[i]);
for (let i = k; i < 6; i++) L.push(pk([1, -1]) * base[i]); const T = sh(L); if (new Set(T).size < T.length) return null;
return V("Combien de paires de nombres opposés y a-t-il dans cette liste : " + T.map((x) => M(N(x))).join(" ; ") + " ?", k, "Deux nombres opposés ont la même distance à zéro et des signes contraires : " + base.slice(0, k).map((x) => M(N(-x)) + " et " + M(N(x))).join(", ") + ".", "paires-opposees", [],
[TR(T.filter((x) => x < 0).length, "On ne compte pas les négatifs : on cherche des paires comme −3 et 3."), TR(2 * k, "On compte les PAIRES (deux nombres = une paire).")]); };
const comptSigne = () => { const L = sh([0, -ri(1, 9), -ri(11, 40) / 10, ri(1, 9), ri(11, 40) / 10, -ri(10, 30), pk([ri(10, 30), -ri(1, 9) / 10])]), neg = L.filter((x) => x < 0).length, pos = L.filter((x) => x >= 0).length, t = R.rand() < 0.5;
return t ? V("Combien de ces nombres sont strictement négatifs : " + L.map((x) => M(N(x))).join(" ; ") + " ?", neg, "Strictement négatifs (plus petits que 0) : " + L.filter((x) => x < 0).map((x) => M(N(x))).join(" ; ") + ". 0 n'est pas strictement négatif.", "compte-negatifs", [], [TR(neg + 1, "0 n'est pas STRICTEMENT négatif.")])
: V("Combien de ces nombres sont positifs : " + L.map((x) => M(N(x))).join(" ; ") + " ?", pos, "Positifs (plus grands que 0 ou égaux à 0) : " + L.filter((x) => x >= 0).map((x) => M(N(x))).join(" ; ") + ". 0 est à la fois positif et négatif.", "compte-positifs", [], [TR(pos - 1, "0 est positif (et négatif) : il compte.")]); };
const vocabSigne = () => { const V0 = [["0 est à la fois positif et négatif.", true], ["Tout nombre négatif est plus petit que tout nombre positif.", true], [M(N(-ri(2, 9))) + " est strictement négatif.", true]], F0 = [["0 est strictement positif.", "0 n'est pas strictement positif : il est positif ET négatif."], ["Un nombre négatif est toujours plus petit que " + M(N(-1)) + ".", "Contre-exemple : " + M("-0{,}5") + " est négatif et plus grand que " + M("-1") + "."], [M("-3") + " est plus grand que " + M("-2") + ".", "Sur la droite graduée, " + M("-3") + " est à gauche de " + M("-2") + "."], [M("-0{,}5") + " est positif.", "Il a le signe moins : il est négatif."], ["Le plus petit nombre positif est 1.", "0, 0,5, 0,1… sont positifs et plus petits que 1."]];
const ok = pk(V0), fx = sh(F0).slice(0, 3);
return choose("Laquelle de ces phrases est vraie ?", sh([[ok[0], true, ""]].concat(fx.map((f) => [f[0], false, f[1]]))), "Vraie : « " + ok[0] + " »", "vocab-signe"); };
add("relrep", 1, [gen("relrep", 1, "plus-grand", /plus grand de ces/), old("relrep", 1, ["v27-releves"]), old("relrep", 1, ["v27-voisin"]), old("relrep", 1, ["v27-entre"]), old("relrep", 2, ["v27-rel-gauche"]), plusLoin, comptSigne, pairesOpp]);
add("relrep", 2, [old("relrep", 2, ["v27-rel-gauche"]), old("relrep", 2, ["v27-rel-alti"]), oldRe("relrep", 2, /monté|baissé/, "monte"), gen("relrep", 2, "distance", /distance/), ranger5(2), absOpp, vocabSigne, pairesOpp]);
add("relrep", 3, [gen("relrep", 3, "milieu", /égale distance/), old("relrep", 3, ["v27-rel-plongeurs"]), old("relrep", 3, ["v27-rel-tiers"]), ranger5(3), entreDec, absOpp]);
T5.relrep = [["Comparer, ranger des relatifs", ["plus-grand", "v27-releves", "ranger5*"]], ["Opposé, distance à zéro, signe (strictement positif, négatif)", ["abscisses-opposees", "plus-loin-zero", "paires-opposees", "compte-*", "vocab-signe"]], ["Repérer sur une droite graduée (abscisse, distance, milieu)", ["v27-rel-gauche", "distance", "milieu", "v27-rel-plongeurs", "v27-rel-tiers"]], ["Entiers relatifs : voisins, entiers compris entre deux nombres", ["v27-voisin", "v27-entre", "entre-dec"]], ["Relatifs en situation (températures, altitudes)", ["v27-rel-alti", "monte"]]];
C5.relrep = ["Plus grand, relevés, entier voisin, entiers compris, abscisse", "Abscisse, altitudes, écart de température, distance, ranger", "Milieu, plongeurs, partage en trois, ranger des décimaux, entiers compris"];


const trouRel = () => { const a = -(ri(11, 95) / 10), v = ri(-80, 80) / 10, b = r6(a + v); if (v === 0) return null;
return V("Complète : " + M("(" + N(a) + ") + \\ldots = " + (b < 0 ? "(" + N(b) + ")" : N(b))) + ".", v, "Le nombre cherché est " + M(N(b) + " - (" + N(a) + ") = " + N(v)) + " (pour compléter une addition, on soustrait).", "trou-rel", [], [TR(r6(b + a), "On soustrait " + N(a).replace("{,}", ",") + " : soustraire un négatif, c'est ajouter son opposé.")].filter((t) => t.v !== v)); };
const decRel = () => { const a = ri(-90, 90) / 10, b = ri(-90, 90) / 10; if (!a || !b || (a > 0 && b > 0)) return null; const P = (x) => (x < 0 ? "(" + N(x) + ")" : N(x)), v = r6(a - b);
return V("Calcule : " + M(P(a) + " - " + P(b)) + ".", v, "Soustraire, c'est ajouter l'opposé : " + M(P(a) + " - " + P(b) + " = " + P(a) + " + " + P(-b) + " = " + N(v)) + ".", "dec-rel", [GR("Opposé de " + M(N(b)) + " ?", -b, M(N(-b)) + ".")], [TR(r6(a + b), "On ajoute l'OPPOSÉ de " + N(b).replace("{,}", ",") + ".")].filter((t) => t.v !== v)); };

const pyrRel5x = () => { const NP = (v) => (v < 0 ? "(" + N(v) + ")" : N(v)); const b = [ri(-12, 12), ri(-12, 12), ri(-12, 12)]; if (b.filter((x) => x < 0).length < 1 || b.includes(0)) return null; const m = [b[0] + b[1], b[1] + b[2]], t = m[0] + m[1];
return V("Dans une pyramide de nombres, chaque brique est la somme des deux briques posées juste en dessous. La rangée du bas est " + b.map((x) => M(N(x))).join(" ; ") + ". Quel nombre est au sommet ?", t,
"Rangée du milieu : " + M(NP(b[0]) + " + " + NP(b[1]) + " = " + N(m[0])) + " et " + M(NP(b[1]) + " + " + NP(b[2]) + " = " + N(m[1])) + " ; sommet : " + M(NP(m[0]) + " + " + NP(m[1]) + " = " + N(t)) + ".", "pyramide-relatifs",
[GR("Première brique du milieu : " + M(NP(b[0]) + " + " + NP(b[1])) + " = ?", m[0], M(N(m[0])) + ".")], [TR(b[0] + b[1] + b[2], "Le nombre du milieu de la base compte deux fois."), TR(-t, "Attention aux signes.")]); };
add("reladd", 1, [old("reladd", 1, ["signes-contraires", "meme-signe"]), old("reladd", 1, ["droite"]), old("reladd", 1, ["compte", "ascenseur"]), old("reladd", 2, ["moins-positif"]), pyrRel5x]);
add("reladd", 2, [old("reladd", 2, ["moins-negatif", "moins-positif"]), old("reladd", 2, ["erreur"]), old("reladd", 2, ["ecart-temperature", "ecart-altitude"]), old("reladd", 2, ["temperature", "plongeur"]), old("reladd", 3, ["regrouper"])]);
add("reladd", 3, [old("reladd", 3, ["opposes"]), old("reladd", 3, ["solde"]), old("reladd", 3, ["regrouper"]), trouRel, decRel]);
T5.reladd = [["Additionner deux relatifs", ["signes-contraires", "meme-signe", "droite", "trou-rel"]], ["Soustraire un relatif (ajouter l'opposé)", ["moins-*", "erreur", "dec-rel"]], ["Problèmes (températures, altitudes, comptes)", ["compte", "ascenseur", "plongeur", "temperature", "ecart-*", "solde"]], ["Sommes de plusieurs relatifs", ["opposes", "regrouper", "pyramide-relatifs"]]];
C5.reladd = ["Signes contraires ou même signe, droite graduée, compte, soustraire un positif", "Soustraire un négatif, erreur, écarts, température, regrouper", "Termes opposés, solde, regrouper, addition à trou, décimaux relatifs"];


const PR = (x) => (x < 0 ? "(" + N(x) + ")" : "(+" + N(x) + ")");
const sansPar = (lv) => () => { const n = lv === 1 ? 3 : lv === 2 ? 4 : 5, xs = Array.from({ length: n }, () => (lv === 3 ? ri(-95, 95) / 10 : ri(-12, 12))).filter((x) => x), sg = xs.map((_, i) => (i === 0 ? 1 : pk([1, -1]))); if (xs.length < n) return null;
const e = xs.map((x, i) => (i === 0 ? PR(x) : (sg[i] > 0 ? " + " : " - ") + PR(x))).join(""), v = r6(xs.reduce((a, x, i) => a + sg[i] * x, 0)), simp = xs.map((x, i) => { const y = sg[i] * x; return i === 0 ? N(y) : (y < 0 ? " - " + N(-y) : " + " + N(y)); }).join("");
return V("Écris sans parenthèses, puis calcule : " + M(e) + ".", v, "Sans parenthèses : " + M(simp) + " ; on regroupe : " + M("= " + N(v)) + ".", lv === 3 ? "sans-par-dec" : "sans-par", [GR("Somme des termes positifs, une fois les parenthèses supprimées ?", r6(xs.reduce((a, x, i) => a + (sg[i] * x > 0 ? sg[i] * x : 0), 0)), "On regroupe les positifs.")], [TR(r6(xs.reduce((a, x) => a + x, 0)), "Un « − » devant une parenthèse change le signe du nombre : −(−3) = +3.")].filter((t) => t.v !== v)); };
const utile = () => { const a = ri(2, 9), b = ri(2, 9), c = ri(2, 9), L = sh([["(" + a + " + " + b + ") \\times " + c, false, "Sans parenthèses, on calculerait " + b + " × " + c + " d'abord."], [a + " + (" + b + " \\times " + c + ")", true], ["(" + (a + 10) + " - " + b + ") - " + c, true], [(a + 10) + " - (" + b + " + " + c + ")", false, "Sans parenthèses, on retirerait " + b + " puis on AJOUTERAIT " + c + "."]]).slice(0, 3); if (!L.some((x) => x[1])) return null; const one = L.filter((x) => x[1]); if (one.length !== 1) return null;
return choose("Dans lequel de ces calculs peut-on enlever les parenthèses sans changer le résultat ?", L.map((x) => [M(x[0]), x[1], x[2]]), "Les parenthèses sont inutiles quand elles entourent un calcul déjà prioritaire ou une suite d'additions au début.", "utile"); };
const erreurPar = () => { const a = ri(3, 12), b = ri(2, 9), c = ri(2, 9), v = a - b + c;
return V("Lou écrit : « " + M(a + " - (" + b + " - " + c + ") = " + a + " - " + b + " - " + c + " = " + (a - b - c)) + " ». Trouve l'erreur, puis calcule correctement.", v, "Le « − » devant la parenthèse change le signe de chaque terme : " + M(a + " - (" + b + " - " + c + ") = " + a + " - " + b + " + " + c + " = " + v) + ".", "erreur5", [], [TR(a - b - c, "C'est le résultat de Lou ; −(" + b + " − " + c + ") = −" + b + " + " + c + ".")]); };

const signeSomme5x = () => { const a = ri(11, 99) / 10, b = ri(11, 99) / 10; if (Math.abs(a - b) < 0.5) return null; const s = pk([1, -1]), x = s * a, y = -s * b, pos = x + y > 0;
const E = N(x) + (y < 0 ? " + (" + N(y) + ")" : " + " + N(y));
return choose("Sans calculer, la somme " + M(E) + " est-elle positive ou négative ?", [["positive", pos, "Compare les distances à zéro : c'est le nombre le plus éloigné de zéro qui donne son signe."], ["négative", !pos, "Compare les distances à zéro : c'est le nombre le plus éloigné de zéro qui donne son signe."]],
"Les deux nombres sont de signes contraires ; le plus éloigné de zéro est " + M(N(Math.abs(x) > Math.abs(y) ? x : y)) + ", donc la somme est " + (pos ? "positive" : "négative") + " (elle vaut " + M(N(r6(x + y))) + ").", "signe-somme"); };
const carreCoef5x = () => { const a = ri(2, 5), x = ri(3, 7), v = a * x * x;
return V("Calcule " + M(a + "x^2") + " pour " + M("x = " + x) + ".", v, M(a + "x^2") + " signifie " + M(a + " \\times x \\times x") + " : " + M(a + " \\times " + x + "^2 = " + a + " \\times " + x * x + " = " + v) + ".", "carre-coef",
[GR(M(x + "^2") + " = ?", x * x, M(x * x) + ".")], [TR((a * x) * (a * x), "Le carré ne porte que sur x, pas sur " + a + "x."), TR(a * x * 2, "x² = x × x, pas x × 2.")].filter((t) => t.v !== v)); };
add("parenth", 1, [sansPar(1), sansPar(1), utile, erreurPar, old("reladd", 3, ["regrouper"]), signeSomme5x]);
add("parenth", 2, [sansPar(2), utile, erreurPar, old("reladd", 3, ["regrouper"])]);
add("parenth", 3, [sansPar(3), sansPar(2), erreurPar, old("reladd", 3, ["opposes"]), utile]);
T5.parenth = [["Supprimer les parenthèses d'une somme de relatifs", ["sans-par*"]], ["Regrouper, termes opposés", ["regrouper", "opposes"]], ["Parenthèses utiles ou inutiles ; erreurs de signe", ["utile", "erreur5"]], ["Signe d'une somme sans calculer", ["signe-somme"]]];
C5.parenth = ["Trois relatifs sans parenthèses, parenthèses utiles, erreur de signe", "Quatre relatifs, parenthèses utiles, erreur, regrouper", "Décimaux relatifs, quatre relatifs, erreur, termes opposés, parenthèses utiles"];


const crit2510 = () => { const n = ri(1000, 99999), k = pk([2, 5, 10]);
return choose("Le nombre " + M(N(n)) + " est-il divisible par " + k + " ?", [["Oui", n % k === 0, "Regarde le chiffre des unités."], ["Non", n % k !== 0, "Le chiffre des unités est " + (n % 10) + "."]], "Divisible par " + k + " : chiffre des unités " + (k === 2 ? "pair" : k === 5 ? "0 ou 5" : "0") + " ; ici " + (n % 10) + ".", "crit-2-5-10"); };
const resteCrit = (lv) => () => { const k = lv === 2 ? pk([2, 5, 10]) : pk([3, 9]), n = ri(1000, 99999), v = n % k, sd = String(n).split("").reduce((a, c) => a + +c, 0);
return V("Sans poser la division : quel est le reste de la division de " + M(N(n)) + " par " + k + " ?", v, k === 3 || k === 9 ? "Somme des chiffres : " + sd + " ; reste de " + sd + " par " + k + " : " + v + " (même reste que " + N(n).replace(/\\,/g, " ") + ")." : "Le reste se lit sur le chiffre des unités (" + (n % 10) + ") : " + v + ".", lv === 2 ? "reste-crit" : "reste-crit39", [], [TR(n % 10, "Ce n'est pas toujours le chiffre des unités.")].filter((t) => t.v !== v)); };

const procheMult5x = () => { const k = pk([3, 9]), n = ri(1000, 9999) + 0, v = n + (k - (n % k)) % k + ((n % k) === 0 ? k : 0); const sd = (x) => String(x).split("").reduce((a, b) => a + +b, 0);
return V("Quel est le plus petit nombre strictement supérieur à " + M(N(n)) + " qui est divisible par " + k + " ?", v,
"Somme des chiffres de " + M(N(v)) + " : " + M(String(v).split("").join(" + ") + " = " + sd(v)) + ", multiple de " + k + ", et aucun nombre entre " + N(n).replace(/\\,/g, " ") + " et " + N(v).replace(/\\,/g, " ") + " ne l'est.", "prochain-multiple",
[GR("Somme des chiffres de " + M(N(n)) + " ?", sd(n), M(sd(n)) + ".")], [TR(n + k, "On cherche le PREMIER multiple de " + k + " après " + n + " : teste les nombres suivants un par un."), TR(v - k, "Ce nombre n'est pas strictement supérieur ou pas divisible par " + k + ".")].filter((t) => t.v !== v)); };
add("divcrit", 1, [crit2510, old("divcrit", 1, ["lequel-3", "lequel-9"]), old("divcrit", 1, ["chiffre-3", "chiffre-9"]), old("divcrit", 1, ["combien-crit"]), procheMult5x]);
add("divcrit", 2, [old("divcrit", 2, ["chiffre-6"]), old("divcrit", 2, ["compte-6", "compte-15"]), old("divcrit", 2, ["plus-petit-30", "plus-petit-18", "plus-petit-45"]), old("divcrit", 3, ["combien-chiffres-3"]), resteCrit(2)]);
add("divcrit", 3, [old("divcrit", 3, ["compte-intervalle-6", "compte-intervalle-15", "compte-intervalle-18"]), old("divcrit", 3, ["combien-chiffres-3", "combien-chiffres-9"]), old("divcrit", 2, ["plus-petit-45", "plus-petit-18"]), resteCrit(3), resteCrit(2)]);
T5.divcrit = [["Divisibilité par 2, 5 et 10", ["crit-2-5-10", "reste-crit", "prochain-multiple"]], ["Divisibilité par 3 et par 9", ["lequel-*", "chiffre-3", "chiffre-9", "combien-chiffres-*", "reste-crit39"]], ["Combiner des critères (6, 15, 18, 30, 45)", ["combien-crit", "chiffre-6", "plus-petit-*", "compte-6", "compte-15", "compte-intervalle-*"]]];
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

const cube10c = () => { const t = ri(0, 2), k = ri(12, 89) / 10, v = t === 0 ? r6(k * 1000) : t === 1 ? 900 : 1100, e = t === 0 ? N(k) + " \\times 10^3" : t === 1 ? "10^3 - 10^2" : "10^3 + 10^2";
return V("Calcule : " + M(e), v, M("10^3 = 1\\,000") + (t ? ", " + M("10^2 = 100") : "") + " : " + M(e + " = " + N(v)) + ".", "cube10-calcul", [GR("Que vaut " + M("10^3") + " ?", 1000, M("10 \\times 10 \\times 10 = 1\\,000") + ".")], [TR(t === 0 ? r6(k * 30) : t === 1 ? 10 : 50, "10³ n'est pas 10 × 3 : c'est 10 × 10 × 10."), TR(t === 0 ? r6(k * 100) : t === 1 ? 990 : 1010, "10³ = 1 000.")]); };
const cube10v = () => { const t = R.rand() < 0.5, k = ri(12, 95) / 10, v = r6(k * 1000);
return V(t ? "Un cube de 1 m d'arête contient " + M("10^3") + " cubes de 1 dm d'arête. Combien de dm³ y a-t-il dans " + M(N(k)) + " m³ ?" : "Un cube de 1 dm d'arête contient " + M("10^3") + " cubes de 1 cm d'arête. Combien de cm³ y a-t-il dans " + M(N(k)) + " dm³ ?", v,
M("10^3 = 1\\,000") + " : " + M(N(k) + " \\times 1\\,000 = " + N(v)) + (t ? " dm³." : " cm³."), "cube10-volume", [GR("Que vaut " + M("10^3") + " ?", 1000, M("10 \\times 10 \\times 10 = 1\\,000") + ".")], [TR(r6(k * 100), "10 × 10 × 10 = 1 000, pas 100."), TR(r6(k * 30), "10³ n'est pas 10 × 3.")]); };
add("pow9", 1, [gen("pow9", 1, "carre-cube"), carreTable, cube10, ecrirePuiss(1), expr1]);
add("pow9", 2, [old("pow9", 2, ["erreur"]), gen("pow9", 3, "expr-puiss"), ecrirePuiss(2), cube10, carreTable, cube10c, cube10v]);
add("pow9", 3, [gen("pow9", 3, "expr-puiss"), exprLettre, carreCube, ecrirePuiss(2), old("pow9", 2, ["erreur"]), cube10v]);
T5.pow9 = [["Carrés et cubes ; 10³", ["carre-cube", "carre-table", "cube-table", "cube10*", "cube-volume", "carre-cube2"]], ["Écrire un nombre comme un carré ou un cube", ["ecrire-puissance*"]], ["Expressions avec des puissances (priorités, lettre)", ["expr-puiss", "erreur", "expr-lettre", "expr1"]]];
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

const pourQuelle5x = () => { const x = ri(2, 9), a = ri(3, 6), c = ri(1, a - 1), b = ri(1, 9), d = (a - c) * x + b, lhs = (c === 1 ? "" : c) + "x + " + d;
const cand = [...new Set([x, x + 1, x - 1, d - b, x + 2].filter((v) => v > 0 && v !== x))].slice(0, 2); if (cand.length < 2) return null;
return choose("Pour quelle valeur de " + M("x") + " l'égalité " + M(a + "x + " + b + " = " + lhs) + " est-elle vraie ?", sh([[M("x = " + x), true]].concat(cand.map((v) => [M("x = " + v), false, "Remplace x par " + v + " dans les deux membres : les résultats sont différents."]))),
"Pour " + M("x = " + x) + " : " + M(a + " \\times " + x + " + " + b + " = " + (a * x + b)) + " et " + M((c === 1 ? "" : c + " \\times ") + x + " + " + d + " = " + (c * x + d)) + " : les deux membres sont égaux.", "pour-quelle-valeur"); };
const phraseChoix5x = () => { const b = ri(2, 9), t = pk([0, 1, 2, 3]);
const P = ["le double de " + M("x") + ", augmenté de " + b, "le double de la somme de " + M("x") + " et de " + b, "le carré de " + M("x") + ", augmenté de " + b, "le carré de la somme de " + M("x") + " et de " + b];
const E = ["2x + " + b, "2(x + " + b + ")", "x^2 + " + b, "(x + " + b + ")^2"];
return choose("Quelle expression traduit la phrase : « " + P[t] + " » ?", sh(E.map((e, i) => [M(e), i === t, "Repère la dernière opération de la phrase : « augmenté de » termine par une somme ; « le double de la somme », « le carré de la somme » terminent par un produit ou un carré (parenthèses)."])),
"« " + P[t] + " » s'écrit " + M(E[t]) + (t % 2 ? " : la somme est calculée d'abord, d'où les parenthèses." : " : on calcule d'abord " + (t ? "le carré" : "le double") + ", puis on ajoute " + b + "."), "phrase-choix"); };
add("structexpr", 1, [old("structexpr", 1, ["compter"]), termeVal, natureLit(1), old("structexpr", 3, ["phrase"]), phraseChoix5x]);
add("structexpr", 2, [old("structexpr", 2, ["terme"]), old("structexpr", 2, ["facteur"]), natureLit(2), old("structexpr", 3, ["phrase"])]);
add("structexpr", 3, [old("structexpr", 3, ["commun2", "commun-carre"]), old("structexpr", 3, ["phrase"]), natureLit(2), old("structexpr", 2, ["terme", "facteur"])]);
T5.structexpr = [["Somme ou produit : la dernière opération", ["nature-expr*"]], ["Termes, facteurs, coefficients", ["compter", "terme-valeur", "terme", "facteur"]], ["Écrire une expression à partir d'une phrase", ["phrase", "phrase-choix"]], ["Repérer un facteur commun", ["commun*"]]];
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
add("valnum", 1, [old("valnum", 1, ["perim", "aire"]), subst1(1), subst2(1), formulePrix, carreCoef5x]);
add("valnum", 2, [old("valnum", 2, ["trapeze"]), old("valnum", 2, ["dec"]), subst1(2), subst2(2), formulePrix]);
add("valnum", 3, [substCarre, subst2(3), formulePrix, old("valnum", 2, ["dec"]), old("valnum", 2, ["trapeze"])]);
T5.valnum = [["Remplacer une lettre par un nombre", ["subst1", "subst-dec", "dec", "subst-carre", "carre-coef"]], ["Utiliser une formule (périmètre, aire, prix, température)", ["perim", "aire", "trapeze", "formule-prix"]], ["Expressions à deux lettres", ["subst2"]]];
C5.valnum = ["Formule du périmètre ou de l'aire, 3x + 5 pour x entier, deux lettres, formule de prix", "Aire d'un trapèze, carré pour x décimal, x décimal, deux lettres décimales, formule", "ax² − bx + c, carrés à deux lettres, formule, x décimal, trapèze"];


const testEg = (lv) => () => { const x = lv === 1 ? ri(2, 9) : lv === 2 ? ri(11, 49) / 10 : ri(2, 6), a = ri(2, 7), b = ri(1, 12), c = ri(2, 9), vrai = R.rand() < 0.5; if (c === a) return null;
let L, Rr, d; if (lv < 3) { d = r6(a * x + b - c * x); if (!vrai) d = r6(d + pk([1, 2, -1])); L = a + "x + " + N(b); Rr = c + "x" + (d >= 0 ? " + " + N(d) : " - " + N(-d)); }
else { d = r6(x * x + b - a * x); if (!vrai) d = r6(d + pk([1, 3])); L = "x^2 + " + b; Rr = a + "x" + (d >= 0 ? " + " + N(d) : " - " + N(-d)); }
const gv = lv < 3 ? r6(a * x + b) : x * x + b, dv = lv < 3 ? r6(c * x + d) : r6(a * x + d), ok = Math.abs(gv - dv) < 1e-9;
return choose("L'égalité " + M(L + " = " + Rr) + " est-elle vraie pour " + M("x = " + N(x)) + " ?", [["Oui", ok, "Calcule chaque membre."], ["Non", !ok, "Les deux membres valent " + N(gv).replace("{,}", ",") + "."]], "Membre de gauche : " + M(N(gv)) + " ; membre de droite : " + M(N(dv)) + " : " + (ok ? "l'égalité est vraie." : "elle est fausse pour cette valeur."), lv === 1 ? "test-egalite" : lv === 2 ? "test-egalite-dec" : "test-egalite-carre"); };
const contreEx = () => { const t = pk([["Le double d'un nombre est toujours plus grand que ce nombre.", [0, 1, 3], 0, "Pour 0 : 2 × 0 = 0, qui n'est pas plus grand que 0."], ["Le carré d'un nombre est toujours plus grand que ce nombre.", [0.5, 2, 3], 0.5, "Pour 0,5 : 0,5 × 0,5 = 0,25, plus petit que 0,5."], ["Un nombre multiplié par lui-même donne toujours un nombre pair.", [2, 3, 4], 3, "Pour 3 : 3 × 3 = 9, qui est impair."], ["La somme de deux nombres impairs est toujours impaire.", [1, 3, 5], null, ""]]);
if (t[2] === null) return null;
return V("Paul affirme : « " + t[0] + " » Lequel de ces nombres est un contre-exemple : " + t[1].map((x) => M(N(x))).join(" ; ") + " ?", t[2], t[3] + " Un seul contre-exemple suffit à prouver que l'affirmation est fausse.", "contre-exemple", [], t[1].filter((x) => x !== t[2]).map((x) => TR(x, "Pour " + String(x).replace(".", ",") + ", l'affirmation est vraie : ce n'est pas un contre-exemple."))); };
add("eqverif", 1, [gen("eqverif", 1, "parmi"), () => pk([testEg(1), testEg(2)])(), contreEx, pourQuelle5x]);
add("eqverif", 2, [testEg(2), old("eqverif", 3, ["v27-ver-seul"]), gen("eqverif", 1, "parmi"), contreEx, gen("eqverif", 3, "combien-sol")]);
add("eqverif", 3, [gen("eqverif", 3, "combien-sol"), old("eqverif", 3, ["v27-ver-seul"]), testEg(3), contreEx]);
T5.eqverif = [["Tester une égalité pour une valeur", ["test-egalite*"]], ["Trouver une solution parmi plusieurs nombres", ["parmi", "v27-ver-seul", "combien-sol", "pour-quelle-valeur"]], ["Égalité toujours vraie ? contre-exemple", ["contre-exemple"]]];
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

const prodDecomp = () => { const n = pk([24, 30, 36, 40, 42, 48, 60, 72, 64, 90]), P = []; for (let a = 2; a * a <= n; a++) if (n % a === 0) P.push([a, n / a]); const v = P.length, D = []; for (let k = 1; k <= n; k++) if (n % k === 0) D.push(k);
return V("De combien de façons peut-on écrire " + M(n) + " comme produit de deux nombres entiers plus grands que 1 ? (deux produits qui ne diffèrent que par l'ordre comptent une seule fois)", v,
P.map((x) => M(n + " = " + x[0] + " \\times " + x[1])).join(" ; ") + " : " + v + " façons.", "produit-decomp", [GR("Quels sont les diviseurs de " + M(n) + " ? Combien y en a-t-il ?", D.length, D.join(", ") + " : " + D.length + " diviseurs.")],
[TR(D.length, "On ne compte pas les diviseurs, mais les PRODUITS de deux facteurs (1 exclu)."), TR(2 * v - (P.some((x) => x[0] === x[1]) ? 1 : 0), "a × b et b × a ne comptent qu'une fois."), TR(v + 1, "1 × " + n + " ne compte pas : les facteurs sont plus grands que 1.")]); };
add("factor", 1, [prodTables(1), factK(1), factCalc(1), facteurCommun, old("factor", 1, ["nombre"])]);
add("factor", 2, [prodTables(2), factK(2), factCalc(2), old("factor", 1, ["nombre"]), prodDecomp]);
add("factor", 3, [factK(2), facteurCommun, factCalc(3), prodTables(2), old("factor", 1, ["nombre"]), prodDecomp]);
T5.factor = [["Écrire un entier comme produit (tables)", ["produit-tables*", "produit-decomp"]], ["Factoriser ka + kb (facteur numérique)", ["nombre", "factor-k*", "facteur-commun"]], ["Calcul astucieux par factorisation", ["factor-calc*"]]];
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

const aPlus5x = () => { const k = pk([2, 3, 4, 5]), a = ri(3, 15), d = pk([1, 2, -1, 10]), L = pk(["a", "n", "x"]);
return V("On sait que " + M(k + L + " = " + k * a) + ". Que vaut " + M(L + (d > 0 ? " + " + d : " - " + -d)) + " ?", a + d, M(L + " = " + k * a + " \\div " + k + " = " + a) + ", donc " + M(L + (d > 0 ? " + " + d : " - " + -d) + " = " + (a + d)) + ".", "a-plus-1",
[GR("Que vaut " + M(L) + " ?", a, M(a) + ".")], [TR(k * a + d, "Calcule d'abord " + L + " : " + k + L + " signifie " + k + " × " + L + "."), TR(a, "On demande " + L + (d > 0 ? " + " + d : " − " + -d) + ", pas " + L + ".")]); };

const quotDec = () => { const b = pk([2, 4, 5, 8, 20, 25]), a = ri(1, 3 * b); if (a % b === 0 || gcd(a, b) > 1) return null; const v = r6(a / b); if (v === a || v === b) return null;
return V("Quel nombre, multiplié par " + M(b) + ", donne " + M(a) + " ? Écris-le en nombre décimal.", v, "C'est le quotient " + M(Fr(a, b) + " = " + a + " \\div " + b + " = " + N(v)) + " (vérifie : " + M(b + " \\times " + N(v) + " = " + a) + ").", "quotient-decimal",
[GR("Écris ce nombre sous forme de fraction.", a / b, M(Fr(a, b)) + ".")], [TR(r6(b / a), "C'est " + a + " ÷ " + b + ", pas " + b + " ÷ " + a + "."), TR(a * b, "On cherche le nombre qui, MULTIPLIÉ par " + b + ", donne " + a + ".")]); };
add("eq1", 1, [eqAdd(1), eqMul(1), eqPb(1), eqQuot, aPlus5x, quotDec]);
add("eq1", 2, [eqAdd(2), eqMul(2), eqQuot, eqPb(2), quotDec]);
add("eq1", 3, [eqMul(3), eqFr, eqQuot, eqPb(2), eqAdd(2)]);
T5.eq1 = [["Équations x + b = c, x − b = c (opération inverse)", ["eq-add*", "eq-fraction", "a-plus-1"]], ["Équations ax = c (diviser), nombre quotient", ["eq-mul*", "eq-quot", "quotient-decimal"]], ["Modéliser un problème par une équation", ["eq-pb*"]]];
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

const paraDef = () => { const D = pk([["un quadrilatère dont les côtés opposés sont parallèles deux à deux", "parallélogramme"], ["un quadrilatère qui a quatre angles droits", "rectangle"], ["un quadrilatère qui a quatre côtés de même longueur", "losange"], ["un quadrilatère dont les côtés opposés sont parallèles deux à deux et qui a un angle droit", "rectangle"], ["un quadrilatère qui a quatre angles droits et quatre côtés de même longueur", "carré"]]);
return choose("Par définition, " + D[0] + " est :", ["parallélogramme", "rectangle", "losange", "carré", "trapèze"].map((o) => [o === "parallélogramme" ? "un parallélogramme" : "un " + o, o === D[1], o === "trapèze" ? "Un trapèze n'a que deux côtés parallèles." : "Relis la définition : quelles propriétés sont données ?"]), "C'est la définition d'un " + D[1] + ".", "para-definition"); };
add("quadri", 1, [gen("quadri", 1, "losange-perim"), paraCotes(1), paraAngle, paraDiag(1), natureQ(1), paraDef]);
add("quadri", 2, [gen("quadri", 2, "para-angles"), paraDiag(2), natureQ(2), paraCotes(2), paraDef]);
add("quadri", 3, [gen("quadri", 3, "axes-para"), gen("quadri", 2, "para-angles"), paraDiag(2), natureQ(2), paraCotes(2)]);
T5.quadri = [["Côtés et angles d'un parallélogramme", ["losange-perim", "para-cotes*", "para-angle*", "para-angles"]], ["Diagonales (se coupent en leur milieu, même longueur…)", ["para-diag", "rect-diag5"]], ["Reconnaître un parallélogramme particulier ; définitions", ["nature-quadri*", "axes-para", "para-definition"]]];
C5.quadri = ["Périmètre d'un losange, d'un parallélogramme, angles, diagonales, nature", "Angles (double du voisin), diagonales du rectangle, nature par les diagonales, côté manquant", "Axes de symétrie, angles, diagonales, nature, côté manquant"];


const paraAire = (lv) => () => { const b = lv === 1 ? ri(4, 15) : ri(31, 99) / 10, h = lv === 1 ? ri(2, 12) : ri(21, 79) / 10, o = r6(h + ri(5, 25) / 10), v = r6(b * h), piege = lv === 3;
return V("Un parallélogramme a une base de " + M(N(b) + U("cm")) + (piege ? ", un côté oblique de " + M(N(o) + U("cm")) : "") + " et une hauteur relative à cette base de " + M(N(h) + U("cm")) + ". Quelle est son aire (en cm²) ?", v, M("A = b \\times h = " + N(b) + " \\times " + N(h) + " = " + N(v)) + " cm²" + (piege ? " (le côté oblique ne sert pas)" : "") + ".", lv === 1 ? "para-aire" : lv === 2 ? "para-aire-dec" : "para-piege", [], [TR(r6((b * h) / 2), "Pas de division par 2 : c'est un parallélogramme."), TR(r6(b * o), "On multiplie la base par la HAUTEUR, pas par le côté oblique.")].filter((t) => piege || t.v !== r6(b * o))); };
const paraUnite = () => { const b = pk([1.2, 1.5, 2.4, 0.8]), h = pk([45, 60, 35, 75]), v = r6(b * 100 * h);
return V("Un parallélogramme a une base de " + M(N(b) + U("m")) + " et une hauteur de " + M(h + U("cm")) + ". Quelle est son aire (en cm²) ?", v, M(N(b)) + " m = " + M(N(r6(b * 100))) + " cm ; " + M(N(r6(b * 100)) + " \\times " + h + " = " + N(v)) + " cm².", "para-aire-unite", [GR("Base en cm ?", r6(b * 100), M(N(r6(b * 100))) + " cm.")], [TR(r6(b * h), "Convertis d'abord dans la même unité.")]); };
const paraBase = () => { const b = ri(31, 99) / 10, h = ri(2, 9), A = r6(b * h);
return V("Un parallélogramme a une aire de " + M(N(A) + U("cm") + "^2") + " et une hauteur de " + M(h + U("cm")) + ". Combien mesure la base correspondante (en cm) ?", b, M("b = A \\div h = " + N(A) + " \\div " + h + " = " + N(b)) + " cm.", "para-base", [], [TR(r6(A * h), "A = b × h, donc b = A ÷ h."), TR(r6((2 * A) / h), "Pas de division par 2 : c'est un parallélogramme.")]); };

const paraRect5x = () => { const b = ri(4, 12), h = ri(3, 9), t = pk([0, 1]);
const opts = [["L'aire du parallélogramme est plus grande", false, "Découpe un triangle du parallélogramme et recolle-le : on obtient le rectangle."], ["Les deux aires sont égales", t === 0, ""], ["L'aire du parallélogramme est plus petite", false, "Aire = base × hauteur, pour les deux figures."]];
if (t === 1) return V("Un parallélogramme a une base de " + M(b + U("cm")) + " et une hauteur relative à cette base de " + M(h + U("cm")) + ". Quelle est la longueur d'un rectangle de même aire et de largeur " + M(h + U("cm")) + " ?", b,
"Aire du parallélogramme : " + M(b + " \\times " + h + " = " + b * h) + " cm² ; longueur du rectangle : " + M(b * h + " \\div " + h + " = " + b) + " cm (même base, même hauteur).", "para-rectangle", [GR("Aire du parallélogramme (cm²) ?", b * h, M(b * h) + " cm².")], [TR(b * h, "C'est l'aire ; on demande la longueur."), TR(r6(b * h / 2), "Aire du parallélogramme = base × hauteur (pas ÷ 2).")]);
return choose("Un parallélogramme et un rectangle ont tous les deux une base de " + M(b + U("cm")) + " et une hauteur de " + M(h + U("cm")) + ". Que peut-on dire de leurs aires ?", sh(opts), "Les deux aires valent " + M(b + " \\times " + h + " = " + b * h) + " cm² : base × hauteur.", "para-rectangle"); };
add("aire2", 1, [paraAire(1), gen("aire2", 1, "hauteur-para"), paraUnite, paraAire(3), paraRect5x]);
add("aire2", 2, [paraAire(2), gen("aire2", 2, "losange-diag"), paraAire(3), paraUnite]);
add("aire2", 3, [gen("aire2", 3, "bonne-hauteur"), paraBase, paraUnite, paraAire(3)]);
T5.aire2 = [["Aire d'un parallélogramme (base × hauteur)", ["para-aire*", "para-rectangle"]], ["Retrouver une dimension", ["hauteur-para", "losange-diag", "para-base"]], ["Choisir la bonne hauteur (côté oblique inutile)", ["para-piege", "bonne-hauteur"]]];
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

const aquarium5x = () => { const [l, p, h] = [pk([40, 50, 60, 80, 100]), pk([25, 30, 40]), pk([30, 35, 40, 50])], v = (l * p * h) / 1000;
return V("Un aquarium a la forme d'un pavé droit de " + l + " cm de long, " + p + " cm de large et " + h + " cm de haut. Combien de litres d'eau contient-il quand il est plein ?", v,
"Volume : " + M(l + " \\times " + p + " \\times " + h + " = " + N(l * p * h)) + " cm³ ; " + M("1\\ \\text{L} = 1\\ \\text{dm}^3 = 1\\,000\\ \\text{cm}^3") + ", donc " + M(N(v)) + " L.", "aquarium",
[GR("Volume en cm³ ?", l * p * h, M(N(l * p * h)) + " cm³.")], [TR(l * p * h, "C'est le volume en cm³ ; 1 L = 1 000 cm³."), TR(r6(l * p * h / 100), "1 L = 1 000 cm³, pas 100.")]); };
add("vol", 1, [old("vol", 1, ["pave"]), old("vol", 1, ["prisme"]), old("vol", 1, ["cylindre"]), cube5, aquarium5x]);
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



const defHaut5x = () => { const [A, B, C] = pk([["A", "B", "C"], ["E", "F", "G"], ["M", "N", "P"]]);
return choose("Dans le triangle " + M(A + B + C) + ", qu'est-ce que la hauteur issue de " + M(A) + " ?", sh([["La droite qui passe par " + M(A) + " et qui est perpendiculaire à " + M("(" + B + C + ")"), true], ["La droite qui passe par " + M(A) + " et par le milieu de " + M("[" + B + C + "]"), false, "Ça, c'est la médiane issue de " + A + "."], ["La droite perpendiculaire à " + M("[" + B + C + "]") + " en son milieu", false, "Ça, c'est la médiatrice de [" + B + C + "]."], ["La droite qui partage l'angle " + M("\\widehat{" + B + A + C + "}") + " en deux angles égaux", false, "Ça, c'est la bissectrice."]]),
"La hauteur issue de " + M(A) + " passe par " + M(A) + " et coupe " + M("(" + B + C + ")") + " à angle droit ; elle ne passe pas forcément par le milieu de " + M("[" + B + C + "]") + ".", "definition-hauteur"); };
add("hauteurs5", 1, [old("hauteurs5", 1, ["aire"]), old("hauteurs5", 1, ["hauteur-depuis-aire"]), old("hauteurs5", 1, ["rectangle-hauteurs"]), old("hauteurs5", 2, ["angle-hauteur"]), defHaut5x]);
add("hauteurs5", 2, [old("hauteurs5", 2, ["deux-hauteurs"]), old("hauteurs5", 2, ["angle-hauteur"]), old("hauteurs5", 2, ["obtus"]), old("hauteurs5", 1, ["hauteur-depuis-aire"])]);
add("hauteurs5", 3, [old("hauteurs5", 3, ["orthocentre"]), old("hauteurs5", 3, ["isocele-moitie"]), old("hauteurs5", 3, ["hauteur-hypotenuse"]), old("hauteurs5", 2, ["deux-hauteurs"])]);
T5.hauteurs5 = [["Aire d'un triangle avec une hauteur", ["aire", "rectangle-hauteurs", "obtus", "isocele-moitie"]], ["Hauteur à partir de l'aire ; deux hauteurs", ["hauteur-depuis-aire", "deux-hauteurs", "hauteur-hypotenuse"]], ["Hauteurs et angles ; orthocentre", ["angle-hauteur", "orthocentre", "definition-hauteur"]]];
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

const secPct5x = () => { const p = pk([5, 10, 15, 20, 25, 30, 40, 45, 50, 60, 75]), a = p * 3.6, inv = R.rand() < 0.5;
return inv ? V("Dans un diagramme circulaire, un secteur mesure " + M(N(a) + "°") + ". Quel pourcentage de l'effectif total représente-t-il (en %) ?", p, M(Fr(N(a), 360) + " = " + N(p / 100)) + ", soit " + M(p + " \\%") + " (tout le disque = 360° = 100 %).", "secteur-pourcentage", [GR("Combien de degrés pour 1 % ?", 3.6, M("360 \\div 100 = 3{,}6") + ".")], [TR(a, "C'est l'angle ; on demande le pourcentage."), TR(r6(a / 360), "Écris la fréquence en pourcentage (× 100).")])
: V("Dans un diagramme circulaire, un secteur représente " + M(p + " \\%") + " de l'effectif total. Quel est son angle (en degrés) ?", a, "Le disque entier (360°) représente 100 % : " + M(N(p / 100) + " \\times 360° = " + N(a) + "°") + ".", "secteur-pourcentage", [GR("Combien de degrés pour 1 % ?", 3.6, M("360 \\div 100 = 3{,}6") + ".")], [TR(p, "Le disque fait 360°, pas 100°."), TR(r6(p * 3.6 / 2), "Le disque entier fait 360°.")]); };
add("diagr", 1, [gen("diagr", 1, "moyenne"), old("diagr", 1, ["v27-moy-velo", "v27-moy-vélo", "v27-moy-saut", "v27-moy-lecture"]), secteur(1), moyInterp(1), secPct5x]);
add("diagr", 2, [old("diagr", 1, ["v27-moy-somme"]), gen("diagr", 2, "secteur-effectif"), moyManq(2), moyInterp(1)]);
add("diagr", 3, [moyManq(3), secteur(3), moyInterp(2), gen("diagr", 2, "secteur-effectif")]);
T5.diagr = [["Calculer une moyenne simple", ["moyenne", "v27-moy-*", "moyenne-manquante"]], ["Diagramme circulaire : angle et effectif", ["secteur-*"]], ["Interpréter une moyenne", ["moyenne-interp", "moyenne-ajout"]]];
C5.diagr = ["Moyenne d'une série, d'une situation, angle d'un secteur, effet d'une note ajoutée", "Somme à partir de la moyenne, effectif d'un secteur, note manquante, interpréter", "Note manquante (décimale), angle d'un secteur, nouvelle moyenne, effectif d'un secteur"];


const freqFrac = () => { const tot = pk([20, 24, 25, 30, 32, 40]), k = ri(2, tot - 2), g = gcd(k, tot); if (g === 1) return null;
return VF("Dans un club de " + tot + " membres, " + k + " jouent au basket. Quelle est la fréquence des joueurs de basket, sous forme de fraction simplifiée ?", k / tot, M(Fr(k, tot) + " = " + FrS(k, tot)) + ".", "freq-frac", [], [TR(k / 100, "La fréquence est effectif ÷ effectif total.")]); };

const freqInv5x = () => { const n = pk([20, 25, 40, 50, 80]), f = pk([0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.45, 0.6, 0.75]), k = r6(n * f); if (!Number.isInteger(k) || k < 2) return null; const [qui, quoi] = pk([["élèves d'une classe de 5e", "viennent au collège à pied"], ["coureurs d'un cross", "sont des filles"], ["joueurs d'un club de handball", "ont moins de 12 ans"]]);
return V("Parmi les " + n + " " + qui + ", la fréquence de ceux qui " + quoi + " est " + M(N(f)) + ". Combien " + quoi + " ?", k, "Effectif = fréquence × effectif total : " + M(N(f) + " \\times " + n + " = " + k) + ".", "frequence-effectif",
[GR(M(N(f)) + " correspond à quel pourcentage ?", r6(f * 100), M(r6(f * 100)) + " %.")], [TR(r6(f * 100), "C'est un pourcentage ; on demande un nombre de personnes."), TR(r6(n / f), "Effectif = fréquence × total (on multiplie).")]); };
add("statfreq", 1, [old("statfreq", 1, ["frequence"]), old("statfreq", 1, ["effectif"]), old("statfreq", 1, ["tableau"]), old("statfreq", 2, ["cumule"]), old("statfreq", 3, ["angle"]), freqInv5x]);
add("statfreq", 2, [old("statfreq", 2, ["cumule"]), freqFrac, old("statfreq", 3, ["angle"]), old("statfreq", 1, ["tableau"])]);
add("statfreq", 3, [old("statfreq", 3, ["angle-vers-pourcent"]), old("statfreq", 3, ["angle-vers-effectif"]), freqFrac, old("statfreq", 2, ["cumule"])]);
T5.statfreq = [["Effectif et fréquence (décimal, fraction, %)", ["frequence", "effectif", "tableau", "freq-frac", "frequence-effectif"]], ["Lire un tableau d'effectifs", ["cumule"]], ["Diagramme circulaire", ["angle*"]]];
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


const chanceCmp = () => { const C = sh([[0.25, "une chance sur 4"], [0.3, M("30\\,\\%")], [0.2, M("0{,}2")], [0.5, "une chance sur 2"], [0.1, M(Fr(1, 10))], [0.4, M(Fr(2, 5))], [0.35, M("35\\,\\%")]]).slice(0, 4), mx = Math.max(...C.map((c) => c[0]));
return choose("Quatre jeux : avec lequel a-t-on le plus de chances de gagner ?", C.map((c) => ["probabilité de gagner : " + c[1], c[0] === mx, "Écris chaque probabilité en nombre décimal, puis compare."]), "En nombre décimal : " + C.map((c) => c[1] + " = " + M(N(c[0]))).join(" ; ") + ". La plus grande est " + M(N(mx)) + ".", "chance-comparer"); };
const chanceUrne = () => { const n = pk([3, 4, 5, 8, 10]), t = n * ri(3, 8);
return V("Une urne contient " + t + " boules. On veut avoir « une chance sur " + n + " » de tirer une boule rouge. Combien de boules rouges faut-il mettre dans l'urne ?", t / n, "Une chance sur " + n + " : " + M(Fr(1, n)) + " des boules, soit " + M(t + " \\div " + n + " = " + t / n) + " boules rouges.", "chance-urne",
[GR("Quelle est la probabilité voulue (fraction) ?", 1 / n, M(Fr(1, n)) + ".")], [TR(n, "Une chance sur " + n + " : on divise le nombre de boules par " + n + "."), TR(t - t / n, "C'est le nombre de boules qui ne sont pas rouges.")]); };
const issues = () => { const f = pk([8, 10, 12, 20]), E = pk([["un multiple de 3", (k) => k % 3 === 0], ["un nombre pair", (k) => k % 2 === 0], ["un nombre supérieur ou égal à " + (f - 3), (k) => k >= f - 3], ["un multiple de 4", (k) => k % 4 === 0], ["un nombre impair", (k) => k % 2 === 1]]), L = []; for (let k = 1; k <= f; k++) if (E[1](k)) L.push(k);
return V("On lance un dé équilibré à " + f + " faces numérotées de 1 à " + f + ". Combien d'issues réalisent l'événement « obtenir " + E[0] + " » ?", L.length, "Issues favorables : " + L.join(" ; ") + " (" + L.length + " issues sur " + f + ").", "issues-compte", [], [TR(f, "On ne compte que les issues qui réalisent l'événement."), TR(f - L.length, "Ce sont les issues qui NE réalisent PAS l'événement.")]); };
const vocabProba = () => { const X = pk([["On tire une carte au hasard dans un jeu de 32 cartes.", "tirer un cœur"], ["On lance un dé à six faces et on note le nombre obtenu.", "obtenir un nombre pair"], ["On tire une boule au hasard dans une urne de boules numérotées de 1 à 20.", "tirer un numéro plus grand que 15"]]), t = R.rand() < 0.5;
return t ? choose("« " + X[0].replace(/\.$/, "") + " » : c'est", [["une expérience aléatoire", true, ""], ["une issue", false, "Une issue est UN résultat possible de l'expérience."], ["un événement", false, "Un événement est réalisé par une ou plusieurs issues : ici, c'est l'expérience elle-même."]], "On ne peut pas prévoir le résultat à l'avance : c'est une expérience aléatoire.", "vocab-proba")
: choose(X[0] + " « " + X[1].charAt(0).toUpperCase() + X[1].slice(1) + " » est :", [["un événement réalisé par plusieurs issues", true, ""], ["une expérience aléatoire", false, "L'expérience, c'est le tirage (ou le lancer) lui-même."], ["une issue", false, "Plusieurs résultats possibles réalisent ce qui est décrit."]], "Plusieurs issues réalisent « " + X[1] + " » : c'est un événement.", "vocab-proba"); };
add("proba", 1, [old("proba", 1, ["urne"]), old("proba", 1, ["de-pair", "de-mult3", "de-sup4", "de-premier"]), echelle(1), chance, issues, vocabProba]);
add("proba", 2, [old("proba", 1, ["mot"]), old("proba", 1, ["ampoules"]), old("proba", 1, ["tombola"]), contraire, echelle(2), chanceCmp, chanceUrne, issues]);
add("proba", 3, [old("proba", 1, ["de-premier", "de-mult3", "de-sup4"]), contraire, urnePct, echelle(2), old("proba", 1, ["tombola"]), chanceUrne, chanceCmp]);
T5.proba = [["Situer un événement sur une échelle de probabilité", ["echelle-proba*"]], ["Calculer une probabilité (équiprobabilité)", ["urne", "mot", "ampoules", "de-*", "urne-pct"]], ["Événement contraire ; écritures d'une probabilité ; une chance sur n", ["tombola", "complement", "chance-*"]], ["Expérience aléatoire, issues, événement", ["issues-compte", "vocab-proba"]]];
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





if (typeof REF_FR !== "undefined") {
const F = {
"5e.NC.01": { divcrit: ["crit-2-5-10", "reste-crit", "prochain-multiple"] },
"5e.NC.16": { divcrit: ["lequel-3", "lequel-9", "chiffre-3", "chiffre-9", "combien-chiffres-3", "combien-chiffres-9", "reste-crit39", "combien-crit", "chiffre-6", "plus-petit-18", "plus-petit-30", "plus-petit-45", "compte-6", "compte-15", "compte-intervalle-6", "compte-intervalle-15", "compte-intervalle-18"] },
"5e.NC.02": { multdiv: ["div-quotient", "div-reste", "dividende", "mixte", "bouquets", "bus", "minutes"] },
"5e.NC.15": { multdiv: ["diviseurs", "nb-diviseurs", "multiples-compte", "multiples-entre", "multiple-commun"] },
"5e.NC.03": { factor: ["produit-tables", "produit-tables2", "produit-decomp"] },
"5e.NC.63": { factor: ["factor-k", "factor-k2", "nombre", "facteur-commun"], distrib: ["simple5", "dist-dec", "dev-reduire", "deux-dev", "v27-dist-aire", "aire-dist"] },
"5e.NC.14": { distrib: ["dist-num", "dist-num2", "factor-num"], factor: ["factor-calc", "factor-calc2"] },
"5e.NC.06": { decadd: ["calcul", "budget", "bouteille", "colis", "ruban", "ecart-course", "ecart-lancer", "ecart-saut", "temperature"] },
"5e.NC.18": { decadd: ["calcul", "enchainement", "parenthese"], automat: ["fois2", "fois4", "fois10", "fois10b", "fois100b"] },
"5e.NC.10": { prio: ["paren", "crochet", "crochet3", "barre", "2prod"] },
"5e.NC.13": { prio: ["pm", "div", "2prod", "erreur", "carre5", "somme-ou-produit"] },
"5e.NC.11": { tradexpr: ["probleme-expr", "double-somme", "triple-diff", "quotient-somme", "somme-produit", "diff-prod-quot", "prod-somme-diff", "moitie-produit", "carre-somme", "carre-somme2", "somme-carres"], prio: ["achat", "piscine", "taxi", "ligne2", "ligne3"] },
"5e.NC.12": { tradexpr: ["nature", "nature2"], prio: ["somme-ou-produit"] },
"5e.NC.19": { eq1: ["eq-add", "eq-add-dec", "eq-fraction"] },
"5e.NC.35": { eq1: ["eq-quot", "quotient-decimal", "eq-mul"], automat: ["quotient"] },
"5e.NC.58": { automat: ["quotient"], eq1: ["eq-quot", "quotient-decimal"] },
"5e.NC.69": { eq1: ["eq-pb1", "eq-pb2"], probeq: ["pb-ax", "pb-xb", "pb-fraction", "reduction", "fractions", "eq-pb1", "eq-pb2"] },
"5e.NC.68": { probeq: ["pb-ax", "pb-xb", "reduction"], eq1: ["a-plus-1"] },
"5e.NC.70": { eq1: ["eq-add", "eq-mul", "eq-add-dec", "eq-mul-dec", "eq-fraction", "eq-quot"] },
"5e.NC.20": { relrep: ["v27-voisin", "v27-entre", "entre-dec"] },
"5e.NC.21": { relrep: ["plus-loin-zero", "abscisses-opposees", "paires-opposees"] },
"5e.NC.22": { relrep: ["compte-negatifs", "compte-positifs", "vocab-signe"] },
"5e.NC.23": { relrep: ["v27-releves", "v27-rel-alti", "monte", "v27-rel-plongeurs"] },
"5e.NC.24": { relrep: ["v27-rel-gauche", "distance", "milieu", "v27-rel-tiers"], repere: [] },
"5e.NC.25": { relrep: ["plus-grand", "ranger5", "ranger5-dec", "v27-releves"] },
"5e.NC.26": { reladd: ["signes-contraires", "meme-signe", "droite", "trou-rel", "ascenseur"] },
"5e.NC.27": { reladd: ["regrouper", "opposes", "pyramide-relatifs", "solde"] },
"5e.NC.28": { reladd: ["moins-positif", "moins-negatif", "dec-rel", "erreur", "ecart-altitude", "ecart-temperature"] },
"5e.NC.30": { reladd: ["erreur"] },
"5e.NC.31": { reladd: ["regrouper", "opposes", "solde", "pyramide-relatifs", "erreur"] },
"5e.NC.32": { reladd: ["ascenseur", "compte", "plongeur", "temperature", "ecart-altitude", "ecart-temperature", "solde"] },
"5e.NC.33": { automat: ["pyramide-mult", "yohaku-produit", "astuce", "distrib100"], factor: ["produit-tables", "produit-tables2"] },
"5e.NC.47": { automat: ["pyramide-mult", "yohaku-produit", "astuce", "distrib100"], factor: ["produit-tables", "produit-tables2"] },
"5e.NC.34": { fracconv: ["f2d3", "mixte-dec", "compare"], automat: ["fracdec"] },
"5e.NC.39": { fracconv: ["partie-entiere", "mixte-dec"], fracrep: ["mixte"] },
"5e.NC.43": { fracconv: ["f2p", "p2f", "compare", "compare3", "f2p3", "nature-fraction", "nature-compte"], automat: ["fracpct"] },
"5e.NC.36": { repere: ["demi-unite"], fracrep: ["graduee2", "graduee-placer"], relrep: ["v27-rel-tiers"] },
"5e.NC.38": { fracrep: ["compare-1", "compare-demi", "compare-multiple"] },
"5e.NC.44": { fracrep: ["compare-multiple", "compare-quelconque", "ranger-fractions", "ranger-mixte", "encadrer-grand", "intercaler"] },
"5e.NC.40": { fracadd: ["trois", "erreur", "mixte", "manquant"] },
"5e.NC.45": { fracadd: ["quelconques", "quelconques5", "manquant", "trois"] },
"5e.NC.46": { fracadd: ["budget", "jardin", "pied", "gateau", "probleme5"] },
"5e.NC.42": { pct: ["pct-1-10-50", "applique2", "remise-montant", "glucides"], prop: [], automat: ["pourcent"] },
"5e.NC.48": { uaire: ["m2-cm2", "cm2-m2", "conv-aire5"], uvol: ["volume", "vol-capa", "vol-capa-g", "vol-capa2"] },
"5e.EG.44": { uaire: ["rect-conv", "somme", "comparer", "carreaux", "carreaux2"] },
"5e.EG.12": { uvol: ["capacite", "capa2", "vol-capa", "vol-capa-g", "vol-capa2", "volume"] },
"5e.NC.49": { pow9: ["ecrire-puissance", "carre-cube", "carre-table", "cube-table"] },
"5e.NC.50": { pow9: ["carre-table", "ecrire-puissance2", "carre-cube2"] },
"5e.NC.51": { pow9: ["cube-table", "cube10", "cube10-calcul", "cube10-volume"] },
"5e.NC.52": { pow9: ["ecrire-puissance", "ecrire-puissance2", "carre-cube2"] },
"5e.NC.53": { pow9: ["expr-puiss", "expr1", "erreur"], valnum: ["subst-carre", "carre-coef"] },
"5e.NC.54": { valnum: ["subst-carre", "carre-coef"], pow9: ["expr-lettre"] },
"5e.NC.60": { valnum: ["subst1", "subst-dec", "dec", "subst2", "perim", "aire", "trapeze", "formule-prix"] },
"5e.NC.55": { motifs: ["ecart", "suite-25", "suite-max", "non-regulier", "comparer-motifs"] },
"5e.NC.56": { motifs: ["etape-lointaine", "etape-100", "quelle-etape", "plus-grande-etape"] },
"5e.NC.57": { motifs: ["ecart", "ecart-inverse", "formule", "non-regulier", "comparer-motifs"] },
"5e.NC.59": { litelab: ["phrase", "phrase-somme", "phrase3", "carre", "formule-perim", "aire", "perim", "decoupe"], perim: [] },
"5e.PF.16": { litelab: ["situation1", "entiers", "magie", "age", "taxi", "prix"] },
"5e.DP.02": { statfreq: ["frequence", "effectif", "tableau", "freq-frac", "frequence-effectif", "cumule"], pct: ["classe-pct", "demi-pension", "election", "comparer-pct"] },
"5e.DP.03": { diagr: ["secteur-angle", "secteur-pourcentage", "secteur-effectif"], statfreq: ["angle", "angle-vers-pourcent", "angle-vers-effectif", "tableau", "cumule"] },
"5e.DP.06": { diagr: ["moyenne", "v27-moy-saut", "v27-moy-somme", "moyenne-manquante", "moyenne-interp", "moyenne-ajout"] },
"5e.DP.07": { proba: ["echelle-proba", "echelle-proba2"], proba6: ["pas-proba"] },
"5e.DP.08": { proba: ["urne-pct", "chance-sur", "complement"], pct: ["dec-pct", "ecritures"] },
"5e.DP.09": { proba: ["chance-sur", "chance-comparer", "chance-urne"] },
"5e.DP.11": { proba: ["issues-compte", "vocab-proba", "complement", "tombola"] },
"5e.DP.12": { proba: ["urne", "mot", "ampoules", "de-pair", "de-mult3", "de-sup4", "de-premier", "urne-pct"] },
"5e.PF.01": { prop: ["modele2", "graphique-prop"], proptab: ["reconnaitre2", "intrus"] },
"5e.PF.02": { prop: ["recette", "robinet", "lin-moitie", "pdt", "pommes35", "inverse"] },
"5e.PF.03": { pct: ["comparer-pct", "ecritures", "classe-pct", "demi-pension", "election"], prop: [] },
"5e.PF.04": { pct: ["applique2", "glucides", "remise-montant", "reste", "pct-1-10-50"], prop: [] },
"5e.PF.05": { prop: ["modele2", "recette", "pdt", "robinet"] },
"5e.PF.06": { prop: ["pdt", "pommes35"], proptab: ["coef", "coef-unite", "coef-dec"] },
"5e.PF.08": { prop: ["graphique-prop", "nuage-intrus"], proptab: ["reconnaitre2", "intrus"] },
"5e.PF.09": { prop: ["graphique-prop", "nuage-intrus", "nuage-coef"] },
"5e.PF.17": { prop: ["graphique-prop", "nuage-intrus", "nuage-coef"] },
"5e.PF.11": { tabform5: ["tableau-formule", "formule-valeur", "deux-etapes"] },
"5e.PF.12": { tabform5: ["retrouver-nombre", "deux-tarifs", "variation"] },
"5e.PF.14": { tabform5: ["graphique-lecture", "graphique-valeurs"], repere: ["lire-coord", "abscisse-donnee"] },
"5e.PF.15": { tabform5: ["tableau-formule", "formule-valeur", "deux-etapes", "variation"] },
"5e.PF.13": { repere: ["abscisse", "ordonnee", "lire-coord", "abscisse-donnee"] },
"5e.EG.01": { repere: [], deccomp: ["graduee-placer-dec", "graduee-centiemes", "graduee3"] },
"5e.EG.02": { repere: [], deccomp: ["graduee-pas", "graduee-centiemes", "graduee3"] },
"5e.EG.03": { repere: [], relrep: ["v27-rel-gauche", "distance", "milieu", "v27-rel-tiers"] },
"5e.EG.04": { repere: ["abscisse", "ordonnee", "lire-coord", "abscisse-donnee", "demi-unite", "longueur", "longueur-lue", "milieu", "milieu-lu", "sym-centre", "parallelogramme", "aire", "aire-lue", "triangle"] },
"5e.EG.05": { empil: ["vue-dessus", "vue-face", "vue-droite", "trois-vues"] },
"5e.EG.06": { empil: ["compter", "compter-grand", "dessus-nombres", "escalier", "completer-pave", "completer-cube"] },
"5e.EG.11": { vol: ["pave", "cube5", "aquarium", "bac", "hauteur-pave", "prisme", "trapeze", "prisme-litres"] },
"5e.EG.13": { vol: ["cylindre", "verre", "canette", "conserve", "tuyau", "cylindre-hauteur"], disque: ["aire-disque", "aire-demi-disque", "aire-disque-diam"] },
"5e.EG.16": { symetries: ["centre-milieu", "demi-tour-graduee", "demi-tour-graduee2", "image-centre"] },
"5e.EG.17": { symetries: ["demi-tour-longueur", "demi-tour-angle", "demi-tour-perimetre"] },
"5e.EG.18": { angtype: ["adjacent", "quatre-angles", "sup-relation", "types", "nature-double", "tour"] },
"5e.EG.19": { angtype: ["types", "nature-double", "tour", "aiguille-minutes"] },
"5e.EG.21": { angtype: ["equerre", "equerre-somme", "equerre-diff"] },
"5e.EG.23": { angtri: ["nature-triangle", "sommet", "iso-relation"] },
"5e.EG.24": { angtri: ["rectangle-tri", "double2", "proportion", "demo-180", "constructible"] },
"5e.EG.34": { angtri: ["sommet", "iso-bissec", "iso-relation", "rect-double", "aligne"] },
"5e.EG.25": { mediatrice: ["droite-graduee", "graduee-inverse", "perimetre-inverse", "cerf-volant", "circonscrit-concours", "circonscrit-diametre", "circonscrit-somme", "circonscrit-perimetre"] },
"5e.EG.28": { mediatrice: ["circonscrit-rectangle", "isocele-angle", "isocele-sommet"] },
"5e.EG.29": { aire1: ["triangle5", "triangle5-dec", "triangle-rectangle", "hauteur-aire"], hauteurs5: ["aire", "rectangle-hauteurs", "obtus", "isocele-moitie", "hauteur-depuis-aire", "deux-hauteurs", "hauteur-hypotenuse"] },
"5e.EG.31": { hauteurs5: ["orthocentre", "definition-hauteur", "angle-hauteur"] },
"5e.EG.36": { quadri: ["nature-quadri", "nature-quadri2", "axes-para"] },
"5e.EG.37": { quadri: ["para-definition", "para-cotes", "para-angle-oppose", "para-angles"] },
"5e.EG.39": { quadri: ["para-cotes", "para-cotes2", "para-diag", "rect-diag5", "losange-perim"] },
"5e.EG.41": { quadri: ["para-definition", "nature-quadri", "nature-quadri2", "losange-perim"] },
"5e.EG.42": { quadri: ["para-angle-oppose", "para-angles", "para-diag", "rect-diag5"] },

"5e.NC.17": { progcalc: ["appliquer", "depart", "carre"] },
"5e.NC.29": { parenth: ["utile", "erreur5"], prio: ["paren", "crochet"] },
"5e.NC.65": { progcalc: ["prouver-constant", "prouver-egal", "retrouver-etape"] },
"5e.DP.10": { proba: ["urne", "de-pair", "echelle-proba"] },
"5e.DP.13": { proba6: ["frequence-de", "frequence-punaise", "frequence-roue", "attendu"] },
"5e.PF.07": { proptab: ["complete-add", "complete-dec", "coef", "coef-unite"] },
"5e.PF.10": { tabform5: ["formule-valeur", "tableau-formule", "deux-etapes"] },
"5e.EG.14": { symax: ["completer-cases", "deux-axes", "droite-graduee", "distance-axe2"] },
"5e.EG.26": { angtri: ["demo-180", "rectangle-tri", "proportion"] },
"5e.EG.30": { hauteurs5: ["definition-hauteur", "angle-hauteur", "rectangle-hauteurs"] },
"5e.EG.35": { quadri: ["nature-quadri", "nature-quadri2", "para-definition"] },
"5e.EG.40": { quadri: ["nature-quadri", "nature-quadri2", "para-diag", "rect-diag5"] },
};
const Q = { "5e.NC.14": ["factor"], "5e.NC.18": ["automat"], "5e.NC.11": ["prio"], "5e.NC.12": ["prio"], "5e.NC.35": ["automat"], "5e.NC.58": ["eq1"], "5e.NC.68": ["eq1"], "5e.NC.33": ["factor"], "5e.NC.47": ["factor"], "5e.NC.34": ["automat"], "5e.NC.39": ["fracrep"], "5e.NC.43": ["automat"], "5e.NC.36": ["fracrep", "relrep"], "5e.NC.42": ["automat"], "5e.NC.54": ["pow9"], "5e.DP.03": ["statfreq"], "5e.DP.07": ["proba6"], "5e.PF.01": ["proptab"], "5e.PF.06": ["proptab"], "5e.PF.14": ["repere"], "5e.EG.01": ["deccomp"], "5e.EG.02": ["deccomp"], "5e.EG.03": ["relrep"],
"5e.NC.17": ["progcalc"], "5e.NC.29": ["parenth", "prio"], "5e.NC.65": ["progcalc"], "5e.DP.10": ["proba"], "5e.DP.13": ["proba6"], "5e.PF.07": ["proptab"], "5e.PF.10": ["tabform5"], "5e.EG.14": ["symax"], "5e.EG.26": ["angtri"], "5e.EG.30": ["hauteurs5"], "5e.EG.35": ["quadri"], "5e.EG.40": ["quadri"] };
REF_FR.f = REF_FR.f || {}; for (const c in F) REF_FR.f[c] = Object.assign({}, REF_FR.f[c] || {}, F[c]);
REF_FR.q = REF_FR.q || {}; for (const c in Q) REF_FR.q[c] = [...new Set([...(REF_FR.q[c] || []), ...Q[c]])];
}






const gradPas = () => { const a = ri(1, 9), d = pk([4, 5, 20]), k = ri(2, d - 1), v = r6(a + k / d), g = r6(1 / d);
return V("Sur une demi-droite graduée, l'intervalle entre " + M(a) + " et " + M(a + 1) + " est partagé en " + d + " graduations égales. Quelle est l'abscisse du point placé " + k + " graduations après " + M(a) + " ? (nombre décimal)", v,
"Une graduation vaut " + M("1 \\div " + d + " = " + N(g)) + " ; " + M(a + " + " + k + " \\times " + N(g) + " = " + N(v)) + ".", "graduee-pas", [GR("Que vaut une graduation ? (nombre décimal)", g, M("1 \\div " + d + " = " + N(g)) + ".")],
[TR(r6(a + k / 10), "L'unité est partagée en " + d + " graduations, pas en 10."), TR(r6(a + 1 - k / d), "On compte à partir de " + a + ", vers la droite.")]); };
const gradPlaceDec = () => { const a = ri(1, 9), d = pk([4, 5, 20]), k = ri(2, d - 1), x = r6(a + k / d), g = r6(1 / d);
return V("Sur une demi-droite graduée, l'intervalle entre " + M(a) + " et " + M(a + 1) + " est partagé en " + d + " graduations égales. Combien de graduations après " + M(a) + " faut-il compter pour placer le point d'abscisse " + M(N(x)) + " ?", k,
"Une graduation vaut " + M(N(g)) + " ; " + M(N(x) + " - " + a + " = " + N(r6(k / d))) + " et " + M(N(r6(k / d)) + " \\div " + N(g) + " = " + k) + " graduations.", "graduee-placer-dec", [GR("Que vaut une graduation ? (nombre décimal)", g, M("1 \\div " + d + " = " + N(g)) + ".")],
[TR(Math.round((k / d) * 10), "L'unité est partagée en " + d + " graduations, pas en 10."), TR(d - k, "On compte à partir de " + a + ".")]); };
reprise("deccomp", { 1: [gradPas, gradPlaceDec], 2: [gradPas, gradPlaceDec], 3: [gradPlaceDec] }, [["Demi-droite graduée : pas de 0,25 ; 0,2 ; 0,05", ["graduee-pas", "graduee-placer-dec"]]]);
for (const id of ["decarr", "decread", "utemps", "ordgr"]) if (GEN[id] && !L5[id]) reprise(id);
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


